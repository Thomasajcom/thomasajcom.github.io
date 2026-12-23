/* Red Thread — every screen of the game, as a mock you can click through.
 * A screen has a woven scene behind (drawn on an 800 x 450 canvas, then sent
 * through the loom) and an interface in front (HTML on a 1600 x 900 stage).
 * This shows how the game looks. The rules live in gdd/gdd-data.js, and every
 * number, name and saga here is a placeholder.                                */
(function () {
  "use strict";
  var A = window.Art, S = window.Scenes, P = window.Parts, L = window.Loom, K = A.k, D = A.DYE, ic = S.icon;
  var W = 800, H = 450, $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var band = function (n, size, cols) { var b = L.band(n, Object.assign({ across: 1, size: size || 2 }, cols)); return "background:" + b.url + " 0 0/" + b.w + "px " + b.h + "px;height:" + b.h + "px"; };
  var pos = function (x, y, w, h) { return "left:" + x + "px;top:" + y + "px;" + (w ? "width:" + w + "px;" : "") + (h ? "height:" + h + "px;" : ""); };
  var cap = "thorgrim";

  /* ═══════════════════════════ the woven scene ═══════════════════════════ */
  function sea(x, y0, h, t, c, from) {
    var n = 9; x.fillStyle = c.sea[0]; x.fillRect(0, y0, W, h);
    for (var i = 0; i < n; i++) {
      var y = y0 + h * Math.pow((i + .35) / n, 1.55), L2 = 18 + i * 13, a = 1.4 + i * 1.15, ph = t * (3 + i * 2.2) * (i % 2 ? 1 : -1) + i * 37, k;
      x.beginPath(); x.moveTo(-L2, y + 200);
      for (k = -1; k * L2 < W + L2 * 2; k++) { var px = k * L2 + ((ph % L2) + L2) % L2 - L2; x.lineTo(px, y); x.quadraticCurveTo(px + L2 / 2, y + a * 2.1, px + L2, y); }
      x.lineTo(W + L2 * 2, y + 400); x.closePath(); x.fillStyle = c.sea[Math.min(5, Math.floor(i * .68))]; x.fill();
      if (i % 2 === 0) { x.save(); x.globalAlpha = .55; x.strokeStyle = c.crest; x.lineWidth = 1.1 + i * .16; x.beginPath(); for (k = -1; k * L2 < W + L2 * 2; k += 3) { px = k * L2 + ((ph % L2) + L2) % L2 - L2; x.moveTo(px, y); x.quadraticCurveTo(px + L2 / 2, y + a * 2.1, px + L2, y); } x.stroke(); x.restore(); }
    }
  }
  function glint(x, sx, y0, h, t, col) { x.fillStyle = col; for (var i = 0; i < 9; i++) { var w = 34 + i * 7 + 12 * Math.sin(t * 1.7 + i * 1.9); x.globalAlpha = .75 - i * .07; x.fillRect(sx - w / 2 + 5 * Math.sin(t + i), y0 + 4 + h * Math.pow(i / 9, 1.4), w, 2.2); } x.globalAlpha = 1; }
  function put(x, im, px, py, w, h, rot, ax, ay) { x.save(); x.translate(px + (ax === undefined ? w / 2 : ax), py + (ay === undefined ? h : ay)); x.rotate(rot || 0); x.drawImage(im, -(ax === undefined ? w / 2 : ax), -(ay === undefined ? h : ay), w, h); x.restore(); }
  /* tear holes in the cloth, in a ship's own coordinates */
  function tear(x, list, px, py, w, h, rot) { x.save(); x.translate(px + w / 2, py + h); x.rotate(rot || 0); x.translate(-w / 2, -h); x.scale(w / 640, h / 460); x.globalCompositeOperation = "destination-out"; list.forEach(function (q) { x.beginPath(); q.forEach(function (v, i) { x[i ? "lineTo" : "moveTo"](v[0], v[1]); }); x.fill(); }); x.restore(); }
  var HOLES = {
    sail: [[[232, 84], [292, 78], [300, 118], [276, 150], [250, 132], [226, 140]], [[356, 150], [420, 132], [452, 176], [430, 236], [392, 214], [366, 232], [348, 190]], [[180, 180], [236, 168], [262, 232], [214, 250], [176, 236]]],
    hull: [[[232, 318], [286, 310], [298, 340], [268, 364], [236, 352]], [[392, 322], [452, 314], [462, 346], [418, 372], [390, 356]], [[128, 300], [168, 316], [160, 352], [128, 336]]],
    cargo: [[[300, 288], [356, 284], [362, 312], [306, 316]], [[330, 300], [390, 296], [392, 330], [336, 332]]]
  };
  function skySvg(t, sx, au) { return K.svg(1600, 300, S.sky(t, 1600, 300, sx, au)); }
  function flags(x, im) { x.drawImage(im, 0, 0, W, 152); }

  /* ════════════════════════════ the screens ════════════════════════════ */
  var SC = {}, order = [];
  function add(id, name, o) { o.id = id; o.name = name; SC[id] = o; order.push(id); }
  var go = function (id) { location.hash = id; };
  var state = { wrong: 0, act: 1, prize: .12, aboard: false };

  /* ── title ── */
  add("title", "Title", {
    note: "The wake is the red thread. It is you, and it runs through every other screen: the route you sailed, your ship’s health, the card you are about to play.",
    pics: { sky: [function () { return skySvg("dusk", 1180); }, 800, 150], ship: [function () { return K.svg(640, 460, A.ship(A.SHIPS.you)); }, 640, 460] },
    draw: function (x, t, m) {
      var c = S.SKY.dusk; x.save(); x.scale(1, 1.42); flags(x, m.sky); x.restore(); sea(x, 214, 240, t, c); glint(x, 590, 214, 120, t, "#FFD98A");
      var bob = Math.sin(t * 1.2) * 3, rot = Math.sin(t * .9) * .022;
      put(x, m.ship, 408, 92 + bob, 380, 273, rot);
      x.fillStyle = c.sea[3]; x.beginPath(); x.moveTo(-20, 356); for (i = 0; i < 26; i++) x.quadraticCurveTo(-4 + i * 32, 346 + bob * .4 + Math.sin(t + i) * 1.5, 12 + i * 32, 354); x.lineTo(820, 392); for (i = 0; i < 12; i++) x.quadraticCurveTo(784 - i * 72, 384 + Math.sin(t * .8 + i) * 2, 748 - i * 72, 392); x.lineTo(-20, 392); x.fill();
      x.strokeStyle = D.red; x.lineWidth = 5; x.beginPath(); x.moveTo(-10, 372); for (var i = 0; i <= 40; i++) { var u = i / 40; x.lineTo(u * 446, 372 - 30 * u + Math.sin(u * 9 - t * 1.4) * 9 * (1 - u * .8)); } x.stroke();
      x.font = "104px Stave"; x.fillStyle = "#1B1634"; x.fillText("Viking", 41, 112); x.fillText("Voyage", 41, 203); x.fillStyle = D.fleece; x.fillText("Viking", 37, 108); x.fillText("Voyage", 37, 199);
      x.fillStyle = D.fleece; [[330, 60, 1], [372, 84, .7], [724, 46, .9]].forEach(function (g, n) { var f = Math.sin(t * 5 + n * 2) * 4 * g[2]; x.beginPath(); x.moveTo(g[0] - 13 * g[2], g[1] - f); x.lineTo(g[0], g[1]); x.lineTo(g[0] + 13 * g[2], g[1] - f); x.lineTo(g[0], g[1] + 4 * g[2]); x.fill(); });
    },
    html: function () { return '<div style="' + pos(76, 560, 380) + 'display:grid;gap:14px"><button class="btn go" data-go="map">Sail on</button><button class="btn" data-go="captains">Set out again</button><button class="btn" data-go="village">The village</button><button class="btn" data-go="settings">Settings</button></div>'; }
  });

  /* ── captain select ── */
  add("captains", "Captains", {
    note: "A captain you have not met is cloth that is not woven yet. Each captain’s own trade carries the red thread: a harpoon line, a sailmaker’s needle, a skald’s words.",
    back: "#1D3038",
    html: function () {
      var k = P.CAPS[cap], his = cap === "thora" ? "Her" : "His", plays = { thorgrim: ["ram", "hew", "stones"], thora: ["rigging", "marked", "burn"], eirikur: ["warcry", "terms", "rouse"] }[cap];
      return '<h1 class="big" style="' + pos(52, 34) + '">Who sails?</h1>' + ["thorgrim", "thora", "eirikur"].map(function (c, i) {
        var lock = c === "eirikur", on = c === cap;
        return '<button type="button" class="hang' + (on ? " on" : "") + '" data-cap="' + c + '" style="' + pos(52 + i * 350, on ? 116 : 136, 326) + '">' + P.pic((lock ? "ghost:" : "cap:") + c, 326, 456, { thread: 2.4, bare: "#B9B5A6" }) + '<span class="plate"><b>' + (lock ? "Not woven yet" : P.CAPS[c].n) + "</b>" + (lock ? "Finish more expeditions to meet him" : P.CAPS[c].role) + "</span></button>";
      }).join("") + '<div class="panel" style="' + pos(1118, 116, 430, 700) + 'padding:28px 30px;display:flex;flex-direction:column;gap:14px"><div><h2 style="font-size:34px;line-height:1.05">' + k.n + '</h2><p class="soft">' + k.role + ". " + k.wins + '.</p></div><p style="font-size:21px;line-height:1.3">' + k.how + "</p>" +
        '<div style="display:flex;gap:8px">' + plays.map(function (c) { return P.pic("card:" + c, 118, 66, { thread: 1.8 }); }).join("") + "</div>" + P.stats(k) + '<p><b>' + k.ab + ".</b> " + k.prose + "</p><p><b>" + k.pas + ".</b> " + k.pt + '</p><div style="margin-top:auto;display:grid;gap:12px"><button class="btn" data-say="The deck builder uses the same cards as everywhere else, laid out by group.">' + his + ' deck</button><button class="btn go" data-go="saga">Choose a saga</button></div></div>';
    },
    on: function (el) { $$("[data-cap]", el).forEach(function (b) { b.onclick = function () { if (b.dataset.cap === "eirikur") return say("Eirikur arrives after a number of finished expeditions, won or lost."); cap = b.dataset.cap; show("captains"); }; }); }
  });

  /* ── saga select ── */
  add("saga", "Choose a saga", {
    note: "Each saga is a hanging in your hall. The boon is shown. The drawback is not. The bell is only the example the design document uses, and the other two are still to be designed.",
    back: "#33221F",
    html: function () {
      var warp = "background:repeating-linear-gradient(90deg,#A59F8E 0 3px,transparent 3px 9px),#17110F";
      return '<h1 class="big" style="' + pos(52, 34) + '">Which saga?</h1><button class="saga on" type="button" data-go="map" style="' + pos(52, 118, 640) + '">' + P.pic("saga:bell", 640, 420, { thread: 3 }) + '<span class="sagatxt"><b>The Bell</b><span>It has not been rung since the monks left. Whoever carries it is heard long before they are seen.</span><span class="row"><span class="chip">' + ic("cha", 15) + 'Boon: every enemy hears you coming</span><span class="chip">' + ic("raven", 15) + "Drawback: nobody will say</span></span></span></button>" +
        [["Second saga", 730], ["Third saga", 1150]].map(function (q) { return '<div class="saga" style="' + pos(q[1], 118, 390) + '"><div style="height:420px;' + warp + '"></div><span class="sagatxt"><b>' + q[0] + "</b><span>Still to be designed.</span></span></div>"; }).join("") +
        '<p class="soft" style="' + pos(730, 770, 800) + '">How hard a saga is never changes with the order you sail them in. Bring all three prizes home, and the last saga opens.</p>';
    }
  });

  /* ── route map ── */
  var N = [["home", 118, 690, "Home"], ["raider", 270, 580, "Raiders", 1], ["event", 280, 740, "Encounter"], ["port", 420, 660, "Port"], ["archer", 410, 505, "Archers", 1], ["wreck", 562, 590, "Wreck"], ["raider", 590, 726, "Raiders", 1], ["elite", 712, 470, "Elite raiders", 2], ["storm", 742, 640, "Storm"], ["port", 862, 390, "Port"], ["event", 890, 556, "Encounter"], ["archer", 1010, 300, "Archers", 1], ["raider", 1040, 470, "Raiders", 1], ["raid", 1064, 640, "Small coastal raid", 2], ["port", 1180, 370, "Port"], ["myth", 1204, 550, "Mythic encounter"], ["rival", 1308, 270, "Rival crew", 2], ["raider", 1330, 440, "Raiders", 2], ["prize", 1476, 300, "The raid"]];
  var E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [2, 6], [3, 5], [4, 5], [3, 6], [5, 7], [5, 8], [6, 8], [7, 9], [7, 10], [8, 10], [9, 11], [9, 12], [10, 12], [10, 13], [11, 14], [12, 14], [12, 15], [13, 15], [14, 16], [14, 17], [15, 17], [16, 18], [17, 18]];
  var ICON = { home: "home", raider: "weapons", archer: "dex", elite: "weapons", event: "event", port: "port", wreck: "wreck", storm: "storm", raid: "raid", myth: "myth", rival: "rival", prize: "myth" }, sailed = [0, 1, 3, 5], next = [7, 8];
  var curve = function (a, b) { var p = N[a], q = N[b], mx = (p[1] + q[1]) / 2; return [p[1], p[2], mx, p[2] + (q[2] - p[2]) * .1, mx, q[2] - (q[2] - p[2]) * .1, q[1], q[2]]; };
  add("map", "Route map", {
    wrong: function () { return state.act === 2 ? .13 : 0; },
    note: "Your route is sewn as you sail it. You see what kind of stop lies ahead and how dangerous it is, not what happens there. After the raid, raven cloth follows you home.",
    pics: { land: [function () { var s = S.waves(1600, 0, 900, "#2F6283", "#4A7E9C", 74), p = K.p, i; s += p("M-10,900 L-10,520 Q60,540 96,600 Q160,630 150,700 Q200,760 170,820 Q240,860 230,910Z", "#5F8250") + p("M-10,900 L-10,610 Q60,640 90,690 Q120,760 96,820 Q160,870 150,910Z", "#46653C") + p("M1610,-10 L1290,-10 Q1300,60 1380,90 Q1400,170 1480,190 Q1560,230 1540,320 Q1570,420 1610,430Z", "#8E9A92") + p("M1610,-10 L1400,-10 Q1420,60 1490,100 Q1540,170 1590,200 L1610,300Z", "#E9EEEA") + p("M560,-10 Q600,70 720,80 Q820,120 930,70 Q1010,80 1040,-10Z", "#5F8250") + p("M640,-10 Q700,50 800,48 Q900,60 960,-10Z", "#46653C") + p("M1090,910 Q1120,820 1230,800 Q1340,760 1430,820 Q1540,850 1560,910Z", "#5F8250") + p("M1180,910 Q1240,850 1330,850 Q1420,860 1460,910Z", "#46653C"); [[330, 420, 40], [660, 300, 54], [520, 400, 28], [960, 760, 44], [1160, 180, 34]].forEach(function (q) { s += K.g([q[0] - q[2], q[1] + 14, q[0] - q[2] * .4, q[1] - q[2] * .5, q[0] + q[2] * .2, q[1] - q[2] * .2, q[0] + q[2] * .6, q[1] - q[2] * .6, q[0] + q[2], q[1] + 14].join(" "), "#6F7D80") + K.g([q[0] + q[2] * .2, q[1] - q[2] * .2, q[0] + q[2] * .6, q[1] - q[2] * .6, q[0] + q[2], q[1] + 14, q[0] + q[2] * .1, q[1] + 14].join(" "), "#45545B"); }); s += K.at(300, 170, .3, A.ship(Object.assign({}, A.SHIPS.monks))); for (i = 0; i < 5; i++) s += p("M" + (980 + i * 26) + "," + (842 - i * 4) + " q14,-34 30,0 q-14,-14 -30,0Z", "#1F435B"); return K.svg(1600, 900, s); }, 800, 450] },
    draw: function (x, t, m) {
      x.drawImage(m.land, 0, 0); x.save(); x.scale(.5, .5); x.lineCap = "butt";
      E.forEach(function (e) { var c = curve(e[0], e[1]), i = sailed.indexOf(e[0]), done = i >= 0 && sailed[i + 1] === e[1]; x.beginPath(); x.moveTo(c[0], c[1]); x.bezierCurveTo(c[2], c[3], c[4], c[5], c[6], c[7]); if (state.act === 2) { x.strokeStyle = D.red; x.lineWidth = 0; return; } x.strokeStyle = done ? "#5C1510" : "#DCE7E0"; x.lineWidth = done ? 16 : 6; x.setLineDash(done ? [] : [12, 14]); x.stroke(); if (done) { x.strokeStyle = D.red; x.lineWidth = 10; x.stroke(); } });
      if (state.act === 1) { x.setLineDash([]); x.strokeStyle = D.red; x.lineWidth = 6; x.beginPath(); x.moveTo(562, 590); x.quadraticCurveTo(620 + Math.sin(t) * 8, 540, 640, 566 + Math.cos(t * 1.3) * 8); x.stroke(); }
      else {
        var path = [[1476, 300], [1330, 440], [1204, 550], [1010, 620]]; x.setLineDash([]);
        [["#5C1510", 16], [D.red, 10]].forEach(function (s) { x.strokeStyle = s[0]; x.lineWidth = s[1]; x.beginPath(); x.moveTo(1476, 300); x.bezierCurveTo(1400, 320, 1390, 420, 1330, 440); x.bezierCurveTo(1270, 460, 1270, 540, 1204, 550); x.bezierCurveTo(1120, 560, 1080, 620, 1010, 620); x.stroke(); });
        x.strokeStyle = "#DCE7E0"; x.lineWidth = 6; x.setLineDash([12, 14]); [[1010, 620, 820, 540], [1010, 620, 800, 720], [820, 540, 600, 600], [800, 720, 600, 600], [600, 600, 400, 660], [400, 660, 118, 690]].forEach(function (s) { x.beginPath(); x.moveTo(s[0], s[1]); x.quadraticCurveTo((s[0] + s[2]) / 2, s[1] - 20, s[2], s[3]); x.stroke(); });
        /* raven cloth, closing in behind */
        x.setLineDash([]); x.fillStyle = D.raven; x.beginPath(); x.moveTo(1600, -10); x.lineTo(1340, -10); for (var i = 0; i <= 18; i++) { var y = i * 52, k = i % 2 ? 26 : -26; x.lineTo(1330 - 90 * Math.sin(i / 18 * 3) + k + Math.sin(t * 1.1 + i) * 9, y); } x.lineTo(1600, 910); x.fill();
        x.fillStyle = "#2B363C"; for (i = 0; i < 9; i++) { x.beginPath(); y = 40 + i * 98; x.moveTo(1420 + (i % 3) * 40, y); x.lineTo(1452 + (i % 3) * 40, y - 14); x.lineTo(1484 + (i % 3) * 40, y + 6); x.lineTo(1450 + (i % 3) * 40, y + 6); x.fill(); }
      }
      x.restore();
    },
    html: function () {
      var top = '<div class="strip"><b>' + (state.act === 1 ? "The outward leg" : "The way home") + "</b><span>" + (state.act === 1 ? "The raid is still some way off. You know it is coming." : "They have found out who took the bell.") + '</span><span class="sp"></span><button class="btn sm" data-act="1"' + (state.act === 1 ? " disabled" : "") + '>Before the raid</button><button class="btn sm" data-act="2"' + (state.act === 2 ? " disabled" : "") + ">After the raid</button></div>";
      var nodes = state.act === 1 ? N.map(function (n, i) { var s = i === 5 ? "here" : sailed.indexOf(i) >= 0 ? "done" : next.indexOf(i) >= 0 ? "next" : "far"; return '<button type="button" class="node ' + s + (n[0] === "elite" ? " elite" : "") + (n[0] === "prize" ? " prize" : "") + '" style="' + pos(n[1], n[2]) + '"' + (s === "next" ? ' data-go="battle"' : ' tabindex="-1"') + "><i></i>" + ic(ICON[n[0]], n[0] === "prize" ? 34 : 24) + '<span class="lab">' + (i === 5 ? "You are here" : n[3]) + (n[4] ? '<small aria-label="danger ' + n[4] + ' of 3">' + [1, 2, 3].map(function (k) { return '<u class="' + (k <= n[4] ? "on" : "") + '"></u>'; }).join("") + "</small>" : "") + "</span></button>"; }).join("")
        : [["done", 1476, 300, "myth", "The raid"], ["done", 1330, 440, "weapons", ""], ["done", 1204, 550, "storm", ""], ["here", 1010, 620, "event", "You are here"], ["next", 820, 540, "port", "The haven"], ["next", 800, 720, "weapons", "Hunters"], ["far", 600, 600, "myth", "Mythic encounter"], ["far prize", 400, 660, "weapons", "The final battle"], ["done", 118, 690, "home", "Home"]].map(function (n) { return '<button type="button" class="node ' + n[0] + '" style="' + pos(n[1], n[2]) + '"' + (n[0] === "next" ? ' data-go="' + (n[3] === "port" ? "port" : "battle") + '"' : ' tabindex="-1"') + "><i></i>" + ic(n[3], 24) + (n[4] ? '<span class="lab">' + n[4] + "</span>" : "") + "</button>"; }).join("") + '<span class="tag" style="' + pos(1180, 96) + '">' + ic("raven", 22) + "<b>The abbot’s men</b> one stop behind</span>";
      return top + nodes + '<div class="foot"><span class="kv">' + ic("hull", 24) + P.bar(31, 40, 0, 230) + "31 of 40</span><span class=\"kv\">" + ic("silver", 24) + "45 silver</span><span class=\"kv\">" + ic("timber", 24) + '4 timber</span><span class="kv hold" aria-label="Hold: 4 of 6 full">' + ic("cargo", 24) + [1, 1, 1, 1, 0, 0].map(function (f) { return '<i class="' + (f ? "f" : "") + '"></i>'; }).join("") + '</span><span class="sp"></span>' + ["shipwright", "navigator", "bowmaster"].map(function (f) { return P.face(f, 54); }).join("") + '<button class="btn sm" data-say="The deck, laid out by group.">' + ic("deck", 20) + "18 cards</button></div>";
    },
    on: function (el) { $$("[data-act]", el).forEach(function (b) { b.onclick = function () { state.act = +b.dataset.act; show("map"); }; }); }
  });

  /* ── battle ── */
  var F = null;
  function newFight() { F = { range: 0, at: "close", e: { hull: 41, sail: 28, weapons: 11, crew: 28, cargo: 12 }, max: { hull: 56, sail: 28, weapons: 16, crew: 28, cargo: 12 }, me: { hull: 31, sail: 9, weapons: 10, crew: 10, cargo: 8 }, mm: { hull: 40, sail: 14, weapons: 10, crew: 10, cargo: 8 }, en: 3, block: 0, turn: 0, timber: 4, used: 0, sel: null, shake: 0, sink: 0, hands: { thorgrim: [["ram", "hew", "shieldwall", "caulk", "junk"], ["rake", "stones", "lash", "hew", "volley"]], thora: [["rigging", "marked", "shieldwall", "burn", "junk"], ["arrows", "volley", "fallaway", "caulk", "rigging"]] }[cap] || [], msg: "" }; F.hand = F.hands[0].slice(); }
  var INTENT = [["Axes Over the Rail", 6, "hull"], ["Shield-Rush", 4, "crew"], ["Hack the Rigging", 5, "sail"]];
  var lvl = function (v, m) { return v <= 0 ? "out" : v / m < .7 ? "hurt" : ""; };
  var MK = { sail: [330, 150], crew: [196, 262], weapons: [470, 236], cargo: [384, 316], hull: [262, 356] };
  function shipBox() { var r = F.range; return { x: 862 + 120 * r, y: 128 + 52 * r + F.sink * 160, w: 608 - 290 * r, h: 437 - 208 * r }; }
  function markPos(a) { var b = shipBox(), q = MK[a], i = ["sail", "weapons", "crew", "cargo", "hull"].indexOf(a), cx = b.x + q[0] / 640 * b.w, cy = b.y + q[1] / 460 * b.h, fx = b.x + b.w / 2 + 44 + (i - 2) * 90, fy = b.y + b.h + 12; return [cx + (fx - cx) * F.range, cy + (fy - cy) * F.range]; }
  add("battle", "Battle", {
    wrong: function () { return state.aboard ? .28 : 0; },
    note: "Click a card, then a mark on their ship. Damage tears the cloth down to bare warp. The gold stitches along a card are the twenty faces of the die: gold ones land the bonus.",
    pics: { sky: [function () { return skySvg("morning", 1180); }, 800, 150], foe: [function () { return K.svg(640, 460, A.ship(A.SHIPS.reavers)); }, 640, 460], deck: [function () { return K.svg(1600, 660, S.deck(), "0 -100 1600 660"); }, 800, 330], sail: [function () { return K.svg(620, 420, S.mySail()); }, 620, 420] },
    init: function () { if (!F) newFight(); },
    draw: function (x, t, m) {
      var c = S.SKY.morning, b = shipBox(), bob = Math.sin(t * 1.3) * 2, rot = Math.sin(t * 1.05) * .014 + F.sink * .35; F.shake *= .88; F.range += ((F.at === "far" ? 1 : 0) - F.range) * .09;
      flags(x, m.sky); sea(x, 149, 310, t, c); glint(x, 590, 150, 90, t, "#FBF1CC");
      var X = b.x / 2 + Math.sin(t * 60) * F.shake, Y = b.y / 2 + bob; x.save(); if (F.sink) { x.beginPath(); x.rect(0, 0, W, 292); x.clip(); } put(x, m.foe, X, Y, b.w / 2, b.h / 2, rot);
      ["sail", "hull", "cargo"].forEach(function (a) { var s = lvl(F.e[a], F.max[a]); if (s) tear(x, HOLES[a].slice(0, s === "out" ? 3 : 1), X, Y, b.w / 2, b.h / 2, rot); }); x.restore();
      x.fillStyle = c.sea[2]; x.globalAlpha = .9; x.beginPath(); var wy = 128 / 2 + 437 / 2 * .93 + (52 / 2 - 208 / 2 * .93) * F.range, w0 = b.x / 2 + 10, k; x.moveTo(w0, wy + 14); for (k = 0; k < 14; k++) x.quadraticCurveTo(w0 + (k + .5) * (b.w / 28), wy - 1 + Math.sin(t * 2 + k) * 1.5, w0 + (k + 1) * (b.w / 28), wy + 3); x.lineTo(w0 + b.w / 2, wy + 14); x.fill(); x.globalAlpha = 1;
      var by = Math.sin(t * 1.1 + 1) * 1.6; put(x, m.deck, 0, 146 + by, 800, 330, Math.sin(t * .8) * .004); x.fillStyle = "#64452B"; x.fillRect(396, -4, 9, 334 + by); x.fillStyle = "#8A6340"; x.fillRect(396, -4, 3.500, 334 + by);
      x.drawImage(m.sail, 114, 14 + by * .5, 310, 210);
      if (lvl(F.me.sail, F.mm.sail)) { x.save(); x.globalCompositeOperation = "destination-out"; x.beginPath(); [[176, 60], [214, 56], [226, 92], [208, 126], [190, 104], [172, 112]].forEach(function (v, i) { x[i ? "lineTo" : "moveTo"](v[0], v[1] + by * .5); }); x.fill(); if (F.me.sail <= 0) { x.beginPath(); [[270, 70], [330, 66], [344, 118], [310, 160], [286, 132]].forEach(function (v, i) { x[i ? "lineTo" : "moveTo"](v[0], v[1]); }); x.fill(); } x.restore(); }
      place();
    },
    html: function () {
      var it = INTENT[F.turn % 3], sel = F.sel;
      var tl = [["me", cap, "You"], ["foe", "raider", ""], ["me", cap, ""], ["foe", "raider", ""], ["me", cap, ""], ["foe", "raider", ""]];
      var h = '<div class="strip"><b>Skerries</b><span>Morning, little wind</span><span class="sp"></span><span class="line" aria-label="Turn order">' + tl.map(function (q, i) { return '<span class="tok' + (i ? "" : " now") + '">' + P.face(q[1], i ? 40 : 52, q[0], q[0] === "me" ? "me" : "head") + "</span>"; }).join("") + '</span><span class="sp"></span><button class="btn sm" data-range>' + (F.at === "close" ? "See it at Far" : "See it at Close") + '</button><button class="btn sm" data-aboard aria-pressed="' + state.aboard + '">With the prize aboard</button><button class="btn sm sq" aria-label="Log" data-say="The log names what happened, and to whom.">' + ic("log", 20) + '</button><button class="btn sm sq" aria-label="Settings" data-go="settings">' + ic("gear", 20) + "</button></div>";
      h += '<div class="foebox" style="' + pos(872, 78, 560) + '"><span><b>Skerry Reavers</b><br>Raiders. They leave when disarmed.</span><span>' + P.bar(F.e.hull, F.max.hull, 1, 220) + "Hull " + Math.max(0, F.e.hull) + " of " + F.max.hull + "</span></div>";
      h += '<span class="tag" id="intent" style="' + pos(1190, 154) + '">' + ic("raven", 22) + "<b>" + it[0] + "</b> " + Math.max(0, it[1] - F.block) + " to your " + P.AREA[it[2]] + "</span>";
      h += '<svg class="threads" viewBox="0 0 1600 900" aria-hidden="true"><path id="thFoe" fill="none" stroke="#12181C" stroke-width="5" stroke-dasharray="12 8"/><path id="thMe" fill="none" stroke="#E2432F" stroke-width="5"/></svg>';
      ["sail", "weapons", "crew", "cargo", "hull"].forEach(function (a) { h += P.mark(a, (lvl(F.e[a], F.max[a])) + (sel && canHit(a) ? " aim" : ""), 1, { tag: "button", n: Math.max(0, F.e[a]) }).replace("data-area", "data-foe"); });
      [["sail", 548, 176], ["crew", 612, 498], ["cargo", 800, 520], ["weapons", 958, 498], ["hull", 506, 566]].forEach(function (q) { h += P.mark(q[0], lvl(F.me[q[0]], F.mm[q[0]]), 0, { style: pos(q[1] - 23, q[2] - 23), n: q[0] === "hull" ? undefined : F.me[q[0]] }); });
      h += '<div class="crew" style="' + pos(24, 90) + '">' + [["shipwright", "Birni Adze-Hand", "hull"], ["bowmaster", "Sigrún Bow-Hand", "weapons"], ["navigator", "Hjalmar Grey-Eye", "sail"]].map(function (q) { return "<div>" + P.face(q[0], 64) + "<span>" + q[1] + "<br><i>" + ic(q[2], 14) + P.AREA[q[2]] + "</i></span></div>"; }).join("") + "</div>";
      h += '<div class="mine" style="' + pos(24, 540, 252) + '"><b>Your ship</b><span>' + (F.block ? "Blocks " + F.block + " · " : "") + ic("timber", 18) + F.timber + "</span>" + P.bar(F.me.hull, F.mm.hull, 0, 252) + "<small>Hull " + F.me.hull + " of " + F.mm.hull + "</small></div>";
      h += '<button type="button" class="capbtn" data-capcard style="' + pos(24, 622) + '" aria-label="Use ' + P.CAPS[cap].ab + '">' + P.captain(cap, { spent: F.used, curse: "Strength dulled" }) + "</button>";
      h += '<div style="' + pos(296, 624) + 'display:grid;gap:10px;transform:scale(.93);transform-origin:0 0">' + P.item("pitch") + P.item("draught") + "</div>";
      h += '<div class="hand">' + F.hand.map(function (id, i) { if (!id) return '<span class="gone"></span>'; if (id === "junk") return P.card("junk"); var k = P.C[id], dead = k.only && k.only !== F.at ? "range" : ""; return '<span class="slot' + (sel === i ? " up" : "") + '">' + P.card(id, { cap: cap, at: F.at, tag: "button", dead: dead }).replace("data-card", 'data-i="' + i + '" data-card') + "</span>"; }).join("") + "</div>";
      h += '<div class="right"><div class="beads" aria-label="' + F.en + ' energy left">' + [0, 1, 2].map(function (i) { return '<span class="bead' + (i < F.en ? "" : " off") + '" style="--s:38px"></span>'; }).join("") + '</div><div class="piles"><span><i></i>12<small>to draw</small></span><span><i></i>7<small>used</small></span></div><button class="btn go" data-end>End turn</button></div>';
      return h + '<div class="msg" role="status">' + F.msg + "</div>";
    },
    on: function (el) {
      $("[data-range]", el).onclick = function () { F.at = F.at === "close" ? "far" : "close"; F.sel = null; show("battle"); };
      $("[data-aboard]", el).onclick = function () { state.aboard = !state.aboard; show("battle"); };
      $("[data-end]", el).onclick = function () { var it = INTENT[F.turn % 3], d = Math.max(0, it[1] - F.block); F.me[it[2]] = Math.max(0, F.me[it[2]] - d); F.msg = it[0] + ": <b>" + d + "</b> to your " + P.AREA[it[2]] + "."; F.turn++; F.en = 3; F.block = 0; F.used = 0; F.sel = null; F.hand = F.hands[F.turn % 2].slice(); show("battle"); };
      $("[data-capcard]", el).onclick = function () { if (F.used) return; if (F.en < 2) return say("Not enough energy left this turn."); F.en -= 2; F.used = 1; var k = P.CAPS[cap], a = cap === "thora" ? "weapons" : "hull", n = cap === "thora" ? 5 : F.at === "far" ? 4 : 7; if (cap === "thorgrim") F.at = "close"; hit(a, n); F.msg = "<b>" + k.ab + ".</b> " + n + " to their " + P.AREA[a] + "."; show("battle"); };
      var cb = $("[data-capcard]", el), ct; cb.onmouseenter = function () { ct = setTimeout(function () { peek("captain", 118); }, 650); }; cb.onmouseleave = function () { clearTimeout(ct); peek(); };
      $$(".hand [data-i]", el).forEach(function (b) {
        var i = +b.dataset.i, id = F.hand[i], k = P.C[id], timer;
        b.onclick = function () { clearTimeout(timer); peek(); if (k.only && k.only !== F.at) return say("This card only works at " + k.only[0].toUpperCase() + k.only.slice(1) + "."); if (k.c > F.en) return say("Not enough energy left this turn."); if (!k.hit) return play(i, null); F.sel = F.sel === i ? null : i; show("battle"); };
        b.onmouseenter = function () { timer = setTimeout(function () { peek(id, 404 + i * 196); }, 650); }; b.onmouseleave = function () { clearTimeout(timer); peek(); };
      });
      $$("[data-foe]", el).forEach(function (b) { b.onclick = function () { if (F.sel === null) return say("Pick a card first."); if (canHit(b.dataset.foe)) play(F.sel, b.dataset.foe); else say("That card names the area it hits: " + P.AREA[P.C[F.hand[F.sel]].hit[0]] + "."); }; });
      $$(".item", el).forEach(function (b) { b.onclick = function () { if (F.en < 1) return say("Not enough energy left this turn."); F.en--; if (b.dataset.item === "pitch") { hit("hull", 6); F.msg = "The pitch catches. <b>6</b> to their Hull."; } else F.msg = "The draught goes round the benches."; show("battle"); }; });
      place();
    }
  });
  function canHit(a) { var k = P.C[F.hand[F.sel]]; return k && k.hit && (k.hit[0] === a || k.hit[0] === "any" || (k.move === "close" && k.hit[0] === a)); }
  function hit(a, n) { if (F.down) return; F.e[a] = Math.max(0, F.e[a] - n); F.shake = 5; if (F.e.hull <= 0) sink(); }
  function sink() { var f = F, s = setInterval(function () { f.sink += .02; if (f.sink >= 1) { clearInterval(s); if (F === f) F = null; if (now === "battle") go("reward"); } }, 40); f.down = 1; }
  function play(i, a) {
    var id = F.hand[i], k = P.C[id], n = P.odds(P.CAPS[cap].st[k.s] + (k.best === F.at ? 2 : 0)), roll = 1 + Math.floor(Math.random() * 20), land = roll > 20 - n;
    F.sel = null; var b = $('.hand [data-i="' + i + '"] .hem'), st = b ? b.children : [], step = 0, end = still ? 0 : 14;
    $$(".hand button,[data-end]").forEach(function (q) { q.disabled = true; });
    (function tick() {
      [].forEach.call(st, function (e, j) { e.classList.toggle("hit", j === (step >= end ? roll : 1 + Math.floor(Math.random() * 20)) - 1); });
      if (step++ < end) return setTimeout(tick, 45);
      setTimeout(function () {
        if (!F) return; F.en -= k.c; F.hand[i] = null; if (k.move) F.at = k.move; if (k.block) F.block += k.block; if (k.mend) { F.me.hull = Math.min(F.mm.hull, F.me.hull + k.mend); F.timber = Math.max(0, F.timber - 2); }
        F.msg = "<b>" + k.t + ".</b> Rolled " + roll + ". " + (land ? "The bonus lands: " + k.bonus : "No bonus this time. The card still did its work."); if (a) hit(a, k.hit[1] + (land && /^<b>\+/.test(k.bonus) ? +k.bonus.match(/\d+/)[0] : 0)); show("battle");
      }, still ? 0 : 420);
    })();
  }
  function place() {
    if (now !== "battle" || !F) return;
    $$("[data-foe]").forEach(function (b) { var p = markPos(b.dataset.foe); b.style.transform = "translate(" + (p[0] - 23).toFixed(1) + "px," + (p[1] - 23).toFixed(1) + "px)"; });
    var it = INTENT[F.turn % 3][2], own = $('.mark:not(.foe)[data-area="' + it + '"]'), f = $("#thFoe"), m = $("#thMe"); if (!own || !f) return;
    var ox = parseFloat(own.style.left) + 23, oy = parseFloat(own.style.top) + 23; f.setAttribute("d", "M1210,196 Q" + (ox + 1210) / 2 + "," + (oy + 40) + " " + (ox + 24) + "," + (oy - 14));
    if (F.sel !== null && P.C[F.hand[F.sel]]) { var a = P.C[F.hand[F.sel]].hit[0]; if (a === "any") a = "hull"; var p = markPos(a), sx = 404 + F.sel * 196 + 94; m.setAttribute("d", "M" + sx + ",610 C" + sx + ",480 " + p[0] + "," + (p[1] + 170) + " " + p[0] + "," + (p[1] + 28)); } else m.setAttribute("d", "");
  }
  function peek(id, x) { var e = $("#peek"); if (!id) { e.innerHTML = ""; return; } e.style.left = Math.min(1210, Math.max(20, x - 94)) + "px"; e.innerHTML = id === "captain" ? P.captain(cap, { open: 1, curse: "Strength dulled", spent: F.used }) : P.card(id, { full: 1, cap: cap, at: F.at }); P.weave(e); }

  /* ── reward ── */
  add("reward", "Reward", {
    note: "Two directions, and you may take neither. A card reward looks exactly like the card you will be holding.",
    pics: { sky: [function () { return skySvg("morning", 1180); }, 800, 150], deck: [function () { return K.svg(1600, 660, S.deck(), "0 -100 1600 660"); }, 800, 330] },
    draw: function (x, t, m) { var c = S.SKY.morning; flags(x, m.sky); sea(x, 149, 310, t, c); glint(x, 590, 150, 90, t, "#FBF1CC"); x.fillStyle = D.walnut2; [[500, 196, 40, .2], [566, 210, 28, -.3], [610, 192, 34, .1], [470, 226, 22, .5]].forEach(function (q, i) { x.save(); x.translate(q[0], q[1] + Math.sin(t * 1.6 + i) * 2); x.rotate(q[3] + Math.sin(t + i) * .06); x.fillRect(-q[2] / 2, -3, q[2], 6); x.restore(); }); put(x, m.deck, 0, 146 + Math.sin(t * 1.1) * 1.6, 800, 330, 0); },
    html: function () { return '<h1 class="big ink" style="' + pos(250, 46) + '">The Reavers are gone</h1><div class="panel" style="' + pos(52, 300, 760, 520) + '"><h2>Learn from it</h2><p class="soft">Take one card into your deck.</p><div style="display:flex;gap:30px;margin-top:28px;justify-content:center">' + (cap === "thora" ? ["arrows", "fallaway", "burn"] : ["rake", "stones", "lash"]).map(function (c) { return P.card(c, { cap: cap, tag: "button" }); }).join("") + '</div></div><div class="panel" style="' + pos(842, 300, 706, 520) + 'display:flex;flex-direction:column"><h2>Empty their hold</h2><p class="soft">Two of your six places in the hold are free.</p><div class="loot"><span>' + ic("timber", 54) + "<b>3</b>timber</span><span>" + ic("silver", 54) + "<b>18</b>silver</span><span>" + ic("cargo", 54) + "<b>1</b>trade goods</span></div><button class=\"btn\" data-go=\"map\" style=\"margin-top:auto\">Take the hold</button></div><div style=\"" + pos(1180, 838, 368) + 'text-align:right"><button class="btn sm" data-go="map">Take nothing and sail on</button></div>'; },
    on: function (el) { $$(".card", el).forEach(function (b) { b.onclick = function () { go("map"); }; }); }
  });

  /* ── mythic encounter ── */
  add("encounter", "Encounter", {
    note: "Most encounters happen on your own deck. A mythic one gets a hanging of its own. The hints are in the writing, so an outcome can surprise you without cheating you.",
    pics: { p: [function () { return K.svg(760, 900, S.norn()); }, 380, 450] },
    draw: function (x, t, m) { x.fillStyle = "#101A20"; x.fillRect(0, 0, W, H); x.drawImage(m.p, 0, 0); x.fillStyle = D.oak2; x.fillRect(376, 0, 10, H); x.fillStyle = D.pine; x.fillRect(376, 0, 3, H); x.fillStyle = D.wrong; x.globalAlpha = .35 + .3 * Math.sin(t * 1.4); x.fillRect(180, 220, 75, 4); x.fillRect(212, 202, 30, 4); x.fillRect(253, 176, 3, 138); x.globalAlpha = 1; },
    html: function () { return '<div class="panel" style="' + pos(700, 70, 846, 760) + 'padding:52px 58px;display:flex;flex-direction:column"><h1 class="big" style="position:static;font-size:52px">The weaver on the skerry</h1><p style="font-size:23px;line-height:1.45;margin-top:22px">There is no boat here, no smoke, and no path down to the water. She is weaving anyway.</p><p style="font-size:23px;line-height:1.45;margin-top:14px">You know the ship on her cloth. It has your stripes. Behind it runs a thread in a colour you have no name for, and she has not put it there.</p><div class="choices" style="margin-top:auto"><button class="btn" data-say="“Finished is a big word,” she says, and hands you the shuttle.">Ask her to finish the picture</button><button class="btn" data-say="The knife goes dull before the thread does. She looks at you for the first time.">Cut out the strange thread</button><button class="btn" data-say="Nobody speaks until the skerry is under the horizon.">Row on, and do not look back</button></div><p class="soft" id="said" style="min-height:62px;margin-top:22px;font-size:21px"></p></div>'; }
  });

  /* ── port ── */
  add("port", "Port", {
    note: "One screen for every port. Each trade is a person on the quay, with the price in plain sight.",
    pics: { p: [function () { return K.svg(1600, 900, S.harbour()); }, 800, 450] }, draw: function (x, t, m) { x.drawImage(m.p, 0, 0); },
    html: function () { return '<div class="strip"><b>A trading port</b><span>Nobody here asks where the silver is from.</span><span class="sp"></span><span class="kv">' + ic("silver", 22) + '45 silver</span></div><div class="quay">' + [["shipwright", "Mend the ship", "Hull 31 of 40, Sail torn", "12"], ["smith", "Clear a junk card", "Or take any card out of your deck", "8"], ["healer", "Hire Ása the Healer", "One berth free. She stands at the Sail", "20"], ["trader", "Trade", "He wants whalebone. He has pitch", ""]].map(function (q) { return '<button type="button" class="panel" data-say="' + q[1] + ' opens beside the person you are dealing with.">' + P.face(q[0], 116) + "<span><h3>" + q[1] + "</h3><p>" + q[2] + ".</p></span>" + (q[3] ? '<span class="price">' + ic("silver", 20) + q[3] + "</span>" : '<span class="price">See</span>') + "</button>"; }).join("") + '</div><div style="' + pos(1330, 824, 210) + 'display:grid"><button class="btn go" data-go="map">Cast off</button></div>'; }
  });

  /* ── the prize ── */
  add("prize", "The prize", {
    wrong: function () { return state.prize; },
    note: "Drag the slider. No dye makes this colour, and nothing else in the game uses it. After the raid it works its way into the picture, then into your cards and your menus.",
    pics: { b: [function () { return K.svg(200, 200, S.bell(0)); }, 420, 420] },
    draw: function (x, t, m) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1A1420"); g.addColorStop(1, "#4B2A2A"); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = "#2B1B20"; for (var i = 0; i < 7; i++) x.fillRect(i * 126 - 20, 0, 26, H); for (i = 5; i > 0; i--) { x.fillStyle = ["", "#6E4A35", "#5C3C32", "#4B302E", "#3E282A", "#332126"][i]; x.beginPath(); x.arc(270, 225, 70 + i * 34 + Math.sin(t * 1.5) * 3, 0, 7); x.fill(); } put(x, m.b, 100, 40, 340, 340, Math.sin(t * 1.1) * .05, 170, 20); },
    html: function () { return '<div class="panel" style="' + pos(960, 130, 580, 610) + 'padding:44px 46px;display:flex;flex-direction:column;gap:18px"><h1 class="big" style="position:static;font-size:58px">The Bell</h1><p style="font-size:22px">It is aboard. It takes no room in the hold, and it cannot be broken, lost or thrown over the side.</p><p style="font-size:22px"><b>Boon.</b> Example only: enemies hear you coming, and their Crew starts every fight damaged.</p><p style="font-size:22px"><b>Drawback.</b> <span style="color:var(--wrong)">One stitch in the sail is the wrong colour.</span></p><label class="slide">How far it has got in<input type="range" min="0" max="100" value="' + state.prize * 100 + '" data-wrong></label><button class="btn go" data-go="map" style="margin-top:auto">Sail for home</button></div>'; },
    on: function (el) { $("[data-wrong]", el).oninput = function (e) { state.prize = e.target.value / 100; setWrong(state.prize); }; state.act = 2; }
  });

  /* ── homecoming ── */
  var keep = "carry";
  add("homecoming", "Homecoming", {
    wrong: function () { return keep === "carry" ? .07 : 0; },
    note: "The junction is one picture with two sides: a warm shore and a cold sea. Home is always firelight, the sea never is.",
    pics: { v: [function () { return K.svg(1600, 900, S.village()); }, 800, 450], sky: [function () { return skySvg("night", 1180, 1); }, 800, 150], ship: [function () { return K.svg(640, 460, A.ship(A.SHIPS.you)); }, 320, 230] },
    draw: function (x, t, m) { x.save(); x.beginPath(); x.moveTo(400, 0); x.lineTo(W, 0); x.lineTo(W, H); x.lineTo(400, H); x.clip(); flags(x, m.sky); sea(x, 149, 310, t, S.SKY.night); put(x, m.ship, 470, 96 + Math.sin(t * 1.2) * 2, 290, 208, Math.sin(t) * .02); x.restore(); x.drawImage(m.v, 0, 0, 400, 450, 0, 0, 400, 450); x.fillStyle = D.red; x.fillRect(396, 0, 8, H); },
    html: function () { return '<h1 class="big" style="' + pos(0, 40) + 'width:100%;text-align:center">You are home. The bell came with you.</h1><div class="keep"><span>The bell</span><button type="button" class="btn sm" data-keep="carry" aria-pressed="' + (keep === "carry") + '">Keep it aboard</button><button type="button" class="btn sm" data-keep="store" aria-pressed="' + (keep === "store") + '">Leave it in the village</button><p>' + (keep === "carry" ? "Its boon and its drawback stay with you. If the ship sinks, it is lost." : "Safe from the sea. But others will hear where it is, and come for it.") + '</p></div><div class="panel" style="' + pos(80, 590, 660, 250) + 'padding:34px 38px;display:flex;flex-direction:column"><h2>Conclude</h2><p style="font-size:20px;margin-top:8px">Tie up, bank everything and end the expedition as a victory.</p><button class="btn" data-go="hanging" style="margin-top:auto">Conclude the expedition</button></div><div class="panel" style="' + pos(860, 590, 660, 250) + 'padding:34px 38px;display:flex;flex-direction:column"><h2>Set out again</h2><p style="font-size:20px;margin-top:8px">Same ship, same crew, same scars in the hull. One saga more.</p><button class="btn go" data-go="feast" style="margin-top:auto">Stay one night, then sail</button></div>'; },
    on: function (el) { $$("[data-keep]", el).forEach(function (b) { b.onclick = function () { keep = b.dataset.keep; show("homecoming"); }; }); }
  });

  /* ── feast ── */
  var loud = 1;
  add("feast", "The feast", {
    note: "You choose how loudly to tell the tale. The fire grows with it, and so does the line of ships it brings.",
    pics: { f: [function () { return K.svg(1600, 900, S.feast()); }, 800, 450] },
    draw: function (x, t, m) { x.fillStyle = "#5E2F20"; x.fillRect(0, 0, W, H); x.save(); x.translate(0, -88); x.drawImage(m.f, 0, 0); var k = [0, .10, .22][loud]; x.globalAlpha = k + .06 * Math.sin(t * 7) * Math.sin(t * 3.1); var g = x.createRadialGradient(400, 300, 20, 400, 300, 380); g.addColorStop(0, "#FFC766"); g.addColorStop(1, "rgba(255,150,60,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalAlpha = 1; if (loud === 0) { x.fillStyle = "rgba(12,8,16,.34)"; x.fillRect(0, 0, W, H + 90); } x.fillStyle = "#FFD98A"; for (var i = 0; i < 16 + loud * 12; i++) { var u = (t * .16 + i * .137) % 1; x.fillRect(400 + Math.sin(i * 7 + t) * 90 * u + (i % 5 - 2) * 14, 260 - u * 170, 2.5, 2.5); x.restore(); } },
    html: function () { var d = [["Quietly", "“We went out. We came back.”", "Few people will come. Whoever hears of it will not be strong."], ["Well", "“There was a bell. You should have heard it.”", "People will talk. So will somebody with ships."], ["Loudly", "“Say my name in every harbour from here to the ice!”", "Many will come to live here. One of the great names will come to fight."]]; return '<h1 class="big" style="' + pos(0, 158) + 'width:100%;text-align:center">How do you tell it?</h1><div class="loud">' + d.map(function (q, i) { return '<button type="button" class="panel" data-loud="' + i + '" aria-pressed="' + (loud === i) + '"><h2>' + q[0] + "</h2><p class=\"q\">" + q[1] + "</p><p>" + q[2] + '</p><span class="come">' + Array(i * 2 + 1).join("x").split("x").map(function () { return ic("crew", 26); }).join("") + '<span class="sp"></span>' + Array(i + 1).join("x").split("x").map(function () { return ic("raven", 26); }).join("") + "</span></button>"; }).join("") + '</div><div style="' + pos(0, 832) + 'width:100%;display:flex;justify-content:center"><button class="btn go" data-go="newcomers">Tell the tale</button></div>'; },
    on: function (el) { $$("[data-loud]", el).forEach(function (b) { b.onclick = function () { loud = +b.dataset.loud; show("feast"); }; }); }
  });

  /* ── who stays ── */
  add("newcomers", "Who stays", {
    note: "It works like a reward after a fight, but with people. Each one is a face, a name, and the building they would open.",
    back: "#3A2620",
    html: function () { return '<h1 class="big" style="' + pos(0, 48) + 'width:100%;text-align:center">Three have come. One can stay.</h1><div class="stay">' + [["smith", "Hallbjörn", "came because of the tale", "Smithy", "One pitch flask for every voyage you sail."], ["healer", "Ása", "was in your crew", "Healer’s house", "One healing draught for every voyage you sail."], ["logger", "Gudrun", "was taken by raiders. You brought her home", "Lumber yard", "Timber for every voyage you sail."]].map(function (q) { return '<button type="button" class="panel" data-go="village">' + P.pic("head:" + q[0], 380, 330, { thread: 2.8 }) + "<h2>" + q[1] + '</h2><p class="soft">' + q[2] + '.</p><p style="margin-top:12px"><b>' + q[3] + ".</b> " + q[4] + '</p><span class="btn">Let ' + (q[0] === "smith" ? "him" : "her") + " stay</span></button>"; }).join("") + "</div>"; }
  });

  /* ── village ── */
  var built = [], pickB = "wall", spot = [742, 520], B = { wall: ["Palisade", 3, "Put it in front of what you love."], brew: ["Brewhouse", 4, "One draught for every voyage you sail."] };
  /* solid ground, roughly */
  var LAND = [[20, 470], [330, 430], [600, 450], [880, 500], [1000, 600], [1010, 690], [900, 700], [1040, 790], [1090, 880], [20, 880]];
  function onLand(p) { for (var i = 0, j = LAND.length - 1, r = false; i < LAND.length; j = i++) { var a = LAND[i], b = LAND[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) r = !r; } return r; }
  var timber = function () { return 11 - built.reduce(function (n, b) { return n + B[b[0]][1]; }, 0); };
  function stakes() { var s = "", i; for (i = 0; i < 9; i++) { var x = -90 + i * 20; s += K.g(x + ",4 " + x + ",-50 " + (x + 9) + ",-66 " + (x + 18) + ",-50 " + (x + 18) + ",4", i % 2 ? D.oak : D.oak2); } return s; }
  function villageSvg() { return K.svg(1600, 900, S.village() + built.slice().sort(function (a, b) { return a[2] - b[2]; }).map(function (q) { return K.at(q[1], q[2], .9, q[0] === "wall" ? stakes() : S.building({ w: 176, h: 52, roof: "#8A5A3A", roof2: "#5E3820", more: K.o(66, -14, 13, 15, D.oak2) + K.o(92, -12, 12, 13, D.oak) })); }).join("")); }
  function hole(q) { return pickB === "wall" ? "M" + (q[0] - 82) + "," + (q[1] + 4) + " v-50 l9,-14 h146 l9,14 v50Z" : S.plotPath([q[0], q[1], 150]); }
  add("village", "The village", {
    note: "Pick a building, then a spot anywhere on land. The spot opens to bare warp, and the building is woven in. Costs are placeholders, and the brewhouse is only an example.",
    pics: { v: [villageSvg, 800, 450] }, fresh: true,
    draw: function (x, t, m) {
      x.clearRect(0, 0, W, H); x.drawImage(m.v, 0, 0); x.fillStyle = "#FFE7A6"; [[118, 263], [277, 296], [420, 312], [320, 204]].forEach(function (q, i) { x.globalAlpha = .18 + .12 * Math.sin(t * 6 + i * 2) * Math.sin(t * 2.3 + i); x.beginPath(); x.arc(q[0], q[1], 13, 0, 7); x.fill(); }); x.globalAlpha = 1; x.fillStyle = "#B87A78"; for (var i = 0; i < 7; i++) x.fillRect(470 + i * 46 + Math.sin(t * .7 + i) * 7, 214 + i * 26, 32, 2);
      if (timber() >= B[pickB][1]) { x.save(); x.scale(.5, .5); x.globalCompositeOperation = "destination-out"; x.fill(new Path2D(hole(spot))); x.restore(); }
    },
    html: function () {
      var left = timber(), can = left >= B[pickB][1];
      return '<div class="ground"></div><div class="strip"><b>Home</b><span>The night after the feast</span><span class="sp"></span><span class="kv">' + ic("timber", 24) + left + ' timber</span><span class="kv">' + ic("silver", 24) + "63 silver</span></div>" +
        [["Great hall", "", 236, 384], ["Smithy", "Hallbjörn", 606, 664], ["Healer’s house", "Ása", 852, 694], ["Prize hall", "The bell", 640, 268], ["Lumber yard", "Gudrun", 170, 640], ["Watchtower", "", 430, 172], ["Lighthouse", "Old Kári", 1500, 232]].map(function (q) { return '<span class="own" style="' + pos(q[2], q[3]) + '"><b>' + q[0] + "</b>" + (q[1] ? "<br>" + q[1] : "") + "</span>"; }).join("") +
        '<span class="want" style="' + pos(900, 420) + '">“Bring me seal fat. I cannot make salve out of words.”</span>' +
        (can ? '<button type="button" class="plot" data-plot style="' + pos(spot[0], spot[1] - 34) + '">Build here</button>' : "") +
        '<div class="panel" style="' + pos(1150, 520, 420, 348) + 'padding:26px 28px;display:flex;flex-direction:column;gap:12px"><h2 style="font-size:26px">Build</h2>' + Object.keys(B).map(function (k) { return '<button type="button" class="opt" data-b="' + k + '" aria-pressed="' + (pickB === k) + '"><b>' + B[k][0] + "</b><span>" + ic("timber", 18) + B[k][1] + "</span><small>" + B[k][2] + "</small></button>"; }).join("") + '<p class="soft" style="font-size:16px">' + (can ? "What you build with, you cannot mend the ship with." : "Not enough timber left for that.") + '</p><button class="btn go" data-go="saga" style="margin-top:auto">Set out</button></div>';
    },
    on: function (el) {
      $$("[data-b]", el).forEach(function (b) { b.onclick = function () { pickB = b.dataset.b; show("village"); }; });
      var tag = $("[data-plot]", el), at = function (e) { var r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / fit, (e.clientY - r.top) / fit + 34]; };
      function move(e) { var p = at(e); if (!tag || !onLand(p)) return false; spot = p; tag.style.left = p[0] + "px"; tag.style.top = p[1] - 34 + "px"; if (still) frame(performance.now(), 1); return true; }
      function build() { if (timber() < B[pickB][1]) return; built.push([pickB, Math.round(spot[0]), Math.round(spot[1])]); show("village"); }
      if (tag) { tag.onpointermove = move; tag.onclick = build; }
      $(".ground", el).onpointermove = move; $(".ground", el).onclick = function (e) { if (!tag) return; if (!move(e)) return say("That is water. Nothing stands on it for long."); };
    }
  });

  /* ── defeat ── */
  add("defeat", "Defeat", {
    note: "Nobody dies. The picture itself is torn: what you lost is bare warp, what you keep is whole. The red thread is still in your hand.",
    pics: { s: [function () { return K.svg(1600, 900, '<defs><mask id="m"><rect width="1600" height="900" fill="#fff"/><path d="M1610,-10 L880,-10 L930,60 L890,120 L960,190 L930,280 L1010,330 L990,420 L1080,470 L1060,560 L1180,600 L1190,690 L1320,720 L1340,810 L1460,830 L1480,910 L1610,910Z" fill="#000"/></mask></defs><g mask="url(#m)">' + S.shore() + K.l("M470,770 Q380,800 300,770 Q200,730 130,790 Q80,830 -10,810", D.red, 9) + "</g>"); }, 800, 450] },
    draw: function (x, t, m) { x.clearRect(0, 0, W, H); x.drawImage(m.s, 0, 0); },
    html: function () { return '<h1 class="big ink" style="' + pos(306, 66) + 'font-size:64px">The sea let go of you</h1><p style="' + pos(310, 146, 560) + 'font-size:23px" class="lead ink">The ship is gone. You are not. Somebody at home has already seen the smoke from your fire.</p><div class="panel" style="' + pos(1070, 56, 480, 350) + 'padding:30px 36px"><h2>Still yours</h2><ul class="list"><li>Shipwright, now level 3</li><li>Two healing draughts, back in the chest</li><li>The silver banked at your last homecoming</li><li>The village, and everybody in it</li></ul></div><div class="panel" style="' + pos(1070, 430, 480, 330) + 'padding:30px 36px;color:#C9C6BA"><h2>Lost at sea</h2><ul class="list"><li>The ship and what you built into her</li><li>Birni, Sigrún and Hjalmar</li><li>27 silver</li><li>The bell, which can be stolen again</li></ul></div><div style="' + pos(1070, 796, 480) + 'display:grid"><button class="btn go" data-go="hanging">See the whole voyage</button></div>'; }
  });

  /* ── the hanging ── */
  var STRIP = ["fallaway", "ram", "terms", "caulk", "burn", "stones", "volley", "shieldwall", "water", "lash"];
  add("hanging", "The hanging", {
    note: "The end-of-voyage summary is the cloth you made: one picture for each stop, in order. Finished ones hang in your hall. A lost voyage hangs there too, torn where it ended.",
    pics: { s: [function () { var s = K.r(0, 0, 1600, 900, "#241A18") + K.r(0, 118, 1600, 470, D.walnut2); return K.svg(1600, 900, s); }, 800, 450], strip: [function () { var s = K.r(0, 0, 2400, 300, D.night2), i; STRIP.forEach(function (n, k) { s += '<svg x="' + (20 + k * 216) + '" y="40" width="200" height="220" viewBox="' + (k % 2 ? "30 0 102 112" : "50 0 102 112") + '" preserveAspectRatio="xMidYMid slice">' + S.CARDS[n]() + "</svg>"; }); for (i = 0; i < 100; i++) s += K.g((i * 24) + ",8 " + (i * 24 + 12) + ",26 " + (i * 24 + 24) + ",8", i % 2 ? D.weld : D.fleece) + K.g((i * 24) + ",292 " + (i * 24 + 12) + ",274 " + (i * 24 + 24) + ",292", i % 2 ? D.weld : D.fleece); var d = "M0,150"; for (i = 0; i <= 11; i++) d += " Q" + (i * 216 + 60) + "," + (i % 2 ? 292 : 262) + " " + (i * 216 + 120) + ",268 T" + (i * 216 + 216) + ",268"; return K.svg(2400, 300, s + K.l("M0,268 " + d.slice(6), D.red, 8)); }, 1200, 150] },
    draw: function (x, t, m) { x.drawImage(m.s, 0, 0); x.fillStyle = D.oak; x.fillRect(20, 62, 760, 9); x.fillStyle = D.pine; x.fillRect(20, 62, 760, 3); var i, sway = Math.sin(t * .8) * 1.2; [[0, 0], [1, 550]].forEach(function (q) { x.drawImage(m.strip, q[0] * 540, 0, 550, 150, 34 + 0, 70 + q[0] * 118 + sway * q[0], 732, 112); }); x.fillStyle = "#C9C6BA"; for (i = 0; i < 92; i++) x.fillRect(35 + i * 8, 300 + sway, 1.700, 12 + (i % 3) * 2); },
    html: function () { return '<h1 class="big" style="' + pos(52, 28) + '">The voyage of the bell</h1><div class="tally">' + [["Ten stops", "Six fights, two ports, a storm and somebody weaving on a skerry"], ["What decided it", "You tore their sail at the river mouth, and they could not get away"], ["Who came back", "Birni, Sigrún and Hjalmar. The shipwright is now level 3"], ["What it paid", "63 silver, banked. Two draughts for the chest"]].map(function (q) { return "<div><h3>" + q[0] + "</h3><p>" + q[1] + ".</p></div>"; }).join("") + '</div><div style="' + pos(52, 812) + 'display:flex;gap:16px"><button class="btn go" data-go="village">Hang it in the hall</button><button class="btn" data-go="title">Leave the game</button></div>'; }
  });

  /* ── settings ── */
  add("settings", "Settings", {
    note: "The same cloth, with nothing clever on it. Settings are the one place where the look gets out of the way.",
    back: "#1D3038",
    html: function () { var row = function (n, o, v) { return '<div class="set"><span>' + n + '</span><span class="seg" role="group" aria-label="' + n + '">' + o.map(function (q, i) { return '<button type="button" aria-pressed="' + (i === v) + '">' + q + "</button>"; }).join("") + "</span></div>"; }; return '<h1 class="big" style="' + pos(300, 60) + '">Settings</h1><div class="panel" style="' + pos(300, 150, 1000, 620) + 'padding:40px 48px;display:grid;align-content:space-between">' + row("Text size", ["Normal", "Large", "Larger"], 0) + row("Dice", ["Roll", "Roll fast", "Show the result"], 0) + row("Movement in the pictures", ["Full", "Little", "None"], 0) + row("Weave", ["Fine", "Coarse", "Off"], 0) + row("Patterns on damaged areas", ["Normal", "Strong"], 0) + row("Music", ["Off", "Low", "Full"], 2) + '</div><div style="' + pos(300, 800) + '"><button class="btn go" data-go="title">Done</button></div>'; },
    on: function (el) { $$(".seg button", el).forEach(function (b) { b.onclick = function () { $$("button", b.parentNode).forEach(function (q) { q.setAttribute("aria-pressed", q === b); }); if (/^(Fine|Coarse|Off)$/.test(b.textContent) && b.parentNode.getAttribute("aria-label") === "Weave") weaveSize = { Fine: 1, Coarse: 1.7, Off: 0 }[b.textContent]; }; }); }
  });

  /* what the saga picture shows */
  P.PIC.saga = function () { var s = S.sky("night", 640, 270, 470, 1) + S.waves(640, 262, 170, "#112A37", "#2F6A70", 40) + K.p("M60,300 Q120,210 240,216 Q330,190 420,230 Q520,240 560,300Z", "#0E1B24") + K.at(316, 216, 1, K.r(-44, -120, 88, 124, "#3A4A50") + K.r(4, -120, 40, 124, "#27353B") + K.g("-56,-118 0,-176 56,-118", "#4C3A30") + K.g("0,-176 56,-118 6,-118", "#33261F") + K.p("M-24,-30 L-24,-84 Q0,-112 24,-84 L24,-30Z", "#0A1218")) + K.at(289, 104, .27, S.bell(0)); return K.svg(640, 420, s); };

  /* ═══════════════════════════ stage and frame ═══════════════════════════ */
  var stage, ui, live, flat = document.createElement("canvas"), fx = flat.getContext("2d"), pics = {}, now = "", t0 = performance.now(), last = 0, weaveSize = 1, fit = 1;
  flat.width = W; flat.height = H;
  function say(t) { var s = $("#said") || $("#toast"); s.textContent = t; if (s.id === "toast") { s.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(function () { s.classList.remove("on"); }, 3200); } }
  function setWrong(v) {
    state.wrong = v; stage.style.setProperty("--w", v); stage.classList.toggle("haunt", v > .25);
    if (!setWrong.tile) { var c = document.createElement("canvas"), x = c.getContext("2d"), r = K.dice(77); c.width = 190; c.height = 260; x.fillStyle = D.wrong; for (var i = 0; i < 46; i++) x.fillRect(Math.floor(r() * 46) * 4, Math.floor(r() * 130) * 2, 4 + Math.floor(r() * 5) * 4, 2); setWrong.tile = "url(" + c.toDataURL() + ")"; stage.style.setProperty("--stitch", setWrong.tile); }
  }
  function show(id) {
    var s = SC[id] || SC.title, changed = now !== s.id; now = s.id;
    if (s.init) s.init(); setWrong(s.wrong ? s.wrong() : 0);
    ui.innerHTML = s.html(); $$("[data-go]", ui).forEach(function (b) { if (!b.onclick) b.onclick = function () { go(b.dataset.go); }; }); $$("[data-say]", ui).forEach(function (b) { b.onclick = function () { say(b.dataset.say); }; });
    if (s.on) s.on(ui); P.weave(ui); peek();
    if (changed) { $("#toast").classList.remove("on"); $("#note").textContent = s.note; $$("#tabs a").forEach(function (a) { var on = a.hash === "#" + s.id; a.classList.toggle("on", on); if (on) { a.setAttribute("aria-current", "page"); a.parentNode.scrollLeft = a.offsetLeft - 120; } else a.removeAttribute("aria-current"); }); document.title = s.name + " — Red Thread"; stage.style.background = s.back || "#16232B"; stage.style.setProperty("--back", s.back ? L.cloth(s.back) : "none"); $("#scene").style.visibility = s.draw ? "visible" : "hidden"; var i = order.indexOf(s.id); $("#prev").hash = order[(i + order.length - 1) % order.length]; $("#next").hash = order[(i + 1) % order.length]; }
    if (s.pics && (!pics[s.id] || s.fresh)) { Promise.all(Object.keys(s.pics).map(function (k) { var q = s.pics[k]; return L.flat(q[0](), q[1], q[2]).then(function (c) { return [k, c]; }); })).then(function (a) { var o = {}; a.forEach(function (e) { o[e[0]] = e[1]; }); pics[s.id] = o; frame(performance.now(), 1); }); }
    else if (still) frame(performance.now(), 1);
  }
  function frame(n, once) {
    if (!once) requestAnimationFrame(frame);
    if (!once && (still || n - last < 40 || document.hidden)) return; last = n;
    var s = SC[now]; if (!s || !s.draw || (s.pics && !pics[s.id])) return;
    var t = still ? 2 : (n - t0) / 1000; fx.clearRect(0, 0, W, H); s.draw(fx, t, pics[s.id] || {});
    var out = Math.min(2400, Math.round(1600 * fit * L.dpr()));
    if (!weaveSize) { var c = $("#scene"); live.draw(flat, { scale: out / W, thread: .9, wrong: state.wrong }); } else live.draw(flat, { scale: out / W, thread: Math.max(2.1, 1.75 / fit) * weaveSize, wrong: state.wrong, tick: t, bare: "#A9A392" });
  }
  function size() { var f = $("#frame"), w = f.clientWidth; fit = w / 1600; stage.style.transform = "scale(" + fit + ")"; f.style.height = 900 * fit + "px"; if (still) frame(performance.now(), 1); }

  window.addEventListener("DOMContentLoaded", function () {
    stage = $("#stage"); ui = $("#ui"); live = new L.Live($("#scene")); setWrong(0);
    $("#tabs").innerHTML = order.map(function (i) { return '<a href="#' + i + '">' + SC[i].name + "</a>"; }).join("");
    stage.style.setProperty("--cloth", L.cloth("#16232B")); $$("[data-band]").forEach(function (b) { b.style.cssText += band(b.dataset.band, 2); });
    var hop = function () { show(location.hash.slice(1) || "title"); }; window.addEventListener("hashchange", hop); new ResizeObserver(size).observe($("#frame"));
    document.fonts.load("104px Stave").then(function () { size(); hop(); requestAnimationFrame(frame); });
  });
})();
