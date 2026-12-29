/**
 * Danger Exposition Chain Engine
 *
 * Turns every Danger / Warning / Death Threat choice into a vivid 3–4 step
 * cinematic exposition chain with named people, time passing, phone messages,
 * family fear, cliffhangers, and cumulative stat consequences.
 *
 * Only writes the full Life Log paragraph and returns to the Life Log after
 * the conclusion step finishes.
 */

import { formatAgeLabel, type SimState } from './mylife';
import {
  calculateDangerBreakdown,
  ensureDangerState,
  resolveDangerEventChoice,
  type PendingDangerEvent,
} from './dangerAndThreatSystem';

export interface ExpositionChoice {
  id: string;
  emoji: string;
  label: string;
  subtitle: string;
  riskTag: 'Safe' | 'Balanced' | 'Risky' | 'Bold';
}

export interface ExpositionChip {
  label: string;
  positive: boolean;
}

export interface ExpositionStepView {
  stepNumber: number;
  totalSteps: number;
  badgeText: string;
  timeStamp: string;
  headline: string;
  narrative: string;
  cliffhanger?: string;
  choices: ExpositionChoice[];
  isConclusion?: boolean;
  chips?: ExpositionChip[];
  culpritReveal?: string;
  threatStillActive?: boolean;
}

export interface DangerExpositionFlags {
  liedToPartner: boolean;
  calledBack: boolean;
  skippedWork: boolean;
  wentToMama: boolean;
  investigated: boolean;
  postedClapback: boolean;
  pressedCharges: boolean;
  droppedCase: boolean;
  tensionScore: number; // higher = scarier aftermath
  stepsTaken: Array<{ step: number; choiceId: string; summaryLine: string }>;
}

export interface DangerExpositionSession {
  id: string;
  originalEvent: PendingDangerEvent;
  initialChoiceId: string;
  route: 'stay_alert' | 'report_saps' | 'brush_off' | 'protect';
  step: number; // 1..totalSteps
  totalSteps: number;
  coworkerName: string;
  partnerName: string;
  mamaName: string;
  rivalName: string;
  culpritLabel: string;
  flags: DangerExpositionFlags;
  /** Optional transitional beat shown right before jumping to next step */
  beatText: string | null;
  beatCliffhanger: string | null;
  currentView: ExpositionStepView;
}

function pickNamedPeople(sim: SimState, ev: PendingDangerEvent) {
  const coworkers = sim.coworkers ?? [];
  const firstCw =
    coworkers.find((c) => !c.isRival)?.name.split(' ')[0] ?? 'Naledi';
  const rivalCw =
    coworkers.find((c) => c.isRival)?.name.split(' ')[0] ??
    (ev.enemyName && ev.enemyName !== 'Unknown' ? ev.enemyName : 'Lerato');
  const partnerContact = (sim.contacts ?? []).find(
    (c) => c.group === 'Partner' || /partner|wife|husband|girlfriend|boyfriend/i.test(c.relation)
  );
  const partnerName = sim.partner || partnerContact?.name || 'Your partner';
  const mamaContact = (sim.contacts ?? []).find((c) => /mama|mom|mother/i.test(c.relation));
  const mamaName = mamaContact?.name.split(' ')[0] ?? 'Mama';

  return { coworkerName: firstCw, partnerName, mamaName, rivalName: rivalCw };
}

function inferCulprit(ev: PendingDangerEvent, rivalName: string): string {
  const blob = `${ev.title} ${ev.enemyName}`.toLowerCase();
  if (ev.enemyName && ev.enemyName !== 'Unknown') return ev.enemyName;
  if (/viral|thread|dm|stalker|fan|paparazzi/.test(blob)) {
    return `A burner account linked to an obsessive follower near ${rivalName}'s circle`;
  }
  if (/rob|hijack|break|gang/.test(blob)) {
    return 'A local opportunistic crew watching routine patterns';
  }
  return `An anonymous sender linked to your rival ${rivalName}`;
}

