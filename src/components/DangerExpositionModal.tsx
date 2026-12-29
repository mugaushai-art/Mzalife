import React from 'react';
import type { DangerExpositionSession } from '../game/dangerExpositionEngine';
import {
  GameCard,
  GameChoiceRow,
  GameModalShell,
  GamePill,
  type GamePillTone,
} from './shared/GameModalUI';

interface DangerExpositionModalProps {
  session: DangerExpositionSession;
  onSelectStepChoice: (choiceId: string) => void;
  onFinishToLog: () => void;
}

function getToneForRisk(tag: string): GamePillTone {
  if (tag === 'Safe') return 'green';
  if (tag === 'Balanced') return 'yellow';
  if (tag === 'Bold') return 'orange';
  return 'red';
}

export const DangerExpositionModal: React.FC<DangerExpositionModalProps> = ({
  session,
  onSelectStepChoice,
  onFinishToLog,
}) => {
  const view = session.currentView;
  const isEscalated = Boolean(view.isConclusion && view.threatStillActive);

  return (
    <GameModalShell
      ariaLabel={view.headline}
      badgeText={view.badgeText}
      badgeTone={view.isConclusion ? (isEscalated ? 'red' : 'green') : 'red'}
      title={view.headline}
      subtitle={view.timeStamp}
      zIndexClass="z-[75]"
    >
      {/* Main Narrative Card */}
      <GameCard accent={view.isConclusion ? (isEscalated ? 'red' : 'green') : 'red'} className="space-y-3 shrink-0">
        <p className="text-[14px] text-[#E5E7EB] leading-[1.55] whitespace-normal break-words">
          {view.narrative}
        </p>

        {view.cliffhanger && (
          <div className="pt-2 border-t border-[#2A2E38] text-[13px] italic text-[#FDE047] leading-[1.45]">
            {view.cliffhanger}
          </div>
        )}

        {view.culpritReveal && (
          <div className="pt-2 border-t border-[#2A2E38] text-[13px] font-semibold text-white">
            🕵️ {view.culpritReveal}
          </div>
        )}
      </GameCard>

      {/* Conclusion Chips */}
      {view.isConclusion && view.chips && view.chips.length > 0 && (
        <div className="flex flex-wrap gap-2 shrink-0">
          {view.chips.map((ch, idx) => (
            <GamePill key={`${ch.label}_${idx}`} tone={ch.positive ? 'green' : 'red'}>
              {ch.label}
            </GamePill>
          ))}
        </div>
      )}

      {/* Step Choices or Finish Button */}
      {view.isConclusion ? (
        <button
          type="button"
          onClick={onFinishToLog}
          className="relative w-full shrink-0 min-h-[48px] rounded-[14px] bg-[#1F232E] hover:bg-[#2A3040] border border-[#3B82F6]/50 text-white text-[15px] font-bold transition-colors"
        >
          Return to Life Log
        </button>
      ) : (
        <>
          <div className="mt-1 text-[15px] font-bold text-white leading-[1.35] shrink-0">
            What do you do next?
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            {view.choices.map((c) => (
              <GameChoiceRow
                key={c.id}
                icon={c.emoji}
                title={c.label}
                subtitle={c.subtitle}
                pillText={c.riskTag}
                pillTone={getToneForRisk(c.riskTag)}
                onClick={() => onSelectStepChoice(c.id)}
              />
            ))}
          </div>
        </>
      )}
    </GameModalShell>
  );
};
