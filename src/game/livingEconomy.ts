/**
 * MZALIFE 4.0 — Living South African Economy Engine
 * Covers macro cycles, CPI inflation, SARB repo/prime rates, fuel prices,
 * property index, unemployment, all 9 distinct SA provinces, credit scores,
 * retirement fund tracking, and historical time-series for interactive charts.
 * 100% offline, deterministic, local simulation.
 */
import { createSeededRng, hashStringToSeed } from '../core/RandomEngine';

export type EconomicCycle = 'boom' | 'growth' | 'stagnation' | 'recession';

export type SAProvinceCode =
  | 'GP'
  | 'WC'
  | 'KZN'
  | 'EC'
  | 'FS'
  | 'MP'
  | 'LP'
  | 'NW'
  | 'NC';

export interface SAProvinceEconomy {
  code: SAProvinceCode;
  name: string;
  capital: string;
  unemploymentRate: number; // %
  salaryMultiplier: number; // 1.0 = national baseline
  livingCostMultiplier: number;
  housingIndexMultiplier: number;
  crimeRiskIndex: number; // 0..100
  corruptionRiskIndex: number; // 0..100
  businessDemandMultiplier: number;
  keyIndustries: string[];
  flagshipCity: string;
}

export const SA_PROVINCE_ECONOMIES: SAProvinceEconomy[] = [
  {
    code: 'GP',
    name: 'Gauteng',
    capital: 'Johannesburg',
    unemploymentRate: 33.8,
    salaryMultiplier: 1.24,
    livingCostMultiplier: 1.22,
    housingIndexMultiplier: 1.32,
    crimeRiskIndex: 68,
    corruptionRiskIndex: 58,
    businessDemandMultiplier: 1.28,
    keyIndustries: ['Finance', 'Tech', 'Mining HQ', 'Logistics', 'Entertainment'],
    flagshipCity: 'Johannesburg',
  },
  {
    code: 'WC',
    name: 'Western Cape',
    capital: 'Cape Town',
    unemploymentRate: 21.4,
    salaryMultiplier: 1.18,
    livingCostMultiplier: 1.34,
    housingIndexMultiplier: 1.48,
    crimeRiskIndex: 54,
    corruptionRiskIndex: 36,
    businessDemandMultiplier: 1.22,
    keyIndustries: ['Tourism', 'Tech', 'Wine & Agri', 'Film', 'Real Estate'],
    flagshipCity: 'Cape Town',
  },
  {
    code: 'KZN',
    name: 'KwaZulu-Natal',
    capital: 'Pietermaritzburg',
    unemploymentRate: 31.2,
    salaryMultiplier: 1.02,
    livingCostMultiplier: 1.06,
    housingIndexMultiplier: 1.08,
    crimeRiskIndex: 62,
    corruptionRiskIndex: 55,
    businessDemandMultiplier: 1.1,
    keyIndustries: ['Shipping Ports', 'Tourism', 'Manufacturing', 'Sugar & Agri'],
    flagshipCity: 'Durban',
  },
  {
    code: 'EC',
    name: 'Eastern Cape',
    capital: 'Bhisho',
    unemploymentRate: 41.2,
    salaryMultiplier: 0.86,
    livingCostMultiplier: 0.88,
    housingIndexMultiplier: 0.78,
    crimeRiskIndex: 58,
    corruptionRiskIndex: 61,
    businessDemandMultiplier: 0.84,
    keyIndustries: ['Automotive', 'Agriculture', 'Education', 'Public Sector'],
    flagshipCity: 'Gqeberha',
  },
  {
    code: 'FS',
    name: 'Free State',
    capital: 'Bloemfontein',
    unemploymentRate: 36.8,
    salaryMultiplier: 0.89,
    livingCostMultiplier: 0.84,
    housingIndexMultiplier: 0.74,
    crimeRiskIndex: 44,
    corruptionRiskIndex: 52,
    businessDemandMultiplier: 0.82,
    keyIndustries: ['Maize Farming', 'Mining', 'Transport', 'Public Sector'],
    flagshipCity: 'Bloemfontein',
  },
  {
    code: 'MP',
    name: 'Mpumalanga',
    capital: 'Mbombela',
    unemploymentRate: 34.5,
    salaryMultiplier: 0.96,
    livingCostMultiplier: 0.9,
    housingIndexMultiplier: 0.82,
    crimeRiskIndex: 48,
    corruptionRiskIndex: 54,
    businessDemandMultiplier: 0.92,
    keyIndustries: ['Energy & Coal', 'Safari Tourism', 'Forestry', 'Citrus'],
    flagshipCity: 'Mbombela',
  },
  {
    code: 'LP',
    name: 'Limpopo',
    capital: 'Polokwane',
    unemploymentRate: 35.1,
    salaryMultiplier: 0.84,
    livingCostMultiplier: 0.78,
    housingIndexMultiplier: 0.68,
    crimeRiskIndex: 38,
    corruptionRiskIndex: 56,
    businessDemandMultiplier: 0.85,
    keyIndustries: ['Platinum Mining', 'Agriculture', 'Eco-Tourism', 'Retail'],
    flagshipCity: 'Polokwane',
  },
  {
    code: 'NW',
    name: 'North West',
    capital: 'Mahikeng',
    unemploymentRate: 38.4,
    salaryMultiplier: 0.91,
    livingCostMultiplier: 0.85,
    housingIndexMultiplier: 0.75,
    crimeRiskIndex: 46,
    corruptionRiskIndex: 59,
    businessDemandMultiplier: 0.83,
    keyIndustries: ['Platinum', 'Hospitality', 'Agriculture', 'Construction'],
    flagshipCity: 'Rustenburg',
  },
  {
    code: 'NC',
    name: 'Northern Cape',
    capital: 'Kimberley',
    unemploymentRate: 28.9,
    salaryMultiplier: 0.93,
    livingCostMultiplier: 0.86,
    housingIndexMultiplier: 0.72,
    crimeRiskIndex: 35,
    corruptionRiskIndex: 41,
    businessDemandMultiplier: 0.78,
    keyIndustries: ['Solar Energy', 'Diamonds & Iron', 'Livestock', 'Astronomy'],
    flagshipCity: 'Kimberley',
  },
];

