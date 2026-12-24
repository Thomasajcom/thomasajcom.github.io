/* Viking Voyage — the six places every saga shares, as SVG.
 *
 * A view is built from layers: the SKY, then the PLACE (in three depths), then
 * whatever is ahead of you (a ship, or an encounter), then your own deck.
 * Every colour of sea, sky and land comes from a PALETTE, so another light
 * recolours the same drawings. Every saga shares all of it.
 */
(function (root) {
  const INK = '#14100c', MAD = '#9e2b25', GRN = '#3e6b63', VEL = '#e3d8be', HI = '#efe6d1', LO = '#cabd9d', WOOD = '#d5c49c';
  const W = 1600, H = 590, HZ = 190;
  let seq = 0;
  const n = (v) => Math.round(v * 10) / 10;
  const P = (d, fill, stroke, sw, extra) =>
    `<path d="${d}" fill="${fill || 'none'}" stroke="${stroke || 'none'}" stroke-width="${sw || 0}" stroke-linecap="round" stroke-linejoin="round" ${extra || ''}/>`;
  const L = (x1, y1, x2, y2, c, sw, extra) =>
    `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c || INK}" stroke-width="${sw || 1.5}" stroke-linecap="round" ${extra || ''}/>`;
  const C = (x, y, r, fill, c, sw) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || 'none'}" stroke="${c || 'none'}" stroke-width="${sw || 0}"/>`;
  function waveRow(x0, x1, y, len, amp) {
    let d = `M${n(x0)},${n(y)}`;
    for (let x = x0; x < x1; x += len) d += ` q${n(len / 4)},${n(-amp)} ${n(len / 2)},0 t${n(len / 2)},0`;
    return d;
  }
  const svg = (inner, cls) => `<svg class="${cls || ''}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

  /* ── SKY AND WATER ──────────────────────────────────────────────────── */

  /* far, mid, near: [body, lit face]. ground and grass are for low land. */
  const PALETTES = {
    day: { sky: ['#d9d2bb', HI, '#f3ebd8'], sea: ['#a9c4b8', '#8fb0a4', '#4f7c71'], sun: MAD, road: '#c9735f', cloud: ['#c5cbb9', '#b6c0b0'],
      far: ['#58786f', '#86a096'], mid: ['#33433e', '#6f8a80'], near: ['#1d2320', '#40514b'], ground: ['#d3c193', '#e6d8b2'], grass: ['#5f7a5c', '#86986c'] },
    cold: { sky: ['#8fa3b8', '#c3ccd4', '#e9e3d6'], sea: ['#9fb3c4', '#6f8aa3', '#2f4760'], sun: '#e9d9a6', road: '#efe3b8', cloud: ['#dfe3e6', '#a9b7c4'],
      far: ['#61758b', '#aebccb'], mid: ['#2c3a4b', '#7d93a8'], near: ['#171e29', '#3a4a5e'], ground: ['#b3b5b1', '#dcdcd6'], grass: ['#566a74', '#8499a0'] },
    dusk: { sky: ['#c98a4a', '#e3b574', '#f3dcae'], sea: ['#cfae7c', '#9a8558', '#4b4a34'], sun: '#8c1f1c', road: '#a8402c', cloud: ['#d99f60', '#b8703c'],
      far: ['#8a5a3c', '#c08a5a'], mid: ['#4a2c20', '#9a6040'], near: ['#241511', '#57352a'], ground: ['#c79a5c', '#e4bf86'], grass: ['#6e6233', '#9c8a48'] }
  };
  let K = PALETTES.day;
  const FOG_SKY = { sky: ['#b9bdb0', '#cdcdbd', '#d3d2c2'], sea: ['#cfcfbf', '#a3b3a7', '#5f7f75'] };

  function sky(kind) {
    const clear = kind !== 'fog', s = Object.assign({ line: clear ? 0.7 : 0 }, clear ? K : FOG_SKY, { sun: clear }), g = 'sk' + ++seq;
    let o = `<defs>
      <linearGradient id="${g}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset=".55" stop-color="${s.sky[1]}"/><stop offset="1" stop-color="${s.sky[2]}"/></linearGradient>
      <linearGradient id="${g}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sea[0]}"/><stop offset=".35" stop-color="${s.sea[1]}"/><stop offset="1" stop-color="${s.sea[2]}"/></linearGradient>
      <clipPath id="${g}c"><rect width="${W}" height="${HZ}"/></clipPath></defs>
      <rect width="${W}" height="${HZ + 2}" fill="url(#${g}a)"/>`;
    if (s.sun) {
      o += `<g clip-path="url(#${g}c)">` + C(560, HZ - 8, 56, K.sun);
      for (let y = HZ - 58; y < HZ; y += 9) o += L(498, y, 622, y, HI, 1.6, 'opacity=".5"');
      o += `</g>`;
      [[120, 60, 420, 13], [520, 38, 520, 10], [980, 74, 380, 12], [300, 112, 300, 8], [760, 120, 460, 9], [40, 150, 260, 6]].forEach(([x, y, w, h], i) => {
        o += P(`M${x},${y} q${w / 2},${-h} ${w},0 q${-w / 2},${h} ${-w},0Z`, K.cloud[i % 2 ? 0 : 1], null, 0, 'opacity=".62"');
      });
    }
    for (let y = 22; y < HZ - 8; y += 13) for (let x = -((y * 37) % 90); x < W; x += 210) o += L(x, y, x + 120 + ((y * 7) % 60), y, INK, 0.8, `opacity="${s.sun ? 0.1 : 0.05}"`);
    o += `<rect y="${HZ}" width="${W}" height="${H - HZ}" fill="url(#${g}b)"/>`;
    if (s.line) o += L(0, HZ, W, HZ, INK, 1.4, `opacity="${s.line}"`);
    if (s.sun) for (let i = 0; i < 9; i++) {
      const y = HZ + 6 + i * i * 1.9, w = 24 + i * 8;
      o += L(560 - w, y, 560 + w, y, i % 2 ? HI : K.road, 2 + i * 0.25, `opacity="${n(0.5 - i * 0.035)}" stroke-dasharray="${10 + i * 3} ${7 + i * 2}"`);
    }
    for (let i = s.sun ? 0 : 4; i < 17; i++) {
      const y = HZ + 9 + Math.pow(i, 1.72) * 3.05, len = 44 + i * 15, amp = (2 + i * 0.85) * (s.sun ? 1 : 0.6), start = -len * 3 - ((i * 53) % len);
      o += `<g class="wv" style="--len:${len}px;--dur:${n(13 + i * 1.4)}s;--dir:${i % 2 ? 1 : -1}">`;
      o += P(waveRow(start, W + len * 3, y + 2.5, len, amp), null, INK, 0.9 + i * 0.07, `opacity="${n(0.1 + i * 0.008)}"`);
      o += P(waveRow(start, W + len * 3, y, len, amp), null, HI, 1 + i * 0.16, `opacity="${n(0.42 + i * 0.022)}"`) + `</g>`;
    }
    return svg(o, 'l-sky');
  }

  /* ── THE PLACE: skerries, in three depths ───────────────────────────── */

  /* pts: the skyline, as [across 0–1, height 0–1]. Light comes from the left. */
  function rock(x, y, w, h, pts, tone) {
    const id = 'rk' + ++seq, at = ([a, b]) => [x + a * w, y - b * h];
    const line = [[0, 0], ...pts, [1, 0]].map(at);
    const outline = 'M' + line.map(([a, b]) => `${n(a)},${n(b)}`).join(' L') + ` q${n(-w * 0.25)},${n(h * 0.07)} ${n(-w * 0.5)},${n(h * 0.05)} t${n(-w * 0.5)},${n(-h * 0.05)}Z`;
    let o = `<defs><clipPath id="${id}"><path d="${outline}"/></clipPath></defs>` + P(outline, tone.body);
    let inner = '';
    /* each peak: a lit face to its left, engraved lines down its right */
    for (let i = 1; i < line.length - 1; i++) {
      const [px, py] = line[i - 1], [cx, cy] = line[i], [nx, ny] = line[i + 1];
      if (cy <= py && cy <= ny) {
        const drop = y - cy;
        inner += P(`M${n(cx)},${n(cy)} L${n(px)},${n(py)} L${n(px - w * 0.03)},${y + 6} L${n(cx - w * 0.02)},${y + 6} L${n(cx + w * 0.012)},${n(cy + drop * 0.55)}Z`, tone.lit);
        for (let k = 1; k <= 7; k++) inner += L(cx + k * w * 0.014, cy + drop * 0.05 * k, cx + k * w * 0.02 + w * 0.012, cy + drop * (0.42 + 0.07 * k), tone.line, tone.sw, 'opacity=".55"');
        /* white where the birds sit */
        inner += P(`M${n(cx - w * 0.035)},${n(cy + h * 0.06)} L${n(cx)},${n(cy - 2)} L${n(cx + w * 0.04)},${n(cy + h * 0.06)} l${n(-w * 0.014)},${n(h * 0.05)} l${n(-w * 0.012)},${n(-h * 0.035)} l${n(-w * 0.018)},${n(h * 0.07)} l${n(-w * 0.012)},${n(-h * 0.05)}Z`, HI, null, 0, `opacity="${tone.white}"`);
      }
    }
    inner += `<rect x="${n(x)}" y="${n(y - Math.min(14, h * 0.1))}" width="${n(w)}" height="${n(h * 0.2)}" fill="${INK}" opacity="${tone.wet}"/>`;
    o += `<g clip-path="url(#${id})">${inner}</g>` + P(outline, null, INK, tone.edge);
    const amp = Math.max(2, h * 0.035), len = Math.max(14, w * 0.09);
    o += P(waveRow(x - w * 0.05, x + w * 1.02, y + h * 0.03 + 2, len, amp), null, HI, tone.foam, 'opacity=".95"');
    o += P(waveRow(x - w * 0.1, x + w * 1.05, y + h * 0.07 + 6, len * 1.3, amp), null, HI, tone.foam * 0.6, 'opacity=".55"');
    return o;
  }

  const FAR = { get body() { return K.far[0]; }, get lit() { return K.far[1]; }, line: INK, sw: 0.8, white: 0.75, wet: 0.12, edge: 1.2, foam: 1.6 };
  const MID = { get body() { return K.mid[0]; }, get lit() { return K.mid[1]; }, line: INK, sw: 1.5, white: 0.85, wet: 0.4, edge: 2.4, foam: 3.4 };
  const NEAR = { get body() { return K.near[0]; }, get lit() { return K.near[1]; }, line: INK, sw: 2.2, white: 0.35, wet: 0.5, edge: 3, foam: 5 };

  const gull = (x, y, s) => P(`M${x},${y} q${6 * s},${-7 * s} ${12 * s},0 q${6 * s},${-7 * s} ${12 * s},0`, null, INK, 1.8 * s);

  const SKERRIES = {
    far() {
      let o = rock(330, HZ + 3, 170, 52, [[0.1, 0.3], [0.22, 0.75], [0.3, 0.6], [0.42, 1], [0.55, 0.5], [0.72, 0.62], [0.86, 0.25]], FAR);
      o += rock(1090, HZ + 3, 210, 74, [[0.08, 0.2], [0.2, 0.42], [0.3, 0.95], [0.38, 1], [0.44, 0.5], [0.6, 0.58], [0.74, 0.3], [0.9, 0.2]], FAR);
      o += rock(690, HZ + 2, 90, 17, [[0.15, 0.6], [0.35, 1], [0.6, 0.6], [0.8, 0.8]], FAR);
      return svg(o + gull(1130, 92, 0.8) + gull(1166, 104, 0.6) + gull(400, 112, 0.7), 'l-far');
    },
    mid() {
      let o = rock(1150, 372, 420, 190, [[0.06, 0.22], [0.15, 0.36], [0.24, 0.82], [0.31, 1], [0.38, 0.72], [0.47, 0.5], [0.58, 0.66], [0.66, 0.4], [0.8, 0.3], [0.92, 0.12]], MID);
      /* a sea cairn: someone marked this channel once */
      o += [[1424, 283, 26, 13], [1427, 271, 21, 12], [1429, 260, 16, 11], [1431, 250, 11, 10]].map(([x, y, w, h]) => `<rect x="${x - 10}" y="${y + 1}" width="${w}" height="${h}" rx="3" fill="${LO}" stroke="${INK}" stroke-width="2"/>`).join('');
      o += rock(40, 412, 330, 120, [[0.08, 0.3], [0.2, 0.55], [0.32, 0.45], [0.46, 0.9], [0.54, 1], [0.64, 0.55], [0.78, 0.4], [0.9, 0.18]], MID);
      return svg(o + gull(1232, 158, 1.1) + gull(1262, 142, 0.9), 'l-mid');
    },
    near() {
      let o = rock(-110, 612, 430, 128, [[0.2, 0.7], [0.34, 1], [0.44, 0.72], [0.58, 0.8], [0.7, 0.4], [0.86, 0.24]], NEAR);
      o += rock(1300, 618, 420, 150, [[0.1, 0.24], [0.24, 0.52], [0.36, 0.44], [0.5, 0.92], [0.62, 1], [0.76, 0.7]], NEAR);
      return svg(o, 'l-near');
    }
  };


  /* ── small things that stand in a place ─────────────────────────────── */

  function pine(x, y, h, tone) {
    const w = h * 0.42;
    let o = L(x, y, x, y - h * 0.3, INK, h * 0.05);
    [[0.12, 1, 0.42], [0.36, 0.78, 0.38], [0.6, 0.52, 0.4]].forEach(([b, k, t]) => {
      const by = y - h * b, ty = y - h * (b + t);
      o += P(`M${n(x)},${n(ty)} L${n(x + w * k * 0.5)},${n(by)} L${n(x - w * k * 0.5)},${n(by)}Z`, tone[0], INK, h * 0.018 + 0.5) + P(`M${n(x)},${n(ty)} L${n(x - w * k * 0.08)},${n(by)} L${n(x - w * k * 0.5)},${n(by)}Z`, tone[1]);
    });
    return o;
  }
  const reeds = (x, y, h, c) => { let o = ''; for (let i = 0; i < 7; i++) { const a = (i - 3) * h * 0.09, t = h * (0.7 + ((i * 37) % 30) / 100); o += P(`M${n(x + a * 0.5)},${y} q${n(a * 0.3)},${n(-t * 0.6)} ${n(a * 1.3)},${n(-t)}`, null, INK, h * 0.032) + (i % 2 ? L(x + a * 1.65, y - t * 0.8, x + a * 1.8, y - t, c, h * 0.075) : ''); } return o; };
  /* a longhouse, its back curved like a boat turned over */
  function house(x, y, w, h, lit) {
    let o = P(`M${x},${y} L${x},${y - h * 0.42} L${x + w},${y - h * 0.42} L${x + w},${y}Z`, WOOD, INK, 2.2);
    for (let i = 1; i < 7; i++) o += L(x + (w * i) / 7, y, x + (w * i) / 7, y - h * 0.4, INK, 1, 'opacity=".5"');
    o += `<rect x="${n(x + w * 0.42)}" y="${n(y - h * 0.34)}" width="${n(w * 0.13)}" height="${n(h * 0.34)}" fill="${INK}"/>`;
    o += P(`M${x - w * 0.05},${y - h * 0.38} L${x + w * 0.06},${y - h * 0.9} Q${x + w * 0.5},${y - h * 1.12} ${x + w * 0.94},${y - h * 0.9} L${x + w * 1.05},${y - h * 0.38}Z`, lit ? K.grass[1] : K.grass[0], INK, 2.4);
    for (let i = 1; i < 9; i++) o += L(x + (w * i) / 9, y - h * (0.93 + 0.07 * Math.sin((i / 9) * 3.14)), x + (w * i) / 9 - w * 0.012, y - h * 0.46, INK, 1.1, 'opacity=".35"');
    return o + L(x + w * 0.06, y - h * 0.9, x + w * 0.01, y - h * 1.12, INK, 3) + L(x + w * 0.94, y - h * 0.9, x + w * 0.99, y - h * 1.12, INK, 3);
  }
  const smoke = (x, y, s) => P(`M${x},${y} c${-14 * s},${-18 * s} ${16 * s},${-30 * s} ${2 * s},${-52 * s} c${-10 * s},${-16 * s} ${12 * s},${-26 * s} ${26 * s},${-34 * s}`, null, INK, 2.6 * s, 'opacity=".4" stroke-dasharray="9 7"');
  function boat(x, y, s) {
    return `<g transform="translate(${x},${y}) scale(${s})">` + P('M-52,-16 C-46,2 -26,9 0,9 C26,9 46,2 52,-16 L44,-13 C34,-3 16,0 0,0 C-16,0 -34,-3 -44,-13Z', INK) + P('M-40,-4 C-24,5 24,5 40,-4', null, VEL, 1.4, 'opacity=".55"') + L(0, 0, 0, -50, INK, 3) + L(0, -50, -44, -13, INK, 1) + L(0, -50, 44, -13, INK, 1) + '</g>' + P(waveRow(x - 50 * s, x + 50 * s, y + 9 * s, 16 * s, 3 * s), null, HI, 2.2);
  }
  const post = (x, y, h, w) => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${K.near[0]}" stroke="${INK}" stroke-width="2.4"/>` + L(x - w * 0.18, y - h + 6, x - w * 0.18, y - 6, K.near[1], w * 0.2) + `<ellipse cx="${x}" cy="${y - h}" rx="${w / 2}" ry="${w * 0.2}" fill="${WOOD}" stroke="${INK}" stroke-width="2.4"/>`;
  /* a low piece of land: any outline, shaded along its lower edge */
  const land = (d, fill, sw) => P(d, fill, INK, sw || 2.2);

  /* ── OPEN SEA: nothing but weather and water ────────────────────────── */

  function swell(x, y, w, h, tone, foam) {
    const id = 'sw' + ++seq, d = `M${x},${y} C${x + w * 0.2},${y - h * 0.15} ${x + w * 0.34},${y - h} ${x + w * 0.52},${y - h} C${x + w * 0.62},${y - h} ${x + w * 0.62},${y - h * 0.72} ${x + w * 0.7},${y - h * 0.5} C${x + w * 0.8},${y - h * 0.16} ${x + w * 0.9},${y} ${x + w},${y} Q${x + w * 0.5},${y + h * 0.3} ${x},${y}Z`;
    let o = `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>` + P(d, tone[0]) + `<g clip-path="url(#${id})">`;
    for (let i = 0; i < 7; i++) o += P(`M${x + w * (0.04 + i * 0.05)},${y + 8} C${x + w * (0.24 + i * 0.045)},${y - h * 0.12} ${x + w * (0.36 + i * 0.03)},${y - h * (0.86 - i * 0.1)} ${x + w * (0.53 + i * 0.012)},${y - h * (0.9 - i * 0.12)}`, null, i % 2 ? HI : tone[1], foam * (i % 2 ? 0.55 : 1), 'opacity=".7"');
    return o + `</g>` + P(d, null, INK, foam * 0.6) + P(`M${x + w * 0.3},${y - h * 0.62} C${x + w * 0.37},${y - h * 0.92} ${x + w * 0.44},${y - h * 1.03} ${x + w * 0.53},${y - h * 1.01} C${x + w * 0.61},${y - h * 0.98} ${x + w * 0.61},${y - h * 0.76} ${x + w * 0.655},${y - h * 0.62} q${-w * 0.03},${h * 0.02} ${-w * 0.045},${-h * 0.1} q${-w * 0.02},${h * 0.08} ${-w * 0.045},${-h * 0.08} q${-w * 0.03},${h * 0.08} ${-w * 0.05},${-h * 0.05} q${-w * 0.03},${h * 0.09} ${-w * 0.06},${h * 0.02} q${-w * 0.02},${h * 0.1} ${-w * 0.07},${h * 0.15}Z`, HI, INK, foam * 0.35) + P(waveRow(x - w * 0.02, x + w * 1.02, y + h * 0.06, w * 0.1, h * 0.05), null, HI, foam, 'opacity=".8"');
  }
  function cloudBank(x, y, w, puffs) {
    const id = 'cb' + ++seq;
    let d = `M${x},${y}`;
    puffs.forEach(([a, b, r]) => { d += ` A${n(r * w)},${n(r * w)} 0 0 1 ${n(x + a * w)},${n(y - b)}`; });
    d += `L${x + w},${y}Z`;
    let o = `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>` + P(d, K.cloud[0], INK, 1.6) + `<g clip-path="url(#${id})">`;
    for (let i = 0; i < 9; i++) o += L(x + w * 0.05 * (i % 3), y - 5 - i * 11, x + w * (1 - 0.06 * i), y - 5 - i * 11, INK, 1.1, 'opacity=".28"');
    return o + `</g>`;
  }
  const OPEN_SEA = {
    far() {
      let o = cloudBank(60, HZ, 470, [[0.1, 34, 0.09], [0.22, 78, 0.1], [0.4, 116, 0.12], [0.58, 96, 0.11], [0.72, 60, 0.1], [0.88, 36, 0.1], [1, 0, 0.09]]);
      o += cloudBank(1060, HZ, 500, [[0.08, 22, 0.08], [0.24, 48, 0.1], [0.4, 92, 0.12], [0.6, 128, 0.13], [0.76, 86, 0.11], [0.9, 40, 0.1], [1, 0, 0.08]]);
      for (let i = 0; i < 12; i++) o += L(1120 + i * 15, HZ - 26, 1096 + i * 15, HZ - 2, INK, 1.1, 'opacity=".35"');
      return svg(o, 'l-far');
    },
    mid() {
      let o = swell(1090, 352, 460, 62, [K.sea[2], K.sea[0]], 3) + swell(-60, 392, 480, 74, [K.sea[2], K.sea[0]], 3.4);
      return svg(o + gull(330, 120, 1.1) + gull(372, 98, 0.8) + gull(1084, 120, 0.9) + gull(270, 142, 0.7), 'l-mid');
    },
    near() { return svg(swell(-190, 600, 620, 120, [K.near[1], K.sea[1]], 5) + swell(1170, 606, 640, 132, [K.near[1], K.sea[1]], 5), 'l-near'); }
  };

  /* ── FJORD: walls on both sides, and home at the end of it ──────────── */

  const FJORD = {
    far() {
      let o = rock(620, HZ + 3, 460, 128, [[0.1, 0.4], [0.24, 0.8], [0.34, 0.62], [0.5, 1], [0.64, 0.66], [0.76, 0.84], [0.9, 0.4]], FAR);
      o += rock(330, HZ + 6, 420, 168, [[0.06, 0.8], [0.2, 1], [0.34, 0.74], [0.5, 0.82], [0.66, 0.5], [0.84, 0.24]], FAR);
      o += rock(960, HZ + 6, 440, 178, [[0.14, 0.26], [0.32, 0.56], [0.46, 0.8], [0.58, 0.7], [0.76, 1], [0.92, 0.8]], FAR);
      return svg(o, 'l-far');
    },
    mid() {
      let o = rock(-220, 300, 720, 330, [[0.1, 1], [0.34, 0.98], [0.46, 0.78], [0.58, 0.86], [0.7, 0.52], [0.82, 0.4], [0.93, 0.14]], MID);
      o += rock(1090, 292, 740, 330, [[0.07, 0.16], [0.17, 0.38], [0.29, 0.56], [0.39, 0.5], [0.5, 0.86], [0.62, 0.8], [0.78, 1], [0.92, 0.98]], MID);
      /* a waterfall down the left wall */
      o += P('M352,146 C346,176 356,200 348,232 C344,258 352,276 346,300 L366,300 C368,272 360,256 364,230 C370,200 360,176 364,150Z', HI, INK, 1.8) + P('M355,170 C352,200 360,220 354,262 M360,190 C358,220 362,244 358,284', null, K.sea[1], 1.8) + P(waveRow(322, 392, 304, 14, 5), null, HI, 4);
      /* a shelf of green, with one farm on it */
      o += land('M1128,298 C1150,276 1200,268 1260,270 C1310,272 1340,284 1352,298 C1290,308 1190,308 1128,298Z', K.grass[1]) + house(1196, 284, 74, 40) + smoke(1236, 246, 0.6);
      return svg(o + gull(470, 96, 0.9) + gull(504, 112, 0.7), 'l-mid');
    },
    near() {
      let o = rock(-330, 620, 590, 250, [[0.3, 1], [0.52, 0.94], [0.64, 0.7], [0.76, 0.56], [0.88, 0.24]], NEAR);
      return svg(o + rock(1350, 624, 560, 262, [[0.1, 0.22], [0.22, 0.52], [0.34, 0.62], [0.52, 0.94], [0.7, 1]], NEAR), 'l-near');
    }
  };

  /* ── RIVER MOUTH: low banks, pines and sandbars ─────────────────────── */

  const RIVER = {
    far() {
      let o = land(`M-10,${HZ + 4} L-10,150 C120,128 240,140 360,152 C470,160 560,172 640,${HZ - 4} L660,${HZ + 4}Z`, K.far[1], 1.4) + land(`M1610,${HZ + 4} L1610,140 C1480,124 1350,146 1240,154 C1130,162 1040,176 980,${HZ - 4} L960,${HZ + 4}Z`, K.far[1], 1.4);
      /* a ragged treeline, thinning out towards the river */
      const line = (x0, dir, count) => { for (let i = 0; i < count; i++) { const x = x0 + dir * (i * 21 + ((i * 29) % 13)), h = Math.max(11, 40 - i * 1.5 + ((i * 17) % 15) - 7); o += pine(x, HZ + 3, h, [K.far[0], K.mid[1]]); } };
      line(290, 1, 15); line(1330, -1, 15);
      return svg(o, 'l-far');
    },
    mid() {
      let o = land('M-20,330 L-20,214 C110,206 210,214 300,232 C380,248 440,262 470,276 C400,296 260,302 180,322 C110,338 40,344 -20,342Z', K.grass[1], 2.4) + P('M470,276 C400,296 260,302 180,322 C110,338 40,344 -20,342 L-20,354 C60,356 130,348 200,332 C280,314 420,304 470,276Z', K.mid[0], INK, 2);
      o += land('M1620,320 L1620,206 C1480,200 1360,214 1270,230 C1190,244 1130,256 1096,268 C1160,286 1280,292 1380,308 C1470,322 1560,330 1620,330Z', K.grass[1], 2.4) + P('M1096,268 C1160,286 1280,292 1380,308 C1470,322 1560,330 1620,330 L1620,342 C1540,342 1450,334 1366,320 C1270,304 1150,296 1096,268Z', K.mid[0], INK, 2);
      [[20, 262, 128], [74, 286, 118], [128, 252, 104], [186, 276, 110], [244, 258, 84], [300, 272, 78], [352, 268, 58], [398, 274, 46]].forEach(([x, y, h]) => { o += pine(x, y, h, [K.mid[0], K.grass[0]]); });
      [[1150, 270, 48], [1196, 270, 62], [1250, 268, 84], [1304, 284, 92], [1360, 262, 112], [1424, 292, 120], [1490, 270, 128], [1556, 296, 138]].forEach(([x, y, h]) => { o += pine(x, y, h, [K.mid[0], K.grass[0]]); });
      /* sandbars where the river meets the sea */
      [[520, 322, 150, 11], [960, 306, 120, 9], [1110, 392, 230, 15], [250, 420, 220, 15]].forEach(([x, y, w, h]) => { o += P(`M${x},${y} q${w * 0.3},${-h} ${w * 0.6},${-h * 0.5} t${w * 0.4},${h * 0.5} q${-w * 0.5},${h * 0.9} ${-w},0Z`, K.ground[1], INK, 1.8) + P(waveRow(x - 8, x + w + 8, y + h * 0.8, 20, 3), null, HI, 2.4); });
      return svg(o, 'l-mid');
    },
    near() {
      let o = land('M-10,600 L-10,470 C90,476 190,508 262,556 C290,574 300,590 306,600Z', K.near[1], 3) + land('M1610,600 L1610,460 C1500,466 1400,500 1330,548 C1300,568 1288,586 1284,600Z', K.near[1], 3);
      [[30, 540, 150], [96, 560, 130], [168, 580, 112], [232, 596, 84]].forEach(([x, y, h]) => { o += reeds(x, y, h, K.ground[0]); });
      [[1562, 540, 156], [1494, 560, 134], [1422, 580, 112], [1358, 596, 84]].forEach(([x, y, h]) => { o += reeds(x, y, h, K.ground[0]); });
      return svg(o, 'l-near');
    }
  };

  /* ── HARBOUR: houses, jetties and moored boats ──────────────────────── */

  function jetty(x0, x1, y, h) {
    let o = '';
    for (let x = x0 + 14; x < x1; x += 46) o += `<rect x="${x}" y="${y}" width="9" height="${h}" fill="${INK}"/>`;
    o += `<rect x="${x0}" y="${y - 9}" width="${x1 - x0}" height="14" fill="${WOOD}" stroke="${INK}" stroke-width="2.4"/>`;
    for (let x = x0 + 16; x < x1; x += 16) o += L(x, y - 8, x, y + 4, INK, 1, 'opacity=".5"');
    return o + P(waveRow(x0 - 6, x1 + 10, y + h, 22, 4), null, HI, 3);
  }
  const HARBOUR = {
    far() {
      let o = land(`M200,${HZ + 3} C320,150 460,128 600,136 C760,142 880,120 1010,124 C1160,130 1300,146 1420,${HZ + 3}Z`, K.far[1], 1.4) + P(`M420,${HZ - 40} C520,150 640,152 720,160 M860,150 C960,140 1060,146 1150,158`, null, INK, 1, 'opacity=".35"');
      [[430, 62, 30], [506, 50, 26], [1010, 54, 28], [1080, 70, 34], [1166, 52, 26]].forEach(([x, w, h]) => { o += house(x, HZ + 2, w, h, true); });
      return svg(o + smoke(470, 150, 0.6) + smoke(1118, 146, 0.7), 'l-far');
    },
    mid() {
      let o = land('M-20,350 L-20,226 C80,216 180,222 260,238 C312,250 344,276 352,306 L352,338 C240,348 100,352 -20,350Z', K.grass[1], 2.4) + P('M352,306 L352,342 C240,352 100,356 -20,354 L-20,322 C110,326 250,322 352,306Z', K.mid[1], INK, 2.2);
      for (let i = 0; i < 9; i++) o += L(10 + i * 40, 326 - Math.max(0, i - 4) * 2.4, 6 + i * 40, 350, INK, 1.4, 'opacity=".6"');
      o += house(24, 300, 156, 86) + house(206, 296, 112, 62, true) + smoke(110, 206, 1) + smoke(262, 230, 0.7) + jetty(340, 540, 330, 26) + boat(452, 382, 0.92);
      o += land('M1620,340 L1620,212 C1520,204 1420,214 1340,232 C1290,246 1268,268 1262,296 L1262,326 C1380,336 1500,342 1620,340Z', K.grass[1], 2.4) + P('M1262,296 L1262,330 C1380,342 1500,348 1620,346 L1620,312 C1500,318 1370,312 1262,296Z', K.mid[1], INK, 2.2);
      /* a boathouse, open to the water, and a rack of drying fish */
      o += P('M1392,302 L1392,250 L1470,204 L1548,250 L1548,302Z', K.mid[0], INK, 3) + P('M1420,302 L1420,262 Q1470,226 1520,262 L1520,302Z', INK) + P('M1380,256 L1470,200 L1560,256', null, INK, 7) + P('M1450,300 C1456,276 1484,276 1490,300Z', WOOD, INK, 2);
      o += L(1288, 296, 1288, 250, INK, 4) + L(1364, 300, 1364, 250, INK, 4) + L(1280, 254, 1372, 254, INK, 3.4);
      for (let i = 0; i < 6; i++) o += P(`M${1296 + i * 12},255 q5,12 0,24 q-5,-12 0,-24Z`, HI, INK, 1.3);
      o += jetty(1080, 1272, 322, 24) + boat(1150, 372, 0.86);
      return svg(o + gull(560, 250, 0.9) + gull(1060, 236, 0.8), 'l-mid');
    },
    near() {
      let o = post(58, 610, 170, 44) + post(168, 616, 126, 40) + post(1546, 610, 176, 46) + post(1438, 616, 128, 40);
      o += P('M58,470 C90,520 140,530 168,512 M1546,466 C1512,520 1464,530 1438,510', null, INK, 9) + P('M58,470 C90,520 140,530 168,512 M1546,466 C1512,520 1464,530 1438,510', null, WOOD, 5, 'stroke-dasharray="6 5"');
      [[58, 478, 26], [1546, 474, 27]].forEach(([x, y, r]) => { o += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="8" fill="none" stroke="${INK}" stroke-width="11"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="8" fill="none" stroke="${WOOD}" stroke-width="6"/>`; });
      return svg(o + P(waveRow(20, 210, 584, 34, 6) + waveRow(1400, 1600, 584, 34, 6), null, HI, 4.4), 'l-near');
    }
  };

  /* ── LONG BEACH: sand, surf and old ribs ────────────────────────────── */

  const BEACH = {
    far() {
      let o = land(`M1610,${HZ + 6} L1610,84 C1530,72 1480,104 1424,116 C1370,126 1336,110 1284,132 C1224,154 1180,150 1120,168 C1080,180 1050,186 1010,${HZ + 1} L1010,${HZ + 6}Z`, K.ground[0], 1.8);
      o += P('M1610,110 C1550,96 1500,130 1444,138 C1390,144 1350,136 1300,152 C1250,166 1200,166 1140,177', null, INK, 1.2, 'opacity=".4"') + P('M1590,146 C1520,146 1470,160 1410,164 C1350,168 1290,168 1230,178', null, INK, 1, 'opacity=".35"');
      for (let i = 0; i < 19; i++) { const x = 1296 + i * 17, y = 126 - i * 1.9 - Math.sin(i * 0.6) * 8; for (let k = -1; k < 2; k++) o += P(`M${x},${n(y)} q${k * 3},${-9} ${k * 7},${-15 - (i % 3) * 3}`, null, K.grass[0], 2.2); }
      return svg(o, 'l-far');
    },
    mid() {
      const edge = 'C1500,366 1420,330 1330,296 C1230,258 1130,222 1010,196';
      let o = P(`M1620,410 ${edge} L1010,${HZ} L1620,${HZ + 2}Z`, K.ground[1]) + P(`M1620,410 ${edge}`, null, INK, 2);
      o += P('M1600,246 C1530,242 1460,230 1390,220 M1600,336 C1540,322 1500,300 1450,280 M1330,226 C1280,216 1230,210 1180,204', null, INK, 1.3, 'opacity=".32"');
      /* lines of surf, running in along the whole beach */
      [[0, 7], [24, 5], [54, 3.6], [90, 2.6]].forEach(([d, w], i) => { o += P(`M1620,${420 + d * 1.4} C1500,${376 + d * 1.2} 1420,${338 + d * 1.05} 1330,${302 + d * 0.9} C1230,${263 + d * 0.7} 1130,${225 + d * 0.42} ${1010 - i * 46},${198 + d * 0.14}`, null, HI, w, `opacity="${n(1 - i * 0.17)}"${i ? ` stroke-dasharray="${70 - i * 9} ${8 + i * 8}"` : ''}`); });
      /* the ribs of an old ship, and a standing stone */
      o += `<g transform="translate(120,-2) scale(.96)">` + P('M1236,268 C1290,296 1390,308 1470,296', null, INK, 8);
      [[1252, 58], [1284, 72], [1318, 80], [1354, 78], [1390, 66], [1426, 48]].forEach(([x, h], i) => { o += P(`M${x},${n(282 + Math.sin(i / 1.7) * 12)} c${-16},${n(-h * 0.4)} ${-12},${n(-h * 0.8)} ${6},${-h}`, null, INK, 7.4 - i * 0.4) + P(`M${x + 14},${n(286 + Math.sin(i / 1.7) * 12)} c${20},${n(-h * 0.3)} ${20},${n(-h * 0.6)} ${8},${n(-h * 0.78)}`, null, K.mid[1], 5); });
      o += `</g>`;
      o += `<g transform="translate(-282,-24) scale(.98)">` + P('M1526,262 L1520,176 C1524,160 1546,156 1556,170 L1562,264Z', K.mid[1], INK, 3) + P('M1532,184 L1536,250 M1536,196 l12,8 M1537,212 l12,-7 M1538,226 l12,8', null, MAD, 2.8) + `</g>`;
      return svg(o + gull(1090, 130, 0.9) + gull(1128, 144, 0.7) + gull(300, 130, 0.9), 'l-mid');
    },
    near() {
      let o = land('M1620,600 L1620,470 C1540,486 1430,520 1352,566 C1330,580 1322,592 1318,600Z', K.ground[0], 3) + P('M1620,462 C1530,478 1418,512 1338,560 C1316,576 1306,590 1302,602', null, HI, 9);
      o += P('M1440,584 C1480,552 1530,556 1600,532 M1500,560 C1506,540 1520,532 1532,528', null, INK, 15) + P('M1440,584 C1480,552 1530,556 1600,532 M1500,560 C1506,540 1520,532 1532,528', null, WOOD, 8);
      return svg(o + swell(-200, 600, 600, 104, [K.near[1], K.sea[1]], 5), 'l-near');
    }
  };

  const PLACES = {
    'open-sea': ['Open sea', OPEN_SEA], skerries: ['Skerries', SKERRIES], fjord: ['Fjord', FJORD],
    'river-mouth': ['River mouth', RIVER], harbour: ['Harbour', HARBOUR], 'long-beach': ['Long beach', BEACH]
  };
  /* one whole view: sky, place, what is ahead, your deck. ahead and deck are HTML. */
  function view(id, palette, ahead, deck) {
    const p = typeof id === 'string' ? PLACES[id][1] : id;
    K = PALETTES[palette] || PALETTES.day;
    const html = sky('clear') + p.far() + p.mid() + (ahead || '') + (deck || '') + p.near();
    K = PALETTES.day;
    return html;
  }

  /* fog lies between the depths, so the far things go first */
  function fog(depth) {
    const set = {
      far: { y: 96, h: 150, o: 0.86, rows: [[-80, 176, 900, 46], [640, 196, 1100, 40]] },
      mid: { y: 200, h: 170, o: 0.62, rows: [[-200, 262, 1000, 40], [720, 306, 1150, 46]] },
      near: { y: 330, h: 170, o: 0.3, rows: [[180, 420, 1300, 44]] }
    }[depth];
    let o = `<defs><linearGradient id="fg-${depth}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6d5c6" stop-opacity="0"/><stop offset=".45" stop-color="#d9d8ca" stop-opacity="${set.o}"/><stop offset="1" stop-color="#d6d5c6" stop-opacity="0"/></linearGradient></defs>
      <rect y="${set.y}" width="${W}" height="${set.h}" fill="url(#fg-${depth})"/>`;
    set.rows.forEach(([x, y, w, h], i) => {
      o += `<g class="fogrow" style="--d:${26 + i * 9}s">` + P(`M${x},${y} q${w * 0.2},${-h} ${w * 0.45},${-h * 0.35} t${w * 0.55},${h * 0.2} q${-w * 0.2},${h * 0.9} ${-w * 0.5},${h * 0.45} t${-w * 0.5},${-h * 0.3}Z`, '#e4e2d4', null, 0, `opacity="${set.o * 0.62}"`);
      for (let k = 0; k < 4; k++) o += L(x + w * (0.12 + k * 0.2), y - h * 0.1 + k * 5, x + w * (0.27 + k * 0.2), y - h * 0.1 + k * 5, '#8d9488', 1.4, 'opacity=".45"');
      o += `</g>`;
    });
    return svg(o, 'l-fog l-fog--' + depth);
  }

  /* ── WHAT IS AHEAD OF YOU, WHEN IT IS NOT AN ENEMY ──────────────────── */

  function wreck() {
    let o = rock(560, 334, 540, 66, [[0.04, 0.3], [0.12, 0.62], [0.21, 0.5], [0.31, 0.72], [0.45, 0.6], [0.575, 0.78], [0.66, 1], [0.73, 0.7], [0.79, 0.38], [0.96, 0.32]], MID);
    /* a trading ship, broken-backed on the stone */
    o += `<g transform="translate(596,150) rotate(-7 120 120)">`;
    o += L(150, 128, 206, 8, INK, 7) + L(150, 128, 206, 8, WOOD, 2.6) + L(206, 8, 262, 66, INK, 5);
    o += P('M178,64 C206,78 236,72 262,66 C258,96 236,112 214,104 L204,122 L192,100 L182,112Z', HI, INK, 2.4) + P('M200,74 L196,98 M222,76 L220,104 M242,72 L240,102', null, MAD, 6);
    o += P('M0,96 C10,128 44,150 96,154 L128,152 L120,134 L136,128 L126,110 C80,112 40,108 18,88Z', INK);
    o += P('M162,150 L150,136 L164,126 L156,110 C206,110 246,104 274,74 L290,70 C284,116 246,146 196,152Z', INK);
    o += P('M14,106 C44,128 84,130 122,126 M170,128 C214,126 252,114 278,88', null, VEL, 1.8, 'opacity=".55"') + P('M24,120 C52,138 88,142 120,140 M172,140 C210,138 244,128 270,106', null, VEL, 1.4, 'opacity=".45"');
    [34, 56, 78, 100].forEach((x) => { o += L(x, 112, x + 2, 90, INK, 4); });
    o += L(126, 112, 140, 98, WOOD, 4) + L(158, 112, 148, 96, WOOD, 4) + `</g>`;
    /* loose cargo in the water */
    o += `<g transform="rotate(-12 540 356)"><rect x="522" y="344" width="34" height="22" fill="${WOOD}" stroke="${INK}" stroke-width="2.4"/>` + L(522, 352, 556, 352, INK, 1.6) + `</g>`;
    o += `<ellipse cx="640" cy="374" rx="17" ry="11" fill="${WOOD}" stroke="${INK}" stroke-width="2.4"/>` + L(630, 366, 630, 383, INK, 1.6) + L(650, 366, 650, 383, INK, 1.6);
    o += P(waveRow(505, 580, 370, 18, 4) + waveRow(612, 680, 386, 18, 4), null, HI, 2.6);
    /* the man who waves */
    o += P('M912,274 C908,252 910,240 920,232 C932,240 936,254 934,276Z', MAD, INK, 2.2) + C(921, 223, 7.5, '#d8c69c', INK, 2) + P('M913,221 q8,-13 17,0Z', INK);
    o += L(928, 240, 948, 212, INK, 4) + P('M948,212 q14,-14 30,-4 q-6,10 4,18 q-18,4 -34,-6Z', HI, INK, 2.2) + L(914, 242, 904, 256, INK, 4);
    /* a second boat, hauled up dry on the ledge */
    o += `<g transform="translate(8,-9)">` + P('M968,300 C974,318 1000,324 1030,320 C1050,317 1064,306 1070,288 C1060,300 1044,306 1022,306 C1000,308 982,306 968,300Z', INK) + P('M978,309 C1004,316 1040,312 1062,300', null, VEL, 1.5, 'opacity=".6"');
    o += L(1000, 306, 1022, 286, INK, 2.6) + L(1010, 307, 1034, 288, INK, 2.6) + `</g>`;
    return svg(o, 'l-ahead');
  }

  /* ── THE SAGA PAGE: one full picture ────────────────────────────────── */

  function serpent() {
    const w = 740, h = 730, hz = 262;
    let o = `<defs><clipPath id="pgC"><rect width="${w}" height="${h}"/></clipPath><clipPath id="pgS"><rect width="${w}" height="${hz}"/></clipPath>
      <linearGradient id="pgW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb0a4"/><stop offset="1" stop-color="#355b53"/></linearGradient></defs><g clip-path="url(#pgC)">
      <rect width="${w}" height="${h}" fill="${HI}"/>`;
    o += `<g clip-path="url(#pgS)">` + C(462, 246, 150, MAD);
    for (let y = 100; y < hz; y += 11) o += L(300, y, 624, y, HI, 1.8, 'opacity=".5"');
    o += `</g>`;
    for (let y = 16; y < hz; y += 12) o += L((y * 13) % 60 - 30, y, 150 + ((y * 17) % 90), y, INK, 0.9, 'opacity=".2"') + L(610 + ((y * 7) % 50), y, 780, y, INK, 0.9, 'opacity=".2"');
    o += `<rect y="${hz}" width="${w}" height="${h - hz}" fill="url(#pgW)"/>` + L(0, hz, w, hz, INK, 2);

    /* a coil: an arch of scaled back rising out of the water and going under again */
    const coil = (x, y, r, t) => {
      const id = 'cl' + ++seq, ri = r - t;
      const ring = `M${x - r},${y} A${r},${r * 1.05} 0 0 1 ${x + r},${y} L${x + ri},${y} A${ri},${ri * 1.02} 0 0 0 ${x - ri},${y}Z`;
      let c = `<defs><clipPath id="${id}"><path d="${ring}"/></clipPath></defs>` + P(ring, '#26332f') + `<g clip-path="url(#${id})">`;
      for (let a = 0; a <= 180; a += 9) {
        const q = (a * Math.PI) / 180, cs = Math.cos(q), sn = Math.sin(q);
        for (let k = 0; k < 4; k++) {
          const rr = ri + t * (0.36 + k * 0.2), q2 = q + (k % 2 ? 0.078 : 0), s = t * 0.17;
          c += C(n(x - Math.cos(q2) * rr), n(y - Math.sin(q2) * rr * 1.04), n(s), k > 2 ? '#7f9a8f' : '#4e6a61', INK, 1.4);
        }
        c += L(x - cs * ri, y - sn * ri * 1.02, x - cs * (ri + t * 0.26), y - sn * (ri + t * 0.26) * 1.02, HI, 2, 'opacity=".75"');
      }
      c += `</g>` + P(ring, null, INK, 3.6);
      for (let a = 24; a <= 156; a += 12) { const q = (a * Math.PI) / 180, b = q + 0.07; c += P(`M${n(x - Math.cos(q) * r)},${n(y - Math.sin(q) * r * 1.05)} L${n(x - Math.cos(b) * (r + t * 0.34))},${n(y - Math.sin(b) * (r + t * 0.34) * 1.05)} L${n(x - Math.cos(q + 0.13) * r)},${n(y - Math.sin(q + 0.13) * r * 1.05)}Z`, INK); }
      const foam = (fx) => P(waveRow(fx - t * 0.9, fx + t * 0.9, y + 3, t * 0.36, t * 0.12), null, HI, 4.4) + P(waveRow(fx - t * 1.3, fx + t * 1.2, y + 12, t * 0.44, t * 0.1), null, HI, 2.4, 'opacity=".6"');
      return c + foam(x - r + t / 2) + foam(x + r - t / 2);
    };
    const rows = (y0, y1) => { let q = ''; for (let y = y0, i = 0; y < y1; y += 15 + i * 2.4, i++) q += P(waveRow(-60 - i * 17, w + 90, y, 40 + (y - hz) * 0.26, 2.4 + (y - hz) * 0.022), null, HI, 1.3 + (y - hz) * 0.005, 'opacity=".55"'); return q; };
    o += rows(hz + 12, 380) + coil(610, 330, 96, 40) + coil(150, 352, 130, 52);
    o += rows(388, 520);
    /* your ship, small, between them */
    o += `<g transform="translate(392,424)">` + L(0, -4, 0, -78, INK, 3.4) + P('M-36,-74 C-41,-52 -39,-36 -32,-20 C-10,-15 10,-15 32,-20 C39,-36 41,-52 36,-74Z', HI, INK, 2.4) + L(-14, -71, -13, -19, GRN, 6) + L(14, -71, 13, -19, GRN, 6) + L(-40, -75, 40, -75, INK, 4)
      + P('M-78,-28 C-74,-6 -54,7 -36,9 L36,9 C54,7 72,-6 76,-28 L68,-28 C60,-12 42,-4 0,-3 C-42,-4 -60,-12 -67,-30 C-67,-43 -74,-49 -82,-45 C-76,-45 -74,-38 -78,-28Z', INK);
    for (let i = -3; i <= 3; i++) o += C(i * 16, -1 - Math.abs(i) * 1.6, 5.6, i % 2 ? GRN : HI, INK, 1.6);
    o += P(waveRow(-78, 78, 11, 17, 3.4), null, HI, 3) + `</g>`;
    /* the eye, just under the surface */
    o += rows(530, h + 10);
    o += `<g transform="translate(410,620)">` + P('M-190,14 C-120,-62 110,-70 196,6 C120,64 -110,72 -190,14Z', '#1c2a26', INK, 4);
    for (let i = 0; i < 9; i++) o += P(`M${-150 + i * 36},${-30 - Math.sin(i / 2.6) * 22} q18,-20 36,0`, null, '#6d897e', 2.4);
    o += P('M-104,10 C-60,-36 56,-38 108,6 C60,42 -58,46 -104,10Z', '#d9a24e', INK, 4) + P('M2,-27 C20,-8 20,20 2,34 C-14,20 -14,-8 2,-27Z', INK);
    for (let i = 0; i < 12; i++) { const a = i * 0.5236; o += L(2 + Math.cos(a) * 24, 4 + Math.sin(a) * 15, 2 + Math.cos(a) * 44, 4 + Math.sin(a) * 23, MAD, 2.4); }
    o += C(-18, -10, 6, HI) + `</g>`;
    [[150, 566, 130], [470, 552, 190], [70, 650, 100], [560, 690, 150], [230, 704, 120]].forEach(([x, y, l]) => { o += P(waveRow(x, x + l, y, 34, 5), null, HI, 3, 'opacity=".85"'); });
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A longship between the coils of a sea serpent, with its eye under the water">${o}</g></svg>`;
  }

  /* the drawing tools, for places that live in a file of their own (the raids) */
  const kit = { INK, MAD, GRN, VEL, HI, LO, WOOD, W, H, HZ, n, P, L, C, svg, waveRow, land, pine, reeds, jetty, boat, smoke, gull, get K() { return K; } };
  root.PLACES = { list: PLACES, kit, view, sky, skerries: SKERRIES, fog, wreck, serpent };
})(window);
