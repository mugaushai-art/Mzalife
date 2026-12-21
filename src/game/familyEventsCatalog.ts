import type {
  DomesticEventCategory,
  DomesticEventChoice,
  DomesticEventTemplate,
} from './familyTypes';

const FEATURED_DOMESTIC_EVENTS: DomesticEventTemplate[] = [
  {
    id: 'cohab_move_in_proposal',
    category: 'cohabitation',
    title: 'Building A Home Together',
    emoji: '🏠',
    priority: 9,
    probability: 0.45,
    cooldownPeriods: 6,
    requiresPartner: true,
    storyTemplate: '{{partner}} believes it is time to build a home together at {{home}}. They ask how you want to take this next step.',
    choices: [
      {
        id: 'accept_move_in',
        label: 'Accept The Proposal',
        sublabel: 'Move in together · Shared bills, rules & chores unlock',
        outcomeText: '{{partner}} moved into {{home}} with you! Your household is now official.',
        trustDelta: 10,
        affectionDelta: 14,
        respectDelta: 8,
        satisfactionDelta: 15,
        stabilityDelta: 10,
        triggerCohabitation: true,
        memoryCategory: 'cohabitation',
        memoryImpact: 'positive',
        memoryPersistent: true,
        tone: 'milestone',
      },
      {
        id: 'discuss_finances_first',
        label: 'Discuss Financial Arrangements First',
        sublabel: 'Respect +10, Trust +8 · Agree on fair split',
        outcomeText: 'You and {{partner}} mapped out rent, electricity, and groceries honestly before moving in.',
        trustDelta: 8,
        respectDelta: 10,
        satisfactionDelta: 8,
        triggerCohabitation: true,
        memoryCategory: 'cohabitation',
        memoryImpact: 'positive',
        memoryPersistent: true,
        tone: 'good',
      },
      {
        id: 'delay_move_in',
        label: 'Delay Moving In',
        sublabel: 'Satisfaction -6, Patience tested',
        outcomeText: '{{partner}} understood your hesitation, though they looked a bit disappointed.',
        satisfactionDelta: -6,
        affectionDelta: -4,
        memoryCategory: 'argument',
        memoryImpact: 'negative',
        tone: 'normal',
      },
      {
        id: 'decline_respectfully',
        label: 'Decline Respectfully',
        sublabel: 'Stay separate · Respect +2, Affection -10',
        outcomeText: 'You explained you need your own space right now. {{partner}} stepped back quietly.',
        affectionDelta: -10,
        satisfactionDelta: -12,
        respectDelta: 2,
        tensionDelta: 8,
        tone: 'bad',
      },
      {
        id: 'move_into_partner_place',
        label: "Move Into Partner's Property",
        sublabel: 'Save rent · Stability +6, Cohabiting',
        outcomeText: 'You packed your bags and moved into {{partner}}\'s place to save together.',
        satisfactionDelta: 12,
        affectionDelta: 10,
        stabilityDelta: 6,
        triggerCohabitation: true,
        memoryCategory: 'cohabitation',
        memoryImpact: 'positive',
        memoryPersistent: true,
        tone: 'milestone',
      },
      {
        id: 'find_larger_place',
        label: 'Find A Larger Property Together',
        sublabel: 'Deposit R6,000 · Stability +14, Satisfaction +16',
        costCents: 600000,
        outcomeText: 'You secured a deposit on a bigger family space with room to grow together.',
        satisfactionDelta: 16,
        affectionDelta: 14,
        respectDelta: 12,
        stabilityDelta: 14,
        triggerCohabitation: true,
        memoryCategory: 'cohabitation',
        memoryImpact: 'positive',
        memoryPersistent: true,
        tone: 'milestone',
      },
    ],
  },
  {
    id: 'parenting_baby_crying_night',
    category: 'parenting',
    title: 'Baby Crying At 2:30 AM',
    emoji: '👶',
    priority: 9,
    probability: 0.65,
    cooldownPeriods: 2,
    requiresChild: true,
    requiresChildStage: ['infant'],
    storyTemplate: '{{child}} wakes the whole house crying loudly at 2:30 AM. They need feeding, comforting, and a check-up.',
    choices: [
      {
        id: 'get_up_care',
        label: 'Get Up And Care For The Baby',
        sublabel: 'Player Energy -15 · Child Bond +10, Partner Grateful',
        outcomeText: 'You rocked {{child}} back to sleep with a warm bottle while {{partner}} rested.',
        energyDelta: -15,
        childBondDelta: 10,
        childSecurityDelta: 8,
        childHappinessDelta: 10,
        affectionDelta: 8,
        respectDelta: 10,
        partnerExhaustionDelta: -8,
        tensionDelta: -6,
        memoryCategory: 'parenting',
        memoryImpact: 'positive',
        tone: 'good',
      },
      {
        id: 'ask_partner',
        label: 'Ask Partner To Assist',
        sublabel: 'Player Energy -4 · Partner Exhaustion +14',
        outcomeText: '{{partner}} sighed and got up to handle {{child}} tonight.',
        energyDelta: -4,
        partnerExhaustionDelta: 14,
        partnerStressDelta: 8,
        tensionDelta: 8,
        respectDelta: -4,
        childHappinessDelta: 6,
        tone: 'normal',
      },
      {
        id: 'care_together',
        label: 'Care For The Baby Together',
        sublabel: 'Both tired (-8) · Bond +12, Affection +10',
        outcomeText: 'You and {{partner}} teamed up over a warm bottle and whispered laughs in the dark.',
        energyDelta: -8,
        partnerExhaustionDelta: 6,
        childBondDelta: 12,
        childSecurityDelta: 12,
        childHappinessDelta: 12,
        affectionDelta: 10,
        satisfactionDelta: 10,
        tensionDelta: -8,
        memoryCategory: 'parenting',
        memoryImpact: 'positive',
        tone: 'good',
      },
      {
        id: 'ignore_baby',
        label: 'Pull Blanket Over Head & Ignore',
        sublabel: 'Trust -12, Respect -15, Child Security -12',
        outcomeText: '{{child}} cried for an hour until {{partner}} took over furious and exhausted.',
        partnerExhaustionDelta: 22,
        partnerAngerDelta: 20,
        trustDelta: -12,
        respectDelta: -15,
        satisfactionDelta: -14,
        tensionDelta: 18,
        childBondDelta: -8,
        childSecurityDelta: -12,
        childHappinessDelta: -12,
        memoryCategory: 'neglect',
        memoryImpact: 'negative',
        memoryPersistent: true,
        tone: 'bad',
      },
    ],
  },
  {
    id: 'finances_household_money_missing',
    category: 'finances',
    title: 'Household Money Missing!',
    emoji: '💸',
    priority: 10,
    probability: 0.9,
    cooldownPeriods: 2,
    requiresPartner: true,
    requiresFinancialIncident: 'gambling_loss',
    storyTemplate: '{{partner}} checked the bank statement and noticed {{amount}} missing after a real gambling transaction. "Where did our household money go?"',
    choices: [
      {
        id: 'explain_honestly',
        label: 'Explain The Transaction Honestly',
        sublabel: 'Trust -4 (honest), Respect +4 · Stop escalating',
        outcomeText: 'You owned up to the gambling loss without lying. It hurt, but honesty kept the door open.',
        trustDelta: -4,
        respectDelta: 4,
        tensionDelta: 10,
        partnerStressDelta: 12,
        memoryCategory: 'financial_dishonesty',
        memoryImpact: 'negative',
        tone: 'normal',
      },
      {
        id: 'conceal_tx',
        label: 'Attempt To Conceal The Transaction',
        sublabel: 'Dishonesty risk · Trust -22, Respect -18',
        outcomeText: 'Your excuse fell apart fast when {{partner}} saw the SMS alert. Trust shattered.',
        trustDelta: -22,
        respectDelta: -18,
        partnerAngerDelta: 24,
        tensionDelta: 24,
        satisfactionDelta: -18,
        memoryCategory: 'betrayal',
        memoryImpact: 'negative',
        memoryPersistent: true,
        tone: 'bad',
      },
      {
        id: 'repay_money',
        label: 'Repay The Missing Money',
        sublabel: 'Repay R1,500 · Trust +6, Tension -10',
        costCents: 150000,
        outcomeText: 'You moved R1,500 back into the household budget immediately to protect the bills.',
        trustDelta: 6,
        respectDelta: 8,
        tensionDelta: -10,
        stabilityDelta: 8,
        memoryCategory: 'financial_support',
        memoryImpact: 'positive',
        tone: 'good',
      },
      {
        id: 'recovery_plan',
        label: 'Negotiate A Financial Recovery Plan',
        sublabel: 'Promise made · Stability +10, Respect +10',
        outcomeText: 'You agreed to strict budgets and shared transparency for the next few months.',
        trustDelta: 4,
        respectDelta: 10,
        stabilityDelta: 10,
        tensionDelta: -6,
        promiseText: 'No gambling with household money and review budget together.',
        memoryCategory: 'reconciliation',
        memoryImpact: 'positive',
        tone: 'good',
      },
    ],
  },
];

interface SeedTemplate {
  cat: DomesticEventCategory;
  emoji: string;
  title: string;
  story: string;
  a: [string, string, string];
  b: [string, string, string];
  c?: [string, string, string];
  flags?: Partial<Pick<
    DomesticEventTemplate,
    | 'requiresPartner'
    | 'requiresCohabiting'
    | 'requiresMarried'
    | 'requiresSeparated'
    | 'requiresChild'
    | 'requiresChildStage'
    | 'requiresHighTension'
    | 'requiresLowTrust'
    | 'requiresHighExhaustion'
    | 'requiresLowCleanliness'
    | 'requiresSubstanceHistory'
  >>;
  posTone?: 'good' | 'milestone';
}

