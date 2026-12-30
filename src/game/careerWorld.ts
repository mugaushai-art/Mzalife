import type { CharacterAppearance, Gender } from './types';
import { normalizeCharacterMood } from './personalityAndOffices';
import type { CharacterMood, OfficeNpcState } from './personalityAndOffices';
import type {
  LogItem,
  RaceBackground,
  SimState,
  SituationCharacter,
} from './mylife';
import { createLedgerEntry } from './worldLedgerAndPolitics';
import { createPrisonSentence } from './copsAndPrison';

export type CareerWorldId =
  | 'crime'
  | 'president'
  | 'ceo'
  | 'teacher'
  | 'doctor'
  | 'police'
  | 'spaza'
  | 'taxi'
  | 'soccer'
  | 'music'
  | 'normal_job';

export interface CareerWorldMetrics {
  worldId: CareerWorldId;
  jobKey: string;
  jobTitle: string;
  dangerLevel: number; // 0..100 (Crime / street heat)
  mafiaRespect: number; // 0..100 (Crime)
  approvalRating: number; // 0..100 (President)
  powerLevel: number; // 0..100 (President)
  protestsCount: number;
  companyValue: number; // ZAR (CEO)
  ceoStress: number; // 0..100 (CEO)
  workersCount: number;
  studentRespect: number; // 0..100 (Teacher)
  jobRespect: number; // 0..100 (General career pride)
}

export interface PendingCareerTransformPopup {
  jobKey: string;
  jobTitle: string;
  worldId: CareerWorldId;
  headline: string;
  summary: string;
  avatarEmoji: string;
  lifestyleLabel: string;
}

export interface CareerScenarioChoice {
  id: string;
  label: string;
  deathRisk?: number;
  jailRisk?: number;
}

export type SoccerJobRole = 'player' | 'coach' | 'referee';

export interface CareerScenarioDef {
  id: string;
  worldId: CareerWorldId;
  soccerRoles?: SoccerJobRole[];
  title: string;
  emoji: string;
  description: string;
  character: {
    name: string;
    role: string;
    gender: Gender;
    race: RaceBackground;
    personality: SituationCharacter['personality'];
    traitsLabel: string;
    defaultMood: CharacterMood;
    speechLine: string;
    appearance: CharacterAppearance;
  };
  choices: CareerScenarioChoice[];
}

export interface CareerOfficeActionDef {
  id: string;
  label: string;
  sublabel?: string;
  tone?: 'normal' | 'danger' | 'money';
}

