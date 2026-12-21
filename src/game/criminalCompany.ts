export type SyndicateProductId =
  | 'stolen_phones'
  | 'stolen_sneakers'
  | 'weed'
  | 'tik'
  | 'cocaine'
  | 'chop_parts';

export type SyndicateTerritoryId =
  | 'taxi_rank'
  | 'township_corner'
  | 'cbd'
  | 'school_gate'
  | 'tavern'
  | 'university';

export type SyndicateCrewRoleId = 'runner' | 'lookout' | 'seller' | 'enforcer' | 'driver';

export type HijackerRankId = 'none' | 'car_spotter' | 'hijacker' | 'chop_shop_owner';

export interface SyndicateProductDef {
  id: SyndicateProductId;
  name: string;
  emoji: string;
  unitCost: number;
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  heatImpact: number;
  minRep: number;
  note: string;
}

export interface SyndicateTerritoryDef {
  id: SyndicateTerritoryId;
  name: string;
  emoji: string;
  demandMultiplier: number;
  policeRiskPct: number;
  vibe: string;
}

export interface SyndicateCrewRoleDef {
  id: SyndicateCrewRoleId;
  title: string;
  emoji: string;
  monthlyWage: number;
  salesBoostPct: number;
  heatReductionPct: number;
  rivalDefensePct: number;
  note: string;
}

export type MarketSeasonCondition =
  | 'Normal Week'
  | 'Weekend Surge'
  | 'Payday Boom (25th-1st)'
  | 'School Holidays'
  | 'SAPS Crackdown';

export interface CriminalCompanyState {
  unlocked: boolean;
  founded: boolean;
  companyName: string;
  companyCash: number;
  activeProductId: SyndicateProductId;
  stockUnits: number;
  unitPrice: number;
  territoryId: SyndicateTerritoryId;
  crew: Record<SyndicateCrewRoleId, number>;
  heat: number; // 0-100
  reputation: number; // 0-100
  hijackerRank: HijackerRankId;
  carsBoosted: number;
  marketCondition: MarketSeasonCondition;
  totalRevenue: number;
  totalNetProfit: number;
  lastCycleSummary: string | null;
  coolHeatCooldownMonths?: number;
  startedAge?: number;
  plugStatus?: 'Neutral' | 'Friendly' | 'Cut Off';
  rivalStatus?: 'Hostile' | 'Truce' | 'Respects You';
  sellEventsCounter?: number;
  pendingCrisis:
    | {
        id: string;
        title: string;
        description: string;
        kind: 'saps_raid' | 'rival_gang' | 'supplier_squeeze';
      }
    | null;
}

export interface StreetRankDef {
  level: 1 | 2 | 3 | 4 | 5;
  title: string;
  minRep: number;
  maxRep: number;
  unlockedProducts: SyndicateProductId[];
  unlockedTurfs: SyndicateTerritoryId[];
  unlockedCrew: SyndicateCrewRoleId[];
  canUseCartelPlug: boolean;
  wageDiscountPct: number;
  heatResistancePct: number;
  passiveMonthlyIncome: number;
  unlockHighlights: string[];
}

