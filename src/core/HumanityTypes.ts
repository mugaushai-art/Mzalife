/**
 * Persistent Humanity Simulation types for MzaLife.
 * 100% local, deterministic, offline-first, rule-based intelligence.
 */

export type SimulationTier = 1 | 2 | 3;

export type FriendshipStage =
  | 'stranger'
  | 'acquaintance'
  | 'casual_friend'
  | 'friend'
  | 'close_friend'
  | 'best_friend'
  | 'lifelong_friend'
  | 'distant_friend'
  | 'former_friend'
  | 'rival'
  | 'enemy';

export type FamilyEdgeKind =
  | 'biological_parent'
  | 'adoptive_parent'
  | 'step_parent'
  | 'guardian'
  | 'sibling'
  | 'half_sibling'
  | 'step_sibling'
  | 'grandparent'
  | 'great_grandparent'
  | 'uncle_aunt'
  | 'cousin'
  | 'niece_nephew'
  | 'spouse'
  | 'former_spouse'
  | 'biological_child'
  | 'adoptive_child'
  | 'grandchild'
  | 'in_law';

export interface NpcPersonality {
  intelligence: number;
  confidence: number;
  ambition: number;
  discipline: number;
  loyalty: number;
  honesty: number;
  empathy: number;
  patience: number;
  jealousy: number;
  humour: number;
  aggression: number;
  generosity: number;
  selfEsteem: number;
  socialConfidence: number;
  emotionalStability: number;
  riskTolerance: number;
  financialDiscipline: number;
  forgiveness: number;
  independence: number;
  familyOrientation: number;
}

export interface NpcEmotionalCondition {
  health: number;
  happiness: number;
  stress: number;
  energy: number;
  loneliness: number;
  anger: number;
  grief: number;
  hope: number;
  motivation: number;
  satisfaction: number;
}

export interface NpcAppearanceSnapshot {
  skinTone?: string;
  hairStyle?: string;
  hairColor?: string;
  gender?: string;
  race?: string;
  [key: string]: string | number | boolean | undefined;
}

export interface NpcLifeEventRecord {
  id: string;
  ageYears: number;
  months: number;
  periodKey: string;
  category:
    | 'education'
    | 'career'
    | 'business'
    | 'finance'
    | 'property'
    | 'vehicle'
    | 'relocation'
    | 'romance'
    | 'family'
    | 'friendship'
    | 'health'
    | 'death'
    | 'culture'
    | 'player';
  description: string;
}

export interface NpcMemory {
  id: string;
  eventType: string;
  periodKey: string;
  playerAge: number;
  npcAge: number;
  participants: string[];
  description: string;
  emotionalImpact: number; // -100..+100
  importance: number; // 1..100 (high importance decays very slowly)
  valence: 'positive' | 'negative' | 'neutral';
  trustImpact: number;
  respectImpact: number;
  relationshipImpact: number;
  resolved: boolean;
  forgiven: boolean;
  relevant: boolean;
}

export interface DirectionalRelationship {
  fromId: string;
  toId: string;
  affection: number; // 0..100
  trust: number;
  respect: number;
  loyalty: number;
  familiarity: number;
  emotionalCloseness: number;
  communication: number;
  resentment: number;
  jealousy: number;
  dependence: number;
  fear: number;
  gratitude: number;
  romanticAttraction: number;
  friendshipStage: FriendshipStage;
  lastInteractionPeriodKey: string | null;
  periodsSinceContact: number;
}

export interface NpcLoanRecord {
  id: string;
  lenderId: string; // 'player' or npcId
  borrowerId: string; // npcId or 'player'
  principalCents: number;
  remainingCents: number;
  createdPeriodKey: string;
  createdPlayerAge: number;
  reason: string;
  status: 'active' | 'repaid' | 'defaulted';
}

export interface HumanityNpc {
  id: string; // permanent unique identity
  sourceContactId?: string;
  firstName: string;
  surname: string;
  preferredName: string;
  fullName: string;
  dateOfBirthPeriodKey: string;
  ageMonths: number;
  gender: 'Male' | 'Female';
  birthplace: string;
  currentResidence: string;
  languages: string[];
  familyBackground: string;
  relationToPlayer: string;
  group: string;
  appearance: NpcAppearanceSnapshot;
  alive: boolean;
  deathPeriodKey: string | null;
  deathAgeYears: number | null;
  deathCause: string | null;
  funeralAttended: boolean;
  funeralContributedCents: number;
  graveVisits: number;

