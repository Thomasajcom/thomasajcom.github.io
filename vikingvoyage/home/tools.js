/* Viking Voyage: every tool, sketch and page around the game, listed on the home page.
 *
 * Add a line and it shows up.
 *   name  what it is called        note  one short line: what you do there
 *   href  a page in this repo as a link from the repo's top folder (the site keeps the same folders),
 *         anything else as a full address
 *   tag   optional small label, e.g. "Invite only"
 *   here  true while the page is only in this repo: thomasaj.com then leaves the line out,
 *         so nobody meets a dead link. Take it away once the page is published.
 */
window.TOOLS = {
  /* Every look has the same four pages, and the same ten pictures in shots/. `pick` puts it in the page's look picker. */
  looks: [
    { id: "tale", name: "Tall Tale", pick: true, note: "Bright, bold and funny. The saga as it gets told at the feast." },
    { id: "lamp", name: "Lamplight", pick: true, note: "A painted night sea, and the only lamp on it." },
    { id: "ash", name: "Ash and Gold", pick: true, note: "A small ship among enormous things. Dark and quiet." },
    { id: "tide", name: "Black Tide", pick: true, note: "Black ink, dirty paint, dead giants, and people who are used to them." },
    { id: "ring", name: "Ringbreaker", pick: true, note: "A burning tree on every horizon, and the serpent that let go." },
    { id: "look", name: "Red Thread", tag: "Dropped", note: "The whole game as one woven wall hanging. Hard to read, so it is out." }
  ],
  groups: [
    { title: "Play", items: [
      { name: "Test fight, Opus version", note: "One sea fight on a 3D sea. Best on a computer.", href: "https://thomasaj.com/vikingvoyage/gdd/opusplaytest/" },
      { name: "Test fight, Fable version", note: "Built separately, with three enemies to pick from.", href: "https://thomasaj.com/vikingvoyage/gdd/fableplaytest/" },
      { name: "The village", note: "Twelve small games, the mead hall, and a village to defend.", href: "gdd/village.html" },
      { name: "Voyage maps", note: "Sail a map drawn by the rules, or draw another.", href: "assets/map/index.html" }
    ] },
    { title: "Look around", items: [
      { name: "The raid for the Bell", note: "The watchtower, the choice and the boss. Your choice changes him.", href: "assets/places/bell-raid.html" },
      { name: "The six places", note: "Every place at sea, by day, on a cold morning and at dusk.", href: "assets/places/six-places.html" },
      { name: "One place, four ways", note: "A clear fight, a fog fight, an encounter and a saga page.", href: "assets/places/place-study.html" },
      { name: "The ten enemies", note: "Each with a picture, its moves and how to beat it.", href: "assets/enemies/index.html" }
    ] },
    { title: "Make", items: [
      { name: "Card Designer", tag: "Invite only", note: "Write cards and captains together. Saves by itself.", href: "https://claude.ai/artifact/KNoTUK3AfiKXu5S4rcuHaL" },
      { name: "Encounter Designer", tag: "Invite only", note: "Write encounters and play them at once. Saves by itself.", href: "https://claude.ai/artifact/39Tqs54wveBgejsqjkczD7" },
      { name: "Card Forge", tag: "Older", note: "The first card tool. Saves in your own browser.", href: "https://thomasaj.com/vikingvoyage/cardcreator/" },
      { name: "The Smithy", note: "Lay out a card by hand, piece by piece.", href: "https://thomasaj.com/vikingvoyage/cardcreator/smithy.html" }
    ] },
    { title: "Read", items: [
      { name: "The design document", note: "Every decision, open question and rejected idea.", href: "gdd/" }
    ] },
    { title: "Older screens and looks", items: [
      { name: "Combat screen", tag: "Older rules", note: "A full fight, with everything on screen at once.", href: "assets/combat/combat-screen.html", here: true },
      { name: "Card Foundry", tag: "Older rules", note: "Every kind of card, in every state.", href: "assets/cards/card-foundry.html", here: true },
      { name: "Vellum & Iron", note: "Another art direction. Not chosen yet.", href: "assets/card-preview.html", here: true },
      { name: "Stonecut", note: "A third art direction. Not chosen yet.", href: "assets/handcut/stonecut-preview.html", here: true },
      { name: "Captain card, three ways", tag: "Settled", note: "Three layouts for the ability panel.", href: "assets/cards/_leader-hero-variants.html", here: true },
      { name: "Ability wording", tag: "Settled", note: "Plain sentences beside card shorthand.", href: "assets/cards/_ability-grammar-compare.html", here: true }
    ] }
  ]
};
