/**
 * Humanity Simulation Engine — persistent, personality-driven NPCs,
 * contextual memory, multidimensional directional relationships,
 * utility-based independent lives, real NPC loans, SA culture & death/grief.
 * 100% local, deterministic, offline-first, zero external APIs.
 */
import { createSeededRng, hashStringToSeed, type SeededRng } from './RandomEngine';
import type {
  DirectionalRelationship,
  FamilyEdgeKind,
  FamilyTreeEdge,
  FriendshipStage,
  HumanityNpc,
  HumanityState,
  LivingWorldNewsItem,
  NpcEmotionalCondition,
  NpcInitiatedChoice,
  NpcInitiatedEvent,
  NpcLifeEventRecord,
  NpcLoanRecord,
  NpcMemory,
  NpcPersonality,
  SimulationTier,
} from './HumanityTypes';

export const HUMANITY_SCHEMA_VERSION = 1;
const MAX_NEWS_FEED = 36;
const MAX_MEMORIES_PER_NPC = 40;
const MAX_LIFE_HISTORY_PER_NPC = 32;
const MAX_PENDING_EVENTS = 6;

const SA_PROVINCES = [
  'Johannesburg, Gauteng',
  'Pretoria, Gauteng',
  'Soweto, Gauteng',
  'Polokwane, Limpopo',
  'Acornhoek, Mpumalanga',
  'Bushbuckridge, Mpumalanga',
  'Nelspruit, Mpumalanga',
  'Durban, KwaZulu-Natal',
  'Cape Town, Western Cape',
  'Gqeberha, Eastern Cape',
  'Bloemfontein, Free State',
  'Rustenburg, North West',
];

const SA_LANGUAGES = [
  'isiZulu',
  'isiXhosa',
  'Sesotho',
  'Setswana',
  'Sepedi',
  'Xitsonga',
  'Tshivenda',
  'siSwati',
  'Afrikaans',
  'English',
];

const NPC_CAREERS = [
  { title: 'Teacher', monthlyCents: 2400000, minEdu: 'bachelor' },
  { title: 'Registered Nurse', monthlyCents: 2600000, minEdu: 'diploma' },
  { title: 'Junior Developer', monthlyCents: 2800000, minEdu: 'diploma' },
  { title: 'Accountant', monthlyCents: 3200000, minEdu: 'bachelor' },
  { title: 'Police Constable', monthlyCents: 1800000, minEdu: 'matric' },
  { title: 'Retail Manager', monthlyCents: 1700000, minEdu: 'matric' },
  { title: 'Electrician', monthlyCents: 2100000, minEdu: 'tvet' },
  { title: 'Plumber', monthlyCents: 1900000, minEdu: 'tvet' },
  { title: 'Pharmacist', monthlyCents: 4400000, minEdu: 'bachelor' },
  { title: 'Civil Engineer', monthlyCents: 4900000, minEdu: 'bachelor' },
  { title: 'Cashier', monthlyCents: 650000, minEdu: 'none' },
  { title: 'Taxi Driver', monthlyCents: 1200000, minEdu: 'none' },
  { title: 'Spaza Owner', monthlyCents: 1500000, minEdu: 'none' },
  { title: 'Attorney', monthlyCents: 5400000, minEdu: 'bachelor' },
  { title: 'Bank Analyst', monthlyCents: 3600000, minEdu: 'bachelor' },
] as const;

const SA_AMBITIONS = [
  'Buy a family home in the suburbs',
  'Graduate from university with distinction',
  'Start a profitable township business',
  'Build an emergency savings cushion',
  'Support younger siblings through school',
  'Travel abroad before turning 40',
  'Reach senior management in their career',
  'Retire debt-free in Limpopo',
];

const SA_HOBBIES = [
  'Sunday soccer',
  'Amapiano playlists',
  'Braaing with friends',
  'Church choir',
  'Running parkruns',
  'Gardening',
  'Side hustling',
  'Reading biographies',
];

const EDU_RANK: Record<HumanityNpc['educationLevel'], number> = {
  none: 0,
  primary: 1,
  high_school: 2,
  matric: 3,
  tvet: 4,
  diploma: 5,
  bachelor: 6,
  honours: 7,
  masters: 8,
  phd: 9,
};

function clamp(v: number, min = 0, max = 100): number {
  if (!Number.isFinite(v)) return min;
  return Math.max(min, Math.min(max, Math.round(v)));
}

function relKey(fromId: string, toId: string): string {
  return `${fromId}->${toId}`;
}

function periodKeyFromAgeMonths(ageYears: number, months: number): string {
  const safeAge = Math.max(0, Math.floor(Number.isFinite(ageYears) ? ageYears : 0));
  const safeM = Math.max(0, Math.min(11, Math.floor(Number.isFinite(months) ? months : 0)));
  return `Y${safeAge}M${safeM}`;
}

function inferTier(relation: string, group: string, isPartner: boolean): SimulationTier {
  if (isPartner) return 1;
  const r = (relation || '').toLowerCase();
  const g = (group || '').toLowerCase();
  if (
    g === 'family' ||
    g === 'kids' ||
    g === 'partner' ||
    /mother|mama|mom|father|baba|dad|brother|sister|sibling|son|daughter|child|wife|husband|spouse|fianc|partner|best friend|grand|gogo|mkhulu|ouma|oupa/.test(r)
  ) {
    return 1;
  }
  if (
    g === 'friends' ||
    g === 'work' ||
    g === 'rivals' ||
    /friend|colleague|coworker|workmate|classmate|neighbour|boss|manager|cousin|aunt|uncle|tannie|oom|malume|ex|rival|business/.test(r)
  ) {
    return 2;
  }
  return 3;
}

function inferFamilyEdgeKind(relation: string, group: string): FamilyEdgeKind | null {
  const r = (relation || '').toLowerCase();
  if (r.includes('adoptive parent') || r.includes('adoptive mother') || r.includes('adoptive father')) return 'adoptive_parent';
  if (r.includes('step-mother') || r.includes('stepmother') || r.includes('step-father') || r.includes('stepfather')) return 'step_parent';
  if (r.includes('guardian')) return 'guardian';
  if (r.includes('great-grand')) return 'great_grandparent';
  if (r.includes('grandparent') || r.includes('grandmother') || r.includes('grandfather') || r.includes('gogo') || r.includes('mkhulu') || r.includes('ouma') || r.includes('oupa')) return 'grandparent';
  if (r.includes('grandchild') || r.includes('grandson') || r.includes('granddaughter')) return 'grandchild';
  if (r.includes('in-law') || r.includes('in law')) return 'in_law';
  if (r.includes('half-sibling') || r.includes('half sibling') || r.includes('half-brother') || r.includes('half-sister')) return 'half_sibling';
  if (r.includes('step-sibling') || r.includes('step sibling') || r.includes('stepbrother') || r.includes('stepsister')) return 'step_sibling';
  if (r.includes('mother') || r === 'mom' || r === 'mama' || r.includes('father') || r === 'dad' || r === 'baba') return 'biological_parent';
  if (r.includes('brother') || r.includes('sister') || r.includes('sibling')) return 'sibling';
  if (r.includes('adopted') && (r.includes('child') || r.includes('son') || r.includes('daughter'))) return 'adoptive_child';
  if (group.toLowerCase() === 'kids' || r === 'son' || r === 'daughter' || r === 'child') return 'biological_child';
  if (r.includes('uncle') || r.includes('aunt') || r.includes('tannie') || r.includes('oom') || r.includes('malume') || r.includes('rakgadi')) return 'uncle_aunt';
  if (r.includes('cousin') || r.includes('umzala')) return 'cousin';
  if (r.includes('niece') || r.includes('nephew')) return 'niece_nephew';
  if (r.includes('ex-') || r.includes('former')) return 'former_spouse';
  if (r.includes('wife') || r.includes('husband') || r.includes('spouse')) return 'spouse';
  return null;
}

function generatePersonality(rng: SeededRng): NpcPersonality {
  const roll = () => clamp(rng.int(22, 88) + rng.int(-6, 8), 5, 99);
  return {
    intelligence: roll(),
    confidence: roll(),
    ambition: roll(),
    discipline: roll(),
    loyalty: roll(),
    honesty: roll(),
    empathy: roll(),
    patience: roll(),
    jealousy: roll(),
    humour: roll(),
    aggression: clamp(rng.int(10, 72)),
    generosity: roll(),
    selfEsteem: roll(),
    socialConfidence: roll(),
    emotionalStability: roll(),
    riskTolerance: roll(),
    financialDiscipline: roll(),
    forgiveness: roll(),
    independence: roll(),
    familyOrientation: roll(),
  };
}

