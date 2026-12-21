import {
  ActionCounterKey,
  ActionCounters,
  createInitialActionCounters,
  ForbiddenActionTag,
  getLifePathDef,
  LIFE_PATH_RANK_XP,
  LIFE_PATHS_12,
  LifePathDef,
  LifePathId,
  PATH_MOVIE_EVENTS_5,
  PathMovieEventDef,
} from './lifePathsData';
import { formatAgeLabel } from './simEvents';
import {
  getStreetHustlerRankInfo,
  PendingStreetSceneState,
  pickRandomStreetScene,
} from './streetActionScenes';

export interface LifePathDailyTask {
  id: string;
  label: string;
  done: boolean;
  xpReward: number;
  cashPay: number;
  respectDelta: number;
  happinessDelta: number;
  smartsDelta?: number;
  healthDelta?: number;
}

export interface LifePathState {
  activePathId: LifePathId | null;
  lastExpelledPathId?: LifePathId | null;
  rank: number; // 1..5
  xp: number;
  homeLocation: string;
  wakeUpTime: string;
  clothesLabel: string;
  wardrobeSavedLabels: string[];
  dailyTasks: LifePathDailyTask[];
  missedDaysStreak: number;
  ruleStrikes: number;
  mentorWarning: string | null;
  cooldownSteps: number; // ~7 days cooldown after leaving/expulsion
  declinedPathCooldowns: Partial<Record<LifePathId, number>>;
  lostMedicalLicense: boolean;
  gangHuntedDays: number;
  familyFirstVisitShown: boolean;
  completedMovieEventIds: string[];
}

export interface LifePathHostState {
  age: number;
  months: number;
  money: number;
  stats: {
    health: number;
    happiness: number;
    smarts: number;
    looks: number;
  };
  reputation?: number;
  karma?: number;
  streetCred?: number;
  job: {
    id: string;
    title: string;
    workplace: string;
    monthlySalary: number;
    hoursPerWeek?: number;
    promotions: number;
  } | null;
  prison?: { inPrison?: boolean } | null;
  contacts?: {
    id: string;
    name: string;
    relation: string;
    group?: string;
    status: number;
    health?: number;
    mood?: string;
    alive?: boolean;
    jobTitle?: string;
    gender?: 'Female' | 'Male';
    personality?: string;
    speechLine?: string;
    memoryNote?: string;
    fadedTurnsRemaining?: number;
    lifePathId?: LifePathId;
  }[];
  logs: {
    id: string;
    age: number;
    months: number;
    text: string;
    tone: 'normal' | 'good' | 'bad' | 'milestone';
  }[];
  actionCounters?: ActionCounters;
  lifePathState?: LifePathState;
  pendingLifePathOffer?: LifePathId | null;
  lifePathChangedBanner?: string | null;
  pendingPathMovieEvent?: PathMovieEventDef['id'] | null;
  pendingStreetScene?: PendingStreetSceneState | null;
}

export type WorldStreetActionId =
  | 'give_homeless'
  | 'help_stranger'
  | 'study_book'
  | 'help_patient'
  | 'report_crime'
  | 'help_police'
  | 'ride_taxi'
  | 'visit_church'
  | 'give_tithe'
  | 'collect_herbs'
  | 'visit_sangoma'
  | 'help_homework'
  | 'fix_car'
  | 'help_spaza'
  | 'play_soccer_goal'
  | 'train_hard'
  | 'record_song'
  | 'play_gig'
  | 'pick_fight'
  | 'street_crime'
  | 'drink_tavern'
  | 'eat_shisanyama';

export interface WorldStreetActionDef {
  id: WorldStreetActionId;
  title: string;
  subtitle: string;
  emoji: string;
  category: 'Kindness' | 'Community' | 'Hustle & Talent' | 'Health & Faith' | 'Street Risk';
  minAge: number;
  cost: number;
  counterIncrements: Partial<Record<ActionCounterKey, number>>;
  forbiddenTag?: ForbiddenActionTag;
  moneyDelta?: number;
  healthDelta?: number;
  happinessDelta?: number;
  smartsDelta?: number;
  respectDelta?: number;
  logText: string;
}

