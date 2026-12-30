/**
 * Referee Career V1 — Foolproof, Exact 3-League Matchday Engine
 *
 * Leagues (EXACTLY 3 — NO Championship league):
 * 1. SAFA Regional League: R350/match, 8 decisions, NO VAR
 * 2. ABC Motsepe League:   R1,200/match, 8 decisions, NO VAR (assessor sometimes)
 * 3. Betway Premiership PSL: R18,000/match + R35,000/mo retainer, 8 decisions, VAR available
 *
 * Season length in V1: 10 matches total.
 * Cooldown: Max 2 matches per year.
 * All UI popups must use EventCardModal only.
 * 56-incident chaos & law bank with shuffled answers, NO answer hints, and live carryover.
 */

import { formatAgeLabel, formatRand, type SimState } from './mylife';
import {
  REFEREE_INCIDENT_BANK,
  type BankChoiceSpec,
  type BankIncidentTemplate,
  type ChoiceTone,
  type IncidentContext,
  type RefereeDifficultyTier,
  type RefereeIncidentCategory,
} from './refereeMatchBank';

export type { RefereeDifficultyTier, ChoiceTone, IncidentContext };

export type RefereeLeagueId = 'regional' | 'motsepe' | 'psl';

export interface RefereeLeagueDef {
  id: RefereeLeagueId;
  name: string;
  shortName: string;
  payPerMatch: number;
  monthlyRetainer: number;
  decisionsPerMatch: 8;
  hasVar: boolean;
  assessorRate: number; // 0..1 chance assessor attends
}

export const REFEREE_COURSE_COST = 1500;
export const REFEREE_SEASON_MATCHES = 10;
export const REFEREE_MAX_MATCHES_PER_YEAR = 2;

export const REFEREE_LEAGUES: Record<RefereeLeagueId, RefereeLeagueDef> = {
  regional: {
    id: 'regional',
    name: 'SAFA Regional League',
    shortName: 'Regional',
    payPerMatch: 350,
    monthlyRetainer: 0,
    decisionsPerMatch: 8,
    hasVar: false,
    assessorRate: 0.25,
  },
  motsepe: {
    id: 'motsepe',
    name: 'ABC Motsepe League',
    shortName: 'Motsepe',
    payPerMatch: 1200,
    monthlyRetainer: 0,
    decisionsPerMatch: 8,
    hasVar: false,
    assessorRate: 0.65,
  },
  psl: {
    id: 'psl',
    name: 'Betway Premiership PSL',
    shortName: 'PSL',
    payPerMatch: 18000,
    monthlyRetainer: 35000,
    decisionsPerMatch: 8,
    hasVar: true,
    assessorRate: 1.0,
  },
};

export type RefereeIncidentType = RefereeIncidentCategory;

export interface RefereeDecisionChoice {
  id: string;
  label: string;
  subtitle: string;
  tone?: ChoiceTone;
  spec?: BankChoiceSpec;
}

export interface RefereeMatchIncident {
  id: string;
  templateId: string;
  type: RefereeIncidentType;
  minute: number;
  emoji: string;
  story: string;
  isGrey?: boolean;
  isChaos?: boolean;
  choices: RefereeDecisionChoice[];
  correctChoiceId: string;
}

export type RefereeFixtureHeat = 'Low' | 'Medium' | 'NFD' | 'Derby' | 'Cup Final' | 'CAF';

export interface RefereeMatchFixture {
  id: string;
  homeTeam: string;
  awayTeam: string;
  stadium: string;
  heat: RefereeFixtureHeat;
  difficultyTier: RefereeDifficultyTier;
  pay: number;
  hasAssessor: boolean;
}

export interface RefereeActionCooldowns {
  chat_coaches: boolean;
  fitness_workout: boolean;
  watch_footage: boolean;
  laws_revision: boolean;
}

export interface RefereeSeasonHistoryItem {
  seasonNumber: number;
  league: RefereeLeagueId;
  avgRating: number;
  outcome: 'promoted' | 'stayed' | 'demoted' | 'fired' | 'top_retained';
  payEarned: number;
}

export type RefereeTacticsId = 'strict' | 'balanced' | 'let_it_flow';

export interface RefereeCareerState {
  active: boolean;
  league: RefereeLeagueId;
  seasonNumber: number;
  ratingAvg: number; // 0..10
  fitness: number; // 0..100
  accuracyPct: number; // 0..100
  hintClarity: number; // Legacy field now shown as Match Composure (0..100)
  totalDecisions: number;
  correctDecisions: number;
  matchesSeason: number; // 0..10
  matchesThisYear: number; // 0..2 cooldown
  seasonRatingsSum: number;
  seasonPayEarned: number;
  careerMatches: number;
  careerPayEarned: number;
  cardsGiven?: number;
  tactics?: RefereeTacticsId;
  lastIncidentOrder: string[];
  lastIncidentIds?: string[];
  lastResetAge: number;
  actionsDoneThisYear: RefereeActionCooldowns;
  seasonHistory: RefereeSeasonHistoryItem[];
}

export interface RefereeControversialLog {
  minute: number;
  type: RefereeIncidentType;
  choiceLabel: string;
  note: string;
  tone: ChoiceTone;
}

