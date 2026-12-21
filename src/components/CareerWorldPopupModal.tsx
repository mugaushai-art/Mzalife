import React from 'react';
import { PendingCareerTransformPopup } from '../game/mylife';
import { CharacterAppearance, Gender } from '../game/types';
import { CharacterPortrait } from './CharacterPortrait';

interface CareerWorldPopupModalProps {
  popup: PendingCareerTransformPopup;
  appearance: CharacterAppearance;
  age: number;
  gender: Gender;
  happiness: number;
  onDismiss: () => void;
}

export const CareerWorldPopupModal: React.FC<CareerWorldPopupModalProps> = ({
  popup,
  appearance,
  age,
  gender,
  happiness,
  onDismiss,
}) => {
  const accentBorder =
    popup.worldId === 'crime'
      ? 'border-red-500/55 shadow-[0_24px_75px_rgba(220,38,38,0.35)]'
      : popup.worldId === 'president'
      ? 'border-amber-400/55 shadow-[0_24px_75px_rgba(245,158,11,0.32)]'
      : popup.worldId === 'ceo'
      ? 'border-cyan-400/55 shadow-[0_24px_75px_rgba(34,211,238,0.28)]'
      : 'border-emerald-400/45 shadow-[0_24px_75px_rgba(16,185,129,0.25)]';

  const pillClass =
    popup.worldId === 'crime'
      ? 'bg-red-500/20 text-red-200 border-red-400/45'
      : popup.worldId === 'president'
      ? 'bg-amber-500/20 text-amber-200 border-amber-400/45'
      : popup.worldId === 'ceo'
      ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/45'
      : 'bg-emerald-500/20 text-emerald-200 border-emerald-400/45';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={popup.headline}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[388px] rounded-[24px] bg-[#12131A]/95 border p-5 text-white text-center space-y-3.5 animate-choice-slide-up ${accentBorder}`}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="rounded-full ring-2 ring-white/25 overflow-hidden bg-black/40">
            <CharacterPortrait
              appearance={appearance}
              age={age}
              gender={gender}
              happiness={happiness}
              careerWorld={popup.worldId}
              size="lg"
            />
          </div>
          <span className={`rounded-md border px-2.5 py-0.5 text-[10.5px] font-black tracking-wider uppercase ${pillClass}`}>
            {popup.avatarEmoji} {popup.lifestyleLabel}
          </span>
        </div>

        <h3 className="text-[17px] font-black tracking-tight leading-snug text-white">
          {popup.headline}
        </h3>

        <p className="text-xs text-white/80 leading-relaxed">{popup.summary}</p>

        <button
          type="button"
          onClick={onDismiss}
          className="w-full min-h-[44px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm transition-colors active:scale-[0.98]"
        >
          Step Into Your New World
        </button>
      </div>
    </div>
  );
};
