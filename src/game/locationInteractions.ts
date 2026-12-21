import { Gender } from './types';

export type LocationZoneId =
  | 'stadium'
  | 'mall'
  | 'kfc'
  | 'street'
  | 'cinema'
  | 'work'
  | 'home'
  | 'random';

export interface LocationInteractionChoice {
  id: string;
  label: string;
  outcomeText: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  moneyDelta?: number;
  healthDelta?: number;
  happinessDelta?: number;
  smartsDelta?: number;
  looksDelta?: number;
  karmaDelta?: number;
  streetCredDelta?: number;
  reputationDelta?: number;
  copRisk?: number;
  copReason?: string;
  startFight?: {
    reason: string;
    opponentName: string;
    opponentRole: string;
    hp: number;
    minDmg: number;
    maxDmg: number;
    cashDrop: number;
  };
  unlockScout?: boolean;
  giveCrushBonus?: boolean;
}

export interface LocationInteractionDef {
  id: string;
  zone: LocationZoneId;
  title: string;
  npcName: string;
  npcRace: 'Black' | 'Coloured' | 'White' | 'Indian' | 'Asian';
  npcGender: Gender;
  npcRole: string;
  prompt: string;
  minAge: number;
  choices: LocationInteractionChoice[];
}

export const LOCATION_META: Record<LocationZoneId, { label: string; emoji: string; subtitle: string }> = {
  stadium: { label: 'Football / Stadium', emoji: '⚽', subtitle: 'Loftus, FNB & local pitches' },
  mall: { label: 'Shopping Mall', emoji: '🏬', subtitle: 'Menlyn, Sandton City & Mall of Africa' },
  kfc: { label: 'KFC / Food Place', emoji: '🍗', subtitle: 'KFC, Nando’s & local kota spots' },
  street: { label: 'On the Street', emoji: '🛣️', subtitle: 'Taxi ranks, sidewalks & corners' },
  cinema: { label: 'At Cinema', emoji: '🎬', subtitle: 'Popcorn queues & dark theatres' },
  work: { label: 'At Work', emoji: '💼', subtitle: 'Bosses, co-workers & shift drama' },
  home: { label: 'At Home', emoji: '🏠', subtitle: 'Family, neighbours & yard visits' },
  random: { label: 'Around Town', emoji: '🎲', subtitle: 'Unexpected Mzansi encounters' },
};

interface CompactLocSpec {
  id: string;
  zone: LocationZoneId;
  title: string;
  npcName: string;
  npcRace: 'Black' | 'Coloured' | 'White' | 'Indian' | 'Asian';
  npcGender: Gender;
  npcRole: string;
  prompt: string;
  minAge?: number;
  c1: Omit<LocationInteractionChoice, 'id'>;
  c2: Omit<LocationInteractionChoice, 'id'>;
  c3?: Omit<LocationInteractionChoice, 'id'>;
}

function expandSpec(s: CompactLocSpec): LocationInteractionDef {
  const choices: LocationInteractionChoice[] = [
    { id: 'c1', ...s.c1 },
    { id: 'c2', ...s.c2 },
  ];
  if (s.c3) choices.push({ id: 'c3', ...s.c3 });
  return {
    id: s.id,
    zone: s.zone,
    title: s.title,
    npcName: s.npcName,
    npcRace: s.npcRace,
    npcGender: s.npcGender,
    npcRole: s.npcRole,
    prompt: s.prompt,
    minAge: s.minAge ?? 6,
    choices,
  };
}

