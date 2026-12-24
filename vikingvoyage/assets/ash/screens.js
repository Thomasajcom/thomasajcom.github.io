/* Ash and Gold: every screen. Each has draw() for the picture and html() for what you touch. */
(function () {
  "use strict";
  var P = window.Ash, ic = P.icon, W = 1600, H = 900, $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var still = matchMedia("(prefers-reduced-motion:reduce)").matches, SC = {}, order = [], now = "", t0 = performance.now(), scale = 1, shake = 0, sparks = [], m = {}, cap = "thorgrim", ctx, cv, last = 0, seq = 0;
  var pos = function (x, y, w, h) { return "left:" + x + "px;top:" + y + "px;" + (w ? "width:" + w + "px;" : "") + (h ? "height:" + h + "px;" : ""); };
  var add = function (id, name, o) { o.id = id; o.name = name; SC[id] = o; order.push(id); }, go = function (id) { location.hash = id; };
  var cap1 = function (s) { return s[0].toUpperCase() + s.slice(1); };
  function img(n) { if (m[n]) return Promise.resolve(m[n]); return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { m[n] = i; ok(i); }; i.onerror = function () { no(new Error("missing picture " + n)); }; i.src = "art/" + n + ".webp"; }); }

  /* ── the picture: a still, with moving water, drifting mist and motes of light ── */
  function water(x, n, y0, t, amp) { var i = m[n], k = i.width / W, s = 5, y; if (still) return x.drawImage(i, 0, 0, W, H); x.drawImage(i, 0, 0, i.width, (y0 + 2) * k, 0, 0, W, y0 + 2); for (y = y0; y < H; y += s) { var d = (y - y0) / (H - y0), dx = (Math.sin(y * .19 + t * 1.5) + .7 * Math.sin(y * .067 - t * .9)) * amp * (.15 + d); x.drawImage(i, 0, y * k, i.width, (s + 1) * k, dx - amp * 2, y + Math.sin(t * .8 + y * .03) * amp * .3 * d, W + amp * 4, s + 1.5); } }
  function mist(x, t, y, a, h, v, flip) { if (!m.mist) return; h = h || 260; var w = 2400, X = still ? -300 : -((t * (v || 9)) % w); x.globalAlpha = a; for (var i = 0; i < 2; i++) { if (flip) { x.save(); x.translate(X + i * w + w, 0); x.scale(-1, 1); x.drawImage(m.mist, 0, y, w + 1, h); x.restore(); } else x.drawImage(m.mist, X + i * w, y, w + 1, h); } x.globalAlpha = 1; }
  var MO = []; for (var i = 0; i < 46; i++) MO.push([Math.random() * W, Math.random() * H, .6 + Math.random() * 1.7, Math.random() * 7, .4 + Math.random()]);
  function motes(x, t, n, c, y0) { if (still) return; x.fillStyle = c || "#FFC873"; for (var i = 0; i < (n || 24); i++) { var q = MO[i], X = (q[0] + t * 11 * q[4] + Math.sin(t * .6 + q[3]) * 24) % W, Y = H - ((H - q[1] + t * 8 * q[4]) % (H - (y0 || 0))); x.globalAlpha = Math.max(0, .5 + .5 * Math.sin(t * 1.3 * q[4] + q[3])) * .65; x.beginPath(); x.arc(X, Y, q[2], 0, 7); x.fill(); } x.globalAlpha = 1; }
  function glow(x, X, Y, r, c, a) { var g = x.createRadialGradient(X, Y, 1, X, Y, r); g.addColorStop(0, "rgba(" + c + "," + a + ")"); g.addColorStop(.35, "rgba(" + c + "," + a * .35 + ")"); g.addColorStop(1, "rgba(" + c + ",0)"); x.globalCompositeOperation = "screen"; x.fillStyle = g; x.fillRect(X - r, Y - r, r * 2, r * 2); x.globalCompositeOperation = "source-over"; }
  function shade(x, x0, y0, x1, y1, a, b) { var g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "rgba(9,10,12," + a + ")"); g.addColorStop(1, "rgba(9,10,12," + (b || 0) + ")"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  var flick = function (t, s) { return still ? 1 : .9 + .07 * Math.sin(t * 9 + s) + .05 * Math.sin(t * 5.3 + s * 2); };
  var place = function (a, b, x, y) { return '<div class="place" style="' + pos(x || 44, y || 30) + '"><b>' + a + "</b>" + (b ? "<span>" + b + "</span>" : "") + "</div>"; };

  /* ── title ── */
  add("title", "Title", {
    note: "You are the small thing in the middle. Everything else was here first.",
    need: ["title", "mist"],
    draw: function (x, t) { var z = still ? 1 : 1.02 + .015 * Math.sin(t * .12); x.save(); x.translate(890, 540); x.scale(z, z); x.translate(-890, -540); water(x, "title", 590, t, 2.2); x.restore(); mist(x, t, 470, .5, 300, 10); mist(x, t, 640, .35, 330, -14, 1); motes(x, t, 34); shade(x, 0, 0, 760, 0, .82); },
    html: function () { return '<div style="' + pos(96, 176, 620) + '"><h1 class="name">Viking<br>Voyage</h1></div><nav class="menu" style="' + pos(96, 530, 420) + '"><button data-go="captains">Set out</button><button data-go="map">Carry on the voyage</button><button data-go="village">The village</button></nav>'; }
  });

  /* ── captains ── */
  var FIG = { thorgrim: [470, 1.0], thora: [470, 1.0], eirikur: [470, 1.0] };
  add("captains", "Captains", {
    note: "You never see a whole face. You know them by their shape. Somebody you have not met yet is a statue.",
    need: ["shore", "mist", "full_thorgrim", "full_thora", "full_eirikur"],
    draw: function (x, t) {
      water(x, "shore", 452, t, 1); mist(x, t, 330, .5, 260, 8); var all = ["thorgrim", "thora", "eirikur"], side = all.filter(function (c) { return c !== cap; });
      side.forEach(function (c, i) { fig(x, c, i ? 838 : 196, 756, 560, .42); }); mist(x, t, 560, .55, 260, -11, 1); fig(x, cap, 520, 862, 860, 1); shade(x, 1600, 0, 860, 0, .93); motes(x, t, 26);
    },
    html: function () {
      var k = P.CAPS[cap], lock = cap === "eirikur";
      return place("Who goes?") + ["thorgrim", "thora", "eirikur"].filter(function (c) { return c !== cap; }).map(function (c, i) { return '<button type="button" class="stand" data-cap="' + c + '" style="' + pos(i ? 728 : 86, 260, 220, 520) + '"><b>' + (c === "eirikur" ? "Not met yet" : P.CAPS[c].n) + "</b></button>"; }).join("") +
        '<div class="sheet" style="' + pos(1040, 74, 500) + '"><h2>' + (lock ? "Not met yet" : k.n) + '</h2><p class="role">' + (lock ? "He arrives after a number of finished expeditions, won or lost." : k.role + ". " + k.how) + "</p>" + (lock ? "" : P.stats(k) + '<div class="blk"><h3>' + k.ab + P.cost(k.c) + "</h3><p>" + k.full + "</p></div><div class=\"blk\"><h3>" + k.pas + "</h3><p>" + k.pt + '</p></div><p class="quote">“' + k.q + '”</p><button class="btn" data-go="map">Sail with ' + k.n.split(" ")[0] + "</button>") + "</div>";
    },
    on: function (el) { $$("[data-cap]", el).forEach(function (b) { b.onclick = function () { if (cap !== b.dataset.cap) { cap = b.dataset.cap; if (cap !== "eirikur") F = null; } show("captains"); }; }); }
  });
  function fig(x, c, cx, by, h, a) { var i = m["full_" + c], w = h * i.width / i.height; var g = x.createRadialGradient(0, 0, 2, 0, 0, w * .42); g.addColorStop(0, "rgba(4,4,5," + .85 * a + ")"); g.addColorStop(1, "rgba(4,4,5,0)"); x.save(); x.save(); x.translate(cx, by - h * .035); x.scale(1, .16); x.fillStyle = g; x.fillRect(-w, -w, w * 2, w * 2); x.restore(); if (a < 1) x.filter = "brightness(.62) saturate(.6)"; x.drawImage(i, cx - w / 2, by - h, w, h); x.restore(); }

  /* ── map ── */
  var N = [["home", 250, 690, "Home"], ["fight", 380, 520, "Raiders", 1], ["event", 410, 715, "Something odd"], ["port", 550, 620, "Port"], ["fight", 560, 430, "Archers", 1], ["here", 705, 520, ""], ["rival", 850, 400, "Hard raiders", 2], ["storm", 850, 630, "Storm"], ["port", 970, 290, "Port"], ["event", 1010, 520, "Something odd"], ["raid", 1060, 690, "Small raid", 2], ["fight", 1130, 390, "Raiders", 2], ["myth", 1220, 590, "Something old"], ["bell", 1350, 430, "The monastery", 3]];
  var E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [3, 5], [4, 5], [5, 6], [5, 7], [6, 8], [6, 9], [7, 9], [7, 10], [8, 11], [9, 11], [9, 12], [10, 12], [11, 13], [12, 13]], sailed = [0, 1, 3, 5];
  add("map", "Map", {
    note: "The map is the sea itself, from a gull’s height. A line of light shows where you can go next.",
    need: ["chart", "mist"],
    draw: function (x, t) {
      x.drawImage(m.chart, 0, 0, W, H); x.lineCap = "round";
      E.forEach(function (e) {
        var a = N[e[0]], b = N[e[1]], i = sailed.indexOf(e[0]), done = i >= 0 && sailed[i + 1] === e[1], nx = e[0] === 5, cx = (a[1] + b[1]) / 2 + (b[2] - a[2]) * .12, cy = (a[2] + b[2]) / 2 - 26, path = function () { x.beginPath(); x.moveTo(a[1], a[2]); x.quadraticCurveTo(cx, cy, b[1], b[2]); };
        path(); if (done) { x.strokeStyle = "rgba(240,190,110,.25)"; x.lineWidth = 9; x.stroke(); x.strokeStyle = "#F3C777"; x.lineWidth = 3; x.stroke(); } else { x.setLineDash([3, 9]); x.strokeStyle = nx ? "rgba(255,214,140,.85)" : "rgba(214,206,188,.42)"; x.lineWidth = nx ? 3 : 2; x.stroke(); x.setLineDash([]); }
        if (nx) for (var j = 0; j < 7; j++) { var u = ((still ? .4 : t * .22) + j / 7) % 1, v = 1 - u, X = v * v * a[1] + 2 * u * v * cx + u * u * b[1], Y = v * v * a[2] + 2 * u * v * cy + u * u * b[2]; glow(x, X, Y, 22, "255,196,96", .85 * Math.sin(u * Math.PI)); }
      });
      glow(x, 705, 520, 90 * flick(t, 1), "255,186,90", .9); x.save(); x.translate(705, 520); x.rotate(-.25); x.fillStyle = "#FFE3AC"; x.beginPath(); x.moveTo(24, 0); x.quadraticCurveTo(6, -9, -20, 0); x.quadraticCurveTo(6, 9, 24, 0); x.fill(); x.restore(); mist(x, t, -40, .34, 420, 7); mist(x, t, 560, .4, 380, -8, 1);
    },
    html: function () {
      return place("The voyage out", "The Bell") + N.map(function (n, i) { if (n[0] === "here") return ""; var next = i === 6 || i === 7, done = sailed.indexOf(i) >= 0; return '<button type="button" class="node ' + (done ? "done" : next ? "next" : "far") + (i === 13 ? " goal" : "") + '" style="' + pos(n[1], n[2]) + '" ' + (next ? 'data-go="' + (i === 6 ? "battle" : "encounter") + '"' : 'tabindex="-1"') + '><span class="dot">' + ic(n[0], i === 13 ? 40 : next ? 34 : 24) + "</span><b>" + n[3] + (n[4] ? '<span class="risk" aria-label="Danger ' + n[4] + ' of 3">' + [1, 2, 3].map(function (d) { return "<i" + (d <= n[4] ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" : "") + "</b></button>"; }).join("") +
        '<div class="foot"><span class="kv">' + ic("hull", 28) + P.bar(31, 40, 0, 230) + "31 of 40</span><span class=\"kv\">" + ic("silver", 26) + "45 silver</span><span class=\"kv\">" + ic("timber", 26) + '4 timber</span><span class="kv">' + ic("cargo", 26) + 'Hold 4 of 6</span><span class="kv">' + ic("cards", 26) + "18 cards</span></div>";
    }
  });

  /* ── battle ── */
  var F = null, AR = ["sail", "weapons", "crew", "cargo", "hull"], INTENT = [6, 5, 8];
  /* You see how hard they hit, but not where. With a scout aboard you see that too. */
  var scout = 0, SWAP = { thorgrim: "hew", thora: "arrows" };
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), q = a[i]; a[i] = a[j]; a[j] = q; } return a; }
  function aimNext() { if (!F.bag || !F.bag.length) F.bag = shuffle(AR.slice()); while (F.bag.length) { var a = F.bag.shift(); if (F.me[a] > 0) return F.aim = a; } F.aim = "hull"; }
  function soak(a) { return F.block + (F.guard && F.guard.a === a ? F.guard.n : 0); }
  function scouting(v) { scout = v; F.sel = null; if (F.turn % 2 === 0 && F.hand[1] === (v ? SWAP[cap] : "scout")) F.hand[1] = v ? "scout" : SWAP[cap]; }
  /* the captain's ability is played like a card: the sure part, then a roll on their best statistic. Thora picks an area, and a second one if it lands */
  function kit() { var c = P.CAPS[cap], sew = cap === "thora"; return { t: c.ab, s: c.s, c: c.c, hit: sew ? ["any", 5] : ["hull", F.at === "far" ? 4 : 7], two: 3, move: sew ? "" : "close", bonus: sew ? "One more area" : "The line holds", won: sew ? "a second area is hit too" : "the line holds, and they cannot pull away next turn" }; }
  function picks(id) { return id === "kit" ? kit() : P.C[id]; }
  function picked() { return F.sel === null ? null : F.sel === "second" ? { hit: ["any"] } : picks(F.sel === "kit" ? "kit" : F.hand[F.sel]); }
  function asks() { return F.sel === "kit" ? "Pick an area to strike." : F.sel === "second" ? "Pick a second area." : ""; }
  function wait() { if (F.then) say("Pick the second area first."); return !!F.then; }
  /* the lines that hold them. One for every time the roll landed, until they have had their turn */
  function lines(x, X, Y, bob, t) {
    if (!F.held || F.down || F.at !== "close" || F.r > .3) return; var q = spot("hull"); x.save(); x.lineCap = "round";
    for (var i = Math.min(F.held, 4) - 1; i >= 0; i--) {
      var ax = X - i * 10, ay = Y + i * 15, bx = q[0] - 40 - i * 36, by = q[1] - 2 + i * 7 + bob, n = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / n, uy = (by - ay) / n, sag = 12 + (still ? 0 : Math.sin(t * 24 + i * 2) * 1.6);
      [[5, "rgba(8,9,11,.9)"], [2, "#d9b878"]].forEach(function (w) { x.lineWidth = w[0]; x.strokeStyle = w[1]; x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sag, bx - ux * 74, by - uy * 74); x.stroke(); });
      [[11, "#0b0c0e"], [4, "#8d8a82"]].forEach(function (w) { x.lineWidth = w[0]; x.strokeStyle = w[1]; x.beginPath(); x.moveTo(bx - ux * 78, by - uy * 78); x.lineTo(bx, by); x.stroke(); });
    }
    x.restore();
  }
  function mine(a) { return F.sel !== null && !!picked().guard && !F.down; }
  /* the broadside picture is 1600 by 900. Each area is a piece of it, taken from the picture that fits its damage */
  var CUT = { sail: [330, 0, 1000, 562], weapons: [330, 430, 330, 226], crew: [660, 562, 330, 94], cargo: [990, 520, 280, 136] }, MK = { sail: [800, 330], weapons: [480, 560], crew: [800, 575], cargo: [1120, 560], hull: [630, 742] };
  var won = "sunk";
  function fight() { if (cap === "eirikur") cap = "thorgrim"; F = { at: "close", r: 0, e: { hull: 34, sail: 28, weapons: 16, crew: 28, cargo: 12 }, x: { hull: 40, sail: 28, weapons: 16, crew: 28, cargo: 12 }, me: { hull: 31, sail: 14, weapons: 10, crew: 10, cargo: 8 }, mx: { hull: 40, sail: 14, weapons: 10, crew: 10, cargo: 8 }, en: 3, block: 0, turn: 0, used: 0, sel: null, items: ["pitch", "draught"], sink: 0, msg: "" }; deal(); }
  function deal() { F.hand = ({ thorgrim: [["ram", "hew", "brace", "caulk", "junk"], ["stones", "hew", "rouse", "volley", "brace"]], thora: [["rigging", "arrows", "volley", "brace", "junk"], ["arrows", "water", "rigging", "caulk", "terms"]] }[cap])[F.turn % 2].slice(); if (scout && F.turn % 2 === 0) F.hand[1] = "scout"; aimNext(); }
  var lvl = function (v, x) { return v <= 0 ? "out" : v / x < .62 ? "hurt" : ""; }, num = function (l) { return l === "out" ? 2 : l === "hurt" ? 1 : 0; }, made = {};
  function foePic() { var f = F.e.hull / F.x.hull, s = { hull: f < .35 ? 2 : f < .7 ? 1 : 0 }, k = "" + s.hull; ["sail", "weapons", "crew", "cargo"].forEach(function (a) { s[a] = num(lvl(F.e[a], F.x[a])); k += s[a]; }); if (made[k]) return made[k]; var c = document.createElement("canvas"); c.width = 1600; c.height = 900; var x = c.getContext("2d"); x.drawImage(m["foe" + s.hull], 0, 0, 1600, 900); ["sail", "weapons", "crew", "cargo"].forEach(function (a) { var q = CUT[a], i = m["foe" + s[a]], r = i.width / 1600; if (s[a] === s.hull) return; x.clearRect(q[0], q[1], q[2], q[3]); x.drawImage(i, q[0] * r, q[1] * r, q[2] * r, q[3] * r, q[0], q[1], q[2], q[3]); }); return made[k] = c; }
  function box() { var r = F.r; return { cx: 1090 + 70 * r, by: 545 - 195 * r + F.sink * 260, w: 1010 - 590 * r }; }
  function spot(a) { var b = box(), k = b.w / 1600, q = MK[a], i = AR.indexOf(a), x = b.cx + (q[0] - 800) * k, y = b.by + (q[1] - 712) * k, fx = b.cx + (i - 2) * 82, fy = b.by + 52; return [x + (fx - x) * F.r, y + (fy - y) * F.r]; }
  add("battle", "Battle", {
    note: "Pick a card, then a part of their ship. You see how hard they will hit, but not where. Brace for it, or see it with a scout aboard.",
    need: ["deep", "mist", "deck0", "deck1", "deck2", "foe0", "foe1", "foe2", "back_thorgrim", "back_thora"],
    draw: function (x, t, dt) {
      if (!F) fight(); F.r += ((F.at === "far" ? 1 : 0) - F.r) * (still ? 1 : Math.min(1, dt * 4)); if (F.how === "sunk") F.sink = Math.min(1, F.sink + dt * .3); if (F.how === "lost") F.low = Math.min(1, (F.low || 0) + dt * .28); water(x, "deep", 252, t, 2.4); mist(x, t, 150, .55, 200, 9);
      var b = box(), bob = still ? 0 : Math.sin(t * 1.1) * 4 * (1 - F.r * .5), p = foePic(), k = b.w / 1600, h = 900 * k; F.jolt = (F.jolt || 0) * .86;
      x.save(); x.beginPath(); x.rect(0, 0, W, b.by - F.sink * 260 + 26 * (1 - F.r * .6) + 6); if (F.sink) x.clip(); x.translate(b.cx + F.jolt, b.by + bob); x.rotate((still ? 0 : Math.sin(t * .8) * .008) + F.sink * .34); x.save(); x.globalAlpha = .3; x.scale(1, -.34); x.filter = "brightness(.25) blur(3px)"; if (!still) x.drawImage(p, -b.w / 2, -712 * k - 30 * k, b.w, h); x.restore(); x.drawImage(p, -b.w / 2, -712 * k, b.w, h); x.restore();
      if (F.e.weapons > 0 && !F.down) glow(x, b.cx + (150 - 800) * k, b.by + (308 - 712) * k + bob, 60 * k * flick(t, 2), "255,84,40", .8);
      if (F.r > .02) { x.globalAlpha = F.r; mist(x, t, 190, .5, 220, 13, 1); x.globalAlpha = 1; } mist(x, t, 380, .26, 260, -12, 1);
      var s = num(lvl(F.me.sail, F.mx.sail)), c = num(lvl(F.me.crew, F.mx.crew)), dy = still ? 0 : Math.sin(t * .9) * 3, d = m["deck" + c], u = m["deck" + s]; F.lunge = (F.lunge || 0) * .88; lines(x, 330, 560, bob, t); x.save(); x.translate(F.lunge, dy + (F.low || 0) * 330); x.drawImage(d, 0, SPL * d.width / W, d.width, (H - SPL) * d.width / W, 0, SPL, W, H - SPL); x.drawImage(u, 0, 0, u.width, SPL * u.width / W, 0, 0, W, SPL + .6); x.drawImage(m["back_" + cap], 0, 0, W, H); x.restore();
      shade(x, 0, 900, 0, 520, .94); shade(x, 0, 0, 0, 170, .7); motes(x, t, 16); if (F.low) { x.fillStyle = "rgba(9,10,12," + F.low * .75 + ")"; x.fillRect(0, 0, W, H); }
      AR.forEach(function (a) { var e = $('[data-foe="' + a + '"]'); if (e) { var q = spot(a); e.style.transform = "translate(" + (q[0] - 38) + "px," + (q[1] - 34 + bob) + "px)"; } });
    },
    html: function () {
      if (!F) fight(); var it = INTENT[F.turn % 3], sel = F.sel !== null, aim = sel && picked().hit, calm = F.e.weapons <= 0, seen = scout && !calm && !F.down ? F.aim : "", own = mine(), left = Math.max(0, it - (scout ? soak(F.aim) : F.block)), s = F.at === "far" ? 1 : 0;
      var h = '<div class="boss" style="' + pos(500, 20, 600) + '"><b>The Skerry Reavers</b>' + P.bar(F.e.hull, F.x.hull, 1) + "<span>Hull " + F.e.hull + " of " + F.x.hull + "</span><em>Raiders. They leave when disarmed.</em></div>" +
        '<div class="vit' + (seen === "hull" ? " aimed" : "") + '" style="' + pos(36, 24, 300) + '"><span class="kv">' + ic("hull", 28) + P.bar(F.me.hull, F.mx.hull, 0, 250) + "</span><b>Hull " + F.me.hull + " of " + F.mx.hull + "</b><span class=\"kv\">" + ic("timber", 24) + "4 timber" + (F.block ? '<span class="gold">' + ic("con", 24) + F.block + " blocked</span>" : "") + (F.guard && F.guard.a === "hull" ? '<span class="gold">' + ic("con", 24) + F.guard.n + " on the Hull</span>" : "") + "</span></div>" +
        '<div class="turns" style="' + pos(1218, 24) + '" aria-label="Turn order">' + [1, 0, 1, 0, 0, 1].map(function (q, i) { return '<span class="' + (q ? "us" : "them") + (i ? "" : " now") + '"><i></i>' + (q ? "You" : "Them") + "</span>"; }).join("") + '</div><div class="tools" style="' + pos(1312, 104) + '"><button class="btn sm" data-range>' + (F.at === "close" ? "See it at Far" : "See it at Close") + '</button><button class="btn sm" data-say="Every action and every roll, line by line.">Log</button><button class="btn sm" data-scout>' + (scout ? "See it without a scout" : "See it with a scout") + "</button></div>";
      if (!F.down) h += '<div class="intent" style="' + pos(s ? 1010 : 940, s ? 128 : 122, 300) + '">' + (calm ? "<span>No weapons left.<br>They leave " + (F.idle ? "next turn" : "in 2 turns") + ".</span>" : "<span>" + (left ? "Next they deal" : "Next they strike") + "</span>" + (left ? "<b>" + ic("weapons", 34) + left : '<b class="gold">' + ic("con", 40)) + "</b><span>" + (scout ? (left ? "to your <strong>" : "your <strong>") + P.AREA[F.aim] + "</strong>" : "You cannot see<br>where it lands") + (it > left ? "<br>" + (left ? it - left : "All " + it) + " blocked" : "") + "</span>") + "</div>";
      AR.forEach(function (a) { h += P.mark(a, F.e[a], lvl(F.e[a], F.x[a]) + (aim && can(a) ? " aim" : ""), { tag: "button", foe: 1, x: 'data-foe="' + a + '" aria-label="Their ' + P.AREA[a] + ", " + F.e[a] + '"' }); });
      OWN.forEach(function (q) { var a = q[0]; if (a === "hull" && !own) return; h += '<span style="' + pos(q[1], q[2]) + '">' + P.mark(a, F.me[a], lvl(F.me[a], F.mx[a]) + (own ? " aim" : "") + (seen === a ? " aimed" : ""), own ? { tag: "button", x: 'data-own="' + a + '" aria-label="Protect your ' + P.AREA[a] + '"' } : 0) + (F.guard && F.guard.a === a && a !== "hull" ? '<i class="ward">' + ic("con", 22) + F.guard.n + "</i>" : "") + "</span>"; });
      h += '<div style="' + pos(30, 626) + (F.sel === "kit" ? "transform:translateY(-14px)" : "") + '">' + P.captain(cap, { spent: F.used, tag: "button", x: "data-capcard" }) + '</div><div class="items" style="' + pos(300, 640) + '">' + F.items.map(function (i) { return P.item(i, 'data-item="' + i + '"'); }).join("") + "</div>";
      h += '<div class="hand">' + F.hand.map(function (id, i) { if (!id) return ""; var C = P.C[id], dead = C && C.only && C.only !== F.at ? "range" : ""; return '<span class="slot' + (F.sel === i ? " up" : "") + (!C || C.c <= F.en ? " can" : "") + '">' + P.card(id, { cap: cap, at: F.at, tag: "button", dead: dead, x: 'data-i="' + i + '"' }) + "</span>"; }).join("") + "</div>";
      h += '<div class="right"><div class="fl" aria-label="' + F.en + ' energy left">' + [0, 1, 2].map(function (i) { return '<span class="' + (i < F.en ? "on" : "") + '">' + ic("flame", 46) + "</span>"; }).join("") + '</div><p>12 to draw, 7 used</p><button class="btn go" data-end>End turn</button></div>';
      return h + (F.down ? '<div class="fell">' + { sunk: "She goes under", left: "They row away", yield: "They lay down their oars", lost: "The sea takes your ship" }[F.how] + "</div>" : "") + (asks() || F.msg ? '<div class="msg' + (asks() ? " stay" : "") + '">' + (asks() || F.msg) + "</div>" : "") + '<div id="roll"></div>';
    },
    on: function (el) {
      $("[data-range]", el).onclick = function () { F.at = F.at === "close" ? "far" : "close"; F.sel = F.then ? "second" : null; show("battle"); }; $("[data-end]", el).onclick = endTurn;
      $("[data-scout]", el).onclick = function () { if (F.busy || F.down || wait()) return; scouting(scout ? 0 : 1); show("battle"); }; $$("[data-own]", el).forEach(function (b) { b.onclick = function () { if (!F.busy && mine()) play(F.sel, b.dataset.own); }; });
      $$("[data-i]", el).forEach(function (b) { var i = +b.dataset.i, id = F.hand[i], tm; b.onclick = function () { clearTimeout(tm); peek(); var k = P.C[id]; if (F.busy || F.down || wait()) return; if (!k) { if (F.en < 1) return say(DRY); F.en--; F.hand[i] = null; F.msg = "They stop rowing. That card is gone for good."; return show("battle"); } if (k.only && k.only !== F.at) return say("Only works at " + cap1(k.only) + "."); if (k.c > F.en) return say(DRY); if (!k.hit && !k.guard) return play(i, null); F.sel = F.sel === i ? null : i; show("battle"); }; b.onmouseenter = function () { if (F.sel !== null) return; tm = setTimeout(function () { peek(id, b); }, 550); }; b.onmouseleave = function () { clearTimeout(tm); peek(); }; });
      var cb = $("[data-capcard]", el), ct; cb.onmouseenter = function () { if (F.hush) return; ct = setTimeout(function () { peek("captain", cb); }, 550); }; cb.onmouseleave = function () { F.hush = 0; clearTimeout(ct); peek(); };
      cb.onclick = function () { F.hush = 1; clearTimeout(ct); peek(); if (F.used || F.busy || F.down || wait()) return; if (F.en < 2) return say(DRY); if (cap === "thora") { F.sel = F.sel === "kit" ? null : "kit"; return show("battle"); } play("kit", "hull"); };
      $$("[data-item]", el).forEach(function (b) { b.onclick = function () { if (F.busy || F.down || wait()) return; if (F.en < 1) return say(DRY); F.en--; F.items = F.items.filter(function (i) { return i !== b.dataset.item; }); if (b.dataset.item === "pitch") { hit("hull", 6); F.msg = "Burning Pitch. 6 to their Hull."; } else { F.me.crew = Math.min(F.mx.crew, F.me.crew + 6); F.msg = "Horn of Mead. 6 back to your Crew."; } show("battle"); }; });
      $$("[data-foe]", el).forEach(function (b) { b.onclick = function () { if (F.busy || F.down) return; if (F.then) return can(b.dataset.foe) ? F.then(b.dataset.foe) : say("Pick a different area."); if (F.sel === null) return say("Pick a card first."); if (mine()) return say("That card protects your own ship."); if (can(b.dataset.foe)) play(F.sel, b.dataset.foe); else say("That card always hits the " + P.AREA[picked().hit[0]] + "."); }; });
    }
  });
  var SPL = 604, OWN = [["sail", 26, 128], ["weapons", 104, 128], ["crew", 182, 128], ["cargo", 260, 128], ["hull", 338, 128]], DRY = "No energy left this turn.";
  function can(a) { var k = picked(); return k && !(F.sel === "second" && a === F.first) && k.hit && (k.hit[0] === a || k.hit[0] === "any"); }
  function over(how) { if (F.down) return; F.down = 1; F.how = how; F.sel = null; F.msg = ""; if (how !== "lost") won = how; if (how === "left") F.at = "far"; setTimeout(function () { if (now === "battle" && F && F.down) go(how === "lost" ? "home" : "reward"); }, 3600); }
  function hit(a, n) { F.e[a] = Math.max(0, F.e[a] - n); F.jolt = 26; F.lunge = 8; shake = 9; var q = spot(a); burst(q[0], q[1], 30); bonk(q[0], q[1], n); if (F.e.hull <= 0) over("sunk"); }
  function burst(x, y, n, c) { if (still) return; for (var i = 0; i < n; i++) sparks.push({ x: x, y: y, vx: (Math.random() - .5) * 560, vy: -80 - Math.random() * 420, l: .5 + Math.random() * .9, r: 1 + Math.random() * 2.6, c: c || "#FFC06A" }); }
  function bonk(x, y, n) { var d = document.createElement("div"); d.className = "bonk"; d.style.cssText = pos(x - 80, y - 90, 160); d.textContent = n; $("#stage").append(d); setTimeout(function () { d.remove(); }, 1100); }
  function play(i, a) { var id = i === "kit" ? i : F.hand[i]; F.busy = 1; F.en -= picks(id).c; F.sel = null; if (id === "kit") F.used = 1; else F.hand[i] = null; toss(id, a, 0); }
  /* the sure part, then the die. A 20 makes the whole card happen again, for as long as the luck lasts: no energy, no timber, its own roll each time */
  function times(n) { return ["", "once", "twice", "three times", "four times", "five times", "six times"][n] || n + " times"; }
  function toss(id, a, again) {
    var k = picks(id), c = P.CAPS[cap], n = P.odds(c.st[k.s] + (k.best && k.best === F.at ? 2 : 0)), roll = 1 + Math.floor(Math.random() * 20), good = roll > 20 - n, more = roll === 20; F.msg = ""; if (k.move) F.at = k.move; var drawn = show("battle");
    var end = function () { var extra = good ? +((k.bonus.match(/\+<b>(\d)|<b>\+(\d)/) || [])[2] || 0) : 0; if (a && k.hit) hit(a, k.hit[1] + extra); if (k.guard) F.guard = { a: a, n: (again && F.guard ? F.guard.n : 0) + k.guard + (good ? 2 : 0) }; if (k.block) F.block += k.block + (good ? 2 : 0); if (k.mend) F.me.hull = Math.min(F.mx.hull, F.me.hull + k.mend + (good ? 3 : 0)); if (id === "rouse" && good) F.en++; if (id === "terms" && good && !F.down && (F.e.crew <= 2 || F.e.hull < F.x.hull * .25)) over("yield");
      var rest = function () { if (more && !F.down) { shake = 14 + 5 * Math.min(again, 3); burst(800, 400, 70 + 35 * Math.min(again, 3), "#FFE3A6"); F.msg = k.t + (again ? " happens once more." : " happens again."); show("battle"); return still ? toss(id, a, again + 1) : setTimeout(function () { if (F && now === "battle") toss(id, a, again + 1); else if (F) F.busy = 0; }, 900); }
      F.busy = 0; F.msg = k.t + (again ? ", " + times(again + 1) : "") + ". Rolled " + roll + (good ? ": " + (k.won || "the bonus lands") + "." : ": no bonus."); if (F.down) F.msg = ""; show("battle"); };
      if (id === "kit" && good && !F.down && cap === "thorgrim") F.held = (F.held || 0) + 1;
      if (id === "kit" && good && !F.down && cap === "thora") { F.sel = "second"; F.first = a; F.busy = 0; F.msg = ""; F.then = function (b) { F.then = null; F.sel = null; F.busy = 1; hit(b, k.two); rest(); }; return show("battle"); }
      rest(); };
    if (still) return end();
    /* wait for the screen to be drawn, or the die is wiped away with the old one */
    drawn.then(function () { var r = $("#roll"); if (!r) return end(); r.innerHTML = '<div class="die' + (good ? " yes" : "") + (more ? " twenty" : "") + '"><svg viewBox="-60 -66 120 132" aria-hidden="true"><path d="M0-62L54-31V31L0 62-54 31V-31z"/><path class="f" d="M0-40L35 22H-35zM0-62V-40M54-31L35 22M54 31L35 22M0 62L35 22M0 62L-35 22M-54 31L-35 22M-54-31L-35 22M54-31L0-40-54-31"/></svg><b>' + roll + "</b></div><span>" + (more ? (id === "kit" ? k.t : "The whole card") + " happens " + times(again + 2) : good ? k.bonus.replace(/\.$/, "") : "No bonus") + "</span>"; setTimeout(function () { if (F && now === "battle") end(); else if (F) F.busy = 0; }, more ? 1700 : 1050); });
  }
  function endTurn() { if (F.busy || F.down || wait()) return; if (F.e.weapons <= 0 && (F.idle = (F.idle || 0) + 1) >= 2) { over("left"); return show("battle"); } var a = F.aim, d = F.e.weapons <= 0 ? 0 : Math.max(0, INTENT[F.turn % 3] - soak(a)); F.me[a] = Math.max(0, F.me[a] - d); F.msg = d ? d + " to your " + P.AREA[a] + "." : F.e.weapons <= 0 ? "They have nothing left to throw." : "They struck the " + P.AREA[a] + ", and it held."; if (d) { shake = 16; var o = { hull: [560, 560], sail: [430, 190], crew: [440, 450], weapons: [690, 540], cargo: [250, 540] }[a]; burst(o[0], o[1], 26, "#FF7A48"); bonk(o[0], o[1], d); } if (F.held) { F.held = 0; F.msg += " The line held them there."; } F.turn++; F.en = 3; F.block = 0; F.guard = null; F.used = 0; F.sel = null; deal(); if (F.me.hull <= 0) over("lost"); show("battle"); }

  /* ── reward ── */
  add("reward", "Reward", {
    note: "A win is quiet. You take one card, or you leave them all.",
    need: ["wreck", "deep", "foe1", "mist"],
    draw: function (x, t) { water(x, won === "sunk" ? "wreck" : "deep", won === "sunk" ? 560 : 252, t, 2); if (won !== "sunk") x.drawImage(m.foe1, 60, 60 + (still ? 0 : Math.sin(t) * 3), 760, 427); mist(x, t, 420, .4, 280, 9); mist(x, t, 650, .35, 300, -11, 1); motes(x, t, 40, "#FF9A4A"); shade(x, 1600, 0, 560, 0, .97); shade(x, 1250, 0, 760, 0, .6); },
    html: function () { var c = cap === "thora" ? ["arrows", "volley", "water"] : ["stones", "rouse", "shieldwall"]; return place({ sunk: "She is gone", left: "They rowed away", yield: "They gave up" }[won], "The Skerry Reavers") + '<div class="sheet" style="' + pos(848, 96, 700) + '"><h2>' + { sunk: "What the sea gave back", left: "What they left behind", yield: "What they handed over" }[won] + '</h2><div class="loot"><span>' + ic("silver", 34) + "<b>12</b> silver</span><span>" + ic("timber", 34) + "<b>3</b> timber</span><span>" + ic("cargo", 34) + '<b>1</b> cargo</span></div><h3 style="margin-top:34px">Keep one card</h3><div class="pick">' + c.map(function (n) { return P.card(n, { cap: cap, tag: "button", x: 'data-go="map"' }); }).join("") + '</div><button class="btn" data-go="map" style="margin-top:34px">Leave them all</button></div>'; },
    on: function () { if (F && F.down) F = null; }
  });

  /* ── encounter ── */
  add("encounter", "Encounter", {
    note: "The old things in the sea are not monsters to beat. They are simply much bigger than you.",
    need: ["king", "mist"],
    draw: function (x, t) { water(x, "king", 610, t, 2.2); mist(x, t, 420, .6, 300, 7); mist(x, t, 600, .4, 320, -12, 1); motes(x, t, 18); shade(x, 1600, 0, 860, 0, .94); shade(x, 1300, 0, 940, 0, .5); },
    html: function () { return '<div class="sheet" style="' + pos(1010, 120, 530) + '"><h2>The King Under the Sea</h2><p class="lead">He sat down to wait for the tide. That was before there were ships.</p><p class="lead">His eyes are open. They have followed you since the last headland.</p><div class="choices">' + [["cargo", "Give him something from the hold", "Uses 1 cargo"], ["cha", "Tell him who is king now", "He may not like the answer"], ["sail", "Row past, close to his hand", "This can become a fight", 1]].map(function (c, i) { return '<button type="button" class="choice" data-say="' + ["He closes his hand around it, and then his eyes.", "He thinks about it for a long time. Then the sea is a little lower.", "The hand moves."][i] + '">' + ic(c[0], 32) + "<span><b>" + c[1] + '</b><small class="' + (c[3] ? "warn" : "") + '">' + c[2] + "</small></span></button>"; }).join("") + "</div></div>"; }
  });

  /* ── the prize ── */
  var heavy = 0;
  add("prize", "The prize", {
    note: "Move the slider. Blue belongs to the prize alone. As it wakes, your own lights go out.",
    need: ["bell_warm", "bell_blue", "mist"],
    draw: function (x, t) { var k = heavy / 100, y = k * 16 + (still ? 0 : Math.sin(t * (1.1 - k * .5)) * 4), r = still ? 0 : Math.sin(t * .7) * .004 - k * .018; x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.save(); x.translate(800, 450 + y); x.rotate(r); x.scale(1.05, 1.05); x.translate(-800, -450); x.globalAlpha = (1 - k * .86) * flick(t, 1); x.drawImage(m.bell_warm, 0, 0, W, H); x.globalAlpha = 1; if (k > .02) { x.globalCompositeOperation = "screen"; x.globalAlpha = Math.min(1, k * 1.15) * (still ? 1 : .9 + .1 * Math.sin(t * 1.7)); x.drawImage(m.bell_blue, 0, 0, W, H); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; } x.restore(); mist(x, t, 560, .3, 320, 9); shade(x, 1600, 0, 820, 0, .93); if (k > .3) motes(x, t, Math.round(k * 40), "#9BD8FF"); },
    html: function () { return '<div class="sheet" style="' + pos(1010, 110, 530) + '"><h2>The Bell</h2><p class="role">Taken from the monastery up the river</p><div class="blk"><h3>Always</h3><p>The enemy’s first action in a fight never happens.</p></div><div class="blk"><h3>When you ring it</h3><p>The enemy’s next action is cancelled. Once per fight.</p></div><div class="blk"><h3>Its drawback</h3><p id="draw" class="blue"></p></div><label class="slide"><span>The way home, from the raid to your own fjord</span><input type="range" min="0" max="100" value="' + heavy + '" id="heavy"></label><button class="btn" data-go="feast">Carry it home</button></div>'; },
    on: function (el) { var set = function () { heavy = +$("#heavy", el).value; $("#draw", el).textContent = heavy < 10 ? "Nothing yet. It is only a bell." : heavy < 60 ? "It is heavy. The ship rides lower than it did this morning." : "It is heavy. Enemies act more often."; if (still) frame(performance.now(), true); }; $("#heavy", el).oninput = set; set(); }
  });

  /* ── feast ── */
  var loud = 1, TOLD = ["“There were raiders. We came home.”", "“Forty raiders, and the sea stood up behind them.”", "“I took it out of his hand while he was looking at me.”"];
  add("feast", "The feast", {
    note: "The louder you tell it, the higher the fire, the fuller the hall, and the bigger the shadow behind you.",
    need: ["feast0", "feast1", "feast2", "mist"],
    draw: function (x, t) { x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.globalAlpha = flick(t, 3); x.drawImage(m["feast" + loud], 0, -112, W, H); x.globalAlpha = 1; glow(x, 800, 470, (260 + loud * 130) * flick(t, 5), "255,132,44", .2 + loud * .1); motes(x, t, 10 + loud * 16, "#FF9A4A"); x.fillStyle = "#090a0c"; x.fillRect(0, 787, W, 200); shade(x, 0, 788, 0, 690, 1); shade(x, 0, 0, 0, 210, .75); },
    html: function () { return place("The feast") + '<p class="told">' + TOLD[loud] + '</p><div class="loud">' + [["Quietly", "Few people hear of it, and only a weak foe."], ["Proudly", "More people come. So does a stronger foe."], ["Loudly", "Everybody hears. Needs a prize stored at home."]].map(function (b, i) { return '<button type="button" data-loud="' + i + '" aria-pressed="' + (loud === i) + '"><b>' + b[0] + "</b><span>" + b[1] + "</span></button>"; }).join("") + '</div><button class="btn go" data-go="village" style="' + pos(1330, 812) + '">Raise your horn</button>'; },
    on: function (el) { $$("[data-loud]", el).forEach(function (b) { b.onclick = function () { loud = +b.dataset.loud; show("feast"); }; }); }
  });

  /* ── village ── */
  var built = [["hall", 390, 462, 1.2], ["tower", 700, 352, .95], ["prize", 900, 468, 1], ["smithy", 610, 690, 1], ["healer", 880, 690, .95], ["lumber", 300, 720, 1]], tool = "palisade", BN = Object.keys({ hall: 1, tower: 1, prize: 1, smithy: 1, healer: 1, lumber: 1, palisade: 1, light: 1 });
  var NAME = { hall: ["Mead hall", ""], tower: ["Watchtower", "Sven"], prize: ["Prize hall", "The Bell"], smithy: ["Smithy", "Hallbjörn"], healer: ["Healer", "Ása"], lumber: ["Lumber yard", "Gudrun"] }, TOP = { hall: 172, tower: 236, prize: 200, smithy: 150, healer: 130, lumber: 124, palisade: 100, light: 230 };
  add("village", "The village", {
    note: "Home is the only place with many lights. Pick a building, then click anywhere on the grass.",
    need: ["fjord", "mist"].concat(BN.map(function (n) { return "b_" + n; })),
    draw: function (x, t) { x.drawImage(m.fjord, 0, 0, W, H); built.slice().sort(function (a, b) { return a[2] - b[2]; }).forEach(function (b, i) { var w = 330 * b[3], h = w * 480 / 540; x.save(); x.translate(b[1], b[2] + 2); x.scale(1, .32); glow(x, 0, 0, w * .56, "4,5,6", .8); x.restore(); x.drawImage(m["b_" + b[0]], b[1] - w / 2, b[2] - h * GND, w, h); glow(x, b[1] + 6, b[2] - 12, w * .5 * flick(t, i), b[0] === "prize" ? "110,190,255" : "255,150,60", .34); }); mist(x, t, 40, .4, 260, 6); mist(x, t, 600, .22, 340, -8, 1); motes(x, t, 16); shade(x, 1600, 0, 1090, 0, .85); shade(x, 0, 0, 0, 170, .6); },
    html: function () {
      return '<div class="ground" data-ground></div>' + place("Home", "The night after the feast") + built.map(function (b) { return NAME[b[0]] ? '<span class="own" style="' + pos(b[1], b[2] - TOP[b[0]] * b[3]) + '"><b>' + NAME[b[0]][0] + "</b>" + (NAME[b[0]][1] ? "<i>" + NAME[b[0]][1] + "</i>" : "") + "</span>" : ""; }).join("") +
        '<div class="sheet" style="' + pos(1236, 96, 320) + '"><h2>Build</h2><p class="role">11 timber left. The ship needs it too.</p>' + [["palisade", "Palisade", 3, "Guards whoever lives beside it."], ["light", "Lighthouse", 5, "Shows where a wanted thing is."]].map(function (b) { return '<button type="button" class="choice" data-tool="' + b[0] + '" aria-pressed="' + (tool === b[0]) + '"><span><b>' + b[1] + '</b><small>' + b[3] + '</small></span><strong>' + ic("timber", 22) + b[2] + "</strong></button>"; }).join("") + '<div class="blk" style="margin-top:26px"><h3>Ása wants</h3><p>Seal fat, for the salve. Without it she gives less.</p></div></div><button class="btn go" data-go="captains" style="' + pos(1330, 812) + '">Set out</button>';
    },
    on: function (el) { $$("[data-tool]", el).forEach(function (b) { b.onclick = function () { tool = b.dataset.tool; show("village"); }; }); $("[data-ground]", el).onclick = function (e) { var r = $("#stage").getBoundingClientRect(), x = (e.clientX - r.left) / scale, y = (e.clientY - r.top) / scale; if (y < 300 || x > 1010 || x < 90) return say("The ground is no good there."); built.push([tool, x, y, tool === "light" ? .95 : 1]); if (built.length > 11) built.splice(6, 1); burst(x, y - 40, 24); show("village"); }; }
  });
  var GND = .8;

  /* ── washed home ── */
  add("home", "Washed home", {
    note: "Nobody dies in this game. The ship is lost, and the captain walks home.",
    need: ["home", "mist"],
    draw: function (x, t) { x.drawImage(m.home, 0, 0, W, H); mist(x, t, 270, .5, 260, 7); mist(x, t, 520, .22, 320, -9, 1); shade(x, 1600, 0, 820, 0, .92); shade(x, 1300, 0, 930, 0, .6); motes(x, t, 14); },
    html: function () { var li = function (q) { return "<li>" + ic(q[0], 24) + q[1] + "</li>"; }; return '<div class="sheet" style="' + pos(1000, 96, 560) + '"><h2 class="huge">The sea gave you back</h2><p class="lead">It kept the ship.</p><div class="two"><div><h3>Still yours</h3><ul>' + [["crew", "Crew levels"], ["home", "The village and its prizes"], ["silver", "Silver you left at home"], ["cargo", "Three things that washed ashore"]].map(li).join("") + '</ul></div><div class="gone"><h3>Lost</h3><ul>' + [["hull", "The ship and its upgrades"], ["crew", "Her specialists"], ["timber", "The cargo"], ["bell", "Any prize aboard"], ["silver", "All the silver aboard"]].map(li).join("") + '</ul></div></div><button class="btn" data-go="village" style="margin-top:38px">Walk home</button></div>'; }
  });

  /* ── the machine around it ── */
  function size() { var f = $("#frame"), dpr = Math.min(2, window.devicePixelRatio || 1); scale = f.clientWidth / W; f.style.height = H * scale + "px"; $("#stage").style.transform = "scale(" + scale + ")"; cv.width = Math.round(W * Math.min(1.25, Math.max(.6, scale * dpr))); cv.height = Math.round(cv.width * 9 / 16); }
  function say(t) { var e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(function () { e.classList.remove("on"); }, 3000); }
  function peek(id, b) { if (id && F && F.busy) return; /* never over a rolling die */ var e = $("#peek"); if (!id) { e.innerHTML = ""; return; } var r = b.getBoundingClientRect(), s = $("#stage").getBoundingClientRect(), x = (r.left + r.width / 2 - s.left) / scale; e.style.left = Math.min(1200, Math.max(22, x - 188)) + "px"; e.innerHTML = id === "captain" ? P.captain(cap, { open: 1, spent: F.used }) : P.card(id, { full: 1, cap: cap, at: F.at }); }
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
    ctx.setTransform(k, 0, 0, k, 0, 0); if (shake > .4 && !still) { ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake *= .88; }
    SC[now].draw(ctx, t, dt); sparks = sparks.filter(function (p) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 700 * dt; p.vx *= .985; ctx.globalAlpha = Math.max(0, Math.min(1, p.l * 2)); ctx.strokeStyle = p.c; ctx.lineWidth = p.r; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * .025, p.y - p.vy * .025); ctx.stroke(); return p.l > 0; }); ctx.globalAlpha = 1;
  }
  function boot() {
    cv = $("#scene"); ctx = cv.getContext("2d"); size(); $("#tabs").innerHTML = order.map(function (i) { return '<a href="#' + i + '">' + SC[i].name + "</a>"; }).join(""); var route = function () { var h = location.hash.slice(1); if (h === "battle" && F && F.down) fight(); show(SC[h] ? h : "title"); };
    addEventListener("hashchange", route); addEventListener("resize", function () { size(); frame(performance.now(), true); }); addEventListener("keydown", function (e) { if (e.target.tagName === "INPUT") return; if (e.key === "ArrowRight") go($("#next").hash.slice(1)); if (e.key === "ArrowLeft") go($("#prev").hash.slice(1)); });
    route(); requestAnimationFrame(frame);
  }
  boot(); window.Ash.fight = function () { return F; };
})();
