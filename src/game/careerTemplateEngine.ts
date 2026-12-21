import type { UniversalEffectBadge, UniversalSceneChoice } from './universalActionEngine';
import type { ActionCounters } from './lifePathsData';
import type { JobSectorId } from './coursesAndJobs';
import { formatAgeLabel } from './simEvents';

export type ScriptFormatId =
  | 'Soapie'
  | 'Telenovela'
  | 'TV Drama'
  | 'Comedy'
  | 'Feature Film'
  | 'Short Film'
  | 'Web Series'
  | 'Documentary';

export type ScriptGenreId =
  | 'Township Drama'
  | 'Crime'
  | 'Romance'
  | 'Family Secrets'
  | 'Church Drama'
  | 'Taxi War'
  | 'Amapiano Fame'
  | 'Historical Epic'
  | 'Horror'
  | 'Comedy';

export type ScriptLanguageId =
  | 'isiZulu'
  | 'isiXhosa'
  | 'Sesotho'
  | 'Sepedi'
  | 'Afrikaans'
  | 'English'
  | 'Mixed Mzansi Slang';

export type ScriptSettingId =
  | 'Soweto'
  | 'KaNyamazane / Mbombela'
  | 'Durban'
  | 'Cape Town Flats'
  | 'Polokwane'
  | 'Rural Village'
  | 'Joburg CBD';

export type ScriptStageLabel = 'Idea' | 'Treatment' | 'Pilot Script' | 'Full Script' | 'Commissioned' | 'Aired Hit';

export interface ScriptProject {
  id: string;
  title: string;
  format: ScriptFormatId;
  genre: ScriptGenreId;
  language: ScriptLanguageId;
  setting: ScriptSettingId;
  logline: string;
  statusPct: number; // 10 -> 30 -> 60 -> 100
  stage: ScriptStageLabel;
  qualityPct: number;
  broadcaster: string | null;
  prodHouse: string | null;
  dealStatus: 'Unreleased' | 'Development Deal' | 'Commissioned Pilot' | 'Full Series' | 'Cancelled';
  episodes: number;
  ratingsPct: number;
  audienceMillions: number;
  revenue: number;
  awards: string[];
  createdAge: number;
}

export interface CareerHistoryEntry {
  id: string;
  jobId: string;
  jobTitle: string;
  workplace: string;
  sector: string;
  yearsWorked: number;
  promotions: number;
  peakSalary: number;
  rankTitle: string;
  projectsCount: number;
  awardsWon: number;
  leftAge: number;
}

export interface ScriptwriterCareerState {
  writingSkill: number; // 0..100
  creativity: number; // 0..100
  industryRespect: number; // 0..100
  creativeFreedom: number; // 0..100
  burnout: number; // 0..100
  fame: number; // 0..100
  rankIndex: number; // 1..10
  episodesWritten: number;
  socialBuzz: number; // 0..100
  producerMood: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
  mentorName: string;
  rivalName: string;
  agentName: string;
  agentCommissionPct: number;
  blacklistedBroadcasters: string[];
  awardsWon: string[];
  projects: ScriptProject[];
  activeProjectId: string | null;
  nfvfGrantsWon: number;
  lastAwardSeasonAge: number;
}

export interface OccupationTemplateSnapshot {
  jobId: string;
  jobTitle: string;
  workplace: string;
  bossName: string;
  bossMood: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
  performance: number;
  salary: number;
  rankIndex: number;
  skillPct: number;
  awardsCount: number;
  projectsCount: number;
  yearsInJob: number;
}

export const SCRIPTWRITER_RANKS: { rank: number; title: string; minSkill: number; minRep: number; basePay: number }[] = [
  { rank: 1, title: 'Intern / Writers Room Runner', minSkill: 0, minRep: 0, basePay: 9500 },
  { rank: 2, title: 'Storyliner', minSkill: 28, minRep: 18, basePay: 15500 },
  { rank: 3, title: 'Junior Scriptwriter (Soapie)', minSkill: 42, minRep: 28, basePay: 22000 },
  { rank: 4, title: 'Scriptwriter (Telenovela)', minSkill: 54, minRep: 38, basePay: 31000 },
  { rank: 5, title: 'Head Writer', minSkill: 65, minRep: 50, basePay: 45000 },
  { rank: 6, title: 'Creator / Showrunner', minSkill: 74, minRep: 62, basePay: 65000 },
  { rank: 7, title: 'Feature Film Screenwriter', minSkill: 81, minRep: 70, basePay: 85000 },
  { rank: 8, title: 'Award-Winning Filmmaker', minSkill: 87, minRep: 78, basePay: 120000 },
  { rank: 9, title: 'International Writer (Netflix / Hollywood)', minSkill: 92, minRep: 86, basePay: 195000 },
  { rank: 10, title: 'Legend / Production Company Owner', minSkill: 96, minRep: 92, basePay: 320000 },
];

export const SCRIPT_FORMATS: ScriptFormatId[] = [
  'Soapie',
  'Telenovela',
  'TV Drama',
  'Comedy',
  'Feature Film',
  'Short Film',
  'Web Series',
  'Documentary',
];

export const SCRIPT_GENRES: ScriptGenreId[] = [
  'Township Drama',
  'Crime',
  'Romance',
  'Family Secrets',
  'Church Drama',
  'Taxi War',
  'Amapiano Fame',
  'Historical Epic',
  'Horror',
  'Comedy',
];

export const SCRIPT_LANGUAGES: ScriptLanguageId[] = [
  'isiZulu',
  'isiXhosa',
  'Sesotho',
  'Sepedi',
  'Afrikaans',
  'English',
  'Mixed Mzansi Slang',
];

export const SCRIPT_SETTINGS: ScriptSettingId[] = [
  'Soweto',
  'KaNyamazane / Mbombela',
  'Durban',
  'Cape Town Flats',
  'Polokwane',
  'Rural Village',
  'Joburg CBD',
];

export interface BroadcasterDef {
  id: string;
  name: string;
  difficulty: number; // 1..10
  minSkill: number;
  minRespect: number;
  devFee: number;
  commissionFee: number;
  audienceReachM: number;
  tierLabel: string;
}

export const SA_BROADCASTERS: BroadcasterDef[] = [
  { id: 'comm_tv', name: 'Community TV (Soweto / Tshwane TV)', difficulty: 1, minSkill: 18, minRespect: 10, devFee: 4500, commissionFee: 18000, audienceReachM: 0.4, tierLabel: 'Entry' },
  { id: 'sabc1', name: 'SABC 1', difficulty: 3, minSkill: 35, minRespect: 25, devFee: 12000, commissionFee: 58000, audienceReachM: 5.8, tierLabel: 'Mass Free-to-Air' },
  { id: 'sabc2', name: 'SABC 2', difficulty: 3, minSkill: 34, minRespect: 24, devFee: 11000, commissionFee: 52000, audienceReachM: 3.4, tierLabel: 'Heritage & Soapie' },
  { id: 'sabc3', name: 'SABC 3', difficulty: 4, minSkill: 40, minRespect: 30, devFee: 14000, commissionFee: 62000, audienceReachM: 2.2, tierLabel: 'Urban Drama' },
  { id: 'etv', name: 'e.tv', difficulty: 4, minSkill: 42, minRespect: 32, devFee: 16000, commissionFee: 75000, audienceReachM: 5.1, tierLabel: 'Prime Time' },
  { id: 'mzansi_magic', name: 'Mzansi Magic (DStv 161)', difficulty: 6, minSkill: 55, minRespect: 45, devFee: 28000, commissionFee: 145000, audienceReachM: 4.3, tierLabel: 'Hit Telenovela' },
  { id: '1magic', name: '1Magic', difficulty: 6, minSkill: 58, minRespect: 48, devFee: 32000, commissionFee: 160000, audienceReachM: 2.9, tierLabel: 'Prestige Pay-TV' },
  { id: 'kyknet', name: 'kykNET (Silwerskerm)', difficulty: 6, minSkill: 56, minRespect: 46, devFee: 26000, commissionFee: 135000, audienceReachM: 2.5, tierLabel: 'Prestige' },
  { id: 'showmax', name: 'Showmax', difficulty: 8, minSkill: 68, minRespect: 60, devFee: 55000, commissionFee: 260000, audienceReachM: 4.9, tierLabel: 'Streaming Giant' },
  { id: 'netflix_sa', name: 'Netflix South Africa', difficulty: 9, minSkill: 78, minRespect: 72, devFee: 95000, commissionFee: 480000, audienceReachM: 9.5, tierLabel: 'Global Streamer' },
  { id: 'amazon', name: 'Amazon Prime Video', difficulty: 10, minSkill: 84, minRespect: 78, devFee: 110000, commissionFee: 550000, audienceReachM: 11.2, tierLabel: 'Global Studio' },
];

export const SA_PRODUCTION_HOUSES: string[] = [
  'Tshedza Pictures',
  'Ochre Media',
  'Black Brain Pictures',
  'Bomb Shelter',
  'Stained Glass TV',
  'Seriti Films',
  'Quizzical Pictures',
  'Clive Morris Productions',
];

export interface NfvfFundDef {
  id: string;
  name: string;
  category: string;
  minAmt: number;
  maxAmt: number;
  minQuality: number;
}

