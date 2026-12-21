import { ActivityChoiceDef, ActivityStorylineDef } from './activityTypes';

const cs = (
  idx: number,
  title: string,
  emoji: string,
  description: string,
  choices: ActivityChoiceDef[],
  extra?: Partial<Pick<ActivityStorylineDef, 'minAge' | 'maxAge' | 'requiresSmokingAddiction'>>
): ActivityStorylineDef => ({
  id: `act_cs_${String(idx).padStart(2, '0')}`,
  category: 'corner_shop',
  title,
  emoji,
  description,
  ...extra,
  choices,
});

export const CORNER_SHOP_STORIES: ActivityStorylineDef[] = [
  cs(1, 'First Smoke at the Spaza', '🚬', 'An older guy leaning by the corner shop says: "Aweh, try this" and hands you a cigarette. 🚬', [
    {
      id: 'smoke_it',
      label: 'Smoke it 🚬',
      apply: ({ smokingAddiction, money }) =>
        smokingAddiction === 0
          ? {
              logText: 'You coughed at first, felt a dizzy buzz, and a smoking habit just sparked! 🚬',
              tone: 'bad',
              stats: { health: -10, smarts: -5, happiness: 5 },
              smokingDelta: 20,
              schoolBonusDelta: -5,
            }
          : {
              logText: 'You lit up again behind the spaza — addiction tightened its grip and cost R30! 🚬',
              tone: 'bad',
              stats: { health: -5, smarts: -5, happiness: 2 },
              moneyDelta: money >= 30 ? -30 : 0,
              smokingDelta: 15,
              schoolBonusDelta: -6,
            },
    },
    {
      id: 'say_no',
      label: 'Say No & stand firm 💪',
      apply: () => ({
        logText: 'Sharp! You shook your head, walked inside for cold water, and earned respect 💪',
        tone: 'good',
        stats: { smarts: 10, happiness: 10, looks: 5 },
        schoolBonusDelta: 4,
      }),
    },
    {
      id: 'walk_away',
      label: 'Walk away quietly 🚶',
      apply: () => ({
        logText: 'You dipped out before peer pressure could catch you 🚶',
        tone: 'normal',
        stats: { smarts: 4 },
      }),
    },
  ]),

  cs(
    2,
    'Nicotine Craving Hits!',
    '🚬',
    'You are chilling at the corner shop and your hands shake — you crave another cigarette right now! 🚬',
    [
      {
        id: 'buy_loosies',
        label: 'Buy loose cigarettes (-R30) 🚬',
        apply: ({ money }) => ({
          logText: 'You puffed two loosies by the alley bin — lungs ache and grades are slipping 🚬',
          tone: 'bad',
          stats: { health: -5, smarts: -5, happiness: 3 },
          moneyDelta: money >= 30 ? -30 : 0,
          smokingDelta: 15,
          schoolBonusDelta: -8,
        }),
      },
      {
        id: 'chew_chappies',
        label: 'Buy Chappies instead (-R5) 🍬',
        apply: ({ money }) => ({
          logText: 'Tough craving, but you chewed bubblegum instead and saved your lungs a bit! 🍬',
          tone: 'good',
          stats: { happiness: -2, health: 2, smarts: 4 },
          moneyDelta: money >= 5 ? -5 : 0,
          smokingDelta: -10,
        }),
      },
    ],
    { requiresSmokingAddiction: true }
  ),

  cs(3, 'Zol / Dagga Offer', '🌿', 'A guy by the payphone whispers: "Got fresh Swazi green, want a pull?" 🌿', [
    {
      id: 'smoke_dagga',
      label: 'Take a puff 🌿',
      deathRisk: 5,
      apply: ({ age }) => ({
        logText: 'Your eyes went bloodshot and you forgot half your schoolwork back at the wall 🌿',
        tone: 'bad',
        stats: { health: -8, smarts: -10, happiness: 6 },
        smokingDelta: 12,
        drugDelta: 18,
        schoolBonusDelta: -10,
        deathRisk: age >= 15 ? 5 : 0,
        deathCause: 'Laced street dagga caused fatal heart failure',
        deathLogText: '💀 LACED ZOL! The joint was spiked with hard chemicals at the corner.',
      }),
    },
    {
      id: 'refuse_dagga',
      label: 'Refuse & stay sharp 🧠',
      apply: () => ({
        logText: 'You kept your head clear and bought a Simba packet instead 🧠',
        tone: 'good',
        stats: { smarts: 8, happiness: 5 },
      }),
    },
  ]),

  cs(4, 'Stolen Phone Deal', '📱', 'A sketchy hustler flashes a cracked iPhone at half price: "R600 right now, no box!" 📱', [
    {
      id: 'buy_stolen',
      label: 'Buy it (-R600) 📱',
      jailRisk: 20,
      apply: ({ money, age }) =>
        money >= 600
          ? {
              logText: 'Score? Maybe — till tracking shows up later! Looks went up for now 📱',
              tone: 'bad',
              stats: { looks: 8, happiness: 6, smarts: -5 },
              moneyDelta: -600,
              violenceDelta: 5,
              jailRisk: age >= 15 ? 20 : 0,
              jailLogText: '🚓 SAPS traced the stolen IMEI straight to your pocket at the corner shop!',
            }
          : {
              logText: 'Not enough cash, so you walked past the shady deal 😅',
              tone: 'normal',
              stats: { smarts: 2 },
            },
    },
    {
      id: 'walk_away',
      label: 'Refuse stolen goods 🙅',
      apply: () => ({
        logText: 'Smart move — stolen phones bring police raids straight to your door 🙅',
        tone: 'good',
        stats: { smarts: 8, happiness: 4 },
      }),
    },
  ]),

  cs(5, 'Taxi Driver Lift Offer', '🚐', 'A friendly taxi driver pulls over outside the spaza: "Hop in, free lift to your street!" 🚐', [
    {
      id: 'hop_in',
      label: 'Take the lift 🚐',
      apply: () => ({
        logText: 'Lekker free ride home while Amapiano bumped on the speakers 🎶',
        tone: 'good',
        stats: { happiness: 6, health: 2 },
      }),
    },
    {
      id: 'walk_instead',
      label: 'Walk with friends 🚶',
      apply: () => ({
        logText: 'Good cardio walking past the jacaranda trees instead 🚶',
        tone: 'normal',
        stats: { health: 4, happiness: 3 },
      }),
    },
  ]),

  cs(6, 'School Girl Walks Past', '😍', 'A girl from your school walks past the spaza carrying two cold cokes and smiles at you! 😍', [
    {
      id: 'chat_her',
      label: 'Walk up & greet her 💬',
      apply: () => ({
        logText: 'Smooth! You offered to carry her bag and got her WhatsApp number 📱',
        tone: 'good',
        stats: { happiness: 12, looks: 4 },
        relationshipDelta: 12,
      }),
    },
    {
      id: 'act_cool',
      label: 'Just nod & lean back 😎',
      apply: () => ({
        logText: 'She giggled and waved as she turned the corner 😎',
        tone: 'normal',
        stats: { happiness: 4 },
      }),
    },
  ]),

  cs(7, 'Gang Recruits at the Corner', '🕶️', 'Three older gang members block the spaza door: "Join our street crew, we protect our own." 🕶️', [
    {
      id: 'join_crew',
      label: 'Agree to run errands for them 🕶️',
      jailRisk: 15,
      apply: ({ age }) => ({
        logText: 'They tossed you R300, but teachers noticed your grades tanking immediately 🕶️',
        tone: 'bad',
        stats: { smarts: -10, happiness: -5 },
        moneyDelta: 300,
        violenceDelta: 15,
        schoolBonusDelta: -12,
        jailRisk: age >= 15 ? 15 : 0,
        jailLogText: '🚓 Undercover cops busted the corner drop — you got arrested!',
      }),
    },
    {
      id: 'decline_firmly',
      label: 'Say "I’m focused on school" 📚',
      apply: () => ({
        logText: 'They laughed a bit, let you pass, and you kept your clean record 📚',
        tone: 'good',
        stats: { smarts: 8, happiness: 6 },
        schoolBonusDelta: 5,
      }),
    },
  ]),

  cs(8, 'SAPS Police Search!', '🚓', 'Two SAPS vans screech up outside the corner shop and officers line everyone against the wall! 🚓', [
    {
      id: 'cooperate',
      label: 'Empty pockets calmly 🙌',
      jailRisk: 15,
      apply: ({ smokingAddiction, drugAddiction, age }) =>
        drugAddiction >= 15 || (smokingAddiction >= 30 && age < 18)
          ? {
              logText: 'Eish! Officers found loose smokes / dagga in your pocket and called your parents! 🚓',
              tone: 'bad',
              stats: { happiness: -15, smarts: -5 },
              jailRisk: age >= 15 ? 15 : 0,
              jailLogText: '🚓 Arrested at the spaza raid for illegal possession!',
            }
          : {
              logText: 'Clean pockets! Police nodded and let you go straight home 🚓',
              tone: 'normal',
              stats: { smarts: 4 },
            },
    },
    {
      id: 'bolt_alley',
      label: 'Sprint down the alley 🏃',
      deathRisk: 5,
      apply: ({ age }) => ({
        logText: 'You vaulted a corrugated fence and scraped your shin escaping the search 🏃',
        tone: 'bad',
        stats: { health: -8, happiness: -5 },
        violenceDelta: 5,
        deathRisk: age >= 15 ? 5 : 0,
        deathCause: 'Hit by a speeding car while fleeing a police search',
        deathLogText: '💀 TRAGIC! You ran blindly into main road traffic fleeing SAPS.',
      }),
    },
  ]),

  cs(9, 'Free Chips From Auntie!', '🍟', 'Bra Willie, the spaza owner, smiles: "You always greet nicely — take these free NikNaks!" 🍟', [
    {
      id: 'say_sharp',
      label: 'Say "Sharp Uncle!" & share 😋',
      apply: () => ({
        logText: 'Nothing tastes better than free cheese NikNaks on a sunny Pretoria afternoon 😋',
        tone: 'good',
        stats: { happiness: 10, health: 2 },
      }),
    },
    {
      id: 'offer_help',
      label: 'Help sweep outside first 🧹',
      apply: () => ({
        logText: 'Uncle Willie appreciated your hustle and slipped you R40 plus the chips! 💰',
        tone: 'good',
        stats: { happiness: 12, smarts: 4 },
        moneyDelta: 40,
      }),
    },
  ]),

  cs(10, 'Fight Over R5 Change!', '💵', 'Two guys shove each other by the counter screaming that someone stole R5 change! 💵', [
    {
      id: 'pay_r5',
      label: 'Drop R5 to stop the fight 💸',
      apply: ({ money }) =>
        money >= 5
          ? {
              logText: 'Your R5 peace gesture cooled both guys down — spaza crowd clapped! 👏',
              tone: 'good',
              stats: { happiness: 8, smarts: 6, looks: 4 },
              moneyDelta: -5,
            }
          : {
              logText: 'You stepped back safely while Uncle Willie chased both outside 🏃',
              tone: 'normal',
              stats: { smarts: 2 },
            },
    },
    {
      id: 'jump_in',
      label: 'Jump into the scuffle 👊',
      apply: () => ({
        logText: 'Wild fists flew over R5 — you caught an elbow to the jaw! 🤕',
        tone: 'bad',
        stats: { health: -12, happiness: -6 },
        violenceDelta: 8,
      }),
    },
  ]),

  cs(11, 'Spot Your Crush!', '💘', 'Your crush walks up to the bread fridge looking stressed over short change! 💘', [
    {
      id: 'cover_change',
      label: 'Pay her R20 bread shortfall (-R20) 🍞',
      apply: ({ money }) =>
        money >= 20
          ? {
              logText: 'Smooth gentleman move! Your crush beamed and walked home beside you 💘',
              tone: 'milestone',
              stats: { happiness: 15, looks: 5 },
              moneyDelta: -20,
              relationshipDelta: 18,
            }
          : {
              logText: 'You checked empty pockets awkwardly, though your smile still made them laugh 😅',
              tone: 'normal',
              stats: { happiness: 4 },
            },
    },
    {
      id: 'crack_joke',
      label: 'Crack a funny joke 😂',
      apply: () => ({
        logText: 'Made your crush laugh loud enough for the whole street to hear 😂',
        tone: 'good',
        stats: { happiness: 10 },
        relationshipDelta: 10,
      }),
    },
  ]),

  cs(12, 'Mama Catches You Bunking!', '😱', 'Wait — Mama pulls up outside the spaza during school hours holding shopping bags!! 😱', [
    {
      id: 'apologize_fast',
      label: 'Run up & carry her bags 😅',
      apply: () => ({
        logText: 'Mama gave you a stern lecture all the way back to school, grades took a tiny knock 😅',
        tone: 'bad',
        stats: { happiness: -8, smarts: -2 },
        schoolBonusDelta: -4,
      }),
    },
    {
      id: 'hide_fridge',
      label: 'Duck behind the Coke fridge 🙈',
      apply: () => ({
        logText: 'Heart pounding! You narrowly dodged Mama, though you missed double Maths 🙈',
        tone: 'bad',
        stats: { smarts: -6, happiness: -2 },
        schoolBonusDelta: -8,
      }),
    },
  ], { minAge: 6, maxAge: 18 }),

  cs(13, 'Load Shedding Hits Spaza!', '🕯️', 'Stage 6 Eskom blackout! The spaza lights snap off while the arcade machine freezes mid-game! 🕯️', [
    {
      id: 'sing_amapiano',
      label: 'Start an Amapiano freestyle 🎶',
      apply: () => ({
        logText: 'Everyone started clapping beats on the counter in the dark — pure Mzansi vibes! 🎶',
        tone: 'good',
        stats: { happiness: 12, looks: 4 },
      }),
    },
    {
      id: 'help_candles',
      label: 'Help light candles for R30 🕯️',
      apply: () => ({
        logText: 'Uncle Willie paid you R30 and gave you a warm vetkoek for helping in the dark 🕯️',
        tone: 'good',
        stats: { happiness: 8, smarts: 4 },
        moneyDelta: 30,
      }),
    },
  ]),

  cs(14, 'Found R100 by the Dustbin!', '💸', 'A crisp green R100 note lies folded under an empty Fanta can outside the corner shop! 💸', [
    {
      id: 'pocket_r100',
      label: 'Pocket the R100 🤑',
      apply: () => ({
        logText: 'Lekker! Bought a full kota and saved the rest — best corner chill ever 🤑',
        tone: 'milestone',
        stats: { happiness: 15 },
        moneyDelta: 100,
      }),
    },
    {
      id: 'ask_around',
      label: 'Ask the elderly gogo if she dropped it 🙏',
      apply: () => ({
        logText: 'It WAS Gogo’s taxi money! She blessed you warmly and gave you R20 reward 🙏',
        tone: 'good',
        stats: { happiness: 14, smarts: 6 },
        moneyDelta: 20,
        relationshipDelta: 15,
      }),
    },
  ]),

  cs(15, 'Dare to Steal Sweets!', '🍭', 'Your mischievous friend dares you: "Grab a slab of Cadbury while the cashier looks away!" 🍭', [
    {
      id: 'steal_it',
      label: 'Swipe the chocolate 😈',
      jailRisk: 10,
      apply: ({ age }) =>
        Math.random() < 0.55
          ? {
              logText: 'CAUGHT on CCTV! Security barred you from the spaza and called home 😳',
              tone: 'bad',
              stats: { happiness: -15, smarts: -6 },
              violenceDelta: 6,
              jailRisk: age >= 15 ? 10 : 0,
              jailLogText: '🚓 Caught shoplifting — SAPS booked you for petty theft!',
            }
          : {
              logText: 'Got away with free chocolate, though your conscience feels itchy 🍫',
              tone: 'normal',
              stats: { happiness: 5, smarts: -4 },
              violenceDelta: 4,
            },
    },
    {
      id: 'buy_honestly',
      label: 'Buy a R10 sweet honestly 😊',
      apply: ({ money }) => ({
        logText: 'Paid cleanly and stayed trusted by everyone on the block 😊',
        tone: 'good',
        stats: { smarts: 6, happiness: 5 },
        moneyDelta: money >= 10 ? -10 : 0,
      }),
    },
  ]),

  cs(16, 'Extra-Spicy Kota Challenge!', '🍔', 'The spaza braai master challenges you to eat a triple-chilli Russian & chips kota in 4 minutes! 🌶️', [
    {
      id: 'accept_kota',
      label: 'Devour the chilli kota 🔥',
      apply: () => ({
        logText: 'Mouth ON FIRE!! Tears streaming, but the crowd cheered and gave you R80 prize! 🔥',
        tone: 'good',
        stats: { happiness: 12, health: -4 },
        moneyDelta: 80,
      }),
    },
    {
      id: 'order_mild',
      label: 'Get mild atchar kota (-R35) 😋',
      apply: ({ money }) => ({
        logText: 'Satisfying crispy chips, polony, and cheese without burning your stomach 😋',
        tone: 'good',
        stats: { happiness: 8, health: 3 },
        moneyDelta: money >= 35 ? -35 : 0,
      }),
    },
  ]),

  cs(17, 'Arcade Street Fighter Match', '🕹️', 'Someone drops R5 into the corner shop Street Fighter cabinet and yells "Next challenger!" 🕹️', [
    {
      id: 'challenge_arcade',
      label: 'Play R20 winner-takes-all 🕹️',
      apply: ({ money, smarts }) =>
        smarts >= 55 || Math.random() < 0.55
          ? {
              logText: 'Hadouken!! Three straight KOs — pocketed R40 arcade glory! 🏆',
              tone: 'good',
              stats: { happiness: 12 },
              moneyDelta: 40,
            }
          : {
              logText: 'Got perfected in two rounds and lost R20 in front of the spaza crew 😅',
              tone: 'bad',
              stats: { happiness: -6 },
              moneyDelta: money >= 20 ? -20 : 0,
            },
    },
    {
      id: 'watch_matches',
      label: 'Watch & hype the crowd 👏',
      apply: () => ({
        logText: 'Laughs and shouts all afternoon watching buttons get smashed 👏',
        tone: 'good',
        stats: { happiness: 6 },
      }),
    },
  ]),

  cs(18, 'Skopas & Achaar Queue', '🍿', 'Long queue outside the spaza for fresh warm vetkoek and spicy mango atchar! 🍿', [
    {
      id: 'wait_patiently',
      label: 'Wait & buy two (-R25) 😋',
      apply: ({ money }) => ({
        logText: 'Fresh crispy vetkoek melted in your mouth — worth every minute 😋',
        tone: 'good',
        stats: { happiness: 8, health: 2 },
        moneyDelta: money >= 25 ? -25 : 0,
      }),
    },
    {
      id: 'jump_queue',
      label: 'Skip straight to the front 😤',
      apply: () => ({
        logText: 'Angry aunties roasted you loudly and pushed you out of the line! 😳',
        tone: 'bad',
        stats: { happiness: -8, looks: -3 },
        violenceDelta: 3,
      }),
    },
  ]),

  cs(19, 'Fake R200 Note Hustle', '💵', 'A guy offers you R100 real cash if you buy airtime using his "slightly faded" R200 note! 💵', [
    {
      id: 'refuse_scam',
      label: 'Spot the fake & refuse 🧠',
      apply: () => ({
        logText: 'Clever! That note had no watermark — saved yourself from arrest 🧠',
        tone: 'good',
        stats: { smarts: 10, happiness: 5 },
      }),
    },
    {
      id: 'try_pass_it',
      label: 'Try spend it inside 😬',
      jailRisk: 15,
      apply: ({ age }) => ({
        logText: 'The cashier held it to the UV light and yelled "FAKE NOTE!" Everyone stared! 😳',
        tone: 'bad',
        stats: { happiness: -15, smarts: -5 },
        violenceDelta: 5,
        jailRisk: age >= 15 ? 15 : 0,
        jailLogText: '🚓 Police detained you for trying to pass counterfeit R200 cash!',
      }),
    },
  ]),

  cs(20, 'Airtime Hustle Offer', '📲', 'The spaza owner asks if you want to sell prepaid electricity & Vodacom airtime on commission! 📲', [
    {
      id: 'sell_airtime',
      label: 'Hustle vouchers for 2 hours 💰',
      apply: () => ({
        logText: 'Smart hustle! Sold vouchers to commuters and made R120 clean profit 💰',
        tone: 'good',
        stats: { smarts: 6, happiness: 8 },
        moneyDelta: 120,
      }),
    },
    {
      id: 'chill_instead',
      label: 'Nah, just vibe on the wall 😎',
      apply: () => ({
        logText: 'Chilled in the shade watching taxis roll past 😎',
        tone: 'normal',
        stats: { happiness: 4 },
      }),
    },
  ]),

  cs(21, 'Codeine / Cough Syrup Trend', '🥤', 'Older teens at the corner pour purple cough syrup into Sprite and call it "lean"! 🥤', [
    {
      id: 'sip_lean',
      label: 'Take a sip 🥤',
      deathRisk: 10,
      apply: ({ age }) => ({
        logText: 'Dizzy nausea hit hard — you threw up behind the shop and missed homework 🤮',
        tone: 'bad',
        stats: { health: -15, smarts: -10, happiness: -5 },
        drugDelta: 22,
        schoolBonusDelta: -12,
        deathRisk: age >= 15 ? 10 : 0,
        deathCause: 'Fatal overdose from mixing cough syrup and street alcohol',
        deathLogText: '💀 OVERDOSE! Your breathing stopped behind the corner shop.',
      }),
    },
    {
      id: 'grab_stoney',
      label: 'Stick to icy Stoney Ginger Beer 🍺',
      apply: ({ money }) => ({
        logText: 'Smart choice! That Stoney bite hit cleanly without frying your brain cells 🧠',
        tone: 'good',
        stats: { smarts: 10, health: 3, happiness: 8 },
        moneyDelta: money >= 15 ? -15 : 0,
      }),
    },
  ]),

  cs(22, 'Stray Township Puppy', '🐶', 'A tiny shivering puppy curls up next to the spaza crates begging for a bone! 🐶', [
    {
      id: 'buy_polony',
      label: 'Buy R15 polony slices for it 🐶',
      apply: ({ money }) => ({
        logText: 'The puppy wagged its tail furiously and followed you down the road ❤️',
        tone: 'good',
        stats: { happiness: 14 },
        moneyDelta: money >= 15 ? -15 : 0,
      }),
    },
    {
      id: 'pet_only',
      label: 'Give it gentle head pats 🐾',
      apply: () => ({
        logText: 'Sweet moment petting the little pup in the sun 🐾',
        tone: 'good',
        stats: { happiness: 6 },
      }),
    },
  ]),

  cs(23, 'Vape Pen Pass-Around', '💨', 'Kids from the high school pass around a mango-flavoured disposable vape behind the shop! 💨', [
    {
      id: 'hit_vape',
      label: 'Take a huge puff 💨',
      apply: () => ({
        logText: 'Sweet mango cloud, harsh chest burn — nicotine addiction ticked upward! 💨',
        tone: 'bad',
        stats: { health: -8, smarts: -4, happiness: 4 },
        smokingDelta: 15,
        schoolBonusDelta: -6,
      }),
    },
    {
      id: 'pass_on_vape',
      label: 'Pass on it cleanly 🙅',
      apply: () => ({
        logText: 'Your lungs stayed clean while everyone else coughed hard 🙅',
        tone: 'good',
        stats: { smarts: 6, health: 4, happiness: 5 },
      }),
    },
  ]),

  cs(24, 'Gogo Needs Heavy Groceries Carried', '🛍️', 'An elderly gogo struggles with two giant bags of maize meal outside the spaza! 🛍️', [
    {
      id: 'carry_bags',
      label: 'Carry them to her gate 💪',
      apply: () => ({
        logText: 'Gogo smiled ear-to-ear and insisted on giving you R50 for helping 💪',
        tone: 'good',
        stats: { happiness: 14, health: 4 },
        moneyDelta: 50,
      }),
    },
    {
      id: 'hold_door',
      label: 'Hold the gate open politely 😊',
      apply: () => ({
        logText: 'Nice polite gesture — Gogo said "Bless you my child!" 😊',
        tone: 'good',
        stats: { happiness: 6 },
      }),
    },
  ]),

  cs(25, 'Bouncer-Style Bully Blocks Door', '😠', 'A big bully leans across the spaza entrance taxing kids R10 to walk inside! 😠', [
    {
      id: 'stand_ground',
      label: 'Refuse & shove past 👊',
      apply: () => ({
        logText: 'Brief scuffle at the door — took a bruise, kept your cash, and everyone backed you! 👊',
        tone: 'normal',
        stats: { health: -10, happiness: 6, looks: 4 },
        violenceDelta: 8,
      }),
    },
    {
      id: 'tell_owner',
      label: 'Call Bra Willie out with a broom 🧹',
      apply: () => ({
        logText: 'Bra Willie chased the bully down the road — smart thinking! 🧠',
        tone: 'good',
        stats: { smarts: 8, happiness: 8 },
      }),
    },
  ]),

  cs(26, 'Ice Cream Truck Ringing!', '🍦', 'The neighbourhood soft-serve van pulls right up beside the corner shop! 🍦', [
    {
      id: 'buy_cone',
      label: 'Get chocolate-dipped cone (-R25) 🍦',
      apply: ({ money }) => ({
        logText: 'Pure summer bliss melting under the Pretoria sun 🍦',
        tone: 'good',
        stats: { happiness: 12 },
        moneyDelta: money >= 25 ? -25 : 0,
      }),
    },
    {
      id: 'skip_ice',
      label: 'Save your cash 💰',
      apply: () => ({
        logText: 'Disciplined wallet — kept your Rands tucked safely away 💰',
        tone: 'normal',
        stats: { smarts: 3 },
      }),
    },
  ]),

  cs(27, 'TikTok Dance Filming!', '📱', 'Two girls set up a phone on the milk crates filming an Amapiano challenge! 📱', [
    {
      id: 'join_dance',
      label: 'Jump in & nail the footwork 🕺',
      apply: () => ({
        logText: 'Your smooth pouncing-cat moves blew up the local group chats! 🔥',
        tone: 'good',
        stats: { happiness: 14, looks: 8 },
        relationshipDelta: 10,
      }),
    },
    {
      id: 'watch_smile',
      label: 'Cheer from the shade 👏',
      apply: () => ({
        logText: 'Good laughs watching them nail five retakes 👏',
        tone: 'good',
        stats: { happiness: 6 },
      }),
    },
  ]),

  cs(28, 'Spaza Lotto Scratch Card', '🎟️', 'Bright scratch-and-win cards hang by the till for R20 each! 🎟️', [
    {
      id: 'buy_scratch',
      label: 'Scratch one (-R20) 🎟️',
      apply: ({ money }) => {
        if (money < 20) {
          return { logText: 'Pocket empty, saved yourself from gambling 😅', tone: 'normal', stats: { smarts: 2 } };
        }
        return Math.random() < 0.28
          ? {
              logText: 'DING DING!! Matched three stars and won R250 cash at the till! 🤑',
              tone: 'milestone',
              stats: { happiness: 16 },
              moneyDelta: 230,
            }
          : {
              logText: 'Two stars and a pineapple — lost R20 on silver dust 😅',
              tone: 'bad',
              stats: { happiness: -4 },
              moneyDelta: -20,
            };
      },
    },
    {
      id: 'ignore_cards',
      label: 'Walk past the till 🚶',
      apply: () => ({
        logText: 'Saved R20 for real food instead 🚶',
        tone: 'normal',
        stats: { smarts: 4 },
      }),
    },
  ]),

  cs(29, 'Unloading Delivery Truck', '📦', 'The Clover & Coca-Cola truck driver asks who wants R100 to help offload crates fast! 📦', [
    {
      id: 'offload_crates',
      label: 'Carry heavy crates 💪',
      apply: () => ({
        logText: 'Sweated hard lifting cases, earned R100 cash and strong arms! 💪',
        tone: 'good',
        stats: { health: 6, happiness: 10, looks: 4 },
        moneyDelta: 100,
      }),
    },
    {
      id: 'pass_work',
      label: 'Too hot today, pass ☀️',
      apply: () => ({
        logText: 'Stayed out of the sun sipping cold water ☀️',
        tone: 'normal',
        stats: { happiness: 2 },
      }),
    },
  ]),

  cs(30, 'Gossip About Your Best Mate', '👀', 'Two classmates whisper juicy untrue gossip about your best friend at the corner! 👀', [
    {
      id: 'defend_mate',
      label: 'Shut the rumour down immediately 🛡️',
      apply: () => ({
        logText: 'Loyal! Word got back to your friend and your bond shot way up 🛡️',
        tone: 'good',
        stats: { happiness: 10, smarts: 4 },
        relationshipDelta: 20,
        targetRelation: 'friend',
      }),
    },
    {
      id: 'laugh_along',
      label: 'Giggle & add fuel 😂',
      apply: () => ({
        logText: 'Eish, someone recorded you laughing and your friend got hurt 💔',
        tone: 'bad',
        stats: { happiness: -8 },
        relationshipDelta: -20,
        targetRelation: 'friend',
      }),
    },
  ]),

  cs(31, 'Broken Glass Outside Shop', '🩹', 'Someone smashed a Castle bottle right where toddlers run barefoot! 🩹', [
    {
      id: 'sweep_glass',
      label: 'Borrow broom & sweep it up 🧹',
      apply: () => ({
        logText: 'Prevented sliced feet! Neighbours praised your community spirit 🧹',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
      }),
    },
    {
      id: 'walk_around',
      label: 'Step carefully around it 🚶',
      apply: () => ({
        logText: 'Dodged the glass and kept moving 🚶',
        tone: 'normal',
        stats: { happiness: 1 },
      }),
    },
  ]),

  cs(32, 'Loose Cigarettes On Credit', '🚬', 'The corner hustler whispers: "Take a box on tick, pay me R80 Friday with interest!" 🚬', [
    {
      id: 'take_tick',
      label: 'Take smokes on credit 🚬',
      apply: () => ({
        logText: 'Now you owe street debt AND your smoking addiction surged! 🚬',
        tone: 'bad',
        stats: { health: -10, smarts: -8, happiness: 3 },
        smokingDelta: 20,
        moneyDelta: -80,
        schoolBonusDelta: -10,
      }),
    },
    {
      id: 'say_never',
      label: 'No debt, no smokes! 💪',
      apply: () => ({
        logText: 'Clean lungs and zero street debt — huge win 💪',
        tone: 'good',
        stats: { smarts: 10, happiness: 8 },
        smokingDelta: -5,
      }),
    },
  ]),

  cs(33, 'Free Wi-Fi Outside Shop', '📶', 'The spaza router forgot its password — free high-speed Wi-Fi on the pavement! 📶', [
    {
      id: 'study_notes',
      label: 'Download past exam papers 📚',
      apply: () => ({
        logText: 'Downloaded free revision PDFs for every subject — smart move! 📚',
        tone: 'good',
        stats: { smarts: 12, happiness: 6 },
        schoolBonusDelta: 10,
      }),
    },
    {
      id: 'stream_reels',
      label: 'Binge funny reels for 2 hours 😂',
      apply: () => ({
        logText: 'Tears of laughter on the pavement crates 😂',
        tone: 'good',
        stats: { happiness: 10, smarts: -2 },
      }),
    },
  ]),

  cs(34, 'Rainy Day Bunny Chow', '🍛', 'Sudden Pretoria thunderstorm traps everyone under the spaza awning smelling hot curry! ⛈️', [
    {
      id: 'buy_bunny',
      label: 'Grab quarter mutton bunny (-R45) 🍛',
      apply: ({ money }) => ({
        logText: 'Rich spicy curry inside warm bread while thunder rumbled — heavenly! 🍛',
        tone: 'good',
        stats: { happiness: 14, health: 4 },
        moneyDelta: money >= 45 ? -45 : 0,
      }),
    },
    {
      id: 'wait_rain',
      label: 'Watch lightning till it clears ⚡',
      apply: () => ({
        logText: 'Smelled fresh rain on hot tar before jogging home ⚡',
        tone: 'normal',
        stats: { happiness: 5 },
      }),
    },
  ]),

  cs(35, 'Bicycle Wheelie Show', '🚲', 'Older kids do crazy BMX wheelies outside the corner shop cheering for challengers! 🚲', [
    {
      id: 'try_wheelie',
      label: 'Borrow BMX & pop a wheelie 🚲',
      apply: () =>
        Math.random() < 0.55
          ? {
              logText: 'Rode 30 metres on ONE wheel while the whole spaza roared! 🔥',
              tone: 'good',
              stats: { happiness: 14, looks: 8 },
            }
          : {
              logText: 'Loop-out!! Crashed straight onto your elbow in front of everyone 🤕',
              tone: 'bad',
              stats: { health: -10, happiness: -6 },
            },
    },
    {
      id: 'clap_crowd',
      label: 'Just enjoy the stunts 👏',
      apply: () => ({
        logText: 'Top entertainment right on the street corner 👏',
        tone: 'good',
        stats: { happiness: 6 },
      }),
    },
  ]),

  cs(36, 'Auntie Needs Change for R200', '🪙', 'A stressed commuter needs smaller notes for taxi fare right now! 🪙', [
    {
      id: 'help_change',
      label: 'Swap notes fairly 🤝',
      apply: () => ({
        logText: 'Saved her from missing the last taxi — she gave you R10 thank-you change! 🪙',
        tone: 'good',
        stats: { happiness: 8, smarts: 4 },
        moneyDelta: 10,
      }),
    },
    {
      id: 'say_sorry',
      label: 'No small cash right now 😅',
      apply: () => ({
        logText: 'Pointed her toward the baker next door 😅',
        tone: 'normal',
        stats: { happiness: 1 },
      }),
    },
  ]),

  cs(37, 'Dodgy Energy Pills Offer', '💊', 'A guy selling sunglasses whispers: "Take this energy pill, makes you stay awake 24 hours!" 💊', [
    {
      id: 'swallow_pill',
      label: 'Swallow the mystery pill 💊',
      deathRisk: 15,
      apply: ({ age }) => ({
        logText: 'Chest hammered violently for hours — scary panic attack behind the shop! 🏥',
        tone: 'bad',
        stats: { health: -20, smarts: -8, happiness: -12 },
        drugDelta: 25,
        deathRisk: age >= 15 ? 15 : 0,
        deathCause: 'Fatal reaction to unknown street pills at the corner shop',
        deathLogText: '💀 FATAL REACTION! Your heart failed after swallowing an unknown street pill.',
      }),
    },
    {
      id: 'refuse_pills',
      label: 'Hell no — buy real fruit 🍎',
      apply: ({ money }) => ({
        logText: 'Crisp apple + water gave clean real energy without risking your heart! 🍎',
        tone: 'good',
        stats: { health: 6, smarts: 8, happiness: 6 },
        moneyDelta: money >= 10 ? -10 : 0,
      }),
    },
  ]),

  cs(38, 'Spaza Cat & Rat Chase', '🐈', 'Bra Willie’s fat ginger cat sprints across the mealie meal sacks chasing a massive rat! 🐈', [
    {
      id: 'help_trap',
      label: 'Open the door to shoo it out 🚪',
      apply: () => ({
        logText: 'Mission complete! Everybody laughed so hard tears rolled down 😹',
        tone: 'good',
        stats: { happiness: 10 },
      }),
    },
    {
      id: 'jump_crate',
      label: 'Jump onto a milk crate screaming 😂',
      apply: () => ({
        logText: 'Whole corner clowned your high-pitched scream for twenty minutes 😂',
        tone: 'normal',
        stats: { happiness: 5, looks: -2 },
      }),
    },
  ]),

  cs(39, 'Car Wash Bucket Hustle', '🧽', 'Park-up drivers outside the spaza offer R70 if you rinse dust off their windscreens! 🧽', [
    {
      id: 'wash_cars',
      label: 'Wash 3 cars cleanly 🧽',
      apply: () => ({
        logText: 'Sparkling windscreens and R140 cash in your pocket! 💰',
        tone: 'good',
        stats: { happiness: 10, health: 4 },
        moneyDelta: 140,
      }),
    },
    {
      id: 'relax_instead',
      label: 'Too tired to scrub today 🛋️',
      apply: () => ({
        logText: 'Rested your legs on the low wall 🛋️',
        tone: 'normal',
        stats: { health: 2 },
      }),
    },
  ]),

  cs(40, 'Neighbour Kids Betting Dice', '🎲', 'Teens crouch behind the skip throwing dice for R50 notes! 🎲', [
    {
      id: 'roll_dice',
      label: 'Throw R50 on the concrete 🎲',
      apply: ({ money }) => {
        if (money < 50) {
          return { logText: 'Empty pockets saved you from bad street dice odds 😅', tone: 'normal', stats: { smarts: 3 } };
        }
        return Math.random() < 0.42
          ? {
              logText: 'Double sixes!! Swept R100 off the concrete before dipping! 🤑',
              tone: 'good',
              stats: { happiness: 10 },
              moneyDelta: 100,
            }
          : {
              logText: 'Snake eyes! Lost R50 and arguments flared up fast 😬',
              tone: 'bad',
              stats: { happiness: -8 },
              moneyDelta: -50,
            };
      },
    },
    {
      id: 'stay_smart',
      label: 'Walk past the dice circle 🧠',
      apply: () => ({
        logText: 'Street dice always ends in drama — smart walk-by 🧠',
        tone: 'good',
        stats: { smarts: 6, happiness: 3 },
      }),
    },
  ]),

  cs(41, 'Fresh Magwinya Just Out the Oil', '🍩', 'Hot golden vetkoek just hit the glass tray — steam rising! 🍩', [
    {
      id: 'buy_three',
      label: 'Buy 3 + cheese (-R25) 🍩',
      apply: ({ money }) => ({
        logText: 'Soft pillowy dough + melted cheese — peak Pretoria comfort food 😋',
        tone: 'good',
        stats: { happiness: 11, health: 2 },
        moneyDelta: money >= 25 ? -25 : 0,
      }),
    },
    {
      id: 'buy_one',
      label: 'Just one plain (-R8) 😊',
      apply: ({ money }) => ({
        logText: 'Quick warm snack without spending much 😊',
        tone: 'good',
        stats: { happiness: 6 },
        moneyDelta: money >= 8 ? -8 : 0,
      }),
    },
  ]),

  cs(42, 'Lost Keys Found on Counter', '🔑', 'Someone left shiny BMW car keys on top of the sweet jar! 🔑', [
    {
      id: 'hand_to_owner',
      label: 'Hand keys to Bra Willie safely 🔑',
      apply: () => ({
        logText: 'The frantic driver came running back 5 minutes later and gave you R100 thank-you! 🙏',
        tone: 'milestone',
        stats: { happiness: 14, smarts: 6 },
        moneyDelta: 100,
      }),
    },
    {
      id: 'leave_be',
      label: 'Point them out to the cashier 👉',
      apply: () => ({
        logText: 'Cashier locked them safely behind the till 👍',
        tone: 'good',
        stats: { smarts: 4, happiness: 4 },
      }),
    },
  ]),

  cs(43, 'Skipping Class Warning!', '⚠️', 'Wait — you notice you have been chilling at the spaza instead of studying, and exam week is close! ⚠️', [
    {
      id: 'head_to_books',
      label: 'Leave now & hit the books 📚',
      apply: () => ({
        logText: 'Good wake-up call! Caught up on two whole chapters before supper 📚',
        tone: 'good',
        stats: { smarts: 12, happiness: 4 },
        schoolBonusDelta: 10,
      }),
    },
    {
      id: 'stay_chilling',
      label: 'Stay another 3 hours chilling 😎',
      apply: () => ({
        logText: 'Wasted the whole afternoon doing nothing — grades dropped again! 📉',
        tone: 'bad',
        stats: { smarts: -8, happiness: 2 },
        schoolBonusDelta: -10,
      }),
    },
  ]),

  cs(44, 'Older Brother Shares Wisdom', '🗣️', 'Your older cousin pulls up at the spaza and buys you a cold drink: "Stay off smokes & watch your friends." 🗣️', [
    {
      id: 'listen_advice',
      label: 'Take his advice to heart ❤️',
      apply: () => ({
        logText: 'Real talk hit deep — boosted your focus and cut cravings down ❤️',
        tone: 'good',
        stats: { smarts: 10, happiness: 10 },
        smokingDelta: -12,
        alcoholDelta: -8,
        schoolBonusDelta: 6,
      }),
    },
    {
      id: 'brush_off',
      label: 'Nod & forget it right away 🙄',
      apply: () => ({
        logText: 'You drank the soda and tuned out the lecture 🙄',
        tone: 'normal',
        stats: { happiness: 3 },
      }),
    },
  ]),

  cs(45, 'Spaza Dog Chases Cyclist', '🐕', 'The neighbour’s grumpy boerboel slips its gate and chases everyone onto the shop steps! 🐕', [
    {
      id: 'calm_whistle',
      label: 'Stand still & toss a bone 🦴',
      apply: () => ({
        logText: 'Alpha move! The dog sniffed the snack and trotted right back home 🦴',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
      }),
    },
    {
      id: 'climb_wall',
      label: 'Scramble up the fence fast 🏃',
      apply: () => ({
        logText: 'Tore your sleeve hopping the palisade, heart racing 🏃',
        tone: 'bad',
        stats: { health: -4, looks: -2 },
      }),
    },
  ]),

  cs(46, 'Cheap Knockoff Sneakers Seller', '👟', 'A hawker opens his boot outside the spaza: "Brand new Jordans, R350 last price!" 👟', [
    {
      id: 'buy_fakes',
      label: 'Buy the R350 pair 👟',
      apply: ({ money }) =>
        money >= 350
          ? {
              logText: 'Fresh look for 2 days until the sole peeled right off in class 😂',
              tone: 'bad',
              stats: { looks: 4, smarts: -4, happiness: -4 },
              moneyDelta: -350,
            }
          : {
              logText: 'No cash, dodged fake glue sneakers 😅',
              tone: 'normal',
              stats: { smarts: 2 },
            },
    },
    {
      id: 'pass_boot',
      label: 'Spot the fake logo & walk 🚶',
      apply: () => ({
        logText: 'Saved your cash from falling apart in the rain 🧠',
        tone: 'good',
        stats: { smarts: 6 },
      }),
    },
  ]),

  cs(47, 'Cold Drink Bottle Return Cash', '🍾', 'You notice six empty 2L glass return bottles stacked behind your yard wall near the spaza! 🍾', [
    {
      id: 'return_bottles',
      label: 'Carry them in for deposit 💰',
      apply: () => ({
        logText: 'Turned dusty glass into R45 crisp coins for lunch! 💰',
        tone: 'good',
        stats: { happiness: 8, smarts: 4 },
        moneyDelta: 45,
      }),
    },
    {
      id: 'leave_bottles',
      label: 'Leave them for the recycling uncle ♻️',
      apply: () => ({
        logText: 'Left them neatly outside so the recycling uncle got a nice boost ♻️',
        tone: 'good',
        stats: { happiness: 6 },
      }),
    },
  ]),

  cs(48, 'Heavy Corner Shop Beef', '🔪', 'A drunk local starts shouting threats outside the shop holding a broken glass bottle! 🍾', [
    {
      id: 'back_inside',
      label: 'Step inside & lock grill door 🔒',
      apply: () => ({
        logText: 'Smart safety move — waited inside safely until he stumbled down the street 🔒',
        tone: 'good',
        stats: { smarts: 8, happiness: 2 },
      }),
    },
    {
      id: 'square_up',
      label: 'Step up & confront him 👊',
      deathRisk: 15,
      apply: ({ age }) => ({
        logText: 'Dangerous clash!! You shoved him down, though broken glass sliced your hand (-22 Health) 🩸',
        tone: 'bad',
        stats: { health: -22, happiness: -10 },
        violenceDelta: 15,
        deathRisk: age >= 15 ? 15 : 0,
        deathCause: 'Killed by a broken bottle outside the corner shop',
        deathLogText: '💀 FATAL! The drunk lunged with the broken bottle right at your throat.',
      }),
    },
  ]),

  cs(49, 'Tutoring Little Kids Outside', '📖', 'Two Grade 3 kids sit on milk crates crying over tough Maths sums! 📖', [
    {
      id: 'teach_kids',
      label: 'Sit down & help them solve it 📚',
      apply: () => ({
        logText: 'Explained multiplication with bottle caps — their mum gave you R40 and a hug! 📚',
        tone: 'good',
        stats: { smarts: 10, happiness: 14 },
        moneyDelta: 40,
        schoolBonusDelta: 6,
      }),
    },
    {
      id: 'encourage_them',
      label: 'Give them a quick hint 😊',
      apply: () => ({
        logText: 'Their eyes lit up when they got the answer! 😊',
        tone: 'good',
        stats: { smarts: 4, happiness: 6 },
      }),
    },
  ]),

  cs(50, 'Late-Night Spaza Robbery Scare!', '🚨', 'Just as Bra Willie counts cash at dusk, two guys in hoodies eye the open till nervously! 🚨', [
    {
      id: 'warn_willie',
      label: 'Alert Willie casually & lock up 🧠',
      apply: () => ({
        logText: 'Sharp eyes! Bra Willie dropped the shutter just in time and gave you R150 reward! 💰',
        tone: 'milestone',
        stats: { smarts: 10, happiness: 14 },
        moneyDelta: 150,
      }),
    },
    {
      id: 'act_hero',
      label: 'Block the door with a broom 🧹',
      deathRisk: 20,
      apply: ({ age }) => ({
        logText: 'Risky standoff!! They bolted when sirens wailed nearby, leaving you bruised (-20 Health) 😰',
        tone: 'bad',
        stats: { health: -20, happiness: -5 },
        violenceDelta: 12,
        deathRisk: age >= 15 ? 20 : 0,
        deathCause: 'Shot during a spaza shop robbery',
        deathLogText: '💀 FATAL! One of the hooded robbers panicked and fired at the door.',
      }),
    },
    {
      id: 'slip_home',
      label: 'Quietly leave & call police 🚓',
      apply: () => ({
        logText: 'Dialed 10111 from safe cover down the road — patrol arrived in minutes 🚓',
        tone: 'good',
        stats: { smarts: 10, happiness: 8 },
      }),
    },
  ]),
];
