import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  ALL_LOCATION_INTERACTIONS,
  getPersonEmoji,
  LOCATION_META,
  LocationInteractionDef,
  LocationZoneId,
  pickLocationInteraction,
  SimState,
} from '../game/mylife';

interface LocationExploreModalProps {
  sim: SimState;
  initialInteraction?: LocationInteractionDef | null;
  onSelectChoice: (interaction: LocationInteractionDef, choiceId: string) => void;
  onClose: () => void;
}

const ZONES: LocationZoneId[] = [
  'stadium',
  'mall',
  'kfc',
  'street',
  'cinema',
  'work',
  'home',
  'random',
];

export const LocationExploreModal: React.FC<LocationExploreModalProps> = ({
  sim,
  initialInteraction = null,
  onSelectChoice,
  onClose,
}) => {
  const [activeInteraction, setActiveInteraction] = useState<LocationInteractionDef | null>(
    initialInteraction
  );

  const openZone = (zone: LocationZoneId) => {
    const picked = pickLocationInteraction(zone, sim.age, sim.seenLocations ?? []);
    setActiveInteraction(picked);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Explore Places in South Africa"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[390px] max-h-[88dvh] rounded-[24px] bg-[#141418]/95 border-[0.5px] border-white/20 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.85)] flex flex-col gap-3 overflow-hidden"
      >
        <div className="flex items-center justify-between gap-2 shrink-0">
          <div>
            <h3 className="text-base font-bold text-white">
              📍 {activeInteraction ? activeInteraction.title : 'Explore Places in SA'}
            </h3>
            <p className="text-[11px] text-white/55">
              {activeInteraction
                ? `${LOCATION_META[activeInteraction.zone].emoji} ${LOCATION_META[activeInteraction.zone].label}`
                : `${ALL_LOCATION_INTERACTIONS.length} live encounters · Karma: ${sim.karma ?? 50}%`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Explore Places"
            className="w-7 h-7 rounded-full bg-white/10 text-white/75 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {activeInteraction ? (
          <div className="space-y-3 overflow-y-auto journal-scroll">
            <div className="rounded-[18px] bg-white/[0.06] border border-white/15 p-3.5 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl leading-none">
                  {getPersonEmoji(activeInteraction.npcRace, activeInteraction.npcGender)}
                </span>
                <div>
                  <div className="text-xs font-bold text-white">{activeInteraction.npcName}</div>
                  <div className="text-[10.5px] text-white/60">
                    🇿🇦 {activeInteraction.npcRace} · {activeInteraction.npcRole}
                  </div>
                </div>
              </div>
              <p className="text-xs text-white/85 leading-relaxed pt-1 border-t border-white/10">
                {activeInteraction.prompt}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {activeInteraction.choices.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChoice(activeInteraction, ch.id)}
                  className="w-full rounded-[16px] bg-white/[0.08] hover:bg-white/15 border border-white/15 px-3.5 py-3 text-left text-xs font-semibold text-white transition-all active:scale-[0.98]"
                >
                  {ch.label}
                </button>
              ))}
            </div>

            {!initialInteraction && (
              <button
                type="button"
                onClick={() => setActiveInteraction(null)}
                className="w-full text-center text-[11px] text-white/50 hover:text-white/80 py-1"
              >
                ← Pick Another Place
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 overflow-y-auto journal-scroll pr-0.5">
            {ZONES.map((z) => {
              const meta = LOCATION_META[z];
              const count = ALL_LOCATION_INTERACTIONS.filter((i) => i.zone === z).length;
              return (
                <button
                  key={z}
                  type="button"
                  onClick={() => openZone(z)}
                  className="rounded-[16px] bg-white/[0.06] hover:bg-white/12 border border-white/15 p-3 text-left flex flex-col gap-1 transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl leading-none">{meta.emoji}</span>
                    <span className="text-[10px] font-mono text-white/45">{count} events</span>
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">{meta.label}</div>
                  <div className="text-[10px] text-white/55 line-clamp-2">{meta.subtitle}</div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
