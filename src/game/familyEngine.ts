import { formatAgeLabel } from './simEvents';
import { DOMESTIC_EVENTS_CATALOG } from './familyEventsCatalog';
import {
  settleHouseholdPeriodBills,
  type HouseholdSplitMode,
} from '../core/HouseholdBillingEngine';
import { centsToWholeRands } from '../core/TransactionEngine';
import type {
  BehaviouralIncident,
  ChildDomesticProfile,
  ChildStage,
  ContributionAgreement,
  CustodyAgreement,
  DomesticEventChoice,
  DomesticEventTemplate,
  DomesticResponsibility,
  FamilyAchievementDef,
  FamilyExpenseLedgerItem,
  FamilyHealthRecord,
  FamilyHousehold,
  FamilyLifeState,
  HouseholdRule,
  HouseholdRuleCategory,
  MaintenanceObligation,
  PartnerDomesticProfile,
  PartnerMoodLabel,
  PartnerPersonalityTraits,
  PendingDomesticEvent,
  PendingIndoorSmokingIntercept,
  RecentFinancialIncident,
  RelationshipMemory,
} from './familyTypes';

export interface FamilyHostSim {
  alive: boolean;
  age: number;
  months?: number;
  money: number;
  name?: string;
  job?: { title: string; monthlySalary: number } | null;
  livingPlaceId?: string;
  ownedHouses?: { id?: string; name?: string }[];
  stats: {
    health: number;
    happiness: number;
    smarts: number;
    looks: number;
  };
  anger?: number;
  willpower?: number;
  weedAddiction?: number;
  alcoholAddiction?: number;
  smokingAddiction?: number;
  gamblingAddiction?: number;
  drugAddiction?: number;
  deathCause?: string | null;
  familyLife?: FamilyLifeState;
  contacts?: {
    id: string;
    name: string;
    relation: string;
    group?: string;
    status: number;
    alive?: boolean;
    jobTitle?: string;
    isMarried?: boolean;
    isEngaged?: boolean;
    trust?: number;
    affection?: number;
    respect?: number;
    ageOffset?: number;
  }[];
  logs: {
    id: string;
    age: number;
    months?: number;
    text: string;
    tone: 'normal' | 'good' | 'bad' | 'milestone';
  }[];
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function seededStat(seed: number, offset: number, min = 20, max = 92): number {
  const mixed = Math.abs(Math.imul(seed + offset * 7919, 2654435761)) % 1000;
  return min + Math.round((mixed / 999) * (max - min));
}

export function formatCentsRand(cents: number): string {
  const neg = cents < 0;
  const rands = Math.round(Math.abs(cents) / 100);
  return `${neg ? '-' : ''}R${rands.toLocaleString('en-ZA')}`;
}

export function makePeriodKey(age: number, months = 0): string {
  return `a${age}_m${months}`;
}

export function getChildStageFromMonths(ageMonths: number): ChildStage {
  if (ageMonths < 18) return 'infant';
  if (ageMonths < 60) return 'toddler';
  if (ageMonths < 156) return 'child';
  if (ageMonths < 216) return 'teen';
  return 'adult';
}

export function generatePartnerTraits(npcId: string): PartnerPersonalityTraits {
  const s = hashSeed(`traits_${npcId}`);
  return {
    agreeableness: seededStat(s, 1),
    conscientiousness: seededStat(s, 2),
    emotionalStability: seededStat(s, 3),
    extraversion: seededStat(s, 4),
    openness: seededStat(s, 5),
    patience: seededStat(s, 6),
    assertiveness: seededStat(s, 7),
    independence: seededStat(s, 8),
    empathy: seededStat(s, 9),
    financialDiscipline: seededStat(s, 10),
    cleanlinessPreference: seededStat(s, 11),
    parentingCommitment: seededStat(s, 12),
    conflictTolerance: seededStat(s, 13),
    substanceUseTolerance: seededStat(s, 14, 10, 75),
    traditionalism: seededStat(s, 15),
    forgiveness: seededStat(s, 16),
  };
}

export function computePartnerMood(
  partner: PartnerDomesticProfile,
  household: FamilyHousehold
): PartnerMoodLabel {
  if (partner.separationIntention >= 75) return 'Considering separation';
  if (partner.exhaustion >= 82) return 'Exhausted';
  if (partner.anger >= 75) return 'Angry';
  if (partner.stress >= 80 && household.tension >= 65) return 'Overwhelmed';
  if (partner.trust <= 30 && partner.affection <= 40) return 'Emotionally distant';
  if (partner.anger >= 55 || household.tension >= 70) return 'Frustrated';
  if (partner.satisfaction <= 32) return 'Disappointed';
  if (partner.jealousy >= 65 || partner.stress >= 62) return 'Worried';
  if (partner.exhaustion >= 60) return 'Tired';
  if (household.tension >= 48) return 'Annoyed';
  if (partner.affection <= 35) return 'Lonely';
  if (partner.satisfaction >= 85 && partner.affection >= 80) return 'Affectionate';
  if (partner.satisfaction >= 80 && partner.happiness >= 78) return 'Excited';
  if (partner.trust >= 78 && partner.respect >= 78) return 'Grateful';
  if (household.tension <= 20 && partner.stress <= 35) return 'Relaxed';
  return 'Happy';
}

export function buildDefaultHouseholdRules(hasChildren: boolean): HouseholdRule[] {
  const base: HouseholdRule[] = [
    {
      id: 'rule_no_smoking_inside',
      category: 'no_smoking_inside',
      description: 'No smoking inside the home',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'high',
      violationCount: 0,
      consequenceNote: 'Increases odour, reduces trust, raises household tension',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_no_smoking_near_children',
      category: 'no_smoking_near_children',
      description: 'No smoking near children (safety rule)',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'critical',
      violationCount: 0,
      consequenceNote: 'Child respiratory risk & mandatory safeguarding impact',
      lastViolationPeriod: null,
      compliant: true,
      childSafetyMandatory: true,
    },
    {
      id: 'rule_no_gambling_household',
      category: 'no_gambling_household_money',
      description: 'No gambling with essential household money',
      proposedBy: 'partner',
      agreementStatus: 'accepted',
      severity: 'critical',
      violationCount: 0,
      consequenceNote: 'Triggers financial trust event & possible separation',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_no_excessive_alcohol_children',
      category: 'no_excessive_alcohol_children',
      description: 'No excessive alcohol consumption around children',
      proposedBy: 'mutual',
      agreementStatus: hasChildren ? 'accepted' : 'proposed',
      severity: 'high',
      violationCount: 0,
      consequenceNote: 'Creates conflict & lowers child emotional security',
      lastViolationPeriod: null,
      compliant: true,
      childSafetyMandatory: true,
    },
    {
      id: 'rule_shared_cleaning',
      category: 'shared_cleaning',
      description: 'Shared cleaning responsibilities across the household',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'medium',
      violationCount: 0,
      consequenceNote: 'Unshared chores increase partner exhaustion & tension',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_take_out_rubbish',
      category: 'take_out_rubbish',
      description: 'Take out rubbish before it overflows',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'low',
      violationCount: 0,
      consequenceNote: 'Increases odour & drops cleanliness',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_responsible_visitors',
      category: 'responsible_visitors',
      description: 'Communicate before bringing overnight or late visitors',
      proposedBy: 'partner',
      agreementStatus: 'accepted',
      severity: 'medium',
      violationCount: 0,
      consequenceNote: 'Prevents late-night stress & noise clashes',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_quiet_hours',
      category: 'quiet_hours',
      description: 'Respect quiet hours after 10 PM on weekdays',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'low',
      violationCount: 0,
      consequenceNote: 'Protects sleep & children school rest',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_shared_childcare',
      category: 'shared_childcare',
      description: 'Share childcare duties fairly regardless of gender',
      proposedBy: 'mutual',
      agreementStatus: hasChildren ? 'accepted' : 'proposed',
      severity: 'high',
      violationCount: 0,
      consequenceNote: 'Prevents burnout and supports child security',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_pay_bills_on_time',
      category: 'pay_bills_on_time',
      description: 'Pay rent, water & electricity on time',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'high',
      violationCount: 0,
      consequenceNote: 'Unpaid bills generate arrears & stress',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_communicate_overnight',
      category: 'communicate_overnight',
      description: 'Communicate before overnight absences',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'medium',
      violationCount: 0,
      consequenceNote: 'Prevents worry, jealousy & broken trust',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_respect_boundaries',
      category: 'respect_boundaries',
      description: 'Respect personal space and emotional boundaries',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'medium',
      violationCount: 0,
      consequenceNote: 'Keeps respect & affection healthy',
      lastViolationPeriod: null,
      compliant: true,
    },
    {
      id: 'rule_household_hygiene',
      category: 'household_hygiene',
      description: 'Maintain baseline household hygiene & safe food storage',
      proposedBy: 'mutual',
      agreementStatus: 'accepted',
      severity: 'medium',
      violationCount: 0,
      consequenceNote: 'Reduces pest & health risks',
      lastViolationPeriod: null,
      compliant: true,
    },
  ];
  return base;
}

export function buildDefaultResponsibilities(periodIndex: number, children: ChildDomesticProfile[]): DomesticResponsibility[] {
  const list: DomesticResponsibility[] = [
    { id: 'resp_rubbish', title: 'Take Out Rubbish', category: 'cleaning', assignedTo: 'player', duePeriodIndex: periodIndex, completed: false, frequency: 'weekly', costCents: 0, energyCost: 4, timeCostLabel: '15m', importance: 'medium', neglectStreak: 0 },
    { id: 'resp_dishes', title: 'Wash Dishes', category: 'cleaning', assignedTo: 'shared', duePeriodIndex: periodIndex, completed: false, frequency: 'daily', costCents: 0, energyCost: 5, timeCostLabel: '30m', importance: 'medium', neglectStreak: 0 },
    { id: 'resp_kitchen', title: 'Clean The Kitchen', category: 'cleaning', assignedTo: 'partner', duePeriodIndex: periodIndex, completed: false, frequency: 'weekly', costCents: 0, energyCost: 7, timeCostLabel: '45m', importance: 'medium', neglectStreak: 0 },
    { id: 'resp_bathroom', title: 'Clean The Bathroom', category: 'cleaning', assignedTo: 'player', duePeriodIndex: periodIndex, completed: false, frequency: 'weekly', costCents: 4500, energyCost: 9, timeCostLabel: '1h', importance: 'medium', neglectStreak: 0 },
    { id: 'resp_laundry', title: 'Wash & Fold Laundry', category: 'cleaning', assignedTo: 'shared', duePeriodIndex: periodIndex, completed: false, frequency: 'weekly', costCents: 3500, energyCost: 8, timeCostLabel: '1h', importance: 'medium', neglectStreak: 0 },
    { id: 'resp_meals', title: 'Prepare Family Meals', category: 'food', assignedTo: 'shared', duePeriodIndex: periodIndex, completed: false, frequency: 'daily', costCents: 0, energyCost: 7, timeCostLabel: '45m', importance: 'high', neglectStreak: 0 },
    { id: 'resp_groceries', title: 'Buy Monthly Groceries', category: 'food', assignedTo: 'shared', duePeriodIndex: periodIndex, completed: false, frequency: 'monthly', costCents: 0, energyCost: 8, timeCostLabel: '1.5h', importance: 'high', neglectStreak: 0 },
    { id: 'resp_bills', title: 'Pay Household Bills', category: 'finance', assignedTo: 'player', duePeriodIndex: periodIndex, completed: false, frequency: 'monthly', costCents: 0, energyCost: 3, timeCostLabel: '20m', importance: 'high', neglectStreak: 0 },
    { id: 'resp_repair', title: 'Maintain Property & Repairs', category: 'maintenance', assignedTo: 'player', duePeriodIndex: periodIndex, completed: false, frequency: 'monthly', costCents: 25000, energyCost: 10, timeCostLabel: '2h', importance: 'low', neglectStreak: 0 },
  ];

  const hasInfant = children.some((c) => c.stage === 'infant');
  const hasToddlerOrChild = children.some((c) => c.stage === 'toddler' || c.stage === 'child' || c.stage === 'teen');
  if (hasInfant) {
    list.push(
      { id: 'resp_feed_baby', title: 'Feed Baby & Prep Bottles', category: 'childcare', assignedTo: 'shared', duePeriodIndex: periodIndex, completed: false, frequency: 'daily', costCents: 0, energyCost: 8, timeCostLabel: '30m', importance: 'high', neglectStreak: 0, minChildStage: 'infant' },
      { id: 'resp_change_nappy', title: 'Change Nappies', category: 'childcare', assignedTo: 'shared', duePeriodIndex: periodIndex, completed: false, frequency: 'daily', costCents: 0, energyCost: 5, timeCostLabel: '15m', importance: 'high', neglectStreak: 0, minChildStage: 'infant' },
      { id: 'resp_bathe_child', title: 'Bathe Children', category: 'childcare', assignedTo: 'partner', duePeriodIndex: periodIndex, completed: false, frequency: 'daily', costCents: 0, energyCost: 6, timeCostLabel: '25m', importance: 'high', neglectStreak: 0, minChildStage: 'infant' }
    );
  }
  if (hasToddlerOrChild) {
    list.push(
      { id: 'resp_homework', title: 'Assist With Schoolwork', category: 'childcare', assignedTo: 'shared', duePeriodIndex: periodIndex, completed: false, frequency: 'daily', costCents: 0, energyCost: 7, timeCostLabel: '45m', importance: 'high', neglectStreak: 0, minChildStage: 'child' },
      { id: 'resp_bedtime', title: 'Put Children To Bed', category: 'childcare', assignedTo: 'shared', duePeriodIndex: periodIndex, completed: false, frequency: 'daily', costCents: 0, energyCost: 5, timeCostLabel: '30m', importance: 'high', neglectStreak: 0, minChildStage: 'toddler' }
    );
  }
  return list;
}

export function getHomePropertyMeta(sim: FamilyHostSim): { id: string; name: string; rentCents: number; bedrooms: number; owns: boolean } {
  const lid = sim.livingPlaceId ?? 'parents_free';
  if (lid === 'parents_free') return { id: lid, name: "Parents' House", rentCents: 0, bedrooms: 2, owns: false };
  if (lid === 'parents_paid') return { id: lid, name: "Parents' House", rentCents: 120000, bedrooms: 2, owns: false };
  const owned = sim.ownedHouses ?? [];
  if (owned.length > 0) {
    const h = owned[owned.length - 1];
    return { id: h.id ?? `owned_${owned.length}`, name: h.name ?? 'My House', rentCents: 0, bedrooms: 3, owns: true };
  }
  if (lid === 'backroom') return { id: lid, name: 'My House (Township Backroom)', rentCents: 180000, bedrooms: 1, owns: false };
  if (lid === 'one_bed_flat') return { id: lid, name: 'My House (1-Bed Flat)', rentCents: 450000, bedrooms: 1, owns: false };
  if (lid === 'two_bed_apt') return { id: lid, name: 'My House (2-Bed Apartment)', rentCents: 750000, bedrooms: 2, owns: false };
  if (lid === 'townhouse') return { id: lid, name: 'My House (Family Townhouse)', rentCents: 1150000, bedrooms: 3, owns: false };
  if (lid === 'homeless') return { id: lid, name: 'Temporary Shelter', rentCents: 0, bedrooms: 0, owns: false };
  return { id: lid, name: 'My House', rentCents: 350000, bedrooms: 2, owns: false };
}

export function calculateMonthlyExpensesCents(
  sim: FamilyHostSim,
  household: FamilyHousehold,
  children: ChildDomesticProfile[],
  cohabiting: boolean
): Record<FamilyExpenseLedgerItem['category'], number> {
  const prop = getHomePropertyMeta(sim);
  const members = 1 + (cohabiting ? 1 : 0) + children.filter((c) => c.stage !== 'adult').length;
  const infants = children.filter((c) => c.stage === 'infant').length;
  const schoolKids = children.filter((c) => c.stage === 'child' || c.stage === 'teen').length;
  return {
    rent: prop.owns ? 0 : prop.rentCents,
    mortgage: prop.owns ? 350000 : 0,
    electricity: prop.id === 'homeless' ? 0 : 45000 + members * 15000,
    water: prop.id === 'homeless' ? 0 : 25000 + members * 9000,
    groceries: 120000 + members * 65000,
    internet: prop.id === 'parents_free' || prop.id === 'homeless' ? 0 : 39900,
    transport: 45000 + (cohabiting ? 30000 : 0),
    supplies: 18000 + members * 6000,
    cleaning: 14000,
    childcare: children.filter((c) => c.stage === 'toddler').length * 140000,
    nappies: infants * 65000,
    formula: infants * 55000,
    medical: members * 12000,
    school_fees: schoolKids * 95000,
    clothing: members * 18000,
    entertainment: cohabiting ? 30000 : 15000,
    insurance: prop.id === 'homeless' ? 0 : 28000,
    emergency: 0,
    maintenance: prop.owns ? 35000 : 10000,
    child_maintenance: 0,
  };
}

export function ensureFamilyLifeState<T extends FamilyHostSim>(sim: T): FamilyLifeState {
  const existing = sim.familyLife;
  const contacts = sim.contacts ?? [];
  const partnerContact = contacts.find(
    (c) => {
      const rel = (c.relation ?? '').toLowerCase();
      return c.alive !== false && (c.group === 'Partner' || rel.includes('partner') || rel.includes('spouse') || rel.includes('wife') || rel.includes('husband'));
    }
  );
  const childContacts = contacts.filter((c) => {
    if (c.alive === false) return false;
    const rel = (c.relation ?? '').toLowerCase().trim();
    if (rel.includes('friend')) return false;
    return (
      c.group === 'Kids' ||
      rel === 'son' ||
      rel === 'daughter' ||
      rel === 'child' ||
      rel === 'baby' ||
      rel === 'toddler' ||
      rel === 'stepchild' ||
      rel === 'stepson' ||
      rel === 'stepdaughter' ||
      rel === 'adopted child'
    );
  });

  const prop = getHomePropertyMeta(sim);
  const basePeriodIndex = existing?.periodIndex ?? Math.max(0, Math.floor((sim.age * 12 + (sim.months ?? 0)) / 5));

  // Sync children WITHOUT duplicating existing NPC IDs
  const prevChildrenMap = new Map<string, ChildDomesticProfile>(
    (existing?.children ?? []).map((c) => [c.npcId, c])
  );
  const syncedChildren: ChildDomesticProfile[] = childContacts.map((cc) => {
    const prevChild = prevChildrenMap.get(cc.id);
    const estAgeYears = Math.max(0, sim.age + (cc.ageOffset ?? -sim.age));
    const estMonths = prevChild ? prevChild.ageMonths : Math.max(0, estAgeYears * 12);
    const stage = getChildStageFromMonths(estMonths);
    if (prevChild) {
      return { ...prevChild, name: cc.name, stage };
    }
    return {
      npcId: cc.id,
      name: cc.name,
      biologicalParentIds: ['player', ...(partnerContact ? [partnerContact.id] : [])],
      guardianIds: ['player', ...(partnerContact ? [partnerContact.id] : [])],
      householdId: existing?.household.id ?? 'hh_primary',
      birthPeriodIndex: basePeriodIndex,
      ageMonths: estMonths,
      stage,
      health: 92,
      happiness: 85,
      hunger: 20,
      hygiene: 88,
      energy: 85,
      safety: 90,
      emotionalSecurity: 82,
      bondingWithPlayer: clamp(cc.status ?? 75),
      bondingWithPartner: partnerContact ? 78 : 50,
      development: {
        physical: clamp(45 + estAgeYears * 4),
        emotional: clamp(45 + estAgeYears * 4),
        language: clamp(30 + estAgeYears * 5),
        social: clamp(35 + estAgeYears * 4),
        cognitive: clamp(35 + estAgeYears * 5),
        educational: clamp(stage === 'infant' ? 10 : 40 + estAgeYears * 4),
        independence: clamp(stage === 'infant' ? 5 : 15 + estAgeYears * 5),
      },
      medicalConditions: [],
      educationStatus:
        stage === 'infant'
          ? 'At Home Care'
          : stage === 'toddler'
          ? 'Creche / Daycare'
          : stage === 'child'
          ? 'Primary School'
          : stage === 'teen'
          ? 'High School'
          : 'Independent Adult',
      careRequirements:
        stage === 'infant'
          ? ['Feed regularly', 'Change nappies', 'Check-ups']
          : stage === 'toddler'
          ? ['Play & talk', 'Potty training', 'Supervision']
          : stage === 'child'
          ? ['Homework help', 'School supplies', 'Bedtime routine']
          : ['Career talk', 'Emotional support', 'Boundaries'],
      neglectCount: 0,
      safeguardingFlag: false,
      maintenanceCentsPerMonth: 180000,
      visitationSchedule: 'Living in household',
    };
  });

  // Sync Partner Profile without duplication
  let partnerProfile: PartnerDomesticProfile | null = existing?.partnerProfile ?? null;
  if (partnerContact) {
    if (!partnerProfile || partnerProfile.npcId !== partnerContact.id) {
      const traits = generatePartnerTraits(partnerContact.id);
      const isMarried = Boolean(partnerContact.isMarried);
      const isEngaged = Boolean(partnerContact.isEngaged);
      partnerProfile = {
        npcId: partnerContact.id,
        name: partnerContact.name,
        employmentStatus: traits.conscientiousness >= 40 ? 'employed' : 'self_employed',
        monthlyIncomeCents: (5500 + seededStat(hashSeed(partnerContact.id), 21, 0, 16000)) * 100,
        traits,
        relationshipStatus: isMarried ? 'married' : isEngaged ? 'engaged' : 'dating',
        cohabiting: isMarried,
        monthsTogether: isMarried ? 24 : 6,
        satisfaction: clamp(partnerContact.status ?? 70),
        trust: clamp(partnerContact.trust ?? 72),
        affection: clamp(partnerContact.affection ?? 74),
        respect: clamp(partnerContact.respect ?? 70),
        happiness: clamp(partnerContact.status ?? 72),
        anger: 10,
        stress: 22,
        exhaustion: 20,
        jealousy: 12,
        patience: traits.patience,
        financialResponsibility: traits.financialDiscipline,
        parentingInvolvement: traits.parentingCommitment,
        personalBoundaries: [
          'Respect honest communication',
          'Keep home safe and smoke-free indoors',
          'Share domestic workload fairly',
        ],
        activeGrievances: [],
        promises: [],
        separationIntention: 0,
        counsellingActive: false,
        mood: 'Happy',
        lastConflictPeriod: -10,
        escalationLevel: 0,
      };
    } else {
      partnerProfile = {
        ...partnerProfile,
        name: partnerContact.name,
        relationshipStatus: partnerContact.isMarried
          ? 'married'
          : partnerProfile.relationshipStatus === 'separated' || partnerProfile.relationshipStatus === 'divorced'
          ? partnerProfile.relationshipStatus
          : partnerContact.isEngaged
          ? 'engaged'
          : 'dating',
      };
    }
  } else if (partnerProfile && partnerProfile.relationshipStatus !== 'separated' && partnerProfile.relationshipStatus !== 'divorced') {
    partnerProfile = null;
  }

  const household: FamilyHousehold = existing?.household
    ? {
        ...existing.household,
        propertyId: prop.id,
        propertyName: prop.name,
        bedrooms: prop.bedrooms,
        occupancyCapacity: Math.max(1, prop.bedrooms * 2),
        memberIds: [
          'player',
          ...(partnerProfile?.cohabiting ? [partnerProfile.npcId] : []),
          ...syncedChildren.filter((c) => c.stage !== 'adult').map((c) => c.npcId),
        ],
        dependentChildIds: syncedChildren.filter((c) => c.stage !== 'adult').map((c) => c.npcId),
      }
    : {
        id: 'hh_primary',
        propertyId: prop.id,
        propertyName: prop.name,
        primaryResidentId: 'player',
        memberIds: ['player', ...syncedChildren.map((c) => c.npcId)],
        dependentChildIds: syncedChildren.map((c) => c.npcId),
        monthlyIncomeCents: Math.max(0, (sim.job?.monthlySalary ?? 0) * 100),
        monthlyExpensesCents: 0,
        rentOrMortgageCents: prop.owns ? 350000 : prop.rentCents,
        electricityCents: 45000,
        waterCents: 25000,
        groceriesCents: 185000,
        cleanliness: 76,
        odour: 12,
        safety: 82,
        stability: 74,
        happiness: 74,
        tension: 18,
        bedrooms: prop.bedrooms,
        occupancyCapacity: Math.max(1, prop.bedrooms * 2),
        contributionAgreement: 'income_proportional',
        jointAccountCents: 0,
        arrearsCents: 0,
        rules: buildDefaultHouseholdRules(syncedChildren.length > 0),
        responsibilities: buildDefaultResponsibilities(basePeriodIndex, syncedChildren),
        lastChargedPeriodKey: null,
      };

  const expenseMap = calculateMonthlyExpensesCents(sim, household, syncedChildren, Boolean(partnerProfile?.cohabiting));
  household.rentOrMortgageCents = expenseMap.rent + expenseMap.mortgage;
  household.electricityCents = expenseMap.electricity;
  household.waterCents = expenseMap.water;
  household.groceriesCents = expenseMap.groceries;
  household.monthlyIncomeCents =
    Math.max(0, (sim.job?.monthlySalary ?? 0) * 100) +
    (partnerProfile?.cohabiting && partnerProfile.employmentStatus !== 'unemployed'
      ? partnerProfile.monthlyIncomeCents
      : 0);
  household.monthlyExpensesCents = Object.values(expenseMap).reduce((a, b) => a + b, 0);

  if (partnerProfile) {
    partnerProfile = {
      ...partnerProfile,
      mood: computePartnerMood(partnerProfile, household),
    };
  }

  return {
    version: 1,
    periodIndex: basePeriodIndex,
    playerEnergy: existing?.playerEnergy ?? 80,
    household,
    partnerProfile,
    exPartnerProfiles: existing?.exPartnerProfiles ?? [],
    children: syncedChildren,
    memories: existing?.memories ?? [],
    incidents: existing?.incidents ?? [],
    expensesLedger: existing?.expensesLedger ?? [],
    custodyAgreements: existing?.custodyAgreements ?? [],
    maintenanceObligations: existing?.maintenanceObligations ?? [],
    healthRecords: existing?.healthRecords ?? [],
    achievements: existing?.achievements ?? [],
    recentFinancialIncidents: existing?.recentFinancialIncidents ?? [],
    eventCooldowns: existing?.eventCooldowns ?? {},
    pendingDomesticEvent: existing?.pendingDomesticEvent ?? null,
    pendingIndoorSmoking: existing?.pendingIndoorSmoking ?? null,
    generationalLegacy: existing?.generationalLegacy ?? {
      upbringingQuality: 72,
      inheritedValues: ['Ubuntu', 'Resilience'],
      traumaFlags: [],
      generationCount: 1,
    },
  };
}

function addMemory(
  fl: FamilyLifeState,
  mem: Omit<RelationshipMemory, 'id' | 'periodIndex' | 'timestampPeriod'>,
  agePrefix: string
): void {
  fl.memories.unshift({
    ...mem,
    id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    periodIndex: fl.periodIndex,
    timestampPeriod: agePrefix,
  });
  if (fl.memories.length > 80) fl.memories.length = 80;
}

function addIncident(
  fl: FamilyLifeState,
  inc: Omit<BehaviouralIncident, 'id' | 'periodIndex' | 'periodKey'>,
  periodKey: string
): void {
  fl.incidents.unshift({
    ...inc,
    id: `inc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    periodIndex: fl.periodIndex,
    periodKey,
  });
  if (fl.incidents.length > 80) fl.incidents.length = 80;
}

function pushLog<T extends FamilyHostSim>(next: T, text: string, tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal'): void {
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  next.logs.push({
    id: `log_fam_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${text}`,
    tone,
  });
}

function checkAchievements(fl: FamilyLifeState, agePrefix: string): FamilyAchievementDef[] {
  const unlocked: FamilyAchievementDef[] = [];
  const has = (id: string) => fl.achievements.some((a) => a.id === id);
  const unlock = (id: string, title: string, description: string, emoji: string) => {
    if (!has(id)) {
      const def: FamilyAchievementDef = { id, title, description, emoji, unlockedAtPeriod: agePrefix };
      fl.achievements.push(def);
      unlocked.push(def);
    }
  };
  if (fl.partnerProfile?.cohabiting) unlock('ach_move_in', 'Keys Together', 'Built a shared household with your partner.', '🏠');
  if (fl.partnerProfile?.relationshipStatus === 'married') unlock('ach_married', 'Mzansi Union', 'Married your partner.', '💍');
  if (fl.children.length >= 1) unlock('ach_parent', 'Firstborn Pride', 'Welcomed and cared for a child.', '👶');
  if (fl.children.some((c) => c.bondingWithPlayer >= 90)) unlock('ach_super_parent', 'Devoted Parent', 'Reached 90+ bonding with a child.', '🌟');
  if ((fl.partnerProfile?.trust ?? 0) >= 90 && (fl.partnerProfile?.affection ?? 0) >= 90) {
    unlock('ach_solid_rock', 'Unbreakable Trust', '90+ Trust and Affection with your partner.', '💎');
  }
  if (fl.household.cleanliness >= 95) unlock('ach_spotless', 'Spotless Home', 'Reached 95+ household cleanliness.', '✨');
  return unlocked;
}

/**
 * Called by casino/gambling & large outflows so "Household Money Missing" ONLY triggers on real transactions.
 */
export function recordFamilyFinancialEvent<T extends FamilyHostSim>(
  prev: T,
  kind: RecentFinancialIncident['kind'],
  amountRand: number,
  note: string
): T {
  const cents = Math.max(0, Math.round(amountRand * 100));
  if (cents <= 0) return prev;
  const fl = ensureFamilyLifeState(prev);
  const nextFl: FamilyLifeState = {
    ...fl,
    recentFinancialIncidents: [
      {
        id: `fin_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        kind,
        amountCents: cents,
        periodIndex: fl.periodIndex,
        note,
        addressed: false,
      },
      ...fl.recentFinancialIncidents,
    ].slice(0, 20),
  };
  // If partner exists and gambling loss >= R500, impact household tension immediately
  if (kind === 'gambling_loss' && cents >= 50000 && nextFl.partnerProfile) {
    const p = { ...nextFl.partnerProfile };
    p.stress = clamp(p.stress + 8);
    p.trust = clamp(p.trust - 5);
    nextFl.partnerProfile = p;
    nextFl.household = {
      ...nextFl.household,
      tension: clamp(nextFl.household.tension + 8),
    };
    addIncident(nextFl, {
      category: 'gambling_loss',
      description: `Gambled ${formatCentsRand(cents)} (${note})`,
      severity: cents >= 200000 ? 'high' : 'medium',
      relatedNpcId: p.npcId,
      discovered: false,
    }, makePeriodKey(prev.age, prev.months ?? 0));
  }
  return { ...prev, familyLife: nextFl };
}