function generateCondition(ageYears: number, rng: SeededRng): NpcEmotionalCondition {
  const ageHealthPenalty = ageYears > 60 ? Math.min(35, (ageYears - 60) * 1.2) : 0;
  return {
    health: clamp(rng.int(65, 96) - ageHealthPenalty, 15, 100),
    happiness: clamp(rng.int(45, 86)),
    stress: clamp(rng.int(12, 48)),
    energy: clamp(rng.int(45, 92)),
    loneliness: clamp(rng.int(10, 42)),
    anger: clamp(rng.int(5, 32)),
    grief: 0,
    hope: clamp(rng.int(48, 88)),
    motivation: clamp(rng.int(42, 88)),
    satisfaction: clamp(rng.int(42, 84)),
  };
}

function computeMoodLabel(c: NpcEmotionalCondition, alive: boolean): string {
  if (!alive) return 'Deceased';
  if (c.grief >= 50) return 'Grieving';
  if (c.anger >= 65) return 'Angry';
  if (c.stress >= 72) return 'Stressed';
  if (c.happiness >= 76 && c.energy >= 50) return 'Thriving';
  if (c.happiness >= 58) return 'Content';
  if (c.loneliness >= 65) return 'Lonely';
  if (c.happiness < 35) return 'Struggling';
  return 'Calm';
}

function computeFriendshipStage(rel: DirectionalRelationship, relationLabel: string): FriendshipStage {
  const r = relationLabel.toLowerCase();
  if (rel.resentment >= 70 && rel.affection < 30) return 'enemy';
  if (rel.resentment >= 50 || r.includes('rival')) return 'rival';
  if (rel.periodsSinceContact >= 10 && rel.affection < 35) return 'former_friend';
  if (rel.periodsSinceContact >= 6 && rel.familiarity >= 40) return 'distant_friend';
  if (rel.affection >= 88 && rel.loyalty >= 80 && rel.familiarity >= 75) return 'lifelong_friend';
  if (rel.affection >= 80 && rel.trust >= 72) return 'best_friend';
  if (rel.affection >= 68 && rel.emotionalCloseness >= 60) return 'close_friend';
  if (rel.affection >= 52) return 'friend';
  if (rel.familiarity >= 35) return 'casual_friend';
  if (rel.familiarity >= 15) return 'acquaintance';
  return 'stranger';
}

export function createEmptyHumanityState(): HumanityState {
  return {
    version: HUMANITY_SCHEMA_VERSION,
    npcs: {},
    relationships: {},
    familyEdges: [],
    loans: [],
    pendingEvents: [],
    eventHistory: [],
    newsFeed: [],
    lastProcessedPeriodKey: null,
    lastCulturePeriodKey: null,
    seedCounter: 1,
  };
}

export interface HumanitySimLike {
  id: string;
  name: string;
  age: number;
  months?: number;
  money: number;
  city?: string;
  partner?: string | null;
  alive: boolean;
  contacts?: Array<{
    id: string;
    name: string;
    group?: string;
    relation?: string;
    status?: number;
    alive?: boolean;
    age?: number;
    gender?: string;
    race?: string;
    appearance?: Record<string, any>;
    job?: string;
    city?: string;
    trust?: number;
    affection?: number;
    respect?: number;
    loyalty?: number;
    familiarity?: number;
  }>;
  humanity?: HumanityState;
}

function makeDefaultRelationship(
  fromId: string,
  toId: string,
  baseStatus: number,
  relationLabel: string,
  opts?: { trust?: number; affection?: number; respect?: number; loyalty?: number; familiarity?: number }
): DirectionalRelationship {
  const s = clamp(baseStatus, 5, 98);
  const rel: DirectionalRelationship = {
    fromId,
    toId,
    affection: clamp(opts?.affection ?? s),
    trust: clamp(opts?.trust ?? Math.round(s * 0.92)),
    respect: clamp(opts?.respect ?? Math.round(s * 0.9)),
    loyalty: clamp(opts?.loyalty ?? Math.round(s * 0.88)),
    familiarity: clamp(opts?.familiarity ?? (relationLabel.toLowerCase().includes('friend') ? 55 : 70)),
    emotionalCloseness: clamp(Math.round(s * 0.85)),
    communication: clamp(Math.round(s * 0.8)),
    resentment: s < 35 ? clamp(70 - s) : 5,
    jealousy: 8,
    dependence: /child|son|daughter|baby/.test(relationLabel.toLowerCase()) ? 80 : 12,
    fear: 0,
    gratitude: 20,
    romanticAttraction: /wife|husband|spouse|partner|girlfriend|boyfriend|fianc/.test(relationLabel.toLowerCase()) ? clamp(s) : 0,
    friendshipStage: 'acquaintance',
    lastInteractionPeriodKey: null,
    periodsSinceContact: 0,
  };
  rel.friendshipStage = computeFriendshipStage(rel, relationLabel);
  return rel;
}

export function getDirectionalRelationship(
  state: HumanityState,
  fromId: string,
  toId: string
): DirectionalRelationship | null {
  return state.relationships[relKey(fromId, toId)] ?? null;
}

