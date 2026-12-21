import React, { useEffect, useState } from 'react';
import { Dices, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import {
  EffectBadge,
  getCharacterVoiceLine,
  getMoodEmoji,
  getPersonEmoji,
  getSituationPresentation,
  LogItem,
  normalizeCharacterMood,
  resolveCharacterProfile,
  SituationCharacter,
} from '../game/mylife';
import { CharacterPortrait } from './CharacterPortrait';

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

const PERSONALITY_BADGE_TONE: Record<SituationCharacter['personality'], string> = {
  Feminist: 'bg-[#A855F7]/20 text-[#E9D5FF] border-[#C084FC]/35',
  Smart: 'bg-[#3B82F6]/20 text-[#BFDBFE] border-[#60A5FA]/35',
  Foolish: 'bg-[#F59E0B]/20 text-[#FDE68A] border-[#FBBF24]/35',
  Normal: 'bg-white/10 text-white/85 border-white/20',
  Kind: 'bg-[#22C55E]/20 text-[#BBF7D0] border-[#4ADE80]/35',
  Aggressive: 'bg-[#EF4444]/20 text-[#FECACA] border-[#F87171]/35',
  Popular: 'bg-[#EC4899]/20 text-[#FBCFE8] border-[#F472B6]/35',
  Shy: 'bg-[#06B6D4]/20 text-[#A5F3FC] border-[#22D3EE]/35',
  Funny: 'bg-[#F59E0B]/20 text-[#FDE68A] border-[#FBBF24]/35',
  'Street Smart': 'bg-[#FACC15]/20 text-[#FEF08A] border-[#FACC15]/35',
  Religious: 'bg-[#10B981]/20 text-[#A7F3D0] border-[#34D399]/35',
};

const CharacterHeader: React.FC<{ character: SituationCharacter }> = ({ character }) => {
  const profile = resolveCharacterProfile(character.name, character.personality);
  const mood = normalizeCharacterMood(character.mood ?? profile.defaultMood);
  const moodEmoji = getMoodEmoji(mood);
  const immutableTraits = character.traitsLabel ?? profile.immutableTraits;
  const quote = character.speechLine ?? getCharacterVoiceLine(character.name, character.personality, mood);
  const happinessScore =
    mood === 'Happy' ? 88 : mood === 'Angry' ? 14 : mood === 'Sad' ? 28 : mood === 'Stressed' ? 40 : 72;

  return (
    <div className="w-full rounded-[18px] bg-white/[0.06] border-[0.5px] border-white/15 px-3 py-2.5 text-left space-y-1.5">
      <div className="flex items-center gap-3">
        <div className="rounded-full overflow-hidden shrink-0 ring-1 ring-white/25">
          <CharacterPortrait
            appearance={character.appearance}
            age={character.age}
            gender={character.gender}
            happiness={happinessScore}
            size="sm"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-bold text-white truncate">
              {getPersonEmoji(character.race, character.gender, character.appearance?.skinTone)}{' '}
              {character.name} - {character.personality} | Mood: {moodEmoji} {mood}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 mt-0.5">
            <span className="text-[10.5px] text-white/65 truncate">
              {immutableTraits} · Age {character.age}
            </span>
            <span
              className={`shrink-0 rounded-md border-[0.5px] px-1.5 py-0.5 text-[9.5px] font-semibold ${
                PERSONALITY_BADGE_TONE[character.personality]
              }`}
            >
              {character.personality}
            </span>
          </div>
        </div>
      </div>
      <div className="text-[11px] italic text-white/80 border-t border-white/10 pt-1 leading-snug">
        &ldquo;{quote}&rdquo;
      </div>
    </div>
  );
};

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
    }, 175);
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
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={resolvedOutcome.title ?? 'Outcome'}
        onClick={handleDismiss}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-[88%] max-w-[340px] max-h-[60dvh] rounded-[12px] bg-white text-[#111827] shadow-2xl overflow-hidden flex flex-col ${
            closing ? 'animate-choice-pop-out' : 'animate-choice-slide-up'
          }`}
        >
          {/* Dark Navy Header */}
          <div className="bg-[#0A1931] px-2.5 py-1.5 flex items-center justify-between text-white shrink-0">
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close"
              className="w-5 h-5 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white"
            >
              <X className="w-3 h-3 stroke-[2.75]" />
            </button>
            <span className="text-[11px] font-bold uppercase tracking-wider text-white">Life Event</span>
            <span className="w-5" />
          </div>

          <div className="p-3 overflow-y-auto flex flex-col items-center text-center gap-2 bg-white text-[#000000]">
            <h3 className="text-[15px] font-bold text-[#000000] leading-tight">
              {resolvedOutcome.emoji ? `${resolvedOutcome.emoji} ` : ''}
              {resolvedOutcome.title ?? 'Result'}
            </h3>

            <p className="text-[13px] text-[#000000] leading-[1.35]">
              {resolvedOutcome.text}
            </p>

            {effects.length > 0 && (
              <div className="w-full flex flex-wrap items-center justify-center gap-1">
                {effects.map((eff) => (
                  <span
                    key={eff.label}
                    className={`rounded px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums border ${
                      eff.positive
                        ? 'bg-emerald-50 text-[#16A34A] border-emerald-200'
                        : 'bg-red-50 text-[#DC2626] border-red-200'
                    }`}
                  >
                    {eff.label}
                  </span>
                ))}
              </div>
            )}

            <button
              type="button"
              disabled={closing}
              onClick={handleDismiss}
              className="w-full h-[40px] rounded-[8px] bg-[#22C55E] hover:bg-[#16A34A] px-3 text-[13px] font-bold text-white transition-all active:scale-[0.98]"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    );
  }

  const pending = entry?.pendingChoice;
  if (!entry || !pending) return null;

  const { emoji, title, storyText } = getSituationPresentation(entry);
  const friend = pending.friendCandidate;
  const rawCat = pending.eventKey ?? '';
  const categoryLabel = friend
    ? 'Friend'
    : /school|study|grade|exam|teacher/i.test(rawCat + ' ' + title)
    ? 'School'
    : /parent|mom|dad|family|sibling/i.test(rawCat + ' ' + title)
    ? 'Family'
    : /race|car|drive|license/i.test(rawCat + ' ' + title)
    ? 'Driving'
    : 'Life Event';

  const handleSurpriseMe = () => {
    if (!pending.choices.length) return;
    const randomChoice = pending.choices[Math.floor(Math.random() * pending.choices.length)];
    onSelectChoice(entry.id, randomChoice.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60"
    >
      <div
        className={`relative w-[88%] max-w-[340px] max-h-[60dvh] rounded-[12px] bg-white text-[#111827] shadow-2xl overflow-hidden flex flex-col ${
          closing ? 'animate-choice-pop-out' : 'animate-choice-slide-up'
        }`}
      >
        {/* Dark Navy Header */}
        <div className="bg-[#0A1931] px-2.5 py-1.5 flex items-center justify-between text-white shrink-0">
          {onDismissPending ? (
            <button
              type="button"
              onClick={() => onDismissPending(entry.id)}
              aria-label="Close Pop-up"
              className="w-5 h-5 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white"
            >
              <X className="w-3 h-3 stroke-[2.75]" />
            </button>
          ) : (
            <span className="w-5" />
          )}
          <span className="text-[11px] font-bold uppercase tracking-wider text-white">{categoryLabel}</span>
          <span className="w-5" />
        </div>

        <div className="p-3 overflow-y-auto flex flex-col items-center text-center gap-2 bg-white text-[#000000]">
          <h3 className="text-[15px] font-bold text-[#000000] leading-tight">
            {emoji ? `${emoji} ` : ''}
            {title}
          </h3>

          <p className="text-[13px] text-[#000000] leading-[1.35]">
            {storyText}
          </p>

          {/* Compact Friend Stats */}
          {friend && (
            <div className="w-full rounded-[8px] bg-slate-50 border border-[#E5E7EB] p-2 text-left space-y-1 text-[11px]">
              <div className="flex items-center justify-between font-bold text-[#000000]">
                <span>{friend.name}</span>
                <span className="text-slate-500 font-medium">
                  {friend.gender} · {friend.age}y
                </span>
              </div>
              {[
                { label: 'Looks', val: friend.looks },
                { label: 'Smarts', val: friend.smarts },
                { label: 'Craziness', val: friend.craziness },
              ].map((bar) => (
                <div key={bar.label} className="flex items-center gap-2 text-[10.5px]">
                  <span className="w-14 text-slate-600 font-semibold shrink-0">{bar.label}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-[#374151] overflow-hidden">
                    <div className="h-full rounded-full bg-[#22C55E]" style={{ width: `${bar.val}%` }} />
                  </div>
                  <span className="w-7 text-right font-mono font-bold text-[#000000] tabular-nums">
                    {bar.val}%
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Stacked dark navy / green primary buttons & grey secondary */}
          <div className="w-full flex flex-col gap-2">
            {pending.choices.map((c, idx) => {
              const hasHighRisk = Boolean(c.deathRisk && c.deathRisk >= 15);
              const isSecondary =
                !hasHighRisk && pending.choices.length > 1 && idx === pending.choices.length - 1;
              const isPrimaryGreen = !hasHighRisk && idx === 0;
              return (
                <button
                  key={c.id}
                  type="button"
                  disabled={closing}
                  onClick={() => onSelectChoice(entry.id, c.id)}
                  className={`w-full min-h-[40px] rounded-[8px] px-3 py-1.5 text-[13px] font-bold transition-all active:scale-[0.98] flex flex-col items-center justify-center leading-tight ${
                    hasHighRisk
                      ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
                      : isPrimaryGreen
                      ? 'bg-[#22C55E] hover:bg-[#16A34A] text-white'
                      : isSecondary
                      ? 'bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827]'
                      : 'bg-[#0A1931] hover:bg-[#0F2340] text-white'
                  }`}
                >
                  <span>{c.label}</span>
                  {(c.deathRisk || c.jailRisk) && (
                    <span className={`text-[9.5px] font-semibold leading-none mt-0.5 ${isSecondary ? 'text-[#374151]' : 'text-white/90'}`}>
                      {c.deathRisk ? `⚠️ ${c.deathRisk}% Death` : ''}
                      {c.deathRisk && c.jailRisk ? ' · ' : ''}
                      {c.jailRisk ? `🚓 ${c.jailRisk}% Jail` : ''}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Small grey "Surprise me!" 11px */}
          <button
            type="button"
            onClick={handleSurpriseMe}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-700"
          >
            <Dices className="w-3.5 h-3.5" />
            <span>Surprise me!</span>
          </button>
        </div>
      </div>
    </div>
  );
};


