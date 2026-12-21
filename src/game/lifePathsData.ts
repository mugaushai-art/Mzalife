export type LifePathId =
  | 'monk'
  | 'criminal'
  | 'doctor'
  | 'police'
  | 'taxi_driver'
  | 'pastor'
  | 'sangoma'
  | 'teacher'
  | 'mechanic'
  | 'spaza_owner'
  | 'soccer_player'
  | 'musician';

export type ActionCounterKey =
  | 'homelessGivenCount'
  | 'strangersHelpedCount'
  | 'fightsStartedCount'
  | 'crimesCommittedCount'
  | 'carsStolenCount'
  | 'drugsSoldCount'
  | 'patientsHelpedCount'
  | 'booksStudiedCount'
  | 'examsPassedCount'
  | 'crimesReportedCount'
  | 'policeHelpedCount'
  | 'taxiRidesCount'
  | 'churchVisitsCount'
  | 'titheGivenCount'
  | 'herbsCollectedCount'
  | 'sangomaVisitsCount'
  | 'homeworkHelpedCount'
  | 'carsFixedCount'
  | 'spazaHelpedCount'
  | 'soccerGoalsCount'
  | 'soccerPlayedCount'
  | 'trainingCount'
  | 'songsMadeCount'
  | 'gigsPlayedCount';

export type ActionCounters = Record<ActionCounterKey, number>;

export type ForbiddenActionTag =
  | 'fight'
  | 'steal'
  | 'drink_alcohol'
  | 'eat_meat'
  | 'date_romance'
  | 'help_police'
  | 'snitch'
  | 'refuse_boss'
  | 'take_bribe'
  | 'refuse_emergency'
  | 'help_criminal'
  | 'shoot_innocent'
  | 'crash_taxi'
  | 'clubbing'
  | 'cheat_partner'
  | 'harm_muthi'
  | 'refuse_dream'
  | 'hit_learner'
  | 'miss_class'
  | 'cheat_customer'
  | 'sell_expired'
  | 'miss_training'
  | 'steal_song'
  | 'miss_show';

export interface LifePathTaskTemplate {
  id: string;
  label: string;
  minRank: number;
  xpReward: number;
  cashPay: number;
  respectDelta: number;
  happinessDelta: number;
  smartsDelta?: number;
  healthDelta?: number;
}

export interface LifePathContactSeed {
  name: string;
  relation: string;
  gender: 'Male' | 'Female';
  personality: 'Warm' | 'Strict' | 'Street Smart' | 'Kind' | 'Bold';
  line: string;
}

export interface LifePathDef {
  id: LifePathId;
  occupationName: string;
  emoji: string;
  colorClass: string;
  offerNpcName: string;
  offerNpcLocation: string;
  offerLine: string;
  mentorName: string;
  mentorRole: string;
  homeLocation: string;
  wakeUpTime: string;
  clothesByRank: [string, string, string, string, string];
  ranks: [string, string, string, string, string];
  paySummary: string;
  forbiddenTags: ForbiddenActionTag[];
  forbiddenRuleLabel: string;
  expelledReaction: string;
  leaveMentorPleas: [string, string];
  leaveConsequenceSummary: string;
  leavePenaltyKey: 'gang_hunt' | 'temple_shame' | 'lose_license' | 'badge_revoked' | 'association_ban' | 'congregation_gossip' | 'ancestor_silence' | 'school_blacklisted' | 'workshop_ban' | 'spaza_debt' | 'club_drop' | 'label_drop';
  streetNpcReactions: string[];
  auntieGreeting: string;
  familyFirstVisitReaction: string;
  dailyTasks: LifePathTaskTemplate[];
  newContacts: [LifePathContactSeed, LifePathContactSeed, LifePathContactSeed];
  checkTrigger: (c: ActionCounters) => boolean;
  triggerHint: string;
}

export const LIFE_PATH_RANK_XP: Record<number, number> = {
  1: 100, // Rank 1 -> 2
  2: 250, // Rank 2 -> 3
  3: 500, // Rank 3 -> 4
  4: 1000, // Rank 4 -> 5
};

export function createInitialActionCounters(): ActionCounters {
  return {
    homelessGivenCount: 0,
    strangersHelpedCount: 0,
    fightsStartedCount: 0,
    crimesCommittedCount: 0,
    carsStolenCount: 0,
    drugsSoldCount: 0,
    patientsHelpedCount: 0,
    booksStudiedCount: 0,
    examsPassedCount: 0,
    crimesReportedCount: 0,
    policeHelpedCount: 0,
    taxiRidesCount: 0,
    churchVisitsCount: 0,
    titheGivenCount: 0,
    herbsCollectedCount: 0,
    sangomaVisitsCount: 0,
    homeworkHelpedCount: 0,
    carsFixedCount: 0,
    spazaHelpedCount: 0,
    soccerGoalsCount: 0,
    soccerPlayedCount: 0,
    trainingCount: 0,
    songsMadeCount: 0,
    gigsPlayedCount: 0,
  };
}

