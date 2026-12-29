import React, { useEffect, useState } from 'react';
import { Dices } from 'lucide-react';
import {
  EffectBadge,
  getSituationPresentation,
  LogItem,
  SituationCharacter,
} from '../game/mylife';
import {
  GameCard,
  GameChoiceRow,
  GameModalShell,
  GamePill,
  type GamePillTone,
} from './shared/GameModalUI';

export interface ResolvedSituationOutcome {
  text: string;
  emoji?: string;
  title?: string;
  effects?: EffectBadge[];
  character?: SituationCharacter;
}

interface SituationChoiceModalProps {
  entry: LogItem | null;
  resolvedOutcome?: ResolvedSituationOutcome | null;
  onSelectChoice: (logId: string, choiceId: string) => void;
  onDismissPending?: (logId: string) => void;
  onDismissResolved?: () => void;
}

function getChoiceIcon(label: string, hasHighRisk: boolean): string {
  const low = label.toLowerCase();
  if (hasHighRisk) return '⚠️';
  if (/call|phone|text|message|whatsapp/.test(low)) return '📱';
  if (/run|walk away|leave|ignore|decline|skip|refuse/.test(low)) return '🚪';
  if (/pay|buy|spend|accept|offer|money|tip|bribe/.test(low)) return '💸';
  if (/police|report|saps|court|lawyer/.test(low)) return '👮';
  if (/help|support|talk|honest|apolog|truth|kind/.test(low)) return '🤝';
  if (/fight|hit|argue|confront|shout|attack/.test(low)) return '🔥';
  if (/flirt|date|kiss|love|hug/.test(low)) return '❤️';
  if (/study|work|practice|focus|train/.test(low)) return '💪';
  return '🎯';
}

function getCategoryAccent(categoryLabel: string): {
  accent: 'red' | 'green' | 'amber' | 'blue';
  tone: GamePillTone;
  emoji: string;
} {
  switch (categoryLabel) {
    case 'Prison':
      return { accent: 'red', tone: 'red', emoji: '🔒' };
    case 'Career':
      return { accent: 'blue', tone: 'neutral', emoji: '💼' };
    case 'School':
      return { accent: 'blue', tone: 'neutral', emoji: '🎒' };
    case 'Family':
      return { accent: 'green', tone: 'green', emoji: '👨‍👩‍👧' };
    case 'Friend':
      return { accent: 'amber', tone: 'yellow', emoji: '🤝' };
    case 'Driving':
      return { accent: 'amber', tone: 'orange', emoji: '🚗' };
    default:
      return { accent: 'blue', tone: 'neutral', emoji: '🎯' };
  }
}

/**
 * Unified dark EventSceneModal for ALL Life Events (VIP Client, Career, School,
 * Family, Friend, Driving, Prison, and Outcomes). Identical visual style to
 * DangerEventModal — dark #0F1115 card, pill badge, grey story card, emoji choice rows.
 */