export const SA_FILM_FUNDS: NfvfFundDef[] = [
  { id: 'nfvf_dev', name: 'NFVF Development Grant', category: 'Development', minAmt: 100000, maxAmt: 230000, minQuality: 30 },
  { id: 'nfvf_prod', name: 'NFVF Production Grant', category: 'Production', minAmt: 350000, maxAmt: 850000, minQuality: 60 },
  { id: 'nfvf_post', name: 'NFVF Post-Production Grant', category: 'Post-Production', minAmt: 150000, maxAmt: 350000, minQuality: 60 },
  { id: 'nfvf_mkt', name: 'NFVF Marketing & Distribution', category: 'Marketing', minAmt: 90000, maxAmt: 180000, minQuality: 50 },
  { id: 'dtic', name: 'DTIC Film & TV Rebate Incentive', category: 'Incentive', minAmt: 280000, maxAmt: 720000, minQuality: 65 },
  { id: 'prov_mp', name: 'Mpumalanga Film Commission', category: 'Provincial', minAmt: 80000, maxAmt: 190000, minQuality: 35 },
  { id: 'prov_gp', name: 'Gauteng Film Commission', category: 'Provincial', minAmt: 110000, maxAmt: 240000, minQuality: 40 },
  { id: 'prov_kzn', name: 'KZN Film Commission', category: 'Provincial', minAmt: 95000, maxAmt: 220000, minQuality: 40 },
  { id: 'prov_wc', name: 'Western Cape Film Commission (Wesgro)', category: 'Provincial', minAmt: 120000, maxAmt: 280000, minQuality: 45 },
];

export type CareerTemplateId =
  | 'scriptwriter'
  | 'actor'
  | 'musician'
  | 'soccer'
  | 'doctor'
  | 'teacher'
  | 'faith'
  | 'crime'
  | 'taxi'
  | 'corporate';

export interface CareerRowActionDef {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  kind: 'scene' | 'script_write' | 'script_create' | 'script_develop' | 'script_pitch' | 'script_nfvf' | 'script_catalog' | 'work_hard' | 'ask_raise' | 'leave' | 'work_event' | 'quit';
  tone?: 'normal' | 'accent' | 'danger';
}

export interface CareerTemplateConfig {
  templateId: CareerTemplateId;
  sectionLabel: string;
  actions: CareerRowActionDef[];
}

export interface CareerTemplateHostState {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  city: string;
  age: number;
  months: number;
  money: number;
  alive: boolean;
  stats: {
    health: number;
    happiness: number;
    smarts: number;
    looks: number;
  };
  job?: {
    id: string;
    title: string;
    sector?: JobSectorId;
    workplace: string;
    monthlySalary: number;
    isRandomPay?: boolean;
    hoursPerWeek?: number;
    promotions?: number;
  } | null;
  bossName?: string;
  bossMood?: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
  workPerformance?: number;
  jobMonthsWorked?: number;
  jobWarnings?: number;
  workHardCountSincePromo?: number;
  reputation?: number;
  streetCred?: number;
  actorFame?: number;
  musicFame?: number;
  footballSkill?: number;
  karma?: number;
  coworkers?: {
    name: string;
    role: string;
    race: 'Black' | 'White' | 'Coloured' | 'Indian' | 'Asian';
    gender: 'Male' | 'Female';
    personality: string;
    relation: number;
  }[];
  logs: {
    id: string;
    age: number;
    months?: number;
    text: string;
    tone: 'normal' | 'good' | 'bad' | 'milestone';
    effects?: UniversalEffectBadge[];
  }[];
  actionCounters?: ActionCounters;
  usedPeriodActions?: Record<string, number>;
  pendingUniversalScene?: any;
  scriptwriterStats?: ScriptwriterCareerState;
  careerHistory?: CareerHistoryEntry[];
  occupationSnapshots?: Record<string, OccupationTemplateSnapshot>;
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fmtR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('en-ZA');
  return amount < 0 ? `-R${abs}` : `R${abs}`;
}

export function resolveCareerTemplateId(job?: { id: string; title: string; sector?: string } | null): CareerTemplateId {
  if (!job) return 'corporate';
  const id = job.id.toLowerCase();
  const title = job.title.toLowerCase();
  const sector = (job.sector ?? '').toLowerCase();

  if (id === 'scriptwriter' || title.includes('scriptwriter') || title.includes('screenwriter') || title.includes('showrunner')) {
    return 'scriptwriter';
  }
  if (
    id === 'soap_actor' ||
    id === 'film_lead' ||
    id === 'theater_actor' ||
    id === 'bg_extra' ||
    id === 'tv_presenter' ||
    id === 'stunt_double' ||
    id === 'film_director' ||
    sector === 'entertainment'
  ) {
    return 'actor';
  }
  if (sector === 'music' || id === 'amapiano_artist' || id === 'club_dj' || id === 'music_producer' || id === 'gospel_singer' || id === 'backing_vocalist') {
    return 'musician';
  }
  if (sector === 'sport' || id === 'soccer_player' || id === 'rugby_player' || id === 'cricket_pro') {
    return 'soccer';
  }
  if (sector === 'healthcare' || title.includes('doctor') || title.includes('nurse') || title.includes('surgeon')) {
    return 'doctor';
  }
  if (sector === 'education' || title.includes('teacher') || title.includes('lecturer') || title.includes('principal')) {
    return 'teacher';
  }
  if (sector === 'faith' || title.includes('pastor') || title.includes('bishop') || title.includes('sangoma') || title.includes('youth_minister')) {
    return 'faith';
  }
  if (sector === 'criminal' || title.includes('gang') || title.includes('hitman') || title.includes('heist') || title.includes('dealer')) {
    return 'crime';
  }
  if (id === 'taxi_driver' || title.includes('taxi')) {
    return 'taxi';
  }
  return 'corporate';
}

export function createDefaultScriptwriterState(smarts = 60, currentFame = 0): ScriptwriterCareerState {
  return {
    writingSkill: clamp(Math.round(smarts * 0.65) + 12, 24, 70),
    creativity: clamp(Math.round(smarts * 0.55) + 20, 30, 75),
    industryRespect: 24,
    creativeFreedom: 48,
    burnout: 14,
    fame: clamp(currentFame, 0, 100),
    rankIndex: 3, // Starts at Junior Scriptwriter if hired straight as scriptwriter
    episodesWritten: 0,
    socialBuzz: 22,
    producerMood: 'Strict',
    mentorName: 'Ntate Bongani Khumalo',
    rivalName: 'Zinhle Venter',
    agentName: 'Thabo Shilombe',
    agentCommissionPct: 12,
    blacklistedBroadcasters: [],
    awardsWon: [],
    projects: [],
    activeProjectId: null,
    nfvfGrantsWon: 0,
    lastAwardSeasonAge: 0,
  };
}

export function ensureScriptwriterState(host: Pick<CareerTemplateHostState, 'scriptwriterStats' | 'stats' | 'actorFame' | 'job'>): ScriptwriterCareerState {
  if (host.scriptwriterStats) {
    return host.scriptwriterStats;
  }
  const base = createDefaultScriptwriterState(host.stats.smarts, host.actorFame ?? 0);
  if (host.job?.promotions) {
    base.rankIndex = clamp(3 + host.job.promotions, 1, 10);
  }
  return base;
}

export function getScriptwriterRankTitle(sw: ScriptwriterCareerState): string {
  const r = SCRIPTWRITER_RANKS.find((item) => item.rank === sw.rankIndex) ?? SCRIPTWRITER_RANKS[2];
  return r.title;
}

export function generateShowTitleSuggestions(genre: ScriptGenreId, setting: ScriptSettingId): string[] {
  const shortPlace = setting.split('/')[0].trim();
  const bank: Record<ScriptGenreId, string[]> = {
    'Township Drama': [`Ashes of ${shortPlace}`, `Umswenko & Secrets`, `Blood on Vilakazi`],
    Crime: [`Cold Case ${shortPlace}`, `The Cash-In-Transit Pact`, `Hawks at Midnight`],
    Romance: [`Love After Loadshedding`, `Two Hearts in ${shortPlace}`, `Lobola & Lies`],
    'Family Secrets': [`The Last Will of ${shortPlace}`, `Behind Mama’s Gate`, `Three Brothers, One Mansion`],
    'Church Drama': [`Tears Under the Pulpit`, `The Bishop’s Debt`, `Sunday Revival Secrets`],
    'Taxi War': [`Rank 4: King of the Route`, `Steel & Petrol`, `The Association Boss`],
    'Amapiano Fame': [`Log Drum Nights`, `From Groove to Grammy`, `The Ghost Producer`],
    'Historical Epic': [`Spear of the Frontier`, `Crown of 1879`, `Sons of the Highveld`],
    Horror: [`The Last Taxi After 12`, `Echoes in the Mine Shaft`, `The Tokoloshe Pact`],
    Comedy: [`Uncle’s Tender Wedding`, `WhatsApp Family Group`, `Room 14 at the Res`],
  };
  return bank[genre] ?? [`Echoes of ${shortPlace}`, `Mzansi Nights`, `The Final Script`];
}

export function buildCoworkersForSpecificJob(
  job?: { id: string; title: string; sector?: JobSectorId } | null
): NonNullable<CareerTemplateHostState['coworkers']> | null {
  if (!job) return null;
  const tpl = resolveCareerTemplateId(job);
  const roleMap: Partial<Record<CareerTemplateId, string[]>> = {
    scriptwriter: ['Head Writer', 'Storyliner', 'Script Editor', 'Producer', 'Director', 'Lead Actor'],
    actor: ['Lead Co-Star', 'Casting Director', 'Acting Coach', 'Set Runner'],
    musician: ['Beatmaker', 'Sound Engineer', 'Club Promoter', 'A&R Scout'],
    doctor: ['Chief Surgeon', 'Ward Sister', 'Resident Registrar', 'Pharmacist'],
    teacher: ['HOD English', 'Life Orientation Teacher', 'Deputy Principal', 'School Coach'],
    faith: ['Church Elder', 'Worship Leader', 'Youth Coordinator', 'Church Treasurer'],
    soccer: ['Club Captain', 'Team Physio', 'Striker Rival', 'Head Scout'],
    taxi: ['Rank Marshal', 'Route Treasurer', 'Senior Driver', 'Mechanic'],
    crime: ['Lookout', 'Getaway Driver', 'Crew Enforcer', 'Fence'],
  };
  const roles = roleMap[tpl];
  if (!roles) return null;

  const firstNamesM = ['Sipho', 'Thabo', 'Kagiso', 'Bongani', 'Tshepo', 'Mpho', 'Lunga', 'Sibusiso', 'Riaan', 'Yusuf'];
  const firstNamesF = ['Naledi', 'Zinhle', 'Lerato', 'Ayanda', 'Palesa', 'Nomfundo', 'Thandi', 'Anele', 'Chantal', 'Priya'];
  const surnames = ['Khumalo', 'Mokoena', 'Naidoo', 'Ndlovu', 'Dlamini', 'Van Der Merwe', 'Sithole', 'Nkosi', 'Mthembu', 'Pillay'];
  const races: ('Black' | 'White' | 'Coloured' | 'Indian')[] = ['Black', 'Black', 'Coloured', 'Indian', 'White'];
  const traits = ['Focused', 'Ambitious', 'Gossipy', 'Friendly', 'Chill'];

  return roles.map((role, idx) => {
    const gender: 'Male' | 'Female' = idx % 2 === 0 ? 'Female' : 'Male';
    const f = gender === 'Female' ? firstNamesF[idx % firstNamesF.length] : firstNamesM[idx % firstNamesM.length];
    const l = surnames[(idx * 3 + job.id.length) % surnames.length];
    return {
      name: `${f} ${l}`,
      role,
      race: races[idx % races.length],
      gender,
      personality: traits[idx % traits.length],
      relation: randInt(48, 76),
    };
  });
}

