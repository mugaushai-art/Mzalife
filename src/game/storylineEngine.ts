import { STORYLINES_CATALOG_PART_1 } from './storylinesCatalogPart1';
import { STORYLINES_CATALOG_PART_2 } from './storylinesCatalogPart2';
import {
  ACT_TITLES,
  ActiveStorylineInstance,
  CompletedStorylineRecord,
  PendingStorylineBeat,
  PendingStorylineTrigger,
  StorylineActNumber,
  StorylineCategory,
  StorylineChapterDef,
  StorylineChoiceDef,
  StorylineDef,
  StorylineNpcBlueprint,
  StorylineSlot,
} from './storylinesTypes';
import type { ActionCounters } from './lifePathsData';
import { formatAgeLabel } from './simEvents';
import {
  checkEventEligibility,
  getStorylineEligibilityTags,
  type EligibilitySimLike,
} from './eventEligibility';

export const ALL_200_STORYLINES: StorylineDef[] = [
  ...STORYLINES_CATALOG_PART_1,
  ...STORYLINES_CATALOG_PART_2,
].sort((a, b) => a.number - b.number);

export const STORYLINE_CATEGORIES: StorylineCategory[] = [
  'Crime / Underworld',
  'Fame / Entertainment',
  'Power / Politics',
  'Faith / Spiritual',
  'Sport',
  'Family / Tyler Perry Drama',
  'Business / Wealth',
  'Youth / Street / Wildcard',
];

export type ActiveStorylinesMap = Record<StorylineSlot, ActiveStorylineInstance | null>;

export interface StorylineEffectBadge {
  label: string;
  positive: boolean;
}

export interface StorylineHostState {
  age: number;
  months: number;
  city: string;
  money: number;
  alive: boolean;
  stats: {
    health: number;
    happiness: number;
    smarts: number;
    looks: number;
  };
  partner: string | null;
  job: { id: string; title: string; monthlySalary?: number } | null;
  reputation?: number;
  karma?: number;
  streetCred?: number;
  actorFame?: number;
  musicFame?: number;
  kidsCount?: number;
  schoolDroppedOut?: boolean;
  prison?: { inPrison?: boolean; sentenceMonthsLeft?: number } | null;
  actionCounters?: ActionCounters;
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
    race?: string;
    ageOffset?: number;
    personality?: string;
    speechLine?: string;
    memoryNote?: string;
    trust?: number;
    affection?: number;
    respect?: number;
    loyalty?: number;
    resentment?: number;
    familiarity?: number;
    sharedMemories?: string[];
    storylineId?: string;
    isMarried?: boolean;
  }[];
  logs: {
    id: string;
    age: number;
    months?: number;
    text: string;
    tone: 'normal' | 'good' | 'bad' | 'milestone';
    isStorylineThread?: boolean;
    effects?: StorylineEffectBadge[];
    pendingChoice?: {
      eventKey: string;
      storylineId?: string;
      title?: string;
      emoji?: string;
      storyText?: string;
      choices: {
        id: string;
        label: string;
        deathRisk?: number;
        jailRisk?: number;
      }[];
    };
  }[];
  unlockedAchievements?: string[];
  activeStorylines?: ActiveStorylinesMap;
  storylineThreads?: ActiveStorylineInstance[];
  completedStorylines?: CompletedStorylineRecord[];
  pendingStorylineTrigger?: PendingStorylineTrigger | null;
  pendingStorylineBeat?: PendingStorylineBeat | null;
  declinedStorylineIds?: Record<string, number>;
}

function clamp100(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function fmtR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('en-ZA');
  return amount < 0 ? `-R${abs}` : `R${abs}`;
}

export function createEmptyStorylineSlots(): ActiveStorylinesMap {
  return {
    MAIN: null,
    FAMILY: null,
    SIDE: null,
  };
}

export function ensureStorylineSlots(host: Pick<StorylineHostState, 'activeStorylines'>): ActiveStorylinesMap {
  const cur = host.activeStorylines;
  return {
    MAIN: cur?.MAIN ?? null,
    FAMILY: cur?.FAMILY ?? null,
    SIDE: cur?.SIDE ?? null,
  };
}

/**
 * Returns ALL active storyline threads (no 3-slot limit — unlimited concurrent threads).
 * Safely merges legacy activeStorylines slots with storylineThreads without duplicates.
 */
export function getAllActiveThreads(host: StorylineHostState): ActiveStorylineInstance[] {
  const map = new Map<string, ActiveStorylineInstance>();
  const slots = ensureStorylineSlots(host);
  for (const s of ['MAIN', 'FAMILY', 'SIDE'] as StorylineSlot[]) {
    const inst = slots[s];
    if (inst) map.set(inst.storylineId, inst);
  }
  for (const inst of host.storylineThreads ?? []) {
    if (inst && !map.has(inst.storylineId)) {
      map.set(inst.storylineId, inst);
    }
  }
  return Array.from(map.values());
}

function syncThreadsToState(host: StorylineHostState, threads: ActiveStorylineInstance[]): void {
  host.storylineThreads = threads;
  const legacy = createEmptyStorylineSlots();
  for (const inst of threads) {
    if (!legacy[inst.slotType]) legacy[inst.slotType] = inst;
  }
  host.activeStorylines = legacy;
}