export interface RefereeMatchReport {
  fixture: RefereeMatchFixture;
  league: RefereeLeagueDef;
  finalScore: string;
  rating: number; // 1.0..10.0
  correctCount: number;
  totalCount: number;
  payEarned: number;
  headline: string;
  assessorComment: string;
  safaRating: string;
  fansReaction: string;
  mediaReaction: string;
  controversialCalls: RefereeControversialLog[];
  crowdAngerFinal: number;
  integrityFinal: number;
  captainSentOff: boolean;
}

export interface RefereeActiveMatch {
  fixture: RefereeMatchFixture;
  league: RefereeLeagueDef;
  incidents: RefereeMatchIncident[];
  templates: BankIncidentTemplate[];
  index: number;
  correctCount: number;
  accuracyPoints: number;
  controversy: number;
  // Live carryover state across all 8 decisions
  homeScore: number;
  awayScore: number;
  crowdAnger: number; // 0..100
  captainBooked: boolean;
  captainSentOff: boolean;
  homeCoachWarned: boolean;
  awayCoachWarned: boolean;
  integrity: number; // 0..100
  authority: number; // 0..100
  mediaHeat: number; // 0..100
  safaAdjustment: number;
  cardsIssued: number;
  controversialCalls: RefereeControversialLog[];
  phase: 'decision' | 'reaction' | 'report';
  lastReaction?: {
    correct: boolean;
    tone: ChoiceTone;
    emoji: string;
    title: string;
    text: string;
    statSummary?: string;
    secondYellowRed?: boolean;
  };
  report?: RefereeMatchReport;
}

export interface RefereeSeasonReview {
  step: 1 | 2;
  league: RefereeLeagueDef;
  avgRating: number;
  matchesPlayed: number;
  payEarned: number;
  outcome: 'promoted' | 'stayed' | 'demoted' | 'fired' | 'top_retained';
  nextLeague: RefereeLeagueId | null;
  headline: string;
  summary: string;
  nextRetainer?: number;
}

export interface RefereeEligibilityResult {
  eligible: boolean;
  reasons: string[];
  fitnessPreview: number;
}

const DEFAULT_COOLDOWNS: RefereeActionCooldowns = {
  chat_coaches: false,
  fitness_workout: false,
  watch_footage: false,
  laws_revision: false,
};

export function getPlayerFitnessPreview(sim: SimState): number {
  if (sim.refereeCareer && typeof sim.refereeCareer.fitness === 'number') {
    return sim.refereeCareer.fitness;
  }
  return Math.max(40, Math.min(100, Math.round(sim.stats.health * 0.85)));
}

export function evaluateRefereeEligibility(sim: SimState): RefereeEligibilityResult {
  const reasons: string[] = [];
  const fitness = getPlayerFitnessPreview(sim);

  if (sim.age < 18 || sim.age > 45) {
    reasons.push(`Age ${sim.age} is outside the 18–45 entry window.`);
  }
  if (sim.stats.health < 60) {
    reasons.push(`Health ${Math.round(sim.stats.health)}% (need 60%+).`);
  }
  if (fitness < 50) {
    reasons.push(`Fitness ${fitness}% (need 50%+).`);
  }
  if (sim.stats.smarts < 40) {
    reasons.push(`Smarts ${Math.round(sim.stats.smarts)}% (need 40%+).`);
  }
  if (sim.hasCriminalRecord) {
    reasons.push('Clean criminal record required.');
  }
  if (sim.money < REFEREE_COURSE_COST) {
    reasons.push(`Need ${formatRand(REFEREE_COURSE_COST)} for SAFA Referee Course.`);
  }

  return {
    eligible: reasons.length === 0,
    reasons,
    fitnessPreview: fitness,
  };
}

export function createInitialRefereeCareer(initialFitness = 65, age = 24): RefereeCareerState {
  return {
    active: true,
    league: 'regional',
    seasonNumber: 1,
    ratingAvg: 7.0,
    fitness: Math.max(50, Math.min(100, initialFitness)),
    accuracyPct: 0,
    hintClarity: 25,
    totalDecisions: 0,
    correctDecisions: 0,
    matchesSeason: 0,
    matchesThisYear: 0,
    seasonRatingsSum: 0,
    seasonPayEarned: 0,
    careerMatches: 0,
    careerPayEarned: 0,
    cardsGiven: 0,
    tactics: 'balanced',
    lastIncidentOrder: [],
    lastIncidentIds: [],
    lastResetAge: age,
    actionsDoneThisYear: { ...DEFAULT_COOLDOWNS },
    seasonHistory: [],
  };
}

export function ensureRefereeYearSync(sim: SimState): RefereeCareerState | null {
  if (!sim.refereeCareer) return null;
  const r = sim.refereeCareer;
  if (sim.age !== r.lastResetAge) {
    return {
      ...r,
      lastResetAge: sim.age,
      matchesThisYear: 0,
      actionsDoneThisYear: { ...DEFAULT_COOLDOWNS },
    };
  }
  return r;
}

