export type SA180Category =
  | 'drugs'
  | 'gangs'
  | 'hardship'
  | 'fights'
  | 'robbery_age'
  | 'everyday_mzansi';

export interface SA180ChoiceOutcome {
  logText: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  stats?: { health?: number; happiness?: number; smarts?: number; looks?: number };
  moneyDelta?: number;
  streetCredDelta?: number;
  violenceDelta?: number;
  drugDelta?: number;
  smokingDelta?: number;
  alcoholDelta?: number;
  copRisk?: number; // 0-100 chance SAPS shows up
  copReason?: string;
  startFight?: {
    reason: string;
    opponentName: string;
    opponentRole: string;
    hp: number;
    minDmg: number;
    maxDmg: number;
    cashDrop: number;
    isGangWar?: boolean;
  };
  deathRisk?: number;
  deathCause?: string;
}

export interface SA180Choice {
  id: string;
  label: string;
  apply: (ctx: { age: number; money: number; smarts: number; streetCred: number; health: number }) => SA180ChoiceOutcome;
}

export interface SA180EventDef {
  id: string;
  category: SA180Category;
  title: string;
  emoji: string;
  minAge: number;
  maxAge: number;
  description: string;
  choices: SA180Choice[];
}

interface EventTemplateSpec {
  id: string;
  category: SA180Category;
  title: string;
  emoji: string;
  minAge: number;
  maxAge: number;
  description: string;
  riskyLabel: string;
  riskyLog: string;
  riskyMoney?: number;
  riskyStats?: { health?: number; happiness?: number; smarts?: number; looks?: number };
  riskyStreet?: number;
  riskyViolence?: number;
  riskyDrug?: number;
  riskyCop?: number;
  riskyCopReason?: string;
  riskyFight?: { name: string; role: string; hp: number; dmg: [number, number]; cash: number; isGangWar?: boolean };
  safeLabel: string;
  safeLog: string;
  safeMoney?: number;
  safeStats?: { health?: number; happiness?: number; smarts?: number; looks?: number };
  safeStreet?: number;
  altLabel?: string;
  altLog?: string;
  altMoney?: number;
  altStats?: { health?: number; happiness?: number; smarts?: number; looks?: number };
}

function buildEvent(s: EventTemplateSpec): SA180EventDef {
  const choices: SA180Choice[] = [
    {
      id: 'risky',
      label: s.riskyLabel,
      apply: ({ money }) => {
        let moneyDelta = s.riskyMoney ?? 0;
        if (moneyDelta < 0 && money + moneyDelta < 0) {
          moneyDelta = -money;
        }
        return {
          logText: s.riskyLog,
          tone: (s.riskyStats?.health ?? 0) < 0 || (s.riskyCop ?? 0) > 0 || s.riskyFight ? 'bad' : 'normal',
          stats: s.riskyStats,
          moneyDelta,
          streetCredDelta: s.riskyStreet,
          violenceDelta: s.riskyViolence,
          drugDelta: s.riskyDrug,
          copRisk: s.riskyCop,
          copReason: s.riskyCopReason ?? s.title,
          startFight: s.riskyFight
            ? {
                reason: s.description,
                opponentName: s.riskyFight.name,
                opponentRole: s.riskyFight.role,
                hp: s.riskyFight.hp,
                minDmg: s.riskyFight.dmg[0],
                maxDmg: s.riskyFight.dmg[1],
                cashDrop: s.riskyFight.cash,
                isGangWar: s.riskyFight.isGangWar,
              }
            : undefined,
        };
      },
    },
    {
      id: 'safe',
      label: s.safeLabel,
      apply: ({ money }) => {
        let moneyDelta = s.safeMoney ?? 0;
        if (moneyDelta < 0 && money + moneyDelta < 0) {
          moneyDelta = -money;
        }
        return {
          logText: s.safeLog,
          tone: 'good',
          stats: s.safeStats,
          moneyDelta,
          streetCredDelta: s.safeStreet,
        };
      },
    },
  ];

  if (s.altLabel && s.altLog) {
    choices.push({
      id: 'alt',
      label: s.altLabel,
      apply: ({ money }) => {
        let moneyDelta = s.altMoney ?? 0;
        if (moneyDelta < 0 && money + moneyDelta < 0) moneyDelta = -money;
        return {
          logText: s.altLog!,
          tone: 'normal',
          stats: s.altStats,
          moneyDelta,
        };
      },
    });
  }

  return {
    id: s.id,
    category: s.category,
    title: s.title,
    emoji: s.emoji,
    minAge: s.minAge,
    maxAge: s.maxAge,
    description: s.description,
    choices,
  };
}

// ------------------------------------------------------------------
// 30 DRUG INTERACTIONS (Ages 13-90)
// ------------------------------------------------------------------
const DRUG_SPECS: EventTemplateSpec[] = [
  {
    id: 'sa180_drug_1', category: 'drugs', title: 'Taxi Rank Mystery Bag', emoji: '💊', minAge: 14, maxAge: 80,
    description: 'A hustler outside Marabastad taxi rank slides a shiny ziplock towards you for R150.',
    riskyLabel: 'Pocket the bag (-R150) 💊', riskyLog: 'You bought the dodgy stash and took a heavy hit to your focus.', riskyMoney: -150, riskyStats: { happiness: 12, health: -10, smarts: -6 }, riskyDrug: 15, riskyCop: 50, riskyCopReason: 'Caught buying illegal stash at taxi rank',
    safeLabel: 'Wave him off & catch taxi 🚕', safeLog: 'You boarded your taxi with clean lungs and full pockets.', safeStats: { smarts: 4 },
  },
  {
    id: 'sa180_drug_2', category: 'drugs', title: 'Spiked Groove Cup', emoji: '🥤', minAge: 16, maxAge: 65,
    description: 'Someone hands you an open purple Styrofoam cup at a house groove in Hatfield.',
    riskyLabel: 'Sip it anyway 🟣', riskyLog: 'Your vision blurred immediately — the cup had strong codeine syrup inside!', riskyStats: { happiness: 14, health: -14, smarts: -8 }, riskyDrug: 18,
    safeLabel: 'Pour it out & buy sealed water 💧', safeLog: 'Smart move — you stayed alert and kept your crew safe all night.', safeMoney: -25, safeStats: { smarts: 5, health: 2 },
  },
  {
    id: 'sa180_drug_3', category: 'drugs', title: 'Cousin Asks for Cash', emoji: '💸', minAge: 15, maxAge: 85,
    description: 'Your older cousin is shaking outside the yard begging for R200 "just for food" — you know it’s for nyaope.',
    riskyLabel: 'Give R200 no questions asked 💵', riskyLog: 'He sprinted straight towards the corner dealer, breaking your heart later.', riskyMoney: -200, riskyStats: { happiness: -8 },
    safeLabel: 'Buy him real pap & wors instead 🍖', safeLog: 'You bought warm food and sat with him until the shakes passed ❤️', safeMoney: -90, safeStats: { happiness: 8, smarts: 4 },
  },
  {
    id: 'sa180_drug_4', category: 'drugs', title: 'School Toilets Smoke', emoji: '💨', minAge: 13, maxAge: 18,
    description: 'Four matrics block the school bathroom door passing around a strong blunt before Maths.',
    riskyLabel: 'Take two big puffs 🌿', riskyLog: 'You walked back into Maths class eyes red as traffic lights!', riskyStats: { happiness: 10, health: -6, smarts: -8 }, riskyDrug: 12,
    safeLabel: 'Duck past & hit class 📚', safeLog: 'Principal walked into the toilets two minutes later — you dodged suspension!', safeStats: { smarts: 6, happiness: 5 },
  },
  {
    id: 'sa180_drug_5', category: 'drugs', title: 'Plug WhatsApp Broadcast', emoji: '📱', minAge: 15, maxAge: 70,
    description: 'An unknown number drops a price list for pills and cocaine with "15 min Pretoria delivery".',
    riskyLabel: 'Order a R500 drop 📦', riskyLog: 'Halfway through pickup, Metro blue lights flashed down the street!', riskyMoney: -500, riskyStats: { happiness: 12, health: -12 }, riskyDrug: 20, riskyCop: 50, riskyCopReason: 'SAPS intercepted a drug delivery handoff',
    safeLabel: 'Report & block number 🚫', safeLog: 'Clean phone, clean peace of mind.', safeStats: { smarts: 4, happiness: 3 },
  },
  {
    id: 'sa180_drug_6', category: 'drugs', title: 'Rooftop Afterparty Tray', emoji: '❄️', minAge: 18, maxAge: 65,
    description: 'At a Sandton penthouse afterparty, someone mirrors lines onto a glass table and cheers your name.',
    riskyLabel: 'Join the VIP tray ❄️', riskyLog: 'Heart hammering 160bpm till sunrise — you crashed hard for two days.', riskyStats: { happiness: 18, health: -18, smarts: -8 }, riskyDrug: 22, riskyCop: 50, riskyCopReason: 'Noise raid at Sandton penthouse',
    safeLabel: 'Step onto balcony & leave early 🚕', safeLog: 'You woke up fresh at 8am while everyone else was hurting.', safeStats: { health: 5, smarts: 5 },
  },
  {
    id: 'sa180_drug_7', category: 'drugs', title: 'Clinic Recovery Workshop', emoji: '🏥', minAge: 15, maxAge: 85,
    description: 'A local Tshwane clinic runs a free honest recovery & health check-up tent at the mall.',
    riskyLabel: 'Walk past ignoring it 🙄', riskyLog: 'You brushed it off and stayed stuck in stress.', riskyStats: { happiness: -2 },
    safeLabel: 'Go inside & get checked ❤️', safeLog: 'Nurses gave you vitamins and clear advice — your body thanked you!', safeStats: { health: 10, happiness: 6, smarts: 4 },
  },
  {
    id: 'sa180_drug_8', category: 'drugs', title: 'Pills Outside Exams', emoji: '🧠', minAge: 16, maxAge: 35,
    description: 'A classmate swears "study pills" from an alley guy will help you cram 6 chapters overnight.',
    riskyLabel: 'Swallow the mystery pills 💊', riskyLog: 'They were counterfeit amphetamines — you threw up all night before the exam!', riskyMoney: -180, riskyStats: { health: -15, smarts: -10, happiness: -12 }, riskyDrug: 15,
    safeLabel: 'Brew rooibos & sleep 6 hours ☕', safeLog: 'Clear head walked into the exam hall and remembered real facts!', safeStats: { smarts: 8, health: 4 },
  },
  {
    id: 'sa180_drug_9', category: 'drugs', title: 'Corner Dealer Recruitment', emoji: '😈', minAge: 14, maxAge: 55,
    description: 'A local dealer offers R800 a night just to stand by the streetlight and whistle if cops come.',
    riskyLabel: 'Work lookout shift 💸', riskyLog: 'You pocketed R800, though undercover SAPS marked your face!', riskyMoney: 800, riskyStreet: 6, riskyCop: 50, riskyCopReason: 'Caught acting as lookout for dealers',
    safeLabel: 'Keep your name off SAPS files 🚶', safeLog: 'Legit sleep beats paranoia at 2am every day.', safeStats: { smarts: 5, happiness: 4 },
  },
  {
    id: 'sa180_drug_10', category: 'drugs', title: 'Shebeen Backroom Smoke', emoji: '🔥', minAge: 17, maxAge: 75,
    description: 'Loud Amapiano bumps in a Mamelodi backroom while smoke thickens the air.',
    riskyLabel: 'Chain-smoke with the table 🌿', riskyLog: 'You coughed half the weekend and burnt R250.', riskyMoney: -250, riskyStats: { health: -12, happiness: 10 }, riskyDrug: 12,
    safeLabel: 'Grab a cold Ginger Beer outside 🥤', safeLog: 'Kept the vibe chill without wrecking your chest.', safeMoney: -40, safeStats: { happiness: 6 },
  },
  {
    id: 'sa180_drug_11', category: 'drugs', title: 'Lost Friend Overdose Scare', emoji: '🚑', minAge: 15, maxAge: 70,
    description: 'A friend slumps unconscious on the couch after mixing pills and vodka.',
    riskyLabel: 'Panic & leave the house 🏃', riskyLog: 'Guilt haunted you all week for leaving them alone.', riskyStats: { happiness: -20 },
    safeLabel: 'Call 10177 & roll them on side 🚑', safeLog: 'Paramedics saved their life and praised your quick calm action!', safeStats: { smarts: 8, happiness: 12 },
  },
  {
    id: 'sa180_drug_12', category: 'drugs', title: 'Border Truck Offer', emoji: '🚛', minAge: 19, maxAge: 65,
    description: 'Someone asks you to carry a sealed blue cooler box from Pretoria to Polokwane for R3,000.',
    riskyLabel: 'Take the courier run 💰', riskyLog: 'N1 Toll Plaza sniffer dogs circled the truck right past your seat!', riskyMoney: 1500, riskyStreet: 8, riskyCop: 50, riskyCopReason: 'Suspicious package found at N1 toll gate',
    safeLabel: 'Never carry unknown bags 🚫', safeLog: 'Freedom intact — let somebody else gamble 15 years.', safeStats: { smarts: 7 },
  },
  {
    id: 'sa180_drug_13', category: 'drugs', title: 'Edible Cookies at Work', emoji: '🍪', minAge: 18, maxAge: 70,
    description: 'A coworker grins handing you a foil-wrapped brownie: "Only eat a tiny corner, trust me."',
    riskyLabel: 'Eat the whole brownie 🍪', riskyLog: 'Two hours later you stared at an Excel sheet thinking the numbers were dancing!', riskyStats: { smarts: -8, happiness: 14, health: -4 }, riskyDrug: 10,
    safeLabel: 'Politely pass till weekend ✋', safeLog: 'You kept your job spotless and earned supervisor praise.', safeStats: { smarts: 5 },
  },
  {
    id: 'sa180_drug_14', category: 'drugs', title: 'Festival Sniffer Dogs', emoji: '🐕', minAge: 16, maxAge: 55,
    description: 'Security and K9 SAPS dogs are checking queues entering a huge Pretoria music festival.',
    riskyLabel: 'Try sneaking through side fence 🚧', riskyLog: 'Fence tore your jacket and patrol guards chased you into SAPS!', riskyStats: { health: -6, happiness: -12 }, riskyCop: 50, riskyCopReason: 'Hopped security perimeter at festival',
    safeLabel: 'Walk cleanly through main gate 🎫', safeLog: 'Sailed right past security and enjoyed the headliner!', safeStats: { happiness: 10 },
  },
  {
    id: 'sa180_drug_15', category: 'drugs', title: 'Stolen Cough Syrup Ring', emoji: '🟣', minAge: 15, maxAge: 45,
    description: 'Guys outside a pharmacy ask you to buy 4 bottles of codeine cough syrup using your ID for R300 tip.',
    riskyLabel: 'Use your ID for R300 💰', riskyLog: 'Pharmacist flagged your ID and Metro police pulled up outside!', riskyMoney: 300, riskyCop: 50, riskyCopReason: 'Flagged suspicious pharmacy bulk purchase',
    safeLabel: 'Refuse & keep ID clean 🪪', safeLog: 'Zero blacklists on your name.', safeStats: { smarts: 5 },
  },
  {
    id: 'sa180_drug_16', category: 'drugs', title: 'Late Night Withdrawal Sweats', emoji: '🤒', minAge: 15, maxAge: 80,
    description: 'Cold sweats hit at 3am and your mind screams for a quick fix to feel normal.',
    riskyLabel: 'Phone dealer for emergency drop 📞', riskyLog: 'Blew R400 and locked the addiction cycle tighter.', riskyMoney: -400, riskyStats: { health: -10, happiness: -6 }, riskyDrug: 15,
    safeLabel: 'Cold shower, water & push through 💧', safeLog: 'Brutal night, but morning sunlight felt like pure victory!', safeStats: { health: 6, happiness: 10, smarts: 4 },
  },
  {
    id: 'sa180_drug_17', category: 'drugs', title: 'Youth Anti-Drug Talk', emoji: '🎤', minAge: 14, maxAge: 70,
    description: 'Your old community centre invites you to speak honestly to teenagers about street traps.',
    riskyLabel: 'Laugh & decline 😒', riskyLog: 'Missed a genuine chance to inspire the laaities.', riskyStats: { happiness: -2 },
    safeLabel: 'Show up & drop real wisdom 🎤', safeLog: 'Kids clapped loud and the ward councillor thanked you publicly!', safeStats: { happiness: 14, smarts: 6 },
  },
  {
    id: 'sa180_drug_18', category: 'drugs', title: 'Weed Hydroponic Offer', emoji: '🌱', minAge: 18, maxAge: 75,
    description: 'An acquaintance wants R1,000 from you to invest in a secret backroom grow tent.',
    riskyLabel: 'Put in R1,000 cash 💸', riskyLog: 'Stage 6 Eskom bill + SAPS tip-off shut it down before month end!', riskyMoney: -1000, riskyCop: 50, riskyCopReason: 'Linked to illegal grow room raid',
    safeLabel: 'Keep your R1,000 in savings 🏦', safeLog: 'Saved R1,000 from going up in smoke.', safeStats: { smarts: 6 },
  },
  {
    id: 'sa180_drug_19', category: 'drugs', title: 'Hubbly & Pills Mix', emoji: '💨', minAge: 16, maxAge: 60,
    description: 'Friends drop crushed tablets onto hubbly foil at a Friday night chill.',
    riskyLabel: 'Pull the pipe anyway 💨', riskyLog: 'Your lungs burned like fire and you passed out on the lawn!', riskyStats: { health: -16, smarts: -6, happiness: -8 }, riskyDrug: 16,
    safeLabel: 'Step outside & get braai meat 🥩', safeLog: 'Survived the night breathing real oxygen.', safeStats: { health: 4, happiness: 5 },
  },
  {
    id: 'sa180_drug_20', category: 'drugs', title: 'Dealer Owes You Money', emoji: '💰', minAge: 16, maxAge: 65,
    description: 'A street plug owes you R600 from last month and avoids your calls while flashing fresh sneakers.',
    riskyLabel: 'Ambush him for your cash 👊', riskyLog: 'Things got violent right next to the main road!', riskyViolence: 10, riskyCop: 50, riskyCopReason: 'Street brawl over drug debt',
    safeLabel: 'Cut ties forever & walk away 🚶', safeLog: 'Cheap R600 lesson to never do dirty business.', safeStats: { smarts: 6 },
  },
  {
    id: 'sa180_drug_21', category: 'drugs', title: 'Tuckshop Owner Suspicion', emoji: '🏪', minAge: 13, maxAge: 50,
    description: 'Spaza uncle notices shady guys hanging behind his shop dropping small foil packets.',
    riskyLabel: 'Help them hide packages behind bins 📦', riskyLog: 'SAPS Flying Squad swept the alley ten minutes later!', riskyMoney: 250, riskyCop: 50, riskyCopReason: 'Caught stashing contraband behind spaza shop',
    safeLabel: 'Warn Spaza uncle quietly 🗣️', safeLog: 'Uncle thanked you with free chips and cold drink!', safeStats: { happiness: 6, smarts: 4 },
  },
  {
    id: 'sa180_drug_22', category: 'drugs', title: 'Club Bouncer Search', emoji: '🧥', minAge: 18, maxAge: 65,
    description: 'Massive bouncer pat-downs everyone at the entrance of a Pretoria club.',
    riskyLabel: 'Argue & shove past bouncer 😡', riskyLog: 'Bouncer threw you onto the tar and called SAPS!', riskyStats: { health: -15, happiness: -12 }, riskyCop: 50, riskyCopReason: 'Fought club security at entrance',
    safeLabel: 'Empty pockets calmly & smile 😊', safeLog: 'Walked right into the dance floor hassle-free.', safeStats: { happiness: 8 },
  },
  {
    id: 'sa180_drug_23', category: 'drugs', title: 'Driving High Dare', emoji: '🚗', minAge: 18, maxAge: 75,
    description: 'Friends dare you to drive home across Pretoria after smoking three blunts.',
    riskyLabel: 'Take the wheel blurred 🚗', riskyLog: 'You clipped a curb and blue lights trapped you at the intersection!', riskyMoney: -600, riskyStats: { health: -14, happiness: -15 }, riskyCop: 50, riskyCopReason: 'Suspected driving under the influence',
    safeLabel: 'Order an Uber / bolt home 📱', safeLog: 'Arrived alive in one piece — worth every rand.', safeMoney: -120, safeStats: { smarts: 8, health: 2 },
  },
  {
    id: 'sa180_drug_24', category: 'drugs', title: 'Parent Checks Wardrobe', emoji: '🚪', minAge: 13, maxAge: 24,
    description: 'Heavy footsteps down the hall — mama is doing a surprise bedroom spring-clean.',
    riskyLabel: 'Stuff contrabands under mattress 😬', riskyLog: 'First place every SA mama checks! Huge screaming and punishment!', riskyStats: { happiness: -16 },
    safeLabel: 'Have nothing illegal in the room ✨', safeLog: 'Mama actually smiled at your neat folded clothes and gave you R100!', safeMoney: 100, safeStats: { happiness: 8 },
  },
  {
    id: 'sa180_drug_25', category: 'drugs', title: 'Unknown Powder Bag Found', emoji: '❄️', minAge: 15, maxAge: 80,
    description: 'On a nightclub bathroom counter sits a full untouched R1,000 baggie of white powder.',
    riskyLabel: 'Pocket it to sell later 💰', riskyLog: 'Big guy busted back into the bathroom accusing you of stealing his bag!', riskyFight: { name: 'Furious VIP', role: 'Angry Owner', hp: 105, dmg: [13, 21], cash: 700 }, riskyCop: 50, riskyCopReason: 'Nightclub bathroom fight over narcotics',
    safeLabel: 'Walk straight out without touching 🚶', safeLog: 'Smartest exit of the month.', safeStats: { smarts: 6 },
  },
  {
    id: 'sa180_drug_26', category: 'drugs', title: 'Work Random Breathalyzer & Test', emoji: '🧪', minAge: 18, maxAge: 65,
    description: 'HR lines up staff at 7:30am for surprise wellness & substance screening.',
    riskyLabel: 'Refuse test & walk out 😡', riskyLog: 'HR wrote up a disciplinary warning and docked R800 pay!', riskyMoney: -800, riskyStats: { happiness: -14 },
    safeLabel: 'Step up & take test clean ✅', safeLog: 'Passed with flying colours — manager marked you reliable!', safeStats: { happiness: 8, smarts: 4 },
  },
  {
    id: 'sa180_drug_27', category: 'drugs', title: 'Fake "Herbal" Vape Cart', emoji: '🔋', minAge: 14, maxAge: 50,
    description: 'Someone sells bright neon THC vape pens behind the mall for R350.',
    riskyLabel: 'Buy & puff heavy 🔋', riskyLog: 'Chemical oil wrecked your chest — doctors put you on nebulizer!', riskyMoney: -350, riskyStats: { health: -18, smarts: -6 }, riskyDrug: 14,
    safeLabel: 'Skip mystery chemical vapes 🚫', safeLog: 'Saved R350 and kept your lungs breathing strong.', safeStats: { health: 4, smarts: 4 },
  },
  {
    id: 'sa180_drug_28', category: 'drugs', title: 'Detox Herbal Tea Hustle', emoji: '🍵', minAge: 18, maxAge: 85,
    description: 'You help an auntie bottle legitimate Moringa & Buchu wellness teas at the Saturday market.',
    riskyLabel: 'Spend stall profits on club drinks 🍺', riskyLog: 'Blew half the weekend profit before Sunday.', riskyStats: { happiness: 4, health: -4 },
    safeLabel: 'Sell honestly & earn R450 profit 🍵', safeLog: 'Market crowd loved it — earned R450 clean money!', safeMoney: 450, safeStats: { happiness: 10, smarts: 4 },
  },
  {
    id: 'sa180_drug_29', category: 'drugs', title: 'Drug Debt Collector Knock', emoji: '✊', minAge: 15, maxAge: 70,
    description: 'Two heavy dudes knock on your gate claiming someone in your house owes R1,200.',
    riskyLabel: 'Come out swinging 👊', riskyLog: 'Gate brawl broke out right in front of the neighbours!', riskyViolence: 12, riskyFight: { name: 'Debt Enforcer', role: 'Street Collector', hp: 110, dmg: [12, 22], cash: 550 }, riskyCop: 50, riskyCopReason: 'Violent disturbance outside residential yard',
    safeLabel: 'Tell them calmly wrong house & lock up 🔒', safeLog: 'Kept cool behind burglar bars until they walked off.', safeStats: { smarts: 5 },
  },
  {
    id: 'sa180_drug_30', category: 'drugs', title: 'Clean Streak Milestone', emoji: '🌟', minAge: 14, maxAge: 90,
    description: 'You feel clear-headed this week with zero cravings pulling at your wallet.',
    riskyLabel: 'Celebrate with one sneaky binge 🍺', riskyLog: 'Reset your progress and woke up disappointed.', riskyMoney: -200, riskyStats: { health: -8, happiness: -10 }, riskyDrug: 10,
    safeLabel: 'Hit gym & celebrate sobriety 💪', safeLog: 'Skin glowing, wallet thick, mind sharp — massive dub!', safeStats: { health: 10, happiness: 14, looks: 4 },
  },
];

