import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  BitlifePersonActionId,
  BitlifePersonActionOutcome,
  canDatePerson,
  ensureContacts,
  formatRand,
  getCareerAvatarEmoji,
  getCareerNpcTransformation,
  getCharacterVoiceLine,
  getContactAge,
  getMoodEmoji,
  getOccupationNpcGreeting,
  getPersonEmoji,
  isCloseFamilyRelation,
  normalizeCharacterMood,
  PersonGroup,
  RelationshipActionId,
  resolveCareerWorldId,
  resolveCharacterProfile,
  SimState,
  SocialPerson,
} from '../game/mylife';
import type { SocietyCategoryId } from '../game/livingSocietyTypes';
import {
  ensureNpcIndividualStats,
  getNpcTraitBehaviourHints,
  getVisibleMentalConditions,
} from '../game/npcStatsSystem';
import { GamePill } from './shared/GameModalUI';

interface PeopleModalProps {
  sim: SimState;
  onBitlifeAction: (personId: string, action: BitlifePersonActionId) => Omit<BitlifePersonActionOutcome, 'state'>;
  onRevengeAction: (personId: string, action: 'apologise' | 'pay_family' | 'fight_avenger') => void;
  onRelationshipAction: (personId: string, action: RelationshipActionId) => void;
  onDeepRelationshipAction?: (
    personId: string,
    action: 'deep_talk' | 'quality_time' | 'apologize' | 'adopt_surname' | 'support_mental' | 'fund_therapy'
  ) => { ok: boolean; msg: string };
  onMeetNewPerson: (kind?: 'Friend' | 'Date') => void;
  onOpenSocietyActions?: (personId: string, category: SocietyCategoryId) => void;
  onOpenFamilyLife?: () => void;
  onCommunityAction?: (personId: string, action: 'greet' | 'chat' | 'help') => void;
  onClose: () => void;
  mode?: 'modal' | 'panel';
}

type GroupFilter = 'All' | 'Partner' | 'Children' | 'Friends' | 'Family' | 'Rivals';

const GROUP_FILTERS: { id: GroupFilter; label: string }[] = [
  { id: 'All', label: 'All' },
  { id: 'Partner', label: 'Partner' },
  { id: 'Children', label: 'Children' },
  { id: 'Friends', label: 'Friends' },
  { id: 'Family', label: 'Family' },
  { id: 'Rivals', label: 'Rivals' },
];

type DisplayPersonType = 'Partner' | 'Crush' | 'Family' | 'Friend';

function getDisplayPersonType(person: SocialPerson): DisplayPersonType {
  if (person.group === 'Partner') return 'Partner';
  if (person.relation.toLowerCase() === 'crush') return 'Crush';
  if (
    person.group === 'Parents' ||
    person.group === 'Siblings' ||
    person.group === 'Extended' ||
    person.group === 'Kids'
  ) {
    return 'Family';
  }
  return 'Friend';
}

function getTypeBadgeClasses(type: DisplayPersonType): string {
  switch (type) {
    case 'Partner':
      return 'bg-[#FF2D78]/25 border-[#FF2D78]/60 text-[#FF8FB8]';
    case 'Crush':
      return 'bg-rose-500/20 border-rose-400/50 text-rose-200';
    case 'Family':
      return 'bg-sky-500/20 border-sky-400/45 text-sky-200';
    default:
      return 'bg-emerald-500/20 border-emerald-400/45 text-emerald-200';
  }
}

interface BitlifeBtnDef {
  id: BitlifePersonActionId;
  emoji: string;
  label: string;
  hint: string;
  tone: 'pink' | 'neutral' | 'danger' | 'money';
}

const BITLIFE_ACTIONS: BitlifeBtnDef[] = [
  { id: 'call', emoji: '📞', label: 'Call', hint: '+4% Rel', tone: 'neutral' },
  { id: 'chat', emoji: '💬', label: 'Chat', hint: '+5% Rel', tone: 'neutral' },
  { id: 'compliment', emoji: '😊', label: 'Compliment', hint: '+8% Rel', tone: 'pink' },
  { id: 'insult', emoji: '🔥', label: 'Insult', hint: '-10% Rel', tone: 'danger' },
  { id: 'prank', emoji: '😂', label: 'Prank', hint: '-5% Rel · +2 Fame', tone: 'neutral' },
  { id: 'sabotage', emoji: '🧨', label: 'Sabotage', hint: '-20% Rel · +5 Street', tone: 'danger' },
  { id: 'make_love', emoji: '❤️', label: 'Make Love', hint: '50% Baby / +10% Rel', tone: 'pink' },
  { id: 'ask_out', emoji: '💘', label: 'Ask Out / Date', hint: 'Set Partner', tone: 'pink' },
  { id: 'break_up', emoji: '💔', label: 'Break Up', hint: 'Partner: None', tone: 'danger' },
  { id: 'fight', emoji: '🥊', label: 'Fight', hint: '-15% Rel', tone: 'danger' },
  { id: 'give_gift', emoji: '🎁', label: 'Give Gift', hint: 'R100 · +10% Rel', tone: 'money' },
  { id: 'ask_money', emoji: '💸', label: 'Ask For Money', hint: '50% +R200', tone: 'money' },
];