export const STREET_HUSTLER_RANKS: StreetRankDef[] = [
  {
    level: 1,
    title: 'Corner Boy',
    minRep: 0,
    maxRep: 20,
    unlockedProducts: ['stolen_sneakers', 'weed'],
    unlockedTurfs: ['township_corner'],
    unlockedCrew: ['runner'],
    canUseCartelPlug: false,
    wageDiscountPct: 0,
    heatResistancePct: 0,
    passiveMonthlyIncome: 0,
    unlockHighlights: ['Stolen Sneakers & Weed Bags', 'Township Corner turf', 'Runner crew'],
  },
  {
    level: 2,
    title: 'Runner',
    minRep: 21,
    maxRep: 40,
    unlockedProducts: ['stolen_sneakers', 'weed', 'stolen_phones'],
    unlockedTurfs: ['township_corner', 'taxi_rank'],
    unlockedCrew: ['runner', 'lookout'],
    canUseCartelPlug: false,
    wageDiscountPct: 0,
    heatResistancePct: 0,
    passiveMonthlyIncome: 0,
    unlockHighlights: ['New product: Stolen Phones & Tech', 'New turf: Taxi Rank', 'New crew: Lookout'],
  },
  {
    level: 3,
    title: 'Plug',
    minRep: 41,
    maxRep: 70,
    unlockedProducts: ['stolen_sneakers', 'weed', 'stolen_phones', 'tik', 'cocaine'],
    unlockedTurfs: ['township_corner', 'taxi_rank', 'cbd'],
    unlockedCrew: ['runner', 'lookout', 'seller'],
    canUseCartelPlug: true,
    wageDiscountPct: 0,
    heatResistancePct: 10,
    passiveMonthlyIncome: 0,
    unlockHighlights: ['New products: Tik & Cocaine VIP', 'New turf: City CBD', 'New crew: Street Seller', 'Cartel Plug supplier unlocked!'],
  },
  {
    level: 4,
    title: 'Street Boss',
    minRep: 71,
    maxRep: 90,
    unlockedProducts: ['stolen_sneakers', 'weed', 'stolen_phones', 'tik', 'cocaine', 'chop_parts'],
    unlockedTurfs: ['township_corner', 'taxi_rank', 'cbd', 'school_gate', 'university'],
    unlockedCrew: ['runner', 'lookout', 'seller', 'enforcer', 'driver'],
    canUseCartelPlug: true,
    wageDiscountPct: 20,
    heatResistancePct: 20,
    passiveMonthlyIncome: 0,
    unlockHighlights: ['New product: Hijacked Car Parts', 'New turfs: School Gate & University Campus', 'Crew wages -20%', 'Enforcer & Driver unlocked!'],
  },
  {
    level: 5,
    title: 'Kingpin',
    minRep: 91,
    maxRep: 100,
    unlockedProducts: ['stolen_sneakers', 'weed', 'stolen_phones', 'tik', 'cocaine', 'chop_parts'],
    unlockedTurfs: ['township_corner', 'taxi_rank', 'cbd', 'school_gate', 'tavern', 'university'],
    unlockedCrew: ['runner', 'lookout', 'seller', 'enforcer', 'driver'],
    canUseCartelPlug: true,
    wageDiscountPct: 20,
    heatResistancePct: 40,
    passiveMonthlyIncome: 2000,
    unlockHighlights: ['All turfs & products unlocked!', 'EMPIRE status: +R2,000/month passive income', 'SAPS Heat is 40% harder to raise!'],
  },
];

export function getStreetRank(rep: number): StreetRankDef {
  const r = Math.max(0, Math.min(100, rep));
  for (let i = STREET_HUSTLER_RANKS.length - 1; i >= 0; i--) {
    if (r >= STREET_HUSTLER_RANKS[i].minRep) return STREET_HUSTLER_RANKS[i];
  }
  return STREET_HUSTLER_RANKS[0];
}

export function getNextStreetRank(rep: number): StreetRankDef | null {
  const curr = getStreetRank(rep);
  return STREET_HUSTLER_RANKS.find((r) => r.level === curr.level + 1) ?? null;
}

export function getHeatStatusLabel(heat: number): { label: 'Low' | 'Medium' | 'HIGH'; desc: string; cls: string } {
  if (heat >= 70) return { label: 'HIGH', desc: 'SAPS closing in!', cls: 'text-[#DC2626]' };
  if (heat >= 35) return { label: 'Medium', desc: 'Cops asking', cls: 'text-[#D97706]' };
  return { label: 'Low', desc: 'Safe for now', cls: 'text-[#16A34A]' };
}

export function getRepStatusLabel(rep: number): string {
  const rank = getStreetRank(rep);
  if (rank.level >= 5) return 'Kingpin';
  if (rank.level === 4) return 'Street Boss';
  if (rank.level === 3) return 'Big Plug';
  if (rank.level === 2) return 'Known Runner';
  return 'New Face';
}

export function isStreetHustlerJob(job?: { id?: string; title?: string; sector?: string; isRandomPay?: boolean } | null): boolean {
  if (!job) return false;
  return (
    job.id === 'street_hustler_boss' ||
    /street hustler/i.test(job.title ?? '') ||
    (job.sector === 'Criminal' && Boolean(job.isRandomPay))
  );
}

export interface RotatingStreetEventChoice {
  label: string;
  tone: 'green' | 'navy' | 'grey' | 'red';
  moneyDelta?: number;
  heatDelta?: number;
  repDelta?: number;
  stockDelta?: number;
  happyDelta?: number;
  plugStatus?: 'Neutral' | 'Friendly' | 'Cut Off';
  rivalStatus?: 'Hostile' | 'Truce' | 'Respects You';
  logText: string;
  toast: string;
  riskChance?: number;
  riskFail?: {
    moneyDelta?: number;
    heatDelta?: number;
    repDelta?: number;
    stockDelta?: number;
    happyDelta?: number;
    logText: string;
    toast: string;
  };
}

