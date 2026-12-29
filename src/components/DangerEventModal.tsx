import React from 'react';
import type { PendingDangerEvent } from '../game/dangerAndThreatSystem';
import {
  GameCard,
  GameChoiceRow,
  GameModalShell,
  type GamePillTone,
} from './shared/GameModalUI';

interface DangerEventModalProps {
  event: PendingDangerEvent;
  onChoose: (choiceId: string) => void;
  onClose?: () => void;
}

function getChoiceEmoji(choiceId: string): string {
  switch (choiceId) {
    case 'hire_bg':
    case 'bodyguard':
      return '🕶️';
    case 'move_secure':
      return '🏠';
    case 'report_saps':
      return '👮';
    case 'firearm_licence':
      return '🔫';
    case 'pay_protection':
    case 'negotiate':
      return '💸';
    case 'lay_low':
      return '🤫';
    case 'stay_alert':
      return '🛡️';
    case 'run':
      return '🏃';
    case 'fight_back':
      return '👊';
    case 'freeze':
      return '🥶';
    case 'ignore':
      return '🤷';
    default:
      return '⚠️';
  }
}

function getRiskPillTone(tag: string): GamePillTone {
  if (tag === 'Safe') return 'green';
  if (tag === 'Low Risk') return 'yellow';
  if (tag === 'Moderate Risk') return 'orange';
  return 'red';
}

export const DangerEventModal: React.FC<DangerEventModalProps> = ({
  event,
  onChoose,
  onClose,
}) => {
  const isAttack = event.kind === 'attack';
  const isWarning = event.kind === 'warning';

  const headerBadge = `⚠️ ${
    isAttack
      ? 'ACTIVE ATTACK'
      : isWarning
      ? `WARNING SIGN · STAGE ${event.stage ?? 1}/2`
      : 'DANGER INCIDENT'
  } · ${event.severity.toUpperCase()}`;

  return (
    <GameModalShell
      ariaLabel={event.title}
      badgeText={headerBadge}
      badgeTone="red"
      title={event.title}
      onClose={onClose}
      closeLabel="Minimize Danger Modal"
    >
      {/* Narrative Description Card — thin red left accent only, no flat red background */}
      <GameCard accent="red" className="space-y-2">
        <p className="text-[14px] text-[#C7CDD6] leading-[1.5] whitespace-normal break-words">
          {event.description}
        </p>
        {event.enemyName && event.enemyName !== 'Unknown' && (
          <div className="flex items-center gap-2 pt-1 text-[13px]">
            <span className="w-6 h-6 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/35 flex items-center justify-center text-[12px] shrink-0">
              🎯
            </span>
            <span className="text-[#9AA3B2]">
              Suspect / Threat:{' '}
              <span className="font-semibold text-white">{event.enemyName}</span>
            </span>
          </div>
        )}
      </GameCard>

      {/* Section Title matching Football modal */}
      <div className="mt-1 text-[16px] font-bold text-white leading-[1.35]">
        Choose Your Response
      </div>

      {/* Choice Rows matching Activities / Football card style */}
      <div className="flex flex-col gap-3">
        {event.choices.map((c) => {
          const disabled = Boolean(c.disabledReason);
          return (
            <GameChoiceRow
              key={c.id}
              icon={getChoiceEmoji(c.id)}
              title={c.label}
              subtitle={c.disabledReason ? c.disabledReason : c.description}
              pillText={c.riskTag}
              pillTone={disabled ? 'neutral' : getRiskPillTone(c.riskTag)}
              disabled={disabled}
              onClick={() => onChoose(c.id)}
            />
          );
        })}
      </div>
    </GameModalShell>
  );
};
