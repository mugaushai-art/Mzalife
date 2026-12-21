import React, { useState } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import {
  applyAsStockBroker,
  BROKER_TRAINING_COURSES,
  completeBrokerTraining,
  getBrokerTierLabel,
  reinstateBrokerLicense,
  type BrokerHostSim,
  type PendingAuditEvent,
  type PendingBrokerEvent,
} from '../game/brokerAndEmbezzle';
import { formatRand } from '../game/mylife';

interface BrokerTrainingModalProps {
  sim: BrokerHostSim;
  onUpdateState: (next: BrokerHostSim, msg: string, ok: boolean) => void;
  onBackToLife: () => void;
  onClose: () => void;
}

export const BrokerTrainingModal: React.FC<BrokerTrainingModalProps> = ({
  sim,
  onUpdateState,
  onBackToLife,
  onClose,
}) => {
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const done = sim.brokerTrainingDone ?? [];
  const skill = sim.tradingSkill ?? 0;

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#0B0D12] flex flex-col text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Stock Broker Career & Training"
    >
      <header className="px-3 py-3 border-b border-white/15 bg-[#12151E] flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={onBackToLife}
          className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-xs font-extrabold flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Life
        </button>
        <div className="min-w-0 text-center">
          <div className="text-sm font-black truncate text-cyan-300">📈 Stock Broker &amp; Training</div>
          <div className="text-[10.5px] text-white/60 truncate">
            Skill: {skill}/100 · {getBrokerTierLabel(skill)}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto p-4 max-w-xl w-full mx-auto space-y-4">
        <div className="rounded-2xl bg-white/[0.04] border border-cyan-400/30 p-3.5 space-y-1.5 text-xs">
          <div className="flex justify-between font-bold">
            <span>Trading Skill</span>
            <span className="font-mono text-cyan-300">{skill}/100</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-cyan-400" style={{ width: `${skill}%` }} />
          </div>
          <div className="flex justify-between text-[11px] text-white/65 pt-1">
            <span>Wallet: <strong className="text-emerald-400">{formatRand(sim.money)}</strong></span>
            <span>Smarts: <strong>{sim.stats.smarts}%</strong></span>
            <span>License: <strong className={sim.brokerLicenseRevoked ? 'text-rose-400' : 'text-emerald-400'}>{sim.brokerLicenseRevoked ? 'Revoked' : 'Active'}</strong></span>
          </div>
        </div>

        {feedback && (
          <div
            className={`p-3 rounded-xl text-xs font-bold border ${
              feedback.ok
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                : 'bg-rose-500/15 border-rose-400/40 text-rose-200'
            }`}
          >
            {feedback.msg}
          </div>
        )}

        <div className="space-y-2.5">
          <div className="text-xs font-black uppercase tracking-wider text-white/65">
            Mandatory Training Path
          </div>
          {BROKER_TRAINING_COURSES.map((c) => {
            const completed = done.includes(c.id);
            const canBuy = !completed && sim.money >= c.cost;
            return (
              <div
                key={c.id}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                  completed ? 'bg-emerald-500/10 border-emerald-500/35' : 'bg-white/[0.04] border-white/12'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-extrabold">{c.title}</div>
                  <div className="text-[11px] text-cyan-300 font-semibold">
                    {c.monthsLabel} · +{c.skillGain} Skill · +{c.smartsGain} Smarts
                  </div>
                  <div className="text-[11px] text-white/60 mt-0.5">{c.unlockText}</div>
                </div>
                {completed ? (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-black flex items-center gap-1 shrink-0">
                    <Check className="w-3.5 h-3.5" /> Done
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!canBuy}
                    onClick={() => {
                      const res = completeBrokerTraining(sim, c.id);
                      setFeedback({ ok: res.ok, msg: res.msg });
                      onUpdateState(res.state, res.msg, res.ok);
                    }}
                    className={`min-h-[42px] px-3 rounded-xl text-xs font-black shrink-0 ${
                      canBuy ? 'bg-white text-black hover:bg-white/90' : 'bg-white/10 text-white/40 cursor-not-allowed'
                    }`}
                  >
                    {c.cost === 0 ? 'FREE' : formatRand(c.cost)}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {sim.brokerLicenseRevoked ? (
          <button
            type="button"
            onClick={() => {
              const res = reinstateBrokerLicense(sim);
              setFeedback({ ok: res.ok, msg: res.msg });
              onUpdateState(res.state, res.msg, res.ok);
            }}
            className="w-full min-h-[50px] rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-sm font-black"
          >
            Reinstate FSCA License (-R100,000)
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              const res = applyAsStockBroker(sim);
              setFeedback({ ok: res.ok, msg: res.msg });
              onUpdateState(res.state, res.msg, res.ok);
            }}
            className="w-full min-h-[52px] rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-black text-sm font-black"
          >
            📈 Apply as Stock Broker (Junior R18,000/mo)
          </button>
        )}

        <button
          type="button"
          onClick={onBackToLife}
          className="w-full min-h-[48px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-black text-white"
        >
          Continue → Back to Life
        </button>
      </div>
    </div>
  );
};

export const BrokerEventModal: React.FC<{
  event: PendingBrokerEvent;
  onChoose: (choiceId: string) => void;
}> = ({ event, onChoose }) => (
  <div
    className="fixed inset-0 z-[85] bg-[#0B0D12]/96 backdrop-blur-md flex flex-col justify-center p-4"
    role="dialog"
    aria-modal="true"
  >
    <div className="w-full max-w-lg mx-auto rounded-2xl bg-[#141720] border border-cyan-400/40 p-5 space-y-4 text-white">
      <div className="text-[10.5px] font-black tracking-wider text-cyan-300 uppercase">
        {event.kind === 'insider_tip' ? '🚨 INSIDER TRADING OPPORTUNITY' : '📈 JSE BROKER DESK EVENT'}
      </div>
      <div className="flex items-start gap-3">
        <span className="text-4xl">{event.emoji}</span>
        <div>
          <h2 className="text-xl font-black">{event.title}</h2>
          <p className="text-sm text-white/80 mt-1">{event.story}</p>
        </div>
      </div>
      <div className="space-y-2.5">
        {event.choices.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onChoose(c.id)}
            className={`w-full min-h-[56px] p-3.5 rounded-xl border text-left transition-colors ${
              c.danger
                ? 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-500/45'
                : c.positive
                ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/45'
                : 'bg-white/[0.07] hover:bg-white/[0.12] border-white/20'
            }`}
          >
            <div className="text-sm font-black">{c.label}</div>
            <div className="text-xs text-white/70">{c.sublabel}</div>
          </button>
        ))}
      </div>
    </div>
  </div>
);

