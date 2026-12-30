import React, { useMemo, useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { formatRand, type SimState } from '../game/mylife';
import {
  advanceRefereeMatchAfterReaction,
  applyRefereeSeasonReview,
  createInitialRefereeCareer,
  ensureRefereeYearSync,
  finalizeRefereeMatch,
  generateRefereeFixtures,
  performRefereeHubAction,
  REFEREE_LEAGUES,
  REFEREE_MAX_MATCHES_PER_YEAR,
  REFEREE_SEASON_MATCHES,
  setRefereeTactics,
  startRefereeMatch,
  submitMatchDecision,
  type RefereeActiveMatch,
  type RefereeHubActionId,
  type RefereeMatchFixture,
  type RefereeSeasonReview,
  type RefereeTacticsId,
} from '../game/refereeCareer';
import { EventCardModal } from './shared/EventCardModal';

export interface RefereeHubModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState, noticeMsg?: string) => void;
  onReturnToLog: () => void;
  onClose: () => void;
}

const HUB_ACTIONS: Array<{
  id: RefereeHubActionId;
  emoji: string;
  label: string;
  subtitle: string;
}> = [
  {
    id: 'chat_coaches',
    emoji: '💬',
    label: 'Chat with Coaches',
    subtitle: 'Composure +6%, Mood +4 · Once per year',
  },
  {
    id: 'fitness_workout',
    emoji: '🏃',
    label: 'Fitness Workout',
    subtitle: 'Fitness +10%, Health +4 · Once per year',
  },
  {
    id: 'watch_footage',
    emoji: '📺',
    label: 'Watch Game Footage',
    subtitle: 'Match Composure +12% · Once per year',
  },
  {
    id: 'laws_revision',
    emoji: '📘',
    label: 'Laws Revision',
    subtitle: 'Law Mastery +10% · Once per year',
  },
];

const TACTICS_LABELS: Record<RefereeTacticsId, string> = {
  strict: 'Strict',
  balanced: 'Balanced',
  let_it_flow: 'Let It Flow',
};

function formatHeatBadge(heat: RefereeMatchFixture['heat']): string {
  if (heat === 'Derby' || heat === 'Cup Final' || heat === 'CAF') {
    return 'bg-rose-500/20 text-rose-200 border-rose-400/40';
  }
  if (heat === 'NFD' || heat === 'Medium') {
    return 'bg-amber-500/20 text-amber-200 border-amber-400/40';
  }
  return 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40';
}

function formatTierLabel(tier: RefereeMatchFixture['difficultyTier']): string {
  if (tier === 'chaos_max') return '🔥 CHAOS MAX';
  if (tier === 'psl') return '📺 PSL PRESSURE';
  if (tier === 'nfd') return '⚡ NFD TEMPO';
  return '🌱 BEGINNER';
}