export interface RotatingStreetEvent {
  id: string;
  emoji: string;
  title: string;
  body: string;
  tradeoff: string;
  choices: RotatingStreetEventChoice[];
}

export const STREET_HUSTLER_EVENTS: RotatingStreetEvent[] = [
  {
    id: 'saps_raid',
    emoji: '🚔',
    title: 'SAPS Raid!',
    body: 'Metro police sweep your corner with flashing lights and sirens!',
    tradeoff: 'React fast before they search your bag.',
    choices: [
      {
        label: 'Run (-R300 stock, Heat +10, Rep +5)',
        tone: 'red',
        moneyDelta: -300,
        heatDelta: 10,
        repDelta: 5,
        logText: 'Metro police swept your corner. You bolted down the alley, dropped R300 stock, and earned street respect.',
        toast: '🏃 Escaped! Rep +5, Heat +10',
      },
      {
        label: 'Bribe R500 (Heat -20)',
        tone: 'green',
        moneyDelta: -500,
        heatDelta: -20,
        logText: 'You slipped an officer R500 for lunch and the SAPS van pulled away quietly.',
        toast: '💸 Bribed SAPS — Heat -20!',
      },
      {
        label: 'Hide Stock (Stay Low)',
        tone: 'grey',
        stockDelta: -1,
        heatDelta: -8,
        logText: 'You dumped a piece behind the dustbin and acted casual while SAPS passed.',
        toast: '📦 Hid stock & stayed cool.',
      },
    ],
  },
  {
    id: 'rival_move',
    emoji: '😡',
    title: 'Rival Move!',
    body: 'Hillbrow Crew rolled up in a VW Polo claiming this corner belongs to them!',
    tradeoff: 'Back down and lose rep, or fight for the block.',
    choices: [
      {
        label: 'Fight For Corner (Risk)',
        tone: 'red',
        repDelta: 9,
        heatDelta: 12,
        rivalStatus: 'Respects You',
        logText: 'You stood your ground against the Hillbrow Crew and held your block!',
        toast: '💪 Held the corner! Rep +9',
        riskChance: 0.4,
        riskFail: {
          moneyDelta: -400,
          repDelta: -4,
          heatDelta: 14,
          happyDelta: -10,
          logText: 'Hillbrow Crew jumped you and took R400 cash before speeding off.',
          toast: '🤕 Rough clash! Lost R400',
        },
      },
      {
        label: 'Pay Protection R800',
        tone: 'navy',
        moneyDelta: -800,
        heatDelta: -5,
        rivalStatus: 'Truce',
        logText: 'You paid R800 protection to Hillbrow Crew to keep selling peacefully.',
        toast: 'Paid R800 — temporary truce.',
      },
      {
        label: 'Negotiate Territory',
        tone: 'green',
        repDelta: 3,
        rivalStatus: 'Truce',
        logText: 'You calmed the Hillbrow Crew down and agreed to share the taxi rank side.',
        toast: '🤝 Negotiated truce! Rep +3',
      },
    ],
  },
  {
    id: 'gogo_questions',
    emoji: '👵',
    title: 'Gogo Asks Questions',
    body: '"Where is all this cash coming from, my child? You never bring receipts home."',
    tradeoff: 'Fast money brings family suspicion.',
    choices: [
      {
        label: 'Give Gogo R500 (+Happy)',
        tone: 'green',
        moneyDelta: -500,
        happyDelta: 14,
        logText: 'You blessed Gogo with R500 for groceries. She smiled and prayed for you.',
        toast: '❤️ Blessed Gogo! Happiness +14',
      },
      {
        label: 'Blame Spaza Shifts',
        tone: 'grey',
        repDelta: 1,
        logText: 'You told Gogo it was overtime at the spaza shop. She raised an eyebrow.',
        toast: 'Gogo nodded slowly.',
      },
      {
        label: 'Tell The Truth',
        tone: 'navy',
        repDelta: 6,
        happyDelta: -8,
        logText: 'You admitted the street life to Gogo. She wept quietly but you kept it real.',
        toast: 'Rep +6, Gogo is worried.',
      },
    ],
  },
  {
    id: 'bulk_buyer',
    emoji: '💰',
    title: 'Big Bulk Buyer',
    body: 'A minibus taxi owner pulls over asking for an urgent bulk order — cash in hand.',
    tradeoff: 'Big reward if legit, small heat bump.',
    choices: [
      {
        label: 'Close Deal (+R950, Heat +6)',
        tone: 'green',
        moneyDelta: 950,
        heatDelta: 6,
        repDelta: 4,
        logText: 'You closed a fat bulk deal with a taxi owner for +R950 cash!',
        toast: '🔥 +R950 bulk sale! Rep +4',
      },
      {
        label: 'Ask For Deposit First',
        tone: 'navy',
        moneyDelta: 400,
        repDelta: 2,
        logText: 'You played it smart and secured a R400 deposit upfront.',
        toast: '✅ Secured R400 deposit.',
      },
      {
        label: 'Walk Away (Safe)',
        tone: 'grey',
        heatDelta: -4,
        logText: 'Something felt off, so you walked away cleanly.',
        toast: 'Stayed safe. Heat -4',
      },
    ],
  },
  {
    id: 'loadshedding',
    emoji: '⚡',
    title: 'Stage 6 Load Shedding',
    body: 'The whole township goes pitch black! Streetlights are dead.',
    tradeoff: 'Good cover from cameras, risky for jackings.',
    choices: [
      {
        label: 'Hustle In The Dark (+R600, Rep +4)',
        tone: 'green',
        moneyDelta: 600,
        repDelta: 4,
        heatDelta: 2,
        logText: 'With CCTV dead during load shedding, you moved stock cleanly for +R600!',
        toast: '⚡ Dark-hour hustle +R600!',
      },
      {
        label: 'Guard Your Stash',
        tone: 'grey',
        heatDelta: -5,
        logText: 'You locked up your stash until the lights came back on.',
        toast: 'Stash safe. Heat -5',
      },
    ],
  },
  {
    id: 'undercover',
    emoji: '🕵️',
    title: 'Undercover Buyer?',
    body: 'A guy in spotless boots keeps asking loud questions about your supplier.',
    tradeoff: 'Could be a Hawk detective wearing plain clothes.',
    choices: [
      {
        label: 'Refuse Sale (Heat -10)',
        tone: 'green',
        heatDelta: -10,
        repDelta: 2,
        logText: 'You trusted your gut and turned away a likely undercover cop!',
        toast: '🧠 Smart move! Heat -10',
      },
      {
        label: 'Test Him First',
        tone: 'navy',
        repDelta: 4,
        logText: 'You grilled him on local slang. He froze and walked off — definitely a cop!',
        toast: '😎 Exposed him! Rep +4',
      },
      {
        label: 'Sell Anyway (Big Risk)',
        tone: 'red',
        moneyDelta: 500,
        heatDelta: 18,
        logText: 'It was a risky sale — you got R500, though detectives now know your face.',
        toast: '⚠️ +R500, Heat +18!',
      },
    ],
  },
  {
    id: 'payday_friday',
    emoji: '🎉',
    title: 'Payday Friday Rush',
    body: 'It is the 25th! The rank is packed and everybody has fresh cash.',
    tradeoff: 'Biggest sales night of the month.',
    choices: [
      {
        label: 'Push Hard (+R850, Rep +5)',
        tone: 'green',
        moneyDelta: 850,
        repDelta: 5,
        heatDelta: 8,
        logText: 'Payday Friday went crazy — you cleared +R850 on the corner!',
        toast: '💸 Payday cash +R850! Rep +5',
      },
      {
        label: 'Keep Prices Low (Rep +7)',
        tone: 'navy',
        moneyDelta: 420,
        repDelta: 7,
        heatDelta: 2,
        logText: 'You gave regulars Payday discounts — word spread fast (+7 Rep)!',
        toast: '⭐ Customers love you! Rep +7',
      },
    ],
  },
  {
    id: 'plug_bonus',
    emoji: '🤝',
    title: 'Mr. van der Merwe Calls',
    body: 'Your plug has extra warehouse stock falling off a truck today.',
    tradeoff: 'Build plug trust or save your cash.',
    choices: [
      {
        label: 'Buy Bonus +5 Stock (R400)',
        tone: 'green',
        moneyDelta: -400,
        stockDelta: 5,
        repDelta: 3,
        plugStatus: 'Friendly',
        logText: 'Mr. van der Merwe dropped off 5 bonus units cheap. Good doing business!',
        toast: '📦 +5 Stock from Plug!',
      },
      {
        label: 'Pass Politely',
        tone: 'grey',
        logText: 'You told Mr. van der Merwe maybe next time.',
        toast: 'Passed on extra stock.',
      },
    ],
  },
  {
    id: 'community_meeting',
    emoji: '📣',
    title: 'Street Committee Meeting',
    body: 'Ward elders are meeting right near your corner about neighbourhood crime.',
    tradeoff: 'Keep the locals happy so they do not snitch.',
    choices: [
      {
        label: 'Donate R300 To Youth Cup',
        tone: 'green',
        moneyDelta: -300,
        heatDelta: -14,
        repDelta: 5,
        logText: 'You sponsored drinks for the ward youth soccer cup. Locals respect you!',
        toast: '⚽ Locals love it! Heat -14, Rep +5',
      },
      {
        label: 'Lay Low Tonight',
        tone: 'grey',
        heatDelta: -6,
        logText: 'You gave the elders space tonight so nobody looked your way.',
        toast: 'Quiet night. Heat -6',
      },
      {
        label: 'Ignore Them',
        tone: 'red',
        heatDelta: 12,
        logText: 'You ignored the street committee. Someone took down your description.',
        toast: '⚠️ Heat +12!',
      },
    ],
  },
  {
    id: 'runner_bail',
    emoji: '🏃',
    title: 'Stop-and-Search Scare',
    body: 'A young corner helper got stopped by Metro cops holding a phone box.',
    tradeoff: 'Protect your name on the streets.',
    choices: [
      {
        label: 'Help Out R400 (Rep +6)',
        tone: 'green',
        moneyDelta: -400,
        repDelta: 6,
        heatDelta: -4,
        logText: 'You sorted out bail fast. Word got around that you take care of your people!',
        toast: '⭐ Loyalty up! Rep +6',
      },
      {
        label: 'Tell Him To Lay Low',
        tone: 'grey',
        repDelta: -2,
        logText: 'You stayed out of it. Your street rep dipped slightly.',
        toast: 'Stayed quiet. Rep -2',
      },
    ],
  },
  {
    id: 'chop_tip',
    emoji: '🚘',
    title: 'Chop-Shop Tip-Off',
    body: 'A local mechanic knows a fast courier job dropping parts across town.',
    tradeoff: 'Easy money if you keep your head down.',
    choices: [
      {
        label: 'Run The Drop (+R750, Heat +9)',
        tone: 'green',
        moneyDelta: 750,
        heatDelta: 9,
        repDelta: 4,
        logText: 'You completed the quiet parts drop cleanly for +R750!',
        toast: '🚘 Clean drop +R750!',
      },
      {
        label: 'Decline The Job',
        tone: 'grey',
        heatDelta: -3,
        logText: 'You passed on the chop-shop run to stay off cameras.',
        toast: 'Passed cleanly.',
      },
    ],
  },
  {
    id: 'heatwave_slow',
    emoji: '☀️',
    title: 'Hot Afternoon Slump',
    body: 'It is 36°C and barely anyone is walking past your corner.',
    tradeoff: 'Turn a slow day into goodwill.',
    choices: [
      {
        label: 'Share Cold Drinks (-R150, Rep +4)',
        tone: 'green',
        moneyDelta: -150,
        repDelta: 4,
        happyDelta: 5,
        logText: 'You bought cold Fanta for regulars waiting at the rank. Street cred up!',
        toast: '🥤 Regulars smiled! Rep +4',
      },
      {
        label: 'Pack Up Early (-Heat)',
        tone: 'grey',
        heatDelta: -6,
        logText: 'You headed home early to rest and let the corner cool off.',
        toast: 'Rested up. Heat -6',
      },
    ],
  },
];

