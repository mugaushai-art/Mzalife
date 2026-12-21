import React from 'react';
import { CourtLawyerTier, formatRand, SimState } from '../game/mylife';
import { CharacterPortrait } from './CharacterPortrait';

interface CourtModalProps {
  sim: SimState;
  onSelectLawyer: (tier: CourtLawyerTier) => void;
  onAnswerQuestion: (answerId: 'calm_deny' | 'remorse' | 'defend' | 'arrogant') => void;
  onFinishVerdict: () => void;
}

const COURT_QUESTIONS: {
  prompt: string;
  options: { id: 'calm_deny' | 'remorse' | 'defend' | 'arrogant'; label: string }[];
}[] = [
  {
    prompt: '"Did you commit this offence before the Court today?"',
    options: [
      { id: 'calm_deny', label: '🗣️ "Not guilty, Your Honour — the facts are misunderstood."' },
      { id: 'remorse', label: '🙏 "I made a terrible mistake, Your Honour, I take responsibility."' },
      { id: 'defend', label: '🛡️ "I was provoked and acted in self-defence, Your Honour."' },
      { id: 'arrogant', label: '😤 "This whole court is wasting my time!"' },
    ],
  },
  {
    prompt: '"Why did the situation escalate to SAPS arresting you?"',
    options: [
      { id: 'defend', label: '⚖️ "Circumstances forced my hand, Your Honour."' },
      { id: 'remorse', label: '😔 "Bad company and anger got the best of me."' },
      { id: 'calm_deny', label: '📋 "Witnesses misidentified me in the chaos."' },
      { id: 'arrogant', label: '😒 "Mind your business, Magistrate!"' },
    ],
  },
  {
    prompt: '"Final question: Do you regret what happened and respect the law?"',
    options: [
      { id: 'remorse', label: '🕊️ "Deeply, Your Honour. I just want a second chance."' },
      { id: 'calm_deny', label: '🤝 "I respect the Court completely, and ask for acquittal."' },
      { id: 'defend', label: '💬 "I regret anyone got hurt, but I had no choice."' },
      { id: 'arrogant', label: '😡 "No regrets! Do what you want!"' },
    ],
  },
];