export function getProvinceEconomy(codeOrCity?: string): SAProvinceEconomy {
  if (!codeOrCity) return SA_PROVINCE_ECONOMIES[0];
  const q = codeOrCity.trim().toLowerCase();
  const byCode = SA_PROVINCE_ECONOMIES.find((p) => p.code.toLowerCase() === q);
  if (byCode) return byCode;
  const byName = SA_PROVINCE_ECONOMIES.find(
    (p) => q.includes(p.name.toLowerCase()) || q.includes(p.flagshipCity.toLowerCase()) || q.includes(p.capital.toLowerCase())
  );
  if (byName) return byName;
  if (/soweto|pretoria|sandton|midrand|centurion|ekurhuleni|benoni/.test(q)) return SA_PROVINCE_ECONOMIES[0];
  if (/stellenbosch|paarl|george|khayelitsha/.test(q)) return SA_PROVINCE_ECONOMIES[1];
  if (/umhlanga|umlazi|richards bay/.test(q)) return SA_PROVINCE_ECONOMIES[2];
  if (/mthatha|east london|makhanda/.test(q)) return SA_PROVINCE_ECONOMIES[3];
  if (/bushbuckridge|nelspruit|acornhoek|witbank|emalahleni/.test(q)) return SA_PROVINCE_ECONOMIES[5];
  if (/tzaneen|thohoyandou|mokopane|seshego/.test(q)) return SA_PROVINCE_ECONOMIES[6];
  return SA_PROVINCE_ECONOMIES[0];
}

export interface EconomyHistoryPoint {
  periodLabel: string;
  playerAge: number;
  inflationRate: number;
  repoRate: number;
  fuelPriceZar: number;
  unemploymentRate: number;
  propertyIndex: number;
  gdpGrowthRate: number;
  netWorthZar: number;
  creditScore: number;
}

