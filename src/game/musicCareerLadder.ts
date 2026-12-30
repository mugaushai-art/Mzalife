/**
 * Music Studio Eligibility Gates, Career Ladder & Realism Engine
 *
 * Adds age/history/time/skill/money gates, step-by-step career progression
 * with named-person scenes, realistic 70/20/10 flop/moderate/hit odds,
 * producer & label contract negotiations (with 360 deal trap + lawyer option),
 * fame decay, and veteran/legend comeback support — without deleting the
 * existing Music Studio UI.
 */

import {
  bookAndPerformGig,
  createInitialMusicCareer,
  MUSIC_BOOKING_TIERS,
  releaseMusicProject,
  type MusicArtistTierId,
  type MusicCareerState,
  type MusicGenre,
  type MusicHistoryEvent,
  type MusicHistoryKind,
  type MusicLabelContract,
  type MusicProducerDeal,
  type MusicRouteMode,
} from './musicEconomy';
import { formatAgeLabel, formatRand, type SimState } from './mylife';

export interface MusicCheckItem {
  key: 'age' | 'time' | 'skill' | 'following' | 'history';
  label: string;
  valueText: string;
  status: 'pass' | 'warn' | 'fail';
  reason: string;
}

export interface MusicSuggestedRoute {
  id: 'gospel_choir' | 'producer' | 'hobby' | 'lessons' | 'open_mic' | 'demo';
  emoji: string;
  label: string;
  subtitle: string;
}

export interface MusicEligibilityReport {
  overallStatus: 'open' | 'restricted' | 'locked';
  lockedHeadline: string | null;
  ageGateStatus: 'pass' | 'warn' | 'fail';
  timeBudgetLabel: string;
  jobWeeklyHours: number;
  hasFullTimeConflict: boolean;
  vocalSkill: number;
  productionSkill: number;
  effectiveSkill: number;
  localFollowing: number;
  isLegend: boolean;
  isVeteranRoute: boolean;
  canJoinChoir: boolean;
  canPracticeOrLessons: boolean;
  canOpenMic: boolean;
  canRecordDemo: boolean;
  canRecordProSingle: boolean;
  canSignProducer: boolean;
  canRequestLabel: boolean;
  canPlayAnyGig: boolean;
  canPlayLiveGigButton: boolean; // Hides purple "Play Live Gig" button when locked
  burnoutRisk: boolean;
  checklist: MusicCheckItem[];
  suggestedRoutes: MusicSuggestedRoute[];
}

export interface MusicSceneChoice {
  id: string;
  emoji: string;
  label: string;
  subtitle: string;
  riskTag: 'Safe' | 'Balanced' | 'Risky' | 'Bold';
  costRand?: number;
}

export interface MusicSceneModalData {
  id: string;
  badgeText: string;
  speaker: string;
  title: string;
  narrative: string;
  accent?: 'purple' | 'green' | 'yellow' | 'red';
  choices: MusicSceneChoice[];
  onResolveKind:
    | 'choir'
    | 'open_mic'
    | 'demo'
    | 'producer_deal'
    | 'label_offer'
    | 'pro_release'
    | 'gig'
    | 'time_conflict';
  payload?: Record<string, any>;
}

export const REAL_RELEASE_MIN_COSTS = {
  demoHome: 0,
  demoCheapStudio: 650,
  singleStudio: 4000,
  singleProducer: 3000,
  singleMixMaster: 2500,
  singlePrPromo: 2500,
  singleMinTotal: 12000,
  epMinTotal: 45000,
  albumMinTotal: 120000,
};

export const MONTHLY_VOCAL_LESSON_FEE = 500;
export const LAWYER_REVIEW_FEE = 6500;

const PRODUCER_POOL: Array<{ producerName: string; studioName: string; cut: number }> = [
  { producerName: 'DJ Sbuza', studioName: 'Mabopane Bass Lab', cut: 20 },
  { producerName: 'Naledi Beats', studioName: 'Braamfontein Audio', cut: 25 },
  { producerName: 'Kabelo Keys', studioName: 'Soweto Logdrum Room', cut: 18 },
  { producerName: 'Tshepo Mastering', studioName: 'Auckland Soundworks', cut: 30 },
];

const LABEL_POOL = [
  'Mamelodi Waves Records',
  'Jozi Crown Entertainment',
  'Sandton Sound Group',
  'Mzansi Heat Music',
  'Cape Groove Collective',
];

const RIVAL_POOL = ['Lil Zee', 'Amapiano King Jay', 'Tumi Vocals', 'Sipho Sauce', 'Boity Flow'];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function isVeteranGenre(genre: MusicGenre): boolean {
  return genre === 'Gospel' || genre === 'Jazz';
}

export function ensureMusicCareer(sim: SimState): MusicCareerState {
  const base = sim.musicCareer ?? createInitialMusicCareer();
  const hasPeak =
    base.hasPeakLegendHistory ||
    (sim.musicFame ?? 0) >= 45 ||
    Boolean(base.labelContract) ||
    base.releases.some((r) => r.outcome === 'hit' || r.streams >= 50000);
  return {
    ...base,
    vocalSkill: typeof base.vocalSkill === 'number' ? base.vocalSkill : Math.min(25, Math.round((sim.musicFame ?? 0) * 0.45)),
    productionSkill: typeof base.productionSkill === 'number' ? base.productionSkill : 5,
    localFollowing: typeof base.localFollowing === 'number' ? base.localFollowing : 0,
    history: Array.isArray(base.history) ? base.history : [],
    lessonEnrolled: Boolean(base.lessonEnrolled),
    choirJoined: Boolean(base.choirJoined),
    musicMode: base.musicMode ?? 'none',
    producerDeal: base.producerDeal ?? null,
    labelContract: base.labelContract ?? null,
    pendingLabelOffer: base.pendingLabelOffer ?? null,
    labelDebtZar: base.labelDebtZar ?? 0,
    yearsInactive: base.yearsInactive ?? 0,
    hasPeakLegendHistory: hasPeak,
    activeSingleLeaveUsed: Boolean(base.activeSingleLeaveUsed),
    consecutiveFlops: base.consecutiveFlops ?? 0,
    openMicCount: base.openMicCount ?? 0,
    demoCount: base.demoCount ?? 0,
    practiceCount: base.practiceCount ?? 0,
  };
}