export function applyForRefereeCareer(sim: SimState): { state: SimState; ok: boolean; msg: string } {
  const check = evaluateRefereeEligibility(sim);
  if (!check.eligible) {
    return {
      state: sim,
      ok: false,
      msg: `Locked: ${check.reasons.join(' ')}`,
    };
  }
  const next: SimState = structuredClone(sim);
  next.money -= REFEREE_COURSE_COST;
  const career = createInitialRefereeCareer(check.fitnessPreview, next.age);
  next.refereeCareer = career;
  next.job = {
    id: 'soccer_ref',
    title: 'Football Referee',
    sector: 'Sport',
    workplace: REFEREE_LEAGUES.regional.name,
    monthlySalary: 0,
    hoursPerWeek: 12,
    promotions: 0,
  };
  next.logs.push({
    id: `log_ref_hire_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🏁 Passed the SAFA Referee Course (-${formatRand(REFEREE_COURSE_COST)}). Appointed Football Referee in ${REFEREE_LEAGUES.regional.name} (R350/match).`,
    tone: 'milestone',
    sectionId: 'referee',
  });
  return {
    state: next,
    ok: true,
    msg: `Welcome to ${REFEREE_LEAGUES.regional.name}! You paid ${formatRand(REFEREE_COURSE_COST)} and earned your whistle.`,
  };
}

export type RefereeHubActionId = keyof RefereeActionCooldowns;

export function performRefereeHubAction(
  sim: SimState,
  actionId: RefereeHubActionId
): { state: SimState; ok: boolean; msg: string } {
  const synced = ensureRefereeYearSync(sim);
  if (!synced || !synced.active) {
    return { state: sim, ok: false, msg: 'No active referee career.' };
  }
  if (synced.actionsDoneThisYear[actionId]) {
    return { state: sim, ok: false, msg: 'Already done this year. Grow Age to repeat.' };
  }

  const next: SimState = structuredClone(sim);
  const rc: RefereeCareerState = {
    ...synced,
    actionsDoneThisYear: { ...synced.actionsDoneThisYear, [actionId]: true },
  };
  let msg = '';

  switch (actionId) {
    case 'chat_coaches':
      rc.hintClarity = Math.min(100, rc.hintClarity + 6);
      next.stats.happiness = Math.min(100, next.stats.happiness + 4);
      msg = 'Chatted with local coaches about player tendencies and dissent control. Composure +6%, Mood +4.';
      break;
    case 'fitness_workout':
      rc.fitness = Math.min(100, rc.fitness + 10);
      rc.hintClarity = Math.min(100, rc.hintClarity + 8);
      next.stats.health = Math.min(100, next.stats.health + 4);
      msg = `Completed interval sprints & Cooper test! Fitness +10% (now ${rc.fitness}%), sharper match positioning.`;
      break;
    case 'watch_footage':
      rc.hintClarity = Math.min(100, rc.hintClarity + 12);
      next.stats.smarts = Math.min(100, next.stats.smarts + 2);
      msg = 'Studied match footage & offside angles. Match composure +12%, Smarts +2.';
      break;
    case 'laws_revision':
      rc.hintClarity = Math.min(100, rc.hintClarity + 10);
      next.stats.smarts = Math.min(100, next.stats.smarts + 3);
      msg = 'Revised IFAB Laws of the Game (handball, advantage & red cards). Law mastery +10%, Smarts +3.';
      break;
  }

  next.refereeCareer = rc;
  next.logs.push({
    id: `log_ref_act_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🏁 ${msg}`,
    tone: 'good',
    sectionId: 'referee',
  });
  return { state: next, ok: true, msg };
}

export function setRefereeTactics(
  sim: SimState,
  tactics: RefereeTacticsId
): { state: SimState; msg: string } {
  const synced = ensureRefereeYearSync(sim) ?? createInitialRefereeCareer(65, sim.age);
  const next: SimState = structuredClone(sim);
  next.refereeCareer = { ...synced, tactics };
  const label =
    tactics === 'strict'
      ? 'Strict (zero tolerance)'
      : tactics === 'let_it_flow'
      ? 'Let It Flow (advantage-first)'
      : 'Balanced (by the book)';
  return { state: next, msg: `Referee Tactics set to ${label}.` };
}

const TEAMS_BY_LEAGUE: Record<RefereeLeagueId, string[]> = {
  regional: [
    'Mamelodi Young Stars',
    'Soweto Cosmos XI',
    'Tembisa United',
    'Soshanguve Callies',
    'Daveyton Eagles',
    'Alex Black Aces',
    'Atteridgeville FC',
    'Lenasia Rovers',
  ],
  motsepe: [
    'Pretoria Callies FC',
    'Tshakhuma Stars',
    'Jomo Cosmos',
    'Upington City',
    'Milford United',
    'Kruger Rovers',
    'Venda Academy',
    'Casric Stars',
  ],
  psl: [
    'Kaizer Chiefs',
    'Orlando Pirates',
    'Mamelodi Sundowns',
    'SuperSport United',
    'Stellenbosch FC',
    'Sekhukhune United',
    'Cape Town City',
    'AmaZulu FC',
  ],
};

const STADIUMS_BY_LEAGUE: Record<RefereeLeagueId, string[]> = {
  regional: ['HM Pitje Fields', 'Meadowlands Pitch B', 'Alex Stadium', 'Makhulong Turf'],
  motsepe: ['Lucas Moripe Outer', 'Dobsonville Stadium', 'Sugar Ray Xulu', 'Thohoyandou Stadium'],
  psl: ['FNB Stadium', 'Orlando Stadium', 'Loftus Versfeld', 'Moses Mabhida'],
};

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function resolveFixtureTier(leagueId: RefereeLeagueId, heat: RefereeFixtureHeat): RefereeDifficultyTier {
  if (heat === 'Derby' || heat === 'Cup Final' || heat === 'CAF') return 'chaos_max';
  if (leagueId === 'psl') return 'psl';
  if (heat === 'NFD' || leagueId === 'motsepe') return 'nfd';
  return 'beginner';
}

