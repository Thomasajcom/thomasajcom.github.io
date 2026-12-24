/* Tall Tale — the world. Scenery has no ink line. Only things that matter have one. */
(function () {
  "use strict";
  var I = window.Ink, s = I.s, p = I.p, l = I.l, st = I.st, loop = I.loop, line = I.line, ell = I.ell, blob = I.blob, poly = I.poly, at = I.at, INK = I.INK;

  /* time of day: sky top to bottom, sea far to near, cloud, foam, tint laid over a painted scene */
  var TIME = {
    day: { sky: ["#1597E5", "#3CC3F2", "#9BE8EE", "#FFF3BF"], sea: ["#5FD9DC", "#35C6D2", "#19AFC8", "#1096BC", "#0B7CAB", "#0C6298"], cloud: ["#FFFFFF", "#D3E3FF", "#9FB4F2"], sun: "#FFE45C", foam: "#FFFDF0", hill: ["#8FD3E8", "#6FBFE0", "#59A8D6"], snow: "#FFFFFF" },
    gold: { sky: ["#5B3FB8", "#C24FA8", "#FF7E5F", "#FFD56B"], sea: ["#FFB765", "#F28A6A", "#C9628A", "#8F4A9C", "#5F3A98", "#42297F"], cloud: ["#FFE3A8", "#FF9F7E", "#C45A9E"], sun: "#FFF3A8", foam: "#FFF1CC", hill: ["#D978A0", "#A857A0", "#77429A"], snow: "#FFD9B0" },
    night: { sky: ["#141452", "#22329A", "#2F62C4", "#5FB6E0"], sea: ["#4AA3D8", "#2F7FC4", "#2560AE", "#1E4694", "#1B327C", "#162463"], cloud: ["#8FB4F2", "#5C7BD9", "#3B4FB0"], sun: "#FFF6C9", foam: "#CFEFFF", hill: ["#3F74C4", "#2F54A8", "#243C8C"], snow: "#BFE2FF" },
    storm: { sky: ["#2B2A6B", "#4A4FA3", "#6D8CC4", "#B8E0C8"], sea: ["#6FB8B8", "#4495A6", "#317A96", "#266285", "#214C74", "#1D3862"], cloud: ["#B8C4EE", "#7C86CC", "#4F54A0"], sun: "#E8F7D0", foam: "#F0FFF4", hill: ["#6480BC", "#5064A6", "#414C90"], snow: "#D6E6FF" }
  };

  function sky(t, W, H, sx, sy, r) {
    var T = TIME[t], q = I.grad(T.sky), o = q.def + '<rect width="' + W + '" height="' + H + '" fill="' + q.url + '"/>', i, R = I.rnd(5);
    if (sx !== undefined) {
      if (t === "night") { for (i = 0; i < 90; i++) { var a = R() * W, b = R() * H * .75, k = 1.5 + R() * 3.5; o += p("M" + a + "," + (b - k * 2.4) + "Q" + a + "," + b + " " + (a + k * 2.4) + "," + b + "Q" + a + "," + b + " " + a + "," + (b + k * 2.4) + "Q" + a + "," + b + " " + (a - k * 2.4) + "," + b + "Q" + a + "," + b + " " + a + "," + (b - k * 2.4), "#FFF6D0", .4 + R() * .6); } }
      else for (i = 0; i < 18; i++) { var A = i / 18 * Math.PI * 2 + .1, B = A + .16; o += p("M" + sx + "," + sy + "L" + (sx + Math.cos(A) * 2200) + "," + (sy + Math.sin(A) * 2200) + "L" + (sx + Math.cos(B) * 2200) + "," + (sy + Math.sin(B) * 2200) + "Z", "#FFFBD6", t === "storm" ? .05 : .13); }
      o += I.glow(sx, sy, r * 3.4, T.sun, .75) + s(ell(sx, sy, r), T.sun, { w: 0, s: t === "night" ? [r * .16, r * .12] : [-r * .1, -r * .1], h: [0, 0], noh: 1, sc: t === "night" ? "#B9C7F2" : "#FFFBE0", in: t === "night" ? p(ell(sx - r * .3, sy - r * .2, r * .2), "#E6D9B8", .8) + p(ell(sx + r * .24, sy + r * .3, r * .28), "#E6D9B8", .7) + p(ell(sx + r * .3, sy - r * .42, r * .12), "#E6D9B8", .8) : "" });
    }
    return o;
  }
  /* a fat curled cloud, about 420 by 190 */
  function cloud(t, n) {
    var c = TIME[t].cloud, S = [[[70, 130, 56], [140, 84, 66], [226, 66, 74], [306, 100, 62], [366, 136, 48], [220, 134, 70]], [[60, 140, 44], [120, 110, 58], [196, 74, 56], [262, 112, 62], [330, 138, 46], [190, 142, 50]], [[80, 136, 50], [160, 90, 74], [250, 116, 58], [310, 142, 40], [180, 146, 50]]][n % 3];
    var curl = function (x, y, r, k) { return st("M" + (x - r * k) + "," + (y + r * .4) + "a" + r + "," + r + " 0 1 " + (k > 0 ? 1 : 0) + " " + r * 1.5 * k + "," + r * .5 + "a" + r * .6 + "," + r * .6 + " 0 1 " + (k > 0 ? 1 : 0) + " " + -r * .8 * k + "," + -r * .5, 8, c[1]); };
    return s(blob(S) + "M50,120H" + (S[S.length - 2][0] + 20) + "V178H50Z", c[0], { w: 0, s: [10, 26], h: [0, 0], noh: 1, sc: c[1], in: p("M0,164H440V220H0Z", c[2], .5) + curl(S[1][0] + 12, S[1][1] + 8, 30, 1) + curl(S[3][0] + 2, S[3][1] + 6, 24, -1) });
  }
  function hills(t, W, y, n) {
    var T = TIME[t], o = "", R = I.rnd(n || 3), k, i;
    for (k = 0; k < 2; k++) { var c = T.hill[k], x = -120 - k * 90; while (x < W + 100) { var w = 230 + R() * 190, h = (150 + R() * 150) * (k ? .72 : 1), m = x + w * (.42 + R() * .16), lean = (R() - .5) * 50, id = "h" + Math.round(R() * 1e7);
      var d = "M" + (x - 40) + "," + (y + 4) + "C" + (x + w * .22) + "," + (y - 10) + " " + (m - 54 + lean) + "," + (y - h * .7) + " " + (m + lean) + "," + (y - h) + "C" + (m + 46 + lean) + "," + (y - h * .74) + " " + (x + w * .8) + "," + (y - 20) + " " + (x + w + 50) + "," + (y + 4) + "Z";
      o += '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' + p(d, c) + '<g clip-path="url(#' + id + ')">' + p("M" + (m + lean) + "," + (y - h - 8) + "C" + (m + 8) + "," + (y - h * .6) + " " + (m - 30) + "," + (y - h * .3) + " " + (m + 20) + "," + (y + 10) + "H" + (x + w + 100) + "V" + (y - h) + "Z", I.dark(c, .22)) + p("M" + (m - 120) + "," + (y - h * 1.1) + "H" + (m + 130) + "V" + (y - h * .74) + "q-16,26 -30,4q-14,34 -34,4q-10,44 -34,2q-16,30 -36,0q-14,22 -34,-6q-12,20 -32,-4Z", T.snow) + p("M" + (m + lean + 2) + "," + (y - h - 8) + "L" + (m + 14) + "," + (y - h * .55) + "L" + (m + 140) + "," + (y - h * .5) + "V" + (y - h) + "Z", I.dark(c, .3), .35) + "</g>";
      x += w * .74; } }
    return o;
  }
  function pine(x, y, k, c) { return at(x, y, k, s(poly([[-7, -20], [7, -20], [9, 6], [-9, 6]]), "#A8562B", { w: 0, s: [5, 0] }) + [[0, 58], [-34, 46], [-66, 34]].map(function (q) { return s(loop([[-q[1], q[0] - 16, 1], [-q[1] * .34, q[0] - 44], [4, q[0] - 86, 1], [q[1] * .4, q[0] - 44], [q[1], q[0] - 14, 1], [q[1] * .4, q[0] - 8], [0, q[0] - 14], [-q[1] * .5, q[0] - 6]]), c || "#1FA86B", { w: 0, s: [q[1] * .5, 4], h: [3, 3] }); }).join("")); }
  /* a rock with a grass wig. w across, h high, stands on y = 0 */
  function skerry(w, h, seed, o) {
    o = o || {}; var R = I.rnd(seed || 1), c = o.c || "#8C7BD0", top = [], i, n = 6; for (i = 0; i <= n; i++) top.push([-w / 2 + w * i / n + (R() - .5) * w * .05, -h * (.55 + .45 * Math.sin(Math.PI * (i + .5) / (n + 1))) * (.82 + R() * .3)]);
    var a = s(loop([[-w * .56, 30, 1]].concat(top, [[w * .58, 30, 1]]), .2), c, { w: 0, s: [w * .2, 6], h: [6, 8], to: I.dark(c, .3), in: [.25, .55, .8].map(function (u) { return l([[-w / 2 + w * u, -h * .55], [-w / 2 + w * u + 8, -h * .3], [-w / 2 + w * u - 8, 0]], 8, I.dark(c, .5)); }).join("") });
    if (o.bare) return a;
    var g = top.map(function (q, k) { return [q[0] * 1.08, q[1] - 6]; }), low = top.slice().reverse().map(function (q, k) { return [q[0] * 1.06, q[1] + h * (k % 2 ? .3 : .12) + 6]; });
    return a + s(loop(g.concat(low), .19), "#6CCB4F", { w: 0, to: "#2FA866", s: [w * .06, 10], h: [4, 6] }) + (o.pines || []).map(function (q) { return pine(q[0], q[1], q[2]); }).join("");
  }
  /* the foam curl that sits on a wave */
  function curl(t) { var T = TIME[t]; return s("M0,70C40,66 60,52 74,28C84,8 108,-4 130,6C152,18 152,46 132,54C114,60 100,46 108,34C96,44 100,66 122,70C150,76 180,70 200,70C160,92 60,92 0,70Z", T.foam, { w: 0, s: [4, 9], h: [0, 0], noh: 1, sc: I.mix(T.sea[1], T.foam, .45) }); }

  /* ── the sea, drawn live ── */
  function crest(u) { u += .11 * Math.sin(u * 2 * Math.PI); return 1 - Math.pow(Math.abs(Math.sin(Math.PI * u)), 1.02); }
  /* o: t time, y0, y1, a..b layers, calm, curl sprite */
  function sea(x, W, tm, o) {
    var T = TIME[o.t || "day"], n = o.n || 6, i, k;
    for (i = o.a || 0; i < (o.b === undefined ? n : o.b); i++) {
      var u = i / (n - 1), y = o.y0 + (o.y1 - o.y0) * Math.pow(u, 1.5), L = 80 + u * 300, A = (4 + u * 34) * (o.calm || 1), off = tm * (9 + u * 26) * (i % 2 ? 1 : -.7) + i * 61, bob = Math.sin(tm * .9 + i * 1.3) * (1 + u * 5);
      var path = function () { x.beginPath(); for (k = -L; k <= W + L; k += L / 22) { var v = (k + off) / L, Y = y + bob - A * crest(v); k === -L ? x.moveTo(k, Y) : x.lineTo(k, Y); } };
      path(); x.lineTo(W + L, 950); x.lineTo(-L, 950); x.closePath(); var g = x.createLinearGradient(0, y - A, 0, y + 60 + u * 130); g.addColorStop(0, I.lite(T.sea[Math.min(5, i)], .18)); g.addColorStop(1, T.sea[Math.min(5, i)]); x.fillStyle = g; x.fill();
      x.lineJoin = "round"; x.lineCap = "round"; path(); x.strokeStyle = T.foam; x.globalAlpha = .55 + u * .35; x.lineWidth = 2 + u * 5; x.stroke();
      x.globalAlpha = .3; x.lineWidth = 2 + u * 4; for (k = -1; k * L < W + L; k++) { var cx = k * L - ((off % L) + L) % L + L * .5, cy = y + bob + 14 + u * 26; x.beginPath(); x.moveTo(cx - L * .2, cy); x.quadraticCurveTo(cx, cy + 6 + u * 9, cx + L * .22, cy - 2); x.stroke(); } x.globalAlpha = 1;
      if (o.curl && i >= 2) for (k = 0; k * L < W + 2 * L; k++) { if ((k + Math.floor(off / L) + i) % 2) continue; var z = (.16 + u * .5), px = k * L - ((off % L) + L) % L; x.drawImage(o.curl, px - 124 * z, y + bob - A - 40 * z, 200 * z, 100 * z); }
    }
  }
  function glints(x, W, tm, y0, y1, c, n) { x.fillStyle = c || "#FFFEE8"; var R = I.rnd(11), i; for (i = 0; i < (n || 16); i++) { var a = R() * W, b = y0 + R() * (y1 - y0), z = Math.max(0, Math.sin(tm * (1.4 + R()) + R() * 7)) * (4 + R() * 9); if (z < .5) continue; x.beginPath(); x.moveTo(a, b - z * 1.6); x.quadraticCurveTo(a, b, a + z * 1.6, b); x.quadraticCurveTo(a, b, a, b + z * 1.6); x.quadraticCurveTo(a, b, a - z * 1.6, b); x.quadraticCurveTo(a, b, a, b - z * 1.6); x.fill(); } }

  /* ── home. Every building stands on y = 0 and leans a little. ── */
  var wood = "#D9803A", wood2 = "#A24F2E";
  function planks(x0, x1, y0, y1, n) { var o = "", i; for (i = 1; i < n; i++) { var x = x0 + (x1 - x0) * i / n; o += st("M" + x + "," + y0 + "L" + (x + (i % 2 ? 3 : -3)) + "," + y1, 4, "#8A3F2E"); } return o; }
  function door(x, y, w, h, c) { return s("M" + (x - w / 2) + "," + y + "V" + (y - h * .6) + "Q" + (x - w / 2) + "," + (y - h) + " " + x + "," + (y - h) + "Q" + (x + w / 2) + "," + (y - h) + " " + (x + w / 2) + "," + (y - h * .6) + "V" + y + "Z", c, { w: 5, s: [6, 4], in: st("M" + (x - w * .16) + "," + (y - h) + "V" + y + "M" + (x + w * .18) + "," + (y - h) + "V" + y, 3, I.dark(c, .5)) + p(ell(x + w * .3, y - h * .4, 4), "#FFE07A") }); }
  function win(x, y, w, h, on) { return s(poly([[x - w / 2, y - h / 2], [x + w / 2 + 2, y - h / 2 - 3], [x + w / 2, y + h / 2], [x - w / 2 - 2, y + h / 2 + 2]]), on === 0 ? "#3E8FC4" : "#FFE066", { w: 5, s: [3, 4], to: on === 0 ? "" : "#FFA93B", in: st("M" + x + "," + (y - h) + "V" + (y + h) + "M" + (x - w) + "," + y + "H" + (x + w), 4) }); }
  function grassroof(pts, c, fl) { var o = s(loop(pts, .18), c || "#6CCB4F", { to: c ? I.dark(c, .25) : "#2FA05F", s: [18, 16], h: [7, 9], in: "" }); (fl || []).forEach(function (q, i) { o += s(blob([[q[0] - 6, q[1], 6], [q[0] + 6, q[1], 6], [q[0], q[1] - 7, 6], [q[0], q[1] + 6, 6]]), ["#FF5C8A", "#FFD23F", "#FFFFFF"][i % 3], { w: 3, s: [2, 3], h: [1, 1] }) + p(ell(q[0], q[1], 3), "#FF9A2E"); }); return o; }
  function finial(x, y, k, c) { return at(x, y, 1, s(loop([[-16, 34, 1], [-10, 0], [6, -34], [40, -56], [70, -40, 1], [48, -30], [58, -16, 1], [30, -20], [16, 6], [14, 34, 1]]), c || "#F2413A", { w: 5, s: [6, 6] }) + p(ell(38, -42, 5), INK), 0).replace("scale(1)", "scale(" + k + " " + Math.abs(k) + ")"); }
  var B = {
    hall: function () { return s(poly([[-190, 0], [-176, -104], [180, -112], [196, 0]]), wood, { to: wood2, s: [18, 8], in: planks(-184, 190, -120, 4, 13) }) + door(0, 0, 62, 92, "#F2413A") + win(-112, -52, 36, 40) + win(112, -56, 36, 40) + s(ell(-56, -66, 24), "#FFC72E", { w: 5, s: [5, 6], in: st("M-56,-92v52M-82,-66h52", 9, "#C9552B") }) + s(ell(58, -68, 24), "#2BB7B0", { w: 5, s: [5, 6], in: st("M58,-94v52M32,-68h52", 9, "#FFF3D1") }) + grassroof([[-232, -84, 1], [-196, -168], [-150, -250], [-60, -292], [60, -296], [150, -262], [204, -176], [240, -92, 1], [120, -110], [0, -96], [-120, -108]], "", [[-120, -190], [-40, -240], [70, -190], [140, -220]]) + finial(-170, -250, -1.1) + finial(168, -256, 1.1) + s(poly([[34, -340], [78, -346], [80, -270], [38, -266]]), "#A79AE0", { s: [10, 6] }); },
    smithy: function () { return s(poly([[-104, 0], [-96, -92], [98, -98], [110, 0]]), "#A79AE0", { to: "#6E5CC0", s: [14, 8], in: [[-70, -70], [-20, -40], [-80, -24], [60, -80], [84, -34]].map(function (q) { return st("M" + q[0] + "," + q[1] + "q14,-10 30,0", 5, "#5A48A8"); }).join("") }) + s("M-4,0V-46Q-4,-78 34,-78Q72,-78 72,-46V0Z", "#5A1F3F", { w: 6, noh: 1, in: I.glow(34, -14, 60, "#FF7A2E", 1) + p(loop([[4, 4], [10, -24], [22, -14], [34, -52], [46, -18], [60, -30], [66, 4]]), "#FFC72E") }) + door(-56, 0, 44, 70, "#2E9BD6") + grassroof([[-134, -76, 1], [-104, -140], [-50, -196], [40, -204], [104, -152], [140, -84, 1], [60, -98], [-40, -90]], "#FF9A3C") + s(poly([[44, -290], [92, -298], [98, -170], [48, -166]]), "#A79AE0", { to: "#6E5CC0", s: [12, 6] }) + s(poly([[36, -300], [100, -310], [102, -286], [38, -278]]), "#D7CCF7", { s: [6, 6] }) + at(142, 0, .8, s(loop([[-44, -58, 1], [40, -62], [60, -54, 1], [30, -36], [22, -18], [34, 0, 1], [-34, 0, 1], [-20, -18], [-26, -34]]), "#6B78C9", { s: [8, 8] })); },
    healer: function () { return s(poly([[-88, 0], [-82, -84], [84, -80], [94, 0]]), "#FFE3EC", { to: "#FF9FC0", s: [13, 8] }) + door(-26, 0, 44, 66, "#1FA86B") + win(42, -44, 34, 34) + s(poly([[20, -22], [66, -24], [62, -8], [24, -6]]), "#C97B3D", { w: 4.500, s: [3, 4] }) + s(blob([[28, -30, 9], [42, -34, 10], [56, -31, 9]]), "#FF5C8A", { w: 4, s: [3, 4] }) + grassroof([[-116, -70, 1], [-84, -130], [-30, -190], [20, -232, 1], [44, -182], [92, -124], [122, -66, 1], [50, -86], [-40, -80]], "#FF6FA5", [[-50, -120], [20, -160], [60, -112]]) + s(loop([[-120, 0, 1], [-128, -30], [-104, -46], [-84, -30], [-88, 0, 1]]), "#6CCB4F", { s: [6, 6] }) + [[-116, -30], [-98, -34]].map(function (q) { return s(ell(q[0], q[1], 7), "#FFD23F", { w: 3, s: [2, 3] }); }).join(""); },
    lumber: function () { var o = s(poly([[-104, 0], [-100, -80], [24, -86], [32, 0]]), "#5A2A4F", { noh: 1 }) + st("M-94,-86V2M26,-92V2", 24) + st("M-94,-86V2M26,-92V2", 13, wood) + grassroof([[-130, -72, 1], [-100, -122], [-30, -146], [30, -128], [58, -78, 1], [-30, -96]]); [[66, -18], [108, -18], [150, -18], [87, -52], [129, -52], [108, -86]].concat([[-70, -18], [-30, -18], [-50, -50]]).forEach(function (q) { o += s(ell(q[0], q[1], 22), "#FFD79A", { w: 5, s: [5, 6], sc: "#C97B3D", in: st(ell(q[0], q[1], 12) + ell(q[0], q[1], 4), 3, "#C97B3D") }); }); return o + at(-4, -70, .7, s(poly([[-5, -40], [5, -40], [7, 60], [-7, 60]]), "#FFD98A", { w: 5, s: [4, 0] }) + s(loop([[-6, -40, 1], [30, -52], [46, -30], [40, 0], [4, -10, 1]]), "#D8E6F5", { w: 5, s: [6, 8] }), -24); },
    prize: function (o) { return s(poly([[-112, 0], [-104, -104], [106, -100], [118, 0]]), "#2BB7B0", { to: "#14808F", s: [15, 8], in: planks(-108, 112, -110, 4, 9) }) + s("M-34,0V-56Q-34,-88 0,-88Q34,-88 34,-56V0Z", "#3D0E3A", { w: 6, noh: 1, in: o ? I.glow(0, -24, 60, "#C6FF3D", 1) : "" }) + (o ? at(0, -4, .19, bell(0)) : "") + grassroof([[-146, -86, 1], [-120, -150], [-70, -170], [70, -174], [122, -152], [150, -84, 1], [60, -104], [-60, -104]], "#FFC72E") + grassroof([[-86, -160, 1], [-60, -220], [-4, -290, 1], [56, -222], [84, -162, 1], [0, -180]], "#FFC72E") + finial(-122, -160, -.8) + finial(122, -160, .8) + finial(-6, -280, .7); },
    tower: function () { return st("M-52,0L-34,-210M52,0L36,-214M-48,-50L42,-130M46,-46L-40,-130", 24) + st("M-52,0L-34,-210M52,0L36,-214M-48,-50L42,-130M46,-46L-40,-130", 13, wood) + s(poly([[-66, -212], [68, -220], [74, -284], [-70, -278]]), wood, { to: wood2, s: [10, 8], in: planks(-68, 72, -290, -206, 6) }) + at(4, -372, .5, window.People.head("raider2").replace(/#7D5BC9/g, "#F2413A").replace(/#5A2A86/g, "#2E9BD6")) .replace("translate(4 -372)", "translate(-46 -374)") + s(poly([[-70, -262], [74, -270], [74, -284], [-70, -278]]), "#FFD98A", { w: 5, s: [3, 4] }) + st("M-58,-276V-360M62,-284V-366", 18) + st("M-58,-276V-360M62,-284V-366", 8, wood) + grassroof([[-92, -344, 1], [-40, -396], [6, -450, 1], [50, -400], [98, -350, 1], [0, -366]], "#F2413A"); },
    palisade: function (n) { var o = "", i, R = I.rnd(4); for (i = 0; i < (n || 7); i++) { var h = 92 + R() * 26; o += s(poly([[i * 30 - 1, 4], [i * 30 + 1, -h + 20], [i * 30 + 15, -h - 6], [i * 30 + 29, -h + 20], [i * 30 + 30, 4]]), i % 2 ? "#E8A05A" : wood, { w: 5, s: [8, 2], h: [3, 2] }); } return o + st("M-6,-38L" + (n || 7) * 30.5 + ",-44", 16) + st("M-6,-38L" + (n || 7) * 30.5 + ",-44", 8, "#FFD98A"); },
    light: function () { return s(poly([[-46, 0], [-28, -220], [30, -224], [52, 0]]), "#FFF3D1", { s: [16, 6], in: [[-60, -20], [-140, -96]].map(function (q) { return p("M-70," + q[0] + "L80," + (q[0] - 22) + "V" + (q[1] - 0) + "L-70," + (q[1] + 22) + "Z", "#F2413A"); }).join("") }) + door(2, 0, 32, 52, "#2E9BD6") + s(poly([[-42, -222], [46, -228], [44, -246], [-40, -240]]), wood, { w: 5, s: [4, 5] }) + s(poly([[-26, -240], [30, -244], [28, -292], [-24, -288]]), "#FFF08A", { s: [6, 4], in: st("M2,-300V-230", 5) }) + grassroof([[-46, -284, 1], [-14, -318], [6, -352, 1], [22, -320], [52, -290, 1]], "#F2413A"); }
  };

  /* the prize. The green is made of nothing else in the game. */
  function bell(k, awake) {
    var c = I.mix("#F2B83A", "#B8E03A", k * .5), o = s(loop([[-54, -470, 1], [-46, -540], [0, -566], [46, -540], [54, -470, 1], [22, -470, 1], [20, -516], [0, -530], [-20, -516], [-22, -470, 1]]), c, { to: "#C9702B", w: 9, s: [10, 14] });
    o += s(ell(10, -30, 52, 46), "#8A4B4F", { w: 9, s: [12, 14] });
    o += s(loop([[-236, -40, 1], [-190, -96], [-160, -210], [-146, -360], [-92, -452], [0, -478], [92, -452], [146, -360], [160, -210], [190, -96], [236, -40, 1], [120, -14], [0, -8], [-120, -14]], .16), c, { to: "#C9602B", w: 10, s: [36, 22], h: [14, 16], hc: "#FFF3A0", in: st("M-220,-104C-120,-70 120,-70 220,-104M-162,-344C-90,-318 90,-318 162,-344M-170,-372C-90,-344 90,-344 170,-372", 11, "#A8502B") + (k > 0 ? st("M60,-460L36,-400L78,-360L48,-296L96,-250L70,-196", 10 + k * 14, "#C6FF3D") + st("M-150,-120L-104,-150L-88,-108L-40,-128", 6 + k * 12, "#C6FF3D") : "") });
    var lid = awake === undefined ? (k > .5 ? 1 : 0) : awake;
    if (lid) [[-62, 1], [62, 1]].forEach(function (q) { o += s(loop([[q[0] - 46, -226, 1], [q[0], -262], [q[0] + 46, -226, 1], [q[0], -196]]), "#C6FF3D", { w: 8, noh: 1, flat: 1, in: p(ell(q[0], -228, 10, 34), INK) }); }); else [[-62, 1], [62, 1]].forEach(function (q) { o += l([[q[0] - 40, -232], [q[0], -212], [q[0] + 40, -232]], 13, "#8A3F2E"); });
    o += lid ? l([[-76, -152], [0, -118], [80, -158]], 16, INK) : l([[-26, -150], [2, -142], [28, -152]], 12, "#8A3F2E");
    return (k ? I.glow(0, -240, 460, "#C6FF3D", k * .8) : "") + o;
  }

  /* the troll who was not a skerry. About 1100 wide, stands in the sea at y = 0 */
  function troll() {
    var c = "#5FA8B8", c2 = "#3B6FA8", o = "";
    o += pine(-250, -470, 1.5) + pine(-120, -560, 1.9) + pine(210, -540, 1.6) + pine(300, -450, 1.2);
    o += s(loop([[-430, -130], [-520, -190], [-540, -270], [-470, -310], [-390, -250]]), c, { to: c2, s: [14, 18] }) + s(loop([[430, -130], [520, -200], [530, -280], [460, -310], [390, -250]]), c, { to: c2, s: [14, 18] });
    o += s(loop([[-470, 60, 1], [-440, -160], [-400, -350], [-280, -480], [-60, -550], [160, -530], [340, -430], [420, -270], [450, -120], [490, 60, 1]]), c, { to: c2, w: 9, s: [52, 26], h: [14, 18], in: [[-330, -300], [330, -180], [-380, -130], [250, -400]].map(function (q) { return p(ell(q[0], q[1], 26, 18), "#8FD0C8", .6); }).join("") + p(loop([[-470, -60], [-300, -30], [-160, -64], [0, -24], [200, -60], [500, -40], [500, 80], [-480, 80]]), "#1FA86B", .55) });
    o += s(loop([[-420, -340, 1], [-330, -500], [-160, -588], [60, -590], [260, -520], [390, -350, 1], [330, -400], [280, -360], [220, -440], [140, -390], [60, -468], [-40, -400], [-120, -462], [-200, -388], [-270, -430], [-330, -350]], .2), "#7ED957", { to: "#2FA866", w: 9, s: [16, 20], h: [8, 12] });
    o += window.People.eye(-150, -290, 66, { look: [.35, .5], iris: "#FFC72E", lid: .42, skin: c, w: 8 }) + window.People.eye(150, -296, 76, { look: [-.45, .5], iris: "#FFC72E", lid: .22, skin: c, w: 8 });
    o += s(loop([[-260, -384], [-150, -410], [-60, -372, 1], [-150, -372]]), "#2FA866", { w: 7 }) + s(loop([[60, -400, 1], [160, -440], [262, -404], [160, -402]]), "#2FA866", { w: 7 });
    o += s(loop([[-60, -320], [0, -350], [60, -318], [120, -210], [110, -130], [30, -96], [-60, -110], [-116, -170], [-100, -240]]), "#FF9F8A", { to: "#D9608A", w: 9, s: [26, 26], h: [12, 14], in: p(ell(-34, -140, 20, 14), "#7A2A5A") + p(ell(52, -136, 20, 14), "#7A2A5A") + p(ell(-30, -270, 26, 18), "#FFD2C0", .8) });
    o += s(loop([[-240, -70, 1], [-120, -40], [20, -30], [170, -44], [270, -92, 1], [240, -20], [120, 20], [-80, 24], [-200, -10]]), "#6E1440", { w: 8, noh: 1 }) + s(poly([[-160, -58], [-104, -46], [-128, -96]]), "#FFF3D1", { w: 6 }) + s(poly([[136, -44], [196, -58], [172, -104]]), "#FFF3D1", { w: 6 });
    return o;
  }

  window.Places = { TIME: TIME, sky: sky, cloud: cloud, hills: hills, pine: pine, skerry: skerry, curl: curl, sea: sea, glints: glints, B: B, bell: bell, troll: troll };
})();