export function getCareerTemplateConfig(host: Pick<CareerTemplateHostState, 'job'>): CareerTemplateConfig {
  const tpl = resolveCareerTemplateId(host.job);

  if (tpl === 'scriptwriter') {
    return {
      templateId: 'scriptwriter',
      sectionLabel: 'TV Scriptwriter Desk',
      actions: [
        { id: 'sw_write_episode', emoji: '✍️', title: 'Write Episode Script', subtitle: 'Pick show & scene twist (Cliffhanger, Funeral, Wedding)', kind: 'script_write', tone: 'accent' },
        { id: 'sw_create_show', emoji: '🆕', title: 'Create Script / New Show', subtitle: 'Build title, format, genre, language & SA setting', kind: 'script_create', tone: 'accent' },
        { id: 'sw_develop_script', emoji: '📝', title: 'Develop Script', subtitle: 'Treatment, Pilot Draft, SABC/Mzansi Magic notes & table read', kind: 'script_develop' },
        { id: 'sw_pitch_broadcaster', emoji: '📡', title: 'Pitch to Broadcaster', subtitle: 'SABC, e.tv, Mzansi Magic, Showmax, Netflix SA + Prod Houses', kind: 'script_pitch' },
        { id: 'sw_apply_nfvf', emoji: '🏛️', title: 'Apply NFVF & Film Funding', subtitle: 'NFVF Development/Production, DTIC & Provincial grants', kind: 'script_nfvf' },
        { id: 'sw_writers_room', emoji: '🗣️', title: 'Writers Room', subtitle: 'Brainstorm beats, settle credit clashes & mentor juniors', kind: 'scene' },
        { id: 'sw_on_set', emoji: '🎥', title: 'On Set / Production', subtitle: 'Defend lines vs actor rewrites, rain delays & cuts', kind: 'scene' },
        { id: 'sw_craft_training', emoji: '📚', title: 'Craft Training', subtitle: 'WGSA workshop, Final Draft, SA dialogue & story craft', kind: 'scene' },
        { id: 'sw_my_scripts', emoji: '🎬', title: 'My Scripts & Shows', subtitle: 'Filmography, deals, ratings, awards & saved projects', kind: 'script_catalog' },
      ],
    };
  }

  if (tpl === 'actor') {
    return {
      templateId: 'actor',
      sectionLabel: 'Acting & Set Desk',
      actions: [
        { id: 'actor_audition', emoji: '🎬', title: 'Audition / Screen Test', subtitle: 'Read lines for Gauteng & Cape Town casting directors', kind: 'scene', tone: 'accent' },
        { id: 'actor_rehearse', emoji: '🎭', title: 'Rehearse Script Lines', subtitle: 'Sharpen dramatic delivery & emotional range', kind: 'scene' },
        { id: 'actor_on_set', emoji: '📹', title: 'Film Prime-Time Scene', subtitle: 'Deliver big soapie slap, court, or romantic close-up', kind: 'scene' },
        { id: 'actor_press', emoji: '📸', title: 'Red Carpet & Media Press', subtitle: 'Drum Magazine interview & social media fan engagement', kind: 'scene' },
        { id: 'actor_coach', emoji: '📚', title: 'Craft Training', subtitle: 'Acting clinic, accent coaching & camera movement', kind: 'scene' },
      ],
    };
  }

  if (tpl === 'musician') {
    return {
      templateId: 'musician',
      sectionLabel: 'Studio & Music Desk',
      actions: [
        { id: 'music_record', emoji: '🎹', title: 'Record Single / Log Drum Session', subtitle: 'Lay vocals & hooks at the Johannesburg studio', kind: 'scene', tone: 'accent' },
        { id: 'music_gig', emoji: '🎤', title: 'Perform Live Booking', subtitle: 'Rock packed clubs, Konka & weekend festivals', kind: 'scene', tone: 'accent' },
        { id: 'music_video', emoji: '📹', title: 'Shoot Music Video', subtitle: 'Location shoot to spark TikTok & Channel O buzz', kind: 'scene' },
        { id: 'music_royalties', emoji: '📜', title: 'Audit SAMRO & Label Splits', subtitle: 'Check streaming royalties & master ownership', kind: 'scene' },
        { id: 'music_craft', emoji: '🎧', title: 'Craft Training', subtitle: 'Vocal drills, mixing & songwriting masterclass', kind: 'scene' },
      ],
    };
  }

  if (tpl === 'doctor') {
    return {
      templateId: 'doctor',
      sectionLabel: 'Medical Ward & Clinic',
      actions: [
        { id: 'doc_rounds', emoji: '🩺', title: 'Hospital Ward Rounds', subtitle: 'Diagnose complex cases & calm anxious families', kind: 'scene', tone: 'accent' },
        { id: 'doc_er', emoji: '🚑', title: 'Emergency Trauma Shift', subtitle: 'Lead high-pressure night call in casualty', kind: 'scene' },
        { id: 'doc_research', emoji: '🔬', title: 'Clinical Study & Training', subtitle: 'Publish SA medical journal notes & earn CPD points', kind: 'scene' },
        { id: 'doc_ethics', emoji: '⚖️', title: 'Hospital Ethics Board', subtitle: 'Defend patients & call out supply corruption', kind: 'scene' },
      ],
    };
  }

  if (tpl === 'teacher') {
    return {
      templateId: 'teacher',
      sectionLabel: 'Classroom & Staffroom',
      actions: [
        { id: 'teach_lesson', emoji: '📖', title: 'Teach & Inspire Class', subtitle: 'Break down tough concepts before Matric trials', kind: 'scene', tone: 'accent' },
        { id: 'teach_extra', emoji: '✏️', title: 'Afternoon Extra Lessons', subtitle: 'Coach struggling learners after school hours', kind: 'scene' },
        { id: 'teach_discipline', emoji: '📋', title: 'Handle Classroom Drama', subtitle: 'Sort out fighting teens & call parents in', kind: 'scene' },
        { id: 'teach_workshop', emoji: '🎓', title: 'Craft Training', subtitle: 'Curriculum workshop & SACE professional points', kind: 'scene' },
      ],
    };
  }

  if (tpl === 'faith') {
    return {
      templateId: 'faith',
      sectionLabel: 'Ministry & Spiritual Desk',
      actions: [
        { id: 'faith_sermon', emoji: '🙏', title: 'Prepare Sunday Sermon', subtitle: 'Write a powerful message for the full congregation', kind: 'scene', tone: 'accent' },
        { id: 'faith_outreach', emoji: '🍞', title: 'Community Feeding & Counsel', subtitle: 'Help struggling families & build real goodwill', kind: 'scene' },
        { id: 'faith_council', emoji: '🕊️', title: 'Elder Council Meeting', subtitle: 'Handle church finances & jealous deacon rumours', kind: 'scene' },
      ],
    };
  }

  if (tpl === 'soccer') {
    return {
      templateId: 'soccer',
      sectionLabel: 'PSL Pitch & Training Ground',
      actions: [
        { id: 'soc_tactics', emoji: '⚽', title: 'Matchday Tactics Session', subtitle: 'Drill set pieces ahead of Pirates / Chiefs clash', kind: 'scene', tone: 'accent' },
        { id: 'soc_fitness', emoji: '🏋️', title: 'Fitness & Finishing Drills', subtitle: 'Sprint intervals & top-bin free-kick practice', kind: 'scene' },
        { id: 'soc_media', emoji: '🎙️', title: 'Post-Match Press Interview', subtitle: 'Handle tough Robert Marawa-style studio questions', kind: 'scene' },
      ],
    };
  }

  if (tpl === 'taxi') {
    return {
      templateId: 'taxi',
      sectionLabel: 'Taxi Rank & Route Operations',
      actions: [
        { id: 'taxi_rank', emoji: '🚐', title: 'Morning Peak Dispatch', subtitle: 'Fill Quantum loads cleanly & dodge traffic traps', kind: 'scene', tone: 'accent' },
        { id: 'taxi_assoc', emoji: '🤝', title: 'Association Route Meeting', subtitle: 'Protect your permit & negotiate rank peace', kind: 'scene' },
        { id: 'taxi_service', emoji: '🔧', title: 'Fleet Service & Tyres', subtitle: 'Keep engines sharp before long-distance December trips', kind: 'scene' },
      ],
    };
  }

  if (tpl === 'crime') {
    return {
      templateId: 'crime',
      sectionLabel: 'Syndicate Street Operations',
      actions: [
        { id: 'crime_turf', emoji: '🕶️', title: 'Sweep Corner Territory', subtitle: 'Collect dues & verify lookouts stay sharp', kind: 'scene', tone: 'danger' },
        { id: 'crime_plan', emoji: '🗺️', title: 'Plan High-Value Score', subtitle: 'Scout weak security & split crew cuts', kind: 'scene', tone: 'danger' },
        { id: 'crime_heat', emoji: '🚓', title: 'Pay Informant / Cool Heat', subtitle: 'Buy silence before Hawks detectives close in', kind: 'scene' },
      ],
    };
  }

  return {
    templateId: 'corporate',
    sectionLabel: 'Daily Role Actions',
    actions: [
      { id: 'corp_project', emoji: '📊', title: 'Lead Key Client Task', subtitle: 'Step up for a high-visibility workplace deliverable', kind: 'scene', tone: 'accent' },
      { id: 'corp_skill', emoji: '📚', title: 'Craft Training', subtitle: 'Sharpen technical skills & industry certification', kind: 'scene' },
      { id: 'corp_network', emoji: '☕', title: 'Team Sync & Strategy', subtitle: 'Build allies across departments cleanly', kind: 'scene' },
    ],
  };
}

