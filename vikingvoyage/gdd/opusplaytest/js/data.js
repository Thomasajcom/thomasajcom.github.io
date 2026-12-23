/* The test fight — every card, captain, ship and number in it.
 *
 * Nothing here is a design decision. The rules come from gdd/gdd-data.js; the
 * numbers fill gaps it leaves open, so that the fight can be played.
 * README.md lists each gap and what was picked for it.
 *
 * A card's effect words (see rules.js, applyEffect):
 *   dmg        {close, far}: damage. null = cannot be played at that range
 *   area       the area it always hits
 *   aim        "close": at Close you choose the area, at Far it hits `area`
 *              "any":   you choose at both ranges
 *   more       extra damage to the same area
 *   second     damage to another area you choose
 *   guard      absorbs damage until your next turn
 *   mend       {area, hull}: repairs, which use supplies
 *   move       "close" | "far"
 *   rams       it moves before it hits, so a wrecked Sail stops it
 *   hold       the enemy cannot change range on its next turn
 *   delay      the enemy's next turn comes later
 *   weaken     the enemy's next attack does this much less
 *   burn       damage to the same area at the start of its next two turns
 *   draw       cards
 *   demand     asks for surrender, if the ship is damaged enough
 *   freeMend   the repair used no supplies
 */

export const NUM = {
  target: 16,          // d20 + statistic, for the bonus
  luckTarget: 20,      // d20 + Luck, for the greater effect
  bestRange: 2,        // added to the roll at the card's best range
  hand: 5,
  energy: 3,
  turn: 100,           // time between one ship's turns
  sailDelay: { sound: 0, damaged: 25, disabled: 50 },
  delay: 50,           // what a "delay" adds
  weapons: { sound: 1, damaged: 0.75, disabled: 0.5 },
  crew: { sound: 1, damaged: 0.75, disabled: 0.5 },
  mendCost: 2,         // supplies per repair
  hullLow: 0.25,       // Hull share at which a demand can be made
  withdrawTurns: 2,
  burnTurns: 2,
  rescueTarget: 11
};

export const AREAS = ["hull", "sail", "weapons", "crew", "cargo"];
export const AREA_NAME = { hull: "Hull", sail: "Sail", weapons: "Weapons", crew: "Crew", cargo: "Cargo" };
export const STAT_NAME = { STR: "Strength", DEX: "Dexterity", CON: "Constitution", CHA: "Charisma", LUK: "Luck" };

export const YOUR_SHIP = {
  name: "Your longship",
  hull: 50, areas: { sail: 22, weapons: 20, crew: 20, cargo: 16 }, supplies: 6
};

export const FOE = {
  id: "greywolf", name: "The Grey Wolf", kind: "Raider", captain: "Ketil Half-Ear",
  hull: 100, areas: { sail: 44, weapons: 42, crew: 76, cargo: 16 }, supplies: 6,
  hits: { axes: 22, soft: 17, rush: [17, 14], rowin: 18, arrows: 16, parting: 12, guard: 10 }, mends: { hull: 12, area: 14 },
  opens: "far", wants: "close",
  blurb: "A raider out of the skerries. Wants to get close and use axes.",
  traits: ["Opens at Far, wants Close", "Falls back to mend when hurt", "Runs if its Weapons are wrecked"]
};

/* ───────────────────────────── CARDS ───────────────────────────── */

