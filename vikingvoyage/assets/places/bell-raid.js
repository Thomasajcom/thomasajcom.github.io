/* Viking Voyage — the river of the Bell's raid, as SVG.
 *
 * Two places on one river: the WATCHTOWER at the bend, and the LANDING below
 * the monastery. They use the same layers and palettes as the six shared places.
 */
(function (root) {
  const k = root.PLACES.kit, { INK, MAD, GRN, VEL, HI, LO, WOOD, HZ, n, P, L, C, svg, waveRow, land, pine, reeds, jetty, smoke, gull } = k;
  const GOLD = '#d9a441', STONE = '#d8d0bb', SHADE = '#a9a796';
  const box = (x, y, w, h, fill, sw, extra) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" stroke="${INK}" stroke-width="${sw == null ? 2.4 : sw}" ${extra || ''}/>`;
  const at = (x, y, s, inner) => `<g transform="translate(${x},${y}) scale(${s})">${inner}</g>`;
  /* courses of stone, so a wall reads as built and not poured */
  function stones(x, y, w, h, row) {
    let o = '';
    for (let j = 1; j * row < h; j++) {
      o += L(x + 2, y + j * row, x + w - 2, y + j * row, INK, 0.9, 'opacity=".34"');
      for (let i = 0; i < w / (row * 2); i++) { const a = x + (i + (j % 2 ? 0.35 : 0.85)) * row * 2; if (a < x + w - 3) o += L(a, y + (j - 1) * row + 1, a, y + j * row - 1, INK, 0.9, 'opacity=".34"'); }
    }
    return o;
  }
  const flame = (x, y, s) => at(x, y, s, P('M-22,0 C-34,-26 -12,-34 -16,-62 C0,-50 -2,-36 6,-30 C10,-44 22,-50 16,-72 C38,-46 34,-18 22,0Z', MAD, INK, 2) + P('M-9,0 C-15,-16 -2,-22 -3,-38 C10,-26 14,-14 10,0Z', GOLD));
  const man = (x, y, s, coat) => at(x, y, s, P('M-9,0 C-10,-20 -8,-30 0,-34 C8,-30 10,-20 9,0Z', coat, INK, 2) + C(0, -40, 6.5, VEL, INK, 2) + P('M-7,-41 q7,-12 14,0Z', INK));
  const monk = (x, y, s) => at(x, y, s, P('M-10,0 C-11,-22 -7,-34 0,-46 C7,-34 11,-22 10,0Z', '#5a4636', INK, 2) + C(0, -36, 5, VEL, INK, 1.6));

  /* ── the watchtower. Its foot is at 0,0 and it stands about 210 tall. ── */
  function tower() {
    let o = '';
    /* stores, on the landward side */
    o += P('M70,0 L70,-34 L98,-54 L128,-34 L128,0Z', WOOD, INK, 2.6) + P('M62,-32 L98,-60 L136,-32', null, INK, 5) + box(88, -26, 22, 26, INK, 0);
    o += `<ellipse cx="146" cy="-9" rx="11" ry="10" fill="${WOOD}" stroke="${INK}" stroke-width="2.4"/>` + L(140, -17, 140, -1, INK, 1.5) + L(152, -17, 152, -1, INK, 1.5);
    /* walls */
    const body = 'M-46,0 L-38,-128 L38,-128 L46,0Z';
    o += P(body, STONE, INK, 3) + P('M14,0 L14,-128 L38,-128 L46,0Z', SHADE, null, 0, 'opacity=".75"') + stones(-44, -128, 88, 128, 16) + P(body, null, INK, 3);
    o += P('M-11,0 L-11,-24 Q0,-36 11,-24 L11,0Z', INK) + box(-4, -82, 8, 22, INK, 0);
    /* the gallery the archers shoot from */
    o += P('M-56,-126 L-46,-140 L46,-140 L56,-126Z', INK);
    [-30, -2, 26].forEach((x, i) => { o += man(x, -146, 0.82, i % 2 ? GRN : MAD) + P(`M${x - 13},${-196} q-12,20 0,42`, null, INK, 2.4) + L(x - 13, -196, x - 13, -154, INK, 0.9) + L(x - 28, -175, x - 2, -175, INK, 1.6); });
    o += box(-54, -160, 108, 20, WOOD, 2.6);
    for (let i = -42; i < 54; i += 12) o += L(i, -159, i, -141, INK, 1, 'opacity=".5"');
    o += L(-50, -140, -50, -204, INK, 5) + L(50, -140, 50, -204, INK, 5);
    o += P('M-66,-200 L-26,-232 L26,-232 L66,-200Z', k.K.mid[0], INK, 3) + L(-46, -204, -14, -230, k.K.mid[1], 1.6) + L(-24, -204, -2, -230, k.K.mid[1], 1.6);
    /* the beacon */
    o += P('M-20,-232 L20,-232 L14,-246 L-14,-246Z', INK) + flame(0, -244, 0.62);
    return o;
  }
  /* a fence of stakes with men behind it */
  function palisade(x0, x1, y) {
    let o = '';
    for (let x = x0 + 14, i = 0; x < x1 - 6; x += 27, i++) o += man(x, y - 12, 0.72, i % 2 ? MAD : GRN) + L(x + 9, y - 10, x + 7, y - 74, INK, 2) + P(`M${x + 7},${y - 72} l-4,-3 l3,-12 l5,12Z`, INK);
    for (let x = x0; x < x1; x += 9) o += P(`M${x},${y} L${x},${y - 25 - ((x * 7) % 6)} l4.5,-7 l4.5,7 L${x + 9},${y}Z`, WOOD, INK, 1.7);
    return o;
  }
  function chain(x0, y0, x1, y1, sag) {
    const d = `M${x0},${y0} Q${(x0 + x1) / 2},${(y0 + y1) / 2 + sag} ${x1},${y1}`;
    return P(d, null, INK, 9, 'stroke-dasharray="13 7"') + P(d, null, INK, 2.6) + P(d, null, k.K.near[1], 3, 'stroke-dasharray="7 13" stroke-dashoffset="-3"');
  }

  /* ── the monastery. The foot of its bell tower is at 0,0. ───────────── */
  function monastery() {
    let o = '';
    /* nave and side aisle */
    o += box(34, -62, 168, 62, STONE, 2.8) + stones(34, -62, 168, 62, 13) + P('M26,-60 L54,-106 L190,-106 L212,-60Z', MAD, INK, 3);
    for (let i = 0; i < 10; i++) o += L(58 + i * 14, -104, 40 + i * 17, -62, INK, 1, 'opacity=".4"');
    for (let i = 0; i < 4; i++) o += P(`M${62 + i * 36},-14 L${62 + i * 36},-38 q7,-13 14,0 L${76 + i * 36},-14Z`, INK);
    /* the cloister, and a wall around it all */
    o += box(202, -36, 104, 36, STONE, 2.6) + P('M196,-34 L206,-54 L302,-54 L312,-34Z', MAD, INK, 2.6);
    for (let i = 0; i < 5; i++) o += P(`M${209 + i * 19},0 L${209 + i * 19},-18 q6,-10 12,0 L${221 + i * 19},0Z`, INK);
    o += box(-150, -22, 118, 22, STONE, 2.4) + stones(-150, -22, 118, 22, 11);
    /* the bell tower */
    o += box(-32, -158, 64, 158, STONE, 3) + box(12, -157, 19, 156, SHADE, 0, 'opacity=".7"') + stones(-32, -96, 64, 96, 15) + box(-32, -158, 64, 158, 'none', 3);
    o += P('M-10,0 L-10,-26 Q0,-40 10,-26 L10,0Z', INK) + L(-38, -98, 38, -98, INK, 5);
    o += P('M-23,-101 L-23,-134 Q0,-158 23,-134 L23,-101Z', INK);
    o += P('M-15,-105 C-9,-111 -11,-124 -6,-132 Q0,-138 6,-132 C11,-124 9,-111 15,-105Z', GOLD, INK, 1.8) + C(0, -103, 3.4, GOLD, INK, 1.4) + L(0, -136, 0, -146, GOLD, 2);
    o += P('M-42,-156 L0,-214 L42,-156Z', MAD, INK, 3) + P('M0,-212 L12,-157 L38,-157Z', INK, null, 0, 'opacity=".22"');
    o += L(0, -212, 0, -244, INK, 4) + L(-10, -232, 10, -232, INK, 4);
    return o;
  }

  /* ── the storehouse, with its door open. Its foot is at 0,0. ────────── */
  function storehouse(looted) {
    let o = box(-86, -62, 172, 62, WOOD, 3);
    for (let i = -74; i < 86; i += 13) o += L(i, -61, i, -1, INK, 1, 'opacity=".45"');
    o += P('M-102,-58 L-66,-128 L66,-128 L102,-58Z', k.K.grass[0], INK, 3.2);
    for (let i = 0; i < 11; i++) o += L(-60 + i * 12, -126, -88 + i * 17.6, -61, INK, 1.1, 'opacity=".38"');
    o += box(-32, -50, 64, 50, INK, 2);
    if (!looted) {
      [[-20, 0], [0, 0], [-10, -15]].forEach(([x, y]) => { o += P(`M${x - 11},${y} q-3,-17 7,-18 q4,-5 8,0 q10,1 7,18Z`, HI, INK, 1.8); });
      o += `<ellipse cx="21" cy="-11" rx="10" ry="11" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>` + L(12, -16, 30, -16, INK, 1.4) + L(12, -6, 30, -6, INK, 1.4);
      o += box(-52, -50, 20, 50, WOOD, 2.2) + box(32, -50, 20, 50, WOOD, 2.2);
      /* timber, stacked for the taking */
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) o += C(104 + i * 15 + j * 7.5, -8 - j * 13, 7.5, WOOD, INK, 2) + C(104 + i * 15 + j * 7.5, -8 - j * 13, 2.6, 'none', INK, 1.1);
    } else {
      o += P('M-52,-50 l-22,8 l0,44 l22,-6Z', WOOD, INK, 2.2) + P('M52,-50 l22,8 l0,44 l-22,-6Z', WOOD, INK, 2.2);
      o += P('M-26,-126 l12,16 l10,-9 l12,19 l14,-13 l6,-13Z', INK) + flame(-6, -108, 0.66) + flame(30, -114, 0.46);
      o += P('M106,0 q-2,-14 8,-15 q10,1 8,15Z', HI, INK, 1.8);
    }
    return o;
  }

  /* hills and woods that close the river off: no open sea here */
  function hills() {
    const K = k.K;
    let o = land(`M-10,${HZ + 6} L-10,96 C140,70 260,92 390,118 C500,138 620,116 740,122 C880,130 960,94 1110,84 C1290,72 1440,104 1610,78 L1610,${HZ + 6}Z`, K.far[1], 1.5);
    o += land(`M-10,${HZ + 6} L-10,156 C160,146 330,160 480,166 C640,172 760,162 900,166 C1080,170 1300,148 1610,152 L1610,${HZ + 6}Z`, K.far[0], 1.5);
    /* rows of vines on the slopes */
    for (let i = 0; i < 12; i++) o += L(150 + i * 17, 106 + i * 2, 128 + i * 19, 146 + i, INK, 1.2, 'opacity=".28" stroke-dasharray="4 4"') + L(1210 + i * 17, 92 + (i % 3), 1190 + i * 20, 142, INK, 1.2, 'opacity=".28" stroke-dasharray="4 4"');
    for (let i = 0; i < 64; i++) { const x = 6 + i * 25.4 + ((i * 29) % 11); o += pine(x, HZ + 5, 20 + ((i * 17) % 15), [K.mid[0], K.mid[1]]); }
    return o;
  }
  const bank = (top, edge) => land(top, k.K.grass[1], 2.6) + P(edge, k.K.mid[0], INK, 2.2);
  const reedCorner = () => {
    const K = k.K;
    let o = land('M-10,600 L-10,478 C80,482 170,512 236,556 C262,574 270,590 276,600Z', K.near[1], 3) + land('M1610,600 L1610,470 C1510,476 1420,508 1356,552 C1328,572 1318,588 1314,600Z', K.near[1], 3);
    [[24, 548, 140], [88, 568, 120], [156, 590, 100]].forEach(([x, y, h]) => { o += reeds(x, y, h, K.ground[0]); });
    [[1572, 546, 146], [1504, 566, 124], [1434, 588, 102]].forEach(([x, y, h]) => { o += reeds(x, y, h, K.ground[0]); });
    return svg(o, 'l-near');
  };

  /* 1. The bend, with the watchtower and its chain across the water */
  const BEND = {
    far() { return svg(hills() + at(470, 160, 0.42, monastery()), 'l-far'); },
    mid() {
      const K = k.K;
      let o = bank('M-20,330 L-20,218 C120,208 260,216 380,234 C470,248 540,262 570,276 C480,298 320,304 210,324 C130,338 40,342 -20,340Z', 'M570,276 C480,298 320,304 210,324 C130,338 40,342 -20,340 L-20,354 C60,356 150,350 226,336 C330,316 490,312 570,276Z');
      [[16, 262, 122], [70, 290, 112], [122, 256, 100], [182, 282, 104], [240, 258, 84], [300, 280, 76], [356, 266, 58]].forEach(([x, y, h]) => { o += pine(x, y, h, [K.mid[0], K.grass[0]]); });
      o += bank('M1620,352 L1620,216 C1480,206 1330,218 1190,234 C1070,248 950,262 900,282 C980,304 1130,312 1270,328 C1400,342 1520,350 1620,350Z', 'M900,282 C980,304 1130,312 1270,328 C1400,342 1520,350 1620,350 L1620,366 C1500,366 1380,356 1256,342 C1110,326 960,316 900,282Z');
      [[1312, 262, 92], [1370, 292, 104], [1430, 264, 116], [1494, 304, 120], [1556, 276, 132]].forEach(([x, y, h]) => { o += pine(x, y, h, [K.mid[0], K.grass[0]]); });
      o += chain(548, 270, 1006, 296, 60) + box(538, 238, 18, 42, WOOD, 2.4);
      o += at(1060, 298, 1, tower()) + palisade(930, 1010, 304);
      return svg(o + gull(700, 60, 0.9) + gull(742, 74, 0.7), 'l-mid');
    },
    near: reedCorner
  };

  /* 2 and 3. The landing: the storehouse on one side, the bell on the other */
  const landing = (looted) => ({
    far() { return svg(hills() + (looted ? smoke(330, 104, 1.1) + smoke(372, 116, 0.8) : ''), 'l-far'); },
    mid() {
      const K = k.K;
      let o = bank('M-20,342 L-20,214 C110,202 250,210 370,230 C470,246 536,264 560,284 C470,304 320,312 210,330 C120,344 40,350 -20,348Z', 'M560,284 C470,304 320,312 210,330 C120,344 40,350 -20,348 L-20,362 C60,364 150,356 226,342 C330,322 480,318 560,284Z');
      [[14, 262, 124], [64, 288, 112], [112, 254, 96]].forEach(([x, y, h]) => { o += pine(x, y, h, [K.mid[0], K.grass[0]]); });
      o += at(316, 288, 1, storehouse(looted)) + jetty(486, 628, 306, 24);
      /* the monastery, on its own green hill */
      o += bank('M1620,356 L1620,148 C1500,142 1380,152 1270,172 C1170,190 1080,220 1040,262 C1060,292 1160,312 1290,330 C1410,346 1520,354 1620,354Z', 'M1040,262 C1060,292 1160,312 1290,330 C1410,346 1520,354 1620,354 L1620,370 C1500,370 1390,360 1276,344 C1140,326 1040,306 1040,262Z');
      o += P('M1100,300 C1150,282 1180,262 1196,232', null, K.ground[1], 11) + P('M1100,300 C1150,282 1180,262 1196,232', null, INK, 1.2, 'opacity=".4" stroke-dasharray="5 7"');
      o += at(1212, 230, 0.9, monastery());
      if (!looted) o += monk(1120, 280, 0.62) + monk(1140, 272, 0.6);
      return svg(o + gull(760, 66, 0.9) + gull(800, 82, 0.7), 'l-mid');
    },
    near: reedCorner
  });

  /* ── the hired captain's ship: the monks' cross, sewn over his own stripes ── */
  function bossShip(ready) {
    let s = root.VV.Art.ship('stripes');
    const yard = `<rect x="172" y="70" width="256" height="8" rx="4" fill="${INK}"/></g>`;
    const patch = P('M238,100 L364,96 L368,222 L234,226Z', HI, INK, 2.4) + P('M244,106 L358,102 L362,216 L240,220Z', null, INK, 1.5, 'stroke-dasharray="7 6"')
      + P('M289,112 h24 v36 h36 v24 h-36 v40 h-24 v-40 h-36 v-24 h36Z', INK);
    s = s.replace(yard, patch + yard);
    if (ready) {
      /* the shields come up off the rail and lock together */
      let w = '';
      [[124, 236], [160, 250], [196, 259], [232, 264], [268, 266], [304, 266], [340, 266], [376, 263], [412, 257], [448, 246], [480, 230]].forEach(([x, y], i) => {
        w += C(x, y - 6, 23, [MAD, HI, GRN][i % 3], INK, 3) + P(`M${x - 16},${y - 6} h32 M${x},${y - 22} v32`, null, i % 3 === 1 ? MAD : HI, 4) + C(x, y - 6, 6, INK);
      });
      s = s.replace(/<\/svg>\s*$/, w + '</svg>');
    }
    return s;
  }

  root.BELL = { BEND, landing, bossShip };
})(window);
