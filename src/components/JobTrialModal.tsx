import React, { useEffect, useRef, useState } from 'react';
import {
  formatRand,
  JobTrialSession,
  stepJobTrialSession,
} from '../game/mylife';

export interface InterviewVerdictPreview {
  hired: boolean;
  callbackPending?: boolean;
  title: string;
  msg: string;
  tone: 'good' | 'bad' | 'normal' | 'milestone';
}

interface JobTrialModalProps {
  initialSession: JobTrialSession;
  playerLooks: number;
  bankBalance?: number;
  onComputeVerdict: (finalSession: JobTrialSession) => InterviewVerdictPreview;
  onComplete: (finalSession: JobTrialSession) => void;
  onCancel: () => void;
}

const TAG_COLOR: Record<string, string> = {
  CONFIDENT: 'text-[#2563EB]',
  HONEST: 'text-[#059669]',
  RUDE: 'text-[#DC2626]',
  FUNNY: 'text-[#D97706]',
  CHARMING: 'text-[#DB2777]',
  NERVOUS: 'text-[#6B7280]',
};

function trimAnswerText(text: string): string {
  const clean = text.trim();
  if (clean.length <= 90) return clean;
  return `${clean.slice(0, 87).trimEnd()}…`;
}

export const JobTrialModal: React.FC<JobTrialModalProps> = ({
  initialSession,
  playerLooks,
  onComputeVerdict,
  onComplete,
  onCancel,
}) => {
  const [session, setSession] = useState<JobTrialSession>(initialSession);
  const [phase, setPhase] = useState<'questions' | 'score' | 'verdict' | 'quit_confirm'>('questions');
  const [verdict, setVerdict] = useState<InterviewVerdictPreview | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const pickTimerRef = useRef<number | null>(null);

  const isDangerous = session.mode === 'DANGEROUS_TEST';
  const isAudition = session.mode === 'AUDITION';

  const currentQuestion =
    session.mode === 'INTERVIEW' ? session.questions[session.stepIndex] : null;
  const currentStep =
    session.mode !== 'INTERVIEW' ? session.trialSteps[session.stepIndex] : null;

  const feelingWord =
    session.likeScore > 60
      ? 'Likes You'
      : session.likeScore >= 30
      ? 'Undecided'
      : 'Hates You';

  const bossFace =
    session.likeScore > 60 ? '😄' : session.likeScore >= 30 ? '😐' : '😡';

  const barColor =
    session.likeScore > 60
      ? 'bg-[#22C55E]'
      : session.likeScore >= 30
      ? 'bg-[#F97316]'
      : 'bg-[#EF4444]';

  useEffect(() => {
    if (cardRef.current) cardRef.current.scrollTop = 0;
  }, [session.stepIndex, phase]);

  useEffect(() => {
    return () => {
      if (pickTimerRef.current !== null) window.clearTimeout(pickTimerRef.current);
    };
  }, []);

  const handleChoose = (optionId: string) => {
    if (highlightedId !== null) return;
    setHighlightedId(optionId);
    pickTimerRef.current = window.setTimeout(() => {
      pickTimerRef.current = null;
      setHighlightedId(null);
      const next = stepJobTrialSession(session, optionId, playerLooks);
      setSession(next);
      if (next.stepIndex >= 3) {
        setPhase('score');
      }
    }, 150);
  };

  const handleSurpriseMe = () => {
    if (highlightedId !== null) return;
    const opts = currentQuestion
      ? currentQuestion.options.slice(0, 3)
      : currentStep?.options.slice(0, 3) ?? [];
    if (opts.length === 0) return;
    const picked = opts[Math.floor(Math.random() * opts.length)];
    handleChoose(picked.id);
  };

  const handleGetVerdict = () => {
    const preview = onComputeVerdict(session);
    setVerdict(preview);
    setPhase('verdict');
  };

  const headerModeLabel = isDangerous
    ? '⚠️ JOB TEST'
    : isAudition
    ? '🌟 AUDITION'
    : '💼 JOB INTERVIEW';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Job Interview"
      className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
    >
      <div
        ref={cardRef}
        className="w-full max-w-[340px] max-h-[82vh] bg-white rounded-[16px] pt-[18px] px-[16px] pb-[14px] overflow-y-auto shadow-[0_10px_30px_rgba(0,0,0,0.35)] text-[#111827]"
      >
        {/* Quit Confirm — inside SAME card */}
        {phase === 'quit_confirm' && (
          <div className="space-y-3 text-center py-2">
            <div className="text-[18px] font-bold text-[#111827]">Quit interview?</div>
            <p className="text-[13px] text-[#6B7280]">No penalty if you walk out now.</p>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={onCancel}
                className="w-full h-[46px] rounded-[10px] bg-[#DC2626] text-white text-[14px] font-bold"
              >
                Quit
              </button>
              <button
                type="button"
                onClick={() => setPhase('questions')}
                className="w-full h-[44px] rounded-[10px] bg-[#F3F4F6] border border-[#E5E7EB] text-[#111827] text-[14px] font-bold"
              >
                Stay
              </button>
            </div>
          </div>
        )}

        {/* Outcome — inside SAME card (ZERO stacked popups!) */}
        {phase === 'verdict' && verdict && (
          <div className="space-y-3 text-center py-1">
            <div className="text-[36px] leading-none" aria-hidden="true">
              {verdict.hired ? '✅' : verdict.callbackPending ? '📞' : '❌'}
            </div>
            <h2 className="text-[20px] font-bold text-[#111827] leading-tight">
              {verdict.hired
                ? 'HIRED!'
                : verdict.callbackPending
                ? 'CALLBACK'
                : 'REJECTED'}
            </h2>
            <p className="text-[14px] text-[#111827] leading-[1.4] break-words">
              {verdict.msg}
            </p>
            <button
              type="button"
              onClick={() => onComplete(session)}
              className="w-full h-[48px] mt-1 rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[15px] font-bold"
            >
              OK
            </button>
          </div>
        )}

        {/* Final Score — inside SAME card */}
        {phase === 'score' && (
          <div className="space-y-2.5 text-center py-1">
            <div className="text-[36px] leading-none" aria-hidden="true">
              {bossFace}
            </div>
            <h2 className="text-[20px] font-bold text-[#111827] leading-tight">
              Final Score: {session.score}/3
            </h2>
            <p className="text-[13px] text-[#6B7280] leading-snug">
              Boss Feeling: {session.likeScore}% — {session.boss.name}{' '}
              {session.likeScore > 60
                ? 'was impressed by you.'
                : session.likeScore >= 30
                ? 'is still thinking it over.'
                : 'hated your attitude.'}
            </p>
            <div className="w-full h-[6px] rounded-full bg-[#E5E7EB] overflow-hidden my-1">
              <div
                className={`h-full rounded-full ${barColor}`}
                style={{ width: `${Math.max(4, session.likeScore)}%` }}
              />
            </div>
            <button
              type="button"
              onClick={handleGetVerdict}
              className="w-full h-[48px] mt-1 rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[15px] font-bold"
            >
              Get Final Verdict →
            </button>
          </div>
        )}

        {/* Questions — EXACT compact BitLife layout */}
        {phase === 'questions' && (
          <div>
            {/* a) Top row */}
            <div className="flex items-center justify-between text-[11px] font-bold text-[#6B7280] leading-none">
              <span>{headerModeLabel}</span>
              <span>Question {Math.min(3, session.stepIndex + 1)} of 3</span>
            </div>

            {/* b) Job line */}
            <div className="mt-1.5">
              <h2 className="text-[18px] font-bold text-[#111827] leading-tight truncate">
                {session.job.title}
              </h2>
              <p className="text-[12px] text-[#6B7280] leading-tight truncate mt-0.5">
                {session.job.workplace} • {session.job.salaryRangeLabel ?? `${formatRand(session.job.monthlySalary)}/mo`}
              </p>
            </div>

            {/* c) Boss row (ONE compact line + 6px bar) */}
            <div className="mt-2">
              <div className="text-[12px] font-medium text-[#111827] truncate">
                {bossFace} {session.boss.name} • {session.boss.personality} • {feelingWord} • {session.likeScore}% - {session.score}/3
              </div>
              <div className="w-full h-[6px] rounded-full bg-[#E5E7EB] overflow-hidden mt-1">
                <div
                  className={`h-full rounded-full transition-[width] duration-200 ${barColor}`}
                  style={{ width: `${Math.max(4, session.likeScore)}%` }}
                />
              </div>
            </div>

            {/* d) Divider */}
            <div className="border-t border-[#E5E7EB] my-3" />

            {/* e) Boss quote (max 2 lines) + Question (17px BOLD #111827, LARGEST text) */}
            {session.lastReaction && (
              <p className="text-[13px] italic text-[#6B7280] leading-snug mb-1.5 line-clamp-2 break-words">
                &ldquo;{session.lastReaction.replace(/^"|"$/g, '')}&rdquo;
              </p>
            )}

            <p className="text-[17px] font-bold text-[#111827] leading-[1.4] break-words mb-2.5">
              {currentQuestion ? currentQuestion.question : currentStep?.prompt}
            </p>

            {/* f) Answers (max 3 buttons, #F3F4F6, 14px, colored bold tag, 150ms green highlight) */}
            <div className="flex flex-col">
              {currentQuestion
                ? currentQuestion.options.slice(0, 3).map((opt) => {
                    const isPicked = highlightedId === opt.id;
                    const tagUpper = opt.tag.toUpperCase();
                    const tagCls = TAG_COLOR[tagUpper] ?? 'text-[#2563EB]';
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleChoose(opt.id)}
                        className={`w-full rounded-[10px] border px-[12px] py-[11px] my-[3px] text-left text-[14px] leading-[1.35] break-words whitespace-normal transition-colors ${
                          isPicked
                            ? 'bg-[#22C55E] border-[#22C55E] text-white'
                            : 'bg-[#F3F4F6] border-[#E5E7EB] text-[#111827] active:bg-[#E5E7EB]'
                        }`}
                      >
                        <span className={`font-bold uppercase mr-1 ${isPicked ? 'text-white' : tagCls}`}>
                          [{tagUpper}]
                        </span>
                        <span className="font-normal">{trimAnswerText(opt.text)}</span>
                      </button>
                    );
                  })
                : currentStep?.options.slice(0, 3).map((opt) => {
                    const isPicked = highlightedId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleChoose(opt.id)}
                        className={`w-full rounded-[10px] border px-[12px] py-[11px] my-[3px] text-left text-[14px] font-medium leading-[1.35] break-words whitespace-normal transition-colors ${
                          isPicked
                            ? 'bg-[#22C55E] border-[#22C55E] text-white'
                            : 'bg-[#F3F4F6] border-[#E5E7EB] text-[#111827] active:bg-[#E5E7EB]'
                        }`}
                      >
                        {trimAnswerText(opt.label)}
                      </button>
                    );
                  })}
            </div>

            {/* g) Footer */}
            <div className="mt-2.5 flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={handleSurpriseMe}
                className="text-[12px] font-semibold text-[#6B7280] hover:text-[#111827] py-0.5"
              >
                😶 Surprise me!
              </button>
              <button
                type="button"
                onClick={() => setPhase('quit_confirm')}
                className="text-[12px] font-medium text-[#6B7280] hover:text-[#DC2626] py-0.5"
              >
                ✕ Quit Interview
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