export function ensureHumanityState(sim: HumanitySimLike): HumanityState {
  const existing = sim.humanity;
  const h: HumanityState = existing && typeof existing === 'object'
    ? {
        version: existing.version ?? HUMANITY_SCHEMA_VERSION,
        npcs: existing.npcs ?? {},
        relationships: existing.relationships ?? {},
        familyEdges: Array.isArray(existing.familyEdges) ? existing.familyEdges : [],
        loans: Array.isArray(existing.loans) ? existing.loans : [],
        pendingEvents: Array.isArray(existing.pendingEvents) ? existing.pendingEvents : [],
        eventHistory: Array.isArray(existing.eventHistory) ? existing.eventHistory : [],
        newsFeed: Array.isArray(existing.newsFeed) ? existing.newsFeed : [],
        lastProcessedPeriodKey: existing.lastProcessedPeriodKey ?? null,
        lastCulturePeriodKey: existing.lastCulturePeriodKey ?? null,
        seedCounter: existing.seedCounter ?? 1,
      }
    : createEmptyHumanityState();

  const contacts = Array.isArray(sim.contacts) ? sim.contacts : [];
  const currentPeriodKey = periodKeyFromAgeMonths(sim.age, sim.months ?? 0);

  for (const c of contacts) {
    if (!c || !c.id) continue;
    const isPartner = Boolean(sim.partner && c.name === sim.partner);
    let npc = h.npcs[c.id];
    if (!npc) {
      const rng = createSeededRng(hashStringToSeed(`${sim.id}:${c.id}:${c.name}`));
      const parts = (c.name || 'Friend').trim().split(/\s+/);
      const firstName = parts[0] || 'Friend';
      const surname = parts.slice(1).join(' ') || 'Mokoena';
      const rawAge = typeof c.age === 'number' && Number.isFinite(c.age)
        ? Math.max(0, Math.floor(c.age))
        : inferDefaultNpcAge(c.relation ?? '', sim.age);
      const gender: 'Male' | 'Female' = c.gender === 'Male' ? 'Male' : 'Female';
      const eduLevel = inferEducationLevel(rawAge, c.relation ?? '', rng);
      const career = rawAge >= 19 && rawAge < 65 && rng.chance(0.72) ? rng.pick(NPC_CAREERS) : null;
      const employmentStatus: HumanityNpc['employmentStatus'] =
        rawAge < 18
          ? 'student'
          : rawAge >= 65
          ? 'retired'
          : career
          ? 'employed'
          : 'unemployed';
      const monthlyIncomeCents = employmentStatus === 'employed' && career
        ? career.monthlyCents
        : employmentStatus === 'retired'
        ? 450000
        : 0;
      const birthAgeMonths = Math.max(0, sim.age * 12 + (sim.months ?? 0) - rawAge * 12);
      const personality = generatePersonality(rng);
      const condition = generateCondition(rawAge, rng);
      const tier = inferTier(c.relation ?? '', c.group ?? '', isPartner);
      const residence = c.city || sim.city || rng.pick(SA_PROVINCES);

      npc = {
        id: c.id,
        sourceContactId: c.id,
        firstName,
        surname,
        preferredName: firstName,
        fullName: c.name,
        dateOfBirthPeriodKey: `B${birthAgeMonths}`,
        ageMonths: rawAge * 12,
        gender,
        birthplace: residence,
        currentResidence: residence,
        languages: [rng.pick(SA_LANGUAGES), 'English'].filter((v, i, a) => a.indexOf(v) === i),
        familyBackground: rng.pick(['Working-class township roots', 'Suburban dual-income home', 'Rural family homestead', 'Small-business household']),
        relationToPlayer: c.relation || 'Friend',
        group: c.group || 'Friends',
        appearance: c.appearance ? { ...c.appearance } : { gender, race: c.race ?? 'Black' },
        alive: c.alive !== false,
        deathPeriodKey: null,
        deathAgeYears: null,
        deathCause: null,
        funeralAttended: false,
        funeralContributedCents: 0,
        graveVisits: 0,
        tier,
        personality,
        condition,
        educationLevel: eduLevel,
        qualifications: EDU_RANK[eduLevel] >= 5 ? [`${eduLevel.toUpperCase()} Qualification`] : [],
        enrolledSchool: rawAge >= 6 && rawAge <= 18 ? 'Local Secondary School' : null,
        employmentStatus,
        occupation: employmentStatus === 'student' ? 'Student' : employmentStatus === 'retired' ? 'Retired' : career?.title ?? 'Job Seeker',
        careerHistory: career ? [career.title] : [],
        monthlyIncomeCents,
        savingsCents: employmentStatus === 'employed' ? rng.int(200000, 4500000) : rng.int(0, 300000),
        debtCents: rng.chance(0.35) ? rng.int(100000, 1800000) : 0,
        ownedProperties: rawAge >= 28 && monthlyIncomeCents >= 2600000 && rng.chance(0.45) ? [`House in ${residence}`] : [],
        ownedVehicles: rawAge >= 23 && monthlyIncomeCents >= 1700000 && rng.chance(0.48) ? [rng.pick(['VW Polo Vivo', 'Toyota Corolla Quest', 'Hyundai i20', 'Ford Ranger'])] : [],
        ownedBusinesses: [],
        romanticStatus: /wife|husband|spouse/.test((c.relation ?? '').toLowerCase()) ? 'married' : isPartner ? 'dating' : 'single',
        partnerNpcId: isPartner ? 'player' : null,
        childrenIds: [],
        friendIds: [],
        enemyIds: [],
        ambitions: [rng.pick(SA_AMBITIONS)],
        currentProblems: [],
        lifeAchievements: [],
        personalBoundaries: ['Honesty and mutual respect'],
        dealbreakers: ['Betrayal of trust'],
        hobbies: [rng.pick(SA_HOBBIES)],
        cohabitingWithPlayer: isPartner && /wife|husband|spouse/.test((c.relation ?? '').toLowerCase()),
        independentAdult: rawAge >= 18 && !/child|son|daughter/.test((c.relation ?? '').toLowerCase()),
        revealedPersonality: tier === 1,
        revealedFinances: /wife|husband|spouse/.test((c.relation ?? '').toLowerCase()),
        lastDecisionPeriodKey: null,
        memories: [
          {
            id: `mem_init_${c.id}`,
            eventType: 'met',
            periodKey: currentPeriodKey,
            playerAge: sim.age,
            npcAge: rawAge,
            participants: ['player', c.id],
            description: `First connection established as ${c.relation || 'Friend'}.`,
            emotionalImpact: 12,
            importance: 60,
            valence: 'positive',
            trustImpact: 0,
            respectImpact: 0,
            relationshipImpact: 0,
            resolved: true,
            forgiven: true,
            relevant: true,
          },
        ],
        lifeHistory: [],
        moodLabel: computeMoodLabel(condition, c.alive !== false),
      };
      h.npcs[c.id] = npc;
    } else {
      // Sync live status & tier without overwriting persistent personality/appearance/memories
      if (npc.deathPeriodKey) {
        npc.alive = false;
        if (c.alive !== false) c.alive = false;
      } else {
        npc.alive = c.alive !== false;
      }
      npc.relationToPlayer = c.relation || npc.relationToPlayer;
      npc.group = c.group || npc.group;
      npc.tier = inferTier(npc.relationToPlayer, npc.group, isPartner);
      if (isPartner && npc.romanticStatus === 'single') {
        npc.romanticStatus = 'dating';
        npc.partnerNpcId = 'player';
      }
    }

    // Ensure directional relationships (player->npc AND npc->player)
    const p2n = relKey('player', npc.id);
    if (!h.relationships[p2n]) {
      h.relationships[p2n] = makeDefaultRelationship('player', npc.id, c.status ?? 65, npc.relationToPlayer, c);
    }
    const n2p = relKey(npc.id, 'player');
    if (!h.relationships[n2p]) {
      h.relationships[n2p] = makeDefaultRelationship(npc.id, 'player', c.status ?? 65, npc.relationToPlayer, c);
    }

    // Ensure family tree edge exists and never creates self-parenting
    const edgeKind = inferFamilyEdgeKind(npc.relationToPlayer, npc.group);
    if (edgeKind && npc.id !== 'player') {
      const edgeId = `edge_${npc.id}_player_${edgeKind}`;
      if (!h.familyEdges.some((e) => e.id === edgeId)) {
        h.familyEdges.push({
          id: edgeId,
          fromId: npc.id,
          toId: 'player',
          kind: edgeKind,
          active: true,
        });
      }
    }
  }

  sim.humanity = h;
  return h;
}

function inferDefaultNpcAge(relation: string, playerAge: number): number {
  const r = relation.toLowerCase();
  if (/mother|mama|mom|father|baba|dad/.test(r)) return playerAge + 25;
  if (/grand|gogo|mkhulu|ouma|oupa/.test(r)) return playerAge + 50;
  if (/son|daughter|child|baby/.test(r)) return Math.max(0, playerAge - 22);
  if (/uncle|aunt|tannie|oom|malume|rakgadi/.test(r)) return playerAge + 22;
  if (/brother|sister|sibling|cousin|umzala/.test(r)) return Math.max(0, playerAge + 1);
  return Math.max(0, playerAge);
}

function inferEducationLevel(ageYears: number, relation: string, rng: SeededRng): HumanityNpc['educationLevel'] {
  if (ageYears < 6) return 'none';
  if (ageYears < 13) return 'primary';
  if (ageYears < 18) return 'high_school';
  const r = relation.toLowerCase();
  if (/doctor|lawyer|professor|engineer|accountant/.test(r)) return 'bachelor';
  const pick = rng.next();
  if (pick < 0.15) return 'matric';
  if (pick < 0.35) return 'tvet';
  if (pick < 0.62) return 'diploma';
  if (pick < 0.88) return 'bachelor';
  if (pick < 0.96) return 'honours';
  return 'masters';
}

export function promoteOrDemoteNpcTier(npc: HumanityNpc, state: HumanityState): SimulationTier {
  const rel = getDirectionalRelationship(state, npc.id, 'player');
  const isCoreFamily = inferTier(npc.relationToPlayer, npc.group, npc.partnerNpcId === 'player') === 1;
  if (isCoreFamily) {
    npc.tier = 1;
    return 1;
  }
  if (rel && (rel.affection >= 78 || rel.resentment >= 70 || rel.romanticAttraction >= 50)) {
    npc.tier = 1;
    return 1;
  }
  if (rel && (rel.familiarity >= 30 || rel.affection >= 40)) {
    npc.tier = 2;
    return 2;
  }
  npc.tier = 3;
  return 3;
}

export function recordNpcMemory(
  state: HumanityState,
  npcId: string,
  input: {
    eventType: string;
    periodKey: string;
    playerAge: number;
    description: string;
    emotionalImpact: number;
    importance: number;
    valence: 'positive' | 'negative' | 'neutral';
    trustImpact?: number;
    respectImpact?: number;
    relationshipImpact?: number;
    resolved?: boolean;
    forgiven?: boolean;
  }
): NpcMemory | null {
  const npc = state.npcs[npcId];
  if (!npc) return null;

  const mem: NpcMemory = {
    id: `mem_${npcId}_${state.seedCounter++}_${npc.memories.length + 1}`,
    eventType: input.eventType,
    periodKey: input.periodKey,
    playerAge: input.playerAge,
    npcAge: Math.floor(npc.ageMonths / 12),
    participants: ['player', npcId],
    description: input.description,
    emotionalImpact: clamp(input.emotionalImpact, -100, 100),
    importance: clamp(input.importance, 1, 100),
    valence: input.valence,
    trustImpact: input.trustImpact ?? 0,
    respectImpact: input.respectImpact ?? 0,
    relationshipImpact: input.relationshipImpact ?? 0,
    resolved: input.resolved ?? input.valence !== 'negative',
    forgiven: input.forgiven ?? input.valence !== 'negative',
    relevant: true,
  };
  npc.memories.unshift(mem);
  if (npc.memories.length > MAX_MEMORIES_PER_NPC) {
    // Preserve high-importance life-changing memories first!
    npc.memories.sort((a, b) => b.importance - a.importance);
    npc.memories.length = MAX_MEMORIES_PER_NPC;
  }

  // Apply directional impact to NPC -> Player
  const rel = state.relationships[relKey(npcId, 'player')];
  if (rel) {
    rel.trust = clamp(rel.trust + (input.trustImpact ?? 0));
    rel.respect = clamp(rel.respect + (input.respectImpact ?? 0));
    rel.affection = clamp(rel.affection + (input.relationshipImpact ?? 0));
    if (input.valence === 'negative') {
      rel.resentment = clamp(rel.resentment + Math.max(4, Math.round(Math.abs(input.emotionalImpact) * 0.35)));
    } else if (input.valence === 'positive') {
      rel.gratitude = clamp(rel.gratitude + Math.max(3, Math.round(input.emotionalImpact * 0.3)));
      rel.resentment = clamp(rel.resentment - 4);
    }
    rel.lastInteractionPeriodKey = input.periodKey;
    rel.periodsSinceContact = 0;
    rel.friendshipStage = computeFriendshipStage(rel, npc.relationToPlayer);
  }
  return mem;
}