export const SYNDICATE_PRODUCTS: SyndicateProductDef[] = [
  {
    id: 'stolen_phones',
    name: 'Stolen Phones & Tech',
    emoji: '📱',
    unitCost: 350,
    basePrice: 700,
    minPrice: 400,
    maxPrice: 1300,
    heatImpact: 4,
    minRep: 0,
    note: 'Fast flips at taxi ranks & CBD. Moderate buyer disputes.',
  },
  {
    id: 'stolen_sneakers',
    name: 'Stolen Sneakers & Clothes',
    emoji: '👟',
    unitCost: 240,
    basePrice: 520,
    minPrice: 300,
    maxPrice: 950,
    heatImpact: 2,
    minRep: 0,
    note: 'Low heat street flips; steady weekend shoppers.',
  },
  {
    id: 'weed',
    name: 'Weed Bags',
    emoji: '🌿',
    unitCost: 45,
    basePrice: 110,
    minPrice: 60,
    maxPrice: 220,
    heatImpact: 5,
    minRep: 10,
    note: 'High steady demand, Heat +5. Safe starter product.',
  },
  {
    id: 'tik',
    name: 'Tik / Crystal',
    emoji: '💎',
    unitCost: 110,
    basePrice: 280,
    minPrice: 150,
    maxPrice: 520,
    heatImpact: 20,
    minRep: 28,
    note: 'Huge profit margin, Heat +20, violent rival turf risk.',
  },
  {
    id: 'cocaine',
    name: 'Cocaine VIP',
    emoji: '❄️',
    unitCost: 380,
    basePrice: 880,
    minPrice: 500,
    maxPrice: 1500,
    heatImpact: 35,
    minRep: 48,
    note: 'Sandton VIP money, Heat +35 — Hawks & SAPS watch closely.',
  },
  {
    id: 'chop_parts',
    name: 'Hijacked Car Parts',
    emoji: '🚘',
    unitCost: 1600,
    basePrice: 3900,
    minPrice: 2200,
    maxPrice: 7200,
    heatImpact: 40,
    minRep: 40,
    note: 'Chop-Shop parts (Heat +40). Unlocks best with Hijacker branch!',
  },
];

