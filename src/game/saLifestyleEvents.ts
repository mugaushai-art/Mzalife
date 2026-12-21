export interface EventChoiceOutcome {
  logText: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  stats?: {
    health?: number;
    happiness?: number;
    smarts?: number;
    looks?: number;
  };
  moneyDelta?: number;
  relationshipDelta?: number;
  targetRelation?: 'any' | 'friend' | 'family' | 'partner';
}

export interface EventChoiceDef {
  id: string;
  label: string;
  apply: (ctx: {
    age: number;
    months: number;
    money: number;
    smarts: number;
    looks: number;
    health: number;
  }) => EventChoiceOutcome;
}

export interface MonthlyEventDef {
  id: string;
  title?: string;
  minAge: number;
  maxAge: number;
  description: string;
  choices: EventChoiceDef[];
}

export const SA_LIFESTYLE_EVENTS: MonthlyEventDef[] = [
  // =========================================================================
  // EARLY CHILDHOOD CHOICE BOXES (AGES 1 - 4)
  // =========================================================================
  {
    id: 'tot_marie_biscuit',
    title: "Gogo's Marie Biscuit",
    minAge: 1,
    maxAge: 4,
    description: 'Gogo hands you a warm cup of rooibos tea and a Marie biscuit 🍪',
    choices: [
      {
        id: 'dunk',
        label: 'Dunk it in the tea 😋',
        apply: () => ({
          logText: 'Lekker! Half the biscuit melted in the cup, and you laughed anyway 😋',
          tone: 'good',
          stats: { happiness: 7, health: 2 },
          relationshipDelta: 6,
          targetRelation: 'family',
        }),
      },
      {
        id: 'share_gogo',
        label: 'Give half back to Gogo ❤️',
        apply: () => ({
          logText: 'Shame, Gogo smiled from ear to ear and gave you a big hug ❤️',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 10,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'tot_candle_shadows',
    title: 'Candlelight Shadows',
    minAge: 1,
    maxAge: 4,
    description: 'Eish, load shedding hit at bath time and Mama lit three candles 🕯️',
    choices: [
      {
        id: 'shadow_puppets',
        label: 'Make shadow bunnies 🐰',
        apply: () => ({
          logText: 'Yebo! You and Mama made giant bunnies on the wall till the lights came back 🕯️',
          tone: 'good',
          stats: { happiness: 8, smarts: 2 },
          relationshipDelta: 8,
          targetRelation: 'family',
        }),
      },
      {
        id: 'cry_dark',
        label: 'Cry at the dark 😢',
        apply: () => ({
          logText: 'Eish, the shadows looked spooky so Mama sang until you fell asleep 😢',
          tone: 'normal',
          stats: { happiness: -3, health: 2 },
          relationshipDelta: 4,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'tot_guinea_fowl',
    title: 'Yard Guinea Fowl',
    minAge: 1,
    maxAge: 4,
    description: 'A noisy flock of spotted guinea fowl waddles across the Pretoria lawn 🐦',
    choices: [
      {
        id: 'chase',
        label: 'Chase them giggling 😂',
        apply: () => ({
          logText: 'Aweh! You sprinted across the grass while they flapped up onto the wall 😂',
          tone: 'good',
          stats: { health: 5, happiness: 7 },
        }),
      },
      {
        id: 'feed_crumbs',
        label: 'Toss bread crumbs 🍞',
        apply: () => ({
          logText: 'You gently tossed crumbs and watched them peck right near your shoes 😊',
          tone: 'good',
          stats: { smarts: 3, happiness: 5 },
        }),
      },
    ],
  },
  {
    id: 'tot_pap_boerewors',
    title: 'Sunday Braai Plate',
    minAge: 1,
    maxAge: 4,
    description: 'Uncle cuts a tiny juicy piece of boerewors off the braai for you 🔥',
    choices: [
      {
        id: 'eat_fast',
        label: 'Gobble it up 😋',
        apply: () => ({
          logText: 'Lekker! You smeared tomato sauce on both cheeks and asked for more 😋',
          tone: 'good',
          stats: { happiness: 8, health: 3 },
          relationshipDelta: 6,
          targetRelation: 'family',
        }),
      },
      {
        id: 'play_food',
        label: 'Build a pap tower 🎨',
        apply: () => ({
          logText: 'Mama sighed "mara why!" while you sculpted a castle out of warm pap 😂',
          tone: 'normal',
          stats: { happiness: 6, looks: -2, smarts: 2 },
        }),
      },
    ],
  },

  // =========================================================================
  // 1. SCHOOL LIFE INTERACTIONS (AGES 5 - 18)
  // =========================================================================
  {
    id: 'sch_chewing_gum',
    title: 'Chewing Gum in Class',
    minAge: 6,
    maxAge: 18,
    description: 'Eish! Your teacher spots your jaw moving mid-lesson and asks what you are chewing 🍬',
    choices: [
      {
        id: 'spit_bin',
        label: 'Own up & spit it in the bin 🗑️',
        apply: () => ({
          logText: 'Sharp sharp — you tossed the Chappies quietly and avoided detention 🗑️',
          tone: 'normal',
          stats: { smarts: 2, happiness: -2 },
          relationshipDelta: 4,
        }),
      },
      {
        id: 'swallow_fast',
        label: 'Swallow it & say "Nothing!" 😬',
        apply: () => ({
          logText: 'Eish, you swallowed a whole peppermint gum and your stomach felt weird 😬',
          tone: 'bad',
          stats: { health: -3, happiness: 2 },
        }),
      },
      {
        id: 'blow_bubble',
        label: 'Blow a huge bubble 😂',
        apply: () => ({
          logText: 'The whole class erupted laughing, mara why — straight to detention! 😂',
          tone: 'bad',
          stats: { happiness: 7, smarts: -4 },
          relationshipDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'sch_sleeping_class',
    title: 'Napping in Maths',
    minAge: 6,
    maxAge: 18,
    description: 'You stayed up too late on TikTok and nodded off face-down on your Maths desk 😴',
    choices: [
      {
        id: 'wake_answer',
        label: 'Snap awake & guess the answer 🧠',
        apply: ({ smarts }) =>
          smarts >= 58
            ? {
                logText: 'Yebo! You somehow yelled "42!" half-asleep and got it right 🤯',
                tone: 'good',
                stats: { smarts: 4, happiness: 6 },
              }
            : {
                logText: 'You yelled "Pretoria!" during algebra and everyone lost it laughing 😂',
                tone: 'bad',
                stats: { happiness: 2, smarts: -3 },
              },
      },
      {
        id: 'apologize_wash',
        label: 'Say "Sorry Ma’am, wash my face" 💧',
        apply: () => ({
          logText: 'Cold tap water woke you right up and the teacher let it slide 💧',
          tone: 'normal',
          stats: { health: 3, smarts: 1 },
        }),
      },
    ],
  },
  {
    id: 'sch_copy_homework',
    title: 'Homework Copy Request',
    minAge: 7,
    maxAge: 18,
    description: '"Howzit bro, let me copy your Life Sciences homework before the bell!" whispers your desk mate 📝',
    choices: [
      {
        id: 'let_copy',
        label: 'Slide your book over 🤝',
        apply: () => ({
          logText: 'Sharp sharp! They copied half your page and bought you a lollipop at break 🤝',
          tone: 'good',
          stats: { happiness: 5, smarts: -2 },
          relationshipDelta: 10,
          targetRelation: 'friend',
        }),
      },
      {
        id: 'explain_quickly',
        label: 'Explain the answers instead 🧠',
        apply: () => ({
          logText: 'You taught them in 4 minutes flat — both of you passed the spot check! 🧠',
          tone: 'good',
          stats: { smarts: 5, happiness: 4 },
          relationshipDelta: 8,
          targetRelation: 'friend',
        }),
      },
      {
        id: 'say_no',
        label: 'Refuse — do your own work 🙅',
        apply: () => ({
          logText: 'They muttered "shame, mara why" and scrambled to write before the teacher walked in 🙅',
          tone: 'normal',
          stats: { smarts: 2, happiness: -2 },
          relationshipDelta: -7,
          targetRelation: 'friend',
        }),
      },
    ],
  },
  {
    id: 'sch_break_fight',
    title: 'Break Time Fight!',
    minAge: 8,
    maxAge: 18,
    description: 'A crowd yells "FIGHT! FIGHT!" behind the school prefab classrooms during break 🥊',
    choices: [
      {
        id: 'break_it_up',
        label: 'Step in & break it up 🤝',
        apply: () => ({
          logText: 'Aweh! You cooled both of them down before prefects arrived — teachers praised your maturity 🤝',
          tone: 'good',
          stats: { smarts: 4, happiness: 5, health: -1 },
          relationshipDelta: 10,
        }),
      },
      {
        id: 'watch_cheer',
        label: 'Watch from the front row 👀',
        apply: () => ({
          logText: 'Eish, you watched till the deputy principal blew the whistle and made everyone pick up litter 👀',
          tone: 'normal',
          stats: { happiness: 3, smarts: -2 },
        }),
      },
      {
        id: 'walk_tuckshop',
        label: 'Walk away to the tuckshop 🥧',
        apply: () => ({
          logText: 'Smart move — no detention, and you grabbed a warm pie before the queue grew 🥧',
          tone: 'good',
          stats: { smarts: 3, happiness: 4 },
        }),
      },
    ],
  },
  {
    id: 'sch_first_team',
    title: 'First Team Trials',
    minAge: 10,
    maxAge: 18,
    description: 'The coach just pinned up the First Team list for soccer, netball, and rugby on the board! ⚽',
    choices: [
      {
        id: 'train_hard',
        label: 'Give 110% at practice 💪',
        apply: ({ health }) =>
          health >= 55
            ? {
                logText: 'Yebo!! You made First Team and got your proud jersey in front of the school! 🏆',
                tone: 'milestone',
                stats: { health: 6, looks: 5, happiness: 12 },
                relationshipDelta: 10,
              }
            : {
                logText: 'Eish, you made reserves for now — coach told you to keep building fitness 💪',
                tone: 'normal',
                stats: { health: 4, happiness: 2 },
              },
      },
      {
        id: 'cheer_squad',
        label: 'Stick to cheering from the stands 📣',
        apply: () => ({
          logText: 'You led the Mzansi war-cry chants in the pavilion and lost your voice cheering! 📣',
          tone: 'good',
          stats: { happiness: 7 },
          relationshipDelta: 6,
          targetRelation: 'friend',
        }),
      },
    ],
  },
  {
    id: 'sch_group_chat_rumor',
    title: 'Group Chat Rumour',
    minAge: 11,
    maxAge: 18,
    description: 'Eish! Someone screenshotted a fake rumour about you in the grade WhatsApp group 📱',
    choices: [
      {
        id: 'clapback_calm',
        label: 'Post facts calmly & mute drama 🧘',
        apply: () => ({
          logText: 'Sharp sharp! Everyone saw right through the fake screenshot and backed you up 🧘',
          tone: 'good',
          stats: { smarts: 4, happiness: 4, looks: 2 },
          relationshipDelta: 6,
        }),
      },
      {
        id: 'roast_back',
        label: 'Drop a savage voice note 🔥',
        apply: () => ({
          logText: 'Your spicy voice note went viral across three grades — chaotic but hilarious 🔥',
          tone: 'normal',
          stats: { happiness: 5, smarts: -3 },
          relationshipDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'sch_principals_office',
    title: "Principal's Office",
    minAge: 7,
    maxAge: 18,
    description: 'The intercom crackles across every class: "Please report to the Principal’s office immediately" 😬',
    choices: [
      {
        id: 'polite_respect',
        label: 'Speak politely & own any mistake 🙏',
        apply: () => ({
          logText: 'Turns out they wanted you to carry trophies for assembly — lekker surprise! 🏆',
          tone: 'good',
          stats: { happiness: 8, smarts: 3 },
        }),
      },
      {
        id: 'panic_sweat',
        label: 'Sweat & blame your friend 😅',
        apply: () => ({
          logText: 'Eish, you panicked and gave away your buddy’s prank — awkward walk back! 😅',
          tone: 'bad',
          stats: { happiness: -5 },
          relationshipDelta: -12,
          targetRelation: 'friend',
        }),
      },
    ],
  },
  {
    id: 'sch_matric_date_ask',
    title: 'Matric Dance Date',
    minAge: 16,
    maxAge: 18,
    description: 'A classmate walks up holding roses and a poster asking you to the Matric Dance! 🌹',
    choices: [
      {
        id: 'say_yes',
        label: 'Say "Yebo, let’s go!" ❤️',
        apply: () => ({
          logText: 'Everyone clapped in the quad! You locked in a lekker Matric Dance date ❤️',
          tone: 'milestone',
          stats: { happiness: 12, looks: 4 },
          relationshipDelta: 15,
        }),
      },
      {
        id: 'go_with_friends',
        label: 'Decline politely & go with squad 🤝',
        apply: () => ({
          logText: 'No awkwardness — you kept it honest and planned a wild group entrance with friends 🤝',
          tone: 'normal',
          stats: { happiness: 5 },
          relationshipDelta: 4,
          targetRelation: 'friend',
        }),
      },
    ],
  },
  {
    id: 'sch_school_trip',
    title: 'Mzansi School Excursion',
    minAge: 8,
    maxAge: 18,
    description: 'Your grade is going on a bus trip to Gold Reef City / uShaka Marine World / Table Mountain! 🚌',
    choices: [
      {
        id: 'pay_go',
        label: 'Go on the trip (-R250) 🎢',
        apply: ({ money }) =>
          money >= 250
            ? {
                logText: 'Lekker man!! Singing on the back seat of the bus and riding rollercoasters all day 🎢',
                tone: 'milestone',
                stats: { happiness: 13, smarts: 3 },
                moneyDelta: -250,
                relationshipDelta: 10,
                targetRelation: 'friend',
              }
            : {
                logText: 'The school sponsored your ticket! You had the best day with your classmates 🎢',
                tone: 'good',
                stats: { happiness: 11, smarts: 3 },
                relationshipDelta: 8,
                targetRelation: 'friend',
              },
      },
      {
        id: 'stay_behind',
        label: 'Stay back & study quietly 📚',
        apply: () => ({
          logText: 'Quiet day at school — you got ahead on revision while everyone else was away 📚',
          tone: 'normal',
          stats: { smarts: 5, happiness: -4 },
        }),
      },
    ],
  },
  {
    id: 'sch_last_kota',
    title: 'Last Kota at Canteen!',
    minAge: 8,
    maxAge: 18,
    description: 'The canteen ran out of vetkoek and there is ONE loaded kota left on the counter! 🥪',
    choices: [
      {
        id: 'buy_split',
        label: 'Buy it (-R35) & split with a friend 🤝',
        apply: ({ money }) => ({
          logText: 'Sharp sharp! You and your mate devoured that spicy atchar kota together 🥪',
          tone: 'good',
          stats: { happiness: 9, health: -1 },
          moneyDelta: money >= 35 ? -35 : 0,
          relationshipDelta: 12,
          targetRelation: 'friend',
        }),
      },
      {
        id: 'grab_first',
        label: 'Elbows out — claim it yourself! 😤',
        apply: () => ({
          logText: 'You got the last kota, though two hungry kids gave you serious side-eye 😤',
          tone: 'normal',
          stats: { happiness: 5, health: -2 },
          relationshipDelta: -6,
        }),
      },
      {
        id: 'eat_apple',
        label: 'Skip the rush & eat fruit 🍎',
        apply: () => ({
          logText: 'Healthy and peaceful — you saved your pocket money too 🍎',
          tone: 'normal',
          stats: { health: 4, smarts: 1 },
          moneyDelta: 20,
        }),
      },
    ],
  },
  {
    id: 'sch_cat_loadshedding',
    title: 'Exam Lab Blackout',
    minAge: 10,
    maxAge: 18,
    description: 'Stage 6 load shedding switches off every computer in the lab right before saving! 💻',
    choices: [
      {
        id: 'autosave_win',
        label: 'Check auto-recovery calmly 🧠',
        apply: () => ({
          logText: 'Yebo! Auto-save kept 95% of your work — teacher called you a tech wizard 💻',
          tone: 'good',
          stats: { smarts: 6, happiness: 6 },
        }),
      },
      {
        id: 'cheer_early_bell',
        label: 'Celebrate early break time 🎉',
        apply: () => ({
          logText: 'Aweh! Whole class cheered when the teacher let you chill outside in the sun 🎉',
          tone: 'good',
          stats: { happiness: 8, smarts: -2 },
        }),
      },
    ],
  },
  {
    id: 'sch_interhigh_gees',
    title: 'Inter-High Gees',
    minAge: 13,
    maxAge: 18,
    description: 'It’s Inter-High Derby Day and your rivals are singing louder across the athletics track! 🥁',
    choices: [
      {
        id: 'lead_gees',
        label: 'Grab the drum & lead the chant 🥁',
        apply: () => ({
          logText: 'Lekker gees!! Your section shook the whole stadium and won the spirit trophy 🏆',
          tone: 'milestone',
          stats: { happiness: 11, looks: 3 },
          relationshipDelta: 10,
        }),
      },
      {
        id: 'run_relay',
        label: 'Sub into the 4x100m relay 🏃',
        apply: () => ({
          logText: 'You burned down the home straight and pipped second place on the line! 🏃',
          tone: 'good',
          stats: { health: 7, happiness: 9 },
        }),
      },
    ],
  },
  {
    id: 'sch_locker_cash',
    title: 'Lost R200 at School',
    minAge: 7,
    maxAge: 18,
    description: 'You spot a R200 note lying near the school hall steps after assembly 💵',
    choices: [
      {
        id: 'hand_office',
        label: 'Hand it in to the office 🙏',
        apply: () => ({
          logText: 'A Grade 8 crying over lost tuckshop money hugged you and called you a hero 🙏',
          tone: 'good',
          stats: { happiness: 9, smarts: 3 },
          relationshipDelta: 10,
        }),
      },
      {
        id: 'pocket_quietly',
        label: 'Pocket it — finder’s keepers 🤫',
        apply: () => ({
          logText: 'Eish, R200 richer, though you kept looking over your shoulder all week 💵',
          tone: 'normal',
          stats: { happiness: 4 },
          moneyDelta: 200,
        }),
      },
    ],
  },

  // =========================================================================
  // 2. TOWNSHIP / STREET LIFE (AGES 6 - 85)
  // =========================================================================
  {
    id: 'tw_taxi_centurion',
    title: 'Centurion! R25!',
    minAge: 10,
    maxAge: 80,
    description: 'A Quantum driver leans out his window shouting "Centurion! Centurion! R25! Sharp sharp!" 🚐',
    choices: [
      {
        id: 'hop_in_front',
        label: 'Hop in front & count change (-R25) 🧮',
        apply: ({ money }) => ({
          logText: 'You handled front-seat change like a pro accountant and got to Centurion in 15 mins! 🚐',
          tone: 'good',
          stats: { smarts: 4, happiness: 5 },
          moneyDelta: money >= 25 ? -25 : 0,
        }),
      },
      {
        id: 'walk_save',
        label: 'Walk the shortcut & save R25 🚶',
        apply: () => ({
          logText: 'Lekker exercise! You got your steps in and kept the R25 in your pocket 🚶',
          tone: 'normal',
          stats: { health: 5, happiness: 2 },
        }),
      },
    ],
  },
  {
    id: 'tw_taxi_loud_music',
    title: 'Taxi Bass Rattling',
    minAge: 8,
    maxAge: 80,
    description: 'You’re squeezed 4-to-a-row in a full taxi and someone is blasting Amapiano on a phone speaker 🔊',
    choices: [
      {
        id: 'ask_earphones',
        label: 'Say "Sharp, please use earphones" 🎧',
        apply: () => ({
          logText: 'Half the taxi nodded "yebo!" and the guy actually turned it down 🙏',
          tone: 'good',
          stats: { happiness: 6, smarts: 2 },
        }),
      },
      {
        id: 'vibe_along',
        label: 'Nod your head to the log drums 🎶',
        apply: () => ({
          logText: 'By the third robot the whole taxi was humming the chorus together! Lekker Mzansi vibe 🎶',
          tone: 'good',
          stats: { happiness: 7 },
        }),
      },
      {
        id: 'put_earphones',
        label: 'Zone out & look out window 🪟',
        apply: () => ({
          logText: 'Peaceful enough — you watched jacarandas blur past till your stop 🪟',
          tone: 'normal',
          stats: { health: 2 },
        }),
      },
    ],
  },
  {
    id: 'tw_street_soccer_r50',
    title: 'R50 Street Soccer Challenge',
    minAge: 8,
    maxAge: 45,
    description: 'Local guys set up crate goalposts in the street: "Winner takes R50! You in?" ⚽',
    choices: [
      {
        id: 'play_strikers',
        label: 'Lace up & play striker! ⚽',
        apply: ({ health }) =>
          health >= 55 || Math.random() > 0.4
            ? {
                logText: 'AWEH!! You nut-megged the keeper and won R50 cash for the squad! 🤑',
                tone: 'milestone',
                stats: { health: 6, happiness: 11, looks: 3 },
                moneyDelta: 50,
                relationshipDelta: 10,
                targetRelation: 'friend',
              }
            : {
                logText: 'Close 3–2 loss, though everybody cheered your overhead kick! ⚽',
                tone: 'normal',
                stats: { health: 5, happiness: 4 },
              },
      },
      {
        id: 'be_keeper',
        label: 'Play safe in goal 🧤',
        apply: () => ({
          logText: 'Sharp saves! Your squad scraped a draw and shared cold drinks after 🧤',
          tone: 'good',
          stats: { health: 4, happiness: 6 },
          relationshipDelta: 6,
          targetRelation: 'friend',
        }),
      },
    ],
  },
  {
    id: 'tw_robots_sneakers',
    title: 'Robot Sneaker Hustler',
    minAge: 12,
    maxAge: 75,
    description: 'At the red robots, a guy whispers: "Howzit boss, fresh Jordan 4s — R250 last price!" 👟',
    choices: [
      {
        id: 'inspect_sole',
        label: 'Check the stitching closely 🔍',
        apply: () => ({
          logText: 'Sharp! The swoosh was upside down — you laughed and walked away with your cash safe 🔍',
          tone: 'good',
          stats: { smarts: 5, happiness: 4 },
        }),
      },
      {
        id: 'buy_them',
        label: 'Buy them quick (-R250) 👟',
        apply: ({ money }) =>
          money >= 250
            ? {
                logText: 'Eish! Halfway home the sole flapped open like a duck — "mara why!" 😭',
                tone: 'bad',
                stats: { happiness: -7, smarts: -3, looks: -3 },
                moneyDelta: -250,
              }
            : {
                logText: 'You checked your pockets — empty! Saved yourself from a terrible buy 😅',
                tone: 'normal',
                stats: { smarts: 2 },
              },
      },
    ],
  },
  {
    id: 'tw_ice_cream_truck',
    title: 'Ice Cream Truck Bell!',
    minAge: 5,
    maxAge: 30,
    description: 'Ding-ding-ding! The soft-serve ice cream van turns down your street and kids sprint outside 🍦',
    choices: [
      {
        id: 'chase_cone',
        label: 'Sprint & buy a dipped cone (-R20) 🍦',
        apply: ({ money }) => ({
          logText: 'Lekker!! Chocolate-dipped soft serve on a scorching Pretoria afternoon 🍦',
          tone: 'good',
          stats: { happiness: 9, health: 2 },
          moneyDelta: money >= 20 ? -20 : 0,
        }),
      },
      {
        id: 'race_kids',
        label: 'Race the kids just for fun 🏃',
        apply: () => ({
          logText: 'You beat everyone to the corner and cheered for the little ones! 🏃',
          tone: 'good',
          stats: { health: 4, happiness: 6 },
        }),
      },
    ],
  },
  {
    id: 'tw_loadshedding_game_study',
    title: 'Sudden Load Shedding!',
    minAge: 7,
    maxAge: 75,
    description: 'Click — Stage 6 hits right while you are deep into gaming and studying! 🕯️',
    choices: [
      {
        id: 'use_candle',
        label: 'Light a candle & push through 🕯️',
        apply: () => ({
          logText: 'Respect the grind! You finished two whole chapters by candlelight 🧠',
          tone: 'good',
          stats: { smarts: 6, happiness: 2 },
        }),
      },
      {
        id: 'go_outside',
        label: 'Go outside & chat with neighbours 🌙',
        apply: () => ({
          logText: 'Aweh! Whole street came outside onto the stoep telling ghost stories under the stars 🌙',
          tone: 'good',
          stats: { happiness: 9 },
          relationshipDelta: 8,
        }),
      },
    ],
  },
  {
    id: 'tw_neighbour_dog',
    title: 'Gate Left Open!',
    minAge: 6,
    maxAge: 70,
    description: 'Eish!! The neighbour’s massive boerboel spots you walking past an open gate and charges! 🐕',
    choices: [
      {
        id: 'bolt_sprint',
        label: 'Drop everything & sprint! 🏃',
        apply: () => ({
          logText: 'You broke Usain Bolt’s record down the street — heart pounding but zero bites! 🏃',
          tone: 'normal',
          stats: { health: 4, happiness: -2 },
        }),
      },
      {
        id: 'stand_calm',
        label: 'Freeze & call the owner calmly ✋',
        apply: () => ({
          logText: 'The owner ran out yelling "Rex, sit!" and gave you R50 for your fright 🙏',
          tone: 'good',
          stats: { smarts: 4, happiness: 4 },
          moneyDelta: 50,
          relationshipDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'tw_amapiano_2am',
    title: '2 AM Amapiano Bass',
    minAge: 10,
    maxAge: 85,
    description: 'Boom-tsss! Next door has speakers shaking the windows with Amapiano at 2 AM 🔊',
    choices: [
      {
        id: 'pillow_head',
        label: 'Put pillow over ears & sleep 😴',
        apply: () => ({
          logText: 'Eish, you woke up groggy at 6 AM singing "Mnike" against your will 😴',
          tone: 'bad',
          stats: { health: -4, happiness: -3 },
        }),
      },
      {
        id: 'go_ask_nice',
        label: 'Knock politely & ask to lower bass 🙏',
        apply: () => ({
          logText: 'Sharp sharp! They said "sorry neighbor", turned it down, and sent a plate of wors! 🙏',
          tone: 'good',
          stats: { health: 4, happiness: 6 },
          relationshipDelta: 8,
        }),
      },
      {
        id: 'join_groove',
        label: 'Get dressed & join the party 🪩',
        apply: () => ({
          logText: 'If you can’t sleep, dance! You owned the backyard till sunrise 🪩',
          tone: 'good',
          stats: { happiness: 10, health: -5 },
          relationshipDelta: 10,
        }),
      },
    ],
  },
  {
    id: 'tw_spaza_change',
    title: 'Spaza Shop Change',
    minAge: 6,
    maxAge: 80,
    description: 'At the spaza counter, Uncle has no R5 coins left and slides two Chappies and a Fizzer across 🍬',
    choices: [
      {
        id: 'take_sweets',
        label: 'Say "Sharp, I’ll take the sweets!" 🍬',
        apply: () => ({
          logText: 'Lekker! Watermelon Chappies and strawberry Fizzer never miss 🍬',
          tone: 'good',
          stats: { happiness: 6 },
          relationshipDelta: 5,
        }),
      },
      {
        id: 'wait_coins',
        label: 'Wait politely for R5 change 🪙',
        apply: () => ({
          logText: 'Uncle broke a R20 next door and handed you a shiny R5 coin 🪙',
          tone: 'normal',
          stats: { smarts: 2 },
          moneyDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'tw_water_cut_jojo',
    title: 'JoJo Tank Queue',
    minAge: 8,
    maxAge: 85,
    description: 'Municipal water is out on the block and neighbours are lining up buckets at the community tanker 🪣',
    choices: [
      {
        id: 'help_elders',
        label: 'Carry buckets for the gogos ❤️',
        apply: () => ({
          logText: 'Shame, three grandmothers blessed you all afternoon — lekker arms workout too! ❤️',
          tone: 'milestone',
          stats: { health: 6, happiness: 10 },
          relationshipDelta: 12,
        }),
      },
      {
        id: 'fill_fast',
        label: 'Fill yours & hurry home 🪣',
        apply: () => ({
          logText: 'Got 40 litres sorted before evening rush — smooth! 🪣',
          tone: 'normal',
          stats: { health: 2, happiness: 2 },
        }),
      },
    ],
  },
  {
    id: 'tw_street_barber',
    title: 'Fresh Corner Barber',
    minAge: 10,
    maxAge: 75,
    description: 'The local barber under the gazebo waves his clippers: "Aweh! Fresh trim for R60?" 💈',
    choices: [
      {
        id: 'get_cut',
        label: 'Get a clean fade / trim (-R60) ✨',
        apply: ({ money }) => ({
          logText: 'Eish!! Sharpest hairline in Pretoria — everybody noticed straight away ✨',
          tone: 'good',
          stats: { looks: 8, happiness: 7 },
          moneyDelta: money >= 60 ? -60 : 0,
        }),
      },
      {
        id: 'skip_cut',
        label: 'Keep the cash for food 🍔',
        apply: () => ({
          logText: 'Sharp sharp, maybe next month — pocket stayed safe 💵',
          tone: 'normal',
          stats: { smarts: 1 },
        }),
      },
    ],
  },

  // =========================================================================
  // 3. FAMILY / HOME LIFE (AGES 5 - 85)
  // =========================================================================
  {
    id: 'fam_gogo_bread',
    title: "Gogo's Bread Run",
    minAge: 6,
    maxAge: 45,
    description: 'Gogo hands you a folded R50: "Go buy brown bread at the spaza, keep the change!" 🍞',
    choices: [
      {
        id: 'run_fast',
        label: 'Sprint there & keep the R30 change 💵',
        apply: () => ({
          logText: 'Yebo! Warm bread delivered in 5 minutes and you kept R30 change! 🍞',
          tone: 'good',
          stats: { health: 3, happiness: 7 },
          moneyDelta: 30,
          relationshipDelta: 10,
          targetRelation: 'family',
        }),
      },
      {
        id: 'buy_gogo_tea',
        label: 'Bring bread + Gogo’s favourite biscuits ❤️',
        apply: () => ({
          logText: 'Shame, Gogo cried happy tears and gave you an extra R50 note! ❤️',
          tone: 'milestone',
          stats: { happiness: 11 },
          moneyDelta: 50,
          relationshipDelta: 16,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'fam_wash_dishes_wifi',
    title: 'Dishes or No WiFi!',
    minAge: 7,
    maxAge: 28,
    description: 'Mama points at a mountain of pots in the sink: "Wash dishes right now or NO WiFi tonight!" 🍽️',
    choices: [
      {
        id: 'wash_sparkle',
        label: 'Scrub every pot till it shines ✨',
        apply: () => ({
          logText: 'Sharp sharp! Kitchen spotless, WiFi password restored, and Mama made Milo ✨',
          tone: 'good',
          stats: { happiness: 6, smarts: 2 },
          relationshipDelta: 12,
          targetRelation: 'family',
        }),
      },
      {
        id: 'hide_pots',
        label: 'Hide dirty pots in the oven 😂',
        apply: () => ({
          logText: 'Eish!! Mama opened the oven to preheat — WiFi cut for a whole week! 😂',
          tone: 'bad',
          stats: { happiness: -8, smarts: -2 },
          relationshipDelta: -10,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'fam_uncle_braai',
    title: "Uncle's Big Braai",
    minAge: 5,
    maxAge: 85,
    description: 'Your uncle pulls up with crates of chuck, wors, and chakalaka — the whole family gathers! 🔥',
    choices: [
      {
        id: 'help_tongs',
        label: 'Man the braai tongs & learn 🔥',
        apply: () => ({
          logText: 'Lekker man! Uncle taught you the secret spice mix and gave you the first steak 🔥',
          tone: 'good',
          stats: { happiness: 10, smarts: 3, health: 2 },
          relationshipDelta: 12,
          targetRelation: 'family',
        }),
      },
      {
        id: 'chill_eat',
        label: 'Chat with cousins & eat pap 😋',
        apply: () => ({
          logText: 'Best Sunday afternoon vibes — full tummy and non-stop family jokes 😋',
          tone: 'good',
          stats: { happiness: 9, health: 2 },
          relationshipDelta: 8,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'fam_candle_braai',
    title: 'Load Shedding Braai',
    minAge: 6,
    maxAge: 85,
    description: 'The power goes out at 6 PM just before supper — "Aweh, candles and braai coals!" 🕯️',
    choices: [
      {
        id: 'sing_stories',
        label: 'Tell stories round the glowing fire 🔥',
        apply: () => ({
          logText: 'Who needs Eskom? Glowing embers, warm pap, and family laughter all night 🕯️',
          tone: 'milestone',
          stats: { happiness: 11, health: 2 },
          relationshipDelta: 12,
          targetRelation: 'family',
        }),
      },
      {
        id: 'grill_marshmallows',
        label: 'Toast bread & marshmallows 🍞',
        apply: () => ({
          logText: 'Lekker toasted braaibroodjies with melted cheese and tomato! 😋',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 6,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'fam_last_chicken',
    title: 'Last Piece of Chicken!',
    minAge: 6,
    maxAge: 75,
    description: 'Eish! Someone ate the last spicy chicken wing in the pot and a serious family trial begins 🍗',
    choices: [
      {
        id: 'confess_laugh',
        label: 'Confess "It was me, shame!" 😅',
        apply: () => ({
          logText: 'Everybody groaned "mara why!" then burst out laughing — peace restored 😅',
          tone: 'normal',
          stats: { happiness: 5 },
          relationshipDelta: 4,
          targetRelation: 'family',
        }),
      },
      {
        id: 'give_yours',
        label: 'Share half of your plate ❤️',
        apply: () => ({
          logText: 'True Mzansi love! Your sibling called you the real MVP ❤️',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 12,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'fam_cousin_r100',
    title: 'Cousin Needs R100',
    minAge: 13,
    maxAge: 85,
    description: '"Howzit cuz, eish I’m stuck — can I borrow R100 till Friday?" asks your cousin 💵',
    choices: [
      {
        id: 'lend_r100',
        label: 'Lend them R100 🤝',
        apply: ({ money }) => {
          if (money < 100) {
            return {
              logText: 'You showed them your empty wallet — they gave you a sympathetic hug 😅',
              tone: 'normal',
              stats: { happiness: 1 },
              relationshipDelta: 3,
              targetRelation: 'family',
            };
          }
          const paidBack = Math.random() > 0.45;
          return paidBack
            ? {
                logText: 'Yebo! They actually paid back R150 with gratitude on Friday! 💵',
                tone: 'good',
                stats: { happiness: 8 },
                moneyDelta: 50,
                relationshipDelta: 14,
                targetRelation: 'family',
              }
            : {
                logText: 'Eish... Friday came and went, and your cousin suddenly stopped replying 😅',
                tone: 'bad',
                stats: { happiness: -4 },
                moneyDelta: -100,
                relationshipDelta: -6,
                targetRelation: 'family',
              };
        },
      },
      {
        id: 'say_no',
        label: 'Say "Eish, budget is tight" 🙅',
        apply: () => ({
          logText: 'Smart boundaries — you protected your Rand and kept things polite 🙅',
          tone: 'normal',
          stats: { smarts: 3, happiness: 1 },
          relationshipDelta: -4,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'fam_sunday_church_3h',
    title: '3-Hour Sunday Service',
    minAge: 5,
    maxAge: 85,
    description: 'Sunday church with family! The pastor says "Just one final point" for the fifth time — 3 hours in ⛪',
    choices: [
      {
        id: 'sing_clapping',
        label: 'Sing loud with the choir 🎶',
        apply: () => ({
          logText: 'Aweh! Your harmonies lifted the whole tent and Mama smiled proudly 🎶',
          tone: 'good',
          stats: { happiness: 8, health: 2 },
          relationshipDelta: 10,
          targetRelation: 'family',
        }),
      },
      {
        id: 'mint_stealth',
        label: 'Sneak a peppermints & nap 👀',
        apply: () => ({
          logText: 'Gogo pinched your arm softly when you snored during announcements 😂',
          tone: 'normal',
          stats: { happiness: 4, health: 2 },
        }),
      },
    ],
  },
  {
    id: 'fam_saturday_yard',
    title: 'Saturday Yard Cleaning',
    minAge: 7,
    maxAge: 75,
    description: 'Saturday 7 AM! Loud gospel plays in the house — time to sweep the yard and wash stoep 🧹',
    choices: [
      {
        id: 'sweep_fast',
        label: 'Put music on & sweep properly 🧹',
        apply: () => ({
          logText: 'Yard looking neat! Dad handed you R40 for an ice-cold Stoney ginger beer 🧹',
          tone: 'good',
          stats: { health: 4, happiness: 6 },
          moneyDelta: 40,
          relationshipDelta: 10,
          targetRelation: 'family',
        }),
      },
      {
        id: 'complain_slow',
        label: 'Drag your feet & complain 😩',
        apply: () => ({
          logText: 'Eish, took twice as long and earned a 20-minute lecture about responsibility 😩',
          tone: 'bad',
          stats: { happiness: -5 },
          relationshipDelta: -6,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'fam_icecream_tub',
    title: 'Fridge Betrayal!',
    minAge: 5,
    maxAge: 80,
    description: 'You spot a 2L vanilla ice cream tub in the freezer — open it or check first? 🍨',
    choices: [
      {
        id: 'open_it',
        label: 'Scoop excitedly! 🥄',
        apply: () =>
          Math.random() < 0.25
            ? {
                logText: 'YEBO!! Actual real vanilla ice cream for once!! Best day ever 🍨',
                tone: 'milestone',
                stats: { happiness: 11 },
              }
            : {
                logText: 'Frozen leftover chicken stew and peas!! Eish, Mzansi freezer betrayal! 😭',
                tone: 'normal',
                stats: { happiness: -3 },
              },
      },
      {
        id: 'shake_check',
        label: 'Shake it first to check weight 🧠',
        apply: () => ({
          logText: 'Smart move — saved yourself from frozen stew disappointment! 🧠',
          tone: 'good',
          stats: { smarts: 3, happiness: 3 },
        }),
      },
    ],
  },
  {
    id: 'fam_bokke_power_trip',
    title: 'Springboks Match Blackout!',
    minAge: 8,
    maxAge: 85,
    description: '80th minute! Springboks are 2 points behind and the TV flickers off! 🏉',
    choices: [
      {
        id: 'stream_phone',
        label: 'Crowd around your phone data 📱',
        apply: () => ({
          logText: 'SIYA!! Last-second try!! Whole living room jumped on the couch hugging! 🇿🇦🏆',
          tone: 'milestone',
          stats: { happiness: 14 },
          relationshipDelta: 12,
          targetRelation: 'family',
        }),
      },
      {
        id: 'listen_radio',
        label: 'Tune into the car radio 📻',
        apply: () => ({
          logText: 'Old-school magic! Whole family cheered around the bakkie radio in the driveway! 📻',
          tone: 'good',
          stats: { happiness: 11 },
          relationshipDelta: 10,
          targetRelation: 'family',
        }),
      },
    ],
  },

  // =========================================================================
  // 4. FRIENDS / SOCIAL LIFE (AGES 10 - 85)
  // =========================================================================
  {
    id: 'soc_shisanyama_chillas',
    title: 'Shisanyama Chillas',
    minAge: 14,
    maxAge: 80,
    description: '"Aweh! Pull through to shisanyama chillas with the crew — meat & pap on the grill!" 🍖',
    choices: [
      {
        id: 'pull_up',
        label: 'Pull up & chip in (-R120) 🍖',
        apply: ({ money }) => ({
          logText: 'Lekker chillas!! Charred steak, pap, chakalaka, and deep laughs till sunset 🍖',
          tone: 'good',
          stats: { happiness: 11, looks: 2 },
          moneyDelta: money >= 120 ? -120 : 0,
          relationshipDelta: 14,
          targetRelation: 'friend',
        }),
      },
      {
        id: 'stay_save',
        label: 'Save cash & hit gym instead 💪',
        apply: () => ({
          logText: 'Disciplined! You trained hard while they posted food pics 💪',
          tone: 'normal',
          stats: { health: 6, looks: 3, happiness: -2 },
        }),
      },
    ],
  },
  {
    id: 'soc_dare_crush',
    title: 'Crush Dare!',
    minAge: 12,
    maxAge: 40,
    description: 'Your best friend nudges your elbow: "Aweh, I dare you to go say howzit to your crush RIGHT NOW!" ❤️',
    choices: [
      {
        id: 'shoot_shot',
        label: 'Walk up & shoot your shot 😎',
        apply: ({ looks }) =>
          looks >= 60 || Math.random() > 0.4
            ? {
                logText: 'Sharp sharp!! They smiled, laughed at your joke, and saved your number! ❤️',
                tone: 'milestone',
                stats: { happiness: 13, looks: 4 },
                relationshipDelta: 12,
                targetRelation: 'friend',
              }
            : {
                logText: 'Voice cracked on "howzit", though your friends hyped you up for trying! 😂',
                tone: 'normal',
                stats: { happiness: 4 },
                relationshipDelta: 6,
                targetRelation: 'friend',
              },
      },
      {
        id: 'chicken_out',
        label: 'Pretend to tie your takkie 👟',
        apply: () => ({
          logText: 'Shame, you tied the same shoelace 4 times while your friends howled 😂',
          tone: 'normal',
          stats: { happiness: 1 },
        }),
      },
    ],
  },
  {
    id: 'soc_lie_for_friend',
    title: 'Cover Story Request',
    minAge: 11,
    maxAge: 35,
    description: '"Please tell my mom we’re studying at the library if she calls!" begs your friend 😬',
    choices: [
      {
        id: 'cover_them',
        label: 'Back them up on the call 📱',
        apply: () =>
          Math.random() > 0.4
            ? {
                logText: 'Smooth operator! Their mom believed every word — your friend owes you big time 🤝',
                tone: 'good',
                stats: { happiness: 5 },
                relationshipDelta: 15,
                targetRelation: 'friend',
              }
            : {
                logText: 'Eish, their mom heard Amapiano in the background! Both of you got grilled 😬',
                tone: 'bad',
                stats: { happiness: -6, smarts: -2 },
                relationshipDelta: 5,
                targetRelation: 'friend',
              },
      },
      {
        id: 'refuse_lie',
        label: 'Say "Nah bro, don’t put me in that" 🙅',
        apply: () => ({
          logText: 'Honest move — avoided trouble, though your friend sulked for a day 🙅',
          tone: 'normal',
          stats: { smarts: 3 },
          relationshipDelta: -6,
          targetRelation: 'friend',
        }),
      },
    ],
  },
  {
    id: 'soc_soweto_sandton_party',
    title: 'House Party Invite!',
    minAge: 16,
    maxAge: 55,
    description: 'You get an exclusive pin drop for a massive house party in Soweto / Sandton tonight! 🪩',
    choices: [
      {
        id: 'dress_up_go',
        label: 'Drip out & go party (-R180) ✨',
        apply: ({ money }) => ({
          logText: 'Aweh!! DJ dropped classic log drums and you made 5 new friends on the patio 🪩',
          tone: 'milestone',
          stats: { happiness: 13, looks: 4, health: -3 },
          moneyDelta: money >= 180 ? -180 : 0,
          relationshipDelta: 12,
          targetRelation: 'friend',
        }),
      },
      {
        id: 'chill_braai',
        label: 'Stay home with movies & popcorn 🍿',
        apply: () => ({
          logText: 'Zero hangover, lekker sleep, and saved money for tomorrow 🍿',
          tone: 'normal',
          stats: { health: 4, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'soc_tiktok_live',
    title: 'Shoutout on TikTok Live!',
    minAge: 13,
    maxAge: 55,
    description: 'Someone with 40k followers goes live on TikTok and suddenly mentions YOUR name! 📱',
    choices: [
      {
        id: 'join_live_joke',
        label: 'Drop a hilarious comment 😂',
        apply: () => ({
          logText: 'Yebo! Whole chat spammed crying emojis and 300 people followed your page! 📱',
          tone: 'good',
          stats: { happiness: 9, looks: 4 },
          relationshipDelta: 8,
        }),
      },
      {
        id: 'ignore_live',
        label: 'Keep it private & log off 🔒',
        apply: () => ({
          logText: 'Peace of mind! Real ones don’t chase internet drama 🔒',
          tone: 'normal',
          stats: { smarts: 3, happiness: 2 },
        }),
      },
    ],
  },
  {
    id: 'soc_whatsapp_group',
    title: 'New WhatsApp Group!',
    minAge: 12,
    maxAge: 65,
    description: 'Ping! You just got added to the chaotic WhatsApp group "The Boys" / "The Girls" 💬',
    choices: [
      {
        id: 'drop_memes',
        label: 'Drop memes & organise weekend plans 😂',
        apply: () => ({
          logText: 'Instant group legend! 140 unread voice notes and counting 💬',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 12,
          targetRelation: 'friend',
        }),
      },
      {
        id: 'mute_8hours',
        label: 'Mute notifications forever 🔕',
        apply: () => ({
          logText: 'Saved your phone battery from 500 morning stickers! Smart 🔕',
          tone: 'normal',
          stats: { smarts: 3, health: 2 },
        }),
      },
    ],
  },
  {
    id: 'soc_stokvel_200',
    title: 'Mzansi Stokvel Meeting',
    minAge: 18,
    maxAge: 85,
    description: 'It’s Stokvel Sunday! Everyone in the circle is contributing R200 into the pot 💰',
    choices: [
      {
        id: 'contribute_200',
        label: 'Put in R200 & stay loyal 💰',
        apply: ({ money }) => {
          if (money < 200) {
            return {
              logText: 'Eish, you couldn’t cover R200 this month — they let you sit this round out gently 😅',
              tone: 'normal',
              stats: { happiness: -2 },
            };
          }
          const payoutTurn = Math.random() < 0.35;
          return payoutTurn
            ? {
                logText: 'YEBO!! It was YOUR payout rotation — you walked home with R1,200 cash!! 🤑',
                tone: 'milestone',
                stats: { happiness: 14, smarts: 3 },
                moneyDelta: 1000,
                relationshipDelta: 12,
              }
            : {
                logText: 'Sharp sharp! Contributed R200 and enjoyed scones and tea with the stokvel crew ☕',
                tone: 'good',
                stats: { happiness: 6, smarts: 3 },
                moneyDelta: -200,
                relationshipDelta: 10,
              };
        },
      },
      {
        id: 'skip_stokvel',
        label: 'Hold onto your R200 today 💵',
        apply: () => ({
          logText: 'You kept your R200 liquid in your wallet for emergencies 💵',
          tone: 'normal',
          stats: { smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'soc_lobola_wedding',
    title: 'Traditional Wedding & Lobola!',
    minAge: 10,
    maxAge: 85,
    description: 'You get invited to a colourful traditional wedding / lobola celebration with ululating & mogodu! 💍',
    choices: [
      {
        id: 'wear_traditional',
        label: 'Wear traditional attire & dance! 🥁',
        apply: () => ({
          logText: 'Aweh!! Shweshwe, makoti dances, warm ginger beer, and nonstop joy all day! 💍',
          tone: 'milestone',
          stats: { happiness: 14, looks: 6, health: 2 },
          relationshipDelta: 14,
        }),
      },
      {
        id: 'help_serve',
        label: 'Help serve plates to elders 🙏',
        apply: () => ({
          logText: 'Aunties praised your respect and packed you a massive takeaway container! 🙏',
          tone: 'good',
          stats: { happiness: 10 },
          relationshipDelta: 14,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'soc_kota_debate',
    title: 'GOAT Kota Debate',
    minAge: 11,
    maxAge: 65,
    description: 'Your crew gets into a heated 45-minute debate about which corner makes the best R45 kota 🥪',
    choices: [
      {
        id: 'taste_test',
        label: 'Fund a blind taste test (-R90) 😋',
        apply: ({ money }) => ({
          logText: 'Science settled it — spicy Russian + extra cheese won 4–1! Lekker! 😋',
          tone: 'good',
          stats: { happiness: 9, smarts: 2 },
          moneyDelta: money >= 90 ? -90 : 0,
          relationshipDelta: 10,
          targetRelation: 'friend',
        }),
      },
      {
        id: 'defend_local',
        label: 'Defend your hood spot passionately 🗣️',
        apply: () => ({
          logText: 'Pure comedy! Nobody agreed, though you laughed till your ribs hurt 🗣️',
          tone: 'good',
          stats: { happiness: 7 },
          relationshipDelta: 5,
          targetRelation: 'friend',
        }),
      },
    ],
  },

  // =========================================================================
  // 5. MONEY / HUSTLE LIFE (AGES 8 - 85)
  // =========================================================================
  {
    id: 'mon_wash_cars_r100',
    title: 'R100 Car Wash Piece Job',
    minAge: 10,
    maxAge: 70,
    description: 'A neighbour rolls down their window: "Howzit! Wash and vacuum my car for R100?" 🧽',
    choices: [
      {
        id: 'wash_shine',
        label: 'Scrub rims & shine tyres for R100 ✨',
        apply: () => ({
          logText: 'Yebo! Looking showroom-fresh — they handed you R120 with a tip! 💰',
          tone: 'good',
          stats: { health: 3, happiness: 7, smarts: 2 },
          moneyDelta: 120,
          relationshipDelta: 8,
        }),
      },
      {
        id: 'too_tired',
        label: 'Pass — too hot in the sun ☀️',
        apply: () => ({
          logText: 'You chilled in the shade instead — rest feels nice, wallet stays light ☀️',
          tone: 'normal',
          stats: { health: 2, happiness: 1 },
        }),
      },
    ],
  },
  {
    id: 'mon_sell_sweets_airtime',
    title: 'School Tuck Hustle',
    minAge: 9,
    maxAge: 18,
    description: 'Everyone wants sour worms and R5 airtime vouchers at break! Start a small bag hustle? 🍬',
    choices: [
      {
        id: 'sell_break',
        label: 'Sell discreetly at break 🍬',
        apply: () => {
          const profit = Math.floor(Math.random() * 110) + 70;
          return {
            logText: `Sharp sharp! Sold out before Period 5 and pocketed R${profit} profit! 🤑`,
            tone: 'good',
            stats: { smarts: 5, happiness: 8 },
            moneyDelta: profit,
          };
        },
      },
      {
        id: 'eat_stock',
        label: 'Eat half the stock yourself 😂',
        apply: () => ({
          logText: 'Eish! Zero profit, sugar rush through Geography, mara lekker sweets! 😂',
          tone: 'normal',
          stats: { happiness: 6, health: -3 },
        }),
      },
    ],
  },
  {
    id: 'mon_caught_vetkoek',
    title: 'Busted Selling Vetkoek!',
    minAge: 10,
    maxAge: 45,
    description: 'Eish!! You brought warm homemade vetkoek to sell, and security / prefects caught your cooler box! 😬',
    choices: [
      {
        id: 'share_guard',
        label: 'Offer them one hot vetkoek 😋',
        apply: () => ({
          logText: 'Smooth Mzansi diplomacy! They ate two, smiled "sharp sharp", and let you sell out! 🤑',
          tone: 'good',
          stats: { smarts: 5, happiness: 8 },
          moneyDelta: 140,
          relationshipDelta: 8,
        }),
      },
      {
        id: 'pack_away',
        label: 'Pack it up & eat with friends 🥧',
        apply: () => ({
          logText: 'No trouble! You and your crew feasted on warm amagwinya together 🥧',
          tone: 'normal',
          stats: { happiness: 7 },
          relationshipDelta: 10,
          targetRelation: 'friend',
        }),
      },
    ],
  },
  {
    id: 'mon_sassa_queue',
    title: 'Long Grant Day Queue',
    minAge: 12,
    maxAge: 85,
    description: 'It’s grant & payday morning in town — the ATM and retail queue wraps right around the block 🏧',
    choices: [
      {
        id: 'sell_water_shade',
        label: 'Sell cold water & chairs (+R150) 💧',
        apply: () => ({
          logText: 'Real entrepreneur!! People blessed you for the ice-cold water and you made R150! 💰',
          tone: 'good',
          stats: { smarts: 6, happiness: 7 },
          moneyDelta: 150,
        }),
      },
      {
        id: 'patient_chat',
        label: 'Wait patiently & help an elder 🙏',
        apply: () => ({
          logText: 'You saved a spot for a tired gogo and she gave you R30 blessings 🙏',
          tone: 'good',
          stats: { happiness: 7 },
          moneyDelta: 30,
          relationshipDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'mon_taxi_r50',
    title: 'R50 on Taxi Floor',
    minAge: 8,
    maxAge: 85,
    description: 'Wait... as you step out of the taxi, you spot a crisp R50 note under the back seat! 💵',
    choices: [
      {
        id: 'keep_r50',
        label: 'Keep it quietly (+R50) 💵',
        apply: () => ({
          logText: 'Lekker! Free kota money right there on the mat (+R50) 💵',
          tone: 'good',
          stats: { happiness: 6 },
          moneyDelta: 50,
        }),
      },
      {
        id: 'give_driver',
        label: 'Hand it to the driver 🙏',
        apply: () => ({
          logText: '"Yebo, honest soul!" The driver refused your next fare and let you ride free! 🙏',
          tone: 'good',
          stats: { happiness: 8, smarts: 2 },
          moneyDelta: 25,
          relationshipDelta: 8,
        }),
      },
    ],
  },
  {
    id: 'mon_double_money_scam',
    title: '"Double Your Money" DM!',
    minAge: 13,
    maxAge: 85,
    description: 'Eish! A guy in shiny shades slides into your DMs: "Send R300, get R600 in 20 minutes guaranteed!" 📲',
    choices: [
      {
        id: 'block_laugh',
        label: 'Block & warn your group chat 🧠',
        apply: () => ({
          logText: 'Sharp sharp! You spotted the Mzansi Ponzi scam instantly and saved a friend too 🧠',
          tone: 'good',
          stats: { smarts: 7, happiness: 5 },
          relationshipDelta: 8,
          targetRelation: 'friend',
        }),
      },
      {
        id: 'send_r300',
        label: 'Risk R300 to test it 😬',
        apply: ({ money }) =>
          money >= 300
            ? {
                logText: 'Eish!! Instant block! "Mara why" — you lost R300 to the oldest trick in town 😭',
                tone: 'bad',
                stats: { happiness: -10, smarts: -4 },
                moneyDelta: -300,
              }
            : {
                logText: 'No R300 in your account — poverty accidentally protected you from a scam! 😂',
                tone: 'normal',
                stats: { smarts: 2, happiness: 2 },
              },
      },
    ],
  },
  {
    id: 'mon_wash_hilux',
    title: "Uncle's Muddy Hilux",
    minAge: 11,
    maxAge: 65,
    description: 'Uncle drove his Toyota Hilux through Limpopo mud and waves R200: "Clean this beast!" 🛻',
    choices: [
      {
        id: 'deep_clean',
        label: 'Spray & polish it spotless (+R200) 🛻',
        apply: () => ({
          logText: 'Aweh!! That Hilux sparkled like Sandton showroom — R200 straight to your pocket! 💰',
          tone: 'milestone',
          stats: { health: 4, happiness: 9 },
          moneyDelta: 200,
          relationshipDelta: 10,
          targetRelation: 'family',
        }),
      },
      {
        id: 'quick_hose',
        label: 'Quick hose down (+R80) 💦',
        apply: () => ({
          logText: 'Got the worst mud off in 15 minutes — Uncle chuckled and gave R80 💦',
          tone: 'normal',
          stats: { happiness: 4 },
          moneyDelta: 80,
        }),
      },
    ],
  },
  {
    id: 'mon_sell_atchar',
    title: 'Spicy Mango Atchar Jars',
    minAge: 14,
    maxAge: 85,
    description: 'Your kitchen smells amazing after making a huge batch of spicy mango atchar! 🥭',
    choices: [
      {
        id: 'jar_sell',
        label: 'Jar it & sell to neighbours (+R180) 🫙',
        apply: () => ({
          logText: 'Sold out 6 jars in one afternoon! Neighbours already pre-ordered next batch 🤑',
          tone: 'good',
          stats: { smarts: 5, happiness: 9 },
          moneyDelta: 180,
          relationshipDelta: 8,
        }),
      },
      {
        id: 'gift_crew',
        label: 'Gift jars to friends & family ❤️',
        apply: () => ({
          logText: 'Lekker! Everyone put your atchar on bread, pap, and kotas all week ❤️',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 14,
        }),
      },
    ],
  },
  {
    id: 'mon_soccer_drinks',
    title: 'Cooler Box at the Pitch',
    minAge: 10,
    maxAge: 60,
    description: 'Hot Sunday township derby! Spectators are sweating and there’s no stall near the field 🥤',
    choices: [
      {
        id: 'sell_drinks',
        label: 'Sell ice-cold drinks (+R160) 🧊',
        apply: () => ({
          logText: 'Yebo! Every single cold drink vanished by half-time — +R160 pure hustle! 💰',
          tone: 'good',
          stats: { smarts: 5, happiness: 8 },
          moneyDelta: 160,
        }),
      },
      {
        id: 'watch_match',
        label: 'Relax & cheer the local team ⚽',
        apply: () => ({
          logText: 'What a 90th-minute screamer! Pure Mzansi football magic ⚽',
          tone: 'good',
          stats: { happiness: 8 },
        }),
      },
    ],
  },
  {
    id: 'mon_lost_wallet',
    title: 'Dropped Wallet at Mall',
    minAge: 10,
    maxAge: 85,
    description: 'Walking past Checkers, you spot someone’s thick leather wallet with R300 peeking out 👛',
    choices: [
      {
        id: 'return_owner',
        label: 'Chase them down & return it 🙏',
        apply: () => ({
          logText: '"Thank you so much, my ID was inside!" They insisted you take R100 reward 🙏',
          tone: 'milestone',
          stats: { happiness: 11, smarts: 3 },
          moneyDelta: 100,
        }),
      },
      {
        id: 'take_cash_drop',
        label: 'Take R300 & leave ID at desk 😬',
        apply: () => ({
          logText: 'Eish, you pocketed R300, though guilt nagged at you all weekend 😬',
          tone: 'bad',
          stats: { happiness: -5 },
          moneyDelta: 300,
        }),
      },
    ],
  },
  {
    id: 'mon_couch_coins',
    title: 'Couch Cushion Treasure',
    minAge: 5,
    maxAge: 85,
    description: 'Cleaning under the lounge cushions, your hand hits cold metal coins! 🪙',
    choices: [
      {
        id: 'save_jar',
        label: 'Drop R45 in your savings tin 🏺',
        apply: () => ({
          logText: 'Sharp sharp! Little cents build Rands — +R45 stashed away! 🪙',
          tone: 'good',
          stats: { smarts: 3, happiness: 5 },
          moneyDelta: 45,
        }),
      },
      {
        id: 'buy_fatcakes',
        label: 'Run straight for hot vetkoek 😋',
        apply: () => ({
          logText: 'Lekker!! Five hot vetkoek and polony shared with the house 😋',
          tone: 'good',
          stats: { happiness: 8 },
          relationshipDelta: 6,
          targetRelation: 'family',
        }),
      },
    ],
  },
  {
    id: 'mon_lawn_piece_job',
    title: 'Saturday Lawn Piece Job',
    minAge: 12,
    maxAge: 65,
    description: 'An elderly neighbour asks if you can trim their overgrown lawn and edge the driveway for R150 🌿',
    choices: [
      {
        id: 'trim_clean',
        label: 'Do a neat job for R150 💪',
        apply: () => ({
          logText: 'Strong arms and R150 richer! They even poured you cold Oros after 💪',
          tone: 'good',
          stats: { health: 5, happiness: 7 },
          moneyDelta: 150,
          relationshipDelta: 8,
        }),
      },
      {
        id: 'recruit_mate',
        label: 'Split it 50/50 with a friend 🤝',
        apply: () => ({
          logText: 'Finished in half the time blasting music — R75 each and great vibes! 🤝',
          tone: 'good',
          stats: { health: 3, happiness: 8 },
          moneyDelta: 75,
          relationshipDelta: 12,
          targetRelation: 'friend',
        }),
      },
    ],
  },
];
