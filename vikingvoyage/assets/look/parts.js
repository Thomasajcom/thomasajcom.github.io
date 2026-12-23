/* Red Thread — cards, captains and the small parts of the interface.
 * Every function returns HTML. Call Parts.weave(root) afterwards: it finds each
 * <canvas data-pic> and weaves the picture into it.                             */
(function () {
  "use strict";
  var A = window.Art, S = window.Scenes, K = A.k, L = window.Loom, D = A.DYE;
  var STAT = { str: "Strength", dex: "Dexterity", con: "Constitution", cha: "Charisma", luk: "Luck" };
  var AREA = { hull: "Hull", sail: "Sail", weapons: "Weapons", crew: "Crew", cargo: "Cargo" };

  /* Names, words and numbers come from the test fight. All of them are placeholders. */
  var C = {
    hew: { t: "Hew the Strakes", s: "str", c: 1, only: "close", hit: ["hull", 4], sure: "Deal <b>4</b> to <b>Hull</b>.", bonus: "<b>+1</b> damage.", big: "<b>+2</b> more.", fl: "A plank is only a promise." },
    ram: { t: "Ramming Stroke", s: "str", c: 2, move: "close", hit: ["hull", 6], sure: "Close in. Deal <b>6</b> to <b>Hull</b>.", bonus: "<b>+2</b> damage.", big: "Their next turn is pushed back.", fl: "Every back on every bench." },
    rake: { t: "Rake the Oar-Bank", s: "str", c: 2, move: "close", hit: ["sail", 6], sure: "Close in. Deal <b>6</b> to <b>Sail</b>.", bonus: "They cannot change range until your next turn.", big: "Also deal <b>3</b> to <b>Crew</b>.", fl: "Oars are cheaper than men. Take the oars." },
    stones: { t: "Stones from the Hold", s: "str", c: 1, best: "close", hit: ["hull", 4], sure: "Deal <b>3</b> to <b>Hull</b>. At Close, <b>4</b>.", bonus: "<b>+1</b> damage.", big: "Also deal <b>2</b> to <b>Crew</b>.", fl: "Ballast, until it is needed." },
    arrows: { t: "Loose Arrows", s: "dex", c: 1, best: "far", hit: ["crew", 3], sure: "Deal <b>3</b> to <b>Crew</b>. At Far, <b>4</b>.", bonus: "<b>+1</b> damage.", big: "Also deal <b>2</b> to <b>Weapons</b>.", fl: "Count the swell, not the men." },
    rigging: { t: "Cut the Rigging", s: "dex", c: 1, best: "close", hit: ["sail", 5], sure: "Deal <b>4</b> to <b>Sail</b>. At Close, <b>5</b>.", bonus: "<b>+2</b> damage.", big: "Their next turn is pushed back.", fl: "One rope holds up all the others." },
    marked: { t: "The Chosen Mark", s: "dex", c: 2, best: "close", hit: ["any", 6], sure: "Deal <b>6</b> to an area you choose. At Far it lands on the <b>Hull</b>.", bonus: "<b>+2</b> damage.", big: "<b>+2</b> more.", fl: "Close enough to choose." },
    fallaway: { t: "Fire and Fall Away", s: "dex", c: 1, move: "far", hit: ["crew", 3], sure: "Pull away. Deal <b>3</b> to <b>Crew</b>.", bonus: "<b>+2</b> damage.", big: "Block <b>3</b>.", fl: "Let them row after an empty sea." },
    burn: { t: "Burn the Hold", s: "dex", c: 1, best: "close", hit: ["cargo", 5], sure: "Deal <b>4</b> to <b>Cargo</b>. At Close, <b>5</b>.", bonus: "<b>+2</b> damage.", big: "Also deal <b>2</b> to <b>Hull</b>.", fl: "What they cannot mend with, they cannot mend." },
    shieldwall: { t: "Shieldwall", s: "con", c: 1, block: 5, sure: "Block <b>5</b> damage until your next turn.", bonus: "Block <b>2</b> more.", big: "Block <b>2</b> more.", fl: "Rim over rim. Nobody steps back." },
    lash: { t: "Lash the Hulls", s: "con", c: 1, only: "close", block: 4, sure: "The range cannot change until your next turn. Block <b>4</b>.", bonus: "Block <b>3</b> more.", big: "Deal <b>3</b> to <b>Crew</b>.", fl: "Now it is one deck, and one of us leaves it." },
    caulk: { t: "Caulk the Breach", s: "con", c: 1, mend: 6, sure: "Repair <b>6</b> <b>Hull</b>. Uses timber.", bonus: "Repair <b>3</b> more.", big: "The timber is not used.", fl: "Tar, moss and bad language." },
    warcry: { t: "War Cry", s: "cha", c: 1, best: "close", hit: ["crew", 4], sure: "Deal <b>3</b> to <b>Crew</b>. At Close, <b>4</b>.", bonus: "<b>+2</b> damage.", big: "Their next attack does <b>3</b> less.", fl: "They hear it before they see the shields." },
    terms: { t: "Offer Terms", s: "cha", c: 1, hit: ["crew", 2], sure: "Deal <b>2</b> to <b>Crew</b>.", bonus: "A ship that is damaged enough surrenders. If it cannot yet, <b>+3</b> to <b>Crew</b>.", big: "Their next turn is pushed back.", fl: "Every man aboard has a price. Most would settle for breath." },
    rouse: { t: "Rouse the Rowers", s: "cha", c: 1, sure: "Draw <b>2</b> cards.", bonus: "Gain <b>1</b> energy.", big: "Block <b>3</b>.", fl: "A tired crew still has one more pull in it." },
    volley: { t: "Sigrún’s Volley", s: "dex", c: 2, best: "far", hit: ["any", 7], crew: ["bowmaster", "Bowmaster", 2], sure: "Deal <b>7</b> to an area you choose. At Far, <b>9</b>.", bonus: "That area cannot be repaired on their next turn.", big: "<b>+3</b> damage.", fl: "She never says which arrow was hers." },
    water: { t: "Read the Water", s: "cha", c: 0, crew: ["navigator", "Navigator", 1], sure: "Draw <b>1</b> card. See one more of their turns ahead.", bonus: "Draw <b>1</b> more.", big: "Gain <b>1</b> energy.", fl: "It is written on top. Few look." }
  };
  var CAPS = {
    thorgrim: { n: "Thorgrim Cold-Iron", role: "The Whaler", s: "str", st: { str: 10, dex: 5, con: 5, cha: 0, luk: 5 }, wins: "Sinks them", ab: "Cold Iron", c: 2, prose: "Harpoon the <b>Hull</b> and haul the enemy to Close.", full: "Harpoon the <b>Hull</b>. At Far, haul the enemy to Close. At Close, the blow lands harder instead.", roll: "Strength roll: the line holds, and they cannot pull away next turn.", pas: "Nothing Wasted", pt: "A ship you sink gives up more salvage.", q: "The sea keeps what you let go of.", how: "Haul them close, then break the hull." },
    thora: { n: "Thora Wool-Wind", role: "The Sailmaker", s: "dex", st: { str: 0, dex: 10, con: 5, cha: 5, luk: 5 }, wins: "Strips them, area by area", ab: "Needle’s Eye", c: 2, prose: "Strike one area you choose, from any range.", full: "Strike one chosen area precisely, from any range.", roll: "Dexterity roll: the strike also damages a second area of your choice.", pas: "Mend and Make Do", pt: "Your own area repairs use fewer supplies.", q: "Everything that holds has a place where it lets go.", how: "Take the ship apart: weapons, rigging, hold." },
    eirikur: { n: "Eirikur Gull-Tongue", role: "The Skald", s: "cha", st: { str: 5, dex: 0, con: 5, cha: 10, luk: 5 }, wins: "Breaks their crew, then demands surrender", ab: "The Shaming Verse", c: 2, prose: "A mocking verse that damages their <b>Crew</b>.", full: "A mocking verse that damages the enemy’s <b>Crew</b> area.", roll: "Charisma roll: a ship that is damaged enough surrenders. If it cannot surrender yet, the verse does more Crew damage.", pas: "Sung Home", pt: "Your injured specialists are rescued more often.", q: "I only repeat what the gulls say about you.", how: "Break their nerve, then tell them to yield." }
  };
  var ITEM = { pitch: ["Pitch Flask", 1, "Deal <b>6</b> to <b>Hull</b>."], draught: ["Healing Draught", 1, "Restore <b>6</b> to your <b>Crew</b>. No timber needed."], tallow: ["Blessed Tallow", 1, "Lift one curse."], knot: ["Clearing Knot", 1, "Clear the junk cards from your deck."] };

  /* ── weaving ────────────────────────────────────────────────────────── */
  var PIC = {
    card: function (n) { return K.svg(200, 112, S.CARDS[n]()); },
    torn: function (n) { return K.svg(200, 112, '<defs><mask id="m"><rect width="200" height="112" fill="#fff"/><path d="M60,-4 L200,-4 L200,96 L168,84 L150,104 L122,72 L96,92 L88,52 L62,40Z" fill="#000"/></mask></defs><g mask="url(#m)">' + S.CARDS[n]() + "</g>"); },
    cap: function (n) { return K.svg(300, 420, A[n]()); },
    capwide: function (n) { return K.svg(252, 172, A[n](), "0 18 300 205"); },
    ghost: function (n) { return K.svg(300, 420, '<defs><mask id="m"><rect width="300" height="420" fill="#000"/><path d="M0,420 L0,300 L300,268 L300,420Z" fill="#fff"/></mask></defs><g mask="url(#m)">' + A[n]() + "</g>"); },
    head: function (n) { return K.svg(100, 100, A.head(A.PEOPLE[n])); },
    hurt: function (n) { return K.svg(100, 100, '<defs><mask id="m"><rect width="100" height="100" fill="#fff"/><path d="M46,-4 L104,-4 L104,104 L70,104 L78,76 L58,66 L72,44 L52,30Z" fill="#000"/></mask></defs><g mask="url(#m)">' + A.head(A.PEOPLE[n]) + "</g>"); },
    me: function (n) { return K.svg(100, 100, A[n](), { thorgrim: "62 34 176 176", thora: "62 34 176 176", eirikur: "80 26 180 180" }[n]); },
    item: function (n) { return K.svg(60, 60, S.ITEMS[n]); },
    bell: function () { return K.svg(200, 200, S.bell()); },
    ship: function (n) { return K.svg(640, 460, A.ship(A.SHIPS[n])); },
    big: function (n) { var v = n.split("@"); return K.svg(1600, 900, S[v[0]](), v[1]); },
    back: function () { return K.svg(188, 263, K.r(0, 0, 188, 263, D.red2) + K.r(10, 10, 168, 243, D.night) + K.r(16, 16, 156, 231, D.red2) + [0, 1, 2].map(function (i) { return K.l("M94," + (38 + i * 14) + " L" + (156 - i * 14) + ",131 L94," + (225 - i * 14) + " L" + (32 + i * 14) + ",131Z", i % 2 ? D.weld : D.fleece, 5); }).join("") + K.at(94, 131, .30, '<g transform="translate(-320 -230)">' + A.ship(Object.assign({}, A.SHIPS.you)) + "</g>")); }
  };
  function weave(root) {
    [].forEach.call((root || document).querySelectorAll("canvas[data-pic]"), function (c) {
      if (c.dataset.done === c.dataset.pic) return; c.dataset.done = c.dataset.pic;
      var q = c.dataset.pic.split(":");
      L.still(c, PIC[q[0]](q[1]), { w: +c.dataset.w, h: +c.dataset.h, thread: +(c.dataset.thread || 2), bare: c.dataset.bare === "none" ? null : (c.dataset.bare || "#9A9484") }).catch(function (e) { console.error(e); });
    });
  }
  var pic = function (what, w, h, o) { o = o || {}; return '<canvas data-pic="' + what + '" data-w="' + w + '" data-h="' + h + '"' + (o.thread ? ' data-thread="' + o.thread + '"' : "") + (o.bare ? ' data-bare="' + o.bare + '"' : "") + ' style="width:' + w + "px;height:" + h + 'px"' + (o.alt ? ' role="img" aria-label="' + o.alt + '"' : ' aria-hidden="true"') + "></canvas>"; };

  /* ── odds. Twenty stitches for the twenty faces of the die. ─────────── */
  var odds = function (mod, target) { return Math.max(1, Math.min(19, 21 - (target || 16) + mod)); };
  function hem(n, lift, hit) { var s = ""; for (var i = 1; i <= 20; i++) s += "<i" + (i === hit ? ' class="hit"' : i > 20 - n ? (i <= 20 - n + (lift || 0) ? ' class="on lift"' : ' class="on"') : "") + "></i>"; return '<div class="hem" aria-hidden="true">' + s + "</div>"; }

  function range(k) {
    var a = k.only ? k.only : k.move ? k.move : k.best, txt = k.only ? "Only at " : k.move ? "Moves to " : k.best ? "Best at " : "Any range";
    var dot = function (x, on, off) { return '<circle cx="' + x + '" cy="7" r="' + (on ? 5.500 : 3.500) + '" fill="' + (on ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.800"' + (off ? ' stroke-dasharray="2 2"' : "") + "/>"; };
    return '<div class="rng"><svg width="38" height="14" viewBox="0 0 38 14" aria-hidden="true"><path d="M13 7h12" stroke="currentColor" stroke-width="2"' + (k.move ? "" : ' stroke-dasharray="3 2"') + "/>" + (k.move ? '<path d="' + (k.move === "close" ? "M16 2.500L11.500 7l4.500 4.500" : "M22 2.500L26.500 7 22 11.500") + '" fill="none" stroke="currentColor" stroke-width="2"/>' : "") + dot(6, a === "close", k.only === "far") + dot(32, a === "far", k.only === "close") + "</svg>" + txt + (a ? a[0].toUpperCase() + a.slice(1) : "") + "</div>";
  }

  /* card(id, { cap, at, full, dead, tag, hit })  dead: "range" | "hurt" | "timber" */
  function card(id, o) {
    o = o || {};
    if (id === "junk") return '<div class="card junk" style="--cloth:' + L.cloth("#6B6557", { depth: .2 }) + '">' + '<div class="pic">' + pic("card:junk", 188, 95) + '</div><div class="body"><h4>Screams in the Rigging</h4><p>Cannot be played.</p><p style="margin-top:auto;padding-bottom:16px">Pay <b>1</b> energy as you discard it to be rid of it for good.</p></div></div>';
    var k = C[id], cap = CAPS[o.cap || "thorgrim"], lift = k.best && o.at === k.best ? 2 : 0, n = odds(cap.st[k.s] + lift), m = odds(cap.st.luk, 20), f = o.full, tag = o.tag || "div";
    var W = f ? 346 : 170, H = f ? 194 : 95, b = L.band(k.s, { size: f ? 30 / 9 : 2, ground: "#1A2229", figure: "#ECE8DC", accent: "#E0B23C" });
    var why = { range: ["wind", k.only === "far" ? "Only at Far" : "Only at Close"], hurt: ["x", (k.crew || ["", "Crew"])[1] + " injured"], timber: ["timber", "No timber"] }[o.dead];
    var h = "<" + tag + (tag === "button" ? ' type="button"' : "") + ' class="card' + (f ? " full" : "") + (o.dead ? " dead is-" + o.dead : "") + '" data-card="' + id + '" data-stat="' + k.s + '" style="--cloth:' + L.cloth({ str: "#8A3F1C", dex: "#265C49", con: "#25536F", cha: "#66305D" }[k.s]) + '">' +
      '<span class="edge" style="background-image:' + b.url + ";background-size:" + b.w + "px " + b.h + 'px"></span><div class="pic">' + pic((o.dead === "hurt" ? "torn:" : "card:") + id, W, H, { bare: "#7E8A86" }) + "</div>" +
      '<span class="cost bead" style="--s:' + (f ? 54 : 32) + 'px">' + k.c + "</span>" + (k.crew && !f ? '<span class="who">' + S.icon("crew", 13) + k.crew[1] + "</span>" : "") + (why ? '<span class="stop">' + S.icon(why[0], 16) + why[1] + "</span>" : "") +
      '<div class="body"><h4>' + k.t + "</h4>" + range(k) + "<p>" + k.sure + "</p>";
    if (f) h += '<div class="roll"><strong>' + n * 5 + "%</strong> " + k.bonus + "<small>" + STAT[k.s] + " roll" + (lift ? ", with +" + lift + " for the range" : "") + "</small></div>" + hem(n, lift) + '<div class="roll" style="margin-top:0"><strong>' + m * 5 + "%</strong> then " + k.big.charAt(0).toLowerCase() + k.big.slice(1).replace(/^<b>/, "<b>") + "<small>Luck roll, only if the first one lands</small></div>" + hem(m) + '<p class="fl">' + k.fl + "</p>";
    else h += '<div class="roll"><strong>' + n * 5 + "%</strong>" + k.bonus + "</div>" + hem(n, lift, o.hit);
    h += "</div>";
    if (k.crew) { var s = ""; for (var i = 0; i < (f ? 34 : 18); i++) s += "<i" + (i > 0 && i % 4 === 2 && Math.floor(i / 4) < k.crew[2] ? ' class="k"' : "") + "></i>"; h += '<span class="fringe" aria-hidden="true">' + s + "</span>"; }
    return h + "</" + tag + ">";
  }
  function stats(k) { return '<ul class="stats">' + Object.keys(STAT).map(function (s) { return "<li class=\"" + (k.st[s] === 10 ? "best" : k.st[s] === 0 ? "worst" : "") + '" title="' + STAT[s] + '">' + S.icon(s, 17) + k.st[s] + "<small>" + (s === "luk" ? "Luck" : STAT[s].slice(0, 3)) + "</small></li>"; }).join("") + "</ul>"; }
  function captain(id, o) {
    o = o || {}; var k = CAPS[id], cl = "--cloth:" + L.cloth({ str: "#8A3F1C", dex: "#265C49", cha: "#66305D" }[k.s]);
    if (!o.open) return '<div class="cap' + (o.spent ? " spent" : "") + '" data-stat="' + k.s + '" style="' + cl + '"><div class="pic">' + pic("capwide:" + id, 252, 172) + "</div>" + (o.curse ? '<span class="chip curse">' + S.icon("raven", 14) + o.curse + "</span>" : "") + '<div class="nm">' + k.n + '</div><div class="ab"><span class="bead">' + k.c + "</span><h5>" + k.ab + '<span class="chip">' + (o.spent ? "Used" : "Once a turn") + "</span></h5><p>" + k.prose + "</p></div></div>";
    return '<div class="cap open" data-stat="' + k.s + '" style="' + cl + '"><div class="pic">' + pic("capwide:" + id, 378, 258, { thread: 2.4 }) + "</div>" + (o.curse ? '<span class="chip curse">' + S.icon("raven", 14) + o.curse + "</span>" : "") + '<div class="nm">' + k.n + '</div><div class="ab"><span class="bead">' + k.c + "</span><h5>" + k.ab + '<span class="chip">Once a turn</span></h5><p>' + k.full + " " + k.roll + '</p><div class="more">' + stats(k) + '<p style="margin-top:9px"><b>' + k.pas + ".</b> " + k.pt + "</p></div></div></div>";
  }
  var item = function (id) { var i = ITEM[id]; return '<button type="button" class="item" data-item="' + id + '" style="--cloth:' + L.cloth("#D8D2C0") + '">' + pic("item:" + id, 64, 64, { thread: 1.6, bare: "none" }) + '<span class="bead">' + i[1] + "</span><span>" + i[0] + "</span></button>"; };
  var face = function (id, s, cls, kind) { return '<span class="face ' + (cls || "") + '" style="width:' + s + "px;height:" + s + 'px;display:block">' + pic((kind || "head") + ":" + id, s, s, { thread: s > 80 ? 1.7 : 1.4 }) + "</span>"; };
  /* state: "" sound, "hurt" damaged, "out" disabled */
  var mark = function (a, state, foe, o) { o = o || {}; var t = o.tag || "span"; return "<" + t + ' class="mark ' + (state || "") + (foe ? " foe" : "") + '" data-area="' + a + '"' + (o.style ? ' style="' + o.style + '"' : "") + (t === "button" ? ' type="button"' : "") + ">" + S.icon(a, 21) + "<small>" + AREA[a] + (o.n !== undefined ? " " + o.n : "") + "</small></" + t + ">"; };
  function bar(v, max, foe, w) { var b = L.band(foe ? "them" : "you", { across: 1, size: 22 / 9, ground: foe ? "#5E6768" : "#A62B22", figure: foe ? "#12181C" : "#E2432F", accent: "#ECE8DC", edge: foe ? "#C9C6BA" : "#ECE8DC" }); return '<div class="bar" style="width:' + (w || 220) + 'px"><i style="width:' + Math.max(0, v / max * 100) + "%;background-image:" + b.url + ";background-size:" + b.w + "px " + b.h + 'px"></i></div>'; }

  window.Parts = { C: C, CAPS: CAPS, ITEM: ITEM, STAT: STAT, AREA: AREA, PIC: PIC, card: card, captain: captain, stats: stats, item: item, face: face, mark: mark, bar: bar, hem: hem, odds: odds, range: range, pic: pic, weave: weave };
})();
