export type CopType = 'bribable' | 'strict' | 'greedy';

export interface CopEncounterState {
  id: string;
  reason: string;
  officerName: string;
  copType: CopType;
  greedyBribeAmount: number;
  wantedLocked: boolean;
  isCorrupt: boolean;
  isRaidWarning: boolean;
  bribeCountThisOfficer: number;
  isMurderCharge?: boolean;
  resolvedOutcome?: 'escaped' | 'bribed' | 'begged' | 'fought_win' | 'arrested' | 'friend_saved';
  resolvedText?: string;
}

export type CourtLawyerTier = 'good' | 'cheap' | 'none' | 'guilty';

export interface CourtCaseState {
  id: string;
  charge: string;
  judgeName: string;
  prosecutorName: string;
  lawyerTier: CourtLawyerTier | null;
  lawyerCost: number;
  baseWinChance: number; // percentage
  questionIndex: number; // 0..3
  answers: string[];
  scoreAdjust: number;
  verdict?: 'guilty' | 'not_guilty';
  sentenceYears?: number;
  isLifeSentence?: boolean;
  verdictText?: string;
  isMurderCharge?: boolean;
}

export type PrisonFacilityName = 'Pollsmoor' | 'Kgosi Mampuru';
export type PrisonSecurityLevel = 'MINIMUM' | 'MEDIUM' | 'MAXIMUM';
export type PrisonGangId = 'Numbers Gang' | 'Americans';
export type EscapeMethodId = 'climb_fence' | 'dig_tunnel' | 'bribe_warder' | 'laundry_truck';

export interface PrisonInmate {
  id: 'big_joe' | 'small_thabo' | 'prison_boss';
  name: 'Big Joe' | 'Small Thabo' | 'Prison Boss';
  crime: string;
  personality: string;
  danger: 'LOW' | 'HIGH' | 'VERY HIGH';
  relation: number; // 0-100
  status: 'Neutral' | 'Friend' | 'Enemy' | 'Protector';
  quote: string;
}

export interface PrisonParoleHearingPrompt {
  yearNumber: number;
  odds: number;
}

export interface PrisonBigJoePrompt {
  message: string;
}

export interface PrisonBossJobPrompt {
  id: string;
  title: string;
  description: string;
}

export interface PrisonGangOrderPrompt {
  rivalGang: string;
  description: string;
}

export type PrisonJobId = 'Kitchen' | 'Laundry' | 'Clean Toilets' | 'Library' | 'Garden';

export interface PrisonJobDef {
  id: PrisonJobId;
  title: string;
  commissaryPay: number;
  behaviourDelta: number;
  smartsDelta: number;
  healthDelta: number;
  subtitle: string;
}

export interface PrisonCatalogItemDef {
  id: string;
  name: string;
  price: number;
  kind: 'asset' | 'tool';
  emoji: string;
  risky?: boolean;
  description: string;
}

export interface PrisonRelationshipPerson {
  id:
    | 'mom_visiting'
    | 'dad_visiting'
    | 'small_thabo'
    | 'big_joe'
    | 'warder_van_der_merwe'
    | 'prison_pastor'
    | 'lawyer_parole'
    | 'prison_nurse';
  name: string;
  role: string;
  status: string;
  relation: number;
  emoji: string;
}