function buildStepView(session: DangerExpositionSession): ExpositionStepView {
  const { route, step, totalSteps, originalEvent, coworkerName, partnerName, mamaName, rivalName, flags, culpritLabel } = session;
  const evTitle = originalEvent.title;
  const hasPartner = partnerName !== 'Your partner';
  const listener = hasPartner ? partnerName : mamaName;

  if (route === 'stay_alert') {
    if (step === 1) {
      return {
        stepNumber: 1,
        totalSteps,
        badgeText: `⚠️ ${evTitle.toUpperCase()} · STEP 1/${totalSteps}`,
        timeStamp: 'Night 1 · 11:14 PM',
        headline: 'Curtains Drawn, Phone Buzzing',
        narrative: `You cancel the braai early, double-lock the steel gate, and pull the curtains shut. Every car passing outside sounds like it's slowing down. At 11:14 PM an unknown number calls twice — then hangs up right after you answer. ${listener} sits up on the couch, eyes wide: "Who was that?"`,
        cliffhanger: 'The screen goes dark, leaving your room silent except for the barking dogs down the road.',
        choices: [
          {
            id: 'tell_truth',
            emoji: '🤝',
            label: `Tell ${listener} the truth`,
            subtitle: 'Share the screenshot so they stay vigilant with you',
            riskTag: 'Safe',
          },
          {
            id: 'lie_wrong_number',
            emoji: '🙈',
            label: 'Lie — say wrong number',
            subtitle: 'Try to protect them from panicking (damages trust if leaked)',
            riskTag: 'Risky',
          },
          {
            id: 'call_back',
            emoji: '📞',
            label: 'Call the number back',
            subtitle: 'Confront whoever is on the line right now',
            riskTag: 'Bold',
          },
        ],
      };
    }
    if (step === 2) {
      const truthNote = flags.liedToPartner
        ? `${listener} still looks uneasy about last night's call.`
        : flags.calledBack
        ? 'You heard static and slow breathing before the line cut dead. You barely slept.'
        : `${listener} kept the spare gate keys beside the bed all night.`;
      return {
        stepNumber: 2,
        totalSteps,
        badgeText: `⚠️ ${evTitle.toUpperCase()} · STEP 2/${totalSteps}`,
        timeStamp: 'Day 3 · 08:42 AM',
        headline: 'A Photo of Your Street',
        narrative: `${truthNote} Two mornings later, the thread poster drops a blurry photo of your street corner — not your gate yet, just the spaza and the streetlight. Minutes later, ${coworkerName} from work sends a WhatsApp screenshot with shaking hands: "Is this your area?? Please tell me you're okay."`,
        cliffhanger: 'Someone took that photo from inside a parked car less than 200 metres from your front door.',
        choices: [
          {
            id: 'skip_work',
            emoji: '🏠',
            label: 'Stay home and skip work',
            subtitle: 'Watch the street and lock down (Work Performance -5)',
            riskTag: 'Balanced',
          },
          {
            id: 'go_work_brave',
            emoji: '💼',
            label: 'Go to work, act normal',
            subtitle: 'Keep your routine steady despite the pounding heart',
            riskTag: 'Risky',
          },
          {
            id: 'move_mama',
            emoji: '🛡️',
            label: `Stay at ${mamaName}'s house a few days`,
            subtitle: 'Get off your street until the heat cools down',
            riskTag: 'Safe',
          },
        ],
      };
    }
    if (step === 3) {
      const leakLine = flags.liedToPartner
        ? ` Worse, ${listener} finally saw the viral thread on a friend's phone and confronted you in tears: "You lied to my face about that call!"`
        : '';
      return {
        stepNumber: 3,
        totalSteps,
        badgeText: `⚠️ ${evTitle.toUpperCase()} · STEP 3/${totalSteps}`,
        timeStamp: 'One Week Later · Dusk',
        headline: 'Patrol Van & Deleted Account',
        narrative: `A neighbourhood watch patrol rolls past slowly, flashing its yellow beacon against your gate. You refresh the thread — suddenly the account is completely deleted.${leakLine} Was it a cruel prank, a jealous ${rivalName} fan, or someone waiting for you to slip up?`,
        cliffhanger: 'One quiet clue might expose who pulled the strings — if you dare dig.',
        choices: [
          {
            id: 'investigate_clue',
            emoji: '🕵️',
            label: 'Ask around & trace the screenshots',
            subtitle: 'Find out who was behind the threat',
            riskTag: 'Balanced',
          },
          {
            id: 'let_fade',
            emoji: '🤫',
            label: 'Keep quiet & stay low',
            subtitle: 'Avoid poking the hornet nest (culprit stays unknown)',
            riskTag: 'Safe',
          },
        ],
      };
    }
  }

  if (route === 'report_saps') {
    if (step === 1) {
      return {
        stepNumber: 1,
        totalSteps,
        badgeText: `👮 SAPS REPORT · STEP 1/${totalSteps}`,
        timeStamp: 'Same Evening · 06:30 PM',
        headline: 'Fluorescent Lights at the Charge Office',
        narrative: `The charge office smells like floor polish and rain. A tired constable slides a clipboard across the scratched counter as you hand over screenshots of "${evTitle}". Behind you, the holding cell door slams shut. A detective peeks out from the back office: "Show me that handle again."`,
        cliffhanger: 'The detective recognises the burner-account pattern immediately.',
        choices: [
          {
            id: 'give_full_statement',
            emoji: '📄',
            label: 'Give full sworn statement + rival names',
            subtitle: `Mention ${rivalName} & save every DM as evidence`,
            riskTag: 'Safe',
          },
          {
            id: 'keep_it_vague',
            emoji: '🤐',
            label: 'File a brief report, omit names',
            subtitle: 'Faster paperwork, harder for SAPS to trace',
            riskTag: 'Balanced',
          },
        ],
      };
    }
    if (step === 2) {
      return {
        stepNumber: 2,
        totalSteps,
        badgeText: `👮 SAPS TRACE · STEP 2/${totalSteps}`,
        timeStamp: 'Day 5 · 02:18 PM',
        headline: 'Cyber Crime Traces the Signal',
        narrative: `Your phone buzzes — Detective Nkosi calls from a landline. "We pulled the IP trail through a prepaid SIM registered two suburbs over. The thread poster got spooked when we visited the shop." Meanwhile ${coworkerName} texts: "People at work are whispering about police visiting."`,
        cliffhanger: 'The detective asks how far you want to take this tonight.',
        choices: [
          {
            id: 'press_charges',
            emoji: '⚖️',
            label: 'Press formal charges',
            subtitle: 'Push for arrest and a court protection order',
            riskTag: 'Bold',
          },
          {
            id: 'accept_warning',
            emoji: '🛑',
            label: 'Accept formal SAPS warning to poster',
            subtitle: 'Shut it down fast without a dragged-out trial',
            riskTag: 'Safe',
          },
        ],
      };
    }
    if (step === 3) {
      return {
        stepNumber: 3,
        totalSteps,
        badgeText: `👮 SAPS FOLLOW-UP · STEP 3/${totalSteps}`,
        timeStamp: 'Two Weeks Later · Morning',
        headline: 'Case File on the Desk',
        narrative: flags.pressedCharges
          ? `Handcuffs clink in the corridor as SAPS brings in a shaky suspect linked to ${culpritLabel}. Your hands finally stop trembling when the magistrate signs a temporary protection order.`
          : `Detective Nkosi calls to confirm the account was wiped clean after officers served a stern written warning. Your street feels quieter — for now.`,
        cliffhanger: 'Tap below to read the full outcome and update your Life Log.',
        choices: [
          {
            id: 'finish_saps',
            emoji: '✅',
            label: 'Wrap up the police case',
            subtitle: 'See final threat level and aftermath stats',
            riskTag: 'Safe',
          },
        ],
      };
    }
  }

  if (route === 'brush_off') {
    if (step === 1) {
      return {
        stepNumber: 1,
        totalSteps,
        badgeText: `🔥 ESCALATION · STEP 1/${totalSteps}`,
        timeStamp: 'Day 1 · 09:05 PM',
        headline: 'You Laughed It Off — Wrong Move?',
        narrative: `You tossed your phone onto the bed and muttered "clown behaviour". An hour later, quotes and reposts explode past 12,000 views. ${coworkerName} sends five panicked messages: "You need to delete that, they're sharing your old photos!!"`,
        cliffhanger: 'The thread poster just replied: "Bet you won\'t laugh tomorrow."',
        choices: [
          {
            id: 'post_clapback',
            emoji: '🗯️',
            label: 'Post a fiery clapback',
            subtitle: 'Try to humiliate them publicly (high escalation risk)',
            riskTag: 'Risky',
          },
          {
            id: 'lock_accounts',
            emoji: '🔒',
            label: 'Mute notifications & lock socials',
            subtitle: 'Cut off the oxygen before it blows further',
            riskTag: 'Balanced',
          },
        ],
      };
    }
    if (step === 2) {
      return {
        stepNumber: 2,
        totalSteps,
        badgeText: `🔥 ADDRESS LEAK · STEP 2/${totalSteps}`,
        timeStamp: 'Day 4 · 01:12 AM',
        headline: 'Street Name Dropped in the Replies',
        narrative: flags.postedClapback
          ? `Your clapback went viral — and lit a fuse. Someone replied with your suburb and gate colour! Every shadow behind the hedge makes your stomach drop.`
          : `Even locked down, strangers kept reposting screenshots. At 1 AM someone hooted twice right outside your driveway and sped off.`,
        cliffhanger: `${listener} is shaking beside you: "We can't just ignore this anymore."`,
        choices: [
          {
            id: 'stay_stubborn',
            emoji: '😤',
            label: 'Refuse to back down',
            subtitle: 'Stay put and dare them to show up (Danger +20)',
            riskTag: 'Risky',
          },
          {
            id: 'call_security',
            emoji: '🚨',
            label: 'Call armed response / lock down',
            subtitle: 'Finally take it seriously before someone breaks in',
            riskTag: 'Safe',
          },
        ],
      };
    }
    if (step === 3) {
      return {
        stepNumber: 3,
        totalSteps,
        badgeText: `🔥 AFTERMATH · STEP 3/${totalSteps}`,
        timeStamp: 'Week 2 · Evening',
        headline: 'Eyes on Your Gate',
        narrative: `The viral wave finally slows down, leaving ugly screenshots floating across group chats. Even though nobody broke through your door tonight, strangers know your face and your area now.`,
        cliffhanger: 'Tap below to review how badly the threat escalated.',
        choices: [
          {
            id: 'finish_brush',
            emoji: '➡️',
            label: 'Face the aftermath',
            subtitle: 'See final danger and mood changes',
            riskTag: 'Balanced',
          },
        ],
      };
    }
  }

  // Protection route (hire_bg, move_secure, pay_protection, firearm_licence)
  if (step === 1) {
    return {
      stepNumber: 1,
      totalSteps,
      badgeText: `🛡️ LOCKDOWN · STEP 1/${totalSteps}`,
      timeStamp: 'Night 1 · 08:50 PM',
      headline: 'Reinforcing Your Perimeter',
      narrative: `You acted fast after "${evTitle}". Floodlights click on across the yard, deadbolts grind into steel frames, and your phone sits charged at 100%. ${listener} finally lets out a long breath: "Thank God you didn't wait."`,
      cliffhanger: 'At 10:30 PM a black hatchback cruises slowly past the gate — twice.',
      choices: [
        {
          id: 'check_perimeter',
          emoji: '🔦',
          label: 'Alert security / monitor cameras',
          subtitle: 'Log the licence plate calmly from inside',
          riskTag: 'Safe',
        },
        {
          id: 'step_out_warn',
          emoji: '⚠️',
          label: 'Step onto the stoep to show you see them',
          subtitle: 'Make it clear you are ready (risky bravado)',
          riskTag: 'Bold',
        },
      ],
    };
  }
  if (step === 2) {
    return {
      stepNumber: 2,
      totalSteps,
      badgeText: `🛡️ STANDOFF · STEP 2/${totalSteps}`,
      timeStamp: 'Day 6 · Morning',
      headline: 'A Quiet Deterrent',
      narrative: `Word travels fast in Mzansi. Once the neighbourhood saw you weren't an easy target, the late-night calls slowed down. ${coworkerName} checks in: "Honestly smart move taking security seriously."`,
      cliffhanger: 'Tap to see the final security outcome.',
      choices: [
        {
          id: 'finish_protect',
          emoji: '✅',
          label: 'Complete lockdown review',
          subtitle: 'View final threat level & Life Log entry',
          riskTag: 'Safe',
        },
      ],
    };
  }

  // CONCLUSION VIEW (always built via buildConclusionView when advancing past last step)
  return buildConclusionView(session);
}

