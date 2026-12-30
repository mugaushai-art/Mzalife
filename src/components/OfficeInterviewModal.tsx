import React from 'react';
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
import { EventCardModal, type EventCardChoice } from './shared/EventCardModal';

export interface OfficeInterviewModalProps {
  sim: SimState;
  session: OfficeInterviewSession;
  onChangeSession: (next: OfficeInterviewSession) => void;
  onCommitSim: (next: SimState, noticeMsg: string) => void;
  onFinishToLog: (openJobSearch?: boolean) => void;
}

function getBossFaceEmoji(face: BossReactionMood): string {
  if (face === 'Impressed') return '😄';
  if (face === 'Annoyed') return '😠';
  return '😐';
}

/**
 * Boss Office Promotion / Salary Review Interview — converted completely
 * from the old blue-header full page into the ONE locked EventCardModal template
 * with Step 1/4 → 4/4 progress dots under the category line.
 */
export const OfficeInterviewModal: React.FC<OfficeInterviewModalProps> = ({
  sim,
  session,
  onChangeSession,
  onCommitSim,
  onFinishToLog,
}) => {
  const faceEmoji = getBossFaceEmoji(session.bossFace);
  const category =
    session.mode === 'promotion' ? 'WORK · BOSS OFFICE' : 'WORK · SALARY REVIEW';

  const handleDecision = (action: DecisionActionId) => {
    const res = resolveInterviewDecision(sim, session, action);
    if (res.state !== sim) {
      const msg = res.session.aftermath?.headline ?? 'Office meeting completed.';
      onCommitSim(res.state, msg);
    }
    onChangeSession(res.session);
  };

  // STEP 1: INTRO
  if (session.step === 'intro') {
    return (
      <EventCardModal
        emoji="💼"
        category={category}
        title={`${session.bossName}'s Office`}
        story={`${session.secretaryIntro} ${session.bossOpeningLine}`}
        theme="work"
        stepCurrent={1}
        stepTotal={4}
        choices={[
          {
            id: 'sit_down',
            label: 'Take a Seat & Make Your Case',
            subtitle: `${session.bossPersonality} boss · Perf ${session.performance}% · ${session.serviceYears.toFixed(1)} yrs service · Rel ${session.bossRelation}%`,
          },
        ]}
        onChoose={() => onChangeSession({ ...session, step: 'pitch' })}
      />
    );
  }

  // STEP 2: PITCH ROUNDS
  if (session.step === 'pitch') {
    const pitchOptions = getPitchOptionsForSession(session);
    const reactionLead = session.lastReaction
      ? `${faceEmoji} ${session.bossName} (${session.bossFace}): "${session.lastReaction.bossReply}" `
      : `${faceEmoji} ${session.bossName} is watching closely. `;
    const stepNum = session.round >= 2 ? 3 : 2;
    return (
      <EventCardModal
        emoji={faceEmoji}
        category={category}
        title={`Round ${session.round} of ${session.maxRounds} Pitch`}
        story={`${reactionLead}Pick your pitch.`}
        theme="work"
        stepCurrent={stepNum}
        stepTotal={4}
        choices={pitchOptions.slice(0, 4).map((opt) => ({
          id: opt.id,
          label: opt.label,
          subtitle: `${opt.hint} · ${opt.riskTag}`,
        }))}
        onChoose={(id) => onChangeSession(submitInterviewPitch(session, id as InterviewPitchId))}
      />
    );
  }

  // STEP 3: BOSS DECISION
  if (session.step === 'decision' && session.outcome) {
    const o = session.outcome;
    const decisionChoices: EventCardChoice[] = [];
    if (o.kind === 'approved_now') {
      decisionChoices.push({
        id: 'accept_promo',
        label: 'Accept Promotion',
        subtitle: `${formatRand(o.newSalary ?? session.currentSalary)}/mo gross`,
      });
    } else if (o.kind === 'approved_next_year') {
      decisionChoices.push({
        id: 'accept_conditional',
        label: 'Accept & Keep Proving Yourself',
        subtitle: 'Boss Rel +5 · Stronger shot next year',
      });
    } else if (o.kind === 'counter_raise') {
      decisionChoices.push(
        {
          id: 'accept_counter',
          label: `Accept +${o.offerPct}% Raise`,
          subtitle: `+${formatRand(o.offerAmount ?? 0)}/mo`,
        },
        {
          id: 'decline_counter',
          label: 'Decline — Hold Out',
          subtitle: 'Wait for full promotion next cycle',
        }
      );
    } else if (o.kind === 'corrupt_bribe') {
      decisionChoices.push(
        {
          id: 'pay_bribe',
          label: `Pay "Refreshments" (${formatRand(o.bribeCost ?? 0)})`,
          subtitle: 'Shady shortcut · Corruption risk',
        },
        {
          id: 'refuse_bribe',
          label: 'Refuse Bribe',
          subtitle: 'Keep your integrity intact',
        }
      );
    } else if (o.kind === 'raise_offer') {
      decisionChoices.push({
        id: 'raise_accept',
        label: `Accept ${o.offerPct}% Raise`,
        subtitle: `+${formatRand(o.offerAmount ?? 0)}/mo`,
      });
      if (!o.pushedAlready) {
        decisionChoices.push({
          id: 'raise_push_more',
          label: 'Push for More',
          subtitle: 'Risk denial & Boss Rel -10',
        });
      }
    } else {
      decisionChoices.push(
        {
          id: 'denied_accept',
          label: 'Accept Professionally',
          subtitle: 'Boss Rel +5 · Mood -15 · 1-yr cooldown',
        },
        {
          id: 'denied_argue',
          label: `Argue With ${session.bossName}`,
          subtitle: 'Boss Rel -20 · Risk formal warning',
        },
        {
          id: 'denied_look_job',
          label: 'Look for Another Job',
          subtitle: 'Mood -15 · Opens Job listings',
        }
      );
    }

    return (
      <EventCardModal
        emoji={faceEmoji}
        category={category}
        title={o.headline}
        story={o.bossLine}
        theme="work"
        stepCurrent={3}
        stepTotal={4}
        choices={decisionChoices}
        onChoose={(id) => handleDecision(id as DecisionActionId)}
      />
    );
  }

  // STEP 4: AFTERMATH & TEAM REACTIONS
  const aftermath = session.aftermath;
  return (
    <EventCardModal
      emoji={faceEmoji}
      category={category}
      title={aftermath?.headline ?? 'Meeting Complete'}
      story={aftermath?.summary ?? 'You step back out onto the floor.'}
      theme="work"
      stepCurrent={4}
      stepTotal={4}
      choices={[
        {
          id: '__done__',
          label: aftermath?.openJobSearch ? 'Browse Other Jobs' : 'Return to Life Log',
        },
      ]}
      onChoose={() => onFinishToLog(aftermath?.openJobSearch)}
    >
      {aftermath && (aftermath.chips.length > 0 || aftermath.workmateReactions.length > 0) && (
        <div className="space-y-2.5">
          {aftermath.chips.length > 0 && (
            <div className="flex flex-wrap justify-center gap-1.5">
              {aftermath.chips.map((ch, idx) => (
                <span
                  key={`${ch.name}_${idx}`}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold border ${
                    ch.delta >= 0
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                      : 'bg-rose-500/15 text-rose-300 border-rose-400/40'
                  }`}
                >
                  {ch.name} {ch.delta >= 0 ? `+${ch.delta}` : ch.delta} {ch.emoji}
                </span>
              ))}
            </div>
          )}
          {aftermath.workmateReactions.length > 0 && (
            <div className="space-y-1.5">
              {aftermath.workmateReactions.slice(0, 2).map((r) => (
                <div
                  key={r.name}
                  className="rounded-[12px] bg-black/30 border border-white/10 px-3 py-2 text-[12px] text-left"
                >
                  <span className="font-bold text-white">{r.moodEmoji} {r.name}: </span>
                  <span className="text-[#C7CDD6] italic">{r.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </EventCardModal>
  );
};
