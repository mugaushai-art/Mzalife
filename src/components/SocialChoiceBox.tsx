import React, { useState } from 'react';
import {
  ChevronDown,
  Flame,
  Gift,
  Heart,
  Megaphone,
  PartyPopper,
  Smile,
  ThumbsUp,
  UserPlus,
  X,
} from 'lucide-react';
import {
  formatRand,
  getCharacterVoiceLine,
  getContactAge,
  getMoodEmoji,
  getPersonEmoji,
  normalizeCharacterMood,
  resolveCharacterProfile,
  SA_GIFTS,
  SOCIAL_ACTION_OPTIONS,
  SocialActionId,
  SocialPerson,
} from '../game/mylife';
import { CharacterPortrait } from './CharacterPortrait';

export interface SocialActionResult {
  ok: boolean;
  feedback: string;
  resultTitle?: string;
  resultDetail?: string;
  statusDelta: number;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  triggeredChoice?: boolean;
}

interface SocialChoiceBoxProps {
  contacts: SocialPerson[];
  playerMoney: number;
  playerAge: number;
  initialPersonId?: string;
  feedback: string | null;
  onAction: (
    personId: string,
    actionId: SocialActionId,
    optionId?: string
  ) => SocialActionResult;
  onClose: () => void;
}

const CHOICE_ROWS: {
  id: SocialActionId;
  title: string;
  description: string;
  emoji: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'gift',
    title: 'Gift',
    description: 'Spoil them with a thoughtful gift or snack',
    emoji: '🎁',
    Icon: Gift,
  },
  {
    id: 'hook_up',
    title: 'Hook Up',
    description: 'Make a bold romantic move together',
    emoji: '❤️',
    Icon: Heart,
  },
  {
    id: 'insult',
    title: 'Insult',
    description: 'Drop a sharp roast or cheeky clapback',
    emoji: '🔥',
    Icon: Flame,
  },
  {
    id: 'party',
    title: 'Party',
    description: 'Go out and groove to loud Amapiano',
    emoji: '🪩',
    Icon: PartyPopper,
  },
  {
    id: 'prank',
    title: 'Prank',
    description: 'Pull a harmless funny joke on them',
    emoji: '😂',
    Icon: Smile,
  },
  {
    id: 'recruit',
    title: 'Recruit',
    description: 'Invite them to join your inner crew',
    emoji: '🤝',
    Icon: UserPlus,
  },
  {
    id: 'rumor',
    title: 'Rumor',
    description: 'Whisper spicy gossip around Pretoria',
    emoji: '👀',
    Icon: Megaphone,
  },
  {
    id: 'compliment',
    title: 'Compliment',
    description: 'Lift their mood with genuine praise',
    emoji: '😊',
    Icon: ThumbsUp,
  },
];

function getRelationColorClass(relation: string): string {
  const rel = relation.toLowerCase();
  if (rel === 'enemy') return 'text-[#F87171]';
  if (rel === 'best friend') return 'text-[#60A5FA]';
  if (rel === 'friend') return 'text-[#4ADE80]';
  return 'text-white/70';
}

function getActionCopy(
  actionId: SocialActionId,
  person: SocialPerson
): {
  prompt: string;
  pickerLabel: string;
  buttonLabel: string;
} {
  const first = person.name.split(' ')[0];
  const relLower = person.relation.toLowerCase();
  const obj = person.gender === 'Female' ? 'her' : 'him';

  switch (actionId) {
    case 'gift':
      return {
        prompt: `Give your ${relLower}, ${first}, a gift today!`,
        pickerLabel: 'Pick your gift:',
        buttonLabel: `Give it to ${obj}`,
      };
    case 'hook_up':
      return {
        prompt: `Make a romantic move on your ${relLower}, ${first}.`,
        pickerLabel: 'Pick your approach:',
        buttonLabel: `Make a move on ${obj}`,
      };
    case 'insult':
      return {
        prompt: `Send a sharp insult to your ${relLower}, ${first}!`,
        pickerLabel: 'Pick your roast:',
        buttonLabel: `Insult ${obj}`,
      };
    case 'party':
      return {
        prompt: `Take your ${relLower}, ${first}, out for a night in Pretoria!`,
        pickerLabel: 'Pick the vibe:',
        buttonLabel: `Party with ${obj}`,
      };
    case 'prank':
      return {
        prompt: `Pull a funny prank on your ${relLower}, ${first}!`,
        pickerLabel: 'Pick your prank:',
        buttonLabel: `Prank ${obj}`,
      };
    case 'recruit':
      return {
        prompt: `Try to recruit your ${relLower}, ${first}, into your crew!`,
        pickerLabel: 'Pick your pitch:',
        buttonLabel: `Recruit ${obj}`,
      };
    case 'rumor':
      return {
        prompt: `Start a rumour about your ${relLower}, ${first}!`,
        pickerLabel: 'Pick a rumour:',
        buttonLabel: `Spread rumour about ${obj}`,
      };
    case 'compliment':
      return {
        prompt: `Give your ${relLower}, ${first}, a nice compliment today!`,
        pickerLabel: 'Pick a compliment:',
        buttonLabel: `Compliment ${obj}`,
      };
  }
}

