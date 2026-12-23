/* Red Thread — the loom.
 *
 * Every picture in the game is drawn flat, then woven. The loom takes the flat
 * picture, cuts it into stitches, gives each stitch the one colour under its
 * middle, and lights it like a thread. Anything see-through in the picture comes
 * out as bare warp: cloth that has not been woven yet, or has been torn out.
 *
 *   Loom.still(canvas, svg, opts)   weave a picture once
 *   new Loom.Live(canvas)           weave a moving picture, frame by frame
 *   Loom.band(name, opts)           a tablet-woven band, as an image address
 *   Loom.cloth(colour)              plain cloth, as an image address
 *
 * opts: thread  width of one stitch in CSS pixels (default 2)
 *       bare    colour of the bare warp, or null to leave holes see-through
 *       wrong   0 to 1, how much of the prize's wrong thread has got in
 *
 * In Godot this is one screen-reading shader on a SubViewport. FRAG ports as it is.
 */
(function () {
  "use strict";

  var VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  var FRAG = [
    "precision highp float;",
    "uniform sampler2D src; uniform vec2 res, cell; uniform float wrong, seed, tick; uniform vec4 bare;",
    "float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",
    "float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",
    "void main(){",
    "  vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);",
    "  float row=floor(p.y/cell.y), off=mod(row,2.)*.5, cx=p.x/cell.x+off, col=floor(cx);",
    "  vec2 mid=vec2((col-off+.5)*cell.x,(row+.5)*cell.y);",
    "  vec4 t=texture2D(src,clamp(mid/res,vec2(.001),vec2(.999)));",
    "  vec2 f=vec2(fract(cx)-.5,fract(p.y/cell.y)-.5);",
    "  float n=h(vec2(col,row)+seed), rn=h(vec2(row,7.3)+seed);",
    "  if(t.a<.5){",
    "    float wx=abs(fract(p.x/cell.x)-.5);",
    "    float w=1.-smoothstep(.17,.30,wx);",
    "    float tw=.88+.12*sin(p.y/cell.y*2.4+floor(p.x/cell.x)*1.7);",
    "    gl_FragColor=vec4(mix(bare.rgb*.20,bare.rgb*(1.05-wx*1.4)*tw,w),bare.a);",
    "    return;",
    "  }",
    "  vec3 k=t.rgb;",
    /* the wrong thread creeps in from the edges, in runs along the row */
    "  if(wrong>0.){",
    "    vec2 g=mid/res; float edge=min(min(g.x,1.-g.x),min(g.y,1.-g.y));",
    "    float run=vn(vec2(col*.16+tick*.06,row*.9)+seed), patch=vn(mid/cell.x*.035+3.1);",
    "    float r=wrong*1.25-edge*1.5+(patch-.5)*.55;",
    "    if(run<r*.85) k=mix(vec3(.33,.80,.64),vec3(.72,1.,.86),n);",
    "  }",
    "  float bump=(1.-pow(abs(f.x)*2.,4.)*.5)*(1.-pow(abs(f.y)*2.,3.)*.7);",
    "  float light=1.-f.y*.26-f.x*.10;",
    "  float ply=sin((f.x*cell.x+f.y*cell.y*2.1)*1.5)*.03;",
    "  k*=(.80+.25*bump)*light+ply;",
    "  k*=.94+.12*n; k*=.975+.05*rn;",
    "  gl_FragColor=vec4(k,1.);",
    "}"
  ].join("\n");

  function hex(c) { var v = parseInt(c.slice(1), 16); return [(v >> 16) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; }

  function Weaver(canvas) {
    var gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false });
    this.canvas = canvas; this.gl = gl;
    if (!gl) return;
    var pr = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (s) {
      var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      gl.attachShader(pr, o);
    });
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST]]
      .forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]); });
    var u = this.u = {};
    ["res", "cell", "wrong", "seed", "tick", "bare"].forEach(function (n) { u[n] = gl.getUniformLocation(pr, n); });
  }
  /* w and h are the finished size in real pixels; stitch is one stitch in real pixels. */
  Weaver.prototype.draw = function (src, w, h, stitch, o) {
    var gl = this.gl, u = this.u;
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.uniform2f(u.res, w, h); gl.uniform2f(u.cell, stitch, stitch * .66);
    gl.uniform1f(u.wrong, o.wrong || 0); gl.uniform1f(u.seed, o.seed || 1); gl.uniform1f(u.tick, o.tick || 0);
    var b = o.bare === null ? [0, 0, 0, 0] : hex(o.bare || "#9A9484").concat(1);
    gl.uniform4f(u.bare, b[0], b[1], b[2], b[3]);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  var dpr = function () { return Math.min(2, window.devicePixelRatio || 1); };
  var shared = null, cache = {};

  /* An SVG string becomes a flat picture. Asking for the same one twice is free. */
  function flat(svg, w, h) {
    var key = w + "x" + h + svg;
    return cache[key] || (cache[key] = new Promise(function (ok, no) {
      var im = new Image();
      im.onload = function () {
        var c = document.createElement("canvas"); c.width = w; c.height = h;
        c.getContext("2d").drawImage(im, 0, 0, w, h); ok(c);
      };
      im.onerror = function () { no(new Error("The loom could not read a picture: " + svg.slice(0, 160))); };
      im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }));
  }

  function still(canvas, svg, o) {
    o = o || {};
    var r = dpr(), w = Math.round((o.w || canvas.clientWidth || 300) * r), h = Math.round((o.h || canvas.clientHeight || 200) * r);
    return flat(svg, w, h).then(function (pic) {
      shared = shared || new Weaver(document.createElement("canvas"));
      canvas.width = w; canvas.height = h;
      var c = canvas.getContext("2d");
      if (!shared.gl) { c.drawImage(pic, 0, 0); return; }
      shared.draw(pic, w, h, (o.thread || 2) * r, o);
      c.clearRect(0, 0, w, h); c.drawImage(shared.canvas, 0, 0);
    });
  }

  function Live(canvas) { this.w = new Weaver(canvas); this.canvas = canvas; }
  Live.prototype.draw = function (src, o) {
    var r = o.scale || 1, w = Math.round(src.width * r), h = Math.round(src.height * r);
    if (this.w.gl) this.w.draw(src, w, h, (o.thread || 4) * r, o);
    else { this.canvas.width = w; this.canvas.height = h; this.canvas.getContext("2d").drawImage(src, 0, 0, w, h); }
  };

  /* ── tablet-woven bands ────────────────────────────────────────────────
     Each statistic has a pattern of its own, so it can be read without colour.
     '.' ground   '#' figure   '+' accent   '|' edge                        */
  var BANDS = {
    str: ["|...#...|", "|..###..|", "|.##+##.|", "|##+.+##|", "|#+...+#|", "|+.....+|"],                                   // arrowheads
    dex: ["|#.....#|", "|.#...#.|", "|..#.#..|", "|+..#..+|", "|..#.#..|", "|.#...#.|"],                                   // a net
    con: ["|#######|", "|#######|", "|.......|", "|###+###|", "|###+###|", "|.......|"],                                   // courses of a wall
    cha: ["|##.....|", "|.##..+.|", "|..##...|", "|.....##|", "|.+..##.|", "|...##..|"],                                   // a voice, back and forth
    luk: ["|.......|", "|...#...|", "|..#+#..|", "|...#...|", "|.......|", "|+.....+|"],                                   // pips
    you: ["|#..#..#|", "|.#.#.#.|", "|..#+#..|", "|.#.#.#.|", "|#..#..#|", "|...+...|"],
    them: ["|###.###|", "|##...##|", "|#..+..#|", "|##...##|", "|###.###|", "|#######|"],
    home: ["|..#.#..|", "|.#.+.#.|", "|#.+#+.#|", "|.#.+.#.|", "|..#.#..|", "|+.....+|"],
    plain: ["|.......|", "|.......|"]
  };
  function band(name, o) {
    o = o || {};
    var key = name + JSON.stringify(o); if (cache[key]) return cache[key];
    var rows = BANDS[name], n = rows[0].length, s = o.size || 3, k = 3;      // s: one thread in CSS px, k: drawn oversize
    var c = document.createElement("canvas"); c.width = n * s * k; c.height = rows.length * s * k * 1.15;
    var x = c.getContext("2d"), ink = { ".": o.ground || "#1C2C36", "#": o.figure || "#ECE8DC", "+": o.accent || "#E0B23C", "|": o.edge || o.figure || "#ECE8DC" };
    x.fillStyle = "#0A0F12"; x.fillRect(0, 0, c.width, c.height);
    var cw = s * k, ch = s * k * 1.15;
    x.lineCap = "round";
    for (var r = -1; r <= rows.length; r++) for (var i = 0; i < n; i++) {
      var q = rows[(r + rows.length) % rows.length][i], lean = i < n / 2 ? 1 : -1, mx = (i + .5) * cw, y = r * ch;
      if (i === (n - 1) / 2) lean = r % 2 ? 1 : -1;
      [[ink[q], cw * .86, 0], ["rgba(255,255,255,.16)", cw * .26, -cw * .16]].forEach(function (p) {
        x.strokeStyle = p[0]; x.lineWidth = p[1]; x.beginPath();
        x.moveTo(mx - lean * cw * .2 + p[2], y + ch * .86); x.lineTo(mx + lean * cw * .2 + p[2], y + ch * .14); x.stroke();
      });
    }
    if (o.across) {
      var d = document.createElement("canvas"); d.width = c.height; d.height = c.width;
      var z = d.getContext("2d"); z.translate(0, d.height); z.rotate(-Math.PI / 2); z.drawImage(c, 0, 0); c = d;
    }
    return cache[key] = { url: "url(" + c.toDataURL() + ")", w: c.width / k, h: c.height / k };
  }

  /* Plain dyed cloth: a small tile, quiet enough to read text on. */
  function cloth(colour, o) {
    o = o || {}; var key = "cloth" + colour + JSON.stringify(o); if (cache[key]) return cache[key];
    var c = document.createElement("canvas"), N = 120, x = c.getContext("2d"), st = o.stitch || 4, sh = st / 2, seed = 7;
    c.width = c.height = N; x.fillStyle = colour; x.fillRect(0, 0, N, N);
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, a = o.depth || .11;
    for (var y = 0; y < N; y += sh) {
      var rowTone = (rnd() - .5) * a * .7;
      for (var i = -st; i < N; i += st) {
        var v = (rnd() - .5) * a + rowTone, px = i + ((y / sh) % 2) * st / 2;
        x.fillStyle = v > 0 ? "rgba(255,255,255," + v + ")" : "rgba(0,0,0," + -v * 1.5 + ")"; x.fillRect(px, y, st, sh);
      }
      x.fillStyle = "rgba(0,0,0," + a * .8 + ")"; x.fillRect(0, y + sh - .6, N, .6);
    }
    return cache[key] = "url(" + c.toDataURL() + ")";
  }

  window.Loom = { still: still, Live: Live, flat: flat, band: band, cloth: cloth, BANDS: BANDS, dpr: dpr };
})();