function buildConclusionView(session: DangerExpositionSession): ExpositionStepView {
  const { route, flags, partnerName, culpritLabel, originalEvent, totalSteps } = session;
  const escalated =
    (route === 'brush_off' && flags.tensionScore >= 2) ||
    (route === 'stay_alert' && flags.calledBack && flags.tensionScore >= 3);

  const chips: ExpositionChip[] = [];
  const culpritText = flags.investigated || route === 'report_saps'
    ? `Culprit: ${culpritLabel}`
    : 'Culprit: Remains unknown';

  if (route === 'stay_alert') {
    chips.push({ label: 'Anxiety +15', positive: false });
    chips.push({ label: escalated ? 'Mood -15' : 'Mood -10', positive: false });
    if (flags.skippedWork) chips.push({ label: 'Work Performance -5', positive: false });
    if (partnerName !== 'Your partner') {
      chips.push(
        flags.liedToPartner
          ? { label: `${partnerName} Rel -14`, positive: false }
          : { label: `${partnerName} Rel +10`, positive: true }
      );
    }
    chips.push(
      escalated ? { label: 'Danger +20', positive: false } : { label: 'Danger -10', positive: true }
    );
  } else if (route === 'report_saps') {
    chips.push({ label: 'Anxiety +8', positive: false });
    chips.push({ label: flags.pressedCharges ? 'Danger -22' : 'Danger -15', positive: true });
    chips.push({ label: flags.pressedCharges ? 'Mood +8' : 'Mood +4', positive: true });
  } else if (route === 'brush_off') {
    chips.push({ label: 'Anxiety +20', positive: false });
    chips.push({ label: 'Mood -15', positive: false });
    chips.push({ label: 'Danger +20', positive: false });
  } else {
    chips.push({ label: 'Danger -18', positive: true });
    chips.push({ label: 'Peace of Mind +10', positive: true });
  }

  const headline = escalated
    ? 'Threat Escalated — Stay On Guard'
    : route === 'report_saps' && flags.pressedCharges
    ? 'Suspect Traced & Protection Order Issued'
    : route === 'protect'
    ? 'Defences Held — Threat Pushed Back'
    : 'Storm Passed — For Now';

  const narrative = escalated
    ? `After days of tension following "${originalEvent.title}", your responses left loose ends and the threat grew bolder. Stay cautious — a stalker or rival may strike again. ${culpritText}.`
    : route === 'report_saps'
    ? `Your SAPS report pushed the threat off your street. ${culpritText}. Keep screenshots backed up in case the suspect tries another burner account.`
    : route === 'protect'
    ? `Tightening your security made the threat back off before anyone reached your door. You slept through the night without another unknown call.`
    : `A long, stressful week after "${originalEvent.title}" finally calmed down as the patrol van passed and the thread account vanished. ${culpritText}.`;

  return {
    stepNumber: totalSteps,
    totalSteps,
    badgeText: escalated ? '⚠️ THREAT ESCALATED' : '✅ INCIDENT CONCLUDED',
    timeStamp: 'Conclusion',
    headline,
    narrative,
    choices: [],
    isConclusion: true,
    chips,
    culpritReveal: culpritText,
    threatStillActive: escalated,
  };
}

