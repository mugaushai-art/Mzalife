// Public data structures & extension contracts for MZANSILIFE v0.7 — THE LIVING NATION UPDATE

export type WorldProvinceId =
  | 'gauteng'
  | 'western_cape'
  | 'kwazulu_natal'
  | 'eastern_cape'
  | 'free_state'
  | 'limpopo'
  | 'mpumalanga'
  | 'north_west'
  | 'northern_cape';

export type EconomicCyclePhase =
  | 'Expansion'
  | 'Boom'
  | 'Slowdown'
  | 'Recession'
  | 'Recovery';

export type IndustryId =
  | 'agriculture'
  | 'mining'
  | 'manufacturing'
  | 'construction'
  | 'technology'
  | 'banking_finance'
  | 'retail'
  | 'healthcare'
  | 'education'
  | 'tourism'
  | 'logistics'
  | 'telecommunications'
  | 'energy'
  | 'entertainment'
  | 'professional_services'
  | 'public_administration';

export type NewsCategoryId =
  | 'National'
  | 'Provincial'
  | 'Economy'
  | 'Business'
  | 'Politics'
  | 'Technology'
  | 'Education'
  | 'Healthcare'
  | 'Sports'
  | 'Entertainment'
  | 'Infrastructure'
  | 'Weather';

export type SettlementType = 'City' | 'Town' | 'Rural';

export interface LocationEntry {
  id: string;
  name: string;
  provinceId: WorldProvinceId;
  settlementType: SettlementType;
  costMultiplier: number;
  jobMultiplier: number;
  infraBonus: number;
  vibe: string;
}

export interface ProvinceDef {
  id: WorldProvinceId;
  name: string;
  capital: string;
  basePopulationMillions: number;
  baseCostOfLiving: number;
  baseHousingMultiplier: number;
  baseEmploymentDemand: number;
  educationAccess: number;
  healthcareAccess: number;
  infrastructureScore: number;
  transportScore: number;
  urbanRuralMix: number; // % urban
  dominantIndustries: IndustryId[];
  vibe: string;
}

export interface ProvinceSimState {
  id: WorldProvinceId;
  name: string;
  populationMillions: number;
  costOfLiving: number;
  housingCostMultiplier: number;
  employmentDemand: number;
  educationAccess: number;
  healthcareAccess: number;
  infrastructureScore: number;
  transportScore: number;
  regionalGrowthRate: number;
  droughtLevel: number; // 0-100
  floodRiskLevel: number; // 0-100
  localDisruptionLabel: string | null;
}

export interface IndustryDef {
  id: IndustryId;
  name: string;
  emoji: string;
  baseGrowthRate: number; // annual % e.g. 2.5
  baseEmploymentDemand: number; // 0-100
  baseSalaryModifier: number; // 0.85 - 1.35
  baseBusinessOpportunity: number; // 0-100
  economicSensitivity: number; // 0.3 - 1.5
  techAdoption: number; // 0-100
  strongProvinces: WorldProvinceId[];
  description: string;
}

export interface IndustryState {
  id: IndustryId;
  name: string;
  growthRate: number;
  employmentDemand: number;
  salaryModifier: number;
  businessOpportunity: number;
  techAdoption: number;
  cycleImpactLabel: string;
}

export interface EconomyIndicators {
  cyclePhase: EconomicCyclePhase;
  cycleAgePeriods: number;
  gdpGrowthRate: number; // bounded -6.0 to +7.0 (%)
  inflationRate: number; // bounded 2.0 to 12.0 (%)
  cpiIndex: number; // cumulative bounded index starting at 1.0
  unemploymentRate: number; // bounded 14.0 to 42.0 (%)
  repoRate: number; // SARB policy rate 4.0 to 15.0 (%)
  primeLendingRate: number; // repo + 3.5%
  savingsInterestRate: number; // repo - 1.2%
  usdZarRate: number; // bounded 13.5 to 24.5
  consumerConfidence: number; // 15 to 92
  businessConfidence: number; // 15 to 92
  housingMarketIndex: number; // 0.70 to 2.20
}

export interface PolicyState {
  payeTaxMultiplier: number; // 0.80 to 1.25 (1.0 = baseline)
  corporateTaxRate: number; // 0.18 to 0.34 (default 0.27)
  vatRate: number; // 0.12 to 0.18 (default 0.15)
  infrastructureFunding: number; // 20 to 100
  educationFunding: number; // 20 to 100
  healthcareFunding: number; // 20 to 100
  socialAssistanceFunding: number; // 20 to 100
  economicDevelopmentFunding: number; // 20 to 100
}

export interface GovernmentState {
  administrationName: string;
  mandateStartYear: number;
  nextElectionYear: number;
  termIndex: number;
  publicApproval: number; // 15 to 90
  servicePerformance: number; // 20 to 95
  fiscalStability: number; // 20 to 95
  focusPriority: 'Infrastructure' | 'Jobs & Growth' | 'Social & Health' | 'Education & Tech';
  policies: PolicyState;
  lastElectionSummary: string;
  totalElectionsHeld: number;
}

export interface InfrastructureState {
  electricityReliability: number; // 15 to 98
  loadSheddingStage: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  waterSupplyReliability: number; // 20 to 98
  roadNetworkCondition: number; // 20 to 96
  publicTransportScore: number; // 20 to 95
  internetConnectivity: number; // 30 to 99
  healthcareCapacity: number; // 20 to 95
  educationCapacity: number; // 20 to 95
  climateCondition: 'Normal' | 'Dry Spell' | 'Drought Alert' | 'Heavy Rains' | 'Storm Disruption';
  nationalCostImpactPct: number;
}

