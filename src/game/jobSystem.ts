import { ExpandedJobDef } from './coursesAndJobs';
import { Gender } from './types';

export type BossPersonality = 'Nice' | 'Strict' | 'Evil' | 'Flirty';

export interface InterviewBoss {
  name: string;
  personality: BossPersonality;
  emoji: string;
  race: 'Black' | 'Coloured' | 'White' | 'Indian' | 'Asian';
  gender: Gender;
  introLine: string;
}

export interface InterviewAnswerOption {
  id: string;
  tag: 'Confident' | 'Honest' | 'Funny' | 'Rude' | 'Nervous' | 'Charming';
  text: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  options: InterviewAnswerOption[];
}

export interface TrialStageStep {
  id: string;
  title: string;
  prompt: string;
  options: {
    id: string;
    label: string;
    scoreDelta: number; // +1 pass point, 0 neutral/miss, -1 fail
    reaction: string;
  }[];
}

export interface JobTrialSession {
  mode: 'INTERVIEW' | 'AUDITION' | 'DANGEROUS_TEST';
  job: ExpandedJobDef;
  boss: InterviewBoss;
  likeScore: number; // 0-100 (❤️ Likes You / 💔 Hates You)
  score: number; // 0-3
  stepIndex: number; // 0, 1, 2 -> 3 means finished
  questions: InterviewQuestion[];
  trialSteps: TrialStageStep[];
  lastReaction: string | null;
  history: string[];
}

export interface RandomWorkEventDef {
  id: string;
  title: string;
  emoji: string;
  description: string;
  choices: {
    id: string;
    label: string;
    outcomeText: string;
    tone: 'good' | 'bad' | 'normal' | 'milestone';
    moneyDelta?: number;
    happinessDelta?: number;
    healthDelta?: number;
    performanceDelta?: number;
    bossMood?: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
    reputationDelta?: number;
  }[];
}

const INTERVIEW_BOSSES: Omit<InterviewBoss, 'introLine'>[] = [
  { name: 'Mr. Naidoo', personality: 'Strict', emoji: '😐', race: 'Indian', gender: 'Male' },
  { name: 'Mrs. Khumalo', personality: 'Nice', emoji: '😊', race: 'Black', gender: 'Female' },
  { name: 'Mr. van der Merwe', personality: 'Evil', emoji: '😈', race: 'White', gender: 'Male' },
  { name: 'Ms. Chantelle', personality: 'Flirty', emoji: '😍', race: 'Coloured', gender: 'Female' },
  { name: 'Mr. Sithole', personality: 'Nice', emoji: '😊', race: 'Black', gender: 'Male' },
  { name: 'Mrs. Patel', personality: 'Strict', emoji: '😐', race: 'Indian', gender: 'Female' },
  { name: 'Mr. Kruger', personality: 'Evil', emoji: '😈', race: 'White', gender: 'Male' },
  { name: 'Coach Benni', personality: 'Flirty', emoji: '😍', race: 'Coloured', gender: 'Male' },
];