export function getMemorySentimentScore(npc: HumanityNpc): number {
  let score = 0;
  for (const m of npc.memories) {
    if (!m.relevant) continue;
    const weight = m.forgiven ? 0.25 : 1;
    score += (m.emotionalImpact * (m.importance / 100)) * weight;
  }
  return Math.max(-100, Math.min(100, Math.round(score)));
}

function pushLifeEvent(
  npc: HumanityNpc,
  newsFeed: LivingWorldNewsItem[],
  playerAge: number,
  periodKey: string,
  category: NpcLifeEventRecord['category'],
  description: string,
  priority: number
) {
  const rec: NpcLifeEventRecord = {
    id: `ev_${npc.id}_${periodKey}_${npc.lifeHistory.length + 1}`,
    ageYears: Math.floor(npc.ageMonths / 12),
    months: npc.ageMonths % 12,
    periodKey,
    category,
    description,
  };
  npc.lifeHistory.unshift(rec);
  if (npc.lifeHistory.length > MAX_LIFE_HISTORY_PER_NPC) {
    npc.lifeHistory.length = MAX_LIFE_HISTORY_PER_NPC;
  }

  if (npc.tier <= 2 || priority >= 70) {
    newsFeed.unshift({
      id: `news_${rec.id}`,
      npcId: npc.id,
      npcName: npc.fullName,
      relationLabel: npc.relationToPlayer,
      periodKey,
      playerAge,
      headline: description,
      category,
      priority,
      actedUpon: false,
    });
    if (newsFeed.length > MAX_NEWS_FEED) {
      newsFeed.sort((a, b) => b.priority - a.priority);
      newsFeed.length = MAX_NEWS_FEED;
    }
  }
}

export type UtilityDecisionId =
  | 'study_university'
  | 'find_job'
  | 'seek_promotion'
  | 'start_business'
  | 'buy_vehicle'
  | 'buy_house'
  | 'relocate_province'
  | 'retire'
  | 'save_money'
  | 'job_loss_risk';

export function evaluateNpcUtilityDecision(
  npc: HumanityNpc,
  rng: SeededRng
): { decision: UtilityDecisionId; score: number } {
  const ageYears = Math.floor(npc.ageMonths / 12);
  const p = npc.personality;
  const c = npc.condition;
  const scores: { decision: UtilityDecisionId; score: number }[] = [];

  if (ageYears >= 18 && ageYears <= 28 && EDU_RANK[npc.educationLevel] < 6) {
    scores.push({
      decision: 'study_university',
      score: p.ambition * 0.55 + p.discipline * 0.45 + p.intelligence * 0.35 + rng.int(-15, 22),
    });
  }
  if (ageYears >= 18 && ageYears < 65 && npc.employmentStatus === 'unemployed') {
    scores.push({
      decision: 'find_job',
      score: 65 + p.ambition * 0.3 + p.financialDiscipline * 0.25 + (100 - c.satisfaction) * 0.25 + rng.int(-12, 20),
    });
  }
  if (npc.employmentStatus === 'employed' && ageYears < 63) {
    scores.push({
      decision: 'seek_promotion',
      score: p.ambition * 0.5 + p.discipline * 0.4 + p.confidence * 0.25 + rng.int(-18, 20),
    });
    scores.push({
      decision: 'job_loss_risk',
      score: Math.max(0, 72 - p.discipline * 0.45 - c.health * 0.25 + rng.int(-25, 22)),
    });
  }
  if (ageYears >= 21 && ageYears < 60 && npc.savingsCents >= 1500000 && npc.ownedBusinesses.length < 2) {
    scores.push({
      decision: 'start_business',
      score: p.riskTolerance * 0.55 + p.ambition * 0.4 + p.confidence * 0.25 + rng.int(-20, 20),
    });
  }
  if (ageYears >= 22 && npc.savingsCents >= 8000000 && npc.ownedVehicles.length < 2) {
    scores.push({
      decision: 'buy_vehicle',
      score: 30 + (100 - p.financialDiscipline) * 0.3 + p.confidence * 0.25 + rng.int(-15, 20),
    });
  }
  if (ageYears >= 26 && npc.savingsCents >= 35000000 && npc.ownedProperties.length < 2) {
    scores.push({
      decision: 'buy_house',
      score: 40 + p.familyOrientation * 0.35 + p.financialDiscipline * 0.35 + rng.int(-15, 18),
    });
  }
  if (ageYears >= 20 && ageYears <= 45 && npc.tier <= 2) {
    scores.push({
      decision: 'relocate_province',
      score: p.independence * 0.35 + p.riskTolerance * 0.25 + rng.int(-25, 18),
    });
  }
  if (ageYears >= 60 && npc.employmentStatus !== 'retired') {
    scores.push({
      decision: 'retire',
      score: 50 + (ageYears - 60) * 14 + (100 - c.energy) * 0.4 + rng.int(-10, 15),
    });
  }
  scores.push({
    decision: 'save_money',
    score: 35 + p.financialDiscipline * 0.4 + rng.int(-10, 15),
  });

  scores.sort((a, b) => b.score - a.score);
  return scores[0];
}