export const WORLD_STREET_ACTIONS: WorldStreetActionDef[] = [
  {
    id: 'give_homeless',
    title: 'Give Food / R20 to Homeless',
    subtitle: 'Share warm food & coins at the robot (+Karma, Counts for Monk)',
    emoji: '🍞',
    category: 'Kindness',
    minAge: 8,
    cost: 20,
    counterIncrements: { homelessGivenCount: 1 },
    happinessDelta: 4,
    respectDelta: 2,
    logText: 'You bought warm bread and gave R20 to an elderly man at the corner.',
  },
  {
    id: 'help_stranger',
    title: 'Help Lost Stranger',
    subtitle: 'Carry heavy groceries or give directions (+Respect)',
    emoji: '🤝',
    category: 'Kindness',
    minAge: 8,
    cost: 0,
    counterIncrements: { strangersHelpedCount: 1 },
    happinessDelta: 3,
    respectDelta: 3,
    logText: 'You helped a stranger carry heavy bags safely across the taxi rank.',
  },
  {
    id: 'study_book',
    title: 'Study Textbook 1 Hour',
    subtitle: 'Read medicine, education & law books (+Smarts)',
    emoji: '📚',
    category: 'Community',
    minAge: 7,
    cost: 0,
    counterIncrements: { booksStudiedCount: 1 },
    smartsDelta: 3,
    happinessDelta: 1,
    logText: 'You focused quietly for an hour studying thick textbooks (+3 Smarts).',
  },
  {
    id: 'help_patient',
    title: 'Volunteer First Aid / Clinic',
    subtitle: 'Clean wounds & assist clinic nurses (+Counts for Doctor)',
    emoji: '🩹',
    category: 'Health & Faith',
    minAge: 14,
    cost: 0,
    counterIncrements: { patientsHelpedCount: 1 },
    smartsDelta: 2,
    respectDelta: 3,
    happinessDelta: 3,
    logText: 'You helped bandage an injured neighbour and comfort patients at the clinic.',
  },
  {
    id: 'report_crime',
    title: 'Report Crime to SAPS',
    subtitle: 'Tip off police cleanly about street muggers (+Counts for Police)',
    emoji: '📞',
    category: 'Community',
    minAge: 14,
    cost: 0,
    counterIncrements: { crimesReportedCount: 1 },
    forbiddenTag: 'snitch',
    respectDelta: 2,
    logText: 'You called 10111 and gave officers an accurate suspect description.',
  },
  {
    id: 'help_police',
    title: 'Assist Police Neighbourhood Watch',
    subtitle: 'Direct traffic & guard school crossing (+Counts for Police)',
    emoji: '🚓',
    category: 'Community',
    minAge: 15,
    cost: 0,
    counterIncrements: { policeHelpedCount: 1 },
    forbiddenTag: 'help_police',
    respectDelta: 4,
    happinessDelta: 2,
    logText: 'You backed up local SAPS officers during an afternoon community patrol.',
  },
  {
    id: 'ride_taxi',
    title: 'Ride Quantum Taxi Route',
    subtitle: 'Mbombela - Bushbuckridge commute (R25 fare · Counts for Taxi Driver)',
    emoji: '🚐',
    category: 'Hustle & Talent',
    minAge: 12,
    cost: 25,
    counterIncrements: { taxiRidesCount: 1 },
    happinessDelta: 2,
    logText: 'You hopped into the front seat of a noisy Toyota Quantum shouting "Sho’t left!"',
  },
  {
    id: 'visit_church',
    title: 'Attend Sunday Church Service',
    subtitle: 'Sing in choir & pray with congregation (+Counts for Pastor)',
    emoji: '⛪',
    category: 'Health & Faith',
    minAge: 6,
    cost: 0,
    counterIncrements: { churchVisitsCount: 1 },
    happinessDelta: 5,
    respectDelta: 2,
    logText: 'You sang gospel hymns at the top of your lungs and felt peace inside church.',
  },
  {
    id: 'give_tithe',
    title: 'Give Church Tithe / Offering',
    subtitle: 'Drop R50 into the church offering basket (+Counts for Pastor)',
    emoji: '🙏',
    category: 'Health & Faith',
    minAge: 12,
    cost: 50,
    counterIncrements: { titheGivenCount: 1 },
    happinessDelta: 4,
    respectDelta: 3,
    logText: 'You placed a neat R50 envelope into the Sunday offering basket.',
  },
  {
    id: 'collect_herbs',
    title: 'Collect Wild Bush Herbs',
    subtitle: 'Forage impepho & traditional roots (+Counts for Sangoma)',
    emoji: '🌿',
    category: 'Health & Faith',
    minAge: 12,
    cost: 0,
    counterIncrements: { herbsCollectedCount: 1 },
    healthDelta: 2,
    smartsDelta: 1,
    logText: 'You hiked into the hills and gathered fragrant wild impepho and bitter roots.',
  },
  {
    id: 'visit_sangoma',
    title: 'Visit Gogo Sangoma',
    subtitle: 'Throw the bones & learn ancestral healing (R100 · Counts for Sangoma)',
    emoji: '🦴',
    category: 'Health & Faith',
    minAge: 14,
    cost: 100,
    counterIncrements: { sangomaVisitsCount: 1 },
    happinessDelta: 4,
    healthDelta: 3,
    logText: 'Gogo Sangoma burned impepho and spoke over your dreams and calling.',
  },
  {
    id: 'help_homework',
    title: 'Tutor Kids Homework',
    subtitle: 'Help primary learners with Maths & reading (+Counts for Teacher)',
    emoji: '✏️',
    category: 'Community',
    minAge: 13,
    cost: 0,
    counterIncrements: { homeworkHelpedCount: 1 },
    smartsDelta: 2,
    respectDelta: 3,
    happinessDelta: 3,
    logText: 'You patiently explained long division to township kids under a streetlamp.',
  },
  {
    id: 'fix_car',
    title: 'Fix Broken Car / Engine',
    subtitle: 'Swap spark plugs & push-start stranded motorists (+Counts for Mechanic)',
    emoji: '🔧',
    category: 'Hustle & Talent',
    minAge: 14,
    cost: 0,
    counterIncrements: { carsFixedCount: 1 },
    moneyDelta: 120,
    smartsDelta: 1,
    respectDelta: 3,
    logText: 'You got grease under your nails fixing a stranded Citi Golf and earned R120!',
  },
  {
    id: 'help_spaza',
    title: 'Help Out at Corner Spaza',
    subtitle: 'Pack bread crates & count customer change (+Counts for Spaza Owner)',
    emoji: '🏪',
    category: 'Hustle & Talent',
    minAge: 12,
    cost: 0,
    counterIncrements: { spazaHelpedCount: 1 },
    moneyDelta: 90,
    respectDelta: 2,
    logText: 'Ma Gladys thanked you with R90 and a fresh kota for packing the spaza shelves.',
  },
  {
    id: 'play_soccer_goal',
    title: 'Play Street Diski & Score',
    subtitle: 'Shibobo defenders and slam top-bins (+Counts for Soccer Player)',
    emoji: '⚽',
    category: 'Hustle & Talent',
    minAge: 8,
    cost: 0,
    counterIncrements: { soccerGoalsCount: 1, soccerPlayedCount: 1 },
    healthDelta: 3,
    happinessDelta: 4,
    respectDelta: 2,
    logText: 'You nutmegged two defenders on the dusty ground and buried a rocket goal!',
  },
  {
    id: 'train_hard',
    title: 'Sprint & Fitness Training',
    subtitle: 'Run hill sprints & push-ups (+Health, Counts for Soccer Player)',
    emoji: '🏃',
    category: 'Health & Faith',
    minAge: 10,
    cost: 0,
    counterIncrements: { trainingCount: 1 },
    healthDelta: 5,
    happinessDelta: 2,
    logText: 'You crushed 5km road runs and cone drills before sunrise (+5 Health).',
  },
  {
    id: 'record_song',
    title: 'Make Amapiano Beat / Song',
    subtitle: 'Lay log-drums & hooks on FL Studio (+Counts for Musician)',
    emoji: '🎛️',
    category: 'Hustle & Talent',
    minAge: 13,
    cost: 0,
    counterIncrements: { songsMadeCount: 1 },
    happinessDelta: 4,
    smartsDelta: 1,
    logText: 'You cooked a heavy Amapiano log-drum track that shook the bedroom speakers!',
  },
  {
    id: 'play_gig',
    title: 'Perform Local Tavern / Block Gig',
    subtitle: 'Spin a live DJ or mic set for R250 (+Counts for Musician)',
    emoji: '🎤',
    category: 'Hustle & Talent',
    minAge: 16,
    cost: 0,
    counterIncrements: { gigsPlayedCount: 1 },
    moneyDelta: 250,
    happinessDelta: 5,
    respectDelta: 4,
    logText: 'The crowd screamed for a rewind during your live Amapiano set (+R250)!',
  },
  {
    id: 'pick_fight',
    title: 'Start a Street Fight',
    subtitle: 'Throw fists at the corner (Breaks peaceful vows!)',
    emoji: '🥊',
    category: 'Street Risk',
    minAge: 13,
    cost: 0,
    counterIncrements: { fightsStartedCount: 1 },
    forbiddenTag: 'fight',
    healthDelta: -5,
    happinessDelta: -2,
    logText: 'You threw punches outside the tavern — bruised knuckles and loud shouting.',
  },
  {
    id: 'street_crime',
    title: 'Pull a Petty Street Hustle / Theft',
    subtitle: 'Snatch phones or run illegal street drops (Counts for Criminal)',
    emoji: '🕶️',
    category: 'Street Risk',
    minAge: 14,
    cost: 0,
    counterIncrements: { crimesCommittedCount: 1 },
    forbiddenTag: 'steal',
    moneyDelta: 320,
    happinessDelta: -2,
    respectDelta: -2,
    logText: 'You pulled a shady midnight hustle in the alley and pocketed R320 cash.',
  },
  {
    id: 'drink_tavern',
    title: 'Drink Beers at Shisanyama Tavern',
    subtitle: 'Order cold quarts with the boys (Breaks clean-living vows)',
    emoji: '🍺',
    category: 'Street Risk',
    minAge: 18,
    cost: 80,
    counterIncrements: {},
    forbiddenTag: 'drink_alcohol',
    happinessDelta: 5,
    healthDelta: -3,
    logText: 'You knocked back cold quarts at the noisy tavern until midnight.',
  },
  {
    id: 'eat_shisanyama',
    title: 'Eat Meat Platter at Shisanyama',
    subtitle: 'Braai wors, chuck & pap (Breaks Monk vegetarian vows)',
    emoji: '🥩',
    category: 'Street Risk',
    minAge: 6,
    cost: 95,
    counterIncrements: {},
    forbiddenTag: 'eat_meat',
    happinessDelta: 6,
    healthDelta: 2,
    logText: 'You devoured sizzling smoky wors and juicy braai chuck off the wooden board!',
  },
];

