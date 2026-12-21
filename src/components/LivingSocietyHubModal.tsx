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
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-2xl h-[92vh] sm:h-[86vh] bg-[#111827] text-white rounded-t-3xl sm:rounded-3xl border border-white/15 flex flex-col overflow-hidden shadow-2xl">
        {/* Top Bar */}
        <div className="shrink-0 px-4 py-3 border-b border-white/15 bg-[#0F172A] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-base font-bold truncate">Living Society</h2>
            <p className="text-[11px] text-slate-300 truncate">
              1,640 contextual actions · {formatRand(sim.money)} · Age {sim.age}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Living Society"
            className="min-h-[44px] min-w-[44px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search + View Mode Switch */}
        <div className="shrink-0 px-4 py-2.5 border-b border-white/10 bg-[#111827] space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search actions by name or code (e.g. stokvel, lobola, 0401)..."
              className="w-full bg-slate-900 border border-white/15 rounded-xl pl-9 pr-8 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white px-1"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setViewTab('RECOMMENDED');
                  setActiveAction(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  viewTab === 'RECOMMENDED'
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                For You Now
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewTab('CATEGORIES');
                  setActiveAction(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  viewTab === 'CATEGORIES'
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                Categories (41)
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewTab('NPC_MEMORY');
                  setActiveAction(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  viewTab === 'NPC_MEMORY'
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                NPC Memory
              </button>
            </div>

            {viewTab !== 'NPC_MEMORY' && (
              <div className="flex items-center gap-1 text-[11px]">
                {(['ELIGIBLE', 'FREE', 'ALL'] as EligibilityFilter[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setEligFilter(f)}
                    className={`px-2.5 py-1 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                      eligFilter === f
                        ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/50'
                        : 'bg-slate-900 text-slate-300 border border-white/10 hover:text-white'
                    }`}
                  >
                    {f === 'ELIGIBLE' ? 'Eligible Now' : f === 'FREE' ? 'Free' : 'All'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Main Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-3 journal-scroll">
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
            <div className="rounded-2xl bg-slate-900/90 border border-white/15 p-4 space-y-3">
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
            <div className="space-y-2.5">
              {society.lastAutonomyNote && (
                <div className="rounded-xl bg-sky-500/15 border border-sky-400/30 px-3 py-2 text-xs text-sky-100">
                  Latest NPC Autonomy Update: {society.lastAutonomyNote}
                </div>
              )}
              {npcListWithProfiles.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-400">
                  No contacts yet. Try action #1601 (Meet new NPC) in NPC Society!
                </div>
              ) : (
                npcListWithProfiles.map(({ contact, profile }) => (
                  <div
                    key={contact.id}
                    className="rounded-2xl bg-slate-900/75 border border-white/10 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-bold text-sm">
                        {getPersonEmoji(contact.race, contact.gender)} {contact.name}
                      </div>
                      <span className="text-xs font-mono text-emerald-300 tabular-nums">
                        {contact.status}% Rel · Trust {contact.trust ?? 50}%
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-300">
                      {contact.relation} · Age {getContactAge(contact, sim.age)} · {profile.occupation} ·{' '}
                      {profile.hometown}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Interest: {profile.interest} · Goal: {profile.personalGoal}
                      {profile.debtOwedToPlayer > 0
                        ? ` · Owes you ${formatRand(profile.debtOwedToPlayer)}`
                        : ''}
                    </div>
                    {profile.memories.length > 0 && (
                      <div className="pt-1 border-t border-white/10 space-y-0.5">
                        {profile.memories.slice(0, 3).map((mem) => (
                          <div key={mem.id} className="text-[11px] text-slate-200">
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
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
                    <button
                      type="button"
                      onClick={() => setSelectedGroup('ALL')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                        selectedGroup === 'ALL'
                          ? 'bg-white text-slate-950'
                          : 'bg-slate-900 text-slate-300 border border-white/10'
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
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                          selectedGroup === g
                            ? 'bg-white text-slate-950'
                            : 'bg-slate-900 text-slate-300 border border-white/10'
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
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          selectedCategory === cat.id
                            ? 'bg-sky-500 text-white'
                            : 'bg-slate-900 text-slate-300 border border-white/10 hover:text-white'
                        }`}
                      >
                        {cat.emoji} {cat.label}
                      </button>
                    ))}
                  </div>

                  <div className="text-xs text-slate-300 px-1">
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

              {/* Action List */}
              {visibleActions.length === 0 ? (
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
                <div className="divide-y divide-white/10">
                  {visibleActions.map((act) => {
                    const elig = evaluateActionEligibility(sim, act);
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => handleOpenAction(act)}
                        className={`w-full text-left py-2.5 px-2 hover:bg-white/[0.04] transition-colors flex items-center justify-between gap-3 ${
                          !elig.eligible ? 'opacity-65' : ''
                        }`}
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                              #{act.code}
                            </span>
                            <span className="text-sm font-semibold text-white truncate">
                              {act.title}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400 flex items-center gap-2 flex-wrap">
                            <span>{act.category.replace(/_/g, ' ')}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {act.durationLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={act.costZar > 0 ? 'text-emerald-300 font-semibold' : ''}>
                              {act.costZar === 0 ? 'Free' : formatRand(act.costZar)}
                            </span>
                            {!elig.eligible && elig.reason && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-amber-300">{elig.reason}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${
                            elig.eligible
                              ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                              : 'bg-slate-800 text-slate-400 border border-white/10'
                          }`}
                        >
                          {elig.eligible ? 'Open' : 'Locked'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
