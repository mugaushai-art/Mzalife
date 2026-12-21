import type { ActionCounters } from './lifePathsData';
import { formatAgeLabel } from './simEvents';
import {
  applyScriptwriterScenePostEffects,
  syncOccupationTemplateOnState,
  type CareerTemplateHostState,
} from './careerTemplateEngine';

export type UniversalActionCategory =
  | 'person'
  | 'deep_rel'
  | 'rel_action'
  | 'social_box'
  | 'boss'
  | 'coworker'
  | 'school'
  | 'college'
  | 'classmate'
  | 'activity';

export interface UniversalEffectBadge {
  label: string;
  positive: boolean;
}

export interface UniversalSceneChoice {
  id: string;
  label: string;
  outcomeText: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  healthDelta?: number;
  happinessDelta?: number;
  smartsDelta?: number;
  looksDelta?: number;
  moneyDelta?: number;
  moneyRange?: [number, number];
  respectDelta?: number;
  streetCredDelta?: number;
  fameDelta?: number;
  contactStatusDelta?: number;
  trustDelta?: number;
  affectionDelta?: number;
  loyaltyDelta?: number;
  resentmentDelta?: number;
  familiarityDelta?: number;
  workPerformanceDelta?: number;
  schoolBonusDelta?: number;
  teacherRelDelta?: number;
  coworkerRelDelta?: number;
  bossMood?: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
  memoryTag?: string;
  special?:
    | 'make_love_baby_check'
    | 'ask_out_success'
    | 'break_up_confirm'
    | 'propose_confirm'
    | 'marry_confirm'
    | 'divorce_confirm'
    | 'cheat_risk'
    | 'kid_doctor_cure'
    | 'betray_friend'
    | 'adopt_surname'
    | 'coworker_ask_out'
    | 'college_step'
    | 'college_dropout'
    | 'school_drop_out'
    | 'cure_sickness';
  counterKey?: keyof ActionCounters;
}

export interface PendingUniversalScene {
  id: string;
  periodKey: string;
  category: UniversalActionCategory;
  actionId: string;
  targetId: string;
  targetName: string;
  emoji: string;
  title: string;
  logIntro: string;
  promptText: string;
  moodLabel?: string;
  memoryContext?: string;
  costToConfirm?: number;
  choices: UniversalSceneChoice[];
}

export interface UniversalHostState {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  city: string;
  age: number;
  months: number;
  money: number;
  alive: boolean;
  stats: {
    health: number;
    happiness: number;
    smarts: number;
    looks: number;
  };
  partner: string | null;
  partnersCount?: number;
  reputation?: number;
  streetCred?: number;
  actorFame?: number;
  musicFame?: number;
  schoolBonus?: number;
  schoolDroppedOut?: boolean;
  droppedOutAge?: number;
  activeSickness?: string | null;
  sicknessMonthsRemaining?: number;
  bossName?: string;
  bossMood?: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
  workPerformance?: number;
  betrayedCount?: number;
  cheatedCaughtCount?: number;
  job?: { id: string; title: string } | null;
  prison?: { inPrison?: boolean } | null;
  coworkers?: {
    name: string;
    role: string;
    race: string;
    gender: 'Male' | 'Female';
    personality: string;
    relation: number;
  }[];
  schoolTeachers?: {
    id: string;
    name: string;
    role: string;
    emoji: string;
    relation: number;
  }[];
  schoolProgress?: {
    teacher?: {
      name: string;
      mood: string;
      naughtyCount: number;
      remembersNaughty: boolean;
    };
  } | null;
  collegeState?: {
    type: 'university' | 'college';
    programName: string;
    institution: string;
    clicksDone: number;
    totalClicks: number;
  } | null;
  pendingCollegeLifeMenu?: boolean;
  pendingCollegeGradModal?: { kind: 'university' | 'college'; program: string; smartsGain: number } | null;
  completedHigherEd?: string[];
  universityDegree?: string | null;
  collegeDiploma?: string | null;
  pendingBabyPrompt?: {
    id: string;
    partnerId: string;
    partnerName: string;
    gender: 'Male' | 'Female';
    race: string;
    suggestedFirstName: string;
    surname: string;
  } | null;
  contacts?: {
    id: string;
    name: string;
    relation: string;
    group?: string;
    status: number;
    health?: number;
    mood?: string;
    alive?: boolean;
    gender?: 'Male' | 'Female';
    race?: string;
    ageOffset?: number;
    personality?: string;
    memoryNote?: string;
    trust?: number;
    affection?: number;
    respect?: number;
    loyalty?: number;
    resentment?: number;
    familiarity?: number;
    sharedMemories?: string[];
    isMarried?: boolean;
    isEngaged?: boolean;
    isSick?: boolean;
    wantsRevenge?: boolean;
    revengeMeter?: number;
    revengeReason?: string;
    isClassmate?: boolean;
  }[];
  logs: {
    id: string;
    age: number;
    months?: number;
    text: string;
    tone: 'normal' | 'good' | 'bad' | 'milestone';
    effects?: UniversalEffectBadge[];
  }[];
  actionCounters?: ActionCounters;
  usedPeriodActions?: Record<string, number>;
  pendingUniversalScene?: PendingUniversalScene | null;
}

export interface UniversalActionRequest {
  category: UniversalActionCategory;
  actionId: string;
  targetId?: string;
  targetIndex?: number;
  extraLabel?: string;
  cost?: number;
}

export interface StartUniversalActionResult<T extends UniversalHostState> {
  ok: boolean;
  isRoutine: boolean;
  msg: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  state: T;
}

function clamp(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fmtR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('en-ZA');
  return amount < 0 ? `-R${abs}` : `R${abs}`;
}

function canDateGender(a: 'Male' | 'Female', b?: 'Male' | 'Female'): boolean {
  if (!b) return false;
  return a !== b;
}

function isFamilyGroup(group?: string, relation?: string): boolean {
  if (group === 'Parents' || group === 'Siblings' || group === 'Extended' || group === 'Kids') return true;
  const r = (relation ?? '').toLowerCase();
  return /mama|papa|mother|father|gogo|sister|brother|cousin|aunt|uncle|son|daughter/.test(r);
}