export function generateRefereeFixtures(leagueId: RefereeLeagueId): RefereeMatchFixture[] {
  const def = REFEREE_LEAGUES[leagueId];
  const teams = shuffle(TEAMS_BY_LEAGUE[leagueId]);
  const stadiums = shuffle(STADIUMS_BY_LEAGUE[leagueId]);
  const heats: RefereeFixtureHeat[] =
    leagueId === 'psl'
      ? ['Medium', 'Derby', 'Cup Final', 'CAF']
      : leagueId === 'motsepe'
      ? ['Low', 'NFD', 'NFD', 'Cup Final']
      : ['Low', 'Medium', 'Medium', 'Derby'];

  return [0, 1, 2, 3].map((idx) => {
    const heat = heats[idx];
    const isSoweto =
      leagueId === 'psl' &&
      ((teams[idx * 2] === 'Kaizer Chiefs' && teams[idx * 2 + 1] === 'Orlando Pirates') ||
        (teams[idx * 2] === 'Orlando Pirates' && teams[idx * 2 + 1] === 'Kaizer Chiefs'));
    const finalHeat: RefereeFixtureHeat = isSoweto ? 'Derby' : heat;
    return {
      id: `fix_${leagueId}_${Date.now()}_${idx}`,
      homeTeam: teams[idx * 2],
      awayTeam: teams[idx * 2 + 1],
      stadium: isSoweto ? 'FNB Stadium' : stadiums[idx % stadiums.length],
      heat: finalHeat,
      difficultyTier: resolveFixtureTier(leagueId, finalHeat),
      pay: def.payPerMatch,
      hasAssessor: Math.random() < def.assessorRate,
    };
  });
}

const MATCH_MINUTES_8 = [8, 21, 33, 45, 56, 68, 78, 89];

function getBestChoiceId(tpl: BankIncidentTemplate): string {
  if (tpl.correctChoiceId) return tpl.correctChoiceId;
  const best = [...tpl.choices].sort((a, b) => b.accuracyCredit - a.accuracyCredit)[0];
  return best?.id ?? tpl.choices[0].id;
}

function buildContext(match: {
  fixture: RefereeMatchFixture;
  homeScore: number;
  awayScore: number;
  crowdAnger: number;
  captainBooked: boolean;
  captainSentOff: boolean;
  homeCoachWarned: boolean;
  awayCoachWarned: boolean;
}, minute: number): IncidentContext {
  return {
    homeTeam: match.fixture.homeTeam,
    awayTeam: match.fixture.awayTeam,
    stadium: match.fixture.stadium,
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    minute,
    crowdAnger: match.crowdAnger,
    captainBooked: match.captainBooked,
    captainSentOff: match.captainSentOff,
    homeCoachWarned: match.homeCoachWarned,
    awayCoachWarned: match.awayCoachWarned,
    tier: match.fixture.difficultyTier,
  };
}

function buildIncidentFromTemplate(
  tpl: BankIncidentTemplate,
  idx: number,
  minute: number,
  ctx: IncidentContext
): RefereeMatchIncident {
  // Shuffle choices EVERY time so the best option is NEVER always index 0!
  const shuffledChoices: RefereeDecisionChoice[] = shuffle(tpl.choices).map((c) => ({
    id: c.id,
    label: c.label,
    subtitle: c.subtitle,
    tone: c.tone,
    spec: c,
  }));

  return {
    id: `inc_${idx}_${tpl.id}`,
    templateId: tpl.id,
    type: tpl.type,
    minute,
    emoji: tpl.emoji,
    story: tpl.story(ctx),
    isGrey: tpl.isGrey,
    isChaos: tpl.isChaos,
    choices: shuffledChoices,
    correctChoiceId: getBestChoiceId(tpl),
  };
}