function addHistory(
  career: MusicCareerState,
  age: number,
  label: string,
  kind: MusicHistoryKind
): MusicCareerState {
  const ev: MusicHistoryEvent = {
    id: `mh_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    age,
    label,
    kind,
  };
  return {
    ...career,
    history: [ev, ...(career.history ?? [])].slice(0, 30),
  };
}

export function getJobWeeklyHours(sim: SimState): number {
  if (!sim.job || sim.prison?.inPrison) return 0;
  if (sim.job.sector === 'Music') return 0; // Full-time musician
  if (typeof sim.job.hoursPerWeek === 'number') return sim.job.hoursPerWeek;
  if (/part[- ]?time|casual|weekend|shift|intern|tutor/i.test(sim.job.title)) return 20;
  return 40;
}

export function getMusicSkillScore(sim: SimState): number {
  const m = ensureMusicCareer(sim);
  return Math.max(m.vocalSkill ?? 0, m.productionSkill ?? 0);
}

export function getMusicTotalFollowing(sim: SimState): number {
  const m = ensureMusicCareer(sim);
  const socialBoost = Math.round((sim.tiktok?.followers ?? 0) * 0.2);
  return (m.localFollowing ?? 0) + socialBoost;
}

export function hasStrongMusicHistory(sim: SimState): boolean {
  const m = ensureMusicCareer(sim);
  if (m.hasPeakLegendHistory) return true;
  if (m.releases.some((r) => r.outcome === 'hit' || r.streams >= 25000)) return true;
  if (m.labelContract) return true;
  if ((sim.musicFame ?? 0) >= 40) return true;
  if (m.releases.length >= 2 && m.totalStreams >= 15000) return true;
  if (m.gigsPlayed >= 5) return true;
  return false;
}

export function evaluateMusicEligibility(
  sim: SimState,
  selectedGenre?: MusicGenre
): MusicEligibilityReport {
  const m = ensureMusicCareer(sim);
  const genre = selectedGenre ?? m.genre;
  const age = sim.age;
  const fame = sim.musicFame ?? 0;
  const skill = getMusicSkillScore(sim);
  const vocalSkill = m.vocalSkill ?? 0;
  const productionSkill = m.productionSkill ?? 0;
  const following = getMusicTotalFollowing(sim);
  const isLegend = hasStrongMusicHistory(sim);
  const mode = m.musicMode ?? 'none';
  const jobHours = getJobWeeklyHours(sim);
  const hasFullTimeConflict = jobHours >= 40 && mode !== 'hobby' && !m.activeSingleLeaveUsed;
  const isVeteranRoute = isVeteranGenre(genre) || mode === 'gospel_choir' || mode === 'producer';
  const historyCount = (m.history?.length ?? 0) + m.releases.length + m.gigsPlayed;

  // Age gate
  let ageGateStatus: 'pass' | 'warn' | 'fail' = 'pass';
  let ageValueText = `Age ${age}`;
  let ageReason = 'Peak window (16–35) for new recording artists.';
  let isNewPopCareerLocked = false;

  if (age < 10) {
    ageGateStatus = 'fail';
    ageValueText = `Age ${age} (Too young)`;
    ageReason = 'School choir & instruments open at age 10.';
    isNewPopCareerLocked = true;
  } else if (age <= 15) {
    ageGateStatus = 'warn';
    ageValueText = `Age ${age} (Learning)`;
    ageReason = 'Youth phase: join choir, lessons & practice first.';
    isNewPopCareerLocked = true;
  } else if (age <= 35) {
    ageGateStatus = 'pass';
    ageValueText = `Age ${age} (Peak)`;
    ageReason = 'Prime label signing & recording window.';
  } else if (age <= 45) {
    if (isLegend || skill >= 60 || isVeteranRoute) {
      ageGateStatus = 'warn';
      ageValueText = `Age ${age} (Late window)`;
      ageReason = isLegend
        ? 'Existing history keeps doors open.'
        : isVeteranRoute
        ? `${genre} / producer route stays open past 35.`
        : 'Talent is strong, though labels favour younger acts.';
    } else {
      ageGateStatus = 'fail';
      ageValueText = `Age ${age} (Harder)`;
      ageReason = 'Labels prefer 16–35 unless famous, skill 60+, or Gospel/Jazz.';
      isNewPopCareerLocked = true;
    }
  } else {
    // 46+
    if (isLegend) {
      ageGateStatus = 'pass';
      ageValueText = `Age ${age} (Legend)`;
      ageReason = 'Strong music history! Legend comeback, Gospel/Jazz & tours open.';
    } else if (isVeteranRoute) {
      ageGateStatus = 'warn';
      ageValueText = `Age ${age} (${mode === 'producer' ? 'Producer' : genre})`;
      ageReason = 'Elder route open for Gospel choir, Jazz, or behind-the-scenes production.';
    } else {
      ageGateStatus = 'fail';
      ageValueText = `Age ${age} (New artist locked)`;
      ageReason = `Labels not signing new ${age}yr ${genre} artists. Try gospel choir / producer route.`;
      isNewPopCareerLocked = true;
    }
  }

  // Time budget gate
  let timeStatus: 'pass' | 'warn' | 'fail' = 'pass';
  let timeValueText = jobHours === 0 ? 'Full music time' : `${jobHours}h/wk job`;
  let timeReason = 'Full schedule available for studio & gigs.';
  let burnoutRisk = false;
  if (jobHours >= 40) {
    if (mode === 'hobby') {
      timeStatus = 'warn';
      timeValueText = '40h Job + Hobby';
      timeReason = 'Hobby mode only — no fame growth, protects Health/Mood.';
    } else if (m.activeSingleLeaveUsed) {
      timeStatus = 'warn';
      timeValueText = 'Annual Leave (1 Single)';
      timeReason = 'Using leave days for 1 studio single only (no touring).';
    } else {
      timeStatus = 'fail';
      timeValueText = 'Work 40h + Music 20h';
      timeReason = 'Full-time job conflict — cannot tour or record album. Quit, go part-time, use leave, or pick Hobby.';
      burnoutRisk = true;
    }
  } else if (jobHours > 0) {
    timeStatus = 'warn';
    timeValueText = `Part-time (${jobHours}h/wk)`;
    timeReason = 'Good balance for studio sessions and local gigs.';
  }

  // Skill gate
  let skillStatus: 'pass' | 'warn' | 'fail' = 'pass';
  let skillReason = 'Ready for professional studio recording.';
  if (skill < 30) {
    skillStatus = 'fail';
    skillReason = 'Skill below 30 — cannot release pro single, only demos. Build via choir, lessons, or practice.';
  } else if (skill < 55) {
    skillStatus = 'warn';
    skillReason = 'Decent foundation. Higher skill lowers flop risk.';
  }

  // Following gate
  let followingStatus: 'pass' | 'warn' | 'fail' = 'pass';
  let followingReason = 'Enough audience momentum for bookings & label eyes.';
  if (following < 150 && !m.labelContract && !isLegend) {
    followingStatus = following > 0 ? 'warn' : 'fail';
    followingReason = 'Build 150+ local following via Open Mics & Demos before pro singles.';
  }

  // History gate
  let historyStatus: 'pass' | 'warn' | 'fail' = 'pass';
  let historyValueText = isLegend
    ? 'Strong Legend'
    : historyCount > 0
    ? `${historyCount} milestone${historyCount === 1 ? '' : 's'}`
    : 'None';
  let historyReason = isLegend
    ? 'Proven discography & live record unlock veteran comebacks.'
    : historyCount > 0
    ? 'Keep building open mics, demos, and releases to unlock labels.'
    : 'No music history yet. Start with choir, lessons, or an open mic.';
  if (historyCount === 0) historyStatus = 'fail';
  else if (!isLegend && historyCount < 3) historyStatus = 'warn';

  const checklist: MusicCheckItem[] = [
    { key: 'age', label: 'Age Window', valueText: ageValueText, status: ageGateStatus, reason: ageReason },
    { key: 'time', label: 'Time Budget', valueText: timeValueText, status: timeStatus, reason: timeReason },
    { key: 'skill', label: 'Vocal / Prod Skill', valueText: `${skill}/100`, status: skillStatus, reason: skillReason },
    { key: 'following', label: 'Following', valueText: following.toLocaleString('en-ZA'), status: followingStatus, reason: followingReason },
    { key: 'history', label: 'Music History', valueText: historyValueText, status: historyStatus, reason: historyReason },
  ];

  const canJoinChoir = age >= 10 && !m.choirJoined && !sim.prison?.inPrison;
  const canPracticeOrLessons = age >= 10 && !sim.prison?.inPrison;
  const canOpenMic = age >= 13 && !sim.prison?.inPrison;
  const canRecordDemo = age >= 13 && !sim.prison?.inPrison;
  const canRecordProSingle =
    sim.alive &&
    !sim.prison?.inPrison &&
    age >= 15 &&
    !isNewPopCareerLocked &&
    !hasFullTimeConflict &&
    mode !== 'hobby' &&
    skill >= 30 &&
    (following >= 150 || skill >= 50 || Boolean(m.labelContract) || Boolean(m.producerDeal) || isLegend);

  const canSignProducer =
    sim.alive &&
    !sim.prison?.inPrison &&
    age >= 16 &&
    !m.producerDeal &&
    (skill >= 35 || m.releases.length > 0 || (m.openMicCount ?? 0) >= 2) &&
    (!isNewPopCareerLocked || isVeteranRoute);

  const canRequestLabel =
    sim.alive &&
    !sim.prison?.inPrison &&
    !m.labelContract &&
    !isNewPopCareerLocked &&
    !hasFullTimeConflict &&
    (fame >= 15 || following >= 500 || m.totalStreams >= 10000);

  const canPlayAnyGig =
    sim.alive &&
    !sim.prison?.inPrison &&
    age >= 15 &&
    (!isNewPopCareerLocked || isLegend || isVeteranRoute) &&
    (!hasFullTimeConflict || fame < 40);

  const canPlayLiveGigButton =
    canPlayAnyGig &&
    mode !== 'hobby' &&
    mode !== 'producer' &&
    !isNewPopCareerLocked &&
    !hasFullTimeConflict;

  const suggestedRoutes: MusicSuggestedRoute[] = [];
  if (age >= 36 && !isLegend) {
    suggestedRoutes.push({
      id: 'gospel_choir',
      emoji: '🙏',
      label: 'Join Gospel Choir',
      subtitle: 'Timeless genre — open at any age with steady respect & community gigs',
    });
    suggestedRoutes.push({
      id: 'producer',
      emoji: '🎛️',
      label: 'Become Producer',
      subtitle: 'Build beats & manage young artists behind the desk (earn % cuts)',
    });
  }
  if (jobHours >= 40 && mode !== 'hobby') {
    suggestedRoutes.push({
      id: 'hobby',
      emoji: '🎸',
      label: 'Music as Hobby',
      subtitle: 'Play weekends for happiness — no burnout, no fame growth',
    });
  }
  if (skill < 30 && canPracticeOrLessons) {
    suggestedRoutes.push({
      id: 'lessons',
      emoji: '🎙️',
      label: 'Vocal Lessons (R500/mo)',
      subtitle: 'Grow singing/rapping skill faster each year',
    });
  }
  if (following < 150 && canOpenMic && !isNewPopCareerLocked) {
    suggestedRoutes.push({
      id: 'open_mic',
      emoji: '🎤',
      label: 'Hit Open Mic',
      subtitle: 'Build local fans (0–500) and live confidence for R0–R150',
    });
  }
  if (m.releases.length === 0 && canRecordDemo && !isNewPopCareerLocked) {
    suggestedRoutes.push({
      id: 'demo',
      emoji: '📱',
      label: 'Record Demo',
      subtitle: 'Cheap/home demo posted to TikTok & YouTube for small viral chance',
    });
  }

  let overallStatus: 'open' | 'restricted' | 'locked' = 'open';
  let lockedHeadline: string | null = null;
  if (isNewPopCareerLocked && age >= 46) {
    overallStatus = 'locked';
    lockedHeadline = `Labels not signing new ${age}yr ${genre} artists. Try gospel choir / producer route.`;
  } else if (isNewPopCareerLocked && age < 16) {
    overallStatus = 'restricted';
    lockedHeadline = age < 10 ? 'Too young for music career (starts at age 10).' : 'Youth learning phase: build choir, lessons, and practice first.';
  } else if (hasFullTimeConflict || skill < 30 || isNewPopCareerLocked) {
    overallStatus = 'restricted';
    lockedHeadline = hasFullTimeConflict
      ? 'Full-time job conflict (40h/wk). Resolve your time budget to release albums or tour.'
      : isNewPopCareerLocked
      ? ageReason
      : 'Skill below 30 — build skill via choir, lessons, or demos before recording a pro single.';
  }

  return {
    overallStatus,
    lockedHeadline,
    ageGateStatus,
    timeBudgetLabel: timeValueText,
    jobWeeklyHours: jobHours,
    hasFullTimeConflict,
    vocalSkill,
    productionSkill,
    effectiveSkill: skill,
    localFollowing: following,
    isLegend,
    isVeteranRoute,
    canJoinChoir,
    canPracticeOrLessons,
    canOpenMic,
    canRecordDemo,
    canRecordProSingle,
    canSignProducer,
    canRequestLabel,
    canPlayAnyGig,
    canPlayLiveGigButton,
    burnoutRisk,
    checklist,
    suggestedRoutes,
  };
}

export function evaluateGigTierLock(
  sim: SimState,
  tierId: MusicArtistTierId
): { unlocked: boolean; reason: string | null } {
  const tier = MUSIC_BOOKING_TIERS.find((t) => t.id === tierId);
  if (!tier) return { unlocked: false, reason: 'Unknown venue tier.' };
  const elig = evaluateMusicEligibility(sim);
  const fame = sim.musicFame ?? 0;
  const m = ensureMusicCareer(sim);

  if (sim.age < 13) return { unlocked: false, reason: 'Age 13+ required.' };
  if (tierId === 'open_mic') {
    return { unlocked: true, reason: null };
  }
  if (elig.hasFullTimeConflict && fame >= 40) {
    return { unlocked: false, reason: 'Full-time job conflict — quit or go part-time.' };
  }
  if (elig.isVeteranRoute && m.musicMode === 'gospel_choir' && tierId === 'local_tavern') {
    return { unlocked: true, reason: null };
  }
  if (sim.age >= 46 && !elig.isLegend && !elig.isVeteranRoute) {
    return { unlocked: false, reason: `Locked: need music history or Gospel/Jazz route at age ${sim.age}.` };
  }
  if (fame < tier.minFame) {
    return { unlocked: false, reason: `Need ${tier.minFame}+ Fame (currently ${fame}%).` };
  }
  if (tierId === 'major_festival' && !m.labelContract?.hasTourManager && !elig.isLegend) {
    return { unlocked: false, reason: 'Need Record Label / Tour Manager or Legend status.' };
  }
  return { unlocked: true, reason: null };
}

/**
 * Realistic flop / moderate / hit roll:
 * Baseline: 70% Flop, 20% Moderate, 10% Hit.
 * Skill, promo, marketability (looks+smarts), label push & genre trend nudge odds realistically.
 */
export function rollSingleOutcome(opts: {
  skill: number;
  marketingBudget: number;
  looks: number;
  smarts: number;
  hasLabelPush: boolean;
  hasProducer: boolean;
  genre: MusicGenre;
  age: number;
  rng?: number;
}): 'flop' | 'moderate' | 'hit' {
  // Marketability bonus: up to ~12% shift away from flop
  let hitChance = 0.10;
  let modChance = 0.20;

  if (opts.skill >= 75) { hitChance += 0.08; modChance += 0.10; }
  else if (opts.skill >= 55) { hitChance += 0.04; modChance += 0.06; }
  else if (opts.skill < 35) { hitChance -= 0.05; modChance -= 0.07; }

  if (opts.marketingBudget >= 20000) { hitChance += 0.07; modChance += 0.08; }
  else if (opts.marketingBudget >= 8000) { hitChance += 0.03; modChance += 0.04; }

  const marketability = (opts.looks + opts.smarts) / 2;
  if (marketability >= 75) hitChance += 0.03;
  if (opts.hasLabelPush) { hitChance += 0.06; modChance += 0.08; }
  if (opts.hasProducer) { modChance += 0.05; }

  // Age vs trend fit
  if ((opts.genre === 'Amapiano' || opts.genre === 'Hip-Hop') && opts.age > 38) {
    hitChance -= 0.04;
    modChance -= 0.05;
  }

  hitChance = Math.max(0.03, Math.min(0.32, hitChance));
  modChance = Math.max(0.10, Math.min(0.38, modChance));

  const r = opts.rng ?? Math.random();
  if (r < hitChance) return 'hit';
  if (r < hitChance + modChance) return 'moderate';
  return 'flop';
}

/* ==================== ACTIONS & NAMED-PERSON SCENES ==================== */

export function setMusicRouteAction(
  prev: SimState,
  route: MusicRouteMode
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  m.musicMode = route;
  if (route === 'gospel_choir') {
    m.genre = 'Gospel';
    m.choirJoined = true;
    m.vocalSkill = Math.min(100, (m.vocalSkill ?? 0) + 6);
    m = addHistory(m, next.age, `Joined community Gospel choir (age ${next.age})`, 'choir');
  } else if (route === 'producer') {
    m.productionSkill = Math.min(100, (m.productionSkill ?? 0) + 10);
    m = addHistory(m, next.age, `Shifted to Music Producer route (age ${next.age})`, 'producer');
  } else if (route === 'hobby') {
    m = addHistory(m, next.age, `Doing music as a stress-free hobby (age ${next.age})`, 'hobby');
  }
  next.musicCareer = m;
  const labels: Record<MusicRouteMode, string> = {
    none: 'Cleared music route.',
    artist: 'Committed to Recording Artist path.',
    hobby: 'Switched to Music as Hobby — zero burnout, no fame growth.',
    gospel_choir: 'Joined Gospel Choir — steady skill, community gigs & timeless genre!',
    producer: 'Switched to Producer route — craft beats & take studio cuts.',
    legend: 'Legend comeback mode unlocked!',
  };
  next.logs.push({
    id: `log_musroute_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🎵 ${labels[route]}`,
    tone: 'good',
    sectionId: 'music',
  });
  return { state: next, ok: true, msg: labels[route] };
}

export function toggleMusicLessonsAction(
  prev: SimState
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  const nextOn = !m.lessonEnrolled;
  if (nextOn && next.money < MONTHLY_VOCAL_LESSON_FEE) {
    return { state: prev, ok: false, msg: `Need ${formatRand(MONTHLY_VOCAL_LESSON_FEE)} to start vocal/instrument lessons.` };
  }
  m.lessonEnrolled = nextOn;
  if (nextOn) {
    next.money -= MONTHLY_VOCAL_LESSON_FEE;
    m.vocalSkill = Math.min(100, (m.vocalSkill ?? 0) + 4);
    m = addHistory(m, next.age, `Enrolled in R500/mo vocal & instrument lessons (age ${next.age})`, 'lesson');
  }
  next.musicCareer = m;
  const msg = nextOn
    ? `Started vocal/instrument lessons (${formatRand(MONTHLY_VOCAL_LESSON_FEE)}/mo). Skill +4!`
    : 'Paused monthly music lessons.';
  return { state: next, ok: true, msg };
}

export function practiceMusicAction(
  prev: SimState,
  focus: 'vocals' | 'production'
): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 10) return { state: prev, ok: false, msg: 'Practice unlocks at age 10.' };
  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  const gain = Math.round(3 + Math.random() * 4);
  if (focus === 'vocals') {
    m.vocalSkill = Math.min(100, (m.vocalSkill ?? 0) + gain);
  } else {
    m.productionSkill = Math.min(100, (m.productionSkill ?? 0) + gain);
  }
  m.practiceCount = (m.practiceCount ?? 0) + 1;
  if (m.practiceCount === 1) {
    m = addHistory(m, next.age, `Started serious ${focus} practice (age ${next.age})`, 'practice');
  }
  // Time budget burnout if working full-time 40h
  const jobHrs = getJobWeeklyHours(next);
  let burnoutMsg = '';
  if (jobHrs >= 40 && m.musicMode !== 'hobby') {
    next.stats.health = Math.max(5, next.stats.health - 4);
    next.stats.happiness = Math.max(5, next.stats.happiness - 4);
    burnoutMsg = ' (Burnout: Health -4, Mood -4 from 40h job + music)';
  } else {
    next.stats.happiness = Math.min(100, next.stats.happiness + 3);
  }
  next.musicCareer = m;
  const msg =
    focus === 'vocals'
      ? `Practiced vocals & songwriting! Vocal skill +${gain} (now ${m.vocalSkill}/100).${burnoutMsg}`
      : `Cooked beats & mixing! Production skill +${gain} (now ${m.productionSkill}/100).${burnoutMsg}`;
  return { state: next, ok: true, msg };
}

export function buildChoirScene(sim: SimState): MusicSceneModalData {
  const isYouth = sim.age <= 18;
  return {
    id: `scene_choir_${Date.now()}`,
    badgeText: 'STEP 1 · CHOIR & ROOTS',
    speaker: isYouth ? 'Mr Dlamini (Choir Master)' : 'Sister Thembi (Church Choir Lead)',
    title: isYouth ? 'Join the School Choir?' : 'Join the Gospel Church Choir?',
    narrative: isYouth
      ? 'Mr Dlamini hears you humming between classes: "You’ve got a voice, kid. Practice every Wednesday and Friday and I’ll teach you breath control and harmony."'
      : 'Sister Thembi smiles after Sunday service: "We need a strong voice in the front row. No ego, just practice, harmony, and real community gigs."',
    accent: 'purple',
    onResolveKind: 'choir',
    choices: [
      { id: 'join_lead', emoji: '🎤', label: 'Audition for Lead Soloist', subtitle: 'Higher skill gain (+10), builds early confidence', riskTag: 'Bold' },
      { id: 'join_harmony', emoji: '🎶', label: 'Join Harmony Section', subtitle: 'Steady Vocal Skill +7, safe start', riskTag: 'Safe' },
    ],
  };
}

export function resolveChoirScene(prev: SimState, choiceId: string): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  m.choirJoined = true;
  if (next.age >= 36) m.musicMode = 'gospel_choir';
  const gain = choiceId === 'join_lead' ? 10 : 7;
  m.vocalSkill = Math.min(100, (m.vocalSkill ?? 0) + gain);
  m.localFollowing = (m.localFollowing ?? 0) + (choiceId === 'join_lead' ? 40 : 18);
  m = addHistory(
    m,
    next.age,
    `Joined ${next.age <= 18 ? 'school' : 'church gospel'} choir (age ${next.age})`,
    'choir'
  );
  next.musicCareer = m;
  next.stats.happiness = Math.min(100, next.stats.happiness + 8);
  const msg = `Joined choir! Vocal skill +${gain} (now ${m.vocalSkill}/100), Following +${choiceId === 'join_lead' ? 40 : 18}.`;
  next.logs.push({
    id: `log_choir_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🎶 ${msg}`,
    tone: 'good',
    sectionId: 'music',
  });
  return { state: next, ok: true, msg };
}

export function buildOpenMicScene(sim: SimState): MusicSceneModalData {
  const rival = pickRandom(RIVAL_POOL);
  return {
    id: `scene_openmic_${Date.now()}`,
    badgeText: 'STEP 2 · OPEN MIC & SHOWCASE',
    speaker: `MC Sello · Rival ${rival}`,
    title: 'Saturday Open Mic Night (R0–R150)',
    narrative: `The backroom is packed with 45 locals holding drinks and phones. Right before your turn, ${rival} grabs the mic and hypes the crowd hard. MC Sello waves you up: "You got three minutes. Own it or get forgotten."`,
    accent: 'purple',
    onResolveKind: 'open_mic',
    payload: { rival },
    choices: [
      { id: 'original', emoji: '🔥', label: 'Sing an Original Hook', subtitle: 'Higher fan growth (+45–95 fans) if skill 25+', riskTag: 'Bold' },
      { id: 'cover', emoji: '🎵', label: 'Play a Safe Crowd Favourite', subtitle: 'Reliable +25–50 fans & Vocal Skill +5', riskTag: 'Safe' },
      { id: 'battle', emoji: '⚡', label: `Outshine ${rival}`, subtitle: 'Win the room (+110 fans) or lose face', riskTag: 'Risky' },
    ],
  };
}

export function resolveOpenMicScene(
  prev: SimState,
  choiceId: string,
  rival = 'Lil Zee'
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  const skill = getMusicSkillScore(next);
  let fans = 0;
  let skillGain = 5;
  let fee = 0;
  let msg = '';

  if (choiceId === 'original') {
    const good = skill >= 25 || Math.random() < 0.55;
    fans = good ? 45 + Math.floor(Math.random() * 50) : 12;
    fee = good ? 100 : 0;
    skillGain = 6;
    msg = good
      ? `Your original hook lit up the room! +${fans} local fans, +R${fee} tips, Vocal skill +${skillGain}.`
      : `Crowd went quiet during your verse. Only +${fans} fans — keep rehearsing!`;
  } else if (choiceId === 'battle') {
    const won = skill + Math.random() * 35 >= 58;
    fans = won ? 110 : 5;
    fee = won ? 150 : 0;
    skillGain = won ? 8 : 4;
    msg = won
      ? `You stole the night from ${rival}! +${fans} local fans & R${fee} tip jar!`
      : `${rival} roasted your timing on stage. Tough night (+${fans} fans, skill +${skillGain}).`;
  } else {
    fans = 25 + Math.floor(Math.random() * 26);
    fee = 50;
    msg = `Clean crowd-pleaser set! +${fans} local fans, +R${fee} tips, Vocal skill +${skillGain}.`;
  }

  m.localFollowing = (m.localFollowing ?? 0) + fans;
  m.vocalSkill = Math.min(100, (m.vocalSkill ?? 0) + skillGain);
  m.openMicCount = (m.openMicCount ?? 0) + 1;
  m.gigsPlayed += 1;
  m.yearsInactive = 0;
  next.money += fee;
  if (m.openMicCount === 1) {
    m = addHistory(m, next.age, `First open mic showcase (age ${next.age})`, 'open_mic');
  }
  if (m.musicMode !== 'hobby' && (next.musicFame ?? 0) < 12 && fans >= 45) {
    next.musicFame = Math.min(100, (next.musicFame ?? 0) + 2);
  }
  next.musicCareer = m;
  next.logs.push({
    id: `log_openmic_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🎤 ${msg}`,
    tone: fans >= 45 ? 'good' : 'normal',
    sectionId: 'music',
  });
  return { state: next, ok: true, msg };
}

export function buildDemoScene(sim: SimState): MusicSceneModalData {
  return {
    id: `scene_demo_${Date.now()}`,
    badgeText: 'STEP 3 · RECORD DEMO',
    speaker: 'Your Bedroom Setup vs Kasi Engineer',
    title: 'Record Your Demo & Drop Online',
    narrative:
      'You’re ready to cut a raw demo and post clips to TikTok & YouTube. Quality is rough, so don’t expect radio overnight — but even a cheap demo builds history and has a small viral chance.',
    accent: 'purple',
    onResolveKind: 'demo',
    choices: [
      { id: 'demo_home', emoji: '📱', label: 'Record at Home (Phone Mic)', subtitle: 'Free · raw audio, small viral chance (8%)', riskTag: 'Safe', costRand: 0 },
      { id: 'demo_studio', emoji: '🎧', label: 'Cheap Kasi Studio (R650)', subtitle: 'Cleaner mix, stronger viral chance (18%) & skill +6', riskTag: 'Balanced', costRand: 650 },
    ],
  };
}

export function resolveDemoScene(prev: SimState, choiceId: string): { state: SimState; ok: boolean; msg: string } {
  const cost = choiceId === 'demo_studio' ? REAL_RELEASE_MIN_COSTS.demoCheapStudio : 0;
  if (prev.money < cost) {
    return { state: prev, ok: false, msg: `Need ${formatRand(cost)} for the cheap kasi studio.` };
  }
  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  next.money -= cost;

  const viralChance = choiceId === 'demo_studio' ? 0.18 : 0.08;
  const isViral = Math.random() < viralChance + (getMusicSkillScore(next) >= 45 ? 0.07 : 0);
  const streams = isViral ? 12000 + Math.floor(Math.random() * 24000) : 240 + Math.floor(Math.random() * 900);
  const fans = isViral ? 320 + Math.floor(Math.random() * 260) : 28 + Math.floor(Math.random() * 48);

  const relRes = releaseMusicProject(m, {
    title: isViral ? 'Viral Demo Snippet' : 'Late Night Demo',
    kind: 'single',
    genre: m.genre,
    age: next.age,
    studioBudget: cost,
    marketingBudget: 0,
    playerSmarts: next.stats.smarts,
    outcomeOverride: isViral ? 'moderate' : 'flop',
    isDemo: true,
    effectiveOwnershipPct: 100,
  });
  m = relRes.nextCareer;
  m.releases[0].streams = streams;
  m.totalStreams = m.releases.reduce((a, r) => a + r.streams, 0);
  m.localFollowing = (m.localFollowing ?? 0) + fans;
  m.vocalSkill = Math.min(100, (m.vocalSkill ?? 0) + (choiceId === 'demo_studio' ? 6 : 3));
  m.demoCount = (m.demoCount ?? 0) + 1;
  if (m.demoCount === 1) {
    m = addHistory(m, next.age, `Dropped first demo online (age ${next.age})`, 'demo');
  }
  if (m.musicMode !== 'hobby' && isViral) {
    next.musicFame = Math.min(100, (next.musicFame ?? 0) + 6);
  }
  next.musicCareer = m;

  const msg = isViral
    ? `Demo clip caught fire on TikTok! ${streams.toLocaleString('en-ZA')} streams, +${fans} fans!`
    : `Demo posted online. ${streams.toLocaleString('en-ZA')} quiet streams, +${fans} local fans. Keep grinding!`;
  next.logs.push({
    id: `log_demo_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 📱 ${msg}`,
    tone: isViral ? 'milestone' : 'normal',
    sectionId: 'music',
  });
  return { state: next, ok: true, msg };
}

export function buildProducerDealScene(_sim: SimState): MusicSceneModalData {
  const offer = pickRandom(PRODUCER_POOL);
  return {
    id: `scene_producer_${Date.now()}`,
    badgeText: 'STEP 4 · INDEPENDENT PRODUCER DEAL',
    speaker: `${offer.producerName} (${offer.studioName})`,
    title: `${offer.producerName} Wants to Back You`,
    narrative: `"Your demos have heat, but your mix sounds like a taxi radio. Sign with ${offer.studioName}: I handle beat production & studio discounts, and I take ${offer.cut}% ownership on future releases."`,
    accent: 'yellow',
    onResolveKind: 'producer_deal',
    payload: offer,
    choices: [
      { id: 'accept_producer', emoji: '🤝', label: `Sign (${offer.cut}% Ownership Cut)`, subtitle: `Studio costs drop 35% & hit odds improve`, riskTag: 'Balanced' },
      { id: 'negotiate_producer', emoji: '⚖️', label: `Counter for ${Math.max(12, offer.cut - 8)}% Cut`, subtitle: 'Keep more masters if Smarts/Skill hold up', riskTag: 'Risky' },
      { id: 'stay_indie', emoji: '🛡️', label: 'Stay 100% Independent', subtitle: 'Keep full ownership, pay full studio costs yourself', riskTag: 'Safe' },
    ],
  };
}

export function resolveProducerDealScene(
  prev: SimState,
  choiceId: string,
  payload: { producerName: string; studioName: string; cut: number }
): { state: SimState; ok: boolean; msg: string } {
  if (choiceId === 'stay_indie') {
    return { state: prev, ok: true, msg: 'Stayed 100% independent — you keep full ownership of your masters.' };
  }
  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  let finalCut = payload.cut;
  if (choiceId === 'negotiate_producer') {
    if (next.stats.smarts + getMusicSkillScore(next) >= 95) {
      finalCut = Math.max(12, payload.cut - 8);
    } else {
      return {
        state: prev,
        ok: false,
        msg: `${payload.producerName} laughed off your counter. Deal pulled for now.`,
      };
    }
  }
  const deal: MusicProducerDeal = {
    producerName: payload.producerName,
    studioName: payload.studioName,
    ownershipCutPct: finalCut,
    signedAge: next.age,
  };
  m.producerDeal = deal;
  m.masterOwnershipPct = Math.min(m.masterOwnershipPct, 100 - finalCut);
  m = addHistory(m, next.age, `Signed indie producer deal with ${payload.producerName} (${finalCut}% cut)`, 'producer');
  next.musicCareer = m;
  const msg = `Signed with ${payload.producerName} at ${payload.studioName}! Masters: ${m.masterOwnershipPct}%, studio costs -35%.`;
  next.logs.push({
    id: `log_prod_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🎛️ ${msg}`,
    tone: 'milestone',
    sectionId: 'music',
  });
  return { state: next, ok: true, msg };
}

export function generateLabelOffer(sim: SimState): MusicLabelContract {
  const fame = sim.musicFame ?? 0;
  const labelName = pickRandom(LABEL_POOL);
  const advanceZar = Math.round((50000 + Math.min(450000, fame * 5200 + Math.random() * 80000)) / 10000) * 10000;
  const is360Deal = Math.random() < 0.52;
  const royaltyPct = is360Deal ? 10 + Math.floor(Math.random() * 6) : 14 + Math.floor(Math.random() * 11);
  const masterOwnershipPct = is360Deal ? Math.floor(Math.random() * 20) : 20 + Math.floor(Math.random() * 31);
  const albumsOwed = Math.random() < 0.5 ? 2 : 3;

  return {
    labelName,
    advanceZar,
    recoupedZar: 0,
    royaltyPct,
    masterOwnershipPct,
    albumsOwed,
    albumsDelivered: 0,
    is360Deal,
    signedAge: sim.age,
    hasTourManager: true,
    usedLawyer: false,
  };
}

export function buildLabelOfferScene(offer: MusicLabelContract): MusicSceneModalData {
  return {
    id: `scene_label_${Date.now()}`,
    badgeText: 'STEP 6 · RECORD LABEL CONTRACT',
    speaker: `Mr Mthembu (A&R Director · ${offer.labelName})`,
    title: `${offer.labelName} Slide a Contract Across`,
    narrative: `Advance: ${formatRand(offer.advanceZar)} · Royalty: ${offer.royaltyPct}% · Your Master Ownership: ${offer.masterOwnershipPct}% · Albums Owed: ${offer.albumsOwed}.${offer.is360Deal ? ' Fine print hides a 360 DEAL clause taking cuts of your gigs, merch & endorsements!' : ' Standard distribution & tour manager backing included.'}`,
    accent: offer.is360Deal ? 'red' : 'yellow',
    onResolveKind: 'label_offer',
    payload: offer,
    choices: [
      { id: 'lawyer', emoji: '⚖️', label: `Hire Entertainment Lawyer (${formatRand(LAWYER_REVIEW_FEE)})`, subtitle: 'Strips 360 trap, boosts royalty +5% & ownership +15%', riskTag: 'Safe', costRand: LAWYER_REVIEW_FEE },
      { id: 'sign_raw', emoji: '✍️', label: 'Sign Immediately (Take Advance)', subtitle: `Cash ${formatRand(offer.advanceZar)} now — advance must be recouped!`, riskTag: offer.is360Deal ? 'Risky' : 'Balanced' },
      { id: 'walk_away', emoji: '🚪', label: 'Walk Away (Stay Indie)', subtitle: 'Keep 100% ownership & no label debt', riskTag: 'Safe' },
    ],
  };
}

export function resolveLabelOfferScene(
  prev: SimState,
  choiceId: string,
  offer: MusicLabelContract
): { state: SimState; ok: boolean; msg: string } {
  if (choiceId === 'walk_away') {
    const next: SimState = structuredClone(prev);
    const m = ensureMusicCareer(next);
    m.pendingLabelOffer = null;
    next.musicCareer = m;
    return { state: next, ok: true, msg: `Walked away from ${offer.labelName}. Keeping full indie control.` };
  }
  if (choiceId === 'lawyer' && prev.money < LAWYER_REVIEW_FEE) {
    return { state: prev, ok: false, msg: `Need ${formatRand(LAWYER_REVIEW_FEE)} for an entertainment lawyer.` };
  }

  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  const usedLawyer = choiceId === 'lawyer';
  const finalContract: MusicLabelContract = usedLawyer
    ? {
        ...offer,
        is360Deal: false,
        royaltyPct: Math.min(25, offer.royaltyPct + 5),
        masterOwnershipPct: Math.min(50, offer.masterOwnershipPct + 15),
        usedLawyer: true,
        signedAge: next.age,
      }
    : { ...offer, signedAge: next.age };

  if (usedLawyer) next.money -= LAWYER_REVIEW_FEE;
  next.money += finalContract.advanceZar;
  m.labelContract = finalContract;
  m.labelName = finalContract.labelName;
  m.masterOwnershipPct = finalContract.masterOwnershipPct;
  m.labelDebtZar = finalContract.advanceZar;
  m.pendingLabelOffer = null;
  m.hasPeakLegendHistory = true;
  m = addHistory(
    m,
    next.age,
    `Signed ${finalContract.labelName} (${formatRand(finalContract.advanceZar)} advance${usedLawyer ? ', lawyer reviewed' : finalContract.is360Deal ? ', 360 deal!' : ''})`,
    'label'
  );
  next.musicCareer = m;
  next.musicFame = Math.min(100, (next.musicFame ?? 0) + 10);

  const msg = usedLawyer
    ? `Lawyer saved you! Signed ${finalContract.labelName} (360 removed, ${finalContract.royaltyPct}% royalty, ${finalContract.masterOwnershipPct}% masters, +${formatRand(finalContract.advanceZar)} advance).`
    : `Signed ${finalContract.labelName}! Received ${formatRand(finalContract.advanceZar)} advance (${finalContract.is360Deal ? 'WARNING: 360 Deal active! ' : ''}${finalContract.masterOwnershipPct}% masters).`;

  next.logs.push({
    id: `log_label_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: ✍️ ${msg}`,
    tone: finalContract.is360Deal ? 'bad' : 'milestone',
    sectionId: 'music',
  });
  return { state: next, ok: true, msg };
}

export function releaseProMusicAction(
  prev: SimState,
  opts: { title: string; kind: 'single' | 'ep' | 'album'; genre: MusicGenre; studioBudget: number; marketingBudget: number; rngOverride?: number }
): { state: SimState; ok: boolean; msg: string; outcome?: 'flop' | 'moderate' | 'hit' } {
  const elig = evaluateMusicEligibility(prev, opts.genre);
  if (!elig.canRecordProSingle) {
    return {
      state: prev,
      ok: false,
      msg: elig.lockedHeadline ?? 'Complete your eligibility checklist before releasing a pro single.',
    };
  }

  let m = ensureMusicCareer(prev);
  const minStudio =
    opts.kind === 'album'
      ? REAL_RELEASE_MIN_COSTS.albumMinTotal
      : opts.kind === 'ep'
      ? REAL_RELEASE_MIN_COSTS.epMinTotal
      : REAL_RELEASE_MIN_COSTS.singleMinTotal;

  const rawCost = Math.max(minStudio, opts.studioBudget + opts.marketingBudget);
  const producerDiscount = m.producerDeal ? 0.65 : 1.0;
  const labelCoverPct = m.labelContract ? 0.5 : 0;
  const effectivePlayerCost = Math.round(rawCost * producerDiscount * (1 - labelCoverPct));
  const labelDebtAdded = Math.round(rawCost * producerDiscount * labelCoverPct);

  if (prev.money < effectivePlayerCost) {
    return {
      state: prev,
      ok: false,
      msg: `Real ${opts.kind} production requires ${formatRand(effectivePlayerCost)} (studio + producer + mix/master + PR).`,
    };
  }

  const outcome = rollSingleOutcome({
    skill: elig.effectiveSkill,
    marketingBudget: opts.marketingBudget,
    looks: prev.stats.looks,
    smarts: prev.stats.smarts,
    hasLabelPush: Boolean(m.labelContract),
    hasProducer: Boolean(m.producerDeal),
    genre: opts.genre,
    age: prev.age,
    rng: opts.rngOverride,
  });

  const relRes = releaseMusicProject(m, {
    title: opts.title,
    kind: opts.kind,
    genre: opts.genre,
    age: prev.age,
    studioBudget: Math.max(REAL_RELEASE_MIN_COSTS.singleStudio, opts.studioBudget),
    marketingBudget: Math.max(REAL_RELEASE_MIN_COSTS.singlePrPromo, opts.marketingBudget),
    playerSmarts: Math.round((prev.stats.smarts + elig.effectiveSkill) / 2),
    outcomeOverride: outcome,
    producerName: m.producerDeal?.producerName,
    effectiveOwnershipPct: m.masterOwnershipPct,
  });

  const next: SimState = structuredClone(prev);
  m = relRes.nextCareer;
  next.money -= effectivePlayerCost;
  if (labelDebtAdded > 0) {
    m.labelDebtZar = (m.labelDebtZar ?? 0) + labelDebtAdded;
  }

  if (outcome === 'flop') {
    m.consecutiveFlops = (m.consecutiveFlops ?? 0) + 1;
    m.localFollowing = Math.max(0, (m.localFollowing ?? 0) + 25);
  } else if (outcome === 'moderate') {
    m.consecutiveFlops = 0;
    m.localFollowing = (m.localFollowing ?? 0) + 220;
    next.musicFame = Math.min(100, (next.musicFame ?? 0) + relRes.fameGain);
  } else {
    m.consecutiveFlops = 0;
    m.localFollowing = (m.localFollowing ?? 0) + 1200;
    m.hasPeakLegendHistory = true;
    next.musicFame = Math.min(100, (next.musicFame ?? 0) + Math.max(12, relRes.fameGain));
  }

  // Album delivery vs Label drop risk
  let droppedText = '';
  if (m.labelContract) {
    if (opts.kind === 'album') {
      m.labelContract = { ...m.labelContract, albumsDelivered: m.labelContract.albumsDelivered + 1 };
    }
    if ((m.consecutiveFlops ?? 0) >= 2 && (m.labelDebtZar ?? 0) > 60000) {
      const oldLabel = m.labelContract.labelName;
      m.labelContract = null;
      m.labelName = null;
      m.masterOwnershipPct = m.producerDeal ? 100 - m.producerDeal.ownershipCutPct : 100;
      m = addHistory(m, next.age, `Dropped by ${oldLabel} after flops & unrecouped debt`, 'dropped');
      droppedText = ` 💥 ${oldLabel} DROPPED you from the roster due to unrecouped debt!`;
    }
  }

  m = addHistory(
    m,
    next.age,
    `${outcome === 'hit' ? '🔥 HIT' : outcome === 'moderate' ? '📈 Moderate' : '💔 Flop'} ${opts.kind}: "${relRes.release.title}" (${relRes.release.streams.toLocaleString('en-ZA')} streams)`,
    opts.kind === 'album' ? 'album' : 'single'
  );
  // Single-use leave days consumed
  if (m.activeSingleLeaveUsed) m.activeSingleLeaveUsed = false;

  next.musicCareer = m;
  const tag = outcome === 'hit' ? '🔥 HIT SINGLE!' : outcome === 'moderate' ? '📈 Solid Moderate Release' : '💔 Flopped!';
  const msg = `${tag} "${relRes.release.title}" (${opts.genre}) · ${relRes.release.streams.toLocaleString('en-ZA')} streams · Paid ${formatRand(effectivePlayerCost)}${labelDebtAdded > 0 ? ` (+${formatRand(labelDebtAdded)} label recoup debt)` : ''}.${droppedText}`;

  next.logs.push({
    id: `log_prorel_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 💿 ${msg}`,
    tone: outcome === 'hit' ? 'milestone' : outcome === 'flop' ? 'bad' : 'good',
    sectionId: 'music',
  });
  return { state: next, ok: true, msg, outcome };
}

export function bookSpecificGigTierAction(
  prev: SimState,
  tierId: MusicArtistTierId
): { state: SimState; ok: boolean; msg: string } {
  const lock = evaluateGigTierLock(prev, tierId);
  if (!lock.unlocked) {
    return { state: prev, ok: false, msg: lock.reason ?? 'Gig tier locked.' };
  }
  const next: SimState = structuredClone(prev);
  let m = ensureMusicCareer(next);
  const res = bookAndPerformGig(m, {
    fame: prev.musicFame ?? 0,
    negotiationSkill: prev.stats.smarts,
    forcedTierId: tierId,
  });
  const labelCut = m.labelContract?.is360Deal ? Math.round(Math.max(0, res.netProfit) * 0.25) : 0;
  const finalNet = res.netProfit - labelCut;
  m = res.nextCareer;
  m.localFollowing = (m.localFollowing ?? 0) + (tierId === 'open_mic' ? 35 : 85);
  next.money += finalNet;
  if (m.musicMode !== 'hobby') {
    next.musicFame = Math.min(100, (next.musicFame ?? 0) + res.fameDelta);
  }
  if (m.gigsPlayed === 1) {
    m = addHistory(m, next.age, `Played first live gig: ${res.tier.name} (age ${next.age})`, 'gig');
  }
  next.musicCareer = m;
  const msg = `Played ${res.tier.name}! Gross ${formatRand(res.grossFee)} - Costs ${formatRand(res.expenses)}${labelCut > 0 ? ` - 360 Cut ${formatRand(labelCut)}` : ''} = ${finalNet >= 0 ? '+' : ''}${formatRand(finalNet)}.`;
  next.logs.push({
    id: `log_gig_tier_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🎤 ${msg}`,
    tone: finalNet >= 0 ? 'milestone' : 'normal',
    sectionId: 'music',
  });
  return { state: next, ok: true, msg };
}

export function resolveTimeConflictAction(
  prev: SimState,
  action: 'quit' | 'part_time' | 'use_leave' | 'hobby'
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const m = ensureMusicCareer(next);

  if (action === 'quit') {
    const oldTitle = next.job?.title ?? 'job';
    next.job = null;
    m.musicMode = 'artist';
    next.musicCareer = m;
    return { state: next, ok: true, msg: `Quit ${oldTitle} to pursue music full-time! (No fixed salary now.)` };
  }
  if (action === 'part_time') {
    if (!next.job) return { state: prev, ok: false, msg: 'No job to adjust.' };
    next.job = {
      ...next.job,
      hoursPerWeek: 20,
      monthlySalary: Math.round(next.job.monthlySalary * 0.5),
      title: next.job.title.includes('(Part-Time)') ? next.job.title : `${next.job.title} (Part-Time)`,
    };
    next.musicCareer = m;
    return { state: next, ok: true, msg: `Switched to part-time (20h/wk, 50% salary) to make room for studio time!` };
  }
  if (action === 'use_leave') {
    const leave = next.leaveDaysRemaining ?? 15;
    if (leave < 5) {
      return { state: prev, ok: false, msg: `Need at least 5 leave days remaining (have ${leave}).` };
    }
    next.leaveDaysRemaining = leave - 5;
    m.activeSingleLeaveUsed = true;
    next.musicCareer = m;
    return { state: next, ok: true, msg: `Used 5 leave days — studio window unlocked for 1 single!` };
  }
  return setMusicRouteAction(prev, 'hobby');
}

/**
 * Called during ageUpLife to handle:
 * - Monthly R500 vocal lessons billing & skill growth
 * - Fame decay after 2 years with no releases/gigs (young genres decay faster)
 * - Resetting leave-day single flag
 */
export function applyMusicAgeUpTick(sim: SimState, monthsElapsed: number): {
  nextCareer: MusicCareerState;
  nextFame: number;
  moneyDelta: number;
  logLines: string[];
} {
  const m = ensureMusicCareer(sim);
  let nextFame = sim.musicFame ?? 0;
  let moneyDelta = 0;
  const logLines: string[] = [];

  // Vocal/instrument lessons R500/mo
  if (m.lessonEnrolled && monthsElapsed > 0) {
    const fee = MONTHLY_VOCAL_LESSON_FEE * monthsElapsed;
    if (sim.money >= fee) {
      moneyDelta -= fee;
      m.vocalSkill = Math.min(100, (m.vocalSkill ?? 0) + Math.max(3, Math.round(monthsElapsed * 0.7)));
    } else {
      m.lessonEnrolled = false;
      logLines.push('Music lessons paused (insufficient funds).');
    }
  }

  // Track inactivity & fame decay (after 2 years without releases or gigs)
  const yearsDelta = monthsElapsed / 12;
  m.yearsInactive = (m.yearsInactive ?? 0) + yearsDelta;
  if (m.yearsInactive >= 2 && nextFame > 0) {
    const isEnduring = isVeteranGenre(m.genre);
    const decay = isEnduring
      ? Math.round(2 * yearsDelta)
      : Math.round((sim.age > 35 ? 12 : 8) * yearsDelta);
    if (decay > 0) {
      nextFame = Math.max(0, nextFame - decay);
      if (decay >= 4) {
        logLines.push(`Music Fame faded -${decay}% (${isEnduring ? 'slow enduring decay' : '2+ yrs inactive in fast-moving genre'}).`);
      }
    }
  }

  m.activeSingleLeaveUsed = false;
  return { nextCareer: m, nextFame, moneyDelta, logLines };
}
