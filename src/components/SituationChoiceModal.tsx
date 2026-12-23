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
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-[90%] max-w-[360px] max-h-[82dvh] rounded-[20px] bg-[#FAF9F6] text-[#4A0A0E] border-[3px] border-[#8E9298] shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col pt-5 pb-5 ${
            closing ? 'animate-choice-pop-out' : 'animate-choice-slide-up'
          }`}
        >
          {/* Inset grey brick-gradient category strip */}
          <div className="bitlife-banner h-[40px] w-full px-4 flex items-center justify-end shrink-0">
            <span className="text-[18px] font-bold italic text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
              Life Event
            </span>
          </div>

          <div className="px-6 pt-5 overflow-y-auto flex flex-col items-center text-center gap-3.5">
            <h3 className="text-[22px] font-extrabold text-[#4A0A0E] leading-tight">
              {resolvedOutcome.emoji ? `${resolvedOutcome.emoji} ` : ''}
              {resolvedOutcome.title ?? 'Result'}
            </h3>

            <p className="text-[16px] text-[#4A0A0E] leading-[1.45]">
              {resolvedOutcome.text}
            </p>

            {effects.length > 0 && (
              <div className="w-full flex flex-wrap items-center justify-center gap-1.5">
                {effects.map((eff) => (
                  <span
                    key={eff.label}
                    className={`rounded-[4px] px-2 py-0.5 text-[12px] font-bold tabular-nums border ${
                      eff.positive
                        ? 'bg-[#EAF6E6] text-[#2E7D20] border-[#B6DFAA]'
                        : 'bg-[#FDECEC] text-[#C62828] border-[#F2B8B5]'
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
              className="bitlife-choice-btn w-full min-h-[46px] px-4 py-2.5 text-[16px] font-medium mt-1"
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
    : /prison|cell|warder|inmate|parole|psl_/i.test(rawCat + ' ' + title)
    ? 'Prison'
    : /school|study|grade|exam|teacher/i.test(rawCat + ' ' + title)
    ? 'School'
    : /parent|mom|dad|family|sibling/i.test(rawCat + ' ' + title)
    ? 'Family'
    : /race|car|drive|license/i.test(rawCat + ' ' + title)
    ? 'Driving'
    : /job|work|boss|career|salary/i.test(rawCat + ' ' + title)
    ? 'Career'
    : 'Life Event';

  const getBarFill = (val: number) =>
    val >= 60 ? 'bg-[#4EA336]' : val >= 30 ? 'bg-[#E59A1E]' : 'bg-[#D93829]';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
    >
      <div
        className={`relative w-[90%] max-w-[360px] max-h-[84dvh] rounded-[20px] bg-[#FAF9F6] text-[#4A0A0E] border-[3px] border-[#8E9298] shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col pt-5 pb-5 ${
          closing ? 'animate-choice-pop-out' : 'animate-choice-slide-up'
        }`}
      >
        {/* Inset grey brick-gradient category strip */}
        <div className="bitlife-banner h-[40px] w-full px-4 flex items-center justify-between shrink-0">
          {onDismissPending ? (
            <button
              type="button"
              onClick={() => onDismissPending(entry.id)}
              aria-label="Close Pop-up"
              className="w-6 h-6 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center text-[#4A0A0E]"
            >
              <X className="w-3.5 h-3.5 stroke-[2.75]" />
            </button>
          ) : (
            <span className="w-6" />
          )}
          <span className="text-[18px] font-bold italic text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
            {categoryLabel}
          </span>
        </div>

        <div className="px-6 pt-5 overflow-y-auto flex flex-col items-center text-center gap-3.5">
          <h3 className="text-[22px] font-extrabold text-[#4A0A0E] leading-tight">
            {emoji ? `${emoji} ` : ''}
            {title}
          </h3>

          <p className="text-[16px] text-[#4A0A0E] leading-[1.45]">
            {storyText}
          </p>

          <div className="text-[16px] text-[#4A0A0E] font-medium">
            What will you do?
          </div>

          {/* Flat rectangular stat bars matching screenshot style */}
          {friend && (
            <div className="w-full rounded-[8px] bg-white border border-[#D4D8DE] p-2.5 text-left space-y-1.5 text-[12px]">
              <div className="flex items-center justify-between font-bold text-[#4A0A0E]">
                <span>{friend.name}</span>
                <span className="text-slate-600 font-medium text-[11px]">
                  {friend.gender} · {friend.age}y
                </span>
              </div>
              {[
                { label: 'Looks', val: friend.looks },
                { label: 'Smarts', val: friend.smarts },
                { label: 'Craziness', val: friend.craziness },
              ].map((bar) => (
                <div key={bar.label} className="flex items-center gap-2 text-[11.5px]">
                  <span className="w-16 text-[#111827] font-bold shrink-0">{bar.label}</span>
                  <div className="flex-1 h-[12px] rounded-[2px] bg-[#E2E5E9] overflow-hidden">
                    <div
                      className={`h-full transition-[width] duration-300 ${getBarFill(bar.val)}`}
                      style={{ width: `${bar.val}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-bold text-[#111827] tabular-nums">
                    {bar.val}%
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Stacked crisp blue buttons with subtle grey bottom lip shadow */}
          <div className="w-full flex flex-col gap-2.5">
            {pending.choices.map((c) => {
              const hasHighRisk = Boolean(c.deathRisk && c.deathRisk >= 15);
              return (
                <button
                  key={c.id}
                  type="button"
                  disabled={closing}
                  onClick={() => onSelectChoice(entry.id, c.id)}
                  className={
                    hasHighRisk
                      ? 'w-full min-h-[46px] rounded-[6px] bg-[#C62828] hover:bg-[#AD1F1F] text-white px-4 py-2.5 text-[16px] font-medium shadow-[0_3px_0_#9E9EA4] active:translate-y-[2px] transition-all flex flex-col items-center justify-center leading-tight'
                      : 'bitlife-choice-btn w-full min-h-[46px] px-4 py-2.5 text-[16px] font-medium flex flex-col items-center justify-center leading-tight'
                  }
                >
                  <span>{c.label}</span>
                  {(c.deathRisk || c.jailRisk) && (
                    <span className="text-[11px] font-semibold leading-none mt-1 text-white/90">
                      {c.deathRisk ? `⚠️ ${c.deathRisk}% Death` : ''}
                      {c.deathRisk && c.jailRisk ? ' · ' : ''}
                      {c.jailRisk ? `🚓 ${c.jailRisk}% Jail` : ''}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Underlined blue "Surprise me!" link with dice */}
          <button
            type="button"
            onClick={handleSurpriseMe}
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0F77CE] hover:text-[#0C66B3] underline mt-1"
          >
            <Dices className="w-4 h-4 no-underline" />
            <span>Surprise me!</span>
          </button>
        </div>
      </div>
    </div>
  );
};


