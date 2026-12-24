/* Tall Tale — the ships. Every ship has a face, and the face tells you how it is doing. */
(function () {
  "use strict";
  var I = window.Ink, s = I.s, p = I.p, l = I.l, st = I.st, loop = I.loop, line = I.line, ell = I.ell, INK = I.INK;
  var MINE = { skin: "#F2413A", skin2: "#C4203F", belly: "#FFE7AE", mane: "#FFC72E", hull: "#F0964A", hull2: "#B9552B", trim: "#FFF3D1", sail: ["#FFF3D1", "#F2413A"], shields: ["#FFC72E", "#2BB7B0", "#FFF3D1", "#F2413A"], blade: "#FFC72E" };
  var THEIRS = { skin: "#7D4FC4", skin2: "#4A2A8F", belly: "#D9C2F2", mane: "#FF5C8A", hull: "#6B4A9E", hull2: "#3D2673", trim: "#B79BE8", sail: ["#D9C2F2", "#5B34A6"], shields: ["#FF5C8A", "#9D7BE0", "#3D2673", "#D9C2F2"], blade: "#9D7BE0" };

  /* a carved head on a neck, looking right. mood: happy | worried | hurt | cross */
  function dragon(c, mood) {
    var o = "", hurt = mood === "hurt", worry = mood === "worried", cross = mood === "cross", i;
    [[-58, 236, 40], [-66, 176, 46], [-64, 114, 50], [-48, 54, 50], [-22, 2, 44], [8, -46, 40]].forEach(function (q, i) { var r = q[2]; o += I.at(q[0], q[1], r / 46, s(loop([[24, 26, 1], [-10, 18], [-50, -8, 1], [-24, -30], [26, -30, 1]]), c.mane, { s: [4, 10], to: c === MINE ? "#F28C1E" : "#C42A78" }), -8 + i * 12); });
    o += s(loop([[-64, 360, 1], [-72, 210], [-54, 90], [-14, 10], [60, -20], [92, 40], [58, 110], [44, 210], [60, 360, 1]]), c.skin, { to: c.skin2, s: [15, 4], h: [7, 5], in: p(loop([[30, 50], [100, 30], [120, 60], [66, 126], [54, 210], [76, 380], [24, 380], [8, 220], [14, 120]]), c.belly) + [96, 136, 176, 216, 256, 296, 336].map(function (y, n) { return l([[4, y + 6], [34, y + 10], [70, y]], 6, I.dark(c.belly, .35)); }).join("") });
    /* jaw */
    var drop = mood === "happy" ? 14 : hurt ? 6 : worry ? 0 : 8;
    o += s(loop([[24, 30], [100, 42], [176, 34 + drop], [222, 28 + drop], [232, 46 + drop], [204, 76 + drop], [120, 90 + drop], [36, 80]]), c.skin2, { s: [8, 14], h: [0, 0], noh: 1 });
    o += p(loop([[40, 20], [110, 30], [214, 14], [214, 34 + drop], [170, 50 + drop], [100, 58 + drop * .8], [44, 56]]), "#6E1440");
    if (mood === "happy") o += s(loop([[92, 52], [150, 52], [200, 50], [230, 74], [232, 108], [210, 120], [192, 100], [170, 78], [110, 74]]), "#FF7B9A", { w: 5, s: [6, 8], in: l([[130, 62], [180, 66], [210, 96]], 5, "#C93A66") });
    if (cross || worry || hurt) [[70, 1], [100, 1], [130, 1], [160, 1], [188, 1]].forEach(function (q) { o += s(I.poly([[q[0] - 11, 56 + drop], [q[0], 28 + drop * .6], [q[0] + 11, 54 + drop]]), "#FFF9EA", { w: 3.500, s: [3, 2] }); });
    /* horn, skull, snout */
    o += s(loop([[-6, -40], [-46, -84], [-60, -134, 1], [-20, -112], [30, -76]]), c.belly, { s: [6, 10] });
    o += s(loop([[-46, 26], [-44, -50], [0, -98], [66, -100], [104, -62], [160, -54], [206, -76], [246, -58], [256, -14], [236, 16], [176, 26], [110, 36], [50, 50], [-8, 56]]), c.skin, { to: c.skin2, s: [10, 15], h: [6, 8], in: p(ell(10, 6, 9), c.skin2, .7) + p(ell(-12, -16, 6), c.skin2, .7) + p(ell(30, 24, 5), c.skin2, .7) + p(ell(122, -34, 20, 8), I.lite(c.skin, .5), .7) });
    o += s(ell(222, -52, 24, 20), c.skin, { s: [7, 9], in: p(ell(228, -52, 10, 8), INK) });
    [[196, 20], [160, 26], [122, 32]].forEach(function (q) { o += s(I.poly([[q[0] - 12, q[1] - 6], [q[0] + 12, q[1] - 8], [q[0] + 1, q[1] + 24]]), "#FFF9EA", { w: 4, s: [4, 2] }); });
    /* eye */
    if (hurt) o += s(ell(54, -84, 36, 38), "#FFF9EA", { w: 5, s: [-3, -12], noh: 1, sc: "#C9BDEB" }) + st("M36,-102l36,36M72,-102l-36,36", 11);
    else o += s(ell(54, -84, 36, 38), "#FFF9EA", { w: 5, s: [-3, -12], noh: 1, sc: "#C9BDEB", in: p(ell(worry ? 48 : 68, worry ? -68 : -80, 17, 19), INK) + p(ell(worry ? 43 : 62, worry ? -76 : -88, 6), "#fff") });
    if (cross) o += s(loop([[4, -132, 1], [60, -112], [102, -72, 1], [96, -98], [60, -136]]), c.skin2, { w: 5, s: [4, 6] });
    if (worry) o += s(loop([[10, -108, 1], [40, -138], [86, -140, 1], [50, -122]]), c.skin2, { w: 5, s: [4, 6] }) + s("M148,-108C168,-84 176,-70 164,-58C152,-48 136,-58 138,-74Z", "#7FE0FF", { w: 4, s: [4, 4] });
    if (mood === "happy") o += l([[18, -128], [52, -142], [88, -122]], 12, c.skin2);
    if (hurt) { o += s(loop([[-50, -60], [30, -122], [70, -128], [60, -104], [-36, -34]]), "#FFF3D1", { w: 5, s: [4, 6] }) + s(loop([[-46, 100], [70, 60], [76, 84], [-54, 130]]), "#FFF3D1", { w: 5, s: [4, 6] }); [[0, 0], [22, -14]].forEach(function (q) { o += st("M" + (-28 + q[0]) + "," + (92 + q[1]) + "l10,22M" + (-18 + q[0]) + "," + (90 + q[1]) + "l-10,26", 3, "#D9A25A"); }); }
    return o;
  }

  /* the same, for a boar: snout, tusks, a bad temper */
  function boar(c, mood) {
    var o = "", hurt = mood === "hurt", worry = mood === "worried";
    [[-62, 220, 40], [-68, 160, 46], [-62, 98, 52], [-44, 38, 54], [-16, -20, 54], [24, -66, 48]].forEach(function (q, i) { o += I.at(q[0], q[1], q[2] / 46, s(loop([[24, 26, 1], [-6, 22], [-48, 20, 1], [-18, 0], [-52, -22, 1], [26, -34, 1]], .1), c.mane, { s: [4, 10], to: "#C42A78" }), -4 + i * 13); });
    o += s(loop([[-64, 360, 1], [-72, 210], [-54, 90], [-14, 10], [60, -20], [92, 40], [58, 110], [44, 210], [60, 360, 1]]), c.skin, { to: c.skin2, s: [15, 4], h: [7, 5], in: st("M-70,150L80,120M-70,176L80,146M-80,290L80,270M-80,316L80,296", 9, c.belly) });
    o += s(loop([[30, 40], [110, 60], [180, 54], [206, 60], [196, 92], [120, 106], [40, 90]]), c.skin2, { s: [8, 14], noh: 1 }) + p(loop([[50, 40], [180, 40], [186, 66], [110, 78], [56, 66]]), "#6E1440");
    [[80, 0], [108, 2], [136, 2]].forEach(function (q) { o += s(I.poly([[q[0] - 11, 74], [q[0], 48], [q[0] + 11, 73]]), "#FFF9EA", { w: 3.500, s: [3, 2] }); });
    o += s(loop([[-10, -60], [-40, -116], [-20, -150, 1], [20, -126], [44, -80]]), c.skin, { s: [6, 10], in: p(loop([[-4, -76], [-22, -112], [-12, -132], [16, -110], [26, -80]]), "#FF8FB0") });
    o += s(loop([[-46, 26], [-48, -50], [-6, -104], [66, -106], [116, -62], [176, -40], [226, -36], [232, 34], [176, 46], [110, 46], [50, 56], [-8, 58]]), c.skin, { to: c.skin2, s: [10, 15], h: [6, 8], in: l([[128, -50], [140, -20], [132, 10]], 7, c.skin2) + l([[156, -42], [168, -14], [160, 14]], 7, c.skin2) });
    o += s(loop([[210, -58], [252, -50], [264, 0], [250, 48], [212, 50], [196, 0]]), "#FF8FB0", { to: "#E0528A", s: [8, 10], in: p(ell(232, -20, 9, 13), INK) + p(ell(234, 18, 9, 13), INK) });
    [[118, 62], [176, 58]].forEach(function (q, i) { o += s(loop([[q[0] - 18, q[1], 1], [q[0] + 20, q[1], 1], [q[0] + 34, q[1] - 30], [q[0] + 22, q[1] - 74 + i * 12, 1], [q[0] - 6, q[1] - 36]]), "#FFF3D1", { w: 5, s: [6, 8] }); });
    if (hurt) o += s(ell(54, -70, 30, 32), "#FFF9EA", { w: 5, s: [-3, -10], noh: 1, sc: "#C9BDEB" }) + st("M40,-86l28,30M68,-86l-28,30", 10);
    else o += s(ell(54, -70, 30, 32), "#FFF9EA", { w: 5, s: [-3, -10], noh: 1, sc: "#C9BDEB", in: p(ell(worry ? 46 : 66, worry ? -58 : -66, 13, 15), INK) + p(ell(worry ? 42 : 61, worry ? -64 : -72, 5), "#fff") });
    o += worry || hurt ? s(loop([[10, -92, 1], [40, -120], [90, -120, 1], [52, -104]]), c.skin2, { w: 5, s: [4, 6] }) : s(loop([[2, -120, 1], [60, -104], [106, -64, 1], [100, -92], [62, -126]]), c.skin2, { w: 5, s: [4, 6] });
    return o;
  }

  /* a sail as a grid bent by the wind: u across, v down */
  function sailAt(u, v) { var b = Math.sin(Math.PI * Math.min(1, v * 1.06)); return [300 + 350 * u + b * (46 + 62 * u) - v * 24 * (1 - u) + v * 16 * u, 84 - 32 * u + 372 * v + Math.sin(Math.PI * u) * (22 * v - 8)]; }
  function band(a, b, v0, v1) { var q = [], i; for (i = 0; i <= 10; i++) q.push(sailAt(a, v0 + (v1 - v0) * i / 10)); for (i = 10; i >= 0; i--) q.push(sailAt(b, v0 + (v1 - v0) * i / 10)); return I.poly(q); }
  function sail(c, state, mark) {
    var N = 7, i, q = [], inn = "", o = "", id = "m" + Math.random().toString(36).slice(2, 8);
    for (i = 0; i <= 14; i++) q.push(sailAt(i / 14, 0)); for (i = 1; i <= 14; i++) q.push(sailAt(1, i / 14)); for (i = 13; i >= 0; i--) q.push(sailAt(i / 14, 1)); for (i = 13; i >= 1; i--) q.push(sailAt(0, i / 14));
    for (i = 1; i < N; i += 2) inn += p(band(i / N, (i + 1) / N, 0, 1), c.sail[1]);
    inn += p(band(.74, 1, 0, 1), "#3B1A8F", .22) + p(band(0, 1, .86, 1), "#3B1A8F", .16) + [.18, .5, .8].map(function (v) { return st(line([0, .25, .5, .75, 1].map(function (u) { return sailAt(u, v); })), 3, INK, 'opacity=".3"'); }).join("");
    inn += mark || "";
    var body = s(I.poly(q), c.sail[0], { s: [12, 12], h: [7, 7], w: 6, in: inn });
    var holes = state === "out" ? [[[.08, .3], [.2, .22], [.3, .5], [.22, 1.1], [.05, 1.1]], [[.4, .5], [.5, .3], [.6, .56], [.66, 1.1], [.42, 1.1]], [[.72, .16], [.86, .24], [1.1, .5], [1.1, 1.1], [.82, 1.1], [.78, .6]]] : state === "hurt" ? [[[.12, .55], [.2, .42], [.27, .58], [.22, .74], [.14, .7]], [[.62, .26], [.72, .2], [.76, .38], [.68, .46]], [[.7, .9], [.78, .72], [.84, 1.1], [.72, 1.1]]] : [];
    if (!holes.length) return body;
    var hp = holes.map(function (h) { return I.poly(h.map(function (v) { return sailAt(v[0], v[1]); })); });
    o = '<defs><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="700"><rect width="1000" height="700" fill="#fff"/><path d="' + hp.join("") + '" fill="#000"/></mask></defs><g mask="url(#' + id + ')">' + body + st(hp.join(""), 12) + "</g>";
    if (state === "hurt") { var a = sailAt(.42, .5); o += I.at(a[0], a[1], 1, s(I.poly([[-34, -28], [32, -34], [36, 26], [-30, 34]]), "#2BB7B0", { w: 5, s: [5, 6] }) + st("M-40,-10l14,2M-10,-40l2,14M40,-8l-14,2M4,40l-2,-14M-38,18l12,-2M20,-40l0,12", 4), 6); }
    return o;
  }
  var EMBLEM = {
    gull: function () { return I.at(520, 262, .95, s(loop([[-90, -34, 1], [-50, -52], [-12, -20], [0, 0], [12, -22], [52, -58], [96, -40, 1], [62, -22], [40, 8], [16, 34], [0, 60, 1], [-18, 34], [-42, 10], [-60, -18]]), "#FFC72E", { s: [8, 10], w: 6 })); },
    teeth: function () { return I.at(520, 262, 1, s(ell(0, -10, 74, 66), "#FF5C8A", { s: [10, 12] }) + s(loop([[-46, 34, 1], [46, 34, 1], [40, 76], [-40, 76]]), "#FF5C8A", { s: [8, 6], in: st("M-18,40v40M0,40v40M18,40v40", 5) }) + p(ell(-28, -10, 19, 23), INK) + p(ell(28, -10, 19, 23), INK) + p(I.poly([[0, 12], [10, 30], [-10, 30]]), INK)); }
  };

  /* o: pal, head, mood, sail (""|hurt|out), hull, weapons, crew (list of people), mark, cargo */
  function ship(o) {
    var c = o.pal || MINE, H = window.People, out = "", i, X, Y;
    var gun = function (u) { return [100 + 746 * u, 606 - 128 * Math.pow(Math.abs(2 * (u - .475)), 2.2)]; };
    /* far side, mast, ropes */
    out += st("M480,30L178,520M480,30L792,470", 5) + st("M480,30L178,520M480,30L792,470", 2, "#E8C07A");
    out += s(loop([[464, 10, 1], [494, 10, 1], [500, 620, 1], [456, 620, 1]]), "#C97B3D", { to: "#8A4B2A", s: [9, 2], h: [4, 1] });
    var yard = s(loop([[262, 84], [280, 66], [480, 48], [676, 28], [690, 42], [676, 56], [480, 76], [284, 98]]), "#C97B3D", { s: [2, 8] });
    out += o.sail === "out" ? I.g("rotate(9 480 60)", sail(c, "out", o.mark ? EMBLEM[o.mark]() : "") + yard) : sail(c, o.sail, o.mark ? EMBLEM[o.mark]() : "") + yard;
    out += s(loop([[476, -8, 1], [430, -30], [380, -14], [330, -38, 1], [350, -4], [326, 22, 1], [380, 16], [430, 0], [476, 20, 1]]), c.skin, { s: [4, 9] }) + s(ell(480, 4, 15), c.mane, { w: 5, s: [4, 5] });
    /* tail */
    out += s(loop([[236, 620, 1], [140, 560], [92, 450], [90, 350], [124, 290], [180, 282], [206, 322], [190, 362], [156, 356], [156, 332, 1], [140, 350], [146, 440], [190, 520], [290, 580, 1]]), c.hull, { to: c.hull2, s: [12, 8], h: [6, 7], in: l([[112, 360], [116, 450], [170, 540]], 7, c.hull2) });
    /* the prize, if it is aboard */
    if (o.bell !== undefined) out += I.at(232, 560, .62, window.Places.bell(o.bell), -4);
    /* cargo */
    if (o.bell === undefined && o.cargo !== "out") out += I.at(232, 520, .9, s(I.poly([[-52, -60], [30, -66], [34, 30], [-50, 34]]), "#D9803A", { to: "#A8562B", s: [9, 10], in: st("M-60,-30L40,-36M-16,-66V40", 7, "#7E3A28") }) + s(loop([[44, -44], [80, -50], [104, -36], [106, 30], [44, 34], [36, -10]]), "#2BB7B0", { s: [9, 8], in: st("M30,-22L112,-26M34,12L112,8", 7, "#14807F") }), -7);
    /* crew behind the rail */
    (o.crew || []).forEach(function (n, k, a) { if (!n) return; var u = .27 + .48 * (k + .5) / a.length, q = gun(u); out += I.at(q[0] - 50, q[1] - 122 + (k % 2) * 10, .5, H.head(n), k % 2 ? 4 : -5); });
    if (o.weapons !== "out") [[.32, -8], [.36, 4], [.66, -4], [.7, 9]].forEach(function (q) { var a = gun(q[0]); out += I.at(a[0], a[1] - 30, 1, s(I.poly([[-5, -130], [5, -130], [6, 40], [-6, 40]]), "#C97B3D", { w: 4, s: [4, 0] }) + s(loop([[0, -186, 1], [18, -150], [6, -122, 1], [-6, -122, 1], [-18, -150]]), "#D8E6F5", { w: 5, s: [8, 2], sc: "#8088CC" }), q[1]); });
    /* neck and head go behind the hull's bow plank */
    out += I.at(760, 268, .82, (o.head === "boar" ? boar : dragon)(c, o.mood || "happy"), 4);
    /* hull */
    var top = [], bot, k; for (i = 0; i <= 12; i++) top.push(gun(i / 12));
    var d = "M" + top.map(function (q) { return q.map(Math.round); }).join("L") + "C852,590 740,744 460,750C220,748 96,620 100,490Z", rail = "M" + top.map(function (q) { return q.map(Math.round); }).join("L");
    var str = ""; [36, 78, 122, 160].forEach(function (y, n) { str += st("M96," + (520 + y * .9) + "C240," + (640 + y) + " 660," + (640 + y) + " 856," + (500 + y * .9), 6, c.hull2); });
    var nails = ""; for (i = 0; i < 12; i++) nails += p(ell(180 + i * 54, 660 + 26 * Math.sin(i / 11 * Math.PI) - 8, 4), INK, .5);
    if (o.hull === "hurt" || o.hull === "out") str += p(I.poly([[560, 660], [590, 640], [604, 664], [640, 660], [622, 690], [630, 716], [596, 706], [572, 722], [574, 690]]), INK);
    out += s(d, c.hull, { to: c.hull2, s: [16, 20], h: [7, 9], w: 7, in: str + nails + st(rail, 46) + st(rail, 34, c.trim) });
    if (o.hull === "hurt" || o.hull === "out") out += I.at(556, 676, 1, s(I.poly([[-58, -14], [66, -18], [64, 8], [-60, 14]]), "#FFD98A", { w: 5, s: [4, 6], in: p(ell(-44, 0, 4), INK) + p(ell(50, -6, 4), INK) }), -16) + (o.hull === "out" ? I.at(330, 690, 1, s(I.poly([[-58, -14], [66, -18], [64, 8], [-60, 14]]), "#FFD98A", { w: 5, s: [4, 6] }), 14) : "");
    /* shields */
    for (i = 0; i < 8; i++) { var q = gun(.1 + i * .115), col = c.shields[i % 4]; if (o.weapons === "out" && i % 3 !== 1) continue; if (o.weapons === "hurt" && i % 3 === 2) continue;
      out += I.at(q[0], q[1] + 30, .98, s(ell(0, 0, 37, 39), col, { s: [8, 10], h: [4, 5], in: i % 2 ? st("M0,-40V40M-40,0H40", 13, I.dark(col, .42)) : p("M0,0L40,-40V40ZM0,0L-40,-40V40Z", I.dark(col, .4)) }) + s(ell(0, 0, 12), "#FFF3D1", { w: 4.500, s: [4, 5] }), i * 13 - 30); }
    /* oars */
    for (i = 0; i < 6; i++) { X = 214 + i * 88; Y = 652 + 22 * Math.sin((i + .5) / 6 * Math.PI); out += I.at(X, Y, 1, s(I.poly([[-5, -8], [6, -8], [6, 120], [-5, 120]]), "#E8B06A", { w: 4.500, s: [4, 0] }) + s(loop([[-7, 106], [7, 106], [16, 140], [12, 176], [-12, 176], [-16, 140]]), c.blade, { w: 5, s: [7, 4] }), 17 - i * 1.5); }
    return out;
  }
  /* only the Bell, as it stands in the stern: drawn again on top when everything else loses its colour */
  function bellOnly(k) { return '<defs><linearGradient id="bf" x1="0" y1="0" x2="0" y2="1"><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="bm"><path d="M60,150H420V545L340,592L240,580L160,545L60,500Z" fill="url(#bf)"/></mask></defs><g mask="url(#bm)">' + I.at(232, 560, .62, window.Places.bell(k), -4) + "</g>"; }
  window.Ships = { bellOnly: bellOnly, MINE: MINE, THEIRS: THEIRS, dragon: dragon, boar: boar, ship: ship, sail: sail, EMBLEM: EMBLEM, sailAt: sailAt };
})();