// ------------------------------------------------------------------
// 30 GANG INTERACTIONS (Ages 13-75)
// ------------------------------------------------------------------
const GANG_SPECS: EventTemplateSpec[] = [
  {
    id: 'sa180_gang_1', category: 'gangs', title: '3am Yard Ambush!', emoji: '🌑', minAge: 14, maxAge: 65,
    description: 'Dogs bark wild at 3am — four masked guys from a rival block jump the wall with sticks and knives!',
    riskyLabel: 'Grab weapon & fight back ⚔️', riskyLog: 'Siren wailed down the road mid-brawl!', riskyViolence: 15, riskyFight: { name: '3am Raider', role: 'Rival Ambusher', hp: 110, dmg: [13, 22], cash: 800, isGangWar: true }, riskyCop: 50, riskyCopReason: 'Armed 3am clash in the yard',
    safeLabel: 'Hit panic button & shout neighbours 🚨', safeLog: 'Floodlights and neighbour whistles scared the raiders straight back over the fence!', safeStats: { smarts: 6, happiness: -4 },
  },
  {
    id: 'sa180_gang_2', category: 'gangs', title: 'Gang Loyalty Test', emoji: '😈', minAge: 13, maxAge: 55,
    description: 'Older gang OGs hand you a brick: "Smash that shopkeeper’s car window right now to prove you’re down."',
    riskyLabel: 'Smash the window 💥', riskyLog: 'Glass shattered everywhere — security cameras caught your face clear!', riskyStreet: 12, riskyViolence: 12, riskyCop: 50, riskyCopReason: 'Malicious property destruction for gang test',
    safeLabel: 'Drop the brick & walk away 🚶', safeLog: 'They mocked you for five minutes, then respected you stayed smart.', safeStats: { smarts: 8, happiness: 4 },
  },
  {
    id: 'sa180_gang_3', category: 'gangs', title: 'Hide the Gun Dilemma', emoji: '🔫', minAge: 14, maxAge: 70,
    description: 'A sweating friend runs into your yard: "Keep this wrapped bag in your ceiling for 2 days! Cops are sweeping my street!"',
    riskyLabel: 'Hide it for R1,000 cash 💵', riskyLog: 'Detectives knocked on your gate the very next morning!', riskyMoney: 1000, riskyStreet: 8, riskyCop: 50, riskyCopReason: 'Suspected possession of concealed firearm',
    safeLabel: 'Refuse — never risk prison for anyone 🚫', safeLog: 'Best decision of your life. Cops raided his street an hour later.', safeStats: { smarts: 10, happiness: 6 },
  },
  {
    id: 'sa180_gang_4', category: 'gangs', title: 'Snitch Dilemma', emoji: '🗣️', minAge: 14, maxAge: 75,
    description: 'Two detectives slide photos across a table: "Give us one name from the robbery and you walk out with R2,000 reward."',
    riskyLabel: 'Take reward & point a name 💰', riskyLog: 'You got R2,000, but whispers on the street started calling you impimpi!', riskyMoney: 2000, riskyStreet: -20, riskyStats: { happiness: -12 },
    safeLabel: 'Say "I saw nothing" & ask for lawyer 🤐', safeLog: 'They let you go empty-handed after 3 hours, street code intact.', safeStats: { smarts: 4 }, safeStreet: 10,
  },
  {
    id: 'sa180_gang_5', category: 'gangs', title: 'Wrong Colour in Rival Section', emoji: '👕', minAge: 13, maxAge: 60,
    description: 'You walk through another section wearing caps matching a rival crew. Five guys surround you fast.',
    riskyLabel: 'Stand ground & throw first punch 👊', riskyLog: 'Instant street brawl erupted outside the liquor store!', riskyViolence: 10, riskyFight: { name: 'Turf Captain', role: 'Rival Gang Member', hp: 100, dmg: [11, 20], cash: 400, isGangWar: true }, riskyCop: 50, riskyCopReason: 'Gang turf brawl in public street',
    safeLabel: 'Take cap off & explain smoothly 🙏', safeLog: 'They let you pass cleanly once they saw you weren’t looking for war.', safeStats: { smarts: 6 },
  },
  {
    id: 'sa180_gang_6', category: 'gangs', title: 'Hijacked Delivery Van Cut', emoji: '🚐', minAge: 16, maxAge: 65,
    description: 'Crew guys wave you over to offload boxes from a sketchy white courier van parked behind bushes.',
    riskyLabel: 'Grab electronics & run 📦', riskyLog: 'Tracker inside the boxes pinged SAPS Flying Squad immediately!', riskyMoney: 1400, riskyStreet: 8, riskyCop: 50, riskyCopReason: 'Caught offloading hijacked courier van',
    safeLabel: 'Walk far away from that van 🚶', safeLog: 'Chopper hovered over that alley 20 minutes later — close call!', safeStats: { smarts: 8 },
  },
  {
    id: 'sa180_gang_7', category: 'gangs', title: 'Protection Fee Collection', emoji: '🏪', minAge: 15, maxAge: 65,
    description: 'Your boys tell you to collect R500 "security tax" from three corner tuckshops today.',
    riskyLabel: 'Threaten shopkeepers for cash 😈', riskyLog: 'Collected R900, though one owner secretly dialed Flying Squad!', riskyMoney: 900, riskyStreet: 6, riskyCop: 50, riskyCopReason: 'Reported for street extortion at spaza shops',
    safeLabel: 'Tell crew leave local businesses alone 🤝', safeLog: 'Shop owners remembered your loyalty and backed you later.', safeStats: { smarts: 6, happiness: 6 },
  },
  {
    id: 'sa180_gang_8', category: 'gangs', title: 'Initiation Jump-In', emoji: '🥊', minAge: 13, maxAge: 45,
    description: 'To wear the crew patch, three members tell you to survive 30 seconds in a yard circle.',
    riskyLabel: 'Step into the circle 🔥', riskyLog: 'Bruised ribs, busted lip, and SAPS neighbours phoned in the noise!', riskyStats: { health: -20, happiness: 8 }, riskyStreet: 15, riskyViolence: 12, riskyCop: 50, riskyCopReason: 'Disturbance from yard initiation fight',
    safeLabel: 'Keep your independence 💪', safeLog: 'You walk solo without answering to any gang boss.', safeStats: { health: 4, smarts: 5 },
  },
  {
    id: 'sa180_gang_9', category: 'gangs', title: 'Tribute Car Wash Corner', emoji: '🚿', minAge: 15, maxAge: 70,
    description: 'Township car wash on Sunday turns tense when two rival crews pull up in matching Golfs.',
    riskyLabel: 'Mean-mug & rev engine back 😡', riskyLog: 'Bottles flew across the parking bay!', riskyFight: { name: 'Rival Driver', role: 'Sunday Spin Rival', hp: 95, dmg: [11, 19], cash: 550 }, riskyCop: 50, riskyCopReason: 'Bottle fight at Sunday car wash',
    safeLabel: 'Pay for wash & bounce cleanly 🚗', safeLog: 'Sparkling whip, zero dents, zero handcuffs.', safeMoney: -80, safeStats: { happiness: 6 },
  },
  {
    id: 'sa180_gang_10', category: 'gangs', title: 'Little Brother Wants In', emoji: '👦', minAge: 15, maxAge: 65,
    description: 'A 12-year-old kid from your street begs to carry your gang’s backpack so he can look cool.',
    riskyLabel: 'Put him to work for R100 😬', riskyLog: 'His mama found out and cursed your whole family name across the street!', riskyMoney: 300, riskyStats: { happiness: -18 },
    safeLabel: 'Send him back to homework & soccer ⚽', safeLog: 'You protected a kid’s future instead of ruining it ❤️', safeStats: { happiness: 14, smarts: 5 },
  },
  {
    id: 'sa180_gang_11', category: 'gangs', title: 'Taxi Association Turf Clash', emoji: '🚐', minAge: 16, maxAge: 70,
    description: 'Two taxi rank marshals accuse each other of stealing passengers on your morning route.',
    riskyLabel: 'Back up the louder faction 👊', riskyLog: 'Chaos erupted at the rank and Metro fired warning rubber bullets!', riskyViolence: 10, riskyCop: 50, riskyCopReason: 'Taxi rank clash interference',
    safeLabel: 'Walk two blocks & catch clean ride 🚶', safeLog: 'Got to destination unhurt while chaos settled.', safeStats: { smarts: 5, health: 2 },
  },
  {
    id: 'sa180_gang_12', category: 'gangs', title: 'Stashed Cash Under Concrete', emoji: '💰', minAge: 16, maxAge: 75,
    description: 'An arrested gang elder whispers a tip about R3,500 hidden inside an abandoned building wall.',
    riskyLabel: 'Break in at night & dig it out 🔨', riskyLog: 'Security flashlight hit your face with cash in hand!', riskyMoney: 3500, riskyCop: 50, riskyCopReason: 'Trespassing & suspected gang stash retrieval',
    safeLabel: 'Leave dirty money buried 🚫', safeLog: 'Other desperate guys walked straight into a police stakeout there!', safeStats: { smarts: 8 },
  },
  {
    id: 'sa180_gang_13', category: 'gangs', title: 'Tattoo Brand Pressure', emoji: '🖋️', minAge: 15, maxAge: 60,
    description: 'Crew pulls out a homemade needle to ink gang numbers permanently onto your neck.',
    riskyLabel: 'Get the neck ink 😈', riskyLog: 'Infected skin + lifelong mark that scares legit employers away!', riskyStats: { health: -10, looks: -8 }, riskyStreet: 12,
    safeLabel: 'Decline ink — keep options open 🧠', safeLog: 'Still welcome in corporate interviews and smart moves.', safeStats: { smarts: 6, looks: 2 },
  },
  {
    id: 'sa180_gang_14', category: 'gangs', title: 'Midnight Drive-By Rumour', emoji: '🚨', minAge: 15, maxAge: 70,
    description: 'WhatsApp group warns an unmarked white Golf has been circling your block slowly tonight.',
    riskyLabel: 'Stand outside gate acting tough 🔫', riskyLog: 'Shots rang out down the street and chaos broke loose!', riskyViolence: 15, riskyStats: { health: -20, happiness: -15 }, riskyCop: 50, riskyCopReason: 'Street shootout callout',
    safeLabel: 'Lock doors, turn off stoep light 🔒', safeLog: 'Smart instincts kept everyone inside safe till dawn.', safeStats: { smarts: 6, health: 2 },
  },
  {
    id: 'sa180_gang_15', category: 'gangs', title: 'Bail Money Collections', emoji: '💸', minAge: 16, maxAge: 70,
    description: 'Your boy got locked up for a petty charge and the crew asks everyone to chip in R400 for bail.',
    riskyLabel: 'Chip in R400 for crew loyalty 🤝', riskyLog: 'He walked free the next morning and owes you a massive favour!', riskyMoney: -400, riskyStreet: 10, riskyStats: { happiness: 6 },
    safeLabel: 'Keep your rent money protected 🏠', safeLog: 'They grumbled, yet your lights stayed on this month.', safeStats: { smarts: 4 },
  },
  {
    id: 'sa180_gang_16', category: 'gangs', title: 'Shebeen Shutdown Raid', emoji: '🚓', minAge: 16, maxAge: 75,
    description: 'SAPS tactical unit storms the corner tavern checking IDs and searching crew jackets.',
    riskyLabel: 'Toss chair & bolt back door 🏃', riskyLog: 'Sprained ankle hopping corrugated fence right into officers!', riskyStats: { health: -10 }, riskyCop: 50, riskyCopReason: 'Fled during SAPS shebeen sweep',
    safeLabel: 'Stand still with hands visible 🙌', safeLog: 'Pat-down took 20 seconds and you walked straight home cleanly.', safeStats: { smarts: 4 },
  },
  {
    id: 'sa180_gang_17', category: 'gangs', title: 'Peace Braai Summit', emoji: '🍖', minAge: 16, maxAge: 80,
    description: 'Community elders host a neutral Saturday braai to cool beef between two warring blocks.',
    riskyLabel: 'Crash summit talking smack 🤬', riskyLog: 'Elders kicked you out and rival crew spotted you walking alone!', riskyFight: { name: 'Angry Enforcer', role: 'Truce Breaker', hp: 100, dmg: [12, 20], cash: 500 }, riskyCop: 50, riskyCopReason: 'Started fight at community peace braai',
    safeLabel: 'Shake hands & share chakalaka 🤝', safeLog: 'Whole hood breathed easier this month — peace pays.', safeStats: { happiness: 14, smarts: 5 },
  },
  {
    id: 'sa180_gang_18', category: 'gangs', title: 'Fake Brand Sneakers Shipment', emoji: '👟', minAge: 14, maxAge: 65,
    description: 'Crew offers you 10 pairs of crisp lookalike Jordans at R200 each to resell outside campus.',
    riskyLabel: 'Buy & flip on street corner (-R600) 👟', riskyLog: 'Sold most fast for R1,300 before Metro confiscated leftovers!', riskyMoney: 700, riskyCop: 50, riskyCopReason: 'Selling counterfeit goods without permit',
    safeLabel: 'Skip counterfeit hustle 🚫', safeLog: 'Kept your cash clean for real investments.', safeStats: { smarts: 4 },
  },
  {
    id: 'sa180_gang_19', category: 'gangs', title: 'Stolen Copper Cable Tip', emoji: '⚡', minAge: 16, maxAge: 65,
    description: 'Two guys point at an open Eskom substation during load shedding offering R1,500 share.',
    riskyLabel: 'Join substation raid ⚡', riskyLog: 'Power switched back on unexpectedly AND SAPS armoured van blocked the street!', riskyStats: { health: -30, happiness: -20 }, riskyCop: 50, riskyCopReason: 'Tampering with essential infrastructure',
    safeLabel: 'Never touch live cables! Walk away 🚫', safeLog: 'Alive with all ten fingers intact.', safeStats: { smarts: 10, health: 2 },
  },
  {
    id: 'sa180_gang_20', category: 'gangs', title: 'Gang Member Threatens Sister/Friend', emoji: '😡', minAge: 14, maxAge: 70,
    description: 'A loudmouth guy from the block corners someone you care about outside the spaza shop.',
    riskyLabel: 'Charge straight in throwing hands 👊', riskyLog: 'You defended family honour in a fierce street fight!', riskyStreet: 12, riskyFight: { name: 'Loudmouth Skelm', role: 'Street Creep', hp: 95, dmg: [10, 18], cash: 350 }, riskyCop: 50, riskyCopReason: 'Spaza shop street fight',
    safeLabel: 'Walk them safely home with tough stare 🛡️', safeLog: 'Your calm icy presence backed him off without throwing a punch.', safeStats: { happiness: 10, smarts: 5 },
  },
  {
    id: 'sa180_gang_21', category: 'gangs', title: 'Rival Graffiti Over Your Mural', emoji: '🎨', minAge: 13, maxAge: 60,
    description: 'Someone spray-painted rival tags right over your crew’s memorial wall.',
    riskyLabel: 'Hunt them down tonight 🔪', riskyLog: 'Midnight ambush turned messy near the railway bridge!', riskyViolence: 12, riskyCop: 50, riskyCopReason: 'Midnight street confrontation by railway',
    safeLabel: 'Repaint the memorial cleanly 🎨', safeLog: 'Respect earned from elders and youth alike.', safeMoney: -120, safeStats: { happiness: 10, looks: 2 },
  },
  {
    id: 'sa180_gang_22', category: 'gangs', title: 'VIP Club Door Cut', emoji: '🍾', minAge: 18, maxAge: 70,
    description: 'Club owner asks your crew to work door security Saturday night for R1,200 cash.',
    riskyLabel: 'Muscular shakedowns at door 💸', riskyLog: 'Pocketed R1,200 plus fines until a drunk patron called Metro!', riskyMoney: 1200, riskyCop: 50, riskyCopReason: 'Club door assault complaint',
    safeLabel: 'Work professional door ID checks 🪪', safeLog: 'Owner loved zero drama and paid R1,200 bonus!', safeMoney: 1200, safeStats: { happiness: 10, smarts: 4 },
  },
  {
    id: 'sa180_gang_23', category: 'gangs', title: 'Old Friend Leaves Gang', emoji: '🕊️', minAge: 16, maxAge: 75,
    description: 'Your childhood friend tells you privately they’re quitting street life for church and carpentry.',
    riskyLabel: 'Pressure them to stay 😠', riskyLog: 'Created permanent bad blood between old friends.', riskyStats: { happiness: -12 },
    safeLabel: 'Shake hand & wish them blessings 🕊️', safeLog: 'True loyalty lets brothers grow safely.', safeStats: { happiness: 12, smarts: 4 },
  },
  {
    id: 'sa180_gang_24', category: 'gangs', title: 'Scrapyard Hot Car Parts', emoji: '🔧', minAge: 17, maxAge: 65,
    description: 'Shady mechanic asks if you want cheap Polo headlights with wires hastily cut off.',
    riskyLabel: 'Buy & flip them for R900 profit 🔧', riskyLog: 'Tracking VIN sticker triggered a hawk-eyed SAPS inspection!', riskyMoney: 900, riskyCop: 50, riskyCopReason: 'Possession of suspected stolen car parts',
    safeLabel: 'Buy legit spare parts only 🧾', safeLog: 'Clean car, zero police stops.', safeStats: { smarts: 5 },
  },
  {
    id: 'sa180_gang_25', category: 'gangs', title: 'Pool Table Bet Blowup', emoji: '🎱', minAge: 15, maxAge: 75,
    description: 'Guy sinks the 8-ball illegally, refuses to pay the R200 bet, and grabs a pool cue!',
    riskyLabel: 'Flip the table & brawl 👊', riskyLog: 'Pool balls flew across the tavern!', riskyFight: { name: 'Tavern Hustler', role: 'Pool Shark', hp: 95, dmg: [11, 19], cash: 400 }, riskyCop: 50, riskyCopReason: 'Tavern pool table brawl',
    safeLabel: 'Leave R200 & protect your face 🚶', safeLog: 'Only fools take a cue stick to the head for R200.', safeMoney: -200, safeStats: { smarts: 6 },
  },
  {
    id: 'sa180_gang_26', category: 'gangs', title: 'Borrowed Jacket Surprise', emoji: '🧥', minAge: 14, maxAge: 60,
    description: 'Your friend left an expensive puffer jacket in your room — feels heavy with something hard in lining.',
    riskyLabel: 'Wear it out to flex anyway 😎', riskyLog: 'Metro stopped you outside Mall of Africa!', riskyStats: { looks: 5 }, riskyCop: 50, riskyCopReason: 'Caught wearing jacket with hidden weapon',
    safeLabel: 'Tell him come collect his own bag 📞', safeLog: 'Smart move keeping your name clean.', safeStats: { smarts: 6 },
  },
  {
    id: 'sa180_gang_27', category: 'gangs', title: 'Township Boxing Gym', emoji: '🥊', minAge: 13, maxAge: 75,
    description: 'Former gang hardman opened a free boxing gym to turn street energy into discipline.',
    riskyLabel: 'Pick fight with top boxer outside 😡', riskyLog: 'You got schooled fast and humiliated on camera!', riskyStats: { health: -18, happiness: -15 },
    safeLabel: 'Put gloves on & train clean 🥊', safeLog: 'Sweat poured, cardio surged, and street respect shot up!', safeStats: { health: 12, happiness: 10, looks: 4 }, safeStreet: 6,
  },
  {
    id: 'sa180_gang_28', category: 'gangs', title: 'Rival Kid Drops Wallet', emoji: '👛', minAge: 13, maxAge: 70,
    description: 'A rival gang kid drops a fat wallet with R1,000 while running past your gate.',
    riskyLabel: 'Keep the R1,000 & burn ID 💰', riskyLog: 'Free cash, though paranoia spiked whenever tinted cars passed!', riskyMoney: 1000, riskyCop: 50, riskyCopReason: 'Dispute over missing cash & ID',
    safeLabel: 'Send ID & wallet via neutral spaza 🤝', safeLog: 'They paused hostilities in shock at your honour.', safeStats: { happiness: 10, smarts: 5 },
  },
  {
    id: 'sa180_gang_29', category: 'gangs', title: 'Fake Detective Extortion', emoji: '🕵️', minAge: 18, maxAge: 75,
    description: 'Two guys without badges wave old IDs claiming "Give us R500 or we lock you up for gang ties."',
    riskyLabel: 'Fight both impostors 👊', riskyLog: 'Brawl broke out right next to the BP garage!', riskyFight: { name: 'Fake Detective', role: 'Street Scammer', hp: 105, dmg: [12, 20], cash: 850 }, riskyCop: 50, riskyCopReason: 'Petrol station brawl with extortionists',
    safeLabel: 'Walk inside bright garage & film 📹', safeLog: 'They jumped back into their car and sped off!', safeStats: { smarts: 10, happiness: 8 },
  },
  {
    id: 'sa180_gang_30', category: 'gangs', title: 'Turn State Witness Offer', emoji: '⚖️', minAge: 18, maxAge: 80,
    description: 'Prosecutors offer protection & clean slate if you testify about big syndicate bosses.',
    riskyLabel: 'Refuse & stay loyal to syndicate 🤐', riskyLog: 'Street cred hit roof, though heat followed everywhere.', riskyStreet: 15, riskyCop: 50, riskyCopReason: 'Contempt & gang syndicate investigation',
    safeLabel: 'Cooperate lawfully & relocate clean 🕊️', safeLog: 'Clean conscience and fresh start in Pretoria.', safeStats: { smarts: 8, happiness: 10 },
  },
];

