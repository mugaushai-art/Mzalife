import { LifeEventDilemma, PlayerCharacter } from './types';

export const MZANSI_DILEMMAS: LifeEventDilemma[] = [
  // ================= CHILDHOOD (3 - 12) =================
  {
    id: 'tuckshop_chappies',
    title: 'The Tuckshop Hustle',
    category: 'Primary School',
    description: 'You found a R20 note near the school netball court right before break. The tuckshop has warm pies and Chappies.',
    minAge: 6,
    maxAge: 12,
    choices: [
      {
        id: 'hand_in',
        label: 'Hand it in to the teacher',
        sublabel: 'Honesty first (+Karma, +Smarts)',
        resolve: () => ({
          logText: 'You handed the R20 note to Mrs. Dlamini at the staffroom. The principal praised your integrity at assembly.',
          tone: 'positive',
          statDeltas: { karma: 10, smarts: 2, happiness: 4 },
        }),
      },
      {
        id: 'buy_treats',
        label: 'Buy NikNaks, fizzers, and a pie',
        sublabel: 'Share with your best mates (+Happiness)',
        resolve: () => ({
          logText: 'You shouted your friends to NikNaks and cream soda at the tuckshop. Best break time of the term.',
          tone: 'positive',
          statDeltas: { happiness: 8, karma: -3, health: -2 },
        }),
      },
      {
        id: 'save_money',
        label: 'Slip it into your pocket for later',
        sublabel: 'Keep the cash (+R20)',
        resolve: () => ({
          logText: 'You tucked the R20 into your school sock and saved it in your tin bank at home.',
          tone: 'neutral',
          moneyDelta: 20,
          statDeltas: { karma: -2 },
        }),
      },
    ],
  },
  {
    id: 'pronutro_vs_pap',
    title: 'Saturday Morning Cartoons',
    category: 'Childhood',
    description: 'It is 7:00 AM on a chilly Saturday morning. Your cousins want to play street soccer outside before the sun gets too hot.',
    minAge: 5,
    maxAge: 11,
    choices: [
      {
        id: 'play_diski',
        label: 'Play 5-a-side street diski',
        sublabel: 'Use two bricks as goalposts (+Health, +Happiness)',
        resolve: () => ({
          logText: 'You scored a top-corner volley barefoot on the tarmac and only scraped one knee.',
          tone: 'positive',
          statDeltas: { health: 6, happiness: 7, looks: 1 },
        }),
      },
      {
        id: 'watch_tv',
        label: 'Stay inside with tea and rusks',
        sublabel: 'Read comics and watch cartoons (+Smarts)',
        resolve: () => ({
          logText: 'You stayed cozy inside dipping Ouma rusks in rooibos tea and reading encyclopedias.',
          tone: 'neutral',
          statDeltas: { smarts: 4, happiness: 3 },
        }),
      },
    ],
  },
  {
    id: 'hadeda_wake',
    title: 'The 5 AM Hadeda Choir',
    category: 'Neighbourhood',
    description: 'A pair of hadedas has nested in the fever tree right outside your bedroom window and screams HAA-HAA-HAA every dawn.',
    minAge: 4,
    maxAge: 15,
    choices: [
      {
        id: 'shoo_them',
        label: 'Wave a broom out the window',
        sublabel: 'Try to chase them off',
        resolve: () => ({
          logText: 'The hadedas stared you down and screamed even louder before gliding onto the neighbour’s roof.',
          tone: 'neutral',
          statDeltas: { happiness: -2, health: 1 },
        }),
      },
      {
        id: 'learn_birdcall',
        label: 'Accept your alarm clock',
        sublabel: 'Wake up early and study (+Smarts)',
        resolve: () => ({
          logText: 'You embraced the 5 AM wake-up call and used the quiet morning hours to finish homework early.',
          tone: 'positive',
          statDeltas: { smarts: 5, karma: 2 },
        }),
      },
    ],
  },
  {
    id: 'school_bully_lunch',
    title: 'Playground Shakedown',
    category: 'School',
    description: 'An older kid in Grade 7 demands the polony sandwich and juice box out of your lunchbox.',
    minAge: 7,
    maxAge: 13,
    choices: [
      {
        id: 'stand_ground',
        label: 'Stand your ground and refuse',
        sublabel: 'Risk a scuffle',
        resolve: (p) => {
          const wins = p.stats.health + p.stats.looks > 105 || Math.random() > 0.45;
          return wins
            ? {
                logText: 'You refused to back down and shoved him off. He walked away muttering, and the whole quad saw it.',
                tone: 'positive',
                statDeltas: { happiness: 7, looks: 2, health: -2 },
              }
            : {
                logText: 'He pushed you into the dust and took your sandwich anyway. You got a bruised elbow and a detention warning.',
                tone: 'warning',
                statDeltas: { health: -7, happiness: -8 },
              };
        },
      },
      {
        id: 'report_prefect',
        label: 'Report him to the Head Prefect',
        sublabel: 'Go through school channels',
        resolve: () => ({
          logText: 'The prefect stepped in immediately and banned the bully from the tuckshop quad for two weeks.',
          tone: 'positive',
          statDeltas: { smarts: 2, happiness: 3 },
        }),
      },
    ],
  },

  // ================= TEEN & MATRIC (13 - 18) =================
  {
    id: 'matric_dance_outfit',
    title: 'Matric Dance Preparations',
    category: 'High School',
    description: 'Your Matric Dance is next month! Everyone is talking about custom suits, couture dresses, and arriving in a flashy ride.',
    minAge: 17,
    maxAge: 18,
    choices: [
      {
        id: 'go_all_out',
        label: 'Splurge on a designer look',
        sublabel: 'Costs R 4,500 if you have it, or work odd jobs',
        minCashRequired: 4500,
        resolve: () => ({
          logText: 'You stepped onto the red carpet looking like a Sandton magazine cover. Your photos went viral on WhatsApp statuses.',
          tone: 'milestone',
          moneyDelta: -4500,
          statDeltas: { looks: 8, happiness: 12 },
        }),
      },
      {
        id: 'borrow_stylish',
        label: 'Tailor a sharp affordable outfit',
        sublabel: 'Smart budget move (-R 800)',
        minCashRequired: 800,
        resolve: () => ({
          logText: 'A local tailor tailored your outfit to perfection. You danced until midnight and kept your savings intact.',
          tone: 'positive',
          moneyDelta: -800,
          statDeltas: { looks: 4, happiness: 9, smarts: 2 },
        }),
      },
      {
        id: 'skip_dance',
        label: 'Skip the dance and study for Prelims',
        sublabel: 'Focus on university exemption (+Smarts)',
        resolve: () => ({
          logText: 'While everyone posted mirror selfies, you drilled past Maths and Physical Sciences papers.',
          tone: 'neutral',
          statDeltas: { smarts: 8, happiness: -4 },
        }),
      },
    ],
  },
  {
    id: 'teen_taxi_front',
    title: 'Front Seat of the Quantum',
    category: 'Commute',
    description: 'You hopped into a packed minibus taxi on your way home from school and ended up in the front passenger seat!',
    minAge: 14,
    maxAge: 28,
    choices: [
      {
        id: 'handle_fares',
        label: 'Collect and count the taxi fares',
        sublabel: 'Mental arithmetic under pressure (+Smarts)',
        resolve: () => ({
          logText: 'You sorted R10s, R20s, and R5 coins without missing a single cent of change. Even the driver gave you a nod.',
          tone: 'positive',
          statDeltas: { smarts: 4, happiness: 4 },
        }),
      },
      {
        id: 'mess_up_change',
        label: 'Panic and pass the bundle back',
        sublabel: 'Let the back row figure it out',
        resolve: () => ({
          logText: 'Everyone in the taxi groaned as you fumbled the coins and passed the whole stack back to row two.',
          tone: 'warning',
          statDeltas: { happiness: -3 },
        }),
      },
    ],
  },
  {
    id: 'teen_braai_weekend',
    title: 'Long Weekend Shisa Nyama',
    category: 'Social',
    description: 'Friends invited you to a Saturday afternoon braai where older cousins brought hubbly and loud amapiano speakers.',
    minAge: 15,
    maxAge: 19,
    choices: [
      {
        id: 'man_the_fire',
        label: 'Take charge of the braai stand',
        sublabel: 'Learn proper tongs technique (+Happiness)',
        resolve: () => ({
          logText: 'You kept the coals even, nailed the pap and chakalaka timing, and earned the nickname Braai Boss.',
          tone: 'positive',
          statDeltas: { happiness: 8, karma: 3 },
          grantBadge: 'braai_master',
        }),
      },
      {
        id: 'party_hard',
        label: 'Go wild with the hubbly and drinks',
        sublabel: 'Live dangerously (-Health)',
        resolve: () => ({
          logText: 'You coughed half the night and got grounded by your parents when you stumbled home smelling of charcoal and cherry smoke.',
          tone: 'warning',
          statDeltas: { health: -7, happiness: 3, smarts: -2 },
        }),
      },
    ],
  },

  // ================= ADULT & SOUTH AFRICAN LIFE (18+) =================
  {
    id: 'loadshedding_stage6',
    title: 'Eskom Announces Stage 6',
    category: 'Infrastructure',
    description: 'Stage 6 load shedding just dropped with 4-hour blocks! Your phone is on 9% and your work deadline is tonight.',
    minAge: 19,
    maxAge: 75,
    condition: (p) => !p.hasSolarInverter,
    choices: [
      {
        id: 'buy_inverter',
        label: 'Buy a lithium inverter & solar setup',
        sublabel: 'Never sit in the dark again (-R 26,000)',
        minCashRequired: 26000,
        resolve: () => ({
          logText: 'You installed a crisp 5kW inverter and lithium battery. Your Wi-Fi stayed on while the whole street went dark.',
          tone: 'milestone',
          moneyDelta: -26000,
          statDeltas: { happiness: 12, health: 2 },
          addFlag: 'SOLAR_INSTALLED',
          grantBadge: 'stage6_survivor',
        }),
      },
      {
        id: 'cafe_hustle',
        label: 'Camp at a generator-powered coffee shop',
        sublabel: 'Buy flat whites and use their Wi-Fi (-R 220)',
        minCashRequired: 220,
        resolve: () => ({
          logText: 'You found the last plug point at Vida e Caffè, finished your work before deadline, and made a neat new contact.',
          tone: 'positive',
          moneyDelta: -220,
          statDeltas: { smarts: 3, happiness: 2 },
        }),
      },
      {
        id: 'candles_braai',
        label: 'Light candles and cook on the braai',
        sublabel: 'Wait out the 4 hours offline',
        resolve: () => ({
          logText: 'You missed your evening emails and ate cold cereal by phone torchlight, though the neighbourhood stars looked incredible.',
          tone: 'warning',
          statDeltas: { happiness: -4 },
        }),
      },
    ],
  },
  {
    id: 'home_affairs_queue',
    title: 'Home Affairs Smart ID Renewal',
    category: 'Bureaucracy',
    description: 'Your Smart ID card got cracked and your passport expires soon. You need to visit the Department of Home Affairs.',
    minAge: 18,
    maxAge: 80,
    choices: [
      {
        id: 'ehome_bank',
        label: 'Book an eHomeAffairs bank branch slot',
        sublabel: 'Pay admin fee & skip the 4 AM queue (-R 340)',
        minCashRequired: 340,
        resolve: () => ({
          logText: 'You walked into the bank branch at 10:00 AM, smiled for biometrics, and walked out 25 minutes later.',
          tone: 'positive',
          moneyDelta: -340,
          statDeltas: { happiness: 6 },
        }),
      },
      {
        id: 'camp_4am',
        label: 'Arrive at 4:30 AM with a camping chair',
        sublabel: 'Save cash (-R 140) and brave "System Offline"',
        minCashRequired: 140,
        resolve: () => {
          const offline = Math.random() < 0.35;
          return offline
            ? {
                logText: 'After 5 hours in the queue, the official shouted "System is offline!" You went home sunburnt and empty-handed.',
                tone: 'danger',
                moneyDelta: -140,
                statDeltas: { happiness: -10, health: -2 },
              }
            : {
                logText: 'You made friends with three strangers over flasks of coffee and got your slip stamped by noon!',
                tone: 'positive',
                moneyDelta: -140,
                statDeltas: { happiness: 3, karma: 2 },
              };
        },
      },
    ],
  },
  {
    id: 'sars_audit_letter',
    title: 'SARS eFiling Notification',
    category: 'Finance',
    description: 'You received an SMS from SARS regarding your annual tax assessment and side income declarations.',
    minAge: 21,
    maxAge: 75,
    choices: [
      {
        id: 'honest_filing',
        label: 'Submit full receipts and logbook',
        sublabel: 'Play it strictly by the book',
        resolve: () => {
          const refund = Math.random() > 0.45;
          return refund
            ? {
                logText: 'SARS approved your medical and home-office deductions! A pleasant tax refund landed in your account.',
                tone: 'positive',
                moneyDelta: 7400,
                statDeltas: { happiness: 8, karma: 4 },
              }
            : {
                logText: 'Your assessment balanced cleanly with zero penalties. Peace of mind achieved.',
                tone: 'neutral',
                statDeltas: { smarts: 2, karma: 3 },
              };
        },
      },
      {
        id: 'wing_it',
        label: 'Guess the numbers and claim extra',
        sublabel: 'Risk an audit penalty',
        resolve: () => {
          const caught = Math.random() < 0.55;
          return caught
            ? {
                logText: 'SARS flagged your return for verification and slapped you with an administrative understatement penalty!',
                tone: 'danger',
                moneyDelta: -9500,
                statDeltas: { happiness: -9, karma: -6 },
              }
            : {
                logText: 'Your questionable deductions slipped through auto-assessment. You pocketed extra cash.',
                tone: 'warning',
                moneyDelta: 5200,
                statDeltas: { karma: -8 },
              };
        },
      },
    ],
  },
  {
    id: 'traffic_metro_stop',
    title: 'Metro Police Roadblock',
    category: 'On the Road',
    description: 'Traffic officers flagged you down on the M1/N1 for a slightly expired license disc and a dusty number plate.',
    minAge: 19,
    maxAge: 78,
    condition: (p) => p.vehicles.length > 0,
    choices: [
      {
        id: 'accept_fine',
        label: 'Accept the official R 1,000 AARTO fine',
        sublabel: 'Stay clean and pay properly (-R 1,000)',
        minCashRequired: 1000,
        resolve: () => ({
          logText: 'You politely accepted the ticket, renewed your disc online the same afternoon, and kept your integrity intact.',
          tone: 'neutral',
          moneyDelta: -1000,
          statDeltas: { karma: 5, happiness: -3 },
        }),
      },
      {
        id: 'offer_cold_drink',
        label: 'Offer "Cold Drink" money (Bribe)',
        sublabel: 'High risk of undercover anti-corruption arrest',
        minCashRequired: 300,
        resolve: () => {
          const sting = Math.random() < 0.3;
          return sting
            ? {
                logText: 'Bad luck — an anti-corruption unit was filming the roadblock! You were arrested on the spot for bribery.',
                tone: 'danger',
                triggerArrest: { charge: 'Bribery of a Metro Officer', years: 1, fine: 12000 },
              }
            : {
                logText: 'You slipped R300 inside your folded driver’s license. The officer winked and waved you through.',
                tone: 'warning',
                moneyDelta: -300,
                statDeltas: { karma: -12 },
              };
        },
      },
    ],
  },
  {
    id: 'black_tax_request',
    title: 'Family WhatsApp Call',
    category: 'Family',
    description: 'Your younger cousin needs R 6,500 for university registration fees and your aunt’s geyser just burst.',
    minAge: 22,
    maxAge: 68,
    choices: [
      {
        id: 'help_family',
        label: 'Send eWallet & cover the registration',
        sublabel: 'Support the family (-R 6,500, +Karma, +Family bonds)',
        minCashRequired: 6500,
        resolve: () => ({
          logText: 'You sent the eWallet immediately. Your grandmother called praying blessings over your career and household.',
          tone: 'positive',
          moneyDelta: -6500,
          statDeltas: { karma: 14, happiness: 6 },
        }),
      },
      {
        id: 'send_half',
        label: 'Contribute R 2,000 and set a boundary',
        sublabel: 'Balanced support (-R 2,000)',
        minCashRequired: 2000,
        resolve: () => ({
          logText: 'You explained your own monthly bond and expenses, sent R 2,000, and helped them apply for a bursary.',
          tone: 'neutral',
          moneyDelta: -2000,
          statDeltas: { karma: 5, smarts: 2 },
        }),
      },
      {
        id: 'decline_politely',
        label: 'Say your budget is completely maxed out',
        sublabel: 'Protect your savings',
        resolve: () => ({
          logText: 'The family group chat went icy quiet for three weeks, though your emergency fund stayed untouched.',
          tone: 'warning',
          statDeltas: { karma: -5, happiness: -5 },
        }),
      },
    ],
  },
  {
    id: 'pothole_hazard',
    title: 'The Monster Pothole',
    category: 'On the Road',
    description: 'During a Highveld thunderstorm, a puddle hid a pothole deep enough to swallow a wheelbarrow.',
    minAge: 18,
    maxAge: 80,
    condition: (p) => p.vehicles.length > 0,
    choices: [
      {
        id: 'fix_rim',
        label: 'Replace the cracked rim and tyre',
        sublabel: 'Visit Tiger Wheel & Tyre (-R 4,200)',
        minCashRequired: 4200,
        resolve: () => ({
          logText: 'You bought a fresh tyre and got wheel alignment sorted while sipping bad waiting-room coffee.',
          tone: 'warning',
          moneyDelta: -4200,
          statDeltas: { happiness: -3 },
        }),
      },
      {
        id: 'put_marie_biscuit',
        label: 'Drive on the skinny spare wheel for weeks',
        sublabel: 'Save cash for now (-Health risk)',
        resolve: () => ({
          logText: 'You limped around town at 60 km/h on the tiny spare until a friendly mechanic insisted on patching your old tyre for R450.',
          tone: 'warning',
          moneyDelta: -450,
          statDeltas: { looks: -2, happiness: -4 },
        }),
      },
    ],
  },
  {
    id: 'springbok_final',
    title: 'Bokke Match Day Vibe',
    category: 'Culture & Sport',
    description: 'The Springboks are playing in a massive Test match! The entire country is wearing green and gold.',
    minAge: 12,
    maxAge: 90,
    choices: [
      {
        id: 'fanzone_braai',
        label: 'Host a noisy green-and-gold braai',
        sublabel: 'Boerewors, pap, and last-minute penalties (-R 650)',
        minCashRequired: 650,
        resolve: () => ({
          logText: 'South Africa won by a single point in the 79th minute! You hugged strangers and lost your voice cheering.',
          tone: 'milestone',
          moneyDelta: -650,
          statDeltas: { happiness: 14, karma: 2 },
        }),
      },
      {
        id: 'watch_home',
        label: 'Watch quietly at home on stream',
        sublabel: 'Enjoy the tension for free',
        resolve: () => ({
          logText: 'Your heart rate hit 140 bpm during the final scrum, and the victory made your whole week.',
          tone: 'positive',
          statDeltas: { happiness: 8 },
        }),
      },
    ],
  },
  {
    id: 'kruger_safari_encounter',
    title: 'Kruger National Park Detour',
    category: 'Travel',
    description: 'On a road trip near Skukuza, a massive bull elephant stepped onto the tar road 20 metres ahead and flapped his ears.',
    minAge: 10,
    maxAge: 85,
    choices: [
      {
        id: 'reverse_quietly',
        label: 'Turn off the engine and slowly reverse',
        sublabel: 'Respect wildlife space (+Smarts, +Happiness)',
        resolve: () => ({
          logText: 'The bull strolled past your window close enough to hear his breathing. A core Mzansi memory.',
          tone: 'milestone',
          statDeltas: { happiness: 10, smarts: 3 },
        }),
      },
      {
        id: 'honk_horn',
        label: 'Flash headlights and rev the engine',
        sublabel: 'Terrible idea',
        resolve: () => ({
          logText: 'The elephant charged and dented your bonnet before SANParks rangers fined you R 3,500 for harassing wildlife.',
          tone: 'danger',
          moneyDelta: -3500,
          statDeltas: { health: -6, happiness: -8, smarts: -4 },
        }),
      },
    ],
  },
  {
    id: 'stokvel_invite',
    title: 'Neighbourhood Grocery & Cash Stokvel',
    category: 'Community Finance',
    description: 'Twelve trusted colleagues and neighbours are starting a R 2,000 annual stokvel rotation.',
    minAge: 23,
    maxAge: 75,
    choices: [
      {
        id: 'join_stokvel',
        label: 'Join and commit R 2,000',
        sublabel: 'Earn community trust & December payout',
        minCashRequired: 2000,
        resolve: () => {
          const payout = Math.random() > 0.12 ? 3200 : 1200;
          return payout > 2000
            ? {
                logText: `Your stokvel month arrived right before Festive Season! You walked away with R ${payout.toLocaleString()} and massive groceries.`,
                tone: 'positive',
                moneyDelta: payout - 2000,
                statDeltas: { happiness: 8, karma: 4 },
              }
            : {
                logText: 'One member vanished before paying their last share, so everyone took a slight haircut on the payout.',
                tone: 'warning',
                moneyDelta: payout - 2000,
                statDeltas: { happiness: -4 },
              };
        },
      },
      {
        id: 'skip_stokvel',
        label: 'Keep your money in your own bank',
        sublabel: 'Avoid group risk',
        resolve: () => ({
          logText: 'You politely declined and kept your savings in a tax-free account.',
          tone: 'neutral',
          statDeltas: { smarts: 1 },
        }),
      },
    ],
  },
  {
    id: 'car_guard_encounter',
    title: 'Shopping Centre Car Guard',
    category: 'Daily Life',
    description: 'You return to your car at the mall with heavy Woolworths bags. The car guard in a neon vest helped reverse you out safely.',
    minAge: 18,
    maxAge: 85,
    condition: (p) => p.vehicles.length > 0,
    choices: [
      {
        id: 'tip_r20',
        label: 'Give him R 20 and a warm greeting',
        sublabel: 'Ubuntu spirit (+Karma, +Happiness)',
        minCashRequired: 20,
        resolve: () => ({
          logText: '"Sharp my boss, travel safe!" His smile lit up the whole parking lot.',
          tone: 'positive',
          moneyDelta: -20,
          statDeltas: { karma: 5, happiness: 3 },
        }),
      },
      {
        id: 'pretend_no_cash',
        label: 'Say "Sorry brother, no cash today"',
        sublabel: 'Keep moving',
        resolve: () => ({
          logText: 'You tapped your card inside and drove off feeling a tiny pang of guilt.',
          tone: 'neutral',
          statDeltas: { karma: -1 },
        }),
      },
    ],
  },
  {
    id: 'amapiano_viral_clip',
    title: 'Viral TikTok Dance Challenge',
    category: 'Pop Culture',
    description: 'Your friend filmed you doing the Mnike / Tshwala Bam step at a backyard Sunday chill and wants to upload it.',
    minAge: 15,
    maxAge: 42,
    choices: [
      {
        id: 'post_public',
        label: 'Post it and tag local DJs',
        sublabel: 'Chase viral Mzansi clout (+Fame)',
        resolve: () => {
          const hitsBig = Math.random() > 0.45;
          return hitsBig
            ? {
                logText: 'Your clip hit 1.4 million views overnight! A local streetwear brand sent you R 8,000 for a promo reel.',
                tone: 'milestone',
                moneyDelta: 8000,
                statDeltas: { fame: 14, happiness: 10, looks: 2 },
              }
            : {
                logText: 'It got 1,200 views and a few funny comments from your cousins, but didn’t break the algorithm.',
                tone: 'neutral',
                statDeltas: { fame: 2, happiness: 3 },
              };
        },
      },
      {
        id: 'keep_private',
        label: 'Keep it in the close-friends group chat',
        sublabel: 'Stay low-key',
        resolve: () => ({
          logText: 'You laughed over the video privately and avoided internet drama.',
          tone: 'neutral',
          statDeltas: { happiness: 2 },
        }),
      },
    ],
  },
  {
    id: 'clinic_vs_discovery',
    title: 'Nasty Highveld Flu & Fever',
    category: 'Health',
    description: 'You woke up with a pounding fever and chest congestion right in the middle of July.',
    minAge: 18,
    maxAge: 90,
    choices: [
      {
        id: 'private_gp',
        label: 'See a private GP and get proper meds',
        sublabel: 'Free with Medical Aid, or R 950 cash',
        resolve: (p) => {
          const cost = p.hasMedicalAid ? 0 : 950;
          if (!p.hasMedicalAid && p.bankBalance < 950) {
            return {
              logText: 'You couldn’t afford the private GP, so you queued at the public clinic and slowly recovered after a rough week.',
              tone: 'warning',
              statDeltas: { health: -4, happiness: -4 },
            };
          }
          return {
            logText: p.hasMedicalAid
              ? 'Your medical aid covered the GP visit and antibiotics in full. You bounced back in three days.'
              : 'You paid R 950 out of pocket for a private doctor and recovered swiftly.',
            tone: 'positive',
            moneyDelta: -cost,
            statDeltas: { health: 9, happiness: 2 },
          };
        },
      },
      {
        id: 'ginger_garlic',
        label: 'Drink boiled ginger, lemon, and Lengana tea',
        sublabel: 'Trust gogo’s remedy and tough it out',
        resolve: () => {
          const worked = Math.random() > 0.35;
          return worked
            ? {
                logText: 'Gogo’s strong ginger-garlic brew cleared your sinuses like rocket fuel!',
                tone: 'positive',
                statDeltas: { health: 4, happiness: 3 },
              }
            : {
                logText: 'The flu turned into stubborn bronchitis that lingered for a month.',
                tone: 'danger',
                statDeltas: { health: -11, happiness: -6 },
              };
        },
      },
    ],
  },
  {
    id: 'estate_planning_elder',
    title: 'Sunday Family Imbizo',
    category: 'Elder Wisdom',
    description: 'Your grandchildren gathered on the stoep asking about family history, old photographs, and how you built your life.',
    minAge: 60,
    maxAge: 105,
    choices: [
      {
        id: 'share_stories',
        label: 'Tell stories over rooibos and koeksisters',
        sublabel: 'Pass on wisdom (+Happiness, +Karma)',
        resolve: () => ({
          logText: 'You spent the golden afternoon sharing memories from your youth. The whole family left feeling deeply connected.',
          tone: 'milestone',
          statDeltas: { happiness: 12, karma: 8, health: 2 },
        }),
      },
      {
        id: 'gift_grandkids',
        label: 'Slip each grandchild R 500 quietly',
        sublabel: 'Classic gogo/mkhulu move (-R 1,500)',
        minCashRequired: 1500,
        resolve: () => ({
          logText: 'You folded R 500 notes into their hands before they got in the car. "Don’t tell your mother!"',
          tone: 'positive',
          moneyDelta: -1500,
          statDeltas: { happiness: 14, karma: 10 },
        }),
      },
    ],
  },
];

