import React from 'react';
import type {
  PendingDomesticEvent,
  PendingIndoorSmokingIntercept,
} from '../game/familyTypes';
import type { IndoorSmokingChoiceId } from '../game/familyEngine';

interface DomesticEventModalProps {
  event: PendingDomesticEvent;
  onChoose: (choiceId: string) => void;
}

export const DomesticEventModal: React.FC<DomesticEventModalProps> = ({
  event,
  onChoose,
}) => {
  const isUrgent =
    event.category === 'emergencies' ||
    event.category === 'finances' ||
    event.category === 'separation' ||
    event.category === 'substance_use';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
    >
      <div
        className={`w-full max-w-[440px] max-h-[90dvh] overflow-y-auto rounded-2xl border p-5 space-y-4 shadow-2xl text-white ${
          isUrgent ? 'bg-[#191116] border-rose-500/50' : 'bg-[#141720] border-cyan-400/35'
        }`}
      >
        <div className="text-center space-y-1.5">
          <div className="text-4xl leading-none">{event.emoji}</div>
          <div className="text-[10.5px] font-black uppercase tracking-wider text-cyan-300">
            Family Life · {event.category.replace(/_/g, ' ')}
          </div>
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

interface IndoorSmokingInterceptModalProps {
  intercept: PendingIndoorSmokingIntercept;
  onChoose: (choiceId: IndoorSmokingChoiceId) => void;
}

const SMOKING_OPTIONS: { id: IndoorSmokingChoiceId; label: string; sub: string; cls: string }[] = [
  {
    id: 'smoke_outside',
    label: '1. Smoke outside, away from children',
    sub: 'Respects agreed boundary · Normal effects, minimal odour',
    cls: 'border-sky-400/35 hover:bg-sky-500/20',
  },
  {
    id: 'smoke_inside',
    label: '2. Ignore the boundary and smoke inside',
    sub: 'Violates household rule · Odour spikes, trust drops, child risk',
    cls: 'border-red-500/45 hover:bg-red-500/20',
  },
  {
    id: 'dont_smoke',
    label: '3. Decide not to smoke',
    sub: 'Saves substance · Willpower +4, Partner Trust +5',
    cls: 'border-emerald-400/45 hover:bg-emerald-500/20',
  },
  {
    id: 'conceal',
    label: '4. Attempt to conceal the behaviour',
    sub: 'Dishonesty recorded · Risk of getting caught & losing trust',
    cls: 'border-amber-400/45 hover:bg-amber-500/20',
  },
  {
    id: 'discuss_rule',
    label: '5. Discuss the household rule',
    sub: 'Pause calmly · Respect +6, Tension -8',
    cls: 'border-cyan-400/35 hover:bg-cyan-500/20',
  },
  {
    id: 'seek_help',
    label: '6. Seek assistance with quitting',
    sub: 'Willpower +7, Trust +10, Affection +8',
    cls: 'border-emerald-400/45 hover:bg-emerald-500/20',
  },
];

export const IndoorSmokingInterceptModal: React.FC<IndoorSmokingInterceptModalProps> = ({
  intercept,
  onChoose,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Household Smoking Rule"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/88 backdrop-blur-sm"
    >
      <div className="w-full max-w-[440px] max-h-[92dvh] overflow-y-auto rounded-2xl bg-[#181218] border border-amber-400/50 p-5 space-y-4 shadow-2xl text-white">
        <div className="text-center space-y-1.5">
          <div className="text-4xl leading-none">🚭</div>
          <div className="text-[10.5px] font-black uppercase tracking-wider text-amber-300">
            Household Boundary Check
          </div>
          <h3 className="text-base sm:text-lg font-black">{intercept.promptText}</h3>
          <p className="text-xs text-white/70">
            Choose how you handle this {intercept.substance === 'weed' ? 'joint' : 'cigarette'} before lighting up.
          </p>
        </div>

        <div className="space-y-2">
          {SMOKING_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChoose(opt.id)}
              className={`w-full rounded-xl bg-white/[0.06] border px-3.5 py-2.5 text-left transition-all ${opt.cls}`}
            >
              <div className="text-xs sm:text-sm font-black text-white">{opt.label}</div>
              <div className="text-[10.5px] text-white/70 mt-0.5">{opt.sub}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