function maybeTriggerNpcInitiatedEvent(
  h: HumanityState,
  playerAge: number,
  periodKey: string,
  rng: SeededRng
) {
  if (h.pendingEvents.length >= MAX_PENDING_EVENTS) return;
  const candidates = Object.values(h.npcs).filter((n) => n.alive && n.tier === 1);
  if (candidates.length === 0) return;

  // Avoid duplicate pending event from same NPC
  const alreadyPendingIds = new Set(h.pendingEvents.map((e) => e.npcId));
  const eligible = candidates.filter((n) => !alreadyPendingIds.has(n.id));
  if (eligible.length === 0) return;

  const npc = rng.pick(eligible);
  const relLabel = npc.relationToPlayer.toLowerCase();
  const rel = getDirectionalRelationship(h, npc.id, 'player');
  const sentiment = getMemorySentimentScore(npc);

  // Follow-up on active unpaid loan!
  const activeLoan = h.loans.find((l) => l.lenderId === npc.id && l.borrowerId === 'player' && l.status === 'active');
  if (activeLoan && rng.chance(0.55)) {
    const owed = Math.round(activeLoan.remainingCents / 100);
    h.pendingEvents.push({
      id: `npev_loan_${npc.id}_${periodKey}`,
      npcId: npc.id,
      npcName: npc.fullName,
      relationLabel: npc.relationToPlayer,
      category: 'promise_followup',
      title: `Loan Follow-Up from ${npc.firstName}`,
      message: `"Hey, just checking in on the R${owed.toLocaleString('en-ZA')} I lent you earlier. When can you settle it?"`,
      periodKey,
      createdPlayerAge: playerAge,
      resolved: false,
      choices: [
        {
          id: 'repay_now',
          label: `Repay R${owed.toLocaleString('en-ZA')} now`,
          costRands: owed,
          trustDelta: 14,
          respectDelta: 10,
          gratitudeDelta: 8,
          memoryText: `Repaid the R${owed.toLocaleString('en-ZA')} loan in full as promised.`,
          memoryValence: 'positive',
          memoryImportance: 75,
          outcomeText: `${npc.firstName} smiled: "Thank you for keeping your word!"`,
        },
        {
          id: 'ask_more_time',
          label: 'Ask for more time honestly',
          trustDelta: -2,
          resentmentDelta: 4,
          memoryText: 'Asked for extra time to repay the loan.',
          memoryValence: 'neutral',
          memoryImportance: 45,
          outcomeText: `${npc.firstName} sighed: "Alright, just don't forget about it."`,
        },
        {
          id: 'ignore',
          label: 'Ignore the message',
          trustDelta: -12,
          respectDelta: -8,
          resentmentDelta: 15,
          memoryText: 'Ignored follow-up about an unpaid loan.',
          memoryValence: 'negative',
          memoryImportance: 72,
          outcomeText: `${npc.firstName} felt disrespected by the silence.`,
        },
      ],
    });
    return;
  }

  // Mother check-in
  if (/mother|mama|mom/.test(relLabel) && (rel?.periodsSinceContact ?? 0) >= 1 && rng.chance(0.45)) {
    h.pendingEvents.push({
      id: `npev_mom_${npc.id}_${periodKey}`,
      npcId: npc.id,
      npcName: npc.fullName,
      relationLabel: npc.relationToPlayer,
      category: 'family_checkin',
      title: `Message from ${npc.preferredName}`,
      message: `"My child, I haven't heard from you in months. Are you still okay?"`,
      periodKey,
      createdPlayerAge: playerAge,
      resolved: false,
      choices: [
        { id: 'call', label: 'Call her immediately', affectionDelta: 10, trustDelta: 5, gratitudeDelta: 6, happinessDelta: 5, memoryText: 'Called her immediately when she checked in.', memoryValence: 'positive', memoryImportance: 55, outcomeText: 'You spoke warmly for 30 minutes and reassured her.' },
        { id: 'send_money', label: 'Send R500 groceries money', costRands: 500, affectionDelta: 14, gratitudeDelta: 16, respectDelta: 6, memoryText: 'Sent R500 groceries money unprompted.', memoryValence: 'positive', memoryImportance: 70, outcomeText: '"Ngiyabonga my child, God bless you!"' },
        { id: 'busy', label: 'Explain you have been busy', affectionDelta: 2, memoryText: 'Explained work has been hectic.', memoryValence: 'neutral', memoryImportance: 30, outcomeText: 'She understood but reminded you to call more often.' },
        { id: 'ignore', label: 'Ignore the message', affectionDelta: -8, trustDelta: -4, resentmentDelta: 10, memoryText: 'Ignored her message asking if you were okay.', memoryValence: 'negative', memoryImportance: 62, outcomeText: 'She stayed quietly worried about you.' },
      ],
    });
    return;
  }

  // Sibling university registration fee request
  if (/brother|sister|sibling/.test(relLabel) && Math.floor(npc.ageMonths / 12) >= 18 && Math.floor(npc.ageMonths / 12) <= 25 && rng.chance(0.4)) {
    h.pendingEvents.push({
      id: `npev_sib_${npc.id}_${periodKey}`,
      npcId: npc.id,
      npcName: npc.fullName,
      relationLabel: npc.relationToPlayer,
      category: 'financial_request',
      title: `${npc.firstName} Needs Registration Help`,
      message: `"I finally got accepted at university, but I don't have registration money. Can you help me?"`,
      periodKey,
      createdPlayerAge: playerAge,
      resolved: false,
      choices: [
        { id: 'pay_full', label: 'Pay full R4,500 registration', costRands: 4500, affectionDelta: 20, trustDelta: 12, respectDelta: 15, gratitudeDelta: 30, memoryText: 'Paid their full university registration fee (R4,500).', memoryValence: 'positive', memoryImportance: 95, outcomeText: `${npc.firstName} broke down in tears of gratitude. They will never forget this!` },
        { id: 'contribute', label: 'Contribute R1,500', costRands: 1500, affectionDelta: 10, gratitudeDelta: 14, memoryText: 'Contributed R1,500 towards university registration.', memoryValence: 'positive', memoryImportance: 70, outcomeText: `${npc.firstName} thanked you for every rand.` },
        { id: 'find_funding', label: 'Help apply for NSFAS / bursary', affectionDelta: 6, respectDelta: 8, gratitudeDelta: 10, memoryText: 'Sat down and helped apply for university funding.', memoryValence: 'positive', memoryImportance: 65, outcomeText: 'You filled out the bursary applications together.' },
        { id: 'refuse', label: 'Refuse', affectionDelta: -10, resentmentDelta: 14, memoryText: 'Refused to help with university registration.', memoryValence: 'negative', memoryImportance: 76, outcomeText: `${npc.firstName} walked away disappointed.` },
      ],
    });
    return;
  }

  // Partner parenting / domestic discussion
  if (/wife|husband|spouse|partner|girlfriend|boyfriend/.test(relLabel) && rng.chance(0.45)) {
    h.pendingEvents.push({
      id: `npev_prt_${npc.id}_${periodKey}`,
      npcId: npc.id,
      npcName: npc.fullName,
      relationLabel: npc.relationToPlayer,
      category: 'partner_talk',
      title: `Serious Talk with ${npc.firstName}`,
      message: `"We need to talk. I feel like I'm carrying the household alone lately."`,
      periodKey,
      createdPlayerAge: playerAge,
      resolved: false,
      choices: [
        { id: 'apologise', label: 'Apologise & share duties equally', affectionDelta: 10, trustDelta: 10, respectDelta: 8, stressDelta: -4, memoryText: 'Apologised sincerely and agreed to share household duties.', memoryValence: 'positive', memoryImportance: 74, outcomeText: `${npc.firstName} felt heard and relieved.` },
        { id: 'hire_help', label: 'Offer R1,200 household help', costRands: 1200, affectionDelta: 8, gratitudeDelta: 10, memoryText: 'Funded household assistance to ease the burden.', memoryValence: 'positive', memoryImportance: 60, outcomeText: 'The extra help reduced tension immediately.' },
        { id: 'blame_work', label: 'Blame work commitments', affectionDelta: -6, resentmentDelta: 12, memoryText: 'Dismissed household concerns by blaming work.', memoryValence: 'negative', memoryImportance: 65, outcomeText: `${npc.firstName} looked frustrated and went quiet.` },
        { id: 'ignore', label: 'Ignore the conversation', affectionDelta: -12, trustDelta: -10, resentmentDelta: 18, triggerSeparation: (rel?.resentment ?? 0) >= 65, memoryText: 'Ignored a serious conversation about the relationship.', memoryValence: 'negative', memoryImportance: 80, outcomeText: 'The unresolved tension deepened between you.' },
      ],
    });
    return;
  }

  // Friend Bushbuckridge car wash / SA business proposal
  if (npc.group === 'Friends' && playerAge >= 20 && rng.chance(0.4)) {
    const bonusTrust = sentiment > 20 ? 6 : 0;
    h.pendingEvents.push({
      id: `npev_biz_${npc.id}_${periodKey}`,
      npcId: npc.id,
      npcName: npc.fullName,
      relationLabel: npc.relationToPlayer,
      category: 'business_proposal',
      title: `Business Idea from ${npc.firstName}`,
      message: `"Bro, I'm opening a car wash in Bushbuckridge. I need someone to invest R15,000."`,
      periodKey,
      createdPlayerAge: playerAge,
      resolved: false,
      choices: [
        { id: 'plan', label: 'Request a written business plan', respectDelta: 10, trustDelta: 4, memoryText: 'Professionally asked for a business plan before investing.', memoryValence: 'positive', memoryImportance: 55, outcomeText: `${npc.firstName} respected your discipline and promised to draft numbers.` },
        { id: 'invest', label: 'Invest R15,000 as partner', costRands: 15000, affectionDelta: 14, trustDelta: 10 + bonusTrust, gratitudeDelta: 20, isInvestment: true, memoryText: 'Invested R15,000 into the Bushbuckridge car wash venture.', memoryValence: 'positive', memoryImportance: 88, outcomeText: 'You officially became a co-investor in the car wash!' },
        { id: 'decline', label: 'Politely decline', respectDelta: 2, memoryText: 'Declined the car wash investment politely.', memoryValence: 'neutral', memoryImportance: 35, outcomeText: `${npc.firstName} understood and kept it moving.` },
      ],
    });
    return;
  }

  // South African cultural family gathering / stokvel / December holiday event
  if (h.lastCulturePeriodKey !== periodKey && rng.chance(0.4)) {
    h.lastCulturePeriodKey = periodKey;
    const cultural = rng.pick([
      {
        title: 'December Family Gathering',
        message: `"It's December! The whole family is travelling home for braai, groceries and Heritage stories. Can you chip in R1,500?"`,
        cost: 1500,
      },
      {
        title: 'Family Stokvel Contribution',
        message: `"We're starting a family stokvel in January for groceries and emergencies. Joining costs R1,000 per turn."`,
        cost: 1000,
      },
      {
        title: 'Funeral Contribution Request',
        message: `"An elder in the extended family passed on. Everyone is contributing R800 towards catering and transport."`,
        cost: 800,
      },
    ]);
    h.pendingEvents.push({
      id: `npev_cul_${npc.id}_${periodKey}`,
      npcId: npc.id,
      npcName: npc.fullName,
      relationLabel: npc.relationToPlayer,
      category: 'sa_culture',
      title: cultural.title,
      message: cultural.message,
      periodKey,
      createdPlayerAge: playerAge,
      resolved: false,
      choices: [
        { id: 'contribute', label: `Contribute R${cultural.cost.toLocaleString('en-ZA')}`, costRands: cultural.cost, affectionDelta: 12, respectDelta: 10, gratitudeDelta: 16, memoryText: `Contributed R${cultural.cost.toLocaleString('en-ZA')} for ${cultural.title}.`, memoryValence: 'positive', memoryImportance: 68, outcomeText: 'The family deeply appreciated your ubuntu and support.' },
        { id: 'boundary', label: 'Set a polite financial boundary', respectDelta: 4, resentmentDelta: 3, memoryText: `Set a polite financial boundary during ${cultural.title}.`, memoryValence: 'neutral', memoryImportance: 45, outcomeText: 'Some relatives understood, others grumbled quietly.' },
        { id: 'refuse', label: 'Refuse flatly', affectionDelta: -6, resentmentDelta: 10, memoryText: `Refused to participate in ${cultural.title}.`, memoryValence: 'negative', memoryImportance: 58, outcomeText: 'It caused awkward silence at the family table.' },
      ],
    });
  }
}

