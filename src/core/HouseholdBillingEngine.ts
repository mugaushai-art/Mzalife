/**
 * Authoritative Household Billing Engine (integer cents).
 * Fixes overlapping household/individual expenses, enforces partner income/balance caps,
 * preserves negative cash balances accurately, and models gradual arrears escalation.
 */
export type HouseholdSplitMode =
  | 'equal'
  | 'income_proportional'
  | 'single_income'
  | 'custom'
  | 'separate'
  | 'joint_account';

export type ArrearsStage =
  | 'current'
  | 'reminder'
  | 'payment_arrangement'
  | 'service_warning'
  | 'eviction_or_repo_risk';

export interface HouseholdBillingInput {
  elapsedMonths: number;
  totalHouseholdExpensesCents: number;
  splitMode: HouseholdSplitMode;
  /** Custom player share percentage (0..100) when splitMode === 'custom'. */
  customPlayerSharePct?: number;
  playerAvailableCashCents: number;
  playerPeriodIncomeCents: number;
  /** Partner's ACTUAL available funds for this period (cash savings + period income). */
  partnerAvailableFundsCents: number;
  partnerPeriodIncomeCents: number;
  partnerCohabiting: boolean;
  existingArrearsCents: number;
  /**
   * When true, player pays full share directly into overdraft (negative cash) with 0 new arrears.
   * When false (default), player pays only positive cash, pre-existing negative cash is preserved,
   * and any unpaid share rolls into arrears.
   */
  allowPlayerNegativeCash?: boolean;
}

export interface HouseholdBillingOutcome {
  elapsedMonths: number;
  totalDueCents: number;
  playerAssignedShareCents: number;
  partnerAssignedShareCents: number;
  /** Partner can NEVER contribute more than their actual available funds. */
  partnerActualPaidCents: number;
  partnerRemainingFundsCents: number;
  playerActualPaidCents: number;
  /** Player shortfall rolled into arrears (always 0 when allowPlayerNegativeCash is true). */
  playerNewCashCents: number;
  unpaidShortfallCents: number;
  totalArrearsAfterCents: number;
  arrearsStage: ArrearsStage;
  stressDelta: number;
  relationshipTensionDelta: number;
  creditScorePenalty: number;
}

export function getArrearsEscalationStage(
  arrearsCents: number,
  monthlyBaselineCents: number
): ArrearsStage {
  if (arrearsCents <= 0) return 'current';
  const base = Math.max(100000, monthlyBaselineCents); // floor at R1,000 for ratio safety
  const monthsBehind = arrearsCents / base;
  if (monthsBehind < 1) return 'reminder';
  if (monthsBehind < 2) return 'payment_arrangement';
  if (monthsBehind < 4) return 'service_warning';
  return 'eviction_or_repo_risk';
}

/**
 * Reconciles household expenses across player and partner with strict conservation of money:
 *   partnerActualPaid + playerActualPaid + unpaidShortfall === totalDueCents
 * No money is ever created or destroyed silently.
 */
export function settleHouseholdPeriodBills(
  input: HouseholdBillingInput
): HouseholdBillingOutcome {
  const elapsedMonths = Math.max(1, Math.floor(input.elapsedMonths || 1));
  const totalDueCents = Math.max(0, Math.round(input.totalHouseholdExpensesCents || 0));
  const partnerFunds = Math.max(0, Math.round(input.partnerAvailableFundsCents || 0));
  const playerCash = Math.round(input.playerAvailableCashCents || 0); // MAY BE NEGATIVE!
  const playerInc = Math.max(0, Math.round(input.playerPeriodIncomeCents || 0));
  const partnerInc = Math.max(0, Math.round(input.partnerPeriodIncomeCents || 0));
  const existingArrears = Math.max(0, Math.round(input.existingArrearsCents || 0));

  let targetPartnerShare = 0;
  if (input.partnerCohabiting && totalDueCents > 0) {
    switch (input.splitMode) {
      case 'equal':
      case 'joint_account':
        targetPartnerShare = Math.round(totalDueCents / 2);
        break;
      case 'income_proportional': {
        const combinedInc = playerInc + partnerInc;
        if (combinedInc > 0) {
          targetPartnerShare = Math.round((totalDueCents * partnerInc) / combinedInc);
        } else {
          targetPartnerShare = Math.round(totalDueCents / 2);
        }
        break;
      }
      case 'custom': {
        const playerPct = Math.max(0, Math.min(100, input.customPlayerSharePct ?? 50));
        targetPartnerShare = Math.round((totalDueCents * (100 - playerPct)) / 100);
        break;
      }
      case 'separate':
        targetPartnerShare = Math.min(partnerFunds, Math.round(totalDueCents * 0.4));
        break;
      case 'single_income':
      default:
        targetPartnerShare = 0;
        break;
    }
  }

  // Strictly cap partner payment at what partner actually possesses/earns
  const partnerActualPaidCents = Math.min(partnerFunds, Math.max(0, targetPartnerShare));
  const partnerRemainingFundsCents = partnerFunds - partnerActualPaidCents;
  const playerAssignedShareCents = Math.max(0, totalDueCents - partnerActualPaidCents);

  const allowNegative = input.allowPlayerNegativeCash ?? false;
  const usablePlayerFunds = Math.max(0, playerCash);

  // Conservation of money ALWAYS holds:
  // partnerActualPaidCents + playerActualPaidCents + unpaidShortfallCents === totalDueCents
  const playerActualPaidCents = allowNegative
    ? playerAssignedShareCents
    : Math.min(usablePlayerFunds, playerAssignedShareCents);
  const unpaidShortfallCents = allowNegative
    ? 0
    : Math.max(0, playerAssignedShareCents - playerActualPaidCents);

  // Preserves pre-existing negative cash if playerCash was already < 0!
  const playerNewCashCents = playerCash - playerActualPaidCents;
  const totalArrearsAfterCents = existingArrears + unpaidShortfallCents;

  const monthlyBaseline = Math.max(100000, Math.round(totalDueCents / elapsedMonths));
  const arrearsStage = getArrearsEscalationStage(totalArrearsAfterCents, monthlyBaseline);

  const wentOverdrawn = allowNegative && playerNewCashCents < 0 && playerAssignedShareCents > usablePlayerFunds;
  const stressDelta =
    unpaidShortfallCents <= 0
      ? wentOverdrawn
        ? 4
        : -2
      : arrearsStage === 'reminder'
      ? 4
      : arrearsStage === 'payment_arrangement'
      ? 8
      : arrearsStage === 'service_warning'
      ? 14
      : 22;

  const relationshipTensionDelta =
    unpaidShortfallCents <= 0
      ? wentOverdrawn
        ? 2
        : -1
      : arrearsStage === 'reminder'
      ? 3
      : 8;

  const creditScorePenalty =
    unpaidShortfallCents <= 0
      ? 0
      : arrearsStage === 'reminder'
      ? 5
      : arrearsStage === 'payment_arrangement'
      ? 15
      : arrearsStage === 'service_warning'
      ? 30
      : 50;

  return {
    elapsedMonths,
    totalDueCents,
    playerAssignedShareCents,
    partnerAssignedShareCents: targetPartnerShare,
    partnerActualPaidCents,
    partnerRemainingFundsCents,
    playerActualPaidCents,
    playerNewCashCents,
    unpaidShortfallCents,
    totalArrearsAfterCents,
    arrearsStage,
    stressDelta,
    relationshipTensionDelta,
    creditScorePenalty,
  };
}