export const CourtModal: React.FC<CourtModalProps> = ({
  sim,
  onSelectLawyer,
  onAnswerQuestion,
  onFinishVerdict,
}) => {
  const court = sim.activeCourtCase;
  if (!court) return null;

  const currentQuestion = COURT_QUESTIONS[Math.min(2, court.questionIndex)];
  const currentOdds = Math.max(5, Math.min(88, court.baseWinChance + court.scoreAdjust));
  const sentenceDisplay = court.isLifeSentence ? 'Life' : `${court.sentenceYears ?? 5} Years`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="High Court Trial"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md"
    >
      <div className="w-full max-w-md max-h-[90dvh] rounded-[24px] bg-[#14171F] border border-amber-400/35 shadow-[0_24px_75px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden text-white animate-choice-slide-up">
        <header className="px-5 pt-4 pb-3 border-b border-white/12 bg-gradient-to-r from-amber-500/18 via-transparent to-slate-800/40 shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              ⚖️ High Court of South Africa
            </span>
            <span className="text-xs font-mono font-bold tabular-nums text-[#4ADE80]">
              Cash: {formatRand(sim.money)}
            </span>
          </div>

          <h2 className="text-[17px] font-extrabold leading-tight">
            Charge: <span className="text-red-300">{court.charge}</span>
          </h2>

          {/* Courtroom Visual Scene: Judge + Lawyer + You in Handcuffs */}
          <div className="rounded-2xl bg-[#0C0E14] border border-white/12 p-3 flex items-center justify-between gap-3">
            {/* Judge */}
            <div className="flex flex-col items-center text-center min-w-0 flex-1">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-lg">
                👩‍⚖️
              </div>
              <div className="text-[10.5px] font-bold text-amber-200 truncate w-full mt-1">Judge</div>
              <div className="text-[9.5px] text-white/60 truncate w-full">{court.judgeName.replace(/^(Judge|Magistrate)\s+/, '')}</div>
            </div>

            {/* Lawyer */}
            <div className="flex flex-col items-center text-center min-w-0 flex-1">
              <div className="w-10 h-10 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-lg">
                💼
              </div>
              <div className="text-[10.5px] font-bold text-sky-200 truncate w-full mt-1">Lawyer</div>
              <div className="text-[9.5px] text-white/60 truncate w-full">
                {court.lawyerTier === 'cheap'
                  ? 'Hired (R5,000)'
                  : court.lawyerTier === 'good'
                  ? 'Senior Adv.'
                  : court.lawyerTier === 'none'
                  ? 'Self-Defence'
                  : court.lawyerTier === 'guilty'
                  ? 'Plea Deal'
                  : 'Optional R5,000'}
              </div>
            </div>

            {/* You in Handcuffs */}
            <div className="flex flex-col items-center text-center min-w-0 flex-1">
              <div className="relative flex items-center justify-center">
                {sim.appearance ? (
                  <div className="rounded-xl overflow-hidden ring-2 ring-orange-400/70">
                    <CharacterPortrait
                      appearance={sim.appearance}
                      age={sim.age}
                      gender={sim.gender}
                      happiness={sim.stats.happiness}
                      inPrison
                      size="sm"
                    />
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-orange-600/30 border border-orange-400/50 flex items-center justify-center text-lg">
                    🧑🏾
                  </div>
                )}
                {/* Steel Handcuffs SVG badge */}
                <svg
                  width="34"
                  height="16"
                  viewBox="0 0 34 16"
                  className="absolute -bottom-1.5 drop-shadow"
                  aria-label="In handcuffs"
                >
                  <circle cx="8" cy="8" r="5.5" fill="none" stroke="#CBD5E1" strokeWidth="2.4" />
                  <circle cx="26" cy="8" r="5.5" fill="none" stroke="#CBD5E1" strokeWidth="2.4" />
                  <line x1="13.5" y1="8" x2="20.5" y2="8" stroke="#94A3B8" strokeWidth="2.2" strokeDasharray="2 1.5" />
                </svg>
              </div>
              <div className="text-[10.5px] font-bold text-orange-200 truncate w-full mt-2">You (Cuffed)</div>
            </div>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-3 journal-scroll">
          {!court.lawyerTier && !court.verdict && (
            <div className="space-y-2.5">
              <p className="text-xs text-white/75 leading-relaxed">
                You stand before {court.judgeName} in handcuffs. Enter your plea:
              </p>

              <button
                type="button"
                onClick={() => onSelectLawyer('guilty')}
                className="w-full min-h-[54px] px-4 py-3 rounded-2xl border border-amber-400/40 bg-amber-500/15 hover:bg-amber-500/25 text-left transition-colors"
              >
                <div className="text-sm font-bold text-amber-100">😔 Plead Guilty - Less time</div>
                <div className="text-[11px] text-amber-200/80">
                  Accept plea deal immediately for a shorter prison sentence
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectLawyer('none')}
                className="w-full min-h-[54px] px-4 py-3 rounded-2xl border border-white/20 bg-white/[0.08] hover:bg-white/15 text-left transition-colors"
              >
                <div className="text-sm font-bold text-white">🗣️ Plead Not Guilty - Risk more time</div>
                <div className="text-[11px] text-white/75">
                  Defend yourself in court (low win odds, longer sentence if guilty)
                </div>
              </button>

              <button
                type="button"
                disabled={sim.money < 5000}
                onClick={() => onSelectLawyer('cheap')}
                className={`w-full min-h-[54px] px-4 py-3 rounded-2xl border text-left transition-colors ${
                  sim.money < 5000
                    ? 'bg-white/5 border-white/10 text-white/35 cursor-not-allowed'
                    : 'bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-400/45 text-emerald-100'
                }`}
              >
                <div className="text-sm font-bold">💼 Hire Lawyer R5000 - Better chance</div>
                <div className="text-[11px] opacity-85">
                  {sim.money < 5000
                    ? 'Need R5,000 cash to hire a defence lawyer'
                    : 'Stronger court defence & shorter sentence risk'}
                </div>
              </button>
            </div>
          )}

          {court.lawyerTier && !court.verdict && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-white/[0.07] border border-white/12">
                <span className="text-white/75 font-semibold">
                  Question {court.questionIndex + 1} of 3
                </span>
                <span className="font-mono font-bold tabular-nums text-amber-300">
                  Win Odds: {currentOdds}%
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-black/45 border border-white/15">
                <div className="text-[10.5px] uppercase font-bold tracking-wider text-amber-300 mb-1">
                  {court.judgeName} asks:
                </div>
                <p className="text-sm font-semibold text-white leading-snug">
                  {currentQuestion.prompt}
                </p>
              </div>

              <div className="space-y-2">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onAnswerQuestion(opt.id)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl bg-white/[0.08] hover:bg-white/15 border border-white/15 text-left text-xs font-semibold text-white transition-all active:scale-[0.99]"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {court.verdict && (
            <div className="space-y-4 py-2">
              <div
                className={`p-4 rounded-2xl border space-y-1.5 ${
                  court.verdict === 'not_guilty'
                    ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-100'
                    : 'bg-red-500/15 border-red-400/45 text-red-100'
                }`}
              >
                <div className="text-xs font-extrabold uppercase tracking-wider">
                  {court.verdict === 'not_guilty' ? '⚖️ Verdict: NOT GUILTY' : '⚖️ Verdict: GUILTY'}
                </div>
                <p className="text-base font-extrabold leading-snug">{court.verdictText}</p>
                <p className="text-xs opacity-85 pt-1">
                  {court.verdict === 'not_guilty'
                    ? 'The court clerk removes your handcuffs and stamps your release papers.'
                    : `Correctional guards are escorting you to serve ${sentenceDisplay} behind bars.`}
                </p>
              </div>

              <button
                type="button"
                onClick={onFinishVerdict}
                className={`w-full min-h-[46px] rounded-full font-bold text-sm transition-colors ${
                  court.verdict === 'not_guilty'
                    ? 'bg-emerald-400 text-black hover:bg-emerald-300'
                    : 'bg-red-500 text-white hover:bg-red-400'
                }`}
              >
                {court.verdict === 'not_guilty'
                  ? 'Walk Free from Court 🎉'
                  : 'Go to Prison 🔒'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
