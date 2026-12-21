import React, { useState } from 'react';
import { type PendingBusinessWarEvent } from '../game/businessStaffAndWar';

interface BusinessWarModalProps {
  event: PendingBusinessWarEvent;
  onChoose: (choiceId: string) => void;
}

export const BusinessWarModal: React.FC<BusinessWarModalProps> = ({ event, onChoose }) => {
  const [fading, setFading] = useState(false);

  const handlePick = (choiceId: string) => {
    if (event.fadeToBlack && choiceId === 'charm_dinner') {
      setFading(true);
      window.setTimeout(() => {
        setFading(false);
        onChoose(choiceId);
      }, 950);
      return;
    }
    onChoose(choiceId);
  };

  return (
    <div
      className="fixed inset-0 z-[82] bg-[#0B0D12]/96 backdrop-blur-md flex flex-col justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {fading ? (
        <div className="fixed inset-0 bg-black flex flex-col items-center justify-center text-center p-6 space-y-2 animate-fade-in">
          <div className="text-4xl">🌙</div>
          <div className="text-lg font-black text-white">Fade to black...</div>
          <div className="text-xs text-white/60">Later that evening over a PG business dinner...</div>
        </div>
      ) : (
        <div className="w-full max-w-lg mx-auto rounded-2xl bg-[#141720] border border-purple-400/40 p-5 space-y-4 text-white">
          <div className="flex items-center justify-between text-[10.5px] font-black tracking-wider text-purple-300 uppercase">
            <span>{event.badge}</span>
            <span className="text-white/50">{event.shopName}</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-4xl">{event.emoji}</span>
            <div>
              <h2 className="text-xl font-black">{event.title}</h2>
              <p className="text-sm text-white/85 mt-1 leading-relaxed">{event.story}</p>
            </div>
          </div>
          <div className="space-y-2.5">
            {event.choices.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handlePick(c.id)}
                className={`w-full min-h-[56px] p-3.5 rounded-xl border text-left transition-colors ${
                  c.danger
                    ? 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-500/45'
                    : c.positive
                    ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/45'
                    : 'bg-white/[0.07] hover:bg-white/[0.12] border-white/20'
                }`}
              >
                <div className="text-sm font-black">{c.label}</div>
                <div className="text-xs text-white/70">{c.sublabel}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