export interface PrisonState {
  inPrison: boolean;
  facilityName?: PrisonFacilityName;
  securityLevel?: PrisonSecurityLevel;
  isLifeSentence?: boolean;
  charge: string;
  sentenceYears: number;
  yearsLeft: number;
  sentenceMonths: number;
  monthsServed: number;
  conduct: number; // Good Behaviour 0-100
  respect: number; // 0-100
  fear: number; // 0-100
  strength?: number; // 0-100
  commissaryMoney?: number; // Commissary funds inside prison
  prisonEducation?: 'None' | 'Prison GED' | 'Prison Degree';
  studyCredits?: number;
  hospitalMonthsLeft?: number;
  solitaryMonthsLeft?: number;
  lastParoleYearChecked?: number;
  pendingParoleHearing?: PrisonParoleHearingPrompt | null;
  pendingBigJoeEvent?: PrisonBigJoePrompt | null;
  pendingBossJob?: PrisonBossJobPrompt | null;
  pendingGangOrder?: PrisonGangOrderPrompt | null;
  inmates?: PrisonInmate[];
  staySolo?: boolean;
  bailAmount: number;
  didPrisonCourse: boolean;
  completedRehab: boolean;
  cellmateName: string;
  cellmateRespect: number;
  prisonBossName?: string;
  warderName?: string;
  prisonGang: string | null;
  hasProtection: boolean;
  tattoos: string[];
  jobsDone: number;
  riotsJoined: number;
  lastEventText?: string;
  // PRISON MODE + ESCAPE TRIAL-AND-ERROR FIELDS
  prisonJob?: PrisonJobId | null;
  jobSuspensionShifts?: number;
  tools?: string[];
  prisonAssets?: string[];
  knowledge?: string[];
  escapeAttemptsCount?: number;
  tunnelDaysProgress?: number;
  gangStorylineFailed?: boolean;
  prisonRelationships?: PrisonRelationshipPerson[];
}

const SAPS_OFFICERS = [
  'Constable Dlamini',
  'Sergeant Van Wyk',
  'Inspector Mthembu',
  'Officer Naidoo',
  'Warrant Officer Khumalo',
  'Constable Hendricks',
];

const SA_JUDGES = [
  'Judge Thokozile Masipa',
  'Magistrate Pieter Pretorius',
  'Judge Nkosinathi Mdluli',
  'Magistrate Fatima Jacobs',
];

const SA_PROSECUTORS = [
  'Adv. Gerrie Nel',
  'State Adv. Bongiwe Zulu',
  'Prosecutor Riaan Botha',
  'Adv. Priya Govender',
];

const CELLMATE_NAMES = [
  'Small Thabo',
  'Bheki "Tank" Ndlovu',
  'Jabu "Two-Key" Mokoena',
  'Gavin "Gats" Hendricks',
  'Tshepo "Ghost" Mahlangu',
];

const PRISON_BOSS_NAMES = [
  'Prison Boss "Die Nommer"',
  'General "28s" Khumalo',
  'Bra Zakes "Sabela"',
];

const PRISON_WARDER_NAMES = [
  'Warder Nkosi',
  'Warder Van Der Merwe',
  'Warder Abrahams',
];

export const PRISON_FACILITIES: PrisonFacilityName[] = ['Pollsmoor', 'Kgosi Mampuru'];

