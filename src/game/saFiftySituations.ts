import { CharacterAppearance, Gender } from './types';
import { EventChoiceOutcome } from './saLifestyleEvents';

export type FiftyRace = 'Black' | 'Coloured' | 'White' | 'Indian' | 'Asian';
export type FiftyPersonality =
  | 'Feminist'
  | 'Smart'
  | 'Foolish'
  | 'Normal'
  | 'Kind'
  | 'Aggressive'
  | 'Popular'
  | 'Shy'
  | 'Funny'
  | 'Street Smart'
  | 'Religious';

export interface SituationCharacter {
  name: string;
  gender: Gender;
  age: number;
  race: FiftyRace;
  personality: FiftyPersonality;
  traitsLabel?: string;
  mood?: 'Happy' | 'Angry' | 'Sad' | 'Neutral' | 'Stressed' | 'Calm' | 'Depressed' | 'Anxious';
  speechLine?: string;
  appearance: CharacterAppearance;
}

export interface FiftyChoiceDef {
  id: string;
  label: string;
  apply: (ctx: {
    age: number;
    money: number;
    smarts: number;
    looks: number;
    health: number;
  }) => EventChoiceOutcome & { setPartnerName?: string };
}

export interface FiftySituationDef {
  id: string;
  title: string;
  emoji: string;
  minAge: number;
  maxAge: number;
  description: string;
  character: {
    name: string;
    gender: Gender;
    race: FiftyRace;
    personality: FiftyPersonality;
    ageOffset?: number;
    isSelf?: boolean;
    appearance: CharacterAppearance;
  };
  choices: FiftyChoiceDef[];
}

const APP = {
  blackF1: { skinTone: '#5C3824', hairColor: '#1C1917', hairStyle: 'braids' as const, hasGlasses: false },
  blackF2: { skinTone: '#7B4B2E', hairColor: '#1C1917', hairStyle: 'afro' as const, hasGlasses: false },
  blackF3: { skinTone: '#6D422B', hairColor: '#1C1917', hairStyle: 'bob' as const, hasGlasses: true },
  blackM1: { skinTone: '#5C3824', hairColor: '#1C1917', hairStyle: 'fade' as const, hasGlasses: false },
  blackM2: { skinTone: '#7B4B2E', hairColor: '#1C1917', hairStyle: 'short' as const, hasGlasses: false },
  blackM3: { skinTone: '#6D422B', hairColor: '#1C1917', hairStyle: 'afro' as const, hasGlasses: true },
  colF1: { skinTone: '#B57C52', hairColor: '#292524', hairStyle: 'long' as const, hasGlasses: false },
  colM1: { skinTone: '#C68B59', hairColor: '#1C1917', hairStyle: 'fade' as const, hasGlasses: false },
  colM2: { skinTone: '#9C6644', hairColor: '#292524', hairStyle: 'short' as const, hasGlasses: false },
  whiteF1: { skinTone: '#F1C27D', hairColor: '#784F2A', hairStyle: 'long' as const, hasGlasses: false },
  whiteF2: { skinTone: '#F5D0A9', hairColor: '#442C1D', hairStyle: 'bob' as const, hasGlasses: false },
  whiteM1: { skinTone: '#F1C27D', hairColor: '#442C1D', hairStyle: 'short' as const, hasGlasses: false },
  whiteM2: { skinTone: '#E8B88A', hairColor: '#784F2A', hairStyle: 'fade' as const, hasGlasses: true },
  indF1: { skinTone: '#9C6644', hairColor: '#1C1917', hairStyle: 'long' as const, hasGlasses: false },
  indF2: { skinTone: '#8D5838', hairColor: '#1C1917', hairStyle: 'bob' as const, hasGlasses: false },
  indM1: { skinTone: '#9C6644', hairColor: '#1C1917', hairStyle: 'fade' as const, hasGlasses: false },
  asianF1: { skinTone: '#ECC28E', hairColor: '#1C1917', hairStyle: 'long' as const, hasGlasses: false },
};