export interface StepHumanityResult {
  npcUpdatesCount: number;
  deaths: HumanityNpc[];
  newEventsCount: number;
  newNewsCount: number;
}

/**
 * Advances all persistent NPCs by exact unified `elapsedMonths`.
 * Uses tiered processing so 50-500 NPCs run in a fraction of a millisecond on mobile devices.
 */
export function stepHumanityTurn(
  sim: HumanitySimLike,
  elapsedMonths: number,
  seed?: number
): StepHumanityResult {
  const h = ensureHumanityState(sim);
  const safeMonths = Math.max(1, Math.floor(Number.isFinite(elapsedMonths) ? elapsedMonths : 6));
  const periodKey = periodKeyFromAgeMonths(sim.age, sim.months ?? 0);
  if (h.lastProcessedPeriodKey === periodKey) {
    return { npcUpdatesCount: 0, deaths: [], newEventsCount: 0, newNewsCount: 0 };
  }
  h.lastProcessedPeriodKey = periodKey;

  const rng = createSeededRng(seed ?? hashStringToSeed(`${sim.id}:${periodKey}:${h.seedCounter++}`));
  const prevNewsLen = h.newsFeed.length;
  const prevEventsLen = h.pendingEvents.length;
  const deaths: HumanityNpc[] = [];
  let updated = 0;

  for (const npc of Object.values(h.npcs)) {
    if (!npc.alive) {
      continue; // Dead NPCs NEVER age or perform living actions!
    }
    updated++;

    // Exact clock progression!
    npc.ageMonths += safeMonths;
    const ageYears = Math.floor(npc.ageMonths / 12);
    if (ageYears >= 18 && !npc.independentAdult && /child|son|daughter/.test(npc.relationToPlayer.toLowerCase())) {
      npc.independentAdult = true;
      pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'family', `${npc.firstName} turned 18 and became an independent adult.`, 88);
    }

    // Track neglect / friendship deterioration
    const rel = h.relationships[relKey(npc.id, 'player')];
    if (rel) {
      rel.periodsSinceContact += 1;
      if (rel.periodsSinceContact >= 3 && npc.tier <= 2) {
        const neglectLoss = npc.personality.patience >= 65 ? 1 : 3;
        rel.affection = clamp(rel.affection - neglectLoss);
        rel.emotionalCloseness = clamp(rel.emotionalCloseness - 2);
        npc.condition.loneliness = clamp(npc.condition.loneliness + 4);
      }
      rel.friendshipStage = computeFriendshipStage(rel, npc.relationToPlayer);
    }

    // Natural memory decay (only minor events decay; high-importance memories stay relevant forever)
    for (const mem of npc.memories) {
      if (mem.importance < 55 && mem.relevant && rng.chance(0.2)) {
        mem.emotionalImpact = Math.trunc(mem.emotionalImpact * 0.8);
        if (Math.abs(mem.emotionalImpact) <= 2) {
          mem.relevant = false;
        }
      }
      // Forgiving NPCs soften old resolved conflicts gradually
      if (mem.valence === 'negative' && !mem.forgiven && npc.personality.forgiveness >= 65 && rng.chance(0.18)) {
        mem.forgiven = true;
        mem.resolved = true;
      }
    }

    // Tier 3 lightweight update: age + natural mortality only
    if (npc.tier === 3) {
      if (ageYears >= 72 && rng.chance((ageYears - 68) * 0.015)) {
        markNpcDeceased(h, npc, sim.age, periodKey, 'Natural causes');
        deaths.push(npc);
      }
      continue;
    }

    // Personal income & savings progression (real cash flow)
    if (npc.employmentStatus === 'employed' || npc.employmentStatus === 'self_employed') {
      const earned = npc.monthlyIncomeCents * safeMonths;
      const spendRate = 0.88 - (npc.personality.financialDiscipline / 100) * 0.25;
      const expenses = Math.round(earned * Math.max(0.5, Math.min(0.96, spendRate)));
      npc.savingsCents = Math.max(0, npc.savingsCents + earned - expenses);
    } else if (npc.employmentStatus === 'retired') {
      npc.savingsCents = Math.max(0, npc.savingsCents + Math.round(npc.monthlyIncomeCents * safeMonths * 0.1));
    }

    // Emotional recovery / grief evolution
    if (npc.condition.grief > 0) npc.condition.grief = clamp(npc.condition.grief - 6);
    if (npc.condition.anger > 10) npc.condition.anger = clamp(npc.condition.anger - 5);

    // Utility-based independent life decision (Tier 1 every turn; Tier 2 50% chance per turn)
    if (npc.tier === 1 || rng.chance(0.5)) {
      const { decision } = evaluateNpcUtilityDecision(npc, rng);
      npc.lastDecisionPeriodKey = periodKey;

      switch (decision) {
        case 'study_university':
          if (rng.chance(0.32)) {
            if (EDU_RANK[npc.educationLevel] < 3) {
              npc.educationLevel = 'matric';
              pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'education', `${npc.firstName} completed Matric!`, 70);
            } else {
              npc.educationLevel = 'bachelor';
              npc.qualifications.push('University Degree');
              npc.lifeAchievements.push('Graduated from university');
              pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'education', `${npc.fullName} graduated from university!`, 85);
            }
          }
          break;
        case 'find_job':
          if (rng.chance(0.45)) {
            const eligibleJobs = NPC_CAREERS.filter((c) => EDU_RANK[npc.educationLevel] >= EDU_RANK[c.minEdu as HumanityNpc['educationLevel']]);
            const picked = rng.pick(eligibleJobs.length > 0 ? eligibleJobs : NPC_CAREERS);
            npc.employmentStatus = 'employed';
            npc.occupation = picked.title;
            npc.monthlyIncomeCents = picked.monthlyCents;
            npc.careerHistory.push(picked.title);
            npc.condition.happiness = clamp(npc.condition.happiness + 12);
            pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'career', `${npc.fullName} got hired as a ${picked.title}!`, 72);
          }
          break;
        case 'seek_promotion':
          if (rng.chance(0.18)) {
            const boost = Math.round(npc.monthlyIncomeCents * 0.16);
            npc.monthlyIncomeCents += boost;
            npc.condition.satisfaction = clamp(npc.condition.satisfaction + 10);
            npc.lifeAchievements.push(`Promoted in ${npc.occupation}`);
            pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'career', `${npc.fullName} earned a promotion as ${npc.occupation}!`, 68);
          }
          break;
        case 'job_loss_risk':
          if (rng.chance(0.08)) {
            const prevJob = npc.occupation;
            npc.employmentStatus = 'unemployed';
            npc.occupation = 'Job Seeker';
            npc.monthlyIncomeCents = 0;
            npc.condition.stress = clamp(npc.condition.stress + 22);
            npc.condition.happiness = clamp(npc.condition.happiness - 18);
            npc.currentProblems.push(`Lost job as ${prevJob}`);
            pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'career', `${npc.fullName} lost their job as ${prevJob}.`, 78);
          }
          break;
        case 'start_business':
          if (rng.chance(0.2)) {
            const invest = Math.min(npc.savingsCents, 1500000);
            npc.savingsCents -= invest;
            const biz = rng.pick(['Car Wash', 'Hardware Store', 'Kota & Grill Spot', 'Hair Salon', 'Courier Van']);
            npc.ownedBusinesses.push(biz);
            npc.employmentStatus = 'self_employed';
            npc.occupation = `${biz} Owner`;
            npc.monthlyIncomeCents = Math.max(npc.monthlyIncomeCents, rng.int(1800000, 5200000));
            npc.lifeAchievements.push(`Opened a ${biz}`);
            pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'business', `${npc.fullName} opened a ${biz} in ${npc.currentResidence.split(',')[0]}!`, 86);
          }
          break;
        case 'buy_vehicle':
          if (rng.chance(0.22)) {
            const cost = 8000000;
            if (npc.savingsCents >= cost) {
              npc.savingsCents -= cost;
              const car = rng.pick(['VW Polo Vivo', 'Toyota Hilux', 'Hyundai i20', 'BMW 3 Series']);
              npc.ownedVehicles.push(car);
              pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'vehicle', `${npc.fullName} bought a ${car}!`, 62);
            }
          }
          break;
        case 'buy_house':
          if (rng.chance(0.2)) {
            const downPayment = 25000000;
            if (npc.savingsCents >= downPayment) {
              npc.savingsCents -= downPayment;
              npc.ownedProperties.push(`Home in ${npc.currentResidence}`);
              npc.lifeAchievements.push('Purchased a home');
              pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'property', `${npc.fullName} purchased a house in ${npc.currentResidence}!`, 84);
            }
          }
          break;
        case 'relocate_province':
          if (rng.chance(0.14)) {
            const nextPlace = rng.pick(SA_PROVINCES.filter((p) => p !== npc.currentResidence));
            npc.currentResidence = nextPlace;
            pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'relocation', `${npc.fullName} relocated to ${nextPlace}.`, 66);
          }
          break;
        case 'retire':
          if (ageYears >= 60 && npc.employmentStatus !== 'retired') {
            npc.employmentStatus = 'retired';
            npc.occupation = 'Retired';
            npc.monthlyIncomeCents = Math.max(450000, Math.round(npc.monthlyIncomeCents * 0.45));
            npc.lifeAchievements.push('Retired after a long career');
            pushLifeEvent(npc, h.newsFeed, sim.age, periodKey, 'career', `${npc.fullName} retired after years of hard work!`, 82);
          }
          break;
        case 'save_money':
        default:
          break;
      }
    }

    // Natural aging mortality for older NPCs
    if (ageYears >= 68 && rng.chance((ageYears - 64) * 0.014)) {
      markNpcDeceased(h, npc, sim.age, periodKey, rng.pick(['Natural causes', 'Heart failure', 'Short illness']));
      deaths.push(npc);
      // Mirror deceased status back to contacts[]
      const contact = sim.contacts?.find((c) => c.id === npc.id);
      if (contact) contact.alive = false;
    }

    npc.moodLabel = computeMoodLabel(npc.condition, npc.alive);
    promoteOrDemoteNpcTier(npc, h);
  }

  // Trigger at most 1 organic NPC-initiated interaction per turn
  maybeTriggerNpcInitiatedEvent(h, sim.age, periodKey, rng);

  return {
    npcUpdatesCount: updated,
    deaths,
    newEventsCount: Math.max(0, h.pendingEvents.length - prevEventsLen),
    newNewsCount: Math.max(0, h.newsFeed.length - prevNewsLen),
  };
}

