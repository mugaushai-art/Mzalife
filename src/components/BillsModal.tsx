import React from 'react';
import { BillReceipt, formatAgeLabel, formatRand } from '../game/mylife';

interface BillsModalProps {
  receipt: BillReceipt;
  classNotice?: string | null;
  hasJob: boolean;
  onDismiss: () => void;
}

export const BillsModal: React.FC<BillsModalProps> = ({
  receipt,
  classNotice,
  hasJob,
  onDismiss,
}) => {
  const ageLabel = formatAgeLabel(receipt.age, receipt.months);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="6 Months Bills"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div className="relative w-full max-w-sm rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] p-5 text-white space-y-4 animate-choice-slide-up">
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close"
          className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/80 text-xs font-black flex items-center justify-center"
        >
          ✕
        </button>
        <div className="space-y-1 text-center">
          <div className="text-2xl">🧾</div>
          <h2 className="text-[17px] font-bold tracking-tight uppercase">6 MONTHS BILLS</h2>
          <p className="text-[11.5px] text-white/65">
            {ageLabel} · {receipt.livingName}
          </p>
        </div>

        {classNotice && (
          <div
            className={`rounded-2xl px-3.5 py-2.5 text-xs font-bold text-center border ${
              classNotice.startsWith('CONGRATS')
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                : 'bg-red-500/15 border-red-400/40 text-red-200'
            }`}
          >
            {classNotice}
          </div>
        )}

        <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 space-y-2 text-xs font-mono tabular-nums">
          <div className="flex items-center justify-between">
            <span className="text-white/70 font-sans">Income (Monthly)</span>
            <span className="text-[#4ADE80] font-bold">
              {formatRand(receipt.monthlyIncome)}/mo
            </span>
          </div>
          {receipt.periodIncome > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-white/70 font-sans">5-Month Earnings</span>
              <span className="text-[#4ADE80] font-bold">
                +{formatRand(receipt.periodIncome)}
              </span>
            </div>
          )}

          <div className="h-px bg-white/10 my-1" />

          <div className="flex items-center justify-between">
            <span className="text-white/75 font-sans">Rent</span>
            <span className="text-[#F87171]">-{formatRand(receipt.rent)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/75 font-sans">Groceries (15%)</span>
            <span className="text-[#F87171]">-{formatRand(receipt.groceries)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/75 font-sans">
              Transport ({hasJob ? 'Job' : 'No Job'})
            </span>
            <span className="text-[#F87171]">-{formatRand(receipt.transport)}</span>
          </div>

          <div className="h-px bg-white/15 my-1" />

          <div className="flex items-center justify-between font-bold">
            <span className="text-white font-sans">Total Bills</span>
            <span className="text-[#F87171]">-{formatRand(receipt.totalBills)}</span>
          </div>
          <div className="flex items-center justify-between text-sm font-bold pt-1">
            <span className="text-white font-sans">Money Left</span>
            <span className={receipt.moneyAfter < 0 ? 'text-[#F87171]' : 'text-[#4ADE80]'}>
              {formatRand(receipt.moneyAfter)}
            </span>
          </div>
        </div>

        {receipt.jobCoversRent && (
          <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-3 py-2 text-[11.5px] font-semibold text-emerald-200 text-center">
            💼 Your job covers your rent! (+3 Happiness)
          </div>
        )}

        {receipt.landlordWarning && (
          <div className="rounded-xl bg-red-500/15 border border-red-400/35 px-3 py-2 text-[11.5px] font-semibold text-red-200 text-center">
            {receipt.landlordWarning}
          </div>
        )}

        {receipt.wentIntoDebt && (
          <div className="rounded-xl bg-amber-500/15 border border-amber-300/35 px-3 py-2 text-[11.5px] font-semibold text-amber-200 text-center">
            ⚠️ You ran out of cash for bills! Sort out your rent next.
          </div>
        )}

        <button
          type="button"
          onClick={onDismiss}
          className="w-full py-2.5 rounded-full text-xs font-bold bg-white text-black hover:bg-white/90 transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
};
