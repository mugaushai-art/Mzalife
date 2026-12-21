import React, { useState } from 'react';
import {
  Gender,
  getPersonEmoji,
  rollStartIdentityCandidates,
  StartIdentityCandidate,
} from '../game/mylife';

interface BitlifeStartFlowProps {
  existingSaveName?: string;
  existingSaveAgeLabel?: string;
  onContinueExisting?: () => void;
  onSelectCharacter: (candidate: StartIdentityCandidate) => void;
}

const PICK_STYLES = [
  {
    bg: 'bg-[#22C55E] hover:bg-[#16A34A]',
    text: 'text-white',
    sub: 'text-white/90',
    tag: 'GREEN',
  },
  {
    bg: 'bg-[#FACC15] hover:bg-[#EAB308]',
    text: 'text-[#111827]',
    sub: 'text-[#111827]/80',
    tag: 'YELLOW',
  },
  {
    bg: 'bg-[#FB923C] hover:bg-[#F97316]',
    text: 'text-white',
    sub: 'text-white/90',
    tag: 'ORANGE',
  },
];

export const BitlifeStartFlow: React.FC<BitlifeStartFlowProps> = ({
  existingSaveName,
  existingSaveAgeLabel,
  onContinueExisting,
  onSelectCharacter,
}) => {
  const [step, setStep] = useState<'gender' | 'pick'>('gender');
  const [selectedGender, setSelectedGender] = useState<Gender | null>(null);
  const [candidates, setCandidates] = useState<StartIdentityCandidate[]>([]);

  const handlePickGender = (gender: Gender) => {
    setSelectedGender(gender);
    setCandidates(rollStartIdentityCandidates(gender));
    setStep('pick');
  };

  const handleReroll = () => {
    if (!selectedGender) return;
    setCandidates(rollStartIdentityCandidates(selectedGender));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start New Life"
      className="fixed inset-0 z-50 bg-[#2B2B2B] flex items-center justify-center px-5 py-6 overflow-y-auto"
    >
      <div className="w-full max-w-[390px] flex flex-col items-center text-center">
        {/* Clean brand mark */}
        <div className="mb-5 select-none">
          <div className="text-[28px] font-black tracking-tight text-white leading-none">
            Mzansi<span className="text-[#FACC15]">Life</span>{' '}
            <span aria-hidden="true" className="text-[24px]">🇿🇦</span>
          </div>
          <div className="text-[12px] text-[#9CA3AF] mt-1 font-medium">
            South African Life Simulator
          </div>
        </div>

        {step === 'gender' ? (
          <div className="w-full flex flex-col items-center">
            <h1 className="text-[17px] font-bold text-[#FACC15] leading-[1.4] mb-4">
              Choose your gender to start your new life
            </h1>

            <button
              type="button"
              onClick={() => handlePickGender('Male')}
              className="w-full h-[56px] my-2 rounded-[12px] bg-[#00BFFF] hover:brightness-95 active:scale-[0.98] transition-all text-white text-[17px] font-bold shadow-[0_2px_8px_rgba(0,0,0,0.2)] flex items-center justify-center gap-2"
            >
              <span aria-hidden="true">👨</span>
              <span>Male</span>
            </button>

            <button
              type="button"
              onClick={() => handlePickGender('Female')}
              className="w-full h-[56px] my-2 rounded-[12px] bg-[#FF69B4] hover:brightness-95 active:scale-[0.98] transition-all text-white text-[17px] font-bold shadow-[0_2px_8px_rgba(0,0,0,0.2)] flex items-center justify-center gap-2"
            >
              <span aria-hidden="true">👩</span>
              <span>Female</span>
            </button>

            {existingSaveName && onContinueExisting && (
              <button
                type="button"
                onClick={onContinueExisting}
                className="w-full h-[46px] mt-5 rounded-[12px] bg-white/10 hover:bg-white/15 border border-white/20 text-white text-[14px] font-semibold transition-colors"
              >
                Continue: {existingSaveName}
                {existingSaveAgeLabel ? ` (${existingSaveAgeLabel})` : ''}
              </button>
            )}
          </div>
        ) : (
          <div className="w-full flex flex-col items-center">
            <h1 className="text-[17px] font-bold text-[#FACC15] leading-[1.4] mb-3">
              Pick someone to become
            </h1>

            <div className="w-full flex flex-col gap-3">
              {candidates.map((cand, idx) => {
                const st = PICK_STYLES[idx % PICK_STYLES.length];
                const emoji = getPersonEmoji(cand.race, cand.gender);
                return (
                  <button
                    key={cand.id}
                    type="button"
                    onClick={() => onSelectCharacter(cand)}
                    className={`w-full min-h-[68px] px-4 py-3 rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.2)] active:scale-[0.98] transition-all flex items-center gap-3 text-left ${st.bg} ${st.text}`}
                  >
                    <span className="text-3xl leading-none shrink-0" aria-hidden="true">
                      {emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[17px] font-bold leading-tight truncate">
                        {cand.fullName}
                      </div>
                      <div className={`text-[12px] font-medium truncate mt-0.5 ${st.sub}`}>
                        {cand.gender} • {cand.city}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="w-full grid grid-cols-2 gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setStep('gender')}
                className="h-[46px] rounded-[12px] bg-white/10 hover:bg-white/15 border border-white/20 text-white text-[14px] font-bold transition-colors"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={handleReroll}
                className="h-[46px] rounded-[12px] bg-white/15 hover:bg-white/20 border border-white/25 text-[#FACC15] text-[14px] font-bold transition-colors"
              >
                🔄 New Names
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
