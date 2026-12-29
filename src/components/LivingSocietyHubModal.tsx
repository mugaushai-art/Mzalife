import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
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
  initialCategory?: SocietyCategoryId | 'RECOMMENDED' | 'GRID';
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

function getCategoryEmoji(catId: SocietyCategoryId): string {
  return SOCIETY_CATEGORIES.find((c) => c.id === catId)?.emoji ?? '🎯';
}

export const LivingSocietyHubModal: React.FC<LivingSocietyHubModalProps> = ({
  sim,
  initialCategory = 'GRID',
  initialTargetContactId,
  onUpdateSim,
  onClose,
}) => {
  const [viewTab, setViewTab] = useState<ViewTab>(
    initialCategory === 'RECOMMENDED' ? 'RECOMMENDED' : 'CATEGORIES'
  );
  const [showingCategoryList, setShowingCategoryList] = useState<boolean>(
    initialCategory !== 'GRID' && initialCategory !== 'RECOMMENDED'
  );
  const [selectedGroup, setSelectedGroup] = useState<SocietyCategoryMeta['group'] | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<SocietyCategoryId>(
    initialCategory === 'GRID' || initialCategory === 'RECOMMENDED' ? 'DATING' : initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [eligFilter, setEligFilter] = useState<EligibilityFilter>('ELIGIBLE');
  const [activeAction, setActiveAction] = useState<SocietyActionDef | null>(null);
  const [selectedTargetId, setSelectedTargetId] = useState<string>(initialTargetContactId ?? '');
  const [consentChecked, setConsentChecked] = useState<boolean>(true);
  const [visibleLimit, setVisibleLimit] = useState<number>(40);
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

  const isSearching = searchQuery.trim().length >= 2;

  const visibleActions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let pool: SocietyActionDef[];

    if (q.length >= 2) {
      pool = LIVING_SOCIETY_CATALOG.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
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
    // Stamp newest log entry with sectionId: 'activities' for Back to Activities pill
    const updatedLogs = [...res.state.logs];
    if (updatedLogs.length > sim.logs.length) {
      const lastIdx = updatedLogs.length - 1;
      updatedLogs[lastIdx] = {
        ...updatedLogs[lastIdx],
        sectionId: updatedLogs[lastIdx].sectionId ?? 'activities',
      };
    }
    const stampedState: SimState = { ...res.state, logs: updatedLogs };
    onUpdateSim(stampedState, res.message);
    setLastOutcome({
      ok: true,
      title: action.title,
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
      aria-label="Activities"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90dvh] bg-[#0F1115] text-white rounded-[20px] border border-[#2A2E38] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Dedicated Solid Top Header — Never Overlapped */}
        <div className="shrink-0 bg-[#0F1115] border-b border-[#2A2E38] z-10">
          <header className="px-4 py-3 border-b border-[#2A2E38] flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h2 className="text-[20px] font-bold leading-tight text-white truncate">
                🎯 Activities
              </h2>
              <p className="text-[12.5px] text-[#9AA3B2] tabular-nums leading-snug mt-0.5 truncate">
                Age {sim.age} · Wallet:{' '}
                <span className="text-[#22C55E] font-semibold">{formatRand(sim.money)}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Activities"
              className="w-10 h-10 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] flex items-center justify-center shrink-0 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </header>

          {/* Compact Search + Tabs + Filters */}
          <div className="px-4 py-2.5 space-y-2 bg-[#0F1115]">
            <div className="relative">
              <Search className="w-4 h-4 text-[#9AA3B2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleLimit(40);
                }}
                placeholder="Search activities (dating, gym, clinic, music...)"
                className="w-full h-[38px] bg-[#1A1D24] border border-[#2A2E38] rounded-[12px] pl-9 pr-14 text-[13px] text-white placeholder:text-[#9AA3B2] focus:outline-none focus:border-[#3B82F6]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setVisibleLimit(40);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11.5px] font-semibold text-[#9AA3B2] hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#1A1D24] border border-[#2A2E38] rounded-full">
                <button
                  type="button"
                  onClick={() => {
                    setViewTab('CATEGORIES');
                    setShowingCategoryList(false);
                    setActiveAction(null);
                    setVisibleLimit(40);
                  }}
                  className={`h-[32px] px-3 rounded-full text-[11.5px] font-bold whitespace-nowrap flex items-center justify-center gap-1 transition-colors ${
                    viewTab === 'CATEGORIES'
                      ? 'bg-white text-black'
                      : 'text-[#9AA3B2] hover:text-white'
                  }`}
                >
                  <Filter className="w-3 h-3 shrink-0" />
                  <span>Categories</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewTab('RECOMMENDED');
                    setActiveAction(null);
                    setVisibleLimit(40);
                  }}
                  className={`h-[32px] px-3 rounded-full text-[11.5px] font-bold whitespace-nowrap flex items-center justify-center gap-1 transition-colors ${
                    viewTab === 'RECOMMENDED'
                      ? 'bg-white text-black'
                      : 'text-[#9AA3B2] hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>For You</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewTab('NPC_MEMORY');
                    setActiveAction(null);
                    setVisibleLimit(40);
                  }}
                  className={`h-[32px] px-3 rounded-full text-[11.5px] font-bold whitespace-nowrap flex items-center justify-center gap-1 transition-colors ${
                    viewTab === 'NPC_MEMORY'
                      ? 'bg-white text-black'
                      : 'text-[#9AA3B2] hover:text-white'
                  }`}
                >
                  <Users className="w-3 h-3 shrink-0" />
                  <span>NPCs</span>
                </button>
              </div>

              {viewTab !== 'NPC_MEMORY' && (
                <div className="flex items-center gap-1 text-[11.5px]">
                  {(['ELIGIBLE', 'FREE', 'ALL'] as EligibilityFilter[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        setEligFilter(f);
                        setVisibleLimit(40);
                      }}
                      className={`h-[30px] px-2.5 rounded-full font-semibold whitespace-nowrap transition-colors ${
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

        {/* Clean Normal Vertical Scroll Container — Zero Overlap */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-4 pb-8 flex flex-col gap-3 [-webkit-overflow-scrolling:touch]">
          {/* Result Banner */}
          {lastOutcome && (
            <div
              className={`relative w-full shrink-0 rounded-[16px] p-4 border space-y-2 ${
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
                  className="text-xs text-slate-300 hover:text-white shrink-0"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-[13px] text-slate-100 leading-relaxed">{lastOutcome.message}</p>
              {lastOutcome.effects.length > 0 && (
                <div className="text-[12px] font-semibold text-emerald-300 tabular-nums">
                  {lastOutcome.effects.join(' · ')}
                </div>
              )}
              {lastOutcome.ok && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full mt-1 py-2.5 rounded-xl bg-white text-black text-xs font-black"
                >
                  Return to Life Log
                </button>
              )}
            </div>
          )}

          {/* Action Detail Sheet */}
          {activeAction ? (
            <div className="relative w-full shrink-0 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-sky-300 flex items-center gap-1.5">
                  <span>{getCategoryEmoji(activeAction.category)}</span>
                  <span className="capitalize">
                    {SOCIETY_CATEGORIES.find((c) => c.id === activeAction.category)?.label ?? 'Activity'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveAction(null);
                    setLastOutcome(null);
                  }}
                  className="text-xs font-semibold text-[#9AA3B2] hover:text-white inline-flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white leading-snug">{activeAction.title}</h3>
                <p className="text-[13px] text-[#9AA3B2] mt-1 leading-relaxed">
                  {activeAction.localizedFlavor}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs bg-[#0F1115] rounded-xl p-3 border border-[#2A2E38]">
                <div>
                  <div className="text-[10.5px] text-[#9AA3B2]">Cost</div>
                  <div className="font-bold tabular-nums text-[#22C55E]">
                    {activeAction.costZar === 0 ? 'Free' : formatRand(activeAction.costZar)}
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] text-[#9AA3B2]">Requirements</div>
                  <div className="font-semibold text-white">{activeAction.prereqLabel}</div>
                </div>
              </div>

              {activeTargets.length > 0 && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-200">
                    Choose Person ({activeTargets.length})
                  </label>
                  <select
                    value={selectedTargetId}
                    onChange={(e) => setSelectedTargetId(e.target.value)}
                    className="w-full bg-[#0F1115] border border-[#2A2E38] rounded-xl px-3 py-2.5 text-xs text-white"
                  >
                    {activeTargets.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.relation} · Age {getContactAge(t, sim.age)} · {t.status}% Rel)
                      </option>
                    ))}
                  </select>
                </div>
              )}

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

              {activeEligibility && !activeEligibility.eligible && (
                <div className="text-xs text-amber-300 flex items-center gap-2 bg-amber-500/10 border border-amber-400/25 rounded-xl px-3 py-2">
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
                    ? 'bg-[#22C55E] hover:bg-[#16A34A] text-black'
                    : 'bg-[#2A2E38] text-[#9AA3B2] cursor-not-allowed'
                }`}
              >
                {activeEligibility?.eligible
                  ? `Do Activity${activeAction.costZar > 0 ? ` · ${formatRand(activeAction.costZar)}` : ' · Free'}`
                  : 'Locked'}
              </button>
            </div>
          ) : viewTab === 'NPC_MEMORY' ? (
            <div className="flex flex-col gap-3 w-full shrink-0">
              {society.lastAutonomyNote && (
                <div className="relative w-full shrink-0 rounded-[14px] bg-[#1A1D24] border border-[#3B82F6]/45 px-4 py-3 text-[13px] text-[#BFDBFE] leading-snug">
                  {society.lastAutonomyNote}
                </div>
              )}
              {npcListWithProfiles.length === 0 ? (
                <div className="relative w-full shrink-0 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] text-center py-8 px-4 text-[13px] text-[#9AA3B2]">
                  No contacts yet. Meet someone in Friendship or Dating!
                </div>
              ) : (
                npcListWithProfiles.map(({ contact, profile }) => (
                  <div
                    key={contact.id}
                    className="relative block w-full h-auto shrink-0 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] p-4 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[15px] font-bold text-white leading-snug min-w-0 break-words">
                        {getPersonEmoji(contact.race, contact.gender)} {contact.name}
                      </div>
                      <span className="text-[12px] font-semibold text-[#22C55E] tabular-nums shrink-0">
                        {contact.status}% Rel
                      </span>
                    </div>
                    <div className="text-[13px] text-[#9AA3B2] leading-snug break-words">
                      {contact.relation} · Age {getContactAge(contact, sim.age)} · {profile.occupation}
                    </div>
                    {profile.memories.length > 0 && (
                      <div className="pt-2 mt-1 border-t border-[#2A2E38] space-y-1">
                        {profile.memories.slice(0, 2).map((mem) => (
                          <div key={mem.id} className="text-[12px] text-[#D1D5DB] leading-snug break-words">
                            • Age {mem.age}: {mem.summary}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          ) : viewTab === 'CATEGORIES' && !showingCategoryList && !isSearching ? (
            /* CLEAN CATEGORIES GRID FIRST */
            <div className="flex flex-col gap-3 w-full shrink-0">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedGroup('ALL')}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 ${
                    selectedGroup === 'ALL'
                      ? 'bg-white text-black'
                      : 'bg-[#1A1D24] text-[#9AA3B2] border border-[#2A2E38]'
                  }`}
                >
                  All
                </button>
                {GROUP_NAMES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setSelectedGroup(g)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 ${
                      selectedGroup === g
                        ? 'bg-white text-black'
                        : 'bg-[#1A1D24] text-[#9AA3B2] border border-[#2A2E38]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full shrink-0">
                {categoriesInGroup.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setShowingCategoryList(true);
                      setVisibleLimit(40);
                    }}
                    className="relative flex flex-col items-start gap-1.5 w-full h-auto rounded-[16px] bg-[#1A1D24] hover:bg-[#222733] border border-[#2A2E38] p-3.5 text-left transition-colors active:scale-[0.98]"
                  >
                    <span className="text-2xl leading-none">{cat.emoji}</span>
                    <span className="text-[14px] font-bold text-white leading-tight break-words">
                      {cat.label}
                    </span>
                    <span className="text-[11.5px] text-[#9AA3B2] leading-snug line-clamp-2">
                      {cat.summary}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* CLEAN ACTION LIST (Selected Category, For You, or Search) */
            <div className="flex flex-col gap-3 w-full shrink-0">
              {viewTab === 'CATEGORIES' && !isSearching && (
                <div className="relative w-full shrink-0 flex items-center justify-between gap-2 pb-1 border-b border-[#2A2E38]">
                  <div className="min-w-0">
                    <div className="text-[16px] font-bold text-white flex items-center gap-1.5">
                      <span>{activeCategoryMeta.emoji}</span>
                      <span>{activeCategoryMeta.label}</span>
                    </div>
                    <p className="text-[12px] text-[#9AA3B2] leading-snug mt-0.5">
                      {activeCategoryMeta.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowingCategoryList(false);
                      setVisibleLimit(40);
                    }}
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] text-[12px] font-semibold text-white"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Categories
                  </button>
                </div>
              )}

              {/* Gambling Safety Banner */}
              {viewTab === 'CATEGORIES' &&
                selectedCategory === 'GAMBLING_SIMULATION' &&
                !isSearching && (
                  <div className="relative w-full shrink-0 rounded-[16px] bg-amber-500/10 border border-amber-400/35 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-amber-200">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        18+ Virtual Limit
                      </span>
                      <span className="tabular-nums">
                        {formatRand(society.gambling.spendingLimitZar)}/step
                      </span>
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
                        className="px-2.5 py-1 rounded-lg bg-[#0F1115] border border-[#2A2E38] text-[11px] font-semibold"
                      >
                        Lower (-R100)
                      </button>
                      <button
                        type="button"
                        disabled={society.gambling.selfExcluded}
                        onClick={() =>
                          onUpdateSim(
                            updateGamblingSafetySettings(sim, { activateSelfExclusion: true }),
                            'Self-exclusion activated.'
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-red-600/80 text-white text-[11px] font-semibold disabled:opacity-50"
                      >
                        {society.gambling.selfExcluded ? 'Excluded' : 'Self-Exclude'}
                      </button>
                    </div>
                  </div>
                )}

              {viewTab === 'CATEGORIES' &&
              selectedCategory === 'PETS' &&
              !isSearching ? (
                <PetsCategoryBrowser
                  sim={sim}
                  actions={getActionsByCategory('PETS')}
                  onSelectAction={handleOpenAction}
                />
              ) : visibleActions.length === 0 ? (
                <div className="relative w-full shrink-0 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] text-center py-8 px-4 space-y-2.5">
                  <p className="text-[13px] text-[#9AA3B2]">
                    No activities match your current filter.
                  </p>
                  {eligFilter !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setEligFilter('ALL')}
                      className="px-4 py-2 rounded-full bg-white text-black text-xs font-bold"
                    >
                      Show All Activities
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {visibleActions.slice(0, visibleLimit).map((act) => {
                    const elig = evaluateActionEligibility(sim, act);
                    const emoji = getCategoryEmoji(act.category);
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => handleOpenAction(act)}
                        className="relative flex w-full h-auto shrink-0 items-center gap-3 rounded-[16px] bg-[#1A1D24] hover:bg-[#222733] border border-[#2A2E38] p-4 text-left transition-colors active:scale-[0.99]"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#0F1115] border border-[#2A2E38] flex items-center justify-center text-lg shrink-0">
                          {emoji}
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div
                            className={`text-[15px] font-semibold leading-snug break-words ${
                              elig.eligible ? 'text-white' : 'text-[#9AA3B2]'
                            }`}
                          >
                            {act.title}
                          </div>
                          <div className="text-[12.5px] text-[#9AA3B2] leading-snug break-words line-clamp-2">
                            {!elig.eligible && elig.reason
                              ? elig.reason
                              : act.localizedFlavor}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-bold tabular-nums whitespace-nowrap ${
                            !elig.eligible
                              ? 'bg-[#2A2E38] text-[#9AA3B2]'
                              : act.costZar > 0
                              ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/35'
                              : 'bg-white/10 text-white'
                          }`}
                        >
                          {!elig.eligible
                            ? '🔒'
                            : act.costZar === 0
                            ? 'Free'
                            : formatRand(act.costZar)}
                        </span>
                      </button>
                    );
                  })}
                  {visibleActions.length > visibleLimit && (
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((prev) => prev + 40)}
                      className="relative w-full h-[46px] shrink-0 rounded-[14px] bg-[#1A1D24] hover:bg-[#222733] border border-[#2A2E38] text-[13px] font-bold text-[#3B82F6] flex items-center justify-center"
                    >
                      Show More ({visibleActions.length - visibleLimit} left)
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
