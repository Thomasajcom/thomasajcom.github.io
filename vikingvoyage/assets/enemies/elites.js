/* What the five elites say. The rules live in gdd/gdd-data.js, module "elites": change them there first.
 *
 *   type    the ordinary enemy it belongs to, by its id in enemies.js
 *   trick   the one thing the ordinary type cannot do, and where to stop it
 *   self    two lines about themselves, said during the fight. The first is a true hint at the trick
 *   crew    the one type of specialist they have an opinion on
 *   back    three lines for when they return: you sank them, they yielded, they sank you
 *
 * An elite opens with the most personal line that fits: back, then prize, then captain, then crew.
 */
globalThis.ELITES = [
  { type: 'whalers', name: 'The elite whaler', trick: 'Once the rope is in you, you cannot leave Close. Disable the Weapons to stop it.',
    self: ['Once the rope is in, nobody leaves.', 'I have buried bigger. Out here it takes no digging.'],
    captain: { thorgrim: 'You throw well, Cold-Iron. You let go too early.', thora: 'A sailmaker. Good. You know what a rope can hold.', eirikur: 'Sing if you like. Whales sing too.' },
    prize: { bell: 'I heard you a day before I saw you. So did everything else.', banner: 'Something that bright wants to be found.' },
    crew: ['Scout', 'Your scout saw me at dawn. I saw your scout the night before.'],
    back: { sunk: 'I know how cold it is down there now. Let me show you.', yielded: 'I gave you my word last time. I have taken it back.', won: 'The sea gave you back. I would not have.' } },
  { type: 'merchant', name: 'The elite merchant', trick: 'Pays another ship to join the fight. Disable the Cargo to stop it, which costs you the loot.',
    self: ['I don’t fight. I pay people.', 'Everything has a price. Yours was lower than I expected.'],
    captain: { thorgrim: 'Name a price for the harpoon. I’ll have it either way.', thora: 'That is good cloth. Try not to bleed on it.', eirikur: 'A skald. Songs weigh nothing and sell for less.' },
    prize: { bell: 'I know what that bell weighs. I know what it melts for.', banner: 'Two kings would buy that. One would hang you for it.' },
    crew: ['Seer', 'I asked a seer once what I would lose. The answer cost extra.'],
    back: { sunk: 'You sank a year’s profit. I have added the interest.', yielded: 'Last time I paid to walk away. This time I paid somebody else.', won: 'I sold what washed up. You had good boots.' } },
  { type: 'zealots', name: 'The elite zealot', trick: 'The first time the ship should sink, it does not. Disable the Cargo to stop it.',
    self: ['You will have to sink us twice.', 'We were told you would come. We were told how it ends.'],
    captain: { thorgrim: 'Throw your iron. We have been struck by better.', thora: 'Cut the sail away. We are not going anywhere.', eirikur: 'You make your verses up. Ours were given to us.' },
    prize: { bell: 'The monks still wake to ring it. Then they remember.', banner: 'A king’s cloth. It burns like anybody else’s.' },
    crew: ['Healer', 'Your healer keeps calling them back. Let one go.'],
    back: { sunk: 'It was quiet down there. We were sent back.', yielded: 'We knelt to you once. We have been punished for it.', won: 'We prayed for you. It seems to have worked.' } },
  { type: 'kingsmen', name: 'The elite king’s man', trick: 'The shields never drop, but one gap moves around each turn. Disable the Weapons to stop it.',
    self: ['There is always one gap. Never in the same place twice.', 'I have nothing against you. It is not that kind of work.'],
    captain: { thorgrim: 'There is a price on you, Cold-Iron. I would ask for more.', thora: 'They say you can find the seam in anything. Look, then.', eirikur: 'The king has a skald too. That one is paid to leave things out.' },
    prize: { bell: 'Stealing from monks. Even we ask first.', banner: 'You have forty years of my life on a stick.' },
    crew: ['Shield-bearer', 'We trained your shield-bearer. I can see which lesson they missed.'],
    back: { sunk: 'The king gave me a new ship. He gave me one.', yielded: 'I had to tell the king I yielded. In front of everybody.', won: 'I reported you dead. Don’t make a liar of me.' } },
  { type: 'outlaws', name: 'The elite outlaw', trick: 'Answers with a quick hit every few cards you play. Disable the Sail to stop it.',
    self: ['The more you do, the more we hit you. So sit still.', 'Three kings have outlawed us. We are hoping for a fourth.'],
    captain: { thorgrim: 'Throw it, whaler. We’ll be somewhere else by then.', thora: 'You want our sail. Everybody wants our sail.', eirikur: 'Put us in a song, Gull-Tongue. Leave out the names.' },
    prize: { bell: 'You can’t sneak up on anybody with that. We can.', banner: 'We spent nine years keeping away from that banner. And here you come.' },
    crew: ['Shipwright', 'You brought a shipwright. Good. There will be work.'],
    back: { sunk: 'You owe us a boat and two cousins.', yielded: 'We said we’d behave. We never said for how long.', won: 'Back already? We still have some of your things.' } }
];