export function startUniversalActionScene<T extends UniversalHostState>(
  prev: T,
  req: UniversalActionRequest
): StartUniversalActionResult<T> {
  if (!prev.alive) {
    return { ok: false, isRoutine: false, msg: 'Start a new life first.', tone: 'bad', state: prev };
  }

  const next = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const targetId = req.targetId ?? (req.targetIndex !== undefined ? String(req.targetIndex) : 'self');
  const periodKey = `${req.category}:${req.actionId}:${targetId}`;
  const usedCount = next.usedPeriodActions?.[periodKey] ?? 0;

  const contacts = next.contacts ?? [];
  const person =
    req.category === 'person' ||
    req.category === 'deep_rel' ||
    req.category === 'rel_action' ||
    req.category === 'social_box' ||
    req.category === 'classmate'
      ? contacts.find((c) => c.id === targetId)
      : undefined;

  const coworker =
    req.category === 'coworker' && req.targetIndex !== undefined
      ? next.coworkers?.[req.targetIndex]
      : undefined;

  const teacher =
    req.category === 'school' && req.actionId.startsWith('teacher_')
      ? targetId === 'active_grade_teacher'
        ? {
            id: 'active_grade_teacher',
            name: next.schoolProgress?.teacher?.name ?? 'Class Teacher',
            role: 'Class Teacher',
            emoji: '👩‍🏫',
            relation: 60,
          }
        : next.schoolTeachers?.find((t) => t.id === targetId)
      : undefined;

  // Hard validations (never charge or log spam for invalid actions)
  if (
    (req.category === 'person' ||
      req.category === 'deep_rel' ||
      req.category === 'rel_action' ||
      req.category === 'social_box' ||
      req.category === 'classmate') &&
    !person
  ) {
    return { ok: false, isRoutine: false, msg: 'Person not found.', tone: 'bad', state: prev };
  }

  if (req.category === 'coworker' && !coworker) {
    return { ok: false, isRoutine: false, msg: 'Coworker not found.', tone: 'bad', state: prev };
  }

  if (person) {
    const pAge = Math.max(0, next.age + (person.ageOffset ?? 0));
    const romanceAction =
      req.actionId === 'make_love' ||
      req.actionId === 'ask_out' ||
      req.actionId === 'hook_up' ||
      req.actionId === 'propose' ||
      req.actionId === 'marry' ||
      req.actionId === 'date';
    if (romanceAction) {
      if (isFamilyGroup(person.group, person.relation)) {
        return { ok: false, isRoutine: false, msg: `You cannot date family (${person.name}).`, tone: 'bad', state: prev };
      }
      if (req.actionId === 'make_love' && (next.age < 18 || pAge < 18)) {
        return { ok: false, isRoutine: false, msg: 'Requires Age 18+.', tone: 'bad', state: prev };
      }
      if (!canDateGender(next.gender, person.gender)) {
        return { ok: false, isRoutine: false, msg: 'Not compatible romantically.', tone: 'bad', state: prev };
      }
    }
    if (req.actionId === 'adopt_surname' && !person.isMarried) {
      return { ok: false, isRoutine: false, msg: 'Must be married first to adopt their surname.', tone: 'bad', state: prev };
    }
  }

  if (req.actionId === 'ask_out' && coworker) {
    if (!canDateGender(next.gender, coworker.gender)) {
      return { ok: false, isRoutine: false, msg: `Cannot date ${coworker.name}.`, tone: 'bad', state: prev };
    }
    if (next.partner) {
      return { ok: false, isRoutine: false, msg: `You are already dating ${next.partner}.`, tone: 'bad', state: prev };
    }
  }

  const requiredCost =
    req.cost ??
    (req.actionId === 'give_gift'
      ? 100
      : req.actionId === 'propose'
      ? 1500
      : req.actionId === 'marry'
      ? 3500
      : req.actionId === 'kid_doctor'
      ? 500
      : req.actionId === 'kid_money'
      ? 200
      : req.actionId === 'coffee'
      ? 65
      : 0);

  if (requiredCost > 0 && next.money < requiredCost) {
    return {
      ok: false,
      isRoutine: false,
      msg: `You need ${fmtR(requiredCost)} for that.`,
      tone: 'bad',
      state: prev,
    };
  }

  // Record usage for this +5 MONTHS period
  next.usedPeriodActions = {
    ...(next.usedPeriodActions ?? {}),
    [periodKey]: usedCount + 1,
  };

  const targetName =
    person?.name ??
    coworker?.name ??
    teacher?.name ??
    (req.category === 'boss'
      ? next.bossName ?? 'Your Manager'
      : req.category === 'college'
      ? next.collegeState?.institution ?? 'Campus'
      : req.extraLabel ?? req.actionId);

  const first = targetName.split(' ')[0];

  // ===============================================================
  // ANTI-SPAM: REPEAT IN SAME +5 MONTHS PERIOD -> ROUTINE ONLY (0..1)
  // ===============================================================
  if (usedCount >= 1) {
    let routineText = `I repeated ${req.actionId.replace(/_/g, ' ')} with ${first} — it felt routine this month.`;
    const routineEffects: UniversalEffectBadge[] = [];

    if (person) {
      const tiny = req.actionId === 'insult' || req.actionId === 'fight' || req.actionId === 'sabotage' ? -1 : 1;
      person.status = clamp(person.status + tiny);
      routineEffects.push({ label: `${first} ${tiny > 0 ? '+1' : '-1'}%`, positive: tiny > 0 });
      routineText =
        tiny > 0
          ? `I caught up with ${person.name} again — they smiled politely, though we already covered this recently.`
          : `I clashed with ${person.name} again — both of us were already tired of arguing.`;
    } else if (coworker) {
      coworker.relation = clamp(coworker.relation + 1);
      routineEffects.push({ label: `${first} +1%`, positive: true });
      routineText = `I checked in with ${coworker.name} again in the breakroom — short nod, nothing major.`;
    } else if (req.category === 'boss') {
      next.workPerformance = clamp((next.workPerformance ?? 65) + 1);
      routineEffects.push({ label: '+1% Perf', positive: true });
      routineText = `I exchanged another brief word with ${targetName} — business carried on as usual.`;
    } else if (req.category === 'activity') {
      if (requiredCost > 0) next.money -= requiredCost;
      next.stats.happiness = clamp(next.stats.happiness + 1);
      routineEffects.push({ label: '+1 Happy', positive: true });
      routineText = `I went back to ${req.extraLabel ?? req.actionId} again this season — comfortable routine.`;
    } else if (req.category === 'school') {
      next.stats.smarts = clamp(next.stats.smarts + 1);
      routineEffects.push({ label: '+1 Smarts', positive: true });
      routineText = `I squeezed in one more quick school routine — a little extra repetition never hurts.`;
    }

    if (req.category === 'college') {
      next.pendingCollegeLifeMenu = false;
    }

    next.logs.push({
      id: `log_u_rep_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: ${routineText}`,
      tone: 'normal',
      effects: routineEffects.length > 0 ? routineEffects : undefined,
    });

    return {
      ok: true,
      isRoutine: true,
      msg: routineText,
      tone: 'normal',
      state: next,
    };
  }

  // ===============================================================
  // FIRST TIME IN PERIOD -> FULL 9-STEP INTERACTIVE SCENE ON LOG
  // ===============================================================
  const scene = buildUniversalScene(next, req, {
    periodKey,
    targetId,
    targetName,
    first,
    person,
    coworker,
    teacher,
    requiredCost,
  });

  if (req.category === 'college') {
    next.pendingCollegeLifeMenu = false;
  }

  next.pendingUniversalScene = scene;
  next.logs.push({
    id: `log_u_intro_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${scene.logIntro}`,
    tone: 'normal',
  });

  return {
    ok: true,
    isRoutine: false,
    msg: scene.title,
    tone: 'normal',
    state: next,
  };
}

interface BuildSceneContext {
  periodKey: string;
  targetId: string;
  targetName: string;
  first: string;
  person?: NonNullable<UniversalHostState['contacts']>[number];
  coworker?: NonNullable<UniversalHostState['coworkers']>[number];
  teacher?: { id: string; name: string; role: string; emoji: string; relation: number };
  requiredCost: number;
}

