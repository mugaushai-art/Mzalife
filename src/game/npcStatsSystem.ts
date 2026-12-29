export type NpcTraitId =
  | 'Introvert'
  | 'Extrovert'
  | 'Loyal'
  | 'Cheater'
  | 'Calm'
  | 'Angry'
  | 'Generous'
  | 'Stingy'
  | 'Funny'
  | 'Serious'
  | 'Religious'
  | 'Not Religious'
  | 'Hardworking'
  | 'Lazy'
  | 'Romantic'
  | 'Cold'
  | 'Honest'
  | 'Liar'
  | 'Brave'
  | 'Shy';

export type NpcMentalConditionId =
  | 'Depression'
  | 'Anxiety'
  | 'Stress'
  | 'Addiction'
  | 'Trauma'
  | 'Bipolar';

export type NpcPhysicalConditionId =
  | 'Asthma'
  | 'Diabetes Risk'
  | 'Hypertension'
  | 'Arthritis';

export type NpcMoodLabel =
  | 'Happy'
  | 'Sad'
  | 'Stressed'
  | 'Angry'
  | 'Depressed'
  | 'Calm'
  | 'Anxious'
  | 'Neutral';

export interface NpcCoreStats {
  health: number;
  happiness: number;
  smarts: number;
  looks: number;
  mentalHealth: number;
  energy: number;
  discipline: number;
  kindness: number;
  jealousy: number;
  ambition: number;
  fertility: number;
}

export interface NpcMentalHealthState {
  conditions: NpcMentalConditionId[];
  diagnosed: boolean;
  inTherapy: boolean;
  addictionType?: 'Alcohol' | 'Gambling';
  severity: number; // 0-100
}

export interface NpcIndividualProfile {
  version: 1;
  seed: number;
  coreStats: NpcCoreStats;
  mood: NpcMoodLabel;
  traitTags: NpcTraitId[];
  mentalHealthState: NpcMentalHealthState;
  physicalConditions: NpcPhysicalConditionId[];
  wealthTier: 'Broke' | 'Working' | 'Middle' | 'Rich';
  isRareGem: boolean;
  initializedAtAge: number;
  lastUpdatedAtAge: number;
}

export interface NpcContactLike {
  id: string;
  name: string;
  relation: string;
  group?: string;
  status: number;
  health?: number;
  mood?: string;
  alive?: boolean;
  gender?: string;
  ageOffset?: number;
  trust?: number;
  looks?: number;
  traits?: { smartness?: number; kindness?: number; aggression?: number };
  personality?: string;
  jobTitle?: string;
  npcStats?: NpcIndividualProfile;
}

