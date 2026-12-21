import { CharacterAppearance, Gender } from './types';
import { FiftyPersonality, FiftyRace, SituationCharacter } from './saFiftySituations';
import { EventChoiceOutcome } from './saLifestyleEvents';

export interface ViolenceOutcome extends EventChoiceOutcome {
  violenceDelta?: number;
  deathRisk?: number; // 0-100 percentage chance of death
  jailRisk?: number; // 0-100 percentage chance of arrest/jail
  deathCause?: string;
  deathLogText?: string;
  jailLogText?: string;
}

export interface ViolenceChoiceDef {
  id: string;
  label: string;
  deathRisk?: number; // Shown BEFORE choosing on Age 15+ risky options
  jailRisk?: number; // Shown BEFORE choosing when jail is possible
  apply: (ctx: {
    age: number;
    money: number;
    health: number;
    smarts: number;
    violenceLevel: number;
  }) => ViolenceOutcome;
}

export interface ViolenceEventDef {
  id: string;
  stage: 'toddler' | 'primary' | 'street' | 'deadly';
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
    appearance: CharacterAppearance;
  };
  choices: ViolenceChoiceDef[];
}

const APP = {
  blackB1: { skinTone: '#5C3824', hairColor: '#1C1917', hairStyle: 'short' as const, hasGlasses: false },
  blackB2: { skinTone: '#7B4B2E', hairColor: '#1C1917', hairStyle: 'fade' as const, hasGlasses: false },
  blackF1: { skinTone: '#5C3824', hairColor: '#1C1917', hairStyle: 'braids' as const, hasGlasses: false },
  blackF2: { skinTone: '#7B4B2E', hairColor: '#1C1917', hairStyle: 'afro' as const, hasGlasses: false },
  colM1: { skinTone: '#C68B59', hairColor: '#1C1917', hairStyle: 'fade' as const, hasGlasses: false },
  colF1: { skinTone: '#B57C52', hairColor: '#292524', hairStyle: 'long' as const, hasGlasses: false },
  whiteM1: { skinTone: '#F1C27D', hairColor: '#442C1D', hairStyle: 'short' as const, hasGlasses: false },
  indM1: { skinTone: '#9C6644', hairColor: '#1C1917', hairStyle: 'fade' as const, hasGlasses: false },
};

export function getViolenceTier(level: number): { label: string; tone: 'calm' | 'low' | 'street' | 'danger' | 'deadly' } {
  if (level >= 85) return { label: 'Deadly', tone: 'deadly' };
  if (level >= 60) return { label: 'Dangerous', tone: 'danger' };
  if (level >= 35) return { label: 'Street', tone: 'street' };
  if (level >= 15) return { label: 'Low', tone: 'low' };
  return { label: 'Peaceful', tone: 'calm' };
}

export function buildViolenceCharacter(
  char: ViolenceEventDef['character'],
  playerAge: number
): SituationCharacter {
  return {
    name: char.name,
    gender: char.gender,
    age: Math.max(1, Math.min(85, playerAge + (char.ageOffset ?? 0))),
    race: char.race,
    personality: char.personality,
    appearance: char.appearance,
  };
}

