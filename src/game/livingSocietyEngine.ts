import type { EffectBadge, Gender, LogItem, RaceBackground, SimState, SocialPerson } from './mylife';
import { formatAgeLabel } from './simEvents';
import { LIVING_SOCIETY_PART_1 } from './livingSocietyCatalogPart1';
import { LIVING_SOCIETY_PART_2 } from './livingSocietyCatalogPart2';
import { LIVING_SOCIETY_PART_3 } from './livingSocietyCatalogPart3';
import {
  EligibilityResult,
  LivingSocietyState,
  NpcMemoryEntry,
  PetEntity,
  SOCIETY_CATEGORIES,
  SocietyActionDef,
  SocietyCategoryId,
  SocietyNpcProfile,
  SocietyOutcomeTemplate,
  SocietyPrereqKey,
} from './livingSocietyTypes';
import {
  checkEventEligibility,
  getSocietyActionEligibilityTags,
} from './eventEligibility';

export const LIVING_SOCIETY_CATALOG: SocietyActionDef[] = [
  ...LIVING_SOCIETY_PART_1,
  ...LIVING_SOCIETY_PART_2,
  ...LIVING_SOCIETY_PART_3,
];

export const LIVING_SOCIETY_BY_ID: Record<string, SocietyActionDef> = LIVING_SOCIETY_CATALOG.reduce<
  Record<string, SocietyActionDef>
