import { clampNum, nextSeededRandom, round2 } from './economy';
import { EconomyIndicators, GovernmentState, PolicyState } from './types';

const FICTIONAL_COALITIONS = [
  'Mzansi Civic Renewal Accord',
  'National Infrastructure & Jobs Coalition',
  'Southern Progress Consensus',
  'Rainbow Economic Partnership',
  'Ubuntu Reform Alliance',
];

export function createInitialGovernment(startYear: number = 2025): GovernmentState {
  return {
    administrationName: FICTIONAL_COALITIONS[0],
    mandateStartYear: startYear,
    nextElectionYear: startYear + 5,
    termIndex: 1,
    publicApproval: 52,
    servicePerformance: 56,
    fiscalStability: 60,
    focusPriority: 'Infrastructure',
    policies: {
      payeTaxMultiplier: 1.0,
      corporateTaxRate: 0.27,
      vatRate: 0.15,
      infrastructureFunding: 60,
      educationFunding: 64,
      healthcareFunding: 62,
      socialAssistanceFunding: 60,
      economicDevelopmentFunding: 58,
    },
    lastElectionSummary: 'Fictional nonpartisan coalition seated following open municipal & national polls.',
    totalElectionsHeld: 1,
  };
}

export function stepGovernmentOnePeriod(
  prev: GovernmentState,
  currentYear: number,
  economy: EconomyIndicators,
  electricityReliability: number,
  rngState: number
): { government: GovernmentState; nextRngState: number; electionHeld: boolean; electionHeadline?: string } {
  let rng = rngState;
  const next: GovernmentState = {
    ...prev,
    policies: { ...prev.policies },
  };

  // Service delivery & fiscal performance follow economic stability + infrastructure
  const econScore = clampNum(
    55 + economy.gdpGrowthRate * 4.5 - (economy.unemploymentRate - 28) * 1.1 - (economy.inflationRate - 5) * 2.2,
    20,
    92
  );
  const deliveryTarget = clampNum(
    (next.policies.infrastructureFunding * 0.35 +
      next.policies.educationFunding * 0.25 +
      next.policies.healthcareFunding * 0.25 +
      electricityReliability * 0.35) /
      1.2,
    22,
    95
  );

  next.servicePerformance = Math.round(
    clampNum(next.servicePerformance + (deliveryTarget - next.servicePerformance) * 0.32, 20, 95)
  );
  next.publicApproval = Math.round(
    clampNum(
      next.publicApproval + ((econScore * 0.45 + next.servicePerformance * 0.55) - next.publicApproval) * 0.3,
      18,
      88
    )
  );
  next.fiscalStability = Math.round(
    clampNum(
      62 + (next.policies.vatRate - 0.15) * 160 + (next.policies.corporateTaxRate - 0.25) * 90 -
        ((next.policies.socialAssistanceFunding + next.policies.infrastructureFunding - 120) * 0.18),
      25,
      95
    )
  );

  let electionHeld = false;
  let electionHeadline: string | undefined;

  if (currentYear >= next.nextElectionYear) {
    electionHeld = true;
    next.totalElectionsHeld += 1;
    next.termIndex += 1;
    next.mandateStartYear = currentYear;
    next.nextElectionYear = currentYear + 5;

    const r = nextSeededRandom(rng);
    rng = r.nextRngState;

    const incumbentsKeep = next.publicApproval >= 48 && r.value < 0.72;
    if (!incumbentsKeep) {
      const idx = Math.floor(r.value * FICTIONAL_COALITIONS.length) % FICTIONAL_COALITIONS.length;
      next.administrationName = FICTIONAL_COALITIONS[idx];
      const priorities: GovernmentState['focusPriority'][] = [
        'Infrastructure',
        'Jobs & Growth',
        'Social & Health',
        'Education & Tech',
      ];
      next.focusPriority = priorities[Math.floor(r.value * priorities.length) % priorities.length];
      electionHeadline = `Fictional National Poll: ${next.administrationName} forms new nonpartisan mandate prioritizing ${next.focusPriority}.`;
    } else {
      electionHeadline = `Fictional National Poll: ${next.administrationName} renews coalition mandate with ${next.publicApproval}% civic approval.`;
    }
    next.lastElectionSummary = electionHeadline;

    // Gentle nonpartisan policy rebalance based on focus priority
    if (next.focusPriority === 'Infrastructure') {
      next.policies.infrastructureFunding = Math.min(86, next.policies.infrastructureFunding + 8);
      next.policies.economicDevelopmentFunding = Math.min(82, next.policies.economicDevelopmentFunding + 4);
    } else if (next.focusPriority === 'Jobs & Growth') {
      next.policies.economicDevelopmentFunding = Math.min(86, next.policies.economicDevelopmentFunding + 9);
      next.policies.corporateTaxRate = round2(clampNum(next.policies.corporateTaxRate - 0.01, 0.21, 0.32));
    } else if (next.focusPriority === 'Social & Health') {
      next.policies.healthcareFunding = Math.min(86, next.policies.healthcareFunding + 8);
      next.policies.socialAssistanceFunding = Math.min(86, next.policies.socialAssistanceFunding + 8);
    } else {
      next.policies.educationFunding = Math.min(88, next.policies.educationFunding + 9);
    }
  }

  return { government: next, nextRngState: rng, electionHeld, electionHeadline };
}

export function applyPlayerPolicyReform(
  gov: GovernmentState,
  patch: Partial<PolicyState>
): GovernmentState {
  const next: GovernmentState = {
    ...gov,
    policies: {
      ...gov.policies,
      ...patch,
    },
  };
  next.policies.payeTaxMultiplier = round2(clampNum(next.policies.payeTaxMultiplier, 0.8, 1.25));
  next.policies.corporateTaxRate = round2(clampNum(next.policies.corporateTaxRate, 0.18, 0.34));
  next.policies.vatRate = round2(clampNum(next.policies.vatRate, 0.12, 0.18));
  next.policies.infrastructureFunding = Math.round(clampNum(next.policies.infrastructureFunding, 20, 100));
  next.policies.educationFunding = Math.round(clampNum(next.policies.educationFunding, 20, 100));
  next.policies.healthcareFunding = Math.round(clampNum(next.policies.healthcareFunding, 20, 100));
  next.policies.socialAssistanceFunding = Math.round(clampNum(next.policies.socialAssistanceFunding, 20, 100));
  next.policies.economicDevelopmentFunding = Math.round(clampNum(next.policies.economicDevelopmentFunding, 20, 100));
  return next;
}
