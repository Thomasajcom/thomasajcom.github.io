/* Tall Tale — every screen. Each has draw() for the painted scene and html() for what you touch. */
(function () {
  "use strict";
  var I = window.Ink, H = window.People, S = window.Ships, L = window.Places, Z = window.Scenes, P = window.Parts, at = I.at, ic = P.icon;
  var W = 1600, HH = 900, $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var still = matchMedia("(prefers-reduced-motion:reduce)").matches, SC = {}, order = [], now = "", t0 = performance.now(), scale = 1, K = 1.25, shake = 0, parts = [], m = {}, cap = "thorgrim";
  var pos = function (x, y, w, h) { return "left:" + x + "px;top:" + y + "px;" + (w ? "width:" + w + "px;" : "") + (h ? "height:" + h + "px;" : ""); };
  var add = function (id, name, o) { o.id = id; o.name = name; SC[id] = o; order.push(id); }, go = function (id) { location.hash = id; };

  /* sprites, painted once and kept */
  var SP = {
    ship: [function () { return S.ship({ mark: "gull", crew: ["birni", "sigrun", "hjalmar", "asa"] }); }, 700, 630, "20 -60 1000 900"],
    only1: [function () { return S.bellOnly(.45); }, 700, 630, "20 -60 1000 900"], only2: [function () { return S.bellOnly(1); }, 700, 630, "20 -60 1000 900"],
    gull: [function () { return H.gull(0); }, 130, 70, "-54 -10 262 126"],
    chart: [Z.chart, 1600, 900], feast: [Z.feast, 1600, 900], table: [Z.table, 1600, 250, "0 580 1600 250"], beach: [Z.beach, 1600, 900],
    hill: [function () { return L.sky("day", 1600, 340, 1180, 120, 50) + Z.hill(); }, 1600, 900],
    troll: [function () { return L.troll(); }, 1160, 860, "-580 -800 1160 860"],
    rock1: [function () { return L.skerry(250, 210, 3, { pines: [[-40, -190, .8], [30, -200, .6]] }); }, 400, 400, "-200 -360 400 400"], rock2: [function () { return L.skerry(300, 130, 8); }, 400, 240, "-200 -200 400 240"],
    bell0: [function () { return S.ship({ mark: "gull", bell: 0, crew: ["", "sigrun", "hjalmar", "asa"] }); }, 700, 630, "20 -60 1000 900"],
    bell1: [function () { return S.ship({ mark: "gull", bell: .45, mood: "worried", crew: ["", "sigrun", "hjalmar", "asa"] }); }, 700, 630, "20 -60 1000 900"],
    bell2: [function () { return S.ship({ mark: "gull", bell: 1, mood: "hurt", hull: "hurt", crew: ["", "sigrun", "hjalmar", "asa"] }); }, 700, 630, "20 -60 1000 900"],
    thorgrim: [H.thorgrim, 720, 780, "-60 -60 720 780"], plank: [function () { return I.s(I.poly([[4, 6], [70, 2], [76, 12], [66, 24], [2, 26], [-2, 14]]), "#9D7BE0", { w: 4, s: [4, 6] }); }, 80, 34, "-6 -4 90 38"]
  };
  ["day", "gold", "night", "storm"].forEach(function (t) {
    SP["sky" + t] = [function () { return L.sky(t, 1600, 470, t === "night" ? 1240 : 1220, 190, t === "night" ? 92 : 70) + L.hills(t, 1600, 466); }, 1600, 470];
    SP["curl" + t] = [function () { return L.curl(t); }, 200, 100, "0 -10 200 100"];
    [0, 1, 2].forEach(function (n) { SP["cloud" + n + t] = [function () { return L.cloud(t, n); }, 460, 230, "-10 -20 460 230"]; });
  });
  function sprite(n) { if (m[n]) return Promise.resolve(m[n]); var q = SP[n]; return I.paint(I.svg(q[1], q[2], q[0](), q[3]), q[1], q[2], K).then(function (c) { return m[n] = c; }); }
  function deckKey(mood, sail) { var k = "deck" + mood + sail; if (!SP[k]) SP[k] = [function () { return Z.deck({ mood: mood, sail: sail }); }, 1600, 900]; return k; }
  function foeKey(o) { var k = "foe" + [o.mood, o.sail, o.weapons, o.hull, o.cargo, o.crew].join("-"); if (!SP[k]) SP[k] = [function () { return I.mirror(1040, function () { return S.ship({ pal: S.THEIRS, head: "boar", mood: o.mood, mark: "teeth", sail: o.sail, weapons: o.weapons, hull: o.hull, cargo: o.cargo, crew: o.crew === "out" ? [] : o.crew === "hurt" ? ["raider2"] : ["raider", "raider2", "raider"] }); }); }, 700, 630, "20 -60 1000 900"]; return k; }

  function put(x, n, cx, by, w, rot, sq) { var c = m[n]; if (!c) return; var h = w * c.height / c.width; x.save(); x.translate(cx, by); if (rot) x.rotate(rot); if (sq) x.scale(1 / sq, sq); x.drawImage(c, -w / 2, -h, w, h); x.restore(); }
  function skyline(x, t, tm) { x.drawImage(m["sky" + t], 0, 0, W, 470); [[0, 60, 40, 1, 7], [1, 720, 10, .72, 4], [2, 1230, 60, .85, 5.5], [1, 380, 170, .45, 3]].forEach(function (q) { var c = m["cloud" + q[0] + t], w = 460 * q[3], X = ((q[1] + tm * q[4]) % (W + 520) + W + 520) % (W + 520) - 480; if (c) x.drawImage(c, X, q[2], w, w / 2); }); }
  function birds(x, tm, list) { x.lineCap = "round"; x.lineJoin = "round"; list.forEach(function (g, i) { var f = Math.sin(tm * 6 + i * 2) * 9 * g[2], X = g[0] + Math.sin(tm * .5 + i) * 26, Y = g[1] + Math.cos(tm * .7 + i) * 9; [["#2A1245", 11], ["#FFF9EA", 5.5]].forEach(function (s) { x.strokeStyle = s[0]; x.lineWidth = s[1] * g[2]; x.beginPath(); x.moveTo(X - 27 * g[2], Y - f); x.quadraticCurveTo(X - 12 * g[2], Y - 9 * g[2] - f * .4, X, Y); x.quadraticCurveTo(X + 12 * g[2], Y - 9 * g[2] - f * .4, X + 27 * g[2], Y - f); x.stroke(); }); }); }
  var common = function (t) { return ["sky" + t, "curl" + t, "cloud0" + t, "cloud1" + t, "cloud2" + t]; };
  function burst(cx, cy, n, name) { if (still) return; for (var i = 0; i < n; i++) parts.push({ x: cx, y: cy, vx: (Math.random() - .5) * 760, vy: -260 - Math.random() * 460, r: Math.random() * 6, vr: (Math.random() - .5) * 14, n: name || "plank", s: .5 + Math.random() * .8, l: 1.5 }); }

  /* a new picture takes a moment to paint: keep showing the last one that is ready */
  var lastGood = {}; function good(slot, key) { return m[key] ? lastGood[slot] = key : lastGood[slot]; }

  /* ── title ── */
  var hour = "day", lit = "day";
  add("title", "Title", {
    note: "The time of day changes every colour at once. The ship, the ink and the red stay the same.",
    need: function () { return common(hour).concat(["ship", "rock1", "rock2"]); },
    draw: function (x, t) {
      if (common(hour).every(function (n) { return m[n]; })) lit = hour; var hr = lit;
      skyline(x, hr, t); birds(x, t, [[1090, 90, 1], [1180, 130, .7], [860, 160, .8]]);
      var o = { t: hr, y0: 462, y1: 850, curl: m["curl" + hr] };
      L.sea(x, W, t, Object.assign({ b: 2 }, o)); put(x, "rock1", 830, 590, 300); put(x, "rock2", 1530, 602, 330); L.sea(x, W, t, Object.assign({ a: 2, b: 4 }, o));
      put(x, "ship", 1170, 836 + Math.sin(t * 1.3) * 9, 720, Math.sin(t * .9) * .03); L.sea(x, W, t, Object.assign({ a: 4 }, o)); L.glints(x, W, t, 480, 880);
      if (hr === "night" || hr === "gold") { x.globalCompositeOperation = "multiply"; x.fillStyle = hr === "night" ? "rgba(90,110,220,.28)" : "rgba(255,150,120,.2)"; x.fillRect(0, 0, W, HH); x.globalCompositeOperation = "source-over"; }
    },
    html: function () { return '<div style="' + pos(56, 26, 760) + '">' + Z.logo() + '</div><div class="menu" style="' + pos(150, 500, 420) + '"><button class="btn go" data-go="captains">Set out<small>Somebody has packed lunch</small></button><button class="btn" data-go="village">The village<small>The sheep have been asking about you</small></button><button class="btn" data-go="map">Carry on the voyage<small>You left the oars out</small></button></div><div class="seg" style="' + pos(1160, 24) + '">' + [["day", "Day"], ["gold", "Evening"], ["night", "Night"], ["storm", "Storm"]].map(function (q) { return '<button class="btn sm" data-hour="' + q[0] + '" aria-pressed="' + (hour === q[0]) + '">' + q[1] + "</button>"; }).join("") + "</div>"; },
    on: function (el) { $$("[data-hour]", el).forEach(function (b) { b.onclick = function () { hour = b.dataset.hour; show("title"); }; }); }
  });

  /* ── captains ── */
  add("captains", "Captains", {
    note: "Somebody you have not met yet is not coloured in yet. That goes for everything locked in the game.",
    need: function () { return []; },
    draw: function (x, t) { var c = P.STAT[P.CAPS[cap].s][1], i; x.fillStyle = I.dark(c, .28); x.fillRect(0, 0, W, HH); x.fillStyle = I.dark(c, .14); for (i = 0; i < 16; i++) { var a = i / 16 * 6.283 + t * .04; x.beginPath(); x.moveTo(560, 480); x.lineTo(560 + Math.cos(a) * 1900, 480 + Math.sin(a) * 1900); x.lineTo(560 + Math.cos(a + .2) * 1900, 480 + Math.sin(a + .2) * 1900); x.fill(); } x.fillStyle = "#A24F2E"; x.fillRect(0, 806, W, 100); x.fillStyle = "#F0A55A"; x.fillRect(0, 790, W, 34); x.fillStyle = "#2A1245"; x.fillRect(0, 784, W, 6); x.fillRect(0, 824, W, 6); for (i = 0; i < 13; i++) x.fillRect(i * 130 + 40, 830, 4, 80); },
    html: function () {
      var k = P.CAPS[cap];
      return '<h1 class="big" style="' + pos(56, 24) + '">Whose idea was this?</h1>' + ["thorgrim", "thora", "eirikur"].map(function (c, i) { var lock = c === "eirikur", on = c === cap; return '<button type="button" class="poster' + (on ? " on" : "") + (lock ? " lock" : "") + '" data-cap="' + c + '" style="' + pos(52 + i * 340, on ? 108 : 138, 318, on ? 654 : 604) + "--c:" + P.STAT[P.CAPS[c].s][1] + '">' + P.pic((lock ? "capx:" : "cap:") + c, 306, on ? 540 : 490, P.CAPS[c].n) + "<b>" + (lock ? "Not met yet" : P.CAPS[c].n) + "</b><span>" + (lock ? "Finish a few expeditions, won or lost. You will hear him coming." : P.CAPS[c].role + ". " + P.CAPS[c].wins + ".") + "</span></button>"; }).join("") +
        '<div class="panel" style="' + pos(1088, 116, 468) + 'padding:28px 32px 40px;display:flex;flex-direction:column;gap:19px"><h2>' + k.n + '</h2><p style="font-size:24px;line-height:1.15">' + k.how + '</p><p class="quote">“' + k.q + '”</p><div class="plays">' + k.plays.map(function (c) { return "<span>" + P.pic("card:" + c, 126, 74) + "</span>"; }).join("") + "</div>" + P.stats(k) + '<p class="abl"><span class="cost">' + P.mug(1, k.c) + "</span><b>" + k.ab + ".</b> " + k.prose + "</p><p><b>" + k.pas + ".</b> " + k.pt + '</p><button class="btn go" data-go="map" style="margin-top:auto">Sail with ' + k.n.split(" ")[0] + "</button></div>";
    },
    on: function (el) { $$("[data-cap]", el).forEach(function (b) { b.onclick = function () { if (b.dataset.cap === "eirikur") return say("He arrives after a number of finished expeditions, won or lost. You cannot hurry him. People have tried."); if (cap !== b.dataset.cap) { cap = b.dataset.cap; F = null; } show("captains"); }; }); }
  });

  /* ── map ── */
  var N = [["home", 250, 690, "Home"], ["fight", 380, 520, "Raiders", 1], ["event", 410, 715, "Something odd"], ["port", 550, 620, "Port"], ["fight", 560, 430, "Archers", 1], ["here", 705, 520, ""], ["rival", 850, 400, "Nastier raiders", 2], ["storm", 850, 630, "Storm"], ["port", 970, 290, "Port"], ["event", 1010, 520, "Something odd"], ["raid", 1060, 690, "Small raid", 2], ["fight", 1130, 390, "Raiders", 2], ["myth", 1220, 590, "Something very odd"], ["raid", 1350, 430, "The monastery", 3]];
  var E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [3, 5], [4, 5], [5, 6], [5, 7], [6, 8], [6, 9], [7, 9], [7, 10], [8, 11], [9, 11], [9, 12], [10, 12], [11, 13], [12, 13]], sailed = [0, 1, 3, 5];
  add("map", "Map", {
    note: "The sea is a painted chart. You see what kind of stop lies ahead and how cross it is, never what happens there.",
    need: function () { return ["chart", "ship", "cloud1day", "cloud2day"]; },
    draw: function (x, t) {
      x.drawImage(m.chart, 0, 0, W, HH); x.lineCap = "round"; x.lineJoin = "round";
      E.forEach(function (e) { var a = N[e[0]], b = N[e[1]], i = sailed.indexOf(e[0]), done = i >= 0 && sailed[i + 1] === e[1], path = function () { x.beginPath(); x.moveTo(a[1], a[2]); x.quadraticCurveTo((a[1] + b[1]) / 2 + (b[2] - a[2]) * .12, (a[2] + b[2]) / 2 - 26, b[1], b[2]); }; path(); if (done) { x.strokeStyle = I.INK; x.lineWidth = 20; x.stroke(); x.strokeStyle = "#F2413A"; x.lineWidth = 11; x.stroke(); } else { var nx = e[0] === 5; x.setLineDash([2, 21]); x.lineDashOffset = nx ? -t * 26 : 0; x.strokeStyle = I.INK; x.lineWidth = nx ? 17 : 14; x.stroke(); x.strokeStyle = nx ? "#FFC72E" : "#FFFDF0"; x.lineWidth = nx ? 9 : 7; x.stroke(); x.setLineDash([]); } });
      put(x, "ship", 705, 574 + Math.sin(t * 1.6) * 5, 190, Math.sin(t * 1.1) * .05);
      x.globalAlpha = .82; [[1, 240, 330, .6, 9], [2, 980, 20, .6, 7]].forEach(function (q) { var X = (q[1] + t * q[4]) % 2100 - 460; x.drawImage(m["cloud" + q[0] + "day"], X, q[2], 460 * q[3], 230 * q[3]); }); x.globalAlpha = 1; birds(x, t, [[860, 230, .8], [920, 262, .6]]);
    },
    html: function () {
      return '<div class="sign" style="' + pos(24, 20) + 'padding:14px 24px 11px">The voyage out <small>Somewhere past the big wet bit</small></div>' + N.map(function (n, i) { if (n[0] === "here") return ""; var next = i === 6 || i === 7, done = sailed.indexOf(i) >= 0; return '<button type="button" class="node ' + (done ? "done" : next ? "next" : "far") + (i === 13 ? " goal" : "") + '" style="' + pos(n[1], n[2]) + '" ' + (next ? 'data-go="' + (i === 6 ? "battle" : "encounter") + '"' : 'tabindex="-1"') + '><span class="dot">' + ic(n[0] === "raid" && i === 13 ? "raid" : n[0], i === 13 ? 66 : next ? 52 : 42) + "</span><b>" + n[3] + (n[4] ? '<span class="cross" aria-label="Danger ' + n[4] + ' of 3">' + [1, 2, 3].map(function (d) { return "<i" + (d <= n[4] ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" : "") + "</b></button>"; }).join("") +
        '<div class="foot"><span class="drake">' + P.pic("drake:happy", 96, 96, "Your ship is in good spirits") + '</span><span class="kv">' + P.bar(31, 40, 0, 250) + 'Hull 31 of 40</span><span class="kv">' + ic("silver", 36) + '45</span><span class="kv">' + ic("timber", 36) + '4</span><span class="kv hold" aria-label="Hold: 4 of 6 full">' + ic("cargo", 36) + [1, 1, 1, 1, 0, 0].map(function (f) { return '<i class="' + (f ? "f" : "") + '"></i>'; }).join("") + '</span><span class="sp"></span>' + ["birni", "sigrun", "hjalmar"].map(function (n) { return '<span class="face">' + P.pic("face:" + n, 62, 62) + "</span>"; }).join("") + '<button class="btn sm" data-say="Your whole deck, laid out on a barrel. Please do not put a mug on it.">' + ic("cards", 26) + "18 cards</button></div>";
    }
  });

  /* ── battle ── */
  var F = null, AR = ["sail", "weapons", "crew", "cargo", "hull"], MK = { sail: [355, 210], weapons: [700, 450], crew: [470, 500], cargo: [800, 540], hull: [560, 690] };
  var INTENT = [["Nice boat. Nicer firewood!", 6], ["Duck! No, wait, do not duck!", 5], ["Everybody throw something heavy!", 8]];
  /* You see how hard they hit, but not where. With a scout aboard you see that too. */
  var scout = 0, SWAP = { thorgrim: "hew", thora: "arrows" };
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), q = a[i]; a[i] = a[j]; a[j] = q; } return a; }
  function aimNext() { if (!F.bag || !F.bag.length) F.bag = shuffle(AR.slice()); while (F.bag.length) { var a = F.bag.shift(); if (F.me[a] > 0) return F.aim = a; } F.aim = "hull"; }
  function soak(a) { return F.block + (F.guard && F.guard.a === a ? F.guard.n : 0); }
  function scouting(v) { scout = v; F.sel = null; if (F.turn % 2 === 0 && F.hand[1] === (v ? SWAP[cap] : "scout")) F.hand[1] = v ? "scout" : SWAP[cap]; }
  /* the captain's ability is played like a card: the sure part, then a roll on their best statistic. Thora picks an area, and a second one if it lands */
  function kit() { var c = P.CAPS[cap], sew = cap === "thora"; return { t: c.ab, s: c.s, c: c.c, hit: sew ? ["any", 5] : ["hull", F.at === "far" ? 4 : 7], two: 3, move: sew ? "" : "close", bonus: sew ? "One more area" : "The line holds", won: sew ? "A second area is hit too" : "The line holds, and they cannot pull away next turn" }; }
  function picks(id) { return id === "kit" ? kit() : P.C[id]; }
  function picked() { return F.sel === null ? null : F.sel === "second" ? { hit: ["any"] } : picks(F.sel === "kit" ? "kit" : F.hand[F.sel]); }
  function asks() { return F.sel === "kit" ? "Which bit do you want gone?" : F.sel === "second" ? "Thread left over. Pick a second area!" : ""; }
  function wait() { if (F.then) say("Pick the second area first. She is holding a needle."); return !!F.then; }
  /* the lines that hold them. One for every time the roll landed, until they have had their turn */
  function lines(x, X, Y, bob, t) {
    if (!F.held || F.down || F.at !== "close" || F.r > .3) return; var q = spot("hull"); x.save(); x.lineCap = "round";
    for (var i = Math.min(F.held, 4) - 1; i >= 0; i--) {
      var ax = X - i * 10, ay = Y + i * 15, bx = q[0] - 40 - i * 36, by = q[1] - 2 + i * 7 + bob, n = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / n, uy = (by - ay) / n, sag = 12 + (still ? 0 : Math.sin(t * 24 + i * 2) * 1.6);
      [[11, "#2A1148"], [6, "#FFD98A"]].forEach(function (w) { x.lineWidth = w[0]; x.strokeStyle = w[1]; x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sag, bx - ux * 74, by - uy * 74); x.stroke(); });
      [[20, "#2A1148"], [11, "#D8E6F5"]].forEach(function (w) { x.lineWidth = w[0]; x.strokeStyle = w[1]; x.beginPath(); x.moveTo(bx - ux * 78, by - uy * 78); x.lineTo(bx, by); x.stroke(); });
    }
    x.restore();
  }
  function mine(a) { return F.sel !== null && !!picked().guard && !F.down; }
  var won = "sunk";
  function fight() { F = { at: "close", r: 0, e: { hull: 34, sail: 28, weapons: 16, crew: 28, cargo: 12 }, x: { hull: 40, sail: 28, weapons: 16, crew: 28, cargo: 12 }, me: { hull: 31, sail: 14, weapons: 10, crew: 10, cargo: 8 }, mx: { hull: 40, sail: 14, weapons: 10, crew: 10, cargo: 8 }, en: 3, block: 0, turn: 0, used: 0, sel: null, items: ["pitch", "draught"], sink: 0, msg: "" }; deal(); }
  function deal() { F.hand = ({ thorgrim: [["ram", "hew", "brace", "caulk", "junk"], ["stones", "hew", "rouse", "volley", "brace"]], thora: [["rigging", "arrows", "volley", "brace", "junk"], ["arrows", "water", "rigging", "caulk", "terms"]] }[cap])[F.turn % 2].slice(); if (scout && F.turn % 2 === 0) F.hand[1] = "scout"; aimNext(); }
  var lvl = function (v, x) { return v <= 0 ? "out" : v / x < .62 ? "hurt" : ""; };
  function foeNow() { var f = F.e.hull / F.x.hull; return foeKey({ mood: f < .25 ? "hurt" : f < .6 ? "worried" : "cross", sail: lvl(F.e.sail, F.x.sail), weapons: lvl(F.e.weapons, F.x.weapons), hull: f < .6 ? "hurt" : "", cargo: lvl(F.e.cargo, F.x.cargo) === "out" ? "out" : "", crew: lvl(F.e.crew, F.x.crew) }); }
  function deckNow() { var f = F.me.hull / F.mx.hull; return deckKey(F.pull ? "cross" : f < .4 ? "hurt" : f < .7 ? "worried" : "happy", lvl(F.me.sail, F.mx.sail)); }
  function box() { var r = F.r; return { cx: 1230 + 20 * r, by: 640 - 172 * r + F.sink * 330, w: 640 - 300 * r }; }
  function spot(a) { var b = box(), k = b.w / 1000, q = MK[a], i = AR.indexOf(a), x = b.cx - b.w / 2 + (q[0] - 20) * k, y = b.by - 900 * k + (q[1] + 60) * k, fx = b.cx + (i - 2) * 78, fy = b.by + 26; return [x + (fx - x) * F.r, y + (fy - y) * F.r]; }
  add("battle", "Battle", {
    note: "Pick a card, then a part of their ship. The enemy shouts how hard they will hit, but not where. Hug the mast, or see it with a scout aboard.",
    need: function () { if (!F) fight(); return common("day").concat([deckNow(), foeNow(), "rock1", "plank"]); },
    draw: function (x, t, dt) {
      F.r += ((F.at === "far" ? 1 : 0) - F.r) * Math.min(1, dt * 5); if (F.how === "sunk") F.sink = Math.min(1, F.sink + dt * .42); if (F.how === "lost") F.low = Math.min(1, (F.low || 0) + dt * .5);
      skyline(x, "day", t); birds(x, t, [[1010, 220, .7], [1530, 250, .6]]); var o = { t: "day", y0: 462, y1: 800, curl: m.curlday }, foe = good("foe", foeNow()), mine = good("deck", deckNow()), b = box(), bob = Math.sin(t * 1.25) * 7 * (1 - F.r * .6);
      L.sea(x, W, t, Object.assign({ b: 2 }, o)); put(x, "rock1", 830, 575, 230); if (F.r > .5) put(x, foe, b.cx, b.by + bob, b.w, Math.sin(t * .85) * .02 + F.sink * .5);
      L.sea(x, W, t, Object.assign({ a: 2, b: 4 }, o)); if (F.r <= .5) put(x, foe, b.cx + (F.jolt || 0), b.by + bob, b.w, Math.sin(t * .85) * .025 + F.sink * .5); F.jolt = (F.jolt || 0) * .86;
      L.sea(x, W, t, Object.assign({ a: 4 }, o)); L.glints(x, W, t, 480, 640); lines(x, 660, 486, bob, t); if (mine) x.drawImage(m[mine], (F.lunge || 0), Math.sin(t * 1.1) * 4 + (F.low || 0) * 420, W, HH); F.lunge = (F.lunge || 0) * .88;
      AR.forEach(function (a) { var e = $('[data-foe="' + a + '"]'); if (e) { var q = spot(a); e.style.transform = "translate(" + (q[0] - 32) + "px," + (q[1] - 30 + bob) + "px)"; } });
    },
    html: function () {
      var it = INTENT[F.turn % 3], sel = F.sel !== null, aim = sel && picked().hit, calm = F.e.weapons <= 0, seen = scout && !calm && !F.down ? F.aim : "", own = mine(), left = Math.max(0, it[1] - (scout ? soak(F.aim) : F.block));
      var h = '<div class="sign" style="' + pos(24, 18) + 'padding:13px 22px 10px">Skerries <small>Mind the pointy ones</small></div><div class="line" style="' + pos(620, 14) + '" aria-label="Turn order">' + [["thorgrim", 1], ["raider", 0], ["thorgrim", 1], ["raider", 0], ["raider", 0], ["thorgrim", 1]].map(function (q, i) { return '<span class="face' + (q[1] ? " me" : " foe") + (i ? "" : " now") + '">' + P.pic("face:" + (q[1] ? cap : q[0]), i ? 50 : 66, i ? 50 : 66) + "</span>"; }).join("") + "</div>" +
        '<div style="' + pos(1040, 18, 540) + 'display:flex;justify-content:flex-end;gap:10px;white-space:nowrap"><button class="btn sm" data-range>' + (F.at === "close" ? "See it at Far" : "See it at Close") + '</button><button class="btn sm" data-say="Every action and every roll, line by line. The scribe is very tired." aria-label="Log">' + ic("log", 24) + '</button><button class="btn sm" data-scout>' + (scout ? "See it without a scout" : "See it with a scout") + "</button></div>" +
        '<div class="foebox" style="' + pos(1222, 82, 350) + '"><b>The Skerry Reavers</b><span>Raiders. They leave when disarmed, and sulk.</span>' + P.bar(F.e.hull, F.x.hull, 1, 340) + "<small>Hull " + F.e.hull + " of " + F.x.hull + "</small></div>";
      if (!F.down) h += '<div class="say" style="' + pos(886, 96, 306) + '--tx:52%"><b class="shout">' + (calm ? "Has anybody seen my axe?" : F.ouch || it[0]) + "</b>" + (calm ? "No weapons left. They leave " + (F.idle ? "next turn." : "in 2 turns.") : '<span class="row">' + ic("weapons", 24) + "<b>" + left + "</b> " + (scout ? "to your " + ic(F.aim, 24) + "<b>" + P.AREA[F.aim] + "</b>" : "<span>somewhere on your ship</span>") + (it[1] > left ? '<span style="flex-basis:100%">' + (it[1] - left) + " blocked</span>" : "") + "</span>") + "</div>";
      AR.forEach(function (a) { h += P.mark(a, F.e[a], lvl(F.e[a], F.x[a]) + (aim && can(a) ? " aim" : ""), { tag: "button", foe: 1, x: 'data-foe="' + a + '" aria-label="Their ' + P.AREA[a] + ", " + F.e[a] + '"' }); });
      OWN.forEach(function (q) { var a = q[0]; if (a === "hull" && !own && seen !== a && !(F.guard && F.guard.a === a)) return; h += '<span style="' + pos(q[1], q[2]) + '">' + P.mark(a, F.me[a], lvl(F.me[a], F.mx[a]) + (own ? " aim" : seen === a ? " aimed" : ""), own ? { tag: "button", x: 'data-own="' + a + '" aria-label="Protect your ' + P.AREA[a] + '"' } : 0) + (F.guard && F.guard.a === a ? '<i class="ward">' + ic("con", 34) + "<b>" + F.guard.n + "</b></i>" : "") + "</span>"; });
      var f = F.me.hull / F.mx.hull;
      h += '<div class="crewlist" style="' + pos(24, 104) + '">' + [["birni", "Birni", "cargo"], ["sigrun", "Sigrún", "weapons"], ["hjalmar", "Hjalmar", "sail"]].concat(scout ? [["kari", "Kári", "sail"]] : []).map(function (q) { return '<span><span class="face">' + P.pic("face:" + q[0], 58, 58) + "</span><b>" + q[1] + "</b>" + ic(q[2], 26) + "</span>"; }).join("") + "</div>";
      h += '<div class="mine" style="' + pos(18, 500) + '"><span class="drake">' + P.pic("drake:" + (f < .4 ? "hurt" : f < .7 ? "worried" : "happy"), 104, 104, "How your ship feels") + "</span><span>" + P.bar(F.me.hull, F.mx.hull, 0, 178) + "<b>Hull " + F.me.hull + " of " + F.mx.hull + "</b><b>" + ic("timber", 24) + " 4" + (F.block ? " &nbsp;" + ic("con", 24) + " " + F.block : "") + "</b></span></div>";
      h += '<div style="' + pos(22, 624) + (F.sel === "kit" ? "transform:translateY(-14px)" : "") + '">' + P.captain(cap, { spent: F.used, tag: "button", x: "data-capcard" }) + '</div><div class="items" style="' + pos(292, 624) + '">' + F.items.map(function (i) { return P.item(i, 'data-item="' + i + '"'); }).join("") + "</div>";
      h += '<div class="hand">' + F.hand.map(function (id, i) { if (!id) return ""; var n = F.hand.filter(Boolean).length, k = F.hand.slice(0, i).filter(Boolean).length - (n - 1) / 2, C = P.C[id], dead = C && C.only && C.only !== F.at ? "range" : ""; return '<span class="slot' + (F.sel === i ? " up" : "") + '" style="transform:rotate(' + k * 2.2 + "deg) translateY(" + (k * k * 4 - (F.sel === i ? 34 : 0)) + 'px)">' + P.card(id, { cap: cap, at: F.at, tag: "button", dead: dead, x: 'data-i="' + i + '"' }) + "</span>"; }).join("") + "</div>";
      h += '<div class="right"><div class="mugs" aria-label="' + F.en + ' energy left">' + [0, 1, 2].map(function (i) { return "<span>" + P.mug(i < F.en) + "</span>"; }).join("") + '</div><div class="piles"><span>12<small>to draw</small></span><span>7<small>used</small></span></div><button class="btn go" data-end>End turn</button></div>';
      return h + (asks() || F.msg ? '<div class="msg' + (asks() ? " stay" : "") + '">' + (asks() || F.msg) + "</div>" : "") + '<div id="roll"></div>';
    },
    on: function (el) {
      $("[data-range]", el).onclick = function () { F.at = F.at === "close" ? "far" : "close"; F.sel = F.then ? "second" : null; show("battle"); };
      $("[data-end]", el).onclick = endTurn;
      $("[data-scout]", el).onclick = function () { if (F.busy || F.down || wait()) return; scouting(scout ? 0 : 1); show("battle"); }; $$("[data-own]", el).forEach(function (b) { b.onclick = function () { if (!F.busy && mine()) play(F.sel, b.dataset.own); }; });
      $$("[data-i]", el).forEach(function (b) { var i = +b.dataset.i, id = F.hand[i], tm; b.onclick = function () { clearTimeout(tm); peek(); var k = P.C[id]; if (F.busy || F.down || wait()) return; if (!k) { if (F.en < 1) return say(DRY); F.en--; F.hand[i] = null; F.msg = talk("Lovely. Now get out.", "The ghosts take a bow. That card is gone for good."); return show("battle"); } if (k.only && k.only !== F.at) return say(k.only === "close" ? "Only works at Close. Nobody has arms that long." : "Only works at Far. You would hit yourself."); if (k.c > F.en) return say(DRY); if (!k.hit && !k.guard) return play(i, null); F.sel = F.sel === i ? null : i; show("battle"); }; b.onmouseenter = function () { if (F.sel !== null) return; tm = setTimeout(function () { peek(id, b); }, 550); }; b.onmouseleave = function () { clearTimeout(tm); peek(); }; });
      var cb = $("[data-capcard]", el), ct; cb.onmouseenter = function () { if (F.hush) return; ct = setTimeout(function () { peek("captain", cb); }, 550); }; cb.onmouseleave = function () { F.hush = 0; clearTimeout(ct); peek(); };
      cb.onclick = function () { F.hush = 1; clearTimeout(ct); peek(); if (F.used || F.busy || F.down || wait()) return; if (F.en < 2) return say(DRY); if (cap === "thora") { F.sel = F.sel === "kit" ? null : "kit"; return show("battle"); } play("kit", "hull"); };
      $$("[data-item]", el).forEach(function (b) { b.onclick = function () { if (F.busy || F.down || wait()) return; if (F.en < 1) return say(DRY); F.en--; F.items = F.items.filter(function (i) { return i !== b.dataset.item; }); if (b.dataset.item === "pitch") { hit("hull", 6); F.msg = talk("Somebody shook it.", "Do Not Shake: 6 to their Hull."); } else { F.me.crew = Math.min(F.mx.crew, F.me.crew + 6); F.msg = talk("Tastes of boot. Works, though.", "Grandma’s Soup: 6 back to your Crew."); } show("battle"); }; });
      $$("[data-foe]", el).forEach(function (b) { b.onclick = function () { if (F.busy || F.down) return; if (F.then) return can(b.dataset.foe) ? F.then(b.dataset.foe) : say("She already did that bit. Pick another."); if (F.sel === null) return say("Pointing at it does not help. Pick a card first."); if (mine()) return say("That card protects your own ship. Theirs can look after itself."); if (can(b.dataset.foe)) play(F.sel, b.dataset.foe); else say("That card always hits the " + P.AREA[picked().hit[0]] + ". It is not a creative card."); }; });
    }
  });
  var OWN = [["sail", 300, 190], ["crew", 338, 500], ["cargo", 736, 500], ["weapons", 900, 530], ["hull", 540, 520]];
  function can(a) { var k = picked(); return k && !(F.sel === "second" && a === F.first) && k.hit && (k.hit[0] === a || k.hit[0] === "any"); }
  var DRY = "Out of mead this turn. Nobody aboard works thirsty.";
  /* the captain answers back; the plain line under it always says what happened */
  var OUCH = { hull: ["We needed that plank!", "It was not a door before!"], sail: ["My mother sewed that!"], weapons: ["Hey! I was holding that!"], crew: ["Right in the good tooth!"], cargo: ["Not the cheese!"] };
  var HOLD = { brace: ["This is a very good mast."], scout: ["Thank you, Kári. Stop pointing at me."] };
  var BACK = { thorgrim: [["My hat enjoyed that.", "I have hit bigger things before breakfast."], ["My hat did not see that.", "That one was a warning."]], thora: [["You were not using that, were you?", "I can sell you a new one."], ["I was aiming at that. Mostly.", "Both eyes next time."]] };
  var talk = function (line, fact) { return "<b>“" + line + "”</b>" + fact; };
  function over(how) { if (F.down) return; F.down = 1; F.how = how; F.sel = null; F.msg = ""; if (how !== "lost") won = how; if (how === "left") F.at = "far"; setTimeout(function () { if (now === "battle" && F && F.down) go(how === "lost" ? "home" : "reward"); }, 2600); }
  function hit(a, n) { F.e[a] = Math.max(0, F.e[a] - n); var o = OUCH[a]; F.hits = (F.hits || 0) + 1; F.ouch = F.e.hull < F.x.hull * .25 ? "We meant to float this low!" : o[F.hits % o.length]; F.jolt = 40; F.lunge = 14; shake = 9; var q = spot(a); burst(q[0], q[1], 9); bonk(q[0], q[1], n); if (F.e.hull <= 0) over("sunk"); }
  function bonk(x, y, n) { var d = document.createElement("div"); d.className = "bonk"; d.style.cssText = pos(x - 80, y - 80, 160, 160); d.innerHTML = '<svg viewBox="-80 -80 160 160">' + I.s(P.star(0, 0, 70, 11), "#FFE066", { to: "#FF9A2E", w: 5, s: [6, 8] }) + '<text y="22">' + n + "</text></svg>"; $("#stage").append(d); setTimeout(function () { d.remove(); }, 900); }
  function play(i, a) { var id = i === "kit" ? i : F.hand[i]; F.busy = 1; F.en -= picks(id).c; F.sel = null; if (id === "kit") F.used = 1; else F.hand[i] = null; toss(id, a, 0); }
  /* the sure part, then the die. A 20 makes the whole card happen again, for as long as the luck lasts: no energy, no timber, its own roll each time */
  function times(n) { return ["", "once", "twice", "three times", "four times", "five times", "six times"][n] || n + " times"; }
  function toss(id, a, again) {
    var k = picks(id), c = P.CAPS[cap], n = P.odds(c.st[k.s] + (k.best && k.best === F.at ? 2 : 0)), roll = 1 + Math.floor(Math.random() * 20), good = roll > 20 - n, more = roll === 20; F.msg = ""; if (k.move) F.at = k.move; F.pull = !!(a && k.hit); var drawn = show("battle");
    var end = function () { F.pull = 0; var extra = good ? +((k.bonus.match(/\+<b>(\d)|<b>\+(\d)/) || [])[2] || 0) : 0; if (a && k.hit) hit(a, k.hit[1] + extra); if (k.guard) F.guard = { a: a, n: (again && F.guard ? F.guard.n : 0) + k.guard + (good ? 2 : 0) }; if (k.block) F.block += k.block + (good ? 2 : 0); if (k.mend) F.me.hull = Math.min(F.mx.hull, F.me.hull + k.mend + (good ? 3 : 0)); if (id === "rouse" && good) F.en++; if (id === "terms" && good && !F.down && (F.e.crew <= 2 || F.e.hull < F.x.hull * .25)) over("yield");
      var rest = function () { if (more && !F.down) { shake = 14 + 5 * Math.min(again, 3); burst(800, 330, 14 + 8 * Math.min(again, 3)); F.msg = again ? talk("AGAIN! Somebody write this down!", "Another 20! " + k.t + " will not stop happening.") : talk("Everybody saw that, yes?", "A 20! " + k.t + " happens again."); show("battle"); return still ? toss(id, a, again + 1) : setTimeout(function () { if (F && now === "battle") toss(id, a, again + 1); else if (F) F.busy = 0; }, 900); }
      F.busy = 0; var b = id === "kit" ? [cap === "thora" ? "Hold still. This is delicate." : "Come here. Closer. Good."] : HOLD[id] || BACK[cap][good ? 0 : 1]; F.msg = talk(b[F.turn % b.length], k.t + (again ? ", " + times(again + 1) : "") + ": rolled " + roll + (good ? ". " + (k.won || "The bonus lands") + "." : ". No bonus.")); if (F.down) F.msg = ""; show("battle"); };
      if (id === "kit" && good && !F.down && cap === "thorgrim") F.held = (F.held || 0) + 1;
      if (id === "kit" && good && !F.down && cap === "thora") { F.sel = "second"; F.first = a; F.busy = 0; F.msg = ""; F.then = function (b) { F.then = null; F.sel = null; F.busy = 1; hit(b, k.two); rest(); }; return show("battle"); }
      rest(); };
    if (still) return end();
    /* wait for the screen to be drawn, or the die is wiped away with the old one */
    drawn.then(function () { var r = $("#roll"); if (!r) return end(); r.innerHTML = '<div class="toss' + (more ? " twenty" : "") + '">' + P.die(roll) + '</div><b class="' + (good ? "yes" : "no") + '">' + (more ? (id === "kit" ? k.t : "The whole card") + " happens " + times(again + 2) + "!" : good ? k.bonus.replace(/\.$/, "") + "!" : "No bonus") + "</b>"; setTimeout(function () { if (F && now === "battle") end(); else if (F) F.busy = 0; }, more ? 1700 : 1150); });
  }
  function endTurn() { if (F.busy || F.down || wait()) return; if (F.e.weapons <= 0 && (F.idle = (F.idle || 0) + 1) >= 2) { over("left"); return show("battle"); } var a = F.aim, calm = F.e.weapons <= 0, d = calm ? 0 : Math.max(0, INTENT[F.turn % 3][1] - soak(a)); F.me[a] = Math.max(0, F.me[a] - d); F.msg = d ? talk({ hull: "I was fond of that plank.", sail: "That was the good sail.", crew: "He ducked. With his face.", weapons: "I was about to throw that!", cargo: "Not the good cheese!" }[a], d + " to your " + P.AREA[a] + ".") : calm ? talk("Take your time.", "They swing, and hit nothing.") : talk("Is that all? My aunt hits harder.", "They hit your " + P.AREA[a] + ". It held."); F.ouch = ""; if (d) { shake = 16; var o = OWN.filter(function (q) { return q[0] === a; })[0]; burst(o[1] + 32, o[2] + 20, 6); bonk(o[1] + 32, o[2] + 30, d); } if (F.held) { F.held = 0; F.msg += " They tried to leave. They could not."; } F.turn++; F.en = 3; F.block = 0; F.guard = null; F.used = 0; F.sel = null; deal(); if (F.me.hull <= 0) over("lost"); show("battle"); }

  /* ── reward ── */
  add("reward", "Reward", {
    note: "Winning should feel like a party. You take one card, or none.",
    need: function () { return common("gold").concat([deckKey("happy", ""), "plank"]); },
    draw: function (x, t) { skyline(x, "gold", t); var o = { t: "gold", y0: 462, y1: 800, curl: m.curlgold }; L.sea(x, W, t, o); [[960, 560, 1.6], [1100, 590, 2], [1290, 548, 1.4], [1430, 600, 2.2], [1200, 520, 1]].forEach(function (q, i) { put(x, "plank", q[0], q[1] + Math.sin(t * 1.5 + i) * 5, 80 * q[2], Math.sin(t + i) * .2); }); x.drawImage(m[deckKey("happy", "")], 0, Math.sin(t) * 4, W, HH); x.globalCompositeOperation = "multiply"; x.fillStyle = "rgba(255,170,130,.25)"; x.fillRect(0, 0, W, HH); x.globalCompositeOperation = "source-over"; },
    html: function () { var c = cap === "thora" ? ["arrows", "volley", "water"] : ["stones", "rouse", "shieldwall"]; return '<div class="panel" style="' + pos(560, 96, 980, 650) + 'padding:40px 48px"><h1 class="big ink">' + { sunk: "They have gone swimming", left: "They remembered an appointment", yield: "They said please" }[won] + '</h1><div class="loot"><span>' + ic("silver", 58) + "<b>12</b>silver</span><span>" + ic("timber", 58) + "<b>3</b>timber</span><span>" + ic("cargo", 58) + "<b>1</b>chest of warm socks</span></div><h2 style=\"margin-top:22px\">Say it was the plan. Keep one card.</h2><div class=\"pick\">" + c.map(function (n, i) { return P.card(n, { cap: cap, tag: "button", x: 'data-go="map" style="transform:rotate(' + (i - 1) * 3 + 'deg)"' }).replace('" class="card', '" class="card').replace(/style="transform:([^"]+)"([^>]*)style="/, '$2style="transform:$1;'); }).join("") + '</div></div><button class="btn" data-go="map" style="' + pos(910, 780) + '">Learn nothing, sail on</button>'; }
  });

  /* ── encounter ── */
  add("encounter", "Encounter", {
    note: "A mythic encounter gets a whole picture. The jokes go everywhere, but the danger is still marked plainly.",
    need: function () { return common("storm").concat(["troll", "ship"]); },
    draw: function (x, t) { skyline(x, "storm", t); var o = { t: "storm", y0: 462, y1: 850, curl: m.curlstorm }; L.sea(x, W, t, Object.assign({ b: 3 }, o)); put(x, "troll", 500, 800 + Math.sin(t * .6) * 6, 1010, 0, 1 + Math.sin(t * .6) * .008); L.sea(x, W, t, Object.assign({ a: 3, b: 5 }, o)); put(x, "ship", 180, 850 + Math.sin(t * 1.4) * 8, 290, Math.sin(t) * .05); L.sea(x, W, t, Object.assign({ a: 5 }, o)); },
    html: function () { return '<div class="panel" style="' + pos(960, 100, 596) + 'padding:40px 44px;display:flex;flex-direction:column;gap:18px"><h1 class="big ink">That was not a skerry</h1><p class="lead">You dropped anchor on it an hour ago. It has been very polite about it until now.</p><p class="lead">“Excuse me,” it says. “I think you are in my ear.”</p><div class="choices">' + [["cargo", "Say sorry, and give him a barrel of herring", "Uses 1 cargo"], ["cha", "Sing him back to sleep", "He prefers the sad ones."], ["fight", "Pull hard on the anchor", "He is wide awake. This can become a fight."]].map(function (c, i) { return '<button type="button" class="choice" data-say="' + ["He eats the barrel too. Something round and silver washes up beside you.", "He hums along. He is terribly flat. You row while he yawns.", "He did not like that at all."][i] + '">' + ic(c[0], 46) + "<span><b>" + c[1] + "</b>" + (c[2] ? '<small class="' + (i === 2 ? "warn" : "") + '">' + c[2] + "</small>" : "") + "</span></button>"; }).join("") + "</div></div>"; }
  });

  /* ── the prize ── */
  var heavy = 0;
  add("prize", "The prize", {
    note: "Move the slider. Sour green belongs to the prize alone, and while it spreads, the colour goes out of everything else.",
    need: function () { return common("day").concat(["bell0", "bell1", "bell2", "only1", "only2"]); },
    draw: function (x, t) {
      skyline(x, "day", t); var o = { t: "day", y0: 462, y1: 850, curl: m.curlday }, k = heavy / 100, by = 800 + k * 74 + Math.sin(t * (1.3 - k * .6)) * 8, sh = k < .1 ? "bell0" : k < .6 ? "bell1" : "bell2", rot = Math.sin(t * .8) * .025 - k * .1;
      L.sea(x, W, t, Object.assign({ b: 4 }, o)); x.save(); x.translate(500, by); x.rotate(rot); var c = m[sh]; if (c) x.drawImage(c, -430, -775, 860, 774);
      x.restore(); L.sea(x, W, t, Object.assign({ a: 4 }, o));
      if (k > 0) { x.globalCompositeOperation = "saturation"; x.fillStyle = "rgba(128,128,128," + k * .8 + ")"; x.fillRect(0, 0, W, HH); x.globalCompositeOperation = "source-over"; var pulse = 1 + Math.sin(t * 2.2) * .06, g = x.createRadialGradient(230, by - 300, 10, 230, by - 300, (200 + 460 * k) * pulse); g.addColorStop(0, "rgba(198,255,61," + .8 * k + ")"); g.addColorStop(1, "rgba(198,255,61,0)"); x.fillStyle = g; x.fillRect(0, 0, W, HH); if (k >= .1) { x.save(); x.translate(500, by); x.rotate(rot); x.drawImage(m[k < .6 ? "only1" : "only2"], -430, -775, 860, 774); x.restore(); } }
    },
    html: function () { return '<div class="panel" style="' + pos(1000, 110, 550) + 'padding:36px 42px 48px;display:flex;flex-direction:column;gap:20px"><h1 class="big ink">The Bell</h1><p class="lead">It takes no room in the hold. It cannot be broken, stolen or thrown over the side. The crew has checked.</p><p><b>Always.</b> The enemy’s first action in a fight never happens.</p><p><b>When you ring it.</b> The enemy’s next action is cancelled. Once per fight.</p><p id="draw"></p><label class="slide"><span>The way home, from the raid to your own fjord</span><input type="range" min="0" max="100" value="' + heavy + '" id="heavy"></label><button class="btn go" data-go="feast">Bring it home anyway</button></div>'; },
    on: function (el) { var set = function () { heavy = +$("#heavy", el).value; $("#draw", el).innerHTML = heavy < 10 ? "<b>Its drawback.</b> It is only a bell. It is not looking at you." : heavy < 60 ? "<b>Its drawback.</b> The ship rides lower than this morning. Nobody wants to be the one to say it." : "<b>Its drawback.</b> It is heavy. Enemies act more often. It has started to hum."; }; $("#heavy", el).oninput = set; set(); }
  });

  /* ── feast ── */
  var loud = 1, TALE = [["“There were some raiders. We managed.”", 30, 420], ["“Forty raiders! Each one bigger than the last!”", 44, 560], ["“NINE HUNDRED RAIDERS! AND A WHALE! ON FIRE!”", 58, 680]];
  var CROWD = [["birni", 800, 0], ["sigrun", 935, 0], ["asa", 1070, 1], ["gudrun", 1200, 1], ["hallbjorn", 1325, 2], ["kari", 1440, 2]];
  CROWD.forEach(function (q, i) { SP["p_" + q[0]] = [function () { return I.s(I.loop([[14, 330, 1], [20, 210], [62, 168], [138, 168], [180, 210], [186, 330, 1]]), ["#1FA86B", "#E8359B", "#FFC72E", "#2E9BD6", "#7B3F98", "#F2413A"][i], { s: [18, 8], h: [6, 8] }) + H.head(q[0]); }, 260, 400, "-30 -70 260 400"]; });
  add("feast", "The feast", {
    note: "The louder you tell it, the bigger the balloon, the more people come, and the bigger the foe who hears about it.",
    need: function () { return ["feast", "table", "thorgrim"].concat(CROWD.map(function (q) { return "p_" + q[0]; })); },
    draw: function (x, t) { x.drawImage(m.feast, 0, 0, W, HH); var f = .92 + .08 * Math.sin(t * 7) * Math.sin(t * 3.1); x.globalCompositeOperation = "screen"; [[230, 150], [1370, 150], [800, 640]].forEach(function (q) { var g = x.createRadialGradient(q[0], q[1], 5, q[0], q[1], 300 * f); g.addColorStop(0, "rgba(255,190,80,.4)"); g.addColorStop(1, "rgba(255,190,80,0)"); x.fillStyle = g; x.fillRect(q[0] - 320, q[1] - 320, 640, 640); }); x.globalCompositeOperation = "source-over"; var j = Math.abs(Math.sin(t * (1.5 + loud * 1.6))) * (3 + loud * 9); put(x, "thorgrim", 400, 760 - j, 576, Math.sin(t * (1 + loud)) * .015 * (1 + loud), 1 + j * .0012); CROWD.forEach(function (q, i) { if (q[2] > loud) return; var h = Math.abs(Math.sin(t * (1.6 + loud) + i * 1.3)) * loud * 9; put(x, "p_" + q[0], q[1], 726 - h + (i % 2) * 14, 176, Math.sin(t * 1.4 + i) * .03 * (1 + loud)); }); x.drawImage(m.table, 0, 580, W, 250); },
    html: function () {
      var q = TALE[loud], come = [["gudrun"], ["gudrun", "asa"], ["gudrun", "asa", "hallbjorn"]][loud];
      return '<div class="say tale" style="' + pos(690, 74, q[2]) + "--tx:12%;font-size:" + q[1] + 'px"><b class="shout" style="font-size:1em">' + q[0] + '</b></div><h1 class="big" style="' + pos(56, 20) + 'font-size:44px">How loudly do you tell it?</h1><div class="loud">' + [["Quietly", "Hardly anybody hears. Even you yawn."], ["Proudly", "More people come. So does a bigger foe."], ["Very, very loudly", "Everybody hears. Needs a prize at home."]].map(function (b, i) { return '<button type="button" class="panel" data-loud="' + i + '" aria-pressed="' + (loud === i) + '"><h2>' + b[0] + "</h2><p>" + b[1] + '</p><span class="row">' + [["gudrun"], ["gudrun", "asa"], ["gudrun", "asa", "hallbjorn"]][i].map(function (n) { return '<span class="face">' + P.pic("face:" + n, 58, 58) + "</span>"; }).join("") + '<span class="sp"></span><span class="boar" style="width:' + (56 + i * 34) + "px;height:" + (44 + i * 26) + 'px">' + P.pic("boar:" + ["worried", "cross", "cross"][i], 56 + i * 34, 56 + i * 34) + "</span></span></button>"; }).join("") + '</div><button class="btn go" data-go="village" style="' + pos(1330, 812) + '">Raise your mug</button>';
    },
    on: function (el) { $$("[data-loud]", el).forEach(function (b) { b.onclick = function () { loud = +b.dataset.loud; show("feast"); }; }); }
  });

  /* ── village ── */
  var built = [["hall", 236, 446, .86], ["tower", 575, 392, .58], ["prize", 800, 452, .76], ["smithy", 430, 620, .84], ["healer", 830, 668, .86], ["lumber", 215, 812, .88]], tool = "palisade", eve = 0, plop = null;
  var NAME = { hall: ["Mead hall", ""], tower: ["Watchtower", "Sven, mostly awake"], prize: ["Prize hall", "The Bell"], smithy: ["Smithy", "Hallbjörn"], healer: ["Healer", "Ása"], lumber: ["Lumber yard", "Gudrun"], palisade: ["Palisade", ""], light: ["Lighthouse", "Old Kári"] }, TOP = { hall: 340, tower: 470, prize: 330, smithy: 315, healer: 240, lumber: 160, palisade: 130, light: 360 };
  Object.keys(L.B).forEach(function (n) { SP["b_" + n] = [function () { return n === "prize" ? L.B.prize(1) : L.B[n](); }, 520, 500, "-260 -480 520 500"]; });
  var LAMP = { hall: [[-112, -52], [112, -56], [0, -40]], smithy: [[34, -20], [-56, -30]], healer: [[42, -44]], prize: [[0, -40]], lumber: [], tower: [[0, -330]], light: [[2, -266]], palisade: [] };
  add("village", "The village", {
    note: "Pick a building, then click anywhere on the grass. Nothing at home is straight, and every roof is a different colour, so you find your favourites fast.",
    need: function () { return ["hill", "ship", "curlday", "cloud0day", "cloud1day"].concat(Object.keys(L.B).map(function (n) { return "b_" + n; })); },
    draw: function (x, t) {
      x.drawImage(m.hill, 0, 0, W, HH); [[0, 80, 20, .6, 5], [1, 760, 60, .5, 3.5]].forEach(function (q) { x.drawImage(m["cloud" + q[0] + "day"], (q[1] + t * q[4]) % 1900 - 280, q[2], 460 * q[3], 230 * q[3]); });
      put(x, "ship", 1330, 760 + Math.sin(t * 1.2) * 6, 420, Math.sin(t * .8) * .02); birds(x, t, [[1100, 240, .8], [1010, 270, .6]]);
      built.slice().sort(function (a, b) { return a[2] - b[2]; }).forEach(function (b) { var k = b[3], sq = 1; if (plop && plop[0] === b) { var u = (performance.now() - plop[1]) / 520; if (u < 1) sq = 1 + Math.sin(u * 12) * .28 * (1 - u); else plop = null; } x.fillStyle = "rgba(42,18,69,.22)"; x.beginPath(); x.ellipse(b[1] + 20 * k, b[2] + 2, (b[0] === "hall" ? 230 : b[0] === "tower" ? 80 : b[0] === "light" ? 80 : 140) * k, 17 * k, 0, 0, 7); x.fill(); put(x, "b_" + b[0], b[1] + (b[0] === "palisade" ? -105 * k : 0), b[2] + 20 * k, 520 * k, 0, sq); });
      [[236, 446, .86, [56, -350]], [430, 620, .84, [70, -312]]].forEach(function (c, n) { for (var i = 0; i < 5; i++) { var u = ((t * .16 + i / 5 + n * .3) % 1), X = c[0] + c[3][0] * c[2] + Math.sin(u * 7 + n) * 14 + u * 40, Y = c[1] + c[3][1] * c[2] - u * 90; x.globalAlpha = .75 * (1 - u); x.fillStyle = "#FFFDF0"; x.beginPath(); x.arc(X, Y, 8 + u * 20, 0, 7); x.fill(); } x.globalAlpha = 1; });
      if (eve) { x.globalCompositeOperation = "multiply"; var g = x.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, "#5A4BC4"); g.addColorStop(.36, "#E07FA8"); g.addColorStop(1, "#5A55C8"); x.fillStyle = g; x.fillRect(0, 0, W, HH); x.globalCompositeOperation = "screen"; built.forEach(function (b) { (LAMP[b[0]] || []).forEach(function (q) { var X = b[1] + q[0] * b[3], Y = b[2] + q[1] * b[3], r = 110 * b[3] * (1 + .05 * Math.sin(t * 6 + X)), c = b[0] === "prize" ? "170,255,60" : "255,180,70", h = x.createRadialGradient(X, Y, 3, X, Y, r); h.addColorStop(0, "rgba(" + c + ",.95)"); h.addColorStop(.35, "rgba(" + c + ",.4)"); h.addColorStop(1, "rgba(" + c + ",0)"); x.fillStyle = h; x.fillRect(X - r, Y - r, r * 2, r * 2); }); }); x.globalCompositeOperation = "source-over"; L.glints(x, W, t, 20, 200, "#FFF6D0", 24); }
    },
    html: function () {
      return '<div class="ground" data-ground></div><div class="sign" style="' + pos(24, 20) + 'padding:14px 24px 11px">Home <small>' + (eve ? "The night after the feast" : "The morning after the feast. Shh.") + '</small></div><div class="purse" style="' + pos(1130, 20) + '"><span class="kv">' + ic("timber", 34) + "11</span><span class=\"kv\">" + ic("silver", 34) + '63</span><button class="btn sm" data-eve>' + (eve ? "Morning" : "Evening") + "</button></div>" +
        built.map(function (b) { return NAME[b[0]][0] && b[0] !== "palisade" ? '<span class="own" style="' + pos(b[1], b[2] - TOP[b[0]] * b[3] + 6) + '"><b>' + NAME[b[0]][0] + "</b>" + (NAME[b[0]][1] ? "<br>" + NAME[b[0]][1] : "") + "</span>" : ""; }).join("") + '<div class="say want" style="' + pos(880, 474, 264) + '--tx:3%">“Bring me seal fat. I cannot make salve out of <b>good wishes</b>.”</div>' +
        '<div class="panel build" style="' + pos(1236, 96, 332) + '"><h2>Build</h2>' + [["palisade", "Palisade", 3, "Pointy side up. Guards whoever lives beside it."], ["light", "Lighthouse", 5, "Shows where a wanted thing is. Also, very tall."]].map(function (b) { return '<button type="button" class="opt" data-tool="' + b[0] + '" aria-pressed="' + (tool === b[0]) + '">' + P.pic("build:" + b[0], 74, 66) + "<span><b>" + b[1] + "</b><small>" + b[3] + "</small></span><b>" + ic("timber", 24) + b[2] + "</b></button>"; }).join("") + '<p>Every plank here is a plank the ship does not get.</p></div><button class="btn go" data-go="captains" style="' + pos(1330, 826) + '">Set out</button>';
    },
    on: function (el) { $("[data-eve]", el).onclick = function () { eve = !eve; show("village"); }; $$("[data-tool]", el).forEach(function (b) { b.onclick = function () { tool = b.dataset.tool; show("village"); }; }); $("[data-ground]", el).onclick = function (e) { var r = $("#stage").getBoundingClientRect(), x = (e.clientX - r.left) / scale, y = (e.clientY - r.top) / scale; if (y < 330 || x > 980 || (y < 420 && x > 860)) return say("You cannot build there. Somebody tried. We do not talk about it."); var b = [tool, x, y, tool === "light" ? .74 : .8]; built.push(b); if (built.length > 11) built.splice(6, 1); plop = [b, performance.now()]; show("village"); }; }
  });

  /* ── washed home ── */
  add("home", "Washed home", {
    note: "Nobody dies in this game. Losing is a wet walk home, and what you lost is not coloured in any more.",
    need: function () { return ["beach"]; },
    draw: function (x, t) { x.drawImage(m.beach, 0, 0, W, HH); birds(x, t, [[980, 160, .9], [1100, 210, .6]]); L.glints(x, W, t, 440, 580, "#FFFEE8", 12); },
    html: function () { var li = function (q) { return "<li>" + ic(q[0], 32) + q[1] + "</li>"; }; return '<h1 class="big" style="' + pos(780, 30, 780) + 'text-align:right">Well. You are home.</h1><div class="panel two" style="' + pos(1010, 128, 540) + '"><div><h2>Still yours</h2><ul>' + [["crew", "Crew levels"], ["home", "The village and its prizes"], ["silver", "Silver you left at home"], ["cargo", "Three things that washed up after you"]].map(li).join("") + "</ul></div><div class=\"gone\"><h2>Gone</h2><ul>" + I.plain(function () { return [["hull", "The ship"], ["crew", "Her specialists"], ["timber", "The cargo, and one boot"], ["silver", "All the silver aboard. Ask the crab."]].map(li).join(""); }) + '</ul></div></div><button class="btn go" data-go="village" style="' + pos(1236, 806) + '">Climb out, say nothing</button>'; }
  });

  /* ── the machine around it ── */
  var ctx, cv, last = 0, seq = 0;
  function size() { var f = $("#frame"), dpr = Math.min(2, window.devicePixelRatio || 1); scale = f.clientWidth / W; f.style.height = HH * scale + "px"; $("#stage").style.transform = "scale(" + scale + ")"; window.stageScale = scale; cv.width = Math.round(W * Math.min(1.6, Math.max(.6, scale * dpr))); cv.height = Math.round(cv.width * 9 / 16); K = Math.max(.8, Math.min(1.5, scale * dpr)); }
  function say(t) { var e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(function () { e.classList.remove("on"); }, 3200); }
  function peek(id, b) { if (id && F && F.busy) return; /* never over a rolling die */ var e = $("#peek"); if (!id) { e.innerHTML = ""; return; } var r = b.getBoundingClientRect(), s = $("#stage").getBoundingClientRect(), x = (r.left + r.width / 2 - s.left) / scale; e.style.left = Math.min(1200, Math.max(22, x - 188)) + "px"; e.innerHTML = id === "captain" ? P.captain(cap, { open: 1, spent: F.used }) : P.card(id, { full: 1, cap: cap, at: F.at }); P.fill(e); }
  function show(id) {
    var s = SC[id], mine = ++seq, fresh = id !== now; if (fresh) parts = []; var need = s.need();
    return Promise.all(need.map(sprite)).then(function () {
      if (mine !== seq) return; now = id; var ui = $("#ui"); ui.innerHTML = s.html(); ui.className = "s-" + id + (fresh ? " fresh" : ""); if (s.on) s.on(ui); P.fill(ui); if (fresh) peek();
      $$("[data-go]", ui).forEach(function (b) { b.addEventListener("click", function () { go(b.dataset.go); }); }); $$("[data-say]", ui).forEach(function (b) { b.addEventListener("click", function () { say(b.dataset.say); }); });
      $("#note").textContent = s.note; var i = order.indexOf(id), tab; $("#prev").href = "#" + order[(i + order.length - 1) % order.length]; $("#next").href = "#" + order[(i + 1) % order.length]; $$("#tabs a").forEach(function (a) { var on = a.hash === "#" + id; a.classList.toggle("on", on); if (on) { a.setAttribute("aria-current", "page"); tab = a; } else a.removeAttribute("aria-current"); }); if (fresh && tab) { var tb = $("#tabs"); tb.scrollLeft = tab.offsetLeft - tb.clientWidth / 2 + tab.offsetWidth / 2; }
      frame(performance.now(), true); document.documentElement.dataset.ready = id;
    }).catch(function (e) { console.error(e); });
  }
  function frame(n, once) {
    if (!once) requestAnimationFrame(frame); if (!now || (!once && (document.hidden || (still && !(now === "battle"))))) return; var dt = Math.min(.05, (n - last) / 1000); if (!once && dt < .015) return; last = n; var t = still ? 2 : (n - t0) / 1000, k = cv.width / W;
    ctx.setTransform(k, 0, 0, k, 0, 0); if (shake > .4 && !still) { ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake *= .88; }
    SC[now].draw(ctx, t, dt); parts = parts.filter(function (p) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 1300 * dt; p.r += p.vr * dt; if (m[p.n]) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.drawImage(m[p.n], -40 * p.s, -17 * p.s, 80 * p.s, 34 * p.s); ctx.restore(); } return p.l > 0; });
  }
  function boot() {
    cv = $("#scene"); ctx = cv.getContext("2d"); size(); $("#tabs").innerHTML = order.map(function (i) { return '<a href="#' + i + '">' + SC[i].name + "</a>"; }).join(""); var route = function () { var h = location.hash.slice(1); if (h === "battle" && F && F.down) fight(); show(SC[h] ? h : "title"); };
    addEventListener("hashchange", route); addEventListener("resize", function () { size(); frame(performance.now(), true); }); addEventListener("keydown", function (e) { if (e.target.tagName === "INPUT") return; if (e.key === "ArrowRight") go($("#next").hash.slice(1)); if (e.key === "ArrowLeft") go($("#prev").hash.slice(1)); });
    route(); requestAnimationFrame(frame);
  }
  var fonts = document.fonts ? Promise.race([Promise.all([document.fonts.load("700 40px Skranji"), document.fonts.load("600 16px 'Baloo 2'")]), new Promise(function (r) { setTimeout(r, 2500); })]) : Promise.resolve();
  fonts.then(boot, boot);
  window.Tale = { fight: function () { return F; } };
})();