  tier: SimulationTier;
  personality: NpcPersonality;
  condition: NpcEmotionalCondition;

  // Personal life progression
  educationLevel: 'none' | 'primary' | 'high_school' | 'matric' | 'tvet' | 'diploma' | 'bachelor' | 'honours' | 'masters' | 'phd';
  qualifications: string[];
  enrolledSchool: string | null;
  employmentStatus: 'student' | 'unemployed' | 'employed' | 'self_employed' | 'retired';
  occupation: string;
  careerHistory: string[];
  monthlyIncomeCents: number;
  savingsCents: number;
  debtCents: number;
  ownedProperties: string[];
  ownedVehicles: string[];
  ownedBusinesses: string[];
  romanticStatus: 'single' | 'dating' | 'engaged' | 'married' | 'separated' | 'divorced' | 'widowed';
  partnerNpcId: string | null;
  childrenIds: string[];
  friendIds: string[];
  enemyIds: string[];
  ambitions: string[];
  currentProblems: string[];
  lifeAchievements: string[];
  personalBoundaries: string[];
  dealbreakers: string[];
  hobbies: string[];
  cohabitingWithPlayer: boolean;
  independentAdult: boolean;

  // Known discovery flags (player doesn't see hidden numbers automatically)
  revealedPersonality: boolean;
  revealedFinances: boolean;
  lastDecisionPeriodKey: string | null;

  // Persistent memory & timeline
  memories: NpcMemory[];
  lifeHistory: NpcLifeEventRecord[];

  // Directional relationships (NPC -> Player, Player -> NPC stored inside HumanityState)
  moodLabel: string;
}

export interface FamilyTreeEdge {
  id: string;
  fromId: string;
  toId: string;
  kind: FamilyEdgeKind;
  active: boolean;
}

export interface NpcInitiatedChoice {
  id: string;
  label: string;
  costRands?: number;
  affectionDelta?: number;
  trustDelta?: number;
  respectDelta?: number;
  gratitudeDelta?: number;
  resentmentDelta?: number;
  happinessDelta?: number;
  stressDelta?: number;
  memoryText: string;
  memoryValence: 'positive' | 'negative' | 'neutral';
  memoryImportance: number;
  outcomeText: string;
  isLoanOffer?: boolean;
  isInvestment?: boolean;
  isPromise?: boolean;
  triggerCohabitation?: boolean;
  triggerSeparation?: boolean;
}

export interface NpcInitiatedEvent {
  id: string;
  npcId: string;
  npcName: string;
  relationLabel: string;
  category:
    | 'family_checkin'
    | 'financial_request'
    | 'partner_talk'
    | 'business_proposal'
    | 'sa_culture'
    | 'friendship'
    | 'funeral'
    | 'promise_followup';
  title: string;
  message: string;
  periodKey: string;
  createdPlayerAge: number;
  resolved: boolean;
  chosenOptionId?: string;
  choices: NpcInitiatedChoice[];
}

export interface LivingWorldNewsItem {
  id: string;
  npcId: string;
  npcName: string;
  relationLabel: string;
  periodKey: string;
  playerAge: number;
  headline: string;
  category: NpcLifeEventRecord['category'];
  priority: number; // higher = more important
  actedUpon: boolean;
  lastActionLabel?: string;
}

export interface HumanityState {
  version: number;
  npcs: Record<string, HumanityNpc>;
  relationships: Record<string, DirectionalRelationship>; // key: `${fromId}->${toId}`
  familyEdges: FamilyTreeEdge[];
  loans: NpcLoanRecord[];
  pendingEvents: NpcInitiatedEvent[];
  eventHistory: NpcInitiatedEvent[];
  newsFeed: LivingWorldNewsItem[];
  lastProcessedPeriodKey: string | null;
  lastCulturePeriodKey: string | null;
  seedCounter: number;
}