function buildUniversalScene(
  host: UniversalHostState,
  req: UniversalActionRequest,
  ctx: BuildSceneContext
): PendingUniversalScene {
  const { person, coworker, teacher, targetName, first, requiredCost, periodKey, targetId } = ctx;
  const moodLabel = person?.mood
    ? `${person.mood} · Bond ${person.status}%`
    : coworker
    ? `${coworker.role} · Rel ${coworker.relation}%`
    : undefined;
  const memoryContext = person?.memoryNote;

  // 1. PERSON & DEEP RELATIONSHIP & SOCIAL BOX & REL ACTIONS
  if (
    person &&
    (req.category === 'person' ||
      req.category === 'deep_rel' ||
      req.category === 'rel_action' ||
      req.category === 'social_box' ||
      req.category === 'classmate')
  ) {
    const a = req.actionId;

    if (a === 'compliment') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: '😊',
        title: `Complimenting ${first}`,
        moodLabel,
        memoryContext,
        logIntro: `I bumped into ${person.name} (${person.relation}) and felt moved to say something kind.`,
        promptText: `${person.name} looks over with a slight ${person.mood ?? 'curious'} expression. How do I deliver the compliment?`,
        choices: [
          {
            id: 'sincere',
            label: `Speak from the heart about how much ${first} means to me`,
            outcomeText: `I told ${first} sincerely how much I appreciate them. Their face lit up warmly!`,
            tone: 'good',
            contactStatusDelta: 10,
            affectionDelta: 10,
            trustDelta: 6,
            happinessDelta: 5,
            memoryTag: 'Heartfelt compliment',
          },
          {
            id: 'funny',
            label: `Keep it playful and hype up ${first}'s style`,
            outcomeText: `I hyped up ${first}'s drip and got a genuine laugh out of them.`,
            tone: 'good',
            contactStatusDelta: 7,
            familiarityDelta: 8,
            happinessDelta: 4,
            memoryTag: 'Hype & laughs',
          },
          {
            id: 'awkward',
            label: 'Blurt out a stiff backhanded compliment',
            outcomeText: `My wording came out crooked — ${first} raised an eyebrow awkwardly.`,
            tone: 'bad',
            contactStatusDelta: -3,
            resentmentDelta: 4,
          },
        ],
      };
    }

    if (a === 'call' || a === 'chat' || a === 'deep_talk' || a === 'quality_time') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: a === 'deep_talk' ? '🫂' : a === 'quality_time' ? '⏳' : '💬',
        title: a === 'deep_talk' ? `Deep Talk with ${first}` : a === 'quality_time' ? `Quality Time with ${first}` : `Catching Up with ${first}`,
        moodLabel,
        memoryContext,
        logIntro: `I reached out to spend real time talking with ${person.name}.`,
        promptText: `We sat down away from noise. Where do I take the conversation with ${first}?`,
        choices: [
          {
            id: 'open_up',
            label: 'Open up honestly about real struggles & hopes',
            outcomeText: `I opened up without pretending. ${first} listened deeply and shared a secret back.`,
            tone: 'milestone',
            contactStatusDelta: 11,
            trustDelta: 12,
            loyaltyDelta: 9,
            familiarityDelta: 10,
            happinessDelta: 6,
            memoryTag: 'Real talk without masks',
          },
          {
            id: 'listen',
            label: `Put my phone away and just listen to ${first}`,
            outcomeText: `Listening patiently made ${first} feel genuinely valued and respected.`,
            tone: 'good',
            contactStatusDelta: 9,
            affectionDelta: 8,
            familiarityDelta: 8,
            happinessDelta: 4,
            memoryTag: 'Listened patiently',
          },
          {
            id: 'distracted',
            label: 'Keep scrolling my phone mid-conversation',
            outcomeText: `${first} noticed I wasn't really paying attention and cut the chat short.`,
            tone: 'bad',
            contactStatusDelta: -5,
            resentmentDelta: 6,
          },
        ],
      };
    }

    if (a === 'apologize') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: '🕊️',
        title: `Making Peace with ${first}`,
        moodLabel,
        memoryContext,
        logIntro: `I swallowed my pride and approached ${person.name} to clear bad blood.`,
        promptText: `${first} still remembers the tension between us. How do I apologize?`,
        choices: [
          {
            id: 'humble',
            label: 'Own my mistake completely with zero excuses',
            outcomeText: `I owned my fault squarely. ${first} exhaled deeply and softened the wall between us.`,
            tone: 'good',
            contactStatusDelta: 10,
            trustDelta: 8,
            resentmentDelta: -25,
            happinessDelta: 5,
            memoryTag: 'Sincere peace made',
          },
          {
            id: 'half',
            label: 'Say "Sorry if you felt hurt, though you also..."',
            outcomeText: `Adding excuses annoyed ${first}, leaving tension half-baked.`,
            tone: 'bad',
            contactStatusDelta: -2,
            resentmentDelta: 5,
          },
        ],
      };
    }

    if (a === 'give_gift' || a === 'gift' || a === 'kid_money') {
      const price = requiredCost || 100;
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: '🎁',
        title: `Gift for ${first}`,
        moodLabel,
        memoryContext,
        costToConfirm: price,
        logIntro: `I set aside ${fmtR(price)} to spoil ${person.name}.`,
        promptText: `How should I hand the gift (${fmtR(price)}) to ${first}?`,
        choices: [
          {
            id: 'thoughtful',
            label: `Give it personally with a warm note (-${fmtR(price)})`,
            outcomeText: `I handed ${first} the gift with a thoughtful note — they beamed with gratitude!`,
            tone: 'milestone',
            moneyDelta: -price,
            contactStatusDelta: 12,
            affectionDelta: 12,
            trustDelta: 6,
            happinessDelta: 6,
            memoryTag: `Spoiled with ${fmtR(price)} gift`,
          },
          {
            id: 'casual',
            label: `Drop it off quickly & wish them well (-${fmtR(price)})`,
            outcomeText: `${first} appreciated the thoughtful gesture and thanked me warmly.`,
            tone: 'good',
            moneyDelta: -price,
            contactStatusDelta: 8,
            affectionDelta: 7,
            memoryTag: 'Received kind gift',
          },
        ],
      };
    }

    if (a === 'make_love' || a === 'hook_up' || a === 'spend_night' || a === 'date' || a === 'ask_out') {
      const isDate = a === 'date' || a === 'ask_out';
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: isDate ? '💘' : '❤️',
        title: isDate ? `Romantic Move with ${first}` : `Intimate Night with ${first}`,
        moodLabel,
        memoryContext,
        logIntro: isDate
          ? `I asked ${person.name} out for a proper romantic moment together.`
          : `Things heated up alone with ${person.name}.`,
        promptText: isDate
          ? `${first} looks straight into my eyes waiting for my move.`
          : `You and ${first} share a quiet private moment together.`,
        choices: isDate
          ? [
              {
                id: 'romantic',
                label: 'Take them somewhere unforgettable & confess feelings',
                outcomeText: `The chemistry was electric — ${first} smiled and agreed to be close with me!`,
                tone: 'milestone',
                moneyDelta: -150,
                contactStatusDelta: 14,
                affectionDelta: 15,
                happinessDelta: 10,
                special: 'ask_out_success',
                memoryTag: 'Unforgettable romantic date',
              },
              {
                id: 'chill_coffee',
                label: 'Keep it relaxed over sunset kota & walks',
                outcomeText: `We laughed all evening without rushing anything.`,
                tone: 'good',
                moneyDelta: -60,
                contactStatusDelta: 10,
                affectionDelta: 10,
                happinessDelta: 7,
                special: 'ask_out_success',
                memoryTag: 'Warm sunset walk',
              },
            ]
          : [
              {
                id: 'passionate',
                label: 'Share a passionate night together ❤️',
                outcomeText: `We stayed wrapped up till morning light.`,
                tone: 'milestone',
                contactStatusDelta: 12,
                affectionDelta: 14,
                happinessDelta: 12,
                special: 'make_love_baby_check',
                memoryTag: 'Intimate night together',
              },
              {
                id: 'cuddle',
                label: 'Just hold each other close and talk',
                outcomeText: `Peaceful warmth filled the room without pressure.`,
                tone: 'good',
                contactStatusDelta: 9,
                trustDelta: 8,
                happinessDelta: 8,
                memoryTag: 'Quiet warm night',
              },
            ],
      };
    }

    if (a === 'propose' || a === 'marry' || a === 'divorce' || a === 'break_up' || a === 'adopt_surname') {
      const titles: Record<string, string> = {
        propose: `Proposing to ${first}`,
        marry: `Wedding Day with ${first}`,
        divorce: `Ending Marriage with ${first}`,
        break_up: `Breaking Up with ${first}`,
        adopt_surname: `Family Surname Choice`,
      };
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: a === 'marry' ? '💒' : a === 'propose' || a === 'adopt_surname' ? '💍' : '💔',
        title: titles[a] ?? targetName,
        moodLabel,
        logIntro: `A major relationship turning point arrived with ${person.name}.`,
        promptText:
          a === 'propose'
            ? `Ring box in hand (${fmtR(requiredCost || 1500)}). How do I ask ${first}?`
            : a === 'marry'
            ? `Family and guests gathered for the ceremony (${fmtR(requiredCost || 3500)}).`
            : a === 'adopt_surname'
            ? `Adopt ${first}'s family surname legally?`
            : `Do I really want to walk away from ${first} today?`,
        choices: [
          {
            id: 'confirm',
            label:
              a === 'propose'
                ? `Drop to one knee & propose (-${fmtR(1500)})`
                : a === 'marry'
                ? `Say "I Do!" in front of everyone (-${fmtR(3500)})`
                : a === 'adopt_surname'
                ? `Yes, take the family surname proudly`
                : a === 'divorce'
                ? `Sign the divorce papers cleanly`
                : `Tell ${first} it's over between us`,
            outcomeText:
              a === 'propose'
                ? `${first} gasped with tears of joy and said YES to my proposal! 💍`
                : a === 'marry'
                ? `Cheers, ululating, and champagne! I married ${first}! 💒`
                : a === 'adopt_surname'
                ? `I legally adopted our shared married surname!`
                : `I ended things cleanly with ${first} and stepped forward alone.`,
            tone: a === 'propose' || a === 'marry' || a === 'adopt_surname' ? 'milestone' : 'bad',
            moneyDelta: a === 'propose' ? -1500 : a === 'marry' ? -3500 : 0,
            contactStatusDelta: a === 'divorce' || a === 'break_up' ? -35 : 18,
            happinessDelta: a === 'divorce' || a === 'break_up' ? -12 : 16,
            special:
              a === 'propose'
                ? 'propose_confirm'
                : a === 'marry'
                ? 'marry_confirm'
                : a === 'divorce'
                ? 'divorce_confirm'
                : a === 'adopt_surname'
                ? 'adopt_surname'
                : 'break_up_confirm',
          },
          {
            id: 'pause',
            label: 'Hold on — wait before deciding',
            outcomeText: `I paused and kept things steady for now without forcing the moment.`,
            tone: 'normal',
          },
        ],
      };
    }

    if (a === 'study' && req.category === 'classmate') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: '📚',
        title: `Studying Together with ${first}`,
        moodLabel,
        memoryContext,
        logIntro: `I met up with my classmate ${person.name} with laptops and notes spread everywhere.`,
        promptText: `Exams are around the corner. How do ${first} and I study?`,
        choices: [
          {
            id: 'quiz_each_other',
            label: 'Drill past papers & quiz each other hard',
            outcomeText: `Quizzing each other unlocked tough concepts fast — both smarts and bond jumped!`,
            tone: 'good',
            smartsDelta: 4,
            contactStatusDelta: 8,
            trustDelta: 6,
            happinessDelta: 3,
            counterKey: 'booksStudiedCount',
            memoryTag: 'Crushed study session together',
          },
          {
            id: 'share_snacks',
            label: 'Keep it light with snacks & summary notes',
            outcomeText: `Relaxed notes and laughs made studying painless.`,
            tone: 'good',
            smartsDelta: 2,
            contactStatusDelta: 6,
            happinessDelta: 5,
            memoryTag: 'Chilled library session',
          },
        ],
      };
    }

    if (a === 'cheat' && req.category === 'classmate') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: '👀',
        title: `Exam Desk Near ${first}`,
        moodLabel,
        logIntro: `Sitting right beside ${person.name} during a tough campus quiz, I glanced toward their paper.`,
        promptText: `The invigilator is pacing down row 3. What do I do?`,
        choices: [
          {
            id: 'peek',
            label: `Quickly copy ${first}'s tough answers`,
            outcomeText: `Risky glance! Heart pounded loud in my chest during the test.`,
            tone: 'bad',
            smartsDelta: 2,
            contactStatusDelta: -6,
            trustDelta: -10,
            happinessDelta: -2,
          },
          {
            id: 'own_work',
            label: 'Look back down and solve it myself honestly',
            outcomeText: `I trusted my own brain and kept ${first}'s respect intact.`,
            tone: 'good',
            smartsDelta: 3,
            contactStatusDelta: 4,
            trustDelta: 6,
          },
        ],
      };
    }

    if (a === 'cheat' || a === 'betray_friend') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: a === 'cheat' ? '😈' : '🐍',
        title: a === 'cheat' ? `Temptation Behind ${first}'s Back` : `Betraying ${first}`,
        moodLabel,
        logIntro:
          a === 'cheat'
            ? `Someone dangerously charming invited me into a secret affair behind ${person.name}'s back.`
            : `An outsider offered me fast cash to sell out ${person.name}'s trust.`,
        promptText: `If ${first} ever finds out, nothing will ever be the same.`,
        choices: [
          {
            id: 'do_it',
            label: a === 'cheat' ? 'Risk everything for the secret thrill' : 'Take the cash & betray them (+R2,500)',
            outcomeText:
              a === 'cheat'
                ? `I slipped into a reckless secret affair behind ${first}'s back.`
                : `I took R2,500 and sold out ${first}'s secret! Trust shattered.`,
            tone: 'bad',
            moneyDelta: a === 'betray_friend' ? 2500 : 0,
            special: a === 'cheat' ? 'cheat_risk' : 'betray_friend',
          },
          {
            id: 'stay_loyal',
            label: `Walk away — ${first} deserves loyalty`,
            outcomeText: `I shut temptation down fast and walked home with a clean conscience.`,
            tone: 'good',
            trustDelta: 6,
            loyaltyDelta: 8,
            happinessDelta: 4,
          },
        ],
      };
    }

    if (a === 'kid_doctor') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: '🏥',
        title: `Clinic Visit for ${first}`,
        moodLabel,
        logIntro: `I hurried ${person.name} to the clinic because they were feverish.`,
        promptText: `The nurse prepared medicine and checkup care (R500).`,
        choices: [
          {
            id: 'full_care',
            label: 'Pay for full medicine & stay by their side (-R500)',
            outcomeText: `${first}'s fever broke smoothly after proper care — fully recovered!`,
            tone: 'good',
            moneyDelta: -500,
            contactStatusDelta: 12,
            trustDelta: 10,
            happinessDelta: 8,
            special: 'kid_doctor_cure',
          },
        ],
      };
    }

    if (a === 'ask_money') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: req.category,
        actionId: a,
        targetId,
        targetName,
        emoji: '💸',
        title: `Asking ${first} for Help`,
        moodLabel,
        logIntro: `Tight on cash, I swallowed my pride and asked ${person.name} to help me out.`,
        promptText: `How do I pitch the request to ${first}?`,
        choices: [
          {
            id: 'humble_ask',
            label: 'Explain honestly & promise to pay back',
            outcomeText: `${first} respected my honesty and slipped me R300 to get through the month.`,
            tone: 'good',
            moneyDelta: 300,
            contactStatusDelta: -2,
            familiarityDelta: 4,
          },
          {
            id: 'guilt_trip',
            label: 'Pressure them hard about loyalty',
            outcomeText: `Guilt-tripping rubbed ${first} the wrong way — they kept their wallet shut.`,
            tone: 'bad',
            contactStatusDelta: -8,
            resentmentDelta: 10,
          },
        ],
      };
    }

    // Insult / Prank / Sabotage / Fight / Rumor / Party / Recruit
    const isHostile = a === 'insult' || a === 'sabotage' || a === 'fight' || a === 'rumor';
    return {
      id: `sc_${Date.now()}`,
      periodKey,
      category: req.category,
      actionId: a,
      targetId,
      targetName,
      emoji: a === 'fight' ? '🥊' : a === 'party' ? '🪩' : a === 'prank' ? '😂' : isHostile ? '🔥' : '🤝',
      title: `${a.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} — ${first}`,
      moodLabel,
      memoryContext,
      logIntro: `Things kicked off with ${person.name} (${person.relation}) during our ${a.replace(/_/g, ' ')} moment.`,
      promptText: `Everyone nearby is watching how I handle ${first} right now.`,
      choices: [
        {
          id: 'go_hard',
          label: isHostile
            ? `Go straight at ${first} with zero holding back`
            : `Go all-in & turn the moment legendary`,
          outcomeText: isHostile
            ? `Sparks flew! ${first} felt the sting deeply and won't forget this clash.`
            : `${first} loved the energy — our bond jumped forward immediately!`,
          tone: isHostile ? 'bad' : 'milestone',
          contactStatusDelta: isHostile ? -16 : 11,
          resentmentDelta: isHostile ? 16 : -4,
          affectionDelta: isHostile ? -10 : 8,
          streetCredDelta: a === 'fight' || a === 'sabotage' ? 5 : 0,
          fameDelta: a === 'prank' || a === 'party' ? 3 : 0,
          healthDelta: a === 'fight' ? -6 : 0,
          happinessDelta: isHostile ? -3 : 7,
          counterKey: a === 'fight' ? 'fightsStartedCount' : undefined,
        },
        {
          id: 'keep_light',
          label: 'Ease off & keep it playful instead',
          outcomeText: `Easing off kept things calm and saved unnecessary drama.`,
          tone: 'normal',
          contactStatusDelta: isHostile ? -2 : 5,
          happinessDelta: 3,
        },
      ],
    };
  }

  // 2. BOSS
  if (req.category === 'boss') {
    const boss = targetName;
    const isCoffee = req.actionId === 'coffee';
    return {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'boss',
      actionId: req.actionId,
      targetId,
      targetName: boss,
      emoji: '👔',
      title: `Meeting ${boss}`,
      logIntro: `I knocked on ${boss}'s office door to handle business.`,
      promptText: `${boss} looks up from spreadsheets (${host.bossMood ?? 'Strict'}). What's my play?`,
      choices: [
        {
          id: 'sharp',
          label: isCoffee
            ? `Deliver flat white & pitch a smart idea (-R65)`
            : req.actionId === 'stand_up'
            ? `Stand firm respectfully with clear facts`
            : `Impress ${boss} with sharp preparation`,
          outcomeText: `${boss} nodded slowly — I came across like someone ready for bigger moves!`,
          tone: 'good',
          moneyDelta: isCoffee ? -65 : 0,
          workPerformanceDelta: 8,
          smartsDelta: req.actionId === 'ask_help' ? 3 : 1,
          respectDelta: 4,
          bossMood: req.actionId === 'stand_up' ? 'Strict' : 'Happy',
        },
        {
          id: 'safe',
          label: 'Keep it brief & get right back to my desk',
          outcomeText: `I kept things crisp and professional before getting back to work.`,
          tone: 'normal',
          moneyDelta: isCoffee ? -65 : 0,
          workPerformanceDelta: 3,
          bossMood: 'Happy',
        },
      ],
    };
  }

  // 3. COWORKER
  if (req.category === 'coworker' && coworker) {
    return {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'coworker',
      actionId: req.actionId,
      targetId,
      targetName: coworker.name,
      emoji: req.actionId === 'ask_out' ? '💘' : '💼',
      title: `Office Moment: ${first}`,
      logIntro: `I caught ${coworker.name} (${coworker.role}) by the office kitchen.`,
      promptText: `${first} glances around before answering. How do I play this?`,
      choices: [
        {
          id: 'bold_cw',
          label:
            req.actionId === 'ask_out'
              ? `Ask ${first} out on a proper Friday date`
              : req.actionId === 'prank'
              ? `Pull the prank cleanly & laugh together`
              : `Connect warmly & build a strong office ally`,
          outcomeText:
            req.actionId === 'ask_out'
              ? `${first} blushed and said YES — office romance is officially on!`
              : `My timing landed smoothly — ${first} is solidly in my corner at work.`,
          tone: req.actionId === 'prank' ? 'normal' : 'good',
          coworkerRelDelta: req.actionId === 'prank' ? -4 : 11,
          happinessDelta: 5,
          workPerformanceDelta: req.actionId === 'gossip' ? -2 : 2,
          special: req.actionId === 'ask_out' ? 'coworker_ask_out' : undefined,
        },
        {
          id: 'casual_cw',
          label: 'Keep it friendly and chill',
          outcomeText: `We kept the energy relaxed and walked back to our desks.`,
          tone: 'normal',
          coworkerRelDelta: 4,
          happinessDelta: 2,
        },
      ],
    };
  }

  // 4. SCHOOL
  if (req.category === 'school') {
    if (req.actionId === 'study') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: 'school',
        actionId: 'study',
        targetId: 'school',
        targetName: 'Study Session',
        emoji: '📚',
        title: 'After-School Study Session',
        logIntro: `I opened my textbooks and worked on my school subjects.`,
        promptText: `How hard do I push tonight?`,
        choices: [
          {
            id: 'deep_grind',
            label: 'Master every past paper till late (+Smarts, +Grades)',
            outcomeText: `Solving tough past papers sharpened my mind fast!`,
            tone: 'good',
            smartsDelta: 6,
            schoolBonusDelta: 9,
            healthDelta: -2,
            counterKey: 'booksStudiedCount',
          },
          {
            id: 'balanced',
            label: 'Review notes calmly & rest on time',
            outcomeText: `Steady notes without burning out kept my head sharp.`,
            tone: 'good',
            smartsDelta: 4,
            schoolBonusDelta: 5,
            counterKey: 'booksStudiedCount',
          },
        ],
      };
    }

    if (req.actionId === 'nurse') {
      return {
        id: `sc_${Date.now()}`,
        periodKey,
        category: 'school',
        actionId: 'nurse',
        targetId: 'nurse',
        targetName: 'School Nurse',
        emoji: '🩺',
        title: 'School Nurse Visit',
        logIntro: `I walked into the school clinic to see the nurse.`,
        promptText: `The nurse checks my temperature and asks what hurts.`,
        choices: [
          {
            id: 'full_check',
            label: 'Get proper treatment & follow every rest instruction',
            outcomeText: `Warm care and vitamins fixed me right up!`,
            tone: 'good',
            healthDelta: 12,
            happinessDelta: 3,
            special: 'cure_sickness',
          },
          {
            id: 'quick_pill',
            label: 'Grab water, rest 20 mins & head back to class',
            outcomeText: `I felt fresher and headed straight back to class.`,
            tone: 'normal',
            healthDelta: 6,
          },
        ],
      };
    }

    // Teacher interaction
    const isInsult = req.actionId === 'teacher_insult';
    return {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'school',
      actionId: req.actionId,
      targetId,
      targetName: teacher?.name ?? 'Teacher',
      emoji: teacher?.emoji ?? '👩‍🏫',
      title: `Talking to ${teacher?.name ?? 'Teacher'}`,
      logIntro: `I stayed behind after class to speak with ${teacher?.name ?? 'my teacher'}.`,
      promptText: `${teacher?.name ?? 'The teacher'} stacks their papers and waits.`,
      choices: [
        {
          id: 'main',
          label: isInsult
            ? 'Snap back cheekily in front of everyone'
            : 'Show real respect & ask thoughtful questions',
          outcomeText: isInsult
            ? `The whole class gasped! Detention slipped right onto my desk.`
            : `${teacher?.name ?? 'My teacher'} smiled warmly and gave me extra pointers!`,
          tone: isInsult ? 'bad' : 'good',
          teacherRelDelta: isInsult ? -16 : 12,
          smartsDelta: req.actionId === 'teacher_help' ? 4 : 1,
          schoolBonusDelta: isInsult ? -5 : 5,
          happinessDelta: isInsult ? -5 : 4,
        },
        {
          id: 'quiet',
          label: 'Nod politely & carry on',
          outcomeText: `A quiet nod kept school moving smoothly.`,
          tone: 'normal',
          teacherRelDelta: 3,
        },
      ],
    };
  }

  // 5. COLLEGE / UNIVERSITY TERM
  if (req.category === 'college') {
    const isDrop = req.actionId === 'dropout';
    const isParty = req.actionId === 'party';
    const isHangout = req.actionId === 'hangout';
    const isSkip = req.actionId === 'skip';
    return {
      id: `sc_${Date.now()}`,
      periodKey,
      category: 'college',
      actionId: req.actionId,
      targetId: 'campus',
      targetName: host.collegeState?.institution ?? 'Campus',
      emoji: isDrop ? '🚪' : isParty ? '🎉' : isHangout ? '👥' : isSkip ? '😴' : '🎓',
      title: isDrop ? 'Leaving Campus?' : `Campus Term: ${req.actionId.toUpperCase()}`,
      logIntro: `Another term rolled through at ${host.collegeState?.institution ?? 'campus'}.`,
      promptText: isDrop
        ? `Are you sure you want to drop out of ${host.collegeState?.programName}?`
        : `How do I finish this campus chapter?`,
      choices: isDrop
        ? [
            {
              id: 'confirm_drop',
              label: 'Yes, pack my bags and leave campus',
              outcomeText: `I handed in my student card and walked off campus for good.`,
              tone: 'bad',
              happinessDelta: -8,
              special: 'college_dropout',
            },
            {
              id: 'stay',
              label: 'No, stay enrolled and push through',
              outcomeText: `I tore up the withdrawal form and went straight back to class!`,
              tone: 'good',
              smartsDelta: 2,
              special: 'college_step',
            },
          ]
        : [
            {
              id: 'commit',
              label: isParty
                ? 'Dance till sunrise & network with everyone'
                : isHangout
                ? 'Order pizzas & bond with classmates all night'
                : isSkip
                ? 'Sleep in & watch series all weekend'
                : 'Lock into the library & ace every assignment',
              outcomeText: isParty
                ? `Campus party was wild — stress melted away!`
                : isHangout
                ? `Bonding with classmates gave me real lifelong connections!`
                : isSkip
                ? `Caught up on sleep even if my notes fell slightly behind.`
                : `Crushed every tutorial and test on campus!`,
              tone: isSkip ? 'normal' : 'good',
              smartsDelta: isParty ? -2 : isSkip ? -1 : isHangout ? 1 : 5,
              happinessDelta: isParty ? 9 : isHangout ? 7 : isSkip ? 5 : -1,
              special: 'college_step',
              counterKey: req.actionId === 'study' ? 'booksStudiedCount' : undefined,
            },
          ],
    };
  }

  // 6. ACTIVITIES (Gym, Library, Doctor, Sangoma, Braai, PowerBall, Nightlife, Vacation, Hustle)
  const cost = requiredCost;
  const actMap: Record<
    string,
    { emoji: string; title: string; intro: string; prompt: string; c1: UniversalSceneChoice; c2: UniversalSceneChoice }
  > = {
    gym: {
      emoji: '💪',
      title: 'Virgin Active Workout',
      intro: 'I stepped onto the gym floor under bright lights with my headphones on.',
      prompt: 'Everyone is lifting heavy today. How hard do I train?',
      c1: {
        id: 'beast',
        label: 'Push an intense personal-best weights + sprints set',
        outcomeText: 'Sweat poured! My strength, looks, and confidence climbed noticeably!',
        tone: 'good',
        moneyDelta: -cost,
        healthDelta: 9,
        looksDelta: 5,
        happinessDelta: 5,
        counterKey: 'trainingCount',
      },
      c2: {
        id: 'light',
        label: 'Do a relaxed stretch & steady cardio session',
        outcomeText: 'Clean recovery workout left me energized without soreness.',
        tone: 'good',
        moneyDelta: -cost,
        healthDelta: 6,
        looksDelta: 2,
        happinessDelta: 4,
        counterKey: 'trainingCount',
      },
    },
    library: {
      emoji: '📚',
      title: 'Pretoria Library Session',
      intro: 'I found a quiet corner desk at the library surrounded by tall shelves.',
      prompt: 'Which aisle do I dive into today?',
      c1: {
        id: 'finance_law',
        label: 'Study business, law & tough technical textbooks',
        outcomeText: 'Hours flew by — I walked out noticeably sharper than I walked in!',
        tone: 'good',
        smartsDelta: 7,
        happinessDelta: 1,
        counterKey: 'booksStudiedCount',
      },
      c2: {
        id: 'stories',
        label: 'Read biographies & creative storytelling',
        outcomeText: 'Deep inspiration warmed my mind and lifted my spirits.',
        tone: 'good',
        smartsDelta: 5,
        happinessDelta: 4,
        counterKey: 'booksStudiedCount',
      },
    },
    doctor: {
      emoji: '🏥',
      title: 'Clinic Checkup',
      intro: 'I checked in at the clinic waiting room to look after my health.',
      prompt: `The doctor asks if I want the full wellness panel (${fmtR(cost)}).`,
      c1: {
        id: 'full_panel',
        label: `Take full checkup, medicine & vitamins (-${fmtR(cost)})`,
        outcomeText: 'Clean bill of health! Any lingering bug cleared right up.',
        tone: 'good',
        moneyDelta: -cost,
        healthDelta: 14,
        happinessDelta: 3,
        special: 'cure_sickness',
        counterKey: 'patientsHelpedCount',
      },
      c2: {
        id: 'basic',
        label: `Just take basic vitals (-${fmtR(cost)})`,
        outcomeText: 'Quick vitals check reassured me everything is steady.',
        tone: 'normal',
        moneyDelta: -cost,
        healthDelta: 8,
      },
    },
    sangoma: {
      emoji: '🌿',
      title: 'Visiting the Sangoma',
      intro: 'I stepped respectfully into the consultation room smelling of imphepho.',
      prompt: 'The Sangoma casts the bones and looks calmly at me.',
      c1: {
        id: 'cleansing',
        label: `Accept full herbal cleansing & ancestral guidance (-${fmtR(cost)})`,
        outcomeText: 'Deep calm washed over my chest — spiritual balance restored!',
        tone: 'milestone',
        moneyDelta: -cost,
        healthDelta: 6,
        happinessDelta: 10,
        special: 'cure_sickness',
        counterKey: 'sangomaVisitsCount',
      },
      c2: {
        id: 'bless',
        label: `Ask only for protective wisdom (-${fmtR(cost)})`,
        outcomeText: 'I left carrying grounded clarity for the months ahead.',
        tone: 'good',
        moneyDelta: -cost,
        happinessDelta: 7,
        counterKey: 'sangomaVisitsCount',
      },
    },
    braai: {
      emoji: '🔥',
      title: 'Sunday Kasi Braai',
      intro: 'Smoke curled over the backyard grid with chakalaka and laughter ready.',
      prompt: 'The tongs are in my hand!',
      c1: {
        id: 'host_all',
        label: `Grill generous platters & invite neighbours too (-${fmtR(cost)})`,
        outcomeText: 'Unbeatable vibes! Everyone left full and singing your praises.',
        tone: 'milestone',
        moneyDelta: -cost,
        happinessDelta: 12,
        respectDelta: 4,
      },
      c2: {
        id: 'chill_braai',
        label: `Keep it cozy with close crew (-${fmtR(cost)})`,
        outcomeText: 'Juicy boerewors and great music healed my stress.',
        tone: 'good',
        moneyDelta: -cost,
        happinessDelta: 9,
      },
    },
    powerball: {
      emoji: '🎟️',
      title: 'PowerBall Draw',
      intro: 'I stood at the counter filling out my lucky PowerBall numbers.',
      prompt: 'Quick Pick or birthday family numbers?',
      c1: {
        id: 'lucky_nums',
        label: `Play family lucky numbers (-${fmtR(cost)})`,
        outcomeText: 'The draw rolled tonight — win or lose, the rush was real!',
        tone: 'milestone',
        moneyRange: [-cost, 1800],
        happinessDelta: 4,
      },
      c2: {
        id: 'quick_pick',
        label: `Let the machine Quick Pick (-${fmtR(cost)})`,
        outcomeText: 'I checked my ticket right after the 9 PM draw!',
        tone: 'normal',
        moneyRange: [-cost, 1200],
        happinessDelta: 2,
      },
    },
    nightlife: {
      emoji: '🎶',
      title: 'Amapiano Nightlife',
      intro: 'Bass rattled the club floor as lasers swept over Hatfield.',
      prompt: 'VIP table energy or tearing up the dancefloor?',
      c1: {
        id: 'dance_vip',
        label: `Dance centre floor & network with big faces (-${fmtR(cost)})`,
        outcomeText: 'People noticed my confidence all night — pure Mzansi magic!',
        tone: 'milestone',
        moneyDelta: -cost,
        happinessDelta: 11,
        looksDelta: 3,
        fameDelta: 3,
        healthDelta: -2,
      },
      c2: {
        id: 'safe_night',
        label: `Enjoy two drinks & head home safely (-${fmtR(cost)})`,
        outcomeText: 'Great music and home safe before trouble started.',
        tone: 'good',
        moneyDelta: -cost,
        happinessDelta: 7,
      },
    },
    vacation: {
      emoji: '✈️',
      title: 'Camps Bay & Cape Escape',
      intro: 'Ocean breeze hit my face as Table Mountain rose above the clouds.',
      prompt: 'How do I spend this holiday?',
      c1: {
        id: 'luxury_escape',
        label: `Book boat cruise & sunset dinner (-${fmtR(cost)})`,
        outcomeText: 'Core memory unlocked — felt like royalty looking over the Atlantic!',
        tone: 'milestone',
        moneyDelta: -cost,
        happinessDelta: 18,
        looksDelta: 5,
        healthDelta: 5,
      },
      c2: {
        id: 'beach_rest',
        label: `Sleep late & walk Clifton sands (-${fmtR(cost)})`,
        outcomeText: 'Deep peaceful rest reset my whole body and soul.',
        tone: 'good',
        moneyDelta: -cost,
        happinessDelta: 14,
        healthDelta: 6,
      },
    },
    hustle: {
      emoji: '💰',
      title: 'Weekend Side Hustle',
      intro: 'I hit the streets early ready to flip stock and turn hours into cash.',
      prompt: 'Which hustle lane do I chase today?',
      c1: {
        id: 'high_volume',
        label: 'Push high-volume weekend deliveries & sales',
        outcomeText: 'Legs ached by sunset, yet cash stacked up nicely in my pocket!',
        tone: 'milestone',
        moneyRange: [450, 1250],
        smartsDelta: 3,
        healthDelta: -3,
        counterKey: 'spazaHelpedCount',
      },
      c2: {
        id: 'smart_flip',
        label: 'Pick one clean high-margin flip',
        outcomeText: 'Smart margin, low stress, clean profit in the bag.',
        tone: 'good',
        moneyRange: [280, 720],
        smartsDelta: 2,
        counterKey: 'spazaHelpedCount',
      },
    },
  };

  const spec = actMap[req.actionId] ?? actMap.hustle;
  return {
    id: `sc_${Date.now()}`,
    periodKey,
    category: req.category,
    actionId: req.actionId,
    targetId,
    targetName: spec.title,
    emoji: spec.emoji,
    title: spec.title,
    logIntro: spec.intro,
    promptText: spec.prompt,
    choices: [spec.c1, spec.c2],
  };
}

