import { EconomicCyclePhase, EconomyIndicators } from './types';

// Deterministic Mulberry32 PRNG utilities
export function nextSeededRandom(rngState: number): { value: number; nextRngState: number } {
  let t = (rngState + 0x6d2b79f5) | 0;
  const nextRngState = t;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { value, nextRngState };
}

export function seededRange(
  rngState: number,
  min: number,
  max: number
): { value: number; nextRngState: number } {
  const step = nextSeededRandom(rngState);
  return {
    value: min + step.value * (max - min),
    nextRngState: step.nextRngState,
  };
}

export function clampNum(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function createInitialEconomy(): EconomyIndicators {
  return {
    cyclePhase: 'Expansion',
    cycleAgePeriods: 0,
    gdpGrowthRate: 2.1,
    inflationRate: 5.2,
    cpiIndex: 1.0,
    unemploymentRate: 31.4,
    repoRate: 7.75,
    primeLendingRate: 11.25,
    savingsInterestRate: 6.55,
    usdZarRate: 18.2,
    consumerConfidence: 54,
    businessConfidence: 56,
    housingMarketIndex: 1.0,
  };
}

interface CycleTarget {
  gdpTarget: number;
  unempDelta: number;
  confidenceTarget: number;
  minPeriods: number;
  maxPeriods: number;
}

const CYCLE_TARGETS: Record<EconomicCyclePhase, CycleTarget> = {
  Expansion: { gdpTarget: 2.9, unempDelta: -0.35, confidenceTarget: 64, minPeriods: 4, maxPeriods: 10 },
  Boom: { gdpTarget: 4.5, unempDelta: -0.65, confidenceTarget: 76, minPeriods: 3, maxPeriods: 7 },
  Slowdown: { gdpTarget: 0.9, unempDelta: 0.35, confidenceTarget: 46, minPeriods: 3, maxPeriods: 8 },
  Recession: { gdpTarget: -1.8, unempDelta: 0.85, confidenceTarget: 32, minPeriods: 3, maxPeriods: 6 },
  Recovery: { gdpTarget: 1.9, unempDelta: -0.3, confidenceTarget: 55, minPeriods: 3, maxPeriods: 7 },
};

const NEXT_PHASE_MAP: Record<EconomicCyclePhase, EconomicCyclePhase[]> = {
  Expansion: ['Boom', 'Slowdown'],
  Boom: ['Slowdown', 'Slowdown'],
  Slowdown: ['Recession', 'Recovery'],
  Recession: ['Recovery', 'Recovery'],
  Recovery: ['Expansion', 'Expansion'],
};

export function stepEconomyOnePeriod(
  prev: EconomyIndicators,
  rngState: number,
  params: {
    eventGdpDelta: number;
    eventInflationDelta: number;
    eventUnempDelta: number;
    eventUsdZarDelta: number;
    eventConfDelta: number;
    eventHousingDelta: number;
    electricityScore: number;
    infraFunding: number;
    econDevFunding: number;
    vatRate: number;
    stepMonths: number; // 6 months
  }
): { economy: EconomyIndicators; nextRngState: number; phaseChanged: boolean } {
  let rng = rngState;
  const r1 = seededRange(rng, -0.55, 0.55);
  rng = r1.nextRngState;
  const r2 = seededRange(rng, -0.45, 0.45);
  rng = r2.nextRngState;
  const r3 = seededRange(rng, -0.55, 0.55);
  rng = r3.nextRngState;

  const target = CYCLE_TARGETS[prev.cyclePhase];
  let nextPhase = prev.cyclePhase;
  let nextCycleAge = prev.cycleAgePeriods + 1;
  let phaseChanged = false;

  // Transition cycle phase deterministically within realistic bounds
  if (nextCycleAge >= target.minPeriods) {
    const roll = nextSeededRandom(rng);
    rng = roll.nextRngState;
    const forceTransition = nextCycleAge >= target.maxPeriods;
    const transitionChance =
      prev.cyclePhase === 'Recession' && prev.unemploymentRate > 37 ? 0.55 : 0.28;
    if (forceTransition || roll.value < transitionChance) {
      const candidates = NEXT_PHASE_MAP[prev.cyclePhase];
      const pickRoll = nextSeededRandom(rng);
      rng = pickRoll.nextRngState;
      if (prev.cyclePhase === 'Slowdown' && prev.inflationRate < 5.5 && prev.gdpGrowthRate > 0.8) {
        nextPhase = pickRoll.value < 0.45 ? 'Recovery' : 'Recession';
      } else {
        nextPhase = pickRoll.value < 0.6 ? candidates[0] : candidates[1];
      }
      nextCycleAge = 0;
      phaseChanged = nextPhase !== prev.cyclePhase;
    }
  }

  const activeTarget = CYCLE_TARGETS[nextPhase];

  // Structural electricity & policy productivity contribution
  const powerDrag = params.electricityScore < 55 ? -((55 - params.electricityScore) * 0.035) : (params.electricityScore - 65) * 0.015;
  const policyStimulus = ((params.infraFunding + params.econDevFunding) / 2 - 55) * 0.014;
  const vatDrag = (params.vatRate - 0.15) * -6.5;

  // Mean-reverting bounded GDP growth
  const gdpMeanPull = (activeTarget.gdpTarget - prev.gdpGrowthRate) * 0.38;
  const gdpGrowthRate = round2(
    clampNum(
      prev.gdpGrowthRate + gdpMeanPull + powerDrag + policyStimulus + vatDrag + params.eventGdpDelta + r1.value,
      -5.5,
      6.8
    )
  );

  // SARB Inflation-Targeting Anchor (aims for ~4.8%)
  const demandPullInflation = gdpGrowthRate > 3.2 ? (gdpGrowthRate - 3.0) * 0.42 : gdpGrowthRate < 0 ? -0.35 : 0;
  const rateCooling = (prev.repoRate - 7.5) * -0.22;
  const fxPassThrough = (prev.usdZarRate - 18.0) * 0.14;
  const inflationMeanPull = (5.0 - prev.inflationRate) * 0.24;
  const inflationRate = round2(
    clampNum(
      prev.inflationRate + inflationMeanPull + demandPullInflation + rateCooling + fxPassThrough + params.eventInflationDelta + r2.value,
      2.2,
      11.8
    )
  );

  // Repo rate follows inflation band (Taylor rule style)
  const targetRepo = clampNum(3.2 + inflationRate * 0.85 + (gdpGrowthRate > 3.5 ? 0.5 : 0), 4.25, 14.5);
  const repoRate = round2(clampNum(prev.repoRate + (targetRepo - prev.repoRate) * 0.45, 4.25, 14.5));
  const primeLendingRate = round2(repoRate + 3.5);
  const savingsInterestRate = round2(Math.max(2.5, repoRate - 1.15));

  // Cumulative CPI gently tracks 6-month inflation, bounded to avoid infinite compounding over 100 years
  const halfYearInflation = inflationRate / 100 * (params.stepMonths / 12);
  const cpiIndex = round2(clampNum(prev.cpiIndex * (1 + halfYearInflation), 0.85, 4.5));

  // Unemployment mean-reverts gently so it never hits 0% or collapses above 42%
  const growthJobsRelief = gdpGrowthRate > 1.8 ? -(gdpGrowthRate - 1.8) * 0.38 : (1.2 - gdpGrowthRate) * 0.24;
  const structuralRevert = (30.5 - prev.unemploymentRate) * 0.08;
  const unemploymentRate = round2(
    clampNum(
      prev.unemploymentRate + activeTarget.unempDelta * 0.5 + growthJobsRelief + structuralRevert + params.eventUnempDelta + r1.value * 0.35,
      14.5,
      41.5
    )
  );

  // USD/ZAR exchange rate responds to interest differential, confidence & shocks, with mean reversion
  const fxMeanRevert = (18.4 - prev.usdZarRate) * 0.16;
  const fxRateSupport = (7.75 - repoRate) * 0.18;
  const usdZarRate = round2(
    clampNum(prev.usdZarRate + fxMeanRevert + fxRateSupport + params.eventUsdZarDelta + r3.value, 13.8, 24.2)
  );

  const consumerConfidence = Math.round(
    clampNum(
      prev.consumerConfidence + (activeTarget.confidenceTarget - prev.consumerConfidence) * 0.3 + (5.5 - inflationRate) * 1.4 + params.eventConfDelta,
      18,
      90
    )
  );
  const businessConfidence = Math.round(
    clampNum(
      prev.businessConfidence + (activeTarget.confidenceTarget + 2 - prev.businessConfidence) * 0.3 + (params.electricityScore - 60) * 0.18 + params.eventConfDelta,
      18,
      92
    )
  );

  const housingPull = (gdpGrowthRate * 0.012 - (repoRate - 7.75) * 0.008) + (1.15 - prev.housingMarketIndex) * 0.05;
  const housingMarketIndex = round2(
    clampNum(prev.housingMarketIndex + housingPull + params.eventHousingDelta, 0.72, 2.15)
  );

  return {
    economy: {
      cyclePhase: nextPhase,
      cycleAgePeriods: nextCycleAge,
      gdpGrowthRate,
      inflationRate,
      cpiIndex,
      unemploymentRate,
      repoRate,
      primeLendingRate,
      savingsInterestRate,
      usdZarRate,
      consumerConfidence,
      businessConfidence,
      housingMarketIndex,
    },
    nextRngState: rng,
    phaseChanged,
  };
}
