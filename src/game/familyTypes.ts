export type ContributionAgreement =
  | 'equal'
  | 'income_proportional'
  | 'single_income'
  | 'negotiated'
  | 'shared_savings'
  | 'separate'
  | 'joint_account';

export type PartnerMoodLabel =
  | 'Happy'
  | 'Affectionate'
  | 'Relaxed'
  | 'Excited'
  | 'Grateful'
  | 'Tired'
  | 'Exhausted'
  | 'Worried'
  | 'Disappointed'
  | 'Frustrated'
  | 'Annoyed'
  | 'Angry'
  | 'Lonely'
  | 'Emotionally distant'
  | 'Overwhelmed'
  | 'Considering separation';

export type ChildStage = 'infant' | 'toddler' | 'child' | 'teen' | 'adult';

export type HouseholdRuleCategory =
  | 'no_smoking_inside'
  | 'no_smoking_near_children'
  | 'no_excessive_alcohol_children'
  | 'no_gambling_household_money'
  | 'shared_cleaning'
  | 'take_out_rubbish'
  | 'responsible_visitors'
  | 'quiet_hours'
  | 'shared_childcare'
  | 'pay_bills_on_time'
  | 'communicate_overnight'
  | 'respect_boundaries'
  | 'household_hygiene';

export type DomesticEventCategory =
  | 'cohabitation'
  | 'pregnancy'
  | 'childbirth'
  | 'parenting'
  | 'cleaning'
  | 'finances'
  | 'employment'
  | 'exhaustion'
  | 'substance_use'
  | 'trust'
  | 'dishonesty'
  | 'arguments'
  | 'affection'
  | 'celebrations'
  | 'emergencies'
  | 'extended_family'
  | 'child_development'
  | 'schooling'
  | 'housing'
  | 'separation'
  | 'reconciliation'
  | 'maintenance'
  | 'custody'
  | 'marriage'
  | 'bereavement';

export interface PartnerPersonalityTraits {
  agreeableness: number;
  conscientiousness: number;
  emotionalStability: number;
  extraversion: number;
  openness: number;
  patience: number;
  assertiveness: number;
  independence: number;
  empathy: number;
  financialDiscipline: number;
  cleanlinessPreference: number;
  parentingCommitment: number;
  conflictTolerance: number;
  substanceUseTolerance: number;
  traditionalism: number;
  forgiveness: number;
}

export interface PartnerPromise {
  id: string;
  description: string;
  category: HouseholdRuleCategory | 'general' | 'finance' | 'parenting' | 'substance';
  madeAtPeriod: string;
  duePeriodIndex: number;
  status: 'active' | 'kept' | 'broken';
}

export interface RelationshipMemory {
  id: string;
  npcIds: string[];
  category:
    | 'broken_promise'
    | 'financial_dishonesty'
    | 'missed_birthday'
    | 'parenting'
    | 'illness_support'
    | 'argument'
    | 'substance_violation'
    | 'kindness'
    | 'achievement'
    | 'betrayal'
    | 'reconciliation'
    | 'financial_support'
    | 'neglect'
    | 'cohabitation'
    | 'marriage';
  summary: string;
  timestampPeriod: string;
  periodIndex: number;
  intensity: number; // 0..100
  impact: 'positive' | 'negative' | 'neutral';
  persistent: boolean;
  resolved: boolean;
}

export interface PartnerDomesticProfile {
  npcId: string;
  name: string;
  employmentStatus: 'employed' | 'unemployed' | 'self_employed' | 'student';
  monthlyIncomeCents: number;
  savingsCents?: number;
  traits: PartnerPersonalityTraits;
  relationshipStatus: 'dating' | 'engaged' | 'married' | 'separated' | 'divorced';
  cohabiting: boolean;
  monthsTogether: number;
  satisfaction: number;
  trust: number;
  affection: number;
  respect: number;
  happiness: number;
  anger: number;
  stress: number;
  exhaustion: number;
  jealousy: number;
  patience: number;
  financialResponsibility: number;
  parentingInvolvement: number;
  personalBoundaries: string[];
  activeGrievances: string[];
  promises: PartnerPromise[];
  separationIntention: number; // 0..100
  counsellingActive: boolean;
  mood: PartnerMoodLabel;
  lastConflictPeriod: number;
  escalationLevel: number; // 0..5
}

export interface ChildMedicalCondition {
  id: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  causeNote: string;
  diagnosedPeriod: number;
  treated: boolean;
  respiratoryRelated: boolean;
}