export function createDangerExpositionSession(
  sim: SimState,
  event: PendingDangerEvent,
  initialChoiceId: string
): DangerExpositionSession {
  const { coworkerName, partnerName, mamaName, rivalName } = pickNamedPeople(sim, event);
  const culpritLabel = inferCulprit(event, rivalName);

  const route: DangerExpositionSession['route'] =
    initialChoiceId === 'report_saps'
      ? 'report_saps'
      : initialChoiceId === 'ignore'
      ? 'brush_off'
      : initialChoiceId === 'stay_alert' || initialChoiceId === 'lay_low'
      ? 'stay_alert'
      : 'protect';

  const totalSteps = route === 'stay_alert' ? 4 : route === 'protect' ? 3 : 4;

  const session: DangerExpositionSession = {
    id: `dexp_${Date.now()}_${Math.floor(Math.random() * 1e4)}`,
    originalEvent: event,
    initialChoiceId,
    route,
    step: 1,
    totalSteps,
    coworkerName,
    partnerName,
    mamaName,
    rivalName,
    culpritLabel,
    flags: {
      liedToPartner: false,
      calledBack: false,
      skippedWork: false,
      wentToMama: false,
      investigated: false,
      postedClapback: false,
      pressedCharges: false,
      droppedCase: false,
      tensionScore: 0,
      stepsTaken: [],
    },
    beatText: null,
    beatCliffhanger: null,
    currentView: null as unknown as ExpositionStepView,
  };

  session.currentView = buildStepView(session);
  return session;
}

