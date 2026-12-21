import type { WorldState } from '../world/types';
import type { SimState } from './mylife';
import { formatRand } from './mylife';

export type BankId =
  | 'capitec'
  | 'fnb'
  | 'standard'
  | 'absa'
  | 'nedbank'
  | 'tymebank'
  | 'discovery';

export type BankTierId = 'mzansi' | 'everyday' | 'gold' | 'premier' | 'black_card';

export interface BankDef {
  id: BankId;
  name: string;
  shortName: string;
  emoji: string;
  colorHex: string;
  tagline: string;
  /** Extra interest rate spread over/under SARB baseline */
  rateBonus: number;
  feeDiscountPct: number;
}

export interface BankTierDef {
  id: BankTierId;
  name: string;
  badge: string;
  minAge: number;
  minMonthlyIncome: number;
  minOpeningDeposit: number;
  /** Asset-based wealth override for entrepreneurs/investors without regular payroll */
  altWealthOverride: number | null;
  dailyTxLimit: number;
  monthlyFee: number;
  interestSpread: number;
  maxLoanAmount: number;
}

export interface BankAccount {
  id: string;
  bankId: BankId;
  bankName: string;
  tierId: BankTierId;
  tierName: string;
  accountNumber: string;
  balance: number;
  openedAtAge: number;
  annualInterestRate: number;
}

export interface BankLoan {
  id: string;
  bankId: BankId;
  bankName: string;
  principalRemaining: number;
  originalPrincipal: number;
  annualInterestRate: number;
  monthlyPayment: number;
  monthsRemaining: number;
}

export interface BankTransaction {
  id: string;
  accountId: string;
  bankName: string;
  type: 'open' | 'deposit' | 'withdraw' | 'transfer_in' | 'transfer_out' | 'interest' | 'fee' | 'loan_disburse' | 'loan_repay';
  amount: number;
  balanceAfter: number;
  note: string;
  age: number;
  months: number;
}

export const SA_BANKS: BankDef[] = [
  {
    id: 'capitec',
    name: 'Capitec Bank',
    shortName: 'Capitec',
    emoji: '💙',
    colorHex: '#0072CE',
    tagline: 'Simple transparent fees & solid everyday savings interest.',
    rateBonus: 0.004,
    feeDiscountPct: 25,
  },
  {
    id: 'fnb',
    name: 'First National Bank (FNB)',
    shortName: 'FNB',
    emoji: '🩵',
    colorHex: '#009999',
    tagline: 'Rewards ecosystem, digital forex & Private Wealth desks.',
    rateBonus: 0.002,
    feeDiscountPct: 0,
  },
  {
    id: 'standard',
    name: 'Standard Bank',
    shortName: 'Standard',
    emoji: '🏦',
    colorHex: '#0033A1',
    tagline: 'Africa’s largest lender for bonds, corporate & global banking.',
    rateBonus: 0.003,
    feeDiscountPct: 0,
  },
  {
    id: 'absa',
    name: 'Absa Bank',
    shortName: 'Absa',
    emoji: '❤️',
    colorHex: '#DC0032',
    tagline: 'Strong vehicle finance, business banking & Gold/Wealth perks.',
    rateBonus: 0.002,
    feeDiscountPct: 5,
  },
  {
    id: 'nedbank',
    name: 'Nedbank',
    shortName: 'Nedbank',
    emoji: '💚',
    colorHex: '#006341',
    tagline: 'Greenbacks banking, green-energy loans & Private Clients.',
    rateBonus: 0.003,
    feeDiscountPct: 5,
  },
  {
    id: 'tymebank',
    name: 'TymeBank',
    shortName: 'TymeBank',
    emoji: '💛',
    colorHex: '#F59E0B',
    tagline: 'Digital-first zero-fee transactional banking & GoalSave boosts.',
    rateBonus: 0.012,
    feeDiscountPct: 60,
  },
  {
    id: 'discovery',
    name: 'Discovery Bank',
    shortName: 'Discovery',
    emoji: '💜',
    colorHex: '#6D28D9',
    tagline: 'Vitality Money dynamic interest rates for healthy savers.',
    rateBonus: 0.009,
    feeDiscountPct: 0,
  },
];

