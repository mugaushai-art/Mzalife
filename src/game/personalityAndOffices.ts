import { CharacterAppearance, Gender } from './types';

export type CharacterMood = 'Happy' | 'Angry' | 'Sad' | 'Neutral' | 'Stressed' | 'Calm' | 'Depressed' | 'Anxious';

export type OfficeKind = 'boss' | 'bank' | 'principal' | 'clinic' | 'police';

export interface CharacterPersonalityProfile {
  key: string;
  primaryTrait: string;
  immutableTraits: string; // 3 traits that NEVER change
  defaultMood: CharacterMood;
  signatureLine: string;
  angryLine: string;
  happyLine: string;
  sadLine: string;
  stressedLine: string;
  calmLine: string;
}

export interface NpcMoodRecord {
  mood: CharacterMood;
  angryMonthsRemaining?: number;
  memoryNote?: string;
}

export interface OfficeNpcState {
  officeId: OfficeKind;
  signTitle: string;
  signSubtitle: string;
  doorLabel: string;
  npcName: string;
  roleTitle: string;
  gender: Gender;
  age: number;
  race: 'Black' | 'Coloured' | 'White' | 'Indian' | 'Asian';
  immutableTraits: string;
  mood: CharacterMood;
  wasRudeToThem: boolean;
  lastMemory: string;
  visitCount: number;
  appearance: CharacterAppearance;
}

export function getMoodEmoji(mood?: string): string {
  switch (mood) {
    case 'Happy':
    case 'Warm':
    case 'Proud':
      return '😊';
    case 'Angry':
    case 'Furious':
      return '😡';
    case 'Sad':
      return '😢';
    case 'Stressed':
    case 'Busy':
    case 'Tired':
      return '😤';
    case 'Depressed':
      return '😞';
    case 'Anxious':
      return '😰';
    case 'Calm':
    case 'Chill':
    case 'Steady':
      return '😌';
    default:
      return '😐';
  }
}

export function normalizeCharacterMood(raw?: string): CharacterMood {
  if (!raw) return 'Neutral';
  const r = raw.toLowerCase();
  if (r === 'happy' || r === 'warm' || r === 'proud') return 'Happy';
  if (r === 'angry' || r === 'furious' || r === 'mad') return 'Angry';
  if (r === 'depressed') return 'Depressed';
  if (r === 'anxious') return 'Anxious';
  if (r === 'sad' || r === 'hurt') return 'Sad';
  if (r === 'stressed' || r === 'busy' || r === 'tired' || r === 'strict') return 'Stressed';
  if (r === 'calm' || r === 'chill' || r === 'steady') return 'Calm';
  return 'Neutral';
}

export function normalizeNpcKey(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/^(mr\.|mrs\.|ms\.|dr\.|nurse|officer)\s+/i, '')
    .replace(/[^a-z0-9]+/g, '_');
}

