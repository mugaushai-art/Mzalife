import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Building2,
  CheckCircle2,
  Landmark,
  Loader2,
  PlusCircle,
  X,
} from 'lucide-react';
import {
  BankAccount,
  BankId,
  BankTierId,
  checkBankTierEligibility,
  computeEffectiveRate,
  depositToBank,
  formatRand,
  getBankById,
  getTotalBankBalances,
  openBankAccount,
  repayBankLoan,
  SA_BANK_TIERS,
  SA_BANKS,
  SimState,
  takeBankLoan,
  transferBetweenBanks,
  withdrawFromBank,
} from '../game/mylife';
import { soundFX } from '../game/sound';

interface BankingModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState) => void;
  onOpenBankOffice?: () => void;
  onClose: () => void;
}

type PendingBankTx =
  | {
      kind: 'deposit';
      account: BankAccount;
      amount: number;
      walletAfter: number;
      bankAfter: number;
    }
  | {
      kind: 'withdraw';
      account: BankAccount;
      amount: number;
      walletAfter: number;
      bankAfter: number;
    }
  | {
      kind: 'transfer';
      fromAccount: BankAccount;
      toAccount: BankAccount;
      amount: number;
      fromAfter: number;
      toAfter: number;
    };

interface SuccessPopupState {
  title: string;
  headline: string;
  details: { label: string; value: string; tone?: 'green' | 'cyan' | 'white' }[];
}

const DEBOUNCE_MS = 2000;
const BANNER_AUTO_DISMISS_MS = 4000;