function getBitlifeBtnClass(tone: BitlifeBtnDef['tone']): string {
  switch (tone) {
    case 'pink':
      return 'bg-[#FF2D78]/20 hover:bg-[#FF2D78]/30 border-[#FF2D78]/45 text-pink-100';
    case 'danger':
      return 'bg-red-500/15 hover:bg-red-500/25 border-red-400/35 text-red-100';
    case 'money':
      return 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-100';
    default:
      return 'bg-white/[0.08] hover:bg-white/[0.15] border-white/15 text-white';
  }
}

interface ActionAlertState {
  emoji: string;
  title: string;
  msg: string;
  badges: string[];
  tone: 'normal' | 'good' | 'bad' | 'milestone';
}

const ACTION_EMOJIS: Record<BitlifePersonActionId, string> = {
  call: '📞',
  chat: '💬',
  compliment: '😊',
  insult: '🔥',
  prank: '😂',
  sabotage: '🧨',
  make_love: '❤️',
  ask_out: '💘',
  break_up: '💔',
  fight: '🥊',
  give_gift: '🎁',
  ask_money: '💸',
};

export const PeopleModal: React.FC<PeopleModalProps> = ({
  sim,
  onBitlifeAction,
  onRevengeAction,
  onRelationshipAction,
  onDeepRelationshipAction,
  onMeetNewPerson,
  onOpenSocietyActions,
  onOpenFamilyLife,
  onCommunityAction,
  onClose,
  mode = 'modal',
}) => {
  const [filter, setFilter] = useState<GroupFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [confirmMakeLoveFor, setConfirmMakeLoveFor] = useState<SocialPerson | null>(null);
  const [actionAlert, setActionAlert] = useState<ActionAlertState | null>(null);

  const contacts = useMemo(() => ensureContacts(sim), [sim]);
  const q = searchQuery.trim().toLowerCase();

  const childrenList = useMemo(
    () =>
      contacts
        .filter((c) => c.group === 'Kids')
        .filter(
          (c) =>
            !q ||
            c.name.toLowerCase().includes(q) ||
            c.relation.toLowerCase().includes(q)
        ),
    [contacts, q]
  );

  const nonChildrenContacts = useMemo(() => {
    const nonKids = contacts
      .filter((c) => c.group !== 'Kids')
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.relation.toLowerCase().includes(q) ||
          (c.personality ?? '').toLowerCase().includes(q)
      );
    if (filter === 'All') return nonKids;
    if (filter === 'Children') return [];
    if (filter === 'Partner') return nonKids.filter((c) => c.group === 'Partner');
    if (filter === 'Family') {
      return nonKids.filter(
        (c) =>
          (c.group as PersonGroup) === 'Parents' ||
          (c.group as PersonGroup) === 'Siblings' ||
          (c.group as PersonGroup) === 'Extended'
      );
    }
    return nonKids.filter((c) => (c.group as PersonGroup) === filter);
  }, [contacts, filter, q]);

  const selectedPerson: SocialPerson | null =
    contacts.find((c) => c.id === selectedPersonId) ?? null;

  const activeCareerWorld = resolveCareerWorldId(sim);
  const playerWorldEmoji = getCareerAvatarEmoji(activeCareerWorld, Boolean(sim.prison?.inPrison));
  const fameValue = Math.max(sim.actorFame ?? 0, sim.musicFame ?? 0);

  const runAction = (person: SocialPerson, actionId: BitlifePersonActionId) => {
    const res = onBitlifeAction(person.id, actionId);
    if (!res.ok) {
      setActionAlert({
        emoji: ACTION_EMOJIS[actionId],
        title: res.title,
        msg: res.msg,
        badges: res.badges,
        tone: res.tone,
      });
    }
  };

  const runDeepAction = (
    person: SocialPerson,
    action: 'deep_talk' | 'quality_time' | 'apologize' | 'adopt_surname' | 'support_mental' | 'fund_therapy'
  ) => {
    if (!onDeepRelationshipAction) return;
    const res = onDeepRelationshipAction(person.id, action);
    if (!res.ok) {
      setActionAlert({
        emoji:
          action === 'adopt_surname'
            ? '💍'
            : action === 'apologize'
            ? '🕊️'
            : action === 'fund_therapy'
            ? '🩺'
            : '🫂',
        title: 'Unavailable',
        msg: res.msg,
        badges: [],
        tone: 'bad',
      });
    }
  };

  const confirmMakeLove = () => {
    if (!confirmMakeLoveFor) return;
    const person = confirmMakeLoveFor;
    setConfirmMakeLoveFor(null);
    const res = onBitlifeAction(person.id, 'make_love');
    if (!res.ok) {
      setActionAlert({
        emoji: '❤️',
        title: res.title,
        msg: res.msg,
        badges: res.badges,
        tone: res.tone,
      });
    }
  };

  const panelBody = (
    <div
      onClick={(e) => e.stopPropagation()}
      className={
        mode === 'panel'
          ? 'relative flex-1 min-h-0 w-full bg-[#15151B] flex flex-col overflow-hidden'
          : 'relative w-full max-w-[400px] max-h-[90dvh] rounded-[24px] bg-[#15151B] border border-[#FF2D78]/40 shadow-[0_24px_64px_rgba(255,45,120,0.22)] flex flex-col overflow-hidden'
      }
    >
      {/* Dark Navy Header */}
      <div className="bg-[#0A1931] px-4 py-2.5 flex items-center justify-between gap-2 shrink-0 border-b border-[#0F2340]">
        <div className="min-w-0">
          <h3 className="text-[14px] font-extrabold text-white tracking-wide uppercase flex items-center gap-1.5 truncate">
            <span>{getPersonEmoji(sim.playerRace, sim.gender, sim.appearance?.skinTone)}</span>
            {playerWorldEmoji && <span aria-hidden="true">{playerWorldEmoji}</span>}
            <span>RELATIONSHIPS ({contacts.length})</span>
          </h3>
          <p className="text-[11px] text-slate-200 font-medium truncate">
            Partner: {sim.partner ?? 'None'} · {formatRand(sim.money)}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={mode === 'panel' ? 'Back to Life' : 'Close People'}
          className={
            mode === 'panel'
              ? 'rounded-md bg-white/15 hover:bg-white/25 px-2.5 py-1 text-[11px] font-bold text-white shrink-0'
              : 'w-7 h-7 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center shrink-0'
          }
        >
          {mode === 'panel' ? '← Life' : <X className="w-4 h-4" />}
        </button>
      </div>

      {/* Search + Filter Bar (when viewing list) */}
      {!selectedPerson && (
        <div className="shrink-0 border-b border-white/10">
          <div className="px-3.5 pt-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search people by name, relation, or personality..."
                className="w-full rounded-xl bg-white/[0.07] border border-white/15 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#FF2D78]"
              />
            </div>
          </div>
          <div className="px-3.5 pt-2 pb-2 flex items-center gap-1.5 overflow-x-auto journal-scroll">
            {onOpenFamilyLife && (
              <button
                type="button"
                onClick={onOpenFamilyLife}
                className="px-3 py-1 rounded-full text-[11px] font-black whitespace-nowrap shrink-0 bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/55 text-cyan-100 transition-colors"
              >
                🏠 Family Life
              </button>
            )}
            <button
              type="button"
              onClick={() => onMeetNewPerson('Friend')}
              className="px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 bg-[#FF2D78]/20 hover:bg-[#FF2D78]/30 border border-[#FF2D78]/50 text-pink-200 transition-colors"
            >
              + Meet New
            </button>
            {sim.age >= 18 && (
              <button
                type="button"
                onClick={() => onMeetNewPerson('Date')}
                className="px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 bg-rose-500/25 hover:bg-rose-500/35 border border-rose-400/55 text-rose-100 transition-colors"
              >
                💘 Find Date
              </button>
            )}
            {GROUP_FILTERS.map((g) => {
              const active = filter === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setFilter(g.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#FF2D78] text-white'
                      : 'bg-white/[0.06] border border-white/15 text-white/75 hover:bg-white/12'
                  }`}
                >
                  {g.label}
                  {g.id === 'Children' ? ` (${childrenList.length})` : ''}
                </button>
              );
            })}
          </div>
        </div>
        )}

        {/* PERSON INTERACTION POP-UP PANEL */}
        {selectedPerson ? (
          <div className="flex-1 overflow-y-auto journal-scroll p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedPersonId(null)}
                className="text-xs font-bold text-[#FF6AA1] hover:underline flex items-center gap-1"
              >
                ← Back to People
              </button>
              <span className="text-[11px] font-mono text-emerald-300 font-bold">
                Cash: {formatRand(sim.money)}
              </span>
            </div>

            {/* Profile Summary Card */}
            {(() => {
              const pType = getDisplayPersonType(selectedPerson);
              const pAge = getContactAge(selectedPerson, sim.age);
              const depthAxes: { label: string; value: number; barColor: string }[] = [
                { label: 'Trust', value: selectedPerson.trust ?? 70, barColor: 'bg-emerald-400' },
                { label: 'Affection', value: selectedPerson.affection ?? selectedPerson.status, barColor: 'bg-[#FF2D78]' },
                { label: 'Respect', value: selectedPerson.respect ?? 60, barColor: 'bg-sky-400' },
                { label: 'Loyalty', value: selectedPerson.loyalty ?? 65, barColor: 'bg-violet-400' },
                { label: 'Familiarity', value: selectedPerson.familiarity ?? 50, barColor: 'bg-amber-400' },
                { label: 'Resentment', value: selectedPerson.resentment ?? 0, barColor: 'bg-red-500' },
              ];
              return (
                <div className="rounded-[18px] bg-white/[0.06] border border-[#FF2D78]/35 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-3xl leading-none shrink-0">
                        {getPersonEmoji(
                          selectedPerson.race,
                          selectedPerson.gender,
                          selectedPerson.appearance?.skinTone
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-white truncate flex items-center gap-1.5">
                          <span>
                            {selectedPerson.name} - {selectedPerson.personality ?? 'Normal'}
                          </span>
                          {selectedPerson.isMarried && <span title="Married">💍</span>}
                          {selectedPerson.isSick && <span title="Sick">🤒</span>}
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${getTypeBadgeClasses(
                              pType
                            )}`}
                          >
                            {pType}
                          </span>
                          <span className="text-[11px] text-white/70">
                            {selectedPerson.relation} · {selectedPerson.traitsLabel ?? resolveCharacterProfile(selectedPerson.name, selectedPerson.personality ?? 'Normal').immutableTraits} · Age {pAge}
                          </span>
                          {(() => {
                            const npcTrans = getCareerNpcTransformation(
                              activeCareerWorld,
                              selectedPerson.relation,
                              contacts.findIndex((c) => c.id === selectedPerson.id)
                            );
                            if (!npcTrans.badgeText) return null;
                            return (
                              <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-2 py-0.5 text-[9.5px] font-bold text-amber-200">
                                {npcTrans.iconOverride ? `${npcTrans.iconOverride} ` : ''}
                                {npcTrans.badgeText}
                              </span>
                            );
                          })()}
                          {selectedPerson.isInternational && selectedPerson.originCountry && (
                            <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2 py-0.5 text-[9.5px] font-bold text-cyan-200">
                              🌍 {selectedPerson.originCountry}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-white/85 shrink-0">
                      Mood: {getMoodEmoji(normalizeCharacterMood(selectedPerson.mood))} {normalizeCharacterMood(selectedPerson.mood)}
                    </span>
                  </div>
                  <p className="text-[11px] italic text-white/80 leading-snug border-t border-white/10 pt-1.5">
                    &ldquo;{getOccupationNpcGreeting(sim, selectedPerson.relation) ?? selectedPerson.speechLine ?? getCharacterVoiceLine(selectedPerson.name, selectedPerson.personality ?? 'Normal', normalizeCharacterMood(selectedPerson.mood))}&rdquo;
                  </p>
                  {selectedPerson.memoryNote && (
                    <p className="text-[10.5px] text-white/55 leading-snug">
                      Memory: {selectedPerson.memoryNote}
                    </p>
                  )}

                  {/* Primary Relationship % Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-pink-200">❤️ Overall Bond</span>
                      <span className="font-mono text-white tabular-nums">
                        {selectedPerson.status}%
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          selectedPerson.status >= 65
                            ? 'bg-gradient-to-r from-[#FF2D78] to-[#22C55E]'
                            : selectedPerson.status >= 35
                            ? 'bg-[#F59E0B]'
                            : 'bg-[#EF4444]'
                        }`}
                        style={{ width: `${selectedPerson.status}%` }}
                      />
                    </div>
                  </div>

                  {/* Multi-axis Relationship Depth Bars */}
                  <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                    {depthAxes.map((ax) => (
                      <div key={ax.label} className="space-y-0.5">
                        <div className="flex justify-between text-white/65">
                          <span>{ax.label}</span>
                          <span className="font-mono font-bold text-white tabular-nums">
                            {ax.value}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${ax.barColor}`}
                            style={{ width: `${Math.min(100, Math.max(0, ax.value))}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Full Individual NPC Stats (same 0–100 bars as player) */}
                  {(() => {
                    const indStats = selectedPerson.npcStats ?? ensureNpcIndividualStats(selectedPerson, sim.age);
                    const visMental = getVisibleMentalConditions({ ...selectedPerson, npcStats: indStats });
                    const hints = getNpcTraitBehaviourHints(indStats);
                    const barColor = (val: number, invert = false) => {
                      const score = invert ? 100 - val : val;
                      if (score >= 70) return 'bg-emerald-500';
                      if (score >= 40) return 'bg-amber-400';
                      return 'bg-red-500';
                    };
                    const coreRows: { label: string; value: number; invert?: boolean }[] = [
                      { label: 'Health', value: indStats.coreStats.health },
                      { label: 'Happiness', value: indStats.coreStats.happiness },
                      { label: 'Smarts', value: indStats.coreStats.smarts },
                      { label: 'Looks', value: indStats.coreStats.looks },
                      { label: 'Mental Health', value: indStats.coreStats.mentalHealth },
                      { label: 'Energy', value: indStats.coreStats.energy },
                      { label: 'Discipline', value: indStats.coreStats.discipline },
                      { label: 'Kindness', value: indStats.coreStats.kindness },
                      { label: 'Jealousy', value: indStats.coreStats.jealousy, invert: true },
                      { label: 'Ambition', value: indStats.coreStats.ambition },
                    ];
                    if (pAge >= 16) {
                      coreRows.push({ label: 'Fertility', value: indStats.coreStats.fertility });
                    }
                    return (
                      <div className="pt-3 border-t border-[#2A2E38] space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-[12px] font-bold uppercase tracking-wider text-[#9AA3B2]">
                            Individual Stats
                          </div>
                          <GamePill tone={indStats.isRareGem ? 'yellow' : 'neutral'}>
                            {indStats.isRareGem ? '✨ Rare Catch · ' : ''}{indStats.wealthTier}
                          </GamePill>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5 text-[12px]">
                          {coreRows.map((row) => (
                            <div key={row.label} className="space-y-1">
                              <div className="flex justify-between text-[#9AA3B2]">
                                <span>{row.label}</span>
                                <span className="font-mono font-semibold text-white tabular-nums">
                                  {row.value}%
                                </span>
                              </div>
                              <div className="h-[6px] rounded-full bg-[#0F1115] border border-[#2A2E38] overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${barColor(row.value, row.invert)}`}
                                  style={{ width: `${Math.min(100, Math.max(0, row.value))}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* 3-5 Personality Traits */}
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9AA3B2]">
                            Traits
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {indStats.traitTags.map((tag) => (
                              <GamePill key={tag} tone="neutral">
                                {tag}
                              </GamePill>
                            ))}
                          </div>
                        </div>

                        {/* Mental Health Conditions: ONLY if close relationship or diagnosed; strangers show Mood only */}
                        <div className="rounded-[14px] bg-[#1F232E] border border-[#2A2E38] p-3 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[12px]">
                            <span className="font-semibold text-white">Mental &amp; Wellbeing</span>
                            <GamePill tone="neutral">
                              {getMoodEmoji(indStats.mood)} {indStats.mood}
                            </GamePill>
                          </div>
                          {visMental.canSeeConditions ? (
                            <div className="text-[12px] text-[#C7CDD6]">
                              {visMental.conditions.length > 0 ? (
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span>Conditions:</span>
                                  <GamePill tone="orange">{visMental.label}</GamePill>
                                  {indStats.mentalHealthState.inTherapy && (
                                    <GamePill tone="green">In Therapy</GamePill>
                                  )}
                                </div>
                              ) : (
                                <span className="text-[#4ADE80]">No active mental health conditions</span>
                              )}
                            </div>
                          ) : (
                            <div className="text-[12px] text-[#9AA3B2]">
                              Build a closer bond (or fund diagnosis) to see private mental health details.
                            </div>
                          )}
                          {visMental.canSeeConditions && indStats.physicalConditions.length > 0 && (
                            <div className="text-[12px] text-[#FCA5A5]">
                              Health notes: {indStats.physicalConditions.join(', ')}
                            </div>
                          )}
                          {hints.length > 0 && visMental.canSeeConditions && (
                            <div className="text-[12px] text-[#9AA3B2] leading-[1.4]">
                              {hints.slice(0, 3).join(' · ')}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                  {selectedPerson.sharedMemories && selectedPerson.sharedMemories.length > 0 && (
                    <div className="pt-1.5 border-t border-white/10 space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-white/55">
                        Shared Memories
                      </div>
                      <ul className="space-y-0.5 text-[10.5px] text-white/80">
                        {selectedPerson.sharedMemories.slice(-3).reverse().map((mem, idx) => (
                          <li key={idx} className="truncate">
                            • {mem}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Deep Relationship Depth & Mental Health Support Actions */}
            {onDeepRelationshipAction && (
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => runDeepAction(selectedPerson, 'deep_talk')}
                  className="rounded-[12px] border border-cyan-400/35 bg-cyan-500/15 hover:bg-cyan-500/25 py-2 px-2.5 text-[11px] font-bold text-cyan-100 text-left"
                >
                  🫂 Deep Talk (+Trust)
                </button>
                <button
                  type="button"
                  onClick={() => runDeepAction(selectedPerson, 'quality_time')}
                  className="rounded-[12px] border border-pink-400/35 bg-pink-500/15 hover:bg-pink-500/25 py-2 px-2.5 text-[11px] font-bold text-pink-100 text-left"
                >
                  ⏳ Quality Time (+Affection)
                </button>
                <button
                  type="button"
                  onClick={() => runDeepAction(selectedPerson, 'apologize')}
                  className="rounded-[12px] border border-emerald-400/35 bg-emerald-500/15 hover:bg-emerald-500/25 py-2 px-2.5 text-[11px] font-bold text-emerald-100 text-left"
                >
                  🕊️ Apologise (-Resentment)
                </button>
                <button
                  type="button"
                  onClick={() => runDeepAction(selectedPerson, 'support_mental')}
                  className="rounded-[14px] border border-[#2A2E38] bg-[#1F232E] hover:bg-[#262B38] py-2.5 px-3 text-[12px] font-semibold text-white text-left transition-colors"
                >
                  💚 Emotional Support
                </button>
                <button
                  type="button"
                  onClick={() => runDeepAction(selectedPerson, 'fund_therapy')}
                  className="rounded-[14px] border border-[#2A2E38] bg-[#1F232E] hover:bg-[#262B38] py-2.5 px-3 text-[12px] font-semibold text-white text-left transition-colors"
                >
                  🩺 Fund Therapy <span className="text-[#22C55E]">(R650)</span>
                </button>
                {selectedPerson.isMarried && (
                  <button
                    type="button"
                    onClick={() => runDeepAction(selectedPerson, 'adopt_surname')}
                    className="rounded-[12px] border border-amber-400/40 bg-amber-500/15 hover:bg-amber-500/25 py-2 px-2.5 text-[11px] font-bold text-amber-100 text-left"
                  >
                    💍 Adopt Surname
                  </button>
                )}
              </div>
            )}

            {/* Contextual Working BitLife Interaction Buttons (Strict Family & Age Guard) */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF6AA1] px-0.5">
                Actions
              </div>
              <div className="grid grid-cols-2 gap-2">
                {BITLIFE_ACTIONS.filter((btn) => {
                  const contactAge = getContactAge(selectedPerson, sim.age);
                  const isFamily = isCloseFamilyRelation(selectedPerson);
                  const minorBlocked = sim.age < 18 || contactAge < 18;
                  const sameGenderBlocked = !canDatePerson(sim.gender, selectedPerson.gender);
                  if (
                    (btn.id === 'make_love' || btn.id === 'ask_out') &&
                    (isFamily || minorBlocked || sameGenderBlocked)
                  ) {
                    return false;
                  }
                  if (
                    btn.id === 'break_up' &&
                    selectedPerson.group !== 'Partner' &&
                    selectedPerson.relation.toLowerCase() !== 'crush'
                  ) {
                    return false;
                  }
                  return true;
                }).map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => runAction(selectedPerson, btn.id)}
                    className={`rounded-[14px] border py-2.5 px-3 text-left transition-all active:scale-[0.98] ${getBitlifeBtnClass(
                      btn.tone
                    )}`}
                  >
                    <div className="text-xs font-bold flex items-center gap-1.5 leading-tight">
                      <span>{btn.emoji}</span>
                      <span className="truncate">{btn.label}</span>
                    </div>
                    <div className="text-[10px] opacity-75 mt-0.5 truncate">{btn.hint}</div>
                  </button>
                ))}
              </div>
              {onOpenSocietyActions && (
                <button
                  type="button"
                  onClick={() => {
                    const cat: SocietyCategoryId =
                      selectedPerson.group === 'Kids'
                        ? 'PARENTING'
                        : selectedPerson.group === 'Partner'
                        ? selectedPerson.isMarried
                          ? 'MARRIAGE'
                          : 'DATING'
                        : selectedPerson.group === 'Parents' ||
                          selectedPerson.group === 'Siblings' ||
                          selectedPerson.group === 'Extended'
                        ? 'FAMILY'
                        : 'NPC_SOCIETY';
                    onOpenSocietyActions(selectedPerson.id, cat);
                  }}
                  className="w-full rounded-[14px] border border-sky-400/40 bg-sky-500/15 hover:bg-sky-500/25 py-2.5 px-3 text-xs font-bold text-sky-100 text-center transition-colors"
                >
                  🌍 Open Living Society Actions with {selectedPerson.name.split(' ')[0]}
                </button>
              )}
            </div>

            {/* Revenge Threats */}
            {selectedPerson.wantsRevenge && (
              <div className="rounded-[18px] bg-red-500/15 border border-red-400/45 p-3 space-y-2">
                <div>
                  <div className="text-xs font-extrabold text-red-200">
                    🔴 WANTS REVENGE ({selectedPerson.revengeMeter ?? 50}%)
                  </div>
                  <div className="text-[11px] text-red-200/85">
                    Reason: {selectedPerson.revengeReason ?? 'Settling a deadly score'}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onRevengeAction(selectedPerson.id, 'apologise')}
                    className="rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 py-2 px-3 text-xs font-bold text-white text-left"
                  >
                    🕊️ Apologise Humbly (Lowers Revenge)
                  </button>
                  <button
                    type="button"
                    disabled={sim.money < 5000}
                    onClick={() => onRevengeAction(selectedPerson.id, 'pay_family')}
                    className={`rounded-xl border py-2 px-3 text-xs font-bold text-left ${
                      sim.money < 5000
                        ? 'bg-white/5 border-white/10 text-white/35 cursor-not-allowed'
                        : 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-400/40 text-amber-100'
                    }`}
                  >
                    💸 Pay Family Compensation (R5,000)
                  </button>
                  <button
                    type="button"
                    onClick={() => onRevengeAction(selectedPerson.id, 'fight_avenger')}
                    className="rounded-xl bg-red-500/25 hover:bg-red-500/35 border border-red-400/45 py-2 px-3 text-xs font-bold text-red-100 text-left"
                  >
                    👊 Fight {selectedPerson.name.split(' ')[0]} Directly
                  </button>
                </div>
              </div>
            )}

            {/* Partner Marriage Extras */}
            {selectedPerson.group === 'Partner' && canDatePerson(sim.gender, selectedPerson.gender) && (
              <div className="rounded-[18px] bg-pink-500/10 border border-[#FF2D78]/30 p-3 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-pink-200">
                  💍 Marriage &amp; Drama
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {!selectedPerson.isEngaged && !selectedPerson.isMarried && (
                    <button
                      type="button"
                      onClick={() => onRelationshipAction(selectedPerson.id, 'propose')}
                      className="rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/35 py-2 px-2.5 text-xs font-semibold text-amber-100 text-left"
                    >
                      💍 Propose (R1.5k)
                    </button>
                  )}
                  {!selectedPerson.isMarried ? (
                    <button
                      type="button"
                      onClick={() => onRelationshipAction(selectedPerson.id, 'marry')}
                      className="rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/35 py-2 px-2.5 text-xs font-semibold text-emerald-100 text-left"
                    >
                      💒 Marry (R3.5k)
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onRelationshipAction(selectedPerson.id, 'divorce')}
                      className="rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/35 py-2 px-2.5 text-xs font-semibold text-red-100 text-left"
                    >
                      💔 Divorce
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onRelationshipAction(selectedPerson.id, 'cheat')}
                    className="rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/30 py-2 px-2.5 text-xs font-semibold text-red-200 text-left"
                  >
                    😈 Cheat (50% Caught)
                  </button>
                </div>
              </div>
            )}

            {/* Kid Clinic / Allowance Extras */}
            {selectedPerson.group === 'Kids' && (
              <div className="rounded-[18px] bg-sky-500/10 border border-sky-400/25 p-3 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                  👶 Parenting &amp; Care
                </div>
                {selectedPerson.isSick && (
                  <button
                    type="button"
                    onClick={() => onRelationshipAction(selectedPerson.id, 'kid_doctor')}
                    className="w-full rounded-xl bg-red-500/25 hover:bg-red-500/35 border border-red-400/45 py-2 px-3 text-xs font-bold text-red-100 text-left"
                  >
                    🏥 Child is Sick! Take to Clinic (R500)
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onRelationshipAction(selectedPerson.id, 'kid_money')}
                  className="w-full rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 py-2 px-3 text-xs font-semibold text-white text-left"
                >
                  🎒 Give Pocket Money (R200 · +Rel, +Trust)
                </button>
              </div>
            )}

            {selectedPerson.group === 'Friends' && (
              <button
                type="button"
                onClick={() => onRelationshipAction(selectedPerson.id, 'betray_friend')}
                className="w-full rounded-[14px] bg-red-500/15 hover:bg-red-500/25 border border-red-400/30 py-2.5 px-3 text-xs font-bold text-red-200 text-left"
              >
                🐍 Betray Friend Behind Their Back (+Cash, Trust drops to 0%)
              </button>
            )}
          </div>
        ) : (
          /* PEOPLE LIST + CHILDREN SECTION */
          <div className="flex-1 overflow-y-auto journal-scroll p-3.5 space-y-4">
            {filter !== 'Children' && (
              <div className="space-y-1.5">
                {nonChildrenContacts.map((person, contactIdx) => {
                  const pAge = getContactAge(person, sim.age);
                  const pType = getDisplayPersonType(person);
                  const npcTrans = getCareerNpcTransformation(activeCareerWorld, person.relation, contactIdx);
                  const barTone =
                    person.status >= 65
                      ? 'bg-gradient-to-r from-[#FF2D78] to-[#22C55E]'
                      : person.status >= 35
                      ? 'bg-[#F59E0B]'
                      : 'bg-[#EF4444]';
                  return (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => setSelectedPersonId(person.id)}
                      className="w-full p-2.5 text-left flex items-center justify-between gap-2.5 bg-white/[0.04] hover:bg-[#FF2D78]/10 border border-white/10 hover:border-[#FF2D78]/40 rounded-[16px] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <span className="text-2xl leading-none shrink-0 relative">
                          {getPersonEmoji(person.race, person.gender, person.appearance?.skinTone)}
                          {npcTrans.iconOverride && (
                            <span className="text-xs ml-0.5 align-bottom" aria-hidden="true">
                              {npcTrans.iconOverride}
                            </span>
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-extrabold text-white truncate">
                              {person.name}
                            </span>
                            <span
                              className={`rounded-full border px-1.5 py-0.2 text-[9.5px] font-bold ${getTypeBadgeClasses(
                                pType
                              )}`}
                            >
                              {pType}
                            </span>
                            {npcTrans.badgeText && (
                              <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-1.5 py-0.2 text-[9.5px] font-bold text-amber-200">
                                {npcTrans.badgeText}
                              </span>
                            )}
                            {person.wantsRevenge && (
                              <span className="text-[10px] font-extrabold text-red-400">
                                🔴 REVENGE
                              </span>
                            )}
                          </div>
                          <div className="text-[10.5px] text-white/65 truncate">
                            {person.relation} · {person.personality ?? 'Normal'} · Mood:{' '}
                            {getMoodEmoji(normalizeCharacterMood(person.mood))}{' '}
                            {normalizeCharacterMood(person.mood)} · Age {pAge}
                          </div>
                          <div className="mt-1 flex items-center gap-2">
                            <div className="flex-1 max-w-[130px] h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${barTone}`}
                                style={{ width: `${person.status}%` }}
                              />
                            </div>
                            <span className="text-[10.5px] font-mono font-bold text-white/80 tabular-nums">
                              {person.status}%
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-white bg-[#FF2D78] rounded-full px-3 py-1 shrink-0">
                        Interact
                      </span>
                    </button>
                  );
                })}
                {nonChildrenContacts.length === 0 && (
                  <p className="py-5 text-center text-xs text-white/50">
                    No one in this group yet. Tap + Meet New or Ask Out someone!
                  </p>
                )}
              </div>
            )}

            {/* CHILDREN SECTION UNDER PEOPLE */}
            {(filter === 'All' || filter === 'Children') && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between px-0.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FF6AA1] flex items-center gap-1.5">
                    <span>👶 Children ({childrenList.length})</span>
                  </h4>
                </div>
                {childrenList.length === 0 ? (
                  <div className="rounded-[16px] bg-white/[0.04] border border-dashed border-white/15 p-3.5 text-center text-[11px] text-white/55">
                    No babies or children yet. Use ❤️ Make Love with someone for a 50% baby chance!
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {childrenList.map((kid) => {
                      const kidAge = getContactAge(kid, sim.age);
                      const parentDisplay = kid.parentName ?? sim.partner ?? 'Unknown';
                      return (
                        <button
                          key={kid.id}
                          type="button"
                          onClick={() => setSelectedPersonId(kid.id)}
                          className="w-full p-2.5 text-left flex items-center justify-between gap-2.5 bg-pink-500/10 hover:bg-pink-500/20 border border-[#FF2D78]/35 rounded-[16px] transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <span className="text-2xl leading-none shrink-0">
                              {kidAge <= 2
                                ? '👶'
                                : getPersonEmoji(kid.race, kid.gender, kid.appearance?.skinTone)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-extrabold text-white truncate">
                                  {kid.name}
                                </span>
                                <span className="rounded-full bg-[#FF2D78]/25 border border-[#FF2D78]/50 px-1.5 py-0.2 text-[9.5px] font-bold text-pink-200">
                                  {kid.relation}
                                </span>
                                {kid.isSick && (
                                  <span className="text-[10px] font-bold text-amber-300">🤒 Sick</span>
                                )}
                              </div>
                              <div className="text-[10.5px] text-white/75">
                                Age {kidAge} · Parent: <span className="font-semibold text-pink-200">{parentDisplay}</span>
                              </div>
                              <div className="mt-1 flex items-center gap-2">
                                <div className="flex-1 max-w-[130px] h-1.5 rounded-full bg-white/10 overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#FF2D78] to-[#22C55E]"
                                    style={{ width: `${kid.status}%` }}
                                  />
                                </div>
                                <span className="text-[10.5px] font-mono font-bold text-white/80 tabular-nums">
                                  {kid.status}%
                                </span>
                              </div>
                            </div>
                          </div>
                          <span className="text-[11px] font-bold text-white bg-[#FF2D78] rounded-full px-3 py-1 shrink-0">
                            Open
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* COMMUNITY SECTION — only people actually met through events */}
            {filter === 'All' && (
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between px-0.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                    <span>🏘️ Community ({(sim.communityPeople ?? []).length})</span>
                  </h4>
                </div>
                {(!sim.communityPeople || sim.communityPeople.length === 0) ? (
                  <div className="rounded-[16px] bg-white/[0.04] border border-dashed border-white/15 p-3.5 text-center text-[11px] text-white/55">
                    No community yet. Grow Age and meet people.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {sim.communityPeople.map((person) => (
                      <div
                        key={person.id}
                        className="rounded-[16px] bg-white/[0.04] border border-white/10 p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2.5">
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <span className="text-2xl leading-none shrink-0">{person.emoji}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-extrabold text-white truncate">
                                  {person.name}
                                </span>
                                <span className="rounded-full bg-cyan-500/20 border border-cyan-400/40 px-1.5 py-0.5 text-[9.5px] font-bold text-cyan-200">
                                  {person.role}
                                </span>
                              </div>
                              <div className="text-[10.5px] text-white/60 truncate mt-0.5">
                                {person.lastInteraction}
                              </div>
                            </div>
                          </div>
                          <span className="text-[11px] font-mono font-bold text-emerald-300 tabular-nums shrink-0">
                            {person.relationship}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                            style={{ width: `${Math.max(0, Math.min(100, person.relationship))}%` }}
                          />
                        </div>
                        {onCommunityAction && (
                          <div className="flex items-center gap-1.5 pt-0.5">
                            <button
                              type="button"
                              onClick={() => onCommunityAction(person.id, 'greet')}
                              className="flex-1 rounded-lg bg-white/10 hover:bg-white/20 py-1.5 text-[10.5px] font-bold text-white"
                            >
                              👋 Greet
                            </button>
                            <button
                              type="button"
                              onClick={() => onCommunityAction(person.id, 'chat')}
                              className="flex-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/35 py-1.5 text-[10.5px] font-bold text-cyan-100"
                            >
                              💬 Chat
                            </button>
                            <button
                              type="button"
                              onClick={() => onCommunityAction(person.id, 'help')}
                              className="flex-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/35 py-1.5 text-[10.5px] font-bold text-emerald-100"
                            >
                              🤝 Help R20
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* MAKE LOVE CONFIRMATION POP-UP */}
        {confirmMakeLoveFor && (
          <div
            onClick={() => setConfirmMakeLoveFor(null)}
            className="absolute inset-0 z-20 flex items-center justify-center p-5 bg-black/70 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[300px] rounded-[22px] bg-[#1A1A22] border-2 border-[#FF2D78] p-5 text-center space-y-3 shadow-[0_18px_48px_rgba(255,45,120,0.35)]"
            >
              <div className="text-4xl leading-none">❤️</div>
              <h4 className="text-base font-black text-white">
                Make love with {confirmMakeLoveFor.name}?
              </h4>
              <p className="text-xs text-white/70">
                50% chance a baby is born, otherwise +10% Relationship.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setConfirmMakeLoveFor(null)}
                  className="rounded-full bg-white/10 hover:bg-white/20 border border-white/20 py-2.5 text-xs font-bold text-white"
                >
                  No
                </button>
                <button
                  type="button"
                  onClick={confirmMakeLove}
                  className="rounded-full bg-[#FF2D78] hover:bg-[#e6246a] py-2.5 text-xs font-black text-white shadow-[0_6px_18px_rgba(255,45,120,0.45)]"
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ACTION RESULT ALERT POP-UP */}
        {actionAlert && (
          <div
            onClick={() => setActionAlert(null)}
            className="absolute inset-0 z-30 flex items-center justify-center p-5 bg-black/70 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[310px] rounded-[22px] bg-[#1A1A22] border-2 p-5 text-center space-y-3 shadow-[0_20px_50px_rgba(0,0,0,0.75)] ${
                actionAlert.tone === 'bad'
                  ? 'border-red-400/80'
                  : actionAlert.tone === 'milestone'
                  ? 'border-[#FF2D78]'
                  : 'border-[#FF2D78]/75'
              }`}
            >
              <div className="text-4xl leading-none">{actionAlert.emoji}</div>
              <h4 className="text-base font-black text-white">{actionAlert.title}</h4>
              <p className="text-xs text-white/85 leading-relaxed">{actionAlert.msg}</p>
              {actionAlert.badges.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {actionAlert.badges.map((b, i) => (
                    <span
                      key={i}
                      className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                        b.includes('-') && !b.includes('None')
                          ? 'bg-red-500/20 border border-red-400/40 text-red-200'
                          : 'bg-[#FF2D78]/20 border border-[#FF2D78]/45 text-pink-200'
                      }`}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => setActionAlert(null)}
                className="w-full rounded-full bg-[#FF2D78] hover:bg-[#e6246a] py-2.5 text-xs font-black text-white shadow-[0_8px_20px_rgba(255,45,120,0.4)] active:scale-[0.98] transition-all"
              >
                OK
              </button>
            </div>
          </div>
        )}
      </div>
  );

  if (mode === 'panel') {
    return panelBody;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="People and Family"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-md"
    >
      {panelBody}
    </div>
  );
};
