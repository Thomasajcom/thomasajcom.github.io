/* Viking Voyage — the test fight: what this build assumes.
 *
 * The GDD leaves many things open. A fight cannot be played without an answer
 * to each, so this build has one. None of them is a decision. This list is
 * shown inside the build, so nobody mistakes a guess for the design.
 *
 *   how: 'rec'    the GDD has a recommendation, and the build follows it
 *        'plain'  the GDD has none, and the build takes the plainest answer
 *        'out'    left out of this build
 */
(function (root) {
  const VV = (root.VV = root.VV || {});

  VV.NOTES = {
    lead: 'One fight, pulled out of a voyage. It follows the game design document wherever the document has decided. Where the document is still open, the build had to pick something. Everything it picked is listed here.',
    warning: 'None of this is a decision. The document says nothing is tested until the design is locked, and that still stands: this build is a way to feel the rules, not proof of them.',
    groups: [
      {
        title: 'Open questions, answered the way the document recommends',
        how: 'rec',
        items: [
          ['Most attack cards name the area they hit.', 'Free choice of area is rare: one card, and Thora’s ability.'],
          ['A natural 20 gives the greater effect outright. A natural 1 means no bonus.', 'Nothing else happens on a 1.'],
          ['A ship with its Sail and Weapons both disabled is beaten.', 'It can neither fight nor leave. This is how Thora wins against a ship that never withdraws.'],
          ['Blocking needs no specialist.', 'Block cards are in every deck.'],
          ['Only a captain’s worst statistic is outside their strengths.', 'Each deck mixes the best statistic with the three middle ones, and has no cards on the worst.'],
          ['You are told where a fight starts before you choose it.', 'The ship picker shows Close or Far.']
        ]
      },
      {
        title: 'Open questions with no recommendation: the plainest answer',
        how: 'plain',
        items: [
          ['Every card rolls against the same target, 16.', ''],
          ['An area has three states: sound, damaged at half or less, disabled at nothing.', ''],
          ['A free choice of area only works at Close. At Far the strike lands on the Hull.', 'This is how the build reads “Close range grants precision”. Thora’s Needle’s Eye is the exception.'],
          ['The greater effect of each ability is more of the same.', 'Cold Iron hits harder, the second needle strike hits harder, the verse does more Crew damage.'],
          ['Cold Iron cannot haul a ship in while Thorgrim’s own Sail is disabled.', 'It still does its damage.'],
          ['Crew damage only weakens your repairs.', 'There are no other special actions to lose in this build. The Oath-Ship does lose its Blood-Oath.'],
          ['Charisma damage ignores the state of your Weapons.', 'Words are not weapons.'],
          ['Sail damage moves a ship’s next turn at once.', 'So the turn order on screen is always true.'],
          ['Cargo reaching “damaged” burns half the timber aboard. “Disabled” burns all of it.', 'The same for both ships.'],
          ['The enemy’s next action is worked out again after every card you play.', 'What you see is always what will happen if nothing else changes.'],
          ['A ship that gets away counts as a win with less loot.', 'Rewards are words here, not numbers.'],
          ['Two Speed steps. Steady: 5 cards and 3 energy. Swift: 3 cards and 2 energy, with turns closer together.', 'No card costs 3, so both steps can play every card.'],
          ['Block and held range last until your next turn.', 'That is the whole condition model in this build.']
        ]
      },
      {
        title: 'Written for this build, not taken from the document',
        how: 'plain',
        items: [
          ['Eighteen cards and three decks of twelve.', 'The card pool and the base decks are open questions.'],
          ['Three enemy ships: raiders, archers, zealots.', 'The enemy roster is an open question. Their classes come from the document.'],
          ['Two consumables: a Pitch Flask and a Healing Draught.', ''],
          ['Emblems where the captains’ portraits will be.', 'Portraits are an open question, and so is the art direction. The build borrows the Vellum & Iron card system.'],
          ['Every number.', 'They are all in play/js/tuning.js, and the main ones are listed below.']
        ]
      },
      {
        title: 'Left out',
        how: 'out',
        items: [
          ['Specialists and crew stations.', 'So Eirikur’s passive, Sung Home, does nothing here.'],
          ['Junk cards and curses.', ''],
          ['Weather and terrain.', ''],
          ['Fights against several ships.', ''],
          ['Upgrades, artifacts and the prize.', ''],
          ['Rewards, silver and crew levels.', 'The result screen names the kind of loot and stops there.'],
          ['Sound.', 'Audio direction is not written yet.']
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