function pickEightTemplates(
  career: RefereeCareerState,
  fixture: RefereeMatchFixture,
  league: RefereeLeagueDef
): BankIncidentTemplate[] {
  const tier = fixture.difficultyTier;
  const prevIds = new Set(career.lastIncidentIds ?? []);

  // Filter bank strictly for VAR capability and tier suitability
  const tierAllowed = REFEREE_INCIDENT_BANK.filter((tpl) => {
    if (tpl.requiresVar && !league.hasVar) return false;
    return tpl.tiers.includes(tier);
  });

  // Prefer fresh incidents not seen in the immediately preceding match
  const fresh = tierAllowed.filter((tpl) => !prevIds.has(tpl.id));
  const fallback = tierAllowed.filter((tpl) => prevIds.has(tpl.id));

  // Ensure appropriate chaos mix per difficulty tier while keeping 8 unique incidents
  const chaosTarget =
    tier === 'chaos_max' ? 4 : tier === 'psl' ? 3 : tier === 'nfd' ? 2 : 1;

  const freshChaos = shuffle(fresh.filter((t) => t.isChaos));
  const freshNormal = shuffle(fresh.filter((t) => !t.isChaos));

  const chosen: BankIncidentTemplate[] = [];
  const usedIds = new Set<string>();

  const pushUnique = (tpl: BankIncidentTemplate | undefined) => {
    if (!tpl || usedIds.has(tpl.id) || chosen.length >= 8) return;
    chosen.push(tpl);
    usedIds.add(tpl.id);
  };

  // Pick chaos quota first
  for (const t of freshChaos) {
    if (chosen.filter((x) => x.isChaos).length >= chaosTarget) break;
    pushUnique(t);
  }
  // Fill remaining from fresh normal, then remaining fresh chaos, then fallback
  for (const t of freshNormal) pushUnique(t);
  for (const t of freshChaos) pushUnique(t);
  for (const t of shuffle(fallback)) pushUnique(t);
  for (const t of shuffle(REFEREE_INCIDENT_BANK.filter((x) => !x.requiresVar || league.hasVar))) {
    pushUnique(t);
  }

  // Order into logical chronological slots so halftime/late incidents land at realistic minutes
  const slotWeight = (t: BankIncidentTemplate): number => {
    if (t.fixedMinute === 45 || t.preferredSlot === 'halftime') return 3;
    if (t.preferredSlot === 'early') return 0;
    if (t.preferredSlot === 'mid') return 2;
    if (t.fixedMinute === 78) return 6;
    if (t.fixedMinute === 89 || t.preferredSlot === 'late') return 7;
    return 4;
  };

  const ordered = shuffle(chosen).sort((a, b) => slotWeight(a) - slotWeight(b));
  // Guarantee different signature from previous match
  const prevSig = career.lastIncidentOrder.join('|');
  if (ordered.length > 1 && ordered.map((x) => x.id).join('|') === prevSig) {
    return [...ordered.slice(1), ordered[0]];
  }
  return ordered.slice(0, 8);
}

function assignChronologicalMinutes(templates: BankIncidentTemplate[]): number[] {
  const base = [...MATCH_MINUTES_8];
  const mins: number[] = [];
  for (let i = 0; i < templates.length; i++) {
    const tpl = templates[i];
    let candidate = base[i] ?? Math.min(92, (mins[i - 1] ?? 10) + 10);
    if (tpl.fixedMinute !== undefined) {
      // Respect fixedMinute only if it preserves strict ascending order
      const prevMin = i > 0 ? mins[i - 1] : 0;
      const remainingSlots = templates.length - 1 - i;
      if (tpl.fixedMinute > prevMin && tpl.fixedMinute + remainingSlots <= 94) {
        candidate = tpl.fixedMinute;
      }
    }
    if (i > 0 && candidate <= mins[i - 1]) {
      candidate = Math.min(95, mins[i - 1] + 4);
    }
    mins.push(candidate);
  }
  return mins;
}

export function startRefereeMatch(
  career: RefereeCareerState,
  fixture: RefereeMatchFixture
): RefereeActiveMatch {
  const league = REFEREE_LEAGUES[career.league];
  const templates = pickEightTemplates(career, fixture, league);
  const minutes = assignChronologicalMinutes(templates);

  const initHome = fixture.difficultyTier === 'chaos_max' ? 1 : 0;
  const initAway = fixture.difficultyTier === 'chaos_max' ? 1 : 0;
  const initCrowdAnger =
    fixture.difficultyTier === 'chaos_max'
      ? 25
      : fixture.difficultyTier === 'psl'
      ? 15
      : fixture.difficultyTier === 'nfd'
      ? 10
      : 5;

  const baseState = {
    fixture,
    homeScore: initHome,
    awayScore: initAway,
    crowdAnger: initCrowdAnger,
    captainBooked: false,
    captainSentOff: false,
    homeCoachWarned: false,
    awayCoachWarned: false,
  };

  const incidents: RefereeMatchIncident[] = templates.map((tpl, idx) =>
    buildIncidentFromTemplate(tpl, idx, minutes[idx], buildContext(baseState, minutes[idx]))
  );

  return {
    fixture,
    league,
    incidents,
    templates,
    index: 0,
    correctCount: 0,
    accuracyPoints: 0,
    controversy: 0,
    homeScore: initHome,
    awayScore: initAway,
    crowdAnger: initCrowdAnger,
    captainBooked: false,
    captainSentOff: false,
    homeCoachWarned: false,
    awayCoachWarned: false,
    integrity: 70,
    authority: 65,
    mediaHeat: fixture.difficultyTier === 'chaos_max' ? 28 : fixture.difficultyTier === 'psl' ? 18 : 8,
    safaAdjustment: 0,
    cardsIssued: 0,
    controversialCalls: [],
    phase: 'decision',
  };
}

