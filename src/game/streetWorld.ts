import { Gender } from './types';

export type WeaponId = 'fists' | 'knuckle_duster' | 'bat' | 'knife' | 'panga' | 'gun';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  emoji: string;
  price: number;
  bonusDamage: number;
  killChance: number; // percentage 0-100
  policeRiskAfter: number; // percentage 0-100
  illegal: boolean;
  description: string;
}

export const SA_WEAPONS: WeaponDef[] = [
  {
    id: 'fists',
    name: 'Fists',
    emoji: '✊',
    price: 0,
    bonusDamage: 0,
    killChance: 0,
    policeRiskAfter: 0,
    illegal: false,
    description: 'Always with you. Normal punch & kick damage.',
  },
  {
    id: 'knuckle_duster',
    name: 'Knuckle Duster',
    emoji: '🥊',
    price: 200,
    bonusDamage: 10,
    killChance: 5,
    policeRiskAfter: 8,
    illegal: false,
    description: '+10 damage on weapon strike. Heavy street hits.',
  },
  {
    id: 'bat',
    name: 'Bat',
    emoji: '🏏',
    price: 300,
    bonusDamage: 15,
    killChance: 8,
    policeRiskAfter: 10,
    illegal: false,
    description: '+15 damage. Classic boot-of-the-car slugger.',
  },
  {
    id: 'knife',
    name: 'Knife',
    emoji: '🔪',
    price: 500,
    bonusDamage: 25,
    killChance: 20,
    policeRiskAfter: 20,
    illegal: true,
    description: '+25 damage, 20% kill chance in a fight.',
  },
  {
    id: 'panga',
    name: 'Panga / Machete',
    emoji: '⚔️',
    price: 800,
    bonusDamage: 35,
    killChance: 28,
    policeRiskAfter: 25,
    illegal: true,
    description: '+35 brutal damage, 28% kill chance.',
  },
  {
    id: 'gun',
    name: 'Gun (Illegal)',
    emoji: '🔫',
    price: 5000,
    bonusDamage: 80,
    killChance: 80,
    policeRiskAfter: 30,
    illegal: true,
    description: '+80 damage, 80% kill chance, 30% police catch you after.',
  },
];

export function getWeaponById(id?: string): WeaponDef {
  return SA_WEAPONS.find((w) => w.id === id) ?? SA_WEAPONS[0];
}

export interface GangDef {
  id: string;
  name: string;
  emoji: string;
  power: number;
  territory: string;
  requiredStreetCred: number;
  weeklyMoney: number;
  streetGain: number;
  riskLabel: string;
  description: string;
}

export const SA_GANGS: GangDef[] = [
  {
    id: 'location_boys',
    name: 'Location Boys',
    emoji: '😈',
    power: 68,
    territory: 'Mamelodi & Atteridgeville',
    requiredStreetCred: 15,
    weeklyMoney: 450,
    streetGain: 4,
    riskLabel: 'Medium Police & Street Heat',
    description: 'Tight township crew controlling spaza corners and taxi ranks.',
  },
  {
    id: 'soweto_kings',
    name: 'Soweto Kings',
    emoji: '👑',
    power: 82,
    territory: 'Orlando West & Meadowlands',
    requiredStreetCred: 30,
    weeklyMoney: 750,
    streetGain: 6,
    riskLabel: 'High Rival War Risk',
    description: 'Feared Soweto outfit known for loyalty and heavy turf wars.',
  },
  {
    id: 'sandton_boys',
    name: 'Sandton Boys',
    emoji: '🕶️',
    power: 76,
    territory: 'Sandton & Alexandra Border',
    requiredStreetCred: 40,
    weeklyMoney: 1100,
    streetGain: 5,
    riskLabel: 'VIP Clubs & Police Stings',
    description: 'Fast money, flashy cars, and high-stakes club protection rackets.',
  },
  {
    id: 'cape_flats_numbers',
    name: 'Cape Flats Numbers',
    emoji: '🔥',
    power: 95,
    territory: 'Hanover Park & Mitchells Plain',
    requiredStreetCred: 60,
    weeklyMoney: 1650,
    streetGain: 9,
    riskLabel: 'Deadly Gang Wars & SAPS Raids',
    description: 'Hardcore syndicate with massive power, big payouts, and lethal turf wars.',
  },
];

export interface PlayerGangState {
  id: string;
  name: string;
  isCustom: boolean;
  power: number;
  territory: string;
  territoryPct: number;
  weeklyMoney: number;
  recruitedIds: string[];
  recruitedNames: string[];
  warsWon: number;
}

export type DrugId = 'weed' | 'lean' | 'mandrax' | 'tik' | 'nyaope' | 'pills' | 'coke';

export interface DrugDef {
  id: DrugId;
  name: string;
  emoji: string;
  buyPrice: number;
  sellMin: number;
  sellMax: number;
  happinessBoost: number;
  healthCost: number;
  smartsCost: number;
  addictionGain: number;
  bustRisk: number;
}

export const SA_DRUGS: DrugDef[] = [
  {
    id: 'weed',
    name: 'Dagga / Weed',
    emoji: '🌿',
    buyPrice: 100,
    sellMin: 160,
    sellMax: 240,
    happinessBoost: 24,
    healthCost: 6,
    smartsCost: 6,
    addictionGain: 12,
    bustRisk: 14,
  },
  {
    id: 'lean',
    name: 'Codeine Lean',
    emoji: '🟣',
    buyPrice: 300,
    sellMin: 460,
    sellMax: 680,
    happinessBoost: 28,
    healthCost: 10,
    smartsCost: 9,
    addictionGain: 20,
    bustRisk: 22,
  },
  {
    id: 'mandrax',
    name: 'Buttons / Mandrax',
    emoji: '⚪',
    buyPrice: 220,
    sellMin: 360,
    sellMax: 540,
    happinessBoost: 26,
    healthCost: 14,
    smartsCost: 12,
    addictionGain: 26,
    bustRisk: 30,
  },
  {
    id: 'tik',
    name: 'Tik (Crystal Meth)',
    emoji: '💎',
    buyPrice: 350,
    sellMin: 560,
    sellMax: 890,
    happinessBoost: 32,
    healthCost: 18,
    smartsCost: 14,
    addictionGain: 34,
    bustRisk: 36,
  },
  {
    id: 'nyaope',
    name: 'Nyaope / Whoonga',
    emoji: '🌫️',
    buyPrice: 150,
    sellMin: 260,
    sellMax: 420,
    happinessBoost: 25,
    healthCost: 22,
    smartsCost: 16,
    addictionGain: 40,
    bustRisk: 32,
  },
  {
    id: 'pills',
    name: 'Ecstasy / Molly Pills',
    emoji: '💊',
    buyPrice: 500,
    sellMin: 760,
    sellMax: 1120,
    happinessBoost: 30,
    healthCost: 12,
    smartsCost: 10,
    addictionGain: 20,
    bustRisk: 28,
  },
  {
    id: 'coke',
    name: 'Cocaine',
    emoji: '❄️',
    buyPrice: 1000,
    sellMin: 1500,
    sellMax: 2200,
    happinessBoost: 34,
    healthCost: 15,
    smartsCost: 10,
    addictionGain: 25,
    bustRisk: 38,
  },
];

