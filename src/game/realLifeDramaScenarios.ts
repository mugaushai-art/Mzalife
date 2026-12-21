import type { Gender } from './types';
import {
  CharacterMood,
  getCharacterVoiceLine,
  resolveCharacterProfile,
} from './personalityAndOffices';
import type { FiftyPersonality, FiftyRace, SituationCharacter } from './saFiftySituations';

export type DramaCategory = 'parent' | 'family' | 'friend' | 'partner' | 'crush' | 'street';

export type CharacterRoleTarget =
  | 'mama'
  | 'papa'
  | 'gogo'
  | 'little_brother'
  | 'big_sister'
  | 'cousin'
  | 'friend'
  | 'partner'
  | 'crush'
  | 'street_stranger';

export interface DramaPickContext {
  age: number;
  hasPartner: boolean;
  playerGender: Gender;
  money: number;
  ownedClothing: string[];
  streetShoesName?: string | null;
  crushReadyAfterBreakup: boolean;
  seenEvents: string[];
  lastEventId?: string;
}

export interface DramaApplyContext {
  age: number;
  money: number;
  smarts: number;
  looks: number;
  health: number;
  playerGender: Gender;
  partnerName: string | null;
  characterName: string;
}

export interface DramaOutcome {
  logText: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  stats?: Partial<{ health: number; happiness: number; smarts: number; looks: number }>;
  moneyDelta?: number;
  relationshipDelta?: number;
  npcMood?: CharacterMood;
  memoryNote?: string;
  streetCredDelta?: number;
  startDating?: boolean;
  breakUp?: boolean;
  triggerPregnancy?: boolean;
  grantClothingId?: string;
  removeShoesId?: boolean;
}

export interface DramaChoice {
  id: string;
  label: string;
  deathRisk?: number;
  jailRisk?: number;
  apply: (ctx: DramaApplyContext) => DramaOutcome;
}

export interface DramaScenarioDef {
  id: string;
  category: DramaCategory;
  minAge: number;
  maxAge: number;
  requiresPartner?: boolean;
  requiresSingle?: boolean;
  requiresCrushCooldownReady?: boolean;
  characterTarget: CharacterRoleTarget;
  fallbackCharacter: {
    name: string;
    gender: Gender;
    race: FiftyRace;
    personality: FiftyPersonality;
    ageOffset: number;
    mood?: string;
    traitsLabel?: string;
    speechLine?: string;
  };
  title: string;
  emoji: string;
  description: string | ((ctx: DramaPickContext) => string);
  choices: DramaChoice[];
}

const makeC = (
  id: string,
  category: DramaCategory,
  minAge: number,
  maxAge: number,
  characterTarget: CharacterRoleTarget,
  title: string,
  emoji: string,
  description: DramaScenarioDef['description'],
  choices: DramaChoice[],
  extra?: Partial<Pick<DramaScenarioDef, 'requiresPartner' | 'requiresSingle' | 'requiresCrushCooldownReady'>>
): DramaScenarioDef => {
  const fbMap: Record<CharacterRoleTarget, DramaScenarioDef['fallbackCharacter']> = {
    mama: { name: 'Mama', gender: 'Female', race: 'Black', personality: 'Kind', ageOffset: 26 },
    papa: { name: 'Papa', gender: 'Male', race: 'Black', personality: 'Funny', ageOffset: 28 },
    gogo: { name: 'Gogo', gender: 'Female', race: 'Black', personality: 'Smart', ageOffset: 58 },
    little_brother: { name: 'Little Brother', gender: 'Male', race: 'Black', personality: 'Funny', ageOffset: -1 },
    big_sister: { name: 'Big Sister', gender: 'Female', race: 'Black', personality: 'Feminist', ageOffset: 3 },
    cousin: { name: 'Cousin', gender: 'Male', race: 'Black', personality: 'Street Smart', ageOffset: 1 },
    friend: { name: 'Sipho', gender: 'Male', race: 'Black', personality: 'Street Smart', ageOffset: 0 },
    partner: { name: 'Naledi', gender: 'Female', race: 'Black', personality: 'Kind', ageOffset: 0 },
    crush: { name: 'Thandi', gender: 'Female', race: 'Black', personality: 'Popular', ageOffset: 0 },
    street_stranger: { name: 'Chad', gender: 'Male', race: 'Coloured', personality: 'Popular', ageOffset: 1 },
  };
  return {
    id,
    category,
    minAge,
    maxAge,
    characterTarget,
    fallbackCharacter: fbMap[characterTarget],
    title,
    emoji,
    description,
    choices,
    ...extra,
  };
};

