/* Tall Tale — the drawing kit.
 * Every picture is a string of SVG made here. One call, Ink.s(), gives a shape its
 * ink line, its lit side, its shadow side and its bright edge, so every drawing in
 * the game is lit the same way: sun from the upper left, violet shadows, never grey. */
(function () {
  "use strict";
  var INK = "#2A1245", uid = 0;
  function rgb(c) { c = c.slice(1); if (c.length === 3) c = c.replace(/./g, "$&$&"); return [0, 2, 4].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t) { a = rgb(a); b = rgb(b); return "#" + a.map(function (v, i) { return ("0" + Math.round(v + (b[i] - v) * t).toString(16)).slice(-2); }).join(""); }
  var dark = function (c, t) { return mix(c, "#3B1A8F", t === undefined ? .36 : t); };
  var lite = function (c, t) { return mix(c, "#FFF6BE", t === undefined ? .55 : t); };
  var f = function (v) { return Math.round(v * 10) / 10; };

  /* points to a soft curve. A third value of 1 makes that point a sharp corner. */
  function curve(p, closed, k) {
    k = k || .17; var n = p.length, d = "M" + f(p[0][0]) + "," + f(p[0][1]), i, end = closed ? n : n - 1;
    var at = function (j) { return closed ? p[(j + n) % n] : p[Math.max(0, Math.min(n - 1, j))]; };
    for (i = 0; i < end; i++) {
      var a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2), kb = b[2] ? .0 : k, kc = c[2] ? .0 : k;
      d += "C" + f(b[0] + (c[0] - a[0]) * kb) + "," + f(b[1] + (c[1] - a[1]) * kb) + " " + f(c[0] - (e[0] - b[0]) * kc) + "," + f(c[1] - (e[1] - b[1]) * kc) + " " + f(c[0]) + "," + f(c[1]);
    }
    return d + (closed ? "Z" : "");
  }
  var loop = function (p, k) { return curve(p, true, k); }, line = function (p, k) { return curve(p, false, k); };
  var ell = function (x, y, rx, ry) { ry = ry || rx; return "M" + f(x - rx) + "," + f(y) + "a" + f(rx) + "," + f(ry) + " 0 1 1 " + f(2 * rx) + ",0a" + f(rx) + "," + f(ry) + " 0 1 1 " + f(-2 * rx) + ",0Z"; };
  var blob = function (list) { return list.map(function (c) { return ell(c[0], c[1], c[2], c[3]); }).join(""); };
  var poly = function (p) { return "M" + p.map(function (q) { return f(q[0]) + "," + f(q[1]); }).join("L") + "Z"; };

  /* a brush line: thin, fat, thin */
  function brush(p, w, tail) {
    var q = [], i, j, n = p.length, at = function (k) { return p[Math.max(0, Math.min(n - 1, k))]; };
    for (i = 0; i < n - 1; i++) for (j = 0; j < 8; j++) {
      var t = j / 8, a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2);
      q.push([0, 1].map(function (m) { return .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - e[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + e[m]) * t * t * t); }));
    }
    q.push(p[n - 1]); var L = [], R = [], N = q.length - 1;
    q.forEach(function (v, k) { var a = q[Math.max(0, k - 1)], b = q[Math.min(N, k + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, u = k / N, r = w / 2 * (tail === "in" ? 1 - u * .92 : tail === "out" ? .08 + u * .92 : .12 + .88 * Math.sin(Math.PI * Math.min(1, u * .9 + .05))); L.push([v[0] - dy / l * r, v[1] + dx / l * r]); R.unshift([v[0] + dy / l * r, v[1] - dx / l * r]); });
    return poly(L.concat(R));
  }

  /* The one drawing call.
   * c colour   o.w ink width (0 for none)   o.s shadow offset   o.h bright-edge offset
   * o.to second colour, bottom of the shape   o.in more drawing, kept inside the shape */
  function s(d, c, o) {
    o = o || {}; var id = "i" + (++uid), w = o.w === undefined ? 6 : o.w, sh = o.s || [9, 11], hi = o.h || [4, 5], fill = c, defs = "", out;
    if (Ink.flip) { sh = [-sh[0], sh[1]]; hi = [-hi[0], hi[1]]; }
    if (o.to) { defs = '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="' + (o.across ? 1 : .15) + '" y2="' + (o.across ? .1 : 1) + '"><stop offset="' + (o.from || 0) + '" stop-color="' + c + '"/><stop offset="1" stop-color="' + o.to + '"/></linearGradient>'; fill = "url(#" + id + "g)"; }
    if (Ink.sketch) { out = '<path d="' + d + '" fill="#FFF6DF" stroke="#8B7AA8" stroke-width="' + (w ? Math.max(2.5, w * .8) : 0) + '" stroke-linejoin="round"/>' + (o.in ? '<defs><clipPath id="' + id + 'k"><path d="' + d + '"/></clipPath></defs><g clip-path="url(#' + id + 'k)">' + o.in + "</g>" : ""); return o.t ? '<g transform="' + o.t + '">' + out + "</g>" : out; }
    var sc = o.sc || dark(o.to ? mix(c, o.to, .6) : c, o.deep), hc = o.hc || lite(c), T = function (v, m) { return ' transform="translate(' + v[0] * m + " " + v[1] * m + ')"'; };
    out = "<defs>" + defs + '<clipPath id="' + id + 'a"><path d="' + d + '"/></clipPath><clipPath id="' + id + 'b"><path d="' + d + '"' + T(sh, -1) + '/></clipPath></defs>';
    if (w) out += '<path d="' + d + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="' + w * 2 + '" stroke-linejoin="round"/><path d="' + d + '" transform="translate(' + w * .28 + " " + w * .42 + ')" fill="' + INK + '" stroke="' + INK + '" stroke-width="' + w * 2 + '" stroke-linejoin="round"/>';
    out += '<g clip-path="url(#' + id + 'a)"><path d="' + d + '" fill="' + sc + '"/>' + (o.flat ? '<path d="' + d + '" fill="' + fill + '"/>' : '<g clip-path="url(#' + id + 'b)"><path d="' + d + '" fill="' + (o.noh ? fill : hc) + '"/><path d="' + d + '" fill="' + fill + '"' + T(o.noh ? [0, 0] : hi, 1) + "/></g>") + (o.in || "") + "</g>";
    return o.t ? '<g transform="' + o.t + '">' + out + "</g>" : out;
  }
  var tone = function (c) { return !Ink.sketch || c[0] !== "#" ? c : c === INK ? "#8B7AA8" : rgb(c).reduce(function (a, b) { return a + b; }) > 640 ? "#FFF6DF" : "#DCD2DC"; };
  var p = function (d, c, a) { c = tone(c); return '<path d="' + d + '" fill="' + c + '"' + (a ? ' opacity="' + a + '"' : "") + "/>"; };
  var l = function (pts, w, c, tail) { return p(brush(pts, w, tail), c || INK); };                       /* tapered line */
  var st = function (d, w, c, x) { c = tone(c || INK); return '<path d="' + d + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (x || "") + "/>"; };
  var g = function (t, x, extra) { return '<g transform="' + t + '" ' + (extra || "") + ">" + x + "</g>"; };
  var at = function (x, y, k, body, r) { return g("translate(" + x + " " + y + ") scale(" + (k === undefined ? 1 : k) + ")" + (r ? " rotate(" + r + ")" : ""), body); };
  var glow = function (x, y, r, c, a) { var id = "g" + (++uid); return '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + (a || .8) + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient></defs><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')"/>'; };
  var grad = function (stops, x1, y1, x2, y2) { var id = "q" + (++uid); return { def: '<defs><linearGradient id="' + id + '" x1="' + (x1 || 0) + '" y1="' + (y1 || 0) + '" x2="' + (x2 || 0) + '" y2="' + (y2 === undefined ? 1 : y2) + '">' + stops.map(function (q, i) { if (typeof q === "string") q = [q]; return '<stop offset="' + (q[1] === undefined ? i / (stops.length - 1) : q[1]) + '" stop-color="' + q[0] + '"/>'; }).join("") + "</linearGradient></defs>", url: "url(#" + id + ")" }; };
  var svg = function (w, h, body, box) { return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="' + (box || "0 0 " + w + " " + h) + '">' + body + "</svg>"; };
  function rnd(seed) { var a = seed; return function () { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; }; }

  /* brushwork: a tile of soft strokes, laid over every finished picture */
  var tile;
  function paper() {
    if (tile) return tile; var c = document.createElement("canvas"), x, r = rnd(7), i, N = 512; c.width = c.height = N; x = c.getContext("2d"); x.fillStyle = "#808080"; x.fillRect(0, 0, N, N); x.lineCap = "round";
    for (i = 0; i < 1500; i++) { var a = r() * N, b = r() * N, L = 14 + r() * 60, t = -.5 + r() * .5, v = r() > .5 ? 255 : 0; x.strokeStyle = "rgba(" + v + "," + v + "," + v + "," + (.02 + r() * .05) + ")"; x.lineWidth = 2 + r() * 11; [[0, 0], [N, 0], [0, N], [-N, 0], [0, -N]].forEach(function (o) { x.beginPath(); x.moveTo(a + o[0], b + o[1]); x.quadraticCurveTo(a + o[0] + L * .5, b + o[1] + t * L * .2, a + o[0] + L, b + o[1] + t * L); x.stroke(); }); }
    return tile = c;
  }
  /* svg text to a painted canvas, w by h, drawn at k times that size */
  var store = {};
  function paint(text, w, h, k, plain) {
    var key = text.length + "|" + w + "|" + k + "|" + text; if (store[key]) return store[key];
    return store[key] = new Promise(function (ok, no) {
      var im = new Image(); im.onerror = function () { no(new Error("picture would not draw")); };
      im.onload = function () {
        var c = document.createElement("canvas"), x; c.width = Math.round(w * k); c.height = Math.round(h * k); x = c.getContext("2d"); x.drawImage(im, 0, 0, c.width, c.height);
        if (!plain) { var t = document.createElement("canvas"), y; t.width = c.width; t.height = c.height; y = t.getContext("2d"); y.fillStyle = y.createPattern(paper(), "repeat"); y.fillRect(0, 0, t.width, t.height); y.globalCompositeOperation = "destination-in"; y.drawImage(c, 0, 0); x.globalCompositeOperation = "overlay"; x.globalAlpha = .55; x.drawImage(t, 0, 0); }
        ok(c);
      };
      im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(text);
    });
  }
  /* the same drawing, not coloured in yet: for anything locked, lost or missing */
  function sketch(draw) { Ink.sketch = true; var b = draw(); Ink.sketch = false; return b; }
  /* mirror a drawing but keep the sun on the left */
  function mirror(w, draw) { Ink.flip = !Ink.flip; var b = draw(); Ink.flip = !Ink.flip; return g("translate(" + w + " 0) scale(-1 1)", b); }
  var Ink = window.Ink = { flip: false, sketch: false, plain: sketch, mirror: mirror, INK: INK, mix: mix, dark: dark, lite: lite, loop: loop, line: line, ell: ell, blob: blob, poly: poly, brush: brush, s: s, p: p, l: l, st: st, g: g, at: at, glow: glow, grad: grad, svg: svg, rnd: rnd, paint: paint };
})();
