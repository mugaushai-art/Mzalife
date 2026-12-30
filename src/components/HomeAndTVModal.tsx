import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  formatRand,
  generateTVBroadcast,
  getCurrentHouseLabel,
  getLivingPlace,
  SimState,
  TVChannelId,
  TVShowOutcome,
} from '../game/mylife';
import { DrugDef, DrugId, SA_DRUGS } from '../game/streetWorld';
import {
  askFriendToTeachRolling,
  getRollingSkillTier,
  getTuckQty,
  HallucinationEvent,
  performExtraHomeAction,
  resolveHallucinationChoice,
  rollJointAttempt,
  smokeCigaretteAtHome,
  smokeReadyJoint,
  throwAwayDrugFromStash,
} from '../game/tuckShopAndStash';
import {
  IndoorSmokingChoiceId,
  resolveIndoorSmokingChoice,
  shouldInterceptIndoorSmoking,
} from '../game/familyEngine';
import type { PendingIndoorSmokingIntercept } from '../game/familyTypes';
import { IndoorSmokingInterceptModal } from './DomesticEventModal';
import { EventCardModal } from './shared/EventCardModal';
import {
  applyHomeActionEventChoice,
  buildHomeEventCardChoices,
  HomeActionEventDef,
  isHomeActionUsedThisPeriod,
  isLivingWithParents,
  markHomeActionUsed,
  resolveHomeLocationKind,
  rollHomeActionEvent,
} from '../game/homeActionEvents';
import { soundFX } from '../game/sound';

interface HomeAndTVModalProps {
  sim: SimState;
  onUpdateSim?: (next: SimState) => void;
  onHomeAction: (action: 'rest' | 'cook' | 'games') => void;
  onFinishTV: (broadcast: TVShowOutcome, nextUsedIds: string[]) => void;
  onUseOtherDrug?: (drug: DrugDef) => void;
  onSellDrug?: (drug: DrugDef) => void;
  onOpenTuckShop?: () => void;
  onOpenLiving?: () => void;
  onOpenDrugs?: () => void;
  onClose: () => void;
}

const CHANNELS: { id: TVChannelId; label: string; emoji: string }[] = [
  { id: 'news', label: 'News', emoji: '📰' },
  { id: 'movies', label: 'Movies', emoji: '🎬' },
  { id: 'soapie', label: 'Soapie', emoji: '📺' },
  { id: 'sports', label: 'Sports', emoji: '⚽' },
  { id: 'reality', label: 'Reality', emoji: '🎤' },
];