export interface ChildDomesticProfile {
  npcId: string;
  name: string;
  biologicalParentIds: string[];
  guardianIds: string[];
  householdId: string;
  birthPeriodIndex: number;
  ageMonths: number;
  stage: ChildStage;
  health: number;
  happiness: number;
  hunger: number; // 0=full, 100=starving
  hygiene: number;
  energy: number;
  safety: number;
  emotionalSecurity: number;
  bondingWithPlayer: number;
  bondingWithPartner: number;
  development: {
    physical: number;
    emotional: number;
    language: number;
    social: number;
    cognitive: number;
    educational: number;
    independence: number;
  };
  medicalConditions: ChildMedicalCondition[];
  educationStatus: string;
  careRequirements: string[];
  neglectCount: number;
  safeguardingFlag: boolean;
  maintenanceCentsPerMonth: number;
  visitationSchedule: string;
}

export interface HouseholdRule {
  id: string;
  category: HouseholdRuleCategory;
  description: string;
  proposedBy: 'player' | 'partner' | 'mutual';
  agreementStatus: 'accepted' | 'proposed' | 'negotiated' | 'rejected';
  severity: 'low' | 'medium' | 'high' | 'critical';
  violationCount: number;
  consequenceNote: string;
  lastViolationPeriod: string | null;
  compliant: boolean;
  childSafetyMandatory?: boolean;
}

export interface DomesticResponsibility {
  id: string;
  title: string;
  category: 'cleaning' | 'food' | 'finance' | 'maintenance' | 'childcare';
  assignedTo: 'player' | 'partner' | 'shared';
  duePeriodIndex: number;
  completed: boolean;
  frequency: 'daily' | 'weekly' | 'monthly';
  costCents: number;
  energyCost: number;
  timeCostLabel: string;
  importance: 'low' | 'medium' | 'high';
  neglectStreak: number;
  minChildStage?: ChildStage;
}

export interface FamilyExpenseLedgerItem {
  id: string;
  periodKey: string;
  periodIndex: number;
  category:
    | 'rent'
    | 'mortgage'
    | 'electricity'
    | 'water'
    | 'groceries'
    | 'internet'
    | 'transport'
    | 'supplies'
    | 'cleaning'
    | 'childcare'
    | 'nappies'
    | 'formula'
    | 'medical'
    | 'school_fees'
    | 'clothing'
    | 'entertainment'
    | 'insurance'
    | 'emergency'
    | 'maintenance'
    | 'child_maintenance';
  label: string;
  amountCents: number;
  paidBy: 'player' | 'partner' | 'joint' | 'arrears';
  description: string;
}

export interface BehaviouralIncident {
  id: string;
  periodKey: string;
  periodIndex: number;
  category: 'smoking_indoor' | 'concealed_smoking' | 'gambling_loss' | 'alcohol_excess' | 'neglect' | 'dishonesty' | 'rule_violation' | 'conflict' | 'kindness' | 'reconciliation';
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  relatedNpcId?: string;
  discovered: boolean;
}

export interface CustodyAgreement {
  id: string;
  childNpcId: string;
  primaryCustodian: 'player' | 'partner' | 'shared';
  visitationSchedule: string;
  establishedPeriod: string;
  notes: string;
}

export interface MaintenanceObligation {
  id: string;
  childNpcId: string;
  childName: string;
  payer: 'player' | 'partner';
  recipient: 'player' | 'partner';
  monthlyAmountCents: number;
  arrearsCents: number;
  active: boolean;
  lastChargedPeriodKey: string | null;
}

export interface FamilyHealthRecord {
  id: string;
  npcId: string;
  npcName: string;
  condition: string;
  facility: 'Public Clinic' | 'Public Hospital' | 'Private Healthcare';
  costCents: number;
  periodKey: string;
  outcome: string;
}

export interface FamilyAchievementDef {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlockedAtPeriod?: string;
}

export interface RecentFinancialIncident {
  id: string;
  kind: 'gambling_loss' | 'large_spend' | 'late_rent' | 'alcohol_spend' | 'unpaid_bills';
  amountCents: number;
  periodIndex: number;
  note: string;
  addressed: boolean;
}

