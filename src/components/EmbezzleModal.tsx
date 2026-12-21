import React, { useState } from 'react';
import { ArrowLeft, Flame, ShieldAlert, X } from 'lucide-react';
import {
  EMBEZZLE_AMOUNTS,
  EMBEZZLE_METHODS,
  executeEmbezzlement,
  isStockBrokerJob,
  lowerHeatAction,
  type BrokerHostSim,
  type EmbezzleAmountId,
  type EmbezzleMethodId,
  type EmbezzleTarget,
  type PendingAuditEvent,
} from '../game/brokerAndEmbezzle';
import { formatRand } from '../game/mylife';

interface EmbezzleModalProps {
  sim: BrokerHostSim;
  target: EmbezzleTarget;
  onUpdateState: (next: BrokerHostSim, msg: string, tone: 'good' | 'bad' | 'normal', audit?: PendingAuditEvent | null) => void;
  onBackToLife: () => void;
  onClose: () => void;
}

export const EmbezzleModal: React.FC<EmbezzleModalProps> = ({
  sim,
  target,
  onUpdateState,
  onBackToLife,
  onClose,
}) => {
  const [amountId, setAmountId] = useState<EmbezzleAmountId>('small');
  const [methodId, setMethodId] = useState<EmbezzleMethodId>(
    target.kind === 'business' ? 'staff_pension' : isStockBrokerJob(sim) ? 'client_funds' : 'fake_invoices'
  );
  const [rolling, setRolling] = useState(false);
  const [outcome, setOutcome] = useState<{ caught: boolean; msg: string; amount: number } | null>(null);
  const [heatNote, setHeatNote] = useState<string | null>(null);

  const isBroker = target.kind === 'job' && isStockBrokerJob(sim);
  const availableMethods = EMBEZZLE_METHODS.filter((m) => {
    if (m.onlyFor === 'broker') return isBroker;
    if (m.onlyFor === 'business') return target.kind === 'business';
    return true;
  });

  const heat = sim.heat ?? 0;
  const heatColor = heat >= 80 ? 'bg-rose-500' : heat >= 50 ? 'bg-amber-400' : 'bg-emerald-400';

  const handleRun = () => {
    if (rolling) return;
    setRolling(true);
    setHeatNote(null);
    window.setTimeout(() => {
      const res = executeEmbezzlement(sim, target, amountId, methodId);
      setRolling(false);
      if (!res.ok) {
        setHeatNote(res.msg);
        return;
      }
      setOutcome({ caught: res.caught, msg: res.msg, amount: res.amount });
      onUpdateState(res.state, res.msg, res.caught ? 'bad' : 'good', res.auditEvent ?? null);
    }, 900);
  };

  const handleLowerHeat = (action: 'lay_low' | 'accountant' | 'charity' | 'bribe_auditor') => {
    const res = lowerHeatAction(sim, action);
    setHeatNote(res.msg);
    if (res.ok) onUpdateState(res.state, res.msg, res.tone);
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#0B0D12] flex flex-col text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Embezzle Funds"
    >
      {/* UNIFORM TOP BAR */}
      <header className="px-3 py-3 border-b border-white/15 bg-[#12151E] flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={onBackToLife}
          className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-xs font-extrabold flex items-center gap-1.5 shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Life
        </button>
        <div className="min-w-0 text-center">
          <div className="text-sm font-black truncate text-amber-300">💰 Embezzle Funds</div>
          <div className="text-[10.5px] text-white/60 truncate">{target.label}</div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto p-4 max-w-xl w-full mx-auto space-y-4">
        {/* HEAT METER */}
        <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5 text-amber-200">
              <Flame className="w-4 h-4 text-rose-400" /> Audit Heat
            </span>
            <span className="font-mono font-black tabular-nums">{heat}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div className={`h-full rounded-full transition-all ${heatColor}`} style={{ width: `${heat}%` }} />
          </div>
          <p className="text-[10.5px] text-white/60">
            {heat > 80
              ? '🚨 AUDIT GUARANTEED next +5 MONTHS!'
              : heat > 50
              ? '⚠️ 30% chance of random SARS / FSCA audit every +5 MONTHS.'
              : 'Low heat. Every skim increases Heat +12% to +45%.'}
          </p>
        </div>

        {rolling && (
          <div className="rounded-2xl bg-amber-500/15 border border-amber-400/40 p-8 text-center space-y-3">
            <div className="text-5xl animate-dice-roll inline-block">🎲</div>
            <div className="text-lg font-black text-amber-200">Cooking the books... 👀</div>
            <div className="text-xs text-white/65">Checking CCTV, auditors &amp; staff eyes...</div>
          </div>
        )}

        {outcome && !rolling && (
          <div
            className={`rounded-2xl border p-5 space-y-4 text-center ${
              outcome.caught
                ? 'bg-rose-500/15 border-rose-500/45'
                : 'bg-emerald-500/15 border-emerald-500/45'
            }`}
          >
            <div className="text-5xl">{outcome.caught ? '🚨' : '💸'}</div>
            <h3 className={`text-xl font-black ${outcome.caught ? 'text-rose-200' : 'text-emerald-200'}`}>
              {outcome.caught ? 'Busted!' : `Got Away With ${formatRand(outcome.amount)}!`}
            </h3>
            <p className="text-sm text-white/90 leading-relaxed">{outcome.msg}</p>
            <button
              type="button"
              onClick={outcome.caught ? onClose : onBackToLife}
              className="w-full min-h-[50px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-black text-white"
            >
              {outcome.caught ? 'Face Consequences →' : 'Continue → Back to Life'}
            </button>
          </div>
        )}

        {!rolling && !outcome && (
          <>
            <div className="rounded-xl bg-rose-500/12 border border-rose-500/35 p-3 flex items-start gap-2.5 text-xs text-rose-200">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>Risky! If caught, you can lose your job, business, broker license, reputation, or serve 12 months in jail.</span>
            </div>

            {heatNote && (
              <div className="rounded-xl bg-white/10 border border-white/20 p-3 text-xs font-semibold text-amber-200">
                {heatNote}
              </div>
            )}

            {/* AMOUNT */}
            <div className="space-y-2">
              <div className="text-xs font-black uppercase tracking-wider text-white/65">
                1. Choose Amount
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EMBEZZLE_AMOUNTS.map((a) => {
                  const sel = amountId === a.id;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setAmountId(a.id)}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        sel
                          ? 'bg-amber-500/20 border-amber-400 text-white'
                          : 'bg-white/[0.04] border-white/12 text-white/80 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="text-sm font-extrabold">{a.label}</div>
                      <div className="text-[11px] font-mono text-emerald-300">{a.rangeLabel}</div>
                      <div className="text-[10.5px] text-rose-300 mt-0.5">
                        Base Risk {a.baseRiskPct}% · Heat +{a.heatAdd}%
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* METHOD */}
            <div className="space-y-2">
              <div className="text-xs font-black uppercase tracking-wider text-white/65">
                2. Choose Method
              </div>
              <div className="space-y-2">
                {availableMethods.map((m) => {
                  const locked = Boolean(m.minSmarts && sim.stats.smarts < m.minSmarts);
                  const sel = methodId === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={locked}
                      onClick={() => setMethodId(m.id)}
                      className={`w-full p-3 rounded-xl border text-left transition-colors ${
                        locked
                          ? 'bg-white/[0.02] border-white/10 text-white/35 cursor-not-allowed'
                          : sel
                          ? 'bg-rose-500/20 border-rose-400 text-white'
                          : 'bg-white/[0.04] border-white/12 text-white/85 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{m.label}</span>
                        {locked && <span className="text-[10px] font-bold text-rose-300">Smarts {m.minSmarts}+</span>}
                      </div>
                      <div className="text-[11px] text-white/65">{m.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleRun}
              className="w-full min-h-[54px] rounded-xl bg-rose-600 hover:bg-rose-500 text-sm font-black text-white shadow-lg"
            >
              🎲 Pull The Embezzlement Now
            </button>

            {/* LOWER HEAT CONTROLS */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <div className="text-xs font-black uppercase tracking-wider text-white/65">
                Lower Audit Heat
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleLowerHeat('lay_low')}
                  className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 font-bold"
                >
                  Lay Low (Heat -20%)
                </button>
                <button
                  type="button"
                  onClick={() => handleLowerHeat('accountant')}
                  className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 font-bold"
                >
                  Accountant -R10k (-30%)
                </button>
                <button
                  type="button"
                  onClick={() => handleLowerHeat('charity')}
                  className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 font-bold"
                >
                  Charity -R5k (-10%, +Rep)
                </button>
                <button
                  type="button"
                  onClick={() => handleLowerHeat('bribe_auditor')}
                  className="p-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 font-bold text-rose-200"
                >
                  Bribe Auditor -R20k (-50%)
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