export const LIFE_PATHS_12: LifePathDef[] = [
  // 1. MONK / BUDDHIST PATH
  {
    id: 'monk',
    occupationName: 'Monk',
    emoji: '🧘',
    colorClass: 'from-amber-700/30 to-orange-900/40 border-amber-400/50',
    offerNpcName: 'Old Monk Brahm',
    offerNpcLocation: 'Taxi Rank / Temple',
    offerLine: 'You give without asking. Your heart is ready. Will you leave this world and walk the Buddhist path with us?',
    mentorName: 'Abbot Tenzin',
    mentorRole: 'Temple Abbot',
    homeLocation: 'Temple Dormitory',
    wakeUpTime: '04:00 AM',
    clothesByRank: [
      'Novice Orange Robes (Shaved Head)',
      'Saffron Temple Robes (Shaved Head)',
      'Senior Saffron Robes & Prayer Beads',
      'Dharma Teacher Robes',
      'Abbot Ceremonial Maroon & Gold Robes',
    ],
    ranks: ['Novice', 'Monk', 'Senior Monk', 'Teacher', 'Abbot'],
    paySummary: 'No salary — live on food donations & Respect +++',
    forbiddenTags: ['fight', 'steal', 'drink_alcohol', 'eat_meat', 'date_romance'],
    forbiddenRuleLabel: 'No fighting, stealing, alcohol, meat, or romantic dating',
    expelledReaction: 'The Temple gates shut silently as monks turn away in sorrow.',
    leaveMentorPleas: [
      '"Child of peace, the outside world is loud and greedy. Stay and keep your calm mind."',
      '"If you take off the robes now, you walk back into chaos alone. Are you truly certain?"',
    ],
    leaveConsequenceSummary: 'You laid down your orange robes. The temple community felt deep disappointment.',
    leavePenaltyKey: 'temple_shame',
    streetNpcReactions: [
      'Gogo bows respectfully: "Peace upon you, Young Monk."',
      'Taxi guard steps aside: "Respect to the temple, brother."',
    ],
    auntieGreeting: 'Auntie clasps her hands and bows softly: "Sawubona Mntwana woxolo."',
    familyFirstVisitReaction: 'Mama stared at your shaved head and saffron robes with tears: "I never thought my child would live in a temple, yet I feel peace around you."',
    dailyTasks: [
      { id: 'monk_meditate', label: 'Meditate 1hr at 04:00', minRank: 1, xpReward: 25, cashPay: 0, respectDelta: 4, happinessDelta: 5 },
      { id: 'monk_pray', label: 'Morning Temple Chanting & Prayer', minRank: 1, xpReward: 20, cashPay: 0, respectDelta: 3, happinessDelta: 4 },
      { id: 'monk_alms', label: 'Walk for Alms (Collect food donations)', minRank: 1, xpReward: 30, cashPay: 25, respectDelta: 5, happinessDelta: 2, healthDelta: 3 },
      { id: 'monk_sweep', label: 'Sweep Temple Courtyard', minRank: 1, xpReward: 20, cashPay: 0, respectDelta: 3, happinessDelta: 2 },
      { id: 'monk_teach', label: 'Teach Mindfulness to a Visitor', minRank: 2, xpReward: 35, cashPay: 40, respectDelta: 7, happinessDelta: 4, smartsDelta: 2 },
    ],
    newContacts: [
      { name: 'Abbot Tenzin', relation: 'Temple Abbot', gender: 'Male', personality: 'Warm', line: '"Breathe before you speak, Novice."' },
      { name: 'Brother Kabelo', relation: 'Fellow Monk', gender: 'Male', personality: 'Kind', line: '"Let us walk the morning alms route together."' },
      { name: 'Sister Nomsa', relation: 'Temple Steward', gender: 'Female', personality: 'Warm', line: '"Donations came in for the kitchen today."' },
    ],
    checkTrigger: (c) => c.homelessGivenCount >= 15 && c.strangersHelpedCount >= 10 && c.fightsStartedCount < 3,
    triggerHint: 'Give to Homeless 15x + Help Strangers 10x + Fights < 3',
  },

  // 2. CRIMINAL PATH
  {
    id: 'criminal',
    occupationName: 'Criminal',
    emoji: '🕶️',
    colorClass: 'from-zinc-800/70 to-red-950/60 border-red-500/50',
    offerNpcName: 'Gang Boss Bra Vusi',
    offerNpcLocation: 'Township Alley',
    offerLine: 'I see what you do in these streets. Stop doing it alone. Join us and become somebody.',
    mentorName: 'Bra Vusi (Gang Boss)',
    mentorRole: 'Syndicate Boss',
    homeLocation: 'Township Safehouse',
    wakeUpTime: '11:00 AM',
    clothesByRank: [
      'Dark Hoodie, Cap & Bandana',
      'Street Hustler Tracksuit & Chain',
      'Enforcer Leather Jacket & Shades',
      'Right-Hand Designer Streetwear',
      'Township Boss Tailored Coat & Rings',
    ],
    ranks: ['Runner', 'Hustler', 'Enforcer', 'Right Hand', 'Boss'],
    paySummary: 'R500 - R5,000 per syndicate job (High police risk)',
    forbiddenTags: ['help_police', 'snitch', 'refuse_boss'],
    forbiddenRuleLabel: 'Never help police, never snitch, never refuse Boss orders',
    expelledReaction: 'Word hits every corner — your own crew marked you as a target!',
    leaveMentorPleas: [
      '"Nobody walks out of the syndicate empty-handed. Think about your safety before you turn your back."',
      '"Final warning: walk out that door and my boys will hunt you across every block for a week."',
    ],
    leaveConsequenceSummary: 'You left the gang! Bra Vusi put a 7-day street bounty on your head — stay alert!',
    leavePenaltyKey: 'gang_hunt',
    streetNpcReactions: [
      'Shopkeepers lock their burglar bars when you walk past.',
      'Youngsters whisper: "Watch out, that’s one of Bra Vusi’s people!"',
    ],
    auntieGreeting: 'Auntie grabs her handbag tightly and rushes across the street away from you.',
    familyFirstVisitReaction: 'Mama locked the kitchen door trembling: "Why are police asking about you, my child? This safehouse life will bury you!"',
    dailyTasks: [
      { id: 'crim_job', label: 'Run Syndicate Job (Robbery / Drop)', minRank: 1, xpReward: 35, cashPay: 900, respectDelta: 6, happinessDelta: -2 },
      { id: 'crim_protect', label: 'Collect Corner Protection Money', minRank: 1, xpReward: 30, cashPay: 650, respectDelta: 5, happinessDelta: 1 },
      { id: 'crim_hide', label: 'Lay Low & Hide from SAPS Patrols', minRank: 1, xpReward: 20, cashPay: 0, respectDelta: 2, happinessDelta: -1 },
      { id: 'crim_boss', label: 'Report to Gang Boss at Safehouse', minRank: 1, xpReward: 25, cashPay: 500, respectDelta: 4, happinessDelta: 2 },
    ],
    newContacts: [
      { name: 'Bra Vusi', relation: 'Gang Boss', gender: 'Male', personality: 'Strict', line: '"Loyalty keeps you breathing in this game."' },
      { name: 'Kagiso "Blades"', relation: 'Syndicate Partner', gender: 'Male', personality: 'Street Smart', line: '"Blue lights on Third Street — duck in the alley!"' },
      { name: 'Zinhle "Fixer"', relation: 'Safehouse Plug', gender: 'Female', personality: 'Bold', line: '"Got fresh plates and burner phones ready."' },
    ],
    checkTrigger: (c) => c.crimesCommittedCount >= 10,
    triggerHint: 'Commit 10+ Crimes in the streets',
  },

  // 3. DOCTOR PATH
  {
    id: 'doctor',
    occupationName: 'Doctor',
    emoji: '🩺',
    colorClass: 'from-cyan-700/30 to-blue-900/40 border-cyan-400/50',
    offerNpcName: 'Dr. Mkhize (Head Doctor)',
    offerNpcLocation: 'Hospital Casualty Ward',
    offerLine: 'You have hands that heal. Come study and work with us. Will you become a doctor?',
    mentorName: 'Dr. Mkhize',
    mentorRole: 'Head of Hospital',
    homeLocation: 'Hospital Staff Flats',
    wakeUpTime: '05:30 AM',
    clothesByRank: [
      'Medical Student Blue Scrubs',
      'Hospital Intern Scrubs & Stethoscope',
      'Doctor White Coat & Name Badge',
      'Senior Surgeon Theatre Scrubs & White Coat',
      'Head of Hospital Executive White Coat',
    ],
    ranks: ['Student', 'Intern', 'Doctor', 'Surgeon', 'Head of Hospital'],
    paySummary: 'Rank 1 R300/day -> Rank 3 R1,500/day -> Rank 5 R4,000/day',
    forbiddenTags: ['take_bribe', 'refuse_emergency', 'drink_alcohol'],
    forbiddenRuleLabel: 'Never take bribes, refuse emergency patients, or drink alcohol on duty',
    expelledReaction: 'HPCSA stripped your license — hospital security escorted you out!',
    leaveMentorPleas: [
      '"Patients wait for your hands every morning. Are you sure you want to give up medicine?"',
      '"Walking away now revokes your medical registration forever. Confirm you want out?"',
    ],
    leaveConsequenceSummary: 'You resigned from medicine and lost your medical license permanently.',
    leavePenaltyKey: 'lose_license',
    streetNpcReactions: [
      'Neighbours call out warmly: "Morning, Doctor!"',
      'Clinic mothers smile: "Thank you for saving our kids last week, Doc."',
    ],
    auntieGreeting: 'Auntie touches her chest: "Doctor, please help — my blood pressure has been jumping!"',
    familyFirstVisitReaction: 'Gogo beamed seeing your white coat: "My grandchild is a real Doctor! Every ancestor in this house is dancing!"',
    dailyTasks: [
      { id: 'doc_patients', label: 'Treat 5 Clinic Patients', minRank: 1, xpReward: 30, cashPay: 300, respectDelta: 5, happinessDelta: 4 },
      { id: 'doc_rounds', label: 'Complete Morning Ward Rounds', minRank: 1, xpReward: 25, cashPay: 200, respectDelta: 4, happinessDelta: 2 },
      { id: 'doc_study', label: 'Study Medical Journals 1hr', minRank: 1, xpReward: 25, cashPay: 0, respectDelta: 2, happinessDelta: 1, smartsDelta: 4 },
      { id: 'doc_er', label: 'Handle Emergency Trauma Call', minRank: 2, xpReward: 40, cashPay: 450, respectDelta: 8, happinessDelta: 3 },
    ],
    newContacts: [
      { name: 'Dr. Mkhize', relation: 'Head Doctor', gender: 'Male', personality: 'Strict', line: '"Precision saves lives. Check vitals twice."' },
      { name: 'Sister Lerato', relation: 'ER Charge Nurse', gender: 'Female', personality: 'Kind', line: '"Bay 3 trauma patient needs you right now, Doc!"' },
      { name: 'Dr. Priya Naidoo', relation: 'Fellow Resident', gender: 'Female', personality: 'Warm', line: '"Coffee in the call room before the night shift?"' },
    ],
    checkTrigger: (c) => c.patientsHelpedCount >= 8 && c.booksStudiedCount >= 10,
    triggerHint: 'Help 8+ Patients + Study Books 10+ times',
  },

  // 4. POLICE PATH
  {
    id: 'police',
    occupationName: 'Police Officer',
    emoji: '👮',
    colorClass: 'from-blue-700/35 to-indigo-950/50 border-blue-400/50',
    offerNpcName: 'Captain Mabena',
    offerNpcLocation: 'SAPS Police Station',
    offerLine: 'You stand up for our streets and keep your hands clean. Put on the SAPS badge and serve Mzansi?',
    mentorName: 'Captain Mabena',
    mentorRole: 'Station Commander',
    homeLocation: 'Police Flats',
    wakeUpTime: '05:00 AM',
    clothesByRank: [
      'SAPS Constable Blue Uniform',
      'SAPS Sergeant Uniform & Chevrons',
      'Warrant Officer Tactical Vest & Uniform',
      'Captain Dress Uniform & Badge',
      'Commissioner Gold-Trimmed Uniform',
    ],
    ranks: ['Constable', 'Sergeant', 'Warrant Officer', 'Captain', 'Commissioner'],
    paySummary: 'R800/day + arrest bonuses',
    forbiddenTags: ['take_bribe', 'help_criminal', 'shoot_innocent'],
    forbiddenRuleLabel: 'Never take bribes, help criminals, or harm innocent civilians',
    expelledReaction: 'Captain Mabena took your badge on the parade ground — charged & expelled!',
    leaveMentorPleas: [
      '"Good officers are rare in this precinct. Think twice before handing in your badge."',
      '"If you leave SAPS now, your clearance is cancelled immediately. Confirm final resignation?"',
    ],
    leaveConsequenceSummary: 'You handed in your SAPS badge and left the force under review.',
    leavePenaltyKey: 'badge_revoked',
    streetNpcReactions: [
      'Criminals scatter fast when your SAPS uniform enters the street.',
      'Shop owners nod gratefully: "Safe shift tonight, Officer!"',
    ],
    auntieGreeting: 'Auntie waves from her stoep: "Evening Constable! Keep those tsotsis away from our corner!"',
    familyFirstVisitReaction: 'Papa stood up straight when you walked in wearing SAPS blue: "Finally somebody wearing the badge with pride!"',
    dailyTasks: [
      { id: 'cop_patrol', label: 'Patrol Township Beats', minRank: 1, xpReward: 25, cashPay: 300, respectDelta: 4, happinessDelta: 2 },
      { id: 'cop_roadblock', label: 'Run Weekend Roadblock Check', minRank: 1, xpReward: 30, cashPay: 250, respectDelta: 4, happinessDelta: 1 },
      { id: 'cop_call', label: 'Respond to Armed Crime Call', minRank: 1, xpReward: 35, cashPay: 400, respectDelta: 7, happinessDelta: 3 },
      { id: 'cop_report', label: 'File Docket & Station Report', minRank: 1, xpReward: 20, cashPay: 150, respectDelta: 3, happinessDelta: 1, smartsDelta: 2 },
    ],
    newContacts: [
      { name: 'Captain Mabena', relation: 'Station Commander', gender: 'Male', personality: 'Strict', line: '"Clean boots, clean hands, fast response."' },
      { name: 'Sgt. Zanele Dube', relation: 'Patrol Partner', gender: 'Female', personality: 'Bold', line: '"Radio just crackled — backup needed on Church Street!"' },
      { name: 'Det. Johan Botha', relation: 'CID Detective', gender: 'Male', personality: 'Street Smart', line: '"Got a docket tip on the syndicate ring."' },
    ],
    checkTrigger: (c) => c.crimesReportedCount >= 5 && c.policeHelpedCount >= 5 && c.crimesCommittedCount === 0,
    triggerHint: 'Report Crime 5x + Help Police 5x + Zero Crimes Committed',
  },

  // 5. TAXI DRIVER PATH
  {
    id: 'taxi_driver',
    occupationName: 'Taxi Driver',
    emoji: '🚐',
    colorClass: 'from-yellow-600/30 to-amber-900/40 border-yellow-400/50',
    offerNpcName: 'Bra Sello (Taxi Owner)',
    offerNpcLocation: 'Main Taxi Rank',
    offerLine: 'You ride Mbombela to Bushbuckridge more than anyone here. Ready to hold the keys to a Quantum?',
    mentorName: 'Bra Sello',
    mentorRole: 'Rank Boss & Owner',
    homeLocation: 'Room near Taxi Rank',
    wakeUpTime: '04:00 AM',
    clothesByRank: [
      'Conductor High-Vis Shirt & Pouch',
      'Taxi Driver Polo Shirt & Cap',
      'Senior Quantum Driver Jacket',
      'Taxi Owner Keys & Gold Watch',
      'Association Boss Leather Jacket',
    ],
    ranks: ['Conductor', 'Driver', 'Senior Driver', 'Taxi Owner', 'Association Boss'],
    paySummary: 'Keep 30% of fares (Rank 4+ keep 100%)',
    forbiddenTags: ['steal', 'crash_taxi', 'fight'],
    forbiddenRuleLabel: 'Never steal fare money, crash the Quantum, or fight passengers',
    expelledReaction: 'The Taxi Association banned your keys from every rank in Mpumalanga!',
    leaveMentorPleas: [
      '"Morning passengers depend on this rank! You really walking away from the road?"',
      '"Hand back the Quantum keys now and the association blacklists you. Final answer?"',
    ],
    leaveConsequenceSummary: 'You handed back the Quantum keys and lost rank loading privileges.',
    leavePenaltyKey: 'association_ban',
    streetNpcReactions: [
      'Commuters shout: "Short left, Driver! Dropping at Spar!"',
      'Marshals blow their whistles waving your lane clear.',
    ],
    auntieGreeting: 'Auntie waves from the curb: "Driver! Keep front seat open for me going to town!"',
    familyFirstVisitReaction: 'Papa smiled hearing your hooter outside: "04:00 hustle every morning — my kid never sleeps hungry!"',
    dailyTasks: [
      { id: 'taxi_trips', label: 'Drive Mbombela-Bushbuckridge (6 Trips)', minRank: 1, xpReward: 35, cashPay: 380, respectDelta: 4, happinessDelta: 2 },
      { id: 'taxi_fares', label: 'Collect & Count Passenger Fares', minRank: 1, xpReward: 25, cashPay: 220, respectDelta: 3, happinessDelta: 2 },
      { id: 'taxi_assoc', label: 'Pay Taxi Association Rank Fee', minRank: 1, xpReward: 20, cashPay: -80, respectDelta: 5, happinessDelta: 1 },
      { id: 'taxi_wash', label: 'Wash & Polish Quantum at Rank', minRank: 1, xpReward: 20, cashPay: 80, respectDelta: 3, happinessDelta: 3 },
    ],
    newContacts: [
      { name: 'Bra Sello', relation: 'Taxi Owner', gender: 'Male', personality: 'Strict', line: '"Check tyres before 4am or you park all day!"' },
      { name: 'Mpho "Two-Rand"', relation: 'Rank Marshal', gender: 'Male', personality: 'Street Smart', line: '"Bushbuckridge queue is full — pull up!"' },
      { name: 'Sis Thuli', relation: 'Rank Vetkoek Seller', gender: 'Female', personality: 'Warm', line: '"Saved hot magwinya & tea for the early shift!"' },
    ],
    checkTrigger: (c) => c.taxiRidesCount >= 20,
    triggerHint: 'Ride Taxis 20+ times',
  },

  // 6. PASTOR / CHURCH PATH
  {
    id: 'pastor',
    occupationName: 'Pastor',
    emoji: '⛪',
    colorClass: 'from-purple-700/30 to-indigo-900/40 border-purple-400/50',
    offerNpcName: 'Senior Pastor Khumalo',
    offerNpcLocation: 'Community Church',
    offerLine: 'The Spirit moves every time you pray and give. Will you step behind the pulpit and shepherd this church?',
    mentorName: 'Senior Pastor Khumalo',
    mentorRole: 'Church Overseer',
    homeLocation: 'Church House',
    wakeUpTime: '05:00 AM',
    clothesByRank: [
      'Church Usher Waistcoat & Tie',
      'Youth Leader Smart Shirt',
      'Deacon Black Suit & Collar',
      'Pastor Sunday Suit & White Collar',
      'Bishop Ceremonial Robes & Cross',
    ],
    ranks: ['Usher', 'Youth Leader', 'Deacon', 'Pastor', 'Bishop'],
    paySummary: 'Church offerings, free house/food & Respect +++',
    forbiddenTags: ['drink_alcohol', 'clubbing', 'steal', 'cheat_partner'],
    forbiddenRuleLabel: 'No alcohol, clubbing, stealing church funds, or cheating',
    expelledReaction: 'The elders removed your pulpit privileges before Sunday service!',
    leaveMentorPleas: [
      '"The congregation leans on your prayers. Do not step off the altar lightly."',
      '"Leaving the ministry breaks your ordination vows. Are you completely sure?"',
    ],
    leaveConsequenceSummary: 'You stepped down from ministry; church whispers followed you down the street.',
    leavePenaltyKey: 'congregation_gossip',
    streetNpcReactions: [
      'Elders greet you warmly: "Amen, Mfundisi!"',
      'Choir members stop to ask for Sunday prayers.',
    ],
    auntieGreeting: 'Auntie clasps her Bible smiling: "Sawubona Mfundisi! Pray for my knees today."',
    familyFirstVisitReaction: 'Gogo shouted "Hallelujah!" when you walked in wearing your Sunday collar: "Our home is blessed!"',
    dailyTasks: [
      { id: 'pas_pray', label: '05:00 Dawn Prayer Vigil', minRank: 1, xpReward: 25, cashPay: 50, respectDelta: 4, happinessDelta: 5 },
      { id: 'pas_sick', label: 'Visit & Pray for Sick Church Member', minRank: 1, xpReward: 30, cashPay: 100, respectDelta: 6, happinessDelta: 4 },
      { id: 'pas_sermon', label: 'Prepare Sunday Sermon Notes', minRank: 1, xpReward: 25, cashPay: 0, respectDelta: 3, happinessDelta: 3, smartsDelta: 3 },
      { id: 'pas_youth', label: 'Lead Township Youth Fellowship', minRank: 2, xpReward: 30, cashPay: 120, respectDelta: 6, happinessDelta: 5 },
      { id: 'pas_preach', label: 'Sunday Big Preach Service', minRank: 1, xpReward: 40, cashPay: 350, respectDelta: 8, happinessDelta: 6 },
    ],
    newContacts: [
      { name: 'Pastor Khumalo', relation: 'Senior Pastor', gender: 'Male', personality: 'Warm', line: '"Walk what you preach Monday to Saturday."' },
      { name: 'Mother Grace', relation: 'Choir Director', gender: 'Female', personality: 'Kind', line: '"The choir learned your favourite hymn for Sunday!"' },
      { name: 'Deacon Bongani', relation: 'Church Treasurer', gender: 'Male', personality: 'Strict', line: '"Hospital outreach starts at 2 PM sharp."' },
    ],
    checkTrigger: (c) => c.churchVisitsCount >= 8 && c.titheGivenCount >= 5,
    triggerHint: 'Visit Church 8x + Give Tithe 5x',
  },

  // 7. SANGOMA PATH
  {
    id: 'sangoma',
    occupationName: 'Sangoma',
    emoji: '🦴',
    colorClass: 'from-emerald-800/35 to-amber-900/45 border-emerald-400/50',
    offerNpcName: 'Gogo Sangoma Makhosi',
    offerNpcLocation: 'Sacred Ndumba',
    offerLine: 'The ancestors have been whispering in your dreams. Will you accept ukuthwasa and heal as a Sangoma?',
    mentorName: 'Gogo Makhosi',
    mentorRole: 'Master Sangoma',
    homeLocation: 'Gogo’s House / Ndumba',
    wakeUpTime: '04:30 AM',
    clothesByRank: [
      'Thwasa White Beads & Cloth',
      'Full Sangoma Red-White Cloth & Beads',
      'Healer Beaded Attire & Flywhisk',
      'Senior Sangoma Sacred Leopard Trim',
      'Spiritual Leader Ceremonial Attire',
    ],
    ranks: ['Thwasa (Initiate)', 'Sangoma', 'Healer', 'Senior Sangoma', 'Spiritual Leader'],
    paySummary: 'R200 - R1,000 per ancestral healing & bone reading',
    forbiddenTags: ['harm_muthi', 'refuse_dream', 'drink_alcohol'],
    forbiddenRuleLabel: 'Never use muthi to harm, ignore ancestor dreams, or drink heavily',
    expelledReaction: 'The drums stopped and Gogo turned you away from the Ndumba!',
    leaveMentorPleas: [
      '"Ukuthwasa is not a hobby — the ancestors chose your bloodline. Stay true to the calling."',
      '"If you reject the calling twice, the ancestors may go silent on you. Confirm leaving?"',
    ],
    leaveConsequenceSummary: 'You took off your beads; an eerie silence settled over your dreams.',
    leavePenaltyKey: 'ancestor_silence',
    streetNpcReactions: [
      'Elders clap twice softly: "Thokoza, Gogo!"',
      'People seek your counsel about restless dreams and luck.',
    ],
    auntieGreeting: 'Auntie kneels slightly with respect: "Thokoza, Mkhulu/Gogo — please throw the bones for my shop."',
    familyFirstVisitReaction: 'Gogo burned impepho when you stepped home in beads: "Camagu! Our family name is guarded again!"',
    dailyTasks: [
      { id: 'san_bones', label: 'Throw Bones for Seeking Client', minRank: 1, xpReward: 30, cashPay: 350, respectDelta: 5, happinessDelta: 4 },
      { id: 'san_herbs', label: 'Collect Sacred Herbs in Bush', minRank: 1, xpReward: 25, cashPay: 100, respectDelta: 4, happinessDelta: 3, healthDelta: 3 },
      { id: 'san_pray', label: 'Burn Impepho & Pray to Ancestors', minRank: 1, xpReward: 20, cashPay: 0, respectDelta: 4, happinessDelta: 5 },
      { id: 'san_heal', label: 'Heal Sick Villager with Muthi', minRank: 2, xpReward: 35, cashPay: 600, respectDelta: 7, happinessDelta: 4 },
      { id: 'san_dream', label: 'Interpret Night Ancestor Dream', minRank: 1, xpReward: 30, cashPay: 200, respectDelta: 5, happinessDelta: 3, smartsDelta: 2 },
    ],
    newContacts: [
      { name: 'Gogo Makhosi', relation: 'Master Sangoma', gender: 'Female', personality: 'Strict', line: '"Listen to the river before dawn, Thwasa."' },
      { name: 'Sangoma Themba', relation: 'Senior Healer', gender: 'Male', personality: 'Warm', line: '"Thokoza! Found wild imphepho behind the ridge."' },
      { name: 'Dumisani', relation: 'Drum Apprentice', gender: 'Male', personality: 'Kind', line: '"Tonight’s rhythm will call the ancestors cleanly."' },
    ],
    checkTrigger: (c) => c.sangomaVisitsCount >= 5 && c.herbsCollectedCount >= 15,
    triggerHint: 'Visit Sangoma 5x + Collect Herbs 15x',
  },

  // 8. TEACHER PATH
  {
    id: 'teacher',
    occupationName: 'Teacher',
    emoji: '👩‍🏫',
    colorClass: 'from-sky-700/30 to-slate-900/50 border-sky-400/50',
    offerNpcName: 'Principal Masondo',
    offerNpcLocation: 'Township High School',
    offerLine: 'Learners respect your patience and your mind is sharp. Join our teaching staff and lift this school?',
    mentorName: 'Principal Masondo',
    mentorRole: 'School Principal',
    homeLocation: 'Teacher Cottages',
    wakeUpTime: '06:00 AM',
    clothesByRank: [
      'Student Teacher Chino & Shirt',
      'Teacher Smart Shirt, Trousers & Glasses',
      'HOD Blazer & Reading Glasses',
      'Deputy Principal Formal Suit',
      'Principal Executive Suit',
    ],
    ranks: ['Assistant', 'Teacher', 'HOD', 'Deputy Principal', 'Principal'],
    paySummary: 'R1,000/day steady salary + school holidays off',
    forbiddenTags: ['drink_alcohol', 'hit_learner', 'miss_class'],
    forbiddenRuleLabel: 'Never come drunk, hit a learner badly, or skip class',
    expelledReaction: 'SGB dismissed you on the spot for misconduct!',
    leaveMentorPleas: [
      '"Forty learners wait at their desks for you every morning. Stay for the kids!"',
      '"Leaving mid-term gets you blacklisted by the District Office. Are you sure?"',
    ],
    leaveConsequenceSummary: 'You left teaching and were flagged by the Education District.',
    leavePenaltyKey: 'school_blacklisted',
    streetNpcReactions: [
      'School kids wave shouting: "Morning, Sir / Ma’am!"',
      'Parents thank you for helping Grade 7s pass Maths.',
    ],
    auntieGreeting: 'Auntie smiles proudly: "Teacher! Please check my grandson’s homework!"',
    familyFirstVisitReaction: 'Mama hugged you holding a cup of tea: "An educated educator in our house — all those nights studying paid off!"',
    dailyTasks: [
      { id: 'tea_teach', label: 'Teach 3 Morning Classes', minRank: 1, xpReward: 30, cashPay: 550, respectDelta: 5, happinessDelta: 3 },
      { id: 'tea_mark', label: 'Mark Exercise & Exam Books', minRank: 1, xpReward: 25, cashPay: 250, respectDelta: 3, happinessDelta: 1, smartsDelta: 3 },
      { id: 'tea_disc', label: 'Guide & Discipline Naughty Class', minRank: 1, xpReward: 25, cashPay: 200, respectDelta: 4, happinessDelta: 2 },
      { id: 'tea_parents', label: 'Host Afternoon Parents Meeting', minRank: 2, xpReward: 35, cashPay: 300, respectDelta: 6, happinessDelta: 3 },
    ],
    newContacts: [
      { name: 'Principal Masondo', relation: 'School Principal', gender: 'Female', personality: 'Strict', line: '"Bell rings at 07:30 — set the standard."' },
      { name: 'Mr. Nkosi', relation: 'Maths HOD', gender: 'Male', personality: 'Warm', line: '"Saved you extra chalk and past papers in staffroom."' },
      { name: 'Ms. Botha', relation: 'English Teacher', gender: 'Female', personality: 'Kind', line: '"Let’s run debate practice after assembly!"' },
    ],
    checkTrigger: (c) => c.homeworkHelpedCount >= 10 && c.booksStudiedCount >= 8,
    triggerHint: 'Help Kids Homework 10x + Study Books 8x',
  },

  // 9. MECHANIC PATH
  {
    id: 'mechanic',
    occupationName: 'Mechanic',
    emoji: '🔧',
    colorClass: 'from-slate-700/40 to-zinc-900/60 border-orange-400/50',
    offerNpcName: 'Bra Jabu (Workshop Owner)',
    offerNpcLocation: 'Township Auto Workshop',
    offerLine: 'You can diagnose a coughing engine blindfolded. Take a bay in my garage and build your name?',
    mentorName: 'Bra Jabu',
    mentorRole: 'Workshop Owner',
    homeLocation: 'Room behind Auto Workshop',
    wakeUpTime: '07:00 AM',
    clothesByRank: [
      'Oil-Stained Apprentice Overalls',
      'Blue Mechanic Overalls & Boots',
      'Senior Diagnostic Tech Jacket',
      'Workshop Manager Polo & Clipboard',
      'Workshop Owner Branded Overalls',
    ],
    ranks: ['Helper', 'Mechanic', 'Senior Mechanic', 'Workshop Manager', 'Workshop Owner'],
    paySummary: 'R450 - R1,800 per car repair & parts margin',
    forbiddenTags: ['steal', 'cheat_customer', 'drink_alcohol'],
    forbiddenRuleLabel: 'Never steal spare parts, cheat customers, or work drunk',
    expelledReaction: 'Bra Jabu locked the workshop shutters in your face!',
    leaveMentorPleas: [
      '"Every taxi and Polo in town comes to this bay for you. Stay in the garage!"',
      '"Walk out now and local suppliers won’t extend parts credit to you. Still leave?"',
    ],
    leaveConsequenceSummary: 'You packed your spanner roll and left the workshop behind.',
    leavePenaltyKey: 'workshop_ban',
    streetNpcReactions: [
      'Motorists beep cheerfully: "My gearbox feels smooth now, Boss!"',
      'Drivers ask your opinion on engine knocks at traffic lights.',
    ],
    auntieGreeting: 'Auntie waves from her old Tazz: "Mechanic! My fan belt squeaks every morning!"',
    familyFirstVisitReaction: 'Papa laughed shaking your grease-stained hand: "Honest work with real tools — nobody can ever take that skill from you!"',
    dailyTasks: [
      { id: 'mec_fix', label: 'Fix 3 Customer Vehicles', minRank: 1, xpReward: 35, cashPay: 650, respectDelta: 5, happinessDelta: 4 },
      { id: 'mec_parts', label: 'Order Brake Pads & Engine Parts', minRank: 1, xpReward: 25, cashPay: 150, respectDelta: 3, happinessDelta: 2, smartsDelta: 2 },
      { id: 'mec_quote', label: 'Negotiate Honest Repair Quote', minRank: 1, xpReward: 25, cashPay: 300, respectDelta: 5, happinessDelta: 3 },
      { id: 'mec_bay', label: 'Organize Tools & Clean Oil Bay', minRank: 1, xpReward: 20, cashPay: 100, respectDelta: 3, happinessDelta: 2 },
    ],
    newContacts: [
      { name: 'Bra Jabu', relation: 'Workshop Owner', gender: 'Male', personality: 'Strict', line: '"Torque every wheel nut twice before road test."' },
      { name: 'Tshepo "Turbo"', relation: 'Diagnostic Tech', gender: 'Male', personality: 'Street Smart', line: '"Got a Golf GTI misfire waiting in Bay 2!"' },
      { name: 'Nandi Spares', relation: 'Parts Supplier', gender: 'Female', personality: 'Warm', line: '"Your clutch kit delivery arrives in 20 minutes."' },
    ],
    checkTrigger: (c) => c.carsFixedCount >= 10,
    triggerHint: 'Fix 10+ Cars / Breakdowns',
  },

  // 10. SPAZA SHOP OWNER PATH
  {
    id: 'spaza_owner',
    occupationName: 'Spaza Shop Owner',
    emoji: '🏪',
    colorClass: 'from-teal-700/35 to-emerald-950/50 border-teal-400/50',
    offerNpcName: 'Ma Gladys (Spaza Owner)',
    offerNpcLocation: 'Corner Spaza Shop',
    offerLine: 'My knees can’t lift 50kg sacks anymore, and I trust you with the till. Take over this spaza shop?',
    mentorName: 'Ma Gladys',
    mentorRole: 'Former Shop Owner',
    homeLocation: 'Room behind Spaza Shop',
    wakeUpTime: '05:00 AM',
    clothesByRank: [
      'Spaza Counter Apron',
      'Shopkeeper Apron & Pocket Pouch',
      'Spaza Owner Smart Casual Shirt',
      'Multi-Shop Manager Jacket',
      'Township Supermarket Executive Suit',
    ],
    ranks: ['Helper', 'Shopkeeper', 'Spaza Owner', '2 Shops Owner', 'Supermarket Owner'],
    paySummary: 'R400 - R2,500 daily till profit',
    forbiddenTags: ['sell_expired', 'steal', 'drink_alcohol'],
    forbiddenRuleLabel: 'Never sell expired food, cheat suppliers, or neglect the shop drunk',
    expelledReaction: 'Health inspectors chained the spaza shutter & suppliers cut stock!',
    leaveMentorPleas: [
      '"Every house on this street buys bread from you at 6am. Keep the shop alive!"',
      '"Selling out now leaves unpaid supplier credit chasing you. Confirm closing up?"',
    ],
    leaveConsequenceSummary: 'You closed the corner spaza shutter and cleared leftover stock.',
    leavePenaltyKey: 'spaza_debt',
    streetNpcReactions: [
      'Kids run up smiling: "Two-rand Chappies and kota please, Boss!"',
      'Neighbours appreciate your fair prices and crisp bread.',
    ],
    auntieGreeting: 'Auntie waves from across the fence: "Spaza Boss! Save me two loaves before the rush!"',
    familyFirstVisitReaction: 'Mama beamed inspecting your neat shelves: "Our own family business at the corner — no more begging bosses!"',
    dailyTasks: [
      { id: 'spa_open', label: 'Open Gate 05:00 & Serve Bread Queue', minRank: 1, xpReward: 30, cashPay: 450, respectDelta: 5, happinessDelta: 3 },
      { id: 'spa_stock', label: 'Order Wholesale Makro Stock', minRank: 1, xpReward: 25, cashPay: 300, respectDelta: 3, happinessDelta: 2, smartsDelta: 2 },
      { id: 'spa_guard', label: 'Stop Shoplifters at Counter', minRank: 1, xpReward: 25, cashPay: 150, respectDelta: 5, happinessDelta: 2 },
      { id: 'spa_credit', label: 'Collect & Balance Neighbour Credit Book', minRank: 2, xpReward: 35, cashPay: 550, respectDelta: 4, happinessDelta: 4 },
    ],
    newContacts: [
      { name: 'Ma Gladys', relation: 'Shop Mentor', gender: 'Female', personality: 'Warm', line: '"Fresh bread and cold drinks move fastest!"' },
      { name: 'Rasta Wholesaler', relation: 'Cash & Carry Rep', gender: 'Male', personality: 'Street Smart', line: '"Bulk cooking oil special drops tomorrow morning."' },
      { name: 'Little Sipho', relation: 'Delivery Errand Kid', gender: 'Male', personality: 'Kind', line: '"I swept the pavement out front for customers!"' },
    ],
    checkTrigger: (c) => c.spazaHelpedCount >= 10,
    triggerHint: 'Help Spaza Shop 10+ times',
  },

  // 11. SOCCER PLAYER PATH
  {
    id: 'soccer_player',
    occupationName: 'Soccer Player',
    emoji: '⚽',
    colorClass: 'from-green-700/35 to-emerald-950/50 border-green-400/50',
    offerNpcName: 'Coach Themba',
    offerNpcLocation: 'Township Football Ground',
    offerLine: 'You’ve been tearing nets apart on dusty pitches! Sign these club papers and go pro with us?',
    mentorName: 'Coach Themba',
    mentorRole: 'Head Coach',
    homeLocation: 'Club Residence Flats',
    wakeUpTime: '06:00 AM',
    clothesByRank: [
      'Street Boots & Bib',
      'Local Club Training Tracksuit',
      'Regional Matchday Jersey & Boots',
      'PSL Pro Club Kit & Tracksuit',
      'Bafana Bafana National Jersey & Gold Boots',
    ],
    ranks: ['Street Player', 'Local Team', 'Regional Team', 'PSL Team', 'Bafana Bafana'],
    paySummary: 'R600 - R8,000 club wages & goal bonuses',
    forbiddenTags: ['drink_alcohol', 'miss_training', 'fight'],
    forbiddenRuleLabel: 'No alcohol, skipping training, or fighting teammates',
    expelledReaction: 'Coach Themba terminated your contract and dropped you from the squad!',
    leaveMentorPleas: [
      '"Scouts from Orlando and Sundowns are watching next month! Don’t throw your boots away!"',
      '"Breaking contract now drops you from every league list. Final whistle on your career?"',
    ],
    leaveConsequenceSummary: 'You hung up your boots and got dropped from the squad roster.',
    leavePenaltyKey: 'club_drop',
    streetNpcReactions: [
      'Kids run alongside shouting your jersey number!',
      'Taxi drivers hoot: "Diski star! Score two on Saturday!"',
    ],
    auntieGreeting: 'Auntie claps excitedly: "Our superstar! Bring us a Bafana shirt one day!"',
    familyFirstVisitReaction: 'Little brother wore your jersey all weekend: "Everyone at school knows my sibling plays for real!"',
    dailyTasks: [
      { id: 'soc_fit', label: '06:00 Fitness & Sprint Drills', minRank: 1, xpReward: 30, cashPay: 300, respectDelta: 4, happinessDelta: 4, healthDelta: 5 },
      { id: 'soc_shoot', label: 'Top-Bins Shooting Practice', minRank: 1, xpReward: 30, cashPay: 250, respectDelta: 5, happinessDelta: 4 },
      { id: 'soc_tactics', label: 'Watch Match Film & Tactical Session', minRank: 1, xpReward: 20, cashPay: 150, respectDelta: 3, happinessDelta: 2, smartsDelta: 2 },
      { id: 'soc_match', label: 'Play Weekend Stadium Match', minRank: 2, xpReward: 45, cashPay: 1200, respectDelta: 9, happinessDelta: 7 },
    ],
    newContacts: [
      { name: 'Coach Themba', relation: 'Head Coach', gender: 'Male', personality: 'Strict', line: '"First to training, last off the grass."' },
      { name: 'Teammate Mfundo', relation: 'Striker Partner', gender: 'Male', personality: 'Warm', line: '"Back post cross is yours on Saturday!"' },
      { name: 'Scout Thandi', relation: 'League Agent', gender: 'Female', personality: 'Bold', line: '"Big PSL clubs keep asking about your pace."' },
    ],
    checkTrigger: (c) => (c.soccerPlayedCount ?? 0) >= 10 && c.soccerGoalsCount >= 15 && c.trainingCount >= 10,
    triggerHint: 'Play Street Diski 10x + Score 15+ Goals + Train 10+ times',
  },

  // 12. MUSICIAN / AMAPIANO ARTIST PATH
  {
    id: 'musician',
    occupationName: 'Amapiano Artist',
    emoji: '🎧',
    colorClass: 'from-fuchsia-700/35 to-purple-950/60 border-pink-400/50',
    offerNpcName: 'Producer DJ Sbuza',
    offerNpcLocation: 'Late-Night Recording Studio',
    offerLine: 'That log-drum groove is shaking every tavern in Mzansi! Sign into my studio full-time and chase legend status?',
    mentorName: 'DJ Sbuza',
    mentorRole: 'Executive Producer',
    homeLocation: 'Studio Loft Apartment',
    wakeUpTime: '10:00 AM',
    clothesByRank: [
      'Bedroom Producer Hoodie & Headphones',
      'Local DJ Bucket Hat & Streetwear',
      'Performing Artist Designer Shades & Drip',
      'Famous Artist Custom Tour Jacket',
      'Mzansi Music Legend Gold-Trimmed Drip',
    ],
    ranks: ['Bedroom Producer', 'Local DJ', 'Performing Artist', 'Famous Artist', 'Legend'],
    paySummary: 'R400 - R10,000 per gig & streaming royalties',
    forbiddenTags: ['steal_song', 'miss_show', 'fight'],
    forbiddenRuleLabel: 'Never steal beats/songs, miss booked shows, or start stage brawls',
    expelledReaction: 'The studio dropped your masters & promoters cancelled your bookings!',
    leaveMentorPleas: [
      '"Your latest track just hit 100k streams! You sure you want to walk out of the booth?"',
      '"Dropping out voids your label bookings and promo run. Confirm quitting music?"',
    ],
    leaveConsequenceSummary: 'You walked out of the studio and gave up your label bookings.',
    leavePenaltyKey: 'label_drop',
    streetNpcReactions: [
      'Cars pull up blasting your log-drum bassline from their subs!',
      'Fans ask for selfies outside the corner shop.',
    ],
    auntieGreeting: 'Auntie does a little shoulder dance: "Play that Piano hit for me on Sunday, star!"',
    familyFirstVisitReaction: 'Cousins lined up to record TikTok dances with you in the yard — your sound finally took over home!',
    dailyTasks: [
      { id: 'mus_beat', label: 'Produce Log-Drum Beat in Studio', minRank: 1, xpReward: 30, cashPay: 350, respectDelta: 4, happinessDelta: 5 },
      { id: 'mus_rehearse', label: 'Rehearse Vocal Hook & DJ Set', minRank: 1, xpReward: 25, cashPay: 200, respectDelta: 3, happinessDelta: 4 },
      { id: 'mus_gig', label: 'Perform Tavern / Club Night Set', minRank: 1, xpReward: 40, cashPay: 900, respectDelta: 7, happinessDelta: 6 },
      { id: 'mus_promo', label: 'Drop Teaser Snippet on Socials', minRank: 2, xpReward: 30, cashPay: 450, respectDelta: 5, happinessDelta: 4 },
    ],
    newContacts: [
      { name: 'DJ Sbuza', relation: 'Executive Producer', gender: 'Male', personality: 'Strict', line: '"Master that snare mix before midnight!"' },
      { name: 'Queen Ayanda', relation: 'Vocalist Feature', gender: 'Female', personality: 'Warm', line: '"Ready to lay the chorus whenever the beat hits."' },
      { name: 'Promoter Ace', relation: 'Club Booking Agent', gender: 'Male', personality: 'Street Smart', line: '"Saturday groove in Soweto wants you headlining!"' },
    ],
    checkTrigger: (c) => c.songsMadeCount >= 8 && c.gigsPlayedCount >= 5,
    triggerHint: 'Make 8+ Songs + Play 5+ Gigs',
  },
];

