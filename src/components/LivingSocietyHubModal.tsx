import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Filter,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  ensureLivingSocietyState,
  ensureNpcProfile,
  evaluateActionEligibility,
  executeSocietyAction,
  getActionsByCategory,
  getContextualRecommendedActions,
  getEligibleTargetsForAction,
  LIVING_SOCIETY_CATALOG,
  updateGamblingSafetySettings,
} from '../game/livingSocietyEngine';
import {
  SOCIETY_CATEGORIES,
  SocietyActionDef,
  SocietyCategoryId,
  SocietyCategoryMeta,
} from '../game/livingSocietyTypes';
import { formatRand, getContactAge, getPersonEmoji, SimState } from '../game/mylife';
import { PetsCategoryBrowser } from './PetsCategoryBrowser';

interface LivingSocietyHubModalProps {
  sim: SimState;
  initialCategory?: SocietyCategoryId | 'RECOMMENDED';
  initialTargetContactId?: string;
  onUpdateSim: (nextSim: SimState, notice?: string) => void;
  onClose: () => void;
}

type ViewTab = 'RECOMMENDED' | 'CATEGORIES' | 'NPC_MEMORY';
type EligibilityFilter = 'ELIGIBLE' | 'FREE' | 'ALL';

const GROUP_NAMES: SocietyCategoryMeta['group'][] = [
  'People & Life',
  'Education & Career',
  'Economy & Assets',
  'Health & Lifestyle',
  'Society & World',
];