export function getStorylineById(id: string): StorylineDef | undefined {
  return ALL_200_STORYLINES.find((s) => s.id === id);
}

export function getStorylineByNumber(num: number): StorylineDef | undefined {
  return ALL_200_STORYLINES.find((s) => s.number === num);
}

export function resolveStorylineTokens(
  text: string,
  host: StorylineHostState,
  _def?: StorylineDef
): string {
  const city = (host.city || 'Pretoria').split(',')[0].trim() || 'Pretoria';
  const contacts = host.contacts ?? [];
  const familyContact =
    contacts.find((c) => c.group === 'Parents' || c.group === 'Extended' || c.group === 'Siblings') ??
    contacts.find((c) => c.relation.toLowerCase().includes('mama') || c.relation.toLowerCase().includes('gogo'));
  const familyName = familyContact ? familyContact.name.split(' ')[0] : 'Mama';
  const partnerName = host.partner ? host.partner.split(' ')[0] : 'someone close to me';
  const jobTitle = host.job?.title ?? 'my hustle';

  return text
    .replace(/\{CITY\}/g, city)
    .replace(/\{FAMILY\}/g, familyName)
    .replace(/\{PARTNER\}/g, partnerName)
    .replace(/\{JOB\}/g, jobTitle);
}

function getPartnerContact(host: StorylineHostState) {
  return (host.contacts ?? []).find((c) => c.group === 'Partner' || c.name === host.partner) ?? null;
}

