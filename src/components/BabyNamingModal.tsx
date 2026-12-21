import React, { useState } from 'react';
import { PendingBabyPrompt } from '../game/mylife';

interface BabyNamingModalProps {
  prompt: PendingBabyPrompt;
  onConfirmName: (firstName: string) => void;
}

const QUICK_NAMES_M = ['Lethabo', 'Kagiso', 'Buhle', 'Neo', 'Siyabonga', 'Ethan', 'Rorisang'];
const QUICK_NAMES_F = ['Amahle', 'Rethabile', 'Zuri', 'Mpho', 'Kelebogile', 'Naledi', 'Mia'];

export const BabyNamingModal: React.FC<BabyNamingModalProps> = ({
  prompt,
  onConfirmName,
}) => {
  const [firstName, setFirstName] = useState(prompt.suggestedFirstName);

  const pickRandom = () => {
    const pool = prompt.gender === 'Female' ? QUICK_NAMES_F : QUICK_NAMES_M;
    const alt = pool.filter((n) => n !== firstName);
    setFirstName(alt[Math.floor(Math.random() * alt.length)] ?? prompt.suggestedFirstName);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Name Your Baby"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      <div className="w-full max-w-sm rounded-[26px] bg-[#131419]/95 backdrop-blur-xl border border-pink-400/35 p-5 shadow-[0_24px_75px_rgba(0,0,0,0.92)] space-y-4 text-white animate-choice-slide-up">
        <div className="text-center space-y-1.5">
          <div className="text-4xl leading-none">👶</div>
          <h2 className="text-lg font-extrabold tracking-tight">
            It&apos;s a Baby {prompt.gender === 'Female' ? 'Girl' : 'Boy'}!
          </h2>
          <p className="text-xs text-white/75 leading-relaxed">
            You and <span className="font-semibold text-white">{prompt.partnerName}</span> just
            welcomed a healthy newborn! Choose your baby&apos;s first name:
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onConfirmName(firstName.trim() || prompt.suggestedFirstName);
          }}
          className="space-y-3"
        >
          <div className="space-y-1.5">
            <label htmlFor="baby-first-name" className="text-[11px] font-bold uppercase tracking-wider text-white/60 block">
              Baby Full Name
            </label>
            <div className="flex items-center gap-2">
              <input
                id="baby-first-name"
                type="text"
                maxLength={24}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder={prompt.suggestedFirstName}
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-sm font-bold text-white placeholder:text-white/40 focus:outline-none focus:border-pink-400"
              />
              <span className="text-xs font-bold text-white/70 shrink-0 px-2">
                {prompt.surname}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={pickRandom}
              className="px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white shrink-0"
            >
              🎲 Random
            </button>
            <button
              type="submit"
              className="flex-1 min-h-[42px] rounded-full bg-pink-500 hover:bg-pink-400 text-white text-sm font-extrabold transition-colors"
            >
              Welcome Baby 👶
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