export const RefereeHubModal: React.FC<RefereeHubModalProps> = ({
  sim,
  onUpdateSim,
  onReturnToLog,
  onClose,
}) => {
  const career = useMemo(
    () => ensureRefereeYearSync(sim) ?? createInitialRefereeCareer(65, sim.age),
    [sim]
  );
  const league = REFEREE_LEAGUES[career.league];
  const matchesRemainingThisYear = Math.max(0, REFEREE_MAX_MATCHES_PER_YEAR - career.matchesThisYear);
  const matchCooldownHit = matchesRemainingThisYear === 0;
  const currentTactics: RefereeTacticsId = career.tactics ?? 'balanced';

  const [fixtures, setFixtures] = useState<RefereeMatchFixture[] | null>(null);
  const [activeMatch, setActiveMatch] = useState<RefereeActiveMatch | null>(null);
  const [statsOpen, setStatsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [tacticsOpen, setTacticsOpen] = useState(false);
  const [actionPopup, setActionPopup] = useState<{
    emoji: string;
    title: string;
    msg: string;
    pendingSim: SimState;
  } | null>(null);
  const [seasonReview, setSeasonReview] = useState<{
    review: RefereeSeasonReview;
    stateAfterMatch: SimState;
    lastMsg: string;
  } | null>(null);

  const handleOpenFixtures = () => {
    if (matchCooldownHit) return;
    setFixtures(generateRefereeFixtures(career.league));
  };

  const handlePickFixture = (fixture: RefereeMatchFixture) => {
    setFixtures(null);
    setActiveMatch(startRefereeMatch(career, fixture));
  };

  const handleHubAction = (actionId: RefereeHubActionId) => {
    if (career.actionsDoneThisYear[actionId]) return;
    const res = performRefereeHubAction(sim, actionId);
    if (!res.ok) return;
    const meta = HUB_ACTIONS.find((a) => a.id === actionId)!;
    setActionPopup({
      emoji: meta.emoji,
      title: meta.label,
      msg: res.msg,
      pendingSim: res.state,
    });
  };

  const handleDecisionChoose = (choiceId: string) => {
    if (!activeMatch) return;
    if (activeMatch.phase === 'decision') {
      setActiveMatch(submitMatchDecision(activeMatch, choiceId));
    } else if (activeMatch.phase === 'reaction') {
      setActiveMatch(advanceRefereeMatchAfterReaction(activeMatch));
    } else if (activeMatch.phase === 'report') {
      const finalized = finalizeRefereeMatch(sim, activeMatch);
      setActiveMatch(null);
      if (finalized.seasonReview) {
        onUpdateSim(finalized.state, finalized.msg);
        setSeasonReview({
          review: finalized.seasonReview,
          stateAfterMatch: finalized.state,
          lastMsg: finalized.msg,
        });
      } else {
        onUpdateSim(finalized.state, finalized.msg);
        onReturnToLog();
      }
    }
  };

  const handleSeasonReviewChoose = () => {
    if (!seasonReview) return;
    if (seasonReview.review.step === 1) {
      setSeasonReview({
        ...seasonReview,
        review: { ...seasonReview.review, step: 2 },
      });
      return;
    }
    const nextState = applyRefereeSeasonReview(seasonReview.stateAfterMatch, seasonReview.review);
    const headline = seasonReview.review.headline;
    setSeasonReview(null);
    onUpdateSim(nextState, headline);
    onReturnToLog();
  };

  // --- PRIORITY 1: Season Review 2-step EventCardModal chain ---
  if (seasonReview) {
    const rev = seasonReview.review;
    const isStep1 = rev.step === 1;
    const theme =
      rev.outcome === 'fired' || rev.outcome === 'demoted'
        ? 'danger'
        : rev.outcome === 'promoted' || rev.outcome === 'top_retained'
        ? 'money'
        : 'work';

    return (
      <EventCardModal
        emoji={
          rev.outcome === 'promoted'
            ? '🏆'
            : rev.outcome === 'top_retained'
            ? '👑'
            : rev.outcome === 'fired'
            ? '🚫'
            : rev.outcome === 'demoted'
            ? '📉'
            : '📋'
        }
        category={`REFEREE · SEASON ${career.seasonNumber} REVIEW`}
        stepCurrent={rev.step}
        stepTotal={2}
        theme={theme}
        title={isStep1 ? `Season ${career.seasonNumber} Complete` : rev.headline}
        story={
          isStep1
            ? `You officiated ${rev.matchesPlayed}/${REFEREE_SEASON_MATCHES} matches in ${rev.league.name}. Season Average: ${rev.avgRating.toFixed(1)}/10 · Season Pay: ${formatRand(rev.payEarned)}.`
            : rev.summary
        }
        choices={[
          {
            id: isStep1 ? 'see_decision' : 'finish_review',
            label: isStep1 ? 'Read SAFA Decision' : 'Return to Life Log',
            subtitle: isStep1
              ? rev.avgRating >= 8.0
                ? '8.0+ qualifies for promotion'
                : rev.avgRating < 6.5
                ? 'Below 6.5 risks demotion or release'
                : '6.5–7.9 retains league spot'
              : rev.nextLeague
              ? `Next season starts 0/${REFEREE_SEASON_MATCHES} in ${REFEREE_LEAGUES[rev.nextLeague].name}`
              : 'Your referee badge has been revoked',
          },
        ]}
        onChoose={handleSeasonReviewChoose}
      />
    );
  }

  // --- PRIORITY 2: Active Match rendered strictly with EventCardModal ---
  if (activeMatch) {
    if (activeMatch.phase === 'decision') {
      const inc = activeMatch.incidents[activeMatch.index];
      const theme =
        activeMatch.fixture.difficultyTier === 'chaos_max' || activeMatch.crowdAnger >= 65
          ? 'danger'
          : inc.isGrey
          ? 'money'
          : 'work';
      return (
        <EventCardModal
          emoji={inc.emoji}
          category={`REFEREE · ${activeMatch.league.shortName.toUpperCase()} · ${activeMatch.fixture.heat.toUpperCase()}`}
          stepCurrent={activeMatch.index + 1}
          stepTotal={activeMatch.incidents.length}
          theme={theme}
          title={`${inc.minute}' ${inc.type}`}
          story={inc.story}
          choices={inc.choices.map((c) => ({
            id: c.id,
            label: c.label,
            subtitle: c.subtitle,
          }))}
          onChoose={handleDecisionChoose}
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-semibold text-white/80">
            <span className="px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/15 font-black tabular-nums">
              {activeMatch.fixture.homeTeam} {activeMatch.homeScore}–{activeMatch.awayScore} {activeMatch.fixture.awayTeam}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10">
              {activeMatch.fixture.stadium}
            </span>
            <span
              className={`px-2.5 py-1 rounded-full border ${
                activeMatch.fixture.difficultyTier === 'chaos_max'
                  ? 'bg-rose-500/20 text-rose-200 border-rose-400/40'
                  : 'bg-white/[0.06] text-cyan-200 border-white/10'
              }`}
            >
              {formatTierLabel(activeMatch.fixture.difficultyTier)}
            </span>
            {activeMatch.crowdAnger >= 35 && (
              <span
                className={`px-2.5 py-1 rounded-full border ${
                  activeMatch.crowdAnger >= 65
                    ? 'bg-rose-500/25 text-rose-200 border-rose-400/50'
                    : 'bg-amber-500/20 text-amber-200 border-amber-400/40'
                }`}
              >
                🔥 Crowd {activeMatch.crowdAnger}%
              </span>
            )}
            {activeMatch.captainSentOff ? (
              <span className="px-2.5 py-1 rounded-full bg-rose-600/30 text-rose-100 border border-rose-400/50">
                🟥 Captain Off
              </span>
            ) : activeMatch.captainBooked ? (
              <span className="px-2.5 py-1 rounded-full bg-amber-500/25 text-amber-100 border border-amber-400/45">
                🟨 Captain Booked
              </span>
            ) : null}
          </div>
        </EventCardModal>
      );
    }

    if (activeMatch.phase === 'reaction' && activeMatch.lastReaction) {
      const isLast = activeMatch.index + 1 >= activeMatch.incidents.length;
      const reactionTheme =
        activeMatch.lastReaction.tone === 'good'
          ? 'family'
          : activeMatch.lastReaction.tone === 'grey'
          ? 'money'
          : 'danger';
      return (
        <EventCardModal
          emoji={activeMatch.lastReaction.emoji}
          category={`REFEREE · ${activeMatch.league.shortName.toUpperCase()}`}
          stepCurrent={activeMatch.index + 1}
          stepTotal={activeMatch.incidents.length}
          theme={reactionTheme}
          title={activeMatch.lastReaction.title}
          story={activeMatch.lastReaction.text}
          choices={[
            {
              id: 'next',
              label: isLast ? 'View Match Report' : 'Next Decision',
              subtitle: `Score ${activeMatch.homeScore}–${activeMatch.awayScore} · Crowd Heat ${activeMatch.crowdAnger}%`,
            },
          ]}
          onChoose={handleDecisionChoose}
        >
          {activeMatch.lastReaction.statSummary && (
            <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2 text-center text-[11.5px] font-bold text-white/85">
              {activeMatch.lastReaction.statSummary}
            </div>
          )}
        </EventCardModal>
      );
    }

    if (activeMatch.phase === 'report' && activeMatch.report) {
      const rep = activeMatch.report;
      return (
        <EventCardModal
          emoji={rep.rating >= 8.0 ? '🏆' : rep.rating >= 6.5 ? '📋' : '⚠️'}
          category="REFEREE · MATCH REPORT"
          theme={rep.rating >= 8.0 ? 'money' : rep.rating < 6.5 ? 'danger' : 'work'}
          title={rep.headline}
          story={`${rep.finalScore}. ${rep.assessorComment}`}
          choices={[
            {
              id: 'finish_match',
              label:
                career.matchesSeason + 1 >= REFEREE_SEASON_MATCHES
                  ? 'Continue to Season Review'
                  : 'Return to Life Log',
              subtitle: `Logged with Back to Referee pill · Pay +${formatRand(rep.payEarned)}`,
            },
          ]}
          onChoose={handleDecisionChoose}
        >
          <div className="space-y-2.5 text-left">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-[#22252E] border border-white/10 py-2 px-1.5">
                <div className="text-[10px] uppercase tracking-wider text-white/55">SAFA Rating</div>
                <div className="text-base font-black text-cyan-300 tabular-nums">
                  {rep.rating.toFixed(1)}/10
                </div>
              </div>
              <div className="rounded-xl bg-[#22252E] border border-white/10 py-2 px-1.5">
                <div className="text-[10px] uppercase tracking-wider text-white/55">Clean Calls</div>
                <div className="text-base font-black text-white tabular-nums">
                  {rep.correctCount}/{rep.totalCount}
                </div>
              </div>
              <div className="rounded-xl bg-[#22252E] border border-white/10 py-2 px-1.5">
                <div className="text-[10px] uppercase tracking-wider text-white/55">Pay</div>
                <div className="text-base font-black text-emerald-300 tabular-nums">
                  +{formatRand(rep.payEarned)}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#1A1D24] border border-[#2A2E38] px-3 py-2 space-y-1">
              <div className="text-[10px] font-black uppercase tracking-wider text-cyan-300">
                SAFA Assessment
              </div>
              <div className="text-[12px] text-white/85 leading-snug">{rep.safaRating}</div>
            </div>

            <div className="rounded-xl bg-[#1A1D24] border border-[#2A2E38] px-3 py-2 space-y-1.5">
              <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                Controversial Calls ({rep.controversialCalls.length})
              </div>
              {rep.controversialCalls.length === 0 ? (
                <div className="text-[12px] text-emerald-300">
                  Clean sheet — no major controversial flashpoints flagged.
                </div>
              ) : (
                <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                  {rep.controversialCalls.map((c, idx) => (
                    <div key={`${c.minute}_${idx}`} className="text-[11.5px] leading-snug text-white/80">
                      <span className="font-bold text-rose-300">{c.minute}&apos; {c.type}:</span>{' '}
                      {c.note}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2">
              <div className="rounded-xl bg-[#1A1D24] border border-[#2A2E38] px-3 py-2">
                <div className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
                  Fans Reaction
                </div>
                <div className="text-[11.5px] text-white/80 leading-snug mt-0.5">
                  {rep.fansReaction}
                </div>
              </div>
              <div className="rounded-xl bg-[#1A1D24] border border-[#2A2E38] px-3 py-2">
                <div className="text-[10px] font-black uppercase tracking-wider text-violet-300">
                  Media Reaction
                </div>
                <div className="text-[11.5px] text-white/80 leading-snug mt-0.5">
                  {rep.mediaReaction}
                </div>
              </div>
            </div>
          </div>
        </EventCardModal>
      );
    }
  }

  // --- PRIORITY 3: Hub Action Result Popup via EventCardModal ---
  if (actionPopup) {
    return (
      <EventCardModal
        emoji={actionPopup.emoji}
        category={`REFEREE · ${league.shortName.toUpperCase()}`}
        theme="work"
        title={actionPopup.title}
        story={actionPopup.msg}
        choices={[
          {
            id: 'done',
            label: 'Return to Life Log',
            subtitle: 'Tap Back to Referee pill to open hub again',
          },
        ]}
        onChoose={() => {
          onUpdateSim(actionPopup.pendingSim, actionPopup.msg);
          setActionPopup(null);
          onReturnToLog();
        }}
      />
    );
  }

  // --- MAIN HUB (Matches Other Jobs: Glow Hero + Single Stats Strip + Main Action + Lines Menu) ---
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Referee Hub"
      className="fixed inset-0 z-[10005] bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="w-full sm:max-w-[460px] max-h-[92dvh] bg-[#0F1115] border-t sm:border border-[#2A2E38] rounded-t-[24px] sm:rounded-[24px] text-white flex flex-col overflow-hidden shadow-2xl">
        {/* 1. HERO HEADER with subtle pitch-green/cyan gradient glow */}
        <div className="shrink-0 bg-gradient-to-br from-[#0E2822] via-[#10202C] to-[#0F1115] px-5 pt-3.5 pb-4 border-b border-[#25303A]">
          <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-3 sm:hidden" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-black uppercase tracking-wider text-cyan-300">
                🏁 FOOTBALL REFEREE · SEASON {career.seasonNumber}
              </div>
              <h2 className="text-[22px] font-black leading-tight text-white mt-0.5 truncate">
                {league.name}
              </h2>
              <p className="text-[12px] text-[#A8B3C2] mt-1">
                {formatRand(league.payPerMatch)}/match
                {league.monthlyRetainer > 0 ? ` + ${formatRand(league.monthlyRetainer)}/mo` : ''}
                {' · '}
                {league.decisionsPerMatch} calls/match
                {league.hasVar ? ' · VAR' : ' · No VAR'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[36px] leading-none select-none" aria-hidden="true">
                🏁
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Referee Hub"
                className="w-8 h-8 rounded-full bg-[#1C242E] hover:bg-[#283342] flex items-center justify-center text-white/85 shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* SINGLE SOLID SCROLL CONTAINER */}
        <div className="flex-1 min-h-0 overflow-y-auto bg-[#0F1115] px-4 py-4 pb-[32px] space-y-4">
          {/* 2. ONE-LINE TAPPABLE STATS STRIP */}
          <button
            type="button"
            onClick={() => setStatsOpen(true)}
            className="w-full rounded-2xl bg-[#1A1D24] hover:bg-[#20242E] border border-[#2A2E38] px-2 py-3 flex items-center divide-x divide-white/10 text-center transition-colors"
          >
            <div className="flex-1 min-w-0 px-1">
              <div className="text-[9.5px] uppercase tracking-wider text-[#9AA3B2]">Rating</div>
              <div className="text-[12.5px] font-black text-white tabular-nums mt-0.5 truncate">
                {career.matchesSeason > 0 ? `${career.ratingAvg.toFixed(1)}` : '—'}/10
              </div>
            </div>
            <div className="flex-1 min-w-0 px-1">
              <div className="text-[9.5px] uppercase tracking-wider text-[#9AA3B2]">Fitness</div>
              <div className="text-[12.5px] font-black text-emerald-400 tabular-nums mt-0.5 truncate">
                {career.fitness}%
              </div>
            </div>
            <div className="flex-1 min-w-0 px-1">
              <div className="text-[9.5px] uppercase tracking-wider text-[#9AA3B2]">Accuracy</div>
              <div className="text-[12.5px] font-black text-white tabular-nums mt-0.5 truncate">
                {career.totalDecisions > 0 ? `${career.accuracyPct}%` : '—'}
              </div>
            </div>
            <div className="flex-1 min-w-0 px-1">
              <div className="text-[9.5px] uppercase tracking-wider text-[#9AA3B2]">Matches</div>
              <div className="text-[12.5px] font-black text-cyan-300 tabular-nums mt-0.5 truncate">
                {career.matchesSeason}/{REFEREE_SEASON_MATCHES}
              </div>
            </div>
            <div className="flex-1 min-w-0 px-1">
              <div className="text-[9.5px] uppercase tracking-wider text-[#9AA3B2]">Pay</div>
              <div className="text-[12.5px] font-black text-emerald-300 tabular-nums mt-0.5 truncate">
                {formatRand(career.seasonPayEarned)}
              </div>
            </div>
          </button>

          {/* 3. MAIN ACTION: MATCHDAY ASSIGNMENT */}
          <div className="rounded-2xl bg-[#1A1D24] border border-[#2A2E38] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-[14.5px] font-black text-white">Matchday Assignment</h3>
                <p className="text-[12px] text-[#9AA3B2]">
                  {matchesRemainingThisYear} of {REFEREE_MAX_MATCHES_PER_YEAR} match slots left this year
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-[11px] font-bold text-cyan-300 shrink-0">
                {league.shortName}
              </span>
            </div>

            {!fixtures ? (
              <button
                type="button"
                disabled={matchCooldownHit}
                onClick={handleOpenFixtures}
                className={`w-full rounded-[14px] py-3.5 px-4 text-[14.5px] font-black transition-colors ${
                  matchCooldownHit
                    ? 'bg-[#252A35] text-white/40 border border-white/10 cursor-not-allowed'
                    : 'bg-cyan-400 hover:bg-cyan-300 text-[#0A101A]'
                }`}
              >
                {matchCooldownHit
                  ? 'Done this year — Grow Age to continue'
                  : '🏁 Referee a Match'}
              </button>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12px] text-[#9AA3B2]">
                  <span>Pick 1 fixture (the other 3 close)</span>
                  <button
                    type="button"
                    onClick={() => setFixtures(null)}
                    className="text-cyan-300 font-bold hover:underline"
                  >
                    Cancel
                  </button>
                </div>
                {fixtures.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handlePickFixture(f)}
                    className="w-full rounded-[14px] bg-[#222733] hover:bg-[#2B3140] border border-[#32394A] p-3.5 text-left transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-black text-white leading-tight">
                        {f.homeTeam} vs {f.awayTeam}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${formatHeatBadge(f.heat)}`}
                      >
                        {f.heat}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11.5px] text-[#9AA3B2]">
                      <span className="truncate">🏟️ {f.stadium}</span>
                      <span className="font-bold text-emerald-300 tabular-nums shrink-0 ml-2">
                        {formatRand(f.pay)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 4. CLEAN LINES MENU (HIDDEN while picking a fixture to prevent any overlap) */}
          {!fixtures && (
            <div className="rounded-2xl bg-[#1A1D24] border border-[#2A2E38] overflow-hidden divide-y divide-white/[0.08]">
              {/* My Stats */}
              <button
                type="button"
                onClick={() => setStatsOpen(true)}
                className="w-full px-4 py-3.5 bg-[#1A1D24] hover:bg-[#222733] flex items-center gap-3 text-left transition-colors"
              >
                <span className="text-[20px] w-7 text-center shrink-0">📊</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-bold text-white leading-tight">My Stats</div>
                  <div className="text-[11.5px] text-[#9AA3B2] mt-0.5 truncate">
                    Rating, accuracy, fitness, cards given
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#7E8799] shrink-0" />
              </button>

              {/* Season History */}
              <button
                type="button"
                onClick={() => setHistoryOpen(true)}
                className="w-full px-4 py-3.5 bg-[#1A1D24] hover:bg-[#222733] flex items-center gap-3 text-left transition-colors"
              >
                <span className="text-[20px] w-7 text-center shrink-0">🏆</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-bold text-white leading-tight">Season History</div>
                  <div className="text-[11.5px] text-[#9AA3B2] mt-0.5 truncate">
                    Past seasons, matches, pay, promotion progress
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#7E8799] shrink-0" />
              </button>

              {/* 4 Yearly Preparation Lines */}
              {HUB_ACTIONS.map((act) => {
                const done = career.actionsDoneThisYear[act.id];
                return (
                  <button
                    key={act.id}
                    type="button"
                    disabled={done}
                    onClick={() => handleHubAction(act.id)}
                    className={`w-full px-4 py-3.5 flex items-center gap-3 text-left transition-colors ${
                      done
                        ? 'bg-[#161920] opacity-55 cursor-not-allowed'
                        : 'bg-[#1A1D24] hover:bg-[#222733]'
                    }`}
                  >
                    <span className="text-[20px] w-7 text-center shrink-0">{act.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-bold text-white leading-tight">
                        {act.label}
                      </div>
                      <div className="text-[11.5px] text-[#9AA3B2] mt-0.5 truncate">
                        {done ? 'Used this year · Grow Age to repeat' : act.subtitle}
                      </div>
                    </div>
                    {done ? (
                      <span className="text-[11.5px] font-bold text-emerald-400 shrink-0">
                        Done ✓
                      </span>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#7E8799] shrink-0" />
                    )}
                  </button>
                );
              })}

              {/* Referee Tactics */}
              <button
                type="button"
                onClick={() => setTacticsOpen(true)}
                className="w-full px-4 py-3.5 bg-[#1A1D24] hover:bg-[#222733] flex items-center gap-3 text-left transition-colors"
              >
                <span className="text-[20px] w-7 text-center shrink-0">🎯</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-bold text-white leading-tight">
                    Referee Tactics
                  </div>
                  <div className="text-[11.5px] text-[#9AA3B2] mt-0.5 truncate">
                    Your style: {TACTICS_LABELS[currentTactics]}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#7E8799] shrink-0" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 5. STATS POPUP */}
      {statsOpen && (
        <EventCardModal
          emoji="📊"
          category={`REFEREE · ${league.shortName.toUpperCase()} STATS`}
          theme="work"
          title="My Referee Stats"
          story={`${league.name} · Season ${career.seasonNumber} (${career.matchesSeason}/${REFEREE_SEASON_MATCHES} matches)`}
          onClose={() => setStatsOpen(false)}
          choices={[{ id: 'close', label: 'Close' }]}
          onChoose={() => setStatsOpen(false)}
        >
          <div className="rounded-2xl bg-[#1A1D24] border border-[#2A2E38] px-3.5 py-2.5 divide-y divide-white/[0.08] text-[13px]">
            <div className="py-2 flex justify-between">
              <span className="text-[#9AA3B2]">Average Rating</span>
              <span className="font-black text-cyan-300 tabular-nums">
                {career.matchesSeason > 0 ? `${career.ratingAvg.toFixed(1)}/10` : '—/10'}
              </span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[#9AA3B2]">Fitness</span>
              <span className="font-black text-emerald-400 tabular-nums">{career.fitness}%</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[#9AA3B2]">Decision Accuracy</span>
              <span className="font-black text-white tabular-nums">
                {career.totalDecisions > 0
                  ? `${career.accuracyPct}% (${career.correctDecisions}/${career.totalDecisions})`
                  : '—'}
              </span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[#9AA3B2]">Cards &amp; Flashpoints</span>
              <span className="font-black text-amber-300 tabular-nums">
                {career.cardsGiven ?? 0}
              </span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[#9AA3B2]">Match Composure</span>
              <span className="font-black text-cyan-200 tabular-nums">{career.hintClarity}%</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[#9AA3B2]">Career Pay Earned</span>
              <span className="font-black text-emerald-300 tabular-nums">
                {formatRand(career.careerPayEarned)} ({career.careerMatches} matches)
              </span>
            </div>
          </div>
        </EventCardModal>
      )}

      {/* SEASON HISTORY POPUP */}
      {historyOpen && (
        <EventCardModal
          emoji="🏆"
          category="REFEREE · SEASON HISTORY"
          theme="money"
          title="Season History & Promotion"
          story="Score 8.0+ average across 10 matches to promote. 6.5–7.9 keeps your spot. Below 6.5 demotes (or releases in Regional)."
          onClose={() => setHistoryOpen(false)}
          choices={[{ id: 'close', label: 'Close' }]}
          onChoose={() => setHistoryOpen(false)}
        >
          <div className="rounded-2xl bg-[#1A1D24] border border-[#2A2E38] p-3 space-y-2 text-[12.5px]">
            <div className="flex justify-between">
              <span className="text-[#9AA3B2]">Current Progress</span>
              <span className="font-black text-cyan-300 tabular-nums">
                {career.matchesSeason}/{REFEREE_SEASON_MATCHES} · {league.shortName}
              </span>
            </div>
            {career.seasonHistory.length === 0 ? (
              <div className="text-center text-[#9AA3B2] py-2">
                No completed seasons yet. Finish 10 matches to record Season {career.seasonNumber}.
              </div>
            ) : (
              <div className="divide-y divide-white/[0.08]">
                {career.seasonHistory.map((item) => (
                  <div key={`${item.seasonNumber}_${item.league}`} className="py-2 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-bold text-white truncate">
                        S{item.seasonNumber} · {REFEREE_LEAGUES[item.league].shortName}
                      </div>
                      <div className="text-[11px] text-[#9AA3B2] uppercase">{item.outcome}</div>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <div className="font-bold text-cyan-300">{item.avgRating.toFixed(1)}/10</div>
                      <div className="text-[11px] text-emerald-300">{formatRand(item.payEarned)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </EventCardModal>
      )}

      {/* REFEREE TACTICS PICKER */}
      {tacticsOpen && (
        <EventCardModal
          emoji="🎯"
          category="REFEREE · TACTICS"
          theme="work"
          title="Referee Tactics"
          story={`Current style: ${TACTICS_LABELS[currentTactics]}. Choose how you manage tempers and flow on matchday.`}
          onClose={() => setTacticsOpen(false)}
          choices={[
            {
              id: 'strict',
              label: '🟥 Strict',
              subtitle: 'Zero tolerance on dissent and late tackles',
            },
            {
              id: 'balanced',
              label: '⚖️ Balanced',
              subtitle: 'By the book — fair blend of warnings and flow',
            },
            {
              id: 'let_it_flow',
              label: '🏃 Let It Flow',
              subtitle: 'Play advantage often and keep the tempo fast',
            },
          ]}
          onChoose={(id) => {
            const res = setRefereeTactics(sim, id as RefereeTacticsId);
            onUpdateSim(res.state, res.msg);
            setTacticsOpen(false);
          }}
        />
      )}
    </div>
  );
};