export function isStorylineEligible(
  def: StorylineDef,
  host: StorylineHostState
): { eligible: boolean; weight: number; reason: string } {
  const t = def.trigger;
  if (!host.alive) return { eligible: false, weight: 0, reason: '' };
  if (host.age < t.minAge) return { eligible: false, weight: 0, reason: '' };
  if (t.maxAge !== undefined && host.age > t.maxAge) return { eligible: false, weight: 0, reason: '' };

  const inPrison = Boolean(host.prison?.inPrison);
  if (t.requiresPrison && !inPrison) return { eligible: false, weight: 0, reason: '' };
  if (!t.requiresPrison && inPrison && def.category !== 'Crime / Underworld' && def.slotType !== 'FAMILY') {
    return { eligible: false, weight: 0, reason: '' };
  }

  const c = host.actionCounters;
  const crimes = c?.crimesCommittedCount ?? 0;
  const fights = c?.fightsStartedCount ?? 0;
  const cars = c?.carsStolenCount ?? 0;
  const drugs = c?.drugsSoldCount ?? 0;
  const church = c?.churchVisitsCount ?? 0;
  const tithe = c?.titheGivenCount ?? 0;
  const homeless = c?.homelessGivenCount ?? 0;
  const sangoma = c?.sangomaVisitsCount ?? 0;
  const herbs = c?.herbsCollectedCount ?? 0;
  const soccer = (c?.soccerGoalsCount ?? 0) + (c?.soccerPlayedCount ?? 0);
  const training = c?.trainingCount ?? 0;
  const songs = (c?.songsMadeCount ?? 0) + (c?.gigsPlayedCount ?? 0);
  const study = (c?.booksStudiedCount ?? 0) + (c?.examsPassedCount ?? 0);
  const fame = Math.max(host.actorFame ?? 0, host.musicFame ?? 0);
  const cred = host.streetCred ?? 10;
  const married = Boolean(getPartnerContact(host)?.isMarried);

  if (t.minCrimes && crimes + fights < t.minCrimes) return { eligible: false, weight: 0, reason: '' };
  if (t.minChurch && church + tithe < t.minChurch) return { eligible: false, weight: 0, reason: '' };
  if (t.minHomeless && homeless < t.minHomeless) return { eligible: false, weight: 0, reason: '' };
  if (t.minFame && fame < t.minFame) return { eligible: false, weight: 0, reason: '' };
  if (t.minMoney && host.money < t.minMoney) return { eligible: false, weight: 0, reason: '' };
  if (t.maxMoney !== undefined && host.money > t.maxMoney) return { eligible: false, weight: 0, reason: '' };
  if (t.minSmarts && host.stats.smarts < t.minSmarts) return { eligible: false, weight: 0, reason: '' };
  if (t.minSoccer && soccer < t.minSoccer) return { eligible: false, weight: 0, reason: '' };
  if (t.minTraining && training < t.minTraining) return { eligible: false, weight: 0, reason: '' };
  if (t.minSongs && songs < t.minSongs) return { eligible: false, weight: 0, reason: '' };
  if (t.minStreetCred && cred < t.minStreetCred) return { eligible: false, weight: 0, reason: '' };
  if (t.requiresPartner && !host.partner) return { eligible: false, weight: 0, reason: '' };
  if (t.requiresMarried && !married) return { eligible: false, weight: 0, reason: '' };
  if (t.requiresKids && (host.kidsCount ?? 0) < t.requiresKids) return { eligible: false, weight: 0, reason: '' };

  const tags = getStorylineEligibilityTags(def);
  const tagCheck = checkEventEligibility(host as unknown as EligibilitySimLike, tags, def.id);
  if (!tagCheck.eligible) {
    // Allow explicit linkedJobIds override only if age/prison/relationship constraints pass
    const jobLinked = Boolean(host.job?.id && def.linkedJobIds?.includes(host.job.id));
    if (!jobLinked || !tags.requiredJob?.length) {
      return { eligible: false, weight: 0, reason: '' };
    }
    const nonJobCheck = checkEventEligibility(
      host as unknown as EligibilitySimLike,
      { ...tags, requiredJob: undefined },
      def.id
    );
    if (!nonJobCheck.eligible) {
      return { eligible: false, weight: 0, reason: '' };
    }
  }

  let weight = 10;
  let reason = t.hint;

  const jobMatch = Boolean(host.job?.id && def.linkedJobIds?.includes(host.job.id));
  if (jobMatch) {
    weight += 55;
    reason = `Your career as ${host.job?.title} sparked ${def.name}`;
  }

  switch (t.kind) {
    case 'drama_kid':
      if (fights + crimes >= 1) {
        weight += 36 + fights * 6 + crimes * 5;
        reason = 'Your fiery temper & street drama caught everyone’s eye';
      } else if (host.stats.happiness < 55) {
        weight += 14;
      } else {
        weight = 6;
      }
      break;
    case 'crime':
    case 'street_hustle':
      if (crimes + drugs + cars + fights === 0 && cred < 22 && !jobMatch) {
        return { eligible: false, weight: 0, reason: '' };
      }
      weight += crimes * 8 + drugs * 10 + cars * 10 + Math.max(0, cred - 15);
      reason = 'Your underworld hustle & street reputation drew syndicate eyes';
      break;
    case 'prison':
      if (!inPrison) return { eligible: false, weight: 0, reason: '' };
      weight += 50;
      reason = 'Behind Pollsmoor walls, a dangerous new chapter found you';
      break;
    case 'fame_music':
      if (songs === 0 && (host.musicFame ?? 0) < 12 && !jobMatch) return { eligible: false, weight: 0, reason: '' };
      weight += songs * 12 + (host.musicFame ?? 0);
      reason = 'Your music tracks & hustle began turning heads in studios';
      break;
    case 'fame_acting':
    case 'fame_comedy':
    case 'fame_social':
      if (fame < 10 && host.stats.looks < 72 && !jobMatch) {
        return { eligible: false, weight: 0, reason: '' };
      }
      weight += fame + (host.stats.looks >= 75 ? 18 : 0);
      reason = 'Cameras, clout, and Mzansi attention locked onto your name';
      break;
    case 'politics_civic':
    case 'politics_power':
      if (homeless + (c?.strangersHelpedCount ?? 0) + (c?.crimesReportedCount ?? 0) === 0 && !jobMatch && (host.reputation ?? 50) < 62) {
        return { eligible: false, weight: 0, reason: '' };
      }
      weight += (c?.strangersHelpedCount ?? 0) * 6 + homeless * 6 + Math.max(0, (host.reputation ?? 50) - 50);
      reason = 'Community whispers and political ambitions collided around your name';
      break;
    case 'faith_church':
      if (church + tithe === 0 && !jobMatch) return { eligible: false, weight: 0, reason: '' };
      weight += church * 10 + tithe * 8;
      reason = 'Your devotion at church opened a deep spiritual calling';
      break;
    case 'faith_ancestors':
      if (sangoma + herbs === 0 && !t.minAge) return { eligible: false, weight: 0, reason: '' };
      weight += sangoma * 14 + herbs * 10 + 12;
      reason = 'Ancestral dreams and signs started knocking loudly on your spirit';
      break;
    case 'faith_monk':
      if (homeless + study < 2 && (host.karma ?? 50) < 70) return { eligible: false, weight: 0, reason: '' };
      weight += homeless * 8 + study * 5;
      break;
    case 'sport_diski':
      if (soccer + training === 0 && !jobMatch) return { eligible: false, weight: 0, reason: '' };
      weight += soccer * 14 + training * 8;
      reason = 'Scouts and crowds started talking about your footwork on the pitch';
      break;
    case 'sport_general':
      if (training === 0 && soccer === 0 && !jobMatch) return { eligible: false, weight: 0, reason: '' };
      weight += training * 12;
      reason = 'Relentless gym & field sweat put you on the sporting map';
      break;
    case 'family_drama':
    case 'family_marriage':
    case 'family_wealth':
    case 'family_struggle':
      weight += (host.contacts?.length ?? 0) >= 4 ? 18 : 10;
      if (host.partner || (host.kidsCount ?? 0) > 0) weight += 12;
      reason = 'Family secrets, Sunday tension, and blood ties boiled over at home';
      break;
    case 'business_hustle':
    case 'business_wealth':
      if ((c?.spazaHelpedCount ?? 0) + (c?.carsFixedCount ?? 0) === 0 && host.money < 4500 && !jobMatch) {
        return { eligible: false, weight: 0, reason: '' };
      }
      weight += (c?.spazaHelpedCount ?? 0) * 10 + (host.money >= 15000 ? 22 : 10);
      reason = 'Your money moves and hustle instincts opened major Mzansi deals';
      break;
    case 'school_rebel':
      if (host.schoolDroppedOut) return { eligible: false, weight: 0, reason: '' };
      weight += fights * 10 + crimes * 10 + (host.stats.happiness < 55 ? 8 : 4);
      break;
    case 'school_nerd':
      if (study === 0 && host.stats.smarts < 64) return { eligible: false, weight: 0, reason: '' };
      weight += study * 10 + Math.max(0, host.stats.smarts - 55);
      break;
    case 'wildcard':
      weight += 10 + study * 3 + (c?.strangersHelpedCount ?? 0) * 4;
      break;
  }

  return { eligible: true, weight, reason };
}