const TRAIT_PAIRS: Array<[NpcTraitId, NpcTraitId]> = [
  ['Introvert', 'Extrovert'],
  ['Loyal', 'Cheater'],
  ['Calm', 'Angry'],
  ['Generous', 'Stingy'],
  ['Funny', 'Serious'],
  ['Religious', 'Not Religious'],
  ['Hardworking', 'Lazy'],
  ['Romantic', 'Cold'],
  ['Honest', 'Liar'],
  ['Brave', 'Shy'],
];

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeSeededRng(seed: number): () => number {
  let s = seed >>> 0 || 123456789;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Realistic bell-curve sample centred around `mean` (most land 40–65, few 85+, few <25) */
function sampleNormal(rng: () => number, mean = 52, std = 14, min = 5, max = 98): number {
  const u1 = Math.max(1e-7, rng());
  const u2 = Math.max(1e-7, rng());
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return clamp(mean + z * std, min, max);
}

export function computeFertilityForAge(
  age: number,
  gender: string | undefined,
  baseFactor: number
): number {
  if (age < 16) return 0;
  const isFemale = gender === 'Female';
  if (isFemale) {
    if (age <= 29) return clamp(72 + (baseFactor - 50) * 0.45, 35, 98);
    if (age <= 35) return clamp(60 - (age - 29) * 3 + (baseFactor - 50) * 0.35, 22, 85);
    if (age <= 42) return clamp(40 - (age - 35) * 4 + (baseFactor - 50) * 0.25, 8, 60);
    if (age <= 49) return clamp(14 - (age - 42) * 1.8, 1, 25);
    return 0;
  }
  if (age <= 34) return clamp(80 + (baseFactor - 50) * 0.35, 45, 98);
  if (age <= 50) return clamp(72 - (age - 34) * 1.2 + (baseFactor - 50) * 0.3, 30, 88);
  if (age <= 68) return clamp(50 - (age - 50) * 1.8, 12, 62);
  return clamp(22 - (age - 68) * 0.8, 4, 28);
}

export function deriveNpcMood(
  stats: NpcCoreStats,
  mental: NpcMentalHealthState,
  traitTags: NpcTraitId[]
): NpcMoodLabel {
  if (mental.conditions.includes('Depression') && mental.severity >= 35 && stats.mentalHealth < 55) {
    return 'Depressed';
  }
  if (mental.conditions.includes('Anxiety') && stats.mentalHealth < 58 && stats.happiness < 60) {
    return 'Anxious';
  }
  if (mental.conditions.includes('Stress') && stats.energy < 48) {
    return 'Stressed';
  }
  if (traitTags.includes('Angry') && stats.happiness < 48) {
    return 'Angry';
  }
  if (stats.happiness >= 72 && stats.mentalHealth >= 60) return 'Happy';
  if (stats.happiness <= 34) return 'Sad';
  if (stats.mentalHealth <= 38) return 'Stressed';
  if (traitTags.includes('Calm') && stats.happiness >= 50) return 'Calm';
  return 'Neutral';
}

export function generateNpcIndividualProfile(
  seedInput: string,
  opts: {
    npcAge: number;
    gender?: string;
    relation?: string;
    personality?: string;
    existingHealth?: number;
    existingLooks?: number;
    existingSmarts?: number;
    existingKindness?: number;
    existingAggression?: number;
    rng?: () => number;
  }
): NpcIndividualProfile {
  const seed = hashString(seedInput);
  const rng = opts.rng ?? makeSeededRng(seed);
  const age = Math.max(0, Math.round(opts.npcAge));
  const relLow = (opts.relation ?? '').toLowerCase();
  const isMama = relLow.includes('mama') || relLow.includes('mother') || relLow === 'mom';
  const isTeacher = /teacher|lecturer|principal|professor/.test(relLow);

  // Strict 2% rare "Rich, Smart & Beautiful" roll
  const isRareGem = rng() < 0.02;

  // Normal distribution core stats (mean 52, std 14 — most people 40–65)
  let smarts =
    typeof opts.existingSmarts === 'number'
      ? clamp(opts.existingSmarts, 10, 99)
      : sampleNormal(rng, isTeacher ? 64 : 52, 14, 15, 96);
  let looks =
    typeof opts.existingLooks === 'number'
      ? clamp(opts.existingLooks, 10, 99)
      : sampleNormal(rng, 52, 14, 15, 96);
  let health =
    typeof opts.existingHealth === 'number'
      ? clamp(opts.existingHealth, 20, 99)
      : sampleNormal(rng, age >= 60 ? 50 : age >= 40 ? 60 : 66, 14, 25, 96);

  // Realistic sub-populations: dumb (15-35), average/plain (20-50), sickly from birth (30-50)
  const archetypeRoll = rng();
  const physicalConditions: NpcPhysicalConditionId[] = [];
  if (!isRareGem) {
    if (archetypeRoll < 0.12 && !isTeacher && typeof opts.existingSmarts !== 'number') {
      smarts = clamp(15 + rng() * 20, 15, 35);
    } else if (archetypeRoll >= 0.12 && archetypeRoll < 0.24 && typeof opts.existingHealth !== 'number') {
      health = clamp(30 + rng() * 20, 30, 50);
      physicalConditions.push('Asthma');
      if (age >= 35 && rng() < 0.45) physicalConditions.push('Diabetes Risk');
    } else if (archetypeRoll >= 0.24 && archetypeRoll < 0.44 && typeof opts.existingLooks !== 'number') {
      looks = clamp(20 + rng() * 30, 20, 50);
    }
  } else {
    smarts = clamp(82 + rng() * 15, 82, 97);
    looks = clamp(82 + rng() * 15, 82, 97);
    health = Math.max(health, clamp(70 + rng() * 24, 70, 96));
  }

  // Age-related health & physical risks
  if (age >= 45 && !physicalConditions.includes('Hypertension') && rng() < 0.16) {
    physicalConditions.push('Hypertension');
  }
  if (age >= 40 && health < 55 && !physicalConditions.includes('Diabetes Risk') && rng() < 0.22) {
    physicalConditions.push('Diabetes Risk');
  }
  if (age >= 62 && !physicalConditions.includes('Arthritis') && rng() < 0.28) {
    physicalConditions.push('Arthritis');
  }

  const wealthRoll = rng();
  const wealthTier: NpcIndividualProfile['wealthTier'] = isRareGem
    ? 'Rich'
    : wealthRoll < 0.24
    ? 'Broke'
    : wealthRoll < 0.68
    ? 'Working'
    : wealthRoll < 0.94
    ? 'Middle'
    : 'Rich';

  // Pick 3-5 distinct non-contradicting traits
  const targetTraitCount = 3 + Math.floor(rng() * 3); // 3, 4, or 5
  const shuffledPairs = [...TRAIT_PAIRS].sort(() => rng() - 0.5);
  const chosenTraits: NpcTraitId[] = [];
  for (const [a, b] of shuffledPairs) {
    if (chosenTraits.length >= targetTraitCount) break;
    // Slight personality alignment where known
    const pers = (opts.personality ?? '').toLowerCase();
    if (a === 'Calm' && (pers.includes('aggress') || pers.includes('angry'))) {
      chosenTraits.push(b);
    } else if (a === 'Generous' && (isMama || pers.includes('kind'))) {
      chosenTraits.push(rng() < 0.72 ? a : b);
    } else if (a === 'Religious' && pers.includes('relig')) {
      chosenTraits.push(a);
    } else if (a === 'Introvert' && pers.includes('shy')) {
      chosenTraits.push(a);
    } else {
      chosenTraits.push(rng() < 0.5 ? a : b);
    }
  }

  // Secondary core stats biased by traits so traits and stats agree!
  let kindness =
    typeof opts.existingKindness === 'number'
      ? clamp(opts.existingKindness, 5, 99)
      : sampleNormal(rng, isMama ? 66 : 52, 15, 10, 96);
  if (chosenTraits.includes('Generous')) kindness = clamp(kindness + 12);
  if (chosenTraits.includes('Stingy') || chosenTraits.includes('Cold')) kindness = clamp(kindness - 14);

  let discipline = sampleNormal(rng, 52, 15, 10, 96);
  if (chosenTraits.includes('Hardworking')) discipline = clamp(discipline + 14);
  if (chosenTraits.includes('Lazy')) discipline = clamp(discipline - 16);

  let jealousy = sampleNormal(rng, 44, 16, 5, 95);
  if (chosenTraits.includes('Angry') || chosenTraits.includes('Cheater')) jealousy = clamp(jealousy + 12);
  if (chosenTraits.includes('Calm') && chosenTraits.includes('Loyal')) jealousy = clamp(jealousy - 12);
  if (typeof opts.existingAggression === 'number' && opts.existingAggression > 70) {
    jealousy = clamp(jealousy + 8);
  }

  let ambition = sampleNormal(rng, isRareGem ? 76 : 52, 15, 10, 96);
  if (chosenTraits.includes('Hardworking')) ambition = clamp(ambition + 10);
  if (chosenTraits.includes('Lazy')) ambition = clamp(ambition - 14);

  // Realistic mental health prevalence (not everyone!)
  const conditions: NpcMentalConditionId[] = [];
  if (age >= 12 && rng() < 0.1) conditions.push('Depression');
  if (age >= 10 && rng() < 0.14) conditions.push('Anxiety');
  if (age >= 16 && rng() < 0.18) conditions.push('Stress');
  let addictionType: 'Alcohol' | 'Gambling' | undefined;
  if (age >= 16 && rng() < 0.08) {
    conditions.push('Addiction');
    addictionType = rng() < 0.6 ? 'Alcohol' : 'Gambling';
  }
  if (age >= 8 && rng() < 0.08) conditions.push('Trauma');
  if (age >= 16 && rng() < 0.03) conditions.push('Bipolar');

  const severity =
    conditions.length === 0 ? 0 : clamp(28 + conditions.length * 14 + rng() * 24, 20, 88);
  const mentalHealth =
    conditions.length === 0
      ? sampleNormal(rng, 70, 11, 45, 95)
      : clamp(66 - severity * 0.52 + (rng() - 0.5) * 14, 15, 72);

  let happiness = sampleNormal(rng, 58, 13, 20, 94);
  if (conditions.includes('Depression')) happiness = clamp(happiness - 18, 12, 65);
  if (conditions.includes('Stress')) happiness = clamp(happiness - 8, 18, 80);

  let energy = sampleNormal(rng, age >= 60 ? 48 : 64, 12, 18, 95);
  if (conditions.includes('Depression')) energy = clamp(energy - 18, 12, 60);
  if (chosenTraits.includes('Lazy')) energy = clamp(energy - 8, 12, 85);

  const fertilityBase = sampleNormal(rng, 55, 14, 10, 95);
  const fertility = computeFertilityForAge(age, opts.gender, fertilityBase);

  const coreStats: NpcCoreStats = {
    health,
    happiness,
    smarts,
    looks,
    mentalHealth,
    energy,
    discipline,
    kindness,
    jealousy,
    ambition,
    fertility,
  };

  const mentalHealthState: NpcMentalHealthState = {
    conditions,
    diagnosed: false,
    inTherapy: false,
    addictionType,
    severity,
  };

  const mood = deriveNpcMood(coreStats, mentalHealthState, chosenTraits);

  return {
    version: 1,
    seed,
    coreStats,
    mood,
    traitTags: chosenTraits,
    mentalHealthState,
    physicalConditions,
    wealthTier,
    isRareGem,
    initializedAtAge: age,
    lastUpdatedAtAge: age,
  };
}

/** Ensures an NPC contact has permanent stats generated ONCE and never rerolled on profile view. */
export function ensureNpcIndividualStats<T extends NpcContactLike>(
  contact: T,
  playerAge: number
): NpcIndividualProfile {
  if (contact.npcStats && contact.npcStats.version === 1) {
    return contact.npcStats;
  }
  const npcAge = Math.max(0, playerAge + (contact.ageOffset ?? 0));
  return generateNpcIndividualProfile(`${contact.id}::${contact.name}::${contact.relation}`, {
    npcAge,
    gender: contact.gender,
    relation: contact.relation,
    personality: contact.personality,
    existingHealth: contact.health,
    existingLooks: contact.looks,
    existingSmarts: contact.traits?.smartness,
    existingKindness: contact.traits?.kindness,
    existingAggression: contact.traits?.aggression,
  });
}

/** Conditions are ONLY revealed if close relationship or diagnosed. Strangers show Mood only. */
export function getVisibleMentalConditions(
  contact: NpcContactLike
): { canSeeConditions: boolean; conditions: NpcMentalConditionId[]; label: string } {
  const profile = contact.npcStats;
  if (!profile) return { canSeeConditions: false, conditions: [], label: '' };

  const isFamilyOrPartner =
    contact.group === 'Parents' ||
    contact.group === 'Partner' ||
    contact.group === 'Kids' ||
    contact.group === 'Siblings';
  const isClose = contact.status >= 65 || (contact.trust ?? 0) >= 65 || isFamilyOrPartner;
  const canSee = isClose || profile.mentalHealthState.diagnosed;

  if (!canSee) {
    return { canSeeConditions: false, conditions: [], label: '' };
  }
  return {
    canSeeConditions: true,
    conditions: profile.mentalHealthState.conditions,
    label:
      profile.mentalHealthState.conditions.length > 0
        ? profile.mentalHealthState.conditions.join(', ')
        : 'Healthy',
  };
}

/** Updates an NPC's stats on Age Up realistically over life. */
export function ageUpNpcProfile(
  profile: NpcIndividualProfile,
  npcAge: number,
  gender: string | undefined,
  yearsElapsed = 1,
  rng: () => number = Math.random
): NpcIndividualProfile {
  const dt = Math.max(0.5, yearsElapsed);
  const s: NpcCoreStats = { ...profile.coreStats };
  const mental: NpcMentalHealthState = {
    ...profile.mentalHealthState,
    conditions: [...profile.mentalHealthState.conditions],
  };
  const physical = [...profile.physicalConditions];

  // Health declines naturally with age & untreated conditions
  if (npcAge >= 70) s.health = clamp(s.health - (2.4 + rng() * 2.2) * dt);
  else if (npcAge >= 55) s.health = clamp(s.health - (1.4 + rng() * 1.6) * dt);
  else if (npcAge >= 40) s.health = clamp(s.health - (0.6 + rng() * 0.9) * dt);
  else if (npcAge < 18) s.health = clamp(s.health + (rng() - 0.3) * 1.5 * dt);

  if (mental.conditions.includes('Addiction') && !mental.inTherapy) {
    s.health = clamp(s.health - 2.5 * dt);
    s.happiness = clamp(s.happiness - 2 * dt);
    mental.severity = clamp(mental.severity + 2 * dt, 10, 95);
  }

  // Diabetes risk later in life for sickly/low-health NPCs
  if (npcAge >= 40 && s.health < 46 && !physical.includes('Diabetes Risk') && rng() < 0.1) {
    physical.push('Diabetes Risk');
  }
  if (npcAge >= 60 && !physical.includes('Arthritis') && rng() < 0.12) {
    physical.push('Arthritis');
  }

  // Untreated Depression pulls down Happiness, Energy, and Mental Health yearly
  if (mental.conditions.includes('Depression') && !mental.inTherapy) {
    s.happiness = clamp(s.happiness - 3.2 * dt);
    s.energy = clamp(s.energy - 2.8 * dt);
    s.mentalHealth = clamp(s.mentalHealth - 1.8 * dt);
  }

  // Therapy helps recover steadily
  if (mental.inTherapy && mental.conditions.length > 0) {
    s.mentalHealth = clamp(s.mentalHealth + 6 * dt);
    s.happiness = clamp(s.happiness + 4.5 * dt);
    s.energy = clamp(s.energy + 3.5 * dt);
    mental.severity = clamp(mental.severity - 10 * dt, 0, 100);
    if (mental.severity <= 12) {
      mental.conditions = [];
      mental.inTherapy = false;
      mental.addictionType = undefined;
    }
  } else if (mental.conditions.length === 0 && rng() < 0.025 && npcAge >= 18) {
    mental.conditions.push('Stress');
    mental.severity = 28;
  }

  // Energy drifts gently with age
  if (npcAge >= 60) s.energy = clamp(s.energy - 1.2 * dt);
  else if (npcAge <= 25) s.energy = clamp(s.energy + 0.5 * dt);

  // Looks age gently after 38
  if (npcAge >= 38) s.looks = clamp(s.looks - (0.5 + rng() * 0.6) * dt, 10, 96);
  // Smarts grow slightly in youth
  if (npcAge <= 24) s.smarts = clamp(s.smarts + rng() * 1.2 * dt, 10, 96);

  // Small natural mood/happiness variation
  s.happiness = clamp(s.happiness + (rng() - 0.5) * 6 * dt);
  s.fertility = computeFertilityForAge(npcAge, gender, profile.coreStats.fertility || 55);

  const mood = deriveNpcMood(s, mental, profile.traitTags);

  return {
    ...profile,
    coreStats: s,
    mood,
    mentalHealthState: mental,
    physicalConditions: physical,
    lastUpdatedAtAge: npcAge,
  };
}

export function applyNpcLifeShock(
  profile: NpcIndividualProfile,
  shock: 'death' | 'breakup' | 'job_loss'
): NpcIndividualProfile {
  const s = { ...profile.coreStats };
  const mental: NpcMentalHealthState = {
    ...profile.mentalHealthState,
    conditions: [...profile.mentalHealthState.conditions],
  };

  if (shock === 'death') {
    s.happiness = clamp(s.happiness - 22);
    s.mentalHealth = clamp(s.mentalHealth - 18);
    s.energy = clamp(s.energy - 14);
    if (!mental.conditions.includes('Trauma')) mental.conditions.push('Trauma');
    mental.severity = clamp(mental.severity + 22, 20, 95);
  } else if (shock === 'breakup') {
    s.happiness = clamp(s.happiness - 14);
    s.mentalHealth = clamp(s.mentalHealth - 10);
    if (!mental.conditions.includes('Depression') && s.mentalHealth < 40) {
      mental.conditions.push('Depression');
    }
    mental.severity = clamp(mental.severity + 12, 15, 95);
  } else {
    s.happiness = clamp(s.happiness - 10);
    s.mentalHealth = clamp(s.mentalHealth - 8);
    if (!mental.conditions.includes('Stress')) mental.conditions.push('Stress');
    mental.severity = clamp(mental.severity + 10, 15, 95);
  }

  return {
    ...profile,
    coreStats: s,
    mentalHealthState: mental,
    mood: deriveNpcMood(s, mental, profile.traitTags),
  };
}

export function applyNpcSupportAction(
  profile: NpcIndividualProfile,
  kind: 'support' | 'therapy' | 'financial_help'
): NpcIndividualProfile {
  const s = { ...profile.coreStats };
  const mental: NpcMentalHealthState = {
    ...profile.mentalHealthState,
    conditions: [...profile.mentalHealthState.conditions],
  };

  if (kind === 'support') {
    s.happiness = clamp(s.happiness + 8);
    s.mentalHealth = clamp(s.mentalHealth + 7);
    s.energy = clamp(s.energy + 5);
    mental.severity = clamp(mental.severity - 8, 0, 100);
  } else if (kind === 'therapy') {
    mental.diagnosed = true;
    mental.inTherapy = true;
    s.mentalHealth = clamp(s.mentalHealth + 14);
    s.happiness = clamp(s.happiness + 10);
    s.energy = clamp(s.energy + 8);
    mental.severity = clamp(mental.severity - 18, 0, 100);
    if (mental.conditions.length > 0 && mental.severity <= 10) {
      mental.conditions = [];
      mental.inTherapy = false;
      mental.addictionType = undefined;
    }
  } else {
    s.happiness = clamp(s.happiness + 10);
    s.mentalHealth = clamp(s.mentalHealth + 8);
    mental.conditions = mental.conditions.filter((c) => c !== 'Stress' || mental.severity > 45);
    mental.severity = clamp(mental.severity - 10, 0, 100);
  }

  return {
    ...profile,
    coreStats: s,
    mentalHealthState: mental,
    mood: deriveNpcMood(s, mental, profile.traitTags),
  };
}

/** Trait-driven behavioural modifiers */
export function getNpcFightChanceModifier(profile: NpcIndividualProfile): number {
  let mod = 0;
  if (profile.traitTags.includes('Angry')) mod += 0.22;
  if (profile.coreStats.jealousy >= 65) mod += 0.16;
  if (profile.traitTags.includes('Calm')) mod -= 0.18;
  return mod;
}

export function willNpcPayForBraai(profile: NpcIndividualProfile): boolean {
  if (profile.traitTags.includes('Stingy')) return false;
  if (profile.traitTags.includes('Generous')) return true;
  return profile.coreStats.kindness >= 50 && profile.wealthTier !== 'Broke';
}

export function getNpcMoneyHelpChance(profile: NpcIndividualProfile): number {
  let chance = 0.35;
  if (profile.traitTags.includes('Generous')) chance += 0.3;
  if (profile.traitTags.includes('Stingy')) chance -= 0.3;
  if (profile.coreStats.kindness >= 65) chance += 0.15;
  if (profile.wealthTier === 'Broke') chance -= 0.22;
  if (profile.wealthTier === 'Rich') chance += 0.22;
  return Math.max(0.05, Math.min(0.95, chance));
}

export function getCoworkerMissWorkChance(profile: NpcIndividualProfile): number {
  let chance = 0.08;
  if (profile.traitTags.includes('Lazy')) chance += 0.28;
  if (profile.traitTags.includes('Hardworking')) chance -= 0.06;
  if (profile.mentalHealthState.conditions.includes('Depression')) chance += 0.12;
  if (profile.mentalHealthState.conditions.includes('Addiction')) chance += 0.18;
  return Math.max(0.01, Math.min(0.85, chance));
}

export function canNpcGetHighJob(profile: NpcIndividualProfile): boolean {
  return profile.coreStats.smarts >= 45;
}

export function getDatingDifficultyMultiplier(looks: number): number {
  if (looks <= 30) return 0.45;
  if (looks <= 50) return 0.72;
  if (looks >= 80) return 1.35;
  return 1.0;
}

/** Realistic funny spelling mistakes for low-Smarts NPC texts (Smarts 15–35) */
export function stylizeNpcDialogueForStats(text: string, profile: NpcIndividualProfile): string {
  if (profile.coreStats.smarts > 35) return text;
  return text
    .replace(/\bdefinitely\b/gi, 'defnitly')
    .replace(/\bbecause\b/gi, 'coz')
    .replace(/\btomorrow\b/gi, 'tomoro')
    .replace(/\byou\b/gi, 'u')
    .replace(/\byour\b/gi, 'ur')
    .replace(/\bplease\b/gi, 'plz')
    .replace(/\bprobably\b/gi, 'prolly')
    .replace(/\bfriend\b/gi, 'frend')
    .replace(/\bmoney\b/gi, 'muny');
}

export function getNpcTraitBehaviourHints(profile: NpcIndividualProfile): string[] {
  const hints: string[] = [];
  if (profile.traitTags.includes('Angry') && profile.coreStats.jealousy >= 60) {
    hints.push('Prone to jealous arguments');
  }
  if (profile.traitTags.includes('Lazy')) {
    hints.push('Often misses shifts & cuts corners');
  }
  if (profile.traitTags.includes('Hardworking')) {
    hints.push('Consistent & reliable at work');
  }
  if (profile.traitTags.includes('Generous')) {
    hints.push('More likely to help with cash');
  }
  if (profile.traitTags.includes('Stingy')) {
    hints.push('Rarely splits the braai bill');
  }
  if (profile.traitTags.includes('Cheater')) {
    hints.push('Higher infidelity risk in relationships');
  }
  if (profile.traitTags.includes('Loyal')) {
    hints.push('Deeply loyal & dependable');
  }
  if (profile.coreStats.smarts <= 35) {
    hints.push('Struggles with school & high-skill jobs');
  }
  if (profile.mentalHealthState.conditions.includes('Anxiety')) {
    hints.push('Overthinks & sends clingy texts');
  }
  if (profile.mentalHealthState.conditions.includes('Depression')) {
    hints.push('Low energy; withdraws without support');
  }
  if (profile.mentalHealthState.conditions.includes('Addiction')) {
    hints.push(`Money & health strain (${profile.mentalHealthState.addictionType ?? 'Addiction'})`);
  }
  if (profile.isRareGem) {
    hints.push('Rare catch: rich, sharp & striking');
  }
  return hints;
}

export function buildPlayerIndividualProfile(sim: {
  name: string;
  age: number;
  gender?: string;
  stressLevel?: number;
  stress?: number;
  stats: { health: number; happiness: number; smarts: number; looks: number };
  drugAddiction?: number;
  alcoholAddiction?: number;
  gamblingAddiction?: number;
}): NpcIndividualProfile {
  const base = generateNpcIndividualProfile(`player::${sim.name}`, {
    npcAge: sim.age,
    gender: sim.gender,
    existingHealth: sim.stats.health,
    existingLooks: sim.stats.looks,
    existingSmarts: sim.stats.smarts,
  });
  const stressVal = sim.stressLevel ?? sim.stress ?? 20;
  const mentalHealth = clamp(100 - stressVal * 0.75 - (sim.drugAddiction ?? 0) * 0.25, 10, 98);
  const energy = clamp(100 - stressVal * 0.65, 10, 98);
  const conditions: NpcMentalConditionId[] = [];
  if (stressVal >= 65) conditions.push('Stress');
  if (sim.stats.happiness <= 28) conditions.push('Depression');
  if ((sim.alcoholAddiction ?? 0) >= 40 || (sim.gamblingAddiction ?? 0) >= 40 || (sim.drugAddiction ?? 0) >= 40) {
    conditions.push('Addiction');
  }
  const mentalHealthState: NpcMentalHealthState = {
    conditions,
    diagnosed: true,
    inTherapy: false,
    addictionType: (sim.gamblingAddiction ?? 0) >= 40 ? 'Gambling' : (sim.alcoholAddiction ?? 0) >= 40 ? 'Alcohol' : undefined,
    severity: clamp(conditions.length * 28, 0, 90),
  };
  const coreStats: NpcCoreStats = {
    ...base.coreStats,
    health: clamp(sim.stats.health),
    happiness: clamp(sim.stats.happiness),
    smarts: clamp(sim.stats.smarts),
    looks: clamp(sim.stats.looks),
    mentalHealth,
    energy,
    fertility: computeFertilityForAge(sim.age, sim.gender, base.coreStats.fertility || 60),
  };
  return {
    ...base,
    coreStats,
    mentalHealthState,
    mood: deriveNpcMood(coreStats, mentalHealthState, base.traitTags),
    lastUpdatedAtAge: sim.age,
  };
}