export const PASSIVE_YEAR_EVENTS: {
  minAge: number;
  maxAge: number;
  text: string;
  tone: 'neutral' | 'positive' | 'warning';
  statDeltas?: { happiness?: number; health?: number; smarts?: number; looks?: number };
}[] = [
  { minAge: 1, maxAge: 4, text: 'You tried your first spoonful of warm Pronutro and smiled from ear to ear.', tone: 'positive', statDeltas: { happiness: 3, health: 2 } },
  { minAge: 2, maxAge: 5, text: 'You chased guinea fowl across the garden until you tripped over the hosepipe.', tone: 'neutral', statDeltas: { happiness: 2 } },
  { minAge: 6, maxAge: 12, text: 'You mastered seven-stones and skip-rope games during break time.', tone: 'positive', statDeltas: { health: 3, happiness: 3 } },
  { minAge: 7, maxAge: 13, text: 'You came third in the school athletics 100m sprint on a scorching afternoon.', tone: 'positive', statDeltas: { health: 2, happiness: 4 } },
  { minAge: 13, maxAge: 17, text: 'You spent Friday evenings arguing over Top 10 Amapiano tracks and high school rugby fixtures.', tone: 'neutral', statDeltas: { happiness: 2 } },
  { minAge: 14, maxAge: 18, text: 'You pulled an all-nighter before June exams fuelled by Milo and toasted cheese.', tone: 'neutral', statDeltas: { smarts: 3, health: -1 } },
  { minAge: 18, maxAge: 35, text: 'You celebrated Heritage Day on 24 September around smoky coals with friends.', tone: 'positive', statDeltas: { happiness: 4 } },
  { minAge: 20, maxAge: 50, text: 'Fuel prices jumped again on the first Wednesday of the month, making everyone sigh at the Engen.', tone: 'warning', statDeltas: { happiness: -2 } },
  { minAge: 22, maxAge: 60, text: 'You watched a dramatic Highveld summer thunderstorm roll in with violet lightning.', tone: 'positive', statDeltas: { happiness: 3 } },
  { minAge: 25, maxAge: 65, text: 'You took a peaceful Sunday stroll along the promenade / park and cleared your head.', tone: 'positive', statDeltas: { health: 3, happiness: 3 } },
  { minAge: 40, maxAge: 85, text: 'Your lower back politely reminded you not to lift heavy braai wood bags alone.', tone: 'warning', statDeltas: { health: -2 } },
  { minAge: 60, maxAge: 105, text: 'You enjoyed quiet mornings listening to SAFM radio with fresh rusks.', tone: 'positive', statDeltas: { happiness: 4 } },
];
