export type StorylineSlot = 'MAIN' | 'FAMILY' | 'SIDE';

export type StorylineCategory =
  | 'Crime / Underworld'
  | 'Fame / Entertainment'
  | 'Power / Politics'
  | 'Faith / Spiritual'
  | 'Sport'
  | 'Family / Tyler Perry Drama'
  | 'Business / Wealth'
  | 'Youth / Street / Wildcard';

export type StorylineActNumber = 1 | 2 | 3 | 4;

export interface StorylineMeterDef {
  key: string;
  label: string;
  initial: number;
  tone: 'danger' | 'warn' | 'good' | 'gold';
}

export interface StorylineChoiceDef {
  id: string;
  label: string;
  outcomeText: string;
  tone: 'good' | 'bad' | 'normal' | 'milestone';
  meterDeltas?: Record<string, number>;
  moneyDelta?: number;
  healthDelta?: number;
  happinessDelta?: number;
  smartsDelta?: number;
  looksDelta?: number;
  streetCredDelta?: number;
  respectDelta?: number;
  mentorRelDelta?: number;
  npcRelDelta?: number;
  endsWith?: 'crown' | 'fall' | 'prison';
  prisonCharge?: string;
  prisonYears?: number;
}

export interface StorylineChapterDef {
  id: string;
  act: StorylineActNumber;
  chapterNumber: number; // 1..6 inside the act
  title: string;
  sceneText: string;
  choices: StorylineChoiceDef[];
}

export interface StorylineNpcBlueprint {
  name: string;
  role: string;
  relation: string;
  gender: 'Male' | 'Female';
  personality: 'Warm' | 'Strict' | 'Street Smart' | 'Kind' | 'Bold' | 'Dramatic' | 'Wild';
  line: string;
}

export type StorylineTriggerKind =
  | 'crime'
  | 'street_hustle'
  | 'drama_kid'
  | 'prison'
  | 'fame_music'
  | 'fame_acting'
  | 'fame_social'
  | 'fame_comedy'
  | 'politics_civic'
  | 'politics_power'
  | 'faith_church'
  | 'faith_ancestors'
  | 'faith_monk'
  | 'sport_diski'
  | 'sport_general'
  | 'family_drama'
  | 'family_marriage'
  | 'family_wealth'
  | 'family_struggle'
  | 'business_hustle'
  | 'business_wealth'
  | 'school_rebel'
  | 'school_nerd'
  | 'wildcard';

export interface StorylineTriggerSpec {
  kind: StorylineTriggerKind;
  minAge: number;
  maxAge?: number;
  hint: string;
  minCrimes?: number;
  minChurch?: number;
  minHomeless?: number;
  minFame?: number;
  minMoney?: number;
  maxMoney?: number;
  minSmarts?: number;
  minSoccer?: number;
  minTraining?: number;
  minSongs?: number;
  minStreetCred?: number;
  requiresPartner?: boolean;
  requiresMarried?: boolean;
  requiresKids?: number;
  requiresPrison?: boolean;
  requiresJobSector?: string;
}

export interface StorylineDef {
  id: string;
  number: number; // 1..200
  name: string;
  emoji: string;
  slotType: StorylineSlot;
  category: StorylineCategory;
  lifestyleLabel: string;
  accentColor: 'red' | 'amber' | 'purple' | 'emerald' | 'cyan' | 'pink' | 'blue' | 'orange';
  trigger: StorylineTriggerSpec;
  triggerIntro: string;
  goalSummary: string;
  meters: [StorylineMeterDef, StorylineMeterDef] | [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef];
  mentorNpc: StorylineNpcBlueprint;
  rivalNpc: StorylineNpcBlueprint;
  allyNpc: StorylineNpcBlueprint;
  linkedJobIds?: string[];
  leavePenalty: {
    warningText: string;
    resultText: string;
    moneyPenalty?: number;
    happinessDelta: number;
    respectDelta?: number;
    heatDelta?: number;
  };
  endingCrown: {
    title: string;
    summary: string;
    moneyBonus: number;
    respectBonus: number;
  };
  endingFall: {
    title: string;
    summary: string;
    moneyPenalty: number;
    happinessPenalty: number;
  };
  acts: {
    1: { title: string; chapters: StorylineChapterDef[] };
    2: { title: string; chapters: StorylineChapterDef[] };
    3: { title: string; chapters: StorylineChapterDef[] };
    4: { title: string; chapters: StorylineChapterDef[] };
  };
}

export interface ActiveStorylineInstance {
  storylineId: string;
  number: number;
  name: string;
  slotType: StorylineSlot;
  category: StorylineCategory;
  lifestyleLabel: string;
  act: StorylineActNumber; // 1..4
  chapterIndex: number; // 0..5 inside current act
  meters: Record<string, number>;
  startedAge: number;
  startedMonths: number;
  npcIds: {
    mentorId?: string;
    rivalId?: string;
    allyId?: string;
  };
  completedChapters: number;
  lastBeatAgeMonths: number;
  triggerReason: string;
  lastChoiceSummary?: string;
  stageMemoryNotes?: string[];
}

export interface CompletedStorylineRecord {
  id: string;
  number: number;
  name: string;
  slotType: StorylineSlot;
  category: StorylineCategory;
  endingType: 'crown' | 'fall' | 'left';
  endingTitle: string;
  completedAge: number;
}

