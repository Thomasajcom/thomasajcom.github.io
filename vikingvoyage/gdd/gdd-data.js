/* Viking Voyage — the game design document.
 *
 * THIS FILE IS THE DESIGN. index.html only draws it.
 *
 * Each module has:
 *   id, part, title, sum (one line)
 *   items   — { s, t, why?, rec?, list?, see?, tag? }
 *               s    "decided" | "played" | "open" | "risk" | "rejected"
 *               t    the statement, one short sentence
 *               why  the reason, one or two short sentences
 *               rec  a recommendation on an open question (a suggestion, not a decision)
 *               list short sub-points that belong to the statement
 *               see  ids of related modules
 *               tag  a small label, e.g. "Deferred"
 *   numbers — quantities that still need a value. Never invent one here.
 *   profiles — optional side-by-side panels, e.g. captains: { name, role, fields: [[label, text]] }
 *
 * Decided = chosen, not yet played.   Played = proven in a running game.
 * Open    = undecided; ask the designer, never infer.
 * Risk    = forward-looking caution.  Rejected = cut on purpose.
 *
 * After editing:  node gdd/check.mjs
 */
window.GDD = {
  meta: {
    title: "Viking Voyage",
    kind: "Game design document",
    revised: "2026-12-24",
    pitch: "Captain a longship. Steal a saga's prize. Carry it home. Then decide whether to set out again with everything you now carry.",
    facts: [
      ["Genre", "Viking naval roguelite"],
      ["Platform", "PC, Steam Early Access"],
      ["Engine", "Godot"],
      ["Team", "One person"],
      ["One voyage", "45–60 minutes"],
      ["Stage", "Design. No game code yet"]
    ]
  },

  /* The voyage, drawn as a route across the top of the page. */
  route: [
    { label: "Choose a saga", sub: "Captain fixed for the expedition", to: "endings", kind: "port" },
    { label: "Act I: the voyage out", sub: "About 8 nodes", to: "map", kind: "leg", dots: 8 },
    { label: "Act II: the raid", sub: "Beat the boss, take the prize", to: "voyage", kind: "peak" },
    { label: "Act III: the chase home", sub: "4–5 nodes, pursuit closing", to: "prize", kind: "leg", dots: 5 },
    { label: "Final battle", sub: "Saga-specific", to: "enemies", kind: "peak" },
    { label: "Homecoming", sub: "Set out again, or conclude", to: "expedition", kind: "port" }
  ],

  parts: [
    { id: "game", title: "The game" },
    { id: "captain", title: "Captains and progression" },
    { id: "ship", title: "The ship and the sea" },
    { id: "combat", title: "Combat" },
    { id: "make", title: "Presentation and production" },
    { id: "record", title: "The record" }
  ],

  modules: [

    /* ───────────────────────────── THE GAME ───────────────────────────── */

    {
      id: "pitch", part: "game", title: "At a glance",
      sum: "Steal a saga's prize, carry it home, decide whether to sail again.",
      items: [
        { s: "decided", t: "A single-player Viking naval roguelite, set around the year 1000." },
        { s: "decided", t: "You captain one longship: sail out, steal a known prize, fight to bring it home." },
        { s: "decided", t: "Solo project. PC first, on Steam. Built in Godot.", why: "It is a portfolio piece. Finishing something excellent matters more than revenue." },
        { s: "decided", t: "It shares no code, art or systems with any other project." },
        { s: "decided", t: "Tone: grounded historical survival first, heroic saga second. Myth is real but grows after the raid." },
        { s: "decided", t: "The game is serious, with a dry edge.", why: "Nobody winks at the player, but the people in this world still have a sense of humour." },
        { s: "decided", t: "Voyages are gruelling, tough and dark." },
        { s: "decided", t: "Home is warm and more joyful.", why: "Each makes the other stronger. The dark sea makes home worth coming back to.", see: ["village"] },
        { s: "decided", t: "Now and then, a voyage has a light moment.", why: "One laugh in the dark is remembered.", see: ["events"] },
        { s: "decided", t: "The sea and the village must feel like one world.", why: "People at home know what the sea costs, and crews at sea still joke." },
        { s: "decided", t: "The structure borrows from FTL (ship health, scarce resources, a pursuer) and Slay the Spire (a branching route map). All content is original." },
        { s: "decided", t: "Between voyages, a village grows on what you bring home. It supplies the next voyage and guards your prizes.", see: ["village"] },
        { s: "decided", t: "The originality lives in four things.", why: "Mechanics are not the moat. These four are what to pitch.",
          list: ["The heist structure", "The boon-and-drawback prize", "The per-captain convergence", "The single-expedition true ending"],
          see: ["voyage", "prize", "endings"] },
        { s: "decided", t: "Six pillars.",
          list: [
            "The longship is the build. Big choices change the vessel, not a crew you micromanage.",
            "Discovery earns replay. Sparse route information, unknown events, unusual rewards.",
            "Most gains compete for something finite: cargo space, station slots, silver.",
            "The raid is the hinge. You prepare for a known target, and success changes the voyage.",
            "Failure still advances you. Victory completes you.",
            "Legibility over density. Tense and clever without micromanagement."
          ] },
        { s: "risk", t: "Legibility's stress test is combat, which is a large system.", see: ["combat"] }
      ]
    },

    {
      id: "voyage", part: "game", title: "The voyage",
      sum: "One saga, 45–60 minutes: out, raid, chase home.",
      items: [
        { s: "decided", t: "A voyage is one saga played out. It is the unit of play." },
        { s: "decided", t: "Target length: 45–60 minutes for a full successful voyage.", why: "A loss at minute 50 stings less than one at minute 85, and fewer nodes means less to author." },
        { s: "decided", t: "Every saga has the same three acts.",
          list: ["Act I: the voyage out, about 8 nodes", "Act II: the raid", "Act III: the chase home, 4–5 nodes, ending in the final battle"] },
        { s: "decided", t: "Act I is for building enough ship, crew and knowledge to attempt a raid you know is coming." },
        { s: "decided", t: "Act III is short on purpose. It is a chase, not a second journey.", why: "The emotional peak is the theft. A long, burdened return could only feel like a comedown." },
        { s: "decided", t: "4–7 ordinary fights per voyage, depending on your route, plus the raid and the finale.", why: "The map should let you choose whether to fight, and not only when.", see: ["map", "combat"] },
        { s: "decided", t: "A calm route costs you something: you reach the boss with fewer cards and less loot." },
        { s: "decided", t: "That leaves 5–9 nodes without a fight, three of them ports. Storms and events share the rest." },
        { s: "risk", t: "Every raid has to be fair after a calm route and still hard after a busy one.", see: ["sagas"] },
        { s: "decided", t: "Every raid has the same shape: an approach, then the boss, then the prize.", why: "Players know what to prepare for. The approach, the place and the boss are what differ.", see: ["sagas"] },
        { s: "decided", t: "Every approach is one fight, then a choice. The kind of choice is different in each raid.", why: "Each raid then feels like its own, and players still know roughly what is coming.", see: ["sagas"] },
        { s: "risk", t: "A different choice in every raid is more to design, and harder to balance." },
        { s: "decided", t: "An elite fight takes the place of one ordinary fight. It never comes on top.", why: "The hour is nearly full, and an elite takes longer to beat.", see: ["map", "enemies"] },
        { s: "decided", t: "Winning the raid does not complete a saga. Only bringing the prize home does." },
        { s: "decided", t: "A saga ends in its own final naval battle, not at a map exit." },
        { s: "decided", t: "The voyage ends at a homecoming, which is a junction, not an ending.", see: ["expedition"] },
        { s: "decided", t: "A voyage can be cancelled to defend the village from an elite.", see: ["village"] },
        { s: "risk", t: "Act III must not be 'Act I but harder with a debuff'. Its novelty has to come from the drawback and the pursuit, with new node content." },
        { s: "risk", t: "The heist structure has no genre precedent. Expect it to need more rework than anything else here." },
        { s: "risk", t: "The time budget barely closes. Fighting alone takes 24–41 of the 45–60 minutes.", see: ["combat"] }
      ],
      numbers: ["Exact node counts by act and by branch"]
    },

    {
      id: "expedition", part: "game", title: "Expeditions and the chain",
      sum: "At every homecoming: set out again with the same ship, or conclude.",
      items: [
        { s: "decided", t: "An expedition is one captain's unbroken chain of voyages." },
        { s: "decided", t: "At each homecoming you choose: set out for another saga with the same ship, or conclude and bank everything." },
        { s: "decided", t: "A one-saga expedition is the default. Chaining is opt-in, every time." },
        { s: "decided", t: "Concluding at home is a victory, never a failure." },
        { s: "decided", t: "Everything carries between voyages.",
          list: ["Ship and upgrades", "Deck", "Specialists", "Hull damage", "Silver", "Every prize aboard, boon and drawback alike"] },
        { s: "decided", t: "At every homecoming you choose for each prize: carry it on, or leave it in the village.", why: "A player trying a new build should not have to risk a prize to do it.", see: ["village", "prize"] },
        { s: "decided", t: "A stored prize can be taken aboard again for a later voyage." },
        { s: "decided", t: "Captains who share a village share its prizes. Completing a saga still counts per captain.", why: "It is a reason to try every captain.", see: ["village", "endings"] },
        { s: "decided", t: "A prize aboard is lost if the ship sinks. A prize in the village is safe from the sea. The saga counts either way." },
        { s: "decided", t: "A prize lost at sea is won back by playing its saga again. The saga still counts as completed from the first time.", see: ["village"] },
        { s: "decided", t: "Stacked drawbacks are what makes a long chain harder. The world never scales.", why: "Later voyages are harder because the captain is rich and increasingly haunted, not because enemies grew.", see: ["prize"] },
        { s: "decided", t: "Which saga to take first is the chain's strategy: which boon you want longest, which drawback you can live with." },
        { s: "decided", t: "Home is the best port in the game.",
          list: ["Full repair and refit, for silver", "The travelling salesman", "Re-equip consumables from the chest", "Free crew reassignment", "Choose how much silver to take along"] },
        { s: "decided", t: "You add cards to the base deck only before an expedition. Mid-chain the deck changes through rewards, cards bought at home, and paid removal." },
        { s: "decided", t: "Each saga at most once per expedition, unless its voyage was cancelled to defend the village. The chain is three sagas in any order, then the convergence.", see: ["village", "production"] },
        { s: "decided", t: "Defeat at sea ends the expedition. No checkpoints, no retries.", see: ["defeat"] },
        { s: "decided", t: "Finishing the third saga while chained leads straight into the convergence as the final voyage.", see: ["endings"] },
        { s: "risk", t: "A defeat on the fourth voyage forfeits hours of play. Banking at every homecoming and save-and-quit are the counterweights and must be protected." },
        { s: "risk", t: "Every saga must work for two arrivals: fair for a fresh ship, still a challenge for a rich, cursed one." },
        { s: "risk", t: "A later voyage starts already haunted, so its Act I is no longer clean exploration. That is intended." },
        { s: "risk", t: "A player who stores every prize sails with no drawbacks, and the chain stops getting harder. Attacks on the village have to be the price of that.", see: ["village"] },
        { s: "risk", t: "A chained ship may outgrow the sagas. There is a warning sign for a chain that is too hard, but none yet for one that is too easy.", see: ["stakes"] },
        { s: "risk", t: "One drawback is mild on purpose. Three together must still be heavy, because nothing else makes a long chain harder.", see: ["prize"] },
        { s: "open", t: "After the third saga, is there a homecoming with repairs and the choice to conclude before the convergence begins?" },
      ],
      numbers: ["Home repair and refit prices between voyages"]
    },

    {
      id: "endings", part: "game", title: "Sagas, convergence, endings",
      sum: "Three sagas in any order unlock a fourth. One unbroken expedition earns the true ending.",
      items: [
        { s: "decided", t: "Three sagas, each with its own prize and raid, plus a fourth: the convergence." },
        { s: "decided", t: "Each saga sets its own prize, boon, drawback, raid and final battle. The sea around them is the same.", see: ["places"] },
        { s: "decided", t: "The three can be attempted in any order. Completed sagas stay replayable." },
        { s: "decided", t: "The sagas are deliberately unequal. Each has its own flat difficulty, shown at saga selection.", why: "A newcomer is steered without being gated." },
        { s: "decided", t: "Difficulty never ramps with the order you play them." },
        { s: "decided", t: "Progress is tracked per captain. A captain who has brought home all three prizes, over any number of expeditions, unlocks their convergence." },
        { s: "decided", t: "In the convergence the captain carries all three prizes: three boons, three drawbacks, one final raid." },
        { s: "decided", t: "The convergence is one authored saga, not one per captain. Captains differ by their own kit." },
        { s: "decided", t: "It is hand-built as the hardest content in the game, tuned for a fresh ship taking the three prizes from the hall." },
        { s: "decided", t: "Winning it that way is the normal ending." },
        { s: "decided", t: "The true ending: win the convergence as the last voyage of one unbroken expedition. All three sagas, each once, no defeat." },
        { s: "decided", t: "The true ending has its own finale, a harder hand-built fight, and its own epilogue.", why: "A chained ship is stronger than the fresh one the convergence is tuned for. The crown should not be the easy version." },
        { s: "decided", t: "The chain gates only that finale and epilogue. Every saga and the convergence itself can be reached without chaining." },
        { s: "risk", t: "The convergence couples the sagas: three boons must combine and three drawbacks must stack fairly. It cannot be judged until all three exist. This is the highest-risk system." },
        { s: "risk", t: "Design each prize asking how it reads next to the other two, from the start." },
        { s: "open", t: "The content of all three sagas and the convergence: prizes, targets, raids, final battles.", see: ["sagas"] },
        { s: "open", t: "How the three boons combine and the three drawbacks stack." },
        { s: "open", t: "Does the convergence follow the same three-act shape as a saga?" },
        { s: "open", t: "Does the true ending demand that every prize is carried, never stored?", rec: "Yes. Storing is the safe way to play. The true ending belongs to the captain who carried them all.", see: ["expedition"] },
        { s: "open", t: "Do final-battle allies exist at all?" }
      ]
    },

    {
      id: "sagas", part: "game", title: "Saga by saga",
      sum: "The Bell comes first, then the Banner. The third is not designed yet.",
      profiles: [
        { name: "The Bell", role: "The first saga", fields: [
          ["Stolen from", "A monastery up a river, guarded by a watchtower."],
          ["Always on", "The enemy's first action in a fight never happens."],
          ["When you ring it", "The enemy's next action is cancelled."],
          ["Drawback", "It is heavy, so enemies act more often. Your hand and energy stay the same."],
          ["The approach", "Fight the watchtower. Then go straight for the bell, or loot the storehouse first and face a boss who is ready for you."],
          ["The boss", "A Viking captain the monks pay to keep other Vikings out."],
          ["If he yields", "He hands over the bell."]
        ] },
        { name: "The Banner", role: "The second saga", fields: [
          ["Stolen from", "A king's fleet."],
          ["Always on", "A roll of 19 counts as a 20 too."],
          ["When you raise it", "Your next card counts as a 20, so it happens twice."],
          ["Drawback", "One of your specialists has to hold it. Any hit on the area where they stand injures them, even if the area still works."],
          ["The approach", "Fight the guard ship. Then stop one of two ships from helping the king: the archers or the supply ship."],
          ["The boss", "The king himself."],
          ["If he yields", "He hands over the banner."]
        ] }
      ],
      items: [
        { s: "decided", t: "The Bell is the first saga to be designed and built.", why: "You always see an enemy's next action. Cancelling it is easy to understand, and it helps all three captains.", see: ["enemies", "prize"] },
        { s: "decided", t: "The second saga is the Banner, stolen from a king's fleet. It is about luck.", why: "The Bell holds enemies back. The Banner makes your own cards more exciting, so the two feel different.", see: ["dice", "production"] },
        { s: "decided", t: "With the banner aboard, a roll of 19 counts as a 20 too.", why: "Twice as many cards happen a second time, and that is the best moment in a fight.", see: ["dice"] },
        { s: "decided", t: "Raise the banner, and your next card counts as a 20.", why: "Once per fight, you choose which card happens twice.", see: ["prize"] },
        { s: "decided", t: "One of your specialists has to hold the banner. Any hit on the area where they stand injures them, even if the area still works.", why: "It puts somebody you chose in danger, and leaves every captain's way to win alone.", see: ["crew"] },
        { s: "decided", t: "Whoever is hurt holding the banner is out until the fight ends, then fine again. The banner alone never costs you a specialist.", why: "A drawback must never be too strong. If their area is disabled too, the normal rules apply.", see: ["crew", "prize"] },
        { s: "decided", t: "The Banner's raid starts with a fight against the guard ship. Then you have time to stop one of two ships from helping the king.", why: "At the Bell the choice is about greed. Here you pick which trouble you would rather have.",
          list: ["Leave the archers: arrows hit you during the fight with the king", "Leave the supply ship: the king gets repairs"], see: ["voyage"] },
        { s: "decided", t: "You only ever fight the king's own ship. The ship you leave adds its effect and nothing more.", why: "It feels like a fleet, and still plays as one ship against one.", see: ["enemies"] },
        { s: "decided", t: "The boss of the Banner's raid is the king himself.", why: "Stealing a king's banner from under his nose is a story worth telling at the feast.", see: ["village"] },
        { s: "decided", t: "The boss of the Bell's raid is a hired Viking captain.", why: "It is a proper ship fight, and he can believably give up. He is only there for the silver.", see: ["enemies"] },
        { s: "decided", t: "The watchtower has to be fought. The choice comes after it.", why: "It is the one fight against something on shore, so nobody should miss it.", see: ["places"] },
        { s: "decided", t: "The storehouse holds silver, timber, and a choice between a few cards or items.", why: "Timber mends the ship and builds the village, so it is always tempting.", see: ["resources", "events"] },
        { s: "decided", t: "A boss who is ready starts the fight with his shields up, so your first blows do less.", why: "You can see it at once, and it is equally hard for every captain.", see: ["areas"] },
        { s: "decided", t: "The bell's drawback is its weight.", why: "It only uses Speed, so it needs no new rules.", see: ["turn"] },
        { s: "risk", t: "The storehouse is rich. If raised shields cost less than it gives, everybody loots it and there is no choice left." },
        { s: "risk", t: "The boon takes enemy actions away and the weight gives them back. If the two cancel out, the prize feels like nothing." },
        { s: "risk", t: "The bell removes enemy actions for free, and ordinary fights are short. They must still be dangerous with it aboard.", see: ["combat"] },
        { s: "risk", t: "If one of the king's two helpers is always worse, there is no choice. Repairs hurt Thora most, because she takes ships apart.", see: ["roster"] },
        { s: "risk", t: "A king is hard to top. The third saga's boss has to feel just as big." },
        { s: "risk", t: "With the banner aboard, a 20 could stop feeling rare.", see: ["dice"] },
        { s: "risk", t: "With no specialists aboard, the banner costs nothing to carry." },
        { s: "risk", t: "Players will raise the banner for their strongest card. That must not end a boss fight by itself.", see: ["deck"] },
        { s: "open", t: "The hired captain's name, and the one thing his ship does that no other ship does.", rec: "Tie it to the prize he guards. The monks ring the bell for him, and he acts twice on his next turn.", see: ["enemies"], tag: "Later" },
        { s: "open", t: "Who chases you home with the bell, and what is its final battle?", see: ["resources"], tag: "Act III" },
        { s: "open", t: "The third prize, with its boon and drawback.", why: "This can wait. The first version has only two sagas.", rec: "A sword from a burial mound, which hits the Hull harder. Its drawback may not close off a captain's way to win.", see: ["roster"], tag: "Later" }
      ],
      numbers: ["How much the bell slows the ship, at each stage", "How much the storehouse holds", "How much the boss's raised shields take off your blows", "How often the archers' arrows hit, and how hard", "How much the supply ship repairs"]
    },

    {
      id: "defeat", part: "game", title: "Winning and losing",
      sum: "Nobody dies. Defeat ends the expedition, not the captain.",
      items: [
        { s: "decided", t: "The captain always survives and washes home. There is no game-over screen." },
        { s: "decided", t: "Defeat means the ship is lost at sea: its Hull HP reached zero." },
        { s: "decided", t: "Defeat at sea ends the expedition, wherever in the chain it happens. A fight in the village's own fjord is the one exception.", see: ["village"] },
        { s: "decided", t: "Kept on defeat.",
          list: ["Crew levels earned", "A few of the items aboard", "Every saga already brought home", "Silver you left at home", "The village, and every prize stored in it"] },
        { s: "decided", t: "Lost on defeat.",
          list: ["The ship build and its upgrades", "Specialists", "Cargo", "Any prize aboard", "All silver aboard: what you took and what you earned", "The rest of the items aboard"] },
        { s: "decided", t: "Silver only becomes safe at a homecoming.", why: "It gives 'set out again or conclude' a real stake, and stops defeat being cheap." },
        { s: "decided", t: "When the ship sinks, a few random items wash ashore with you. The rest are gone.", why: "Even a defeat brings something home. Losing the rest gives players a reason to use their items, and not save them forever.", see: ["progression"] },
        { s: "decided", t: "It makes no difference whether you found an item at sea or took it from home.", why: "The game never has to show where an item came from." },
        { s: "decided", t: "You choose how much silver to take from home. If the ship sinks, it is gone.", why: "It is a gamble before every voyage: more to spend at sea, and more to lose.", see: ["resources"] },
        { s: "decided", t: "A saga banked at a homecoming is permanent, whatever happens later." },
        { s: "decided", t: "A broken chain still counts toward the convergence for every saga it brought home." },
        { s: "risk", t: "The loss is severe by design. What is kept must be enough to sail again better equipped." },
        { s: "risk", t: "One bad defeat can empty the purse for every captain, because they share it. The game should show what is at stake before you sail.", see: ["progression"] }
      ],
      numbers: ["How many items wash ashore after a defeat"]
    },

    {
      id: "village", part: "game", title: "The village",
      sum: "The home your voyages build, and the place your prizes have to be defended.",
      items: [
        { s: "decided", t: "Your home settlement is a village that grows between voyages.", why: "It turns what you bring home into something you can see.", see: ["roster"] },
        { s: "decided", t: "The voyage stays the main game. A visit to the village takes 10–15 minutes at most, and often no time at all.", why: "It is the breath between voyages." },
        { s: "decided", t: "A visit opens with the feast.", why: "The tale decides who attacks, so you know before you spend any timber." },
        { s: "decided", t: "You choose to store or carry each prize before the feast.", why: "A loud tale needs a prize that stays in the village.", see: ["expedition"] },
        { s: "decided", t: "The village grows with people. They come because tales of your voyages have spread." },
        { s: "decided", t: "People arrive in five ways.", see: ["events", "ship", "prize"],
          list: [
            "Your exploits at sea bring them",
            "Events bring them: somebody joins you, or you free captives another crew has taken",
            "A specialist you let go at home settles and opens a building",
            "Pilgrims come to see a prize you stored, and some stay",
            "A stowaway turns up in the hold"
          ] },
        { s: "decided", t: "When several people arrive, the player chooses who stays.", why: "It works like a reward after a fight, and every village turns out different." },
        { s: "decided", t: "Not every homecoming brings somebody new. Nobody comes after a quiet tale about a voyage without exploits.", why: "It is never random, so the player always knows why." },
        { s: "decided", t: "A specialist who settles counts as your choice for that homecoming. You keep them or a newcomer, not both.", why: "Otherwise players would hire cheap crew just to get buildings.", see: ["ship"] },
        { s: "decided", t: "Each newcomer has a trade, and that unlocks a building. A smith arrives, so you can build a smithy." },
        { s: "decided", t: "Every building has an owner with a name. You never give anyone a job." },
        { s: "decided", t: "New plots open as more people arrive." },
        { s: "decided", t: "The plots are limited. A full village is a finished place, and its buildings can still be swapped.", why: "A village that never ends would hand out more and more." },
        { s: "decided", t: "There is no building shop. Buildings are unlocked, never bought with silver." },
        { s: "decided", t: "How you win at sea makes no difference to what you can build." },
        { s: "decided", t: "Buildings cost timber, defences included.", why: "Every plank you build with is one you cannot repair with at sea. A safer village means a harder voyage.", see: ["resources"] },
        { s: "decided", t: "A burnt building is mended with timber, for less than it cost to build." },
        { s: "decided", t: "You place each building yourself, wherever you like. No spot is a bad one.", why: "Placing should feel free. Putting a wall in front of what you love is the only thing to think about." },
        { s: "decided", t: "When you are home there are also games to play, separate from the voyages and from placing buildings.", why: "Placing a building takes a moment. There has to be something to do next." },
        { s: "decided", t: "Every building has its own small game, with one try per visit.", why: "Each new building is also a new toy." },
        { s: "decided", t: "Winning a small game gives a small bonus. Losing it or skipping it costs nothing." },
        { s: "decided", t: "You can only play a few of the games each visit, and every one of them can win you a bonus.", why: "Nobody can tick off the whole village, so you go where you want to." },
        { s: "decided", t: "After your one try you can keep playing that game just for fun, with no more bonus.", why: "Nobody should be sent away from their favourite." },
        { s: "decided", t: "When your games for the visit are used up, the others still open, for fun only.", why: "The limit is there to stop chores, and playing for fun is not a chore." },
        { s: "decided", t: "Each bonus belongs to its building. Help the healer, and you get something from the healer.", why: "The reward makes sense without explaining it." },
        { s: "decided", t: "A bonus is a better version of an item the game already has. It is never something new.", why: "There is nothing extra to learn, and the item's own rules still apply.",
          list: ["A potion that heals more", "A sturdier ship, for a bigger shield", "Sail coating that lets you act a little more often in a fight"], see: ["progression", "turn"] },
        { s: "decided", t: "Each small game gives its own better item.",
          list: ["Healer: healing", "Smithy: damage", "Palisade: a shield for the ship", "Watchtower: sail coating", "Prize hall: a curse cure", "Mead hall: clearing dead weight", "Lumber yard: just more timber"], see: ["progression"] },
        { s: "decided", t: "These small games stay.", why: "They were tried as sketches, and they were fun.",
          list: ["In the first version: lumber yard, healer, smithy, palisade, watchtower, prize hall, the mead hall and the jetty", "Later, with their buildings: goose pen, beehives, fish racks and rune-carver"], see: ["production"] },
        { s: "decided", t: "Every small game counts a lot of things: your best result, how often you played, and silly ones such as patients who walked out.", why: "It gives players a reason to come back that is not a bonus." },
        { s: "decided", t: "Each small game has a leaderboard with your friends. It gives nothing but bragging rights.", why: "If the board paid out, the games would become a chore." },
        { s: "decided", t: "Games played for fun count on the leaderboard too.", why: "With only one real try each visit, nobody could practise for a record." },
        { s: "decided", t: "Villagers are on the leaderboard next to your friends.", why: "It is never empty, and losing to a goose is funny." },
        { s: "decided", t: "The mead hall is one of the small games. How loudly you tell the tale stays a quick choice at the feast.", why: "If a loud tale needed the game, everybody would have to play it." },
        { s: "decided", t: "The mead hall and the jetty are in the village from the start.", why: "The feast needs a hall, and a new village has few other games to play." },
        { s: "decided", t: "None of the games at home is the main one. Players find favourites and go back to those.", why: "A game you pick is fun. A game you are sent to is a chore." },
        { s: "decided", t: "You can fish from a jetty for as long as you like, as often as you like. It never helps the voyage.", why: "If fishing paid, players would feel they had to do it." },
        { s: "decided", t: "After a voyage you hold a feast, and choose how loudly to tell the tale.", why: "The player picks the danger, so an attack never feels like bad luck." },
        { s: "decided", t: "A louder tale brings more people and a stronger foe." },
        { s: "decided", t: "Skip a visit and the quiet tale is told for you.", why: "It brings the fewest people and the weakest attack, so skipping is always safe." },
        { s: "decided", t: "A loud tale needs a prize stored in the village.", why: "Attacks only come for a stored prize, so without one a loud tale would bring people at no risk." },
        { s: "decided", t: "Some buildings help your voyages. Others help the village." },
        { s: "decided", t: "Buildings supply your voyages. The lumber yard gives timber, and others give their own kinds of consumable.", see: ["resources", "turn"] },
        { s: "decided", t: "Buildings produce once per voyage sailed, never by the clock." },
        { s: "decided", t: "A building never makes your ship stronger for a whole voyage.", why: "Lasting effects would add up, and voyages would get easier as the village grew. The lighthouse gives knowledge, not strength." },
        { s: "decided", t: "The equip slots limit what you can take. A bigger village gives more choice, not more power.", see: ["progression"] },
        { s: "decided", t: "The owner of a building can want something. You find it on a raid or in an event.", why: "It gives you a reason to sail one way and not another.", see: ["map", "events"] },
        { s: "decided", t: "A wanted thing takes up space in the hold, and is lost if the ship sinks.", see: ["resources"] },
        { s: "decided", t: "A visit can bring one new want, never more. Sometimes it brings none." },
        { s: "decided", t: "You have one voyage to find it. After that, the building gives you less until you bring it." },
        { s: "decided", t: "An unanswered want never stops a building completely.", why: "A struggling player must not lose the help they need most." },
        { s: "decided", t: "Answer a want and the owner thanks you with one extra item.", why: "A want should be something to look forward to, not only something to avoid." },
        { s: "decided", t: "Prizes can be stored in the village.", see: ["expedition", "prize"] },
        { s: "decided", t: "A stored prize brings pilgrims and draws raiders. It does nothing else for the village.", see: ["prize"] },
        { s: "decided", t: "Only a village that holds a prize can be attacked.", why: "A prize always costs you something: its drawback at sea, or danger at home." },
        { s: "decided", t: "Attacks come only while you are at sea.", why: "Nobody attacks a harbour with your longship in it." },
        { s: "decided", t: "One attack can take one prize at most.", why: "Losing every prize in one night would be too much. The others still draw attacks." },
        { s: "decided", t: "You can build defences. If they are strong enough, they settle an attack by themselves.", why: "Building well is rewarded, and a skipped visit stays safe." },
        { s: "decided", t: "All your defences together decide whether the raiders are stopped." },
        { s: "decided", t: "If they are not, each defence still protects the people beside it.", why: "Where you put a wall has to matter, and this is the whole rule." },
        { s: "decided", t: "You never control the defence. Building it is your part.", why: "The village needs no second battle system." },
        { s: "decided", t: "Your defences always settle an ordinary attack, even when they fall short. You see how it went when you come home." },
        { s: "decided", t: "Ordinary raiders can burn buildings and take people. Only an elite can take a prize.", why: "You only lose a prize to somebody you had the chance to fight yourself.", see: ["elites"] },
        { s: "decided", t: "When an elite attacks, you can cancel your voyage and come home to fight them.", why: "You know how they fight, and a thief with a name is worth chasing.", see: ["voyage", "elites"] },
        { s: "decided", t: "The call home can come at any point in Act I, before the raid.", see: ["voyage"] },
        { s: "decided", t: "Cancelling costs only the voyage. You keep the ship, crew, deck and cargo.", why: "If it cost more, nobody would turn back late in Act I." },
        { s: "decided", t: "The saga of a cancelled voyage can be tried again in the same expedition.", see: ["expedition"] },
        { s: "decided", t: "Win in the fjord and it counts as a homecoming, so your silver is safe. Lose and the silver stays at risk.", see: ["defeat"] },
        { s: "decided", t: "If you sail on instead, your defences fight alone and the elite takes what they cannot hold." },
        { s: "decided", t: "An elite who gets away with a prize becomes a rival. Hunt them down to win it back.", see: ["events"] },
        { s: "decided", t: "That rival stays until you beat them, even in a later expedition.", why: "Otherwise a stolen prize would disappear when the expedition ends.", see: ["events"] },
        { s: "decided", t: "That fight is a naval battle in the fjord, with your own ship and the normal combat rules.", see: ["combat"] },
        { s: "decided", t: "Your defences weaken the elite before that fight begins.", why: "The timber you spent still counts when you come home to fight.", see: ["combat"] },
        { s: "decided", t: "Lose in the fjord and your ship is badly damaged, but no crew are lost. You mend it before you sail again.", see: ["areas"] },
        { s: "decided", t: "Losing the fight in the fjord costs the prize and some buildings. It never ends the expedition.", why: "Storing a prize is the careful choice. It must not be able to cost you everything.", see: ["defeat"] },
        { s: "decided", t: "When the defences fail, raiders can take people from the village." },
        { s: "decided", t: "A building whose owner was taken stays shut until you bring them home.", why: "It turns a lost attack into a reason to sail." },
        { s: "decided", t: "The route map marks where a wanted thing or a taken person is, if you have a scout aboard or a lighthouse at home.", why: "Knowing where to look is worth hiring or building for.", see: ["map"] },
        { s: "decided", t: "Without either, the owner only names the kind of stop to look for, such as a wreck or a trader.", see: ["map"] },
        { s: "risk", t: "If skipping a visit is ever punished, visits stop being optional." },
        { s: "risk", t: "A village that hands out more every voyage makes the voyages easier each time.", see: ["progression"] },
        { s: "risk", t: "People arriving with tales must not turn into a renown bar, and feeding them must not turn into hunger. Both were cut.", see: ["rejected"] },
        { s: "risk", t: "Losing a village building at home can sting more than losing a ship. Attacks must be seen coming." },
        { s: "risk", t: "Being called home has to be a real choice. If cancelling costs too much nobody comes home, and if it costs nothing everybody does." },
        { s: "risk", t: "Unanswered wants weaken a village that is already struggling. The least a building gives must still be worth having.", see: ["rejected"] },
        { s: "risk", t: "A rough voyage can bring home no timber, and then nothing can be built or defended. The lumber yard has to come early." },
        { s: "risk", t: "A careful player may spend everything on defences, sail with no timber, and sink." },
        { s: "risk", t: "The small games can turn a visit into a list of chores. If players feel they must use up every game before they sail, the limit is too high or the bonuses are too good." },
        { s: "risk", t: "With only a few games each visit, players may pick the best bonus and not the game they like. The bonuses have to be worth about the same." },
        { s: "risk", t: "The small games are fun the first time. They also have to be fun on the tenth visit." },
        { s: "risk", t: "On Xbox and PlayStation, every small game has to be fun with a controller. The sketches are made for a mouse, a finger or a keyboard.", see: ["interface"] },
        { s: "open", t: "What happens to the bathhouse, now that it has no small game?", why: "It was an idea for a later building, so this can wait.", rec: "Leave it out. The mead hall already clears dead weight.", tag: "Later" }
      ],
      numbers: ["Plots in the village", "How often somebody turns up, how many, and how many may stay", "What each building supplies per voyage", "How often a visit brings a new want", "How much less a building gives while its want is unanswered", "Timber to build and to mend", "How strong an attack is, and how that grows with stored prizes", "How strong a foe must be to call you home", "How much your defences weaken a foe before the fjord", "How damaged the ship is after losing in the fjord", "How much each defence is worth", "How many buildings a lost attack wrecks", "How many of the games you can play each visit", "What each small game asks for, and how long it lasts", "How much better a better item is"]
    },

    /* ─────────────────────── CAPTAINS AND PROGRESSION ─────────────────────── */

    {
      id: "captains", part: "captain", title: "Captains",
      sum: "Each captain champions one statistic and one way to win a fight.",
      items: [
        { s: "decided", t: "Each captain champions one statistic, and with it one way to win a fight.", why: "Without this, captains would be the same captain with a different number highlighted.",
          list: [
            "Strength: sink them",
            "Dexterity: strip them, area by area",
            "Charisma: break their crew and make them surrender",
            "Constitution: outlast them (a later captain)",
            "Luck: gamble on the dice (a later captain)"
          ], see: ["roster", "dice", "enemies"] },
        { s: "decided", t: "The first version has three captains: Strength, Dexterity and Charisma.", why: "These are the three ways the rules actually end a fight. Constitution and Luck are the hardest to design, and get easier once combat has been played.", see: ["roster", "production"] },
        { s: "decided", t: "More captains are added over Early Access. The total may pass five." },
        { s: "decided", t: "The first captains share one home settlement. Each had a trade before raiding, and the trade explains the kit.", why: "It fits the grounded tone and a settlement that sends its own people. Later captains may come from further afield." },
        { s: "decided", t: "A captain's statistics have one peak, one hole and three equal ones in the middle.", why: "The hole matters as much as the peak. It decides which rewards you pass on." },
        { s: "decided", t: "Statistics are fixed when you pick a captain and never change.", why: "Every economy in the game assumes a player who never out-scales the content." },
        { s: "decided", t: "That makes captain choice the weightiest decision in the game. It sets which cards sparkle and which range you prefer." },
        { s: "decided", t: "The captain is fixed for the whole expedition." },
        { s: "decided", t: "Each captain has a two-part kit: one always-on passive and one unique active ability." },
        { s: "decided", t: "The passive bends one resource: cargo, repair supplies, crew or silver.", why: "It must be explainable in one sentence, never mandatory for a saga, and need no micromanagement." },
        { s: "decided", t: "The active ability works like a card: a guaranteed effect, then a d20 roll on the captain's best statistic.", why: "One rule for everything the player does, and the champion of a statistic feels it every turn.", see: ["turn", "dice"] },
        { s: "decided", t: "No part of a kit grants information. Scouting belongs to specialists.", see: ["map"] },
        { s: "decided", t: "When a Luck captain is added, their kit bends the dice rule for them alone.", why: "Luck only enlarges bonuses that another statistic triggers, so a Luck-first captain would otherwise be its worst user. For everyone else Luck stays 'bigger, never more often'.", see: ["dice"] },
        { s: "decided", t: "Each captain has a set base deck that defines how they play." },
        { s: "decided", t: "Before an expedition you can add cards to the base deck, but never take any out.", why: "Every captain keeps their own way to play, and nobody can break their deck before they sail.", see: ["deck"] },
        { s: "decided", t: "There is a limit to how many cards you can add, the same for every captain. It is a generous one, and testing sets it.", see: ["progression"] },
        { s: "decided", t: "A new player picks from two captains. The third arrives after a number of finished expeditions, won or lost.", why: "A real choice on day one, and one thing to earn. Counting losses too means nobody gains by throwing a voyage.", see: ["roster"] },
        { s: "decided", t: "Captains added later arrive the same way, or are met and recruited through story events." },
        { s: "risk", t: "Every captain is two ability designs, a stat line and a starting deck to tell apart and balance." },
        { s: "risk", t: "Nobody champions Constitution or Luck at first. Cards outside a captain's strengths are rarely worth taking, so Constitution cards may go unpicked by everyone." },
        { s: "risk", t: "Added cards can water down a base deck. A Strength captain must still feel like one." },
        { s: "risk", t: "The captain-select screen must show how each one plays, not only their numbers." },
        { s: "open", t: "The Constitution and Luck captains, and any beyond five." },
        { s: "open", t: "How exactly a Luck captain bends the dice. A reroll is one example." }
      ],
      numbers: ["Finished expeditions needed for a new captain", "Starting deck size and make-up per captain", "How many cards you can add before an expedition"]
    },

    {
      id: "roster", part: "captain", title: "The first three captains",
      sum: "A whaler who sinks them, a sailmaker who strips them, a skald who talks them out of fighting.",
      profiles: [
        { name: "Thorgrim Cold-Iron", role: "The Whaler", fields: [
          ["Best at", "Strength, 10"],
          ["Worst at", "Charisma, 0"],
          ["Wins by", "Sinking them"],
          ["Ability: Cold Iron", "Harpoon the Hull. At Far, haul the enemy to Close. At Close, the blow lands harder instead. Strength roll: the line holds, and they cannot pull away next turn. Luck roll: the iron stays in, and your next hit on the Hull does double."],
          ["Passive: Nothing Wasted", "A ship you sink gives up more salvage."],
          ["Available", "From the start"]
        ] },
        { name: "Thora Wool-Wind", role: "The Sailmaker", fields: [
          ["Best at", "Dexterity, 10"],
          ["Worst at", "Strength, 0"],
          ["Wins by", "Stripping them, area by area"],
          ["Ability: Needle's Eye", "Strike one chosen area precisely, from any range. Dexterity roll: the strike also damages a second area of your choice. Luck roll: what she hit cannot be repaired for the rest of the fight."],
          ["Passive: Mend and Make Do", "Your own area repairs use fewer supplies, and you can mend a little between fights without a shipwright."],
          ["Available", "From the start"]
        ] },
        { name: "Eirikur Gull-Tongue", role: "The Skald", fields: [
          ["Best at", "Charisma, 10"],
          ["Worst at", "Dexterity, 0"],
          ["Wins by", "Breaking their crew, then demanding surrender"],
          ["Ability: The Shaming Verse", "A mocking verse that damages the enemy's Crew area. Charisma roll: a ship that is damaged enough surrenders. If it cannot surrender yet, the verse does more Crew damage. Luck roll: they laugh so hard that they lose their next action."],
          ["Passive: Sung Home", "Your injured specialists are rescued more often."],
          ["Available", "Arrives after a number of finished expeditions"]
        ] }
      ],
      items: [
        { s: "decided", t: "Each one's worst statistic is another's best.", why: "Each captain is bad at one of the other two ways to win. None can do everything, and their reward choices differ sharply.",
          list: ["Thorgrim is worst at Charisma", "Eirikur is worst at Dexterity", "Thora is worst at Strength"] },
        { s: "decided", t: "Each stat line is 10 in the best statistic, 0 in the worst, and 5 in the other three.", see: ["dice"] },
        { s: "decided", t: "Each passive bends a different resource: cargo for Thorgrim, repair supplies for Thora, crew for Eirikur." },
        { s: "decided", t: "Thora can mend a little between fights without a shipwright.", why: "It suits a sailmaker, and playing her feels different on the map too.", see: ["areas"] },
        { s: "decided", t: "Each ability's Luck roll serves that captain's way to win.", why: "A double hit sinks a ship. A cut that stays cut strips it. Laughter buys time to demand surrender." },
        { s: "decided", t: "The captains get another design pass once the game can be played.", why: "Playing them will teach us more than planning them.", see: ["production"] },
        { s: "decided", t: "Eirikur's roll always matters. When a ship cannot surrender yet, the verse does more Crew damage instead.", why: "Early in a fight no ship is damaged enough. Without this his roll would usually do nothing." },
        { s: "decided", t: "Thorgrim's harpoon changes the range without a card. Everyone else needs a range card for that.", why: "He hunted whales from an open boat. Choosing the distance is his whole trade.", see: ["range"] },
        { s: "decided", t: "The harpoon still hauls a ship in when Thorgrim's own Sail is disabled.", why: "The rope does the work, not the sail.", see: ["range"] },
        { s: "decided", t: "Thora's ability hits any area she picks, at any range. Other captains mostly hit what their cards name.", why: "Stripping a ship needs dependable aim, and she spent a life learning where rigging fails.", see: ["range", "areas"] },
        { s: "decided", t: "Eirikur's verse is a demand for surrender that is always to hand. Other captains need a Charisma card to make one.", see: ["enemies"] },
        { s: "decided", t: "Thorgrim and Thora are available from the start. Eirikur arrives later.", see: ["captains"] },
        { s: "risk", t: "One use of Cold Iron always brings a Far ship to Close. The enemy roster needs ships that hurt at Close, or nothing can keep him off.", see: ["enemies"] },
        { s: "risk", t: "Thorgrim changes range without a card. Check that range cards still matter in his deck." },
        { s: "risk", t: "Thora never needs to close. Check that close range still matters to her." },
        { s: "risk", t: "Eirikur's laughter does the same as ringing the Bell. Together they could stop an enemy from ever acting.", see: ["sagas"] },
        { s: "risk", t: "Needle's Eye can damage two areas in one action. Keep its numbers small." },
        { s: "risk", t: "Eirikur's passive stacks with Charisma, which already improves the rescue roll. He may lose almost no crew." },
        { s: "open", t: "The three base decks." },
        { s: "open", t: "A line or two of story for each captain, and their portraits." },
        { s: "open", t: "The home settlement's name." }
      ],
      numbers: ["How much Thora can mend without a shipwright", "Energy cost of each ability", "How much harder Cold Iron hits at Close", "How much extra salvage Thorgrim takes", "How many supplies Thora's repairs save", "How much Eirikur improves the rescue roll"]
    },

    {
      id: "progression", part: "captain", title: "What you keep",
      sum: "Captains and crew never get stronger. You get more to choose from.",
      items: [
        { s: "decided", t: "What persists across expeditions.",
          list: ["Crew type levels", "The village", "The consumable chest", "Banked silver", "Unlocked cards", "Saga completions, per captain", "How each captain's fights with elites ended", "Ship classes", "Captains"] },
        { s: "decided", t: "Silver is the only currency that persists. There is no rank ladder." },
        { s: "decided", t: "All captains share the silver, the chest and the crew levels.", why: "Trying a new captain should not mean starting from nothing.", see: ["captains", "village"] },
        { s: "decided", t: "Captains never gain raw statistics." },
        { s: "decided", t: "Crew levels attach to the type, not the person. Every Healer you ever hire uses the same Healer level." },
        { s: "decided", t: "A type levels once per fight won in which its signature card was played.", why: "Progress cannot be farmed by stalling, and a lost voyage still levels crew through the fights it won.", see: ["deck"] },
        { s: "decided", t: "A crew level gives that type another card to choose from. It never makes a card stronger.", why: "More options, same power. Every fight can be balanced for one strength.", see: ["deck"] },
        { s: "decided", t: "A handful of levels per type, each clearly felt. A veteran crew has more ways to act, not more power." },
        { s: "decided", t: "Levels are permanent and survive any individual's death." },
        { s: "decided", t: "Consumables are one-use items kept in a chest. You equip a few per expedition. Using one removes it from the chest.", see: ["turn"] },
        { s: "decided", t: "More of the same can be found while playing. Every voyage recovers some, win or lose. Successful ones recover more." },
        { s: "decided", t: "The game starts with six kinds of one-use item. Each has a plain version and a better one.",
          list: ["Healing", "Damage", "A shield for the ship", "Sail coating, to act a little more often", "A curse cure", "Clearing dead weight"], see: ["turn", "village"] },
        { s: "decided", t: "No voyage starts with free items. They come from your buildings, the small games, the salesman and the sea.", why: "Every item comes from something the player did.", see: ["village"] },
        { s: "decided", t: "The number of consumable slots is fixed. Everyone has the same number from the start.", why: "Every fight can be balanced for one number of items, and there is no unlock system to build." },
        { s: "decided", t: "Unlocked cards are the ones you can add to a base deck. They are discovered during voyages." },
        { s: "decided", t: "Before an expedition sails.",
          list: ["Choose a captain", "Add cards to the base deck", "Equip consumables", "Visit the travelling salesman", "Choose how much silver to take"] },
        { s: "decided", t: "The salesman sells consumables, cards and more." },
        { s: "decided", t: "He has a few random things for sale, and they change each visit.", why: "There is always a reason to look, and sometimes a lucky find." },
        { s: "decided", t: "A card bought from the salesman joins your deck for this expedition only.", why: "Silver always has a use, and unlocking cards for good stays something you do at sea.", see: ["deck"] },
        { s: "decided", t: "The village is also the home screen. It holds everything you do before sailing.",
          list: ["Captain select", "The deck builder", "The consumable chest", "The travelling salesman", "The hall of prizes"], see: ["village"] },
        { s: "decided", t: "The game has achievements on Steam, Xbox and PlayStation. They never unlock anything in the game.", why: "If one unlocked something useful, players would chase it and stop playing for fun." },
        { s: "decided", t: "One difficulty. No selector, no tiers, no scaling to player power." },
        { s: "decided", t: "The game gets easier as items, silver and crew choices add up. This is intended.", why: "Accumulating is how a player earns the harder sagas and the convergence." },
        { s: "decided", t: "The veteran's challenge is the expedition chain: structure, not a difficulty dial.", see: ["expedition"] },
        { s: "decided", t: "At least three ship classes. One from the start; the others are unlocked." },
        { s: "risk", t: "The difficulty curve is inverted. A newcomer meets the harshest version: level-one crew, an empty chest, no silver. The retention risk lives in the first voyages." },
        { s: "risk", t: "A new captain can start with a full chest, a full purse and every crew card to choose from. Their first expedition may be too easy.", see: ["captains"] },
        { s: "risk", t: "Ship classes should differ by slots and statistics only. Bespoke rules per class are expensive." },
        { s: "open", t: "How ship classes unlock, and how far they differ.", why: "This can wait. The first version has only the longship.", rec: "Buy them with silver, once, for good. It gives players something big to save for.", see: ["production"], tag: "Later" }
      ],
      numbers: ["Levels per specialist type", "Fights won per level, and whether that escalates", "How many consumable slots there are", "How many consumables turn up on a voyage", "How many things the salesman has, and what they cost"]
    },

    /* ───────────────────────── THE SHIP AND THE SEA ───────────────────────── */

    {
      id: "ship", part: "ship", title: "The longship",
      sum: "Five areas, a few big upgrades, a crew that fits the stations.",
      items: [
        { s: "decided", t: "The ship has five areas.", why: "Deliberately lighter than a room-by-room model.",
          list: ["Hull", "Sail and rigging", "Weapons", "Cargo", "Crew"], see: ["areas"] },
        { s: "decided", t: "Four ship statistics: Hull HP, Speed, station capacity, cargo capacity." },
        { s: "decided", t: "Major rewards come in three classes.",
          list: ["Area module: attaches to one area and changes it", "Artifact: changes a broad rule for the whole expedition", "Specialist: a named crew member who gives the ship a capability"] },
        { s: "decided", t: "Most upgrades are area-bound." },
        { s: "decided", t: "A major upgrade changes the ship and grants a card.", why: "If upgrades gave only cards, the build would be the deck and the vessel would be scenery." },
        { s: "decided", t: "A first voyage reaches the raid with 3–5 major upgrades and specialists. Small and legible." },
        { s: "decided", t: "Each of the five areas has room for one upgrade.", why: "You see your whole ship at a glance, and swapping one out is a real choice.", see: ["areas"] },
        { s: "decided", t: "Ports sell one or two upgrades, for silver.", why: "Silver has something big to go towards, and careful players still get to build their ship.", see: ["map", "resources"] },
        { s: "decided", t: "The best upgrades come only from elites.", why: "Fighting somebody dangerous must be worth more than shopping.", see: ["events", "elites"] },
        { s: "decided", t: "A major upgrade can be replaced at any time. The old one is lost.", why: "Slots fill during the first voyage. Without replacement, the later voyages of a chain would have no ship-building left." },
        { s: "decided", t: "When an upgrade is replaced, the card it gave you leaves your deck.", why: "The card belongs to the upgrade, just as a crew card belongs to its specialist. Nobody can swap upgrades only to collect cards.", see: ["deck"] },
        { s: "decided", t: "Ordinary upgrades are pure benefits. Real drawbacks are kept for mythic artifacts and the prize." },
        { s: "decided", t: "Artifacts need no room on the ship, and there is no limit to how many you carry.", why: "Finding one is always good news, and there is nothing to manage." },
        { s: "decided", t: "Specialists are named individuals with a portrait and a role. They appear in the log and in events. You never control them directly." },
        { s: "decided", t: "Crew capacity is station slots. A full ship cannot recruit without letting someone go.", why: "That is the whole cost of crew. There is no upkeep.", see: ["crew"] },
        { s: "decided", t: "There is never room aboard for all six types, not even with upgrades.", why: "Who comes along is the choice. Playtests can change this.", see: ["crew"] },
        { s: "decided", t: "At most one specialist of each type aboard.", why: "Crew cards never duplicate, and recruiting stays a question of who, not how many." },
        { s: "decided", t: "Every specialist type is available from the first voyage. They come from events, fights and the salesman." },
        { s: "decided", t: "A specialist who is lost is gone for good. The type can be hired again, at the level it has reached." },
        { s: "decided", t: "A specialist you let go at home settles in the village and opens a building.", why: "Making room aboard becomes a gift and not only a loss.", see: ["village"] },
        { s: "decided", t: "The first version has six types of specialist, one for each building it has.", why: "Players learn one set of people, for the ship and for the village.",
          list: ["Scout (watchtower): seeing what is coming", "Shipwright (lumber yard): repairs", "Healer (healer's hut): saving injured crew", "Smith (smithy): damage", "Shield-bearer (palisade): protecting the ship", "Seer (prize hall): curses and the prize"], see: ["production", "village"] },
        { s: "decided", t: "The scout does the looking in both places: on the route map, and in a fight.", see: ["map", "enemies"] },
        { s: "decided", t: "Losing a specialist should sting, but be rare." },
        { s: "risk", t: "The first version has only one ship, so upgrades and crew have to make each voyage's ship feel different.", see: ["production"] },
        { s: "risk", t: "With no limit, a long expedition can pile up artifacts and become too easy. The drawbacks of the prizes aboard have to keep up.", see: ["expedition"] },
        { s: "risk", t: "Keep crew writing small but real: a name, a portrait, a role, a line or two. No companion arcs." },
        { s: "open", t: "The catalogue of modules and artifacts." }
      ],
      numbers: ["Hull HP by ship class", "Station slots per area, per class", "Cargo capacity", "What each upgrade moves", "What an upgrade costs at a port"]
    },

    {
      id: "resources", part: "ship", title: "Resources and pressure",
      sum: "Hull is the pressure. Silver, cargo and pursuit shape it.",
      items: [
        { s: "decided", t: "Four resources: hull condition, silver, cargo, pursuit." },
        { s: "decided", t: "Hull is the primary pressure and the only long-term attrition.", why: "Damage is hard to undo, so it shapes which route you dare take." },
        { s: "decided", t: "Silver is an abstract number, not cargo. It is spent at ports, at home between voyages, and at the salesman." },
        { s: "decided", t: "Silver has four competing jobs: repair now, buy an upgrade, refit at home, or bank it for next time." },
        { s: "decided", t: "Cargo holds trade goods, salvage and repair supplies. The prize and the crew take no cargo space." },
        { s: "decided", t: "Repair supplies are timber. The village's lumber yard supplies it, and more can be found at sea.", see: ["village"] },
        { s: "decided", t: "Repair supplies are a material, not upkeep.", why: "They mend the ship and build the village. Running out ends nothing.", see: ["areas", "village"] },
        { s: "decided", t: "Pursuit is a visible track that starts after the raid. Act III only." },
        { s: "decided", t: "Pursuit advances every node, and Act III choices add to it or shed it." },
        { s: "decided", t: "The pursuit level you arrive with decides how strong the final battle is, from a few hand-built versions.", why: "A track you can only watch tick is tension without agency." },
        { s: "decided", t: "No reputation, no food, no hunger.", see: ["rejected"] },
        { s: "risk", t: "Pursuit is close to FTL's rebel fleet. Give it saga flavour: a named pursuer, the drawback feeding the chase." },
        { s: "risk", t: "Repair supplies behave much like the food resource that was rejected: a stock in the hold that depletes and burns. Watch that they never become a chore." },
        { s: "open", t: "How many versions of the final battle each saga needs." }
      ],
      numbers: ["Pursuit starting value and number of steps", "Supply capacity", "Supplies used per repair"]
    },

    {
      id: "map", part: "ship", title: "The route map",
      sum: "A branching map with sparse information and guaranteed set pieces.",
      items: [
        { s: "decided", t: "A branching route map. No free roaming." },
        { s: "decided", t: "Usually two onward routes. Important moments offer three or four." },
        { s: "decided", t: "Each saga has a fixed broad shape with procedural node contents. The raid and the final battle are guaranteed." },
        { s: "decided", t: "Map information is sparse: you see a node's broad type. Specialists reveal a little more." },
        { s: "decided", t: "Everyone always sees a node's broad threat level and enemy class, elite status included.", why: "You cannot flee a fight, so the choice to fight must be an informed one. No hire should be mandatory for that.", see: ["stakes"] },
        { s: "decided", t: "The map shows whether a fight starts at Close or Far.", why: "You cannot flee, so you should know before you sail in. It also makes choosing between two fights matter.", see: ["range", "stakes"] },
        { s: "decided", t: "Eight node types.",
          list: [
            "Naval combat",
            "Port or trader: repairs, upgrades, card removal, hiring, trade",
            "Storm or dangerous passage: an encounter with hull and cargo at stake",
            "Story event",
            "Salvage or wreck",
            "Rival: an elite you have history with",
            "Mythic encounter",
            "Small coastal raid: optional, lucrative, hull-risking"
          ] },
        { s: "decided", t: "Common: combat, events, ports, storms. Rare and exciting: salvage, rivals, mythic encounters, small raids." },
        { s: "decided", t: "Node type sets the place and the sky of a fight.", see: ["places"] },
        { s: "decided", t: "Act I: about 8 nodes. Difficulty rises with depth. Safe ports are guaranteed. Dangerous optional branches trade risk for reward." },
        { s: "decided", t: "The voyage out has two safe ports: one around the middle, and one right before the raid.", why: "You can always repair before the boss, and you know when to save your silver.", see: ["resources", "voyage"] },
        { s: "decided", t: "No route has more than two fights in a row.", why: "You always get a break to repair, trade or read something." },
        { s: "decided", t: "You never fight the same type of enemy twice in a row, even with other stops in between.", why: "Fights stay varied with only a handful of enemy types.", see: ["enemies"] },
        { s: "decided", t: "The map never forces an elite on you. There is always another route.", why: "You cannot flee a fight, so an elite must be a gamble you chose.", see: ["enemies"] },
        { s: "decided", t: "The map shows when somebody you know is waiting.", why: "You cannot flee, so you should know that a rival is there.", see: ["events", "elites"] },
        { s: "decided", t: "On the voyage out, elites only appear after the middle port.", why: "By then you have a few new cards and a chance to repair, so the gamble is a fair one.", see: ["enemies"] },
        { s: "decided", t: "A scout adds three things to the map: an elite's special trick, a hint of what they carry, and where wanted things and taken people are. Nothing more.", why: "The scout already helps in every fight. More would make them impossible to leave at home.", see: ["ship", "village", "enemies"] },
        { s: "decided", t: "The voyage out never has more than one mythic encounter, and many voyages have none.", why: "There are only a few, and they should stay special.", see: ["events"] },
        { s: "decided", t: "Act III: 4–5 nodes, more mythic, shaped by the saga's prize. Slightly harder, while good preparation feels powerful." },
        { s: "decided", t: "Act III has exactly one haven. It repairs and refits, but cannot lift curses." },
        { s: "decided", t: "The prize cannot be abandoned or destroyed." },
        { s: "risk", t: "Eight node types is a lot for one person. Four need depth early; the rare four can each start as one strong example." },
        { s: "risk", t: "Every Act III node must land. It must not feel like recycled Act I fights." },
        { s: "risk", t: "About half the stops are fights and most choices offer two routes. The map must not end up offering only fights." },
        { s: "risk", t: "Careful players may never fight an elite and so miss the best upgrades. The reward is hidden, so players must learn early that elites carry the best things." },
        { s: "decided", t: "The first version has no small coastal raids.", why: "It has plenty of other stops, and a mini raid could make the real raid feel less special.", see: ["production"] },
        { s: "open", t: "How rare are small coastal raids?", tag: "Later" },
        { s: "open", t: "What happens in a small coastal raid?", tag: "Later" }
      ]
    },

    {
      id: "events", part: "ship", title: "Events, rewards, rivals",
      sum: "Many events, card rewards after every fight, rivals who remember you.",
      items: [
        { s: "decided", t: "Events are a headline feature, and there will be many. They carry flavour, lore and much of the loot." },
        { s: "decided", t: "Two shapes: choice events with uncertain outcomes, and pure reward events." },
        { s: "decided", t: "Events are a main source of specialists, captains, cards, consumables and people for the village." },
        { s: "decided", t: "Outcomes are mostly hidden. Players learn through repeated play." },
        { s: "decided", t: "The fairness rule: the writing must give enough fictional clues that a consequence feels earned.", why: "It is the difference between 'mysterious' and 'the game cheated me'." },
        { s: "decided", t: "Events branch on ship state, resources, crew and captain passives. Never on how the player has behaved." },
        { s: "decided", t: "Winning an ordinary fight gives you loot, and then a card to pick or pass on.", why: "A win is always worth something, even when no card fits your deck.", see: ["deck"] },
        { s: "decided", t: "Cards are the main reward. Nearly every source grants one.", see: ["deck"] },
        { s: "decided", t: "Hull is never handed back for free after a fight. It is patched with supplies, or mended at a port for silver." },
        { s: "decided", t: "Elites offer a choice among major modules, rare artifacts and exceptional specialists." },
        { s: "decided", t: "You do not see what an elite is carrying until you win.", why: "Finding out is part of the thrill.", see: ["elites", "map"] },
        { s: "decided", t: "With a scout aboard, you get a hint.", why: "A hint tempts you without spoiling the surprise.", see: ["map", "ship"] },
        { s: "decided", t: "The hint is one line in the scout's own words, about one of the rewards. It is always true, but never names the thing.", why: "Players can learn to read the hints, and the scout gets a voice.", see: ["map"] },
        { s: "decided", t: "Beating an elite also gives the loot and card of an ordinary fight.", why: "An elite takes the place of an ordinary fight, so the harder choice must never cost you a card.", see: ["elites", "voyage"] },
        { s: "decided", t: "Ordinary enemies have no names and no memory. Only elites come back.", see: ["elites"] },
        { s: "decided", t: "A rival is an elite you have history with. You beat them, they sank you, or they stole a prize from your village.", why: "One idea covers every enemy who knows you.", see: ["elites", "village"] },
        { s: "decided", t: "Sparing a surrendered enemy yields intact cargo. Finishing them yields salvage. Different loot, not less, and no lasting consequence." },
        { s: "risk", t: "Events are the largest content commitment. Budget for rewrites once playtests show which ones read as arbitrary." },
        { s: "risk", t: "With flat card power and full slots, the later voyages of a chain may offer few rewards worth wanting." },
        { s: "open", t: "Can a rival become an ally?", rec: "Settle it together with final-battle allies.", see: ["endings"] },
        { s: "decided", t: "The finished game has at least 100 encounters.", why: "Players should almost never meet the same one twice.", see: ["places"] },
        { s: "decided", t: "Some encounters have a choice that only one captain gets. It can go wrong too.", why: "It is a new way to try, not a safe one. The fairness rule still applies.", see: ["roster"] },
        { s: "decided", t: "Encounters with a choice for your captain may come back more often than the rest.", why: "They belong to that captain, so meeting them again feels right.", see: ["roster"] },
        { s: "decided", t: "An encounter can never sink the ship. It always leaves you barely afloat.", why: "Losing a whole expedition to a few lines of text would feel cheap.", see: ["defeat"] },
        { s: "decided", t: "When an encounter goes badly, it usually costs something other than Hull.", why: "Silver, goods, timber or dead weight each hurt in their own way. Hull damage stays mostly for fights and storms.", see: ["resources"] },
        { s: "risk", t: "A ship that is nearly sunk can take dangerous choices for free, because an encounter cannot sink it." },
        { s: "decided", t: "Encounters are dark first, with dry humour in them. A few are light.", why: "The dark ones land harder when somebody aboard can still joke.", see: ["pitch"] },
        { s: "decided", t: "The game remembers which encounters you have met, even in earlier expeditions, and picks new ones first.", why: "With pure chance, even 100 would soon repeat.", see: ["map"] },
        { s: "decided", t: "The first version starts with about 40 encounters.", why: "It gets the game to players sooner. The rest arrive on the way to the finished game.", see: ["production"] },
        { s: "decided", t: "The mix for the first version.",
          list: ["22 story events", "8 storms and passages", "6 wrecks", "4 mythic encounters"], see: ["map"] },
        { s: "risk", t: "Early players may meet all 40 and start seeing repeats. New encounters should arrive steadily after that.", see: ["production"] }
      ],
      numbers: ["Cards per reward offer", "How much loot a fight gives"]
    },

    {
      id: "places", part: "ship", title: "Places and encounters",
      sum: "A few places, each used for both fights and encounters.",
      items: [
        { s: "decided", t: "Most encounters happen in the same places as fights, seen from your own deck.", why: "Each place is built once and used twice, and your damaged ship stays in view.", see: ["events", "interface"] },
        { s: "decided", t: "Mythic encounters get an illustrated page instead.", why: "They should feel special, and they are rare enough for each to have its own picture.", see: ["map"] },
        { s: "decided", t: "Most encounters are one choice. A few take several steps, and each choice changes the next.", why: "The long ones need more writing, but no new controls.", see: ["events"] },
        { s: "decided", t: "An encounter can turn into a fight only if the choice warned you.", why: "You cannot flee, so a fight must never be a surprise.", see: ["stakes"] },
        { s: "decided", t: "A battlefield is a place and a sky.", why: "A few places and a few skies combine into many battlefields." },
        { s: "decided", t: "Every saga sails the same sea: the same six places, the same colours. Only the raid gets a place of its own.", why: "Two sagas then need eight places, and a new saga adds only one.",
          list: ["Open sea", "Skerries", "Fjord", "River mouth", "Harbour", "Long beach"], see: ["endings", "voyage"] },
        { s: "decided", t: "The fjord is also home. A fight at the village happens there.", see: ["village"] },
        { s: "decided", t: "A saga's final battle happens in one of the six.", see: ["voyage"] },
        { s: "decided", t: "All sagas share the same enemies and encounters. Only the raid and the final battle bring their own enemy.", why: "Everything made for one saga then serves all of them.", see: ["enemies", "events"] },
        { s: "decided", t: "The sky shows both the weather and the time of day.", why: "Dawn and dusk are the same drawings in other colours, so they cost little." },
        { s: "decided", t: "Places and skies are scenery. Fog or rough water never changes the rules of a fight.", why: "Combat is complex enough as it is.", see: ["enemies", "rejected"] },
        { s: "decided", t: "Ports have their own screen, the same in every saga.", why: "Repairs, upgrades, hiring, trade and card removal need the room." },
        { s: "decided", t: "In raids only, the enemy can be something on shore: a fort or a watchtower.", why: "It makes a raid feel different without a land combat system.", see: ["voyage", "combat"] },
        { s: "decided", t: "A shore enemy works like a ship with no Sail. It cannot move, and you break its walls instead of its Hull.", see: ["enemies", "areas"] },
        { s: "risk", t: "One expedition can sail this sea four times. There must be enough fights and encounters to keep it fresh.", see: ["expedition", "events"] },
        { s: "risk", t: "The view from the deck may feel the same after many encounters. What lies ahead has to change each time." },
        { s: "open", t: "What does Cold Iron do to a fort, which cannot be hauled?", rec: "It hauls your own ship in to Close.", see: ["roster"], tag: "Later" }
      ],
      numbers: ["How many skies", "How many encounters take several steps", "How many encounters are light"]
    },

    {
      id: "prize", part: "ship", title: "The prize",
      sum: "A boon you chose and a drawback you did not.",
      items: [
        { s: "decided", t: "Three words, three meanings.",
          list: [
            "Drawback: what carrying the prize costs. Fixed per saga, never curable.",
            "Curse: a supernatural debuff. Never a card.",
            "Dead weight: useless cards jammed into your deck until removed."
          ], see: ["clutter"] },
        { s: "decided", t: "Every prize has a drawback. Some are curses. Others are purely physical: a heavy bell makes a slow ship.", why: "A physical drawback reuses ship statistics, so it is far cheaper to build. Not every prize needs to be haunted." },
        { s: "decided", t: "The prize sits in its own protected slot. It takes no cargo space and cannot be damaged, destroyed or stolen." },
        { s: "decided", t: "The boon has a passive part that is always on." },
        { s: "decided", t: "The player can also activate the prize for a strong effect.", why: "The prize is the heart of the game, so it needs a decision and not only a modifier." },
        { s: "decided", t: "A prize can be activated once per fight.", why: "Choosing the right moment is the fun of it.", see: ["turn"] },
        { s: "decided", t: "Activating a prize costs nothing.", why: "Its drawback is already the price of carrying it." },
        { s: "decided", t: "A drawback must never be too strong or too limiting.", see: ["expedition"] },
        { s: "decided", t: "You see the boon when choosing the saga. The drawback is unknown until it emerges.", why: "An informed temptation that still keeps a discovery." },
        { s: "decided", t: "The drawback creeps in over Act III: a small wrongness first, then escalating." },
        { s: "decided", t: "On a continuing expedition the drawback stays at full strength for every later voyage.", see: ["expedition"] },
        { s: "decided", t: "One fixed drawback per prize. It is part of the saga's identity." },
        { s: "decided", t: "Nothing cures a drawback. Not consumables, not ports, not the haven." },
        { s: "decided", t: "The prize adds no cards to the deck." },
        { s: "decided", t: "The boon is the most important balance lever in the game.", why: "A wounded, cursed ship must still feel formidable on the way home.", see: ["stakes"] },
        { s: "risk", t: "A passive-only boon can feel flat. The boon or the drawback must change how the voyage is played, not only its numbers." },
        { s: "risk", t: "Before building a prize, work one through on paper: the exact boon, the exact drawback, and the three Act III nodes it changes." },
      ]
    },

    /* ─────────────────────────────── COMBAT ─────────────────────────────── */

    {
      id: "combat", part: "combat", title: "Combat at a glance",
      sum: "A card game between longships that take each other apart.",
      items: [
        { s: "decided", t: "Naval combat is the game's only tactical system.", why: "The moment a 'small land combat mode' appears, the project doubles." },
        { s: "decided", t: "The feeling: dismantle an enemy ship piece by piece while keeping your own afloat." },
        { s: "decided", t: "Turn-based, with unlimited time to inspect before committing." },
        { s: "decided", t: "You command the ship, never individual Vikings. No boarding control." },
        { s: "decided", t: "Three ways to act, one energy pool: cards, the captain's ability, consumables.", see: ["turn"] },
        { s: "decided", t: "Most of what you do in a fight is a card. A new action should be a card before it is a button.", see: ["deck"] },
        { s: "decided", t: "Time budget.",
          list: ["Normal fight: 2–4 minutes", "Elite fight: 4–6 minutes", "Raid and final battle: 8–10 minutes each"] },
        { s: "decided", t: "The voyage only fits its length if normal fights sit at 2–3 minutes.", see: ["voyage"] },
        { s: "decided", t: "Lasting effects in a fight count down. Each one shows how many turns are left.", why: "One small number is easy to read." },
        { s: "decided", t: "Getting the same effect again adds turns. It never makes the effect stronger.", why: "No single trick can take over a fight, and it is easier to balance." },
        { s: "decided", t: "There are four lasting effects.", why: "You can learn them all in one evening. Each captain leans on one, and anybody can start a fire.",
          list: ["On fire: an area loses a little HP each turn", "Hooked: the ship cannot change range. Thorgrim's favourite", "Beyond repair: an area cannot be repaired. Thora's favourite", "Shaken: the ship hits less hard. Eirikur's favourite"], see: ["roster", "areas"] },
        { s: "decided", t: "The Hull never catches fire. Only the other four areas can burn.", why: "A ship always goes down to a blow, never to a slow countdown.", see: ["areas"] },
        { s: "decided", t: "Repairing a burning area mends it and puts the fire out.", why: "There is nothing new to learn. It costs timber like any repair, so fire is worse when timber is low.", see: ["areas", "resources"] },
        { s: "decided", t: "Most fights are one against one." },
        { s: "decided", t: "The player cannot flee and cannot surrender. The decision to fight is made on the map.", see: ["stakes"] },
        { s: "risk", t: "If fights routinely pass four minutes, something must be cut, not accommodated." },
        { s: "risk", t: "About 25 card plays in a 2–3 minute fight is roughly six seconds per play, enemy turns included." },
        { s: "risk", t: "This is a large system. Do not claim 'simpler than FTL' until a playtester says so." },
        { s: "risk", t: "Every elite adds a few minutes. A route with several could push a voyage past the hour.", see: ["voyage", "map"] },
        { s: "risk", t: "An area that is on fire and beyond repair cannot be put out. That pair could be too strong, on either side." }
      ],
      numbers: ["Turns in a normal fight", "How many turns each lasting effect adds", "How much HP a fire takes each turn", "How much less a shaken ship hits"]
    },

    {
      id: "dice", part: "combat", title: "Cards and dice",
      sum: "Every card has a sure part and a lucky part. Dice only ever give.",
      items: [
        { s: "decided", t: "Every card resolves in two parts: a guaranteed effect, then a d20 roll for something extra." },
        { s: "decided", t: "There is no failure penalty anywhere.", why: "Punishing dice on top of random draws, no escape and expedition-ending loss would make a death spiral driven by luck, not decisions." },
        { s: "decided", t: "Two thresholds: a lower one for a modest bonus, a higher one for a much larger effect." },
        { s: "decided", t: "The card's primary statistic sets the chance of the bonus. Luck sets the chance it becomes the greater effect.", why: "Luck can never make a bonus happen, only make one bigger. That stops it being a super-stat." },
        { s: "decided", t: "A statistic is the number you add to the d20. Nothing is hidden.", why: "Anyone can check the odds in their head, and a curse that dulls Strength by 2 means exactly that." },
        { s: "decided", t: "First values: 10 in a captain's best statistic, 5 in the middle, 0 in the worst, against a card target of 16.", why: "The bonus lands 3 times in 4 on your best statistic, half the time in the middle, and 1 time in 4 on your worst.", see: ["roster"] },
        { s: "decided", t: "Every card has the same target. Cards differ in what they do, not in how hard they are to roll.", why: "You learn one number, and can work out the odds in your head." },
        { s: "decided", t: "The greater effect is a second d20, rolled with Luck, and only when the bonus has landed." },
        { s: "decided", t: "Rolling a 20 is a huge deal: the whole card happens a second time.", why: "It should be a moment you remember." },
        { s: "decided", t: "The second go costs no energy, and rolls its own dice." },
        { s: "decided", t: "If the second go rolls a 20 too, the card happens again. It goes on for as long as the luck lasts.", why: "It will almost never happen, and players will talk about it when it does." },
        { s: "decided", t: "A 20 never has a downside. A repeated card costs nothing extra, and a repeated repair uses no more timber.", see: ["areas"] },
        { s: "decided", t: "A 20 repeats a captain's ability too.", why: "One rule for every roll in a fight, so there is nothing extra to learn.", see: ["captains"] },
        { s: "decided", t: "A 1 does nothing special. You only miss the bonus.", why: "Dice never punish." },
        { s: "decided", t: "Odds are capped below certainty.", why: "Otherwise a well-matched captain's dice quietly stop existing." },
        { s: "decided", t: "Odds also shift with range and situation: enemy state, disabled areas, conditions." },
        { s: "decided", t: "Exact odds are shown before you commit." },
        { s: "decided", t: "Cards outside a captain's strengths are rarely worth taking. They still deliver the full guaranteed effect; only the bonus lands less often.", why: "Each captain should build toward what they are good at." },
        { s: "decided", t: "Five statistics.",
          list: [
            "Strength: heavy attacks, ramming, brute tactics",
            "Dexterity: precision, targeting areas, deft manoeuvres",
            "Constitution: holding the line, soaking area damage, better repairs",
            "Charisma: nerve, rallying, intimidation, driving surrender",
            "Luck: escalation only"
          ], see: ["captains"] },
        { s: "decided", t: "No card can be Luck-primary." },
        { s: "risk", t: "All pressure comes from the enemy, because dice never punish. Design them accordingly." },
        { s: "risk", t: "Luck must be worth having without becoming the stat everyone needs." },
        { s: "risk", t: "A second die on every landed bonus adds waiting to fights that must take 2–3 minutes. Keep that roll fast." },
        { s: "risk", t: "Constitution is the classic dead stat. If six interesting Constitution cards cannot be written, fold it into Hull, knowing that orphans a captain." },
        { s: "risk", t: "Some cards could do little the second time, like closing in when you are already Close. Every card needs something that counts twice.", see: ["range", "deck"] }
      ],
      numbers: ["The Luck roll's target for the greater effect", "The cap below certainty", "How much range and enemy state shift the odds"]
    },

    {
      id: "deck", part: "combat", title: "The deck",
      sum: "No rare cards. A deck is good because it fits together.",
      items: [
        { s: "decided", t: "Cards are literal, named Viking tactics." },
        { s: "decided", t: "A card carries five things.",
          list: ["A guaranteed effect", "A roll effect", "An energy cost", "A primary statistic", "Any range preference"] },
        { s: "decided", t: "No rarity and no power tiers. All cards are peers, crew cards included." },
        { s: "decided", t: "Cards are never used up, and there is no per-fight limit on replaying them." },
        { s: "decided", t: "The card pool is universal. No saga-specific cards." },
        { s: "decided", t: "With power flat, coherence is the game. Cards relate along four axes.",
          list: ["Range band", "Captain statistic", "Crew", "Targeting focus"] },
        { s: "decided", t: "An attack card says which area it hits. Only a few let you choose.", why: "You read your hand and see what you can do this turn. A free choice is something special.", see: ["areas", "range"] },
        { s: "decided", t: "No separate keyword or tag system." },
        { s: "decided", t: "Only cards that use a captain's worst statistic are outside their strengths. The three middle ones are fair game.", why: "Decks stay varied, and two expeditions with the same captain can feel different.", see: ["dice", "roster"] },
        { s: "decided", t: "Card offers lean a little toward what your captain is good at.", why: "Most offers then hold something you want, and a surprise can still turn up.", see: ["events"] },
        { s: "decided", t: "Declining a card reward is always free." },
        { s: "decided", t: "Ports offer cheap, frequent card removal." },
        { s: "decided", t: "A port can remove any card, base deck included. Even a brace or a repair card.", why: "At sea the deck is yours to shape.", see: ["captains"] },
        { s: "decided", t: "The deck has a minimum size you cannot trim below by choice. Losing a specialist may drop it lower." },
        { s: "decided", t: "Each specialist type has a small set of cards, shared by everyone of that type. One is the signature card." },
        { s: "decided", t: "The set grows by one card with each level the type gains.", see: ["progression"] },
        { s: "decided", t: "A specialist always brings their signature card, plus your pick from the rest of the set.", see: ["ship"] },
        { s: "decided", t: "When a type gains a level, you are offered the new card right after the fight, if its specialist is aboard.", why: "A new level is felt at once.", see: ["progression"] },
        { s: "decided", t: "You can take it in place of one you picked, or keep things as they are. The signature card always stays." },
        { s: "decided", t: "Every specialist brings the same number of cards, whatever their level.", why: "A high level means a better choice, not a bigger deck.", see: ["progression"] },
        { s: "decided", t: "A crew card leaves the deck when its specialist is lost, and is drawn but unplayable while they are injured.", see: ["crew"] },
        { s: "decided", t: "When the draw pile empties, the discard pile reshuffles into it." },
        { s: "risk", t: "Synergy is implicit. The card face must make range, statistic and focus readable at once, or players never see the deck they are building." },
        { s: "risk", t: "A player can remove their last brace or repair card without seeing what it means. The port has to make that clear first.", see: ["areas"] },
        { s: "risk", t: "Cheap removal plus unlimited replays invites trimming to crew cards and spamming them. Minimum deck size is the only guard. If testers converge on identical minimum decks, it is too low." },
        { s: "open", t: "The card pool itself: how many cards, and what they are." }
      ],
      numbers: ["Minimum deck size", "How strongly card offers lean toward the captain", "How many cards a specialist brings", "How card costs are spread", "Card removal price, and whether it rises"]
    },

    {
      id: "turn", part: "combat", title: "Turns, energy and Speed",
      sum: "Fast ships act often with small hands. Slow ships act rarely with big ones.",
      items: [
        { s: "decided", t: "Draw to a full hand each turn: five at baseline. Unplayed cards are discarded." },
        { s: "decided", t: "Cards cost 0–3 energy. Unspent energy does not carry over." },
        { s: "decided", t: "Energy is never reduced by damage or any condition.", why: "A wrecked ship still has a full set of choices. This is the strongest anti-spiral guard in the design." },
        { s: "decided", t: "The player always acts first. No initiative roll; enemies are stronger to compensate." },
        { s: "decided", t: "After that, a visible timeline driven by Speed sets the turn order." },
        { s: "decided", t: "The Speed trade: a faster build acts more often, with a smaller hand and less energy each turn.", why: "Speed buys timing, never resources. Neither build is stronger." },
        { s: "decided", t: "Speed comes in two or three fixed steps, each with a hand-picked hand size and energy. An upgrade moves a whole step.", why: "With whole cards and whole energy, a sliding scale cannot stay fair." },
        { s: "decided", t: "Only build Speed (ship class plus upgrades) sets hand and energy. Sail damage and card effects change turn timing only.", why: "A wrecked sail genuinely hurts, and no hand ever resizes mid-fight." },
        { s: "decided", t: "Enemy Speed has no hand or energy cost. A fast enemy simply acts more often." },
        { s: "decided", t: "The captain's ability is always available, costs energy, and works once per turn. It is priced to use most of a turn's energy.", why: "No turn is ever dead, even with a hand that cannot be played.", see: ["captains"] },
        { s: "decided", t: "A fast captain using the ability every turn is an accepted way to play, not an exploit." },
        { s: "decided", t: "Consumables sit in their own slots, cost energy from the same pool, and are gone for good once used.", why: "A reusable, always-available effect would beat the same effect printed on a card.", see: ["progression"] },
        { s: "decided", t: "No limit on consumables per fight beyond stock and energy." },
        { s: "decided", t: "Consumables are active only. You choose when to use one.", see: ["progression"] },
        { s: "risk", t: "Two uses of the ability must never strictly beat one use plus cards." },
        { s: "risk", t: "A small hand suffers far more from cards you cannot play. One of them in three is a third of the turn.", see: ["clutter"] },
        { s: "risk", t: "Speed means two things: smaller turns for you, simply more turns for an enemy. The interface must not imply they match." },
        { s: "risk", t: "A Speed step with less than 3 energy can never play a 3-cost card. Check this when the steps are set." }
      ],
      numbers: ["How many Speed steps: two or three", "Hand size and energy at each step", "Baseline energy", "Consumable energy costs", "Timeline granularity"]
    },

    {
      id: "range", part: "combat", title: "Range and movement",
      sum: "Two bands, Close and Far. Your deck decides which one you want.",
      items: [
        { s: "decided", t: "Two range bands: Close and Far. Facing is not modelled.", why: "Decks want to be close or want to be far. A middle band nobody builds for only adds travel, and every card would need a third behaviour." },
        { s: "decided", t: "Most cards work at either range, stronger at one. Some work at only one." },
        { s: "decided", t: "A card always hits the area it names, at any range. Range changes how hard it hits, never what it hits.", why: "A card should do what it says. Luck only ever helps.", see: ["deck", "dice"] },
        { s: "decided", t: "Your preferred range is a property of your deck, not a universal rule.", why: "Both sides fight for their own band, and neither band is simply better." },
        { s: "decided", t: "Every range change is a card. There is no separate move action." },
        { s: "decided", t: "Range cards always do something else too: strike and close, fire and pull away.", why: "It kills the empty tug-of-war where both ships shove at the distance and nothing happens." },
        { s: "decided", t: "Holding range is also a card. A family of Constitution cards denies enemy movement.", why: "A statistic never blocks anything by itself. It makes the cards that block better." },
        { s: "decided", t: "Enemy range moves are ordinary telegraphed actions." },
        { s: "decided", t: "Either side can flip the range until its Sail is disabled. After that it cannot change range at all, except with a harpoon.", why: "With two bands, one move turns the fight around. Wrecking the rigging is how the tug-of-war ends.", see: ["areas"] },
        { s: "decided", t: "The enemy's type sets where a fight starts. Raiders ambush at Close. Archers open at Far.", see: ["foes"] },
        { s: "decided", t: "Some fights have several enemy ships, each at its own range. There is no hard cap on their number.", see: ["interface"] },
        { s: "decided", t: "Being outnumbered is meant to feel dire." },
        { s: "decided", t: "Multi-target cards are uncommon. More often, hitting a second target is the roll bonus." },
        { s: "risk", t: "With no middle band, one move takes a deck from its best range to its worst." },
        { s: "risk", t: "A deck built for one range can be denied it on the first turn, in a fight it cannot flee." },
        { s: "risk", t: "Sail is now an even more tempting first target. Its extra toughness has to carry more weight.", see: ["areas"] },
        { s: "risk", t: "The fight over range must never settle into a stalemate." },
        { s: "risk", t: "Being Close has no advantage of its own. Close-range cards have to be worth the trip.", see: ["deck"] }
      ],
      numbers: ["How sharply being denied your range punishes"]
    },

    {
      id: "areas", part: "combat", title: "Damage, defence, repair",
      sum: "Only Hull hits sink. Everything else strips a capability.",
      items: [
        { s: "decided", t: "Both sides use the same five areas and the same damage rules. Weapons are the one exception." },
        { s: "decided", t: "Only Hull hits sink a ship. Hitting any other area damages that area and nothing else.", why: "Every attack is a choice: advance the kill, or strip a capability. Never both." },
        { s: "decided", t: "What each target does. Hits on the Hull count at once. The other effects start when the area is disabled.",
          list: [
            "Hull: lowers Hull HP, the path to sinking",
            "Sail: less Speed, no range changes and no withdrawing",
            "Weapons: weaker attacks",
            "Crew: slower repairs, no special actions, and open to a demand for surrender",
            "Cargo: destroys repair supplies and loot"
          ] },
        { s: "decided", t: "The other four areas each have their own HP. An area works as normal until its HP reaches zero, and then it is disabled.", why: "It is as simple as it gets. You always know what works and what does not." },
        { s: "decided", t: "Hull has no disable state. Its state is the HP pool." },
        { s: "decided", t: "A disabled area works again as soon as it has any HP.", why: "One repair card always does something you can feel.", see: ["crew"] },
        { s: "decided", t: "The HP of every area is shown outright. There are no marks to count.", why: "Every hit visibly does something, and you know what is about to go.", see: ["interface"] },
        { s: "decided", t: "Your own disabled Weapons make your attacks weaker, never useless.", why: "Nobody can flee. If both ships lost every attack, the fight could never end.", see: ["enemies"] },
        { s: "decided", t: "Sail is deliberately harder to disable.", why: "It strips range control and traps the enemy for loot. Without a cost it would be the automatic opening." },
        { s: "decided", t: "While your own Crew area is disabled, you cannot use your captain's ability. Repair it and the ability is back.", why: "It is easy to understand, and you feel it at once.", see: ["captains"] },
        { s: "decided", t: "Broad defence is cards: brace, shieldwall, evade." },
        { s: "decided", t: "Brace is a card. You take less damage, wherever the hit lands.", why: "You do not know which area it will hit, so the answer has to cover the whole ship.", see: ["enemies"] },
        { s: "decided", t: "In-combat repair is an emergency that costs tempo. You choose the area, and even a disabled one can be repaired." },
        { s: "decided", t: "Every starting deck contains a brace card.", why: "A big hit is coming sooner or later, and everybody needs an answer to it.", see: ["captains"] },
        { s: "decided", t: "The scout's signature card protects one area.", why: "The person who sees the hit coming is the one who shouts the warning.", see: ["enemies", "deck"] },
        { s: "decided", t: "Every starting deck contains repair cards.", why: "Crew lives depend on repair. A deck without it would make crew loss a deckbuilding accident." },
        { s: "decided", t: "Every repair away from port uses repair supplies from cargo. No supplies, no repair.", see: ["resources"] },
        { s: "decided", t: "Repairing between fights on the map also needs a shipwright. Thora can do a little without one.", see: ["roster", "ship"] },
        { s: "decided", t: "Ports and the haven repair fully, for silver. No specialist or supplies needed." },
        { s: "decided", t: "Enemies spend their own finite supplies, so their repair is limited." },
        { s: "decided", t: "The HP of every area carries over from fight to fight." },
        { s: "risk", t: "Burning an enemy's hold cripples their repairs at the cost of loot. The same can be done to you." },
        { s: "risk", t: "Check in playtests that Sail's toughness really deters opening on it." },
        { s: "risk", t: "In a short fight, racing the Hull may always beat stripping areas. Taking a ship apart has to pay off inside 2–3 minutes." },
        { s: "risk", t: "The opposite can happen too. Hull damage lasts, so wrecking Weapons first may always be the safest opening." },
        { s: "risk", t: "A hit you could not place can disable an area and injure the specialist there. Bracing has to be a good enough answer.", see: ["crew"] },
        { s: "risk", t: "One cheap repair undoes a disabled area, for enemies too. That could spoil Thora's way to win, so enemies must use up their supplies soon enough.", see: ["enemies", "roster"] }
      ],
      numbers: ["Damage bands", "HP of the Sail, Weapons, Cargo and Crew", "How much harder Sail is to disable", "Repair rates in combat versus port", "Enemy supply stocks"]
    },

    {
      id: "crew", part: "combat", title: "Crew stations",
      sum: "When an area falls, the specialist stationed there is in danger.",
      items: [
        { s: "decided", t: "Specialists stand at stations in three areas: Sail, Weapons and Cargo. Slot counts vary by ship class, and upgrades can add more." },
        { s: "decided", t: "Nobody stands at the Hull. No place on the ship is always safe.", why: "The Hull cannot be disabled, because the ship sinks first. A specialist there would never be in danger." },
        { s: "decided", t: "The Crew area holds no stations. It is the general complement that drives repair speed." },
        { s: "decided", t: "Where a specialist stands changes only the danger they are in. Nobody works better in one place than another.", why: "You put the people you need most where they are safest. That is choice enough." },
        { s: "decided", t: "Crew can be reassigned freely between fights, never during one." },
        { s: "decided", t: "Crew are in danger only when their area is disabled. They are injured, not killed.", why: "Whoever holds the banner is the one exception.", see: ["sagas"] },
        { s: "decided", t: "While a specialist is injured, their cards are still drawn but cannot be played." },
        { s: "decided", t: "They recover as soon as their area works again." },
        { s: "decided", t: "Still injured when the fight ends: lost, unless a rescue roll saves them." },
        { s: "decided", t: "The rescue roll can only save. Charisma and a healer improve it.", why: "A death check would be the only punishing die in the game." },
        { s: "risk", t: "The Sail is the hardest area to disable, so it may always be the best place to stand. How often enemies hit each area has to even that out.", see: ["areas", "enemies"] },
        { s: "risk", t: "One area falling can cost the area, the specialist and their cards at once." },
        { s: "risk", t: "Winning fast while someone is down is what kills them. If testers stall to patch a station, add a rescue window after the fight." }
      ],
      numbers: ["Rescue odds and what improves them"]
    },

    {
      id: "enemies", part: "combat", title: "Enemies and fights",
      sum: "They never roll, always show their intent, and some of them flee.",
      items: [
        { s: "decided", t: "Enemy actions are fully deterministic. Enemies never roll.", why: "A telegraphed attack means exactly what it says. Only the player has dice, and that edge is what makes symmetric rules survivable." },
        { s: "decided", t: "You always see what an enemy will do next, and how hard it will hit.", why: "You cannot flee, so every hit must be one you could see coming." },
        { s: "decided", t: "You do not see which part of your ship it will hit.", why: "Every hit stays tense, and there is less to read on screen.", see: ["areas"] },
        { s: "decided", t: "With a scout aboard, you do see it.", why: "It makes the scout useful in a fight, and not only on the map.", see: ["ship"] },
        { s: "decided", t: "Knowing the area lets you protect just that part of the ship, which works better than bracing.", see: ["areas"] },
        { s: "decided", t: "Specialists let you see further ahead." },
        { s: "risk", t: "The scout helps on the map and in fights, so everybody may want one. Every fight has to be fair without them.", see: ["ship"] },
        { s: "decided", t: "One action per enemy turn. An action may be 'take two actions next turn'." },
        { s: "decided", t: "Enemies hold no cards." },
        { s: "decided", t: "Fights get harder with depth through composition: tougher types, more elites, then several ships.", why: "More enemy hull makes fights longer, and the time budget has no room." },
        { s: "decided", t: "Three ways to win: sink them, force a surrender, or neutralise them until they withdraw." },
        { s: "decided", t: "Neutralised means Weapons disabled. All of an enemy's offence lives there, card-jamming included." },
        { s: "decided", t: "Most neutralised enemies withdraw after a few turns and take their loot. With their Sail wrecked, they cannot leave.", see: ["foes"] },
        { s: "decided", t: "You still get the full card pick when an enemy withdraws.", why: "It is a real way to win, and the one Thora uses most.", see: ["events", "roster"] },
        { s: "decided", t: "Zealots, berserkers, fire ships, elites and bosses never withdraw." },
        { s: "decided", t: "Zealots, elites and bosses repair and re-arm, so neutralising them only buys time." },
        { s: "decided", t: "Disabling areas never beats an enemy that does not leave.", why: "If it will not go away, you have to finish it: sink it, or make it yield.", see: ["places"] },
        { s: "decided", t: "Ship class shows which enemies flee. Scouting confirms it." },
        { s: "decided", t: "Only elites and bosses have crewed stations. Wreck a station and they lose the ability it gave." },
        { s: "decided", t: "The map always marks an elite. Scouting reveals the trick.", see: ["elites"] },
        { s: "decided", t: "Every enemy says something when a fight starts. Most lines are shared by the whole type." },
        { s: "decided", t: "Elites and bosses have lines about your captain, your loot and your specialists.", why: "They noticed who you are and what you carry, so the fight feels personal.", see: ["elites", "roster", "prize"] },
        { s: "decided", t: "What enemies say is text only, for now." },
        { s: "risk", t: "A line heard too often gets tiresome. Every type needs several." },
        { s: "decided", t: "Surrender is damage first, then a demand. Once a ship is damaged enough, a demand can be made, and a Charisma roll decides it.", why: "It follows the dice rule: a refused demand costs nothing but its energy." },
        { s: "decided", t: "Damaged enough means the Crew area is disabled, or the Hull is nearly gone." },
        { s: "decided", t: "Charisma effects deal damage too, to the enemy's Crew area.", why: "Taunts, threats and verses hit their people. The Crew area is the enemy's nerve, with no extra bar on screen.", see: ["areas"] },
        { s: "decided", t: "Any captain can demand surrender, through Charisma cards.", why: "It keeps all three ways to win open to everyone. The Skald simply always has a demand to hand.", see: ["roster"] },
        { s: "decided", t: "Elites, bosses and forts can be made to yield, even though they never leave.", why: "Surrender is Eirikur's way to win, and he needs it most in the biggest fights.", see: ["roster", "places"] },
        { s: "decided", t: "A boss fought alone can be made to yield, at a tougher threshold. In a raid, that means they hand over the prize." },
        { s: "decided", t: "Ships can surrender in multi-ship fights too, one at a time. A ship that surrenders drops out of the fight.", why: "It is Eirikur's way to win, so it has to work in every kind of fight.", see: ["roster"] },
        { s: "decided", t: "Weather and terrain have no effect in a fight.", see: ["places"] },
        { s: "decided", t: "There is no fight clock. Fights rely on a tuning contract.",
          list: ["Offence must outpace repair, for both sides", "Enemy repair is finite", "The fight over range must never be a stable stalemate"] },
        { s: "risk", t: "The withdraw rule makes the best fork in a fight: wreck the rigging to trap them and keep the loot, or the weapons to stop the bleeding. Protect it." },
        { s: "risk", t: "An unbounded enemy count is an interface constraint, not only an encounter freedom.", see: ["interface"] },
        { s: "risk", t: "A normal fight lasting half again its target length means the tuning contract is broken. The cheapest fix is an effect that worsens the longer a fight lasts." },
        { s: "risk", t: "In a multi-ship fight, surrender could become the quickest way to thin out a group. It must not be too easy." },
        { s: "risk", t: "The Crew area must be tough enough that breaking it is not the fastest win every time." },
        { s: "risk", t: "Each raid needs a surrender ending written, and tuning so that it is not the easy route." },
        { s: "risk", t: "Some enemies never withdraw, so stripping them is not a win. Thora is worst at Strength, so she needs Dexterity cards that damage the Hull.", see: ["roster", "deck"] },
        { s: "decided", t: "Each type of enemy has a favourite area to hit.", why: "Players who learn the enemies can guess what is coming, even without a scout.", see: ["areas", "ship", "foes"] },
        { s: "decided", t: "It hits its favourite area most of the time, but not always.", why: "You can make a good guess. Only the scout knows for sure.", see: ["ship"] },
        { s: "risk", t: "The more often an enemy hits its favourite, the less a scout tells you in a fight. The scout must still be worth a place aboard." }
      ],
      numbers: ["How low Hull must be before a demand can be made", "The tougher surrender threshold for a boss", "Turns before a neutralised ship withdraws", "How often an enemy hits its favourite area", "How many opening lines each type, elite and boss has"]
    },

    {
      id: "foes", part: "combat", title: "The ten ordinary enemies",
      sum: "Ten types of ship. Each one punishes a different habit.",
      items: [
        { s: "decided", t: "The first version has ten ordinary types of enemy. Elites and bosses come on top.", why: "No voyage shows you all of them, so the next one feels different.", see: ["enemies", "map", "production"] },
        { s: "decided", t: "Each type repeats a short set of moves, always in the same order.", why: "Players can learn an enemy, and then use what they know." },
        { s: "decided", t: "Five types start at Close and five at Far.", why: "Whichever range your deck wants, some fights start at the wrong one.", see: ["range"] },
        { s: "decided", t: "Seven types leave once you beat them back. Zealots, berserkers and fire ships never do." },
        { s: "decided", t: "Raiders start at Close and leave when beaten back. They aim for the Cargo.", why: "They punish slow starts. This is the fight that teaches the game.",
          list: ["Axes over the rail: a solid hit", "Axes again: another solid hit", "Shove closer: a light hit, and back to Close if you got away"] },
        { s: "decided", t: "Archers start at Far and leave when beaten back. They aim for the Crew.", why: "They punish having no way to get close.",
          list: ["Volley: hits hard at Far, barely at Close", "Volley: the same again", "Back away: returns to Far, if their Sail still works"] },
        { s: "decided", t: "Merchants start at Far and leave when beaten back. They aim for the Weapons.", why: "They punish careless hits. Every blow to their Cargo destroys loot you wanted, and their Hull is thick.",
          list: ["Throw a barrel: a weak hit", "Hide behind the cargo: takes less damage for a turn", "Throw something heavier: a middling hit"] },
        { s: "decided", t: "Zealots start at Close and never leave. They aim for the Hull.", why: "They punish stopping halfway. Wrecking their Cargo ends the repairs.",
          list: ["Strike: a solid hit", "Strike: another one", "Pray and patch: repairs their worst area, while supplies last"] },
        { s: "decided", t: "Berserkers start at Close and never leave. They aim for the Hull.", why: "They punish playing your brace card too early. Insults barely touch them, so their Crew area is very tough.",
          list: ["Howl: nothing happens yet", "Bite the shields: acts twice next turn", "Everything at once: two huge hits"] },
        { s: "decided", t: "Fire ships start at Far and never leave. They aim for the Sail.", why: "They punish letting trouble come to you. Only two men are aboard, and they give up gladly.", see: ["clutter"],
          list: ["Drift in: comes to Close", "Burn: smoke fills your deck with dead weight, only at Close", "Flare up: a hit, and more dead weight"] },
        { s: "decided", t: "King's men start at Close and leave when beaten back. They aim for the Weapons.", why: "They punish throwing everything at them on the wrong turn. They are paid by the day, so their Crew breaks early.",
          list: ["Shields up: takes much less damage for a turn", "Spears: a heavy hit, with the shields down"] },
        { s: "decided", t: "Whalers start at Far and leave when beaten back. They aim for the Hull.", why: "They punish decks that only work at Far.",
          list: ["Harpoon: a hit that hauls you to Close, even with their Sail disabled", "Long knives: a heavy hit, only at Close", "Long knives: the same again"] },
        { s: "decided", t: "Wreckers start at Close and leave when beaten back. They aim for whatever is already damaged.", why: "They punish putting off repairs.",
          list: ["Crowbars: small hits on two areas, never the Hull", "Crowbars: two more areas", "Pry it loose: one hard hit on one area"] },
        { s: "decided", t: "Outlaws start at Far and leave when beaten back. They aim for the Cargo.", why: "They punish slow ships. They act more often than you do, until you wreck their Sail.", see: ["turn"],
          list: ["Dart in: a light hit, now at Close", "Dart out: a light hit, back at Far", "Arrows in passing: a light hit"] },
        { s: "decided", t: "The whalers can haul you in even when their Sail is disabled. Disable their Weapons to stop it.", why: "The rope does the work, not the sail. Thorgrim's harpoon follows the same rule.", see: ["range", "roster"] },
        { s: "risk", t: "With ten types you meet each one less often, so they take longer to learn. Each must be easy to recognise at a glance." },
        { s: "risk", t: "Archers can cost you your captain's ability, because they aim for the Crew. They must not be the nastiest fight for a deck that is slow to close in.", see: ["areas"] }
      ],
      numbers: ["Damage, HP and supplies for each of the ten types"]
    },

    {
      id: "elites", part: "combat", title: "Elites",
      sum: "Harder enemies with a name, a trick and a good memory.",
      items: [
        { s: "decided", t: "Every elite is somebody with a name of their own.", why: "An elite should feel very special." },
        { s: "decided", t: "Elite names are never too silly.", see: ["pitch"] },
        { s: "decided", t: "An elite belongs to one of the ten ordinary types, but is harder.", why: "You recognise the type and know roughly what is coming.", see: ["foes"] },
        { s: "decided", t: "Each elite has one special trick that the ordinary type does not have." },
        { s: "decided", t: "Each trick works from one area of the elite's ship. Disable that area and the trick stops.", why: "There is always an answer, if you can reach it.", see: ["enemies", "areas"] },
        { s: "decided", t: "The first version has five elites.", why: "They change how you play the most, and you only meet a few on each voyage.", see: ["production"],
          list: [
            "Whaler: once the rope is in you, you cannot leave Close. Stopped at the Weapons",
            "Merchant: pays another ship to join the fight. Stopped at the Cargo, which costs you the loot",
            "Zealot: the first time the ship should sink, it does not. Stopped at the Cargo",
            "King's man: the shields never drop, but one gap moves around each turn. Stopped at the Weapons",
            "Outlaw: answers with a quick hit every few cards you play. Stopped at the Sail"
          ] },
        { s: "decided", t: "The other five types get their elites later.", tag: "Later" },
        { s: "decided", t: "You never meet the same elite twice in one expedition.", why: "Beating somebody with a name should mean something." },
        { s: "decided", t: "The one exception is an elite who stole a prize from your village. You can hunt them down in the same expedition.", see: ["village"] },
        { s: "decided", t: "An elite you have beaten can return in a later expedition, against the same captain." },
        { s: "decided", t: "A returning elite carries a new title that shows how you beat them. One if you sank them, another if they yielded.", why: "Your captain's past wins stay visible in the world. Elites never leave, so there is no third way to beat one." },
        { s: "decided", t: "A returning elite is no harder to beat. Only the title and the words change.", why: "Winning should not be punished." },
        { s: "decided", t: "A returning elite remembers you, and says so when the fight starts.", see: ["enemies"] },
        { s: "decided", t: "An elite who sank you remembers it too. They return with a prouder title, and they gloat.", why: "It gives you somebody to pay back, and makes a defeat part of the story.", see: ["defeat"] },
        { s: "open", t: "What are the elites and their titles called?", rec: "Serious names with a dry edge. The Drowned and the Humbled are examples of the kind of title.", see: ["pitch"] },
        { s: "open", t: "What are the other five elites' tricks?", tag: "Later",
          rec: "Raider: hits harder every turn. Archer: whatever it hits burns until you repair it. Berserker: skips the howling. Fire ship: takes a piece of you along if it sinks at Close. Wrecker: bolts what it breaks off you onto its own ship." },
        { s: "risk", t: "A long expedition can use up all five elites, and attacks on the village use them faster. Later voyages would then have none, and no elite rewards.", see: ["events", "village"] }
      ],
      numbers: ["How much harder an elite is than its type", "How many cards you can play before the outlaw answers"]
    },

    {
      id: "clutter", part: "combat", title: "Curses and dead weight",
      sum: "Curses weaken you. Dead weight clogs your hand.",
      items: [
        { s: "decided", t: "A curse is always a debuff, never a card. Some dull a statistic or slow the rigging. Others sour events or hasten pursuit." },
        { s: "decided", t: "Curses come from some prizes, mythic encounters, mythic artifacts and certain enemies.", see: ["prize"] },
        { s: "decided", t: "A mythic encounter can curse you even if it gives you nothing.", why: "Meeting something like that should be able to leave a mark. The choice still has to warn you.", see: ["events"] },
        { s: "decided", t: "Curses persist between nodes and across homecomings. They fade after a number of nodes, or are lifted by a consumable." },
        { s: "decided", t: "No port can lift a curse.", why: "Curses fade by themselves, and a cure you find or win stays valuable.", see: ["map", "village"] },
        { s: "decided", t: "A mythic artifact's curse stays for as long as you keep the artifact. It never fades and cannot be cured.", why: "The curse is the price. If it went away, taking the artifact would always be right.", see: ["ship"] },
        { s: "decided", t: "You can throw a mythic artifact overboard. Its curse goes with it.", why: "You keep choosing whether it is worth it." },
        { s: "decided", t: "A curse that is a prize's drawback is never curable." },
        { s: "decided", t: "Useless cards that clog your deck are called dead weight.", why: "The name says exactly what they do." },
        { s: "decided", t: "Certain enemy ships (fire ships, screamers, cursed vessels) jam dead weight into your deck mid-fight." },
        { s: "decided", t: "Dead weight is shuffled into the draw pile. Once drawn, it fills a hand slot and cannot be played." },
        { s: "decided", t: "Disable the jammer's Weapons and the jamming stops." },
        { s: "decided", t: "Dead weight stays until removed, across fights and homecomings." },
        { s: "decided", t: "Three ways to be rid of dead weight.", why: "The energy cost is optional. A forced cost would let an enemy drain your energy, which no condition may do.",
          list: ["Pay energy when you discard it in combat", "Pay silver at a port", "Spend a consumable that clears it"] },
        { s: "decided", t: "Temporary conditions do not persist between fights." },
        { s: "risk", t: "Cards you cannot play have four sources: dead weight, an injured specialist's cards, repair cards with no supplies, and range-locked cards at the wrong band. A whole hand can be unplayable. Each source must look different at a glance." },
        { s: "risk", t: "Dead weight never clears by itself. A struggling player must always have an affordable way out." }
      ],
      numbers: ["Curse strengths, and how many nodes they last", "Dead weight cards per enemy action", "Energy cost to destroy a dead weight card"]
    },

    {
      id: "stakes", part: "combat", title: "No escape, and what softens it",
      sum: "Seven harsh rules push the same way. Five things push back.",
      items: [
        { s: "decided", t: "The player cannot flee a fight and cannot surrender. Losing one at sea ends the expedition.", see: ["defeat"] },
        { s: "decided", t: "The compensating rule: the decision to fight is made on the map, with the threat always visible.", see: ["map"] },
        { s: "decided", t: "Seven decisions compound in the same direction.", why: "Each is defensible alone. Together they are the design's largest risk.",
          list: [
            "Area damage persists, and field repair needs a specialist and supplies",
            "Full symmetry: anything you can wreck can be wrecked on you",
            "Cargo damage destroys your loot and your repair supplies",
            "Crew are lost with disabled stations",
            "No escape, and a loss ends the expedition",
            "Fights have no clock",
            "Prize drawbacks can never be lifted"
          ] },
        { s: "decided", t: "Five counterweights.",
          list: [
            "Energy is never reduced",
            "Only the player has dice",
            "The Act III haven",
            "The prize's boon",
            "Everything banked at a homecoming is safe"
          ] },
        { s: "decided", t: "The boon carries the load. Act III must make good preparation feel powerful, not punish relentlessly.", see: ["prize"] },
        { s: "decided", t: "No rollback plan. Difficulty is tuned inside these rules, not by softening them." },
        { s: "risk", t: "Warning signs to watch for in playtests.",
          list: [
            "A voyage lost to a string of fights that were unwinnable after the first",
            "Fights passing the time budget because neither side can finish",
            "A loss decided several nodes earlier, with no agency in between",
            "Act III reading as attrition, not a powerful, hunted homecoming",
            "Nobody ever sets out again, because the chain's loss reads as unpayable"
          ] },
        { s: "risk", t: "If a warning sign fires, the only levers are the boon's strength and enemy numbers. The cheapest reversals: one Act III purge, then a costly retreat, in that order." }
      ]
    },

    /* ──────────────────── PRESENTATION AND PRODUCTION ──────────────────── */

    {
      id: "interface", part: "make", title: "Screen and interface",
      sum: "An over-the-shoulder camera that shows only what the rules model.",
      items: [
        { s: "decided", t: "The combat camera sits over the player's shoulder: above and behind the stern, looking down the deck at the enemy." },
        { s: "decided", t: "The two range bands are rungs up the frame: Close past the bow, Far near the horizon.", why: "The rules have one axis, toward or away. A top-down view promises heading and flanking that the rules do not model." },
        { s: "decided", t: "Enemies are drawn broadside.", why: "Heading carries no information, and broadside is the clearest longship silhouette." },
        { s: "decided", t: "Areas are targeted with five markers anchored to the ship, drawn at a constant size. Never by clicking the artwork.", why: "At far range a sail is a few pixels, and parts overlap." },
        { s: "decided", t: "Damage is shown by shape and pattern, not colour alone." },
        { s: "decided", t: "The focus rule: only your ship and the one enemy you are focused on show five markers and a full readout. Others show their next action and a sliver of hull.", why: "Six ships with five callouts each is thirty callouts, and the screen cannot hold them." },
        { s: "decided", t: "The acceptance test: ship state readable at a glance." },
        { s: "decided", t: "Mouse first. Layouts stay controller-feasible. Full controller and Steam Deck support come late." },
        { s: "decided", t: "Rolls get a quick animation the player can speed up. A setting skips it and shows the result at once.", why: "A voyage has hundreds of rolls, so animation length is a pacing decision, not polish." },
        { s: "decided", t: "Accessibility.",
          list: ["A readable roll and action log", "Colourblind-safe area indicators", "Scalable text", "Reduced-motion and speed options"] },
        { s: "decided", t: "Teaching happens by drip inside the first voyage's real fights: cards and energy, then range, then targeting, then crew stations. Whichever saga is chosen." },
        { s: "decided", t: "The rest of the game is taught the same way, one new thing at a time. The first port explains repairs, for example.", why: "Nobody has to sit through a lesson before they can sail." },
        { s: "decided", t: "The teaching can be turned off." },
        { s: "risk", t: "A new player's first few fights have to be simple ones, whichever route they take.", see: ["map", "foes"] },
        { s: "risk", t: "Any view that looks like a simulation promises freedoms the rules will refuse." },
        { s: "risk", t: "Every enemy shows its next action and how hard it hits. With several ships, that is a lot to read at once.", see: ["enemies"] },
        { s: "open", t: "Art direction. Vellum & Iron, Stonecut, Tall Tale, Lamplight and Ash and Gold are candidates, and it may be none of them.", rec: "Nothing leads yet. Note what works and what does not in each one, piece by piece, before making the next." },
        { s: "open", t: "The renderer: 3D meshes on a fixed camera rail, or 2D. Settle it before ship art is made." },
        { s: "open", t: "The meta screens have no settled direction: pre-expedition flow, homecoming, map, port, events, rewards, summaries.", rec: "The drawn versions show what each screen has to hold, not how it should look." },
        { s: "open", t: "Audio direction. Nothing is written yet." }
      ]
    },

    {
      id: "save", part: "make", title: "Saving and learning",
      sum: "Save between nodes. A crash never costs more than one fight.",
      items: [
        { s: "decided", t: "Mid-voyage save-and-quit is required.", why: "A chained expedition is several sessions, never a marathon sitting." },
        { s: "decided", t: "The game saves between nodes." },
        { s: "decided", t: "Closing the game mid-fight restarts that fight from its beginning, with the same shuffle and the same dice.", why: "A crash costs minutes, not hours of a chain." },
        { s: "decided", t: "A defeat must visibly advance something: crew levels, recovered consumables, banked sagas.", see: ["defeat"] },
        { s: "decided", t: "The voyage log names what happened, and to whom." },
        { s: "decided", t: "An end-of-voyage summary lets the player say why the voyage went as it did. A finished expedition gets its own tally." },
        { s: "decided", t: "The summary tells the story first. It shows your route on the map, with three or four moments marked on it.", why: "Nobody remembers a table. They remember who they beat, who they lost, and the 20 that saved them.", see: ["map"] },
        { s: "decided", t: "The full numbers are one press away.", why: "A player who wants to get better can see what went wrong." },
        { s: "risk", t: "The game has to work out which moments mattered. If it picks dull ones, the story falls flat." },
        { s: "risk", t: "A player can quit a losing fight and replay it knowing what is coming. Accepted as the price of crash safety." },
        { s: "risk", t: "A raid or finale is up to ten minutes with no save point inside it." },
        { s: "open", t: "The save model: what belongs to the voyage, the expedition and the profile. Settle it before building the act structure.", rec: "Voyage: the map, pursuit and what you met. Expedition: the ship, deck, crew, prizes and silver aboard. Profile: the village and everything else you keep.", see: ["progression"] },
        { s: "open", t: "What does the summary of a whole expedition show?", rec: "All its voyages as one long saga, with the best moment from each.", see: ["expedition"] }
      ]
    },

    {
      id: "production", part: "make", title: "Scope and build order",
      sum: "Everything ships, in stages. The design locks before anything is tested.",
      items: [
        { s: "decided", t: "The finished game is everything in this document. Nothing is optional." },
        { s: "decided", t: "It reaches players in stages, through Steam Early Access.", why: "Early Access changes the order players receive the game, not what the game is." },
        { s: "decided", t: "The first version.",
          list: ["Three captains", "The village", "Two sagas", "Act I: the voyage out", "Act II: the raid"], see: ["roster", "voyage"] },
        { s: "decided", t: "Features still to come, such as Act III, are described clearly to players." },
        { s: "decided", t: "After a won raid in the first version, the prize comes home and you can set out again. The sail home is skipped.", why: "Sail, raid, come home, build and set out again is a whole game, even before Act III exists.", see: ["expedition"] },
        { s: "decided", t: "In the first version, a prize's boon and drawback start on your next voyage, if you carry it. A stored prize gives neither.", why: "It gives players a real reason to risk carrying it.", see: ["prize"] },
        { s: "decided", t: "The first version has the whole village except hunting down whoever stole a prize, with only a few buildings. The fjord fight is in.", why: "The fjord fight reuses the normal combat, so it costs little.", see: ["village"] },
        { s: "decided", t: "The first version has the small games, the mead hall and the jetty, with their numbers and the leaderboards.", see: ["village"] },
        { s: "decided", t: "The first version has one ship, the longship. The other ship classes come later.", why: "Three captains already make it play three ways, and every fight can be balanced around one ship.", see: ["ship", "progression"] },
        { s: "decided", t: "The first version has six buildings.",
          list: ["Lumber yard", "Healer", "Smithy", "Palisade", "Watchtower", "Prize hall"], why: "They cover timber, healing, damage, two ways to defend, and a home for the prize.", see: ["village"] },
        { s: "decided", t: "The first version's two sagas are the Bell and the Banner.", see: ["sagas"] },
        { s: "decided", t: "The game is built around Thorgrim first, sailing for the Bell.", why: "Sinking ships is the simplest way to win. The basic fight can be played before anything else is ready.", see: ["roster", "sagas"] },
        { s: "decided", t: "Until that hunt arrives, a stolen prize is won back by playing its saga again, even in the same expedition.", why: "With only two sagas, there may be nothing else left to sail for.", see: ["expedition"] },
        { s: "decided", t: "Whether to build more before the Early Access release is decided once the first version is playable." },
        { s: "decided", t: "No cut order and no fallback scope. Everything ships by the full release." },
        { s: "decided", t: "No testing until the design is locked." },
        { s: "decided", t: "The design is locked when everything the first version needs has an answer. Questions about later stages may stay open." },
        { s: "decided", t: "The heaviest content costs, in order.",
          list: [
            "Three sagas and the convergence, by a wide margin",
            "Event writing",
            "Combat's own surface: cards, enemies, elite mechanics, numbers",
            "The captains: two abilities, a stat line and a base deck each",
            "Named specialists",
            "Persistence systems"
          ] },
        { s: "decided", t: "Build order for the voyage.",
          list: [
            "One ship, the combat core, one captain, a generated Act I",
            "The raid, Act III with pursuit and haven, one finale",
            "One full saga: prize, resources, specialists, modules, artifacts",
            "Persistence, save and resume, result screens",
            "Sagas two and three, rare node types, hunting down stolen prizes, the chain and true ending, the convergence"
          ] },
        { s: "decided", t: "Build order for combat.",
          list: [
            "The core loop: deck, hand, energy, Speed, range, targeting, intent, ability, one against one",
            "Ship statistics and upgrades",
            "Crew stations, injury, rescue",
            "Elites, surrender, withdrawal",
            "Curses, dead weight, multi-ship, the voyage economy"
          ] },
        { s: "decided", t: "The order follows dependencies. No stage is a gate, and early stages are expected to change." },
        { s: "decided", t: "The game is working when a player can say:",
          list: [
            "What prize they were chasing",
            "Why they chose their route",
            "How 3–5 build choices changed their expedition",
            "What the raid changed",
            "Why cargo, hull, stations and pursuit mattered",
            "How the voyage advanced their crew and collection",
            "Why they dared, or declined, to set out again",
            "Why they want another route, build or captain next time"
          ] },
        { s: "decided", t: "Having no reputation system is the largest single scope saving.", see: ["rejected"] },
        { s: "risk", t: "A solo build of this size is a multi-year effort." },
        { s: "risk", t: "Thorgrim needs neither surrender nor taking ships apart. Both get tested late, so watch them closely when Thora and Eirikur arrive.", see: ["roster"] },
        { s: "risk", t: "The first version stops at the raid. It leaves out Act III, the most original and least proven idea, so players first judge the more familiar half." },
        { s: "open", t: "When does the game come to Xbox and PlayStation?", why: "This can wait. Nothing in the first version depends on it.", rec: "After the full release on PC. One person cannot launch on three systems at once.", see: ["interface"], tag: "Later" },
        { s: "open", t: "A per-saga content checklist: event counts, enemy counts, boss definitions." }
      ]
    },

    /* ─────────────────────────────── THE RECORD ─────────────────────────────── */

    {
      id: "rejected", part: "record", title: "Cut on purpose",
      sum: "Considered and rejected. Recorded so settled questions stay settled.",
      items: [
        { s: "rejected", t: "Reputation: an Honorable-to-Feared axis that shifted with oaths, tribute and mercy.", why: "Cost. It only matters if many events offer different, balanced options at each pole, which roughly doubles their writing. If ever revived: a one-way notoriety track." },
        { s: "rejected", t: "Hostility: raiding a coast makes that region dangerous.", why: "Part of the reputation system, and gone with it." },
        { s: "rejected", t: "Provisions and hunger: food consumed by travel, with starvation as a second way to lose.", why: "The archetypal chore. To be tolerable it must be softened until it is toothless. Station slots do its one real job, the cost of crew. If ever revived: don't. A condition that fades is cheaper than a stock that depletes." },
        { s: "rejected", t: "Direct boarding control.", why: "A second tactical system. Refusing it is a deliberate scope decision." },
        { s: "rejected", t: "Difficulty tiers.", why: "A dial exists only to offset persistent stat growth, which the game does not have." },
        { s: "rejected", t: "Renown: a meta-currency earned every voyage, building into ranks.", why: "Crew levelling does its job better: it accrues in defeat and is concrete. If ever revived: only as a currency spent on crew training, never a parallel ladder." },
        { s: "rejected", t: "Red Thread: the whole game drawn as one woven wall hanging.", why: "Hard to read. Ship state has to be readable at a glance.", see: ["interface"] },
        { s: "rejected", t: "Leader scars: captains gathering scars and a visible history.", why: "Unnecessary. The captain always survives, and that is the whole story." },
        { s: "rejected", t: "Shared tactical objects to contest in combat.", why: "Combat is complex enough without them." },
        { s: "rejected", t: "Different places, colours or weather for each saga.", why: "It is the same sea. The raid is what makes a saga different." },
        { s: "rejected", t: "Special rules for places and weather, such as fog that weakens attacks from Far.", why: "Combat is complex enough for now.", tag: "Deferred" },
        { s: "rejected", t: "Building the village out of the ships you beat, with walls, roofs or people depending on how you won.", why: "How you win at sea makes no difference to the village. The people who arrive decide what you can build.", see: ["village"] },
        { s: "rejected", t: "Runestones for lost specialists, and your own wreck on the beach.", why: "The village grows through the people who arrive, not through losses at sea.", see: ["village"] },
        { s: "rejected", t: "Raiders showing their path into the village, with buildings moved to bend it.", why: "Defence is about what you build. The hard choice is where the timber goes.", see: ["village"] },
        { s: "rejected", t: "A code for sharing a voyage's map with a friend.", why: "One less thing to build, and every voyage stays your own.", see: ["map"] },
        { s: "rejected", t: "Skipping a Viking across the fjord, as the bathhouse's small game.", why: "It was the one sketch that was not fun enough to keep.", see: ["village"] },
        { s: "rejected", t: "Buildings that help the buildings beside them.", why: "It complicates the village too much for what it adds.", see: ["village"] },
        { s: "rejected", t: "Passive items.", why: "Consumables are one-use and active. The starting loadout covers the passive niche." },
        { s: "rejected", t: "Flooding as a combat state.", why: "Too complex for what it adds.", tag: "Deferred" },
        { s: "rejected", t: "Ship classes beyond the launch three.", why: "Wait until the default longship is stable. They may not change the five-area layout.", tag: "Deferred" },
        { s: "rejected", t: "Drawback variants per voyage.", why: "Each saga's drawback is fixed for now.", tag: "Deferred" },
        { s: "rejected", t: "A custom-captain creator.", why: "Revisit only after the five shipped captains prove distinct.", tag: "Late, if at all" },
        { s: "risk", t: "Several exclusions hold each other up: tiers with stat growth, hostility with reputation, upkeep with provisions. Reviving one reopens its partner's problem." }
      ]
    }
  ]
};
