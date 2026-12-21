import React from 'react';
import { AddictionStoryEvent } from '../game/traitsAndAddiction';

interface AddictionStoryModalProps {
  event: AddictionStoryEvent;
  onChoose: (choiceId: string) => void;
}

export const AddictionStoryModal: React.FC<AddictionStoryModalProps> = ({
  event,
  onChoose,
}) => {
  const isDanger =
    event.category === 'anger_addiction' ||
    event.category === 'relapse' ||
    event.id.includes('80') ||
    event.id.includes('90') ||
    event.id.includes('95');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
    >
      <div
        className={`w-full max-w-[420px] rounded-2xl border p-5 space-y-4 shadow-2xl text-white ${
          isDanger
            ? 'bg-[#1A1014] border-red-500/50'
            : 'bg-[#141720] border-amber-400/40'
        }`}
      >
        <div className="text-center space-y-1.5">
          <div className="text-4xl leading-none">{event.icon}</div>
          {event.thresholdLabel && (
            <div className="text-[11px] font-black uppercase tracking-wider text-amber-300">
              {event.thresholdLabel}
            </div>
          )}
          <h3 className="text-lg font-black">{event.title}</h3>
          <p className="text-sm text-white/85 leading-relaxed">{event.story}</p>
        </div>

        <div className="space-y-2">
          {event.choices.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onChoose(c.id)}
              className="w-full rounded-xl bg-white/[0.08] hover:bg-white/[0.16] active:scale-[0.99] border border-white/15 px-4 py-3 text-left transition-all"
            >
              <div className="text-sm font-black text-white">{c.label}</div>
              <div className="text-[11px] text-white/70 mt-0.5">{c.sublabel}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