const COMPACT_SPECS: CompactLocSpec[] = [
  // ======================== 1. STADIUM / FOOTBALL (20) ========================
  {
    id: 'st_1', zone: 'stadium', title: 'Rival Fan Wants Smoke',
    npcName: 'Bongani M', npcRace: 'Black', npcGender: 'Male', npcRole: 'Rival Supporter',
    prompt: 'A loud rival fan in a red jersey blocks your row shouting "Your team is trash, move!"',
    c1: { label: 'Stand your ground & swing 👊', outcomeText: 'It escalated into a stand-up brawl right behind the grandstand!', tone: 'bad', streetCredDelta: 8, startFight: { reason: 'Stadium rival clash', opponentName: 'Bongani', opponentRole: 'Rival Fan', hp: 105, minDmg: 10, maxDmg: 18, cashDrop: 350 } },
    c2: { label: 'Offer a fist bump & banter back 😂', outcomeText: 'He laughed hard and bought you a stadium boerie roll!', tone: 'good', happinessDelta: 12, reputationDelta: 5, karmaDelta: 6 },
    c3: { label: 'Move seats calmly 🚶', outcomeText: 'Avoided drama and watched the winning goal in peace.', tone: 'normal', happinessDelta: 4, smartsDelta: 2 },
  },
  {
    id: 'st_2', zone: 'stadium', title: 'Old Primary School Mate',
    npcName: 'Keegan Davids', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Old Classmate',
    prompt: 'You spot your old school desk mate selling cold drinks near Gate 4!',
    c1: { label: 'Buy two drinks & catch up (-R60)', outcomeText: 'Reconnected properly and shared throwback stories (+15 Happiness)!', tone: 'good', moneyDelta: -60, happinessDelta: 15, karmaDelta: 6 },
    c2: { label: 'Pretend not to notice 👀', outcomeText: 'Awkward eye contact in the tunnel dampened the afternoon.', tone: 'bad', happinessDelta: -5, karmaDelta: -4 },
  },
  {
    id: 'st_3', zone: 'stadium', title: 'PSL Academy Scout Watching',
    npcName: 'Coach Riaan', npcRace: 'White', npcGender: 'Male', npcRole: 'Club Talent Scout',
    prompt: 'At the local pitch, a sharp-eyed PSL scout leans on the fence timing sprints!',
    c1: { label: 'Sprint flat-out & demand the ball ⚽', outcomeText: 'Scout scribbled your name down! "Good engine, laaitie!"', tone: 'milestone', healthDelta: 5, happinessDelta: 16, smartsDelta: 4, unlockScout: true },
    c2: { label: 'Try flashy stepovers to show off 🕺', outcomeText: 'Tripped over the ball right in front of him — rough look.', tone: 'bad', happinessDelta: -8, looksDelta: -2 },
    c3: { label: 'Shake his hand after & ask tips 🤝', outcomeText: 'Gave you solid conditioning advice (+6 Smarts, +5 Happiness).', tone: 'good', smartsDelta: 6, happinessDelta: 5 },
  },
  {
    id: 'st_4', zone: 'stadium', title: 'Drunk Fan Spills Beer',
    npcName: 'Uncle Sipho', npcRace: 'Black', npcGender: 'Male', npcRole: 'Tipsy Fan',
    prompt: 'A swaying fan trips over the concrete steps and splashes warm Castle Lite all over your sneakers!',
    c1: { label: 'Snap & shove him down 😡', outcomeText: 'Security spotted the shove and escorted you out early!', tone: 'bad', happinessDelta: -14, reputationDelta: -6, karmaDelta: -8 },
    c2: { label: 'Help him steady up safely 🤝', outcomeText: 'His embarrassed mates handed you R150 for sneaker cleaning!', tone: 'good', moneyDelta: 150, happinessDelta: 8, karmaDelta: 10 },
  },
  {
    id: 'st_5', zone: 'stadium', title: 'Cute Fan in Your Row',
    npcName: 'Amahle K', npcRace: 'Black', npcGender: 'Female', npcRole: 'Football Fan',
    prompt: 'A gorgeous supporter beside you cheers every pass and keeps smiling your way!',
    c1: { label: 'Start fun halftime banter & ask IG 📱', outcomeText: 'She laughed at your referee jokes and followed you right away!', tone: 'good', happinessDelta: 16, looksDelta: 4, giveCrushBonus: true },
    c2: { label: 'Stay glued quietly to your phone 😶', outcomeText: 'Missed your shot as she left at the 85th minute.', tone: 'normal', happinessDelta: -4 },
  },
  {
    id: 'st_6', zone: 'stadium', title: 'Dodgy Ticket Scalper',
    npcName: 'Bra T', npcRace: 'Black', npcGender: 'Male', npcRole: 'Gate Hustler',
    prompt: 'Outside the turnstiles, a guy whispers: "VIP paddock pass, only R120 cash, quick!"',
    c1: { label: 'Buy the cheap pass (-R120) 🎟️', outcomeText: 'Barcode flashed RED FAKE! Guard confiscated it — scammed!', tone: 'bad', moneyDelta: -120, happinessDelta: -12, smartsDelta: 3 },
    c2: { label: 'Buy official box-office ticket (-R200) ✅', outcomeText: 'Walked straight in smoothly with zero gate stress.', tone: 'good', moneyDelta: -200, happinessDelta: 10 },
    c3: { label: 'Report scalper to gate steward 🚨', outcomeText: 'Steward thanked you with a free matchday programme!', tone: 'good', karmaDelta: 8, reputationDelta: 5, happinessDelta: 6 },
  },
  {
    id: 'st_7', zone: 'stadium', title: 'Flying Match Ball',
    npcName: 'Ball Boy Kabelo', npcRace: 'Black', npcGender: 'Male', npcRole: 'Youth Ball Boy',
    prompt: 'A wild shot rockets into the stands right into your lap! A kid nearby reaches for it!',
    c1: { label: 'Gift the ball to the young kid ❤️', outcomeText: 'Whole section cheered and snapped photos of you! (+15 Karma, +12 Rep)', tone: 'milestone', karmaDelta: 15, reputationDelta: 12, happinessDelta: 14 },
    c2: { label: 'Stuff it under your jacket & bolt 🏃', outcomeText: 'Stewards tackled you by the exit! (+35% SAPS risk)', tone: 'bad', copRisk: 35, copReason: 'Stolen stadium match ball', happinessDelta: -10, karmaDelta: -12 },
  },
  {
    id: 'st_8', zone: 'stadium', title: 'Lost Wallet Under Bleachers',
    npcName: 'Johan V', npcRace: 'White', npcGender: 'Male', npcRole: 'Stadium Fan',
    prompt: 'You spot a thick brown leather wallet under seat B14 packed with R900 cash and an ID.',
    c1: { label: 'Return wallet to owner inside 🤝', outcomeText: 'Grateful Johan insisted on giving you a R250 thank-you reward!', tone: 'good', moneyDelta: 250, karmaDelta: 14, happinessDelta: 12 },
    c2: { label: 'Pocket the R900 & dump the ID 💸', outcomeText: 'Easy cash, though security cameras saw someone near B14.', tone: 'bad', moneyDelta: 900, karmaDelta: -18, streetCredDelta: 4, copRisk: 25, copReason: 'Wallet theft at stadium' },
  },
  {
    id: 'st_9', zone: 'stadium', title: 'Vuvuzela Blast in Your Ear',
    npcName: 'Thabo Z', npcRace: 'Black', npcGender: 'Male', npcRole: 'Vuvuzela Legend',
    prompt: 'Guy behind you blows a neon vuvuzela three centimetres from your ear for 10 minutes straight.',
    c1: { label: 'Snatch the vuvuzela & snap it 😤', outcomeText: 'He lost his mind and threw punches right over the seats!', tone: 'bad', startFight: { reason: 'Vuvuzela brawl', opponentName: 'Thabo Z', opponentRole: 'Loud Fan', hp: 95, minDmg: 9, maxDmg: 16, cashDrop: 200 } },
    c2: { label: 'Politely ask him to aim upward 🙂', outcomeText: 'He apologized and passed you extra biltong! (+8 Happiness)', tone: 'good', happinessDelta: 8, karmaDelta: 5 },
  },
  {
    id: 'st_10', zone: 'stadium', title: 'Halftime Penalty Challenge',
    npcName: 'MC DJ Sbu', npcRace: 'Black', npcGender: 'Male', npcRole: 'Stadium Host',
    prompt: 'The stadium announcer picks your seat for a halftime crossbar kick for R1,500!',
    c1: { label: 'Blast it top bins cleanly ⚽', outcomeText: 'DRILLED IT!! 40,000 fans roared as you pocketed R1,500!', tone: 'milestone', moneyDelta: 1500, happinessDelta: 20, reputationDelta: 10 },
    c2: { label: 'Sky it embarrassingly wide 😬', outcomeText: 'Whole stadium groaned "Aaaah!" as you jogged off red-faced.', tone: 'bad', happinessDelta: -10, looksDelta: -2 },
  },
  {
    id: 'st_11', zone: 'stadium', title: 'Floodlight Power Outage',
    npcName: 'Security Guard Pete', npcRace: 'White', npcGender: 'Male', npcRole: 'Gate Guard',
    prompt: 'Stage 6 cuts one stadium tower! Crowd starts surging toward dark exit stairs.',
    c1: { label: 'Guide elderly fan safely out 🔦', outcomeText: 'Helped an uncle safely to his car (+12 Karma, +10 Happiness).', tone: 'good', karmaDelta: 12, happinessDelta: 10, reputationDelta: 6 },
    c2: { label: 'Push blindly to beat traffic 🏃', outcomeText: 'Scraped your knee in the crush (-8 Health).', tone: 'bad', healthDelta: -8, happinessDelta: -6 },
  },
  {
    id: 'st_12', zone: 'stadium', title: 'Fake Jersey Vendor',
    npcName: 'Imran B', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Street Merchant',
    prompt: 'Vendor sells "official authentic" PSL jerseys outside for R150 instead of R999.',
    c1: { label: 'Buy one (-R150) 👕', outcomeText: 'Logo peeled off in first wash, still comfy for gym though (+4 Happy).', tone: 'normal', moneyDelta: -150, happinessDelta: 4 },
    c2: { label: 'Pass & save cash 💰', outcomeText: 'Saved your R150 wisely (+2 Smarts).', tone: 'good', smartsDelta: 2 },
  },
  {
    id: 'st_13', zone: 'stadium', title: 'Pickpocket Behind Gate 2',
    npcName: 'Slick Fingers', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Crowds Hustler',
    prompt: 'You feel a hand sliding toward your back pocket during the post-match bottleneck!',
    c1: { label: 'Spin & catch his wrist fast 💪', outcomeText: 'Scared him off and saved your wallet (+8 Street Cred)!', tone: 'good', streetCredDelta: 8, happinessDelta: 8 },
    c2: { label: 'Ignore the bump in the crowd 📱', outcomeText: 'Checked outside — R300 missing from your pocket! Eish!', tone: 'bad', moneyDelta: -300, happinessDelta: -12 },
  },
  {
    id: 'st_14', zone: 'stadium', title: 'Free Scarf Giveaway',
    npcName: 'Vodacom Promo Girl', npcRace: 'Indian', npcGender: 'Female', npcRole: 'Brand Ambassador',
    prompt: 'Sponsor crew is tossing limited scarves into the cheering crowd.',
    c1: { label: 'Leap high & grab one 🙌', outcomeText: 'Snagged a crisp scarf and got featured on TV screen (+10 Happy)!', tone: 'good', happinessDelta: 10, looksDelta: 2 },
    c2: { label: 'Let smaller kids catch it 😊', outcomeText: 'Promo rep noticed your kindness and handed you a spare cap!', tone: 'good', karmaDelta: 8, happinessDelta: 9 },
  },
  {
    id: 'st_15', zone: 'stadium', title: 'Post-Match Taxi Scramble',
    npcName: 'Rank Marshal Jabu', npcRace: 'Black', npcGender: 'Male', npcRole: 'Taxi Marshal',
    prompt: 'Two last taxis to town are filling fast while rain starts pouring down.',
    c1: { label: 'Slip marshal R40 for front seat 💸', outcomeText: 'Dry, comfy ride home skipping the storm!', tone: 'normal', moneyDelta: -40, happinessDelta: 6 },
    c2: { label: 'Wait in rain to save cash 🌧️', outcomeText: 'Soaked to the bone — caught a mild chill (-6 Health).', tone: 'bad', healthDelta: -6, happinessDelta: -6 },
  },
  {
    id: 'st_16', zone: 'stadium', title: 'Fan Chants Go Viral',
    npcName: 'TikToker Kayle', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Creator',
    prompt: 'Creator points his camera at you mid-goal celebration asking for a live prediction!',
    c1: { label: 'Drop hilarious Mzansi commentary 🎤', outcomeText: 'Clip hit 80k views! People tagged you all week (+10 Rep)!', tone: 'milestone', reputationDelta: 10, happinessDelta: 12 },
    c2: { label: 'Shy away covering face 🙈', outcomeText: 'Clip moved right past you.', tone: 'normal', happinessDelta: 2 },
  },
  {
    id: 'st_17', zone: 'stadium', title: 'Aggressive Coach at 5-a-Side',
    npcName: 'Coach Dladla', npcRace: 'Black', npcGender: 'Male', npcRole: 'Amateur Coach',
    prompt: 'During a local 5-a-side match, opposing coach screams curses at your teammates.',
    c1: { label: 'Answer with a brace of goals ⚽🔥', outcomeText: 'Scored twice cleanly and silenced his whole bench (+12 Happy)!', tone: 'milestone', happinessDelta: 12, healthDelta: 4, reputationDelta: 6 },
    c2: { label: 'Argue on the touchline 🗣️', outcomeText: 'Referee flashed you a red card — early shower!', tone: 'bad', happinessDelta: -8, streetCredDelta: 3 },
  },
  {
    id: 'st_18', zone: 'stadium', title: 'Hungry Kid Outside Turnstiles',
    npcName: 'Little Musa', npcRace: 'Black', npcGender: 'Male', npcRole: 'Local Kid',
    prompt: 'A skinny boy watches fans enter with longing eyes outside Gate 7.',
    c1: { label: 'Buy him a pie & juice (-R55) 🥧', outcomeText: 'His smile made your whole week (+15 Karma, +14 Happiness).', tone: 'good', moneyDelta: -55, karmaDelta: 15, happinessDelta: 14 },
    c2: { label: 'Keep walking past 🚶', outcomeText: 'Felt a sting of guilt watching the kickoff.', tone: 'bad', karmaDelta: -8, happinessDelta: -5 },
  },
  {
    id: 'st_19', zone: 'stadium', title: 'Corner Bet with Stranger',
    npcName: 'Punter Dev', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Row Neighbour',
    prompt: 'Man beside you bets R200 that the next free-kick goes in.',
    c1: { label: 'Take his bet (-/+R200) 🎲', outcomeText: 'Keeper tipped it onto the bar! You collected R200 crisp!', tone: 'good', moneyDelta: 200, happinessDelta: 10 },
    c2: { label: 'Decline gambling politely 🙅', outcomeText: 'Kept your money safe while enjoying the football.', tone: 'normal', smartsDelta: 3 },
  },
  {
    id: 'st_20', zone: 'stadium', title: 'Pitch Invader Runs Past',
    npcName: 'Crazy Fan Zee', npcRace: 'Black', npcGender: 'Male', npcRole: 'Streaker',
    prompt: 'A wild fan hops the fence dashing straight past your corner flag!',
    c1: { label: 'Cheer him on loudly 😂', outcomeText: 'Crowd roared laughing before stewards caught him (+8 Happy).', tone: 'good', happinessDelta: 8 },
    c2: { label: 'Trip him up for stewards 🦶', outcomeText: 'Stewards cheered, though his mates threw boos your way.', tone: 'normal', reputationDelta: 3, karmaDelta: 2 },
  },

  // ======================== 2. MALL (20) ========================
  {
    id: 'ml_1', zone: 'mall', title: 'Homeless Man Outside Entrance',
    npcName: 'Baba Elias', npcRace: 'Black', npcGender: 'Male', npcRole: 'Homeless Elder',
    prompt: 'Homeless man outside Checkers: "Brother, I’m hungry, please help anything..."',
    c1: { label: 'Give R20 cash 💵', outcomeText: 'He blessed your path warmly (+10 Happiness, +10 Karma).', tone: 'good', moneyDelta: -20, happinessDelta: 10, karmaDelta: 10 },
    c2: { label: 'Buy him hot food (-R50) 🍲', outcomeText: 'Tears in his eyes — warm meal filled his whole day (+15 Happy, +15 Karma)!', tone: 'milestone', moneyDelta: -50, happinessDelta: 15, karmaDelta: 15 },
    c3: { label: 'Ignore & step right past 😒', outcomeText: 'He muttered a bitter curse behind you (-5 Happiness, -10 Karma).', tone: 'bad', happinessDelta: -5, karmaDelta: -10 },
  },
  {
    id: 'ml_2', zone: 'mall', title: 'Mall Security Accuses You',
    npcName: 'Guard Mthembu', npcRace: 'Black', npcGender: 'Male', npcRole: 'Mall Security',
    prompt: 'Store alarm beeps as you exit Sportscene! Guard grabs your bag: "Empty your pockets NOW!"',
    c1: { label: 'Show receipt calmly & check tag 🧾', outcomeText: 'Cashier forgot the security tag — guard apologized deeply (+6 Rep)!', tone: 'good', reputationDelta: 6, smartsDelta: 3, happinessDelta: 4 },
    c2: { label: 'Push his arm off & curse him 🤬', outcomeText: 'Mall guards pinned you down and called SAPS!', tone: 'bad', happinessDelta: -14, healthDelta: -8, copRisk: 60, copReason: 'Mall altercation with security' },
  },
  {
    id: 'ml_3', zone: 'mall', title: 'Pickpocket by Escalator',
    npcName: 'Smooth Jay', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Mall Pickpocket',
    prompt: 'Crowded Saturday escalator — someone unzips the front pocket of your backpack!',
    c1: { label: 'Whip around & confront him 👊', outcomeText: 'He panicked and swung a wild punch!', tone: 'bad', startFight: { reason: 'Caught a mall pickpocket', opponentName: 'Smooth Jay', opponentRole: 'Pickpocket', hp: 90, minDmg: 8, maxDmg: 15, cashDrop: 450 } },
    c2: { label: 'Shout "THIEF!" loudly 📣', outcomeText: 'He dropped your phone and bolted out the parking exit!', tone: 'good', reputationDelta: 8, streetCredDelta: 4, happinessDelta: 6 },
  },
  {
    id: 'ml_4', zone: 'mall', title: 'Old High School Teacher',
    npcName: 'Mrs. Pretorius', npcRace: 'White', npcGender: 'Female', npcRole: 'Retired Teacher',
    prompt: 'Your old Maths teacher struggles carrying four heavy Woolies bags to her car!',
    c1: { label: 'Carry all bags to her boot 🤝', outcomeText: 'She hugged you and slipped R100 "for cool drink"! (+14 Karma)', tone: 'good', moneyDelta: 100, karmaDelta: 14, happinessDelta: 12 },
    c2: { label: 'Wave quickly & duck into Edgars 😅', outcomeText: 'Saved 5 minutes, felt slightly guilty.', tone: 'normal', karmaDelta: -4 },
  },
  {
    id: 'ml_5', zone: 'mall', title: 'Local Celebrity in Food Court',
    npcName: 'DJ Focalistic Lookalike', npcRace: 'Black', npcGender: 'Male', npcRole: 'SA Music Star',
    prompt: 'A famous Amapiano star walks past Nando’s wearing iced-out sunglasses!',
    c1: { label: 'Ask politely for a quick selfie 📸', outcomeText: 'Cool guy posed happily! Your followers loved it (+12 Rep, +12 Happy)!', tone: 'good', reputationDelta: 12, happinessDelta: 12 },
    c2: { label: 'Beg him for R500 on camera 😬', outcomeText: 'Security waved you back awkwardly — cringey moment.', tone: 'bad', reputationDelta: -6, happinessDelta: -8 },
  },
  {
    id: 'ml_6', zone: 'mall', title: 'Cousin Shopping Spree',
    npcName: 'Cousin Lerato', npcRace: 'Black', npcGender: 'Female', npcRole: 'Cousin',
    prompt: 'Your cousin waves excitedly from Zara holding two tops: "Cuz, I’m R150 short! Help me out?"',
    c1: { label: 'Spot her R150 happily 💸', outcomeText: 'She promised to hype you up at Sunday family lunch (+10 Karma)!', tone: 'good', moneyDelta: -150, karmaDelta: 10, happinessDelta: 8 },
    c2: { label: 'Tell her you’re budgeting strictly 🙅', outcomeText: 'She rolled her eyes, though your bank stayed intact (+3 Smarts).', tone: 'normal', smartsDelta: 3, karmaDelta: -2 },
  },
  {
    id: 'ml_7', zone: 'mall', title: 'Aggressive Perfume Kiosk Guy',
    npcName: 'Tariq S', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Kiosk Salesman',
    prompt: 'Salesman jumps in front spraying cologne without asking: "My friend, special deal R400!"',
    c1: { label: 'Buy the knockoff bottle (-R400) 🤦', outcomeText: 'Smelled like dish soap by lunchtime — got finessed!', tone: 'bad', moneyDelta: -400, happinessDelta: -8 },
    c2: { label: 'Walk past with confident "Sharp!" 😎', outcomeText: 'Dodged the mall trap cleanly (+4 Smarts).', tone: 'good', smartsDelta: 4, happinessDelta: 4 },
  },
  {
    id: 'ml_8', zone: 'mall', title: 'Crying Lost Toddler',
    npcName: 'Little Amy', npcRace: 'White', npcGender: 'Female', npcRole: 'Lost Child',
    prompt: 'A tiny toddler cries alone beside the indoor fountain looking for her mom.',
    c1: { label: 'Stay with her & call centre desk 📞', outcomeText: 'Mom arrived in tears of joy and thanked you endlessly (+18 Karma)!', tone: 'milestone', karmaDelta: 18, reputationDelta: 10, happinessDelta: 15 },
    c2: { label: 'Assume someone else will handle it 🚶', outcomeText: 'Felt terrible walking away from a crying kid.', tone: 'bad', karmaDelta: -14, happinessDelta: -10 },
  },
  {
    id: 'ml_9', zone: 'mall', title: 'Shady Phone Repair Stand',
    npcName: 'Technician Wei', npcRace: 'Asian', npcGender: 'Male', npcRole: 'Repair Tech',
    prompt: 'Your screen has a hairline crack. Tech offers "original glass" for R350.',
    c1: { label: 'Fix screen (-R350) 📱', outcomeText: 'Crystal-clear screen again! Looks super sharp (+6 Happy, +2 Looks).', tone: 'good', moneyDelta: -350, happinessDelta: 6, looksDelta: 2 },
    c2: { label: 'Leave cracked & save R350 💰', outcomeText: 'Kept your money in pocket.', tone: 'normal', smartsDelta: 2 },
  },
  {
    id: 'ml_10', zone: 'mall', title: 'Ex Walks Past Hand-in-Hand',
    npcName: 'Ex & New Bae', npcRace: 'Black', npcGender: 'Female', npcRole: 'Ex-Partner',
    prompt: 'Right by Woolworths you bump directly into an ex flexing with someone new.',
    c1: { label: 'Smile smoothly & keep glowing 😎', outcomeText: 'Unbothered elegance! Looks & confidence boosted (+8 Looks, +6 Happy).', tone: 'good', looksDelta: 8, happinessDelta: 6 },
    c2: { label: 'Cause a loud scene by the doors 😭', outcomeText: 'Mall shoppers filmed the meltdown — reputation tanked!', tone: 'bad', reputationDelta: -12, happinessDelta: -14 },
  },
  {
    id: 'ml_11', zone: 'mall', title: 'Fake Charity Clipboard Scam',
    npcName: 'Scammer Neo', npcRace: 'Black', npcGender: 'Male', npcRole: 'Fake Collector',
    prompt: 'Guy in a dirty vest waves a handwritten form: "R100 cash donation for orphan dogs."',
    c1: { label: 'Spot fake ID & decline politely 🧠', outcomeText: 'Saw his crooked badge instantly — smart move (+6 Smarts)!', tone: 'good', smartsDelta: 6 },
    c2: { label: 'Hand over R100 blindly 💸', outcomeText: 'Saw him buying cigarettes outside 5 minutes later — scammed!', tone: 'bad', moneyDelta: -100, happinessDelta: -6 },
  },
  {
    id: 'ml_12', zone: 'mall', title: 'Sneaker Drop Queue',
    npcName: 'Sneakerhead Chad', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Reseller',
    prompt: 'Limited Nike Dunks just dropped! Chad offers to pay you R300 to hold his spot for 20 mins.',
    c1: { label: 'Hold the spot cleanly (+R300) 👟', outcomeText: 'Easy R300 in 20 minutes while scrolling TikTok!', tone: 'good', moneyDelta: 300, happinessDelta: 8 },
    c2: { label: 'Pass, got places to be 🏃', outcomeText: 'Saved your afternoon.', tone: 'normal', happinessDelta: 2 },
  },
  {
    id: 'ml_13', zone: 'mall', title: 'Mall Parking Guard Helps',
    npcName: 'Uncle Piet', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Car Guard',
    prompt: 'Car guard kept watch over your spot through pouring rain.',
    c1: { label: 'Tip him R30 warmly 💰', outcomeText: 'He beamed brightly and wished you blessings (+8 Karma, +6 Happy).', tone: 'good', moneyDelta: -30, karmaDelta: 8, happinessDelta: 6 },
    c2: { label: 'Drive off fast pretending not to see 🚗', outcomeText: 'Left him standing in the rain (-6 Karma).', tone: 'bad', karmaDelta: -6, happinessDelta: -2 },
  },
  {
    id: 'ml_14', zone: 'mall', title: 'Slippery Wet Mall Tiles',
    npcName: 'Cleaner Mama Joyce', npcRace: 'Black', npcGender: 'Female', npcRole: 'Mall Cleaner',
    prompt: 'Freshly mopped floor has no yellow cone yet and a pensioner is walking right toward it!',
    c1: { label: 'Warn the gogo & steady her arm ❤️', outcomeText: 'Saved her from a nasty fall! Cleaner thanked you (+12 Karma).', tone: 'good', karmaDelta: 12, happinessDelta: 10 },
    c2: { label: 'Watch scrolling on your phone 📱', outcomeText: 'She slipped hard right beside you — awful scene.', tone: 'bad', karmaDelta: -10, happinessDelta: -8 },
  },
  {
    id: 'ml_15', zone: 'mall', title: 'Spin-to-Win Mall Stand',
    npcName: 'Promo Host Priya', npcRace: 'Indian', npcGender: 'Female', npcRole: 'Event Host',
    prompt: 'R50 entry for a mall electronics raffle wheel!',
    c1: { label: 'Spin the wheel (-R50) 🎡', outcomeText: 'Landed on R250 Takealot voucher! Net +R200 win!', tone: 'good', moneyDelta: 200, happinessDelta: 10 },
    c2: { label: 'Skip it & grab a R30 coffee ☕', outcomeText: 'Warm cappuccino hit the spot.', tone: 'normal', moneyDelta: -30, happinessDelta: 5 },
  },
  {
    id: 'ml_16', zone: 'mall', title: 'Rude Shopper Berates Cashier',
    npcName: 'Karen van Tonder', npcRace: 'White', npcGender: 'Female', npcRole: 'Angry Customer',
    prompt: 'Woman behind you screams at a tired teenage cashier over a R2 coupon.',
    c1: { label: 'Defend the cashier firmly 🗣️', outcomeText: 'Queue clapped! Cashier slipped an extra chocolate in your bag (+12 Karma).', tone: 'milestone', karmaDelta: 12, reputationDelta: 8, happinessDelta: 12 },
    c2: { label: 'Keep quiet & pay fast 😐', outcomeText: 'Got out quickly without drama.', tone: 'normal', happinessDelta: -2 },
  },
  {
    id: 'ml_17', zone: 'mall', title: 'Free Barber Trial Cut',
    npcName: 'Barber Junior', npcRace: 'Black', npcGender: 'Male', npcRole: 'Stylist',
    prompt: 'New upscale mall barbershop offers a promo trim for R80.',
    c1: { label: 'Get fresh fade / styling (-R80) 💈', outcomeText: 'Looking crisp!! (+10 Looks, +8 Happiness).', tone: 'good', moneyDelta: -80, looksDelta: 10, happinessDelta: 8 },
    c2: { label: 'Skip for another day 🚶', outcomeText: 'Kept R80 in pocket.', tone: 'normal' },
  },
  {
    id: 'ml_18', zone: 'mall', title: 'Dropped Banknote by ATM',
    npcName: 'Rushed Businessman', npcRace: 'White', npcGender: 'Male', npcRole: 'Stranger',
    prompt: 'Man ahead of you at FNB ATM drops a crisp R200 note walking away.',
    c1: { label: 'Call him back & return R200 🤝', outcomeText: 'He shook your hand saying honesty still lives (+12 Karma, +8 Rep)!', tone: 'good', karmaDelta: 12, reputationDelta: 8, happinessDelta: 10 },
    c2: { label: 'Step on it & pocket R200 💸', outcomeText: 'Free R200 in your pocket, though your conscience twitched.', tone: 'normal', moneyDelta: 200, karmaDelta: -10 },
  },
  {
    id: 'ml_19', zone: 'mall', title: 'Streetball Arcade Challenge',
    npcName: 'Arcade Champ Lin', npcRace: 'Asian', npcGender: 'Male', npcRole: 'Gamer',
    prompt: 'Arcade basketball champ challenges you for R100 side bet!',
    c1: { label: 'Drain shots & take the challenge (-R100) 🏀', outcomeText: 'Beat his high score by 4 points! Won R250!', tone: 'good', moneyDelta: 150, happinessDelta: 12 },
    c2: { label: 'Watch him play & cheer 👏', outcomeText: 'Good vibes (+4 Happiness).', tone: 'normal', happinessDelta: 4 },
  },
  {
    id: 'ml_20', zone: 'mall', title: 'ATM Skimmer Warning',
    npcName: 'Nervous Grandpa', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Elderly Shopper',
    prompt: 'Two dodgy guys hover right behind an elderly man’s shoulder at the ATM.',
    c1: { label: 'Stand beside grandpa & scare them off 🛡️', outcomeText: 'They backed away instantly! Grandpa gave you R100 blessings!', tone: 'milestone', moneyDelta: 100, karmaDelta: 15, streetCredDelta: 5, happinessDelta: 12 },
    c2: { label: 'Keep walking past 🚶', outcomeText: 'Heard shouting 2 minutes later — rough feeling.', tone: 'bad', karmaDelta: -10, happinessDelta: -6 },
  },

  // ======================== 3. KFC / FOOD PLACE (20) ========================
  {
    id: 'kf_1', zone: 'kfc', title: 'Queue Jumper Cuts You',
    npcName: 'Biggie T', npcRace: 'Black', npcGender: 'Male', npcRole: 'Queue Cutter',
    prompt: 'Friday lunch rush at KFC — a bulky guy barges right in front of you at the till!',
    c1: { label: 'Tell him sharply "Back of the line!" 🗣️', outcomeText: 'He cursed and shoved your chest!', tone: 'bad', streetCredDelta: 5, startFight: { reason: 'KFC queue clash', opponentName: 'Biggie T', opponentRole: 'Queue Jumper', hp: 110, minDmg: 10, maxDmg: 18, cashDrop: 300 } },
    c2: { label: 'Let him go & buy Streetwise 2 calmly (-R55) 🍗', outcomeText: 'Still ate hot wings without ruining your Friday.', tone: 'normal', moneyDelta: -55, happinessDelta: 5 },
  },
  {
    id: 'kf_2', zone: 'kfc', title: 'Old Friend Covers Your Meal',
    npcName: 'Sipho Nkosi', npcRace: 'Black', npcGender: 'Male', npcRole: 'Good Friend',
    prompt: 'Your friend steps up at Nando’s counter: "Put my friend’s quarter-chicken on my card!"',
    c1: { label: 'Thank him & enjoy free flame-grilled 🍗', outcomeText: 'Free meal + great laughs (+14 Happiness, +4 Health)!', tone: 'good', happinessDelta: 14, healthDelta: 4 },
    c2: { label: 'Buy him dessert back (-R40) 🍦', outcomeText: 'True Mzansi friendship! (+10 Karma, +12 Happiness).', tone: 'good', moneyDelta: -40, karmaDelta: 10, happinessDelta: 12 },
  },
  {
    id: 'kf_3', zone: 'kfc', title: 'Hungry Stranger Asks for Chips',
    npcName: 'Themba', npcRace: 'Black', npcGender: 'Male', npcRole: 'Homeless Man',
    prompt: 'Outside KFC drive-thru, a man asks gently: "Just small chips or wings, please..."',
    c1: { label: 'Buy him a full Streetwise meal (-R65) ❤️', outcomeText: 'Pure gratitude! (+15 Karma, +14 Happiness).', tone: 'milestone', moneyDelta: -65, karmaDelta: 15, happinessDelta: 14 },
    c2: { label: 'Share half your chips free 🍟', outcomeText: 'Kind gesture brightened both your days (+10 Karma).', tone: 'good', karmaDelta: 10, happinessDelta: 8 },
    c3: { label: 'Roll up window / walk away 😒', outcomeText: 'Eat alone feeling cold inside (-8 Karma).', tone: 'bad', karmaDelta: -8, happinessDelta: -4 },
  },
  {
    id: 'kf_4', zone: 'kfc', title: 'Girl Drops Her iPhone',
    npcName: 'Zanele M', npcRace: 'Black', npcGender: 'Female', npcRole: 'Customer',
    prompt: 'A pretty girl carrying two trays drops her iPhone sliding under your booth!',
    c1: { label: 'Pick it up & hand it back with a smile 📱', outcomeText: 'She blushed saying you’re a lifesaver and asked your name!', tone: 'good', happinessDelta: 14, karmaDelta: 8, giveCrushBonus: true },
    c2: { label: 'Hide it in your hoodie silently 🥷', outcomeText: 'Find My iPhone alarm rang loudly — crowd busted you!', tone: 'bad', karmaDelta: -20, reputationDelta: -15, copRisk: 55, copReason: 'Attempted phone theft at KFC' },
  },
  {
    id: 'kf_5', zone: 'kfc', title: 'Cashier Gives Too Much Change',
    npcName: 'Cashier Kayla', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'KFC Cashier',
    prompt: 'Exhausted cashier accidentally hands you R200 change instead of R20!',
    c1: { label: 'Return the extra R180 honestly 🙏', outcomeText: 'She nearly cried — said her boss deducts shortages from pay! (+15 Karma)', tone: 'milestone', karmaDelta: 15, happinessDelta: 12 },
    c2: { label: 'Pocket the R180 silently 💸', outcomeText: 'Quick cash, knowing she had to cover the till (-12 Karma).', tone: 'normal', moneyDelta: 180, karmaDelta: -12 },
  },
  {
    id: 'kf_6', zone: 'kfc', title: 'Mr D Rider Tip Dilemma',
    npcName: 'Rider Samuel', npcRace: 'Black', npcGender: 'Male', npcRole: 'Scooter Rider',
    prompt: 'Delivery scooter arrived soaking wet in thunderstorm holding warm kotas.',
    c1: { label: 'Tip him R40 cash in hand 💸', outcomeText: 'He saluted gratefully (+10 Karma, +8 Happiness)!', tone: 'good', moneyDelta: -40, karmaDelta: 10, happinessDelta: 8 },
    c2: { label: 'Just grab food & shut door 🚪', outcomeText: 'Food’s hot, conscience a bit chilly.', tone: 'normal', karmaDelta: -4 },
  },
  {
    id: 'kf_7', zone: 'kfc', title: 'Spicy Peri-Peri Dare',
    npcName: 'Chilli King Ashwin', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Mate',
    prompt: 'Mates dare you to down extra-hot wings without touching water for R150!',
    c1: { label: 'Eat them all sweating bullets 🔥', outcomeText: 'Tears pouring, stomach burning (-4 Health), won R150 & glory!', tone: 'good', moneyDelta: 150, healthDelta: -4, happinessDelta: 12 },
    c2: { label: 'Order mild lemon & herb politely 🍋', outcomeText: 'Saved your stomach and enjoyed lunch (+6 Health).', tone: 'normal', healthDelta: 6, happinessDelta: 4 },
  },
  {
    id: 'kf_8', zone: 'kfc', title: 'Wrong Order Swapped',
    npcName: 'Manager Hendricks', npcRace: 'White', npcGender: 'Male', npcRole: 'Shift Manager',
    prompt: 'You ordered a small burger (-R55) and got a massive family feast bucket by mistake!',
    c1: { label: 'Tell manager politely ✅', outcomeText: 'Impressed manager let you keep half + free milkshake!', tone: 'good', moneyDelta: -55, karmaDelta: 10, happinessDelta: 12 },
    c2: { label: 'Sprint to car eating wings 🚗', outcomeText: 'Feasted like royalty for R55 (+10 Happiness, -6 Karma)!', tone: 'normal', moneyDelta: -55, happinessDelta: 10, karmaDelta: -6 },
  },
  {
    id: 'kf_9', zone: 'kfc', title: 'Kota Shop Free Extra',
    npcName: 'Ausie Grace', npcRace: 'Black', npcGender: 'Female', npcRole: 'Kota Mama',
    prompt: 'Local kota mama recognizes you as a regular: "Extra Russian or cheese today?"',
    c1: { label: 'Take loaded kota & tip R20 (-R60) 🥪', outcomeText: 'Best kota in Gauteng!! (+12 Happiness, +4 Health).', tone: 'good', moneyDelta: -60, happinessDelta: 12, healthDelta: 4 },
    c2: { label: 'Just normal kota (-R40) 👍', outcomeText: 'Hit the spot cleanly.', tone: 'normal', moneyDelta: -40, happinessDelta: 7 },
  },
  {
    id: 'kf_10', zone: 'kfc', title: 'Rude Customer Yelling at Teen Staff',
    npcName: 'Loud Guy Piet', npcRace: 'White', npcGender: 'Male', npcRole: 'Customer',
    prompt: 'Guy slams counter screaming at a young trainee over cold chips.',
    c1: { label: 'Step up & tell him to chill 🛡️', outcomeText: 'He backed off muttering; staff cheered and upgraded your meal free!', tone: 'good', karmaDelta: 10, reputationDelta: 8, happinessDelta: 12 },
    c2: { label: 'Ignore & eat quietly 🍟', outcomeText: 'No trouble, felt bad for the kid.', tone: 'normal', happinessDelta: -2 },
  },
  {
    id: 'kf_11', zone: 'kfc', title: 'Street Kids Outside Drive-Thru',
    npcName: 'Street Kids', npcRace: 'Black', npcGender: 'Male', npcRole: 'Youth',
    prompt: 'Three young kids wave gently near the drive-thru menu board.',
    c1: { label: 'Order 3 kiddies burgers (-R95) 🍔', outcomeText: 'They danced with joy! (+16 Karma, +14 Happiness).', tone: 'milestone', moneyDelta: -95, karmaDelta: 16, happinessDelta: 14 },
    c2: { label: 'Drive straight out 🚗', outcomeText: 'Saved R95, heavy conscience.', tone: 'normal', karmaDelta: -6 },
  },
  {
    id: 'kf_12', zone: 'kfc', title: 'Grease-Poisoned Takeaway',
    npcName: 'Dodgy Grill', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Late Night Vendor',
    prompt: '2am mystery fried chicken stand smells suspiciously funky for only R35.',
    c1: { label: 'Risk the R35 late-night snack 🍗', outcomeText: 'Brutal food poisoning by 4am! (-18 Health, -10 Happiness).', tone: 'bad', moneyDelta: -35, healthDelta: -18, happinessDelta: -10 },
    c2: { label: 'Skip it & drink water at home 💧', outcomeText: 'Smart health decision (+4 Health, +3 Smarts).', tone: 'good', healthDelta: 4, smartsDelta: 3 },
  },
  {
    id: 'kf_13', zone: 'kfc', title: 'Friend’s Birthday Braai Pack',
    npcName: 'Thandi N', npcRace: 'Black', npcGender: 'Female', npcRole: 'Friend',
    prompt: 'Bumped into friends picking up pap & wors packs for an impromptu braai.',
    c1: { label: 'Chip in R120 for chakalaka & drinks 🔥', outcomeText: 'Best Sunday afternoon vibes (+16 Happiness)!', tone: 'good', moneyDelta: -120, happinessDelta: 16, karmaDelta: 6 },
    c2: { label: 'Head home early 🏠', outcomeText: 'Quiet night in (+4 Health).', tone: 'normal', healthDelta: 4 },
  },
  {
    id: 'kf_14', zone: 'kfc', title: 'Missing Wallet at Till',
    npcName: 'Cashier Busi', npcRace: 'Black', npcGender: 'Female', npcRole: 'Cashier',
    prompt: 'Student in front of you counts coins awkwardly — R25 short for his meal.',
    c1: { label: 'Tap your card for his R25 💳', outcomeText: 'He thanked you endlessly calling you a real one (+10 Karma)!', tone: 'good', moneyDelta: -25, karmaDelta: 10, happinessDelta: 10 },
    c2: { label: 'Wait impatiently behind him ⏱️', outcomeText: 'He put his drink back looking embarrassed.', tone: 'normal', karmaDelta: -5 },
  },
  {
    id: 'kf_15', zone: 'kfc', title: 'TikTok Food Review Request',
    npcName: 'Creator Mieke', npcRace: 'White', npcGender: 'Female', npcRole: 'Food Vlogger',
    prompt: 'Food vlogger asks you to rate a new bunny chow live on camera!',
    c1: { label: 'Give hilarious honest 10/10 review 🎥', outcomeText: 'Video popped off! (+8 Rep, +10 Happiness).', tone: 'good', reputationDelta: 8, happinessDelta: 10 },
    c2: { label: 'Walk past awkwardly 😅', outcomeText: 'Avoided cameras.', tone: 'normal' },
  },
  {
    id: 'kf_16', zone: 'kfc', title: 'Table Left Clean or Messy',
    npcName: 'Cleaner Rose', npcRace: 'Black', npcGender: 'Female', npcRole: 'Cleaner',
    prompt: 'Busy rush — everyone else left trays piled high on tables.',
    c1: { label: 'Clear your tray neatly to bin 🗑️', outcomeText: 'Cleaner smiled warmly saying "God bless you" (+6 Karma).', tone: 'good', karmaDelta: 6, happinessDelta: 5 },
    c2: { label: 'Leave mess behind 🍔', outcomeText: 'Lazy move (-4 Karma).', tone: 'normal', karmaDelta: -4 },
  },
  {
    id: 'kf_17', zone: 'kfc', title: 'Ice-Cream Machine Actually Works',
    npcName: 'Till Guy Lunga', npcRace: 'Black', npcGender: 'Male', npcRole: 'Server',
    prompt: 'Rare miracle! The fast-food soft serve machine is actually working today!',
    c1: { label: 'Treat yourself to a cone (-R18) 🍦', outcomeText: 'Sweet victory (+8 Happiness)!', tone: 'good', moneyDelta: -18, happinessDelta: 8 },
    c2: { label: 'Stick to water 💪', outcomeText: 'Discipline! (+3 Health).', tone: 'normal', healthDelta: 3 },
  },
  {
    id: 'kf_18', zone: 'kfc', title: 'Stolen Bag Grab by Door',
    npcName: 'Snatcher Boeta', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Thief',
    prompt: 'Guy snatches an old lady’s handbag near the takeaway door and bolts!',
    c1: { label: 'Chase & tackle him outside 🏃', outcomeText: 'Tackled him down and returned the bag! Crowd cheered (+18 Karma, +10 Rep)!', tone: 'milestone', karmaDelta: 18, reputationDelta: 10, streetCredDelta: 8, healthDelta: -4 },
    c2: { label: 'Stay safe indoors 🚪', outcomeText: 'Avoided risk, watched him vanish down the alley.', tone: 'normal', karmaDelta: -6 },
  },
  {
    id: 'kf_19', zone: 'kfc', title: 'Boss Eating Nearby',
    npcName: 'Supervisor Mr. K', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Manager',
    prompt: 'You spot a tough local manager eating quietly in the corner booth.',
    c1: { label: 'Greet respectfully & pay his coffee (-R35) ☕', outcomeText: 'He remembered your polite manners (+8 Reputation, +4 Smarts)!', tone: 'good', moneyDelta: -35, reputationDelta: 8, smartsDelta: 4, happinessDelta: 6 },
    c2: { label: 'Duck low & sneak out 🙈', outcomeText: 'Left quietly.', tone: 'normal' },
  },
  {
    id: 'kf_20', zone: 'kfc', title: 'Extra Saucy Wing Slip',
    npcName: 'Waitress Nomsa', npcRace: 'Black', npcGender: 'Female', npcRole: 'Server',
    prompt: 'Waitress drops your spicy wings on the floor carrying too many plates.',
    c1: { label: 'Smile: "No stress, accidents happen!" 😊', outcomeText: 'Kitchen gave you fresh double wings free! (+10 Karma, +12 Happy).', tone: 'good', karmaDelta: 10, happinessDelta: 12 },
    c2: { label: 'Snap & demand manager immediately 😡', outcomeText: 'Got replacement wings cold after waiting 25 mins (-5 Karma).', tone: 'bad', karmaDelta: -5, happinessDelta: -8 },
  },

  // ======================== 4. STREET (22) ========================
  {
    id: 'sr_1', zone: 'street', title: 'Street Pastor Preaching Loudly',
    npcName: 'Pastor Dube', npcRace: 'Black', npcGender: 'Male', npcRole: 'Street Preacher',
    prompt: 'At the taxi rank, a passionate pastor prays aloud with a megaphone: "Turn from trouble!"',
    c1: { label: 'Drop R20 in basket & listen 🙏', outcomeText: 'Felt surprisingly peaceful (+10 Karma, +8 Happiness).', tone: 'good', moneyDelta: -20, karmaDelta: 10, happinessDelta: 8 },
    c2: { label: 'Crack a loud joke walking past 😂', outcomeText: 'Aunty nearby smacked your shoulder with her umbrella! (-6 Karma)', tone: 'bad', karmaDelta: -6, healthDelta: -2, happinessDelta: 2 },
  },
  {
    id: 'sr_2', zone: 'street', title: 'Gang Member Blocking Alley',
    npcName: 'Scarface Vusi', npcRace: 'Black', npcGender: 'Male', npcRole: 'Turf Lookout',
    prompt: 'Corner lookout narrows his eyes: "Pay R100 toll to cross my block, laaitie."',
    c1: { label: 'Refuse & square up 👊', outcomeText: 'He pulled his fists up!', tone: 'bad', streetCredDelta: 8, startFight: { reason: 'Corner toll confrontation', opponentName: 'Scarface Vusi', opponentRole: 'Gang Lookout', hp: 112, minDmg: 12, maxDmg: 20, cashDrop: 500 } },
    c2: { label: 'Pay R100 toll & walk on 💸', outcomeText: 'Wallet lighter, bruised pride (-10 Happiness).', tone: 'bad', moneyDelta: -100, happinessDelta: -10 },
    c3: { label: 'Take long detour around main road 🚶', outcomeText: 'Smart street instincts saved your skin (+4 Smarts).', tone: 'good', smartsDelta: 4 },
  },
  {
    id: 'sr_3', zone: 'street', title: 'Mad Man Shouting in Traffic',
    npcName: 'Madala Crazy', npcRace: 'Black', npcGender: 'Male', npcRole: 'Street Character',
    prompt: 'Wild man dancing in the middle of the road yells prophecies and swings a broomstick!',
    c1: { label: 'Gently coax him off the road safely 🤝', outcomeText: 'Drivers hooted in gratitude as you got him to the pavement (+14 Karma)!', tone: 'good', karmaDelta: 14, happinessDelta: 10 },
    c2: { label: 'Film him laughing for clout 📱', outcomeText: 'He chucked a plastic bottle hitting your forehead (-5 Health, -8 Karma)!', tone: 'bad', healthDelta: -5, karmaDelta: -8, happinessDelta: -4 },
  },
  {
    id: 'sr_4', zone: 'street', title: 'Sudden SAPS Roadblock',
    npcName: 'Constable Khosa', npcRace: 'Black', npcGender: 'Male', npcRole: 'SAPS Officer',
    prompt: 'Blue lights flash ahead — Metro & SAPS checking IDs and bags on the street!',
    c1: { label: 'Stand calm & greet officer politely 👮', outcomeText: 'Checked your pockets clean and waved you through (+4 Rep).', tone: 'good', reputationDelta: 4, smartsDelta: 2 },
    c2: { label: 'Sprint into side alley suspiciously 🏃', outcomeText: 'Cops immediately chased after you!', tone: 'bad', copRisk: 85, copReason: 'Fleeing SAPS street roadblock' },
  },
  {
    id: 'sr_5', zone: 'street', title: 'Homeless Boy Shivering',
    npcName: 'Young Sbu', npcRace: 'Black', npcGender: 'Male', npcRole: 'Street Kid',
    prompt: 'A barefoot street boy shivers outside the chemist in cold wind.',
    c1: { label: 'Give him your hoodie & R40 (-R40) 🧥', outcomeText: 'Warmest soul on the block! (+18 Karma, +15 Happiness).', tone: 'milestone', moneyDelta: -40, karmaDelta: 18, happinessDelta: 15 },
    c2: { label: 'Keep walking fast 🚶', outcomeText: 'Felt cold watching him huddle (-8 Karma).', tone: 'bad', karmaDelta: -8, happinessDelta: -5 },
  },
  {
    id: 'sr_6', zone: 'street', title: 'Lost Child by Busy Robots',
    npcName: 'Little Kamo', npcRace: 'Black', npcGender: 'Female', npcRole: 'Lost Kid',
    prompt: 'A frightened 6-year-old girl cries near a roaring intersection without a parent.',
    c1: { label: 'Walk her safely to nearby police van 🚓', outcomeText: 'Parents & SAPS thanked you like a hero (+20 Karma, +12 Rep)!', tone: 'milestone', karmaDelta: 20, reputationDelta: 12, happinessDelta: 16 },
    c2: { label: 'Ask passerby to watch her & leave 🏃', outcomeText: 'Worried all evening (-6 Karma).', tone: 'bad', karmaDelta: -6, happinessDelta: -6 },
  },
  {
    id: 'sr_7', zone: 'street', title: 'Scam "Sealed iPhone" Box',
    npcName: 'Hustler Carlos', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Street Scammer',
    prompt: 'Man whispers from a Corsa window: "iPhone 15 sealed box, urgent cash R800!"',
    c1: { label: 'Pay R800 cash fast 💸', outcomeText: 'Opened the box around corner — packed with soap & stones! SCAMMED!', tone: 'bad', moneyDelta: -800, happinessDelta: -18, smartsDelta: 4 },
    c2: { label: 'Laugh: "Show me the phone ON first!" 🧠', outcomeText: 'He sped off tyres screeching! Saved R800 (+6 Smarts)!', tone: 'good', smartsDelta: 6, streetCredDelta: 4 },
  },
  {
    id: 'sr_8', zone: 'street', title: 'Stray Dog Chasing You',
    npcName: 'Township Boerboel', npcRace: 'White', npcGender: 'Male', npcRole: 'Loose Guard Dog',
    prompt: 'Gate swings open and a massive barking dog charges right at your ankles!',
    c1: { label: 'Vault onto parked bakkie roof fast 🤸', outcomeText: 'Clean athletic leap! Owner locked the gate apologizing (+4 Health)!', tone: 'good', healthDelta: 4, happinessDelta: 6 },
    c2: { label: 'Turn & run tripping on curb 💥', outcomeText: 'Nipped your calf and bruised your ribs (-16 Health)!', tone: 'bad', healthDelta: -16, happinessDelta: -10 },
  },
  {
    id: 'sr_9', zone: 'street', title: 'Gogo Carrying Heavy Mealie Meal',
    npcName: 'Gogo Dlamini', npcRace: 'Black', npcGender: 'Female', npcRole: 'Neighbour Elder',
    prompt: 'Elderly gogo pauses sweating with a 12.5kg Iwisa bag two blocks from her gate.',
    c1: { label: 'Carry it to her kitchen table 💪', outcomeText: 'She poured cold Oros and blessed your future (+16 Karma, +12 Happy)!', tone: 'good', karmaDelta: 16, happinessDelta: 12, healthDelta: 3 },
    c2: { label: 'Wave politely & jog past 🏃', outcomeText: 'Saved 10 minutes (-4 Karma).', tone: 'normal', karmaDelta: -4 },
  },
  {
    id: 'sr_10', zone: 'street', title: 'Street Barber Under Gazebo',
    npcName: 'Tshepo Fadez', npcRace: 'Black', npcGender: 'Male', npcRole: 'Street Barber',
    prompt: 'Popular pavement barber calls out: "Sharp fade R50, ready in 10!"',
    c1: { label: 'Sit for crisp trim (-R50) ✂️', outcomeText: 'Lineup razor-sharp! (+8 Looks, +6 Happiness).', tone: 'good', moneyDelta: -50, looksDelta: 8, happinessDelta: 6 },
    c2: { label: 'Keep growing it out 💇', outcomeText: 'Saved your cash.', tone: 'normal' },
  },
  {
    id: 'sr_11', zone: 'street', title: 'Pothole Splash Zone',
    npcName: 'Speeding Quantum', npcRace: 'Black', npcGender: 'Male', npcRole: 'Taxi Driver',
    prompt: 'Massive rainy-season pothole sits right at the curb as a taxi flies toward it!',
    c1: { label: 'Jump back & warn nearby pedestrian 💨', outcomeText: 'Both stayed bone dry while mud erupted (+8 Karma)!', tone: 'good', karmaDelta: 8, happinessDelta: 8 },
    c2: { label: 'Keep staring at your texts 📱', outcomeText: 'Splash!! Dirty brown water head-to-toe (-10 Looks, -10 Happy)!', tone: 'bad', looksDelta: -10, happinessDelta: -10 },
  },
  {
    id: 'sr_12', zone: 'street', title: 'Broken Down Polo Driver',
    npcName: 'Pieter S', npcRace: 'White', npcGender: 'Male', npcRole: 'Stranded Driver',
    prompt: 'Student’s old Polo stalls at a busy green robot while taxis start hooting madly.',
    c1: { label: 'Help push car onto side verge 💪', outcomeText: 'Grateful Pieter eWalleted R150 thank-you (+14 Karma, +6 Health)!', tone: 'good', moneyDelta: 150, karmaDelta: 14, healthDelta: 6, happinessDelta: 10 },
    c2: { label: 'Walk past plugging earphones 🎧', outcomeText: 'Traffic stayed jammed behind you.', tone: 'normal', karmaDelta: -4 },
  },
  {
    id: 'sr_13', zone: 'street', title: 'Street Dice Hustlers',
    npcName: 'Dice Man K', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Gambler',
    prompt: 'Alley circle rolling dice for R100 notes! "Roll seven, double fast!"',
    c1: { label: 'Throw R100 into the circle 🎲', outcomeText: 'Rolled lucky 7! Grabbed R200 before dispersal!', tone: 'good', moneyDelta: 100, streetCredDelta: 4, happinessDelta: 8 },
    c2: { label: 'Walk away knowing house cheats 🧠', outcomeText: 'Smart street awareness (+4 Smarts).', tone: 'good', smartsDelta: 4 },
  },
  {
    id: 'sr_14', zone: 'street', title: 'Street Musician Singing Soulfully',
    npcName: 'Busker Lindiwe', npcRace: 'Black', npcGender: 'Female', npcRole: 'Guitarist',
    prompt: 'Girl with an acoustic guitar sings a breathtaking Miriam Makeba classic on the corner.',
    c1: { label: 'Tip R30 & clap along 🎶', outcomeText: 'Soul lifted immediately (+12 Happiness, +8 Karma)!', tone: 'good', moneyDelta: -30, happinessDelta: 12, karmaDelta: 8 },
    c2: { label: 'Listen briefly & move on 🚶', outcomeText: 'Nice 30 seconds (+3 Happiness).', tone: 'normal', happinessDelta: 3 },
  },
  {
    id: 'sr_15', zone: 'street', title: 'Fake Accident Insurance Hustle',
    npcName: 'Acting Guy Ben', npcRace: 'Black', npcGender: 'Male', npcRole: 'Con Artist',
    prompt: 'Guy fakes bumping your shoulder then clutches his knee demanding "R200 hospital cash!"',
    c1: { label: 'Point at the street CCTV camera 📹', outcomeText: 'He miraculously healed and sprinted off! (+8 Smarts, +5 Street Cred)', tone: 'good', smartsDelta: 8, streetCredDelta: 5 },
    c2: { label: 'Pay R200 to avoid drama 💸', outcomeText: 'Realized down the street he was totally fine — scammed!', tone: 'bad', moneyDelta: -200, happinessDelta: -10 },
  },
  {
    id: 'sr_16', zone: 'street', title: 'Taxi Rank Lost Backpack',
    npcName: 'Student Priya', npcRace: 'Indian', npcGender: 'Female', npcRole: 'Commuter',
    prompt: 'On a taxi rank bench sits a varsity backpack with textbooks and laptop.',
    c1: { label: 'Call number on sticker & wait 10m 📞', outcomeText: 'Tearful Priya hugged you and gave R200 coffee reward (+18 Karma)!', tone: 'milestone', moneyDelta: 200, karmaDelta: 18, happinessDelta: 14 },
    c2: { label: 'Sell laptop at pawn corner 💰', outcomeText: 'Dirty R900 cash — SAPS tracking laptop pings!', tone: 'bad', moneyDelta: 900, karmaDelta: -22, copRisk: 50, copReason: 'Stolen student laptop possession' },
  },
  {
    id: 'sr_17', zone: 'street', title: 'Neighbourhood Mango Tree',
    npcName: 'Auntie Ntombi', npcRace: 'Black', npcGender: 'Female', npcRole: 'Neighbour',
    prompt: 'Sweet ripe mangoes hang heavy over the fence as Auntie sweeps her gate.',
    c1: { label: 'Ask nicely for one 😊', outcomeText: 'She picked four huge ripe ones for you! (+10 Happiness, +4 Health)', tone: 'good', happinessDelta: 10, healthDelta: 4 },
    c2: { label: 'Snatch & bolt 🏃', outcomeText: 'Scraped your arm jumping the wall (-5 Health, -5 Karma).', tone: 'bad', healthDelta: -5, karmaDelta: -5 },
  },
  {
    id: 'sr_18', zone: 'street', title: 'Late-Night Walk Under Broken Streetlight',
    npcName: 'Two Shadows', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Night Stalkers',
    prompt: 'Streetlights are out during load shedding and two guys walk fast behind you.',
    c1: { label: 'Cross into bright 24hr petrol station ⛽', outcomeText: 'Smart street safety kept you 100% safe (+5 Smarts)!', tone: 'good', smartsDelta: 5, happinessDelta: 4 },
    c2: { label: 'Walk slowly wearing headphones 🎧', outcomeText: 'One lunged out grabbing at your jacket!', tone: 'bad', startFight: { reason: 'Night street ambush', opponentName: 'Street Mugger', opponentRole: 'Robber', hp: 100, minDmg: 10, maxDmg: 18, cashDrop: 380 } },
  },
  {
    id: 'sr_19', zone: 'street', title: 'Amapiano Street Dance Circle',
    npcName: 'Dancer Zola', npcRace: 'Black', npcGender: 'Female', npcRole: 'Street Dancer',
    prompt: 'Bluetooth speaker blasts heavy log drums outside the spaza — crowd calls you in!',
    c1: { label: 'Hit the cleanest Vosho & Pouncing Cat 🔥', outcomeText: 'Crowd went crazy! Phone cameras everywhere (+16 Happy, +8 Looks)!', tone: 'milestone', happinessDelta: 16, looksDelta: 8, reputationDelta: 6 },
    c2: { label: 'Clap from the side smiling 👏', outcomeText: 'Great vibes (+5 Happiness).', tone: 'normal', happinessDelta: 5 },
  },
  {
    id: 'sr_20', zone: 'street', title: 'Stray Puppy Stuck in Drain',
    npcName: 'Tiny Puppy', npcRace: 'White', npcGender: 'Male', npcRole: 'Stray Pup',
    prompt: 'Soft whimpers echo from a stormwater grate beside the pavement.',
    c1: { label: 'Lift grate & rescue the puppy 🐶', outcomeText: 'Neighbour adopted him immediately calling you an angel (+20 Karma)!', tone: 'milestone', karmaDelta: 20, happinessDelta: 16 },
    c2: { label: 'Walk on, late already 🚶', outcomeText: 'Couldn’t shake the sound all evening (-8 Karma).', tone: 'bad', karmaDelta: -8, happinessDelta: -6 },
  },
  {
    id: 'sr_21', zone: 'street', title: 'Fruit Cart Knocked Over',
    npcName: 'Mama Grace', npcRace: 'Black', npcGender: 'Female', npcRole: 'Street Hawker',
    prompt: 'Wind knocks a hawker’s crates of apples and bananas rolling into the street!',
    c1: { label: 'Help scoop every single fruit up 🍎', outcomeText: 'She blessed you with fresh bananas & warm thanks (+14 Karma)!', tone: 'good', karmaDelta: 14, healthDelta: 4, happinessDelta: 10 },
    c2: { label: 'Grab an apple while nobody looks 🍏', outcomeText: 'Petty move! Hawkers yelled at you (-12 Karma, -5 Rep).', tone: 'bad', karmaDelta: -12, reputationDelta: -5 },
  },
  {
    id: 'sr_22', zone: 'street', title: 'Fresh Vetkoek Morning Cart',
    npcName: 'Ouma Marie', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'Street Baker',
    prompt: 'Steam rises from fresh curried mince vetkoek at the bus stop (-R25).',
    c1: { label: 'Buy two hot vetkoek (-R25) 🥟', outcomeText: 'Pure morning comfort (+10 Happiness)!', tone: 'good', moneyDelta: -25, happinessDelta: 10 },
    c2: { label: 'Skip breakfast 🚶', outcomeText: 'Stomach growled till noon (-2 Health).', tone: 'normal', healthDelta: -2 },
  },

  // ======================== 5. CINEMA (16) ========================
  {
    id: 'cn_1', zone: 'cinema', title: 'Loud Phone Talker in Row G',
    npcName: 'Loud Guy Kgosi', npcRace: 'Black', npcGender: 'Male', npcRole: 'Cinema Pest',
    prompt: 'During the quietest cliffhanger scene, guy ahead answers FaceTime on full speaker!',
    c1: { label: 'Shush him firmly & slap seat back 😤', outcomeText: 'He jumped up furious throwing hands in the aisle!', tone: 'bad', startFight: { reason: 'Cinema phone fight', opponentName: 'Kgosi', opponentRole: 'Loud Movie-Goer', hp: 98, minDmg: 9, maxDmg: 16, cashDrop: 250 } },
    c2: { label: 'Fetch usher quietly from exit 🎟️', outcomeText: 'Usher kicked him out and handed you a free popcorn voucher!', tone: 'good', happinessDelta: 12, smartsDelta: 4 },
    c3: { label: 'Move down 3 rows calmly 💺', outcomeText: 'Finished the movie comfortably.', tone: 'normal', happinessDelta: 4 },
  },
  {
    id: 'cn_2', zone: 'cinema', title: 'Popcorn Avalanche',
    npcName: 'Clumsy Megan', npcRace: 'White', npcGender: 'Female', npcRole: 'Movie Patron',
    prompt: 'Girl squeezes past in the dark and dumps an entire jumbo butter popcorn onto your lap!',
    c1: { label: 'Laugh it off warmly & help pick up 😂', outcomeText: 'She bought you a fresh combo and sat next to you smiling!', tone: 'good', happinessDelta: 14, karmaDelta: 8, giveCrushBonus: true },
    c2: { label: 'Scream "Look where you’re going!" 😡', outcomeText: 'Awkward silence across the whole row (-6 Rep).', tone: 'bad', reputationDelta: -6, happinessDelta: -8 },
  },
  {
    id: 'cn_3', zone: 'cinema', title: 'Bump Into Your Ex at Snack Bar',
    npcName: 'Ex-Bae', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'Ex',
    prompt: 'Waiting for slushies, your ex turns around holding a massive popcorn bucket.',
    c1: { label: 'Casual confident "Hey, enjoy the film!" 😎', outcomeText: 'Looked unbothered and sharp! (+8 Looks, +6 Happiness)', tone: 'good', looksDelta: 8, happinessDelta: 6 },
    c2: { label: 'Whisper loud spoiler of the ending 😈', outcomeText: 'Petty victory, got dirty looks from everyone (-8 Karma)!', tone: 'bad', karmaDelta: -8, happinessDelta: -2 },
  },
  {
    id: 'cn_4', zone: 'cinema', title: 'Tall Hat Blocking Screen',
    npcName: 'Guy in Cowboy Hat', npcRace: 'White', npcGender: 'Male', npcRole: 'Front Row Guy',
    prompt: 'Dude in row E wears a giant winter beanie + cap blocking subtitles.',
    c1: { label: 'Tap politely: "Mind tilting slightly, bru?" 🙂', outcomeText: 'He apologized instantly and slid down (+6 Happiness).', tone: 'good', happinessDelta: 6, karmaDelta: 4 },
    c2: { label: 'Chuck Malteasers at his head 🎯', outcomeText: 'He turned round furious — usher warned you!', tone: 'bad', reputationDelta: -5, happinessDelta: -6 },
  },
  {
    id: 'cn_5', zone: 'cinema', title: 'Kids Kicking Your Seat',
    npcName: 'Rowdy Kids', npcRace: 'Black', npcGender: 'Male', npcRole: 'Cinema Kids',
    prompt: 'Thud... thud... thud... Someone’s sneakers kick your backrest every 10 seconds.',
    c1: { label: 'Turn around with a friendly smile & ask nicely 😊', outcomeText: 'Mom apologized and kept them still (+8 Happiness).', tone: 'good', happinessDelta: 8, karmaDelta: 5 },
    c2: { label: 'Sigh & endure 2 hours of kicks 😣', outcomeText: 'Backache and ruined thriller tension (-8 Happiness).', tone: 'bad', happinessDelta: -8 },
  },
  {
    id: 'cn_6', zone: 'cinema', title: 'Sneaking In Spar Fried Chicken',
    npcName: 'Usher Thembi', npcRace: 'Black', npcGender: 'Female', npcRole: 'Ticket Usher',
    prompt: 'You smuggled hot chicken & chips inside a jacket — aroma fills the foyer!',
    c1: { label: 'Walk casually chatting like nothing happened 😎', outcomeText: 'Walked straight in eating warm snacks like a king (+10 Happy)!', tone: 'good', happinessDelta: 10 },
    c2: { label: 'Drop a wing right by ticket scanner 🤦', outcomeText: 'Usher confiscated the packet laughing hard (-8 Happiness).', tone: 'bad', happinessDelta: -8 },
  },
  {
    id: 'cn_7', zone: 'cinema', title: 'Projector Trips in Load Shedding',
    npcName: 'Manager Anil', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Cinema Manager',
    prompt: 'Climax scene cuts to black! Backup inverter takes 6 minutes.',
    c1: { label: 'Start funny crowd trivia in dark 🎤', outcomeText: 'Whole theatre laughed! Manager handed everyone free vouchers (+12 Happy)!', tone: 'milestone', moneyDelta: 100, happinessDelta: 12, reputationDelta: 6 },
    c2: { label: 'Demand R100 refund shouting at door 🗣️', outcomeText: 'Got a paper voucher next week, stressed your throat (-4 Happy).', tone: 'normal', happinessDelta: -4 },
  },
  {
    id: 'cn_8', zone: 'cinema', title: 'Crying During Sad Ending',
    npcName: 'Sensitive Stranger', npcRace: 'Asian', npcGender: 'Female', npcRole: 'Seat Neighbour',
    prompt: 'Brutal emotional finale — guy/girl beside you is sobbing quietly with no tissues.',
    c1: { label: 'Pass a clean serviette quietly 🤧', outcomeText: 'Kindest moment — she thanked you whispering (+10 Karma, +8 Happy)!', tone: 'good', karmaDelta: 10, happinessDelta: 8 },
    c2: { label: 'Stare straight ahead awkwardly 😶', outcomeText: 'Lights came up awkwardly.', tone: 'normal' },
  },
  {
    id: 'cn_9', zone: 'cinema', title: 'Empty VIP Recliner Upgrade',
    npcName: 'Cinema Attendant', npcRace: 'Black', npcGender: 'Male', npcRole: 'VIP Host',
    prompt: 'Attendant notices standard projector glitches and offers 2 free VIP leather seats!',
    c1: { label: 'Move to luxury recliners 🛋️', outcomeText: 'Best movie nap & comfort ever (+14 Happiness)!', tone: 'good', happinessDelta: 14 },
    c2: { label: 'Give VIP pass to elderly couple next row ❤️', outcomeText: 'Their joyful faces made you a legend (+16 Karma, +12 Rep)!', tone: 'milestone', karmaDelta: 16, reputationDelta: 12, happinessDelta: 12 },
  },
  {
    id: 'cn_10', zone: 'cinema', title: 'Post-Credits Waiter',
    npcName: 'Marvel Nerd Dev', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Superfan',
    prompt: 'Everyone leaves while you and one nerd stay waiting for the secret end scene.',
    c1: { label: 'Chat comic theories while waiting 🦸', outcomeText: 'Made a fun nerd connection + epic reveal! (+8 Happy, +3 Smarts)', tone: 'good', happinessDelta: 8, smartsDelta: 3 },
    c2: { label: 'Leave early to beat parking traffic 🚗', outcomeText: 'Missed the best cameo in the franchise!', tone: 'normal', happinessDelta: -3 },
  },
  {
    id: 'cn_11', zone: 'cinema', title: 'Sticky Slushy Floor Slip',
    npcName: 'Cleaner Sam', npcRace: 'Black', npcGender: 'Male', npcRole: 'Cleaner',
    prompt: 'Dark stairs by row K are soaked in melted blue slushy.',
    c1: { label: 'Use phone flashlight to guide row down 🔦', outcomeText: 'Nobody slipped (+8 Karma, +5 Happiness).', tone: 'good', karmaDelta: 8, happinessDelta: 5 },
    c2: { label: 'Rush down in dark sneakers 💨', outcomeText: 'Slipped 3 steps bruising your hip (-8 Health)!', tone: 'bad', healthDelta: -8, happinessDelta: -6 },
  },
  {
    id: 'cn_12', zone: 'cinema', title: 'Couple Arguing Mid-Horror',
    npcName: 'Tense Couple', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'Movie Couple',
    prompt: 'Couple behind you hisses loud relationship accusations right during jumpscares.',
    c1: { label: 'Whisper "Save it for Nando’s please" 😄', outcomeText: 'Whole row chuckled softly and they went quiet (+7 Happy).', tone: 'good', happinessDelta: 7 },
    c2: { label: 'Ignore & lose focus on plot 😒', outcomeText: 'Missed the killer reveal (-4 Happiness).', tone: 'normal', happinessDelta: -4 },
  },
  {
    id: 'cn_13', zone: 'cinema', title: 'Dropped Car Keys Under Seat',
    npcName: 'Late Night Usher', npcRace: 'Black', npcGender: 'Male', npcRole: 'Usher',
    prompt: 'Lights come on — someone left shiny VW Polo keys wedged under row D!',
    c1: { label: 'Hand straight to cinema box office 🔑', outcomeText: 'Panicked driver came back and blessed you R150 (+15 Karma)!', tone: 'good', moneyDelta: 150, karmaDelta: 15, happinessDelta: 12 },
    c2: { label: 'Leave them lying there 🚶', outcomeText: 'Hope the owner found them.', tone: 'normal', karmaDelta: -4 },
  },
  {
    id: 'cn_14', zone: 'cinema', title: 'Overpriced R120 Popcorn Combo',
    npcName: 'Snack Cashier', npcRace: 'Black', npcGender: 'Female', npcRole: 'Counter Staff',
    prompt: 'Cashier smiles asking if you want to double-size combo for R120.',
    c1: { label: 'Splurge on giant combo (-R120) 🍿', outcomeText: 'Buttery movie bliss (+10 Happiness)!', tone: 'good', moneyDelta: -120, happinessDelta: 10 },
    c2: { label: 'Just small water (-R25) 💧', outcomeText: 'Healthy & wallet-friendly (+3 Smarts, +2 Health).', tone: 'normal', moneyDelta: -25, smartsDelta: 3, healthDelta: 2 },
  },
  {
    id: 'cn_15', zone: 'cinema', title: 'Spoiler Yelled Outside Lobby',
    npcName: 'Troll Teen', npcRace: 'White', npcGender: 'Male', npcRole: 'Teenager',
    prompt: 'Kid walking out of Screen 1 yells the huge ending twist right to the Screen 2 queue!',
    c1: { label: 'Cover ears & hustle into screening 😅', outcomeText: 'Dodged the spoiler just in time (+4 Happiness)!', tone: 'good', happinessDelta: 4 },
    c2: { label: 'Hear every word clearly 😭', outcomeText: 'Whole film twist ruined before previews (-10 Happiness).', tone: 'bad', happinessDelta: -10 },
  },
  {
    id: 'cn_16', zone: 'cinema', title: 'Free Poster Giveaway',
    npcName: 'Manager Lin', npcRace: 'Asian', npcGender: 'Female', npcRole: 'Supervisor',
    prompt: 'Box office has 5 glossy collector movie posters left after midnight premiere!',
    c1: { label: 'Ask nicely for one 🖼️', outcomeText: 'Framed wall art! (+9 Happiness).', tone: 'good', happinessDelta: 9 },
    c2: { label: 'Let superfan kid grab the last one ❤️', outcomeText: 'Kid’s jaw dropped in joy (+12 Karma, +8 Happiness).', tone: 'good', karmaDelta: 12, happinessDelta: 8 },
  },

  // ======================== 6. WORK (20) ========================
  {
    id: 'wk_1', zone: 'work', title: 'Jealous Co-Worker Steals Credit',
    npcName: 'Sneaky Kevin', npcRace: 'White', npcGender: 'Male', npcRole: 'Co-Worker',
    prompt: 'In the morning meeting, Kevin presents YOUR idea as his own brilliant brainstorm!',
    c1: { label: 'Present your detailed notes calmly 🧠', outcomeText: 'Boss saw right through Kevin! Your reputation skyrocketed (+12 Rep, +5 Smarts)!', tone: 'milestone', reputationDelta: 12, smartsDelta: 5, happinessDelta: 10 },
    c2: { label: 'Confront him screaming in hallway 😡', outcomeText: 'Both got called to HR — messy look (-8 Rep, -8 Happiness).', tone: 'bad', reputationDelta: -8, happinessDelta: -8 },
    c3: { label: 'Stay quiet letting it slide 😔', outcomeText: 'Kevin took the praise while you fumed (-10 Happiness).', tone: 'bad', happinessDelta: -10 },
  },
  {
    id: 'wk_2', zone: 'work', title: 'Workplace Crush in Kitchen',
    npcName: 'Palesa M', npcRace: 'Black', npcGender: 'Female', npcRole: 'Colleague',
    prompt: 'Your workplace crush laughs as you both reach for the last rooibos teabag!',
    c1: { label: 'Give her the teabag with charming banter ☕', outcomeText: 'She blushed and invited you to grab lunch together!', tone: 'good', happinessDelta: 14, looksDelta: 4, giveCrushBonus: true },
    c2: { label: 'Grab it muttering "Meetings" 😅', outcomeText: 'Awkward exit (-4 Happiness).', tone: 'normal', happinessDelta: -4 },
  },
  {
    id: 'wk_3', zone: 'work', title: 'Strict Boss Demands Overtime',
    npcName: 'Mr. van der Merwe', npcRace: 'White', npcGender: 'Male', npcRole: 'Department Boss',
    prompt: 'It’s 4:58pm Friday — boss drops a thick file: "Need this done tonight, no overtime pay."',
    c1: { label: 'Stay 2 hours & smash it out 💼', outcomeText: 'Exhausted (-6 Health), though boss slipped a R400 Uber/dinner bonus!', tone: 'good', moneyDelta: 400, healthDelta: -6, reputationDelta: 8 },
    c2: { label: 'Negotiate Monday morning delivery respectfully 🧠', outcomeText: 'Boss grunted respecting your clear boundaries (+5 Smarts, +6 Happy).', tone: 'good', smartsDelta: 5, happinessDelta: 6 },
    c3: { label: 'Walk out slamming office door 🚪', outcomeText: 'HR disciplinary warning on your file (-10 Rep)!', tone: 'bad', reputationDelta: -10, happinessDelta: -6 },
  },
  {
    id: 'wk_4', zone: 'work', title: 'Lazy Co-Worker Asks for Cover',
    npcName: 'Chantelle P', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'Co-Worker',
    prompt: 'Co-worker texts at 7:55am: "Ugh hangover! Tell boss I’m stuck in traffic & cover my desk?"',
    c1: { label: 'Cover her smoothly for 2 hours 🤝', outcomeText: 'She owed you big and bought you Nando’s lunch (+8 Karma, +6 Happy)!', tone: 'good', karmaDelta: 8, happinessDelta: 6 },
    c2: { label: 'Refuse — focus on your own targets 💼', outcomeText: 'Boss noticed you stayed sharp (+5 Smarts, +4 Rep).', tone: 'normal', smartsDelta: 5, reputationDelta: 4 },
  },
  {
    id: 'wk_5', zone: 'work', title: 'Employee of the Month Surprise',
    npcName: 'Manager Khumalo', npcRace: 'Black', npcGender: 'Female', npcRole: 'Manager',
    prompt: 'Everyone gathers around the floor as manager holds up a shiny certificate & envelope!',
    c1: { label: 'Accept humbly & thank the team 🏆', outcomeText: 'WON EMPLOYEE OF THE MONTH + R1,200 cash bonus!!', tone: 'milestone', moneyDelta: 1200, happinessDelta: 20, reputationDelta: 15 },
    c2: { label: 'Brag "About time you noticed!" 😎', outcomeText: 'Won R1,200 bonus though team rolled their eyes slightly.', tone: 'normal', moneyDelta: 1200, happinessDelta: 10, reputationDelta: -3 },
  },
  {
    id: 'wk_6', zone: 'work', title: 'Caught Power-Napping at Desk',
    npcName: 'Supervisor Patel', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Supervisor',
    prompt: 'Exhausting week! Your head drops onto the keyboard right as the boss walks past!',
    c1: { label: 'Snap awake pretending deep prayer/brainstorm 😅', outcomeText: 'He squinted suspiciously but bought the excuse (+4 Smarts)!', tone: 'normal', smartsDelta: 4, happinessDelta: -2 },
    c2: { label: 'Apologize honestly & grab black coffee ☕', outcomeText: 'Docked R200 warning penalty, kept job cleanly.', tone: 'bad', moneyDelta: -200, happinessDelta: -8 },
  },
  {
    id: 'wk_7', zone: 'work', title: 'Friday Office Party Open Cooler',
    npcName: 'HR Rep Zanele', npcRace: 'Black', npcGender: 'Female', npcRole: 'HR Officer',
    prompt: 'Monthly office celebration hits full swing with music, platters & drinks!',
    c1: { label: 'Network smartly & dance 1 hour 🥂', outcomeText: 'Made strong contacts across teams (+12 Happiness, +8 Rep)!', tone: 'good', happinessDelta: 12, reputationDelta: 8 },
    c2: { label: 'Drink way too much & roast boss on mic 🎤', outcomeText: 'Monday morning HR meeting was brutal (-15 Rep, -12 Happy)!', tone: 'bad', reputationDelta: -15, happinessDelta: -12, healthDelta: -4 },
  },
  {
    id: 'wk_8', zone: 'work', title: 'Lunch Thief in Office Fridge',
    npcName: 'Greedy Gary', npcRace: 'White', npcGender: 'Male', npcRole: 'Co-Worker',
    prompt: 'Your labelled leftover chicken curry vanished from the staff fridge AGAIN!',
    c1: { label: 'Leave spicy ghost-pepper decoy tomorrow 🌶️', outcomeText: 'Caught Gary sweating red-faced! Whole office cheered (+14 Happy)!', tone: 'good', happinessDelta: 14, streetCredDelta: 4 },
    c2: { label: 'Keep lunch in your own bag 🎒', outcomeText: 'Problem solved quietly.', tone: 'normal', smartsDelta: 3 },
  },
  {
    id: 'wk_9', zone: 'work', title: 'VIP Client Screaming at Front Desk',
    npcName: 'Rich Client Mrs. B', npcRace: 'White', npcGender: 'Female', npcRole: 'Client',
    prompt: 'Wealthy client threatens to cancel a big contract over a delivery delay.',
    c1: { label: 'Listen patiently & fix issue on spot 📞', outcomeText: 'She praised you directly to the director! (+10 Rep, R500 bonus!)', tone: 'milestone', moneyDelta: 500, reputationDelta: 10, happinessDelta: 10 },
    c2: { label: 'Argue policy line-by-line 🗣️', outcomeText: 'Client stormed out — boss frowned hard (-8 Rep).', tone: 'bad', reputationDelta: -8, happinessDelta: -6 },
  },
  {
    id: 'wk_10', zone: 'work', title: 'Secret Office Cash Collection',
    npcName: 'Admin Thandi', npcRace: 'Black', npcGender: 'Female', npcRole: 'Admin',
    prompt: 'Staff envelope passing around for receptionist’s newborn baby gift.',
    c1: { label: 'Drop R50 inside card 👶', outcomeText: 'Warm office spirit (+8 Karma, +6 Happiness).', tone: 'good', moneyDelta: -50, karmaDelta: 8, happinessDelta: 6 },
    c2: { label: 'Pass envelope silently without adding 😐', outcomeText: 'Saved R50, felt slightly stingy.', tone: 'normal', karmaDelta: -3 },
  },
  {
    id: 'wk_11', zone: 'work', title: 'Broken Coffee Machine Crisis',
    npcName: 'IT Tech Bongani', npcRace: 'Black', npcGender: 'Male', npcRole: 'Tech Support',
    prompt: 'Office espresso machine refuses to turn on before Monday 8am client call.',
    c1: { label: 'Check plug switch & reset breaker 💡', outcomeText: 'Hero of the morning!! Team cheered (+8 Rep, +8 Happy).', tone: 'good', reputationDelta: 8, happinessDelta: 8, smartsDelta: 3 },
    c2: { label: 'Walk to corner shop for own tea ☕', outcomeText: 'Returned calm (+3 Happiness).', tone: 'normal', moneyDelta: -25, happinessDelta: 3 },
  },
  {
    id: 'wk_12', zone: 'work', title: 'Dodgy Side Deal Offer at Desk',
    npcName: 'Supplier Fixer', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Vendor',
    prompt: 'Vendor whispers: "Sign off double price on these boxes, I drop R1,500 in your pocket."',
    c1: { label: 'Refuse bribe & report vendor 🛡️', outcomeText: 'Company awarded your integrity R800 cleanly (+14 Karma, +12 Rep)!', tone: 'milestone', moneyDelta: 800, karmaDelta: 14, reputationDelta: 12 },
    c2: { label: 'Take R1,500 under the table 💸', outcomeText: 'Quick cash, huge audit & police fraud risk!', tone: 'bad', moneyDelta: 1500, karmaDelta: -18, copRisk: 40, copReason: 'Workplace kickback fraud' },
  },
  {
    id: 'wk_13', zone: 'work', title: 'Load Shedding Laptop Battery Low',
    npcName: 'Manager Khumalo', npcRace: 'Black', npcGender: 'Female', npcRole: 'Manager',
    prompt: 'Power trips with 8% battery left right before submitting the monthly report!',
    c1: { label: 'Tether phone hotspot & send fast ⚡', outcomeText: 'Delivered with 2% left! Boss amazed (+8 Smarts, +8 Rep)!', tone: 'good', smartsDelta: 8, reputationDelta: 8, happinessDelta: 8 },
    c2: { label: 'Blame Eskom & close lid 🤷', outcomeText: 'Deadline missed — mild warning (-6 Happiness).', tone: 'bad', happinessDelta: -6 },
  },
  {
    id: 'wk_14', zone: 'work', title: 'New Intern Lost on First Day',
    npcName: 'Intern Neo', npcRace: 'Black', npcGender: 'Male', npcRole: 'New Intern',
    prompt: 'Nervous 19-year-old intern stares helplessly at the photocopier.',
    c1: { label: 'Show him the ropes patiently 🤝', outcomeText: 'Made a loyal work ally (+10 Karma, +8 Happiness).', tone: 'good', karmaDelta: 10, happinessDelta: 8 },
    c2: { label: 'Prank him to fetch "left-handed stapler" 😂', outcomeText: 'Funny laugh, though HR gave you side-eye (-4 Karma).', tone: 'normal', karmaDelta: -4, happinessDelta: 4 },
  },
  {
    id: 'wk_15', zone: 'work', title: 'Salary Payday Error',
    npcName: 'Payroll Clerk', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'Payroll',
    prompt: 'Payslip shows you got overpaid R600 due to a system glitch.',
    c1: { label: 'Flag payroll honestly right away ✅', outcomeText: 'Boss praised your character — promised next bonus priority (+12 Karma, +10 Rep)!', tone: 'good', karmaDelta: 12, reputationDelta: 10 },
    c2: { label: 'Spend it fast before they notice 💸', outcomeText: 'Enjoyed R600, though payroll caught it later (-10 Karma).', tone: 'normal', moneyDelta: 600, karmaDelta: -10 },
  },
  {
    id: 'wk_16', zone: 'work', title: 'AC Freezing in Boardroom',
    npcName: 'Co-Worker Mei', npcRace: 'Asian', npcGender: 'Female', npcRole: 'Analyst',
    prompt: 'Aircon blasts at 15°C while Mei shivers beside you during a 2-hour presentation.',
    c1: { label: 'Lend her your blazer / jersey 🧥', outcomeText: 'Super classy gesture (+10 Karma, +6 Looks, +8 Happy)!', tone: 'good', karmaDelta: 10, looksDelta: 6, happinessDelta: 8 },
    c2: { label: 'Pull your collar up silently 🥶', outcomeText: 'Survived the icebox.', tone: 'normal' },
  },
  {
    id: 'wk_17', zone: 'work', title: 'Generous Customer Tip',
    npcName: 'Tourist Couple', npcRace: 'White', npcGender: 'Male', npcRole: 'Guests',
    prompt: 'Friendly visitors thrilled by your bright South African service hand over cash!',
    c1: { label: 'Thank warmly & recommend best SA spot 😊', outcomeText: 'They tipped R350 smiling ear-to-ear! (+12 Happiness)', tone: 'good', moneyDelta: 350, happinessDelta: 12 },
    c2: { label: 'Share half tip with quiet cleaner 🤝', outcomeText: 'Both got R175 and endless good karma (+14 Karma)!', tone: 'milestone', moneyDelta: 175, karmaDelta: 14, happinessDelta: 14 },
  },
  {
    id: 'wk_18', zone: 'work', title: 'Union Strike Chatter',
    npcName: 'Rep Vuyo', npcRace: 'Black', npcGender: 'Male', npcRole: 'Union Rep',
    prompt: 'Workers gather outside the gate debating overtime pay fairness.',
    c1: { label: 'Speak calmly for fair balanced deal 🗣️', outcomeText: 'Both crew and management respected your voice (+10 Smarts, +8 Rep)!', tone: 'good', smartsDelta: 10, reputationDelta: 8 },
    c2: { label: 'Stay neutral at your station 💼', outcomeText: 'Kept head down working cleanly.', tone: 'normal', happinessDelta: 2 },
  },
  {
    id: 'wk_19', zone: 'work', title: 'Morning Traffic Jam Excuse',
    npcName: 'Boss', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Manager',
    prompt: 'N1 crash blocked traffic for an hour — you arrive 35 mins late.',
    c1: { label: 'Show live traffic photo & stay 35m late 📸', outcomeText: 'Fair boss nodded approvingly (+4 Rep).', tone: 'good', reputationDelta: 4, happinessDelta: 4 },
    c2: { label: 'Make up wild story about flat tyre 😅', outcomeText: 'He saw zero dust on your spotless rims (-6 Rep)!', tone: 'bad', reputationDelta: -6, happinessDelta: -4 },
  },
  {
    id: 'wk_20', zone: 'work', title: 'Surprise Staff Wellness Day',
    npcName: 'Nurse Naledi', npcRace: 'Black', npcGender: 'Female', npcRole: 'Clinic Nurse',
    prompt: 'Company brings smoothies, fruit & blood-pressure checks to the courtyard.',
    c1: { label: 'Get full checkup & stretch session 🩺', outcomeText: 'Feeling fresh & energetic (+10 Health, +8 Happiness)!', tone: 'good', healthDelta: 10, happinessDelta: 8 },
    c2: { label: 'Grab free muffins & bounce back to desk 🧁', outcomeText: 'Tasty snack (+5 Happiness).', tone: 'normal', happinessDelta: 5 },
  },

  // ======================== 7. HOME (18) ========================
  {
    id: 'hm_1', zone: 'home', title: 'Mom Needs Prepaid Electricity Help',
    npcName: 'Mom', npcRace: 'Black', npcGender: 'Female', npcRole: 'Mother',
    prompt: 'Mom knocks softly: "My child, meter is beeping on 2 units... can you help R150?"',
    c1: { label: 'Buy R200 electricity right away 💡', outcomeText: 'Lights stayed bright & Mom cooked your favourite meal (+14 Karma, +14 Happy)!', tone: 'good', moneyDelta: -200, karmaDelta: 14, happinessDelta: 14 },
    c2: { label: 'Say you’re flat broke this week 😔', outcomeText: 'Candlelight dinner in silence (-8 Happiness, -6 Karma).', tone: 'bad', happinessDelta: -8, karmaDelta: -6 },
  },
  {
    id: 'hm_2', zone: 'home', title: 'Dad’s Real Life Advice',
    npcName: 'Dad', npcRace: 'Black', npcGender: 'Male', npcRole: 'Father',
    prompt: 'Dad sits on the stoep over tea: "Come sit, let’s talk money, respect & your future."',
    c1: { label: 'Listen closely & ask questions 🧠', outcomeText: 'Pure wisdom! (+8 Smarts, +10 Happiness, +5 Karma).', tone: 'good', smartsDelta: 8, happinessDelta: 10, karmaDelta: 5 },
    c2: { label: 'Brush it off checking TikTok 📱', outcomeText: 'Dad sighed walking back inside (-6 Karma).', tone: 'bad', karmaDelta: -6, happinessDelta: -4 },
  },
  {
    id: 'hm_3', zone: 'home', title: 'Sibling Took Your Clean Sneakers',
    npcName: 'Sibling', npcRace: 'Black', npcGender: 'Male', npcRole: 'Brother / Sister',
    prompt: 'You open the shoe rack — your best white takkies are gone and your sibling wore them in mud!',
    c1: { label: 'Make them scrub them spotless right now 🧼', outcomeText: 'Sparkling clean again by supper (+6 Happiness, +4 Street Cred)!', tone: 'good', happinessDelta: 6, streetCredDelta: 4 },
    c2: { label: 'Throw hands in the passage 👊', outcomeText: 'Mom broke it up furious — bruised knuckles (-8 Health, -10 Happy)!', tone: 'bad', healthDelta: -8, happinessDelta: -10, karmaDelta: -6 },
  },
  {
    id: 'hm_4', zone: 'home', title: 'Cousin Crashes for the Weekend',
    npcName: 'Cousin Junior', npcRace: 'Black', npcGender: 'Male', npcRole: 'Cousin',
    prompt: 'Country cousin arrives with a big bag: "Staying till Monday, what’s cooking?"',
    c1: { label: 'Share room & have classic FIFA tournament 🎮', outcomeText: 'Best laughs in months (+14 Happiness, +8 Karma)!', tone: 'good', happinessDelta: 14, karmaDelta: 8 },
    c2: { label: 'Hide snacks & lock your room 🔐', outcomeText: 'Awkward tense weekend (-6 Happiness, -6 Karma).', tone: 'bad', happinessDelta: -6, karmaDelta: -6 },
  },
  {
    id: 'hm_5', zone: 'home', title: 'Sunday Family Roast & Pap',
    npcName: 'Family Table', npcRace: 'Black', npcGender: 'Female', npcRole: 'Household',
    prompt: 'Whole house smells like chakalaka, roast chicken & warm dombolo!',
    c1: { label: 'Help wash dishes & eat second plate ❤️', outcomeText: 'Soul full & strong (+10 Health, +12 Happiness, +8 Karma)!', tone: 'good', healthDelta: 10, happinessDelta: 12, karmaDelta: 8 },
    c2: { label: 'Grab plate to room without chatting 🚪', outcomeText: 'Good food (+5 Health), missed family laughs.', tone: 'normal', healthDelta: 5 },
  },
  {
    id: 'hm_6', zone: 'home', title: 'Neighbour’s Midnight Bass Speaker',
    npcName: 'Neighbour Braai Crew', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Neighbour',
    prompt: 'House next door shakes your window glass at 1:30am on a Tuesday!',
    c1: { label: 'Ask nicely over the wall to drop bass 🙂', outcomeText: 'They turned it down & passed over boerewors (+8 Happy)!', tone: 'good', happinessDelta: 8, karmaDelta: 5 },
    c2: { label: 'Throw a rock on their zinc roof 🪨', outcomeText: 'Started a massive neighbourhood screaming match (-10 Rep)!', tone: 'bad', reputationDelta: -10, happinessDelta: -8 },
  },
  {
    id: 'hm_7', zone: 'home', title: 'Geyser Starts Leaking Ceiling',
    npcName: 'Landlord / Parent', npcRace: 'White', npcGender: 'Male', npcRole: 'House Owner',
    prompt: 'Drip... drip... water stains appear above the hallway light fitting!',
    c1: { label: 'Shut main valve fast & call plumber 🔧', outcomeText: 'Saved the ceiling from collapsing! (+8 Smarts, +6 Rep)', tone: 'good', smartsDelta: 8, reputationDelta: 6 },
    c2: { label: 'Put a bucket underneath & ignore it 🪣', outcomeText: 'Ceiling sagged overnight — huge mess (-10 Happiness)!', tone: 'bad', happinessDelta: -10 },
  },
  {
    id: 'hm_8', zone: 'home', title: 'Mom Celebrates Your Progress',
    npcName: 'Mom', npcRace: 'Black', npcGender: 'Female', npcRole: 'Mother',
    prompt: 'Mom pulls you into a giant hug: "I’m proud of who you’re becoming, keep pushing!"',
    c1: { label: 'Hug back & promise to keep grinding ❤️', outcomeText: 'Unbreakable motivation (+16 Happiness)!', tone: 'milestone', happinessDelta: 16, karmaDelta: 6 },
    c2: { label: 'Smile awkwardly & nod 😊', outcomeText: 'Felt warm inside (+8 Happiness).', tone: 'good', happinessDelta: 8 },
  },
  {
    id: 'hm_9', zone: 'home', title: 'Auntie Drops Unexpected Visit',
    npcName: 'Auntie Patricia', npcRace: 'Black', npcGender: 'Female', npcRole: 'Aunt',
    prompt: 'Auntie arrives with hot scones asking loud questions about your love life & money!',
    c1: { label: 'Make her tea & charm her cleanly ☕', outcomeText: 'She loved your manners and handed you R200 pocket money!', tone: 'good', moneyDelta: 200, happinessDelta: 10, karmaDelta: 8 },
    c2: { label: 'Climb out back window to dodge questions 🏃', outcomeText: 'Saved your ears, Mom chewed you out later (-4 Happiness).', tone: 'normal', happinessDelta: -4 },
  },
  {
    id: 'hm_10', zone: 'home', title: 'Uncle Needs Phone Tech Help',
    npcName: 'Uncle Joe', npcRace: 'Black', npcGender: 'Male', npcRole: 'Uncle',
    prompt: 'Uncle accidentally installed 9 spam cleaners and asks you to fix his WhatsApp.',
    c1: { label: 'Clean phone patiently & teach him 📱', outcomeText: 'He tipped you R120 calling you a genius (+10 Karma, +4 Smarts)!', tone: 'good', moneyDelta: 120, karmaDelta: 10, smartsDelta: 4, happinessDelta: 8 },
    c2: { label: 'Tell him "Buy a new phone" 😅', outcomeText: 'He shook his head muttering (-5 Karma).', tone: 'normal', karmaDelta: -5 },
  },
  {
    id: 'hm_11', zone: 'home', title: 'Stage 6 Load Shedding Dinner',
    npcName: 'Household', npcRace: 'Black', npcGender: 'Female', npcRole: 'Family',
    prompt: 'Power drops at 7pm — whole block goes pitch black except candles.',
    c1: { label: 'Tell ghost stories around candles 🕯️', outcomeText: 'Pure hilarious memories (+12 Happiness)!', tone: 'good', happinessDelta: 12 },
    c2: { label: 'Scroll till phone dies on 3% 🔋', outcomeText: 'Bored in the dark (-6 Happiness).', tone: 'bad', happinessDelta: -6 },
  },
  {
    id: 'hm_12', zone: 'home', title: 'Yard Clean-Up Saturday',
    npcName: 'Dad', npcRace: 'Black', npcGender: 'Male', npcRole: 'Father',
    prompt: 'Grass is knee-high and leaves cover the driveway.',
    c1: { label: 'Cut grass & sweep neat for 1 hour 🌿', outcomeText: 'Fresh workout & spotless yard (+8 Health, +10 Happiness, +8 Karma)!', tone: 'good', healthDelta: 8, happinessDelta: 10, karmaDelta: 8 },
    c2: { label: 'Sleep till midday 😴', outcomeText: 'Rested (+2 Health), Dad grumbled (-5 Karma).', tone: 'normal', healthDelta: 2, karmaDelta: -5 },
  },
  {
    id: 'hm_13', zone: 'home', title: 'Found R100 in Winter Jacket',
    npcName: 'Your Wardrobe', npcRace: 'Black', npcGender: 'Male', npcRole: 'Closet Surprise',
    prompt: 'Cleaning your cupboard, you reach into an old jacket pocket and feel crisp paper!',
    c1: { label: 'Pocket the R100 lucky find!! 💵', outcomeText: 'Best surprise of the week! (+10 Happiness)', tone: 'good', moneyDelta: 100, happinessDelta: 10 },
    c2: { label: 'Split R50 with Mom ❤️', outcomeText: 'She beamed warmly (+12 Karma, +12 Happiness)!', tone: 'good', moneyDelta: 50, karmaDelta: 12, happinessDelta: 12 },
  },
  {
    id: 'hm_14', zone: 'home', title: 'Parent Sick with Bad Flu',
    npcName: 'Sick Parent', npcRace: 'Black', npcGender: 'Female', npcRole: 'Parent',
    prompt: 'Your mom/dad coughs weakly in bed with high fever and no flu meds left.',
    c1: { label: 'Run to pharmacy for meds & soup (-R120) 💊', outcomeText: 'Recovered fast because of you! (+20 Karma, +12 Happiness)', tone: 'milestone', moneyDelta: -120, karmaDelta: 20, happinessDelta: 12 },
    c2: { label: 'Make basic tea only 🍵', outcomeText: 'Helped a little (+4 Karma).', tone: 'normal', karmaDelta: 4 },
  },
  {
    id: 'hm_15', zone: 'home', title: 'Water Outage — JoJo Bucket Line',
    npcName: 'Neighbour Themba', npcRace: 'Black', npcGender: 'Male', npcRole: 'Neighbour',
    prompt: 'Municipal pipe burst leaves the whole street dry for the day.',
    c1: { label: 'Carry two 20L buckets for your house & gogo 💧', outcomeText: 'Real hero work! (+8 Health, +14 Karma)', tone: 'good', healthDelta: 8, karmaDelta: 14, happinessDelta: 6 },
    c2: { label: 'Buy 5L bottled water (-R35) 🛒', outcomeText: 'Quick fix.', tone: 'normal', moneyDelta: -35 },
  },
  {
    id: 'hm_16', zone: 'home', title: 'Sibling Asks Homework Help',
    npcName: 'Little Sis', npcRace: 'Black', npcGender: 'Female', npcRole: 'Sister',
    prompt: 'Sister stares puzzled at fractions & English essay due tomorrow.',
    c1: { label: 'Sit 40 minutes tutoring her 📚', outcomeText: 'Both got sharper! (+6 Smarts, +10 Karma, +8 Happiness)', tone: 'good', smartsDelta: 6, karmaDelta: 10, happinessDelta: 8 },
    c2: { label: 'Tell her use Google yourself 😅', outcomeText: 'Saved time (-4 Karma).', tone: 'normal', karmaDelta: -4 },
  },
  {
    id: 'hm_17', zone: 'home', title: 'Fence Gate Left Open',
    npcName: 'Stray Goats', npcRace: 'Black', npcGender: 'Male', npcRole: 'Yard Trouble',
    prompt: 'Four cheeky goats wander into the yard heading straight for Mom’s roses!',
    c1: { label: 'Herd them out gently & latch gate 🐐', outcomeText: 'Saved Mom’s garden right in time (+8 Happy, +6 Karma)!', tone: 'good', happinessDelta: 8, karmaDelta: 6 },
    c2: { label: 'Watch them eat the flowers laughing 😂', outcomeText: 'Mom’s lecture lasted 45 minutes (-10 Happiness)!', tone: 'bad', happinessDelta: -10, karmaDelta: -6 },
  },
  {
    id: 'hm_18', zone: 'home', title: 'Old Family Photo Album',
    npcName: 'Grandma Memory', npcRace: 'Black', npcGender: 'Female', npcRole: 'Family Heritage',
    prompt: 'Dusty box under the bed holds baby photos and family letters.',
    c1: { label: 'Flip through remembering roots 📸', outcomeText: 'Deep gratitude & peace (+12 Happiness, +4 Smarts).', tone: 'good', happinessDelta: 12, smartsDelta: 4 },
    c2: { label: 'Pack it back neatly 📦', outcomeText: 'Tidy space (+2 Happiness).', tone: 'normal', happinessDelta: 2 },
  },

  // ======================== 8. RANDOM / AROUND TOWN (22) ========================
  {
    id: 'rn_1', zone: 'random', title: 'Stranger Asks for Directions',
    npcName: 'Lost Driver', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Visitor',
    prompt: 'Out-of-town driver rolls down window holding phone: "Sorry, which road leads to N1 North?"',
    c1: { label: 'Draw clear landmarks step-by-step 🗺️', outcomeText: 'Grateful visitor handed you R50 for helping (+10 Karma, +4 Smarts)!', tone: 'good', moneyDelta: 50, karmaDelta: 10, smartsDelta: 4, happinessDelta: 8 },
    c2: { label: 'Point the totally wrong way for giggles 😈', outcomeText: 'He drove straight toward rush-hour gridlock (-10 Karma).', tone: 'bad', karmaDelta: -10 },
  },
  {
    id: 'rn_2', zone: 'random', title: 'Stranger Begs for R10 Taxi Shortfall',
    npcName: 'Commuter Thembi', npcRace: 'Black', npcGender: 'Female', npcRole: 'Commuter',
    prompt: 'Woman searches her purse anxiously by the bus stop: "Please, R10 short to get home..."',
    c1: { label: 'Give her R20 so she gets home safe 💵', outcomeText: 'She beamed with relief (+12 Karma, +10 Happiness)!', tone: 'good', moneyDelta: -20, karmaDelta: 12, happinessDelta: 10 },
    c2: { label: 'Ignore her & look away 👀', outcomeText: 'Walked away coldly (-6 Karma).', tone: 'bad', karmaDelta: -6, happinessDelta: -3 },
  },
  {
    id: 'rn_3', zone: 'random', title: 'Stranger Looks for a Fight',
    npcName: 'Hothead Braai', npcRace: 'Coloured', npcGender: 'Male', npcRole: 'Bully',
    prompt: 'Cocky stranger bumps your shoulder on purpose: "What you staring at?!"',
    c1: { label: 'Accept the fade right now 👊', outcomeText: 'Gloves off in the street!', tone: 'bad', streetCredDelta: 8, startFight: { reason: 'Random street bully clash', opponentName: 'Hothead', opponentRole: 'Bully', hp: 104, minDmg: 10, maxDmg: 18, cashDrop: 320 } },
    c2: { label: 'Keep walking coolly ignoring him 😎', outcomeText: 'Refused to take bait (+5 Smarts, +4 Happiness).', tone: 'good', smartsDelta: 5, happinessDelta: 4 },
  },
  {
    id: 'rn_4', zone: 'random', title: 'Sketchy Stranger Offers Quick Job',
    npcName: 'Shady Uncle', npcRace: 'White', npcGender: 'Male', npcRole: 'Fixer',
    prompt: 'Man by a tinted Hilux whispers: "Drop this sealed parcel across town, easy R1,200 cash."',
    c1: { label: 'Take the parcel & deliver fast 📦', outcomeText: 'Collected R1,200 cash — SAPS sirens echoed nearby!', tone: 'bad', moneyDelta: 1200, streetCredDelta: 8, karmaDelta: -10, copRisk: 45, copReason: 'Suspicious contraband parcel drop' },
    c2: { label: 'Decline sketchy package firmly 🙅', outcomeText: 'Kept record squeaky clean (+6 Smarts).', tone: 'good', smartsDelta: 6 },
  },
  {
    id: 'rn_5', zone: 'random', title: 'Stranger Offers Free "Energy Pills"',
    npcName: 'Dealer Sly', npcRace: 'Black', npcGender: 'Male', npcRole: 'Street Pusher',
    prompt: 'Man whispers outside club: "First pill free, makes you dance till sunrise!"',
    c1: { label: 'Walk away saying "I’m straight!" 🛡️', outcomeText: 'Dodged an addiction trap (+6 Smarts, +6 Health)!', tone: 'good', smartsDelta: 6, healthDelta: 6 },
    c2: { label: 'Swallow the mystery pill 💊', outcomeText: 'Heart raced violently — terrible crash next morning (-15 Health, +50% SAPS risk)!', tone: 'bad', healthDelta: -15, happinessDelta: -10, copRisk: 40, copReason: 'Illegal substance possession' },
  },
  {
    id: 'rn_6', zone: 'random', title: 'Wallet Lying on Zebra Crossing',
    npcName: 'Careless Pedestrian', npcRace: 'Asian', npcGender: 'Male', npcRole: 'Student',
    prompt: 'You spot a sleek cardholder with R450 & student card right on the painted lines.',
    c1: { label: 'Track student via campus reception 🏫', outcomeText: 'Returned everything intact! (+16 Karma, +10 Rep, +R100 gift)', tone: 'milestone', moneyDelta: 100, karmaDelta: 16, reputationDelta: 10 },
    c2: { label: 'Keep the R450 cash & toss card 💸', outcomeText: 'Easy R450, sour karma (-14 Karma).', tone: 'bad', moneyDelta: 450, karmaDelta: -14 },
  },
  {
    id: 'rn_7', zone: 'random', title: 'Flat Tyre in Rain',
    npcName: 'Dr. Mokoena', npcRace: 'Black', npcGender: 'Female', npcRole: 'Doctor',
    prompt: 'A tired doctor in scrubs tries loosening wheel nuts in heavy drizzle.',
    c1: { label: 'Swap her spare wheel in 10 mins 🔧', outcomeText: 'She gave you R300 + a free clinic voucher! (+18 Karma, +14 Happy)', tone: 'milestone', moneyDelta: 300, karmaDelta: 18, happinessDelta: 14 },
    c2: { label: 'Stay dry under bus shelter ☔', outcomeText: 'Stayed dry, felt bad watching her struggle.', tone: 'normal', karmaDelta: -6 },
  },
  {
    id: 'rn_8', zone: 'random', title: 'Fake Speed Fine Scam',
    npcName: 'Dodgy "Officer"', npcRace: 'Black', npcGender: 'Male', npcRole: 'Fake Metro Cop',
    prompt: 'Man in half-uniform tries issuing a "handwritten R300 walking ticket"!',
    c1: { label: 'Ask for official Metro badge number 🧠', outcomeText: 'He panicked and jogged away! Saved R300 (+8 Smarts)!', tone: 'good', smartsDelta: 8, streetCredDelta: 5 },
    c2: { label: 'Pay R300 scared 💸', outcomeText: 'Realized later pedestrians don’t get speeding tickets!', tone: 'bad', moneyDelta: -300, happinessDelta: -12 },
  },
  {
    id: 'rn_9', zone: 'random', title: 'Street Chess Hustle Board',
    npcName: 'Madala Chess', npcRace: 'Black', npcGender: 'Male', npcRole: 'Park Master',
    prompt: 'Old park legend sets up a wooden board: "R50 game if you dare!"',
    c1: { label: 'Play sharp tactical game (-R50) ♟️', outcomeText: 'Close battle — sharpened your brain (+10 Smarts, +8 Happy)!', tone: 'good', moneyDelta: -50, smartsDelta: 10, happinessDelta: 8 },
    c2: { label: 'Watch him checkmate tourists 👀', outcomeText: 'Learned two clever openings (+4 Smarts).', tone: 'normal', smartsDelta: 4 },
  },
  {
    id: 'rn_10', zone: 'random', title: 'Surprise Rainstorm Downpour',
    npcName: 'Umbrella Seller', npcRace: 'Indian', npcGender: 'Male', npcRole: 'Hawker',
    prompt: 'Sky turns black and thunder cracks — R60 umbrellas pop out everywhere!',
    c1: { label: 'Buy sturdy umbrella (-R60) ☂️', outcomeText: 'Walked dry and classy (+5 Looks, +5 Happiness).', tone: 'good', moneyDelta: -60, looksDelta: 5, happinessDelta: 5 },
    c2: { label: 'Sprint through puddles soaking wet 🌧️', outcomeText: 'Slipped slightly (-5 Health), free shower though.', tone: 'bad', healthDelta: -5, happinessDelta: -4 },
  },
  {
    id: 'rn_11', zone: 'random', title: 'Mystery Raffle Ticket Outside Post Office',
    npcName: 'Community Club', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'Volunteer',
    prompt: 'Local youth soccer team sells R30 raffle tickets for new kits!',
    c1: { label: 'Buy 2 tickets (-R60) 🎟️', outcomeText: 'Won a R250 grocery hamper AND helped the kids! (+12 Karma)', tone: 'good', moneyDelta: 190, karmaDelta: 12, happinessDelta: 12 },
    c2: { label: 'Maybe next month 🚶', outcomeText: 'Saved R60.', tone: 'normal' },
  },
  {
    id: 'rn_12', zone: 'random', title: 'Old Primary Crush Walking Dog',
    npcName: 'Annelize B', npcRace: 'White', npcGender: 'Female', npcRole: 'Old Friend',
    prompt: 'Your old school crush stops surprised: "Whoa!! Is that really you?!"',
    c1: { label: 'Chat smoothly & grab quick coffee (-R50) ☕', outcomeText: 'Sparks flew immediately! (+16 Happiness)', tone: 'good', moneyDelta: -50, happinessDelta: 16, giveCrushBonus: true },
    c2: { label: 'Give short awkward wave 👋', outcomeText: 'Walked away kicking yourself (-4 Happiness).', tone: 'normal', happinessDelta: -4 },
  },
  {
    id: 'rn_13', zone: 'random', title: 'Street Photographer Offers Portrait',
    npcName: 'Lens King Sipho', npcRace: 'Black', npcGender: 'Male', npcRole: 'Photographer',
    prompt: 'Street DSLR shooter loves your outfit: "Quick portrait R80, IG fire!"',
    c1: { label: 'Strike crisp pose (-R80) 📸', outcomeText: 'Studio-level shot!! (+10 Looks, +8 Rep, +10 Happiness)', tone: 'good', moneyDelta: -80, looksDelta: 10, reputationDelta: 8, happinessDelta: 10 },
    c2: { label: 'Keep moving 🚶', outcomeText: 'Saved cash.', tone: 'normal' },
  },
  {
    id: 'rn_14', zone: 'random', title: 'Fireworks Scare Nearby Dog',
    npcName: 'Panicked Beagle', npcRace: 'White', npcGender: 'Female', npcRole: 'Lost Pet',
    prompt: 'A trembling dog slips its leash with tag number dangling near main road!',
    c1: { label: 'Hold gently & call owner number 📞', outcomeText: 'Tearful owner rewarded R250! (+16 Karma, +12 Happy)', tone: 'milestone', moneyDelta: 250, karmaDelta: 16, happinessDelta: 12 },
    c2: { label: 'Watch it dash past 🐕', outcomeText: 'Felt worried for the pup (-6 Karma).', tone: 'bad', karmaDelta: -6 },
  },
  {
    id: 'rn_15', zone: 'random', title: 'Spotted R200 Note Blowing in Wind',
    npcName: 'Windy Gust', npcRace: 'Black', npcGender: 'Male', npcRole: 'Lucky Break',
    prompt: 'Green R200 note tumbles across empty parking lot straight toward a drain!',
    c1: { label: 'Dive & snag it right off the grate! 💵', outcomeText: 'Pure R200 luck!! (+10 Happiness)', tone: 'good', moneyDelta: 200, happinessDelta: 10 },
    c2: { label: 'Miss by half a second 😬', outcomeText: 'Watched R200 disappear down the storm drain (-5 Happiness).', tone: 'bad', happinessDelta: -5 },
  },
  {
    id: 'rn_16', zone: 'random', title: 'Street Workout Bar Crew',
    npcName: 'Calisthenics Crew', npcRace: 'Black', npcGender: 'Male', npcRole: 'Park Athletes',
    prompt: 'Buff guys doing muscle-ups in the park shout: "Join 3 sets, free!"',
    c1: { label: 'Smash pull-ups & dips with them 💪', outcomeText: 'Pumped & respected! (+10 Health, +6 Looks, +8 Happy)', tone: 'good', healthDelta: 10, looksDelta: 6, happinessDelta: 8 },
    c2: { label: 'Watch eating chips 🍟', outcomeText: 'Chilled in sun (+2 Happiness).', tone: 'normal', happinessDelta: 2 },
  },
  {
    id: 'rn_17', zone: 'random', title: 'Elderly Man Drops Crutch on Stairs',
    npcName: 'Oupa Hendrik', npcRace: 'White', npcGender: 'Male', npcRole: 'Pensioner',
    prompt: 'Grandpa wobbles on clinic steps as his aluminium crutch clatters down!',
    c1: { label: 'Dash down, fetch crutch & steady his arm ❤️', outcomeText: 'Deep thanks (+15 Karma, +12 Happiness)!', tone: 'good', karmaDelta: 15, happinessDelta: 12 },
    c2: { label: 'Keep headphones on 🎧', outcomeText: 'Other shoppers stepped in glaring at you (-10 Karma).', tone: 'bad', karmaDelta: -10, reputationDelta: -4 },
  },
  {
    id: 'rn_18', zone: 'random', title: 'Pop-Up Book Exchange Stall',
    npcName: 'Librarian Tessa', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'Book Lover',
    prompt: 'Community stall gives away free entrepreneurship & SA history paperbacks!',
    c1: { label: 'Grab two smart reads & read at park 📚', outcomeText: 'Mind expanded cleanly (+10 Smarts, +6 Happiness)!', tone: 'good', smartsDelta: 10, happinessDelta: 6 },
    c2: { label: 'Keep scrolling Reels 📱', outcomeText: 'Missed free knowledge.', tone: 'normal' },
  },
  {
    id: 'rn_19', zone: 'random', title: 'Aggressive Beggar Swears at You',
    npcName: 'Angry Guy', npcRace: 'Black', npcGender: 'Male', npcRole: 'Drifter',
    prompt: 'Man demands R50 angrily blocking your path at the car door.',
    c1: { label: 'Stand tall, say "No bru" & lock door 🛡️', outcomeText: 'He backed down respecting your tone (+6 Street Cred).', tone: 'good', streetCredDelta: 6 },
    c2: { label: 'Shove him backwards into bush 💥', outcomeText: 'Bystanders gasped — he swung right back!', tone: 'bad', startFight: { reason: 'Parking altercation', opponentName: 'Street Drifter', opponentRole: 'Brawler', hp: 92, minDmg: 8, maxDmg: 16, cashDrop: 120 } },
  },
  {
    id: 'rn_20', zone: 'random', title: 'Free Fruit Smoothie Promo Bike',
    npcName: 'Healthy Brand Crew', npcRace: 'Indian', npcGender: 'Female', npcRole: 'Promo Team',
    prompt: 'Pedal-blender bike offers free mango smoothie if you cycle 30 seconds!',
    c1: { label: 'Cycle fast & drink fresh smoothie 🥤', outcomeText: 'Refreshing boost! (+8 Health, +8 Happiness)', tone: 'good', healthDelta: 8, happinessDelta: 8 },
    c2: { label: 'Pass smiling 👋', outcomeText: 'Kept walking.', tone: 'normal' },
  },
  {
    id: 'rn_21', zone: 'random', title: 'Neighbour’s Kid Sells Lemonade',
    npcName: 'Little Zoe', npcRace: 'Coloured', npcGender: 'Female', npcRole: 'Young Boss',
    prompt: 'Cute 8-year-old runs a cardboard stand: "Fresh lemon R10!"',
    c1: { label: 'Buy 2 cups & tip R30 (-R50) 🍋', outcomeText: 'You made a young entrepreneur’s entire month (+14 Karma, +12 Happy)!', tone: 'good', moneyDelta: -50, karmaDelta: 14, happinessDelta: 12 },
    c2: { label: 'Buy 1 cup exact R10 💵', outcomeText: 'Sweet & crisp (+6 Happiness, +4 Karma).', tone: 'good', moneyDelta: -10, happinessDelta: 6, karmaDelta: 4 },
  },
  {
    id: 'rn_22', zone: 'random', title: 'Taxi Music Debate',
    npcName: 'Driver Baba', npcRace: 'Black', npcGender: 'Male', npcRole: 'Taxi Driver',
    prompt: 'Packed Quantum taxi debates Amapiano vs Old School Kwaito loudly!',
    c1: { label: 'Hype up classic Kwaito & make cab laugh 😂', outcomeText: 'Driver dropped your fare R10 calling you funny (+10 Happiness)!', tone: 'good', moneyDelta: 10, happinessDelta: 10 },
    c2: { label: 'Plug earphones quietly 🎧', outcomeText: 'Peaceful commute (+3 Happiness).', tone: 'normal', happinessDelta: 3 },
  },
];

export const ALL_LOCATION_INTERACTIONS: LocationInteractionDef[] = COMPACT_SPECS.map(expandSpec);

export function pickLocationInteraction(
  zone: LocationZoneId,
  age: number,
  seenIds: string[] = []
): LocationInteractionDef {
  const pool = ALL_LOCATION_INTERACTIONS.filter((ev) => ev.zone === zone && age >= ev.minAge);
  const effectivePool = pool.length > 0 ? pool : ALL_LOCATION_INTERACTIONS.filter((ev) => ev.zone === zone);
  const unseen = effectivePool.filter((ev) => !seenIds.includes(ev.id));
  const pickFrom = unseen.length > 0 ? unseen : effectivePool;
  return pickFrom[Math.floor(Math.random() * pickFrom.length)];
}