// ------------------------------------------------------------------
// 35 SOUTH AFRICAN HARDSHIPS (All ages)
// ------------------------------------------------------------------
const HARDSHIP_SPECS: EventTemplateSpec[] = [
  {
    id: 'sa180_hard_1', category: 'hardship', title: 'Stage 6 — 10 Hours No Power!', emoji: '🕯️', minAge: 3, maxAge: 95,
    description: 'Eskom announced Stage 6 surprise maintenance: 10 straight hours dark, fridge thawing, phone at 3%!',
    riskyLabel: 'Eat sketchy thawed chicken 🍗', riskyLog: 'Ouch! Food poisoning knocked you sideways for days!', riskyStats: { health: -16, happiness: -12 },
    safeLabel: 'Buy R120 ice, candles & paraffin 🕯️', safeLog: 'Saved the groceries and roasted marshmallows by candlelight!', safeMoney: -120, safeStats: { happiness: 5, smarts: 3 },
  },
  {
    id: 'sa180_hard_2', category: 'hardship', title: '2 Days Zero Municipal Water!', emoji: '🚰', minAge: 4, maxAge: 95,
    description: 'Main pipe burst — taps have been spitting dry air for 48 hours! Water tanker is 1km away.',
    riskyLabel: 'Ignore queues & skip washing 😖', riskyLog: 'Felt gritty, dehydrated, and irritable all weekend.', riskyStats: { health: -8, happiness: -10, looks: -4 },
    safeLabel: 'Push 20L buckets to JoJo tanker 🪣', safeLog: 'Arms aching, yet clean drinking water & bath sorted!', safeStats: { health: 4, smarts: 4, happiness: 4 },
  },
  {
    id: 'sa180_hard_3', category: 'hardship', title: 'Mama Lost Her Job!', emoji: '💔', minAge: 6, maxAge: 40,
    description: 'Your mama came home crying — her company liquidated and Friday was her last shift.',
    riskyLabel: 'Panic & skip school/work 😢', riskyLog: 'Stress dragged your grades and mood down hard.', riskyStats: { happiness: -18, smarts: -4 },
    safeLabel: 'Help budget, hustle & cook together ❤️', safeLog: 'Your strength lifted mama’s tears and united the house!', safeMoney: -100, safeStats: { happiness: 4, smarts: 8 },
  },
  {
    id: 'sa180_hard_4', category: 'hardship', title: 'Shack Fire Emergency!', emoji: '🔥', minAge: 5, maxAge: 95,
    description: 'A paraffin stove two doors down tipped over — thick black smoke is rushing toward your roof!',
    riskyLabel: 'Run back inside for shoes/TV 🔥', riskyLog: 'Heavy smoke burned your lungs! Barely escaped alive!', riskyStats: { health: -28, happiness: -20 },
    safeLabel: 'Grab family & form sand bucket chain 🪣', safeLog: 'Community saved half the row together — everyone alive!', safeMoney: -250, safeStats: { health: -4, happiness: 4, smarts: 6 },
  },
  {
    id: 'sa180_hard_5', category: 'hardship', title: 'National Taxi Strike!', emoji: '🚶', minAge: 8, maxAge: 85,
    description: 'Barricades on the main road — zero taxis moving since 5am! You still have to get across town.',
    riskyLabel: 'Try catching risky lift at highway 🚗', riskyLog: 'Stones flew near the barricade — barely dodged broken glass!', riskyStats: { health: -10, happiness: -12 },
    safeLabel: 'Walk 8km early with neighbours 👟', safeLog: 'Blisters on heels, cardio at 100%, made it home safely!', safeStats: { health: 4, smarts: 4, happiness: -2 },
  },
  {
    id: 'sa180_hard_6', category: 'hardship', title: 'Crater Pothole Blowout', emoji: '🕳️', minAge: 18, maxAge: 90,
    description: 'Heavy Highveld storm flooded a road — a hidden pothole just blew your tyre AND bent a rim!',
    riskyLabel: 'Keep driving slowly on flat rim 💥', riskyLog: 'Sparked all the way home and wrecked the axle for R2,500!', riskyMoney: -2500, riskyStats: { happiness: -18 },
    safeLabel: 'Swap spare cleanly & pay R650 tyre 🔧', safeLog: 'Sorted in 40 minutes safely in reflective vest.', safeMoney: -650, safeStats: { smarts: 4, happiness: -4 },
  },
  {
    id: 'sa180_hard_7', category: 'hardship', title: 'NSFAS Allowance Delayed 3 Months', emoji: '📚', minAge: 18, maxAge: 32,
    description: 'Zero food allowance hit your account again while assignments are due this week.',
    riskyLabel: 'Borrow R600 from loan shark 🦈', riskyLog: 'Interest doubled next month — nightmare!', riskyMoney: -300, riskyStats: { happiness: -14 },
    safeLabel: 'Eat plain noodles & tutor first-years 🍜', safeLog: 'Made R450 tutoring and passed cleanly without debt!', safeMoney: 450, safeStats: { smarts: 8, happiness: 5 },
  },
  {
    id: 'sa180_hard_8', category: 'hardship', title: 'Prepaid Electricity Spike', emoji: '⚡', minAge: 16, maxAge: 95,
    description: 'Meter beeping red at 9pm on a freezing June night — R50 only buys 14 units now!',
    riskyLabel: 'Leave illegal bypass wire hooked 💀', riskyLog: 'Municipality inspector cut your pole box and slapped a R1,500 fine!', riskyMoney: -1500, riskyStats: { happiness: -15 },
    safeLabel: 'Load R200 token & wrap in blankets 🧣', safeLog: 'Slept warm sipping tea safely.', safeMoney: -200, safeStats: { health: 2, smarts: 3 },
  },
  {
    id: 'sa180_hard_9', category: 'hardship', title: 'Home Affairs 6-Hour Queue', emoji: '🪪', minAge: 16, maxAge: 95,
    description: '"System is offline!" announces the clerk at 1:30pm after you queued outside since 5am.',
    riskyLabel: 'Pay street line-jumper scammer R200 💸', riskyLog: 'Scammer vanished with your R200 down an alley!', riskyMoney: -200, riskyStats: { happiness: -14 },
    safeLabel: 'Book online bank branch slot 📅', safeLog: 'Walked in 20 minutes later next week with crisp new ID!', safeMoney: -140, safeStats: { smarts: 6, happiness: 8 },
  },
  {
    id: 'sa180_hard_10', category: 'hardship', title: 'Burst Roof in Hailstorm', emoji: '⛈️', minAge: 5, maxAge: 95,
    description: 'Golf-ball Pretoria hail cracked roof sheets and water pours onto your bed!',
    riskyLabel: 'Climb slippery zinc roof in storm ⚡', riskyLog: 'Slipped off ladder into mud — lucky nothing snapped!', riskyStats: { health: -16, happiness: -10 },
    safeLabel: 'Set basins & patch next morning 🪣', safeLog: 'Saved furniture with tarps and patched roof safely after storm.', safeMoney: -350, safeStats: { smarts: 4 },
  },
  {
    id: 'sa180_hard_11', category: 'hardship', title: 'Petrol Price Jumps R2.50/L', emoji: '⛽', minAge: 18, maxAge: 95,
    description: 'Wednesday midnight petrol hike hits hard — commuting costs jump overnight.',
    riskyLabel: 'Siphon fuel from neighbour yard ⛽', riskyLog: 'Motion camera flashed and neighbour chased you out!', riskyStats: { happiness: -12 }, riskyCop: 50, riskyCopReason: 'Attempted fuel theft',
    safeLabel: 'Start lift club & split petrol 🤝', safeLog: 'Split fuel 4 ways and actually saved R400 this month!', safeMoney: 250, safeStats: { smarts: 6, happiness: 6 },
  },
  {
    id: 'sa180_hard_12', category: 'hardship', title: 'Clinic Queue at 5am', emoji: '🏥', minAge: 5, maxAge: 95,
    description: 'High fever burning up — public clinic queue already wraps around the block in freezing mist.',
    riskyLabel: 'Go home untreated & try sleep 🤒', riskyLog: 'Flu turned into nasty bronchitis costing double later!', riskyStats: { health: -18, happiness: -12 },
    safeLabel: 'Pack flask, wait patiently & get meds 💊', safeLog: 'Long wait paid off — antibiotics cleared fever fast!', safeStats: { health: 14, happiness: 4 },
  },
  {
    id: 'sa180_hard_13', category: 'hardship', title: 'Flooded Crossing Bridge', emoji: '🌊', minAge: 10, maxAge: 90,
    description: 'After three days rain, the low-water bridge has brown rushing river spilling over it.',
    riskyLabel: 'Try crossing rushing brown water 🌊', riskyLog: 'Current swept you sideways into rocks — bruises everywhere!', riskyStats: { health: -22, happiness: -14 },
    safeLabel: 'Take long 40-minute high bridge detour 🌉', safeLog: 'Late home, completely alive and dry!', safeStats: { smarts: 6, health: 2 },
  },
  {
    id: 'sa180_hard_14', category: 'hardship', title: 'Rotten Milk at Spaza', emoji: '🥛', minAge: 6, maxAge: 90,
    description: 'Stage 6 broke the corner fridge — the 2L milk you bought smells tangy.',
    riskyLabel: 'Drink it anyway 🤢', riskyLog: 'Stomach cramps for 48 hours straight!', riskyStats: { health: -10, happiness: -8 },
    safeLabel: 'Swap politely with receipt 🔄', safeLog: 'Spaza uncle swapped for fresh amasi with a grin!', safeStats: { smarts: 3, happiness: 3 },
  },
  {
    id: 'sa180_hard_15', category: 'hardship', title: 'Cable Theft Killed Wi-Fi', emoji: '📶', minAge: 12, maxAge: 80,
    description: 'Fibre box down the street was vandalized — zero Wi-Fi for remote work or study for 5 days.',
    riskyLabel: 'Blow R400 streaming TikTok on data 📱', riskyLog: 'Data finished in 2 hours and left you stranded!', riskyMoney: -400, riskyStats: { happiness: -8 },
    safeLabel: 'Hit library free Wi-Fi & night bundles 📚', safeLog: 'Crushed deadlines at municipal library and saved cash!', safeMoney: -50, safeStats: { smarts: 8, happiness: 4 },
  },
  {
    id: 'sa180_hard_16', category: 'hardship', title: 'Broken Burglar Bar', emoji: '🔧', minAge: 16, maxAge: 95,
    description: 'Front kitchen window latch snapped and rusted hinge hangs open at dusk.',
    riskyLabel: 'Leave it till next payday 😴', riskyLog: 'Sneaky thief fished your toaster and backpack out at 3am!', riskyMoney: -700, riskyStats: { happiness: -14 },
    safeLabel: 'Buy R180 padlock & weld latch immediately 🔒', safeLog: 'House tight as a vault tonight.', safeMoney: -180, safeStats: { smarts: 5, happiness: 4 },
  },
  {
    id: 'sa180_hard_17', category: 'hardship', title: 'Winter Frost Bite Morning', emoji: '🥶', minAge: 5, maxAge: 95,
    description: '2°C frost covers every lawn and your hot water geyser element just blew out!',
    riskyLabel: 'Use rusty exposed kettle coil inside room ⚡', riskyLog: 'Short circuit tripped main breaker and shocked your hand!', riskyStats: { health: -12, happiness: -10 },
    safeLabel: 'Boil water on stove & bucket bath safely 🪣', safeLog: 'Classic Mzansi winter survival — warm and steady!', safeMoney: -150, safeStats: { health: 4, smarts: 4 },
  },
  {
    id: 'sa180_hard_18', category: 'hardship', title: 'Rats Chewed School/Work Bag', emoji: '🐀', minAge: 6, maxAge: 85,
    description: 'You left chips crumbs in your bag overnight and woke up to a hole straight through it!',
    riskyLabel: 'Leave crumbs & blame siblings 😤', riskyLog: 'Whole cupboard got raided next night!', riskyStats: { happiness: -8 },
    safeLabel: 'Sew patch, clean kitchen & store snacks airtight 🪡', safeLog: 'Bag fixed neatly and pests disappeared.', safeMoney: -40, safeStats: { smarts: 5 },
  },
  {
    id: 'sa180_hard_19', category: 'hardship', title: 'Black Tax Pressure', emoji: '💸', minAge: 18, maxAge: 85,
    description: 'Three uncles and a cousin call on payday asking for R1,500 "urgent funeral/transport help".',
    riskyLabel: 'Empty entire bank account for everyone 😭', riskyLog: 'You sat eating dry bread till the 25th while nobody checked on you!', riskyMoney: -1500, riskyStats: { happiness: -14 },
    safeLabel: 'Send what fits budget (R400) & hold firm 💳', safeLog: 'Helped family honourably without starving yourself!', safeMoney: -400, safeStats: { smarts: 8, happiness: 4 },
  },
  {
    id: 'sa180_hard_20', category: 'hardship', title: 'Train Delayed 2 Hours', emoji: '🚆', minAge: 15, maxAge: 80,
    description: 'PRASA Metrorail overhead wires snapped — hundreds stranded on the platform.',
    riskyLabel: 'Climb across tracks to shortcut fence ⚠️', riskyLog: 'Security tackled you at fence and tore your trousers!', riskyStats: { health: -10, happiness: -12 },
    safeLabel: 'Share taxi fare with 4 commuters 🚕', safeLog: 'Safe ride home + made a cool work contact on the trip!', safeMoney: -45, safeStats: { smarts: 4, happiness: 5 },
  },
  {
    id: 'sa180_hard_21', category: 'hardship', title: 'Food Inflation Shock', emoji: '🛒', minAge: 16, maxAge: 95,
    description: 'Cooking oil, maize meal, and chicken just jumped again — trolley holds half as much for R600!',
    riskyLabel: 'Buy takeaways instead every night 🍔', riskyLog: 'Burned R1,200 in ten days on fast food!', riskyMoney: -1200, riskyStats: { health: -6 },
    safeLabel: 'Meal-prep bulk rice, beans & spinach 🍲', safeLog: 'Fed the whole month healthy under budget!', safeMoney: -350, safeStats: { health: 6, smarts: 6 },
  },
  {
    id: 'sa180_hard_22', category: 'hardship', title: 'Missed Last Taxi at Dusk', emoji: '🌆', minAge: 14, maxAge: 85,
    description: 'Stayed late helping out and the last rank taxi pulled away — dark streets 4km home.',
    riskyLabel: 'Walk alone through unlit shortcut park 🌑', riskyLog: 'Tripped in open manhole ditch in pitch dark!', riskyStats: { health: -15, happiness: -12 },
    safeLabel: 'Wait under bright garage light for Uber/lift 💡', safeLog: 'Spent R80 on safe ride straight to your gate.', safeMoney: -80, safeStats: { smarts: 6, health: 2 },
  },
  {
    id: 'sa180_hard_23', category: 'hardship', title: 'Stranded in Rain Without Umbrella', emoji: '🌧️', minAge: 5, maxAge: 95,
    description: 'Sudden thunderclap dumps freezing rain while you’re caught miles from cover.',
    riskyLabel: 'Stand under tall lone gum tree ⚡', riskyLog: 'Lightning struck a pole 30m away — ears rang for hours!', riskyStats: { health: -10, happiness: -10 },
    safeLabel: 'Duck into spaza awning till storm clears 🏪', safeLog: 'Sipped warm tea watching lightning safely.', safeMoney: -25, safeStats: { smarts: 4, happiness: 3 },
  },
  {
    id: 'sa180_hard_24', category: 'hardship', title: 'Overdue School Shoes', emoji: '👞', minAge: 7, maxAge: 18,
    description: 'Your sole flapped wide open like a crocodile mouth walking into Monday assembly.',
    riskyLabel: 'Skip school hiding at home 😢', riskyLog: 'Missed science practical and caught detention!', riskyStats: { smarts: -6, happiness: -10 },
    safeLabel: 'Clean with polish & glue neatly Till Friday 👞', safeLog: 'Teacher admired your pride and hooked you up via uniform drive!', safeStats: { happiness: 8, smarts: 4 },
  },
  {
    id: 'sa180_hard_25', category: 'hardship', title: 'Bank Phishing SMS', emoji: '📲', minAge: 16, maxAge: 95,
    description: '"Capitec/FNB Alert: Click link immediately or your card freezes in 1 hour!"',
    riskyLabel: 'Enter PIN & OTP on weird link 😱', riskyLog: 'Fraudsters drained R1,500 in 40 seconds flat!', riskyMoney: -1500, riskyStats: { happiness: -20 },
    safeLabel: 'Delete SMS & check official banking app 🔐', safeLog: 'Zero fraud! Even warned Gogo not to tap those links.', safeStats: { smarts: 8, happiness: 6 },
  },
  {
    id: 'sa180_hard_26', category: 'hardship', title: 'No Electricity During Heatwave', emoji: '🥵', minAge: 5, maxAge: 95,
    description: '37°C heatwave and load shedding killed every fan — bedroom feels like an oven!',
    riskyLabel: 'Go swim in murky quarry dam 🏊', riskyLog: 'Sharp rocks and dirty water gave you a bad ear infection!', riskyStats: { health: -14, happiness: -8 },
    safeLabel: 'Wet cold towel on neck & shade garden 🌳', safeLog: 'Cooled down naturally sipping ice water.', safeStats: { health: 4, happiness: 5 },
  },
  {
    id: 'sa180_hard_27', category: 'hardship', title: 'Landlord Threatens Lockout', emoji: '🚪', minAge: 18, maxAge: 85,
    description: 'Rent is 4 days late after surprise expenses and landlord threatens padlocking your room.',
    riskyLabel: 'Change lock yourself & argue loud 🤬', riskyLog: 'Police dispute cost legal stress and eviction notice!', riskyMoney: -900, riskyStats: { happiness: -18 },
    safeLabel: 'Pay R600 partial + sign clear date 🤝', safeLog: 'Landlord appreciated honesty and gave full 2-week grace!', safeMoney: -600, safeStats: { smarts: 6, happiness: 4 },
  },
  {
    id: 'sa180_hard_28', category: 'hardship', title: 'Gas Bottle Ran Dry Mid-Supper', emoji: '🍳', minAge: 14, maxAge: 95,
    description: 'Power is out AND the 9kg Cadac gas cylinder just hissed empty with half-cooked stew!',
    riskyLabel: 'Burn plastic indoors to heat pot 💨', riskyLog: 'Toxic fumes filled the kitchen — coughing all night!', riskyStats: { health: -15, happiness: -10 },
    safeLabel: 'Quick wood fire outside in tin imbawula 🔥', safeLog: 'Best smoky township stew ever!', safeMoney: -80, safeStats: { happiness: 10, health: 2 },
  },
  {
    id: 'sa180_hard_29', category: 'hardship', title: 'Phone Screen Shattered', emoji: '📱', minAge: 12, maxAge: 85,
    description: 'Phone slipped straight onto concrete — black ink bleeding across half the touchscreen.',
    riskyLabel: 'Throw phone away & buy R3,500 credit 💳', riskyLog: 'Locked into painful high-interest store contract!', riskyMoney: -1200, riskyStats: { happiness: -6 },
    safeLabel: 'Repair glass at CBD kiosk for R350 🔧', safeLog: 'Good as new in 45 minutes — saved thousands!', safeMoney: -350, safeStats: { smarts: 6, happiness: 6 },
  },
  {
    id: 'sa180_hard_30', category: 'hardship', title: 'Broken Tooth Agony', emoji: '🦷', minAge: 8, maxAge: 95,
    description: 'Throbbing molar keeps you awake gripping your cheek in pain at 2am.',
    riskyLabel: 'Try pulling it with pliers at home 😱', riskyLog: 'Bad infection swelled your whole jaw — hospital emergency!', riskyMoney: -700, riskyStats: { health: -20, happiness: -18 },
    safeLabel: 'Book dentist extraction for R450 🦷', safeLog: 'Pain vanished cleanly in 20 minutes!', safeMoney: -450, safeStats: { health: 10, happiness: 8 },
  },
  {
    id: 'sa180_hard_31', category: 'hardship', title: 'Unpaid Internship Trap', emoji: '💼', minAge: 18, maxAge: 40,
    description: 'Company offers "6 months exposure, zero transport stipend" with 9-to-5 hours.',
    riskyLabel: 'Burn all savings commuting broke 😭', riskyLog: 'Zero hiring at the end — left exhausted and broke!', riskyMoney: -900, riskyStats: { happiness: -14 },
    safeLabel: 'Negotiate remote + weekend freelance 💰', safeLog: 'Built portfolio AND earned R1,400 side cash!', safeMoney: 1400, safeStats: { smarts: 8, happiness: 8 },
  },
  {
    id: 'sa180_hard_32', category: 'hardship', title: 'Flooded Storm Drain', emoji: '🌧️', minAge: 10, maxAge: 95,
    description: 'Blocked street drain backed dirty water straight onto your veranda.',
    riskyLabel: 'Splash through barefoot & ignore 🦶', riskyLog: 'Stepped on hidden glass shard under murky water!', riskyStats: { health: -14, happiness: -10 },
    safeLabel: 'Clear trash & dig side trench with spade 🧹', safeLog: 'Water drained clear in 15 minutes — neighbours cheered!', safeStats: { health: 4, happiness: 8, smarts: 4 },
  },
  {
    id: 'sa180_hard_33', category: 'hardship', title: 'Missed Exam Bus', emoji: '🚌', minAge: 13, maxAge: 28,
    description: 'Alarm didn’t ring during load shedding — your morning exam starts in 35 minutes!',
    riskyLabel: 'Stay under blanket & accept zero 😢', riskyLog: 'Zero tanked your term average badly!', riskyStats: { smarts: -8, happiness: -16 },
    safeLabel: 'Sprint & hail fast meter taxi (-R90) 🚕', safeLog: 'Made it into hall with 2 minutes left and aced it!', safeMoney: -90, safeStats: { smarts: 6, happiness: 10 },
  },
  {
    id: 'sa180_hard_34', category: 'hardship', title: 'Stokvel Treasurer Vanished', emoji: '😱', minAge: 20, maxAge: 90,
    description: 'December groceries stokvel WhatsApp group just changed to "Only admins can send messages"!',
    riskyLabel: 'Threaten her auntie in traffic 🤬', riskyLog: 'Made a scene on TikTok with zero money recovered.', riskyStats: { happiness: -16 },
    safeLabel: 'Gather receipts & open SAPS case together ⚖️', safeLog: 'Group pressure forced half the payout back before Christmas!', safeMoney: 600, safeStats: { smarts: 6, happiness: 6 },
  },
  {
    id: 'sa180_hard_35', category: 'hardship', title: 'Winter Blanket Drive', emoji: '🧶', minAge: 10, maxAge: 95,
    description: 'Community hall collects spare blankets for elderly pensioners during cold snap.',
    riskyLabel: 'Hoard broken junk & ignore 😒', riskyLog: 'Cold heart makes cold nights feel longer.', riskyStats: { happiness: -3 },
    safeLabel: 'Donate R100 / warm jersey ❤️', safeLog: 'Warm smiles lit up the whole hall — pure ubuntu!', safeMoney: -100, safeStats: { happiness: 14, smarts: 3 },
  },
];

