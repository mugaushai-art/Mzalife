export type SocietyCategoryId =
  | 'CHILDHOOD'
  | 'FAMILY'
  | 'FRIENDSHIP'
  | 'DATING'
  | 'MARRIAGE'
  | 'PARENTING'
  | 'SCHOOL'
  | 'HIGHER_EDUCATION'
  | 'EMPLOYMENT'
  | 'BUSINESS'
  | 'BANKING'
  | 'INVESTING'
  | 'HOUSING'
  | 'TRANSPORT'
  | 'PHYSICAL_HEALTH'
  | 'MENTAL_WELLBEING'
  | 'GROOMING'
  | 'FOOD'
  | 'SHOPPING'
  | 'DIGITAL_LIFE'
  | 'TECHNOLOGY_CAREERS'
  | 'MUSIC_AND_ARTS'
  | 'SPORTS'
  | 'LEISURE'
  | 'GAMBLING_SIMULATION'
  | 'CRIME_AND_CONSEQUENCES'
  | 'JUSTICE_CAREERS'
  | 'GOVERNMENT_AND_POLITICS'
  | 'CIVIC_SERVICES'
  | 'COMMUNITY'
  | 'CULTURE_AND_SPIRITUALITY'
  | 'TRAVEL'
  | 'AGRICULTURE'
  | 'ENVIRONMENT'
  | 'PETS'
  | 'SCIENCE_AND_LEARNING'
  | 'EMERGENCIES'
  | 'LIFE_ADMINISTRATION'
  | 'RETIREMENT_AND_LEGACY'
  | 'HOSPITALITY_AND_SERVICES'
  | 'NPC_SOCIETY';

export interface SocietyCategoryMeta {
  id: SocietyCategoryId;
  label: string;
  emoji: string;
  group: 'People & Life' | 'Education & Career' | 'Economy & Assets' | 'Health & Lifestyle' | 'Society & World';
  summary: string;
}

