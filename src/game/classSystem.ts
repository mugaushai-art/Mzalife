export type SocialClassId = 'RICH' | 'MIDDLE' | 'BROKE';

export interface SocialClassProfile {
  id: SocialClassId;
  shortLabel: string;
  label: string;
  emoji: string;
  birthHeadline: string;
  birthplace: string;
  houseName: string;
  houseDescription: string;
  startMoney: number;
  startPantry: number;
  starterClothingIds: string[];
  schoolLabel: string;
  startStats: {
    health: number;
    happiness: number;
    smarts: number;
    looks: number;
  };
}

export const SOCIAL_CLASS_PROFILES: Record<SocialClassId, SocialClassProfile> = {
  RICH: {
    id: 'RICH',
    shortLabel: 'RICH',
    label: 'Rich',
    emoji: '💎',
    birthHeadline: 'You were born RICH in Sandton',
    birthplace: 'Sandton',
    houseName: 'Double-Storey Home in Sandton',
    houseDescription:
      'Bigger house in Sandton with a full fridge, pool, and private school fees — same Mama, Papa, Gogo, siblings & cousins nearby, same love and house rules.',
    startMoney: 50000,
    startPantry: 10,
    starterClothingIds: ['cl_norm_1', 'cl_norm_3', 'cl_street_af1', 'cl_street_hoodie'],
    schoolLabel: 'Private School Ready',
    startStats: {
      health: 85,
      happiness: 80,
      smarts: 70,
      looks: 70,
    },
  },
  MIDDLE: {
    id: 'MIDDLE',
    shortLabel: 'MIDDLE',
    label: 'Middle Class',
    emoji: '🏡',
    birthHeadline: 'You were born MIDDLE CLASS in Centurion',
    birthplace: 'Centurion',
    houseName: '3-Bedroom Family Home in Centurion',
    houseDescription:
      'Normal family home in Centurion with normal money, a stocked fridge, and prepaid Wi-Fi — same Mama, Papa, Gogo, siblings & cousins nearby, same love and house rules.',
    startMoney: 5000,
    startPantry: 5,
    starterClothingIds: ['cl_norm_1', 'cl_norm_4', 'cl_street_takkies', 'cl_street_hoodie'],
    schoolLabel: 'Model C / Public School',
    startStats: {
      health: 70,
      happiness: 60,
      smarts: 60,
      looks: 60,
    },
  },
  BROKE: {
    id: 'BROKE',
    shortLabel: 'BROKE',
    label: 'Broke',
    emoji: '🏚️',
    birthHeadline: 'You were born POOR in Soweto',
    birthplace: 'Soweto',
    houseName: 'RDP / Shack Home in Soweto',
    houseDescription:
      'Smaller RDP / shack home in Soweto with less money and simple fridge food — same Mama, Papa, Gogo, siblings & cousins nearby, same love and house rules.',
    startMoney: 50,
    startPantry: 1,
    starterClothingIds: ['cl_norm_7', 'cl_norm_9', 'cl_street_sandals'],
    schoolLabel: 'Township Public School',
    startStats: {
      health: 50,
      happiness: 40,
      smarts: 50,
      looks: 50,
    },
  },
};

export function pickRandomSocialClass(): SocialClassId {
  const list: SocialClassId[] = ['RICH', 'MIDDLE', 'BROKE'];
  return list[Math.floor(Math.random() * list.length)];
}

export function getSocialClassProfile(socialClass?: SocialClassId): SocialClassProfile {
  return SOCIAL_CLASS_PROFILES[socialClass ?? 'MIDDLE'];
}

export interface ClassChoiceOutcome {
  logText: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  stats?: Partial<{ health: number; happiness: number; smarts: number; looks: number }>;
  moneyDelta?: number;
}

export interface ClassEventDef {
  id: string;
  allowedClasses: SocialClassId[];
  minAge: number;
  maxAge: number;
  title: string;
  emoji: string;
  getDescription: (cls: SocialClassId) => string;
  getChoices: (cls: SocialClassId) => {
    id: string;
    label: string;
    apply: (ctx: { cls: SocialClassId; money: number }) => ClassChoiceOutcome;
  }[];
}