export const INTERVIEW_QUESTION_POOL: InterviewQuestion[] = [
  {
    id: 'q_hire',
    question: 'Why should I hire YOU over 40 other applicants outside?',
    options: [
      { id: 'conf', tag: 'Confident', text: 'I learn fast, show up early, and deliver results under pressure.' },
      { id: 'hon', tag: 'Honest', text: 'I really need this opportunity and will work hard every day.' },
      { id: 'fun', tag: 'Funny', text: 'Because my mom said I have to move out if I stay broke!' },
      { id: 'nerv', tag: 'Nervous', text: 'Uhm... I don’t know... maybe just give me a small try?' },
    ],
  },
  {
    id: 'q_5years',
    question: 'Where do you see yourself in 5 years?',
    options: [
      { id: 'conf', tag: 'Confident', text: 'Leading a top team right here after mastering this role.' },
      { id: 'hon', tag: 'Honest', text: 'Financially stable, skilled, and helping my family back home.' },
      { id: 'rude', tag: 'Rude', text: 'Definitely sitting in your office chair taking your salary.' },
      { id: 'nerv', tag: 'Nervous', text: 'Hopefully still alive... I haven’t planned next Friday yet.' },
    ],
  },
  {
    id: 'q_weakness',
    question: 'What is your biggest weakness?',
    options: [
      { id: 'conf', tag: 'Confident', text: 'I get restless when things move slow, so I automate tasks.' },
      { id: 'hon', tag: 'Honest', text: 'Sometimes I double-check details too much, though I’m improving.' },
      { id: 'fun', tag: 'Funny', text: 'KFC wings on payday Friday—nothing else stops me!' },
      { id: 'rude', tag: 'Rude', text: 'I hate waking up before 10am and annoying managers.' },
    ],
  },
  {
    id: 'q_noexp',
    question: 'Look at this CV... you barely have experience. Why bother?',
    options: [
      { id: 'conf', tag: 'Confident', text: 'No bad habits to unlearn—train me once and I’ll outwork veterans.' },
      { id: 'charm', tag: 'Charming', text: 'Everyone starts somewhere—with a mentor like you, I’ll shine fast.' },
      { id: 'rude', tag: 'Rude', text: 'How am I supposed to get experience if bosses like you reject me?' },
      { id: 'nerv', tag: 'Nervous', text: 'Sorry... I can leave if you want...' },
    ],
  },
  {
    id: 'q_customer',
    question: 'If an angry customer screams in your face, what do you do?',
    options: [
      { id: 'conf', tag: 'Confident', text: 'Stay calm, lower my voice, solve their issue, and protect the brand.' },
      { id: 'hon', tag: 'Honest', text: 'Listen respectfully first, then call a supervisor if they cross lines.' },
      { id: 'rude', tag: 'Rude', text: 'Clap straight back twice as loud—nobody disrespects me.' },
      { id: 'fun', tag: 'Funny', text: 'Offer them a cold drink and blame load shedding!' },
    ],
  },
  {
    id: 'q_weekends',
    question: 'Will you work public holidays and busy weekends?',
    options: [
      { id: 'hon', tag: 'Honest', text: 'Yes, whenever scheduled—I’m dependable.' },
      { id: 'conf', tag: 'Confident', text: 'Absolutely. Double shifts don’t scare me.' },
      { id: 'rude', tag: 'Rude', text: 'Weekends are strictly for grooves, forget it.' },
      { id: 'nerv', tag: 'Nervous', text: 'Maybe once a month... if taxis are running?' },
    ],
  },
  {
    id: 'q_salary',
    question: 'What salary are you expecting right now?',
    options: [
      { id: 'conf', tag: 'Confident', text: 'Fair market rate matched to my performance and growth.' },
      { id: 'charm', tag: 'Charming', text: 'Whatever you think a top performer sitting here deserves.' },
      { id: 'rude', tag: 'Rude', text: 'Double what you posted, costs are crazy.' },
      { id: 'nerv', tag: 'Nervous', text: 'Anything... even R500 is okay...' },
    ],
  },
];