>((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

export const LIVING_SOCIETY_BY_CODE: Record<string, SocietyActionDef> = LIVING_SOCIETY_CATALOG.reduce<
  Record<string, SocietyActionDef>
>((acc, item) => {
  acc[item.code] = item;
  return acc;
}, {});

export function getActionsByCategory(category: SocietyCategoryId): SocietyActionDef[] {
  return LIVING_SOCIETY_CATALOG.filter((a) => a.category === category);
}

const clampStat = (n: number): number => Math.max(0, Math.min(100, Math.round(n)));

const fmtZar = (amount: number): string => {
  const abs = Math.abs(Math.round(amount));
  const formatted = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return amount < 0 ? `-R${formatted}` : `R${formatted}`;
};

// Seeded Mulberry32 deterministic PRNG
export function hashSeed(input: string | number): number {
  const str = String(input);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seededFloatFrom(seed: number, step: number): number {
  let a = (seed + Math.imul(step + 1, 0x6d2b79f5)) >>> 0;
  a = Math.imul(a ^ (a >>> 15), a | 1);
  a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
  return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
}

function nextSeededUnit(society: LivingSocietyState): number {
  const val = seededFloatFrom(society.rngSeed, society.rngStep);
  society.rngStep += 1;
  return val;
}

const SA_CITIES = [
  'Pretoria', 'Soweto', 'Johannesburg', 'Sandton', 'Cape Town', 'Durban',
  'Gqeberha', 'Polokwane', 'Bloemfontein', 'Nelspruit', 'Mamelodi', 'Khayelitsha',
];

const NPC_OCCUPATIONS = [
  'Nurse', 'Software Developer', 'Taxi Marshal', 'Primary Teacher', 'Accountant',
  'Electrician', 'Retail Supervisor', 'Chef', 'SAPS Constable', 'Graphic Designer',
  'Pharmacist', 'Mechanic', 'Journalist', 'University Tutor',
];

const NPC_INTERESTS = [
  'PSL Football', 'Amapiano Production', 'Hiking Table Mountain', 'Sunday Braais',
  'Community Stokvels', 'Mobile Apps', 'Chess', 'Gardening', 'Gospel Choir', 'Photography',
];

const NPC_GOALS = [
  'Save for a family home', 'Finish a qualification', 'Start a small side business',
  'Run the Comrades Marathon', 'Pay off vehicle finance', 'Organise a neighbourhood garden',
];

const SA_FIRST_NAMES_F = [
  'Palesa', 'Nomsa', 'Ayanda', 'Tumi', 'Boitumelo', 'Zinhle', 'Lindiwe', 'Mpho', 'Kagiso', 'Anelisa',
];
const SA_FIRST_NAMES_M = [
  'Siphelele', 'Kagiso', 'Sibusiso', 'Thabiso', 'Lehlohonolo', 'Jabu', 'Nkosinathi', 'Ruan', 'Dumisani', 'Neo',
];
const SA_SURNAMES = [
  'Ncube', 'Zulu', 'Mabena', 'Khumalo', 'Mokgadi', 'Maseko', 'Vilakazi', 'Ndlovu', 'Pieterse', 'Sithole',
];

export function createDefaultLivingSocietyState(seedInput: string | number = 202609): LivingSocietyState {
  return {
    rngSeed: hashSeed(seedInput),
    rngStep: 0,
    turnCount: 0,
    cooldowns: {},
    executionCounts: {},
    flags: {},
    counters: {
      stokvelBalance: 0,
      savingsGoalZar: 0,
      retirementFundZar: 0,
      childEduSavingsZar: 0,
      loanBalanceZar: 0,
      cropsPlanted: 0,
      languagesLearned: 0,
      volunteerHours: 0,
    },
    pets: [],
    gambling: {
      selfExcluded: false,
      cooldownUntilTurn: 0,
      spendingLimitZar: 500,
      spentThisTurnZar: 0,
      sessionTimeLimitMins: 60,
      spentMinutesThisTurn: 0,
      netVirtualGains: 0,
      netVirtualLosses: 0,
      completedRiskTutorial: false,
      history: [],
    },
    npcProfiles: {},
    recentActionIds: [],
  };
}

export function ensureLivingSocietyState(sim: SimState): LivingSocietyState {
  const base = createDefaultLivingSocietyState(sim.id || sim.name || 202609);
  const existing = sim.societyState;
  if (!existing) return base;
  return {
    ...base,
    ...existing,
    cooldowns: { ...(existing.cooldowns ?? {}) },
    executionCounts: { ...(existing.executionCounts ?? {}) },
    flags: { ...(existing.flags ?? {}) },
    counters: { ...base.counters, ...(existing.counters ?? {}) },
    pets: Array.isArray(existing.pets) ? existing.pets.map((p) => ({ ...p })) : [],
    gambling: {
      ...base.gambling,
      ...(existing.gambling ?? {}),
      history: Array.isArray(existing.gambling?.history) ? [...existing.gambling.history] : [],
    },
    npcProfiles: existing.npcProfiles ? { ...existing.npcProfiles } : {},
    recentActionIds: Array.isArray(existing.recentActionIds) ? [...existing.recentActionIds] : [],
  };
}

export function ensureNpcProfile(
  society: LivingSocietyState,
  contact: SocialPerson
): SocietyNpcProfile {
  const existing = society.npcProfiles[contact.id];
  if (existing) return existing;

  const h = hashSeed(contact.id + contact.name);
  const profile: SocietyNpcProfile = {
    contactId: contact.id,
    hometown: SA_CITIES[h % SA_CITIES.length],
    occupation:
      contact.jobTitle ||
      (contact.group === 'Kids' ? 'Learner / Youth' : NPC_OCCUPATIONS[(h >>> 3) % NPC_OCCUPATIONS.length]),
    interest: NPC_INTERESTS[(h >>> 6) % NPC_INTERESTS.length],
    personalGoal: NPC_GOALS[(h >>> 9) % NPC_GOALS.length],
    debtOwedToPlayer: 0,
    debtPlayerOwes: 0,
    lastInteractionTurn: society.turnCount,
    memories: [],
  };
  society.npcProfiles[contact.id] = profile;
  return profile;
}

export function getEligibleTargetsForAction(
  sim: SimState,
  action: SocietyActionDef
): SocialPerson[] {
  const contacts = (sim.contacts ?? []).filter((c) => c.alive !== false);
  switch (action.targetType) {
    case 'parent':
      return contacts.filter((c) => c.group === 'Parents');
    case 'sibling':
      return contacts.filter((c) => c.group === 'Siblings');
    case 'relative':
      return contacts.filter(
        (c) => c.group === 'Parents' || c.group === 'Siblings' || c.group === 'Extended'
      );
    case 'friend':
      return contacts.filter((c) => c.group === 'Friends');
    case 'partner':
    case 'spouse':
      return contacts.filter((c) => c.group === 'Partner');
    case 'child':
      return contacts.filter((c) => c.group === 'Kids');
    case 'npc':
    case 'coworker':
    case 'teacher':
      return contacts;
    default:
      return [];
  }
}

function checkPrereq(
  sim: SimState,
  society: LivingSocietyState,
  prereq: SocietyPrereqKey
): { ok: boolean; reason?: string } {
  const contacts = (sim.contacts ?? []).filter((c) => c.alive !== false);
  switch (prereq) {
    case 'none':
      return { ok: true };
    case 'adult_18':
      return sim.age >= 18
        ? { ok: true }
        : { ok: false, reason: 'Requires age 18+ (adult restriction).' };
    case 'in_school':
      return sim.age >= 5 && sim.age <= 19 && !sim.schoolDroppedOut && !sim.collegeState
        ? { ok: true }
        : { ok: false, reason: 'Requires active Primary or High School enrolment.' };
    case 'in_higher_ed':
      return Boolean(
        sim.collegeState ||
          sim.universityDegree ||
          sim.collegeDiploma ||
          sim.activeCourse ||
          society.flags.acceptedHigherEd
      )
        ? { ok: true }
        : { ok: false, reason: 'Accept University/TVET admission or enrol in higher education first.' };
    case 'employed':
      return sim.job
        ? { ok: true }
        : { ok: false, reason: 'Requires an active job.' };
    case 'has_business':
      return (sim.ownedShops?.length ?? 0) > 0 || Boolean(society.flags.hasBusinessRegistered)
        ? { ok: true }
        : { ok: false, reason: 'Register a company (0363) or buy a business first.' };
    case 'has_partner':
      return Boolean(sim.partner || contacts.some((c) => c.group === 'Partner'))
        ? { ok: true }
        : { ok: false, reason: 'Requires an active dating partner or spouse.' };
    case 'is_married':
      return Boolean(
        contacts.some((c) => c.group === 'Partner' && c.isMarried) ||
          society.flags.isMarriedRegistered
      )
        ? { ok: true }
        : { ok: false, reason: 'Requires an active marriage.' };
    case 'has_child':
      return contacts.some((c) => c.group === 'Kids')
        ? { ok: true }
        : { ok: false, reason: 'Requires having a child.' };
    case 'has_baby_or_toddler':
      return contacts.some((c) => c.group === 'Kids' && sim.age + (c.ageOffset ?? 0) <= 5)
        ? { ok: true }
        : { ok: false, reason: 'Requires a baby or toddler aged 0–5.' };
    case 'has_grandchild_eligible':
      return sim.age >= 40 && contacts.some((c) => c.group === 'Kids' && sim.age + (c.ageOffset ?? 0) >= 18)
        ? { ok: true }
        : { ok: false, reason: 'Requires an adult child (18+) and age 40+.' };
    case 'has_pet':
      return society.pets.some((p) => !p.deceased)
        ? { ok: true }
        : { ok: false, reason: 'Adopt a pet first (1361–1365).' };
    case 'has_vehicle_or_licence':
      return Boolean(
        (sim.ownedCars?.length ?? 0) > 0 ||
          (sim.ownedAssets?.car ?? 0) > 0 ||
          society.flags.ownsVehicle ||
          society.flags.hasDriversLicence
      )
        ? { ok: true }
        : { ok: false, reason: 'Requires a car or valid driver’s licence.' };
    case 'has_property_or_lease':
      return Boolean(
        (sim.ownedHouses?.length ?? 0) > 0 ||
          (sim.ownedAssets?.house ?? 0) > 0 ||
          (sim.livingPlaceId && sim.livingPlaceId !== 'parents_free') ||
          society.flags.ownsProperty ||
          society.flags.hasRentalLease
      )
        ? { ok: true }
        : { ok: false, reason: 'Requires an active rental lease or owned property.' };
    case 'has_bank_account':
      return Boolean(society.flags.hasBankAccount || sim.job)
        ? { ok: true }
        : { ok: false, reason: 'Open a savings (0401) or transaction account (0402) first.' };
    case 'has_brokerage':
      return Boolean(
        society.flags.hasBrokerageAccount || Object.keys(sim.stockPortfolio ?? {}).length > 0
      )
        ? { ok: true }
        : { ok: false, reason: 'Open a brokerage account (0443) first.' };
    case 'is_senior_or_retired':
      return sim.age >= 60 || Boolean(society.flags.isRetired && sim.age >= 60)
        ? { ok: true }
        : { ok: false, reason: 'Unlocks at age 60+ (retirement/pension).' };
    case 'in_justice_or_record':
      return Boolean(
        sim.prison?.inPrison ||
          sim.hasCriminalRecord ||
          sim.activeCourtCase ||
          (sim.wantedStars ?? 0) > 0 ||
          (sim.jailCount ?? 0) > 0
      )
        ? { ok: true }
        : { ok: false, reason: 'Requires an active case, wanted status, or criminal record.' };
    case 'in_prison_or_parole':
      return Boolean(sim.prison?.inPrison || (sim.jailCount ?? 0) > 0)
        ? { ok: true }
        : { ok: false, reason: 'Requires serving a sentence or parole status.' };
    case 'justice_career':
      return Boolean(
        (sim.job && ['Public Service', 'Justice'].includes(sim.job.sector ?? '')) ||
          society.flags.appliedSaps ||
          society.flags.completedSapsTraining ||
          society.flags.completedLegalTraining
      )
        ? { ok: true }
        : { ok: false, reason: 'Apply to SAPS (1041), Law Degree (1069), or Public Service first.' };
    case 'hospitality_or_trade_job':
      return Boolean(
        (sim.job &&
          ['Hospitality', 'Trades', 'Business', 'Community'].includes(sim.job.sector ?? '')) ||
          society.flags.hasArtisanCert
      )
        ? { ok: true }
        : { ok: false, reason: 'Requires a hospitality/service/trade job or artisan certificate.' };
    case 'has_farmland':
      return Boolean(society.flags.hasFarmland)
        ? { ok: true }
        : { ok: false, reason: 'Lease (1281) or purchase farmland (1282) first.' };
    case 'not_self_excluded':
      return !society.gambling.selfExcluded
        ? { ok: true }
        : { ok: false, reason: 'Blocked: self-exclusion is active on gambling simulation.' };
    case 'has_alive_parent':
      return contacts.some((c) => c.group === 'Parents')
        ? { ok: true }
        : { ok: false, reason: 'Requires a living parent.' };
    case 'has_alive_sibling':
      return contacts.some((c) => c.group === 'Siblings')
        ? { ok: true }
        : { ok: false, reason: 'Requires a living sibling.' };
    case 'has_alive_relative':
      return contacts.some(
        (c) => c.group === 'Parents' || c.group === 'Siblings' || c.group === 'Extended'
      )
        ? { ok: true }
        : { ok: false, reason: 'Requires a living family member.' };
    case 'has_alive_friend':
      return contacts.some((c) => c.group === 'Friends')
        ? { ok: true }
        : { ok: false, reason: 'Make or meet a friend first (0081 or 1601).' };
    case 'has_ex_partner':
      return Boolean(society.flags.hasExPartner || (sim.partnersCount ?? 0) > 0)
        ? { ok: true }
        : { ok: false, reason: 'Requires a previous romantic relationship.' };
    case 'has_dating_profile':
      return Boolean(society.flags.hasDatingProfile)
        ? { ok: true }
        : { ok: false, reason: 'Create a dating profile (0121) first.' };
    default:
      return { ok: true };
  }
}

export function evaluateActionEligibility(
  sim: SimState,
  action: SocietyActionDef
): EligibilityResult {
  if (!sim.alive) {
    return { eligible: false, reason: 'Character is deceased.', cooldownRemaining: 0 };
  }

  const society = ensureLivingSocietyState(sim);

  if (sim.age < action.minAge || sim.age > action.maxAge) {
    return {
      eligible: false,
      reason: `Eligible for ages ${action.minAge}–${action.maxAge} (currently ${sim.age}).`,
      cooldownRemaining: 0,
    };
  }

  const readyAtTurn = society.cooldowns[action.id] ?? 0;
  const cooldownRemaining = Math.max(0, readyAtTurn - society.turnCount);
  if (cooldownRemaining > 0) {
    return {
      eligible: false,
      reason: `On cooldown for ${cooldownRemaining} more age step${cooldownRemaining === 1 ? '' : 's'}.`,
      cooldownRemaining,
    };
  }

  // Strict Gambling Simulation guardrails
  if (action.category === 'GAMBLING_SIMULATION') {
    if (sim.age < 18) {
      return { eligible: false, reason: '18+ adult restriction applies.', cooldownRemaining: 0 };
    }
    const isWagerAction = action.prereqs.includes('not_self_excluded');
    if (isWagerAction) {
      if (society.gambling.selfExcluded) {
        return {
          eligible: false,
          reason: 'Self-exclusion active. Wagers are locked; support & review actions remain open.',
          cooldownRemaining: 0,
        };
      }
      if (society.gambling.cooldownUntilTurn > society.turnCount) {
        const left = society.gambling.cooldownUntilTurn - society.turnCount;
        return {
          eligible: false,
          reason: `Gambling cooldown active (${left} step${left === 1 ? '' : 's'} left).`,
          cooldownRemaining: left,
        };
      }
      if (
        action.costZar > 0 &&
        society.gambling.spentThisTurnZar + action.costZar > society.gambling.spendingLimitZar
      ) {
        return {
          eligible: false,
          reason: `Exceeds your virtual spending limit (${fmtZar(society.gambling.spendingLimitZar)}/step).`,
          cooldownRemaining: 0,
        };
      }
      if (
        society.gambling.spentMinutesThisTurn + action.durationMinutes >
        society.gambling.sessionTimeLimitMins
      ) {
        return {
          eligible: false,
          reason: `Session time cap (${society.gambling.sessionTimeLimitMins} mins/step) reached.`,
          cooldownRemaining: 0,
        };
      }
    }
  }

  const eligTags = getSocietyActionEligibilityTags(action);
  const eligCheck = checkEventEligibility(sim, eligTags, action.id);
  if (!eligCheck.eligible) {
    return {
      eligible: false,
      reason: eligCheck.reason ?? 'Not eligible right now.',
      cooldownRemaining: 0,
    };
  }

  for (const prereq of action.prereqs) {
    const check = checkPrereq(sim, society, prereq);
    if (!check.ok) {
      return { eligible: false, reason: check.reason, cooldownRemaining: 0 };
    }
  }

  if (action.costZar > 0 && sim.money < action.costZar) {
    return {
      eligible: false,
      reason: `Requires ${fmtZar(action.costZar)} ZAR (you have ${fmtZar(sim.money)}).`,
      cooldownRemaining: 0,
    };
  }

  return { eligible: true, cooldownRemaining: 0 };
}

export function getContextualRecommendedActions(sim: SimState, limit = 16): SocietyActionDef[] {
  const scored: { action: SocietyActionDef; score: number }[] = [];

  for (const action of LIVING_SOCIETY_CATALOG) {
    const elig = evaluateActionEligibility(sim, action);
    if (!elig.eligible) continue;

    let score = 10;
    if (sim.age <= 5 && action.category === 'CHILDHOOD') score += 40;
    else if (sim.age >= 6 && sim.age <= 12 && (action.category === 'CHILDHOOD' || action.category === 'SCHOOL')) score += 35;
    else if (sim.age >= 13 && sim.age <= 18 && (action.category === 'SCHOOL' || action.category === 'FRIENDSHIP')) score += 30;
    else if (sim.collegeState && action.category === 'HIGHER_EDUCATION') score += 36;
    else if (sim.job && action.category === 'EMPLOYMENT') score += 26;
    else if ((sim.ownedShops?.length ?? 0) > 0 && action.category === 'BUSINESS') score += 28;
    else if (sim.age >= 55 && action.category === 'RETIREMENT_AND_LEGACY') score += 32;

    if (sim.activeSickness && action.category === 'PHYSICAL_HEALTH') score += 45;
    if ((sim.stats.health ?? 70) < 40 && action.category === 'PHYSICAL_HEALTH') score += 30;
    if ((sim.stats.happiness ?? 70) < 40 && action.category === 'MENTAL_WELLBEING') score += 30;
    if ((sim.wantedStars ?? 0) > 0 && action.category === 'CRIME_AND_CONSEQUENCES') score += 22;
    if (sim.partner && (action.category === 'DATING' || action.category === 'MARRIAGE')) score += 22;
    if (action.category === 'NPC_SOCIETY' || action.category === 'COMMUNITY') score += 12;

    const timesDone = sim.societyState?.executionCounts?.[action.id] ?? 0;
    score -= Math.min(18, timesDone * 6);
    scored.push({ action, score });
  }

  scored.sort((a, b) => b.score - a.score || a.action.code.localeCompare(b.action.code));
  return scored.slice(0, limit).map((s) => s.action);
}

function chooseSeededOutcome(
  society: LivingSocietyState,
  action: SocietyActionDef,
  sim: SimState
): SocietyOutcomeTemplate {
  const outcomes = action.outcomes;
  if (outcomes.length <= 1) return outcomes[0];

  // Slight smarts/karma advantage on success branch
  const smartsBonus = Math.round(((sim.stats.smarts ?? 50) - 50) * 0.12);
  const weights = outcomes.map((o, idx) =>
    idx === 0 ? Math.max(20, o.weight + smartsBonus) : Math.max(10, o.weight - smartsBonus)
  );
  const total = weights.reduce((s, w) => s + w, 0);
  let roll = nextSeededUnit(society) * total;

  for (let i = 0; i < outcomes.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return outcomes[i];
  }
  return outcomes[0];
}

function createSeededNpcContact(
  society: LivingSocietyState,
  sim: SimState,
  group: 'Friends' | 'Extended' = 'Friends'
): SocialPerson {
  const gender: Gender = nextSeededUnit(society) > 0.5 ? 'Female' : 'Male';
  const fPool = gender === 'Female' ? SA_FIRST_NAMES_F : SA_FIRST_NAMES_M;
  const first = fPool[Math.floor(nextSeededUnit(society) * fPool.length)];
  const surname = SA_SURNAMES[Math.floor(nextSeededUnit(society) * SA_SURNAMES.length)];
  const ageOffset = Math.max(-sim.age + 5, Math.floor(nextSeededUnit(society) * 9) - 4);
  const race: RaceBackground = 'Black';
  const id = `npc_soc_${society.rngSeed}_${society.rngStep}`;
  const person: SocialPerson = {
    id,
    name: `${first} ${surname}`,
    relation: group === 'Friends' ? 'Friend' : 'Neighbour',
    group,
    status: 52 + Math.floor(nextSeededUnit(society) * 18),
    health: 75 + Math.floor(nextSeededUnit(society) * 20),
    mood: 'Friendly',
    alive: true,
    jobTitle: sim.age + ageOffset >= 18 ? NPC_OCCUPATIONS[Math.floor(nextSeededUnit(society) * NPC_OCCUPATIONS.length)] : 'Student',
    gender,
    race,
    ageOffset,
    personality: 'Kind',
    trust: 55,
    traits: {
      smartness: 45 + Math.floor(nextSeededUnit(society) * 45),
      kindness: 50 + Math.floor(nextSeededUnit(society) * 45),
      aggression: 10 + Math.floor(nextSeededUnit(society) * 40),
    },
  };
  ensureNpcProfile(society, person);
  return person;
}

export function executeSocietyAction(
  prev: SimState,
  actionIdOrCode: string,
  options?: { targetContactId?: string; consentConfirmed?: boolean }
): {
  ok: boolean;
  state: SimState;
  action?: SocietyActionDef;
  outcome?: SocietyOutcomeTemplate;
  reason?: string;
  message: string;
  targetName?: string;
  noticeBanner?: string;
  effectsSummary: string[];
} {
  const action = LIVING_SOCIETY_BY_ID[actionIdOrCode] ?? LIVING_SOCIETY_BY_CODE[actionIdOrCode];
  if (!action) {
    return {
      ok: false,
      state: prev,
      reason: 'Action not found in Living Society catalog.',
      message: 'Action not found in Living Society catalog.',
      effectsSummary: [],
    };
  }

  const eligibility = evaluateActionEligibility(prev, action);
  if (!eligibility.eligible) {
    return {
      ok: false,
      state: prev,
      action,
      reason: eligibility.reason,
      message: eligibility.reason || 'Action is currently locked.',
      effectsSummary: [],
    };
  }

  if (action.requiresConsent && options?.consentConfirmed === false) {
    return {
      ok: false,
      state: prev,
      action,
      reason: 'Consent declined — respecting boundaries, action cancelled.',
      message: 'Respecting boundaries: action was not performed without mutual consent.',
      effectsSummary: [],
    };
  }

  const next: SimState = structuredClone(prev);
  const society = ensureLivingSocietyState(next);
  next.societyState = society;

  if (!Array.isArray(next.contacts)) next.contacts = [];
  if (!Array.isArray(next.logs)) next.logs = [];

  // Select target NPC if applicable
  const eligibleTargets = getEligibleTargetsForAction(next, action);
  let targetContact: SocialPerson | undefined =
    options?.targetContactId
      ? eligibleTargets.find((c) => c.id === options.targetContactId)
      : eligibleTargets[0];

  // Special creation of new NPC contacts on 0081 / 1601 / 0019
  if (action.code === '0081' || action.code === '1601' || action.code === '0019') {
    const newPerson = createSeededNpcContact(society, next, 'Friends');
    next.contacts.push(newPerson);
    targetContact = newPerson;
  }

  // Deduct cost in ZAR
  if (action.costZar > 0) {
    next.money -= action.costZar;
  }

  // Gambling spending & session tracking
  if (action.category === 'GAMBLING_SIMULATION') {
    const isWager = action.prereqs.includes('not_self_excluded');
    if (isWager) {
      society.gambling.spentThisTurnZar += action.costZar;
      society.gambling.spentMinutesThisTurn += action.durationMinutes;
      next.gamblingPlaysCount = (next.gamblingPlaysCount ?? 0) + 1;
      next.gamblingAddiction = Math.min(100, (next.gamblingAddiction ?? 0) + 2);
    }
    if (action.code === '0988' || action.code === '0989') {
      society.gambling.spendingLimitZar = Math.max(100, society.gambling.spendingLimitZar - 100);
    } else if (action.code === '0990') {
      society.gambling.sessionTimeLimitMins = Math.max(15, society.gambling.sessionTimeLimitMins - 15);
    } else if (action.code === '0991') {
      society.gambling.cooldownUntilTurn = society.turnCount + 2;
    } else if (action.code === '0992') {
      society.gambling.selfExcluded = true;
    } else if (action.code === '0999') {
      society.gambling.completedRiskTutorial = true;
    } else if (action.code === '1000') {
      next.gamblingAddiction = Math.max(0, (next.gamblingAddiction ?? 0) - 25);
    }
  }

  // Pick deterministic outcome
  const outcome = chooseSeededOutcome(society, action, next);
  const delta = outcome.delta;
  const effects: EffectBadge[] = [];
  const effectsSummary: string[] = [];

  if (action.costZar > 0) {
    effectsSummary.push(`-${fmtZar(action.costZar)} cost`);
  }

  const applyStat = (key: keyof SimState['stats'], label: string, amount?: number) => {
    if (!amount) return;
    next.stats[key] = clampStat((next.stats[key] ?? 50) + amount);
    const sign = amount > 0 ? `+${amount}` : `${amount}`;
    effects.push({ label: `${label} ${sign}`, positive: amount > 0 });
    effectsSummary.push(`${label} ${sign}`);
  };

  applyStat('health', 'Health', delta.health);
  applyStat('happiness', 'Happy', delta.happiness);
  applyStat('smarts', 'Smarts', delta.smarts);
  applyStat('looks', 'Looks', delta.looks);

  if (delta.money) {
    next.money += delta.money;
    effects.push({
      label: delta.money > 0 ? `+${fmtZar(delta.money)}` : fmtZar(delta.money),
      positive: delta.money > 0,
    });
    effectsSummary.push(`Money ${delta.money > 0 ? '+' : ''}${fmtZar(delta.money)}`);
  }

  // Gambling virtual net tracking (no cash-out — purely in-sim virtual ledger)
  if (action.category === 'GAMBLING_SIMULATION' && action.prereqs.includes('not_self_excluded')) {
    const netZar = (delta.money ?? 0) - action.costZar;
    if (netZar >= 0) society.gambling.netVirtualGains += netZar;
    else society.gambling.netVirtualLosses += Math.abs(netZar);
    society.gambling.history = [
      { turn: society.turnCount, title: action.title, stakeZar: action.costZar, netZar },
      ...society.gambling.history,
    ].slice(0, 20);
  }

  if (delta.karma) {
    next.karma = clampStat((next.karma ?? 50) + delta.karma);
    effectsSummary.push(`Karma ${delta.karma > 0 ? '+' : ''}${delta.karma}`);
  }
  if (delta.fame) {
    next.actorFame = Math.max(0, (next.actorFame ?? 0) + delta.fame);
    effectsSummary.push(`Fame +${delta.fame}`);
  }
  if (delta.streetCred) {
    next.streetCred = clampStat((next.streetCred ?? 10) + delta.streetCred);
    effectsSummary.push(`Street Cred ${delta.streetCred > 0 ? '+' : ''}${delta.streetCred}`);
  }
  if (delta.reputation) {
    next.reputation = clampStat((next.reputation ?? 50) + delta.reputation);
  }
  if (delta.workPerformance && next.job) {
    next.workPerformance = clampStat((next.workPerformance ?? 65) + delta.workPerformance);
    effectsSummary.push(`Work Perf ${delta.workPerformance > 0 ? '+' : ''}${delta.workPerformance}%`);
  }
  if (delta.schoolBonus) {
    next.schoolBonus = Math.max(-40, Math.min(40, (next.schoolBonus ?? 0) + delta.schoolBonus));
    effectsSummary.push(`Grades ${delta.schoolBonus > 0 ? '+' : ''}${delta.schoolBonus}`);
  }
  if (delta.wantedDelta) {
    next.wantedStars = Math.max(0, Math.min(5, (next.wantedStars ?? 0) + delta.wantedDelta));
    if (next.wantedStars >= 2) {
      next.hasCriminalRecord = true;
    }
    effectsSummary.push(`Wanted ${delta.wantedDelta > 0 ? '+' : ''}${delta.wantedDelta}★`);
  }

  // Flags & counters
  for (const f of outcome.flagSet ?? []) {
    society.flags[f] = true;
  }
  for (const f of outcome.flagClear ?? []) {
    society.flags[f] = false;
  }
  if (outcome.counterAdd) {
    for (const [k, v] of Object.entries(outcome.counterAdd)) {
      society.counters[k] = Math.max(0, (society.counters[k] ?? 0) + v);
    }
  }

  // Cross-system state syncing
  if (action.category === 'PETS') {
    if (['1361', '1362', '1363', '1364', '1365'].includes(action.code)) {
      const speciesMap: Record<string, PetEntity['species']> = {
        '1361': 'Dog',
        '1362': 'Cat',
        '1363': 'Rabbit',
        '1364': 'Bird',
        '1365': 'Fish',
      };
      const species = speciesMap[action.code];
      const petNames = ['Bruno', 'Nala', 'Spotted', 'Simba', 'Kiki', 'Milo', 'Zuri'];
      const petName = petNames[Math.floor(nextSeededUnit(society) * petNames.length)];
      society.pets.push({
        id: `pet_${society.turnCount}_${society.pets.length}`,
        species,
        name: petName,
        ageMonths: 4,
        health: 90,
        happiness: 85,
        microchipped: false,
        vaccinated: false,
        sterilised: false,
        insured: false,
      });
    } else if (society.pets.length > 0) {
      const activePet = society.pets.find((p) => !p.deceased);
      if (activePet) {
        if (action.code === '1367') activePet.microchipped = true;
        if (action.code === '1369') activePet.vaccinated = true;
        if (action.code === '1389') activePet.insured = true;
        if (action.code === '1395') activePet.sterilised = true;
        if (action.code === '1370' || action.code === '1377' || action.code === '1378') {
          activePet.happiness = clampStat(activePet.happiness + 8);
          activePet.health = clampStat(activePet.health + 4);
        }
        if (action.code === '1399') {
          activePet.deceased = true;
        }
      }
    }
  }

  if (action.category === 'PHYSICAL_HEALTH' && next.activeSickness) {
    if (['0562', '0565', '0592', '0593', '0598'].includes(action.code)) {
      next.activeSickness = null;
    }
  }

  if (action.code === '0355' || action.code === '0360') {
    next.job = null;
  }

  if (action.code === '0144' && targetContact) {
    targetContact.group = 'Partner';
    targetContact.relation = 'Partner';
    next.partner = targetContact.name;
    next.partnersCount = (next.partnersCount ?? 0) + 1;
  } else if (action.code === '0157' && targetContact) {
    targetContact.group = 'Friends';
    targetContact.relation = 'Ex-Partner';
    next.partner = null;
    society.flags.hasExPartner = true;
  } else if ((action.code === '0161' || action.code === '0162') && targetContact) {
    targetContact.isEngaged = true;
  } else if (
    ['0176', '0179', '0200', '1156'].includes(action.code) &&
    targetContact
  ) {
    targetContact.group = 'Partner';
    targetContact.isMarried = true;
    targetContact.isEngaged = false;
    next.partner = targetContact.name;
  } else if (action.code === '0197' && targetContact) {
    targetContact.isMarried = false;
    targetContact.group = 'Friends';
    targetContact.relation = 'Ex-Spouse';
    next.partner = null;
    society.flags.hasExPartner = true;
  }

  // NPC Relationship + Memory update
  if (targetContact) {
    const npcProfile = ensureNpcProfile(society, targetContact);
    const relChange = delta.relDelta ?? 0;
    const trustChange = delta.trustDelta ?? 0;

    if (relChange !== 0) {
      targetContact.status = clampStat(targetContact.status + relChange);
      effectsSummary.push(`${targetContact.name} Rel ${relChange > 0 ? '+' : ''}${relChange}%`);
    }
    if (trustChange !== 0) {
      targetContact.trust = clampStat((targetContact.trust ?? 50) + trustChange);
    }

    if (action.code === '0055') {
      npcProfile.debtOwedToPlayer += action.costZar;
    } else if (action.code === '0056' && delta.money) {
      npcProfile.debtPlayerOwes += delta.money;
    } else if (action.code === '1632') {
      npcProfile.debtPlayerOwes = Math.max(0, npcProfile.debtPlayerOwes - action.costZar);
    }

    npcProfile.lastInteractionTurn = society.turnCount;
    const mem: NpcMemoryEntry = {
      id: `mem_${society.turnCount}_${society.rngStep}`,
      age: next.age,
      months: next.months,
      actionId: action.id,
      summary: `${action.title} (${outcome.label})`,
      sentiment: relChange > 0 ? 'positive' : relChange < 0 ? 'negative' : 'neutral',
      delta: relChange,
    };
    npcProfile.memories = [mem, ...npcProfile.memories].slice(0, 12);
  }

  // Cooldown & Execution history
  if (action.cooldownTurns > 0) {
    society.cooldowns[action.id] = society.turnCount + action.cooldownTurns;
  }
  society.executionCounts[action.id] = (society.executionCounts[action.id] ?? 0) + 1;
  society.recentActionIds = [
    action.id,
    ...society.recentActionIds.filter((id) => id !== action.id),
  ].slice(0, 16);

  // Simulation notices
  let noticeBanner: string | undefined;
  if (action.simulationNotice === 'health') {
    noticeBanner = 'Simulated game health outcome — not real medical or clinical advice.';
  } else if (action.simulationNotice === 'gambling') {
    noticeBanner = '18+ fictional virtual ZAR simulation only — no real cash-out.';
  } else if (action.simulationNotice === 'civic') {
    noticeBanner = 'Simplified South African civic simulation — verify real-world legal/official rules separately.';
  } else if (action.simulationNotice === 'crime') {
    noticeBanner = 'Abstract simulated consequence — unlawful acts carry SAPS & justice risks in-game.';
  }

  const targetSuffix = targetContact ? ` with ${targetContact.name}` : '';
  const finalMsg = `${outcome.summary}${targetSuffix}`;
  const agePrefix = formatAgeLabel(next.age, next.months);

  const logEntry: LogItem = {
    id: `log_soc_${action.code}_${Date.now()}_${society.rngStep}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - [${action.code}] ${action.title}${targetSuffix}: ${outcome.summary}`,
    tone: outcome.tone,
    effects,
  };
  next.logs.push(logEntry);

  return {
    ok: true,
    state: next,
    action,
    outcome,
    message: finalMsg,
    targetName: targetContact?.name,
    noticeBanner,
    effectsSummary,
  };
}

export function updateGamblingSafetySettings(
  prev: SimState,
  patch: {
    spendingLimitZar?: number;
    sessionTimeLimitMins?: number;
    activateCooldownTurns?: number;
    activateSelfExclusion?: boolean;
  }
): SimState {
  const next: SimState = structuredClone(prev);
  const society = ensureLivingSocietyState(next);
  next.societyState = society;

  if (typeof patch.spendingLimitZar === 'number') {
    society.gambling.spendingLimitZar = Math.max(50, Math.min(5000, Math.round(patch.spendingLimitZar)));
  }
  if (typeof patch.sessionTimeLimitMins === 'number') {
    society.gambling.sessionTimeLimitMins = Math.max(15, Math.min(180, Math.round(patch.sessionTimeLimitMins)));
  }
  if (typeof patch.activateCooldownTurns === 'number' && patch.activateCooldownTurns > 0) {
    society.gambling.cooldownUntilTurn = society.turnCount + patch.activateCooldownTurns;
  }
  if (patch.activateSelfExclusion) {
    society.gambling.selfExcluded = true;
  }
  return next;
}

// Runs once per age-up step inside ageUpLife: updates cooldowns, virtual limits, pets, savings & NPC autonomy
export function runSocietyAgeUpStep(sim: SimState): { logs: string[] } {
  const society = ensureLivingSocietyState(sim);
  sim.societyState = society;

  society.turnCount += 1;
  society.gambling.spentThisTurnZar = 0;
  society.gambling.spentMinutesThisTurn = 0;

  // Prune expired cooldowns
  for (const [id, until] of Object.entries(society.cooldowns)) {
    if (until <= society.turnCount) {
      delete society.cooldowns[id];
    }
  }

  const autonomyLogs: string[] = [];
  const agePrefix = formatAgeLabel(sim.age, sim.months);

  // Passive pet progression
  for (const pet of society.pets) {
    if (pet.deceased) continue;
    pet.ageMonths += sim.age < 20 ? 12 : 5;
    if (pet.ageMonths > 180 && nextSeededUnit(society) < 0.25) {
      pet.deceased = true;
      autonomyLogs.push(`${agePrefix} - 🐾 Your ${pet.species.toLowerCase()} ${pet.name} passed away peacefully of old age.`);
    }
  }

  // Passive savings / stokvel yield
  const stokvelBal = society.counters.stokvelBalance ?? 0;
  if (stokvelBal >= 500) {
    const payout = Math.round(stokvelBal * 0.04);
    society.counters.stokvelBalance = stokvelBal + payout;
  }

  // Seeded NPC Autonomy
  const aliveContacts = (sim.contacts ?? []).filter((c) => c.alive !== false);
  if (aliveContacts.length > 0 && sim.age >= 6) {
    const idx = Math.floor(nextSeededUnit(society) * aliveContacts.length);
    const npc = aliveContacts[idx];
    const profile = ensureNpcProfile(society, npc);
    const roll = nextSeededUnit(society);

    if (profile.debtOwedToPlayer > 0 && roll < 0.45) {
      const repaid = Math.min(profile.debtOwedToPlayer, 450);
      profile.debtOwedToPlayer -= repaid;
      sim.money += repaid;
      npc.status = clampStat(npc.status + 5);
      const note = `${npc.name} repaid ${fmtZar(repaid)} they remembered borrowing from you!`;
      profile.memories = [
        {
          id: `auto_${society.turnCount}_${society.rngStep}`,
          age: sim.age,
          months: sim.months,
          actionId: 'AUTONOMY_REPAY',
          summary: note,
          sentiment: 'positive' as const,
          delta: 5,
        },
        ...profile.memories,
      ].slice(0, 12);
      society.lastAutonomyNote = note;
      autonomyLogs.push(`${agePrefix} - 🤝 ${note}`);
    } else if (npc.status >= 65 && roll < 0.42) {
      const events = [
        `${npc.name} (${profile.occupation}) shared good news about achieving their goal: "${profile.personalGoal}".`,
        `${npc.name} invited you to a weekend braai in ${profile.hometown} (+3 Happy).`,
        `${npc.name} recommended a book/skill from ${profile.interest} (+2 Smarts).`,
      ];
      const pickIdx = Math.floor(nextSeededUnit(society) * events.length);
      const note = events[pickIdx];
      if (pickIdx === 1) sim.stats.happiness = clampStat(sim.stats.happiness + 3);
      if (pickIdx === 2) sim.stats.smarts = clampStat(sim.stats.smarts + 2);
      profile.memories = [
        {
          id: `auto_${society.turnCount}_${society.rngStep}`,
          age: sim.age,
          months: sim.months,
          actionId: 'AUTONOMY_SOCIAL',
          summary: note,
          sentiment: 'positive' as const,
          delta: 3,
        },
        ...profile.memories,
      ].slice(0, 12);
      society.lastAutonomyNote = note;
      autonomyLogs.push(`${agePrefix} - 🗣️ ${note}`);
    } else if (society.turnCount - profile.lastInteractionTurn >= 6 && npc.status > 25 && roll < 0.35) {
      npc.status = clampStat(npc.status - 3);
      const note = `${npc.name} felt you drifted apart after months without catching up (-3% Rel).`;
      profile.memories = [
        {
          id: `auto_${society.turnCount}_${society.rngStep}`,
          age: sim.age,
          months: sim.months,
          actionId: 'AUTONOMY_DRIFT',
          summary: note,
          sentiment: 'negative' as const,
          delta: -3,
        },
        ...profile.memories,
      ].slice(0, 12);
      society.lastAutonomyNote = note;
      autonomyLogs.push(`${agePrefix} - 💬 ${note}`);
    }
  }

  return { logs: autonomyLogs };
}

export function runLivingSocietySelfTests(baseSim: SimState): {
  passed: boolean;
  checks: { name: string; ok: boolean; detail: string }[];
} {
  const checks: { name: string; ok: boolean; detail: string }[] = [];

  // 1. Catalog completeness & duplicate ID check
  const ids = new Set<string>();
  const codes = new Set<string>();
  let dupes = 0;
  for (const a of LIVING_SOCIETY_CATALOG) {
    if (ids.has(a.id) || codes.has(a.code)) dupes += 1;
    ids.add(a.id);
    codes.add(a.code);
  }
  const catCounts = SOCIETY_CATEGORIES.map(
    (c) => LIVING_SOCIETY_CATALOG.filter((a) => a.category === c.id).length
  );
  const allCats40 = catCounts.every((n) => n === 40);
  checks.push({
    name: 'Catalog 1,640 Actions & Unique IDs',
    ok: LIVING_SOCIETY_CATALOG.length === 1640 && dupes === 0 && allCats40,
    detail: `count=${LIVING_SOCIETY_CATALOG.length}, dupes=${dupes}, categories40=${allCats40}`,
  });

  // 2. Age & Gambling Eligibility enforcement
  const childSim: SimState = { ...structuredClone(baseSim), age: 6, money: 5000 };
  const adultSim: SimState = { ...structuredClone(baseSim), age: 25, money: 5000 };
  const gambleAct = LIVING_SOCIETY_BY_CODE['0970']; // Play virtual slot round (18+)
  const crawlAct = LIVING_SOCIETY_BY_CODE['0001']; // Learn to crawl (0-2)
  const childGamble = evaluateActionEligibility(childSim, gambleAct);
  const adultCrawl = evaluateActionEligibility(adultSim, crawlAct);
  checks.push({
    name: 'Age & Adult Restriction Enforcement',
    ok: !childGamble.eligible && !adultCrawl.eligible,
    detail: `childGamble=${childGamble.eligible}, adultCrawl=${adultCrawl.eligible}`,
  });

  // 3. Gambling self-exclusion & limit blocking
  const excludedSim = updateGamblingSafetySettings(adultSim, { activateSelfExclusion: true });
  const blockedWager = evaluateActionEligibility(excludedSim, gambleAct);
  const supportAct = LIVING_SOCIETY_BY_CODE['1000'];
  const allowedSupport = evaluateActionEligibility(excludedSim, supportAct);
  checks.push({
    name: 'Gambling Self-Exclusion & Support Access',
    ok: !blockedWager.eligible && allowedSupport.eligible,
    detail: `wagerBlocked=${!blockedWager.eligible}, supportOpen=${allowedSupport.eligible}`,
  });

  // 4. Seeded determinism + cooldown + persistence
  const s1 = structuredClone(adultSim);
  const s2 = structuredClone(adultSim);
  s1.societyState = createDefaultLivingSocietyState('seed-test-99');
  s2.societyState = createDefaultLivingSocietyState('seed-test-99');
  const r1 = executeSocietyAction(s1, '1601'); // Meet new NPC
  const r2 = executeSocietyAction(s2, '1601');
  const cooldownAct = LIVING_SOCIETY_BY_CODE['0051']; // Organise reunion (cooldown 2)
  const r3 = executeSocietyAction(r1.state, cooldownAct.id);
  const r3Repeat = evaluateActionEligibility(r3.state, cooldownAct);
  checks.push({
    name: 'Seeded Determinism & Cooldown Persistence',
    ok: r1.ok && r2.ok && r1.targetName === r2.targetName && r3.ok && !r3Repeat.eligible,
    detail: `npc1=${r1.targetName}, npc2=${r2.targetName}, cooldownBlocked=${!r3Repeat.eligible}`,
  });

  // 5. NPC Memory & Autonomy progression
  const afterChat = executeSocietyAction(r1.state, '1602');
  const ageStepResult = runSocietyAgeUpStep(afterChat.state);
  const soc = afterChat.state.societyState!;
  const hasMemories = Object.values(soc.npcProfiles).some((p) => p.memories.length > 0);
  checks.push({
    name: 'NPC Memory & Age-Up Autonomy',
    ok: hasMemories && soc.turnCount === 1 && Array.isArray(ageStepResult.logs),
    detail: `memoriesRecorded=${hasMemories}, turn=${soc.turnCount}, autoLogs=${ageStepResult.logs.length}`,
  });

  return {
    passed: checks.every((c) => c.ok),
    checks,
  };
}