export const HomeAndTVModal: React.FC<HomeAndTVModalProps> = ({
  sim,
  onUpdateSim,
  onHomeAction,
  onFinishTV,
  onUseOtherDrug,
  onSellDrug,
  onOpenTuckShop,
  onOpenLiving,
  onOpenDrugs,
  onClose,
}) => {
  const [tvOpen, setTvOpen] = useState(false);
  const [channel, setChannel] = useState<TVChannelId>('news');
  const [usedIds, setUsedIds] = useState<string[]>(sim.usedNewsIds ?? []);
  const [broadcast, setBroadcast] = useState<TVShowOutcome | null>(null);

  // Rolling Mini-Game state
  const [rollingOpen, setRollingOpen] = useState(false);
  const [useFilter, setUseFilter] = useState(true);
  const [rollResult, setRollResult] = useState<{
    outcome: 'blocked' | 'perfect' | 'okay' | 'fail' | 'critical_fail';
    title: string;
    msg: string;
    skillBefore: number;
    skillAfter: number;
  } | null>(null);

  // Smoking Experience state (Step 1 confirm -> Step 2 3s animation -> Step 3 outcome)
  const [confirmSmoke, setConfirmSmoke] = useState(false);
  const [smokingAnim, setSmokingAnim] = useState(false);
  const [smokeResult, setSmokeResult] = useState<{
    title: string;
    text: string;
    hallucination: HallucinationEvent | null;
  } | null>(null);

  // Indoor smoking boundary intercept (fires BEFORE consumption)
  const [smokingIntercept, setSmokingIntercept] = useState<PendingIndoorSmokingIntercept | null>(null);

  // Feedback toast inside Home
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  // Active random home action EventCardModal
  const [activeHomeEvent, setActiveHomeEvent] = useState<HomeActionEventDef | null>(null);
  // Outcome popup after choosing on a home event
  const [homeEventOutcome, setHomeEventOutcome] = useState<{
    emoji: string;
    title: string;
    text: string;
    ok: boolean;
  } | null>(null);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 4000);
    return () => window.clearTimeout(t);
  }, [notice]);

  const homeName = getCurrentHouseLabel(sim);
  const livingDef = getLivingPlace(sim.livingPlaceId);
  const atParents = isLivingWithParents(sim);
  const ownedCount = sim.ownedHouses?.length ?? 0;
  const costLabel = atParents
    ? livingDef.monthlyRent === 0
      ? 'Living with Parents - Free'
      : `Living with Parents · ${formatRand(livingDef.monthlyRent)}/mo`
    : ownedCount > 0
    ? 'Owned Property'
    : livingDef.monthlyRent === 0
    ? 'Free'
    : `${formatRand(livingDef.monthlyRent)}/mo`;

  const headerTitle = tvOpen
    ? '📺 Watching TV'
    : atParents
    ? "🏠 Parents' House"
    : `🏠 My House: ${homeName}`;

  const usedChill = isHomeActionUsedThisPeriod(sim, 'chill');
  const usedShower = isHomeActionUsedThisPeriod(sim, 'shower');
  const usedSleep = isHomeActionUsedThisPeriod(sim, 'sleep');
  const usedCook = isHomeActionUsedThisPeriod(sim, 'cook');
  const usedClean = isHomeActionUsedThisPeriod(sim, 'clean');

  const stash: Record<DrugId, number> = {
    weed: Number((sim.drugStash?.weed ?? 0).toFixed(2)),
    lean: sim.drugStash?.lean ?? 0,
    mandrax: sim.drugStash?.mandrax ?? 0,
    tik: sim.drugStash?.tik ?? 0,
    nyaope: sim.drugStash?.nyaope ?? 0,
    pills: sim.drugStash?.pills ?? 0,
    coke: sim.drugStash?.coke ?? 0,
  };
  const totalDrugs = Object.values(stash).reduce((a, b) => a + b, 0);
  const readyJoints = sim.readyJoints ?? 0;
  const papers = getTuckQty(sim, 'rolling_papers');
  const filters = getTuckQty(sim, 'filter_tips');
  const lighters = getTuckQty(sim, 'matches_lighter');
  const hasGrinder = getTuckQty(sim, 'grinder') >= 1;
  const hasPipe = getTuckQty(sim, 'pipe') >= 1;
  const cigs = getTuckQty(sim, 'cigarettes_box') + getTuckQty(sim, 'single_cig');
  const rollingSkill = sim.rollingSkill ?? 0;
  const skillTier = getRollingSkillTier(rollingSkill);
  const drugAddiction = sim.drugAddiction ?? 0;
  const smokingAddiction = sim.smokingAddiction ?? 0;
  const friendNpc = (sim.contacts ?? []).find(
    (r) =>
      r.alive !== false &&
      (r.group === 'Friends' ||
        r.relation.toLowerCase().includes('friend') ||
        r.relation.toLowerCase().includes('cousin'))
  );

  const commit = (next: SimState) => {
    if (onUpdateSim) onUpdateSim(next);
  };

  const tuneChannel = (ch: TVChannelId) => {
    const res = generateTVBroadcast(ch, usedIds, {
      birthplace: sim.birthplace,
      city: sim.city,
      favTeam: sim.favouriteTeam,
    });
    setChannel(ch);
    setBroadcast(res.broadcast);
    setUsedIds(res.nextUsedNewsIds);
  };

  const openTV = () => {
    if (usedChill) {
      setNotice({ ok: false, text: 'Done - Grow Age to reset.' });
      return;
    }
    const marked = markHomeActionUsed(sim, 'chill');
    const rolled = rollHomeActionEvent(marked, 'chill');
    commit(marked);
    if (rolled) {
      setActiveHomeEvent(rolled);
      return;
    }
    setTvOpen(true);
    tuneChannel('news');
  };

  const cycleNextChannel = () => {
    const idx = CHANNELS.findIndex((c) => c.id === channel);
    tuneChannel(CHANNELS[(idx + 1) % CHANNELS.length].id);
  };

  const handleOpenRolling = () => {
    setRollResult(null);
    if (papers < 1 && !hasPipe) {
      setNotice({
        ok: false,
        text: '❌ You have no Rolling Papers! Go to Tuck Shop and buy some. You cannot smoke weed without papers.',
      });
      soundFX.playWarningTone();
      return;
    }
    setRollingOpen(true);
  };

  const handleRollIt = () => {
    const res = rollJointAttempt(sim, useFilter && filters > 0);
    if (res.ok) {
      commit(res.state);
      if (res.outcome === 'perfect') soundFX.playCashSound();
      else if (res.outcome === 'fail' || res.outcome === 'critical_fail') soundFX.playWarningTone();
    } else {
      soundFX.playWarningTone();
    }
    setRollResult({
      outcome: res.outcome,
      title: res.title,
      msg: res.msg,
      skillBefore: res.skillBefore,
      skillAfter: res.skillAfter,
    });
  };

  const handleRequestSmokeJoint = () => {
    if ((sim.rehabMonthsRemaining ?? 0) > 0) {
      setNotice({
        ok: false,
        text: `🏥 You are in rehab (${sim.rehabMonthsRemaining} month(s) left). Smoking is blocked while recovering.`,
      });
      soundFX.playWarningTone();
      return;
    }
    if (lighters < 1) {
      setNotice({
        ok: false,
        text: '❌ You have no lighter! Go to Tuck Shop and buy one for R15.',
      });
      soundFX.playWarningTone();
      return;
    }
    const intercept = shouldInterceptIndoorSmoking(sim, 'weed');
    if (intercept) {
      setSmokingIntercept(intercept);
      return;
    }
    setConfirmSmoke(true);
  };

  const handleConfirmSmokeJoint = (overrideSim?: SimState) => {
    const baseSim = overrideSim ?? sim;
    setConfirmSmoke(false);
    setSmokingAnim(true);
    // 3-second couch + smoke cloud + blurry wavy screen experience
    window.setTimeout(() => {
      const res = smokeReadyJoint(baseSim);
      setSmokingAnim(false);
      if (res.ok) {
        commit(res.state);
        setSmokeResult({
          title: res.effectTitle,
          text: res.effectText,
          hallucination: res.hallucination,
        });
      } else {
        setNotice({ ok: false, text: res.effectText });
      }
    }, 3000);
  };

  const handleSmokeCigarette = () => {
    if ((sim.rehabMonthsRemaining ?? 0) > 0) {
      setNotice({
        ok: false,
        text: `🏥 You are in rehab (${sim.rehabMonthsRemaining} month(s) left). Smoking is blocked while recovering.`,
      });
      soundFX.playWarningTone();
      return;
    }
    const intercept = shouldInterceptIndoorSmoking(sim, 'cigarette');
    if (intercept) {
      setSmokingIntercept(intercept);
      return;
    }
    const res = smokeCigaretteAtHome(sim);
    if (res.ok) {
      commit(res.state);
      setNotice({ ok: true, text: `🚬 ${res.msg}` });
    } else {
      soundFX.playWarningTone();
      setNotice({ ok: false, text: res.msg });
    }
  };

  const handleResolveSmokingIntercept = (choiceId: IndoorSmokingChoiceId) => {
    if (!smokingIntercept) return;
    const intercept = smokingIntercept;
    setSmokingIntercept(null);
    const res = resolveIndoorSmokingChoice(sim, intercept, choiceId);
    commit(res.state);
    if (res.proceedSmoke) {
      if (intercept.substance === 'weed') {
        setNotice({ ok: res.tone !== 'bad', text: res.msg });
        handleConfirmSmokeJoint(res.state);
      } else {
        const cigRes = smokeCigaretteAtHome(res.state);
        if (cigRes.ok) {
          commit(cigRes.state);
          setNotice({ ok: res.tone !== 'bad', text: `${res.msg} · 🚬 ${cigRes.msg}` });
        } else {
          soundFX.playWarningTone();
          setNotice({ ok: false, text: cigRes.msg });
        }
      }
    } else {
      setNotice({ ok: res.tone !== 'bad', text: res.msg });
    }
  };

  const handleAskFriendTeach = () => {
    if (!friendNpc) return;
    const res = askFriendToTeachRolling(sim, friendNpc.name);
    commit(res.state);
    soundFX.playCashSound();
    setNotice({ ok: true, text: `🤝 ${res.msg}` });
  };

  const handleExtraHome = (action: 'shower' | 'sleep' | 'clean') => {
    if (isHomeActionUsedThisPeriod(sim, action)) {
      setNotice({ ok: false, text: 'Done - Grow Age to reset.' });
      return;
    }
    const marked = markHomeActionUsed(sim, action);
    const rolled = rollHomeActionEvent(marked, action);
    if (rolled) {
      commit(marked);
      setActiveHomeEvent(rolled);
      return;
    }
    const res = performExtraHomeAction(marked, action);
    const adjustedMsg =
      atParents && action === 'clean'
        ? res.msg.replace(/whole house/gi, "parents' house")
        : res.msg;
    commit(res.state);
    soundFX.playCashSound();
    setNotice({ ok: true, text: adjustedMsg });
  };

  const handleCookHome = () => {
    if (usedCook) {
      setNotice({ ok: false, text: 'Done - Grow Age to reset.' });
      return;
    }
    const marked = markHomeActionUsed(sim, 'cook');
    const rolled = rollHomeActionEvent(marked, 'cook');
    if (rolled) {
      commit(marked);
      setActiveHomeEvent(rolled);
      return;
    }
    commit(marked);
    onHomeAction('cook');
  };

  const handleResolveHomeEvent = (choiceId: string) => {
    if (!activeHomeEvent) return;
    const evt = activeHomeEvent;
    setActiveHomeEvent(null);
    const res = applyHomeActionEventChoice(sim, evt, choiceId);
    commit(res.state);
    setHomeEventOutcome({
      emoji: evt.emoji,
      title: evt.title,
      text: res.outcomeText,
      ok: res.ok,
    });
  };

  const handleThrowAway = (drug: DrugDef) => {
    const res = throwAwayDrugFromStash(sim, drug);
    if (res.ok) {
      commit(res.state);
      setNotice({ ok: true, text: res.msg });
    }
  };

  const activeHallucination = sim.pendingHallucination ?? null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Home and Stash"
      className="fixed inset-0 z-[70] bg-[#0B0D12] flex flex-col overflow-hidden"
    >
      <div className="w-full max-w-2xl mx-auto h-full bg-[#111319] sm:border-x sm:border-white/15 flex flex-col overflow-hidden text-white relative">
        <header className="px-3.5 py-3 border-b border-white/15 bg-[#161923] shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-white text-xs font-extrabold shrink-0"
            >
              ← Life
            </button>
            <div className="text-center min-w-0 flex-1">
              <h3 className="text-sm sm:text-base font-extrabold truncate">
                {headerTitle}
              </h3>
              <p className="text-[10.5px] text-white/65 truncate">{costLabel}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Leave Home"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Live Home Stats Strip */}
          <div className="grid grid-cols-5 gap-1.5 text-center text-[10px] font-mono tabular-nums bg-black/40 border border-white/10 rounded-xl p-2">
            <div>
              <div className="text-white/50">Health</div>
              <div className="font-bold text-emerald-300">{sim.stats.health}%</div>
            </div>
            <div>
              <div className="text-white/50">Happy</div>
              <div className="font-bold text-amber-300">{sim.stats.happiness}%</div>
            </div>
            <div>
              <div className="text-white/50">Addict</div>
              <div className={`font-bold ${drugAddiction >= 40 ? 'text-rose-400' : 'text-orange-300'}`}>
                {drugAddiction}%
              </div>
            </div>
            <div>
              <div className="text-white/50">Rolling</div>
              <div className={`font-bold ${skillTier.color}`}>{rollingSkill}/100</div>
            </div>
            <div>
              <div className="text-white/50">Cash</div>
              <div className="font-bold text-[#4ADE80] truncate">{formatRand(sim.money)}</div>
            </div>
          </div>
        </header>

        {notice && (
          <div
            className={`px-3.5 py-2 text-xs font-bold border-b border-white/10 flex items-center justify-between gap-2 shrink-0 ${
              notice.ok ? 'bg-emerald-900/80 text-emerald-100' : 'bg-rose-900/85 text-rose-100'
            }`}
          >
            <span>{notice.text}</span>
            <button type="button" onClick={() => setNotice(null)} className="p-1">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <main className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-4 journal-scroll">
          {!tvOpen ? (
            <>
              {(sim.rehabMonthsRemaining ?? 0) > 0 && (
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 px-3.5 py-2.5 text-xs font-bold text-emerald-200">
                  🏥 In Rehab Recovery ({sim.rehabMonthsRemaining} month(s) left) — smoking &amp; substances blocked.
                </div>
              )}
              {(sim.weedAddiction ?? sim.drugAddiction ?? 0) > 50 && (sim.rehabMonthsRemaining ?? 0) === 0 && (
                <div className="rounded-2xl bg-orange-500/18 border border-orange-400/50 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="text-xs font-bold text-orange-100">
                    🚬 You are craving weed. ({sim.weedAddiction ?? sim.drugAddiction ?? 0}%)
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (readyJoints > 0) {
                          handleRequestSmokeJoint();
                        } else {
                          handleOpenRolling();
                        }
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-[11px] font-black"
                    >
                      Smoke
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextSim: SimState = {
                          ...sim,
                          willpower: Math.min(100, (sim.willpower ?? 50) + 2),
                          weedAddiction: Math.max(0, (sim.weedAddiction ?? sim.drugAddiction ?? 0) - 3),
                          drugAddiction: Math.max(0, (sim.weedAddiction ?? sim.drugAddiction ?? 0) - 3),
                          stats: {
                            ...sim.stats,
                            happiness: Math.max(0, sim.stats.happiness - 2),
                          },
                          logs: [
                            ...sim.logs,
                            {
                              id: `log_resist_${Date.now()}`,
                              age: sim.age,
                              months: sim.months,
                              text: `Age ${sim.age}: 💪 You resisted a strong weed craving at home. Willpower +2, Weed Addiction -3%.`,
                              tone: 'good',
                            },
                          ],
                        };
                        commit(nextSim);
                        setNotice({ ok: true, text: '💪 Resisted craving! Willpower +2, Weed Addiction -3%.' });
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black"
                    >
                      Resist
                    </button>
                  </div>
                </div>
              )}

              {/* Real Home Action Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={usedChill}
                  onClick={openTV}
                  className={`min-h-[54px] rounded-2xl border p-2.5 text-left transition-colors ${
                    usedChill
                      ? 'bg-white/[0.03] border-white/10 text-white/40 cursor-not-allowed'
                      : 'bg-sky-500/18 hover:bg-sky-500/28 border-sky-400/35'
                  }`}
                >
                  <div className="text-xs font-extrabold">🛋️ Chill / Watch TV</div>
                  <div className={`text-[10px] ${usedChill ? 'text-white/35' : 'text-sky-200/75'}`}>
                    {usedChill ? 'Done - Grow Age to reset' : 'News, Soapies & PSL'}
                  </div>
                </button>
                <button
                  type="button"
                  disabled={usedShower}
                  onClick={() => handleExtraHome('shower')}
                  className={`min-h-[54px] rounded-2xl border p-2.5 text-left transition-colors ${
                    usedShower
                      ? 'bg-white/[0.03] border-white/10 text-white/40 cursor-not-allowed'
                      : 'bg-white/[0.06] hover:bg-white/12 border-white/15'
                  }`}
                >
                  <div className="text-xs font-extrabold">🛁 Shower</div>
                  <div className={`text-[10px] ${usedShower ? 'text-white/35' : 'text-white/60'}`}>
                    {usedShower ? 'Done - Grow Age to reset' : 'Hygiene +25, Stress -10'}
                  </div>
                </button>
                <button
                  type="button"
                  disabled={usedSleep}
                  onClick={() => handleExtraHome('sleep')}
                  className={`min-h-[54px] rounded-2xl border p-2.5 text-left transition-colors ${
                    usedSleep
                      ? 'bg-white/[0.03] border-white/10 text-white/40 cursor-not-allowed'
                      : 'bg-white/[0.06] hover:bg-white/12 border-white/15'
                  }`}
                >
                  <div className="text-xs font-extrabold">😴 Sleep</div>
                  <div className={`text-[10px] ${usedSleep ? 'text-white/35' : 'text-white/60'}`}>
                    {usedSleep ? 'Done - Grow Age to reset' : 'Health +12, Clear head'}
                  </div>
                </button>
                <button
                  type="button"
                  disabled={usedCook}
                  onClick={handleCookHome}
                  className={`min-h-[54px] rounded-2xl border p-2.5 text-left transition-colors ${
                    usedCook
                      ? 'bg-white/[0.03] border-white/10 text-white/40 cursor-not-allowed'
                      : 'bg-white/[0.06] hover:bg-white/12 border-white/15'
                  }`}
                >
                  <div className="text-xs font-extrabold">
                    {atParents ? "🍳 Cook (Parents' Kitchen)" : '🍳 Cook'}
                  </div>
                  <div className={`text-[10px] ${usedCook ? 'text-white/35' : 'text-white/60'}`}>
                    {usedCook ? 'Done - Grow Age to reset' : '+8 Health, +9 Happy'}
                  </div>
                </button>
                <button
                  type="button"
                  disabled={usedClean}
                  onClick={() => handleExtraHome('clean')}
                  className={`min-h-[54px] rounded-2xl border p-2.5 text-left transition-colors ${
                    usedClean
                      ? 'bg-white/[0.03] border-white/10 text-white/40 cursor-not-allowed'
                      : 'bg-white/[0.06] hover:bg-white/12 border-white/15'
                  }`}
                >
                  <div className="text-xs font-extrabold">
                    {atParents ? "🧹 Clean Parents' House" : '🧹 Clean House'}
                  </div>
                  <div className={`text-[10px] ${usedClean ? 'text-white/35' : 'text-white/60'}`}>
                    {usedClean ? 'Done - Grow Age to reset' : 'Hygiene +10, +6 Happy'}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (onOpenLiving) onOpenLiving();
                  }}
                  className="min-h-[54px] rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 p-2.5 text-left"
                >
                  <div className="text-xs font-extrabold">🏠 Upgrade House</div>
                  <div className="text-[10px] text-amber-200/80">Move or rent better</div>
                </button>
              </div>

              {/* Quick Shop Shortcuts */}
              <div className="grid grid-cols-2 gap-2">
                {onOpenTuckShop && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenTuckShop();
                    }}
                    className="min-h-[42px] rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-xs font-extrabold text-emerald-200"
                  >
                    🏪 Tuck Shop (Papers & Lighter)
                  </button>
                )}
                {onOpenDrugs && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDrugs();
                    }}
                    className="min-h-[42px] rounded-xl bg-purple-500/15 border border-purple-400/35 text-xs font-extrabold text-purple-200"
                  >
                    💊 Street Plug (Buy Stash)
                  </button>
                )}
              </div>

              {/* ALWAYS-VISIBLE MY STASH AT HOME SECTION */}
              <section className="rounded-2xl border border-white/15 bg-black/35 p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold">🚬 My Stash at Home</h4>
                    <p className="text-[10.5px] text-white/60">
                      Smoking Addict: {smokingAddiction}% · Drug Addict: {drugAddiction}%
                    </p>
                  </div>
                  <span className={`text-[10.5px] font-bold ${skillTier.color}`}>
                    Roll: {skillTier.label} ({rollingSkill})
                  </span>
                </div>

                {/* Smoking Supplies Bar */}
                <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] font-mono bg-white/[0.04] border border-white/10 rounded-xl p-2">
                  <div>📄 Papers: <strong className={papers > 0 ? 'text-emerald-300' : 'text-rose-400'}>{papers}</strong></div>
                  <div>🔥 Lighter: <strong className={lighters > 0 ? 'text-emerald-300' : 'text-rose-400'}>{lighters}</strong></div>
                  <div>🧻 Filters: <strong className="text-white">{filters}</strong></div>
                  <div>
                    {hasGrinder ? '⚙️ Grinder' : 'No Grinder'}
                    {hasPipe ? ' · Pipe' : ''}
                  </div>
                </div>

                {/* Cigarettes Row (Separate System) */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold">🚬 Cigarettes: {cigs}</div>
                    <div className="text-[10px] text-white/55">
                      No rolling needed · Stress -10, Health -3, Addiction +3%
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={cigs <= 0}
                    onClick={handleSmokeCigarette}
                    className="min-h-[38px] px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-extrabold disabled:opacity-35 shrink-0"
                  >
                    Smoke Cig
                  </button>
                </div>

                {/* Ready Rolled Joints */}
                {readyJoints > 0 && (
                  <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-3 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-extrabold text-emerald-200">
                        🔥 Ready Joint: {readyJoints}
                      </div>
                      <div className="text-[10px] text-white/70">
                        {lighters > 0
                          ? 'Needs Lighter ✓ — Tap to light up on the couch!'
                          : '❌ Need a Lighter from Tuck Shop (R15)'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleRequestSmokeJoint}
                      className="min-h-[40px] px-3.5 rounded-xl bg-[#22C55E] hover:bg-[#4ADE80] text-black text-xs font-black shrink-0"
                    >
                      Smoke Joint
                    </button>
                  </div>
                )}

                {totalDrugs === 0 && readyJoints === 0 && cigs === 0 ? (
                  <div className="py-5 text-center text-xs text-white/55">
                    Stash is empty. Go to Street Plug to buy.
                  </div>
                ) : (
                  <div className="divide-y divide-white/10">
                    {SA_DRUGS.map((drug) => {
                      const qty = stash[drug.id];
                      const isWeed = drug.id === 'weed';
                      if (!isWeed && qty <= 0) return null;
                      return (
                        <div key={drug.id} className="py-2.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">
                              {drug.emoji} {drug.name}:{' '}
                              <span className="font-mono text-amber-300">{qty}</span> in stash
                            </span>
                            {isWeed && qty > 0 && papers < 1 && !hasPipe && (
                              <span className="text-[10px] font-bold text-rose-400">
                                Need Papers!
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {isWeed ? (
                              <button
                                type="button"
                                disabled={qty < 0.5}
                                onClick={handleOpenRolling}
                                className="min-h-[36px] px-3 rounded-xl bg-[#22C55E] text-black text-xs font-extrabold disabled:opacity-35"
                              >
                                🌿 Roll A Joint
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={qty <= 0}
                                onClick={() => onUseOtherDrug && onUseOtherDrug(drug)}
                                className="min-h-[36px] px-3 rounded-xl bg-rose-500/25 border border-rose-400/40 text-rose-200 text-xs font-bold disabled:opacity-35"
                              >
                                Use / Drink
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={qty < 1}
                              onClick={() => onSellDrug && onSellDrug(drug)}
                              className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold disabled:opacity-35"
                            >
                              Sell
                            </button>
                            <button
                              type="button"
                              disabled={qty < 1}
                              onClick={() => handleThrowAway(drug)}
                              className="min-h-[36px] px-3 rounded-xl bg-white/5 border border-white/15 text-white/70 text-xs font-bold disabled:opacity-35"
                            >
                              Throw Away
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
                {CHANNELS.map((c) => {
                  const active = channel === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => tuneChannel(c.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${
                        active ? 'bg-white text-black' : 'bg-white/[0.06] border border-white/15 text-white/75'
                      }`}
                    >
                      {c.emoji} {c.label}
                    </button>
                  );
                })}
              </div>

              {broadcast && (
                <div className="rounded-2xl bg-black/55 border border-white/18 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-wider text-sky-300 font-bold">
                    <span>
                      {broadcast.emoji} {broadcast.channelTitle}
                    </span>
                    <span className={broadcast.happinessDelta >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                      Happiness {broadcast.happinessDelta >= 0 ? '+' : ''}
                      {broadcast.happinessDelta}
                    </span>
                  </div>
                  {broadcast.anchorIntro && (
                    <div className="text-[11px] italic text-white/60 border-l-2 border-red-400/60 pl-2">
                      🎙️ &ldquo;{broadcast.anchorIntro}&rdquo;
                    </div>
                  )}
                  <div className="text-sm font-bold text-white leading-snug">{broadcast.headline}</div>
                  <p className="text-xs text-white/80 leading-relaxed">{broadcast.body}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={cycleNextChannel}
                  className="min-h-[44px] rounded-xl border border-white/25 text-xs font-bold text-white"
                >
                  📺 Change Channel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (broadcast) onFinishTV(broadcast, usedIds);
                  }}
                  className="min-h-[44px] rounded-xl bg-white text-black text-xs font-bold"
                >
                  Stop Watching
                </button>
              </div>
            </div>
          )}
        </main>

        {/* ROLLING MINI-GAME OVERLAY */}
        {rollingOpen && (
          <div className="absolute inset-0 z-20 bg-black/90 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#161923] border border-emerald-400/35 p-5 space-y-4 animate-choice-slide-up">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold">🌿 Rolling Table</h3>
                <button
                  type="button"
                  onClick={() => setRollingOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Table Visual */}
              <div
                className={`rounded-2xl bg-gradient-to-br from-[#2B1F16] to-[#1A120D] border border-amber-500/30 p-5 text-center space-y-2 ${
                  rollResult?.outcome === 'fail' || rollResult?.outcome === 'critical_fail'
                    ? 'animate-paper-tear'
                    : ''
                }`}
              >
                <div className="text-4xl flex items-center justify-center gap-3">
                  <span>{papers > 0 ? '📄' : '🪈'}</span>
                  <span>🌿</span>
                  {filters > 0 && useFilter && <span>🧻</span>}
                  {hasGrinder && <span>⚙️</span>}
                </div>
                <div className="text-[11px] text-amber-200/80 font-semibold">
                  {papers > 0 ? 'Rizla Paper' : 'Pipe'} · Dagga ({stash.weed})
                  {hasGrinder ? ' · Grinder (+20%)' : ''}
                </div>
              </div>

              {/* Rolling Skill Bar */}
              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <span>Rolling Skill: {skillTier.label}</span>
                  <span className="font-mono">{rollingSkill}/100</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#22C55E] transition-all duration-300"
                    style={{ width: `${rollingSkill}%` }}
                  />
                </div>
                <div className="text-[10px] text-white/55">{skillTier.desc}</div>
              </div>

              {filters > 0 && !rollResult && (
                <label className="flex items-center gap-2 text-xs font-semibold text-white/85">
                  <input
                    type="checkbox"
                    checked={useFilter}
                    onChange={(e) => setUseFilter(e.target.checked)}
                    className="rounded"
                  />
                  Use Filter Tip ({filters} left · +8% roll bonus)
                </label>
              )}

              {rollResult && (
                <div
                  className={`rounded-2xl p-3.5 text-center space-y-1 border ${
                    rollResult.outcome === 'perfect'
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                      : rollResult.outcome === 'okay'
                      ? 'bg-sky-500/15 border-sky-400/40 text-sky-100'
                      : 'bg-rose-500/15 border-rose-400/40 text-rose-100'
                  }`}
                >
                  <div className="text-sm font-black">{rollResult.title}</div>
                  <div className="text-xs leading-snug">{rollResult.msg}</div>
                  <div className="text-[11px] font-mono font-bold pt-1">
                    Rolling Skill: {rollResult.skillBefore} → {rollResult.skillAfter}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <button
                  type="button"
                  disabled={stash.weed < 0.5 || (papers < 1 && !hasPipe)}
                  onClick={handleRollIt}
                  className="w-full min-h-[48px] rounded-xl bg-[#22C55E] hover:bg-[#4ADE80] text-black font-black text-sm disabled:opacity-40"
                >
                  🎲 Roll It
                </button>
                {friendNpc && (
                  <button
                    type="button"
                    onClick={handleAskFriendTeach}
                    className="w-full min-h-[40px] rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-200 font-bold text-xs"
                  >
                    🤝 Ask {friendNpc.name} To Teach Me (+15 Skill)
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setRollingOpen(false)}
                  className="w-full min-h-[40px] rounded-xl border border-white/25 text-white font-bold text-xs"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: CONFIRM SMOKING */}
        {confirmSmoke && (
          <div className="absolute inset-0 z-20 bg-black/85 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#161923] border border-white/20 p-5 space-y-4 text-center animate-choice-slide-up">
              <div className="text-4xl">🔥</div>
              <h3 className="text-base font-extrabold">
                Smoke 1 Dagga/Weed Joint at home?
              </h3>
              <p className="text-xs text-white/70">
                This will use 1 Ready Joint from your Home Stash. Drug Addiction +5%.
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmSmoke(false)}
                  className="min-h-[44px] rounded-xl border border-white/25 text-white font-bold text-xs"
                >
                  No
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmSmokeJoint()}
                  className="min-h-[44px] rounded-xl bg-[#22C55E] text-black font-black text-xs"
                >
                  Yes, Light Up
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: 3-SECOND COUCH + SMOKE CLOUD + BLURRY WAVY ANIMATION */}
        {smokingAnim && (
          <div className="absolute inset-0 z-40 bg-gradient-to-b from-[#171226] via-[#121B21] to-[#0B0D12] flex flex-col items-center justify-center p-6 overflow-hidden">
            <div className="relative text-center space-y-4 animate-wavy-high">
              <div className="relative inline-block">
                <span className="text-7xl">🛋️</span>
                <span className="text-5xl absolute -top-2 left-3">😌</span>
                <span className="text-4xl absolute -top-6 right-0 animate-smoke-cloud">💨</span>
                <span
                  className="text-5xl absolute -top-10 left-8 animate-smoke-cloud"
                  style={{ animationDelay: '0.6s' }}
                >
                  💨
                </span>
                <span
                  className="text-4xl absolute -top-4 left-0 animate-smoke-cloud"
                  style={{ animationDelay: '1.2s' }}
                >
                  💨
                </span>
              </div>
              <div className="text-xl font-black tracking-wide text-purple-200">
                Lighting up on the couch...
              </div>
              <div className="text-xs text-white/65">Slow vibes drifting through the room...</div>
            </div>
          </div>
        )}

        {/* STEP 3: SMOKING EFFECT OUTCOME POPUP */}
        {smokeResult && !smokingAnim && (
          <div className="absolute inset-0 z-30 bg-black/85 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#161923] border border-purple-400/40 p-5 space-y-4 text-center animate-choice-slide-up">
              <div className="text-4xl">💨</div>
              <h3 className="text-lg font-extrabold">{smokeResult.title}</h3>
              <p className="text-xs text-white/80 leading-relaxed">{smokeResult.text}</p>
              <button
                type="button"
                onClick={() => {
                  const hadHall = Boolean(smokeResult.hallucination);
                  setSmokeResult(null);
                  if (!hadHall) onClose();
                }}
                className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white font-extrabold text-sm"
              >
                {smokeResult.hallucination ? 'Whoa... What is happening?!' : 'Continue → Back to Life'}
              </button>
            </div>
          </div>
        )}

        {/* HALLUCINATION / TRIP EVENT MODAL */}
        {activeHallucination && !smokeResult && !smokingAnim && (
          <div className="absolute inset-0 z-40 bg-[#0D0614]/95 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#1D0F2E] border border-purple-400/50 p-5 space-y-4 animate-choice-slide-up">
              <div className="text-center space-y-1">
                <div className="text-5xl">{activeHallucination.emoji}</div>
                <div className="text-[10.5px] font-black uppercase tracking-widest text-purple-300">
                  Trip / Hallucination Event
                </div>
                <h3 className="text-lg font-black">{activeHallucination.title}</h3>
              </div>
              <p className="text-xs text-white/85 leading-relaxed text-center">
                {activeHallucination.story}
              </p>
              <div className="space-y-2">
                {activeHallucination.choices.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      const res = resolveHallucinationChoice(sim, activeHallucination, c.id);
                      commit(res.state);
                      setNotice({ ok: true, text: res.msg });
                    }}
                    className="w-full rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 p-3 text-left"
                  >
                    <div className="text-xs font-extrabold">{c.label}</div>
                    <div className="text-[10.5px] text-purple-200/80">{c.sublabel}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {smokingIntercept && (
        <IndoorSmokingInterceptModal
          intercept={smokingIntercept}
          onChoose={handleResolveSmokingIntercept}
        />
      )}

      {activeHomeEvent && (
        <EventCardModal
          emoji={activeHomeEvent.emoji}
          category={activeHomeEvent.category}
          title={activeHomeEvent.title}
          story={activeHomeEvent.getStory(resolveHomeLocationKind(sim), homeName, sim)}
          theme={activeHomeEvent.tone}
          choices={buildHomeEventCardChoices(activeHomeEvent)}
          onChoose={handleResolveHomeEvent}
        />
      )}

      {homeEventOutcome && !activeHomeEvent && (
        <EventCardModal
          emoji={homeEventOutcome.emoji}
          category="HOME · OUTCOME"
          title={homeEventOutcome.title}
          story={homeEventOutcome.text}
          theme={homeEventOutcome.ok ? 'family' : 'money'}
          choices={[{ id: 'continue', label: 'Back to Home', subtitle: 'Continue your day' }]}
          onChoose={() => {
            setHomeEventOutcome(null);
          }}
        />
      )}
    </div>
  );
};