export function resolveUniversalSceneChoice<T extends UniversalHostState>(
  prev: T,
  choiceId: string
): {
  state: T;
  ok: boolean;
  msg: string;
  title: string;
  emoji: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  effects: UniversalEffectBadge[];
} {
  const scene = prev.pendingUniversalScene;
  if (!scene) {
    return { state: prev, ok: false, msg: 'No active scene.', title: 'Notice', emoji: 'ℹ️', tone: 'normal', effects: [] };
  }

  const next = structuredClone(prev);
  const choice = scene.choices.find((c) => c.id === choiceId) ?? scene.choices[0];
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const effects: UniversalEffectBadge[] = [];
  let msg = choice.outcomeText;

  // Money delta or range
  let cashChange = choice.moneyDelta ?? 0;
  if (choice.moneyRange) {
    cashChange = randInt(choice.moneyRange[0], choice.moneyRange[1]);
    if (scene.actionId === 'powerball' && Math.random() < 0.1) {
      cashChange = 8500;
      msg = 'JACKPOT MATCH!! My PowerBall numbers hit R8,500 cash!! 🎟️🤑';
    } else if (scene.actionId === 'powerball' && cashChange < 0) {
      msg = 'No winning numbers on tonight’s PowerBall ticket — next time! 🎟️';
    } else if (cashChange > 0 && scene.actionId === 'hustle') {
      msg = `Pulled off the weekend hustle cleanly and pocketed ${fmtR(cashChange)}!`;
    }
  }
  if (cashChange !== 0) {
    next.money += cashChange;
    effects.push({ label: `${cashChange > 0 ? '+' : ''}${fmtR(cashChange)}`, positive: cashChange > 0 });
  }

  if (choice.healthDelta) {
    next.stats.health = clamp(next.stats.health + choice.healthDelta);
    effects.push({ label: `Health ${choice.healthDelta > 0 ? '+' : ''}${choice.healthDelta}`, positive: choice.healthDelta > 0 });
  }
  if (choice.happinessDelta) {
    next.stats.happiness = clamp(next.stats.happiness + choice.happinessDelta);
    effects.push({ label: `Happy ${choice.happinessDelta > 0 ? '+' : ''}${choice.happinessDelta}`, positive: choice.happinessDelta > 0 });
  }
  if (choice.smartsDelta) {
    next.stats.smarts = clamp(next.stats.smarts + choice.smartsDelta);
    effects.push({ label: `Smarts ${choice.smartsDelta > 0 ? '+' : ''}${choice.smartsDelta}`, positive: choice.smartsDelta > 0 });
  }
  if (choice.looksDelta) {
    next.stats.looks = clamp(next.stats.looks + choice.looksDelta);
    effects.push({ label: `Looks ${choice.looksDelta > 0 ? '+' : ''}${choice.looksDelta}`, positive: choice.looksDelta > 0 });
  }
  if (choice.respectDelta) {
    next.reputation = clamp((next.reputation ?? 50) + choice.respectDelta);
    effects.push({ label: `Rep ${choice.respectDelta > 0 ? '+' : ''}${choice.respectDelta}`, positive: choice.respectDelta > 0 });
  }
  if (choice.streetCredDelta) {
    next.streetCred = clamp((next.streetCred ?? 10) + choice.streetCredDelta);
    effects.push({ label: `Street ${choice.streetCredDelta > 0 ? '+' : ''}${choice.streetCredDelta}`, positive: choice.streetCredDelta > 0 });
  }
  if (choice.fameDelta) {
    next.actorFame = clamp((next.actorFame ?? 0) + choice.fameDelta);
    next.musicFame = clamp((next.musicFame ?? 0) + choice.fameDelta);
    effects.push({ label: `Fame +${choice.fameDelta}`, positive: true });
  }
  if (choice.workPerformanceDelta) {
    next.workPerformance = clamp((next.workPerformance ?? 65) + choice.workPerformanceDelta);
    effects.push({ label: `Perf ${choice.workPerformanceDelta > 0 ? '+' : ''}${choice.workPerformanceDelta}%`, positive: choice.workPerformanceDelta > 0 });
  }
  if (choice.bossMood) {
    next.bossMood = choice.bossMood;
  }
  if (choice.schoolBonusDelta) {
    next.schoolBonus = Math.max(-25, Math.min(35, (next.schoolBonus ?? 0) + choice.schoolBonusDelta));
  }

  // Teacher relation updates
  if (choice.teacherRelDelta && scene.category === 'school') {
    if (scene.targetId === 'active_grade_teacher' && next.schoolProgress?.teacher) {
      next.schoolProgress.teacher.mood = choice.teacherRelDelta > 0 ? 'Happy' : 'Strict';
      if (choice.teacherRelDelta < 0) {
        next.schoolProgress.teacher.naughtyCount += 1;
        next.schoolProgress.teacher.remembersNaughty = true;
      }
    } else if (Array.isArray(next.schoolTeachers)) {
      const t = next.schoolTeachers.find((x) => x.id === scene.targetId);
      if (t) t.relation = clamp(t.relation + choice.teacherRelDelta);
    }
  }

  // Coworker relation updates
  if (choice.coworkerRelDelta && scene.category === 'coworker' && Array.isArray(next.coworkers)) {
    const idx = Number(scene.targetId);
    const cw = next.coworkers[idx];
    if (cw) {
      cw.relation = clamp(cw.relation + choice.coworkerRelDelta);
      effects.push({ label: `${cw.name.split(' ')[0]} ${choice.coworkerRelDelta > 0 ? '+' : ''}${choice.coworkerRelDelta}%`, positive: choice.coworkerRelDelta > 0 });
    }
  }

  // Contact updates + multi-axis + memory
  const person = (next.contacts ?? []).find((c) => c.id === scene.targetId);
  if (person) {
    if (choice.contactStatusDelta) {
      person.status = clamp(person.status + choice.contactStatusDelta);
      effects.push({
        label: `${person.name.split(' ')[0]} ${choice.contactStatusDelta > 0 ? '+' : ''}${choice.contactStatusDelta}%`,
        positive: choice.contactStatusDelta > 0,
      });
    }
    if (choice.trustDelta) person.trust = clamp((person.trust ?? 65) + choice.trustDelta);
    if (choice.affectionDelta) person.affection = clamp((person.affection ?? person.status) + choice.affectionDelta);
    if (choice.loyaltyDelta) person.loyalty = clamp((person.loyalty ?? 65) + choice.loyaltyDelta);
    if (choice.resentmentDelta) person.resentment = clamp((person.resentment ?? 0) + choice.resentmentDelta);
    if (choice.familiarityDelta) person.familiarity = clamp((person.familiarity ?? 50) + choice.familiarityDelta);
    if (choice.memoryTag && !choice.memoryTag.startsWith('sw_')) {
      person.memoryNote = `Age ${next.age}: ${choice.memoryTag}`;
      person.sharedMemories = [...(person.sharedMemories ?? []).slice(-7), `Age ${next.age}: ${choice.memoryTag}`];
    }
  }

  // Special transitions
  if (choice.special === 'cure_sickness') {
    next.activeSickness = null;
    next.sicknessMonthsRemaining = 0;
  } else if (choice.special === 'kid_doctor_cure' && person) {
    person.isSick = false;
  } else if (choice.special === 'ask_out_success' && person) {
    next.partner = person.name;
    person.group = 'Partner';
    person.relation = person.gender === 'Female' ? 'Girlfriend' : 'Boyfriend';
    next.partnersCount = (next.partnersCount ?? 0) + 1;
  } else if (choice.special === 'propose_confirm' && person) {
    person.isEngaged = true;
    person.group = 'Partner';
    person.relation = 'Fiancée';
    next.partner = person.name;
  } else if (choice.special === 'marry_confirm' && person) {
    person.isEngaged = false;
    person.isMarried = true;
    person.group = 'Partner';
    person.relation = person.gender === 'Female' ? 'Wife' : 'Husband';
    next.partner = person.name;
  } else if (choice.special === 'divorce_confirm' && person) {
    person.isMarried = false;
    person.isEngaged = false;
    person.group = 'Rivals';
    person.relation = 'Ex-Spouse';
    if (next.partner === person.name) next.partner = null;
  } else if (choice.special === 'break_up_confirm' && person) {
    person.group = 'Friends';
    person.relation = 'Ex';
    if (next.partner === person.name) next.partner = null;
  } else if (choice.special === 'adopt_surname' && person) {
    const parts = person.name.trim().split(/\s+/);
    const spSurname = parts[parts.length - 1];
    const myFirst = next.name.trim().split(/\s+/)[0];
    next.name = `${myFirst} ${spSurname}`;
  } else if (choice.special === 'betray_friend' && person) {
    person.trust = 0;
    person.loyalty = 0;
    person.resentment = 100;
    person.status = 5;
    person.wantsRevenge = true;
    person.revengeMeter = 75;
    person.revengeReason = 'Betrayed their trust for cash';
    next.betrayedCount = (next.betrayedCount ?? 0) + 1;
  } else if (choice.special === 'cheat_risk' && person) {
    if (Math.random() < 0.5) {
      next.cheatedCaughtCount = (next.cheatedCaughtCount ?? 0) + 1;
      person.status = clamp(person.status - 35);
      person.trust = clamp((person.trust ?? 50) - 45);
      person.resentment = clamp((person.resentment ?? 0) + 45);
      msg = `CAUGHT! ${person.name} caught me red-handed cheating and blew up! 💔`;
    } else {
      msg = `I got away with the secret affair without ${person.name} finding out... for now.`;
    }
  } else if (choice.special === 'make_love_baby_check' && person) {
    const babyChance = next.age <= 45 ? 0.45 : 0.12;
    if (Math.random() < babyChance) {
      const babyGender: 'Male' | 'Female' = Math.random() < 0.5 ? 'Male' : 'Female';
      const parts = next.name.trim().split(/\s+/);
      const surname = parts.length > 1 ? parts[parts.length - 1] : 'Dlamini';
      next.pendingBabyPrompt = {
        id: `baby_${Date.now()}`,
        partnerId: person.id,
        partnerName: person.name,
        gender: babyGender,
        race: person.race ?? 'Black',
        suggestedFirstName: babyGender === 'Male' ? 'Lethabo' : 'Amahle',
        surname,
      };
      msg = `👶 Big news! ${person.name} is expecting a baby together!`;
    }
  } else if (choice.special === 'coworker_ask_out' && scene.category === 'coworker') {
    const idx = Number(scene.targetId);
    const cw = next.coworkers?.[idx];
    if (cw) {
      next.partner = cw.name;
      next.partnersCount = (next.partnersCount ?? 0) + 1;
      next.contacts = [
        {
          id: `c_cw_${Date.now()}`,
          name: cw.name,
          relation: cw.gender === 'Female' ? 'Girlfriend' : 'Boyfriend',
          group: 'Partner',
          status: Math.max(68, cw.relation),
          gender: cw.gender,
          race: cw.race,
          ageOffset: 0,
          personality: 'Kind',
        },
        ...(next.contacts ?? []),
      ];
    }
  } else if (choice.special === 'college_step' && next.collegeState) {
    next.collegeState.clicksDone += 1;
    next.pendingCollegeLifeMenu = false;
    if (next.collegeState.clicksDone >= next.collegeState.totalClicks) {
      const program = next.collegeState.programName;
      const kind = next.collegeState.type;
      const smartsGain = kind === 'university' ? 14 : 9;
      next.stats.smarts = clamp(next.stats.smarts + smartsGain);
      next.completedHigherEd = Array.from(new Set([...(next.completedHigherEd ?? []), program]));
      if (kind === 'university') next.universityDegree = program;
      else next.collegeDiploma = program;
      next.collegeState = null;
      next.pendingCollegeGradModal = { kind, program, smartsGain };
      msg = `🎓 Graduated from ${program}! (+${smartsGain} Smarts)`;
    }
  } else if (choice.special === 'college_dropout') {
    next.collegeState = null;
    next.pendingCollegeLifeMenu = false;
  }

  // Action counter hook for storyline triggers
  if (choice.counterKey && next.actionCounters) {
    next.actionCounters[choice.counterKey] = (next.actionCounters[choice.counterKey] ?? 0) + 1;
  }

  // Post-process Scriptwriter project deals, ratings, NFVF grants, writers room & rank progression
  applyScriptwriterScenePostEffects(next as unknown as CareerTemplateHostState, choice.memoryTag);
  syncOccupationTemplateOnState(next as unknown as CareerTemplateHostState);

  next.pendingUniversalScene = null;
  next.logs.push({
    id: `log_u_res_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${msg}`,
    tone: choice.tone,
    effects: effects.length > 0 ? effects : undefined,
  });

  return {
    state: next,
    ok: true,
    msg,
    title: scene.title,
    emoji: scene.emoji,
    tone: choice.tone,
    effects,
  };
}