function clamp100(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function createInitialLifePathState(): LifePathState {
  return {
    activePathId: null,
    lastExpelledPathId: null,
    rank: 1,
    xp: 0,
    homeLocation: 'Parents House',
    wakeUpTime: '07:00 AM',
    clothesLabel: 'Everyday Street Clothes',
    wardrobeSavedLabels: [],
    dailyTasks: [],
    missedDaysStreak: 0,
    ruleStrikes: 0,
    mentorWarning: null,
    cooldownSteps: 0,
    declinedPathCooldowns: {},
    lostMedicalLicense: false,
    gangHuntedDays: 0,
    familyFirstVisitShown: false,
    completedMovieEventIds: [],
  };
}

export function ensureActionCounters(sim: Pick<LifePathHostState, 'actionCounters'>): ActionCounters {
  return {
    ...createInitialActionCounters(),
    ...(sim.actionCounters ?? {}),
  };
}

export function ensureLifePathState(sim: Pick<LifePathHostState, 'lifePathState'>): LifePathState {
  return {
    ...createInitialLifePathState(),
    ...(sim.lifePathState ?? {}),
    declinedPathCooldowns: { ...(sim.lifePathState?.declinedPathCooldowns ?? {}) },
    wardrobeSavedLabels: [...(sim.lifePathState?.wardrobeSavedLabels ?? [])],
    dailyTasks: [...(sim.lifePathState?.dailyTasks ?? [])],
    completedMovieEventIds: [...(sim.lifePathState?.completedMovieEventIds ?? [])],
  };
}

function buildDailyTasksForPath(def: LifePathDef, rank: number): LifePathDailyTask[] {
  const eligible = def.dailyTasks.filter((t) => t.minRank <= rank);
  return eligible.slice(0, 5).map((t) => ({
    id: t.id,
    label: t.label,
    done: false,
    xpReward: t.xpReward,
    cashPay:
      def.id === 'taxi_driver' && rank >= 4 && t.cashPay > 0
        ? Math.round(t.cashPay * 2.5)
        : t.cashPay > 0 && rank > 1
        ? Math.round(t.cashPay * (1 + (rank - 1) * 0.35))
        : t.cashPay,
    respectDelta: t.respectDelta,
    happinessDelta: t.happinessDelta,
    smartsDelta: t.smartsDelta,
    healthDelta: t.healthDelta,
  }));
}

export function checkAndSpawnLifePathOffer<T extends LifePathHostState>(sim: T): T {
  const next = sim;
  const lp = ensureLifePathState(next);
  next.lifePathState = lp;

  if (next.age < 13) return next;
  if (next.prison?.inPrison) return next;
  if (lp.activePathId) return next;
  if (lp.cooldownSteps > 0) return next;
  if (next.pendingLifePathOffer) return next;

  const counters = ensureActionCounters(next);
  next.actionCounters = counters;

  for (const def of LIFE_PATHS_12) {
    if (def.id === 'doctor' && lp.lostMedicalLicense) continue;
    if ((lp.declinedPathCooldowns[def.id] ?? 0) > 0) continue;
    if (def.checkTrigger(counters)) {
      next.pendingLifePathOffer = def.id;
      break;
    }
  }
  return next;
}

export function incrementActionCounter<T extends LifePathHostState>(
  prev: T,
  updates: Partial<Record<ActionCounterKey, number>>,
  opts?: { checkOffer?: boolean }
): T {
  const next = structuredClone(prev);
  const counters = ensureActionCounters(next);
  for (const [k, delta] of Object.entries(updates)) {
    const key = k as ActionCounterKey;
    if (typeof delta === 'number' && delta !== 0) {
      counters[key] = Math.max(0, (counters[key] ?? 0) + delta);
    }
  }
  next.actionCounters = counters;
  if (opts?.checkOffer !== false) {
    checkAndSpawnLifePathOffer(next);
  }
  return next;
}

export function recordForbiddenRuleBreak<T extends LifePathHostState>(
  prev: T,
  tag: ForbiddenActionTag,
  actionLabel: string
): { state: T; brokeRule: boolean; expelled: boolean; message: string | null } {
  const lp = ensureLifePathState(prev);
  if (!lp.activePathId) {
    return { state: prev, brokeRule: false, expelled: false, message: null };
  }
  const def = getLifePathDef(lp.activePathId);
  if (!def || !def.forbiddenTags.includes(tag)) {
    return { state: prev, brokeRule: false, expelled: false, message: null };
  }

  const next = structuredClone(prev);
  const nextLp = ensureLifePathState(next);
  nextLp.ruleStrikes = (nextLp.ruleStrikes ?? 0) + 1;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (nextLp.ruleStrikes === 1) {
    const msg = `⚠️ STRIKE 1/3 — This breaks your ${def.occupationName} vows! (${actionLabel})`;
    nextLp.mentorWarning = msg;
    next.lifePathState = nextLp;
    next.logs.push({
      id: `log_lp_strike1_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${msg}`,
      tone: 'bad',
    });
    return { state: next, brokeRule: true, expelled: false, message: msg };
  }

  if (nextLp.ruleStrikes === 2) {
    nextLp.xp = Math.max(0, (nextLp.xp ?? 0) - 50);
    const msg = `🚨 STRIKE 2/3 — ${def.mentorName} punished you (-50 Path XP) for "${actionLabel}"! One more break and you will be EXPELLED.`;
    nextLp.mentorWarning = msg;
    next.lifePathState = nextLp;
    next.logs.push({
      id: `log_lp_strike2_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${msg}`,
      tone: 'bad',
    });
    return { state: next, brokeRule: true, expelled: false, message: msg };
  }

  // Strike 3 -> EXPELLED
  const expelledMsg = `❌ EXPELLED FROM ${def.occupationName.toUpperCase()}! ${def.expelledReaction} You lost your ${nextLp.homeLocation} and ${nextLp.clothesLabel}.`;
  nextLp.lastExpelledPathId = def.id;
  nextLp.activePathId = null;
  nextLp.rank = 1;
  nextLp.xp = 0;
  nextLp.ruleStrikes = 0;
  nextLp.missedDaysStreak = 0;
  nextLp.mentorWarning = null;
  nextLp.homeLocation = 'Parents House';
  nextLp.wakeUpTime = '07:00 AM';
  nextLp.clothesLabel = 'Civilian Street Clothes';
  nextLp.dailyTasks = [];
  nextLp.cooldownSteps = 2; // 7-day equivalent cooldown
  if (def.leavePenaltyKey === 'lose_license') {
    nextLp.lostMedicalLicense = true;
  }
  next.lifePathState = nextLp;
  next.job = null;
  next.reputation = clamp100((next.reputation ?? 50) - 18);
  next.stats.happiness = clamp100(next.stats.happiness - 15);

  next.logs.push({
    id: `log_lp_expel_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${expelledMsg}`,
    tone: 'bad',
  });
  return { state: next, brokeRule: true, expelled: true, message: expelledMsg };
}

export function startWorldActionScene<T extends LifePathHostState>(
  prev: T,
  actionId: WorldStreetActionId
): { state: T; ok: boolean; msg: string } {
  const def = WORLD_STREET_ACTIONS.find((a) => a.id === actionId);
  if (!def) return { state: prev, ok: false, msg: 'Unknown street action.' };
  if (prev.prison?.inPrison) {
    return { state: prev, ok: false, msg: 'Not available while inside prison!' };
  }
  if (prev.age < def.minAge) {
    return { state: prev, ok: false, msg: `Requires age ${def.minAge}+.` };
  }
  if (def.cost > 0 && prev.money < def.cost) {
    return { state: prev, ok: false, msg: `Need R${def.cost} for this.` };
  }

  const next = structuredClone(prev);
  if (def.cost > 0) next.money -= def.cost;
  const scene = pickRandomStreetScene(actionId);
  const agePrefix = formatAgeLabel(next.age, next.months);

  next.pendingStreetScene = {
    scene,
    actionId,
    costPaid: def.cost,
  };
  next.logs.push({
    id: `log_world_intro_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${scene.emoji} ${scene.logIntro}${def.cost > 0 ? ` (-R${def.cost})` : ''}`,
    tone: 'normal',
  });

  return { state: next, ok: true, msg: scene.title };
}

export function resolveWorldActionScene<T extends LifePathHostState>(
  prev: T,
  choiceId: string
): {
  state: T;
  ok: boolean;
  msg: string;
  tone: 'good' | 'bad' | 'normal' | 'milestone';
  arrestTriggered: boolean;
  crimeLabel?: string;
} {
  const pending = prev.pendingStreetScene;
  if (!pending) {
    return { state: prev, ok: false, msg: 'No active street scene.', tone: 'normal', arrestTriggered: false };
  }
  const def = WORLD_STREET_ACTIONS.find((a) => a.id === pending.actionId);
  const choice = pending.scene.choices.find((c) => c.id === choiceId) ?? pending.scene.choices[0];
  let next = structuredClone(prev);
  next.pendingStreetScene = null;

  const prevCrimes = ensureActionCounters(prev).crimesCommittedCount;

  // Money delta (supports exact or randomized range)
  let moneyGain = choice.moneyDelta ?? 0;
  if (choice.moneyRange) {
    const [minM, maxM] = choice.moneyRange;
    moneyGain += Math.round(minM + Math.random() * (maxM - minM));
  }
  if (moneyGain !== 0) {
    next.money = Math.max(0, next.money + moneyGain);
  }

  if (choice.healthDelta) next.stats.health = clamp100(next.stats.health + choice.healthDelta);
  if (choice.happinessDelta) next.stats.happiness = clamp100(next.stats.happiness + choice.happinessDelta);
  if (choice.smartsDelta) next.stats.smarts = clamp100(next.stats.smarts + choice.smartsDelta);
  if (choice.respectDelta) next.reputation = clamp100((next.reputation ?? 50) + choice.respectDelta);
  if (choice.streetCredDelta) next.streetCred = clamp100((next.streetCred ?? 10) + choice.streetCredDelta);

  if (choice.relDelta && Array.isArray(next.contacts)) {
    const friend =
      next.contacts.find((c) => c.group === 'Friends' && c.alive !== false) ??
      next.contacts.find((c) => c.alive !== false);
    if (friend) {
      friend.status = clamp100(friend.status + choice.relDelta);
    }
  }

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_world_res_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${pending.scene.emoji} ${choice.outcomeText}`,
    tone: choice.tone,
  });

  // Forbidden rule check (prefer choice-specific tag; else action-level only if non-virtuous choice)
  const tagToCheck = choice.forbiddenTag;
  if (tagToCheck) {
    const ruleRes = recordForbiddenRuleBreak(next, tagToCheck, choice.vowWarning ?? def?.title ?? pending.scene.title);
    next = ruleRes.state;
  }

  // Increment base action counters + any choice bonus counters
  const combinedCounters: Partial<Record<ActionCounterKey, number>> = {
    ...(def?.counterIncrements ?? {}),
  };
  if (choice.bonusCounters) {
    for (const [k, val] of Object.entries(choice.bonusCounters)) {
      const key = k as ActionCounterKey;
      combinedCounters[key] = (combinedCounters[key] ?? 0) + (val ?? 0);
    }
  }
  next = incrementActionCounter(next, combinedCounters, { checkOffer: true });

  // Street Hustler progression milestones (15, 30, 50) & Criminal Company unlock (5)
  const newCrimes = ensureActionCounters(next).crimesCommittedCount;
  if (newCrimes > prevCrimes) {
    if (newCrimes === 5) {
      next.logs.push({
        id: `log_hustle_comp_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: 🕶️ Own Boss Unlocked! You can now launch your own Street Hustle / Criminal Company inside Career & Jobs -> Criminal or Syndicate Hub!`,
        tone: 'milestone',
      });
    }
    const prevTier = getStreetHustlerRankInfo(prevCrimes).tier;
    const newInfo = getStreetHustlerRankInfo(newCrimes);
    if (newInfo.tier > prevTier) {
      next.logs.push({
        id: `log_hustler_tier_${newInfo.tier}_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: 🕶️ STREET HUSTLER RANK UP -> ${newInfo.title}! ${newInfo.subtitle}`,
        tone: 'milestone',
      });
    }
  }

  const arrestTriggered = Boolean(choice.arrestChancePct && Math.random() * 100 < choice.arrestChancePct);

  return {
    state: next,
    ok: true,
    msg: choice.outcomeText,
    tone: choice.tone,
    arrestTriggered,
    crimeLabel: choice.crimeLabel ?? pending.scene.title,
  };
}

export function performTrackedWorldAction<T extends LifePathHostState>(
  prev: T,
  actionId: WorldStreetActionId
): { state: T; ok: boolean; msg: string } {
  const def = WORLD_STREET_ACTIONS.find((a) => a.id === actionId);
  if (!def) return { state: prev, ok: false, msg: 'Unknown street action.' };
  if (prev.prison?.inPrison) {
    return { state: prev, ok: false, msg: 'Not available while inside prison!' };
  }
  if (prev.age < def.minAge) {
    return { state: prev, ok: false, msg: `Requires age ${def.minAge}+.` };
  }
  if (def.cost > 0 && prev.money < def.cost) {
    return { state: prev, ok: false, msg: `Need R${def.cost} for this.` };
  }

  let next = structuredClone(prev);
  if (def.cost > 0) next.money -= def.cost;
  if (def.moneyDelta) next.money = Math.max(0, next.money + def.moneyDelta);
  if (def.healthDelta) next.stats.health = clamp100(next.stats.health + def.healthDelta);
  if (def.happinessDelta) next.stats.happiness = clamp100(next.stats.happiness + def.happinessDelta);
  if (def.smartsDelta) next.stats.smarts = clamp100(next.stats.smarts + def.smartsDelta);
  if (def.respectDelta) next.reputation = clamp100((next.reputation ?? 50) + def.respectDelta);

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_world_act_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${def.emoji} ${def.logText}`,
    tone: def.category === 'Street Risk' ? 'bad' : 'good',
  });

  if (def.forbiddenTag) {
    const ruleRes = recordForbiddenRuleBreak(next, def.forbiddenTag, def.title);
    next = ruleRes.state;
  }

  next = incrementActionCounter(next, def.counterIncrements, { checkOffer: true });
  return { state: next, ok: true, msg: def.logText };
}