const CANONICAL_CHARACTERS: Record<string, CharacterPersonalityProfile> = {
  thandi: {
    key: 'thandi',
    primaryTrait: 'Feminist',
    immutableTraits: 'Feminist + Smart + Brave',
    defaultMood: 'Neutral',
    signatureLine: "No, that's not right and you know it.",
    angryLine: "Don't laugh at me. You crossed a line and I won't forget it.",
    happyLine: "Thank you for standing up with me — that's real solidarity!",
    sadLine: 'I expected you to have my back today, honestly...',
    stressedLine: 'So much nonsense going on, let us handle this properly.',
    calmLine: 'Let us stay sharp and do the right thing.',
  },
  johan: {
    key: 'johan',
    primaryTrait: 'Foolish',
    immutableTraits: 'Foolish + Funny + Risky',
    defaultMood: 'Happy',
    signatureLine: 'Aweh, watch this, it will be lekker!',
    angryLine: 'Ag man, why are you spoiling the vibe like that?!',
    happyLine: 'Yoh!! Aweh my china, that was wild and lekker!',
    sadLine: 'Eish bru... okay, maybe that stunt went a bit too far.',
    stressedLine: 'Quick quick, think fast before anyone sees us!',
    calmLine: 'Chill bru, everything is gonna be lekker.',
  },
  ayesha: {
    key: 'ayesha',
    primaryTrait: 'Kind',
    immutableTraits: 'Kind + Shy + Caring',
    defaultMood: 'Sad',
    signatureLine: "Please... can you help me? I'm scared.",
    angryLine: 'I really thought you cared... please just leave me be.',
    happyLine: 'Shukran, thank you so much! You have the kindest heart.',
    sadLine: "Please... I don't know who else to turn to right now.",
    stressedLine: 'Oh no, my hands are shaking... please stay with me.',
    calmLine: 'Thank you for listening so gently.',
  },
  sipho: {
    key: 'sipho',
    primaryTrait: 'Street Smart',
    immutableTraits: 'Street Smart + Aggressive + Loyal',
    defaultMood: 'Neutral',
    signatureLine: 'Aweh my boy, you with us or not?',
    angryLine: "You disrespected the crew. Don't test my patience.",
    happyLine: 'Sharp my guy! Real loyalty right there, nobody touches us.',
    sadLine: 'Eish... thought you were family, bru.',
    stressedLine: 'Watch your corners, heat is up on the block tonight.',
    calmLine: 'Stay ten toes down and keep your head on a swivel.',
  },
  pieter: {
    key: 'pieter',
    primaryTrait: 'Smart',
    immutableTraits: 'Smart + Shy + Nervous',
    defaultMood: 'Stressed',
    signatureLine: "Uhm... I have a plan... don't tell anyone.",
    angryLine: 'Why did you expose me?! Now everybody is looking!',
    happyLine: 'Uhm, wait — it actually worked! Thank you for trusting me!',
    sadLine: 'Oh no... I knew I should have stayed quiet...',
    stressedLine: "Uhm... keep your voice down... my heart is racing.",
    calmLine: 'Okay, deep breath... here are the exact notes.',
  },
  naledi: {
    key: 'naledi',
    primaryTrait: 'Normal',
    immutableTraits: 'Normal + Kind + Brave',
    defaultMood: 'Neutral',
    signatureLine: 'Eish, we have to do something!',
    angryLine: 'No man! How could you just walk away when people needed help?',
    happyLine: 'Yoh, we actually pulled through together! Thank you!',
    sadLine: 'Eish... my heart is so heavy today.',
    stressedLine: 'Hurry up, there is no time to hesitate!',
    calmLine: 'Step by step, we will sort this out together.',
  },
  chad: {
    key: 'chad',
    primaryTrait: 'Popular',
    immutableTraits: 'Popular + Aggressive + Cocky',
    defaultMood: 'Happy',
    signatureLine: "Come on, don't be a baby.",
    angryLine: 'Bro, are you serious right now? Watch who you embarrass!',
    happyLine: 'Aweh!! Now THAT is how a legend moves!',
    sadLine: 'Whatever man, leave me alone for a minute.',
    stressedLine: 'Everyone is watching, do not mess this up for me!',
    calmLine: 'Easy, everybody already knows my name here.',
  },
  mama: {
    key: 'mama',
    primaryTrait: 'Kind',
    immutableTraits: 'Loving + Strict + Tired',
    defaultMood: 'Neutral',
    signatureLine: 'My child, did you eat? Wash those dishes!',
    angryLine: 'How many times must I call you?! Put that phone down and clean!',
    happyLine: 'Thank you my child! Mama is so proud of you today.',
    sadLine: 'Eish... my heart is heavy, please listen to your mother.',
    stressedLine: 'Bills, groceries, and work... just help Mama with the house today.',
    calmLine: 'Come sit by the table, did you eat properly today?',
  },
  papa: {
    key: 'papa',
    primaryTrait: 'Funny',
    immutableTraits: 'Quiet + Hardworking + Funny',
    defaultMood: 'Neutral',
    signatureLine: 'Aweh, come help me fix this car.',
    angryLine: 'Hey! Lower your voice — in this yard you show respect!',
    happyLine: 'Sharp my champ! Come help me turn the wors on the braai!',
    sadLine: 'Life has been heavy today... just stay close, my child.',
    stressedLine: 'Petrol went up again... hold the torch steady on the engine!',
    calmLine: 'Slow down, hand me the 10-spanner, and tell me how school went.',
  },
  gogo: {
    key: 'gogo',
    primaryTrait: 'Smart',
    immutableTraits: 'Wise + Funny + Strict',
    defaultMood: 'Happy',
    signatureLine: "In my days, we didn't have phones!",
    angryLine: 'Hayibo! Bring me my wooden spoon right now!',
    happyLine: 'Come taste Gogo’s warm vetkoek before your siblings finish it!',
    sadLine: 'My bones are tired today, sit with Gogo and listen.',
    stressedLine: 'Switch off those lights and bring me my warm jersey!',
    calmLine: 'Remember who you are, my grandchild — respect opens every door.',
  },
  little_brother: {
    key: 'little_brother',
    primaryTrait: 'Funny',
    immutableTraits: 'Annoying + Funny',
    defaultMood: 'Happy',
    signatureLine: 'Hehe, I borrowed your charger — come catch me!',
    angryLine: 'MAMA!! Look! They took my chips!',
    happyLine: 'Aweh!! Let us play soccer outside right now!',
    sadLine: 'Wait... why are you actually shouting at me?',
    stressedLine: 'Hide my shoes! Big Sister is coming to snitch!',
    calmLine: 'Pssst... share one slice of kota with me?',
  },
  big_sister: {
    key: 'big_sister',
    primaryTrait: 'Strict',
    immutableTraits: 'Bossy + Protective',
    defaultMood: 'Neutral',
    signatureLine: 'Finish your chores before I tell Mama everything you did!',
    angryLine: 'You think you are grown?! Wait until Mama gets home!',
    happyLine: 'Clean work! Nobody messes with my sibling while I am around.',
    sadLine: 'Don’t do stupid things out there, I only shout because I care.',
    stressedLine: 'Why am I always the one watching over this whole house?!',
    calmLine: 'Stay sharp out there and text me when you get home.',
  },
  cousin: {
    key: 'cousin',
    primaryTrait: 'Street Smart',
    immutableTraits: 'Cool + Street Smart',
    defaultMood: 'Happy',
    signatureLine: 'Aweh cuz, groove tonight — put on your cleanest kicks!',
    angryLine: 'Yo cuz, why did you gossip about my business?!',
    happyLine: 'Yoh cuz! Our crew is looking crisp tonight — aweh!',
    sadLine: 'Eish cuz... thought we rode together no matter what.',
    stressedLine: 'Keep it lowkey — Auntie is checking the gate!',
    calmLine: 'Listen to me cuz, keep your sneakers clean and your eyes open.',
  },
};