/**
 * Check if smoking inside should be intercepted BEFORE consumption.
 */
export function shouldInterceptIndoorSmoking<T extends FamilyHostSim>(
  sim: T,
  substance: 'weed' | 'cigarette'
): PendingIndoorSmokingIntercept | null {
  const fl = ensureFamilyLifeState(sim);
  const noInside = fl.household.rules.find(
    (r) => r.category === 'no_smoking_inside' && r.agreementStatus === 'accepted'
  );
  const noKids = fl.household.rules.find(
    (r) => r.category === 'no_smoking_near_children' && r.agreementStatus === 'accepted'
  );
  const hasHouseholdMembers = Boolean(fl.partnerProfile?.cohabiting) || fl.children.some((c) => c.stage !== 'adult');
  if (!hasHouseholdMembers || (!noInside && !noKids)) return null;

  const hasChildrenPresent = fl.children.some((c) => c.stage !== 'adult');
  const partnerName = fl.partnerProfile?.cohabiting ? fl.partnerProfile.name : null;
  const promptText = partnerName
    ? hasChildrenPresent
      ? `${partnerName} asks you not to smoke inside the house, especially around the children.`
      : `${partnerName} reminds you of your agreed rule: no smoking inside the house.`
    : 'You have children living in this home. Smoking indoors creates respiratory health risks.';

  return {
    substance,
    promptText,
    ruleId: noInside?.id ?? noKids?.id ?? 'rule_no_smoking_inside',
    hasChildrenPresent,
    partnerName,
  };
}