export function respondToLifePathOffer<T extends LifePathHostState>(
  prev: T,
  accept: boolean
): { state: T; accepted: boolean; banner: string | null } {
  const pathId = prev.pendingLifePathOffer;
  if (!pathId) return { state: prev, accepted: false, banner: null };
  const def = getLifePathDef(pathId);
  const next = structuredClone(prev);
  const lp = ensureLifePathState(next);
  next.pendingLifePathOffer = null;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (!def) {
    next.lifePathState = lp;
    return { state: next, accepted: false, banner: null };
  }

  if (!accept) {
    lp.declinedPathCooldowns[def.id] = 1; // re-offers after next day/+5 months
    next.lifePathState = lp;
    next.logs.push({
      id: `log_lp_decline_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${def.offerNpcName} nodded calmly: "Not yet? The ${def.occupationName} door stays open when you are ready."`,
      tone: 'normal',
    });
    return { state: next, accepted: false, banner: null };
  }

  // ACCEPT -> INSTANT LIFE TRANSFORMATION LOCK-IN!
  if (lp.clothesLabel && !lp.wardrobeSavedLabels.includes(lp.clothesLabel)) {
    lp.wardrobeSavedLabels.push(lp.clothesLabel);
  }
  lp.activePathId = def.id;
  lp.lastExpelledPathId = null;
  lp.rank = 1;
  lp.xp = 0;
  lp.homeLocation = def.homeLocation;
  lp.wakeUpTime = def.wakeUpTime;
  lp.clothesLabel = def.clothesByRank[0];
  lp.dailyTasks = buildDailyTasksForPath(def, 1);
  lp.missedDaysStreak = 0;
  lp.ruleStrikes = 0;
  lp.mentorWarning = null;
  lp.familyFirstVisitShown = false;

  next.lifePathState = lp;
  next.job = {
    id: `path_${def.id}`,
    title: `${def.occupationName} (${def.ranks[0]})`,
    workplace: def.homeLocation,
    monthlySalary: def.id === 'monk' ? 0 : 1200,
    hoursPerWeek: 45,
    promotions: 0,
  };

  // Fade old job/coworker contacts after 3 turns, keep family & add 3 new path NPC contacts
  const contacts = Array.isArray(next.contacts) ? [...next.contacts] : [];
  for (const c of contacts) {
    const relLow = (c.relation ?? '').toLowerCase();
    if (relLow.includes('coworker') || relLow.includes('boss') || relLow.includes('work friend')) {
      c.fadedTurnsRemaining = 3;
    }
  }
  for (const seed of def.newContacts) {
    const exists = contacts.some((c) => c.name === seed.name);
    if (!exists) {
      contacts.push({
        id: `lp_npc_${def.id}_${seed.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
        name: seed.name,
        relation: seed.relation,
        group: 'Friends',
        status: 72,
        health: 88,
        mood: 'Happy',
        alive: true,
        jobTitle: def.occupationName,
        gender: seed.gender,
        personality: seed.personality,
        speechLine: seed.line,
        memoryNote: `Met when you entered the ${def.occupationName} life.`,
        lifePathId: def.id,
      });
    }
  }
  next.contacts = contacts;

  const banner = `YOUR LIFE HAS CHANGED: You are now a ${def.occupationName}`;
  next.lifePathChangedBanner = banner;
  next.stats.happiness = clamp100(next.stats.happiness + 12);
  next.reputation = clamp100((next.reputation ?? 50) + 10);

  next.logs.push({
    id: `log_lp_accept_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${def.emoji} ${banner}! Moved into ${def.homeLocation}, dressed in ${def.clothesByRank[0]}, wake-up ${def.wakeUpTime}. Mentor: ${def.mentorName}.`,
    tone: 'milestone',
  });

  return { state: next, accepted: true, banner };
}

export function completeLifePathDailyTask<T extends LifePathHostState>(
  prev: T,
  taskId: string
): { state: T; ok: boolean; rankedUp: boolean; newRankTitle?: string; msg: string } {
  const lp = ensureLifePathState(prev);
  if (!lp.activePathId) return { state: prev, ok: false, rankedUp: false, msg: 'No active Life Path.' };
  const def = getLifePathDef(lp.activePathId);
  if (!def) return { state: prev, ok: false, rankedUp: false, msg: 'Life Path missing.' };

  const taskIdx = lp.dailyTasks.findIndex((t) => t.id === taskId);
  if (taskIdx < 0) return { state: prev, ok: false, rankedUp: false, msg: 'Task not found.' };
  const task = lp.dailyTasks[taskIdx];
  if (task.done) return { state: prev, ok: false, rankedUp: false, msg: 'Task already completed today.' };

  const next = structuredClone(prev);
  const nextLp = ensureLifePathState(next);
  nextLp.dailyTasks[taskIdx] = { ...task, done: true };
  nextLp.missedDaysStreak = 0;
  nextLp.xp = (nextLp.xp ?? 0) + task.xpReward;

  if (task.cashPay < 0) {
    next.money = Math.max(0, next.money + task.cashPay);
  } else {
    next.money += task.cashPay;
  }
  next.reputation = clamp100((next.reputation ?? 50) + task.respectDelta);
  next.stats.happiness = clamp100(next.stats.happiness + task.happinessDelta);
  if (task.smartsDelta) next.stats.smarts = clamp100(next.stats.smarts + task.smartsDelta);
  if (task.healthDelta) next.stats.health = clamp100(next.stats.health + task.healthDelta);

  const agePrefix = formatAgeLabel(next.age, next.months);
  let rankedUp = false;
  let newRankTitle: string | undefined;

  while (nextLp.rank < 5 && nextLp.xp >= (LIFE_PATH_RANK_XP[nextLp.rank] ?? 99999)) {
    nextLp.rank += 1;
    rankedUp = true;
    newRankTitle = def.ranks[nextLp.rank - 1];
    const newClothes = def.clothesByRank[nextLp.rank - 1];
    if (nextLp.clothesLabel && !nextLp.wardrobeSavedLabels.includes(nextLp.clothesLabel)) {
      nextLp.wardrobeSavedLabels.push(nextLp.clothesLabel);
    }
    nextLp.clothesLabel = newClothes;
    // Unlock higher-rank tasks while keeping already completed states
    const freshTasks = buildDailyTasksForPath(def, nextLp.rank);
    const doneSet = new Set(nextLp.dailyTasks.filter((t) => t.done).map((t) => t.id));
    nextLp.dailyTasks = freshTasks.map((t) => ({ ...t, done: doneSet.has(t.id) }));

    if (next.job) {
      next.job.title = `${def.occupationName} (${newRankTitle})`;
      next.job.promotions = nextLp.rank - 1;
    }

    next.logs.push({
      id: `log_lp_rankup_${nextLp.rank}_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 🌟 RANK UP! You are now Rank ${nextLp.rank}: ${newRankTitle} (${def.occupationName})! New attire: ${newClothes}.`,
      tone: 'milestone',
    });
  }

  const payLabel = task.cashPay > 0 ? `, +R${task.cashPay}` : task.cashPay < 0 ? `, R${task.cashPay}` : '';
  const msg = `${def.emoji} Completed "${task.label}" (+${task.xpReward} XP${payLabel}, +${task.respectDelta} Respect)`;
  next.logs.push({
    id: `log_lp_task_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${msg}`,
    tone: 'good',
  });
  next.lifePathState = nextLp;

  return { state: next, ok: true, rankedUp, newRankTitle, msg };
}

export function stepLifePathCycle<T extends LifePathHostState>(
  next: T,
  opts?: { allowMovieEvent?: boolean }
): T {
  const lp = ensureLifePathState(next);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (lp.cooldownSteps > 0) lp.cooldownSteps = Math.max(0, lp.cooldownSteps - 1);
  if (lp.gangHuntedDays > 0) {
    lp.gangHuntedDays = Math.max(0, lp.gangHuntedDays - 1);
    if (!next.prison?.inPrison && Math.random() < 0.65) {
      next.stats.health = clamp100(next.stats.health - 8);
      const lostCash = Math.min(next.money, 250);
      next.money -= lostCash;
      next.logs.push({
        id: `log_lp_gang_hunt_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: 🚨 Bra Vusi's boys spotted you! You dodged a corner ambush (-8 Health${lostCash > 0 ? `, dropped R${lostCash}` : ''}).`,
        tone: 'bad',
      });
    }
  }

  for (const k of Object.keys(lp.declinedPathCooldowns) as LifePathId[]) {
    const val = lp.declinedPathCooldowns[k] ?? 0;
    if (val <= 1) delete lp.declinedPathCooldowns[k];
    else lp.declinedPathCooldowns[k] = val - 1;
  }

  // Fade old job coworker contacts after 3 turns
  if (Array.isArray(next.contacts)) {
    next.contacts = next.contacts
      .map((c) =>
        typeof c.fadedTurnsRemaining === 'number'
          ? { ...c, fadedTurnsRemaining: c.fadedTurnsRemaining - 1 }
          : c
      )
      .filter((c) => c.fadedTurnsRemaining === undefined || c.fadedTurnsRemaining > 0);
  }

  if (lp.activePathId) {
    const def = getLifePathDef(lp.activePathId);
    if (def) {
      const doneCount = lp.dailyTasks.filter((t) => t.done).length;
      if (doneCount === 0 && lp.dailyTasks.length > 0) {
        lp.missedDaysStreak = (lp.missedDaysStreak ?? 0) + 1;
        if (lp.missedDaysStreak === 3) {
          lp.mentorWarning = `⚠️ ${def.mentorName}: "You missed 3 cycles in a row! Do your daily ${def.occupationName} tasks or lose rank!"`;
          next.logs.push({
            id: `log_lp_miss3_${Date.now()}`,
            age: next.age,
            months: next.months,
            text: `${agePrefix}: ${lp.mentorWarning}`,
            tone: 'bad',
          });
        } else if (lp.missedDaysStreak >= 5) {
          lp.missedDaysStreak = 0;
          if (lp.rank > 1) {
            lp.rank -= 1;
            lp.clothesLabel = def.clothesByRank[lp.rank - 1];
            if (next.job) next.job.title = `${def.occupationName} (${def.ranks[lp.rank - 1]})`;
            const dropMsg = `📉 DEMOTED! ${def.mentorName} dropped you to Rank ${lp.rank}: ${def.ranks[lp.rank - 1]} after 5 missed cycles.`;
            lp.mentorWarning = dropMsg;
            next.logs.push({
              id: `log_lp_demote_${Date.now()}`,
              age: next.age,
              months: next.months,
              text: `${agePrefix}: ${dropMsg}`,
              tone: 'bad',
            });
          }
        }
      } else if (doneCount > 0) {
        lp.missedDaysStreak = 0;
        lp.mentorWarning = null;
      }

      // Refresh tasks for next term/day
      lp.dailyTasks = buildDailyTasksForPath(def, lp.rank);

      // First family visit reaction after transformation
      if (!lp.familyFirstVisitShown) {
        lp.familyFirstVisitShown = true;
        next.logs.push({
          id: `log_lp_fam_visit_${Date.now()}`,
          age: next.age,
          months: next.months,
          text: `${agePrefix}: 🏠 First Family Visit Reaction — ${def.familyFirstVisitReaction}`,
          tone: 'milestone',
        });
      } else if (opts?.allowMovieEvent && !next.pendingPathMovieEvent && Math.random() < 0.28) {
        const unseen = PATH_MOVIE_EVENTS_5.filter((e) => !lp.completedMovieEventIds.includes(e.id));
        const pool = unseen.length > 0 ? unseen : PATH_MOVIE_EVENTS_5;
        const picked = pool[Math.floor(Math.random() * pool.length)];
        next.pendingPathMovieEvent = picked.id;
      }
    }
  } else {
    checkAndSpawnLifePathOffer(next);
  }

  next.lifePathState = lp;
  return next;
}