export function advanceDangerExposition(
  session: DangerExpositionSession,
  choiceId: string
): DangerExpositionSession {
  const nextFlags: DangerExpositionFlags = {
    ...session.flags,
    stepsTaken: [...session.flags.stepsTaken],
  };

  let beatSummary = '';
  switch (choiceId) {
    case 'tell_truth':
      beatSummary = `You showed ${session.partnerName !== 'Your partner' ? session.partnerName : session.mamaName} the threat — honest and united.`;
      break;
    case 'lie_wrong_number':
      nextFlags.liedToPartner = true;
      nextFlags.tensionScore += 1;
      beatSummary = 'You lied that it was a wrong number, hiding the fear alone.';
      break;
    case 'call_back':
      nextFlags.calledBack = true;
      nextFlags.tensionScore += 2;
      beatSummary = 'You called the unknown number back and heard slow, cold breathing.';
      break;
    case 'skip_work':
      nextFlags.skippedWork = true;
      beatSummary = 'You stayed home from work to watch your street.';
      break;
    case 'go_work_brave':
      nextFlags.tensionScore += 1;
      beatSummary = 'You went to work pretending everything was normal.';
      break;
    case 'move_mama':
      nextFlags.wentToMama = true;
      nextFlags.tensionScore = Math.max(0, nextFlags.tensionScore - 1);
      beatSummary = `You stayed at ${session.mamaName}'s house for a few tense days.`;
      break;
    case 'investigate_clue':
      nextFlags.investigated = true;
      beatSummary = `You traced the screenshots back to ${session.culpritLabel}.`;
      break;
    case 'let_fade':
      beatSummary = 'You stayed low and let the account vanish without digging.';
      break;
    case 'post_clapback':
      nextFlags.postedClapback = true;
      nextFlags.tensionScore += 2;
      beatSummary = 'You posted a clapback and poured petrol on the viral thread.';
      break;
    case 'stay_stubborn':
      nextFlags.tensionScore += 2;
      beatSummary = 'You refused to back down even after your street was leaked.';
      break;
    case 'press_charges':
      nextFlags.pressedCharges = true;
      beatSummary = 'You pressed formal charges with SAPS.';
      break;
    case 'accept_warning':
      nextFlags.droppedCase = true;
      beatSummary = 'SAPS issued a stern warning to the poster.';
      break;
    default:
      beatSummary = 'You stayed calm and kept moving carefully.';
  }

  nextFlags.stepsTaken.push({ step: session.step, choiceId, summaryLine: beatSummary });
  const nextStep = session.step + 1;
  const updated: DangerExpositionSession = {
    ...session,
    step: nextStep,
    flags: nextFlags,
    beatText: null,
    beatCliffhanger: null,
  };
  const isFinalStep = nextStep >= session.totalSteps;
  updated.currentView = isFinalStep ? buildConclusionView(updated) : buildStepView(updated);
  return updated;
}

