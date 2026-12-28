import React, { useEffect, useState } from 'react';
import type { PendingEyeExamState } from '../game/integrationSystems';

interface EyeExamMiniGameModalProps {
  exam: PendingEyeExamState;
  isAdult: boolean;
  onResolve: (outcome: 'pass' | 'contacts' | 'glasses') => void;
}

export const EyeExamMiniGameModal: React.FC<EyeExamMiniGameModalProps> = ({
  exam,
  isAdult,
  onResolve,
}) => {
  const [stage, setStage] = useState<'GAME' | 'FAILED_CHOICE'>(exam.stage);
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    if (stage !== 'GAME') return;
    if (timeLeft <= 0) {
      setStage('FAILED_CHOICE');
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [stage, timeLeft]);

  if (stage === 'FAILED_CHOICE') {
    const costLabel = isAdult && exam.adultCost > 0
      ? `Get contacts (-R${exam.adultCost.toLocaleString('en-ZA')})`
      : 'Get contacts (Parents pay)';
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Eye Exam Failed"
        className="fixed inset-0 z-[72] flex items-center justify-center p-4 bg-black/65"
      >
        <div className="w-[90%] max-w-[340px] max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white text-[#111827] p-4 shadow-xl text-center space-y-3 break-words">
          <div className="text-3xl leading-none">👓</div>
          <h3 className="text-[17px] font-bold">Eye Exam Failed</h3>
          <p className="text-[13px] text-[#374151] leading-snug">
            The optometrist says your eyesight needs help. What will you choose?
          </p>
          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() => onResolve('contacts')}
              className="w-full min-h-[46px] rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-bold px-3"
            >
              {costLabel}
            </button>
            <button
              type="button"
              onClick={() => onResolve('glasses')}
              className="w-full min-h-[44px] rounded-[10px] bg-white border border-[#111827] text-[#111827] text-[13.5px] font-bold px-3"
            >
              Settle for glasses (Free, small Looks drop)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Eye Exam Mini-Game"
      className="fixed inset-0 z-[72] flex items-center justify-center p-4 bg-black/65"
    >
      <div className="w-[92%] max-w-[340px] max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white text-[#111827] p-4 shadow-xl text-center space-y-3 break-words">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B5FA5]">
            Optometrist
          </span>
          <span className="text-[15px] font-black text-[#DC2626] tabular-nums">
            {timeLeft}s
          </span>
        </div>
        <h3 className="text-[16px] font-bold leading-tight">Eye Exam</h3>
        <p className="text-[12.5px] text-[#374151] leading-snug">
          Tap the letter or number that&apos;s different than the others before time runs out!
        </p>
        <div className="grid grid-cols-5 gap-1.5 pt-1">
          {Array.from({ length: exam.gridSize }).map((_, idx) => {
            const isOdd = idx === exam.oddIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (isOdd) onResolve('pass');
                  else setStage('FAILED_CHOICE');
                }}
                className="h-11 rounded-[8px] border border-[#D1D5DB] bg-[#F9FAFB] hover:bg-[#E5E7EB] active:scale-95 text-[18px] font-mono font-bold text-[#111827]"
              >
                {isOdd ? exam.oddChar : exam.targetChar}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setStage('FAILED_CHOICE')}
          className="text-[11.5px] font-semibold text-[#6B7280] underline underline-offset-2 pt-1"
        >
          Forget it, I need contacts/glasses
        </button>
      </div>
    </div>
  );
};
