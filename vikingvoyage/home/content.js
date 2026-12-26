/* Made by home/build.mjs. Do not edit: change the design, or the script, and run it again. */
window.HOME = {
 "revised": "2026-12-26",
 "pitch": "Captain a longship. Steal a saga's prize. Carry it home. Then decide whether to set out again with everything you now carry.",
 "captains": [
  {
   "id": "thorgrim",
   "name": "Thorgrim Cold-Iron",
   "role": "The Whaler",
   "fields": [
    [
     "Best at",
     "Strength, 10"
    ],
    [
     "Worst at",
     "Charisma, 0"
    ],
    [
     "Wins by",
     "Sinking them"
    ],
    [
     "Ability: Cold Iron",
     "Harpoon the Hull. At Far, haul the enemy to Close. At Close, the blow lands harder instead. Strength roll: the line holds, and they cannot pull away next turn. Luck roll: the iron stays in, and your next hit on the Hull does double."
    ],
    [
     "Passive: Nothing Wasted",
     "A ship you sink gives up more timber."
    ],
    [
     "Available",
     "From the start"
    ]
   ]
  },
  {
   "id": "thora",
   "name": "Thora Wool-Wind",
   "role": "The Sailmaker",
   "fields": [
    [
     "Best at",
     "Dexterity, 10"
    ],
    [
     "Worst at",
     "Strength, 0"
    ],
    [
     "Wins by",
     "Stripping them, area by area"
    ],
    [
     "Ability: Needle's Eye",
     "Strike one chosen area precisely, from any range. Dexterity roll: the strike also damages a second area of your choice. Luck roll: what she hit cannot be repaired for the rest of the fight."
    ],
    [
     "Passive: Mend and Make Do",
     "Your own area repairs use fewer supplies, and you can mend a little between fights without a shipwright."
    ],
    [
     "Available",
     "From the start"
    ]
   ]
  },
  {
   "id": "eirikur",
   "name": "Eirikur Gull-Tongue",
   "role": "The Skald",
   "fields": [
    [
     "Best at",
     "Charisma, 10"
    ],
    [
     "Worst at",
     "Dexterity, 0"
    ],
    [
     "Wins by",
     "Breaking their crew, then demanding surrender"
    ],
    [
     "Ability: The Shaming Verse",
     "A mocking verse that damages the enemy's Crew area. Charisma roll: a ship that is damaged enough surrenders. If it cannot surrender yet, the verse does more Crew damage. Luck roll: they laugh so hard that they lose their next action."
    ],
    [
     "Passive: Sung Home",
     "Your injured specialists are rescued more often."
    ],
    [
     "Available",
     "Arrives after a number of finished expeditions"
    ]
   ]
  }
 ],
 "prizes": [
  {
   "name": "The Bell",
   "role": "The first saga",
   "fields": [
    [
     "Stolen from",
     "A monastery up a river, guarded by a watchtower."
    ],
    [
     "Always on",
     "The enemy's first action in a fight never happens."
    ],
    [
     "When you ring it",
     "The enemy's next action is cancelled."
    ],
    [
     "Drawback",
     "It is heavy, so enemies act more often. Your hand and energy stay the same."
    ],
    [
     "The approach",
     "Fight the watchtower. Then go straight for the bell, or loot the storehouse first and face a boss who is ready for you."
    ],
    [
     "The boss",
     "A Viking captain the monks pay to keep other Vikings out."
    ],
    [
     "If he yields",
     "He hands over the bell."
    ]
   ]
  },
  {
   "name": "The Banner",
   "role": "The second saga",
   "fields": [
    [
     "Stolen from",
     "A king's fleet."
    ],
    [
     "Always on",
     "A roll of 19 counts as a 20 too."
    ],
    [
     "When you raise it",
     "Your next card counts as a 20, so it happens twice."
    ],
    [
     "Drawback",
     "One of your specialists has to hold it. Any hit on the area where they stand injures them, even if the area still works."
    ],
    [
     "The approach",
     "Fight the guard ship. Then stop one of two ships from helping the king: the archers or the supply ship."
    ],
    [
     "The boss",
     "The king himself."
    ],
    [
     "If he yields",
     "He hands over the banner."
    ]
   ]
  }
 ],
 "stats": [
  [
   "Strength",
   "Heavy attacks and ramming."
  ],
  [
   "Dexterity",
   "Aim, and neat sailing."
  ],
  [
   "Constitution",
   "Holding the line, and better repairs."
  ],
  [
   "Charisma",
   "Nerve, threats, and talking a crew into giving up."
  ],
  [
   "Luck",
   "Makes a lucky result bigger. It never makes one more likely."
  ]
 ],
 "crew": [
  [
   "Scout",
   "Sees further on the map, and which part of your ship the next blow is meant for.",
   "watchtower"
  ],
  [
   "Shipwright",
   "Mends the ship between fights.",
   "lumber yard"
  ],
  [
   "Healer",
   "Helps to save the injured when a fight is over.",
   "healer's hut"
  ],
  [
   "Smith",
   "Makes your attacks hurt more.",
   "smithy"
  ],
  [
   "Shield-bearer",
   "Protects the ship.",
   "palisade"
  ],
  [
   "Seer",
   "Knows about curses, and about the prize.",
   "prize hall"
  ]
 ],
 "areas": [
  [
   "Hull",
   "The only one that sinks a ship. When it is gone, so is the ship."
  ],
  [
   "Sail",
   "Without it a ship is slower, cannot change its distance, and cannot get away."
  ],
  [
   "Weapons",
   "Without them, every attack is weaker."
  ],
  [
   "Crew",
   "Without it, repairs are slow and special actions stop. It is also when you can demand surrender."
  ],
  [
   "Cargo",
   "The timber for repairs, and the loot. Every hit here destroys some."
  ]
 ],
 "upgrades": [
  [
   "Area module",
   "Attaches to one area of the ship and changes what it can do. Each area has room for one."
  ],
  [
   "Artifact",
   "Changes one broad rule for the whole expedition. You can carry as many as you find."
  ],
  [
   "Specialist",
   "A named person who comes aboard, and brings cards of their own."
  ]
 ],
 "shipUps": [
  [
   "Double planking",
   "More Hull HP.",
   "Hull",
   "Take It on the Side",
   "The next hit lands on your Hull, wherever it was aimed."
  ],
  [
   "Shield rail",
   "The first hit in every fight is softened.",
   "Hull",
   "Lock Shields",
   "Blocks damage, more so at Close."
  ],
  [
   "Iron prow",
   "Moving to Close also damages their Hull.",
   "Hull",
   "Ramming Stroke",
   "Go to Close and hit the Hull hard."
  ],
  [
   "Spare rigging",
   "More Sail HP.",
   "Sail",
   "Cut the Tangle",
   "Repair the Sail and change range."
  ],
  [
   "Long steering oar",
   "Changing range softens the next hit on you.",
   "Sail",
   "Swing Wide",
   "Go to Far, with a light hit on the way."
  ],
  [
   "Racing sail",
   "One Speed step faster.",
   "Sail",
   "Catch the Wind",
   "Change range, and your next turn comes sooner."
  ],
  [
   "Long bows",
   "You hit harder at Far.",
   "Weapons",
   "High Volley",
   "Hits two areas, harder at Far."
  ],
  [
   "Fire baskets",
   "Your first hit on their Sail in a fight sets it on fire.",
   "Weapons",
   "Burning Arrows",
   "Hit the Cargo and set it on fire."
  ],
  [
   "Grappling irons",
   "Your first hit at Close in a fight hooks them.",
   "Weapons",
   "Haul Them In",
   "Go to Close and hook them."
  ],
  [
   "Deep hold",
   "Room for more cargo.",
   "Cargo",
   "Lighten the Ship",
   "Throw goods away, go to Far and act sooner."
  ],
  [
   "False floor",
   "Some loot and timber survives a disabled Cargo area.",
   "Cargo",
   "Barrels on Deck",
   "Blocks damage, but costs a little Cargo HP."
  ],
  [
   "A berth in the hold",
   "Room for one more specialist.",
   "Cargo",
   "Everybody Up",
   "You can play injured specialists' cards this turn."
  ],
  [
   "Hide roof",
   "More Crew HP.",
   "Crew",
   "Heads Down",
   "Protects the Crew area from the next hit."
  ],
  [
   "Straw beds",
   "Injured specialists are more likely to survive.",
   "Crew",
   "Drag Them Clear",
   "Repair an area, and more if somebody is injured there."
  ],
  [
   "War drum",
   "Your captain's ability costs less energy.",
   "Crew",
   "Beat the Drum",
   "Hit their Crew and leave them shaken."
  ]
 ],
 "artifacts": [
  [
   "A jarl's arm-ring",
   "Your first card in every fight costs no energy.",
   ""
  ],
  [
   "The loaded die",
   "The first bonus you miss in a fight, you get anyway.",
   ""
  ],
  [
   "A knotted cord",
   "Keep one unplayed card for your next turn.",
   ""
  ],
  [
   "A burnt oar",
   "The first area about to be disabled in a fight hangs on with a little HP.",
   ""
  ],
  [
   "A dead man's belt",
   "One-use items cost no energy.",
   ""
  ],
  [
   "A grave-robber's spade",
   "Wrecks always give one thing more.",
   ""
  ],
  [
   "A raven on a string",
   "You see one enemy move further ahead.",
   ""
  ],
  [
   "A chart with a hole in it",
   "Once per voyage, sail to a stop your route doesn't lead to.",
   ""
  ],
  [
   "The drowned man's hand",
   "Ships you sink give up both trade goods and timber.",
   "Your Luck is dulled."
  ],
  [
   "The sword that leaves wounds open",
   "Your Hull hits do more.",
   "Your own repairs mend less."
  ],
  [
   "A sail woven from hair",
   "You act more often, with no smaller hand.",
   "Storms cost you more."
  ],
  [
   "A thread from the loom",
   "The first time you should sink, you don't, and the thread is gone.",
   "Until then, every area has less HP."
  ]
 ],
 "stops": [
  [
   "Naval combat",
   "A fight at sea. You can see how dangerous it is, and who it is, before you go."
  ],
  [
   "Port or trader",
   "Mend the ship, buy an upgrade, hire people, trade, and take cards out of your deck."
  ],
  [
   "Storm or dangerous passage",
   "The sea itself. Your Hull and your cargo are at stake."
  ],
  [
   "Story event",
   "People, trouble and loot."
  ],
  [
   "Salvage or wreck",
   "Loot, usually with a catch. Rare."
  ],
  [
   "Rival",
   "Somebody you have met before, and who remembers it."
  ],
  [
   "Mythic encounter",
   "Something from the old stories. A few exist, and many voyages have none."
  ],
  [
   "Small coastal raid",
   "Optional, rich and dangerous. Comes later."
  ]
 ],
 "places": [
  [
   "Open sea",
   "open-sea"
  ],
  [
   "Skerries",
   "skerries"
  ],
  [
   "Fjord",
   "fjord"
  ],
  [
   "River mouth",
   "river-mouth"
  ],
  [
   "Harbour",
   "harbour"
  ],
  [
   "Long beach",
   "long-beach"
  ]
 ],
 "items": [
  [
   "Healing",
   "Mends the ship in the middle of a fight. The better one comes from the healer."
  ],
  [
   "Damage",
   "A burst of damage. The better one comes from the smithy."
  ],
  [
   "Shield for the ship",
   "Takes the next blows for you. The better one comes from the palisade."
  ],
  [
   "Sail coating",
   "You get more turns in the fight. The better one comes from the watchtower."
  ],
  [
   "Curse cure",
   "Lifts a curse. The better one comes from the prize hall."
  ],
  [
   "Clearing dead weight",
   "Throws the useless cards out of your deck. The better one comes from the mead hall."
  ]
 ],
 "trouble": [
  [
   "Drawback",
   "The price of carrying a prize. Each prize has its own, and nothing cures it."
  ],
  [
   "Curse",
   "Something uncanny that weakens you. Most fade with time, or can be lifted."
  ],
  [
   "Dead weight",
   "Useless cards that clog your hand until you get rid of them."
  ]
 ],
 "effects": [
  [
   "On fire",
   "An area loses a little HP each turn."
  ],
  [
   "Hooked",
   "The ship cannot change range. Thorgrim's favourite."
  ],
  [
   "Beyond repair",
   "An area cannot be repaired. Thora's favourite."
  ],
  [
   "Shaken",
   "The ship hits less hard. Eirikur's favourite."
  ]
 ],
 "elites": [
  [
   "Whaler",
   "Once the rope is in you, you cannot leave Close.",
   "Stopped at the Weapons.",
   [
    "Once the rope is in, nobody leaves.",
    "I have buried bigger. Out here it takes no digging."
   ]
  ],
  [
   "Merchant",
   "Pays another ship to join the fight.",
   "Stopped at the Cargo, which costs you the loot.",
   [
    "I don’t fight. I pay people.",
    "Everything has a price. Yours was lower than I expected."
   ]
  ],
  [
   "Zealot",
   "The first time the ship should sink, it does not.",
   "Stopped at the Cargo.",
   [
    "You will have to sink us twice.",
    "We were told you would come. We were told how it ends."
   ]
  ],
  [
   "King's man",
   "The shields never drop, but one gap moves around each turn.",
   "Stopped at the Weapons.",
   [
    "There is always one gap. Never in the same place twice.",
    "I have nothing against you. It is not that kind of work."
   ]
  ],
  [
   "Outlaw",
   "Answers with a quick hit every few cards you play.",
   "Stopped at the Sail.",
   [
    "The more you do, the more we hit you. So sit still.",
    "Three kings have outlawed us. We are hoping for a fourth."
   ]
  ]
 ],
 "people": [
  "Your exploits at sea bring them.",
  "Events bring them: somebody joins you, or you free captives another crew has taken.",
  "A specialist you let go at home settles and opens a building.",
  "Pilgrims come to see a prize you stored, and some stay.",
  "A stowaway turns up in the hold."
 ],
 "buildings": {
  "start": [
   [
    "Mead hall",
    "Every visit opens with a feast here. You decide how loudly to tell the tale."
   ],
   [
    "Jetty",
    "Fish for as long as you like. It never helps the voyage, and that is the point."
   ]
  ],
  "settled": [
   [
    "Lumber yard",
    "Timber, for mending the ship at sea and for building at home."
   ],
   [
    "Healer",
    "A healing draught to take with you."
   ],
   [
    "Smithy",
    "Fire pots, for a burst of damage."
   ],
   [
    "Palisade",
    "Cheap, and stops a few raiders."
   ],
   [
    "Watchtower",
    "Costs more timber, and stops more."
   ],
   [
    "Prize hall",
    "Holds the prizes you leave at home. Pilgrims come to see them, and elites come to take them."
   ]
  ],
  "ideas": [
   [
    "Rune-carver",
    "A charm that lifts a curse."
   ],
   [
    "Beehives",
    "Honey, for a small heal."
   ],
   [
    "Lighthouse",
    "Marks wanted things and taken people on the map."
   ],
   [
    "Goose pen",
    "Wakes everybody in time, so a small band turns back."
   ],
   [
    "Harbour chain",
    "You choose the distance a fight in your own fjord starts at."
   ],
   [
    "Fish racks",
    "Only a game so far: snowballs against thieving gulls."
   ]
  ]
 },
 "games": [
  {
   "id": "lumber",
   "name": "Lumber yard",
   "like": "Fruit Ninja",
   "how": "Press and slash through the logs. Two or more in one stroke count for much more. Do not hit the hen.",
   "wins": "Just more timber"
  },
  {
   "id": "smithy",
   "name": "Smithy",
   "like": "Simon",
   "how": "The smith hammers a beat. When it is your turn, tap the same beat back. A whole beat with no slips pays extra. A stray tap hits your thumb.",
   "wins": "Damage"
  },
  {
   "id": "healer",
   "name": "Healer’s hut",
   "like": "Operation",
   "how": "Press anywhere and drag to pull it out. Do not touch the sides. Three screams, and they walk out.",
   "wins": "Healing"
  },
  {
   "id": "palisade",
   "name": "Palisade",
   "like": "a crane machine",
   "how": "Tap to drop each log on the wall. What hangs over the edge falls off. Perfect drops make the wall wider.",
   "wins": "A shield for the ship"
  },
  {
   "id": "watch",
   "name": "Watchtower",
   "like": "hide and seek",
   "how": "Raiders are sneaking in, dressed as sheep, bushes, barrels and rocks. Shine your light around. Tap anything with boots, a helmet or a moustache.",
   "wins": "Sail coating"
  },
  {
   "id": "prize",
   "name": "Prize hall",
   "like": "Whac-A-Mole",
   "how": "Slap the grabbing hands and tongues. Wait until they are close for more points. Let gifts and the cat through. Three touches, and the hall closes.",
   "wins": "A curse cure"
  },
  {
   "id": "geese",
   "name": "Goose pen",
   "like": "a sheepdog trial",
   "how": "Geese waddle away from you. Get behind them and push them through the gate, together for more points. Gunnhild has red brows and no fear. She chases you, so lead her in.",
   "wins": ""
  },
  {
   "id": "bees",
   "name": "Beehives",
   "like": "Pac-Man",
   "how": "Visit flowers for honey, then take it to the pot. A big load is worth much more. Three stings and you are out. Grab the smoke to chase the bees.",
   "wins": ""
  },
  {
   "id": "gulls",
   "name": "Fish racks",
   "like": "Defender",
   "how": "Slide to move, hold to throw snowballs. Stop the gulls before they grab a fish. If one gets away with it, hit it and catch what falls. Every fish left at the end pays. Keep moving: they aim.",
   "wins": ""
  },
  {
   "id": "runes",
   "name": "Rune-carver",
   "like": "drawing from memory",
   "how": "Look at the rune, then carve it from memory in one line, without lifting. Start early for extra points. Carve it badly and the stone says something else.",
   "wins": ""
  },
  {
   "id": "jetty",
   "name": "The jetty",
   "like": "a quiet evening",
   "how": "Hold, then let go to cast near a shadow. Keep still while it nibbles. Press when you see “!”. Hold to reel, and let go when the line turns red.",
   "wins": ""
  }
 ],
 "enemies": [
  {
   "id": "raiders",
   "name": "Raiders",
   "start": "Close",
   "leaves": false,
   "line": "They were on their way home. Then they saw you.",
   "says": [
    "Keep your lives. We want the hold.",
    "We were nearly home. This won’t take long.",
    "Nothing personal. It has been a thin summer.",
    "You sit heavy in the water. Let us help."
   ],
   "fight": {
    "attack": [
     "That was the polite one.",
     "Put your back into it."
    ],
    "area": "We can get home without that.",
    "losing": "Tell them at home it was a storm.",
    "end": "Keep it. Keep all of it."
   },
   "loop": [
    [
     "hit",
     "Axes over the rail",
     "A solid hit."
    ],
    [
     "hit",
     "Axes again",
     "Another solid hit."
    ],
    [
     "move",
     "Shove closer",
     "Comes to Close if you got away, with a light hit."
    ]
   ],
   "target": "Cargo. They came for your things.",
   "habit": "Slow starts. There is no quiet turn to set things up.",
   "win": "Trade blows and win. They have only a Hull, so there is nothing else to aim for.",
   "who": "Fair for all three captains. This is the fight that teaches the game."
  },
  {
   "id": "archers",
   "name": "Archers",
   "start": "Far",
   "leaves": true,
   "line": "The first arrow misses. It was only finding the distance.",
   "says": [
    "Count their heads. One arrow each.",
    "No closer. We can talk from here.",
    "The wind is good. Begin.",
    "That one only measured the distance."
   ],
   "fight": {
    "attack": [
     "Same wind. Again.",
     "Breathe out. Then let go."
    ],
    "area": "Step over it and keep shooting.",
    "losing": "Count the arrows. Count them again.",
    "end": "Keep the arrows. You have most of them already."
   },
   "loop": [
    [
     "hit",
     "Volley",
     "Hits hard at Far, barely at Close."
    ],
    [
     "hit",
     "Volley",
     "The same again."
    ],
    [
     "move",
     "Back away",
     "Returns to Far, if the Sail still works."
    ]
   ],
   "target": "Crew.",
   "habit": "Having no way to get close.",
   "win": "Get to Close, then wreck the Sail so they can’t back off.",
   "who": "Easiest for Thorgrim. His harpoon brings them in."
  },
  {
   "id": "merchant",
   "name": "Merchant",
   "start": "Far",
   "leaves": true,
   "line": "Not here to fight. He has simply never let go of anything.",
   "says": [
    "Take one barrel and I’ll throw you the rest.",
    "Everything aboard is counted. Everything.",
    "I have buried two partners over less than this.",
    "Put the spears down, and we’ll call it a misunderstanding."
   ],
   "fight": {
    "attack": [
     "That one comes out of my share.",
     "That was a good barrel."
    ],
    "area": "I am writing that down.",
    "losing": "Let us talk about a price.",
    "end": "I have had worse days. Not many."
   },
   "loop": [
    [
     "hit",
     "Throw a barrel",
     "A weak hit."
    ],
    [
     "brace",
     "Hide behind the cargo",
     "Blocks some damage."
    ],
    [
     "hit",
     "Throw something heavier",
     "A middling hit."
    ]
   ],
   "target": "Weapons, so you stop.",
   "habit": "Careless hits. Every blow to its Cargo destroys loot you wanted.",
   "win": "Wreck the Sail before the Weapons, or it leaves with everything. Or talk it into giving up.",
   "who": "Best for Eirikur, who gets the cargo whole. Its Hull is thick, so Thorgrim needs longer."
  },
  {
   "id": "zealots",
   "name": "Zealots",
   "start": "Close",
   "leaves": false,
   "line": "They have been told how this ends, and they like it.",
   "says": [
    "Break us. We mend.",
    "We will not be leaving. Nor will you.",
    "The sea is only a door.",
    "We prayed for a ship. Here it is."
   ],
   "fight": {
    "attack": [
     "This is a kindness.",
     "Do not be afraid. It helps nobody."
    ],
    "area": "That can be mended. Can you?",
    "losing": "Nearly home. Sing.",
    "end": "We were told we would win. We will have to ask again."
   },
   "loop": [
    [
     "hit",
     "Strike",
     "A solid hit."
    ],
    [
     "hit",
     "Strike",
     "Another one."
    ],
    [
     "mend",
     "Pray and patch",
     "Repairs their worst area, while supplies last."
    ]
   ],
   "target": "Hull. They mean it.",
   "habit": "Stopping halfway. Whatever you break and leave, they mend.",
   "win": "Pick one way to finish them and stick to it. Burning their Cargo ends the repairs.",
   "who": "Hardest for Thora. Taking them apart never ends the fight."
  },
  {
   "id": "berserkers",
   "name": "Berserkers",
   "start": "Close",
   "leaves": false,
   "line": "The howling is not meant for you. It is to wake something up.",
   "says": [
    "Put your shields up now. We can wait.",
    "Hold me back. No. Don’t.",
    "I bit through the last one.",
    "We left our names ashore."
   ],
   "fight": {
    "attack": [
     "Now.",
     "You are still standing. Good."
    ],
    "area": "I can’t feel that.",
    "losing": "Don’t stop now.",
    "end": "It has gone quiet. Where are we?"
   },
   "loop": [
    [
     "quiet",
     "Howl",
     "Nothing happens. Yet."
    ],
    [
     "quiet",
     "Bite the shields",
     "Acts twice next turn."
    ],
    [
     "huge",
     "Everything at once",
     "Two huge hits."
    ]
   ],
   "target": "Hull.",
   "habit": "Wasting the two quiet turns.",
   "win": "Wreck their Weapons during the quiet turns. If you can’t, brace on the third.",
   "who": "Best for Thora, who can reach the Weapons in time. Eirikur’s insults barely touch them."
  },
  {
   "id": "fireship",
   "name": "Fire ship",
   "start": "Far",
   "leaves": false,
   "line": "Two men, forty barrels of tar, and a plan with one flaw.",
   "says": [
    "Don’t get up. We’ll come to you.",
    "Did you light it, or did I?",
    "They said two men would be enough. They did not say for what.",
    "Handsome sail. How dry is it?"
   ],
   "fight": {
    "attack": [
     "It’s supposed to do that.",
     "Blow on it."
    ],
    "area": "Was that ours?",
    "losing": "You said you could swim.",
    "end": "We give up. Have you any water?"
   },
   "loop": [
    [
     "move",
     "Drift in",
     "Comes to Close."
    ],
    [
     "junk",
     "Burn",
     "Smoke fills your deck with dead weight. Only at Close."
    ],
    [
     "junk",
     "Flare up",
     "A hit, and more dead weight."
    ]
   ],
   "target": "Sail. It burns well.",
   "habit": "Letting trouble come to you.",
   "win": "Sink it while it is still at Far. Or wreck its Sail, so it never arrives. The two men give up gladly.",
   "who": "Awkward for Thorgrim. His harpoon pulls the fire straight to him."
  },
  {
   "id": "kingsmen",
   "name": "King’s men",
   "start": "Close",
   "leaves": true,
   "line": "Well fed, well armed, and paid by the day.",
   "says": [
    "Shields first. Then spears. As we practised.",
    "By order of the king. I have it written down somewhere.",
    "Lay down your weapons. We count them afterwards.",
    "Make it last until sundown. We’re paid by the day."
   ],
   "fight": {
    "attack": [
     "One step. Strike. One step back.",
     "Like the drill. Only once."
    ],
    "area": "Somebody will have to pay for that.",
    "losing": "Does anybody know what he pays the widows?",
    "end": "That’s sundown. Near enough."
   },
   "loop": [
    [
     "brace",
     "Shields up",
     "Blocks a lot of damage."
    ],
    [
     "huge",
     "Spears",
     "A heavy hit, with the shields down."
    ]
   ],
   "target": "Weapons.",
   "habit": "Throwing everything at them on the wrong turn.",
   "win": "Repair and move while the shields are up. Strike when they drop.",
   "who": "Best for Eirikur. Nobody dies for a day’s pay, so their crew breaks early."
  },
  {
   "id": "whalers",
   "name": "Whalers",
   "start": "Far",
   "leaves": true,
   "line": "They have done this to bigger things than you.",
   "says": [
    "Let out the line. We’ll bring them to us.",
    "Smaller than the last one. Same knives.",
    "They fight hardest just before the end. Be patient.",
    "Save the skin if you can."
   ],
   "fight": {
    "attack": [
     "Steady. Same as the big ones.",
     "Mind your fingers. The rope takes those too."
    ],
    "area": "We have hunted with less.",
    "losing": "So this is what it feels like.",
    "end": "Cut the line. Let this one go."
   },
   "loop": [
    [
     "move",
     "Harpoon",
     "A hit that hauls you to Close, even with their Sail wrecked."
    ],
    [
     "huge",
     "Long knives",
     "A heavy hit, only at Close."
    ],
    [
     "huge",
     "Long knives",
     "And again."
    ]
   ],
   "target": "Hull.",
   "habit": "Decks that only work at Far.",
   "win": "Wreck their Weapons before the rope bites. Or bring cards that hurt at Close.",
   "who": "Easiest for Thorgrim, who wanted to be there anyway."
  },
  {
   "id": "wreckers",
   "name": "Wreckers",
   "start": "Close",
   "leaves": true,
   "line": "They don’t want you sunk. They want you in pieces they can carry.",
   "says": [
    "That’s cracked already. Start there.",
    "Careful with her. We want the planks.",
    "The rocks usually do this part for us.",
    "We don’t sink ships. We take them apart."
   ],
   "fight": {
    "attack": [
     "Get the iron under it. Lean.",
     "Leave the nails. We can use the nails."
    ],
    "area": "Don’t throw that away. It’s still wood.",
    "losing": "Look at her. She’d fetch nothing now.",
    "end": "Too much work. Find us a dead one."
   },
   "loop": [
    [
     "hit",
     "Crowbars",
     "Small hits on two areas, never the Hull."
    ],
    [
     "hit",
     "Crowbars",
     "Two more areas."
    ],
    [
     "huge",
     "Pry it loose",
     "One hard hit on one area."
    ]
   ],
   "target": "Whatever is already damaged.",
   "habit": "Putting off repairs. One weak area, and the specialist there gets hurt.",
   "win": "Mend early, and finish them before the next fight has to start in pieces.",
   "who": "Easiest for Thora, whose repairs use fewer supplies."
  },
  {
   "id": "outlaws",
   "name": "Outlaws",
   "start": "Far",
   "leaves": true,
   "line": "Nine cousins and one fast boat. There were more cousins once.",
   "says": [
    "Row past, grab something, row back. Ready?",
    "No law out here. That goes for you too.",
    "There used to be more of us. Mind yourselves.",
    "Look behind you. Now the other side."
   ],
   "fight": {
    "attack": [
     "In and out. Don’t stop to look.",
     "One from me. One from my cousin."
    ],
    "area": "Which of you was watching that?",
    "losing": "If we drown, I’m telling Mother it was you.",
    "end": "We were just leaving. We’re always just leaving."
   },
   "loop": [
    [
     "move",
     "Dart in",
     "A light hit, now at Close."
    ],
    [
     "move",
     "Dart out",
     "A light hit, back at Far."
    ],
    [
     "hit",
     "Arrows in passing",
     "A light hit. They act more often than you do."
    ]
   ],
   "target": "Cargo.",
   "habit": "Slow ships. They act again before you have answered.",
   "win": "Wreck the Sail. They slow down and stop jumping about.",
   "who": "Easiest for Thora, who hits any area at any range."
  }
 ],
 "cards": [
  {
   "id": "hew",
   "name": "Hew the Strakes",
   "sub": "Axe work",
   "who": "thorgrim",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "no",
   "sure": "Deal 2 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "A plank is only a promise.",
   "art": "art/hew.svg"
  },
  {
   "id": "ram",
   "name": "Ramming Stroke",
   "sub": "Oar work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Close in. Deal 3 to Hull.",
   "bonus": "+1 damage.",
   "greater": "Their next turn comes later.",
   "line": "Every back on every bench.",
   "art": "art/ram.svg"
  },
  {
   "id": "rake",
   "name": "Rake the Oar-Bank",
   "sub": "Oar work",
   "who": "thorgrim",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Close in. Deal 3 to Sail.",
   "bonus": "Hook them: they cannot change range until your next turn.",
   "greater": "Also deal 1 to a second area.",
   "line": "Oars are cheaper than men. Take the oars.",
   "art": "art/rake.jpg"
  },
  {
   "id": "stones",
   "name": "Stones from the Hold",
   "sub": "Brute work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "best",
   "far": "yes",
   "sure": "Deal 1 to an area you choose. At Close, 2.",
   "bonus": "+1 damage.",
   "greater": "Also deal 1 to a second area.",
   "line": "Ballast, until it is needed.",
   "art": "art/stones.svg"
  },
  {
   "id": "arrows",
   "name": "Loose Arrows",
   "sub": "Bow work",
   "who": "thora",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "best",
   "sure": "Deal 1 to Crew. At Far, 2.",
   "bonus": "+1 damage.",
   "greater": "Also deal 1 to Weapons.",
   "line": "Count the swell, not the men.",
   "art": "art/arrows.svg"
  },
  {
   "id": "rigging",
   "name": "Cut the Rigging",
   "sub": "Blade work",
   "who": "thora",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "best",
   "far": "yes",
   "sure": "Deal 2 to Sail. At Close, 3.",
   "bonus": "+1 damage.",
   "greater": "Their next turn comes later.",
   "line": "One rope holds up all the others.",
   "art": "art/rigging.svg"
  },
  {
   "id": "spearmen",
   "name": "Pin the Spearmen",
   "sub": "Bow work",
   "who": "thora",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 2 to Weapons.",
   "bonus": "+1 damage.",
   "greater": "Their next attack does 1 less.",
   "line": "A raised arm is a target.",
   "art": "art/spearmen.svg"
  },
  {
   "id": "marked",
   "name": "The Chosen Mark",
   "sub": "Bow work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "DEX",
   "close": "best",
   "far": "yes",
   "sure": "Deal 2 to an area you choose. At Close, 3.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "Close enough to choose.",
   "art": "art/marked.svg"
  },
  {
   "id": "fallaway",
   "name": "Fire and Fall Away",
   "sub": "Sail work",
   "who": "thora",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Pull away. Deal 1 to Crew.",
   "bonus": "+1 damage.",
   "greater": "Block 1.",
   "line": "Let them row after an empty sea.",
   "art": "art/fallaway.svg"
  },
  {
   "id": "burn",
   "name": "Burn the Hold",
   "sub": "Fire work",
   "who": "thora",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "best",
   "far": "yes",
   "sure": "Deal 1 to Cargo and set it on fire. At Close, 2.",
   "bonus": "+1 damage.",
   "greater": "Also deal 1 to Hull.",
   "line": "What they cannot mend with, they cannot mend.",
   "art": "art/burn.svg"
  },
  {
   "id": "shieldwall",
   "name": "Shieldwall",
   "sub": "Holding the line",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Block 3 damage until your next turn.",
   "bonus": "Block 1 more.",
   "greater": "Block 1 more.",
   "line": "Rim over rim. Nobody steps back.",
   "art": "art/shieldwall.svg"
  },
  {
   "id": "brace",
   "name": "Brace the Benches",
   "sub": "Holding the line",
   "who": "",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 0,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Block 1 damage until your next turn.",
   "bonus": "Block 1 more.",
   "greater": "Draw a card.",
   "line": "Feet against the ribs of the ship.",
   "art": "art/brace.svg"
  },
  {
   "id": "lash",
   "name": "Lash the Hulls",
   "sub": "Seamanship",
   "who": "thorgrim",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "no",
   "sure": "Hook them: they cannot change range until your next turn. Block 2.",
   "bonus": "Block 1 more.",
   "greater": "Deal 1 to an area you choose.",
   "line": "Now it is one deck, and one of us leaves it.",
   "art": "art/lash.jpg"
  },
  {
   "id": "caulk",
   "name": "Caulk the Breach",
   "sub": "Repair",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 3 Hull. Uses timber.",
   "bonus": "Repair 1 more.",
   "greater": "The timber is not used.",
   "line": "Tar, moss and bad language.",
   "art": "art/caulk.svg"
  },
  {
   "id": "mend",
   "name": "Mend and Splice",
   "sub": "Repair",
   "who": "",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 2 to one of your areas. Uses timber.",
   "bonus": "Repair 1 more.",
   "greater": "Block 1.",
   "line": "Good enough to sail on. That is all it has to be.",
   "art": "art/mend.svg"
  },
  {
   "id": "warcry",
   "name": "War Cry",
   "sub": "Nerve",
   "who": "eirikur",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "best",
   "far": "yes",
   "sure": "Deal 1 to Crew. At Close, 2.",
   "bonus": "+1 damage.",
   "greater": "Their next attack does 1 less.",
   "line": "They hear it before they see the shields.",
   "art": "art/warcry.svg"
  },
  {
   "id": "terms",
   "name": "Offer Terms",
   "sub": "Parley",
   "who": "eirikur",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to Crew.",
   "bonus": "A ship that is damaged enough surrenders. If it cannot yet, +1 to Crew.",
   "greater": "Their next turn comes later.",
   "line": "Every man aboard has a price. Most would settle for breath.",
   "art": "art/terms.svg"
  },
  {
   "id": "rouse",
   "name": "Rouse the Rowers",
   "sub": "Rallying",
   "who": "eirikur",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Draw 2 cards.",
   "bonus": "Gain 1 energy.",
   "greater": "Block 1.",
   "line": "A tired crew still has one more pull in it.",
   "art": "art/rouse.svg"
  },
  {
   "id": "comeabout",
   "name": "Come About",
   "sub": "Sail work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Change range, to Close or to Far. Deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Block 1.",
   "line": "The sea does not care which way you face. They do.",
   "art": ""
  },
  {
   "id": "longspears",
   "name": "Long Spears",
   "sub": "Spear work",
   "who": "thorgrim",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Their next attack does 1 less.",
   "line": "Reach is a kind of courage.",
   "art": ""
  },
  {
   "id": "spareiron",
   "name": "Spare Iron",
   "sub": "Harpoon work",
   "who": "thorgrim",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "no",
   "far": "yes",
   "sure": "Deal 1 to an area you choose. Hook them: they cannot change range until your next turn.",
   "bonus": "+1 damage.",
   "greater": "Also deal 1 to a second area.",
   "line": "He has never owned only one.",
   "art": ""
  },
  {
   "id": "breakkeel",
   "name": "Break the Keel",
   "sub": "Axe work",
   "who": "thorgrim",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "no",
   "sure": "Deal 4 to Hull.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "Everything else on a ship is an opinion.",
   "art": ""
  },
  {
   "id": "openseam",
   "name": "Open a Seam",
   "sub": "Blade work",
   "who": "thora",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 2 to Hull, and 1 more for each of their disabled areas.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "She knows how a ship is put together. That is the trouble.",
   "art": ""
  },
  {
   "id": "namedead",
   "name": "Name Their Dead",
   "sub": "Nerve",
   "who": "eirikur",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to Crew and leave them shaken until your next turn.",
   "bonus": "+1 damage.",
   "greater": "Shaken for one turn more.",
   "line": "He asked for the names beforehand.",
   "art": ""
  },
  {
   "id": "singshields",
   "name": "Sing the Shields Up",
   "sub": "Rallying",
   "who": "eirikur",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Block 2 damage until your next turn. If they are shaken, 3.",
   "bonus": "Block 1 more.",
   "greater": "Draw a card.",
   "line": "Nobody drops a shield in the middle of a verse.",
   "art": ""
  },
  {
   "id": "everything",
   "name": "Everything We Can Throw",
   "sub": "Brute work",
   "who": "eirikur",
   "found": false,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 3 to Hull.",
   "bonus": "+1 damage.",
   "greater": "Also deal 1 to Crew.",
   "line": "The kettle was his own.",
   "art": ""
  },
  {
   "id": "longaxes",
   "name": "Long Axes",
   "sub": "Axe work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "no",
   "sure": "Deal 2 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Also deal 1 to a second area.",
   "line": "A shield is only wood.",
   "art": ""
  },
  {
   "id": "splinter",
   "name": "Splinter the Mast",
   "sub": "Axe work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "best",
   "far": "yes",
   "sure": "Deal 3 to Sail. At Close, 4.",
   "bonus": "+1 damage.",
   "greater": "Also deal 1 to a second area.",
   "line": "It comes down slowly. That gives them time to look up.",
   "art": ""
  },
  {
   "id": "anchordeck",
   "name": "Anchor Through the Deck",
   "sub": "Brute work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "no",
   "sure": "Deal 2 to each of two areas you choose.",
   "bonus": "+1 damage to one of them.",
   "greater": "+1 damage to the other.",
   "line": "We will want that back.",
   "art": ""
  },
  {
   "id": "hackrail",
   "name": "Hack the Rail",
   "sub": "Axe work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to an area you choose. Your next attack this turn does 1 more.",
   "bonus": "+1 damage.",
   "greater": "That attack does 1 more again.",
   "line": "First the wood, then whoever is behind it.",
   "art": ""
  },
  {
   "id": "boulder",
   "name": "Boulder and Sling",
   "sub": "Brute work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "best",
   "sure": "Deal 2 to an area you choose. At Far, 3.",
   "bonus": "+1 damage.",
   "greater": "Also deal 1 to a second area.",
   "line": "You hear it before it lands. Not long before.",
   "art": ""
  },
  {
   "id": "shoulder",
   "name": "Shoulder Them Off",
   "sub": "Oar work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Pull away. Deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Block 1.",
   "line": "Oars against their planks, and everybody push.",
   "art": ""
  },
  {
   "id": "finish",
   "name": "Finish It",
   "sub": "Axe work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "best",
   "far": "yes",
   "sure": "Deal 2 to an area you choose. If it is their Hull and it is nearly gone, 4.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "It is the kindest thing left to do.",
   "art": ""
  },
  {
   "id": "sameplank",
   "name": "The Same Plank Twice",
   "sub": "Axe work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to an area you choose. If you already hit it this turn, 2.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "It held the first time.",
   "art": ""
  },
  {
   "id": "tartorch",
   "name": "Tar and Torch",
   "sub": "Fire work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "best",
   "far": "yes",
   "sure": "Deal 1 to Sail and set it on fire. At Close, 2.",
   "bonus": "+1 damage.",
   "greater": "The fire burns one turn more.",
   "line": "Wool, fat and tar. A sail wants to burn.",
   "art": ""
  },
  {
   "id": "steeroar",
   "name": "Cut the Steering Oar",
   "sub": "Blade work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 2 to Sail and their next turn comes later.",
   "bonus": "+1 damage.",
   "greater": "Later still.",
   "line": "Now they are all rowing for the first time.",
   "art": ""
  },
  {
   "id": "pickman",
   "name": "Pick Your Man",
   "sub": "Bow work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "best",
   "sure": "Deal 1 to Crew. At Far, 3.",
   "bonus": "+1 damage.",
   "greater": "Leave them shaken until your next turn.",
   "line": "The one giving orders.",
   "art": ""
  },
  {
   "id": "fouljoints",
   "name": "Foul the Joints",
   "sub": "Blade work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 3 to Weapons and they cannot be repaired for 2 turns.",
   "bonus": "+1 damage.",
   "greater": "For one turn more.",
   "line": "Sand, mostly.",
   "art": ""
  },
  {
   "id": "slipaway",
   "name": "Slip Away",
   "sub": "Sail work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Pull away. Block 2 damage until your next turn.",
   "bonus": "Block 1 more.",
   "greater": "Draw a card.",
   "line": "Not running. Leaving.",
   "art": ""
  },
  {
   "id": "underguard",
   "name": "In Under Their Guard",
   "sub": "Sail work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Close in. Deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Their next attack does 1 less.",
   "line": "Too close to aim at.",
   "art": ""
  },
  {
   "id": "waterline",
   "name": "Below the Waterline",
   "sub": "Bow work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "best",
   "sure": "Deal 1 to Hull. At Far, 3.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "A small hole, in the right place.",
   "art": ""
  },
  {
   "id": "quivers",
   "name": "Empty the Quivers",
   "sub": "Bow work",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "DEX",
   "close": "no",
   "far": "yes",
   "sure": "Deal 1 to each of three areas you choose.",
   "bonus": "+1 damage to each.",
   "greater": "+1 more to each.",
   "line": "Somebody will have to go and ask for them back.",
   "art": ""
  },
  {
   "id": "quickhands",
   "name": "Quick Hands",
   "sub": "Seamanship",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 0,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Draw 2 cards, then put one back on top of your deck.",
   "bonus": "Draw 1 more.",
   "greater": "Block 1.",
   "line": "Whatever is nearest.",
   "art": ""
  },
  {
   "id": "digoars",
   "name": "Dig In the Oars",
   "sub": "Holding the line",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "The range cannot change until your next turn. Block 2.",
   "bonus": "Block 1 more.",
   "greater": "Draw a card.",
   "line": "Here. We are staying here.",
   "art": ""
  },
  {
   "id": "boathooks",
   "name": "Boathooks",
   "sub": "Seamanship",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "no",
   "sure": "Hook them: they cannot change range until your next turn. Deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Hooked for one turn more.",
   "line": "Everybody holds one. Nobody lets go.",
   "art": ""
  },
  {
   "id": "allhands",
   "name": "All Hands Mending",
   "sub": "Repair",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 2 to two of your areas. Uses timber.",
   "bonus": "Repair 1 more to each.",
   "greater": "Block 1.",
   "line": "If you can stand, you can hold a nail.",
   "art": ""
  },
  {
   "id": "wethides",
   "name": "Wet Hides",
   "sub": "Holding the line",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Block 2 damage until your next turn. Every fire aboard goes out.",
   "bonus": "Block 1 more.",
   "greater": "Draw a card.",
   "line": "They smell worse than the fire.",
   "art": ""
  },
  {
   "id": "giveback",
   "name": "Give It Back",
   "sub": "Holding the line",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Block 1 damage until your next turn. When they next hit you, deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Block 1 more.",
   "line": "Fair is fair.",
   "art": ""
  },
  {
   "id": "pullmend",
   "name": "Pull Back and Mend",
   "sub": "Repair",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Pull away. Repair 2 to one of your areas. Uses timber.",
   "bonus": "Repair 1 more.",
   "greater": "Block 1.",
   "line": "Far enough to hear the hammer.",
   "art": ""
  },
  {
   "id": "shieldsfwd",
   "name": "Shields Forward",
   "sub": "Holding the line",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Close in. Block 2 damage until your next turn.",
   "bonus": "Block 1 more.",
   "greater": "Deal 1 to an area you choose.",
   "line": "Row as if they were not shooting.",
   "art": ""
  },
  {
   "id": "outlast",
   "name": "Outlast Them",
   "sub": "Holding the line",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Block 2 damage until your next turn, and 2 again the turn after.",
   "bonus": "Block 1 more both times.",
   "greater": "Draw a card.",
   "line": "We have been colder than this. We have been wetter than this.",
   "art": ""
  },
  {
   "id": "wreckage",
   "name": "Show Them the Wreckage",
   "sub": "Nerve",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to Crew, and 1 more for each of their disabled areas.",
   "bonus": "+1 damage.",
   "greater": "Leave them shaken until your next turn.",
   "line": "Point at it. Say nothing.",
   "art": ""
  },
  {
   "id": "oarsdown",
   "name": "Throw Down Your Oars",
   "sub": "Parley",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 2 to Crew.",
   "bonus": "A ship that is damaged enough surrenders. If it cannot yet, +1 to Crew.",
   "greater": "Their next turn comes later.",
   "line": "They have children too. Mention it.",
   "art": ""
  },
  {
   "id": "saynothing",
   "name": "Say Nothing",
   "sub": "Nerve",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 0,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Leave them shaken until your next turn.",
   "bonus": "Deal 1 to Crew.",
   "greater": "Shaken for one turn more.",
   "line": "Sixty men, looking at them.",
   "art": ""
  },
  {
   "id": "singstroke",
   "name": "Sing the Stroke",
   "sub": "Rallying",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Draw 1 card. Your next roll this turn is 5 higher.",
   "bonus": "Draw 1 more.",
   "greater": "Gain 1 energy.",
   "line": "The song is about a cow. It has the right beat.",
   "art": ""
  },
  {
   "id": "buyone",
   "name": "Buy One of Them",
   "sub": "Parley",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Pay a little silver and deal 3 to Crew.",
   "bonus": "+1 damage.",
   "greater": "You keep the silver.",
   "line": "There is always one. He is standing at the back.",
   "art": ""
  },
  {
   "id": "darethem",
   "name": "Dare Them Closer",
   "sub": "Nerve",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Close in. Deal 1 to Crew and leave them shaken until your next turn.",
   "bonus": "+1 damage.",
   "greater": "Block 1.",
   "line": "It worked on his brother.",
   "art": ""
  },
  {
   "id": "helmsman",
   "name": "A Word to the Helmsman",
   "sub": "Nerve",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "best",
   "sure": "Deal 1 to Crew. At Far, 2. Their next turn comes later.",
   "bonus": "+1 damage.",
   "greater": "Later still.",
   "line": "“You are the only one who can see what is behind you.”",
   "art": ""
  },
  {
   "id": "holdnerve",
   "name": "Hold Your Nerve",
   "sub": "Rallying",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Block 1 damage until your next turn. Draw 1 card.",
   "bonus": "Block 1 more.",
   "greater": "Draw 1 more.",
   "line": "Being afraid is allowed. Stopping is not.",
   "art": ""
  },
  {
   "id": "leavecargo",
   "name": "Leave the Cargo",
   "sub": "Parley",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to Crew. If they leave this fight, their loot stays behind.",
   "bonus": "+1 damage.",
   "greater": "Leave them shaken until your next turn.",
   "line": "You may go. That may not.",
   "art": ""
  },
  {
   "id": "giveword",
   "name": "Give the Word",
   "sub": "Rallying",
   "who": "",
   "found": true,
   "up": "",
   "crew": "",
   "cost": 2,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Your attacks do 1 more for the rest of this turn. Draw 1 card.",
   "bonus": "Draw 1 more.",
   "greater": "Gain 1 energy.",
   "line": "They had been waiting for it all morning.",
   "art": ""
  },
  {
   "id": "warning",
   "name": "Shout the Warning",
   "sub": "Lookout",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Scout",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Choose one of your areas. The next hit on it does 4 less.",
   "bonus": "1 less again.",
   "greater": "Draw a card.",
   "line": "One word is enough, if it is the right one.",
   "art": ""
  },
  {
   "id": "pointout",
   "name": "Point It Out",
   "sub": "Lookout",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Scout",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Draw a card.",
   "line": "There. No. There.",
   "art": ""
  },
  {
   "id": "readoars",
   "name": "Read Their Oars",
   "sub": "Lookout",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Scout",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "See their next two actions. Draw 1 card.",
   "bonus": "Draw 1 more.",
   "greater": "Block 1.",
   "line": "Tired men pull differently. So do men with a plan.",
   "art": ""
  },
  {
   "id": "thin",
   "name": "Where They Are Thin",
   "sub": "Lookout",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Scout",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Your next attack does 1 more. If that area is already damaged, 2 more.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "Somebody mended that in a hurry.",
   "art": ""
  },
  {
   "id": "rocks",
   "name": "Thread the Rocks",
   "sub": "Lookout",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Scout",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Change range, to Close or to Far. Draw 1 card.",
   "bonus": "Block 1.",
   "greater": "Draw 1 more.",
   "line": "It is wide enough. It was wide enough last time.",
   "art": ""
  },
  {
   "id": "makehold",
   "name": "Make It Hold",
   "sub": "Repair",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shipwright",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 2 to one of your areas. Uses no timber.",
   "bonus": "Repair 1 more.",
   "greater": "Block 1.",
   "line": "Rope, wedges and somebody leaning on it.",
   "art": ""
  },
  {
   "id": "grabhammer",
   "name": "Everyone Grab a Hammer",
   "sub": "Repair",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shipwright",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 2 to one of your areas. Uses timber. Draw 1 card.",
   "bonus": "Repair 1 more.",
   "greater": "Draw 1 more.",
   "line": "There are nine hammers and forty people. Work it out.",
   "art": ""
  },
  {
   "id": "breakproper",
   "name": "Break It Properly",
   "sub": "Repair",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shipwright",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 2 to an area you choose. Areas you have disabled cannot be repaired for 2 turns.",
   "bonus": "+1 damage.",
   "greater": "For one turn more.",
   "line": "It takes a shipwright to ruin a ship.",
   "art": ""
  },
  {
   "id": "better",
   "name": "Better Than It Was",
   "sub": "Repair",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shipwright",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 2 to one of your areas. Uses timber. The next hit on it does 2 less.",
   "bonus": "Repair 1 more.",
   "greater": "1 less again.",
   "line": "It never looked right before, either.",
   "art": ""
  },
  {
   "id": "whole",
   "name": "Whole Again",
   "sub": "Repair",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shipwright",
   "cost": 2,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 1 to every one of your areas. Uses timber.",
   "bonus": "Repair 1 more to each.",
   "greater": "Block 1.",
   "line": "By evening she looked like a ship again.",
   "art": ""
  },
  {
   "id": "breathing",
   "name": "Keep Them Breathing",
   "sub": "Healing",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Healer",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Nobody aboard can be injured until your next turn. Draw 1 card.",
   "bonus": "Block 1.",
   "greater": "Draw 1 more.",
   "line": "The rest can wait.",
   "art": ""
  },
  {
   "id": "bindwounds",
   "name": "Bind the Wounds",
   "sub": "Healing",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Healer",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 2 to your own Crew. Uses no timber. Draw 1 card.",
   "bonus": "Repair 1 more.",
   "greater": "Block 1.",
   "line": "Clean cloth first. Then the shouting.",
   "art": ""
  },
  {
   "id": "otherjar",
   "name": "The Other Jar",
   "sub": "Healing",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Healer",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to an area you choose. If they are shaken, 2.",
   "bonus": "+1 damage.",
   "greater": "Leave them shaken until your next turn.",
   "line": "The two jars look very much alike.",
   "art": ""
  },
  {
   "id": "shakeoff",
   "name": "Shake It Off",
   "sub": "Healing",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Healer",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "End one lasting effect on your ship. Block 2 damage until your next turn.",
   "bonus": "Block 1 more.",
   "greater": "End one more.",
   "line": "You are not dying. I would have said.",
   "art": ""
  },
  {
   "id": "nottoday",
   "name": "Not Today",
   "sub": "Healing",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Healer",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Block 2 damage until your next turn. Anybody injured is much more likely to be saved after this fight.",
   "bonus": "Block 1 more.",
   "greater": "Draw a card.",
   "line": "Said very firmly, and not to the patient.",
   "art": ""
  },
  {
   "id": "freshedges",
   "name": "Fresh Edges",
   "sub": "Forge work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Smith",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Your next two attacks do 1 more each.",
   "bonus": "+1 more to each.",
   "greater": "Draw a card.",
   "line": "All night at the whetstone. Nobody slept.",
   "art": ""
  },
  {
   "id": "meltdown",
   "name": "Melt It Down",
   "sub": "Forge work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Smith",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Destroy a dead weight card in your hand and your next attack does 2 more.",
   "bonus": "+1 damage.",
   "greater": "Draw a card.",
   "line": "Everything is iron, or was going to be.",
   "art": ""
  },
  {
   "id": "showblade",
   "name": "Show Them the Blade",
   "sub": "Forge work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Smith",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Leave them shaken until your next turn. Your next attack does 1 more.",
   "bonus": "Deal 1 to Crew.",
   "greater": "Shaken for one turn more.",
   "line": "Turn it a little. Let it catch the light.",
   "art": ""
  },
  {
   "id": "nails",
   "name": "A Bag of Nails",
   "sub": "Forge work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Smith",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "best",
   "sure": "Deal 1 to each of two areas you choose. At Far, 2 to one of them.",
   "bonus": "+1 damage to each.",
   "greater": "+1 more to each.",
   "line": "Bent ones. The good ones we keep.",
   "art": ""
  },
  {
   "id": "goodswing",
   "name": "One Good Swing",
   "sub": "Forge work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Smith",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "no",
   "sure": "Deal 3 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "Stand back. Further.",
   "art": ""
  },
  {
   "id": "behindme",
   "name": "Stand Behind Me",
   "sub": "Shield work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shield-bearer",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "The next hit on you does 3 less, wherever it lands.",
   "bonus": "1 less again.",
   "greater": "Draw a card.",
   "line": "Nobody has ever needed to be told twice.",
   "art": ""
  },
  {
   "id": "shove",
   "name": "Shield and Shove",
   "sub": "Shield work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shield-bearer",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "no",
   "sure": "Block 1 damage until your next turn. Deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Block 1 more.",
   "line": "A shield has two sides. This is the other one.",
   "art": ""
  },
  {
   "id": "wallmove",
   "name": "Wall on the Move",
   "sub": "Shield work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shield-bearer",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Change range, to Close or to Far. Block 2 damage until your next turn.",
   "bonus": "Block 1 more.",
   "greater": "Draw a card.",
   "line": "Small steps. Together.",
   "art": ""
  },
  {
   "id": "overhere",
   "name": "Over Here",
   "sub": "Shield work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shield-bearer",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Choose one of your areas. Their next hit lands there and does 2 less.",
   "bonus": "1 less again.",
   "greater": "Draw a card.",
   "line": "Waving helps.",
   "art": ""
  },
  {
   "id": "standing",
   "name": "Still Standing",
   "sub": "Shield work",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Shield-bearer",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to an area you choose, and 1 more for each hit you blocked since your last turn.",
   "bonus": "+1 damage.",
   "greater": "Block 1.",
   "line": "They had counted on that one.",
   "art": ""
  },
  {
   "id": "bones",
   "name": "Cast the Bones",
   "sub": "Omens",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Seer",
   "cost": 0,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Look at the top 3 cards of your deck. Draw the one you want.",
   "bonus": "Draw a second one.",
   "greater": "Block 1.",
   "line": "They say what they always say. Row.",
   "art": ""
  },
  {
   "id": "quietcurse",
   "name": "Quiet the Curse",
   "sub": "Omens",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Seer",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Your curses do nothing until this fight ends. Draw 1 card.",
   "bonus": "Draw 1 more.",
   "greater": "Gain 1 energy.",
   "line": "It is not gone. It is listening.",
   "art": ""
  },
  {
   "id": "omen",
   "name": "Bad Omen",
   "sub": "Omens",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Seer",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Leave them shaken until your next turn. Their next turn comes later.",
   "bonus": "Deal 1 to Crew.",
   "greater": "Later still.",
   "line": "One raven. Then no ravens.",
   "art": ""
  },
  {
   "id": "dreamt",
   "name": "Dreamt It Already",
   "sub": "Omens",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Seer",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Take a card you choose back from your discard pile.",
   "bonus": "Draw 1 card.",
   "greater": "Take a second one.",
   "line": "It went better in the dream.",
   "art": ""
  },
  {
   "id": "owed",
   "name": "Owed in Blood",
   "sub": "Omens",
   "who": "",
   "found": false,
   "up": "",
   "crew": "Seer",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 2 to an area you choose, and 1 more for each curse and prize you carry.",
   "bonus": "+1 damage.",
   "greater": "+1 more.",
   "line": "What you carry wants something for the carriage.",
   "art": ""
  },
  {
   "id": "takeside",
   "name": "Take It on the Side",
   "sub": "Double planking",
   "who": "",
   "found": false,
   "up": "Double planking",
   "crew": "",
   "cost": 0,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "The next hit on you lands on your Hull, wherever it was aimed.",
   "bonus": "It does 1 less.",
   "greater": "Draw a card.",
   "line": "She has a broad side. Use it.",
   "art": ""
  },
  {
   "id": "lockshields",
   "name": "Lock Shields",
   "sub": "Shield rail",
   "who": "",
   "found": false,
   "up": "Shield rail",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "best",
   "far": "yes",
   "sure": "Block 2 damage until your next turn. At Close, 3.",
   "bonus": "Block 1 more.",
   "greater": "Deal 1 to an area you choose.",
   "line": "Rim over rim, and nobody breathes out.",
   "art": ""
  },
  {
   "id": "cuttangle",
   "name": "Cut the Tangle",
   "sub": "Spare rigging",
   "who": "",
   "found": false,
   "up": "Spare rigging",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 2 to your Sail. Uses timber. Then change range, to Close or to Far.",
   "bonus": "Repair 1 more.",
   "greater": "The timber is not used.",
   "line": "Half of it was knots. The other half was worse.",
   "art": ""
  },
  {
   "id": "swingwide",
   "name": "Swing Wide",
   "sub": "Long steering oar",
   "who": "",
   "found": false,
   "up": "Long steering oar",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Pull away. Deal 1 to an area you choose.",
   "bonus": "+1 damage.",
   "greater": "Block 1.",
   "line": "Lean on the oar. Lean harder.",
   "art": ""
  },
  {
   "id": "catchwind",
   "name": "Catch the Wind",
   "sub": "Racing sail",
   "who": "",
   "found": false,
   "up": "Racing sail",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Change range, to Close or to Far. Your next turn comes sooner.",
   "bonus": "Draw a card.",
   "greater": "Sooner still.",
   "line": "It was behind us all along.",
   "art": ""
  },
  {
   "id": "highvolley",
   "name": "High Volley",
   "sub": "Long bows",
   "who": "",
   "found": false,
   "up": "Long bows",
   "crew": "",
   "cost": 2,
   "stat": "STR",
   "close": "yes",
   "far": "best",
   "sure": "Deal 1 to each of two areas you choose. At Far, 2 to each.",
   "bonus": "+1 damage to each.",
   "greater": "+1 more to each.",
   "line": "Aim for the cloud just above them.",
   "art": ""
  },
  {
   "id": "burningarrows",
   "name": "Burning Arrows",
   "sub": "Fire baskets",
   "who": "",
   "found": false,
   "up": "Fire baskets",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 1 to Cargo and set it on fire.",
   "bonus": "+1 damage.",
   "greater": "The fire burns one turn more.",
   "line": "Light it, count to two, let go. Not three.",
   "art": ""
  },
  {
   "id": "haulin",
   "name": "Haul Them In",
   "sub": "Grappling irons",
   "who": "",
   "found": false,
   "up": "Grappling irons",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Close in. Deal 1 to an area you choose. Hook them: they cannot change range until your next turn.",
   "bonus": "+1 damage.",
   "greater": "Hooked for one turn more.",
   "line": "Everybody on the rope. Everybody.",
   "art": ""
  },
  {
   "id": "lighten",
   "name": "Lighten the Ship",
   "sub": "Deep hold",
   "who": "",
   "found": false,
   "up": "Deep hold",
   "crew": "",
   "cost": 1,
   "stat": "DEX",
   "close": "yes",
   "far": "yes",
   "sure": "Throw a little cargo overboard and pull away. Draw 1 card. Your next turn comes sooner.",
   "bonus": "Draw 1 more.",
   "greater": "The cargo is not lost.",
   "line": "Not that one. Fine. That one.",
   "art": ""
  },
  {
   "id": "barrels",
   "name": "Barrels on Deck",
   "sub": "False floor",
   "who": "",
   "found": false,
   "up": "False floor",
   "crew": "",
   "cost": 1,
   "stat": "CON",
   "close": "yes",
   "far": "yes",
   "sure": "Your Cargo loses 1 and you block 3 damage until your next turn.",
   "bonus": "Block 1 more.",
   "greater": "Your Cargo loses nothing.",
   "line": "The beer goes at the back. The very back.",
   "art": ""
  },
  {
   "id": "everybodyup",
   "name": "Everybody Up",
   "sub": "A berth in the hold",
   "who": "",
   "found": false,
   "up": "A berth in the hold",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "This turn, you can play the cards of injured specialists. Draw 1 card.",
   "bonus": "Draw 1 more.",
   "greater": "Block 1.",
   "line": "You too. Bring the bandage.",
   "art": ""
  },
  {
   "id": "headsdown",
   "name": "Heads Down",
   "sub": "Hide roof",
   "who": "",
   "found": false,
   "up": "Hide roof",
   "crew": "",
   "cost": 1,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "The next hit on your Crew does nothing.",
   "bonus": "Draw a card.",
   "greater": "Block 1.",
   "line": "You only have to say it once. To most of them.",
   "art": ""
  },
  {
   "id": "dragclear",
   "name": "Drag Them Clear",
   "sub": "Straw beds",
   "who": "",
   "found": false,
   "up": "Straw beds",
   "crew": "",
   "cost": 1,
   "stat": "STR",
   "close": "yes",
   "far": "yes",
   "sure": "Repair 1 to one of your areas. If somebody is injured there, 3. Uses timber.",
   "bonus": "Repair 1 more.",
   "greater": "Block 1.",
   "line": "Leave the boots.",
   "art": ""
  },
  {
   "id": "beatdrum",
   "name": "Beat the Drum",
   "sub": "War drum",
   "who": "",
   "found": false,
   "up": "War drum",
   "crew": "",
   "cost": 2,
   "stat": "CHA",
   "close": "yes",
   "far": "yes",
   "sure": "Deal 2 to Crew and leave them shaken until your next turn.",
   "bonus": "+1 damage.",
   "greater": "Draw a card.",
   "line": "Slowly. Let them count.",
   "art": ""
  }
 ],
 "encounters": [
  {
   "id": "stowaway",
   "title": "Something Under the Sail",
   "kind": "event",
   "act": "both",
   "places": [
    "open-sea",
    "fjord"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "none",
   "look": "Your own deck. The spare sail has a shape under it, and one foot sticking out.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Something moves under the spare sail. It has been there for days, and it is trying not to breathe.",
     "choices": [
      {
       "label": "Pull the sail away",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "A woman sits up with soot on her hands. She can mend nets, she says. Those are not a net-mender’s hands.",
         "fx": [],
         "then": "b"
        }
       ]
      },
      {
       "label": "Leave the sail alone until you reach land",
       "hint": "She will be stiff by then.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "She climbs out at the next beach, thanks you for not looking, and leaves a silver ring on the bench.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        }
       ]
      }
     ]
    },
    {
     "id": "b",
     "name": "Who is chasing her",
     "text": "She is a smith, and she ran from a man who thinks he owns her. His sail is already on the horizon.",
     "choices": [
      {
       "label": "Keep her",
       "hint": "His shields are already on the rail.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He does not want to talk about it. Neither does she.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Pay him what he thinks she is worth",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "He counts it twice and turns his ship round. She says she will pay you back, and starts looking at your anchor.",
         "fx": [
          "Lose silver",
          "Somebody for the village"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Give her back",
       "hint": "She does not say anything at all.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He pays you for your trouble. Nobody aboard sings for the rest of the day.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "two-crews",
   "title": "One Net, Two Crews",
   "kind": "event",
   "act": "both",
   "places": [
    "fjord",
    "skerries"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "nets",
   "look": "Two boats pull at one bulging net. People watch from the shore.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Two boats hold one net between them, and both crews hold knives. It has been a thin year. The people on the shore have brought their children, and empty baskets.",
     "choices": [
      {
       "label": "Cut the net in two",
       "hint": "Nobody will thank you.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You cut it clean. Half the catch swims away, and both crews find something they agree on. They come aboard together, very politely, and take the price of half a catch.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "Two halves of a net, two halves of a catch. Both crews look for something to be angry about, and cannot find it. They give you a share.",
         "fx": [
          "Trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Buy the whole catch",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "Both crews take your silver and stop looking at each other. You leave with a hold full of herring, and the baskets on the shore stay empty.",
         "fx": [
          "Lose silver",
          "Trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Make a verse about both of them",
       "hint": "He is already smiling. Neither crew is.",
       "needs": "Eirikur",
       "outs": [
        {
         "odds": "Often",
         "text": "By the third line they are laughing. By the fifth, a net-maker asks where you live, and whether people eat there.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The third line is about hunger. Both crews agree on something at last. It costs you silver to get away.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Row past",
       "hint": "Nobody on the shore says anything.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Behind you, somebody falls in. Nobody laughs.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "captives",
   "title": "Asleep on the Sand",
   "kind": "event",
   "act": "both",
   "places": [
    "long-beach"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "folk",
   "look": "People roped together on the sand. Their keepers lie round a dead fire.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A dozen people sit roped together on the beach. Their keepers are asleep round a dead fire. One of them sleeps with his hand on a horn.",
     "choices": [
      {
       "label": "Cut the ropes, quietly",
       "hint": "If he wakes, you will have to fight for them.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Nobody wakes. One of the twelve asks whether there is room where you come from. The others are already walking.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The last rope is wet and will not cut. The horn is very loud.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Wake the keepers and buy everybody",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "They wake up cheerful. You are the first person to pay without shouting.",
         "fx": [
          "Lose silver",
          "Somebody for the village"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Sail on",
       "hint": "The captives have seen you.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "They do not call out. That is worse.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "toll-rope",
   "title": "The Toll Rope",
   "kind": "event",
   "act": "out",
   "places": [
    "river-mouth",
    "fjord"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "boat",
   "look": "A rope hung with bells across the water. A small boat, and a boy in a helmet that is too big.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A rope hung with bells is stretched across the water. A boy in a helmet too big for him asks for silver.\n\nThe water behind the rope is strangely still.",
     "choices": [
      {
       "label": "Pay the boy",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "He bites the silver, nods, and lowers the rope. There is a hole in the helmet, and the hole is old. It was his father’s, he says.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Row over the rope",
       "hint": "The bells will ring.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The bells ring. An old woman leans out of a window, shrugs, and goes back in.",
         "fx": [],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The rope was not the only thing stretched across. You hang in a net until noon, when the boy’s mother comes down and names a new price.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Trade him a helmet that fits",
       "hint": "",
       "needs": "Trade goods in the hold",
       "outs": [
        {
         "odds": "Often",
         "text": "He tells you everything he has seen from that rock. He has seen a great deal.",
         "fx": [
          "Lose trade goods",
          "More of the map"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "wedding",
   "title": "The Wrong Way From a Wedding",
   "kind": "event",
   "act": "both",
   "places": [
    "open-sea"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "ship",
   "look": "A ship hung with flowers, rowing hard. The bride is at the steering oar.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A ship full of flowers is rowing hard, away from land. The bride is at the steering oar. There is blood on her sleeve, and she does not seem to think it is hers.",
     "choices": [
      {
       "label": "Ask where the wedding is",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“Behind me,” she says. She throws you her father’s wedding gift, because she does not want to look at it any more.",
         "fx": [
          "A card"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Offer to take her with you",
       "hint": "A second ship is coming up fast behind her. They look ready to fight.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "She is over your rail before you finish. The groom’s family arrives soon after.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Tell the second ship which way she went",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The groom pays you. He does not look as if he wanted to know.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "geese",
   "title": "Geese",
   "kind": "event",
   "act": "out",
   "places": [
    "harbour"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "traders",
   "look": "A trader with burst cages. Geese on every deck.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A merchant’s cages have burst. There are geese on every deck in the harbour, and one of them has taken your steering oar.\n\nIt does not mean to give it back.",
     "choices": [
      {
       "label": "Help him catch them",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It takes all morning. He pays you by the goose, and you are good at geese.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "You catch nearly all of them. The last one hides aboard your ship. It bites.",
         "fx": [
          "Silver",
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Quietly keep a few",
       "hint": "The merchant is counting.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He counts badly.",
         "fx": [
          "Trade goods"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He counts well, and so does his brother, who runs the harbour.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take back your oar and leave",
       "hint": "It looks at you.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It was a close thing.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "sick-horse",
   "title": "The Man Who Looked at Your Ship",
   "kind": "event",
   "act": "out",
   "places": [
    "harbour",
    "fjord"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "folk",
   "look": "An old man on a jetty, arms crossed, looking at your ship.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "An old man on the shore looks at your ship the way other men look at a sick horse.",
     "choices": [
      {
       "label": "Ask him what is wrong with it",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“Everything,” he says. Then he shows your crew how to hold a broken plank shut with their backs.",
         "fx": [
          "A card"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Let him fix whatever he likes",
       "hint": "He has already picked up your axe.",
       "needs": "Timber to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "He uses a great deal of your timber and asks for no silver. When he is finished, the stern has stopped groaning. You had stopped hearing it years ago.",
         "fx": [
          "Lose timber",
          "A ship upgrade"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Tell him to look at his own ship",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“That is my ship,” he says. “I sold it to a man who sold it to you.” You look at the stern again.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "wager",
   "title": "The Insult Wager",
   "kind": "event",
   "act": "out",
   "places": [
    "harbour"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "folk",
   "look": "A crowd on a quay at dusk. A man with a cup stands on a barrel.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A man on a barrel bets he can insult your captain so well that your own crew will laugh. Your rowers are already biting their lips.",
     "choices": [
      {
       "label": "Take the bet",
       "hint": "He has started.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Your crew hold out to the last verse. Then he falls off the barrel, and everybody laughs at that.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "It is about the way you walk. It is very accurate. You pay.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Answer him",
       "hint": "Eirikur puts down his cup. It is not his first.",
       "needs": "Eirikur",
       "outs": [
        {
         "odds": "Often",
         "text": "It goes on until dawn. Nobody can say who won, but Eirikur steals the best line.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "By dawn Eirikur has no voice left. Your crew keep repeating the other man’s verses, and they are very hard to stop repeating.",
         "fx": [
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Walk on",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He insults the way you walk on.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "hermit",
   "title": "Smoke With Nothing Under It",
   "kind": "event",
   "act": "both",
   "places": [
    "skerries"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "smoke",
   "look": "A bare rock with a thread of smoke. No tree, no house you can see from the water.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Smoke rises from a rock with nothing on it to burn.",
     "choices": [
      {
       "label": "Climb up and look",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is a long climb. The smoke smells of tar.",
         "fx": [],
         "then": "b"
        }
       ]
      },
      {
       "label": "Shout",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Somebody shouts back, in your own voice, a little late.",
         "fx": [],
         "then": "end"
        }
       ]
      },
      {
       "label": "Sail on",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The smoke stops as soon as you are past.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    },
    {
     "id": "b",
     "name": "At the top",
     "text": "A hermit sits by a fire of broken ships. Some of the wood is carved, and he has kept the best pieces dry.",
     "choices": [
      {
       "label": "Trade him good timber for the carvings",
       "hint": "",
       "needs": "Timber to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "He is delighted. Plain wood burns so much better. One of the pieces is just what somebody at home has been asking for.",
         "fx": [
          "Lose timber",
          "Something wanted at home"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ask what he has seen from up here",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He draws it for you with a burnt stick: every ship this week, and which way it went.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take the carvings",
       "hint": "He does not stop you. He looks past you, down at your ship.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "When you get back down, your spare timber is gone. A second line of smoke goes up behind you, and this one smells of your ship.",
         "fx": [
          "Trade goods",
          "Lose timber"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "quiet-harbour",
   "title": "The Pots Are Still Warm",
   "kind": "event",
   "act": "both",
   "places": [
    "harbour"
   ],
   "light": "cold",
   "weather": "fog",
   "ahead": "empty",
   "look": "An empty harbour in fog. Open doors, one boat left.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Nobody is on the jetty. The doors are open and the pots are still warm. Every boat is gone but one.",
     "choices": [
      {
       "label": "Search the houses",
       "hint": "Whoever lives here has not gone far, and they may fight for it.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "They left in a hurry, and they left the good things.",
         "fx": [
          "Silver",
          "Trade goods"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "They had not gone. They were waiting for the people who did this last time, and you look very like them.",
         "fx": [],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Take what you need, and leave silver on a table",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "Somebody has left a note in runes on the door: “Next time, knock.”",
         "fx": [
          "Lose silver",
          "Timber",
          "A one-use item"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ring the harbour bell",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "A girl climbs out of a barrel. The others ran when they saw your sail, she says. She was too slow, and now she is curious.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "white-shield",
   "title": "The White Shield",
   "kind": "event",
   "act": "home",
   "places": [
    "open-sea"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "ship",
   "look": "One ship ahead of a line of others. It carries a single white shield, face on.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "One of the ships behind you has pulled ahead of the rest. It shows a white shield, the sign for talking.\n\nIts captain holds the shield very straight, and never turns it.",
     "choices": [
      {
       "label": "Let it come alongside",
       "hint": "You can only see one side of the shield. He may have come to fight.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He was never paid for the last hunt. He tells you where the others mean to wait. But talking takes time.",
         "fx": [
          "More of the map",
          "More pursuit"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The other side is red.",
         "fx": [],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Throw goods in the water behind you",
       "hint": "",
       "needs": "Trade goods in the hold",
       "outs": [
        {
         "odds": "Often",
         "text": "They stop for it. They always stop for it.",
         "fx": [
          "Lose trade goods",
          "Less pursuit"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Row harder",
       "hint": "Your crew have not slept since the raid.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You lose him in the dark. In the morning nobody can lift their arms.",
         "fx": [
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "pilot",
   "title": "The Helpful Pilot",
   "kind": "event",
   "act": "home",
   "places": [
    "skerries",
    "river-mouth"
   ],
   "light": "cold",
   "weather": "fog",
   "ahead": "boat",
   "look": "A fisherman in a small boat, beckoning, in fog.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A fisherman offers to lead you between the rocks, where big ships cannot follow. He says it to you. He looks at the thing under the sailcloth.",
     "choices": [
      {
       "label": "Follow him",
       "hint": "He never once looks at the rocks.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is a good way through. He only wanted to see it, he says. You let him look for a moment.",
         "fx": [
          "Less pursuit"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He knows the rocks very well. He knows exactly where to leave you.",
         "fx": [
          "Lose Hull",
          "More pursuit"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Pull him aboard and let him steer",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He goes pale, and then he steers beautifully.",
         "fx": [
          "Less pursuit"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He is over the side and gone. You hear him shouting to somebody, and somebody answering.",
         "fx": [
          "More pursuit"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Keep to open water",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He shrugs. He is still sitting there when the fog closes.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "double-knot",
   "title": "A Double Knot",
   "kind": "event",
   "act": "home",
   "places": [
    "harbour"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "folk",
   "look": "A small harbour at dusk. A man tying a rope, a boy running along the shore.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "The man who takes your rope ties it twice. Behind him a boy starts to run along the shore.",
     "choices": [
      {
       "label": "Cut the rope and go",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You leave the goods you had already carried ashore. It is a good knot. It would have held.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Pay him to untie it",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "He sighs, unties it, and tells the next ship that you went north. You are going south.",
         "fx": [
          "Lose silver",
          "Less pursuit"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Stay the night",
       "hint": "The boy has not come back. There may be a fight by morning.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is his sister’s wedding. The boy comes back with ale. You sleep badly for no reason at all.",
         "fx": [
          "A one-use item"
         ],
         "then": "end"
        },
        {
         "odds": "Often",
         "text": "The boy comes back with three ships.",
         "fx": [],
         "then": "fight"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "raven",
   "title": "What the Raven Brought",
   "kind": "event",
   "act": "both",
   "places": [
    "open-sea",
    "skerries",
    "fjord"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "raven",
   "look": "A raven on the prow with something bright in its beak.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A raven lands on the prow and drops something bright on the deck. It looks at you as if it owed you this.",
     "choices": [
      {
       "label": "Pick it up",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Half an arm-ring, cut clean through. The raven waits until you have put it away.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "A little bone box, tied shut. Somebody will know what it is for.",
         "fx": [
          "A one-use item"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "last-voyage",
   "title": "Too Much to Carry Up the Hill",
   "kind": "event",
   "act": "both",
   "places": [
    "open-sea",
    "harbour"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "traders",
   "look": "An old ship and an old crew, waving you over.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "An old crew is sailing home for the last time. They have more aboard than they want to carry up the hill. “Take something,” they say. “One thing. We argued about it.”",
     "choices": [
      {
       "label": "Take their steering oar",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Long and black, and worn smooth by one pair of hands. The oldest shows you how to hold it. Then he has to go and look at something at the other end of the ship.",
         "fx": [
          "A ship upgrade"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take the box under the bench",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“Ah,” says the oldest. “We wondered who would pick that.”",
         "fx": [
          "A one-use item"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ask for a trick instead",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "They look at each other. Then they show you the one they never told anybody.",
         "fx": [
          "A card"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "whale",
   "title": "The Whale That Follows",
   "kind": "event",
   "act": "both",
   "places": [
    "open-sea"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "whale",
   "look": "A whale beside the ship, an old harpoon in its back.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A whale has followed you since dawn. There is an old harpoon in its back, and it keeps turning that side towards you.",
     "choices": [
      {
       "label": "Try to pull the harpoon out",
       "hint": "It would have to come very close.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It holds quite still. Then it goes down, comes up ahead of you, and waits. It knows this water.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "It holds still until the iron moves. Nobody could hold still for that.",
         "fx": [
          "Lose Hull",
          "A one-use item"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Go out to it alone",
       "hint": "Thorgrim has gone very quiet. The whale is looking only at him.",
       "needs": "Thorgrim",
       "outs": [
        {
         "odds": "Often",
         "text": "The mark on the iron is his own. He was younger, and in a hurry. He does not talk about it, but he throws differently afterwards.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The mark on the iron is his own. He remembers the whale. It turns out that the whale remembers him. He comes back soaked, sits down, and is no use to anybody for days.",
         "fx": [
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Leave it be",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It follows you until dark. In the morning it is gone.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "black-west",
   "title": "The West Goes Black",
   "kind": "storm",
   "act": "both",
   "places": [
    "open-sea"
   ],
   "light": "cold",
   "weather": "storm",
   "ahead": "wave",
   "look": "A wall of black cloud and one enormous wave.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "The wind drops. Every gull in the sky is flying the other way. Then the whole west goes black.",
     "choices": [
      {
       "label": "Row straight into it",
       "hint": "Hard, and soon over.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is like being hit by a hill. Then it is behind you, and everybody is shouting, and it is joy.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        },
        {
         "odds": "Rarely",
         "text": "You find the gap between two waves. You will never find it again.",
         "fx": [],
         "then": "end"
        }
       ]
      },
      {
       "label": "Throw goods overboard and ride high",
       "hint": "",
       "needs": "Trade goods in the hold",
       "outs": [
        {
         "odds": "Often",
         "text": "She rises like a cork. Your goods do not.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take the sail down to a rag",
       "hint": "Thora has the knife out already. The wind is closer than she would like.",
       "needs": "Thora",
       "outs": [
        {
         "odds": "Often",
         "text": "A sail the size of a cloak, and her hand on the rope all night. Nothing breaks.",
         "fx": [],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The rag holds. The yard it hangs from does not, and you spend the night lashing spare timber to what is left.",
         "fx": [
          "Lose timber"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "fog-count",
   "title": "Someone Counts Your Strokes",
   "kind": "storm",
   "act": "both",
   "places": [
    "skerries",
    "open-sea"
   ],
   "light": "cold",
   "weather": "fog",
   "ahead": "lights",
   "look": "Fog so thick that the prow is a shadow. Faint lights, low on the water.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "The fog is so thick that you cannot see your own prow. Somewhere in it, somebody is counting oar strokes. They are your oar strokes.",
     "choices": [
      {
       "label": "Stop rowing and listen",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The counting stops too, a moment late.",
         "fx": [],
         "then": "b"
        }
       ]
      },
      {
       "label": "Keep the stroke",
       "hint": "The voice sounds pleased.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It counts you neatly on to a rock.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "It counts to a hundred, says “good”, and goes away.",
         "fx": [],
         "then": "end"
        }
       ]
      },
      {
       "label": "Change the rhythm",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The voice loses count and swears. Your crew are so proud of this that they learn it by heart.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "Your own crew lose count too. Two oars break, and something in the hold comes loose and goes over.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      }
     ]
    },
    {
     "id": "b",
     "name": "In the quiet",
     "text": "Now you can hear surf. It is close, on your left. The voice is on your right, and it says, “Go on.”",
     "choices": [
      {
       "label": "Row towards the voice",
       "hint": "It sounds kind.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is an old man on a ledge with a lamp that has gone out. He has done this every foggy night since his son.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Row towards the surf",
       "hint": "Rocks, at least, are honest.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "They are honest rocks.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Wait for the fog to lift",
       "hint": "The current is pulling you.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It lifts at noon. You have drifted a long way, and some of the goods on deck are soaked through.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "ice",
   "title": "Pale Things Going By",
   "kind": "storm",
   "act": "both",
   "places": [
    "open-sea"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "ice",
   "look": "Ice, taller than the mast, in grey light.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Something pale goes by in the dark, higher than the mast, without a sound. Then another.",
     "choices": [
      {
       "label": "Send men to the rail with poles",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You push them off one by one, all night, whispering.",
         "fx": [],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "One of them is much bigger underneath.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Follow in the wake of the biggest",
       "hint": "It is turning, very slowly.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It opens the way like a plough. By dawn you are far ahead of where you hoped to be.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        },
        {
         "odds": "Rarely",
         "text": "It finishes turning.",
         "fx": [
          "Lose Hull",
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Lie still until it is light",
       "hint": "",
       "needs": "Timber to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "The ice closes round you. In the morning you use good timber to wedge your way out.",
         "fx": [
          "Lose timber"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "river-bar",
   "title": "The Brown Wall",
   "kind": "storm",
   "act": "out",
   "places": [
    "river-mouth"
   ],
   "light": "day",
   "weather": "storm",
   "ahead": "wave",
   "look": "Brown standing waves where a river meets the sea. Whole trees in them.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "The river pours out as the sea pours in. Where they meet there is a wall of brown water with sticks in it. The sticks are trees.",
     "choices": [
      {
       "label": "Take it at full speed",
       "hint": "There is a gap between the trees.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You go up, and up, and then a long way down.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "You go through the gap as if somebody were holding a door.",
         "fx": [],
         "then": "end"
        }
       ]
      },
      {
       "label": "Carry the ship round on rollers",
       "hint": "",
       "needs": "Timber to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "You lay your timber down as rollers and drag her across the sand, singing. Most of the rollers split.",
         "fx": [
          "Lose timber"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Unload, and take her through empty",
       "hint": "Somebody has to stay with the goods.",
       "needs": "Trade goods in the hold",
       "outs": [
        {
         "odds": "Often",
         "text": "She floats over it like a leaf. The goods are still there when you come back for them.",
         "fx": [],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "She floats over it like a leaf. When you come back for the goods, there are only footprints.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "turning-water",
   "title": "The Turning Water",
   "kind": "storm",
   "act": "home",
   "places": [
    "skerries"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "whirl",
   "look": "A whirlpool filling the gap between two rocks.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Between two rocks the tide pours like a river, and in the middle it is turning. The ships behind you have stopped to watch what you will do.",
     "choices": [
      {
       "label": "Go through now",
       "hint": "A broken oar goes round it, faster and faster.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It spins you once and spits you out on the far side. Nobody follows.",
         "fx": [
          "Lose Hull",
          "Less pursuit"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "You pass so close that you can see the bottom. Nobody follows.",
         "fx": [
          "Less pursuit"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Wait for the tide to turn",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The water goes flat. So does your lead.",
         "fx": [
          "More pursuit"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Haul her along the rocks by rope",
       "hint": "Thorgrim looks for a place to stand. The rocks are green and wet.",
       "needs": "Thorgrim",
       "outs": [
        {
         "odds": "Often",
         "text": "He puts an iron in the rock and pulls. The ship comes. From behind you there is a long silence.",
         "fx": [
          "Less pursuit"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The iron holds. The rock it is in does not.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "knarr",
   "title": "A Knarr on the Rocks",
   "kind": "wreck",
   "act": "both",
   "places": [
    "skerries"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "wreck",
   "look": "A trading ship broken on the stone. One man waves his cloak. A second boat, hauled up dry.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A trading ship lies broken-backed on the stone. One man stands above the wreck and waves his cloak.\n\nBehind the rocks a second boat is drawn up. Its planks are dry.",
     "choices": [
      {
       "label": "Take the man aboard",
       "hint": "He is shouting something, and he may not be alone. Be ready to fight.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He grins as he climbs over the rail. Oars come round the rock behind you.",
         "fx": [],
         "then": "fight"
        },
        {
         "odds": "Sometimes",
         "text": "He is the ship’s carpenter. The dry boat was his, and he was too proud to leave the cargo. He will work for his passage.",
         "fx": [
          "A specialist joins"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Strip the wreck for timber",
       "hint": "The swell will push you at the stone all the while.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You get what you came for, and row off before the swell gets what it came for.",
         "fx": [
          "Timber"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "You get the timber. You had to put some goods down to carry it, and the swell has those now.",
         "fx": [
          "Timber",
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Sail on",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He goes on waving for a long time.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "dry-chests",
   "title": "Wet Ropes, Dry Chests",
   "kind": "wreck",
   "act": "both",
   "places": [
    "long-beach"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "chests",
   "look": "Chests in a neat row along the tide line. Footprints that lead into the sea.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Chests stand along the tide line, roped together and neatly closed. There are footprints all round them. They lead into the sea, and they do not come back.",
     "choices": [
      {
       "label": "Open the nearest one",
       "hint": "Just the one.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Good cloth, folded by somebody careful. You close the lid again. It feels right to.",
         "fx": [
          "Trade goods"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The tide comes in all at once, the way it must have come for them. You get away without the things you had set down.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take all of them",
       "hint": "The ropes are wet. The chests are dry.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "They are heavier than they look. The last rope does not end at the last chest. It goes on, down into the water, and it pulls. You cut it. That night your crew can still feel it pulling.",
         "fx": [
          "Trade goods",
          "Silver",
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take only the rope",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is very good rope.",
         "fx": [
          "A one-use item"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "low-tide",
   "title": "An Hour of Low Tide",
   "kind": "wreck",
   "act": "both",
   "places": [
    "long-beach",
    "river-mouth"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "ribs",
   "look": "The ribs of an old warship in wet mud. One shoe.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "An old warship shows itself for an hour at low tide. The mud around it is full of the marks of people who hurried, and one shoe.",
     "choices": [
      {
       "label": "Take the timber you can reach",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Black oak, as hard as iron. Whoever built her would be pleased.",
         "fx": [
          "Timber"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Dig for the hold",
       "hint": "The water is coming back.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You find a hatch. The tide is round your knees.",
         "fx": [],
         "then": "b"
        }
       ]
      },
      {
       "label": "Let Thorgrim take her apart",
       "hint": "He has never left a wreck with anything on it.",
       "needs": "Thorgrim",
       "outs": [
        {
         "odds": "Often",
         "text": "He is done in half an hour. He comes back with her iron prow on his shoulder. There is nothing left but the shoe.",
         "fx": [
          "A ship upgrade",
          "Timber"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He will not leave until he is finished. The tide comes back before he does, and takes everything you had set down on the sand.",
         "fx": [
          "Timber",
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      }
     ]
    },
    {
     "id": "b",
     "name": "At the hatch",
     "text": "The hatch is swollen shut. Something shifts behind it. Your own ship has begun to float, and nobody is holding her.",
     "choices": [
      {
       "label": "Break it open",
       "hint": "There is no time to do both.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Silver, and a sword-song cut into the lid. You wade home with it on your head.",
         "fx": [
          "Silver",
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "Silver. And behind you, your ship leaves without you. You catch her in the end, but not the goods that fell off on the way.",
         "fx": [
          "Silver",
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Go back while you can",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You take a plank each. The tide has the rest.",
         "fx": [
          "Timber"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "burning-ship",
   "title": "The Burning Ship",
   "kind": "wreck",
   "act": "both",
   "places": [
    "fjord"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "burning",
   "look": "A burning ship drifting with nobody at the oars. People singing on the shore.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A ship comes down the fjord on fire, with nobody rowing. A man lies amidships with his hands folded on a sword.\n\nThere is singing on the shore.",
     "choices": [
      {
       "label": "Stop rowing and bow your heads",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It goes by, close enough to feel. Later a small boat catches up with you. They bring something of his, because you waited.",
         "fx": [
          "A one-use item"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Reach in and take his silver",
       "hint": "They can see you from the shore. They will come for you.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The singing stops.",
         "fx": [
          "Silver"
         ],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Sing with them",
       "hint": "Eirikur knows this one. He does not say where he learned it.",
       "needs": "Eirikur",
       "outs": [
        {
         "odds": "Often",
         "text": "He knew the man, a little. An old rower comes out to thank him, and asks if there is an empty bench.",
         "fx": [
          "A specialist joins"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He learned it from the other side of the quarrel. The shore goes silent at the second verse. Then they start to throw things, and the things are on fire. Your spare timber catches first.",
         "fx": [
          "Lose timber"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "serpent",
   "title": "The Eye Under the Water",
   "kind": "mythic",
   "act": "both",
   "places": [],
   "light": "day",
   "weather": "clear",
   "ahead": "serpent",
   "look": "The ship, very small, between two coils. An eye under the keel, as wide as the deck.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "The sea goes flat. Two hills rise out of it, one on each side of the ship. They are breathing.\n\nUnder the keel something opens an eye as wide as your deck.",
     "choices": [
      {
       "label": "Look back at it",
       "hint": "It has not blinked.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You see yourself in it, very small, and then something it has been keeping for a long time. In the morning there is a scale in the bilge as big as a shield. Your shadow points the wrong way.",
         "fx": [
          "An artifact",
          "A curse"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Give it the best thing in the hold",
       "hint": "",
       "needs": "Trade goods in the hold",
       "outs": [
        {
         "odds": "Often",
         "text": "It takes it as gently as a horse takes an apple. For the rest of the day the sea moves with you.",
         "fx": [
          "Lose trade goods",
          "More of the map"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Row. Softly.",
       "hint": "The hills are breathing faster.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Nobody speaks until the stars are out.",
         "fx": [],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "One oar touches it.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "ran-net",
   "title": "Rán’s Net",
   "kind": "mythic",
   "act": "both",
   "places": [],
   "light": "dusk",
   "weather": "fog",
   "ahead": "lights",
   "look": "A fine gold net hanging in deep water. People stand in it as if they were waiting for a ferry.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "At dusk a net hangs in the water all round you, made of something finer than rope. There are people in it. They look patient.",
     "choices": [
      {
       "label": "Drop silver over the side",
       "hint": "The old ones say she likes gold better.",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "The net goes slack and lets you through. One of the patient people salutes you with a trick of the hand. Your crew practise it for days.",
         "fx": [
          "Lose silver",
          "A card"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Cut one of them free",
       "hint": "The net feels it when you touch it.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He coughs up sea for an hour. He asks what year it is, nods, and takes an oar. That night everybody dreams of rope.",
         "fx": [
          "A specialist joins",
          "A curse"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Sail straight through",
       "hint": "Every man aboard has stopped talking.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It passes through the ship like cold air. When it has gone, everybody counts, and everybody gets a different number.",
         "fx": [
          "A curse"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "loom",
   "title": "The Three at the Loom",
   "kind": "mythic",
   "act": "both",
   "places": [],
   "light": "cold",
   "weather": "clear",
   "ahead": "loom",
   "look": "Three women at a tall loom on a bare rock. The cloth shows a ship with your sail.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Three women have set up a loom on a rock that is under water at high tide. They are weaving a ship. It has your sail.",
     "choices": [
      {
       "label": "Ask them how it ends",
       "hint": "The youngest picks up the scissors.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "They show you the next part, and only the next part. One of them pulls a thread tight, and your hand goes numb.",
         "fx": [
          "More of the map",
          "A curse"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Say nothing, and watch their hands",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is only over, under, over. By evening you know something you did not know this morning.",
         "fx": [
          "A card"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Point out a mistake in the weave",
       "hint": "Thora has seen it. She cannot leave it alone.",
       "needs": "Thora",
       "outs": [
        {
         "odds": "Often",
         "text": "Nobody breathes. The oldest leans in, unpicks a row, and hands Thora the spare thread. It is warm, and it will mend one thing.",
         "fx": [
          "A one-use item"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The oldest leans in and looks at the thread, and then at Thora, for a long time. It was not a mistake.",
         "fx": [
          "A curse"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "ferryman",
   "title": "The Ferryman’s Question",
   "kind": "mythic",
   "act": "home",
   "places": [],
   "light": "dusk",
   "weather": "fog",
   "ahead": "boat",
   "look": "An old man with one eye, standing in a small boat far from land. A wide hat. Two birds.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "An old man with one eye stands in a small boat, far from any land. He is not drifting. He asks what you stole, and who from.",
     "choices": [
      {
       "label": "Tell him the truth",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He laughs until he has to sit down. He lays his hat on the water, and the fog comes down behind you and stays there.",
         "fx": [
          "Less pursuit"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Lie to him",
       "hint": "He asks like a man who already knows.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“Good,” he says. “That was a good one.” He gives you something for it, and does not say what it does.",
         "fx": [
          "An artifact",
          "A curse"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He nods slowly, and turns to wave at somebody behind you.",
         "fx": [
          "More pursuit"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ask what he would do",
       "hint": "",
       "needs": "A one-use item",
       "outs": [
        {
         "odds": "Often",
         "text": "“I gave an eye for that sort of answer,” he says. “You may have it for less.” Something is missing from the chest that evening. You steer better.",
         "fx": [
          "Lose a one-use item",
          "A card"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "tooth",
   "title": "The Tooth",
   "kind": "event",
   "act": "out",
   "places": [
    "harbour"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "folk",
   "look": "A small crowd on the quay. A smith with long tongs, wiping them.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Your helmsman’s jaw has gone black on one side, and he steers the way he feels. The smith on the quay says that he pulls teeth. He does not say how many of them thanked him.",
     "choices": [
      {
       "label": "Let the smith do it",
       "hint": "The tongs are still wet.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It takes four men and a short prayer. Afterwards the helmsman shows everybody the tooth, and then the grip he used to hold on.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "It is a fine, healthy tooth. The bad one is beside it.",
         "fx": [
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Buy him something strong",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "The alewife sells you a jar of something that takes the tar off the bench. There is some left over.",
         "fx": [
          "Lose silver",
          "A one-use item"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Let him suffer",
       "hint": "You will hear about it.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He steers all night with a strap between his teeth. By morning the strap is in two pieces, and nobody has hit a rock.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "cow-trial",
   "title": "The Trial of the Cow",
   "kind": "event",
   "act": "out",
   "places": [
    "long-beach"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "folk",
   "look": "Two crowds on a beach, armed, with a dead man and a cow between them. The largest man holds the rope.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Two families stand on a beach with axes. Between them are a dead man and a cow. They have been arguing since the thaw, and they want a stranger to say whose fault it was.\n\nThe largest man there is holding the cow’s rope.",
     "choices": [
      {
       "label": "Blame the cow",
       "hint": "It does look guilty.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "There is a long silence. Then everybody agrees, loudly and with great relief. They send you off with a share of the cow.",
         "fx": [
          "Trade goods"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "It is the large man’s cow. He thinks about this. You pay for the cow, and you are glad that it was only the cow.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Blame the dead man",
       "hint": "He is the only one there without an axe.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He does not argue. Both families find that they had never liked him. One of his cousins asks you for a place to live, quite quickly.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He does not argue. His widow does. She does not hit you. She hits the ship, for some time.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Say that you only came for water",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Nobody believes you, but it gives them something to agree about.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "own-stone",
   "title": "Here Lies You",
   "kind": "event",
   "act": "both",
   "places": [
    "long-beach",
    "skerries"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "stone",
   "look": "A new rune stone with wet red paint. A carver on his knees, looking up.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A new rune stone stands on the shore, and the paint is still wet. It says that you drowned here, and that you were brave about it.\n\nThe carver looks up. He does not seem pleased to see you.",
     "choices": [
      {
       "label": "Ask who paid for it",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“He wants it finished by tonight,” says the carver.",
         "fx": [],
         "then": "b"
        }
       ]
      },
      {
       "label": "Leave it standing",
       "hint": "Nobody has ever been so kind about you.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "On the next beach a trader is selling your belongings, cheaply, because you are dead. You have never owned any of them. You take the lot.",
         "fx": [
          "Trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Pay him to add “not yet”",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "He charges by the letter. Word of it gets about, and people come down to the water to look at you and tell you things.",
         "fx": [
          "Lose silver",
          "More of the map"
         ],
         "then": "end"
        }
       ]
      }
     ]
    },
    {
     "id": "b",
     "name": "The man who ordered it",
     "text": "“A man with a grey sail. He is round the point with his friends, waiting for you to come and read it.”\n\nThe carver looks at his work. “I have already spelled your name right,” he says. “It would be a shame to waste it.”",
     "choices": [
      {
       "label": "Go round the point and meet him",
       "hint": "He and his friends came here to fight.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He is very surprised. He had already started telling people.",
         "fx": [],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Leave the other way, quietly",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You row all night with cloth round the oars, through a gap that is a little too small. It scrapes some things off the deck.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Have a verse carved on the back",
       "hint": "The wind blows towards the point. If he hears it, he will come and fight.",
       "needs": "Eirikur",
       "outs": [
        {
         "odds": "Often",
         "text": "“Grey-Sail paid to have somebody killed, and did not get it.” The whole coast knows it by heart before he does. He goes home by himself.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The carver reads it out loud to hear how it sounds. It sounds very good. It also carries.",
         "fx": [],
         "then": "fight"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "good-death",
   "title": "A Good Death",
   "kind": "event",
   "act": "both",
   "places": [
    "open-sea",
    "fjord"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "boat",
   "look": "An old man in full armour, standing in a small boat that is very low in the water.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "An old man in full armour stands in a boat with a hole in it. He has outlived everybody he meant to die beside. He made the hole himself, he says, but it is taking all day.\n\nHe asks whether you would be kind enough to fight him.",
     "choices": [
      {
       "label": "Fight him",
       "hint": "He is very old. Think about how he got that way.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "When it is over you are sitting in the water, and he is in a wonderful mood. He shows you what you did wrong.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He swings at you and misses. He does not miss your ship.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Offer him an oar",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "He wants his share in advance, in case he dies. Then he complains about the bench, the stroke and the young. He has not been so happy in years.",
         "fx": [
          "Lose silver",
          "A specialist joins"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Leave him to it",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "When you look back he is bailing. He looks annoyed about it.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "thief-post",
   "title": "Below the Tide Line",
   "kind": "event",
   "act": "both",
   "places": [
    "river-mouth",
    "long-beach"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "post",
   "look": "A man tied to a post in shallow water, with a sign round his neck. He looks cheerful.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A man is tied to a post below the tide line. The sign round his neck says “thief”. The water is up to his knees, and he wishes you a good morning.",
     "choices": [
      {
       "label": "Cut him loose",
       "hint": "The sign is quite clear.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He mends a lock of yours that has been stuck since spring. He would like to live somewhere quiet, he says, where nobody can read.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He thanks you with tears in his eyes and both arms round you. You find out about the purse later.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ask what he stole",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“The sign,” he says. “It was meant for somebody else.” He tells you who, and where that man hides the rest of it. You cut him loose for that, and he is gone before the rope lands.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Leave him there",
       "hint": "The tide is coming in.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "When the tide goes out again, the post is bare. So is the house of the man who tied him to it.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "raft-horse",
   "title": "The Horse Was His Idea",
   "kind": "event",
   "act": "both",
   "places": [
    "open-sea"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "horse",
   "look": "A raft with three wet men crowded at one end and a horse at the other.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A raft drifts by with three men on it, and a horse. The horse has the dry end. They have been out here for four days, and two of them no longer speak to the third.",
     "choices": [
      {
       "label": "Take everybody aboard",
       "hint": "Nobody has asked the horse.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It goes so well that everybody is a little suspicious. The third man asks to stay with you. So do the other two, on his behalf.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The third man is grateful. The horse has opinions about ships, and puts two of them through the side.",
         "fx": [
          "Somebody for the village",
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take the men and leave the horse",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The third man will not get off. You row away with two men and all their goods. Behind you he is explaining something to the horse.",
         "fx": [
          "Trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Give them timber, and wish them luck",
       "hint": "",
       "needs": "Timber to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "They build a proper mast, and a wall down the middle. They pay you with a carved thing that none of them can name. Somebody at home will know what it is.",
         "fx": [
          "Lose timber",
          "Something wanted at home"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "cradle",
   "title": "The Rope in the Cave",
   "kind": "event",
   "act": "both",
   "places": [
    "skerries",
    "fjord"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "cave",
   "look": "A cave in a cliff. A rope runs out of the water and into the dark, pulled tight.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A rope runs out of the sea and into a cave. It is pulled tight. Then it goes slack, and then tight again, as slowly as breathing.",
     "choices": [
      {
       "label": "Follow it in",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is dark in there, and it smells of tar and milk.",
         "fx": [],
         "then": "b"
        }
       ]
      },
      {
       "label": "Cut a length off it",
       "hint": "It is still holding something.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is very good rope. Inside the cave something stops creaking, and a child begins to cry.",
         "fx": [
          "Trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Row on",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You can hear it creak long after you should have stopped hearing it.",
         "fx": [],
         "then": "end"
        }
       ]
      }
     ]
    },
    {
     "id": "b",
     "name": "At the far end",
     "text": "A woman sits mending a sail. The rope goes round her foot, and every wave rocks the cradle beside her. A child is asleep in it, on a heap of other people’s silver.\n\n“My husband’s,” she says. “The silver, I mean. He is late.”",
     "choices": [
      {
       "label": "Take the silver",
       "hint": "She whistles, once. Whoever hears that will come to fight.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You lift the child out, take the silver, and put the child back. Her husband is not as late as she said.",
         "fx": [
          "Silver"
         ],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Ask if she wants to come with you",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "She looks at the rope for a while. “Three years late,” she says. She brings the child, and leaves the silver where he will find it.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Help her with the sail",
       "hint": "She is already looking at Thora’s stitches, and not kindly.",
       "needs": "Thora",
       "outs": [
        {
         "odds": "Often",
         "text": "They work until the light goes, and hardly speak. Thora comes back with a stitch she has never seen before.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "“Who taught you that?” says the woman, and unpicks it. It goes on all night. Thora sews badly for days.",
         "fx": [
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "boat-dog",
   "title": "The Dog at the Helm",
   "kind": "event",
   "act": "both",
   "places": [
    "open-sea",
    "fjord",
    "river-mouth"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "dog",
   "look": "A small boat with nobody in it but a dog, sitting very straight.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A small boat drifts past with nobody in it but a dog. It sits by the steering oar and looks straight ahead, like somebody who does not want to be asked about it.",
     "choices": [
      {
       "label": "Go where the dog is looking",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "A man sits on a rock a long way out, wet to the neck. He makes ropes, he says, and he only stood up for a moment. The dog cannot look at him.",
         "fx": [
          "Somebody for the village"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "It was looking at a seal.",
         "fx": [],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take the dog aboard",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It picks the best bench and goes to sleep. The man who rowed there now rows standing up. In the morning there is a boot on the deck that belongs to nobody. It is full of silver.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Break the boat up for timber",
       "hint": "The dog is watching.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is good wood. The dog sits on your deck all day and looks at each plank before you use it.",
         "fx": [
          "Timber"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "mourners",
   "title": "Nobody Came",
   "kind": "event",
   "act": "out",
   "places": [
    "fjord",
    "harbour"
   ],
   "light": "dusk",
   "weather": "clear",
   "ahead": "hall",
   "look": "A hall made ready for a great funeral. Empty benches, full cups, one old steward.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A rich man is being buried, and nobody has come. The benches are out and the ale is poured. One old steward stands beside it all, offering silver to anybody who can cry.",
     "choices": [
      {
       "label": "Weep for silver",
       "hint": "Your crew have seen the ale. It is hard to look sad.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Your biggest rower starts, and then he cannot stop. It is about a boat he had as a boy. The steward pays him double.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "Somebody laughs, and that is the end of it. You leave some silver on a bench, for the ale, and go out backwards.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ask why nobody came",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The steward shows you a tally stick for everybody the dead man robbed. He needs a barrow to do it. The sticks also say where it all went.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Speak for the dead man",
       "hint": "Eirikur asks what the man was like. Nobody answers.",
       "needs": "Eirikur",
       "outs": [
        {
         "odds": "Often",
         "text": "He finds three good things to say, and two of them are even true. The steward weeps. So does Eirikur, who has impressed himself.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He tries honesty. It is a short speech. The steward takes back the ale, then the cups, and then some things of yours.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "fall-wind",
   "title": "The Goats Lie Down",
   "kind": "storm",
   "act": "both",
   "places": [
    "fjord"
   ],
   "light": "day",
   "weather": "storm",
   "ahead": "none",
   "look": "A narrow fjord. A white line on the water, from one side to the other, coming closer.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "It is a quiet fjord. On the slope above you, all at once, every goat lies down. Then the water ahead turns white, in a line from one side to the other. The line is coming closer.",
     "choices": [
      {
       "label": "Turn into it and hold on",
       "hint": "The goats have seen this before.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It falls off the mountain like a cartload of stone. When it is over the mast is humming, and two of your crew are holding a third by the belt.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "You meet it exactly straight. It parts round you, like a crowd round a man with an axe.",
         "fx": [],
         "then": "end"
        }
       ]
      },
      {
       "label": "Hide under the cliff",
       "hint": "There are fresh stones in the water there.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The wind goes over your heads. You sit in the quiet and watch a roof go by. There is somebody on it.",
         "fx": [],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The wind goes over your heads. The cliff does not.",
         "fx": [
          "Lose Hull",
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Set a scrap of sail and ride it",
       "hint": "Thora wets a finger, frowns, and wets it again.",
       "needs": "Thora",
       "outs": [
        {
         "odds": "Often",
         "text": "You leave the fjord faster than anybody ever has. Thora laughs the whole way, which is new.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "For a while you are as fast as the wind. Then you are faster than your own yard.",
         "fx": [
          "Lose timber"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "full-harbour",
   "title": "Room for One More",
   "kind": "storm",
   "act": "both",
   "places": [
    "harbour"
   ],
   "light": "dusk",
   "weather": "storm",
   "ahead": "traders",
   "look": "A harbour packed with ships from wall to wall, and a black sky behind you.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "The storm is right behind you, and the harbour is full. Ships lie side by side from wall to wall, groaning. There is room for one more, if everybody breathes in.",
     "choices": [
      {
       "label": "Squeeze in",
       "hint": "They are grinding against each other already.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is like sleeping between somebody’s teeth. In the morning every ship has lost some wood, and yours has lost more.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "You fit. Nobody can explain it. By midnight there is one game of dice going across six decks, and you are winning.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Pay somebody to leave",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "A man with a very old ship takes your silver and sails out whistling. He has been trying to lose her for years, they tell you. She always brings him back.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Stay outside and tie everything down",
       "hint": "There is a lot to tie down.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "The storm unties it.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Move somebody else’s ship",
       "hint": "Thorgrim has picked the smallest. Its owner is asleep in it.",
       "needs": "Thorgrim",
       "outs": [
        {
         "odds": "Often",
         "text": "He takes it by the prow and walks it up the sand, with the owner still snoring. You take the place.",
         "fx": [],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "The owner wakes up halfway. He is as big as Thorgrim, and so are his brothers. It costs you something to go on being friends.",
         "fx": [
          "Lose silver"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "sea-leaves",
   "title": "The Sea Goes Out",
   "kind": "storm",
   "act": "both",
   "places": [
    "long-beach"
   ],
   "light": "cold",
   "weather": "clear",
   "ahead": "none",
   "look": "A beach that goes on much too far. Wet sand, stranded fish, an empty sky.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "The sea goes out, and then it keeps going. Your ship lies down on the sand with a sigh. There are fish everywhere, and your crew are delighted.\n\nThere is not one bird in the sky.",
     "choices": [
      {
       "label": "Fill the hold with fish",
       "hint": "It is very quiet.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You get a good load in before somebody looks up. The sea is coming back all at once, and it is bringing a tree.",
         "fx": [
          "Trade goods",
          "Lose Hull"
         ],
         "then": "end"
        },
        {
         "odds": "Rarely",
         "text": "You shove off with a full hold just as the water arrives, as if you had sent for it.",
         "fx": [
          "Trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Haul her up behind the dunes",
       "hint": "",
       "needs": "Timber to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "You lose most of your rollers and all of your breath. Then the sea comes back and goes past, and a whale looks down at you on its way inland.",
         "fx": [
          "Lose timber"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Drag her down to the water",
       "hint": "It is a long way off, and then it is not.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "You meet it halfway. She goes up the front of it and down the back. Everything that was on the deck is on some farm now.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "mast-fire",
   "title": "Blue Fire on the Mast",
   "kind": "storm",
   "act": "both",
   "places": [
    "open-sea",
    "skerries"
   ],
   "light": "dusk",
   "weather": "storm",
   "ahead": "none",
   "look": "Your own mast, with a small blue flame on top. A black sky.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "The air tastes of iron. On top of the mast stands a small blue flame. It burns nothing, and it hums to itself. Everybody has seen it. Nobody wants to be the one to say so.",
     "choices": [
      {
       "label": "Take the mast down",
       "hint": "Somebody has to go up there first.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It takes ten frightened men, and one who sings. The lightning comes down beside you, twice, looking for it.",
         "fx": [],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "You are halfway through when it finds you.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Throw the iron overboard",
       "hint": "",
       "needs": "Trade goods in the hold",
       "outs": [
        {
         "odds": "Often",
         "text": "It takes a while before everybody admits how much they have. The flame goes out, a little sadly.",
         "fx": [
          "Lose trade goods"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take it as a good sign",
       "hint": "All the old sailors do. There are not many old sailors.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It hums until dawn. Your crew row like people who have been chosen, and they keep the stroke afterwards.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "It was a sign. It was not a good one.",
         "fx": [
          "Lose Hull"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "burnt-mark",
   "title": "A Man Who Counts",
   "kind": "wreck",
   "act": "both",
   "places": [
    "open-sea"
   ],
   "light": "day",
   "weather": "clear",
   "ahead": "chests",
   "look": "Barrels in a long line on open water, each with the same mark burnt into it.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "Barrels float past in a long line. The same mark is burnt into every one: a hand with a finger missing. You know that mark. It belongs to a man who counts things.",
     "choices": [
      {
       "label": "Take one",
       "hint": "Only one.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "It is better than ale. You put it where nobody will look.",
         "fx": [
          "A one-use item"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "It is full of hands, salted and packed in rows. Somebody has counted them.",
         "fx": [
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Take all of them",
       "hint": "A sail comes up behind the last barrel. He will fight for them.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He counts his way along the empty water, and at the end of it he finds you.",
         "fx": [
          "Trade goods",
          "Silver"
         ],
         "then": "fight"
        }
       ]
      },
      {
       "label": "Tow them back to him",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He counts them twice. Then he counts your crew. He pays exactly what he owes, and it hurts him to do it.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "own-mooring",
   "title": "Everybody Slept Very Well",
   "kind": "wreck",
   "act": "both",
   "places": [
    "harbour"
   ],
   "light": "cold",
   "weather": "fog",
   "ahead": "mast",
   "look": "A quiet jetty in fog. A mast standing up out of flat water, with the mooring rope still tied.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A ship went down in the night, in flat water, tied to her own jetty. Only the mast shows. Everybody in the harbour tells you that they slept very well.",
     "choices": [
      {
       "label": "Send somebody down to look",
       "hint": "He asks to have the rope tied twice.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "He comes up blue, with a box under his arm. The hole, he says, was made from the inside.",
         "fx": [
          "Silver"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "He comes up fast, and without the box. He will not say what was sitting in the hold.",
         "fx": [
          "Dead weight"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ask in the alehouse",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“I slept very well,” says the whole room. An old woman follows you out, and tells you where the ship had been going, and who did not want her to get there.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Lift her with the tide",
       "hint": "Thorgrim wants to use your ship for the lifting.",
       "needs": "Thorgrim",
       "outs": [
        {
         "odds": "Often",
         "text": "The tide does the work and Thorgrim takes the praise. There is nothing wrong with her but the hole.",
         "fx": [
          "Timber",
          "Trade goods"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "She comes up. Then she goes down again, and takes your ropes and your best beams with her.",
         "fx": [
          "Lose timber"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "wind-knots",
   "title": "Three Knots",
   "kind": "mythic",
   "act": "both",
   "places": [],
   "light": "cold",
   "weather": "clear",
   "ahead": "knots",
   "look": "A woman on a bare rock with a rope in her lap. Three knots in it. Her hair blows one way, and the sea goes the other.",
   "steps": [
    {
     "id": "a",
     "name": "",
     "text": "A woman on a bare rock sells wind. She keeps it in a rope, tied in three knots. The first is a breeze, she says, and the second is a gale.\n\nShe does not say what the third one is. She has tied herself to the rock.",
     "choices": [
      {
       "label": "Buy the rope",
       "hint": "",
       "needs": "Silver to spare",
       "outs": [
        {
         "odds": "Often",
         "text": "You open the first knot that evening. The sail fills, and somebody who is not there sighs with relief. You put the other two where nobody will sit on them.",
         "fx": [
          "Lose silver",
          "A one-use item"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Open the third knot, here and now",
       "hint": "She takes hold of the rock with both hands.",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "Nobody can say how long it lasted. There is an iron ring round the mast now, much too small to have got there. On calm days the sail breathes, and it is not always the wind.",
         "fx": [
          "An artifact",
          "A curse"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ask who buys the third",
       "hint": "",
       "needs": "",
       "outs": [
        {
         "odds": "Often",
         "text": "“Everybody asks who,” she says. “You should ask where.” She points. You see how far apart the rocks are, and that they were once an island.",
         "fx": [
          "More of the map"
         ],
         "then": "end"
        }
       ]
      },
      {
       "label": "Ask her to teach you the knot",
       "hint": "The rope moves a little when Thora leans closer.",
       "needs": "Thora",
       "outs": [
        {
         "odds": "Often",
         "text": "Over, under, and then a turn that Thora can feel but not see. Afterwards she can only do it with her eyes shut.",
         "fx": [
          "A card"
         ],
         "then": "end"
        },
        {
         "odds": "Sometimes",
         "text": "Thora gets it right the first time. It is not her rope, and not her wind, and now it knows her name.",
         "fx": [
          "A curse"
         ],
         "then": "end"
        }
       ]
      }
     ]
    }
   ]
  }
 ]
};
