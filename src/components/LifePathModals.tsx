import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  Compass,
  Flame,
  Home,
  MessageSquare,
  Shirt,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ensureActionCounters,
  ensureLifePathState,
  formatRand,
  getLifePathDef,
  LIFE_PATH_RANK_XP,
  PATH_MOVIE_EVENTS_5,
  PathMovieEventDef,
  SimState,
  WORLD_STREET_ACTIONS,
  WorldStreetActionId,
} from '../game/mylife';

// =========================================================================
// 1. NPC OFFER DIALOGUE POPUP (Triggered by action counters, NOT a quest menu)
// =========================================================================
export const LifePathOfferModal: React.FC<{
  sim: SimState;
  onRespond: (accept: boolean) => void;
}> = ({ sim, onRespond }) => {
  const def = getLifePathDef(sim.pendingLifePathOffer);
  if (!def) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Life Path NPC Offer"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/85 backdrop-blur-sm"
    >
      <div
        className={`w-full max-w-md rounded-[26px] bg-gradient-to-b ${def.colorClass} bg-[#0D1322] border-2 text-white shadow-[0_24px_75px_rgba(0,0,0,0.9)] overflow-hidden`}
      >
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-black/40 border border-white/20 flex items-center justify-center text-3xl">
              {def.emoji}
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                Encounter at {def.offerNpcLocation}
              </div>
              <h2 className="text-lg font-black text-white">{def.offerNpcName} approaches you</h2>
            </div>
          </div>

          <div className="rounded-2xl bg-black/45 border border-white/15 p-4 text-sm leading-relaxed text-white/95 italic">
            "{def.offerLine}"
          </div>

          <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3 text-xs space-y-1 text-white/85">
            <div><span className="font-bold text-amber-200">New Life:</span> {def.occupationName} (Rank 1: {def.ranks[0]})</div>
            <div><span className="font-bold text-amber-200">New Home:</span> {def.homeLocation} · Wake up {def.wakeUpTime}</div>
            <div><span className="font-bold text-amber-200">Clothes:</span> {def.clothesByRank[0]}</div>
            <div><span className="font-bold text-rose-300">Strict Rules:</span> {def.forbiddenRuleLabel}</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onRespond(true)}
              className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-slate-950 font-black py-3 px-4 text-sm shadow-lg"
            >
              ✅ Accept This Life
            </button>
            <button
              type="button"
              onClick={() => onRespond(false)}
              className="rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-3 px-4 text-sm"
            >
              ⏳ Not Yet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 2. BIG TRANSFORMATION BANNER ("YOUR LIFE HAS CHANGED")
// =========================================================================
export const LifePathChangedBannerModal: React.FC<{
  sim: SimState;
  onDismiss: () => void;
}> = ({ sim, onDismiss }) => {
  if (!sim.lifePathChangedBanner) return null;
  const lp = ensureLifePathState(sim);
  const def = getLifePathDef(lp.activePathId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Life Has Changed"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
    >
      <div className="w-full max-w-md rounded-[28px] bg-gradient-to-b from-amber-500/25 via-[#13192B] to-[#0B0F1A] border-2 border-amber-400/70 p-6 text-center text-white space-y-4 shadow-[0_24px_80px_rgba(250,204,21,0.3)]">
        <div className="text-5xl">{def?.emoji ?? '✨'}</div>
        <div className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">
          Life Transformation
        </div>
        <h2 className="text-2xl font-black text-white leading-tight">
          {sim.lifePathChangedBanner}
        </h2>
        {def && (
          <div className="rounded-2xl bg-black/40 border border-white/15 p-3.5 text-left text-xs space-y-1.5 text-white/85">
            <div>🏠 <span className="font-bold text-white">Home:</span> {lp.homeLocation}</div>
            <div>👕 <span className="font-bold text-white">Uniform:</span> {lp.clothesLabel}</div>
            <div>⏰ <span className="font-bold text-white">Schedule:</span> Wake up {lp.wakeUpTime}</div>
            <div>🤝 <span className="font-bold text-white">Mentor:</span> {def.mentorName} + 3 new contacts added to your phone!</div>
          </div>
        )}
        <button
          type="button"
          onClick={onDismiss}
          className="w-full rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3 text-sm"
        >
          Begin My New Life →
        </button>
      </div>
    </div>
  );
};