export interface WorldEventDef {
  id: string;
  title: string;
  category: NewsCategoryId;
  summaryTemplate: string;
  minYear?: number;
  baseProbability: number; // 0..1 per age-up check
  durationPeriods: number;
  cooldownPeriods: number;
  exclusiveGroup?: string;
  targetProvince?: WorldProvinceId | 'ANY';
  targetIndustry?: IndustryId;
  effects: {
    gdpDelta?: number;
    inflationDelta?: number;
    unemploymentDelta?: number;
    usdZarDelta?: number;
    confidenceDelta?: number;
    electricityDelta?: number;
    waterDelta?: number;
    healthAccessDelta?: number;
    housingIndexDelta?: number;
    costOfLivingMultDelta?: number;
  };
}

export interface ActiveWorldEvent {
  id: string;
  title: string;
  category: NewsCategoryId;
  provinceId?: WorldProvinceId;
  provinceName?: string;
  industryId?: IndustryId;
  startedYear: number;
  remainingPeriods: number;
  summary: string;
  effects: WorldEventDef['effects'];
}

export interface WorldNewsArticle {
  id: string;
  fictionalTag: 'FICTIONAL IN-GAME NEWS';
  year: number;
  months: number;
  periodStep: number;
  category: NewsCategoryId;
  headline: string;
  summary: string;
  sourceEventId?: string;
  provinceId?: WorldProvinceId;
  impactNote: string;
}

export interface WorldHistorySnapshot {
  periodStep: number;
  year: number;
  months: number;
  cyclePhase: EconomicCyclePhase;
  gdpGrowthRate: number;
  inflationRate: number;
  unemploymentRate: number;
  repoRate: number;
  usdZarRate: number;
  housingMarketIndex: number;
  electricityReliability: number;
  loadSheddingStage: number;
  publicApproval: number;
}

export interface WorldState {
  version: '0.7';
  seed: number;
  rngState: number;
  periodStep: number;
  currentYear: number;
  currentMonths: number;
  playerProvinceId: WorldProvinceId;
  playerLocationId: string;
  economy: EconomyIndicators;
  provinces: Record<WorldProvinceId, ProvinceSimState>;
  industries: Record<IndustryId, IndustryState>;
  government: GovernmentState;
  infrastructure: InfrastructureState;
  activeEvents: ActiveWorldEvent[];
  eventCooldowns: Record<string, number>;
  newsArchive: WorldNewsArticle[];
  history: WorldHistorySnapshot[];
}

export interface WorldGameplayModifiers {
  provinceId: WorldProvinceId;
  provinceName: string;
  salaryMultiplier: number;
  businessRevenueMultiplier: number;
  businessOperatingCostMultiplier: number;
  groceryCostMultiplier: number;
  rentCostMultiplier: number;
  propertyPriceMultiplier: number;
  savingsAnnualRate: number;
  loanAnnualRate: number;
  vatRate: number;
  payeMultiplier: number;
  corporateTaxRate: number;
  employmentOpportunityMultiplier: number;
  healthcareCostMultiplier: number;
  educationQualityBonus: number;
  safetyHappinessDelta: number;
}

export interface SaveMigrationResult<T> {
  migrated: boolean;
  fromVersion: string;
  toVersion: '0.7';
  state: T;
  notes: string[];
}

// ============================================================================
// DOCUMENTED EXTENSION INTERFACES FOR FUTURE ENGINE MODULES
// ============================================================================

/**
 * Future Human Intelligence Engine hook:
 * Consumes WorldState (educationAccess, economy, infrastructure) to compute NPC & player cognitive/social nudges.
 */
export interface HumanIntelligenceHook {
  engineName: 'HumanIntelligenceEngine';
  version: string;
  evaluateSkillShift: (world: WorldState, provinceId: WorldProvinceId) => {
    smartsDrift: number;
    socialCohesionIndex: number;
  };
}

/**
 * Future Legacy Engine hook:
 * Computes multi-generational wealth, property appreciation, and family historical context from WorldHistorySnapshot[].
 */
export interface LegacyEngineHook {
  engineName: 'LegacyEngine';
  version: string;
  evaluateGenerationalWealth: (world: WorldState, netWorthZar: number) => {
    inflationAdjustedRealValueZar: number;
    housingWealthFactor: number;
    historicalEraSummary: string;
  };
}

/**
 * Future Economic Intelligence Engine hook:
 * Exposes forward yield curves, FX forecasts, and regional sector heatmaps.
 */
export interface EconomicIntelligenceHook {
  engineName: 'EconomicIntelligenceEngine';
  version: string;
  computeSectorOutlook: (world: WorldState, industryId: IndustryId) => {
    expectedAnnualGrowthPct: number;
    hiringTrend: 'Expanding' | 'Stable' | 'Contracting';
    riskScore: number;
  };
}

/**
 * Future Storytelling Engine hook:
 * Generates province-aware narrative seeds grounded strictly in active WorldEvents and local conditions.
 */
export interface StorytellingEngineHook {
  engineName: 'StorytellingEngine';
  version: string;
  selectNarrativeContext: (world: WorldState) => {
    headlineTone: 'Optimistic' | 'Measured' | 'Strained';
    activeEventIds: string[];
    featuredProvinceId: WorldProvinceId;
  };
}