export const SOCIETY_CATEGORIES: SocietyCategoryMeta[] = [
  { id: 'CHILDHOOD', label: 'Childhood', emoji: '🧸', group: 'People & Life', summary: 'Milestones, play, early learning, and primary years (Ages 0–12).' },
  { id: 'FAMILY', label: 'Family', emoji: '👨‍👩‍👧‍👦', group: 'People & Life', summary: 'Parents, siblings, elders, reunions, support, and household bonds.' },
  { id: 'FRIENDSHIP', label: 'Friendship', emoji: '🤝', group: 'People & Life', summary: 'Making friends, loyalty, secrets, hangouts, and boundaries.' },
  { id: 'DATING', label: 'Dating', emoji: '💘', group: 'People & Life', summary: 'Matches, dates, boundaries, consent, exclusivity, and breakups.' },
  { id: 'MARRIAGE', label: 'Marriage', emoji: '💍', group: 'People & Life', summary: 'Lobola, customary & civil weddings, joint finances, and divorce.' },
  { id: 'PARENTING', label: 'Parenting', emoji: '👶', group: 'People & Life', summary: 'Family planning, raising kids, school support, and grandparenthood.' },
  { id: 'NPC_SOCIETY', label: 'Community', emoji: '🗣️', group: 'People & Life', summary: 'Meaningful conversations, shared memories, referrals, and ventures with people you know.' },

  { id: 'SCHOOL', label: 'School', emoji: '🎒', group: 'Education & Career', summary: 'Classroom work, matric prep, extramurals, and school governance.' },
  { id: 'HIGHER_EDUCATION', label: 'Higher Education', emoji: '🎓', group: 'Education & Career', summary: 'University, TVET, NSFAS, bursaries, research, and graduation.' },
  { id: 'EMPLOYMENT', label: 'Employment', emoji: '💼', group: 'Education & Career', summary: 'CVs, interviews, workplace growth, unions, and UIF.' },
  { id: 'BUSINESS', label: 'Business', emoji: '🏪', group: 'Education & Career', summary: 'CIPC registration, suppliers, tenders, payroll, and scaling.' },
  { id: 'TECHNOLOGY_CAREERS', label: 'Technology Careers', emoji: '💻', group: 'Education & Career', summary: 'Coding, cloud deploys, security audits, AI models, and tech demos.' },
  { id: 'MUSIC_AND_ARTS', label: 'Music and Arts', emoji: '🎤', group: 'Education & Career', summary: 'Instruments, studio tracks, gigs, film, poetry, and visual arts.' },
  { id: 'JUSTICE_CAREERS', label: 'Justice Careers', emoji: '⚖️', group: 'Education & Career', summary: 'SAPS, forensics, prosecution, corrections, and legal practice.' },
  { id: 'HOSPITALITY_AND_SERVICES', label: 'Hospitality & Services', emoji: '🍽️', group: 'Education & Career', summary: 'Restaurants, hotels, retail, security, and certified artisan trades.' },
  { id: 'SCIENCE_AND_LEARNING', label: 'Science & Learning', emoji: '🔬', group: 'Education & Career', summary: 'SA languages, STEM subjects, research papers, and workshops.' },

  { id: 'BANKING', label: 'Banking', emoji: '🏦', group: 'Economy & Assets', summary: 'ZAR accounts, debit orders, budgets, credit, and debt counselling.' },
  { id: 'INVESTING', label: 'Investing', emoji: '📈', group: 'Economy & Assets', summary: 'JSE shares, ETFs, retail bonds, TFSA, and retirement annuities.' },
  { id: 'HOUSING', label: 'Housing', emoji: '🏠', group: 'Economy & Assets', summary: 'Leases, home loans, solar/water upgrades, rates, and downsizing.' },
  { id: 'TRANSPORT', label: 'Transport', emoji: '🚗', group: 'Economy & Assets', summary: 'Licences, minibus taxis, Gautrain, car ownership, and flights.' },
  { id: 'SHOPPING', label: 'Shopping', emoji: '🛍️', group: 'Economy & Assets', summary: 'Spaza shops, malls, consumer rights, vouchers, and parcels.' },
  { id: 'LIFE_ADMINISTRATION', label: 'Life Administration', emoji: '🗂️', group: 'Economy & Assets', summary: 'Budgets, insurance, wills, document backups, and schedules.' },
  { id: 'RETIREMENT_AND_LEGACY', label: 'Retirement & Legacy', emoji: '🌅', group: 'Economy & Assets', summary: 'Pensions, older persons grants, memoirs, succession, and estates.' },

  { id: 'PHYSICAL_HEALTH', label: 'Physical Health', emoji: '🩺', group: 'Health & Lifestyle', summary: 'Simulated clinic visits, dental, fitness, nutrition, and sleep.' },
  { id: 'MENTAL_WELLBEING', label: 'Mental Wellbeing', emoji: '🧠', group: 'Health & Lifestyle', summary: 'Mindfulness, counselling, boundaries, grief support, and rest.' },
  { id: 'GROOMING', label: 'Grooming', emoji: '💈', group: 'Health & Lifestyle', summary: 'Haircare, braids, skincare, tailoring, and outfits.' },
  { id: 'FOOD', label: 'Food', emoji: '🍖', group: 'Health & Lifestyle', summary: 'Braai, pap, chakalaka, kota, bunny chow, and home cooking.' },
  { id: 'SPORTS', label: 'Sports', emoji: '⚽', group: 'Health & Lifestyle', summary: 'Football, rugby, cricket, netball, chess, and athletics.' },
  { id: 'LEISURE', label: 'Leisure', emoji: '🎬', group: 'Health & Lifestyle', summary: 'Cinema, museums, hiking, esports, hobbies, and parks.' },
  { id: 'DIGITAL_LIFE', label: 'Digital Life', emoji: '📱', group: 'Health & Lifestyle', summary: 'Social media, livestreams, data bundles, 2FA, and privacy.' },
  { id: 'PETS', label: 'Pets', emoji: '🐾', group: 'Health & Lifestyle', summary: 'Adoption, vet visits, microchipping, training, and pet care.' },

  { id: 'GAMBLING_SIMULATION', label: 'Gambling Simulation', emoji: '🎰', group: 'Society & World', summary: '18+ virtual ZAR odds, spending caps, cooldowns, and self-exclusion.' },
  { id: 'CRIME_AND_CONSEQUENCES', label: 'Crime & Consequences', emoji: '🚨', group: 'Society & World', summary: 'Simulated unlawful choices, bail, trials, restitution, and parole.' },
  { id: 'GOVERNMENT_AND_POLITICS', label: 'Government & Politics', emoji: '🗳️', group: 'Society & World', summary: 'Voting, municipal petitions, campaigning, and public office.' },
  { id: 'CIVIC_SERVICES', label: 'Civic Services', emoji: '🏛️', group: 'Society & World', summary: 'IDs, passports, SARS tax, SASSA grants, and municipal faults.' },
  { id: 'COMMUNITY', label: 'Community', emoji: '🏘️', group: 'Society & World', summary: 'Stokvels, burial societies, volunteering, and local solidarity.' },
  { id: 'CULTURE_AND_SPIRITUALITY', label: 'Culture & Spirituality', emoji: '🕯️', group: 'Society & World', summary: 'Faith spaces, Heritage Day, traditional dance, and customs.' },
  { id: 'TRAVEL', label: 'Travel', emoji: '🗺️', group: 'Society & World', summary: 'All 9 SA provinces, Kruger, Table Mountain, and trips abroad.' },
  { id: 'AGRICULTURE', label: 'Agriculture', emoji: '🌾', group: 'Society & World', summary: 'Maize, vegetables, irrigation, livestock care, and harvest.' },
  { id: 'ENVIRONMENT', label: 'Environment', emoji: '🌱', group: 'Society & World', summary: 'Recycling, rainwater tanks, conservation, and disaster prep.' },
  { id: 'EMERGENCIES', label: 'Emergencies', emoji: '🚒', group: 'Society & World', summary: 'Fire drills, outages, first aid, roadside help, and safety plans.' },
];

