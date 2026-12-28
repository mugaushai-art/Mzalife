/**
 * Central integer-cents financial engine.
 * Single source of truth for transaction recording, idempotency (duplicate prevention),
 * recurring period expense math, lifetime earnings accounting, and net worth.
 */
export type FinancialCategory =
  | 'salary'
  | 'business_revenue'
  | 'business_expense'
  | 'music_royalties'
  | 'performance_fees'
  | 'sponsorships'
  | 'investment_income'
  | 'rental_income'
  | 'tax'
  | 'rent'
  | 'mortgage'
  | 'groceries'
  | 'transport'
  | 'utilities'
  | 'medical'
  | 'education'
  | 'insurance'
  | 'debt_repayment'
  | 'loan_disbursement'
  | 'asset_purchase'
  | 'asset_sale'
  | 'household_contribution'
  | 'inheritance'
  | 'gift'
  | 'gambling'
  | 'fine'
  | 'maintenance'
  | 'bank_transfer'
  | 'general';

export type TransactionStatus = 'completed' | 'partial' | 'pending' | 'reversed' | 'failed';

export interface FinancialTransaction {
  id: string;
  idempotencyKey?: string;
  datePeriodKey: string; // e.g. Y25M6
  age: number;
  months: number;
  characterId: string;
  category: FinancialCategory;
  description: string;
  /** Signed integer cents (+ inflow, - outflow). */
  amountCents: number;
  previousBalanceCents: number;
  newBalanceCents: number;
  source: string;
  destination: string;
  relatedEntityId?: string;
  status: TransactionStatus;
}

/** Categories that represent REAL earned income (never loans, withdrawals, or internal transfers). */
const EARNED_INCOME_CATEGORIES = new Set<FinancialCategory>([
  'salary',
  'business_revenue',
  'music_royalties',
  'performance_fees',
  'sponsorships',
  'investment_income',
  'rental_income',
]);

/** Categories explicitly excluded from lifetime earnings even if positive. */
const NON_EARNINGS_CATEGORIES = new Set<FinancialCategory>([
  'loan_disbursement',
  'bank_transfer',
]);

export function randsToCents(rands: number): number {
  if (!Number.isFinite(rands)) return 0;
  return Math.round(rands * 100);
}

export function centsToRands(cents: number): number {
  if (!Number.isFinite(cents)) return 0;
  return Math.round(cents) / 100;
}

export function centsToWholeRands(cents: number): number {
  if (!Number.isFinite(cents)) return 0;
  return Math.round(cents / 100);
}

export function formatCentsZAR(cents: number): string {
  const safe = Number.isFinite(cents) ? Math.round(cents) : 0;
  const neg = safe < 0;
  const abs = Math.abs(safe);
  const rands = Math.floor(abs / 100);
  const remCents = abs % 100;
  const formattedRands = rands.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const suffix = remCents > 0 ? `.${String(remCents).padStart(2, '0')}` : '';
  return `${neg ? '-' : ''}R${formattedRands}${suffix}`;
}

export function isEarnedIncomeCategory(category: FinancialCategory): boolean {
  if (NON_EARNINGS_CATEGORIES.has(category)) return false;
  return EARNED_INCOME_CATEGORIES.has(category);
}

export interface FinancialLedgerState {
  cashCents: number;
  grossIncomeCents: number;
  netIncomeCents: number;
  totalExpensesCents: number;
  lifetimeEarningsCents: number;
  transactions: FinancialTransaction[];
  processedKeys: string[];
}

export function createFinancialLedgerState(initialCashCents: number = 0): FinancialLedgerState {
  const safeCash = Number.isFinite(initialCashCents) ? Math.round(initialCashCents) : 0;
  return {
    cashCents: safeCash,
    grossIncomeCents: 0,
    netIncomeCents: 0,
    totalExpensesCents: 0,
    lifetimeEarningsCents: 0,
    transactions: [],
    processedKeys: [],
  };
}

export interface RecordTransactionInput {
  id?: string;
  idempotencyKey?: string;
  datePeriodKey: string;
  age: number;
  months: number;
  characterId: string;
  category: FinancialCategory;
  description: string;
  amountCents: number;
  grossAmountCents?: number;
  source: string;
  destination: string;
  relatedEntityId?: string;
  status?: TransactionStatus;
  /** When false, blocks transactions that would drive cash below zero. Default true (allows debt/overdraft). */
  allowNegative?: boolean;
}