// ───────────────────────────────────────────────────────────────────────────
// 1. REAL PARENTS INTERACTIONS (22 SCENARIOS) — MAMA, PAPA, GOGO
// ───────────────────────────────────────────────────────────────────────────
export const PARENT_DRAMA_SCENARIOS: DramaScenarioDef[] = [
  makeC(
    'par_spaza_bread',
    'parent',
    6,
    24,
    'mama',
    'Bread Run to Spaza',
    '🍞',
    'Mama wipes her hands and says: "Go buy brown bread at the spaza right now before supper!"',
    [
      {
        id: 'go_spaza',
        label: 'Go buy bread 🍞',
        apply: () => ({
          logText: 'You jogged to the spaza and brought fresh brown bread + R5 change! Mama beamed with pride.',
          tone: 'good',
          stats: { happiness: 6, health: 2 },
          moneyDelta: 5,
          relationshipDelta: 10,
          npcMood: 'Happy',
          memoryNote: 'Helped Mama buy bread at the spaza without complaining.',
        }),
      },
      {
        id: 'say_busy',
        label: "Say I'm busy 📱",
        apply: () => ({
          logText: 'You told Mama you are busy — she threw a wooden spoon glare across the kitchen!',
          tone: 'bad',
          stats: { happiness: -8 },
          relationshipDelta: -12,
          npcMood: 'Angry',
          memoryNote: 'Refused to go to the spaza when Mama asked.',
        }),
      },
      {
        id: 'send_bro',
        label: 'Send Little Brother 🏃',
        apply: () => ({
          logText: 'You sent Little Brother to the spaza. He ate half the crust on the way back, and Mama caught you!',
          tone: 'normal',
          stats: { happiness: 2 },
          relationshipDelta: -4,
          npcMood: 'Stressed',
          memoryNote: 'Made Little Brother run your spaza errand.',
        }),
      },
    ]
  ),
  makeC(
    'par_papa_drunk',
    'parent',
    8,
    30,
    'papa',
    'Papa Comes Home Late',
    '🍺',
    'It is 11pm and Papa stumbles through the front gate smelling like tavern beer.',
    [
      {
        id: 'help_papa',
        label: 'Help him inside 🤝',
        apply: () => ({
          logText: 'You quietly fetched Papa water and helped him to bed. He whispered "Thank you my child."',
          tone: 'good',
          stats: { happiness: 4, smarts: 2 },
          relationshipDelta: 14,
          npcMood: 'Happy',
          memoryNote: 'Helped Papa inside quietly when he came home drunk.',
        }),
      },
      {
        id: 'ignore_papa',
        label: 'Ignore & stay in room 🚪',
        apply: () => ({
          logText: 'You stayed behind your bedroom door while Papa knocked over a chair in the lounge.',
          tone: 'normal',
          stats: { happiness: -6 },
          relationshipDelta: -6,
          npcMood: 'Sad',
          memoryNote: 'Ignored Papa at the door.',
        }),
      },
      {
        id: 'tell_mama',
        label: 'Tell Mama immediately 🗣️',
        apply: () => ({
          logText: 'You woke Mama up! Huge shouting echoed through the whole yard.',
          tone: 'bad',
          stats: { happiness: -10 },
          relationshipDelta: -10,
          npcMood: 'Angry',
          memoryNote: 'Reported Papa straight to Mama.',
        }),
      },
    ]
  ),
  makeC(
    'par_failed_test',
    'parent',
    7,
    19,
    'mama',
    'Mama Sees Failed Test',
    '📝',
    'Mama opens your school bag and pulls out a test paper marked 34% in bright red pen.',
    [
      {
        id: 'lie_marks',
        label: 'Lie about the marks 🤥',
        apply: () => ({
          logText: 'You claimed the teacher made an adding mistake — Mama checked the total and grounded you!',
          tone: 'bad',
          stats: { happiness: -12, smarts: -2 },
          relationshipDelta: -14,
          npcMood: 'Angry',
          memoryNote: 'Lied to Mama about failing a school test.',
        }),
      },
      {
        id: 'tell_truth',
        label: 'Tell the truth 🙏',
        apply: () => ({
          logText: 'You admitted you struggled in class. Mama sighed, sat down, and helped you make a study timetable.',
          tone: 'good',
          stats: { smarts: 5, happiness: 2 },
          relationshipDelta: 6,
          npcMood: 'Calm',
          memoryNote: 'Was honest with Mama about struggling on a test.',
        }),
      },
      {
        id: 'cry_promise',
        label: 'Cry & promise to study 😢',
        apply: () => ({
          logText: 'You broke into tears promising 80% next time. Mama hugged you tight and said "Okay, try harder."',
          tone: 'normal',
          stats: { happiness: -4, smarts: 3 },
          relationshipDelta: 4,
          npcMood: 'Sad',
          memoryNote: 'Cried and promised Mama better marks.',
        }),
      },
    ]
  ),
  makeC(
    'par_gogo_apartheid',
    'parent',
    7,
    35,
    'gogo',
    "Gogo's Apartheid Story",
    '🕯️',
    'During load shedding, Gogo lights a candle and begins telling real stories about growing up during apartheid.',
    [
      {
        id: 'listen_gogo',
        label: 'Listen carefully 👂',
        apply: () => ({
          logText: 'You listened to every word of Gogo’s history. She smiled warmly and slipped you R40.',
          tone: 'good',
          stats: { smarts: 7, happiness: 8 },
          moneyDelta: 40,
          relationshipDelta: 15,
          npcMood: 'Happy',
          memoryNote: 'Listened closely to Gogo’s apartheid stories.',
        }),
      },
      {
        id: 'fall_asleep',
        label: 'Fall asleep on couch 😴',
        apply: () => ({
          logText: 'Gogo tapped your shoulder with her walking stick! "Hayibo! Wake up when elders speak!"',
          tone: 'bad',
          stats: { happiness: -4 },
          relationshipDelta: -8,
          npcMood: 'Angry',
          memoryNote: 'Fell asleep while Gogo shared family history.',
        }),
      },
      {
        id: 'ask_questions',
        label: 'Ask deep questions ❓',
        apply: () => ({
          logText: 'Gogo lit up at your questions! You learned history they never put in textbooks.',
          tone: 'milestone',
          stats: { smarts: 10, happiness: 9 },
          relationshipDelta: 18,
          npcMood: 'Happy',
          memoryNote: 'Asked thoughtful questions about Gogo’s youth.',
        }),
      },
    ]
  ),
  makeC(
    'par_parents_fight',
    'parent',
    6,
    25,
    'mama',
    'Parents Are Fighting',
    '💔',
    'Loud voices echo from the kitchen — Mama and Papa are arguing hard about bills and stress.',
    [
      {
        id: 'intervene',
        label: 'Intervene calmly 🕊️',
        apply: () => ({
          logText: 'You stepped between them and asked them both to breathe. They paused, hugged you, and cooled down.',
          tone: 'good',
          stats: { happiness: 3, smarts: 4 },
          relationshipDelta: 12,
          npcMood: 'Calm',
          memoryNote: 'Helped calm down Mama and Papa during a big argument.',
        }),
      },
      {
        id: 'go_room',
        label: 'Go to your room 🎧',
        apply: () => ({
          logText: 'You put headphones on in your room and stared at the ceiling until things got quiet.',
          tone: 'bad',
          stats: { happiness: -10 },
          npcMood: 'Stressed',
        }),
      },
      {
        id: 'call_gogo',
        label: 'Call Gogo 👵🏾',
        apply: () => ({
          logText: 'Gogo walked into the lounge and silenced the room in 5 seconds flat! Respect restored.',
          tone: 'good',
          stats: { happiness: 5, smarts: 2 },
          relationshipDelta: 8,
          npcMood: 'Calm',
          memoryNote: 'Brought Gogo in to settle the house.',
        }),
      },
    ]
  ),
  makeC(
    'par_mama_r50_lunch',
    'parent',
    7,
    19,
    'mama',
    'Mama Gives R50 For Lunch',
    '💵',
    'Before school, Mama presses a crisp R50 note into your palm: "Eat properly today, okay my child?"',
    [
      {
        id: 'save_r50',
        label: 'Save the R50 🏦',
        apply: () => ({
          logText: 'You kept the R50 safe in your sock and drank water at break (+R50 Cash).',
          tone: 'good',
          moneyDelta: 50,
          stats: { smarts: 3, happiness: 2 },
          npcMood: 'Happy',
          memoryNote: 'Saved the R50 Mama gave you.',
        }),
      },
      {
        id: 'spend_tuckshop',
        label: 'Spend it on kota & snacks 🍔',
        apply: () => ({
          logText: 'You devoured a double-cheese kota and cool drink at break! Pure joy.',
          tone: 'good',
          stats: { happiness: 9, health: 3 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'share_friend',
        label: 'Share with hungry friend 🤝',
        apply: () => ({
          logText: 'You split the R50 with a classmate who forgot lunch. Mama heard and smiled!',
          tone: 'milestone',
          stats: { happiness: 10 },
          relationshipDelta: 12,
          npcMood: 'Happy',
          memoryNote: 'Shared lunch money generously.',
        }),
      },
    ]
  ),
  makeC(
    'par_papa_drive',
    'parent',
    14,
    24,
    'papa',
    'Papa Teaches You To Drive',
    '🚗',
    'Sunday afternoon on an empty stretch! Papa tosses you the bakkie keys: "Let us see your clutch control."',
    [
      {
        id: 'learn_drive',
        label: 'Learn carefully 🚙',
        apply: () => ({
          logText: 'Smooth gear shifts! Papa nodded proudly: "You are ready for your learner’s soon!"',
          tone: 'milestone',
          stats: { smarts: 6, happiness: 10 },
          relationshipDelta: 14,
          npcMood: 'Happy',
          memoryNote: 'Learned manual clutch control smoothly with Papa.',
        }),
      },
      {
        id: 'crash_gate',
        label: 'Hit the gas — CRASH! 💥',
        apply: () => ({
          logText: 'You popped the clutch straight into the dustbin & gate! Papa gripped his chest yelling "HAYIBO!"',
          tone: 'bad',
          stats: { health: -5, happiness: -12 },
          relationshipDelta: -14,
          npcMood: 'Angry',
          memoryNote: 'Crashed Papa’s car into the yard gate.',
        }),
      },
      {
        id: 'refuse_drive',
        label: 'Refuse — too scared 😅',
        apply: () => ({
          logText: 'You handed the keys back. Papa laughed softly: "No stress, next Sunday."',
          tone: 'normal',
          stats: { happiness: -2 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'par_gogo_sick',
    'parent',
    8,
    38,
    'gogo',
    'Gogo Is Sick',
    '🤒',
    'Gogo is coughing badly under heavy blankets and can barely lift her teacup.',
    [
      {
        id: 'care_gogo',
        label: 'Take care of her 🍵',
        apply: () => ({
          logText: 'You made Gogo warm lemon tea, fetched her pills, and stayed by her bed. She blessed you deeply!',
          tone: 'milestone',
          stats: { happiness: 10, smarts: 3 },
          relationshipDelta: 20,
          npcMood: 'Happy',
          memoryNote: 'Nursed Gogo gently when she was sick.',
        }),
      },
      {
        id: 'call_amb',
        label: 'Call ambulance / clinic 🚑',
        apply: () => ({
          logText: 'You acted fast and called medical help! Doctors treated Gogo’s chest infection in time.',
          tone: 'good',
          stats: { smarts: 6, happiness: 7 },
          relationshipDelta: 16,
          npcMood: 'Happy',
          memoryNote: 'Saved Gogo by calling medical help fast.',
        }),
      },
      {
        id: 'ignore_gogo',
        label: 'Ignore & go out 🚶',
        apply: () => ({
          logText: 'Mama found out you left sick Gogo alone! The whole family is furious at you.',
          tone: 'bad',
          stats: { happiness: -16 },
          relationshipDelta: -22,
          npcMood: 'Angry',
          memoryNote: 'Walked out while Gogo was seriously sick.',
        }),
      },
    ]
  ),
  makeC(
    'par_dishes_sink',
    'parent',
    6,
    24,
    'mama',
    'Dishes Mountain In Sink',
    '🍽️',
    'Mama gets off a long shift and sees last night’s pots piled high in the sink.',
    [
      {
        id: 'wash_dishes',
        label: 'Wash them right away 🧼',
        apply: () => ({
          logText: 'You scrubbed every pot shiny! Mama hugged you tight with tears of relief.',
          tone: 'good',
          stats: { happiness: 7, smarts: 2 },
          relationshipDelta: 12,
          npcMood: 'Happy',
          memoryNote: 'Washed all the pots before Mama had to ask twice.',
        }),
      },
      {
        id: 'blame_sibling',
        label: 'Blame Little Brother 👉',
        apply: () => ({
          logText: 'Little Brother snitched that you cooked noodles at midnight! Mama made you wash twice.',
          tone: 'bad',
          stats: { happiness: -8 },
          relationshipDelta: -10,
          npcMood: 'Angry',
          memoryNote: 'Lied and blamed Little Brother for dirty dishes.',
        }),
      },
      {
        id: 'sneak_out',
        label: 'Sneak out the back door 🏃',
        apply: () => ({
          logText: 'You dodged chores, though Mama locked the Wi-Fi password when you got back!',
          tone: 'bad',
          stats: { happiness: -5 },
          relationshipDelta: -8,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'par_load_shedding',
    'parent',
    6,
    30,
    'papa',
    'Stage 6 Load Shedding Night',
    '🕯️',
    'The power clicks off right at 7pm. Wi-Fi dies and Mama starts lighting candles.',
    [
      {
        id: 'braai_papa',
        label: 'Start a small fire with Papa 🔥',
        apply: () => ({
          logText: 'Family laughed around the mbawula fire telling jokes and roasting mielies!',
          tone: 'good',
          stats: { happiness: 11, health: 3 },
          relationshipDelta: 12,
          npcMood: 'Happy',
          memoryNote: 'Turned Stage 6 load shedding into family braai vibes.',
        }),
      },
      {
        id: 'complain_wifi',
        label: 'Complain nonstop about Wi-Fi 😤',
        apply: () => ({
          logText: 'Papa grumbled: "In 1992 we read by paraffin lamp! Stop whining."',
          tone: 'bad',
          stats: { happiness: -5 },
          relationshipDelta: -5,
          npcMood: 'Stressed',
        }),
      },
      {
        id: 'study_candle',
        label: 'Study by solar lamp 📚',
        apply: () => ({
          logText: 'Mama nodded proudly as you revised notes by candlelight!',
          tone: 'good',
          stats: { smarts: 6, happiness: 3 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
    ]
  ),
  makeC(
    'par_church_sunday',
    'parent',
    6,
    23,
    'mama',
    'Sunday 6AM Wake-Up',
    '⛪',
    'Sunday 6:00am sharp: Mama knocks loudly on your door singing a hymn — time for church!',
    [
      {
        id: 'dress_sharp',
        label: 'Iron clothes & go happily 👔',
        apply: () => ({
          logText: 'You looked sharp and enjoyed seven-colours Sunday lunch afterwards!',
          tone: 'good',
          stats: { happiness: 7, looks: 3, health: 2 },
          relationshipDelta: 12,
          npcMood: 'Happy',
          memoryNote: 'Dressed sharp for Sunday service with family.',
        }),
      },
      {
        id: 'fake_sick',
        label: 'Fake a stomach ache 🤒',
        apply: () => ({
          logText: 'Gogo brought you bitter aloe juice instead of Sunday roast chicken! Karma.',
          tone: 'bad',
          stats: { happiness: -6 },
          relationshipDelta: -6,
          npcMood: 'Stressed',
        }),
      },
      {
        id: 'slip_out',
        label: 'Go out to play after service ⚽',
        apply: () => ({
          logText: 'Balanced church morning with neighbourhood soccer in the afternoon.',
          tone: 'normal',
          stats: { happiness: 6, health: 2 },
          relationshipDelta: 5,
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'par_papa_car_tools',
    'parent',
    8,
    26,
    'papa',
    'Hold The Torch Straight!',
    '🔦',
    'Papa’s head is under the car bonnet: "Hold the torch on the alternator, not on the roof!"',
    [
      {
        id: 'hold_steady',
        label: 'Hold steady & learn mechanics 🔧',
        apply: () => ({
          logText: 'You handed Papa the exact 10-spanner without dropping a screw! Papa gave you R100.',
          tone: 'good',
          moneyDelta: 100,
          stats: { smarts: 5, happiness: 7 },
          relationshipDelta: 14,
          npcMood: 'Happy',
          memoryNote: 'Mastered holding the torch steady while fixing Papa’s car.',
        }),
      },
      {
        id: 'shine_eyes',
        label: 'Shine torch in his face joking 😂',
        apply: () => ({
          logText: 'Papa squinted covered in grease: "You think this is TikTok?! Hold that light!"',
          tone: 'normal',
          stats: { happiness: 3 },
          relationshipDelta: -5,
          npcMood: 'Angry',
        }),
      },
      {
        id: 'walk_away',
        label: 'Say "Call a mechanic" 🚶',
        apply: () => ({
          logText: 'Papa muttered about kids today and fixed the fan belt solo.',
          tone: 'bad',
          stats: { happiness: -4 },
          relationshipDelta: -8,
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'par_gogo_muthi',
    'parent',
    5,
    28,
    'gogo',
    "Gogo's Bitter Winter Tea",
    '🍵',
    'You sneezed once and Gogo boiled a giant mug of dark Lengana herbal tea.',
    [
      {
        id: 'drink_all',
        label: 'Drink every drop 💪',
        apply: () => ({
          logText: 'Tasted like tree bark, cured your nose immediately! Gogo grinned: "Strong blood!"',
          tone: 'good',
          stats: { health: 9, happiness: 3 },
          relationshipDelta: 12,
          npcMood: 'Happy',
          memoryNote: 'Drank Gogo’s traditional tea without flinching.',
        }),
      },
      {
        id: 'pour_plant',
        label: 'Pour into pot plant 🪴',
        apply: () => ({
          logText: 'Gogo noticed the empty mug in 4 seconds flat and poured you a double cup!',
          tone: 'bad',
          stats: { happiness: -5 },
          relationshipDelta: -6,
          npcMood: 'Angry',
        }),
      },
      {
        id: 'ask_recipe',
        label: 'Ask what herbs are inside 🌿',
        apply: () => ({
          logText: 'Gogo taught you traditional SA herbs passed down four generations.',
          tone: 'good',
          stats: { smarts: 6, health: 6 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
    ]
  ),
  makeC(
    'par_mama_tupperware',
    'parent',
    9,
    26,
    'mama',
    'The Missing Tupperware!',
    '🥡',
    'Mama narrows her eyes: "Where is my good Tupperware lid you took to school/work?"',
    [
      {
        id: 'replace_box',
        label: 'Confess & buy a new one 😅',
        apply: (ctx) => ({
          logText:
            ctx.money >= 60
              ? 'You spent R60 on a matching Tupperware set — Mama spared your life!'
              : 'You confessed bravely and helped clean the pantry instead.',
          tone: 'good',
          moneyDelta: ctx.money >= 60 ? -60 : 0,
          stats: { happiness: 3, smarts: 2 },
          relationshipDelta: 8,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'blame_friend',
        label: 'Say friend still has it 🤞',
        apply: () => ({
          logText: 'Mama said "Bring it back by Friday or eat out of foil!"',
          tone: 'normal',
          stats: { happiness: -3 },
          npcMood: 'Stressed',
        }),
      },
      {
        id: 'run_room',
        label: 'Bolt to your room 🏃',
        apply: () => ({
          logText: 'Mama yelled your full government name down the hallway!',
          tone: 'bad',
          stats: { happiness: -8 },
          relationshipDelta: -10,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'par_electricity_units',
    'parent',
    10,
    26,
    'mama',
    'Prepaid Meter Beeping!',
    '⚡',
    'BEEP-BEEP! Only 2 units left on the prepaid electricity box.',
    [
      {
        id: 'walk_buy_units',
        label: 'Run to spaza for tokens 🏃',
        apply: () => ({
          logText: 'You typed the 20-digit token in before the fridge shut down! Hero of the house.',
          tone: 'good',
          stats: { happiness: 6, smarts: 2 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'switch_geyser',
        label: 'Switch off geyser to save power 💡',
        apply: () => ({
          logText: 'Smart thinking! The units lasted all weekend until payday.',
          tone: 'good',
          stats: { smarts: 5, happiness: 2 },
          relationshipDelta: 8,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'keep_gaming',
        label: 'Keep TV & console blasting 🎮',
        apply: () => ({
          logText: 'CLICK — total darkness! Papa lectured the whole house for 40 minutes.',
          tone: 'bad',
          stats: { happiness: -10 },
          relationshipDelta: -10,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'par_papa_braai_tips',
    'parent',
    10,
    40,
    'papa',
    'Papa Guards The Braai Stand',
    '🥩',
    'Papa stands over the smoking Weber with tongs and cracks terrible dad jokes.',
    [
      {
        id: 'laugh_jokes',
        label: 'Laugh & hand him tongs 😂',
        apply: () => ({
          logText: 'Papa slipped you the juiciest piece of T-bone straight off the grid!',
          tone: 'good',
          stats: { happiness: 9, health: 4 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'take_tongs',
        label: 'Try take over flipping wors 🔥',
        apply: () => ({
          logText: 'Papa gasped: "Never touch another man’s braai tongs!" Then he smiled watching you cook.',
          tone: 'good',
          stats: { happiness: 7, smarts: 2 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'ignore_phone',
        label: 'Stay glued to your phone 📱',
        apply: () => ({
          logText: 'You missed the family banter and got the cold piece of pap.',
          tone: 'normal',
          stats: { happiness: -4 },
          relationshipDelta: -5,
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'par_curfew_late',
    'parent',
    12,
    22,
    'mama',
    'Home Past 10PM Curfew',
    '🕰️',
    'You creep up to the gate at 10:15pm and see the lounge light flick on — Mama is waiting.',
    [
      {
        id: 'apologize_mama',
        label: 'Apologize sincerely 🙏',
        apply: () => ({
          logText: 'Mama hugged you tight after lecturing: "Just text next time, I was worried sick."',
          tone: 'normal',
          stats: { happiness: 2 },
          relationshipDelta: 4,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'taxi_excuse',
        label: 'Blame Quantums & traffic 🚐',
        apply: () => ({
          logText: 'Mama shook her head: "I saw you laughing at the corner!" Curfew cut to 6pm.',
          tone: 'bad',
          stats: { happiness: -9 },
          relationshipDelta: -10,
          npcMood: 'Angry',
        }),
      },
      {
        id: 'climb_window',
        label: 'Try sneak through window 🪟',
        apply: () => ({
          logText: 'You knocked a flower pot right onto Papa’s toe! Grounded for two weeks.',
          tone: 'bad',
          stats: { health: -4, happiness: -12 },
          relationshipDelta: -14,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'par_gogo_pension',
    'parent',
    6,
    26,
    'gogo',
    "Gogo's Pension Day Treat",
    '💛',
    'Gogo just returned from town with groceries and calls you over secretly: "Here, R150 for my favourite."',
    [
      {
        id: 'buy_gogo_tea',
        label: 'Buy Gogo tea & rusks too ☕',
        apply: () => ({
          logText: 'Gogo teared up hugging you! You shared rusks together and kept R80 (+R80).',
          tone: 'milestone',
          moneyDelta: 80,
          stats: { happiness: 12 },
          relationshipDelta: 20,
          npcMood: 'Happy',
          memoryNote: 'Used pension gift to spoil Gogo right back.',
        }),
      },
      {
        id: 'save_all',
        label: 'Thank her & save R150 💰',
        apply: () => ({
          logText: 'Gogo smiled: "Smart child, save your cents." (+R150)',
          tone: 'good',
          moneyDelta: 150,
          stats: { happiness: 7, smarts: 2 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'spend_sweets',
        label: 'Blow it all at tuckshop 🍬',
        apply: () => ({
          logText: 'Sugar rush at max! Belly hurt a little later though.',
          tone: 'normal',
          stats: { happiness: 8, health: -2 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'par_report_card_pride',
    'parent',
    7,
    18,
    'mama',
    'Mama Checks Exercise Books',
    '📖',
    'Mama puts on her reading glasses and inspects every page of your homework.',
    [
      {
        id: 'show_work',
        label: 'Explain what you learned 🎓',
        apply: () => ({
          logText: 'Mama beamed! She told the whole family at dinner how hard you study.',
          tone: 'good',
          stats: { smarts: 6, happiness: 8 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'ask_reward',
        label: 'Ask for R100 reward 💵',
        apply: (ctx) => ({
          logText:
            ctx.smarts >= 60
              ? 'Mama laughed and handed you R100 for keeping your marks crisp!'
              : 'Mama said: "Finish 70% first, then ask for cash!"',
          tone: ctx.smarts >= 60 ? 'good' : 'normal',
          moneyDelta: ctx.smarts >= 60 ? 100 : 0,
          stats: { happiness: 4 },
          npcMood: ctx.smarts >= 60 ? 'Happy' : 'Neutral',
        }),
      },
      {
        id: 'hide_sloppy',
        label: 'Close book fast 😬',
        apply: () => ({
          logText: 'Mama spotted torn pages and made you rewrite them neatly.',
          tone: 'bad',
          stats: { smarts: 2, happiness: -6 },
          relationshipDelta: -5,
          npcMood: 'Stressed',
        }),
      },
    ]
  ),
  makeC(
    'par_mama_advice_adults',
    'parent',
    18,
    48,
    'mama',
    'Mama Checks If You Ate',
    '🍲',
    'Mama calls on WhatsApp video: "My child, did you cook real food or are you eating noodles again?"',
    [
      {
        id: 'send_ewallet',
        label: 'Send Mama R250 eWallet 💸',
        apply: (ctx) => {
          if (ctx.money < 250) {
            return {
              logText: 'You promised to send Mama something as soon as payday hits — she blessed you anyway ❤️',
              tone: 'good',
              stats: { happiness: 5 },
              relationshipDelta: 6,
              npcMood: 'Happy',
            };
          }
          return {
            logText: 'You sent Mama R250 eWallet! She prayed blessings over your entire week ❤️',
            tone: 'milestone',
            moneyDelta: -250,
            stats: { happiness: 14 },
            relationshipDelta: 22,
            npcMood: 'Happy',
            memoryNote: 'Sent Mama grocery money unasked.',
          };
        },
      },
      {
        id: 'show_pot',
        label: 'Show her a clean pot on stove 🍲',
        apply: () => ({
          logText: 'Mama clapped on video call: "Look at my grown chef!"',
          tone: 'good',
          stats: { health: 4, happiness: 8 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'admit_kota',
        label: 'Admit you bought a kota 🍔',
        apply: () => ({
          logText: 'Mama sighed loudly: "Come Sunday I am packing you Tupperware of stew!"',
          tone: 'normal',
          stats: { happiness: 3 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'par_papa_lobola_talk',
    'parent',
    17,
    38,
    'papa',
    "Papa's Grown-Up Talk",
    '🗣️',
    'Papa pours two glasses of juice and sits beside you: "Son/Daughter, money and respect are built slowly."',
    [
      {
        id: 'take_notes',
        label: 'Listen & take advice 🙏',
        apply: () => ({
          logText: 'Papa gave real wisdom about debt, savings, and choosing loyal friends.',
          tone: 'good',
          stats: { smarts: 7, happiness: 6 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'ask_capital',
        label: 'Ask him for R500 startup cash 😅',
        apply: () => ({
          logText: 'Papa chuckled: "I like the hustle! Here is R150, double it." (+R150)',
          tone: 'good',
          moneyDelta: 150,
          stats: { happiness: 7 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'brush_off',
        label: 'Say "Times have changed Papa" 🙄',
        apply: () => ({
          logText: 'Papa went quiet and sipped his tea.',
          tone: 'bad',
          stats: { happiness: -4 },
          relationshipDelta: -8,
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'par_family_meeting',
    'parent',
    10,
    40,
    'gogo',
    'Sunday Family Meeting',
    '🪑',
    'Everyone — Mama, Papa, Gogo, siblings & cousins — squeezes into the lounge for a serious family meeting.',
    [
      {
        id: 'speak_respect',
        label: 'Speak respectfully 🤝',
        apply: () => ({
          logText: 'Even Gogo nodded! You helped settle a house chore plan everyone agreed on.',
          tone: 'good',
          stats: { smarts: 4, happiness: 8 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'eat_biscuits',
        label: 'Stay quiet & eat Tennis biscuits 🍪',
        apply: () => ({
          logText: 'You survived the two-hour meeting peacefully with tea and biscuits.',
          tone: 'normal',
          stats: { happiness: 4 },
          npcMood: 'Neutral',
        }),
      },
      {
        id: 'argue_sis',
        label: 'Argue loudly with Big Sister 😤',
        apply: () => ({
          logText: 'Mama banned phones at the table! Chaos in the lounge.',
          tone: 'bad',
          stats: { happiness: -9 },
          relationshipDelta: -10,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
];

// ───────────────────────────────────────────────────────────────────────────
// 2. BROTHERS / SISTERS / COUSINS (10 SCENARIOS)
// ───────────────────────────────────────────────────────────────────────────
export const SIBLING_COUSIN_SCENARIOS: DramaScenarioDef[] = [
  makeC(
    'fam_bro_charger',
    'family',
    7,
    25,
    'little_brother',
    'Little Brother Stole Your Charger',
    '🔌',
    'Your battery is at 3% and Little Brother sprinted down the hall laughing with your charger!',
    [
      {
        id: 'tease_back',
        label: 'Chase him & wrestle it back 😂',
        apply: () => ({
          logText: 'You tackled him gently onto the couch and got your charger back laughing!',
          tone: 'good',
          stats: { happiness: 6 },
          relationshipDelta: 6,
          npcMood: 'Happy',
          memoryNote: 'Play-wrestled over the phone charger.',
        }),
      },
      {
        id: 'share_cable',
        label: 'Let him charge 20% first 🤝',
        apply: () => ({
          logText: 'Little Brother grinned: "Okay wait, you’re actually the best!"',
          tone: 'good',
          stats: { happiness: 7 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'tell_mama_charger',
        label: 'Report him to Mama 📣',
        apply: () => ({
          logText: 'Mama confiscated BOTH chargers for the night! Nobody won.',
          tone: 'bad',
          stats: { happiness: -8 },
          relationshipDelta: -10,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'fam_bro_food',
    'family',
    6,
    26,
    'little_brother',
    'He Ate Your Saved Fridge Food',
    '🍗',
    'You wrote YOUR NAME on the leftover chicken & chips — Little Brother is licking his fingers right next to the empty container!',
    [
      {
        id: 'confront_bro',
        label: 'Make him wash your dishes 🍽️',
        apply: () => ({
          logText: 'Fair justice! He grumbled while scrubbing the pot so you wouldn’t tell Mama.',
          tone: 'normal',
          stats: { happiness: 4 },
          relationshipDelta: 2,
          npcMood: 'Sad',
        }),
      },
      {
        id: 'laugh_kota',
        label: 'Laugh & split a snack 😄',
        apply: () => ({
          logText: 'He owed you a tuckshop ice lolly the next day! Brother bond +12.',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'hide_next',
        label: 'Hide snacks behind frozen peas next time 🧊',
        apply: () => ({
          logText: 'Clever! Nobody ever looks inside the frozen vegetable bag.',
          tone: 'normal',
          stats: { smarts: 3 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fam_sis_snitch',
    'family',
    8,
    24,
    'big_sister',
    'Big Sister Caught You Sneaking',
    '👀',
    'Big Sister folds her arms at the front gate: "I saw everything you did! Wait till I tell Mama!"',
    [
      {
        id: 'bribe_sis',
        label: 'Bribe her with R30 💵',
        apply: (ctx) => {
          if (ctx.money < 30) {
            return {
              logText: 'You had empty pockets — Big Sister still kept quiet after you promised to sweep the stoep.',
              tone: 'normal',
              stats: { happiness: 1 },
              npcMood: 'Neutral',
            };
          }
          return {
            logText: 'Big Sister pocketed R30: "I didn’t see nothing. Don’t try it again."',
            tone: 'normal',
            moneyDelta: -30,
            stats: { happiness: 4 },
            relationshipDelta: 6,
            npcMood: 'Happy',
            memoryNote: 'Paid Big Sister R30 to keep a secret from Mama.',
          };
        },
      },
      {
        id: 'beg_sis',
        label: 'Beg her please 🙏',
        apply: () => ({
          logText: 'Big Sister rolled her eyes: "Fine! Only because I protect my family. Go inside!"',
          tone: 'good',
          stats: { happiness: 4 },
          relationshipDelta: 8,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'dare_tell',
        label: 'Say "Go ahead and snitch!" 😤',
        apply: () => ({
          logText: 'She marched straight to Mama! Earful received.',
          tone: 'bad',
          stats: { happiness: -12 },
          relationshipDelta: -12,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'fam_sis_protect',
    'family',
    7,
    22,
    'big_sister',
    'Big Sister Has Your Back',
    '🛡️',
    'Older kids near the corner block your path — suddenly Big Sister storms down the road!',
    [
      {
        id: 'team_up_sis',
        label: 'Stand tall beside Big Sister 💪',
        apply: () => ({
          logText: 'Big Sister gave them ONE sharp stare and they backed off fast! Family protection 100%.',
          tone: 'milestone',
          stats: { happiness: 12 },
          relationshipDelta: 18,
          streetCredDelta: 5,
          npcMood: 'Happy',
          memoryNote: 'Big Sister protected you from corner bullies.',
        }),
      },
      {
        id: 'walk_home_sis',
        label: 'Walk home together 🚶',
        apply: () => ({
          logText: 'She bought you chips on the way back and warned you to stay alert.',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'say_i_got_it',
        label: 'Say "Don’t baby me!" 😬',
        apply: () => ({
          logText: 'Big Sister scoffed: "Fine, handle it next time!" Still walked behind you secretly.',
          tone: 'normal',
          stats: { happiness: 2 },
          relationshipDelta: -4,
          npcMood: 'Stressed',
        }),
      },
    ]
  ),
  makeC(
    'fam_cuz_party',
    'family',
    13,
    30,
    'cousin',
    'Cousin Invites You To Groove',
    '🎶',
    'Cousin texts: "Aweh cuz! Huge Amapiano groove 2 streets away — put on clean drip and slide!"',
    [
      {
        id: 'go_party_cuz',
        label: 'Slide with Cousin 🕺',
        apply: () => ({
          logText: 'Amapiano log drums shook the floor! You and Cousin tore up the dancefloor.',
          tone: 'good',
          stats: { happiness: 12, looks: 3 },
          relationshipDelta: 14,
          streetCredDelta: 5,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'stay_study',
        label: 'Stay home & study 📚',
        apply: () => ({
          logText: 'Cousin teased you gently, while you leveled up your Smarts cleanly.',
          tone: 'good',
          stats: { smarts: 6, happiness: 2 },
          npcMood: 'Neutral',
        }),
      },
      {
        id: 'say_next_time',
        label: 'Chill at home instead 🛋️',
        apply: () => ({
          logText: 'Cousin sent 12 crazy party videos at 2am.',
          tone: 'normal',
          stats: { happiness: 3 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fam_cuz_slang',
    'family',
    10,
    25,
    'cousin',
    'Cousin Teaches Street Slang',
    '🗣️',
    'Cousin pulls up laughing: "Aweh my guy, you talk too formal! Let me teach you proper Mzansi slang."',
    [
      {
        id: 'learn_slang',
        label: 'Practice "Sharp sharp & Aweh!" 😎',
        apply: () => ({
          logText: 'You nailed the slang and handshake — everyone at the corner respected your vibe!',
          tone: 'good',
          stats: { happiness: 8, looks: 2 },
          streetCredDelta: 6,
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'say_cringe',
        label: 'Laugh & call him cringe 😂',
        apply: () => ({
          logText: 'Cousin laughed too: "Wait till your crush hears you say greetings madam!"',
          tone: 'normal',
          stats: { happiness: 5 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'stay_proper',
        label: 'Keep proper English 🎓',
        apply: () => ({
          logText: 'Teacher loved your essays, even if Cousin shook his head.',
          tone: 'normal',
          stats: { smarts: 3 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fam_cuz_shoes',
    'family',
    11,
    30,
    'cousin',
    'Cousin Wants To Borrow Sneakers',
    '👟',
    'Cousin eyes your shoe rack: "Yo cuz, I got a date tonight — can I borrow your fresh sneakers?"',
    [
      {
        id: 'lend_fresh',
        label: 'Lend him your clean kicks 🤝',
        apply: () => ({
          logText: 'Cousin returned them brushed spotless AND slipped you R50!',
          tone: 'good',
          moneyDelta: 50,
          stats: { happiness: 8 },
          relationshipDelta: 15,
          npcMood: 'Happy',
          memoryNote: 'Trusted Cousin with your best sneakers.',
        }),
      },
      {
        id: 'lend_old',
        label: 'Give him your spare beaters 👟',
        apply: () => ({
          logText: 'Smart balance! He still looked decent and your good pair stayed crisp.',
          tone: 'normal',
          stats: { smarts: 2, happiness: 3 },
          relationshipDelta: 4,
          npcMood: 'Neutral',
        }),
      },
      {
        id: 'say_no_shoes',
        label: 'Say "Nobody wears my shoes!" 🙅',
        apply: () => ({
          logText: 'Cousin muttered "Stingy!" and went wearing his dusty takkies.',
          tone: 'bad',
          stats: { happiness: -2 },
          relationshipDelta: -8,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'fam_cuz_steal_dare',
    'family',
    11,
    24,
    'cousin',
    'Cousin Dares You To Steal!',
    '🏪',
    'At the corner tuckshop, Cousin whispers: "Aweh, pocket those chips while the boss turns around!"',
    [
      {
        id: 'do_dare_steal',
        label: 'Pocket the chips 😈',
        apply: () => {
          if (Math.random() < 0.45) {
            return {
              logText: 'Caught on CCTV! Owner chased you both down the street and called Mama!',
              tone: 'bad',
              stats: { happiness: -16, health: -4 },
              relationshipDelta: -8,
              npcMood: 'Stressed',
            };
          }
          return {
            logText: 'You slipped away laughing with free snacks, though your heart raced (+6 Street Cred).',
            tone: 'normal',
            stats: { happiness: 4 },
            streetCredDelta: 6,
            npcMood: 'Happy',
          };
        },
      },
      {
        id: 'refuse_pay',
        label: 'Refuse & pay R15 properly 💵',
        apply: (ctx) => ({
          logText: 'You paid for both packs cleanly! Even Cousin respected you staying upright.',
          tone: 'good',
          moneyDelta: ctx.money >= 15 ? -15 : 0,
          stats: { smarts: 4, happiness: 6 },
          relationshipDelta: 6,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'walk_out',
        label: 'Walk straight out 🚶',
        apply: () => ({
          logText: 'You refused the dumb dare and went home clean.',
          tone: 'good',
          stats: { smarts: 3 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fam_cuz_protect_fight',
    'family',
    12,
    30,
    'cousin',
    'Tension At The Taxi Rank',
    '🚕',
    'Some loud guy shoves your shoulder in the taxi queue — Cousin steps right in front of him!',
    [
      {
        id: 'back_cuz',
        label: 'Stand ten toes with Cousin 💪',
        apply: () => ({
          logText: 'Nobody wanted smoke with BOTH of you! They apologized and backed away fast.',
          tone: 'good',
          stats: { happiness: 8 },
          streetCredDelta: 10,
          relationshipDelta: 16,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'pull_back',
        label: 'Pull Cousin back calmly 🤝',
        apply: () => ({
          logText: 'You cooled Cousin down before punches flew and caught the next Quantum safely.',
          tone: 'good',
          stats: { smarts: 6, happiness: 5 },
          relationshipDelta: 8,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'freeze_walk',
        label: 'Freeze & walk away alone 😶',
        apply: () => ({
          logText: 'Cousin looked annoyed: "Really? You left me standing there?"',
          tone: 'bad',
          stats: { happiness: -7 },
          relationshipDelta: -12,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'fam_cuz_gossip',
    'family',
    11,
    32,
    'cousin',
    'Cousin Gossipped At Family Braai',
    '🗣️',
    'Auntie just smirked at you — Cousin told the whole extended family about your embarrassing crush!',
    [
      {
        id: 'confront_cuz',
        label: 'Pull Cousin aside & confront 😠',
        apply: () => ({
          logText: 'Cousin apologized sheepishly: "My bad cuz, I thought it was funny!"',
          tone: 'normal',
          stats: { happiness: 2 },
          relationshipDelta: -4,
          npcMood: 'Sad',
        }),
      },
      {
        id: 'laugh_off_cuz',
        label: 'Own it & roast him back 😂',
        apply: () => ({
          logText: 'You exposed Cousin’s failed dance video right back — everyone laughed!',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 6,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'ignore_cuz',
        label: 'Mute Cousin for a month 🔇',
        apply: () => ({
          logText: 'You kept your peace and focused on yourself.',
          tone: 'normal',
          stats: { happiness: -3 },
          relationshipDelta: -10,
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
];

// ───────────────────────────────────────────────────────────────────────────
// 3. REAL FRIENDS INTERACTIONS (21 SCENARIOS)
// ───────────────────────────────────────────────────────────────────────────
export const FRIEND_DRAMA_SCENARIOS: DramaScenarioDef[] = [
  makeC(
    'fr_copy_hw',
    'friend',
    7,
    21,
    'friend',
    'Copy Homework Before Bell',
    '📓',
    '5 minutes before 1st period! Your friend runs up sweating: "Please let me copy your homework!"',
    [
      {
        id: 'let_copy',
        label: 'Hand over book fast 📓',
        apply: () => ({
          logText: 'Your friend copied it in lightning speed and owed you a favour (+12 Rel).',
          tone: 'good',
          stats: { happiness: 4 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'teach_them',
        label: 'Explain the answers quickly 📚',
        apply: () => ({
          logText: 'Both of you got full marks AND your Smarts jumped +5!',
          tone: 'milestone',
          stats: { smarts: 5, happiness: 7 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'refuse_copy',
        label: 'Say no — teacher checks handwriting 🙅',
        apply: () => ({
          logText: 'Your friend pouted all morning, though you avoided getting penalized.',
          tone: 'normal',
          stats: { smarts: 2, happiness: -2 },
          relationshipDelta: -8,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'fr_chillas_braai',
    'friend',
    12,
    42,
    'friend',
    'Chillas & Sunday Braai Invite',
    '🔥',
    'Your friend calls: "Aweh! Everybody is pulling up for chillas and braai at my place today!"',
    [
      {
        id: 'pull_up',
        label: 'Pull up & bring good vibes 🎉',
        apply: () => ({
          logText: 'Chops, pap, Amapiano speakers, and non-stop laughs until sunset!',
          tone: 'good',
          stats: { happiness: 14, health: 2 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'bring_meat',
        label: 'Chip in R100 for wors 🥩',
        apply: (ctx) => ({
          logText:
            ctx.money >= 100
              ? 'Legendary entrance! Everyone hailed you as the MVP of the chillas!'
              : 'You brought your best playlist since cash was tight — great vibes!',
          tone: 'milestone',
          moneyDelta: ctx.money >= 100 ? -100 : 0,
          stats: { happiness: 16 },
          relationshipDelta: 18,
          streetCredDelta: 5,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'skip_braai',
        label: 'Stay home & rest 🛋️',
        apply: () => ({
          logText: 'You saved energy and rested quietly while seeing their stories online.',
          tone: 'normal',
          stats: { health: 3, happiness: -2 },
          relationshipDelta: -4,
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fr_betray_secret',
    'friend',
    10,
    38,
    'friend',
    'Friend Betrayed Your Secret!',
    '💔',
    'Someone just whispered a secret you ONLY ever told your friend. Everyone is staring and giggling!',
    [
      {
        id: 'confront_betray',
        label: 'Confront them face to face 🔥',
        apply: () => ({
          logText: 'You called out their fake behaviour publicly — they stammered and looked guilty.',
          tone: 'normal',
          stats: { happiness: -6 },
          streetCredDelta: 4,
          relationshipDelta: -20,
          npcMood: 'Angry',
          memoryNote: 'Confronted friend for spilling a private secret.',
        }),
      },
      {
        id: 'cut_off',
        label: 'Cut them off completely ✂️',
        apply: () => ({
          logText: 'Cold silence. Real friends don’t leak secrets for cheap laughs.',
          tone: 'bad',
          stats: { happiness: -10, smarts: 3 },
          relationshipDelta: -30,
          npcMood: 'Sad',
        }),
      },
      {
        id: 'forgive_talk',
        label: 'Accept apology after real talk 🤝',
        apply: () => ({
          logText: 'They apologized sincerely in private. Trust will take time to rebuild.',
          tone: 'normal',
          stats: { happiness: -3 },
          relationshipDelta: -6,
          npcMood: 'Calm',
        }),
      },
    ]
  ),
  makeC(
    'fr_borrow_r100',
    'friend',
    12,
    45,
    'friend',
    'Friend Asks For R100',
    '💸',
    'Your friend messages: "Bro/Sis please eWallet me R100, I’m stuck — I pay back month end!"',
    [
      {
        id: 'lend_100',
        label: 'Send R100 right away 💵',
        apply: (ctx) => {
          if (ctx.money < 100) {
            return {
              logText: 'Your balance couldn’t stretch to R100 right now — sent prayers instead.',
              tone: 'normal',
              stats: { happiness: -2 },
            };
          }
          const paidBack = Math.random() < 0.65;
          return {
            logText: paidBack
              ? 'You helped them out AND they actually paid R120 back with gratitude! (+R20 net)'
              : 'You sent R100. Friend thanked you warmly — still waiting on payday though.',
            tone: paidBack ? 'milestone' : 'good',
            moneyDelta: paidBack ? 20 : -100,
            stats: { happiness: 6 },
            relationshipDelta: 16,
            npcMood: 'Happy',
          };
        },
      },
      {
        id: 'lend_50',
        label: 'Send R50 halfway 🤝',
        apply: (ctx) => ({
          logText:
            ctx.money >= 50
              ? 'You sent R50 to help them get home safely.'
              : 'You offered R20 bus fare since funds were low.',
          tone: 'good',
          moneyDelta: ctx.money >= 50 ? -50 : 0,
          stats: { happiness: 4 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'say_broke',
        label: 'Say "Eish, I’m also broke" 😅',
        apply: () => ({
          logText: 'Protected your wallet! Friend understood and tried someone else.',
          tone: 'normal',
          stats: { smarts: 2 },
          relationshipDelta: -4,
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'fr_fight_help',
    'friend',
    11,
    35,
    'friend',
    'Your Friend Is In A Fight!',
    '🥊',
    'Two guys grab your friend’s hoodie outside the shops and fists start flying!',
    [
      {
        id: 'help_him',
        label: 'Help him fight! 💪',
        apply: () => {
          const cleanWin = Math.random() < 0.7;
          return {
            logText: cleanWin
              ? 'You jumped in and chased the attackers down the alley! Loyal brother/sister for life!'
              : 'You took a fat lip helping your friend, but you never let him fight alone!',
            tone: cleanWin ? 'milestone' : 'normal',
            stats: { health: cleanWin ? -4 : -12, happiness: 10 },
            streetCredDelta: 12,
            relationshipDelta: 22,
            npcMood: 'Happy',
            memoryNote: 'Backed up your friend in a street fight.',
          };
        },
      },
      {
        id: 'run_away',
        label: 'Run away fast 🏃',
        apply: () => ({
          logText: 'You sprinted clean around the block! Your friend got bruised and is FURIOUS at you.',
          tone: 'bad',
          stats: { happiness: -12 },
          streetCredDelta: -10,
          relationshipDelta: -25,
          npcMood: 'Angry',
          memoryNote: 'Ran away when friend needed backup in a fight.',
        }),
      },
      {
        id: 'film_it',
        label: 'Pull out phone & film it 📱',
        apply: () => ({
          logText: 'You recorded the whole scrap for TikTok instead of helping! Friend blocked you for 3 months.',
          tone: 'bad',
          stats: { happiness: -8 },
          relationshipDelta: -30,
          npcMood: 'Angry',
          memoryNote: 'Filmed your friend getting beat up instead of helping.',
        }),
      },
    ]
  ),
  makeC(
    'fr_new_gf_ignore',
    'friend',
    13,
    34,
    'friend',
    'Friend Got A New Partner & Ghosts',
    '👻',
    'Ever since your friend started dating last month, they leave your messages on blue ticks all weekend!',
    [
      {
        id: 'hype_tease',
        label: 'Tease them lightly & stay cool 😂',
        apply: () => ({
          logText: 'They laughed and invited you to hang out with both of them on Sunday!',
          tone: 'good',
          stats: { happiness: 6 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'honest_talk',
        label: 'Tell them honestly how it feels 🗣️',
        apply: () => ({
          logText: 'Real talk worked! They apologized and made time for your friendship again.',
          tone: 'good',
          stats: { happiness: 7, smarts: 2 },
          relationshipDelta: 12,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'focus_self',
        label: 'Focus on your own grind 💼',
        apply: () => ({
          logText: 'No drama! You hit your own goals while they stayed wrapped up in romance.',
          tone: 'normal',
          stats: { smarts: 4 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fr_kicked_out',
    'friend',
    14,
    27,
    'friend',
    "Friend's Parents Kicked Him Out",
    '🎒',
    'Midnight knock at your window — your friend stands with a backpack in tears: "My parents kicked me out... can I sleep here?"',
    [
      {
        id: 'let_sleep',
        label: 'Ask Mama & let him stay 🏠',
        apply: () => ({
          logText: 'Mama warmed up food and laid out extra blankets! Your friend will never forget this.',
          tone: 'milestone',
          stats: { happiness: 12 },
          relationshipDelta: 25,
          npcMood: 'Happy',
          memoryNote: 'Gave your friend shelter when they had nowhere to go.',
        }),
      },
      {
        id: 'find_cousin',
        label: 'Help call relatives & pack snacks 🤝',
        apply: () => ({
          logText: 'You helped arrange a safe place with their uncle until tempers cooled.',
          tone: 'good',
          stats: { smarts: 3, happiness: 6 },
          relationshipDelta: 14,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'say_no_room',
        label: 'Say "Sorry, house rules won’t allow" 😢',
        apply: () => ({
          logText: 'They walked off down the dark street alone. Heavy guilt tonight.',
          tone: 'bad',
          stats: { happiness: -12 },
          relationshipDelta: -18,
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'fr_dare_crush',
    'friend',
    12,
    26,
    'friend',
    'Friend Dares You To Talk To Crush!',
    '💘',
    'Your crush just walked past the tuckshop and your friend shoves your shoulder: "Go say hi RIGHT NOW, no backing out!"',
    [
      {
        id: 'talk_bold',
        label: 'Walk up boldly! 😎',
        apply: () => {
          const smooth = Math.random() < 0.7;
          return {
            logText: smooth
              ? 'Smooth confidence! Your crush smiled back and asked for your WhatsApp! (+12 Happiness, +5 Looks)'
              : 'Voice cracked a tiny bit, but your crush laughed nicely and respected your guts!',
            tone: smooth ? 'milestone' : 'good',
            stats: { happiness: smooth ? 12 : 6, looks: 4 },
            relationshipDelta: 10,
            npcMood: 'Happy',
          };
        },
      },
      {
        id: 'funny_wave',
        label: 'Give a smooth smile & wave 👋',
        apply: () => ({
          logText: 'Classic low-pressure wave! They waved right back with a smile.',
          tone: 'good',
          stats: { happiness: 7, looks: 2 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'chicken_out',
        label: 'Chicken out & hide 🙈',
        apply: () => ({
          logText: 'Your friend laughed all afternoon calling you "shy guy/girl!" (-5 Happiness)',
          tone: 'bad',
          stats: { happiness: -5 },
          npcMood: 'Funny' as CharacterMood,
        }),
      },
    ]
  ),
  makeC(
    'fr_tuckshop_split',
    'friend',
    7,
    18,
    'friend',
    'Friend Forgot Lunch Money',
    '🥪',
    'Break bell rings — your friend sits alone on the concrete bench staring at everybody eating.',
    [
      {
        id: 'buy_kota',
        label: 'Buy them a quarter kota (-R25) 🍔',
        apply: (ctx) => ({
          logText: 'They hugged you right by the tuckshop window! True friendship.',
          tone: 'good',
          moneyDelta: ctx.money >= 25 ? -25 : 0,
          stats: { happiness: 10 },
          relationshipDelta: 16,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'split_bread',
        label: 'Split your own lunch in half 🥪',
        apply: () => ({
          logText: 'You shared half your sandwich — best breaktime conversation ever!',
          tone: 'good',
          stats: { happiness: 9 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'eat_alone',
        label: 'Walk away & eat fast 😶',
        apply: () => ({
          logText: 'Lunch didn’t taste quite as good with that guilt.',
          tone: 'bad',
          stats: { happiness: -4 },
          relationshipDelta: -8,
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'fr_fifa_bet',
    'friend',
    11,
    35,
    'friend',
    'R50 FIFA / Soccer Challenge',
    '⚽',
    'Controller passed! Friend grins: "R50 on Pirates vs Chiefs — losers buy cool drinks!"',
    [
      {
        id: 'bet_50',
        label: 'Accept R50 match! 🎮',
        apply: (ctx) => {
          const won = Math.random() < 0.6;
          if (ctx.money < 50 && !won) {
            return {
              logText: 'Tight 2-1 loss! You owed him a free remix next week.',
              tone: 'normal',
              stats: { happiness: 2 },
            };
          }
          return {
            logText: won
              ? '90th minute bicycle kick winner!! Pocketed R50 bragging rights! 🏆'
              : 'Robbed by a crossbar! Paid R50, intense match though.',
            tone: won ? 'good' : 'normal',
            moneyDelta: won ? 50 : -50,
            stats: { happiness: won ? 11 : 2 },
            relationshipDelta: 8,
            npcMood: won ? 'Stressed' : 'Happy',
          };
        },
      },
      {
        id: 'play_fun',
        label: 'Play free for bragging rights 🤝',
        apply: () => ({
          logText: 'Three thrilling games back-to-back, zero wallet stress!',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'watch_only',
        label: 'Spectate & trash-talk 🍿',
        apply: () => ({
          logText: 'Top-tier commentary from the couch!',
          tone: 'normal',
          stats: { happiness: 5 },
          npcMood: 'Happy',
        }),
      },
    ]
  ),
  makeC(
    'fr_whatsapp_group',
    'friend',
    12,
    30,
    'friend',
    'Chaos In Class WhatsApp Group',
    '📱',
    '99+ unread messages! Two friends are roasting each other in voice notes in the group chat.',
    [
      {
        id: 'peacemaker',
        label: 'Step in & calm everyone 🕊️',
        apply: () => ({
          logText: 'Respect! Both sides muted the beef after your sensible voice note.',
          tone: 'good',
          stats: { smarts: 4, happiness: 5 },
          relationshipDelta: 10,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'drop_memes',
        label: 'Drop hilarious sticker memes 😂',
        apply: () => ({
          logText: 'Everybody burst out laughing and forgot why they were fighting!',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'mute_chat',
        label: 'Mute group for 1 year 🔇',
        apply: () => ({
          logText: 'Pure inner peace achieved.',
          tone: 'normal',
          stats: { happiness: 3 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fr_taxi_fare',
    'friend',
    12,
    36,
    'friend',
    'Short R15 For Taxi Home',
    '🚐',
    'At the rank, your friend pats empty pockets looking panicked: "Eish, I lost R15 for the taxi!"',
    [
      {
        id: 'pay_taxi',
        label: 'Pay R15 straight to front seat 💵',
        apply: (ctx) => ({
          logText: 'Driver yelled "Sharp!" and your friend breathed huge relief.',
          tone: 'good',
          moneyDelta: ctx.money >= 15 ? -15 : 0,
          stats: { happiness: 7 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'ask_driver',
        label: 'Ask driver politely for a break 🙏',
        apply: () => ({
          logText: 'Cool taxi driver smiled: "Hop in kids, pay next time."',
          tone: 'good',
          stats: { happiness: 5 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'leave_them',
        label: 'Get in the taxi without them 🚕',
        apply: () => ({
          logText: 'They had to walk 5km home in the heat — major friendship damage.',
          tone: 'bad',
          stats: { happiness: -9 },
          relationshipDelta: -18,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'fr_fake_shoes_rumour',
    'friend',
    11,
    25,
    'friend',
    'Roasted Your Sneakers In Public',
    '👟',
    'Trying to look cool in front of a crowd, a mate points at your feet: "Hey, what are THOSE?!"',
    [
      {
        id: 'roast_back',
        label: 'Clap back with a sharper joke 😂',
        apply: () => ({
          logText: 'The whole circle lost it laughing — you flipped the room effortlessly!',
          tone: 'good',
          stats: { happiness: 8, looks: 2 },
          streetCredDelta: 7,
          npcMood: 'Neutral',
        }),
      },
      {
        id: 'walk_confident',
        label: 'Smile confident & keep moving 😎',
        apply: () => ({
          logText: 'Unbothered energy! People saw right through their insecurity.',
          tone: 'good',
          stats: { happiness: 5, smarts: 3 },
          npcMood: 'Calm',
        }),
      },
      {
        id: 'feel_hurt',
        label: 'Hide your feet quietly 😔',
        apply: () => ({
          logText: 'Stung a bit (-8 Happiness) — time to save for fresh kicks at the mall!',
          tone: 'bad',
          stats: { happiness: -8 },
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'fr_study_allnight',
    'friend',
    12,
    24,
    'friend',
    'Past-Paper Study Session',
    '📚',
    'Friend invites you over with coffee and 5 years of past exam papers!',
    [
      {
        id: 'grind_papers',
        label: 'Grind every past paper 📖',
        apply: () => ({
          logText: 'Cracked the hardest section together (+9 Smarts)! Exam confidence sky-high.',
          tone: 'milestone',
          stats: { smarts: 9, happiness: 5 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'light_revise',
        label: 'Revise 1 hour then chill ☕',
        apply: () => ({
          logText: 'Smart balanced session (+4 Smarts, +5 Happiness).',
          tone: 'good',
          stats: { smarts: 4, happiness: 5 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'watch_tiktoks',
        label: 'Watch funny TikToks instead 📱',
        apply: () => ({
          logText: 'Laughed for 3 hours straight, opened zero textbooks!',
          tone: 'normal',
          stats: { happiness: 7, smarts: -2 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
    ]
  ),
  makeC(
    'fr_hustle_split',
    'friend',
    13,
    38,
    'friend',
    'Weekend Car Wash Hustle',
    '🧼',
    'Friend grabbed buckets, chamois, and tyre shine: "Help me wash 6 cars in the yard, 50/50 split!"',
    [
      {
        id: 'team_wash',
        label: 'Roll sleeves up & hustle 💦',
        apply: () => ({
          logText: 'Cars came out gleaming like mirrors! Each of you pocketed R240 cash!',
          tone: 'milestone',
          moneyDelta: 240,
          stats: { happiness: 8, health: 3 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'bring_clients',
        label: 'Hype neighbours to pull in 📣',
        apply: () => ({
          logText: 'You brought 3 extra customers and earned R150 fast!',
          tone: 'good',
          moneyDelta: 150,
          stats: { happiness: 6, smarts: 2 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'skip_wash',
        label: 'Pass — too sunny today ☀️',
        apply: () => ({
          logText: 'Watched from the shade while they counted crisp cash.',
          tone: 'normal',
          stats: { happiness: -2 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fr_birthday_turnup',
    'friend',
    10,
    40,
    'friend',
    "Best Friend's Birthday!",
    '🎂',
    'Today is your close friend’s birthday celebration with cake, music, and the whole crew!',
    [
      {
        id: 'bring_gift',
        label: 'Bring a R120 gift & hype 🎉',
        apply: (ctx) => ({
          logText:
            ctx.money >= 120
              ? 'They opened your gift grinning ear to ear! Best birthday night!'
              : 'You made a heartfelt card and danced all night!',
          tone: 'milestone',
          moneyDelta: ctx.money >= 120 ? -120 : 0,
          stats: { happiness: 14 },
          relationshipDelta: 20,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'pull_up_free',
        label: 'Show up & cut cake together 🍰',
        apply: () => ({
          logText: 'Good music, sweet cake, and lifelong memories!',
          tone: 'good',
          stats: { happiness: 10 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'send_text',
        label: 'Just text "HBD" and stay home 📱',
        apply: () => ({
          logText: 'They said thanks, though they missed seeing you there.',
          tone: 'normal',
          stats: { happiness: -3 },
          relationshipDelta: -6,
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'fr_snitch_test',
    'friend',
    8,
    18,
    'friend',
    'Teacher Spots Whispering!',
    '🤫',
    'During a silent test, your friend whispers asking for Question 4 — teacher slams the desk: "WHO TALKED?!"',
    [
      {
        id: 'stay_loyal_quiet',
        label: 'Stay silent & take the glare 🤐',
        apply: () => ({
          logText: 'Teacher moved seats, while your friend respected your loyalty forever!',
          tone: 'good',
          stats: { happiness: 4 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'look_straight',
        label: 'Stare straight at your paper 📝',
        apply: () => ({
          logText: 'Teacher walked past cleanly — nobody got caught!',
          tone: 'good',
          stats: { smarts: 3 },
          npcMood: 'Calm',
        }),
      },
      {
        id: 'point_friend',
        label: 'Point at your friend 👉',
        apply: () => ({
          logText: 'They got detention while glaring daggers at you all week!',
          tone: 'bad',
          stats: { happiness: -6 },
          relationshipDelta: -22,
          npcMood: 'Angry',
        }),
      },
    ]
  ),
  makeC(
    'fr_music_cipher',
    'friend',
    11,
    30,
    'friend',
    'Amapiano Dance & Freestyle Circle',
    '🕺',
    'Speakers boom outside — friends clear a circle yelling YOUR name to jump in!',
    [
      {
        id: 'jump_dance',
        label: 'Hit clean gwara-gwara & dance! 🔥',
        apply: () => ({
          logText: 'THE CROWD WENT WILD!! Videos got shared everywhere (+10 Looks, +12 Happiness)!',
          tone: 'milestone',
          stats: { looks: 8, happiness: 12 },
          streetCredDelta: 10,
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'hype_crew',
        label: 'Clap & hype your friend up 👏',
        apply: () => ({
          logText: 'Best hypeman in Mzansi — everyone had a blast!',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'stand_corner',
        label: 'Stay stiff by the wall 😐',
        apply: () => ({
          logText: 'Missed the vibe while everyone else danced.',
          tone: 'normal',
          stats: { happiness: -2 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fr_loan_unpaid',
    'friend',
    15,
    45,
    'friend',
    'Still Owes You Money!',
    '💳',
    'Your friend still hasn’t returned the R100 they borrowed weeks ago — yet they just bought fast food!',
    [
      {
        id: 'demand_firm',
        label: 'Ask firmly right now 🗣️',
        apply: () => ({
          logText: 'They blinked and eWalleted R100 on the spot! Boundaries respected.',
          tone: 'good',
          moneyDelta: 100,
          stats: { happiness: 6 },
          relationshipDelta: -4,
          npcMood: 'Stressed',
        }),
      },
      {
        id: 'remind_nice',
        label: 'Remind gently later 📱',
        apply: () => ({
          logText: 'They promised Friday and actually paid back R60 first (+R60).',
          tone: 'normal',
          moneyDelta: 60,
          stats: { happiness: 2 },
          npcMood: 'Calm',
        }),
      },
      {
        id: 'write_off',
        label: 'Let it go cleanly 🕊️',
        apply: () => ({
          logText: 'Expensive lesson learned, zero stress.',
          tone: 'normal',
          stats: { smarts: 2, happiness: -2 },
          npcMood: 'Happy',
        }),
      },
    ]
  ),
  makeC(
    'fr_job_referral',
    'friend',
    18,
    45,
    'friend',
    'Friend Has A Side-Gig Lead!',
    '💼',
    'Your friend calls excited: "My boss needs someone reliable this weekend — R450 cash pay!"',
    [
      {
        id: 'take_gig',
        label: 'Say yes & crush the shift! 💰',
        apply: () => ({
          logText: 'You showed up early, smashed the work, and got paid R450 cash!',
          tone: 'milestone',
          moneyDelta: 450,
          stats: { happiness: 9, smarts: 3 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'ask_details',
        label: 'Ask for an introduction first 🤝',
        apply: () => ({
          logText: 'Made a valuable new contact and picked up R200 on trial!',
          tone: 'good',
          moneyDelta: 200,
          stats: { smarts: 4 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'pass_gig',
        label: 'Pass — need rest 🛌',
        apply: () => ({
          logText: 'Passed it to another mate and chilled at home.',
          tone: 'normal',
          stats: { health: 2 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'fr_roadtrip',
    'friend',
    17,
    40,
    'friend',
    'Spontaneous Weekend Trip',
    '🚗',
    'Friends pack cooler boxes: "Quick Harties / beach trip! Chip in R150 petrol!"',
    [
      {
        id: 'chip_go',
        label: 'Chip in R150 & roll out! 🌴',
        apply: (ctx) => ({
          logText:
            ctx.money >= 150
              ? 'Windows down, singing loud on the highway — unforgettable weekend!'
              : 'Friends spotted you petrol for bringing the best speaker — elite vibes!',
          tone: 'milestone',
          moneyDelta: ctx.money >= 150 ? -150 : 0,
          stats: { happiness: 16, looks: 2 },
          relationshipDelta: 16,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'plan_day',
        label: 'Organize snacks & route 🗺️',
        apply: () => ({
          logText: 'Zero getting lost thanks to your navigation — smooth day out!',
          tone: 'good',
          stats: { smarts: 4, happiness: 10 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'stay_home_trip',
        label: 'Save cash & stay back 💰',
        apply: () => ({
          logText: 'Kept your budget intact and caught up on sleep.',
          tone: 'normal',
          stats: { smarts: 2 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
];

// ───────────────────────────────────────────────────────────────────────────
// 4. GIRLFRIEND / BOYFRIEND / CRUSH INTERACTIONS (21 SCENARIOS)
// ───────────────────────────────────────────────────────────────────────────
export const ROMANCE_DRAMA_SCENARIOS: DramaScenarioDef[] = [
  makeC(
    'rom_meet_crush',
    'crush',
    12,
    42,
    'crush',
    'Eye Contact With A Crush',
    '😍',
    'At school / the taxi rank / church, someone super cute catches your eye and smiles twice!',
    [
      {
        id: 'walk_up_say_hi',
        label: 'Walk up & say "Aweh!" 😎',
        apply: () => {
          const sparks = Math.random() < 0.72;
          return {
            logText: sparks
              ? 'Sparks flew instantly!! You exchanged numbers and actually started dating! 💘'
              : 'Lovely chat! They smiled shyly and asked to get to know you first.',
            tone: sparks ? 'milestone' : 'good',
            stats: { happiness: sparks ? 16 : 9, looks: 3 },
            startDating: sparks,
            npcMood: 'Happy',
          };
        },
      },
      {
        id: 'ask_name',
        label: 'Ask their name politely 😊',
        apply: () => ({
          logText: 'Warm, respectful intro! They wrote their number right in your phone.',
          tone: 'good',
          stats: { happiness: 10 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'smile_walk',
        label: 'Smile & keep walking 🚶',
        apply: () => ({
          logText: 'You kept it moving calmly, though you wondered what could’ve happened!',
          tone: 'normal',
          stats: { happiness: 2 },
          npcMood: 'Neutral',
        }),
      },
    ],
    { requiresSingle: true }
  ),
  makeC(
    'rom_crush_confess',
    'crush',
    13,
    42,
    'crush',
    'Shoot Your Shot!',
    '💘',
    'Heart pounding in your chest — you are finally alone with your crush. Time to ask them out!',
    [
      {
        id: 'ask_date_now',
        label: 'Ask them to date you ❤️',
        apply: (ctx) => {
          const chance = 0.52 + (ctx.looks >= 60 ? 0.2 : 0) + (ctx.smarts >= 60 ? 0.1 : 0);
          const yes = Math.random() < chance;
          return yes
            ? {
                logText: `YES!! ${ctx.characterName} blushed and said "I’ve been waiting for you to ask!" 💑`,
                tone: 'milestone',
                stats: { happiness: 22 },
                startDating: true,
                npcMood: 'Happy',
                memoryNote: 'Said yes when you asked them out!',
              }
            : {
                logText: `Ouch! ${ctx.characterName} gently said "Let’s just stay friends right now..." 💔`,
                tone: 'bad',
                stats: { happiness: -10 },
                npcMood: 'Sad',
              };
        },
      },
      {
        id: 'invite_kota',
        label: 'Invite for kota & ice cream 🍦',
        apply: () => ({
          logText: 'Sweet low-key hangout! Things are looking super promising (+10 Happiness).',
          tone: 'good',
          stats: { happiness: 10 },
          startDating: Math.random() < 0.5,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'stay_friends',
        label: 'Keep it as friends for now 🤝',
        apply: () => ({
          logText: 'Zero awkwardness — kept a good vibe going.',
          tone: 'normal',
          stats: { happiness: 3 },
          npcMood: 'Calm',
        }),
      },
    ],
    { requiresSingle: true }
  ),
  makeC(
    'rom_post_breakup_crush',
    'crush',
    13,
    55,
    'crush',
    'A New Crush Appears!',
    '✨',
    'Three+ months after heartbreak, someone fresh with an incredible smile approaches you at the mall / taxi rank!',
    [
      {
        id: 'new_start',
        label: 'Smile & shoot your shot! 💘',
        apply: (ctx) => ({
          logText: `Fresh chapter!! You and ${ctx.characterName} clicked instantly and started dating! 💑`,
          tone: 'milestone',
          stats: { happiness: 20, looks: 3 },
          startDating: true,
          npcMood: 'Happy',
          memoryNote: 'Your bright new romance after healing from heartbreak.',
        }),
      },
      {
        id: 'swap_numbers',
        label: 'Swap WhatsApp & go slow 📱',
        apply: () => ({
          logText: 'You felt your confidence come back! Exciting texts all week.',
          tone: 'good',
          stats: { happiness: 12 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'still_healing',
        label: 'Say you are still healing 🙏',
        apply: () => ({
          logText: 'Honest and mature — they respected your honesty.',
          tone: 'normal',
          stats: { smarts: 3, happiness: 4 },
          npcMood: 'Calm',
        }),
      },
    ],
    { requiresSingle: true, requiresCrushCooldownReady: true }
  ),
  makeC(
    'rom_do_you_love_me',
    'partner',
    13,
    60,
    'partner',
    'Do You Love Me?',
    '❤️',
    'Your partner locks eyes with you during a quiet moment: "Be honest... do you actually love me?"',
    [
      {
        id: 'say_yes',
        label: 'Say "Yes, I really love you ❤️"',
        apply: () => ({
          logText: 'Their whole face lit up! Huge hug and deeper bond (+18% Rel, +12 Happiness).',
          tone: 'milestone',
          stats: { happiness: 12 },
          relationshipDelta: 18,
          npcMood: 'Happy',
          memoryNote: 'Told your partner honestly that you love them.',
        }),
      },
      {
        id: 'say_idk',
        label: 'Say "I don’t know yet..." 😬',
        apply: () => ({
          logText: 'Dead silence. Their eyes watered (-16% Rel, -10 Happiness).',
          tone: 'bad',
          stats: { happiness: -10 },
          relationshipDelta: -16,
          npcMood: 'Sad',
          memoryNote: 'Admitted uncertainty when asked about love.',
        }),
      },
      {
        id: 'change_topic',
        label: 'Change the topic fast 😅',
        apply: () => ({
          logText: 'You asked what’s for supper — they stared at you angrily!',
          tone: 'bad',
          stats: { happiness: -7 },
          relationshipDelta: -12,
          npcMood: 'Angry',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_caught_talking',
    'partner',
    13,
    55,
    'partner',
    'Caught Flirting With Someone Else!',
    '🔥',
    'Your partner storms up with eyes blazing — they just caught you laughing closely with somebody else!',
    [
      {
        id: 'apologize_reassure',
        label: 'Apologize & reassure them 🙏',
        apply: () => ({
          logText: 'You apologized properly and showed loyalty. Tension cooled slowly.',
          tone: 'normal',
          stats: { happiness: -4 },
          relationshipDelta: -6,
          npcMood: 'Stressed',
        }),
      },
      {
        id: 'lie_cousin',
        label: 'Lie: "That’s just my cousin!" 🤥',
        apply: () => ({
          logText: 'They didn’t buy that story for one second! (-20% Rel, Angry)',
          tone: 'bad',
          stats: { happiness: -12 },
          relationshipDelta: -20,
          npcMood: 'Angry',
        }),
      },
      {
        id: 'break_up_caught',
        label: 'Break up right now 💔',
        apply: () => ({
          logText: 'You ended the relationship on the spot! Heartache hits hard (-30 Happiness).',
          tone: 'bad',
          stats: { happiness: -30 },
          breakUp: true,
          npcMood: 'Sad',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_hair_nails',
    'partner',
    14,
    55,
    'partner',
    'Hair / Nails / Barber Cash',
    '💅',
    'Your partner sends cute emojis: "Babe please spoil me R350 for fresh hair / nails / fade this weekend!"',
    [
      {
        id: 'pay_350',
        label: 'Send R350 happily 💸',
        apply: (ctx) => {
          if (ctx.money < 350) {
            return {
              logText: 'You checked your bank app — didn’t have R350 yet, promised next payday!',
              tone: 'normal',
              stats: { happiness: -3 },
              relationshipDelta: -4,
              npcMood: 'Sad',
            };
          }
          return {
            logText: 'Fresh look!! Your partner posted you on status with heart eyes (+16% Rel)!',
            tone: 'good',
            moneyDelta: -350,
            stats: { happiness: 12, looks: 2 },
            relationshipDelta: 16,
            npcMood: 'Happy',
          };
        },
      },
      {
        id: 'send_150',
        label: 'Send R150 contribution 🤝',
        apply: (ctx) => ({
          logText:
            ctx.money >= 150
              ? 'You chipped in R150 — they appreciated the effort!'
              : 'You helped wash & style together at home for free!',
          tone: 'good',
          moneyDelta: ctx.money >= 150 ? -150 : 0,
          stats: { happiness: 6 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'say_budget_tight',
        label: 'Say "Budget is tight this month" 💳',
        apply: () => ({
          logText: 'They sighed a bit, though realistic partners understand budgets.',
          tone: 'normal',
          stats: { smarts: 2, happiness: -3 },
          relationshipDelta: -6,
          npcMood: 'Neutral',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_meet_mama',
    'partner',
    14,
    45,
    'partner',
    'Partner Wants To Meet Mama!',
    '🏡',
    'Your partner asks nervously: "Can I finally come over and meet your Mama and Gogo?"',
    [
      {
        id: 'introduce_mama',
        label: 'Introduce them to Mama ❤️',
        apply: () => ({
          logText: 'Mama & Gogo served tea and tested their manners — passed with flying colours!',
          tone: 'milestone',
          stats: { happiness: 15 },
          relationshipDelta: 20,
          npcMood: 'Happy',
          memoryNote: 'Brought partner home to meet Mama and Gogo.',
        }),
      },
      {
        id: 'hide_lowkey',
        label: 'Keep them hidden outside 👀',
        apply: () => ({
          logText: 'They felt embarrassed waiting by the street corner (-14% Rel)!',
          tone: 'bad',
          stats: { happiness: -9 },
          relationshipDelta: -14,
          npcMood: 'Sad',
        }),
      },
      {
        id: 'not_yet',
        label: 'Say "Let’s wait a few months" 🕰️',
        apply: () => ({
          logText: 'They understood, though they want to feel more serious soon.',
          tone: 'normal',
          stats: { happiness: 1 },
          relationshipDelta: -4,
          npcMood: 'Neutral',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_you_cheated',
    'partner',
    15,
    55,
    'partner',
    'You Crossed The Line & Cheated!',
    '🤫',
    'Late-night mistake! You kissed somebody else at a party and now guilt is eating you alive.',
    [
      {
        id: 'confess_cheat',
        label: 'Tell them the truth 💔',
        apply: () => {
          const forgive = Math.random() < 0.25;
          if (forgive) {
            return {
              logText: 'Heartbroken tears, yet they respected your honesty and gave ONE last chance.',
              tone: 'normal',
              stats: { happiness: -15 },
              relationshipDelta: -25,
              npcMood: 'Sad',
            };
          }
          return {
            logText: 'They burst into tears and broke up with you immediately! (-30 Happiness)',
            tone: 'bad',
            stats: { happiness: -30 },
            breakUp: true,
            npcMood: 'Angry',
          };
        },
      },
      {
        id: 'hide_cheat',
        label: 'Hide it & delete chats 🗑️',
        apply: () => ({
          logText: 'You wiped the DMs clean, carrying quiet paranoia whenever they touch your phone.',
          tone: 'bad',
          stats: { happiness: -10 },
          relationshipDelta: -8,
          npcMood: 'Stressed',
        }),
      },
      {
        id: 'break_up_first',
        label: 'End the relationship honestly 🚪',
        apply: () => ({
          logText: 'You broke up cleanly instead of stringing them along (-30 Happiness).',
          tone: 'bad',
          stats: { happiness: -30 },
          breakUp: true,
          npcMood: 'Sad',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_pregnant_major',
    'partner',
    16,
    42,
    'partner',
    'MAJOR CHOICE: Pregnancy News!',
    '🤰',
    'Hands shaking, your partner shows a positive pregnancy test: "What are we going to do?!"',
    [
      {
        id: 'stay_step_up',
        label: 'Stay & step up together ❤️',
        apply: () => ({
          logText: 'You held their hand tight: "We will raise this child together!" (+20 Happiness, Baby on the way!)',
          tone: 'milestone',
          stats: { happiness: 14, smarts: 4 },
          relationshipDelta: 25,
          triggerPregnancy: true,
          npcMood: 'Happy',
          memoryNote: 'Stood tall and embraced parenthood together.',
        }),
      },
      {
        id: 'run_away_preg',
        label: 'Panic & run away 🏃',
        apply: () => ({
          logText: 'You vanished and broke up! Your reputation & happiness crashed (-30 Happiness)!',
          tone: 'bad',
          stats: { happiness: -30 },
          streetCredDelta: -15,
          breakUp: true,
          npcMood: 'Angry',
        }),
      },
      {
        id: 'tell_parents_preg',
        label: 'Tell Mama & Papa right now 🏡',
        apply: () => ({
          logText: 'Huge family shock — then Mama took a deep breath: "Okay, a baby is a blessing. Let us prepare!"',
          tone: 'milestone',
          stats: { happiness: 6, smarts: 3 },
          relationshipDelta: 15,
          triggerPregnancy: true,
          npcMood: 'Calm',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_breakup_talk',
    'partner',
    13,
    55,
    'partner',
    'We Need To Talk...',
    '💬',
    'Lately every call ends in an argument. Your partner whispers: "Should we stay together or end this?"',
    [
      {
        id: 'fight_love',
        label: 'Fight for the relationship ❤️',
        apply: () => ({
          logText: 'You listened, promised real effort, and hugged it out (+12% Rel)!',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'agree_breakup',
        label: 'Agree to break up 💔',
        apply: () => ({
          logText: 'It hurt deeply, yet you parted ways (-30 Happiness). A new crush can appear in 3 months.',
          tone: 'bad',
          stats: { happiness: -30 },
          breakUp: true,
          npcMood: 'Sad',
        }),
      },
      {
        id: 'take_space',
        label: 'Suggest cooling off this week 🕰️',
        apply: () => ({
          logText: 'Gave each other breathing room without breaking up.',
          tone: 'normal',
          stats: { happiness: -4 },
          relationshipDelta: -5,
          npcMood: 'Neutral',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_late_reply',
    'partner',
    13,
    45,
    'partner',
    'Blue Ticks For 4 Hours!',
    '📱',
    '"Read at 14:12" — your partner sends 6 question marks: "So you ignore me now?"',
    [
      {
        id: 'vn_apology',
        label: 'Send a sweet voice note 🎙️',
        apply: () => ({
          logText: 'Melted their anger in 10 seconds flat (+10% Rel)!',
          tone: 'good',
          stats: { happiness: 7 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'call_now',
        label: 'Call immediately 📞',
        apply: () => ({
          logText: 'Talked for an hour laughing — drama squashed!',
          tone: 'good',
          stats: { happiness: 6 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'say_busy_late',
        label: 'Reply "K, I was busy" 🙄',
        apply: () => ({
          logText: 'Cold war activated (-14% Rel)!',
          tone: 'bad',
          stats: { happiness: -8 },
          relationshipDelta: -14,
          npcMood: 'Angry',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_anniversary_date',
    'partner',
    15,
    60,
    'partner',
    'Anniversary Date Night!',
    '🍽️',
    'Special milestone! Your partner dressed up hoping for a memorable evening.',
    [
      {
        id: 'go_all_out',
        label: 'Dinner date at Spur (-R450) 🥩',
        apply: (ctx) => ({
          logText:
            ctx.money >= 450
              ? 'Birthday/Anniversary song, ribs, and ice cream! Unforgettable (+18 Happiness, +18% Rel)!'
              : 'Waiter wasn’t needed — you surprised them with candles & homemade pasta!',
          tone: 'milestone',
          moneyDelta: ctx.money >= 450 ? -450 : 0,
          stats: { happiness: 16, looks: 2 },
          relationshipDelta: 18,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'cook_home',
        label: 'Cook homemade dinner together 🍲',
        apply: () => ({
          logText: 'Chef vibes and laughs in the kitchen (+12 Happiness, +14% Rel)!',
          tone: 'good',
          stats: { happiness: 12, health: 3 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'forgot_date',
        label: 'Forgot — watch soccer instead ⚽',
        apply: () => ({
          logText: 'Big mistake! Sleeping on the couch tonight (-18% Rel).',
          tone: 'bad',
          stats: { happiness: -12 },
          relationshipDelta: -18,
          npcMood: 'Angry',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_jealous_ex',
    'partner',
    14,
    50,
    'partner',
    'Ex Commented Heart Emojis',
    '💢',
    'Their ex just dropped "😍😍" under your partner’s latest selfie.',
    [
      {
        id: 'calm_boundaries',
        label: 'Talk calmly about boundaries 🤝',
        apply: () => ({
          logText: 'Your partner blocked their ex immediately to protect your peace (+14% Rel)!',
          tone: 'good',
          stats: { happiness: 8, smarts: 3 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'comment_louder',
        label: 'Comment "MY PERSON ❤️🔒" 👑',
        apply: () => ({
          logText: 'Bold claim! Partner blushed hard laughing.',
          tone: 'good',
          stats: { happiness: 7 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'start_fight',
        label: 'Accuse your partner angrily 🤬',
        apply: () => ({
          logText: 'Huge argument over nothing they even posted (-14% Rel).',
          tone: 'bad',
          stats: { happiness: -10 },
          relationshipDelta: -14,
          npcMood: 'Angry',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_matching_drip',
    'partner',
    14,
    38,
    'partner',
    'Matching Groove Outfits',
    '👟',
    'Your partner grins: "Imagine us pulling up in matching fresh sneakers & hoodies tonight!"',
    [
      {
        id: 'buy_matching',
        label: 'Splurge on matching drip (-R600) 🔥',
        apply: (ctx) => ({
          logText:
            ctx.money >= 600
              ? 'Power couple energy!! Everybody turned heads (+14 Looks, +14 Happiness)!'
              : 'Swapped hoodies for free and looked iconic anyway!',
          tone: 'milestone',
          moneyDelta: ctx.money >= 600 ? -600 : 0,
          stats: { looks: 10, happiness: 14 },
          relationshipDelta: 16,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'colour_match',
        label: 'Coordinate colours from closet 👕',
        apply: () => ({
          logText: 'Black & white drip matched effortlessly (+6 Looks, +8 Happiness)!',
          tone: 'good',
          stats: { looks: 6, happiness: 8 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'skip_match',
        label: 'Say "Matching is cheesy" 😅',
        apply: () => ({
          logText: 'They pouted a bit, still went out together.',
          tone: 'normal',
          stats: { happiness: -2 },
          relationshipDelta: -4,
          npcMood: 'Neutral',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_phone_password',
    'partner',
    14,
    50,
    'partner',
    'Phone Passcode Swap?',
    '🔐',
    'Sitting together, your partner holds out their phone: "Let’s swap passcodes — nothing to hide, right?"',
    [
      {
        id: 'share_openly',
        label: 'Share passcode openly 🤝',
        apply: () => ({
          logText: 'Zero secrets! Trust skyrocketed between you two (+15% Rel).',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 15,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'privacy_calm',
        label: 'Explain personal boundaries calmly 🗣️',
        apply: () => ({
          logText: 'Healthy mature discussion — privacy isn’t guilt (+4 Smarts).',
          tone: 'normal',
          stats: { smarts: 4 },
          relationshipDelta: 2,
          npcMood: 'Calm',
        }),
      },
      {
        id: 'snatch_phone',
        label: 'Grab phone away nervously 😬',
        apply: () => ({
          logText: 'That looked SO suspicious! Instant side-eye (-16% Rel).',
          tone: 'bad',
          stats: { happiness: -8 },
          relationshipDelta: -16,
          npcMood: 'Stressed',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_sunday_lunch',
    'partner',
    15,
    50,
    'partner',
    'Partner Helps At Sunday Lunch',
    '🍛',
    'Sunday at home: your partner jumps up unasked to help Mama & Gogo dish up seven colours!',
    [
      {
        id: 'help_together',
        label: 'Wash & dry dishes together ❤️',
        apply: () => ({
          logText: 'Gogo whispered: "Marry that one immediately!" Wholesome perfection.',
          tone: 'milestone',
          stats: { happiness: 14 },
          relationshipDelta: 18,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'brag_family',
        label: 'Hype them up to family 😊',
        apply: () => ({
          logText: 'Your partner blushed smiling ear to ear!',
          tone: 'good',
          stats: { happiness: 10 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'watch_tv',
        label: 'Sit on couch watching TV 📺',
        apply: () => ({
          logText: 'Mama nudged you: "Help your partner in the kitchen, lazy!"',
          tone: 'normal',
          stats: { happiness: -4 },
          relationshipDelta: -6,
          npcMood: 'Stressed',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_taxi_date',
    'partner',
    12,
    30,
    'partner',
    'Hot Chips Walk After School/Work',
    '🍟',
    'Golden afternoon light — walking together sharing hot slapped chips with vinegar.',
    [
      {
        id: 'hold_hands',
        label: 'Hold hands & laugh all way home 👫',
        apply: () => ({
          logText: 'Simple, pure Mzansi romance! Best mood boost (+11 Happiness).',
          tone: 'good',
          stats: { happiness: 11 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'buy_drink',
        label: 'Buy 2L cooldrink too (-R25) 🥤',
        apply: (ctx) => ({
          logText: 'Shared chips & cooldrink by the park bench!',
          tone: 'good',
          moneyDelta: ctx.money >= 25 ? -25 : 0,
          stats: { happiness: 9 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'walk_fast',
        label: 'Rush ahead checking phone 📱',
        apply: () => ({
          logText: 'Cut the moment short (-5% Rel).',
          tone: 'bad',
          stats: { happiness: -4 },
          relationshipDelta: -5,
          npcMood: 'Sad',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_broke_date',
    'partner',
    14,
    45,
    'partner',
    'Broke Weekend Date Dilemma',
    '🪙',
    'Weekend arrived, cash is super low, and your partner wants to spend time together.',
    [
      {
        id: 'honest_park',
        label: 'Be honest & walk in the park 🌳',
        apply: () => ({
          logText: 'Real love doesn’t need a mall! You talked for hours under jacaranda trees.',
          tone: 'good',
          stats: { happiness: 10, health: 2 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'last_kotas',
        label: 'Split two R40 kotas (-R80) 🍔',
        apply: (ctx) => ({
          logText: 'Simple kota picnic on the grass — hit the spot!',
          tone: 'good',
          moneyDelta: ctx.money >= 80 ? -80 : 0,
          stats: { happiness: 9 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'ghost_date',
        label: 'Cancel last minute without reason 🚪',
        apply: () => ({
          logText: 'They felt hurt and disappointed (-14% Rel).',
          tone: 'bad',
          stats: { happiness: -9 },
          relationshipDelta: -14,
          npcMood: 'Sad',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_support_exams',
    'partner',
    14,
    34,
    'partner',
    'Partner Stressed Before Exams',
    '📖',
    'Your partner is overwhelmed before big finals / work presentation and crying over notes.',
    [
      {
        id: 'bring_snacks_study',
        label: 'Bring tea & quiz them calmly ☕',
        apply: () => ({
          logText: 'They aced it thanks to your encouragement (+18% Rel, +5 Smarts)!',
          tone: 'milestone',
          stats: { happiness: 11, smarts: 5 },
          relationshipDelta: 18,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'sweet_text',
        label: 'Send motivating voice note 🎙️',
        apply: () => ({
          logText: 'Put a huge smile back on their face!',
          tone: 'good',
          stats: { happiness: 7 },
          relationshipDelta: 10,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'make_demands',
        label: 'Complain they aren’t texting you 😤',
        apply: () => ({
          logText: 'Added extra pressure right when they needed support (-14% Rel).',
          tone: 'bad',
          stats: { happiness: -7 },
          relationshipDelta: -14,
          npcMood: 'Stressed',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_lobola_hint',
    'partner',
    20,
    55,
    'partner',
    'Future & Lobola / Marriage Talk',
    '💍',
    'Your partner glances at a wedding photo: "So... when are the uncles sitting down to talk future?"',
    [
      {
        id: 'plan_future',
        label: 'Talk seriously & plan savings 💰',
        apply: () => ({
          logText: 'You laid out real goals together (+18% Rel, +6 Smarts)! Future looks solid.',
          tone: 'milestone',
          stats: { happiness: 12, smarts: 6 },
          relationshipDelta: 18,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'reassure_soon',
        label: 'Smile & say "Soon, my love" ❤️',
        apply: () => ({
          logText: 'Warm reassurance! They squeezed your hand.',
          tone: 'good',
          stats: { happiness: 9 },
          relationshipDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'panic_dodge',
        label: 'Sweat & change the subject 😅',
        apply: () => ({
          logText: 'They sighed wondering if you’re ever serious (-10% Rel).',
          tone: 'bad',
          stats: { happiness: -6 },
          relationshipDelta: -10,
          npcMood: 'Sad',
        }),
      },
    ],
    { requiresPartner: true }
  ),
  makeC(
    'rom_church_family',
    'partner',
    15,
    55,
    'partner',
    "Partner's Family Event",
    '💐',
    'Your partner invites you to their aunt’s 60th birthday / church thanksgiving!',
    [
      {
        id: 'dress_impress',
        label: 'Dress sharp & greet every elder 🤝',
        apply: () => ({
          logText: 'Every auntie loved your respect! Best impression possible (+16% Rel).',
          tone: 'milestone',
          stats: { happiness: 11, looks: 4 },
          relationshipDelta: 16,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'show_short',
        label: 'Drop by for an hour 😊',
        apply: () => ({
          logText: 'Polite appearance and warm family plates.',
          tone: 'good',
          stats: { happiness: 6 },
          relationshipDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'no_show',
        label: 'Skip last minute 🛋️',
        apply: () => ({
          logText: 'They had to make excuses for you all afternoon (-16% Rel).',
          tone: 'bad',
          stats: { happiness: -9 },
          relationshipDelta: -16,
          npcMood: 'Angry',
        }),
      },
    ],
    { requiresPartner: true }
  ),
];

// ───────────────────────────────────────────────────────────────────────────
// 5. STREET CULTURE SCENARIOS (8 SCENARIOS)
// ───────────────────────────────────────────────────────────────────────────
export const STREET_CULTURE_SCENARIOS: DramaScenarioDef[] = [
  makeC(
    'str_compliment_af1',
    'street',
    10,
    45,
    'street_stranger',
    'Clean Kicks Compliment!',
    '👟',
    (ctx) => {
      const kick = ctx.streetShoesName ?? 'AF1s';
      return `Outside the mall, a guy nods at your feet smiling: "Aweh, those ${kick} are clean!"`;
    },
    [
      {
        id: 'flex_smile',
        label: 'Smile & say "Sharp my guy!" 😎',
        apply: () => ({
          logText: 'Instant street respect!! Confidence boosted (+10 Happiness, +6 Looks, +6 Street Cred).',
          tone: 'milestone',
          stats: { happiness: 10, looks: 6 },
          streetCredDelta: 6,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'share_tips',
        label: 'Share your sneaker-cleaning tip 🧼',
        apply: () => ({
          logText: 'Made a cool sneakerhead connection outside Sportscene!',
          tone: 'good',
          stats: { happiness: 8, smarts: 2 },
          streetCredDelta: 4,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'stay_humble',
        label: 'Nod humbly & keep walking 🚶',
        apply: () => ({
          logText: 'Silent drip speaks loud enough on its own.',
          tone: 'good',
          stats: { happiness: 6, looks: 3 },
          npcMood: 'Calm',
        }),
      },
    ]
  ),
  makeC(
    'str_steal_shoes',
    'street',
    12,
    42,
    'street_stranger',
    'Tsotsis Target Your Sneakers!',
    '🚨',
    'Two sketchy guys corner you behind the taxi rank staring down at your kicks: "Nice size! Take them off right now!"',
    [
      {
        id: 'fight_shoes',
        label: 'Fight for your kicks! 🥊',
        apply: () => {
          const won = Math.random() < 0.62;
          return won
            ? {
                logText: 'You dropped the first guy and kept your sneakers spotless! (+15 Street Cred, +10 Happiness)',
                tone: 'milestone',
                stats: { health: -6, happiness: 10 },
                streetCredDelta: 15,
                npcMood: 'Angry',
              }
            : {
                logText: 'They outnumbered you and bruised your ribs — kept your shoes when security ran up!',
                tone: 'bad',
                stats: { health: -16, happiness: -10 },
                streetCredDelta: 5,
                npcMood: 'Angry',
              };
        },
      },
      {
        id: 'run_shoes',
        label: 'Sprint down the busy road! 🏃',
        apply: () => ({
          logText: 'Fast footwork! You dashed into the crowded main street safely with your shoes.',
          tone: 'good',
          stats: { health: 2, happiness: 4 },
          npcMood: 'Neutral',
        }),
      },
      {
        id: 'give_shoes',
        label: 'Hand the shoes over peacefully 👟',
        apply: () => ({
          logText: 'You walked home in socks safe and unharmed, though furious about losing your kicks (-15 Happiness).',
          tone: 'bad',
          stats: { happiness: -15 },
          removeShoesId: true,
          npcMood: 'Sad',
        }),
      },
    ]
  ),
  makeC(
    'str_save_jordans',
    'street',
    12,
    38,
    'cousin',
    'Saved 3 Months For Jordan 1s!',
    '🔴',
    'You’ve been eyeing fresh Jordan 1s for 3 months! Today you stand right in front of the glass shelf.',
    [
      {
        id: 'buy_jordans_real',
        label: 'Buy real Jordan 1s (-R2,400) 🔥',
        apply: (ctx) => {
          if (ctx.money < 2400) {
            return {
              logText: 'Short of R2,400 right now — kept saving patiently for the real pair!',
              tone: 'normal',
              stats: { smarts: 3 },
            };
          }
          return {
            logText: 'FRESH OUT THE BOX!! Jordan 1s straight onto your feet (+12 Looks, +16 Happiness)!',
            tone: 'milestone',
            moneyDelta: -2400,
            stats: { looks: 12, happiness: 16 },
            streetCredDelta: 10,
            grantClothingId: 'cl_street_jordan1',
            npcMood: 'Happy',
          };
        },
      },
      {
        id: 'save_school_future',
        label: 'Save cash for school / future 🏦',
        apply: () => ({
          logText: 'Huge discipline! Kept your cash safe and boosted your Smarts (+8 Smarts).',
          tone: 'good',
          stats: { smarts: 8, happiness: 4 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'buy_fakes',
        label: 'Buy "Jordans" from street stall (-R350) 😅',
        apply: (ctx) => {
          if (ctx.money < 350) {
            return {
              logText: 'Didn’t even have R350 today — walked away empty-handed.',
              tone: 'normal',
              stats: { happiness: -3 },
            };
          }
          return {
            logText: 'Noticeable glue on the sole... Cousin spotted the logo backwards immediately! (-5 Happiness)',
            tone: 'bad',
            moneyDelta: -350,
            stats: { happiness: -5, looks: 2 },
            npcMood: 'Funny' as CharacterMood,
          };
        },
      },
    ]
  ),
  makeC(
    'str_laugh_old_shoes',
    'street',
    8,
    24,
    'street_stranger',
    'Friend Laughs At Old Shoes',
    '😔',
    'Everyone looks down as your sole flaps open a tiny bit — someone bursts out laughing at your old shoes!',
    [
      {
        id: 'shrug_motivated',
        label: 'Promise yourself fresh drip soon 💪',
        apply: () => ({
          logText: 'It stung (-10 Happiness), yet lit a fire in you to upgrade your wardrobe!',
          tone: 'bad',
          stats: { happiness: -10, smarts: 2 },
          npcMood: 'Sad',
        }),
      },
      {
        id: 'clown_back',
        label: 'Roast their hairline back 🔥',
        apply: () => ({
          logText: 'Whole crowd went "OOOOOH!" (-10 Happiness from shoe embarrassment, +4 Street Cred).',
          tone: 'normal',
          stats: { happiness: -10 },
          streetCredDelta: 4,
          npcMood: 'Angry',
        }),
      },
      {
        id: 'tape_fix',
        label: 'Fix them neatly with superglue later 🧴',
        apply: () => ({
          logText: 'Still hurt (-10 Happiness), though smart fixes keep you moving.',
          tone: 'bad',
          stats: { happiness: -10, smarts: 2 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'str_party_new_outfit',
    'street',
    13,
    40,
    'cousin',
    'Wear Fresh Outfit To The Groove!',
    '✨',
    'Amapiano groove night! You step out wearing your cleanest outfit, hat, and sneakers.',
    [
      {
        id: 'own_dancefloor',
        label: 'Hit the spotlight & dance! 🕺',
        apply: () => ({
          logText: 'EVERYBODY STOPPED TO WATCH!! Pure confidence & drip (+20 Looks, +20 Happiness)!',
          tone: 'milestone',
          stats: { looks: 20, happiness: 20 },
          streetCredDelta: 12,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'take_photos',
        label: 'Snap clean pics with the crew 📸',
        apply: () => ({
          logText: 'Instant profile picture upgrade! (+20 Looks, +20 Happiness)',
          tone: 'milestone',
          stats: { looks: 20, happiness: 20 },
          streetCredDelta: 8,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'vip_chill',
        label: 'Chill smooth in the corner 😎',
        apply: () => ({
          logText: 'Effortless cool energy all night (+20 Looks, +20 Happiness)!',
          tone: 'milestone',
          stats: { looks: 20, happiness: 20 },
          npcMood: 'Calm',
        }),
      },
    ]
  ),
  makeC(
    'str_bucket_hat_groove',
    'street',
    13,
    38,
    'friend',
    'Bucket Hat Amapiano Sunset',
    '🧢',
    'DJ drops Kabza & Maphorisa at sunset — bucket hats and shades everywhere!',
    [
      {
        id: 'lead_dance',
        label: 'Lead the dance vibe 🎶',
        apply: () => ({
          logText: 'Crowd cheered as you hit the cleanest groove step! (+8 Happiness, +4 Looks)',
          tone: 'good',
          stats: { happiness: 8, looks: 4 },
          streetCredDelta: 6,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'buy_bucket_hat',
        label: 'Grab a Mzansi Bucket Hat (-R130) 🧢',
        apply: (ctx) => ({
          logText:
            ctx.money >= 130
              ? 'Snagged a crisp Mzansi Bucket Hat on the spot and put it straight on!'
              : 'Vibed smoothly with the crew until dark!',
          tone: 'good',
          moneyDelta: ctx.money >= 130 ? -130 : 0,
          stats: { happiness: 7, looks: 4 },
          grantClothingId: ctx.money >= 130 ? 'cl_norm_6' : undefined,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'guard_cap',
        label: 'Hold onto your cap tight 🛡️',
        apply: () => ({
          logText: 'Street-smart moves — nobody snatched your headwear.',
          tone: 'normal',
          stats: { smarts: 2, happiness: 3 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'str_sneaker_wash',
    'street',
    10,
    45,
    'little_brother',
    'Saturday Sneaker Wash',
    '🪥',
    'Dusty week! Time to grab sunlight soap, warm water, and an old toothbrush for your sneakers.',
    [
      {
        id: 'scrub_white',
        label: 'Scrub midsoles snow-white ✨',
        apply: () => ({
          logText: 'Look brand new straight out the box! (+6 Looks, +7 Happiness)',
          tone: 'good',
          stats: { looks: 6, happiness: 7 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'swap_laces',
        label: 'Lace them cleanly in factory style 👟',
        apply: () => ({
          logText: 'Bar-laced like a pro! Ready for Monday.',
          tone: 'good',
          stats: { looks: 4, happiness: 5 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'leave_dusty',
        label: 'Leave them muddy & nap 😴',
        apply: () => ({
          logText: 'Got roasted gently by Cousin for dusty toes.',
          tone: 'normal',
          stats: { looks: -2, happiness: 1 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
  makeC(
    'str_puffer_winter',
    'street',
    11,
    42,
    'friend',
    'Freezing Highveld Morning!',
    '❄️',
    '6:30am frost on the grass! Everybody’s breath is smoking at the bus/taxi stop.',
    [
      {
        id: 'zip_puffer',
        label: 'Zip up & flex winter drip 🧥',
        apply: () => ({
          logText: 'Warm, sharp, and unbothered by the cold (+4 Health, +5 Looks)!',
          tone: 'good',
          stats: { health: 4, looks: 5, happiness: 5 },
          npcMood: 'Happy',
        }),
      },
      {
        id: 'share_beanie',
        label: 'Lend your spare beanie to shivering friend 🧶',
        apply: () => ({
          logText: 'Your friend couldn’t stop thanking you! Loyalty +14.',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 14,
          npcMood: 'Happy',
        }),
      },
      {
        id: 'shiver_tough',
        label: 'Just wear a tee looking tough 🥶',
        apply: () => ({
          logText: 'Teeth chattered all morning (-5 Health). Style doesn’t stop pneumonia!',
          tone: 'bad',
          stats: { health: -5, happiness: -4 },
          npcMood: 'Neutral',
        }),
      },
    ]
  ),
];

export const ALL_REAL_LIFE_DRAMA_SCENARIOS: DramaScenarioDef[] = [
  ...PARENT_DRAMA_SCENARIOS,
  ...SIBLING_COUSIN_SCENARIOS,
  ...FRIEND_DRAMA_SCENARIOS,
  ...ROMANCE_DRAMA_SCENARIOS,
  ...STREET_CULTURE_SCENARIOS,
];

export function findRealLifeDramaById(id: string): DramaScenarioDef | undefined {
  return ALL_REAL_LIFE_DRAMA_SCENARIOS.find((s) => s.id === id);
}

export function pickRealLifeDramaScenario(
  ctx: DramaPickContext,
  preferredCategories?: DramaCategory[]
): DramaScenarioDef | null {
  // Post-breakup 3+ months -> prioritize new crush encounter!
  if (!ctx.hasPartner && ctx.crushReadyAfterBreakup && ctx.age >= 13 && ctx.age <= 55) {
    const newCrush = ROMANCE_DRAMA_SCENARIOS.find((s) => s.id === 'rom_post_breakup_crush');
    if (newCrush && ctx.lastEventId !== newCrush.id) {
      return newCrush;
    }
  }

  const eligible = ALL_REAL_LIFE_DRAMA_SCENARIOS.filter((s) => {
    if (ctx.age < s.minAge || ctx.age > s.maxAge) return false;
    if (preferredCategories && preferredCategories.length > 0 && !preferredCategories.includes(s.category)) {
      return false;
    }
    if (s.requiresPartner && !ctx.hasPartner) return false;
    if (s.requiresSingle && ctx.hasPartner) return false;
    if (s.requiresCrushCooldownReady && !ctx.crushReadyAfterBreakup) return false;
    return true;
  });

  if (eligible.length === 0) return null;

  const nonRepeat = eligible.filter((s) => s.id !== ctx.lastEventId);
  const pool = nonRepeat.length > 0 ? nonRepeat : eligible;
  const unseen = pool.filter((s) => !ctx.seenEvents.includes(s.id));
  const finalPool = unseen.length > 0 ? unseen : pool;
  return finalPool[Math.floor(Math.random() * finalPool.length)];
}

export function buildDramaSituationCharacter(
  scenario: DramaScenarioDef,
  age: number,
  resolvedContact?: {
    name: string;
    gender: Gender;
    race: FiftyRace;
    personality: FiftyPersonality;
    ageOffset: number;
    mood?: string;
    traitsLabel?: string;
    speechLine?: string;
  }
): SituationCharacter {
  const src = resolvedContact ?? scenario.fallbackCharacter;
  const profile = resolveCharacterProfile(src.name, src.personality);
  const mood: CharacterMood =
    (src.mood as CharacterMood | undefined) ?? profile.defaultMood;

  const skinMap: Record<FiftyRace, string> = {
    Black: '#6D422A',
    Coloured: '#B87C52',
    White: '#F1C27D',
    Indian: '#9C6440',
    Asian: '#E5BA8C',
  };

  return {
    name: src.name,
    gender: src.gender,
    age: Math.max(4, Math.min(92, age + (src.ageOffset ?? 0))),
    race: src.race,
    personality: src.personality,
    traitsLabel: src.traitsLabel ?? profile.immutableTraits,
    mood,
    speechLine: src.speechLine ?? getCharacterVoiceLine(src.name, src.personality, mood),
    appearance: {
      skinTone: skinMap[src.race] ?? '#6D422A',
      hairColor: src.ageOffset >= 50 ? '#CBD5E1' : '#1C1917',
      hairStyle: src.gender === 'Female' ? 'braids' : 'short',
      hasGlasses: src.ageOffset >= 50,
    },
  };
}