export const SYNDICATE_TERRITORIES: SyndicateTerritoryDef[] = [
  {
    id: 'township_corner',
    name: 'Township Corner',
    emoji: '🏘️',
    demandMultiplier: 1.0,
    policeRiskPct: 12,
    vibe: 'Balanced regular buyers, low SAPS patrol frequency.',
  },
  {
    id: 'taxi_rank',
    name: 'Taxi Rank',
    emoji: '🚐',
    demandMultiplier: 1.35,
    policeRiskPct: 20,
    vibe: 'Packed commuters all day, fast volume, medium police patrols.',
  },
  {
    id: 'cbd',
    name: 'City CBD',
    emoji: '🏙️',
    demandMultiplier: 1.45,
    policeRiskPct: 32,
    vibe: 'Big spenders & CCTV everywhere — watch SAPS metro units!',
  },
  {
    id: 'school_gate',
    name: 'School & College Gate',
    emoji: '🎒',
    demandMultiplier: 1.15,
    policeRiskPct: 24,
    vibe: 'Quick phone/snack flips, severe community backlash if caught.',
  },
  {
    id: 'tavern',
    name: 'Shisanyama & Tavern Strip',
    emoji: '🍺',
    demandMultiplier: 1.4,
    policeRiskPct: 28,
    vibe: 'Wild night buyers, high fight & rival gang clashes.',
  },
  {
    id: 'university',
    name: 'University Campus Strip',
    emoji: '🎓',
    demandMultiplier: 1.5,
    policeRiskPct: 25,
    vibe: 'Rich student allowance boom during term & payday weekends!',
  },
];