export interface RecordTransactionResult {
  ledger: FinancialLedgerState;
  transaction: FinancialTransaction | null;
  applied: boolean;
  duplicate: boolean;
  reason?: string;
}

let txIdSequence = 0;

/**
 * Records a financial transaction with strict idempotency, integer-cent precision,
 * and accurate lifetime-earnings accounting.
 * Loans, withdrawals, and internal transfers NEVER inflate lifetimeEarningsCents.
 */
export function recordFinancialTransaction(
  ledger: FinancialLedgerState,
  input: RecordTransactionInput
): RecordTransactionResult {
  if (!Number.isFinite(input.amountCents)) {
    return {
      ledger,
      transaction: null,
      applied: false,
      duplicate: false,
      reason: 'Invalid non-finite transaction amount.',
    };
  }

  const key = input.idempotencyKey;
  if (key && ledger.processedKeys.includes(key)) {
    return {
      ledger,
      transaction: null,
      applied: false,
      duplicate: true,
      reason: `Duplicate transaction skipped for key "${key}".`,
    };
  }

  const amountCents = Math.round(input.amountCents);
  const previousBalanceCents = Math.round(ledger.cashCents);
  if (input.allowNegative === false && previousBalanceCents + amountCents < 0) {
    return {
      ledger,
      transaction: null,
      applied: false,
      duplicate: false,
      reason: 'Insufficient available funds.',
    };
  }

  const newBalanceCents = previousBalanceCents + amountCents;
  txIdSequence += 1;
  const txId =
    input.id ||
    `tx_${input.datePeriodKey}_${input.category}_${txIdSequence}_${Math.abs(amountCents)}`;

  const transaction: FinancialTransaction = {
    id: txId,
    idempotencyKey: key,
    datePeriodKey: input.datePeriodKey,
    age: Math.max(0, Math.floor(input.age)),
    months: Math.max(0, Math.min(11, Math.floor(input.months))),
    characterId: input.characterId,
    category: input.category,
    description: input.description,
    amountCents,
    previousBalanceCents,
    newBalanceCents,
    source: input.source,
    destination: input.destination,
    relatedEntityId: input.relatedEntityId,
    status: input.status ?? 'completed',
  };

  let grossIncomeCents = ledger.grossIncomeCents;
  let netIncomeCents = ledger.netIncomeCents;
  let totalExpensesCents = ledger.totalExpensesCents;
  let lifetimeEarningsCents = ledger.lifetimeEarningsCents;

  if (amountCents > 0) {
    if (isEarnedIncomeCategory(input.category)) {
      const gross =
        typeof input.grossAmountCents === 'number' && Number.isFinite(input.grossAmountCents)
          ? Math.max(amountCents, Math.round(input.grossAmountCents))
          : amountCents;
      grossIncomeCents += gross;
      netIncomeCents += amountCents;
      lifetimeEarningsCents += amountCents;
    }
  } else if (amountCents < 0) {
    if (input.category !== 'bank_transfer') {
      totalExpensesCents += Math.abs(amountCents);
    }
  }

  const nextProcessedKeys = key
    ? [...ledger.processedKeys.slice(-500), key]
    : ledger.processedKeys;

  const nextLedger: FinancialLedgerState = {
    cashCents: newBalanceCents,
    grossIncomeCents,
    netIncomeCents,
    totalExpensesCents,
    lifetimeEarningsCents,
    transactions: [transaction, ...ledger.transactions.slice(0, 499)],
    processedKeys: nextProcessedKeys,
  };

  return {
    ledger: nextLedger,
    transaction,
    applied: true,
    duplicate: false,
  };
}

export interface RecurringExpenseResult {
  elapsedMonths: number;
  monthlyRentCents: number;
  monthlyGroceriesCents: number;
  monthlyTransportCents: number;
  monthlyUtilitiesCents: number;
  periodRentCents: number;
  periodGroceriesCents: number;
  periodTransportCents: number;
  periodUtilitiesCents: number;
  monthlyTotalCents: number;
  periodTotalCents: number;
}

