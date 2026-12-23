/* Viking Voyage — the test fight: cards, captains, abilities, consumables.
 *
 * Words and rules live here. Numbers live in tuning.js: {a}, {b}, {c} in a
 * card's text are filled from VV.T.cards[id].
 *
 * A card has five things (GDD, "The deck"): a guaranteed effect, a roll
 * effect, an energy cost, a primary statistic, and any range preference.
 *
 *   bands   which range the card can be played at
 *   best    the range it is stronger at (also adds to the roll)
 *   shift   the range it moves the fight to
 *   target  null       the card names its own area
 *           'enemy'    you choose an enemy area, at any range
 *           'close'    you choose at Close; at Far it lands on the Hull
 *           'own'      you choose one of your own areas
 */
(function (root) {
  const VV = (root.VV = root.VV || {});
  const T = VV.T;

  const CARDS = (VV.CARDS = {});
  function card(id, def) {
    def.id = id;
    def.v = T.cards[id];
    def.cost = def.v.cost;
    def.kind = 'card';
    CARDS[id] = def;
  }
  const BOTH = { close: true, far: true };
  const CLOSE = { close: true, far: false };

  /* ── Strength: heavy attacks, ramming, brute tactics ─────────────────── */

  card('hew', {
    title: 'Hew the Strakes', family: 'Axe work', stat: 'STR', bands: CLOSE,
    sure: 'Deal <b>{a}</b> to <b>Hull</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: '<b>+{c}</b> more.',
    flavour: 'A plank is only a promise.',
    fx: {
      sure(g, v) { g.strike('hull', v.a); },
      bonus(g, v) { g.strike('hull', v.b, { follow: true }); },
      greater(g, v) { g.strike('hull', v.c, { follow: true }); }
    }
  });

  card('ram', {
    title: 'Ramming Stroke', family: 'Oar work', stat: 'STR', bands: BOTH, shift: 'close',
    sure: 'Close in. Deal <b>{a}</b> to <b>Hull</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: 'Their next turn is pushed back.',
    flavour: 'Every back on every bench.',
    fx: {
      sure(g, v) { g.move('close'); g.strike('hull', v.a); },
      bonus(g, v) { g.strike('hull', v.b, { follow: true }); },
      greater(g, v) { g.delayEnemy(v.d); }
    }
  });

  card('rake', {
    title: 'Rake the Oar-Bank', family: 'Oar work', stat: 'STR', bands: BOTH, shift: 'close',
    sure: 'Close in. Deal <b>{a}</b> to <b>Sail</b>.',
    bonus: 'They cannot change range until your next turn.',
    greater: 'Also deal <b>{c}</b> to <b>Crew</b>.',
    flavour: 'Oars are cheaper than men. Take the oars.',
    fx: {
      sure(g, v) { g.move('close'); g.strike('sail', v.a); },
      bonus(g) { g.hold('enemy'); },
      greater(g, v) { g.strike('crew', v.c, { follow: true }); }
    }
  });

  card('stones', {
    title: 'Stones from the Hold', family: 'Brute work', stat: 'STR', bands: BOTH, best: 'close',
    sure: 'Deal <b>{a}</b> to <b>Hull</b>. At Close, <b>{close}</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: 'Also deal <b>{c}</b> to <b>Crew</b>.',
    flavour: 'Ballast, until it is needed.',
    fx: {
      sure(g, v) { g.strike('hull', g.at('close') ? v.close : v.a); },
      bonus(g, v) { g.strike('hull', v.b, { follow: true }); },
      greater(g, v) { g.strike('crew', v.c, { follow: true }); }
    }
  });

  /* ── Dexterity: precision, targeting areas, deft manoeuvres ──────────── */

  card('arrows', {
    title: 'Loose Arrows', family: 'Bow work', stat: 'DEX', bands: BOTH, best: 'far',
    sure: 'Deal <b>{a}</b> to <b>Crew</b>. At Far, <b>{far}</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: 'Also deal <b>{c}</b> to <b>Weapons</b>.',
    flavour: 'Count the swell, not the men.',
    fx: {
      sure(g, v) { g.strike('crew', g.at('far') ? v.far : v.a); },
      bonus(g, v) { g.strike('crew', v.b, { follow: true }); },
      greater(g, v) { g.strike('weapons', v.c, { follow: true }); }
    }
  });

  card('rigging', {
    title: 'Cut the Rigging', family: 'Blade work', stat: 'DEX', bands: BOTH, best: 'close',
    sure: 'Deal <b>{a}</b> to <b>Sail</b>. At Close, <b>{close}</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: 'Their next turn is pushed back.',
    flavour: 'One rope holds up all the others.',
    fx: {
      sure(g, v) { g.strike('sail', g.at('close') ? v.close : v.a); },
      bonus(g, v) { g.strike('sail', v.b, { follow: true }); },
      greater(g, v) { g.delayEnemy(v.d); }
    }
  });

  card('spearmen', {
    title: 'Pin the Spearmen', family: 'Bow work', stat: 'DEX', bands: BOTH,
    sure: 'Deal <b>{a}</b> to <b>Weapons</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: 'Their next attack does <b>{c}</b> less.',
    flavour: 'A raised arm is a target.',
    fx: {
      sure(g, v) { g.strike('weapons', v.a); },
      bonus(g, v) { g.strike('weapons', v.b, { follow: true }); },
      greater(g, v) { g.weaken(v.c); }
    }
  });

  card('marked', {
    title: 'The Chosen Mark', family: 'Bow work', stat: 'DEX', bands: BOTH, best: 'close', target: 'close',
    sure: 'Deal <b>{a}</b> to an area you choose. At Far it lands on the <b>Hull</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: '<b>+{c}</b> more.',
    flavour: 'Close enough to choose.',
    fx: {
      sure(g, v, t) { g.strike(t, v.a); },
      bonus(g, v, t) { g.strike(t, v.b, { follow: true }); },
      greater(g, v, t) { g.strike(t, v.c, { follow: true }); }
    }
  });

  card('fallaway', {
    title: 'Fire and Fall Away', family: 'Sail work', stat: 'DEX', bands: BOTH, shift: 'far',
    sure: 'Pull away. Deal <b>{a}</b> to <b>Crew</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: 'Block <b>{c}</b>.',
    flavour: 'Let them row after an empty sea.',
    fx: {
      sure(g, v) { g.move('far'); g.strike('crew', v.a); },
      bonus(g, v) { g.strike('crew', v.b, { follow: true }); },
      greater(g, v) { g.block(v.c); }
    }
  });

  card('burn', {
    title: 'Burn the Hold', family: 'Fire work', stat: 'DEX', bands: BOTH, best: 'close',
    sure: 'Deal <b>{a}</b> to <b>Cargo</b>. At Close, <b>{close}</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: 'Also deal <b>{c}</b> to <b>Hull</b>.',
    flavour: 'What they cannot mend with, they cannot mend.',
    fx: {
      sure(g, v) { g.strike('cargo', g.at('close') ? v.close : v.a); },
      bonus(g, v) { g.strike('cargo', v.b, { follow: true }); },
      greater(g, v) { g.strike('hull', v.c, { follow: true }); }
    }
  });

  /* ── Constitution: holding the line, soaking damage, repairs ─────────── */

  card('shieldwall', {
    title: 'Shieldwall', family: 'Holding the line', stat: 'CON', bands: BOTH,
    sure: 'Block <b>{a}</b> damage until your next turn.',
    bonus: 'Block <b>{b}</b> more.',
    greater: 'Block <b>{c}</b> more.',
    flavour: 'Rim over rim. Nobody steps back.',
    fx: {
      sure(g, v) { g.block(v.a); },
      bonus(g, v) { g.block(v.b); },
      greater(g, v) { g.block(v.c); }
    }
  });

  card('brace', {
    title: 'Brace the Benches', family: 'Holding the line', stat: 'CON', bands: BOTH,
    sure: 'Block <b>{a}</b> damage until your next turn.',
    bonus: 'Block <b>{b}</b> more.',
    greater: 'Draw a card.',
    flavour: 'Feet against the ribs of the ship.',
    fx: {
      sure(g, v) { g.block(v.a); },
      bonus(g, v) { g.block(v.b); },
      greater(g) { g.draw(1); }
    }
  });

  card('lash', {
    title: 'Lash the Hulls', family: 'Seamanship', stat: 'CON', bands: CLOSE,
    sure: 'The range cannot change until your next turn. Block <b>{a}</b>.',
    bonus: 'Block <b>{b}</b> more.',
    greater: 'Deal <b>{c}</b> to <b>Crew</b>.',
    flavour: 'Now it is one deck, and one of us leaves it.',
    fx: {
      sure(g, v) { g.hold('both'); g.block(v.a); },
      bonus(g, v) { g.block(v.b); },
      greater(g, v) { g.strike('crew', v.c, { follow: true }); }
    }
  });

  card('caulk', {
    title: 'Caulk the Breach', family: 'Repair', stat: 'CON', bands: BOTH, repair: 'hull',
    sure: 'Repair <b>{a}</b> <b>Hull</b>. Uses timber.',
    bonus: 'Repair <b>{b}</b> more.',
    greater: 'The timber is not used.',
    flavour: 'Tar, moss and bad language.',
    fx: {
      sure(g, v) { g.spendTimber('hull'); g.repair('player', 'hull', v.a); },
      bonus(g, v) { g.repair('player', 'hull', v.b, { follow: true }); },
      greater(g) { g.refundTimber(); }
    }
  });

  card('mend', {
    title: 'Mend and Splice', family: 'Repair', stat: 'CON', bands: BOTH, repair: 'area', target: 'own',
    sure: 'Repair <b>{a}</b> to one of your areas. Uses timber.',
    bonus: 'Repair <b>{b}</b> more.',
    greater: 'Block <b>{c}</b>.',
    flavour: 'Good enough to sail on. That is all it has to be.',
    fx: {
      sure(g, v, t) { g.spendTimber(t); g.repair('player', t, v.a); },
      bonus(g, v, t) { g.repair('player', t, v.b, { follow: true }); },
      greater(g, v) { g.block(v.c); }
    }
  });

  /* ── Charisma: nerve, rallying, intimidation, driving surrender ───────
     Charisma effects hit the enemy's people, so they damage the Crew area. */

  card('warcry', {
    title: 'War Cry', family: 'Nerve', stat: 'CHA', bands: BOTH, best: 'close', words: true,
    sure: 'Deal <b>{a}</b> to <b>Crew</b>. At Close, <b>{close}</b>.',
    bonus: '<b>+{b}</b> damage.',
    greater: 'Their next attack does <b>{c}</b> less.',
    flavour: 'They hear it before they see the shields.',
    fx: {
      sure(g, v) { g.strike('crew', g.at('close') ? v.close : v.a, { words: true }); },
      bonus(g, v) { g.strike('crew', v.b, { follow: true }); },
      greater(g, v) { g.weaken(v.c); }
    }
  });

  card('terms', {
    title: 'Offer Terms', family: 'Parley', stat: 'CHA', bands: BOTH, words: true, demand: true,
    sure: 'Deal <b>{a}</b> to <b>Crew</b>.',
    bonus: 'A ship that is damaged enough surrenders. If it cannot yet, <b>+{b}</b> to <b>Crew</b>.',
    greater: 'Their next turn is pushed back.',
    flavour: 'Every man aboard has a price. Most would settle for breath.',
    fx: {
      sure(g, v) { g.strike('crew', v.a, { words: true }); },
      bonus(g, v) { if (!g.demand()) g.strike('crew', v.b, { follow: true }); },
      greater(g, v) { g.delayEnemy(v.d); }
    }
  });

  card('rouse', {
    title: 'Rouse the Rowers', family: 'Rallying', stat: 'CHA', bands: BOTH,
    sure: 'Draw <b>{a}</b> cards.',
    bonus: 'Gain <b>{b}</b> energy.',
    greater: 'Block <b>{c}</b>.',
    flavour: 'A tired crew still has one more pull in it.',
    fx: {
      sure(g, v) { g.draw(v.a); },
      bonus(g, v) { g.gainEnergy(v.b); },
      greater(g, v) { g.block(v.c); }
    }
  });

  /* ═════════════════════ CAPTAIN ABILITIES ═════════════════════
     Always available, once per turn, priced to use most of a turn's energy.
     Each works like a card: a guaranteed effect, then a roll on the
     captain's best statistic. */

  const ABILITIES = (VV.ABILITIES = {});
  function ability(id, def) {
    def.id = id;
    def.v = T.abilities[id];
    def.cost = def.v.cost;
    def.kind = 'ability';
    def.bands = BOTH;
    ABILITIES[id] = def;
  }

  ability('coldIron', {
    title: 'Cold Iron', stat: 'STR',
    sure: 'Harpoon the <b>Hull</b> for <b>{a}</b>. At Far, haul them to Close. At Close, deal <b>{close}</b> instead.',
    short: 'Harpoon the <b>Hull</b>: <b>{a}</b> and haul them Close, or <b>{close}</b> at Close.',
    bonus: 'The line holds. They cannot change range until your next turn.',
    greater: '<b>+{c}</b> damage.',
    fx: {
      sure(g, v) {
        if (g.at('far')) { g.strike('hull', v.a); g.move('close', { harpoon: true }); }
        else g.strike('hull', v.close);
      },
      bonus(g) { g.hold('enemy'); },
      greater(g, v) { g.strike('hull', v.c, { follow: true }); }
    }
  });

  ability('needle', {
    title: 'Needle’s Eye', stat: 'DEX', target: 'enemy',
    sure: 'Strike one area you choose for <b>{a}</b>, from any range.',
    short: 'Strike any one area for <b>{a}</b>, from any range.',
    bonus: 'Also strike a second area you choose for <b>{b}</b>.',
    greater: 'The second strike does <b>{c}</b> instead.',
    fx: {
      sure(g, v, t) { g.strike(t, v.a); },
      bonus(g, v, t, r) {
        g.ask({ type: 'area', exclude: [t], amount: r.greater ? v.c : v.b,
                title: 'Needle’s Eye', text: 'Choose a second area to strike.' });
      }
    }
  });

  ability('verse', {
    title: 'The Shaming Verse', stat: 'CHA', words: true, demand: true,
    sure: 'A mocking verse. Deal <b>{a}</b> to <b>Crew</b>.',
    short: 'A mocking verse: <b>{a}</b> to their <b>Crew</b>.',
    bonus: 'A ship that is damaged enough surrenders. If it cannot yet, <b>+{b}</b> to <b>Crew</b>.',
    greater: '<b>+{c}</b> more to <b>Crew</b>.',
    fx: {
      sure(g, v) { g.strike('crew', v.a, { words: true }); },
      bonus(g, v) { if (!g.demand()) g.strike('crew', v.b, { follow: true }); },
      greater(g, v) { g.strike('crew', v.c, { follow: true }); }
    }
  });

  /* ═════════════════════════ CONSUMABLES ═════════════════════════
     One use, no roll. They share the energy pool. */

  const CONSUMABLES = (VV.CONSUMABLES = {});
  function consumable(id, def) {
    def.id = id;
    def.v = T.consumables[id];
    def.cost = def.v.cost;
    def.kind = 'consumable';
    def.bands = BOTH;
    CONSUMABLES[id] = def;
  }

  consumable('pitch', {
    title: 'Pitch Flask', glyph: 'pitch', words: true,
    sure: 'Deal <b>{a}</b> to <b>Hull</b>.',
    fx: { sure(g, v) { g.strike('hull', v.a, { words: true }); } }
  });

  consumable('draught', {
    title: 'Healing Draught', glyph: 'draught',
    sure: 'Restore <b>{a}</b> to your <b>Crew</b>. No timber needed.',
    needs(g) { const c = g.s.player.areas.crew; return c.hp < c.max ? null : 'Your Crew is unhurt'; },
    fx: { sure(g, v) { g.repair('player', 'crew', v.a, { follow: true }); } }
  });

  /* ═══════════════════════════ CAPTAINS ═══════════════════════════ */

  const S = T.stats;
  VV.STATS = ['STR', 'DEX', 'CON', 'CHA', 'LUK'];
  VV.STAT_NAME = { STR: 'Strength', DEX: 'Dexterity', CON: 'Constitution', CHA: 'Charisma', LUK: 'Luck' };

  VV.CAPTAINS = {
    thorgrim: {
      id: 'thorgrim', name: 'Thorgrim', byname: 'Cold-Iron', role: 'The Whaler',
      stats: { STR: S.best, DEX: S.middle, CON: S.middle, CHA: S.worst, LUK: S.middle },
      best: 'STR', worst: 'CHA',
      wins: 'Sinks them',
      plays: 'Haul them close, then break the hull.',
      ability: 'coldIron',
      passive: { name: 'Nothing Wasted', text: 'A ship you sink gives up more salvage.' },
      deck: ['hew', 'hew', 'hew', 'ram', 'rake', 'stones', 'stones', 'shieldwall', 'shieldwall', 'brace', 'lash', 'caulk']
    },
    thora: {
      id: 'thora', name: 'Thora', byname: 'Wool-Wind', role: 'The Sailmaker',
      stats: { STR: S.worst, DEX: S.best, CON: S.middle, CHA: S.middle, LUK: S.middle },
      best: 'DEX', worst: 'STR',
      wins: 'Strips them, area by area',
      plays: 'Take the ship apart: weapons, rigging, hold.',
      ability: 'needle',
      passive: { name: 'Mend and Make Do', text: 'Your own area repairs use fewer supplies.' },
      deck: ['arrows', 'arrows', 'rigging', 'rigging', 'spearmen', 'spearmen', 'marked', 'fallaway', 'burn', 'shieldwall', 'caulk', 'mend']
    },
    eirikur: {
      id: 'eirikur', name: 'Eirikur', byname: 'Gull-Tongue', role: 'The Skald',
      stats: { STR: S.middle, DEX: S.worst, CON: S.middle, CHA: S.best, LUK: S.middle },
      best: 'CHA', worst: 'DEX',
      wins: 'Breaks their crew, then demands surrender',
      plays: 'Break their nerve, then tell them to yield.',
      ability: 'verse',
      passive: { name: 'Sung Home', text: 'Your injured specialists are rescued more often.', idle: 'No specialists in this build, so it does nothing here.' },
      deck: ['warcry', 'warcry', 'warcry', 'terms', 'terms', 'rouse', 'stones', 'ram', 'shieldwall', 'shieldwall', 'caulk', 'mend']
    }
  };

  /* Fill {a} {b} … in a text from a values table. */
  VV.fill = function (text, v) {
    return String(text || '').replace(/\{(\w+)\}/g, (m, k) => (v && k in v ? v[k] : m));
  };
})(typeof window !== 'undefined' ? window : globalThis);
