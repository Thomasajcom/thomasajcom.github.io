/* The home page: the look picker, everything in the game, and the list of tools.
   What it shows comes from content.js (made by build.mjs) and tools.js. */
(function () {
  "use strict";
  var H = window.HOME, T = window.TOOLS, root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var map = function (a, f) { return a.map(f).join(""); };

  /* ── the looks ── */
  var LOOKS = T.looks.filter(function (l) { return l.pick; });
  var FONTS = {
    tale: "Baloo+2:wght@500;600;700&family=Skranji:wght@700", lamp: "Alegreya+Sans:ital,wght@0,500;0,700;1,500&family=Grenze:wght@700",
    ash: "Marcellus&family=Source+Serif+4:ital,wght@0,500;0,600;0,700;1,500", tide: "Grenze:wght@700&family=Vollkorn:ital,wght@0,500;0,600;0,700;1,500",
    ring: "Cinzel:wght@600&family=EB+Garamond:ital,wght@0,500;0,600;0,700;1,500"
  };
  function fonts(id) {
    if ($("#f-" + id)) return;
    var l = document.createElement("link"); l.id = "f-" + id; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + FONTS[id] + "&display=swap"; document.head.appendChild(l);
  }
  function look(id) {
    root.dataset.look = id; fonts(id); $("#look").value = id;
    $$("[data-shot]").forEach(function (i) { i.src = "assets/" + id + "/shots/" + i.dataset.shot + ".jpg"; });
    $$("[data-screen]").forEach(function (a) { a.href = "assets/" + id + "/screens.html#" + a.dataset.screen; });
    $$("#looks button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.id === id)); });
  }
  function pick(id) { try { localStorage.setItem("vv-look", id); } catch (e) {} look(id); }
  $("#look").innerHTML = map(LOOKS, function (l) { return '<option value="' + l.id + '">' + esc(l.name) + "</option>"; });
  $("#looks").innerHTML = map(LOOKS, function (l) { return '<button type="button" data-id="' + l.id + '" aria-pressed="false"><img src="assets/' + l.id + '/shots/title.jpg" alt="" width="400" height="225" loading="lazy">' + esc(l.name) + "</button>"; });
  $("#look").addEventListener("change", function () { pick(this.value); });
  $("#looks").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) pick(b.dataset.id); });
  look(root.dataset.look);

  /* ── everything in the game ── */
  var CAP = { thorgrim: "Thorgrim", thora: "Thora", eirikur: "Eirikur" }, STAT = { STR: "Strength", DEX: "Dexterity", CON: "Constitution", CHA: "Charisma", LUK: "Luck" };
  var KIND = { event: ["Story", "Stories"], storm: ["Storm", "Storms"], wreck: ["Wreck", "Wrecks"], mythic: ["Mythic", "Mythic"] };
  var item = function (name, text, extra) { return '<div class="item" data-f><h5>' + esc(name) + "</h5>" + (text ? "<p>" + esc(text) + "</p>" : "") + (extra || "") + "</div>"; };
  var grid = function (html, wide) { return '<div class="grid' + (wide ? " wide" : "") + '">' + html + "</div>"; };
  var pairs = function (a) { return grid(map(a, function (x) { return item(x[0], x[1]); })); };
  var fields = function (f) { return "<dl>" + map(f, function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }) + "</dl>"; };

  function range(c) {
    if (c.close === "no") return "Only at Far"; if (c.far === "no") return "Only at Close";
    return c.close === "best" ? "Better at Close" : c.far === "best" ? "Better at Far" : "Any distance";
  }
  function card(c, from) {
    return '<div class="item card" data-f>' + (c.art ? '<span class="pic"><img src="home/' + esc(c.art) + '" alt="" loading="lazy" width="320" height="140"></span>' : "") +
      '<div class="top"><h5>' + esc(c.name) + '</h5><span class="cost" title="Energy it costs"><span class="sr">Costs </span>' + esc(c.cost) + "</span></div><ul><li>" + esc(c.sure) + "</li>" +
      (c.bonus ? "<li><b>If the roll lands:</b> " + esc(c.bonus) + "</li>" : "") + (c.greater ? "<li><b>If luck helps too:</b> " + esc(c.greater) + "</li>" : "") +
      '</ul><p class="q">' + esc(c.line) + '</p><p class="where">' + esc(from || "") + esc(STAT[c.stat] || "") + ". " + range(c) + ".</p></div>";
  }
  function cards() {
    var of = function (w) { return H.cards.filter(function (c) { return c.who === w; }); };
    return "<p>Every card does its first line for certain. Then you roll a die for the rest. Costs and damage are first guesses.</p>" +
      map(H.captains, function (c) { var l = of(c.id); return l.length ? "<h4>For " + esc(CAP[c.id] || c.name) + "</h4>" + grid(map(l, function (c) { return card(c); })) : ""; }) + "<h4>In every captain's deck</h4>" + grid(map(of("").filter(function (c) { return !c.found && !c.crew && !c.up; }), function (c) { return card(c); })) +
      "<h4>Found at sea, by any captain</h4>" + grid(map(Object.keys(STAT), function (k) { return map(of("").filter(function (c) { return c.found && c.stat === k; }), function (c) { return card(c); }); })) +
      map(H.crew, function (w, i) {
        var l = H.cards.filter(function (c) { return c.crew === w[0]; });
        return l.length ? "<h4>From the " + esc(w[0].toLowerCase()) + "</h4>" + (i ? "" : "<p>Everybody who comes aboard brings two cards: the first one here, and one you pick from the rest.</p>") + grid(map(l, function (c) { return card(c); })) : "";
      }) +
      (function (l) { return l.length ? "<h4>From ship upgrades</h4><p>Every upgrade changes the ship and adds its own card to your deck. The iron prow gives you Ramming Stroke.</p>" + grid(map(l, function (c) { return card(c, "Comes with: " + c.up.toLowerCase() + ". "); })) : ""; })(H.cards.filter(function (c) { return c.up; })) +
      "<h4>Four lasting effects</h4><p>Some cards leave something behind. It counts down, a turn at a time.</p>" + pairs(H.effects);
  }
  function foe(e) {
    return '<div class="item foe" data-f><span class="pic" data-foe="' + esc(e.id) + '" style="aspect-ratio:640/380"></span><h5>' + esc(e.name) + '</h5><p class="tags"><span class="tag">Starts ' + (e.start === "Close" ? "close" : "far away") + '</span><span class="tag">' + (e.leaves ? "Leaves when beaten back" : "Never leaves") + '</span></p><p class="q">' + esc(e.line) + "</p><ol>" +
      map(e.loop, function (t) { return "<li><b>" + esc(t[1]) + ".</b> " + esc(t[2]) + "</li>"; }) + "</ol>" + fields([["Says", e.says.map(function (t) { return "\u201c" + t + "\u201d"; }).join(" ")], ["Aims for", e.target], ["Punishes", e.habit], ["How you win", e.win]]) + "</div>";
  }
  /* an encounter plays right here: open a choice to see how it goes, and carry on from there */
  function step(e, id, seen) {
    var s = e.steps.filter(function (x) { return x.id === id; })[0]; if (!s || seen.indexOf(id) > -1) return "";
    seen = seen.concat(id);
    return '<div class="step">' + (s.name ? "<h6>" + esc(s.name) + "</h6>" : "") + "<p>" + esc(s.text) + "</p>" + map(s.choices, function (c) {
      return '<details class="choice"><summary>' + esc(c.label) + (c.needs ? "<small>Needs: " + esc(c.needs) + "</small>" : "") + (c.hint ? "<small>" + esc(c.hint) + "</small>" : "") + '</summary><div class="outs">' + map(c.outs, function (o) {
        return '<div class="out"><p>' + (c.outs.length > 1 ? "<b>" + esc(o.odds) + ":</b> " : "") + esc(o.text) + "</p>" + (o.fx.length ? '<p class="fx">' + esc(o.fx.join(", ")) + "</p>" : "") + (o.then === "fight" ? "<p><b>This becomes a fight.</b></p>" : o.then !== "end" ? step(e, o.then, seen) : "") + "</div>";
      }) + "</div></details>";
    }) + "</div>";
  }
  function enc(e) {
    return '<details class="enc ' + esc(e.kind) + '" data-f data-kind="' + esc(e.kind) + '" data-id="' + esc(e.id) + '"><summary><h5>' + esc(e.title) + "</h5><span>" + KIND[e.kind][0] + (e.act === "home" ? ", on the way home" : "") + '</span></summary><div class="body"><img alt="' + esc(e.look) + '" width="1600" height="590">' + step(e, e.steps[0].id, []) + "</div></details>";
  }
  function encounters() {
    var n = function (k) { return H.encounters.filter(function (e) { return e.kind === k; }).length; };
    return "<p>Things you meet that are not a fight or a port. These are first ideas, and a finished game needs at least 100. Open one, then open a choice to see how it goes.</p>" +
      '<div class="chips" role="group" aria-label="Kind of encounter"><button type="button" data-k="" aria-pressed="true">All ' + H.encounters.length + "</button>" + map(Object.keys(KIND), function (k) { return '<button type="button" data-k="' + k + '" aria-pressed="false">' + KIND[k][1] + " " + n(k) + "</button>"; }) + "</div>" + map(H.encounters, enc);
  }
  function captains() {
    return grid(map(H.captains, function (c) {
      return '<div class="item" data-f><span class="pic port-pic"><img src="home/art/' + esc(c.id) + '.svg" alt="" loading="lazy" width="320" height="180"></span><h5>' + esc(c.name) + '</h5><p class="where">' + esc(c.role) + "</p>" + fields(c.fields) + "</div>";
    }), true) + "<p>More captains come later: one who outlasts everybody, and one who gambles on the dice.</p><h4>What the numbers mean</h4>" + pairs(H.stats);
  }
  function prizes() {
    return grid(map(H.prizes, function (p) { return '<div class="item" data-f><h5>' + esc(p.name) + '</h5><p class="where">' + esc(p.role) + "</p>" + fields(p.fields) + "</div>"; }) +
      item("The third prize", "Not designed yet.") + item("The last saga", "All three prizes aboard at once, with everything they give and everything they cost. It opens when a captain has brought home all three."), true) + "<h4>What can go wrong</h4>" + pairs(H.trouble);
  }
  function game(g) {
    return item(g.name, g.how, '<p class="where">' + (g.id === "jetty" ? "Never helps the voyage." : (g.like ? "A bit like " + esc(g.like) + ". " : "") + (g.wins ? "Wins you: " + esc(g.wins.toLowerCase()) + "." : "")) + '</p><a href="gdd/village.html#game-' + esc(g.id) + '">' + (g.id === "jetty" ? "Go fishing" : "Play it") + "</a>");
  }
  function village() {
    var b = H.buildings;
    return "<h4>There from the start</h4>" + pairs(b.start) + "<h4>In the first version</h4>" + pairs(b.settled) + "<h4>Ideas for more</h4>" + pairs(b.ideas) +
      "<h4>How people find you</h4>" + grid(map(H.people, function (p) { return '<div class="item" data-f><p>' + esc(p) + "</p></div>"; }));
  }
  var ship = function () { return "<h4>Five areas</h4><p>Your ship has all five. The weakest enemies have only a hull, and the hardest have everything you have, with one area guarding the hull. An area keeps working until it is wrecked.</p>" + pairs(H.areas) + "<h4>Six specialists</h4><p>Each one also has a building at home.</p>" + pairs(H.crew) + "<h4>Big finds</h4>" + pairs(H.upgrades) +
    "<h4>" + H.shipUps.length + " upgrades for the ship</h4><p>Each one gives you a card too.</p>" + grid(map(H.shipUps, function (u) { return item(u[0], u[1], '<p class="where">' + esc(u[2]) + ". Card: " + esc(u[3]) + ". " + esc(u[4]) + "</p>"); })) +
    "<h4>" + H.artifacts.length + " artifacts</h4>" + grid(map(H.artifacts, function (a) { return item(a[0], a[1], a[2] ? '<p class="where">Curse: ' + esc(a[2]) + "</p>" : ""); })); };
  var elites = function () { return "<p>Each is somebody with a name, and one trick the ordinary ships do not have. Their names are not written yet. Beat one, and they may come back in a later journey and remember you.</p>" + grid(map(H.elites, function (e) { return item(e[0], e[1], map(e[3], function (t) { return '<p class="q">\u201c' + esc(t) + "\u201d</p>"; }) + '<p class="where">' + esc(e[2]) + "</p>"); })); };
  var places = function () { return "<p>Every saga sails the same sea. Only the raid has a place of its own.</p>" + grid(map(H.places, function (p) { return '<div class="item" data-f><span class="pic" data-place="' + esc(p[1]) + '" style="aspect-ratio:1600/590"></span><h5>' + esc(p[0]) + "</h5></div>"; }), true); };

  var b = H.buildings, SECTIONS = [
    ["captains", "Captains", "Who you sail as", H.captains.length, captains],
    ["prizes", "Prizes", "What you steal, and what it costs you", H.prizes.length + " of 3", prizes],
    ["ship", "The ship and its crew", "Five areas, six specialists, and what you can bolt on", "", ship],
    ["cards", "Cards", "What you fight with", H.cards.length + " so far", cards],
    ["items", "One-use items", "Kept in a chest at home, and gone once used", H.items.length, function () { return pairs(H.items); }],
    ["stops", "Stops on the map", "What can wait between home and the prize", H.stops.length, function () { return pairs(H.stops); }],
    ["places", "Places", "Where fights and encounters happen", H.places.length, places],
    ["encounters", "Encounters", "Storms, wrecks, strangers and stranger things", H.encounters.length + " ideas", encounters],
    ["enemies", "Enemies", "Ten kinds of ship, each with its own habits", H.enemies.length, function () { return "<p>Each repeats the same few moves in the same order, so you can learn them.</p>" + grid(map(H.enemies, foe), true); }],
    ["elites", "Elites", "Harder enemies with a name and a good memory", H.elites.length, elites],
    ["village", "The village", "Buildings, and the people who come to live in them", b.start.length + b.settled.length + " and " + b.ideas.length + " ideas", village],
    ["games", "Small games at home", "One for every building", H.games.length + 1, function () { return "<p>Win one and you get a small bonus. Lose, or skip them all, and nothing happens.</p>" + grid(map(H.games, game) + item("Mead hall", "Slide drinks down the long table to whoever is shouting. Then stand up and tell your tale, as big as you dare.", '<p class="where">Wins you: ' + "clearing dead weight" + '.</p><a href="gdd/village.html#evening">Play it</a>')); }]
  ];
  $("#list").innerHTML = map(SECTIONS, function (s) { return '<details class="sec" id="c-' + s[0] + '"><summary><h3>' + s[1] + "</h3><small>" + s[2] + '</small><span class="n">' + s[3] + '</span></summary><div class="in">' + s[4]() + "</div></details>"; });
  var secs = $$(".sec");

  /* ── pictures drawn by the game's own drawing code, fetched the first time somebody needs them ── */
  var got = {};
  function script(src) { return got[src] || (got[src] = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); })); }
  function scenes() { window.VD = window.VD || {}; return script("assets/places/drawings.js").then(function () { return script("assets/places/places.js"); }).then(function () { return script("encounters/js/scene.js"); }).then(function () { return window.VD.Sc; }); }
  function pictures(d) {
    if (d.id === "c-enemies" && !d.drawn) { d.drawn = 1; script("assets/enemies/art.js").then(function () { $$("[data-foe]", d).forEach(function (p) { p.innerHTML = window.enemyPicture(H.enemies.filter(function (e) { return e.id === p.dataset.foe; })[0]); p.removeAttribute("style"); }); }, function () { d.drawn = 0; }); }
    if (d.id === "c-places" && !d.drawn) { d.drawn = 1; scenes().then(function (S) { $$("[data-place]", d).forEach(function (p) { p.innerHTML = '<img alt="" src="' + S.url({ places: [p.dataset.place], light: "day", weather: "clear", ahead: "none" }) + '" width="1600" height="590">'; p.removeAttribute("style"); }); }, function () { d.drawn = 0; }); }
    if (d.classList.contains("enc") && !d.drawn) { d.drawn = 1; scenes().then(function (S) { $(".body>img", d).src = S.url(H.encounters.filter(function (e) { return e.id === d.dataset.id; })[0]); }, function () { d.drawn = 0; }); }
  }
  document.addEventListener("toggle", function (e) { if (e.target.open) pictures(e.target); if (e.target.classList.contains("sec")) label(); }, true);

  /* ── opening things ── */
  var all = $("#all"), label = function () { var o = secs.every(function (s) { return s.open || s.hidden; }); all.textContent = o ? "Close all" : "Open all"; all.setAttribute("aria-expanded", String(o)); };
  all.addEventListener("click", function () { var o = all.getAttribute("aria-expanded") !== "true"; secs.forEach(function (s) { s.open = o; }); });
  function jump(e) { var id = location.hash.slice(1), s = /^c-\w+$/.test(id) && document.getElementById(id); if (s) { if ($("#q").value) { $("#q").value = ""; filter(); } s.open = true; s.scrollIntoView({ behavior: e ? "smooth" : "instant" }); } }
  addEventListener("hashchange", jump);
  addEventListener("load", function () { jump(); });
  document.addEventListener("click", function (e) { var a = e.target.closest('a[href^="#c-"]'); if (a && a.getAttribute("href") === location.hash) jump(e); });

  /* ── finding things. The kind of encounter and the search work together ── */
  var kind = "", before = null, words = new Map();
  $$("[data-f]").forEach(function (n) { words.set(n, n.textContent.toLowerCase()); });
  function filter() {
    var q = $("#q").value.trim().toLowerCase(), n = 0;
    if (q && !before) before = secs.map(function (s) { return s.open; });
    words.forEach(function (w, el) { var hit = !q || w.indexOf(q) > -1; if (hit && q) n++; el.hidden = !hit || !!(kind && !q && el.dataset.kind && el.dataset.kind !== kind); });
    secs.forEach(function (s, i) {
      $$(".grid", s).forEach(function (g) { g.hidden = !!q && !$("[data-f]:not([hidden])", g); });
      $$(".in>h4,.in>p,.chips", s).forEach(function (h) { h.hidden = !!q; });
      s.hidden = !!q && !$("[data-f]:not([hidden])", s); if (q) s.open = !s.hidden; else if (before) s.open = before[i];
    });
    if (!q) before = null;
    $("#found").textContent = !q ? "" : n ? n + (n === 1 ? " thing" : " things") + " found" : "Nothing by that name. Not yet, anyway.";
    label();
  }
  $("#q").addEventListener("input", filter);
  $(".chips").addEventListener("click", function (e) { var c = e.target.closest("button"); if (!c) return; kind = c.dataset.k; $$(".chips button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); }); filter(); });

  /* ── tools and pages ── */
  var live = /(^|\.)thomasaj\.com$/.test(location.hostname), tag = function (t) { return t.tag ? ' <span class="tag">' + esc(t.tag) + "</span>" : ""; };
  $("#toolgroups").innerHTML = '<div class="looktable">' + map(T.looks, function (l) {
    var d = "assets/" + l.id + "/"; return '<div><img src="' + d + "shots/" + (l.pick ? "title" : "hanging") + '.jpg" alt="" loading="lazy" width="264" height="149"><h3>' + esc(l.name) + tag(l) + "</h3><p>" + esc(l.note) + '</p><nav aria-label="' + esc(l.name) + '"><a href="' + d + 'index.html">The look</a><a href="' + d + 'screens.html#battle">Battle</a><a href="' + d + 'cards.html">Cards</a><a href="' + d + 'screens.html#title">Screens</a></nav></div>';
  }) + '</div><div class="tg">' + map(T.groups, function (g) {
    var l = g.items.filter(function (t) { return !(live && t.here); });
    return l.length ? "<div><h3>" + esc(g.title) + "</h3><ul>" + map(l, function (t) { return '<li><a href="' + esc(t.href) + '"><b>' + esc(t.name) + "</b>" + tag(t) + "<small>" + esc(t.note) + "</small></a></li>"; }) + "</ul></div>" : "";
  }) + "</div>";

  $("#pitch").textContent = H.pitch;
  var d = new Date(H.revised + "T12:00:00");
  $("#when").textContent = "Last changed " + (isNaN(d) ? H.revised : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })) + ".";
  jump();
})();