/**
 * Exact period expense calculator (fixes the 6-months-salary vs 1-month-bills bug).
 * Example:
 *   Monthly net salary = R10,000, rent = R3,000, groceries = R1,500, transport = R500, elapsed = 6 mo
 *   -> periodIncome = R60,000, periodTotal = R30,000, remaining = R30,000.
 */
export function calculateRecurringPeriodExpensesCents(params: {
  monthlyRentCents: number;
  monthlyGroceriesCents: number;
  monthlyTransportCents: number;
  monthlyUtilitiesCents?: number;
  elapsedMonths: number;
}): RecurringExpenseResult {
  const elapsed = Math.max(0, Math.floor(Number.isFinite(params.elapsedMonths) ? params.elapsedMonths : 0));
  const rent = Math.max(0, Math.round(params.monthlyRentCents || 0));
  const groceries = Math.max(0, Math.round(params.monthlyGroceriesCents || 0));
  const transport = Math.max(0, Math.round(params.monthlyTransportCents || 0));
  const utilities = Math.max(0, Math.round(params.monthlyUtilitiesCents || 0));

  const monthlyTotalCents = rent + groceries + transport + utilities;

  return {
    elapsedMonths: elapsed,
    monthlyRentCents: rent,
    monthlyGroceriesCents: groceries,
    monthlyTransportCents: transport,
    monthlyUtilitiesCents: utilities,
    periodRentCents: rent * elapsed,
    periodGroceriesCents: groceries * elapsed,
    periodTransportCents: transport * elapsed,
    periodUtilitiesCents: utilities * elapsed,
    monthlyTotalCents,
    periodTotalCents: monthlyTotalCents * elapsed,
  };
}

export interface NetWorthSnapshotInput {
  cashCents: number;
  bankBalancesCents: number;
  investmentsCents: number;
  propertyEquityCents: number;
  businessEquityCents: number;
  vehiclesValueCents?: number;
  totalDebtCents: number;
  outstandingArrearsCents: number;
}

export interface NetWorthSummary {
  totalAssetsCents: number;
  totalLiabilitiesCents: number;
  netWorthCents: number;
}

export function computeNetWorthCents(input: NetWorthSnapshotInput): NetWorthSummary {
  const safe = (v: number | undefined): number =>
    typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : 0;

  const cash = safe(input.cashCents);
  const bank = Math.max(0, safe(input.bankBalancesCents));
  const investments = Math.max(0, safe(input.investmentsCents));
  const property = Math.max(0, safe(input.propertyEquityCents));
  const business = Math.max(0, safe(input.businessEquityCents));
  const vehicles = Math.max(0, safe(input.vehiclesValueCents));
  const debt = Math.max(0, safe(input.totalDebtCents));
  const arrears = Math.max(0, safe(input.outstandingArrearsCents));

  // If cash is negative (overdraft/shortfall), treat the negative portion as liability.
  const positiveCash = Math.max(0, cash);
  const negativeCashLiability = cash < 0 ? Math.abs(cash) : 0;

  const totalAssetsCents = positiveCash + bank + investments + property + business + vehicles;
  const totalLiabilitiesCents = debt + arrears + negativeCashLiability;
  const netWorthCents = totalAssetsCents - totalLiabilitiesCents;

  return { totalAssetsCents, totalLiabilitiesCents, netWorthCents };
}

export interface FinancialStatementSummary {
  totalInflowCents: number;
  totalOutflowCents: number;
  netFlowCents: number;
  byCategoryCents: Record<string, number>;
  transactionCount: number;
}

export function buildFinancialStatementSummary(
  transactions: readonly FinancialTransaction[],
  periodKeyFilter?: string
): FinancialStatementSummary {
  let totalInflowCents = 0;
  let totalOutflowCents = 0;
  const byCategoryCents: Record<string, number> = {};
  let count = 0;

  for (const tx of transactions) {
    if (periodKeyFilter && tx.datePeriodKey !== periodKeyFilter) continue;
    count++;
    if (tx.amountCents >= 0) totalInflowCents += tx.amountCents;
    else totalOutflowCents += Math.abs(tx.amountCents);
    byCategoryCents[tx.category] = (byCategoryCents[tx.category] ?? 0) + tx.amountCents;
  }

  return {
    totalInflowCents,
    totalOutflowCents,
    netFlowCents: totalInflowCents - totalOutflowCents,
    byCategoryCents,
    transactionCount: count,
  };
}