export const SA_BANK_TIERS: BankTierDef[] = [
  {
    id: 'mzansi',
    name: 'Mzansi Easy Account',
    badge: 'STARTER',
    minAge: 14,
    minMonthlyIncome: 0,
    minOpeningDeposit: 50,
    altWealthOverride: 0,
    dailyTxLimit: 3000,
    monthlyFee: 12,
    interestSpread: -0.008,
    maxLoanAmount: 3500,
  },
  {
    id: 'everyday',
    name: 'Everyday / Aspire Account',
    badge: 'ASPIRE',
    minAge: 18,
    minMonthlyIncome: 5000,
    minOpeningDeposit: 300,
    altWealthOverride: 50000,
    dailyTxLimit: 18000,
    monthlyFee: 55,
    interestSpread: 0,
    maxLoanAmount: 35000,
  },
  {
    id: 'gold',
    name: 'Gold Cheque & Savings',
    badge: 'GOLD',
    minAge: 18,
    minMonthlyIncome: 16000,
    minOpeningDeposit: 2000,
    altWealthOverride: 350000,
    dailyTxLimit: 60000,
    monthlyFee: 115,
    interestSpread: 0.008,
    maxLoanAmount: 180000,
  },
  {
    id: 'premier',
    name: 'Premier Banking',
    badge: 'PREMIER',
    minAge: 21,
    minMonthlyIncome: 40000,
    minOpeningDeposit: 10000,
    altWealthOverride: 950000,
    dailyTxLimit: 250000,
    monthlyFee: 245,
    interestSpread: 0.018,
    maxLoanAmount: 750000,
  },
  {
    id: 'black_card',
    name: 'Private Wealth Black Card',
    badge: 'BLACK CARD',
    minAge: 23,
    minMonthlyIncome: 85000,
    minOpeningDeposit: 35000,
    altWealthOverride: 2500000,
    dailyTxLimit: 2500000,
    monthlyFee: 520,
    interestSpread: 0.028,
    maxLoanAmount: 5000000,
  },
];

export function getBankById(bankId: BankId): BankDef {
  return SA_BANKS.find((b) => b.id === bankId) ?? SA_BANKS[0];
}

export function getBankTierById(tierId: BankTierId): BankTierDef {
  return SA_BANK_TIERS.find((t) => t.id === tierId) ?? SA_BANK_TIERS[0];
}

export function getPlayerMonthlyEarnings(sim: SimState): number {
  const jobIncome = sim.job?.monthlySalary ?? 0;
  const shopIncome = (sim.ownedShops ?? []).reduce((s, b) => s + b.monthlyIncome, 0);
  return jobIncome + shopIncome;
}

export function getTotalBankBalances(sim: SimState): number {
  return (sim.bankAccounts ?? []).reduce((sum, a) => sum + a.balance, 0);
}

export function checkBankTierEligibility(
  sim: SimState,
  tier: BankTierDef
): { eligible: boolean; reason?: string } {
  if (sim.prison?.inPrison) {
    return { eligible: false, reason: 'Cannot open new bank accounts while incarcerated' };
  }
  if (sim.age < tier.minAge) {
    return { eligible: false, reason: `Requires Age ${tier.minAge}+` };
  }
  const monthlyIncome = getPlayerMonthlyEarnings(sim);
  const liquidWealth = sim.money + getTotalBankBalances(sim);

  const meetsIncome = monthlyIncome >= tier.minMonthlyIncome;
  const meetsWealth =
    tier.altWealthOverride !== null && liquidWealth >= tier.altWealthOverride;

  if (!meetsIncome && !meetsWealth) {
    return {
      eligible: false,
      reason: `Requires ${formatRand(tier.minMonthlyIncome)}/mo income or ${formatRand(
        tier.altWealthOverride ?? 0
      )} net liquidity`,
    };
  }
  if (sim.money < tier.minOpeningDeposit) {
    return {
      eligible: false,
      reason: `Requires ${formatRand(tier.minOpeningDeposit)} opening deposit`,
    };
  }
  return { eligible: true };
}

export function computeEffectiveRate(
  bank: BankDef,
  tier: BankTierDef,
  worldState?: WorldState
): number {
  const baseSavings = worldState?.economy.savingsInterestRate
    ? worldState.economy.savingsInterestRate / 100
    : 0.068;
  return Math.max(0.02, Number((baseSavings + bank.rateBonus + tier.interestSpread).toFixed(4)));
}

