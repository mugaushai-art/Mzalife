import { formatAgeLabel } from './simEvents';

export type StartingTraitId =
  | 'addictive_personality'
  | 'calm'
  | 'lucky'
  | 'hot_tempered'
  | 'strong_will';

export interface StartingTraitOption {
  id: StartingTraitId;
  label: string;
  emoji: string;
  desc: string;
}

export const STARTING_TRAIT_OPTIONS: StartingTraitOption[] = [
  {
    id: 'addictive_personality',
    label: 'Addictive Personality',
    emoji: '🧬',
    desc: 'Addiction Proneness High (82), Willpower Low (35)',
  },
  {
    id: 'calm',
    label: 'Calm',
    emoji: '😌',
    desc: 'Anger Low (18) — hard to rattle',
  },
  {
    id: 'lucky',
    label: 'Lucky',
    emoji: '🍀',
    desc: 'Luck High (88) — good fortune & dodging trouble',
  },
  {
    id: 'hot_tempered',
    label: 'Hot-Tempered',
    emoji: '🔥',
    desc: 'Anger High (84) — close to crashing out',
  },
  {
    id: 'strong_will',
    label: 'Strong Will',
    emoji: '💪',
    desc: 'Willpower High (86) — easier to quit addictions',
  },
];

export type AddictionSubstanceKey =
  | 'weed'
  | 'alcohol'
  | 'cigarette'
  | 'hard_drug'
  | 'gambling';

export interface AddictionStoryChoice {
  id: string;
  label: string;
  sublabel: string;
  outcomeText: string;
  moneyDelta?: number;
  healthDelta?: number;
  happinessDelta?: number;
  angerDelta?: number;
  willpowerDelta?: number;
  weedDelta?: number;
  alcoholDelta?: number;
  smokingDelta?: number;
  hardDrugDelta?: number;
  gamblingDelta?: number;
  rehabTrigger?: boolean;
  firedChance?: number;
  arrestChance?: number;
  relBonus?: number;
  tone?: 'good' | 'bad' | 'normal' | 'milestone';
}

export interface AddictionStoryEvent {
  id: string;
  category: 'weed' | 'alcohol' | 'gambling' | 'anger_addiction' | 'relapse' | 'luck';
  icon: string;
  title: string;
  thresholdLabel?: string;
  story: string;
  choices: AddictionStoryChoice[];
}

export interface TraitsHostSim {
  alive: boolean;
  age: number;
  months?: number;
  money: number;
  birthplace?: string;
  city?: string;
  job?: { title: string; monthlySalary: number } | null;
  stats: {
    health: number;
    happiness: number;
    smarts: number;
    looks: number;
  };
  deathCause?: string | null;
  // Birth Traits (0-100)
  addictionProneness?: number;
  anger?: number;
  luck?: number;
  willpower?: number;
  charisma?: number;
  startingTraitIds?: StartingTraitId[];
  // 5 Separate Addiction Bars (0-100)
  weedAddiction?: number;
  alcoholAddiction?: number;
  smokingAddiction?: number;
  hardDrugAddiction?: number; // Tik / Coke
  gamblingAddiction?: number;
  // Legacy summary field synced with weed + hard drug
  drugAddiction?: number;
  // Tracking
  usedSubstanceThisTurn?: boolean;
  completedRehabCount?: number;
  rehabMonthsRemaining?: number;
  pendingAddictionEvent?: AddictionStoryEvent | null;
  triggeredAddictionThresholds?: string[];
  logs: {
    id: string;
    age: number;
    months?: number;
    text: string;
    tone: 'normal' | 'good' | 'bad' | 'milestone';
  }[];
  contacts?: {
    id: string;
    name: string;
    relation: string;
    group?: string;
    status: number;
    alive?: boolean;
  }[];
}

