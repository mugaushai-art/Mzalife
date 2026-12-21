import { clampNum, round2 } from './economy';
import { getLocationById } from './provinces';
import { IndustryId, WorldGameplayModifiers, WorldProvinceId, WorldState } from './types';

/**
 * Single-pass modifier computation: computes bounded, realistic multipliers
 * from WorldState without ever stacking inflation or cycle modifiers multiple times.
 */
export function computeWorldModifiers(
  world: WorldState,
  provinceOverride?: WorldProvinceId,
  industryId?: IndustryId
): WorldGameplayModifiers {
  const provId = provinceOverride ?? world.playerProvinceId;
  const prov = world.provinces[provId];
  const loc = getLocationById(world.playerLocationId);
  const ind = industryId ? world.industries[industryId] : undefined;

  // Bounded inflation impact relative to baseline (~1.0 .. 1.65 max so numbers remain readable & balanced)
  const effectiveCpiFactor = clampNum(1 + (world.economy.cpiIndex - 1) * 0.25, 0.9, 1.65);

  const cycleJobMult =
    world.economy.cyclePhase === 'Boom'
      ? 1.12
      : world.economy.cyclePhase === 'Expansion'
      ? 1.05
      : world.economy.cyclePhase === 'Recovery'
      ? 1.0
      : world.economy.cyclePhase === 'Slowdown'
      ? 0.94
      : 0.87;

  const powerBizMult = world.infrastructure.loadSheddingStage >= 4 ? 0.92 : world.infrastructure.loadSheddingStage >= 2 ? 0.96 : 1.02;

  const salaryMultiplier = round2(
    clampNum(
      (ind?.salaryModifier ?? 1.0) *
        (0.85 + effectiveCpiFactor * 0.15) *
        (prov.id === 'gauteng' || prov.id === 'western_cape' ? 1.06 : 0.96) *
        (loc.provinceId === provId ? loc.jobMultiplier : 1.0),
      0.8,
      1.6
    )
  );

  const businessRevenueMultiplier = round2(
    clampNum(
      cycleJobMult *
        powerBizMult *
        (0.85 + (world.economy.consumerConfidence / 100) * 0.3) *
        (ind ? 0.85 + (ind.businessOpportunity / 100) * 0.3 : 1.0),
      0.7,
      1.5
    )
  );

  const businessOperatingCostMultiplier = round2(
    clampNum(
      effectiveCpiFactor * (1 + world.infrastructure.nationalCostImpactPct / 100),
      0.9,
      1.75
    )
  );

  const groceryCostMultiplier = round2(
    clampNum(
      prov.costOfLiving * (0.85 + effectiveCpiFactor * 0.2) * (loc.provinceId === provId ? 0.5 + loc.costMultiplier * 0.5 : 1.0),
      0.75,
      1.7
    )
  );

  const rentCostMultiplier = round2(
    clampNum(
      prov.housingCostMultiplier * (loc.provinceId === provId ? 0.5 + loc.costMultiplier * 0.5 : 1.0),
      0.7,
      1.75
    )
  );

  const propertyPriceMultiplier = round2(
    clampNum(prov.housingCostMultiplier * (0.75 + world.economy.housingMarketIndex * 0.25), 0.72, 1.9)
  );

  const employmentOpportunityMultiplier = round2(
    clampNum(
      (prov.employmentDemand / 68) * cycleJobMult * ((ind?.employmentDemand ?? 68) / 68),
      0.65,
      1.45
    )
  );

  const healthcareCostMultiplier = round2(
    clampNum(1 + (100 - prov.healthcareAccess) * 0.004 + (effectiveCpiFactor - 1) * 0.3, 0.85, 1.5)
  );

  const educationQualityBonus = Math.round(
    clampNum((prov.educationAccess - 68) * 0.15 + (world.government.policies.educationFunding - 60) * 0.1, -3, 5)
  );

  const safetyHappinessDelta =
    world.infrastructure.loadSheddingStage >= 5 ? -2 : world.economy.cyclePhase === 'Boom' ? 2 : 0;

  return {
    provinceId: provId,
    provinceName: prov.name,
    salaryMultiplier,
    businessRevenueMultiplier,
    businessOperatingCostMultiplier,
    groceryCostMultiplier,
    rentCostMultiplier,
    propertyPriceMultiplier,
    savingsAnnualRate: round2(world.economy.savingsInterestRate / 100),
    loanAnnualRate: round2(world.economy.primeLendingRate / 100),
    vatRate: world.government.policies.vatRate,
    payeMultiplier: world.government.policies.payeTaxMultiplier,
    corporateTaxRate: world.government.policies.corporateTaxRate,
    employmentOpportunityMultiplier,
    healthcareCostMultiplier,
    educationQualityBonus,
    safetyHappinessDelta,
  };
}