export interface CareerOfficeMeta {
  worldId: CareerWorldId;
  signTitle: string;
  signSubtitle: string;
  doorLabel: string;
  npcName: string;
  roleTitle: string;
  immutableTraits: string;
  defaultMood: CharacterMood;
  gender: Gender;
  appearance: CharacterAppearance;
  accentText: string;
  signBorder: string;
  doorColor: string;
  deskColor: string;
  propsRow: string;
  badgeBg: string;
  greeting: (sim: SimState, mood: CharacterMood) => string;
  actions: CareerOfficeActionDef[];
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function formatR(n: number): string {
  const abs = Math.round(Math.abs(n)).toLocaleString('en-ZA');
  return n < 0 ? `-R${abs}` : `R${abs}`;
}

export function resolveCareerWorldId(sim: Pick<SimState, 'job' | 'politicalOffice' | 'gang'>): CareerWorldId | null {
  if (sim.politicalOffice?.roleId === 'president' || sim.job?.id === 'president_republic') {
    return 'president';
  }
  if (!sim.job) {
    if (sim.gang) return 'crime';
    return null;
  }

  const id = sim.job.id.toLowerCase();
  const title = sim.job.title.toLowerCase();
  const sector = (sim.job.sector ?? '').toLowerCase();

  if (
    sector === 'criminal' ||
    ['street_pickpocket', 'dealer', 'car_thief', 'smuggler_runner', 'syndicate_enforcer', 'hitman', 'heist_planner', 'gang_boss'].includes(id)
  ) {
    return 'crime';
  }
  if (id === 'president_republic' || title.includes('president')) {
    return 'president';
  }
  if (id === 'corporate_ceo' || id === 'cto_exec' || title.includes('ceo') || title.includes('chief executive')) {
    return 'ceo';
  }
  if (id === 'teacher' || id === 'school_principal' || id === 'university_lecturer' || sector === 'education') {
    return 'teacher';
  }
  if (
    id === 'doctor' ||
    id === 'surgeon' ||
    id === 'nurse' ||
    id === 'enrolled_nurse' ||
    id === 'paramedic' ||
    sector === 'healthcare'
  ) {
    return 'doctor';
  }
  if (id === 'police_officer' || id === 'saps_detective' || id === 'hawks_investigator' || title.includes('police') || title.includes('metro cop')) {
    return 'police';
  }
  if (id === 'spaza_worker' || title.includes('spaza')) {
    return 'spaza';
  }
  if (id === 'taxi_driver' || title.includes('taxi')) {
    return 'taxi';
  }
  if (
    sector === 'sport' ||
    id === 'soccer_player' ||
    id === 'soccer_ref' ||
    title.includes('soccer') ||
    title.includes('football') ||
    title.includes('referee') ||
    title.includes('coach')
  ) {
    return 'soccer';
  }
  if (sector === 'music' || id === 'amapiano_artist' || id === 'club_dj' || id === 'music_producer') {
    return 'music';
  }
  return 'normal_job';
}

export function resolveSoccerJobRole(sim: Pick<SimState, 'job' | 'refereeCareer'>): SoccerJobRole {
  const id = (sim.job?.id ?? '').toLowerCase();
  const title = (sim.job?.title ?? '').toLowerCase();
  if (id === 'soccer_ref' || id.includes('referee') || title.includes('referee') || title.includes('match official')) {
    return 'referee';
  }
  if (id.includes('coach') || id.includes('manager') || title.includes('coach') || title.includes('manager')) {
    return 'coach';
  }
  if (!sim.job && sim.refereeCareer) {
    return 'referee';
  }
  return 'player';
}

export function getCareerAvatarEmoji(worldId: CareerWorldId | null, inPrison?: boolean): string {
  if (inPrison) return '🔒';
  switch (worldId) {
    case 'crime':
      return '🔫';
    case 'president':
      return '🏛️';
    case 'ceo':
      return '💼';
    case 'teacher':
      return '📚';
    case 'doctor':
      return '🩺';
    case 'police':
      return '🚓';
    case 'spaza':
      return '🏪';
    case 'taxi':
      return '🚐';
    case 'soccer':
      return '⚽';
    case 'music':
      return '🎤';
    case 'normal_job':
      return '💼';
    default:
      return '';
  }
}

export function getCareerWorldTransformPopup(jobTitle: string, worldId: CareerWorldId, jobKey: string): PendingCareerTransformPopup {
  const map: Record<CareerWorldId, { headline: string; summary: string; avatarEmoji: string; lifestyleLabel: string }> = {
    crime: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'Welcome to the underworld. Street crews watch your back, Don "Big Boss" assigns high-stakes jobs, and SAPS raids & rival hits loom every 6 months.',
      avatarEmoji: '🔫',
      lifestyleLabel: 'LIFESTYLE: GANG LIFE',
    },
    president: {
      headline: `YOU ARE NOW THE ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'Union Buildings in Pretoria is your command centre. Manage national crises, cabinet scandals, protests outside the gates, and Eskom load shedding.',
      avatarEmoji: '🇿🇦',
      lifestyleLabel: 'LIFESTYLE: PRESIDENT',
    },
    ceo: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'Welcome to Sandton 20th Floor. Stock markets, Durban port delays, worker strikes, investor sharks, and R10M government tenders now define your days.',
      avatarEmoji: '🏙️',
      lifestyleLabel: 'LIFESTYLE: CEO',
    },
    teacher: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'Your days revolve around noisy classrooms, 2am exam marking, angry parents, and guiding Mzansi learners.',
      avatarEmoji: '📚',
      lifestyleLabel: 'LIFESTYLE: TEACHER',
    },
    doctor: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: '12-hour night shifts, saving lives under pressure, stockouts, and grateful patients are now your everyday reality.',
      avatarEmoji: '🩺',
      lifestyleLabel: 'LIFESTYLE: HOSPITAL & CLINIC',
    },
    police: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'SAPS patrol shifts, foot chases, corrupt bribes to resist, and protecting the community now lead your life story.',
      avatarEmoji: '🚓',
      lifestyleLabel: 'LIFESTYLE: SAPS FORCE',
    },
    spaza: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'Manage morning bread queues, neighbourhood credit books, wholesaler trips, and security at the corner shop.',
      avatarEmoji: '🏪',
      lifestyleLabel: 'LIFESTYLE: SPAZA LIFE',
    },
    taxi: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'Early 4am rank calls, dodging Metro fines, Quantum breakdowns, and fare runners now rule your hustle.',
      avatarEmoji: '🚐',
      lifestyleLabel: 'LIFESTYLE: TAXI RANK',
    },
    soccer: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'PSL floodlights, derby pressure, hamstring scares, and European transfer offers now shape your fame.',
      avatarEmoji: '⚽',
      lifestyleLabel: 'LIFESTYLE: PRO SOCCER',
    },
    music: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'Late-night Amapiano studio sessions, label contract traps, fan mobs, and chart battles define your career.',
      avatarEmoji: '🎤',
      lifestyleLabel: 'LIFESTYLE: MUSIC STAR',
    },
    normal_job: {
      headline: `YOU ARE NOW A ${jobTitle.toUpperCase()}. YOUR WORLD HAS CHANGED.`,
      summary: 'Over half your life events now revolve around workplace ambitions, deadlines, clients, and office politics.',
      avatarEmoji: '💼',
      lifestyleLabel: `LIFESTYLE: ${jobTitle.toUpperCase()}`,
    },
  };

  const spec = map[worldId];
  return {
    jobKey,
    jobTitle,
    worldId,
    ...spec,
  };
}

export function createDefaultCareerMetrics(worldId: CareerWorldId, jobTitle: string, jobKey: string, prev?: Partial<CareerWorldMetrics>): CareerWorldMetrics {
  return {
    worldId,
    jobKey,
    jobTitle,
    dangerLevel: worldId === 'crime' ? Math.max(25, prev?.dangerLevel ?? 35) : prev?.dangerLevel ?? 10,
    mafiaRespect: worldId === 'crime' ? Math.max(15, prev?.mafiaRespect ?? 20) : prev?.mafiaRespect ?? 10,
    approvalRating: worldId === 'president' ? (prev?.worldId === 'president' ? prev.approvalRating ?? 62 : 62) : prev?.approvalRating ?? 55,
    powerLevel: worldId === 'president' ? (prev?.worldId === 'president' ? prev.powerLevel ?? 75 : 75) : prev?.powerLevel ?? 50,
    protestsCount: prev?.protestsCount ?? 0,
    companyValue: worldId === 'ceo' ? Math.max(500000, prev?.companyValue ?? 2500000) : prev?.companyValue ?? 1000000,
    ceoStress: worldId === 'ceo' ? (prev?.worldId === 'ceo' ? prev.ceoStress ?? 32 : 32) : prev?.ceoStress ?? 20,
    workersCount: prev?.workersCount ?? 45,
    studentRespect: worldId === 'teacher' ? (prev?.studentRespect ?? 65) : prev?.studentRespect ?? 60,
    jobRespect: prev?.jobRespect ?? 60,
  };
}

export function ensureCareerMetrics(sim: SimState): CareerWorldMetrics | null {
  const worldId = resolveCareerWorldId(sim);
  if (!worldId) return null;
  const jobTitle = sim.politicalOffice?.roleId === 'president'
    ? sim.politicalOffice.title
    : sim.job?.title ?? (sim.gang ? `${sim.gang.name} Runner` : 'Hustler');
  const jobKey = `${worldId}:${sim.job?.id ?? sim.politicalOffice?.roleId ?? 'gang'}`;
  if (sim.careerWorldMetrics && sim.careerWorldMetrics.worldId === worldId) {
    return sim.careerWorldMetrics;
  }
  return createDefaultCareerMetrics(worldId, jobTitle, jobKey, sim.careerWorldMetrics ?? undefined);
}

export function getDangerLevelLabel(danger: number): { label: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'; toneClass: string } {
  if (danger >= 80) return { label: 'CRITICAL', toneClass: 'text-red-300 border-red-400/50 bg-red-600/30' };
  if (danger >= 50) return { label: 'HIGH', toneClass: 'text-red-200 border-red-400/40 bg-red-500/25' };
  if (danger >= 25) return { label: 'MEDIUM', toneClass: 'text-amber-200 border-amber-400/40 bg-amber-500/20' };
  return { label: 'LOW', toneClass: 'text-emerald-200 border-emerald-400/35 bg-emerald-500/15' };
}

export function getCareerLifestyleSummary(sim: SimState): {
  worldId: CareerWorldId;
  headline: string;
  metricBadges: { label: string; tone?: 'danger' | 'good' | 'warn' | 'gold' }[];
  bannerBgClass: string;
} | null {
  const worldId = resolveCareerWorldId(sim);
  if (!worldId || sim.prison?.inPrison) return null;
  const m = ensureCareerMetrics(sim)!;

  switch (worldId) {
    case 'crime': {
      const dl = getDangerLevelLabel(m.dangerLevel);
      return {
        worldId,
        headline: `LIFESTYLE: GANG LIFE · DANGER LEVEL: ${dl.label}`,
        metricBadges: [
          { label: `Danger ${m.dangerLevel}%`, tone: m.dangerLevel >= 50 ? 'danger' : 'warn' },
          { label: `Mafia Respect ${m.mafiaRespect}%`, tone: 'gold' },
        ],
        bannerBgClass: 'bg-[#1D0B11] border-red-500/35 text-red-100',
      };
    }
    case 'president': {
      const approval = sim.politicalOffice?.approvalRating ?? m.approvalRating;
      return {
        worldId,
        headline: `LIFESTYLE: PRESIDENT · POWER LEVEL: ${m.powerLevel}%`,
        metricBadges: [
          { label: `Approval ${approval}%`, tone: approval >= 50 ? 'good' : 'danger' },
          { label: `Protests ${m.protestsCount}`, tone: m.protestsCount > 2 ? 'warn' : 'good' },
        ],
        bannerBgClass: 'bg-[#0C1D36] border-amber-400/35 text-amber-50',
      };
    }
    case 'ceo':
      return {
        worldId,
        headline: `LIFESTYLE: CEO · COMPANY VALUE: ${formatR(m.companyValue)}`,
        metricBadges: [
          { label: `Stress ${m.ceoStress}%`, tone: m.ceoStress >= 65 ? 'danger' : 'warn' },
          { label: `Staff ${m.workersCount}`, tone: 'good' },
        ],
        bannerBgClass: 'bg-[#101828] border-cyan-400/35 text-cyan-50',
      };
    case 'teacher':
      return {
        worldId,
        headline: `LIFESTYLE: TEACHER · STUDENT RESPECT: ${m.studentRespect}%`,
        metricBadges: [{ label: `School Standing ${Math.max(0, 60 + (sim.schoolBonus ?? 0))}%`, tone: 'good' }],
        bannerBgClass: 'bg-[#122620] border-emerald-400/35 text-emerald-50',
      };
    case 'doctor':
      return {
        worldId,
        headline: `LIFESTYLE: MEDICAL WARD · RESPECT: ${m.jobRespect}%`,
        metricBadges: [{ label: sim.job?.title ?? 'Doctor / Nurse', tone: 'good' }],
        bannerBgClass: 'bg-[#11262D] border-teal-400/35 text-teal-50',
      };
    case 'police':
      return {
        worldId,
        headline: `LIFESTYLE: SAPS FORCE · RESPECT: ${m.jobRespect}%`,
        metricBadges: [{ label: 'On Duty', tone: 'gold' }],
        bannerBgClass: 'bg-[#101D3B] border-blue-400/35 text-blue-50',
      };
    case 'spaza':
      return {
        worldId,
        headline: `LIFESTYLE: SPAZA OWNER · SHOP TRUST: ${m.jobRespect}%`,
        metricBadges: [{ label: 'Corner Storefront', tone: 'gold' }],
        bannerBgClass: 'bg-[#261A0E] border-amber-400/35 text-amber-50',
      };
    case 'taxi':
      return {
        worldId,
        headline: `LIFESTYLE: TAXI DRIVER · RANK REP: ${m.jobRespect}%`,
        metricBadges: [{ label: 'Route Bosses', tone: 'warn' }],
        bannerBgClass: 'bg-[#1F1A0F] border-yellow-400/35 text-yellow-50',
      };
    case 'soccer':
      return {
        worldId,
        headline: `LIFESTYLE: PRO SOCCER · FANS: ${m.jobRespect}%`,
        metricBadges: [{ label: `Skill ${sim.footballSkill ?? 65}%`, tone: 'good' }],
        bannerBgClass: 'bg-[#0C2617] border-green-400/35 text-green-50',
      };
    case 'music':
      return {
        worldId,
        headline: `LIFESTYLE: MUSIC ARTIST · HYPE: ${sim.musicFame ?? m.jobRespect}%`,
        metricBadges: [{ label: 'Mzansi Charts', tone: 'gold' }],
        bannerBgClass: 'bg-[#251036] border-purple-400/35 text-purple-50',
      };
    default:
      return {
        worldId,
        headline: `LIFESTYLE: ${m.jobTitle.toUpperCase()}`,
        metricBadges: [{ label: `Career Rep ${m.jobRespect}%`, tone: 'good' }],
        bannerBgClass: 'bg-[#18202C] border-white/20 text-white',
      };
  }
}

export function getCareerNpcTransformation(
  worldId: CareerWorldId | null,
  relation: string,
  index: number
): { iconOverride?: string; badgeText?: string; attireLabel?: string } {
  if (!worldId) return {};
  if (worldId === 'crime') {
    const badges = ['🕶️ Street Hoodie', '⛓️ Gold Chain Crew', '🧢 Corner Lookout', '🧥 Trap Runner'];
    return {
      iconOverride: index % 2 === 0 ? '🕶️' : '🧢',
      badgeText: badges[index % badges.length],
      attireLabel: 'Black hoodie, cap & street ink',
    };
  }
  if (worldId === 'president') {
    const isClose = /mom|dad|son|daughter|wife|husband/i.test(relation);
    return {
      iconOverride: isClose ? '🏛️' : index % 3 === 0 ? '🕶️' : '👔',
      badgeText: isClose ? 'First Family' : index % 3 === 0 ? 'Presidential Detail' : 'Cabinet / Press',
      attireLabel: 'Tailored suit & Union Buildings badge',
    };
  }
  if (worldId === 'ceo') {
    return {
      iconOverride: '💼',
      badgeText: index % 2 === 0 ? 'Sandton Exec' : 'Boardroom Circle',
      attireLabel: 'Corporate suit & luxury watch',
    };
  }
  if (worldId === 'doctor') {
    return { iconOverride: '🩺', badgeText: 'Medical Circle' };
  }
  if (worldId === 'police') {
    return { iconOverride: '🚓', badgeText: 'Blue Line Circle' };
  }
  if (worldId === 'teacher') {
    return { iconOverride: '📚', badgeText: 'School Community' };
  }
  return {};
}

// =========================================================================
// CAREER WORLD SCENARIO CATALOG (All Career Worlds + Gun Drama + Mafia Boss)
// =========================================================================

const DEFAULT_MALE_STREET: CharacterAppearance = {
  skinTone: '#5C3824',
  hairColor: '#111827',
  hairStyle: 'fade',
  hasGlasses: false,
};

const DEFAULT_SUIT_EXEC: CharacterAppearance = {
  skinTone: '#8D5524',
  hairColor: '#1E293B',
  hairStyle: 'short',
  hasGlasses: true,
};

const DEFAULT_FEMALE_PRO: CharacterAppearance = {
  skinTone: '#6F432A',
  hairColor: '#111827',
  hairStyle: 'braids',
  hasGlasses: false,
};

export const CAREER_WORLD_SCENARIOS: CareerScenarioDef[] = [
  // -------------------- 1. CRIME / GANG LIFE --------------------
  {
    id: 'cw_crime_cops_chase',
    worldId: 'crime',
    title: 'SAPS Flying Squad Chase!',
    emoji: '🚓',
    description: 'Blue lights flash behind your car on the township road. Two SAPS vans block the corner ahead!',
    character: {
      name: 'Constable Mabena',
      role: 'SAPS Flying Squad',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Strict + Relentless + Armed',
      defaultMood: 'Angry',
      speechLine: '"Hands where I can see them! Do NOT reach for your waist!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'run', label: 'Run through the narrow shacks 🏃', jailRisk: 35 },
      { id: 'hide_spaza', label: 'Hide inside Uncle Jabu’s Spaza 🏪', jailRisk: 18 },
      { id: 'surrender', label: 'Surrender calmly ✋', jailRisk: 90 },
    ],
  },
  {
    id: 'cw_crime_lost_drugs',
    worldId: 'crime',
    title: 'The Package Vanished — Don Is Furious!',
    emoji: '📦',
    description: 'R45,000 worth of product went missing on your shift. Don "Big Boss" locks the hideout door and stares straight at you.',
    character: {
      name: 'Don "Big Boss"',
      role: 'Mafia Boss',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Ruthless + Calm + Dangerous',
      defaultMood: 'Angry',
      speechLine: '"My stock doesn’t evaporate. Fix this tonight or you pay in blood."',
      appearance: { skinTone: '#4B2D1B', hairColor: '#0F172A', hairStyle: 'fade', hasGlasses: true },
    },
    choices: [
      { id: 'find_drugs', label: 'Hunt the street corners & find the drugs 🔍', deathRisk: 12 },
      { id: 'lie_boss', label: 'Lie to Big Boss and blame a rival 🤥', deathRisk: 18 },
      { id: 'run_away', label: 'Skip town for 2 weeks 🚗' },
    ],
  },
  {
    id: 'cw_crime_hit_thieves',
    worldId: 'crime',
    title: 'Hit the Crew Who Stole the Stock',
    emoji: '🔫',
    description: 'Big Boss traced the stolen bag to three corner boys near the hostel. Your crew revs the Polo outside.',
    character: {
      name: 'Sipho',
      role: 'Crew Enforcer',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Street Smart + Aggressive + Loyal',
      defaultMood: 'Neutral',
      speechLine: '"Aweh my boy, you rolling with the boys or turning soft on us?"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'go_boys', label: 'Go with the boys & reclaim stock 🔫', deathRisk: 16, jailRisk: 28 },
      { id: 'refuse', label: 'Refuse (Boss will be angry) 🚫' },
      { id: 'snitch', label: 'Tip off SAPS anonymously 📞', deathRisk: 22 },
    ],
  },
  {
    id: 'cw_crime_deal_wrong',
    worldId: 'crime',
    title: 'Warehouse Deal Goes Sideways!',
    emoji: '💥',
    description: 'Halfway through counting cash in the dark garage, the buyers pull blades and try to grab the duffel bag!',
    character: {
      name: 'Vusi "Blades"',
      role: 'Shady Buyer',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Greedy + Reckless + Dangerous',
      defaultMood: 'Angry',
      speechLine: '"Leave the bag on the floor and walk out empty-handed!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'shoot', label: 'Draw piece & shoot first 💥', deathRisk: 20, jailRisk: 35 },
      { id: 'run', label: 'Grab cash & sprint out back alley 🏃', deathRisk: 8 },
      { id: 'negotiate', label: 'Keep calm & negotiate 50/50 🤝' },
    ],
  },
  {
    id: 'cw_crime_plug_arrested',
    worldId: 'crime',
    title: 'Your Plug Got Nabbed by Hawks!',
    emoji: '🚨',
    description: 'Your main supplier was picked up at the tollgate. Without him, money stops flowing — unless you act fast.',
    character: {
      name: 'Lunga "The Plug"',
      role: 'Wholesale Supplier',
      gender: 'Male',
      race: 'Coloured',
      personality: 'Foolish',
      traitsLabel: 'Risky + Loud + Loyal',
      defaultMood: 'Stressed',
      speechLine: '"Bra, bail is R3,500 at Pretoria Central! Don’t leave me hanging!"',
      appearance: { skinTone: '#A97142', hairColor: '#111827', hairStyle: 'fade', hasGlasses: false },
    },
    choices: [
      { id: 'bail_out', label: 'Pay R3,500 bail to get him out 💸' },
      { id: 'new_plug', label: 'Cut ties & find a new plug 📱' },
      { id: 'take_turf', label: 'Take over his whole turf while he’s inside 😈', deathRisk: 14 },
    ],
  },
  {
    id: 'cw_crime_rival_gang',
    worldId: 'crime',
    title: 'Rival Gang Pulls Up on Your Corner',
    emoji: '🔥',
    description: 'Three tinted VW Golfs stop under the flickering street lamp. The rival captain steps out with chains clinking.',
    character: {
      name: 'Braxton "26s"',
      role: 'Rival Gang Leader',
      gender: 'Male',
      race: 'Coloured',
      personality: 'Aggressive',
      traitsLabel: 'Cocky + Street + Ruthless',
      defaultMood: 'Angry',
      speechLine: '"This block belongs to us from tonight. Check your numbers or move!"',
      appearance: { skinTone: '#B57B4C', hairColor: '#111827', hairStyle: 'fade', hasGlasses: false },
    },
    choices: [
      { id: 'fight', label: 'Step forward & fight right now 🥊', deathRisk: 15 },
      { id: 'talk', label: 'Talk it out & split boundaries 🗣️' },
      { id: 'call_boys', label: 'Call your boys for backup 📱', jailRisk: 20 },
    ],
  },
  {
    id: 'cw_crime_house_raid',
    worldId: 'crime',
    title: '4AM SAPS Tactical Raid at Your Gate!',
    emoji: '🔦',
    description: 'Heavy boots bang on your front gate and red-and-blue lights fill your curtains. They have a search warrant!',
    character: {
      name: 'Captain Ndlovu',
      role: 'SAPS Tactical Unit',
      gender: 'Male',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Sharp + Strict + Unbribable',
      defaultMood: 'Strict' as CharacterMood,
      speechLine: '"Open the steel door now! We have eyes on the yard!"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'hide_guns', label: 'Hide the guns under floorboards 🔫', jailRisk: 25 },
      { id: 'flush_drugs', label: 'Flush the drugs down the toilet 🚽', jailRisk: 20 },
      { id: 'act_innocent', label: 'Open door calmly & act innocent 😇', jailRisk: 40 },
    ],
  },
  {
    id: 'cw_crime_homie_shot',
    worldId: 'crime',
    title: 'Homie Shot During Turf Ambush!',
    emoji: '🩸',
    description: 'Gunfire rings out outside the tavern! Your close friend hits the tar bleeding heavily from the shoulder.',
    character: {
      name: 'Tshepo',
      role: 'Street Homie',
      gender: 'Male',
      race: 'Black',
      personality: 'Kind',
      traitsLabel: 'Loyal + Brave + Bleeding',
      defaultMood: 'Sad',
      speechLine: '"Bro... don’t leave me in the street... cops are coming..."',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'hospital', label: 'Carry him straight to hospital 🏥', jailRisk: 18 },
      { id: 'leave_him', label: 'Bounce before sirens arrive 🏃' },
      { id: 'ambulance', label: 'Call ambulance & hide nearby 🚑' },
    ],
  },
  {
    id: 'cw_crime_gun_drama',
    worldId: 'crime',
    title: 'Standoff Under the Streetlights!',
    emoji: '🔫',
    description: 'A debtor pushes you against a graffiti wall surrounded by his friends. Everyone reaches toward their jackets.',
    character: {
      name: 'Kagiso "Ghost"',
      role: 'Street Debtor',
      gender: 'Male',
      race: 'Black',
      personality: 'Foolish',
      traitsLabel: 'Hot-headed + Reckless + Cornered',
      defaultMood: 'Angry',
      speechLine: '"You think a piece makes you king around here?!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'pull_gun', label: 'Pull out gun & demand respect 🔫', deathRisk: 18, jailRisk: 30 },
      { id: 'put_down', label: 'Put gun down & settle with hands 🤝' },
      { id: 'shoot_air', label: 'Shoot in the air to scatter them 💥', jailRisk: 42 },
    ],
  },
  {
    id: 'cw_crime_mafia_mission',
    worldId: 'crime',
    title: 'Don "Big Boss" Night Briefing',
    emoji: '🕶️',
    description: 'Big Boss summons you to the back room: "Cash-in-transit tip just dropped. Deliver the bag clean and I pay R2,000 bonus + serious respect."',
    character: {
      name: 'Don "Big Boss"',
      role: 'Mafia Boss',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Ruthless + Calm + Dangerous',
      defaultMood: 'Calm',
      speechLine: '"Do this properly and you eat like royalty. Mess up and never come back."',
      appearance: { skinTone: '#4B2D1B', hairColor: '#0F172A', hairStyle: 'fade', hasGlasses: true },
    },
    choices: [
      { id: 'accept_mission', label: 'Take Boss mission (+R2,000, +30 Respect) 💰', jailRisk: 22 },
      { id: 'ask_more', label: 'Ask for R5,000 cut instead 💸', deathRisk: 10 },
      { id: 'refuse_mission', label: 'Tell Boss you’re laying low tonight 😶' },
    ],
  },
  {
    id: 'cw_excon_check',
    worldId: 'crime',
    title: 'Ex-Con Police Stop & Stigma',
    emoji: '🚔',
    description: 'As an Ex-Con, SAPS pulls you over at a roadblock the moment your ID number pings their screen.',
    character: {
      name: 'Sergeant Botha',
      role: 'SAPS Roadblock',
      gender: 'Male',
      race: 'White',
      personality: 'Aggressive',
      traitsLabel: 'Suspicious + Strict + Watchful',
      defaultMood: 'Angry',
      speechLine: '"Just out of Kgosi Mampuru, huh? Step out and open the boot."',
      appearance: { skinTone: '#F1C27D', hairColor: '#78350F', hairStyle: 'short', hasGlasses: false },
    },
    choices: [
      { id: 'cooperate', label: 'Keep calm & let them check ID 🪪' },
      { id: 'argue', label: 'Demand your constitutional rights 🗣️' },
      { id: 'dash', label: 'Panic & bolt on foot 🏃', jailRisk: 55 },
    ],
  },

  // -------------------- 2. PRESIDENT WORLD --------------------
  {
    id: 'cw_pres_cabinet_schools',
    worldId: 'president',
    title: 'Cabinet Budget Deadlock: No Money for Schools',
    emoji: '🏛️',
    description: 'Treasury warns there is a R24B shortfall for public schools, textbooks, and teacher salaries.',
    character: {
      name: 'Minister Dlamini',
      role: 'Minister of Finance',
      gender: 'Male',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Greedy + Sneaky + Ambitious',
      defaultMood: 'Stressed',
      speechLine: '"Mr/Madam President, the numbers do not balance. Where do we cut?"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'cut_military', label: 'Cut military & VIP convoy budget ✂️' },
      { id: 'raise_taxes', label: 'Raise taxes by 2% to fund schools 📈' },
      { id: 'borrow_money', label: 'Borrow emergency funds internationally 🏦' },
    ],
  },
  {
    id: 'cw_pres_press_corruption',
    worldId: 'president',
    title: 'Live Press Conference: Corruption Grilling!',
    emoji: '🎙️',
    description: 'Cameras roll live on SABC. A senior journalist thrusts a leaked dossier forward asking about state tender kickbacks.',
    character: {
      name: 'Nomsa Khumalo',
      role: 'Investigative Journalist',
      gender: 'Female',
      race: 'Black',
      personality: 'Feminist',
      traitsLabel: 'Fearless + Sharp + Direct',
      defaultMood: 'Angry',
      speechLine: '"President, South Africans deserve the truth right now — who signed off on that R80M tender?!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'deny', label: 'Deny everything & call it fake news 🙅' },
      { id: 'admit_fix', label: 'Admit failings & launch independent probe ✅' },
      { id: 'walk_out', label: 'Walk out of the press room angry 🚪' },
    ],
  },
  {
    id: 'cw_pres_union_protest',
    worldId: 'president',
    title: 'Mass Protest Outside Union Buildings!',
    emoji: '✊',
    description: 'Thousands of citizens gather on the red-carpet lawns with placards demanding jobs, water, and lower fuel prices.',
    character: {
      name: 'Bodyguard Thabo',
      role: 'Presidential Security',
      gender: 'Male',
      race: 'Black',
      personality: 'Normal',
      traitsLabel: 'Serious + Strong + Silent',
      defaultMood: 'Calm',
      speechLine: '"Crowd is restless outside the fence, President. Your call."',
      appearance: { skinTone: '#4B2D1B', hairColor: '#0F172A', hairStyle: 'fade', hasGlasses: true },
    },
    choices: [
      { id: 'talk_crowd', label: 'Walk down the steps & talk to citizens 🎤' },
      { id: 'send_police', label: 'Send riot police to clear the lawns 🚓' },
      { id: 'ignore', label: 'Close curtains & ignore them 🪟' },
    ],
  },
  {
    id: 'cw_pres_opposition_tv',
    worldId: 'president',
    title: 'Opposition Leader Attacks You on Prime-Time TV',
    emoji: '📺',
    description: 'Your fiercest parliamentary rival tells millions of viewers your presidency has stalled the nation.',
    character: {
      name: 'Bongani Malema-Venter',
      role: 'Opposition Leader',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Fiery + Loud + Opportunistic',
      defaultMood: 'Angry',
      speechLine: '"The President sits in luxury while townships wait for answers!"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'respond_tv', label: 'Go live on TV with real delivery stats 📊' },
      { id: 'ignore_tv', label: 'Ignore him & focus on work 📋' },
      { id: 'expose', label: 'Leak his secret offshore yacht deal 📁' },
    ],
  },
  {
    id: 'cw_pres_minister_scandal',
    worldId: 'president',
    title: 'Cabinet Minister Caught in R15M Scandal',
    emoji: '⚖️',
    description: 'The Hawks deliver bank records proving your close ally Minister Dlamini pocketed infrastructure funds.',
    character: {
      name: 'Secretary Naledi',
      role: 'Presidential Chief of Staff',
      gender: 'Female',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Loyal + Smart + Calm',
      defaultMood: 'Stressed',
      speechLine: '"The whole country is watching what you do next, President."',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'fire_minister', label: 'Fire him immediately on national TV 🔥' },
      { id: 'protect_minister', label: 'Protect him to keep party unity 🛡️' },
      { id: 'investigate', label: 'Suspend & investigate quietly 🔍' },
    ],
  },
  {
    id: 'cw_pres_foreign_visit',
    worldId: 'president',
    title: 'State Visit: Foreign President Lands in Pretoria',
    emoji: '✈️',
    description: 'Red carpet rolls out at Union Buildings. A G20 President proposes a massive green-minerals agreement.',
    character: {
      name: 'President Laurent',
      role: 'Visiting Head of State',
      gender: 'Male',
      race: 'White',
      personality: 'Smart',
      traitsLabel: 'Diplomatic + Shrewd + Polished',
      defaultMood: 'Calm',
      speechLine: '"South Africa’s ports and minerals can power our joint industries."',
      appearance: { skinTone: '#F1C27D', hairColor: '#CBD5E1', hairStyle: 'short', hasGlasses: true },
    },
    choices: [
      { id: 'trade_deal', label: 'Sign fair local-jobs trade deal 🤝' },
      { id: 'refuse_deal', label: 'Refuse deal to protect local factories 🇿🇦' },
      { id: 'ask_aid', label: 'Ask for infrastructure grant aid 💰' },
    ],
  },
  {
    id: 'cw_pres_eskom_crisis',
    worldId: 'president',
    title: 'Stage 6 Load Shedding National Crisis!',
    emoji: '⚡',
    description: 'Four coal units tripped at midnight. Hospitals, traffic lights, and small businesses demand urgent action.',
    character: {
      name: 'Minister of Energy',
      role: 'Cabinet Crisis Desk',
      gender: 'Female',
      race: 'Indian',
      personality: 'Smart',
      traitsLabel: 'Urgent + Technical + Tired',
      defaultMood: 'Stressed',
      speechLine: '"Grid reserves are critical, President. What directive do we sign?"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'fire_eskom', label: 'Fire Eskom CEO & overhaul board ⚡' },
      { id: 'build_solar', label: 'Fast-track emergency solar & battery farms ☀️' },
      { id: 'blame_prev', label: 'Blame the previous president 🗣️' },
    ],
  },
  {
    id: 'cw_pres_bribe_10m',
    worldId: 'president',
    title: 'Secret R10,000,000 Bribe Offer!',
    emoji: '💼',
    description: 'A billionaire tycoon slips a private note across the Union Buildings mahogany table: "R10M for your foundation if our bill passes."',
    character: {
      name: 'Rival Tycoon Van Der Merwe',
      role: 'Shadow Lobbyist',
      gender: 'Male',
      race: 'White',
      personality: 'Foolish',
      traitsLabel: 'Greedy + Bold + Corrupt',
      defaultMood: 'Happy',
      speechLine: '"Nobody ever has to know, President. R10M clears tomorrow."',
      appearance: { skinTone: '#F1C27D', hairColor: '#64748B', hairStyle: 'short', hasGlasses: false },
    },
    choices: [
      { id: 'take_bribe', label: 'Take the R10,000,000 bribe 💰', jailRisk: 28 },
      { id: 'report_bribe', label: 'Reject & report them to the Hawks 🚨' },
      { id: 'record_secret', label: 'Record them secretly & expose on air 🎙️' },
    ],
  },
  {
    id: 'cw_pres_assassination_threat',
    worldId: 'president',
    title: 'URGENT: Assassination Threat Detected',
    emoji: '🛡️',
    description: 'State Security intercepts chatter targeting your stadium rally tomorrow afternoon.',
    character: {
      name: 'Bodyguard Thabo',
      role: 'Head of VIP Protection',
      gender: 'Male',
      race: 'Black',
      personality: 'Normal',
      traitsLabel: 'Serious + Strong + Loyal',
      defaultMood: 'Stressed',
      speechLine: '"Sir/Ma’am, intelligence is red-alert. Please let us lock down the venue."',
      appearance: { skinTone: '#4B2D1B', hairColor: '#0F172A', hairStyle: 'fade', hasGlasses: true },
    },
    choices: [
      { id: 'increase_sec', label: 'Triple tactical security & armoured convoy 🛡️' },
      { id: 'cancel_event', label: 'Cancel public event safely 🏠' },
      { id: 'go_bravery', label: 'Attend anyway to show bravery 🇿🇦', deathRisk: 14 },
    ],
  },

  // -------------------- 3. CEO WORLD --------------------
  {
    id: 'cw_ceo_market_crash',
    worldId: 'ceo',
    title: 'JSE Stock Crash: Company Drops 30%!',
    emoji: '📉',
    description: 'Red numbers flash across the Sandton trading wall! Panic sweeps shareholders before noon.',
    character: {
      name: 'Mr. Pieterse (CFO)',
      role: 'Chief Financial Officer',
      gender: 'Male',
      race: 'White',
      personality: 'Smart',
      traitsLabel: 'Strict + Numbers + Worried',
      defaultMood: 'Stressed',
      speechLine: '"We lost 30% market cap since 9am! Shareholders are blowing up my phone!"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'sell_shares', label: 'Dump part of shares to stay liquid 💵' },
      { id: 'buy_more', label: 'Buy the dip with personal cash 📈' },
      { id: 'calm_investors', label: 'Hold & broadcast calm investor statement 🎙️' },
    ],
  },
  {
    id: 'cw_ceo_market_boom',
    worldId: 'ceo',
    title: 'Stock Market Boom — Valuation Soars!',
    emoji: '🚀',
    description: 'Your flagship product goes viral across Africa! Green tickers surge in Sandton.',
    character: {
      name: 'Executive Secretary Zanele',
      role: '20th Floor EA',
      gender: 'Female',
      race: 'Black',
      personality: 'Kind',
      traitsLabel: 'Organized + Sharp + Loyal',
      defaultMood: 'Happy',
      speechLine: '"Press wants a comment and the board wants your victory plan!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'sell_profit', label: 'Take R300k profit off the table 💰' },
      { id: 'expand_company', label: 'Reinvest to expand offices 🏢' },
      { id: 'worker_bonuses', label: 'Give bonuses to all workers 🎉' },
    ],
  },
  {
    id: 'cw_ceo_port_delay',
    worldId: 'ceo',
    title: 'Supply Chain Stuck at Durban Port!',
    emoji: '🚢',
    description: '40 shipping containers with your peak-season stock are stuck in a 3-week backlog at Durban Harbour.',
    character: {
      name: 'Mr. Pieterse (CFO)',
      role: 'Chief Financial Officer',
      gender: 'Male',
      race: 'White',
      personality: 'Smart',
      traitsLabel: 'Strict + Numbers + Worried',
      defaultMood: 'Stressed',
      speechLine: '"Every day those containers sit on the water costs us thousands."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'air_freight', label: 'Pay R150k extra for air freight ✈️' },
      { id: 'local_supplier', label: 'Switch to local Gauteng supplier 🇿🇦' },
      { id: 'wait', label: 'Wait it out & lose impatient customers ⏳' },
    ],
  },
  {
    id: 'cw_ceo_supplier_double',
    worldId: 'ceo',
    title: 'Key Supplier Doubles Prices 2x!',
    emoji: '📦',
    description: 'Your raw-materials vendor sends an abrupt contract renewal doubling unit prices overnight.',
    character: {
      name: 'Marcus (Rival Supplier)',
      role: 'Vendor Director',
      gender: 'Male',
      race: 'Indian',
      personality: 'Aggressive',
      traitsLabel: 'Arrogant + Rich + Hardball',
      defaultMood: 'Neutral',
      speechLine: '"Pay double by Friday or go find another factory."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'new_supplier', label: 'Walk out & sign a new supplier 🔍' },
      { id: 'raise_prices', label: 'Accept & raise retail prices 📈' },
      { id: 'negotiate', label: 'Negotiate long-term bulk rate 🤝' },
    ],
  },
  {
    id: 'cw_ceo_workers_strike',
    worldId: 'ceo',
    title: 'Workers Strike Outside Sandton Gates!',
    emoji: '✊',
    description: 'Your staff down tools demanding inflation pay raises and better shift conditions.',
    character: {
      name: 'Shop Steward Bheki',
      role: 'Union Representative',
      gender: 'Male',
      race: 'Black',
      personality: 'Normal',
      traitsLabel: 'Bold + Vocal + Fair',
      defaultMood: 'Angry',
      speechLine: '"Company profits went up while our groceries doubled! Meet us halfway!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'give_raise', label: 'Approve fair wage raise 💵' },
      { id: 'fire_strikers', label: 'Issue ultimatum & fire strikers 🔥' },
      { id: 'negotiate_union', label: 'Sit down & negotiate productivity deal 🤝' },
    ],
  },
  {
    id: 'cw_ceo_competitor_steal',
    worldId: 'ceo',
    title: 'Rival CEO Stole Your Flagship Idea!',
    emoji: '🕵️',
    description: 'Your biggest Sandton rival just launched an exact copy of your confidential next-year product.',
    character: {
      name: 'Chadwick (Rival CEO)',
      role: 'Apex Corp CEO',
      gender: 'Male',
      race: 'White',
      personality: 'Aggressive',
      traitsLabel: 'Arrogant + Rich + Rude',
      defaultMood: 'Happy',
      speechLine: '"First to market wins, buddy. Better luck next quarter!"',
      appearance: { skinTone: '#F1C27D', hairColor: '#1E293B', hairStyle: 'short', hasGlasses: true },
    },
    choices: [
      { id: 'sue', label: 'Launch R100k High Court IP lawsuit ⚖️' },
      { id: 'better_product', label: 'Out-innovate them with v2.0 🚀' },
      { id: 'buy_company', label: 'Make R400k offer to buy them out 🏦' },
    ],
  },
  {
    id: 'cw_ceo_investor_50pct',
    worldId: 'ceo',
    title: 'Mega Investor Demands 50% Equity!',
    emoji: '🦈',
    description: 'A private equity shark offers R800,000 cash injection immediately — but insists on taking half your company.',
    character: {
      name: 'Investor Mpho',
      role: 'Venture Capital Partner',
      gender: 'Female',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Sharp + Greedy + Rich',
      defaultMood: 'Calm',
      speechLine: '"Take my cash and give me 50%, or survive this quarter alone."',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'accept_50', label: 'Accept 50% equity for R800k cash 💰' },
      { id: 'refuse', label: 'Refuse & protect full ownership 🛡️' },
      { id: 'counter_20', label: 'Counter-offer 20% stake for R450k 🤝' },
    ],
  },
  {
    id: 'cw_ceo_losing_money',
    worldId: 'ceo',
    title: 'Red Ink Quarter: Must Cut Costs!',
    emoji: '🧾',
    description: 'High electricity costs and slow consumer spending put the company in the red this quarter.',
    character: {
      name: 'Mr. Pieterse (CFO)',
      role: 'Chief Financial Officer',
      gender: 'Male',
      race: 'White',
      personality: 'Smart',
      traitsLabel: 'Strict + Numbers + Worried',
      defaultMood: 'Stressed',
      speechLine: '"Without immediate cost surgery, payroll bounces next month."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'cut_jobs', label: 'Retrench 12 roles to save margin ✂️' },
      { id: 'cut_own_pay', label: 'Cut your own CEO salary by 50% 🙏' },
      { id: 'take_loan', label: 'Bridge with corporate bank loan 🏦' },
    ],
  },
  {
    id: 'cw_ceo_factory_breakdown',
    worldId: 'ceo',
    title: 'Main Factory Line Breaks Down!',
    emoji: '⚙️',
    description: 'Power surge fried the assembly turbines at midnight. Production halted completely!',
    character: {
      name: 'Operations Lead Siphiwe',
      role: 'Plant Manager',
      gender: 'Male',
      race: 'Black',
      personality: 'Normal',
      traitsLabel: 'Practical + Urgent + Honest',
      defaultMood: 'Stressed',
      speechLine: '"Line 1 and Line 2 are dead, boss. How do we recover?"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'fix_50k', label: 'Emergency patch repair (R50k) 🔧' },
      { id: 'new_200k', label: 'Buy brand-new solar machines (R200k) ⚡' },
      { id: 'close_week', label: 'Close plant for 1 week 🛑' },
    ],
  },
  {
    id: 'cw_ceo_gov_tender',
    worldId: 'ceo',
    title: 'R10,000,000 Government Tender Open!',
    emoji: '🏛️',
    description: 'Public Works invites bids on a massive R10M supply tender. Winning changes your company forever.',
    character: {
      name: 'Tender Official Khoza',
      role: 'Procurement Board',
      gender: 'Male',
      race: 'Black',
      personality: 'Foolish',
      traitsLabel: 'Secretive + Greedy + Sly',
      defaultMood: 'Neutral',
      speechLine: '"Tight race this year... smart bidders know how to stand out."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'bid_low', label: 'Bid lean & compliant to win fairly 📄' },
      { id: 'bid_high', label: 'Bid high for premium quality & profit 📈' },
      { id: 'bribe_official', label: 'Slip R120k kickback (Risky!) 💼', jailRisk: 30 },
    ],
  },

  // -------------------- 4. TEACHER WORLD --------------------
  {
    id: 'cw_teach_students_fight',
    worldId: 'teacher',
    title: 'Desks Flying: Two Learners Fighting in Class!',
    emoji: '🏫',
    description: 'Right in the middle of Mathematics, two students shove desks over and throw punches.',
    character: {
      name: 'Kagiso (Grade 10)',
      role: 'Learner',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Hot-headed + Loud + Troubled',
      defaultMood: 'Angry',
      speechLine: '"He started it, Sir/Ma’am!! Tell him to step back!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'break_up', label: 'Step in firmly & break up fight ✋' },
      { id: 'send_principal', label: 'Send both straight to Principal 🚪' },
      { id: 'detention', label: 'Assign Friday afternoon detention 📝' },
    ],
  },
  {
    id: 'cw_teach_student_crying',
    worldId: 'teacher',
    title: 'Student Quietly Crying After Bell Rings',
    emoji: '💔',
    description: 'Everyone leaves for break except one top learner staring down at a torn textbook.',
    character: {
      name: 'Ayanda',
      role: 'Grade 9 Learner',
      gender: 'Female',
      race: 'Black',
      personality: 'Shy',
      traitsLabel: 'Quiet + Hardworking + Hurting',
      defaultMood: 'Sad',
      speechLine: '"I’m sorry I missed homework... things at home are really hard right now."',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'talk_softly', label: 'Listen gently & share spare lunch/book ❤️' },
      { id: 'ignore', label: 'Pack bag & rush to staffroom ☕' },
      { id: 'call_parents', label: 'Call parents & school counsellor 📞' },
    ],
  },
  {
    id: 'cw_teach_cheating',
    worldId: 'teacher',
    title: 'Caught Learner Cheating During Exam!',
    emoji: '📝',
    description: 'While patrolling rows, you spot crib notes taped inside a ruler during finals.',
    character: {
      name: 'Liam',
      role: 'Matric Learner',
      gender: 'Male',
      race: 'White',
      personality: 'Foolish',
      traitsLabel: 'Panicked + Desperate + Slick',
      defaultMood: 'Stressed',
      speechLine: '"Please don’t zero my paper! If I fail this I lose my bursary!"',
      appearance: { skinTone: '#F1C27D', hairColor: '#78350F', hairStyle: 'short', hasGlasses: false },
    },
    choices: [
      { id: 'fail_them', label: 'Confiscate paper & record 0% ❌' },
      { id: 'second_chance', label: 'Tear crib notes & allow oral retest 🤝' },
      { id: 'call_principal', label: 'Escort straight to Principal’s office 🏫' },
    ],
  },
  {
    id: 'cw_teach_parent_angry',
    worldId: 'teacher',
    title: 'Furious Parent Storms Classroom!',
    emoji: '😤',
    description: 'After report cards go out, an angry parent bangs on your door blaming YOU for their child failing.',
    character: {
      name: 'Mrs. Pretorius',
      role: 'Angry Parent',
      gender: 'Female',
      race: 'White',
      personality: 'Aggressive',
      traitsLabel: 'Protective + Loud + Stubborn',
      defaultMood: 'Angry',
      speechLine: '"My child is bright! You’re picking on him and giving unfair marks!"',
      appearance: { skinTone: '#F1C27D', hairColor: '#92400E', hairStyle: 'bob', hasGlasses: true },
    },
    choices: [
      { id: 'calm_explain', label: 'Calmly explain support plan & extra lessons 🕊️' },
      { id: 'show_marks', label: 'Open markbook & show missed tests 📊' },
      { id: 'argue_back', label: 'Snap back that parenting starts at home 🗣️' },
    ],
  },
  {
    id: 'cw_teach_principal_watch',
    worldId: 'teacher',
    title: 'Unannounced Principal Lesson Inspection!',
    emoji: '👀',
    description: 'Principal Dlamini quietly walks to the back of your class with a clipboard mid-lesson.',
    character: {
      name: 'Mr. Dlamini',
      role: 'Principal',
      gender: 'Male',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Calm + Strict + Observant',
      defaultMood: 'Calm',
      speechLine: '"Don’t mind me, carry on with your lesson..."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'impress', label: 'Launch lively interactive quiz & impress 🌟' },
      { id: 'teach_normal', label: 'Keep steady normal pace 📖' },
      { id: 'nervous', label: 'Rush slides nervously 😅' },
    ],
  },
  {
    id: 'cw_teach_exam_leak',
    worldId: 'teacher',
    title: '2AM Marking & Leaked Exam Rumour',
    emoji: '🌙',
    description: 'It’s 2:00 AM under your desk lamp with 90 exam scripts left to mark — and someone leaked Q4 on WhatsApp.',
    character: {
      name: 'HOD Mrs. Govender',
      role: 'Head of Department',
      gender: 'Female',
      race: 'Indian',
      personality: 'Smart',
      traitsLabel: 'Diligent + Fair + Exhausted',
      defaultMood: 'Stressed',
      speechLine: '"Marks are due at 8am, and we need a call on that leaked question!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'report_rewrite', label: 'Report leak & push through until 3am 📝' },
      { id: 'power_mark', label: 'Brew strong rooibos & finish marking clean ☕' },
      { id: 'ignore_leak', label: 'Pretend you didn’t see WhatsApp leak 🙈' },
    ],
  },

  // -------------------- 5. NURSE / DOCTOR WORLD --------------------
  {
    id: 'cw_med_patient_dies',
    worldId: 'doctor',
    title: 'Code Blue: Patient Crashes in ICU!',
    emoji: '🚨',
    description: 'Monitors shrill down the ward corridor! A critical patient’s heart rate flatlines right in front of you.',
    character: {
      name: 'Matron Khumalo',
      role: 'Head Nurse',
      gender: 'Female',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Decisive + Calm + Experienced',
      defaultMood: 'Stressed',
      speechLine: '"Crash cart NOW! Start compressions while we prep adrenaline!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'fight_save', label: 'Lead rapid CPR & fight to save them 🩺' },
      { id: 'comfort_family', label: 'Hold family’s hands with dignity if lost 💔' },
      { id: 'freeze', label: 'Freeze under night-shift panic 😰' },
    ],
  },
  {
    id: 'cw_med_night_shift',
    worldId: 'doctor',
    title: '12-Hour Night Shift: Mother Begs for Her Child',
    emoji: '🏥',
    description: 'Hour 11 of a gruelling shift. A frantic mother bursts through triage holding her feverish toddler: "Please save my child!"',
    character: {
      name: 'Mama Lethabo',
      role: 'Panicked Mother',
      gender: 'Female',
      race: 'Black',
      personality: 'Kind',
      traitsLabel: 'Desperate + Loving + Terrified',
      defaultMood: 'Sad',
      speechLine: '"Doctor/Nurse please!! He stopped waking up at midnight — save my child!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'save_child', label: 'Prioritize toddler & stabilize IV immediately ❤️' },
      { id: 'coffee_first', label: 'Grab quick coffee & pass to junior ☕' },
      { id: 'push_through', label: 'Stay overtime 2 extra hours to monitor 🩺' },
    ],
  },
  {
    id: 'cw_med_no_medicine',
    worldId: 'doctor',
    title: 'Ward Pharmacy Empty — No Crucial Medicine!',
    emoji: '💊',
    description: 'Emergency antibiotics ran out across the entire wing right as three trauma patients arrive.',
    character: {
      name: 'Pharmacist Patel',
      role: 'Hospital Pharmacy',
      gender: 'Male',
      race: 'Indian',
      personality: 'Smart',
      traitsLabel: 'Resourceful + Tired + Honest',
      defaultMood: 'Stressed',
      speechLine: '"Provincial depot didn’t deliver since Tuesday. We’re down to zero vials."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'borrow_hospital', label: 'Phone nearby hospital for emergency courier 🚑' },
      { id: 'alternative', label: 'Use safe clinical alternative regimen 📋' },
      { id: 'whistleblow', label: 'Report supply crisis publicly 📣' },
    ],
  },
  {
    id: 'cw_med_doctor_shouts',
    worldId: 'doctor',
    title: 'Senior Consultant Shouts at You in Front of Ward!',
    emoji: '😡',
    description: 'Overworked Chief Surgeon snaps loudly in front of nurses and patients over a delayed lab chart.',
    character: {
      name: 'Dr. Van Der Walt',
      role: 'Chief Surgeon',
      gender: 'Male',
      race: 'White',
      personality: 'Aggressive',
      traitsLabel: 'Impatient + Perfectionist + Loud',
      defaultMood: 'Angry',
      speechLine: '"Why wasn’t this blood panel on my clipboard twenty minutes ago?!"',
      appearance: { skinTone: '#F1C27D', hairColor: '#CBD5E1', hairStyle: 'short', hasGlasses: true },
    },
    choices: [
      { id: 'stay_calm', label: 'Show calm vitals proof & hold posture 🩺' },
      { id: 'stand_up', label: 'Firmly tell him never shout at ward staff 🗣️' },
      { id: 'silent_take', label: 'Nod silently & absorb the heat 😔' },
    ],
  },
  {
    id: 'cw_med_patient_thanks',
    worldId: 'doctor',
    title: 'Recovered Patient Returns With Flowers & Tears',
    emoji: '💐',
    description: 'A patient you fought for weeks to stabilize walks back into reception smiling with family.',
    character: {
      name: 'Gogo Mirriam',
      role: 'Recovered Patient',
      gender: 'Female',
      race: 'Black',
      personality: 'Kind',
      traitsLabel: 'Warm + Grateful + Blessed',
      defaultMood: 'Happy',
      speechLine: '"You didn’t give up on me that dark night. God bless your healing hands!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'warm_accept', label: 'Hug warmly & celebrate recovery ❤️' },
      { id: 'credit_team', label: 'Thank the whole night-shift crew 👏' },
      { id: 'free_check', label: 'Give complimentary checkup anyway 🩺' },
    ],
  },

  // -------------------- 6. POLICE WORLD --------------------
  {
    id: 'cw_cop_chase_armed',
    worldId: 'police',
    title: 'Armed Suspect Bolting Through Alley!',
    emoji: '🚓',
    description: 'Radio crackles: suspect spotted jumping a zinc fence carrying stolen cash and a pistol.',
    character: {
      name: 'Constable Petersen',
      role: 'SAPS Partner',
      gender: 'Male',
      race: 'Coloured',
      personality: 'Normal',
      traitsLabel: 'Brave + Procedural + Alert',
      defaultMood: 'Stressed',
      speechLine: '"He’s heading toward the taxi rank! Watch the corner!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'tackle', label: 'Sprint & tackle suspect cleanly 🏃', deathRisk: 8 },
      { id: 'backup', label: 'Cordone perimeter & call tactical backup 📻' },
      { id: 'warning_shot', label: 'Fire warning shot into ground & freeze him 💥' },
    ],
  },
  {
    id: 'cw_cop_corrupt_bribe',
    worldId: 'police',
    title: 'Corrupt Colleague Offers R5,000 to Lose Docket',
    emoji: '💵',
    description: 'Your station partner slides an envelope onto your locker bench: "Just misplace page 3 of the drug docket."',
    character: {
      name: 'Sergeant Nxumalo',
      role: 'Corrupt Officer',
      gender: 'Male',
      race: 'Black',
      personality: 'Foolish',
      traitsLabel: 'Greedy + Sneaky + Compromised',
      defaultMood: 'Neutral',
      speechLine: '"Everyone takes a little bonus around here, chommie. R5k cash."',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'arrest_corrupt', label: 'Report & help Hawks bust him ⚖️' },
      { id: 'refuse_clean', label: 'Refuse & lock docket in safe 🔒' },
      { id: 'take_bribe', label: 'Pocket the R5,000 quietly 💸', jailRisk: 30 },
    ],
  },
  {
    id: 'cw_cop_gang_threat',
    worldId: 'police',
    title: 'Syndicate Threatens Your Family!',
    emoji: '⚠️',
    description: 'Anonymous note slipped under your windscreen wiper: "Drop the gang boss docket by Monday or we visit your house."',
    character: {
      name: 'Station Commander Sibeko',
      role: 'SAPS Commander',
      gender: 'Female',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Tough + Protective + Loyal',
      defaultMood: 'Angry',
      speechLine: '"No gangster bullies a badge in my precinct. What’s our move?"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'protect_family', label: 'Move family to safe house & push case 🛡️' },
      { id: 'night_raid', label: 'Lead midnight raid on syndicate den 🚓', deathRisk: 10 },
      { id: 'step_off', label: 'Transfer off the case for safety 📋' },
    ],
  },

  // -------------------- 7. SPAZA SHOP OWNER --------------------
  {
    id: 'cw_spaza_robbed',
    worldId: 'spaza',
    title: 'Masked Robber Enters Spaza Counter!',
    emoji: '🏪',
    description: 'Just before closing, a masked guy leans through the security bars demanding the day’s cash box.',
    character: {
      name: 'Masked Tsotsi',
      role: 'Street Robber',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Nervous + Armed + Desperate',
      defaultMood: 'Angry',
      speechLine: '"Empty the till right now! Don’t look at my face!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'give_cash', label: 'Hand over till cash safely 💸' },
      { id: 'alarm_gate', label: 'Hit panic alarm & slam steel shutter 🔒' },
      { id: 'fight_back', label: 'Swing knobkierie across counter 🥊', deathRisk: 12 },
    ],
  },
  {
    id: 'cw_spaza_no_bread',
    worldId: 'spaza',
    title: 'Zero Bread Left at 7AM Morning Rush!',
    emoji: '🍞',
    description: 'School kids and commuters line up outside, but the bakery truck broke down on the highway.',
    character: {
      name: 'Gogo Dudu',
      role: 'Regular Customer',
      gender: 'Female',
      race: 'Black',
      personality: 'Kind',
      traitsLabel: 'Warm + Hungry + Talkative',
      defaultMood: 'Neutral',
      speechLine: '"Haibo, no Albany brown bread?! What are the kids eating for lunch?"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'bake_vetkoek', label: 'Fry hot morning vetkoek fast (+Profit!) 🍩' },
      { id: 'drive_wholesale', label: 'Dash to wholesaler & restock 🚐' },
      { id: 'apologize', label: 'Offer discounted maize meal & jam 🙏' },
    ],
  },
  {
    id: 'cw_spaza_credit',
    worldId: 'spaza',
    title: 'Neighbour Begs for Groceries on Book Credit',
    emoji: '📒',
    description: 'Single dad down the street comes in quietly asking for cooking oil, bread & mealie meal until payday.',
    character: {
      name: 'Bra Sam',
      role: 'Neighbour',
      gender: 'Male',
      race: 'Black',
      personality: 'Shy',
      traitsLabel: 'Humble + Struggling + Honest',
      defaultMood: 'Sad',
      speechLine: '"Put it in the book please, boss — Friday wage I pay every cent."',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'book_credit', label: 'Write in credit book (Pays back Friday) 📒' },
      { id: 'cash_only', label: 'Point to "No Credit" sign gently 🚫' },
      { id: 'gift_food', label: 'Gift R80 essentials free from heart ❤️' },
    ],
  },

  // -------------------- 8. TAXI DRIVER --------------------
  {
    id: 'cw_taxi_breakdown',
    worldId: 'taxi',
    title: 'Quantum Overheats Mid-Trip on M1!',
    emoji: '🚐',
    description: 'Steam pours from the radiator with 15 commuters late for work inside your taxi.',
    character: {
      name: 'Bra Joe (Rank Marshal)',
      role: 'Taxi Association',
      gender: 'Male',
      race: 'Black',
      personality: 'Normal',
      traitsLabel: 'Loud + Practical + Connected',
      defaultMood: 'Stressed',
      speechLine: '"Heyta driver! Passengers are shouting — transfer them fast!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'mechanic', label: 'Call rank mechanic (-R900, full fix) 🔧' },
      { id: 'transfer_pax', label: 'Transfer passengers to sister taxi safely 🤝' },
      { id: 'push_route', label: 'Top up water & limp to CBD 😅' },
    ],
  },
  {
    id: 'cw_taxi_runner',
    worldId: 'taxi',
    title: 'Passenger Bolts Without Paying Fare!',
    emoji: '🏃',
    description: 'At the stop, a passenger opens the sliding door and sprints into the mall without passing the R25 fare forward.',
    character: {
      name: 'Front Seat Passenger',
      role: 'Commuter Accountant',
      gender: 'Female',
      race: 'Black',
      personality: 'Kind',
      traitsLabel: 'Sharp + Fair + Helpful',
      defaultMood: 'Angry',
      speechLine: '"Hey! That guy in the red jacket jumped out short R25!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'let_go', label: 'Keep calm & protect remaining commuters 🚐' },
      { id: 'chase_foot', label: 'Hop out & chase him down the pavement 🏃' },
      { id: 'ban_rank', label: 'Alert marshals to ban him from rank 📢' },
    ],
  },
  {
    id: 'cw_taxi_fine',
    worldId: 'taxi',
    title: 'Metro Cop Pulls Quantum Over!',
    emoji: '👮',
    description: 'Speed trap officer points at your worn front tyre and overload sticker.',
    character: {
      name: 'Inspector Jacobs',
      role: 'JMPD / Metro Police',
      gender: 'Male',
      race: 'Coloured',
      personality: 'Aggressive',
      traitsLabel: 'Strict + Ticket-Happy + Blunt',
      defaultMood: 'Strict' as CharacterMood,
      speechLine: '"Licence and disc, driver. That tyre is smooth as glass."',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'pay_fine', label: 'Accept R750 fine & replace tyre safely 💸' },
      { id: 'sweet_talk', label: 'Promise immediate tyre shop visit 🙏' },
      { id: 'bribe_cooldrink', label: 'Offer R150 "cooldrink" (Risky) 🥤', jailRisk: 22 },
    ],
  },

  // -------------------- 9. SOCCER PLAYER ONLY --------------------
  {
    id: 'cw_soccer_benched',
    worldId: 'soccer',
    soccerRoles: ['player'],
    title: 'Benched Before Soweto Derby!',
    emoji: '⚽',
    description: '85,000 fans pack FNB Stadium, and the head coach drops your name to the substitutes bench.',
    character: {
      name: 'Coach Mosimane-Baxter',
      role: 'PSL Head Coach',
      gender: 'Male',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Tactical + Demanding + Fair',
      defaultMood: 'Calm',
      speechLine: '"Stay ready for minute 60. When you come on, change the match."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'train_harder', label: 'Stay humble, warm up hard & score off bench ⚽' },
      { id: 'demand_start', label: 'Demand why you were dropped in office 😤' },
      { id: 'hype_team', label: 'Lead locker-room team talk & rally boys 🔥' },
    ],
  },
  {
    id: 'cw_soccer_injury',
    worldId: 'soccer',
    soccerRoles: ['player'],
    title: 'Sharp Hamstring Pull in 72nd Minute!',
    emoji: '🩹',
    description: '1-1 on the scoreboard! You sprint down the left wing and feel a tight snap in your hamstring.',
    character: {
      name: 'Team Physio',
      role: 'Club Medical',
      gender: 'Female',
      race: 'White',
      personality: 'Kind',
      traitsLabel: 'Careful + Professional + Honest',
      defaultMood: 'Stressed',
      speechLine: '"If you tear it completely, you’re out for 6 months! Come off now!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'sub_off', label: 'Sub off smartly & protect career 🩺' },
      { id: 'strap_play', label: 'Strap tight & fight for winning goal 🏆' },
      { id: 'calm_pass', label: 'Stay on pitch as deep playmaker 🎯' },
    ],
  },
  {
    id: 'cw_soccer_transfer',
    worldId: 'soccer',
    soccerRoles: ['player'],
    title: 'European Club Drops Big Transfer Offer!',
    emoji: '✈️',
    description: 'Scouts watched your hat-trick! A European Championship club offers a massive contract.',
    character: {
      name: 'Agent Kabelo',
      role: 'FIFA Football Agent',
      gender: 'Male',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Smooth + Greedy + Connected',
      defaultMood: 'Happy',
      speechLine: '"R250k signing bonus on the table! Do we fly to Europe or stay king here?"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'sign_europe', label: 'Sign big transfer bonus (+R250k) ✈️' },
      { id: 'stay_loyal', label: 'Stay loyal to home PSL fans ❤️' },
      { id: 'counter_wage', label: 'Demand wage hike from current club 💰' },
    ],
  },

  // -------------------- 9b. SOCCER COACH ONLY --------------------
  {
    id: 'cw_coach_derby_selection',
    worldId: 'soccer',
    soccerRoles: ['coach'],
    title: 'Derby Starting XI Dilemma',
    emoji: '📋',
    description: 'Before kick-off, your veteran captain is half-fit while your 19-year-old academy striker is on fire in training.',
    character: {
      name: 'Assistant Coach Sipho',
      role: 'Assistant Coach',
      gender: 'Male',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Loyal + Analytical + Calm',
      defaultMood: 'Calm',
      speechLine: '"Your call, gaffer. Experience or hunger today?"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'start_youth', label: 'Start the hungry 19-year-old striker 🔥' },
      { id: 'trust_veteran', label: 'Trust the veteran captain for big-game calm 🧠' },
      { id: 'switch_formation', label: 'Switch tactics and play both up front ⚽' },
    ],
  },
  {
    id: 'cw_coach_dressing_room',
    worldId: 'soccer',
    soccerRoles: ['coach'],
    title: 'Dressing Room Clash After Draw',
    emoji: '🗣️',
    description: 'Two senior players nearly come to blows in the tunnel after a frustrating 1-1 draw.',
    character: {
      name: 'Club Captain Thabo',
      role: 'Team Captain',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Passionate + Stubborn + Vocal',
      defaultMood: 'Angry',
      speechLine: '"Boss, tell him to pass the ball instead of chasing cameras!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'firm_discipline', label: 'Lay down the law & unite the squad 🛡️' },
      { id: 'private_mediation', label: 'Call both into your office calmly 🤝' },
      { id: 'fine_both', label: 'Fine both players to send a message 💸' },
    ],
  },

  // -------------------- 9c. SOCCER REFEREE ONLY --------------------
  {
    id: 'cw_ref_soweto_derby',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'SOWETO DERBY - YOU ARE THE REFEREE',
    emoji: '🟨',
    description: "85,000 at FNB. 89th minute, star striker dives in box. Crowd screaming for penalty. VAR in your ear: 'No contact.' What do you do?",
    character: {
      name: 'VAR Official Mokoena',
      role: 'Video Assistant Referee',
      gender: 'Male',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Sharp + Objective + Calm',
      defaultMood: 'Calm',
      speechLine: '"No contact. Clean dive on all four angles. Your call on the pitch, ref."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'no_pen_yellow', label: 'No penalty, yellow card for diving · Integrity +20, Crowd boos, Reputation +15' },
      { id: 'give_pen', label: 'Give penalty to please home crowd · Integrity -25, Happiness +5, SAFA investigation risk', jailRisk: 18 },
      { id: 'check_var', label: 'Go check VAR screen yourself · Smarts +10, Time wasting, Both coaches shouting' },
    ],
  },
  {
    id: 'cw_ref_bribe_offer',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'Bribe Offer Before Match',
    emoji: '💼',
    description: 'An unknown fixer slides into the officials car park holding a thick brown envelope: "Just one soft penalty in the second half. R50,000 cash."',
    character: {
      name: 'Shadowy Fixer',
      role: 'Unregistered Agent',
      gender: 'Male',
      race: 'Black',
      personality: 'Street Smart',
      traitsLabel: 'Shady + Calm + Connected',
      defaultMood: 'Neutral',
      speechLine: '"Nobody gets hurt, ref. One whistle changes your whole year."',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'report_safa_bribe', label: 'Refuse & report straight to SAFA Ethics · Integrity +25, Reputation +15' },
      { id: 'chase_away', label: 'Reject angrily and walk into locker room · Integrity +10, Tension +5' },
      { id: 'take_bribe', label: 'Pocket the R50,000 envelope · Risk arrest & lifetime ban', jailRisk: 45 },
    ],
  },
  {
    id: 'cw_ref_red_card_captain',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'Red Card The Home Captain',
    emoji: '🟥',
    description: 'Minute 38. The beloved home captain launches a dangerous two-footed lunge. The whole stadium goes dead silent waiting for your hand.',
    character: {
      name: 'Fourth Official Nkosi',
      role: 'Touchline Official',
      gender: 'Male',
      race: 'Black',
      personality: 'Kind',
      traitsLabel: 'Supportive + Alert + Fair',
      defaultMood: 'Stressed',
      speechLine: '"Studs up, clear red. Back yourself, ref!"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'straight_red', label: 'Show straight red card by the law · Integrity +18, Reputation +12' },
      { id: 'yellow_warning', label: 'Give yellow card & stern warning · Safer crowd, Assessor displeased' },
      { id: 'consult_assistant', label: 'Calm players & consult linesman first · Smarts +8, Integrity +10' },
    ],
  },
  {
    id: 'cw_ref_fans_bottles',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'Fans Throw Bottles Onto Pitch',
    emoji: '🍾',
    description: 'After a disallowed goal, furious supporters hurl plastic bottles and coins near the touchline. Your assistant looks shaken.',
    character: {
      name: 'Stadium Security Chief',
      role: 'Match Safety Commander',
      gender: 'Male',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Decisive + Calm + Experienced',
      defaultMood: 'Stressed',
      speechLine: '"You hold the whistle, ref. Do we pause or play on?"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'suspend_match', label: 'Suspend play & escort players to tunnel · Safety +20, Integrity +15' },
      { id: 'delay_warning', label: 'Issue stadium warning & restart after 5 mins · Balanced leadership' },
      { id: 'force_play', label: 'Wave play on through flying bottles · Health risk, Chaos' },
    ],
  },
  {
    id: 'cw_ref_coach_insults',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'Coach Insults You On Touchline',
    emoji: '🤬',
    description: 'The losing coach storms out of his technical area screaming personal insults inches from your face as TV cameras zoom in.',
    character: {
      name: 'Coach Van Der Merwe',
      role: 'Visiting Head Coach',
      gender: 'Male',
      race: 'White',
      personality: 'Aggressive',
      traitsLabel: 'Fiery + Loud + Stubborn',
      defaultMood: 'Angry',
      speechLine: '"You are blind, ref! You stole this game from my boys!"',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'send_to_stands', label: 'Red card coach to the stands · Authority +18, Reputation +12' },
      { id: 'yellow_calm', label: 'Book him with yellow & stay ice cold · Integrity +12, Smarts +6' },
      { id: 'argue_back', label: 'Shout back on live television · Integrity -10, Reputation -12' },
    ],
  },
  {
    id: 'cw_ref_offside_goal',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'Razor-Thin Offside Goal',
    emoji: '🚩',
    description: 'Injury time winner hits the back of the net! Your linesman hesitates — the striker looked half a boot offside.',
    character: {
      name: 'Assistant Referee Dube',
      role: 'Linesman',
      gender: 'Female',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Focused + Honest + Nervous',
      defaultMood: 'Stressed',
      speechLine: '"Ref, his shoulder might have been ahead... I wasn’t 100% sure."',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'disallow_offside', label: 'Trust linesman angle & disallow goal · Integrity +15, Tough call' },
      { id: 'award_goal', label: 'Benefit of the doubt — award the goal · Attacking spirit, Risky review' },
      { id: 'calm_review', label: 'Double-check position & explain calmly to captains · Smarts +12' },
    ],
  },
  {
    id: 'cw_ref_match_fixing_rumour',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'Match Fixing Rumour Goes Viral',
    emoji: '📱',
    description: 'A blurry clip of your missed handball goes viral with fans accusing you of being paid off. Journalists wait outside SAFA House.',
    character: {
      name: 'SAFA Media Officer',
      role: 'League Communications',
      gender: 'Female',
      race: 'Coloured',
      personality: 'Smart',
      traitsLabel: 'Media-Savvy + Sharp + Calm',
      defaultMood: 'Neutral',
      speechLine: '"Stay silent and rumours grow. Speak smart and clear your name."',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'transparent_report', label: 'Submit full match report & welcome audit · Integrity +20, Reputation +15' },
      { id: 'let_safa_handle', label: 'Stay off social media & let SAFA clear you · Smarts +8, Calm' },
      { id: 'clap_back_online', label: 'Argue with angry fans on Twitter · Reputation -18, Stress +12' },
    ],
  },
  {
    id: 'cw_ref_fitness_test',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'Surprise SAFA Fitness Test',
    emoji: '🏃',
    description: 'SAFA inspectors arrive early at the athletics track. Pass the 40m sprint and interval test to keep your badge active!',
    character: {
      name: 'Fitness Instructor Baloyi',
      role: 'SAFA Physical Assessor',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Demanding + Precise + Fit',
      defaultMood: 'Neutral',
      speechLine: '"Stopwatch starts on my whistle. Every referee runs until the beep."',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'push_full_pace', label: 'Push to the limit & smash the target · Fitness +12, Reputation +10' },
      { id: 'smart_pacing', label: 'Pace smartly & pass comfortably · Health +5, Smarts +6' },
      { id: 'skip_excuse', label: 'Claim ankle knock to postpone · Reputation -14, Assessor suspicious' },
    ],
  },
  {
    id: 'cw_ref_psl_promotion',
    worldId: 'soccer',
    soccerRoles: ['referee'],
    title: 'SAFA Promotion Call-Up!',
    emoji: '🏆',
    description: 'The Head of Referees calls you into the boardroom: "Your consistency has been noticed. Are you ready for the big PSL lights?"',
    character: {
      name: 'Head of Referees Victor Gomes',
      role: 'SAFA Referees Committee',
      gender: 'Male',
      race: 'White',
      personality: 'Smart',
      traitsLabel: 'World-Class + Direct + Fair',
      defaultMood: 'Happy',
      speechLine: '"Top stadiums mean zero room for fear. Step up and own the whistle."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'accept_psl', label: 'Accept PSL panel call-up & extra training · Promotion boost + Bonus!' },
      { id: 'ask_mentor', label: 'Ask for senior mentor alongside call-up · Smarts +10, Steady rise' },
      { id: 'stay_humble', label: 'Promise to keep perfecting lower-league games first · Integrity +15' },
    ],
  },

  // -------------------- 10. MUSICIAN WORLD --------------------
  {
    id: 'cw_music_studio',
    worldId: 'music',
    title: '3AM Amapiano Studio Breakthrough!',
    emoji: '🎹',
    description: 'Bassline and log drum hit pure magic at 3am! Your producer jumps off the couch.',
    character: {
      name: 'DJ Maphorisa-Sello',
      role: 'Hit Producer',
      gender: 'Male',
      race: 'Black',
      personality: 'Foolish',
      traitsLabel: 'Creative + Hype + Nocturnal',
      defaultMood: 'Happy',
      speechLine: '"Eish!! That groove is gonna shut down December! Drop the snippet now!"',
      appearance: DEFAULT_MALE_STREET,
    },
    choices: [
      { id: 'tiktok_snippet', label: 'Post 15-sec TikTok dance snippet right now 📱' },
      { id: 'perfect_mix', label: 'Master audio professionally (+Quality) 🎧' },
      { id: 'feature_rival', label: 'Invite top rival vocalist on verse 2 🎤' },
    ],
  },
  {
    id: 'cw_music_label_deal',
    worldId: 'music',
    title: 'Major Record Label Drops R150k Contract',
    emoji: '📜',
    description: 'Big label executive slides a glossy contract across the table — R150k advance, but they own 80% of your masters.',
    character: {
      name: 'Label Exec Brenda',
      role: 'A&R Director',
      gender: 'Female',
      race: 'Black',
      personality: 'Smart',
      traitsLabel: 'Sharp + Ruthless + Polished',
      defaultMood: 'Calm',
      speechLine: '"Sign before midnight and the R150k clears tomorrow morning."',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'negotiate_50', label: 'Hire lawyer & demand 50/50 masters ⚖️' },
      { id: 'take_150k', label: 'Sign & take R150,000 advance cash 💵' },
      { id: 'stay_indie', label: 'Walk out & build independent empire 🚀' },
    ],
  },
  {
    id: 'cw_music_fan_mob',
    worldId: 'music',
    title: 'Mobs of Fans Surround Your Car!',
    emoji: '📸',
    description: 'Hundreds of fans spot you leaving the gig screaming your chorus with phones flashing.',
    character: {
      name: 'Superfan Lerato',
      role: 'Fan Club Lead',
      gender: 'Female',
      race: 'Black',
      personality: 'Popular',
      traitsLabel: 'Excited + Loud + Loyal',
      defaultMood: 'Happy',
      speechLine: '"WE LOVE YOUR NEW SONG!! Sing the hook for our live video!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'selfies_sec', label: 'Take selfies behind bouncer line 📸' },
      { id: 'acapella', label: 'Jump on hood & sing acapella hook 🎤' },
      { id: 'slip_out', label: 'Wave & slip quietly out back exit 🚗' },
    ],
  },

  // -------------------- 11. GENERAL / NORMAL JOB WORLD --------------------
  {
    id: 'cw_normal_big_project',
    worldId: 'normal_job',
    title: 'Career-Defining Workplace Project!',
    emoji: '💼',
    description: 'Management hands you a high-visibility deadline that could earn a raise or expose weak prep.',
    character: {
      name: 'Mr. Van Wyk',
      role: 'Department Boss',
      gender: 'Male',
      race: 'White',
      personality: 'Normal',
      traitsLabel: 'Strict + Greedy + Impatient',
      defaultMood: 'Neutral',
      speechLine: '"This client leaves Friday if this isn’t spotless. Show me what you’ve got."',
      appearance: DEFAULT_SUIT_EXEC,
    },
    choices: [
      { id: 'deliver_early', label: 'Pull overtime & deliver early (+Perf, +Raise) 🚀' },
      { id: 'team_collab', label: 'Share credit & collaborate with team 🤝' },
      { id: 'coast', label: 'Do bare minimum & clock out at 5pm 🕔' },
    ],
  },
  {
    id: 'cw_normal_client_drama',
    worldId: 'normal_job',
    title: 'VIP Client Complains Loudly at Desk!',
    emoji: '📞',
    description: 'An impatient client threatens to cancel the contract unless someone fixes a billing mistake fast.',
    character: {
      name: 'Mrs. Nkosi',
      role: 'VIP Client',
      gender: 'Female',
      race: 'Black',
      personality: 'Aggressive',
      traitsLabel: 'Direct + Impatient + Wealthy',
      defaultMood: 'Angry',
      speechLine: '"Fix this mess before lunch or we move our whole account!"',
      appearance: DEFAULT_FEMALE_PRO,
    },
    choices: [
      { id: 'solve_calmly', label: 'Own issue, fix invoice & save account ✅' },
      { id: 'escalate_boss', label: 'Pass straight to Boss’s desk 📋' },
      { id: 'snap_back', label: 'Argue back that they filled the form wrong 🔥' },
    ],
  },
];

export function pickCareerScenario(sim: SimState): CareerScenarioDef | null {
  const worldId = resolveCareerWorldId(sim);
  if (!worldId) return null;

  const soccerRole = worldId === 'soccer' ? resolveSoccerJobRole(sim) : null;

  const pool = CAREER_WORLD_SCENARIOS.filter((s) => {
    if (s.id === 'cw_excon_check') {
      return Boolean(sim.exConWatch || sim.hasCriminalRecord);
    }
    if (s.worldId !== worldId) return false;
    // Strict soccer role gating: player != coach != referee
    if (worldId === 'soccer' && soccerRole) {
      const allowed = s.soccerRoles ?? ['player'];
      if (!allowed.includes(soccerRole)) return false;
    }
    return true;
  });

  if (pool.length === 0) return null;

  const nonRepeat = pool.filter((s) => s.id !== sim.lastEventId);
  const activePool = nonRepeat.length > 0 ? nonRepeat : pool;
  let unseen = activePool.filter((s) => !sim.seenEvents.includes(s.id));
  if (unseen.length === 0) unseen = activePool;

  return unseen[Math.floor(Math.random() * unseen.length)];
}

export function buildCareerSituationCharacter(scen: CareerScenarioDef, sim: SimState): SituationCharacter {
  const c = scen.character;
  const key = c.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
  const persistedMood = sim.npcMoodStates?.[key]?.mood ?? c.defaultMood;
  return {
    name: c.name,
    gender: c.gender,
    age: Math.max(22, Math.min(62, sim.age + 4)),
    race: c.race,
    personality: c.personality,
    traitsLabel: c.traitsLabel,
    mood: persistedMood,
    speechLine: c.speechLine,
    appearance: c.appearance,
  };
}

function sendPlayerToHospital6Mo(next: SimState, cause: string, extraMoneyLoss = 0): string {
  next.stats.health = Math.max(12, Math.min(35, next.stats.health));
  next.stats.happiness = clamp(next.stats.happiness - 22);
  const bill = Math.min(next.money, Math.max(0, 1200 + extraMoneyLoss));
  next.money -= bill;
  next.activeSickness = 'Trauma Recovery (6mo Ward Stay)';
  return `🚑 CRITICAL INJURY! You rushed into ICU (${cause}) — Health dropped to ${next.stats.health}%${bill > 0 ? `, -${formatR(bill)} hospital bill` : ''}!`;
}

function applyDangerCheck(next: SimState, m: CareerWorldMetrics, cause: string): { outcomeNote: string; died: boolean } {
  if (m.dangerLevel >= 100) {
    const roll = Math.random();
    if (roll < 0.28) {
      next.alive = false;
      next.stats.health = 0;
      next.deathCause = cause;
      return { outcomeNote: `💀 MAX DANGER (100%): ${cause}!`, died: true };
    }
    const hosp = sendPlayerToHospital6Mo(next, cause);
    m.dangerLevel = 65;
    return { outcomeNote: hosp, died: false };
  }
  return { outcomeNote: '', died: false };
}

export function resolveCareerScenarioChoice(
  next: SimState,
  eventKey: string,
  choiceId: string
): {
  handled: boolean;
  logText: string;
  tone: LogItem['tone'];
  moneyDelta: number;
  stats?: Partial<SimState['stats']>;
  fatal?: boolean;
} {
  const scen = CAREER_WORLD_SCENARIOS.find((s) => s.id === eventKey);
  if (!scen) {
    return { handled: false, logText: '', tone: 'normal', moneyDelta: 0 };
  }

  const m = ensureCareerMetrics(next) ?? createDefaultCareerMetrics(scen.worldId, next.job?.title ?? 'Career', `${scen.worldId}:active`);
  let logText = '';
  let tone: LogItem['tone'] = 'normal';
  let moneyDelta = 0;
  let stats: Partial<SimState['stats']> = {};
  let fatal = false;

  const updateNpcMood = (mood: CharacterMood, mem: string) => {
    const key = scen.character.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    next.npcMoodStates = {
      ...(next.npcMoodStates ?? {}),
      [key]: { mood, angryMonthsRemaining: mood === 'Angry' ? 6 : 0, memoryNote: mem },
    };
  };

  // ---------------- CRIME / GANG SCENARIOS ----------------
  if (scen.worldId === 'crime') {
    if (eventKey === 'cw_crime_cops_chase') {
      if (choiceId === 'run') {
        if (Math.random() < (m.dangerLevel >= 80 ? 0.45 : 0.68)) {
          m.dangerLevel = clamp(m.dangerLevel + 10);
          m.mafiaRespect = clamp(m.mafiaRespect + 8);
          next.streetCred = clamp((next.streetCred ?? 10) + 10);
          stats = { health: -6, happiness: 8 };
          logText = '🏃 You vaulted three township fences and lost the SAPS Flying Squad! (+10 Danger, +8 Mafia Respect)';
          tone = 'good';
        } else {
          m.dangerLevel = clamp(m.dangerLevel + 18);
          next.prison = createPrisonSentence('Evading SAPS Pursuit', 2);
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          stats = { health: -12, happiness: -30 };
          logText = '🚓 SAPS tackled you behind the spaza! Sentenced to 2 Years at Kgosi Mampuru Prison!';
          tone = 'bad';
        }
      } else if (choiceId === 'hide_spaza') {
        if (Math.random() < 0.78) {
          m.dangerLevel = clamp(m.dangerLevel - 5);
          moneyDelta = -200;
          stats = { happiness: 5 };
          logText = '🏪 You slipped behind Uncle Jabu’s fridge crates & tipped him R200. Cops drove right past! (-5 Danger)';
          tone = 'good';
        } else {
          m.dangerLevel = clamp(m.dangerLevel + 12);
          next.wantedStars = Math.min(5, (next.wantedStars ?? 0) + 1);
          stats = { happiness: -12 };
          logText = '🚨 Snitch outside pointed at the spaza! You barely slipped out the back (+1 Wanted Star, +12 Danger).';
          tone = 'bad';
        }
      } else {
        next.prison = createPrisonSentence('Surrendered to Flying Squad', 1);
        next.jailCount = (next.jailCount ?? 0) + 1;
        next.hasCriminalRecord = true;
        next.exConWatch = true;
        stats = { happiness: -24 };
        logText = '✋ You dropped your hands and surrendered peacefully. Booked for 1 Year at Kgosi Mampuru.';
        tone = 'bad';
      }
    } else if (eventKey === 'cw_crime_lost_drugs') {
      if (choiceId === 'find_drugs') {
        if (Math.random() < 0.7) {
          m.mafiaRespect = clamp(m.mafiaRespect + 16);
          m.dangerLevel = clamp(m.dangerLevel + 10);
          moneyDelta = 1500;
          updateNpcMood('Happy', 'Recovered lost mafia shipment.');
          stats = { health: -8, happiness: 10 };
          logText = '🔍 Tracked down the thief, recovered the stash, and Don Big Boss paid R1,500 (+16 Mafia Respect)!';
          tone = 'milestone';
        } else {
          const chk = applyDangerCheck(next, m, 'Ambushed while hunting stolen syndicate drugs');
          fatal = chk.died;
          m.dangerLevel = clamp(m.dangerLevel + 18);
          stats = { health: -20, happiness: -14 };
          logText = chk.outcomeNote || '🩸 Ambush in the backlot! You took heavy blows (-20 Health, +18 Danger).';
          tone = 'bad';
        }
      } else if (choiceId === 'lie_boss') {
        if (Math.random() < 0.4) {
          m.dangerLevel = clamp(m.dangerLevel + 14);
          updateNpcMood('Neutral', 'Blamed rival crew for missing bag.');
          logText = '🤥 Big Boss narrowed his eyes... and bought your story for now (+14 Danger).';
          tone = 'normal';
        } else {
          m.mafiaRespect = clamp(m.mafiaRespect - 25);
          m.dangerLevel = clamp(m.dangerLevel + 22);
          moneyDelta = -Math.min(next.money, 2500);
          updateNpcMood('Angry', 'Caught lying to Big Boss!');
          stats = { health: -18, happiness: -22 };
          logText = '😡 Don Big Boss caught the lie! Enforcers beat you and took R2,500 penalty (-25 Respect, -18 Health).';
          tone = 'bad';
        }
      } else {
        m.mafiaRespect = clamp(m.mafiaRespect - 18);
        m.dangerLevel = clamp(m.dangerLevel + 10);
        stats = { happiness: -15 };
        logText = '🚗 You hid out in Rustenburg for two weeks until heat cooled (-18 Mafia Respect).';
        tone = 'bad';
      }
    } else if (eventKey === 'cw_crime_hit_thieves') {
      if (choiceId === 'go_boys') {
        m.mafiaRespect = clamp(m.mafiaRespect + 22);
        m.dangerLevel = clamp(m.dangerLevel + 20);
        moneyDelta = 2000;
        const chk = applyDangerCheck(next, m, 'Gunfight hitting drug thieves');
        fatal = chk.died;
        updateNpcMood('Happy', 'Rolled with the crew on the hit.');
        stats = { health: fatal ? -100 : -10, happiness: 8 };
        logText = chk.outcomeNote || '🔫 Clean sweep with the crew! Retrieved stash + R2,000 payout (+22 Mafia Respect, +20 Danger).';
        tone = fatal ? 'bad' : 'milestone';
      } else if (choiceId === 'refuse') {
        m.mafiaRespect = clamp(m.mafiaRespect - 20);
        m.dangerLevel = clamp(m.dangerLevel - 8);
        updateNpcMood('Angry', 'Refused a crew hit.');
        stats = { happiness: -12 };
        logText = '🚫 You refused the hit. Sipho spat on the ground and Big Boss cut your standing (-20 Mafia Respect).';
        tone = 'bad';
      } else {
        m.mafiaRespect = clamp(m.mafiaRespect - 35);
        m.dangerLevel = clamp(m.dangerLevel + 25);
        next.hasPoliceFriend = true;
        stats = { happiness: -16 };
        logText = '📞 You tipped off SAPS anonymously — the thieves got arrested, but the crew smells a rat (+25 Danger)!';
        tone = 'bad';
      }
    } else if (eventKey === 'cw_crime_deal_wrong') {
      if (choiceId === 'shoot') {
        m.dangerLevel = clamp(m.dangerLevel + 24);
        m.mafiaRespect = clamp(m.mafiaRespect + 20);
        const chk = applyDangerCheck(next, m, 'Shot during warehouse deal');
        fatal = chk.died;
        if (!fatal && Math.random() < 0.25) {
          next.prison = createPrisonSentence('Shootout at Warehouse Deal', 3);
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          logText = '💥 Shots echoed down the street — SAPS surrounded the block! 3 Years in Kgosi Mampuru.';
          tone = 'bad';
        } else {
          moneyDelta = 3500;
          stats = { health: fatal ? -100 : -12 };
          logText = chk.outcomeNote || '💥 You fired first, grabbed the bag (+R3,500), and tore out into the night (+24 Danger)!';
          tone = fatal ? 'bad' : 'milestone';
        }
      } else if (choiceId === 'run') {
        m.dangerLevel = clamp(m.dangerLevel + 8);
        stats = { health: -5, happiness: -6 };
        logText = '🏃 You vaulted the loading bay fence and escaped alive (+8 Danger).';
        tone = 'normal';
      } else {
        moneyDelta = 1800;
        m.mafiaRespect = clamp(m.mafiaRespect + 12);
        stats = { happiness: 10 };
        logText = '🤝 Ice-cold nerves! You talked Vusi down and walked away with R1,800 (+12 Mafia Respect).';
        tone = 'good';
      }
    } else if (eventKey === 'cw_crime_plug_arrested') {
      if (choiceId === 'bail_out') {
        const bail = Math.min(next.money, 3500);
        moneyDelta = -bail;
        m.mafiaRespect = clamp(m.mafiaRespect + 18);
        stats = { happiness: 8 };
        logText = `💸 Paid ${formatR(bail)} bail for Lunga! He swore lifelong loyalty (+18 Mafia Respect).`;
        tone = 'good';
      } else if (choiceId === 'new_plug') {
        m.dangerLevel = clamp(m.dangerLevel + 10);
        moneyDelta = 1200;
        logText = '📱 Linked up with a discreet Cape Flats supplier and kept cash moving (+R1,200, +10 Danger).';
        tone = 'normal';
      } else {
        m.mafiaRespect = clamp(m.mafiaRespect + 25);
        m.dangerLevel = clamp(m.dangerLevel + 25);
        moneyDelta = 5000;
        const chk = applyDangerCheck(next, m, 'Turf takeover retaliation');
        fatal = chk.died;
        logText = chk.outcomeNote || '😈 You claimed his whole turf and pocketed R5,000! (+25 Respect, +25 Danger)';
        tone = fatal ? 'bad' : 'milestone';
      }
    } else if (eventKey === 'cw_crime_rival_gang') {
      if (choiceId === 'fight') {
        m.dangerLevel = clamp(m.dangerLevel + 18);
        m.mafiaRespect = clamp(m.mafiaRespect + 15);
        const chk = applyDangerCheck(next, m, 'Rival gang street brawl');
        fatal = chk.died;
        stats = { health: fatal ? -100 : -15, happiness: 5 };
        logText = chk.outcomeNote || '🥊 Heavy street scrap! You stood your ground (+15 Mafia Respect, +18 Danger, -15 Health).';
        tone = fatal ? 'bad' : 'normal';
      } else if (choiceId === 'talk') {
        m.dangerLevel = clamp(m.dangerLevel - 10);
        m.mafiaRespect = clamp(m.mafiaRespect + 8);
        stats = { smarts: 4, happiness: 6 };
        logText = '🗣️ Drew clear turf borders over drinks — no bullets fired (-10 Danger, +8 Respect)!';
        tone = 'good';
      } else {
        m.dangerLevel = clamp(m.dangerLevel + 15);
        m.mafiaRespect = clamp(m.mafiaRespect + 14);
        moneyDelta = 1000;
        logText = '📱 Your boys pulled up deep! Rivals backed off fast (+R1,000 street tax, +14 Respect).';
        tone = 'good';
      }
    } else if (eventKey === 'cw_crime_house_raid') {
      if (choiceId === 'hide_guns') {
        if (Math.random() < 0.72) {
          m.dangerLevel = clamp(m.dangerLevel + 12);
          logText = '🔫 You hid the pieces beneath the floorboards just in time — SAPS found zero iron!';
          tone = 'good';
        } else {
          next.prison = createPrisonSentence('Illegal Firearm Found in Raid', 4);
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          logText = '🚨 Sniffer dogs scratched the floorboard! 4 Years in Kgosi Mampuru for illegal firearm.';
          tone = 'bad';
        }
      } else if (choiceId === 'flush_drugs') {
        m.dangerLevel = clamp(m.dangerLevel + 6);
        moneyDelta = -1000;
        logText = '🚽 Flushed the stash before the door breached! Lost R1,000 stock, stayed a free man.';
        tone = 'normal';
      } else {
        if (Math.random() < 0.55) {
          m.dangerLevel = clamp(m.dangerLevel - 8);
          logText = '😇 Kept cool, offered Captain Ndlovu rooibos, and they left empty-handed (-8 Danger)!';
          tone = 'good';
        } else {
          next.prison = createPrisonSentence('Raid Contraband Discovery', 2);
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          logText = '🚓 SAPS tore the couches open and locked you up for 2 Years!';
          tone = 'bad';
        }
      }
    } else if (eventKey === 'cw_crime_homie_shot') {
      if (choiceId === 'hospital') {
        m.mafiaRespect = clamp(m.mafiaRespect + 24);
        m.dangerLevel = clamp(m.dangerLevel + 12);
        stats = { happiness: 10, health: -4 };
        logText = '🏥 You carried Tshepo straight through ER doors and saved his life! Crew salutes your loyalty (+24 Respect).';
        tone = 'milestone';
      } else if (choiceId === 'leave_him') {
        m.mafiaRespect = clamp(m.mafiaRespect - 30);
        stats = { happiness: -25 };
        logText = '🏃 You bolted alone. Word spread fast on the streets that you left a homie bleeding (-30 Mafia Respect).';
        tone = 'bad';
      } else {
        m.mafiaRespect = clamp(m.mafiaRespect + 10);
        stats = { happiness: 4 };
        logText = '🚑 Paramedics arrived in 6 minutes while you kept watch from the shadows (+10 Respect).';
        tone = 'good';
      }
    } else if (eventKey === 'cw_crime_gun_drama') {
      if (choiceId === 'pull_gun') {
        m.dangerLevel = clamp(m.dangerLevel + 24);
        m.mafiaRespect = clamp(m.mafiaRespect + 20);
        const chk = applyDangerCheck(next, m, 'Gun standoff escalated');
        fatal = chk.died;
        moneyDelta = 2200;
        logText = chk.outcomeNote || '🔫 They froze instantly and handed over R2,200 owed (+20 Respect, +24 Danger)!';
        tone = fatal ? 'bad' : 'milestone';
      } else if (choiceId === 'put_down') {
        m.dangerLevel = clamp(m.dangerLevel - 10);
        stats = { happiness: 6, health: -6 };
        logText = '🤝 Kept the gun holstered and settled it old-school (-10 Danger).';
        tone = 'good';
      } else {
        m.dangerLevel = clamp(m.dangerLevel + 20);
        if (Math.random() < 0.35) {
          next.prison = createPrisonSentence('Discharging Firearm in Public', 2);
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          logText = '🚓 Patrol van two streets over heard the gunshot! Arrested for 2 Years.';
          tone = 'bad';
        } else {
          stats = { happiness: 4 };
          logText = '💥 Warning shot echoed across the zinc roofs and cleared the alley (+20 Danger)!';
          tone = 'normal';
        }
      }
    } else if (eventKey === 'cw_crime_mafia_mission') {
      if (choiceId === 'accept_mission') {
        if (Math.random() < (m.dangerLevel >= 85 ? 0.55 : 0.78)) {
          moneyDelta = 2000;
          m.mafiaRespect = clamp(m.mafiaRespect + 30);
          m.dangerLevel = clamp(m.dangerLevel + 16);
          updateNpcMood('Happy', 'Delivered Don mission cleanly.');
          stats = { happiness: 14 };
          logText = '🕶️ Don Big Boss Mission Success! +R2,000, +30 Mafia Respect!';
          tone = 'milestone';
        } else {
          m.mafiaRespect = clamp(m.mafiaRespect - 12);
          m.dangerLevel = clamp(m.dangerLevel + 25);
          const chk = applyDangerCheck(next, m, 'Don mission went wrong');
          fatal = chk.died;
          updateNpcMood('Angry', 'Mission failed under pressure.');
          stats = { health: -18, happiness: -16 };
          logText = chk.outcomeNote || '🚨 Mission compromised! Big Boss fined your crew and Danger surged (+25 Danger).';
          tone = 'bad';
        }
      } else if (choiceId === 'ask_more') {
        if (m.mafiaRespect >= 60) {
          moneyDelta = 5000;
          m.dangerLevel = clamp(m.dangerLevel + 20);
          stats = { happiness: 16 };
          logText = '💸 Your Mafia Respect spoke loud — Big Boss approved R5,000 cut! (+20 Danger)';
          tone = 'milestone';
        } else {
          m.mafiaRespect = clamp(m.mafiaRespect - 15);
          updateNpcMood('Angry', 'Demanded too big a cut.');
          stats = { health: -10, happiness: -12 };
          logText = '😡 Don slapped the table: "Earn your stripes first!" (-15 Mafia Respect)';
          tone = 'bad';
        }
      } else {
        m.dangerLevel = clamp(m.dangerLevel - 12);
        m.mafiaRespect = clamp(m.mafiaRespect - 8);
        logText = '😶 Stayed off the radar tonight (-12 Danger, -8 Respect).';
        tone = 'normal';
      }
    } else if (eventKey === 'cw_excon_check') {
      if (choiceId === 'cooperate') {
        stats = { happiness: -4 };
        logText = '🪪 Ex-Con Watch: SAPS checked your car twice because of your record, then let you pass.';
        tone = 'normal';
      } else if (choiceId === 'argue') {
        next.wantedStars = Math.min(5, (next.wantedStars ?? 0) + 1);
        stats = { happiness: -8 };
        logText = '🗣️ Heated words at the roadblock! Sergeant Botha flagged your plates (+1 Wanted Star).';
        tone = 'bad';
      } else {
        if (Math.random() < 0.45) {
          next.prison = createPrisonSentence('Fleeing SAPS Roadblock (Ex-Con)', 3);
          next.jailCount = (next.jailCount ?? 0) + 1;
          logText = '🚓 Caught 500m down the highway! Returned to Kgosi Mampuru for 3 Years.';
          tone = 'bad';
        } else {
          m.dangerLevel = clamp(m.dangerLevel + 15);
          logText = '🏃 You lost Sergeant Botha in township traffic (+15 Danger)!';
          tone = 'normal';
        }
      }
    }

  // ---------------- 2. PRESIDENT SCENARIOS ----------------
  } else if (scen.worldId === 'president') {
    const syncPol = (appDelta: number, powDelta: number, protDelta = 0) => {
      m.approvalRating = clamp(m.approvalRating + appDelta);
      m.powerLevel = clamp(m.powerLevel + powDelta);
      m.protestsCount = Math.max(0, m.protestsCount + protDelta);
      if (next.politicalOffice) {
        next.politicalOffice.approvalRating = m.approvalRating;
      }
      if (next.worldState?.government) {
        next.worldState.government.publicApproval = m.approvalRating;
      }
    };

    if (eventKey === 'cw_pres_cabinet_schools') {
      if (choiceId === 'cut_military') {
        syncPol(+14, +6);
        stats = { happiness: 8 };
        logText = '✂️ Cut VIP luxury convoys to build 400 new classrooms! Public cheered (+14% Approval, +6% Power).';
        tone = 'milestone';
      } else if (choiceId === 'raise_taxes') {
        syncPol(-12, +8, +1);
        stats = { happiness: -6 };
        logText = '📈 Raised taxes to balance schools budget. Unions and motorists grumbled (-12% Approval, +1 Protest).';
        tone = 'bad';
      } else {
        syncPol(+4, -6);
        logText = '🏦 Borrowed IMF emergency school loan. Classrooms opened, debt climbed (+4% Approval, -6% Power).';
        tone = 'normal';
      }
    } else if (eventKey === 'cw_pres_press_corruption') {
      if (choiceId === 'deny') {
        syncPol(-18, -8, +1);
        stats = { happiness: -10 };
        logText = '🙅 Denying leaked documents backfired on live TV! Headlines roared (-18% Approval, +1 Protest).';
        tone = 'bad';
      } else if (choiceId === 'admit_fix') {
        syncPol(+20, +10);
        stats = { happiness: 14, smarts: 3 };
        logText = '✅ Your honest transparency won rare cross-party praise (+20% Approval, +10% Power)!';
        tone = 'milestone';
      } else {
        syncPol(-24, -12, +2);
        stats = { happiness: -14 };
        logText = '🚪 Walking out angry triggered nationwide #Resign trending (-24% Approval, +2 Protests)!';
        tone = 'bad';
      }
    } else if (eventKey === 'cw_pres_union_protest') {
      if (choiceId === 'talk_crowd') {
        syncPol(+18, +8, -1);
        stats = { happiness: 12 };
        logText = '🎤 You walked onto the Union Buildings steps unscripted and listened! Crowd cheered (+18% Approval)!';
        tone = 'milestone';
      } else if (choiceId === 'send_police') {
        syncPol(-26, +5, +2);
        stats = { happiness: -16 };
        logText = '🚓 Teargas outside Union Buildings sparked global outrage (-26% Approval, +2 Protests)!';
        tone = 'bad';
      } else {
        syncPol(-14, -6, +1);
        stats = { happiness: -8 };
        logText = '🪟 Ignoring 5,000 citizens at your gates looked cold on evening news (-14% Approval).';
        tone = 'bad';
      }
    } else if (eventKey === 'cw_pres_opposition_tv') {
      if (choiceId === 'respond_tv') {
        syncPol(+12, +8);
        stats = { happiness: 8 };
        logText = '📊 Sharp prime-time rebuttal backed by real stats flipped undecided voters (+12% Approval)!';
        tone = 'good';
      } else if (choiceId === 'ignore_tv') {
        syncPol(-5, +2);
        logText = '📋 You stayed focused on cabinet bills rather than TV noise (-5% Approval).';
        tone = 'normal';
      } else {
        syncPol(+8, +14);
        stats = { happiness: 6 };
        logText = '📁 Your dossier exposed his hidden offshore yacht — opposition muted for weeks (+14% Power)!';
        tone = 'good';
      }
    } else if (eventKey === 'cw_pres_minister_scandal') {
      if (choiceId === 'fire_minister') {
        syncPol(+20, +12);
        stats = { happiness: 12 };
        logText = '🔥 Fired corrupt Minister Dlamini live at 7pm! Anti-corruption rating surged (+20% Approval)!';
        tone = 'milestone';
      } else if (choiceId === 'protect_minister') {
        syncPol(-28, -10, +2);
        stats = { happiness: -14 };
        logText = '🛡️ Protecting a tainted ally triggered nationwide protests and impeachment talk (-28% Approval)!';
        tone = 'bad';
      } else {
        syncPol(+4, +4);
        logText = '🔍 Suspended him quietly pending Hawks audit (+4% Approval, +4% Power).';
        tone = 'normal';
      }
    } else if (eventKey === 'cw_pres_foreign_visit') {
      if (choiceId === 'trade_deal') {
        syncPol(+16, +10);
        moneyDelta = 25000;
        stats = { happiness: 10 };
        logText = '🤝 Signed landmark green-industrial trade pact! Factories humming (+16% Approval, +R25,000 diplomatic stipend).';
        tone = 'milestone';
      } else if (choiceId === 'refuse_deal') {
        syncPol(+6, +8);
        logText = '🇿🇦 Stood firm protecting South African local jobs (+6% Approval, +8% Power).';
        tone = 'good';
      } else {
        syncPol(-6, -4);
        logText = '💰 Secured R2B infrastructure aid but critics questioned sovereignty (-6% Approval).';
        tone = 'normal';
      }
    } else if (eventKey === 'cw_pres_eskom_crisis') {
      if (choiceId === 'fire_eskom') {
        syncPol(+10, +6);
        logText = '⚡ Swept Eskom leadership and appointed grid turnaround engineers (+10% Approval)!';
        tone = 'good';
      } else if (choiceId === 'build_solar') {
        syncPol(+20, +12);
        stats = { happiness: 14 };
        logText = '☀️ Launched massive solar & battery farms! Lights stayed on through winter (+20% Approval)!';
        tone = 'milestone';
      } else {
        syncPol(-18, -8, +1);
        stats = { happiness: -10 };
        logText = '🗣️ Voters are tired of blame games during dark evenings (-18% Approval, +1 Protest).';
        tone = 'bad';
      }
    } else if (eventKey === 'cw_pres_bribe_10m') {
      if (choiceId === 'take_bribe') {
        moneyDelta = 10000000;
        syncPol(-30, -15, +2);
        if (Math.random() < 0.38) {
          next.politicalOffice = null;
          next.job = null;
          next.prison = createPrisonSentence('Presidential R10M Bribery Scandal', 6);
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          logText = '🚨 STING OPERATION! Hawks taped the R10M bribe — IMPEACHED & jailed for 6 Years!';
          tone = 'bad';
        } else {
          logText = '💰 Pocketed R10,000,000 secretly... rumours swirl across Parliament (-30% Approval)!';
          tone = 'bad';
        }
      } else if (choiceId === 'report_bribe') {
        syncPol(+22, +14);
        stats = { happiness: 15 };
        logText = '🚨 Handed lobbyist straight to the Hawks! Nation hails your integrity (+22% Approval)!';
        tone = 'milestone';
      } else {
        syncPol(+25, +18);
        stats = { happiness: 16 };
        logText = '🎙️ Played secret bribe recording in Parliament — opposition stood and clapped (+25% Approval)!';
        tone = 'milestone';
      }
    } else if (eventKey === 'cw_pres_assassination_threat') {
      if (choiceId === 'increase_sec') {
        syncPol(+6, +12);
        logText = '🛡️ Armoured motorcade & snipers thwarted the plot before the stadium gates opened (+12% Power)!';
        tone = 'good';
      } else if (choiceId === 'cancel_event') {
        syncPol(-10, -4);
        logText = '🏠 Stayed safe inside Union Buildings while security swept Pretoria (-10% Approval).';
        tone = 'normal';
      } else {
        if (Math.random() < 0.2) {
          const chk = sendPlayerToHospital6Mo(next, 'Attempted stadium assassination');
          syncPol(+18, +10);
          logText = chk;
          tone = 'bad';
        } else {
          syncPol(+24, +20);
          stats = { happiness: 18 };
          logText = '🇿🇦 Walked onstage fearless! Crowd roared for 10 minutes straight (+24% Approval, +20% Power)!';
          tone = 'milestone';
        }
      }
    }

    // Low approval impeachment risk check
    if (next.politicalOffice && m.approvalRating <= 15 && Math.random() < 0.5) {
      next.politicalOffice = null;
      next.job = null;
      stats = { ...stats, happiness: -30 };
      logText += ' 📉 PARLIAMENT VOTED YOU OUT (Approval crashed below 15%)!';
      tone = 'bad';
    }

  // ---------------- 3. CEO SCENARIOS ----------------
  } else if (scen.worldId === 'ceo') {
    if (eventKey === 'cw_ceo_market_crash') {
      if (choiceId === 'sell_shares') {
        moneyDelta = 220000;
        m.companyValue = Math.max(200000, m.companyValue - 500000);
        m.ceoStress = clamp(m.ceoStress + 16);
        logText = `📉 Sold shares early for +R220,000 liquidity, but Company Value fell -R500,000 (${formatR(m.companyValue)}).`;
        tone = 'bad';
      } else if (choiceId === 'buy_more') {
        const spend = Math.min(next.money, 150000);
        moneyDelta = -spend;
        m.companyValue += 450000;
        m.ceoStress = clamp(m.ceoStress + 10);
        logText = `📈 Bold CEO buyback! Company Value rebounded +R450,000 to ${formatR(m.companyValue)}!`;
        tone = 'milestone';
      } else {
        m.companyValue += 150000;
        m.ceoStress = clamp(m.ceoStress - 6);
        stats = { happiness: 6 };
        logText = `🎙️ Calm Sandton press briefing stabilized the stock (+R150,000 value, -6% Stress)!`;
        tone = 'good';
      }
    } else if (eventKey === 'cw_ceo_market_boom') {
      if (choiceId === 'sell_profit') {
        moneyDelta = 300000;
        stats = { happiness: 14 };
        logText = '🚀 Cashed out R300,000 dividend during the Sandton boom!';
        tone = 'milestone';
      } else if (choiceId === 'expand_company') {
        m.companyValue += 600000;
        m.workersCount += 18;
        m.ceoStress = clamp(m.ceoStress + 8);
        logText = `🏢 Expanded across Cape Town & Durban! Company Value jumped +R600,000 (${formatR(m.companyValue)})!`;
        tone = 'milestone';
      } else {
        m.companyValue += 250000;
        m.ceoStress = clamp(m.ceoStress - 14);
        stats = { happiness: 16 };
        logText = '🎉 Paid staff bonuses — productivity & morale broke records (-14% Stress, +R250k Value)!';
        tone = 'good';
      }
    } else if (eventKey === 'cw_ceo_port_delay') {
      if (choiceId === 'air_freight') {
        const fee = Math.min(next.money, 150000);
        moneyDelta = -fee;
        m.companyValue += 300000;
        m.ceoStress = clamp(m.ceoStress + 8);
        logText = `✈️ Air-freighted stock around Durban backlog (-${formatR(fee)}) & saved retail contracts (+R300k Value)!`;
        tone = 'good';
      } else if (choiceId === 'local_supplier') {
        m.companyValue += 200000;
        m.ceoStress = clamp(m.ceoStress - 5);
        logText = '🇿🇦 Partnered with Ekurhuleni manufacturer — faster delivery & lower risk (+R200k Value)!';
        tone = 'good';
      } else {
        m.companyValue = Math.max(200000, m.companyValue - 350000);
        m.ceoStress = clamp(m.ceoStress + 18);
        logText = '⏳ Lost major supermarket shelf space waiting on Durban port (-R350k Value, +18% Stress).';
        tone = 'bad';
      }
    } else if (eventKey === 'cw_ceo_supplier_double') {
      if (choiceId === 'new_supplier') {
        m.companyValue += 150000;
        logText = '🔍 Switched to competitive regional vendor and beat the squeeze (+R150k Value)!';
        tone = 'good';
      } else if (choiceId === 'raise_prices') {
        m.companyValue -= 100000;
        m.ceoStress = clamp(m.ceoStress + 10);
        logText = '📈 Raised consumer prices — some customers walked (-R100k Value, +10% Stress).';
        tone = 'normal';
      } else {
        moneyDelta = 75000;
        m.companyValue += 220000;
        logText = '🤝 Locked 2-year wholesale discount (+R75k savings, +R220k Value)!';
        tone = 'good';
      }
    } else if (eventKey === 'cw_ceo_workers_strike') {
      if (choiceId === 'give_raise') {
        moneyDelta = -Math.min(next.money, 90000);
        m.ceoStress = clamp(m.ceoStress - 15);
        m.companyValue += 180000;
        stats = { happiness: 10 };
        logText = '💵 Approved living wage raise! Strike ended in cheers (-15% Stress, +R180k Value)!';
        tone = 'good';
      } else if (choiceId === 'fire_strikers') {
        m.workersCount = Math.max(8, m.workersCount - 15);
        m.companyValue = Math.max(150000, m.companyValue - 400000);
        m.ceoStress = clamp(m.ceoStress + 25);
        stats = { happiness: -14 };
        logText = '🔥 Mass firing sparked CCMA lawsuits & boycott (-R400k Value, +25% Stress)!';
        tone = 'bad';
      } else {
        m.ceoStress = clamp(m.ceoStress - 8);
        m.companyValue += 250000;
        logText = '🤝 Signed fair productivity-linked pay agreement with union (+R250k Value)!';
        tone = 'good';
      }
    } else if (eventKey === 'cw_ceo_competitor_steal') {
      if (choiceId === 'sue') {
        moneyDelta = -Math.min(next.money, 100000);
        m.companyValue += 350000;
        logText = '⚖️ Won High Court interdict & settlement against rival CEO (+R350k Value)!';
        tone = 'good';
      } else if (choiceId === 'better_product') {
        m.companyValue += 500000;
        m.ceoStress = clamp(m.ceoStress + 10);
        logText = '🚀 Shipped v2.0 so good rivals looked outdated overnight (+R500k Value)!';
        tone = 'milestone';
      } else {
        const cost = Math.min(next.money, 400000);
        moneyDelta = -cost;
        m.companyValue += 900000;
        m.workersCount += 30;
        logText = `🏦 Acquired Apex Corp outright! Monopoly footprint surged +R900k (${formatR(m.companyValue)})!`;
        tone = 'milestone';
      }
    } else if (eventKey === 'cw_ceo_investor_50pct') {
      if (choiceId === 'accept_50') {
        moneyDelta = 800000;
        m.companyValue += 400000;
        m.ceoStress = clamp(m.ceoStress - 10);
        logText = '💰 Took R800,000 growth cash for 50% equity (+R400k Valuation)!';
        tone = 'milestone';
      } else if (choiceId === 'refuse') {
        m.ceoStress = clamp(m.ceoStress + 12);
        m.companyValue += 150000;
        logText = '🛡️ Refused shark deal and kept 100% control (+R150k Value, +12% Stress).';
        tone = 'normal';
      } else {
        moneyDelta = 450000;
        m.companyValue += 500000;
        logText = '🤝 Nailed 20% counter-offer! Pocketed R450k while keeping voting control (+R500k Value)!';
        tone = 'milestone';
      }
    } else if (eventKey === 'cw_ceo_losing_money') {
      if (choiceId === 'cut_jobs') {
        m.workersCount = Math.max(5, m.workersCount - 12);
        m.companyValue += 120000;
        m.ceoStress = clamp(m.ceoStress + 14);
        stats = { happiness: -10 };
        logText = '✂️ Cut 12 roles to balance quarterly burn (+R120k Value, -10 Happiness).';
        tone = 'normal';
      } else if (choiceId === 'cut_own_pay') {
        moneyDelta = -Math.min(next.money, 45000);
        m.ceoStress = clamp(m.ceoStress - 12);
        m.companyValue += 300000;
        stats = { happiness: 12 };
        logText = '🙏 Slashed your own CEO bonus! Team rallied twice as hard (+R300k Value, -12% Stress)!';
        tone = 'milestone';
      } else {
        moneyDelta = 250000;
        m.ceoStress = clamp(m.ceoStress + 16);
        logText = '🏦 Secured R250k corporate bridge facility (+16% Stress).';
        tone = 'normal';
      }
    } else if (eventKey === 'cw_ceo_factory_breakdown') {
      if (choiceId === 'fix_50k') {
        moneyDelta = -Math.min(next.money, 50000);
        m.companyValue += 100000;
        logText = '🔧 Repaired plant turbines overnight (-R50,000, production back on!).';
        tone = 'good';
      } else if (choiceId === 'new_200k') {
        moneyDelta = -Math.min(next.money, 200000);
        m.companyValue += 650000;
        m.ceoStress = clamp(m.ceoStress - 15);
        logText = '⚡ Installed solar-backed German machines (-R200k)! Company Value jumped +R650,000!';
        tone = 'milestone';
      } else {
        m.companyValue = Math.max(150000, m.companyValue - 250000);
        m.ceoStress = clamp(m.ceoStress + 12);
        logText = '🛑 Shut plant for 7 days — lost orders (-R250,000 Value).';
        tone = 'bad';
      }
    } else if (eventKey === 'cw_ceo_gov_tender') {
      if (choiceId === 'bid_low') {
        if (Math.random() < 0.72) {
          moneyDelta = 450000;
          m.companyValue += 700000;
          logText = '📄 WON R10M GOVERNMENT TENDER! +R450,000 advance & +R700,000 Company Value!';
          tone = 'milestone';
        } else {
          m.ceoStress = clamp(m.ceoStress + 10);
          logText = '📄 Missed the R10M tender by 1 point on technical grading.';
          tone = 'normal';
        }
      } else if (choiceId === 'bid_high') {
        if (Math.random() < 0.45) {
          moneyDelta = 750000;
          m.companyValue += 950000;
          logText = '📈 Won R10M tender at full margin!! +R750,000 profit & +R950,000 Value!';
          tone = 'milestone';
        } else {
          m.ceoStress = clamp(m.ceoStress + 8);
          logText = '📈 Bid came in too steep for Treasury committee.';
          tone = 'bad';
        }
      } else {
        if (Math.random() < 0.35) {
          next.prison = createPrisonSentence('Bribery on R10M Government Tender', 5);
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          next.job = null;
          logText = '🚨 SIU STING!! Busted bribing tender official — stripped of CEO & jailed 5 Years!';
          tone = 'bad';
        } else {
          moneyDelta = 600000;
          m.companyValue += 600000;
          m.ceoStress = clamp(m.ceoStress + 22);
          logText = '💼 Shady tender went through (+R600k cash), but SIU investigators are sniffing (+22% Stress)!';
          tone = 'bad';
        }
      }
    }

  // ---------------- 9c. SOCCER REFEREE SCENARIOS ----------------
  } else if (eventKey.startsWith('cw_ref_')) {
    const rc = next.refereeCareer;
    if (eventKey === 'cw_ref_soweto_derby') {
      if (choiceId === 'no_pen_yellow') {
        m.jobRespect = clamp(m.jobRespect + 15);
        next.karma = clamp((next.karma ?? 50) + 20);
        next.workPerformance = clamp((next.workPerformance ?? 70) + 12);
        if (rc) {
          rc.ratingAvg = Math.min(10, Number((rc.ratingAvg + 0.4).toFixed(1)));
          rc.accuracyPct = clamp(rc.accuracyPct + 4);
        }
        stats = { happiness: 6 };
        logText = '🟨 Soweto Derby: No penalty & yellow card for diving! Crowd booed hard, but Integrity +20 & Reputation +15!';
        tone = 'milestone';
      } else if (choiceId === 'give_pen') {
        m.jobRespect = clamp(m.jobRespect - 15);
        next.karma = clamp((next.karma ?? 50) - 25);
        next.workPerformance = clamp((next.workPerformance ?? 70) - 10);
        if (rc) {
          rc.ratingAvg = Math.max(1, Number((rc.ratingAvg - 0.6).toFixed(1)));
          rc.accuracyPct = clamp(rc.accuracyPct - 6);
        }
        stats = { happiness: 5 };
        if (Math.random() < 0.4) {
          logText = '⚠️ Soweto Derby: Gave the soft penalty. Home crowd erupted (+5 Happiness), Integrity -25 — SAFA opened an investigation!';
          tone = 'bad';
        } else {
          logText = '⚠️ Soweto Derby: Gave the penalty to please the crowd (+5 Happiness). Integrity -25, heavy debate on TV tonight.';
          tone = 'bad';
        }
      } else {
        m.jobRespect = clamp(m.jobRespect + 8);
        next.karma = clamp((next.karma ?? 50) + 8);
        next.workPerformance = clamp((next.workPerformance ?? 70) + 6);
        stats = { smarts: 10 };
        logText = '📺 Soweto Derby: Checked the VAR monitor yourself! Both coaches shouted about time wasting, Smarts +10.';
        tone = 'good';
      }
    } else if (eventKey === 'cw_ref_bribe_offer') {
      if (choiceId === 'report_safa_bribe') {
        next.karma = clamp((next.karma ?? 50) + 25);
        m.jobRespect = clamp(m.jobRespect + 18);
        stats = { happiness: 8 };
        logText = '🛡️ Refused the R50,000 bribe & reported straight to SAFA Ethics! Integrity +25, Reputation +15.';
        tone = 'milestone';
      } else if (choiceId === 'chase_away') {
        next.karma = clamp((next.karma ?? 50) + 10);
        m.jobRespect = clamp(m.jobRespect + 6);
        stats = { happiness: 2 };
        logText = '🚫 Sent the fixer packing and focused on the match. Integrity +10.';
        tone = 'good';
      } else {
        if (Math.random() < 0.48) {
          next.prison = createPrisonSentence('Match Fixing & Bribery', 3);
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          next.job = null;
          next.refereeCareer = undefined;
          logText = '🚓 STING OPERATION! Hawks caught you taking the bribe envelope. Stripped of badge & jailed 3 years!';
          tone = 'bad';
        } else {
          moneyDelta = 50000;
          next.karma = clamp((next.karma ?? 50) - 30);
          logText = '💸 Pocketed R50,000 cash from the fixer. Integrity -30 — guilt and Hawks risk hang over you.';
          tone = 'bad';
        }
      }
    } else if (eventKey === 'cw_ref_psl_promotion' && choiceId === 'accept_psl') {
      moneyDelta = 12000;
      m.jobRespect = clamp(m.jobRespect + 15);
      next.workPerformance = clamp((next.workPerformance ?? 70) + 10);
      if (rc) {
        if (rc.league === 'regional') rc.league = 'motsepe';
        else if (rc.league === 'motsepe') rc.league = 'psl';
      }
      stats = { happiness: 14 };
      logText = '🏆 SAFA Promotion Call-Up! Stepped up a refereeing tier with R12,000 match-panel bonus!';
      tone = 'milestone';
    } else {
      const first = scen.choices[0]?.id;
      const second = scen.choices[1]?.id;
      if (choiceId === first) {
        m.jobRespect = clamp(m.jobRespect + 12);
        next.karma = clamp((next.karma ?? 50) + 12);
        next.workPerformance = clamp((next.workPerformance ?? 70) + 8);
        if (rc && eventKey === 'cw_ref_fitness_test') {
          rc.fitness = clamp(rc.fitness + 12);
        }
        stats = { happiness: 8, smarts: eventKey === 'cw_ref_offside_goal' ? 6 : 2 };
        logText = `${scen.emoji} Strong refereeing call in "${scen.title}"! Reputation +10, Integrity +12.`;
        tone = 'milestone';
      } else if (choiceId === second) {
        m.jobRespect = clamp(m.jobRespect + 5);
        next.karma = clamp((next.karma ?? 50) + 5);
        stats = { smarts: 6, health: eventKey === 'cw_ref_fitness_test' ? 5 : 0 };
        logText = `${scen.emoji} Calm, composed decision in "${scen.title}". (+6 Smarts, +5 Respect)`;
        tone = 'good';
      } else {
        m.jobRespect = clamp(m.jobRespect - 10);
        next.karma = clamp((next.karma ?? 50) - 8);
        stats = { happiness: -6 };
        logText = `${scen.emoji} Controversial reaction in "${scen.title}" hurt your standing (-10 Reputation).`;
        tone = 'bad';
      }
    }

  // ---------------- 4..11 TEACHER / DOCTOR / POLICE / SPAZA / TAXI / SOCCER / MUSIC / NORMAL ----------------
  } else {
    const first = scen.choices[0]?.id;
    const second = scen.choices[1]?.id;
    if (choiceId === first) {
      m.studentRespect = clamp(m.studentRespect + 12);
      m.jobRespect = clamp(m.jobRespect + 12);
      next.workPerformance = clamp((next.workPerformance ?? 70) + 8);
      const bonus = scen.worldId === 'soccer' || scen.worldId === 'music' ? 25000 : scen.worldId === 'spaza' || scen.worldId === 'taxi' ? 1800 : 1200;
      moneyDelta = bonus;
      stats = { happiness: 10, smarts: 2 };
      logText = `${scen.emoji} Handled "${scen.title}" like a pro! Earned ${formatR(bonus)} & +12 Career Respect.`;
      tone = 'milestone';
    } else if (choiceId === second) {
      m.studentRespect = clamp(m.studentRespect + 5);
      m.jobRespect = clamp(m.jobRespect + 6);
      next.workPerformance = clamp((next.workPerformance ?? 70) + 4);
      stats = { happiness: 6 };
      logText = `${scen.emoji} Took steady action on "${scen.title}" (+6 Career Respect, +6 Happiness).`;
      tone = 'good';
    } else {
      const risky = scen.choices.find((c) => c.id === choiceId && (c.jailRisk || c.deathRisk));
      if (risky && Math.random() < 0.28) {
        next.prison = createPrisonSentence(`Workplace Incident (${scen.title})`, 1);
        next.jailCount = (next.jailCount ?? 0) + 1;
        next.hasCriminalRecord = true;
        next.exConWatch = true;
        logText = `🚓 Risky move during "${scen.title}" led to a 1-Year sentence at Kgosi Mampuru!`;
        tone = 'bad';
      } else {
        m.studentRespect = clamp(m.studentRespect - 6);
        m.jobRespect = clamp(m.jobRespect - 6);
        stats = { happiness: -6 };
        logText = `${scen.emoji} Questionable call on "${scen.title}" caused tension (-6 Career Respect, -6 Happiness).`;
        tone = 'bad';
      }
    }
  }

  next.careerWorldMetrics = m;
  if (moneyDelta !== 0) {
    next.financialLedger = [
      createLedgerEntry(
        next.age,
        next.months,
        scen.worldId === 'crime' ? 'Crime & Legal' : scen.worldId === 'ceo' ? 'Business & Tenders' : 'Salary',
        `${scen.title} (${choiceId})`,
        moneyDelta,
        next.money + moneyDelta
      ),
      ...(next.financialLedger ?? []).slice(0, 140),
    ];
  }

  return { handled: true, logText, tone, moneyDelta, stats, fatal };
}

// =========================================================================
// CAREER OFFICES FOR EVERY CAREER WORLD (Person with Personality + Mood)
// =========================================================================

const CAREER_OFFICE_METAS: Record<CareerWorldId, CareerOfficeMeta> = {
  crime: {
    worldId: 'crime',
    signTitle: "DON'S BACKROOM OFFICE",
    signSubtitle: 'Syndicate Hideout · Mafias & Respect Only',
    doorLabel: 'Knock on Steel Door',
    npcName: 'Don "Big Boss"',
    roleTitle: 'Mafia Boss',
    immutableTraits: 'Ruthless + Calm + Dangerous',
    defaultMood: 'Calm',
    gender: 'Male',
    appearance: { skinTone: '#4B2D1B', hairColor: '#0F172A', hairStyle: 'fade', hasGlasses: true },
    accentText: 'text-red-300',
    signBorder: 'border-red-500/45 bg-red-950/40',
    doorColor: 'from-[#2A1014] to-[#130709] border-red-400/35',
    deskColor: 'from-[#3B151A] to-[#1D0A0D]',
    propsRow: '🔫  💵  🥃',
    badgeBg: 'bg-red-500/20 text-red-200 border-red-400/35',
    greeting: (_sim, mood) =>
      mood === 'Angry'
        ? '"You got nerve showing up after messing up my streets. Speak fast."'
        : '"Sit down. Clean jobs pay R2,000 and serious respect. Ready to work?"',
    actions: [
      { id: 'don_mission', label: '🔫 Take Mafia Mission (+R2,000, +30 Respect)', tone: 'money' },
      { id: 'lay_low', label: '🕶️ Pay R500 Tribute & Lay Low (-25 Danger)', tone: 'normal' },
      { id: 'respect_check', label: '👑 Flex Street Reputation & Ask Rank Promotion', tone: 'normal' },
      { id: 'leave_crime', label: '🚪 Walk Away From Gang Life (Quit Crime)', tone: 'danger' },
    ],
  },
  president: {
    worldId: 'president',
    signTitle: 'PRESIDENTIAL SUITE · UNION BUILDINGS',
    signSubtitle: 'Pretoria West Wing · Cabinet, Press & VIP Detail',
    doorLabel: 'Enter West Wing Office',
    npcName: 'Secretary Naledi',
    roleTitle: 'Presidential Chief of Staff',
    immutableTraits: 'Loyal + Smart + Calm',
    defaultMood: 'Calm',
    gender: 'Female',
    appearance: DEFAULT_FEMALE_PRO,
    accentText: 'text-amber-300',
    signBorder: 'border-amber-400/45 bg-amber-950/30',
    doorColor: 'from-[#2B2111] to-[#140F07] border-amber-300/35',
    deskColor: 'from-[#423219] to-[#21180B]',
    propsRow: '🇿🇦  📜  🎙️',
    badgeBg: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
    greeting: (sim) =>
      `Bodyguard Thabo nods at the door. Minister Dlamini waits on line 2. Public approval is at ${sim.careerWorldMetrics?.approvalRating ?? 62}%.`,
    actions: [
      { id: 'address_protests', label: '🎤 Address Protesters at Red Carpet (+Approval)', tone: 'normal' },
      { id: 'cabinet_audit', label: '⚖️ Clean Out Corrupt Ministers (+Approval, +Power)', tone: 'normal' },
      { id: 'security_sweep', label: '🛡️ Bodyguard Thabo: VIP Security Sweep', tone: 'normal' },
      { id: 'emergency_solar', label: '⚡ Sign Eskom Solar Relief Directive (+10% Approval)', tone: 'money' },
    ],
  },
  ceo: {
    worldId: 'ceo',
    signTitle: '20TH FLOOR · SANDTON EXECUTIVE SUITE',
    signSubtitle: 'Boardroom, CFO Desk & JSE Ticker Screens',
    doorLabel: 'Enter Glass Boardroom',
    npcName: 'Mr. Pieterse (CFO)',
    roleTitle: 'Chief Financial Officer',
    immutableTraits: 'Strict + Numbers + Worried',
    defaultMood: 'Stressed',
    gender: 'Male',
    appearance: DEFAULT_SUIT_EXEC,
    accentText: 'text-cyan-300',
    signBorder: 'border-cyan-400/45 bg-cyan-950/30',
    doorColor: 'from-[#142536] to-[#0B141E] border-cyan-300/35',
    deskColor: 'from-[#1B3347] to-[#0F1E2B]',
    propsRow: '📊  💼  ☕',
    badgeBg: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35',
    greeting: (sim) =>
      `Executive Secretary hands you espresso. Company Value: ${formatR(sim.careerWorldMetrics?.companyValue ?? 2500000)}. Rival CEO is watching your moves.`,
    actions: [
      { id: 'ceo_dividend', label: '💰 Draw CEO Performance Bonus (+R150,000)', tone: 'money' },
      { id: 'ceo_strategy', label: '📈 Launch Sandton Growth Sprint (+R350k Value)', tone: 'normal' },
      { id: 'ceo_wellness', label: '☕ Executive Wellness & Delegate (-22% Stress)', tone: 'normal' },
      { id: 'ceo_rival_clash', label: '🥊 Call Out Rival CEO Over Market Share', tone: 'danger' },
    ],
  },
  teacher: {
    worldId: 'teacher',
    signTitle: 'STAFFROOM & PRINCIPAL DESK',
    signSubtitle: 'Lesson Prep, Exam Scripts & Learner Care',
    doorLabel: 'Enter Staffroom',
    npcName: 'Principal Dlamini',
    roleTitle: 'School Principal',
    immutableTraits: 'Calm + Strict + Observant',
    defaultMood: 'Calm',
    gender: 'Male',
    appearance: DEFAULT_SUIT_EXEC,
    accentText: 'text-emerald-300',
    signBorder: 'border-emerald-400/40 bg-emerald-950/25',
    doorColor: 'from-[#183329] to-[#0D1E17] border-emerald-300/35',
    deskColor: 'from-[#234739] to-[#132920]',
    propsRow: '📚  🍎  ✏️',
    badgeBg: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
    greeting: () => '"Good morning! The learners look up to you. Need chalk, markbooks, or parent support?"',
    actions: [
      { id: 'extra_tutoring', label: '📖 Host After-School Tutoring (+Student Respect, +R800)', tone: 'money' },
      { id: 'mark_scripts', label: '📝 Clear 2AM Exam Marking Backlog (+Perf)', tone: 'normal' },
      { id: 'ask_hod_raise', label: '💵 Request Senior Teacher Increment', tone: 'normal' },
    ],
  },
  doctor: {
    worldId: 'doctor',
    signTitle: 'HEAD MATRON & CHIEF SURGEON OFFICE',
    signSubtitle: 'Ward Roster, Pharmacy Stock & Night Shifts',
    doorLabel: 'Enter Hospital Office',
    npcName: 'Matron Khumalo',
    roleTitle: 'Head Ward Matron',
    immutableTraits: 'Decisive + Calm + Caring',
    defaultMood: 'Stressed',
    gender: 'Female',
    appearance: DEFAULT_FEMALE_PRO,
    accentText: 'text-teal-300',
    signBorder: 'border-teal-400/40 bg-teal-950/25',
    doorColor: 'from-[#16363A] to-[#0D2124] border-teal-300/35',
    deskColor: 'from-[#1F4A4F] to-[#112B2E]',
    propsRow: '🩺  💊  📋',
    badgeBg: 'bg-teal-500/20 text-teal-200 border-teal-400/35',
    greeting: () => '"Ward 4 is packed tonight. Check the pharmacy manifest before your next rounds."',
    actions: [
      { id: 'double_shift', label: '🩺 Pull Emergency Overtime Shift (+R2,800)', tone: 'money' },
      { id: 'restock_meds', label: '💊 Sign Urgent Medicine Order (+Ward Respect)', tone: 'normal' },
      { id: 'ward_rest', label: '❤️ Take Doctor-Mandated Recovery Rest (+14 Health)', tone: 'normal' },
    ],
  },
  police: {
    worldId: 'police',
    signTitle: 'SAPS STATION COMMANDER DESK',
    signSubtitle: 'Case Dockets, Tactical Briefings & Integrity Unit',
    doorLabel: 'Enter Commander Office',
    npcName: 'Commander Sibeko',
    roleTitle: 'SAPS Station Commander',
    immutableTraits: 'Tough + Protective + Loyal',
    defaultMood: 'Calm',
    gender: 'Female',
    appearance: DEFAULT_FEMALE_PRO,
    accentText: 'text-blue-300',
    signBorder: 'border-blue-400/40 bg-blue-950/30',
    doorColor: 'from-[#172342] to-[#0D1426] border-blue-300/35',
    deskColor: 'from-[#22345E] to-[#121D38]',
    propsRow: '🚓  📻  ⚖️',
    badgeBg: 'bg-blue-500/20 text-blue-200 border-blue-400/35',
    greeting: () => '"Keep your bodycam charged and your badge clean. Which case are you closing today?"',
    actions: [
      { id: 'patrol_bonus', label: '🚓 Lead Night Crime-Sweep Patrol (+R1,600, +Respect)', tone: 'money' },
      { id: 'file_dockets', label: '📁 Clear Backlog Dockets (+Work Perf)', tone: 'normal' },
      { id: 'ia_report', label: '⚖️ Report Station Bribery to Integrity Unit (+Rep)', tone: 'normal' },
    ],
  },
  spaza: {
    worldId: 'spaza',
    signTitle: 'SPAZA STOREROOM & LEDGER DESK',
    signSubtitle: 'Stock Books, Wholesaler Receipts & Shop Security',
    doorLabel: 'Step Into Storeroom',
    npcName: 'Gogo Dudu',
    roleTitle: 'Shop Mentor & Neighbour',
    immutableTraits: 'Warm + Wise + Shrewd',
    defaultMood: 'Happy',
    gender: 'Female',
    appearance: DEFAULT_FEMALE_PRO,
    accentText: 'text-amber-300',
    signBorder: 'border-amber-400/40 bg-amber-950/25',
    doorColor: 'from-[#3B2613] to-[#1E1309] border-amber-300/35',
    deskColor: 'from-[#4F351C] to-[#2B1C0E]',
    propsRow: '🏪  🍞  📒',
    badgeBg: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
    greeting: () => '"Morning boss! Bread and airtime fly fast today — check the credit book!"',
    actions: [
      { id: 'collect_credit', label: '📒 Collect Friday Credit Book Debts (+R1,500)', tone: 'money' },
      { id: 'restock_deals', label: '🍞 Buy Bulk Wholesaler Specials (+Respect)', tone: 'normal' },
      { id: 'install_bars', label: '🔒 Reinforce Counter Security Bars (+Safety)', tone: 'normal' },
    ],
  },
  taxi: {
    worldId: 'taxi',
    signTitle: 'TAXI RANK MARSHAL OFFICE',
    signSubtitle: 'Route Permits, Quantum Maintenance & Rank Fees',
    doorLabel: 'Enter Rank Office',
    npcName: 'Bra Joe',
    roleTitle: 'Rank Chairman',
    immutableTraits: 'Loud + Practical + Connected',
    defaultMood: 'Neutral',
    gender: 'Male',
    appearance: DEFAULT_MALE_STREET,
    accentText: 'text-yellow-300',
    signBorder: 'border-yellow-400/40 bg-yellow-950/25',
    doorColor: 'from-[#332B10] to-[#1A1608] border-yellow-300/35',
    deskColor: 'from-[#473B16] to-[#26200B]',
    propsRow: '🚐  🔑  💵',
    badgeBg: 'bg-yellow-500/20 text-yellow-200 border-yellow-400/35',
    greeting: () => '"Aweh driver! 5am Sandton route is hot today. Keep your passengers safe."',
    actions: [
      { id: 'express_trips', label: '🚐 Run Express Peak-Hour Trips (+R1,900)', tone: 'money' },
      { id: 'service_quantum', label: '🔧 Full Quantum Brake & Tyre Check (+Health/Safety)', tone: 'normal' },
      { id: 'marshal_favor', label: '🤝 Buy Bra Joe Lunch & Secure Front Bay (+Rep)', tone: 'normal' },
    ],
  },
  soccer: {
    worldId: 'soccer',
    signTitle: 'PSL CLUB MANAGER & AGENT OFFICE',
    signSubtitle: 'Tactics Board, Transfer Talks & Physio Room',
    doorLabel: 'Enter Club Office',
    npcName: 'Coach & Agent Kabelo',
    roleTitle: 'Club Management',
    immutableTraits: 'Tactical + Ambitious + Driven',
    defaultMood: 'Happy',
    gender: 'Male',
    appearance: DEFAULT_SUIT_EXEC,
    accentText: 'text-green-300',
    signBorder: 'border-green-400/40 bg-green-950/25',
    doorColor: 'from-[#123320] to-[#0A1C12] border-green-300/35',
    deskColor: 'from-[#19472D] to-[#0E291A]',
    propsRow: '⚽  🏆  📋',
    badgeBg: 'bg-green-500/20 text-green-200 border-green-400/35',
    greeting: () => '"Big derby coming up! Scouts are sitting in the VIP box this weekend."',
    actions: [
      { id: 'extra_drills', label: '⚽ Extra Shooting Drills (+Skill, +Perf)', tone: 'normal' },
      { id: 'sponsor_shoot', label: '📸 Film Boot Sponsor Promo (+R18,000)', tone: 'money' },
      { id: 'physio_ice', label: '🧊 Pro Physio Recovery Session (+14 Health)', tone: 'normal' },
    ],
  },
  music: {
    worldId: 'music',
    signTitle: 'RECORD LABEL A&R STUDIO OFFICE',
    signSubtitle: 'Royalty Sheets, Booking Calendar & Master Tapes',
    doorLabel: 'Enter Studio Office',
    npcName: 'A&R Director Brenda',
    roleTitle: 'Record Label Executive',
    immutableTraits: 'Sharp + Trendy + Ambitious',
    defaultMood: 'Happy',
    gender: 'Female',
    appearance: DEFAULT_FEMALE_PRO,
    accentText: 'text-purple-300',
    signBorder: 'border-purple-400/40 bg-purple-950/25',
    doorColor: 'from-[#2A1542] to-[#140A21] border-purple-300/35',
    deskColor: 'from-[#3D1F5E] to-[#1F1030]',
    propsRow: '🎤  🎧  💿',
    badgeBg: 'bg-purple-500/20 text-purple-200 border-purple-400/35',
    greeting: () => '"TikTok numbers look crazy! Let’s talk festival bookings and royalty splits."',
    actions: [
      { id: 'book_festival', label: '🎤 Headline Weekend Festival (+R24,000, +Fame)', tone: 'money' },
      { id: 'master_single', label: '🎹 Record Deluxe Studio Track (+Quality)', tone: 'normal' },
      { id: 'audit_royalties', label: '📜 Audit Label Streaming Splits (+Happiness)', tone: 'normal' },
    ],
  },
  normal_job: {
    worldId: 'normal_job',
    signTitle: 'CAREER MANAGER SUITE',
    signSubtitle: 'Performance Reviews, Clients & Salary Progression',
    doorLabel: 'Enter Career Office',
    npcName: 'Mr. Van Wyk',
    roleTitle: 'Senior Manager',
    immutableTraits: 'Strict + Fair + Driven',
    defaultMood: 'Neutral',
    gender: 'Male',
    appearance: DEFAULT_SUIT_EXEC,
    accentText: 'text-amber-300',
    signBorder: 'border-amber-400/40 bg-amber-950/25',
    doorColor: 'from-[#3B2618] to-[#23150D] border-amber-300/35',
    deskColor: 'from-[#4E311D] to-[#2C1B10]',
    propsRow: '💻  ☕  📁',
    badgeBg: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
    greeting: (sim) => `"Take a seat. Let's review your work as ${sim.job?.title ?? 'staff'}."`,
    actions: [
      { id: 'overtime_bonus', label: '💼 Volunteer for Urgent Project (+R1,400, +Perf)', tone: 'money' },
      { id: 'ask_career_raise', label: '📈 Negotiate Performance Raise', tone: 'normal' },
      { id: 'mentor_chat', label: '☕ Coffee & Career Strategy (+4 Smarts)', tone: 'normal' },
    ],
  },
};

export function getCareerOfficeMeta(sim: SimState): CareerOfficeMeta {
  const worldId = resolveCareerWorldId(sim) ?? 'normal_job';
  return CAREER_OFFICE_METAS[worldId];
}

export function getCareerOfficeNpcState(sim: SimState): OfficeNpcState {
  const meta = getCareerOfficeMeta(sim);
  const key = `career_${meta.worldId}`;
  const moodRec = sim.npcMoodStates?.[key];
  const resolvedName = meta.worldId === 'normal_job' && sim.bossName ? sim.bossName : meta.npcName;
  const resolvedRole =
    meta.worldId === 'normal_job' && sim.job
      ? `${sim.job.workplace} Manager`
      : meta.roleTitle;
  const resolvedMood: CharacterMood = normalizeCharacterMood(
    meta.worldId === 'normal_job' && sim.bossMood
      ? sim.bossMood
      : moodRec?.mood ?? meta.defaultMood
  );
  return {
    officeId: 'boss',
    npcName: resolvedName,
    roleTitle: resolvedRole,
    signTitle: meta.signTitle,
    signSubtitle: meta.signSubtitle,
    doorLabel: meta.doorLabel,
    immutableTraits: meta.immutableTraits,
    mood: resolvedMood,
    wasRudeToThem: false,
    visitCount: 0,
    lastMemory: moodRec?.memoryNote ?? `Met you inside ${meta.signTitle}.`,
    gender: meta.gender,
    age: 44,
    race: 'Black',
    appearance: meta.appearance,
  };
}

export function performCareerOfficeAction(
  prev: SimState,
  actionId: string
): {
  state: SimState;
  ok: boolean;
  headline: string;
  detail: string;
  npcReply: string;
  tone: 'good' | 'bad' | 'normal';
  badges: string[];
  newMood: CharacterMood;
} {
  const next: SimState = structuredClone(prev);
  const meta = getCareerOfficeMeta(next);
  const worldId = meta.worldId;
  const activeNpcName = worldId === 'normal_job' && next.bossName ? next.bossName : meta.npcName;
  const m = ensureCareerMetrics(next) ?? createDefaultCareerMetrics(worldId, next.job?.title ?? 'Career', `${worldId}:active`);
  const key = `career_${worldId}`;

  // Anti-spam guard inside same +5 MONTHS period
  const offPeriodKey = `career_office:${worldId}:${actionId}`;
  const prevUsed = next.usedPeriodActions?.[offPeriodKey] ?? 0;
  next.usedPeriodActions = {
    ...(next.usedPeriodActions ?? {}),
    [offPeriodKey]: prevUsed + 1,
  };
  if (prevUsed >= 1 && actionId !== 'leave_crime') {
    next.workPerformance = clamp((next.workPerformance ?? 70) + 1);
    next.logs.push({
      id: `log_cw_rep_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${next.age}y ${next.months}m: I popped back into ${activeNpcName}'s office — quick routine check-in, no extra bonus this month.`,
      tone: 'normal',
    });
    return {
      state: next,
      ok: true,
      headline: 'Routine Check-In',
      detail: `${activeNpcName} glanced up from files: "Already handled that this term — wait till next month!" (+1% Perf)`,
      npcReply: `"We just met on this! Come back after +6 MONTHS."`,
      tone: 'normal',
      badges: ['+1% Perf'],
      newMood: meta.defaultMood,
    };
  }

  let newMood: CharacterMood = meta.defaultMood;
  let ok = true;
  let headline = '';
  let detail = '';
  let npcReply = '';
  let tone: 'good' | 'bad' | 'normal' = 'good';
  const badges: string[] = [];

  if (worldId === 'crime') {
    if (actionId === 'don_mission') {
      if (Math.random() < (m.dangerLevel >= 85 ? 0.55 : 0.78)) {
        next.money += 2000;
        m.mafiaRespect = clamp(m.mafiaRespect + 30);
        m.dangerLevel = clamp(m.dangerLevel + 15);
        next.streetCred = clamp((next.streetCred ?? 10) + 12);
        newMood = 'Happy';
        headline = 'Mafia Mission Completed! (+R2,000)';
        detail = 'Don "Big Boss" nodded with cold approval as you dropped the bag on his desk.';
        npcReply = '"Clean work. Here’s R2,000 and serious respect on my name."';
        badges.push('+R2,000', '+30 Mafia Respect', `+15 Danger`);
      } else {
        ok = false;
        m.mafiaRespect = clamp(m.mafiaRespect - 12);
        m.dangerLevel = clamp(m.dangerLevel + 22);
        next.stats.health = clamp(next.stats.health - 16, 5, 100);
        newMood = 'Angry';
        headline = 'Mission Blown!';
        detail = 'Rivals spotted your car and opened fire! (-16 Health, +22 Danger)';
        npcReply = '"Pathetic!! Clean up that heat before you step back in here!"';
        tone = 'bad';
        badges.push('Health -16', 'Danger +22', 'Respect -12');
      }
    } else if (actionId === 'lay_low') {
      if (next.money < 500) {
        ok = false;
        newMood = 'Angry';
        headline = 'Need R500 Tribute';
        detail = 'Don Big Boss expects R500 to pull strings and cool street heat.';
        npcReply = '"Empty hands don’t buy protection."';
        tone = 'bad';
      } else {
        next.money -= 500;
        m.dangerLevel = clamp(m.dangerLevel - 25);
        next.wantedStars = Math.max(0, (next.wantedStars ?? 0) - 1);
        newMood = 'Calm';
        headline = 'Heat Cooled (-25 Danger)';
        detail = 'Don paid off lookouts and wiped street cameras around your corner.';
        npcReply = '"Keep a low profile for a week and let the dogs bark elsewhere."';
        badges.push('-R500', '-25 Danger');
      }
    } else if (actionId === 'respect_check') {
      if (m.mafiaRespect >= 65 && next.job) {
        next.job.monthlySalary = Math.round(next.job.monthlySalary * 1.25);
        next.job.promotions += 1;
        newMood = 'Happy';
        headline = 'Crew Rank Increased!';
        detail = `Big Boss promoted your cut to ${formatR(next.job.monthlySalary)}/mo!`;
        npcReply = '"You earned top lieutenant respect. Collect bigger envelopes."';
        badges.push('Pay +25%');
      } else {
        ok = false;
        newMood = 'Neutral';
        headline = 'Need 65% Mafia Respect';
        detail = `Current Mafia Respect: ${m.mafiaRespect}%. Complete missions first!`;
        npcReply = '"Respect isn’t free. Run more jobs for me first."';
        tone = 'normal';
      }
    } else if (actionId === 'leave_crime') {
      next.job = null;
      next.gang = null;
      m.dangerLevel = 15;
      newMood = 'Angry';
      headline = 'Left the Syndicate';
      detail = 'You handed back your corner keys and walked out of gang life.';
      npcReply = '"Walk out that door and never mention my name in daylight."';
      tone = 'normal';
      badges.push('Crime Career Ended');
    }
  } else if (worldId === 'president') {
    if (actionId === 'address_protests') {
      m.approvalRating = clamp(m.approvalRating + 10);
      m.protestsCount = Math.max(0, m.protestsCount - 1);
      if (next.politicalOffice) next.politicalOffice.approvalRating = m.approvalRating;
      newMood = 'Happy';
      headline = 'Addressed Citizens (+10% Approval)';
      detail = 'Walking outside to hear grievances calmed crowds at Union Buildings.';
      npcReply = '"Well spoken, President! The press is already running warm headlines."';
      badges.push('+10% Approval', '-1 Protest');
    } else if (actionId === 'cabinet_audit') {
      m.approvalRating = clamp(m.approvalRating + 8);
      m.powerLevel = clamp(m.powerLevel + 10);
      if (next.politicalOffice) next.politicalOffice.approvalRating = m.approvalRating;
      newMood = 'Calm';
      headline = 'Cabinet Anti-Corruption Audit';
      detail = 'Minister Dlamini sweated while you tightened treasury rules.';
      npcReply = '"Clean governance keeps your mandate rock solid, President."';
      badges.push('+8% Approval', '+10% Power');
    } else if (actionId === 'security_sweep') {
      m.powerLevel = clamp(m.powerLevel + 8);
      next.stats.health = clamp(next.stats.health + 5);
      newMood = 'Calm';
      headline = 'VIP Detail Locked Down';
      detail = 'Bodyguard Thabo cleared every entrance and doubled convoy escorts.';
      npcReply = '"Perimeter is 100% secure, President."';
      badges.push('+8% Power', '+5 Health');
    } else if (actionId === 'emergency_solar') {
      m.approvalRating = clamp(m.approvalRating + 10);
      if (next.politicalOffice) next.politicalOffice.approvalRating = m.approvalRating;
      newMood = 'Happy';
      headline = 'Solar Grid Directive Signed!';
      detail = 'Homes and businesses celebrated fewer load-shedding stages.';
      npcReply = '"Brilliant move — grid pressure already easing!"';
      badges.push('+10% Approval');
    }
  } else if (worldId === 'ceo') {
    if (actionId === 'ceo_dividend') {
      next.money += 150000;
      m.ceoStress = clamp(m.ceoStress + 8);
      newMood = 'Neutral';
      headline = 'Board Approved R150,000 Bonus';
      detail = 'Mr. Pieterse wired your performance payout straight to your account.';
      npcReply = '"Transfer cleared, CEO. Keep Q4 numbers strong."';
      badges.push('+R150,000', '+8% Stress');
    } else if (actionId === 'ceo_strategy') {
      m.companyValue += 350000;
      m.ceoStress = clamp(m.ceoStress + 6);
      newMood = 'Happy';
      headline = 'Growth Sprint +R350,000 Value';
      detail = `Company Valuation climbed to ${formatR(m.companyValue)} on the JSE.`;
      npcReply = '"Now THOSE are Sandton numbers! Analysts upgraded us!"';
      badges.push('+R350k Value');
    } else if (actionId === 'ceo_wellness') {
      m.ceoStress = clamp(m.ceoStress - 22);
      next.stats.happiness = clamp(next.stats.happiness + 10);
      newMood = 'Calm';
      headline = 'Boardroom Stress Dropped (-22%)';
      detail = 'Delegated routine calls to your Executive Secretary and caught your breath.';
      npcReply = '"Healthy leadership keeps the whole company sharp."';
      badges.push('-22% Stress', '+10 Happiness');
    } else if (actionId === 'ceo_rival_clash') {
      m.companyValue += 200000;
      m.ceoStress = clamp(m.ceoStress + 12);
      newMood = 'Angry';
      headline = 'Market Share Clash!';
      detail = 'You undercut Rival CEO with aggressive pricing and stole 8 corporate clients.';
      npcReply = '"Bold move — Rival CEO’s board is panicking right now!"';
      badges.push('+R200k Value', '+12% Stress');
    }
  } else {
    // Teacher / Doctor / Police / Spaza / Taxi / Soccer / Music / Normal Job
    if (actionId.includes('bonus') || actionId.includes('tutoring') || actionId.includes('shift') || actionId.includes('patrol') || actionId.includes('credit') || actionId.includes('trips') || actionId.includes('shoot') || actionId.includes('festival')) {
      const payout = worldId === 'music' ? 24000 : worldId === 'soccer' ? 18000 : worldId === 'doctor' ? 2800 : 1600;
      next.money += payout;
      m.jobRespect = clamp(m.jobRespect + 8);
      m.studentRespect = clamp(m.studentRespect + 8);
      next.workPerformance = clamp((next.workPerformance ?? 70) + 8);
      if (worldId === 'music') next.musicFame = clamp((next.musicFame ?? 10) + 10);
      newMood = 'Happy';
      headline = `Earned +${formatR(payout)}!`;
      detail = `${activeNpcName} praised your dedication in ${meta.signTitle}.`;
      npcReply = '"Outstanding work! Keep setting the standard."';
      badges.push(`+${formatR(payout)}`, '+8% Respect');
    } else if (actionId.includes('raise')) {
      if (next.job && next.job.sector === 'Music' && next.job.monthlySalary === 0) {
        ok = false;
        headline = 'Independent Artist';
        detail = 'Independent musicians, DJs & producers earn via bookings, streams & releases — not fixed salary raises.';
        npcReply = '"Keep dropping hits and booking shows to increase earnings!"';
        tone = 'normal';
      } else if (next.job && (next.workPerformance ?? 65) >= 68) {
        const inc = Math.max(800, Math.round(next.job.monthlySalary * 0.12));
        next.job.monthlySalary += inc;
        newMood = 'Happy';
        headline = `Raise Approved (+${formatR(inc)}/mo)`;
        detail = `${activeNpcName} signed off! New salary: ${formatR(next.job.monthlySalary)}/month.`;
        npcReply = '"You proved your worth. Approved!"';
        badges.push(`+${formatR(inc)}/mo`);
      } else {
        ok = false;
        newMood = 'Angry';
        headline = 'Raise Denied';
        detail = `${activeNpcName} wants Work Performance above 68% before approving.`;
        npcReply = '"Not yet. Deliver more consistency first."';
        tone = 'bad';
      }
    } else {
      m.jobRespect = clamp(m.jobRespect + 6);
      next.stats.health = clamp(next.stats.health + 8);
      next.stats.happiness = clamp(next.stats.happiness + 8);
      next.stats.smarts = clamp(next.stats.smarts + 3);
      newMood = 'Calm';
      headline = 'Productivity & Readiness Up!';
      detail = `${activeNpcName} appreciated your preparation.`;
      npcReply = '"Everything is in order. Have a great shift!"';
      badges.push('+8 Health', '+8 Happiness', '+6% Respect');
    }
  }

  next.careerWorldMetrics = m;
  next.npcMoodStates = {
    ...(next.npcMoodStates ?? {}),
    [key]: { mood: newMood, angryMonthsRemaining: newMood === 'Angry' ? 4 : 0, memoryNote: headline },
  };
  next.logs.push({
    id: `log_cw_off_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${next.age}y: 🏢 [${meta.signTitle}] ${headline}`,
    tone: tone === 'bad' ? 'bad' : 'good',
  });

  return { state: next, ok, headline, detail, npcReply, tone, badges, newMood };
}