export function submitMatchDecision(
  match: RefereeActiveMatch,
  choiceId: string
): RefereeActiveMatch {
  const inc = match.incidents[match.index];
  if (!inc) return match;

  const pickedChoice = inc.choices.find((c) => c.id === choiceId) ?? inc.choices[0];
  const spec = pickedChoice.spec;

  const isCleanBest = choiceId === inc.correctChoiceId || (spec ? spec.accuracyCredit >= 0.95 : false);
  const credit = spec ? spec.accuracyCredit : isCleanBest ? 1 : 0;
  const tone: ChoiceTone = spec ? spec.tone : isCleanBest ? 'good' : 'bad';

  let nextHomeScore = match.homeScore + (spec?.homeGoalDelta ?? 0);
  let nextAwayScore = match.awayScore + (spec?.awayGoalDelta ?? 0);
  let nextCrowdAnger = match.crowdAnger + (spec?.crowdAngerDelta ?? 0);
  let nextIntegrity = Math.max(0, Math.min(100, match.integrity + (spec?.integrityDelta ?? 0)));
  let nextAuthority = Math.max(0, Math.min(100, match.authority + (spec?.authorityDelta ?? 0)));
  let nextMediaHeat = Math.max(0, Math.min(100, match.mediaHeat + (spec?.mediaHeatDelta ?? 0)));
  let nextSafaAdj = match.safaAdjustment + (spec?.safaDelta ?? 0);
  let nextControversy = match.controversy + (spec?.controversyDelta ?? (isCleanBest ? 0 : 1));
  let nextCards = match.cardsIssued;
  let nextCaptainBooked = match.captainBooked;
  let nextCaptainSentOff = match.captainSentOff;
  let nextHomeCoachWarned = match.homeCoachWarned || Boolean(spec?.warnsHomeCoach);
  let nextAwayCoachWarned = match.awayCoachWarned || Boolean(spec?.warnsAwayCoach);

  let reactionTitle = spec?.reactionTitle ?? (isCleanBest ? 'Spot-On Call!' : 'Controversial Call!');
  let reactionText = spec?.reactionText ?? '';
  let statSummary = spec?.statSummary;
  let secondYellowRed = false;

  // Carryover 1: Early angry crowd escalates later hostile reactions!
  if (match.crowdAnger >= 45 && (spec?.crowdAngerDelta ?? 0) > 0) {
    nextCrowdAnger += 8;
    reactionText += ' Because the stands were already furious from earlier calls, jeers and objects intensify!';
  }

  // Carryover 2: Booking the captain again triggers SECOND YELLOW = RED DRAMA!
  if (spec?.booksCaptain) {
    nextCards += 1;
    if (match.captainBooked && !match.captainSentOff) {
      nextCaptainSentOff = true;
      secondYellowRed = true;
      nextCrowdAnger += 14;
      nextMediaHeat = Math.min(100, nextMediaHeat + 16);
      reactionTitle = 'SECOND YELLOW = RED CARD!';
      reactionText = `The ${match.fixture.homeTeam} captain was already on a yellow from earlier — you flash a SECOND YELLOW followed by RED! The stadium explodes as teammates haul him down the tunnel!`;
      statSummary = `${statSummary ? `${statSummary} · ` : ''}Captain Sent Off (2nd Yellow)`;
    } else {
      nextCaptainBooked = true;
    }
  }
  if (spec?.sendsOffCaptain) {
    nextCaptainBooked = true;
    nextCaptainSentOff = true;
    nextCards += 1;
  }
  if (/yellow|red|book|caution|card/i.test(pickedChoice.label) && !spec?.booksCaptain && !spec?.sendsOffCaptain) {
    nextCards += 1;
  }

  nextCrowdAnger = Math.max(0, Math.min(100, nextCrowdAnger));
  nextHomeScore = Math.max(0, nextHomeScore);
  nextAwayScore = Math.max(0, nextAwayScore);

  const nextControversial = [...match.controversialCalls];
  if (spec?.isControversial || tone === 'bad' || secondYellowRed) {
    nextControversial.push({
      minute: inc.minute,
      type: inc.type,
      choiceLabel: pickedChoice.label,
      note:
        secondYellowRed
          ? `Second yellow card dismissed the ${match.fixture.homeTeam} captain after earlier caution.`
          : spec?.reportNote ?? `Contentious decision during ${inc.type}.`,
      tone: secondYellowRed && tone === 'good' ? 'grey' : tone,
    });
  }

  return {
    ...match,
    correctCount: match.correctCount + (isCleanBest ? 1 : 0),
    accuracyPoints: Number((match.accuracyPoints + credit).toFixed(2)),
    controversy: nextControversy,
    homeScore: nextHomeScore,
    awayScore: nextAwayScore,
    crowdAnger: nextCrowdAnger,
    captainBooked: nextCaptainBooked,
    captainSentOff: nextCaptainSentOff,
    homeCoachWarned: nextHomeCoachWarned,
    awayCoachWarned: nextAwayCoachWarned,
    integrity: nextIntegrity,
    authority: nextAuthority,
    mediaHeat: nextMediaHeat,
    safaAdjustment: Number(nextSafaAdj.toFixed(2)),
    cardsIssued: nextCards,
    controversialCalls: nextControversial,
    phase: 'reaction',
    lastReaction: {
      correct: tone === 'good',
      tone,
      emoji: secondYellowRed ? '🟥' : tone === 'good' ? '✅' : tone === 'grey' ? '⚖️' : '😡',
      title: reactionTitle,
      text: reactionText,
      statSummary,
      secondYellowRed,
    },
  };
}