export function markNpcDeceased(
  state: HumanityState,
  npc: HumanityNpc,
  playerAge: number,
  periodKey: string,
  cause: string
): void {
  if (!npc.alive) return;
  npc.alive = false;
  npc.deathPeriodKey = periodKey;
  npc.deathAgeYears = Math.floor(npc.ageMonths / 12);
  npc.deathCause = cause;
  npc.moodLabel = 'Deceased';
  pushLifeEvent(
    state.npcs[npc.id],
    state.newsFeed,
    playerAge,
    periodKey,
    'death',
    `${npc.fullName} passed away at age ${npc.deathAgeYears} (${cause}).`,
    100
  );
}

/**
 * Lend real funds from player to NPC (deducts player money, credits NPC savingsCents).
 */
export function lendMoneyToNpc(
  sim: HumanitySimLike,
  npcId: string,
  amountRands: number,
  reason = 'Personal loan'
): { ok: boolean; msg: string } {
  const h = ensureHumanityState(sim);
  const npc = h.npcs[npcId];
  if (!npc) return { ok: false, msg: 'Person not found.' };
  if (!npc.alive) return { ok: false, msg: `${npc.fullName} has passed away.` };
  const cleanAmt = Math.round(amountRands);
  if (!Number.isFinite(cleanAmt) || cleanAmt <= 0) return { ok: false, msg: 'Enter a valid positive amount.' };
  if (sim.money < cleanAmt) return { ok: false, msg: 'Insufficient funds to lend.' };

  const cents = cleanAmt * 100;
  sim.money -= cleanAmt;
  npc.savingsCents += cents;
  const periodKey = periodKeyFromAgeMonths(sim.age, sim.months ?? 0);
  h.loans.push({
    id: `loan_p2n_${npcId}_${h.seedCounter++}`,
    lenderId: 'player',
    borrowerId: npcId,
    principalCents: cents,
    remainingCents: cents,
    createdPeriodKey: periodKey,
    createdPlayerAge: sim.age,
    reason,
    status: 'active',
  });
  recordNpcMemory(h, npcId, {
    eventType: 'loan_received',
    periodKey,
    playerAge: sim.age,
    description: `Lent them R${cleanAmt.toLocaleString('en-ZA')} (${reason}).`,
    emotionalImpact: 45,
    importance: 75,
    valence: 'positive',
    trustImpact: 10,
    respectImpact: 8,
    relationshipImpact: 12,
  });
  return { ok: true, msg: `Lent R${cleanAmt.toLocaleString('en-ZA')} to ${npc.fullName}.` };
}

/**
 * Borrow real funds from NPC — STRICTLY deducts from NPC's actual savingsCents!
 * Prevents money creation and considers relationship, trust, and unpaid loans.
 */
export function borrowMoneyFromNpc(
  sim: HumanitySimLike,
  npcId: string,
  amountRands: number,
  reason = 'Emergency assistance'
): { ok: boolean; msg: string } {
  const h = ensureHumanityState(sim);
  const npc = h.npcs[npcId];
  if (!npc) return { ok: false, msg: 'Person not found.' };
  if (!npc.alive) return { ok: false, msg: `${npc.fullName} has passed away.` };
  const cleanAmt = Math.round(amountRands);
  if (!Number.isFinite(cleanAmt) || cleanAmt <= 0) return { ok: false, msg: 'Enter a valid positive amount.' };

  const cents = cleanAmt * 100;
  if (npc.savingsCents < cents) {
    return {
      ok: false,
      msg: `${npc.firstName} does not have enough available funds to lend R${cleanAmt.toLocaleString('en-ZA')}.`,
    };
  }

  const hasUnpaid = h.loans.some((l) => l.lenderId === npcId && l.borrowerId === 'player' && l.status === 'active');
  const rel = getDirectionalRelationship(h, npcId, 'player');
  const trust = rel?.trust ?? 50;
  const memScore = getMemorySentimentScore(npc);
  if (hasUnpaid && npc.personality.generosity < 80) {
    return { ok: false, msg: `${npc.firstName} reminded you about your unpaid loan first.` };
  }
  if (trust < 35 && memScore < 10) {
    return { ok: false, msg: `${npc.firstName} doesn't trust you enough to lend money right now.` };
  }

  // Real transfer: zero money creation!
  npc.savingsCents -= cents;
  sim.money += cleanAmt;
  const periodKey = periodKeyFromAgeMonths(sim.age, sim.months ?? 0);
  h.loans.push({
    id: `loan_n2p_${npcId}_${h.seedCounter++}`,
    lenderId: npcId,
    borrowerId: 'player',
    principalCents: cents,
    remainingCents: cents,
    createdPeriodKey: periodKey,
    createdPlayerAge: sim.age,
    reason,
    status: 'active',
  });
  recordNpcMemory(h, npcId, {
    eventType: 'loan_given',
    periodKey,
    playerAge: sim.age,
    description: `Lent you R${cleanAmt.toLocaleString('en-ZA')} (${reason}).`,
    emotionalImpact: 10,
    importance: 72,
    valence: 'neutral',
    trustImpact: 2,
  });
  return { ok: true, msg: `${npc.fullName} lent you R${cleanAmt.toLocaleString('en-ZA')} from their savings.` };
}

/**
 * Repay an active loan between player and NPC — transfers real funds cleanly back to NPC savings.
 */