const TRAIT_BUNDLES: Record<string, { traits: string; quote: string }> = {
  Feminist: {
    traits: 'Feminist + Smart + Brave',
    quote: "No, that's not right and you know it.",
  },
  Smart: {
    traits: 'Smart + Calm + Focused',
    quote: 'Wait — let us look at the facts before rushing in.',
  },
  Foolish: {
    traits: 'Foolish + Funny + Risky',
    quote: 'Aweh, watch this, it will be lekker!',
  },
  Kind: {
    traits: 'Kind + Helpful + Caring',
    quote: 'Are you okay? Let me see how I can help you.',
  },
  Aggressive: {
    traits: 'Aggressive + Loud + Fearless',
    quote: 'Say that again to my face and see what happens.',
  },
  Shy: {
    traits: 'Shy + Gentle + Observant',
    quote: 'Uhm... sorry to bother you... can we talk quietly?',
  },
  Popular: {
    traits: 'Popular + Cocky + Outgoing',
    quote: "Come on, don't be soft — everybody's watching!",
  },
  Funny: {
    traits: 'Funny + Laid-Back + Witty',
    quote: 'Relax chommie, life in Mzansi is too short to stress!',
  },
  Religious: {
    traits: 'Religious + Kind + Patient',
    quote: 'Stay blessed and walk with humility today.',
  },
  'Street Smart': {
    traits: 'Street Smart + Alert + Loyal',
    quote: 'Keep your eyes open and count your change twice.',
  },
  Greedy: {
    traits: 'Greedy + Strict + Impatient',
    quote: 'Time is money — what is in it for me?',
  },
  Strict: {
    traits: 'Strict + Fair + Disciplined',
    quote: 'Rules exist for a reason. Stand straight.',
  },
  Calm: {
    traits: 'Calm + Smart + Steady',
    quote: 'Take a seat and let us handle this step by step.',
  },
  Rude: {
    traits: 'Rude + Impatient + Blunt',
    quote: 'Move along, I have better things to do.',
  },
  Helpful: {
    traits: 'Helpful + Kind + Attentive',
    quote: 'Shame, tell me what you need and we will sort it out.',
  },
  Normal: {
    traits: 'Normal + Kind + Loyal',
    quote: 'Eish, let us figure this out together.',
  },
};