export function advanceRefereeMatchAfterReaction(match: RefereeActiveMatch): RefereeActiveMatch {
  const nextIdx = match.index + 1;
  if (nextIdx < match.incidents.length) {
    // Re-render next incident story with LIVE carryover state (score, crowd anger, booked captain!)
    const nextInc = match.incidents[nextIdx];
    const nextTpl = match.templates[nextIdx];
    const updatedIncidents = [...match.incidents];
    if (nextTpl) {
      const ctx = buildContext(match, nextInc.minute);
      updatedIncidents[nextIdx] = {
        ...nextInc,
        story: nextTpl.story(ctx),
      };
    }

    return {
      ...match,
      incidents: updatedIncidents,
      index: nextIdx,
      phase: 'decision',
      lastReaction: undefined,
    };
  }

  // Build rich Match Report with SAFA rating, Fans reaction, Media reaction & Controversial calls
  const total = match.incidents.length;
  const acc = total > 0 ? match.accuracyPoints / total : 0;
  const rawRating = 4.0 + acc * 5.2 + match.safaAdjustment * 0.25 - match.controversy * 0.14;
  const rating = Number(Math.max(3.2, Math.min(9.8, rawRating)).toFixed(1));

  const headline =
    rating >= 8.5
      ? 'Masterclass in the Cauldron!'
      : rating >= 7.2
      ? 'Strong, Composed Officiating'
      : rating >= 6.0
      ? 'Mixed Night Under Heavy Fire'
      : 'Ref Under Siege After Flashpoints!';

  const assessorComment =
    rating >= 8.0
      ? 'Promotion-grade composure, brave law application, and sharp authority throughout.'
      : rating >= 6.5
      ? 'Solid control overall; tighten consistency on key grey moments and box calls.'
      : 'Too many controversial errors and lost grip during high-pressure spells.';

  const safaRating =
    rating >= 8.5
      ? `${rating.toFixed(1)}/10 — Elite SAFA Panel Standard`
      : rating >= 7.2
      ? `${rating.toFixed(1)}/10 — Pass (Above Benchmark)`
      : rating >= 6.5
      ? `${rating.toFixed(1)}/10 — Borderline Review`
      : `${rating.toFixed(1)}/10 — Below Standard (Hearing Risk)`;

  const fansReaction =
    match.crowdAnger >= 70
      ? `Explosive! ${match.fixture.stadium} fans booed you off toward the tunnel and trended hashtags all night.`
      : match.crowdAnger >= 40
      ? `Restless & divided. Supporters argued loudly outside the gates over your big flashpoint calls.`
      : `Respectful applause. Both sets of fans felt they got a fair shake tonight.`;

  const mediaReaction =
    match.controversialCalls.length >= 3 || match.mediaHeat >= 65
      ? `Front-page storm! Radio call-in shows and pundits replay your ${match.controversialCalls.length} flashpoint(s) non-stop.`
      : match.controversialCalls.length >= 1
      ? `Balanced headlines. Analysts praise your backbone while debating ${match.controversialCalls.length} close call(s).`
      : `Glowing reviews! Broadcasters hail a rare calm, accurate big-match performance.`;

  return {
    ...match,
    phase: 'report',
    report: {
      fixture: match.fixture,
      league: match.league,
      finalScore: `${match.fixture.homeTeam} ${match.homeScore}–${match.awayScore} ${match.fixture.awayTeam}`,
      rating,
      correctCount: match.correctCount,
      totalCount: total,
      payEarned: match.fixture.pay,
      headline,
      assessorComment,
      safaRating,
      fansReaction,
      mediaReaction,
      controversialCalls: match.controversialCalls,
      crowdAngerFinal: match.crowdAnger,
      integrityFinal: match.integrity,
      captainSentOff: match.captainSentOff,
    },
  };
}