export const SituationChoiceModal: React.FC<SituationChoiceModalProps> = ({
  entry,
  resolvedOutcome,
  onSelectChoice,
  onDismissPending,
  onDismissResolved,
}) => {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    setClosing(false);
  }, [entry?.id, resolvedOutcome?.text]);

  const handleDismiss = () => {
    if (closing || !onDismissResolved) return;
    setClosing(true);
    window.setTimeout(() => {
      onDismissResolved();
    }, 100);
  };

  useEffect(() => {
    if (!resolvedOutcome) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape' || e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        handleDismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (resolvedOutcome) {
    const effects = resolvedOutcome.effects ?? [];
    const hasNeg = effects.some((e) => !e.positive);
    return (
      <GameModalShell
        ariaLabel={resolvedOutcome.title ?? 'Outcome'}
        badgeText={`${resolvedOutcome.emoji ?? '✅'} OUTCOME`}
        badgeTone={hasNeg ? 'yellow' : 'green'}
        title={resolvedOutcome.title ?? 'Result'}
        onClose={onDismissResolved ? handleDismiss : undefined}
        closeLabel="Close outcome"
        zIndexClass="z-[72]"
      >
        <GameCard accent={hasNeg ? 'amber' : 'green'} className="space-y-3 shrink-0">
          <p className="text-[14px] text-[#E5E7EB] leading-[1.55] whitespace-normal break-words">
            {resolvedOutcome.text}
          </p>
        </GameCard>

        {effects.length > 0 && (
          <div className="flex flex-wrap gap-2 shrink-0">
            {effects.map((eff, idx) => (
              <GamePill key={`${eff.label}_${idx}`} tone={eff.positive ? 'green' : 'red'}>
                {eff.label}
              </GamePill>
            ))}
          </div>
        )}

        <button
          type="button"
          disabled={closing}
          onClick={handleDismiss}
          className="relative w-full shrink-0 min-h-[48px] rounded-[14px] bg-[#1F232E] hover:bg-[#2A3040] border border-[#2A2E38] text-white text-[15px] font-bold transition-colors mt-1"
        >
          OK
        </button>
      </GameModalShell>
    );
  }

  const pending = entry?.pendingChoice;
  if (!entry || !pending) return null;

  const { emoji, title, storyText } = getSituationPresentation(entry);
  const friend = pending.friendCandidate;
  const rawCat = pending.eventKey ?? '';
  const categoryLabel = friend
    ? 'Friend'
    : /prison|cell|warder|inmate|parole|psl_/i.test(rawCat + ' ' + title)
    ? 'Prison'
    : /school|study|grade|exam|teacher/i.test(rawCat + ' ' + title)
    ? 'School'
    : /parent|mom|dad|family|sibling/i.test(rawCat + ' ' + title)
    ? 'Family'
    : /race|car|drive|license/i.test(rawCat + ' ' + title)
    ? 'Driving'
    : /job|work|boss|career|salary|client|vip/i.test(rawCat + ' ' + title)
    ? 'Career'
    : 'Life Event';

  const catStyle = getCategoryAccent(categoryLabel);

  const handleSurpriseMe = () => {
    if (!pending.choices.length) return;
    const randomChoice = pending.choices[Math.floor(Math.random() * pending.choices.length)];
    onSelectChoice(entry.id, randomChoice.id);
  };

  return (
    <GameModalShell
      ariaLabel={title}
      badgeText={`${emoji || catStyle.emoji} ${categoryLabel.toUpperCase()}`}
      badgeTone={catStyle.tone}
      title={title}
      onClose={onDismissPending ? () => onDismissPending(entry.id) : undefined}
      closeLabel="Close Event"
      zIndexClass="z-[72]"
    >
      {/* Unified Dark Story Card */}
      <GameCard accent={catStyle.accent} className="space-y-3 shrink-0">
        <p className="text-[14px] text-[#C7CDD6] leading-[1.55] whitespace-normal break-words">
          {storyText}
        </p>

        {friend && (
          <div className="pt-2 border-t border-[#2A2E38] space-y-1.5 text-[12px]">
            <div className="flex items-center justify-between font-bold text-white">
              <span>{friend.name}</span>
              <span className="text-[#9AA3B2] font-medium text-[11px]">
                {friend.gender} · {friend.age}y
              </span>
            </div>
            {[
              { label: 'Looks', val: friend.looks },
              { label: 'Smarts', val: friend.smarts },
              { label: 'Craziness', val: friend.craziness },
            ].map((bar) => (
              <div key={bar.label} className="flex items-center gap-2 text-[11.5px]">
                <span className="w-16 text-[#C7CDD6] font-semibold shrink-0">{bar.label}</span>
                <div className="flex-1 h-[10px] rounded-full bg-[#0F1115] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      bar.val >= 60 ? 'bg-[#22C55E]' : bar.val >= 30 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'
                    }`}
                    style={{ width: `${bar.val}%` }}
                  />
                </div>
                <span className="w-9 text-right font-bold text-white tabular-nums shrink-0">
                  {bar.val}%
                </span>
              </div>
            ))}
          </div>
        )}
      </GameCard>

      {/* Section Title */}
      <div className="mt-1 text-[16px] font-bold text-white leading-[1.35] shrink-0">
        Choose Your Response
      </div>

      {/* Unified Dark Choice Rows */}
      <div className="flex flex-col gap-3 shrink-0">
        {pending.choices.map((c) => {
          const hasHighRisk = Boolean(c.deathRisk && c.deathRisk >= 15);
          const hasAnyRisk = Boolean(c.deathRisk || c.jailRisk);
          const riskPill = c.deathRisk
            ? `${c.deathRisk}% Death`
            : c.jailRisk
            ? `${c.jailRisk}% Jail`
            : 'Choose';
          const riskTone: GamePillTone = hasHighRisk
            ? 'red'
            : hasAnyRisk
            ? 'orange'
            : 'neutral';

          return (
            <GameChoiceRow
              key={c.id}
              icon={getChoiceIcon(c.label, hasHighRisk)}
              title={c.label}
              subtitle={hasAnyRisk ? 'Proceed carefully — carries real risk.' : undefined}
              pillText={riskPill}
              pillTone={riskTone}
              disabled={closing}
              onClick={() => onSelectChoice(entry.id, c.id)}
            />
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleSurpriseMe}
        className="relative w-full shrink-0 mt-1 py-3 rounded-[14px] bg-[#14171E] hover:bg-[#1F232E] border border-[#2A2E38] inline-flex items-center justify-center gap-2 text-[13px] font-semibold text-[#9AA3B2] hover:text-white transition-colors"
      >
        <Dices className="w-4 h-4" />
        <span>Surprise me</span>
      </button>
    </GameModalShell>
  );
};
