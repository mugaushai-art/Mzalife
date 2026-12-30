import React from 'react';
import type { DangerExpositionSession } from '../game/dangerExpositionEngine';
import { EventCardModal } from './shared/EventCardModal';

interface DangerExpositionModalProps {
  session: DangerExpositionSession;
  onSelectStepChoice: (choiceId: string) => void;
  onFinishToLog: () => void;
}

export const DangerExpositionModal: React.FC<DangerExpositionModalProps> = ({
  session,
  onSelectStepChoice,
  onFinishToLog,
}) => {
  const view = session.currentView;
  const isEscalated = Boolean(view.isConclusion && view.threatStillActive);
  const story = [
    view.narrative,
    view.cliffhanger ? view.cliffhanger : '',
    view.culpritReveal ? `🕵️ ${view.culpritReveal}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <EventCardModal
      emoji={view.isConclusion ? (isEscalated ? '🚨' : '🛡️') : '⚠️'}
      category={`DANGER · ${view.timeStamp.toUpperCase()}`}
      title={view.headline}
      story={story}
      theme={view.isConclusion && !isEscalated ? 'family' : 'danger'}
      stepCurrent={view.stepNumber}
      stepTotal={view.totalSteps}
      choices={
        view.isConclusion
          ? [{ id: '__finish__', label: 'Return to Life Log', subtitle: 'Save full aftermath to your timeline' }]
          : view.choices.map((c) => ({
              id: c.id,
              label: `${c.emoji} ${c.label}`,
              subtitle: c.subtitle,
            }))
      }
      onChoose={(cid) => {
        if (view.isConclusion) {
          onFinishToLog();
        } else {
          onSelectStepChoice(cid);
        }
      }}
    >
      {view.isConclusion && view.chips && view.chips.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          {view.chips.map((ch, idx) => (
            <span
              key={`${ch.label}_${idx}`}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                ch.positive
                  ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                  : 'bg-rose-500/15 border-rose-400/40 text-rose-300'
              }`}
            >
              {ch.label}
            </span>
          ))}
        </div>
      )}
    </EventCardModal>
  );
};
