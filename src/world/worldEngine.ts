import {
  clampNum,
  createInitialEconomy,
  nextSeededRandom,
  round2,
  stepEconomyOnePeriod,
} from './economy';
import { createInitialIndustries, WORLD_INDUSTRY_DEFS } from './industries';
import { createInitialInfrastructure, stepInfrastructureOnePeriod } from './infrastructure';
import { generateMzansiNewsForPeriod } from './mzansiNews';
import { createInitialGovernment, stepGovernmentOnePeriod } from './politicsAndPolicies';
import {
  createInitialProvinces,
  getLocationById,
  getLocationsForProvince,
  inferProvinceFromCityName,
  WORLD_PROVINCE_DEFS,
} from './provinces';
import {
  IndustryId,
  IndustryState,
  ProvinceSimState,
  WorldHistorySnapshot,
  WorldProvinceId,
  WorldState,
} from './types';
import { stepWorldEvents } from './worldEvents';

export function hashSeedInput(input: string | number): number {
  if (typeof input === 'number' && Number.isFinite(input)) {
    return (Math.abs(Math.floor(input)) || 202507) >>> 0;
  }
  const str = String(input);
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 202507;
}

export function createInitialWorldState(options?: {
  seed?: string | number;
  startYear?: number;
  cityName?: string;
  provinceId?: WorldProvinceId;
}): WorldState {
  const seed = hashSeedInput(options?.seed ?? 20250701);
  const startYear = options?.startYear ?? 2025;
  const playerProvinceId = options?.provinceId ?? inferProvinceFromCityName(options?.cityName);
  const provLocs = getLocationsForProvince(playerProvinceId);
  const playerLocationId = provLocs[0]?.id ?? 'pta';

  const economy = createInitialEconomy();
  const provinces = createInitialProvinces();
  const industries = createInitialIndustries();
  const government = createInitialGovernment(startYear);
  const infrastructure = createInitialInfrastructure();

  const initialSnapshot: WorldHistorySnapshot = {
    periodStep: 0,
    year: startYear,
    months: 0,
    cyclePhase: economy.cyclePhase,
    gdpGrowthRate: economy.gdpGrowthRate,
    inflationRate: economy.inflationRate,
    unemploymentRate: economy.unemploymentRate,
    repoRate: economy.repoRate,
    usdZarRate: economy.usdZarRate,
    housingMarketIndex: economy.housingMarketIndex,
    electricityReliability: infrastructure.electricityReliability,
    loadSheddingStage: infrastructure.loadSheddingStage,
    publicApproval: government.publicApproval,
  };

  const initialNews = generateMzansiNewsForPeriod({
    year: startYear,
    months: 0,
    periodStep: 0,
    prevEconomy: economy,
    economy,
    phaseChanged: false,
    infrastructure,
    government,
    newlyTriggeredEvents: [],
    electionHeld: false,
    playerProvinceId,
    rngState: seed,
  });

  return {
    version: '0.7',
    seed,
    rngState: initialNews.nextRngState,
    periodStep: 0,
    currentYear: startYear,
    currentMonths: 0,
    playerProvinceId,
    playerLocationId,
    economy,
    provinces,
    industries,
    government,
    infrastructure,
    activeEvents: [],
    eventCooldowns: {},
    newsArchive: initialNews.articles,
    history: [initialSnapshot],
  };
}

