import React from 'react';
import { X } from 'lucide-react';

export type EventCardTheme =
  | 'emergency'
  | 'danger'
  | 'family'
  | 'work'
  | 'money'
  | 'romance'
  | 'music'
  | 'neutral';

export interface EventCardChoice {
  id: string;
  label: string;
  subtitle?: string;
  disabled?: boolean;
}

export interface EventCardModalProps {
  emoji: string;
  category: string;
  title: string;
  story: string;
  choices: EventCardChoice[];
  onChoose: (choiceId: string) => void;
  theme?: EventCardTheme;
  /** Optional multi-step progress dots under the category line */
  stepCurrent?: number;
  stepTotal?: number;
  /** Only pass onClose for OPTIONAL events. Forced events have no X button. */
  onClose?: () => void;
  /** Optional compact extra content below story (e.g. stat chips or friend bars) */
  children?: React.ReactNode;
  /** Optional backdrop click dismiss for lightweight toasts */
  onBackdropClick?: () => void;
}

const THEME_CARD_CLASSES: Record<EventCardTheme, string> = {
  emergency: 'bg-[#171217] border-rose-500/50',
  danger: 'bg-[#171217] border-rose-500/55',
  family: 'bg-[#131A16] border-emerald-500/45',
  work: 'bg-[#131720] border-sky-500/45',
  money: 'bg-[#1A1711] border-amber-500/45',
  romance: 'bg-[#1A1318] border-pink-500/45',
  music: 'bg-[#16121C] border-purple-500/45',
  neutral: 'bg-[#1A1D24] border-cyan-400/35',
};

/**
 * The ONE locked popup template for the entire game (Storm Roof Leak / Family Car Breakdown card).
 * Covers the full viewport above the player header (z-[10050]) with a dimmed backdrop so
 * balance/name text never bleeds through.
 */
export const EventCardModal: React.FC<EventCardModalProps> = ({
  emoji,
  category,
  title,
  story,
  choices,
  onChoose,
  theme = 'neutral',
  stepCurrent,
  stepTotal,
  onClose,
  children,
  onBackdropClick,
}) => {
  const showSteps =
    typeof stepCurrent === 'number' &&
    typeof stepTotal === 'number' &&
    stepTotal > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onBackdropClick}
      className="fixed inset-0 z-[10050] flex items-center justify-center p-4 bg-black/88 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`mz-event-card-in relative w-[92%] max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-[20px] border p-5 sm:p-6 space-y-4 shadow-2xl text-white ${THEME_CARD_CLASSES[theme]}`}
      >
        {/* Optional small X top-right ONLY on optional events */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Centered Header: Big 48px Emoji -> Small-caps Category -> Step Dots -> 24px Title -> 16px Story */}
        <div className="text-center space-y-2">
          <div className="text-[48px] leading-none select-none">{emoji}</div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
            {category}
          </div>

          {showSteps && (
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: stepTotal! }).map((_, idx) => {
                  const active = idx + 1 === stepCurrent;
                  const done = idx + 1 < stepCurrent!;
                  return (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        active
                          ? 'w-5 bg-cyan-300'
                          : done
                          ? 'w-1.5 bg-cyan-300/70'
                          : 'w-1.5 bg-white/25'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="text-[10.5px] font-bold text-white/60 tabular-nums">
                Step {stepCurrent}/{stepTotal}
              </span>
            </div>
          )}

          <h2 className="text-[24px] font-black leading-[1.2] text-white tracking-tight px-2">
            {title}
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#C7CDD6] leading-[1.5] whitespace-normal break-words">
            {story}
          </p>
        </div>

        {/* Optional compact slot (chips / bars / badges) */}
        {children}

        {/* Full-width rounded 16px choice buttons, gap 12px, NO right pill, NO circular icons, NO Surprise me */}
        {choices.length > 0 && (
          <div className="flex flex-col gap-3 pt-1">
            {choices.map((c) => (
              <button
                key={c.id}
                type="button"
                disabled={c.disabled}
                onClick={() => onChoose(c.id)}
                className="w-full rounded-[16px] bg-[#22252E] hover:bg-[#2C313E] active:scale-[0.99] disabled:opacity-45 disabled:cursor-not-allowed border border-white/15 px-4 py-3.5 text-left transition-all"
              >
                <div className="text-[15px] font-bold text-white leading-[1.3] whitespace-normal break-words">
                  {c.label}
                </div>
                {c.subtitle && (
                  <div className="text-[12.5px] text-[#9AA3B2] mt-1 leading-[1.35] whitespace-normal break-words">
                    {c.subtitle}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