export interface CareerActionStartResult<T extends CareerTemplateHostState> {
  ok: boolean;
  isRoutine: boolean;
  msg: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  state: T;
}

export interface CreateShowPayload {
  title: string;
  format: ScriptFormatId;
  genre: ScriptGenreId;
  language: ScriptLanguageId;
  setting: ScriptSettingId;
  logline: string;
}

export interface WriteEpisodePayload {
  showName: string;
  sceneType: 'Cliffhanger' | 'Love' | 'Fight' | 'Funeral' | 'Wedding' | 'Secret Revealed';
}

export interface PitchPayload {
  projectId: string;
  broadcasterId: string;
  prodHouse: string;
}

export interface NfvfPayload {
  projectId: string;
  fundId: string;
}

/**
 * Sync occupation snapshot & ensure Scriptwriter state exists when job starts.
 */
export function syncOccupationTemplateOnState<T extends CareerTemplateHostState>(next: T): void {
  if (!next.occupationSnapshots) next.occupationSnapshots = {};
  if (next.job) {
    const sw = resolveCareerTemplateId(next.job) === 'scriptwriter' ? ensureScriptwriterState(next) : next.scriptwriterStats;
    if (sw && resolveCareerTemplateId(next.job) === 'scriptwriter') {
      next.scriptwriterStats = sw;
    }
    const years = Math.max(0, Math.floor((next.jobMonthsWorked ?? 0) / 12));
    next.occupationSnapshots[next.job.id] = {
      jobId: next.job.id,
      jobTitle: next.job.title,
      workplace: next.job.workplace,
      bossName: next.bossName ?? 'Mr. Sithole',
      bossMood: next.bossMood ?? 'Happy',
      performance: next.workPerformance ?? 70,
      salary: next.job.monthlySalary,
      rankIndex: sw ? sw.rankIndex : 1 + (next.job.promotions ?? 0),
      skillPct: sw ? sw.writingSkill : next.workPerformance ?? 70,
      awardsCount: sw ? sw.awardsWon.length : 0,
      projectsCount: sw ? sw.projects.length : 0,
      yearsInJob: years,
    };
  }
}