export type SocietyActionTargetType =
  | 'self'
  | 'parent'
  | 'sibling'
  | 'relative'
  | 'friend'
  | 'partner'
  | 'spouse'
  | 'child'
  | 'teacher'
  | 'coworker'
  | 'npc'
  | 'institution'
  | 'business'
  | 'pet'
  | 'community';

export type SocietyPrereqKey =
  | 'none'
  | 'adult_18'
  | 'in_school'
  | 'in_higher_ed'
  | 'employed'
  | 'has_business'
  | 'has_partner'
  | 'is_married'
  | 'has_child'
  | 'has_grandchild_eligible'
  | 'has_pet'
  | 'has_vehicle_or_licence'
  | 'has_property_or_lease'
  | 'has_bank_account'
  | 'has_brokerage'
  | 'is_senior_or_retired'
  | 'in_justice_or_record'
  | 'justice_career'
  | 'hospitality_or_trade_job'
  | 'has_farmland'
  | 'not_self_excluded'
  | 'has_alive_parent'
  | 'has_alive_sibling'
  | 'has_alive_relative'
  | 'has_alive_friend'
  | 'has_ex_partner'
  | 'has_baby_or_toddler'
  | 'has_dating_profile'
  | 'in_prison_or_parole';

export type SocietySystemLink =
  | 'school'
  | 'higher_ed'
  | 'job'
  | 'business'
  | 'banking'
  | 'stocks'
  | 'housing'
  | 'transport'
  | 'health'
  | 'wellbeing'
  | 'social'
  | 'dating'
  | 'marriage'
  | 'parenting'
  | 'casino'
  | 'crime'
  | 'justice'
  | 'civic'
  | 'community'
  | 'culture'
  | 'travel'
  | 'agriculture'
  | 'environment'
  | 'pets'
  | 'learning'
  | 'emergency'
  | 'admin'
  | 'retirement'
  | 'hospitality'
  | 'npc_society'
  | 'music_arts'
  | 'sports'
  | 'leisure'
  | 'digital'
  | 'shopping'
  | 'food'
  | 'grooming'
  | 'childhood';