export type FightMoveId = 'punch' | 'kick' | 'tackle' | 'block' | 'run' | 'weapon';

export interface FightOpponent {
  name: string;
  role: string;
  emoji: string;
  maxHealth: number;
  health: number;
  minDmg: number;
  maxDmg: number;
  cashDrop: number;
  streetGain: number;
  isGangWar?: boolean;
  isFatalCapable?: boolean;
  avengerId?: string;
}

export interface FightSession {
  id: string;
  reason: string;
  opponent: FightOpponent;
  playerHealth: number;
  playerMaxHealth: number;
  round: number;
  logs: string[];
  finished: boolean;
  outcome?: 'win' | 'lose' | 'escaped' | 'killed';
  weaponUsed: boolean;
  gunFired: boolean;
  gangBackupUsed: boolean;
}

export interface ChoiceOptionDef {
  id: string;
  label: string;
}

export interface DynamicScenarioDef {
  id: string;
  category: 'boss' | 'drug' | 'dating' | 'gang_war';
  title: string;
  emoji: string;
  description: string;
  choices: {
    id: string;
    label: string;
    apply: (ctx: {
      age: number;
      money: number;
      smarts: number;
      streetCred: number;
      partner: string | null;
      jobTitle?: string;
      gangName?: string;
    }) => {
      logText: string;
      tone: 'normal' | 'good' | 'bad' | 'milestone';
      stats?: { health?: number; happiness?: number; smarts?: number; looks?: number };
      moneyDelta?: number;
      streetCredDelta?: number;
      drugAddictionDelta?: number;
      relationshipDelta?: number;
      quitJob?: boolean;
      fired?: boolean;
      breakUp?: boolean;
      jailRisk?: number;
      deathRisk?: number;
      deathCause?: string;
      startFight?: {
        reason: string;
        opponentName: string;
        opponentRole: string;
        hp: number;
        minDmg: number;
        maxDmg: number;
        cashDrop: number;
        isGangWar?: boolean;
      };
    };
  }[];
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function buildRandomFightOpponent(
  age: number,
  streetCred: number,
  options?: { isGangWar?: boolean; customName?: string; customRole?: string; reason?: string }
): FightOpponent {
  const names = [
    'Bongani M',
    'Keegan Davids',
    'Pieter S',
    'Sbu Dlamini',
    'Tshepo K',
    'Devon Adams',
    'Vusi N',
    'Mdu Zulu',
  ];
  if (options?.isGangWar) {
    return {
      name: options.customName ?? pick(names),
      role: options.customRole ?? 'Rival Gang Enforcer',
      emoji: '😈',
      maxHealth: 115,
      health: 115,
      minDmg: 14,
      maxDmg: 24,
      cashDrop: randInt(400, 1400),
      streetGain: 16,
      isGangWar: true,
      isFatalCapable: age >= 15,
    };
  }
  if (age < 13) {
    return {
      name: options?.customName ?? pick(names),
      role: options?.customRole ?? 'School Bully',
      emoji: '😤',
      maxHealth: 65,
      health: 65,
      minDmg: 6,
      maxDmg: 12,
      cashDrop: randInt(20, 80),
      streetGain: 6,
      isFatalCapable: false,
    };
  }
  const scale = Math.min(35, Math.floor(streetCred * 0.3));
  return {
    name: options?.customName ?? pick(names),
    role: options?.customRole ?? pick(['Street Tough', 'Taxi Rank Rival', 'Tavern Brawler', 'Block Hustler']),
    emoji: '🥊',
    maxHealth: 85 + scale,
    health: 85 + scale,
    minDmg: 10,
    maxDmg: 19 + Math.floor(scale / 5),
    cashDrop: randInt(120, 650),
    streetGain: 10,
    isFatalCapable: age >= 15,
  };
}

export const BOSS_EVENTS: DynamicScenarioDef[] = [
  {
    id: 'boss_late_shift',
    category: 'boss',
    title: 'Boss Confrontation',
    emoji: '😤',
    description: 'Your boss caught you walking in 25 minutes late! "Why are you late again?!"',
    choices: [
      {
        id: 'apologize',
        label: 'Apologize & work extra 🙏',
        apply: () => ({
          logText: 'You apologized sincerely to your boss and stayed back to clean up. Kept your job! 🙏',
          tone: 'good',
          stats: { happiness: -3, smarts: 2 },
        }),
      },
      {
        id: 'talk_back',
        label: 'Talk back to the boss 🗣️',
        apply: () => {
          const fired = Math.random() < 0.55;
          return fired
            ? {
                logText: 'You snapped back at your boss and got FIRED on the spot! 😡',
                tone: 'bad',
                stats: { happiness: -14 },
                fired: true,
              }
            : {
                logText: 'You stood up for yourself about Pretoria taxi traffic and your boss backed off! 😎',
                tone: 'normal',
                stats: { happiness: 6 },
                streetCredDelta: 4,
              };
        },
      },
      {
        id: 'quit_job',
        label: 'Quit right now 👋',
        apply: () => ({
          logText: 'You dropped your badge on the counter and walked out! 👋',
          tone: 'normal',
          stats: { happiness: 5 },
          quitJob: true,
        }),
      },
    ],
  },
  {
    id: 'boss_missing_cash',
    category: 'boss',
    title: 'Short Till at Work',
    emoji: '💸',
    description: 'Your manager says the cash box is R200 short and looks straight at you.',
    choices: [
      {
        id: 'pay_back',
        label: 'Cover R200 to stay clean 💵',
        apply: ({ money }) =>
          money >= 200
            ? {
                logText: 'You covered the R200 shortage so there was zero drama with management.',
                tone: 'normal',
                moneyDelta: -200,
                stats: { happiness: -4 },
              }
            : {
                logText: 'You explained you didn’t even have R200 and offered to recount the slips. Boss accepted!',
                tone: 'good',
              },
      },
      {
        id: 'argue_innocent',
        label: 'Deny it & demand CCTV 📹',
        apply: () => ({
          logText: 'CCTV proved another worker made a mistake! Your manager apologized and tipped you R150! 🎉',
          tone: 'good',
          moneyDelta: 150,
          stats: { happiness: 8, smarts: 3 },
        }),
      },
      {
        id: 'pocket_more',
        label: 'Quit before they dig deeper 👋',
        apply: () => ({
          logText: 'You handed in your uniform and bounced out of there 👋',
          tone: 'normal',
          quitJob: true,
        }),
      },
    ],
  },
  {
    id: 'boss_overtime_bonus',
    category: 'boss',
    title: 'Double Shift Offer',
    emoji: '💼',
    description: 'Your supervisor says somebody called in sick and needs someone for a double shift today.',
    choices: [
      {
        id: 'take_shift',
        label: 'Grind the double shift 💰',
        apply: () => {
          const bonus = randInt(250, 850);
          return {
            logText: `You hustled through the double shift and scored ${`R${bonus}`} cash bonus! 💪`,
            tone: 'good',
            moneyDelta: bonus,
            stats: { health: -5, happiness: 5 },
          };
        },
      },
      {
        id: 'refuse_shift',
        label: 'Say no & go rest 🛋️',
        apply: () => ({
          logText: 'You protected your peace and rested instead of burning out 🛋️',
          tone: 'normal',
          stats: { health: 4, happiness: 3 },
        }),
      },
    ],
  },
  {
    id: 'boss_rude_customer',
    category: 'boss',
    title: 'Loud Customer Drama',
    emoji: '🤬',
    description: 'A rude customer is screaming at you while your boss watches from the back.',
    choices: [
      {
        id: 'stay_pro',
        label: 'Smile & stay professional 😊',
        apply: () => ({
          logText: 'Your boss saw your calm patience and gave you a R300 performance bonus! 🌟',
          tone: 'good',
          moneyDelta: 300,
          stats: { happiness: 6, smarts: 3 },
        }),
      },
      {
        id: 'clap_back',
        label: 'Clap back & throw hands 🥊',
        apply: () => ({
          logText: 'Things boiled over into a physical brawl outside the shop!',
          tone: 'bad',
          fired: Math.random() < 0.5,
          streetCredDelta: 5,
          startFight: {
            reason: 'Loud customer pushed you outside work!',
            opponentName: 'Angry Customer',
            opponentRole: 'Shop Troublemaker',
            hp: 85,
            minDmg: 10,
            maxDmg: 18,
            cashDrop: randInt(100, 400),
          },
        }),
      },
    ],
  },
];

export const DRUG_INTERACTIONS: DynamicScenarioDef[] = [
  {
    id: 'drug_undercover_cop',
    category: 'drug',
    title: 'Undercover Sting!',
    emoji: '🚓',
    description: 'A guy in a hoodie asks to buy R500 worth of pills — then you spot handcuffs tucked in his belt!',
    choices: [
      {
        id: 'walk_away_clean',
        label: 'Play dumb & walk away 🚶',
        apply: () => ({
          logText: 'Smart move! You pretended you were waiting for a taxi and dodged the sting cleanly 🚓',
          tone: 'good',
          stats: { smarts: 5 },
          streetCredDelta: 4,
        }),
      },
      {
        id: 'run_fast',
        label: 'Sprint into the alley 🏃',
        apply: () => ({
          logText: 'You vaulted a precast wall and escaped, scraping your knee badly!',
          tone: 'bad',
          stats: { health: -10 },
          jailRisk: 25,
        }),
      },
    ],
  },
  {
    id: 'drug_laced_batch',
    category: 'drug',
    title: 'Dodgy Laced Stock',
    emoji: '🤢',
    description: 'Someone warns you that tonight’s pills at the groove are laced with rat poison and heavy chemicals.',
    choices: [
      {
        id: 'flush_it',
        label: 'Flush them immediately 🚽',
        apply: () => ({
          logText: 'You tossed the laced batch and saved lives tonight 🙏',
          tone: 'good',
          stats: { smarts: 6, happiness: 5 },
        }),
      },
      {
        id: 'take_one',
        label: 'Pop one anyway 💊',
        apply: () => ({
          logText: 'Your chest started racing and you collapsed in the bathroom! Doctors barely pumped your stomach! 🏥',
          tone: 'bad',
          stats: { health: -35, happiness: -20, smarts: -8 },
          drugAddictionDelta: 20,
          deathRisk: 22,
          deathCause: 'Laced drug overdose at a house party',
        }),
      },
    ],
  },
  {
    id: 'drug_rival_turf',
    category: 'drug',
    title: 'Rival Hustler Warns You',
    emoji: '😠',
    description: 'A local dealer steps up with his boys: "This corner is mine. Pack up or we sort you out!"',
    choices: [
      {
        id: 'fight_turf',
        label: 'Defend your corner (Fight!) 👊',
        apply: () => ({
          logText: 'You refused to back down and stepped up to fight for the block!',
          tone: 'bad',
          streetCredDelta: 6,
          startFight: {
            reason: 'Rival dealer tried to chase you off the corner!',
            opponentName: 'Sbu the Plug',
            opponentRole: 'Rival Corner Dealer',
            hp: 100,
            minDmg: 12,
            maxDmg: 21,
            cashDrop: randInt(400, 1200),
          },
        }),
      },
      {
        id: 'pay_cut',
        label: 'Pay R300 street tax 💸',
        apply: ({ money }) =>
          money >= 300
            ? {
                logText: 'You paid R300 corner tax to avoid bloodshed today.',
                tone: 'normal',
                moneyDelta: -300,
                streetCredDelta: -4,
              }
            : {
                logText: 'You packed your bag and moved two streets over without drama.',
                tone: 'normal',
              },
      },
    ],
  },
  {
    id: 'drug_plug_front',
    category: 'drug',
    title: 'Big Plug Consignment',
    emoji: '📦',
    description: 'A big wholesaler offers to front you R1,200 worth of product to flip over the weekend.',
    choices: [
      {
        id: 'flip_front',
        label: 'Take the consignment & flip 💰',
        apply: () => {
          const busted = Math.random() < 0.28;
          if (busted) {
            return {
              logText: 'SAPS raided the taxi rank before you sold half! You got pinched and owe the plug! 🚓',
              tone: 'bad',
              stats: { happiness: -20 },
              jailRisk: 55,
              streetCredDelta: -6,
            };
          }
          const profit = randInt(900, 2400);
          return {
            logText: `Everything sold out before midnight! You cleared ${`R${profit}`} pure profit! 🤑`,
            tone: 'milestone',
            moneyDelta: profit,
            streetCredDelta: 8,
          };
        },
      },
      {
        id: 'decline_front',
        label: 'No debt — walk away 🚶',
        apply: () => ({
          logText: 'Never owe a dangerous plug. You kept your freedom cleanly 👍',
          tone: 'good',
          stats: { smarts: 4 },
        }),
      },
    ],
  },
  {
    id: 'drug_mama_finds_stash',
    category: 'drug',
    title: 'Mama Found Your Bag!',
    emoji: '😱',
    description: 'Your mama opened your school bag looking for a pen and pulled out a zip-lock baggie!',
    choices: [
      {
        id: 'confess_stop',
        label: 'Cry & promise to stop 🙏',
        apply: () => ({
          logText: 'Your mama confiscated everything, gave you a stern lecture, and made you promise to focus 📚',
          tone: 'normal',
          stats: { happiness: -8, smarts: 4 },
          drugAddictionDelta: -10,
          relationshipDelta: -10,
        }),
      },
      {
        id: 'lie_friend',
        label: 'Blame a friend 😅',
        apply: () => ({
          logText: 'She barely believed you and grounded you for the whole weekend! 🏠',
          tone: 'bad',
          stats: { happiness: -12 },
          relationshipDelta: -14,
        }),
      },
    ],
  },
  {
    id: 'drug_rehab_intervention',
    category: 'drug',
    title: 'Family Intervention',
    emoji: '🏥',
    description: 'Your family and friends sit you down crying: "You are losing yourself. Go to rehab with us today."',
    choices: [
      {
        id: 'enter_rehab',
        label: 'Go to rehab & heal (-R600) 🏥',
        apply: ({ money }) => {
          const cost = Math.min(money, 600);
          return {
            logText: 'You checked into a Pretoria clinic, detoxed hard, and rebuilt your life! 🌟',
            tone: 'milestone',
            moneyDelta: -cost,
            stats: { health: 22, happiness: 15, smarts: 8 },
            drugAddictionDelta: -45,
            relationshipDelta: 20,
          };
        },
      },
      {
        id: 'storm_out',
        label: 'Storm out & keep using 💊',
        apply: () => ({
          logText: 'You slammed the door and went back to your habits... Health & Smarts took a knock 💔',
          tone: 'bad',
          stats: { health: -12, smarts: -10, happiness: -8 },
          drugAddictionDelta: 15,
          relationshipDelta: -20,
        }),
      },
    ],
  },
  {
    id: 'drug_roadblock',
    category: 'drug',
    title: 'SAPS Metro Roadblock',
    emoji: '🚨',
    description: 'Blue lights ahead! Metro police are checking pockets and bags at the taxi rank.',
    choices: [
      {
        id: 'bribe_cool',
        label: 'Offer R400 cooldrink money 💵',
        apply: ({ money }) =>
          money >= 400
            ? {
                logText: 'The officer pocketed R400 quietly and waved you through 😅',
                tone: 'normal',
                moneyDelta: -400,
              }
            : {
                logText: 'You didn’t have R400 and they searched your jacket!',
                tone: 'bad',
                jailRisk: 65,
              },
      },
      {
        id: 'toss_bush',
        label: 'Quickly drop stash in bushes 🌿',
        apply: () => ({
          logText: 'Smooth hands! They searched you and found nothing at all 😎',
          tone: 'good',
          streetCredDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'drug_vip_sandton_party',
    category: 'drug',
    title: 'Sandton VIP Table',
    emoji: '🥂',
    description: 'Rich promoters at a Sandton club invite you to the VIP booth with trays of pills and lean.',
    choices: [
      {
        id: 'party_vip',
        label: 'Go wild in VIP 🟣',
        apply: () => ({
          logText: 'Wild night of blurry lights, loud bass, and a brutal morning hangover!',
          tone: 'bad',
          stats: { happiness: 30, health: -10, smarts: -10 },
          drugAddictionDelta: 20,
          deathRisk: 8,
          deathCause: 'Acute overdose in Sandton club VIP',
        }),
      },
      {
        id: 'network_sober',
        label: 'Stick to Red Bull & network 🧠',
        apply: () => ({
          logText: 'You networked sober with club promoters and earned R600 doing promo shots! 💼',
          tone: 'good',
          moneyDelta: 600,
          stats: { happiness: 10, smarts: 4 },
        }),
      },
    ],
  },
  {
    id: 'drug_customer_shortpay',
    category: 'drug',
    title: 'Customer Short-Paid You',
    emoji: '💸',
    description: 'A regular buyer grabbed your R400 bag, threw R100 in your hand, and laughed walking off!',
    choices: [
      {
        id: 'chase_fight',
        label: 'Chase him down (Fight!) 👊',
        apply: () => ({
          logText: 'You sprinted after him and demanded your full cash!',
          tone: 'bad',
          startFight: {
            reason: 'Buyer tried to run off without paying!',
            opponentName: 'Sneaky Buyer',
            opponentRole: 'Runaway Customer',
            hp: 80,
            minDmg: 8,
            maxDmg: 16,
            cashDrop: 450,
          },
        }),
      },
      {
        id: 'cut_off',
        label: 'Blacklist him & move on 🚶',
        apply: () => ({
          logText: 'You cut your R300 loss and blocked his number permanently.',
          tone: 'normal',
          moneyDelta: -100,
          streetCredDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'drug_school_work_test',
    category: 'drug',
    title: 'Surprise Drug Test!',
    emoji: '🧪',
    description: 'Security pulled you aside for a random urine test today!',
    choices: [
      {
        id: 'take_test',
        label: 'Take the test nervously 🧪',
        apply: () => {
          const clean = Math.random() < 0.35;
          return clean
            ? {
                logText: 'Miracle! You drank enough water and passed the test clean! 😅',
                tone: 'good',
                stats: { happiness: 8 },
              }
            : {
                logText: 'Test came back POSITIVE! Big trouble and major reputation hit 😳',
                tone: 'bad',
                stats: { happiness: -18, smarts: -6 },
                fired: true,
              };
        },
      },
      {
        id: 'fake_sick',
        label: 'Fake severe stomach flu & leave 🤒',
        apply: () => ({
          logText: 'You doubled over holding your stomach and got sent home before testing! 😂',
          tone: 'normal',
          stats: { smarts: 3 },
        }),
      },
    ],
  },
  {
    id: 'drug_friend_curious',
    category: 'drug',
    title: 'Best Friend Wants to Try',
    emoji: '😔',
    description: 'Your close friend asks you to sell or give them strong pills for stress.',
    choices: [
      {
        id: 'protect_friend',
        label: 'Refuse & talk them out of it ❤️',
        apply: () => ({
          logText: 'You stood firm as a true friend, refused to poison them, and talked things through ❤️',
          tone: 'good',
          stats: { happiness: 10, smarts: 5 },
          relationshipDelta: 18,
        }),
      },
      {
        id: 'sell_to_friend',
        label: 'Sell for R500 cash 💊',
        apply: () => ({
          logText: 'You made R500, but felt heavy guilt when your friend got violently sick later 😬',
          tone: 'bad',
          moneyDelta: 500,
          stats: { happiness: -12 },
          relationshipDelta: -25,
        }),
      },
    ],
  },
  {
    id: 'drug_paranoia_trip',
    category: 'drug',
    title: 'Bad Trip Paranoia',
    emoji: '😵',
    description: 'Everything starts spinning and you swear sirens are outside your bedroom window!',
    choices: [
      {
        id: 'water_sleep',
        label: 'Drink water & breathe deeply 💧',
        apply: () => ({
          logText: 'You calmed your heart down with water and cold air, swearing off heavy nights for a bit 💧',
          tone: 'normal',
          stats: { health: -5, happiness: -6 },
        }),
      },
      {
        id: 'call_ambulance',
        label: 'Call ambulance (-R400) 🚑',
        apply: ({ money }) => ({
          logText: 'Paramedics checked your vitals and stabilized you safely 🏥',
          tone: 'normal',
          moneyDelta: -Math.min(money, 400),
          stats: { health: 6, happiness: -10 },
          drugAddictionDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'drug_edibles_kitchen',
    category: 'drug',
    title: 'Space Muffins on the Counter',
    emoji: '🧁',
    description: 'You baked weed muffins and left them cooling — Gogo is reaching for one thinking it’s choc-chip!',
    choices: [
      {
        id: 'dive_grab',
        label: 'Dive & knock plate away! 🏃',
        apply: () => ({
          logText: 'Phew!! You caught the plate mid-air! Gogo gave you side-eye but stayed safe 😅',
          tone: 'good',
          stats: { happiness: 4 },
        }),
      },
      {
        id: 'freeze_late',
        label: 'Freeze up too late 😳',
        apply: () => ({
          logText: 'Eish! Gogo ate half a muffin and ended up giggling at Uzalo for 4 hours before grounding you! 😂',
          tone: 'bad',
          stats: { happiness: -8 },
          relationshipDelta: -15,
        }),
      },
    ],
  },
  {
    id: 'drug_music_festival',
    category: 'drug',
    title: 'Amapiano Festival Plug',
    emoji: '🎶',
    description: 'At a massive Pretoria festival, crowds are begging for weed and drinks at double price.',
    choices: [
      {
        id: 'hustle_fest',
        label: 'Hustle carefully near stage 💰',
        apply: () => {
          const caught = Math.random() < 0.25;
          if (caught) {
            return {
              logText: 'Festival bouncers grabbed your bag and handed you to SAPS! 🚓',
              tone: 'bad',
              jailRisk: 65,
              stats: { happiness: -18 },
            };
          }
          const cash = randInt(800, 1900);
          return {
            logText: `Festival weekend boomed! You walked home with ${`R${cash}`} cash and festival memories 🎶`,
            tone: 'milestone',
            moneyDelta: cash,
            streetCredDelta: 6,
          };
        },
      },
      {
        id: 'just_dance',
        label: 'Just enjoy the music sober 💃',
        apply: () => ({
          logText: 'You danced all night with zero stress and kept your record spotless 🎶',
          tone: 'good',
          stats: { happiness: 14, health: 3 },
        }),
      },
    ],
  },
  {
    id: 'drug_snitch_rumor',
    category: 'drug',
    title: 'Someone Called You a Snitch',
    emoji: '🗣️',
    description: 'Word on the street says someone from your circle is whispering that you talk to detectives.',
    choices: [
      {
        id: 'confront_rumor',
        label: 'Confront the loudmouth (Fight!) 👊',
        apply: () => ({
          logText: 'You tracked down who started the rumour and confronted them face to face!',
          tone: 'bad',
          startFight: {
            reason: 'Someone accused you of snitching on the block!',
            opponentName: 'Loudmouth Rival',
            opponentRole: 'Street Gossip',
            hp: 90,
            minDmg: 10,
            maxDmg: 18,
            cashDrop: randInt(200, 550),
          },
        }),
      },
      {
        id: 'lay_low',
        label: 'Lay low & keep silence 🤫',
        apply: () => ({
          logText: 'You stayed quiet, stayed out of sight, and the heat faded away 🤫',
          tone: 'normal',
          stats: { smarts: 4 },
        }),
      },
    ],
  },
  {
    id: 'drug_detox_church',
    category: 'drug',
    title: 'Fresh Start & Hustle',
    emoji: '🌱',
    description: 'A community mentor offers to hook you up with a legit mentorship if you dump your stash today.',
    choices: [
      {
        id: 'dump_stash',
        label: 'Dump stash & take mentorship 🌱',
        apply: () => ({
          logText: 'You chose a clean path, gained real skills, and dropped your cravings dramatically! 🌱',
          tone: 'milestone',
          stats: { smarts: 12, health: 12, happiness: 12 },
          drugAddictionDelta: -30,
        }),
      },
      {
        id: 'keep_hustling',
        label: 'Keep your street hustle 💰',
        apply: () => ({
          logText: 'You thanked the mentor politely and stayed chasing fast street cash.',
          tone: 'normal',
          streetCredDelta: 4,
          moneyDelta: 250,
        }),
      },
    ],
  },
  {
    id: 'drug_tik_trap_raid',
    category: 'drug',
    title: 'Hawks & Crime Intelligence Sweep',
    emoji: '🚓',
    description: 'Neighbours tipped off SAPS Crime Intelligence about late-night tik & mandrax deals down your street.',
    choices: [
      {
        id: 'lay_low_clean',
        label: 'Shut down deals for a month 🤫',
        apply: () => ({
          logText: 'You burned your burner SIM and stayed indoors cleanly while SAPS patrolled.',
          tone: 'good',
          stats: { smarts: 4 },
        }),
      },
      {
        id: 'move_weight',
        label: 'Sneak final drop past patrol 💸',
        apply: () => {
          const caught = Math.random() < 0.42;
          if (caught) {
            return {
              logText: 'Marked detective van boxed you in near the bridge! 🚓',
              tone: 'bad',
              jailRisk: 70,
              stats: { happiness: -16 },
            };
          }
          return {
            logText: 'Slipped through load-shedding darkness and made R1,400 clean!',
            tone: 'good',
            moneyDelta: 1400,
            streetCredDelta: 7,
          };
        },
      },
    ],
  },
  {
    id: 'drug_community_clinic',
    category: 'drug',
    title: 'Community Harm-Reduction Clinic',
    emoji: '🩺',
    description: 'Social workers from an NGO outreach van offer confidential counselling and detox support.',
    choices: [
      {
        id: 'accept_counselling',
        label: 'Accept confidential detox support 🩺',
        apply: () => ({
          logText: 'You spoke honestly with a peer counsellor and joined a recovery group (+10 Health, -28% Addiction).',
          tone: 'milestone',
          stats: { health: 10, happiness: 8, smarts: 4 },
          drugAddictionDelta: -28,
        }),
      },
      {
        id: 'walk_past',
        label: 'Keep walking quietly 🚶',
        apply: () => ({
          logText: 'You nodded respectfully and kept moving down the avenue.',
          tone: 'normal',
        }),
      },
    ],
  },
];

export const DATING_DRAMA_EVENTS: DynamicScenarioDef[] = [
  {
    id: 'drama_phone_check',
    category: 'dating',
    title: 'Phone Check Drama!',
    emoji: '📱',
    description: 'Your crush/partner grabs your phone while WhatsApp chimes: "Unlock it right now. Who is texting you?"',
    choices: [
      {
        id: 'unlock_calm',
        label: 'Hand it over calmly 😌',
        apply: () => ({
          logText: 'Nothing to hide! They blushed seeing you only had memes and boosted trust ❤️',
          tone: 'good',
          stats: { happiness: 10 },
          relationshipDelta: 15,
        }),
      },
      {
        id: 'snatch_back',
        label: 'Snatch it back! 🔐',
        apply: () => ({
          logText: 'Massive shouting match! They accused you of hiding sneaky links and stormed out 💔',
          tone: 'bad',
          stats: { happiness: -18 },
          relationshipDelta: -28,
          breakUp: Math.random() < 0.35,
        }),
      },
    ],
  },
  {
    id: 'drama_ex_dms',
    category: 'dating',
    title: 'Ex Slid Into DMs',
    emoji: '👀',
    description: 'Your ex sends a late-night DM: "Hey stranger, I still think about what we had... pull through?"',
    choices: [
      {
        id: 'block_ex',
        label: 'Screenshot & block immediately 🚫',
        apply: () => ({
          logText: 'You blocked the ex cold and protected your peace! Self-respect +100 ✨',
          tone: 'good',
          stats: { happiness: 12, smarts: 4 },
          relationshipDelta: 10,
        }),
      },
      {
        id: 'link_ex',
        label: 'Meet your ex secretly 🔥',
        apply: () => {
          const exposed = Math.random() < 0.55;
          return exposed
            ? {
                logText: 'Someone spotted you both at Menlyn! Total heartbreak & drama everywhere 💔',
                tone: 'bad',
                stats: { happiness: -25, looks: -3 },
                relationshipDelta: -45,
                breakUp: true,
              }
            : {
                logText: 'Old sparks flew for a night, leaving your head even more confused 😳',
                tone: 'normal',
                stats: { happiness: 8 },
                relationshipDelta: -10,
              };
        },
      },
    ],
  },
  {
    id: 'drama_wig_allowance',
    category: 'dating',
    title: 'R1,500 Drip Demand',
    emoji: '💅',
    description: 'Your bae hits you up: "My birthday is Saturday, send R1,500 for hair/sneakers or don’t bother coming!"',
    choices: [
      {
        id: 'send_r1500',
        label: 'Send R1,500 to keep peace 💸',
        apply: ({ money }) =>
          money >= 1500
            ? {
                logText: 'You transferred R1,500! They posted "Best bae ever ❤️" on WhatsApp status.',
                tone: 'good',
                moneyDelta: -1500,
                stats: { happiness: 8 },
                relationshipDelta: 18,
              }
            : {
                logText: 'Your card declined! They left you on blue ticks for three days 💀',
                tone: 'bad',
                stats: { happiness: -14 },
                relationshipDelta: -20,
              },
      },
      {
        id: 'buy_kota',
        label: 'Offer R150 gift instead 🥪',
        apply: () => ({
          logText: 'You set clear budget boundaries! Real love doesn’t bankrupt you 💪',
          tone: 'normal',
          moneyDelta: -150,
          stats: { smarts: 5, happiness: 3 },
          relationshipDelta: -8,
        }),
      },
      {
        id: 'dump_golddigger',
        label: 'Break up on the spot 💔',
        apply: () => ({
          logText: 'You told them "Try Capitec, not me" and ended the drama right there! 🔥',
          tone: 'milestone',
          stats: { happiness: 14, smarts: 6 },
          breakUp: true,
        }),
      },
    ],
  },
  {
    id: 'drama_best_friend_flirt',
    category: 'dating',
    title: 'Friend Flirting With Bae!',
    emoji: '😡',
    description: 'You walk back from the braai stand and catch your friend sitting way too close to your partner, laughing.',
    choices: [
      {
        id: 'confront_fight',
        label: 'Step up & throw hands! 👊',
        apply: () => ({
          logText: 'You stepped straight into your friend’s face over crossing boundaries!',
          tone: 'bad',
          startFight: {
            reason: 'Caught them flirting with your partner!',
            opponentName: 'Sneaky Friend',
            opponentRole: 'Fake Friend',
            hp: 90,
            minDmg: 10,
            maxDmg: 18,
            cashDrop: randInt(100, 350),
          },
        }),
      },
      {
        id: 'talk_private',
        label: 'Pull bae aside calmly 🗣️',
        apply: () => ({
          logText: 'You handled it maturely in private and found out nothing happened — bond grew stronger! ❤️',
          tone: 'good',
          stats: { smarts: 5, happiness: 6 },
          relationshipDelta: 10,
        }),
      },
    ],
  },
  {
    id: 'drama_side_piece_exposed',
    category: 'dating',
    title: 'Caught in a Love Triangle!',
    emoji: '😱',
    description: 'Two people who both think they are your ONLY partner just bumped into each other at Mall of Africa!',
    choices: [
      {
        id: 'apologize_one',
        label: 'Confess & pick one truthfully 🙏',
        apply: () => ({
          logText: 'Chaos settled slightly after an awkward confession, though trust took a huge hit 😬',
          tone: 'bad',
          stats: { happiness: -12 },
          relationshipDelta: -25,
        }),
      },
      {
        id: 'run_mall',
        label: 'Sprint to the parking lot 🏃',
        apply: () => ({
          logText: 'You bolted out the food court while everyone filmed you for TikTok! 💀',
          tone: 'bad',
          stats: { happiness: -20, looks: -5 },
          breakUp: true,
        }),
      },
    ],
  },
  {
    id: 'drama_ghosted',
    category: 'dating',
    title: 'Blue-Ticked for 4 Days',
    emoji: '💔',
    description: 'Your crush/partner hasn’t replied since Friday, yet they’re posting groove videos on TikTok!',
    choices: [
      {
        id: 'match_energy',
        label: 'Match energy & glow up ✨',
        apply: () => ({
          logText: 'You hit the gym, posted a fire pic, and had them double-texting you within hours 😎',
          tone: 'good',
          stats: { looks: 6, happiness: 10 },
          relationshipDelta: 6,
        }),
      },
      {
        id: 'blow_up_phone',
        label: 'Send 15 angry voice notes 😡',
        apply: () => ({
          logText: 'They muted your chat and told friends you’re too dramatic 💔',
          tone: 'bad',
          stats: { happiness: -14 },
          relationshipDelta: -20,
        }),
      },
    ],
  },
  {
    id: 'drama_lobola_talk',
    category: 'dating',
    title: 'Meet the Uncles Talk',
    emoji: '💍',
    description: 'Your partner’s family is asking: "So when are your uncles bringing the letter for lobola/commitment?"',
    choices: [
      {
        id: 'step_up_serious',
        label: 'Commit seriously & save 💰',
        apply: () => ({
          logText: 'Both families smiled big! Your bond leveled up to serious respect ❤️',
          tone: 'milestone',
          stats: { happiness: 18, smarts: 4 },
          relationshipDelta: 25,
        }),
      },
      {
        id: 'panic_stall',
        label: 'Say "Let’s focus on hustle first" 😅',
        apply: () => ({
          logText: 'Slightly awkward silence at dinner, but smart financial timing!',
          tone: 'normal',
          stats: { smarts: 4, happiness: -4 },
          relationshipDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'drama_loyalty_test',
    category: 'dating',
    title: 'TikTok Loyalty Test!',
    emoji: '🎥',
    description: 'Your partner got a baddie friend to DM you as a fake TikTok loyalty test!',
    choices: [
      {
        id: 'loyal_reply',
        label: 'Reply "I’m taken, sorry" 💯',
        apply: () => ({
          logText: 'Passed 100%! Your partner jumped up cheering and spoiled you tonight ❤️🎉',
          tone: 'milestone',
          stats: { happiness: 20 },
          relationshipDelta: 22,
        }),
      },
      {
        id: 'flirt_trap',
        label: 'Flirt back in the DMs 😬',
        apply: () => ({
          logText: 'IT WAS A TRAP! Screenshot dropped in the group chat and you got dumped live 💀',
          tone: 'bad',
          stats: { happiness: -25 },
          breakUp: true,
        }),
      },
    ],
  },
  {
    id: 'drama_jealous_groove',
    category: 'dating',
    title: 'Club Jealousy Fight',
    emoji: '🪩',
    description: 'A random guy/girl keeps buying drinks and trying to dance on your partner right in front of you.',
    choices: [
      {
        id: 'fight_club',
        label: 'Step in & throw hands! 👊',
        apply: () => ({
          logText: 'You stepped right between them and started swinging!',
          tone: 'bad',
          streetCredDelta: 5,
          startFight: {
            reason: 'Someone tried to steal your partner at the club!',
            opponentName: 'Flashy Clubber',
            opponentRole: 'VIP Rival',
            hp: 95,
            minDmg: 11,
            maxDmg: 20,
            cashDrop: randInt(300, 900),
          },
        }),
      },
      {
        id: 'pull_bae_dance',
        label: 'Grab bae’s hand & laugh it off 💃',
        apply: () => ({
          logText: 'Zero insecurity! Your partner loved your cool confidence and left the creep looking silly 😎',
          tone: 'good',
          stats: { happiness: 14, looks: 4 },
          relationshipDelta: 16,
        }),
      },
    ],
  },
  {
    id: 'drama_date_vs_squad',
    category: 'dating',
    title: 'Date Night vs Boys/Girls Night',
    emoji: '📅',
    description: 'Same Friday night: your partner booked dinner, while your squad is throwing a legendary groove!',
    choices: [
      {
        id: 'choose_date',
        label: 'Go on romantic date (-R400) 🍽️',
        apply: ({ money }) => ({
          logText: 'Candlelight dinner, deep laughs, and unforgettable chemistry ❤️',
          tone: 'good',
          moneyDelta: -Math.min(money, 400),
          stats: { happiness: 16 },
          relationshipDelta: 18,
        }),
      },
      {
        id: 'choose_squad',
        label: 'Ditch date for the groove 🎶',
        apply: () => ({
          logText: 'The groove was wild, though your partner stayed furious all Sunday! 😬',
          tone: 'normal',
          stats: { happiness: 6 },
          relationshipDelta: -18,
        }),
      },
    ],
  },
];

export function resolveFightTurn(
  session: FightSession,
  move: FightMoveId,
  weapon: WeaponDef,
  hasGang: boolean
): FightSession {
  if (session.finished) return session;
  const next: FightSession = structuredClone(session);
  const opp = next.opponent;
  const roundLogs: string[] = [];

  let skipEnemyAttack = false;
  let playerBlocked = false;
  let playerDied = false;
  let escaped = false;
  let killedEnemy = false;

  // Player move
  if (move === 'punch') {
    if (Math.random() < 0.8) {
      const dmg = randInt(10, 20);
      opp.health = Math.max(0, opp.health - dmg);
      roundLogs.push(`👊 You punched ${opp.name}! -${dmg} Enemy Health`);
    } else {
      roundLogs.push(`👊 You swung a punch at ${opp.name} — MISSED!`);
    }
  } else if (move === 'kick') {
    if (Math.random() < 0.6) {
      const dmg = randInt(15, 25);
      opp.health = Math.max(0, opp.health - dmg);
      roundLogs.push(`🦵 You landed a heavy kick on ${opp.name}! -${dmg} Enemy Health`);
    } else {
      roundLogs.push(`🦵 You threw a high kick — MISSED!`);
    }
  } else if (move === 'tackle') {
    if (Math.random() < 0.5) {
      const dmg = randInt(20, 30);
      opp.health = Math.max(0, opp.health - dmg);
      roundLogs.push(`🤼 You tackled ${opp.name} hard into the ground! -${dmg} Enemy Health`);
    } else {
      const recoil = randInt(8, 14);
      next.playerHealth = Math.max(0, next.playerHealth - recoil);
      roundLogs.push(`🤼 You tackled and MISSED — slammed the pavement! -${recoil} Health`);
    }
  } else if (move === 'block') {
    playerBlocked = true;
    next.playerHealth = Math.min(next.playerMaxHealth, next.playerHealth + 5);
    roundLogs.push(`🛡️ You raised your guard (+5 Health, 0 damage taken this turn!)`);
  } else if (move === 'run') {
    if (Math.random() < 0.7) {
      escaped = true;
      skipEnemyAttack = true;
      roundLogs.push(`🏃 You broke free and ran away safely!`);
    } else {
      roundLogs.push(`🏃 You tried to run, but ${opp.name} blocked your exit!`);
    }
  } else if (move === 'weapon') {
    next.weaponUsed = true;
    if (weapon.id === 'gun') next.gunFired = true;
    const hitChance = weapon.id === 'gun' ? 0.9 : 0.82;
    if (Math.random() < hitChance) {
      const dmg = randInt(12, 20) + weapon.bonusDamage;
      opp.health = Math.max(0, opp.health - dmg);
      roundLogs.push(`${weapon.emoji} You used your ${weapon.name}! -${dmg} Enemy Health`);
      if (opp.isFatalCapable && weapon.killChance > 0 && Math.random() * 100 < weapon.killChance) {
        opp.health = 0;
        killedEnemy = true;
        roundLogs.push(`💀 CRITICAL STRIKE! Your ${weapon.name} fatally dropped ${opp.name}!`);
      }
    } else {
      roundLogs.push(`${weapon.emoji} You swung/aimed your ${weapon.name} — MISSED!`);
    }
  }

  // Gang protection proc once per fight if enemy still alive and not escaped
  if (!escaped && opp.health > 0 && hasGang && !next.gangBackupUsed && Math.random() < 0.35) {
    next.gangBackupUsed = true;
    const crewDmg = randInt(12, 22);
    opp.health = Math.max(0, opp.health - crewDmg);
    roundLogs.push(`😈 Your gang boys jumped in to back you up! -${crewDmg} Enemy Health`);
  }

  if (escaped) {
    next.finished = true;
    next.outcome = 'escaped';
    next.logs = [...next.logs, ...roundLogs];
    return next;
  }

  if (opp.health <= 0) {
    next.finished = true;
    next.outcome = killedEnemy || (next.weaponUsed && weapon.killChance >= 20 && Math.random() * 100 < weapon.killChance)
      ? 'killed'
      : 'win';
    next.logs = [...next.logs, ...roundLogs];
    return next;
  }

  // Enemy attacks if player still standing
  if (!skipEnemyAttack && next.playerHealth > 0) {
    if (playerBlocked) {
      roundLogs.push(`🛡️ ${opp.name} swung at you — BLOCKED! (0 damage)`);
    } else {
      const eDmg = randInt(opp.minDmg, opp.maxDmg);
      next.playerHealth = Math.max(0, next.playerHealth - eDmg);
      const attackVerb = pick(['punched', 'kicked', 'hooked', 'clipped']);
      roundLogs.push(`💥 He ${attackVerb} you! -${eDmg} Health`);
    }
  }

  if (next.playerHealth <= 0) {
    playerDied = true;
    next.finished = true;
    next.outcome = 'lose';
    if (playerDied) {
      roundLogs.push(`🤕 You got knocked down and rushed away!`);
    }
  }

  next.round += 1;
  next.logs = [...next.logs, ...roundLogs];
  return next;
}
