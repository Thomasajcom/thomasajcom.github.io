/* Viking Voyage — the test fight.
 *
 * EVERY NUMBER IN THE BUILD LIVES IN THIS FILE.
 *
 * None of them is a design decision. The GDD lists these quantities as unset,
 * and they stay unset there. They were picked so one fight can be played, and
 * they are meant to be changed: edit a number, reload the page.
 *
 * The three numbers the GDD has decided are marked "GDD".
 *
 * After changing anything, check that fights still end:
 *   node play/test/sim.mjs
 */
(function (root) {
  const VV = (root.VV = root.VV || {});

  VV.T = {
    /* ── dice ─────────────────────────────────────────────────────────── */
    dice: {
      target: 16,         // GDD: d20 + statistic against 16
      luckTarget: 20,     // the second d20 + Luck, for the greater effect
      favouredRange: 2    // added to the roll when a card is at its best range
    },
    stats: { best: 10, middle: 5, worst: 0 },   // GDD

    /* ── the player's Speed steps: hand and energy are fixed per step ─── */
    rigs: {
      steady: { name: 'Steady', hand: 5, energy: 3, interval: 6 },
      swift:  { name: 'Swift',  hand: 3, energy: 2, interval: 4 }
    },

    /* ── the player's longship ────────────────────────────────────────── */
    player: { hull: 40, sail: 14, weapons: 10, crew: 10, cargo: 8, timber: 4 },

    /* ── what a damaged or disabled area costs its owner ──────────────── */
    sailDelay:         { sound: 0, damaged: 1, disabled: 2 },  // added to the gap between turns
    weaponsPenalty:    { sound: 0, damaged: 1, disabled: 2 },  // off the player's weapon damage
    enemyWeaponsPenalty: { sound: 0, damaged: 3, disabled: 0 }, // off an enemy attack (disabled = no attacks at all)
    crewRepairPenalty: { sound: 0, damaged: 1, disabled: 3 },  // off every repair
    cargoTimberLoss:   { damaged: 0.5, disabled: 1 },          // share of timber burned when Cargo reaches that state

    /* ── repair ───────────────────────────────────────────────────────── */
    repairTimber: 2,          // timber used by one repair card
    thoraRepairTimber: 1,     // Mend and Make Do: her area repairs

    /* ── ways to win ──────────────────────────────────────────────────── */
    surrenderHull: 0.25,      // Hull at or below this share counts as "nearly gone"
    withdrawTurns: 2,         // enemy turns before a disarmed ship is away

    /* ── captain abilities ────────────────────────────────────────────── */
    abilities: {
      coldIron: { cost: 2, a: 4, close: 7, c: 3 },   // far: a + haul in · close: close · greater: +c
      needle:   { cost: 2, a: 5, b: 3, c: 5 },       // first area a · second area b · greater: second area c
      verse:    { cost: 2, a: 5, b: 3, c: 2 }        // crew a · cannot surrender yet: +b · greater: +c
    },

    /* ── consumables ──────────────────────────────────────────────────── */
    consumables: {
      pitch:   { cost: 1, a: 6 },    // damage to Hull
      draught: { cost: 1, a: 6 }     // restores your Crew area, no timber
    },

    /* ── cards.  a = the sure effect, b = the bonus, c = the greater effect ── */
    cards: {
      hew:        { cost: 1, a: 4, b: 1, c: 2 },
      ram:        { cost: 2, a: 6, b: 2, d: 2 },             // d = how far their turn is pushed back
      rake:       { cost: 2, a: 6, c: 3 },
      stones:     { cost: 1, a: 3, close: 4, b: 1, c: 2 },
      arrows:     { cost: 1, a: 3, far: 4, b: 1, c: 2 },
      rigging:    { cost: 1, a: 4, close: 5, b: 2, d: 2 },
      spearmen:   { cost: 1, a: 4, b: 2, c: 3 },
      marked:     { cost: 2, a: 6, b: 2, c: 2 },
      fallaway:   { cost: 1, a: 3, b: 2, c: 3 },
      burn:       { cost: 1, a: 4, close: 5, b: 2, c: 2 },
      shieldwall: { cost: 1, a: 5, b: 2, c: 2 },
      brace:      { cost: 0, a: 3, b: 2 },
      lash:       { cost: 1, a: 4, b: 3, c: 3 },
      caulk:      { cost: 1, a: 6, b: 3 },
      mend:       { cost: 1, a: 5, b: 3, c: 3 },
      warcry:     { cost: 1, a: 3, close: 4, b: 2, c: 3 },
      terms:      { cost: 1, a: 2, b: 3, d: 2 },
      rouse:      { cost: 1, a: 2, b: 1, c: 3 }
    },

    /* ── enemy ships.  interval = the gap between their turns ─────────── */
    enemies: {
      raider: {
        hull: 56, sail: 28, weapons: 16, crew: 28, cargo: 12, timber: 1, interval: 6,
        axes: 10, rush: 7, hack: 7, row: 4, spears: 4, rearm: 7
      },
      archers: {
        hull: 44, sail: 20, weapons: 14, crew: 20, cargo: 10, timber: 1, interval: 4,
        volleyCrew: 5, volleySail: 5, fire: 4, volleyHull: 6, fallback: 3, knives: 3, rearm: 5
      },
      zealot: {
        hull: 66, sail: 32, weapons: 20, crew: 34, cargo: 14, timber: 3, interval: 6,
        greatAxes: 12, hewMast: 8, storm: 7, oars: 4, hurled: 5, rearm: 8, splice: 8
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