export function leaveLifePathViaMentor<T extends LifePathHostState>(
  prev: T
): { state: T; msg: string } {
  const lp = ensureLifePathState(prev);
  if (!lp.activePathId) return { state: prev, msg: 'You are not in a Life Path.' };
  const def = getLifePathDef(lp.activePathId);
  if (!def) return { state: prev, msg: 'Life Path missing.' };

  const next = structuredClone(prev);
  const nextLp = ensureLifePathState(next);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (def.leavePenaltyKey === 'gang_hunt') nextLp.gangHuntedDays = 7;
  if (def.leavePenaltyKey === 'lose_license') nextLp.lostMedicalLicense = true;

  nextLp.lastExpelledPathId = def.id;
  nextLp.activePathId = null;
  nextLp.rank = 1;
  nextLp.xp = 0;
  nextLp.dailyTasks = [];
  nextLp.ruleStrikes = 0;
  nextLp.missedDaysStreak = 0;
  nextLp.mentorWarning = null;
  nextLp.homeLocation = 'Parents House';
  nextLp.wakeUpTime = '07:00 AM';
  nextLp.clothesLabel = 'Civilian Street Clothes';
  nextLp.cooldownSteps = 2; // 7-day cooldown before next life path triggers

  next.lifePathState = nextLp;
  next.job = null;
  next.stats.happiness = clamp100(next.stats.happiness - 8);
  next.logs.push({
    id: `log_lp_leave_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🚪 Left ${def.occupationName} Life — ${def.leaveConsequenceSummary}`,
    tone: 'bad',
  });

  return { state: next, msg: def.leaveConsequenceSummary };
}

