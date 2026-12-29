/**
 * Office Interview Engine (Promotion & Raise Negotiations)
 *
 * Replaces instant-click Promotion / Raise buttons with realistic multi-step
 * office scenes driven by boss personality (Strict / Kind / Corrupt / Biased / Fair),
 * mood, relationship %, performance %, service years, warnings, and rival competition.
 *
 * Also provides yearly workplace action cooldown helpers to prevent farming.
 */

import { formatAgeLabel, formatRand, type SimState } from './mylife';
import {
  ensureWorkplacePeople,
  type BossPersonality,
  type EnrichedCoworker,
  type RelChangeChip,
} from './universalWorkplaceEngine';

export type OfficeInterviewMode = 'promotion' | 'raise';
export type BossReactionMood = 'Impressed' | 'Unconvinced' | 'Annoyed';

export type PromoPitchId =
  | 'results'
  | 'loyalty'
  | 'threaten_leave'
  | 'personal_plea'
  | 'badmouth_rival';

export type RaisePitchId =
  | 'results'
  | 'market_value'
  | 'cost_of_living'
  | 'threaten_leave';

export type InterviewPitchId = PromoPitchId | RaisePitchId;

export interface InterviewPitchOption {
  id: InterviewPitchId;
  label: string;
  quote: string;
  hint: string;
  riskTag: 'Safe' | 'Balanced' | 'Risky';
}

export interface InterviewRoundResult {
  round: number;
  pitchId: InterviewPitchId;
  pitchLabel: string;
  bossFace: BossReactionMood;
  bossReply: string;
  scoreDelta: number;
}

export type InterviewOutcomeKind =
  | 'approved_now'
  | 'approved_next_year'
  | 'denied_budget'
  | 'denied_rival'
  | 'counter_raise'
  | 'corrupt_bribe'
  | 'raise_offer'
  | 'raise_denied';

export interface WorkmateReactionLine {
  name: string;
  role: string;
  moodEmoji: string;
  text: string;
  relDelta: number;
  tag?: 'Work Friend' | 'Rival' | 'Enemy';
}

export interface OfficeInterviewSession {
  mode: OfficeInterviewMode;
  step: 'intro' | 'pitch' | 'decision' | 'aftermath';
  companyName: string;
  playerName: string;
  jobTitle: string;
  currentSalary: number;
  bossName: string;
  bossPersonality: BossPersonality;
  bossMood: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
  bossFace: BossReactionMood;
  bossRelation: number;
  performance: number;
  warnings: number;
  serviceYears: number;
  overtimeHours: number;
  rivalName: string;
  rivalFirst: string;
  supporterName: string;
  supporterFirst: string;
  secretaryIntro: string;
  bossOpeningLine: string;
  maxRounds: number;
  round: number;
  score: number;
  usedPitches: InterviewPitchId[];
  history: InterviewRoundResult[];
  lastReaction: InterviewRoundResult | null;
  outcome?: {
    kind: InterviewOutcomeKind;
    headline: string;
    bossLine: string;
    offerPct?: number;
    offerAmount?: number;
    bribeCost?: number;
    newTitle?: string;
    newSalary?: number;
    nickname?: string;
    pushedAlready?: boolean;
  };
  aftermath?: {
    headline: string;
    summary: string;
    workmateReactions: WorkmateReactionLine[];
    chips: RelChangeChip[];
    logText: string;
    tone: 'good' | 'bad' | 'milestone' | 'normal';
    openJobSearch?: boolean;
  };
}

export function isWorkplaceCooldownActive(
  sim: SimState,
  actionKey: string
): boolean {
  const cd = sim.workplaceMeta?.actionCooldowns;
  if (!cd) return false;
  return cd[actionKey] === sim.age;
}