export function resolveCharacterProfile(
  name: string,
  primaryPersonality: string
): CharacterPersonalityProfile {
  const norm = normalizeNpcKey(name);
  if (norm === 'mama' || norm.startsWith('mama_')) return CANONICAL_CHARACTERS.mama;
  if (norm === 'papa' || norm.startsWith('papa_')) return CANONICAL_CHARACTERS.papa;
  if (norm === 'gogo' || norm.startsWith('gogo_')) return CANONICAL_CHARACTERS.gogo;
  if (norm.includes('little_brother')) return CANONICAL_CHARACTERS.little_brother;
  if (norm.includes('big_sister')) return CANONICAL_CHARACTERS.big_sister;
  if (norm === 'cousin' || norm.startsWith('cousin_')) return CANONICAL_CHARACTERS.cousin;

  const first = norm.split('_')[0];
  const canonical = CANONICAL_CHARACTERS[first];
  if (canonical) return canonical;

  const bundle = TRAIT_BUNDLES[primaryPersonality] ?? TRAIT_BUNDLES.Normal;
  return {
    key: normalizeNpcKey(name),
    primaryTrait: primaryPersonality || 'Normal',
    immutableTraits: bundle.traits,
    defaultMood: primaryPersonality === 'Aggressive' ? 'Stressed' : primaryPersonality === 'Shy' ? 'Calm' : 'Neutral',
    signatureLine: bundle.quote,
    angryLine: `I'm not in the mood right now. Speak respectfully.`,
    happyLine: `Lekker! Good to see you today!`,
    sadLine: `Eish, today has been really rough...`,
    stressedLine: `Too much pressure right now — make it quick please.`,
    calmLine: bundle.quote,
  };
}

export function getCharacterVoiceLine(
  name: string,
  primaryPersonality: string,
  mood: CharacterMood
): string {
  const profile = resolveCharacterProfile(name, primaryPersonality);
  switch (mood) {
    case 'Angry':
      return profile.angryLine;
    case 'Happy':
      return profile.happyLine;
    case 'Sad':
      return profile.sadLine;
    case 'Stressed':
      return profile.stressedLine;
    case 'Calm':
      return profile.calmLine;
    default:
      return profile.signatureLine;
  }
}