export const CARDS = {
  /* Strength */
  axes: { name: "Axes Over the Rail", cost: 1, stat: "STR", area: "hull", dmg: { close: 7, far: null }, best: "close",
    bonus: { more: 4 }, greater: { more: 9 }, flav: "Close enough to know their names." },
  ram: { name: "Ram the Strakes", cost: 2, stat: "STR", area: "hull", dmg: { close: 13, far: 9 }, move: "close", rams: 1, best: "close",
    bonus: { more: 5 }, greater: { more: 5, delay: 1 }, flav: "Oak argues best with oak." },
  spears: { name: "Cast Spears", cost: 1, stat: "STR", area: "hull", aim: "close", dmg: { close: 6, far: 4 }, best: "close",
    bonus: { more: 3 }, greater: { more: 7 }, flav: "Throw first. Count later." },
  rake: { name: "Rake the Oar-Bank", cost: 1, stat: "STR", area: "sail", dmg: { close: 8, far: null }, best: "close",
    bonus: { hold: 1 }, greater: { hold: 1, more: 6 }, art: "art/rake.jpg", flav: "Forty oars, then none." },
  stones: { name: "Ballast Stones", cost: 0, stat: "STR", area: "hull", dmg: { close: 3, far: 2 }, best: "close",
    bonus: { more: 2 }, greater: { more: 5 }, flav: "Everything aboard is a weapon." },

  /* Dexterity */
  fire: { name: "Fire Arrows", cost: 1, stat: "DEX", area: "sail", dmg: { close: 4, far: 7 }, best: "far",
    bonus: { burn: 2 }, greater: { burn: 5 }, flav: "Wool and tallow. It wants to burn." },
  archers: { name: "Pick Off the Archers", cost: 1, stat: "DEX", area: "weapons", dmg: { close: 4, far: 7 }, best: "far",
    bonus: { weaken: 3 }, greater: { weaken: 7 }, flav: "The one who is drawing. Now the next." },
  seam: { name: "Find the Seam", cost: 1, stat: "DEX", area: "hull", aim: "close", dmg: { close: 7, far: 4 }, best: "close",
    bonus: { more: 3 }, greater: { more: 7 }, flav: "Every ship is sewn. Every seam gives." },
  loose: { name: "Loose and Slip Away", cost: 1, stat: "DEX", area: "hull", dmg: { close: 5, far: 5 }, move: "far", best: "close",
    bonus: { guard: 4 }, greater: { guard: 9 }, flav: "Leave them the arrows and the water." },
  hold: { name: "Fire in the Hold", cost: 1, stat: "DEX", area: "cargo", dmg: { close: 5, far: 7 }, best: "far",
    bonus: { more: 4 }, greater: { more: 8 }, flav: "A ship with no timber cannot mend." },
  slip: { name: "Slip the Blow", cost: 0, stat: "DEX", guard: 3, best: null,
    bonus: { draw: 1 }, greater: { draw: 2 }, flav: "Half a length is enough." },

  /* Constitution */
  wall: { name: "Shieldwall", cost: 1, stat: "CON", guard: 7, best: null,
    bonus: { guard: 4 }, greater: { guard: 9 }, flav: "Rim over rim, and wait." },
  patch: { name: "Patch the Breach", cost: 1, stat: "CON", mend: { area: 8, hull: 5 }, best: null,
    bonus: { mendMore: 4 }, greater: { mendMore: 4, freeMend: 1 }, flav: "Tar, wool, and a flat piece of anything." },
  lash: { name: "Lash the Hulls", cost: 1, stat: "CON", guard: 5, hold: 1, only: "close", best: "close",
    bonus: { guard: 4 }, greater: { guard: 4, delay: 1 }, art: "art/lash.jpg", flav: "Nobody leaves until it is settled." },
  back: { name: "Back Oars", cost: 1, stat: "CON", guard: 5, move: "far", best: null,
    bonus: { hold: 1 }, greater: { hold: 1, guard: 5 }, flav: "All together, and away." },

  /* Charisma */
  horn: { name: "Sound the Horn", cost: 1, stat: "CHA", area: "crew", dmg: { close: 5, far: 5 }, best: null,
    bonus: { delay: 1 }, greater: { delay: 1, more: 5 }, flav: "They hear it in their teeth." },
  mock: { name: "Mock Their Fathers", cost: 1, stat: "CHA", area: "crew", dmg: { close: 7, far: 4 }, best: "close",
    bonus: { more: 3 }, greater: { more: 7 }, flav: "Laughter carries over water." },
  terms: { name: "Offer Terms", cost: 1, stat: "CHA", area: "crew", dmg: { close: 5, far: 5 }, demand: 1, best: null,
    bonus: { more: 4 }, greater: { more: 8 }, art: "art/terms.jpg", flav: "Your lives. Our silver. Decide." },
  beat: { name: "Beat the Shields", cost: 0, stat: "CHA", area: "crew", dmg: { close: 3, far: 2 }, best: "close",
    bonus: { weaken: 3 }, greater: { weaken: 6 }, flav: "Let them count the rims." },
  rally: { name: "Rally the Benches", cost: 1, stat: "CHA", draw: 2, best: null,
    bonus: { draw: 1 }, greater: { draw: 1, guard: 6 }, flav: "Pull for the one beside you." },

  /* Crew cards: they leave with the specialist who brings them */
  volley: { name: "Sigrún’s Volley", cost: 2, stat: "DEX", area: "hull", aim: "any", dmg: { close: 8, far: 12 }, best: "far", crew: "sigrun",
    bonus: { second: 5 }, greater: { second: 10 }, art: "art/volley.jpg", flav: "She does not hurry." },
  trim: { name: "Trim the Hold", cost: 1, stat: "CON", mend: { area: 10, hull: 7 }, best: null, crew: "ragna",
    bonus: { draw: 1 }, greater: { draw: 2 }, flav: "A place for everything, and quickly." }
};
for (const id in CARDS) CARDS[id].id = id;