export type IndoorSmokingChoiceId =
  | 'smoke_outside'
  | 'smoke_inside'
  | 'dont_smoke'
  | 'conceal'
  | 'discuss_rule'
  | 'seek_help';

export function resolveIndoorSmokingChoice<T extends FamilyHostSim>(
  prev: T,
  intercept: PendingIndoorSmokingIntercept,
  choiceId: IndoorSmokingChoiceId,
  rng: () => number = Math.random
): { state: T; proceedSmoke: boolean; msg: string; tone: 'good' | 'bad' | 'normal' } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const periodKey = makePeriodKey(next.age, next.months ?? 0);
  fl.pendingIndoorSmoking = null;

  let proceedSmoke = false;
  let msg = '';
  let tone: 'good' | 'bad' | 'normal' = 'normal';

  const rule = fl.household.rules.find((r) => r.id === intercept.ruleId);
  const partner = fl.partnerProfile;

  if (choiceId === 'smoke_outside') {
    proceedSmoke = true;
    fl.household.odour = clamp(fl.household.odour + 3);
    if (partner) {
      partner.respect = clamp(partner.respect + 3);
      partner.trust = clamp(partner.trust + 2);
    }
    msg = 'You stepped outside away from the house and children to respect the household boundary.';
    tone = 'normal';
  } else if (choiceId === 'smoke_inside') {
    proceedSmoke = true;
    fl.household.odour = clamp(fl.household.odour + 22);
    fl.household.cleanliness = clamp(fl.household.cleanliness - 6);
    fl.household.tension = clamp(fl.household.tension + 16);
    if (rule) {
      rule.violationCount += 1;
      rule.compliant = false;
      rule.lastViolationPeriod = agePrefix;
    }
    if (partner) {
      const tolFactor = 1.2 - partner.traits.substanceUseTolerance / 100;
      partner.trust = clamp(partner.trust - Math.round(12 * tolFactor));
      partner.respect = clamp(partner.respect - Math.round(10 * tolFactor));
      partner.anger = clamp(partner.anger + Math.round(16 * tolFactor));
      partner.satisfaction = clamp(partner.satisfaction - Math.round(10 * tolFactor));
      partner.escalationLevel = Math.min(5, partner.escalationLevel + 1);
      if (!partner.activeGrievances.includes('Repeated indoor smoking')) {
        partner.activeGrievances.push('Repeated indoor smoking');
      }
      addMemory(fl, {
        npcIds: [partner.npcId],
        category: 'substance_violation',
        summary: `Ignored household rule and smoked ${intercept.substance} inside.`,
        intensity: 65,
        impact: 'negative',
        persistent: (rule?.violationCount ?? 0) >= 2,
        resolved: false,
      }, agePrefix);
    }
    // Respiratory risk for children exposed indoors (NEVER chickenpox!)
    if (intercept.hasChildrenPresent) {
      for (const ch of fl.children) {
        if (ch.stage !== 'adult' && rng() < 0.35) {
          ch.health = clamp(ch.health - 5);
          ch.safety = clamp(ch.safety - 6);
          if (!ch.medicalConditions.some((m) => m.name === 'Mild Respiratory Irritation')) {
            ch.medicalConditions.push({
              id: `med_${Date.now()}_${ch.npcId}`,
              name: 'Mild Respiratory Irritation',
              severity: 'mild',
              causeNote: 'Second-hand indoor smoke exposure',
              diagnosedPeriod: fl.periodIndex,
              treated: false,
              respiratoryRelated: true,
            });
          }
        }
      }
    }
    addIncident(fl, {
      category: 'smoking_indoor',
      description: `Smoked ${intercept.substance} indoors violating household rule`,
      severity: intercept.hasChildrenPresent ? 'critical' : 'high',
      relatedNpcId: partner?.npcId,
      discovered: true,
    }, periodKey);
    msg = 'You ignored the boundary and smoked inside. Odour spiked, rule violated, trust dropped.';
    tone = 'bad';
  } else if (choiceId === 'dont_smoke') {
    proceedSmoke = false;
    next.willpower = clamp((next.willpower ?? 50) + 4);
    if (partner) {
      partner.trust = clamp(partner.trust + 5);
      partner.respect = clamp(partner.respect + 4);
      partner.affection = clamp(partner.affection + 3);
    }
    fl.household.tension = clamp(fl.household.tension - 5);
    msg = 'You decided not to smoke. Willpower +4, partner trust improved!';
    tone = 'good';
  } else if (choiceId === 'conceal') {
    proceedSmoke = true;
    const prevInc = fl.incidents.filter((i) => i.category === 'concealed_smoking' || i.category === 'smoking_indoor').length;
    const discoveryChance = Math.min(0.92, 0.35 + fl.household.odour / 150 + prevInc * 0.12);
    const caught = rng() < discoveryChance;
    fl.household.odour = clamp(fl.household.odour + 14);
    addIncident(fl, {
      category: 'concealed_smoking',
      description: caught
        ? 'Caught trying to conceal indoor smoking'
        : 'Concealed indoor smoking (risk of future discovery)',
      severity: caught ? 'high' : 'medium',
      relatedNpcId: partner?.npcId,
      discovered: caught,
    }, periodKey);
    if (caught && partner) {
      partner.trust = clamp(partner.trust - 18);
      partner.respect = clamp(partner.respect - 14);
      partner.anger = clamp(partner.anger + 20);
      fl.household.tension = clamp(fl.household.tension + 20);
      addMemory(fl, {
        npcIds: [partner.npcId],
        category: 'betrayal',
        summary: 'Tried to hide indoor smoking and got caught lying.',
        intensity: 75,
        impact: 'negative',
        persistent: true,
        resolved: false,
      }, agePrefix);
      msg = 'You tried to hide it, but the smell gave you away! Caught lying — Trust -18.';
      tone = 'bad';
    } else {
      msg = 'You cracked a window and tried to hide the smell. Not caught this time, but dishonesty is recorded.';
      tone = 'normal';
    }
  } else if (choiceId === 'discuss_rule') {
    proceedSmoke = false;
    if (partner) {
      partner.respect = clamp(partner.respect + 6);
      partner.trust = clamp(partner.trust + 4);
    }
    fl.household.tension = clamp(fl.household.tension - 8);
    msg = 'You paused to talk through the smoking boundary calmly. Mutual respect +6.';
    tone = 'good';
  } else {
    // seek_help
    proceedSmoke = false;
    next.willpower = clamp((next.willpower ?? 50) + 7);
    if (partner) {
      partner.trust = clamp(partner.trust + 10);
      partner.affection = clamp(partner.affection + 8);
      partner.respect = clamp(partner.respect + 10);
    }
    fl.household.tension = clamp(fl.household.tension - 12);
    msg = 'You asked for help cutting back. Willpower +7, Partner Trust +10, Affection +8!';
    tone = 'good';
  }

  if (partner) partner.mood = computePartnerMood(partner, fl.household);
  next.familyLife = fl;
  pushLog(next, `🚭 ${msg}`, tone);
  return { state: next, proceedSmoke, msg, tone };
}