export interface PendingStorylineTrigger {
  storylineId: string;
  triggerReason: string;
}

export interface PendingStorylineBeat {
  slotType: StorylineSlot;
  storylineId: string;
  act: StorylineActNumber;
  chapterIndex: number;
}

export const ACT_TITLES: Record<StorylineActNumber, string> = {
  1: 'Act 1: The Entry',
  2: 'Act 2: The Rise',
  3: 'Act 3: The Test',
  4: 'Act 4: The Fall or The Crown',
};

/**
 * Job IDs in Career & Jobs that represent Storyline Lives (marked with 🎬).
 * Normal jobs (Cashier, Teacher, Nurse, Security, Driver, Cleaner, Clerk, etc.) do NOT have storylines.
 */
export const STORYLINE_CAREER_JOB_MAP: Record<string, { storylineNumber: number; hint: string }> = {
  // Crime / Underworld
  street_hustler_boss: { storylineNumber: 1, hint: 'Triggered by pulling street hustles & building street cred' },
  street_pickpocket: { storylineNumber: 2, hint: 'Triggered by pickpocketing & street petty crimes' },
  dealer: { storylineNumber: 3, hint: 'Triggered by dealing on corners & hustling' },
  weed_dealer: { storylineNumber: 4, hint: 'Triggered by corner drug hustles' },
  car_thief: { storylineNumber: 8, hint: 'Triggered by vehicle hijacking & chop-shop runs' },
  house_robber: { storylineNumber: 14, hint: 'Triggered by burglaries & high-heat thefts' },
  tik_dealer: { storylineNumber: 5, hint: 'Triggered by hard drug trade & street cred' },
  smuggler_runner: { storylineNumber: 6, hint: 'Triggered by smuggling & cartel runs' },
  cocaine_dealer: { storylineNumber: 7, hint: 'Triggered by VIP drug networking & high cash crimes' },
  syndicate_enforcer: { storylineNumber: 10, hint: 'Triggered by fighting & gang street violence' },
  cartel_supplier: { storylineNumber: 7, hint: 'Triggered by bulk syndicate smuggling' },
  hitman: { storylineNumber: 13, hint: 'Triggered by extreme street violence & underworld feuds' },
  atm_bomber: { storylineNumber: 15, hint: 'Triggered by heavy heists & extreme street cred' },
  heist_planner: { storylineNumber: 12, hint: 'Triggered by masterminding crimes & high smarts' },
  gang_boss: { storylineNumber: 11, hint: 'Triggered by deep underworld crew loyalty & street cred' },
  // Fame / Entertainment
  soap_actor: { storylineNumber: 35, hint: 'Triggered by acting/drama lifestyle & high looks' },
  tv_presenter: { storylineNumber: 34, hint: 'Triggered by fame, charm & nightlife presence' },
  film_lead: { storylineNumber: 34, hint: 'Triggered by screen fame & entertainment reputation' },
  fashion_model: { storylineNumber: 41, hint: 'Triggered by high looks & glamorous lifestyle' },
  film_director: { storylineNumber: 58, hint: 'Triggered by creative entertainment & smarts' },
  scriptwriter: { storylineNumber: 52, hint: 'Triggered by writing scripts, smarts & TV storytelling' },
  amapiano_artist: { storylineNumber: 31, hint: 'Triggered by recording songs & performing gigs' },
  club_dj: { storylineNumber: 39, hint: 'Triggered by nightlife, DJ culture & gigs' },
  music_producer: { storylineNumber: 40, hint: 'Triggered by studio sessions & music fame' },
  gospel_singer: { storylineNumber: 33, hint: 'Triggered by church singing & music passion' },
  influencer: { storylineNumber: 36, hint: 'Triggered by social media hustle & TikTok clout' },
  // Power / Politics
  ward_councillor: { storylineNumber: 61, hint: 'Triggered by civic activism & community action' },
  municipal_speaker: { storylineNumber: 62, hint: 'Triggered by local politics & civic ambition' },
  executive_mayor: { storylineNumber: 62, hint: 'Triggered by civic leadership & metro influence' },
  mec_provincial: { storylineNumber: 63, hint: 'Triggered by provincial political rise' },
  cabinet_minister: { storylineNumber: 64, hint: 'Triggered by national governance & power' },
  president_republic: { storylineNumber: 64, hint: 'Triggered by reaching supreme political ambition' },
  // Sport
  rugby_player: { storylineNumber: 117, hint: 'Triggered by athletic training & physical discipline' },
  cricket_pro: { storylineNumber: 121, hint: 'Triggered by elite sports training & focus' },
  soccer_player: { storylineNumber: 112, hint: 'Triggered by street diski goals & heavy training' },
  // Business / Wealth
  corporate_ceo: { storylineNumber: 169, hint: 'Triggered by high wealth, smarts & boardroom ambition' },
  investment_banker: { storylineNumber: 168, hint: 'Triggered by big finance & high smarts' },
  chief_economist: { storylineNumber: 170, hint: 'Triggered by elite economics & national ambition' },
};

export function isStorylineCareerJob(jobId: string): boolean {
  return Boolean(STORYLINE_CAREER_JOB_MAP[jobId]);
}