// ------------------------------------------------------------------
// 30 FIGHT INTERACTIONS (School, Taxi, Shebeen, Soccer, Relationship)
// ------------------------------------------------------------------
const FIGHT_SPECS: EventTemplateSpec[] = [
  {
    id: 'sa180_fight_1', category: 'fights', title: 'Tuckshop Queue Shove', emoji: '🥪', minAge: 7, maxAge: 18,
    description: 'Older kid barges right in front of you in the vetkoek queue and knocks your change into dirt!',
    riskyLabel: 'Throw hands immediately! 👊', riskyLog: 'Full break-time brawl circled by cheering students!', riskyFight: { name: 'Queue Jumper', role: 'School Bully', hp: 70, dmg: [7, 13], cash: 60 }, riskyCop: 15,
    safeLabel: 'Grab your coin & roast his bad manners 😂', safeLog: 'Entire queue burst out laughing at him — won without a scratch!', safeStats: { happiness: 8, smarts: 4 },
  },
  {
    id: 'sa180_fight_2', category: 'fights', title: 'Taxi Backseat Elbow War', emoji: '🚐', minAge: 14, maxAge: 75,
    description: 'Passenger next to you keeps jabbing his elbow into your ribs and curses when you say excuse me.',
    riskyLabel: 'Throw an elbow back & square up 🥊', riskyLog: 'Driver stopped mid-road while you two swung punches on the verge!', riskyFight: { name: 'Taxi Bully', role: 'Aggressive Commuter', hp: 90, dmg: [10, 17], cash: 250 }, riskyCop: 50, riskyCopReason: 'Roadside brawl halting taxi traffic',
    safeLabel: 'Swap seats at next stop calmly 🧘', safeLog: 'Saved your energy for things that actually pay you.', safeStats: { smarts: 5, health: 2 },
  },
  {
    id: 'sa180_fight_3', category: 'fights', title: 'Shebeen Spilled Beer!', emoji: '🍺', minAge: 18, maxAge: 75,
    description: 'Drunk dude stumbles into your table splashing Quart Black Label over your clean white sneakers!',
    riskyLabel: 'Swing first over the sneakers 👊', riskyLog: 'Chairs flipped everywhere inside the shebeen!', riskyFight: { name: 'Tavern Heavyweight', role: 'Drunk Brawler', hp: 100, dmg: [12, 20], cash: 450 }, riskyCop: 50, riskyCopReason: 'Shebeen fight over spilled beer',
    safeLabel: 'Make him buy you R100 wipe + next drink 🤝', safeLog: 'He apologized, cleaned your kicks, and bought a round!', safeMoney: 80, safeStats: { happiness: 8, smarts: 5 },
  },
  {
    id: 'sa180_fight_4', category: 'fights', title: 'Sunday Soccer Two-Foot Tackle', emoji: '⚽', minAge: 10, maxAge: 55,
    description: 'Rival defender hacks your ankles from behind inside the box — and laughs in your face!',
    riskyLabel: 'Drop shoulder & tackle him back 🤼', riskyLog: 'Both teams stormed midfield throwing kicks and punches!', riskyFight: { name: 'Sunday Defender', role: 'Dirty Player', hp: 85, dmg: [9, 16], cash: 180 }, riskyCop: 25,
    safeLabel: 'Calmly bury the penalty top-corner ⚽', safeLog: 'Goal + celebratory dance shut him up for good!', safeStats: { happiness: 14, smarts: 4, health: 2 },
  },
  {
    id: 'sa180_fight_5', category: 'fights', title: 'Jealous Ex Outside Mall', emoji: '💔', minAge: 16, maxAge: 65,
    description: 'Your partner’s loud ex runs up screaming disrespect outside the food court.',
    riskyLabel: 'Step up & throw hands! 👊', riskyLog: 'Mall security blew whistles while TikTokers filmed everything!', riskyFight: { name: 'Loud Ex', role: 'Jealous Rival', hp: 90, dmg: [10, 17], cash: 300 }, riskyCop: 50, riskyCopReason: 'Food court assault',
    safeLabel: 'Hold bae’s hand & walk straight past 😎', safeLog: 'They looked crazy screaming at thin air!', safeStats: { happiness: 12, smarts: 6 },
  },
  {
    id: 'sa180_fight_6', category: 'fights', title: 'Classroom Desk Theft', emoji: '🪑', minAge: 8, maxAge: 18,
    description: 'Class clown hides your chair before teacher walks in so you fall flat on the tiles.',
    riskyLabel: 'Jump up & slap him silly ✋', riskyLog: 'Teacher sent both of you straight to Principal office!', riskyFight: { name: 'Class Clown', role: 'School Pest', hp: 65, dmg: [6, 12], cash: 50 },
    safeLabel: 'Laugh it off & take his clean chair instead 😄', safeLog: 'Zero detention, smooth recovery!', safeStats: { happiness: 6, smarts: 4 },
  },
  {
    id: 'sa180_fight_7', category: 'fights', title: 'Taxi Rank Guard Dispute', emoji: '🚐', minAge: 17, maxAge: 70,
    description: 'Rank queue marshal accuses you of sneaking past the front row.',
    riskyLabel: 'Shove marshal chest-to-chest 😡', riskyLog: 'Three marshals surrounded you fast!', riskyFight: { name: 'Rank Marshal', role: 'Taxi Rank Tough', hp: 105, dmg: [12, 20], cash: 400 }, riskyCop: 50, riskyCopReason: 'Fight at taxi rank',
    safeLabel: 'Step back two places & avoid drama 🙏', safeLog: 'Boarded next taxi 3 minutes later unscathed.', safeStats: { smarts: 5 },
  },
  {
    id: 'sa180_fight_8', category: 'fights', title: 'Gym Squat Rack Hogger', emoji: '🏋️', minAge: 16, maxAge: 65,
    description: 'Muscle guy takes your towel off the bench you’ve been resting 30 seconds between sets.',
    riskyLabel: 'Drop dumbbells & square up 🥊', riskyLog: 'Virgin Active trainers sprinted across the floor to break it up!', riskyFight: { name: 'Roid Lifter', role: 'Gym Bro', hp: 110, dmg: [13, 21], cash: 500 }, riskyCop: 50, riskyCopReason: 'Gym floor assault',
    safeLabel: 'Ask politely to work in alternate sets 🤝', safeLog: 'Turned out cool — he spotted your heaviest PR!', safeStats: { health: 6, happiness: 6 },
  },
  {
    id: 'sa180_fight_9', category: 'fights', title: 'Braai Tongs Argument', emoji: '🥩', minAge: 18, maxAge: 80,
    description: 'Drunk uncle/friend snatches your half-cooked chops and insults your braai skills.',
    riskyLabel: 'Swing right next to hot coals 🔥', riskyLog: 'Smoke, flying boerewors, and bruised knuckles!', riskyFight: { name: 'Loud Uncle', role: 'Braai Critic', hp: 85, dmg: [9, 16], cash: 200 }, riskyCop: 25,
    safeLabel: 'Hand him tongs: "Cook then, chef!" 😂', safeLog: 'Everyone laughed as he burnt his own boerie!', safeStats: { happiness: 10 },
  },
  {
    id: 'sa180_fight_10', category: 'fights', title: 'School Bus Window Punch', emoji: '🚌', minAge: 9, maxAge: 18,
    description: 'Kid sitting behind you keeps flicking paper balls at your ears on the school bus.',
    riskyLabel: 'Climb over seat swinging 👊', riskyLog: 'Bus driver pulled over and called both parents!', riskyFight: { name: 'Bus Pest', role: 'School Rival', hp: 65, dmg: [6, 11], cash: 40 },
    safeLabel: 'Put earphones in & move front seat 🎧', safeLog: 'Peaceful ride all the way home.', safeStats: { smarts: 4, happiness: 4 },
  },
  {
    id: 'sa180_fight_11', category: 'fights', title: 'Traffic Light Squeegee Argument', emoji: '🚦', minAge: 18, maxAge: 80,
    description: 'Window washer scratches your bonnet yelling for R20 after you waved no.',
    riskyLabel: 'Jump out car swinging 😡', riskyLog: 'Intersection mayhem while commuters honked nonstop!', riskyFight: { name: 'Street Hustler', role: 'Corner Tough', hp: 90, dmg: [10, 17], cash: 200 }, riskyCop: 50, riskyCopReason: 'Intersection road rage fight',
    safeLabel: 'Keep windows up & drive on green 🚗', safeLog: 'Zero injuries, drove away cleanly.', safeStats: { smarts: 6 },
  },
  {
    id: 'sa180_fight_12', category: 'fights', title: 'Relationship DM Screenshot Fight', emoji: '📱', minAge: 15, maxAge: 60,
    description: 'Someone’s new partner confronts you outside work claiming you liked old photos!',
    riskyLabel: 'Throw hands right at entrance 🥊', riskyLog: 'Security filmed the mess and HR wrote you up!', riskyFight: { name: 'Jealous Partner', role: 'Angry Confrontation', hp: 85, dmg: [10, 17], cash: 300 }, riskyCop: 50, riskyCopReason: 'Workplace entrance fight',
    safeLabel: 'Laugh & show you’re blocked anyway 😂', safeLog: 'They walked off red-faced in embarrassment.', safeStats: { smarts: 6, happiness: 6 },
  },
  {
    id: 'sa180_fight_13', category: 'fights', title: 'Netball / Athletics Field Push', emoji: '🏃', minAge: 9, maxAge: 25,
    description: 'Rival school captain trips you after losing the 400m sprint.',
    riskyLabel: 'Tackle them onto grass 🤼', riskyLog: 'Coaches blew whistles and both teams scuffled!', riskyFight: { name: 'Rival Captain', role: 'Sports Opponent', hp: 80, dmg: [8, 15], cash: 100 },
    safeLabel: 'Point at the scoreboard & smile 🏆', safeLog: 'Gold medal hung heavy around your neck!', safeStats: { happiness: 14, health: 4 },
  },
  {
    id: 'sa180_fight_14', category: 'fights', title: 'Parking Bay Stealer', emoji: '🅿️', minAge: 18, maxAge: 85,
    description: 'You waited 5 minutes with indicator on at Menlyn — big SUV zips nose-first into your bay!',
    riskyLabel: 'Block bumper & bang on window 👊', riskyLog: 'Driver stepped out ready to fight!', riskyFight: { name: 'SUV Driver', role: 'Road Rage Bully', hp: 100, dmg: [11, 19], cash: 750 }, riskyCop: 50, riskyCopReason: 'Mall parking lot fight',
    safeLabel: 'Snap horn once & take rooftop bay 🚗', safeLog: 'Zero scratches on your car and smooth shopping!', safeStats: { smarts: 5, happiness: 3 },
  },
  {
    id: 'sa180_fight_15', category: 'fights', title: 'Kota Shop Sauce Spill', emoji: '🥪', minAge: 13, maxAge: 70,
    description: 'Loud guy knocks your fresh R55 full-house kota onto the pavement and steps on it!',
    riskyLabel: 'Demand war for that kota! 👊', riskyLog: 'Nobody messes with a hungry person’s kota without fists flying!', riskyFight: { name: 'Kota Destroyer', role: 'Careless Loudmouth', hp: 90, dmg: [10, 18], cash: 250 }, riskyCop: 50, riskyCopReason: 'Kota shop street fight',
    safeLabel: 'Get him to pay R60 replacement cleanly 🤝', safeLog: 'Got a fresh hot kota without scraping your knuckles!', safeMoney: 5, safeStats: { happiness: 8 },
  },
  {
    id: 'sa180_fight_16', category: 'fights', title: 'Club Dance Floor Bump', emoji: '🪩', minAge: 18, maxAge: 65,
    description: 'Packed DJ booth area — guy accuses you of stepping on his Jordans and shoves your neck.',
    riskyLabel: 'Hook him cleanly right there 🥊', riskyLog: 'Flashlights, bouncers, and SAPS outside club doors!', riskyFight: { name: 'VIP Dancer', role: 'Club Brawler', hp: 95, dmg: [11, 19], cash: 500 }, riskyCop: 50, riskyCopReason: 'Nightclub brawl',
    safeLabel: 'Dap him up: "My bad grootman" ✌️', safeLog: 'Tension melted in 2 seconds — kept dancing till 3am!', safeStats: { happiness: 10, smarts: 5 },
  },
  {
    id: 'sa180_fight_17', category: 'fights', title: 'High School Bag Check Trap', emoji: '🎒', minAge: 13, maxAge: 18,
    description: 'Two guys try tipping your school backpack upside down in front of your crush.',
    riskyLabel: 'Swing hard on the leader! 👊', riskyLog: 'You stunned him and earned fierce school cred!', riskyFight: { name: 'Hallway Bully', role: 'Senior Tormentor', hp: 80, dmg: [8, 15], cash: 120 },
    safeLabel: 'Zip bag tight & step past with teacher 👀', safeLog: 'Teacher caught them red-handed and gave THEM detention!', safeStats: { smarts: 6, happiness: 8 },
  },
  {
    id: 'sa180_fight_18', category: 'fights', title: 'Poolside Towel Dispute', emoji: '🏊', minAge: 14, maxAge: 75,
    description: 'Family took your neat poolside lounger and kicked your flip-flops into the bushes.',
    riskyLabel: 'Start shouting & shoving 😡', riskyLog: 'Lifeguard banned you for the weekend!', riskyStats: { happiness: -12 },
    safeLabel: 'Grab security calmly & get VIP seats 🛟', safeLog: 'Manager upgraded you to shaded deck!', safeStats: { happiness: 10, smarts: 4 },
  },
  {
    id: 'sa180_fight_19', category: 'fights', title: 'Five-a-Side Keeper Foul', emoji: '🥅', minAge: 14, maxAge: 65,
    description: 'Opposing goalkeeper slides knee-first into your ribs after you chipped him.',
    riskyLabel: 'Throw fists inside the cage 🥊', riskyLog: 'Cage walls echoed as punches landed!', riskyFight: { name: 'Mad Keeper', role: '5-a-Side Rival', hp: 95, dmg: [11, 18], cash: 300 }, riskyCop: 40, riskyCopReason: 'Five-a-side pitch fight',
    safeLabel: 'Shake off wind & nutmeg him next play 😎', safeLog: 'Crowd went wild at the skill move!', safeStats: { happiness: 12, health: 4 },
  },
  {
    id: 'sa180_fight_20', category: 'fights', title: 'Taxi Music Volume War', emoji: '🔊', minAge: 15, maxAge: 75,
    description: 'Dude blares distorted bass on a blown phone speaker 2cm from your ear at 6am.',
    riskyLabel: 'Smack phone out of his hand 📱', riskyLog: 'Phone cracked and fists flew down Pretoria West!', riskyFight: { name: 'Noisy Passenger', role: 'Speaker Guy', hp: 85, dmg: [9, 17], cash: 250 }, riskyCop: 50, riskyCopReason: 'Fight inside commuter taxi',
    safeLabel: 'Pop earphones on & chill 🎧', safeLog: 'Zero blood pressure spike at 6am.', safeStats: { smarts: 4 },
  },
  {
    id: 'sa180_fight_21', category: 'fights', title: 'Barbershop Chair Queue', emoji: '💈', minAge: 12, maxAge: 75,
    description: 'Local influencer tries skipping a 5-person barbershop queue shouting "Don’t you know me?"',
    riskyLabel: 'Push him back outside door 👊', riskyLog: 'Scuffle outside clipper shop!', riskyFight: { name: 'Cocky Influencer', role: 'Queue Jumper', hp: 80, dmg: [8, 15], cash: 400 }, riskyCop: 30,
    safeLabel: 'Tell barber quietly — whole shop backs you 💈', safeLog: 'Barber made him wait last AND gave you a crispy free line-up!', safeStats: { looks: 6, happiness: 8 },
  },
  {
    id: 'sa180_fight_22', category: 'fights', title: 'Shebeen Jukebox Hijack', emoji: '🎶', minAge: 18, maxAge: 75,
    description: 'You paid R20 to queue your favourite track — guy hits skip laughing in your face.',
    riskyLabel: 'Step up for your R20 song! 👊', riskyLog: 'Heavy tavern punches traded near the pool table!', riskyFight: { name: 'DJ Hijacker', role: 'Drunk Local', hp: 95, dmg: [11, 18], cash: 350 }, riskyCop: 50, riskyCopReason: 'Shebeen jukebox fight',
    safeLabel: 'Take control of aux smoothly later 🎵', safeLog: 'Whole room danced to your set without bruises.', safeStats: { happiness: 10 },
  },
  {
    id: 'sa180_fight_23', category: 'fights', title: 'Neighbours Dog Fence Argument', emoji: '🐕', minAge: 18, maxAge: 85,
    description: 'Neighbour lets his fierce dog tear down half the vibacrete panel into your yard.',
    riskyLabel: 'Hop wall swinging wooden pole 🤬', riskyLog: 'Full driveway brawl before SAPS pulled up!', riskyFight: { name: 'Stubborn Neighbour', role: 'Angry Homeowner', hp: 95, dmg: [10, 18], cash: 400 }, riskyCop: 50, riskyCopReason: 'Neighbour driveway assault',
    safeLabel: 'Film gap & get him to pay R400 repair 📸', safeLog: 'He fixed the wall Saturday morning peacefully.', safeStats: { smarts: 6, happiness: 5 },
  },
  {
    id: 'sa180_fight_24', category: 'fights', title: 'Cricket Practice Ball Hit', emoji: '🏏', minAge: 10, maxAge: 45,
    description: 'Fast bowler beams a deliberate bouncer straight at your helmet and mouths off!',
    riskyLabel: 'Charge down pitch with bat 🏏', riskyLog: 'Umpires suspended both sides after heated pitch clash!', riskyFight: { name: 'Fast Bowler', role: 'Mouthy Pace Bowler', hp: 85, dmg: [9, 17], cash: 150 },
    safeLabel: 'Hook the next ball for six over cows! 🏏', safeLog: 'Best comeback in cricket history — stadium cheered!', safeStats: { happiness: 14, health: 4 },
  },
  {
    id: 'sa180_fight_25', category: 'fights', title: 'ATM Shoulder-Surfer', emoji: '🏧', minAge: 16, maxAge: 85,
    description: 'Sketchy guy stands inches behind your shoulder staring at the ATM keypad.',
    riskyLabel: 'Spin around throwing elbow! 👊', riskyLog: 'He swung back before sprinting down the alley!', riskyFight: { name: 'ATM Creep', role: 'Card Skimmer', hp: 85, dmg: [10, 18], cash: 300 }, riskyCop: 50, riskyCopReason: 'Fight at shopping centre ATM',
    safeLabel: 'Cancel card cleanly & use inside mall ATM 🔒', safeLog: 'PIN & cash 100% untouched.', safeStats: { smarts: 8, happiness: 4 },
  },
  {
    id: 'sa180_fight_26', category: 'fights', title: 'Love Rival at Birthday Party', emoji: '🎂', minAge: 16, maxAge: 65,
    description: 'Some guy keeps whispering in your partner’s ear at a crowded backyard party.',
    riskyLabel: 'Grab him by collar outside 🥊', riskyLog: 'Party lights turned into fistfight chaos!', riskyFight: { name: 'Party Flirt', role: 'Romantic Rival', hp: 90, dmg: [10, 18], cash: 350 }, riskyCop: 50, riskyCopReason: 'Backyard party fistfight',
    safeLabel: 'Pull bae onto dance floor smiling 💃', safeLog: 'Sent him walking home alone in seconds.', safeStats: { happiness: 12, looks: 3 },
  },
  {
    id: 'sa180_fight_27', category: 'fights', title: 'Stokvel Hall Seat Fight', emoji: '🪑', minAge: 20, maxAge: 90,
    description: 'Someone kicks your granny’s/auntie’s reserved chair aside at the community hall.',
    riskyLabel: 'Throw hands for disrespect 👊', riskyLog: 'Folding chairs flew everywhere!', riskyFight: { name: 'Rude Attendee', role: 'Disrespectful Guest', hp: 90, dmg: [10, 17], cash: 250 }, riskyCop: 45, riskyCopReason: 'Community hall scuffle',
    safeLabel: 'Firmly escort them off the chair politely 🛡️', safeLog: 'Elders beamed with pride at your firm respect.', safeStats: { happiness: 10, smarts: 5 },
  },
  {
    id: 'sa180_fight_28', category: 'fights', title: 'Pavement Cyclist Collision', emoji: '🚲', minAge: 12, maxAge: 80,
    description: 'Food delivery scooter mounts pavement, knocks your parcels down, and curses you.',
    riskyLabel: 'Kick his bike over & fight 🤬', riskyLog: 'Mall guards rushed in and called Metro police!', riskyFight: { name: 'Angry Rider', role: 'Delivery Rider', hp: 90, dmg: [10, 17], cash: 300 }, riskyCop: 50, riskyCopReason: 'Pavement fight with delivery rider',
    safeLabel: 'Check both okay & pick up parcels 🙏', safeLog: 'He apologized sweating and gave you a free soda!', safeStats: { happiness: 6, smarts: 4 },
  },
  {
    id: 'sa180_fight_29', category: 'fights', title: 'Boxing Bag Showoff Challenge', emoji: '🥊', minAge: 14, maxAge: 70,
    description: 'Guys at an arcade wager R200 that nobody can beat their 880 score or handle a spar.',
    riskyLabel: 'Step into bare-knuckle body-shot spar 🥊', riskyLog: 'Tough spar drew a loud crowd!', riskyFight: { name: 'Arcade Champ', role: 'Street Striker', hp: 95, dmg: [11, 18], cash: 400 },
    safeLabel: 'Punch machine cleanly & win R200 💰', safeLog: '910 on the sensor!! Walked away R200 richer!', safeMoney: 200, safeStats: { happiness: 12, health: 2 },
  },
  {
    id: 'sa180_fight_30', category: 'fights', title: 'Late Night Garage Queue', emoji: '🌭', minAge: 16, maxAge: 80,
    description: '2am Engen pie queue — tipsy guy pushes everyone shouting "I’m starving first!"',
    riskyLabel: 'Throw hands under fluorescent lights 👊', riskyLog: 'Garaged fight caught clear on 8 HD cameras!', riskyFight: { name: '2am Pie Bully', role: 'Drunk Night Owl', hp: 90, dmg: [10, 17], cash: 350 }, riskyCop: 50, riskyCopReason: 'Petrol station 2am fight',
    safeLabel: 'Let cashier ban him & eat hot pie 🥧', safeLog: 'Hot steak pie tasted sweeter watching him kicked out.', safeMoney: -45, safeStats: { happiness: 8 },
  },
];