export function repayNpcLoan(
  sim: HumanitySimLike,
  loanId: string,
  amountRands?: number
): { ok: boolean; msg: string } {
  const h = ensureHumanityState(sim);
  const loan = h.loans.find((l) => l.id === loanId);
  if (!loan || loan.status !== 'active') return { ok: false, msg: 'Active loan not found.' };
  if (loan.borrowerId !== 'player') return { ok: false, msg: 'This loan is owed to you, not by you.' };

  const npc = h.npcs[loan.lenderId];
  const dueRands = Math.round(loan.remainingCents / 100);
  const payRands = Math.min(dueRands, Math.round(amountRands ?? dueRands));
  if (!Number.isFinite(payRands) || payRands <= 0) return { ok: false, msg: 'Invalid repayment amount.' };
  if (sim.money < payRands) return { ok: false, msg: 'Insufficient funds to repay this loan.' };

  const payCents = payRands * 100;
  sim.money -= payRands;
  loan.remainingCents = Math.max(0, loan.remainingCents - payCents);
  if (npc) {
    npc.savingsCents += payCents;
  }
  const periodKey = periodKeyFromAgeMonths(sim.age, sim.months ?? 0);
  if (loan.remainingCents === 0) {
    loan.status = 'repaid';
    if (npc) {
      recordNpcMemory(h, npc.id, {
        eventType: 'loan_repaid',
        periodKey,
        playerAge: sim.age,
        description: `Repaid R${payRands.toLocaleString('en-ZA')} loan in full!`,
        emotionalImpact: 40,
        importance: 75,
        valence: 'positive',
        trustImpact: 14,
        respectImpact: 10,
        relationshipImpact: 8,
      });
    }
    return { ok: true, msg: `Loan of R${payRands.toLocaleString('en-ZA')} repaid in full!` };
  }
  return { ok: true, msg: `Paid R${payRands.toLocaleString('en-ZA')} towards loan. Remaining: R${Math.round(loan.remainingCents / 100).toLocaleString('en-ZA')}.` };
}

export function resolveNpcInitiatedEvent(
  sim: HumanitySimLike,
  eventId: string,
  choiceId: string
): { ok: boolean; msg: string; choice?: NpcInitiatedChoice } {
  const h = ensureHumanityState(sim);
  const idx = h.pendingEvents.findIndex((e) => e.id === eventId);
  if (idx === -1) return { ok: false, msg: 'Event not found.' };
  const ev = h.pendingEvents[idx];
  const choice = ev.choices.find((c) => c.id === choiceId);
  if (!choice) return { ok: false, msg: 'Invalid choice.' };
  if (choice.costRands && sim.money < choice.costRands) {
    return { ok: false, msg: `You need R${choice.costRands.toLocaleString('en-ZA')} for this choice.` };
  }

  const npc = h.npcs[ev.npcId];
  const periodKey = periodKeyFromAgeMonths(sim.age, sim.months ?? 0);
  if (choice.costRands) {
    sim.money -= choice.costRands;
    if (npc) npc.savingsCents += choice.costRands * 100;
  }

  // If repaying an active loan via follow-up event, mark loan repaid
  if (ev.category === 'promise_followup' && choice.id === 'repay_now') {
    const activeLoan = h.loans.find((l) => l.lenderId === ev.npcId && l.borrowerId === 'player' && l.status === 'active');
    if (activeLoan) {
      activeLoan.remainingCents = 0;
      activeLoan.status = 'repaid';
    }
  }

  if (npc) {
    const rel = h.relationships[relKey(npc.id, 'player')];
    if (rel) {
      rel.affection = clamp(rel.affection + (choice.affectionDelta ?? 0));
      rel.trust = clamp(rel.trust + (choice.trustDelta ?? 0));
      rel.respect = clamp(rel.respect + (choice.respectDelta ?? 0));
      rel.gratitude = clamp(rel.gratitude + (choice.gratitudeDelta ?? 0));
      rel.resentment = clamp(rel.resentment + (choice.resentmentDelta ?? 0));
      rel.periodsSinceContact = 0;
      rel.lastInteractionPeriodKey = periodKey;
      rel.friendshipStage = computeFriendshipStage(rel, npc.relationToPlayer);
    }
    recordNpcMemory(h, npc.id, {
      eventType: ev.category,
      periodKey,
      playerAge: sim.age,
      description: choice.memoryText,
      emotionalImpact: choice.memoryValence === 'positive' ? 35 : choice.memoryValence === 'negative' ? -40 : 0,
      importance: choice.memoryImportance,
      valence: choice.memoryValence,
      trustImpact: choice.trustDelta,
      respectImpact: choice.respectDelta,
      relationshipImpact: choice.affectionDelta,
    });
    if (choice.triggerSeparation) {
      npc.romanticStatus = 'separated';
      npc.cohabitingWithPlayer = false;
    }
  }

  ev.resolved = true;
  ev.chosenOptionId = choiceId;
  h.pendingEvents.splice(idx, 1);
  h.eventHistory.unshift(ev);
  if (h.eventHistory.length > 40) h.eventHistory.length = 40;

  return { ok: true, msg: choice.outcomeText, choice };
}

export function resolveWorldNewsAction(
  sim: HumanitySimLike,
  newsId: string,
  action: 'congratulate' | 'call' | 'visit' | 'gift' | 'offer_help' | 'ignore'
): { ok: boolean; msg: string } {
  const h = ensureHumanityState(sim);
  const item = h.newsFeed.find((n) => n.id === newsId);
  if (!item) return { ok: false, msg: 'Update not found.' };
  const npc = h.npcs[item.npcId];
  if (!npc) return { ok: false, msg: 'Person not found.' };
  if (!npc.alive && action !== 'visit' && action !== 'ignore') {
    return { ok: false, msg: `${npc.fullName} has passed away.` };
  }

  const periodKey = periodKeyFromAgeMonths(sim.age, sim.months ?? 0);
  if (action === 'gift') {
    if (sim.money < 500) return { ok: false, msg: 'Need R500 to send a gift.' };
    sim.money -= 500;
    npc.savingsCents += 50000;
  } else if (action === 'offer_help') {
    if (sim.money < 1000) return { ok: false, msg: 'Need R1,000 to offer financial assistance.' };
    sim.money -= 1000;
    npc.savingsCents += 100000;
  }

  item.actedUpon = true;
  item.lastActionLabel = action;
  if (action !== 'ignore') {
    const impact = action === 'gift' || action === 'offer_help' ? 35 : 18;
    recordNpcMemory(h, npc.id, {
      eventType: `news_${action}`,
      periodKey,
      playerAge: sim.age,
      description: `Responded (${action.replace('_', ' ')}) to: ${item.headline}`,
      emotionalImpact: impact,
      importance: action === 'offer_help' ? 75 : 50,
      valence: 'positive',
      trustImpact: action === 'offer_help' ? 10 : 4,
      respectImpact: 5,
      relationshipImpact: action === 'offer_help' ? 12 : 6,
    });
  }
  return {
    ok: true,
    msg: action === 'ignore' ? `Ignored update from ${npc.firstName}.` : `You sent a ${action.replace('_', ' ')} to ${npc.fullName}!`,
  };
}

export function attendNpcFuneral(
  sim: HumanitySimLike,
  npcId: string,
  contributionRands = 0
): { ok: boolean; msg: string } {
  const h = ensureHumanityState(sim);
  const npc = h.npcs[npcId];
  if (!npc) return { ok: false, msg: 'Person not found.' };
  if (npc.alive) return { ok: false, msg: `${npc.fullName} is still alive.` };
  const contrib = Math.max(0, Math.round(contributionRands));
  if (contrib > 0 && sim.money < contrib) return { ok: false, msg: 'Insufficient funds for funeral contribution.' };
  if (contrib > 0) sim.money -= contrib;
  npc.funeralAttended = true;
  npc.funeralContributedCents += contrib * 100;
  return {
    ok: true,
    msg: `You attended the funeral of ${npc.fullName}${contrib > 0 ? ` and contributed R${contrib.toLocaleString('en-ZA')}` : ''}. May their soul rest in peace.`,
  };
}

export function visitNpcGrave(sim: HumanitySimLike, npcId: string): { ok: boolean; msg: string } {
  const h = ensureHumanityState(sim);
  const npc = h.npcs[npcId];
  if (!npc) return { ok: false, msg: 'Person not found.' };
  if (npc.alive) return { ok: false, msg: `${npc.fullName} is still alive.` };
  npc.graveVisits += 1;
  return { ok: true, msg: `You visited ${npc.fullName}'s grave and remembered the moments you shared.` };
}

export function validateFamilyTree(state: HumanityState): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const seenEdges = new Set<string>();
  for (const e of state.familyEdges) {
    if (e.fromId === e.toId) {
      errors.push(`Self-referential family edge detected: ${e.fromId} -> ${e.toId} (${e.kind})`);
    }
    const key = `${e.fromId}|${e.toId}|${e.kind}`;
    if (seenEdges.has(key)) {
      errors.push(`Duplicate family edge detected: ${key}`);
    }
    seenEdges.add(key);
  }
  return { valid: errors.length === 0, errors };
}