export function performCohabitation<T extends FamilyHostSim>(prev: T): { ok: boolean; state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  if (!fl.partnerProfile) return { ok: false, state: prev, msg: 'No active romantic partner found.' };
  if (fl.partnerProfile.cohabiting) return { ok: false, state: prev, msg: `${fl.partnerProfile.name} already lives with you.` };
  fl.partnerProfile.cohabiting = true;
  fl.partnerProfile.satisfaction = clamp(fl.partnerProfile.satisfaction + 12);
  fl.partnerProfile.affection = clamp(fl.partnerProfile.affection + 10);
  fl.household.stability = clamp(fl.household.stability + 10);
  fl.household.memberIds = Array.from(new Set(['player', fl.partnerProfile.npcId, ...fl.household.dependentChildIds]));
  if (fl.household.rules.length === 0) fl.household.rules = buildDefaultHouseholdRules(fl.children.length > 0);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  addMemory(fl, {
    npcIds: [fl.partnerProfile.npcId],
    category: 'cohabitation',
    summary: `Moved in together at ${fl.household.propertyName}.`,
    intensity: 80,
    impact: 'positive',
    persistent: true,
    resolved: true,
  }, agePrefix);
  checkAchievements(fl, agePrefix);
  next.familyLife = fl;
  const msg = `${fl.partnerProfile.name} moved into ${fl.household.propertyName}! Household rules, expenses & chores unlocked.`;
  pushLog(next, `🏠 ${msg}`, 'milestone');
  return { ok: true, state: next, msg };
}

