/* Ringbreaker: every screen. Each has draw() for the picture and html() for what you touch. */
(function () {
  "use strict";
  var P = window.Ring, ic = P.icon, W = 1600, H = 900, $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var still = matchMedia("(prefers-reduced-motion:reduce)").matches, SC = {}, order = [], now = "", t0 = performance.now(), scale = 1, shake = 0, sparks = [], m = {}, cap = "thorgrim", ctx, cv, last = 0, seq = 0;
  var INK = "#050607", PALE = "#f1e8d2", GOLD = "#ffcf7a", HARM = "#ff7a4a", CORONA = "#eef4ff";
  var pos = function (x, y, w, h) { return "left:" + x + "px;top:" + y + "px;" + (w ? "width:" + w + "px;" : "") + (h ? "height:" + h + "px;" : ""); };
  var add = function (id, name, o) { o.id = id; o.name = name; SC[id] = o; order.push(id); }, go = function (id) { location.hash = id; };
  var cap1 = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  function img(n) { if (m[n]) return Promise.resolve(m[n]); return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { m[n] = i; ok(i); }; i.onerror = function () { no(new Error("missing picture " + n)); }; i.src = "art/" + n + ".webp"; }); }

  /* ── the picture: a still, with a moving sea and drifting gold ── */
  function water(x, n, y0, t, amp) { var i = m[n], k = i.width / W, s = 5, y; if (still) return x.drawImage(i, 0, 0, W, H); x.drawImage(i, 0, 0, i.width, (y0 + 2) * k, 0, 0, W, y0 + 2); for (y = y0; y < H; y += s) { var d = (y - y0) / (H - y0), dx = (Math.sin(y * .17 + t * 1.2) + .7 * Math.sin(y * .061 - t * .75)) * amp * (.12 + d); x.drawImage(i, 0, y * k, i.width, Math.min(i.height - y * k, (s + 1) * k), dx - amp * 2, y + Math.sin(t * .7 + y * .03) * amp * .3 * d, W + amp * 4, s + 1.5); } }
  /* leaves from the tree, always falling, always lit */
  var LF = []; for (var i = 0; i < 70; i++) LF.push([Math.random() * W, Math.random() * H, 1 + Math.random() * 2.4, Math.random() * 7, .4 + Math.random()]);
  function leaves(x, t, n, c) { if (still) return; x.fillStyle = c || GOLD; x.globalCompositeOperation = "lighter"; for (var i = 0; i < n; i++) { var q = LF[i], X = (q[0] + t * 22 * q[4] + Math.sin(t * .7 + q[3]) * 30) % (W + 40) - 20, Y = (q[1] + t * 15 * q[4]) % (H + 40) - 20, w = Math.abs(Math.cos(t * 1.7 * q[4] + q[3])); x.globalAlpha = .28 + .5 * w; x.beginPath(); x.ellipse(X, Y, q[2] * 1.7, q[2] * (.25 + .8 * w), t * q[4] + q[3], 0, 7); x.fill(); } x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; }
  function shade(x, x0, y0, x1, y1, a, b) { var g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "rgba(5,6,7," + a + ")"); g.addColorStop(.5, "rgba(5,6,7," + (b ? (a + b) * .5 : a * .74) + ")"); g.addColorStop(1, "rgba(5,6,7," + (b || 0) + ")"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  function glow(x, X, Y, r, c, a) { var g = x.createRadialGradient(X, Y, 1, X, Y, r); g.addColorStop(0, "rgba(" + c + "," + a + ")"); g.addColorStop(.35, "rgba(" + c + "," + a * .35 + ")"); g.addColorStop(1, "rgba(" + c + ",0)"); x.globalCompositeOperation = "lighter"; x.fillStyle = g; x.fillRect(X - r, Y - r, r * 2, r * 2); x.globalCompositeOperation = "source-over"; }
  /* a slow push into the picture */
  function still_(x, n, t, X, Y) { var z = still ? 1 : 1.012 + .012 * Math.sin(t * .13); x.save(); x.translate(X || 800, Y || 450); x.scale(z, z); x.translate(-(X || 800), -(Y || 450)); x.drawImage(m[n], 0, 0, W, H); x.restore(); }
  var flick = function (t, s) { return still ? 1 : .95 + .035 * Math.sin(t * 9 + s) + .03 * Math.sin(t * 5.3 + s * 2); };
  var place = function (a, b, x, y) { return '<div class="place" style="' + pos(x || 52, y || 36) + '"><b>' + a + "</b>" + (b ? "<span>" + b + "</span>" : "") + "</div>"; };

  /* ── title ── */
  add("title", "Title", {
    note: "The Serpent was the ring around the world. It has let go of its own tail. The Ash still burns.",
    need: ["title"],
    draw: function (x, t) { water(x, "title", 558, t, 2.2); glow(x, 330, 250, 620, "255,176,72", still ? .10 : .10 + .03 * Math.sin(t * .6)); shade(x, 0, 0, 0, 320, .3); shade(x, 1600, 0, 1120, 0, .72); leaves(x, t, 60); },
    html: function () { return '<h1 class="name" style="' + pos(700, 84, 850) + '"><span>Viking</span><span>Voyage</span></h1><nav class="menu" style="' + pos(1262, 566, 290) + '"><button data-go="captains">Set out</button><button data-go="map">Continue</button><button data-go="village">Go home</button></nav>'; }
  });

  /* ── captains ── */
  add("captains", "Captains", {
    note: "Three captains, three ways to win. Each of them brings their own weather.",
    need: ["cap_thorgrim", "cap_thora", "cap_eirikur"],
    draw: function (x, t) { var lock = cap === "eirikur"; water(x, "cap_" + cap, 676, t, .8); if (lock) { x.fillStyle = "rgba(3,5,8,.5)"; x.fillRect(0, 0, W, H); } shade(x, 1600, 0, 780, 0, .97); shade(x, 0, 900, 0, 640, .8); leaves(x, t, 34); },
    html: function () {
      var k = P.CAPS[cap], lock = cap === "eirikur";
      return place("Who sails?") + '<div class="three" style="' + pos(52, 728) + '">' + ["thorgrim", "thora", "eirikur"].map(function (c) { return '<button type="button" data-cap="' + c + '" aria-pressed="' + (c === cap) + '" class="' + (c === "eirikur" ? "lock" : "") + '"><img src="art/bust_' + c + '.webp" alt=""><b>' + (c === "eirikur" ? "Not yet met" : P.CAPS[c].n.split(" ")[0]) + "</b></button>"; }).join("") + "</div>" +
        '<div class="sheet" style="' + pos(1030, 92, 500) + '"><h2>' + (lock ? "Not yet met" : k.n) + '</h2><p class="role">' + (lock ? "He comes to your fire after a number of finished expeditions, won or lost." : k.role + ". " + k.how) + "</p>" + (lock ? "" : P.stats(k) + '<div class="blk"><h3>' + P.cost(k.c) + k.ab + "</h3><p>" + k.full + "</p></div><div class=\"blk\"><h3>" + k.pas + "</h3><p>" + k.pt + '</p></div><p class="quote">“' + k.q + '”</p><button class="btn" data-go="map">Sail with ' + k.n.split(" ")[0] + "</button>") + "</div>";
    },
    on: function (el) { $$("[data-cap]", el).forEach(function (b) { b.onclick = function () { if (cap !== b.dataset.cap) { cap = b.dataset.cap; if (cap !== "eirikur") F = null; } show("captains"); }; }); }
  });

  /* ── map ── */
  var N = [["home", 210, 640, "Home"], ["fight", 370, 450, "The dead", 1], ["event", 390, 700, "A strange sight"], ["port", 545, 585, "Port"], ["fight", 560, 380, "Dead archers", 1], ["here", 715, 500, ""], ["rival", 850, 375, "The old dead", 2], ["storm", 860, 625, "Storm"], ["port", 985, 280, "Port"], ["event", 1010, 500, "A strange sight"], ["raid", 1050, 700, "Small raid", 2], ["fight", 1140, 385, "The dead", 2], ["myth", 1215, 590, "Something old"], ["bell", 1340, 430, "The monastery", 3]];
  var E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [3, 5], [4, 5], [5, 6], [5, 7], [6, 8], [6, 9], [7, 9], [7, 10], [8, 11], [9, 11], [9, 12], [10, 12], [11, 13], [12, 13]], sailed = [0, 1, 3, 5];
  add("map", "Map", {
    note: "Drawn on hide, inside the ring. The lines of gold are where you can go next.",
    need: ["chart"],
    draw: function (x, t) {
      x.drawImage(m.chart, 0, 0, W, H); x.lineCap = "round";
      E.forEach(function (e) {
        var a = N[e[0]], b = N[e[1]], i = sailed.indexOf(e[0]), done = i >= 0 && sailed[i + 1] === e[1], nx = e[0] === 5, cx = (a[1] + b[1]) / 2 + (b[2] - a[2]) * .12, cy = (a[2] + b[2]) / 2 - 26;
        x.beginPath(); x.moveTo(a[1], a[2]); x.quadraticCurveTo(cx, cy, b[1], b[2]); x.setLineDash([]); x.strokeStyle = "rgba(10,8,5,.62)"; x.lineWidth = nx || done ? 8 : 5; x.stroke(); if (!done && !nx) x.setLineDash([2, 9]); x.strokeStyle = done ? "#c8402c" : nx ? GOLD : "rgba(240,228,198,.72)"; x.lineWidth = done || nx ? 3.4 : 2.4; x.stroke(); x.setLineDash([]);
        if (nx) for (var j = 0; j < 4; j++) { var u = ((still ? .4 : t * .2) + j / 4) % 1, v = 1 - u; glow(x, v * v * a[1] + 2 * u * v * cx + u * u * b[1], v * v * a[2] + 2 * u * v * cy + u * u * b[2], 26, "255,196,96", .9 * Math.sin(u * Math.PI)); }
      });
      glow(x, 715, 500, 92 * flick(t, 1), "255,186,90", .8); leaves(x, t, 20);
    },
    html: function () {
      return place("The voyage out", "The Bell", 112, 56) + '<img class="here" src="art/u_ring.webp" alt="You are here" style="' + pos(674, 459, 82) + '">' + N.map(function (n, i) { if (n[0] === "here") return ""; var next = i === 6 || i === 7, done = sailed.indexOf(i) >= 0; return '<button type="button" class="node ' + (done ? "done" : next ? "next" : "far") + (i === 13 ? " goal" : "") + '" style="' + pos(n[1], n[2]) + '" ' + (next ? 'data-go="' + (i === 6 ? "battle" : "encounter") + '"' : 'tabindex="-1"') + '><span class="dot">' + ic(n[0], i === 13 ? 40 : next ? 34 : 24) + "</span><b>" + n[3] + (n[4] ? '<span class="risk" aria-label="Danger ' + n[4] + ' of 3">' + [1, 2, 3].map(function (d) { return "<i" + (d <= n[4] ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" : "") + "</b></button>"; }).join("") +
        '<div class="foot"><span class="kv">' + ic("hull", 28) + P.bar(31, 40, 0, 230) + "31 of 40</span><span class=\"kv\">" + ic("silver", 25) + "45 silver</span><span class=\"kv\">" + ic("timber", 25) + '4 timber</span><span class="kv">' + ic("cargo", 25) + 'Hold 4 of 6</span><span class="kv">' + ic("cards", 25) + "18 cards</span></div>";
    }
  });

  /* ── battle ── */
  var F = null, AR = ["sail", "weapons", "crew", "cargo", "hull"], INTENT = [6, 5, 8];
  /* You see how hard they hit, but not where. With a scout aboard you see that too, unless the scout is hurt. */
  var scout = 0, SWAP = { thorgrim: "hew", thora: "arrows" };
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), q = a[i]; a[i] = a[j]; a[j] = q; } return a; }
  function aimNext() { if (!F.bag || !F.bag.length) F.bag = shuffle(AR.slice()); while (F.bag.length) { var a = F.bag.shift(); if (F.me[a] > 0) return F.aim = a; } F.aim = "hull"; }
  function soak(a) { return F.block + (F.guard && F.guard.a === a ? F.guard.n : 0); }
  function sees() { return scout && F.me.sail > 0; }
  function scouting(v) { scout = v; F.sel = null; if (F.turn % 2 === 0 && F.hand[1] === (v ? SWAP[cap] : "scout")) F.hand[1] = v ? "scout" : SWAP[cap]; }
  /* the captain's ability is played like a card: the sure part, then a roll on their best statistic. Thora picks an area, and a second one if it lands */
  function kit() { var c = P.CAPS[cap], sew = cap === "thora"; return { t: c.ab, s: c.s, c: c.c, hit: sew ? ["any", 5] : ["hull", F.at === "far" ? 4 : 7], two: F.me.weapons <= 0 ? 1 : 3, move: sew ? "" : "close", bonus: sew ? "One more area" : "The line holds", won: sew ? "a second area is hit too" : "the line holds, and they cannot pull away next turn" }; }
  function picks(id) { return id === "kit" ? kit() : P.C[id]; }
  function picked() { return F.sel === null ? null : F.sel === "second" ? { hit: ["any"] } : picks(F.sel === "kit" ? "kit" : F.hand[F.sel]); }
  function asks() { return F.sel === "kit" ? "Pick an area to strike." : F.sel === "second" ? "Pick a second area." : ""; }
  function wait() { if (F.then) say("Pick the second area first."); return !!F.then; }
  /* the lines that hold them. One for every time the roll landed, until they have had their turn */
  function lines(x, X, Y, bob, t) {
    if (!F.held || F.down || F.at !== "close" || F.r > .3) return; var q = spot("hull"); x.save(); x.lineCap = "round";
    for (var i = Math.min(F.held, 4) - 1; i >= 0; i--) {
      var ax = X - i * 10, ay = Y + i * 15, bx = q[0] - 40 - i * 36, by = q[1] - 2 + i * 7 + bob, n = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / n, uy = (by - ay) / n, sag = 12 + (still ? 0 : Math.sin(t * 24 + i * 2) * 1.6);
      [[6, "rgba(5,6,7,.85)"], [2.4, GOLD]].forEach(function (w) { x.lineWidth = w[0]; x.strokeStyle = w[1]; x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sag, bx - ux * 74, by - uy * 74); x.stroke(); });
      [[11, INK], [4.5, "#c9b58a"]].forEach(function (w) { x.lineWidth = w[0]; x.strokeStyle = w[1]; x.beginPath(); x.moveTo(bx - ux * 78, by - uy * 78); x.lineTo(bx, by); x.stroke(); });
    }
    x.restore();
  }
  function mine() { var k = picked(); return !!k && !!(k.guard || k.mend) && !F.down; }
  /* why a card cannot be played now */
  function dead(k) { if (!k) return ""; if (k.crew && F.me[k.crew[3]] <= 0) return "hurt"; if (k.move && F.at !== k.move && F.me.sail <= 0) return "sail"; if (k.only && k.only !== F.at) return "range"; if (k.mend && (F.timber < 1 || F.me.cargo <= 0)) return "timber"; return ""; }
  var won = "sunk";
  function fight() { if (cap === "eirikur") cap = "thorgrim"; F = { at: "close", r: 0, e: { hull: 34, sail: 28, weapons: 16, crew: 28, cargo: 12 }, x: { hull: 34, sail: 28, weapons: 16, crew: 28, cargo: 12 }, me: { hull: 31, sail: 14, weapons: 10, crew: 10, cargo: 8 }, mx: { hull: 40, sail: 14, weapons: 10, crew: 10, cargo: 8 }, timber: 4, up: null, en: 3, block: 0, turn: 0, used: 0, sel: null, items: ["pitch", "draught"], sink: 0, msg: "" }; deal(); }
  function deal() { F.hand = ({ thorgrim: [["ram", "hew", "brace", "caulk", "junk"], ["stones", "shieldwall", "rouse", "volley", "brace"]], thora: [["rigging", "arrows", "volley", "brace", "junk"], ["arrows", "water", "rigging", "caulk", "terms"]] }[cap])[F.turn % 2].slice(); if (scout && F.turn % 2 === 0) F.hand[1] = "scout"; aimNext(); }
  var worn = function (v, x) { return v <= 0 ? 2 : v / x < .55 ? 1 : 0; }, made = {};
  /* their ship was drawn three times: whole, broken and lost. Each area is cut from the one that fits */
  var CUT = { sail: [0, 0, 1, .60], weapons: [0, .60, .385, .115], crew: [.385, .60, .275, .115], cargo: [.66, .60, .34, .115], hull: [0, .715, 1, .285] };
  function theirs() { var key = "", l = {}; AR.forEach(function (a) { l[a] = a === "hull" ? (F.e.hull / F.x.hull < .34 ? 2 : F.e.hull / F.x.hull < .68 ? 1 : 0) : worn(F.e[a], F.x[a]); key += l[a]; }); if (made[key]) return made[key]; var a = m.foe0, c = document.createElement("canvas"); c.width = a.width; c.height = a.height; var g = c.getContext("2d"); AR.forEach(function (q) { var r = CUT[q]; g.drawImage(m["foe" + l[q]], r[0] * c.width, r[1] * c.height, r[2] * c.width, r[3] * c.height, r[0] * c.width, r[1] * c.height, r[2] * c.width, r[3] * c.height); }); return made[key] = c; }
  /* where the marks sit on the picture of their ship, in parts of its width and height */
  var LINE = .806, MK = { sail: [.505, .30], weapons: [.300, .545], crew: [.515, .575], cargo: [.728, .545], hull: [.405, .705] };
  function box() { var r = F.r; return { cx: 1060 + 10 * r, by: 512 - 118 * r + F.sink * 260, k: 1120 - 580 * r }; }
  function spot(a) { var b = box(), q = MK[a], i = AR.indexOf(a), x = b.cx + (q[0] - .5) * b.k, y = b.by + (q[1] - LINE) * b.k * .5625, fx = b.cx + (i - 2) * 92, fy = b.by + 50; return [x + (fx - x) * F.r, y + (fy - y) * F.r]; }
  add("battle", "Battle", {
    note: "Pick a card, then a part of their ship. You see how hard they will hit, but not where.",
    need: ["deep", "deck0", "deck1", "deck2", "foe0", "foe1", "foe2", "back_thorgrim", "back_thora"],
    draw: function (x, t, dt) {
      if (!F) fight(); F.r += ((F.at === "far" ? 1 : 0) - F.r) * (still ? 1 : Math.min(1, dt * 3)); if (F.how === "sunk") F.sink = Math.min(1, F.sink + dt * .3); if (F.how === "lost") F.low = Math.min(1, (F.low || 0) + dt * .34);
      var want = 1 - F.me.hull / F.mx.hull, L = F.low || 0; F.up = F.up === null || still ? want : F.up + (want - F.up) * Math.min(1, dt * 2.4); var sway = still ? 0 : Math.sin(t * .62) * 5, tilt = (still ? 0 : Math.sin(t * .62 + 1) * .0035) + F.up * .022 + L * .12;
      x.save(); x.translate(800, 302); x.scale(1.02, 1.02); x.translate(-800, -302 - sway * .5); water(x, "deep", 306, t, 2.6); x.restore();
      /* theirs */
      var b = box(), bob = (still ? 0 : Math.sin(t * .9) * 4 * (1 - F.r * .6)) - sway * .5, p = theirs(), w = b.k, h = w * .5625, line = 512 - 118 * F.r + bob * .4, j; F.jolt = (F.jolt || 0) * .86;
      if (F.sink < .95) { x.save(); x.globalAlpha = .34 * (1 - F.sink) * (1 - F.r * .5); for (j = 0; j < 30; j++) { var sy = p.height * (LINE - .008 - j * .016); x.drawImage(p, 0, sy, p.width, p.height * .016, b.cx - w / 2 + (still ? 0 : Math.sin(j * .8 + t * 1.9) * (2 + j * .5) * w / 1120), line + 1 + j * h * .0092, w, h * .0098); } x.restore(); }
      x.save(); x.beginPath(); x.moveTo(0, -60); x.lineTo(W, -60); for (var q = W; q >= 0; q -= 20) x.lineTo(q, line + 3 + Math.sin(q * .05 + t * 1.6) * 2.4 * (1 - F.r * .5)); x.clip(); x.translate(b.cx + F.jolt, b.by + bob); x.rotate((still ? 0 : Math.sin(t * .7) * .007) + F.sink * .34); if (F.r > .05) x.filter = "brightness(" + (1 - F.r * .08) + ")"; x.drawImage(p, -w / 2, -h * LINE, w, h); x.restore();
      if (F.how === "yield") glow(x, 1060, 330, 520, "255,190,96", .32);
      /* yours */
      lines(x, 470, 526, bob, t); F.lunge = (F.lunge || 0) * .88; x.save(); x.translate(500, 900); x.rotate(-tilt); x.translate(-500, -900 + sway + L * 260 - F.lunge); x.drawImage(m["deck" + worn(F.me.crew, F.mx.crew)], -12, -6, W + 24, H + 14); x.drawImage(m["back_" + cap], -12 + F.lunge * 1.6, -6 + (still ? 0 : Math.sin(t * .8) * 1.5), W + 24, H + 14); x.restore();
      shade(x, 0, 0, 0, 190, .72); shade(x, 0, 900, 0, 470, .97); if (F.up > .3) { var g = x.createRadialGradient(800, 420, 420, 800, 420, 980); g.addColorStop(0, "rgba(120,14,6,0)"); g.addColorStop(1, "rgba(120,14,6," + (F.up - .3) * .9 + ")"); x.fillStyle = g; x.fillRect(0, 0, W, H); } leaves(x, t, 30); if (F.low) { x.fillStyle = INK; x.globalAlpha = F.low * F.low * .9; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
      AR.forEach(function (a) { var e = $('[data-foe="' + a + '"]'); if (e) { var q = spot(a); e.style.visibility = F.down ? "hidden" : ""; e.style.transform = "translate(" + (q[0] - 37) + "px," + (q[1] - 34 + bob) + "px)"; } });
    },
    html: function () {
      if (!F) fight(); var it = INTENT[F.turn % 3], sel = F.sel !== null, aim = sel && picked().hit, calm = F.e.weapons <= 0, eyes = sees(), seen = eyes && !calm && !F.down ? F.aim : "", own = mine(), left = Math.max(0, it - (eyes ? soak(F.aim) : F.block)), s = F.at === "far" ? 1 : 0, weak = F.me.weapons <= 0, ask = F.e.crew <= 0 || F.e.hull < F.x.hull * .25;
      var h = '<div class="vit' + (seen === "hull" ? " aimed" : "") + '" style="' + pos(40, 26, 380) + '"><b>Hull<i>' + F.me.hull + " of " + F.mx.hull + "</i></b>" + P.bar(F.me.hull, F.mx.hull, 0, 370) + "</div>" +
        '<div class="kvs" style="' + pos(40, 178) + '"><span class="kv">' + ic("timber", 24) + (F.me.cargo > 0 ? F.timber + " timber" : "No timber") + "</span>" + (F.block ? '<span class="kv blk_">' + ic("con", 24) + F.block + " blocked</span>" : "") + "</div>" +
        '<div class="turns" style="' + pos(1254, 24) + '" aria-label="Turn order">' + [1, 0, 1, 0, 0, 1].map(function (q, i) { return '<span class="' + (q ? "us" : "them") + (i ? "" : " now") + '"><i></i>' + (q ? "You" : "Them") + "</span>"; }).join("") + '</div><div class="tools" style="' + pos(1150, 100, 430) + '"><button class="btn sm" data-range>' + (F.at === "close" ? "See it at Far" : "See it at Close") + '</button><button class="btn sm" data-scout>' + (scout ? "Without a scout" : "See it with a scout") + "</button></div>";
      if (!F.down) h += '<div class="intent' + (calm || !left ? " safe" : "") + '" style="' + pos(500, 22, 700) + '">' + (calm ? "<span>No weapons left.<br>They leave " + (F.idle ? "next turn" : "in 2 turns") + ".</span>" : (left ? "<b>" + left + "</b><span>is what they hit for next." : '<b class="ok">0</b><span>gets through next time.') + "<br>" + (eyes ? "They aim at your <strong>" + P.AREA[F.aim] + "</strong>." : scout ? "Kári is hurt and cannot see." : "You cannot see where.") + (it > left ? " " + (left ? it - left : "All " + it) + " blocked." : "") + "</span>") + "</div>" + '<div class="boss" style="' + pos(474, 560, 900) + '"><b>The Unburied of Skerry Sound<i>' + (ask ? "They would kneel if asked. " : "") + "Hull " + F.e.hull + " of " + F.x.hull + "</i></b>" + P.bar(F.e.hull, F.x.hull, 1) + "</div>";
      AR.forEach(function (a) { h += P.mark(a, F.e[a], F.e[a] <= 0, { tag: "button", foe: 1, cls: aim && can(a) ? "aim" : "", x: 'data-foe="' + a + '" aria-label="Their ' + P.AREA[a] + ", " + (F.e[a] > 0 ? F.e[a] : "out") + '"' }); });
      ["sail", "weapons", "crew", "cargo"].concat(own ? "hull" : []).forEach(function (a, i) { h += '<span style="' + pos(28 + i * 88, 96) + '">' + P.mark(a, F.me[a], F.me[a] <= 0, own ? { tag: "button", cls: "aim", x: 'data-own="' + a + '" aria-label="Your ' + P.AREA[a] + '"' } : { cls: seen === a ? "aimed" : "" }) + (F.guard && F.guard.a === a ? '<i class="ward">' + ic("con", 18) + F.guard.n + "</i>" : "") + "</span>"; });
      if (F.guard && F.guard.a === "hull" && !own) h += '<i class="ward" style="' + pos(424, 42) + 'right:auto">' + ic("con", 18) + F.guard.n + "</i>";
      h += '<div style="' + pos(26, 658) + (F.sel === "kit" ? "transform:translateY(-14px)" : "") + '">' + P.ability(cap, { spent: F.used, out: F.me.crew <= 0, x: "data-capcard" }) + '</div><div class="items" style="' + pos(300, 622) + '">' + F.items.map(function (i) { return P.item(i, 'data-item="' + i + '"'); }).join("") + "</div>";
      h += '<div class="hand">' + F.hand.map(function (id, i) { if (!id) return ""; var C = P.C[id]; return '<span class="slot' + (F.sel === i ? " up" : "") + (!C || (C.c <= F.en && !dead(C)) ? " can" : "") + '">' + P.card(id, { cap: cap, at: F.at, weak: weak, tag: "button", dead: dead(C), x: 'data-i="' + i + '"' }) + "</span>"; }).join("") + "</div>";
      h += '<div class="right"><div class="fl" aria-label="' + F.en + ' energy left">' + [0, 1, 2].map(function (i) { return '<span class="' + (i < F.en ? "on" : "") + '">' + ic("flame", 44) + "</span>"; }).join("") + '</div><p>12 to draw, 7 used</p><button class="btn" data-end>End turn</button></div>';
      return h + (F.down ? '<div class="fell ' + F.how + '"><b>' + { sunk: "The sea takes them", left: "They turn away", yield: "They kneel", lost: "Washed ashore" }[F.how] + "</b><span>" + { sunk: "What floats is yours.", left: "They have nothing left to throw.", yield: "They put down what they carried.", lost: "Your ship is gone. The sea gives you back." }[F.how] + "</span></div>" : "") + (asks() || F.msg ? '<div class="msg' + (asks() ? " stay" : "") + '">' + (asks() || F.msg) + "</div>" : "") + '<div id="roll"></div>';
    },
    on: function (el) {
      $("[data-range]", el).onclick = function () { F.at = F.at === "close" ? "far" : "close"; F.sel = F.then ? "second" : null; show("battle"); }; $("[data-end]", el).onclick = endTurn;
      $("[data-scout]", el).onclick = function () { if (F.busy || F.down || wait()) return; scouting(scout ? 0 : 1); show("battle"); }; $$("[data-own]", el).forEach(function (b) { b.onclick = function () { if (!F.busy && mine()) play(F.sel, b.dataset.own); }; });
      $$("[data-i]", el).forEach(function (b) { var i = +b.dataset.i, id = F.hand[i], tm; b.onclick = function () { clearTimeout(tm); peek(); var k = P.C[id], d = dead(k); if (F.busy || F.down || wait()) return; if (!k) { if (F.en < 1) return say(DRY); F.en--; F.hand[i] = null; F.msg = "The oar goes back to the sea. That card is gone for good."; return show("battle"); } if (d) return say({ hurt: (k.crew || ["They"])[0] + " is hurt. Repair the " + P.AREA[(k.crew || ["", "", "", "sail"])[3]] + " first.", sail: "Your Sail is out, so you cannot change range.", range: "Only works at " + cap1(k.only || "") + ".", timber: "No timber left to repair with." }[d]); if (k.c > F.en) return say(DRY); if (!k.hit && !k.guard && !k.mend) return play(i, null); F.sel = F.sel === i ? null : i; show("battle"); }; b.onmouseenter = function () { if (F.sel !== null) return; tm = setTimeout(function () { peek(id, b); }, 550); }; b.onmouseleave = function () { clearTimeout(tm); peek(); }; });
      var cb = $("[data-capcard]", el), ct; cb.onmouseenter = function () { if (F.hush) return; ct = setTimeout(function () { peek("captain", cb); }, 550); }; cb.onmouseleave = function () { F.hush = 0; clearTimeout(ct); peek(); };
      cb.onclick = function () { F.hush = 1; clearTimeout(ct); peek(); if (F.busy || F.down || wait()) return; if (F.me.crew <= 0) return say("Your Crew is out. Repair it, and the ability is back."); if (F.used) return say("Once a turn."); if (F.en < 2) return say(DRY); if (cap === "thora") { F.sel = F.sel === "kit" ? null : "kit"; return show("battle"); } play("kit", "hull"); };
      $$("[data-item]", el).forEach(function (b) { b.onclick = function () { if (F.busy || F.down || wait()) return; if (F.en < 1) return say(DRY); F.en--; F.items = F.items.filter(function (i) { return i !== b.dataset.item; }); if (b.dataset.item === "pitch") { hit("hull", 6); F.msg = F.down ? "" : "Burning Pitch. 6 to their Hull."; } else { F.me.crew = Math.min(F.mx.crew, F.me.crew + 6); F.msg = "Horn of Mead. 6 back to your Crew."; } show("battle"); }; });
      $$("[data-foe]", el).forEach(function (b) { b.onclick = function () { if (F.busy || F.down) return; if (F.then) return can(b.dataset.foe) ? F.then(b.dataset.foe) : say("Pick a different area."); if (F.sel === null) return say("Pick a card first."); if (mine()) return say("That card is for your own ship."); if (can(b.dataset.foe)) play(F.sel, b.dataset.foe); else say("That card always hits the " + P.AREA[picked().hit[0]] + "."); }; });
    }
  });
  var DRY = "No energy left this turn.";
  function can(a) { var k = picked(); return k && !(F.sel === "second" && a === F.first) && k.hit && (k.hit[0] === a || k.hit[0] === "any"); }
  function over(how) { if (F.down) return; F.down = 1; F.how = how; F.sel = null; F.msg = ""; if (how !== "lost") won = how; if (how === "left") F.at = "far"; setTimeout(function () { if (now === "battle" && F && F.down) go(how === "lost" ? "home" : "reward"); }, 4200); }
  function hit(a, n) { F.e[a] = Math.max(0, F.e[a] - n); F.jolt = 26; F.lunge = 9; shake = 9; var q = spot(a); splat(q[0], q[1], 30); bonk(q[0], q[1], n); if (F.e.hull <= 0) over("sunk"); }
  /* a hit throws sparks */
  function splat(x, y, n, c) { if (still) return; for (var i = 0; i < n; i++) { var a = Math.random() * 6.3, v = 120 + Math.random() * 620; sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 160, l: .4 + Math.random() * .8, r: 1 + Math.random() * 2.2, c: c || (i % 3 ? GOLD : "#bff2f8") }); } }
  function bonk(x, y, n) { var d = document.createElement("div"); d.className = "bonk"; d.style.cssText = pos(x - 80, y - 96, 160); d.textContent = n; $("#stage").append(d); setTimeout(function () { d.remove(); }, 1100); }
  function play(i, a) { var id = i === "kit" ? i : F.hand[i]; F.busy = 1; F.en -= picks(id).c; F.sel = null; if (id === "kit") F.used = 1; else F.hand[i] = null; toss(id, a, 0); }
  /* the sure part, then the die. A 20 makes the whole card happen again, for as long as the luck lasts: no energy, no timber, its own roll each time */
  function times(n) { return ["", "once", "twice", "three times", "four times", "five times", "six times"][n] || n + " times"; }
  function toss(id, a, again) {
    var k = picks(id), c = P.CAPS[cap], n = P.odds(c.st[k.s] + (k.best && k.best === F.at ? 2 : 0)), roll = 1 + Math.floor(Math.random() * 20), good = roll > 20 - n, more = roll === 20; F.msg = ""; if (k.move) F.at = k.move; var drawn = show("battle");
    var end = function () { var extra = good ? +((k.bonus.match(/\+<b>(\d)|<b>\+(\d)/) || [])[2] || 0) : 0, back = ""; if (id === "terms" && good && (F.e.crew - 2 <= 0 || F.e.hull < F.x.hull * .25)) { hit("crew", 2); over("yield"); } else if (a && k.hit) hit(a, P.worth(k, F.at, F.me.weapons <= 0) + extra); if (k.guard) F.guard = { a: a, n: (again && F.guard ? F.guard.n : 0) + k.guard + (good ? 2 : 0) }; if (k.block) F.block += k.block + (good ? 2 : 0); if (k.mend) { var was = F.me[a], g = Math.max(1, k.mend + (good ? 3 : 0) - (F.me.crew <= 0 ? 2 : 0)); if (!again) F.timber--; F.me[a] = Math.min(F.mx[a], was + g); back = was <= 0 ? " Your " + P.AREA[a] + " works again." : again ? F.back : ""; F.back = back; } if (id === "rouse" && good) F.en++; var rest = function () { if (more && !F.down) { shake = 14 + 5 * Math.min(again, 3); splat(800, 380, 80 + 40 * Math.min(again, 3), "#ffe2a0"); F.msg = k.t + (again ? " happens once more." : " happens again."); show("battle"); return still ? toss(id, a, again + 1) : setTimeout(function () { if (F && now === "battle") toss(id, a, again + 1); else if (F) F.busy = 0; }, 900); }
      F.busy = 0; F.msg = F.down ? "" : k.t + (again ? ", " + times(again + 1) : "") + ". Rolled " + roll + (good ? ": " + (k.won || "the bonus lands") + "." : ": no bonus.") + back; show("battle"); };
      if (id === "kit" && good && !F.down && cap === "thorgrim") F.held = (F.held || 0) + 1;
      if (id === "kit" && good && !F.down && cap === "thora") { F.sel = "second"; F.first = a; F.busy = 0; F.msg = ""; F.then = function (b) { F.then = null; F.sel = null; F.busy = 1; hit(b, k.two); rest(); }; return show("battle"); }
      rest(); };
    if (still) return end();
    /* wait for the screen to be drawn, or the die is wiped away with the old one */
    drawn.then(function () { var r = $("#roll"); if (!r) return end(); r.innerHTML = '<div class="die' + (good ? " yes" : "") + (more ? " twenty" : "") + '"><svg viewBox="-64 -70 128 140" aria-hidden="true"><path d="M0-62L54-31V31L0 62-54 31V-31z"/><path class="f" d="M0-40L35 22H-35zM0-62V-40M54-31L35 22M54 31L35 22M0 62L35 22M0 62L-35 22M-54 31L-35 22M-54-31L-35 22M54-31L0-40-54-31"/></svg><b>' + roll + "</b></div><span>" + (more ? (id === "kit" ? k.t : "The whole card") + " happens " + times(again + 2) : good ? k.bonus.replace(/\.$/, "") : "No bonus") + "</span>"; setTimeout(function () { if (F && now === "battle") end(); else if (F) F.busy = 0; }, more ? 1700 : 1050); });
  }
  var WHO = { sail: "Kári and Hjalmar are hurt.", weapons: "Sigrún is hurt.", cargo: "Birni is hurt.", crew: "Nobody can hear the captain." };
  function endTurn() { if (F.busy || F.down || wait()) return; if (F.e.weapons <= 0 && (F.idle = (F.idle || 0) + 1) >= 2) { over("left"); return show("battle"); } var a = F.aim, d = F.e.weapons <= 0 ? 0 : Math.max(0, INTENT[F.turn % 3] - soak(a)), was = F.me[a]; F.me[a] = Math.max(0, was - d); F.msg = d ? d + " to your " + P.AREA[a] + "." + (was > 0 && F.me[a] <= 0 && WHO[a] ? " It is out. " + (a === "sail" && !scout ? "Hjalmar is hurt." : WHO[a]) : "") : F.e.weapons <= 0 ? "They have nothing left to throw." : "They hit your " + P.AREA[a] + ", and it held."; if (d) { shake = 16; var o = { hull: [620, 600], sail: [420, 230], crew: [700, 580], weapons: [900, 580], cargo: [520, 620] }[a]; splat(o[0], o[1], 34, HARM); bonk(o[0], o[1], d); } if (F.held) { F.held = 0; F.msg += " The line held them."; } F.turn++; F.en = 3; F.block = 0; F.guard = null; F.used = 0; F.sel = null; deal(); if (F.me.hull <= 0) over("lost"); show("battle"); }

  /* ── reward ── */
  add("reward", "Reward", {
    note: "Take one card, or leave them all to the water.",
    need: ["wreck", "deep", "foe1", "foe2"],
    draw: function (x, t) { water(x, won === "sunk" ? "wreck" : "deep", won === "sunk" ? 372 : 306, t, 2.2); if (won !== "sunk") { var far = won === "left", w = far ? 420 : 900, h = w * .5625; x.save(); x.beginPath(); x.rect(0, 0, W, far ? 356 : 470); x.clip(); x.drawImage(m[far ? "foe2" : "foe1"], far ? 480 : -60, (far ? 354 : 468) - h * LINE + (still ? 0 : Math.sin(t) * 2), w, h); x.restore(); } shade(x, 1600, 0, 620, 0, .98); shade(x, 0, 0, 0, 220, .55); leaves(x, t, 44); },
    html: function () { var c = cap === "thora" ? ["arrows", "volley", "water"] : ["stones", "rouse", "shieldwall"]; return place({ sunk: "The sea took them", left: "They turned away", yield: "They knelt" }[won], "The Unburied of Skerry Sound") + '<div class="sheet" style="' + pos(880, 100, 660) + '"><h2>' + { sunk: "What the sea gave back", left: "What they left behind", yield: "What they laid down" }[won] + '</h2><div class="loot"><span>' + ic("silver", 32) + "<b>12</b> silver</span><span>" + ic("timber", 32) + "<b>3</b> timber</span><span>" + ic("cargo", 32) + '<b>1</b> cargo</span></div><h3 style="margin-top:36px">Keep one card</h3><div class="pick">' + c.map(function (n) { return P.card(n, { cap: cap, tag: "button", x: 'data-go="map"' }); }).join("") + '</div><button class="btn" data-go="map" style="margin-top:38px">Leave them all</button></div>'; },
    on: function () { if (F && F.down) F = null; }
  });

  /* ── encounter ── */
  add("encounter", "Encounter", {
    note: "The old things in the sea are not monsters to beat. They are only much bigger than you.",
    need: ["hanged"],
    draw: function (x, t) { water(x, "hanged", 628, t, 1.8); shade(x, 1600, 0, 800, 0, .96); leaves(x, t, 44); },
    html: function () { return '<div class="sheet" style="' + pos(1000, 104, 540) + '"><h2>The One in the Roots</h2><p class="lead">He hung himself there to learn something. Nobody has come to ask him what.</p><p class="lead">One eye opens as you pass below.</p><div class="choices">' + [["cha", "Ask him what he learned", "The answer may be heavy"], ["cargo", "Leave something at his feet", "Uses 1 cargo"], ["str", "Pull the spear out", "This can become a fight", 1]].map(function (c, i) { return '<button type="button" class="choice" data-say="' + ["He tells you. You will not remember it until you need it.", "The roots draw back, one by one, and there is a way through.", "It has not moved in a thousand years. It moves."][i] + '">' + ic(c[0], 32) + "<span><b>" + c[1] + '</b><small class="' + (c[3] ? "warn" : "") + '">' + c[2] + "</small></span></button>"; }).join("") + "</div></div>"; }
  });

  /* ── the prize ── */
  var heavy = 0, BC = [507, 480], corona;
  /* fine streams of light, brightest at the edge, a few of them long */
  function ring(r) {
    var c = document.createElement("canvas"), g, i, a, l, q; c.width = c.height = 1200; g = c.getContext("2d"); g.translate(600, 600); g.lineCap = "round"; g.filter = "blur(5px)";
    for (i = 0; i < 520; i++) { a = i / 520 * 6.2832; l = 1.05 + .10 * Math.random() + .42 * Math.pow(Math.abs(Math.sin(a * 1.5 + .5) * Math.sin(a * 3.5 + 1.1)), 3) * (.55 + .45 * Math.random()); q = g.createLinearGradient(Math.cos(a) * r * .97, Math.sin(a) * r * .97, Math.cos(a) * r * l, Math.sin(a) * r * l); q.addColorStop(0, "rgba(232,240,255,.50)"); q.addColorStop(.35, "rgba(206,220,255,.17)"); q.addColorStop(1, "rgba(180,200,255,0)"); g.strokeStyle = q; g.lineWidth = 2 + Math.random() * 5; g.beginPath(); g.moveTo(Math.cos(a) * r * .97, Math.sin(a) * r * .97); g.lineTo(Math.cos(a + .02) * r * l, Math.sin(a + .02) * r * l); g.stroke(); }
    return c;
  }
  add("prize", "The prize", {
    note: "Move the slider. Everything in this world gives light. The prize takes it.",
    need: ["bellbg", "bell0", "bell1"],
    draw: function (x, t) {
      var k = heavy / 100, e = k * k * (3 - 2 * k), y = k * 12 + (still ? 0 : Math.sin(t * (1.1 - k * .5)) * 3), r = 300; x.fillStyle = "#000"; x.fillRect(0, 0, W, H); water(x, "bellbg", 366, t, 1.6); x.fillStyle = "rgba(0,0,0," + e * .86 + ")"; x.fillRect(0, 0, W, H);
      if (e > .01) { /* the eclipse: a black disc, and the thin light that gets round it */
        if (!corona) corona = ring(r); [[.016, 1], [-.011, 1.05]].forEach(function (q) { x.save(); x.translate(BC[0], BC[1]); x.rotate(still ? q[1] : t * q[0] + q[1]); x.scale(q[1], q[1]); x.globalCompositeOperation = "lighter"; x.globalAlpha = e * .8; x.drawImage(corona, -600, -600); x.restore(); });
        glow(x, BC[0], BC[1], r * 1.9, "206,220,255", .42 * e); x.fillStyle = "rgba(0,0,0," + Math.min(1, e * 1.5) + ")"; x.beginPath(); x.arc(BC[0], BC[1], r, 0, 7); x.fill(); x.strokeStyle = "rgba(244,248,255," + e + ")"; x.lineWidth = 2.5; x.shadowColor = "#dfe8ff"; x.shadowBlur = 26; x.beginPath(); x.arc(BC[0], BC[1], r, 0, 7); x.stroke(); x.shadowBlur = 0;
      }
      x.globalAlpha = 1 - e; x.drawImage(m.bell0, 0, y, W, H); x.globalAlpha = e; x.drawImage(m.bell1, 0, y, W, H); x.globalAlpha = 1; shade(x, 1600, 0, 820, 0, .96); shade(x, 0, 900, 0, 700, .85); if (k < .6) leaves(x, t, Math.round(34 * (1 - k * 1.6)));
    },
    html: function () { return '<div class="sheet" style="' + pos(1030, 100, 510) + '"><h2>The Bell</h2><p class="role">Taken from the monastery up the river</p><div class="blk"><h3>Always</h3><p>The enemy’s first action in a fight never happens.</p></div><div class="blk"><h3>When you ring it</h3><p>The enemy’s next action is cancelled. Once per fight.</p></div><div class="blk"><h3>Its drawback</h3><p id="draw" class="corona"></p></div><button class="btn" data-go="feast" style="margin-top:34px">Carry it home</button></div><label class="slide" style="' + pos(80, 794, 840) + '"><span>The way home, from the raid to your own fjord</span><input type="range" min="0" max="100" value="' + heavy + '" id="heavy"></label>'; },
    on: function (el) { var set = function () { heavy = +$("#heavy", el).value; $("#draw", el).textContent = heavy < 10 ? "Nothing yet. It is only a bell." : heavy < 60 ? "It is heavy. The lamps burn lower beside it." : "It is heavy. Enemies act more often."; if (still) frame(performance.now(), true); }; $("#heavy", el).oninput = set; set(); }
  });

  /* ── feast ── */
  var loud = 1, TOLD = ["“There were dead men at sea. We came home.”", "“The dead rowed out to meet us. We rowed through them.”", "“I took it from a god’s hand, and he let go.”"];
  add("feast", "The feast", {
    note: "The louder you tell it, the higher the fires and the fuller the hall. And the farther it is heard.",
    need: ["feast0", "feast1", "feast2"],
    draw: function (x, t) { x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.globalAlpha = flick(t, 3); x.drawImage(m["feast" + loud], -64, -71, W * 1.08, H * 1.08); x.globalAlpha = 1; glow(x, 800, 520, (300 + loud * 150) * flick(t, 5), "255,132,44", .10 + loud * .07); leaves(x, t, 14 + loud * 26, "#ff9a4a"); shade(x, 0, 900, 0, 560, 1); shade(x, 0, 0, 0, 230, .85); },
    html: function () { return place("The feast") + '<p class="told">' + TOLD[loud] + '</p><div class="loud">' + [["Quietly", "Few people hear of it, and only a weak foe."], ["Proudly", "More people come. So does a stronger foe."], ["Loudly", "Everybody hears. Needs a prize stored at home."]].map(function (b, i) { return '<button type="button" data-loud="' + i + '" aria-pressed="' + (loud === i) + '"><b>' + b[0] + "</b><span>" + b[1] + "</span></button>"; }).join("") + '</div><button class="btn" data-go="village" style="' + pos(1300, 800) + '">Raise the horn</button>'; },
    on: function (el) { $$("[data-loud]", el).forEach(function (b) { b.onclick = function () { loud = +b.dataset.loud; show("feast"); }; }); }
  });

  /* ── village ── */
  var near = function (y) { return .56 + .44 * (y - 540) / 280; }, town = [["hall", 470, 655, 1.25], ["tower", 745, 588, 1.15], ["prize", 975, 640, 1.2], ["smithy", 700, 772, 1.05], ["healer", 1030, 832, 1.0], ["lumber", 250, 800, 1.05]], tool = "palisade", BN = ["hall", "tower", "prize", "smithy", "healer", "lumber", "palisade", "light"];
  var NAME = { hall: ["Mead hall", ""], tower: ["Watchtower", "Sven"], prize: ["Prize hall", "The Bell"], smithy: ["Smithy", "Hallbjörn"], healer: ["Healer", "Ása"], lumber: ["Lumber yard", "Gudrun"] }, TOP = { hall: 232, tower: 324, prize: 262, smithy: 148, healer: 146, lumber: 136, palisade: 110, light: 292 }, BW = 520, GND = .69;
  add("village", "The village", {
    note: "Home is under the roots, out of the wind. Pick a building, then click anywhere on the grass.",
    need: ["fjord"].concat(BN.map(function (n) { return "b_" + n; })),
    draw: function (x, t) { x.drawImage(m.fjord, 0, 0, W, H); town.slice().sort(function (a, b) { return a[2] - b[2]; }).forEach(function (b, i) { var i_ = m["b_" + b[0]], w = BW * b[3] * near(b[2]), h = w * i_.height / i_.width; glow(x, b[1] + 20, b[2] + 6, w * .34 * flick(t, i), b[0] === "prize" ? "200,214,255" : "255,150,60", .22); x.filter = "brightness(.66) contrast(1.16) saturate(1.15)"; x.drawImage(i_, b[1] - w / 2, b[2] - h * GND, w, h); x.filter = "none"; }); shade(x, 1600, 0, 1010, 0, .95); shade(x, 0, 0, 0, 190, .75); leaves(x, t, 34); },
    html: function () {
      return '<div class="ground" data-ground></div>' + place("Home", "The night after the feast") + town.map(function (b) { var k = b[3] * near(b[2]); return NAME[b[0]] ? '<span class="own" style="' + pos(b[1], b[2] - TOP[b[0]] * k) + '"><b>' + NAME[b[0]][0] + "</b>" + (NAME[b[0]][1] ? "<i>" + NAME[b[0]][1] + "</i>" : "") + "</span>" : ""; }).join("") +
        '<div class="sheet" style="' + pos(1226, 84, 334) + '"><h2>Build</h2><p class="role">11 timber left. The ship needs it too.</p>' + [["palisade", "Palisade", 3, "Guards whoever lives beside it."], ["light", "Lighthouse", 5, "Shows where a wanted thing is."]].map(function (b) { return '<button type="button" class="choice" data-tool="' + b[0] + '" aria-pressed="' + (tool === b[0]) + '"><span><b>' + b[1] + '</b><small>' + b[3] + '</small></span><strong>' + ic("timber", 22) + b[2] + "</strong></button>"; }).join("") + '<div class="blk" style="margin-top:28px"><h3>Ása wants</h3><p>Seal fat, for the salve. Without it she gives less.</p></div></div><button class="btn" data-go="captains" style="' + pos(1300, 800) + '">Set out</button>';
    },
    on: function (el) { $$("[data-tool]", el).forEach(function (b) { b.onclick = function () { tool = b.dataset.tool; show("village"); }; }); $("[data-ground]", el).onclick = function (e) { var r = $("#stage").getBoundingClientRect(), x = (e.clientX - r.left) / scale, y = (e.clientY - r.top) / scale; if (y < 556 || x > 1130 || x < 60 || y > 880) return say("The ground will not hold there."); town.push([tool, x, y, tool === "light" ? .9 : .9]); if (town.length > 11) town.splice(6, 1); splat(x, y - 30, 26, GOLD); show("village"); }; }
  });

  /* ── washed home ── */
  add("home", "Washed home", {
    note: "Nobody dies in this game. The ship is lost, and the captain walks home past what is left of the Serpent.",
    need: ["home"],
    draw: function (x, t) { still_(x, "home", t, 500, 400); shade(x, 1600, 0, 780, 0, .97); shade(x, 0, 0, 0, 160, .4); leaves(x, t, 26); },
    html: function () { var li = function (q) { return "<li>" + ic(q[0], 23) + q[1] + "</li>"; }; return '<div class="sheet" style="' + pos(970, 92, 590) + '"><h2 class="huge">The sea gave you back</h2><p class="lead">It kept the ship.</p><div class="two"><div><h3>Still yours</h3><ul>' + [["crew", "Crew levels"], ["home", "The village and its prizes"], ["silver", "Silver you left at home"], ["cargo", "Three things that washed ashore"]].map(li).join("") + '</ul></div><div class="gone"><h3>Lost</h3><ul>' + [["hull", "The ship and its upgrades"], ["crew", "Her specialists"], ["timber", "The cargo"], ["bell", "Any prize aboard"], ["silver", "All the silver aboard"]].map(li).join("") + '</ul></div></div><button class="btn" data-go="village" style="margin-top:40px">Walk home</button></div>'; }
  });

  /* ── the machine around it ── */
  function size() { var f = $("#frame"), dpr = Math.min(2, window.devicePixelRatio || 1); scale = f.clientWidth / W; f.style.height = H * scale + "px"; $("#stage").style.transform = "scale(" + scale + ")"; cv.width = Math.round(W * Math.min(1.35, Math.max(.6, scale * dpr))); cv.height = Math.round(cv.width * 9 / 16); }
  function say(t) { var e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(function () { e.classList.remove("on"); }, 3400); }
  function peek(id, b) { if (id && F && F.busy) return; /* never over a rolling die */ var e = $("#peek"); if (!id) { e.innerHTML = ""; return; } var r = b.getBoundingClientRect(), s = $("#stage").getBoundingClientRect(), x = (r.left + r.width / 2 - s.left) / scale; e.style.left = Math.min(1200, Math.max(22, x - 188)) + "px"; e.innerHTML = id === "captain" ? P.captain(cap, { open: 1, spent: F.used }) : P.card(id, { full: 1, cap: cap, at: F.at, weak: F.me.weapons <= 0 }); }
  function show(id) {
    var s = SC[id], mine = ++seq, fresh = id !== now; if (fresh) { sparks = []; if (!s.need.every(function (n) { return m[n]; })) $("#ui").classList.add("wait"); }
    return Promise.all(s.need.map(img)).then(function () {
      if (mine !== seq) return; now = id; var ui = $("#ui"); ui.innerHTML = s.html(); ui.className = "s-" + id + (fresh ? " fresh" : ""); if (s.on) s.on(ui); if (fresh) peek();
      $$("[data-go]", ui).forEach(function (b) { b.addEventListener("click", function () { go(b.dataset.go); }); }); $$("[data-say]", ui).forEach(function (b) { b.addEventListener("click", function () { say(b.dataset.say); }); });
      $("#note").textContent = s.note; var i = order.indexOf(id), tab; $("#prev").href = "#" + order[(i + order.length - 1) % order.length]; $("#next").href = "#" + order[(i + 1) % order.length]; $$("#tabs a").forEach(function (a) { var on = a.hash === "#" + id; a.classList.toggle("on", on); if (on) { a.setAttribute("aria-current", "page"); tab = a; } else a.removeAttribute("aria-current"); }); if (fresh && tab) { var tb = $("#tabs"); tb.scrollLeft = tab.offsetLeft - tb.clientWidth / 2 + tab.offsetWidth / 2; }
      frame(performance.now(), true); document.documentElement.dataset.ready = id;
    }).catch(function (e) { console.error(e); });
  }
  function frame(n, once) {
    if (!once) requestAnimationFrame(frame); if (!now || (!once && (document.hidden || (still && now !== "battle")))) return; var dt = Math.min(.05, (n - last) / 1000); if (!once && dt < .015) return; last = n; var t = still ? 2 : (n - t0) / 1000 + 20, k = cv.width / W;
    ctx.setTransform(k, 0, 0, k, 0, 0); if (shake > .4 && !still) { var z = 1 + shake / 800; ctx.translate(800, 450); ctx.scale(z, z); ctx.translate(-800 + (Math.random() - .5) * shake, -450 + (Math.random() - .5) * shake); shake *= .88; }
    SC[now].draw(ctx, t, dt); if (sparks.length) { ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; sparks = sparks.filter(function (p) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 900 * dt; p.vx *= .985; ctx.globalAlpha = Math.max(0, Math.min(1, p.l * 2.4)); ctx.strokeStyle = p.c; ctx.lineWidth = p.r; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * .035, p.y - p.vy * .035); ctx.stroke(); return p.l > 0; }); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }
  }
  function boot() {
    cv = $("#scene"); ctx = cv.getContext("2d"); size(); $("#tabs").innerHTML = order.map(function (i) { return '<a href="#' + i + '">' + SC[i].name + "</a>"; }).join(""); var route = function () { var h = location.hash.slice(1); if (h === "battle" && F && F.down) fight(); show(SC[h] ? h : "title"); };
    addEventListener("hashchange", route); addEventListener("resize", function () { size(); frame(performance.now(), true); }); addEventListener("keydown", function (e) { if (e.target.tagName === "INPUT") return; if (e.key === "ArrowRight") go($("#next").hash.slice(1)); if (e.key === "ArrowLeft") go($("#prev").hash.slice(1)); });
    route(); requestAnimationFrame(frame);
  }
  boot(); window.Ring.fight = function () { return F; };
})();