export const BankingModal: React.FC<BankingModalProps> = ({
  sim,
  onUpdateSim,
  onOpenBankOffice,
  onClose,
}) => {
  const [tab, setTab] = useState<'accounts' | 'open' | 'loans' | 'ledger'>('accounts');
  const [selectedBankId, setSelectedBankId] = useState<BankId>('capitec');
  const [selectedTierId, setSelectedTierId] = useState<BankTierId>('mzansi');
  const [openDepositInput, setOpenDepositInput] = useState('500');

  const [activeAccountId, setActiveAccountId] = useState<string>(
    () => sim.bankAccounts?.[0]?.id ?? ''
  );
  const [txAmountInput, setTxAmountInput] = useState('1000');
  const [transferToId, setTransferToId] = useState<string>('');

  const [loanBankId, setLoanBankId] = useState<BankId>('fnb');
  const [loanAmtInput, setLoanAmtInput] = useState('10000');
  const [loanTerm, setLoanTerm] = useState<12 | 24 | 36 | 60>(24);
  const [repayInput, setRepayInput] = useState('2500');

  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string; id: number } | null>(null);
  const [pendingTx, setPendingTx] = useState<PendingBankTx | null>(null);
  const [successPopup, setSuccessPopup] = useState<SuccessPopupState | null>(null);
  const [statementMonth, setStatementMonth] = useState<string>('ALL');

  // Hard mutex + 2-second debounce cooldown so rapid taps can NEVER spam transactions
  const txLockRef = useRef(false);
  const cooldownTimerRef = useRef<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const accounts: BankAccount[] = sim.bankAccounts ?? [];
  const loans = sim.bankLoans ?? [];
  const transactions = [...(sim.bankTransactions ?? [])].reverse();
  const totalBanked = getTotalBankBalances(sim);

  // Build unified monthly bank statement from bankTransactions + financialLedger
  const statementEntries = useMemo(() => {
    const bankRows = (sim.bankTransactions ?? []).map((tx) => ({
      id: `b_${tx.id}`,
      monthKey: `Age ${tx.age} · M${tx.months ?? 0}`,
      age: tx.age,
      months: tx.months ?? 0,
      source: tx.bankName,
      category: tx.type.replace('_', ' ').toUpperCase(),
      description: tx.note,
      amount: tx.amount,
      balanceAfter: tx.balanceAfter,
    }));
    const ledgerRows = (sim.financialLedger ?? []).map((le) => ({
      id: `l_${le.id}`,
      monthKey: `Age ${le.age} · M${le.months ?? 0}`,
      age: le.age,
      months: le.months ?? 0,
      source: 'Wallet / Cashflow',
      category: le.category,
      description: le.description,
      amount: le.amountZar,
      balanceAfter: le.balanceAfterZar,
    }));
    const merged = [...bankRows, ...ledgerRows];
    // Sort newest first
    merged.sort((a, b) => {
      if (b.age !== a.age) return b.age - a.age;
      return b.months - a.months;
    });
    return merged;
  }, [sim.bankTransactions, sim.financialLedger]);

  const statementMonthKeys = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const row of statementEntries) {
      if (!seen.has(row.monthKey)) {
        seen.add(row.monthKey);
        out.push(row.monthKey);
      }
    }
    return out;
  }, [statementEntries]);

  const visibleStatement = useMemo(
    () =>
      statementMonth === 'ALL'
        ? statementEntries
        : statementEntries.filter((r) => r.monthKey === statementMonth),
    [statementEntries, statementMonth]
  );

  const statementTotals = useMemo(() => {
    let moneyIn = 0;
    let moneyOut = 0;
    for (const r of visibleStatement) {
      if (r.amount >= 0) moneyIn += r.amount;
      else moneyOut += Math.abs(r.amount);
    }
    return { moneyIn, moneyOut, net: moneyIn - moneyOut };
  }, [visibleStatement]);

  const selectedAccount = accounts.find((a) => a.id === activeAccountId) ?? accounts[0] ?? null;
  const selectedBank = getBankById(selectedBankId);
  const activeTier = selectedAccount
    ? SA_BANK_TIERS.find((t) => t.id === selectedAccount.tierId) ?? SA_BANK_TIERS[0]
    : SA_BANK_TIERS[0];
  const txLimit = activeTier.dailyTxLimit;

  const effectiveOpenRates = useMemo(() => {
    const map: Record<string, number> = {};
    SA_BANK_TIERS.forEach((tier) => {
      map[tier.id] = computeEffectiveRate(selectedBank, tier, sim.worldState);
    });
    return map;
  }, [selectedBank, sim.worldState]);

  // Auto-dismiss feedback banner after 4 seconds so it never stays stuck
  useEffect(() => {
    if (!feedback) return;
    const t = window.setTimeout(() => {
      setFeedback((curr) => (curr && curr.id === feedback.id ? null : curr));
    }, BANNER_AUTO_DISMISS_MS);
    return () => window.clearTimeout(t);
  }, [feedback]);

  // Clean up debounce timer on unmount
  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current !== null) {
        window.clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  const showFeedback = (ok: boolean, msg: string) => {
    setFeedback({ ok, msg, id: Date.now() + Math.random() });
  };

  const startDebounceCooldown = () => {
    txLockRef.current = true;
    setIsProcessing(true);
    if (cooldownTimerRef.current !== null) {
      window.clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = window.setTimeout(() => {
      txLockRef.current = false;
      setIsProcessing(false);
      cooldownTimerRef.current = null;
    }, DEBOUNCE_MS);
  };

  const sanitizeDigits = (raw: string): string => raw.replace(/[^0-9]/g, '');

  const parsedTxAmt = txAmountInput.trim() === '' ? 0 : Math.floor(Number(sanitizeDigits(txAmountInput)));
  const overTxLimit = Boolean(selectedAccount && parsedTxAmt > txLimit);
  const overWallet = parsedTxAmt > sim.money;
  const overBankBalance = Boolean(selectedAccount && parsedTxAmt > selectedAccount.balance);

  const canStartDeposit =
    sim.alive &&
    !isProcessing &&
    Boolean(selectedAccount) &&
    Number.isFinite(parsedTxAmt) &&
    parsedTxAmt > 0 &&
    !overTxLimit &&
    !overWallet;

  const canStartWithdraw =
    sim.alive &&
    !isProcessing &&
    Boolean(selectedAccount) &&
    Number.isFinite(parsedTxAmt) &&
    parsedTxAmt > 0 &&
    !overTxLimit &&
    !overBankBalance;

  const canStartTransfer =
    sim.alive &&
    !isProcessing &&
    Boolean(selectedAccount && transferToId && transferToId !== selectedAccount.id) &&
    Number.isFinite(parsedTxAmt) &&
    parsedTxAmt > 0 &&
    !overTxLimit &&
    !overBankBalance;

  const applyImmediateResult = (
    res: { state: SimState; ok: boolean; msg: string },
    successMeta?: SuccessPopupState
  ) => {
    showFeedback(res.ok, res.msg);
    if (res.ok) {
      onUpdateSim(res.state);
      soundFX.playCashSound();
      if (res.state.bankAccounts && res.state.bankAccounts.length > 0 && !activeAccountId) {
        setActiveAccountId(res.state.bankAccounts[res.state.bankAccounts.length - 1].id);
      }
      if (successMeta) {
        setSuccessPopup(successMeta);
      }
    } else {
      soundFX.playWarningTone();
    }
  };

  const requestDepositConfirm = () => {
    if (txLockRef.current || isProcessing || !selectedAccount) return;
    if (!Number.isFinite(parsedTxAmt) || parsedTxAmt <= 0) {
      showFeedback(false, 'Enter a valid deposit amount greater than R0.');
      soundFX.playWarningTone();
      return;
    }
    if (parsedTxAmt > txLimit) {
      showFeedback(
        false,
        `Limit exceeded! ${selectedAccount.tierName} allows max ${formatRand(txLimit)} per transaction.`
      );
      soundFX.playWarningTone();
      return;
    }
    if (parsedTxAmt > sim.money) {
      showFeedback(false, `Insufficient wallet cash (Wallet: ${formatRand(sim.money)}).`);
      soundFX.playWarningTone();
      return;
    }
    setFeedback(null);
    setPendingTx({
      kind: 'deposit',
      account: selectedAccount,
      amount: parsedTxAmt,
      walletAfter: sim.money - parsedTxAmt,
      bankAfter: selectedAccount.balance + parsedTxAmt,
    });
  };

  const requestWithdrawConfirm = () => {
    if (txLockRef.current || isProcessing || !selectedAccount) return;
    if (!Number.isFinite(parsedTxAmt) || parsedTxAmt <= 0) {
      showFeedback(false, 'Enter a valid withdrawal amount greater than R0.');
      soundFX.playWarningTone();
      return;
    }
    if (parsedTxAmt > txLimit) {
      showFeedback(
        false,
        `Limit exceeded! ${selectedAccount.tierName} allows max ${formatRand(txLimit)} per transaction.`
      );
      soundFX.playWarningTone();
      return;
    }
    if (parsedTxAmt > selectedAccount.balance) {
      showFeedback(
        false,
        `Insufficient account balance (Banked: ${formatRand(selectedAccount.balance)}).`
      );
      soundFX.playWarningTone();
      return;
    }
    setFeedback(null);
    setPendingTx({
      kind: 'withdraw',
      account: selectedAccount,
      amount: parsedTxAmt,
      walletAfter: sim.money + parsedTxAmt,
      bankAfter: selectedAccount.balance - parsedTxAmt,
    });
  };

  const requestTransferConfirm = () => {
    if (txLockRef.current || isProcessing || !selectedAccount) return;
    const toAcc = accounts.find((a) => a.id === transferToId);
    if (!toAcc || toAcc.id === selectedAccount.id) {
      showFeedback(false, 'Choose a valid destination account.');
      soundFX.playWarningTone();
      return;
    }
    if (!Number.isFinite(parsedTxAmt) || parsedTxAmt <= 0) {
      showFeedback(false, 'Enter a valid EFT amount greater than R0.');
      soundFX.playWarningTone();
      return;
    }
    if (parsedTxAmt > txLimit) {
      showFeedback(
        false,
        `Limit exceeded! ${selectedAccount.tierName} allows max ${formatRand(txLimit)} per EFT.`
      );
      soundFX.playWarningTone();
      return;
    }
    if (parsedTxAmt > selectedAccount.balance) {
      showFeedback(false, 'Insufficient balance in source account.');
      soundFX.playWarningTone();
      return;
    }
    setFeedback(null);
    setPendingTx({
      kind: 'transfer',
      fromAccount: selectedAccount,
      toAccount: toAcc,
      amount: parsedTxAmt,
      fromAfter: selectedAccount.balance - parsedTxAmt,
      toAfter: toAcc.balance + parsedTxAmt,
    });
  };

  const executeConfirmedTx = () => {
    if (!pendingTx || txLockRef.current) return;
    const tx = pendingTx;
    setPendingTx(null);
    startDebounceCooldown();

    if (tx.kind === 'deposit') {
      const res = depositToBank(sim, tx.account.id, tx.amount);
      const updatedAcc = res.state.bankAccounts?.find((a) => a.id === tx.account.id);
      applyImmediateResult(
        res,
        res.ok
          ? {
              title: 'Deposit Successful',
              headline: `✅ Deposited ${formatRand(tx.amount)}!`,
              details: [
                {
                  label: 'Account',
                  value: `${tx.account.bankName} #${tx.account.accountNumber.slice(-4)}`,
                },
                {
                  label: 'New Bank Balance',
                  value: formatRand(updatedAcc?.balance ?? tx.bankAfter),
                  tone: 'cyan',
                },
                {
                  label: 'Wallet Remaining',
                  value: formatRand(res.state.money),
                  tone: 'green',
                },
              ],
            }
          : undefined
      );
      return;
    }

    if (tx.kind === 'withdraw') {
      const res = withdrawFromBank(sim, tx.account.id, tx.amount);
      const updatedAcc = res.state.bankAccounts?.find((a) => a.id === tx.account.id);
      applyImmediateResult(
        res,
        res.ok
          ? {
              title: 'Withdrawal Successful',
              headline: `✅ Withdrew ${formatRand(tx.amount)}!`,
              details: [
                {
                  label: 'Account',
                  value: `${tx.account.bankName} #${tx.account.accountNumber.slice(-4)}`,
                },
                {
                  label: 'New Bank Balance',
                  value: formatRand(updatedAcc?.balance ?? tx.bankAfter),
                  tone: 'cyan',
                },
                {
                  label: 'New Wallet Balance',
                  value: formatRand(res.state.money),
                  tone: 'green',
                },
              ],
            }
          : undefined
      );
      return;
    }

    if (tx.kind === 'transfer') {
      const res = transferBetweenBanks(sim, tx.fromAccount.id, tx.toAccount.id, tx.amount);
      const updatedFrom = res.state.bankAccounts?.find((a) => a.id === tx.fromAccount.id);
      const updatedTo = res.state.bankAccounts?.find((a) => a.id === tx.toAccount.id);
      applyImmediateResult(
        res,
        res.ok
          ? {
              title: 'EFT Sent',
              headline: `✅ Transferred ${formatRand(tx.amount)}!`,
              details: [
                {
                  label: `${tx.fromAccount.bankName} #${tx.fromAccount.accountNumber.slice(-4)}`,
                  value: formatRand(updatedFrom?.balance ?? tx.fromAfter),
                },
                {
                  label: `${tx.toAccount.bankName} #${tx.toAccount.accountNumber.slice(-4)}`,
                  value: formatRand(updatedTo?.balance ?? tx.toAfter),
                  tone: 'cyan',
                },
              ],
            }
          : undefined
      );
    }
  };

  const handleOpenAccount = () => {
    if (txLockRef.current || isProcessing) return;
    startDebounceCooldown();
    const cleanOpen = Math.floor(Number(sanitizeDigits(openDepositInput)));
    const res = openBankAccount(sim, selectedBankId, selectedTierId, cleanOpen);
    applyImmediateResult(
      res,
      res.ok
        ? {
            title: 'Account Opened',
            headline: `✅ Welcome to ${selectedBank.shortName}!`,
            details: [
              { label: 'Opening Deposit', value: formatRand(cleanOpen), tone: 'cyan' },
              { label: 'Wallet Remaining', value: formatRand(res.state.money), tone: 'green' },
            ],
          }
        : undefined
    );
    if (res.ok) {
      setTab('accounts');
      const newest = res.state.bankAccounts?.[res.state.bankAccounts.length - 1];
      if (newest) setActiveAccountId(newest.id);
    }
  };

  const handleTakeLoan = () => {
    if (txLockRef.current || isProcessing) return;
    startDebounceCooldown();
    const cleanAmt = Math.floor(Number(sanitizeDigits(loanAmtInput)));
    const res = takeBankLoan(sim, loanBankId, cleanAmt, loanTerm);
    applyImmediateResult(
      res,
      res.ok
        ? {
            title: 'Loan Approved',
            headline: `✅ ${formatRand(cleanAmt)} paid into your wallet!`,
            details: [
              { label: 'Term', value: `${loanTerm} Months` },
              { label: 'New Wallet Balance', value: formatRand(res.state.money), tone: 'green' },
            ],
          }
        : undefined
    );
  };

  const handleRepayLoan = (loanId: string, amount: number) => {
    if (txLockRef.current || isProcessing) return;
    startDebounceCooldown();
    const res = repayBankLoan(sim, loanId, amount);
    applyImmediateResult(res);
  };

  const formattedBtnAmt = parsedTxAmt > 0 ? formatRand(parsedTxAmt) : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="South African Multi-Bank App"
      className="fixed inset-0 z-[70] bg-[#0B0D12] flex flex-col overflow-hidden"
    >
      <div className="w-full max-w-2xl mx-auto h-full bg-[#111319] sm:border-x sm:border-white/15 text-white flex flex-col overflow-hidden relative">
        <header className="px-3.5 py-3 border-b border-white/15 bg-[#161923] flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-white text-xs font-extrabold shrink-0"
          >
            ← Life
          </button>
          <div className="flex items-center gap-2 min-w-0 flex-1 justify-center">
            <Landmark className="w-4 h-4 text-[#22C55E] shrink-0" />
            <div className="min-w-0 text-center">
              <h2 className="text-sm font-extrabold truncate">Mzansi Banking App</h2>
              <p className="text-[10.5px] text-white/65 tabular-nums truncate">
                Wallet: <strong className="text-[#22C55E]">{formatRand(sim.money)}</strong> · Banked:{' '}
                <strong className="text-[#22D3EE]">{formatRand(totalBanked)}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Banking"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <nav className="px-3 py-2 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto bg-[#0E1016] shrink-0">
          {(
            [
              ['accounts', `My Accounts (${accounts.length})`],
              ['open', 'Open Account (7 Banks)'],
              ['loans', `Credit & Loans (${loans.length})`],
              ['ledger', 'Bank Statement'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setFeedback(null);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                tab === id
                  ? 'bg-white text-black'
                  : 'border border-white/15 text-white/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Auto-dismissing + manually closeable toast banner */}
        {feedback && (
          <div
            className={`px-3.5 py-2 text-xs font-semibold border-b border-white/10 flex items-center justify-between gap-2 shrink-0 ${
              feedback.ok ? 'bg-[#14532D]/85 text-[#BBF7D0]' : 'bg-[#7F1D1D]/90 text-[#FECACA]'
            }`}
          >
            <span className="leading-snug">{feedback.msg}</span>
            <button
              type="button"
              aria-label="Dismiss message"
              onClick={() => setFeedback(null)}
              className="w-6 h-6 rounded-full bg-black/25 hover:bg-black/45 flex items-center justify-center shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <main className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 journal-scroll">
          {tab === 'accounts' && (
            <>
              {accounts.length === 0 ? (
                <div className="rounded-2xl border border-white/15 p-6 text-center space-y-3">
                  <Building2 className="w-8 h-8 text-white/50 mx-auto" />
                  <div className="text-sm font-bold">No Bank Accounts Open Yet</div>
                  <p className="text-xs text-white/65 max-w-sm mx-auto">
                    Choose from 7 South African banks (Capitec, FNB, Standard Bank, Absa, Nedbank, TymeBank, Discovery) and deposit or withdraw any custom Rand amount.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('open')}
                    className="min-h-[44px] px-5 rounded-xl bg-white text-black text-xs font-bold hover:bg-white/90"
                  >
                    Open Your First Account
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {accounts.map((acc) => {
                      const active = selectedAccount?.id === acc.id;
                      const bank = getBankById(acc.bankId);
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => {
                            setActiveAccountId(acc.id);
                            setFeedback(null);
                          }}
                          className={`rounded-xl p-3 text-left border transition-colors ${
                            active
                              ? 'border-white bg-white/[0.08]'
                              : 'border-white/15 bg-white/[0.03] hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold">
                              {bank.emoji} {acc.bankName}
                            </span>
                            <span className="font-mono text-white/60">#{acc.accountNumber.slice(-4)}</span>
                          </div>
                          <div className="text-lg font-mono font-black tabular-nums text-[#22C55E] mt-1">
                            {formatRand(acc.balance)}
                          </div>
                          <div className="text-[11px] text-white/65 tabular-nums">
                            {acc.tierName} · {(acc.annualInterestRate * 100).toFixed(2)}% p.a.
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedAccount && (
                    <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-4 space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] text-white/55">Active Account</div>
                          <div className="text-sm font-extrabold">
                            {selectedAccount.bankName} · {selectedAccount.tierName}
                          </div>
                          <div className="text-[10.5px] font-mono text-white/50">
                            Account #{selectedAccount.accountNumber.slice(-4)}
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tabular-nums border ${
                            overTxLimit
                              ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                              : 'border-white/15 bg-white/5 text-white/75'
                          }`}
                        >
                          Limit: {formatRand(txLimit)}/tx
                        </span>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="bank-tx-amount"
                          className="block text-xs text-white/75 font-semibold"
                        >
                          Custom Transaction Amount (ZAR)
                        </label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-mono font-bold text-white/55">
                            R
                          </span>
                          <input
                            id="bank-tx-amount"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            autoComplete="off"
                            value={txAmountInput}
                            onChange={(e) => setTxAmountInput(sanitizeDigits(e.target.value))}
                            placeholder="0"
                            className={`w-full rounded-xl bg-black/50 border pl-8 pr-3 py-3 text-base font-mono font-bold tabular-nums text-white focus:outline-none ${
                              overTxLimit
                                ? 'border-rose-400 focus:border-rose-300'
                                : 'border-white/25 focus:border-[#22C55E]'
                            }`}
                          />
                        </div>

                        {overTxLimit && (
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-300 bg-rose-500/10 border border-rose-400/30 rounded-xl px-3 py-2">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              Exceeds {activeTier.name} limit of {formatRand(txLimit)}/tx. Lower the amount or open a higher tier account.
                            </span>
                          </div>
                        )}

                        {!overTxLimit && parsedTxAmt > 0 && overWallet && (
                          <div className="text-[11px] font-semibold text-amber-300">
                            Amount exceeds your Wallet cash ({formatRand(sim.money)}) for deposits.
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5">
                          {[250, 1000, 3000, 5000, 25000].map((preset) => {
                            const disabledPreset = preset > txLimit;
                            return (
                              <button
                                key={preset}
                                type="button"
                                disabled={isProcessing}
                                onClick={() => setTxAmountInput(String(preset))}
                                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-mono font-bold transition-colors ${
                                  parsedTxAmt === preset
                                    ? 'bg-white text-black border-white'
                                    : disabledPreset
                                    ? 'border-rose-400/30 text-rose-300/70 hover:bg-rose-500/10'
                                    : 'border-white/15 text-white/80 hover:bg-white/10'
                                }`}
                              >
                                {formatRand(preset)}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() =>
                              setTxAmountInput(String(Math.min(Math.max(0, sim.money), txLimit)))
                            }
                            className="px-2.5 py-1.5 rounded-lg border border-[#22C55E]/40 text-[11px] font-bold text-[#22C55E] hover:bg-[#22C55E]/15"
                          >
                            Max Limit ({formatRand(Math.min(Math.max(0, sim.money), txLimit))})
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          disabled={!canStartDeposit}
                          onClick={requestDepositConfirm}
                          className="min-h-[48px] px-3 rounded-xl bg-[#22C55E] text-black font-extrabold text-xs hover:bg-[#4ADE80] disabled:bg-zinc-700 disabled:text-white/50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 transition-colors"
                        >
                          {isProcessing ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Processing...
                            </>
                          ) : formattedBtnAmt ? (
                            `Deposit ${formattedBtnAmt}`
                          ) : (
                            'Enter Amount'
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={!canStartWithdraw}
                          onClick={requestWithdrawConfirm}
                          className="min-h-[48px] px-3 rounded-xl border border-white/25 bg-white/5 text-white font-extrabold text-xs hover:bg-white hover:text-black disabled:bg-zinc-800 disabled:border-white/10 disabled:text-white/40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 transition-colors"
                        >
                          {isProcessing ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Processing...
                            </>
                          ) : formattedBtnAmt ? (
                            `Withdraw ${formattedBtnAmt}`
                          ) : (
                            'Enter Amount'
                          )}
                        </button>
                      </div>

                      {isProcessing && (
                        <div className="text-[11px] text-center text-white/60 font-semibold">
                          🔒 Security cooldown active (2s) to prevent duplicate transfers...
                        </div>
                      )}

                      {accounts.length > 1 && (
                        <div className="pt-3 border-t border-white/10 space-y-2">
                          <div className="text-xs font-bold flex items-center gap-1.5 text-white/80">
                            <ArrowLeftRight className="w-3.5 h-3.5 text-[#22D3EE]" />
                            EFT Transfer Between Accounts
                          </div>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <select
                              value={transferToId}
                              onChange={(e) => setTransferToId(e.target.value)}
                              className="flex-1 rounded-xl bg-black/50 border border-white/20 px-3 py-2.5 text-xs text-white"
                            >
                              <option value="">Select destination account...</option>
                              {accounts
                                .filter((a) => a.id !== selectedAccount.id)
                                .map((a) => (
                                  <option key={a.id} value={a.id}>
                                    {a.bankName} ({a.tierName} · #{a.accountNumber.slice(-4)})
                                  </option>
                                ))}
                            </select>
                            <button
                              type="button"
                              disabled={!canStartTransfer}
                              onClick={requestTransferConfirm}
                              className="min-h-[42px] px-4 rounded-xl bg-[#22D3EE] text-black font-extrabold text-xs whitespace-nowrap shrink-0 disabled:bg-zinc-700 disabled:text-white/45 flex items-center justify-center gap-1.5"
                            >
                              {isProcessing ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  Wait...
                                </>
                              ) : formattedBtnAmt ? (
                                `Send ${formattedBtnAmt}`
                              ) : (
                                'Send EFT'
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {tab === 'open' && (
            <div className="space-y-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                  1. Choose South African Bank
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SA_BANKS.map((b) => {
                    const active = selectedBankId === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSelectedBankId(b.id)}
                        className={`rounded-xl p-3 text-left border transition-colors ${
                          active
                            ? 'border-white bg-white/[0.08]'
                            : 'border-white/15 bg-white/[0.03] hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="text-sm font-bold flex items-center justify-between">
                          <span>
                            {b.emoji} {b.name}
                          </span>
                          <span className="text-[11px] font-mono text-[#22C55E]">
                            +{(b.rateBonus * 100).toFixed(1)}% rate
                          </span>
                        </div>
                        <p className="text-[11px] text-white/60 mt-0.5">{b.tagline}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                  2. Choose Account Tier (Based on Earnings or Wealth)
                </div>
                <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                  {SA_BANK_TIERS.map((tier) => {
                    const elig = checkBankTierEligibility(sim, tier);
                    const selected = selectedTierId === tier.id;
                    const effRate = effectiveOpenRates[tier.id] ?? 0.065;
                    return (
                      <div key={tier.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-bold flex items-center gap-2">
                            <span>{tier.name}</span>
                            <span className="text-[11px] font-mono text-[#22D3EE]">
                              {(effRate * 100).toFixed(2)}% p.a.
                            </span>
                          </div>
                          <div className="text-[11px] text-white/65 tabular-nums">
                            Tx Limit: {formatRand(tier.dailyTxLimit)} · Fee {formatRand(tier.monthlyFee)}/mo · Max Loan{' '}
                            {formatRand(tier.maxLoanAmount)}
                          </div>
                          {!elig.eligible && (
                            <div className="text-[11px] text-[#FCA5A5] mt-0.5">{elig.reason}</div>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={!elig.eligible}
                          onClick={() => {
                            setSelectedTierId(tier.id);
                            setOpenDepositInput(String(tier.minOpeningDeposit));
                          }}
                          className={`min-h-[38px] px-3 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${
                            selected
                              ? 'bg-white text-black'
                              : elig.eligible
                              ? 'border border-white/25 text-white hover:bg-white hover:text-black'
                              : 'border border-white/10 text-white/35 cursor-not-allowed'
                          }`}
                        >
                          {selected ? 'Selected' : 'Select'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3.5 space-y-2.5">
                <label className="block text-xs font-bold">Opening Deposit (ZAR)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={openDepositInput}
                    onChange={(e) => setOpenDepositInput(sanitizeDigits(e.target.value))}
                    className="flex-1 rounded-xl bg-black/40 border border-white/20 px-3 py-2 text-sm font-mono tabular-nums text-white"
                  />
                  <button
                    type="button"
                    disabled={!sim.alive || isProcessing}
                    onClick={handleOpenAccount}
                    className="min-h-[44px] px-4 rounded-xl bg-[#22C55E] text-black font-bold text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:bg-zinc-700 disabled:text-white/50"
                  >
                    {isProcessing ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <PlusCircle className="w-4 h-4" />
                    )}
                    {isProcessing ? 'Processing...' : 'Open Account'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'loans' && (
            <div className="space-y-4">
              {onOpenBankOffice && (
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-emerald-200">
                      🏦 Branch Manager Office — Mrs. Naidoo
                    </div>
                    <div className="text-[11px] text-white/75 truncate">
                      Ask for R500 / R1,000 / R5,000 loans, open savings, or repay debt
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenBankOffice();
                    }}
                    className="px-3 py-2 rounded-xl bg-emerald-500 text-black text-xs font-bold whitespace-nowrap shrink-0 hover:bg-emerald-400"
                  >
                    Enter Bank Office
                  </button>
                </div>
              )}
              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4 space-y-3">
                <h3 className="text-sm font-bold">Apply for Bank Loan (Prime-Linked)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <select
                    value={loanBankId}
                    onChange={(e) => setLoanBankId(e.target.value as BankId)}
                    className="rounded-xl bg-black/50 border border-white/20 px-3 py-2.5 text-white"
                  >
                    {SA_BANKS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={loanAmtInput}
                    onChange={(e) => setLoanAmtInput(sanitizeDigits(e.target.value))}
                    placeholder="Amount ZAR"
                    className="rounded-xl bg-black/50 border border-white/20 px-3 py-2.5 font-mono text-white"
                  />
                  <select
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(Number(e.target.value) as 12 | 24 | 36 | 60)}
                    className="rounded-xl bg-black/50 border border-white/20 px-3 py-2.5 text-white"
                  >
                    <option value={12}>12 Months</option>
                    <option value={24}>24 Months</option>
                    <option value={36}>36 Months</option>
                    <option value={60}>60 Months</option>
                  </select>
                </div>
                <button
                  type="button"
                  disabled={!sim.alive || isProcessing}
                  onClick={handleTakeLoan}
                  className="w-full min-h-[44px] rounded-xl bg-white text-black font-bold text-xs hover:bg-white/90 disabled:bg-zinc-700 disabled:text-white/50 flex items-center justify-center gap-1.5"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Apply for Loan (${formatRand(Number(loanAmtInput) || 0)})`
                  )}
                </button>
              </div>

              {loans.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white/60">
                    Active Loans ({loans.length})
                  </h4>
                  <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                    {loans.map((l) => (
                      <div key={l.id} className="py-3 space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="font-bold text-sm">{l.bankName} Loan</div>
                            <div className="text-white/60 tabular-nums">
                              {(l.annualInterestRate * 100).toFixed(2)}% APR · {formatRand(l.monthlyPayment)}/mo ·{' '}
                              {l.monthsRemaining} mo left
                            </div>
                          </div>
                          <div className="text-right font-mono font-bold text-[#F87171] tabular-nums">
                            {formatRand(l.principalRemaining)} left
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={repayInput}
                            onChange={(e) => setRepayInput(sanitizeDigits(e.target.value))}
                            className="flex-1 rounded-lg bg-black/40 border border-white/20 px-3 py-1.5 font-mono text-white"
                          />
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleRepayLoan(l.id, Number(repayInput) || 0)}
                            className="px-3 py-1.5 rounded-lg border border-white/25 font-bold hover:bg-white hover:text-black disabled:opacity-40"
                          >
                            Repay
                          </button>
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleRepayLoan(l.id, l.principalRemaining)}
                            className="px-3 py-1.5 rounded-lg bg-[#22C55E] text-black font-bold disabled:opacity-40"
                          >
                            Settle Full
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'ledger' && (
            <div className="space-y-3">
              {/* Official Bank Statement Header Card */}
              <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0E243F] to-[#111827] p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10.5px] font-black uppercase tracking-widest text-[#38BDF8]">
                      Official Monthly Bank Statement
                    </div>
                    <div className="text-base font-black text-white mt-0.5">
                      {sim.name}
                    </div>
                    <div className="text-[11px] text-white/60">
                      {statementMonth === 'ALL' ? 'All Recorded Periods' : statementMonth} ·{' '}
                      {selectedAccount
                        ? `${selectedAccount.bankName} #${selectedAccount.accountNumber.slice(-4)}`
                        : 'Wallet & Multi-Bank Summary'}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[10px] font-bold uppercase text-white/55">Closing Bal</div>
                    <div className="text-sm font-mono font-black text-[#22C55E] tabular-nums">
                      {formatRand(sim.money + totalBanked)}
                    </div>
                  </div>
                </div>

                {/* Month Filter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  <button
                    type="button"
                    onClick={() => setStatementMonth('ALL')}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                      statementMonth === 'ALL'
                        ? 'bg-[#38BDF8] text-[#082F49]'
                        : 'bg-white/10 text-white/75 hover:text-white'
                    }`}
                  >
                    All Months ({statementEntries.length})
                  </button>
                  {statementMonthKeys.map((mk) => (
                    <button
                      key={mk}
                      type="button"
                      onClick={() => setStatementMonth(mk)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                        statementMonth === mk
                          ? 'bg-[#38BDF8] text-[#082F49]'
                          : 'bg-white/10 text-white/75 hover:text-white'
                      }`}
                    >
                      {mk}
                    </button>
                  ))}
                </div>

                {/* Monthly Summary Totals */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="rounded-xl bg-black/35 border border-emerald-500/25 p-2 text-center">
                    <div className="text-[10px] font-bold uppercase text-emerald-300/80">Money In</div>
                    <div className="text-xs font-mono font-black text-[#22C55E] tabular-nums mt-0.5">
                      +{formatRand(statementTotals.moneyIn)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/35 border border-rose-500/25 p-2 text-center">
                    <div className="text-[10px] font-bold uppercase text-rose-300/80">Money Out</div>
                    <div className="text-xs font-mono font-black text-[#F87171] tabular-nums mt-0.5">
                      -{formatRand(statementTotals.moneyOut)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/35 border border-white/15 p-2 text-center">
                    <div className="text-[10px] font-bold uppercase text-white/60">Net Flow</div>
                    <div
                      className={`text-xs font-mono font-black tabular-nums mt-0.5 ${
                        statementTotals.net >= 0 ? 'text-[#38BDF8]' : 'text-[#F87171]'
                      }`}
                    >
                      {statementTotals.net >= 0 ? '+' : ''}
                      {formatRand(statementTotals.net)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Statement Line Items */}
              <div className="rounded-2xl border border-white/15 bg-white/[0.02] overflow-hidden">
                <div className="grid grid-cols-[1fr_auto] gap-2 px-3 py-2 bg-white/5 border-b border-white/10 text-[10.5px] font-black uppercase tracking-wider text-white/60">
                  <span>Date / Description / Category</span>
                  <span className="text-right">Amount &amp; Bal</span>
                </div>
                {visibleStatement.length === 0 ? (
                  <div className="py-10 text-center text-xs text-white/55 px-4">
                    No monthly transactions recorded yet. Earn a salary, shop, buy gadgets, or transfer cash to populate your statement.
                  </div>
                ) : (
                  <div className="divide-y divide-white/10">
                    {visibleStatement.map((tx) => (
                      <div key={tx.id} className="px-3 py-2.5 flex items-center justify-between gap-3 text-xs">
                        <div className="min-w-0 space-y-0.5">
                          <div className="font-bold text-white truncate">{tx.description}</div>
                          <div className="flex items-center gap-1.5 flex-wrap text-[10.5px] text-white/55">
                            <span className="font-semibold text-[#7DD3FC]">{tx.monthKey}</span>
                            <span>·</span>
                            <span className="px-1.5 py-0.2 rounded bg-white/10 text-white/80 font-semibold">
                              {tx.category}
                            </span>
                            <span>·</span>
                            <span>{tx.source}</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0 tabular-nums font-mono">
                          <div
                            className={`font-black text-[12.5px] ${
                              tx.amount >= 0 ? 'text-[#22C55E]' : 'text-[#F87171]'
                            }`}
                          >
                            {tx.amount >= 0 ? '+' : ''}
                            {formatRand(tx.amount)}
                          </div>
                          <div className="text-[10px] text-white/50">
                            Bal {formatRand(tx.balanceAfter)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {transactions.length > 0 && (
                <div className="text-[10.5px] text-center text-white/45">
                  Showing {visibleStatement.length} transaction(s) across {statementMonthKeys.length} recorded month(s).
                </div>
              )}
            </div>
          )}
        </main>

        {/* STEP 1: CONFIRMATION POPUP (Deposit / Withdraw / EFT) */}
        {pendingTx && (
          <div
            role="alertdialog"
            aria-modal="true"
            className="absolute inset-0 z-20 bg-black/85 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-sm rounded-3xl bg-[#161923] border border-white/20 p-5 space-y-4 shadow-2xl animate-choice-slide-up">
              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Confirm Transaction
                </div>
                <h3 className="text-base font-extrabold leading-snug">
                  {pendingTx.kind === 'deposit' &&
                    `Deposit ${formatRand(pendingTx.amount)} into ${pendingTx.account.bankName} - ${pendingTx.account.tierName} #${pendingTx.account.accountNumber.slice(-4)}?`}
                  {pendingTx.kind === 'withdraw' &&
                    `Withdraw ${formatRand(pendingTx.amount)} from ${pendingTx.account.bankName} - ${pendingTx.account.tierName} #${pendingTx.account.accountNumber.slice(-4)}?`}
                  {pendingTx.kind === 'transfer' &&
                    `Send ${formatRand(pendingTx.amount)} EFT from ${pendingTx.fromAccount.bankName} #${pendingTx.fromAccount.accountNumber.slice(-4)} to ${pendingTx.toAccount.bankName} #${pendingTx.toAccount.accountNumber.slice(-4)}?`}
                </h3>
              </div>

              <div className="rounded-2xl bg-black/45 border border-white/10 p-3.5 space-y-2 text-xs font-mono tabular-nums">
                {pendingTx.kind !== 'transfer' ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-white/65">Wallet after</span>
                      <span className="font-bold text-[#22C55E]">
                        {formatRand(pendingTx.walletAfter)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/65">Banked after</span>
                      <span className="font-bold text-[#22D3EE]">
                        {formatRand(pendingTx.bankAfter)}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-white/65">Source after</span>
                      <span className="font-bold text-white">
                        {formatRand(pendingTx.fromAfter)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/65">Destination after</span>
                      <span className="font-bold text-[#22D3EE]">
                        {formatRand(pendingTx.toAfter)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPendingTx(null)}
                  className="min-h-[46px] rounded-xl border border-white/25 text-white font-bold text-xs hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={executeConfirmedTx}
                  className="min-h-[46px] rounded-xl bg-[#22C55E] text-black font-extrabold text-xs hover:bg-[#4ADE80] disabled:bg-zinc-700 disabled:text-white/50 flex items-center justify-center gap-1.5"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : pendingTx.kind === 'deposit' ? (
                    'Yes, Deposit'
                  ) : pendingTx.kind === 'withdraw' ? (
                    'Yes, Withdraw'
                  ) : (
                    'Yes, Send EFT'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: SUCCESS POPUP with [Continue -> Back to Life] + [Stay In Bank] */}
        {successPopup && (
          <div
            role="alertdialog"
            aria-modal="true"
            className="absolute inset-0 z-30 bg-black/85 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-sm rounded-3xl bg-[#161923] border border-[#22C55E]/40 p-5 space-y-4 text-center shadow-2xl animate-choice-slide-up">
              <CheckCircle2 className="w-12 h-12 text-[#22C55E] mx-auto" />
              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#22C55E]">
                  {successPopup.title}
                </div>
                <h3 className="text-lg font-extrabold">{successPopup.headline}</h3>
              </div>

              <div className="rounded-2xl bg-black/45 border border-white/10 p-3.5 space-y-2 text-xs font-mono tabular-nums text-left">
                {successPopup.details.map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <span className="text-white/65 truncate">{row.label}</span>
                    <span
                      className={`font-bold shrink-0 ${
                        row.tone === 'green'
                          ? 'text-[#22C55E]'
                          : row.tone === 'cyan'
                          ? 'text-[#22D3EE]'
                          : 'text-white'
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setSuccessPopup(null);
                    onClose();
                  }}
                  className="w-full min-h-[48px] rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white font-extrabold text-sm"
                >
                  Continue → Back to Life
                </button>
                <button
                  type="button"
                  onClick={() => setSuccessPopup(null)}
                  className="w-full min-h-[44px] rounded-xl border border-white/25 text-white font-bold text-xs hover:bg-white/10"
                >
                  Stay In Bank
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
