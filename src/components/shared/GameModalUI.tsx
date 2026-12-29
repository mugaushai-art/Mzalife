import React from 'react';
import { X } from 'lucide-react';

export type GamePillTone = 'green' | 'yellow' | 'orange' | 'red' | 'neutral';

const PILL_TONE_CLASSES: Record<GamePillTone, string> = {
  green: 'bg-[#22C55E]/15 border-[#22C55E]/40 text-[#4ADE80]',
  yellow: 'bg-[#FACC15]/15 border-[#FACC15]/40 text-[#FDE047]',
  orange: 'bg-[#F97316]/15 border-[#F97316]/40 text-[#FDBA74]',
  red: 'bg-[#EF4444]/15 border-[#EF4444]/40 text-[#FCA5A5]',
  neutral: 'bg-[#14171E] border-[#2A2E38] text-[#C7CDD6]',
};

export interface GamePillProps {
  tone?: GamePillTone;
  children: React.ReactNode;
  className?: string;
}

export const GamePill: React.FC<GamePillProps> = ({
  tone = 'neutral',
  children,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1 shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-bold leading-none whitespace-nowrap ${PILL_TONE_CLASSES[tone]} ${className}`}
  >
    {children}
  </span>
);

export interface GameCardProps {
  children: React.ReactNode;
  accent?: 'red' | 'green' | 'amber' | 'blue' | 'none';
  className?: string;
}

const ACCENT_BORDER_CLASSES: Record<NonNullable<GameCardProps['accent']>, string> = {
  red: 'border-l-[3px] border-l-[#EF4444]',
  green: 'border-l-[3px] border-l-[#22C55E]',
  amber: 'border-l-[3px] border-l-[#F59E0B]',
  blue: 'border-l-[3px] border-l-[#3B82F6]',
  none: '',
};

export const GameCard: React.FC<GameCardProps> = ({
  children,
  accent = 'none',
  className = '',
}) => (
  <div
    className={`mz-card m-0 bg-[#1A1D24] border border-[#2A2E38] rounded-[16px] p-4 ${ACCENT_BORDER_CLASSES[accent]} ${className}`}
  >
    {children}
  </div>
);

export interface GameChoiceRowProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  pillText?: string;
  pillTone?: GamePillTone;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export const GameChoiceRow: React.FC<GameChoiceRowProps> = ({
  icon,
  title,
  subtitle,
  pillText,
  pillTone = 'neutral',
  disabled = false,
  onClick,
  className = '',
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={`relative flex items-center gap-3 w-full text-left rounded-[14px] p-4 bg-[#1F232E] border border-[#2A2E38] transition-colors shrink-0 ${
      disabled
        ? 'opacity-50 cursor-not-allowed'
        : 'hover:bg-[#262B38] active:bg-[#2B3140]'
    } ${className}`}
  >
    <div className="w-10 h-10 rounded-full bg-[#14171E] border border-[#2A2E38] flex items-center justify-center text-[18px] shrink-0">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-[15px] font-semibold text-white leading-[1.35] whitespace-normal break-words">
        {title}
      </div>
      {subtitle && (
        <div className="text-[13px] text-[#9AA3B2] leading-[1.4] mt-0.5 whitespace-normal break-words">
          {subtitle}
        </div>
      )}
    </div>
    {pillText && <GamePill tone={pillTone}>{pillText}</GamePill>}
  </button>
);

export interface GameModalShellProps {
  ariaLabel: string;
  badgeText?: string;
  badgeTone?: GamePillTone;
  title: string;
  subtitle?: string;
  onClose?: () => void;
  closeLabel?: string;
  zIndexClass?: string;
  children: React.ReactNode;
}

export const GameModalShell: React.FC<GameModalShellProps> = ({
  ariaLabel,
  badgeText,
  badgeTone = 'neutral',
  title,
  subtitle,
  onClose,
  closeLabel = 'Close',
  zIndexClass = 'z-[70]',
  children,
}) => (
  <div
    role="dialog"
    aria-modal="true"
    aria-label={ariaLabel}
    className={`fixed inset-0 ${zIndexClass} flex items-end sm:items-center justify-center bg-black/80 sm:p-4`}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-md max-h-[92dvh] flex flex-col overflow-hidden rounded-t-[24px] sm:rounded-[24px] bg-[#0F1115] border border-[#2A2E38] shadow-[0_24px_75px_rgba(0,0,0,0.9)] text-white"
    >
      {/* Top Drag Handle Pill */}
      <div className="shrink-0 w-full flex justify-center pt-2.5 pb-1 bg-[#0F1115]">
        <div className="w-10 h-1 rounded-full bg-[#2A2E38]" aria-hidden="true" />
      </div>

      {/* Sticky Header — solid background, never overlapped */}
      <header className="shrink-0 z-20 px-4 pt-1 pb-3.5 border-b border-[#2A2E38] bg-[#0F1115] flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1.5">
          {badgeText && (
            <GamePill tone={badgeTone} className="uppercase tracking-wider text-[10.5px]">
              {badgeText}
            </GamePill>
          )}
          <h2 className="text-[22px] font-bold tracking-tight leading-[1.2] text-white whitespace-normal break-words">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[13px] text-[#9AA3B2] leading-[1.35] whitespace-normal break-words">
              {subtitle}
            </p>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="w-10 h-10 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] text-white flex items-center justify-center shrink-0 mt-0.5"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </header>

      {/* Normal vertical scroll container with bottom padding so last choice is fully visible */}
      <div className="relative z-0 flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-4 pt-4 pb-[100px] flex flex-col gap-3 [-webkit-overflow-scrolling:touch]">
        {children}
      </div>
    </div>
  </div>
);