// ------------------------------------------------------------------
// 30 AGE-SPECIFIC ROBBERIES EVERY AGE (Age 5, 10, 15, 25, 60+)
// ------------------------------------------------------------------
const ROBBERY_AGE_SPECS: EventTemplateSpec[] = [
  // Age 5-9 (6 events)
  {
    id: 'sa180_rob_5_1', category: 'robbery_age', title: 'Age 5 Lunchbox Snatch!', emoji: '🥪', minAge: 4, maxAge: 9,
    description: 'Big Grade 4 kid grabs your Spider-Man lunchbox with warm sausage roll right at break!',
    riskyLabel: 'Yank it back & bite his sleeve! 😤', riskyLog: 'You held onto your lunchbox like a tiny lion — scraped knee though!', riskyStats: { health: -4, happiness: 6 },
    safeLabel: 'Run tell Teacher immediately 👩‍🏫', safeLog: 'Teacher returned your lunchbox AND gave you an extra juice box!', safeStats: { smarts: 4, happiness: 8 },
  },
  {
    id: 'sa180_rob_5_2', category: 'robbery_age', title: 'Ice Cream Coin Stolen', emoji: '🍦', minAge: 5, maxAge: 9,
    description: 'Someone swipes your shiny R10 ice-cream coin off your desk during art class.',
    riskyLabel: 'Search everybody’s pockets screaming 😠', riskyLog: 'Got told off for screaming before proving anything.', riskyStats: { happiness: -8 },
    safeLabel: 'Tell teacher quietly who stood near desk 🧠', safeLog: 'Found the coin in a pencil case — ice cream saved!', safeMoney: 10, safeStats: { smarts: 5, happiness: 8 },
  },
  {
    id: 'sa180_rob_5_3', category: 'robbery_age', title: 'Crayon Box Raider', emoji: '🖍️', minAge: 4, maxAge: 9,
    description: 'Classmate runs off clutching your brand-new 24-pack twisty crayons.',
    riskyLabel: 'Chase & tackle onto reading rug 🤼', riskyLog: 'Crayons scattered under cupboards, bit bruised!', riskyStats: { health: -3, happiness: 2 },
    safeLabel: 'Trade stickers peacefully & get box back 🌟', safeLog: 'Kept all 24 crayons unbroken.', safeStats: { smarts: 4, happiness: 6 },
  },
  {
    id: 'sa180_rob_5_4', category: 'robbery_age', title: 'Toy Car Ambushed', emoji: '🏎️', minAge: 3, maxAge: 9,
    description: 'Neighbour’s kid grabs your fastest red Hot Wheels car and bolts towards the gate!',
    riskyLabel: 'Throw plastic bucket at him 💥', riskyLog: 'Bucket missed and hit Gogo’s watering can!', riskyStats: { happiness: -6 },
    safeLabel: 'Sprint gate & tell his big sister 🏃', safeLog: 'Sister scolded him and handed your car right back!', safeStats: { happiness: 8, health: 2 },
  },
  {
    id: 'sa180_rob_5_5', category: 'robbery_age', title: 'Tuckshop Change Tax', emoji: '🍬', minAge: 6, maxAge: 9,
    description: 'Two bigger boys block the tuckshop corner demanding "half your sweeties to pass".',
    riskyLabel: 'Swing lunchbox at their knees 👊', riskyLog: 'Brave little warrior scared them off with a scrape!', riskyStats: { health: -5, happiness: 6 },
    safeLabel: 'Walk next to prefect group 🛡️', safeLog: 'Walked right past with sweets intact!', safeStats: { smarts: 5, happiness: 5 },
  },
  {
    id: 'sa180_rob_5_6', category: 'robbery_age', title: 'Bicycle Stolen From Stoep', emoji: '🚲', minAge: 6, maxAge: 9,
    description: 'You spot a stranger wheeling your little BMX away from the front gate!',
    riskyLabel: 'Run outside screaming after him 🏃', riskyLog: 'Brave yell alerted uncle who chased him down the street!', riskyStats: { happiness: 10 },
    safeLabel: 'Alert grown-ups inside immediately 🗣️', safeLog: 'Dad intercepted him at the corner — bike safe!', safeStats: { smarts: 5, happiness: 8 },
  },
  // Age 10-14 (6 events)
  {
    id: 'sa180_rob_10_1', category: 'robbery_age', title: 'R20 Robbed at School Gate!', emoji: '🏫', minAge: 10, maxAge: 14,
    description: 'Three older boys corner you by the school gate: "Empty your pockets laaitie, hand over that R20!"',
    riskyLabel: 'Refuse & fight for your R20! 👊', riskyLog: 'Tough scrap at the gate — took lumps defending your cash!', riskyFight: { name: 'Gate Extortionist', role: 'Older Bully', hp: 75, dmg: [7, 13], cash: 50 },
    safeLabel: 'Hand R20 & bolt back inside schoolyard 🏃', safeLog: 'Lost R20, kept all your teeth safely.', safeMoney: -20, safeStats: { smarts: 6, happiness: -6 },
  },
  {
    id: 'sa180_rob_10_2', category: 'robbery_age', title: 'New Takkies Targeted', emoji: '👟', minAge: 10, maxAge: 14,
    description: 'Walking home near the park, older skelms eyeball your crisp white school/weekend sneakers.',
    riskyLabel: 'Stand ground & swing bookbag 🎒', riskyLog: 'Heavy textbook caught one right in the jaw before you sprinted!', riskyStats: { health: -8, happiness: 6 }, riskyStreet: 6,
    safeLabel: 'Sprint straight into busy main spaza shop 🏃', safeLog: 'Bright shop crowd scared them straight off!', safeStats: { smarts: 6, health: 3 },
  },
  {
    id: 'sa180_rob_10_3', category: 'robbery_age', title: 'Calculator Snatched Before Test', emoji: '🧮', minAge: 11, maxAge: 14,
    description: 'Someone swiped your Casio scientific calculator out of your blazer right before Maths.',
    riskyLabel: 'Flip bully’s desk looking for it 😡', riskyLog: 'Teacher wrote you up before checking pockets.', riskyStats: { happiness: -10 },
    safeLabel: 'Ask invigilator check name scratched on back ✅', safeLog: 'Got your exact Casio back AND crushed Maths!', safeStats: { smarts: 8, happiness: 8 },
  },
  {
    id: 'sa180_rob_10_4', category: 'robbery_age', title: 'Arcade Token Jar Snatch', emoji: '🕹️', minAge: 10, maxAge: 14,
    description: 'Teen grabs your R50 stack of arcade notes off the Street Fighter machine!',
    riskyLabel: 'Tackle him near exit doors 🤼', riskyLog: 'Security separated you two — got R50 back bruised!', riskyFight: { name: 'Arcade Thief', role: 'Sticky Fingers', hp: 75, dmg: [7, 14], cash: 80 },
    safeLabel: 'Point straight at security camera 📹', safeLog: 'Guard caught him before the escalator!', safeMoney: 50, safeStats: { smarts: 5, happiness: 8 },
  },
  {
    id: 'sa180_rob_10_5', category: 'robbery_age', title: 'Phone Demand on Field Walk', emoji: '📱', minAge: 10, maxAge: 14,
    description: 'Two guys on rusty bikes block the dirt path across the veld: "Give phone, laaitie!"',
    riskyLabel: 'Pick up stick & bluff loudly 🪵', riskyLog: 'They backed off surprised — nerve level 100!', riskyStats: { happiness: 8 }, riskyStreet: 8,
    safeLabel: 'Keep decoy cracked phone in outer pocket 🧠', safeLog: 'They took the R100 broken phone — real one stayed hidden!', safeMoney: -100, safeStats: { smarts: 8 },
  },
  {
    id: 'sa180_rob_10_6', category: 'robbery_age', title: 'Kota & Change Ambush', emoji: '💸', minAge: 10, maxAge: 14,
    description: 'Big kid twists your arm behind the school tuckshop demanding your R40 note.',
    riskyLabel: 'Step hard on his foot & throw elbow! 👊', riskyLog: 'He howled letting go and you bolted cleanly!', riskyStats: { health: -4, happiness: 10 }, riskyStreet: 5,
    safeLabel: 'Shout loud so teachers turn around 📢', safeLog: 'Prefects sprinted over immediately!', safeStats: { smarts: 5, happiness: 6 },
  },
  // Age 15-19 (6 events)
  {
    id: 'sa180_rob_15_1', category: 'robbery_age', title: 'Taxi Rank Knife Mugger!', emoji: '🔪', minAge: 15, maxAge: 19,
    description: 'Behind a parked Quantum at dusk, a tsotsi flashes an okapi pocket knife: "Phone and bag NOW!"',
    riskyLabel: 'Fight him with everything you have! 🥊', riskyLog: 'Desperate fight for your belongings against an armed mugger!', riskyFight: { name: 'Taxi Rank Tsotsi', role: 'Armed Mugger', hp: 100, dmg: [12, 22], cash: 550 }, riskyCop: 35, riskyCopReason: 'Knife scuffle at taxi rank',
    safeLabel: 'Toss bag carefully & back into crowd 🏃', safeLog: 'Lost R350 cash, kept every organ unstabbed. Smart survival.', safeMoney: -350, safeStats: { smarts: 8, happiness: -10 },
  },
  {
    id: 'sa180_rob_15_2', category: 'robbery_age', title: 'Cellphone Grab Through Taxi Window', emoji: '📱', minAge: 15, maxAge: 19,
    description: 'Sitting by an open taxi window checking WhatsApp in slow CBD traffic — hand lunges through the window!',
    riskyLabel: 'Yank back & hang half out window 😱', riskyLog: 'Strained shoulder badly pulling phone free!', riskyStats: { health: -10, happiness: 4 },
    safeLabel: 'Keep phone tucked deep in pocket in traffic 🧠', safeLog: 'He grabbed empty air and cursed — phone safe!', safeStats: { smarts: 8, happiness: 8 },
  },
  {
    id: 'sa180_rob_15_3', category: 'robbery_age', title: 'Headphones Snatched on Train', emoji: '🎧', minAge: 15, maxAge: 19,
    description: 'As train doors chime closing, someone yanks your headphones straight off your head!',
    riskyLabel: 'Dive through closing doors after him 🏃', riskyLog: 'Tumbled down concrete platform bruising knees — got headphones back!', riskyStats: { health: -14, happiness: 4 },
    safeLabel: 'Report carriage number to Metrorail patrol 👮', safeLog: 'Security caught him two stations down!', safeStats: { smarts: 6, happiness: 8 },
  },
  {
    id: 'sa180_rob_15_4', category: 'robbery_age', title: 'Backyard Party Bag Dip', emoji: '🎒', minAge: 15, maxAge: 19,
    description: 'You spot a stranger unzipping guests’ jackets piled on the bedroom bed!',
    riskyLabel: 'Lock bedroom door & stomp him 👊', riskyLog: 'Party boys jumped in — thief got hammered!', riskyFight: { name: 'Jacket Thief', role: 'Party Creep', hp: 90, dmg: [10, 17], cash: 400 },
    safeLabel: 'Grab him by scruff & march to gate 🛡️', safeLog: 'Recovered everyone’s phones peacefully — party hero!', safeStats: { happiness: 14, smarts: 6 },
  },
  {
    id: 'sa180_rob_15_5', category: 'robbery_age', title: 'Fake Buyer Meetup Trap', emoji: '💻', minAge: 15, maxAge: 22,
    description: 'Online buyer for your sneakers pulls up with 3 guys instead of 1 saying "Let us test them round the corner."',
    riskyLabel: 'Walk down dark lane with them 😬', riskyLog: 'Three of them jumped you for shoes and R400!', riskyMoney: -400, riskyStats: { health: -20, happiness: -18 },
    safeLabel: 'Meet ONLY inside busy police/mall cafe 🛡️', safeLog: 'He paid R700 eWallet cleanly under mall cameras!', safeMoney: 700, safeStats: { smarts: 10, happiness: 10 },
  },
  {
    id: 'sa180_rob_15_6', category: 'robbery_age', title: 'Saturday Night Alley Shortcut', emoji: '🌑', minAge: 15, maxAge: 21,
    description: 'Two guys step out from behind electricity boxes whispering "Wallet. Slowly."',
    riskyLabel: 'Swing first & bolt! 👊', riskyLog: 'Scraped past them firing blind punches into dark!', riskyFight: { name: 'Alley Mugger', role: 'Street Robber', hp: 95, dmg: [11, 20], cash: 450 },
    safeLabel: 'Hand R200 emergency note & sprint back to lights 🏃', safeLog: 'Sprinted to safety out of breath — wallet cards safe!', safeMoney: -200, safeStats: { smarts: 6, happiness: -6 },
  },
  // Age 20-49 (6 events)
  {
    id: 'sa180_rob_25_1', category: 'robbery_age', title: 'Age 25 ATM Armed Robbery!', emoji: '🏧', minAge: 20, maxAge: 49,
    description: 'As cash spits out of the ATM at 8pm, a man presses hard metal to your ribs: "Take out daily limit NOW!"',
    riskyLabel: 'Spin & fight for your life! 👊', riskyLog: 'Explosive fight under bright ATM lights — sirens incoming!', riskyFight: { name: 'ATM Robber', role: 'Armed Mugger', hp: 110, dmg: [14, 24], cash: 950 }, riskyCop: 50, riskyCopReason: 'ATM robbery struggle',
    safeLabel: 'Comply calmly & freeze card within 10s 🛡️', safeLog: 'Lost R1,000 cash, spared your life and blocked account immediately.', safeMoney: -1000, safeStats: { smarts: 8, happiness: -12 },
  },
  {
    id: 'sa180_rob_25_2', category: 'robbery_age', title: 'Traffic Smash-and-Grab!', emoji: '🚘', minAge: 20, maxAge: 55,
    description: 'BAM! Window explodes in Joburg/Pretoria traffic — hand dives across seat for your laptop bag!',
    riskyLabel: 'Grab thief’s wrist & hit accelerator 🚗', riskyLog: 'Glass cut your forearm before he let go bleeding!', riskyStats: { health: -16, happiness: -10 }, riskyMoney: -500,
    safeLabel: 'Keep bags locked in boot — glass only! 🧠', safeLog: 'Bag wasn’t even on the seat! Thief ran off empty-handed!', safeMoney: -450, safeStats: { smarts: 8, happiness: 4 },
  },
  {
    id: 'sa180_rob_25_3', category: 'robbery_age', title: 'Driveway Gate Hijack Attempt!', emoji: '🚨', minAge: 20, maxAge: 59,
    description: 'Waiting for electric gate to slide open at night — three men rush from parked sedan!',
    riskyLabel: 'Ram gate / fight back! 🚗', riskyLog: 'Tires screeched and metal crunched — high-speed escape!', riskyMoney: -1200, riskyStats: { health: -12, happiness: -15 }, riskyCop: 50, riskyCopReason: 'Attempted driveway hijacking response',
    safeLabel: 'Spot them early in mirror & keep driving past 🚗', safeLog: 'Classic SA security rule saved your car AND life! Phoned SAPS at garage.', safeStats: { smarts: 12, happiness: 8 },
  },
  {
    id: 'sa180_rob_25_4', category: 'robbery_age', title: 'Spaza Till Armed Hold-Up', emoji: '🏪', minAge: 20, maxAge: 59,
    description: 'Buying bread when two guys storm in shouting "Lie on the floor! Empty till!"',
    riskyLabel: 'Try hero-tackling robber behind aisle 🤼', riskyLog: 'Dangerous tussle across cold drink crates!', riskyFight: { name: 'Masked Robber', role: 'Shop Raider', hp: 115, dmg: [14, 24], cash: 1100 }, riskyCop: 50, riskyCopReason: 'Armed shop robbery scene',
    safeLabel: 'Drop flat silently till sirens chase them out 🙏', safeLog: 'Everybody walked out breathing smoothly.', safeMoney: -150, safeStats: { smarts: 6, happiness: -8 },
  },
  {
    id: 'sa180_rob_25_5', category: 'robbery_age', title: 'SIM Swap Bank Fraud', emoji: '📲', minAge: 20, maxAge: 65,
    description: 'Your phone suddenly says "NO SERVICE" right before a R2,000 debit notification email hits!',
    riskyLabel: 'Ignore it thinking it’s network downtime 😴', riskyLog: 'Fraudsters cleared R2,500 before morning!', riskyMoney: -2500, riskyStats: { happiness: -20 },
    safeLabel: 'Rush borrow friend’s phone & freeze bank NOW 🔒', safeLog: 'Bank froze R2,000 mid-transfer and refunded full amount!', safeStats: { smarts: 10, happiness: 10 },
  },
  {
    id: 'sa180_rob_25_6', category: 'robbery_age', title: 'Watch Snatch Outside Sandton', emoji: '⌚', minAge: 22, maxAge: 60,
    description: 'Walking out of restaurant after dinner, two guys corner you eyeing your watch and wallet.',
    riskyLabel: 'Throw heavy right hook! 👊', riskyLog: 'Knocked one onto flowerbed before security arrived!', riskyFight: { name: 'Sandton Spotter', role: 'Watch Snatcher', hp: 100, dmg: [12, 20], cash: 800 },
    safeLabel: 'Duck straight back into valet lobby 🛡️', safeLog: 'Armed valet guards escorted you straight to your ride.', safeStats: { smarts: 7, happiness: 6 },
  },
  // Age 50-95 (6 events)
  {
    id: 'sa180_rob_60_1', category: 'robbery_age', title: 'Age 60 Pension Day Mugging!', emoji: '👴', minAge: 50, maxAge: 95,
    description: 'Walking home from SASSA / pension payout point — two thugs eye your envelope of cash!',
    riskyLabel: 'Swing heavy walking stick at them! 🦯', riskyLog: 'Old-school spirit!! Whacked one square on the shin!', riskyFight: { name: 'Coward Mugger', role: 'Pension Thief', hp: 85, dmg: [10, 17], cash: 400 },
    safeLabel: 'Use digital card & walk with church group 🤝', safeLog: 'Kept every single rand of your hard-earned pension safe!', safeStats: { smarts: 8, happiness: 8 },
  },
  {
    id: 'sa180_rob_60_2', category: 'robbery_age', title: 'SASSA Helper Scammer', emoji: '🏧', minAge: 50, maxAge: 95,
    description: 'Friendly stranger at ATM says "Gogo/Mkhulu, this button jammed, let me swap your card real quick."',
    riskyLabel: 'Hand over card & whisper PIN 😔', riskyLog: 'He swapped a dead plastic card and cleared R1,800!', riskyMoney: -1800, riskyStats: { happiness: -22 },
    safeLabel: 'Loudly say "DON’T TOUCH MY CARD!" 🛡️', safeLog: 'Bank guard escorted him straight out of the mall!', safeStats: { smarts: 8, happiness: 10 },
  },
  {
    id: 'sa180_rob_60_3', category: 'robbery_age', title: 'Daytime Gate Burglar', emoji: '🏠', minAge: 50, maxAge: 95,
    description: 'Noise at the back sliding door at 2pm — guy tries prizing burglar bar open with crowbar!',
    riskyLabel: 'Confront him wielding frying pan 🍳', riskyLog: 'Wild kitchen standoff till panic siren hit!', riskyFight: { name: 'Daylight Burglar', role: 'Housebreaker', hp: 90, dmg: [10, 18], cash: 350 }, riskyCop: 50, riskyCopReason: 'Stopped housebreaker in yard',
    safeLabel: 'Hit armed response panic button & lock room 🚨', safeLog: 'Security van screeched into driveway in 2 minutes flat!', safeStats: { smarts: 8, happiness: 8 },
  },
  {
    id: 'sa180_rob_60_4', category: 'robbery_age', title: 'Fake Eskom Meter Checker', emoji: '⚡', minAge: 50, maxAge: 95,
    description: 'Two guys in worn reflective vests knock asking to come inside "inspect bedroom plugs".',
    riskyLabel: 'Unlock security gate letting strangers in 🚪', riskyLog: 'One distracted you while the other pocketed R900 jewellery!', riskyMoney: -900, riskyStats: { happiness: -18 },
    safeLabel: 'Keep gate locked & verify work order ID 🪪', safeLog: 'They bolted back to an unmarked car right away!', safeStats: { smarts: 10, happiness: 8 },
  },
  {
    id: 'sa180_rob_60_5', category: 'robbery_age', title: 'Sunday Handbag Grab', emoji: '👜', minAge: 50, maxAge: 95,
    description: 'Leaving morning market, guy on foot yanks at your bag strap!',
    riskyLabel: 'Hold on tight with both hands 😠', riskyLog: 'Bruised arm falling onto pavement, bag still yours!', riskyStats: { health: -12, happiness: -6 },
    safeLabel: 'Carry cross-body inside jacket & shout "THIEF!" 📢', safeLog: 'Five taxi drivers chased him down and handed your bag back!', safeStats: { happiness: 12, smarts: 5 },
  },
  {
    id: 'sa180_rob_60_6', category: 'robbery_age', title: 'Fake Grandchild Bail Scam Call', emoji: '☎️', minAge: 50, maxAge: 95,
    description: 'Panicked caller screams "It’s me! I’m in SAPS cells! eWallet R2,000 NOW before magistrate arrives!"',
    riskyLabel: 'Send R2,000 panic eWallet immediately 💸', riskyLog: 'Called grandson 10 minutes later — he was eating toast at home!', riskyMoney: -2000, riskyStats: { happiness: -20 },
    safeLabel: 'Hang up & call your grandchild directly 📞', safeLog: 'Saved R2,000 from smooth voice-scammers!', safeStats: { smarts: 10, happiness: 10 },
  },
];