export const SYNDICATE_CREW_ROLES: SyndicateCrewRoleDef[] = [
  {
    id: 'runner',
    title: 'Runner',
    emoji: '🏃',
    monthlyWage: 450,
    salesBoostPct: 28,
    heatReductionPct: 0,
    rivalDefensePct: 5,
    note: 'Moves stock faster across alleys (+28% sales capacity).',
  },
  {
    id: 'lookout',
    title: 'Lookout',
    emoji: '👀',
    monthlyWage: 500,
    salesBoostPct: 5,
    heatReductionPct: 12,
    rivalDefensePct: 10,
    note: 'Whistles when SAPS Quantum approaches (-12% raid risk).',
  },
  {
    id: 'seller',
    title: 'Street Seller',
    emoji: '🕶️',
    monthlyWage: 850,
    salesBoostPct: 48,
    heatReductionPct: 0,
    rivalDefensePct: 8,
    note: 'Works full shifts at corners (+48% sales volume).',
  },
  {
    id: 'enforcer',
    title: 'Enforcer',
    emoji: '💪',
    monthlyWage: 1200,
    salesBoostPct: 10,
    heatReductionPct: 4,
    rivalDefensePct: 35,
    note: 'Protects turf from rival gangs & collects unpaid debt.',
  },
  {
    id: 'driver',
    title: 'Getaway Driver',
    emoji: '🚗',
    monthlyWage: 1500,
    salesBoostPct: 15,
    heatReductionPct: 10,
    rivalDefensePct: 20,
    note: 'Fast escape routes + unlocks stronger car hijacking hits.',
  },
];

