/* Viking Voyage — the test fight: the screen.
 *
 * The rules live in engine.js. This file draws a fight and replays what the
 * rules report, one event at a time. The stage is a fixed 1600×900 canvas,
 * scaled to fit the window.
 */
(function () {
  const VV = window.VV, T = VV.T, A = VV.Art;
  const AREA = VV.AREA_NAME, ALL = VV.ALL_AREAS;

  const $ = (q, r) => (r || document).querySelector(q);
  const $$ = (q, r) => Array.from((r || document).querySelectorAll(q));
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('vv-play-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('vv-play-' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  const ui = {
    game: null, view: null, sel: null, busy: false, hover: null,
    speed: store.get('speed', 'normal'),
    pick: Object.assign({ captain: 'thorgrim', enemy: 'raider', rig: 'steady' }, store.get('pick', {})),
    seed: 0, log: [], t0: 0, t1: 0, seenHelp: store.get('help', false)
  };
  const PACE = { normal: 1, fast: 0.45, instant: 0 };
  const wait = (ms) => (PACE[ui.speed] ? sleep(ms * PACE[ui.speed]) : Promise.resolve());

  /* where things sit on the 1600×900 stage */
  const POSE = { close: { cx: 740, water: 372, w: 540 }, far: { cx: 860, water: 232, w: 270 } };
  const ANCHOR = { sail: [300, 150], weapons: [150, 286], crew: [436, 262], cargo: [372, 276], hull: [300, 322] };
  const MARK = {
    enemy: {
      close: { sail: [1000, 162], crew: [1010, 232], cargo: [1000, 302], weapons: [486, 262], hull: [540, 404] },
      far: { sail: [1040, 118], crew: [1052, 184], cargo: [1040, 250], weapons: [676, 156], hull: [690, 262] }
    },
    player: { weapons: [800, 456], sail: [800, 510], crew: [646, 522], cargo: [954, 522], hull: [800, 564] }
  };
  const STATE_WORD = { sound: 'Sound', damaged: 'Damaged', disabled: 'Disabled' };

  let stage;

  /* ═══════════════════════════ BOOT ═══════════════════════════ */

  function boot() {
    stage = $('#stage');
    const fit = () => {
      const k = Math.min(innerWidth / 1600, innerHeight / 900);
      stage.style.transform = `translate(-50%,-50%) scale(${k})`;
    };
    addEventListener('resize', fit);
    fit();
    document.body.dataset.speed = ui.speed;
    addEventListener('keydown', onKey);
    addEventListener('contextmenu', (e) => { if (ui.sel) { e.preventDefault(); select(null); } });
    showSetup();
  }

  /* ═══════════════════════════ SETUP ═══════════════════════════ */

  const statCells = (c) => VV.STATS.map((k) =>
    `<span class="st ${k === c.best ? 'is-best' : k === c.worst ? 'is-worst' : ''}" style="--c:var(--stat-${k.toLowerCase()})"><b>${c.stats[k]}</b><i>${k}</i></span>`).join('');

  function showSetup() {
    ui.game = null;
    const caps = Object.values(VV.CAPTAINS).map((c) => {
      const ab = VV.ABILITIES[c.ability];
      return `<button class="cap" data-captain="${c.id}" type="button">
        <div class="cap-art">${A.emblem(c.id)}<div class="cap-who"><b>${c.name}</b><i>${c.byname}</i></div></div>
        <div class="cap-role">${c.role} <span>${c.wins}</span></div>
        <div class="cap-stats">${statCells(c)}</div>
        <p class="cap-plays">${c.plays}</p>
        <div class="cap-ab"><div class="cap-abh"><span class="vvc-cost">${ab.cost}</span><b>${ab.title}</b><em>once a turn</em></div>
          <p>${VV.fill(ab.sure, ab.v)}</p><p class="cap-roll"><span>${VV.STAT_NAME[ab.stat]} roll</span>${VV.fill(ab.bonus, ab.v)}</p></div>
        <div class="cap-pas"><b>${c.passive.name}</b> ${c.passive.text}${c.passive.idle ? ` <i>${c.passive.idle}</i>` : ''}</div>
      </button>`;
    }).join('');
    const foes = Object.values(VV.ENEMIES).map((e) =>
      `<button class="foe" data-enemy="${e.id}" type="button">
        <div class="foe-art">${A.ship(e.look.sail)}</div>
        <div class="foe-txt"><div class="foe-name">${e.name}</div><div class="foe-cls">${e.cls} · ${e.ship}</div>
          <div class="foe-facts"><span>Starts at ${cap(e.startRange)}</span><span>${e.flees ? 'Leaves when disarmed' : 'Never leaves'}</span><span class="${e.threat === 'Hard' ? 'hard' : ''}">${e.threat} fight</span></div>
          <p>${e.blurb}</p></div>
      </button>`).join('');
    const rigs = Object.entries(T.rigs).map(([id, r]) =>
      `<button class="rig" data-rig="${id}" type="button"><b>${r.name}</b><span>${r.hand} cards · ${r.energy} energy</span><i>a turn every ${r.interval}</i></button>`).join('');

    stage.innerHTML = '';
    const s = h(`<section id="setup">
      <header><h1>Viking Voyage</h1><p>The test fight. One battle from a voyage, and nothing else of the game.</p>
        <div class="setup-tools"><button type="button" data-open="help">How a fight works</button><button type="button" data-open="notes">What this build assumes</button></div></header>
      <div class="setup-cols">
        <div class="setup-caps"><h2>Your captain</h2><div class="caps">${caps}</div></div>
        <div class="setup-side"><h2>Their ship</h2><div class="foes">${foes}</div>
          <h2>Your rig <small>Speed buys timing, never resources</small></h2><div class="rigs">${rigs}</div>
          <button id="go" type="button">Fight</button></div>
      </div></section>`);
    stage.appendChild(s);
    const mark = () => {
      $$('.cap', s).forEach((b) => b.classList.toggle('on', b.dataset.captain === ui.pick.captain));
      $$('.foe', s).forEach((b) => b.classList.toggle('on', b.dataset.enemy === ui.pick.enemy));
      $$('.rig', s).forEach((b) => b.classList.toggle('on', b.dataset.rig === ui.pick.rig));
      store.set('pick', ui.pick);
    };
    s.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.captain) ui.pick.captain = b.dataset.captain;
      else if (b.dataset.enemy) ui.pick.enemy = b.dataset.enemy;
      else if (b.dataset.rig) ui.pick.rig = b.dataset.rig;
      else if (b.dataset.open) return openModal(b.dataset.open);
      else if (b.id === 'go') return startFight(newSeed());
      mark();
    });
    mark();
  }

  const newSeed = () => (Math.floor(Math.random() * 0x7fffffff) + 1) >>> 0;

  /* ═══════════════════════════ CARDS ═══════════════════════════ */

  function bandsHTML(def) {
    return ['far', 'close'].map((b) => {
      const cls = ['vvc-band'];
      if (def.bands[b]) cls.push('on');
      if (def.best === b) cls.push('best');
      if (def.shift === b) cls.push('shift');
      return `<div class="${cls.join(' ')}" data-band="${b}">${b}</div>`;
    }).join('');
  }

  function cardHTML(def, face) {
    const hand = face === 'hand';
    const long = def.title.length > (hand ? 15 : 17);
    const v = def.v;
    return `<article class="vvc vvc--${face}" style="--plate:var(--stat-${def.stat.toLowerCase()})">
      ${hand ? '<span class="vvc-bar"></span>' : '<span class="vvc-rivet tl"></span><span class="vvc-rivet tr"></span><span class="vvc-rivet bl"></span><span class="vvc-rivet br"></span>'}
      <div class="vvc-in">
        <div class="vvc-head"><div class="vvc-cost">${def.cost}</div>
          <div class="vvc-titles"><div class="vvc-title${long ? ' long' : ''}">${def.title}</div>${hand ? '' : `<div class="vvc-sub">${def.family}</div>`}</div>
          <div class="vvc-stat"><span>${def.stat}</span></div></div>
        <div class="vvc-art">${A.vignette(def.id)}</div>
        <div class="vvc-range">${bandsHTML(def)}</div>
        <div class="vvc-rules">
          <div class="vvc-sure"><div class="vvc-lbl">Sure</div><p>${VV.fill(def.sure, v)}</p></div>
          <div class="vvc-split"><i></i><span class="vvc-d20">d20</span><i></i></div>
          <div class="vvc-roll">${hand
            ? `<p><span class="vvc-tgt"></span>${VV.fill(def.bonus, v)}</p>`
            : `<div class="vvc-lbl"><span class="vvc-tgt"></span></div><p>${VV.fill(def.bonus, v)}</p><p class="vvc-grt">${VV.fill(def.greater, v)}</p>`}</div>
          <div class="vvc-odds"><div class="vvc-meter"><i class="m-miss"></i><i class="m-bon"></i><i class="m-grt"></i></div><div class="vvc-okeys"></div></div>
        </div>
        <div class="vvc-foot"><div class="vvc-type">Tactic · ${VV.STAT_NAME[def.stat]}</div><div class="vvc-flav">${def.flavour}</div></div>
      </div></article>`;
  }

  /* the parts of a card that follow the fight: the roll it needs and its odds */
  function paintOdds(el, def, g, face) {
    const o = g.odds(def);
    $('.vvc-tgt', el).textContent = `${def.stat} ${o.need}+`;
    $('.m-miss', el).style.width = o.miss + '%';
    $('.m-bon', el).style.width = o.bonus + '%';
    $('.m-grt', el).style.width = o.greater + '%';
    $('.vvc-okeys', el).innerHTML = face === 'hand'
      ? `<span><b>${o.bonus}%</b> bonus</span><span><b>${o.greater}%</b> greater</span>`
      : `<span>${o.miss}% none</span><span><b>${o.bonus}% bonus</b></span><span><b>${o.greater}% greater</b></span>`;
    $$('.vvc-band', el).forEach((b) => b.classList.toggle('here', b.dataset.band === g.s.range));
  }

  /* ═══════════════════════════ THE FIGHT SCREEN ═══════════════════════════ */

  function startFight(seed) {
    ui.seed = seed;
    ui.log = [];
    ui.sel = null;
    ui.t0 = 0;
    ui.t1 = 0;
    ui.game = VV.Game.start({ captain: ui.pick.captain, enemy: ui.pick.enemy, rig: ui.pick.rig, seed });
    ui.view = ui.game;
    buildFight();
    const first = !ui.seenHelp;
    play(ui.game.flush()).then(() => {
      if (first) { ui.seenHelp = true; store.set('help', true); openModal('help'); }
    });
  }

  function buildFight() {
    const g = ui.game, c = g.captain, e = g.enemyDef, ab = VV.ABILITIES[c.ability];
    stage.innerHTML = '';
    const f = h(`<section id="fight" class="rig-${g.s.rig}">
      <div id="scene">
        <div id="sea">${A.sea()}</div>
        <div class="rung rung--far" data-range="far"><span>Far</span></div>
        <div class="rung rung--close" data-range="close"><span>Close</span></div>
        <svg id="lines" viewBox="0 0 1600 590"></svg>
        <div id="foeShip">${A.ship(e.look.sail)}</div>
        <div id="myDeck">${A.deck()}</div>
        <div id="marks"></div>
        <div id="fx"></div>
        <div id="foe" class="pnl"></div>
        <div id="me" class="pnl"></div>
        <div id="dice"></div>
        <div id="banner"></div>
        <div id="caption"></div>
        <div id="prompt"></div>
      </div>
      <div id="top">
        <div class="brand">Viking Voyage <small>test fight</small></div>
        <div id="timeline"></div>
        <div class="tools">
          <button type="button" data-tool="speed" title="How fast a turn plays back"></button>
          <button type="button" data-tool="log">Log</button>
          <button type="button" data-tool="deck">Deck</button>
          <button type="button" data-tool="help">Help</button>
          <button type="button" data-tool="notes">Assumptions</button>
          <button type="button" data-tool="again" title="The same shuffle and the same dice">Restart</button>
          <button type="button" data-tool="leave">Leave</button>
        </div>
      </div>
      <div id="tray">
        <div id="leader" class="vvl vvl--rail" tabindex="0">
          <div class="vvl-img">${A.emblem(c.id)}</div>
          <div class="vvl-who"><div class="a">${c.name}</div><div class="b">${c.byname}</div></div>
          <div class="vvl-ab"><div class="vvl-abhead"><span class="vvc-cost">${ab.cost}</span><span class="vvl-abname">${ab.title}</span><span class="vvl-once">1&times;/turn</span></div>
            <p class="vvl-abtx">${VV.fill(ab.short, ab.v)}</p><span class="vvl-stamp">Spent &middot; returns next turn</span></div>
        </div>
        <div id="kit"></div>
        <div id="piles">
          <button type="button" class="pile" data-tool="deck"><span class="pile-back"></span><b id="nDraw">0</b><i>Deck</i></button>
          <button type="button" class="pile pile--discard" data-tool="deck"><span class="pile-back"></span><b id="nDiscard">0</b><i>Discard</i></button>
        </div>
        <div id="hand"></div>
        <div id="side">
          <div id="energy"></div>
          <button id="end" type="button">End turn<small>E</small></button>
        </div>
      </div>
      <div id="tip"></div>
    </section>`);
    stage.appendChild(f);

    /* markers: five for each ship, drawn at one size whatever the range */
    const marks = $('#marks');
    ['enemy', 'player'].forEach((side) => ALL.forEach((area) => {
      marks.appendChild(h(`<button type="button" class="mk mk--${side}" data-side="${side}" data-area="${area}">
        <span class="mk-ic">${A.GLYPH[area]}</span>
        <span class="mk-mid"><span class="mk-name">${AREA[area]}</span><span class="mk-bar"><i></i></span></span>
        <span class="mk-num"></span><span class="mk-st"></span><span class="mk-pv"></span></button>`));
    }));
    ALL.forEach((area) => { const [x, y] = MARK.player[area]; const m = mk('player', area); m.style.left = x + 'px'; m.style.top = y + 'px'; });

    /* consumables */
    const kit = $('#kit');
    g.s.consumables.forEach((k) => {
      const d = VV.CONSUMABLES[k.id];
      kit.appendChild(h(`<button type="button" class="vvk" data-kit="${k.id}">
        <span class="vvc-rivet tl"></span><span class="vvc-rivet tr"></span><span class="vvk-slash"></span>
        <span class="vvk-glyph">${A.KIT[d.glyph]}</span><span class="vvk-name">${d.title}</span>
        <span class="vvk-foot"><span class="vvk-cost">${d.cost}</span><span class="vvk-once">One<br>use</span></span></button>`));
    });

    f.addEventListener('click', onClick);
    f.addEventListener('mouseover', onHover);
    f.addEventListener('mouseout', onHoverOut);
    render(g);
    paintSpeed();
  }

  const mk = (side, area) => $(`.mk[data-side="${side}"][data-area="${area}"]`);

  /* ═══════════════════════════ RENDER ═══════════════════════════
     Paint the whole screen from one view of the fight. Called for every
     event, so it only ever sets values: it never rebuilds what is there. */

  function render(g) {
    ui.view = g;
    const s = g.s, f = $('#fight');
    if (!f) return;
    f.dataset.range = s.range;
    f.classList.toggle('my-turn', s.phase === 'player' && !s.pending && !s.outcome);

    renderShip(g);
    renderMarks(g);
    renderFoe(g);
    renderMe(g);
    renderTimeline(g);
    renderHand(g);
    renderTray(g);
    $$('.rung').forEach((r) => r.classList.toggle('on', r.dataset.range === s.range));
    renderPrompt(g);
  }

  function shipBox(g) {
    const p = POSE[g.s.range], w = p.w * g.enemyDef.look.scale;
    return { left: p.cx - w / 2, top: p.water - w * 0.55, w, k: w / 600 };
  }

  function renderShip(g) {
    const el = $('#foeShip'), b = shipBox(g), e = g.s.enemy;
    el.style.left = b.left + 'px';
    el.style.top = b.top + 'px';
    el.style.width = b.w + 'px';
    VV.AREAS.forEach((a) => (el.dataset[a] = g.areaState('enemy', a)));
    const left = e.hull / e.hullMax;
    el.dataset.hull = left <= 0 ? 'gone' : left <= 0.25 ? 'low' : left <= 0.6 ? 'hurt' : 'sound';
    el.style.setProperty('--sink', Math.round((1 - left) * 16) + 'px');
    el.style.setProperty('--list', ((1 - left) * 3.5).toFixed(2) + 'deg');
  }

  function renderMarks(g) {
    const s = g.s, b = shipBox(g);
    let lines = '';
    ['enemy', 'player'].forEach((side) => ALL.forEach((area) => {
      const m = mk(side, area), t = s[side];
      const hp = area === 'hull' ? t.hull : t.areas[area].hp;
      const max = area === 'hull' ? t.hullMax : t.areas[area].max;
      const st = area === 'hull' ? (hp / max <= 0.25 ? 'damaged' : 'sound') : g.areaState(side, area);
      m.dataset.state = st;
      $('.mk-bar i', m).style.width = (hp / max) * 100 + '%';
      $('.mk-num', m).textContent = hp;
      $('.mk-st', m).textContent = area === 'hull' ? (st === 'damaged' ? 'Nearly gone' : '') : st === 'sound' ? '' : STATE_WORD[st];
      if (side === 'enemy') {
        const [x, y] = MARK.enemy[s.range][area];
        m.style.left = x + 'px';
        m.style.top = y + 'px';
        const ax = b.left + ANCHOR[area][0] * b.k, ay = b.top + ANCHOR[area][1] * b.k;
        lines += `<line x1="${x}" y1="${y}" x2="${ax}" y2="${ay}"/><circle cx="${ax}" cy="${ay}" r="3.5"/>`;
      }
    }));
    $('#lines').innerHTML = lines;
  }

  function intentRow(g, a) {
    const s = g.s;
    let main = '', sub = '';
    if (a.kind === 'attack') {
      const stop = Math.min(s.player.block, a.amount);
      main = `<b>${a.amount}</b> to your <b>${AREA[a.area]}</b>`;
      if (a.moveTo) sub = a.moveTo === 'close' ? 'and closes in' : 'and pulls away to Far';
      if (stop > 0) sub += `${sub ? ' · ' : ''}your block stops ${stop === a.amount ? 'all of it' : stop}`;
      if (a.weakened) sub += `${sub ? ' · ' : ''}weakened by ${a.weakened}`;
    } else if (a.kind === 'repair') {
      main = `Repairs their <b>${AREA[a.area]}</b> by <b>${a.amount}</b>`;
      sub = 'uses 1 of their timber';
    } else if (a.kind === 'buff') {
      main = 'Acts <b>twice</b> on their next turn';
    } else if (a.kind === 'withdraw') {
      main = a.turns <= 1 ? 'They <b>get away</b> on this turn' : `Gone in <b>${a.turns}</b> of their turns`;
      sub = 'wreck their Sail to trap them';
    } else {
      main = 'Does nothing';
      sub = 'no weapons, and no timber to mend them';
    }
    return `<div class="act act--${a.kind}"><span class="act-ic">${A.GLYPH[a.kind] || ''}</span>
      <div><div class="act-n">${a.name}</div><div class="act-m">${main}</div>${sub ? `<div class="act-s">${sub}</div>` : ''}</div></div>`;
  }

  function renderFoe(g) {
    const s = g.s, e = s.enemy, d = g.enemyDef;
    const tags = [];
    if (!s.outcome) {
      if (g.canSurrender()) tags.push(['good', 'Can be asked to surrender']);
      if (e.double) tags.push(['bad', 'Acts twice this turn']);
      if (e.shaken) tags.push(['good', `Next attack does ${e.shaken} less`]);
      if (s.hold && s.hold.who !== 'player') tags.push(['', s.hold.who === 'both' ? 'Range is held' : 'Cannot change range']);
      if (g.areaState('enemy', 'sail') === 'disabled') tags.push(['good', 'Sail wrecked: cannot change range or leave']);
      else if (g.areaState('enemy', 'sail') === 'damaged') tags.push(['good', 'Sail damaged: their turns come later']);
      if (g.areaState('enemy', 'weapons') === 'damaged') tags.push(['good', 'Weapons damaged: weaker attacks']);
      if (g.areaState('enemy', 'crew') !== 'sound') tags.push(['good', 'Crew hurt: weaker repairs']);
    }
    const html = `<div class="pnl-h"><b>${d.name}</b><span>${d.cls} · ${d.flees ? 'leave when disarmed' : 'never leave'}</span></div>
      <div class="hull"><label>Hull</label><div class="bar"><i style="width:${(e.hull / e.hullMax) * 100}%"></i><em style="left:${T.surrenderHull * 100}%" title="At or below this they can be asked to surrender"></em></div><b>${e.hull}<small>/${e.hullMax}</small></b></div>
      <div class="facts"><span title="Timber: each repair uses one">${A.GLYPH.timber}<b>${e.timber}</b> timber</span><span>a turn every <b>${g.interval('enemy')}</b></span></div>
      <div class="intent"><div class="intent-h">${e.intent.length > 1 ? 'Their next turn: two actions' : 'Their next action'}</div>${e.intent.map((a) => intentRow(g, a)).join('') || '<div class="act"><div><div class="act-m">The fight is over</div></div></div>'}</div>
      <div class="tags">${tags.map(([c, t]) => `<span class="tag ${c}">${t}</span>`).join('')}</div>`;
    const el = $('#foe');
    const key = e.intent.map((a) => a.key + (a.amount || '') + (a.turns || '') + (a.moveTo || '')).join('|');
    if (el.dataset.key && el.dataset.key !== key) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
    el.dataset.key = key;
    el.innerHTML = html;
  }

  function renderMe(g) {
    const s = g.s, p = s.player, c = g.captain, rig = T.rigs[s.rig];
    const tags = [];
    const sail = g.areaState('player', 'sail'), weapons = g.areaState('player', 'weapons'), crew = g.areaState('player', 'crew');
    if (sail === 'disabled') tags.push(['bad', 'Sail wrecked: you cannot change range']);
    else if (sail === 'damaged') tags.push(['bad', 'Sail damaged: your turns come later']);
    if (weapons !== 'sound') tags.push(['bad', `Weapons ${weapons}: attacks do ${T.weaponsPenalty[weapons]} less`]);
    if (crew !== 'sound') tags.push(['bad', `Crew ${crew}: repairs do ${T.crewRepairPenalty[crew]} less`]);
    if (s.hold && s.hold.who === 'both') tags.push(['', 'Range is held']);
    $('#me').innerHTML = `<div class="pnl-h"><b>Your longship</b><span>${c.name} ${c.byname} · ${rig.name} rig</span></div>
      <div class="hull"><label>Hull</label><div class="bar"><i style="width:${(p.hull / p.hullMax) * 100}%"></i></div><b>${p.hull}<small>/${p.hullMax}</small></b></div>
      <div class="facts"><span class="blk ${p.block ? 'on' : ''}" title="Block stops damage until your next turn">${A.GLYPH.block}<b>${p.block}</b> block</span>
        <span title="Timber: a repair card uses ${g.timberCost('hull')}">${A.GLYPH.timber}<b>${p.timber}</b> timber</span><span>a turn every <b>${g.interval('player')}</b></span></div>
      <div class="tags">${tags.map(([cl, t]) => `<span class="tag ${cl}">${t}</span>`).join('')}</div>`;
  }

  function renderTimeline(g) {
    const s = g.s, tl = g.timeline(8);
    $('#timeline').innerHTML = tl.map((t, i) =>
      `<div class="tl tl--${t.who} ${t.now ? 'now' : ''}">${A.seal(t.who === 'player' ? 'captain' : 'enemy', s.captain)}<span>${t.now ? 'Now' : t.who === 'player' ? 'You' : 'Them'}</span></div>`
      + (i < tl.length - 1 ? '<i class="tl-sep"></i>' : '')).join('');
  }

  function renderHand(g) {
    const s = g.s, hand = $('#hand');
    const want = s.hand.map((c) => c.uid);
    $$('.hc', hand).forEach((el) => { if (!want.includes(el.dataset.uid) && !el.classList.contains('out')) el.remove(); });
    s.hand.forEach((c, i) => {
      let el = $(`.hc[data-uid="${c.uid}"]`, hand);
      const def = VV.CARDS[c.id];
      if (!el) {
        el = h(`<div class="hc in" data-uid="${c.uid}" data-id="${c.id}">${cardHTML(def, 'hand')}<span class="hc-why"></span><span class="hc-key">${i + 1}</span></div>`);
        hand.appendChild(el);
        setTimeout(() => el.classList.remove('in'), 30);
      }
      $('.hc-key', el).textContent = i + 1;
      paintOdds(el, def, g, 'hand');
      const ok = g.playable(def);
      el.classList.toggle('no', !ok.ok);
      el.dataset.why = ok.ok ? '' : ok.why;
      $('.hc-why', el).textContent = ok.ok || ok.why === 'wait' ? '' : ok.text;
      el.classList.toggle('sel', !!ui.sel && ui.sel.uid === c.uid);
    });
    hand.dataset.n = s.hand.length;
  }

  function renderTray(g) {
    const s = g.s, p = s.player, ab = VV.ABILITIES[g.captain.ability];
    let coins = '';
    for (let i = 0; i < Math.max(p.energyMax, p.energy); i++) coins += `<i class="${i < p.energy ? 'on' : ''}"></i>`;
    $('#energy').innerHTML = `<div class="coins">${coins}</div><div class="en-n"><b>${p.energy}</b>/${p.energyMax} energy</div>`;
    $('#nDraw').textContent = s.draw.length;
    $('#nDiscard').textContent = s.discard.length;
    const leader = $('#leader'), okA = g.playable(ab);
    leader.classList.toggle('is-spent', p.abilityUsed);
    leader.classList.toggle('no', !okA.ok && !p.abilityUsed);
    leader.classList.toggle('sel', !!ui.sel && ui.sel.kind === 'ability');
    s.consumables.forEach((k) => {
      const el = $(`.vvk[data-kit="${k.id}"]`), ok = g.playable(VV.CONSUMABLES[k.id]);
      el.classList.toggle('is-spent', k.used);
      el.classList.toggle('no', !k.used && !ok.ok);
      $('.vvk-once', el).innerHTML = k.used ? 'Spent' : 'One<br>use';
    });
    const canAct = s.phase === 'player' && !s.pending && !s.outcome && !ui.busy;
    const anything = canAct && (s.hand.some((c) => g.playable(VV.CARDS[c.id]).ok) || okA.ok);
    const end = $('#end');
    end.disabled = !canAct;
    end.classList.toggle('ready', canAct && !anything);
  }

  function renderPrompt(g) {
    const s = g.s, el = $('#prompt');
    let text = '';
    if (s.pending && s.pending.type === 'area') text = `<b>${s.pending.title}</b> ${s.pending.text}`;
    else if (ui.sel) {
      const spec = g.targetSpec(ui.sel.def);
      text = `<b>${ui.sel.def.title}</b> Choose ${spec && spec.side === 'player' ? 'one of your areas' : 'an area on their ship'}. <i>Esc cancels</i>`;
    }
    el.innerHTML = text;
    el.classList.toggle('on', !!text);
    /* which markers can be chosen */
    let can = null;
    if (s.pending && s.pending.type === 'area') can = { side: 'enemy', areas: ALL.filter((a) => !(s.pending.exclude || []).includes(a)) };
    else if (ui.sel) can = g.targetSpec(ui.sel.def);
    $$('.mk').forEach((m) => m.classList.toggle('can', !!can && !ui.busy && can.side === m.dataset.side && can.areas.includes(m.dataset.area)));
    $('#fight').classList.toggle('aiming', !!can && !ui.busy);
  }

  /* ═══════════════════════════ PREVIEW ═══════════════════════════
     Hovering an action shows what its sure part will do, and its exact odds. */

  function clearPreview() {
    $$('.mk').forEach((m) => { m.classList.remove('pv'); $('.mk-pv', m).textContent = ''; });
    const tip = $('#tip');
    if (tip) tip.classList.remove('on');
    $$('.rung').forEach((r) => r.classList.remove('to'));
  }

  function showPreview(def, target, anchor) {
    clearPreview();
    const g = ui.game;
    if (!g || ui.busy || g.over) return;
    const spec = g.targetSpec(def);
    const needs = spec && !spec.forced;
    const ok = g.playable(def);
    const pv = ok.ok && (!needs || target) ? g.preview(def, target) : null;
    const lines = [];
    if (pv) {
      const stamp = (side, deltas) => Object.entries(deltas).forEach(([area, d]) => {
        const m = mk(side, area);
        m.classList.add('pv');
        $('.mk-pv', m).textContent = (d > 0 ? '+' : '') + d;
      });
      stamp('enemy', pv.enemy);
      stamp('player', pv.player);
      if (pv.range) $(`.rung--${pv.range}`).classList.add('to');
      Object.entries(pv.enemy).forEach(([a, d]) => lines.push(`Their ${AREA[a]} ${d}`));
      Object.entries(pv.player).forEach(([a, d]) => lines.push(`Your ${AREA[a]} +${d}`));
      if (pv.block) lines.push(`Block +${pv.block}`);
      if (pv.range) lines.push(`Range becomes ${cap(pv.range)}`);
      if (pv.moveBlocked) lines.push(g.whyNoMove('player') === 'sail' ? 'Your Sail is wrecked: the range will not change' : 'The range is held and will not change');
      if (pv.timber) lines.push(`Uses ${-pv.timber} timber`);
      if (pv.outcome) lines.push(`<em>${pv.outcome.kind === 'sunk' ? 'This sinks them' : 'This leaves them dead in the water'}</em>`);
      else {
        const now = g.s.enemy.intent.map((a) => a.key + (a.amount || '')).join('|');
        const then = pv.intent.map((a) => a.key + (a.amount || '')).join('|');
        if (now !== then && pv.intent[0]) {
          const a = pv.intent[0];
          lines.push(`<em>Their answer becomes ${a.name}${a.kind === 'attack' ? `: ${a.amount} to your ${AREA[a.area]}` : ''}</em>`);
        }
      }
    }
    const v = def.v;
    let roll = '';
    if (def.fx.bonus) {
      const o = g.odds(def);
      roll = `<div class="tip-roll">d20 + ${VV.STAT_NAME[def.stat]} ${o.stat}${o.mod ? ` + ${o.mod} at ${cap(g.s.range)}` : ''} against ${T.dice.target}: needs <b>${o.need}+</b></div>
        <div class="tip-odds"><span>${o.miss}% nothing</span><span class="b">${o.bonus}% bonus</span><span class="g">${o.greater}% greater</span></div>
        <div class="tip-fx"><i>Bonus</i>${VV.fill(def.bonus, v)}</div>${def.greater ? `<div class="tip-fx"><i>Greater</i>${VV.fill(def.greater, v)}</div>` : ''}`;
    }
    const tip = $('#tip');
    tip.innerHTML = `<div class="tip-h"><b>${def.title}</b><span>${def.cost} energy</span></div>
      <div class="tip-sure">${VV.fill(def.sure, v)}</div>
      ${lines.length ? `<div class="tip-now">${lines.map((l) => `<span>${l}</span>`).join('')}</div>` : ''}
      ${needs && !target && ok.ok ? `<div class="tip-note">Click, then choose an area.</div>` : ''}
      ${roll}${ok.ok || ok.why === 'wait' ? '' : `<div class="tip-no">${ok.text}</div>`}`;
    /* place it above a card, or beside the leader and the consumables */
    const sr = stage.getBoundingClientRect(), k = sr.width / 1600, r = anchor.getBoundingClientRect();
    const cx = (r.left + r.width / 2 - sr.left) / k, top = (r.top - sr.top) / k;
    tip.classList.add('on');
    const w = 300, hgt = tip.offsetHeight;
    tip.style.left = Math.max(12, Math.min(1600 - w - 12, cx - w / 2)) + 'px';
    tip.style.top = Math.max(64, top - hgt - 14) + 'px';
  }

  function defOf(el) {
    if (!el) return null;
    if (el.classList.contains('hc')) return VV.CARDS[el.dataset.id];
    if (el.id === 'leader') return VV.ABILITIES[ui.game.captain.ability];
    if (el.dataset.kit) return VV.CONSUMABLES[el.dataset.kit];
    return null;
  }

  function onHover(e) {
    if (!ui.game) return;
    const m = e.target.closest('.mk');
    if (m && m.classList.contains('can') && ui.sel) return showPreview(ui.sel.def, m.dataset.area, ui.sel.el);
    const src = e.target.closest('.hc, #leader, .vvk');
    if (src && src !== ui.hover) {
      ui.hover = src;
      showPreview(defOf(src), null, src);
    }
  }

  function onHoverOut(e) {
    const src = e.target.closest('.hc, #leader, .vvk, .mk');
    if (!src || src.contains(e.relatedTarget)) return;
    ui.hover = null;
    if (ui.sel) showPreview(ui.sel.def, null, ui.sel.el); else clearPreview();
  }

  /* ═══════════════════════════ INPUT ═══════════════════════════ */

  function select(sel) {
    ui.sel = sel;
    if (ui.game) { render(ui.game); if (sel) showPreview(sel.def, null, sel.el); else clearPreview(); }
  }

  function nudge(el) {
    el.classList.remove('nope');
    void el.offsetWidth;
    el.classList.add('nope');
  }

  /* Start an action, or ask for a target first. */
  function begin(kind, def, el, key) {
    const g = ui.game;
    if (ui.busy || g.over) return;
    if (g.s.pending) return nudge($('#prompt'));
    if (ui.sel && ui.sel.el === el) return select(null);
    if (!g.playable(def).ok) return nudge(el);
    const spec = g.targetSpec(def);
    if (spec && !spec.forced) return select({ kind, def, el, uid: key });
    commit(kind, key, null);
  }

  function commit(kind, key, target) {
    const g = ui.game;
    if (!ui.t0) ui.t0 = performance.now();
    ui.sel = null;
    clearPreview();
    const events = kind === 'card' ? g.playCard(key, target) : kind === 'ability' ? g.useAbility(target) : g.useConsumable(key, target);
    play(events);
  }

  function endTurn() {
    const g = ui.game;
    if (!g || ui.busy || g.over || g.s.pending || g.s.phase !== 'player') return;
    if (!ui.t0) ui.t0 = performance.now();
    ui.sel = null;
    clearPreview();
    play(g.endTurn());
  }

  function onClick(e) {
    const g = ui.game;
    const tool = e.target.closest('[data-tool]');
    if (tool) return onTool(tool.dataset.tool);
    if (!g || ui.busy) return;
    const m = e.target.closest('.mk');
    if (m) {
      if (!m.classList.contains('can')) return;
      if (g.s.pending && g.s.pending.type === 'area') { clearPreview(); return play(g.choose(m.dataset.area)); }
      if (ui.sel) return commit(ui.sel.kind, ui.sel.uid, m.dataset.area);
      return;
    }
    const card = e.target.closest('.hc');
    if (card) return begin('card', VV.CARDS[card.dataset.id], card, card.dataset.uid);
    const leader = e.target.closest('#leader');
    if (leader) return begin('ability', VV.ABILITIES[g.captain.ability], leader, null);
    const kit = e.target.closest('.vvk');
    if (kit) return begin('consumable', VV.CONSUMABLES[kit.dataset.kit], kit, kit.dataset.kit);
    if (e.target.closest('#end')) return endTurn();
    if (ui.sel && !e.target.closest('#tip')) select(null);
  }

  function onKey(e) {
    if ($('#modal')) { if (e.key === 'Escape') closeModal(); return; }
    if (!ui.game || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') return select(null);
    if (e.key === 'e' || e.key === 'E' || e.key === 'Enter') return endTurn();
    if (e.key === 'a' || e.key === 'A') return $('#leader') && $('#leader').click();
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 9) { const el = $$('#hand .hc')[n - 1]; if (el) el.click(); }
  }

  function paintSpeed() {
    const b = $('[data-tool="speed"]');
    if (b) b.textContent = { normal: 'Speed: normal', fast: 'Speed: fast', instant: 'Speed: no waiting' }[ui.speed];
    document.body.dataset.speed = ui.speed;
  }

  function onTool(t) {
    if (t === 'speed') {
      ui.speed = { normal: 'fast', fast: 'instant', instant: 'normal' }[ui.speed];
      store.set('speed', ui.speed);
      return paintSpeed();
    }
    if (t === 'again') return startFight(ui.seed);
    if (t === 'fresh') return startFight(newSeed());
    if (t === 'leave') return showSetup();
    openModal(t);
  }

  /* ═══════════════════════════ PLAYBACK ═══════════════════════════
     The rules hand back a list of events. Show them one at a time. */

  async function play(events) {
    if (!events.length) return;
    ui.busy = true;
    $('#fight').classList.add('busy');
    for (const ev of events) {
      const view = new VV.Game(ev.snap);
      const line = describe(ev, view);
      if (line) logLine(line, ev);
      await show(ev, view);
    }
    ui.busy = false;
    const f = $('#fight');
    if (!f) return;
    f.classList.remove('busy');
    render(ui.game);
    if (ui.game.s.pending && ui.game.s.pending.type === 'surrender') askSurrender();
    if (ui.game.over) { if (!ui.t1) ui.t1 = performance.now(); await wait(900); showResult(); }
  }

  function logLine(text, ev) {
    ui.log.push({ text, head: ev.type === 'turn' || ev.type === 'enemyTurn' || ev.type === 'end' });
    const c = $('#caption');
    if (c && ev.type !== 'draw') { c.innerHTML = text; c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
  }

  const who = (side, capital) => (side === 'enemy' ? (capital ? 'Their' : 'their') : capital ? 'Your' : 'your');

  function describe(ev, g) {
    const d = g.enemyDef, c = g.captain;
    switch (ev.type) {
      case 'start': return `The fight begins at <b>${cap(g.s.range)}</b>.`;
      case 'turn': return `Your turn ${ev.n}.`;
      case 'enemyTurn': return `${d.name} ${d.one ? 'acts' : 'act'}${ev.twice ? ' twice' : ''}.`;
      case 'play':
        if (ev.kind === 'ability') return `${c.name} uses <b>${ev.title}</b>${ev.target ? ` on their ${AREA[ev.target]}` : ''}.`;
        if (ev.kind === 'consumable') return `You use the <b>${ev.title}</b>.`;
        return `You play <b>${ev.title}</b>${ev.target ? ` on ${g.targetSpec(VV.CARDS[ev.id]) && VV.CARDS[ev.id].target === 'own' ? 'your' : 'their'} ${AREA[ev.target]}` : ''}.`;
      case 'hit':
        if (ev.side === 'player' && ev.applied === 0 && ev.blocked) return `Your block stops all ${ev.blocked}.`;
        if (ev.applied === 0) return `${who(ev.side, true)} ${AREA[ev.area]} is already wrecked. Nothing more to break.`;
        return `${who(ev.side, true)} ${AREA[ev.area]} takes <b>${ev.applied}</b>${ev.blocked ? `, ${ev.blocked} blocked` : ''}.`;
      case 'areaState': {
        const tail = {
          'enemy.sail.damaged': 'Their turns come later.', 'enemy.sail.disabled': 'They cannot change range or leave.',
          'enemy.weapons.damaged': 'Their attacks are weaker.', 'enemy.weapons.disabled': 'They can no longer attack.',
          'enemy.crew.disabled': 'They can be asked to surrender.', 'enemy.cargo.disabled': 'Their loot is burned.',
          'player.sail.damaged': 'Your turns come later.', 'player.sail.disabled': 'You cannot change range.',
          'player.weapons.damaged': 'Your attacks are weaker.', 'player.weapons.disabled': 'Your attacks are weaker still.',
          'player.crew.damaged': 'Your repairs are weaker.', 'player.crew.disabled': 'Your repairs are much weaker.'
        }[`${ev.side}.${ev.area}.${ev.to}`] || '';
        return ev.worse ? `<b>${who(ev.side, true)} ${AREA[ev.area]} is ${ev.to}.</b> ${tail}` : `${who(ev.side, true)} ${AREA[ev.area]} is ${ev.to === 'sound' ? 'sound again' : 'working again'}.`;
      }
      case 'roll': {
        const r = ev.roll;
        let t = `Roll: <b>${r.d}</b> + ${r.stat} ${VV.STAT_NAME[r.statKey]}${r.mod ? ` + ${r.mod} range` : ''} = ${r.total}. `;
        if (r.nat20) return t + '<b>A natural 20: the greater effect.</b>';
        if (!r.bonus) return t + (r.nat1 ? 'A natural 1. No bonus.' : 'No bonus.');
        t += '<b>Bonus.</b> ';
        return t + `Luck: ${r.luck.d} + ${r.luck.stat} = ${r.luck.total}${r.luck.ok ? '. <b>The greater effect.</b>' : `, short of ${r.luck.target}.`}`;
      }
      case 'move':
        if (ev.harpoon) return 'The harpoon hauls them in. <b>The range is Close.</b>';
        return `${ev.who === 'player' ? 'You' : 'They'} ${ev.to === 'close' ? 'close in' : 'pull away'}. <b>The range is ${cap(ev.to)}.</b>`;
      case 'moveFail':
        return ev.why === 'sail' ? `${who(ev.who === 'player' ? 'player' : 'enemy', true)} Sail is wrecked, so the range does not change.` : 'The range is held and does not change.';
      case 'hold': return ev.who === 'both' ? 'The hulls are lashed. Nobody changes range until your next turn.' : 'They cannot change range until your next turn.';
      case 'delay': return 'Their next turn is pushed back.';
      case 'weaken': return `Their next attack does ${ev.amount} less.`;
      case 'energy': return `You gain ${ev.amount} energy.`;
      case 'timber': return ev.amount < 0 ? `Uses ${-ev.amount} timber.` : 'The timber is not used.';
      case 'timberLost': return `${who(ev.side, true)} hold burns: ${ev.amount} timber lost.`;
      case 'block': return `You block ${ev.amount}. Block is ${ev.total}.`;
      case 'repair': return `${ev.side === 'player' ? 'You repair your' : 'They repair their'} ${AREA[ev.area]}: <b>+${ev.amount}</b>.`;
      case 'reshuffle': return 'The discard pile is shuffled back into the deck.';
      case 'enemyAct': return `<b>${ev.action.name}.</b>`;
      case 'oath': return 'They swear to act twice on their next turn.';
      case 'withdrawStart': return `Disarmed, they turn to run: gone in ${ev.turns} of their turns. Wreck their Sail to trap them.`;
      case 'withdrawTick': return `They are breaking away. ${plural(ev.turns, 'more turn')}.`;
      case 'surrender': return '<b>The demand lands. They strike their sail.</b>';
      case 'pending': return ev.pending.text;
      case 'end': return OUTCOME[ev.outcome.kind].line;
      default: return null;
    }
  }

  /* ── one event on screen ── */

  function centre(side, area) {
    const m = mk(side, area);
    return [parseFloat(m.style.left), parseFloat(m.style.top)];
  }

  function float(x, y, text, cls) {
    const el = h(`<div class="float ${cls || ''}" style="left:${x}px;top:${y}px">${text}</div>`);
    $('#fx').appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }

  function bolt(from, to, cls) {
    const dx = to[0] - from[0], dy = to[1] - from[1];
    const el = h(`<div class="bolt ${cls || ''}" style="left:${from[0]}px;top:${from[1]}px;width:${Math.hypot(dx, dy)}px;transform:rotate(${Math.atan2(dy, dx)}rad)"></div>`);
    $('#fx').appendChild(el);
    setTimeout(() => el.remove(), 520);
  }

  function pulse(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms || 500);
  }

  function banner(text, cls) {
    const b = $('#banner');
    b.className = cls || '';
    b.innerHTML = text;
    pulse(b, 'on', 1100);
  }

  async function show(ev, g) {
    const instant = !PACE[ui.speed];
    switch (ev.type) {
      case 'start': render(g); break;
      case 'turn':
        render(g);
        $('#dice').classList.remove('on');
        banner(`Your turn <small>${ev.n}</small>`, 'mine');
        await wait(420);
        break;
      case 'draw': render(g); await wait(90); break;
      case 'ready': render(g); break;
      case 'endTurn':
        $$('#hand .hc').forEach((el) => { el.classList.add('out'); setTimeout(() => el.remove(), 260); });
        await wait(220);
        render(g);
        break;
      case 'play': {
        $('#dice').classList.remove('on');
        if (ev.kind === 'card') {
          const el = $(`.hc[data-uid="${ev.uid}"]`);
          if (el) { el.classList.add('out', 'played'); setTimeout(() => el.remove(), 380); }
        } else if (ev.kind === 'ability') pulse($('#leader'), 'used', 600);
        render(g);
        await wait(260);
        break;
      }
      case 'hit': {
        const [x, y] = centre(ev.side, ev.area);
        if (ev.side === 'enemy') {
          bolt([800, 440], [x, y], 'mine');
          await wait(130);
          render(g);
          if (ev.applied) { float(x, y - 30, `−${ev.applied}`, 'dmg'); pulse(mk('enemy', ev.area), 'hurt'); pulse($('#foeShip'), 'jolt', 400); }
          else float(x, y - 30, 'wrecked already', 'dud');
        } else {
          const b = shipBox(g);
          bolt([b.left + b.w / 2, b.top + b.w * 0.45], [x, y], 'theirs');
          await wait(150);
          render(g);
          if (ev.blocked) float(1430, 150, `blocked ${ev.blocked}`, 'blk');
          if (ev.applied) { float(x, y - 30, `−${ev.applied}`, 'dmg'); pulse(mk('player', ev.area), 'hurt'); pulse($('#scene'), 'shake', 420); }
        }
        await wait(ev.applied ? 420 : 300);
        break;
      }
      case 'areaState': {
        render(g);
        const [x, y] = centre(ev.side, ev.area);
        if (ev.worse) { float(x, y + 30, `${AREA[ev.area]} ${ev.to}`, 'state'); pulse(mk(ev.side, ev.area), 'stamp', 700); }
        await wait(ev.worse ? 520 : 260);
        break;
      }
      case 'repair': {
        render(g);
        const [x, y] = centre(ev.side, ev.area);
        float(x, y - 30, `+${ev.amount}`, 'heal');
        await wait(380);
        break;
      }
      case 'block': render(g); float(1430, 150, `+${ev.amount} block`, 'blk'); await wait(300); break;
      case 'roll': await showRoll(ev.roll, instant); break;
      case 'move': case 'moveFail':
        render(g);
        if (ev.type === 'move') banner(`Range: ${cap(ev.to)}`, 'range');
        await wait(ev.type === 'move' ? 620 : 380);
        break;
      case 'enemyTurn':
        render(g);
        $('#dice').classList.remove('on');
        banner(`${g.enemyDef.name} <small>${g.enemyDef.one ? 'acts' : 'act'}${ev.twice ? ' twice' : ''}</small>`, 'theirs');
        await wait(520);
        break;
      case 'enemyAct': render(g); pulse($('#foe .intent'), 'go', 700); await wait(480); break;
      case 'withdrawStart': case 'withdrawTick': case 'oath': case 'hold': case 'delay': case 'weaken': case 'timberLost': case 'surrender': case 'reshuffle':
        render(g);
        if (ev.type === 'delay') pulse($('#timeline'), 'shift', 600);
        await wait(460);
        break;
      case 'pending': render(g); break;
      case 'end': {
        render(g);
        const ship = $('#foeShip');
        ship.dataset.end = ev.outcome.kind;
        if (ev.outcome.kind === 'defeat') $('#scene').classList.add('lost');
        await wait(ev.outcome.kind === 'sunk' || ev.outcome.kind === 'withdrew' ? 1100 : 500);
        break;
      }
      default: render(g);
    }
  }

  async function showRoll(r, instant) {
    const d = $('#dice');
    const stat = VV.STAT_NAME[r.statKey];
    d.className = 'on';
    d.innerHTML = `<div class="die"><span>?</span></div>
      <div class="eq"><span class="eq-a">+ ${r.stat} <i>${stat}</i>${r.mod ? ` + ${r.mod} <i>range</i>` : ''}</span><span class="eq-b">against ${r.target}</span></div>
      <div class="res"></div>`;
    const face = $('.die span', d);
    if (!instant) {
      for (let i = 0; i < 7; i++) { face.textContent = 1 + Math.floor(Math.random() * 20); await wait(55); }
    }
    face.textContent = r.d;
    $('.eq-a', d).innerHTML = `+ ${r.stat} <i>${stat}</i>${r.mod ? ` + ${r.mod} <i>range</i>` : ''} = <b>${r.total}</b>`;
    const res = $('.res', d);
    if (r.nat20) { d.classList.add('greater'); res.innerHTML = 'Natural 20<small>the greater effect</small>'; return wait(900); }
    if (!r.bonus) { d.classList.add('miss'); res.innerHTML = `No bonus${r.nat1 ? '<small>a natural 1</small>' : ''}`; return wait(520); }
    d.classList.add('bonus');
    res.innerHTML = 'Bonus';
    await wait(380);
    d.insertAdjacentHTML('beforeend', `<div class="die luck"><span>?</span></div><div class="eq"><span class="eq-a">+ ${r.luck.stat} <i>Luck</i></span><span class="eq-b">against ${r.luck.target}</span></div><div class="res res2"></div>`);
    const f2 = $('.die.luck span', d);
    if (!instant) {
      for (let i = 0; i < 5; i++) { f2.textContent = 1 + Math.floor(Math.random() * 20); await wait(55); }
    }
    f2.textContent = r.luck.d;
    $$('.eq-a', d)[1].innerHTML = `+ ${r.luck.stat} <i>Luck</i> = <b>${r.luck.total}</b>`;
    if (r.luck.ok) { d.classList.add('greater'); $('.res2', d).innerHTML = 'Greater'; } else $('.res2', d).innerHTML = '<s>Greater</s>';
    await wait(r.luck.ok ? 700 : 460);
  }

  /* ═══════════════════════════ ENDINGS ═══════════════════════════ */

  const OUTCOME = {
    sunk: { win: true, head: 'Sunk', line: '<b>Their hull gives way. They go down.</b>', way: 'You sank them.', loot: 'Salvage from the wreck.' },
    stripped: { win: true, head: 'Dead in the water', line: '<b>No sail and no weapons. They can neither fight nor leave.</b>', way: 'You stripped them: Sail and Weapons both wrecked.', loot: 'Their cargo, taken whole.' },
    surrender: { win: true, head: 'They yield', line: '<b>They surrender.</b>', way: 'You broke them and they surrendered.', loot: '' },
    withdrew: { win: true, head: 'They got away', line: '<b>They slip away with their loot.</b>', way: 'You disarmed them, and they ran.', loot: 'A smaller reward: they kept their cargo.' },
    defeat: { win: false, head: 'The ship is lost', line: '<b>Your hull gives way. The ship is lost.</b>', way: 'At sea this would end the expedition.', loot: '' }
  };

  function askSurrender() {
    const d = ui.game.enemyDef;
    const m = h(`<div id="modal" class="ask"><div class="sheet sheet--small">
      <h2>${d.name} ${d.one ? 'surrenders' : 'surrender'}</h2>
      <p>They have struck their sail. Different loot either way, and nothing follows you for it.</p>
      <div class="choice"><button type="button" data-ans="spare"><b>Spare them</b><span>Take their cargo, intact.</span></button>
        <button type="button" data-ans="finish"><b>Finish them</b><span>Take salvage from the wreck.</span></button></div></div></div>`);
    stage.appendChild(m);
    m.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ans]');
      if (!b) return;
      m.remove();
      play(ui.game.choose(b.dataset.ans));
    });
  }

  function reportText() {
    const g = ui.game, s = g.s, o = s.outcome, t = s.tally;
    const secs = Math.round((ui.t1 - ui.t0) / 1000);
    const strip = (x) => x.replace(/<[^>]+>/g, '');
    return [
      `Viking Voyage test fight`,
      `${g.captain.name} ${g.captain.byname} (${T.rigs[s.rig].name} rig) against ${g.enemyDef.name}. Seed ${s.seed}.`,
      `Result: ${OUTCOME[o.kind].head}${o.kind === 'surrender' ? (o.spared ? ', spared' : ', finished') : ''}, on turn ${o.turn}.`,
      `Time ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}. Cards ${t.plays}, ability ${t.abilities}. Enemy turns ${t.enemyTurns}.`,
      `Hull left ${s.player.hull}/${s.player.hullMax}. Dealt ${t.dealt}, taken ${t.taken}, blocked ${t.blocked}.`,
      `Rolls ${t.rolls}: ${t.bonuses} bonus, ${t.greaters} greater.`,
      '', ...ui.log.map((l) => (l.head ? '\n' : '  ') + strip(l.text))
    ].join('\n');
  }

  function showResult() {
    if ($('#result')) return;
    const g = ui.game, s = g.s, o = s.outcome, t = s.tally, O = OUTCOME[o.kind], c = g.captain;
    const secs = Math.max(1, Math.round((ui.t1 - ui.t0) / 1000));
    const mins = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    const budget = secs < 120 ? 'under the 2–4 minutes a normal fight should take' : secs <= 240 ? 'inside the 2–4 minutes a normal fight should take' : 'over the 2–4 minutes a normal fight should take';
    let loot = O.loot;
    if (o.kind === 'surrender') loot = o.spared ? 'Their cargo, intact. You let them go.' : 'Salvage from the wreck. You gave no quarter.';
    if (O.win && o.kind !== 'withdrew' && o.cargo !== 'sound') loot += o.cargo === 'disabled' ? ' Their hold burned out, so there is little of it.' : ' Their hold burned, so there is less of it.';
    if (o.kind === 'sunk' && c.id === 'thorgrim') loot += ' <b>Nothing Wasted:</b> Thorgrim takes more of it.';
    const r = h(`<div id="result" class="${O.win ? 'win' : 'loss'}"><div class="sheet">
      <div class="res-k">${O.win ? 'Victory' : 'Defeat'}</div><h2>${O.head}</h2>
      <p class="res-way">${O.way}${o.kind === 'defeat' ? ` ${c.name} washes home, as captains always do.` : ''}</p>
      ${loot ? `<p class="res-loot">${loot}</p>` : ''}
      <div class="res-grid">
        <div><b>${o.turn}</b><span>your turns</span></div>
        <div><b>${t.plays + t.abilities}</b><span>cards and abilities</span></div>
        <div><b>${mins}</b><span>${budget}</span></div>
        <div><b>${s.player.hull}<small>/${s.player.hullMax}</small></b><span>hull left</span></div>
        <div><b>${t.dealt}</b><span>damage dealt</span></div>
        <div><b>${t.taken}</b><span>damage taken · ${t.blocked} blocked</span></div>
        <div><b>${t.bonuses}<small>/${t.rolls}</small></b><span>rolls that gave a bonus</span></div>
        <div><b>${t.greaters}</b><span>greater effects</span></div>
      </div>
      <div class="res-btns">
        <button type="button" data-tool="again" class="main">The same fight again<small>same shuffle, same dice</small></button>
        <button type="button" data-tool="fresh">A new shuffle</button>
        <button type="button" data-tool="leave">Change captain or ship</button>
        <button type="button" data-copy>Copy the fight report</button>
      </div></div></div>`);
    stage.appendChild(r);
    r.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.copy != null) {
        const done = () => { b.textContent = 'Copied'; };
        if (navigator.clipboard) navigator.clipboard.writeText(reportText()).then(done, () => { b.textContent = 'Could not copy'; });
        return;
      }
      onTool(b.dataset.tool);
    });
  }

  /* ═══════════════════════════ MODALS ═══════════════════════════ */

  function closeModal() { const m = $('#modal'); if (m && !m.classList.contains('ask')) m.remove(); }

  function openModal(kind) {
    closeModal();
    let body = '';
    if (kind === 'help') {
      body = `<h2>How a fight works</h2>
        <ol class="help">
          <li><b>You act first.</b> Each turn you draw a fresh hand and get your energy back. Play cards, use your captain’s ability once, then end the turn.</li>
          <li><b>Every card has a sure part and a lucky part.</b> The sure part always happens. Then a d20 is rolled with the card’s statistic added. 16 or more gives the bonus. Dice never punish.</li>
          <li><b>A bonus can grow.</b> When the bonus lands, a second d20 is rolled with Luck. If that lands too, you get the greater effect.</li>
          <li><b>You always see their next action:</b> what it is, how much, and where it lands. It changes as you change the fight.</li>
          <li><b>Only Hull hits sink a ship.</b> Hitting Sail, Weapons, Crew or Cargo wrecks that area and nothing else. A wrecked area costs its owner something.</li>
          <li><b>Two ranges: Close and Far.</b> Cards say where they work and where they are best. Only a card can change the range.</li>
          <li><b>Three ways to win.</b> Sink them. Wreck their Crew or nearly sink them, then demand surrender with a Charisma roll. Or wreck their Weapons: some ships run, and a ship with no Sail and no Weapons is beaten.</li>
          <li><b>Repairs use timber.</b> No timber, no repair. Block lasts until your next turn.</li>
        </ol>
        <p class="keys">Keys: <kbd>1</kbd>–<kbd>5</kbd> play a card · <kbd>A</kbd> ability · <kbd>E</kbd> end turn · <kbd>Esc</kbd> cancel. Hover anything to see what it will do.</p>`;
    } else if (kind === 'notes') {
      const N = VV.NOTES;
      const tag = { rec: 'GDD recommends', plain: 'Plainest answer', out: 'Left out' };
      const nums = [
        ['Roll target', T.dice.target + ' (decided in the GDD)'], ['Luck roll target', T.dice.luckTarget], ['Roll bonus at a card’s best range', '+' + T.dice.favouredRange],
        ['Your ship', `Hull ${T.player.hull}, Sail ${T.player.sail}, Weapons ${T.player.weapons}, Crew ${T.player.crew}, Cargo ${T.player.cargo}, timber ${T.player.timber}`],
        ...Object.entries(T.rigs).map(([, r]) => [`${r.name} rig`, `${r.hand} cards, ${r.energy} energy, a turn every ${r.interval}`]),
        ['Sail damaged / disabled', `turns come ${T.sailDelay.damaged} / ${T.sailDelay.disabled} later`],
        ['Your Weapons damaged / disabled', `attacks do ${T.weaponsPenalty.damaged} / ${T.weaponsPenalty.disabled} less`],
        ['Your Crew damaged / disabled', `repairs do ${T.crewRepairPenalty.damaged} / ${T.crewRepairPenalty.disabled} less`],
        ['Timber per repair', `${T.repairTimber} (Thora’s area repairs: ${T.thoraRepairTimber})`],
        ['Hull “nearly gone”', `${T.surrenderHull * 100}% or less`], ['A disarmed ship gets away after', `${T.withdrawTurns} of its turns`],
        ...Object.values(VV.ENEMIES).map((e) => { const n = T.enemies[e.id]; return [e.name, `Hull ${n.hull}, Sail ${n.sail}, Weapons ${n.weapons}, Crew ${n.crew}, Cargo ${n.cargo}, timber ${n.timber}, a turn every ${n.interval}`]; })
      ];
      body = `<h2>What this build assumes</h2><p class="lead">${N.lead}</p><p class="warn">${N.warning}</p>
        ${N.groups.map((gr) => `<h3>${gr.title}</h3><ul class="notes">${gr.items.map(([t, why]) => `<li><span class="how how--${gr.how}">${tag[gr.how]}</span><b>${t}</b>${why ? ` ${why}` : ''}</li>`).join('')}</ul>`).join('')}
        <h3>The main numbers <small>all invented, all in play/js/tuning.js</small></h3>
        <table class="nums">${nums.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>`;
    } else if (kind === 'log') {
      body = `<h2>The log</h2><div class="loglist">${ui.log.map((l) => `<p class="${l.head ? 'head' : ''}">${l.text}</p>`).join('') || '<p>Nothing yet.</p>'}</div>`;
    } else if (kind === 'deck') {
      const g = ui.game;
      const pile = (title, list, note) => `<h3>${title} <small>${plural(list.length, 'card')}${note ? ' · ' + note : ''}</small></h3><div class="cardgrid">${
        list.slice().sort((a, b) => VV.CARDS[a.id].title.localeCompare(VV.CARDS[b.id].title)).map((c) => `<div class="cg" data-id="${c.id}">${cardHTML(VV.CARDS[c.id], 'full')}</div>`).join('') || '<p class="empty">Empty.</p>'}</div>`;
      body = `<h2>Your deck</h2><p class="lead">Cards are never used up. When the deck is empty, the discard pile is shuffled back into it.</p>
        ${pile('In your hand', g.s.hand)}${pile('Deck', g.s.draw, 'shown in no order')}${pile('Discard', g.s.discard)}`;
    }
    const m = h(`<div id="modal"><div class="sheet ${kind === 'deck' ? 'sheet--wide' : ''}"><button type="button" class="x" aria-label="Close">Close</button>${body}</div></div>`);
    stage.appendChild(m);
    if (kind === 'deck') $$('.cg', m).forEach((el) => paintOdds(el, VV.CARDS[el.dataset.id], ui.game, 'full'));
    if (kind === 'log') { const l = $('.loglist', m); l.scrollTop = l.scrollHeight; }
    m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('.x')) closeModal(); });
  }

  VV.ui = ui;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