// ------------------------------------------------------------------
// 30 EVERYDAY MZANSI INTERACTIONS (All ages)
// ------------------------------------------------------------------
const EVERYDAY_SPECS: EventTemplateSpec[] = [
  {
    id: 'sa180_mzan_1', category: 'everyday_mzansi', title: 'Gogo’s Secret Vetkoek', emoji: '🥟', minAge: 4, maxAge: 95,
    description: 'Gogo fries golden vetkoek with spicy mince and invites you to taste first.',
    riskyLabel: 'Sneak 4 extras before supper 😄', riskyLog: 'Full stomach grin, tiny scolding from Gogo!', riskyStats: { happiness: 8, health: -2 },
    safeLabel: 'Help serve everyone first ❤️', safeLog: 'Gogo slipped you the biggest crispy vetkoek AND R50!', safeMoney: 50, safeStats: { happiness: 12, health: 2 },
  },
  {
    id: 'sa180_mzan_2', category: 'everyday_mzansi', title: '5am Hadeda Wakeup', emoji: '🐦', minAge: 5, maxAge: 95,
    description: 'HAAA-HAAA-HAAA!! Three fat hadedas land on your zinc roof screaming at dawn.',
    riskyLabel: 'Throw old slipper through window 🩴', riskyLog: 'Missed the birds completely and hit neighbour’s gutter!', riskyStats: { happiness: -4 },
    safeLabel: 'Get up early & jog 3km! 🏃', safeLog: 'Beat the morning rush feeling strong!', safeStats: { health: 8, happiness: 8 },
  },
  {
    id: 'sa180_mzan_3', category: 'everyday_mzansi', title: 'Sunday Seven-Colours Lunch', emoji: '🍽️', minAge: 5, maxAge: 95,
    description: 'Rice, beetroot, potato salad, coleslaw, pumpkin, chakalaka, and roasted chicken fill the table!',
    riskyLabel: 'Eat 3 plates & sleep till Monday 😴', riskyLog: 'Food coma level 1,000 — woke up dizzy from sugar!', riskyStats: { happiness: 10, health: -3 },
    safeLabel: 'Savour a plate & wash dishes nicely 🧽', safeLog: 'Best Sunday family vibes in Pretoria ❤️', safeStats: { happiness: 14, health: 4 },
  },
  {
    id: 'sa180_mzan_4', category: 'everyday_mzansi', title: 'Springbok Rugby Final', emoji: '🏉', minAge: 8, maxAge: 95,
    description: 'South Africa vs All Blacks — last penalty kick in the 79th minute!!',
    riskyLabel: 'Bet R500 blind with loud cousin 💸', riskyLog: 'Heart stopped twice — lost bet on yellow card!', riskyMoney: -500, riskyStats: { happiness: -6 },
    safeLabel: 'Cheer green & gold at the braai! 🇿🇦', safeLog: 'SIYA LIFTS THE TROPHY!! Whole street erupted in vuvuzelas!', safeStats: { happiness: 20 },
  },
  {
    id: 'sa180_mzan_5', category: 'everyday_mzansi', title: 'Durban Bunny Chow Trip', emoji: '🍛', minAge: 14, maxAge: 90,
    description: 'Road trip to Durban beachfront — friend dares you to try Extra Hot mutton bunny chow.',
    riskyLabel: 'Go Extra Nuclear Chili 🌶️', riskyLog: 'Sweating bullets near Ushaka Marine — stomach did flips!', riskyMoney: -120, riskyStats: { health: -5, happiness: 8 },
    safeLabel: 'Medium spice & ocean walk 🌊', safeLog: 'Top 5 meal of your whole life!', safeMoney: -120, safeStats: { happiness: 14, health: 3 },
  },
  {
    id: 'sa180_mzan_6', category: 'everyday_mzansi', title: 'Cape Town South-Easter Wind', emoji: '💨', minAge: 10, maxAge: 90,
    description: '65km/h Cape Doctor wind nearly lifts your umbrella right towards Table Mountain.',
    riskyLabel: 'Ride scooter up Signal Hill anyway 🛵', riskyLog: 'Wind tipped scooter onto gravel!', riskyStats: { health: -8, happiness: -6 },
    safeLabel: 'Warm gatsby & shelter at V&A ☕', safeLog: 'Mountain views + thick steak gatsby perfection!', safeMoney: -140, safeStats: { happiness: 12 },
  },
  {
    id: 'sa180_mzan_7', category: 'everyday_mzansi', title: 'Church Choir Solo', emoji: '⛪', minAge: 6, maxAge: 95,
    description: 'Choir master points straight at you for the big Sunday gospel solo!',
    riskyLabel: 'Wing it without practising notes 😬', riskyLog: 'Voice cracked wildly on high note — aunties giggled!', riskyStats: { happiness: -10 },
    safeLabel: 'Rehearse Friday & sing from heart 🎶', safeLog: 'Whole church stood up waving handkerchiefs in tears!', safeStats: { happiness: 18, smarts: 3 },
  },
  {
    id: 'sa180_mzan_8', category: 'everyday_mzansi', title: 'Family WhatsApp Group Drama', emoji: '📱', minAge: 14, maxAge: 95,
    description: 'Two aunties start firing 4-minute voice notes arguing about December wedding catering.',
    riskyLabel: 'Drop spicy meme right in the middle 😂', riskyLog: 'Both aunties teamed up to drag YOU in 12 messages!', riskyStats: { happiness: -8 },
    safeLabel: 'Mute group for 8 hours peacefully 🔕', safeLog: 'Zero headaches, maximum serenity.', safeStats: { smarts: 4, happiness: 5 },
  },
  {
    id: 'sa180_mzan_9', category: 'everyday_mzansi', title: 'Load Shedding Street Soccer', emoji: '⚽', minAge: 6, maxAge: 35,
    description: 'Lights go out across the street, so 14 kids set two bricks as goalposts in the twilight.',
    riskyLabel: 'Slide tackle on rough tar 🩹', riskyLog: 'Scored a stunner, scraped both knees bloody!', riskyStats: { health: -6, happiness: 8 },
    safeLabel: 'Play silky touch & score hat-trick ⚽', safeLog: 'Whole block cheered till power flickered back on!', safeStats: { health: 8, happiness: 14 },
  },
  {
    id: 'sa180_mzan_10', category: 'everyday_mzansi', title: 'Chappies Bubblegum Fortune', emoji: '🍬', minAge: 5, maxAge: 85,
    description: 'You unwrap a blue Chappies at the spaza — "Did you know?" wrapper trivia!',
    riskyLabel: 'Swallow gum like a wild kid 😅', riskyLog: 'Mama scared you saying it stays 7 years!', riskyStats: { happiness: -2 },
    safeLabel: 'Quiz your friends & win R20 bet 🧠', safeLog: 'Smartest in the circle today!', safeMoney: 20, safeStats: { smarts: 3, happiness: 6 },
  },
  {
    id: 'sa180_mzan_11', category: 'everyday_mzansi', title: 'Amapiano Garage Session', emoji: '🎹', minAge: 13, maxAge: 70,
    description: 'Friend hooks FL Studio up to speakers in a backyard garage and asks you to drop ad-libs.',
    riskyLabel: 'Post unfinished squeaky clip online 😅', riskyLog: 'Comments roasted your vocals relentlessly!', riskyStats: { happiness: -8 },
    safeLabel: 'Practice log-drum hook & vibe 🎶', safeLog: 'Beat slapped so hard neighbours opened windows!', safeStats: { happiness: 14, smarts: 3 },
  },
  {
    id: 'sa180_mzan_12', category: 'everyday_mzansi', title: 'First Rand Saved in Capitec/FNB', emoji: '🏦', minAge: 14, maxAge: 90,
    description: 'You sit down checking your budget instead of blowing every cent on Friday takeout.',
    riskyLabel: 'Impulse-buy neon LED sneakers 👟', riskyLog: 'Wallet empty on Monday morning!', riskyMoney: -650, riskyStats: { happiness: 4 },
    safeLabel: 'Lock R500 in Notice Deposit 💰', safeLog: 'Compound interest + adult discipline unlocked!', safeMoney: 120, safeStats: { smarts: 8, happiness: 8 },
  },
  {
    id: 'sa180_mzan_13', category: 'everyday_mzansi', title: 'Jacaranda Purple Rain Walk', emoji: '🌸', minAge: 6, maxAge: 95,
    description: 'October in Pretoria — purple blossoms carpet every street and legend says if one hits your head you’ll pass exams!',
    riskyLabel: 'Shake tree aggressively trying to force luck 🌳', riskyLog: 'Caterpillar dropped straight down your collar!', riskyStats: { happiness: -4 },
    safeLabel: 'Stroll calmly — one lands softly on your hair! 🌸', safeLog: 'Instant Pretoria good luck charm!', safeStats: { smarts: 5, happiness: 12 },
  },
  {
    id: 'sa180_mzan_14', category: 'everyday_mzansi', title: 'Shisanyama Spit Braai Sunday', emoji: '🍖', minAge: 14, maxAge: 95,
    description: 'Smoke curls over Soweto/Mamelodi shisanyama while everybody shares chakalaka and pap.',
    riskyLabel: 'Spend rent money shouting whole table rounds 🍾', riskyLog: 'Hero till midnight, crying over bank app Monday!', riskyMoney: -900, riskyStats: { happiness: 10 },
    safeLabel: 'Split platter R180 & enjoy music 🎶', safeLog: 'Proper lamb chops, good laughs, wallet smiling!', safeMoney: -180, safeStats: { happiness: 14, health: 2 },
  },
  {
    id: 'sa180_mzan_15', category: 'everyday_mzansi', title: 'Kruger Park Weekend', emoji: '🦁', minAge: 6, maxAge: 95,
    description: 'Trip out east! A huge male lion strolls gracefully 6 metres beside the car window.',
    riskyLabel: 'Open window trying to snap selfie outside 🦁', riskyLog: 'Ranger screamed over radio and slapped a R500 park fine!', riskyMoney: -500, riskyStats: { happiness: -8 },
    safeLabel: 'Keep windows sealed & watch quietly 📸', safeLog: 'Saw the Big Five in one unforgettable day!', safeStats: { happiness: 18, smarts: 4 },
  },
  {
    id: 'sa180_mzan_16', category: 'everyday_mzansi', title: 'Township Magwinya Cart', emoji: '☕', minAge: 7, maxAge: 90,
    description: 'Cold morning queue for R5 hot magwinya & polony before bus arrives.',
    riskyLabel: 'Buy 5 extra & drop them in mud chasing bus 😭', riskyLog: 'Hungry and annoyed till lunchtime.', riskyMoney: -50, riskyStats: { happiness: -6 },
    safeLabel: 'Warm magwinya + hot rooibos right on time ☕', safeLog: 'Warm heart, fuelled morning!', safeMoney: -25, safeStats: { happiness: 10, health: 2 },
  },
  {
    id: 'sa180_mzan_17', category: 'everyday_mzansi', title: 'Matric Jacket Tradition', emoji: '🧥', minAge: 16, maxAge: 19,
    description: 'Grade 12s pick nicknames for back of their custom Matric hoodies.',
    riskyLabel: 'Print an offensive joke teacher bans 🚫', riskyLog: 'Hoodie confiscated at gate!', riskyMoney: -450, riskyStats: { happiness: -12 },
    safeLabel: 'Rock clean custom surname & class year 🎓', safeLog: 'Whole squad photos looked legendary!', safeMoney: -350, safeStats: { happiness: 14, looks: 4 },
  },
  {
    id: 'sa180_mzan_18', category: 'everyday_mzansi', title: 'Solar Inverter Quote', emoji: '☀️', minAge: 20, maxAge: 95,
    description: 'Neighbour offers second-hand trolley inverter battery setup to beat Stage 6 forever.',
    riskyLabel: 'Buy sketchy no-warranty dead batteries 🔋', riskyLog: 'Died after 2 weeks — R1,500 down the drain!', riskyMoney: -1500, riskyStats: { happiness: -14 },
    safeLabel: 'Save for tested Lithium setup ☀️', safeLog: 'Wi-Fi & lights NEVER drop during Stage 6 again!', safeMoney: -800, safeStats: { happiness: 16, smarts: 6 },
  },
  {
    id: 'sa180_mzan_19', category: 'everyday_mzansi', title: 'Grandpa’s Oral History', emoji: '👴', minAge: 6, maxAge: 90,
    description: 'Mkhulu sits under the peach tree telling wild true stories about growing up in the 1970s.',
    riskyLabel: 'Stare at phone ignoring him 📱', riskyLog: 'Missed priceless family wisdom.', riskyStats: { happiness: -4 },
    safeLabel: 'Sit close & ask questions ❤️', safeLog: 'Learned family roots AND scored R100 sweetie/taxi money!', safeMoney: 100, safeStats: { happiness: 14, smarts: 6 },
  },
  {
    id: 'sa180_mzan_20', category: 'everyday_mzansi', title: 'Saturday Spaza Change Error', emoji: '💵', minAge: 8, maxAge: 95,
    description: 'Shopkeeper accidentally hands you R100 too much change in rush hour.',
    riskyLabel: 'Sprint straight home smiling 💰', riskyLog: 'Pocketed R100, felt guilty seeing uncle count late night.', riskyMoney: 100, riskyStats: { happiness: -4 },
    safeLabel: 'Hand the R100 back honestly 🙏', safeLog: 'Uncle blessed you + always gave you VIP credit & extras!', safeStats: { happiness: 14, smarts: 4 },
  },
  {
    id: 'sa180_mzan_21', category: 'everyday_mzansi', title: 'Mzansi Spelling Bee / Quiz', emoji: '📚', minAge: 7, maxAge: 30,
    description: 'Regional youth knowledge quiz tests SA geography, history, and speed maths.',
    riskyLabel: 'Wing it with zero prep 😅', riskyLog: 'Stumbled on second round in front of hall.', riskyStats: { happiness: -6 },
    safeLabel: 'Cram smart cards & compete 🧠', safeLog: 'Won R500 book/cash prize + smarts boost!', safeMoney: 500, safeStats: { smarts: 10, happiness: 12 },
  },
  {
    id: 'sa180_mzan_22', category: 'everyday_mzansi', title: 'Lost Dog Returned', emoji: '🐶', minAge: 6, maxAge: 95,
    description: 'Shivering fluffy puppy with a red collar trots into your yard looking for home.',
    riskyLabel: 'Shoo it back onto busy road 😒', riskyLog: 'Felt bad watching it dodge traffic.', riskyStats: { happiness: -8 },
    safeLabel: 'Give water & call tag number 📞', safeLog: 'Teary owner hugged you and gifted R300 reward!', safeMoney: 300, safeStats: { happiness: 16 },
  },
  {
    id: 'sa180_mzan_23', category: 'everyday_mzansi', title: 'Car Guards Rain Tip', emoji: '🌧️', minAge: 18, maxAge: 95,
    description: 'Friendly elderly car guard holds umbrella over you loading groceries in pouring rain.',
    riskyLabel: 'Drive away giving R0 😒', riskyLog: 'Bad karma lingered all week.', riskyStats: { happiness: -4 },
    safeLabel: 'Slip him R50 warm note ❤️', safeLog: 'Huge smile lit up his face — he watches your ride like a hawk!', safeMoney: -50, safeStats: { happiness: 12 },
  },
  {
    id: 'sa180_mzan_24', category: 'everyday_mzansi', title: 'Heritage Day Braai Contest', emoji: '🇿🇦', minAge: 14, maxAge: 95,
    description: 'Street block throws a friendly Heritage Day potjiekos & braai showdown!',
    riskyLabel: 'Forget lid on pot & burn entire stew 🔥', riskyLog: 'Black bottom pot became neighbourhood meme for a month!', riskyMoney: -200, riskyStats: { happiness: -8 },
    safeLabel: 'Slow-simmer oxtail potjie for 4 hours 🍲', safeLog: 'Voted #1 Potjie on the block — R400 pool prize!', safeMoney: 400, safeStats: { happiness: 16, looks: 2 },
  },
  {
    id: 'sa180_mzan_25', category: 'everyday_mzansi', title: 'Gautrain Speed Run', emoji: '🚅', minAge: 15, maxAge: 95,
    description: 'Cruising smoothly from Pretoria to Sandton at 160km/h above traffic.',
    riskyLabel: 'Try tailgating through fare gate without card 🚨', riskyLog: 'Bombela security slapped a R400 penalty fine!', riskyMoney: -400, riskyStats: { happiness: -10 },
    safeLabel: 'Tap card & beat 2 hours gridlock ⏱️', safeLog: 'Arrived cool, early, and sharp!', safeMoney: -95, safeStats: { happiness: 8, smarts: 3 },
  },
  {
    id: 'sa180_mzan_26', category: 'everyday_mzansi', title: 'Black Friday Mall Stampede', emoji: '🛍️', minAge: 16, maxAge: 85,
    description: '5am doors roll up at Menlyn — crowd charges 50% off TVs!',
    riskyLabel: 'Dive into trolley rush for giant TV 📺', riskyLog: 'Bruised ribs in aisle 4 and overpaid on credit!', riskyMoney: -2500, riskyStats: { health: -10, happiness: -6 },
    safeLabel: 'Shop quiet online specials with R300 budget 💻', safeLog: 'Smart deal delivered cleanly to gate!', safeMoney: -300, safeStats: { smarts: 6, happiness: 8 },
  },
  {
    id: 'sa180_mzan_27', category: 'everyday_mzansi', title: 'Township Barbershop Glow-Up', emoji: '✂️', minAge: 10, maxAge: 85,
    description: 'Friday trim before weekend events — crisp fade or braids appointment.',
    riskyLabel: 'Let rookie cousin try free kitchen scissors ✂️', riskyLog: 'Hairline pushed back two centimetres — wearing a beanie all week! 😂', riskyStats: { looks: -12, happiness: -10 },
    safeLabel: 'Book top pro stylist (-R150) ✨', safeLog: 'Walking out glowing like a magazine cover!', safeMoney: -150, safeStats: { looks: 10, happiness: 12 },
  },
  {
    id: 'sa180_mzan_28', category: 'everyday_mzansi', title: 'Community Clean-Up Saturday', emoji: '🧹', minAge: 8, maxAge: 95,
    description: 'Youth team clears illegal dumping next to the primary school fence and plants trees.',
    riskyLabel: 'Laugh from balcony sipping soda 🥤', riskyLog: 'Missed a great community networking day.', riskyStats: { happiness: -2 },
    safeLabel: 'Grab gloves, plant two jacarandas 🌱', safeLog: 'Clean park, fresh sweat, and R200 sponsor lunch!', safeStats: { health: 6, happiness: 14, smarts: 4 },
  },
  {
    id: 'sa180_mzan_29', category: 'everyday_mzansi', title: 'Late Night Rooibos & Stars', emoji: '✨', minAge: 6, maxAge: 95,
    description: 'Clear Highveld winter sky during power cut reveals the whole Milky Way bright above your yard.',
    riskyLabel: 'Doomscroll toxic fights on phone till 3am 📱', riskyLog: 'Bloodshot eyes and zero sleep.', riskyStats: { health: -4, happiness: -8 },
    safeLabel: 'Stargaze with hot cup & breathe deep ✨', safeLog: 'Peace washed over your soul tonight.', safeStats: { happiness: 14, health: 4 },
  },
  {
    id: 'sa180_mzan_30', category: 'everyday_mzansi', title: 'Found R200 in Winter Jacket', emoji: '🧥', minAge: 10, maxAge: 95,
    description: 'First chilly April morning — you slip your hand into an old jacket pocket and feel crisp paper!',
    riskyLabel: 'Drop it straight on scratch cards 🎫', riskyLog: 'Won R0 — disappeared as fast as it came!', riskyStats: { happiness: -4 },
    safeLabel: 'Treat yourself & save R150 💰', safeLog: 'Surprise R200 from Past You!! Best day ever!', safeMoney: 200, safeStats: { happiness: 14 },
  },
];

