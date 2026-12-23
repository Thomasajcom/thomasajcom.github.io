/* Viking Voyage — the test fight: the rules.
 *
 * No drawing happens here. A Game holds one plain state object and changes it
 * through a handful of actions. Every change is also written to an event list,
 * each event carrying a snapshot of the fight at that moment, so the screen
 * can replay a turn step by step. The same file plays fights without a screen
 * in play/test/sim.mjs.
 *
 * The state is plain data, dice included: the same seed and the same choices
 * give the same fight.
 */
(function (root) {
  const VV = (root.VV = root.VV || {});
  const T = VV.T;

  const AREAS = ['sail', 'weapons', 'crew', 'cargo'];
  const ALL = ['hull'].concat(AREAS);
  const NAME = { hull: 'Hull', sail: 'Sail', weapons: 'Weapons', crew: 'Crew', cargo: 'Cargo' };
  VV.AREAS = AREAS;
  VV.ALL_AREAS = ALL;
  VV.AREA_NAME = NAME;

  const clone = (o) => JSON.parse(JSON.stringify(o));

  /* A small seeded generator. The seed sits in the state, so it clones with it. */
  function nextRandom(state, key) {
    let a = (state[key] = (state[key] + 0x6d2b79f5) | 0);
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function areasFrom(n) {
    const out = {};
    AREAS.forEach((a) => (out[a] = { hp: n[a], max: n[a] }));
    return out;
  }

  class Game {
    constructor(state) {
      this.s = state;
      this.events = [];
      this.silent = false;
      this.lastTimber = 0;
    }

    /* ─────────────────────────── starting a fight ─────────────────────────── */

    static start(opts) {
      const captain = VV.CAPTAINS[opts.captain];
      const enemy = VV.ENEMIES[opts.enemy];
      const rig = T.rigs[opts.rig || 'steady'];
      const E = T.enemies[enemy.id];
      const P = T.player;
      const seed = (opts.seed >>> 0) || 1;

      const s = {
        seed, captain: captain.id, enemyId: enemy.id, rig: opts.rig || 'steady',
        rngShuffle: seed ^ 0x9e3779b9, rngDice: seed ^ 0x51ed270b,
        turn: 0, range: enemy.startRange, hold: null, acting: 'player', phase: 'player',
        player: {
          hull: P.hull, hullMax: P.hull, areas: areasFrom(P), timber: P.timber,
          block: 0, energy: 0, energyMax: rig.energy, handSize: rig.hand,
          baseInterval: rig.interval, nextAt: 0, abilityUsed: false
        },
        enemy: {
          hull: E.hull, hullMax: E.hull, areas: areasFrom(E), timber: E.timber,
          baseInterval: E.interval, nextAt: E.interval / 2,
          shaken: 0, double: false, withdrawIn: null, pos: 0, flags: {}, intent: []
        },
        draw: [], hand: [], discard: [],
        consumables: Object.keys(VV.CONSUMABLES).map((id) => ({ id, used: false })),
        pending: null, outcome: null,
        tally: { plays: 0, abilities: 0, rolls: 0, bonuses: 0, greaters: 0, enemyTurns: 0, dealt: 0, taken: 0, blocked: 0 }
      };

      const deck = captain.deck.map((id, i) => ({ uid: 'c' + i, id }));
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(nextRandom(s, 'rngShuffle') * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      s.draw = deck;

      const g = new Game(s);
      g.s.enemy.intent = g.intent();
      g.emit('start', {});
      g.startPlayerTurn();
      return g;
    }

    clone() {
      const g = new Game(clone(this.s));
      g.silent = true;
      g.lastTimber = this.lastTimber;
      return g;
    }

    /* ───────────────────────────── events ───────────────────────────── */

    snapshot() {
      const snap = clone(this.s);
      snap.timeline = this.timeline(8);
      return snap;
    }

    emit(type, data) {
      if (this.silent) return;
      this.events.push(Object.assign({ type }, data, { snap: this.snapshot() }));
    }

    flush() {
      const e = this.events;
      this.events = [];
      return e;
    }

    /* ───────────────────────────── questions ───────────────────────────── */

    get captain() { return VV.CAPTAINS[this.s.captain]; }
    get enemyDef() { return VV.ENEMIES[this.s.enemyId]; }
    get over() { return !!this.s.outcome; }

    at(range) { return this.s.range === range; }

    areaState(side, area) {
      const a = this.s[side].areas[area];
      if (a.hp <= 0) return 'disabled';
      return a.hp <= a.max / 2 ? 'damaged' : 'sound';
    }

    /* The gap between one of a ship's turns and its next. Sail damage widens it. */
    interval(side) {
      return this.s[side].baseInterval + T.sailDelay[this.areaState(side, 'sail')];
    }

    canMove(side) {
      if (this.areaState(side, 'sail') === 'disabled') return false;
      const h = this.s.hold;
      return !(h && (h.who === 'both' || h.who === side));
    }

    whyNoMove(side) {
      if (this.areaState(side, 'sail') === 'disabled') return 'sail';
      return this.s.hold ? 'held' : null;
    }

    surrenderHull() { return Math.ceil(this.s.enemy.hullMax * T.surrenderHull); }

    /* Damaged enough to be asked: Crew disabled, or Hull nearly gone. */
    canSurrender() {
      return this.areaState('enemy', 'crew') === 'disabled' || this.s.enemy.hull <= this.surrenderHull();
    }

    neutralised() { return this.areaState('enemy', 'weapons') === 'disabled'; }

    /* Who acts next, in order. Ties go to the player. */
    timeline(n) {
      const s = this.s, out = [];
      let p = s.player.nextAt, e = s.enemy.nextAt;
      const pi = this.interval('player'), ei = this.interval('enemy');
      if (s.outcome) return out;
      if (s.acting === 'player') { out.push({ who: 'player', now: true }); p += pi; }
      else if (s.acting === 'enemy') { out.push({ who: 'enemy', now: true }); e += ei; }
      while (out.length < n) {
        if (p <= e) { out.push({ who: 'player', at: p }); p += pi; }
        else { out.push({ who: 'enemy', at: e }); e += ei; }
      }
      return out;
    }

    /* The exact odds of a roll, in whole per cent. */
    odds(def) {
      const stat = this.captain.stats[def.stat];
      const mod = this.rollMod(def);
      let bonusFaces = 0;
      for (let f = 1; f <= 20; f++) if (f === 20 || (f !== 1 && f + stat + mod >= T.dice.target)) bonusFaces++;
      const luck = this.captain.stats.LUK;
      let luckFaces = 0;
      for (let f = 1; f <= 20; f++) if (f + luck >= T.dice.luckTarget) luckFaces++;
      const pBonus = bonusFaces / 20, pLuck = luckFaces / 20;
      const pGreater = 1 / 20 + (pBonus - 1 / 20) * pLuck;
      const greater = Math.round(pGreater * 100);
      const bonus = Math.round(pBonus * 100) - greater;
      return {
        miss: 100 - bonus - greater, bonus, greater, any: bonus + greater,
        stat, mod, need: Math.max(2, T.dice.target - stat - mod), luck, luckNeed: T.dice.luckTarget - luck
      };
    }

    rollMod(def) {
      return def.best && def.best === this.s.range ? T.dice.favouredRange : 0;
    }

    timberCost(area) {
      return this.s.captain === 'thora' && area !== 'hull' ? T.thoraRepairTimber : T.repairTimber;
    }

    /* Which areas a card or ability lets you choose from. Null: no choice to make. */
    targetSpec(def) {
      if (def.target === 'enemy') return { side: 'enemy', areas: ALL.slice() };
      if (def.target === 'close') {
        return this.at('close') ? { side: 'enemy', areas: ALL.slice() } : { side: 'enemy', forced: 'hull', areas: ['hull'] };
      }
      if (def.target === 'own') {
        const p = this.s.player;
        return { side: 'player', areas: AREAS.filter((a) => p.areas[a].hp < p.areas[a].max) };
      }
      return null;
    }

    /* Can this be played right now? If not, why. */
    playable(def) {
      const s = this.s, p = s.player;
      if (s.phase !== 'player' || s.pending || s.outcome) return { ok: false, why: 'wait', text: 'Not your turn' };
      if (def.kind === 'ability' && p.abilityUsed) return { ok: false, why: 'spent', text: 'Used this turn' };
      if (!def.bands[s.range]) return { ok: false, why: 'range', text: s.range === 'far' ? 'Close only' : 'Far only' };
      if (def.repair === 'hull') {
        if (p.hull >= p.hullMax) return { ok: false, why: 'whole', text: 'Hull is whole' };
        if (p.timber < this.timberCost('hull')) return { ok: false, why: 'timber', text: 'No timber' };
      }
      if (def.repair === 'area') {
        if (!this.targetSpec(def).areas.length) return { ok: false, why: 'whole', text: 'Nothing to mend' };
        if (p.timber < this.timberCost('sail')) return { ok: false, why: 'timber', text: 'No timber' };
      }
      if (def.needs) {
        const no = def.needs(this);
        if (no) return { ok: false, why: 'whole', text: no };
      }
      if (p.energy < def.cost) return { ok: false, why: 'energy', text: 'Not enough energy' };
      return { ok: true };
    }

    /* What the sure part of an action would change, without doing it. */
    preview(def, target) {
      const c = this.clone();
      const before = this.s;
      const spec = c.targetSpec(def);
      const t = spec ? (spec.forced || target) : null;
      if (spec && !spec.forced && !spec.areas.includes(t)) return null;
      def.fx.sure(c, def.v, t);
      c.after();
      const diff = (side) => {
        const d = {};
        if (c.s[side].hull !== before[side].hull) d.hull = c.s[side].hull - before[side].hull;
        AREAS.forEach((a) => {
          const x = c.s[side].areas[a].hp - before[side].areas[a].hp;
          if (x) d[a] = x;
        });
        return d;
      };
      return {
        enemy: diff('enemy'), player: diff('player'),
        block: c.s.player.block - before.player.block,
        range: c.s.range !== before.range ? c.s.range : null,
        moveBlocked: !!def.shift && def.shift !== before.range && c.s.range === before.range,
        timber: c.s.player.timber - before.player.timber,
        intent: c.s.enemy.intent, outcome: c.s.outcome, target: t
      };
    }

    /* ───────────────────────── the enemy's next action ───────────────────────── */

    /* Fill in an action's final number from the ship's present state. */
    finish(a) {
      const out = Object.assign({}, a);
      const e = this.s.enemy;
      if (a.kind === 'attack') {
        const pen = T.enemyWeaponsPenalty[this.areaState('enemy', 'weapons')] || 0;
        out.amount = Math.max(1, a.base - pen - e.shaken);
        out.weakened = a.base - out.amount;
        if (a.moveTo && (this.s.range === a.moveTo || !this.canMove('enemy'))) delete out.moveTo;
      }
      if (a.kind === 'repair') {
        const pen = T.crewRepairPenalty[this.areaState('enemy', 'crew')] || 0;
        out.amount = Math.max(1, a.base - pen);
      }
      if (a.kind === 'withdraw') out.turns = e.withdrawIn == null ? T.withdrawTurns : e.withdrawIn;
      return out;
    }

    /* One action, or two when the ship has sworn to act twice. */
    intent() {
      if (this.s.outcome) return [];
      const first = this.finish(this.enemyDef.pick(this));
      if (!this.s.enemy.double) return [first];
      const c = this.clone();
      c.applyEnemyAction(first);
      if (c.s.outcome) return [first];
      return [first, c.finish(c.enemyDef.pick(c))];
    }

    /* ───────────────────────── the pieces effects are made of ───────────────────────── */

    d20() { return 1 + Math.floor(nextRandom(this.s, 'rngDice') * 20); }

    roll(def) {
      const o = this.odds(def);
      const d = this.d20();
      const total = d + o.stat + o.mod;
      const nat20 = d === 20, nat1 = d === 1;
      const bonus = nat20 || (!nat1 && total >= T.dice.target);
      let luck = null, greater = nat20;
      if (bonus && !nat20) {
        const ld = this.d20();
        luck = { d: ld, stat: o.luck, total: ld + o.luck, target: T.dice.luckTarget, ok: ld + o.luck >= T.dice.luckTarget };
        greater = luck.ok;
      }
      const t = this.s.tally;
      t.rolls++;
      if (bonus) t.bonuses++;
      if (greater) t.greaters++;
      const r = { statKey: def.stat, stat: o.stat, mod: o.mod, d, total, target: T.dice.target, nat20, nat1, bonus, greater, luck, odds: o };
      this.emit('roll', { roll: r, source: def.id });
      return r;
    }

    /* The player hits the enemy. */
    strike(area, amount, opts) {
      opts = opts || {};
      if (!opts.follow && !opts.words) {
        amount = Math.max(1, amount - T.weaponsPenalty[this.areaState('player', 'weapons')]);
      }
      return this.hit('enemy', area, amount);
    }

    hit(side, area, amount) {
      const s = this.s, tgt = s[side];
      const raw = amount;
      let blocked = 0;
      if (side === 'player' && tgt.block > 0) {
        blocked = Math.min(tgt.block, amount);
        tgt.block -= blocked;
        amount -= blocked;
        s.tally.blocked += blocked;
      }
      let before, after, stateBefore = null, stateAfter = null;
      if (area === 'hull') {
        before = tgt.hull;
        tgt.hull = Math.max(0, tgt.hull - amount);
        after = tgt.hull;
      } else {
        const a = tgt.areas[area];
        stateBefore = this.areaState(side, area);
        before = a.hp;
        a.hp = Math.max(0, a.hp - amount);
        after = a.hp;
        stateAfter = this.areaState(side, area);
      }
      const applied = before - after;
      if (side === 'enemy') s.tally.dealt += applied; else s.tally.taken += applied;
      this.emit('hit', { side, area, raw, blocked, applied, wasted: raw - blocked - applied, before, after, stateBefore, stateAfter });
      if (stateBefore !== stateAfter) this.areaChanged(side, area, stateBefore, stateAfter);
      return applied;
    }

    /* An area crossed into a new state. */
    areaChanged(side, area, from, to) {
      const s = this.s, tgt = s[side];
      const rank = { sound: 0, damaged: 1, disabled: 2 };
      const worse = rank[to] > rank[from];
      if (area === 'sail') {
        /* Turn timing follows the sail at once, so the timeline always tells the truth. */
        const shift = T.sailDelay[to] - T.sailDelay[from];
        /* The ship whose turn it is has its next turn set when this one ends. */
        if (s.acting !== side) tgt.nextAt += shift;
      }
      if (area === 'cargo' && worse && tgt.timber > 0) {
        const lost = Math.min(tgt.timber, Math.ceil(tgt.timber * T.cargoTimberLoss[to]));
        if (lost > 0) {
          tgt.timber -= lost;
          this.emit('timberLost', { side, amount: lost });
        }
      }
      this.emit('areaState', { side, area, from, to, worse });
    }

    repair(side, area, amount, opts) {
      opts = opts || {};
      const tgt = this.s[side];
      if (!opts.follow && side === 'player') {
        amount = Math.max(1, amount - T.crewRepairPenalty[this.areaState('player', 'crew')]);
      }
      let before, after, stateBefore = null, stateAfter = null;
      if (area === 'hull') {
        before = tgt.hull;
        tgt.hull = Math.min(tgt.hullMax, tgt.hull + amount);
        after = tgt.hull;
      } else {
        const a = tgt.areas[area];
        stateBefore = this.areaState(side, area);
        before = a.hp;
        a.hp = Math.min(a.max, a.hp + amount);
        after = a.hp;
        stateAfter = this.areaState(side, area);
      }
      this.emit('repair', { side, area, amount: after - before, before, after, stateBefore, stateAfter });
      if (stateBefore !== stateAfter) this.areaChanged(side, area, stateBefore, stateAfter);
      return after - before;
    }

    spendTimber(area) {
      const n = this.timberCost(area);
      this.s.player.timber -= n;
      this.lastTimber = n;
      this.emit('timber', { amount: -n });
    }

    refundTimber() {
      if (!this.lastTimber) return;
      this.s.player.timber += this.lastTimber;
      this.emit('timber', { amount: this.lastTimber });
      this.lastTimber = 0;
    }

    block(n) {
      this.s.player.block += n;
      this.emit('block', { amount: n, total: this.s.player.block });
    }

    /* A range change. `who` is the ship that makes it. */
    move(to, opts) {
      opts = opts || {};
      const who = opts.who || 'player';
      if (this.s.range === to) return false;
      if (!this.canMove(who)) {
        this.emit('moveFail', { who, to, why: this.whyNoMove(who) });
        return false;
      }
      this.s.range = to;
      this.emit('move', { who, to, harpoon: !!opts.harpoon });
      return true;
    }

    hold(who) {
      this.s.hold = { who };
      this.emit('hold', { who });
    }

    delayEnemy(n) {
      this.s.enemy.nextAt += n;
      this.emit('delay', { amount: n });
    }

    weaken(n) {
      this.s.enemy.shaken += n;
      this.emit('weaken', { amount: n });
    }

    gainEnergy(n) {
      this.s.player.energy += n;
      this.emit('energy', { amount: n });
    }

    draw(n) {
      const s = this.s;
      for (let i = 0; i < n; i++) {
        if (!s.draw.length) {
          if (!s.discard.length) return;
          const pile = s.discard;
          s.discard = [];
          for (let k = pile.length - 1; k > 0; k--) {
            const j = Math.floor(nextRandom(s, 'rngShuffle') * (k + 1));
            [pile[k], pile[j]] = [pile[j], pile[k]];
          }
          s.draw = pile;
          this.emit('reshuffle', { count: pile.length });
        }
        const c = s.draw.pop();
        s.hand.push(c);
        this.emit('draw', { uid: c.uid, id: c.id });
      }
    }

    /* A demand for surrender. Returns false when the ship cannot be asked yet. */
    demand() {
      if (!this.canSurrender()) return false;
      this.s.pending = { type: 'surrender' };
      this.emit('surrender', {});
      return true;
    }

    /* Stop and wait for the player to choose something. */
    ask(pending) {
      this.s.pending = pending;
      this.emit('pending', { pending });
    }

    /* Called after every effect: start a withdrawal, end the fight, refresh the enemy's action. */
    after() {
      const s = this.s;
      if (s.outcome) return;
      if (s.player.hull <= 0) return this.end({ kind: 'defeat' });
      if (s.enemy.hull <= 0) return this.end({ kind: 'sunk' });
      const disarmed = this.neutralised();
      if (disarmed && this.areaState('enemy', 'sail') === 'disabled') return this.end({ kind: 'stripped' });
      if (this.enemyDef.flees) {
        if (disarmed && s.enemy.withdrawIn == null) {
          s.enemy.withdrawIn = T.withdrawTurns;
          this.emit('withdrawStart', { turns: T.withdrawTurns });
        } else if (!disarmed && s.enemy.withdrawIn != null) {
          s.enemy.withdrawIn = null;
        }
      }
      s.enemy.intent = this.intent();
    }

    end(outcome) {
      const s = this.s;
      outcome.turn = s.turn;
      outcome.cargo = this.areaState('enemy', 'cargo');
      outcome.hullLeft = s.player.hull;
      s.outcome = outcome;
      s.phase = 'over';
      s.pending = null;
      s.enemy.intent = [];
      this.emit('end', { outcome });
    }

    /* ───────────────────────────── turns ───────────────────────────── */

    startPlayerTurn() {
      const s = this.s, p = s.player;
      s.acting = 'player';
      s.phase = 'player';
      s.turn++;
      const faded = p.block;
      p.block = 0;
      s.hold = null;
      p.energy = p.energyMax;
      p.abilityUsed = false;
      s.enemy.intent = this.intent();
      this.emit('turn', { n: s.turn, faded });
      this.draw(Math.max(0, p.handSize - s.hand.length));
      this.emit('ready', {});
    }

    endTurn() {
      const s = this.s;
      if (s.phase !== 'player' || s.pending || s.outcome) return this.flush();
      const dropped = s.hand.map((c) => c.uid);
      s.discard.push(...s.hand);
      s.hand = [];
      s.player.nextAt += this.interval('player');
      s.phase = 'enemy';
      s.acting = 'none';
      this.emit('endTurn', { dropped });
      let guard = 0;
      while (!s.outcome && s.enemy.nextAt < s.player.nextAt && guard++ < 12) this.enemyTurn();
      if (!s.outcome) this.startPlayerTurn();
      return this.flush();
    }

    enemyTurn() {
      const s = this.s, e = s.enemy;
      s.acting = 'enemy';
      s.tally.enemyTurns++;
      const twice = e.double;
      this.emit('enemyTurn', { twice });
      let a = this.finish(this.enemyDef.pick(this));
      this.applyEnemyAction(a);
      if (twice && !s.outcome) {
        a = this.finish(this.enemyDef.pick(this));
        this.applyEnemyAction(a);
      }
      if (twice) e.double = false;
      if (s.outcome) return;
      e.nextAt += this.interval('enemy');
      s.acting = 'none';
      e.intent = this.intent();
    }

    applyEnemyAction(a) {
      const s = this.s, e = s.enemy;
      this.emit('enemyAct', { action: a });
      if (a.kind === 'attack') {
        if (a.moveTo) this.move(a.moveTo, { who: 'enemy' });
        this.hit('player', a.area, a.amount);
        e.shaken = 0;
      } else if (a.kind === 'repair') {
        e.timber -= 1;
        this.repair('enemy', a.area, a.amount, { follow: true });
      } else if (a.kind === 'buff') {
        e.double = true;
        this.emit('oath', {});
      } else if (a.kind === 'withdraw') {
        e.withdrawIn = (e.withdrawIn == null ? T.withdrawTurns : e.withdrawIn) - 1;
        if (e.withdrawIn <= 0) return this.end({ kind: 'withdrew' });
        this.emit('withdrawTick', { turns: e.withdrawIn });
      }
      if (a.flag) e.flags[a.flag] = true;
      if (a.cycle) e.pos += 1 + (a.skip || 0);
      /* End the fight if this sank someone. The next action is worked out by the caller. */
      if (s.player.hull <= 0) this.end({ kind: 'defeat' });
    }

    /* ───────────────────────── what the player can do ───────────────────────── */

    resolve(def, target) {
      const s = this.s;
      def.fx.sure(this, def.v, target);
      this.after();
      if (s.outcome || s.pending || !def.fx.bonus) return;
      const r = this.roll(def);
      if (r.bonus) {
        def.fx.bonus(this, def.v, target, r);
        this.after();
      }
      if (r.greater && def.fx.greater && !s.outcome && !s.pending) {
        def.fx.greater(this, def.v, target, r);
        this.after();
      }
    }

    /* Settle the target for an action. Returns undefined when the choice is not allowed. */
    settle(def, target) {
      const spec = this.targetSpec(def);
      if (!spec) return null;
      if (spec.forced) return spec.forced;
      return spec.areas.includes(target) ? target : undefined;
    }

    playCard(uid, target) {
      const s = this.s;
      const i = s.hand.findIndex((c) => c.uid === uid);
      if (i < 0) return this.flush();
      const def = VV.CARDS[s.hand[i].id];
      if (!this.playable(def).ok) return this.flush();
      const t = this.settle(def, target);
      if (t === undefined) return this.flush();
      s.player.energy -= def.cost;
      const inst = s.hand.splice(i, 1)[0];
      s.discard.push(inst);
      s.tally.plays++;
      this.emit('play', { kind: 'card', id: def.id, uid, title: def.title, stat: def.stat, target: t });
      this.resolve(def, t);
      return this.flush();
    }

    useAbility(target) {
      const s = this.s;
      const def = VV.ABILITIES[this.captain.ability];
      if (!this.playable(def).ok) return this.flush();
      const t = this.settle(def, target);
      if (t === undefined) return this.flush();
      s.player.energy -= def.cost;
      s.player.abilityUsed = true;
      s.tally.abilities++;
      this.emit('play', { kind: 'ability', id: def.id, title: def.title, stat: def.stat, target: t });
      this.resolve(def, t);
      return this.flush();
    }

    useConsumable(id, target) {
      const s = this.s;
      const slot = s.consumables.find((c) => c.id === id && !c.used);
      if (!slot) return this.flush();
      const def = VV.CONSUMABLES[id];
      if (!this.playable(def).ok) return this.flush();
      const t = this.settle(def, target);
      if (t === undefined) return this.flush();
      s.player.energy -= def.cost;
      slot.used = true;
      this.emit('play', { kind: 'consumable', id: def.id, title: def.title, target: t });
      this.resolve(def, t);
      return this.flush();
    }

    /* Answer a question the rules stopped to ask. */
    choose(choice) {
      const s = this.s, p = s.pending;
      if (!p) return this.flush();
      if (p.type === 'area') {
        if (!ALL.includes(choice) || (p.exclude || []).includes(choice)) return this.flush();
        s.pending = null;
        this.emit('chosen', { area: choice });
        this.hit('enemy', choice, p.amount);
        this.after();
      } else if (p.type === 'surrender') {
        s.pending = null;
        this.end({ kind: 'surrender', spared: choice === 'spare' });
      }
      return this.flush();
    }
  }

  VV.Game = Game;
})(typeof window !== 'undefined' ? window : globalThis);