export const AuditInvestigationModal: React.FC<{
  event: PendingAuditEvent;
  onChoose: (choiceId: string) => void;
}> = ({ event, onChoose }) => (
  <div
    className="fixed inset-0 z-[90] bg-[#0B0D12]/97 backdrop-blur-md flex flex-col justify-center p-4"
    role="dialog"
    aria-modal="true"
  >
    <div className="w-full max-w-lg mx-auto rounded-2xl bg-[#181217] border border-rose-500/50 p-5 space-y-4 text-white">
      <div className="text-[10.5px] font-black tracking-wider text-rose-300 uppercase">
        ⚖️ {event.source} INVESTIGATION
      </div>
      <div className="flex items-start gap-3">
        <span className="text-4xl">{event.emoji}</span>
        <div>
          <h2 className="text-xl font-black text-rose-100">{event.title}</h2>
          <p className="text-sm text-white/85 mt-1">{event.story}</p>
        </div>
      </div>
      <div className="space-y-2.5">
        {event.choices.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onChoose(c.id)}
            className={`w-full min-h-[56px] p-3.5 rounded-xl border text-left transition-colors ${
              c.danger
                ? 'bg-rose-500/20 hover:bg-rose-500/30 border-rose-500/50'
                : c.positive
                ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/45'
                : 'bg-white/[0.08] hover:bg-white/[0.15] border-white/25'
            }`}
          >
            <div className="text-sm font-black">{c.label}</div>
            <div className="text-xs text-white/70">{c.sublabel}</div>
          </button>
        ))}
      </div>
    </div>
  </div>
);