function scoreInterviewAnswer(
  boss: InterviewBoss,
  tag: InterviewAnswerOption['tag'],
  playerLooks: number
): { scorePoint: number; likeDelta: number; reaction: string } {
  if (tag === 'Rude') {
    if (boss.personality === 'Evil') {
      return {
        scorePoint: 0,
        likeDelta: -10,
        reaction: `${boss.name} smirked coldly: "Feisty, but watch your tone in my room."`,
      };
    }
    return {
      scorePoint: 0,
      likeDelta: -25,
      reaction: `${boss.name} frowned hard: "Way too disrespectful. Bad attitude."`,
    };
  }

  if (tag === 'Nervous') {
    if (boss.personality === 'Nice') {
      return {
        scorePoint: 0,
        likeDelta: -4,
        reaction: `${boss.name} smiled gently: "Relax, take a breath—you seem a bit shaky."`,
      };
    }
    return {
      scorePoint: 0,
      likeDelta: -20,
      reaction: `${boss.name} rolled eyes: "Too nervous! This place will eat you alive."`,
    };
  }

  if (boss.personality === 'Nice') {
    if (tag === 'Honest' || tag === 'Confident' || tag === 'Funny' || tag === 'Charming') {
      return {
        scorePoint: 1,
        likeDelta: 18,
        reaction: `${boss.name} smiled warmly: "Love that spirit! Great answer."`,
      };
    }
  }

  if (boss.personality === 'Strict') {
    if (tag === 'Confident' || tag === 'Honest') {
      return {
        scorePoint: 1,
        likeDelta: 18,
        reaction: `${boss.name} nodded approvingly: "Sharp, disciplined answer."`,
      };
    }
    return {
      scorePoint: 0,
      likeDelta: -14,
      reaction: `${boss.name} tapped his pen sharply: "Stop joking around, be serious!"`,
    };
  }

  if (boss.personality === 'Evil') {
    if (tag === 'Confident') {
      return {
        scorePoint: 1,
        likeDelta: 20,
        reaction: `${boss.name} raised an eyebrow impressed: "Finally, someone with backbone!"`,
      };
    }
    if (tag === 'Charming') {
      return {
        scorePoint: 1,
        likeDelta: 12,
        reaction: `${boss.name} chuckled darkly: "Smooth talker. Let’s see if you back it up."`,
      };
    }
    return {
      scorePoint: 0,
      likeDelta: -18,
      reaction: `${boss.name} scoffed loudly: "Weak, generic answer. Try harder."`,
    };
  }

  // Flirty boss
  if (tag === 'Charming' || tag === 'Confident' || (tag === 'Funny' && playerLooks >= 60)) {
    return {
      scorePoint: 1,
      likeDelta: playerLooks >= 65 ? 24 : 16,
      reaction: `${boss.name} smiled biting their lip: "Ooh, confident energy—I like that!"`,
    };
  }

  return {
    scorePoint: tag === 'Honest' ? 1 : 0,
    likeDelta: tag === 'Honest' ? 8 : -8,
    reaction: `${boss.name} shrugged: "Hmm, safe answer... spice it up a little."`,
  };
}

