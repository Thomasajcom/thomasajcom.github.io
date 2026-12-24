/* COPIED, not original: this is play/js/art.js from the test fight (pull request
 * #34, branch fable-test-fight), unchanged below this note. The place study draws
 * its ships and deck with it so both show the same fight. When the test fight is
 * merged, delete this file and point place-study.html at the original.
 */
/* Viking Voyage — the test fight: every drawing, as SVG.
 *
 * Three inks on bone, as in the card system: ink, madder, sea-green.
 * Nothing here is final art. The captains have emblems, not faces, because
 * their portraits are still an open question in the GDD.
 */
(function (root) {
  const VV = (root.VV = root.VV || {});

  const INK = '#14100c', MAD = '#9e2b25', GRN = '#3e6b63', VEL = '#e3d8be', HI = '#efe6d1', LO = '#cabd9d';
  const SEA = '#8fb0a4', SEA2 = '#5f8c80', WOOD = '#d5c49c', OCH = '#96662a';

  const P = (d, fill, stroke, sw, extra) =>
    `<path d="${d}" fill="${fill || 'none'}" stroke="${stroke || 'none'}" stroke-width="${sw || 0}" stroke-linecap="round" stroke-linejoin="round" ${extra || ''}/>`;
  const C = (x, y, r, fill, stroke, sw) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || 'none'}" stroke="${stroke || 'none'}" stroke-width="${sw || 0}"/>`;
  const L = (x1, y1, x2, y2, stroke, sw, extra) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke || INK}" stroke-width="${sw || 1.5}" stroke-linecap="round" ${extra || ''}/>`;
  const n = (v) => Math.round(v * 10) / 10;

  /* A row of small waves from x0 to x1. */
  function waveRow(x0, x1, y, len, amp) {
    let d = `M${n(x0)},${n(y)}`;
    for (let x = x0; x < x1; x += len) d += ` q${n(len / 4)},${n(-amp)} ${n(len / 2)},0 t${n(len / 2)},0`;
    return d;
  }

  function bez(p0, p1, p2, p3, t) {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
    ];
  }

  /* ═══════════════════════════ THE SEA ═══════════════════════════ */

  function sea() {
    const W = 1600, H = 590, HZ = 190;
    let o = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d2bb"/><stop offset=".55" stop-color="${HI}"/><stop offset="1" stop-color="#f3ebd8"/></linearGradient>
        <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c4b8"/><stop offset=".35" stop-color="${SEA}"/><stop offset="1" stop-color="#4f7c71"/></linearGradient>
        <radialGradient id="sunG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#b8402f"/><stop offset="1" stop-color="${MAD}"/></radialGradient>
        <clipPath id="skyClip"><rect x="0" y="0" width="${W}" height="${HZ}"/></clipPath>
      </defs>
      <rect width="${W}" height="${HZ + 2}" fill="url(#skyG)"/>`;

    /* a low sun, cut by the horizon, scored with engraver's lines */
    o += `<g clip-path="url(#skyClip)"><circle cx="1190" cy="${HZ - 6}" r="62" fill="url(#sunG)"/>`;
    for (let y = HZ - 60; y < HZ; y += 9) o += L(1120, y, 1260, y, HI, 1.6, 'opacity=".5"');
    o += `</g>`;

    /* cloud streaks */
    const clouds = [[120, 60, 420, 13], [520, 38, 520, 10], [980, 74, 380, 12], [1280, 46, 300, 9], [300, 112, 300, 8], [760, 120, 460, 9], [1340, 118, 240, 7], [40, 150, 260, 6]];
    clouds.forEach(([x, y, w, h], i) => {
      o += P(`M${x},${y} q${w / 2},${-h} ${w},0 q${-w / 2},${h} ${-w},0Z`, i % 2 ? '#c5cbb9' : '#b6c0b0', null, 0, 'opacity=".62"');
    });
    /* hatching across the sky */
    for (let y = 22; y < HZ - 8; y += 13) {
      const off = (y * 37) % 90;
      for (let x = -off; x < W; x += 210) o += L(x, y, x + 120 + ((y * 7) % 60), y, INK, 0.8, 'opacity=".1"');
    }
    /* skerries on the horizon */
    o += P(`M0,${HZ} L0,${HZ - 14} L40,${HZ - 22} L88,${HZ - 12} L130,${HZ - 30} L190,${HZ - 34} L236,${HZ - 18} L300,${HZ - 10} L372,${HZ - 14} L420,${HZ}Z`, '#58786f', INK, 1.2);
    o += P(`M1420,${HZ} L1452,${HZ - 12} L1500,${HZ - 20} L1548,${HZ - 9} L1600,${HZ - 14} L1600,${HZ}Z`, '#58786f', INK, 1.2);
    /* gulls */
    [[420, 84, 1], [470, 70, 0.7], [1010, 132, 0.8]].forEach(([x, y, s]) => {
      o += P(`M${x},${y} q${6 * s},${-7 * s} ${12 * s},0 q${6 * s},${-7 * s} ${12 * s},0`, null, INK, 1.6);
    });

    o += `<rect y="${HZ}" width="${W}" height="${H - HZ}" fill="url(#seaG)"/>`;
    o += L(0, HZ, W, HZ, INK, 1.4, 'opacity=".7"');
    /* the sun's road on the water */
    for (let i = 0; i < 9; i++) {
      const y = HZ + 6 + i * i * 1.9, w = 26 + i * 9;
      o += L(1190 - w, y, 1190 + w, y, i % 2 ? HI : '#c9735f', 2 + i * 0.25, `opacity="${0.5 - i * 0.035}" stroke-dasharray="${10 + i * 3} ${7 + i * 2}"`);
    }

    /* waves: rows that grow and drift faster as they come nearer */
    for (let i = 0; i < 17; i++) {
      const y = HZ + 9 + Math.pow(i, 1.72) * 3.05;
      const len = 44 + i * 15, amp = 2 + i * 0.85;
      const start = -len * 3 - ((i * 53) % len);
      o += `<g class="wv" style="--len:${len}px;--dur:${n(13 + i * 1.4)}s;--dir:${i % 2 ? 1 : -1}">`;
      o += P(waveRow(start, W + len * 3, y + 2.5 + i * 0.12, len, amp), null, INK, 0.9 + i * 0.07, `opacity="${n(0.1 + i * 0.008)}"`);
      o += P(waveRow(start, W + len * 3, y, len, amp), null, HI, 1 + i * 0.16, `opacity="${n(0.42 + i * 0.022)}"`);
      o += `</g>`;
    }
    return o + `</svg>`;
  }

  /* ═══════════════════════ THE ENEMY SHIP, BROADSIDE ═══════════════════════
     One drawing, 600×420, prow to the left, waterline at y=330. The classes
     on its parts let the page show each area's state. */

  const SHEER_A = [[84, 196], [108, 262], [176, 290], [300, 292]];
  const SHEER_B = [[300, 292], [442, 288], [506, 250], [522, 204]];
  function sheer(t) {
    return t < 0.5 ? bez(SHEER_A[0], SHEER_A[1], SHEER_A[2], SHEER_A[3], t * 2) : bez(SHEER_B[0], SHEER_B[1], SHEER_B[2], SHEER_B[3], (t - 0.5) * 2);
  }

  function sailFill(look, clipId) {
    let o = '';
    if (look === 'stripes') {
      for (let x = 184; x < 420; x += 39) o += `<rect x="${x}" y="70" width="19.5" height="190" fill="${MAD}"/>`;
    } else if (look === 'diamonds') {
      for (let x = 60; x < 560; x += 34) {
        o += L(x, 70, x + 190, 260, MAD, 5);
        o += L(x + 190, 70, x, 260, MAD, 5);
      }
    } else {
      o += `<rect x="170" y="70" width="260" height="190" fill="${MAD}"/>`;
      o += C(300, 156, 34, 'none', HI, 7) + C(300, 156, 9, HI);
      o += L(300, 112, 300, 200, HI, 5) + L(256, 156, 344, 156, HI, 5);
    }
    return `<g clip-path="url(#${clipId})">${o}</g>`;
  }

  let shipSeq = 0;
  function ship(look) {
    look = look || 'stripes';
    const id = 'sh' + ++shipSeq;
    const SAIL = 'M184,78 C177,130 180,190 196,236 C260,250 340,250 404,236 C420,190 423,130 416,78 Z';
    const TORN = 'M184,78 C178,130 182,170 190,204 L206,186 L214,226 L232,194 L246,238 L262,204 L280,246 L300,208 L318,242 L336,198 L352,234 L370,194 L388,228 L402,188 C418,160 421,120 416,78 Z M244,118 l22,10 l-8,26 l-24,-10 Z M338,134 l26,-8 l9,28 l-28,8 Z M286,176 l14,-4 l5,15 l-15,5 Z';
    let o = `<svg class="ship ship--${look}" viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id="${id}a"><path d="${SAIL}"/></clipPath>
        <clipPath id="${id}b"><path d="${TORN}" clip-rule="evenodd"/></clipPath>
      </defs><g class="ship-body">`;

    /* standing rigging */
    o += `<g class="p-rig">` + L(300, 50, 78, 150, INK, 1.4) + L(300, 50, 536, 160, INK, 1.4) + L(300, 50, 232, 288, INK, 1.2) + L(300, 50, 368, 288, INK, 1.2) + `</g>`;
    /* mast */
    o += `<rect x="296" y="44" width="8" height="250" fill="${INK}"/>` + P('M300,44 l16,-7 l-16,-7Z', MAD);

    /* sail — sound */
    o += `<g class="p-sail p-sail--sound"><path d="${SAIL}" fill="${HI}"/>${sailFill(look, id + 'a')}`;
    o += P(SAIL, null, INK, 3);
    for (let x = 223; x < 400; x += 39) o += P(`M${x},80 C${x - 3},140 ${x - 2},190 ${x + 2},240`, null, INK, 0.8, 'opacity=".35"');
    o += `<rect x="172" y="70" width="256" height="8" rx="4" fill="${INK}"/></g>`;
    /* sail — damaged: ragged, with holes */
    o += `<g class="p-sail p-sail--damaged"><path d="${TORN}" fill="${HI}" fill-rule="evenodd"/>${sailFill(look, id + 'b')}`;
    o += P(TORN, null, INK, 2.6, 'fill-rule="evenodd"');
    o += `<rect x="172" y="70" width="256" height="8" rx="4" fill="${INK}" transform="rotate(-3 300 74)"/></g>`;
    /* sail — disabled: the yard is down across the deck */
    o += `<g class="p-sail p-sail--disabled">`;
    o += P('M196,262 C232,232 262,270 300,250 C338,232 372,270 410,262 L404,290 L204,290 Z', HI, INK, 2.6);
    o += P('M222,262 l10,22 M262,258 l8,28 M318,252 l6,34 M362,256 l10,30', null, MAD, 7);
    o += `<rect x="176" y="246" width="250" height="8" rx="4" fill="${INK}" transform="rotate(7 300 250)"/></g>`;

    /* oars */
    o += `<g class="p-oars">`;
    for (let i = 0; i < 8; i++) {
      const [x, y] = sheer(0.2 + i * 0.085);
      o += L(x + 6, y + 22, x + 44, y + 86, INK, 2.6) + P(`M${n(x + 40)},${n(y + 78)} l10,18 l-6,3 l-10,-17Z`, INK);
    }
    o += `</g>`;

    /* cargo, stowed aft of the mast */
    o += `<g class="p-cargo">`;
    o += `<rect x="326" y="262" width="40" height="27" fill="${WOOD}" stroke="${INK}" stroke-width="2.2"/>` + L(326, 271, 366, 271, INK, 1.6) + L(346, 262, 346, 289, INK, 1.6);
    o += `<rect x="370" y="268" width="30" height="21" fill="${LO}" stroke="${INK}" stroke-width="2.2"/>` + L(370, 278, 400, 278, INK, 1.4);
    o += `<ellipse cx="418" cy="276" rx="12" ry="14" fill="${WOOD}" stroke="${INK}" stroke-width="2.2"/>` + L(407, 271, 429, 271, INK, 1.4) + L(407, 282, 429, 282, INK, 1.4);
    o += `</g>`;
    o += `<g class="p-fire p-fire--damaged">` + P('M350,262 c-10,-16 6,-22 0,-38 c14,10 8,22 16,30 c2,-8 8,-10 8,-18 c10,14 4,22 -2,28Z', MAD, INK, 1.4) + P('M356,214 c-18,-22 12,-34 -6,-62', null, INK, 2.4, 'opacity=".4" stroke-dasharray="7 8"') + `</g>`;
    o += `<g class="p-fire p-fire--disabled">` + P('M334,266 c-16,-22 10,-32 0,-58 c22,16 12,34 26,46 c2,-14 14,-18 12,-34 c18,22 10,38 0,48 c8,-2 12,-8 16,-16 c8,20 -6,28 -14,30Z', MAD, INK, 1.6) + P('M352,250 c-6,-10 4,-14 2,-24 c10,8 6,16 10,22Z', '#d9a05a') + P('M360,196 c-26,-28 18,-44 -8,-84 M392,206 c-14,-22 12,-34 0,-62', null, INK, 3, 'opacity=".42" stroke-dasharray="9 9"') + `</g>`;

    /* crew: helmets above the rail, a few spears */
    o += `<g class="p-crew">`;
    [0.16, 0.25, 0.33, 0.41, 0.6, 0.69, 0.78, 0.86].forEach((t, i) => {
      const [x, y] = sheer(t);
      const cls = i % 4 === 1 ? 'c3' : i % 2 ? 'c2' : 'c1';
      o += `<g class="${cls}">` + P(`M${n(x - 8)},${n(y - 2)} q8,-22 16,0Z`, INK) + C(x, y - 14, 6.2, VEL, INK, 2) + P(`M${n(x - 7)},${n(y - 15)} q7,-11 14,0`, INK, INK, 1) + `</g>`;
    });
    o += `</g>`;
    o += `<g class="p-spears">`;
    [0.2, 0.29, 0.37, 0.64, 0.73, 0.82].forEach((t, i) => {
      const [x, y] = sheer(t);
      const cls = i % 3 === 0 ? 'c3' : i % 2 ? 'c2' : 'c1';
      o += `<g class="${cls}">` + L(x + 5, y - 4, x + 1 - i, y - 62, INK, 2) + P(`M${n(x + 1 - i)},${n(y - 62)} l-4,-3 l3,-13 l5,12Z`, INK) + `</g>`;
    });
    o += `</g>`;

    /* hull */
    o += `<g class="p-hull">`;
    o += P('M62,196 C70,252 112,304 176,330 L436,330 C492,304 526,256 540,204 L522,204 C506,250 442,288 300,292 C176,290 108,262 84,196 Z', INK);
    o += P('M88,232 C126,280 206,304 300,306 C394,304 472,282 514,236', null, VEL, 1.5, 'opacity=".5"');
    o += P('M106,262 C150,300 226,318 300,319 C376,318 448,302 496,264', null, VEL, 1.3, 'opacity=".42"');
    o += P('M96,246 C136,290 212,311 300,313 C390,311 466,292 506,250', null, VEL, 2.2, 'opacity=".5" stroke-dasharray="0.5 11"');
    /* prow: a curled beast head */
    o += P('M84,196 C80,170 78,150 84,128 C88,110 82,96 68,92 C52,88 37,98 35,113 C34,124 42,133 53,131 C46,127 45,116 53,111 C62,108 69,117 67,128 C62,150 60,172 62,196 Z', INK);
    o += C(60, 102, 3.2, HI) + P('M36,110 l-16,2 l13,6 l-12,6 l15,-2Z', MAD, INK, 1);
    /* stern: a plain curl */
    o += P('M522,204 C528,180 535,164 533,146 C531,131 541,121 553,123 C564,126 568,137 563,146 C561,139 555,135 549,139 C544,143 546,151 548,159 C552,175 546,191 540,204 Z', INK);
    o += L(500, 252, 518, 352, INK, 3.4) + P('M512,318 l14,44 l-9,3 l-13,-45Z', INK);
    /* wounds, shown as the hull fails */
    o += `<g class="p-holes p-holes--1">` + P('M210,300 l10,-8 l6,10 l12,-6 l-4,12 l-14,2Z', VEL, INK, 1) + `</g>`;
    o += `<g class="p-holes p-holes--2">` + P('M380,296 l12,-9 l4,12 l13,-4 l-6,13 l-15,0Z', VEL, INK, 1) + P('M150,282 l9,-6 l5,9 l-10,5Z', VEL, INK, 1) + `</g>`;
    o += `</g>`;

    /* shields along the rail: the ship's weapons */
    o += `<g class="p-shields">`;
    const cols = [MAD, HI, GRN, HI, MAD, GRN, HI, MAD, GRN, HI];
    for (let i = 0; i < 10; i++) {
      const [x, y] = sheer(0.14 + i * 0.08);
      const cls = i % 3 === 1 ? 's3' : i % 2 ? 's2' : 's1';
      o += `<g class="${cls}">` + C(x, y + 13, 13.5, cols[i], INK, 2.4) + C(x, y + 13, 4, INK) + L(x - 9.5, y + 3.5, x + 9.5, y + 22.5, INK, 1, 'opacity=".45"') + `</g>`;
    }
    /* broken ones, shown when the weapons are hurt */
    [0.22, 0.46, 0.7].forEach((t) => {
      const [x, y] = sheer(t);
      o += `<g class="sb">` + P(`M${n(x - 13)},${n(y + 13)} a13.5,13.5 0 0 1 22,-10 l-8,8 l5,6 l-7,9 a13.5,13.5 0 0 1 -12,-13Z`, LO, INK, 2.2) + `</g>`;
    });
    o += `</g>`;

    /* foam at the waterline */
    o += P(waveRow(96, 520, 334, 30, 5), null, HI, 3.2, 'opacity=".9"');
    o += P(waveRow(60, 560, 342, 38, 5), null, HI, 2, 'opacity=".55"');
    return o + `</g></svg>`;
  }

  /* ═══════════════════ YOUR OWN SHIP, FROM OVER THE STERN ═══════════════════ */

  function deck() {
    const VX = 320, VY = -330;   // where the planks would meet
    const edge = (y, side) => VX + side * ((y - VY) / (250 - VY)) * 312;
    let o = `<svg class="deck" viewBox="0 -70 640 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`;
    /* wake and foam along both sides */
    o += P(`M${edge(20, -1) - 8},20 Q${edge(130, -1) - 44},120 ${edge(250, -1) - 60},250`, null, HI, 5, 'opacity=".7" stroke-dasharray="16 12"');
    o += P(`M${edge(20, 1) + 8},20 Q${edge(130, 1) + 44},120 ${edge(250, 1) + 60},250`, null, HI, 5, 'opacity=".7" stroke-dasharray="16 12"');
    /* oars */
    [50, 96, 150, 212].forEach((y) => {
      const s = (y - VY) / (250 - VY);
      [-1, 1].forEach((side) => {
        const x = edge(y, side);
        o += L(x, y, x + side * 120 * s, y + 20 * s, INK, 3.2 * s) + P(`M${n(x + side * 104 * s)},${n(y + 14 * s)} l${side * 30 * s},${9 * s} l${side * -2 * s},${7 * s} l${side * -30 * s},${-8 * s}Z`, INK);
      });
    });
    /* the deck */
    o += P(`M${edge(20, -1)},20 L${edge(20, 1)},20 L${edge(250, 1)},250 L${edge(250, -1)},250 Z`, WOOD, INK, 3);
    for (let i = -4; i <= 4; i++) {
      if (!i) continue;
      const xb = VX + i * 70, xt = VX + (xb - VX) * ((20 - VY) / (250 - VY));
      o += L(xt, 20, xb, 250, INK, 1, 'opacity=".32"');
    }
    /* thwarts */
    [42, 84, 136, 198].forEach((y) => {
      const h = 5 + (y - 20) * 0.045;
      o += P(`M${edge(y, -1)},${y} L${edge(y, 1)},${y} L${edge(y + h, 1)},${y + h} L${edge(y + h, -1)},${y + h}Z`, '#b9a57a', INK, 1.6);
    });
    /* the yard, lowered, with the sail furled along it */
    o += P('M306,26 C300,90 296,170 290,246 L350,246 C344,170 340,90 334,26 Z', HI, INK, 2.4);
    [50, 96, 150, 210].forEach((y) => { const w = 14 + (y - 20) * 0.075; o += L(320 - w, y, 320 + w, y + 2, MAD, 3 + y * 0.012); });
    o += P('M312,30 C308,100 306,170 302,244', null, INK, 0.9, 'opacity=".4"');
    /* rowers: backs and helmets */
    [[58, 0.56], [104, 0.66], [160, 0.79], [224, 0.94]].forEach(([y, s], i) => {
      [-1, 1].forEach((side) => {
        const x = VX + side * (edge(y, 1) - VX) * 0.62;
        const cloak = (i + (side > 0 ? 1 : 0)) % 3 === 0 ? MAD : (i + side) % 2 ? GRN : INK;
        o += P(`M${n(x - 17 * s)},${n(y + 20 * s)} q${n(17 * s)},${n(-44 * s)} ${n(34 * s)},0Z`, cloak, INK, 1.6);
        o += C(x, y - 12 * s, 9.5 * s, '#c9b98f', INK, 1.8) + P(`M${n(x - 10 * s)},${n(y - 13 * s)} q${n(10 * s)},${n(-16 * s)} ${n(20 * s)},0Z`, INK);
      });
    });
    /* gunwales and the shields hung on them */
    o += L(edge(20, -1), 20, edge(250, -1), 250, INK, 7) + L(edge(20, 1), 20, edge(250, 1), 250, INK, 7);
    const cols = [MAD, HI, GRN, HI, MAD, GRN];
    [34, 62, 96, 136, 182, 232].forEach((y, i) => {
      const s = (y - VY) / (250 - VY);
      [-1, 1].forEach((side) => {
        const x = edge(y, side) + side * 5 * s;
        o += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(9 * s)}" ry="${n(24 * s)}" fill="${cols[(i + (side > 0 ? 2 : 0)) % 6]}" stroke="${INK}" stroke-width="2.2"/>` + C(x, y, 3 * s, INK);
      });
    });
    /* the stem, rising at the bow */
    o += P('M312,22 C312,0 312,-22 318,-40 C322,-54 336,-58 342,-48 C346,-40 340,-32 333,-34 C338,-38 337,-44 332,-45 C326,-45 324,-36 326,-24 C328,-8 328,8 328,22 Z', INK);
    return o + `</svg>`;
  }

  /* ═══════════════════════════ SMALL GLYPHS ═══════════════════════════ */

  const GLYPH = {
    hull: `<svg viewBox="0 0 24 24"><path d="M2 9c2 6 6 9 10 9s8-3 10-9h-3c-2 3-4 5-7 5s-5-2-7-5z" fill="currentColor"/><path d="M3 21q3-2.4 6 0t6 0 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    sail: `<svg viewBox="0 0 24 24"><path d="M5 4h14c1 5 1 9-1 13H6C4 13 4 9 5 4z" fill="currentColor"/><path d="M12 2v20M3 4h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    weapons: `<svg viewBox="0 0 24 24"><path d="M7 3v19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M8 4l8-1c4 4 4 9 1 13l-9-2z" fill="currentColor"/></svg>`,
    crew: `<svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 0114 0v2H5z" fill="currentColor"/><path d="M12 11v8M6 15v3c2 3 10 3 12 0v-3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    cargo: `<svg viewBox="0 0 24 24"><path d="M3 9c0-3 3-5 9-5s9 2 9 5v2H3z" fill="currentColor"/><path d="M3 12h18v8H3z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 11v5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    block: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/><path d="M5.5 5.5l13 13" stroke="currentColor" stroke-width="1.4" opacity=".6"/></svg>`,
    timber: `<svg viewBox="0 0 24 24"><path d="M2 15l15-9 5 3-15 9z" fill="currentColor"/><path d="M2 15v3l5 3v-3z" fill="currentColor" opacity=".6"/></svg>`,
    energy: `<svg viewBox="0 0 24 24"><path d="M13 2L5 13h5l-1 9 8-12h-5z" fill="currentColor"/></svg>`,
    attack: `<svg viewBox="0 0 24 24"><path d="M4 20L17 7M14 4l6 6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M17 3l4 4-3 1-2-2z" fill="currentColor"/><path d="M5 16l3 3" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    repair: `<svg viewBox="0 0 24 24"><path d="M5 19L15 9" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M12 4h8v6h-8z" fill="currentColor"/></svg>`,
    buff: `<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.4 4.6L18.4 21 12 17l-6.4 4 1.8-6.8L2 9.6 9 9z" fill="currentColor"/></svg>`,
    withdraw: `<svg viewBox="0 0 24 24"><path d="M20 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    idle: `<svg viewBox="0 0 24 24"><path d="M6 12h12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    move: `<svg viewBox="0 0 24 24"><path d="M12 21V5M6 10l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    hold: `<svg viewBox="0 0 24 24"><path d="M5 5c4 4 10 4 14 0M5 19c4-4 10-4 14 0M9 8v8M15 8v8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`
  };

  /* consumable tiles: solid silhouettes, three inks */
  const KIT = {
    pitch: `<svg viewBox="0 0 48 48"><path d="M19 14h10v6c6 3 9 8 9 14 0 7-6 11-14 11s-14-4-14-11c0-6 3-11 9-14z" fill="${INK}"/><path d="M18 10h12v5H18z" fill="${INK}"/><path d="M24 9c-4-5 2-6 0-10 5 3 4 7 2 10z" fill="${MAD}"/><path d="M15 33c2 5 6 7 12 7" stroke="${MAD}" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`,
    draught: `<svg viewBox="0 0 48 48"><path d="M18 6C32 10 42 24 44 44 28 38 14 26 6 14Z" fill="${INK}"/><path d="M18 6 6 14" stroke="${MAD}" stroke-width="5.4" stroke-linecap="round"/></svg>`
  };

  /* ═══════════════════════════ CARD VIGNETTES ═══════════════════════════
     320×140, cropped to fit either face. Small woodcuts: one idea each. */

  function sky(h) {
    let o = `<rect width="320" height="${h}" fill="${HI}"/>`;
    for (let y = 9; y < h - 6; y += 11) o += L(((y * 13) % 50) - 20, y, ((y * 13) % 50) + 70 + ((y * 5) % 40), y, INK, 0.7, 'opacity=".13"') + L(170 + ((y * 7) % 60), y, 262 + ((y * 11) % 50), y, INK, 0.7, 'opacity=".13"');
    return o;
  }
  function water(h) {
    let o = `<rect y="${h}" width="320" height="${140 - h}" fill="${SEA}"/>` + L(0, h, 320, h, INK, 1.2);
    for (let i = 0; i < 4; i++) o += P(waveRow(-20 - i * 9, 340, h + 9 + i * 12, 26 + i * 7, 3 + i), null, HI, 1.4 + i * 0.3, 'opacity=".8"');
    return o;
  }
  const seaBg = (h) => sky(h || 86) + water(h || 86);
  function planks(fill) {
    let o = `<rect width="320" height="140" fill="${fill || WOOD}"/>`;
    for (let y = 22; y < 140; y += 24) o += P(`M-5,${y} C80,${y - 7} 240,${y + 7} 325,${y}`, null, INK, 1.8, 'opacity=".55"');
    for (let x = 30; x < 320; x += 46) for (let y = 10; y < 140; y += 24) o += C(x + ((y * 3) % 20), y, 1.8, INK);
    return o;
  }
  /* a small longship, about 150 wide, waterline at y */
  function mini(x, y, s, sail, flip) {
    let o = `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">`;
    o += L(0, -4, 0, -74, INK, 3);
    if (sail) o += P('M-34,-70 C-38,-50 -36,-34 -30,-20 C-10,-15 10,-15 30,-20 C36,-34 38,-50 34,-70Z', sail === 'plain' ? HI : sail, INK, 2) + L(-38, -71, 38, -71, INK, 3.4) + (sail === 'plain' ? L(-12, -68, -11, -19, MAD, 5) + L(12, -68, 11, -19, MAD, 5) : '');
    o += P('M-74,-26 C-70,-6 -52,6 -34,8 L34,8 C52,6 68,-6 72,-26 L64,-26 C58,-12 40,-4 0,-3 C-40,-4 -58,-12 -64,-28 C-64,-40 -70,-46 -78,-42 C-72,-42 -70,-36 -74,-26Z', INK);
    for (let i = -3; i <= 3; i++) o += C(i * 15, -1 + Math.abs(i) * -1.6, 5, i % 2 ? MAD : HI, INK, 1.4);
    return o + `</g>` + P(waveRow(x - 70 * s, x + 70 * s, y + 9 * s, 16, 3), null, HI, 2.2);
  }
  const arrow = (x1, y1, x2, y2, col) => {
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), sn = Math.sin(a);
    return L(x1, y1, x2, y2, col || INK, 1.8) + P(`M${n(x2)},${n(y2)} l${n(-9 * c - 4 * sn)},${n(-9 * sn + 4 * c)} l${n(8 * sn)},${n(-8 * c)}Z`, col || INK) +
      L(x1, y1, x1 - 6 * c - 4 * sn, y1 - 6 * sn + 4 * c, col || INK, 1.4) + L(x1, y1, x1 - 6 * c + 4 * sn, y1 - 6 * sn - 4 * c, col || INK, 1.4);
  };
  const shield = (x, y, r, col) => C(x, y, r, col, INK, 2.6) + C(x, y, r * 0.3, INK) + C(x, y, r * 0.72, 'none', INK, 0.8) + L(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, INK, 0.9, 'opacity=".4"');
  const flame = (x, y, s) => P(`M${x},${y} c${-14 * s},${-20 * s} ${8 * s},${-28 * s} ${0},${-50 * s} c${20 * s},${14 * s} ${10 * s},${30 * s} ${22 * s},${40 * s} c${2 * s},${-10 * s} ${10 * s},${-14 * s} ${8 * s},${-26 * s} c${16 * s},${20 * s} ${8 * s},${34 * s} ${-4 * s},${42 * s}Z`, MAD, INK, 1.6);
  const burst = (x, y, r, col) => { let o = ''; for (let i = 0; i < 10; i++) { const a = i * 0.628 + 0.2; o += L(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, x + Math.cos(a) * r * (i % 2 ? 1 : 0.75), y + Math.sin(a) * r * (i % 2 ? 1 : 0.75), col || MAD, 2.4); } return o; };

  const VIG = {
    hew() {
      return planks() + P('M150,58 l26,-14 l14,22 l22,-8 l-6,26 l-30,6 l-18,-12Z', INK) + burst(182, 70, 44, MAD) +
        L(262, 4, 196, 92, INK, 7) + P('M214,60 C182,52 160,66 150,92 C172,108 198,104 212,88 Z', HI, INK, 3) + P('M160,90 C172,100 192,100 206,88', null, INK, 1.2) +
        P('M120,40 l12,6 l-8,6Z M112,96 l14,-2 l-6,10Z M236,112 l10,8 l-12,2Z', MAD, INK, 1);
    },
    ram() {
      return seaBg(84) + mini(232, 92, 1.05, 'plain', true) +
        P('M-10,66 C40,62 84,66 122,84 C132,70 132,54 120,46 C108,40 98,50 102,60 C108,54 116,58 114,66 C90,58 40,48 -10,50Z', INK) +
        burst(150, 80, 38, MAD) + P(waveRow(60, 200, 104, 20, 7), null, HI, 4);
    },
    rake() {
      let o = seaBg(70) + P('M150,140 C170,96 190,52 250,0 L320,0 L320,140Z', INK) + P('M196,140 C210,100 232,62 280,20', null, VEL, 1.4, 'opacity=".5"');
      for (let i = 0; i < 6; i++) o += L(24 + i * 26, 8 + i * 4, 60 + i * 26, 96 + i * 3, INK, 4) + (i > 2 ? '' : P(`M${56 + i * 26},${86 + i * 3} l10,22 l-8,3 l-9,-22Z`, INK));
      o += P('M150,52 l18,-10 l-4,16 l16,2 l-14,10 l6,14 l-18,-8Z', MAD, INK, 1.2) + L(166, 70, 196, 112, INK, 4) + L(190, 74, 226, 106, INK, 4) + P('M118,34 l10,-8 M132,26 l12,-4 M206,48 l10,-10', null, MAD, 3);
      return o;
    },
    stones() {
      let o = seaBg(88) + mini(250, 96, 0.9, MAD);
      o += P('M30,118 C80,10 170,6 214,70', null, INK, 1.6, 'stroke-dasharray="3 7"') + P('M10,124 C70,30 150,30 196,86', null, INK, 1.6, 'stroke-dasharray="3 7"');
      o += C(118, 28, 11, LO, INK, 2.4) + C(160, 48, 9, LO, INK, 2.4) + C(76, 58, 13, LO, INK, 2.4) + P('M112,24 l8,4 M70,54 l10,6', null, INK, 1.2);
      return o + burst(214, 76, 20, MAD);
    },
    arrows() {
      let o = seaBg(90) + mini(262, 100, 0.78, GRN);
      [[18, 92, 140, 22], [40, 104, 172, 34], [8, 70, 112, 14], [64, 112, 200, 52]].forEach(([a, b, c, d]) => { o += arrow(a, b, c, d, INK); });
      return o + P('M0,118 C60,20 150,4 236,70', null, MAD, 1.6, 'stroke-dasharray="2 8"');
    },
    rigging() {
      let o = `<rect width="320" height="140" fill="${HI}"/>` + sky(140);
      o += P('M150,-6 C196,26 232,70 250,146 L330,146 L330,-6Z', HI, INK, 3) + P('M196,-6 C230,30 262,80 276,146 M250,-6 C276,30 300,80 312,146', null, MAD, 12);
      o += P('M-6,118 C40,104 80,90 116,74', null, INK, 6) + P('M-6,118 C40,104 80,90 116,74', null, LO, 2, 'stroke-dasharray="5 5"');
      o += P('M140,62 C160,52 176,40 190,26', null, INK, 6) + P('M112,70 l10,8 M118,62 l12,4 M136,56 l-4,12 M144,70 l10,2', null, INK, 2);
      o += P('M70,10 L150,80 L140,88 C110,70 84,44 62,16Z', '#b7b2a4', INK, 2.4) + L(66, 13, 44, -6, INK, 7);
      return o + burst(130, 66, 22, MAD);
    },
    spearmen() {
      let o = sky(140) + `<rect y="104" width="320" height="36" fill="${INK}"/>`;
      [40, 96, 152, 208, 264].forEach((x, i) => { o += L(x + 22, 96, x + 30 - i * 2, 6, INK, 3) + P(`M${x + 30 - i * 2},6 l-6,-2 l5,-16 l7,15Z`, INK) + shield(x, 92, 27, [MAD, HI, GRN, HI, MAD][i]); });
      return o + arrow(196, 8, 156, 84, INK) + burst(152, 92, 18, MAD);
    },
    marked() {
      return seaBg(88) + mini(160, 98, 1.2, 'plain') + C(196, 96, 22, 'none', MAD, 3.4) + C(196, 96, 10, 'none', MAD, 2.4) + L(196, 66, 196, 78, MAD, 3) + L(196, 114, 196, 126, MAD, 3) + L(166, 96, 178, 96, MAD, 3) + L(214, 96, 226, 96, MAD, 3) + arrow(292, 18, 204, 90, INK);
    },
    fallaway() {
      return seaBg(80) + mini(74, 88, 0.62, MAD, true) + mini(238, 110, 1.05, 'plain') + arrow(206, 58, 110, 72, INK) + arrow(214, 42, 122, 52, INK) +
        P('M150,128 q20,-10 40,0 M120,120 q14,-8 28,0', null, HI, 3);
    },
    burn() {
      let o = planks('#c8b68a');
      o += `<rect x="84" y="70" width="74" height="50" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>` + L(84, 88, 158, 88, INK, 2.4) + L(121, 70, 121, 120, INK, 2.4);
      o += `<ellipse cx="204" cy="94" rx="24" ry="30" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>` + L(182, 82, 226, 82, INK, 2) + L(182, 106, 226, 106, INK, 2);
      o += flame(112, 78, 1.25) + flame(190, 70, 1) + flame(150, 112, 0.8) + P('M120,14 c-16,-14 10,-22 -4,-40 M200,20 c-12,-12 10,-20 0,-34', null, INK, 3, 'opacity=".4" stroke-dasharray="8 8"');
      return o;
    },
    shieldwall() {
      let o = sky(140) + `<rect y="112" width="320" height="28" fill="${INK}"/>`;
      [[36, GRN], [104, HI], [172, MAD], [240, HI], [300, GRN]].forEach(([x, c]) => { o += shield(x, 74, 44, c); });
      [[70, MAD], [138, GRN], [206, HI], [272, MAD]].forEach(([x, c]) => { o += shield(x, 88, 40, c); });
      return o;
    },
    brace() {
      let o = seaBg(60) + P('M-10,96 C70,84 250,84 330,96 L330,150 L-10,150Z', INK) + P('M-10,110 C70,98 250,98 330,110', null, VEL, 1.4, 'opacity=".5"');
      [40, 104, 168, 232, 290].forEach((x, i) => { o += shield(x, 96 - (i === 2 ? 4 : 0), 24, [HI, MAD, HI, GRN, HI][i]); });
      [72, 136, 200, 262].forEach((x) => { o += P(`M${x - 10},86 q10,-26 20,0Z`, INK) + C(x, 70, 8, LO, INK, 2); });
      return o + P('M-6,70 C30,30 70,26 96,64 C76,50 50,52 30,76Z', HI, INK, 2) + P('M226,60 C250,24 290,24 326,62 C300,48 270,50 250,70Z', HI, INK, 2);
    },
    lash() {
      let o = `<rect width="320" height="140" fill="${SEA}"/>` + P(waveRow(-20, 340, 70, 28, 5), null, HI, 2, 'opacity=".7"');
      o += P('M-10,-10 L-10,52 C90,66 230,66 330,52 L330,-10Z', INK) + P('M-10,150 L-10,90 C90,76 230,76 330,90 L330,150Z', INK);
      o += P('M-10,34 C90,48 230,48 330,34', null, VEL, 1.4, 'opacity=".5"') + P('M-10,108 C90,94 230,94 330,108', null, VEL, 1.4, 'opacity=".5"');
      [60, 160, 260].forEach((x) => { o += P(`M${x - 16},56 L${x + 16},86 M${x + 16},56 L${x - 16},86 M${x - 18},62 L${x + 18},62 M${x - 18},80 L${x + 18},80`, null, LO, 5.5) + P(`M${x - 16},56 L${x + 16},86 M${x + 16},56 L${x - 16},86`, null, INK, 1.2, 'stroke-dasharray="3 4"'); });
      [20, 110, 210, 300].forEach((x, i) => { o += shield(x, 30, 17, [MAD, HI, GRN, HI][i]) + shield(x, 112, 17, [HI, GRN, HI, MAD][i]); });
      return o;
    },
    caulk() {
      let o = planks() + P('M40,70 C120,58 200,82 290,66', null, INK, 7) + P('M40,70 C100,62 150,72 190,74', null, LO, 4, 'stroke-dasharray="6 5"');
      o += L(206, 72, 258, 30, INK, 6) + P('M196,82 l14,-14 l8,8 l-16,12Z', '#b7b2a4', INK, 2);
      o += P('M236,-2 L286,34 L272,52 L222,16Z', LO, INK, 3) + L(256, 24, 316, -20, INK, 7);
      o += `<path d="M56,96 h52 l-6,34 h-40z" fill="${INK}"/>` + P('M56,96 q26,-12 52,0', INK, INK, 2) + P('M66,100 q16,-8 32,0', null, MAD, 3);
      return o;
    },
    mend() {
      let o = `<rect width="320" height="140" fill="${HI}"/>` + P('M0,0 L320,0 L320,140 L0,140Z', HI) + P('M60,-6 C70,50 64,100 58,146 M150,-6 C156,50 152,100 146,146 M240,-6 C250,50 244,100 238,146', null, MAD, 16, 'opacity=".9"');
      o += P('M96,20 L120,40 L108,58 L132,78 L118,98 L140,122', HI, INK, 2.4) + P('M96,20 L120,40 L108,58 L132,78 L118,98 L140,122 L170,122 L150,98 L164,78 L142,58 L154,40 L130,20Z', '#b9b2a0', INK, 2);
      [30, 50, 68, 88, 110].forEach((y, i) => { o += L(100 + i * 6, y, 152 + i * 4, y + 6, INK, 2.2); });
      o += L(176, 118, 286, 22, '#8d8778', 4.5) + C(280, 28, 4, HI, INK, 1.6) + P('M280,28 C250,10 210,30 190,64 C176,90 166,104 152,116', null, INK, 1.6);
      return o;
    },
    warcry() {
      let o = sky(140) + `<rect y="116" width="320" height="24" fill="${INK}"/>`;
      o += P('M60,140 C52,104 66,84 80,74 C74,56 84,30 112,26 C142,24 156,46 154,66 L168,78 L154,84 L158,96 L140,100 C144,112 136,124 120,126 L118,140Z', INK);
      o += P('M84,60 C92,34 132,32 144,58 L150,48 C140,22 92,22 78,50Z', '#8d8778', INK, 2) + L(112, 30, 112, 62, INK, 3) + P('M140,88 l16,-2 l-10,10Z', MAD);
      [[176, 74, 16], [198, 66, 30], [224, 56, 46], [254, 44, 62]].forEach(([x, y, h]) => { o += P(`M${x},${y - h / 2 + 12} q${h * 0.5},${h / 2} 0,${h}`, null, MAD, 4.5); });
      return o;
    },
    terms() {
      return seaBg(90) + mini(60, 100, 0.7, MAD, true) + mini(268, 100, 0.7, GRN) + L(160, 140, 160, 20, INK, 5) + shield(160, 46, 36, HI) +
        P('M160,10 l22,8 l-22,8Z', MAD, INK, 1.4);
    },
    rouse() {
      let o = seaBg(96) + P('M-10,104 C80,92 240,92 330,104 L330,150 L-10,150Z', INK);
      [30, 84, 138, 192, 246, 300].forEach((x) => { o += L(x, 104, x + 36, 22, INK, 4.4) + P(`M${x + 32},32 l12,-26 l8,3 l-10,27Z`, INK); });
      o += P('M228,70 C204,62 180,66 156,84 C176,82 196,86 212,98 C226,92 232,82 228,70Z', LO, INK, 2.6) + P('M156,84 C150,80 142,82 138,88', null, INK, 3) +
        P('M126,74 q-12,10 0,24 M112,66 q-18,18 0,40', null, MAD, 4);
      return o;
    },
    coldIron() {
      return seaBg(84) + mini(244, 96, 0.95, 'plain') + L(8, 128, 196, 70, INK, 4.6) + P('M196,70 l-22,-4 l8,10 l-12,10 l26,-4 l14,-18Z', '#8d8778', INK, 2) +
        P('M8,128 C40,96 30,70 60,60 C90,50 96,82 70,84 C50,86 50,62 78,44', null, LO, 3.2) + P('M8,128 C40,96 30,70 60,60 C90,50 96,82 70,84 C50,86 50,62 78,44', null, INK, 1, 'stroke-dasharray="3 4"');
    },
    needle() {
      let o = `<rect width="320" height="140" fill="${HI}"/>` + P('M40,-6 C52,50 46,100 38,146 M130,-6 C140,50 134,100 126,146 M220,-6 C232,50 226,100 218,146 M300,-6 C310,50 304,100 298,146', null, GRN, 16, 'opacity=".85"');
      o += L(30, 126, 290, 20, '#8d8778', 6) + P('M290,20 l-22,2 l12,12Z', '#8d8778', INK, 1.4) + `<ellipse cx="50" cy="118" rx="12" ry="5" fill="${HI}" stroke="${INK}" stroke-width="2" transform="rotate(-22 50 118)"/>`;
      o += P('M50,118 C10,90 40,50 90,70 C140,90 150,40 200,50', null, MAD, 3.2) + C(214, 52, 20, 'none', INK, 2.2) + C(214, 52, 7, MAD);
      return o;
    },
    verse() {
      let o = sky(140) + P('M40,104 C80,60 120,96 160,62 C200,30 250,56 290,26', null, MAD, 4) + P('M40,124 C90,84 130,114 170,84 C210,56 250,78 296,50', null, INK, 1.6, 'stroke-dasharray="2 7"');
      /* a gull, mouth open */
      o += P('M30,60 C60,30 92,30 118,52 C136,34 168,28 196,44 C170,44 150,54 138,70 C150,74 160,82 164,92 C146,84 124,84 108,92 C104,78 84,62 30,60Z', HI, INK, 2.6) + P('M164,92 l22,-4 l-16,12Z', MAD, INK, 1.4) + C(150, 78, 2.6, INK);
      ['M214,98 l0,-22 l14,10', 'M242,84 l0,-22 M242,74 l12,-8', 'M268,70 l0,-22 l10,8 l-10,6'].forEach((d) => { o += P(d, null, INK, 3.2); });
      return o;
    }
  };

  function vignette(id) {
    const f = VIG[id];
    return `<svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${f ? f() : seaBg()}</svg>`;
  }

  /* ═══════════════════════════ CAPTAIN EMBLEMS ═══════════════════════════
     A banner for each captain: their trade, in three inks. */

  function emblem(id) {
    const field = { thorgrim: MAD, thora: GRN, eirikur: OCH }[id];
    let o = `<svg viewBox="0 0 252 263" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><radialGradient id="emb-${id}" cx=".5" cy=".36" r=".75"><stop offset="0" stop-color="${field}"/><stop offset=".62" stop-color="${field}" stop-opacity=".55"/><stop offset="1" stop-color="#1a150f"/></radialGradient></defs>
      <rect width="252" height="263" fill="#1a150f"/><rect width="252" height="263" fill="url(#emb-${id})"/>`;
    for (let i = 0; i < 14; i++) o += L(-10, 12 + i * 19, 262, 4 + i * 19, '#000', 1, 'opacity=".16"');
    o += C(126, 100, 84, 'none', HI, 1.4) + C(126, 100, 78, 'none', HI, 0.7);
    if (id === 'thorgrim') {
      /* a whale's flukes and a harpoon */
      o += P('M126,148 C118,118 112,96 84,76 C66,64 44,66 34,78 C58,78 70,92 76,108 C88,104 104,118 126,148Z', HI, INK, 2.4);
      o += P('M126,148 C134,118 140,96 168,76 C186,64 208,66 218,78 C194,78 182,92 176,108 C164,104 148,118 126,148Z', HI, INK, 2.4);
      o += P('M126,148 C122,160 122,172 126,186 C130,172 130,160 126,148Z', HI, INK, 2);
      o += L(64, 176, 196, 26, INK, 6) + L(64, 176, 196, 26, '#8d8778', 3) + P('M196,26 l-28,6 l12,8 l-6,16 l24,-16Z', '#b7b2a4', INK, 2);
      o += P(waveRow(44, 210, 190, 22, 4), null, HI, 2.4, 'opacity=".8"');
    } else if (id === 'thora') {
      /* a sail, and the needle that made it */
      o += L(126, 26, 126, 180, INK, 5) + P('M70,44 C62,84 64,124 76,160 C108,170 144,170 176,160 C188,124 190,84 182,44Z', HI, INK, 2.6);
      o += P('M92,46 C88,90 90,130 96,164 M126,46 L126,168 M160,46 C164,90 162,130 156,164', null, GRN, 9) + L(62, 44, 190, 44, INK, 5);
      o += L(52, 172, 206, 60, INK, 5.5) + L(52, 172, 206, 60, '#b7b2a4', 2.6) + P('M206,60 l-16,2 l8,10Z', '#b7b2a4', INK, 1.2);
      o += P('M58,168 C30,150 40,116 70,124 C96,132 90,160 110,150', null, MAD, 3);
    } else {
      /* a gull over a lyre */
      o += P('M40,70 C70,40 100,44 126,66 C152,44 182,40 212,70 C186,62 160,68 140,88 C136,80 116,80 112,88 C92,68 66,62 40,70Z', HI, INK, 2.6) + P('M126,84 l-8,14 l16,0Z', MAD, INK, 1.4);
      o += P('M92,178 C80,150 82,126 98,112 M160,178 C172,150 170,126 154,112', null, INK, 8) + P('M92,178 C80,150 82,126 98,112 M160,178 C172,150 170,126 154,112', null, HI, 4);
      o += L(96, 114, 156, 114, INK, 7) + L(96, 114, 156, 114, HI, 3.4) + P('M88,178 C104,190 148,190 164,178', null, INK, 8) + P('M88,178 C104,190 148,190 164,178', null, HI, 4);
      [108, 120, 132, 144].forEach((x) => { o += L(x, 116, x, 180, MAD, 2); });
    }
    return o + `</svg>`;
  }

  /* a round seal of a captain or an enemy ship, for the turn order */
  function seal(kind, id) {
    if (kind === 'captain') {
      const field = { thorgrim: MAD, thora: GRN, eirikur: OCH }[id];
      const mark = { thorgrim: 'M10,24 L24,8 M24,8 l-7,1 l4,4Z M9,13 c4,0 6,3 7,6 c1,-3 3,-6 7,-6', thora: 'M9,9h14c1,5 1,9 -1,13h-12c-2,-4 -2,-8 -1,-13z M16,6v20', eirikur: 'M6,13 c4,-4 7,-3 10,0 c3,-3 6,-4 10,0 M11,25 c-2,-4 -1,-7 1,-9 M21,25 c2,-4 1,-7 -1,-9 M12,16h8' }[id];
      return `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="${field}" stroke="${INK}" stroke-width="2"/><path d="${mark}" fill="none" stroke="${HI}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    return `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="${VEL}" stroke="${INK}" stroke-width="2"/><path d="M5,17c2,5 6,7 11,7s9,-2 11,-7h-3c-2,3 -5,4 -8,4s-6,-1 -8,-4z" fill="${INK}"/><path d="M16,5v13M10,7h12c1,3 1,6 0,9h-12c-1,-3 -1,-6 0,-9z" fill="${MAD}" stroke="${INK}" stroke-width="1.6"/></svg>`;
  }

  VV.Art = { sea, ship, deck, vignette, emblem, seal, GLYPH, KIT };
})(typeof window !== 'undefined' ? window : globalThis);