export const SA_180_INTERACTIONS: SA180EventDef[] = [
  ...DRUG_SPECS.map(buildEvent),
  ...GANG_SPECS.map(buildEvent),
  ...HARDSHIP_SPECS.map(buildEvent),
  ...FIGHT_SPECS.map(buildEvent),
  ...ROBBERY_AGE_SPECS.map(buildEvent),
  ...EVERYDAY_SPECS.map(buildEvent),
];

export function getSA180Counts(): { total: number; byCategory: Record<SA180Category, number> } {
  const byCategory: Record<SA180Category, number> = {
    drugs: 0,
    gangs: 0,
    hardship: 0,
    fights: 0,
    robbery_age: 0,
    everyday_mzansi: 0,
  };
  for (const item of SA_180_INTERACTIONS) {
    byCategory[item.category] += 1;
  }
  return { total: SA_180_INTERACTIONS.length, byCategory };
}

export interface PlayerRobberyDef {
  id: 'rob_stranger' | 'rob_spaza' | 'rob_taxi_driver';
  title: string;
  emoji: string;
  minAge: number;
  successRate: number;
  cashMin: number;
  cashMax: number;
  streetGain: number;
  copChance: number;
  description: string;
  failOpponent: {
    name: string;
    role: string;
    hp: number;
    minDmg: number;
    maxDmg: number;
    cashDrop: number;
  };
}

