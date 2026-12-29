import React from 'react';
import { X } from 'lucide-react';
import { formatRand, type SimState } from '../game/mylife';
import {
  getPitchOptionsForSession,
  resolveInterviewDecision,
  submitInterviewPitch,
  type BossReactionMood,
  type DecisionActionId,
  type InterviewPitchId,
  type OfficeInterviewSession,
} from '../game/officeInterviewEngine';

export interface OfficeInterviewModalProps {
  sim: SimState;
  session: OfficeInterviewSession;
  onChangeSession: (next: OfficeInterviewSession) => void;
  onCommitSim: (next: SimState, noticeMsg: string) => void;
  onFinishToLog: (openJobSearch?: boolean) => void;
}

function getBossFaceUI(face: BossReactionMood): { emoji: string; badgeClass: string; label: string } {
  if (face === 'Impressed') {
    return {
      emoji: '😄',
      label: 'Impressed',
      badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    };
  }
  if (face === 'Annoyed') {
    return {
      emoji: '😠',
      label: 'Annoyed',
      badgeClass: 'bg-red-500/20 text-red-300 border-red-400/40',
    };
  }
  return {
    emoji: '😐',
    label: 'Unconvinced',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
  };
}

export const OfficeInterviewModal: React.FC<OfficeInterviewModalProps> = ({
  sim,
  session,
  onChangeSession,
  onCommitSim,
  onFinishToLog,
}) => {
  const faceUI = getBossFaceUI(session.bossFace);
  const pitchOptions = getPitchOptionsForSession(session);

  const handleStartPitch = () => {
    onChangeSession({ ...session, step: 'pitch' });
  };

  const handlePitch = (pitchId: InterviewPitchId) => {
    const nextSession = submitInterviewPitch(session, pitchId);
    onChangeSession(nextSession);
  };

  const handleDecision = (action: DecisionActionId) => {
    const res = resolveInterviewDecision(sim, session, action);
    if (res.state !== sim) {
      const msg = res.session.aftermath?.headline ?? 'Office meeting completed.';
      onCommitSim(res.state, msg);
    }
    onChangeSession(res.session);
  };

  const handleClose = () => {
    if (session.step === 'aftermath') {
      onFinishToLog(session.aftermath?.openJobSearch);
      return;
    }
    onFinishToLog(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Boss Office Meeting"
      className="fixed inset-0 z-[10025] bg-[#0B0D12] text-white flex flex-col overflow-hidden"
    >
      {/* Header matching WorkplaceHubModal */}
      <header className="shrink-0 px-4 py-3 bg-[#0A2A4A] border-b border-white/15 flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-black uppercase tracking-widest text-sky-300">
            {session.mode === 'promotion' ? 'Promotion Interview' : 'Salary Review Meeting'} · {session.companyName}
          </div>
          <h2 className="text-base font-black truncate">
            🚪 {session.bossName}&apos;s Office
          </h2>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close office meeting"
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      {/* Scrollable Body */}
      <main className="flex-1 overflow-y-auto p-4 pb-10 space-y-4 max-w-xl w-full mx-auto journal-scroll">
        {/* Boss Status Card */}
        <section className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-black/40 border border-white/15 flex items-center justify-center text-3xl shrink-0">
              {faceUI.emoji}
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-base font-black text-white">{session.bossName}</span>
                <span className={`text-[10.5px] font-black px-2 py-0.5 rounded-full border ${faceUI.badgeClass}`}>
                  {faceUI.label}
                </span>
              </div>
              <div className="text-xs text-sky-300">
                {session.bossPersonality} Boss · Mood: {session.bossMood} · Rel {session.bossRelation}%
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[10.5px] font-bold">
            <span className="px-2 py-0.5 rounded bg-white/10 text-white/90">
              Perf {session.performance}%
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-white/90">
              Service {session.serviceYears.toFixed(1)} yrs
            </span>
            <span className={`px-2 py-0.5 rounded ${session.warnings > 0 ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
              Warnings {session.warnings}/3
            </span>
            {session.overtimeHours > 0 && (
              <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
                OT {session.overtimeHours}h
              </span>
            )}
            {session.mode === 'promotion' && (
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                Rival: {session.rivalFirst}
              </span>
            )}
          </div>
        </section>

        {/* STEP 1: INTRO */}
        {session.step === 'intro' && (
          <section className="space-y-3">
            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2.5">
              <div className="text-[11px] font-black uppercase tracking-wider text-sky-300">
                Step 1 · Called Into the Office
              </div>
              <p className="text-sm text-white/80 leading-relaxed">{session.secretaryIntro}</p>
              <div className="rounded-xl bg-black/35 border-l-4 border-sky-400 p-3 text-sm font-semibold text-white leading-relaxed">
                {session.bossOpeningLine}
              </div>
            </div>

            <button
              type="button"
              onClick={handleStartPitch}
              className="w-full py-3.5 rounded-2xl bg-[#38BDF8] hover:bg-sky-300 text-[#082F49] text-sm font-black shadow-lg"
            >
              Take a Seat &amp; Make Your Case →
            </button>
          </section>
        )}

        {/* STEP 2: PITCH ROUNDS */}
        {session.step === 'pitch' && (
          <section className="space-y-3">
            {session.lastReaction && (
              <div className="rounded-2xl bg-[#161A24] border border-white/15 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-black">
                  <span className="text-sky-300">Round {session.lastReaction.round} Reaction</span>
                  <span className={session.lastReaction.scoreDelta >= 0 ? 'text-emerald-300' : 'text-red-300'}>
                    {faceUI.emoji} {faceUI.label}
                  </span>
                </div>
                <p className="text-[13px] text-white/90 leading-snug">{session.lastReaction.bossReply}</p>
              </div>
            )}

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">
                Step 2 · Choose Your Pitch
              </h3>
              <span className="text-xs font-bold text-sky-300">
                Round {session.round} of {session.maxRounds}
              </span>
            </div>

            <div className="space-y-2.5">
              {pitchOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePitch(opt.id)}
                  className="w-full rounded-2xl bg-[#161A24] hover:bg-[#1E2534] border border-white/10 p-4 text-left space-y-1.5 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-black text-white">{opt.label}</span>
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 ${
                        opt.riskTag === 'Safe'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : opt.riskTag === 'Risky'
                          ? 'bg-red-500/20 text-red-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {opt.riskTag}
                    </span>
                  </div>
                  <p className="text-[13px] text-white/80 italic leading-snug">{opt.quote}</p>
                  <div className="text-[11px] text-white/50">{opt.hint}</div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* STEP 3: BOSS DECISION */}
        {session.step === 'decision' && session.outcome && (
          <section className="space-y-3">
            {session.lastReaction && (
              <div className="rounded-xl bg-[#161A24]/80 border border-white/10 p-3 text-[12.5px] text-white/80">
                <span className="font-black text-white mr-1">{faceUI.emoji}</span>
                {session.lastReaction.bossReply}
              </div>
            )}

            <div className="rounded-2xl bg-[#161A24] border border-sky-400/35 p-4 space-y-2.5">
              <div className="text-[10.5px] font-black uppercase tracking-wider text-sky-300">
                Step 3 · Boss Decision
              </div>
              <h3 className="text-lg font-black text-white">{session.outcome.headline}</h3>
              <p className="text-sm text-white/90 leading-relaxed">{session.outcome.bossLine}</p>
            </div>

            <div className="space-y-2.5">
              {session.outcome.kind === 'approved_now' && (
                <button
                  type="button"
                  onClick={() => handleDecision('accept_promo')}
                  className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-black"
                >
                  🎉 Accept Promotion ({formatRand(session.outcome.newSalary ?? session.currentSalary)}/mo)
                </button>
              )}

              {session.outcome.kind === 'approved_next_year' && (
                <button
                  type="button"
                  onClick={() => handleDecision('accept_conditional')}
                  className="w-full py-3.5 rounded-2xl bg-[#38BDF8] text-[#082F49] text-sm font-black"
                >
                  🤝 Accept &amp; Keep Proving Yourself (+5 Rel)
                </button>
              )}

              {session.outcome.kind === 'counter_raise' && (
                <>
                  <button
                    type="button"
                    onClick={() => handleDecision('accept_counter')}
                    className="w-full py-3 rounded-2xl bg-emerald-500 text-black text-sm font-black"
                  >
                    Accept +{session.outcome.offerPct}% Raise (+{formatRand(session.outcome.offerAmount ?? 0)}/mo)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision('decline_counter')}
                    className="w-full py-3 rounded-2xl bg-[#161A24] hover:bg-[#1E2534] border border-white/15 text-white text-sm font-bold"
                  >
                    Decline — Hold Out for Full Promotion
                  </button>
                </>
              )}

              {session.outcome.kind === 'corrupt_bribe' && (
                <>
                  <button
                    type="button"
                    onClick={() => handleDecision('pay_bribe')}
                    className="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black text-sm font-black"
                  >
                    💵 Pay &ldquo;Refreshments&rdquo; ({formatRand(session.outcome.bribeCost ?? 0)})
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision('refuse_bribe')}
                    className="w-full py-3 rounded-2xl bg-[#161A24] hover:bg-[#1E2534] border border-white/15 text-white text-sm font-bold"
                  >
                    Refuse Bribe (Keep Integrity)
                  </button>
                </>
              )}

              {session.outcome.kind === 'raise_offer' && (
                <>
                  <button
                    type="button"
                    onClick={() => handleDecision('raise_accept')}
                    className="w-full py-3 rounded-2xl bg-emerald-500 text-black text-sm font-black"
                  >
                    ✅ Accept {session.outcome.offerPct}% Raise (+{formatRand(session.outcome.offerAmount ?? 0)}/mo)
                  </button>
                  {!session.outcome.pushedAlready && (
                    <button
                      type="button"
                      onClick={() => handleDecision('raise_push_more')}
                      className="w-full py-3 rounded-2xl bg-[#161A24] hover:bg-[#1E2534] border border-amber-400/40 text-amber-200 text-sm font-bold"
                    >
                      🔥 Push for More (Risk Denial &amp; -10 Rel)
                    </button>
                  )}
                </>
              )}

              {(session.outcome.kind === 'denied_budget' ||
                session.outcome.kind === 'denied_rival' ||
                session.outcome.kind === 'raise_denied') && (
                <>
                  <button
                    type="button"
                    onClick={() => handleDecision('denied_accept')}
                    className="w-full py-3 rounded-2xl bg-[#161A24] hover:bg-[#1E2534] border border-white/15 text-left px-4"
                  >
                    <div className="text-sm font-black text-white">Accept Professionally</div>
                    <div className="text-[11px] text-emerald-300">Boss Rel +5 · Mood -15 · 1-yr cooldown</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision('denied_argue')}
                    className="w-full py-3 rounded-2xl bg-[#161A24] hover:bg-[#1E2534] border border-red-500/40 text-left px-4"
                  >
                    <div className="text-sm font-black text-red-200">Argue With {session.bossName}</div>
                    <div className="text-[11px] text-red-300/80">Boss Rel -20 · Risk Formal Warning</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision('denied_look_job')}
                    className="w-full py-3 rounded-2xl bg-[#161A24] hover:bg-[#1E2534] border border-sky-400/35 text-left px-4"
                  >
                    <div className="text-sm font-black text-sky-200">Start Looking for Another Job</div>
                    <div className="text-[11px] text-white/60">Mood -15 · Opens Job listings</div>
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        {/* STEP 4: AFTERMATH & WORKMATE REACTIONS */}
        {session.step === 'aftermath' && session.aftermath && (
          <section className="space-y-3">
            <div className="rounded-2xl bg-[#161A24] border border-white/15 p-4 space-y-2.5">
              <h3 className="text-lg font-black text-white">{session.aftermath.headline}</h3>
              <p className="text-sm text-white/85 leading-relaxed">{session.aftermath.summary}</p>
              {session.aftermath.chips.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {session.aftermath.chips.map((ch, idx) => (
                    <span
                      key={`${ch.name}_${idx}`}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black border ${
                        ch.delta >= 0
                          ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                          : 'bg-red-500/20 text-red-200 border-red-400/40'
                      }`}
                    >
                      {ch.name} {ch.delta >= 0 ? `+${ch.delta}` : ch.delta} {ch.emoji}
                      {ch.tag ? ` ${ch.tag}` : ''}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {session.aftermath.workmateReactions.length > 0 && (
              <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2.5">
                <div className="text-[10.5px] font-black uppercase tracking-wider text-sky-300">
                  Team Reactions
                </div>
                {session.aftermath.workmateReactions.map((r) => (
                  <div key={r.name} className="rounded-xl bg-black/30 border border-white/10 p-3 space-y-1">
                    <div className="flex items-center justify-between text-xs font-black">
                      <span>{r.moodEmoji} {r.name} · <span className="font-normal text-white/60">{r.role}</span></span>
                      <span className={r.relDelta >= 0 ? 'text-emerald-300' : 'text-red-300'}>
                        {r.relDelta >= 0 ? `+${r.relDelta}` : r.relDelta} Rel
                      </span>
                    </div>
                    <p className="text-[12.5px] text-white/85 italic">{r.text}</p>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => onFinishToLog(session.aftermath?.openJobSearch)}
              className="w-full py-3.5 rounded-2xl bg-[#38BDF8] hover:bg-sky-300 text-[#082F49] text-sm font-black"
            >
              {session.aftermath.openJobSearch ? 'Browse Other Jobs →' : 'Return to Life Log'}
            </button>
          </section>
        )}
      </main>
    </div>
  );
};
