import { clampNum, nextSeededRandom, seededRange } from './economy';
import { InfrastructureState, PolicyState } from './types';

export function createInitialInfrastructure(): InfrastructureState {
  return {
    electricityReliability: 68,
    loadSheddingStage: 2,
    waterSupplyReliability: 72,
    roadNetworkCondition: 64,
    publicTransportScore: 63,
    internetConnectivity: 76,
    healthcareCapacity: 66,
    educationCapacity: 68,
    climateCondition: 'Normal',
    nationalCostImpactPct: 3,
  };
}

export function computeLoadSheddingStage(reliability: number): 0 | 1 | 2 | 3 | 4 | 5 | 6 {
  if (reliability >= 84) return 0;
  if (reliability >= 74) return 1;
  if (reliability >= 64) return 2;
  if (reliability >= 54) return 3;
  if (reliability >= 42) return 4;
  if (reliability >= 30) return 5;
  return 6;
}

export function stepInfrastructureOnePeriod(
  prev: InfrastructureState,
  policies: PolicyState,
  deltas: {
    electricityDelta: number;
    waterDelta: number;
    healthDelta: number;
  },
  rngState: number
): { infrastructure: InfrastructureState; nextRngState: number } {
  let rng = rngState;
  const r1 = seededRange(rng, -4, 4);
  rng = r1.nextRngState;
  const r2 = seededRange(rng, -3, 3);
  rng = r2.nextRngState;
  const climRoll = nextSeededRandom(rng);
  rng = climRoll.nextRngState;

  const infraPull = (policies.infrastructureFunding - 50) * 0.14;
  const elecTarget = clampNum(56 + policies.infrastructureFunding * 0.34, 30, 96);
  const electricityReliability = Math.round(
    clampNum(
      prev.electricityReliability + (elecTarget - prev.electricityReliability) * 0.25 + infraPull * 0.5 + deltas.electricityDelta + r1.value,
      20,
      97
    )
  );
  const loadSheddingStage = computeLoadSheddingStage(electricityReliability);

  const waterTarget = clampNum(58 + policies.infrastructureFunding * 0.3, 32, 95);
  const waterSupplyReliability = Math.round(
    clampNum(
      prev.waterSupplyReliability + (waterTarget - prev.waterSupplyReliability) * 0.25 + deltas.waterDelta + r2.value,
      24,
      96
    )
  );

  const roadNetworkCondition = Math.round(
    clampNum(prev.roadNetworkCondition + ((52 + policies.infrastructureFunding * 0.28) - prev.roadNetworkCondition) * 0.2 + r2.value * 0.6, 25, 95)
  );
  const publicTransportScore = Math.round(
    clampNum(prev.publicTransportScore + ((52 + policies.infrastructureFunding * 0.26) - prev.publicTransportScore) * 0.2 + r2.value * 0.5, 25, 94)
  );
  const internetConnectivity = Math.round(
    clampNum(prev.internetConnectivity + 0.4 + (policies.economicDevelopmentFunding - 55) * 0.04, 40, 99)
  );
  const healthcareCapacity = Math.round(
    clampNum(prev.healthcareCapacity + ((48 + policies.healthcareFunding * 0.36) - prev.healthcareCapacity) * 0.25 + deltas.healthDelta, 24, 95)
  );
  const educationCapacity = Math.round(
    clampNum(prev.educationCapacity + ((50 + policies.educationFunding * 0.36) - prev.educationCapacity) * 0.25, 25, 95)
  );

  let climateCondition: InfrastructureState['climateCondition'] = 'Normal';
  if (climRoll.value < 0.12) climateCondition = 'Drought Alert';
  else if (climRoll.value < 0.24) climateCondition = 'Dry Spell';
  else if (climRoll.value < 0.36) climateCondition = 'Heavy Rains';
  else if (climRoll.value < 0.44) climateCondition = 'Storm Disruption';

  const nationalCostImpactPct = Math.round(
    clampNum(loadSheddingStage * 1.4 + Math.max(0, 70 - waterSupplyReliability) * 0.12, 0, 12)
  );

  return {
    infrastructure: {
      electricityReliability,
      loadSheddingStage,
      waterSupplyReliability,
      roadNetworkCondition,
      publicTransportScore,
      internetConnectivity,
      healthcareCapacity,
      educationCapacity,
      climateCondition,
      nationalCostImpactPct,
    },
    nextRngState: rng,
  };
}