export interface DomesticEventChoice {
  id: string;
  label: string;
  sublabel: string;
  outcomeText: string;
  costCents?: number;
  moneyDeltaCents?: number;
  energyDelta?: number;
  playerHappinessDelta?: number;
  playerHealthDelta?: number;
  playerAngerDelta?: number;
  playerWillpowerDelta?: number;
  trustDelta?: number;
  affectionDelta?: number;
  respectDelta?: number;
  satisfactionDelta?: number;
  partnerExhaustionDelta?: number;
  partnerStressDelta?: number;
  partnerAngerDelta?: number;
  tensionDelta?: number;
  cleanlinessDelta?: number;
  odourDelta?: number;
  stabilityDelta?: number;
  childBondDelta?: number;
  childHealthDelta?: number;
  childSecurityDelta?: number;
  childHappinessDelta?: number;
  memoryCategory?: RelationshipMemory['category'];
  memoryImpact?: RelationshipMemory['impact'];
  memoryPersistent?: boolean;
  triggerCohabitation?: boolean;
  triggerMarriage?: boolean;
  triggerCounselling?: boolean;
  triggerSeparation?: boolean;
  triggerReconciliation?: boolean;
  ruleCategoryToAdd?: HouseholdRuleCategory;
  promiseText?: string;
  tone?: 'good' | 'bad' | 'normal' | 'milestone';
}

export interface DomesticEventTemplate {
  id: string;
  category: DomesticEventCategory;
  title: string;
  emoji: string;
  priority: number; // 1..10
  probability: number; // 0..1
  cooldownPeriods: number;
  requiresPartner?: boolean;
  requiresCohabiting?: boolean;
  requiresMarried?: boolean;
  requiresSeparated?: boolean;
  requiresChild?: boolean;
  requiresChildStage?: ChildStage[];
  requiresExtendedFamily?: boolean;
  requiresFinancialIncident?: RecentFinancialIncident['kind'];
  requiresHighTension?: boolean;
  requiresLowTrust?: boolean;
  requiresHighExhaustion?: boolean;
  requiresSubstanceHistory?: boolean;
  requiresLowCleanliness?: boolean;
  storyTemplate: string; // Supports {{partner}}, {{child}}, {{home}}, {{amount}}
  choices: DomesticEventChoice[];
}

export interface PendingDomesticEvent {
  eventId: string;
  category: DomesticEventCategory;
  title: string;
  emoji: string;
  story: string;
  choices: DomesticEventChoice[];
  triggeredAtPeriodKey: string;
  incidentId?: string;
}

export interface PendingIndoorSmokingIntercept {
  substance: 'weed' | 'cigarette';
  promptText: string;
  ruleId: string;
  hasChildrenPresent: boolean;
  partnerName: string | null;
}

export interface FamilyHousehold {
  id: string;
  propertyId: string;
  propertyName: string;
  primaryResidentId: string;
  memberIds: string[];
  dependentChildIds: string[];
  monthlyIncomeCents: number;
  monthlyExpensesCents: number;
  rentOrMortgageCents: number;
  electricityCents: number;
  waterCents: number;
  groceriesCents: number;
  cleanliness: number; // 0..100
  odour: number; // 0..100 (higher = worse)
  safety: number; // 0..100
  stability: number; // 0..100
  happiness: number; // 0..100
  tension: number; // 0..100
  bedrooms: number;
  occupancyCapacity: number;
  contributionAgreement: ContributionAgreement;
  jointAccountCents: number;
  arrearsCents: number;
  rules: HouseholdRule[];
  responsibilities: DomesticResponsibility[];
  lastChargedPeriodKey: string | null;
}

export interface FamilyLifeState {
  version: number;
  periodIndex: number;
  playerEnergy: number; // 0..100
  household: FamilyHousehold;
  partnerProfile: PartnerDomesticProfile | null;
  exPartnerProfiles: PartnerDomesticProfile[];
  children: ChildDomesticProfile[];
  memories: RelationshipMemory[];
  incidents: BehaviouralIncident[];
  expensesLedger: FamilyExpenseLedgerItem[];
  custodyAgreements: CustodyAgreement[];
  maintenanceObligations: MaintenanceObligation[];
  healthRecords: FamilyHealthRecord[];
  achievements: FamilyAchievementDef[];
  recentFinancialIncidents: RecentFinancialIncident[];
  eventCooldowns: Record<string, number>; // eventId -> nextEligiblePeriodIndex
  pendingDomesticEvent: PendingDomesticEvent | null;
  pendingIndoorSmoking: PendingIndoorSmokingIntercept | null;
  generationalLegacy: {
    upbringingQuality: number; // 0..100
    inheritedValues: string[];
    traumaFlags: string[];
    generationCount: number;
  };
}