export function createInitialCriminalCompanyState(playerName = 'Street'): CriminalCompanyState {
  const first = playerName.trim().split(' ')[0] || 'Mzansi';
  return {
    unlocked: false,
    founded: false,
    companyName: `${first} Street Hustle`,
    companyCash: 0,
    activeProductId: 'stolen_sneakers',
    stockUnits: 0,
    unitPrice: 520,
    territoryId: 'township_corner',
    crew: {
      runner: 0,
      lookout: 0,
      seller: 0,
      enforcer: 0,
      driver: 0,
    },
    heat: 8,
    reputation: 15,
    hijackerRank: 'none',
    carsBoosted: 0,
    marketCondition: 'Normal Week',
    totalRevenue: 0,
    totalNetProfit: 0,
    lastCycleSummary: null,
    coolHeatCooldownMonths: 0,
    startedAge: 19,
    plugStatus: 'Neutral',
    rivalStatus: 'Hostile',
    sellEventsCounter: 0,
    pendingCrisis: null,
  };
}

export function ensureCriminalCompanyState(
  existing?: Partial<CriminalCompanyState> | null,
  playerName = 'Street',
  crimesCommittedCount = 0
): CriminalCompanyState {
  const base = createInitialCriminalCompanyState(playerName);
  const merged: CriminalCompanyState = {
    ...base,
    ...(existing ?? {}),
    crew: {
      ...base.crew,
      ...(existing?.crew ?? {}),
    },
  };
  if (crimesCommittedCount >= 5) {
    merged.unlocked = true;
  }
  return merged;
}

export function getSyndicateProduct(id: SyndicateProductId): SyndicateProductDef {
  return SYNDICATE_PRODUCTS.find((p) => p.id === id) ?? SYNDICATE_PRODUCTS[0];
}

export function getSyndicateTerritory(id: SyndicateTerritoryId): SyndicateTerritoryDef {
  return SYNDICATE_TERRITORIES.find((t) => t.id === id) ?? SYNDICATE_TERRITORIES[0];
}

export interface DemandEstimate {
  label: 'Very Low' | 'Low' | 'Medium' | 'High' | 'Very High';
  estimatedUnitsPerCycle: number;
  policeRiskPct: number;
  monthlyCrewWages: number;
}

export function computeSyndicateDemand(st: CriminalCompanyState): DemandEstimate {
  const prod = getSyndicateProduct(st.activeProductId);
  const terr = getSyndicateTerritory(st.territoryId);

  const priceRatio = st.unitPrice / Math.max(1, prod.basePrice);
  const priceFactor = priceRatio <= 0.8 ? 1.45 : priceRatio <= 1.05 ? 1.15 : priceRatio <= 1.3 ? 0.78 : 0.42;

  const condFactor =
    st.marketCondition === 'Payday Boom (25th-1st)'
      ? 1.5
      : st.marketCondition === 'Weekend Surge'
      ? 1.3
      : st.marketCondition === 'School Holidays'
      ? 1.2
      : st.marketCondition === 'SAPS Crackdown'
      ? 0.55
      : 1.0;

  const rank = getStreetRank(st.reputation);
  let crewSalesPct = 100;
  let crewHeatReduction = 0;
  let monthlyCrewWages = 0;

  for (const role of SYNDICATE_CREW_ROLES) {
    const count = st.crew[role.id] ?? 0;
    crewSalesPct += count * role.salesBoostPct;
    crewHeatReduction += count * role.heatReductionPct;
    monthlyCrewWages += count * role.monthlyWage;
  }
  if (rank.wageDiscountPct > 0) {
    monthlyCrewWages = Math.round(monthlyCrewWages * (1 - rank.wageDiscountPct / 100));
  }

  const repFactor = 0.8 + st.reputation / 200; // 0.8x..1.3x
  const rawUnits = Math.max(
    1,
    Math.round(8 * terr.demandMultiplier * priceFactor * condFactor * (crewSalesPct / 100) * repFactor)
  );

  const label: DemandEstimate['label'] =
    rawUnits >= 28
      ? 'Very High'
      : rawUnits >= 18
      ? 'High'
      : rawUnits >= 10
      ? 'Medium'
      : rawUnits >= 5
      ? 'Low'
      : 'Very Low';

  const policeRiskPct = Math.max(
    3,
    Math.min(95, Math.round(terr.policeRiskPct + st.heat * 0.45 + prod.heatImpact * 0.35 - crewHeatReduction))
  );

  return {
    label,
    estimatedUnitsPerCycle: rawUnits,
    policeRiskPct,
    monthlyCrewWages,
  };
}