const SEEDS: SeedTemplate[] = [
  // COHABITATION (6)
  { cat: 'cohabitation', emoji: '📦', title: 'Unpacking The Final Boxes', story: '{{partner}} still has boxes stacked near the lounge at {{home}}.', a: ['Unpack Together', 'Clean +10, Affection +6', 'You turned unpacking into a laugh-filled afternoon.'], b: ['Leave It For Later', 'Tension +6, Clean -4', 'The boxes stay piled by the door for another week.'], flags: { requiresCohabiting: true } },
  { cat: 'cohabitation', emoji: '🔑', title: 'Spare Key Request', story: '{{partner}} asks for a spare gate key to {{home}} so they never get locked out.', a: ['Give Spare Key', 'Trust +8, Affection +8', 'You handed over the key with a warm hug.'], b: ['Wait A Bit Longer', 'Trust -4, Tension +5', '{{partner}} accepted it, looking slightly hurt.'], flags: { requiresPartner: true } },
  { cat: 'cohabitation', emoji: '🛏️', title: 'Bedside Space Dispute', story: '{{partner}} complains their clothes have zero wardrobe space left at {{home}}.', a: ['Clear Half Your Wardrobe', 'Respect +8, Clean +8', 'You made space right away and tidied the cupboard.'], b: ['Buy Extra Storage (R650)', 'Clean +12, Money -R650', 'A neat storage rail solved the argument cleanly.'], c: ['Ignore Complaint', 'Tension +9, Affection -5', 'Clothes keep spilling onto the chair.'], flags: { requiresCohabiting: true } },
  { cat: 'cohabitation', emoji: '📺', title: 'TV Remote Truce', story: 'You want PSL football while {{partner}} wants their favourite Mzansi soapie.', a: ['Watch Together & Alternate', 'Affection +6, Tension -5', 'You compromised and enjoyed each other\'s company.'], b: ['Hog The Remote', 'Tension +8, Respect -5', '{{partner}} left to scroll on their phone in the bedroom.'], flags: { requiresCohabiting: true } },
  { cat: 'cohabitation', emoji: '🍳', title: 'First Sunday Cook-Up', story: '{{partner}} suggests hosting a relaxed Sunday pap & chakalaka meal at {{home}}.', a: ['Cook Together', 'Happy +10, Affection +10', 'The kitchen smelled incredible all afternoon.'], b: ['Skip It, Order Takeout (R280)', 'Energy +6, Money -R280', 'Quick meal, zero dishes, big laughs.'], flags: { requiresCohabiting: true } },
  { cat: 'cohabitation', emoji: '🔇', title: 'Morning Routine Clash', story: 'Early alarms and bathroom queues are stressing everyone out at {{home}}.', a: ['Agree On A Schedule', 'Stability +8, Tension -8', 'Mornings instantly ran smoother.'], b: ['Argue Over The Shower', 'Tension +10, Anger +6', 'You both left for work grumpy.'], flags: { requiresCohabiting: true } },

  // PREGNANCY (6)
  { cat: 'pregnancy', emoji: '🤰', title: 'Pregnancy Cravings Run', story: '{{partner}} is craving atchar, vetkoek, and ginger beer late in the evening.', a: ['Go Buy Cravings (R140)', 'Affection +12, Money -R140', 'You came back a household hero.'], b: ['Offer Homemade Snack', 'Affection +4, Trust +3', 'Not the exact craving, but the effort counted.'], c: ['Tell Them To Wait', 'Tension +10, Affection -6', 'The mood turned chilly in the lounge.'], flags: { requiresPartner: true } },
  { cat: 'pregnancy', emoji: '🩺', title: 'Antenatal Clinic Appointment', story: 'An important antenatal check-up is scheduled this week.', a: ['Attend Together', 'Respect +12, Stability +10', 'Seeing the heartbeat brought tears of joy.'], b: ['Send Transport Money (R250)', 'Money -R250, Respect -4', '{{partner}} went alone feeling slightly lonely.'], flags: { requiresPartner: true } },
  { cat: 'pregnancy', emoji: '🛍️', title: 'Planning Baby Supplies', story: 'You sit down to plan the budget for nappies, blankets, and a cot.', a: ['Start Baby Fund (R1,200)', 'Stability +14, Money -R1,200', 'Responsible planning took huge pressure off.'], b: ['Delay Until Later', 'Stress +10, Tension +6', 'Uncertainty lingered over expenses.'], flags: { requiresPartner: true } },
  { cat: 'pregnancy', emoji: '😰', title: 'Overwhelmed About Parenthood', story: '{{partner}} admits they feel scared about balancing work and a newborn.', a: ['Reassure & Listen', 'Trust +10, Security +10', 'A heartfelt conversation strengthened your bond.'], b: ['Brush Off Their Fears', 'Tension +10, Respect -8', 'They closed off and went quiet.'], flags: { requiresPartner: true } },
  { cat: 'pregnancy', emoji: '🎉', title: 'Baby Shower Planning', story: 'Friends want to host a small baby shower at {{home}}.', a: ['Host Warm Gathering (R900)', 'Happy +12, Money -R900', 'Everyone gifted cute onesies and blankets.'], b: ['Keep It Private & Simple', 'Stability +6, Affection +6', 'A calm afternoon for just the two of you.'], flags: { requiresCohabiting: true } },
  { cat: 'pregnancy', emoji: '🛏️', title: 'Third-Trimester Exhaustion', story: 'Backaches and swollen feet mean {{partner}} cannot handle heavy chores right now.', a: ['Take Over Heavy Chores', 'Energy -10, Respect +12', '{{partner}} rested deeply and thanked you.'], b: ['Ask Family To Help', 'Tension -4, Stability +5', 'Relatives pitched in with cooking and cleaning.'], flags: { requiresPartner: true } },

  // CHILDBIRTH (5)
  { cat: 'childbirth', emoji: '🍼', title: 'First Night Home With Baby', story: 'Bringing {{child}} home to {{home}} feels surreal and intimidating.', a: ['Share Night Shifts', 'Bond +12, Stability +10', 'A smooth, loving first night together.'], b: ['Wing It Tiredly', 'Exhaustion +10, Tension +6', 'Both of you barely slept a wink.'], flags: { requiresChild: true, requiresChildStage: ['infant'] } },
  { cat: 'childbirth', emoji: '📝', title: 'Birth Certificate Registration', story: 'Home Affairs requires registering {{child}}\'s birth details.', a: ['Go Early & Register', 'Stability +10, Respect +8', 'All papers sorted without fines or delays.'], b: ['Postpone Queue', 'Tension +6, Stability -4', 'Still waiting on official paperwork.'], flags: { requiresChild: true, requiresChildStage: ['infant'] } },
  { cat: 'childbirth', emoji: '📸', title: 'First Family Photo', story: '{{partner}} wants to capture a keepsake family photo with {{child}}.', a: ['Dress Up & Take Photo', 'Happy +12, Affection +10', 'Framed right on the lounge wall.'], b: ['Quick Phone Selfie', 'Happy +5, Money R0', 'Sweet and effortless memory.'], flags: { requiresChild: true } },
  { cat: 'childbirth', emoji: '👨‍👩‍👧', title: 'Grandparents Want To Visit', story: 'Extended family wants to meet {{child}} over the weekend.', a: ['Welcome Them Warmly (R350)', 'Stability +8, Happy +8', 'Tea, koeksisters, and proud smiles all around.'], b: ['Limit Visit To 1 Hour', 'Exhaustion -6, Tension -3', 'Healthy boundaries protected everyone\'s rest.'], flags: { requiresChild: true, requiresChildStage: ['infant'] } },
  { cat: 'childbirth', emoji: '🎁', title: 'Baby Welcome Gift Basket', story: 'Neighbours left a basket of nappies and soap outside {{home}}.', a: ['Send Thank-You Note', 'Happy +8, Safety +5', 'Good community energy around your family.'], b: ['Invite Them For Tea', 'Happy +10, Stability +6', 'You built real neighbourhood support.'], flags: { requiresChild: true, requiresChildStage: ['infant'] } },

  // PARENTING (8)
  { cat: 'parenting', emoji: '🧸', title: 'Toddler Tantrum In Shop', story: '{{child}} throws a huge tantrum in the middle of the aisle wanting sweets.', a: ['Calm Down Patiently', 'Bond +8, Respect +6', 'You crouched down, spoke calmly, and guided {{child}} out.'], b: ['Give In & Buy Sweets (R35)', 'Happy +4, Discipline -3', 'Peace returned instantly, though it sets a habit.'], c: ['Shout Loudly', 'Security -10, Tension +10', 'Strangers stared while {{child}} cried harder.'], flags: { requiresChild: true, requiresChildStage: ['toddler'] } },
  { cat: 'parenting', emoji: '📚', title: 'Evening Homework Help', story: '{{child}} is struggling with maths fractions tonight.', a: ['Sit Together & Teach', 'Bond +10, Security +8', 'Seeing it click made {{child}} beam with pride.'], b: ['Rush Through Answers', 'Energy -2, Bond -2', 'Homework done, understanding shaky.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'parenting', emoji: '📱', title: 'Screen Time Negotiation', story: '{{child}} wants to stay on TikTok past bedtime.', a: ['Set Firm Kind Bedtime', 'Security +8, Stability +6', 'Rules stayed consistent and healthy.'], b: ['Allow Extra Hour', 'Happy +6, Energy -5', '{{child}} wakes up tired tomorrow.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'parenting', emoji: '⚽', title: 'Saturday School Match', story: '{{child}} has a big school sports match this Saturday morning.', a: ['Cheer From Sidelines', 'Bond +14, Happy +12', '{{child}} waved straight at you after scoring!'], b: ['Miss It For Work', 'Bond -10, Tension +6', '{{child}} looked for you in the crowd.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'parenting', emoji: '💬', title: 'Peer Pressure Talk', story: '{{child}} asks how to handle friends pushing risky habits.', a: ['Open Honest Talk', 'Bond +12, Security +12', '{{child}} felt safe confiding in you.'], b: ['Lecture Strictly', 'Tension +8, Bond -4', '{{child}} nodded quietly and shut down.'], flags: { requiresChild: true, requiresChildStage: ['teen'] } },
  { cat: 'parenting', emoji: '🧼', title: 'Potty Training Milestone', story: '{{child}} is ready to take the next big toddler step.', a: ['Practice Consistently', 'Bond +10, Clean +6', 'Big smiles and gold-star stickers!'], b: ['Delay A Bit', 'Clean -3, Stability -2', 'Still buying plenty of nappies.'], flags: { requiresChild: true, requiresChildStage: ['toddler'] } },
  { cat: 'parenting', emoji: '🌙', title: 'Nightmare Comfort', story: '{{child}} wakes up scared from a bad dream.', a: ['Read Story & Comfort', 'Security +12, Bond +10', '{{child}} drifted peacefully back to sleep.'], b: ['Tell Them Be Brave', 'Security -6, Bond -4', 'They went back to bed still anxious.'], flags: { requiresChild: true, requiresChildStage: ['toddler', 'child'] } },
  { cat: 'parenting', emoji: '🎓', title: 'Future Career Chat', story: '{{child}} shares big dreams about what they want to become after matric.', a: ['Encourage & Plan Path', 'Bond +12, Respect +10', '{{child}} felt deeply supported.'], b: ['Push Your Own Dream', 'Tension +8, Bond -5', '{{child}} felt misunderstood.'], flags: { requiresChild: true, requiresChildStage: ['teen'] } },

  // HOUSEHOLD CLEANING (6)
  { cat: 'cleaning', emoji: '🍽️', title: 'Mountain Of Dishes', story: 'Unwashed plates from three meals are stacked in the sink at {{home}}.', a: ['Wash Them Now', 'Clean +14, Tension -8', 'The sink sparkles and {{partner}} smiles.'], b: ['Leave Overnight', 'Clean -10, Odour +8', 'Flies started buzzing around the kitchen.'], flags: { requiresCohabiting: true } },
  { cat: 'cleaning', emoji: '🗑️', title: 'Overflowing Dustbin', story: 'The kitchen bin is overflowing and smelling sour.', a: ['Take Out Rubbish', 'Clean +10, Odour -14', 'Fresh air instantly returned to the kitchen.'], b: ['Ignore Until Morning', 'Odour +12, Tension +8', '{{partner}} frowned walking past the bin.'], flags: { requiresCohabiting: true } },
  { cat: 'cleaning', emoji: '🧺', title: 'Laundry Backlog', story: 'Clean socks are extinct at {{home}} and the basket is overflowing.', a: ['Do Full Wash & Fold', 'Clean +12, Energy -8', 'Everything smells like fresh sunlight soap.'], b: ['Only Wash Your Clothes', 'Tension +12, Respect -8', '{{partner}} called out the selfishness.'], flags: { requiresCohabiting: true } },
  { cat: 'cleaning', emoji: '🛁', title: 'Bathroom Scrub Day', story: 'Soap scum and damp smell are building up in the bathroom.', a: ['Deep Clean Bathroom', 'Clean +15, Odour -10', 'Spotless bathroom and better hygiene for everyone.'], b: ['Hire Cleaner (R350)', 'Clean +18, Money -R350', 'Sparkling home without losing energy.'], flags: { requiresCohabiting: true } },
  { cat: 'cleaning', emoji: '🧽', title: 'Weekend Spring Clean', story: 'Dust settled behind the couch and fridge at {{home}}.', a: ['Clean Together With Music', 'Clean +20, Affection +10', 'Amapiano on blast made chores fly by!'], b: ['Skip Chores & Scroll', 'Clean -8, Tension +8', '{{partner}} carried the load alone.'], flags: { requiresLowCleanliness: true } },
  { cat: 'cleaning', emoji: '🐜', title: 'Ant Trail In Pantry', story: 'Tiny sugar ants marched straight toward an open bread bag.', a: ['Seal Food & Mop Floors', 'Clean +12, Safety +6', 'Kitchen protected and pests gone.'], b: ['Spray Cheap Fix (R65)', 'Clean +6, Odour +8', 'Smells chemical, ants slowed down.'], flags: { requiresCohabiting: true } },

  // HOUSEHOLD FINANCES (7)
  { cat: 'finances', emoji: '⚡', title: 'Prepaid Electricity Low', story: 'The electricity meter at {{home}} is beeping urgently red!', a: ['Buy R400 Units', 'Money -R400, Stability +8', 'Lights stayed on and fridge stayed cold.'], b: ['Buy Minimum R100', 'Money -R100, Tension +5', 'Just enough for a few tight days.'], flags: { requiresCohabiting: true } },
  { cat: 'finances', emoji: '🛒', title: 'Grocery Prices Spiked', story: 'Cooking oil, maize meal, and meat cost noticeably more this month.', a: ['Buy Smart Bulk (R900)', 'Money -R900, Stability +10', 'Pantry full for the whole cycle.'], b: ['Cut Luxury Snacks', 'Stability +6, Happy -3', 'Disciplined spending kept bills safe.'], flags: { requiresCohabiting: true } },
  { cat: 'finances', emoji: '🧾', title: 'Municipal Water Bill', story: 'Water rates at {{home}} came in higher than expected.', a: ['Pay In Full (R420)', 'Money -R420, Stability +8', 'No disconnection threats hanging over you.'], b: ['Delay Payment', 'Tension +10, Stability -8', 'Late penalty warning added.'], flags: { requiresCohabiting: true } },
  { cat: 'finances', emoji: '💳', title: 'Budget Review Evening', story: '{{partner}} brings tea and a notebook to review household finances.', a: ['Review Transparently', 'Trust +10, Stability +12', 'Strong teamwork around money.'], b: ['Dodge The Talk', 'Trust -8, Tension +10', '{{partner}} grew suspicious.'], flags: { requiresPartner: true } },
  { cat: 'finances', emoji: '🛡️', title: 'Family Insurance Offer', story: 'An advisor explains funeral & household contents cover.', a: ['Activate Policy (R320)', 'Money -R320, Safety +10', 'Peace of mind for the whole household.'], b: ['Skip For Now', 'Stability -3', 'Extra cash now, higher risk later.'], flags: { requiresCohabiting: true } },
  { cat: 'finances', emoji: '🏦', title: 'Emergency Savings Goal', story: 'You and {{partner}} want to build a rainy-day buffer.', a: ['Save R1,000 Together', 'Money -R1,000, Stability +14', 'Your cushion gives the whole house relief.'], b: ['Spend On Fun Instead', 'Happy +8, Stability -6', 'Good weekend, thinner bank balance.'], flags: { requiresPartner: true } },
  { cat: 'finances', emoji: '📉', title: 'Late Rent Warning', story: 'The landlord reminded you that rent at {{home}} is overdue.', a: ['Pay Immediately (R2,500)', 'Money -R2,500, Tension -14', 'Roof over your heads secured.'], b: ['Negotiate Payment Plan', 'Tension +6, Stability -6', 'Landlord gave you a strict short extension.'], flags: { requiresCohabiting: true } },

  // EMPLOYMENT CHANGES (6)
  { cat: 'employment', emoji: '💼', title: 'Partner Got A Promotion!', story: '{{partner}} came home smiling after earning a promotion at work.', a: ['Celebrate Together (R450)', 'Affection +12, Money -R450', 'Toasts, hugs, and proud smiles!'], b: ['Quiet Congratulation', 'Affection +4', 'Sweet moment after a long day.'], flags: { requiresPartner: true }, posTone: 'milestone' },
  { cat: 'employment', emoji: '📉', title: 'Partner Lost Their Job', story: '{{partner}} was retrenched today and feels devastated about income.', a: ['Support & Rebalance Budget', 'Trust +12, Affection +10', 'You stood firm beside them when it mattered most.'], b: ['Panic & Blame Them', 'Trust -14, Tension +18', '{{partner}} cried in the bedroom.'], flags: { requiresPartner: true } },
  { cat: 'employment', emoji: '⏰', title: 'Late Overtime Shift', story: 'Extra work hours kept you away from dinner at {{home}}.', a: ['Call Ahead & Explain', 'Trust +6, Tension -4', 'Communication prevented an argument.'], b: ['Arrive Late Quietly', 'Trust -6, Tension +10', 'Cold dinner and sharper words awaited you.'], flags: { requiresCohabiting: true } },
  { cat: 'employment', emoji: '🚀', title: 'Side Hustle Idea', story: '{{partner}} wants to start a weekend baking or salon side hustle.', a: ['Support With R800 Seed', 'Money -R800, Respect +12', 'They felt truly backed in their dream.'], b: ['Advise Waiting', 'Stability +4, Affection -4', 'Safe advice, slightly deflated mood.'], flags: { requiresPartner: true } },
  { cat: 'employment', emoji: '🧑‍💼', title: 'Job Interview Prep', story: '{{partner}} has a nervous job interview tomorrow morning.', a: ['Practice Questions Together', 'Affection +10, Respect +8', 'They walked in confident and ready.'], b: ['Wish Them Luck Briefly', 'Affection +2', 'Quick encouraging nod.'], flags: { requiresPartner: true } },
  { cat: 'employment', emoji: '🔄', title: 'Night Shift Rotation', story: 'New shift hours changed who is home during evenings.', a: ['Reassign Chores Fairly', 'Stability +10, Tension -8', 'No one felt stuck doing everything alone.'], b: ['Keep Old Routine', 'Exhaustion +10, Tension +10', 'Burnout began creeping in.'], flags: { requiresCohabiting: true } },

  // EXHAUSTION (5)
  { cat: 'exhaustion', emoji: '🥱', title: 'Running On Empty', story: 'Work, chores, and late nights left {{partner}} completely drained.', a: ['Run Bath & Handle Dinner', 'Affection +12, Exhaustion -15', '{{partner}} finally felt genuinely cared for.'], b: ['Tell Them To Rest', 'Exhaustion -4', 'Kind words, same workload.'], flags: { requiresPartner: true } },
  { cat: 'exhaustion', emoji: '💤', title: 'Sunday Rest Day', story: 'Everyone in {{home}} is exhausted from a hectic week.', a: ['Unplug & Nap Together', 'Energy +18, Tension -10', 'Best rest you have had in months.'], b: ['Push Through Errands', 'Energy -8, Clean +8', 'House tidy, nerves thin.'], flags: { requiresCohabiting: true } },
  { cat: 'exhaustion', emoji: '☕', title: 'Burnout Warning', story: 'Little annoyances keep turning into snappy arguments at {{home}}.', a: ['Talk Calmly & Pause', 'Tension -12, Stress -10', 'Stepping back stopped a huge blowout.'], b: ['Snap Back Angrily', 'Tension +16, Anger +12', 'Everyone walked around on eggshells.'], flags: { requiresHighExhaustion: true } },
  { cat: 'exhaustion', emoji: '🍲', title: 'Zero Energy To Cook', story: 'Nobody wants to stand by the stove tonight.', a: ['Order Family Meal (R240)', 'Money -R240, Energy +10', 'Warm food and quiet relief.'], b: ['Make Simple Noodles', 'Energy -2, Stability +3', 'Cheap, warm, and fast.'], flags: { requiresCohabiting: true } },
  { cat: 'exhaustion', emoji: '🚶', title: 'Solo Recharge Walk', story: 'You feel emotionally flooded and need 30 minutes of quiet air.', a: ['Ask Politely For Space', 'Respect +6, Energy +10', '{{partner}} appreciated the respectful communication.'], b: ['Storm Out Silently', 'Trust -8, Tension +12', '{{partner}} worried where you disappeared to.'], flags: { requiresPartner: true } },

  // SUBSTANCE USE (6)
  { cat: 'substance_use', emoji: '🍺', title: 'Late Tavern Return', story: 'You stayed out late drinking and returned smelling strongly of alcohol.', a: ['Apologise & Drink Water', 'Trust -3, Tension +6', 'Accountability kept things from exploding.'], b: ['Deny Being Drunk', 'Trust -14, Anger +14', 'Denial only made {{partner}} angrier.'], flags: { requiresPartner: true, requiresSubstanceHistory: true } },
  { cat: 'substance_use', emoji: '🚭', title: 'Lingering Smoke Odour', story: '{{partner}} noticed smoke smell clinging to curtains at {{home}}.', a: ['Air House & Wash Curtains', 'Odour -14, Respect +6', 'Fresh air cleared the tension quickly.'], b: ['Blame The Neighbours', 'Trust -10, Tension +10', '{{partner}} did not buy it for a second.'], flags: { requiresCohabiting: true, requiresSubstanceHistory: true } },
  { cat: 'substance_use', emoji: '🤝', title: 'Offer To Quit Together', story: '{{partner}} gently suggests cutting back on smoking and drinking for health.', a: ['Accept & Commit', 'Trust +12, Willpower +8', 'A turning point toward a healthier home.'], b: ['Brush Off Suggestion', 'Trust -6, Tension +8', 'Concern lingered behind their smile.'], flags: { requiresPartner: true, requiresSubstanceHistory: true } },
  { cat: 'substance_use', emoji: '🏥', title: 'Counselling Brochures', story: 'You found a free community support brochure left thoughtfully on the table.', a: ['Read It & Thank Partner', 'Respect +10, Willpower +6', 'Feeling supported instead of judged helped.'], b: ['Throw It Away', 'Trust -10, Anger +10', '{{partner}} felt unheard and defeated.'], flags: { requiresPartner: true, requiresSubstanceHistory: true } },
  { cat: 'substance_use', emoji: '🍷', title: 'Weekend Drinks Boundary', story: 'Friends invited you out for heavy Friday drinks.', a: ['Cap At 1 Drink & Home Early', 'Trust +8, Happy +6', 'Fun evening with zero regret.'], b: ['Go Wild All Night', 'Trust -10, Tension +14', 'Next morning felt heavy emotionally and physically.'], flags: { requiresPartner: true } },
  { cat: 'substance_use', emoji: '🛡️', title: 'Child-Free Smoke Zone', story: '{{partner}} reminds you firmly that smoke must never be near {{child}}.', a: ['Lock In Rule Forever', 'Respect +10, Security +10', 'Your child\'s lungs always come first.'], b: ['Argue It\'s No Big Deal', 'Trust -15, Tension +16', 'Serious boundary clash inside the home.'], flags: { requiresChild: true } },

  // TRUST (6)
  { cat: 'trust', emoji: '📱', title: 'Phone Notification Buzz', story: '{{partner}} glanced up when your phone buzzed repeatedly late at night.', a: ['Be Open & Transparent', 'Trust +10, Tension -8', 'Openness silenced any doubt immediately.'], b: ['Hide Screen Nervously', 'Trust -12, Jealousy +14', 'Overthinking filled the room with silence.'], flags: { requiresPartner: true } },
  { cat: 'trust', emoji: '🤞', title: 'Kept A Small Promise', story: 'You actually remembered to do the exact errand you promised {{partner}}.', a: ['Deliver With A Smile', 'Trust +10, Affection +8', 'Reliability builds deep safety.'], b: ['Brag About It', 'Trust +4, Respect -2', 'Still done, slightly cocky delivery.'], flags: { requiresPartner: true } },
  { cat: 'trust', emoji: '🕰️', title: 'Overnight Communication', story: 'Work or travel means staying away from {{home}} overnight.', a: ['Share Details & Check In', 'Trust +10, Tension -8', 'Easy trust and calm sleep.'], b: ['Go Radio Silent', 'Trust -14, Anger +12', 'Worry quickly turned into resentment.'], flags: { requiresPartner: true } },
  { cat: 'trust', emoji: '🧾', title: 'Open Bank Receipts', story: 'Leaving grocery receipts on the table led to a calm trust moment.', a: ['Offer Full Transparency', 'Trust +8, Stability +6', 'Confidence in your partnership grew.'], b: ['Snap About Privacy', 'Trust -8, Tension +10', 'Defensive reaction sparked doubts.'], flags: { requiresCohabiting: true } },
  { cat: 'trust', emoji: '🤝', title: 'Rebuilding Slowly', story: '{{partner}} says they want to trust you again, step by step.', a: ['Stay Patient & Consistent', 'Trust +10, Respect +10', 'Actions spoke louder than speeches.'], b: ['Demand Instant Forgiveness', 'Trust -10, Tension +14', 'Pressure pushed them further away.'], flags: { requiresLowTrust: true } },
  { cat: 'trust', emoji: '💭', title: 'Honest Check-In', story: 'A quiet night invites an honest talk about fears and loyalty.', a: ['Open Up Vulnerably', 'Trust +12, Affection +10', 'You felt closer than in months.'], b: ['Change The Subject', 'Tension +6', 'The real conversation waited for another day.'], flags: { requiresPartner: true } },

  // DISHONESTY (5)
  { cat: 'dishonesty', emoji: '🤥', title: 'Caught In A White Lie', story: '{{partner}} realised you lied about where you went yesterday afternoon.', a: ['Own Up Fully', 'Trust -4, Respect +4', 'Honesty stopped a bigger spiral.'], b: ['Double Down On Lie', 'Trust -18, Tension +18', 'They knew better and pulled away sharply.'], flags: { requiresPartner: true } },
  { cat: 'dishonesty', emoji: '💳', title: 'Secret Impulse Purchase', story: 'An expensive parcel arrived that you never mentioned.', a: ['Admit & Set Budget Rule', 'Trust -4, Stability +5', 'Clear agreement for future buys.'], b: ['Hide The Receipt', 'Trust -12, Tension +12', 'Secrets erode trust fast.'], flags: { requiresCohabiting: true } },
  { cat: 'dishonesty', emoji: '🕵️', title: 'Old Friend Text', story: 'You hid a harmless chat because you feared an awkward reaction.', a: ['Explain Calmly', 'Trust +6, Tension -6', 'Honesty cleared the air.'], b: ['Delete Thread Secretly', 'Trust -14, Tension +12', 'Hiding it made it look far worse.'], flags: { requiresPartner: true } },
  { cat: 'dishonesty', emoji: '⚠️', title: 'Broken Promise Confronted', story: '{{partner}} brings up a promise you failed to keep last period.', a: ['Apologise Without Excuses', 'Respect +6, Trust +4', 'Taking ownership eased the hurt.'], b: ['Blame Circumstances', 'Trust -10, Anger +10', 'Excuses wore thin.'], flags: { requiresPartner: true } },
  { cat: 'dishonesty', emoji: '🔇', title: 'Silent Treatment After Lie', story: 'Dishonesty left the house feeling icy for days.', a: ['Initiate Calm Repair Talk', 'Trust +8, Tension -10', 'You took the first brave step back.'], b: ['Match The Silence', 'Tension +12, Affection -10', 'Distance widened quietly.'], flags: { requiresLowTrust: true } },

  // ARGUMENTS (6)
  { cat: 'arguments', emoji: '⚡', title: 'Tone Escalation', story: 'A small misunderstanding over errands suddenly turned loud.', a: ['Lower Voice & De-Escalate', 'Tension -12, Respect +8', 'Calmness stopped it before harsh words landed.'], b: ['Shout Louder', 'Tension +18, Anger +14', 'Doors slammed across {{home}}.'], flags: { requiresPartner: true } },
  { cat: 'arguments', emoji: '🗣️', title: 'Bringing Up Old Mistakes', story: 'In the heat of argument, old grievances resurfaced.', a: ['Stick To Current Issue', 'Respect +8, Tension -8', 'Fair fighting kept trust intact.'], b: ['Keep Score Angrily', 'Trust -10, Tension +16', 'Both of you felt attacked.'], flags: { requiresHighTension: true } },
  { cat: 'arguments', emoji: '👥', title: 'Unannounced Guests', story: 'Friends arrived unannounced when {{partner}} was exhausted.', a: ['Set Polite Guest Limit', 'Respect +10, Tension -10', 'Peaceful boundaries held firm.'], b: ['Host Loudly Anyway', 'Tension +15, Exhaustion +12', '{{partner}} retreated behind a closed door.'], flags: { requiresCohabiting: true } },
  { cat: 'arguments', emoji: '🚪', title: 'Cold Evening', story: 'After an unresolved disagreement, dinner was eaten in silence.', a: ['Offer Tea & Apologise', 'Tension -12, Affection +8', 'The thaw started with one small gesture.'], b: ['Sleep On The Couch', 'Tension +8, Affection -6', 'The morning felt stiff and heavy.'], flags: { requiresHighTension: true } },
  { cat: 'arguments', emoji: '🧭', title: 'Different Parenting Views', story: 'You and {{partner}} disagree on discipline style for {{child}}.', a: ['Align Privately Away From Kid', 'Respect +10, Security +8', 'United parenting calmed the home.'], b: ['Argue In Front Of Child', 'Security -12, Tension +14', '{{child}} looked scared watching you fight.'], flags: { requiresChild: true } },
  { cat: 'arguments', emoji: '⏰', title: 'Always Running Late', story: 'Tardiness made you both miss an important family appointment.', a: ['Own It & Prep Earlier', 'Respect +6, Tension -6', 'Simple accountability worked.'], b: ['Blame Traffic & Each Other', 'Tension +10, Anger +8', 'Frustration lingered all evening.'], flags: { requiresPartner: true } },

  // AFFECTION (6)
  { cat: 'affection', emoji: '💌', title: 'Surprise Coffee Note', story: 'You wake up to find a sweet handwritten note from {{partner}}.', a: ['Return Warm Affection', 'Affection +12, Happy +10', 'Simple love lit up the whole week.'], b: ['Smile & Rush To Work', 'Affection +4', 'Sweet start to a busy day.'], flags: { requiresPartner: true }, posTone: 'good' },
  { cat: 'affection', emoji: '🌆', title: 'Sunset Walk Together', story: 'Cool evening air makes a slow walk around the block tempting.', a: ['Hold Hands & Talk', 'Affection +12, Tension -10', 'No phones, just genuine connection.'], b: ['Stay Inside Tired', 'Energy +4', 'Calm quiet evening.'], flags: { requiresPartner: true }, posTone: 'good' },
  { cat: 'affection', emoji: '🎶', title: 'Dancing In The Kitchen', story: 'A classic SA love song plays while cooking at {{home}}.', a: ['Slow Dance Together', 'Affection +14, Happy +12', 'Pure joy in the middle of ordinary life.'], b: ['Keep Chopping', 'Clean +2', 'Practical, missed a sweet moment.'], flags: { requiresCohabiting: true }, posTone: 'good' },
  { cat: 'affection', emoji: '🌹', title: 'Just Because Flowers', story: 'A street vendor sells fresh roses for R80.', a: ['Buy Bouquet (R80)', 'Money -R80, Affection +14', '{{partner}}\'s face lit up instantly.'], b: ['Walk Past', 'Money R0', 'Saved cash for bills.'], flags: { requiresPartner: true }, posTone: 'good' },
  { cat: 'affection', emoji: '🤗', title: 'Long Silent Hug', story: 'You can tell {{partner}} just needs to be held after a tough day.', a: ['Hold Them Close', 'Affection +12, Stress -10', 'Tension melted away in seconds.'], b: ['Offer Quick Advice', 'Affection +2', 'They just wanted warmth first.'], flags: { requiresPartner: true }, posTone: 'good' },
  { cat: 'affection', emoji: '🧺', title: 'Park Picnic Date', story: 'Sunny Saturday afternoon begs for a picnic blanket.', a: ['Pack Picnic (R220)', 'Money -R220, Affection +14', 'Laughs, fruit, and sunshine!'], b: ['Relax At Home', 'Energy +6, Happy +5', 'Cozy frugal weekend.'], flags: { requiresPartner: true }, posTone: 'good' },

  // CELEBRATIONS (6)
  { cat: 'celebrations', emoji: '🎂', title: 'Partner Birthday Surprise', story: '{{partner}}\'s birthday is coming up this week!', a: ['Throw Warm Dinner (R750)', 'Money -R750, Affection +18', 'Unforgettable birthday memories!'], b: ['Heartfelt Homemade Cake', 'Money -R120, Affection +10', 'Personal effort meant everything.'], c: ['Forget Birthday', 'Trust -10, Affection -18', 'Missed birthday stung deeply.'], flags: { requiresPartner: true }, posTone: 'milestone' },
  { cat: 'celebrations', emoji: '🎈', title: 'Child Birthday Party', story: '{{child}} is excited to celebrate another year older!', a: ['Host Friends & Cake (R900)', 'Money -R900, Bond +16', 'Pure childhood magic at {{home}}.'], b: ['Family Cake At Home (R200)', 'Money -R200, Bond +10', 'Intimate, joyful, and affordable.'], flags: { requiresChild: true }, posTone: 'milestone' },
  { cat: 'celebrations', emoji: '🔥', title: 'Heritage Day Braai', story: 'Neighbours smell the coals and gather around {{home}}.', a: ['Host Heritage Braai (R600)', 'Money -R600, Happy +14', 'Boerewors, pap, music, and joy.'], b: ['Quiet Braai For Two (R220)', 'Money -R220, Affection +10', 'Cozy fire and good music.'], flags: { requiresCohabiting: true }, posTone: 'good' },
  { cat: 'celebrations', emoji: '🎄', title: 'Festive Season Budget', story: 'December celebrations are approaching fast.', a: ['Plan Sensible Festive (R1,200)', 'Money -R1,200, Happy +14', 'Joyful holiday with zero Januworry panic.'], b: ['Skip Big Spending', 'Stability +10, Happy +3', 'Smart savings started the new year strong.'], flags: { requiresCohabiting: true }, posTone: 'good' },
  { cat: 'celebrations', emoji: '💍', title: 'Relationship Anniversary', story: 'You reached another milestone together with {{partner}}.', a: ['Special Date Night (R850)', 'Money -R850, Affection +16', 'You toasted every storm you survived.'], b: ['Cook Their Favourite Meal', 'Affection +12, Money -R180', 'Intimate and meaningful.'], flags: { requiresPartner: true }, posTone: 'milestone' },
  { cat: 'celebrations', emoji: '🏆', title: 'Family Milestone Toast', story: 'Everyone accomplished something worth celebrating this period.', a: ['Toast With Juice & Cake', 'Happy +10, Stability +8', 'Positive family spirit shines bright.'], b: ['Write Family Memory', 'Security +8, Affection +8', 'A keepsake moment recorded forever.'], flags: { requiresCohabiting: true }, posTone: 'good' },

  // FAMILY EMERGENCIES (6)
  { cat: 'emergencies', emoji: '🚰', title: 'Burst Water Pipe!', story: 'Water is gushing beneath the kitchen sink at {{home}}!', a: ['Call Plumber (R1,200)', 'Money -R1,200, Safety +10', 'Fixed professionally with zero water damage.'], b: ['Patch Temporarily (R200)', 'Money -R200, Tension +6', 'Holding for now, needs proper fix soon.'], flags: { requiresCohabiting: true } },
  { cat: 'emergencies', emoji: '🌩️', title: 'Storm Roof Leak', story: 'Heavy Gauteng rain started dripping into the hallway.', a: ['Repair Roof (R1,800)', 'Money -R1,800, Safety +12', 'Home dry and secure again.'], b: ['Buckets & Towels Tonight', 'Clean -10, Safety -8', 'Stressful sleepless storm night.'], flags: { requiresCohabiting: true } },
  { cat: 'emergencies', emoji: '🚑', title: 'Sudden Fever Scare', story: 'Someone at {{home}} woke up burning with a high fever.', a: ['Private Clinic Care (R950)', 'Money -R950, Health +16', 'Fast diagnosis and quick recovery!'], b: ['Public Hospital Queue (R80)', 'Money -R80, Health +10', 'Long wait, proper care received.'], flags: { requiresCohabiting: true } },
  { cat: 'emergencies', emoji: '🔌', title: 'Power Surge Damaged Fridge', story: 'Load shedding return surge knocked out the fridge compressor.', a: ['Repair Fridge (R1,400)', 'Money -R1,400, Stability +10', 'Food saved and kitchen running smoothly.'], b: ['Use Cooler Box Temporarily', 'Tension +10, Clean -5', 'Inconvenient until replacement funds exist.'], flags: { requiresCohabiting: true } },
  { cat: 'emergencies', emoji: '🔒', title: 'Broken Gate Lock', story: 'The front security gate latch snapped leaving {{home}} vulnerable.', a: ['Replace Heavy Lock (R650)', 'Money -R650, Safety +14', 'Everyone slept safe and sound.'], b: ['Chain It Temporarily', 'Safety -6, Tension +8', 'Felt uneasy overnight.'], flags: { requiresCohabiting: true } },
  { cat: 'emergencies', emoji: '🚗', title: 'Family Car Breakdown', story: 'A flat battery and worn belt stranded the morning school/work run.', a: ['Fix Properly (R1,100)', 'Money -R1,100, Stability +8', 'Reliable transport restored.'], b: ['Use Taxis For Now (R350)', 'Money -R350, Exhaustion +8', 'Tiring commutes all week.'], flags: { requiresCohabiting: true } },

  // EXTENDED FAMILY (6)
  { cat: 'extended_family', emoji: '👵', title: 'Gogo Needs Groceries', story: 'Your grandmother called mentioning groceries are running low.', a: ['Send Grocery Parcel (R550)', 'Money -R550, Respect +12', 'Gogo blessed you warmly over the phone.'], b: ['Call & Promise Next Month', 'Respect -3', 'She understood gently.'], posTone: 'good' },
  { cat: 'extended_family', emoji: '👨‍👩‍👦', title: 'Black Tax Request', story: 'A cousin urgently asks for R1,000 for exam registration.', a: ['Help Within Budget (R1,000)', 'Money -R1,000, Respect +10', 'You lifted someone up responsibly.'], b: ['Contribute R350 Honestly', 'Money -R350, Stability +5', 'Balanced kindness with household protection.'], c: ['Decline Firmly', 'Tension +6, Stability +6', 'Protected household bills cleanly.'] },
  { cat: 'extended_family', emoji: '🏠', title: 'In-Laws Weekend Visit', story: '{{partner}}\'s parents are driving over to inspect {{home}}.', a: ['Prepare Warm Welcome (R450)', 'Money -R450, Respect +14', 'They left impressed and praising you both.'], b: ['Keep Visit Casual', 'Respect +4, Energy +2', 'Simple tea and relaxed chatting.'], flags: { requiresPartner: true } },
  { cat: 'extended_family', emoji: '🗣️', title: 'Meddling Aunt Advice', story: 'An aunt criticises how you manage household chores and money.', a: ['Back Partner Politely', 'Respect +14, Trust +10', 'Unified front impressed {{partner}} deeply.'], b: ['Agree With Aunt', 'Trust -14, Tension +16', '{{partner}} felt betrayed in their own home.'], flags: { requiresPartner: true } },
  { cat: 'extended_family', emoji: '🚗', title: 'Holiday Drive To Rural Home', story: 'Extended family invites everyone home for a weekend gathering.', a: ['Make The Trip (R700)', 'Money -R700, Happy +12', 'Roots refreshed and cousins reunited.'], b: ['Send Warm Video Call', 'Stability +5, Happy +4', 'Saved fuel money while staying connected.'] },
  { cat: 'extended_family', emoji: '🕊️', title: 'Family Mediation Request', story: 'Two siblings are feuding and want you to help calm things.', a: ['Mediate Calmly', 'Respect +10, Happy +4', 'Peace slowly returned to the family group chat.'], b: ['Stay Out Of Drama', 'Stress -6', 'Kept your household protected from stress.'] },

  // CHILD DEVELOPMENT (6)
  { cat: 'child_development', emoji: '👣', title: 'First Steps!', story: '{{child}} let go of the coffee table and walked three wobbly steps!', a: ['Cheer & Record Moment', 'Bond +14, Happy +14', 'Core memory unlocked forever!'], b: ['Hug Quietly', 'Bond +8, Happy +8', 'Proud tear wiped away.'], flags: { requiresChild: true, requiresChildStage: ['toddler'] }, posTone: 'milestone' },
  { cat: 'child_development', emoji: '🗣️', title: 'First Full Sentence', story: '{{child}} pointed outside and said a full clear sentence for the first time.', a: ['Encourage & Read More', 'Bond +12, Security +10', 'Language skills blossomed fast.'], b: ['Laugh & Clap', 'Bond +6, Happy +8', 'Joy filled the lounge.'], flags: { requiresChild: true, requiresChildStage: ['toddler'] }, posTone: 'milestone' },
  { cat: 'child_development', emoji: '🎨', title: 'Art Talent Discovered', story: '{{child}} spent two hours sketching amazing township street scenes.', a: ['Buy Art Supplies (R280)', 'Money -R280, Bond +12', 'You nurtured real creativity early.'], b: ['Pin Drawings On Fridge', 'Bond +8, Happy +8', '{{child}} grinned every time they passed.'], flags: { requiresChild: true, requiresChildStage: ['child'] }, posTone: 'good' },
  { cat: 'child_development', emoji: '📖', title: 'Bedtime Reading Habit', story: '{{child}} asks for another chapter of a storybook before lights out.', a: ['Read Together Every Night', 'Security +12, Bond +12', 'Reading turned into your special bond.'], b: ['Say Lights Out Now', 'Energy +4, Bond -3', 'Quick sleep, slightly sad sigh.'], flags: { requiresChild: true, requiresChildStage: ['infant', 'toddler', 'child'] } },
  { cat: 'child_development', emoji: '🧠', title: 'Confidence Boost Needed', story: '{{child}} feels shy making new friends at school.', a: ['Roleplay & Encourage', 'Security +12, Bond +10', '{{child}} walked into school smiling wider.'], b: ['Tell Them Toughen Up', 'Security -8, Bond -6', 'They felt lonely handling it alone.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'child_development', emoji: '🔑', title: 'First Responsibility Chores', story: '{{child}} is old enough to help tidy their own room.', a: ['Teach Kindly + Pocket Money', 'Bond +10, Clean +8', 'Independence and pride grew together.'], b: ['Do It Yourself Quickly', 'Clean +5, Energy -4', 'Faster now, slower growth later.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },

  // SCHOOLING (6)
  { cat: 'schooling', emoji: '📝', title: 'Parent-Teacher Meeting', story: 'The school invited parents to discuss {{child}}\'s progress.', a: ['Attend Meeting', 'Bond +10, Respect +10', 'Teacher praised your active involvement!'], b: ['Skip For Busy Day', 'Bond -8, Respect -8', 'Missed important learning feedback.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'schooling', emoji: '🎒', title: 'New School Uniform', story: '{{child}} outgrew their blazer and school shoes.', a: ['Buy Quality Set (R950)', 'Money -R950, Security +10', '{{child}} walked to class proud and confident.'], b: ['Buy Second-Hand (R300)', 'Money -R300, Security +4', 'Smart budget save, clean look.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'schooling', emoji: '📊', title: 'Tough Report Card', story: '{{child}} dropped a grade level in mathematics this term.', a: ['Arrange Tutor (R600)', 'Money -R600, Security +10', 'Targeted help quickly restored confidence.'], b: ['Coach Together At Home', 'Bond +10, Energy -8', 'Consistent practice brought marks back up.'], c: ['Shout & Ground Them', 'Security -12, Tension +12', 'Fear made studying even harder.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'schooling', emoji: '🚌', title: 'School Excursion Permission', story: '{{child}}\'s class is visiting the science museum next week.', a: ['Pay Trip Fee (R220)', 'Money -R220, Happy +12', 'They talked about dinosaurs all week!'], b: ['Decline Trip', 'Happy -8, Security -4', 'Disappointed watching classmates leave.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'schooling', emoji: '📚', title: 'Exam Week Quiet Hours', story: '{{child}} is cramming hard for final exams at {{home}}.', a: ['Enforce Quiet Study Home', 'Stability +10, Bond +10', 'Calm environment helped them shine.'], b: ['Host Loud Visitors', 'Bond -10, Tension +12', 'Noise ruined their study night.'], flags: { requiresChild: true, requiresChildStage: ['teen'] } },
  { cat: 'schooling', emoji: '🎓', title: 'Award Ceremony Pride', story: '{{child}} won a certificate for improvement at assembly!', a: ['Attend & Take Photos', 'Bond +16, Happy +16', 'Unforgettable proud parent moment.'], b: ['Congratulate At Home', 'Bond +6, Happy +6', 'Sweet, though they wished you were there.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] }, posTone: 'milestone' },

  // HOUSING (6)
  { cat: 'housing', emoji: '🏡', title: 'Need More Bedroom Space', story: 'Growing family life at {{home}} feels tight on space.', a: ['Start Upgrade Savings (R2,000)', 'Money -R2,000, Stability +14', 'A concrete step toward a bigger home.'], b: ['Rearrange Furniture Smartly', 'Clean +10, Tension -6', 'Surprisingly roomier layout!'], flags: { requiresCohabiting: true } },
  { cat: 'housing', emoji: '🎨', title: 'Fresh Coat Of Paint', story: 'The lounge walls at {{home}} look tired and scuffed.', a: ['Paint Together (R450)', 'Money -R450, Clean +16', 'Bright warm walls made home feel brand new!'], b: ['Leave It As Is', 'Money R0', 'Saved money for groceries.'], flags: { requiresCohabiting: true }, posTone: 'good' },
  { cat: 'housing', emoji: '🔊', title: 'Noisy Street Neighbours', story: 'Loud speakers next door rattled windows past midnight.', a: ['Speak Calmly Next Door', 'Safety +6, Tension -8', 'They turned the bass down politely.'], b: ['Bang Wall In Anger', 'Tension +12, Anger +10', 'Escalated into shouting across the yard.'], flags: { requiresCohabiting: true } },
  { cat: 'housing', emoji: '🌱', title: 'Yard Garden Project', story: 'A sunny corner outside {{home}} could grow spinach and tomatoes.', a: ['Plant Garden (R180)', 'Money -R180, Stability +8', 'Fresh veggies and peaceful weekend hobby.'], b: ['Skip Gardening', 'Energy +2', 'Kept weekends free.'], flags: { requiresCohabiting: true }, posTone: 'good' },
  { cat: 'housing', emoji: '📈', title: 'Annual Rent Increase', story: 'Landlord announced a modest rent adjustment for next cycle.', a: ['Budget & Stay', 'Stability +6', 'Kept kids settled near school.'], b: ['Negotiate Lower Hike', 'Respect +6, Stability +8', 'Landlord agreed to a smaller increase!'], flags: { requiresCohabiting: true } },
  { cat: 'housing', emoji: '🛡️', title: 'Neighbourhood Watch Meeting', story: 'Locals gathered to discuss street lighting and safety.', a: ['Attend & Join Group', 'Safety +12, Stability +6', 'Your street feels noticeably safer.'], b: ['Stay Home Tonight', 'Safety -2', 'Skipped the community chat.'], flags: { requiresCohabiting: true } },

  // SEPARATION (5)
  { cat: 'separation', emoji: '💔', title: 'Serious Break Talk', story: '{{partner}} sits across from you quietly: "I don\'t think we are working like this anymore."', a: ['Suggest Counselling First', 'Tension -10, Trust +6', 'You opened a respectful chance to heal.', ], b: ['Agree To Temporary Break', 'Tension -6, Stability -10', 'Space agreed while emotions cool.'], c: ['Separate Cleanly', 'Tension +8, Stability -16', 'You agreed to separate households respectfully.'], flags: { requiresHighTension: true } },
  { cat: 'separation', emoji: '📦', title: 'Dividing Belongings Calmly', story: 'Discussions around who keeps which furniture turned tense.', a: ['Split Fairly', 'Respect +10, Tension -10', 'Maturity kept dignity intact.'], b: ['Fight Over Every Item', 'Tension +18, Anger +16', 'Everyone left exhausted and bitter.'], flags: { requiresSeparated: true } },
  { cat: 'separation', emoji: '🧳', title: 'Emotional Distance Warning', story: '{{partner}} has been sleeping facing the wall and speaking rarely.', a: ['Address It With Love', 'Trust +8, Affection +10', 'You caught the drift before it broke you.'], b: ['Ignore The Silence', 'Tension +14, Affection -12', 'Silence hardened into resentment.'], flags: { requiresPartner: true } },
  { cat: 'separation', emoji: '📝', title: 'Trial Separation Agreement', story: 'Setting clear rules around space and co-parenting helps reduce stress.', a: ['Write Clear Boundaries', 'Stability +10, Respect +10', 'Calm structure protected everyone.'], b: ['Wing It Day By Day', 'Tension +12, Stability -8', 'Mixed signals kept hurting both of you.'], flags: { requiresSeparated: true } },
  { cat: 'separation', emoji: '🗣️', title: 'Friends Taking Sides', story: 'Mutual friends keep gossiping about your relationship troubles.', a: ['Keep Matters Private', 'Respect +10, Tension -8', 'Dignity stopped extra drama.'], b: ['Vent Loudly On Socials', 'Trust -14, Tension +16', 'Screenshots made reconciliation much harder.'], flags: { requiresSeparated: true } },

  // RECONCILIATION (5)
  { cat: 'reconciliation', emoji: '🕊️', title: 'Coffee To Talk Things Through', story: '{{partner}} asks to meet for coffee and talk honestly about rebuilding.', a: ['Meet With Open Heart', 'Trust +12, Affection +14', 'Honest apologies brought warmth back.'], b: ['Keep Polite Distance', 'Respect +4, Stability +4', 'Not ready yet, but peaceful.'], flags: { requiresSeparated: true }, posTone: 'good' },
  { cat: 'reconciliation', emoji: '🛋️', title: 'Counselling Breakthrough', story: 'A calm counselling session helped both of you hear each other clearly.', a: ['Commit To New Habits', 'Trust +14, Tension -16', 'Real change started taking root.'], b: ['Stay Defensive', 'Trust -6, Tension +6', 'Old patterns lingered.'], flags: { requiresPartner: true }, posTone: 'milestone' },
  { cat: 'reconciliation', emoji: '✉️', title: 'Sincere Apology Letter', story: 'Writing down accountability without excuses softened hard feelings.', a: ['Send Thoughtful Letter', 'Trust +10, Affection +10', '{{partner}} read it twice with teary eyes.'], b: ['Wait For Them First', 'Tension +4', 'Pride stalled progress.'], flags: { requiresLowTrust: true } },
  { cat: 'reconciliation', emoji: '🤝', title: 'Fresh Start Promise', story: 'Both of you discuss leaving past resentment in the past.', a: ['Rebuild Together', 'Trust +14, Stability +14', 'A stronger chapter began together.'], b: ['Take It Very Slowly', 'Trust +6, Stability +6', 'Gentle realistic pacing.'], flags: { requiresSeparated: true }, posTone: 'milestone' },
  { cat: 'reconciliation', emoji: '🌅', title: 'Quiet Morning Truce', story: 'After days of storm, you both shared tea watching sunrise.', a: ['Start Fresh Today', 'Affection +12, Tension -14', 'Peace quietly reclaimed {{home}}.'], b: ['Stay Guarded', 'Tension +2', 'Still cautious, slowly warming up.'], flags: { requiresHighTension: true } },

  // MAINTENANCE (5)
  { cat: 'maintenance', emoji: '💵', title: 'Child Maintenance Check-In', story: 'School uniforms and food costs rose for {{child}} this cycle.', a: ['Pay Extra Support (R600)', 'Money -R600, Respect +12', 'Your child never feels forgotten.'], b: ['Pay Agreed Amount Only', 'Stability +4', 'Obligations kept right on schedule.'], flags: { requiresChild: true } },
  { cat: 'maintenance', emoji: '🧾', title: 'Maintenance Receipt Saved', story: 'Keeping clear EFT proofs prevents misunderstandings later.', a: ['Log Payment Neatly', 'Trust +8, Stability +8', 'Clean record kept both sides calm.'], b: ['Pay Cash No Proof', 'Trust -4, Tension +8', 'Risky habit if disputes arise.'], flags: { requiresChild: true } },
  { cat: 'maintenance', emoji: '⚖️', title: 'Fair Contribution Talk', story: 'You review income ratios so child support remains fair and realistic.', a: ['Adjust Fairly Together', 'Respect +12, Tension -10', 'No court battles needed — mutual fairness!'], b: ['Refuse To Discuss', 'Tension +16, Respect -12', 'Escalation risk grew quickly.'], flags: { requiresSeparated: true, requiresChild: true } },
  { cat: 'maintenance', emoji: '🏥', title: 'Shared Medical Bill', story: '{{child}} needed prescription medicine unexpectedly.', a: ['Split 50/50 Immediately (R320)', 'Money -R320, Respect +10', 'Quick teamwork cared for {{child}}.'], b: ['Delay Your Half', 'Trust -10, Tension +12', 'Resentment spiked around childcare.'], flags: { requiresChild: true } },
  { cat: 'maintenance', emoji: '📅', title: 'On-Time Payment Streak', story: 'Consistent support gave {{child}} real emotional security.', a: ['Keep Commitment Proudly', 'Bond +10, Respect +10', 'Steady reliability makes all the difference.'], b: ['Treat As Chore', 'Respect +2', 'Paid, little warmth.'], flags: { requiresChild: true }, posTone: 'good' },

  // CUSTODY (5)
  { cat: 'custody', emoji: '📅', title: 'Weekend Visitation Swap', story: 'A work shift collided with your scheduled weekend with {{child}}.', a: ['Swap Fairly For Next Weekend', 'Respect +8, Bond +8', 'Flexible co-parenting worked smoothly.'], b: ['Cancel Without Notice', 'Bond -12, Tension +14', '{{child}} waited by the gate sadly.'], flags: { requiresChild: true } },
  { cat: 'custody', emoji: '🎄', title: 'Holiday Custody Schedule', story: 'Both parents want quality December time with {{child}}.', a: ['Alternate Holidays Fairly', 'Respect +12, Security +10', '{{child}} gets loving memories with everyone.'], b: ['Argue Over Dates', 'Tension +14, Security -10', 'Stress overshadowed the holiday joy.'], flags: { requiresSeparated: true, requiresChild: true } },
  { cat: 'custody', emoji: '📞', title: 'Midweek Video Call', story: '{{child}} misses hearing your voice during the busy school week.', a: ['Call For 20 Minutes', 'Bond +10, Security +10', 'Small consistent moments build huge trust.'], b: ['Text Tomorrow', 'Bond -4', 'Busy night, missed connection.'], flags: { requiresChild: true } },
  { cat: 'custody', emoji: '🚗', title: 'School Pickup Handoff', story: 'Punctual handoffs keep co-parenting respectful.', a: ['Arrive 10 Mins Early', 'Respect +10, Bond +8', 'Smooth cheerful greeting.'], b: ['Arrive 40 Mins Late', 'Tension +12, Respect -8', 'Tension flared at the gate.'], flags: { requiresChild: true } },
  { cat: 'custody', emoji: '🤝', title: 'Put Child First Pact', story: 'Both sides remind each other never to use {{child}} as a messenger.', a: ['Agree Completely', 'Security +16, Respect +12', '{{child}} feels safe loving both parents.'], b: ['Complain About Ex', 'Security -14, Tension +14', 'Putting a child in the middle hurts deeply.'], flags: { requiresChild: true } },

  // MARRIAGE (6)
  { cat: 'marriage', emoji: '💍', title: 'Talk About Getting Married', story: '{{partner}} wonders how you see marriage and lobola in your future.', a: ['Express Commitment', 'Affection +14, Stability +10', 'Warm excitement about building a lasting marriage.'], b: ['Discuss Timing Honestly', 'Trust +8, Respect +8', 'Grounded mature planning together.'], flags: { requiresPartner: true }, posTone: 'milestone' },
  { cat: 'marriage', emoji: '🐄', title: 'Lobola Negotiations Prep', story: 'Uncles and aunts prepare for respectful traditional family talks.', a: ['Prepare With Respect (R3,000)', 'Money -R3,000, Respect +16', 'Both families celebrated unity warmly!'], b: ['Keep Negotiations Modest', 'Respect +10, Stability +10', 'Practical love over flashy debt.'], flags: { requiresPartner: true }, posTone: 'milestone' },
  { cat: 'marriage', emoji: '💒', title: 'Wedding Budget Reality', story: 'Deciding between a huge wedding and saving for a home.', a: ['Intimate Meaningful Wedding (R5,000)', 'Money -R5,000, Stability +16', 'Magical day with zero crippling debt!'], b: ['Plan Dream Celebration Later', 'Affection +8, Stability +8', 'Smart financial teamwork.'], flags: { requiresPartner: true }, posTone: 'milestone' },
  { cat: 'marriage', emoji: '📝', title: 'Discussing Surname Choice', story: 'You chat respectfully about family names and heritage.', a: ['Decide Together Respectfully', 'Respect +12, Affection +10', 'Equal voice strengthened your marriage.'], b: ['Dismiss Their Preference', 'Tension +12, Respect -10', 'Hurtful tone dampened the mood.'], flags: { requiresMarried: true } },
  { cat: 'marriage', emoji: '🌟', title: 'Vow Renewal Moment', story: 'Quiet reflection on how far your marriage has travelled.', a: ['Write Fresh Promises', 'Affection +16, Trust +12', 'Deep gratitude filled {{home}}.'], b: ['Simple Toast At Home', 'Affection +8, Happy +8', 'Sweet understated love.'], flags: { requiresMarried: true }, posTone: 'milestone' },
  { cat: 'marriage', emoji: '🛡️', title: 'Protect The Marriage Team', story: 'Outside gossip tried stirring drama between you and {{partner}}.', a: ['Stand Firm As A Team', 'Trust +14, Respect +14', 'Unbreakable loyalty!'], b: ['Entertain The Gossip', 'Trust -14, Tension +16', 'Unnecessary crack in trust.'], flags: { requiresMarried: true } },

  // BEREAVEMENT (5)
  { cat: 'bereavement', emoji: '🕊️', title: 'Elder Passed Away', story: 'Sad news arrived that a respected family elder passed on.', a: ['Contribute To Funeral (R1,200)', 'Money -R1,200, Respect +14', 'You honoured the family with grace and warmth.'], b: ['Attend & Support Emotionally', 'Happy -8, Respect +10', 'Your quiet presence comforted everyone.'] },
  { cat: 'bereavement', emoji: '🕯️', title: 'Anniversary Candle Lighting', story: 'One year since losing someone dear — the house feels quiet today.', a: ['Light Candle & Share Stories', 'Security +10, Affection +10', 'Grief felt lighter held together.'], b: ['Sit Quietly Alone', 'Happy -4', 'Gentle solitude helped process memories.'] },
  { cat: 'bereavement', emoji: '🍲', title: 'Supporting Grieving Partner', story: '{{partner}} is grieving deeply over a close family loss.', a: ['Handle House & Hold Them', 'Trust +14, Affection +16', 'They will never forget how gently you stood by them.'], b: ['Give Awkward Silence', 'Affection -6, Tension +6', 'They wished for warmer comfort.'], flags: { requiresPartner: true } },
  { cat: 'bereavement', emoji: '📜', title: 'Estate Paperwork Help', story: 'Family needs calm help organising important estate documents.', a: ['Help Organise Carefully', 'Respect +12, Stability +10', 'Smooth orderly process prevented conflict.'], b: ['Avoid Paperwork', 'Tension +6', 'Delays stretched emotions thinner.'] },
  { cat: 'bereavement', emoji: '🌳', title: 'Planting A Memory Tree', story: 'Planting a small tree outside {{home}} honors loved ones.', a: ['Plant Together (R250)', 'Money -R250, Happy +10', 'Living beauty keeping memories alive.'], b: ['Frame Photo Instead', 'Happy +6', 'Warm corner in the lounge.'], posTone: 'good' },
];

// Additional 13 rich templates to surpass 150+ unique data-driven templates (Total = 3 + 137 + 16 = 156!)
const EXTRA_SEEDS: SeedTemplate[] = [
  { cat: 'cleaning', emoji: '🧹', title: 'Sweeping The Stoep', story: 'Red dust blew across the front stoep of {{home}}.', a: ['Sweep & Hose Down', 'Clean +8, Safety +2', 'The entrance looks proud and welcoming.'], b: ['Ignore Dust', 'Clean -4', 'Dust keeps tracking inside.'], flags: { requiresCohabiting: true } },
  { cat: 'cleaning', emoji: '❄️', title: 'Defrosting The Fridge', story: 'Thick ice built up inside the freezer drawer.', a: ['Defrost & Organise', 'Clean +10, Stability +4', 'More space and lower electricity draw!'], b: ['Leave It Iced', 'Clean -3', 'Harder to shut the freezer door.'], flags: { requiresCohabiting: true } },
  { cat: 'finances', emoji: '📱', title: 'Uncapped Wi-Fi Renewal', story: 'Monthly fibre/LTE data for work and homework is due.', a: ['Pay Wi-Fi (R450)', 'Money -R450, Stability +8', 'Schoolwork and jobs stay smoothly online.'], b: ['Pause Subscription', 'Tension +6, Stability -4', 'Everyone rations phone airtime.'], flags: { requiresCohabiting: true } },
  { cat: 'finances', emoji: '💡', title: 'Load Shedding Backup', story: 'Frequent blackouts disrupt dinner and bedtime at {{home}}.', a: ['Buy Rechargeable Lamp (R350)', 'Money -R350, Safety +10', 'Warm reliable light whenever power cuts!'], b: ['Stick To Candles', 'Safety -4, Odour +4', 'Cheap fix, watch flames carefully.'], flags: { requiresCohabiting: true } },
  { cat: 'parenting', emoji: '🪥', title: 'Evening Tooth Brushing', story: '{{child}} begs to skip brushing teeth tonight.', a: ['Turn Into Fun Song', 'Bond +8, Security +6', 'Clean smiles and giggles before sleep.'], b: ['Skip Just Once', 'Health -3', 'Sweet relief now, risky habit later.'], flags: { requiresChild: true, requiresChildStage: ['toddler', 'child'] } },
  { cat: 'parenting', emoji: '🍎', title: 'Healthy Lunchbox Prep', story: 'Morning rush is easier when school lunches are ready.', a: ['Prep Fruit & Sandwiches', 'Bond +8, Health +6', 'Energised learning all morning!'], b: ['Hand R30 Tuck Money', 'Money -R30, Health -2', 'Chips and sweets win again.'], flags: { requiresChild: true, requiresChildStage: ['child', 'teen'] } },
  { cat: 'parenting', emoji: '🚲', title: 'Learning To Ride', story: '{{child}} wants to learn riding a bicycle on the quiet street.', a: ['Run Beside & Cheer', 'Bond +14, Happy +14', 'First balance ride — huge cheering!'], b: ['Too Busy Today', 'Bond -5', 'Disappointed kick at the pedal.'], flags: { requiresChild: true, requiresChildStage: ['child'] }, posTone: 'milestone' },
  { cat: 'affection', emoji: '🎧', title: 'Shared Playlist Swap', story: '{{partner}} builds a playlist dedicated to your memories together.', a: ['Listen Together & Add Songs', 'Affection +10, Happy +8', 'Nostalgia warmed the whole room.'], b: ['Glance Later', 'Affection +2', 'Nice thought, busy evening.'], flags: { requiresPartner: true }, posTone: 'good' },
  { cat: 'affection', emoji: '💆', title: 'Shoulder Massage After Work', story: '{{partner}}\'s shoulders are rock hard after a long commute.', a: ['Give 15-Min Massage', 'Affection +12, Exhaustion -10', 'Deep sigh of gratitude.'], b: ['Suggest Stretching', 'Affection +2', 'Practical but brief.'], flags: { requiresPartner: true }, posTone: 'good' },
  { cat: 'trust', emoji: '🔑', title: 'Emergency Contact Update', story: '{{partner}} asks to list you as their primary emergency contact.', a: ['Say Yes Proudly', 'Trust +10, Respect +10', 'Deep milestone of reliability.'], b: ['Hesitate Slightly', 'Trust -6, Tension +6', 'Uncertainty lingered briefly.'], flags: { requiresPartner: true } },
  { cat: 'extended_family', emoji: '🎉', title: 'Cousin Lobola Celebration', story: 'Family invited you to celebrate a cousin\'s traditional ceremony.', a: ['Dress Up & Attend (R400)', 'Money -R400, Happy +12', 'Laughter, traditional attire, and bonding!'], b: ['Send Warm Wishes', 'Respect +2', 'Polite message kept ties warm.'] },
  { cat: 'housing', emoji: '🪟', title: 'Curtains & Privacy Upgrade', story: 'Morning sunlight floods the bedroom way too early.', a: ['Hang Blockout Curtains (R550)', 'Money -R550, Energy +10', 'Better sleep and cozy privacy!'], b: ['Keep Thin Curtains', 'Energy -2', 'Bright 5:30 AM wake-up calls.'], flags: { requiresCohabiting: true } },
  { cat: 'marriage', emoji: '📆', title: 'Annual Family Goals Night', story: 'Over dinner, you list three dreams for your marriage next year.', a: ['Plan Dreams Together', 'Stability +14, Affection +12', 'Shared vision keeps love focused!'], b: ['Live Day To Day', 'Affection +3', 'Relaxed pace, less direction.'], flags: { requiresMarried: true }, posTone: 'good' },
  { cat: 'substance_use', emoji: '🥤', title: 'Sober Braai Challenge', story: 'Friends dare you to try a weekend braai completely alcohol-free.', a: ['Accept Proudly', 'Willpower +8, Trust +10', 'Woke up Sunday crisp and proud!'], b: ['Crack Open A Cold One', 'Willpower -4, Tension +4', 'Old habit slipped straight back.'], flags: { requiresSubstanceHistory: true } },
  { cat: 'employment', emoji: '💻', title: 'Evening Upskilling Course', story: '{{partner}} offers to handle dinner so you can study an online course.', a: ['Study Focused & Thank Them', 'Respect +10, Stability +10', 'Teamwork accelerated both your futures.'], b: ['Scroll Socials Instead', 'Trust -6, Respect -6', 'Wasted their thoughtful sacrifice.'], flags: { requiresPartner: true } },
  { cat: 'exhaustion', emoji: '🌧️', title: 'Rainy Indoor Family Day', story: 'Heavy rain keeps everyone inside {{home}} all Saturday.', a: ['Board Games & Hot Milo', 'Happy +12, Tension -10', 'Coziest rainy day all year!'], b: ['Everyone Stays On Phones', 'Tension +6', 'Together in one room, miles apart.'], flags: { requiresCohabiting: true }, posTone: 'good' },
];

function parseSimpleChoice(
  id: string,
  tuple: [string, string, string],
  idx: number,
  posTone: 'good' | 'milestone' = 'good'
): DomesticEventChoice {
  const [label, sublabel, outcomeText] = tuple;
  const sub = sublabel.toLowerCase();
  const isPositive = idx === 0;
  const c: DomesticEventChoice = {
    id,
    label,
    sublabel,
    outcomeText,
    tone: isPositive ? posTone : sub.includes('-') && !sub.includes('+') ? 'bad' : 'normal',
  };

  // Parse common cost pattern R### or R#,###
  const moneyMatch = sublabel.match(/Money\s*-\s*R([\d,]+)/i);
  if (moneyMatch) {
    c.costCents = Math.round(Number(moneyMatch[1].replace(/,/g, '')) * 100);
  }
  const trustM = sublabel.match(/Trust\s*([+-]\d+)/i);
  if (trustM) c.trustDelta = Number(trustM[1]);
  const affM = sublabel.match(/Affection\s*([+-]\d+)/i);
  if (affM) c.affectionDelta = Number(affM[1]);
  const respM = sublabel.match(/Respect\s*([+-]\d+)/i);
  if (respM) c.respectDelta = Number(respM[1]);
  const satM = sublabel.match(/Satisfaction\s*([+-]\d+)/i);
  if (satM) c.satisfactionDelta = Number(satM[1]);
  const tensM = sublabel.match(/Tension\s*([+-]\d+)/i);
  if (tensM) c.tensionDelta = Number(tensM[1]);
  const cleanM = sublabel.match(/Clean\s*([+-]\d+)/i);
  if (cleanM) c.cleanlinessDelta = Number(cleanM[1]);
  const odourM = sublabel.match(/Odour\s*([+-]\d+)/i);
  if (odourM) c.odourDelta = Number(odourM[1]);
  const stabM = sublabel.match(/Stability\s*([+-]\d+)/i);
  if (stabM) c.stabilityDelta = Number(stabM[1]);
  const exhM = sublabel.match(/Exhaustion\s*([+-]\d+)/i);
  if (exhM) c.partnerExhaustionDelta = Number(exhM[1]);
  const eneM = sublabel.match(/Energy\s*([+-]\d+)/i);
  if (eneM) c.energyDelta = Number(eneM[1]);
  const angM = sublabel.match(/Anger\s*([+-]\d+)/i);
  if (angM) c.partnerAngerDelta = Number(angM[1]);
  const hapM = sublabel.match(/Happy\s*([+-]\d+)/i);
  if (hapM) c.playerHappinessDelta = Number(hapM[1]);
  const hlthM = sublabel.match(/Health\s*([+-]\d+)/i);
  if (hlthM) c.playerHealthDelta = Number(hlthM[1]);
  const wpM = sublabel.match(/Willpower\s*([+-]\d+)/i);
  if (wpM) c.playerWillpowerDelta = Number(wpM[1]);
  const bondM = sublabel.match(/Bond\s*([+-]\d+)/i);
  if (bondM) c.childBondDelta = Number(bondM[1]);
  const secM = sublabel.match(/Security\s*([+-]\d+)/i);
  if (secM) c.childSecurityDelta = Number(secM[1]);

  if ((c.trustDelta ?? 0) >= 8 || (c.affectionDelta ?? 0) >= 10) {
    c.memoryCategory = 'kindness';
    c.memoryImpact = 'positive';
  } else if ((c.trustDelta ?? 0) <= -10) {
    c.memoryCategory = 'broken_promise';
    c.memoryImpact = 'negative';
    c.memoryPersistent = (c.trustDelta ?? 0) <= -14;
  } else if ((c.childBondDelta ?? 0) >= 8) {
    c.memoryCategory = 'parenting';
    c.memoryImpact = 'positive';
  }
  return c;
}

function buildSeededEvents(seeds: SeedTemplate[], prefix: string): DomesticEventTemplate[] {
  return seeds.map((s, i) => {
    const choices: DomesticEventChoice[] = [
      parseSimpleChoice('opt_a', s.a, 0, s.posTone ?? 'good'),
      parseSimpleChoice('opt_b', s.b, 1),
    ];
    if (s.c) choices.push(parseSimpleChoice('opt_c', s.c, 2));
    return {
      id: `${prefix}_${s.cat}_${i + 1}`,
      category: s.cat,
      title: s.title,
      emoji: s.emoji,
      priority: s.cat === 'emergencies' || s.cat === 'separation' ? 8 : 5,
      probability: 0.42,
      cooldownPeriods: 4,
      ...(s.flags ?? {}),
      storyTemplate: s.story,
      choices,
    };
  });
}

// Also generate 10 additional curated everyday SA domestic micro-situations so count is comfortably 155+
const DAILY_PULSE_SEEDS: SeedTemplate[] = [
  { cat: 'affection', emoji: '☕', title: 'Warm Morning Rooibos', story: '{{partner}} brings you a steaming mug of rooibos at {{home}}.', a: ['Thank Them Warmly', 'Affection +8, Happy +6', 'Little kindnesses keep homes happy.'], b: ['Sip Quietly', 'Energy +4', 'Quick cozy sip before the rush.'], flags: { requiresCohabiting: true }, posTone: 'good' },
  { cat: 'cleaning', emoji: '🛏️', title: 'Unmade Bed', story: 'The duvet has been bunched in a corner since morning.', a: ['Make The Bed', 'Clean +6, Tension -3', 'Instantly tidier bedroom!'], b: ['Leave It Messy', 'Clean -3', 'Wait till bedtime to fix it.'], flags: { requiresCohabiting: true } },
  { cat: 'finances', emoji: '🪙', title: 'Loose Coin Jar', story: 'Counting coins in the kitchen jar turned up R120!', a: ['Put Toward Groceries', 'Stability +6, Happy +4', 'Free bread and milk money!'], b: ['Split For Treats', 'Happy +6', 'Two cold drinks on a hot day.'], flags: { requiresCohabiting: true }, posTone: 'good' },
  { cat: 'parenting', emoji: '🧩', title: 'Puzzle Afternoon', story: '{{child}} dumps a 50-piece puzzle onto the lounge rug.', a: ['Build It Together', 'Bond +10, Security +6', 'Proud high-five on the final piece!'], b: ['Let Them Solo It', 'Clean -2', 'They focused quietly on their own.'], flags: { requiresChild: true, requiresChildStage: ['toddler', 'child'] } },
  { cat: 'trust', emoji: '📍', title: 'Shared Live Location', story: 'Late rain makes driving home tricky tonight.', a: ['Share Live Pin Calmly', 'Trust +8, Tension -6', 'Both of you felt reassured.'], b: ['Forget To Update', 'Tension +6', 'A worried call greeted your arrival.'], flags: { requiresPartner: true } },
  { cat: 'extended_family', emoji: '📞', title: 'Sunday Call To Parents', story: 'Your parents have not heard your voice in a while.', a: ['Call & Catch Up', 'Happy +8, Respect +6', 'Big smiles hearing everyone is okay.'], b: ['Send Short Voice Note', 'Happy +3', 'Brief hello between chores.'] },
  { cat: 'housing', emoji: '🌿', title: 'Fresh Breeze Through Windows', story: 'A crisp morning begs for open windows across {{home}}.', a: ['Air Out The Whole House', 'Clean +8, Odour -10', 'Fresh crisp air instantly lifted moods.'], b: ['Keep Curtains Shut', 'Odour +4', 'Stale indoor air stayed trapped.'], flags: { requiresCohabiting: true } },
  { cat: 'exhaustion', emoji: '📵', title: 'Phone-Free Dinner', story: 'Everyone checks phones instead of talking at the table.', a: ['Phones Away For 1 Hour', 'Affection +10, Tension -8', 'Real laughter returned to dinner!'], b: ['Keep Scrolling', 'Tension +5', 'Quiet clinking forks only.'], flags: { requiresCohabiting: true } },
  { cat: 'marriage', emoji: '🗝️', title: 'Future Retirement Dream', story: 'You chat about buying a quiet coastal spot together one day.', a: ['Dream & Save R500', 'Money -R500, Affection +10', 'Shared hope lights up everyday stress.'], b: ['Just Dream Tonight', 'Affection +6', 'Warm hopeful conversation.'], flags: { requiresMarried: true }, posTone: 'good' },
  { cat: 'celebrations', emoji: '📺', title: 'Bafana / Springboks Match Day', story: 'Big national match kicks off on TV at {{home}}!', a: ['Wear Jerseys & Cheer (R180)', 'Money -R180, Happy +12', 'Loud cheers and family spirit!'], b: ['Watch Quietly', 'Happy +5', 'Relaxed game on the couch.'], flags: { requiresCohabiting: true }, posTone: 'good' },
];

export const DOMESTIC_EVENTS_CATALOG: DomesticEventTemplate[] = [
  ...FEATURED_DOMESTIC_EVENTS,
  ...buildSeededEvents(SEEDS, 'dom'),
  ...buildSeededEvents(EXTRA_SEEDS, 'dom_x'),
  ...buildSeededEvents(DAILY_PULSE_SEEDS, 'dom_p'),
];

export const DOMESTIC_EVENT_COUNT = DOMESTIC_EVENTS_CATALOG.length;