/* ───────────────────────────── CREW ───────────────────────────── */

export const CREW = {
  sigrun: { name: "Sigrún Bow-Hand", role: "Bowmaster", station: "weapons", card: "volley", portrait: "art/sigrun.jpg" },
  ragna: { name: "Ragna Keys", role: "Quartermaster", station: "cargo", card: "trim", portrait: "art/ragna.jpg" }
};

/* ───────────────────────────── CONSUMABLES ───────────────────────────── */

export const ITEMS = {
  pitch: { name: "Pitch Flask", cost: 1, aim: "any", dmg: 9, glyph: "flask", text: "9 damage to an area you choose, at any range." },
  planks: { name: "Tarred Planks", cost: 1, mendHull: 9, glyph: "planks", text: "Mend 9 Hull. Uses no supplies." }
};
for (const id in ITEMS) ITEMS[id].id = id;

/* ───────────────────────────── CAPTAINS ───────────────────────────── */

export const CAPTAINS = {
  thorgrim: {
    name: "Thorgrim", by: "Cold-Iron", role: "The Whaler", portrait: "art/thorgrim.jpg",
    stats: { STR: 10, DEX: 5, CON: 5, CHA: 0, LUK: 5 }, wins: "Sink them",
    how: "Get close and put holes in the Hull. The harpoon drags them to you.",
    ability: { id: "iron", name: "Cold Iron", cost: 2, stat: "STR", area: "hull", dmg: { close: 14, far: 9 }, move: "close", best: null,
      bonus: { hold: 1 }, greater: { hold: 1, more: 7 } },
    passive: { name: "Nothing Wasted", text: "A ship you sink gives up more salvage." },
    deck: ["axes", "axes", "ram", "spears", "spears", "rake", "stones", "lash", "wall", "wall", "patch", "slip"]
  },
  thora: {
    name: "Thora", by: "Wool-Wind", role: "The Sailmaker", portrait: "art/thora.jpg",
    stats: { STR: 0, DEX: 10, CON: 5, CHA: 5, LUK: 5 }, wins: "Strip them",
    how: "Wreck both Weapons and Sail. A ship that cannot fight or leave is beaten.",
    ability: { id: "needle", name: "Needle’s Eye", cost: 2, stat: "DEX", area: "hull", aim: "any", dmg: { close: 9, far: 9 }, best: null,
      bonus: { second: 5 }, greater: { second: 9 } },
    passive: { name: "Mend and Make Do", text: "Your repairs use half the supplies." },
    deck: ["fire", "fire", "archers", "archers", "seam", "loose", "hold", "slip", "wall", "wall", "patch", "back"]
  },
  eirikur: {
    name: "Eirikur", by: "Gull-Tongue", role: "The Skald", portrait: "art/eirikur.jpg",
    stats: { STR: 5, DEX: 0, CON: 5, CHA: 10, LUK: 5 }, wins: "Make them yield",
    how: "Break the Crew, then demand surrender. A Charisma roll decides it.",
    ability: { id: "verse", name: "The Shaming Verse", cost: 2, stat: "CHA", area: "crew", dmg: { close: 9, far: 9 }, demand: 1, best: null,
      bonus: { more: 5 }, greater: { more: 10 } },
    passive: { name: "Sung Home", text: "Your injured specialists are rescued more often." },
    deck: ["horn", "horn", "mock", "mock", "terms", "beat", "rally", "spears", "wall", "wall", "patch", "back"]
  }
};
for (const id in CAPTAINS) CAPTAINS[id].id = id;