export function finalizeRefereeMatch(
  sim: SimState,
  match: RefereeActiveMatch
): { state: SimState; seasonReview: RefereeSeasonReview | null; msg: string } {
  const report = match.report;
  if (!report) return { state: sim, seasonReview: null, msg: 'Match incomplete.' };

  const synced = ensureRefereeYearSync(sim) ?? createInitialRefereeCareer(65, sim.age);
  const next: SimState = structuredClone(sim);
  const totalDec = synced.totalDecisions + report.totalCount;
  const correctDec = synced.correctDecisions + report.correctCount;
  const matchesSeason = synced.matchesSeason + 1;
  const seasonRatingsSum = Number((synced.seasonRatingsSum + report.rating).toFixed(2));
  const avgRating = Number((seasonRatingsSum / matchesSeason).toFixed(1));

  const updatedCareer: RefereeCareerState = {
    ...synced,
    totalDecisions: totalDec,
    correctDecisions: correctDec,
    accuracyPct: totalDec > 0 ? Math.round((correctDec / totalDec) * 100) : 0,
    matchesSeason,
    matchesThisYear: synced.matchesThisYear + 1,
    seasonRatingsSum,
    ratingAvg: avgRating,
    seasonPayEarned: synced.seasonPayEarned + report.payEarned,
    careerMatches: synced.careerMatches + 1,
    careerPayEarned: synced.careerPayEarned + report.payEarned,
    cardsGiven: (synced.cardsGiven ?? 0) + match.cardsIssued,
    lastIncidentOrder: match.incidents.map((i) => i.templateId),
    lastIncidentIds: match.incidents.map((i) => i.templateId),
    fitness: Math.max(
      25,
      synced.fitness - (report.fixture.difficultyTier === 'chaos_max' ? 7 : report.fixture.heat === 'Derby' ? 6 : 4)
    ),
  };

  next.money += report.payEarned;
  next.refereeCareer = updatedCareer;
  const msg = `${report.finalScore} · Rating ${report.rating.toFixed(1)}/10 · ${report.correctCount}/${report.totalCount} clean · +${formatRand(report.payEarned)}`;
  next.logs.push({
    id: `log_ref_match_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🏁 [${report.league.shortName}] ${msg} — ${report.headline}`,
    tone: report.rating >= 7.5 ? 'milestone' : report.rating < 6.0 ? 'bad' : 'normal',
    sectionId: 'referee',
  });

  // Trigger Season Review automatically after 10th match!
  let seasonReview: RefereeSeasonReview | null = null;
  if (matchesSeason >= REFEREE_SEASON_MATCHES) {
    const curLeague = updatedCareer.league;
    let outcome: RefereeSeasonReview['outcome'] = 'stayed';
    let nextLeague: RefereeLeagueId | null = curLeague;
    let headline = 'Season Complete — Retained';
    let summary = `Average rating ${avgRating.toFixed(1)}/10 keeps you in ${REFEREE_LEAGUES[curLeague].name}. New season starts at 0/10.`;
    let nextRetainer: number | undefined;

    if (avgRating >= 8.0) {
      if (curLeague === 'regional') {
        outcome = 'promoted';
        nextLeague = 'motsepe';
        headline = 'PROMOTED to ABC Motsepe League!';
        summary = `Superb ${avgRating.toFixed(1)}/10 average! Pay jumps to R1,200/match with tougher NFD-level chaos & mind games.`;
      } else if (curLeague === 'motsepe') {
        outcome = 'promoted';
        nextLeague = 'psl';
        nextRetainer = REFEREE_LEAGUES.psl.monthlyRetainer;
        headline = 'PROMOTED to Betway Premiership PSL!';
        summary = `Elite ${avgRating.toFixed(1)}/10 average! You earned R18,000/match + R35,000/mo retainer with live VAR pressure!`;
      } else {
        outcome = 'top_retained';
        nextLeague = 'psl';
        nextRetainer = 40000;
        headline = 'Top PSL Referee of the Season!';
        summary = `Dominant ${avgRating.toFixed(1)}/10 average! Big-match derby assignments & R40,000/mo retainer bonus secured.`;
      }
    } else if (avgRating < 6.5) {
      if (curLeague === 'psl') {
        outcome = 'demoted';
        nextLeague = 'motsepe';
        headline = 'Demoted to ABC Motsepe League';
        summary = `Average ${avgRating.toFixed(1)}/10 fell below 6.5. Rebuilding in ABC Motsepe League (R1,200/match).`;
      } else if (curLeague === 'motsepe') {
        outcome = 'demoted';
        nextLeague = 'regional';
        headline = 'Demoted to SAFA Regional League';
        summary = `Average ${avgRating.toFixed(1)}/10 fell below 6.5. Back to Regional League (R350/match).`;
      } else {
        outcome = 'fired';
        nextLeague = null;
        headline = 'Released by SAFA';
        summary = `Average ${avgRating.toFixed(1)}/10 fell below the 6.5 Regional standard. Your whistle has been revoked.`;
      }
    }

    seasonReview = {
      step: 1,
      league: REFEREE_LEAGUES[curLeague],
      avgRating,
      matchesPlayed: matchesSeason,
      payEarned: updatedCareer.seasonPayEarned,
      outcome,
      nextLeague,
      headline,
      summary,
      nextRetainer,
    };
  }

  return { state: next, seasonReview, msg };
}

export function applyRefereeSeasonReview(
  sim: SimState,
  review: RefereeSeasonReview
): SimState {
  const next: SimState = structuredClone(sim);
  const rc = next.refereeCareer;
  if (!rc) return next;

  rc.seasonHistory = [
    {
      seasonNumber: rc.seasonNumber,
      league: rc.league,
      avgRating: review.avgRating,
      outcome: review.outcome,
      payEarned: review.payEarned,
    },
    ...rc.seasonHistory,
  ];

  if (review.outcome === 'fired' || !review.nextLeague) {
    rc.active = false;
    next.job = null;
    next.logs.push({
      id: `log_ref_fired_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${formatAgeLabel(next.age, next.months)}: 🏁 Season ${rc.seasonNumber} Review — ${review.headline} (Avg ${review.avgRating.toFixed(1)}/10).`,
      tone: 'bad',
    });
    return next;
  }

  rc.league = review.nextLeague;
  rc.seasonNumber += 1;
  rc.matchesSeason = 0;
  rc.seasonRatingsSum = 0;
  rc.seasonPayEarned = 0;
  rc.ratingAvg = review.avgRating;

  const newLeagueDef = REFEREE_LEAGUES[review.nextLeague];
  next.job = {
    id: 'soccer_ref',
    title: 'Football Referee',
    sector: 'Sport',
    workplace: newLeagueDef.name,
    monthlySalary: review.nextRetainer ?? newLeagueDef.monthlyRetainer,
    hoursPerWeek: 12,
    promotions: review.outcome === 'promoted' ? (next.job?.promotions ?? 0) + 1 : next.job?.promotions ?? 0,
  };

  next.logs.push({
    id: `log_ref_srev_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🏁 Season Review — ${review.headline} (Avg ${review.avgRating.toFixed(1)}/10).`,
    tone: review.outcome === 'demoted' ? 'bad' : 'milestone',
    sectionId: 'referee',
  });
  return next;
}
