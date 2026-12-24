/* Voyage maps: the map maker and the rule checks. No drawing here.
 *
 * make(seed)   draws one whole voyage: out, the raid, and home again
 * check(map)   tests it against the design's rules for the route map
 */
(function () {
  'use strict';
  const FOES = { Raiders: 'Close', Archers: 'Far', Merchant: 'Far', Zealots: 'Close', Berserkers: 'Close', 'Fire ship': 'Far', 'King’s men': 'Close', Whalers: 'Far', Wreckers: 'Close', Outlaws: 'Far' };   // the ten types, and where each fight starts
  const isFight = (n) => n.kind === 'fight' || n.kind === 'elite';
  const isMeeting = (n) => ['event', 'storm', 'wreck', 'mythic'].includes(n.kind);

  const random = (seed) => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  function attempt(rnd) {
    const pick = (a) => a[Math.floor(rnd() * a.length)], nodes = [], edges = [];
    const add = (leg, col, kind, more) => { const n = Object.assign({ id: nodes.length, leg, col, kind }, more); nodes.push(n); return n; };
    const link = (a, b) => edges.push([a.id, b.id]);

    /* one stretch between two stops that every route shares, drawn again until it fits */
    function stretch(leg, from, n, before, after, least) {
      const had = [nodes.length, edges.length];
      for (let i = 0; i < 600; i++) {
        const last = draw(leg, from, n);
        if (last && fits(from, n, had, before, after, least)) return last;
        nodes.length = had[0]; edges.length = had[1];
      }
      return null;
    }
    /* no three fights in a row, at least so many fights whichever way you go, and never more than two */
    function fits(from, n, had, before, after, least) {
      const at = {}; at[from.id] = [before, 0, 0];
      for (const b of nodes.slice(had[0])) {
        const p = edges.slice(had[1]).filter((e) => e[1] === b.id).map((e) => at[e[0]]), f = b.kind === 'fight' ? 1 : 0;
        const v = at[b.id] = [f ? Math.max(...p.map((x) => x[0])) + 1 : 0, Math.min(...p.map((x) => x[1])) + f, Math.max(...p.map((x) => x[2])) + f];
        if (v[0] > 2 || (b.col === from.col + n && ((v[0] && v[0] + after > 2) || v[1] < least || v[2] > 2))) return false;
      }
      return true;
    }
    function draw(leg, from, n) {
      let last = [from]; const cols = [];
      for (let i = 1; i <= n; i++) {
        /* stops side by side always hold a fight and something else, so there is a real choice */
        const size = n === 1 ? 2 : 3, fights = size === 2 || rnd() < .45 ? 1 : 2, kinds = Array(size).fill('event'); while (kinds.filter((k) => k === 'fight').length < fights) kinds[Math.floor(rnd() * size)] = 'fight';
        cols.push(kinds.map((k) => add(leg, from.col + i, k)));
      }
      for (const col of cols) {
        if (last.length === 1) col.forEach((b) => link(last[0], b));
        else {
          let low = 0; const met = new Set();
          for (const a of last) {
            const ok = col.map((b, i) => i).filter((i) => i >= low);
            const s = ok.length > 1 && met.has(ok[0]) && rnd() < .5 ? 1 : 0, take = ok.slice(s, s + (rnd() < .85 ? 2 : 1));
            take.forEach((i) => { link(a, col[i]); met.add(i); }); low = take[take.length - 1];
          }
          if (met.size < col.length) return null;
        }
        last = col;
      }
      return last;
    }
    const join = (last, node) => { last.forEach((a) => link(a, node)); return node; };

    /* The fewest fights on each stretch add up to four. Either the way home always has two,
       or one half of the way out always has two. */
    const steady = rnd() < .5, busy = steady ? 0 : pick([1, 2]), plan = steady ? [5, 3] : pick([[4, 2], [4, 3], [5, 3], [5, 2]]), a = plan[0], h = plan[1];
    const start = add('out', 0, 'home', { name: 'Home' });
    let s = stretch('out', start, 3, 0, 0, busy === 1 ? 2 : 1); if (!s) return null;
    const port = join(s, add('out', 4, 'port', { name: 'Port' }));
    s = stretch('out', port, 3, 0, 0, busy === 2 ? 2 : 1); if (!s) return null;
    const last = join(s, add('out', 8, 'port', { name: 'Last port' }));
    const raid = add('out', 9, 'raid', { name: 'The raid' }); link(last, raid);

    const from = Object.assign({}, raid, { col: 0 });
    s = stretch('home', from, h - 1, 1, 0, h > 2 ? 1 : 0); if (!s) return null;
    const haven = join(s, add('home', h, 'port', { name: 'Haven', haven: true }));
    s = stretch('home', haven, a - h, 0, 1, a - h > 1 ? 1 : 0); if (!s) return null;
    const final = join(s, add('home', a + 1, 'final', { name: 'Final battle' })); link(final, add('home', a + 2, 'home', { name: 'Home' }));

    const map = { nodes, edges, start: start.id, raid: raid.id }, prev = (n) => edges.filter((e) => e[1] === n.id).map((e) => nodes[e[0]]), next = (n) => edges.filter((e) => e[0] === n.id).map((e) => nodes[e[1]]);
    const before = (n) => prev(n).flatMap((x) => (x.foe ? [x.foe] : before(x)));   // the enemy last fought, on every way here
    const beside = (n) => prev(n).flatMap(next).filter((x) => x !== n);

    /* elites: after the middle port, and only where another route is open */
    for (let i = rnd() < .4 ? 2 : 1; i > 0; i--) {
      const can = nodes.filter((n) => n.leg === 'out' && n.col > 4 && n.kind === 'fight' && prev(n).every((p) => next(p).some((x) => x !== n && x.kind !== 'elite')) && !prev(n).concat(next(n)).some((x) => x.kind === 'elite'));
      if (can.length) pick(can).kind = 'elite'; else if (i === 1 && !nodes.some((n) => n.kind === 'elite')) return null;
    }
    /* names: avoid the same enemy twice running, and the same thing on two routes side by side */
    const mythicOut = rnd() < 1 / 3 ? pick(nodes.filter((n) => n.leg === 'out' && n.kind === 'event')) : null;
    const homes = nodes.filter((n) => n.leg === 'home' && n.kind === 'event'), mythicHome = homes.length && rnd() < 2 / 3 ? pick(homes) : null;
    const fights = [];
    for (const n of nodes) {
      if (isFight(n)) {
        fights.push(n);
      } else if (n.kind === 'event') {
        const near = beside(n).map((x) => x.kind), r = rnd() * 36;
        n.kind = n === mythicOut || n === mythicHome ? 'mythic' : r < 22 ? 'event' : r < 30 ? 'storm' : 'wreck';
        if (n.kind === 'event' && near.includes('event') && rnd() < .6) n.kind = pick(['storm', 'wreck']);
        n.name = { event: 'Story', storm: 'Storm', wreck: 'Wreck', mythic: 'Mythic' }[n.kind];
      }
    }
    /* enemies: try one after the other, and step back when none fits */
    const shuffle = (l) => l.map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); let steps = 0;
    const enemy = (i) => {
      if (i === fights.length) return true; if (++steps > 400) return false;
      const n = fights[i], no = before(n), near = beside(n).map((x) => x.foe), ok = shuffle(Object.keys(FOES).filter((f) => !no.includes(f)));
      for (const f of ok.filter((x) => !near.includes(x)).concat(ok.filter((x) => near.includes(x)))) { n.foe = f; if (enemy(i + 1)) return true; }
      delete n.foe; return false;
    };
    if (!enemy(0)) return null;
    fights.forEach((n) => { n.starts = FOES[n.foe]; n.name = n.kind === 'elite' ? 'Elite' : n.foe; });
    for (const n of nodes) { const col = nodes.filter((x) => x.leg === n.leg && x.col === n.col); n.row = col.indexOf(n); n.of = col.length; }
    return map;
  }

  /* every way through one leg, as lists of stops */
  function routes(map, leg) {
    const out = [], next = map.nodes.map(() => []); map.edges.forEach((e) => next[e[0]].push(e[1]));
    const end = (n) => (leg === 'out' ? n.kind === 'raid' : n.kind === 'home' && n.leg === 'home');
    (function walk(id, path) { const n = map.nodes[id], p = path.concat(n); if (end(n)) out.push(p); else next[id].forEach((i) => walk(i, p)); })(leg === 'out' ? map.start : map.raid, []);
    return out;
  }

  function facts(map) {
    const out = routes(map, 'out'), home = routes(map, 'home'), count = (list, f) => { const c = list.map((p) => p.filter(f).length); return [Math.min(...c), Math.max(...c)]; }, sum = (f) => { const a = count(out, f), b = count(home, f); return [a[0] + b[0], a[1] + b[1]]; };
    const next = map.nodes.map((n) => map.edges.filter((e) => e[0] === n.id).map((e) => map.nodes[e[1]])), choices = next.filter((x) => x.length > 1);
    return { out, home, routes: out.length * home.length, fights: sum(isFight), outFights: count(out, isFight), homeFights: count(home, isFight), meetings: sum(isMeeting), choices: choices.length, avoid: choices.filter((x) => x.some(isFight) && x.some((n) => !isFight(n))).length, next };
  }

  function check(map) {
    const f = facts(map), every = (list, t) => list.every(t), hard = (n) => isFight(n) || n.kind === 'raid' || n.kind === 'final';
    const streak = (p) => { let m = 0, c = 0; p.forEach((n) => { c = hard(n) ? c + 1 : 0; m = Math.max(m, c); }); return m; };
    const foes = (p) => p.filter(isFight).map((n) => n.foe), again = (p) => foes(p).some((x, i, l) => i && x === l[i - 1]), ends = (l, i) => l.map((p) => foes(p).at(i)).filter(Boolean);
    const ahead = f.next.filter((x) => x.length && x.length + map.edges.filter((e) => e[1] === x[0].id).length > 2 && !['port', 'final'].includes(x[0].kind));
    return [
      { id: 'length', t: 'Eight stops on the way out, then the raid', ok: every(f.out, (p) => p.length === 10) },
      { id: 'home', t: 'Four or five stops on the way home, then the final battle', ok: every(f.home, (p) => p.length === 7 || p.length === 8) },
      { id: 'ports', t: 'A safe port in the middle, and one right before the raid', ok: every(f.out, (p) => p[4].kind === 'port' && p[8].kind === 'port' && p.filter((n) => n.kind === 'port').length === 2) },
      { id: 'haven', t: 'One haven on the way home', ok: every(f.home, (p) => p.filter((n) => n.haven).length === 1) },
      { id: 'streak', t: 'Never more than two fights in a row', ok: every(f.out.concat(f.home), (p) => streak(p) < 3) },
      { id: 'foes', t: 'Never the same type of enemy twice in a row', ok: every(f.out.concat(f.home), (p) => !again(p)) && !ends(f.out, -1).some((x) => ends(f.home, 0).includes(x)) },
      { id: 'elite', t: 'An elite can always be avoided', ok: f.next.every((x) => !x.length || x.some((n) => n.kind !== 'elite')) },
      { id: 'early', t: 'No elites before the middle port', ok: map.nodes.every((n) => n.kind !== 'elite' || n.leg === 'home' || n.col > 4) },
      { id: 'mythic', t: 'At most one mythic encounter on the way out', ok: map.nodes.filter((n) => n.leg === 'out' && n.kind === 'mythic').length < 2 },
      { id: 'ways', t: 'Usually two ways on, never more than four', ok: f.next.every((x) => x.length < 5) && ahead.filter((x) => x.length > 1).length >= ahead.length / 2 },
      { id: 'fights', t: 'Four to seven fights, and some routes are calmer than others', ok: f.fights[0] >= 4 && f.fights[1] <= 7 && f.fights[0] < f.fights[1] },
      { id: 'range', t: 'Every fight shows whether it starts at Close or Far', ok: map.nodes.every((n) => !isFight(n) || !!n.starts) }
    ];
  }

  function make(seed) {
    const rnd = random(seed * 2 + 8);
    for (let i = 1; i < 50000; i++) { const m = attempt(rnd); if (m && check(m).every((r) => r.ok)) return Object.assign(m, { seed, tries: i }); }
    throw new Error('No map for ' + seed);
  }

  globalThis.VoyageMap = { make, check, facts, routes, isFight, isMeeting };
})();