export function markWorkplaceCooldown(
  sim: SimState,
  actionKey: string
): void {
  if (!sim.workplaceMeta) return;
  sim.workplaceMeta.actionCooldowns = {
    ...(sim.workplaceMeta.actionCooldowns ?? {}),
    [actionKey]: sim.age,
  };
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function pickRivalAndSupporter(coworkers: EnrichedCoworker[]): {
  rival: EnrichedCoworker | null;
  supporter: EnrichedCoworker | null;
} {
  if (coworkers.length === 0) return { rival: null, supporter: null };
  const rival =
    coworkers.find((c) => c.isRival) ??
    coworkers.find((c) => c.traits.includes('Ambitious') || c.traits.includes('Jealous')) ??
    [...coworkers].sort((a, b) => a.relation - b.relation)[0];
  const supporter =
    coworkers.find((c) => c.name !== rival.name && (c.isWorkFriend || c.traits.includes('Kind') || c.traits.includes('Loyal'))) ??
    coworkers.find((c) => c.name !== rival.name) ??
    null;
  return { rival, supporter };
}

export function getPitchOptionsForSession(session: OfficeInterviewSession): InterviewPitchOption[] {
  if (session.mode === 'promotion') {
    const yrsText = session.serviceYears >= 1 ? `${session.serviceYears.toFixed(0)} years service` : `${Math.round(session.serviceYears * 12)} months service`;
    const otText = session.overtimeHours > 0 ? `, ${session.overtimeHours}h overtime` : '';
    const all: InterviewPitchOption[] = [
      {
        id: 'results',
        label: 'Show results & numbers',
        quote: `"Performance ${session.performance}%, ${yrsText}${otText}. My track record speaks for itself."`,
        hint: 'Strong when performance is 80%+',
        riskTag: 'Safe',
      },
      {
        id: 'loyalty',
        label: 'Highlight loyalty & consistency',
        quote: `"I stayed loyal to ${session.companyName} when others left. You can count on me."`,
        hint: 'Stronger with more service years',
        riskTag: 'Safe',
      },
      {
        id: 'threaten_leave',
        label: 'Leverage rival offer (threaten to leave)',
        quote: `"Another studio reached out with a better offer. Give me a reason to stay."`,
        hint: 'High risk with Strict bosses',
        riskTag: 'Risky',
      },
      {
        id: 'personal_plea',
        label: 'Suck up / personal plea',
        quote: `"I have family relying on me and rent went up. I really appreciate your mentorship."`,
        hint: 'Works with Kind bosses, weak with Strict',
        riskTag: 'Balanced',
      },
      {
        id: 'badmouth_rival',
        label: `Badmouth rival ${session.rivalFirst}`,
        quote: `"${session.rivalFirst} has been cutting corners. I'm the only one actually carrying this team."`,
        hint: 'May backfire if boss respects them',
        riskTag: 'Risky',
      },
    ];
    return all.filter((o) => !session.usedPitches.includes(o.id));
  }

  const allRaise: InterviewPitchOption[] = [
    {
      id: 'results',
      label: 'Justify with performance results',
      quote: `"My performance is at ${session.performance}% and I consistently deliver above target."`,
      hint: 'Strong when performance is 72%+',
      riskTag: 'Safe',
    },
    {
      id: 'market_value',
      label: 'Point to market salary rates',
      quote: `"Others in South Africa with my role earn more than ${formatRand(session.currentSalary)}/mo."`,
      hint: 'Solid with Fair & Kind bosses',
      riskTag: 'Balanced',
    },
    {
      id: 'cost_of_living',
      label: 'Mention cost of living / petrol / rent',
      quote: `"Petrol, food and rent keep climbing. A fair adjustment keeps me focused here."`,
      hint: 'Works best with Kind bosses',
      riskTag: 'Balanced',
    },
    {
      id: 'threaten_leave',
      label: 'Hint you might leave for better pay',
      quote: `"If we can't move on pay, I'll have to start taking interviews elsewhere."`,
      hint: 'Risky — Strict boss may shut it down',
      riskTag: 'Risky',
    },
  ];
  return allRaise.filter((o) => !session.usedPitches.includes(o.id));
}

export function createOfficeInterviewSession(
  sim: SimState,
  mode: OfficeInterviewMode
): { ok: true; session: OfficeInterviewSession } | { ok: false; title: string; msg: string } {
  if (!sim.job) {
    return { ok: false, title: 'Unemployed', msg: 'You need a job to request a meeting with a boss.' };
  }
  if (sim.job.monthlySalary === 0) {
    return {
      ok: false,
      title: 'Independent Earnings Only',
      msg: 'Independent artists, DJs & producers earn from bookings and deals — not office salary reviews.',
    };
  }
  const cdKey = mode === 'promotion' ? 'ask_promo' : 'ask_raise';
  if (isWorkplaceCooldownActive(sim, cdKey)) {
    return {
      ok: false,
      title: 'Already Discussed This Year',
      msg: `You already sat down with your boss about a ${mode === 'promotion' ? 'promotion' : 'raise'} at Age ${sim.age}. Try again next year.`,
    };
  }

  const ensured = ensureWorkplacePeople(sim);
  const { rival, supporter } = pickRivalAndSupporter(ensured.coworkers);
  const rivalName = rival?.name ?? 'Lerato Mokoena';
  const rivalFirst = rivalName.split(' ')[0];
  const supporterName = supporter?.name ?? 'Naledi Khumalo';
  const supporterFirst = supporterName.split(' ')[0];
  const company = sim.job.workplace || sim.job.sector || 'Workplace';
  const playerFirst = sim.name.split(' ')[0] || sim.name;
  const perf = Math.round(sim.workPerformance ?? 60);
  const warnings = sim.jobWarnings ?? 0;
  const serviceYears = Math.max(0, (sim.jobMonthsWorked ?? 0) / 12);
  const overtimeHours = ensured.meta.overtimeHoursThisPeriod ?? 0;

  // Baseline starting score shaped by stats before pitching
  let startScore = 0;
  if (perf >= 90) startScore += 20;
  else if (perf >= 80) startScore += 10;
  else if (perf >= 72) startScore += 2;
  else startScore -= 18;

  if (ensured.meta.bossRelation >= 75) startScore += 12;
  else if (ensured.meta.bossRelation >= 55) startScore += 4;
  else startScore -= 12;

  if (ensured.meta.bossPersonality === 'Strict') startScore -= 15;
  if (ensured.meta.bossPersonality === 'Kind') startScore += 12;
  if (ensured.meta.promoPendingNextYear && mode === 'promotion') startScore += 18;
  startScore -= warnings * 20;

  const secretaryIntro =
    mode === 'promotion'
      ? `Receptionist buzzes your desk: "${ensured.bossName} will see you now in the corner office regarding your promotion request."`
      : `Receptionist buzzes your desk: "${ensured.bossName} has 5 minutes to discuss your salary review."`;

  const bossOpeningLine =
    mode === 'promotion'
      ? `${ensured.bossName}: "Sit down ${playerFirst}. You want a promotion? Convince me. Why you, and not ${rivalFirst} who has been pushing just as hard?"`
      : `${ensured.bossName}: "Close the door, ${playerFirst}. You're asking for more money in this economy. Make your case."`;

  return {
    ok: true,
    session: {
      mode,
      step: 'intro',
      companyName: company,
      playerName: playerFirst,
      jobTitle: sim.job.title,
      currentSalary: sim.job.monthlySalary,
      bossName: ensured.bossName,
      bossPersonality: ensured.meta.bossPersonality,
      bossMood: ensured.bossMood,
      bossFace: ensured.bossMood === 'Happy' ? 'Impressed' : ensured.bossMood === 'Angry' ? 'Annoyed' : 'Unconvinced',
      bossRelation: ensured.meta.bossRelation,
      performance: perf,
      warnings,
      serviceYears,
      overtimeHours,
      rivalName,
      rivalFirst,
      supporterName,
      supporterFirst,
      secretaryIntro,
      bossOpeningLine,
      maxRounds: mode === 'promotion' ? 2 : 1,
      round: 1,
      score: startScore,
      usedPitches: [],
      history: [],
      lastReaction: null,
    },
  };
}

export function submitInterviewPitch(
  session: OfficeInterviewSession,
  pitchId: InterviewPitchId,
  rng: () => number = Math.random
): OfficeInterviewSession {
  const options = getPitchOptionsForSession(session);
  const chosen = options.find((o) => o.id === pitchId);
  const pitchLabel = chosen?.label ?? pitchId;
  const p = session.bossPersonality;

  let delta = 0;
  let face: BossReactionMood = 'Unconvinced';
  let reply = '';

  if (pitchId === 'results') {
    if (session.performance >= 90) {
      delta = p === 'Strict' ? 28 : 24;
      face = 'Impressed';
      reply = `${session.bossName} taps the folder. "Fair point — ${session.performance}% performance doesn't lie${session.overtimeHours > 0 ? ` and I saw the ${session.overtimeHours}h overtime` : ''}."`;
    } else if (session.performance >= 75) {
      delta = 12;
      face = 'Impressed';
      reply = `${session.bossName} nods slowly. "${session.performance}% is solid, though there's still room to sharpen up."`;
    } else {
      delta = -14;
      face = 'Annoyed';
      reply = `${session.bossName} raises an eyebrow. "Results? Your rating is ${session.performance}%. Don't bluff me with my own spreadsheet."`;
    }
  } else if (pitchId === 'loyalty') {
    if (session.serviceYears >= 3) {
      delta = 22;
      face = 'Impressed';
      reply = `${session.bossName} softens. "You're right — ${session.serviceYears.toFixed(0)} years of staying steady counts for a lot around here."`;
    } else if (session.serviceYears >= 1) {
      delta = 10;
      face = 'Unconvinced';
      reply = `${session.bossName} shrugs. "Loyalty is good, ${session.playerName}, though ${session.rivalFirst} has put in real hours too."`;
    } else {
      delta = -8;
      face = 'Unconvinced';
      reply = `${session.bossName} frowns. "You've barely settled in here. Loyalty takes time to prove."`;
    }
  } else if (pitchId === 'threaten_leave') {
    if (p === 'Strict' || session.bossMood === 'Angry') {
      delta = -32;
      face = 'Annoyed';
      reply = `${session.bossName}'s jaw tightens. "Don't threaten me in my own office. If they offered you more, pack your desk and go."`;
    } else if (session.performance >= 85 && rng() < 0.58) {
      delta = 26;
      face = 'Impressed';
      reply = `${session.bossName} pauses, clearly rattled. "Alright... I hear you. We can't afford to lose our strongest performer right now."`;
    } else {
      delta = -18;
      face = 'Annoyed';
      reply = `${session.bossName} leans back coldly. "Interesting gamble. I don't negotiate well under ultimatums."`;
    }
  } else if (pitchId === 'personal_plea') {
    if (p === 'Kind') {
      delta = 22;
      face = 'Impressed';
      reply = `${session.bossName} looks genuinely sympathetic. "I hear you, ${session.playerName}. Things are tough out there and I value the heart you bring."`;
    } else if (p === 'Strict') {
      delta = -18;
      face = 'Annoyed';
      reply = `${session.bossName} waves a hand dismissively. "Everyone has rent and family. I run a business, not a charity."`;
    } else if (p === 'Corrupt') {
      delta = 8;
      face = 'Unconvinced';
      reply = `${session.bossName} smirks. "We all want extra cash... maybe we can help each other out."`;
    } else {
      delta = 2;
      face = 'Unconvinced';
      reply = `${session.bossName} nods politely. "I understand the pressure, but I still need a business reason."`;
    }
  } else if (pitchId === 'badmouth_rival') {
    if (p === 'Biased' || p === 'Corrupt' || (rng() < 0.35 && p !== 'Kind')) {
      delta = 14;
      face = 'Impressed';
      reply = `${session.bossName} leans in quietly. "Interesting... I had my doubts about ${session.rivalFirst}'s shortcuts too."`;
    } else {
      delta = -24;
      face = 'Annoyed';
      reply = `${session.bossName} glares. "${session.rivalFirst} is reliable and doesn't come in here throwing colleagues under the bus. Bad look."`;
    }
  } else if (pitchId === 'market_value') {
    if (session.performance >= 72) {
      delta = 18;
      face = 'Impressed';
      reply = `${session.bossName} checks their notes. "You've done your homework — salaries across the industry have crept up."`;
    } else {
      delta = -4;
      face = 'Unconvinced';
      reply = `${session.bossName} tilts their head. "Market rates apply to top performers. Lift your numbers first."`;
    }
  } else if (pitchId === 'cost_of_living') {
    if (p === 'Kind' || p === 'Fair') {
      delta = 16;
      face = 'Impressed';
      reply = `${session.bossName} sighs sympathetically. "Eskom, petrol, groceries — I feel it too. Let me see what's in the budget."`;
    } else {
      delta = -10;
      face = 'Annoyed';
      reply = `${session.bossName} taps the desk. "Inflation hits the company too. Pay follows output, not petrol prices."`;
    }
  }

  const nextScore = session.score + delta;
  const roundRes: InterviewRoundResult = {
    round: session.round,
    pitchId,
    pitchLabel,
    bossFace: face,
    bossReply: reply,
    scoreDelta: delta,
  };
  const usedPitches = [...session.usedPitches, pitchId];
  const history = [...session.history, roundRes];

  if (session.round < session.maxRounds) {
    return {
      ...session,
      step: 'pitch',
      round: session.round + 1,
      score: nextScore,
      bossFace: face,
      usedPitches,
      history,
      lastReaction: roundRes,
    };
  }

  // Final round completed -> determine boss decision!
  const nextSession: OfficeInterviewSession = {
    ...session,
    step: 'decision',
    score: nextScore,
    bossFace: face,
    usedPitches,
    history,
    lastReaction: roundRes,
  };

  if (session.mode === 'promotion') {
    const strictGateOk =
      session.bossPersonality !== 'Strict' ||
      (session.performance >= 90 && session.bossRelation >= 70 && session.warnings === 0 && nextScore >= 40);
    const easyGateOk =
      session.bossPersonality !== 'Kind' || (session.performance >= 75 && nextScore >= 25);
    const normalGateOk =
      session.bossPersonality === 'Strict' ||
      session.bossPersonality === 'Kind' ||
      (session.performance >= 80 && session.warnings === 0 && nextScore >= 32);

    const passedThreshold = strictGateOk && easyGateOk && normalGateOk;
    const promotedTitle = session.jobTitle.startsWith('Senior ')
      ? session.jobTitle.replace(/^Senior /, 'Lead ')
      : session.jobTitle.startsWith('Lead ')
      ? session.jobTitle.replace(/^Lead /, 'Chief ')
      : `Senior ${session.jobTitle}`;
    const promoSalary = Math.round(session.currentSalary * 1.22);

    if (session.bossPersonality === 'Corrupt' && !passedThreshold && session.performance >= 65) {
      const bribe = Math.max(800, Math.round(session.currentSalary * 0.25));
      nextSession.outcome = {
        kind: 'corrupt_bribe',
        headline: 'A "Quiet Favour" Offer',
        bossLine: `${session.bossName} closes the blinds and smiles: "Officially I should give it to ${session.rivalFirst}. Unofficially... buy the office 'refreshments' (${formatRand(bribe)}) and the title is yours today."`,
        bribeCost: bribe,
        newTitle: promotedTitle,
        newSalary: promoSalary,
      };
    } else if (passedThreshold && (nextScore >= 48 || rng() < 0.78)) {
      nextSession.outcome = {
        kind: 'approved_now',
        headline: 'Promotion Approved! 🎉',
        bossLine: `${session.bossName} stands up and shakes your hand: "You earned it, ${session.playerName}. Effective immediately, you are our new ${promotedTitle} at ${formatRand(promoSalary)}/mo!"`,
        newTitle: promotedTitle,
        newSalary: promoSalary,
        nickname: session.bossPersonality === 'Strict' ? 'The Shark' : 'Rising Star',
      };
    } else if (session.performance >= 82 && nextScore >= 22) {
      if (rng() < 0.5) {
        const counterPct = 8;
        const counterAmt = Math.round(session.currentSalary * (counterPct / 100));
        nextSession.outcome = {
          kind: 'counter_raise',
          headline: 'Counter Offer: Small Raise',
          bossLine: `${session.bossName}: "I can't give you the title over ${session.rivalFirst} just yet — but I value you. Take an ${counterPct}% raise (+${formatRand(counterAmt)}/mo) instead?"`,
          offerPct: counterPct,
          offerAmount: counterAmt,
        };
      } else {
        nextSession.outcome = {
          kind: 'approved_next_year',
          headline: 'Conditional: Next Year',
          bossLine: `${session.bossName}: "Not today, ${session.playerName}, keep proving yourself without slip-ups and I'll push your promotion through next year."`,
        };
      }
    } else if (rng() < 0.55) {
      nextSession.outcome = {
        kind: 'denied_rival',
        headline: `Denied — ${session.rivalFirst} Got It`,
        bossLine: `${session.bossName} sighs: "I'm sorry. The panel went with ${session.rivalFirst} this round. Keep your head down and try again next year."`,
      };
    } else {
      nextSession.outcome = {
        kind: 'denied_budget',
        headline: 'Denied — Budget Freeze',
        bossLine: `${session.bossName}: "Head office froze all senior posts for the year. You'll have to wait until next review cycle."`,
      };
    }
  } else {
    // Raise decision
    if (session.bossMood === 'Angry' || nextScore < 0 || session.performance < 62) {
      nextSession.outcome = {
        kind: 'raise_denied',
        headline: 'Raise Denied',
        bossLine: `${session.bossName} shuts the folder. "No increase right now. Bring stronger numbers next year."`,
      };
    } else {
      const offerPct =
        nextScore >= 45 && session.performance >= 88
          ? 15
          : nextScore >= 24 && session.performance >= 75
          ? 12
          : 5;
      const offerAmount = Math.round(session.currentSalary * (offerPct / 100));
      nextSession.outcome = {
        kind: 'raise_offer',
        headline: `Counter Offer: ${offerPct}% Raise`,
        bossLine: `${session.bossName}: "Here's what I can sign off today: a ${offerPct}% increase (+${formatRand(offerAmount)}/mo). Do we have a deal?"`,
        offerPct,
        offerAmount,
        pushedAlready: false,
      };
    }
  }

  return nextSession;
}

export type DecisionActionId =
  | 'accept_promo'
  | 'accept_conditional'
  | 'accept_counter'
  | 'decline_counter'
  | 'pay_bribe'
  | 'refuse_bribe'
  | 'denied_accept'
  | 'denied_argue'
  | 'denied_look_job'
  | 'raise_accept'
  | 'raise_push_more';

export function resolveInterviewDecision(
  sim: SimState,
  session: OfficeInterviewSession,
  action: DecisionActionId,
  rng: () => number = Math.random
): { state: SimState; session: OfficeInterviewSession } {
  const next: SimState = structuredClone(sim);
  if (!next.job) return { state: sim, session };

  const ensured = ensureWorkplacePeople(next);
  next.bossName = ensured.bossName;
  next.bossMood = ensured.bossMood;
  next.coworkers = ensured.coworkers;
  next.workplaceMeta = ensured.meta;
  const meta = next.workplaceMeta;
  const coworkers = next.coworkers as EnrichedCoworker[];
  const cdKey = session.mode === 'promotion' ? 'ask_promo' : 'ask_raise';

  const rivalCw = coworkers.find((c) => c.name === session.rivalName);
  const supporterCw = coworkers.find((c) => c.name === session.supporterName);
  const reactions: WorkmateReactionLine[] = [];
  const chips: RelChangeChip[] = [];

  // Handle "push for more" on raise before finalizing cooldown
  if (action === 'raise_push_more' && session.outcome?.kind === 'raise_offer' && !session.outcome.pushedAlready) {
    const currentPct = session.outcome.offerPct ?? 5;
    const riskOk =
      session.bossPersonality !== 'Strict'
        ? session.performance >= 78 && rng() < 0.52
        : session.performance >= 92 && rng() < 0.42;
    if (riskOk && currentPct < 15) {
      const bumpedPct = currentPct === 5 ? 12 : 15;
      const bumpedAmt = Math.round(session.currentSalary * (bumpedPct / 100));
      return {
        state: sim,
        session: {
          ...session,
          bossFace: 'Unconvinced',
          outcome: {
            kind: 'raise_offer',
            headline: `Final Offer: ${bumpedPct}% Raise`,
            bossLine: `${session.bossName} exhales: "You're pushing my luck, ${session.playerName}, but fine — ${bumpedPct}% (+${formatRand(bumpedAmt)}/mo). Take it or leave it."`,
            offerPct: bumpedPct,
            offerAmount: bumpedAmt,
            pushedAlready: true,
          },
        },
      };
    }
    // Pushed too hard -> denied & -10 rel!
    meta.bossRelation = clamp(meta.bossRelation - 10);
    next.bossMood = 'Angry';
    next.stats.happiness = clamp(next.stats.happiness - 10);
    markWorkplaceCooldown(next, cdKey);
    const logText = `${formatAgeLabel(next.age, next.months)}: [Raise] Pushed ${session.bossName} too hard for a higher raise — offer withdrawn! Boss Rel -10.`;
    next.logs.push({
      id: `log_wp_int_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: logText,
      tone: 'bad',
      workplaceTag: session.companyName,
      sectionId: 'work',
    });
    return {
      state: next,
      session: {
        ...session,
        step: 'aftermath',
        bossFace: 'Annoyed',
        aftermath: {
          headline: 'Pushed Too Hard — Offer Pulled!',
          summary: `${session.bossName} withdrew the raise completely after you pushed for more. Cooldown 1 year.`,
          workmateReactions: [],
          chips: [{ name: session.bossName, delta: -10, emoji: '😠', tag: 'Boss' }],
          logText,
          tone: 'bad',
        },
      },
    };
  }

  // Mark 1-year cooldown for every completed interview outcome
  markWorkplaceCooldown(next, cdKey);
  const agePrefix = formatAgeLabel(next.age, next.months);
  let headline = '';
  let summary = '';
  let tone: 'good' | 'bad' | 'milestone' | 'normal' = 'normal';
  let logText = '';
  let openJobSearch = false;

  if (action === 'accept_promo' || action === 'pay_bribe') {
    if (action === 'pay_bribe') {
      const bribe = session.outcome?.bribeCost ?? 1000;
      if (next.money < bribe) {
        return {
          state: sim,
          session: {
            ...session,
            outcome: {
              kind: 'denied_budget',
              headline: 'Not Enough Cash for Bribe',
              bossLine: `${session.bossName} scoffs: "You don't even have ${formatRand(bribe)} on you. Forget it."`,
            },
          },
        };
      }
      next.money -= bribe;
    }
    const newTitle = session.outcome?.newTitle ?? `Senior ${next.job.title}`;
    const newSalary = session.outcome?.newSalary ?? Math.round(next.job.monthlySalary * 1.22);
    const inc = newSalary - next.job.monthlySalary;
    next.job.title = newTitle;
    next.job.monthlySalary = newSalary;
    next.job.promotions = (next.job.promotions ?? 0) + 1;
    next.totalPromotions = (next.totalPromotions ?? 0) + 1;
    next.workHardCountSincePromo = 0;
    next.stats.happiness = clamp(next.stats.happiness + 16);
    next.bossMood = 'Happy';
    meta.bossRelation = clamp(meta.bossRelation + 8);
    meta.promoPendingNextYear = false;
    meta.nickname = session.outcome?.nickname ?? 'Rising Star';

    if (supporterCw) {
      supporterCw.relation = clamp(supporterCw.relation + 10);
      supporterCw.isWorkFriend = supporterCw.relation >= 80;
      reactions.push({
        name: supporterCw.name,
        role: supporterCw.role,
        moodEmoji: '🎉',
        text: `"Yoh congrats ${session.playerName}! Nobody deserved this more than you!"`,
        relDelta: 10,
        tag: supporterCw.isWorkFriend ? 'Work Friend' : undefined,
      });
      chips.push({ name: session.supporterFirst, delta: 10, emoji: '🎉', tag: supporterCw.isWorkFriend ? 'Work Friend' : undefined });
    }
    if (rivalCw) {
      rivalCw.relation = clamp(rivalCw.relation - 16);
      rivalCw.isRival = true;
      rivalCw.isWorkEnemy = rivalCw.relation < 20;
      rivalCw.mood = 'Angry';
      reactions.push({
        name: rivalCw.name,
        role: rivalCw.role,
        moodEmoji: '😡',
        text: `"Wow, okay. Must be nice sweet-talking ${session.bossName}. Watch your back."`,
        relDelta: -16,
        tag: rivalCw.isWorkEnemy ? 'Enemy' : 'Rival',
      });
      chips.push({ name: session.rivalFirst, delta: -16, emoji: '😡', tag: rivalCw.isWorkEnemy ? 'Enemy' : 'Rival' });
    }

    headline = `Promoted to ${newTitle}! 🎉`;
    summary = action === 'pay_bribe'
      ? `You quietly slipped ${session.bossName} the favour. New salary: ${formatRand(newSalary)}/mo (+${formatRand(inc)}/mo). Nickname: "${meta.nickname}".`
      : `Announcement sent to ${session.companyName}! New salary: ${formatRand(newSalary)}/mo (+${formatRand(inc)}/mo). Nickname: "${meta.nickname}".`;
    tone = 'milestone';
    logText = `${agePrefix}: [Promotion] Promoted to ${newTitle} at ${session.companyName} (+${formatRand(inc)}/mo, now ${formatRand(newSalary)}/mo)! ${rivalCw ? `${session.rivalFirst} looked furious.` : ''}`;
  } else if (action === 'accept_conditional') {
    meta.promoPendingNextYear = true;
    meta.bossRelation = clamp(meta.bossRelation + 5);
    headline = 'On Track for Next Year';
    summary = `${session.bossName} logged your promotion promise for next year. Keep your performance high (+5 Boss Rel).`;
    tone = 'normal';
    chips.push({ name: session.bossName, delta: 5, emoji: '🤝', tag: 'Boss' });
    logText = `${agePrefix}: [Promotion] ${session.bossName} promised to revisit your promotion next year (+5 Rel).`;
  } else if (action === 'accept_counter' || action === 'raise_accept') {
    const pct = session.outcome?.offerPct ?? 5;
    const inc = session.outcome?.offerAmount ?? Math.round(next.job.monthlySalary * (pct / 100));
    next.job.monthlySalary += inc;
    next.stats.happiness = clamp(next.stats.happiness + 10);
    meta.bossRelation = clamp(meta.bossRelation + 4);
    if (rivalCw) {
      rivalCw.relation = clamp(rivalCw.relation - 10);
      rivalCw.isRival = true;
      reactions.push({
        name: rivalCw.name,
        role: rivalCw.role,
        moodEmoji: '😤',
        text: `"Heard you scored a ${pct}% bump. Some people have all the luck."`,
        relDelta: -10,
        tag: 'Rival',
      });
      chips.push({ name: session.rivalFirst, delta: -10, emoji: '😤', tag: 'Rival' });
    }
    headline = `Raise Secured (+${pct}%)! 💰`;
    summary = `New gross salary: ${formatRand(next.job.monthlySalary)}/mo (+${formatRand(inc)}/mo).`;
    tone = 'milestone';
    logText = `${agePrefix}: [Raise] Negotiated a ${pct}% raise at ${session.companyName} (+${formatRand(inc)}/mo, now ${formatRand(next.job.monthlySalary)}/mo)!`;
  } else if (action === 'refuse_bribe' || action === 'decline_counter') {
    next.stats.happiness = clamp(next.stats.happiness - 6);
    headline = action === 'refuse_bribe' ? 'Bribe Refused — Kept Integrity' : 'Counter Offer Declined';
    summary = action === 'refuse_bribe'
      ? `You walked out with your dignity intact. ${session.bossName} looked annoyed.`
      : `You passed on the small raise and kept pushing for a full promotion next year.`;
    if (action === 'refuse_bribe') {
      meta.bossRelation = clamp(meta.bossRelation - 8);
      chips.push({ name: session.bossName, delta: -8, emoji: '😒', tag: 'Boss' });
    }
    tone = 'normal';
    logText = `${agePrefix}: [${session.mode === 'promotion' ? 'Promotion' : 'Raise'}] ${summary}`;
  } else {
    // Denied choices: accept / argue / look for other job
    next.stats.happiness = clamp(next.stats.happiness - 15);
    if (action === 'denied_accept') {
      meta.bossRelation = clamp(meta.bossRelation + 5);
      chips.push({ name: session.bossName, delta: 5, emoji: '🙂', tag: 'Boss' });
      headline = 'Took It Like a Pro';
      summary = `Denied (1-year cooldown), Mood -15, but ${session.bossName} respected your professionalism (Boss Rel +5).`;
      tone = 'bad';
      logText = `${agePrefix}: [${session.mode === 'promotion' ? 'Promotion' : 'Raise'}] Denied at ${session.companyName} (${session.outcome?.headline}). Accepted professionally (Rel +5, Mood -15).`;
    } else if (action === 'denied_argue') {
      meta.bossRelation = clamp(meta.bossRelation - 20);
      next.bossMood = 'Angry';
      let warnTxt = '';
      if (session.bossPersonality === 'Strict' || rng() < 0.55) {
        next.jobWarnings = Math.min(3, (next.jobWarnings ?? 0) + 1);
        warnTxt = ` Formal Warning ${next.jobWarnings}/3 issued!`;
      }
      chips.push({ name: session.bossName, delta: -20, emoji: '😡', tag: 'Boss' });
      headline = 'Heated Office Argument!';
      summary = `You challenged ${session.bossName}'s call (Boss Rel -20, Mood -15).${warnTxt}`;
      tone = 'bad';
      logText = `${agePrefix}: [${session.mode === 'promotion' ? 'Promotion' : 'Raise'}] Argued with ${session.bossName} after denial (Rel -20, Mood -15).${warnTxt}`;
    } else {
      openJobSearch = true;
      headline = 'Time to Explore Options';
      summary = `Denied (1-year cooldown), Mood -15. You quietly decided to start checking other job listings.`;
      tone = 'bad';
      logText = `${agePrefix}: [${session.mode === 'promotion' ? 'Promotion' : 'Raise'}] Denied at ${session.companyName} (Mood -15). Started looking for a new job.`;
    }
    if (rivalCw && session.outcome?.kind === 'denied_rival') {
      rivalCw.relation = clamp(rivalCw.relation - 8);
      reactions.push({
        name: rivalCw.name,
        role: rivalCw.role,
        moodEmoji: '😏',
        text: `"No hard feelings, champ. Maybe next year!"`,
        relDelta: -8,
        tag: 'Rival',
      });
    }
  }

  next.logs.push({
    id: `log_wp_int_${Date.now()}_${Math.floor(rng() * 1e4)}`,
    age: next.age,
    months: next.months,
    text: logText,
    tone,
    workplaceTag: session.companyName,
    sectionId: 'work',
  });

  return {
    state: next,
    session: {
      ...session,
      step: 'aftermath',
      aftermath: {
        headline,
        summary,
        workmateReactions: reactions,
        chips,
        logText,
        tone,
        openJobSearch,
      },
    },
  };
}