export function createInitialOfficeStates(schoolTroublePending = false): Record<OfficeKind, OfficeNpcState> {
  return {
    boss: {
      officeId: 'boss',
      signTitle: 'BOSS OFFICE',
      signSubtitle: 'Executive Management · Closed Door',
      doorLabel: 'Enter Boss Office',
      npcName: 'Mr. Van Wyk',
      roleTitle: 'Boss',
      gender: 'Male',
      age: 48,
      race: 'White',
      immutableTraits: 'Strict + Greedy + Impatient',
      mood: 'Stressed',
      wasRudeToThem: false,
      lastMemory: 'Focused on deadlines and quarterly profit.',
      visitCount: 0,
      appearance: {
        skinTone: '#F1C27D',
        hairColor: '#442C1D',
        hairStyle: 'short',
        hasGlasses: true,
      },
    },
    bank: {
      officeId: 'bank',
      signTitle: 'BANK OFFICE',
      signSubtitle: 'Mzansi National Bank · Branch Manager',
      doorLabel: 'Enter Bank Office',
      npcName: 'Mrs. Naidoo',
      roleTitle: 'Bank Manager',
      gender: 'Female',
      age: 44,
      race: 'Indian',
      immutableTraits: 'Calm + Smart + Strict',
      mood: 'Neutral',
      wasRudeToThem: false,
      lastMemory: 'Reviews every credit score and bank balance carefully.',
      visitCount: 0,
      appearance: {
        skinTone: '#9C6644',
        hairColor: '#1C1917',
        hairStyle: 'bob',
        hasGlasses: true,
      },
    },
    principal: {
      officeId: 'principal',
      signTitle: "PRINCIPAL'S OFFICE",
      signSubtitle: 'School Administration · Discipline & Records',
      doorLabel: "Enter Principal's Office",
      npcName: 'Mr. Dlamini',
      roleTitle: 'Principal',
      gender: 'Male',
      age: 52,
      race: 'Black',
      immutableTraits: 'Strict + Fair + Loud',
      mood: schoolTroublePending ? 'Angry' : 'Neutral',
      wasRudeToThem: false,
      lastMemory: schoolTroublePending
        ? 'Called you in over school misconduct!'
        : 'Keeps strict discipline across the school.',
      visitCount: 0,
      appearance: {
        skinTone: '#5C3824',
        hairColor: '#1C1917',
        hairStyle: 'short',
        hasGlasses: true,
      },
    },
    clinic: {
      officeId: 'clinic',
      signTitle: 'CLINIC / HOSPITAL OFFICE',
      signSubtitle: 'Community Care · Consultation Room 2',
      doorLabel: 'Enter Clinic Office',
      npcName: 'Nurse Zanele',
      roleTitle: 'Clinic Nurse',
      gender: 'Female',
      age: 37,
      race: 'Black',
      immutableTraits: 'Kind + Helpful + Busy',
      mood: 'Calm',
      wasRudeToThem: false,
      lastMemory: 'Always ready with bandages, scripts, and warm advice.',
      visitCount: 0,
      appearance: {
        skinTone: '#6D422B',
        hairColor: '#1C1917',
        hairStyle: 'braids',
        hasGlasses: false,
      },
    },
    police: {
      officeId: 'police',
      signTitle: 'POLICE STATION OFFICE',
      signSubtitle: 'SAPS Charge Desk · Case & Fine Office',
      doorLabel: 'Enter Police Station Office',
      npcName: 'Officer Petersen',
      roleTitle: 'SAPS Officer',
      gender: 'Male',
      age: 41,
      race: 'Coloured',
      immutableTraits: 'Serious + Strict + Tired',
      mood: 'Stressed',
      wasRudeToThem: false,
      lastMemory: 'Long shift at the SAPS charge office.',
      visitCount: 0,
      appearance: {
        skinTone: '#B57C52',
        hairColor: '#1C1917',
        hairStyle: 'fade',
        hasGlasses: false,
      },
    },
  };
}

export function getOfficeGreeting(office: OfficeNpcState, ctx: {
  inTrouble?: boolean;
  bankDebt?: number;
  wantedStars?: number;
  activeSickness?: string | null;
}): string {
  if (office.officeId === 'boss') {
    if (office.mood === 'Angry') {
      return `"Don't waste my oxygen! I'm still furious from our last talk. What do you want?!"`;
    }
    if (office.mood === 'Happy') {
      return `"Come in, quickly. You've been solid lately — what do you need?"`;
    }
    return `"What do you want? I have 2 minutes. Make it quick."`;
  }
  if (office.officeId === 'bank') {
    if (office.wasRudeToThem || office.mood === 'Angry') {
      return `"I remember how rude you were on your last visit. Keep your tone respectful or security will escort you out."`;
    }
    if ((ctx.bankDebt ?? 0) > 0) {
      return `"Good day. My ledger shows you still owe R${(ctx.bankDebt ?? 0).toLocaleString('en-ZA')} on your loan. How can we settle it today?"`;
    }
    if (office.mood === 'Happy') {
      return `"Good day! Always a pleasure seeing a reliable client. Please sit."`;
    }
    return `"Good day. How can the bank help you today? Please sit."`;
  }
  if (office.officeId === 'principal') {
    if (ctx.inTrouble || office.mood === 'Angry') {
      return `"Sit down! Do you know why you are here?!"`;
    }
    if (office.mood === 'Happy') {
      return `"Come in, learner. Glad to see good conduct in my school. How can I help?"`;
    }
    return `"Sit up straight! State why you came to the Principal's Office."`;
  }
  if (office.officeId === 'clinic') {
    if (office.wasRudeToThem || office.mood === 'Angry') {
      return `"Please speak kindly to medical staff. Now tell me what hurts so I can help."`;
    }
    if (ctx.activeSickness) {
      return `"Shame, my child, you look unwell with ${ctx.activeSickness}! Sit right here, let me help you."`;
    }
    return `"Shame, my child, what happened? Let me help you."`;
  }
  // police
  if (office.wasRudeToThem || office.mood === 'Angry') {
    return `"Mind your manners at this SAPS charge desk, citizen. State your business clearly."`;
  }
  if ((ctx.wantedStars ?? 0) > 0) {
    return `"Hold it right there! Your ID just flagged ${ctx.wantedStars} active SAPS warrant star(s). Talk fast."`;
  }
  return `"State your full name and what brings you to the Police Station Office. Keep it brief."`;
}