export function archiveJobToHistory<T extends CareerTemplateHostState>(next: T): void {
  if (!next.job) return;
  const tpl = resolveCareerTemplateId(next.job);
  const sw = next.scriptwriterStats;
  const entry: CareerHistoryEntry = {
    id: `ch_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    jobId: next.job.id,
    jobTitle: next.job.title,
    workplace: next.job.workplace,
    sector: next.job.sector ?? 'General',
    yearsWorked: Math.max(0, Math.round(((next.jobMonthsWorked ?? 0) / 12) * 10) / 10),
    promotions: next.job.promotions ?? 0,
    peakSalary: next.job.monthlySalary,
    rankTitle: tpl === 'scriptwriter' && sw ? getScriptwriterRankTitle(sw) : next.job.title,
    projectsCount: sw ? sw.projects.length : 0,
    awardsWon: sw ? sw.awardsWon.length : 0,
    leftAge: next.age,
  };
  next.careerHistory = [entry, ...(next.careerHistory ?? [])].slice(0, 20);
  syncOccupationTemplateOnState(next);
}

/**
 * Starts ANY career / scriptwriter action following the Universal Life Log Law:
 * 1) Never spam scenes/rewards twice in same +5 MONTHS period.
 * 2) Logs 1st-person past-tense intro with age.
 * 3) Sets pendingUniversalScene (or resolves script project creation) over Life Log.
 */
export function startCareerTemplateAction<T extends CareerTemplateHostState>(
  prev: T,
  actionId: string,
  opts?: {
    writeEpisode?: WriteEpisodePayload;
    createShow?: CreateShowPayload;
    developFocus?: 'research' | 'treatment' | 'pilot' | 'rewrite' | 'notes' | 'table_read';
    developProjectId?: string;
    pitch?: PitchPayload;
    nfvf?: NfvfPayload;
  }
): CareerActionStartResult<T> {
  if (!prev.alive) {
    return { ok: false, isRoutine: false, msg: 'Start a new life first.', tone: 'bad', state: prev };
  }
  if (!prev.job) {
    return { ok: false, isRoutine: false, msg: 'You need an active job first.', tone: 'bad', state: prev };
  }

  const next = structuredClone(prev);
  const activeJob = next.job!;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const periodKey = `career:${activeJob.id}:${actionId}`;
  const usedCount = next.usedPeriodActions?.[periodKey] ?? 0;
  next.usedPeriodActions = {
    ...(next.usedPeriodActions ?? {}),
    [periodKey]: usedCount + 1,
  };

  const sw = ensureScriptwriterState(next);
  if (resolveCareerTemplateId(activeJob) === 'scriptwriter') {
    next.scriptwriterStats = sw;
  }
  const boss = next.bossName ?? 'Mr. Naidoo';

  // Anti-spam check for repeats within the exact same +5 MONTHS turn
  if (usedCount >= 1) {
    next.workPerformance = clamp((next.workPerformance ?? 70) + 1);
    if (resolveCareerTemplateId(activeJob) === 'scriptwriter') {
      sw.writingSkill = clamp(sw.writingSkill + 1);
      sw.burnout = clamp(sw.burnout + 3);
    }
    const routineText = `I repeated ${actionId.replace(/^sw_/, '').replace(/_/g, ' ')} at ${activeJob.workplace} — steady routine today with no extra payout.`;
    next.logs.push({
      id: `log_c_rep_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: ${routineText}`,
      tone: 'normal',
      effects: [{ label: '+1% Perf', positive: true }],
    });
    syncOccupationTemplateOnState(next);
    return { ok: true, isRoutine: true, msg: routineText, tone: 'normal', state: next };
  }

  // ===============================================================
  // SCRIPTWRITER ACTIONS
  // ===============================================================
  if (actionId === 'sw_create_show' && opts?.createShow) {
    const p = opts.createShow;
    const initialQuality = clamp(Math.round((sw.writingSkill * 0.55 + sw.creativity * 0.3 + next.stats.smarts * 0.2)), 25, 92);
    const project: ScriptProject = {
      id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: p.title.trim() || 'Untitled Mzansi Drama',
      format: p.format,
      genre: p.genre,
      language: p.language,
      setting: p.setting,
      logline: p.logline,
      statusPct: 10,
      stage: 'Idea',
      qualityPct: initialQuality,
      broadcaster: null,
      prodHouse: null,
      dealStatus: 'Unreleased',
      episodes: 0,
      ratingsPct: 0,
      audienceMillions: 0,
      revenue: 0,
      awards: [],
      createdAge: next.age,
    };
    sw.projects = [project, ...sw.projects];
    sw.activeProjectId = project.id;
    sw.creativity = clamp(sw.creativity + 4);
    sw.writingSkill = clamp(sw.writingSkill + 2);
    const intro = `I mapped out a brand-new ${p.genre} ${p.format} titled "${project.title}" set in ${p.setting} (${p.language}) — "${p.logline}"`;
    next.logs.push({
      id: `log_sw_create_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: ${intro}`,
      tone: 'milestone',
      effects: [
        { label: 'Idea 10% Saved', positive: true },
        { label: 'Creativity +4%', positive: true },
      ],
    });
    next.pendingUniversalScene = {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: 'sw_create_show_hook',
      targetId: project.id,
      targetName: project.title,
      emoji: '🆕',
      title: `New Show Hook: ${project.title}`,
      moodLabel: `${project.format} · ${project.genre} · ${project.language}`,
      logIntro: intro,
      promptText: `"${project.title}" is now saved in My Scripts & Shows (10% Idea). How do I sharpen the opening Episode 1 hook tonight?`,
      choices: [
        {
          id: 'gritty_mzansi',
          label: 'Write a raw cold-open funeral twist in local dialect',
          outcomeText: `I locked in a gripping opening hook for "${project.title}" that made even me shiver!`,
          tone: 'milestone',
          smartsDelta: 2,
          happinessDelta: 5,
          workPerformanceDelta: 5,
        },
        {
          id: 'safe_outline',
          label: 'Build a clean 13-episode character bible first',
          outcomeText: `Structured character arcs gave "${project.title}" rock-solid bones from page one.`,
          tone: 'good',
          smartsDelta: 3,
          workPerformanceDelta: 4,
        },
      ],
    };
    syncOccupationTemplateOnState(next);
    return { ok: true, isRoutine: false, msg: project.title, tone: 'milestone', state: next };
  }

  if (actionId === 'sw_write_episode' && opts?.writeEpisode) {
    const { showName, sceneType } = opts.writeEpisode;
    const baseQuality = Math.round((sw.writingSkill * 0.45 + sw.creativity * 0.35 + next.stats.smarts * 0.25));
    const intro = `I sat at my keyboard at ${activeJob.workplace} to write a ${sceneType} episode for ${showName} (Draft quality ~${clamp(baseQuality)}%).`;
    next.logs.push({
      id: `log_sw_ep_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: ${intro}`,
      tone: 'normal',
    });
    sw.episodesWritten += 1;
    next.pendingUniversalScene = {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: 'sw_write_episode',
      targetId: showName,
      targetName: showName,
      emoji: '✍️',
      title: `Writing ${showName}: ${sceneType}`,
      moodLabel: `Producer: ${boss} (${next.bossMood ?? 'Strict'})`,
      logIntro: intro,
      promptText: `Every writer in Mzansi is watching tonight's ${sceneType} script. What direction do I write for Episode ${(sw.episodesWritten % 26) + 1}?`,
      choices: [
        {
          id: 'kill_beloved',
          label: 'Kill off a beloved fan-favourite character in shocking finale',
          outcomeText: `Twitter/X exploded! Fans cried outside the studio, ratings jumped +14%, and ${boss} stared in awe!`,
          tone: 'milestone',
          fameDelta: 6,
          respectDelta: 5,
          workPerformanceDelta: 10,
          happinessDelta: 4,
          bossMood: 'Happy',
          memoryTag: `sw_ep_shock:${showName}`,
        },
        {
          id: 'shocking_twist',
          label: 'Drop a jaw-dropping family paternity & secret will twist',
          outcomeText: `Social media buzzed all week! Viewers flooded the timeline praising the sharp dialogue.`,
          tone: 'good',
          fameDelta: 4,
          respectDelta: 4,
          workPerformanceDelta: 8,
          happinessDelta: 5,
          bossMood: 'Happy',
          memoryTag: `sw_ep_twist:${showName}`,
        },
        {
          id: 'resurrect_dead',
          label: 'Bring a "dead" villain back through the funeral door',
          outcomeText: `Wild soapie chaos! Memes went viral across SA, though critics debated the realism.`,
          tone: 'good',
          fameDelta: 5,
          workPerformanceDelta: 5,
          happinessDelta: 6,
          memoryTag: `sw_ep_revive:${showName}`,
        },
        {
          id: 'safe_dialogue',
          label: 'Stick to safe, broadcaster-approved dialogue',
          outcomeText: `Clean delivery on deadline. ${boss} approved it smoothly, even if audiences wanted more spice.`,
          tone: 'normal',
          workPerformanceDelta: 4,
          smartsDelta: 1,
          bossMood: 'Happy',
          memoryTag: `sw_ep_safe:${showName}`,
        },
      ],
    };
    syncOccupationTemplateOnState(next);
    return { ok: true, isRoutine: false, msg: showName, tone: 'normal', state: next };
  }

  if (actionId === 'sw_develop_script') {
    const proj =
      sw.projects.find((p) => p.id === opts?.developProjectId) ??
      sw.projects[0];
    if (!proj) {
      return { ok: false, isRoutine: false, msg: 'Create a New Show / Script first so you have a project to develop!', tone: 'bad', state: prev };
    }
    const focusLabel =
      opts?.developFocus === 'research'
        ? 'field research & interviews'
        : opts?.developFocus === 'treatment'
        ? 'series treatment'
        : opts?.developFocus === 'pilot'
        ? 'pilot script draft'
        : opts?.developFocus === 'rewrite'
        ? 'page-one rewrite'
        : opts?.developFocus === 'table_read'
        ? 'actors table read'
        : 'script editor notes';
    const nextPct = proj.statusPct < 30 ? 30 : proj.statusPct < 60 ? 60 : 100;
    const nextStage: ScriptStageLabel = nextPct === 30 ? 'Treatment' : nextPct === 60 ? 'Pilot Script' : 'Full Script';
    proj.statusPct = nextPct;
    proj.stage = nextStage;
    proj.qualityPct = clamp(proj.qualityPct + 8, 20, 99);
    sw.writingSkill = clamp(sw.writingSkill + 4);
    const intro = `I worked on "${proj.title}" (${focusLabel}), pushing it to ${nextPct}% (${nextStage}). Broadcaster notes landed in my inbox.`;
    next.logs.push({
      id: `log_sw_dev_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: ${intro}`,
      tone: 'normal',
    });
    next.pendingUniversalScene = {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: 'sw_develop_script',
      targetId: proj.id,
      targetName: proj.title,
      emoji: '📝',
      title: `Broadcaster Notes: ${proj.title}`,
      moodLabel: `${nextStage} (${nextPct}%) · Quality ${proj.qualityPct}%`,
      logIntro: intro,
      promptText: `Channel executives sent tough red-pen notes on "${proj.title}": "Soften the township politics and add a romance subplot." What do I do?`,
      choices: [
        {
          id: 'compromise',
          label: 'Compromise smartly — keep the heart while sharpening pacing',
          outcomeText: `Executives loved my diplomacy and the story stayed sharp (${proj.stage} ${proj.statusPct}%).`,
          tone: 'milestone',
          respectDelta: 5,
          workPerformanceDelta: 8,
          smartsDelta: 2,
          memoryTag: `sw_dev_comp:${proj.id}`,
        },
        {
          id: 'fight_vision',
          label: 'Fight for my artistic vision on the boardroom call',
          outcomeText: `Bold stand! Younger producers respected my spine, though suits called me stubborn.`,
          tone: 'good',
          respectDelta: 4,
          fameDelta: 2,
          workPerformanceDelta: 3,
          memoryTag: `sw_dev_fight:${proj.id}`,
        },
        {
          id: 'accept_notes',
          label: 'Accept every note without argument to stay safe',
          outcomeText: `Smooth sign-off, though a little creative soul slipped out of the draft.`,
          tone: 'normal',
          workPerformanceDelta: 6,
          moneyDelta: 1200,
          memoryTag: `sw_dev_accept:${proj.id}`,
        },
      ],
    };
    syncOccupationTemplateOnState(next);
    return { ok: true, isRoutine: false, msg: proj.title, tone: 'normal', state: next };
  }

  if (actionId === 'sw_pitch_broadcaster' && opts?.pitch) {
    const proj = sw.projects.find((p) => p.id === opts.pitch!.projectId) ?? sw.projects[0];
    const br = SA_BROADCASTERS.find((b) => b.id === opts.pitch!.broadcasterId) ?? SA_BROADCASTERS[0];
    if (!proj) {
      return { ok: false, isRoutine: false, msg: 'Create a project in Create Script / New Show first!', tone: 'bad', state: prev };
    }
    if (sw.blacklistedBroadcasters.includes(br.name)) {
      return { ok: false, isRoutine: false, msg: `${br.name} blacklisted your pitches after past drama!`, tone: 'bad', state: prev };
    }
    const intro = `I walked into ${br.name} alongside ${opts.pitch.prodHouse} to pitch "${proj.title}" (${proj.stage}, ${proj.statusPct}% ready).`;
    next.logs.push({
      id: `log_sw_pitch_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: ${intro}`,
      tone: 'normal',
    });

    const readinessScore =
      sw.writingSkill * 0.45 +
      sw.industryRespect * 0.3 +
      proj.statusPct * 0.25 +
      proj.qualityPct * 0.2;
    const targetScore = br.minSkill + br.difficulty * 6;
    const canCommissionFull = proj.statusPct >= 60 && readinessScore >= targetScore + 12;
    const canCommissionPilot = proj.statusPct >= 30 && readinessScore >= targetScore - 4;
    const canDevDeal = readinessScore >= targetScore - 18;

    const dealOutcomeChoice: UniversalSceneChoice = canCommissionFull
      ? {
          id: 'passionate_pitch',
          label: 'Act out Scene 1 live & pitch the 3-season cliffhanger roadmap',
          outcomeText: `STANDING OVATION! ${br.name} & ${opts.pitch.prodHouse} commissioned "${proj.title}" for a FULL SERIES (+${fmtR(br.commissionFee)})! 🎬`,
          tone: 'milestone',
          moneyDelta: br.commissionFee,
          fameDelta: 12,
          respectDelta: 14,
          workPerformanceDelta: 15,
          happinessDelta: 14,
          memoryTag: `sw_pitch_full:${proj.id}:${br.id}:${opts.pitch.prodHouse}`,
        }
      : canCommissionPilot
      ? {
          id: 'passionate_pitch',
          label: 'Pitch the pilot hook & visual lookbook with confidence',
          outcomeText: `YES! ${br.name} commissioned the PILOT of "${proj.title}" with ${opts.pitch.prodHouse} (+${fmtR(Math.round(br.commissionFee * 0.45))})! 📺`,
          tone: 'milestone',
          moneyDelta: Math.round(br.commissionFee * 0.45),
          fameDelta: 7,
          respectDelta: 9,
          workPerformanceDelta: 10,
          happinessDelta: 10,
          memoryTag: `sw_pitch_pilot:${proj.id}:${br.id}:${opts.pitch.prodHouse}`,
        }
      : canDevDeal
      ? {
          id: 'passionate_pitch',
          label: 'Pitch a paid Development Deal to polish the pilot',
          outcomeText: `${br.name} liked the spark and signed a Development Deal with ${opts.pitch.prodHouse} (+${fmtR(br.devFee)})!`,
          tone: 'good',
          moneyDelta: br.devFee,
          fameDelta: 3,
          respectDelta: 5,
          workPerformanceDelta: 6,
          happinessDelta: 6,
          memoryTag: `sw_pitch_dev:${proj.id}:${br.id}:${opts.pitch.prodHouse}`,
        }
      : {
          id: 'passionate_pitch',
          label: 'Pitch boldly despite being early for this broadcaster tier',
          outcomeText: `${br.name} passed on "${proj.title}" for now ("Develop it further or start with Community TV / SABC first").`,
          tone: 'bad',
          happinessDelta: -4,
          respectDelta: 1,
          memoryTag: `sw_pitch_rej:${proj.id}`,
        };

    next.pendingUniversalScene = {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: 'sw_pitch_broadcaster',
      targetId: proj.id,
      targetName: `${br.name}`,
      emoji: '📡',
      title: `Pitching ${proj.title} to ${br.name}`,
      moodLabel: `${opts.pitch.prodHouse} · Reach ${br.audienceReachM}M viewers`,
      logIntro: intro,
      promptText: `The commissioning editor at ${br.name} asks: "Why will Mzansi stop everything to watch '${proj.title}' at 8 PM?"`,
      choices: [
        dealOutcomeChoice,
        {
          id: 'safe_budget',
          label: 'Pitch a tighter budget & safe family appeal',
          outcomeText: `Careful numbers earned polite nods — ${br.name} offered a modest development note (+R6,500 option).`,
          tone: 'good',
          moneyDelta: 6500,
          respectDelta: 3,
          workPerformanceDelta: 4,
          memoryTag: `sw_pitch_dev:${proj.id}:${br.id}:${opts.pitch.prodHouse}`,
        },
        {
          id: 'insult_suit',
          label: 'Snap that executives wouldn’t know a hit if it slapped them',
          outcomeText: `DISASTER! Security walked me out — ${br.name} froze my calls!`,
          tone: 'bad',
          happinessDelta: -10,
          respectDelta: -12,
          workPerformanceDelta: -8,
          memoryTag: `sw_pitch_ban:${br.name}`,
        },
      ],
    };
    syncOccupationTemplateOnState(next);
    return { ok: true, isRoutine: false, msg: br.name, tone: 'normal', state: next };
  }

  if (actionId === 'sw_apply_nfvf' && opts?.nfvf) {
    const proj = sw.projects.find((p) => p.id === opts.nfvf!.projectId) ?? sw.projects[0];
    const fund = SA_FILM_FUNDS.find((f) => f.id === opts.nfvf!.fundId) ?? SA_FILM_FUNDS[0];
    if (!proj) {
      return { ok: false, isRoutine: false, msg: 'Create a project in Create Script / New Show before applying for funding!', tone: 'bad', state: prev };
    }
    const grantAmt = randInt(fund.minAmt, fund.maxAmt);
    const strongChecklist = proj.statusPct >= 30 && proj.qualityPct >= fund.minQuality;
    const intro = `I submitted "${proj.title}" (Synopsis, Treatment, Writer CV, Budget & Chain of Title) to the ${fund.name}.`;
    next.logs.push({
      id: `log_sw_nfvf_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: ${intro}`,
      tone: 'normal',
    });
    next.pendingUniversalScene = {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: 'sw_apply_nfvf',
      targetId: proj.id,
      targetName: fund.name,
      emoji: '🏛️',
      title: `${fund.name}: ${proj.title}`,
      moodLabel: `Pool: ${fmtR(fund.minAmt)} – ${fmtR(fund.maxAmt)}`,
      logIntro: intro,
      promptText: `The ${fund.name} panel opens my dossier. Is my cultural impact & chain of title airtight?`,
      choices: [
        strongChecklist
          ? {
              id: 'panel_pitch',
              label: 'Present clean budget, SA crew plan & verified Chain of Title',
              outcomeText: `APPROVED! ${fund.name} awarded ${fmtR(grantAmt)} to "${proj.title}"! 🏛️💰`,
              tone: 'milestone',
              moneyDelta: grantAmt,
              respectDelta: 10,
              fameDelta: 5,
              happinessDelta: 12,
              memoryTag: `sw_nfvf_won:${proj.id}:${grantAmt}`,
            }
          : {
              id: 'panel_pitch',
              label: 'Submit early pack and hope panel waives full treatment',
              outcomeText: `Panel deferred the application: "Develop script beyond ${proj.statusPct}% and tighten quality above ${fund.minQuality}% first."`,
              tone: 'bad',
              happinessDelta: -3,
              smartsDelta: 2,
            },
        {
          id: 'coproducer_partner',
          label: 'Co-apply with a vetted SA production company',
          outcomeText: `${fund.name} approved a partial slate allocation (+${fmtR(Math.round(fund.minAmt * 0.65))}) cleanly!`,
          tone: 'good',
          moneyDelta: Math.round(fund.minAmt * 0.65),
          respectDelta: 6,
          memoryTag: `sw_nfvf_won:${proj.id}:${Math.round(fund.minAmt * 0.65)}`,
        },
      ],
    };
    syncOccupationTemplateOnState(next);
    return { ok: true, isRoutine: false, msg: fund.name, tone: 'normal', state: next };
  }

  if (actionId === 'sw_writers_room') {
    const intro = `I walked into the ${activeJob.workplace} Writers Room with coffee while beat cards covered the whiteboard.`;
    next.logs.push({ id: `log_sw_wr_${Date.now()}`, age: next.age, months: next.months ?? 0, text: `${agePrefix}: ${intro}`, tone: 'normal' });
    next.pendingUniversalScene = {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: 'sw_writers_room',
      targetId: 'writers_room',
      targetName: 'Writers Room',
      emoji: '🗣️',
      title: 'Mzansi Writers Room Showdown',
      moodLabel: `Rival: ${sw.rivalName} · Mentor: ${sw.mentorName}`,
      logIntro: intro,
      promptText: `${sw.rivalName} wants to cut my storyline arc and hand the credit to their friend. Meanwhile a junior storyliner is stuck. What do I do?`,
      choices: [
        {
          id: 'mentor_junior',
          label: 'Pitch a winning group arc & share credit fairly with the junior',
          outcomeText: `${sw.mentorName} praised my leadership — the whole Writers Room backed my Season 2 bible!`,
          tone: 'milestone',
          respectDelta: 8,
          workPerformanceDelta: 10,
          smartsDelta: 2,
          happinessDelta: 6,
          bossMood: 'Happy',
          memoryTag: 'sw_wr_mentor',
        },
        {
          id: 'fight_storyline',
          label: 'Confront Rival Writer directly over the whiteboard',
          outcomeText: `Heated shouting over whiteboards! I kept my storyline alive, though room tension spiked.`,
          tone: 'normal',
          respectDelta: 4,
          workPerformanceDelta: 5,
          happinessDelta: -3,
          memoryTag: 'sw_wr_clash',
        },
        {
          id: 'steal_credit',
          label: 'Quietly put ONLY my name on the junior writer’s outline (+R4,500)',
          outcomeText: `I pocketed the bonus fee, though whispers of credit theft spread behind my back.`,
          tone: 'bad',
          moneyDelta: 4500,
          respectDelta: -10,
          happinessDelta: -4,
          memoryTag: 'sw_wr_risk',
        },
      ],
    };
    return { ok: true, isRoutine: false, msg: 'Writers Room', tone: 'normal', state: next };
  }

  if (actionId === 'sw_on_set') {
    const intro = `I drove out to our township location shoot at 5 AM where cameras and rain clouds clashed.`;
    next.logs.push({ id: `log_sw_set_${Date.now()}`, age: next.age, months: next.months ?? 0, text: `${agePrefix}: ${intro}`, tone: 'normal' });
    next.pendingUniversalScene = {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: 'sw_on_set',
      targetId: 'on_set',
      targetName: 'On Set Production',
      emoji: '🎥',
      title: 'Chaos on Township Location Set',
      moodLabel: 'Budget tight · Rain threatening',
      logIntro: intro,
      promptText: `The lead actor keeps rewriting my emotional monologue and the director threatens to cut the best scene due to rain delays & budget cuts!`,
      choices: [
        {
          id: 'rewrite_rain',
          label: 'Rewrite the confrontation INTO the pouring rain on the spot',
          outcomeText: `Pure cinema!! Even the crew applauded when "Cut!" echoed through the street!`,
          tone: 'milestone',
          fameDelta: 6,
          respectDelta: 8,
          workPerformanceDelta: 10,
          happinessDelta: 7,
          memoryTag: 'sw_set_magic',
        },
        {
          id: 'defend_lines',
          label: 'Pull the lead actor aside and show them why every word matters',
          outcomeText: `They nailed the original lines on Take 2 and hugged me after wrap.`,
          tone: 'good',
          respectDelta: 5,
          workPerformanceDelta: 7,
          happinessDelta: 4,
          memoryTag: 'sw_set_magic',
        },
        {
          id: 'cut_corner',
          label: 'Let the director cut it and wrap early',
          outcomeText: `Finished on budget, though the aired episode felt noticeably hollow.`,
          tone: 'normal',
          workPerformanceDelta: 2,
          happinessDelta: -2,
        },
      ],
    };
    return { ok: true, isRoutine: false, msg: 'On Set', tone: 'normal', state: next };
  }

  if (actionId === 'sw_craft_training') {
    const intro = `I booked an intensive SA screenwriting craft training day (WGSA workshop, Final Draft shortcuts & multi-lingual Mzansi dialogue).`;
    next.logs.push({ id: `log_sw_craft_${Date.now()}`, age: next.age, months: next.months ?? 0, text: `${agePrefix}: ${intro}`, tone: 'normal' });
    next.pendingUniversalScene = {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: 'sw_craft_training',
      targetId: 'craft_training',
      targetName: 'Craft Training',
      emoji: '📚',
      title: 'Craft Training: Master the Page',
      moodLabel: `Writing ${sw.writingSkill}% · Creativity ${sw.creativity}%`,
      logIntro: intro,
      promptText: `Which Craft Training track do I lock into today?`,
      choices: [
        {
          id: 'wgsa_masterclass',
          label: 'Writers Guild of SA (WGSA) Masterclass & Contracts (-R600)',
          outcomeText: `Mastered act breaks, copyright protection & SA dialogue cadence! (+Writing Skill, +Smarts)`,
          tone: 'milestone',
          moneyDelta: next.money >= 600 ? -600 : 0,
          smartsDelta: 5,
          respectDelta: 4,
          workPerformanceDelta: 7,
          memoryTag: 'sw_craft_wgsa',
        },
        {
          id: 'final_draft_lang',
          label: 'Final Draft Formatting + isiZulu / Mzansi Slang Dialogue Study',
          outcomeText: `My scenes now read effortlessly like a real showrunner's bible!`,
          tone: 'good',
          smartsDelta: 4,
          happinessDelta: 3,
          workPerformanceDelta: 6,
          memoryTag: 'sw_craft_lang',
        },
      ],
    };
    return { ok: true, isRoutine: false, msg: 'Craft Training', tone: 'normal', state: next };
  }

  // ===============================================================
  // UNIVERSAL ACTIONS FOR ALL OTHER OCCUPATIONS (Actor, Musician, Doctor, Teacher, etc.)
  // ===============================================================
  const genericScenes: Record<
    string,
    { emoji: string; title: string; intro: string; prompt: string; c1: UniversalSceneChoice; c2: UniversalSceneChoice }
  > = {
    actor_audition: {
      emoji: '🎬',
      title: 'Johannesburg Casting Room',
      intro: `I stepped under bright studio lights at Auckland Park to audition for a prime-time role.`,
      prompt: `The casting director holds the script cold. How do I perform the monologue?`,
      c1: {
        id: 'all_out',
        label: 'Commit 100% with tears, dialect & raw Mzansi emotion',
        outcomeText: 'Silent room... then applause! Callbacks & bigger pay rolled straight in!',
        tone: 'milestone',
        moneyDelta: randInt(4500, 14000),
        fameDelta: 8,
        workPerformanceDelta: 10,
        happinessDelta: 6,
      },
      c2: {
        id: 'steady',
        label: 'Deliver clean, reliable TV soapie coverage',
        outcomeText: 'Solid take! Casting booked me for extra scenes this week.',
        tone: 'good',
        moneyDelta: 3200,
        fameDelta: 4,
        workPerformanceDelta: 6,
      },
    },
    music_record: {
      emoji: '🎹',
      title: 'Midnight Studio Session',
      intro: `I locked into the booth as the log-drum bass rattled the glass.`,
      prompt: `The beat drops hard at 114 BPM. Which direction do I take the track?`,
      c1: {
        id: 'anthem',
        label: 'Drop a gritty December anthem everyone can chant',
        outcomeText: 'DJs begged for the promo file before sunrise — streaming hype ignited!',
        tone: 'milestone',
        moneyDelta: randInt(6000, 22000),
        fameDelta: 9,
        workPerformanceDelta: 9,
        happinessDelta: 8,
      },
      c2: {
        id: 'soulful',
        label: 'Craft a soulful radio ballad with live harmonies',
        outcomeText: 'Clean vocal layers earned instant radio playlist love.',
        tone: 'good',
        moneyDelta: 4500,
        fameDelta: 5,
        workPerformanceDelta: 6,
      },
    },
    music_gig: {
      emoji: '🎤',
      title: 'Live Weekend Headliner',
      intro: `I walked backstage through cheering crowds waiting for my set.`,
      prompt: `Sound check ran late and the DJ deck glitch-tested my patience. How do I win the crowd?`,
      c1: {
        id: 'acapella',
        label: 'Grab the mic, sing acapella with fans & turn the whole venue electric',
        outcomeText: 'Videos went viral nationwide — promoter wired my full booking fee + bonus!',
        tone: 'milestone',
        moneyDelta: randInt(8000, 24000),
        fameDelta: 10,
        happinessDelta: 10,
      },
      c2: {
        id: 'pro_set',
        label: 'Keep composure & deliver a tight 45-minute set',
        outcomeText: 'Smooth groove, happy venue manager, clean payout.',
        tone: 'good',
        moneyDelta: 6500,
        fameDelta: 5,
      },
    },
    doc_rounds: {
      emoji: '🩺',
      title: 'Morning Medical Ward Rounds',
      intro: `I put on my stethoscope and led morning rounds through a packed South African hospital ward.`,
      prompt: `A young patient shows confusing symptoms that two senior nurses disagree on.`,
      c1: {
        id: 'deep_diag',
        label: 'Order targeted bloods & sit calmly with the family to get full history',
        outcomeText: 'Spot-on catch! Early diagnosis saved the patient’s recovery (+Smarts, +Respect).',
        tone: 'milestone',
        smartsDelta: 4,
        respectDelta: 8,
        workPerformanceDelta: 10,
        happinessDelta: 7,
      },
      c2: {
        id: 'standard',
        label: 'Follow standard clinic protocol smoothly',
        outcomeText: 'Patient stabilised cleanly and ward notes were spotless.',
        tone: 'good',
        smartsDelta: 2,
        workPerformanceDelta: 6,
      },
    },
    teach_lesson: {
      emoji: '📖',
      title: 'High-Stakes Classroom Hour',
      intro: `I stood at the chalkboard in front of 42 loud learners with exams approaching.`,
      prompt: `Half the back row looks ready to tune out. How do I spark focus?`,
      c1: {
        id: 'real_world',
        label: 'Turn the lesson into a lively real-Mzansi debate',
        outcomeText: 'Every hand shot up! Even the quietest learner aced the exit quiz.',
        tone: 'milestone',
        smartsDelta: 3,
        respectDelta: 7,
        workPerformanceDelta: 9,
        happinessDelta: 6,
      },
      c2: {
        id: 'strict_drill',
        label: 'Run quiet timed past-paper drills',
        outcomeText: 'Disciplined pace lifted the class average smoothly.',
        tone: 'good',
        workPerformanceDelta: 6,
        smartsDelta: 2,
      },
    },
  };

  const picked = genericScenes[actionId] ?? {
    emoji: '💼',
    title: `${activeJob.title} Action`,
    intro: `I stepped up at ${activeJob.workplace} (${activeJob.title}) to handle ${actionId.replace(/^[a-z]+_/, '').replace(/_/g, ' ')}.`,
    prompt: `${boss} (${next.bossMood ?? 'Strict'}) is watching closely. How do I handle this moment?`,
    c1: {
      id: 'excel',
      label: 'Go the extra mile with sharp preparation',
      outcomeText: `Executed cleanly! ${boss} praised my initiative across the workplace.`,
      tone: 'good',
      workPerformanceDelta: 9,
      respectDelta: 5,
      smartsDelta: 2,
      happinessDelta: 4,
      moneyDelta: actionId.includes('crime') ? randInt(1500, 3800) : actionId.includes('taxi') ? 950 : 0,
      bossMood: 'Happy',
    },
    c2: {
      id: 'steady',
      label: 'Deliver steady, no-drama reliability',
      outcomeText: `Solid output wrapped up right on time.`,
      tone: 'normal',
      workPerformanceDelta: 5,
      happinessDelta: 2,
    },
  };

  next.logs.push({
    id: `log_c_intro_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${picked.intro}`,
    tone: 'normal',
  });

  next.pendingUniversalScene = {
    id: `sc_${Date.now()}`,
    periodKey,
    category: 'boss',
    actionId,
    targetId: actionId,
    targetName: picked.title,
    emoji: picked.emoji,
    title: picked.title,
    logIntro: picked.intro,
    promptText: picked.prompt,
    choices: [picked.c1, picked.c2],
  };

  syncOccupationTemplateOnState(next);
  return { ok: true, isRoutine: false, msg: picked.title, tone: 'normal', state: next };
}

