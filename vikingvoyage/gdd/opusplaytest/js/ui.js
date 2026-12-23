/* The screen. It asks rules.js what happened, then acts it out in order. */
import { Fight } from "./rules.js";
import { AREAS, AREA_NAME, STAT_NAME, NUM, FOE, CARDS, CREW, ITEMS, CAPTAINS } from "./data.js";
import { sure, lucky, pct, planText } from "./text.js";
import { Stage } from "./scene.js";
import { printArt } from "./art.js";
import { Die } from "./dice.js";
import { sfx, wake, setSound } from "./sound.js";

const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const store = { get(k) { try { return localStorage.getItem("vvf-" + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem("vvf-" + k, v); } catch {} } };
const ui = $("#ui"), stage = new Stage($("#sea"));
stage.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ART = printArt(stage.r, stage); for (const id in ART) if (CARDS[id] && !CARDS[id].art) CARDS[id].art = ART[id];

const WOLF = `<svg viewBox="0 0 48 48"><path d="M6 44 9 20 7 4l11 9 7-3 6 4 12 7 2 5-4 3-8 1-3 3 7 1-3 4-10 1-3 5Z" fill="#c4553f"/><circle cx="26" cy="20" r="2.4" fill="#14100c"/></svg>`;
const GLYPH = {
  flask: `<svg viewBox="0 0 48 48"><path d="M19 5h10v9c8 3 12 9 12 16 0 9-7 14-17 14S7 39 7 30c0-7 4-13 12-16Z" fill="#14100c"/><path d="M12 31c6-4 10 3 24-1 0 6-5 9-12 9s-11-3-12-8Z" fill="#9e2b25"/><path d="M17 5h14" stroke="#9e2b25" stroke-width="5" stroke-linecap="round"/></svg>`,
  planks: `<svg viewBox="0 0 48 48"><g fill="#14100c"><path d="m5 13 36-7 2 9-36 7Z"/><path d="m5 27 37-3 1 9-37 3Z"/></g><path d="m13 5 9 38 6-2-9-38Z" fill="#9e2b25" stroke="#e3d8be" stroke-width="1.5"/></svg>`
};
const STAT_COLOR = { STR: "var(--stat-str)", DEX: "var(--stat-dex)", CON: "var(--stat-con)", CHA: "var(--stat-cha)" };
const SPEEDS = [1, 2, 4];

let F, V, busy = false, sel = null, hover = null, picked = store.get("captain") || "thorgrim", speedI = Math.max(0, SPEEDS.indexOf(+store.get("speed") || 1)), soundOn = store.get("sound") !== "off", die, log = [], began = 0, tips, scale = 1, seedNow;
const T = (ms) => ms / SPEEDS[speedI];
const wait = (ms) => new Promise((r) => setTimeout(r, T(ms)));
stage.speed = SPEEDS[speedI];

/* ───────────── layout: one drawing size, scaled to the window ───────────── */
function fit() { scale = Math.min(innerWidth / 1440, innerHeight / 800); ui.style.width = innerWidth / scale + "px"; ui.style.height = innerHeight / scale + "px"; ui.style.transform = `scale(${scale})`; if (F) layoutHand(); }
addEventListener("resize", fit);

/* ───────────── before the fight ───────────── */
function menu() {
  F = null; busy = false; sel = null; stage.reset(); stage.menu(true); seedNow = undefined;
  ui.innerHTML = `<div id="menu"><div><h1>Viking Voyage</h1><p class="lead">The test fight. A sail on the horizon, and it has seen you.</p></div>
    <div id="row"></div><p class="foot">Mouse or keyboard. A fight takes three to five minutes the first time. Every number here is a first guess.</p></div>`;
  const row = $("#row");
  for (const id in CAPTAINS) {
    const c = CAPTAINS[id], b = el("button", "pick" + (id === picked ? " on" : ""));
    b.innerHTML = `<div class="im"><img src="${c.portrait}" alt=""><div class="nm">${c.name}<small>${c.by} · ${c.role}</small></div></div>
      <div class="bd"><div class="wn">${c.wins}</div><div>${c.how}</div><div class="ab"><b>${c.ability.name}.</b> ${ABILITY[id]}</div><div class="ab"><b>${c.passive.name}.</b> ${c.passive.text}</div>
      <div class="st">${Object.entries(c.stats).map(([k, v]) => `<span class="${v === 10 ? "hi" : v === 0 ? "lo" : ""}"><b>${v}</b>${k}</span>`).join("")}</div></div>`;
    b.onclick = () => { picked = id; store.set("captain", id); wake(); sfx("card"); row.querySelectorAll(".pick").forEach((x) => x.classList.toggle("on", x === b)); };
    b.ondblclick = () => begin();
    row.append(b);
  }
  const br = el("div", "plate", `<div class="sc sub">Naval combat · ${FOE.kind}</div><h2>${FOE.name}</h2><p>${FOE.blurb}</p><ul>${FOE.traits.map((t) => `<li>${t}</li>`).join("")}</ul><p>You cannot flee. Three ways to end it:</p><ul><li><b>Sink</b> it: Hull to nothing</li><li><b>Strip</b> it: wreck Weapons and Sail</li><li><b>Make it yield</b>: break the Crew, or nearly sink it, then demand surrender</li></ul><button class="big">Row out</button>`);
  br.id = "brief"; br.querySelector(".big").onclick = () => begin(); row.append(br); fit();
}
const ABILITY = {
  thorgrim: "Harpoon the Hull and haul them to Close. At Close it hits harder.",
  thora: "Hit any area at any range. With luck, hit a second one too.",
  eirikur: "Mock their Crew. Once they are beaten down, it demands surrender."
};

/* ───────────── the fight ───────────── */
async function begin(seed) {
  wake(); sfx("drum"); seedNow = seed ?? ((Math.random() * 1e9) | 0);
  F = new Fight(picked, seedNow); V = snapshot(); log = []; began = performance.now(); sel = hover = null; busy = true;
  tips = store.get("taught") ? [] : ["start", "dice", "guard", "range"];
  stage.reset(); buildFight(); const ev = F.start(); draw(); stage.menu(false); await wait(1300); await act(ev); busy = false; draw(); tip("start");
}
const snapshot = () => ({ you: { hull: F.you.hull, guard: F.you.guard, supplies: F.you.supplies, a: Object.fromEntries(Object.entries(F.you.areas).map(([k, v]) => [k, v.hp])) }, foe: { hull: F.foe.hull, guard: F.foe.guard, supplies: F.foe.supplies, a: Object.fromEntries(Object.entries(F.foe.areas).map(([k, v]) => [k, v.hp])) }, plan: F.foe.intent, energy: F.energy ?? NUM.energy });

function buildFight() {
  ui.innerHTML = `<svg id="lines"></svg><div id="marks"></div>
    <div id="tools"><button class="sc" data-t="help">Rules</button><button class="sc" data-t="log">Log</button><button class="sc" data-t="speed"></button><button class="sc" data-t="sound"></button><button class="sc" data-t="quit">Leave</button></div>
    <div id="time"></div><div id="foe" class="plate hit"></div><div id="you" class="plate"></div><div id="cap"></div><div id="hand"></div>
    <div id="side"><div id="items"></div><div id="en"></div><div id="piles"></div><button id="end" class="big">End turn<small>E</small></button></div>
    <div id="ban"></div><div id="die"><canvas></canvas><div class="t"></div><div class="r"></div></div>`;
  die = new Die($("#die canvas"));
  $("#end").onclick = endTurn;
  $("#tools").onclick = (e) => { const t = e.target.dataset.t; if (t === "help") help(); if (t === "log") showLog(); if (t === "quit") confirmLeave(); if (t === "speed") cycleSpeed(); if (t === "sound") toggleSound(); };
  for (const who of ["foe", "you"]) for (const a of AREAS) { const m = el("div", `mk ${who}`); m.dataset.k = who + a; m.onclick = () => target(who, a); m.onmouseenter = () => { m.classList.contains("can") && sfx("hover"); }; $("#marks").append(m); }
  $("#lines").innerHTML = ["foe", "you"].flatMap((w) => AREAS.map((a) => `<g data-k="${w + a}"><line/><circle r="3.5"/></g>`)).join("");
  $("#hand").onmouseleave = () => { hover = null; layoutHand(); slip(); };
  labels(); fit(); stage.onFrame = place;
}
function labels() { const s = $("[data-t=speed]"); if (s) { s.textContent = `Speed ${SPEEDS[speedI]}×`; $("[data-t=sound]").textContent = soundOn ? "Sound on" : "Sound off"; } }
function cycleSpeed() { speedI = (speedI + 1) % SPEEDS.length; stage.speed = SPEEDS[speedI]; store.set("speed", SPEEDS[speedI]); labels(); }
function toggleSound() { soundOn = !soundOn; wake(); setSound(soundOn); store.set("sound", soundOn ? "on" : "off"); labels(); }
setSound(soundOn);

/* Markers sit beside the part they name, always the same size. */
const OFF = {
  foe: { close: { hull: [88, 72], sail: [0, -6], weapons: [-20, 62], crew: [62, -46], cargo: [-60, 74] }, far: { hull: [74, 62], sail: [0, -34], weapons: [-136, -4], crew: [136, -4], cargo: [-66, 62] } },
  you: { hull: [118, 24], sail: [-92, -34], weapons: [60, -40], crew: [-112, 6], cargo: [-140, -26] }
};
let kk = 0, spot = {};
function place(dt) {
  if (!F || !$("#marks")) return; kk += ((F.shownRange === "close" ? 1 : 0) - kk) * Math.min(1, dt * 5);
  const H = innerHeight / scale, W = innerWidth / scale;
  const all = [];
  for (const who of ["foe", "you"]) for (const a of AREAS) {
    const p = stage.at(who, a), x = p.x / scale, y = p.y / scale; let o = OFF[who][a];
    if (who === "foe") { const f = OFF.foe.far[a], c = OFF.foe.close[a]; o = [f[0] + (c[0] - f[0]) * kk, f[1] + (c[1] - f[1]) * kk]; }
    all.push({ who, a, x, y, mx: x + o[0], my: y + o[1] });
  }
  const box = (m) => { const you = m.who === "you"; m.mx = Math.max(you && m.my > H - 470 ? 325 : 50, Math.min(W - (you ? 50 : 350), m.mx)); m.my = Math.max(80, Math.min(H - 318, m.my)); };
  all.forEach(box);
  /* No two markers may overlap: push each colliding pair apart along its shorter gap. */
  for (let pass = 0; pass < 12; pass++) { let moved = false;
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const p = all[i], q = all[j], dx = q.mx - p.mx, dy = q.my - p.my, ox = 98 - Math.abs(dx), oy = 50 - Math.abs(dy);
      if (ox <= 0.5 || oy <= 0.5) continue; moved = true;
      if (oy < ox) { const s = (dy < 0 ? -1 : 1) * oy / 2; p.my -= s; q.my += s; } else { const s = (dx < 0 ? -1 : 1) * ox / 2; p.mx -= s; q.mx += s; } box(p); box(q); }
    if (!moved) break; }
  for (const { who, a, x, y, mx, my } of all) { const k = who + a, s = spot[k] ||= { x: mx, y: my }, e = Math.min(1, dt * 9); s.x += (mx - s.x) * e; s.y += (my - s.y) * e;
    const g = $(`g[data-k=${k}]`), l = g.firstChild, c = g.lastChild; $(`[data-k=${k}].mk`).style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`;
    l.setAttribute("x1", x); l.setAttribute("y1", y); l.setAttribute("x2", s.x); l.setAttribute("y2", s.y); c.setAttribute("cx", x); c.setAttribute("cy", y);
  }
}

/* ───────────── drawing ───────────── */
const stateOf = (hp, max) => (hp <= 0 ? "disabled" : hp <= max / 2 ? "damaged" : "sound");
function draw() {
  if (!F) return; F.shownRange ??= F.range; drawFoe(); drawYou(); drawTime(); drawMarks(); drawHand(); drawSide(); drawCap(); slip(); ask();
}
const bar = (hp, max, cls, mark) => { const f = hp / max; return `<div class="bar ${cls}"><i class="lag" style="transform:scaleX(${f})"></i><i style="transform:scaleX(${f})"></i>${mark ? `<span class="mark" style="left:${mark * 100}%"></span>` : ""}<b>${hp} / ${max}</b></div>`; };
/* bars animate only if the node survives, so plates are built once and then updated */
function setBar(root, hp, max) { root.querySelectorAll(".bar i").forEach((i) => (i.style.transform = `scaleX(${hp / max})`)); root.querySelector(".bar b").textContent = `${hp} / ${max}`; }
function drawFoe() {
  const r = $("#foe"), f = F.foe, v = V.foe;
  if (!r.dataset.ok) { r.dataset.ok = 1; r.innerHTML = `<h2>${FOE.name}</h2><div class="sc sub">${FOE.kind} · ${FOE.captain}</div>${bar(v.hull, f.maxHull, "", NUM.hullLow)}<div class="chips"></div><div id="plan"></div><div id="ways"></div>`; }
  setBar(r, v.hull, f.maxHull);
  const ch = [`<span class="chip o">Supplies ${v.supplies}</span>`]; if (v.guard) ch.push(`<span class="chip g">Guard ${v.guard}</span>`); if (f.hold) ch.push(`<span class="chip r">Held in place</span>`); if (f.weaken) ch.push(`<span class="chip r">Next attack −${f.weaken}</span>`); for (const a in f.burn) ch.push(`<span class="chip r">${AREA_NAME[a]} burning ${f.burn[a].n}</span>`);
  $(".chips", r).innerHTML = ch.join("");
  const p = V.plan, key = JSON.stringify(p), pl = $("#plan"); if (p && pl.dataset.k !== key) { const was = pl.dataset.k; pl.dataset.k = key; pl.innerHTML = `<div class="sc">Its next turn</div><h3>${p.name}</h3><p>${planText(p)}</p>`; if (was) { pl.classList.remove("new"); void pl.offsetWidth; pl.classList.add("new"); } }
  const m = F.foe.areas, fr = (a) => 1 - v.a[a] / m[a].max, low = Math.min(1, (1 - v.hull / f.maxHull) / (1 - NUM.hullLow)), fav = { thorgrim: 0, thora: 1, eirikur: 2 }[F.captain.id], open = v.a.crew <= 0 || v.hull <= f.maxHull * NUM.hullLow;
  const rows = [["Sink", [1 - v.hull / f.maxHull]], ["Strip", [fr("weapons"), fr("sail")]], [open ? "Demand now" : "Yield", [Math.max(fr("crew"), low)]]];
  $("#ways").innerHTML = rows.map(([n, ps], i) => `<div class="way ${i === fav ? "fav" : ""} ${i === 2 && open ? "open" : ""}"><b>${n}</b><span class="pips">${ps.map((x) => `<span><i style="transform:scaleX(${Math.max(0, x)})"></i></span>`).join("")}</span></div>`).join("");
}
function drawYou() {
  const r = $("#you"), v = V.you;
  if (!r.dataset.ok) { r.dataset.ok = 1; r.innerHTML = `<div class="row"><h2>Your longship</h2><span class="sc" style="font-size:11px" id="rg"></span></div>${bar(v.hull, F.you.maxHull, "mine")}<div class="chips"></div><div class="crew"></div>`; }
  setBar(r, v.hull, F.you.maxHull); $("#rg").textContent = F.shownRange === "far" ? "At Far" : "At Close";
  $(".chips", r).innerHTML = `<span class="chip o">Supplies ${v.supplies}</span>${v.guard ? `<span class="chip g">Guard ${v.guard}</span>` : ""}`;
  $(".crew", r).innerHTML = F.crew.map((c) => `<div class="${c.injured ? "down" : ""}"><img src="${c.portrait}" alt=""><span>${c.name.split(" ")[0]}<small>${c.injured ? "Injured" : AREA_NAME[c.station]}</small></span></div>`).join("");
}
function drawTime() { const t = F.outcome ? [] : F.timeline(8); $("#time").innerHTML = `<span class="sc">Turns</span>` + t.map((w, i) => `<span class="tk ${w} ${i ? "" : "now"}" title="${w === "you" ? "You" : FOE.name}">${w === "you" ? `<img src="${F.captain.portrait}" alt="You">` : WOLF}</span>`).join(""); }

function focus() { return sel || hover; }
function drawMarks() {
  if (!$("#marks")) return;
  const ref = focus(), o = ref && !busy ? F.read(ref.ref) : null, pend = F.pending && !busy ? F.pending : null;
  let guard = V.you.guard; const inc = {}; if (V.plan && V.plan.hits && F.phase === "you") for (const h of V.plan.hits) { const b = Math.min(guard, h.n); guard -= b; inc[h.area] = [(inc[h.area] ? inc[h.area][0] : 0) + h.n, (inc[h.area] ? inc[h.area][1] : 0) + h.n - b]; }
  for (const who of ["foe", "you"]) for (const a of AREAS) {
    const m = $(`[data-k=${who + a}].mk`), hp = a === "hull" ? V[who].hull : V[who].a[a], max = a === "hull" ? F[who].maxHull : F[who].areas[a].max, st = a === "hull" ? (hp <= max * 0.25 ? "damaged" : "sound") : stateOf(hp, max);
    const pick = pend ? who === "foe" && pend.areas.includes(a) : sel && o && o.targets && o.targets.side === who && o.targets.areas.includes(a);
    const aim = !pend && o && !o.targets && o.dmg != null && who === "foe" && o.card.area === a; let ghost = 0;
    if (pend && pick) ghost = pend.n; else if (o && o.dmg != null && who === "foe" && (aim || (o.targets && o.targets.areas.includes(a) && sel))) ghost = o.dmg;
    m.className = `mk ${who} ${st} ${pick ? "can" : ""} ${aim ? "aim" : ""} ${(sel && o && o.targets && !pick) || (pend && !pick) ? "dim" : ""}`;
    const g = Math.min(ghost, hp) / max, bad = who === "you" && inc[a];
    m.innerHTML = `<div class="n"><span>${AREA_NAME[a]}</span><b>${hp <= 0 && a !== "hull" ? "✕" : hp}</b></div><div class="h"><i style="transform:scaleX(${hp / max})"></i>${g > 0 ? `<u style="left:${((hp / max) - g) * 100}%;width:${g * 100}%"></u>` : ""}</div>${ghost ? `<span class="in">−${ghost}</span>` : ""}${bad ? `<span class="in ${bad[1] ? "" : "zero"}">${bad[0] !== bad[1] ? `<s>${bad[0]}</s>` : ""}−${bad[1]}</span>` : ""}`;
  }
}

function cardHTML(ref, o) {
  const c = o.card, d = o.odds, best = c.best, s = c.crew && CREW[c.crew], v = (r) => (c.dmg && c.dmg[r] != null ? " " + o.scale(c.dmg[r]) : "");
  const bandOn = (r) => !(c.only && c.only !== r) && !(c.dmg && c.dmg[r] == null);
  const bands = ["close", "far"].map((r) => `<div class="vvc-band ${bandOn(r) ? "on" : ""} ${best === r ? "best" : ""} ${c.move === r ? "shift" : ""}">${r === "close" ? "Close" : "Far"}${v(r)}</div>`).join("");
  return `<article class="vvc vvc--hand ${s ? "vvc--crew" : ""}" style="--plate:${STAT_COLOR[c.stat]}"><span class="vvc-bar"></span>${s ? `<div class="vvc-seal"><span class="face" style="background-image:url('${s.portrait}')"></span></div>` : ""}
    <div class="vvc-in"><div class="vvc-head"><div class="vvc-cost">${c.cost}</div><div class="vvc-titles"><div class="vvc-title ${c.name.length > 15 ? "long" : ""}">${c.name}</div></div><div class="vvc-stat"><span>${c.stat}</span></div></div>
    <div class="vvc-art"><img src="${c.art}" alt="" draggable="false"></div><div class="vvc-range">${bands}</div>
    <div class="vvc-rules"><div class="vvc-sure"><p>${sure(o, F)}</p></div><div class="vvc-split"><i></i><span class="vvc-d20">d20</span><i></i></div>
    <div class="vvc-roll"><p><span class="vvc-tgt">${pct(d.any)}</span>${lucky(o, F, "bonus")}</p></div>
    <div class="vvc-odds"><div class="vvc-meter"><i class="m-miss" style="width:${d.none * 100}%"></i><i class="m-bon" style="width:${d.bonus * 100}%"></i><i class="m-grt" style="width:${d.greater * 100}%"></i></div></div></div></div></article>`;
}
let dealt = new Set();
function drawHand() {
  const h = $("#hand"), keep = new Set(F.hand.map((c) => "c" + c.uid)); h.querySelectorAll(".slot:not(.gone)").forEach((s) => keep.has(s.id) || s.remove());
  F.hand.forEach((c, i) => {
    let s = document.getElementById("c" + c.uid); const o = F.read(c.id), fresh = !s;
    if (fresh) { s = el("div", "slot dealt"); s.id = "c" + c.uid; s.style.animationDelay = T(i * 55) + "ms"; h.append(s); setTimeout(() => s.classList.remove("dealt"), 700); s.onmouseenter = () => { if (sel) return; hover = { where: c.uid, ref: c.id, id: s.id }; sfx("hover"); layoutHand(); drawMarks(); slip(); }; s.onmouseleave = () => { if (hover && hover.id === s.id) { hover = null; layoutHand(); drawMarks(); slip(); } }; s.onclick = () => choose({ where: c.uid, ref: c.id, id: s.id }); drag(s, c); }
    const why = F.phase === "you" ? o.why : null, isSel = sel && sel.where === c.uid;
    s.className = `slot ${s.classList.contains("dealt") ? "dealt" : ""} ${why ? "no" : ""} ${why && why.startsWith("Only at") ? "locked" : ""} ${why && why.includes("injured") ? "hurt" : ""} ${isSel ? "sel" : ""}`;
    s.innerHTML = cardHTML(c.id, o) + (why && why !== "Not enough energy" ? `<span class="why">${why}</span>` : "") + `<span class="key">${i + 1}</span>`;
  }); layoutHand();
}
function layoutHand() {
  const h = $("#hand"); if (!h || !F) return; const W = h.clientWidth, n = F.hand.length, step = Math.min(196, (W - 188) / Math.max(1, n - 1)), x0 = (W - 188 - step * (n - 1)) / 2, act = focus();
  F.hand.forEach((c, i) => { const s = document.getElementById("c" + c.uid); if (!s) return; const up = act && act.where === c.uid, k = i - (n - 1) / 2; s.style.zIndex = up ? 30 : i; s.style.transform = `translate(${x0 + step * i}px,${up ? -26 : Math.abs(k) * 3}px) rotate(${up ? 0 : k * 0.9}deg) scale(${up ? 1.1 : 1})`; });
}
/* the slip: how the odds are made, and the greater effect */
function slip() {
  const old = $("#slip"); old && old.remove(); const f = focus(); if (!f || busy || !F || $("#tip")) return; const o = F.read(f.ref), c = o.card; if (!o.odds) { return; }
  const d = o.odds, s = el("div", "plate"); s.id = "slip"; const parts = [`${STAT_NAME[c.stat]} ${d.stat}`]; if (d.range) parts.push(`best range ${d.range}`);
  s.innerHTML = `${f.ref === "ability" ? `<span class="sc">For certain</span><p>${sure(o, F)}</p>` : ""}<span class="sc">On a d20</span><p>${parts.join(" + ")}. Roll <b>${d.need}+</b> to land it: <b>${pct(d.any)}</b>.${f.ref === "ability" ? " " + lucky(o, F, "bonus") : ""}</p><span class="sc m">Greater effect · ${pct(d.greater)}</span><p>${lucky(o, F, "greater")}</p>`;
  ui.append(s); const h = s.offsetHeight, H = innerHeight / scale;
  if (f.ref === "ability") { s.style.left = "280px"; s.style.top = H - h - 20 + "px"; return; }
  const r = document.getElementById(f.id), hand = $("#hand"); if (!r) return s.remove(); const i = F.hand.findIndex((x) => x.uid === f.where), W = hand.clientWidth, n = F.hand.length, step = Math.min(196, (W - 188) / Math.max(1, n - 1)), x = 284 + (W - 188 - step * (n - 1)) / 2 + step * i;
  s.style.left = Math.max(284, Math.min(innerWidth / scale - 520, x - 37)) + "px"; s.style.top = H - 14 - 263 - 26 - 28 - h - 8 + "px";
}
function drawCap() {
  const c = F.captain, o = F.read("ability"), spent = F.abilityUsed, d = o.odds, q = $("#cap");
  q.innerHTML = `<div class="vvl vvl--rail ${spent ? "is-spent" : ""} ${sel && sel.ref === "ability" ? "sel" : ""} ${o.why && !spent ? "no" : ""}" role="button" tabindex="0"><img class="vvl-img" src="${c.portrait}" alt=""><div class="vvl-who"><div class="a">${c.name}</div><div class="b">${c.by}</div></div>
    <div class="vvl-ab"><div class="vvl-abhead"><span class="vvc-cost">${c.ability.cost}</span><span class="vvl-abname">${c.ability.name}</span><span class="vvl-once">${spent ? "Spent" : "Q · 1×/turn"}</span></div><p class="vvl-abtx">${sure(o, F)}</p>${spent ? '<span class="vvl-stamp">Back next turn</span>' : ""}</div></div>`;
  const b = q.firstChild; b.onclick = () => choose({ where: "ability", ref: "ability" }); b.onmouseenter = () => { if (!sel) { hover = { where: "ability", ref: "ability" }; drawMarks(); slip(); } }; b.onmouseleave = () => { if (hover && hover.ref === "ability") { hover = null; drawMarks(); slip(); } };
}
function drawSide() {
  const it = $("#items"); it.innerHTML = "";
  for (const id of F.items) { const k = ITEMS[id], o = F.read(id), b = el("button", `vvk ${o.why ? "no" : ""} ${sel && sel.ref === id ? "sel" : ""}`, `<span class="vvk-slash"></span><span class="vvk-glyph">${GLYPH[k.glyph]}</span><span class="vvk-name">${k.name}</span><span class="vvk-foot"><span class="vvk-cost">${k.cost}</span><span class="vvk-once">One<br>use</span></span>`); b.title = k.text; b.onclick = () => choose({ where: id, ref: id }); it.append(b); }
  const e = V.energy; $("#en").innerHTML = `<span class="sc">Energy</span><span class="o">${[0, 1, 2].map((i) => `<i class="${i < e ? "" : "x"}"></i>`).join("")}</span>`;
  $("#piles").innerHTML = `<button class="sc" data-p="draw"><b>${F.draw.length}</b>Draw</button><button class="sc" data-p="discard"><b>${F.discard.length}</b>Discard</button>`; $("#piles").onclick = (x) => { const b = x.target.closest("button"); b && pile(b.dataset.p); };
  const b = $("#end"), my = F.phase === "you" && !busy && !F.pending; b.disabled = !my; const any = my && (F.hand.some((c) => !F.read(c.id).why) || !F.read("ability").why || F.items.some((i) => !F.read(i).why)); b.classList.toggle("pulse", my && !any);
}
function ask(text) {
  const o = $("#ask"); o && o.remove(); if (busy || !F) return; let t = text;
  if (F.pending) t = `It landed. Choose a second area to hit for <b>${F.pending.n}</b>.`; else if (sel) { const r = F.read(sel.ref); if (r.targets) t = r.targets.side === "foe" ? `Choose an area of ${FOE.name}<kbd>Esc</kbd>` : "Choose what to mend on your ship<kbd>Esc</kbd>"; }
  if (t) { const a = el("div", "", t); a.id = "ask"; ui.append(a); }
}

/* ───────────── playing ───────────── */
function choose(c) {
  if (busy || !F || F.phase !== "you" || F.pending) return; const o = F.read(c.ref);
  if (o.why) { flashWhy(o.why); return; }
  if (o.targets) { sel = sel && sel.where === c.where ? null : c; hover = null; sfx("card"); draw(); return; }
  commit(c);
}
function flashWhy(t) { sfx("none"); const o = $("#ask"); o && o.remove(); const a = el("div", "", t); a.id = "ask"; ui.append(a); clearTimeout(flashWhy.t); flashWhy.t = setTimeout(() => a.remove(), 1200); }
function target(who, a) {
  if (busy || !F) return;
  if (F.pending) { if (who === "foe" && F.pending.areas.includes(a)) resolve(F.choose(a), F.pending); return; }
  if (!sel) return; const o = F.read(sel.ref); if (o.targets && o.targets.side === who && o.targets.areas.includes(a)) commit(sel, a);
}
function commit(c, a) { sel = hover = null; const s = c.id && document.getElementById(c.id); if (s) { s.classList.add("gone"); s.style.transform += " translateY(-190px) scale(.8)"; setTimeout(() => s.remove(), 360); } sfx("card"); resolve(F.play(c.where, a)); }
async function resolve(ev) { if (!ev.length) return; busy = true; dropTip(); draw(); await act(ev); busy = false; sync(); draw(); if (F.outcome) return finish(); nextTip(); }
async function endTurn() { if (busy || !F || F.phase !== "you" || F.pending) return; sel = hover = null; sfx("card"); resolve(F.endTurn()); }
function sync() { V = snapshot(); F.shownRange = F.range; }
function drag(s, c) {                               // or drag a card up, or onto an area
  s.onpointerdown = (e) => { if (busy || e.button) return; const x0 = e.clientX, y0 = e.clientY; let on = false;
    const mv = (m) => { if (!on && Math.hypot(m.clientX - x0, m.clientY - y0) > 14) { const o = F.read(c.id); if (o.why) return; on = true; hover = null; sel = { where: c.uid, ref: c.id, id: s.id }; draw(); } if (on) { const z = document.getElementById(s.id); z.style.transition = "none"; z.style.zIndex = 60; z.style.pointerEvents = "none"; const H = $("#hand").getBoundingClientRect(); z.style.transform = `translate(${(m.clientX - H.left) / scale - 94}px,${(m.clientY - H.bottom) / scale + 130}px) scale(.62)`; } };
    const up = (m) => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); if (!on) return; const z = document.getElementById(s.id); if (z) { z.style.transition = ""; z.style.pointerEvents = ""; } const o = F.read(c.id), hit = document.elementsFromPoint(m.clientX, m.clientY).find((q) => q.closest && q.closest(".mk.can")), q = sel; addEventListener("click", (k) => k.stopPropagation(), { capture: true, once: true }); setTimeout(() => {}, 0);
      if (o.targets && hit) { const k = hit.closest(".mk").dataset.k; commit(q, k.replace(/^(foe|you)/, "")); } else if (!o.targets && m.clientY < innerHeight - 290 * scale) { commit(q); } else if (!o.targets) { sel = null; draw(); } else draw(); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up); };
}

/* ───────────── acting it out ───────────── */
function say(html, cls) { log.push(`<li class="${cls || ""}">${html}</li>`); }
const nameOf = (who) => (who === "you" ? "your" : "their");
/* Labels that rise from the same place close together take the next line down. */
const lanes = {};
function lane(k) { const now = performance.now(), l = (lanes[k] ||= { t: 0, n: 0 }); l.n = now - l.t < 750 / Math.sqrt(SPEEDS[speedI]) ? (l.n + 1) % 4 : 0; l.t = now; return l.n; }
function pop(who, area, text, cls = "") {
  const p = stage.at(who, area), n = el("div", `num ${cls}`, text), x = p.x / scale + (Math.random() - 0.5) * 34, y = Math.max(90, Math.min(p.y / scale, innerHeight / scale - 380)) + lane(who + area) * 30; ui.append(n);
  n.animate([{ transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(.4)`, opacity: 0 }, { transform: `translate(${x}px,${y - 26}px) translate(-50%,-50%) scale(1.25)`, opacity: 1, offset: 0.16 }, { transform: `translate(${x}px,${y - 34}px) translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.65 }, { transform: `translate(${x}px,${y - 78}px) translate(-50%,-50%) scale(.95)`, opacity: 0 }], { duration: 1150 / Math.sqrt(SPEEDS[speedI]), easing: "ease-out" }).onfinish = () => n.remove();
}
async function banner(t, s, ms = 900) { const b = $("#ban"); b.innerHTML = t + (s ? `<small>${s}</small>` : ""); b.animate([{ opacity: 0, letterSpacing: ".12em" }, { opacity: 1, letterSpacing: "0", offset: 0.18 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: T(ms) }); await wait(ms * 0.62); }
function rings(from, to) { const a = stage.at(from, "crew"), b = stage.at(to, "crew"); for (let i = 0; i < 4; i++) { const r = el("div", "ring"); ui.append(r); r.animate([{ transform: `translate(${a.x / scale}px,${a.y / scale}px) scale(.5)`, opacity: 1 }, { transform: `translate(${b.x / scale}px,${b.y / scale}px) scale(${3.4 - i * 0.3})`, opacity: 0.1 }], { duration: T(560), delay: T(i * 90), fill: "backwards", easing: "ease-out" }).onfinish = () => r.remove(); } return wait(430); }
const SHOW = {
  axes: (a) => shot("throw", "axe", 5, a, 440, 2.4), ram: () => { sfx("big"); return stage.lunge(3.4); }, spears: (a) => shot("throw", "spear", 5, a, 560, 3), rake: () => { sfx("big"); return stage.lunge(2.4); }, stones: (a) => shot("throw", "stone", 5, a, 540, 3.4),
  fire: (a) => shot("arrow", "arrow", 9, a, 640, 5, true), archers: (a) => shot("arrow", "arrow", 9, a, 560, 3.6), seam: (a) => shot("arrow", "arrow", 3, a, 460, 2), loose: (a) => shot("arrow", "arrow", 8, a, 560, 4), hold: (a) => shot("arrow", "arrow", 6, a, 660, 5.4, true), volley: (a) => shot("arrow", "arrow", 16, a, 680, 6),
  iron: () => { sfx("throw"); return stage.harpoon(); }, needle: (a) => shot("arrow", "arrow", 1, a, 340, 0.7), pitch: (a) => shot("throw", "flask", 1, a, 620, 4),
  horn: () => { sfx("horn"); return rings("you", "foe"); }, mock: () => { sfx("shout"); return rings("you", "foe"); }, terms: () => { sfx("shout"); return rings("you", "foe"); }, beat: () => { sfx("shield"); return rings("you", "foe"); }, rally: () => { sfx("shout"); return wait(160); }, verse: () => { sfx("shout"); return rings("you", "foe"); }
};
const shot = (s, kind, n, a, dur, arc, fire) => { sfx(s); return stage.shoot(kind, n, "you", "foe", a, { dur, arc, fire }); };
const FOE_SHOW = {
  axes: async (h) => { sfx("throw"); stage.foeLunge(2.2); await stage.shoot("axe", 5, "foe", "you", h.area, { dur: 460, arc: 2, spread: 0.7 }); }, rush: async (h) => { sfx("shout"); stage.foeLunge(4.4); await stage.shoot("spear", 5, "foe", "you", h.area, { dur: 420, arc: 1.6 }); },
  shoot: async (h, fire) => { sfx("arrow"); await stage.shoot("arrow", 9, "foe", "you", h.area, { dur: 640, arc: 5, fire }); }
};
const CREWNAME = (id) => CREW[id].name.split(" ")[0];

async function act(events) {
  let i = -1, plan = null, hitN = 0;
  for (const e of events) {
    i++; if (!F) return;
    switch (e.t) {
      case "yourTurn": say(`Turn ${e.round}`, "t"); V.energy = NUM.energy; if (e.round > 1) { sfx("drum"); drawSide(); await banner("Your turn", null, 700); } break;
      case "draw": sfx("card"); drawHand(); await wait(120); break;
      case "play": {
        V.energy = F.energy; drawSide(); drawCap(); const a = e.area; say(`<b>${e.card.name}</b>${e.card.dmg && a ? `, at ${nameOf("foe")} ${AREA_NAME[a]}` : ""}.`, "y");
        const mv = events[i + 1]; if (e.card.rams && mv && mv.t === "move") { F.shownRange = "close"; await stage.move("close"); mv.done = true; }
        const fx = SHOW[e.card.id]; if (fx) await fx(a || "hull"); break;
      }
      case "roll": await roll(e); break;
      case "hit": {
        const who = e.who, foe = who === "foe";
        if (!foe && plan && !e.quiet) { const h = plan.hits[hitN++] || plan.hits[0]; const id = plan.id; await (id === "axes" || id === "weapons" || id === "crew" ? FOE_SHOW.axes(h) : id === "rush" ? FOE_SHOW.rush(h) : FOE_SHOW.shoot(h, ["sail", "cargo"].includes(id) || (id === "arrows" && h.area === "sail"))); }
        if (e.blocked) { sfx("shield"); stage.guardFx(who); V[who].guard = Math.max(0, V[who].guard - e.blocked); pop(who, "weapons", `Blocked ${e.blocked}`, "good sm"); }
        if (e.n) { stage.impact(who, e.area, e.n); sfx(e.area === "sail" ? "cloth" : e.n >= 12 ? "big" : "wood"); if (e.area === "hull") V[who].hull = e.left; else V[who].a[e.area] = e.left; pop(who, e.area, `−${e.n}`, foe ? "foe" : "me"); if (e.area === "hull") stage[who].hullState(e.left / F[who].maxHull); } else if (!e.blocked) pop(who, e.area, "Nothing left to hit", "sm");
        say(`${foe ? "Their" : "Your"} ${AREA_NAME[e.area]} takes <b>${e.n}</b>${e.blocked ? ` (${e.blocked} blocked)` : ""}.`, foe ? "y" : "e"); plates(); await wait(e.extra ? 330 : 260); break;
      }
      case "areaState": { stage[e.who].areaState(e.area, e.state); if (e.state === "disabled") { stage.fire(e.who, e.area, e.area === "crew" ? 0 : 5); sfx("big"); await banner(`${e.who === "foe" ? "Their" : "Your"} ${AREA_NAME[e.area]} ${e.area === "crew" ? "is broken" : e.area === "weapons" ? "are wrecked" : "is wrecked"}`, WRECK[e.who][e.area], 1500); } else pop(e.who, e.area, "Damaged", "sm"); say(`${e.who === "foe" ? "Their" : "Your"} ${AREA_NAME[e.area]}: ${e.state}.`, e.who === "foe" ? "y" : "e"); break; }
      case "suppliesLost": V[e.who].supplies = Math.max(0, V[e.who].supplies - e.n); pop(e.who, "cargo", `${e.n} supplies burned`, "sm"); plates(); break;
      case "supplies": V.you.supplies += e.n; plates(); break;
      case "injured": say(`<b>${CREW[e.crew].name}</b> is injured.`, "e"); await banner(`${CREWNAME(e.crew)} is hurt`, `Mend your ${AREA_NAME[CREW[e.crew].station]} to get them back on their feet.`, 1700); drawYou(); break;
      case "recover": say(`${CREW[e.crew].name} is back.`, "y"); pop("you", CREW[e.crew].station, `${CREWNAME(e.crew)} is back`, "good sm"); break;
      case "guard": sfx("shield"); V[e.who].guard = e.total; pop(e.who, "weapons", `Guard ${e.n}`, "good sm"); stage.guardFx(e.who); plates(); await wait(170); break;
      case "guardGone": V[e.who].guard = 0; plates(); break;
      case "mend": { sfx("mend"); const v = V[e.who]; if (e.area === "hull") { v.hull += e.n; stage[e.who].hullState(v.hull / F[e.who].maxHull); } else { v.a[e.area] += e.n; const st = stateOf(v.a[e.area], F[e.who].areas[e.area].max); stage[e.who].areaState(e.area, st); if (st !== "disabled") stage.fire(e.who, e.area, 0); } v.supplies = Math.max(0, v.supplies - (e.who === "you" ? e.cost || 0 : NUM.mendCost)); pop(e.who, e.area, `+${e.n}`, "good"); say(`${e.who === "you" ? "You mend" : "They mend"} ${e.n} ${AREA_NAME[e.area]}.`, e.who === "you" ? "y" : "e"); plates(); await wait(380); break; }
      case "move": if (e.done) break; F.shownRange = e.to; sfx("splash"); say(`${e.who === "you" ? "You" : "They"} move to ${e.to === "far" ? "Far" : "Close"}.`, e.who === "you" ? "y" : "e"); drawYou(); await stage.move(e.to, e.hauled); if (e.hauled) stage.unline(); break;
      case "cannotMove": pop("you", "sail", "Sail wrecked: no move", "sm"); break;
      case "hold": pop("foe", "sail", "Held", "foe sm"); say("They cannot change range next turn.", "y"); drawFoe(); await wait(200); break;
      case "weaken": pop("foe", "weapons", `Next attack −${e.n}`, "foe sm"); await wait(200); break;
      case "delay": pop("foe", "crew", "Slowed", "foe sm"); say("Their next turn comes later.", "y"); drawTime(); await wait(200); break;
      case "burn": sfx("fire"); stage.fire("foe", e.area, 12); pop("foe", e.area, "Burning", "foe sm"); await wait(220); break;
      case "burning": sfx("fire"); if (!F.foe.burn[e.area]) setTimeout(() => F && F.state("foe", e.area) !== "disabled" && stage.fire("foe", e.area, 0), 700); break;
      case "demand": sfx("horn"); await banner(e.yes ? "They have had enough" : "They spit into the sea", e.yes ? null : "Not beaten down yet", 1100); break;
      case "choose": say("A second area may be hit.", "y"); break;
      case "plan": V.plan = e.plan; if (!events.slice(i + 1).some((x) => x.t === "foeAct")) { drawFoe(); drawMarks(); } break;
      case "endTurn": drawHand(); await wait(160); break;
      case "foeTurn": say(FOE.name, "t"); drawTime(); break;
      case "foeAct": plan = e.plan; hitN = 0; V.plan = e.plan; drawFoe(); await banner(e.plan.name, null, 850); break;
      case "leaving": await banner("Their sail is filling", `Gone in ${e.left} more turn${e.left > 1 ? "s" : ""}. Wreck the Sail to keep them here.`, 1700); break;
      case "end": stage.unline(); sfx(e.outcome === "lost" ? "lose" : "win"); busy = true; $("#hand").style.opacity = 0; await stage.end(e.outcome); break;
    }
  }
}
const WRECK = {
  foe: { sail: "They cannot change range, or leave.", weapons: "They cannot attack. They will run for it.", crew: "You can demand surrender.", cargo: "No supplies left to mend with." },
  you: { sail: "You cannot change range. They act more often.", weapons: "Your attacks do half damage.", crew: "Guarding and mending work half as well.", cargo: "Your supplies are gone." }
};
function plates() { drawFoe(); drawYou(); drawMarks(); }

async function roll(e) {
  const d = $("#die"), t = $(".t", d), r = $(".r", d); t.textContent = ""; r.textContent = ""; r.className = "r"; d.classList.add("on"); sfx("dice");
  await die.roll(e.die, T(560)); t.textContent = e.die === 20 ? "A natural 20" : e.die === 1 ? "A natural 1" : `${e.die} + ${e.mod} = ${e.total}, needs ${NUM.target}`;
  const name = STAT_NAME[e.stat];
  if (!e.hit) { r.textContent = "No bonus"; sfx("none"); say(`${name} roll ${e.die}+${e.mod}: no bonus.`); await wait(430); }
  else if (e.luck == null) { r.textContent = "Greater effect"; r.classList.add("great"); sfx("great"); say(`Rolled a 20: <b>greater effect</b>.`, "y"); await wait(650); }
  else { r.textContent = "Bonus"; r.classList.add("hit"); sfx("good"); await wait(270); sfx("dice"); await die.roll(e.luck, T(380), true); t.textContent = `Luck: ${e.luck} + ${e.luckMod}, needs ${NUM.luckTarget}`; if (e.great) { r.textContent = "Greater effect"; r.className = "r great"; sfx("great"); } say(`${name} roll ${e.die}+${e.mod}: ${e.great ? "<b>greater effect</b>" : "bonus"}.`, "y"); await wait(e.great ? 620 : 330); }
  d.classList.remove("on");
}

/* ───────────── teaching, one thing at a time ───────────── */
const TIPS = {
  start: () => `<b>Play cards with your three energy.</b> The top half of a card always happens. The bottom half is a bonus, and the percentage is your chance of getting it. Dice only ever help you.`,
  guard: () => `<b>The red badges on your ship are the next attack.</b> ${FOE.name} always does exactly what its plate says. Guard soaks it up. Change the fight, and it may change its plan.`,
  range: () => `<b>You are at Close.</b> Cards marked “an area you choose” now let you pick the target. Wreck Weapons to stop the attacks, Sail to pin them, Crew to make them yield.`,
  dice: () => `<b>Your captain can act once every turn,</b> bottom left, on top of your cards. It is what they are best at. End your turn when you are done; unused energy is lost.`
};
function tip(k) { if (!tips || !tips.includes(k) || $("#tip") || !F || F.outcome) return; tips = tips.filter((x) => x !== k); const t = el("div", "plate", `<p>${TIPS[k]()}</p><div class="f"><span class="sc">Tip</span><button class="btn">Got it</button></div>`); t.id = "tip"; const s = $("#slip"); s && s.remove(); ui.append(t); t.querySelector("button").onclick = () => { dropTip(); if (!tips.length) store.set("taught", 1); }; }
function dropTip() { const t = $("#tip"); t && t.remove(); if (tips && !tips.length) store.set("taught", 1); }
function nextTip() { if (!tips) return; if (F.stats.cards === 1) return tip("dice"); if (F.range === "close" && F.round > 1) tip("range"); if (F.round > 1) tip("guard"); }

/* ───────────── sheets ───────────── */
function sheet(inner) { const s = el("div", "sheet"); s.append(inner); s.onclick = (e) => { if (e.target === s) s.remove(); }; ui.append(s); return s; }
function help() {
  const p = el("div", "plate help", `<h1>How a fight works</h1>
  <div><h4>Your turn</h4>Five cards, three energy. Your captain’s ability costs energy too, and works once a turn. Unplayed cards are discarded.</div>
  <div><h4>Dice</h4>Every card does its first part for certain. Then roll a d20 and add your statistic: ${NUM.target} or more lands the bonus. A second roll with Luck can make it the greater effect. A 1 never lands, and a 20 always gives the greater effect.</div>
  <div><h4>Range</h4>Close or Far. Cards are strongest at the band filled with colour. Only cards change the range, and only while the ship’s Sail still works.</div>
  <div><h4>Areas</h4>Only Hull hits sink a ship. <b>Sail:</b> slower turns; wrecked, no moving or leaving. <b>Weapons:</b> weaker attacks; wrecked, the raider cannot attack at all, and you do half damage. <b>Crew:</b> weaker guarding and mending; wrecked, open to surrender. <b>Cargo:</b> holds the supplies that mending uses.</div>
  <div><h4>Winning</h4><b>Sink</b> them. <b>Strip</b> them: Weapons and Sail both wrecked. Or <b>make them yield</b>: once the Crew is wrecked or the Hull is under a quarter, land a card that demands surrender. A raider without Weapons runs: you win, but its cargo goes too.</div>
  <div><h4>Your crew</h4>Sigrún stands at Weapons, Ragna at Cargo. If their area is wrecked they are injured, and their card is dead until you mend it. Anyone still hurt at the end may be lost.</div>
  <div><h4>Keys</h4>1–9 cards · Q captain · E end turn · Esc cancel · L log · S speed · M sound</div>`); sheet(p);
}
function showLog() { const o = $("#log"); if (o) return o.remove(); const p = el("div", "plate", `<div style="display:flex;justify-content:space-between;align-items:center"><span class="fell" style="font-size:23px">The log</span><button class="btn">Close</button></div><ol>${log.join("")}</ol>`); p.id = "log"; p.querySelector("button").onclick = () => p.remove(); ui.append(p); const l = p.querySelector("ol"); l.scrollTop = l.scrollHeight; }
function pile(k) { const c = {}; F[k].forEach((x) => (c[x.id] = (c[x.id] || 0) + 1)); const p = el("div", "plate deck", `<h1>${k === "draw" ? "Still to draw" : "Discarded"}</h1>${F[k].length ? "" : "<p>Empty.</p>"}<ul>${Object.keys(c).sort((a, b) => CARDS[a].name.localeCompare(CARDS[b].name)).map((id) => `<li><span class="vvc-cost">${CARDS[id].cost}</span>${CARDS[id].name}${c[id] > 1 ? ` ×${c[id]}` : ""}<small style="color:${STAT_COLOR[CARDS[id].stat]}">${CARDS[id].stat}</small></li>`).join("")}</ul>`); sheet(p); }
function confirmLeave() { const p = el("div", "plate end", `<h1 style="font-size:30px">Leave the fight?</h1><p class="say">This only leaves the test. In the game you could not.</p><div class="btns"><button class="btn red">Leave</button><button class="btn ghost">Keep fighting</button></div>`); const s = sheet(p); p.querySelector(".red").onclick = () => { stage.onFrame = null; menu(); }; p.querySelector(".ghost").onclick = () => s.remove(); }

/* ───────────── the end ───────────── */
const ENDS = {
  sunk: [`${FOE.name} goes under`, "The stern lifts, and the sea closes. What floats is yours."],
  surrendered: [`${FOE.name} yields`, "A white shield climbs the mast. The oars come in."],
  stripped: [`${FOE.name} is beaten`, "No weapons, no sail. It can neither fight nor leave, and it knows."],
  withdrew: [`${FOE.name} got away`, "You are alive and it is running. So is everything in its hold."],
  lost: ["Your ship is lost", "Cold water, then a beach you know. You wash home. The expedition ends here."]
};
function finish() {
  const o = F.outcome, secs = Math.round((performance.now() - began) / 1000), time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`, st = F.stats, [h, s] = ENDS[o], choice = o === "surrendered" || o === "stripped";
  ["#hand", "#side", "#cap", "#foe", "#you", "#time", "#marks", "#lines", "#ask", "#tools"].forEach((q) => { const x = $(q); if (x) x.style.display = "none"; });
  const p = el("div", "plate end"), sh = el("div", "sheet"); sh.style.background = "linear-gradient(transparent,rgba(20,16,12,.6))"; sh.append(p); ui.append(sh);
  const crew = (F.rescues || []).map((r) => `<p><b>${CREW[r.crew].name}</b> was still hurt. Rescue roll ${r.die} + ${r.mod}, needs ${NUM.rescueTarget}: ${r.saved ? "<b>pulled through</b>." : "<b style='color:var(--madder)'>lost</b>."}</p>`).join("");
  const loot = (m) => { const l = F.loot(m); return l.cargo || l.salvage ? [l.cargo && `${l.cargo} crates of intact cargo`, l.salvage && `${l.salvage} loads of salvage${F.captain.id === "thorgrim" ? " (Nothing Wasted)" : ""}`].filter(Boolean).join(", ") : "Nothing"; };
  const render = (mercy) => {
    p.innerHTML = `<h1>${h}</h1><p class="say">${mercy === undefined ? s : mercy ? "You take the cargo whole, and leave them their lives." : "You break the ship up where it lies, and take the timber and iron."}</p>
      <div class="g"><div><h4>What you carry away</h4>${o === "lost" ? "<p>Nothing from this fight.</p>" : choice && mercy === undefined ? "<p>Your choice. Neither one is less, and nobody will remember it.</p>" : `<p>${loot(mercy)}.</p>`}${crew}${o !== "lost" ? `<p>Hull left: <b>${F.you.hull} of ${F.you.maxHull}</b>. It would carry on to the next fight.</p>` : ""}</div>
      <div><h4>This fight</h4><dl><dt>Time</dt><dd>${time}</dd><dt>Turns</dt><dd>${F.round}</dd><dt>Cards played</dt><dd>${st.cards}</dd><dt>${F.captain.ability.name}</dt><dd>${st.ability}×</dd><dt>Bonuses landed</dt><dd>${st.bonus} of ${st.rolls}</dd><dt>Greater effects</dt><dd>${st.greater}</dd><dt>Damage dealt / taken</dt><dd>${st.dealt} / ${st.taken}</dd></dl></div></div>
      <div class="btns">${choice && mercy === undefined ? `<button class="btn red" data-a="spare">Spare them: ${loot(true)}</button><button class="btn" data-a="finish">Finish them: ${loot(false)}</button>` : `<button class="btn red" data-a="again">Fight again</button><button class="btn" data-a="same">Same fight, same dice</button><button class="btn" data-a="menu">Choose a captain</button><button class="btn ghost" data-a="copy">Copy fight report</button>`}</div>`;
    p.querySelector(".btns").onclick = async (e) => { const a = e.target.dataset.a; if (a === "spare") render(true); if (a === "finish") render(false); if (a === "again") begin(); if (a === "same") begin(seedNow); if (a === "menu") { stage.onFrame = null; menu(); } if (a === "copy") { const t = report(time); try { await navigator.clipboard.writeText(t); e.target.textContent = "Copied"; } catch { const x = el("textarea"); x.value = t; x.style.cssText = "width:100%;height:150px;margin-top:10px;pointer-events:auto;user-select:text"; p.append(x); x.select(); } } };
  };
  render();
}
function report(time) { const s = F.stats; return [`Viking Voyage test fight: ${F.captain.name} ${F.captain.by}, ${F.outcome}, turn ${F.round}, ${time}`, `Seed ${F.seed} | cards ${s.cards}, ability ${s.ability}, consumables ${s.items} | bonus ${s.bonus}/${s.rolls}, greater ${s.greater} | dealt ${s.dealt}, taken ${s.taken}, Hull ${F.you.hull}/${F.you.maxHull}`, "", ...log.map((l) => { const d = el("div", "", l); return (l.includes('class="t"') ? "\n# " : "- ") + d.textContent; })].join("\n"); }

addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase();
  if (k === "escape") { const s = [...document.querySelectorAll(".sheet")].pop(); if (s && F && !F.outcome) return s.remove(); if ($("#log")) return $("#log").remove(); if (sel) { sel = null; draw(); } return; }
  if (k === "m") return toggleSound(); if (!F || F.outcome) return; if (k === "l") return showLog(); if (k === "s") return cycleSpeed(); if ($(".sheet")) return; if (/^[1-9qe]$/.test(k)) $("#tip button")?.click();
  if (k === "e") return endTurn(); if (k === "q") return choose({ where: "ability", ref: "ability" }); const n = +k; if (n >= 1 && n <= F.hand.length) { const c = F.hand[n - 1]; choose({ where: c.uid, ref: c.id, id: "c" + c.uid }); }
});
addEventListener("contextmenu", (e) => { if (sel) { e.preventDefault(); sel = null; draw(); } });
menu(); stage.run();
if (location.hash === "#debug") window.VV = { stage, cardHTML, get F() { return F; }, get busy() { return busy; }, begin, endTurn, commit, target, set speed(v) { stage.speed = v; } };