export const SA_VIOLENCE_EVENTS: ViolenceEventDef[] = [
  // =========================================================================
  // STAGE 1: AGE 0-5 — TODDLER / BABY FIGHTS (No weapons, no death)
  // =========================================================================
  {
    id: 'viol_toddler_toy_car',
    stage: 'toddler',
    title: 'Toy Car Tug-of-War!',
    emoji: '🚗',
    minAge: 1,
    maxAge: 5,
    description: 'Another toddler took your favourite toy car at crèche and zoomed off laughing! 🚗',
    character: {
      name: 'Little Junior',
      gender: 'Male',
      race: 'Black',
      personality: 'Foolish',
      appearance: APP.blackB1,
    },
    choices: [
      {
        id: 'grab_back',
        label: 'Grab it back ✊',
        apply: () => ({
          logText: 'You grabbed your toy car right back and gave Junior a tiny toddler shove — yours! 🚗',
          tone: 'normal',
          stats: { happiness: 5, health: -2 },
          violenceDelta: 2,
        }),
      },
      {
        id: 'cry',
        label: 'Cry loudly 😭',
        apply: () => ({
          logText: 'You wailed at maximum volume until the crèche auntie brought your toy car back 😭',
          tone: 'bad',
          stats: { happiness: -5 },
        }),
      },
      {
        id: 'share',
        label: 'Share & race together 🤝',
        apply: () => ({
          logText: 'You sat on the mat and raced the toy car back and forth together — besties! 😊',
          tone: 'good',
          stats: { happiness: 5, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'viol_toddler_biting',
    stage: 'toddler',
    title: 'Crèche Biting Drama!',
    emoji: '🧃',
    minAge: 1,
    maxAge: 5,
    description: 'Little Kayla tried to grab your Oros juice box and bit your arm when you held on! 🧃',
    character: {
      name: 'Little Kayla',
      gender: 'Female',
      race: 'Coloured',
      personality: 'Aggressive',
      appearance: APP.colF1,
    },
    choices: [
      {
        id: 'bite_back',
        label: 'Bite her arm back 😬',
        apply: () => ({
          logText: 'Eish! Two crying toddlers on the carpet — Auntie put you both in the naughty corner 😬',
          tone: 'bad',
          stats: { health: -2, happiness: -5 },
          violenceDelta: 3,
        }),
      },
      {
        id: 'push_away',
        label: 'Push her away gently 🖐️',
        apply: () => ({
          logText: 'You pushed Kayla onto the beanbag and kept your Oros juice safe 🧃',
          tone: 'normal',
          stats: { health: -2, happiness: 4 },
          violenceDelta: 1,
        }),
      },
      {
        id: 'call_auntie',
        label: 'Run to Auntie crying 🏃',
        apply: () => ({
          logText: 'Auntie kissed your arm better and gave you an extra Marie biscuit 🍪',
          tone: 'good',
          stats: { health: -1, happiness: 5 },
        }),
      },
    ],
  },
  {
    id: 'viol_toddler_slide_push',
    stage: 'toddler',
    title: 'Playground Slide Brawl',
    emoji: '🛝',
    minAge: 2,
    maxAge: 5,
    description: 'Little Liam blocks the top of the crèche slide and refuses to let anyone go down! 🛝',
    character: {
      name: 'Little Liam',
      gender: 'Male',
      race: 'White',
      personality: 'Foolish',
      appearance: APP.whiteM1,
    },
    choices: [
      {
        id: 'push_past',
        label: 'Push past him 😤',
        apply: () => ({
          logText: 'Boop! You pushed Liam onto the grass and zoomed down the slide giggling 😂',
          tone: 'normal',
          stats: { happiness: 5, health: -2 },
          violenceDelta: 2,
        }),
      },
      {
        id: 'cry_at_bottom',
        label: 'Sit down & cry 😢',
        apply: () => ({
          logText: 'You sat on the ladder pouting and crying until nap time 😢',
          tone: 'bad',
          stats: { happiness: -5 },
        }),
      },
      {
        id: 'take_turns',
        label: 'Say "please" & share turns 😊',
        apply: () => ({
          logText: 'You shouted "my turn please!" and played nicely together all morning 😊',
          tone: 'good',
          stats: { happiness: 5, smarts: 2 },
        }),
      },
    ],
  },

  // =========================================================================
  // STAGE 2: AGE 6-12 — PRIMARY SCHOOL FIGHTS (No death, max Health loss -15)
  // =========================================================================
  {
    id: 'viol_primary_thabo_push',
    stage: 'primary',
    title: 'Bully Thabo Pushes You!',
    emoji: '👊',
    minAge: 6,
    maxAge: 12,
    description: 'Bully Thabo pushes you hard onto the tarmac in front of everyone at break! 😡',
    character: {
      name: 'Thabo Mdluli',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      ageOffset: 1,
      appearance: APP.blackB2,
    },
    choices: [
      {
        id: 'fight_back',
        label: 'Fight back 👊',
        apply: ({ health }) => {
          const won = health >= 60 || Math.random() < 0.55;
          if (won) {
            return {
              logText:
                'You swung back and knocked Thabo down! Principal Nkosi gave you break detention, but the whole school respects you 💪',
              tone: 'good',
              stats: { health: -10, happiness: 10, looks: 10 },
              relationshipDelta: -15,
              violenceDelta: 6,
            };
          }
          return {
            logText:
              'Thabo landed two heavy punches before teachers split it up! Parents were called to the principal’s office 🤕',
            tone: 'bad',
            stats: { health: -15, happiness: -15, looks: 5 },
            relationshipDelta: -20,
            violenceDelta: 5,
          };
        },
      },
      {
        id: 'tell_teacher',
        label: 'Tell teacher 🏫',
        apply: () => ({
          logText: 'You reported Thabo to Mrs. Khumalo — he got detention and you got praised for maturity 🏫',
          tone: 'good',
          stats: { smarts: 10, happiness: 2 },
          relationshipDelta: -10,
        }),
      },
      {
        id: 'run',
        label: 'Run away 🏃',
        apply: () => ({
          logText: 'You sprinted straight to the classroom while kids laughed behind you 🏃',
          tone: 'bad',
          stats: { happiness: -10, looks: -5 },
        }),
      },
    ],
  },
  {
    id: 'viol_primary_lunch_bully',
    stage: 'primary',
    title: 'Bully Steals Your Lunch!',
    emoji: '🥪',
    minAge: 6,
    maxAge: 12,
    description: 'Big Cheslin snatches your lunch box by the tuckshop and dares you to do something! 🥪',
    character: {
      name: 'Cheslin Davids',
      gender: 'Male',
      race: 'Coloured',
      personality: 'Aggressive',
      ageOffset: 1,
      appearance: APP.colM1,
    },
    choices: [
      {
        id: 'fist_fight',
        label: 'Throw fists at break 👊',
        apply: () => {
          const sentToPrincipal = Math.random() < 0.5;
          return sentToPrincipal
            ? {
                logText:
                  'Big fist fight by the tuckshop! Both of you ended up in the principal’s office and your parents got called 📞',
                tone: 'bad',
                stats: { health: -14, happiness: -10, looks: 5 },
                violenceDelta: 7,
              }
            : {
                logText: 'You tackled Cheslin, got your kota back, and earned serious playground respect 💪',
                tone: 'good',
                stats: { health: -10, happiness: 10, looks: 10 },
                violenceDelta: 6,
              };
        },
      },
      {
        id: 'tell_teacher',
        label: 'Report to duty teacher 🏫',
        apply: () => ({
          logText: 'The duty teacher confiscated his break privileges and returned your lunch untouched 📚',
          tone: 'good',
          stats: { smarts: 10, happiness: 4 },
        }),
      },
      {
        id: 'let_go',
        label: 'Let him keep it 😢',
        apply: () => ({
          logText: 'You stayed hungry all afternoon while Cheslin ate your lunch 😢',
          tone: 'bad',
          stats: { happiness: -12, health: -4 },
        }),
      },
    ],
  },
  {
    id: 'viol_primary_yard_brawl',
    stage: 'primary',
    title: 'School Yard Brawl!',
    emoji: '💥',
    minAge: 7,
    maxAge: 12,
    description: 'A slap fight over marbles explodes into a dusty primary school yard brawl! 💥',
    character: {
      name: 'Kagiso Sithole',
      gender: 'Male',
      race: 'Black',
      personality: 'Foolish',
      appearance: APP.blackB1,
    },
    choices: [
      {
        id: 'jump_in',
        label: 'Jump into the brawl 🥊',
        apply: () => ({
          logText:
            'You traded punches and bruised ribs until the siren blew! Straight to detention & parents called 🏫',
          tone: 'bad',
          stats: { health: -15, happiness: -8, looks: 6 },
          violenceDelta: 8,
        }),
      },
      {
        id: 'fetch_principal',
        label: 'Fetch the teacher fast 🏫',
        apply: () => ({
          logText: 'You fetched Mr. Pretorius before anyone got badly hurt — gold star for smarts 🌟',
          tone: 'good',
          stats: { smarts: 10, happiness: 5 },
        }),
      },
      {
        id: 'step_back',
        label: 'Stay out of it 🚶',
        apply: () => ({
          logText: 'You grabbed your schoolbag and watched safely from the verandah 🚶',
          tone: 'normal',
          stats: { smarts: 4 },
        }),
      },
    ],
  },

  // =========================================================================
  // STAGE 3: AGE 13-14 — STREET VIOLENCE STARTS (Knobkerrie, stones, gangs; no death)
  // =========================================================================
  {
    id: 'viol_street_other_street',
    stage: 'street',
    title: 'Street Rival Showdown!',
    emoji: '🪨',
    minAge: 13,
    maxAge: 14,
    description: 'Older boys from another street march up with sticks and stones wanting to fight your street! 🪨',
    character: {
      name: 'Bongani Zungu',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      ageOffset: 2,
      appearance: APP.blackB2,
    },
    choices: [
      {
        id: 'join_fight',
        label: 'Join the street fight 🥊',
        apply: () => ({
          logText:
            'Stones and sticks flew! You took heavy knocks for the block, and the older gang boys gave you props 🥊',
          tone: 'bad',
          stats: { health: -20, happiness: -10 },
          relationshipDelta: 10,
          targetRelation: 'friend',
          violenceDelta: 15,
        }),
      },
      {
        id: 'stay_home',
        label: 'Stay home behind locked gates 🏠',
        apply: () => ({
          logText: 'Smart move — you stayed safe inside eating warm toast while sirens cleared the street 🏠',
          tone: 'good',
          stats: { happiness: 5 },
          violenceDelta: -2,
        }),
      },
      {
        id: 'stop_it',
        label: 'Try to talk both sides down 🤝',
        apply: () => ({
          logText: 'You stepped between them and calmed some tempers, though a flying stone clipped your shoulder 🤝',
          tone: 'normal',
          stats: { health: -10, smarts: 10, happiness: 5 },
          violenceDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'viol_street_knobkerrie',
    stage: 'street',
    title: 'Knobkerrie at School!',
    emoji: '🪵',
    minAge: 13,
    maxAge: 14,
    description: 'Someone brings a heavy wooden knobkerrie to high school and corners your mate behind the block! 🪵',
    character: {
      name: 'Tshepo Dube',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      ageOffset: 1,
      appearance: APP.blackB1,
    },
    choices: [
      {
        id: 'grab_stick',
        label: 'Grab a broomstick & fight 🪵',
        apply: () => ({
          logText: 'Wild clash behind the classrooms! You took a nasty bruise on your ribs before security intervened 🤕',
          tone: 'bad',
          stats: { health: -20, happiness: -10, looks: 6 },
          relationshipDelta: 10,
          violenceDelta: 16,
        }),
      },
      {
        id: 'call_principal',
        label: 'Alert the principal immediately 🏫',
        apply: () => ({
          logText: 'The knobkerrie was confiscated before anyone got cracked open — smart call 🏫',
          tone: 'good',
          stats: { smarts: 12, happiness: 5 },
        }),
      },
      {
        id: 'hide_class',
        label: 'Duck into class & lock door 🚪',
        apply: () => ({
          logText: 'You stayed completely safe indoors while the teacher handled the chaos 🚪',
          tone: 'normal',
          stats: { happiness: 3 },
        }),
      },
    ],
  },
  {
    id: 'viol_street_gang_recruit',
    stage: 'street',
    title: 'Gang Kids Recruiting!',
    emoji: '🕶️',
    minAge: 13,
    maxAge: 14,
    description: 'Older gang kids wait outside the tuckshop and ask you to join their street crew for respect & cash! 🕶️',
    character: {
      name: 'Sbu Nkomo',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      ageOffset: 2,
      appearance: APP.blackB2,
    },
    choices: [
      {
        id: 'join_gang',
        label: 'Join the street gang 🕶️',
        apply: () => ({
          logText: 'You shook hands with the crew and got handed R250 — your street Violence Level just jumped! 🕶️',
          tone: 'bad',
          stats: { happiness: -5, smarts: -8 },
          moneyDelta: 250,
          relationshipDelta: 15,
          violenceDelta: 18,
        }),
      },
      {
        id: 'refuse_politely',
        label: 'Say "No thanks, I’m good" 🚶',
        apply: () => ({
          logText: 'You kept it cool and walked straight home without beef 🚶',
          tone: 'good',
          stats: { smarts: 8, happiness: 5 },
        }),
      },
      {
        id: 'stand_up',
        label: 'Tell them to get lost 😤',
        apply: () => ({
          logText: 'They shoved you against the fence and kicked your ribs before walking off 🤕',
          tone: 'bad',
          stats: { health: -16, happiness: -10 },
          violenceDelta: 8,
        }),
      },
    ],
  },

  // =========================================================================
  // STAGE 4: AGE 15+ — MAJOR VIOLENCE — DEATH & JAIL ARE REAL
  // =========================================================================
  {
    id: 'viol_deadly_sipho_knife',
    stage: 'deadly',
    title: 'Knife Mugging!',
    emoji: '🔪',
    minAge: 15,
    maxAge: 85,
    description: 'Sipho pulls an Okapi knife at the taxi rank and barks: "Give me your phone RIGHT NOW!" 🔪',
    character: {
      name: 'Sipho Radebe',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      ageOffset: 2,
      appearance: APP.blackB2,
    },
    choices: [
      {
        id: 'give_phone',
        label: 'Give phone 📱',
        apply: ({ money }) => ({
          logText: 'You handed over your phone and kept your life — costs R2,000 to replace, eish! 📱',
          tone: 'bad',
          stats: { happiness: -20 },
          moneyDelta: -Math.min(money, 2000),
          violenceDelta: -2,
        }),
      },
      {
        id: 'fight_him',
        label: 'Fight him 🔪',
        deathRisk: 20,
        apply: () => ({
          logText:
            'BRUTAL knife struggle!! You got slashed badly across your arm and chest before bystanders chased Sipho off! (-40 Health) 🩸',
          tone: 'bad',
          stats: { health: -40, happiness: -15, looks: -5 },
          violenceDelta: 20,
          deathRisk: 20,
          deathCause: 'Fatally stabbed by Sipho while fighting over your phone',
          deathLogText: '💀 FATAL STABBING! Sipho plunged the knife deep while you fought over your phone.',
        }),
      },
      {
        id: 'run',
        label: 'Run for it 🏃',
        deathRisk: 5,
        apply: () => ({
          logText: 'You sprinted blindly across traffic, scraped your knee bad, and barely got away! 🏃',
          tone: 'bad',
          stats: { health: -10, happiness: -10 },
          violenceDelta: 4,
          deathRisk: 5,
          deathCause: 'Stabbed while trying to outrun an armed mugger',
          deathLogText: '💀 TRAGIC! Sipho caught up as you tripped and stabbed you fatally.',
        }),
      },
    ],
  },
  {
    id: 'viol_deadly_soweto_gang',
    stage: 'deadly',
    title: 'Soweto Gang War!',
    emoji: '⚔️',
    minAge: 15,
    maxAge: 70,
    description: 'The street gang calls you up: "Big gang fight tonight in Soweto — bring a weapon and ride with us!" ⚔️',
    character: {
      name: 'Kabelo "Blade" Nkosi',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      ageOffset: 3,
      appearance: APP.blackB1,
    },
    choices: [
      {
        id: 'join_gang_war',
        label: 'Join the gang fight ⚔️',
        deathRisk: 25,
        jailRisk: 30,
        apply: () => ({
          logText:
            'Chaos in Soweto!! Panga and bottle wounds everywhere — you survived battered and shaken (-35 Health) 🩸',
          tone: 'bad',
          stats: { health: -35, happiness: -20 },
          relationshipDelta: 15,
          violenceDelta: 25,
          deathRisk: 25,
          jailRisk: 30,
          deathCause: 'Killed during a deadly gang war in Soweto',
          deathLogText: '💀 KILLED IN GANG WAR! You did not make it out of the Soweto ambush alive.',
          jailLogText:
            '🚓 SAPS RAID!! Police surrounded the Soweto gang fight and locked you up for public violence!',
        }),
      },
      {
        id: 'refuse_gang',
        label: 'Refuse & stay out 🙅',
        apply: () => ({
          logText: 'You turned off your phone and stayed home — the gang called you soft and iced you out 🙅',
          tone: 'normal',
          stats: { happiness: -5 },
          relationshipDelta: -20,
          violenceDelta: -5,
        }),
      },
      {
        id: 'tell_police',
        label: 'Tip off the police 🚓',
        deathRisk: 5,
        apply: () => ({
          logText: 'You tipped off SAPS anonymously — they broke up the gang fight, though the crew suspects a snitch 🚓',
          tone: 'good',
          stats: { smarts: 10, happiness: 5 },
          relationshipDelta: -25,
          violenceDelta: -8,
          deathRisk: 5,
          deathCause: 'Killed in gang retaliation after tipping off the police',
          deathLogText: '💀 RETALIATION! Someone leaked your tip and the gang ambushed you outside.',
        }),
      },
    ],
  },
  {
    id: 'viol_deadly_tavern_fight',
    stage: 'deadly',
    title: 'Tavern Bottle Brawl!',
    emoji: '🍾',
    minAge: 15,
    maxAge: 85,
    description: 'A drunken shouting match inside the tavern explodes — beer bottles are flying everywhere! 🍾',
    character: {
      name: 'Devon Abrahams',
      gender: 'Male',
      race: 'Coloured',
      personality: 'Aggressive',
      ageOffset: 2,
      appearance: APP.colM1,
    },
    choices: [
      {
        id: 'hide',
        label: 'Duck & hide behind the bar 🙈',
        apply: () => ({
          logText: 'Glass shattered above your head while you stayed low and escaped without a scratch 🙈',
          tone: 'normal',
          stats: { happiness: -5 },
        }),
      },
      {
        id: 'fight',
        label: 'Grab a bottle & fight 🍾',
        deathRisk: 15,
        jailRisk: 15,
        apply: () => ({
          logText:
            'WILD tavern brawl!! Sliced on your forearm by broken glass and kicked in the ribs (-30 Health) 🩸',
          tone: 'bad',
          stats: { health: -30, happiness: -15, looks: -4 },
          violenceDelta: 18,
          deathRisk: 15,
          jailRisk: 15,
          deathCause: 'Killed by a broken bottle in a tavern brawl',
          deathLogText: '💀 FATAL INJURY! A jagged broken bottle hit an artery during the tavern brawl.',
          jailLogText: '🚓 BUSTED! Metro Police arrived at the tavern and arrested you for assault with intent!',
        }),
      },
      {
        id: 'help_friend',
        label: 'Drag your injured friend out 🩹',
        deathRisk: 5,
        apply: () => ({
          logText: 'You took a flying bottle to the shoulder while dragging your friend outside to safety ❤️',
          tone: 'good',
          stats: { health: -15, happiness: 15 },
          relationshipDelta: 25,
          violenceDelta: 4,
          deathRisk: 5,
          deathCause: 'Struck fatally while rescuing a friend from a tavern fight',
          deathLogText: '💀 HEROIC TRAGEDY! A stray knife hit you while pulling your friend out of the tavern.',
        }),
      },
    ],
  },
  {
    id: 'viol_deadly_taxi_war',
    stage: 'deadly',
    title: 'Taxi War Crossfire!',
    emoji: '🚐',
    minAge: 15,
    maxAge: 85,
    description: 'Rival taxi associations clash at Marabastad rank — shots ring out across the commuter queue! 🚐',
    character: {
      name: 'Mandla Dladla',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      ageOffset: 8,
      appearance: APP.blackB2,
    },
    choices: [
      {
        id: 'take_cover',
        label: 'Dive behind a concrete wall 🧱',
        deathRisk: 5,
        apply: () => ({
          logText: 'Your heart pounded out of your chest as you crawled safely behind a brick kiosk 🧱',
          tone: 'bad',
          stats: { health: -8, happiness: -15 },
          deathRisk: 5,
          deathCause: 'Hit by a stray bullet during a Pretoria taxi war',
          deathLogText: '💀 STRAY BULLET! A stray round caught you while diving for cover at the rank.',
        }),
      },
      {
        id: 'charge_chaos',
        label: 'Sprint through the middle to save your bag 🎒',
        deathRisk: 25,
        apply: () => ({
          logText: 'Crazy risk! You grazed a metal pole and pulled a muscle diving out with your bag (-30 Health) 🎒',
          tone: 'bad',
          stats: { health: -30, happiness: -15 },
          moneyDelta: 500,
          violenceDelta: 8,
          deathRisk: 25,
          deathCause: 'Shot dead in taxi war crossfire at Marabastad rank',
          deathLogText: '💀 CROSSFIRE! You ran straight into taxi war gunfire and did not survive.',
        }),
      },
      {
        id: 'shield_gogo',
        label: 'Shield a terrified gogo & crawl away 🛡️',
        deathRisk: 10,
        apply: () => ({
          logText: 'You scraped your knees shielding an elderly gogo behind a steel stall — pure Ubuntu ❤️',
          tone: 'good',
          stats: { health: -12, happiness: 20 },
          relationshipDelta: 20,
          deathRisk: 10,
          deathCause: 'Killed shielding a commuter in a taxi rank shooting',
          deathLogText: '💀 TRAGIC HERO! You took fatal fire while shielding a gogo at the rank.',
        }),
      },
    ],
  },
  {
    id: 'viol_deadly_house_robbery',
    stage: 'deadly',
    title: '2 AM House Robbery!',
    emoji: '🏠',
    minAge: 15,
    maxAge: 85,
    description: 'Burglar bars snap at 2 AM — armed robbers burst into your house demanding cash and keys! 🏠',
    character: {
      name: 'Masked Tsotsi',
      gender: 'Male',
      race: 'Black',
      personality: 'Aggressive',
      ageOffset: 5,
      appearance: APP.blackB1,
    },
    choices: [
      {
        id: 'fight_robbers',
        label: 'Fight the robbers with a cricket bat 🏏',
        deathRisk: 30,
        apply: () => ({
          logText:
            'TERRIFYING brawl in the dark!! You drove them out the gate, though you took brutal cuts (-45 Health) 🩸',
          tone: 'bad',
          stats: { health: -45, happiness: -20 },
          violenceDelta: 22,
          deathRisk: 30,
          deathCause: 'Killed fighting armed robbers during a 2 AM house break-in',
          deathLogText: '💀 KILLED IN HOME INVASION! Armed robbers overpowered you inside the lounge.',
        }),
      },
      {
        id: 'hand_over',
        label: 'Stay calm & hand over cash/keys 🔑',
        apply: ({ money }) => ({
          logText: 'You stayed calm, handed over valuables, and survived unharmed — shook for days! 🔑',
          tone: 'bad',
          stats: { happiness: -20 },
          moneyDelta: -Math.min(money, 3500),
        }),
      },
      {
        id: 'hide_cupboard',
        label: 'Hide silently in the back cupboard 🚪',
        deathRisk: 5,
        apply: ({ money }) => ({
          logText: 'They ransacked the lounge and grabbed cash before fleeing into the night 🚪',
          tone: 'bad',
          stats: { happiness: -15 },
          moneyDelta: -Math.min(money, 2500),
          deathRisk: 5,
          deathCause: 'Found and killed during a house robbery',
          deathLogText: '💀 TRAGIC! One of the robbers opened the cupboard door and attacked you.',
        }),
      },
    ],
  },
  {
    id: 'viol_deadly_groove_stabbing',
    stage: 'deadly',
    title: 'Knife Outside the Groove!',
    emoji: '🩸',
    minAge: 16,
    maxAge: 70,
    description: 'A furious guy outside a Hatfield club flashes a knife because you accidentally bumped his drink! 🔪',
    character: {
      name: 'Riaan Venter',
      gender: 'Male',
      race: 'White',
      personality: 'Aggressive',
      ageOffset: 3,
      appearance: APP.whiteM1,
    },
    choices: [
      {
        id: 'brawl_outside',
        label: 'Step up & fight him 🥊',
        deathRisk: 22,
        jailRisk: 20,
        apply: () => ({
          logText: 'Brutal alley fight!! Deep cut on your shoulder and ambulance siren wailing (-38 Health) 🚑',
          tone: 'bad',
          stats: { health: -38, happiness: -20, looks: -5 },
          violenceDelta: 22,
          deathRisk: 22,
          jailRisk: 20,
          deathCause: 'Stabbed outside a Hatfield nightclub in a fight',
          deathLogText: '💀 FATAL STABBING! You collapsed on the pavement outside the club.',
          jailLogText: '🚓 ARRESTED! Police arrived at the club entrance and cuffed you after the stabbing!',
        }),
      },
      {
        id: 'buy_drink_peace',
        label: 'Buy him a replacement & apologize (-R150) 🍺',
        apply: ({ money }) => ({
          logText: 'Smart street wisdom — R150 cooled the beef instantly and saved your life 🙏',
          tone: 'good',
          stats: { smarts: 8, happiness: 5 },
          moneyDelta: money >= 150 ? -150 : 0,
          violenceDelta: -3,
        }),
      },
      {
        id: 'sprint_bouncers',
        label: 'Run straight to the bouncers 🏃',
        deathRisk: 5,
        apply: () => ({
          logText: 'Bouncers threw him off the block before he could catch up to you 🏃',
          tone: 'normal',
          stats: { health: -5, happiness: -5 },
          deathRisk: 5,
          deathCause: 'Stabbed while running toward nightclub bouncers',
          deathLogText: '💀 CAUGHT! He lunged right before you reached the club door.',
        }),
      },
    ],
  },
];