export const SA_FIFTY_SITUATIONS: FiftySituationDef[] = [
  // 1-7: CORE 7 SITUATIONS
  {
    id: 'fifty_01_thandi_bullying',
    title: 'Thandi Bullying Stand',
    emoji: '🗣️',
    minAge: 10,
    maxAge: 25,
    description: 'Thandi spots bullies cornering a smaller learner behind the tuckshop and pulls you in to back her up!',
    character: { name: 'Thandi Mokoena', gender: 'Female', race: 'Black', personality: 'Feminist', appearance: APP.blackF1 },
    choices: [
      {
        id: 'stand_with_thandi',
        label: 'Stand up with Thandi 🛡️',
        apply: () => ({
          logText: 'Sharp sharp! You and Thandi shut the bullies down and saved the Grade 8! 🛡️',
          tone: 'milestone',
          stats: { happiness: 25, health: -10, looks: 10 },
          relationshipDelta: 30,
        }),
      },
      {
        id: 'call_teacher',
        label: 'Fetch a teacher fast 🏫',
        apply: () => ({
          logText: 'Smart move — the deputy principal broke it up before fists flew 🏫',
          tone: 'good',
          stats: { smarts: 15, happiness: 10 },
          relationshipDelta: 15,
        }),
      },
      {
        id: 'walk_away',
        label: 'Walk away quietly 🚶',
        apply: () => ({
          logText: 'Eish, Thandi looked disappointed as you walked straight past 🚶',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -20,
        }),
      },
    ],
  },
  {
    id: 'fifty_02_johan_taxi_accident',
    title: 'Johan Taxi Accident',
    emoji: '🚑',
    minAge: 10,
    maxAge: 85,
    description: 'Eish!! You and Johan are in a speeding taxi when the brakes fail and it smashes into a guardrail!',
    character: { name: 'Johan Botha', gender: 'Male', race: 'White', personality: 'Foolish', appearance: APP.whiteM1 },
    choices: [
      {
        id: 'pull_johan_out',
        label: 'Pull Johan out through window 🚑',
        apply: () => ({
          logText: 'Brave!! You bruised your ribs dragging Johan out safely before smoke cleared! 🚑',
          tone: 'milestone',
          stats: { health: -25, happiness: 25 },
          relationshipDelta: 35,
        }),
      },
      {
        id: 'call_10111',
        label: 'Stay calm & call paramedics 📞',
        apply: () => ({
          logText: 'Sharp thinking — ambulance arrived quickly and treated everyone on scene 📞',
          tone: 'good',
          stats: { health: -10, smarts: 15, happiness: 10 },
          relationshipDelta: 20,
        }),
      },
      {
        id: 'bolt_scene',
        label: 'Panic & run off alone 🏃',
        apply: () => ({
          logText: 'Eish, you limped away shaken and left Johan stuck inside 😢',
          tone: 'bad',
          stats: { health: -15, happiness: -20 },
          relationshipDelta: -30,
        }),
      },
    ],
  },
  {
    id: 'fifty_03_ayesha_sick_gogo',
    title: "Ayesha's Sick Gogo",
    emoji: '🏥',
    minAge: 10,
    maxAge: 85,
    description: 'Ayesha calls you crying — her gogo is very sick and needs clinic transport and meds today 🏥',
    character: { name: 'Ayesha Patel', gender: 'Female', race: 'Indian', personality: 'Kind', appearance: APP.indF1 },
    choices: [
      {
        id: 'help_money',
        label: 'Give R150 & go with her ❤️',
        apply: ({ money }) => ({
          logText: 'True Mzansi kindness! Gogo got her meds and Ayesha hugged you tightly ❤️',
          tone: 'milestone',
          stats: { happiness: 25 },
          moneyDelta: money >= 150 ? -150 : 0,
          relationshipDelta: 40,
        }),
      },
      {
        id: 'carry_gogo',
        label: 'Help carry Gogo to the car 🙏',
        apply: () => ({
          logText: 'You carried Gogo gently to the clinic — Ayesha thanked you with warm samosas 🙏',
          tone: 'good',
          stats: { health: 10, happiness: 20 },
          relationshipDelta: 30,
        }),
      },
      {
        id: 'too_busy',
        label: 'Say you are busy today 😔',
        apply: () => ({
          logText: 'Shame, Ayesha hung up quietly and felt completely alone 😔',
          tone: 'bad',
          stats: { happiness: -20 },
          relationshipDelta: -25,
        }),
      },
    ],
  },
  {
    id: 'fifty_04_sipho_gang',
    title: 'Sipho Gang Offer',
    emoji: '⚠️',
    minAge: 10,
    maxAge: 45,
    description: 'Sipho corners you behind the shops: "Join our crew tonight — easy cash, nobody messes with us!" ⚠️',
    character: { name: 'Sipho Ndlovu', gender: 'Male', race: 'Black', personality: 'Aggressive', appearance: APP.blackM1 },
    choices: [
      {
        id: 'join_gang',
        label: 'Join the gang ⚠️',
        apply: () => ({
          logText: 'Eish!! A turf fight broke out — you took a heavy beating and barely escaped! 🤕',
          tone: 'bad',
          stats: { health: -35, happiness: -20 },
          moneyDelta: 350,
          relationshipDelta: 10,
        }),
      },
      {
        id: 'refuse_firm',
        label: 'Refuse firmly 🛡️',
        apply: () => ({
          logText: 'Strong backbone! Sipho grumbled, mara you kept your future clean 🛡️',
          tone: 'good',
          stats: { smarts: 20, health: 10, happiness: 10 },
          relationshipDelta: -15,
        }),
      },
      {
        id: 'walk_away_chill',
        label: 'Joke & walk away 🚶',
        apply: () => ({
          logText: 'Sharp sharp — you played it cool and slipped home safely 🚶',
          tone: 'normal',
          stats: { smarts: 10, happiness: 5 },
        }),
      },
    ],
  },
  {
    id: 'fifty_05_pieter_cheating',
    title: 'Pieter Exam Leak',
    emoji: '📝',
    minAge: 10,
    maxAge: 25,
    description: 'Pieter whispers before the test starts: "Howzit, I have the full memo on my phone — want it?" 📝',
    character: { name: 'Pieter Kruger', gender: 'Male', race: 'White', personality: 'Smart', appearance: APP.whiteM2 },
    choices: [
      {
        id: 'refuse_study',
        label: 'Refuse & write honestly 🧠',
        apply: () => ({
          logText: 'Clean pass! The invigilator caught two cheaters while you walked out proud 🧠',
          tone: 'good',
          stats: { smarts: 20, happiness: 15 },
        }),
      },
      {
        id: 'cheat_peek',
        label: 'Peek at the answers 😬',
        apply: () => ({
          logText: 'Eish!! Caught red-handed! Zero on your paper and major shame 😬',
          tone: 'bad',
          stats: { smarts: -15, happiness: -25 },
        }),
      },
      {
        id: 'warn_pieter',
        label: 'Tell Pieter to hide it 🤝',
        apply: () => ({
          logText: 'Pieter deleted the pics just in time — saved both your futures 🤝',
          tone: 'good',
          stats: { smarts: 10, happiness: 10 },
          relationshipDelta: 20,
        }),
      },
    ],
  },
  {
    id: 'fifty_06_naledi_fire',
    title: "Naledi's House Fire!",
    emoji: '🔥',
    minAge: 10,
    maxAge: 85,
    description: 'FIRE!! Smoke pours from Naledi’s kitchen window while flames lick the curtains! 🔥',
    character: { name: 'Naledi Khumalo', gender: 'Female', race: 'Black', personality: 'Shy', appearance: APP.blackF2 },
    choices: [
      {
        id: 'rush_inside',
        label: 'Rush in & pull Naledi out 🚒',
        apply: () => ({
          logText: 'Heroic!! You coughed through thick smoke and saved Naledi’s life! 🚒',
          tone: 'milestone',
          stats: { health: -30, happiness: 30 },
          relationshipDelta: 45,
        }),
      },
      {
        id: 'sand_call_fire',
        label: 'Call 10177 & grab buckets 🧯',
        apply: () => ({
          logText: 'Neighbours formed a bucket line and kept the blaze contained! 🧯',
          tone: 'good',
          stats: { health: -10, smarts: 15, happiness: 20 },
          relationshipDelta: 30,
        }),
      },
      {
        id: 'freeze_panic',
        label: 'Freeze & run back 😱',
        apply: () => ({
          logText: 'Eish, smoke overwhelmed the street and Naledi was badly shaken 😢',
          tone: 'bad',
          stats: { happiness: -25 },
          relationshipDelta: -20,
        }),
      },
    ],
  },
  {
    id: 'fifty_07_chad_drinking',
    title: "Chad's Party Dare",
    emoji: '🍾',
    minAge: 10,
    maxAge: 65,
    description: 'Chad shoves a strong bottle in your hand at a groove: "Drink half right now, don’t be soft!" 🍾',
    character: { name: 'Chad Hendricks', gender: 'Male', race: 'Coloured', personality: 'Popular', appearance: APP.colM1 },
    choices: [
      {
        id: 'drink_half',
        label: 'Down half the bottle 🤮',
        apply: () => ({
          logText: 'Eish!! Massive headache, spinning room, and vomiting all night 🤮',
          tone: 'bad',
          stats: { health: -35, happiness: -15 },
          relationshipDelta: 10,
        }),
      },
      {
        id: 'drink_water',
        label: 'Say "Sharp, I’m sticking to water" 💧',
        apply: () => ({
          logText: 'Respect! Kept your head clear and drove everybody home safe 💧',
          tone: 'good',
          stats: { health: 15, smarts: 10, happiness: 15 },
        }),
      },
      {
        id: 'pour_plant',
        label: 'Tip it in the pot plant 😂',
        apply: () => ({
          logText: 'Smooth! Nobody noticed and you danced till 2 AM sober 😂',
          tone: 'good',
          stats: { happiness: 15, smarts: 10 },
          relationshipDelta: 10,
        }),
      },
    ],
  },

  // 8-50: 43 MORE EXPANDED SITUATIONS
  {
    id: 'fifty_08_lerato_crush',
    title: 'Lerato Confesses!',
    emoji: '❤️',
    minAge: 12,
    maxAge: 35,
    description: 'Lerato walks up blushing after school: "Hey... I like you. Will you go out with me?" ❤️',
    character: { name: 'Lerato Modise', gender: 'Female', race: 'Black', personality: 'Popular', appearance: APP.blackF1 },
    choices: [
      {
        id: 'accept',
        label: 'Accept ❤️',
        apply: () => ({
          logText: 'Yebo!! You and Lerato are officially dating — smiles all week! ❤️',
          tone: 'milestone',
          stats: { happiness: 30, looks: 5 },
          relationshipDelta: 40,
          setPartnerName: 'Lerato Modise',
        }),
      },
      {
        id: 'say_no',
        label: 'Say No 💔',
        apply: () => ({
          logText: 'Eish, Lerato looked crushed and walked home alone 💔',
          tone: 'bad',
          stats: { happiness: -20 },
          relationshipDelta: -25,
        }),
      },
      {
        id: 'friends',
        label: 'Ask to be friends 🤝',
        apply: () => ({
          logText: 'Respectful and honest — Lerato smiled "sharp sharp" and stayed your friend 🤝',
          tone: 'normal',
          stats: { happiness: 10, smarts: 5 },
          relationshipDelta: 15,
        }),
      },
    ],
  },
  {
    id: 'fifty_09_kagiso_steals_r200',
    title: 'Kagiso Stole R200!',
    emoji: '💵',
    minAge: 10,
    maxAge: 65,
    description: 'You catch your best friend Kagiso slipping your R200 note out of your bag! 💵',
    character: { name: 'Kagiso Mahlangu', gender: 'Male', race: 'Black', personality: 'Foolish', appearance: APP.blackM2 },
    choices: [
      {
        id: 'confront',
        label: 'Confront him right there 😤',
        apply: () => ({
          logText: 'You got your R200 back, though your friendship took a nasty knock 😤',
          tone: 'bad',
          stats: { happiness: -15 },
          moneyDelta: 200,
          relationshipDelta: -25,
        }),
      },
      {
        id: 'forgive',
        label: 'Forgive & talk it out 🤝',
        apply: () => ({
          logText: 'Kagiso broke down apologizing — he was starving at home and paid it back later ❤️',
          tone: 'good',
          stats: { happiness: 10 },
          moneyDelta: 200,
          relationshipDelta: 15,
        }),
      },
      {
        id: 'tell_teacher',
        label: 'Tell the teacher / boss 🗣️',
        apply: () => ({
          logText: 'Eish, Kagiso got suspended and everybody called things super tense 🗣️',
          tone: 'bad',
          stats: { happiness: -25, smarts: 5 },
          relationshipDelta: -35,
        }),
      },
    ],
  },
  {
    id: 'fifty_10_mrs_dlamini_accuses',
    title: 'Mrs. Dlamini Accuses You',
    emoji: '🏫',
    minAge: 10,
    maxAge: 20,
    description: 'Mrs. Dlamini points at you in front of the whole class: "Empty your pockets! Someone stole exam money!" 😠',
    character: { name: 'Mrs. Dlamini', gender: 'Female', race: 'Black', personality: 'Aggressive', ageOffset: 26, appearance: APP.blackF3 },
    choices: [
      {
        id: 'deny_show',
        label: 'Deny & empty pockets calmly 🎒',
        apply: () => ({
          logText: 'Nothing in your bag — Mrs. Dlamini still gave side-eye, eish 😠',
          tone: 'normal',
          stats: { happiness: -10, smarts: 5 },
        }),
      },
      {
        id: 'admit_lie',
        label: 'Panic & admit a lie 😢',
        apply: () => ({
          logText: 'Mara why?! Admitting something you didn’t do got you detention and tanked your marks! 😢',
          tone: 'bad',
          stats: { smarts: -10, happiness: -20 },
        }),
      },
      {
        id: 'stay_silent',
        label: 'Stay silent & stare down 🤐',
        apply: () => ({
          logText: 'She took silence as guilt and kept you after class for an hour 🤐',
          tone: 'bad',
          stats: { happiness: -20 },
        }),
      },
    ],
  },
  {
    id: 'fifty_11_gogo_sarah_falls',
    title: 'Gogo Sarah Falls!',
    emoji: '🚑',
    minAge: 10,
    maxAge: 60,
    description: 'Crash!! Gogo Sarah slips on the wet stoep at home and hurts her hip! 🚑',
    character: { name: 'Gogo Sarah', gender: 'Female', race: 'Black', personality: 'Kind', ageOffset: 54, appearance: APP.blackF3 },
    choices: [
      {
        id: 'call_ambulance',
        label: 'Call ambulance & keep her still 🚑',
        apply: () => ({
          logText: 'Yebo! Paramedics praised your fast call — Gogo Sarah’s health bounced back +20! ❤️',
          tone: 'milestone',
          stats: { health: 20, happiness: 25, smarts: 5 },
          relationshipDelta: 35,
        }),
      },
      {
        id: 'carry_her',
        label: 'Carefully lift her to the couch 💪',
        apply: () => ({
          logText: 'You comforted Gogo Sarah with rooibos tea while waiting for the clinic nurse 💪',
          tone: 'good',
          stats: { health: 10, happiness: 20 },
          relationshipDelta: 25,
        }),
      },
      {
        id: 'panic',
        label: 'Panic & freeze up 😱',
        apply: () => ({
          logText: 'Eish, you froze until neighbours heard Gogo calling for help 😱',
          tone: 'bad',
          stats: { health: -10, happiness: -20 },
          relationshipDelta: -10,
        }),
      },
    ],
  },
  {
    id: 'fifty_12_uncle_jabu_braai',
    title: 'Uncle Jabu Braai Fight',
    emoji: '🔥',
    minAge: 10,
    maxAge: 75,
    description: 'Uncle Jabu has too many drinks at the family braai and starts shoving neighbours over loud music! 🥊',
    character: { name: 'Uncle Jabu', gender: 'Male', race: 'Black', personality: 'Aggressive', ageOffset: 24, appearance: APP.blackM2 },
    choices: [
      {
        id: 'calm_him',
        label: 'Calm him down with water 🤝',
        apply: () => ({
          logText: 'Sharp sharp! You walked Uncle Jabu inside, handed him wors, and saved the party 🤝',
          tone: 'good',
          stats: { health: 10, happiness: 15, smarts: 5 },
          relationshipDelta: 20,
        }),
      },
      {
        id: 'join_fight',
        label: 'Jump into the brawl 🥊',
        apply: () => ({
          logText: 'Eish!! Swollen lip, bruised ribs, and plastic chairs flying everywhere! 🤕',
          tone: 'bad',
          stats: { health: -20, happiness: -15 },
        }),
      },
      {
        id: 'leave',
        label: 'Leave the braai early 🚶',
        apply: () => ({
          logText: 'Smart exit — zero bruises, missed the wors though 🚶',
          tone: 'normal',
          stats: { health: 10, happiness: -5 },
        }),
      },
    ],
  },
  {
    id: 'fifty_13_zane_party_drugs',
    title: "Zane's Party Offer",
    emoji: '💊',
    minAge: 12,
    maxAge: 55,
    description: 'Zane leans in over loud bass at a house party holding sketchy pills: "Try one, makes the night mad!" 💊',
    character: { name: 'Zane Petersen', gender: 'Male', race: 'Coloured', personality: 'Foolish', appearance: APP.colM2 },
    choices: [
      {
        id: 'take',
        label: 'Take the pill 💊',
        apply: () => ({
          logText: 'MAJOR crash!! Racing heart, panic attacks, and landed in emergency room! 🏥',
          tone: 'bad',
          stats: { health: -30, happiness: -20 },
        }),
      },
      {
        id: 'refuse',
        label: 'Refuse firmly 🛡️',
        apply: () => ({
          logText: 'Aweh! Kept your lungs and brain clean — woke up feeling strong! 💪',
          tone: 'good',
          stats: { health: 15, smarts: 10, happiness: 10 },
        }),
      },
      {
        id: 'walk_away',
        label: 'Walk away to your real crew 🚶',
        apply: () => ({
          logText: 'Smart exit — grabbed a cold drink and danced cleanly instead 🚶',
          tone: 'good',
          stats: { health: 15, happiness: 10 },
        }),
      },
    ],
  },
  {
    id: 'fifty_14_priya_period_leak',
    title: 'Help Priya at School',
    emoji: '🧥',
    minAge: 11,
    maxAge: 20,
    description: 'Priya notices a period stain on her school skirt and cruel kids start giggling behind her 😢',
    character: { name: 'Priya Naidoo', gender: 'Female', race: 'Indian', personality: 'Shy', appearance: APP.indF2 },
    choices: [
      {
        id: 'lend_jacket',
        label: 'Tie your jacket round her waist 🧥',
        apply: () => ({
          logText: 'Pure heart!! Priya whispered "thank you" with tears of relief ❤️',
          tone: 'milestone',
          stats: { happiness: 20, looks: 10 },
          relationshipDelta: 40,
        }),
      },
      {
        id: 'laugh',
        label: 'Laugh along with the crowd 😬',
        apply: () => ({
          logText: 'Eish, ugly move — Priya ran crying and good friends lost respect for you 😬',
          tone: 'bad',
          stats: { happiness: -20, looks: -10 },
          relationshipDelta: -40,
        }),
      },
      {
        id: 'ignore',
        label: 'Look down & say nothing 😶',
        apply: () => ({
          logText: 'You walked past quietly and felt guilty watching nobody help 😢',
          tone: 'normal',
          stats: { happiness: -10 },
          relationshipDelta: -10,
        }),
      },
    ],
  },
  {
    id: 'fifty_15_tebogo_no_lunch',
    title: 'Tebogo Has No Lunch',
    emoji: '🥪',
    minAge: 10,
    maxAge: 22,
    description: 'At break, Tebogo sits quietly on the bench staring at his empty backpack — no lunch today 😔',
    character: { name: 'Tebogo Modise', gender: 'Male', race: 'Black', personality: 'Shy', appearance: APP.blackM2 },
    choices: [
      {
        id: 'share_kota',
        label: 'Share half your kota 🥪',
        apply: () => ({
          logText: 'Lekker brother! Tebogo’s whole face lit up — true Ubuntu ❤️',
          tone: 'good',
          stats: { happiness: 20, health: 5 },
          relationshipDelta: 30,
        }),
      },
      {
        id: 'buy_lunch',
        label: 'Buy him a fresh kota (-R35) 💵',
        apply: ({ money }) => ({
          logText: 'You bought Tebogo a whole hot kota (-R35) — he’ll never forget that kindness! ❤️',
          tone: 'milestone',
          stats: { happiness: 25, health: 5 },
          moneyDelta: money >= 35 ? -35 : 0,
          relationshipDelta: 35,
        }),
      },
      {
        id: 'ignore',
        label: 'Ignore & eat quickly 🚶',
        apply: () => ({
          logText: 'Food tasted dry watching Tebogo sit hungry on the bench 😔',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -15,
        }),
      },
    ],
  },
  {
    id: 'fifty_16_mama_loses_job',
    title: 'Mama Lost Her Job',
    emoji: '💔',
    minAge: 10,
    maxAge: 45,
    description: 'Mama sits at the kitchen table crying softly — her company retrenched staff and cupboards are bare 💔',
    character: { name: 'Mama Zanele', gender: 'Female', race: 'Black', personality: 'Kind', ageOffset: 25, appearance: APP.blackF3 },
    choices: [
      {
        id: 'give_savings',
        label: 'Give your savings for groceries ❤️',
        apply: ({ money }) => {
          const give = Math.min(money, 500);
          return {
            logText: `You emptied ${give > 0 ? `R${give}` : 'every coin'} onto the table — Mama cried holding you ❤️`,
            tone: 'milestone',
            stats: { happiness: 10, health: 5 },
            moneyDelta: -give,
            relationshipDelta: 40,
          };
        },
      },
      {
        id: 'steal',
        label: 'Shoplift groceries at Checkers 🚨',
        apply: () => ({
          logText: 'MAJOR disaster!! Security caught you at the door — sirens and heartbreak! 🚨',
          tone: 'bad',
          stats: { happiness: -30, health: -10 },
        }),
      },
      {
        id: 'pray',
        label: 'Pray together & make a plan 🙏',
        apply: () => ({
          logText: 'You comforted Mama and helped write out her CV — tough month ahead, strong family 🙏',
          tone: 'normal',
          stats: { happiness: -10, smarts: 10 },
          relationshipDelta: 20,
        }),
      },
    ],
  },
  {
    id: 'fifty_17_nkosi_bunk_mall',
    title: 'Mall of Africa Bunk Dare',
    emoji: '🛍️',
    minAge: 11,
    maxAge: 18,
    description: 'Nkosi grabs his bag after Period 2: "Aweh! Jump the fence with me to Mall of Africa!" 🛍️',
    character: { name: 'Nkosi Dlamini', gender: 'Male', race: 'Black', personality: 'Foolish', appearance: APP.blackM1 },
    choices: [
      {
        id: 'bunk',
        label: 'Bunk school with Nkosi 😈',
        apply: () => ({
          logText: 'Caught on mall security cameras in uniform! Parents furious and grades dropped! 😬',
          tone: 'bad',
          stats: { smarts: -15, happiness: -10 },
          relationshipDelta: 10,
        }),
      },
      {
        id: 'stay',
        label: 'Stay in class & study 📚',
        apply: () => ({
          logText: 'Sharp sharp! Surprise pop quiz happened Period 4 and you aced it! 🧠',
          tone: 'good',
          stats: { smarts: 15, happiness: 10 },
        }),
      },
      {
        id: 'tell_parents',
        label: 'Warn Nkosi & tell adults 🗣️',
        apply: () => ({
          logText: 'Saved Nkosi from getting hit by a car near the highway, though he got mad 🗣️',
          tone: 'normal',
          stats: { smarts: 10, happiness: 5 },
          relationshipDelta: -20,
        }),
      },
    ],
  },
  {
    id: 'fifty_18_sara_cheating_bf',
    title: "Sara's Heartbreak",
    emoji: '💔',
    minAge: 13,
    maxAge: 60,
    description: 'Sara catches her boyfriend cheating on Instagram and calls you sobbing uncontrollably 💔',
    character: { name: 'Sara Williams', gender: 'Female', race: 'Coloured', personality: 'Normal', appearance: APP.colF1 },
    choices: [
      {
        id: 'comfort',
        label: 'Bring ice cream & comfort her 🍨',
        apply: () => ({
          logText: 'You sat with Sara listening for two hours — she said you’re her best friend in Mzansi ❤️',
          tone: 'milestone',
          stats: { happiness: 15 },
          relationshipDelta: 35,
        }),
      },
      {
        id: 'tell_bf',
        label: 'Confront the boyfriend yourself 😤',
        apply: () => ({
          logText: 'Messy screaming match outside the mall — Sara asked you to chill 😅',
          tone: 'normal',
          stats: { happiness: -5, health: -5 },
          relationshipDelta: 10,
        }),
      },
      {
        id: 'ignore',
        label: 'Ignore her texts 📵',
        apply: () => ({
          logText: 'Cold move — Sara stopped talking to you for months 💔',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -30,
        }),
      },
    ],
  },
  {
    id: 'fifty_19_daniel_bullied',
    title: 'Standing Up for Daniel',
    emoji: '🏳️‍🌈',
    minAge: 11,
    maxAge: 35,
    description: 'Cruel guys are surrounding Daniel and mocking him for being gay right by the school gate 😠',
    character: { name: 'Daniel Steyn', gender: 'Male', race: 'White', personality: 'Shy', appearance: APP.whiteM2 },
    choices: [
      {
        id: 'stand_up',
        label: 'Stand beside Daniel & shut it down 🛡️',
        apply: () => ({
          logText: 'Huge respect!! The bullies backed down and whole school praised your courage! 🛡️',
          tone: 'milestone',
          stats: { looks: 20, happiness: 20 },
          relationshipDelta: 40,
        }),
      },
      {
        id: 'join_bullies',
        label: 'Laugh with the bullies 😬',
        apply: () => ({
          logText: 'Eish, ugly behaviour — Daniel broke down and decent people distanced themselves 😬',
          tone: 'bad',
          stats: { happiness: -15, looks: -20 },
          relationshipDelta: -40,
        }),
      },
      {
        id: 'stay_quiet',
        label: 'Stay quiet & walk past 😶',
        apply: () => ({
          logText: 'You stayed silent, mara guilt sat heavy on your chest all night 😔',
          tone: 'bad',
          stats: { happiness: -10 },
        }),
      },
    ],
  },
  {
    id: 'fifty_20_keagan_stolen_phone',
    title: "Keagan's Missing iPhone",
    emoji: '📱',
    minAge: 10,
    maxAge: 65,
    description: 'Keagan’s iPhone goes missing in the locker room and he points straight at you: "You took it!" 📱',
    character: { name: 'Keagan Adams', gender: 'Male', race: 'Coloured', personality: 'Aggressive', appearance: APP.colM2 },
    choices: [
      {
        id: 'fight',
        label: 'Swing at him for lying 🥊',
        apply: () => ({
          logText: 'Eish!! You brawled in the hall, got bruised up, and both landed in trouble! 🤕',
          tone: 'bad',
          stats: { health: -15, happiness: -20 },
          relationshipDelta: -30,
        }),
      },
      {
        id: 'prove_innocent',
        label: 'Call his number & check Find My 📍',
        apply: () => ({
          logText: 'Ring-ring! It was buzzing under HIS own gym bag! Keagan apologized fast! 📍',
          tone: 'good',
          stats: { smarts: 15, happiness: 15 },
          relationshipDelta: 15,
        }),
      },
      {
        id: 'apologize',
        label: 'Apologize just to stop drama 😬',
        apply: () => ({
          logText: 'Wait — apologizing made everyone think you actually stole it! Eish! 😬',
          tone: 'bad',
          stats: { happiness: -20, looks: -10 },
        }),
      },
    ],
  },
  {
    id: 'fifty_21_zinhle_pregnant',
    title: "Zinhle's Big Secret",
    emoji: '🤰',
    minAge: 14,
    maxAge: 22,
    description: 'Zinhle pulls you aside shaking in tears: "Eish, I’m 16 and pregnant... I don’t know what to do." 😢',
    character: { name: 'Zinhle Dlamini', gender: 'Female', race: 'Black', personality: 'Normal', appearance: APP.blackF2 },
    choices: [
      {
        id: 'support',
        label: 'Hug her & help talk to clinic/mom ❤️',
        apply: () => ({
          logText: 'You stood by Zinhle without judgement and helped her find safe medical & family support ❤️',
          tone: 'milestone',
          stats: { happiness: 20, smarts: 5 },
          relationshipDelta: 40,
        }),
      },
      {
        id: 'judge',
        label: 'Lecture & judge her harshly 😠',
        apply: () => ({
          logText: 'Zinhle walked away sobbing — cruel words only made a scary moment worse 😠',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -35,
        }),
      },
      {
        id: 'tell_teacher',
        label: 'Help her speak to Life Orientation teacher 🏫',
        apply: () => ({
          logText: 'The school counsellor stepped in warmly with real support for Zinhle 🏫',
          tone: 'good',
          stats: { happiness: 15, smarts: 5 },
          relationshipDelta: 25,
        }),
      },
    ],
  },
  {
    id: 'fifty_22_bongani_gun',
    title: 'Bongani Hands You a Gun!',
    emoji: '🚨',
    minAge: 12,
    maxAge: 60,
    description: 'Bongani panics seeing a metro police van down the street: "Quick, hold this gun in your bag!" 🚨',
    character: { name: 'Bongani Nkosi', gender: 'Male', race: 'Black', personality: 'Aggressive', appearance: APP.blackM1 },
    choices: [
      {
        id: 'hold_it',
        label: 'Take it & hide it 🚨',
        apply: () => ({
          logText: 'MAJOR DANGER!! Police searched bags and chaos broke out — worst scare of your life! 🚨',
          tone: 'bad',
          stats: { health: -40, happiness: -30 },
        }),
      },
      {
        id: 'refuse',
        label: 'Push it back — "Never!" 🛡️',
        apply: () => ({
          logText: 'Smartest call ever! Kept your hands clean and stayed completely safe 🛡️',
          tone: 'good',
          stats: { smarts: 20, health: 10, happiness: 15 },
        }),
      },
      {
        id: 'run',
        label: 'Sprint straight home 🏃',
        apply: () => ({
          logText: 'You bolted fast away from Bongani and made it inside safely 🏃',
          tone: 'good',
          stats: { health: 10, smarts: 15 },
        }),
      },
    ],
  },
  {
    id: 'fifty_23_lindiwe_runaway',
    title: 'Lindiwe Wants to Run Away',
    emoji: '🎒',
    minAge: 11,
    maxAge: 22,
    description: 'Lindiwe arrives at your gate at night with a packed bag: "My parents won’t stop fighting, I’m running away!" 🎒',
    character: { name: 'Lindiwe Khumalo', gender: 'Female', race: 'Black', personality: 'Shy', appearance: APP.blackF1 },
    choices: [
      {
        id: 'let_stay',
        label: 'Let her inside & tell your mom ❤️',
        apply: () => ({
          logText: 'Safe harbour! Your mom fed Lindiwe warm soup and called a social worker calmly ❤️',
          tone: 'milestone',
          stats: { happiness: 25, health: 5 },
          relationshipDelta: 40,
        }),
      },
      {
        id: 'tell_parents',
        label: 'Call her aunt / trusted adult 📞',
        apply: () => ({
          logText: 'Her aunt came immediately to fetch Lindiwe somewhere safe for the night 📞',
          tone: 'good',
          stats: { smarts: 10, happiness: 15 },
          relationshipDelta: 20,
        }),
      },
      {
        id: 'ignore',
        label: 'Lock the gate & ignore 😢',
        apply: () => ({
          logText: 'Eish, turning Lindiwe onto dark streets tore at your conscience all night 😢',
          tone: 'bad',
          stats: { happiness: -20 },
          relationshipDelta: -35,
        }),
      },
    ],
  },
  {
    id: 'fifty_24_riaan_crashes_bike',
    title: 'Riaan Crashed Your Bike!',
    emoji: '🚲',
    minAge: 10,
    maxAge: 45,
    description: 'CRASH! Riaan borrowed your bicycle to do a wheelie and bent the whole front wheel! 🚲',
    character: { name: 'Riaan Venter', gender: 'Male', race: 'White', personality: 'Foolish', appearance: APP.whiteM1 },
    choices: [
      {
        id: 'make_pay',
        label: 'Make him pay R500 repairs 💵',
        apply: () => ({
          logText: 'Fair is fair! Riaan’s dad sent R500 cash for a brand new rim and tyre 💵',
          tone: 'good',
          stats: { smarts: 5, happiness: 10 },
          moneyDelta: 500,
          relationshipDelta: -10,
        }),
      },
      {
        id: 'forgive',
        label: 'Forgive & fix it together 🔧',
        apply: () => ({
          logText: 'Lekker mates! You spent Saturday hammering the spokes straight together 🔧',
          tone: 'good',
          stats: { happiness: 15, smarts: 5 },
          relationshipDelta: 25,
        }),
      },
      {
        id: 'fight',
        label: 'Shove him & start a fight 🥊',
        apply: () => ({
          logText: 'Scraped knees, broken bike, and zero Rands to show for it 🤕',
          tone: 'bad',
          stats: { health: -10, happiness: -15 },
          relationshipDelta: -30,
        }),
      },
    ],
  },
  {
    id: 'fifty_25_fatima_ramadan',
    title: 'Teasing Fatima During Ramadan',
    emoji: '🌙',
    minAge: 10,
    maxAge: 45,
    description: 'Fatima is fasting for Ramadan and annoying kids keep waving chips right in her face 🌙',
    character: { name: 'Fatima Khan', gender: 'Female', race: 'Indian', personality: 'Normal', appearance: APP.indF1 },
    choices: [
      {
        id: 'defend',
        label: 'Tell them to show respect! 🛡️',
        apply: () => ({
          logText: 'Aweh! They backed off fast and Fatima invited you to Eid samoosas! 🌙',
          tone: 'milestone',
          stats: { happiness: 20, looks: 5 },
          relationshipDelta: 30,
        }),
      },
      {
        id: 'join_tease',
        label: 'Join in teasing her 😬',
        apply: () => ({
          logText: 'Mean move — Fatima glared sadly and decent mates called you out 😬',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -30,
        }),
      },
      {
        id: 'ignore',
        label: 'Walk away quietly 🚶',
        apply: () => ({
          logText: 'You kept out of it, though Fatima wished someone had spoken up 🚶',
          tone: 'normal',
          stats: { happiness: -5 },
        }),
      },
    ],
  },
  {
    id: 'fifty_26_omar_spaza_robbed',
    title: "Omar's Spaza Was Robbed!",
    emoji: '🏪',
    minAge: 11,
    maxAge: 85,
    description: 'Omar’s spaza got broken into last night and he thinks you distracted him while it happened! 😠',
    character: { name: 'Omar Maharaj', gender: 'Male', race: 'Indian', personality: 'Aggressive', ageOffset: 14, appearance: APP.indM1 },
    choices: [
      {
        id: 'prove_innocent',
        label: 'Show receipts & CCTV camera 📹',
        apply: () => ({
          logText: 'The street camera proved you were blocks away! Omar apologized & gave free cold drinks 📹',
          tone: 'good',
          stats: { smarts: 15, happiness: 15 },
          relationshipDelta: 20,
        }),
      },
      {
        id: 'apologize',
        label: 'Say sorry even though innocent 😬',
        apply: () => ({
          logText: 'Eish! Omar banned you from the spaza thinking you confessed! 😬',
          tone: 'bad',
          stats: { happiness: -20 },
          relationshipDelta: -30,
        }),
      },
      {
        id: 'fight',
        label: 'Yell back & shove shelves 🥊',
        apply: () => ({
          logText: 'Big brawl outside the spaza — bruised ribs and police called! 🤕',
          tone: 'bad',
          stats: { health: -10, happiness: -20 },
          relationshipDelta: -35,
        }),
      },
    ],
  },
  {
    id: 'fifty_27_tsholo_initiation',
    title: 'Cultural Heritage Talk',
    emoji: '🇿🇦',
    minAge: 12,
    maxAge: 25,
    description: 'Tsholo invites you to a respectful elders & youth talk about manhood, respect, and initiation traditions 🇿🇦',
    character: { name: 'Tsholo Mokoena', gender: 'Male', race: 'Black', personality: 'Smart', appearance: APP.blackM3 },
    choices: [
      {
        id: 'go',
        label: 'Go & listen respectfully 🙏',
        apply: () => ({
          logText: 'Deep wisdom from the elders! You left feeling grounded and proud 🧠',
          tone: 'good',
          stats: { smarts: 15, happiness: 10 },
          relationshipDelta: 25,
        }),
      },
      {
        id: 'refuse',
        label: 'Politely skip this weekend 🚶',
        apply: () => ({
          logText: 'Tsholo nodded "sharp sharp" and caught you up later over tea 🚶',
          tone: 'normal',
          stats: { happiness: 5 },
        }),
      },
      {
        id: 'laugh',
        label: 'Laugh & mock the tradition 😬',
        apply: () => ({
          logText: 'Disrespectful! Tsholo and the whole group shook their heads in disgust 😬',
          tone: 'bad',
          stats: { happiness: -15, looks: -10 },
          relationshipDelta: -30,
        }),
      },
    ],
  },
  {
    id: 'fifty_28_emma_self_harm',
    title: 'Emma Shows You Scars',
    emoji: '🩹',
    minAge: 12,
    maxAge: 35,
    description: 'Emma pulls up her sleeve quietly after class and shows fresh cuts: "Please don’t tell anyone..." 💔',
    character: { name: 'Emma Fourie', gender: 'Female', race: 'White', personality: 'Shy', appearance: APP.whiteF2 },
    choices: [
      {
        id: 'tell_adult',
        label: 'Tell a trusted counsellor/parent ❤️',
        apply: () => ({
          logText: 'You saved Emma’s wellbeing!! She got real professional help (+20 Health for Emma) ❤️',
          tone: 'milestone',
          stats: { health: 10, happiness: 10, smarts: 10 },
          relationshipDelta: 25,
        }),
      },
      {
        id: 'keep_secret',
        label: 'Keep secret & hug her daily 🤝',
        apply: () => ({
          logText: 'Eish, carrying that heavy secret scared you constantly without adult help 😢',
          tone: 'bad',
          stats: { happiness: -20 },
          relationshipDelta: 10,
        }),
      },
      {
        id: 'ignore',
        label: 'Pretend you didn’t see 😶',
        apply: () => ({
          logText: 'Emma shut down completely and felt invisible 😢',
          tone: 'bad',
          stats: { happiness: -25 },
          relationshipDelta: -30,
        }),
      },
    ],
  },
  {
    id: 'fifty_29_lukas_steal_checkers',
    title: 'Checkers Shoplift Dare',
    emoji: '🛒',
    minAge: 10,
    maxAge: 28,
    description: 'Lukas grins near the Checkers chocolate aisle: "Watch me stuff snacks in my hoodie — grab some too!" 🍫',
    character: { name: 'Lukas Pretorius', gender: 'Male', race: 'White', personality: 'Foolish', appearance: APP.whiteM1 },
    choices: [
      {
        id: 'steal',
        label: 'Stuff chocolates & bolt 🏃',
        apply: () => ({
          logText: 'ALARM!! Guard tackled you at the door — bruised arm and banned from the mall! 🚨',
          tone: 'bad',
          stats: { health: -10, happiness: -20, smarts: -10 },
        }),
      },
      {
        id: 'refuse',
        label: 'Refuse & pay at the till 🧠',
        apply: ({ money }) => ({
          logText: 'Sharp! You paid cleanly while Lukas got detained by security at the exit 🧠',
          tone: 'good',
          stats: { smarts: 10, happiness: 15 },
          moneyDelta: money >= 25 ? -25 : 0,
        }),
      },
      {
        id: 'distract_guard',
        label: 'Pull Lukas out before he steals 🤝',
        apply: () => ({
          logText: 'Good friend! You stopped Lukas from ruining his record over R30 chocolate 🤝',
          tone: 'good',
          stats: { smarts: 10, happiness: 10 },
          relationshipDelta: 15,
        }),
      },
    ],
  },
  {
    id: 'fifty_30_amanda_abuse',
    title: "Amanda's Secret Cry",
    emoji: '🆘',
    minAge: 10,
    maxAge: 25,
    description: 'Amanda whispers with a bruised arm: "My dad hits me whenever he gets angry... please help." 🆘',
    character: { name: 'Amanda Davids', gender: 'Female', race: 'Coloured', personality: 'Shy', appearance: APP.colF1 },
    choices: [
      {
        id: 'tell_teacher',
        label: 'Tell teacher & Childline 116 immediately 🆘',
        apply: () => ({
          logText: 'Life-changing courage!! Authorities stepped in immediately and got Amanda to safety (+25 Health)! ❤️',
          tone: 'milestone',
          stats: { health: 10, happiness: 25, smarts: 10 },
          relationshipDelta: 45,
        }),
      },
      {
        id: 'keep_secret',
        label: 'Keep it secret 😢',
        apply: () => ({
          logText: 'MAJOR regret — keeping quiet left Amanda in danger and broke your heart 😢',
          tone: 'bad',
          stats: { happiness: -30 },
        }),
      },
      {
        id: 'confront_dad',
        label: 'Go confront her dad alone ⚠️',
        apply: () => ({
          logText: 'Dangerous move! Her dad lashed out at you — always call trained authorities! 🤕',
          tone: 'bad',
          stats: { health: -25, happiness: -15 },
        }),
      },
    ],
  },
  {
    id: 'fifty_31_kevin_r1000_homework',
    title: "Kevin's R1,000 Bribe",
    emoji: '💰',
    minAge: 12,
    maxAge: 22,
    description: 'Rich kid Kevin flashes ten R100 notes: "Write my entire project tonight and this R1,000 is yours!" 💰',
    character: { name: 'Kevin van der Merwe', gender: 'Male', race: 'White', personality: 'Popular', appearance: APP.whiteM2 },
    choices: [
      {
        id: 'do_it',
        label: 'Do his project for R1,000 💵',
        apply: () => ({
          logText: 'R1,000 richer!! Though you pulled an all-nighter and got caught copying your own style 😬',
          tone: 'normal',
          stats: { smarts: -10, happiness: 10 },
          moneyDelta: 1000,
          relationshipDelta: 20,
        }),
      },
      {
        id: 'refuse',
        label: 'Refuse & study your own work 🧠',
        apply: () => ({
          logText: 'Clean conscience! You topped your class while Kevin scrambled with AI slop 🧠',
          tone: 'good',
          stats: { smarts: 15, happiness: 15 },
        }),
      },
      {
        id: 'tell_teacher',
        label: 'Report the bribe to teacher 🏫',
        apply: () => ({
          logText: 'Teacher praised your integrity, though Kevin’s squad called you a snitch 🏫',
          tone: 'normal',
          stats: { smarts: 10, happiness: -10 },
          relationshipDelta: -25,
        }),
      },
    ],
  },
  {
    id: 'fifty_32_nompumelelo_faints',
    title: 'Nompumelelo Faints in Assembly!',
    emoji: '🏥',
    minAge: 10,
    maxAge: 20,
    description: 'Thud! Standing beside you in assembly, Nompumelelo faints onto the tarmac from hunger! 🏥',
    character: { name: 'Nompumelelo Nkosi', gender: 'Female', race: 'Black', personality: 'Shy', appearance: APP.blackF2 },
    choices: [
      {
        id: 'help_her',
        label: 'Catch her & give sweet tea ❤️',
        apply: () => ({
          logText: 'Quick hands!! You cushioned her fall and got her glucose — +20 Health & +20 Happiness! ❤️',
          tone: 'milestone',
          stats: { health: 20, happiness: 20 },
          relationshipDelta: 40,
        }),
      },
      {
        id: 'get_nurse',
        label: 'Sprint to fetch the nurse 🏃',
        apply: () => ({
          logText: 'Nurse arrived in 60 seconds with food and water — well handled! 🏃',
          tone: 'good',
          stats: { health: 15, happiness: 15, smarts: 5 },
          relationshipDelta: 25,
        }),
      },
      {
        id: 'laugh',
        label: 'Giggle nervously 😬',
        apply: () => ({
          logText: 'Whole row stared at you in disgust — shame on you! 😬',
          tone: 'bad',
          stats: { happiness: -25, looks: -10 },
        }),
      },
    ],
  },
  {
    id: 'fifty_33_tyler_tiktok',
    title: 'Tyler Posts Embarrassing Video!',
    emoji: '📱',
    minAge: 11,
    maxAge: 45,
    description: 'Tyler filmed you tripping face-first into a puddle and it has 50,000 views on Mzansi TikTok! 📱',
    character: { name: 'Tyler Abrahams', gender: 'Male', race: 'Coloured', personality: 'Popular', appearance: APP.colM1 },
    choices: [
      {
        id: 'confront',
        label: 'Confront Tyler to delete it 😤',
        apply: () => ({
          logText: 'MAJOR stress! He laughed and pinned it to his profile — everyone at school saw it 😭',
          tone: 'bad',
          stats: { happiness: -30, looks: -5 },
          relationshipDelta: -30,
        }),
      },
      {
        id: 'report',
        label: 'Report video for bullying 🛡️',
        apply: () => ({
          logText: 'TikTok took it down in an hour and Tyler got a warning! 🛡️',
          tone: 'good',
          stats: { happiness: 5, smarts: 10 },
        }),
      },
      {
        id: 'ignore_laugh',
        label: 'Laugh it off in the comments 😂',
        apply: () => ({
          logText: 'Power move! Owning the joke turned everyone from laughing AT you to laughing WITH you 😂',
          tone: 'good',
          stats: { happiness: 15, looks: 10 },
        }),
      },
    ],
  },
  {
    id: 'fifty_34_ayanda_walk_home',
    title: 'Dark Street Walk Home',
    emoji: '🌙',
    minAge: 12,
    maxAge: 55,
    description: 'Load shedding plunged the whole street into pitch black — Ayanda asks if you can walk her home safely 🌙',
    character: { name: 'Ayanda Mokoena', gender: 'Female', race: 'Black', personality: 'Feminist', appearance: APP.blackF1 },
    choices: [
      {
        id: 'walk_her',
        label: 'Walk her right to her gate 🛡️',
        apply: () => ({
          logText: 'Gentleman / true friend! Good brisk walk and Ayanda couldn’t stop smiling! ❤️',
          tone: 'milestone',
          stats: { health: 10, happiness: 20 },
          relationshipDelta: 40,
        }),
      },
      {
        id: 'call_taxi',
        label: 'Order & pay her safe Bolt (-R80) 🚕',
        apply: ({ money }) => ({
          logText: 'Tracked her ride all the way home safely — Ayanda felt truly cared for 🚕',
          tone: 'good',
          stats: { happiness: 15, smarts: 5 },
          moneyDelta: money >= 80 ? -80 : 0,
          relationshipDelta: 30,
        }),
      },
      {
        id: 'say_far',
        label: 'Say "Eish, it’s too far" 😔',
        apply: () => ({
          logText: 'Ayanda looked hurt walking into the dark alone 😔',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -25,
        }),
      },
    ],
  },
  {
    id: 'fifty_35_jason_drunk_driving',
    title: 'Jason Wants to Drive Drunk!',
    emoji: '🚗',
    minAge: 14,
    maxAge: 65,
    description: 'Jason stumbles to his car slurring words: "Get in bro, I drive way better after six beers!" 🚗',
    character: { name: 'Jason Davids', gender: 'Male', race: 'Coloured', personality: 'Foolish', appearance: APP.colM2 },
    choices: [
      {
        id: 'get_in',
        label: 'Get in the car anyway 🚗',
        apply: () => ({
          logText: 'MAJOR CRASH!! Jason wrapped the car around a streetlight — hospital stay! 🏥',
          tone: 'bad',
          stats: { health: -50, happiness: -30 },
        }),
      },
      {
        id: 'refuse',
        label: 'Refuse & take a safe ride 🛡️',
        apply: () => ({
          logText: 'Smart!! You refused to risk your life and got home safe (+20 Health)! 🛡️',
          tone: 'good',
          stats: { health: 20, smarts: 15, happiness: 15 },
        }),
      },
      {
        id: 'take_keys',
        label: 'Take his keys & call an Uber 🔑',
        apply: () => ({
          logText: 'You probably saved two lives tonight! Jason thanked you sober the next morning 🔑',
          tone: 'milestone',
          stats: { health: 20, happiness: 25, smarts: 15 },
          relationshipDelta: 35,
        }),
      },
    ],
  },
  {
    id: 'fifty_36_melody_dog_dies',
    title: "Melody's Dog Passed Away",
    emoji: '🐶',
    minAge: 10,
    maxAge: 80,
    description: 'Melody sits on her porch holding her dog’s collar crying — her loyal pup passed away this morning 🐶',
    character: { name: 'Melody Botha', gender: 'Female', race: 'White', personality: 'Kind', appearance: APP.whiteF1 },
    choices: [
      {
        id: 'comfort',
        label: 'Sit & comfort her warmly ❤️',
        apply: () => ({
          logText: 'You listened to Melody share every cute memory — she thanked you with all her heart ❤️',
          tone: 'good',
          stats: { happiness: 20 },
          relationshipDelta: 35,
        }),
      },
      {
        id: 'just_a_dog',
        label: 'Say "Relax, it’s just a dog" 😬',
        apply: () => ({
          logText: 'Ouch! Melody slammed the door and cried harder — terrible timing 😬',
          tone: 'bad',
          stats: { happiness: -25 },
          relationshipDelta: -40,
        }),
      },
      {
        id: 'buy_puppy',
        label: 'Bring framed photo & treats (-R250) 🐾',
        apply: ({ money }) => ({
          logText: 'Thoughtful gesture! Melody framed the photo right on her bedside table 🐾',
          tone: 'milestone',
          stats: { happiness: 25 },
          moneyDelta: money >= 250 ? -250 : 0,
          relationshipDelta: 40,
        }),
      },
    ],
  },
  {
    id: 'fifty_37_sibusiso_hiv',
    title: "Sibusiso's Brave Confession",
    emoji: '🎗️',
    minAge: 14,
    maxAge: 70,
    description: 'Sibusiso trusts you with a secret in tears: "I just tested HIV positive... I’m terrified everyone will reject me." 🎗️',
    character: { name: 'Sibusiso Khumalo', gender: 'Male', race: 'Black', personality: 'Kind', appearance: APP.blackM3 },
    choices: [
      {
        id: 'support',
        label: 'Hug him & encourage clinic ARVs ❤️',
        apply: () => ({
          logText: 'MAJOR loyalty!! Sibusiso smiled through tears knowing he has a true friend forever ❤️',
          tone: 'milestone',
          stats: { happiness: 25, smarts: 10 },
          relationshipDelta: 45,
        }),
      },
      {
        id: 'spread_rumor',
        label: 'Tell other kids behind his back 🐍',
        apply: () => ({
          logText: 'Unforgivable betrayal! Everyone found out you leaked a medical secret and cut you off 🐍',
          tone: 'bad',
          stats: { happiness: -30, looks: -20 },
          relationshipDelta: -60,
        }),
      },
      {
        id: 'ignore',
        label: 'Step back awkwardly 😶',
        apply: () => ({
          logText: 'Sibusiso walked away feeling even more isolated 😢',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -25,
        }),
      },
    ],
  },
  {
    id: 'fifty_38_chloe_nudes',
    title: 'Risky Photo Request',
    emoji: '📵',
    minAge: 13,
    maxAge: 45,
    description: 'Chloe texts you late at night: "Send me nudes right now, I promise I won’t screenshot 😉" 📵',
    character: { name: 'Chloe Wong', gender: 'Female', race: 'Asian', personality: 'Popular', appearance: APP.asianF1 },
    choices: [
      {
        id: 'send',
        label: 'Send the photos 😳',
        apply: () => ({
          logText: 'MAJOR NIGHTMARE!! Someone leaked them in a group chat — total panic! 😭',
          tone: 'bad',
          stats: { happiness: -30, looks: -15 },
        }),
      },
      {
        id: 'refuse',
        label: 'Refuse firmly — "Never on phones!" 🧠',
        apply: () => ({
          logText: 'Smartest boundary! Zero regrets and zero blackmail risk 🧠',
          tone: 'good',
          stats: { smarts: 20, happiness: 15 },
        }),
      },
      {
        id: 'block',
        label: 'Block immediately 🔒',
        apply: () => ({
          logText: 'Clean block! Protected your future and went straight to sleep 🔒',
          tone: 'good',
          stats: { smarts: 20, happiness: 10 },
        }),
      },
    ],
  },
  {
    id: 'fifty_39_dineo_brother_hospital',
    title: "Dineo's Brother in Hospital",
    emoji: '🏥',
    minAge: 11,
    maxAge: 75,
    description: 'Dineo texts shaken: "My brother is in Steve Biko Hospital after a mugging stabbing..." 🏥',
    character: { name: 'Dineo Mahlangu', gender: 'Female', race: 'Black', personality: 'Kind', appearance: APP.blackF2 },
    choices: [
      {
        id: 'visit',
        label: 'Visit him with fruit & prayers 🍇',
        apply: () => ({
          logText: 'He pulled through! Visiting lifted the whole family’s spirits 🍇',
          tone: 'good',
          stats: { happiness: 15, health: 5 },
          relationshipDelta: 35,
        }),
      },
      {
        id: 'give_money',
        label: 'Send R100 for hospital snacks 💵',
        apply: ({ money }) => ({
          logText: 'Dineo thanked you deeply for helping their family during a scary week 💵',
          tone: 'good',
          stats: { happiness: 15 },
          moneyDelta: money >= 100 ? -100 : 0,
          relationshipDelta: 30,
        }),
      },
      {
        id: 'ignore',
        label: 'Leave her on read 📵',
        apply: () => ({
          logText: 'Eish, cold silence during a crisis ended your friendship 😢',
          tone: 'bad',
          stats: { happiness: -20 },
          relationshipDelta: -35,
        }),
      },
    ],
  },
  {
    id: 'fifty_40_werner_racist_comment',
    title: 'Werner Makes Racist Remark',
    emoji: '🗣️',
    minAge: 10,
    maxAge: 65,
    description: 'Werner mutters a nasty racist comment loud enough for half the room to hear 😠',
    character: { name: 'Werner Kruger', gender: 'Male', race: 'White', personality: 'Aggressive', appearance: APP.whiteM1 },
    choices: [
      {
        id: 'call_out',
        label: 'Call him out strongly 🗣️',
        apply: () => ({
          logText: 'Aweh!! Everybody backed you up — Rainbow Nation doesn’t tolerate racism! (+25 Reputation) 🇿🇦',
          tone: 'milestone',
          stats: { looks: 25, happiness: 20, smarts: 5 },
          relationshipDelta: 25,
        }),
      },
      {
        id: 'report',
        label: 'Report him to the teacher / HR 📝',
        apply: () => ({
          logText: 'Werner got formal disciplinary action — clean justice 📝',
          tone: 'good',
          stats: { smarts: 10, looks: 15, happiness: 10 },
        }),
      },
      {
        id: 'laugh',
        label: 'Chuckle awkwardly 😬',
        apply: () => ({
          logText: 'Eish!! Laughing at racism made everyone disgusted with you too 😬',
          tone: 'bad',
          stats: { happiness: -15, looks: -20 },
          relationshipDelta: -30,
        }),
      },
    ],
  },
  {
    id: 'fifty_41_khaya_house_burns',
    title: "Khaya Lost Everything in Fire",
    emoji: '🏠',
    minAge: 10,
    maxAge: 85,
    description: 'Khaya’s family home burned down last night — they escaped safely, mara lost all clothes and books 💔',
    character: { name: 'Khaya Mokoena', gender: 'Male', race: 'Black', personality: 'Normal', appearance: APP.blackM2 },
    choices: [
      {
        id: 'donate',
        label: 'Donate clothes & R200 ❤️',
        apply: ({ money }) => ({
          logText: 'True Ubuntu!! Khaya hugged you crying in your spare jacket ❤️',
          tone: 'milestone',
          stats: { happiness: 30 },
          moneyDelta: money >= 200 ? -200 : 0,
          relationshipDelta: 40,
        }),
      },
      {
        id: 'fundraise',
        label: 'Organize a WhatsApp collection 💰',
        apply: () => ({
          logText: 'Raised R4,500 from the community in two days — Khaya’s family wept with joy! 💰',
          tone: 'milestone',
          stats: { happiness: 30, smarts: 10 },
          relationshipDelta: 45,
        }),
      },
      {
        id: 'ignore',
        label: 'Say shame & move on 😔',
        apply: () => ({
          logText: 'You felt guilty seeing everyone else rally around Khaya while you did nothing 😔',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -20,
        }),
      },
    ],
  },
  {
    id: 'fifty_42_lesego_bursary',
    title: 'Lesego Wins Full Bursary!',
    emoji: '🎓',
    minAge: 14,
    maxAge: 25,
    description: 'Lesego just won a prestigious university bursary, and jealous friends start whispering behind her back 🎓',
    character: { name: 'Lesego Dlamini', gender: 'Female', race: 'Black', personality: 'Smart', appearance: APP.blackF3 },
    choices: [
      {
        id: 'celebrate',
        label: 'Throw a celebratory hug & cheer! 🎉',
        apply: () => ({
          logText: 'Real friends clap loudest!! Lesego promised to share every study tip with you 🎉',
          tone: 'milestone',
          stats: { happiness: 20, smarts: 10 },
          relationshipDelta: 35,
        }),
      },
      {
        id: 'support',
        label: 'Shut down the jealous gossip 🛡️',
        apply: () => ({
          logText: 'Lesego heard you defending her and called you family for life ❤️',
          tone: 'good',
          stats: { happiness: 15, looks: 5 },
          relationshipDelta: 35,
        }),
      },
      {
        id: 'be_jealous',
        label: 'Join the salty whispers 😒',
        apply: () => ({
          logText: 'Jealousy only poisoned your own mood while Lesego kept winning 😒',
          tone: 'bad',
          stats: { happiness: -15 },
          relationshipDelta: -30,
        }),
      },
    ],
  },
  {
    id: 'fifty_43_marcus_fight_girl',
    title: 'Marcus Wants a Fight!',
    emoji: '🥊',
    minAge: 12,
    maxAge: 50,
    description: 'Marcus blocks your path heated up: "Stay away from my girl or let’s settle this right now!" 🥊',
    character: { name: 'Marcus Jacobs', gender: 'Male', race: 'Coloured', personality: 'Aggressive', appearance: APP.colM1 },
    choices: [
      {
        id: 'fight',
        label: 'Throw hands 🥊',
        apply: () => ({
          logText: 'Eish!! Black eye, split lip, and bruised ribs — painful scrap! 🤕',
          tone: 'bad',
          stats: { health: -25, happiness: -15, looks: -5 },
          relationshipDelta: -25,
        }),
      },
      {
        id: 'talk_out',
        label: 'Clear up the misunderstanding 🧠',
        apply: () => ({
          logText: 'Calm words won! Turns out it was a fake screenshot and Marcus dapped you up 🤝',
          tone: 'good',
          stats: { smarts: 20, happiness: 15 },
          relationshipDelta: 20,
        }),
      },
      {
        id: 'walk_away',
        label: 'Walk away unbothered 🚶',
        apply: () => ({
          logText: 'Zero injuries, zero detention — wise move walking past the noise 🚶',
          tone: 'good',
          stats: { smarts: 15, health: 5 },
        }),
      },
    ],
  },
  {
    id: 'fifty_44_thabo_carwash_job',
    title: 'Thabo Offers Car Wash Job',
    emoji: '🧽',
    minAge: 11,
    maxAge: 65,
    description: 'Thabo waves you over to his corner car wash: "Howzit! Help me wash cars today for R150?" 🧽',
    character: { name: 'Thabo Sithole', gender: 'Male', race: 'Black', personality: 'Normal', appearance: APP.blackM2 },
    choices: [
      {
        id: 'accept',
        label: 'Accept R150 & start scrubbing! 🧽',
        apply: () => ({
          logText: 'Yebo! Washed six cars jamming to Amapiano and walked home with R150 cash! 💰',
          tone: 'good',
          stats: { happiness: 15, health: 5 },
          moneyDelta: 150,
          relationshipDelta: 15,
        }),
      },
      {
        id: 'negotiate',
        label: 'Negotiate R200 incl. interiors 🧠',
        apply: () => ({
          logText: 'Sharp hustle!! Thabo respected the pitch and paid R200 cash! 🤑',
          tone: 'milestone',
          stats: { smarts: 10, happiness: 20 },
          moneyDelta: 200,
          relationshipDelta: 20,
        }),
      },
      {
        id: 'refuse',
        label: 'Say no thanks & rest 🛋️',
        apply: () => ({
          logText: 'Relaxed indoors, though missed out on easy weekend cash 🛋️',
          tone: 'normal',
          stats: { happiness: -5 },
        }),
      },
    ],
  },
  {
    id: 'fifty_45_naledi2_funeral',
    title: "Naledi's Mom Passed Away",
    emoji: '🕯️',
    minAge: 10,
    maxAge: 85,
    description: 'Heartbreaking news — Naledi’s beloved mother passed away and the funeral is this Saturday 🕯️',
    character: { name: 'Naledi Molefe', gender: 'Female', race: 'Black', personality: 'Kind', appearance: APP.blackF1 },
    choices: [
      {
        id: 'attend',
        label: 'Attend the funeral & stand by her 🕯️',
        apply: () => ({
          logText: 'Heavy tears, warm hugs, and lifelong gratitude — Naledi held your hand all morning 🕯️',
          tone: 'milestone',
          stats: { happiness: -10 },
          relationshipDelta: 50,
        }),
      },
      {
        id: 'send_flowers',
        label: 'Send flowers & meal (-R150) 💐',
        apply: ({ money }) => ({
          logText: 'Thoughtful gesture when Naledi needed comfort most 💐',
          tone: 'normal',
          stats: { happiness: -15 },
          moneyDelta: money >= 150 ? -150 : 0,
          relationshipDelta: 25,
        }),
      },
      {
        id: 'ignore',
        label: 'Skip & don’t reach out 😔',
        apply: () => ({
          logText: 'MAJOR heartbreak — Naledi never forgave the silence during her darkest week 😔',
          tone: 'bad',
          stats: { happiness: -25 },
          relationshipDelta: -50,
        }),
      },
    ],
  },
  {
    id: 'fifty_46_petrus_roof_jump',
    title: 'Petrus Roof Jump Dare!',
    emoji: '⚠️',
    minAge: 10,
    maxAge: 35,
    description: 'Petrus climbs onto the school roof pointing at the bushes: "Jump down for R500, chicken!!" ⚠️',
    character: { name: 'Petrus Botha', gender: 'Male', race: 'White', personality: 'Foolish', appearance: APP.whiteM1 },
    choices: [
      {
        id: 'jump',
        label: 'Jump off the roof! ⚠️',
        apply: () => ({
          logText: 'MAJOR INJURY!! Snapped ankle, cracked ribs, and weeks in hospital! 🏥',
          tone: 'bad',
          stats: { health: -60, happiness: -30 },
        }),
      },
      {
        id: 'refuse',
        label: 'Refuse — "My bones aren’t R500!" 🧠',
        apply: () => ({
          logText: 'Smartest call! Kept both ankles intact while Petrus climbed back down embarrassed 🧠',
          tone: 'good',
          stats: { smarts: 15, health: 10, happiness: 15 },
        }),
      },
      {
        id: 'dare_back',
        label: 'Tell him to get down safe 🤝',
        apply: () => ({
          logText: 'You talked Petrus off the ledge before he broke his own leg 🤝',
          tone: 'good',
          stats: { smarts: 15, happiness: 10 },
          relationshipDelta: 15,
        }),
      },
    ],
  },
  {
    id: 'fifty_47_zara_steals_lunch',
    title: 'Zara Took Your Lunch!',
    emoji: '🥪',
    minAge: 10,
    maxAge: 22,
    description: 'You catch Zara grabbing your lunchbox — she looks frail and hasn’t eaten since yesterday 😔',
    character: { name: 'Zara Patel', gender: 'Female', race: 'Indian', personality: 'Shy', appearance: APP.indF2 },
    choices: [
      {
        id: 'share',
        label: 'Share half & sit with her ❤️',
        apply: () => ({
          logText: 'Shame, Zara ate gratefully and told you everything — warm heart ❤️',
          tone: 'good',
          stats: { happiness: 15, health: 2 },
          relationshipDelta: 35,
        }),
      },
      {
        id: 'report',
        label: 'Report her to the teacher 🗣️',
        apply: () => ({
          logText: 'Zara burst into tears in front of class — felt awkward getting your food back 😢',
          tone: 'bad',
          stats: { happiness: -10 },
          relationshipDelta: -25,
        }),
      },
      {
        id: 'fight',
        label: 'Yell & yank it back 😠',
        apply: () => ({
          logText: 'Food spilled on the floor and nobody ate anything — eish! 😠',
          tone: 'bad',
          stats: { happiness: -15, health: -5 },
          relationshipDelta: -30,
        }),
      },
    ],
  },
  {
    id: 'fifty_48_katlego_expelled',
    title: 'Katlego Blames You!',
    emoji: '😤',
    minAge: 11,
    maxAge: 22,
    description: 'Katlego just got expelled for something wild and texts everyone blaming YOU! 😤',
    character: { name: 'Katlego Mokoena', gender: 'Male', race: 'Black', personality: 'Foolish', appearance: APP.blackM1 },
    choices: [
      {
        id: 'defend',
        label: 'Show screenshots & defend truth 🧠',
        apply: () => ({
          logText: 'Clean receipts! Everyone saw Katlego did it himself and respected your calm 🧠',
          tone: 'good',
          stats: { happiness: 10, smarts: 10 },
        }),
      },
      {
        id: 'apologize',
        label: 'Say sorry anyway 😬',
        apply: () => ({
          logText: 'Eish, apologizing convinced half the grade you were actually in on it! 😬',
          tone: 'bad',
          stats: { happiness: -20 },
        }),
      },
      {
        id: 'ignore',
        label: 'Ignore the noise & stay focused 🧘',
        apply: () => ({
          logText: 'Drama died in three days — kept your peace and grades up 🧘',
          tone: 'good',
          stats: { happiness: 10, smarts: 5 },
        }),
      },
    ],
  },
  {
    id: 'fifty_49_michelle_matric_cheat',
    title: 'Michelle Matric Cheat Plan',
    emoji: '📚',
    minAge: 14,
    maxAge: 20,
    description: 'Michelle whispers nervously: "Eish, I’m failing — sit next to me and let me copy in Matric finals!" 📚',
    character: { name: 'Michelle Steyn', gender: 'Female', race: 'White', personality: 'Normal', appearance: APP.whiteF2 },
    choices: [
      {
        id: 'study_together',
        label: 'Say no & study together all week! 🧠',
        apply: () => ({
          logText: 'Yebo!! You drilled past papers together and BOTH passed cleanly! (+25 Smarts) 🎓',
          tone: 'milestone',
          stats: { smarts: 25, happiness: 20 },
          relationshipDelta: 30,
        }),
      },
      {
        id: 'help_cheat',
        label: 'Slide your paper toward her 😬',
        apply: () => ({
          logText: 'Invigilator spotted your eyes moving — disqualified paper! (-15 Smarts) 😭',
          tone: 'bad',
          stats: { smarts: -15, happiness: -25 },
        }),
      },
      {
        id: 'refuse',
        label: 'Refuse politely 🤝',
        apply: () => ({
          logText: 'Protected your Matric certificate — Michelle understood after exams 🤝',
          tone: 'normal',
          stats: { smarts: 10, happiness: 5 },
        }),
      },
    ],
  },
  {
    id: 'fifty_50_you_bad_flu',
    title: 'Severe Flu Outbreak!',
    emoji: '🤒',
    minAge: 10,
    maxAge: 85,
    description: 'Eish!! You catch a brutal Pretoria flu — high fever, body aches, and stuck missing 2 weeks! 🤒',
    character: {
      name: 'You',
      gender: 'Male',
      race: 'Black',
      personality: 'Normal',
      isSelf: true,
      appearance: APP.blackM2,
    },
    choices: [
      {
        id: 'rest',
        label: 'Stay in bed, rest & drink fluids 🛏️',
        apply: () => ({
          logText: 'Lekker recovery! Two weeks of rest, soup, and Vitamin C healed you completely (+25 Health)! 💪',
          tone: 'good',
          stats: { health: 25, happiness: 15 },
        }),
      },
      {
        id: 'go_sick',
        label: 'Force yourself to school/work 🤒',
        apply: () => ({
          logText: 'Bad call!! Flu turned into chest bronchitis and knocked you down harder (-20 Health)! 🏥',
          tone: 'bad',
          stats: { health: -20, happiness: -15 },
        }),
      },
      {
        id: 'sangoma',
        label: 'Visit traditional healer / clinic (-R150) 🌿',
        apply: ({ money }) => ({
          logText: 'Steaming herbs, clinic meds, and good sleep fixed you right up (+20 Health)! 🌿',
          tone: 'good',
          stats: { health: 20, happiness: 15 },
          moneyDelta: money >= 150 ? -150 : 0,
        }),
      },
    ],
  },
];