/**
 * Commits the entire completed Danger Exposition chain into SimState:
 * - Applies base danger resolution (costs, SAPS case, protection upgrades)
 * - Applies exposition aftermath (Anxiety, Mood, Work Performance, Partner Rel, Danger delta)
 * - Writes ONE rich full-paragraph Life Log entry (never a one-line summary!)
 * - Uses sectionId: 'threats' ONLY if threat escalated/remains active; otherwise no wrong pill!
 */
export function commitDangerExposition(
  sim: SimState,
  session: DangerExpositionSession
): { state: SimState; summary: string; died: boolean } {
  const next: SimState = structuredClone(sim);
  // First run base danger choice resolution (handles protection buys, SAPS case, etc.)
  const preDangerLevel = next.dangerState?.lastDangerLevel ?? 30;
  const baseRes = resolveDangerEventChoice(next, session.initialChoiceId);

  next.dangerState = ensureDangerState({
    ...next,
    dangerState: baseRes.dangerState,
  });
  next.dangerState.pendingEvent = null;
  next.money = Math.max(0, next.money + baseRes.moneyDelta);
  next.stats.health = Math.max(0, Math.min(100, next.stats.health + baseRes.healthDelta));

  const conclusion = session.currentView;
  const escalated = Boolean(conclusion.threatStillActive);

  // Mood / Happiness
  const moodDelta =
    session.route === 'stay_alert'
      ? escalated
        ? -15
        : -10
      : session.route === 'brush_off'
      ? -15
      : session.route === 'report_saps'
      ? session.flags.pressedCharges
        ? 8
        : 4
      : 10;
  next.stats.happiness = Math.max(0, Math.min(100, next.stats.happiness + moodDelta));

  // Anxiety mental condition when high stress
  if (
    (session.route === 'stay_alert' || session.route === 'brush_off') &&
    !next.dangerState.mentalConditions.includes('Anxiety')
  ) {
    next.dangerState.mentalConditions.push('Anxiety');
  }

  // Work performance penalty if player skipped work during the threat
  if (session.flags.skippedWork && next.job) {
    next.workPerformance = Math.max(0, Math.min(100, (next.workPerformance ?? 65) - 5));
  }

  // Partner trust / relation change based on honesty
  const partnerCw = (next.contacts ?? []).find(
    (c) => c.group === 'Partner' || /partner|wife|husband|girlfriend|boyfriend/i.test(c.relation)
  );
  if (partnerCw && session.route === 'stay_alert') {
    const delta = session.flags.liedToPartner ? -14 : 10;
    partnerCw.status = Math.max(0, Math.min(100, partnerCw.status + delta));
  }

  // Adjust threat escalation / resolution
  const threat = session.originalEvent.threatId
    ? next.dangerState.activeThreats.find((t) => t.id === session.originalEvent.threatId)
    : undefined;
  if (escalated) {
    if (threat) {
      threat.stage = Math.min(3, threat.stage + 1) as 1 | 2 | 3;
      threat.severity = 'High';
    }
    next.dangerState.lastDangerLevel = Math.min(
      100,
      Math.max(preDangerLevel, next.dangerState.lastDangerLevel ?? 30) + 20
    );
  } else if (session.route !== 'brush_off') {
    next.dangerState.activeThreats = next.dangerState.activeThreats.filter(
      (t) => t.id !== session.originalEvent.threatId
    );
    next.dangerState.lastDangerLevel = Math.max(
      5,
      calculateDangerBreakdown(next).totalDanger - 10
    );
  }

  const beats = session.flags.stepsTaken.map((s) => s.summaryLine).join(' ');
  const fullLogText = `${formatAgeLabel(next.age, next.months)}: [Threat: ${session.originalEvent.title}] ${beats} ${conclusion.narrative}`;

  next.logs.push({
    id: `log_danger_chain_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: fullLogText,
    tone: escalated ? 'bad' : 'normal',
    // ONLY attach 'threats' pill if threat is still active; otherwise NO wrong pill (never 'home'!)
    sectionId: escalated && next.dangerState.activeThreats.length > 0 ? 'threats' : undefined,
  });

  return {
    state: next,
    summary: conclusion.headline,
    died: baseRes.died,
  };
}