export const SA_CLASS_EVENTS: ClassEventDef[] = [
  // ========================
  // RICH CLASS EVENTS ONLY
  // ========================
  {
    id: 'cls_rich_iphone16',
    allowedClasses: ['RICH'],
    minAge: 8,
    maxAge: 24,
    title: 'Brand New iPhone 16!',
    emoji: '📱',
    getDescription: () => 'Daddy buys you a brand new iPhone 16 Pro Max in Sandton just because!',
    getChoices: () => [
      {
        id: 'flex_tiktok',
        label: 'Unbox & flex it 📱✨',
        apply: () => ({
          logText: 'Daddy bought you a new iPhone 16! Everybody at school was staring 😍',
          tone: 'milestone',
          stats: { happiness: 30, looks: 4 },
        }),
      },
      {
        id: 'thank_dad',
        label: 'Say thank you happily 😊',
        apply: () => ({
          logText: 'Daddy bought you a new iPhone 16! Pure Sandton soft life 📱',
          tone: 'good',
          stats: { happiness: 30 },
        }),
      },
    ],
  },
  {
    id: 'cls_rich_mercedes',
    allowedClasses: ['RICH'],
    minAge: 6,
    maxAge: 18,
    title: 'Mercedes Drop-Off',
    emoji: '🚘',
    getDescription: () => 'You get driven to the school gates in a gleaming Mercedes-Benz!',
    getChoices: () => [
      {
        id: 'step_out_clean',
        label: 'Step out looking fresh 😎',
        apply: () => ({
          logText: 'You stepped out of the Mercedes in front of everybody — instant aura! 🚘',
          tone: 'good',
          stats: { looks: 10, happiness: 8 },
        }),
      },
      {
        id: 'wave_driver',
        label: 'Wave politely & walk in 👋',
        apply: () => ({
          logText: 'You got driven to school in a Mercedes and walked into class sharp 🚘',
          tone: 'good',
          stats: { looks: 10 },
        }),
      },
    ],
  },
  {
    id: 'cls_rich_tutor',
    allowedClasses: ['RICH'],
    minAge: 7,
    maxAge: 18,
    title: 'Private Sandton Tutor',
    emoji: '📚',
    getDescription: () => 'Your parents pay for a top private tutor to coach you 1-on-1 at home!',
    getChoices: () => [
      {
        id: 'lock_in',
        label: 'Focus & ace the lessons 🧠',
        apply: () => ({
          logText: 'Your parents paid for a private tutor and your brain unlocked another level! 📚',
          tone: 'good',
          stats: { smarts: 20 },
        }),
      },
      {
        id: 'ask_extra',
        label: 'Ask for bonus exam notes 📝',
        apply: () => ({
          logText: 'Private tutor drilled every past paper with you — huge boost! 📚',
          tone: 'good',
          stats: { smarts: 20, happiness: 4 },
        }),
      },
    ],
  },
  {
    id: 'cls_rich_holiday',
    allowedClasses: ['RICH'],
    minAge: 5,
    maxAge: 28,
    title: 'Dubai / Cape Town Holiday!',
    emoji: '✈️',
    getDescription: () => 'Your family booked business-class flights for a luxury holiday to Dubai & Cape Town!',
    getChoices: () => [
      {
        id: 'live_large',
        label: 'Enjoy yachts & five-star views ✈️',
        apply: () => ({
          logText: 'You went on holiday to Dubai & Cape Town — unforgettable Sandton luxury! ✈️',
          tone: 'milestone',
          stats: { happiness: 40, looks: 5 },
        }),
      },
      {
        id: 'post_photos',
        label: 'Take holiday pics by the pool 📸',
        apply: () => ({
          logText: 'Holiday to Dubai / Cape Town had your mood through the roof! ✈️',
          tone: 'milestone',
          stats: { happiness: 40 },
        }),
      },
    ],
  },
  {
    id: 'cls_rich_snob',
    allowedClasses: ['RICH'],
    minAge: 8,
    maxAge: 18,
    title: 'Called a Rich Snob',
    emoji: '😒',
    getDescription: () => 'Kids at school whisper loudly and call you a spoiled rich snob from Sandton.',
    getChoices: () => [
      {
        id: 'brag',
        label: 'Brag about your Sandton mansion 😎',
        apply: () => ({
          logText: 'You bragged right back! They hated even harder and your mood dropped 😒',
          tone: 'bad',
          stats: { happiness: -15, looks: -2 },
        }),
      },
      {
        id: 'stay_humble',
        label: 'Stay humble & smile 🤝',
        apply: () => ({
          logText: 'It still stung a bit being called a snob, but staying humble won respect 🤝',
          tone: 'normal',
          stats: { happiness: -8, smarts: 5 },
        }),
      },
    ],
  },

  // ========================
  // MIDDLE CLASS EVENTS ONLY
  // ========================
  {
    id: 'cls_mid_no_shoes',
    allowedClasses: ['MIDDLE'],
    minAge: 6,
    maxAge: 18,
    title: 'Budget Tight This Month',
    emoji: '👟',
    getDescription: () => 'Mama checks the grocery slips and sighs: "We can\'t afford new shoes this month."',
    getChoices: () => [
      {
        id: 'accept_it',
        label: 'Clean your old pair & understand 😔',
        apply: () => ({
          logText: 'Mama said we can\'t afford new shoes this month — you polished your old ones 😔',
          tone: 'bad',
          stats: { happiness: -10 },
        }),
      },
      {
        id: 'complain',
        label: 'Grumble in your room 😤',
        apply: () => ({
          logText: 'No new shoes this month and arguing with Mama only soured the house 😤',
          tone: 'bad',
          stats: { happiness: -12 },
        }),
      },
    ],
  },
  {
    id: 'cls_mid_xmas_shoes',
    allowedClasses: ['MIDDLE'],
    minAge: 5,
    maxAge: 18,
    title: 'Christmas School Shoes!',
    emoji: '🎁',
    getDescription: () => 'On Christmas morning, your parents surprise you with brand-new shiny school shoes!',
    getChoices: () => [
      {
        id: 'try_on',
        label: 'Try them on right away! 😁',
        apply: () => ({
          logText: 'You got brand new school shoes for Christmas! Fresh laces & huge smile 🎁',
          tone: 'good',
          stats: { happiness: 20, looks: 4 },
        }),
      },
      {
        id: 'hug_parents',
        label: 'Give Mama a massive hug ❤️',
        apply: () => ({
          logText: 'New school shoes for Christmas made the whole week feel bright! ❤️',
          tone: 'good',
          stats: { happiness: 20 },
        }),
      },
    ],
  },
  {
    id: 'cls_mid_taxi_school',
    allowedClasses: ['MIDDLE'],
    minAge: 8,
    maxAge: 19,
    title: 'Morning School Taxi',
    emoji: '🚐',
    getDescription: () => 'Your lift club cancelled — you have to pay R25 for the morning taxi to school!',
    getChoices: () => [
      {
        id: 'pay_taxi',
        label: 'Pay R25 taxi fare 🚐',
        apply: ({ money }) =>
          money >= 25
            ? {
                logText: 'You paid R25 for the taxi and squeezed into the back seat just on time 🚐',
                tone: 'normal',
                moneyDelta: -25,
              }
            : {
                logText: 'You were short on R25 and had to borrow change from a neighbour to get to school 😅',
                tone: 'bad',
                stats: { happiness: -5 },
              },
      },
      {
        id: 'jog_shortcut',
        label: 'Run half the route to save 🏃',
        apply: () => ({
          logText: 'You paid R25 anyway after rain started pouring halfway there! 🌧️',
          tone: 'normal',
          moneyDelta: -25,
          stats: { health: 2 },
        }),
      },
    ],
  },
  {
    id: 'cls_mid_braai',
    allowedClasses: ['MIDDLE'],
    minAge: 4,
    maxAge: 60,
    title: 'Saturday Family Braai!',
    emoji: '🔥',
    getDescription: () => 'Saturday sun is shining and all aunts, uncles, and cousins pull up for a massive family braai!',
    getChoices: () => [
      {
        id: 'eat_pap_wors',
        label: 'Load up boerewors & chakalaka 😋',
        apply: () => ({
          logText: 'Family braai on Saturday was loud, warm, and packed with sizzling wors! 🔥',
          tone: 'good',
          stats: { happiness: 20, health: 3 },
        }),
      },
      {
        id: 'play_cousins',
        label: 'Play games with the cousins 🎶',
        apply: () => ({
          logText: 'Everyone came for Saturday braai — pure laughter till dark! 🔥',
          tone: 'good',
          stats: { happiness: 20 },
        }),
      },
    ],
  },

  // ========================
  // BROKE CLASS EVENTS ONLY
  // ========================
  {
    id: 'cls_broke_hungry',
    allowedClasses: ['BROKE'],
    minAge: 5,
    maxAge: 20,
    title: 'Empty Fridge Morning',
    emoji: '😢',
    getDescription: () => 'There is no food left in the shack this morning. You have to walk to school on an empty stomach.',
    getChoices: () => [
      {
        id: 'push_through',
        label: 'Drink water & push through 😢',
        apply: () => ({
          logText: 'No food in the house — you went to school hungry and felt weak all morning 😢',
          tone: 'bad',
          stats: { health: -10, happiness: -20 },
        }),
      },
      {
        id: 'ask_friend_crust',
        label: 'Hope a friend shares break bread 🍞',
        apply: () => ({
          logText: 'You went to school hungry; your stomach growled all period before getting half a slice 😢',
          tone: 'bad',
          stats: { health: -10, happiness: -20 },
        }),
      },
    ],
  },
  {
    id: 'cls_broke_water',
    allowedClasses: ['BROKE'],
    minAge: 6,
    maxAge: 35,
    title: 'Communal Tap Queue',
    emoji: '🚰',
    getDescription: () => 'The street pipe dried up near your row — you must carry heavy buckets from the communal tap.',
    getChoices: () => [
      {
        id: 'carry_buckets',
        label: 'Carry two 20L buckets home 🪣',
        apply: () => ({
          logText: 'You fetched heavy water from the communal tap; your back aches badly 🚰',
          tone: 'bad',
          stats: { health: -5 },
        }),
      },
      {
        id: 'make_two_trips',
        label: 'Make slow smaller trips 🚶',
        apply: () => ({
          logText: 'Fetched water from the communal tap after waiting an hour in line 🚰',
          tone: 'bad',
          stats: { health: -5, happiness: -3 },
        }),
      },
    ],
  },
  {
    id: 'cls_broke_leak',
    allowedClasses: ['BROKE'],
    minAge: 3,
    maxAge: 45,
    title: 'Roof Leak in the Rain!',
    emoji: '🌧️',
    getDescription: () => 'Heavy Highveld thunderstorm hits and icy rainwater pours straight through your shack roof!',
    getChoices: () => [
      {
        id: 'put_buckets',
        label: 'Line up buckets & wrap blankets 🪣',
        apply: () => ({
          logText: 'Your shack leaked all night in the storm — damp blankets left you shivering 🌧️',
          tone: 'bad',
          stats: { health: -10, happiness: -15 },
        }),
      },
      {
        id: 'patch_zinc',
        label: 'Climb with plastic sheet 🔧',
        apply: () => ({
          logText: 'You got soaked patching the leaking zinc roof in the freezing rain 🌧️',
          tone: 'bad',
          stats: { health: -10, happiness: -15 },
        }),
      },
    ],
  },
  {
    id: 'cls_broke_sassa',
    allowedClasses: ['BROKE'],
    minAge: 4,
    maxAge: 25,
    title: 'SASSA Grant Day!',
    emoji: '💰',
    getDescription: () => 'It\'s SASSA grant payout day! Mama queued early and received R350!',
    getChoices: () => [
      {
        id: 'buy_groceries',
        label: 'Celebrate with maize meal & treats 💰',
        apply: () => ({
          logText: 'SASSA grant day!! Mama got R350 and tonight everybody eats warm pap! 💰',
          tone: 'good',
          moneyDelta: 350,
          stats: { happiness: 15, health: 4 },
        }),
      },
      {
        id: 'save_coin',
        label: 'Put R350 toward essentials 🙏',
        apply: () => ({
          logText: 'SASSA grant day brought R350 relief to the shack! 💰',
          tone: 'good',
          moneyDelta: 350,
          stats: { happiness: 15 },
        }),
      },
    ],
  },
  {
    id: 'cls_broke_sweets',
    allowedClasses: ['BROKE'],
    minAge: 8,
    maxAge: 18,
    title: 'Selling Sweets at School',
    emoji: '🍬',
    getDescription: () => 'To help Mama buy paraffin and bread, you pack loose Chappies & lollipops to sell during lessons.',
    getChoices: () => [
      {
        id: 'sell_all_day',
        label: 'Hustle sweets all break & class 🍬',
        apply: () => ({
          logText: 'You sold sweets at school to help Mama — made R100, though you missed class notes 🍬',
          tone: 'normal',
          moneyDelta: 100,
          stats: { smarts: -5, happiness: 5 },
        }),
      },
      {
        id: 'sell_break_only',
        label: 'Hustle fast at break time 💰',
        apply: () => ({
          logText: 'Sold out your sweet box by the fence for R100 to help Mama! 💰',
          tone: 'normal',
          moneyDelta: 100,
          stats: { smarts: -5 },
        }),
      },
    ],
  },
  {
    id: 'cls_broke_candle',
    allowedClasses: ['BROKE'],
    minAge: 7,
    maxAge: 19,
    title: '8-Hour Load Shedding Study',
    emoji: '🕯️',
    getDescription: () => 'Load shedding blacks out Soweto for 8 straight hours with zero WiFi or lights.',
    getChoices: () => [
      {
        id: 'study_candle',
        label: 'Light a candle & study hard 🕯️',
        apply: () => ({
          logText: '8 hours of load shedding couldn\'t stop you — you studied by candlelight! 🕯️',
          tone: 'good',
          stats: { smarts: 5, happiness: 3 },
        }),
      },
      {
        id: 'read_textbook',
        label: 'Read notes till candle melts 📖',
        apply: () => ({
          logText: 'Studied by candle in the dark shack — tough hustle, sharper mind! 🕯️',
          tone: 'good',
          stats: { smarts: 5 },
        }),
      },
    ],
  },

  // =====================================
  // SAME SITUATION, DIFFERENT BY CLASS
  // =====================================
  {
    id: 'cls_shared_party',
    allowedClasses: ['RICH', 'MIDDLE', 'BROKE'],
    minAge: 10,
    maxAge: 28,
    title: 'Invited to a Big Party!',
    emoji: '🎉',
    getDescription: (cls) =>
      cls === 'RICH'
        ? 'You get invited to an exclusive Saturday night party across town! How do you pull up?'
        : cls === 'MIDDLE'
        ? 'You get invited to a Saturday party! Taxi rank is hectic tonight — how do you handle it?'
        : 'You get invited to a party, but you can\'t afford taxi fare there. What do you do?',
    getChoices: (cls) => {
      if (cls === 'RICH') {
        return [
          {
            id: 'uber_black',
            label: 'Arrive in Uber Black VIP 🚘✨',
            apply: () => ({
              logText: 'You pulled up to the party in an Uber Black — everybody wanted to be your friend! 🚘✨',
              tone: 'milestone',
              stats: { happiness: 22, looks: 6 },
              moneyDelta: -150,
            }),
          },
          {
            id: 'skip_party',
            label: 'Chill at the Sandton mansion 🎮',
            apply: () => ({
              logText: 'You stayed home playing PlayStation in your own room 🎮',
              tone: 'normal',
              stats: { happiness: 5 },
            }),
          },
        ];
      }
      if (cls === 'MIDDLE') {
        return [
          {
            id: 'take_taxi',
            label: 'Catch a taxi (R25) 🚐',
            apply: ({ money }) => ({
              logText: 'You took a crowded taxi and arrived late, still caught the last hour of vibes 🚐',
              tone: 'normal',
              stats: { happiness: 8 },
              moneyDelta: money >= 25 ? -25 : 0,
            }),
          },
          {
            id: 'stay_home',
            label: 'Stay home with family 🛋️',
            apply: () => ({
              logText: 'Saved your R25 and watched TV in town instead 🛋️',
              tone: 'normal',
              stats: { happiness: 2 },
            }),
          },
        ];
      }
      return [
        {
          id: 'walk_1hr',
          label: 'Walk 1 hour on foot 🚶😮‍💨',
          apply: () => ({
            logText: 'You couldn\'t afford a taxi so you walked 1 hour in the dark and arrived exhausted! 🚶',
            tone: 'bad',
            stats: { health: -6, happiness: 4 },
          }),
        },
        {
          id: 'stay_shack',
          label: 'Stay home & rest 🏚️',
          apply: () => ({
            logText: 'No taxi money — you stayed back in the shack listening to distant bass 🏚️',
            tone: 'normal',
            stats: { happiness: -4, health: 2 },
          }),
        },
      ];
    },
  },
  {
    id: 'cls_shared_sick',
    allowedClasses: ['RICH', 'MIDDLE', 'BROKE'],
    minAge: 3,
    maxAge: 70,
    title: 'You Caught a Bad Fever!',
    emoji: '🤒',
    getDescription: (cls) =>
      cls === 'RICH'
        ? 'You woke up burning with a bad fever! Your Sandton family drives straight to the private hospital.'
        : cls === 'MIDDLE'
        ? 'You woke up with a bad fever and chest cough. Time to head down to the town clinic.'
        : 'You woke up burning with fever, but there is zero money for a private doctor or taxi to clinic.',
    getChoices: (cls) => {
      if (cls === 'RICH') {
        return [
          {
            id: 'private_doc',
            label: 'See private specialist fast 🏥💊',
            apply: ({ money }) => ({
              logText: 'Private Sandton doctor gave you top medicine right away — healed fast! 🏥',
              tone: 'good',
              stats: { health: 30, happiness: 8 },
              moneyDelta: money >= 600 ? -600 : 0,
            }),
          },
        ];
      }
      if (cls === 'MIDDLE') {
        return [
          {
            id: 'public_clinic',
            label: 'Wait 3 hours at the clinic 🏥⏳',
            apply: () => ({
              logText: 'You waited 3 hours in the clinic queue, got antibiotics, and recovered steadily 🏥',
              tone: 'normal',
              stats: { health: 15, happiness: -5 },
            }),
          },
          {
            id: 'sleep_it_off',
            label: 'Just sleep & drink tea 🍵',
            apply: () => ({
              logText: 'You stayed in bed drinking hot tea instead of queuing — slow recovery 🍵',
              tone: 'normal',
              stats: { health: 6 },
            }),
          },
        ];
      }
      return [
        {
          id: 'home_remedies',
          label: 'Use ginger, lemon & home remedies 🍵',
          apply: () => {
            const gotWorse = Math.random() < 0.1;
            return gotWorse
              ? {
                  logText: 'Home remedies didn\'t stop the infection — you had no money for a doctor and got worse! 🤒',
                  tone: 'bad',
                  stats: { health: -10, happiness: -10 },
                }
              : {
                  logText: 'No money for a doctor — Gogo mixed ginger & lemon home remedies. Slow healing 🍵',
                  tone: 'normal',
                  stats: { health: 5 },
                };
          },
        },
      ];
    },
  },
];
