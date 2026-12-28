/**
 * MZALIFE 4.0 — Generational Legacy, Will, SA Estate Duty & Succession Engine
 * Pure, deterministic, offline financial logic for estate settlement and dynasty tracking.
 */

export type HeirDistributionMode =
  | 'equal_children'
  | 'eldest_child'
  | 'partner_first'
  | 'charity_legacy';

export interface LegacyWillPlan {
  mode: HeirDistributionMode;
  charityPercent: number; // 0..100
  primaryHeirName?: string | null;
  includeBusinessSuccession: boolean;
  includePropertySuccession: boolean;
  finalWords: string;
}

export interface LegacyGenerationRecord {
  generation: number;
  name: string;
  ageDied: number;
  deathCause: string;
  finalNetWorthZar: number;
  estateDutyPaidZar: number;
  inheritedByChildZar: number;
  businessesPassedCount: number;
  propertiesPassedCount: number;
  legacyScore: number;
  achievementsCount: number;
  careerTitle: string;
}

export interface EstateSettlementResult {
  grossEstateZar: number;
  debtsSettledZar: number;
  executorFeeZar: number; // SA statutory max ~3.5%
  estateDutyZar: number; // SA Estate Duty: 20% above R3.5M abatement
  charityShareZar: number;
  netDistributableZar: number;
  heirShareZar: number;
  familyDisputeRisk: 'low' | 'moderate' | 'high';
  familyDisputeSummary: string;
  propertiesPassedCount: number;
  businessesPassedCount: number;
}

export const SA_ESTATE_ABATEMENT_ZAR = 3_500_000;
export const SA_ESTATE_DUTY_RATE = 0.2;
export const SA_EXECUTOR_FEE_RATE = 0.035;

export function createDefaultWillPlan(): LegacyWillPlan {
  return {
    mode: 'equal_children',
    charityPercent: 0,
    primaryHeirName: null,
    includeBusinessSuccession: true,
    includePropertySuccession: true,
    finalWords: 'Build with integrity and protect the family name.',
  };
}

export function calculateLegacyScore(input: {
  netWorthZar: number;
  age: number;
  generation: number;
  achievementsCount: number;
  kidsCount: number;
  fame: number;
  businessesCount: number;
  propertiesCount: number;
  educationLevelBonus: number;
  hasPoliticalOffice: boolean;
  hasCriminalRecord: boolean;
}): number {
  const wealthPts = Math.min(3500, Math.round(Math.max(0, input.netWorthZar) / 25000));
  const agePts = Math.min(600, Math.max(0, input.age) * 6);
  const genPts = Math.max(0, input.generation - 1) * 400;
  const achPts = input.achievementsCount * 25;
  const familyPts = input.kidsCount * 120;
  const famePts = Math.min(1000, input.fame * 8);
  const bizPts = input.businessesCount * 250 + input.propertiesCount * 140;
  const polPts = input.hasPoliticalOffice ? 500 : 0;
  const eduPts = input.educationLevelBonus;
  const crimePenalty = input.hasCriminalRecord ? 180 : 0;
  return Math.max(0, wealthPts + agePts + genPts + achPts + familyPts + famePts + bizPts + polPts + eduPts - crimePenalty);
}

export function computeEstateSettlement(input: {
  cashZar: number;
  housesCount: number;
  housesValueZar: number;
  businessesCount: number;
  businessesValueZar: number;
  kidsCount: number;
  hasPartner: boolean;
  will?: LegacyWillPlan;
}): EstateSettlementResult {
  const will = input.will ?? createDefaultWillPlan();
  const safeCash = Math.round(input.cashZar);
  const debtsSettledZar = safeCash < 0 ? Math.abs(safeCash) : 0;
  const positiveAssets =
    Math.max(0, safeCash) +
    Math.max(0, Math.round(input.housesValueZar)) +
    Math.max(0, Math.round(input.businessesValueZar));
  const grossEstateZar = Math.max(0, positiveAssets - debtsSettledZar);

  const executorFeeZar = Math.round(grossEstateZar * SA_EXECUTOR_FEE_RATE);
  const afterFee = Math.max(0, grossEstateZar - executorFeeZar);

  const dutiableBase = Math.max(0, afterFee - SA_ESTATE_ABATEMENT_ZAR);
  const estateDutyZar = Math.round(dutiableBase * SA_ESTATE_DUTY_RATE);
  const netAfterDuty = Math.max(0, afterFee - estateDutyZar);

  const safeCharityPct = Math.max(0, Math.min(90, Math.round(will.charityPercent ?? 0)));
  const charityShareZar = Math.round(netAfterDuty * (safeCharityPct / 100));
  const netDistributableZar = Math.max(0, netAfterDuty - charityShareZar);

  let heirShareZar = netDistributableZar;
  let disputeRisk: EstateSettlementResult['familyDisputeRisk'] = 'low';
  let disputeSummary = 'Estate distribution followed your registered will cleanly.';

  const kids = Math.max(0, input.kidsCount);
  if (will.mode === 'equal_children') {
    heirShareZar = kids > 0 ? Math.round(netDistributableZar / kids) : netDistributableZar;
    disputeRisk = kids >= 4 && grossEstateZar > 500_000 ? 'moderate' : 'low';
    disputeSummary =
      disputeRisk === 'moderate'
        ? 'Large family debated how to split properties fairly.'
        : 'All children received an equal share under your will.';
  } else if (will.mode === 'eldest_child') {
    heirShareZar = netDistributableZar;
    disputeRisk = kids >= 2 ? 'high' : 'low';
    disputeSummary =
      kids >= 2
        ? 'Younger siblings contested leaving the full estate to the eldest child!'
        : 'Primary heir received the full net estate.';
  } else if (will.mode === 'partner_first') {
    heirShareZar = input.hasPartner ? Math.round(netDistributableZar * 0.5) : netDistributableZar;
    disputeRisk = input.hasPartner && kids >= 1 ? 'moderate' : 'low';
    disputeSummary = input.hasPartner
      ? 'Partner received half of the estate; the remainder went to the children.'
      : 'No surviving partner — full estate passed to your heir.';
  } else if (will.mode === 'charity_legacy') {
    const extraCharity = Math.round(netDistributableZar * 0.5);
    heirShareZar = netDistributableZar - extraCharity;
    disputeRisk = kids >= 1 ? 'high' : 'low';
    disputeSummary =
      kids >= 1
        ? 'Family members challenged the major charity bequest in court.'
        : 'Estate endowed a permanent South African community scholarship trust.';
  }

  return {
    grossEstateZar,
    debtsSettledZar,
    executorFeeZar,
    estateDutyZar,
    charityShareZar,
    netDistributableZar,
    heirShareZar,
    familyDisputeRisk: disputeRisk,
    familyDisputeSummary: disputeSummary,
    propertiesPassedCount: will.includePropertySuccession ? input.housesCount : 0,
    businessesPassedCount: will.includeBusinessSuccession ? input.businessesCount : 0,
  };
}