export function evaluateStorylineTriggerCandidate(
  host: StorylineHostState,
  opts?: { forceAnyEligible?: boolean }
): PendingStorylineTrigger | null {
  if (!host.alive) return null;
  const activeIds = new Set(getAllActiveThreads(host).map((t) => t.storylineId));
  const completedIds = new Set((host.completedStorylines ?? []).map((c) => c.id));
  const declined = host.declinedStorylineIds ?? {};
  const nowMonths = host.age * 12 + (host.months ?? 0);

  const candidates: { def: StorylineDef; weight: number; reason: string }[] = [];
  for (const def of ALL_200_STORYLINES) {
    if (activeIds.has(def.id)) continue; // Already active in Life Log
    if (completedIds.has(def.id)) continue; // Already resolved in this life
    const declUntil = declined[def.id];
    if (declUntil && nowMonths < declUntil) continue;

    const check = isStorylineEligible(def, host);
    if (!check.eligible) continue;
    candidates.push({ def, weight: check.weight, reason: check.reason });
  }

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => b.weight - a.weight);
  const topPool = opts?.forceAnyEligible ? candidates.slice(0, 12) : candidates.slice(0, 8);
  const totalWeight = topPool.reduce((sum, item) => sum + item.weight, 0);
  let r = Math.random() * totalWeight;
  for (const item of topPool) {
    r -= item.weight;
    if (r <= 0) {
      return { storylineId: item.def.id, triggerReason: item.reason };
    }
  }
  return { storylineId: topPool[0].def.id, triggerReason: topPool[0].reason };
}

function buildStorylineNpcContact(
  bp: StorylineNpcBlueprint,
  def: StorylineDef,
  roleTag: 'mentor' | 'rival' | 'ally',
  host: StorylineHostState
) {
  const id = `c_sl_${def.id}_${roleTag}`;
  const isRival = roleTag === 'rival';
  const baseStatus = isRival ? 28 : roleTag === 'ally' ? 68 : 60;
  return {
    id,
    name: bp.name,
    relation: `${bp.role} (${def.name})`,
    group: isRival ? 'Rivals' : 'Friends',
    status: baseStatus,
    health: 85,
    mood: isRival ? 'Suspicious' : 'Focused',
    alive: true,
    jobTitle: bp.role,
    gender: bp.gender,
    race: 'Black',
    ageOffset: roleTag === 'mentor' ? 12 : 2,
    personality: bp.personality,
    speechLine: bp.line,
    memoryNote: `Part of your ${def.name.toLowerCase()} journey`,
    trust: isRival ? 15 : 65,
    affection: isRival ? 15 : 60,
    respect: 55,
    loyalty: isRival ? 10 : 70,
    resentment: isRival ? 45 : 0,
    familiarity: 35,
    sharedMemories: [`Age ${host.age}: Crossed paths in ${resolveStorylineTokens('{CITY}', host, def)}`],
    storylineId: def.id,
  };
}

function buildMemoryLeadIn(host: StorylineHostState, inst: ActiveStorylineInstance, def: StorylineDef): string {
  if (!inst.lastChoiceSummary || inst.completedChapters === 0) return '';
  const contacts = host.contacts ?? [];
  const mentor = contacts.find((c) => c.id === inst.npcIds.mentorId);
  const rival = contacts.find((c) => c.id === inst.npcIds.rivalId);
  const mentorName = mentor ? mentor.name : def.mentorNpc.name;
  const rivalName = rival ? rival.name : def.rivalNpc.name;
  const cleanSummary = inst.lastChoiceSummary.replace(/\.$/, '');
  if (inst.completedChapters % 2 === 1) {
    return `${mentorName} remembers you chose to ${cleanSummary.toLowerCase()} last time. `;
  }
  return `Word got back to ${rivalName} about how you chose to ${cleanSummary.toLowerCase()} last time. `;
}