export interface LivingEconomyState {
  version: number;
  cycle: EconomicCycle;
  activeProvinceCode: SAProvinceCode;
  gdpGrowthRate: number; // % e.g. 1.6
  inflationRate: number; // CPI % e.g. 5.2
  repoRate: number; // SARB % e.g. 7.75
  primeRate: number; // Repo + 3.5%
  unemploymentRate: number; // national % e.g. 32.1
  fuelPriceZar: number; // 95 Unleaded R/L e.g. 22.8
  propertyIndex: number; // baseline 100
  livingCostIndex: number; // baseline 100
  creditScore: number; // TransUnion SA scale 300..850
  retirementFundZar: number; // RA / GEPF cumulative
  monthlyRetirementContributionZar: number;
  periodsVisitedProvinces: SAProvinceCode[];
  recessionsSurvived: number;
  lastProcessedPeriodKey: string | null;
  history: EconomyHistoryPoint[];
}

export const LIVING_ECONOMY_VERSION = 1;
const MAX_HISTORY_POINTS = 32;

export function createInitialLivingEconomy(cityOrProvince?: string, initialAge = 0): LivingEconomyState {
  const prov = getProvinceEconomy(cityOrProvince);
  return {
    version: LIVING_ECONOMY_VERSION,
    cycle: 'growth',
    activeProvinceCode: prov.code,
    gdpGrowthRate: 1.5,
    inflationRate: 5.1,
    repoRate: 7.75,
    primeRate: 11.25,
    unemploymentRate: 32.1,
    fuelPriceZar: 22.4,
    propertyIndex: 100,
    livingCostIndex: 100,
    creditScore: 620,
    retirementFundZar: 0,
    monthlyRetirementContributionZar: 0,
    periodsVisitedProvinces: [prov.code],
    recessionsSurvived: 0,
    lastProcessedPeriodKey: null,
    history: [
      {
        periodLabel: `Age ${initialAge}`,
        playerAge: initialAge,
        inflationRate: 5.1,
        repoRate: 7.75,
        fuelPriceZar: 22.4,
        unemploymentRate: 32.1,
        propertyIndex: 100,
        gdpGrowthRate: 1.5,
        netWorthZar: 0,
        creditScore: 620,
      },
    ],
  };
}

export interface EconomyStepInput {
  id: string;
  age: number;
  months?: number;
  money: number;
  city?: string;
  job?: { monthlySalary?: number } | null;
  ownedHouses?: { price?: number }[];
  ownedCars?: { price?: number }[];
  livingEconomy?: LivingEconomyState;
}

export function computeEstimatedNetWorth(sim: EconomyStepInput): number {
  const houseVal = (sim.ownedHouses ?? []).reduce((s, h) => s + (h.price ?? 0), 0);
  const carVal = (sim.ownedCars ?? []).reduce((s, c) => s + Math.round((c.price ?? 0) * 0.7), 0);
  const ra = sim.livingEconomy?.retirementFundZar ?? 0;
  return Math.round((sim.money ?? 0) + houseVal + carVal + ra);
}

export function clampCreditScore(score: number): number {
  if (!Number.isFinite(score)) return 620;
  return Math.max(300, Math.min(850, Math.round(score)));
}

export function getCreditScoreTier(score: number): { label: string; color: string; loanRateDiscountPct: number } {
  if (score >= 760) return { label: 'Excellent', color: 'text-emerald-300', loanRateDiscountPct: -1.5 };
  if (score >= 680) return { label: 'Good', color: 'text-sky-300', loanRateDiscountPct: -0.5 };
  if (score >= 600) return { label: 'Fair', color: 'text-amber-300', loanRateDiscountPct: 0.75 };
  if (score >= 520) return { label: 'Poor', color: 'text-orange-300', loanRateDiscountPct: 2.5 };
  return { label: 'High Risk', color: 'text-rose-400', loanRateDiscountPct: 4.5 };
}