export function rollMarketCondition(): MarketSeasonCondition {
  const pool: MarketSeasonCondition[] = [
    'Normal Week',
    'Normal Week',
    'Weekend Surge',
    'Payday Boom (25th-1st)',
    'School Holidays',
    'SAPS Crackdown',
  ];
  return pool[Math.floor(Math.random() * pool.length)];
}

export function runSyndicateBusinessCycle(
  prev: CriminalCompanyState,
  opts?: { randomFn?: () => number }
): {
  next: CriminalCompanyState;
  grossRevenue: number;
  wagesPaid: number;
  unitsSold: number;
  netProfit: number;
  raidTriggered: boolean;
  summaryText: string;
} {
  const rng = opts?.randomFn ?? Math.random;
  const next: CriminalCompanyState = structuredClone(prev);
  if (!next.founded) {
    return {
      next,
      grossRevenue: 0,
      wagesPaid: 0,
      unitsSold: 0,
      netProfit: 0,
      raidTriggered: false,
      summaryText: 'Open your Street Hustle Company first to start selling stock.',
    };
  }

  const prod = getSyndicateProduct(next.activeProductId);
  const est = computeSyndicateDemand(next);
  const unitsSold = Math.min(next.stockUnits, est.estimatedUnitsPerCycle);
  const grossRevenue = unitsSold * next.unitPrice;
  const wagesPaid = est.monthlyCrewWages;

  next.stockUnits = Math.max(0, next.stockUnits - unitsSold);
  next.companyCash += grossRevenue - wagesPaid;
  if (next.companyCash < 0) next.companyCash = 0;

  const netProfit = grossRevenue - wagesPaid;
  next.totalRevenue += grossRevenue;
  next.totalNetProfit += netProfit;

  if (unitsSold > 0) {
    const rankNow = getStreetRank(next.reputation);
    const heatMult = 1 - rankNow.heatResistancePct / 100;
    const rawHeatGain = Math.max(2, prod.heatImpact * 0.45);
    next.heat = Math.min(100, Math.round(next.heat + Math.max(1, rawHeatGain * heatMult)));
    next.reputation = Math.min(100, next.reputation + (unitsSold >= 8 ? 4 : 2));
  } else {
    next.heat = Math.max(0, next.heat - 8);
  }

  next.marketCondition = rollMarketCondition();

  let raidTriggered = false;
  if (!next.pendingCrisis && (next.heat >= 70 || (unitsSold > 0 && rng() * 100 < est.policeRiskPct * 0.45))) {
    raidTriggered = true;
    const roll = rng();
    if (roll < 0.48) {
      next.pendingCrisis = {
        id: `crisis_saps_${Date.now()}`,
        title: '🚨 SAPS Tactical Raid Warning!',
        description: `Informants tipped off detectives about "${next.companyName}" (${next.heat}% Heat). Officers are circling your stash!`,
        kind: 'saps_raid',
      };
    } else if (roll < 0.82) {
      next.pendingCrisis = {
        id: `crisis_rival_${Date.now()}`,
        title: '🔫 Rival Crew Demands Turf Tax!',
        description: `A rival corner boss wants 30% of your territory profits at ${getSyndicateTerritory(next.territoryId).name}!`,
        kind: 'rival_gang',
      };
    } else {
      next.pendingCrisis = {
        id: `crisis_supp_${Date.now()}`,
        title: '📦 Supplier Demands Immediate Cash!',
        description: 'Your wholesale plug bumped prices up and wants R2,000 protection fees right now.',
        kind: 'supplier_squeeze',
      };
    }
  }

  const summaryText =
    unitsSold > 0
      ? `Sold ${unitsSold}x ${prod.name} for R${grossRevenue.toLocaleString()} (Wages -R${wagesPaid.toLocaleString()}, Net ${
          netProfit >= 0 ? '+' : '-'
        }R${Math.abs(netProfit).toLocaleString()}). Demand next cycle: ${next.marketCondition}.`
      : `Zero stock sold (restock ${prod.name}!). Crew wages paid: R${wagesPaid.toLocaleString()}.`;

  next.lastCycleSummary = summaryText;
  return {
    next,
    grossRevenue,
    wagesPaid,
    unitsSold,
    netProfit,
    raidTriggered,
    summaryText,
  };
}