export function openBankAccount(
  prev: SimState,
  bankId: BankId,
  tierId: BankTierId,
  initialDeposit: number
): { state: SimState; ok: boolean; msg: string } {
  const bank = getBankById(bankId);
  const tier = getBankTierById(tierId);
  const elig = checkBankTierEligibility(prev, tier);
  if (!elig.eligible) {
    return { state: prev, ok: false, msg: elig.reason ?? 'Account requirements not met.' };
  }

  const cleanAmt = Math.round(initialDeposit);
  if (!Number.isFinite(cleanAmt) || cleanAmt < tier.minOpeningDeposit) {
    return {
      state: prev,
      ok: false,
      msg: `Minimum opening deposit for ${tier.name} is ${formatRand(tier.minOpeningDeposit)}.`,
    };
  }
  if (cleanAmt > prev.money) {
    return { state: prev, ok: false, msg: 'Insufficient wallet cash for that opening deposit.' };
  }

  const next: SimState = structuredClone(prev);
  next.money -= cleanAmt;
  const accounts = next.bankAccounts ?? [];
  const acctNo = `${Math.floor(4000000000 + Math.random() * 5999999999)}`;
  const rate = computeEffectiveRate(bank, tier, next.worldState);

  const newAccount: BankAccount = {
    id: `ba_${bankId}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    bankId,
    bankName: bank.name,
    tierId,
    tierName: tier.name,
    accountNumber: acctNo,
    balance: cleanAmt,
    openedAtAge: next.age,
    annualInterestRate: rate,
  };

  next.bankAccounts = [...accounts, newAccount];
  const txOpen: BankTransaction = {
    id: `btx_${Date.now()}`,
    accountId: newAccount.id,
    bankName: bank.name,
    type: 'open',
    amount: cleanAmt,
    balanceAfter: cleanAmt,
    note: `Opened ${tier.name}`,
    age: next.age,
    months: next.months,
  };
  next.bankTransactions = [...(next.bankTransactions ?? []), txOpen].slice(-80);

  return {
    state: next,
    ok: true,
    msg: `Opened ${bank.shortName} ${tier.name} (#${acctNo}) with ${formatRand(cleanAmt)} (${(
      rate * 100
    ).toFixed(2)}% p.a.)`,
  };
}

export function depositToBank(
  prev: SimState,
  accountId: string,
  amount: number
): { state: SimState; ok: boolean; msg: string } {
  const cleanAmt = Math.round(amount);
  if (!Number.isFinite(cleanAmt) || cleanAmt <= 0) {
    return { state: prev, ok: false, msg: 'Enter a valid deposit amount greater than R0.' };
  }
  if (cleanAmt > prev.money) {
    return { state: prev, ok: false, msg: 'Not enough wallet cash to deposit that amount.' };
  }

  const next: SimState = structuredClone(prev);
  const accounts = next.bankAccounts ?? [];
  const acc = accounts.find((a) => a.id === accountId);
  if (!acc) return { state: prev, ok: false, msg: 'Bank account not found.' };

  const tier = getBankTierById(acc.tierId);
  if (cleanAmt > tier.dailyTxLimit) {
    return {
      state: prev,
      ok: false,
      msg: `${tier.name} transaction limit is ${formatRand(tier.dailyTxLimit)} per transfer. Upgrade tier for higher limits!`,
    };
  }

  next.money -= cleanAmt;
  acc.balance += cleanAmt;
  next.bankAccounts = accounts;
  const txDep: BankTransaction = {
    id: `btx_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    accountId: acc.id,
    bankName: acc.bankName,
    type: 'deposit',
    amount: cleanAmt,
    balanceAfter: acc.balance,
    note: 'Custom Cash Deposit',
    age: next.age,
    months: next.months,
  };
  next.bankTransactions = [...(next.bankTransactions ?? []), txDep].slice(-80);

  return {
    state: next,
    ok: true,
    msg: `Deposited ${formatRand(cleanAmt)} into ${acc.bankName} (${acc.tierName}).`,
  };
}