export const PLAYER_ROBBERIES: PlayerRobberyDef[] = [
  {
    id: 'rob_stranger',
    title: 'Rob Stranger',
    emoji: '🥷',
    minAge: 14,
    successRate: 0.48,
    cashMin: 120,
    cashMax: 650,
    streetGain: 6,
    copChance: 50,
    description: 'Corner a lone pedestrian walking near the subway underpass (Fictional risk — 50% SAPS chance).',
    failOpponent: {
      name: 'Tough Commuter',
      role: 'Self-Defence Boxer',
      hp: 88,
      minDmg: 10,
      maxDmg: 18,
      cashDrop: 250,
    },
  },
  {
    id: 'rob_spaza',
    title: 'Rob Spaza Shop',
    emoji: '🏪',
    minAge: 15,
    successRate: 0.42,
    cashMin: 500,
    cashMax: 2200,
    streetGain: 10,
    copChance: 50,
    description: 'Attempt a quick register snatch at a late-night corner spaza (High SAPS & armed owner risk).',
    failOpponent: {
      name: 'Spaza Owner & Cousin',
      role: 'Shop Defenders',
      hp: 108,
      minDmg: 13,
      maxDmg: 22,
      cashDrop: 700,
    },
  },
  {
    id: 'rob_taxi_driver',
    title: 'Rob Taxi Driver',
    emoji: '🚐',
    minAge: 16,
    successRate: 0.36,
    cashMin: 900,
    cashMax: 3200,
    streetGain: 14,
    copChance: 50,
    description: 'Grab the day’s cash box from a taxi at the edge of the rank (Extreme rank retaliation & SAPS risk).',
    failOpponent: {
      name: 'Taxi Rank Enforcer',
      role: 'Rank Defender',
      hp: 120,
      minDmg: 15,
      maxDmg: 25,
      cashDrop: 950,
    },
  },
];

export interface SpeedRaceDef {
  id: string;
  title: string;
  emoji: string;
  minAge: number;
  entryCost: number;
  prizeMin: number;
  prizeMax: number;
  isIllegalStreet: boolean;
  copChance: number;
  crashRisk: number;
  description: string;
}

export const SPEED_RACING_EVENTS: SpeedRaceDef[] = [
  {
    id: 'race_kyalami_track',
    title: 'Kyalami Track Day',
    emoji: '🏁',
    minAge: 18,
    entryCost: 600,
    prizeMin: 1500,
    prizeMax: 3800,
    isIllegalStreet: false,
    copChance: 0,
    crashRisk: 8,
    description: 'Legal timed laps around Kyalami Grand Prix Circuit. Prize money + zero cops!',
  },
  {
    id: 'race_midrand_strip',
    title: 'Midnight Highway Sprint',
    emoji: '🏎️',
    minAge: 18,
    entryCost: 400,
    prizeMin: 2000,
    prizeMax: 5500,
    isIllegalStreet: true,
    copChance: 50,
    crashRisk: 18,
    description: 'High-stakes underground midnight roll race (50% SAPS Metro trap & crash hazard).',
  },
  {
    id: 'race_soweto_spin',
    title: 'E30 Spin & Drift Showcase',
    emoji: '💨',
    minAge: 17,
    entryCost: 250,
    prizeMin: 900,
    prizeMax: 2500,
    isIllegalStreet: false,
    copChance: 15,
    crashRisk: 10,
    description: 'Crowd-judged tyre smoke showdown at the weekend arena! Boosts Looks & Street Cred.',
  },
  {
    id: 'race_championship_pro',
    title: 'Mzansi GT Championship',
    emoji: '🏆',
    minAge: 20,
    entryCost: 2000,
    prizeMin: 6000,
    prizeMax: 15000,
    isIllegalStreet: false,
    copChance: 0,
    crashRisk: 12,
    description: 'Pro touring car series against SA factory drivers — huge ZAR purse!',
  },
];