export function advanceWorldStateOnce(
  prev: WorldState,
  stepInfo?: { monthsAdvanced?: number }
): WorldState {
  const stepMonths = stepInfo?.monthsAdvanced ?? 6;
  let nextYear = prev.currentYear;
  let nextMonths = prev.currentMonths + stepMonths;
  if (nextMonths >= 12) {
    nextYear += Math.floor(nextMonths / 12);
    nextMonths = nextMonths % 12;
  }
  const nextStep = prev.periodStep + 1;

  // Aggregate active world event modifiers
  let eventGdpDelta = 0;
  let eventInflationDelta = 0;
  let eventUnempDelta = 0;
  let eventUsdZarDelta = 0;
  let eventConfDelta = 0;
  let eventHousingDelta = 0;
  let electricityDelta = 0;
  let waterDelta = 0;
  let healthDelta = 0;

  for (const ev of prev.activeEvents) {
    eventGdpDelta += (ev.effects.gdpDelta ?? 0) * 0.45;
    eventInflationDelta += (ev.effects.inflationDelta ?? 0) * 0.45;
    eventUnempDelta += (ev.effects.unemploymentDelta ?? 0) * 0.45;
    eventUsdZarDelta += (ev.effects.usdZarDelta ?? 0) * 0.45;
    eventConfDelta += (ev.effects.confidenceDelta ?? 0) * 0.45;
    eventHousingDelta += (ev.effects.housingIndexDelta ?? 0) * 0.45;
    electricityDelta += (ev.effects.electricityDelta ?? 0) * 0.45;
    waterDelta += (ev.effects.waterDelta ?? 0) * 0.45;
    healthDelta += (ev.effects.healthAccessDelta ?? 0) * 0.45;
  }

  let rng = prev.rngState;

  // 1. Step Infrastructure
  const infraRes = stepInfrastructureOnePeriod(
    prev.infrastructure,
    prev.government.policies,
    { electricityDelta, waterDelta, healthDelta },
    rng
  );
  rng = infraRes.nextRngState;

  // 2. Step Economy
  const econRes = stepEconomyOnePeriod(prev.economy, rng, {
    eventGdpDelta,
    eventInflationDelta,
    eventUnempDelta,
    eventUsdZarDelta,
    eventConfDelta,
    eventHousingDelta,
    electricityScore: infraRes.infrastructure.electricityReliability,
    infraFunding: prev.government.policies.infrastructureFunding,
    econDevFunding: prev.government.policies.economicDevelopmentFunding,
    vatRate: prev.government.policies.vatRate,
    stepMonths,
  });
  rng = econRes.nextRngState;

  // 3. Step Government & Nonpartisan Elections
  const govRes = stepGovernmentOnePeriod(
    prev.government,
    nextYear,
    econRes.economy,
    infraRes.infrastructure.electricityReliability,
    rng
  );
  rng = govRes.nextRngState;

  // 4. Step World Events
  const eventsRes = stepWorldEvents(
    prev.activeEvents,
    prev.eventCooldowns,
    nextYear,
    econRes.economy,
    rng
  );
  rng = eventsRes.nextRngState;

  // 5. Update all 16 Industries cleanly based on cycle phase + active industry events + FX
  const nextIndustries = {} as Record<IndustryId, IndustryState>;
  const cycleMultiplier =
    econRes.economy.cyclePhase === 'Boom'
      ? 1.4
      : econRes.economy.cyclePhase === 'Expansion'
      ? 1.1
      : econRes.economy.cyclePhase === 'Recovery'
      ? 0.95
      : econRes.economy.cyclePhase === 'Slowdown'
      ? 0.72
      : 0.48;

  (Object.keys(WORLD_INDUSTRY_DEFS) as IndustryId[]).forEach((indId) => {
    const def = WORLD_INDUSTRY_DEFS[indId];
    const activeForInd = eventsRes.activeEvents.filter((e) => e.industryId === indId);
    const eventBoost = activeForInd.reduce((s, e) => s + (e.effects.gdpDelta ?? 0) * 2.5, 0);

    const growthRate = round2(
      clampNum(
        def.baseGrowthRate + (econRes.economy.gdpGrowthRate - 2.0) * def.economicSensitivity + eventBoost * 0.4,
        -6.5,
        11.5
      )
    );
    const demandShift = (cycleMultiplier - 1.0) * 18 * def.economicSensitivity + eventBoost * 3;
    const employmentDemand = Math.round(clampNum(def.baseEmploymentDemand + demandShift, 22, 96));
    const salaryModifier = round2(
      clampNum(def.baseSalaryModifier * (1 + (growthRate - 2.0) * 0.015), 0.78, 1.55)
    );
    const businessOpportunity = Math.round(
      clampNum(def.baseBusinessOpportunity + (econRes.economy.businessConfidence - 55) * 0.35 + eventBoost * 2.5, 20, 96)
    );
    const techAdoption = Math.round(
      clampNum(prev.industries[indId]?.techAdoption + 0.12, def.techAdoption, 99)
    );

    nextIndustries[indId] = {
      id: indId,
      name: def.name,
      growthRate,
      employmentDemand,
      salaryModifier,
      businessOpportunity,
      techAdoption,
      cycleImpactLabel:
        growthRate >= 3.6 ? 'Surging' : growthRate >= 1.5 ? 'Growing' : growthRate >= 0 ? 'Sluggish' : 'Contracting',
    };
  });

  // 6. Update all 9 Provinces
  const nextProvinces = {} as Record<WorldProvinceId, ProvinceSimState>;
  (Object.keys(WORLD_PROVINCE_DEFS) as WorldProvinceId[]).forEach((pId) => {
    const def = WORLD_PROVINCE_DEFS[pId];
    const prevProv = prev.provinces[pId];
    const localEv = eventsRes.activeEvents.find((e) => e.provinceId === pId);
    const rStep = nextSeededRandom(rng);
    rng = rStep.nextRngState;

    const avgIndGrowth =
      def.dominantIndustries.reduce((sum, ind) => sum + nextIndustries[ind].growthRate, 0) /
      Math.max(1, def.dominantIndustries.length);

    const colShift =
      (econRes.economy.inflationRate - 5.2) * 0.008 + (localEv?.effects.costOfLivingMultDelta ?? 0);
    const costOfLiving = round2(
      clampNum(
        prevProv.costOfLiving + (def.baseCostOfLiving - prevProv.costOfLiving) * 0.2 + colShift,
        0.72,
        1.55
      )
    );
    const housingCostMultiplier = round2(
      clampNum(
        def.baseHousingMultiplier * (0.75 + econRes.economy.housingMarketIndex * 0.25),
        0.7,
        1.85
      )
    );
    const employmentDemand = Math.round(
      clampNum(
        def.baseEmploymentDemand + (avgIndGrowth - 2.2) * 3.5 + (30.5 - econRes.economy.unemploymentRate) * 0.5,
        24,
        94
      )
    );

    const droughtBase = infraRes.infrastructure.climateCondition.includes('Drought') ? 45 : 15;
    const floodBase = infraRes.infrastructure.climateCondition.includes('Rain') || infraRes.infrastructure.climateCondition.includes('Storm') ? 42 : 12;

    nextProvinces[pId] = {
      id: pId,
      name: def.name,
      populationMillions: round2(prevProv.populationMillions * (1 + 0.004 * (stepMonths / 12))),
      costOfLiving,
      housingCostMultiplier,
      employmentDemand,
      educationAccess: Math.round(clampNum(def.educationAccess + (govRes.government.policies.educationFunding - 60) * 0.18, 35, 96)),
      healthcareAccess: Math.round(clampNum(def.healthcareAccess + (govRes.government.policies.healthcareFunding - 60) * 0.18, 35, 96)),
      infrastructureScore: Math.round(clampNum((def.infrastructureScore + infraRes.infrastructure.electricityReliability) / 2, 28, 95)),
      transportScore: Math.round(clampNum((def.transportScore + infraRes.infrastructure.publicTransportScore) / 2, 28, 95)),
      regionalGrowthRate: round2(clampNum(avgIndGrowth + (rStep.value - 0.5) * 0.6, -5.0, 8.5)),
      droughtLevel: Math.round(clampNum((prevProv.droughtLevel + droughtBase) / 2, 5, 90)),
      floodRiskLevel: Math.round(clampNum((prevProv.floodRiskLevel + floodBase) / 2, 5, 90)),
      localDisruptionLabel: localEv ? localEv.title : null,
    };
  });

  // 7. Generate grounded Mzansi News & append to searchable archive (max 150 stored)
  const newsRes = generateMzansiNewsForPeriod({
    year: nextYear,
    months: nextMonths,
    periodStep: nextStep,
    prevEconomy: prev.economy,
    economy: econRes.economy,
    phaseChanged: econRes.phaseChanged,
    infrastructure: infraRes.infrastructure,
    government: govRes.government,
    newlyTriggeredEvents: eventsRes.newlyTriggered,
    electionHeld: govRes.electionHeld,
    electionHeadline: govRes.electionHeadline,
    playerProvinceId: prev.playerProvinceId,
    rngState: rng,
  });
  rng = newsRes.nextRngState;

  const snapshot: WorldHistorySnapshot = {
    periodStep: nextStep,
    year: nextYear,
    months: nextMonths,
    cyclePhase: econRes.economy.cyclePhase,
    gdpGrowthRate: econRes.economy.gdpGrowthRate,
    inflationRate: econRes.economy.inflationRate,
    unemploymentRate: econRes.economy.unemploymentRate,
    repoRate: econRes.economy.repoRate,
    usdZarRate: econRes.economy.usdZarRate,
    housingMarketIndex: econRes.economy.housingMarketIndex,
    electricityReliability: infraRes.infrastructure.electricityReliability,
    loadSheddingStage: infraRes.infrastructure.loadSheddingStage,
    publicApproval: govRes.government.publicApproval,
  };

  return {
    version: '0.7',
    seed: prev.seed,
    rngState: rng,
    periodStep: nextStep,
    currentYear: nextYear,
    currentMonths: nextMonths,
    playerProvinceId: prev.playerProvinceId,
    playerLocationId: prev.playerLocationId,
    economy: econRes.economy,
    provinces: nextProvinces,
    industries: nextIndustries,
    government: govRes.government,
    infrastructure: infraRes.infrastructure,
    activeEvents: eventsRes.activeEvents,
    eventCooldowns: eventsRes.cooldowns,
    newsArchive: [...newsRes.articles, ...prev.newsArchive].slice(0, 150),
    history: [...prev.history, snapshot].slice(-240),
  };
}

export function relocatePlayerInWorld(
  world: WorldState,
  locationId: string
): { world: WorldState; provinceName: string; cityLabel: string } {
  const loc = getLocationById(locationId);
  const prov = WORLD_PROVINCE_DEFS[loc.provinceId];
  return {
    world: {
      ...world,
      playerProvinceId: loc.provinceId,
      playerLocationId: loc.id,
    },
    provinceName: prov.name,
    cityLabel: `${loc.name}, ${prov.name}`,
  };
}