function buildSpecialTrialSteps(job: ExpandedJobDef): TrialStageStep[] {
  const isSport = job.sector === 'Sport';
  const isMusic = job.sector === 'Music';
  if (isSport) {
    return [
      {
        id: 'sp_1',
        title: 'Trial Match — 1st Half Sprint',
        prompt: 'Coach blows the whistle! Defender closes you down on the touchline.',
        options: [
          { id: 'skill', label: 'Nutmeg & whip crisp cross in ⚽', scoreDelta: 1, reaction: 'Assist!! Head scout yelled "SIGN HIM NOW!"' },
          { id: 'safe', label: 'Simple square pass backward 👍', scoreDelta: 1, reaction: 'Clean smart football (+1).' },
          { id: 'hog', label: 'Try wild 35-yard hero shot 💥', scoreDelta: 0, reaction: 'Sailed over the fence — teammates groaned!' },
        ],
      },
      {
        id: 'sp_2',
        title: 'Trial Match — 70th Min Tackles',
        prompt: 'Your legs burn and the rival striker breaks through on goal!',
        options: [
          { id: 'track', label: 'Full sprint recovery tackle 🏃', scoreDelta: 1, reaction: 'Monster heart! Whole touchline clapped!' },
          { id: 'foul', label: 'Hack him down late 🚨', scoreDelta: 0, reaction: 'Yellow card & coach shook his head.' },
          { id: 'jog', label: 'Jog back conserving energy 😮‍💨', scoreDelta: 0, reaction: 'Striker scored easy goal — bad look!' },
        ],
      },
      {
        id: 'sp_3',
        title: 'Trial Match — Last Minute Chance',
        prompt: 'Ball drops to your foot 14 yards out — Scouts standing silently!',
        options: [
          { id: 'finesse', label: 'Curl calmly into bottom corner 🎯', scoreDelta: 1, reaction: 'GOAL!! Scouts jumped out their chairs!' },
          { id: 'pass', label: 'Slip open striker for tap-in 🤝', scoreDelta: 1, reaction: 'Clinical team vision — scouts loved your IQ!' },
          { id: 'sky', label: 'Smash eyes closed full power 😬', scoreDelta: 0, reaction: 'Hit the corner flag!' },
        ],
      },
    ];
  }

  const shuffleOpts = <T,>(arr: T[]): T[] => {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  if (isMusic) {
    return [
      {
        id: 'mu_1',
        title: 'Mic Check — Beat Drop',
        prompt: 'Studio engineer drops a heavy 112bpm Amapiano log-drum beat! Your turn on mic.',
        options: shuffleOpts([
          { id: 'flow', label: 'Ride the pocket with a catchy hook 🎤', scoreDelta: 1, reaction: 'Producer hit rewind smiling: "HEAT!!"' },
          { id: 'freestyle', label: 'Spit tight multilingual bars on the snare 🔥', scoreDelta: 1, reaction: 'Whole booth went crazy bobbing heads!' },
          { id: 'offbeat', label: 'Rush off-beat screaming ad-libs 😬', scoreDelta: 0, reaction: 'Engineer paused beat awkwardly.' },
        ]),
      },
      {
        id: 'mu_2',
        title: 'Rap / Vocal Clash',
        prompt: 'Rival booth artist steps up challenging your stage energy live!',
        options: shuffleOpts([
          { id: 'crowd', label: 'Get room clapping & nail the harmony 🎶', scoreDelta: 1, reaction: 'Electric presence! Label A&R smiled!' },
          { id: 'clap', label: 'Drop a sharp punchline shutting them down 😎', scoreDelta: 1, reaction: 'Destroyed the clash cleanly!' },
          { id: 'choke', label: 'Forget chorus halfway through 😶', scoreDelta: 0, reaction: 'Silence in the studio — rough recovery.' },
        ]),
      },
      {
        id: 'mu_3',
        title: 'Final Hook Recording',
        prompt: 'A&R exec says: "Give me one viral chorus SA dances to tonight!"',
        options: shuffleOpts([
          { id: 'banger', label: 'Deliver pure soulful Mzansi groove ✨', scoreDelta: 1, reaction: 'Instant TikTok anthem locked in!' },
          { id: 'safe', label: 'Keep it understated with quiet humming', scoreDelta: 0, reaction: 'Exec wanted more spark on the drop.' },
          { id: 'auto', label: 'Mumble lazily barely awake 😴', scoreDelta: 0, reaction: 'Exec sighed checking his watch.' },
        ]),
      },
    ];
  }

  // Entertainment (Actor / Model / Presenter) — rotating 3-choice shuffled scenes
  const actingStep1Pool: TrialStageStep[] = [
    {
      id: 'en_1a',
      title: 'Audition Scene 1 — Remember the Line',
      prompt: 'Script cue: "My father built this house with bare hands — you won’t sell it!" Deliver it off-book.',
      options: shuffleOpts([
        { id: 'exact', label: 'Hold steady eyes & deliver exact emotional line 🎭', scoreDelta: 1, reaction: 'Casting director whispered: "Chills!"' },
        { id: 'improv', label: 'Forget half & swap words aggressively', scoreDelta: 0, reaction: 'Writer frowned: "Not my script."' },
        { id: 'flat', label: 'Read stiffly straight off paper 📄', scoreDelta: 0, reaction: 'Director muttered: "Too wooden..."' },
      ]),
    },
    {
      id: 'en_1b',
      title: 'Audition Scene 1 — Emotional Entrance',
      prompt: 'Lights dim on set: "Walk in right after hearing the hospital call — zero words yet."',
      options: shuffleOpts([
        { id: 'subtle', label: 'Slow exhale, trembling hands, quiet disbelief 💔', scoreDelta: 1, reaction: 'Room went dead silent — pure screen truth!' },
        { id: 'pose', label: 'Strike a smiling runway pose to camera', scoreDelta: 0, reaction: 'Director blinked: "Wrong show, friend."' },
        { id: 'overact', label: 'Drop dramatically screaming at the ceiling', scoreDelta: 0, reaction: 'Casting panel held back chuckles.' },
      ]),
    },
  ];
  const actingStep2Pool: TrialStageStep[] = [
    {
      id: 'en_2a',
      title: 'Audition Scene 2 — Improv Twist',
      prompt: 'Co-reader suddenly slams the table shouting "You betrayed the family!"',
      options: shuffleOpts([
        { id: 'react', label: 'Hold composure, voice cracking with truth 😭', scoreDelta: 1, reaction: 'Whole panel clapped spontaneously!' },
        { id: 'freeze', label: 'Blink looking at director confused 😕', scoreDelta: 0, reaction: 'Lost the scene rhythm completely.' },
        { id: 'laugh', label: 'Start giggling breaking character', scoreDelta: 0, reaction: 'Director checked the next audition sheet.' },
      ]),
    },
    {
      id: 'en_2b',
      title: 'Audition Scene 2 — Load Shedding Pivot',
      prompt: 'Set lights cut out mid-take leaving only one candlelit phone torch!',
      options: shuffleOpts([
        { id: 'use_it', label: 'Whisper your monologue straight into the candle glow 🕯️', scoreDelta: 1, reaction: 'Producer yelled: "SAVE THAT FOOTAGE!"' },
        { id: 'stop', label: 'Drop character complaining about Eskom', scoreDelta: 0, reaction: 'Killed the best moment in the room.' },
        { id: 'walk', label: 'Wander off looking for your charger', scoreDelta: 0, reaction: 'Casting marked you unprepared.' },
      ]),
    },
  ];
  const actingStep3Pool: TrialStageStep[] = [
    {
      id: 'en_3a',
      title: 'Audition Scene 3 — Close-Up Finale',
      prompt: 'Camera zooms tight onto your face for the final dramatic silence.',
      options: shuffleOpts([
        { id: 'nail', label: 'Subtle smirk & single held breath 🌟', scoreDelta: 1, reaction: 'SAFTA-level screen presence!' },
        { id: 'wink', label: 'Wink jokingly breaking character 😉', scoreDelta: 0, reaction: 'Director pinched the bridge of her nose.' },
        { id: 'lookaway', label: 'Glance nervously straight at the boom mic', scoreDelta: 0, reaction: 'Broke the camera illusion.' },
      ]),
    },
    {
      id: 'en_3b',
      title: 'Audition Scene 3 — Director Tone Shift',
      prompt: 'Director says: "Same final line — this time make it sound dangerous, not sad."',
      options: shuffleOpts([
        { id: 'pivot', label: 'Drop pitch coldly with a slow quiet stare ❄️', scoreDelta: 1, reaction: '"OH! That switch gave us goosebumps!"' },
        { id: 'repeat', label: 'Repeat the exact same crying tone again', scoreDelta: 0, reaction: 'Director sighed: "Need more range."' },
        { id: 'shout', label: 'Shout blindly louder hoping it works', scoreDelta: 0, reaction: 'Too loud for close-up camera.' },
      ]),
    },
  ];
  return [
    actingStep1Pool[Math.floor(Math.random() * actingStep1Pool.length)],
    actingStep2Pool[Math.floor(Math.random() * actingStep2Pool.length)],
    actingStep3Pool[Math.floor(Math.random() * actingStep3Pool.length)],
  ];
}

function buildDangerousTestSteps(job: ExpandedJobDef): TrialStageStep[] {
  const isCar = job.id === 'car_thief';
  const isHit = job.id === 'hitman' || job.id === 'syndicate_enforcer';
  return [
    {
      id: 'dg_1',
      title: 'Gang Boss Proof #1 — Nerves Check',
      prompt: `Gang Boss Bra Tiger eyes you coldly: "You want ${job.title}? Prove you don't snitch."`,
      options: [
        { id: 'cold', label: '"Name the target. I move quiet, no witnesses." 🕶️', scoreDelta: 1, reaction: 'Bra Tiger nodded coldly: "Good ice in your veins."' },
        { id: 'brag', label: 'Brag loud about street fights 🗣️', scoreDelta: 0, reaction: 'Boss slapped the table: "Loud mouths bring SAPS!"' },
      ],
    },
    {
      id: 'dg_2',
      title: 'Gang Boss Proof #2 — Live Street Test',
      prompt: isCar
        ? 'Boss tosses car keys & screwdriver: "Hotwire that parked sedan behind the club in 60 seconds!"'
        : isHit
        ? 'Boss points to a debt-dodger outside: "Collect R2,000 or make sure he remembers tonight!"'
        : 'Boss slides a sealed black duffel bag: "Run this past two block lookouts without blinking!"',
      options: [
        { id: 'pro', label: 'Execute cleanly & silently in shadows 🥷', scoreDelta: 1, reaction: 'Clean execution! Boss smiled darkly.' },
        { id: 'panic', label: 'Fumble loudly drawing guard flashlight 🚨', scoreDelta: 0, reaction: 'Barely scrambled out as alarms chirped!' },
      ],
    },
    {
      id: 'dg_3',
      title: 'Gang Boss Proof #3 — Loyalty Oath',
      prompt: 'Siren wails two blocks over. Boss tests if you fold under heat.',
      options: [
        { id: 'loyal', label: 'Stand ground & hide the stash clean 😈', scoreDelta: 1, reaction: '"Welcome to the crew, laaitie. High cash, zero mercy."' },
        { id: 'shake', label: 'Start sweating asking to go home 😰', scoreDelta: 0, reaction: 'Boss shoved you out the gate: "Soft!"' },
      ],
    },
  ];
}

export function createJobTrialSession(job: ExpandedJobDef, playerLooks: number): JobTrialSession {
  const isSpecial =
    job.requiredMatric === 'SPECIAL' || job.sector === 'Entertainment' || job.sector === 'Music';
  const isDangerous = job.sector === 'Criminal';

  const mode: JobTrialSession['mode'] = isDangerous
    ? 'DANGEROUS_TEST'
    : isSpecial
    ? 'AUDITION'
    : 'INTERVIEW';

  const rawBoss = INTERVIEW_BOSSES[Math.floor(Math.random() * INTERVIEW_BOSSES.length)];
  const boss: InterviewBoss = isDangerous
    ? {
        name: 'Bra Tiger',
        personality: 'Evil',
        emoji: '😈',
        race: 'Black',
        gender: 'Male',
        introLine: 'Gang Boss leans back under red backroom lights: "Show me what you’re made of."',
      }
    : {
        ...rawBoss,
        introLine: `Interviewer: ${rawBoss.name} · Mood: ${rawBoss.personality} — Looks you up and down...`,
      };

  const shuffledQs = [...INTERVIEW_QUESTION_POOL].sort(() => Math.random() - 0.5).slice(0, 3);
  const startLike =
    boss.personality === 'Nice'
      ? 62
      : boss.personality === 'Flirty'
      ? playerLooks >= 65
        ? 64
        : 45
      : boss.personality === 'Evil'
      ? 35
      : 48;

  return {
    mode,
    job,
    boss,
    likeScore: startLike,
    score: 0,
    stepIndex: 0,
    questions: shuffledQs,
    trialSteps: mode === 'AUDITION' ? buildSpecialTrialSteps(job) : mode === 'DANGEROUS_TEST' ? buildDangerousTestSteps(job) : [],
    lastReaction: null,
    history: [],
  };
}

export function stepJobTrialSession(
  session: JobTrialSession,
  optionId: string,
  playerLooks: number
): JobTrialSession {
  if (session.stepIndex >= 3) return session;

  if (session.mode === 'INTERVIEW') {
    const q = session.questions[session.stepIndex];
    const opt = q.options.find((o) => o.id === optionId) ?? q.options[0];
    const res = scoreInterviewAnswer(session.boss, opt.tag, playerLooks);
    const nextLike = Math.max(0, Math.min(100, session.likeScore + res.likeDelta));
    return {
      ...session,
      likeScore: nextLike,
      score: Math.min(3, session.score + res.scorePoint),
      stepIndex: session.stepIndex + 1,
      lastReaction: res.reaction,
      history: [...session.history, `Q${session.stepIndex + 1}: [${opt.tag}] → ${res.reaction}`],
    };
  }

  const st = session.trialSteps[session.stepIndex];
  const opt = st.options.find((o) => o.id === optionId) ?? st.options[0];
  const likeDelta = opt.scoreDelta > 0 ? 18 : -18;
  return {
    ...session,
    likeScore: Math.max(0, Math.min(100, session.likeScore + likeDelta)),
    score: Math.min(3, session.score + Math.max(0, opt.scoreDelta)),
    stepIndex: session.stepIndex + 1,
    lastReaction: opt.reaction,
    history: [...session.history, `${st.title}: ${opt.reaction}`],
  };
}

export const RANDOM_WORK_EVENTS: RandomWorkEventDef[] = [
  {
    id: 'we_boss_shout',
    title: 'Boss Shouts in Front of Team',
    emoji: '😡',
    description: 'Your boss storms out shouting that your whole desk missed a minor client email!',
    choices: [
      { id: 'fix', label: 'Fix it in 5 mins calmly ✅', outcomeText: 'Boss cooled down impressed by your speed (+8 Performance, +6 Rep).', tone: 'good', performanceDelta: 8, reputationDelta: 6, bossMood: 'Strict', happinessDelta: 4 },
      { id: 'clap', label: 'Shout right back defending yourself 🗣️', outcomeText: 'Huge argument! Boss is furious & docked your performance (-15 Perf, Angry Boss).', tone: 'bad', performanceDelta: -15, bossMood: 'Angry', happinessDelta: -12, reputationDelta: -5 },
    ],
  },
  {
    id: 'we_credit_theft',
    title: 'Co-Worker Steals Your Credit',
    emoji: '🐍',
    description: 'A sly colleague presents YOUR spreadsheet numbers to upper management!',
    choices: [
      { id: 'proof', label: 'Forward email timestamps politely 📧', outcomeText: 'Director saw your authorship! (+12 Performance, +R500 spot bonus!)', tone: 'milestone', moneyDelta: 500, performanceDelta: 12, reputationDelta: 10, bossMood: 'Happy', happinessDelta: 14 },
      { id: 'shrug', label: 'Let it go to keep peace 😔', outcomeText: 'Felt bitter watching them get praised (-8 Happiness, -4 Perf).', tone: 'bad', happinessDelta: -8, performanceDelta: -4 },
    ],
  },
  {
    id: 'we_eotm',
    title: 'Employee of the Month!',
    emoji: '🏆',
    description: 'Your manager taps the desk bell: "Top numbers this cycle — step up!"',
    choices: [
      { id: 'accept', label: 'Accept plaque & bonus proudly 🎉', outcomeText: 'Awarded +R1,500 bonus, +15 Performance & Happy Boss!', tone: 'milestone', moneyDelta: 1500, performanceDelta: 15, bossMood: 'Happy', happinessDelta: 18, reputationDelta: 12 },
    ],
  },
  {
    id: 'we_sleeping',
    title: 'Caught Sleeping at Desk',
    emoji: '😴',
    description: 'Rough night! Boss catches your chin resting on your keyboard at 11am!',
    choices: [
      { id: 'own', label: 'Apologize & sprint double speed ☕', outcomeText: 'Boss grumbled warning you cleanly (-8 Performance, Stressed Boss).', tone: 'bad', performanceDelta: -8, bossMood: 'Stressed', happinessDelta: -6 },
      { id: 'lie', label: 'Blame migraine silently 🤕', outcomeText: 'Boss softened letting you drink water (-3 Perf).', tone: 'normal', performanceDelta: -3, happinessDelta: -2 },
    ],
  },
  {
    id: 'we_party',
    title: 'Office Friday Celebration',
    emoji: '🥳',
    description: 'Company celebrates hitting monthly target with platters & loud music!',
    choices: [
      { id: 'mingle', label: 'Network & toast with boss 🥂', outcomeText: 'Boss loves your team vibe! (+12 Happiness, +6 Perf, Happy Boss)', tone: 'good', happinessDelta: 12, performanceDelta: 6, bossMood: 'Happy', reputationDelta: 6 },
      { id: 'overdo', label: 'Get wild & knock over the printer 🤦', outcomeText: 'Embarrassing mess (-12 Performance, Angry Boss, -10 Rep)!', tone: 'bad', performanceDelta: -12, bossMood: 'Angry', reputationDelta: -10, happinessDelta: -8 },
    ],
  },
];
