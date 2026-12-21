import React from 'react';
import { GameLanguageMode } from '../game/saSlang';

interface TutorialOverlayProps {
  languageMode: GameLanguageMode;
  onChangeLanguage: (mode: GameLanguageMode) => void;
  onDismiss: () => void;
}

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({
  languageMode,
  onChangeLanguage,
  onDismiss,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Game Tutorial"
      onClick={onDismiss}
      className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-xs flex flex-col justify-between pt-8 pb-[70px] px-3 cursor-pointer select-none"
    >
      {/* Top Welcome Card for SA & Overseas Players */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-md w-full mx-auto rounded-3xl bg-[#12151F] border-2 border-[#FACC15]/70 text-white p-5 shadow-2xl space-y-3.5 text-center cursor-default"
      >
        <div className="text-3xl leading-none">🇿🇦</div>
        <h2 className="text-lg sm:text-xl font-black leading-snug text-[#FACC15]">
          Welcome to Mzansi - South Africa. Can you survive Joburg?
        </h2>
        <p className="text-xs text-white/75 leading-relaxed">
          All game money stays in <span className="font-bold text-[#22C55E]">South African Rand (R)</span> for the real vibe. Tap any <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-amber-400/20 border border-amber-400/60 text-[#FACC15] text-[10px] font-black mx-0.5">?</span> icon to explain SA slang!
        </p>

        {/* Quick slang cheat sheet */}
        <div className="flex flex-wrap justify-center gap-1.5 text-[10.5px] font-bold">
          <span className="px-2 py-1 rounded-lg bg-white/10 text-amber-200">Spaza = corner shop</span>
          <span className="px-2 py-1 rounded-lg bg-white/10 text-amber-200">Kota = sandwich</span>
          <span className="px-2 py-1 rounded-lg bg-white/10 text-amber-200">Groove = party</span>
        </div>

        {/* Language Toggle */}
        <div className="pt-1 space-y-1.5">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/55">
            Language Style
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChangeLanguage('en_sa')}
              className={`min-h-[42px] rounded-xl border text-xs font-black transition-colors ${
                languageMode === 'en_sa'
                  ? 'bg-[#FACC15] text-[#1A1303] border-[#FACC15]'
                  : 'bg-white/5 border-white/15 text-white/80 hover:bg-white/10'
              }`}
            >
              English (SA)
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en_simple')}
              className={`min-h-[42px] rounded-xl border text-xs font-black transition-colors ${
                languageMode === 'en_simple'
                  ? 'bg-[#FACC15] text-[#1A1303] border-[#FACC15]'
                  : 'bg-white/5 border-white/15 text-white/80 hover:bg-white/10'
              }`}
            >
              English (Simple)
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="w-full min-h-[44px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] text-xs font-black uppercase tracking-wide shadow-md"
        >
          Start Surviving Joburg
        </button>
      </div>

      {/* Bottom Tab Arrows */}
      <div className="max-w-3xl w-full mx-auto flex flex-col items-center gap-2">
        <div className="rounded-xl bg-[#22C55E] text-white border-2 border-white px-3.5 py-2 shadow-xl text-xs font-black">
          ☝️ Tap GROW to grow older.
        </div>
        <div className="w-full grid grid-cols-5 items-end text-center text-[#FACC15] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-[10px] font-black uppercase">School</span>
            <span className="text-2xl leading-none font-black">⬇</span>
          </div>
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-[10px] font-black uppercase">Assets</span>
            <span className="text-2xl leading-none font-black">⬇</span>
          </div>
          <div className="flex flex-col items-center animate-bounce text-[#22C55E]">
            <span className="text-[10px] font-black uppercase">GROW</span>
            <span className="text-2xl leading-none font-black">⬇</span>
          </div>
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-[10px] font-black uppercase">People</span>
            <span className="text-2xl leading-none font-black">⬇</span>
          </div>
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-[10px] font-black uppercase">Activities</span>
            <span className="text-2xl leading-none font-black">⬇</span>
          </div>
        </div>
      </div>
    </div>
  );
};
