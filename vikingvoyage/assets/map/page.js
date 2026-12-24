/* Draws a map from map.js and lets you sail it. The address keeps the map: #12. */
{
  const V = globalThis.VoyageMap, $ = (s) => document.querySelector(s), chart = $('#chart');
  const ICON = {
    fight: '<path d="M5 19 17 7M7 5c-3 2-3 5-1 7l4-4M19 19 7 7M17 5c3 2 3 5 1 7l-4-4"/>',
    elite: '<path d="M4 9l4 3 4-7 4 7 4-3-2 9H6zM7 21h10"/>',
    port: '<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8 10h8M5 14c0 4 3 6 7 6s7-2 7-6"/>',
    home: '<path d="M3 12 12 4l9 8M6 10v10h12V10M10 20v-5h4v5"/>',
    event: '<path d="M4 5h16v11h-8l-4 4v-4H4zM8 9h8M8 12h5"/>',
    storm: '<path d="M7 13a4 4 0 1 1 1-8 5 5 0 0 1 9 2 3 3 0 0 1 0 6M13 10l-4 6h5l-3 5"/>',
    wreck: '<path d="M3 14c3 6 12 7 16 2M11 17 14 4M14 5l5 5-7 1M3 21h18"/>',
    mythic: '<path d="M3 18c0-9 6-9 6-2s6 7 6-2 5-9 6-4c-1 2-3 2-3 0"/>',
    raid: '<path d="M7 21V9H5V4h3v2h3V4h2v2h3V4h3v5h-2v12zM11 21v-4h2v4"/>',
    final: '<path d="M3 15c3 5 15 5 18 0M12 16V4M12 5c5 1 5 7 0 8M12 5c-5 1-5 7 0 8"/>'
  };
  const WHAT = { fight: 'a fight', elite: 'an elite fight', port: 'a port', home: 'home', event: 'a story event', storm: 'a storm', wreck: 'a wreck', mythic: 'a mythic encounter', raid: 'the raid', final: 'the final battle' };
  let seed = 1, map, facts, path, spots;

  const read = () => { const m = /^#(\d{1,6})/.exec(location.hash); return m ? +m[1] : 1; };
  function open(s) { seed = s; map = V.make(seed); facts = V.facts(map); path = [map.start]; const h = '#' + seed; if (location.hash !== h) try { history.replaceState(null, '', h); } catch {} draw(); }
  const here = () => path[path.length - 1];

  /* the way out along the top, the way home along the bottom; on a phone, one long way down */
  function place() {
    const w = chart.clientWidth, tall = w < 640, end = Math.max(...map.nodes.filter((n) => n.leg === 'home').map((n) => n.col));
    if (tall) {
      const step = 90, lane = (n) => w * ((n.row + .5) / n.of * .92 + .04) + (n.of > 1 && n.col % 2 ? 6 : 0);
      spots = map.nodes.map((n) => [n.of === 1 ? w / 2 : lane(n), 34 + step * (n.leg === 'out' ? n.col : 9 + n.col)]);
      return 34 + step * (9 + end) + 70;
    }
    const pad = 46, row = 84, band = row * 4, mid = band + 30, x = (t) => pad + t * (w - 2 * pad);
    spots = map.nodes.map((n) => {
      if (n.kind === 'raid' || (n.leg === 'out' && !n.col)) return [x(n.col / 9), mid - (n.kind === 'raid' ? 0 : 34)];
      if (n.leg === 'home' && n.kind === 'home') return [x(0), mid + 46];
      const t = n.leg === 'out' ? n.col / 9 : 1 - n.col / end, y = (n.leg === 'out' ? band / 2 : mid + 34 + band / 2) + (n.row - (n.of - 1) / 2) * row;
      return [x(t), y];
    });
    return mid + 34 + band + 30;
  }

  function draw() {
    const h = place(), done = new Set(path), can = new Set(facts.next[here()].map((n) => n.id)), seen = new Set(); chart.style.height = h + 'px';
    (function walk(i) { if (seen.has(i)) return; seen.add(i); facts.next[i].forEach((n) => walk(n.id)); })(here());
    const w = chart.clientWidth, tall = w < 640, sailed = (e) => { const i = path.indexOf(e[0]); return i >= 0 && path[i + 1] === e[1]; };
    const line = (e) => { const [x1, y1] = spots[e[0]], [x2, y2] = spots[e[1]], m = tall ? (y1 + y2) / 2 : (x1 + x2) / 2; return tall ? `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}` : `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`; };
    const land = map.nodes.filter((n) => ['port', 'home', 'raid'].includes(n.kind)).map((n) => { const [x, y] = spots[n.id], r = n.kind === 'port' ? 1 : 1.35; return `<path transform="translate(${x} ${y}) scale(${r})" d="M-34 6C-40-12-22-32-4-29 14-40 38-22 34-2 40 16 22 32 4 28-14 38-32 26-34 6Z"/>`; }).join('');
    chart.innerHTML = `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><g fill="var(--land)">${land}</g>` + map.edges.map((e) => { const s = sailed(e), live = seen.has(e[0]); return `<path d="${line(e)}" fill="none" stroke="${s ? 'var(--port)' : 'var(--line)'}" stroke-width="${s ? 5 : 2.5}" ${s ? '' : 'stroke-dasharray="7 6"'} opacity="${s ? 1 : live ? .85 : .2}"/>`; }).join('') + '</svg>'
      + map.nodes.map((n) => { const k = can.has(n.id) ? 'can' : done.has(n.id) ? 'done' : seen.has(n.id) ? '' : 'lost', p = spots[n.id]; return `<button class="stop ${n.kind} ${k}" data-id="${n.id}" style="left:${p[0]}px;top:${p[1]}px" ${k === 'can' ? '' : k === 'done' ? '' : 'tabindex="-1"'} aria-label="${n.name}, ${WHAT[n.kind]}${n.starts ? ' that starts at ' + n.starts : ''}${k === 'can' ? '. Sail here' : k === 'done' ? '. Sailed' : ''}"><i><svg viewBox="0 0 24 24">${ICON[n.kind]}</svg></i><b>${n.name}${n.starts ? `<small>${n.starts}</small>` : ''}</b></button>`; }).join('');

    const span = (a) => (a[0] === a[1] ? String(a[0]) : a[0] + ' to ' + a[1]), trip = path.map((i) => map.nodes[i]), over = !facts.next[here()].length;
    $('#n1').textContent = span(facts.fights); $('#n2').textContent = span(facts.meetings);
    $('#n3').textContent = facts.avoid + ' of ' + facts.choices; $('#t3').textContent = 'choices let you pick between a fight and something else';
    const f = trip.filter(V.isFight).length, m = trip.filter(V.isMeeting).length, s = (n, a, b) => n + ' ' + (n === 1 ? a : b);
    $('#way').textContent = path.length === 1 ? 'Your route starts at home. Tap a ringed stop.' : (over ? 'You are home. ' : 'So far: ') + s(f, 'fight', 'fights') + ' and ' + s(m, 'encounter', 'encounters') + '. ' + trip.slice(1).map((n) => n.name).join(', ') + '.';
    $('#name').textContent = seed; $('#back').disabled = $('#again').disabled = path.length === 1;
    $('#rules').innerHTML = V.check(map).map((r) => `<li class="${r.ok ? 'yes' : 'no'}">${r.t}</li>`).join('');
  }

  const go = (p) => { path = p; draw(); };
  chart.addEventListener('click', (e) => {
    const b = e.target.closest('.stop'); if (!b) return; const id = +b.dataset.id, i = path.indexOf(id);
    if (facts.next[here()].some((n) => n.id === id)) go(path.concat(id)); else if (i >= 0) go(path.slice(0, i + 1)); else return;
    const n = chart.querySelector('.stop.can') || chart.querySelector(`[data-id="${id}"]`); if (n && e.detail === 0) n.focus();
  });
  $('#back').onclick = () => go(path.slice(0, -1)); $('#again').onclick = () => go([map.start]);
  $('#new').onclick = () => open(seed + 1);
  addEventListener('hashchange', () => { const r = read(); if (r !== seed) open(r); });
  let wide = 0; const ro = new ResizeObserver(() => { if (chart.clientWidth !== wide) { wide = chart.clientWidth; draw(); } });
  open(read()); wide = chart.clientWidth; ro.observe(chart);
}