export function stepLivingEconomy(
  sim: EconomyStepInput,
  elapsedMonths: number,
  seed?: number
): LivingEconomyState {
  const eco = sim.livingEconomy
    ? {
        ...sim.livingEconomy,
        history: [...(sim.livingEconomy.history ?? [])],
        periodsVisitedProvinces: [...(sim.livingEconomy.periodsVisitedProvinces ?? [])],
      }
    : createInitialLivingEconomy(sim.city, sim.age);

  const periodKey = `Y${sim.age}M${sim.months ?? 0}`;
  if (eco.lastProcessedPeriodKey === periodKey) {
    sim.livingEconomy = eco;
    return eco;
  }
  eco.lastProcessedPeriodKey = periodKey;

  const rng = createSeededRng(seed ?? hashStringToSeed(`${sim.id}:eco:${periodKey}`));
  const safeMonths = Math.max(1, Math.floor(Number.isFinite(elapsedMonths) ? elapsedMonths : 6));
  const yearFrac = safeMonths / 12;

  // Cycle transitions (realistic SA business cycles)
  const prevCycle = eco.cycle;
  const roll = rng.next();
  if (eco.cycle === 'boom' && roll < 0.25) eco.cycle = 'growth';
  else if (eco.cycle === 'growth') {
    if (roll < 0.14) eco.cycle = 'boom';
    else if (roll > 0.8) eco.cycle = 'stagnation';
  } else if (eco.cycle === 'stagnation') {
    if (roll < 0.22) eco.cycle = 'growth';
    else if (roll > 0.72) eco.cycle = 'recession';
  } else if (eco.cycle === 'recession' && roll < 0.34) {
    eco.cycle = 'stagnation';
    eco.recessionsSurvived += 1;
  }

  const gdpTarget =
    eco.cycle === 'boom'
      ? rng.int(28, 46) / 10
      : eco.cycle === 'growth'
      ? rng.int(10, 27) / 10
      : eco.cycle === 'stagnation'
      ? rng.int(-2, 10) / 10
      : rng.int(-32, -5) / 10;
  eco.gdpGrowthRate = Number((eco.gdpGrowthRate * 0.4 + gdpTarget * 0.6).toFixed(1));

  // Inflation & SARB Repo Rate response
  const infDelta = (rng.next() - 0.48) * 1.4 + (eco.cycle === 'boom' ? 0.35 : eco.cycle === 'recession' ? -0.3 : 0);
  eco.inflationRate = Number(Math.max(2.5, Math.min(11.8, eco.inflationRate + infDelta)).toFixed(1));
  if (eco.inflationRate >= 6.5 && eco.repoRate < 11.5) {
    eco.repoRate = Number((eco.repoRate + 0.25).toFixed(2));
  } else if (eco.inflationRate <= 4.3 && eco.repoRate > 5.25) {
    eco.repoRate = Number((eco.repoRate - 0.25).toFixed(2));
  }
  eco.primeRate = Number((eco.repoRate + 3.5).toFixed(2));

  // Fuel price (95 Unleaded R/L) & living cost index
  const fuelShift = (rng.next() - 0.44) * 2.2 + (eco.inflationRate - 4.5) * 0.18;
  eco.fuelPriceZar = Number(Math.max(15.5, Math.min(34.5, eco.fuelPriceZar + fuelShift)).toFixed(2));
  eco.livingCostIndex = Number((eco.livingCostIndex * (1 + (eco.inflationRate / 100) * yearFrac)).toFixed(1));

  // Property index
  const propGrowth = eco.gdpGrowthRate * 0.9 - (eco.repoRate - 7) * 0.45 + (rng.next() - 0.45) * 2.4;
  eco.propertyIndex = Number(Math.max(75, eco.propertyIndex * (1 + (propGrowth / 100) * yearFrac)).toFixed(1));

  // National unemployment
  const unempShift = eco.cycle === 'boom' ? -0.7 : eco.cycle === 'growth' ? -0.2 : eco.cycle === 'stagnation' ? 0.3 : 1.1;
  eco.unemploymentRate = Number(
    Math.max(22, Math.min(44, eco.unemploymentRate + unempShift + (rng.next() - 0.5) * 0.6)).toFixed(1)
  );

  // Track credit score based on cash stability and employment
  let csDelta = 0;
  if (sim.money < 0) csDelta -= 14;
  else if (sim.money >= 25000) csDelta += 6;
  if (sim.job?.monthlySalary && sim.job.monthlySalary > 0) csDelta += 4;
  if (prevCycle === 'recession' && sim.money < 0) csDelta -= 5;
  eco.creditScore = clampCreditScore(eco.creditScore + csDelta);

  // Retirement Fund (RA / GEPF compound growth)
  if (eco.retirementFundZar > 0) {
    const annualYield = eco.cycle === 'boom' ? 0.12 : eco.cycle === 'growth' ? 0.085 : eco.cycle === 'stagnation' ? 0.05 : 0.015;
    eco.retirementFundZar = Math.round(eco.retirementFundZar * (1 + annualYield * yearFrac));
  }
  if (eco.monthlyRetirementContributionZar > 0 && sim.job?.monthlySalary) {
    eco.retirementFundZar += Math.round(eco.monthlyRetirementContributionZar * safeMonths);
  }

  // Record history point
  eco.history.push({
    periodLabel: `${sim.age}y${sim.months ?? 0}m`,
    playerAge: sim.age,
    inflationRate: eco.inflationRate,
    repoRate: eco.repoRate,
    fuelPriceZar: eco.fuelPriceZar,
    unemploymentRate: eco.unemploymentRate,
    propertyIndex: eco.propertyIndex,
    gdpGrowthRate: eco.gdpGrowthRate,
    netWorthZar: computeEstimatedNetWorth({ ...sim, livingEconomy: eco }),
    creditScore: eco.creditScore,
  });
  if (eco.history.length > MAX_HISTORY_POINTS) {
    eco.history.splice(0, eco.history.length - MAX_HISTORY_POINTS);
  }

  sim.livingEconomy = eco;
  return eco;
}

