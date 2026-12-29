import React, { useRef } from 'react';
import { LIFE_SECTIONS, type LifeSectionId } from '../../game/lifeSections';

export interface BackToSectionButtonProps {
  sectionId: LifeSectionId;
  label?: string;
  emoji?: string;
  onOpen: (sectionId: LifeSectionId) => void;
  onLongPressHide?: (sectionId: LifeSectionId) => void;
  className?: string;
  title?: string;
}

/**
 * Reusable pill button matching the Work shortcut pill aesthetic:
 * Dark #0A2A4A pill, thin sky-400/50 border, white bold text, emoji + label.
 * - Tap opens the section directly on the last remembered tab/subpage.
 * - Long press (~550ms) triggers onLongPressHide when used in the floating shortcut bar.
 */
export const BackToSectionButton: React.FC<BackToSectionButtonProps> = ({
  sectionId,
  label,
  emoji,
  onOpen,
  onLongPressHide,
  className = '',
  title,
}) => {
  const meta = LIFE_SECTIONS[sectionId];
  const displayEmoji = emoji ?? meta.emoji;
  const displayLabel = label ?? `Back to ${meta.label}`;
  const pressTimerRef = useRef<number | null>(null);
  const longPressedRef = useRef(false);

  const clearTimer = () => {
    if (pressTimerRef.current !== null) {
      window.clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
  };

  const handlePointerDown = () => {
    longPressedRef.current = false;
    if (!onLongPressHide) return;
    clearTimer();
    pressTimerRef.current = window.setTimeout(() => {
      longPressedRef.current = true;
      onLongPressHide(sectionId);
    }, 550);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (longPressedRef.current) {
      longPressedRef.current = false;
      return;
    }
    onOpen(sectionId);
  };

  return (
    <button
      type="button"
      data-section-pill={sectionId}
      title={title ?? (onLongPressHide ? `Tap to open ${displayLabel} · Hold to hide` : displayLabel)}
      onPointerDown={handlePointerDown}
      onPointerUp={clearTimer}
      onPointerLeave={clearTimer}
      onPointerCancel={clearTimer}
      onContextMenu={(e) => {
        if (onLongPressHide) e.preventDefault();
      }}
      onClick={handleClick}
      className={`inline-flex items-center gap-1 rounded-full bg-[#0A2A4A] hover:bg-[#0D3862] border border-sky-400/50 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm whitespace-nowrap active:scale-95 transition-transform ${className}`}
    >
      <span className="leading-none">{displayEmoji}</span>
      <span className="leading-tight">{displayLabel}</span>
    </button>
  );
};