export function triggerLifePathMovieEvent<T extends LifePathHostState>(prev: T): T {
  const lp = ensureLifePathState(prev);
  if (!lp.activePathId) return prev;
  const next = structuredClone(prev);
  const unseen = PATH_MOVIE_EVENTS_5.filter((e) => !lp.completedMovieEventIds.includes(e.id));
  const pool = unseen.length > 0 ? unseen : PATH_MOVIE_EVENTS_5;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  next.pendingPathMovieEvent = picked.id;
  return next;
}

export function resolveLifePathMovieChoice<T extends LifePathHostState>(
  prev: T,
  eventId: PathMovieEventDef['id'],
  choiceIndex: number
): { state: T; outcome: string } {
  const lp = ensureLifePathState(prev);
  const def = getLifePathDef(lp.activePathId);
  const ev = PATH_MOVIE_EVENTS_5.find((e) => e.id === eventId);
  if (!ev || !def) return { state: prev, outcome: 'Event closed.' };
  const choice = ev.choices[choiceIndex] ?? ev.choices[0];

  const next = structuredClone(prev);
  const nextLp = ensureLifePathState(next);
  next.pendingPathMovieEvent = null;
  if (!nextLp.completedMovieEventIds.includes(eventId)) {
    nextLp.completedMovieEventIds.push(eventId);
  }

  nextLp.xp = Math.max(0, (nextLp.xp ?? 0) + choice.xpDelta);
  next.money = Math.max(0, next.money + choice.moneyDelta);
  next.reputation = clamp100((next.reputation ?? 50) + Math.round(choice.relDelta / 2));
  next.stats.happiness = clamp100(next.stats.happiness + choice.happinessDelta);

  const agePrefix = formatAgeLabel(next.age, next.months);
  while (nextLp.rank < 5 && nextLp.xp >= (LIFE_PATH_RANK_XP[nextLp.rank] ?? 99999)) {
    nextLp.rank += 1;
    nextLp.clothesLabel = def.clothesByRank[nextLp.rank - 1];
    if (next.job) {
      next.job.title = `${def.occupationName} (${def.ranks[nextLp.rank - 1]})`;
      next.job.promotions = nextLp.rank - 1;
    }
    next.logs.push({
      id: `log_lp_ev_rank_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 🌟 RANK UP! Promoted to ${def.ranks[nextLp.rank - 1]} (${def.occupationName})!`,
      tone: 'milestone',
    });
  }

  nextLp.dailyTasks = buildDailyTasksForPath(def, nextLp.rank);
  next.lifePathState = nextLp;

  next.logs.push({
    id: `log_lp_movie_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🎬 ${ev.title} — ${choice.outcome}`,
    tone: choice.xpDelta >= 0 ? 'good' : 'bad',
  });

  return { state: next, outcome: choice.outcome };
}

export function getOccupationNpcGreeting(
  sim: Pick<LifePathHostState, 'lifePathState'>,
  relation: string
): string | null {
  const lp = sim.lifePathState;
  if (lp?.activePathId) {
    const def = getLifePathDef(lp.activePathId);
    if (!def) return null;
    const relLow = relation.toLowerCase();
    if (relLow.includes('aunt') || relLow.includes('gogo') || relLow.includes('mama')) {
      return def.auntieGreeting;
    }
    return def.streetNpcReactions[0] ?? null;
  }
  if (lp?.lastExpelledPathId) {
    const oldDef = getLifePathDef(lp.lastExpelledPathId);
    if (oldDef) {
      return `Neighbours still whisper: "Aren't you the one who left ${oldDef.occupationName}?"`;
    }
  }
  return null;
}