export function relocateToProvince(
  eco: LivingEconomyState | undefined,
  code: SAProvinceCode
): { eco: LivingEconomyState; province: SAProvinceEconomy } {
  const next = eco
    ? {
        ...eco,
        periodsVisitedProvinces: [...(eco.periodsVisitedProvinces ?? [])],
        history: [...(eco.history ?? [])],
      }
    : createInitialLivingEconomy(code, 18);
  const prov = getProvinceEconomy(code);
  next.activeProvinceCode = prov.code;
  if (!next.periodsVisitedProvinces.includes(prov.code)) {
    next.periodsVisitedProvinces.push(prov.code);
  }
  return { eco: next, province: prov };
}

export function getEconomyImpactMultipliers(eco?: LivingEconomyState): {
  salaryMult: number;
  businessDemandMult: number;
  logisticsFuelMult: number;
  costOfLivingMult: number;
  housingMult: number;
} {
  if (!eco) {
    return { salaryMult: 1, businessDemandMult: 1, logisticsFuelMult: 1, costOfLivingMult: 1, housingMult: 1 };
  }
  const prov = getProvinceEconomy(eco.activeProvinceCode);
  const cycleDemand =
    eco.cycle === 'boom' ? 1.18 : eco.cycle === 'growth' ? 1.05 : eco.cycle === 'stagnation' ? 0.92 : 0.78;
  return {
    salaryMult: Number((prov.salaryMultiplier * (eco.cycle === 'boom' ? 1.06 : eco.cycle === 'recession' ? 0.94 : 1)).toFixed(2)),
    businessDemandMult: Number((prov.businessDemandMultiplier * cycleDemand).toFixed(2)),
    logisticsFuelMult: Number((eco.fuelPriceZar / 22.4).toFixed(2)),
    costOfLivingMult: Number((prov.livingCostMultiplier * (eco.livingCostIndex / 100)).toFixed(2)),
    housingMult: Number((prov.housingIndexMultiplier * (eco.propertyIndex / 100)).toFixed(2)),
  };
}

export function estimateMortgageMonthlyZar(
  principalZar: number,
  eco: LivingEconomyState | undefined,
  years = 20
): { monthlyPaymentZar: number; effectiveAnnualRatePct: number; totalRepayableZar: number } {
  const prime = eco?.primeRate ?? 11.25;
  const tier = getCreditScoreTier(eco?.creditScore ?? 620);
  const ratePct = Math.max(7.5, prime + tier.loanRateDiscountPct);
  const r = ratePct / 100 / 12;
  const n = years * 12;
  const p = Math.max(0, principalZar);
  const payment = p === 0 ? 0 : Math.round((p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  return {
    monthlyPaymentZar: payment,
    effectiveAnnualRatePct: Number(ratePct.toFixed(2)),
    totalRepayableZar: payment * n,
  };
}