export interface SocietyStatDelta {
  health?: number;
  happiness?: number;
  smarts?: number;
  looks?: number;
  money?: number;
  fame?: number;
  karma?: number;
  streetCred?: number;
  reputation?: number;
  workPerformance?: number;
  schoolBonus?: number;
  relDelta?: number;
  trustDelta?: number;
  wantedDelta?: number;
}

export interface SocietyOutcomeTemplate {
  label: string;
  summary: string;
  tone: 'good' | 'normal' | 'bad' | 'milestone';
  weight: number;
  delta: SocietyStatDelta;
  flagSet?: string[];
  flagClear?: string[];
  counterAdd?: Record<string, number>;
}

export interface SocietyActionDef {
  id: string; // e.g. ACT_0001
  code: string; // e.g. 0001
  title: string;
  category: SocietyCategoryId;
  actor: 'player';
  targetType: SocietyActionTargetType;
  minAge: number;
  maxAge: number;
  prereqs: SocietyPrereqKey[];
  prereqLabel: string;
  requiresConsent?: boolean;
  costZar: number;
  durationLabel: string;
  durationMinutes: number;
  cooldownTurns: number;
  mappedSystem: SocietySystemLink;
  simulationNotice?: 'health' | 'gambling' | 'civic' | 'crime';
  outcomes: SocietyOutcomeTemplate[];
  memoryTag?: string;
  localizedFlavor: string;
}

export interface NpcMemoryEntry {
  id: string;
  age: number;
  months: number;
  actionId: string;
  summary: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  delta: number;
}

export interface SocietyNpcProfile {
  contactId: string;
  hometown: string;
  occupation: string;
  interest: string;
  personalGoal: string;
  debtOwedToPlayer: number;
  debtPlayerOwes: number;
  sharedProject?: string;
  lastInteractionTurn: number;
  memories: NpcMemoryEntry[];
}

export interface GamblingSafetyState {
  selfExcluded: boolean;
  cooldownUntilTurn: number;
  spendingLimitZar: number;
  spentThisTurnZar: number;
  sessionTimeLimitMins: number;
  spentMinutesThisTurn: number;
  netVirtualGains: number;
  netVirtualLosses: number;
  completedRiskTutorial: boolean;
  history: { turn: number; title: string; stakeZar: number; netZar: number }[];
}

export interface PetEntity {
  id: string;
  species: 'Dog' | 'Cat' | 'Rabbit' | 'Bird' | 'Fish';
  name: string;
  ageMonths: number;
  health: number;
  happiness: number;
  microchipped: boolean;
  vaccinated: boolean;
  sterilised: boolean;
  insured: boolean;
  deceased?: boolean;
}

export interface LivingSocietyState {
  rngSeed: number;
  rngStep: number;
  turnCount: number;
  cooldowns: Record<string, number>;
  executionCounts: Record<string, number>;
  flags: Record<string, boolean>;
  counters: Record<string, number>;
  pets: PetEntity[];
  gambling: GamblingSafetyState;
  npcProfiles: Record<string, SocietyNpcProfile>;
  recentActionIds: string[];
  lastAutonomyNote?: string;
}

export interface EligibilityResult {
  eligible: boolean;
  reason?: string;
  cooldownRemaining: number;
}

export interface SocietyExecutionResult {
  ok: boolean;
  state: SimStateRefLike;
  action: SocietyActionDef;
  outcome?: SocietyOutcomeTemplate;
  reason?: string;
  targetName?: string;
  message: string;
  noticeBanner?: string;
  effectsSummary: string[];
}

// Lightweight structural forward ref to avoid circular dependency in types file
export interface SimStateRefLike {
  age: number;
  months: number;
  money: number;
  alive: boolean;
  societyState?: LivingSocietyState;
}