export const SA_PRISON_SLANG_QUOTES: string[] = [
  '"Checka laaitie, in here the Nommer runs the block. Sabela straight or keep your head down!"',
  '"Mabula on your plate, stay sharp during yard check — don’t let nobody vat your tray!"',
  '"Warder locked the iron gates: Stand by your Nommer, Sabela loud when roll call hits!"',
  '"Small Thabo whispered: Checka Big Joe in the canteen — stay sharp or pay protection!"',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function createDefaultPrisonInmates(): PrisonInmate[] {
  return [
    {
      id: 'big_joe',
      name: 'Big Joe',
      crime: 'Murder',
      personality: 'Aggressive + Strong',
      danger: 'HIGH',
      relation: 25,
      status: 'Neutral',
      quote: '"New fish, give me your food or I beat you."',
    },
    {
      id: 'small_thabo',
      name: 'Small Thabo',
      crime: 'Theft',
      personality: 'Funny + Sneaky',
      danger: 'LOW',
      relation: 52,
      status: 'Neutral',
      quote: '"Aweh chommie! Watch Big Joe — I know how to smuggle smokes past Warder Nkosi."',
    },
    {
      id: 'prison_boss',
      name: 'Prison Boss',
      crime: 'Gang',
      personality: 'Powerful + Calm',
      danger: 'VERY HIGH',
      relation: 38,
      status: 'Neutral',
      quote: '"Respect the yard, do what I ask, and nobody lays a finger on you."',
    },
  ];
}

export function formatPrisonSentenceLeft(prison: PrisonState): string {
  if (prison.isLifeSentence) {
    return 'Life';
  }
  const monthsLeft = Math.max(0, prison.sentenceMonths - prison.monthsServed);
  if (monthsLeft <= 0) return '0 Months';
  const yrs = Math.floor(monthsLeft / 12);
  const mos = monthsLeft % 12;
  if (yrs > 0 && mos > 0) return `${yrs} Yr${yrs > 1 ? 's' : ''}, ${mos} Mo`;
  if (yrs > 0) return `${yrs} Year${yrs > 1 ? 's' : ''}`;
  return `${mos} Month${mos > 1 ? 's' : ''}`;
}

export const PRISON_JOBS_CATALOG: PrisonJobDef[] = [
  {
    id: 'Kitchen',
    title: 'Kitchen',
    commissaryPay: 50,
    behaviourDelta: 8,
    smartsDelta: 0,
    healthDelta: 0,
    subtitle: '+R50 Commissary, Behaviour +8',
  },
  {
    id: 'Laundry',
    title: 'Laundry',
    commissaryPay: 50,
    behaviourDelta: 4,
    smartsDelta: 0,
    healthDelta: 0,
    subtitle: '+R50 Commissary · Key for Tunnel / Truck Escape',
  },
  {
    id: 'Clean Toilets',
    title: 'Clean Toilets',
    commissaryPay: 30,
    behaviourDelta: 5,
    smartsDelta: 0,
    healthDelta: -1,
    subtitle: '+R30 Commissary · Behaviour +5',
  },
  {
    id: 'Library',
    title: 'Library',
    commissaryPay: 40,
    behaviourDelta: 4,
    smartsDelta: 5,
    healthDelta: 0,
    subtitle: '+R40 Commissary, Smarts +5',
  },
  {
    id: 'Garden',
    title: 'Garden',
    commissaryPay: 40,
    behaviourDelta: 4,
    smartsDelta: 0,
    healthDelta: 5,
    subtitle: '+R40 Commissary, Health +5',
  },
];

export const PRISON_COMMISSARY_CATALOG: PrisonCatalogItemDef[] = [
  // Prison Assets
  { id: 'toothbrush', name: 'Toothbrush', price: 20, kind: 'asset', emoji: '🪥', description: 'Keep hygiene clean behind bars' },
  { id: 'soap', name: 'Soap', price: 15, kind: 'asset', emoji: '🧼', description: 'Basic cell block shower bar' },
  { id: 'extra_blanket', name: 'Extra Blanket', price: 100, kind: 'asset', emoji: '🛏️', description: 'Stay warm on cold Cape winter nights (+Health)' },
  { id: 'radio', name: 'Radio', price: 300, kind: 'asset', emoji: '📻', description: 'Listen to Metro FM & PSL updates (+Happiness)' },
  { id: 'extra_food', name: 'Extra Food', price: 50, kind: 'asset', emoji: '🍗', description: 'Tinned beef & chakalaka (+Health)' },
  { id: 'bible', name: 'Bible', price: 50, kind: 'asset', emoji: '📖', description: 'Peace and spiritual strength (+Behaviour)' },
  // Escape Tools (Trial-and-Error)
  { id: 'spoon', name: 'Spoon', price: 20, kind: 'tool', emoji: '🥄', description: 'Essential digging tool (risky during cell searches)' },
  { id: 'civilian_clothes', name: 'Civilian Clothes', price: 500, kind: 'tool', emoji: '👕', description: 'Needed for Fence Climb & Laundry Truck escape' },
  { id: 'wire_cutter', name: 'Wire Cutter', price: 800, kind: 'tool', emoji: '✂️', description: 'Cuts Pollsmoor north perimeter fence' },
  { id: 'smuggled_phone', name: 'Smuggled Phone', price: 1000, kind: 'tool', emoji: '📱', risky: true, description: 'RISKY contraband — helps coordinate outside escape' },
  { id: 'fake_id', name: 'Fake ID', price: 1500, kind: 'tool', emoji: '🪪', description: 'Helps slip past post-escape roadblocks' },
  { id: 'bribe_money', name: 'Bribe Money', price: 2000, kind: 'tool', emoji: '💵', description: 'R2,000 cash envelope to bribe a corrupt warder' },
];

export function createDefaultPrisonRelationships(): PrisonRelationshipPerson[] {
  return [
    { id: 'mom_visiting', name: 'Mom', role: 'Visiting Family', status: 'Visiting', relation: 75, emoji: '👩🏾' },
    { id: 'dad_visiting', name: 'Dad', role: 'Visiting Family', status: 'Visiting', relation: 68, emoji: '👨🏾' },
    { id: 'small_thabo', name: 'Cellmate Small Thabo', role: 'Cellmate', status: 'Neutral', relation: 55, emoji: '🧑🏾' },
    { id: 'big_joe', name: 'Big Joe', role: 'Prison Boss · Bully', status: 'Bully', relation: 20, emoji: '😤' },
    { id: 'warder_van_der_merwe', name: 'Warder Van Der Merwe', role: 'Head Warder', status: 'Enemy', relation: 15, emoji: '👮🏻' },
    { id: 'prison_pastor', name: 'Prison Pastor', role: 'Chaplain', status: 'Support', relation: 60, emoji: '⛪' },
    { id: 'lawyer_parole', name: 'Adv. Nkosi (Lawyer)', role: 'Parole Counsel', status: 'Parole', relation: 50, emoji: '⚖️' },
    { id: 'prison_nurse', name: 'Prison Nurse', role: 'Clinic Sister', status: 'Care', relation: 58, emoji: '🩺' },
  ];
}

export function ensurePrisonDetails(p: PrisonState): PrisonState {
  if (!p.facilityName) {
    p.facilityName = p.sentenceYears >= 10 || p.isLifeSentence ? 'Pollsmoor' : 'Kgosi Mampuru';
  }
  if (!p.securityLevel) {
    p.securityLevel =
      p.isLifeSentence || p.sentenceYears >= 10
        ? 'MAXIMUM'
        : p.sentenceYears >= 5
        ? 'MEDIUM'
        : 'MINIMUM';
  }
  if (typeof p.commissaryMoney !== 'number') {
    p.commissaryMoney = 100;
  }
  if (typeof p.strength !== 'number') {
    p.strength = 45;
  }
  if (!p.prisonEducation) {
    p.prisonEducation = p.didPrisonCourse ? 'Prison GED' : 'None';
  }
  if (typeof p.studyCredits !== 'number') {
    p.studyCredits = p.didPrisonCourse ? 2 : 0;
  }
  if (typeof p.hospitalMonthsLeft !== 'number') p.hospitalMonthsLeft = 0;
  if (typeof p.solitaryMonthsLeft !== 'number') p.solitaryMonthsLeft = 0;
  if (typeof p.lastParoleYearChecked !== 'number') {
    p.lastParoleYearChecked = Math.floor((p.monthsServed ?? 0) / 12);
  }
  if (!Array.isArray(p.inmates) || p.inmates.length === 0) {
    p.inmates = createDefaultPrisonInmates();
  }
  if (!Array.isArray(p.tools)) p.tools = [];
  if (!Array.isArray(p.prisonAssets)) p.prisonAssets = ['Toothbrush', 'Soap', 'Orange Uniform'];
  if (!Array.isArray(p.knowledge)) p.knowledge = [];
  if (typeof p.escapeAttemptsCount !== 'number') p.escapeAttemptsCount = 0;
  if (typeof p.tunnelDaysProgress !== 'number') p.tunnelDaysProgress = (p.monthsServed ?? 0) * 15;
  if (typeof p.jobSuspensionShifts !== 'number') p.jobSuspensionShifts = 0;
  if ((p.sentenceMonths >= 300 || p.isLifeSentence) && !p.gangStorylineFailed) {
    p.gangStorylineFailed = true;
  }
  if (!Array.isArray(p.prisonRelationships) || p.prisonRelationships.length === 0) {
    p.prisonRelationships = createDefaultPrisonRelationships();
  }
  return p;
}

export function createCopEncounter(
  reason: string,
  hasPoliceFriend: boolean,
  murderCount = 0,
  isMurderCharge = false
): CopEncounterState {
  const officerName =
    hasPoliceFriend && murderCount <= 3 && Math.random() < 0.55
      ? 'Officer "Baba" Sithole (Your Friend)'
      : pick(SAPS_OFFICERS);
  const isRaidWarning = officerName.includes('Baba');

  // 60% Bribable, 25% Strict, 15% Corrupt but Greedy (R20,000+)
  const roll = Math.random();
  let copType: CopType = roll < 0.6 ? 'bribable' : roll < 0.85 ? 'strict' : 'greedy';
  if (isRaidWarning) copType = 'bribable';

  const greedyBribeAmount = [20000, 25000, 30000][Math.floor(Math.random() * 3)];

  return {
    id: `cop_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    reason,
    officerName,
    copType,
    greedyBribeAmount,
    wantedLocked: murderCount > 3,
    isCorrupt: copType !== 'strict',
    isRaidWarning,
    bribeCountThisOfficer: 0,
    isMurderCharge,
  };
}

export function createCourtCase(
  charge: string,
  isMurderCharge = false
): CourtCaseState {
  return {
    id: `court_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    charge,
    judgeName: pick(SA_JUDGES),
    prosecutorName: pick(SA_PROSECUTORS),
    lawyerTier: null,
    lawyerCost: 0,
    baseWinChance: 15,
    questionIndex: 0,
    answers: [],
    scoreAdjust: 0,
    isMurderCharge,
  };
}

export function createPrisonSentence(
  charge: string,
  years?: number,
  isLifeSentence = false
): PrisonState {
  const sentenceYears = isLifeSentence ? 25 : (years ?? pick([2, 5, 10]));
  const sentenceMonths = sentenceYears * 12;
  const facilityName: PrisonFacilityName =
    isLifeSentence || sentenceYears >= 10 || /murder|heist|gang|syndicate/i.test(charge)
      ? 'Pollsmoor'
      : pick(PRISON_FACILITIES);
  const securityLevel: PrisonSecurityLevel =
    isLifeSentence || sentenceYears >= 10 || /murder|rob|kill|drug|heist|weapon/i.test(charge)
      ? 'MAXIMUM'
      : sentenceYears >= 5
      ? 'MEDIUM'
      : 'MINIMUM';
  const cellmateName = pick(CELLMATE_NAMES);
  const prisonBossName = pick(PRISON_BOSS_NAMES);
  const warderName = pick(PRISON_WARDER_NAMES);
  const sentenceDisplay = isLifeSentence ? 'Life' : `${sentenceYears} Years`;

  return {
    inPrison: true,
    facilityName,
    securityLevel,
    isLifeSentence,
    charge,
    sentenceYears,
    yearsLeft: sentenceYears,
    sentenceMonths,
    monthsServed: 0,
    conduct: 60,
    respect: 25,
    fear: 15,
    strength: 45,
    commissaryMoney: 100,
    prisonEducation: 'None',
    studyCredits: 0,
    hospitalMonthsLeft: 0,
    solitaryMonthsLeft: 0,
    lastParoleYearChecked: 0,
    pendingParoleHearing: null,
    pendingBigJoeEvent: null,
    pendingBossJob: null,
    pendingGangOrder: null,
    inmates: createDefaultPrisonInmates(),
    staySolo: false,
    bailAmount: Math.max(2500, sentenceYears * 1000),
    didPrisonCourse: false,
    completedRehab: false,
    cellmateName,
    cellmateRespect: 50,
    prisonBossName,
    warderName,
    prisonGang: null,
    hasProtection: false,
    tattoos: [],
    jobsDone: 0,
    riotsJoined: 0,
    prisonJob: null,
    jobSuspensionShifts: 0,
    tools: [],
    prisonAssets: ['Toothbrush', 'Soap', 'Orange Uniform'],
    knowledge: [],
    escapeAttemptsCount: 0,
    tunnelDaysProgress: 0,
    gangStorylineFailed: isLifeSentence || sentenceMonths >= 300,
    prisonRelationships: createDefaultPrisonRelationships(),
    lastEventText: `Booked into ${facilityName} (${securityLevel} Security · ${sentenceDisplay} for ${charge}). ${warderName} locked the gate behind you.`,
  };
}