export interface BirthTraits {
  addictionProneness: number;
  anger: number;
  luck: number;
  willpower: number;
  charisma: number;
  startingTraitIds: StartingTraitId[];
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function randRange(min: number, max: number, rng: () => number = Math.random): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function getTraitLevelLabel(val: number): 'HIGH' | 'MEDIUM' | 'LOW' {
  if (val >= 65) return 'HIGH';
  if (val <= 35) return 'LOW';
  return 'MEDIUM';
}

export function getAddictionTier(val: number): {
  label: string;
  colorClass: string;
  barClass: string;
  textClass: string;
} {
  if (val >= 80) {
    return {
      label: 'SEVERE — NEED HELP',
      colorClass: 'bg-red-500/20 border-red-500/50 text-red-300',
      barClass: 'bg-red-500',
      textClass: 'text-red-400',
    };
  }
  if (val >= 50) {
    return {
      label: 'Addicted',
      colorClass: 'bg-orange-500/20 border-orange-500/50 text-orange-300',
      barClass: 'bg-orange-500',
      textClass: 'text-orange-400',
    };
  }
  if (val >= 20) {
    return {
      label: 'Habit',
      colorClass: 'bg-amber-500/20 border-amber-500/50 text-amber-300',
      barClass: 'bg-amber-400',
      textClass: 'text-amber-300',
    };
  }
  return {
    label: 'Clean',
    colorClass: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300',
    barClass: 'bg-emerald-500',
    textClass: 'text-emerald-400',
  };
}

export function getAngerTier(val: number): {
  label: string;
  barClass: string;
  textClass: string;
  crashOut: boolean;
} {
  if (val > 80) {
    return {
      label: 'CRITICAL',
      barClass: 'bg-red-500',
      textClass: 'text-red-400',
      crashOut: true,
    };
  }
  if (val >= 60) {
    return { label: 'High', barClass: 'bg-red-500', textClass: 'text-red-400', crashOut: false };
  }
  if (val >= 30) {
    return { label: 'Medium', barClass: 'bg-amber-400', textClass: 'text-amber-300', crashOut: false };
  }
  return { label: 'Calm', barClass: 'bg-emerald-500', textClass: 'text-emerald-400', crashOut: false };
}

export function rollBirthTraits(
  customIds: StartingTraitId[] = [],
  rng: () => number = Math.random
): BirthTraits {
  let addictionProneness = randRange(12, 92, rng);
  let anger = randRange(12, 90, rng);
  let luck = randRange(12, 92, rng);
  let willpower = randRange(18, 88, rng);
  const charisma = randRange(18, 92, rng);

  for (const tid of customIds) {
    if (tid === 'addictive_personality') {
      addictionProneness = 82;
      willpower = Math.min(willpower, 35);
    } else if (tid === 'calm') {
      anger = 18;
    } else if (tid === 'lucky') {
      luck = 88;
    } else if (tid === 'hot_tempered') {
      anger = 84;
    } else if (tid === 'strong_will') {
      willpower = 86;
    }
  }

  return {
    addictionProneness: clamp(addictionProneness),
    anger: clamp(anger),
    luck: clamp(luck),
    willpower: clamp(willpower),
    charisma: clamp(charisma),
    startingTraitIds: [...new Set(customIds)],
  };
}

export function formatBirthTraitsLog(traits: BirthTraits, birthplace: string): string[] {
  const apDesc =
    traits.addictionProneness >= 65
      ? `${traits.addictionProneness} (High - Be careful with drugs/alcohol)`
      : traits.addictionProneness <= 35
      ? `${traits.addictionProneness} (Low - Easy to walk away)`
      : `${traits.addictionProneness} (Medium)`;

  const luckDesc =
    traits.luck >= 80
      ? `${traits.luck} (Lucky 🍀)`
      : traits.luck <= 25
      ? `${traits.luck} (Unlucky)`
      : `${traits.luck}`;

  const lines: string[] = [
    `You were born with: Addiction Proneness: ${apDesc}, Anger: ${traits.anger}, Luck: ${luckDesc}, Willpower: ${traits.willpower}, Charisma: ${traits.charisma}`,
  ];

  if (traits.addictionProneness >= 70) {
    lines.push(
      `You were born in ${birthplace}. You have an addictive personality. This will affect your life.`
    );
  }
  return lines;
}

/**
 * Guarantees legacy saves get consistent birth traits without resetting progress.
 */
export function ensureBirthTraits<T extends TraitsHostSim>(sim: T): BirthTraits {
  const seed = Math.abs(
    `${sim.city ?? ''}${sim.birthplace ?? ''}${sim.age}`.split('').reduce((a, c) => a + c.charCodeAt(0) * 17, 13)
  );
  const pseudo = (offset: number) => 20 + ((seed + offset * 37) % 68);
  return {
    addictionProneness: clamp(sim.addictionProneness ?? pseudo(1)),
    anger: clamp(sim.anger ?? pseudo(2)),
    luck: clamp(sim.luck ?? pseudo(3)),
    willpower: clamp(sim.willpower ?? pseudo(4)),
    charisma: clamp(sim.charisma ?? pseudo(5)),
    startingTraitIds: sim.startingTraitIds ?? [],
  };
}

export function getAllAddictionBars(sim: TraitsHostSim) {
  const weed = clamp(sim.weedAddiction ?? sim.drugAddiction ?? 0);
  const alcohol = clamp(sim.alcoholAddiction ?? 0);
  const cigarette = clamp(sim.smokingAddiction ?? 0);
  const hardDrug = clamp(sim.hardDrugAddiction ?? 0);
  const gambling = clamp(sim.gamblingAddiction ?? 0);
  const total = Math.round((weed + alcohol + cigarette + hardDrug + gambling) / 5);
  return { weed, alcohol, cigarette, hardDrug, gambling, total };
}

export function computeTotalAddiction(sim: TraitsHostSim): number {
  return getAllAddictionBars(sim).total;
}

export function hasHighAddictionWarning(sim: TraitsHostSim): boolean {
  const bars = getAllAddictionBars(sim);
  return (
    bars.total > 50 ||
    bars.weed > 50 ||
    bars.alcohol > 50 ||
    bars.cigarette > 50 ||
    bars.hardDrug > 50 ||
    bars.gambling > 50
  );
}

/**
 * Trait-Scaled Addiction Formula:
 * - Proneness 80 (High): Weed +15%, Alcohol +10%, Gambling +10%
 * - Proneness 20 (Low):  Weed +3%,  Alcohol +2%,  Gambling +2%
 * - Tik / Coke rises 3x faster than weed
 * - Relapse after Rehab hits 2x harder
 */
export function computeAddictionGain(
  proneness: number,
  substance: AddictionSubstanceKey,
  opts?: { relapsedAfterRehab?: boolean }
): number {
  const p = clamp(proneness);
  // Linear interpolation anchored at (20 -> 0.333), (50 -> 1.0), (80 -> 1.667)
  const factor =
    p >= 50
      ? 1 + ((p - 50) / 30) * (2 / 3)
      : Math.max(0.25, 1 - ((50 - p) / 30) * (2 / 3));

  const baseMap: Record<AddictionSubstanceKey, number> = {
    weed: 9,        // 80 -> 15%, 20 -> 3%
    alcohol: 6,     // 80 -> 10%, 20 -> 2%
    gambling: 6,    // 80 -> 10%, 20 -> 2%
    cigarette: 4,   // 80 -> 7%,  20 -> 1%
    hard_drug: 27,  // 3x faster than weed: 80 -> 45%, 20 -> 9%
  };

  let gain = Math.max(1, Math.round(baseMap[substance] * factor));
  if (opts?.relapsedAfterRehab) {
    gain = gain * 2;
  }
  return Math.min(60, gain);
}

export function formatAddictionGainNote(
  label: string,
  gain: number,
  proneness: number,
  relapsedAfterRehab?: boolean
): string {
  const traitReason =
    proneness >= 65
      ? '(You have High Addictive Personality, so it hits you harder)'
      : proneness <= 35
      ? '(Low Addictive Personality — hits softer)'
      : '(Average sensitivity)';
  const relapseText = relapsedAfterRehab ? ' You relapsed. It hits harder this time.' : '';
  return `${label} Addiction +${gain}% ${traitReason}${relapseText}`;
}

export function computeCleanDecay(willpower: number): number {
  const w = clamp(willpower);
  if (w >= 80) return 10;
  if (w <= 20) return 2;
  return Math.max(2, Math.round(2 + ((w - 20) / 60) * 8));
}

export function isInRehab(sim: TraitsHostSim): boolean {
  return (sim.rehabMonthsRemaining ?? 0) > 0;
}

export function buildAddictionStoryEvents(): Record<string, AddictionStoryEvent> {
  return {
    weed_20: {
      id: 'weed_20',
      category: 'weed',
      icon: '🚬',
      title: 'Stressful Day At Work',
      thresholdLabel: 'Weed Addiction 20%',
      story: 'You had a rough day. Your nerves are frayed and you keep thinking about rolling a joint.',
      choices: [
        {
          id: 'smoke',
          label: 'Smoke',
          sublabel: 'Weed Addiction rises, Happiness +10',
          weedDelta: 10,
          happinessDelta: 10,
          angerDelta: -8,
          outcomeText: 'You sparked up to forget the day. It calmed you down, but the habit got stronger.',
          tone: 'bad',
        },
        {
          id: 'resist',
          label: 'Resist',
          sublabel: 'Willpower +5, Happiness -5',
          willpowerDelta: 5,
          happinessDelta: -5,
          weedDelta: -5,
          outcomeText: 'You locked the stash away and stared at the ceiling. Tough night, stronger mind.',
          tone: 'good',
        },
        {
          id: 'walk',
          label: 'Go For A Walk',
          sublabel: 'Health +5, Happiness +5, Willpower +3',
          healthDelta: 5,
          happinessDelta: 5,
          willpowerDelta: 3,
          angerDelta: -10,
          outcomeText: 'A brisk walk around the block cleared your head completely.',
          tone: 'good',
        },
      ],
    },
    weed_50: {
      id: 'weed_50',
      category: 'weed',
      icon: '🚬',
      title: 'Craving Before Work',
      thresholdLabel: 'Weed Addiction 50%',
      story: 'You wake up craving weed before work. Your hands feel restless.',
      choices: [
        {
          id: 'smoke_before_work',
          label: 'Smoke Before Work',
          sublabel: '30% chance you get fired! Weed +12%',
          weedDelta: 12,
          happinessDelta: 6,
          firedChance: 0.3,
          outcomeText: 'You showed up red-eyed and smelling loud.',
          tone: 'bad',
        },
        {
          id: 'skip_craving',
          label: 'Skip & Go Craving',
          sublabel: 'Willpower +6, Anger +10, Happiness -10',
          willpowerDelta: 6,
          angerDelta: 10,
          happinessDelta: -10,
          weedDelta: -6,
          outcomeText: 'You fought through the whole shift sweating and irritated, but kept your job.',
          tone: 'normal',
        },
        {
          id: 'call_friend',
          label: 'Call Friend For Help',
          sublabel: 'Relationship +8, Weed -8%, Willpower +4',
          relBonus: 8,
          weedDelta: -8,
          willpowerDelta: 4,
          happinessDelta: 4,
          outcomeText: 'Your friend talked you down until the craving passed.',
          tone: 'good',
        },
      ],
    },
    weed_80: {
      id: 'weed_80',
      category: 'weed',
      icon: '⚠️',
      title: 'Last R500: Weed Or Rent?',
      thresholdLabel: 'Weed Addiction 80%',
      story: 'You spent your last R500 on weed instead of rent. Your landlord is banging on the gate.',
      choices: [
        {
          id: 'keep_smoking',
          label: 'Hide & Smoke More',
          sublabel: 'Happiness -15, Anger +10, Weed +10%',
          happinessDelta: -15,
          angerDelta: 10,
          weedDelta: 10,
          outcomeText: 'You ignored the knock and drowned in smoke. Debt piles up.',
          tone: 'bad',
        },
        {
          id: 'borrow_rent',
          label: 'Borrow Rent & Sell Stash',
          sublabel: '+R500, Weed -12%, Willpower +5',
          moneyDelta: 500,
          weedDelta: -12,
          willpowerDelta: 5,
          outcomeText: 'Humbling, but you covered the gate lock and vowed to cut down.',
          tone: 'normal',
        },
        {
          id: 'go_rehab',
          label: 'Check Into Rehab (-R20,000)',
          sublabel: '3 months · All Addictions -60%, Willpower +20',
          rehabTrigger: true,
          outcomeText: 'You packed your bag and checked into rehab.',
          tone: 'milestone',
        },
      ],
    },
    weed_95: {
      id: 'weed_95',
      category: 'weed',
      icon: '🆘',
      title: 'Intervention At Home',
      thresholdLabel: 'Weed Addiction 95%',
      story: "You can't eat or sleep without smoking. Your family sits you down in tears, begging you to get help.",
      choices: [
        {
          id: 'go_rehab',
          label: 'Go To Rehab (R20,000)',
          sublabel: '3 months · Addictions -60%, Health +20, Willpower +20',
          rehabTrigger: true,
          outcomeText: 'You finally agreed to get clean for yourself and your family.',
          tone: 'milestone',
        },
        {
          id: 'ignore_family',
          label: 'Walk Out & Ignore Them',
          sublabel: 'Health -15, Happiness -20, Anger +15',
          healthDelta: -15,
          happinessDelta: -20,
          angerDelta: 15,
          outcomeText: 'You slammed the door on the people who love you.',
          tone: 'bad',
        },
      ],
    },
    alcohol_20: {
      id: 'alcohol_20',
      category: 'alcohol',
      icon: '🍺',
      title: 'Black Labels After Work',
      thresholdLabel: 'Alcohol Addiction 20%',
      story: "Every Friday after work you crack a few Black Labels. Lately it's become every night.",
      choices: [
        {
          id: 'drink_more',
          label: 'Order Another Quart',
          sublabel: 'Alcohol +10%, Money -R120, Health -4',
          alcoholDelta: 10,
          moneyDelta: -120,
          healthDelta: -4,
          happinessDelta: 6,
          outcomeText: 'One turned into four before you checked your phone.',
          tone: 'bad',
        },
        {
          id: 'go_home_water',
          label: 'Drink Water & Go Home',
          sublabel: 'Willpower +5, Alcohol -5%, Health +3',
          willpowerDelta: 5,
          alcoholDelta: -5,
          healthDelta: 3,
          outcomeText: 'You paid the bill early and woke up fresh the next morning.',
          tone: 'good',
        },
      ],
    },
    alcohol_50: {
      id: 'alcohol_50',
      category: 'alcohol',
      icon: '🍺',
      title: 'Hungover & Late For Work',
      thresholdLabel: 'Alcohol Addiction 50%',
      story: 'You wake up pounding with a hangover at 9:40 AM. Your boss has called twice.',
      choices: [
        {
          id: 'hair_of_dog',
          label: 'Take A Sip To Steady Hands',
          sublabel: 'Alcohol +12%, 30% chance fired',
          alcoholDelta: 12,
          firedChance: 0.3,
          outcomeText: 'You showed up smelling like a tavern.',
          tone: 'bad',
        },
        {
          id: 'call_sick',
          label: 'Call In Sick & Rest',
          sublabel: 'Alcohol -4%, Health +5, Willpower +3',
          alcoholDelta: -4,
          healthDelta: 5,
          willpowerDelta: 3,
          outcomeText: 'You stayed in bed with water and rehydration salts.',
          tone: 'normal',
        },
      ],
    },
    alcohol_80: {
      id: 'alcohol_80',
      category: 'alcohol',
      icon: '🚨',
      title: 'Drunk Tavern Fight',
      thresholdLabel: 'Alcohol Addiction 80%',
      story: 'You got blackout drunk at the tavern and threw a bottle across the table. Someone called SAPS!',
      choices: [
        {
          id: 'fight_back',
          label: 'Keep Fighting',
          sublabel: 'Health -20, Anger +15, 45% arrest',
          healthDelta: -20,
          angerDelta: 15,
          arrestChance: 0.45,
          outcomeText: 'You brawled outside until sirens split the night.',
          tone: 'bad',
        },
        {
          id: 'apologise_run',
          label: 'Pay Damages & Go Home',
          sublabel: 'Money -R800, Alcohol -5%, Willpower +4',
          moneyDelta: -800,
          alcoholDelta: -5,
          willpowerDelta: 4,
          outcomeText: 'Expensive wake-up call, but you avoided jail cells.',
          tone: 'normal',
        },
      ],
    },
    alcohol_95: {
      id: 'alcohol_95',
      category: 'alcohol',
      icon: '🆘',
      title: 'Morning Shakes & Liver Warning',
      thresholdLabel: 'Alcohol Addiction 95%',
      story: "Your hands won't stop shaking without a drink. Doctor warns your liver is failing.",
      choices: [
        {
          id: 'go_rehab',
          label: 'Go To Rehab (R20,000)',
          sublabel: '3 months · Addictions -60%, Health +20',
          rehabTrigger: true,
          outcomeText: 'You chose to save your life and check into rehab.',
          tone: 'milestone',
        },
        {
          id: 'keep_drinking',
          label: 'Ignore Doctor & Drink',
          sublabel: 'Health -25, Alcohol +5%',
          healthDelta: -25,
          alcoholDelta: 5,
          outcomeText: 'Severe stomach pain and yellowing eyes. Dangerous path.',
          tone: 'bad',
        },
      ],
    },
    gambling_50: {
      id: 'gambling_50',
      category: 'gambling',
      icon: '🎰',
      title: 'Chasing Aviator Losses',
      thresholdLabel: 'Gambling Addiction 50%',
      story: "You lost R2,000 on Aviator last night and can't stop thinking about winning it all back.",
      choices: [
        {
          id: 'chase_losses',
          label: 'Go Back To Casino',
          sublabel: 'Gambling +12%, Money -R1,000',
          gamblingDelta: 12,
          moneyDelta: -1000,
          happinessDelta: -8,
          outcomeText: 'The plane crashed at 1.04x. Another painful loss.',
          tone: 'bad',
        },
        {
          id: 'delete_app',
          label: 'Delete Casino App',
          sublabel: 'Gambling -12%, Willpower +8, Happiness +5',
          gamblingDelta: -12,
          willpowerDelta: 8,
          happinessDelta: 5,
          outcomeText: 'You deleted the app and handed your bank card to someone you trust.',
          tone: 'good',
        },
      ],
    },
    gambling_90: {
      id: 'gambling_90',
      category: 'gambling',
      icon: '🚨',
      title: 'Borrowed From The Till To Bet',
      thresholdLabel: 'Gambling Addiction 90%',
      story: 'Desperation hit hard. You are tempted to dip into company cash to chase one big multiplier.',
      choices: [
        {
          id: 'take_cash',
          label: 'Take Company Cash (-Audit Risk)',
          sublabel: '+R5,000 fast, Gambling +10%, huge risk',
          moneyDelta: 5000,
          gamblingDelta: 10,
          arrestChance: 0.4,
          outcomeText: 'Your hands shook stuffing the notes away. Audit risk is now sky-high.',
          tone: 'bad',
        },
        {
          id: 'confess_stop',
          label: 'Step Back & Ask For Help',
          sublabel: 'Gambling -15%, Willpower +10',
          gamblingDelta: -15,
          willpowerDelta: 10,
          outcomeText: 'You walked away before turning an addiction into a prison sentence.',
          tone: 'good',
        },
      ],
    },
    anger_addiction: {
      id: 'anger_addiction',
      category: 'anger_addiction',
      icon: '🔥',
      title: 'ABOUT TO CRASH OUT!',
      thresholdLabel: 'Anger > 80 & Addiction > 50%',
      story: 'Your blood is boiling and cravings are screaming inside your head. One wrong word and you will explode.',
      choices: [
        {
          id: 'punch_wall',
          label: 'Punch Wall',
          sublabel: 'Health -12, Anger -10, Happiness -8',
          healthDelta: -12,
          angerDelta: -10,
          happinessDelta: -8,
          outcomeText: 'Your knuckles bleed against the plaster wall. Hurts badly.',
          tone: 'bad',
        },
        {
          id: 'shout_partner',
          label: 'Shout At Loved One',
          sublabel: 'Relationship -18, Anger -15, Guilt',
          relBonus: -18,
          angerDelta: -15,
          happinessDelta: -10,
          outcomeText: 'They went dead quiet and walked out. You immediately regret it.',
          tone: 'bad',
        },
        {
          id: 'use_to_calm',
          label: 'Smoke / Drink To Calm Down',
          sublabel: 'Weed & Alcohol +12%, Anger -25',
          weedDelta: 12,
          alcoholDelta: 12,
          angerDelta: -25,
          outcomeText: 'You numbed the rage, feeding the cycle even deeper.',
          tone: 'bad',
        },
        {
          id: 'breathe_walk',
          label: 'Breathe & Walk Away',
          sublabel: 'Anger -20, Willpower +10, Health +4',
          angerDelta: -20,
          willpowerDelta: 10,
          healthDelta: 4,
          outcomeText: 'You counted to ten, breathed deep, and stayed in control.',
          tone: 'good',
        },
      ],
    },
    relapse: {
      id: 'relapse',
      category: 'relapse',
      icon: '⚠️',
      title: 'Low Willpower — Relapse Warning',
      thresholdLabel: 'Withdrawal / Relapse',
      story: 'Your cravings hit like a brick wall during your clean stretch. Low willpower makes every excuse sound convincing.',
      choices: [
        {
          id: 'give_in',
          label: 'Give In & Use Once',
          sublabel: 'Addiction +15%, Happiness +5 (Relapse!)',
          weedDelta: 15,
          alcoholDelta: 10,
          happinessDelta: 5,
          outcomeText: 'You relapsed. It hits harder this time.',
          tone: 'bad',
        },
        {
          id: 'fight_urge',
          label: 'Fight The Urge',
          sublabel: 'Willpower +8, Addiction -10%, Happiness -5',
          willpowerDelta: 8,
          weedDelta: -10,
          alcoholDelta: -10,
          happinessDelta: -5,
          outcomeText: 'You gripped the table until the wave passed. Still clean!',
          tone: 'good',
        },
        {
          id: 'call_na',
          label: 'Go To Free NA Meeting',
          sublabel: 'Free · Addictions -8%, Willpower +6',
          willpowerDelta: 6,
          weedDelta: -8,
          alcoholDelta: -8,
          smokingDelta: -8,
          gamblingDelta: -8,
          outcomeText: 'Sitting with people who understand kept you from falling back.',
          tone: 'good',
        },
      ],
    },
  };
}

export function processTraitsAndAddictionTurn<T extends TraitsHostSim>(
  next: T,
  rng: () => number = Math.random
): void {
  const traits = ensureBirthTraits(next);
  next.addictionProneness = traits.addictionProneness;
  next.anger = traits.anger;
  next.luck = traits.luck;
  next.willpower = traits.willpower;
  next.charisma = traits.charisma;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const pushLog = (text: string, tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal') => {
    next.logs.push({
      id: `log_tr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${text}`,
      tone,
    });
  };

  // Sync weedAddiction with legacy drugAddiction if needed
  if (typeof next.weedAddiction !== 'number' && (next.drugAddiction ?? 0) > 0) {
    next.weedAddiction = next.drugAddiction ?? 0;
  }

  // Handle Rehab countdown
  if ((next.rehabMonthsRemaining ?? 0) > 0) {
    next.rehabMonthsRemaining = Math.max(0, (next.rehabMonthsRemaining ?? 0) - 5);
    if (next.rehabMonthsRemaining === 0) {
      pushLog('🏥 You completed rehab. You are clean and free to rebuild your life.', 'milestone');
    } else {
      pushLog(`🏥 In rehab recovery (${next.rehabMonthsRemaining} month(s) left). Clean & supervised.`, 'good');
    }
    next.usedSubstanceThisTurn = false;
    return;
  }

  const triggered = new Set(next.triggeredAddictionThresholds ?? []);
  const eventsMap = buildAddictionStoryEvents();
  const used = Boolean(next.usedSubstanceThisTurn);

  // Clean decay + withdrawal when player did NOT use substances this turn
  if (!used) {
    const decay = computeCleanDecay(next.willpower);
    const maxAdd = Math.max(
      next.weedAddiction ?? 0,
      next.alcoholAddiction ?? 0,
      next.smokingAddiction ?? 0,
      next.hardDrugAddiction ?? 0,
      next.gamblingAddiction ?? 0
    );

    if (maxAdd >= 50) {
      // Withdrawal symptoms!
      next.stats.health = clamp(next.stats.health - 10);
      next.stats.happiness = clamp(next.stats.happiness - 15);
      next.anger = clamp((next.anger ?? 50) + 20);

      if ((next.willpower ?? 50) > 60) {
        next.weedAddiction = clamp((next.weedAddiction ?? 0) - 15);
        next.alcoholAddiction = clamp((next.alcoholAddiction ?? 0) - 15);
        next.smokingAddiction = clamp((next.smokingAddiction ?? 0) - 15);
        next.hardDrugAddiction = clamp((next.hardDrugAddiction ?? 0) - 15);
        next.gamblingAddiction = clamp((next.gamblingAddiction ?? 0) - 15);
        pushLog('💪 Withdrawal hit hard (Health -10, Happy -15, Anger +20), but your strong Willpower pushed through! Addictions -15%.', 'good');
      } else if ((next.willpower ?? 50) < 40) {
        next.weedAddiction = clamp((next.weedAddiction ?? 0) + ((next.weedAddiction ?? 0) > 0 ? 10 : 0));
        next.alcoholAddiction = clamp((next.alcoholAddiction ?? 0) + ((next.alcoholAddiction ?? 0) > 0 ? 10 : 0));
        next.hardDrugAddiction = clamp((next.hardDrugAddiction ?? 0) + ((next.hardDrugAddiction ?? 0) > 0 ? 10 : 0));
        pushLog('⚠️ Withdrawal & low Willpower caused a relapse! Cravings surged +10%.', 'bad');
        if (!next.pendingAddictionEvent) {
          next.pendingAddictionEvent = eventsMap.relapse;
        }
      } else {
        next.weedAddiction = clamp((next.weedAddiction ?? 0) - decay);
        next.alcoholAddiction = clamp((next.alcoholAddiction ?? 0) - decay);
        next.smokingAddiction = clamp((next.smokingAddiction ?? 0) - decay);
        next.hardDrugAddiction = clamp((next.hardDrugAddiction ?? 0) - decay);
        next.gamblingAddiction = clamp((next.gamblingAddiction ?? 0) - decay);
        pushLog(`😣 Withdrawal hit (Health -10, Happy -15, Anger +20). Stayed clean (-${decay}% cravings).`, 'normal');
      }
    } else if (maxAdd > 0) {
      next.weedAddiction = clamp((next.weedAddiction ?? 0) - decay);
      next.alcoholAddiction = clamp((next.alcoholAddiction ?? 0) - decay);
      next.smokingAddiction = clamp((next.smokingAddiction ?? 0) - decay);
      next.hardDrugAddiction = clamp((next.hardDrugAddiction ?? 0) - decay);
      next.gamblingAddiction = clamp((next.gamblingAddiction ?? 0) - decay);
    }
  }

  // Sync legacy drugAddiction
  next.drugAddiction = clamp(Math.max(next.weedAddiction ?? 0, next.hardDrugAddiction ?? 0));
  next.usedSubstanceThisTurn = false;

  const bars = getAllAddictionBars(next);

  // Trigger story events if none currently queued
  if (!next.pendingAddictionEvent) {
    // 1. Anger + Addiction combo event
    if ((next.anger ?? 50) > 80 && bars.total > 50 && !triggered.has('anger_addiction')) {
      triggered.add('anger_addiction');
      next.pendingAddictionEvent = eventsMap.anger_addiction;
      pushLog('🔥 Crash Out Warning: Anger over 80 and Addiction over 50%!', 'bad');
    } else {
      // Check Weed thresholds (highest first)
      const weedChecks: [number, string][] = [
        [95, 'weed_95'],
        [80, 'weed_80'],
        [50, 'weed_50'],
        [20, 'weed_20'],
      ];
      const alcChecks: [number, string][] = [
        [95, 'alcohol_95'],
        [80, 'alcohol_80'],
        [50, 'alcohol_50'],
        [20, 'alcohol_20'],
      ];
      const gambChecks: [number, string][] = [
        [90, 'gambling_90'],
        [50, 'gambling_50'],
      ];

      let picked: AddictionStoryEvent | null = null;
      for (const [thr, id] of weedChecks) {
        if (bars.weed >= thr && !triggered.has(id)) {
          triggered.add(id);
          picked = eventsMap[id];
          break;
        }
      }
      if (!picked) {
        for (const [thr, id] of alcChecks) {
          if (bars.alcohol >= thr && !triggered.has(id)) {
            triggered.add(id);
            picked = eventsMap[id];
            break;
          }
        }
      }
      if (!picked) {
        for (const [thr, id] of gambChecks) {
          if (bars.gambling >= thr && !triggered.has(id)) {
            triggered.add(id);
            picked = eventsMap[id];
            break;
          }
        }
      }
      if (picked) {
        next.pendingAddictionEvent = picked;
        pushLog(`${picked.icon} Craving: ${picked.title} (${picked.thresholdLabel})`, 'bad');
      }
    }
  }

  // Luck Random Events
  if ((next.luck ?? 50) > 80 && rng() < 0.28) {
    next.money += 500;
    next.stats.happiness = clamp(next.stats.happiness + 8);
    pushLog('🍀 Lucky Day! You found R500 folded neatly on the pavement!', 'good');
  } else if ((next.luck ?? 50) < 20 && rng() < 0.28) {
    next.stats.happiness = clamp(next.stats.happiness - 6);
    pushLog('🪞 Bad Luck! You stepped right into dog poo walking to the taxi rank.', 'bad');
  }

  next.triggeredAddictionThresholds = [...triggered];
}

export function resolveAddictionStoryChoice<T extends TraitsHostSim>(
  prev: T,
  ev: AddictionStoryEvent,
  choiceId: string,
  rng: () => number = Math.random
): { state: T; msg: string } {
  const choice = ev.choices.find((c) => c.id === choiceId) ?? ev.choices[0];
  if (choice.rehabTrigger) {
    const rehabRes = startRehabProgram(prev);
    const cleaned = { ...rehabRes.state, pendingAddictionEvent: null };
    return { state: cleaned, msg: rehabRes.msg };
  }

  const next: T = {
    ...prev,
    pendingAddictionEvent: null,
    stats: { ...prev.stats },
    logs: [...prev.logs],
  };

  if (choice.moneyDelta) next.money = Math.max(0, next.money + choice.moneyDelta);
  if (choice.healthDelta) next.stats.health = clamp(next.stats.health + choice.healthDelta);
  if (choice.happinessDelta) next.stats.happiness = clamp(next.stats.happiness + choice.happinessDelta);
  if (choice.angerDelta) next.anger = clamp((next.anger ?? 50) + choice.angerDelta);
  if (choice.willpowerDelta) next.willpower = clamp((next.willpower ?? 50) + choice.willpowerDelta);
  if (choice.weedDelta) {
    next.weedAddiction = clamp((next.weedAddiction ?? next.drugAddiction ?? 0) + choice.weedDelta);
    next.usedSubstanceThisTurn = choice.weedDelta > 0 ? true : next.usedSubstanceThisTurn;
  }
  if (choice.alcoholDelta) {
    next.alcoholAddiction = clamp((next.alcoholAddiction ?? 0) + choice.alcoholDelta);
    next.usedSubstanceThisTurn = choice.alcoholDelta > 0 ? true : next.usedSubstanceThisTurn;
  }
  if (choice.smokingDelta) next.smokingAddiction = clamp((next.smokingAddiction ?? 0) + choice.smokingDelta);
  if (choice.hardDrugDelta) next.hardDrugAddiction = clamp((next.hardDrugAddiction ?? 0) + choice.hardDrugDelta);
  if (choice.gamblingDelta) next.gamblingAddiction = clamp((next.gamblingAddiction ?? 0) + choice.gamblingDelta);
  next.drugAddiction = clamp(Math.max(next.weedAddiction ?? 0, next.hardDrugAddiction ?? 0));

  if (choice.relBonus && next.contacts && next.contacts.length > 0) {
    next.contacts = next.contacts.map((c, idx) =>
      idx === 0 ? { ...c, status: clamp(c.status + choice.relBonus!) } : c
    );
  }

  let extra = '';
  if (choice.firedChance && next.job && rng() < choice.firedChance) {
    next.job = null;
    extra = ' Your boss smelled it on you and FIRED you on the spot!';
  }
  if (choice.arrestChance && rng() < choice.arrestChance) {
    next.money = Math.max(0, next.money - 1500);
    extra += ' SAPS fined you R1,500!';
  }

  const finalMsg = `${choice.outcomeText}${extra}`;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  next.logs.push({
    id: `log_add_ev_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${ev.icon} ${ev.title} — ${finalMsg}`,
    tone: choice.tone ?? 'normal',
  });
  return { state: next, msg: finalMsg };
}

export function startRehabProgram<T extends TraitsHostSim>(
  prev: T
): { ok: boolean; state: T; msg: string } {
  const COST = 20000;
  if (prev.money < COST) {
    return { ok: false, state: prev, msg: 'Need R20,000 for the 3-month Rehab program.' };
  }
  const next: T = {
    ...prev,
    money: prev.money - COST,
    rehabMonthsRemaining: 3,
    completedRehabCount: (prev.completedRehabCount ?? 0) + 1,
    weedAddiction: clamp((prev.weedAddiction ?? prev.drugAddiction ?? 0) - 60),
    alcoholAddiction: clamp((prev.alcoholAddiction ?? 0) - 60),
    smokingAddiction: clamp((prev.smokingAddiction ?? 0) - 60),
    hardDrugAddiction: clamp((prev.hardDrugAddiction ?? 0) - 60),
    gamblingAddiction: clamp((prev.gamblingAddiction ?? 0) - 60),
    willpower: clamp((prev.willpower ?? 50) + 20),
    stats: {
      ...prev.stats,
      health: clamp(prev.stats.health + 20),
      happiness: clamp(prev.stats.happiness + 12),
    },
    pendingAddictionEvent: null,
    usedSubstanceThisTurn: false,
    logs: [...prev.logs],
  };
  next.drugAddiction = clamp(Math.max(next.weedAddiction ?? 0, next.hardDrugAddiction ?? 0));

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = 'You completed rehab. You are clean. All addictions -60%, Willpower +20, Health +20. Substances blocked for 3 months.';
  next.logs.push({
    id: `log_rehab_full_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🏥 ${msg} (-R20,000)`,
    tone: 'milestone',
  });
  return { ok: true, state: next, msg };
}

export function attendNAMeeting<T extends TraitsHostSim>(
  prev: T
): { ok: boolean; state: T; msg: string } {
  const next: T = {
    ...prev,
    weedAddiction: clamp((prev.weedAddiction ?? prev.drugAddiction ?? 0) - 5),
    alcoholAddiction: clamp((prev.alcoholAddiction ?? 0) - 5),
    smokingAddiction: clamp((prev.smokingAddiction ?? 0) - 5),
    hardDrugAddiction: clamp((prev.hardDrugAddiction ?? 0) - 5),
    gamblingAddiction: clamp((prev.gamblingAddiction ?? 0) - 5),
    willpower: clamp((prev.willpower ?? 50) + 5),
    stats: {
      ...prev.stats,
      happiness: clamp(prev.stats.happiness + 5),
    },
    logs: [...prev.logs],
  };
  next.drugAddiction = clamp(Math.max(next.weedAddiction ?? 0, next.hardDrugAddiction ?? 0));

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = 'Attended free NA Support Group (1 hour). Addictions -5%, Willpower +5%.';
  next.logs.push({
    id: `log_na_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🤝 ${msg}`,
    tone: 'good',
  });
  return { ok: true, state: next, msg };
}
