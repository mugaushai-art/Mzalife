import React from 'react';
import { formatRand, SimState } from '../game/mylife';

export type CopChoiceId =
  | 'run'
  | 'beg'
  | 'bribe_200'
  | 'bribe_500'
  | 'bribe_1000'
  | 'bribe_5000'
  | 'bribe_10000'
  | 'bribe_greedy'
  | 'fight_cop'
  | 'surrender';

interface CopEncounterModalProps {
  sim: SimState;
  onChooseCopOption: (choiceId: CopChoiceId) => void;
  onDismiss: () => void;
}

export const CopEncounterModal: React.FC<CopEncounterModalProps> = ({
  sim,
  onChooseCopOption,
  onDismiss,
}) => {
  const cop = sim.activeCopEncounter;
  if (!cop) return null;

  const resolved = Boolean(cop.resolvedOutcome);
  const isWantedLocked = cop.wantedLocked || (sim.murderCount ?? 0) > 3;

  const copTypeLabel = isWantedLocked
    ? '⭐ WANTED MANHUNT · No Bribes'
    : cop.copType === 'strict'
    ? '🚨 Strict Cop (No Bribes)'
    : cop.copType === 'greedy'
    ? `💰 Corrupt & Greedy (${formatRand(cop.greedyBribeAmount)}+)`
    : '💵 Bribable SAPS Officer';

  const options: {
    id: CopChoiceId;
    label: string;
    detail: string;
    disabled?: boolean;
    tone: string;
  }[] = [
    {
      id: 'run',
      label: '🏃 Run',
      detail: isWantedLocked
        ? '28% escape · Caught = High Court Trial + R500 fine'
        : '40% escape · Caught = High Court Trial + R500 fine',
      tone: 'bg-white/10 hover:bg-white/20 border-white/20 text-white',
    },
    {
      id: 'beg',
      label: '🙏 Beg',
      detail: isWantedLocked
        ? 'WANTED suspects cannot beg off!'
        : '20% let go · Fail = -20 Happiness + Court Trial',
      disabled: isWantedLocked,
      tone: 'bg-white/10 hover:bg-white/20 border-white/20 text-white',
    },
    ...(cop.copType === 'greedy' && !isWantedLocked
      ? [
          {
            id: 'bribe_greedy' as CopChoiceId,
            label: `💸 Bribe ${formatRand(cop.greedyBribeAmount)} (Greedy Demand)`,
            detail: 'Corrupt greedy cop demands big cash — pay up to walk free!',
            disabled: sim.money < cop.greedyBribeAmount,
            tone: 'bg-[#22C55E]/20 hover:bg-[#22C55E]/30 border-[#4ADE80]/50 text-[#BBF7D0]',
          },
        ]
      : []),
    {
      id: 'bribe_1000',
      label: '💸 Bribe R1,000',
      detail: isWantedLocked
        ? 'Blocked while WANTED (4+ Murders)'
        : '88% walk free if bribable · Builds Police Friend (3x)',
      disabled: sim.money < 1000 || isWantedLocked,
      tone: 'bg-[#F59E0B]/15 hover:bg-[#F59E0B]/25 border-[#FBBF24]/40 text-[#FDE68A]',
    },
    {
      id: 'bribe_5000',
      label: '💸 Bribe R5,000',
      detail: isWantedLocked
        ? 'Blocked while WANTED (4+ Murders)'
        : '95% walk free if bribable · Cop smiles & forgets',
      disabled: sim.money < 5000 || isWantedLocked,
      tone: 'bg-[#F59E0B]/20 hover:bg-[#F59E0B]/30 border-[#FBBF24]/50 text-[#FDE68A]',
    },
    {
      id: 'bribe_10000',
      label: '💸 Bribe R10,000',
      detail: isWantedLocked
        ? 'Blocked while WANTED (4+ Murders)'
        : '99% walk free if bribable · Instant VIP release',
      disabled: sim.money < 10000 || isWantedLocked,
      tone: 'bg-[#22C55E]/20 hover:bg-[#22C55E]/30 border-[#4ADE80]/50 text-[#BBF7D0]',
    },
    {
      id: 'fight_cop',
      label: '😡 Fight Cop',
      detail: '10% escape · 90% beaten (-50 Health) & arrested to Court',
      tone: 'bg-[#EF4444]/20 hover:bg-[#EF4444]/30 border-[#F87171]/50 text-[#FCA5A5]',
    },
    {
      id: 'surrender',
      label: '🙌 Surrender',
      detail: 'Go calmly to High Court trial & defend your case',
      tone: 'bg-white/10 hover:bg-white/20 border-white/20 text-white/90',
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SAPS Police Encounter"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md"
    >
      <div className="w-full max-w-md max-h-[90dvh] rounded-[26px] bg-[#10121A]/95 backdrop-blur-xl border border-blue-400/35 shadow-[0_24px_75px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden text-white animate-choice-slide-up">
        <header className="px-5 pt-4 pb-3 border-b border-white/15 bg-gradient-to-r from-blue-600/25 via-transparent to-red-600/25 shrink-0 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-300">
              🚨 SAPS! Hands up!
            </span>
            <span className="text-xs font-mono font-bold text-[#4ADE80]">
              Cash: {formatRand(sim.money)}
            </span>
          </div>
          <h2 className="text-[18px] font-extrabold leading-tight">
            {cop.officerName} stopped you!
          </h2>
          <p className="text-xs text-white/75">
            Reason: <span className="font-semibold text-white">{cop.reason}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px]">
            <span
              className={`px-2 py-0.5 rounded-full border font-semibold ${
                isWantedLocked || cop.copType === 'strict'
                  ? 'bg-red-500/20 border-red-400/45 text-red-200'
                  : cop.copType === 'greedy'
                  ? 'bg-amber-500/20 border-amber-400/45 text-amber-200'
                  : 'bg-white/10 border-white/15 text-white/85'
              }`}
            >
              {copTypeLabel}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-white/80">
              Bribes: {sim.policeBribeCount ?? 0}/3
            </span>
            {sim.hasPoliceFriend && (
              <span className="px-2 py-0.5 rounded-full bg-blue-500/25 border border-blue-400/45 text-blue-200 font-semibold">
                🤝 Baba Sithole
              </span>
            )}
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-2.5 journal-scroll">
          {!resolved ? (
            <>
              <p className="text-xs text-white/65 pb-1">
                Blue lights flashing! Choose your move carefully:
              </p>
              {options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={opt.disabled}
                  onClick={() => onChooseCopOption(opt.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    opt.disabled
                      ? 'bg-white/5 border-white/10 text-white/30 cursor-not-allowed'
                      : opt.tone
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold">{opt.label}</div>
                    <div className="text-[11px] opacity-80">{opt.detail}</div>
                  </div>
                </button>
              ))}
            </>
          ) : (
            <div className="space-y-4 py-2">
              <div
                className={`p-4 rounded-2xl border ${
                  cop.resolvedOutcome === 'arrested'
                    ? 'bg-red-500/15 border-red-400/40 text-red-100'
                    : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                  {cop.resolvedOutcome === 'arrested' ? '🚓 Arrested by SAPS' : '✅ Walked Free'}
                </div>
                <p className="text-sm font-semibold leading-relaxed">{cop.resolvedText}</p>
              </div>

              <button
                type="button"
                onClick={onDismiss}
                className="w-full min-h-[44px] rounded-full bg-white text-[#111111] font-bold text-sm hover:bg-white/90 transition-colors"
              >
                {cop.resolvedOutcome === 'arrested' && sim.activeCourtCase
                  ? 'Go to High Court Trial ⚖️'
                  : cop.resolvedOutcome === 'arrested' && sim.prison?.inPrison
                  ? 'Enter Holding Cells 🔒'
                  : 'Continue'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