export const SocialChoiceBox: React.FC<SocialChoiceBoxProps> = ({
  contacts,
  playerMoney,
  playerAge,
  initialPersonId,
  feedback,
  onAction,
  onClose,
}) => {
  const [selectedPersonId, setSelectedPersonId] = useState<string>(
    initialPersonId ?? contacts[0]?.id ?? 'c_friend'
  );
  const [selectedAction, setSelectedAction] = useState<SocialActionId>('gift');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Nested Action Pop-up Card state (Gift, Insult, Prank, Rumor, Party, etc.)
  const [modalAction, setModalAction] = useState<SocialActionId | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string>(SA_GIFTS[0].id);
  const [optionPickerOpen, setOptionPickerOpen] = useState(false);
  const [modalResult, setModalResult] = useState<SocialActionResult | null>(null);

  const activePerson =
    contacts.find((c) => c.id === selectedPersonId) ?? contacts[0];

  if (!activePerson) return null;

  const statusBarColor =
    activePerson.status >= 65
      ? 'bg-[#22C55E]/80'
      : activePerson.status >= 40
      ? 'bg-[#E5B94C]/80'
      : 'bg-[#E25555]/80';

  const openActionModal = (actionId: SocialActionId) => {
    setDropdownOpen(false);
    setSelectedAction(actionId);
    setModalAction(actionId);
    setModalResult(null);
    setOptionPickerOpen(false);
    if (actionId === 'gift') {
      setSelectedOptionId(SA_GIFTS[0].id);
    } else {
      const opts = SOCIAL_ACTION_OPTIONS[actionId];
      setSelectedOptionId(opts[0]?.id ?? '');
    }
  };

  const activeModalRow = modalAction
    ? CHOICE_ROWS.find((r) => r.id === modalAction) ?? CHOICE_ROWS[0]
    : null;
  const activeCopy = modalAction ? getActionCopy(modalAction, activePerson) : null;

  const currentGift =
    modalAction === 'gift'
      ? SA_GIFTS.find((g) => g.id === selectedOptionId) ?? SA_GIFTS[0]
      : null;

  const currentSubOptions =
    modalAction && modalAction !== 'gift' ? SOCIAL_ACTION_OPTIONS[modalAction] : [];
  const currentSubOption =
    currentSubOptions.find((o) => o.id === selectedOptionId) ?? currentSubOptions[0];

  const personAge = getContactAge(activePerson, playerAge);
  const personRace = activePerson.race ?? 'Black';
  const personGender = activePerson.gender ?? 'Male';
  const personPersonality = activePerson.personality ?? 'Normal';
  const personTraits = activePerson.traits ?? { smartness: 60, kindness: 65, aggression: 30 };
  const personProfile = resolveCharacterProfile(activePerson.name, personPersonality);
  const personMood = normalizeCharacterMood(activePerson.mood ?? personProfile.defaultMood);
  const personMoodEmoji = getMoodEmoji(personMood);
  const personImmutableTraits = activePerson.traitsLabel ?? personProfile.immutableTraits;
  const personQuote =
    activePerson.speechLine ?? getCharacterVoiceLine(activePerson.name, personPersonality, personMood);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Social choice box"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09090B]/85 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm max-h-[90dvh] flex flex-col gap-2.5 overflow-hidden"
      >
        {/* Top Header: Person Profile (Name - Personality | Mood, Traits & Voice) */}
        <div className="rounded-[20px] bg-[#222226]/70 border-[0.5px] border-white/20 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.4)] shrink-0 space-y-2">
          <div className="flex items-start justify-between gap-2.5">
            <div className="w-10 h-10 rounded-full overflow-hidden border-[0.5px] border-white/20 shrink-0 flex items-center justify-center">
              {activePerson.appearance ? (
                <CharacterPortrait
                  appearance={activePerson.appearance}
                  age={personAge}
                  gender={personGender}
                  happiness={activePerson.status}
                  size="sm"
                />
              ) : (
                <div className="w-full h-full bg-white/10 flex items-center justify-center text-sm text-white">
                  {activePerson.name[0]}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[13px] font-semibold tracking-[0.02em] text-white truncate">
                  {getPersonEmoji(personRace, personGender, activePerson.appearance?.skinTone)}{' '}
                  {activePerson.name} - {personPersonality} | Mood: {personMoodEmoji} {personMood}
                </span>
              </div>

              <div className="flex items-center flex-wrap gap-1.5 text-[10px] text-white/65">
                <span className={`font-semibold ${getRelationColorClass(activePerson.relation)}`}>
                  {activePerson.relation}
                </span>
                <span>·</span>
                <span>{personImmutableTraits}</span>
                <span>· Age {personAge}</span>
              </div>

              <div className="flex items-center gap-2 pt-0.5">
                <span className="text-[10px] text-white/50">Status</span>
                <div className="flex-1 h-[4px] rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${statusBarColor}`}
                    style={{ width: `${activePerson.status}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-white/60 tabular-nums">
                  {activePerson.status}%
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close choice box"
              className="w-7 h-7 rounded-full bg-white/[0.08] border-[0.5px] border-white/20 text-white/70 hover:text-white hover:bg-white/15 flex items-center justify-center shrink-0 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-[11px] italic text-white/85 leading-snug border-t border-white/10 pt-1.5">
            &ldquo;{personQuote}&rdquo;
          </p>

          {/* Profile traits: Smartness, Kindness, Aggression (0-100) */}
          <div className="grid grid-cols-3 gap-2 pt-0.5">
            {(
              [
                { label: 'Smartness', value: personTraits.smartness, color: 'bg-[#5593E6]/75' },
                { label: 'Kindness', value: personTraits.kindness, color: 'bg-[#4ADE80]/75' },
                { label: 'Aggression', value: personTraits.aggression, color: 'bg-[#F87171]/75' },
              ] as const
            ).map((trait) => (
              <div
                key={trait.label}
                className="rounded-full bg-white/[0.05] border-[0.5px] border-white/10 px-2.5 py-1 space-y-1"
              >
                <div className="flex items-center justify-between text-[9.5px] text-white/65">
                  <span>{trait.label}</span>
                  <span className="font-mono text-white/80 tabular-nums">{trait.value}</span>
                </div>
                <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${trait.color}`}
                    style={{ width: `${trait.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Dropdown Pill + "Do it" Pill */}
        <div className="relative flex items-center justify-between gap-2 shrink-0 z-20">
          <div className="relative flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              className="w-full rounded-full bg-[#222226]/70 border-[0.5px] border-white/20 px-3.5 py-1.5 text-left text-[11px] font-normal text-white/85 shadow-[0_6px_16px_rgba(0,0,0,0.32)] flex items-center justify-between gap-2 hover:bg-[#2C2C32]/75 transition-colors"
            >
              <span className="truncate">
                {activePerson.name} · {personPersonality} ({activePerson.status}%)
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/60 shrink-0 transition-transform ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 right-0 mt-1.5 max-h-56 overflow-y-auto rounded-[20px] bg-[#1C1C20]/95 backdrop-blur-xl border-[0.5px] border-white/20 p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.55)] flex flex-col gap-1 z-30 journal-scroll">
                {contacts.map((person) => {
                  const isCurrent = person.id === activePerson.id;
                  const pAge = getContactAge(person, playerAge);
                  return (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => {
                        setSelectedPersonId(person.id);
                        setDropdownOpen(false);
                      }}
                      className={`w-full rounded-full px-3 py-1.5 text-left text-[11px] flex items-center justify-between gap-2 transition-colors ${
                        isCurrent
                          ? 'bg-white/15 text-white font-medium'
                          : 'text-white/75 hover:bg-white/[0.08]'
                      }`}
                    >
                      <span className="truncate">
                        {getPersonEmoji(person.race, person.gender, person.appearance?.skinTone)} {person.name} ·{' '}
                        <span className={getRelationColorClass(person.relation)}>
                          {person.relation}
                        </span>{' '}
                        <span className="text-white/45">
                          ({person.race ?? 'Black'}, {pAge} · {person.personality ?? 'Normal'})
                        </span>
                      </span>
                      <span className="text-[10px] font-mono text-white/60 tabular-nums shrink-0">
                        {person.status}%
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => openActionModal(selectedAction)}
            className="rounded-full bg-[#2B2B31]/75 border-[0.5px] border-white/25 px-4 py-1.5 text-[11px] font-medium text-white shadow-[0_6px_16px_rgba(0,0,0,0.35)] hover:bg-white/15 active:scale-95 transition-all shrink-0"
          >
            Do it
          </button>
        </div>

        {feedback && !modalAction && (
          <div className="rounded-full bg-[#222226]/70 border-[0.5px] border-white/20 px-3.5 py-1.5 text-[11px] text-white/80 text-center shadow-[0_4px_12px_rgba(0,0,0,0.28)] shrink-0">
            {feedback}
          </div>
        )}

        {/* 8 Floating Choice Rows (20px rounded, 70% dark grey, 0.5px 20% border, 8px gap, soft shadow) */}
        <div className="flex flex-col gap-[8px] overflow-y-auto py-0.5 pr-0.5 journal-scroll">
          {CHOICE_ROWS.map((row) => {
            const Icon = row.Icon;
            const isSelected = selectedAction === row.id;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => openActionModal(row.id)}
                className={`w-full rounded-[20px] bg-[#242428]/70 border-[0.5px] px-3.5 py-2.5 text-left flex items-center gap-3 shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-all hover:bg-[#2F2F35]/75 active:scale-[0.99] shrink-0 ${
                  isSelected ? 'border-white/35' : 'border-white/20'
                }`}
              >
                <span className="w-7 h-7 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-white/85" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-medium text-white leading-tight">
                    {row.title}
                  </div>
                  <div className="text-[11px] font-normal text-white/55 leading-snug mt-0.5 truncate">
                    {row.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* NESTED POP-UP CARD ON TOP (Gift, Insult, Prank, Rumor, Party, etc.) */}
      {modalAction && activeModalRow && activeCopy && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setModalAction(null);
            setOptionPickerOpen(false);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-5 bg-black/55 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[340px] rounded-[24px] bg-[#141418]/85 backdrop-blur-xl border-[0.5px] border-white/20 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.72)] flex flex-col gap-4"
          >
            {/* Top-left floating small white X circle */}
            <button
              type="button"
              onClick={() => {
                setModalAction(null);
                setOptionPickerOpen(false);
              }}
              aria-label="Close popup"
              className="absolute -top-2.5 -left-2.5 w-7 h-7 rounded-full bg-white text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.45)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
            >
              <X className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>

            {/* Top header inside card: Face + Name + Color-coded Status + Background/Personality on the right */}
            <div className="flex items-center justify-between gap-3 pt-0.5">
              <div className="w-10 h-10 rounded-full overflow-hidden border-[0.5px] border-white/20 shrink-0 flex items-center justify-center">
                {activePerson.appearance ? (
                  <CharacterPortrait
                    appearance={activePerson.appearance}
                    age={personAge}
                    gender={personGender}
                    happiness={activePerson.status}
                    size="sm"
                  />
                ) : (
                  <div className="w-full h-full bg-white/10 flex items-center justify-center text-sm text-white">
                    {activePerson.name[0]}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1 text-right">
                <div className="text-[13px] font-medium text-white truncate">
                  {activePerson.name}{' '}
                  <span className="text-white/40 font-normal">-</span>{' '}
                  <span className={getRelationColorClass(activePerson.relation)}>
                    {activePerson.relation}
                  </span>
                </div>
                <div className="text-[10px] text-white/55 truncate">
                  🇿🇦 {personRace} | Age {personAge} · {personPersonality}
                </div>
                <div className="mt-1 flex items-center justify-end gap-2">
                  <div className="w-24 h-[4px] rounded-full bg-white/15 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${statusBarColor}`}
                      style={{ width: `${activePerson.status}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-white/55 tabular-nums">
                    {activePerson.status}%
                  </span>
                </div>
              </div>
            </div>

            {/* Middle: Big Icon + Blue Title + Description */}
            <div className="text-center space-y-1.5 pt-1">
              <div className="text-4xl leading-none select-none" aria-hidden="true">
                {activeModalRow.emoji}
              </div>
              <h3 className="text-[22px] font-semibold text-[#60A5FA] tracking-tight">
                {activeModalRow.title}
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                {activeCopy.prompt}
              </p>
            </div>

            {/* Result State OR Picker + Soft Blue Pill Button */}
            {modalResult && modalResult.ok ? (
              <div className="space-y-3 pt-1">
                <div className="rounded-[20px] bg-white/[0.06] border-[0.5px] border-white/15 px-4 py-3 text-center space-y-1">
                  <div className="text-sm font-semibold text-white">
                    {modalResult.resultTitle ?? modalResult.feedback}
                  </div>
                  {modalResult.resultDetail && (
                    <div
                      className={`text-xs font-medium ${
                        modalResult.statusDelta >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'
                      }`}
                    >
                      {modalResult.resultDetail}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setModalAction(null);
                    setModalResult(null);
                  }}
                  className="w-full rounded-full bg-[#3B82F6]/85 hover:bg-[#3B82F6] text-white text-xs font-semibold py-2.5 shadow-[0_8px_20px_rgba(59,130,246,0.3)] active:scale-[0.98] transition-all"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between px-1">
                    <label className="text-[11px] font-medium text-white/60">
                      {activeCopy.pickerLabel}
                    </label>
                    {modalAction === 'gift' && (
                      <span className="text-[11px] font-mono text-[#4ADE80] tabular-nums">
                        {formatRand(playerMoney)}
                      </span>
                    )}
                  </div>

                  {/* Custom Rounded Pill Dark Transparent Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOptionPickerOpen((o) => !o)}
                      className="w-full rounded-full bg-[#24242A]/75 border-[0.5px] border-white/20 px-4 py-2.5 text-left text-xs text-white flex items-center justify-between gap-2 shadow-[0_4px_14px_rgba(0,0,0,0.3)] hover:bg-[#2C2C34]/80 transition-colors"
                    >
                      <span className="truncate">
                        {modalAction === 'gift' && currentGift
                          ? `${currentGift.name} — ${formatRand(currentGift.price)}`
                          : currentSubOption?.label ?? 'Choose option'}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-white/60 shrink-0 transition-transform ${
                          optionPickerOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {optionPickerOpen && (
                      <div className="absolute left-0 right-0 mt-1.5 max-h-48 overflow-y-auto rounded-[20px] bg-[#18181D]/95 backdrop-blur-xl border-[0.5px] border-white/20 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.65)] flex flex-col gap-1 z-30 journal-scroll">
                        {modalAction === 'gift'
                          ? SA_GIFTS.map((gift) => {
                              const picked = gift.id === currentGift?.id;
                              const affordable = playerMoney >= gift.price;
                              return (
                                <button
                                  key={gift.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedOptionId(gift.id);
                                    setOptionPickerOpen(false);
                                    setModalResult(null);
                                  }}
                                  className={`w-full rounded-full px-3 py-1.5 text-left text-xs flex items-center justify-between gap-2 transition-colors ${
                                    picked
                                      ? 'bg-[#3B82F6]/30 text-white font-medium'
                                      : 'text-white/80 hover:bg-white/[0.08]'
                                  } ${!affordable ? 'opacity-50' : ''}`}
                                >
                                  <span className="truncate">{gift.name}</span>
                                  <span className="font-mono text-[11px] text-[#4ADE80] shrink-0 tabular-nums">
                                    {formatRand(gift.price)}
                                  </span>
                                </button>
                              );
                            })
                          : currentSubOptions.map((opt) => {
                              const picked = opt.id === currentSubOption?.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedOptionId(opt.id);
                                    setOptionPickerOpen(false);
                                    setModalResult(null);
                                  }}
                                  className={`w-full rounded-full px-3 py-1.5 text-left text-xs truncate transition-colors ${
                                    picked
                                      ? 'bg-[#3B82F6]/30 text-white font-medium'
                                      : 'text-white/80 hover:bg-white/[0.08]'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                      </div>
                    )}
                  </div>
                </div>

                {modalResult && !modalResult.ok && (
                  <p className="text-[11px] text-[#F87171] text-center font-medium">
                    {modalResult.feedback}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setOptionPickerOpen(false);
                    const res = onAction(activePerson.id, modalAction, selectedOptionId);
                    if (res.triggeredChoice || res.ok) {
                      setModalAction(null);
                      setModalResult(null);
                      onClose();
                    } else {
                      setModalResult(res);
                    }
                  }}
                  className="w-full rounded-full bg-[#3B82F6]/85 hover:bg-[#3B82F6] text-white text-xs font-semibold py-3 shadow-[0_10px_24px_rgba(59,130,246,0.35)] active:scale-[0.98] transition-all"
                >
                  {activeCopy.buttonLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
