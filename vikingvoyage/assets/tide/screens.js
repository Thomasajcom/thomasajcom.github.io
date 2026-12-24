/* Black Tide: every screen. Each has draw() for the picture and html() for what you touch. */
(function () {
  "use strict";
  var P = window.Tide, ic = P.icon, W = 1600, H = 900, $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var still = matchMedia("(prefers-reduced-motion:reduce)").matches, SC = {}, order = [], now = "", t0 = performance.now(), scale = 1, shake = 0, blots = [], m = {}, cap = "thorgrim", ctx, cv, last = 0, seq = 0;
  var INK = "#11100d", BONE = "#e9ddbe", TALLOW = "#efb72f", RUST = "#f0633d", CLEAN = "#b9a2ff";
  var pos = function (x, y, w, h) { return "left:" + x + "px;top:" + y + "px;" + (w ? "width:" + w + "px;" : "") + (h ? "height:" + h + "px;" : ""); };
  var add = function (id, name, o) { o.id = id; o.name = name; SC[id] = o; order.push(id); }, go = function (id) { location.hash = id; };
  var cap1 = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  function img(n) { if (m[n]) return Promise.resolve(m[n]); return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { m[n] = i; ok(i); }; i.onerror = function () { no(new Error("missing picture " + n)); }; i.src = "art/" + n + ".webp"; }); }

  /* ── the picture: a still, with a moving sea, drifting ash, and the black ── */
  function water(x, n, y0, t, amp) { var i = m[n], k = i.width / W, s = 5, y; if (still) return x.drawImage(i, 0, 0, W, H); x.drawImage(i, 0, 0, i.width, (y0 + 2) * k, 0, 0, W, y0 + 2); for (y = y0; y < H; y += s) { var d = (y - y0) / (H - y0), dx = Math.round((Math.sin(y * .19 + t * 1.3) + .7 * Math.sin(y * .067 - t * .8)) * amp * (.2 + d)); x.drawImage(i, 0, y * k, i.width, Math.min(i.height - y * k, (s + 1) * k), dx - amp * 2, y + Math.sin(t * .7 + y * .03) * amp * .3 * d, W + amp * 4, s + 1.5); } }
  var FL = []; for (var i = 0; i < 60; i++) FL.push([Math.random() * W, Math.random() * H, .8 + Math.random() * 2.2, Math.random() * 7, .4 + Math.random()]);
  function flakes(x, t, n, c) { if (still) return; x.fillStyle = c || BONE; for (var i = 0; i < n; i++) { var q = FL[i], X = (q[0] + t * 26 * q[4] + Math.sin(t * .7 + q[3]) * 18) % W, Y = (q[1] + t * 13 * q[4]) % H; x.globalAlpha = .55; x.fillRect(X, Y, q[2], q[2] * .8); } x.globalAlpha = 1; }
  function shade(x, x0, y0, x1, y1, a, b) { var g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "rgba(17,16,13," + a + ")"); g.addColorStop(1, "rgba(17,16,13," + (b || 0) + ")"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  /* the black, with a torn top. up: how far it has climbed on your side, 0 to 1 */
  function tide(x, t, y, up) { var s = still ? 0 : 1; x.save(); x.transform(1, .13 * up, 0, 1, 0, -248 * up); x.globalAlpha = .5; x.drawImage(m.tide, -90 + Math.sin(t * .31) * 40 * s, y - 34 + Math.sin(t * .8) * 6 * s, W + 180, 640); x.globalAlpha = 1; x.save(); x.translate(W, 0); x.scale(-1, 1); x.drawImage(m.tide, -60 + Math.sin(t * .4 + 2) * 30 * s, y + Math.sin(t * .9 + 1) * 5 * s, W + 120, 640); x.restore(); x.fillStyle = INK; x.fillRect(-20, y + 560, W + 40, 900); x.restore(); }
  var flick = function (t, s) { return still ? 1 : .93 + .05 * Math.sin(t * 9 + s) + .04 * Math.sin(t * 5.3 + s * 2); };
  var place = function (a, b, x, y) { return '<div class="place" style="' + pos(x || 48, y || 30) + '"><b>' + a + "</b>" + (b ? "<span>" + b + "</span>" : "") + "</div>"; };

  /* ── title ── */
  add("title", "Title", {
    note: "Something enormous died here. People have moved in since. Look for the washing.",
    need: ["title"],
    draw: function (x, t) { water(x, "title", 662, t, 2.4); flakes(x, t, 40); },
    html: function () { return '<div style="' + pos(92, 150, 700) + '"><h1 class="name">Viking<br>Voyage</h1></div><nav class="menu" style="' + pos(92, 520, 460) + '"><button data-go="captains">Set out</button><button data-go="map">Carry on the voyage</button><button data-go="village">Stay at home</button></nav>'; }
  });

  /* ── captains ── */
  add("captains", "Captains", {
    note: "Three captains with three ways to win. One of them has not shown up yet.",
    need: ["shore", "tide", "thorgrim0", "thora0", "eirikur0"],
    draw: function (x, t) {
      water(x, "shore", 590, t, 2); var all = ["thorgrim", "thora", "eirikur"], side = all.filter(function (c) { return c !== cap; });
      side.forEach(function (c, i) { fig(x, c, i ? 830 : 170, 742, 540, .5, t); }); fig(x, cap, 520, 880, 790, 1, t); shade(x, 1090, 0, 850, 0, .97); tide(x, t, 660, 0); flakes(x, t, 30, "#f2b654");
    },
    html: function () {
      var k = P.CAPS[cap], lock = cap === "eirikur";
      return place("Who goes?") + ["thorgrim", "thora", "eirikur"].filter(function (c) { return c !== cap; }).map(function (c, i) { return '<button type="button" class="stand" data-cap="' + c + '" style="' + pos(i ? 736 : 60, 300, 220, 500) + '"><b>' + (c === "eirikur" ? "Not met yet" : P.CAPS[c].n) + "</b></button>"; }).join("") +
        '<div class="sheet" style="' + pos(1070, 70, 480) + '"><h2>' + (lock ? "Not met yet" : k.n) + '</h2><p class="role">' + (lock ? "He turns up after a number of finished expeditions, won or lost. He says he was never lost." : k.role + ". " + k.how) + "</p>" + (lock ? "" : P.stats(k) + '<div class="blk"><h3>' + k.ab + P.cost(k.c) + "</h3><p>" + k.full + "</p></div><div class=\"blk\"><h3>" + k.pas + "</h3><p>" + k.pt + '</p></div><p class="quote">“' + k.q + '”</p><button class="btn" data-go="map">Sail with ' + k.n.split(" ")[0] + "</button>") + "</div>";
    },
    on: function (el) { $$("[data-cap]", el).forEach(function (b) { b.onclick = function () { if (cap !== b.dataset.cap) { cap = b.dataset.cap; if (cap !== "eirikur") F = null; } show("captains"); }; }); }
  });
  var dark = {};
  function sil(n) { if (dark[n]) return dark[n]; var i = m[n], c = document.createElement("canvas"); c.width = i.width; c.height = i.height; var g = c.getContext("2d"); g.drawImage(i, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = INK; g.fillRect(0, 0, c.width, c.height); return dark[n] = c; }
  /* somebody you have not met is black, with two eyes */
  function fig(x, c, cx, by, h, a, t) { var i = m[c + "0"], w = h * i.width / i.height, lock = c === "eirikur", y = by - h + (still ? 0 : Math.sin(t * 1.1 + cx) * 3); if (lock) { x.drawImage(sil(c + "0"), cx - w / 2, y, w, h); var bl = !still && Math.sin(t * .9) > .985; x.fillStyle = BONE; EYES.forEach(function (e) { x.beginPath(); x.ellipse(cx - w / 2 + e[0] * w, y + e[1] * h, .036 * w, bl ? 1 : .027 * w, 0, 0, 7); x.fill(); }); x.fillStyle = INK; EYES.forEach(function (e) { x.beginPath(); x.arc(cx - w / 2 + e[0] * w + .012 * w, y + e[1] * h, .012 * w, 0, 7); x.fill(); }); return; } x.drawImage(i, cx - w / 2, y, w, h); if (a < 1) { x.globalAlpha = .55; x.drawImage(sil(c + "0"), cx - w / 2, y, w, h); x.globalAlpha = 1; } }
  var EYES = [[.535, .39], [.635, .387]];

  /* ── map ── */
  var N = [["home", 210, 640, "Home"], ["fight", 370, 450, "Raiders", 1], ["event", 390, 700, "Something odd"], ["port", 545, 585, "Port"], ["fight", 560, 380, "Archers", 1], ["here", 715, 500, ""], ["rival", 850, 375, "Hard raiders", 2], ["storm", 860, 625, "Storm"], ["port", 985, 280, "Port"], ["event", 1010, 500, "Something odd"], ["raid", 1050, 700, "Small raid", 2], ["fight", 1140, 385, "Raiders", 2], ["myth", 1215, 590, "Something old"], ["bell", 1340, 430, "The monastery", 3]];
  var E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [3, 5], [4, 5], [5, 6], [5, 7], [6, 8], [6, 9], [7, 9], [7, 10], [8, 11], [9, 11], [9, 12], [10, 12], [11, 13], [12, 13]], sailed = [0, 1, 3, 5];
  var JOT = [[330, 268, "Do not shout into it"], [1238, 262, "Asleep (we hope)"], [1430, 790, "Whose is this?"], [660, 822, "Do not shake it"]];
  add("map", "Map", {
    note: "Somebody has been here before you, and has left notes. Yellow rings are where you can go next.",
    need: ["chart"],
    draw: function (x, t) {
      x.drawImage(m.chart, 0, 0, W, H); x.lineCap = "round";
      E.forEach(function (e) {
        var a = N[e[0]], b = N[e[1]], i = sailed.indexOf(e[0]), done = i >= 0 && sailed[i + 1] === e[1], nx = e[0] === 5, cx = (a[1] + b[1]) / 2 + (b[2] - a[2]) * .12, cy = (a[2] + b[2]) / 2 - 26, n = Math.round(Math.hypot(a[1] - b[1], a[2] - b[2]) / 19);
        for (var j = 1; j < n; j++) { var u = j / n, v = 1 - u, X = v * v * a[1] + 2 * u * v * cx + u * u * b[1], Y = v * v * a[2] + 2 * u * v * cy + u * u * b[2], r = done ? 5 : nx ? 6 + (still ? 0 : 2 * Math.sin(j * .9 - t * 5)) : 3.4; x.fillStyle = INK; x.beginPath(); x.arc(X, Y, r + 3, 0, 7); x.fill(); x.fillStyle = done ? RUST : nx ? TALLOW : BONE; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }
      });
      var y = 500 + (still ? 0 : Math.sin(t * 1.6) * 3); x.save(); x.translate(715, y); x.scale(1.5, 1.5); x.lineJoin = "round"; x.strokeStyle = INK; x.lineWidth = 6; x.fillStyle = TALLOW; [["M-26 0Q0 16 26 0L30-14Q28 14 14 18H-14Q-28 14-30-14z", TALLOW], ["M-17-34Q0-40 17-34Q22-18 15-6Q0-11-15-6Q-20-18-17-34z", BONE]].forEach(function (q) { var p = new Path2D(q[0]); x.stroke(p); x.fillStyle = q[1]; x.fill(p); }); x.restore();
    },
    html: function () {
      return place("The voyage out", "The Bell") + JOT.map(function (j) { return '<i class="jot" style="' + pos(j[0], j[1]) + '">' + j[2] + "</i>"; }).join("") + N.map(function (n, i) { if (n[0] === "here") return ""; var next = i === 6 || i === 7, done = sailed.indexOf(i) >= 0; return '<button type="button" class="node ' + (done ? "done" : next ? "next" : "far") + (i === 13 ? " goal" : "") + '" style="' + pos(n[1], n[2]) + '" ' + (next ? 'data-go="' + (i === 6 ? "battle" : "encounter") + '"' : 'tabindex="-1"') + '><span class="dot">' + ic(n[0], i === 13 ? 42 : next ? 38 : 25) + "</span><b>" + n[3] + (n[4] ? '<span class="risk" aria-label="Danger ' + n[4] + ' of 3">' + [1, 2, 3].map(function (d) { return "<i" + (d <= n[4] ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" : "") + "</b></button>"; }).join("") +
        '<div class="foot"><span class="kv">' + ic("hull", 30) + P.bar(31, 40, 0, 230) + "31 of 40</span><span class=\"kv\">" + ic("silver", 27) + "45 silver</span><span class=\"kv\">" + ic("timber", 27) + '4 timber</span><span class="kv">' + ic("cargo", 27) + 'Hold 4 of 6</span><span class="kv">' + ic("cards", 27) + "18 cards</span></div>";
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
  function asks() { return F.sel === "kit" ? "Pick an area to strike." : F.sel === "second" ? "There is thread left. Pick a second area." : ""; }
  function wait() { if (F.then) say("Pick the second area first. She is waiting."); return !!F.then; }
  /* the lines that hold them. One for every time the roll landed, until they have had their turn */
  function lines(x, X, Y, bob, t) {
    if (!F.held || F.down || F.at !== "close" || F.r > .3) return; var q = spot("hull"); x.save(); x.lineCap = "round";
    for (var i = Math.min(F.held, 4) - 1; i >= 0; i--) {
      var ax = X - i * 10, ay = Y + i * 15, bx = q[0] - 40 - i * 36, by = q[1] - 2 + i * 7 + bob, n = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / n, uy = (by - ay) / n, sag = 12 + (still ? 0 : Math.sin(t * 24 + i * 2) * 1.6);
      [[10, INK], [5, BONE]].forEach(function (w) { x.lineWidth = w[0]; x.strokeStyle = w[1]; x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sag, bx - ux * 74, by - uy * 74); x.stroke(); });
      [[17, INK], [9, "#8f8a7a"]].forEach(function (w) { x.lineWidth = w[0]; x.strokeStyle = w[1]; x.beginPath(); x.moveTo(bx - ux * 78, by - uy * 78); x.lineTo(bx, by); x.stroke(); });
    }
    x.restore();
  }
  function mine() { var k = picked(); return !!k && !!(k.guard || k.mend) && !F.down; }
  /* why a card cannot be played now */
  function dead(k) { if (!k) return ""; if (k.crew && F.me[k.crew[3]] <= 0) return "hurt"; if (k.move && F.at !== k.move && F.me.sail <= 0) return "sail"; if (k.only && k.only !== F.at) return "range"; if (k.mend && (F.timber < 1 || F.me.cargo <= 0)) return "timber"; return ""; }
  var BARK = ["“Is this the right ship?”", "“The cow is not ours. She came with the boat.”", "“Has anybody seen my other boot?”", "“He is allowed to sleep. It is his birthday.”", "“Throw the anchor.” “Which end?”", "“We should have stayed in farming.”"];
  var won = "sunk";
  function fight() { if (cap === "eirikur") cap = "thorgrim"; F = { at: "close", r: 0, e: { hull: 34, sail: 28, weapons: 16, crew: 28, cargo: 12 }, x: { hull: 34, sail: 28, weapons: 16, crew: 28, cargo: 12 }, me: { hull: 31, sail: 14, weapons: 10, crew: 10, cargo: 8 }, mx: { hull: 40, sail: 14, weapons: 10, crew: 10, cargo: 8 }, timber: 4, up: null, en: 3, block: 0, turn: 0, used: 0, sel: null, items: ["pitch", "draught"], sink: 0, msg: "" }; deal(); }
  function deal() { F.hand = ({ thorgrim: [["ram", "hew", "brace", "caulk", "junk"], ["stones", "shieldwall", "rouse", "volley", "brace"]], thora: [["rigging", "arrows", "volley", "brace", "junk"], ["arrows", "water", "rigging", "caulk", "terms"]] }[cap])[F.turn % 2].slice(); if (scout && F.turn % 2 === 0) F.hand[1] = "scout"; aimNext(); }
  var worn = function (v, x) { return v <= 0 ? 2 : v / x < .55 ? 1 : 0; }, made = {};
  /* each ship is five pieces. Wear shows in the picture, but an area only stops working at the end */
  function built(who, v, x) { var key = who, l = {}; AR.forEach(function (a) { l[a] = a === "hull" ? (v.hull / x.hull < .34 ? 2 : v.hull / x.hull < .68 ? 1 : 0) : worn(v[a], x[a]); key += l[a]; }); if (made[key]) return made[key]; var L = who === "foe" ? ["sail", "cargo", "weapons", "crew", "hull", "oars"] : ["sail", "cargo", "crew", "weapons", "hull"], a = m[who + "_hull0"], c = document.createElement("canvas"); c.width = a.width; c.height = a.height; var g = c.getContext("2d"); L.forEach(function (p) { var i = m[who + "_" + p + (p === "oars" ? l.hull : l[p])]; if (i) g.drawImage(i, 0, 0); }); var s = document.createElement("canvas"); s.width = a.width; s.height = a.height; g = s.getContext("2d"); g.drawImage(c, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = INK; g.fillRect(0, 0, s.width, s.height); return made[key] = { c: c, s: s }; }
  var FW = 1000, FL_ = 640, MK = { sail: [392, 168], weapons: [236, 372], crew: [566, 560], cargo: [846, 436], hull: [330, 610] };
  function box() { var r = F.r; return { cx: 1200 - 60 * r, by: 594 - 40 * r + F.sink * 330, k: .75 - .4 * r }; }
  function spot(a) { var b = box(), q = MK[a], i = AR.indexOf(a), x = b.cx + (q[0] - 560) * b.k, y = b.by + (q[1] - FL_) * b.k, fx = b.cx + (i - 2) * 80, fy = b.by + 14; return [x + (fx - x) * F.r, y + (fy - y) * F.r]; }
  var PIECES = []; ["foe", "own"].forEach(function (w) { ["sail", "weapons", "crew", "cargo", "hull"].forEach(function (a) { [0, 1, 2].forEach(function (s) { if (s === 2 && (a === "crew" || a === "cargo")) return; PIECES.push(w + "_" + a + s); }); }); }); ["0", "1", "2"].forEach(function (s) { PIECES.push("foe_oars" + s); });
  add("battle", "Battle", {
    note: "Pick a card, then a part of their ship. You see how hard they will hit, but not where. The black climbs as your Hull fails.",
    need: ["deep", "tide", "thorgrim0", "thorgrim1", "thorgrim2", "thora0", "thora1", "thora2"].concat(PIECES),
    draw: function (x, t, dt) {
      if (!F) fight(); F.r += ((F.at === "far" ? 1 : 0) - F.r) * (still ? 1 : Math.min(1, dt * 4)); if (F.how === "sunk") F.sink = Math.min(1, F.sink + dt * .3); if (F.how === "lost") F.low = Math.min(1, (F.low || 0) + dt * .34);
      var want = 1 - F.me.hull / F.mx.hull; F.up = F.up === null || still ? want : F.up + (want - F.up) * Math.min(1, dt * 2.4); water(x, "deep", 536, t, 2.4);
      /* theirs */
      var b = box(), bob = still ? 0 : Math.sin(t * 1.1) * 5 * (1 - F.r * .5), p = built("foe", F.e, F.x), k = b.k, line = 594 - 40 * F.r, u = p.c.width / FW; F.jolt = (F.jolt || 0) * .86;
      x.save(); x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); for (var q = W; q >= 0; q -= 20) x.lineTo(q, line + 4 * k + Math.sin(q * .06 + t * 2) * 3 * k); x.clip(); x.translate(b.cx + F.jolt, b.by + bob); x.rotate((still ? 0 : Math.sin(t * .8) * .012) + F.sink * .42); x.drawImage(p.c, -560 * k, -FL_ * k, FW * k, 800 * k); x.restore();
      if (F.sink < .9) { x.save(); x.globalAlpha = .62 * (1 - F.sink); for (var j = 0; j < 26; j++) { var sy = (FL_ - 14 - j * 13) * u; x.drawImage(p.s, 0, sy, p.s.width, 13 * u, b.cx - 560 * k + (still ? 0 : Math.sin(j * .9 + t * 2.1) * (3 + j * .8) * k), line + 2 + j * 7 * k, FW * k, 7.6 * k); } x.restore(); }
      x.strokeStyle = BONE; x.lineCap = "round"; x.lineWidth = 6 * k; for (j = 0; j < 15; j++) { var X = b.cx + (-470 + j * 66 + (still ? 0 : Math.sin(t * 1.4 + j * 2) * 14)) * k, lw = (16 + (j * 7) % 22) * k; x.beginPath(); x.moveTo(X, line + 4 * k + Math.sin(j * 3 + t * 2) * 3 * k); x.quadraticCurveTo(X + lw / 2, line - 7 * k + Math.sin(j * 3 + t * 2) * 3 * k, X + lw, line + 6 * k); x.stroke(); }
      /* yours */
      lines(x, 560, 500, bob, t); var o = built("own", F.me, F.mx), dy = (still ? 0 : Math.sin(t * .9) * 4) + (F.low || 0) * 340, s = .8, mood = want > .7 ? 2 : want > .32 ? 1 : 0, c = m[cap + mood]; F.lunge = (F.lunge || 0) * .88; x.save(); x.translate(F.lunge * 2.4, dy); x.rotate(still ? 0 : Math.sin(t * .9 + .6) * .006); x.drawImage(o.c, -70, 82, 1060 * s, 740 * s); x.translate(F.lunge * 2, 0); x.drawImage(c, -26, 84 + (still ? 0 : Math.sin(t * 1.3) * 2), 480, 480 * c.height / c.width); x.restore();
      shade(x, 0, 0, 0, 150, .9); flakes(x, t, 26); tide(x, t, 548 - (F.low || 0) * 640, Math.min(1, F.up * 1.05)); if (F.low) { x.fillStyle = INK; x.globalAlpha = F.low * F.low; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
      AR.forEach(function (a) { var e = $('[data-foe="' + a + '"]'); if (e) { var q = spot(a); e.style.visibility = F.down ? "hidden" : ""; e.style.transform = "translate(" + (q[0] - 37) + "px," + (q[1] - 34 + bob) + "px)"; } });
    },
    html: function () {
      if (!F) fight(); var it = INTENT[F.turn % 3], sel = F.sel !== null, aim = sel && picked().hit, calm = F.e.weapons <= 0, eyes = sees(), seen = eyes && !calm && !F.down ? F.aim : "", own = mine(), left = Math.max(0, it - (eyes ? soak(F.aim) : F.block)), s = F.at === "far" ? 1 : 0, weak = F.me.weapons <= 0, ask = F.e.crew <= 0 || F.e.hull < F.x.hull * .25;
      var h = '<div class="vit' + (seen === "hull" ? " aimed" : "") + '" style="' + pos(28, 18, 330) + '"><b>Hull ' + F.me.hull + " of " + F.mx.hull + "</b>" + P.bar(F.me.hull, F.mx.hull, 0, 300) + '<span class="kv">' + ic("timber", 24) + (F.me.cargo > 0 ? F.timber + " timber" : "No timber") + (F.block ? '<span class="green">' + ic("con", 24) + F.block + " blocked</span>" : "") + "</span></div>" +
        '<div class="boss" style="' + pos(786, 16, 400) + '"><b>The Skerry Reavers</b>' + P.bar(F.e.hull, F.x.hull, 1) + "<span>Hull " + F.e.hull + " of " + F.x.hull + (ask && !F.down ? ". They would give up if asked" : "") + "</span></div>" +
        '<div class="turns" style="' + pos(1236, 16) + '" aria-label="Turn order">' + [1, 0, 1, 0, 0, 1].map(function (q, i) { return '<span class="' + (q ? "us" : "them") + (i ? "" : " now") + '"><i></i>' + (q ? "You" : "Them") + "</span>"; }).join("") + '</div><div class="tools" style="' + pos(1150, 86, 426) + '"><button class="btn sm" data-range>' + (F.at === "close" ? "See it at Far" : "See it at Close") + '</button><button class="btn sm" data-scout>' + (scout ? "See it without a scout" : "See it with a scout") + "</button></div>";
      if (!F.down) h += '<div class="intent' + (calm || !left ? " safe" : "") + '" style="' + pos(s ? 1000 : 786, s ? 226 : 106) + '">' + (calm ? "<span>No weapons left.<br>They leave " + (F.idle ? "next turn" : "in 2 turns") + ".</span>" : (left ? "<b>" + left + "</b><span>" + "is what they hit for next." : "<b class=\"ok\">0</b><span>gets through next time.") + "<br>" + (eyes ? "They aim at your <strong>" + P.AREA[F.aim] + "</strong>." : scout ? "Kári is hurt and cannot look." : "You cannot see where.") + (it > left ? " " + (left ? it - left : "All " + it) + " blocked." : "") + "</span>") + '</div><p class="bark" style="' + pos(s ? 1000 : 786, s ? 300 : 178, s ? 420 : 262) + '">' + BARK[F.turn % BARK.length] + "</p>";
      AR.forEach(function (a) { h += P.mark(a, F.e[a], F.e[a] <= 0, { tag: "button", foe: 1, cls: aim && can(a) ? "aim" : "", x: 'data-foe="' + a + '" aria-label="Their ' + P.AREA[a] + ", " + (F.e[a] > 0 ? F.e[a] : "out") + '"' }); });
      ["sail", "weapons", "crew", "cargo"].concat(own ? "hull" : []).forEach(function (a, i) { h += '<span style="' + pos(382 + i * 78, 14) + '">' + P.mark(a, F.me[a], F.me[a] <= 0, own ? { tag: "button", cls: "aim", x: 'data-own="' + a + '" aria-label="Your ' + P.AREA[a] + '"' } : { cls: seen === a ? "aimed" : "" }) + (F.guard && F.guard.a === a ? '<i class="ward">' + ic("con", 18) + F.guard.n + "</i>" : "") + "</span>"; });
      if (F.guard && F.guard.a === "hull" && !own) h += '<i class="ward" style="' + pos(236, 16) + 'right:auto">' + ic("con", 18) + F.guard.n + "</i>";
      h += '<div style="' + pos(18, 652) + (F.sel === "kit" ? "transform:translateY(-14px)" : "") + '">' + P.ability(cap, { spent: F.used, out: F.me.crew <= 0, x: "data-capcard" }) + '</div><div class="items" style="' + pos(290, 640) + '">' + F.items.map(function (i) { return P.item(i, 'data-item="' + i + '"'); }).join("") + "</div>";
      h += '<div class="hand">' + F.hand.map(function (id, i) { if (!id) return ""; var C = P.C[id]; return '<span class="slot' + (F.sel === i ? " up" : "") + (!C || (C.c <= F.en && !dead(C)) ? " can" : "") + '">' + P.card(id, { cap: cap, at: F.at, weak: weak, tag: "button", dead: dead(C), x: 'data-i="' + i + '"' }) + "</span>"; }).join("") + "</div>";
      h += '<div class="right"><div class="fl" aria-label="' + F.en + ' energy left">' + [0, 1, 2].map(function (i) { return '<span class="' + (i < F.en ? "on" : "") + '">' + ic("flame", 50) + "</span>"; }).join("") + '</div><p>12 to draw, 7 used</p><button class="btn go" data-end>End turn</button></div>';
      return h + (F.down ? '<div class="fell"><b>' + { sunk: "Glug", left: "They remembered something", yield: "They have seen the drawing", lost: "That is a lot of water" }[F.how] + "</b><span>" + { sunk: "The cow is fine.", left: "They leave, and say it was their idea.", yield: "They give up. It was a good drawing.", lost: "Your ship is lost. You can swim, more or less." }[F.how] + "</span></div>" : "") + (asks() || F.msg ? '<div class="msg' + (asks() ? " stay" : "") + '">' + (asks() || F.msg) + "</div>" : "") + '<div id="roll"></div>';
    },
    on: function (el) {
      $("[data-range]", el).onclick = function () { F.at = F.at === "close" ? "far" : "close"; F.sel = F.then ? "second" : null; show("battle"); }; $("[data-end]", el).onclick = endTurn;
      $("[data-scout]", el).onclick = function () { if (F.busy || F.down || wait()) return; scouting(scout ? 0 : 1); show("battle"); }; $$("[data-own]", el).forEach(function (b) { b.onclick = function () { if (!F.busy && mine()) play(F.sel, b.dataset.own); }; });
      $$("[data-i]", el).forEach(function (b) { var i = +b.dataset.i, id = F.hand[i], tm; b.onclick = function () { clearTimeout(tm); peek(); var k = P.C[id], d = dead(k); if (F.busy || F.down || wait()) return; if (!k) { if (F.en < 1) return say(DRY); F.en--; F.hand[i] = null; F.msg = "They wave as they go. That card is gone for good."; return show("battle"); } if (d) return say({ hurt: (k.crew || ["They"])[0] + " is hurt. Repair the " + P.AREA[(k.crew || ["", "", "", "sail"])[3]] + " first.", sail: "Your Sail is out, so you cannot change range.", range: "Only works at " + cap1(k.only || "") + ".", timber: "No timber left to repair with." }[d]); if (k.c > F.en) return say(DRY); if (!k.hit && !k.guard && !k.mend) return play(i, null); F.sel = F.sel === i ? null : i; show("battle"); }; b.onmouseenter = function () { if (F.sel !== null) return; tm = setTimeout(function () { peek(id, b); }, 550); }; b.onmouseleave = function () { clearTimeout(tm); peek(); }; });
      var cb = $("[data-capcard]", el), ct; cb.onmouseenter = function () { if (F.hush) return; ct = setTimeout(function () { peek("captain", cb); }, 550); }; cb.onmouseleave = function () { F.hush = 0; clearTimeout(ct); peek(); };
      cb.onclick = function () { F.hush = 1; clearTimeout(ct); peek(); if (F.busy || F.down || wait()) return; if (F.me.crew <= 0) return say("Your Crew is out. Repair it, and the ability is back."); if (F.used) return say("Once a turn. " + P.CAPS[cap].n.split(" ")[0] + " needs a minute."); if (F.en < 2) return say(DRY); if (cap === "thora") { F.sel = F.sel === "kit" ? null : "kit"; return show("battle"); } play("kit", "hull"); };
      $$("[data-item]", el).forEach(function (b) { b.onclick = function () { if (F.busy || F.down || wait()) return; if (F.en < 1) return say(DRY); F.en--; F.items = F.items.filter(function (i) { return i !== b.dataset.item; }); if (b.dataset.item === "pitch") { hit("hull", 6); F.msg = F.down ? "" : "Burning Pitch. 6 to their Hull."; } else { F.me.crew = Math.min(F.mx.crew, F.me.crew + 6); F.msg = "Horn of Mead. 6 back to your Crew."; } show("battle"); }; });
      $$("[data-foe]", el).forEach(function (b) { b.onclick = function () { if (F.busy || F.down) return; if (F.then) return can(b.dataset.foe) ? F.then(b.dataset.foe) : say("That one is done. Pick a different area."); if (F.sel === null) return say("Pick a card first."); if (mine()) return say("That card is for your own ship."); if (can(b.dataset.foe)) play(F.sel, b.dataset.foe); else say("That card always hits the " + P.AREA[picked().hit[0]] + "."); }; });
    }
  });
  var DRY = "No energy left this turn. Everybody is sitting down.";
  function can(a) { var k = picked(); return k && !(F.sel === "second" && a === F.first) && k.hit && (k.hit[0] === a || k.hit[0] === "any"); }
  function over(how) { if (F.down) return; F.down = 1; F.how = how; F.sel = null; F.msg = ""; if (how !== "lost") won = how; if (how === "left") F.at = "far"; setTimeout(function () { if (now === "battle" && F && F.down) go(how === "lost" ? "home" : "reward"); }, 3800); }
  function hit(a, n) { F.e[a] = Math.max(0, F.e[a] - n); F.jolt = 26; F.lunge = 9; shake = 9; var q = spot(a); splat(q[0], q[1], 26); bonk(q[0], q[1], n); if (F.e.hull <= 0) over("sunk"); }
  /* a hit is a splash of ink */
  function splat(x, y, n, c) { if (still) return; for (var i = 0; i < n; i++) { var a = Math.random() * 6.3, v = 120 + Math.random() * 620; blots.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 160, l: .45 + Math.random() * .7, r: 3 + Math.random() * 11, c: i % 3 ? INK : c || TALLOW }); } }
  function bonk(x, y, n) { var d = document.createElement("div"); d.className = "bonk"; d.style.cssText = pos(x - 80, y - 96, 160); d.textContent = n; $("#stage").append(d); setTimeout(function () { d.remove(); }, 1100); }
  function play(i, a) { var id = i === "kit" ? i : F.hand[i]; F.busy = 1; F.en -= picks(id).c; F.sel = null; if (id === "kit") F.used = 1; else F.hand[i] = null; toss(id, a, 0); }
  /* the sure part, then the die. A 20 makes the whole card happen again, for as long as the luck lasts: no energy, no timber, its own roll each time */
  function times(n) { return ["", "once", "twice", "three times", "four times", "five times", "six times"][n] || n + " times"; }
  function toss(id, a, again) {
    var k = picks(id), c = P.CAPS[cap], n = P.odds(c.st[k.s] + (k.best && k.best === F.at ? 2 : 0)), roll = 1 + Math.floor(Math.random() * 20), good = roll > 20 - n, more = roll === 20; F.msg = ""; if (k.move) F.at = k.move; var drawn = show("battle");
    var end = function () { var extra = good ? +((k.bonus.match(/\+<b>(\d)|<b>\+(\d)/) || [])[2] || 0) : 0, back = ""; if (id === "terms" && good && (F.e.crew - 2 <= 0 || F.e.hull < F.x.hull * .25)) { hit("crew", 2); over("yield"); } else if (a && k.hit) hit(a, P.worth(k, F.at, F.me.weapons <= 0) + extra); if (k.guard) F.guard = { a: a, n: (again && F.guard ? F.guard.n : 0) + k.guard + (good ? 2 : 0) }; if (k.block) F.block += k.block + (good ? 2 : 0); if (k.mend) { var was = F.me[a], g = Math.max(1, k.mend + (good ? 3 : 0) - (F.me.crew <= 0 ? 2 : 0)); if (!again) F.timber--; F.me[a] = Math.min(F.mx[a], was + g); back = was <= 0 ? " Your " + P.AREA[a] + " works again." : again ? F.back : ""; F.back = back; } if (id === "rouse" && good) F.en++; 
      var rest = function () { if (more && !F.down) { shake = 14 + 5 * Math.min(again, 3); splat(800, 380, 46 + 24 * Math.min(again, 3), "#efb72f"); F.msg = k.t + (again ? " happens again. People have started counting." : " happens again. Nobody asks why."); show("battle"); return still ? toss(id, a, again + 1) : setTimeout(function () { if (F && now === "battle") toss(id, a, again + 1); else if (F) F.busy = 0; }, 900); }
      F.busy = 0; F.msg = F.down ? "" : k.t + (again ? ", " + times(again + 1) : "") + ". Rolled " + roll + (good ? ": " + (k.won || "the bonus lands") + "." : ": no bonus.") + back; show("battle"); };
      if (id === "kit" && good && !F.down && cap === "thorgrim") F.held = (F.held || 0) + 1;
      if (id === "kit" && good && !F.down && cap === "thora") { F.sel = "second"; F.first = a; F.busy = 0; F.msg = ""; F.then = function (b) { F.then = null; F.sel = null; F.busy = 1; hit(b, k.two); rest(); }; return show("battle"); }
      rest(); };
    if (still) return end();
    /* wait for the screen to be drawn, or the die is wiped away with the old one */
    drawn.then(function () { var r = $("#roll"); if (!r) return end(); r.innerHTML = '<div class="die' + (good ? " yes" : "") + (more ? " twenty" : "") + '"><svg viewBox="-64 -70 128 140" aria-hidden="true"><path d="M0-62L54-31V31L0 62-54 31V-31z"/><path class="f" d="M0-40L35 22H-35zM0-62V-40M54-31L35 22M54 31L35 22M0 62L35 22M0 62L-35 22M-54 31L-35 22M-54-31L-35 22M54-31L0-40-54-31"/></svg><b>' + roll + "</b></div><span>" + (more ? (id === "kit" ? k.t : "The whole card") + " happens " + times(again + 2) : good ? k.bonus.replace(/\.$/, "") : "No bonus") + "</span>"; setTimeout(function () { if (F && now === "battle") end(); else if (F) F.busy = 0; }, more ? 1700 : 1050); });
  }
  var WHO = { sail: "Kári and Hjalmar are hurt.", weapons: "Sigrún is hurt.", cargo: "Birni is hurt.", crew: "Nobody is listening to the captain." };
  function endTurn() { if (F.busy || F.down || wait()) return; if (F.e.weapons <= 0 && (F.idle = (F.idle || 0) + 1) >= 2) { over("left"); return show("battle"); } var a = F.aim, d = F.e.weapons <= 0 ? 0 : Math.max(0, INTENT[F.turn % 3] - soak(a)), was = F.me[a]; F.me[a] = Math.max(0, was - d); F.msg = d ? d + " to your " + P.AREA[a] + "." + (was > 0 && F.me[a] <= 0 && WHO[a] ? " It is out. " + (a === "sail" && !scout ? "Hjalmar is hurt." : WHO[a]) : "") : F.e.weapons <= 0 ? "They have nothing left to throw." : "They hit your " + P.AREA[a] + ", and it held."; if (d) { shake = 16; var o = { hull: [560, 560], sail: [330, 170], crew: [440, 440], weapons: [560, 420], cargo: [230, 500] }[a]; splat(o[0], o[1], 30, RUST); bonk(o[0], o[1], d); } if (F.held) { F.held = 0; F.msg += " They tried to leave. The line said no."; } F.turn++; F.en = 3; F.block = 0; F.guard = null; F.used = 0; F.sel = null; deal(); if (F.me.hull <= 0) over("lost"); show("battle"); }

  /* ── reward ── */
  add("reward", "Reward", {
    note: "You take what floats. He is not happy about it.",
    need: ["wreck", "deep", "tide"].concat(PIECES),
    draw: function (x, t) { water(x, won === "sunk" ? "wreck" : "deep", won === "sunk" ? 560 : 536, t, 2); if (won !== "sunk") { var p = built("foe", { hull: 30, sail: 12, weapons: won === "left" ? 0 : 16, crew: won === "yield" ? 0 : 20, cargo: 0 }, { hull: 34, sail: 28, weapons: 16, crew: 28, cargo: 12 }), k = won === "left" ? .44 : .7, y = won === "left" ? 566 : 640; x.save(); x.beginPath(); x.rect(0, 0, W, y); x.clip(); x.drawImage(p.c, won === "left" ? 180 : 60, y - 640 * k + (still ? 0 : Math.sin(t) * 3), 1000 * k, 800 * k); x.restore(); shade(x, 900, 0, 700, 0, .97); tide(x, t, 720, 0); } flakes(x, t, 36, "#f2b654"); },
    html: function () { var c = cap === "thora" ? ["arrows", "volley", "water"] : ["stones", "rouse", "shieldwall"]; return place({ sunk: "She is gone", left: "They rowed away", yield: "They gave up" }[won], "The Skerry Reavers") + '<div class="sheet" style="' + pos(872, 96, 690) + '"><h2>' + { sunk: "What floated up", left: "What they forgot", yield: "What they handed over" }[won] + '</h2><div class="loot"><span>' + ic("silver", 36) + "<b>12</b> silver</span><span>" + ic("timber", 36) + "<b>3</b> timber</span><span>" + ic("cargo", 36) + '<b>1</b> cargo, a cow</span></div><h3 style="margin-top:34px">Keep one card</h3><div class="pick">' + c.map(function (n) { return P.card(n, { cap: cap, tag: "button", x: 'data-go="map"' }); }).join("") + '</div><button class="btn sm" data-go="map" style="margin-top:34px">Leave them all</button></div>'; },
    on: function () { if (F && F.down) F = null; }
  });

  /* ── encounter ── */
  add("encounter", "Encounter", {
    note: "The old things in the sea are not monsters to beat. This one is just very tired.",
    need: ["giant"],
    draw: function (x, t) { water(x, "giant", 742, t, 2.2); flakes(x, t, 24, "#ecdc93"); },
    html: function () { return '<div class="sheet" style="' + pos(1040, 104, 510) + '"><h2>Somebody Sitting in the Fjord</h2><p class="lead">He sat down to think about something. That was before there were ships.</p><p class="lead">He has nearly got it.</p><div class="choices">' + [["cha", "Tell him what year it is", "He may not take it well"], ["cargo", "Leave him something to eat", "Uses 1 cargo"], ["luk", "Take the ring off his finger", "This can become a fight", 1]].map(function (c, i) { return '<button type="button" class="choice" data-say="' + ["He closes his eyes. The tide goes out a long way, and comes back slowly.", "He eats it, and the crate, and the rope. He moves one knee, and there is a way through.", "The ring is stuck. He watches you try."][i] + '">' + ic(c[0], 34) + "<span><b>" + c[1] + '</b><small class="' + (c[3] ? "warn" : "") + '">' + c[2] + "</small></span></button>"; }).join("") + "</div></div>"; }
  });

  /* ── the prize ── */
  var heavy = 0;
  add("prize", "The prize", {
    note: "Move the slider. The bell is the only clean thing in the world, and nobody trusts it.",
    need: ["bell0", "bell1"],
    draw: function (x, t) { var k = heavy / 100, y = k * 14 + (still ? 0 : Math.sin(t * (1.1 - k * .5)) * 3); x.fillStyle = INK; x.fillRect(0, 0, W, H); x.drawImage(m.bell0, 0, y, W, H); if (k > .02) { x.globalAlpha = Math.min(1, k * 1.2) * (still ? 1 : .92 + .08 * Math.sin(t * 5)); x.drawImage(m.bell1, 0, y, W, H); x.globalAlpha = 1; } if (k > .3) flakes(x, t, Math.round(k * 50), CLEAN); },
    html: function () { return '<div class="sheet" style="' + pos(1040, 92, 510) + '"><h2>The Bell</h2><p class="role">Taken from the monastery up the river. The monks waved.</p><div class="blk"><h3>Always</h3><p>The enemy’s first action in a fight never happens.</p></div><div class="blk"><h3>When you ring it</h3><p>The enemy’s next action is cancelled. Once per fight.</p></div><div class="blk"><h3>Its drawback</h3><p id="draw" class="clean"></p></div><button class="btn" data-go="feast" style="margin-top:30px">Carry it home</button></div><label class="slide" style="' + pos(80, 752, 790) + '"><span>The way home, from the raid to your own fjord</span><input type="range" min="0" max="100" value="' + heavy + '" id="heavy"></label>'; },
    on: function (el) { var set = function () { heavy = +$("#heavy", el).value; $("#draw", el).textContent = heavy < 10 ? "Nothing yet. It is only a bell." : heavy < 60 ? "It is heavy. The ship rides lower than it did this morning." : "It is heavy. Enemies act more often."; if (still) frame(performance.now(), true); }; $("#heavy", el).oninput = set; set(); }
  });

  /* ── feast ── */
  var loud = 1, TOLD = ["“There was a fish.”", "“There was a fish, and it had teeth.”", "“It had five heads, and I was unarmed, and it was dark.”"];
  add("feast", "The feast", {
    note: "The louder the tale, the bigger the shadow behind it. One of them has heard it before.",
    need: ["hall", "table", "shadow0", "shadow1", "shadow2", "thorgrim0", "thora0"],
    draw: function (x, t) { var c = m[(cap === "thora" ? "thora" : "thorgrim") + "0"], s = [1.3, 1.06, 1.08][loud], f = flick(t, 3), i = m["shadow" + loud], sw = still ? 0 : Math.sin(t * 7) * 3 + Math.sin(t * 3.1) * 5; x.drawImage(m.hall, 0, -40, W, H); x.globalAlpha = .93; x.drawImage(i, 800 - 800 * s * f + sw + 26, 700 - 640 * s * f - 40, W * s * f, H * s * f); x.globalAlpha = 1; var h = 430; x.drawImage(c, 830 - h * .41, 700 - h + (still ? 0 : Math.abs(Math.sin(t * (2 + loud * 1.6))) * -5 * (1 + loud)), h * c.width / c.height, h); x.drawImage(m.table, 0, -60, W, H); shade(x, 0, 830, 0, 700, 1.5); x.fillStyle = INK; x.fillRect(0, 830, W, 80); shade(x, 0, 0, 0, 200, .85); flakes(x, t, 14 + loud * 18, "#f2b654"); },
    html: function () { return place("The feast") + '<p class="told">' + TOLD[loud] + '</p><div class="loud">' + [["Quietly", "Few people hear of it, and only a weak foe."], ["Proudly", "More people come. So does a stronger foe."], ["Loudly", "Everybody hears. Needs a prize stored at home."]].map(function (b, i) { return '<button type="button" data-loud="' + i + '" aria-pressed="' + (loud === i) + '"><b>' + b[0] + "</b><span>" + b[1] + "</span></button>"; }).join("") + '</div><button class="btn" data-go="village" style="' + pos(1322, 800) + '">Sit back down</button>'; },
    on: function (el) { $$("[data-loud]", el).forEach(function (b) { b.onclick = function () { loud = +b.dataset.loud; show("feast"); }; }); }
  });

  /* ── village ── */
  var town = [["hall", 420, 640, 1.05], ["tower", 720, 566, .95], ["prize", 905, 668, .8], ["smithy", 640, 748, .95], ["healer", 860, 830, .92], ["lumber", 210, 800, .9]], tool = "palisade", BN = ["hall", "tower", "prize", "smithy", "healer", "lumber", "palisade", "light"];
  var NAME = { hall: ["Mead hall", ""], tower: ["Watchtower", "Sven, supposedly"], prize: ["Prize hall", "The Bell"], smithy: ["Smithy", "Hallbjörn"], healer: ["Healer", "Ása. Also teeth"], lumber: ["Lumber yard", "Gudrun"] }, TOP = { hall: 172, tower: 292, prize: 292, smithy: 236, healer: 138, lumber: 124, palisade: 130, light: 296 };
  add("village", "The village", {
    note: "Everybody lives between the ribs of something. Pick a building, then click anywhere on the grass.",
    need: ["fjord"].concat(BN.map(function (n) { return "b_" + n; })),
    draw: function (x, t) { x.drawImage(m.fjord, 0, 0, W, H); town.slice().sort(function (a, b) { return a[2] - b[2]; }).forEach(function (b) { var w = 400 * .82 * b[3], k = w / 400; x.fillStyle = INK; x.globalAlpha = .75; x.beginPath(); x.ellipse(b[1] - 8 * k, b[2] + 1, ({ tower: 62, light: 80 }[b[0]] || 150) * k, 17 * k, 0, 0, 7); x.fill(); x.globalAlpha = 1; x.drawImage(m["b_" + b[0]], b[1] - w / 2, b[2] - 330 * k, w, 380 * k); }); shade(x, 0, 0, 0, 130, .8); flakes(x, t, 24); },
    html: function () {
      return '<div class="ground" data-ground></div>' + place("Home", "After the feast") + town.map(function (b) { return NAME[b[0]] ? '<span class="own" style="' + pos(b[1], b[2] - TOP[b[0]] * b[3] * .82 - 8) + '"><b>' + NAME[b[0]][0] + "</b>" + (NAME[b[0]][1] ? "<i>" + NAME[b[0]][1] + "</i>" : "") + "</span>" : ""; }).join("") +
        '<div class="sheet" style="' + pos(1262, 82, 306) + '"><h2>Build</h2><p class="role">11 timber left. The ship needs it too.</p>' + [["palisade", "Palisade", 3, "Guards whoever lives beside it."], ["light", "Lighthouse", 5, "Shows where a wanted thing is."]].map(function (b) { return '<button type="button" class="choice" data-tool="' + b[0] + '" aria-pressed="' + (tool === b[0]) + '"><span><b>' + b[1] + '</b><small>' + b[3] + '</small></span><strong>' + ic("timber", 24) + b[2] + "</strong></button>"; }).join("") + '<div class="blk" style="margin-top:28px"><h3>Ása wants</h3><p>Seal fat, for the salve. Without it she gives less, and tells people why.</p></div></div><button class="btn" data-go="captains" style="' + pos(1262, 800) + '">Set out</button>';
    },
    on: function (el) { $$("[data-tool]", el).forEach(function (b) { b.onclick = function () { tool = b.dataset.tool; show("village"); }; }); $("[data-ground]", el).onclick = function (e) { var r = $("#stage").getBoundingClientRect(), x = (e.clientX - r.left) / scale, y = (e.clientY - r.top) / scale; if (y < 510 || x > 1050 || x < 70 || y > 880) return say(y < 510 ? "That is not grass. That is a rib." : "The ground is no good there."); town.push([tool, x, y, tool === "light" ? .9 : .85]); if (town.length > 11) town.splice(6, 1); splat(x, y - 20, 18); show("village"); }; }
  });

  /* ── washed home ── */
  add("home", "Washed home", {
    note: "Nobody dies in this game. The ship is lost, and the captain comes home head first.",
    need: ["home"],
    draw: function (x, t) { x.drawImage(m.home, 0, 0, W, H); flakes(x, t, 24); },
    html: function () { var li = function (q) { return "<li>" + ic(q[0], 25) + q[1] + "</li>"; }; return '<div class="sheet" style="' + pos(1010, 92, 560) + '"><h2 class="huge">You got wet</h2><p class="lead">The sea gave you back. It kept the ship.</p><div class="two"><div><h3>Still yours</h3><ul>' + [["crew", "Crew levels"], ["home", "The village and its prizes"], ["silver", "Silver you left at home"], ["cargo", "Three things that washed ashore"]].map(li).join("") + '</ul></div><div class="gone"><h3>Lost</h3><ul>' + [["hull", "The ship and its upgrades"], ["crew", "Her specialists"], ["timber", "The cargo"], ["bell", "Any prize aboard"], ["silver", "All the silver aboard"]].map(li).join("") + '</ul></div></div><button class="btn" data-go="village" style="margin-top:38px">Walk home. Squelch</button></div>'; }
  });

  /* ── the machine around it ── */
  function size() { var f = $("#frame"), dpr = Math.min(2, window.devicePixelRatio || 1); scale = f.clientWidth / W; f.style.height = H * scale + "px"; $("#stage").style.transform = "scale(" + scale + ")"; cv.width = Math.round(W * Math.min(1.35, Math.max(.6, scale * dpr))); cv.height = Math.round(cv.width * 9 / 16); }
  function say(t) { var e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(function () { e.classList.remove("on"); }, 3400); }
  function peek(id, b) { if (id && F && F.busy) return; /* never over a rolling die */ var e = $("#peek"); if (!id) { e.innerHTML = ""; return; } var r = b.getBoundingClientRect(), s = $("#stage").getBoundingClientRect(), x = (r.left + r.width / 2 - s.left) / scale; e.style.left = Math.min(1200, Math.max(22, x - 188)) + "px"; e.innerHTML = id === "captain" ? P.captain(cap, { open: 1, spent: F.used }) : P.card(id, { full: 1, cap: cap, at: F.at, weak: F.me.weapons <= 0 }); }
  function show(id) {
    var s = SC[id], mine = ++seq, fresh = id !== now; if (fresh) { blots = []; if (!s.need.every(function (n) { return m[n]; })) $("#ui").classList.add("wait"); }
    return Promise.all(s.need.map(img)).then(function () {
      if (mine !== seq) return; now = id; var ui = $("#ui"); ui.innerHTML = s.html(); ui.className = "s-" + id + (fresh ? " fresh" : ""); if (s.on) s.on(ui); if (fresh) peek();
      $$("[data-go]", ui).forEach(function (b) { b.addEventListener("click", function () { go(b.dataset.go); }); }); $$("[data-say]", ui).forEach(function (b) { b.addEventListener("click", function () { say(b.dataset.say); }); });
      $("#note").textContent = s.note; var i = order.indexOf(id), tab; $("#prev").href = "#" + order[(i + order.length - 1) % order.length]; $("#next").href = "#" + order[(i + 1) % order.length]; $$("#tabs a").forEach(function (a) { var on = a.hash === "#" + id; a.classList.toggle("on", on); if (on) { a.setAttribute("aria-current", "page"); tab = a; } else a.removeAttribute("aria-current"); }); if (fresh && tab) { var tb = $("#tabs"); tb.scrollLeft = tab.offsetLeft - tb.clientWidth / 2 + tab.offsetWidth / 2; }
      frame(performance.now(), true); document.documentElement.dataset.ready = id;
    }).catch(function (e) { console.error(e); });
  }
  function frame(n, once) {
    if (!once) requestAnimationFrame(frame); if (!now || (!once && (document.hidden || (still && now !== "battle")))) return; var dt = Math.min(.05, (n - last) / 1000); if (!once && dt < .015) return; last = n; var t = still ? 2 : (n - t0) / 1000 + 20, k = cv.width / W;
    ctx.setTransform(k, 0, 0, k, 0, 0); if (shake > .4 && !still) { ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake *= .88; }
    SC[now].draw(ctx, t, dt); blots = blots.filter(function (p) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 1500 * dt; p.vx *= .97; var r = p.r * Math.min(1, p.l * 3); if (r > .2) { ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(p.x, p.y, r * 1.5, r, Math.atan2(p.vy, p.vx), 0, 7); ctx.fill(); } return p.l > 0; });
  }
  function boot() {
    cv = $("#scene"); ctx = cv.getContext("2d"); size(); $("#tabs").innerHTML = order.map(function (i) { return '<a href="#' + i + '">' + SC[i].name + "</a>"; }).join(""); var route = function () { var h = location.hash.slice(1); if (h === "battle" && F && F.down) fight(); show(SC[h] ? h : "title"); };
    addEventListener("hashchange", route); addEventListener("resize", function () { size(); frame(performance.now(), true); }); addEventListener("keydown", function (e) { if (e.target.tagName === "INPUT") return; if (e.key === "ArrowRight") go($("#next").hash.slice(1)); if (e.key === "ArrowLeft") go($("#prev").hash.slice(1)); });
    route(); requestAnimationFrame(frame);
  }
  boot(); window.Tide.fight = function () { return F; };
})();