export const LivingSocietyHubModal: React.FC<LivingSocietyHubModalProps> = ({
  sim,
  initialCategory = 'RECOMMENDED',
  initialTargetContactId,
  onUpdateSim,
  onClose,
}) => {
  const [viewTab, setViewTab] = useState<ViewTab>(
    initialCategory === 'RECOMMENDED' ? 'RECOMMENDED' : 'CATEGORIES'
  );
  const [selectedGroup, setSelectedGroup] = useState<SocietyCategoryMeta['group'] | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<SocietyCategoryId>(
    initialCategory === 'RECOMMENDED' ? 'FAMILY' : initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [eligFilter, setEligFilter] = useState<EligibilityFilter>('ELIGIBLE');
  const [activeAction, setActiveAction] = useState<SocietyActionDef | null>(null);
  const [selectedTargetId, setSelectedTargetId] = useState<string>(initialTargetContactId ?? '');
  const [consentChecked, setConsentChecked] = useState<boolean>(true);
  const [visibleLimit, setVisibleLimit] = useState<number>(50);
  const [lastOutcome, setLastOutcome] = useState<{
    ok: boolean;
    title: string;
    message: string;
    notice?: string;
    effects: string[];
  } | null>(null);

  const society = useMemo(() => ensureLivingSocietyState(sim), [sim]);

  const categoriesInGroup = useMemo(() => {
    if (selectedGroup === 'ALL') return SOCIETY_CATEGORIES;
    return SOCIETY_CATEGORIES.filter((c) => c.group === selectedGroup);
  }, [selectedGroup]);

  const activeCategoryMeta = useMemo(
    () => SOCIETY_CATEGORIES.find((c) => c.id === selectedCategory) ?? SOCIETY_CATEGORIES[0],
    [selectedCategory]
  );

  // Never dump all 1,640 items blindly: search across 1,640 ONLY when user types >= 2 chars; otherwise show curated category or contextual picks
  const visibleActions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let pool: SocietyActionDef[];

    if (q.length >= 2) {
      pool = LIVING_SOCIETY_CATALOG.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.code.includes(q) ||
          a.category.toLowerCase().replace(/_/g, ' ').includes(q) ||
          a.localizedFlavor.toLowerCase().includes(q)
      ).slice(0, 80);
    } else if (viewTab === 'RECOMMENDED') {
      pool = getContextualRecommendedActions(sim, 24);
    } else {
      pool = getActionsByCategory(selectedCategory);
    }

    return pool.filter((action) => {
      if (eligFilter === 'FREE' && action.costZar > 0) return false;
      if (eligFilter === 'ELIGIBLE') {
        return evaluateActionEligibility(sim, action).eligible;
      }
      return true;
    });
  }, [searchQuery, viewTab, selectedCategory, eligFilter, sim]);

  const npcListWithProfiles = useMemo(() => {
    return (sim.contacts ?? [])
      .filter((c) => c.alive !== false)
      .map((c) => ({
        contact: c,
        profile: ensureNpcProfile(structuredClone(society), c),
      }));
  }, [sim.contacts, society]);

  const handleOpenAction = (action: SocietyActionDef) => {
    const targets = getEligibleTargetsForAction(sim, action);
    setActiveAction(action);
    setLastOutcome(null);
    setConsentChecked(true);
    if (initialTargetContactId && targets.some((t) => t.id === initialTargetContactId)) {
      setSelectedTargetId(initialTargetContactId);
    } else {
      setSelectedTargetId(targets[0]?.id ?? '');
    }
  };

  const handleExecute = (action: SocietyActionDef) => {
    const res = executeSocietyAction(sim, action.id, {
      targetContactId: selectedTargetId || undefined,
      consentConfirmed: action.requiresConsent ? consentChecked : true,
    });
    if (!res.ok) {
      setLastOutcome({
        ok: false,
        title: action.title,
        message: res.message,
        effects: [],
      });
      return;
    }
    onUpdateSim(res.state, res.message);
    setLastOutcome({
      ok: true,
      title: `[${action.code}] ${action.title}`,
      message: res.message,
      notice: res.noticeBanner,
      effects: res.effectsSummary,
    });
  };

  const activeTargets = activeAction ? getEligibleTargetsForAction(sim, activeAction) : [];
  const activeEligibility = activeAction ? evaluateActionEligibility(sim, activeAction) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Living Society"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92dvh] bg-[#0F1115] text-white rounded-[16px] border border-[#2A2E38] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Sticky Top Section: Header + Search + Tabs + Filters */}
        <div className="sticky top-0 z-20 shrink-0 bg-[#0F1115] border-b border-[#2A2E38]">
          <header className="px-4 py-3 border-b border-[#2A2E38] bg-[#0F1115] flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h2 className="text-[20px] font-bold leading-[1.25] whitespace-normal break-words">
                Living Society
              </h2>
              <p className="text-[13px] text-[#9AA3B2] tabular-nums leading-[1.35] mt-0.5 whitespace-normal break-words">
                Age {sim.age} · Wallet:{' '}
                <span className="text-[#22C55E] font-semibold">{formatRand(sim.money)}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Living Society"
              className="w-11 h-11 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] flex items-center justify-center shrink-0 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </header>

          {/* Search + View Mode Switch */}
          <div className="px-4 py-3 bg-[#0F1115] space-y-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-[#9AA3B2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleLimit(50);
                }}
                placeholder="Search actions by name or code (e.g. stokvel, lobola, 0401)..."
                className="w-full min-h-[42px] bg-[#1A1D24] border border-[#2A2E38] rounded-[12px] pl-9 pr-14 py-2 text-[13px] text-white placeholder:text-[#9AA3B2] focus:outline-none focus:border-[#3B82F6]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setVisibleLimit(50);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-[#9AA3B2] hover:text-white px-1"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#1A1D24] border border-[#2A2E38] rounded-full w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    setViewTab('RECOMMENDED');
                    setActiveAction(null);
                    setVisibleLimit(50);
                  }}
                  className={`min-h-[38px] px-3 rounded-full text-[12px] font-bold whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 ${
                    viewTab === 'RECOMMENDED'
                      ? 'bg-white text-black'
                      : 'text-[#9AA3B2] hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>For You</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewTab('CATEGORIES');
                    setActiveAction(null);
                    setVisibleLimit(50);
                  }}
                  className={`min-h-[38px] px-3 rounded-full text-[12px] font-bold whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 ${
                    viewTab === 'CATEGORIES'
                      ? 'bg-white text-black'
                      : 'text-[#9AA3B2] hover:text-white'
                  }`}
                >
                  <Filter className="w-3.5 h-3.5 shrink-0" />
                  <span>Categories</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewTab('NPC_MEMORY');
                    setActiveAction(null);
                    setVisibleLimit(50);
                  }}
                  className={`min-h-[38px] px-3 rounded-full text-[12px] font-bold whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 ${
                    viewTab === 'NPC_MEMORY'
                      ? 'bg-white text-black'
                      : 'text-[#9AA3B2] hover:text-white'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span>NPCs</span>
                </button>
              </div>

              {viewTab !== 'NPC_MEMORY' && (
                <div className="flex items-center gap-1.5 text-[12px]">
                  {(['ELIGIBLE', 'FREE', 'ALL'] as EligibilityFilter[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        setEligFilter(f);
                        setVisibleLimit(50);
                      }}
                      className={`min-h-[34px] px-3 rounded-full font-semibold whitespace-nowrap transition-colors ${
                        eligFilter === f
                          ? 'bg-[#22C55E] text-black'
                          : 'bg-[#1A1D24] text-[#9AA3B2] border border-[#2A2E38] hover:text-white'
                      }`}
                    >
                      {f === 'ELIGIBLE' ? 'Eligible' : f === 'FREE' ? 'Free' : 'All'}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Body */}
        <div className="mz-modal-scroll flex flex-col gap-3">
          {/* Result Banner */}
          {lastOutcome && (
            <div
              className={`rounded-2xl p-3.5 border space-y-1.5 ${
                lastOutcome.ok
                  ? 'bg-emerald-500/15 border-emerald-400/40'
                  : 'bg-red-500/15 border-red-400/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  {lastOutcome.ok ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                  )}
                  <span>{lastOutcome.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLastOutcome(null)}
                  className="text-xs text-slate-300 hover:text-white"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-xs text-slate-100 leading-relaxed">{lastOutcome.message}</p>
              {lastOutcome.effects.length > 0 && (
                <div className="text-[11px] font-semibold text-emerald-300 tabular-nums">
                  {lastOutcome.effects.join(' · ')}
                </div>
              )}
              {lastOutcome.notice && (
                <div className="text-[11px] text-amber-200/90 pt-1 border-t border-white/10">
                  {lastOutcome.notice}
                </div>
              )}
            </div>
          )}

          {/* Action Inspector View */}
          {activeAction ? (
            <div className="list-item rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-sky-300">
                  #{activeAction.code} · {activeAction.category.replace(/_/g, ' ')}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveAction(null)}
                  className="text-xs text-slate-300 hover:text-white underline"
                >
                  ← Back to list
                </button>
              </div>

              <div>
                <h3 className="text-lg font-bold">{activeAction.title}</h3>
                <p className="text-xs text-slate-300 mt-1">{activeAction.localizedFlavor}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-black/30 rounded-xl p-3 border border-white/10">
                <div>
                  <div className="text-[10px] text-slate-400">Cost (ZAR)</div>
                  <div className="font-bold tabular-nums text-emerald-300">
                    {activeAction.costZar === 0 ? 'Free' : formatRand(activeAction.costZar)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Duration</div>
                  <div className="font-bold">{activeAction.durationLabel}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Age Rule</div>
                  <div className="font-bold tabular-nums">
                    {activeAction.minAge}–{activeAction.maxAge}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Cooldown</div>
                  <div className="font-bold tabular-nums">
                    {activeAction.cooldownTurns === 0
                      ? 'None'
                      : `${activeAction.cooldownTurns} step${activeAction.cooldownTurns > 1 ? 's' : ''}`}
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-300 space-y-1">
                <div>
                  <span className="text-slate-400">Actor / Target:</span> You →{' '}
                  <span className="font-semibold capitalize">{activeAction.targetType}</span>
                </div>
                <div>
                  <span className="text-slate-400">Prerequisites:</span> {activeAction.prereqLabel}
                </div>
              </div>

              {/* Target NPC Selector */}
              {activeTargets.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <label className="block text-xs font-semibold text-slate-200">
                    Select Person ({activeTargets.length} eligible)
                  </label>
                  <select
                    value={selectedTargetId}
                    onChange={(e) => setSelectedTargetId(e.target.value)}
                    className="w-full bg-slate-950 border border-white/20 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {activeTargets.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.relation} · Age {getContactAge(t, sim.age)} · {t.status}% Rel)
                      </option>
                    ))}
                  </select>
                  {selectedTargetId && society.npcProfiles[selectedTargetId]?.memories?.[0] && (
                    <div className="text-[11px] text-sky-200/80">
                      Last memory: {society.npcProfiles[selectedTargetId].memories[0].summary}
                    </div>
                  )}
                </div>
              )}

              {/* Consent gate for dating/marriage/sensitive actions */}
              {activeAction.requiresConsent && (
                <label className="flex items-center gap-2.5 text-xs bg-pink-500/10 border border-pink-400/30 rounded-xl p-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="rounded accent-pink-500"
                  />
                  <span>Confirm mutual consent and respect boundaries</span>
                </label>
              )}

              {/* Simulation disclaimer */}
              {activeAction.simulationNotice && (
                <div className="text-[11px] text-amber-200/90 bg-amber-500/10 border border-amber-400/25 rounded-xl px-3 py-2">
                  {activeAction.simulationNotice === 'health' &&
                    'Simulated gameplay health feedback only — not real medical or clinical advice.'}
                  {activeAction.simulationNotice === 'gambling' &&
                    '18+ virtual currency simulation only — no real cash-out. Limits and self-exclusion enforced.'}
                  {activeAction.simulationNotice === 'civic' &&
                    'Simplified SA civic/legal simulation — verify official rules separately.'}
                  {activeAction.simulationNotice === 'crime' &&
                    'Abstract consequence-based simulation — increases SAPS risk and criminal record.'}
                </div>
              )}

              {activeEligibility && !activeEligibility.eligible && (
                <div className="text-xs text-red-300 flex items-center gap-2 bg-red-500/10 border border-red-400/25 rounded-xl px-3 py-2">
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>{activeEligibility.reason}</span>
                </div>
              )}

              <button
                type="button"
                disabled={!activeEligibility?.eligible}
                onClick={() => handleExecute(activeAction)}
                className={`w-full min-h-[44px] rounded-xl font-bold text-sm transition-colors ${
                  activeEligibility?.eligible
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                    : 'bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                {activeEligibility?.eligible
                  ? `Perform Action${activeAction.costZar > 0 ? ` (${formatRand(activeAction.costZar)})` : ''}`
                  : 'Action Locked'}
              </button>
            </div>
          ) : viewTab === 'NPC_MEMORY' ? (
            <div className="mz-list">
              {society.lastAutonomyNote && (
                <div className="list-item rounded-[14px] bg-[#1A1D24] border border-[#3B82F6]/45 px-4 py-3 text-[13px] text-[#BFDBFE] leading-[1.4]">
                  Latest NPC Autonomy Update: {society.lastAutonomyNote}
                </div>
              )}
              {npcListWithProfiles.length === 0 ? (
                <div className="list-item rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] text-center py-8 px-4 text-[13px] text-[#9AA3B2]">
                  No contacts yet. Try action #1601 (Meet new NPC) in NPC Society!
                </div>
              ) : (
                npcListWithProfiles.map(({ contact, profile }) => (
                  <div
                    key={contact.id}
                    className="list-item rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] p-4 flex flex-col gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[15px] font-bold text-white leading-[1.35] min-w-0 whitespace-normal break-words">
                        {getPersonEmoji(contact.race, contact.gender)} {contact.name}
                      </div>
                      <span className="text-[12px] font-mono font-semibold text-[#22C55E] tabular-nums shrink-0 text-right">
                        {contact.status}% Rel · Trust {contact.trust ?? 50}%
                      </span>
                    </div>
                    <div className="text-[13px] text-[#9AA3B2] leading-[1.4] whitespace-normal break-words">
                      {contact.relation} · Age {getContactAge(contact, sim.age)} · {profile.occupation} ·{' '}
                      {profile.hometown}
                    </div>
                    <div className="text-[13px] text-[#9AA3B2] leading-[1.4] whitespace-normal break-words">
                      Interest: {profile.interest} · Goal: {profile.personalGoal}
                      {profile.debtOwedToPlayer > 0
                        ? ` · Owes you ${formatRand(profile.debtOwedToPlayer)}`
                        : ''}
                    </div>
                    {profile.memories.length > 0 && (
                      <div className="pt-2 mt-1 border-t border-[#2A2E38] flex flex-col gap-1">
                        {profile.memories.slice(0, 3).map((mem) => (
                          <div
                            key={mem.id}
                            className="text-[12px] text-[#D1D5DB] leading-[1.4] whitespace-normal break-words"
                          >
                            • Age {mem.age}: {mem.summary}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          ) : (
            <>
              {/* Category Browser Controls */}
              {viewTab === 'CATEGORIES' && searchQuery.trim().length < 2 && (
                <div className="shrink-0 space-y-2.5">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGroup('ALL');
                        setVisibleLimit(50);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap shrink-0 ${
                        selectedGroup === 'ALL'
                          ? 'bg-white text-black'
                          : 'bg-[#1A1D24] text-[#9AA3B2] border border-[#2A2E38]'
                      }`}
                    >
                      All Groups
                    </button>
                    {GROUP_NAMES.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => {
                          setSelectedGroup(g);
                          const first = SOCIETY_CATEGORIES.find((c) => c.group === g);
                          if (first) setSelectedCategory(first.id);
                          setVisibleLimit(50);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap shrink-0 ${
                          selectedGroup === g
                            ? 'bg-white text-black'
                            : 'bg-[#1A1D24] text-[#9AA3B2] border border-[#2A2E38]'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
                    {categoriesInGroup.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setVisibleLimit(50);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          selectedCategory === cat.id
                            ? 'bg-[#3B82F6] text-white'
                            : 'bg-[#1A1D24] text-[#9AA3B2] border border-[#2A2E38] hover:text-white'
                        }`}
                      >
                        {cat.emoji} {cat.label}
                      </button>
                    ))}
                  </div>

                  <div className="text-[13px] text-[#9AA3B2] px-1 leading-[1.4]">
                    <span className="font-bold text-white">
                      {activeCategoryMeta.emoji} {activeCategoryMeta.label}
                    </span>{' '}
                    · {activeCategoryMeta.summary}
                  </div>
                </div>
              )}

              {/* Gambling Simulation Guardrails Banner */}
              {viewTab === 'CATEGORIES' &&
                selectedCategory === 'GAMBLING_SIMULATION' &&
                searchQuery.trim().length < 2 && (
                  <div className="rounded-2xl bg-amber-500/10 border border-amber-400/35 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-amber-200">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        18+ Virtual Gambling Simulation (No Cash-Out)
                      </span>
                      <span className="tabular-nums">
                        Limit: {formatRand(society.gambling.spendingLimitZar)}/step
                      </span>
                    </div>
                    <div className="text-[11px] text-amber-100/90 flex flex-wrap gap-3 tabular-nums">
                      <span>Spent this step: {formatRand(society.gambling.spentThisTurnZar)}</span>
                      <span>
                        Session: {society.gambling.spentMinutesThisTurn}/{society.gambling.sessionTimeLimitMins}m
                      </span>
                      <span>Virtual Gains: {formatRand(society.gambling.netVirtualGains)}</span>
                      <span>Virtual Losses: {formatRand(society.gambling.netVirtualLosses)}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSim(
                            updateGamblingSafetySettings(sim, {
                              spendingLimitZar: society.gambling.spendingLimitZar - 100,
                            }),
                            'Lowered virtual spending limit by R100.'
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/15 text-[11px] font-semibold hover:bg-slate-800"
                      >
                        Lower Limit (-R100)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSim(
                            updateGamblingSafetySettings(sim, { activateCooldownTurns: 2 }),
                            'Activated 2-step gambling cooldown.'
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/15 text-[11px] font-semibold hover:bg-slate-800"
                      >
                        2-Step Cooldown
                      </button>
                      <button
                        type="button"
                        disabled={society.gambling.selfExcluded}
                        onClick={() =>
                          onUpdateSim(
                            updateGamblingSafetySettings(sim, { activateSelfExclusion: true }),
                            'Self-exclusion activated for gambling simulation.'
                          )
                        }
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                          society.gambling.selfExcluded
                            ? 'bg-red-500/30 border-red-400/50 text-red-200'
                            : 'bg-red-600/80 border-red-400 text-white hover:bg-red-500'
                        }`}
                      >
                        {society.gambling.selfExcluded ? 'Self-Excluded Active' : 'Self-Exclude'}
                      </button>
                    </div>
                  </div>
                )}

              {/* Dedicated Pets Category Menu & Sub-Lists (Layout Only) */}
              {viewTab === 'CATEGORIES' &&
              selectedCategory === 'PETS' &&
              searchQuery.trim().length < 2 ? (
                <PetsCategoryBrowser
                  sim={sim}
                  actions={getActionsByCategory('PETS')}
                  onSelectAction={handleOpenAction}
                />
              ) : visibleActions.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <p className="text-xs text-slate-300">
                    No actions match your current filter ({eligFilter === 'ELIGIBLE' ? 'Eligible Now' : eligFilter}).
                  </p>
                  {eligFilter !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setEligFilter('ALL')}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-semibold text-sky-300 hover:bg-slate-700"
                    >
                      Show All Actions (Including Locked)
                    </button>
                  )}
                </div>
              ) : (
                <div className="mz-list">
                  {visibleActions.slice(0, visibleLimit).map((act) => {
                    const elig = evaluateActionEligibility(sim, act);
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => handleOpenAction(act)}
                        className="list-item w-full p-4 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] hover:bg-[#21252F] text-left flex items-center gap-3 transition-colors"
                      >
                        <div className="min-w-0 flex-1 flex flex-col gap-1">
                          <div
                            className={`text-[15px] font-semibold leading-[1.35] whitespace-normal break-words ${
                              elig.eligible ? 'text-white' : 'text-[#9AA3B2]'
                            }`}
                          >
                            <span className="text-[12px] font-mono text-[#9AA3B2] tabular-nums mr-1.5">
                              #{act.code}
                            </span>
                            {act.title}
                          </div>
                          <div className="text-[13px] text-[#9AA3B2] flex items-center gap-2 flex-wrap leading-[1.4]">
                            <span>{act.category.replace(/_/g, ' ')}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 shrink-0" />
                              {act.durationLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={act.costZar > 0 ? 'text-[#22C55E] font-semibold' : ''}>
                              {act.costZar === 0 ? 'Free' : formatRand(act.costZar)}
                            </span>
                            {!elig.eligible && elig.reason && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#FACC15]">{elig.reason}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 min-w-[76px] h-[40px] px-3 rounded-full flex items-center justify-center text-[13px] font-bold ${
                            elig.eligible
                              ? 'bg-[#3B82F6] text-white'
                              : 'bg-[#2A2E38] text-[#9AA3B2]'
                          }`}
                        >
                          {elig.eligible ? 'Open' : 'Locked'}
                        </span>
                      </button>
                    );
                  })}
                  {visibleActions.length > visibleLimit && (
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((prev) => prev + 50)}
                      className="list-item w-full min-h-[48px] rounded-[14px] bg-[#1A1D24] border border-[#2A2E38] hover:bg-[#21252F] text-[14px] font-bold text-[#3B82F6] flex items-center justify-center"
                    >
                      Load More ({visibleActions.length - visibleLimit} remaining)
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