// =========================================================================
// 3. LIFE PATH HUB CARD (Daily Tasks, Rank XP, Mentor Leave, Movie Event)
// =========================================================================
export const LifePathDashboardCard: React.FC<{
  sim: SimState;
  onCompleteTask: (taskId: string) => void;
  onLeaveConfirm: () => void;
  onTriggerMovieEvent: () => void;
  onOpenStreetActions: () => void;
}> = ({
  sim,
  onCompleteTask,
  onLeaveConfirm,
  onTriggerMovieEvent,
  onOpenStreetActions,
}) => {
  const lp = ensureLifePathState(sim);
  const def = getLifePathDef(lp.activePathId);
  const [leaveStep, setLeaveStep] = useState<0 | 1 | 2>(0);

  if (!def) {
    return (
      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-black text-amber-300 flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              Street Choices Shape Your Life Path
            </div>
            <p className="text-[11px] text-white/70">
              Every action you take (kindness, crime, healing, taxis, church, music, soccer, fixing cars...) is watched by real people in Mzansi.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenStreetActions}
            className="shrink-0 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/40 px-3 py-2 text-xs font-black text-amber-200"
          >
            🌍 Street Actions
          </button>
        </div>
      </div>
    );
  }

  const nextRankXp = LIFE_PATH_RANK_XP[lp.rank] ?? null;
  const pct = nextRankXp ? Math.min(100, Math.round((lp.xp / nextRankXp) * 100)) : 100;
  const rankTitle = def.ranks[lp.rank - 1] ?? def.ranks[0];

  return (
    <div
      className={`rounded-2xl bg-gradient-to-br ${def.colorClass} bg-[#0D1322] border p-4 space-y-3 text-white`}
    >
      {/* Top Profile Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-[10px] font-black uppercase tracking-widest text-amber-300">
            Occupation: {def.occupationName} | Rank {lp.rank}: {rankTitle}
          </div>
          <h3 className="text-base font-black flex items-center gap-1.5">
            <span>{def.emoji}</span>
            <span>{def.occupationName} Life</span>
          </h3>
        </div>
        <button
          type="button"
          onClick={onOpenStreetActions}
          className="rounded-xl bg-black/35 hover:bg-black/50 border border-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white"
        >
          🌍 Actions
        </button>
      </div>

      {/* Path XP Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-bold text-white/80">
          <span>Path XP: {lp.xp}{nextRankXp ? ` / ${nextRankXp}` : ' (MAX RANK)'}</span>
          <span>Rules Broken: {lp.ruleStrikes}/3</span>
        </div>
        <div className="h-2 rounded-full bg-black/45 overflow-hidden border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Lifestyle Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-white/85">
        <div className="flex items-center gap-1.5 bg-black/30 rounded-xl px-2.5 py-1.5">
          <Home className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span className="truncate">{lp.homeLocation} ({lp.wakeUpTime})</span>
        </div>
        <div className="flex items-center gap-1.5 bg-black/30 rounded-xl px-2.5 py-1.5">
          <Shirt className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
          <span className="truncate">{lp.clothesLabel}</span>
        </div>
      </div>

      {lp.mentorWarning && (
        <div className="rounded-xl bg-rose-500/20 border border-rose-400/50 px-3 py-2 text-xs font-bold text-rose-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{lp.mentorWarning}</span>
        </div>
      )}

      {/* Daily Tasks Checklist */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-black uppercase tracking-wider text-white/70">
          Daily {def.occupationName} Tasks (Don't miss 3 cycles in a row!)
        </div>
        {lp.dailyTasks.map((t) => (
          <button
            key={t.id}
            type="button"
            disabled={t.done}
            onClick={() => onCompleteTask(t.id)}
            className={`w-full text-left rounded-xl px-3 py-2 border flex items-center justify-between gap-2 text-xs transition ${
              t.done
                ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-200 opacity-75'
                : 'bg-black/35 hover:bg-black/55 border-white/15 text-white'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              {t.done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-white/50 shrink-0" />
              )}
              <span className={t.done ? 'line-through truncate' : 'font-bold truncate'}>{t.label}</span>
            </div>
            <span className="shrink-0 text-[10px] font-black text-amber-300">
              +{t.xpReward} XP {t.cashPay > 0 ? `· +${formatRand(t.cashPay)}` : t.cashPay < 0 ? `· ${formatRand(t.cashPay)}` : ''}
            </span>
          </button>
        ))}
      </div>

      {/* Movie Storyline Event & Mentor Leave Flow */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={onTriggerMovieEvent}
          className="rounded-xl bg-purple-500/25 hover:bg-purple-500/35 border border-purple-400/40 px-3 py-1.5 text-xs font-extrabold text-purple-100 flex items-center gap-1.5"
        >
          <Flame className="w-3.5 h-3.5" />
          Path Drama Event
        </button>

        {leaveStep === 0 && (
          <button
            type="button"
            onClick={() => setLeaveStep(1)}
            className="rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 text-xs font-bold text-white/85 flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Talk to {def.mentorName}
          </button>
        )}
      </div>

      {/* Mentor Two-Step Confirmation to Leave Life Path */}
      {leaveStep > 0 && (
        <div className="rounded-2xl bg-black/65 border border-rose-400/50 p-3.5 space-y-2.5">
          <div className="text-[10px] font-black uppercase tracking-widest text-rose-300">
            Speaking to Mentor · {def.mentorName} ({leaveStep}/2 Confirmations)
          </div>
          <p className="text-xs text-white/90 italic">
            {leaveStep === 1 ? def.leaveMentorPleas[0] : def.leaveMentorPleas[1]}
          </p>
          <div className="flex gap-2">
            {leaveStep === 1 ? (
              <button
                type="button"
                onClick={() => setLeaveStep(2)}
                className="flex-1 rounded-xl bg-rose-500/30 hover:bg-rose-500/45 border border-rose-400/50 py-2 text-xs font-black text-rose-100"
              >
                "I want to leave this life" (1/2)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setLeaveStep(0);
                  onLeaveConfirm();
                }}
                className="flex-1 rounded-xl bg-rose-600 hover:bg-rose-500 py-2 text-xs font-black text-white"
              >
                Confirm Final Leave (2/2)
              </button>
            )}
            <button
              type="button"
              onClick={() => setLeaveStep(0)}
              className="rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-bold text-white"
            >
              Stay
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 4. FIVE DRAMATIC MOVIE STORYLINE EVENTS INSIDE ANY LIFE PATH
// =========================================================================
export const LifePathMovieEventModal: React.FC<{
  sim: SimState;
  onChoose: (eventId: PathMovieEventDef['id'], choiceIndex: number) => void;
}> = ({ sim, onChoose }) => {
  const lp = ensureLifePathState(sim);
  const def = getLifePathDef(lp.activePathId);
  const ev = PATH_MOVIE_EVENTS_5.find((e) => e.id === sim.pendingPathMovieEvent);
  if (!def || !ev) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ev.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/85 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-[24px] bg-[#121628] border-2 border-purple-400/50 p-5 text-white space-y-4 shadow-[0_24px_75px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-2xl">
            {ev.emoji}
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-purple-300">
              {def.occupationName} Movie Storyline
            </div>
            <h2 className="text-base font-black text-white">{ev.title}</h2>
          </div>
        </div>

        <p className="text-sm text-white/90 leading-relaxed bg-black/35 rounded-2xl p-3.5 border border-white/10">
          {ev.buildStory(def)}
        </p>

        <div className="space-y-2">
          {ev.choices.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onChoose(ev.id, idx)}
              className="w-full text-left rounded-2xl bg-white/[0.06] hover:bg-purple-500/25 border border-white/15 px-4 py-3 transition"
            >
              <div className="text-sm font-black text-white">{c.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 5. STREET & DISTRICT ACTIONS MODAL (All 23 organic actions)
// =========================================================================
export const WorldStreetActionsModal: React.FC<{
  sim: SimState;
  onPerformAction: (actionId: WorldStreetActionId) => void;
  onClose: () => void;
}> = ({ sim, onPerformAction, onClose }) => {
  const [cat, setCat] = useState<'ALL' | 'Kindness' | 'Community' | 'Hustle & Talent' | 'Health & Faith' | 'Street Risk'>('ALL');
  const counters = ensureActionCounters(sim);
  const categories: ('ALL' | 'Kindness' | 'Community' | 'Hustle & Talent' | 'Health & Faith' | 'Street Risk')[] = [
    'ALL',
    'Kindness',
    'Community',
    'Hustle & Talent',
    'Health & Faith',
    'Street Risk',
  ];

  const items = WORLD_STREET_ACTIONS.filter((a) => cat === 'ALL' || a.category === cat);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mzansi Street Actions"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-[88vh] max-h-[780px] rounded-[24px] bg-[#0F1523] border border-white/15 text-white flex flex-col overflow-hidden shadow-2xl"
      >
        <div className="px-4 py-3.5 bg-gradient-to-r from-amber-600/30 via-slate-900 to-emerald-700/30 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
          <div>
            <h2 className="text-base font-black text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              Mzansi Street &amp; Neighbourhood Actions
            </h2>
            <p className="text-[11px] text-white/70">
              Every action opens a random street story &amp; choice · Money: {formatRand(sim.money)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Street Actions"
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-2.5 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto shrink-0">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3 py-1 rounded-full text-xs font-extrabold whitespace-nowrap ${
                cat === c ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white/75 hover:bg-white/15'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 journal-scroll">
          {items.map((a) => {
            const lockedAge = sim.age < a.minAge;
            const lockedCash = a.cost > 0 && sim.money < a.cost;
            const disabled = lockedAge || lockedCash;
            const firstKey = Object.keys(a.counterIncrements)[0] as keyof typeof counters | undefined;
            const countVal = firstKey ? counters[firstKey] : null;
            return (
              <button
                key={a.id}
                type="button"
                disabled={disabled}
                onClick={() => onPerformAction(a.id)}
                className={`text-left rounded-2xl p-3 border transition flex flex-col justify-between gap-1.5 ${
                  disabled
                    ? 'bg-white/[0.02] border-white/5 opacity-45 cursor-not-allowed'
                    : a.category === 'Street Risk'
                    ? 'bg-rose-500/10 hover:bg-rose-500/20 border-rose-400/30'
                    : 'bg-white/[0.05] hover:bg-white/[0.1] border-white/15'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-black text-white">
                    {a.emoji} {a.title}
                  </div>
                  {a.cost > 0 && (
                    <span className="text-[10px] font-black text-amber-300 shrink-0">R{a.cost}</span>
                  )}
                </div>
                <div className="text-[11px] text-white/70">{a.subtitle}</div>
                <div className="flex items-center justify-between text-[10px] font-bold text-white/55 pt-1">
                  <span>{lockedAge ? `Age ${a.minAge}+` : a.category}</span>
                  {countVal !== null && <span>Done: {countVal}x</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 6. INTERACTIVE STREET STORY CHOICE POPUP (Appears over Life Log)
// =========================================================================
export const StreetActionSceneModal: React.FC<{
  sim: SimState;
  onChoose: (choiceId: string) => void;
}> = ({ sim, onChoose }) => {
  const pending = sim.pendingStreetScene;
  if (!pending) return null;
  const { scene } = pending;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={scene.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-[24px] bg-[#101624] border-2 border-amber-400/50 text-white shadow-[0_24px_75px_rgba(0,0,0,0.9)] overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-amber-600/30 via-[#151D30] to-slate-900 border-b border-white/10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-2xl shrink-0">
            {scene.emoji}
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-black uppercase tracking-widest text-amber-300">
              Street Moment · Age {sim.age}y {sim.months}m
            </div>
            <h2 className="text-base font-black text-white truncate">{scene.title}</h2>
          </div>
        </div>

        <div className="p-4 space-y-3.5">
          <p className="text-xs text-white/75 leading-relaxed bg-black/35 rounded-xl p-3 border border-white/10">
            {scene.logIntro}
          </p>
          <p className="text-sm font-bold text-white leading-snug">{scene.promptText}</p>

          <div className="space-y-2">
            {scene.choices.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onChoose(c.id)}
                className="w-full text-left rounded-2xl bg-white/[0.06] hover:bg-amber-400/20 border border-white/15 hover:border-amber-300/50 px-4 py-3 transition"
              >
                <div className="text-sm font-black text-white">{c.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