/**
 * Post-processes Scriptwriter-specific side effects when a pendingUniversalScene choice resolves!
 */
export function applyScriptwriterScenePostEffects<T extends CareerTemplateHostState>(
  next: T,
  memoryTag?: string
): void {
  if (!next.job && !next.scriptwriterStats) return;
  const sw = next.scriptwriterStats;
  if (!sw) return;

  if (memoryTag?.startsWith('sw_ep_')) {
    sw.writingSkill = clamp(sw.writingSkill + 3);
    sw.creativity = clamp(sw.creativity + 3);
    sw.burnout = clamp(sw.burnout + 5);
    if (memoryTag.startsWith('sw_ep_shock:')) {
      sw.socialBuzz = clamp(sw.socialBuzz + 16);
      sw.industryRespect = clamp(sw.industryRespect + 5);
      sw.producerMood = 'Happy';
    } else if (memoryTag.startsWith('sw_ep_twist:')) {
      sw.socialBuzz = clamp(sw.socialBuzz + 12);
      sw.industryRespect = clamp(sw.industryRespect + 4);
      sw.producerMood = 'Happy';
    } else if (memoryTag.startsWith('sw_ep_revive:')) {
      sw.socialBuzz = clamp(sw.socialBuzz + 18);
      sw.creativity = clamp(sw.creativity + 4);
    } else {
      sw.burnout = clamp(sw.burnout - 2);
    }
    const leadProj = sw.projects.find((p) => p.dealStatus === 'Full Series' || p.dealStatus === 'Commissioned Pilot');
    if (leadProj) {
      leadProj.episodes += 1;
      leadProj.ratingsPct = clamp(leadProj.ratingsPct + randInt(2, 9), 15, 98);
      leadProj.audienceMillions = Math.round((leadProj.audienceMillions + 0.3) * 10) / 10;
    }
  } else if (memoryTag?.startsWith('sw_dev_')) {
    const [, projId] = memoryTag.split(':');
    const proj = sw.projects.find((p) => p.id === projId);
    if (memoryTag.startsWith('sw_dev_fight:') && proj) {
      sw.creativeFreedom = clamp(sw.creativeFreedom + 8);
      proj.qualityPct = clamp(proj.qualityPct + 5);
    } else if (memoryTag.startsWith('sw_dev_comp:')) {
      sw.industryRespect = clamp(sw.industryRespect + 5);
      sw.creativeFreedom = clamp(sw.creativeFreedom + 3);
    } else {
      sw.creativeFreedom = clamp(sw.creativeFreedom - 4);
    }
  } else if (memoryTag?.startsWith('sw_pitch_full:') || memoryTag?.startsWith('sw_pitch_pilot:') || memoryTag?.startsWith('sw_pitch_dev:')) {
    const [kind, projId, brId, prodHouse] = memoryTag.split(':');
    const proj = sw.projects.find((p) => p.id === projId);
    const br = SA_BROADCASTERS.find((b) => b.id === brId);
    if (proj && br) {
      proj.broadcaster = br.name;
      proj.prodHouse = prodHouse ?? 'Tshedza Pictures';
      if (kind === 'sw_pitch_full') {
        proj.dealStatus = 'Full Series';
        proj.stage = 'Aired Hit';
        proj.statusPct = 100;
        proj.episodes = Math.max(proj.episodes, 13);
        proj.ratingsPct = clamp(52 + Math.round(proj.qualityPct * 0.35), 40, 96);
        proj.audienceMillions = br.audienceReachM;
        proj.revenue += br.commissionFee;
        sw.industryRespect = clamp(sw.industryRespect + 12);
        sw.fame = clamp(sw.fame + 10);
      } else if (kind === 'sw_pitch_pilot') {
        proj.dealStatus = 'Commissioned Pilot';
        proj.stage = 'Commissioned';
        proj.statusPct = Math.max(proj.statusPct, 80);
        proj.episodes = Math.max(proj.episodes, 1);
        proj.ratingsPct = clamp(42 + Math.round(proj.qualityPct * 0.3), 30, 88);
        proj.audienceMillions = Math.round(br.audienceReachM * 0.55 * 10) / 10;
        proj.revenue += Math.round(br.commissionFee * 0.45);
        sw.industryRespect = clamp(sw.industryRespect + 8);
        sw.fame = clamp(sw.fame + 6);
      } else {
        proj.dealStatus = 'Development Deal';
        proj.statusPct = Math.max(proj.statusPct, 45);
        proj.revenue += br.devFee;
        sw.industryRespect = clamp(sw.industryRespect + 4);
      }
    }
  } else if (memoryTag?.startsWith('sw_pitch_ban:')) {
    const [, brName] = memoryTag.split(':');
    if (brName && !sw.blacklistedBroadcasters.includes(brName)) {
      sw.blacklistedBroadcasters.push(brName);
    }
    sw.industryRespect = clamp(sw.industryRespect - 10);
  } else if (memoryTag?.startsWith('sw_nfvf_won:')) {
    const [, projId, amtStr] = memoryTag.split(':');
    const amt = Number(amtStr) || 120000;
    const proj = sw.projects.find((p) => p.id === projId);
    if (proj) {
      proj.revenue += amt;
      proj.statusPct = Math.max(proj.statusPct, 75);
    }
    sw.nfvfGrantsWon += 1;
    sw.industryRespect = clamp(sw.industryRespect + 7);
  } else if (memoryTag === 'sw_wr_mentor') {
    sw.industryRespect = clamp(sw.industryRespect + 6);
    sw.writingSkill = clamp(sw.writingSkill + 3);
  } else if (memoryTag === 'sw_wr_clash') {
    sw.creativeFreedom = clamp(sw.creativeFreedom + 6);
    sw.burnout = clamp(sw.burnout + 6);
  } else if (memoryTag === 'sw_wr_risk') {
    sw.industryRespect = clamp(sw.industryRespect - 12);
    sw.burnout = clamp(sw.burnout + 4);
  } else if (memoryTag === 'sw_set_magic') {
    sw.writingSkill = clamp(sw.writingSkill + 3);
    sw.creativity = clamp(sw.creativity + 4);
    sw.industryRespect = clamp(sw.industryRespect + 6);
  } else if (memoryTag === 'sw_craft_wgsa' || memoryTag === 'sw_craft_lang') {
    sw.writingSkill = clamp(sw.writingSkill + 6);
    sw.creativity = clamp(sw.creativity + 4);
    sw.burnout = clamp(sw.burnout - 8);
  }

  // Automatic Rank 1..10 check
  for (let i = SCRIPTWRITER_RANKS.length - 1; i >= 0; i--) {
    const r = SCRIPTWRITER_RANKS[i];
    if (sw.writingSkill >= r.minSkill && sw.industryRespect >= r.minRep && r.rank > sw.rankIndex) {
      sw.rankIndex = r.rank;
      if (next.job && resolveCareerTemplateId(next.job) === 'scriptwriter') {
        next.job.title = r.title;
        next.job.monthlySalary = Math.max(next.job.monthlySalary, r.basePay);
        next.job.promotions = Math.max(next.job.promotions ?? 0, r.rank - 3);
      }
      const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
      next.logs.push({
        id: `log_sw_rank_${Date.now()}`,
        age: next.age,
        months: next.months ?? 0,
        text: `${agePrefix}: I climbed the South African TV ladder to Rank ${r.rank}: ${r.title}! (${fmtR(next.job?.monthlySalary ?? r.basePay)}/mo)`,
        tone: 'milestone',
        effects: [{ label: `Rank ${r.rank}: ${r.title}`, positive: true }],
      });
      break;
    }
  }
  syncOccupationTemplateOnState(next);
}

