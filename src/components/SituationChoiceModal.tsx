import React, { useEffect, useState } from 'react';
import {
  EffectBadge,
  getSituationPresentation,
  LogItem,
  SituationCharacter,
} from '../game/mylife';
import { EventCardModal, type EventCardTheme } from './shared/EventCardModal';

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

function resolveCategoryAndTheme(rawText: string, hasFriend: boolean): {
  category: string;
  theme: EventCardTheme;
  fallbackEmoji: string;
} {
  if (hasFriend) return { category: 'SOCIAL · FRIEND', theme: 'family', fallbackEmoji: '🤝' };
  if (/prison|cell|warder|inmate|parole|psl_/i.test(rawText)) {
    return { category: 'PRISON · INCIDENT', theme: 'danger', fallbackEmoji: '🔒' };
  }
  if (/dad|baba|father|mama|mom|mother|call/i.test(rawText) && /call|phone|ring|buzz/i.test(rawText)) {
    return { category: 'FAMILY · CALL', theme: 'family', fallbackEmoji: '📞' };
  }
  if (/parent|mom|dad|mama|baba|family|sibling|sister|brother|gogo/i.test(rawText)) {
    return { category: 'FAMILY · LIFE', theme: 'family', fallbackEmoji: '👨‍👩‍👧' };
  }
  if (/date|dating|partner|love|kiss|romance|flirt|wife|husband|lobola/i.test(rawText)) {
    return { category: 'ROMANCE · LIFE', theme: 'romance', fallbackEmoji: '❤️' };
  }
  if (/money|cash|loan|debt|invest|bank|scam|tax|sars|bonus|rent/i.test(rawText)) {
    return { category: 'MONEY · DECISION', theme: 'money', fallbackEmoji: '💰' };
  }
  if (/school|study|grade|exam|teacher|principal|university|class/i.test(rawText)) {
    return { category: 'SCHOOL · LIFE', theme: 'work', fallbackEmoji: '🎒' };
  }
  if (/music|song|studio|gig|album|label|producer|amapiano/i.test(rawText)) {
    return { category: 'MUSIC · CAREER', theme: 'music', fallbackEmoji: '🎵' };
  }
  if (/race|car|drive|license|hijack|traffic/i.test(rawText)) {
    return { category: 'DRIVING · INCIDENT', theme: 'money', fallbackEmoji: '🚗' };
  }
  if (/job|work|boss|career|salary|client|vip|office|hr/i.test(rawText)) {
    return { category: 'WORK · EVENT', theme: 'work', fallbackEmoji: '💼' };
  }
  return { category: 'LIFE · EVENT', theme: 'neutral', fallbackEmoji: '✨' };
}

/**
 * Unified locked EventCardModal for ALL Life Events (Dad/Mama calls, VIP Client,
 * Career, School, Family, Friend, Driving, Prison, and Outcomes).
 * No white modal, no Choose pill, no circular icons, no Surprise me button.
 */
export const SituationChoiceModal: React.FC<SituationChoiceModalProps> = ({
  entry,
  resolvedOutcome,
  onSelectChoice,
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
    }, 80);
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
      <EventCardModal
        emoji={resolvedOutcome.emoji ?? (hasNeg ? '⚠️' : '✅')}
        category="LIFE · OUTCOME"
        title={resolvedOutcome.title ?? 'Result'}
        story={resolvedOutcome.text}
        theme={hasNeg ? 'emergency' : 'family'}
        choices={[{ id: '__ok__', label: 'Continue', disabled: closing }]}
        onChoose={handleDismiss}
      >
        {effects.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {effects.map((eff, idx) => (
              <span
                key={`${eff.label}_${idx}`}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                  eff.positive
                    ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                    : 'bg-rose-500/15 border-rose-400/40 text-rose-300'
                }`}
              >
                {eff.label}
              </span>
            ))}
          </div>
        )}
      </EventCardModal>
    );
  }

  const pending = entry?.pendingChoice;
  if (!entry || !pending) return null;

  const { emoji, title, storyText } = getSituationPresentation(entry);
  const friend = pending.friendCandidate;
  const catMeta = resolveCategoryAndTheme(`${pending.eventKey ?? ''} ${title} ${storyText}`, Boolean(friend));

  return (
    <EventCardModal
      emoji={emoji || catMeta.fallbackEmoji}
      category={catMeta.category}
      title={title}
      story={storyText}
      theme={catMeta.theme}
      choices={pending.choices.slice(0, 4).map((c) => {
        const riskBits: string[] = [];
        if (c.deathRisk) riskBits.push(`${c.deathRisk}% Death risk`);
        if (c.jailRisk) riskBits.push(`${c.jailRisk}% Jail risk`);
        return {
          id: c.id,
          label: c.label,
          subtitle: riskBits.length > 0 ? riskBits.join(' · ') : undefined,
          disabled: closing,
        };
      })}
      onChoose={(cid) => onSelectChoice(entry.id, cid)}
    >
      {friend && (
        <div className="rounded-[12px] bg-black/30 border border-white/10 p-3 space-y-1.5 text-[12px]">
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
              <div className="flex-1 h-[8px] rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    bar.val >= 60 ? 'bg-emerald-400' : bar.val >= 30 ? 'bg-amber-400' : 'bg-rose-400'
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
    </EventCardModal>
  );
};
