/* Lamplight: cards, captains, items, markers and icons, as HTML. The pictures in them are baked in art/. */
(function () {
  "use strict";
  var A = "art/", img = function (n, alt, x) { return '<img src="' + A + n + '.webp" alt="' + (alt || "") + '" draggable="false" ' + (x || "") + ">"; };

  /* icons: one black shape each, cut by hand */
  var IC = {
    hull: "M2 13c5 9 12 11 22 11s18-3 21-14l2 1c2 14-5 27-16 29H17C7 38 0 27 2 13z",
    sail: "M22 2l5-1v6c7 0 13 1 18 4-4 8-4 15-1 24-5-3-10-4-17-4v15h-5V31c-7 0-13 2-18 5C8 26 8 19 4 11 9 8 15 7 22 7z",
    weapons: "M4 40L25 18l-7-7C24 3 35 1 45 5c1 10-3 20-12 25l-6-7L9 45z",
    crew: "M24 1c10 6 15 15 14 27l6 18H4l6-18C9 16 14 7 24 1zM18 20c-3 0-4 3-3 6s6 3 7 0-1-6-4-6zm12 0c-3 0-5 3-4 6s6 3 7 0 0-6-3-6z",
    cargo: "M11 3h25c5 6 7 13 7 21s-2 16-7 22H11C6 40 4 32 4 24S6 9 11 3zM8 14v4h31v-4zm0 17v4h31v-4z",
    fight: "M4 40L25 18l-7-7C24 3 35 1 45 5c1 10-3 20-12 25l-6-7L9 45z",
    hard: "M3 42l18-21-7-5C18 7 27 3 36 5c2 9-1 18-9 23l-6-5L8 46zM45 42L32 27l6-5 11 16z",
    event: "M1 24C8 12 16 7 25 7s17 6 22 17c-6 11-14 17-23 17S7 35 1 24zm23-11c-7 0-11 5-11 11s5 12 12 11 11-6 10-12-5-10-11-10zm1 5c4 0 5 3 5 6s-2 6-6 6-5-3-5-6 2-6 6-6z",
    port: "M24 1c5 0 8 4 7 8 0 3-2 5-4 6v3h9v5h-9v17c6-1 10-4 11-9l-5 1 7-10 7 10-4-1c-2 10-9 15-19 15S6 42 4 32l-5 1 8-10 7 9-4-1c1 5 5 8 10 9V23h-9v-5h9v-3c-3-1-4-4-4-6 0-5 3-8 8-8zm0 5c-2 0-3 1-3 3s2 3 3 2 2-1 2-3-1-2-2-2z",
    storm: "M12 27C4 27 1 22 2 17s6-7 9-6C13 4 20 1 27 3s9 7 9 10c6-1 11 3 10 8s-5 7-10 6l-6 1 5 1-9 9 4 1-14 9 5-11-5-1 7-9z",
    raid: "M8 47l3-26-5-4V3h7v5h6V2h9v6h6V3h7v14l-4 4 3 26H29V36c0-7-10-7-10 0v11z",
    myth: "M3 44C1 26 6 10 22 9l-6-8 13 7c13 3 18 18 16 36l-6-6-5 7-6-8-5 8-6-8-5 7-4-6zm13-24c-4 0-4 7 0 7s4-7 0-7zm16 0c-4 0-4 7 0 7s4-7 0-7z",
    home: "M1 27C8 12 15 6 24 2l5-2-1 4c8 4 14 11 19 23l-6-1v20H29V35c0-6-10-6-10 0v11H7V26z",
    log: "M8 3c10-2 21-2 32 0l-2 6c1 10 1 21 0 30l3 6c-11 2-22 2-33 0l2-6c1-10 1-20 0-30zm8 9v4h17v-4zm0 9v4h17v-4zm0 9v4h11v-4z",
    cards: "M5 8l20-6 3 9 15 3-6 33-21-4 1-5-5 1zm24 7l4 22 3-20zM10 11l7 23 5-1 4-19z",
    range: "M24 3c12 8 18 21 18 21S36 37 24 45C12 37 6 24 6 24S12 11 24 3zm0 12c-6 0-9 5-9 9s4 9 9 9 9-5 9-9-3-9-9-9z",
    die: "M24 1l20 11 1 23-21 12L3 35l1-23zm0 10L13 30l22 1z",
    tooth: "M6 2c12-3 24-3 36 0-2 18-8 34-18 45C14 36 8 20 6 2z",
    block: "M4 5c13-4 27-4 40 0 1 20-6 34-20 42C10 39 3 25 4 5z"
  };
  function ic(n, s, x) { return '<svg class="ic" viewBox="0 0 48 48" width="' + (s || 24) + '" height="' + (s || 24) + '" aria-hidden="true" ' + (x || "") + '><path fill="currentColor" fill-rule="evenodd" d="' + IC[n] + '"/></svg>'; }

  var STAT = { str: "Strength", dex: "Dexterity", con: "Constitution", cha: "Charisma", luck: "Luck" }, AREA = { hull: "Hull", sail: "Sail", weapons: "Weapons", crew: "Crew", cargo: "Cargo" };
  /* k: atk, def, act or bad. hit: [area, damage]. Every name and number is a placeholder. */
  var C = {
    ram: { t: "Bow First", s: "str", c: 2, k: "atk", tag: "Moves to Close", d: "Deal <b>6</b> to their <b>Hull</b>.", b: "<b>+2</b> damage.", l: "They are pushed back in the turn order.", hit: ["hull", 6], x: 2, move: "close" },
    hew: { t: "Plank Work", s: "str", c: 1, k: "atk", tag: "Only at Close", d: "Deal <b>4</b> to their <b>Hull</b>.", b: "<b>+1</b> damage.", l: "<b>+2</b> damage.", hit: ["hull", 4], x: 1, only: "close" },
    stones: { t: "Thrown Stones", s: "str", c: 1, k: "atk", tag: "Best at Close", d: "Deal <b>3</b> to their <b>Hull</b>. At Close, <b>4</b>.", b: "<b>+1</b> damage.", l: "Also deal <b>2</b> to their <b>Crew</b>.", hit: ["hull", 4], x: 1, best: "close" },
    arrows: { t: "Long Arrows", s: "dex", c: 1, k: "atk", tag: "Best at Far", d: "Deal <b>3</b> to their <b>Crew</b>. At Far, <b>4</b>.", b: "<b>+1</b> damage.", l: "Also deal <b>2</b> to their <b>Weapons</b>.", hit: ["crew", 3], x: 1, best: "far" },
    rigging: { t: "Cut the Lines", s: "dex", c: 1, k: "atk", tag: "Best at Close", d: "Deal <b>4</b> to their <b>Sail</b>. At Close, <b>5</b>.", b: "<b>+2</b> damage.", l: "They are pushed back in the turn order.", hit: ["sail", 5], x: 2, best: "close" },
    volley: { t: "Count to Three", s: "dex", c: 2, k: "atk", tag: "Best at Far", who: ["sigrun", "Sigrún", "Bowmaster", "weapons"], d: "Deal <b>7</b> to <b>any area</b>. At Far, <b>9</b>.", b: "That area cannot be repaired next turn.", bs: "They cannot repair it.", l: "<b>+3</b> damage.", hit: ["any", 7], best: "far" },
    shieldwall: { t: "Shields Up", s: "con", c: 1, k: "def", d: "Block <b>5</b> damage until your next turn.", b: "Block <b>2</b> more.", l: "Block <b>2</b> more again.", block: 5 },
    brace: { t: "Hold Tight", s: "con", c: 1, k: "def", d: "Block <b>3</b> damage, wherever it lands.", b: "Block <b>2</b> more.", l: "Block <b>2</b> more again.", block: 3 },
    scout: { t: "I Heard That", s: "con", c: 1, k: "def", who: ["kari", "Kári", "Scout", "sail"], d: "Block <b>6</b> damage to <b>one area</b> you choose.", b: "Block <b>2</b> more.", l: "Draw <b>1</b> card.", guard: 6 },
    caulk: { t: "Tar and Wool", s: "con", c: 1, k: "def", d: "Repair <b>6</b> of your <b>Hull</b>. Uses timber.", b: "Repair <b>3</b> more.", l: "The timber is not used up.", mend: 6 },
    warcry: { t: "A Bad Song", s: "cha", c: 1, k: "atk", tag: "Best at Close", d: "Deal <b>3</b> to their <b>Crew</b>. At Close, <b>4</b>.", b: "<b>+2</b> damage.", l: "Their next attack deals <b>3</b> less.", hit: ["crew", 4], x: 2, best: "close" },
    terms: { t: "Last Offer", s: "cha", c: 1, k: "act", d: "Deal <b>2</b> to their <b>Crew</b>. Then ask.", b: "A ship damaged enough surrenders. If not, <b>+3</b> to Crew.", bs: "Surrender, or <b>+3</b>.", l: "They are pushed back in the turn order.", hit: ["crew", 2], x: 3 },
    rouse: { t: "Rouse the Oars", s: "cha", c: 1, k: "act", d: "Draw <b>2</b> cards.", b: "Gain <b>1</b> energy.", l: "Block <b>3</b>." },
    water: { t: "Read the Water", s: "cha", c: 0, k: "act", who: ["hjalmar", "Hjalmar", "Navigator", "sail"], d: "Draw <b>1</b> card. See one more enemy turn.", b: "Draw <b>1</b> more.", l: "Gain <b>1</b> energy." },
    junk: { t: "Bad Dream", s: "junk", k: "bad", d: "Cannot be played.", b: "Pay <b>1</b> energy as you discard it, and it is gone for good." }
  };
  var CAPS = {
    thorgrim: { n: "Thorgrim Cold-Iron", role: "The Whaler", wins: "Sinks them", s: "str", st: { str: 10, dex: 5, con: 5, cha: 0, luck: 5 }, ab: "Cold Iron", c: 2, prose: "Harpoon the <b>Hull</b> and haul the enemy to Close.", full: "Harpoon the <b>Hull</b>. At Far, haul the enemy to Close. At Close, it lands harder.", roll: "The line holds. They cannot pull away next turn.", pas: "Nothing Wasted", pt: "A ship you sink gives up more salvage.", q: "It was already dead. I was told.", plays: ["ram", "hew", "stones"] },
    thora: { n: "Thora Wool-Wind", role: "The Sailmaker", wins: "Strips them, area by area", s: "dex", st: { str: 0, dex: 10, con: 5, cha: 5, luck: 5 }, ab: "Needle’s Eye", c: 2, prose: "Strike <b>one area</b> you choose, from any range.", full: "Strike <b>one area</b> you choose, from any range.", roll: "Also damages a second area.", pas: "Mend and Make Do", pt: "Your own area repairs use fewer supplies.", q: "Everything is held together by something.", plays: ["rigging", "arrows", "volley"] },
    eirikur: { n: "Eirikur Gull-Tongue", role: "The Skald", wins: "Breaks their crew, then asks", s: "cha", st: { str: 5, dex: 0, con: 5, cha: 10, luck: 5 }, ab: "The Shaming Verse", c: 2, prose: "A verse about them. Damages their <b>Crew</b>.", full: "Damages their <b>Crew</b>, from any range.", roll: "A ship damaged enough surrenders. If not, more damage to their <b>Crew</b>.", pas: "Sung Home", pt: "Injured specialists are rescued more often.", q: "I only sing what I see. That is the trouble.", plays: ["warcry", "terms", "rouse"] }
  };
  var ITEMS = { pitch: ["Hot Pitch", "Deal <b>6</b> to their <b>Hull</b>."], draught: ["Red Draught", "Heal <b>6</b> of your <b>Crew</b>."], nails: ["Loose Nails", "Deal <b>4</b> to their <b>Crew</b>."], whistle: ["Bone Whistle", "Draw <b>3</b> cards."] };
  var KIND = { atk: "Attack", def: "Defence", act: "Other", bad: "Negative" };
  var odds = function (m) { return Math.max(1, Math.min(19, 21 - 16 + m)); };
  var drop = function (n, on) { return '<span class="drop' + (on === 0 ? " dry" : "") + '">' + img(on === 0 ? "it-nodrop" : "it-drop") + (n === "" ? "" : "<b>" + n + "</b>") + "</span>"; };

  function card(id, o) {
    o = o || {}; var k = C[id], cap = CAPS[o.cap || "thorgrim"], open = o.open, tag = o.tag || "div", m = k.s === "junk" ? 0 : cap.st[k.s] + (k.best && k.best === o.at ? 2 : 0), n = k.s === "junk" ? 0 : odds(m) * 5;
    var h = "<" + tag + (tag === "button" ? ' type="button"' : "") + " " + (o.x || "") + ' class="card ' + k.k + " s-" + k.s + (open ? " open" : "") + (o.dead ? " dead" : "") + '">';
    h += (k.k === "bad" ? "" : drop(k.c)) + '<b class="t">' + k.t + '</b><span class="win"><span>' + img("card-" + id) + "</span></span>" + (k.tag ? '<span class="tag">' + k.tag + "</span>" : "");
    if (open) h += '<span class="type">' + KIND[k.k] + (k.k === "bad" ? "" : ", " + STAT[k.s]) + (k.who ? '<span class="who">' + img("f-" + k.who[0]) + k.who[1] + ", " + k.who[2] + "</span>" : "") + "</span>";
    h += '<span class="txt"><span class="d">' + k.d + "</span>" + (k.k === "bad" ? '<span class="roll bad"><span>' + k.b + "</span></span>" : '<span class="roll">' + ic("die", open ? 30 : 17) + "<b>" + n + "%</b> <span>" + (open ? k.b : k.bs || k.b) + "</span></span>" + (open ? '<span class="roll luck">' + ic("die", 30) + "<b>Luck</b> <span>" + k.l + "</span></span>" : "")) + "</span>";
    if (o.dead) h += '<span class="why">' + ({ range: k.only === "close" ? "Too far away" : "Too close", hurt: "Sigrún is hurt", timber: "No timber left" }[o.dead]) + "</span>";
    return h + "</" + tag + ">";
  }
  function stats(k) { return '<span class="stats">' + Object.keys(STAT).map(function (s) { return '<span class="s-' + s + (k.st[s] === 10 ? " best" : k.st[s] ? "" : " none") + '"><b>' + k.st[s] + "</b>" + STAT[s] + "</span>"; }).join("") + "</span>"; }
  function captain(id, o) {
    o = o || {}; var k = CAPS[id], tag = o.tag || "div", h = "<" + tag + (tag === "button" ? ' type="button"' : "") + " " + (o.x || "") + ' class="cap ' + id + (o.open ? " open" : "") + (o.spent ? " spent" : "") + '">' + img("por-" + id, k.n, 'class="por"');
    h += (o.curse ? '<span class="curse">' + o.curse + "</span>" : "") + '<b class="t">' + k.n + "</b>" + '<span class="abl">' + drop(k.c) + '<span class="ab"><b>' + k.ab + '</b><i class="chip">' + (o.spent ? "Used" : "1 a turn") + '</i><span class="d">' + (o.open ? k.full : k.prose) + "</span></span></span>";
    if (o.open) h += '<span class="more"><span class="roll">' + ic("die", 24) + "<b>" + odds(10) * 5 + "%</b><span>" + k.roll + "</span></span>" + (o.curse ? '<span class="cd"><b>' + o.curse + ".</b> His Charisma rolls lose 2 for the next two fights.</span>" : "") + "<span><b>" + k.pas + ".</b> " + k.pt + "</span>" + stats(k) + "<em>“" + k.q + "”</em></span>";
    return h + "</" + tag + ">";
  }
  function item(id, x) { return '<button type="button" class="item" ' + (x || "") + ">" + img("it-" + id) + "<b>" + ITEMS[id][0] + "</b></button>"; }
  function lvl(v, x) { return v <= 0 ? "out" : v / x < .62 ? "hurt" : "fine"; }
  function mark(a, v, x, o) { o = o || {}; var l = lvl(v, x), tag = o.tag || "span"; return "<" + tag + (tag === "button" ? ' type="button"' : "") + ' class="mk ' + l + " " + (o.cls || "") + '" ' + (o.x || "") + '><span class="pt">' + ic(a, 27) + (v <= 0 ? "" : "<b>" + v + "</b>") + "</span><small>" + AREA[a] + (v <= 0 ? " out" : "") + "</small></" + tag + ">"; }
  function bar(v, x, cls) { return '<span class="bar ' + (cls || "") + '" role="img" aria-label="' + v + " of " + x + '"><i style="width:' + Math.max(0, v / x * 100) + '%"></i></span>'; }
  window.Parts = { ic: ic, img: img, C: C, CAPS: CAPS, STAT: STAT, AREA: AREA, ITEMS: ITEMS, odds: odds, drop: drop, card: card, stats: stats, captain: captain, item: item, mark: mark, bar: bar, lvl: lvl };
})();