export interface OfficeGateSimInput {
  age: number;
  job?: { id?: string; title?: string } | null;
  schoolDroppedOut?: boolean;
  matricTier?: string;
  isStudying?: boolean;
  enrolledSchool?: string | null;
  collegeState?: unknown | null;
  universityDegree?: string | null;
  collegeDiploma?: string | null;
  schoolProgress?: { currentGrade?: number } | null;
}

export interface VisibleActivityOffice {
  key: string;
  id: OfficeKind;
  emoji: string;
  title: string;
  sub: string;
}

/**
 * Pure visibility gating for the 5 offices in Activities > Visit an Office.
 * Does not delete offices or change any office dialogue, actions, prices, or stats.
 */
export function getVisibleActivityOffices(sim: OfficeGateSimInput): VisibleActivityOffice[] {
  const isInHigherEd = Boolean((sim.isStudying && sim.enrolledSchool) || sim.collegeState);
  const finishedMatric =
    (sim.matricTier != null && sim.matricTier !== 'NONE') ||
    (sim.schoolProgress?.currentGrade != null && sim.schoolProgress.currentGrade >= 13) ||
    Boolean(sim.universityDegree) ||
    Boolean(sim.collegeDiploma);

  const isEnrolledInBasicSchool =
    sim.age >= 6 &&
    sim.age <= 18 &&
    !sim.schoolDroppedOut &&
    !finishedMatric &&
    !isInHigherEd;

  const hasJob = Boolean(sim.job);
  const rows: VisibleActivityOffice[] = [];

  // 2. Boss Office — ONLY if player currently has a job AND is not a school kid
  if (hasJob && !isEnrolledInBasicSchool) {
    rows.push({
      key: 'office_boss',
      id: 'boss',
      emoji: '💼',
      title: 'Enter Boss Office',
      sub: 'Mr. Van Wyk · Raises & Promotions',
    });
  }

  // 3. Bank Office — Age 16+ only
  if (sim.age >= 16) {
    rows.push({
      key: 'office_bank',
      id: 'bank',
      emoji: '🏦',
      title: 'Enter Bank Office',
      sub: 'Mrs. Naidoo · Loans & Savings',
    });
  }

  // 1. Principal's Office (Age 6-18 & currently enrolled in primary/high school)
  //    Replaced by Dean's Office / Lecturer Office while in university/college.
  if (isInHigherEd) {
    rows.push({
      key: 'office_dean',
      id: 'principal',
      emoji: '🎓',
      title: "Enter Dean's Office / Lecturer Office",
      sub: 'Campus Administration · Academic Matters',
    });
  } else if (isEnrolledInBasicSchool) {
    rows.push({
      key: 'office_principal',
      id: 'principal',
      emoji: '🏫',
      title: "Enter Principal's Office",
      sub: 'Mr. Dlamini · School Matters',
    });
  }

  // 4. Clinic Office — All ages
  rows.push({
    key: 'office_clinic',
    id: 'clinic',
    emoji: '🏥',
    title: 'Enter Clinic Office',
    sub: 'Nurse Zanele · Treatment & Meds',
  });

  // 5. Police Station Office — Age 12+ only
  if (sim.age >= 12) {
    rows.push({
      key: 'office_police',
      id: 'police',
      emoji: '🚓',
      title: 'Enter Police Station Office',
      sub: 'Officer Petersen · Fines & Reports',
    });
  }

  return rows;
}