export function pushStorylineBeatToLog(
  host: StorylineHostState,
  inst: ActiveStorylineInstance,
  def: StorylineDef
): void {
  const actData = def.acts[inst.act];
  const chapter = actData.chapters[Math.min(inst.chapterIndex, actData.chapters.length - 1)];
  if (!chapter) return;

  const agePrefix = formatAgeLabel(host.age, host.months ?? 0);
  const memoryLead = buildMemoryLeadIn(host, inst, def);
  const rawBody = resolveStorylineTokens(chapter.sceneText, host, def);
  const bodyText = `${memoryLead}${rawBody}`;

  host.logs.push({
    id: `log_sl_ev_${def.id}_${inst.completedChapters}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: host.age,
    months: host.months ?? 0,
    text: `${agePrefix} - ${bodyText}`,
    tone: 'milestone',
    isStorylineThread: true,
    pendingChoice: {
      eventKey: 'storyline_thread',
      storylineId: def.id,
      title: resolveStorylineTokens(chapter.title, host, def),
      emoji: def.emoji,
      storyText: bodyText,
      choices: chapter.choices.map((c) => ({
        id: c.id,
        label: resolveStorylineTokens(c.label, host, def),
      })),
    },
  });
  inst.lastBeatAgeMonths = host.age * 12 + (host.months ?? 0);
}

/**
 * Starts a storyline thread silently inside the Life Log (unlimited concurrent threads).
 */
export function startStorylineThreadInLog(
  host: StorylineHostState,
  storylineId: string,
  triggerReason?: string,
  emitBeatNow = true
): ActiveStorylineInstance | null {
  const def = getStorylineById(storylineId);
  if (!def) return null;

  const threads = getAllActiveThreads(host);
  const existing = threads.find((t) => t.storylineId === def.id);
  if (existing) return existing;

  const contacts = Array.isArray(host.contacts) ? [...host.contacts] : [];
  const mentor = buildStorylineNpcContact(def.mentorNpc, def, 'mentor', host);
  const rival = buildStorylineNpcContact(def.rivalNpc, def, 'rival', host);
  const ally = buildStorylineNpcContact(def.allyNpc, def, 'ally', host);
  for (const npc of [mentor, ally, rival]) {
    if (!contacts.some((c) => c.id === npc.id)) {
      contacts.unshift(npc);
    }
  }
  host.contacts = contacts;

  const initialMeters: Record<string, number> = {};
  for (const m of def.meters) {
    initialMeters[m.key] = m.initial;
  }

  const nowMonths = host.age * 12 + (host.months ?? 0);
  const instance: ActiveStorylineInstance = {
    storylineId: def.id,
    number: def.number,
    name: def.name,
    slotType: def.slotType,
    category: def.category,
    lifestyleLabel: def.lifestyleLabel,
    act: 1,
    chapterIndex: 0,
    meters: initialMeters,
    startedAge: host.age,
    startedMonths: nowMonths,
    npcIds: {
      mentorId: mentor.id,
      rivalId: rival.id,
      allyId: ally.id,
    },
    completedChapters: 0,
    lastBeatAgeMonths: nowMonths,
    triggerReason: triggerReason ?? def.trigger.hint,
    stageMemoryNotes: [],
  };

  threads.push(instance);
  syncThreadsToState(host, threads);
  host.pendingStorylineTrigger = null;
  host.pendingStorylineBeat = null;

  if (emitBeatNow) {
    pushStorylineBeatToLog(host, instance, def);
  }
  return instance;
}

export function acceptStorylineTrigger<T extends StorylineHostState>(
  prev: T,
  storylineId: string,
  triggerReason?: string,
  queueImmediateBeat = true
): { state: T; ok: boolean; msg: string } {
  const def = getStorylineById(storylineId);
  if (!def) return { state: prev, ok: false, msg: 'Story event not found.' };
  const next = structuredClone(prev);
  const inst = startStorylineThreadInLog(next, storylineId, triggerReason, queueImmediateBeat);
  if (!inst) return { state: prev, ok: false, msg: 'Could not start event.' };
  return {
    state: next,
    ok: true,
    msg: resolveStorylineTokens(def.triggerIntro, next, def),
  };
}

export function declineStorylineTrigger<T extends StorylineHostState>(prev: T, storylineId: string): T {
  const next = structuredClone(prev);
  const nowMonths = next.age * 12 + (next.months ?? 0);
  next.declinedStorylineIds = {
    ...(next.declinedStorylineIds ?? {}),
    [storylineId]: nowMonths + 24,
  };
  next.pendingStorylineTrigger = null;
  return next;
}

export function getCurrentChapterForSlot(
  host: StorylineHostState,
  slot: StorylineSlot
): { instance: ActiveStorylineInstance; def: StorylineDef; chapter: StorylineChapterDef } | null {
  const slots = ensureStorylineSlots(host);
  const instance = slots[slot];
  if (!instance) return null;
  const def = getStorylineById(instance.storylineId);
  if (!def) return null;
  const actData = def.acts[instance.act];
  const chapter = actData.chapters[Math.min(instance.chapterIndex, actData.chapters.length - 1)];
  if (!chapter) return null;
  return { instance, def, chapter };
}

export function startManualStorylineBeat<T extends StorylineHostState>(
  prev: T,
  slot: StorylineSlot
): { state: T; ok: boolean; msg: string } {
  const info = getCurrentChapterForSlot(prev, slot);
  if (!info) return { state: prev, ok: false, msg: 'No active life thread right now.' };
  const next = structuredClone(prev);
  pushStorylineBeatToLog(next, info.instance, info.def);
  return { state: next, ok: true, msg: resolveStorylineTokens(info.chapter.title, next, info.def) };
}

export interface StorylineChoiceOutcomeResult<T extends StorylineHostState> {
  state: T;
  ok: boolean;
  finished: boolean;
  endingType?: 'crown' | 'fall' | 'prison';
  prisonTrigger?: { charge: string; years: number };
  msg: string;
  effects: StorylineEffectBadge[];
}

/**
 * Resolves an inline storyline choice directly inside the Life Log.
 * Never opens a popup takeover or shows Act/Chapter labels.
 */
export function resolveStorylineLogChoice<T extends StorylineHostState>(
  prev: T,
  logId: string,
  choiceId: string
): T {
  const next = structuredClone(prev);
  const idx = next.logs.findIndex((item) => item.id === logId && item.pendingChoice);
  if (idx === -1) return next;
  const entry = next.logs[idx];
  const storylineId = entry.pendingChoice?.storylineId;
  if (!storylineId) {
    entry.pendingChoice = undefined;
    return next;
  }

  const threads = getAllActiveThreads(next);
  const inst = threads.find((t) => t.storylineId === storylineId);
  const def = getStorylineById(storylineId);
  if (!inst || !def) {
    entry.pendingChoice = undefined;
    return next;
  }

  const actData = def.acts[inst.act];
  const chapter = actData.chapters[Math.min(inst.chapterIndex, actData.chapters.length - 1)];
  if (!chapter) {
    entry.pendingChoice = undefined;
    return next;
  }
  const choice: StorylineChoiceDef =
    chapter.choices.find((c) => c.id === choiceId) ?? chapter.choices[0];

  const effects: StorylineEffectBadge[] = [];

  if (choice.meterDeltas) {
    for (const [key, delta] of Object.entries(choice.meterDeltas)) {
      const before = inst.meters[key] ?? 40;
      const after = clamp100(before + delta);
      inst.meters[key] = after;
      const mDef = def.meters.find((m) => m.key === key);
      if (mDef && after !== before) {
        const d = after - before;
        effects.push({
          label: `${mDef.label} ${d > 0 ? `+${d}` : d}%`,
          positive: mDef.tone === 'danger' ? d < 0 : d > 0,
        });
      }
    }
  }

  if (choice.moneyDelta) {
    next.money += choice.moneyDelta;
    effects.push({
      label: `${choice.moneyDelta > 0 ? '+' : ''}${fmtR(choice.moneyDelta)}`,
      positive: choice.moneyDelta > 0,
    });
  }
  if (choice.healthDelta) {
    next.stats.health = clamp100(next.stats.health + choice.healthDelta);
    effects.push({ label: `Health ${choice.healthDelta > 0 ? `+${choice.healthDelta}` : choice.healthDelta}`, positive: choice.healthDelta > 0 });
  }
  if (choice.happinessDelta) {
    next.stats.happiness = clamp100(next.stats.happiness + choice.happinessDelta);
    effects.push({ label: `Happy ${choice.happinessDelta > 0 ? `+${choice.happinessDelta}` : choice.happinessDelta}`, positive: choice.happinessDelta > 0 });
  }
  if (choice.smartsDelta) {
    next.stats.smarts = clamp100(next.stats.smarts + choice.smartsDelta);
    effects.push({ label: `Smarts ${choice.smartsDelta > 0 ? `+${choice.smartsDelta}` : choice.smartsDelta}`, positive: choice.smartsDelta > 0 });
  }
  if (choice.looksDelta) {
    next.stats.looks = clamp100(next.stats.looks + choice.looksDelta);
  }
  if (choice.streetCredDelta) {
    next.streetCred = clamp100((next.streetCred ?? 10) + choice.streetCredDelta);
    effects.push({ label: `Street ${choice.streetCredDelta > 0 ? `+${choice.streetCredDelta}` : choice.streetCredDelta}`, positive: choice.streetCredDelta > 0 });
  }
  if (choice.respectDelta) {
    next.reputation = clamp100((next.reputation ?? 50) + choice.respectDelta);
    effects.push({ label: `Rep ${choice.respectDelta > 0 ? `+${choice.respectDelta}` : choice.respectDelta}`, positive: choice.respectDelta > 0 });
  }
  if (def.category === 'Fame / Entertainment') {
    const fameGain = choice.tone === 'bad' ? 2 : 5;
    next.actorFame = clamp100((next.actorFame ?? 0) + fameGain);
    next.musicFame = clamp100((next.musicFame ?? 0) + fameGain);
  }

  // Persist memory & NPC dynamics
  const contacts = next.contacts ?? [];
  const mentor = contacts.find((c) => c.id === inst.npcIds.mentorId);
  const ally = contacts.find((c) => c.id === inst.npcIds.allyId);
  const rival = contacts.find((c) => c.id === inst.npcIds.rivalId);

  const chosenLabel = resolveStorylineTokens(choice.label, next, def);
  inst.lastChoiceSummary = chosenLabel;
  inst.stageMemoryNotes = [...(inst.stageMemoryNotes ?? []).slice(-8), chosenLabel];

  if (mentor && choice.mentorRelDelta) {
    mentor.status = clamp100(mentor.status + choice.mentorRelDelta);
    mentor.trust = clamp100((mentor.trust ?? 60) + choice.mentorRelDelta);
    mentor.loyalty = clamp100((mentor.loyalty ?? 60) + Math.round(choice.mentorRelDelta * 0.7));
    mentor.memoryNote = `Remembers you chose: "${chosenLabel}"`;
    mentor.sharedMemories = [...(mentor.sharedMemories ?? []).slice(-6), `Age ${next.age}: ${chosenLabel}`];
  }
  if (ally && choice.npcRelDelta) {
    ally.status = clamp100(ally.status + choice.npcRelDelta);
    ally.affection = clamp100((ally.affection ?? 60) + choice.npcRelDelta);
    ally.loyalty = clamp100((ally.loyalty ?? 65) + Math.round(choice.npcRelDelta * 0.8));
    ally.sharedMemories = [...(ally.sharedMemories ?? []).slice(-6), `Age ${next.age}: ${chosenLabel}`];
  }
  if (rival && choice.tone !== 'normal') {
    const rivalDelta = choice.tone === 'bad' ? 8 : -5;
    rival.resentment = clamp100((rival.resentment ?? 40) + Math.abs(rivalDelta));
    rival.status = clamp100(rival.status + (choice.tone === 'bad' ? -4 : -2));
    rival.memoryNote = `Remembers you chose: "${chosenLabel}"`;
  }

  // Clear inline choices & insert outcome directly underneath in Life Log
  entry.pendingChoice = undefined;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const resolvedOutcome = resolveStorylineTokens(choice.outcomeText, next, def);
  const effectInline = effects.length > 0 ? ` ${effects.map((e) => e.label).join(', ')}` : '';
  const outcomeEntry = {
    id: `log_sl_out_${def.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix} - ${resolvedOutcome}${effectInline}`,
    tone: (choice.tone === 'bad' ? 'bad' : choice.tone === 'milestone' ? 'milestone' : 'good') as 'normal' | 'good' | 'bad' | 'milestone',
    isStorylineThread: true,
    effects: effects.length > 0 ? effects : undefined,
  };
  next.logs.splice(idx + 1, 0, outcomeEntry);

  inst.completedChapters += 1;
  inst.lastBeatAgeMonths = next.age * 12 + (next.months ?? 0);
  next.pendingStorylineBeat = null;
  next.pendingStorylineTrigger = null;

  const isLastInStage = inst.chapterIndex >= def.acts[inst.act].chapters.length - 1;
  const isFinalStage = inst.act === 4;

  if ((isFinalStage && isLastInStage) || choice.endsWith === 'crown' || choice.endsWith === 'fall' || choice.endsWith === 'prison') {
    const endingType: 'crown' | 'fall' = choice.endsWith === 'fall' || choice.endsWith === 'prison' ? 'fall' : 'crown';
    const endingTitle = endingType === 'crown' ? def.endingCrown.title : def.endingFall.title;
    if (endingType === 'crown') {
      next.money += def.endingCrown.moneyBonus;
      next.reputation = clamp100((next.reputation ?? 50) + def.endingCrown.respectBonus);
      next.stats.happiness = clamp100(next.stats.happiness + 18);
    } else {
      next.money = Math.max(0, next.money - def.endingFall.moneyPenalty);
      next.stats.happiness = clamp100(next.stats.happiness - def.endingFall.happinessPenalty);
    }
    const completedList = [...(next.completedStorylines ?? [])];
    completedList.push({
      id: def.id,
      number: def.number,
      name: def.name,
      slotType: inst.slotType,
      category: def.category,
      endingType,
      endingTitle,
      completedAge: next.age,
    });
    next.completedStorylines = completedList;
    const achSet = new Set(next.unlockedAchievements ?? []);
    achSet.add(`storyline_${def.id}`);
    next.unlockedAchievements = Array.from(achSet);

    const remaining = threads.filter((t) => t.storylineId !== def.id);
    syncThreadsToState(next, remaining);

    next.logs.splice(idx + 2, 0, {
      id: `log_sl_end_${def.id}_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix} - ${endingType === 'crown' ? '👑' : '💥'} ${endingTitle}: ${resolveStorylineTokens(endingType === 'crown' ? def.endingCrown.summary : def.endingFall.summary, next, def)}`,
      tone: endingType === 'crown' ? 'milestone' : 'bad',
      isStorylineThread: true,
    });
  } else {
    if (isLastInStage) {
      inst.act = Math.min(4, inst.act + 1) as StorylineActNumber;
      inst.chapterIndex = 0;
    } else {
      inst.chapterIndex += 1;
    }
    syncThreadsToState(next, threads);
  }

  return next;
}

export function resolveStorylineChapterChoice<T extends StorylineHostState>(
  prev: T,
  slot: StorylineSlot,
  choiceId: string
): StorylineChoiceOutcomeResult<T> {
  const current = getCurrentChapterForSlot(prev, slot);
  if (!current) {
    return { state: prev, ok: false, finished: false, msg: 'Event not found.', effects: [] };
  }
  const next = structuredClone(prev);
  pushStorylineBeatToLog(next, current.instance, current.def);
  const lastLog = next.logs[next.logs.length - 1];
  const resolved = resolveStorylineLogChoice(next, lastLog.id, choiceId);
  return {
    state: resolved,
    ok: true,
    finished: !getAllActiveThreads(resolved).some((t) => t.storylineId === current.def.id),
    msg: lastLog.text,
    effects: [],
  };
}

export function leaveStorylineWithConsequences<T extends StorylineHostState>(
  prev: T,
  slot: StorylineSlot
): { state: T; ok: boolean; msg: string } {
  const threads = getAllActiveThreads(prev);
  const instance = threads.find((t) => t.slotType === slot);
  if (!instance) return { state: prev, ok: false, msg: 'No active life thread.' };
  const def = getStorylineById(instance.storylineId);
  if (!def) return { state: prev, ok: false, msg: 'Thread missing.' };

  const next = structuredClone(prev);
  const remaining = getAllActiveThreads(next).filter((t) => t.storylineId !== def.id);
  syncThreadsToState(next, remaining);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  next.logs.push({
    id: `log_sl_left_${def.id}_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix} - You walked away from ${def.name}. ${def.leavePenalty.resultText}`,
    tone: 'bad',
    isStorylineThread: true,
  });
  return { state: next, ok: true, msg: def.leavePenalty.resultText };
}

/**
 * Called ONCE per +5 MONTHS inside ageUpLife.
 * Silently weaves unlimited storyline threads directly into the Life Log with memory.
 * NEVER triggers fullscreen popups or quest menus.
 */
export function stepStorylinesOnAgeUp(
  next: StorylineHostState,
  allowInteractive: boolean
): void {
  if (!next.alive) return;
  // Always clear legacy popup flags from old saves
  next.pendingStorylineTrigger = null;
  next.pendingStorylineBeat = null;

  const threads = getAllActiveThreads(next);
  const nowMonths = next.age * 12 + (next.months ?? 0);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);

  // 1. Passive cash/life flow across all active threads (no popup)
  for (const inst of threads) {
    const def = getStorylineById(inst.storylineId);
    if (!def) continue;
    if (def.category === 'Crime / Underworld' && !next.prison?.inPrison && Math.random() < 0.42) {
      const sideCut = 650 + inst.act * 450;
      next.money += sideCut;
      next.logs.push({
        id: `log_sl_drip_${def.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        age: next.age,
        months: next.months ?? 0,
        text: `${agePrefix} - Street hustle cut brought in +${fmtR(sideCut)}.`,
        tone: 'good',
        isStorylineThread: true,
      });
    } else if (def.category === 'Business / Wealth' && Math.random() < 0.42) {
      const bizCut = 1200 + inst.act * 900;
      next.money += bizCut;
      next.logs.push({
        id: `log_sl_drip_${def.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        age: next.age,
        months: next.months ?? 0,
        text: `${agePrefix} - Ongoing venture returns paid +${fmtR(bizCut)}.`,
        tone: 'good',
        isStorylineThread: true,
      });
    }
  }

  syncThreadsToState(next, threads);

  if (!allowInteractive) return;

  // Avoid stacking multiple unresolved storyline choice cards in the same moment
  const hasPendingStorylineLog = next.logs.some(
    (l) => l.pendingChoice?.eventKey === 'storyline_thread'
  );
  if (hasPendingStorylineLog) return;

  // 2. Continue an active thread naturally in the Life Log (mixing with school/family/friends)
  const readyThreads = threads.filter((t) => nowMonths - t.lastBeatAgeMonths >= 5);
  if (readyThreads.length > 0 && Math.random() < 0.85) {
    const picked = readyThreads[Math.floor(Math.random() * readyThreads.length)];
    const def = getStorylineById(picked.storylineId);
    if (def) {
      pushStorylineBeatToLog(next, picked, def);
      syncThreadsToState(next, threads);
      return;
    }
  }

  // 3. Organically start a new concurrent storyline thread right in the Life Log (no slot limit)
  if (next.age >= 8 && Math.random() < 0.52) {
    const cand = evaluateStorylineTriggerCandidate(next);
    if (cand) {
      startStorylineThreadInLog(next, cand.storylineId, cand.triggerReason, true);
    }
  }
}

export interface LifestyleHeaderBarData {
  meters: { label: string; value: number; tone: 'danger' | 'warn' | 'good' | 'gold' }[];
  hasStorylineActivity: boolean;
}

/**
 * Simple top-bar stat pills only (Grit, Rep, Heat) — no quest tags, no act/chapter labels, no slot count.
 */
export function getActiveLifestyleHeaderData(host: StorylineHostState): LifestyleHeaderBarData | null {
  const threads = getAllActiveThreads(host);
  const hasStorylineActivity =
    threads.length > 0 || host.logs.some((l) => Boolean(l.isStorylineThread));

  if (threads.length === 0) {
    return hasStorylineActivity ? { meters: [], hasStorylineActivity: true } : null;
  }

  const primary = threads[threads.length - 1];
  const primaryDef = getStorylineById(primary.storylineId);
  if (!primaryDef) return null;

  const meters = primaryDef.meters.slice(0, 3).map((m) => ({
    label: `${m.label} ${primary.meters[m.key] ?? m.initial}%`,
    value: primary.meters[m.key] ?? m.initial,
    tone: m.tone,
  }));

  return {
    meters,
    hasStorylineActivity,
  };
}