/**
 * South African Awards Season, Media & Ratings Events for Scriptwriters / Entertainment careers!
 */
export interface SaMediaEventDef {
  eventKey: string;
  title: string;
  emoji: string;
  storyText: string;
  logText: string;
  choices: { id: string; label: string }[];
}

export function pickScriptwriterAgeUpEvent(
  sw: ScriptwriterCareerState,
  age: number,
  months: number,
  jobTitle: string
): SaMediaEventDef | null {
  // Yearly Awards Season around month 0 or 5 once age >= 20 and episode/project activity exists
  const hasCredits = sw.episodesWritten >= 1 || sw.projects.some((p) => p.statusPct >= 30);
  if (hasCredits && age > sw.lastAwardSeasonAge && months <= 5 && Math.random() < 0.65) {
    sw.lastAwardSeasonAge = age;
    const isIntl = sw.rankIndex >= 8 || sw.fame >= 65 || sw.industryRespect >= 75;
    const awards = isIntl
      ? [
          { name: 'AMVCA Best Writer (Lagos)', venue: 'Eko Hotel & Suites, Lagos' },
          { name: 'Cannes Series Showcase', venue: 'Palais des Festivals, Cannes' },
          { name: 'Toronto TIFF / Sundance Screenplay Spotlight', venue: 'International Festival Carpet' },
          { name: 'Academy Awards (Oscars) Best International Nominee', venue: 'Dolby Theatre, Hollywood' },
        ]
      : [
          { name: 'SAFTAs Golden Horn (Best TV Script)', venue: 'Gallagher Convention Centre, Midrand' },
          { name: 'Durban International Film Festival (DIFF)', venue: 'Suncoast Cinema, Durban' },
          { name: 'Joburg Film Festival', venue: 'Sandton Convention Centre' },
          { name: 'kykNET Silwerskerm Festival', venue: 'Camps Bay, Cape Town' },
          { name: 'Writers Guild of SA (WGSA) Muse Award', venue: 'Johannesburg Market Theatre' },
        ];
    const picked = awards[Math.floor(Math.random() * (isIntl && Math.random() < 0.25 ? 4 : Math.min(3, awards.length)))];
    return {
      eventKey: `sw_award_season:${picked.name}`,
      title: `${picked.name}`,
      emoji: '🏆',
      storyText: `Red carpet cameras flashed at ${picked.venue}! My work as ${jobTitle} earned a nomination at the ${picked.name}.`,
      logText: `I walked the red carpet at ${picked.venue} nominated for ${picked.name}.`,
      choices: [
        { id: 'humble_speech', label: 'Thank SA crew, mama & township storytellers on stage' },
        { id: 'bold_call', label: 'Call for fair writer royalties & creator ownership live on TV' },
        { id: 'skip_afterparty', label: 'Slip out quietly to network with commissioners' },
      ],
    };
  }

  // Media or Ratings events (~35% chance when eligible)
  if (!hasCredits || Math.random() > 0.35) return null;

  const mediaOrRatings: SaMediaEventDef[] = [
    {
      eventKey: 'sw_media_podcast',
      title: 'Podcast and Chill Invitation',
      emoji: '🎙️',
      storyText: `Podcast and Chill invited me to spill tea about why that beloved soapie character died — while Sowetan and Daily Sun want front-page quotes!`,
      logText: `I got invited onto Podcast and Chill with Sowetan watching every word.`,
      choices: [
        { id: 'spill_tea', label: 'Drop spicy behind-the-scenes stories (Fame ++, Producer risky)' },
        { id: 'classy_promo', label: 'Promote the show respectfully & keep secrets safe' },
      ],
    },
    {
      eventKey: 'sw_media_morning_live',
      title: 'SABC Morning Live & Drum Magazine',
      emoji: '📺',
      storyText: `SABC Morning Live and Drum Magazine booked me at 06:30 after last night’s wedding episode caused viral fan protests!`,
      logText: `I went live on SABC Morning Live after fans protested our last episode twist.`,
      choices: [
        { id: 'own_twist', label: 'Stand proudly behind the storytelling & tease next Friday' },
        { id: 'soothe_fans', label: 'Reassure angry fans & hint at justice coming soon' },
      ],
    },
    {
      eventKey: 'sw_ratings_derby',
      title: 'Loadshedding vs Chiefs vs Pirates Derby Night',
      emoji: '⚡',
      storyText: `Stage 6 Loadshedding hit right before tonight’s 8 PM funeral episode — AND Kaizer Chiefs vs Orlando Pirates kicks off at the same time!`,
      logText: `Stage 6 Loadshedding and the Soweto Derby threatened tonight’s broadcast ratings.`,
      choices: [
        { id: 'social_clip', label: 'Drop a 45-second spoiler-free TikTok hook before kickoff' },
        { id: 'repeat_slot', label: 'Push broadcaster for a Sunday 6 PM omnibus & Showmax drop' },
      ],
    },
    {
      eventKey: 'sw_ratings_december',
      title: 'Payday Weekend & December Festive Special',
      emoji: '🎄',
      storyText: `Payday weekend collides with our huge December festive double-bill, and a church group complained about the villain’s storyline!`,
      logText: `Our December festive special sparked debate between church groups and viewers.`,
      choices: [
        { id: 'keep_edge', label: 'Defend the drama loudly — ratings climb to #1 in Mzansi!' },
        { id: 'tone_down', label: 'Soften one scene peacefully to calm sponsors' },
      ],
    },
  ];
  return mediaOrRatings[Math.floor(Math.random() * mediaOrRatings.length)];
}
