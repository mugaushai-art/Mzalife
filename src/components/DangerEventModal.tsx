import React from 'react';
import type { PendingDangerEvent } from '../game/dangerAndThreatSystem';
import { EventCardModal } from './shared/EventCardModal';

interface DangerEventModalProps {
  event: PendingDangerEvent;
  onChoose: (choiceId: string) => void;
  onClose?: () => void;
}

export const DangerEventModal: React.FC<DangerEventModalProps> = ({
  event,
  onChoose,
  onClose,
}) => {
  const isAttack = event.kind === 'attack';
  const isWarning = event.kind === 'warning';

  const category = isAttack
    ? `DANGER · ACTIVE ATTACK · ${event.severity.toUpperCase()}`
    : isWarning
    ? `DANGER · THREAT · ${event.severity.toUpperCase()}`
    : `DANGER · INCIDENT · ${event.severity.toUpperCase()}`;

  const story =
    event.enemyName && event.enemyName !== 'Unknown'
      ? `${event.description} (Suspect: ${event.enemyName})`
      : event.description;

  return (
    <EventCardModal
      emoji={isAttack ? '🚨' : '⚠️'}
      category={category}
      title={event.title}
      story={story}
      theme="danger"
      stepCurrent={isWarning ? event.stage ?? 1 : undefined}
      stepTotal={isWarning ? 2 : undefined}
      onClose={isAttack ? undefined : onClose}
      choices={event.choices.map((c) => ({
        id: c.id,
        label: c.label,
        subtitle: c.disabledReason ? c.disabledReason : `${c.description} · ${c.riskTag}`,
        disabled: Boolean(c.disabledReason),
      }))}
      onChoose={onChoose}
    />
  );
};