export function triggerSeparationOrDivorce<T extends FamilyHostSim>(prev: T): { ok: boolean; state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  if (!fl.partnerProfile) return { ok: false, state: prev, msg: 'No partner to separate from.' };
  const wasMarried = fl.partnerProfile.relationshipStatus === 'married';
  fl.partnerProfile.relationshipStatus = wasMarried ? 'divorced' : 'separated';
  fl.partnerProfile.cohabiting = false;
  fl.partnerProfile.mood = computePartnerMood(fl.partnerProfile, fl.household);
  fl.household.stability = clamp(fl.household.stability - 18);
  fl.household.tension = clamp(fl.household.tension + 15);
  fl.household.memberIds = fl.household.memberIds.filter((id) => id !== fl.partnerProfile!.npcId);

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  // Create Custody & Child Maintenance obligations automatically if minor children exist
  for (const ch of fl.children) {
    if (ch.stage !== 'adult') {
      if (!fl.custodyAgreements.some((c) => c.childNpcId === ch.npcId)) {
        fl.custodyAgreements.push({
          id: `cust_${ch.npcId}_${Date.now()}`,
          childNpcId: ch.npcId,
          primaryCustodian: 'shared',
          visitationSchedule: 'Every second weekend & alternating school holidays',
          establishedPeriod: agePrefix,
          notes: 'Auto-created on separation; adjust fairly as needed.',
        });
      }
      if (!fl.maintenanceObligations.some((m) => m.childNpcId === ch.npcId && m.active)) {
        const monthlyIncome = Math.max(0, (next.job?.monthlySalary ?? 0) * 100);
        const monthlyMaint = Math.max(80000, Math.round(monthlyIncome * 0.14));
        fl.maintenanceObligations.push({
          id: `maint_${ch.npcId}_${Date.now()}`,
          childNpcId: ch.npcId,
          childName: ch.name,
          payer: 'player',
          recipient: 'partner',
          monthlyAmountCents: monthlyMaint,
          arrearsCents: 0,
          active: true,
          lastChargedPeriodKey: null,
        });
        ch.maintenanceCentsPerMonth = monthlyMaint;
        ch.visitationSchedule = 'Every second weekend & alternating holidays';
      }
    }
  }

  addMemory(fl, {
    npcIds: [fl.partnerProfile.npcId],
    category: 'betrayal',
    summary: wasMarried ? 'Divorced and separated households.' : 'Separated households.',
    intensity: 90,
    impact: 'negative',
    persistent: true,
    resolved: false,
  }, agePrefix);

  next.familyLife = fl;
  const msg = wasMarried
    ? `Divorced ${fl.partnerProfile.name}. Custody & child maintenance agreements updated.`
    : `Separated from ${fl.partnerProfile.name}. Households split & support agreements updated.`;
  pushLog(next, `💔 ${msg}`, 'bad');
  return { ok: true, state: next, msg };
}

export function attemptReconciliation<T extends FamilyHostSim>(prev: T): { ok: boolean; state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  const p = fl.partnerProfile;
  if (!p) return { ok: false, state: prev, msg: 'No partner or ex-partner available.' };
  const score = p.traits.forgiveness * 0.45 + p.affection * 0.35 + p.trust * 0.2;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  if (score >= 42) {
    p.relationshipStatus = 'dating';
    p.cohabiting = true;
    p.separationIntention = Math.max(0, p.separationIntention - 40);
    p.trust = clamp(p.trust + 12);
    p.affection = clamp(p.affection + 14);
    p.anger = clamp(p.anger - 25);
    p.mood = computePartnerMood(p, fl.household);
    fl.household.tension = clamp(fl.household.tension - 22);
    fl.household.stability = clamp(fl.household.stability + 15);
    fl.maintenanceObligations = fl.maintenanceObligations.map((m) => ({ ...m, active: false }));
    addMemory(fl, {
      npcIds: [p.npcId],
      category: 'reconciliation',
      summary: 'Chose to forgive and rebuild the family together.',
      intensity: 80,
      impact: 'positive',
      persistent: true,
      resolved: true,
    }, agePrefix);
    next.familyLife = fl;
    const msg = `${p.name} agreed to reconcile and rebuild your home together!`;
    pushLog(next, `🕊️ ${msg}`, 'milestone');
    return { ok: true, state: next, msg };
  }
  p.anger = clamp(p.anger + 5);
  next.familyLife = fl;
  const msg = `${p.name} is not ready to reconcile yet. Rebuild trust and show consistent change.`;
  pushLog(next, `💔 ${msg}`, 'normal');
  return { ok: false, state: next, msg };
}

export function updateHouseholdRuleAgreement<T extends FamilyHostSim>(
  prev: T,
  ruleId: string,
  status: HouseholdRule['agreementStatus']
): { ok: boolean; state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  const rule = fl.household.rules.find((r) => r.id === ruleId);
  if (!rule) return { ok: false, state: prev, msg: 'Rule not found.' };
  if (rule.childSafetyMandatory && status === 'rejected') {
    return { ok: false, state: prev, msg: 'Child safety rules cannot be rejected.' };
  }
  rule.agreementStatus = status;
  if (fl.partnerProfile) {
    if (status === 'accepted') fl.partnerProfile.trust = clamp(fl.partnerProfile.trust + 4);
    if (status === 'negotiated') fl.partnerProfile.respect = clamp(fl.partnerProfile.respect + 4);
    if (status === 'rejected') fl.household.tension = clamp(fl.household.tension + 8);
    fl.partnerProfile.mood = computePartnerMood(fl.partnerProfile, fl.household);
  }
  next.familyLife = fl;
  const msg = `Rule "${rule.description}" set to ${status}.`;
  pushLog(next, `📜 ${msg}`, status === 'rejected' ? 'bad' : 'normal');
  return { ok: true, state: next, msg };
}

