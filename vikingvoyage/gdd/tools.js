/* Viking Voyage — every tool and page around the design, listed on the design page.
 *
 * Add a line to `groups` and it shows up. index.html only needs <div id="tools"></div>.
 *   name  what it is called       note  one short line: what you do there
 *   href  a page in this repo as a relative link (the site keeps the same folders,
 *         see assets/export.mjs), anything else as a full address
 *   tag   optional small label, e.g. "Invite only"
 *   here  true while the page is only in this repo: thomasaj.com then leaves the line out,
 *         so nobody meets a dead link. Take it away once the page is published.
 */
(function () {
  "use strict";
  var LIVE = "https://thomasaj.com/vikingvoyage/";
  var groups = [
    { title: "Play", items: [
      { name: "Test fight, Opus version", note: "One sea fight, on a 3D sea. Best on a computer.", href: LIVE + "gdd/opusplaytest/" },
      { name: "Test fight, Fable version", note: "Built separately, with three enemies to pick from.", href: LIVE + "gdd/fableplaytest/" },
      { name: "The village", note: "Ideas for home, with a sketch you can play.", href: "village.html" }
    ] },
    { title: "The look: Red Thread", items: [
      { name: "The look", tag: "New", note: "The whole game as one woven wall hanging. Start here.", href: "../assets/look/index.html" },
      { name: "The battle", tag: "New", note: "Play cards, tear sails, sink them. Best on a computer.", href: "../assets/look/screens.html#battle" },
      { name: "Cards and captains", tag: "New", note: "Every kind of card, in every state.", href: "../assets/look/cards.html" },
      { name: "Every screen", tag: "New", note: "Title, map, port, village, feast and the rest, to click through.", href: "../assets/look/screens.html#title" }
    ] },
    { title: "The look: Tall Tale", items: [
      { name: "The look", tag: "New", note: "The saga as it gets told at the feast. Bright, bold and funny. Start here.", href: "../assets/tale/index.html" },
      { name: "The battle", tag: "New", note: "The enemy shouts what comes next. Best on a computer.", href: "../assets/tale/screens.html#battle" },
      { name: "Cards and captains", tag: "New", note: "Every kind of card, in every state.", href: "../assets/tale/cards.html" },
      { name: "Every screen", tag: "New", note: "Title, map, feast, village and the rest, to click through.", href: "../assets/tale/screens.html#title" }
    ] },
    { title: "The look: Lamplight", items: [
      { name: "The look", tag: "New", note: "A painted night sea, and the only lamp on it. Start here.", href: "../assets/lamp/index.html" },
      { name: "The battle", tag: "New", note: "What they do next hangs above their ship. Best on a computer.", href: "../assets/lamp/screens.html#battle" },
      { name: "Cards and captains", tag: "New", note: "Every kind of card, in every state.", href: "../assets/lamp/cards.html" },
      { name: "Every screen", tag: "New", note: "Title, map, feast, village and the rest, to click through.", href: "../assets/lamp/screens.html#title" }
    ] },
    { title: "The look: Ash and Gold", items: [
      { name: "The look", tag: "New", note: "A small ship among enormous things. Dark and quiet. Start here.", href: "../assets/ash/index.html" },
      { name: "The battle", tag: "New", note: "You stand behind your captain. Best on a computer.", href: "../assets/ash/screens.html#battle" },
      { name: "Cards and captains", tag: "New", note: "Every kind of card, in every state.", href: "../assets/ash/cards.html" },
      { name: "Every screen", tag: "New", note: "Title, map, feast, village and the rest, to click through.", href: "../assets/ash/screens.html#title" }
    ] },
    { title: "The look: Black Tide", items: [
      { name: "The look", tag: "New", note: "Black ink, dirty paint, dead giants and people who are used to them. Start here.", href: "../assets/tide/index.html" },
      { name: "The battle", tag: "New", note: "The black climbs as your Hull fails. Best on a computer.", href: "../assets/tide/screens.html#battle" },
      { name: "Cards and captains", tag: "New", note: "Every kind of card, in every state.", href: "../assets/tide/cards.html" },
      { name: "Every screen", tag: "New", note: "Title, map, feast, village and the rest, to click through.", href: "../assets/tide/screens.html#title" }
    ] },
    { title: "The look: Ringbreaker", items: [
      { name: "The look", tag: "New", note: "A burning tree on every horizon, and the serpent that let go. Start here.", href: "../assets/ring/index.html" },
      { name: "The battle", tag: "New", note: "Warm light is you. Cold light is them. Best on a computer.", href: "../assets/ring/screens.html#battle" },
      { name: "Cards and captains", tag: "New", note: "Every kind of card, in every state.", href: "../assets/ring/cards.html" },
      { name: "Every screen", tag: "New", note: "Title, map, feast, village and the rest, to click through.", href: "../assets/ring/screens.html#title" }
    ] },
    { title: "Make", items: [
      { name: "Card Designer", tag: "Invite only", note: "Write cards and captains together. Saves by itself.", href: "https://claude.ai/artifact/KNoTUK3AfiKXu5S4rcuHaL" },
      { name: "Card Forge", tag: "Older", note: "The first card tool. Saves in your own browser.", href: LIVE + "cardcreator/" },
      { name: "The Smithy", note: "Lay out a card by hand, piece by piece.", href: LIVE + "cardcreator/smithy.html" }
    ] },
    { title: "Older screens and looks", items: [
      { name: "Combat screen", tag: "Older rules", note: "A full fight, with everything on screen at once.", href: "../assets/combat/combat-screen.html", here: true },
      { name: "Card Foundry", tag: "Older rules", note: "Every kind of card, in every state.", href: "../assets/cards/card-foundry.html", here: true },
      { name: "Vellum & Iron", note: "Another art direction. Not chosen yet.", href: "../assets/card-preview.html", here: true },
      { name: "Stonecut", note: "A third art direction. Not chosen yet.", href: "../assets/handcut/stonecut-preview.html", here: true },
      { name: "Captain card, three ways", tag: "Settled", note: "Three layouts for the ability panel.", href: "../assets/cards/_leader-hero-variants.html", here: true },
      { name: "Ability wording", tag: "Settled", note: "Plain sentences beside card shorthand.", href: "../assets/cards/_ability-grammar-compare.html", here: true }
    ] }
  ];

  if (/(^|\.)thomasaj\.com$/.test(location.hostname)) groups = groups.map(function (g) {
    return { title: g.title, items: g.items.filter(function (t) { return !t.here; }) };
  }).filter(function (g) { return g.items.length; });

  var box = document.getElementById("tools");
  if (!box) return;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  box.className = "tools";
  box.setAttribute("role", "region");
  box.setAttribute("aria-labelledby", "tools-title");
  box.innerHTML = '<h2 id="tools-title">Tools and pages</h2><div class="tools-grid" data-groups="' + groups.length + '">' + groups.map(function (g) {
    return "<section><h3>" + esc(g.title) + "</h3><ul>" + g.items.map(function (t) {
      return '<li><a href="' + esc(t.href) + '"><b>' + esc(t.name) + "</b>" + (t.tag ? ' <span class="tag">' + esc(t.tag) + "</span>" : "") + "<small>" + esc(t.note) + "</small></a></li>";
    }).join("") + "</ul></section>";
  }).join("") + "</div>";
})();