export function withdrawFromBank(
  prev: SimState,
  accountId: string,
  amount: number
): { state: SimState; ok: boolean; msg: string } {
  const cleanAmt = Math.round(amount);
  if (!Number.isFinite(cleanAmt) || cleanAmt <= 0) {
    return { state: prev, ok: false, msg: 'Enter a valid withdrawal amount greater than R0.' };
  }

  const next: SimState = structuredClone(prev);
  const accounts = next.bankAccounts ?? [];
  const acc = accounts.find((a) => a.id === accountId);
  if (!acc) return { state: prev, ok: false, msg: 'Bank account not found.' };

  if (cleanAmt > acc.balance) {
    return { state: prev, ok: false, msg: 'Insufficient funds in this bank account.' };
  }

  const tier = getBankTierById(acc.tierId);
  if (cleanAmt > tier.dailyTxLimit) {
    return {
      state: prev,
      ok: false,
      msg: `${tier.name} withdrawal limit is ${formatRand(tier.dailyTxLimit)} per transaction.`,
    };
  }

  acc.balance -= cleanAmt;
  next.money += cleanAmt;
  next.bankAccounts = accounts;
  const txWd: BankTransaction = {
    id: `btx_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    accountId: acc.id,
    bankName: acc.bankName,
    type: 'withdraw',
    amount: -cleanAmt,
    balanceAfter: acc.balance,
    note: 'Custom Cash Withdrawal',
    age: next.age,
    months: next.months,
  };
  next.bankTransactions = [...(next.bankTransactions ?? []), txWd].slice(-80);

  return {
    state: next,
    ok: true,
    msg: `Withdrew ${formatRand(cleanAmt)} from ${acc.bankName} to your wallet.`,
  };
}

export function transferBetweenBanks(
  prev: SimState,
  fromAccountId: string,
  toAccountId: string,
  amount: number
): { state: SimState; ok: boolean; msg: string } {
  if (fromAccountId === toAccountId) {
    return { state: prev, ok: false, msg: 'Choose two different accounts to transfer.' };
  }
  const cleanAmt = Math.round(amount);
  if (!Number.isFinite(cleanAmt) || cleanAmt <= 0) {
    return { state: prev, ok: false, msg: 'Enter a valid transfer amount.' };
  }

  const next: SimState = structuredClone(prev);
  const accounts = next.bankAccounts ?? [];
  const fromAcc = accounts.find((a) => a.id === fromAccountId);
  const toAcc = accounts.find((a) => a.id === toAccountId);
  if (!fromAcc || !toAcc) return { state: prev, ok: false, msg: 'Source or target account not found.' };
  if (cleanAmt > fromAcc.balance) return { state: prev, ok: false, msg: 'Insufficient funds to transfer.' };

  const tier = getBankTierById(fromAcc.tierId);
  if (cleanAmt > tier.dailyTxLimit) {
    return { state: prev, ok: false, msg: `Exceeds ${tier.name} transfer limit (${formatRand(tier.dailyTxLimit)}).` };
  }

  fromAcc.balance -= cleanAmt;
  toAcc.balance += cleanAmt;
  next.bankAccounts = accounts;
  const txOut: BankTransaction = {
    id: `btx_out_${Date.now()}`,
    accountId: fromAcc.id,
    bankName: fromAcc.bankName,
    type: 'transfer_out',
    amount: -cleanAmt,
    balanceAfter: fromAcc.balance,
    note: `EFT to ${toAcc.bankName}`,
    age: next.age,
    months: next.months,
  };
  const txIn: BankTransaction = {
    id: `btx_in_${Date.now() + 1}`,
    accountId: toAcc.id,
    bankName: toAcc.bankName,
    type: 'transfer_in',
    amount: cleanAmt,
    balanceAfter: toAcc.balance,
    note: `EFT from ${fromAcc.bankName}`,
    age: next.age,
    months: next.months,
  };
  next.bankTransactions = [...(next.bankTransactions ?? []), txOut, txIn].slice(-80);

  return {
    state: next,
    ok: true,
    msg: `EFT sent: ${formatRand(cleanAmt)} from ${fromAcc.bankName} to ${toAcc.bankName}.`,
  };
}

export function takeBankLoan(
  prev: SimState,
  bankId: BankId,
  amount: number,
  termMonths: 12 | 24 | 36 | 60
): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 18) return { state: prev, ok: false, msg: 'Loans are only available for ages 18+.' };
  const accounts = (prev.bankAccounts ?? []).filter((a) => a.bankId === bankId);
  if (accounts.length === 0) {
    return { state: prev, ok: false, msg: 'Open an account at this bank first to apply for credit.' };
  }
  const highestTier = accounts.reduce(
    (best, a) => {
      const idx = SA_BANK_TIERS.findIndex((t) => t.id === a.tierId);
      return idx > best.idx ? { idx, tier: SA_BANK_TIERS[idx] } : best;
    },
    { idx: 0, tier: SA_BANK_TIERS[0] }
  ).tier;

  const cleanAmt = Math.round(amount);
  if (!Number.isFinite(cleanAmt) || cleanAmt < 1000) {
    return { state: prev, ok: false, msg: 'Minimum bank loan is R1,000.' };
  }

  const totalDebt = (prev.bankLoans ?? []).reduce((s, l) => s + l.principalRemaining, 0);
  if (totalDebt + cleanAmt > highestTier.maxLoanAmount) {
    return {
      state: prev,
      ok: false,
      msg: `Your ${highestTier.name} credit limit is ${formatRand(highestTier.maxLoanAmount)} total.`,
    };
  }

  const next: SimState = structuredClone(prev);
  const bank = getBankById(bankId);
  const prime = next.worldState?.economy.primeLendingRate
    ? next.worldState.economy.primeLendingRate / 100
    : 0.1125;
  const apr = Number((prime + (highestTier.id === 'black_card' ? -0.015 : 0.012)).toFixed(4));
  const monthlyRate = apr / 12;
  const monthlyPay = Math.round(
    (cleanAmt * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths))
  );

  next.money += cleanAmt;
  const loan: BankLoan = {
    id: `loan_${Date.now()}`,
    bankId,
    bankName: bank.name,
    principalRemaining: cleanAmt,
    originalPrincipal: cleanAmt,
    annualInterestRate: apr,
    monthlyPayment: monthlyPay,
    monthsRemaining: termMonths,
  };
  next.bankLoans = [...(next.bankLoans ?? []), loan];

  return {
    state: next,
    ok: true,
    msg: `Loan approved by ${bank.shortName}: +${formatRand(cleanAmt)} at ${(apr * 100).toFixed(
      2
    )}% APR (${formatRand(monthlyPay)}/mo × ${termMonths}mo).`,
  };
}

export function repayBankLoan(
  prev: SimState,
  loanId: string,
  amount: number
): { state: SimState; ok: boolean; msg: string } {
  const cleanAmt = Math.round(amount);
  if (!Number.isFinite(cleanAmt) || cleanAmt <= 0) {
    return { state: prev, ok: false, msg: 'Enter a valid repayment amount.' };
  }
  const next: SimState = structuredClone(prev);
  const loans = next.bankLoans ?? [];
  const loan = loans.find((l) => l.id === loanId);
  if (!loan) return { state: prev, ok: false, msg: 'Loan not found.' };
  const pay = Math.min(cleanAmt, loan.principalRemaining);
  if (next.money < pay) {
    return { state: prev, ok: false, msg: 'Insufficient wallet cash for that loan payment.' };
  }
  next.money -= pay;
  loan.principalRemaining -= pay;
  if (loan.principalRemaining <= 0) {
    next.bankLoans = loans.filter((l) => l.id !== loanId);
    return { state: next, ok: true, msg: `Paid off your ${loan.bankName} loan in full! 🎉` };
  }
  return {
    state: next,
    ok: true,
    msg: `Paid ${formatRand(pay)} toward ${loan.bankName} loan (${formatRand(loan.principalRemaining)} left).`,
  };
}

/**
 * Advances savings interest, monthly account fees, and loan repayments once per Age-Up.
 */
export function stepBankingPeriod(
  sim: SimState,
  monthsElapsed: number
): { interestEarned: number; feesPaid: number; loanPaid: number } {
  let interestEarned = 0;
  let feesPaid = 0;
  let loanPaid = 0;

  const accounts = sim.bankAccounts ?? [];
  for (const acc of accounts) {
    const bank = getBankById(acc.bankId);
    const tier = getBankTierById(acc.tierId);
    const effRate = computeEffectiveRate(bank, tier, sim.worldState);
    acc.annualInterestRate = effRate;

    const interest = Math.round(acc.balance * effRate * (monthsElapsed / 12));
    const feePerMonth = Math.round(tier.monthlyFee * (1 - bank.feeDiscountPct / 100));
    const totalFee = Math.min(acc.balance + interest, feePerMonth * monthsElapsed);

    acc.balance = Math.max(0, acc.balance + interest - totalFee);
    interestEarned += interest;
    feesPaid += totalFee;
  }

  const loans = sim.bankLoans ?? [];
  const remainingLoans: BankLoan[] = [];
  for (const loan of loans) {
    const installment = Math.min(
      loan.principalRemaining + Math.round(loan.principalRemaining * loan.annualInterestRate * (monthsElapsed / 12)),
      loan.monthlyPayment * monthsElapsed
    );
    const actualPay = Math.min(Math.max(0, sim.money), installment);
    sim.money -= actualPay;
    loanPaid += actualPay;
    const interestCharge = Math.round(loan.principalRemaining * loan.annualInterestRate * (monthsElapsed / 12));
    loan.principalRemaining = Math.max(0, loan.principalRemaining + interestCharge - actualPay);
    loan.monthsRemaining = Math.max(0, loan.monthsRemaining - monthsElapsed);
    if (loan.principalRemaining > 0) {
      remainingLoans.push(loan);
    }
  }
  sim.bankLoans = remainingLoans;

  return { interestEarned, feesPaid, loanPaid };
}
