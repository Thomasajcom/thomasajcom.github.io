/* The fight, with no screen attached.
 *
 * Every action returns a list of events in the order they happened; the screen
 * plays them back. The same seed and the same choices always give the same
 * fight. This file and data.js are the part worth porting to Godot.
 */
import { NUM, AREAS, AREA_NAME, YOUR_SHIP, FOE, CARDS, CREW, ITEMS, CAPTAINS } from "./data.js";

export function makeRng(seed) {           // mulberry32
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const areaOf = (max) => ({ hp: max, max });
const makeShip = (d) => ({
  name: d.name, hull: d.hull, maxHull: d.hull, supplies: d.supplies, guard: 0,
  areas: Object.fromEntries(Object.entries(d.areas).map(([k, v]) => [k, areaOf(v)]))
});

export class Fight {
  constructor(captainId, seed) {
    this.seed = seed >>> 0;
    this.rng = makeRng(this.seed);
    this.captain = CAPTAINS[captainId];
    this.you = makeShip(YOUR_SHIP);
    this.foe = Object.assign(makeShip(FOE), {
      hold: 0, weaken: 0, burn: {}, leaving: 0, mended: false, step: 0, double: false, intent: null
    });
    this.range = FOE.opens;
    this.crew = Object.entries(CREW).map(([id, c]) => ({ id, ...c, injured: false }));
    this.items = ["pitch", "planks"];
    this.nextYou = 0; this.nextFoe = NUM.turn * 0.5;
    this.round = 0; this.phase = "you"; this.pending = null; this.outcome = null;
    this.stats = { cards: 0, ability: 0, items: 0, rolls: 0, bonus: 0, greater: 0, dealt: 0, taken: 0, foeTurns: 0, moves: 0 };
    let uid = 0;
    const ids = [...this.captain.deck, ...this.crew.map((c) => c.card)];
    this.draw = this.shuffle(ids.map((id) => ({ uid: ++uid, id })));
    this.hand = []; this.discard = [];
    /* Which areas the raider goes for, and in what order, is fixed by the seed. */
    this.script = this.shuffle(["sail", "weapons", "cargo", "crew"]);
    this.ev = [];
    this.planFoe();
  }

  /* ── small helpers ── */
  shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  d20() { return 1 + Math.floor(this.rng() * 20); }
  emit(t, d = {}) { this.ev.push({ t, ...d }); }
  take() { const e = this.ev; this.ev = []; return e; }

  static areaState(a) { return a.hp <= 0 ? "disabled" : a.hp <= a.max / 2 ? "damaged" : "sound"; }
  state(who, area) { return Fight.areaState(this[who].areas[area]); }
  canMove(who) { return this.state(who, "sail") !== "disabled" && !(who === "foe" && this.foe.hold > 0); }
  demandable() { return this.state("foe", "crew") === "disabled" || this.foe.hull <= this.foe.maxHull * NUM.hullLow; }
  crewOf(cardId) { return this.crew.find((c) => c.card === cardId); }

  /* ── reading a card ── */
  def(ref) {
    if (ref === "ability") return this.captain.ability;
    if (ITEMS[ref]) return ITEMS[ref];
    return CARDS[ref];
  }
  /* What a card does right now, with range, Weapons and Crew counted in. */
  read(ref) {
    const c = this.def(ref), r = this.range, o = { card: c, ref };
    const isItem = !!ITEMS[ref];
    const w = isItem ? 1 : NUM.weapons[this.state("you", "weapons")];
    const k = isItem ? 1 : NUM.crew[this.state("you", "crew")];
    o.scale = (n) => Math.round(n * w);
    o.scaleCrew = (n) => Math.round(n * k);
    /* Charisma hits with words, so wrecked Weapons do not dull it. */
    if (c.stat === "CHA") o.scale = (n) => n;
    if (c.dmg != null) {
      const base = typeof c.dmg === "number" ? c.dmg : c.dmg[r];
      o.base = base; o.dmg = base == null ? null : o.scale(base);
    }
    if (c.guard) o.guard = o.scaleCrew(c.guard);
    if (c.mend) o.mend = { area: o.scaleCrew(c.mend.area), hull: o.scaleCrew(c.mend.hull) };
    if (c.mendHull) o.mend = { hull: c.mendHull };
    o.mendCost = c.mend ? this.mendCost() : 0;
    o.targets = this.targets(c);
    o.why = this.blocked(ref);
    o.odds = c.stat ? this.odds(c) : null;
    return o;
  }
  mendCost() { return this.captain.id === "thora" ? NUM.mendCost / 2 : NUM.mendCost; }

  /* Which areas the player may pick. null = no choice to make. */
  targets(c) {
    if (c.mend) return { side: "you", areas: AREAS.filter((a) => a === "hull" ? this.you.hull < this.you.maxHull : this.you.areas[a].hp < this.you.areas[a].max) };
    if (c.aim === "any" || (c.aim === "close" && this.range === "close")) return { side: "foe", areas: this.liveAreas() };
    return null;
  }
  liveAreas(except) { return AREAS.filter((a) => a !== except && (a === "hull" || this.foe.areas[a].hp > 0)); }

  /* Why a card cannot be played, or null. */
  blocked(ref) {
    const c = this.def(ref);
    if (this.phase !== "you") return "Not your turn";
    const s = this.crewOf(ref);
    if (s && s.injured) return `${s.name.split(" ")[0]} is injured`;
    if (ref === "ability" && this.abilityUsed) return "Used this turn";
    if ((c.dmg && typeof c.dmg === "object" && c.dmg[this.range] == null) || (c.only && c.only !== this.range))
      return `Only at ${this.range === "far" ? "Close" : "Far"}`;
    if (c.rams && this.range !== c.move && !this.canMove("you")) return "Your Sail is wrecked";
    if (c.mend) {
      if (this.you.supplies < this.mendCost()) return "No supplies";
      if (!this.targets(c).areas.length) return "Nothing to mend";
    }
    if (c.mendHull && this.you.hull >= this.you.maxHull) return "Hull is whole";
    if (c.cost > this.energy) return "Not enough energy";
    return null;
  }

  /* Exact odds. A 1 never lands and a 20 always gives the greater effect. */
  odds(c) {
    const stat = this.captain.stats[c.stat], range = c.best && c.best === this.range ? NUM.bestRange : 0;
    const mod = stat + range, luck = this.captain.stats.LUK;
    let hit = 0, lucky = 0;
    for (let f = 2; f <= 19; f++) if (f + mod >= NUM.target) hit++;
    for (let f = 2; f <= 20; f++) if (f === 20 || f + luck >= NUM.luckTarget) lucky++;
    const greater = 1 / 20 + (hit / 20) * (lucky / 20);
    return { stat, range, mod, need: Math.max(2, NUM.target - mod), any: (hit + 1) / 20, greater, bonus: (hit + 1) / 20 - greater, none: 1 - (hit + 1) / 20 };
  }

  /* ── your turn ── */
  start() { this.beginYou(); return this.take(); }

  beginYou() {
    this.round++; this.phase = "you";
    this.energy = NUM.energy; this.abilityUsed = false;
    if (this.you.guard) { this.you.guard = 0; this.emit("guardGone", { who: "you" }); }
    this.emit("yourTurn", { round: this.round });
    this.drawCards(NUM.hand);
  }
  drawCards(n) {
    const got = [];
    for (let i = 0; i < n; i++) {
      if (!this.draw.length) {
        if (!this.discard.length) break;
        this.draw = this.shuffle(this.discard); this.discard = [];
        this.emit("reshuffle");
      }
      if (this.hand.length >= 9) break;
      const c = this.draw.pop(); this.hand.push(c); got.push(c);
    }
    if (got.length) this.emit("draw", { cards: got });
  }

  /* where: a hand card's uid, "ability", or an item id. target: an area, when one is asked for. */
  play(where, target) {
    const hand = typeof where === "number" ? this.hand.find((c) => c.uid === where) : null;
    const ref = hand ? hand.id : where;
    const o = this.read(ref), c = o.card;
    if (this.pending || o.why) return [];
    if (o.targets && !o.targets.areas.includes(target)) return [];
    this.energy -= c.cost;
    if (hand) { this.hand = this.hand.filter((x) => x !== hand); this.stats.cards++; }
    else if (ref === "ability") { this.abilityUsed = true; this.stats.ability++; }
    else { this.items = this.items.filter((i) => i !== ref); this.stats.items++; }
    const area = o.targets ? target : c.area;
    this.emit("play", { ref, card: c, area, uid: hand ? hand.uid : null, range: this.range });

    /* the sure part */
    if (c.move && c.rams) this.moveYou(c.move);
    if (o.dmg != null) this.hitFoe(area, o.dmg, c);
    if (c.move && !c.rams && !this.outcome) this.moveYou(c.move, ref === "ability");
    if (o.guard) this.guard("you", o.guard);
    if (o.mend) this.mendYou(target || "hull", target && target !== "hull" ? o.mend.area : o.mend.hull, o.mendCost);
    if (c.hold) this.holdFoe();
    if (c.draw) this.later = (this.later || 0) + c.draw;

    /* the lucky part */
    if (c.stat && !this.outcome) this.roll(o, area, target);
    if (this.later && !this.outcome) this.drawCards(this.later);
    this.later = 0;
    if (hand) this.discard.push(hand);
    this.checkEnd();
    if (!this.outcome && !this.pending) this.planFoe();
    return this.take();
  }

  roll(o, area, target) {
    const c = o.card, d = o.odds, die = this.d20();
    const hit = die === 20 || (die !== 1 && die + d.mod >= NUM.target);
    let luck = null, great = die === 20;
    if (hit && !great) { luck = this.d20(); great = luck === 20 || (luck !== 1 && luck + this.captain.stats.LUK >= NUM.luckTarget); }
    this.stats.rolls++; if (hit) this.stats.bonus++; if (great) this.stats.greater++;
    this.emit("roll", { die, mod: d.mod, stat: c.stat, total: die + d.mod, hit, luck, luckMod: this.captain.stats.LUK, great });
    if (!hit) return;
    const e = great ? c.greater : c.bonus;
    if (c.demand) {
      if (this.demandable()) { this.emit("demand", { yes: true }); this.end("surrendered"); return; }
      this.emit("demand", { yes: false });
    }
    if (e.more) this.hitFoe(area, o.scale(e.more), c, true);
    if (this.outcome) return;
    if (e.burn && this.foe.areas[area] && this.foe.areas[area].hp > 0) { this.foe.burn[area] = { n: e.burn, turns: NUM.burnTurns }; this.emit("burn", { area, n: e.burn }); }
    if (e.guard) this.guard("you", o.scaleCrew(e.guard));
    if (e.weaken) { this.foe.weaken = Math.max(this.foe.weaken, e.weaken); this.emit("weaken", { n: e.weaken }); }
    if (e.delay) { this.nextFoe += NUM.delay; this.emit("delay"); }
    if (e.hold) this.holdFoe();
    if (e.mendMore) this.mendYou(target, o.scaleCrew(e.mendMore), 0);
    if (e.freeMend) { this.you.supplies += o.mendCost; this.emit("supplies", { n: o.mendCost }); }
    if (e.draw) this.later = (this.later || 0) + e.draw;
    if (e.second) {
      const areas = this.liveAreas(area);
      if (areas.length) { this.pending = { n: o.scale(e.second), areas, card: c }; this.emit("choose", { areas }); }
    }
  }
  /* The answer to "choose a second area". */
  choose(area) {
    if (!this.pending || !this.pending.areas.includes(area)) return [];
    const p = this.pending; this.pending = null;
    this.hitFoe(area, p.n, p.card, true);
    this.checkEnd();
    if (!this.outcome) this.planFoe();
    return this.take();
  }

  /* hauled: a harpoon line pulls the other ship, so it works with your own Sail gone. */
  moveYou(to, hauled) {
    if (this.range === to) return;
    if (!hauled && !this.canMove("you")) { this.emit("cannotMove", { who: "you" }); return; }
    this.range = to; this.stats.moves++; this.emit("move", { who: "you", to, hauled: !!hauled });
  }
  holdFoe() { this.foe.hold = 1; this.emit("hold"); }
  guard(who, n) { this[who].guard += n; this.emit("guard", { who, n, total: this[who].guard }); }

  mendYou(area, n, cost) {
    const s = this.you;
    s.supplies -= cost;
    if (area === "hull") { const was = s.hull; s.hull = Math.min(s.maxHull, s.hull + n); this.emit("mend", { who: "you", area, n: s.hull - was, cost }); return; }
    const a = s.areas[area], was = a.hp;
    a.hp = Math.min(a.max, a.hp + n);
    this.emit("mend", { who: "you", area, n: a.hp - was, cost });
    if (was <= 0 && a.hp > 0) for (const m of this.crew) if (m.station === area && m.injured) { m.injured = false; this.emit("recover", { crew: m.id }); }
  }

  /* ── damage, the same for both ships ── */
  damage(who, area, n) {
    const s = this[who];
    let blocked = 0;
    if (s.guard > 0) { blocked = Math.min(s.guard, n); s.guard -= blocked; n -= blocked; }
    let dealt, before = null, after = null;
    if (area === "hull") { dealt = Math.min(s.hull, n); s.hull -= dealt; }
    else {
      const a = s.areas[area];
      before = Fight.areaState(a); dealt = Math.min(a.hp, n); a.hp -= dealt; after = Fight.areaState(a);
    }
    this.stats[who === "foe" ? "dealt" : "taken"] += dealt;
    return { dealt, blocked, before, after };
  }
  afterHit(who, area, r) {
    if (area === "hull" || r.before === r.after) return;
    this.emit("areaState", { who, area, state: r.after });
    const s = this[who];
    if (area === "cargo") {
      const lost = r.after === "disabled" ? s.supplies : Math.ceil(s.supplies / 2);
      s.supplies -= lost; if (lost) this.emit("suppliesLost", { who, n: lost });
    }
    if (who === "you" && r.after === "disabled")
      for (const m of this.crew) if (m.station === area && !m.injured) { m.injured = true; this.emit("injured", { crew: m.id }); }
  }
  hitFoe(area, n, card, extra) {
    const r = this.damage("foe", area, n);
    this.emit("hit", { who: "foe", area, n: r.dealt, blocked: r.blocked, extra: !!extra, card: card ? card.id : null, left: this.left("foe", area) });
    this.afterHit("foe", area, r);
    if (this.foe.hull <= 0) this.end("sunk");
  }
  left(who, area) { return area === "hull" ? this[who].hull : this[who].areas[area].hp; }

  endTurn() {
    if (this.phase !== "you" || this.pending || this.outcome) return [];
    this.discard.push(...this.hand); this.hand = [];
    this.emit("endTurn");
    this.nextYou += NUM.turn + NUM.sailDelay[this.state("you", "sail")];
    this.phase = "foe";
    while (!this.outcome && this.nextFoe < this.nextYou) this.foeTurn();
    if (!this.outcome) this.beginYou();
    return this.take();
  }

  /* The next turns, assuming nothing else changes them. */
  timeline(n = 7) {
    let y = this.nextYou, f = this.nextFoe;
    const out = [], dy = NUM.turn + NUM.sailDelay[this.state("you", "sail")], df = NUM.turn + NUM.sailDelay[this.state("foe", "sail")];
    if (this.phase === "you") { out.push("you"); y += dy; }
    while (out.length < n) { if (y <= f) { out.push("you"); y += dy; } else { out.push("foe"); f += df; } }
    return out;
  }

  /* What the raider would mend: Weapons first, then its people, then the Hull. */
  foeWorst() {
    if (this.state("foe", "weapons") === "damaged") return "weapons";
    if (this.state("foe", "crew") === "damaged") return "crew";
    return this.foe.hull <= this.foe.maxHull * 0.4 ? "hull" : null;
  }

  /* ── the raider ──
     It never rolls. Its plan depends only on the state of the fight, so when
     you change the state, the plan you can see changes with it. */
  planFoe() {
    const f = this.foe, close = this.range === "close", move = this.canMove("foe");
    const W = this.state("foe", "weapons");
    const power = NUM.weapons[W === "disabled" ? "damaged" : W];
    const hits = (list) => list.map(([area, n]) => ({ area, n: Math.max(0, Math.round(n * power)) }));
    let p;
    if (W === "disabled") {
      p = move ? { id: "leave", name: f.leaving ? "Slip away" : "Make sail and run", left: NUM.withdrawTurns - f.leaving }
               : { id: "stuck", name: "Held fast", };
    } else if (!f.mended && f.supplies >= NUM.mendCost && this.foeWorst()) {
      const area = this.foeWorst();
      const n = Math.round((area === "hull" ? H.mendHull : H.mendArea) * NUM.crew[this.state("foe", "crew")]);
      p = close && move ? { id: "fallback", name: "Fall back and mend", moves: "far", mend: { area, n }, hits: hits([["hull", H.parting]]) }
                        : { id: "mend", name: "Mend in haste", mend: { area, n: Math.ceil(n / 2) }, hits: hits([["hull", H.parting]]) };
    } else if (close) {
      const k = f.step % 5, soft = this.script[Math.floor(f.step / 5 * 2 + (k > 1 ? 1 : 0)) % 4];
      if (k === 0 || k === 2) p = { id: "axes", name: "Axes over the rail", hits: hits([["hull", H.axes]]) };
      else if (k === 1) p = { id: soft, name: FOE_STRIKE[soft], hits: hits([[soft, H.soft]]) };
      else if (k === 3) p = { id: "windup", name: "Working up a rush", note: "Two attacks next turn", guard: Math.round(H.guard * NUM.crew[this.state("foe", "crew")]) };
      else p = { id: "rush", name: "The rush", hits: hits([["hull", H.rush[0]], [this.script[(Math.floor(f.step / 5) + 2) % 4], H.rush[1]]]) };
    } else if (move) p = { id: "rowin", name: "Row in, shooting", moves: "close", hits: hits([["hull", H.rowin]]) };
    else { const a = f.step % 2 ? "sail" : "crew"; p = { id: "arrows", name: a === "sail" ? "Fire arrows" : "Arrows at the benches", hits: hits([[a, H.arrows]]) }; }

    if (p.hits && f.weaken) { let w = f.weaken; for (const h of p.hits) { const c = Math.min(w, h.n); h.n -= c; w -= c; } }
    const key = JSON.stringify(p), was = f.intent && JSON.stringify(f.intent);
    f.intent = p;
    if (key !== was) this.emit("plan", { plan: p });
  }

  foeTurn() {
    const f = this.foe;
    this.stats.foeTurns++;
    if (f.guard) { f.guard = 0; this.emit("guardGone", { who: "foe" }); }
    this.emit("foeTurn", { plan: f.intent });
    for (const area of Object.keys(f.burn)) {
      const b = f.burn[area];
      if (f.areas[area].hp > 0) { this.emit("burning", { area }); this.hitFoe(area, b.n, null, true); }
      if (--b.turns <= 0 || f.areas[area].hp <= 0) delete f.burn[area];
    }
    this.checkEnd(); if (this.outcome) return;
    this.planFoe();                       // a burning area can change the plan
    const p = f.intent;
    this.emit("foeAct", { plan: p, range: this.range });
    if (p.moves && p.hits) { this.foeMove(p.moves); this.foeHits(p); }
    else {
      if (p.moves) this.foeMove(p.moves);
      if (p.hits) this.foeHits(p);
    }
    if (p.guard) this.guard("foe", p.guard);
    if (p.mend) {
      f.supplies -= NUM.mendCost; f.mended = true;
      const { area, n } = p.mend;
      if (area === "hull") { const was = f.hull; f.hull = Math.min(f.maxHull, f.hull + n); this.emit("mend", { who: "foe", area, n: f.hull - was }); }
      else { const a = f.areas[area], was = a.hp; a.hp = Math.min(a.max, a.hp + n); this.emit("mend", { who: "foe", area, n: a.hp - was }); }
    } else f.mended = false;
    if (p.id === "leave") { f.leaving++; if (f.leaving >= NUM.withdrawTurns) { this.end("withdrew"); return; } this.emit("leaving", { left: NUM.withdrawTurns - f.leaving }); }
    if (p.hits && !p.moves && !p.mend) f.step++; else if (p.id === "windup") f.step++;
    if (p.hits) f.weaken = 0;
    f.hold = 0;
    this.checkEnd(); if (this.outcome) return;
    this.nextFoe += NUM.turn + NUM.sailDelay[this.state("foe", "sail")];
    f.intent = null; this.planFoe();
  }
  foeMove(to) { this.range = to; this.emit("move", { who: "foe", to }); }
  foeHits(p) {
    for (const h of p.hits) {
      if (h.n <= 0) { this.emit("hit", { who: "you", area: h.area, n: 0, blocked: 0, how: p.id, left: this.left("you", h.area) }); continue; }
      const r = this.damage("you", h.area, h.n);
      this.emit("hit", { who: "you", area: h.area, n: r.dealt, blocked: r.blocked, how: p.id, left: this.left("you", h.area) });
      this.afterHit("you", h.area, r);
      if (this.you.hull <= 0) { this.end("lost"); return; }
    }
  }

  checkEnd() {
    if (this.outcome) return;
    if (this.foe.hull <= 0) this.end("sunk");
    else if (this.you.hull <= 0) this.end("lost");
    else if (this.state("foe", "weapons") === "disabled" && this.state("foe", "sail") === "disabled") this.end("stripped");
  }
  end(outcome) {
    if (this.outcome) return;
    this.outcome = outcome; this.phase = "over"; this.pending = null;
    this.emit("end", { outcome });
    if (outcome !== "lost") this.rescue();
  }
  /* Anyone still injured is lost unless this roll saves them. It can only save. */
  rescue() {
    this.rescues = this.crew.filter((m) => m.injured).map((m) => {
      const mod = this.captain.stats.CHA + (this.captain.id === "eirikur" ? 3 : 0), die = this.d20();
      return { crew: m.id, die, mod, saved: die + mod >= NUM.rescueTarget };
    });
  }
  /* What the win is worth. Abstract crates; the economy is not designed yet. */
  loot(mercy) {
    const cargo = this.foe.areas.cargo.hp / this.foe.areas.cargo.max, whaler = this.captain.id === "thorgrim";
    if (this.outcome === "sunk") return { salvage: whaler ? 6 : 4, cargo: 0 };
    if (this.outcome === "surrendered" || this.outcome === "stripped")
      return mercy ? { salvage: 0, cargo: Math.round(6 * cargo) } : { salvage: whaler ? 6 : 4, cargo: 0 };
    return { salvage: 0, cargo: 0 };
  }
}
const H = { ...FOE.hits, mendHull: FOE.mends.hull, mendArea: FOE.mends.area };
const FOE_STRIKE = { sail: "Cut the rigging", weapons: "Break the shield rail", cargo: "Torch the hold", crew: "Hack at the benches" };
export { AREA_NAME };
