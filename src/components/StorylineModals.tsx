import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { PendingUniversalScene } from '../game/universalActionEngine';

interface UniversalSceneModalProps {
  scene: PendingUniversalScene;
  onChoose: (choiceId: string) => void;
}

export const UniversalSceneModal: React.FC<UniversalSceneModalProps> = ({
  scene,
  onChoose,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={scene.title}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div className="w-full max-w-[390px] rounded-[24px] bg-[#16161F] border border-[#FF2D78]/55 shadow-[0_24px_64px_rgba(0,0,0,0.75)] overflow-hidden text-white">
        <header className="bg-gradient-to-r from-[#FF2D78] to-[#9333EA] px-4 py-3 flex items-center gap-3">
          <span className="text-3xl leading-none shrink-0" aria-hidden="true">
            {scene.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-black text-white truncate">{scene.title}</h3>
            {scene.moodLabel && (
              <p className="text-[11px] font-semibold text-pink-100 truncate">{scene.moodLabel}</p>
            )}
          </div>
        </header>

        <div className="p-4 space-y-3.5">
          {scene.memoryContext && (
            <div className="rounded-xl bg-white/[0.05] border border-white/10 px-3 py-1.5 text-[11px] text-white/75 italic">
              Memory: {scene.memoryContext}
            </div>
          )}

          <p className="text-sm text-white/95 leading-relaxed">{scene.promptText}</p>

          <div className="space-y-2 pt-0.5">
            {scene.choices.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onChoose(ch.id)}
                className="w-full min-h-[44px] rounded-xl bg-white/[0.08] hover:bg-[#FF2D78]/25 border border-white/15 hover:border-[#FF2D78]/65 px-3.5 py-2.5 text-left text-xs font-bold text-white flex items-center justify-between gap-2 transition-all active:scale-[0.99]"
              >
                <span className="leading-snug">{ch.label}</span>
                <ChevronRight className="w-4 h-4 text-white/55 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