export function completeDomesticResponsibility<T extends FamilyHostSim>(
  prev: T,
  respId: string
): { ok: boolean; state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  const resp = fl.household.responsibilities.find((r) => r.id === respId);
  if (!resp) return { ok: false, state: prev, msg: 'Responsibility not found.' };
  if (resp.completed) return { ok: false, state: prev, msg: 'Already completed this period!' };
  const costRands = Math.round(resp.costCents / 100);
  if (next.money < costRands) return { ok: false, state: prev, msg: `Need R${costRands} to complete ${resp.title}.` };
  next.money -= costRands;
  resp.completed = true;
  resp.neglectStreak = 0;
  fl.playerEnergy = clamp(fl.playerEnergy - resp.energyCost);
  if (resp.category === 'cleaning') {
    fl.household.cleanliness = clamp(fl.household.cleanliness + 10);
    fl.household.odour = clamp(fl.household.odour - 8);
  } else if (resp.category === 'maintenance') {
    fl.household.safety = clamp(fl.household.safety + 8);
    fl.household.stability = clamp(fl.household.stability + 6);
  } else if (resp.category === 'finance') {
    fl.household.stability = clamp(fl.household.stability + 8);
  }
  if (fl.partnerProfile) {
    fl.partnerProfile.exhaustion = clamp(fl.partnerProfile.exhaustion - 8);
    fl.partnerProfile.respect = clamp(fl.partnerProfile.respect + 4);
    fl.partnerProfile.mood = computePartnerMood(fl.partnerProfile, fl.household);
  }
  fl.household.tension = clamp(fl.household.tension - 5);
  next.familyLife = fl;
  const msg = `Completed "${resp.title}"${costRands > 0 ? ` (-R${costRands})` : ''}. Household improved!`;
  pushLog(next, `✅ ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function setContributionAgreement<T extends FamilyHostSim>(
  prev: T,
  agreement: ContributionAgreement
): { state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  fl.household.contributionAgreement = agreement;
  next.familyLife = fl;
  const msg = `Household finance agreement updated to: ${agreement.replace('_', ' ')}.`;
  pushLog(next, `💰 ${msg}`, 'normal');
  return { state: next, msg };
}

export function payHouseholdArrears<T extends FamilyHostSim>(
  prev: T
): { ok: boolean; state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  if (fl.household.arrearsCents <= 0) return { ok: false, state: prev, msg: 'No household arrears owed!' };
  const payCents = Math.min(fl.household.arrearsCents, Math.max(0, Math.round(next.money * 100)));
  if (payCents <= 0) return { ok: false, state: prev, msg: 'Insufficient cash to pay arrears.' };
  next.money = Math.max(0, Math.round((Math.round(next.money * 100) - payCents) / 100));
  fl.household.arrearsCents -= payCents;
  fl.household.stability = clamp(fl.household.stability + 10);
  fl.household.tension = clamp(fl.household.tension - 12);
  if (fl.partnerProfile) fl.partnerProfile.stress = clamp(fl.partnerProfile.stress - 14);
  fl.expensesLedger.unshift({
    id: `led_arr_${Date.now()}`,
    periodKey: makePeriodKey(next.age, next.months ?? 0),
    periodIndex: fl.periodIndex,
    category: 'rent',
    label: 'Arrears Paid',
    amountCents: payCents,
    paidBy: 'player',
    description: `Paid ${formatCentsRand(payCents)} toward household arrears.`,
  });
  next.familyLife = fl;
  const msg = `Paid ${formatCentsRand(payCents)} toward household arrears! Remaining: ${formatCentsRand(fl.household.arrearsCents)}.`;
  pushLog(next, `💰 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export type ParentingActionId =
  | 'feed_baby' | 'change_nappy' | 'bathe_baby' | 'hold_comfort' | 'read_to_child' | 'play_together'
  | 'teach_walk' | 'teach_speak' | 'potty_train' | 'manage_tantrum' | 'bedtime_routine'
  | 'help_homework' | 'school_supplies' | 'pocket_money' | 'sports_day' | 'discuss_hobbies'
  | 'career_chat' | 'peer_pressure_talk' | 'substance_talk' | 'mental_health_check' | 'prepare_adulthood';

export function performParentingAction<T extends FamilyHostSim>(
  prev: T,
  childNpcId: string,
  action: ParentingActionId
): { ok: boolean; state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  const ch = fl.children.find((c) => c.npcId === childNpcId);
  if (!ch) return { ok: false, state: prev, msg: 'Child not found.' };

  const costMap: Partial<Record<ParentingActionId, number>> = {
    school_supplies: 35000,
    pocket_money: 15000,
    feed_baby: 0,
  };
  const costCents = costMap[action] ?? 0;
  const costRands = Math.round(costCents / 100);
  if (next.money < costRands) return { ok: false, state: prev, msg: `Need R${costRands} for this action.` };

  // Strict age-appropriateness validation
  if (ch.stage === 'infant' && ['help_homework', 'career_chat', 'peer_pressure_talk', 'substance_talk', 'prepare_adulthood'].includes(action)) {
    return { ok: false, state: prev, msg: 'Action is not age-appropriate for an infant.' };
  }
  if (ch.stage === 'teen' && ['change_nappy', 'potty_train', 'teach_walk'].includes(action)) {
    return { ok: false, state: prev, msg: 'Action is not age-appropriate for a teenager.' };
  }

  next.money -= costRands;
  ch.bondingWithPlayer = clamp(ch.bondingWithPlayer + 8);
  ch.happiness = clamp(ch.happiness + 8);
  ch.emotionalSecurity = clamp(ch.emotionalSecurity + 7);
  fl.playerEnergy = clamp(fl.playerEnergy - 5);

  if (action === 'feed_baby') ch.hunger = clamp(ch.hunger - 40);
  if (action === 'change_nappy' || action === 'bathe_baby') ch.hygiene = clamp(ch.hygiene + 30);
  if (action === 'teach_walk') ch.development.physical = clamp(ch.development.physical + 10);
  if (action === 'teach_speak' || action === 'read_to_child') ch.development.language = clamp(ch.development.language + 10);
  if (action === 'help_homework' || action === 'school_supplies') ch.development.educational = clamp(ch.development.educational + 10);
  if (action === 'career_chat' || action === 'prepare_adulthood') ch.development.independence = clamp(ch.development.independence + 10);
  if (action === 'mental_health_check' || action === 'hold_comfort') ch.development.emotional = clamp(ch.development.emotional + 10);
  if (action === 'sports_day' || action === 'play_together') ch.development.social = clamp(ch.development.social + 8);

  if (fl.partnerProfile) {
    fl.partnerProfile.respect = clamp(fl.partnerProfile.respect + 3);
    fl.partnerProfile.affection = clamp(fl.partnerProfile.affection + 2);
  }

  const label = action.replace(/_/g, ' ');
  const msg = `Parenting (${ch.name}): ${label}${costRands > 0 ? ` (-R${costRands})` : ''}. Bonding +8, Security +7!`;
  checkAchievements(fl, formatAgeLabel(next.age, next.months ?? 0));
  next.familyLife = fl;
  pushLog(next, `👨‍👩‍👧 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function treatChildCondition<T extends FamilyHostSim>(
  prev: T,
  childNpcId: string,
  conditionId: string,
  facility: FamilyHealthRecord['facility']
): { ok: boolean; state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  const ch = fl.children.find((c) => c.npcId === childNpcId);
  if (!ch) return { ok: false, state: prev, msg: 'Child not found.' };
  const med = ch.medicalConditions.find((m) => m.id === conditionId);
  if (!med) return { ok: false, state: prev, msg: 'Condition not found.' };

  const costCents =
    facility === 'Public Clinic' ? 0 : facility === 'Public Hospital' ? 12000 : 95000;
  const costRands = Math.round(costCents / 100);
  if (next.money < costRands) return { ok: false, state: prev, msg: `Need R${costRands} for ${facility}.` };
  next.money -= costRands;
  med.treated = true;
  ch.health = clamp(ch.health + (facility === 'Private Healthcare' ? 25 : facility === 'Public Hospital' ? 18 : 14));
  ch.emotionalSecurity = clamp(ch.emotionalSecurity + 8);
  ch.medicalConditions = ch.medicalConditions.filter((m) => !m.treated);

  const periodKey = makePeriodKey(next.age, next.months ?? 0);
  fl.healthRecords.unshift({
    id: `hrec_${Date.now()}`,
    npcId: ch.npcId,
    npcName: ch.name,
    condition: med.name,
    facility,
    costCents,
    periodKey,
    outcome: 'Treated and recovering well',
  });
  if (costCents > 0) {
    fl.expensesLedger.unshift({
      id: `led_med_${Date.now()}`,
      periodKey,
      periodIndex: fl.periodIndex,
      category: 'medical',
      label: `${ch.name} (${facility})`,
      amountCents: costCents,
      paidBy: 'player',
      description: `Treated ${med.name}`,
    });
  }
  next.familyLife = fl;
  const msg = `${ch.name} treated for ${med.name} at ${facility}${costRands > 0 ? ` (-R${costRands})` : ' (Free)'}.`;
  pushLog(next, `🩺 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

function interpolateTemplate(template: string, fl: FamilyLifeState): string {
  const partnerName = fl.partnerProfile?.name ?? 'your partner';
  const childName = fl.children[0]?.name ?? 'your child';
  const homeName = fl.household.propertyName;
  const recentFin = fl.recentFinancialIncidents.find((i) => !i.addressed);
  const amount = recentFin ? formatCentsRand(recentFin.amountCents) : 'R1,500';
  return template
    .replace(/\{\{partner\}\}/g, partnerName)
    .replace(/\{\{child\}\}/g, childName)
    .replace(/\{\{home\}\}/g, homeName)
    .replace(/\{\{amount\}\}/g, amount);
}

function isTemplateEligible(t: DomesticEventTemplate, sim: FamilyHostSim, fl: FamilyLifeState): boolean {
  if ((fl.eventCooldowns[t.id] ?? 0) > fl.periodIndex) return false;
  if (t.requiresPartner && !fl.partnerProfile) return false;
  if (t.requiresCohabiting && !fl.partnerProfile?.cohabiting) return false;
  if (t.requiresMarried && fl.partnerProfile?.relationshipStatus !== 'married') return false;
  if (t.requiresSeparated && fl.partnerProfile?.relationshipStatus !== 'separated' && fl.partnerProfile?.relationshipStatus !== 'divorced') return false;
  if (t.requiresChild && fl.children.filter((c) => c.stage !== 'adult').length === 0) return false;
  if (t.requiresChildStage && !fl.children.some((c) => t.requiresChildStage!.includes(c.stage))) return false;
  if (t.requiresHighTension && fl.household.tension < 55) return false;
  if (t.requiresLowTrust && (fl.partnerProfile?.trust ?? 100) > 45) return false;
  if (t.requiresHighExhaustion && (fl.partnerProfile?.exhaustion ?? 0) < 55) return false;
  if (t.requiresLowCleanliness && fl.household.cleanliness > 45) return false;
  if (t.requiresSubstanceHistory && (sim.weedAddiction ?? 0) < 15 && (sim.alcoholAddiction ?? 0) < 15 && (sim.smokingAddiction ?? 0) < 15) return false;
  if (t.requiresFinancialIncident) {
    const match = fl.recentFinancialIncidents.some((f) => f.kind === t.requiresFinancialIncident && !f.addressed);
    if (!match) return false;
  }
  return true;
}

export function resolveDomesticEventChoice<T extends FamilyHostSim>(
  prev: T,
  ev: PendingDomesticEvent,
  choiceId: string
): { state: T; msg: string } {
  const next: T = structuredClone(prev);
  const fl = ensureFamilyLifeState(next);
  const choice: DomesticEventChoice = ev.choices.find((c) => c.id === choiceId) ?? ev.choices[0];
  fl.pendingDomesticEvent = null;

  const costRands = Math.round((choice.costCents ?? 0) / 100);
  if (costRands > 0) {
    const paid = Math.min(Math.max(0, next.money), costRands);
    next.money -= paid;
  }
  if (choice.moneyDeltaCents) {
    const deltaRands = Math.round(choice.moneyDeltaCents / 100);
    if (deltaRands >= 0) {
      next.money += deltaRands;
    } else {
      const loss = Math.min(Math.max(0, next.money), Math.abs(deltaRands));
      next.money -= loss;
    }
  }
  if (choice.energyDelta) fl.playerEnergy = clamp(fl.playerEnergy + choice.energyDelta);
  if (choice.playerHappinessDelta) next.stats.happiness = clamp(next.stats.happiness + choice.playerHappinessDelta);
  if (choice.playerHealthDelta) next.stats.health = clamp(next.stats.health + choice.playerHealthDelta);
  if (choice.playerAngerDelta) next.anger = clamp((next.anger ?? 40) + choice.playerAngerDelta);
  if (choice.playerWillpowerDelta) next.willpower = clamp((next.willpower ?? 50) + choice.playerWillpowerDelta);

  const p = fl.partnerProfile;
  if (p) {
    if (choice.trustDelta) p.trust = clamp(p.trust + choice.trustDelta);
    if (choice.affectionDelta) p.affection = clamp(p.affection + choice.affectionDelta);
    if (choice.respectDelta) p.respect = clamp(p.respect + choice.respectDelta);
    if (choice.satisfactionDelta) p.satisfaction = clamp(p.satisfaction + choice.satisfactionDelta);
    if (choice.partnerExhaustionDelta) p.exhaustion = clamp(p.exhaustion + choice.partnerExhaustionDelta);
    if (choice.partnerStressDelta) p.stress = clamp(p.stress + choice.partnerStressDelta);
    if (choice.partnerAngerDelta) p.anger = clamp(p.anger + choice.partnerAngerDelta);
    if (choice.promiseText) {
      p.promises.push({
        id: `prom_${Date.now()}`,
        description: choice.promiseText,
        category: 'finance',
        madeAtPeriod: ev.triggeredAtPeriodKey,
        duePeriodIndex: fl.periodIndex + 2,
        status: 'active',
      });
    }
    if (choice.triggerCounselling) p.counsellingActive = true;
    p.mood = computePartnerMood(p, fl.household);
  }

  if (choice.tensionDelta) fl.household.tension = clamp(fl.household.tension + choice.tensionDelta);
  if (choice.cleanlinessDelta) fl.household.cleanliness = clamp(fl.household.cleanliness + choice.cleanlinessDelta);
  if (choice.odourDelta) fl.household.odour = clamp(fl.household.odour + choice.odourDelta);
  if (choice.stabilityDelta) fl.household.stability = clamp(fl.household.stability + choice.stabilityDelta);

  if (fl.children.length > 0) {
    const ch = fl.children[0];
    if (choice.childBondDelta) ch.bondingWithPlayer = clamp(ch.bondingWithPlayer + choice.childBondDelta);
    if (choice.childHealthDelta) ch.health = clamp(ch.health + choice.childHealthDelta);
    if (choice.childSecurityDelta) ch.emotionalSecurity = clamp(ch.emotionalSecurity + choice.childSecurityDelta);
    if (choice.childHappinessDelta) ch.happiness = clamp(ch.happiness + choice.childHappinessDelta);
  }

  // Mark linked financial incident as addressed
  if (ev.incidentId) {
    fl.recentFinancialIncidents = fl.recentFinancialIncidents.map((fi) =>
      fi.id === ev.incidentId ? { ...fi, addressed: true } : fi
    );
  }

  if (choice.memoryCategory && p) {
    addMemory(fl, {
      npcIds: [p.npcId],
      category: choice.memoryCategory,
      summary: interpolateTemplate(choice.outcomeText, fl),
      intensity: choice.memoryPersistent ? 80 : 45,
      impact: choice.memoryImpact ?? 'neutral',
      persistent: Boolean(choice.memoryPersistent),
      resolved: choice.memoryImpact === 'positive',
    }, formatAgeLabel(next.age, next.months ?? 0));
  }

  if (costRands > 0) {
    fl.expensesLedger.unshift({
      id: `led_ev_${Date.now()}`,
      periodKey: ev.triggeredAtPeriodKey,
      periodIndex: fl.periodIndex,
      category: 'supplies',
      label: ev.title,
      amountCents: choice.costCents!,
      paidBy: 'player',
      description: choice.label,
    });
  }

  const finalMsg = interpolateTemplate(choice.outcomeText, fl);
  next.familyLife = fl;

  if (choice.triggerCohabitation) {
    return performCohabitation(next);
  }
  if (choice.triggerSeparation) {
    return triggerSeparationOrDivorce(next);
  }
  if (choice.triggerReconciliation) {
    return attemptReconciliation(next);
  }

  pushLog(next, `${ev.emoji} ${ev.title}: ${finalMsg}`, choice.tone ?? 'normal');
  return { state: next, msg: finalMsg };
}

/**
 * Main turn driver — runs ONCE per turn step in ageUpLife().
 * Uses the unified SimulationClock elapsed `periodMonths` (6 mo for ages 12+, 12 mo for ages 0–11).
 * Prevents double-charging via lastChargedPeriodKey and preserves negative cash balances.
 */
export function processFamilyLifeTurn<T extends FamilyHostSim>(
  next: T,
  rng: () => number = Math.random,
  periodMonths: number = 6
): { householdBilled: boolean; playerPaidCents: number; unpaidArrearsCents: number } {
  const safePeriodMonths = Math.max(1, Math.floor(Number.isFinite(periodMonths) ? periodMonths : 6));
  const fl = ensureFamilyLifeState(next);
  const periodKey = makePeriodKey(next.age, next.months ?? 0);
  if (fl.household.lastChargedPeriodKey === periodKey) {
    next.familyLife = fl;
    return { householdBilled: false, playerPaidCents: 0, unpaidArrearsCents: 0 };
  }

  fl.periodIndex += 1;
  fl.household.lastChargedPeriodKey = periodKey;
  fl.playerEnergy = clamp(fl.playerEnergy + 20);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  let householdBilled = false;
  let playerPaidCentsTotal = 0;
  let unpaidArrearsTotal = 0;

  // 1. Age children by EXACT unified elapsed months (fixes child aging slower than parent!)
  for (const ch of fl.children) {
    ch.ageMonths += safePeriodMonths;
    ch.stage = getChildStageFromMonths(ch.ageMonths);
    ch.hunger = clamp(ch.hunger + (ch.stage === 'infant' ? 18 : 10));
    ch.hygiene = clamp(ch.hygiene - 8);
    // Natural development
    ch.development.physical = clamp(ch.development.physical + 3);
    ch.development.language = clamp(ch.development.language + (ch.stage === 'toddler' || ch.stage === 'infant' ? 5 : 2));
    ch.development.cognitive = clamp(ch.development.cognitive + 3);
    ch.development.independence = clamp(ch.development.independence + 2);
  }

  // 2. Partner autonomy, independent balance accrual & memory decay
  const p = fl.partnerProfile;
  if (p) {
    p.monthsTogether += safePeriodMonths;
    // Partner earns their own period income into their independent savings balance
    const partnerEarnedThisPeriod =
      p.employmentStatus !== 'unemployed'
        ? Math.max(0, Math.round(p.monthlyIncomeCents)) * safePeriodMonths
        : 0;
    p.savingsCents = Math.max(0, Math.round(p.savingsCents ?? 0)) + partnerEarnedThisPeriod;

    if (p.cohabiting) {
      // Partner autonomously handles chores assigned to partner/shared
      for (const r of fl.household.responsibilities) {
        if (r.assignedTo === 'partner' && !r.completed && rng() < 0.78) {
          r.completed = true;
          p.exhaustion = clamp(p.exhaustion + Math.round(r.energyCost * 0.7));
          fl.household.cleanliness = clamp(fl.household.cleanliness + 5);
        } else if (!r.completed && r.assignedTo === 'player') {
          r.neglectStreak += 1;
          fl.household.tension = clamp(fl.household.tension + 4);
          p.exhaustion = clamp(p.exhaustion + 6);
        }
        // Reset completion for next period
        r.completed = false;
      }
    }
    // Natural memory intensity decay for minor non-persistent memories
    fl.memories = fl.memories
      .map((m) => (m.persistent ? m : { ...m, intensity: Math.max(0, m.intensity - 8) }))
      .filter((m) => m.intensity > 0);

    // Update separation intention organically
    if (p.trust < 30 && p.satisfaction < 35) {
      p.separationIntention = clamp(p.separationIntention + 12);
    } else if (p.satisfaction >= 70 && p.trust >= 60) {
      p.separationIntention = clamp(p.separationIntention - 8);
    }
    p.mood = computePartnerMood(p, fl.household);
  }

  // 3. Authoritative Household Billing (integer cents, exact elapsed months, NO negative cash wipe!)
  if (p?.cohabiting || fl.children.some((c) => c.stage !== 'adult')) {
    householdBilled = true;
    const monthlyMap = calculateMonthlyExpensesCents(next, fl.household, fl.children, Boolean(p?.cohabiting));
    const totalPeriodCents = Object.values(monthlyMap).reduce((a, b) => a + b, 0) * safePeriodMonths;
    const agreement = fl.household.contributionAgreement;
    const splitMode: HouseholdSplitMode =
      agreement === 'negotiated' || agreement === 'shared_savings'
        ? 'custom'
        : (agreement as HouseholdSplitMode);
    const partnerPeriodIncomeCents =
      p?.cohabiting && p.employmentStatus !== 'unemployed'
        ? Math.max(0, Math.round(p.monthlyIncomeCents)) * safePeriodMonths
        : 0;
    const partnerAvailableFundsCents = p?.cohabiting
      ? Math.max(0, Math.round(p.savingsCents ?? partnerPeriodIncomeCents))
      : 0;

    const settled = settleHouseholdPeriodBills({
      elapsedMonths: safePeriodMonths,
      totalHouseholdExpensesCents: totalPeriodCents,
      splitMode,
      playerAvailableCashCents: Math.round(next.money * 100), // preserves negative balance!
      playerPeriodIncomeCents: Math.max(0, Math.round((next.job?.monthlySalary ?? 0) * 100)) * safePeriodMonths,
      partnerAvailableFundsCents,
      partnerPeriodIncomeCents,
      partnerCohabiting: Boolean(p?.cohabiting),
      existingArrearsCents: fl.household.arrearsCents,
      allowPlayerNegativeCash: false,
    });

    next.money = centsToWholeRands(settled.playerNewCashCents);
    if (p?.cohabiting) {
      p.savingsCents = settled.partnerRemainingFundsCents;
    }
    fl.household.arrearsCents = settled.totalArrearsAfterCents;
    playerPaidCentsTotal = settled.playerActualPaidCents;
    unpaidArrearsTotal = settled.unpaidShortfallCents;

    fl.expensesLedger.unshift({
      id: `led_${safePeriodMonths}mo_${fl.periodIndex}`,
      periodKey,
      periodIndex: fl.periodIndex,
      category: 'groceries',
      label: `${safePeriodMonths}-Month Household Bills & Living`,
      amountCents: settled.playerAssignedShareCents,
      paidBy: settled.unpaidShortfallCents > 0 ? 'arrears' : 'player',
      description: `Total ${formatCentsRand(totalPeriodCents)} (${agreement.replace('_', ' ')} split). Partner paid ${formatCentsRand(settled.partnerActualPaidCents)}. Player paid ${formatCentsRand(settled.playerActualPaidCents)}${settled.unpaidShortfallCents > 0 ? `, Arrears +${formatCentsRand(settled.unpaidShortfallCents)} (${settled.arrearsStage})` : ''}.`,
    });
    if (fl.expensesLedger.length > 60) fl.expensesLedger.length = 60;

    if (settled.unpaidShortfallCents > 0) {
      fl.household.tension = clamp(fl.household.tension + settled.relationshipTensionDelta);
      fl.household.stability = clamp(fl.household.stability - 8);
      if (p) p.stress = clamp(p.stress + settled.stressDelta);
      pushLog(next, `💸 Household arrears increased by ${formatCentsRand(settled.unpaidShortfallCents)} (Total: ${formatCentsRand(fl.household.arrearsCents)}).`, 'bad');
    }
  }

  // 4. Active child maintenance obligations when separated (preserves negative cash balance!)
  for (const m of fl.maintenanceObligations) {
    if (!m.active || m.lastChargedPeriodKey === periodKey) continue;
    m.lastChargedPeriodKey = periodKey;
    const dueCents = m.monthlyAmountCents * safePeriodMonths;
    const rawPlayerCashCents = Math.round(next.money * 100);
    const usableCashCents = Math.max(0, rawPlayerCashCents);
    const paid = Math.min(usableCashCents, dueCents);
    const unpaid = dueCents - paid;
    // Never reset pre-existing negative balance to zero!
    next.money = centsToWholeRands(rawPlayerCashCents - paid);
    m.arrearsCents += unpaid;
    playerPaidCentsTotal += paid;
    unpaidArrearsTotal += unpaid;
    fl.expensesLedger.unshift({
      id: `led_maint_${m.id}_${fl.periodIndex}`,
      periodKey,
      periodIndex: fl.periodIndex,
      category: 'child_maintenance',
      label: `Child Maintenance (${m.childName})`,
      amountCents: dueCents,
      paidBy: unpaid > 0 ? 'arrears' : 'player',
      description: unpaid > 0 ? `Short by ${formatCentsRand(unpaid)}` : 'Paid on schedule',
    });
  }

  // 5. Update cleanliness/odour natural drift & check generational quality
  fl.household.cleanliness = clamp(fl.household.cleanliness - 6);
  fl.household.odour = clamp(Math.max(0, fl.household.odour - 3));
  if (fl.children.length > 0) {
    const avgSec = Math.round(fl.children.reduce((a, c) => a + c.emotionalSecurity, 0) / fl.children.length);
    fl.generationalLegacy.upbringingQuality = avgSec;
  }

  // 6. Trigger 1 eligible domestic event if none is pending
  if (!fl.pendingDomesticEvent && (next.age >= 16 || fl.children.length > 0)) {
    const eligible = DOMESTIC_EVENTS_CATALOG
      .filter((t) => isTemplateEligible(t, next, fl))
      .sort((a, b) => b.priority - a.priority);

    const picked = eligible.find((t) => rng() < t.probability) ?? null;
    if (picked) {
      const finInc = picked.requiresFinancialIncident
        ? fl.recentFinancialIncidents.find((fi) => fi.kind === picked.requiresFinancialIncident && !fi.addressed)
        : undefined;
      fl.eventCooldowns[picked.id] = fl.periodIndex + picked.cooldownPeriods;
      fl.pendingDomesticEvent = {
        eventId: picked.id,
        category: picked.category,
        title: picked.title,
        emoji: picked.emoji,
        story: interpolateTemplate(picked.storyTemplate, fl),
        choices: picked.choices,
        triggeredAtPeriodKey: periodKey,
        incidentId: finInc?.id,
      };
      pushLog(next, `${picked.emoji} Family Event: ${picked.title}`, picked.priority >= 8 ? 'bad' : 'normal');
    }
  }

  checkAchievements(fl, agePrefix);
  next.familyLife = fl;
  return {
    householdBilled,
    playerPaidCents: playerPaidCentsTotal,
    unpaidArrearsCents: unpaidArrearsTotal,
  };
}