export function getLifePathDef(id?: LifePathId | null): LifePathDef | undefined {
  if (!id) return undefined;
  return LIFE_PATHS_12.find((p) => p.id === id);
}

export interface PathMovieEventDef {
  id: 'betrayal' | 'sick_family' | 'love_vs_path' | 'old_enemy' | 'big_bribe';
  title: string;
  emoji: string;
  buildStory: (path: LifePathDef) => string;
  choices: [
    {
      id: string;
      label: string;
      outcome: string;
      xpDelta: number;
      moneyDelta: number;
      relDelta: number;
      happinessDelta: number;
    },
    {
      id: string;
      label: string;
      outcome: string;
      xpDelta: number;
      moneyDelta: number;
      relDelta: number;
      happinessDelta: number;
    },
    {
      id: string;
      label: string;
      outcome: string;
      xpDelta: number;
      moneyDelta: number;
      relDelta: number;
      happinessDelta: number;
    }
  ];
}

export const PATH_MOVIE_EVENTS_5: PathMovieEventDef[] = [
  {
    id: 'betrayal',
    title: 'Betrayal by Best Friend',
    emoji: '🗡️',
    buildStory: (p) =>
      `Your closest friend spread false rumours straight to ${p.mentorName} trying to steal your standing as ${p.occupationName}!`,
    choices: [
      {
        id: 'confront_calm',
        label: 'Show proof calmly to Mentor & forgive',
        outcome: 'Your mentor saw the truth immediately. Honour intact (+40 Path XP, +6 Rel)!',
        xpDelta: 40,
        moneyDelta: 0,
        relDelta: 6,
        happinessDelta: 4,
      },
      {
        id: 'cut_off',
        label: 'Cut the traitor off silently & double your work',
        outcome: 'Zero drama, pure focus (+55 Path XP, -8 Rel).',
        xpDelta: 55,
        moneyDelta: 0,
        relDelta: -8,
        happinessDelta: -2,
      },
      {
        id: 'revenge',
        label: 'Expose them publicly in front of everyone',
        outcome: 'Everyone saw the mess. Mentor frowned (-25 Path XP, -15 Rel).',
        xpDelta: -25,
        moneyDelta: 0,
        relDelta: -15,
        happinessDelta: -5,
      },
    ],
  },
  {
    id: 'sick_family',
    title: 'Family Member Sick & Needs Money',
    emoji: '🏥',
    buildStory: (p) =>
      `Mama called late at night crying — Gogo needs R600 clinic medicine urgently while you are living the ${p.occupationName} life.`,
    choices: [
      {
        id: 'pay_600',
        label: 'Send R600 / help immediately ❤️',
        outcome: 'Family breathed easy and prayed for your path (+25 Path XP, +18 Family Rel)!',
        xpDelta: 25,
        moneyDelta: -600,
        relDelta: 18,
        happinessDelta: 10,
      },
      {
        id: 'mentor_aid',
        label: 'Ask your Mentor for community help',
        outcome: 'Your community chipped in together (+20 Path XP, +10 Rel)!',
        xpDelta: 20,
        moneyDelta: 0,
        relDelta: 10,
        happinessDelta: 6,
      },
      {
        id: 'ignore_call',
        label: 'Stay focused on path & ignore the call',
        outcome: 'Deep guilt lingered all week (-20 Path XP, -22 Family Rel).',
        xpDelta: -20,
        moneyDelta: 0,
        relDelta: -22,
        happinessDelta: -12,
      },
    ],
  },
  {
    id: 'love_vs_path',
    title: 'Love vs Your Life Path',
    emoji: '💔',
    buildStory: (p) =>
      `Someone special held your hand and gave an ultimatum: "I hate your ${p.wakeUpTime} ${p.occupationName} schedule — choose me or choose that life!"`,
    choices: [
      {
        id: 'choose_path',
        label: 'Stand by your calling & schedule',
        outcome: 'Painful goodbye, massive dedication (+60 Path XP, -16 Romance Rel).',
        xpDelta: 60,
        moneyDelta: 0,
        relDelta: -16,
        happinessDelta: -4,
      },
      {
        id: 'compromise',
        label: 'Promise clear boundaries & honest balance',
        outcome: 'Both sides calmed down slightly (+20 Path XP, +6 Rel).',
        xpDelta: 20,
        moneyDelta: 0,
        relDelta: 6,
        happinessDelta: 5,
      },
      {
        id: 'skip_duty',
        label: 'Skip morning duty to chase romance',
        outcome: 'Mentor marked an absence (-30 Path XP, +12 Romance Rel).',
        xpDelta: -30,
        moneyDelta: 0,
        relDelta: 12,
        happinessDelta: 6,
      },
    ],
  },
  {
    id: 'old_enemy',
    title: 'Old Enemy Returns',
    emoji: '⚡',
    buildStory: (p) =>
      `An old rival from your past walked right into ${p.homeLocation} mocking your ${p.occupationName} uniform and daring you to lose control!`,
    choices: [
      {
        id: 'rise_above',
        label: 'Hold composure & let your new life speak',
        outcome: 'Witnesses admired your discipline (+45 Path XP, +8 Happiness)!',
        xpDelta: 45,
        moneyDelta: 0,
        relDelta: 4,
        happinessDelta: 8,
      },
      {
        id: 'outwork',
        label: 'Outshine them right on the spot',
        outcome: 'Clean victory without breaking rules (+35 Path XP)!',
        xpDelta: 35,
        moneyDelta: 250,
        relDelta: 2,
        happinessDelta: 6,
      },
      {
        id: 'snap_back',
        label: 'Lose temper & start a loud scene',
        outcome: 'Rules strained — Mentor gave stern warning (-35 Path XP).',
        xpDelta: -35,
        moneyDelta: 0,
        relDelta: -10,
        happinessDelta: -8,
      },
    ],
  },
  {
    id: 'big_bribe',
    title: 'Big Money Temptation',
    emoji: '💵',
    buildStory: (p) =>
      `A shady businessman whispered an offer of R3,500 cash tonight if you secretly break your ${p.occupationName} rules once!`,
    choices: [
      {
        id: 'refuse_clean',
        label: 'Refuse the R3,500 & protect your vows',
        outcome: 'Your mentor heard about your integrity (+70 Path XP, +10 Respect)!',
        xpDelta: 70,
        moneyDelta: 0,
        relDelta: 10,
        happinessDelta: 8,
      },
      {
        id: 'report_tempter',
        label: 'Expose the businessman publicly',
        outcome: 'Big respect boost across the district (+55 Path XP, +6 Rel)!',
        xpDelta: 55,
        moneyDelta: 0,
        relDelta: 6,
        happinessDelta: 5,
      },
      {
        id: 'take_cash',
        label: 'Pocket R3,500 secretly (+R3,500, Risk!)',
        outcome: 'Fat envelope in pocket, heavy guilt & Mentor suspicion (-60 Path XP, +R3,500)!',
        xpDelta: -60,
        moneyDelta: 3500,
        relDelta: -12,
        happinessDelta: -5,
      },
    ],
  },
];
