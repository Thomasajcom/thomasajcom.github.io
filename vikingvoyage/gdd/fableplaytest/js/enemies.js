/* Viking Voyage — the test fight: enemy ships.
 *
 * Enemies never roll and hold no cards (GDD, "Enemies and fights"). Each one
 * is a rule that reads the fight as it stands and answers with one action.
 * The same rule is asked again after every card you play, so the action on
 * screen is always the one that will happen if nothing else changes.
 *
 * An action:
 *   key, name   what it is called
 *   kind        'attack' | 'repair' | 'buff' | 'withdraw' | 'idle'
 *   area        the area it hits or repairs
 *   base        its number before the ship's own damage is counted
 *   moveTo      a range change that comes with it
 *   cycle       true when it comes from the ship's fixed order of attacks
 */
(function (root) {
  const VV = (root.VV = root.VV || {});
  const T = VV.T;

  const attack = (key, name, area, base, more) => Object.assign({ key, name, kind: 'attack', area, base }, more);
  const repair = (key, name, area, base, more) => Object.assign({ key, name, kind: 'repair', area, base }, more);

  /* Take the next attack in a ship's fixed order. */
  function fromCycle(g, list) {
    const c = list[g.s.enemy.pos % list.length];
    return Object.assign({ cycle: true }, c);
  }

  VV.ENEMIES = {
    /* ── Raiders: ambush at Close, hit hard, leave when disarmed ───────── */
    raider: {
      id: 'raider', name: 'Skerry Reavers', ship: 'A raiding snekkja',
      cls: 'Raiders', flees: true, startRange: 'close', threat: 'Ordinary',
      blurb: 'They ambush at Close and hit hard. Wreck their weapons and they break away with their loot. Wreck their sail first and they cannot leave.',
      look: { sail: 'stripes', scale: 1 },
      pick(g) {
        const N = T.enemies.raider, e = g.s.enemy;
        const weapons = g.areaState('enemy', 'weapons');
        if (weapons === 'disabled') return { key: 'withdraw', name: 'Breaking Away', kind: 'withdraw' };
        if (weapons === 'damaged' && e.timber > 0 && !e.flags.rearmed) {
          return repair('rearm', 'Re-arm', 'weapons', N.rearm, { flag: 'rearmed' });
        }
        if (g.s.range === 'far') {
          return g.canMove('enemy')
            ? attack('row', 'Row Them Down', 'hull', N.row, { moveTo: 'close' })
            : attack('spears', 'Thrown Spears', 'hull', N.spears);
        }
        return fromCycle(g, [
          attack('axes', 'Axes Over the Rail', 'hull', N.axes),
          attack('rush', 'Shield-Rush', 'crew', N.rush),
          attack('axes', 'Axes Over the Rail', 'hull', N.axes),
          attack('hack', 'Hack the Rigging', 'sail', N.hack)
        ]);
      }
    },

    /* ── Archers: open at Far, act often, fall back when you close ─────── */
    archers: {
      id: 'archers', name: 'Bowmen of the Sound', ship: 'A light karve',
      cls: 'Archers', flees: true, startRange: 'far', threat: 'Ordinary',
      blurb: 'A fast, light ship that opens at Far and shoots your ship apart. At Close it does little, so it keeps falling back. Break away with its loot once disarmed.',
      look: { sail: 'diamonds', scale: 0.86 },
      pick(g) {
        const N = T.enemies.archers, e = g.s.enemy;
        const weapons = g.areaState('enemy', 'weapons');
        if (weapons === 'disabled') return { key: 'withdraw', name: 'Breaking Away', kind: 'withdraw' };
        if (weapons === 'damaged' && e.timber > 0 && !e.flags.rearmed) {
          return repair('rearm', 'Restring', 'weapons', N.rearm, { flag: 'rearmed' });
        }
        if (g.s.range === 'close') {
          return g.canMove('enemy')
            ? attack('fallback', 'Loose and Fall Back', 'hull', N.fallback, { moveTo: 'far' })
            : attack('knives', 'Knives at the Rail', 'hull', N.knives);
        }
        return fromCycle(g, [
          attack('volleyCrew', 'Volley', 'crew', N.volleyCrew),
          attack('volleySail', 'Volley', 'sail', N.volleySail),
          attack('fire', 'Fire Arrows', 'cargo', N.fire),
          attack('volleyHull', 'Volley', 'hull', N.volleyHull)
        ]);
      }
    },

    /* ── Zealots: never leave, repair and re-arm ───────────────────────── */
    zealot: {
      id: 'zealot', name: 'The Oath-Ship', one: true, ship: 'A drakkar of sworn men',
      cls: 'Zealots', flees: false, startRange: 'close', threat: 'Hard',
      blurb: 'Sworn men who never leave a fight. They repair and re-arm while their timber lasts, so wrecking their weapons only buys time. Burn their hold, or break them another way.',
      look: { sail: 'solid', scale: 1.12 },
      pick(g) {
        const N = T.enemies.zealot, e = g.s.enemy;
        const weapons = g.areaState('enemy', 'weapons');
        if (weapons === 'disabled') {
          return e.timber > 0
            ? repair('rearm', 'Re-arm', 'weapons', N.rearm)
            : { key: 'spent', name: 'Nothing Left to Fight With', kind: 'idle' };
        }
        if (g.areaState('enemy', 'sail') === 'disabled' && e.timber > 0) {
          return repair('splice', 'Splice the Rigging', 'sail', N.splice);
        }
        if (g.s.range === 'far') {
          return g.canMove('enemy')
            ? attack('oars', 'Oars Out', 'crew', N.oars, { moveTo: 'close' })
            : attack('hurled', 'Hurled Axes', 'hull', N.hurled);
        }
        const list = [
          attack('greatAxes', 'Great Axes', 'hull', N.greatAxes),
          { key: 'oath', name: 'Blood-Oath', kind: 'buff', special: true },
          attack('hewMast', 'Hew the Mast', 'sail', N.hewMast),
          attack('greatAxes', 'Great Axes', 'hull', N.greatAxes),
          attack('storm', 'Storm the Bows', 'weapons', N.storm)
        ];
        let a = fromCycle(g, list);
        /* A ship with its Crew disabled loses its special actions. Never two oaths in a row. */
        if (a.special && (g.areaState('enemy', 'crew') === 'disabled' || e.double)) {
          a = Object.assign({ cycle: true, skip: 1 }, list[(e.pos + 1) % list.length]);
        }
        return a;
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
