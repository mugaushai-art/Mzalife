import { compileStorylineSeed, StorylineSeed } from './storylineBuilder';
import { StorylineDef, StorylineMeterDef, StorylineNpcBlueprint, StorylineSlot, StorylineTriggerKind } from './storylinesTypes';

interface CompactRow {
  n: number;
  id: string;
  name: string;
  emoji: string;
  slot: StorylineSlot;
  lifestyle: string;
  tKind: StorylineTriggerKind;
  minAge: number;
  maxAge?: number;
  hint: string;
  minCrimes?: number;
  minChurch?: number;
  minHomeless?: number;
  minFame?: number;
  minMoney?: number;
  maxMoney?: number;
  minSmarts?: number;
  minSoccer?: number;
  minTraining?: number;
  minSongs?: number;
  minCred?: number;
  reqPartner?: boolean;
  reqMarried?: boolean;
  reqKids?: number;
  reqPrison?: boolean;
  hook: string;
  stakes: string;
  climax: string;
  mentor: [string, string, 'Male' | 'Female'];
  rival: [string, string, 'Male' | 'Female'];
  ally: [string, string, 'Male' | 'Female'];
  jobs?: string[];
  prisonRisk?: boolean;
  meters?: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef];
  customChapters?: StorylineSeed['customChapters'];
  crownTitle?: string;
  crownSummary?: string;
  fallTitle?: string;
  fallSummary?: string;
}

function makeNpc(tuple: [string, string, 'Male' | 'Female'], relation: string, personality: StorylineNpcBlueprint['personality'], line: string): StorylineNpcBlueprint {
  return { name: tuple[0], role: tuple[1], gender: tuple[2], relation, personality, line };
}

function expandPart1Row(
  r: CompactRow,
  category: StorylineSeed['category'],
  accentColor: StorylineSeed['accentColor'],
  defaultMeters: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef]
): StorylineDef {
  return compileStorylineSeed({
    number: r.n,
    id: r.id,
    name: r.name,
    emoji: r.emoji,
    slotType: r.slot,
    category,
    lifestyleLabel: r.lifestyle,
    accentColor,
    trigger: {
      kind: r.tKind,
      minAge: r.minAge,
      maxAge: r.maxAge,
      hint: r.hint,
      minCrimes: r.minCrimes,
      minChurch: r.minChurch,
      minHomeless: r.minHomeless,
      minFame: r.minFame,
      minMoney: r.minMoney,
      maxMoney: r.maxMoney,
      minSmarts: r.minSmarts,
      minSoccer: r.minSoccer,
      minTraining: r.minTraining,
      minSongs: r.minSongs,
      minStreetCred: r.minCred,
      requiresPartner: r.reqPartner,
      requiresMarried: r.reqMarried,
      requiresKids: r.reqKids,
      requiresPrison: r.reqPrison,
    },
    triggerIntro: `My choices pulled me straight into #${r.n} ${r.name}. ${r.mentor[0]} stepped forward, and nothing in my life will stay quiet again.`,
    goalSummary: `Survive all 4 Acts of ${r.name} and reach the Crown without losing everything.`,
    meters: r.meters ?? defaultMeters,
    mentorNpc: makeNpc(r.mentor, 'Story Mentor', 'Strict', `"Listen carefully if you want to survive ${r.name}."`),
    rivalNpc: makeNpc(r.rival, 'Story Rival', 'Bold', `"Enjoy the noise while it lasts — I'm taking your spot."`),
    allyNpc: makeNpc(r.ally, 'Story Ally', 'Warm', `"I've got your back, just don't switch up on me."`),
    linkedJobIds: r.jobs,
    hookTopic: r.hook,
    stakesTopic: r.stakes,
    climaxTopic: r.climax,
    crownTitle: r.crownTitle ?? `Mzansi Legend: ${r.name}`,
    crownSummary: r.crownSummary ?? `I mastered every storm of #${r.n} ${r.name}, outlasted ${r.rival[0]}, and stood tall at the top!`,
    fallTitle: r.fallTitle ?? `The Fall of ${r.name}`,
    fallSummary: r.fallSummary ?? `The pressure of #${r.n} ${r.name} snapped right in front of ${r.rival[0]}, leaving scars and hard lessons.`,
    leaveWarning: `Walking away from ${r.name} won't erase the enemies or whispers you made along the way.`,
    leaveResult: `I walked away from #${r.n} ${r.name}, paying a bitter price in pride and heat.`,
    prisonRisk: r.prisonRisk,
    customChapters: r.customChapters,
  });
}

const CRIME_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'danger', label: 'Danger', initial: 32, tone: 'danger' },
  { key: 'respect', label: 'Mafia Respect', initial: 24, tone: 'gold' },
  { key: 'heat', label: 'Police Heat', initial: 18, tone: 'warn' },
];

const FAME_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'fame', label: 'Fame', initial: 26, tone: 'gold' },
  { key: 'cred', label: 'Street Cred', initial: 35, tone: 'good' },
  { key: 'beef', label: 'Beef', initial: 15, tone: 'danger' },
];

const POLITICS_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'power', label: 'Power', initial: 28, tone: 'gold' },
  { key: 'approval', label: 'Public Approval', initial: 52, tone: 'good' },
  { key: 'corruption', label: 'Corruption', initial: 12, tone: 'danger' },
];

const FAITH_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'faith', label: 'Faith', initial: 58, tone: 'gold' },
  { key: 'congregation', label: 'Congregation', initial: 30, tone: 'good' },
  { key: 'temptation', label: 'Temptation', initial: 16, tone: 'danger' },
];

// 1-30: CRIME / UNDERWORLD
const CRIME_ROWS: CompactRow[] = [
  {
    n: 1, id: 'sl_001_street_hustler', name: 'Street Hustler', emoji: '🧢', slot: 'MAIN', lifestyle: 'LIFESTYLE: STREET HUSTLE',
    tKind: 'street_hustle', minAge: 14, hint: 'Commit street hustles or build 15+ Street Cred', minCrimes: 2,
    hook: 'rank corner hustling', stakes: 'turf cut & fast cash', climax: 'the Marabastad corner takeover',
    mentor: ['Bra Terror', 'Rank Veteran', 'Male'], rival: ['Skeem Vusi', 'Corner Collector', 'Male'], ally: ['Kabelo D', 'Lookout Mate', 'Male'],
    jobs: ['street_hustler_boss'], prisonRisk: true,
  },
  {
    n: 2, id: 'sl_002_pickpocket_kid', name: 'Pickpocket Kid', emoji: '🫳', slot: 'SIDE', lifestyle: 'LIFESTYLE: LIGHT FINGERS',
    tKind: 'crime', minAge: 12, maxAge: 21, hint: 'Pull petty thefts as a teen or young adult', minCrimes: 1,
    hook: 'crowd pickpocketing', stakes: 'fast phones & angry commuters', climax: 'the Noord Street sting',
    mentor: ['Sly Mpho', 'Veteran Dipper', 'Male'], rival: ['Bongi Fast', 'Rival Runner', 'Female'], ally: ['Zakes Jr', 'Taxi Queue Kid', 'Male'],
    jobs: ['street_pickpocket'], prisonRisk: true,
  },
  {
    n: 3, id: 'sl_003_corner_dealer', name: 'Corner Dealer', emoji: '🌿', slot: 'MAIN', lifestyle: 'LIFESTYLE: CORNER TRADE',
    tKind: 'crime', minAge: 16, hint: 'Deal on corners or build 25+ Street Cred', minCrimes: 3, minCred: 25,
    hook: 'night corner drops', stakes: 'supplier debt & SAPS sweeps', climax: 'the wholesale stash handoff',
    mentor: ['Grootman Jabu', 'Block Supplier', 'Male'], rival: ['Ntsiki Blaze', 'East End Pusher', 'Female'], ally: ['Tebza', 'Runner Driver', 'Male'],
    jobs: ['dealer'], prisonRisk: true,
  },
  {
    n: 4, id: 'sl_004_drug_dealer', name: 'Drug Dealer', emoji: '💊', slot: 'MAIN', lifestyle: 'LIFESTYLE: TRAP HOUSE',
    tKind: 'crime', minAge: 18, hint: 'High-stakes street sales & club drops', minCrimes: 5, minCred: 35,
    hook: 'club & campus supply lines', stakes: 'rival turf wars', climax: 'the VIP club bust',
    mentor: ['Don K', 'Nightclub Supplier', 'Male'], rival: ['Mdu Venom', 'Trap Rival', 'Male'], ally: ['Kiki Lou', 'Club Hostess', 'Female'],
    jobs: ['weed_dealer', 'cocaine_dealer'], prisonRisk: true,
  },
  {
    n: 5, id: 'sl_005_tik_king', name: 'Tik King', emoji: '💎', slot: 'MAIN', lifestyle: 'LIFESTYLE: CRYSTAL EMPIRE',
    tKind: 'crime', minAge: 18, hint: 'High heat underground trade (Cred 45+)', minCrimes: 6, minCred: 45,
    hook: 'Cape Flats lab supply', stakes: 'Hawks wiretaps', climax: 'the harbour container deal',
    mentor: ['Oubaas Cliff', 'Lab Chemist', 'Male'], rival: ['Rico Knives', 'Dock Enforcer', 'Male'], ally: ['Shanaaz', 'Courier Lead', 'Female'],
    jobs: ['tik_dealer'], prisonRisk: true,
  },
  {
    n: 6, id: 'sl_006_cartel_runner', name: 'Cartel Runner', emoji: '🚙', slot: 'MAIN', lifestyle: 'LIFESTYLE: BORDER RUNNER',
    tKind: 'crime', minAge: 18, hint: 'Cross-province illegal runs & cred 40+', minCrimes: 5, minCred: 40,
    hook: 'N1 midnight highway convoys', stakes: 'tollgate roadblocks', climax: 'the Musina border crossing',
    mentor: ['Tate Sol', 'Convoy Coordinator', 'Male'], rival: ['Sergeant Kruger', 'Highway Interceptor', 'Male'], ally: ['Lindo Swift', 'Scout Driver', 'Male'],
    jobs: ['smuggler_runner'], prisonRisk: true,
  },
  {
    n: 7, id: 'sl_007_cartel_boss', name: 'Cartel Boss', emoji: '🦅', slot: 'MAIN', lifestyle: 'LIFESTYLE: CARTEL EMPIRE',
    tKind: 'crime', minAge: 21, hint: 'Command bulk routes & R25k+ cash with 60+ Cred', minCrimes: 8, minCred: 60, minMoney: 25000,
    hook: 'continental supply routes', stakes: 'traitor lieutenants', climax: 'the Sandton penthouse summit',
    mentor: ['El Padrino Khumalo', 'Retired Patron', 'Male'], rival: ['Viper Mokoena', 'Rebel Captain', 'Male'], ally: ['Nadia Cruz', 'Money Launderer', 'Female'],
    jobs: ['cartel_supplier'], prisonRisk: true,
  },
  {
    n: 8, id: 'sl_008_hijacker', name: 'Hijacker', emoji: '🚘', slot: 'MAIN', lifestyle: 'LIFESTYLE: NIGHT HIJACKER',
    tKind: 'crime', minAge: 18, hint: 'Target cars & night intersections', minCrimes: 4, minCred: 35,
    hook: 'luxury SUV tracking jams', stakes: 'armed response chases', climax: 'the Sandton traffic jam hit',
    mentor: ['Scorpion Zwide', 'Master Booster', 'Male'], rival: ['Captain Ndlovu', 'Anti-Hijack Unit', 'Male'], ally: ['Fana Signal', 'Jammer Tech', 'Male'],
    jobs: ['car_thief'], prisonRisk: true,
  },
  {
    n: 9, id: 'sl_009_chop_shop_boss', name: 'Chop-Shop Boss', emoji: '🔧', slot: 'MAIN', lifestyle: 'LIFESTYLE: CHOP-SHOP KING',
    tKind: 'crime', minAge: 20, hint: 'Strip vehicles & move stolen spares (Cred 45+)', minCrimes: 6, minCred: 45,
    hook: 'midnight VIN plate swaps', stakes: 'corrupt scrap inspectors', climax: 'the Booysens warehouse raid',
    mentor: ['Bra Piet', 'Scrap Yard Veteran', 'Male'], rival: ['Jomo Sparks', 'Rival Stripper', 'Male'], ally: ['Sindi Keys', 'Parts Broker', 'Female'],
    jobs: ['car_thief'], prisonRisk: true,
  },
  {
    n: 10, id: 'sl_010_gang_member', name: 'Gang Member', emoji: '🖤', slot: 'MAIN', lifestyle: 'LIFESTYLE: GANG LIFE',
    tKind: 'crime', minAge: 15, hint: 'Join street fights, gangs or commit crimes', minCrimes: 3,
    hook: 'blood-in street initiation', stakes: 'rival turf drive-bys', climax: 'the township boundary truce',
    mentor: ['Bra Vusi', 'Crew OG', 'Male'], rival: ['Mabhuti', 'Rival Captain', 'Male'], ally: ['Sticks', 'Day-One Homie', 'Male'],
    jobs: ['syndicate_enforcer'], prisonRisk: true,
  },
  {
    n: 11, id: 'sl_011_gang_boss', name: 'Gang Boss', emoji: '👑', slot: 'MAIN', lifestyle: 'LIFESTYLE: GANG BOSS',
    tKind: 'crime', minAge: 20, hint: 'Lead crews with 65+ Street Cred & multiple crimes', minCrimes: 8, minCred: 65,
    hook: 'commanding 40 corner soldiers', stakes: 'internal mutiny & police heat', climax: 'the all-gangs war meeting',
    mentor: ['Old Man Khuzwayo', 'Underworld Elder', 'Male'], rival: ['Razor Sibanda', 'Mutiny Leader', 'Male'], ally: ['Palesa Queen', 'Treasury Boss', 'Female'],
    jobs: ['gang_boss'], prisonRisk: true,
  },
  {
    n: 12, id: 'sl_012_mafia_boss', name: 'Mafia Boss', emoji: '🎩', slot: 'MAIN', lifestyle: 'LIFESTYLE: MAFIA FAMILY',
    tKind: 'crime', minAge: 23, hint: 'Command wealth (R50k+) and deep underworld Cred (70+)', minCrimes: 10, minCred: 70, minMoney: 50000,
    hook: 'clean fronts & dirty ledgers', stakes: 'Hawks asset forfeiture', climax: 'the family sit-down',
    mentor: ['Don Matteo', 'Old Syndicate Don', 'Male'], rival: ['Gideon Falk', 'Corrupt Prosecutor', 'Male'], ally: ['Advocate Lerato', 'Consigliere', 'Female'],
    jobs: ['heist_planner', 'gang_boss'], prisonRisk: true,
  },
  {
    n: 13, id: 'sl_013_hitman', name: 'Hitman', emoji: '🎯', slot: 'MAIN', lifestyle: 'LIFESTYLE: SILENT CONTRACT',
    tKind: 'crime', minAge: 20, hint: 'Extreme street violence & high danger', minCrimes: 7, minCred: 60,
    hook: 'burner phone contracts', stakes: 'double-crosses after payout', climax: 'the unmarked penthouse target',
    mentor: ['Ghost 47', 'Contract Handler', 'Male'], rival: ['Black Mamba', 'Cleaner Sent For You', 'Female'], ally: ['Doc Rasta', 'Underground Medic', 'Male'],
    jobs: ['hitman'], prisonRisk: true,
  },
  {
    n: 14, id: 'sl_014_house_robber', name: 'House Robber', emoji: '🥷', slot: 'MAIN', lifestyle: 'LIFESTYLE: NIGHT CRAWLER',
    tKind: 'crime', minAge: 17, hint: 'Pull robberies & burglaries', minCrimes: 3,
    hook: 'suburb alarm bypasses', stakes: 'armed response & neighbourhood dogs', climax: 'the Waterkloof safe job',
    mentor: ['Crowbar Mike', 'Safe Cracker', 'Male'], rival: ['Tactical Unit Seven', 'Response Commander', 'Male'], ally: ['Tiny Locks', 'Lockpick Kid', 'Male'],
    jobs: ['house_robber'], prisonRisk: true,
  },
  {
    n: 15, id: 'sl_015_atm_bomber', name: 'ATM Bomber', emoji: '💣', slot: 'MAIN', lifestyle: 'LIFESTYLE: HEAVY EXPLOSIVES',
    tKind: 'crime', minAge: 20, hint: 'High-cred violent heists (Cred 55+)', minCrimes: 6, minCred: 55,
    hook: '02:00 garage vault blasts', stakes: 'dye-stained cash & tactical choppers', climax: 'the N4 getaway blockade',
    mentor: ['Dynamite Dan', 'Blast Specialist', 'Male'], rival: ['Maj. Chauke', 'Tactical Task Force', 'Male'], ally: ['Bheki Fast', 'Getaway Ace', 'Male'],
    jobs: ['atm_bomber'], prisonRisk: true,
  },
  {
    n: 16, id: 'sl_016_prison_life', name: 'Prison Life', emoji: '⛓️', slot: 'MAIN', lifestyle: 'LIFESTYLE: CELL BLOCK',
    tKind: 'prison', minAge: 16, hint: 'Get sentenced to Pollsmoor or Kgosi Mampuru Prison', reqPrison: true,
    hook: 'yard politics & number gangs', stakes: 'solitary & shank ambushes', climax: 'the parole board & yard showdown',
    mentor: ['Madala 28', 'Cellblock Elder', 'Male'], rival: ['Big Joe', 'Yard Bully', 'Male'], ally: ['Small Thabo', 'Loyal Cellmate', 'Male'],
    prisonRisk: true,
  },
  {
    n: 17, id: 'sl_017_snitch', name: 'Snitch', emoji: '🐀', slot: 'SIDE', lifestyle: 'LIFESTYLE: DOUBLE LIFE',
    tKind: 'crime', minAge: 16, hint: 'Cooperate with police or report crimes while living wild', minCrimes: 2,
    hook: 'whispered SAPS tips', stakes: 'crew finding out your secret', climax: 'the wiretap courtroom reveal',
    mentor: ['Sgt. Bester', 'Police Handler', 'Male'], rival: ['Bra Vusi', 'Suspecting Boss', 'Male'], ally: ['Sister Thandi', 'Witness Liaison', 'Female'],
    prisonRisk: true,
  },
  {
    n: 18, id: 'sl_018_police_informer', name: 'Police Informer', emoji: '🕵️', slot: 'SIDE', lifestyle: 'LIFESTYLE: UNDERCOVER EYE',
    tKind: 'crime', minAge: 18, hint: 'Walk the razor line between SAPS and street syndicates', minCrimes: 3,
    hook: 'encrypted handler drops', stakes: 'blown cover in the trap house', climax: 'the midnight dockyard sting',
    mentor: ['Capt. Naidoo', 'Crime Intel Chief', 'Female'], rival: ['Scorpion', 'Counter-Intel Enforcer', 'Male'], ally: ['Const. Zulu', 'Backup Driver', 'Male'],
  },
  {
    n: 19, id: 'sl_019_wanted_fugitive', name: 'Wanted Fugitive', emoji: '🚨', slot: 'MAIN', lifestyle: 'LIFESTYLE: ON THE RUN',
    tKind: 'crime', minAge: 18, hint: 'Run from the law with high heat or prison escape', minCrimes: 5, minCred: 45,
    hook: 'burner safehouses & disguises', stakes: 'roadblocks & bounty hunters', climax: 'the border river crossing',
    mentor: ['Mama Safehouse', 'Underground Host', 'Female'], rival: ['Inspector Dlamini', 'Manhunt Lead', 'Male'], ally: ['Kabelo Docs', 'Fake ID Maker', 'Male'],
    prisonRisk: true,
  },
  {
    n: 20, id: 'sl_020_cit_heist', name: 'Cash-in-Transit Crew', emoji: '🚐', slot: 'MAIN', lifestyle: 'LIFESTYLE: ARMOURED HEIST',
    tKind: 'crime', minAge: 21, hint: 'Extreme crime life (Cred 65+)', minCrimes: 7, minCred: 65,
    hook: 'armoured van timing charts', stakes: 'chopper pursuit & heavy gunfire', climax: 'the R21 convoy ambush',
    mentor: ['Colonel X', 'Former Tactical Op', 'Male'], rival: ['Capt. Steyn', 'Cash-Guard Lead', 'Male'], ally: ['Zwide', 'Heavy Driver', 'Male'],
    prisonRisk: true,
  },
  {
    n: 21, id: 'sl_021_smuggler_baron', name: 'Smuggler Baron', emoji: '📦', slot: 'MAIN', lifestyle: 'LIFESTYLE: BLACK MARKET',
    tKind: 'crime', minAge: 22, hint: 'Move illicit cargo with R20k+ bank & 50+ Cred', minCrimes: 6, minCred: 50, minMoney: 20000,
    hook: 'port customs bribes', stakes: 'seized shipping containers', climax: 'the Durban Harbour night offload',
    mentor: ['Uncle Victor', 'Port Broker', 'Male'], rival: ['Inspector Govender', 'Customs Hawks', 'Female'], ally: ['Tumi Cranes', 'Dock Supervisor', 'Male'],
    prisonRisk: true,
  },
  {
    n: 22, id: 'sl_022_extortion_boss', name: 'Extortion Boss', emoji: '💼', slot: 'MAIN', lifestyle: 'LIFESTYLE: PROTECTION TAX',
    tKind: 'crime', minAge: 21, hint: 'Collect protection fees on the streets (Cred 55+)', minCrimes: 6, minCred: 55,
    hook: 'club & site protection rackets', stakes: 'rebellious business owners', climax: 'the CBD construction site standoff',
    mentor: ['Big Sizwe', 'District Enforcer', 'Male'], rival: ['Mr. Pillay', 'Defiant Developer', 'Male'], ally: ['Derrick', 'Collector', 'Male'],
    prisonRisk: true,
  },
  {
    n: 23, id: 'sl_023_turf_warlord', name: 'Turf Warlord', emoji: '🔥', slot: 'MAIN', lifestyle: 'LIFESTYLE: TURF WAR',
    tKind: 'crime', minAge: 19, hint: 'Fight gang wars for street territory (Cred 50+)', minCrimes: 5, minCred: 50,
    hook: 'territory border clashes', stakes: 'retaliation ambushes', climax: 'the midnight junction showdown',
    mentor: ['General Nkosi', 'Old Turf Shotcaller', 'Male'], rival: ['Kwaito Killer', 'Rival Warlord', 'Male'], ally: ['Bucs', 'Spotter', 'Male'],
    prisonRisk: true,
  },
  {
    n: 24, id: 'sl_024_syndicate_accountant', name: 'Syndicate Accountant', emoji: '🧾', slot: 'MAIN', lifestyle: 'LIFESTYLE: CLEAN WASH',
    tKind: 'crime', minAge: 21, hint: 'Smart crime life (Smarts 60+, Crimes 3+)', minCrimes: 3, minSmarts: 60,
    hook: 'car wash & spaza shell ledgers', stakes: 'SARS lifestyle audits', climax: 'the offshore wire audit',
    mentor: ['Adv. Van Zyl', 'Shell Architect', 'Male'], rival: ['Noxolo SARS', 'Forensic Auditor', 'Female'], ally: ['Buhle', 'Crypto Teller', 'Female'],
    prisonRisk: true,
  },
  {
    n: 25, id: 'sl_025_cyber_fraudster', name: 'Scammer / Fraud King', emoji: '💻', slot: 'MAIN', lifestyle: 'LIFESTYLE: WIRE FRAUD',
    tKind: 'crime', minAge: 18, hint: 'High smarts street hustle (Smarts 55+, Crimes 2+)', minCrimes: 2, minSmarts: 55,
    hook: 'SIM swaps & fake tender invoices', stakes: 'bank cyber-crime trackers', climax: 'the R2M business email hit',
    mentor: ['Byte', 'Darkweb Coder', 'Male'], rival: ['Thabo Cyber', 'Bank Fraud Chief', 'Male'], ally: ['Zoe Click', 'Phishing Ace', 'Female'],
    prisonRisk: true,
  },
  {
    n: 26, id: 'sl_026_drama_kid', name: 'Drama Kid', emoji: '🎭', slot: 'SIDE', lifestyle: 'LIFESTYLE: #26 DRAMA KID',
    tKind: 'drama_kid', minAge: 10, maxAge: 22, hint: 'Stir chaos, rumours, fights, pranks or wild teen drama',
    hook: 'school hallway rumours & WhatsApp screenshots', stakes: 'suspension, exes & viral group chats', climax: 'the assembly hall meltdown',
    mentor: ['Chantel Slay', 'Queen of Tea', 'Female'], rival: ['Kagiso Snitch', 'Class Prefect', 'Male'], ally: ['Lebo Chaos', 'Bestie Co-Pilot', 'Female'],
    meters: [
      { key: 'drama', label: 'Drama Heat', initial: 45, tone: 'danger' },
      { key: 'clout', label: 'School Clout', initial: 40, tone: 'gold' },
      { key: 'trouble', label: 'Principal Watch', initial: 28, tone: 'warn' },
    ],
  },
  {
    n: 27, id: 'sl_027_bail_jumper', name: 'Bail Jumper', emoji: '🏃', slot: 'MAIN', lifestyle: 'LIFESTYLE: NO COURT DATE',
    tKind: 'crime', minAge: 18, hint: 'Skip bail heat & evade arrest warrants', minCrimes: 4, minCred: 35,
    hook: 'vanishing before court roll call', stakes: 'bounty hunters & mama begging you to surrender', climax: 'the surprise police block',
    mentor: ['Uncle Skip', 'Fugitive Fixer', 'Male'], rival: ['Warrant Officer Moyo', 'Court Tracker', 'Male'], ally: ['Sindi', 'Driver Friend', 'Female'],
    prisonRisk: true,
  },
  {
    n: 28, id: 'sl_028_crime_redemption', name: 'Ex-Con Redemption', emoji: '🕊️', slot: 'MAIN', lifestyle: 'LIFESTYLE: SECOND CHANCE',
    tKind: 'crime', minAge: 20, hint: 'Start clean after wild years & past crimes', minCrimes: 4,
    hook: 'leaving the gang behind cleanly', stakes: 'old bosses demanding one last job', climax: 'closing the underworld door forever',
    mentor: ['Pastor Zwane', 'Ex-Inmate Mentor', 'Male'], rival: ['Bra Terror', 'Old Syndicate Boss', 'Male'], ally: ['Mama', 'Home Anchor', 'Female'],
  },
  {
    n: 29, id: 'sl_029_numbers_insider', name: 'Numbers Insider', emoji: '🔢', slot: 'SIDE', lifestyle: 'LIFESTYLE: NUMBERS CODE',
    tKind: 'prison', minAge: 18, hint: 'Survive gang codes inside or straight out of prison', reqPrison: true,
    hook: 'unwritten cellblock rules', stakes: 'rival camp blood oaths', climax: 'the yard council verdict',
    mentor: ['Madala Number', 'Camp Elder', 'Male'], rival: ['Butcher 26', 'Enforcer', 'Male'], ally: ['Muzi', 'Yard Runner', 'Male'],
    prisonRisk: true,
  },
  {
    n: 30, id: 'sl_030_mzansi_kingpin', name: 'Kingpin of Mzansi', emoji: '🦁', slot: 'MAIN', lifestyle: 'LIFESTYLE: APEX KINGPIN',
    tKind: 'crime', minAge: 25, hint: 'Rule the entire underworld (Cred 80+, Crimes 12+)', minCrimes: 12, minCred: 80, minMoney: 60000,
    hook: 'controlling routes from Joburg to Cape Town', stakes: 'national task force & cartel betrayal', climax: 'the national syndicate summit',
    mentor: ['Old Ghost', 'Shadow Architect', 'Male'], rival: ['Brigadier Baloyi', 'National Hawks Head', 'Female'], ally: ['Zanele V', 'Right Hand', 'Female'],
    jobs: ['gang_boss'], prisonRisk: true,
  },
];

// 31-60: FAME / ENTERTAINMENT
const FAME_ROWS: CompactRow[] = [
  {
    n: 31, id: 'sl_031_amapiano_singer', name: 'Amapiano Singer', emoji: '🎹', slot: 'MAIN', lifestyle: 'LIFESTYLE: AMAPIANO STAR',
    tKind: 'fame_music', minAge: 15, hint: 'Record songs, hit clubs & chase log-drum fame', minSongs: 1,
    hook: 'Soweto late-night studio log drums', stakes: 'label contract traps & DJ beef', climax: 'headline set at Konka & Pretoria Stadium',
    mentor: ['DJ Maphorisa-Style', 'Hit Producer', 'Male'], rival: ['Lulu Waves', 'Viral Chart Rival', 'Female'], ally: ['Tebogo Keys', 'Studio Engineer', 'Male'],
    jobs: ['amapiano_artist'],
  },
  {
    n: 32, id: 'sl_032_rapper', name: 'Rapper', emoji: '🎤', slot: 'MAIN', lifestyle: 'LIFESTYLE: RAP GAME',
    tKind: 'fame_music', minAge: 15, hint: 'Drop bars, build street cred & beef on wax', minSongs: 1,
    hook: 'cyphers & diss tracks', stakes: 'studio ambushes & fake streams', climax: 'the Fill Up Dome concert',
    mentor: ['King Spaza', 'OG Lyricist', 'Male'], rival: ['Lil Vulture', 'Diss Track Rival', 'Male'], ally: ['Nomsa PR', 'Manager', 'Female'],
    jobs: ['amapiano_artist'],
  },
  {
    n: 33, id: 'sl_033_gospel_singer', name: 'Gospel Singer', emoji: '🎶', slot: 'MAIN', lifestyle: 'LIFESTYLE: GOSPEL VOICE',
    tKind: 'fame_music', minAge: 16, hint: 'Sing in church & record uplifting music', minChurch: 2,
    hook: 'Sunday revival recordings', stakes: 'secular money temptation vs anointing', climax: 'the Crown Gospel Awards live night',
    mentor: ['Sis Rebecca', 'Gospel Legend', 'Female'], rival: ['Bro Simphiwe', 'Prideful Choir Lead', 'Male'], ally: ['Pastor Sam', 'Choir Producer', 'Male'],
    jobs: ['gospel_singer'],
  },
  {
    n: 34, id: 'sl_034_actor', name: 'Actor', emoji: '🎬', slot: 'MAIN', lifestyle: 'LIFESTYLE: FILM STAR',
    tKind: 'fame_acting', minAge: 17, hint: 'Audition, act & build star charisma', minFame: 10,
    hook: 'Auckland Park callbacks', stakes: 'jealous co-stars & ruthless directors', climax: 'international streaming premiere',
    mentor: ['Ma Kani', 'Veteran Actress', 'Female'], rival: ['Trevor Thorne', 'Diva Co-Star', 'Male'], ally: ['Sipho Agent', 'Talent Agent', 'Male'],
    jobs: ['film_lead'],
  },
  {
    n: 35, id: 'sl_035_soap_star', name: 'Soap Star', emoji: '📺', slot: 'MAIN', lifestyle: 'LIFESTYLE: SOAPIE ROYALTY',
    tKind: 'fame_acting', minAge: 18, hint: 'Chasing prime-time drama & high looks', minFame: 10,
    hook: '8PM cliffhanger slaps & weddings', stakes: 'script leaks & fan obsession', climax: 'season finale live rating war',
    mentor: ['Bra Archie', 'Soapie Legend', 'Male'], rival: ['Zandile Queen', 'Villain Actress', 'Female'], ally: ['Mpho Wardrobe', 'On-Set Friend', 'Female'],
    jobs: ['soap_actor'],
  },
  {
    n: 36, id: 'sl_036_influencer', name: 'Influencer', emoji: '📱', slot: 'MAIN', lifestyle: 'LIFESTYLE: INFLUENCER LIFE',
    tKind: 'fame_social', minAge: 15, hint: 'Post on social apps & chase brand deals',
    hook: 'Sandton rooftop brand reels', stakes: 'receipts exposed & cancel culture', climax: 'million-rand global brand campaign',
    mentor: ['Buhle Glow', 'Brand Mogul', 'Female'], rival: ['Kendra Tea', 'Gossip Blogger', 'Female'], ally: ['Leo Cam', 'Content Shooter', 'Male'],
    jobs: ['influencer'],
  },
  {
    n: 37, id: 'sl_037_tiktok_star', name: 'TikTok Star', emoji: '🎵', slot: 'MAIN', lifestyle: 'LIFESTYLE: VIRAL FYP',
    tKind: 'fame_social', minAge: 13, hint: 'Chase viral dances & overnight TikTok clout',
    hook: '30-second viral township dance trends', stakes: 'shadowbans & copycat creators', climax: 'global TikTok creator summit',
    mentor: ['Tumi Dance', 'Creator Coach', 'Female'], rival: ['Jay Clout', 'Stolen-Sound Rival', 'Male'], ally: ['Pumi', 'Duet Bestie', 'Female'],
    jobs: ['influencer'],
  },
  {
    n: 38, id: 'sl_038_comedian', name: 'Comedian', emoji: '😂', slot: 'MAIN', lifestyle: 'LIFESTYLE: STAND-UP KING',
    tKind: 'fame_comedy', minAge: 16, hint: 'Make people laugh & roast Mzansi politics',
    hook: 'Parker’s Comedy club open mics', stakes: 'hecklers & offended politicians', climax: 'sold-out Lyric Theatre special',
    mentor: ['Uncle Tshepo', 'Comedy Veteran', 'Male'], rival: ['Sbu Roast', 'Club Headliner', 'Male'], ally: ['Gugu MC', 'Club Host', 'Female'],
  },
  {
    n: 39, id: 'sl_039_dj', name: 'Club DJ', emoji: '🎧', slot: 'MAIN', lifestyle: 'LIFESTYLE: NIGHTLIFE DECKS',
    tKind: 'fame_music', minAge: 18, hint: 'Spin sets at clubs, parties & grooves',
    hook: '2 AM groove transitions', stakes: 'stiff promoters who skip payment', climax: 'Ultra / Sun City mainstage set',
    mentor: ['DJ Speedsta-Type', 'Deck Master', 'Male'], rival: ['DJ Viper', 'Slot Stealer', 'Male'], ally: ['Sbu Promoter', 'Booking Guy', 'Male'],
    jobs: ['club_dj'],
  },
  {
    n: 40, id: 'sl_040_producer', name: 'Producer', emoji: '🎛️', slot: 'MAIN', lifestyle: 'LIFESTYLE: BEAT LAB',
    tKind: 'fame_music', minAge: 17, hint: 'Make beats & shape studio artists', minSmarts: 50,
    hook: 'midnight Fruity Loops sessions', stakes: 'stolen splits & unpaid royalties', climax: 'triple-platinum album credit',
    mentor: ['Master Gee', 'Sound Guru', 'Male'], rival: ['Slime Exec', 'Label Shark', 'Male'], ally: ['Nandi Vocals', 'Hook Singer', 'Female'],
    jobs: ['music_producer'],
  },
  {
    n: 41, id: 'sl_041_model', name: 'Runway Model', emoji: '📸', slot: 'MAIN', lifestyle: 'LIFESTYLE: FASHION WEEK',
    tKind: 'fame_acting', minAge: 17, hint: 'Walk runways with standout Looks (65+)',
    hook: 'SA Fashion Week front rows', stakes: 'cutthroat casting rooms & diet pressure', climax: 'Paris & Milan cover booking',
    mentor: ['Madame Lerato', 'Runway Director', 'Female'], rival: ['Bianca Ice', 'Top Agency Model', 'Female'], ally: ['Thato Stylist', 'Designer', 'Male'],
    jobs: ['fashion_model'],
  },
  {
    n: 42, id: 'sl_042_reality_tv_star', name: 'Reality TV Star', emoji: '🥂', slot: 'MAIN', lifestyle: 'LIFESTYLE: REALITY CAMERAS',
    tKind: 'fame_social', minAge: 19, hint: 'Live loudly in mansions & relationship drama',
    hook: 'champagne dinners with hidden mics', stakes: 'table flips & reunion show receipts', climax: 'explosive two-part reunion',
    mentor: ['Mimi Executive', 'Show Producer', 'Female'], rival: ['Khanyi Diva', 'Co-Star Nemesis', 'Female'], ally: ['Bongani Glam', 'Glam Bestie', 'Male'],
  },
  {
    n: 43, id: 'sl_043_podcast_host', name: 'Podcast Host', emoji: '🎙️', slot: 'MAIN', lifestyle: 'LIFESTYLE: CHILL & POD',
    tKind: 'fame_social', minAge: 18, hint: 'Build hot takes, gossip & viral interviews',
    hook: 'two mics and unfiltered celebrity guests', stakes: 'defamation lawsuits & sponsor pullouts', climax: '1M-view tell-all interview',
    mentor: ['Bra Sol', 'Podcaster OG', 'Male'], rival: ['Legal Eagle', 'Lawyer Threatening Suit', 'Male'], ally: ['Zakes Mic', 'Co-Host', 'Male'],
  },
  {
    n: 44, id: 'sl_044_fallen_celebrity', name: 'Fallen Celebrity', emoji: '📉', slot: 'MAIN', lifestyle: 'LIFESTYLE: FALLEN STAR',
    tKind: 'fame_social', minAge: 22, hint: 'When fame crashes into scandal or debt', minFame: 20,
    hook: 'repossession trucks outside the mansion', stakes: 'fake friends vanishing overnight', climax: 'the raw comeback interview',
    mentor: ['Auntie Grace', 'Tough-Love Publicist', 'Female'], rival: ['Tabloid Sello', 'Gossip Editor', 'Male'], ally: ['Kabelo', 'True Day-One Friend', 'Male'],
  },
  {
    n: 45, id: 'sl_045_one_hit_wonder', name: 'One-Hit Wonder', emoji: '💿', slot: 'SIDE', lifestyle: 'LIFESTYLE: ONE HIT CHASE',
    tKind: 'fame_music', minAge: 16, hint: 'One viral track threatening to fade out',
    hook: 'December banger playing on every taxi', stakes: 'pressure to drop a second hit', climax: 'New Year countdown stage test',
    mentor: ['DJ Khotso', 'Radio Plugger', 'Male'], rival: ['New Kid Tee', 'Next Viral Wave', 'Male'], ally: ['Lihle', 'Loyal Fan Turned Friend', 'Female'],
  },
  {
    n: 46, id: 'sl_046_maskandi_star', name: 'Maskandi Star', emoji: '🎸', slot: 'MAIN', lifestyle: 'LIFESTYLE: MASKANDI PRIDE',
    tKind: 'fame_music', minAge: 17, hint: 'Play traditional strings & win hostel crowds',
    hook: 'acoustic guitar riffs & traditional attire', stakes: 'rival clan stadium clashes', climax: 'Moses Mabhida Maskandi Festival',
    mentor: ['Baba Mhlongo', 'Maskandi Elder', 'Male'], rival: ['Imfezi Boy', 'Rival Guitarist', 'Male'], ally: ['Ntombi', 'Lead Dancer', 'Female'],
  },
  {
    n: 47, id: 'sl_047_kwaito_legend', name: 'Kwaito Legend', emoji: '🕶️', slot: 'MAIN', lifestyle: 'LIFESTYLE: KWAITO ROOTS',
    tKind: 'fame_music', minAge: 18, hint: 'Old-school groove meets modern street life',
    hook: '90s basslines & bucket hats', stakes: 'unpaid master rights battles', climax: 'heritage festival tribute',
    mentor: ['Bra Mdu', '90s Kwaito Pioneer', 'Male'], rival: ['Greedy Label Boss', 'Copyright Shark', 'Male'], ally: ['Sbu', 'Sound Man', 'Male'],
  },
  {
    n: 48, id: 'sl_048_stunt_performer', name: 'Stunt Performer', emoji: '💥', slot: 'MAIN', lifestyle: 'LIFESTYLE: ACTION STUNTS',
    tKind: 'fame_acting', minAge: 18, hint: 'High physical toughness & movie action sets',
    hook: 'car flips & rooftop wire falls in Cape Town', stakes: 'broken bones & risky directors', climax: 'the blockbuster bridge explosion',
    mentor: ['Stunt Dave', 'Action Coordinator', 'Male'], rival: ['Reckless Rick', 'Rival Stuntman', 'Male'], ally: ['Nurse Nia', 'Set Medic', 'Female'],
    jobs: ['stunt_double'],
  },
  {
    n: 49, id: 'sl_049_radio_host', name: 'Radio Breakfast Host', emoji: '📻', slot: 'MAIN', lifestyle: 'LIFESTYLE: MORNING AIRWAVES',
    tKind: 'fame_social', minAge: 19, hint: 'Command morning commute talk & humour',
    hook: '06:00 live rush-hour callers', stakes: 'hot-mic slip-ups live on air', climax: 'number-one national radio ratings',
    mentor: ['Unathi Style', 'Breakfast Queen', 'Female'], rival: ['Program Director Moe', 'Ratings Hawk', 'Male'], ally: ['Sipho Traffic', 'Traffic Co-Host', 'Male'],
  },
  {
    n: 50, id: 'sl_050_celebrity_chef', name: 'Celebrity Chef', emoji: '👨‍🍳', slot: 'MAIN', lifestyle: 'LIFESTYLE: STAR KITCHEN',
    tKind: 'fame_social', minAge: 19, hint: 'Turn shisanyama & gourmet plates into TV fame',
    hook: 'viral heritage recipe shows', stakes: 'food critics & restaurant health drama', climax: 'Sandton flagship restaurant launch',
    mentor: ['Chef Reuben-Type', 'Culinary Star', 'Male'], rival: ['Chef Celeste', 'Snobby Critic', 'Female'], ally: ['Thabo Grill', 'Sous Chef', 'Male'],
    jobs: ['head_chef'],
  },
  {
    n: 51, id: 'sl_051_award_host', name: 'Awards Show Host', emoji: '🏆', slot: 'SIDE', lifestyle: 'LIFESTYLE: RED CARPET MC',
    tKind: 'fame_acting', minAge: 20, hint: 'Host glamorous Mzansi events & roast celebs', minFame: 15,
    hook: 'live TV wardrobe changes & jokes', stakes: 'angry nominees walking out live', climax: 'the SAMA / SAFTA live broadcast',
    mentor: ['Bonang-Style MC', 'Stage Queen', 'Female'], rival: ['Angry Nominee', 'Feuding Star', 'Male'], ally: ['Palesa', 'Show Stylist', 'Female'],
    jobs: ['tv_presenter'],
  },
  {
    n: 52, id: 'sl_052_tv_scriptwriter', name: 'TV Scriptwriter', emoji: '✍️', slot: 'MAIN', lifestyle: 'LIFESTYLE: TV WRITERS ROOM',
    tKind: 'fame_acting', minAge: 19, hint: 'Write TV dramas, survive ratings wars & build your production house (Smarts 56+)', minSmarts: 56,
    hook: 'Auckland Park writers rooms & late-night script rewrites', stakes: 'ratings wars vs Generations, Scandal & Skeem Saam + stolen ideas', climax: 'launching your own production house & Ster-Kinekor / SAFTAs premiere',
    mentor: ['Ntate Bongani Khumalo', 'Veteran Head Writer', 'Male'], rival: ['Zinhle Venter', 'Jealous Co-Writer', 'Female'], ally: ['Thabo Shilombe', 'Talent Agent (12%)', 'Male'],
    jobs: ['scriptwriter'],
    meters: [
      { key: 'writingSkill', label: 'Writing Skill', initial: 38, tone: 'good' },
      { key: 'respect', label: 'Industry Respect', initial: 24, tone: 'gold' },
      { key: 'burnout', label: 'Burnout', initial: 16, tone: 'danger' },
    ],
    crownTitle: 'Mzansi Showrunner Legend & Production House Owner',
    crownSummary: 'I launched my own South African production company, packed Ster-Kinekor & Nu Metro cinemas nationwide, and swept SAFTAs & festival gold!',
    fallTitle: 'Blacklisted & Writing Cheap Adverts',
    fallSummary: 'Burnout, leaked spoilers, and broadcaster feuds pushed me out of prime-time rooms — reduced to ghostwriting 15-second radio jingles.',
    customChapters: {
      1: [
        {
          id: 'sw_a1_c1', act: 1, chapterNumber: 1, title: 'Runner With Coffee & Beat Cards',
          sceneText: `Nobody knows my name in the Johannesburg Writers Room yet. Ntate Bongani Khumalo handed me cold tea and whispered: "Every Mzansi legend started carrying storyliners’ pages. Watch how they structure the 8 PM cliffhanger."`,
          choices: [
            { id: 'study_board', label: 'Stay late mapping beat cards & studying isiZulu dialogue', outcomeText: 'I stayed until security locked up, rewriting two scenes silently — Ntate Khumalo noticed.', tone: 'good', meterDeltas: { writingSkill: 10, respect: 8, burnout: 6 }, smartsDelta: 3, mentorRelDelta: 8 },
            { id: 'network_fast', label: 'Slip my own 2-page sample onto the Head Writer’s desk', outcomeText: 'Bold hustle! Thabo Shilombe (Agent) caught wind of my nerve.', tone: 'good', meterDeltas: { writingSkill: 5, respect: 6, burnout: 4 }, moneyDelta: 1500, npcRelDelta: 6 },
            { id: 'just_coffee', label: 'Keep my head down & just deliver coffee orders', outcomeText: 'Easy paycheck, zero danger — though Zinhle Venter laughed calling me a glorified waiter.', tone: 'normal', meterDeltas: { writingSkill: 2, burnout: -2 } },
          ],
        },
        {
          id: 'sw_a1_c2', act: 1, chapterNumber: 2, title: 'First Storyliner Credit',
          sceneText: `A junior writer called in sick right before table read! Zinhle Venter claims nobody can patch Act 3 in two hours — my cursor blinks on an empty Final Draft page.`,
          choices: [
            { id: 'nail_draft', label: 'Write a raw family-secret confrontation scene on the spot', outcomeText: 'Actors read my scene and the room went dead silent — then burst into applause!', tone: 'milestone', meterDeltas: { writingSkill: 12, respect: 12, burnout: 8 }, moneyDelta: 4500, respectDelta: 6, smartsDelta: 2 },
            { id: 'safe_patch', label: 'Patch the gap cleanly with standard soapie dialogue', outcomeText: 'Delivered on deadline with zero errors.', tone: 'good', meterDeltas: { writingSkill: 6, respect: 5, burnout: 4 }, moneyDelta: 2000 },
            { id: 'choke', label: 'Panic and pass the pages off to Zinhle', outcomeText: 'Zinhle took full credit in front of the producer.', tone: 'bad', meterDeltas: { respect: -6, burnout: 6 }, happinessDelta: -5 },
          ],
        },
        {
          id: 'sw_a1_c3', act: 1, chapterNumber: 3, title: 'Shilombe Wants 12% Commission',
          sceneText: `Sharp-suited talent agent Thabo Shilombe met me at Rosebank: "I can get your scripts past Tshedza & Mzansi Magic gates — 12% of every deal. Shake my hand?"`,
          choices: [
            { id: 'sign_agent', label: 'Sign with Shilombe (12% commission) & push rates up', outcomeText: 'Two days later Shilombe forced a contract bump on my episodic fee!', tone: 'good', meterDeltas: { respect: 10, writingSkill: 4 }, moneyDelta: 6000, npcRelDelta: 10 },
            { id: 'negotiate_10', label: 'Counter-offer 10% cap on repeat royalties', outcomeText: 'Shilombe grinned: "You read contracts like a pro — deal!"', tone: 'milestone', meterDeltas: { respect: 12, writingSkill: 6 }, smartsDelta: 3, moneyDelta: 7500 },
            { id: 'solo', label: 'Refuse an agent and hustle emails alone', outcomeText: 'Kept 100% of small fees, though gates opened slower.', tone: 'normal', meterDeltas: { burnout: 8 } },
          ],
        },
        {
          id: 'sw_a1_c4', act: 1, chapterNumber: 4, title: 'The Temptation to Copy',
          sceneText: `Deadlines piled up across three episodes and a friend leaked an old unreleased Nigerian & Brazilian telenovela bible onto my laptop.`,
          choices: [
            { id: 'original_sweat', label: 'Delete it & write 100% original Mzansi pain from home', outcomeText: 'Brutal all-nighter, yet my voice sounded undeniably authentic.', tone: 'milestone', meterDeltas: { writingSkill: 10, respect: 10, burnout: 10 }, smartsDelta: 3 },
            { id: 'borrow_beats', label: 'Borrow a subplot twist silently to save sleep', outcomeText: 'Finished fast, though anxiety gnawed whenever editors zoomed in.', tone: 'bad', meterDeltas: { respect: -5, burnout: -6 }, moneyDelta: 3000 },
          ],
        },
        {
          id: 'sw_a1_c5', act: 1, chapterNumber: 5, title: 'Promotion Door Opens',
          sceneText: `Ntate Khumalo checked my stack of scripts before going on leave: "Pick one lane to master before Act 2 hits — prime-time soapie, or original drama."`,
          choices: [
            { id: 'soapie_ace', label: 'Become the go-to cliffhanger killer for prime-time TV', outcomeText: 'Promoted off the runner desk onto the paid writer roster!', tone: 'good', meterDeltas: { writingSkill: 9, respect: 9, burnout: 5 }, moneyDelta: 5500 },
            { id: 'original_bible', label: 'Lock in nights writing my own original series bible', outcomeText: 'My original pitch deck started turning heads across Joburg!', tone: 'milestone', meterDeltas: { writingSkill: 11, respect: 7, burnout: 8 }, smartsDelta: 3 },
          ],
        },
      ],
      2: [
        {
          id: 'sw_a2_c1', act: 2, chapterNumber: 1, title: 'Ratings War: Generations, Scandal & Skeem Saam',
          sceneText: `Our show airs head-to-head at 8 PM against Skeem Saam, Scandal! and Generations: The Legacy! The channel wants #1 ratings on Friday night.`,
          choices: [
            { id: 'wedding_shootout', label: 'Write a secret-lover wedding explosion cliffhanger', outcomeText: '1.9 MILLION extra viewers tuned in! Twitter/X trended our hashtag #1 until Sunday!', tone: 'milestone', meterDeltas: { writingSkill: 10, respect: 14, burnout: 8 }, moneyDelta: 15000, happinessDelta: 10 },
            { id: 'emotional_trial', label: 'Craft an unforgettable courtroom confession monologue', outcomeText: 'Critics hailed the sharpest dialogue on South African TV all quarter.', tone: 'good', meterDeltas: { writingSkill: 12, respect: 11, burnout: 5 }, moneyDelta: 9500 },
          ],
        },
        {
          id: 'sw_a2_c2', act: 2, chapterNumber: 2, title: 'Viral Fan Protests Outside Studio',
          sceneText: `Fans marched outside the studio gates holding placards after I wrote a shock death! Drum Magazine and Daily Sun cameras arrived!`,
          choices: [
            { id: 'own_the_art', label: 'Face cameras calmly & tease karma catching the killer', outcomeText: 'Audience respect soared — even angry fans admitted they cannot miss Monday night!', tone: 'good', meterDeltas: { respect: 10, writingSkill: 6, burnout: 4 }, moneyDelta: 7000 },
            { id: 'panic_rewrite', label: 'Caved in & promise to bring the character back next week', outcomeText: 'Fans cheered briefly, though critics mocked the fake-out death.', tone: 'normal', meterDeltas: { respect: -4, burnout: 8 } },
          ],
        },
        {
          id: 'sw_a2_c3', act: 2, chapterNumber: 3, title: 'Zinhle Venter Claims My Outline',
          sceneText: `I caught Zinhle presenting MY exact Soweto heist outline to the Executive Producer with her name stamped on page 1!`,
          choices: [
            { id: 'time_stamped_proof', label: 'Present WGSA registration & timestamped Final Draft file calmly', outcomeText: 'Producer snapped at Zinhle and awarded ME Lead Story Credit + bonus!', tone: 'milestone', meterDeltas: { respect: 15, writingSkill: 6 }, moneyDelta: 14000, smartsDelta: 2 },
            { id: 'scream_room', label: 'Flip the conference table & curse her out loudly', outcomeText: 'Messy viral clip leaked! I kept credit, though HR warned me sharply.', tone: 'bad', meterDeltas: { respect: -8, burnout: 10 }, happinessDelta: -6 },
          ],
        },
        {
          id: 'sw_a2_c4', act: 2, chapterNumber: 4, title: 'Tyler Perry / Church & Family Drama Pressure',
          sceneText: `Viewers crave raw township family drama — secret wills, crooked pastors, and prodigal sons — while snobs demand cold art-house minimalism.`,
          choices: [
            { id: 'fuse_both', label: 'Write crowd-pleasing SA family secrets with razor-sharp humanity', outcomeText: 'Show hit #1 across both Soweto living rooms and Sandton critics!', tone: 'milestone', meterDeltas: { writingSkill: 12, respect: 12, burnout: 6 }, moneyDelta: 18000 },
            { id: 'pure_melodrama', label: 'Turn every scene up to 11 with slaps and twin villains', outcomeText: 'Meme heaven on TikTok! Massive commercial ratings.', tone: 'good', meterDeltas: { respect: 4, burnout: 4 }, moneyDelta: 12000 },
          ],
        },
        {
          id: 'sw_a2_c5', act: 2, chapterNumber: 5, title: 'Season Finale Triumph',
          sceneText: `Closing Act 2: Broadcasters are calling Thabo Shilombe daily asking what my NEXT original show is.`,
          choices: [
            { id: 'step_up_act3', label: 'Step forward as Showrunner candidate ready for Act 3', outcomeText: 'I walked out of Act 2 no longer a hired hand — the industry knew my pen!', tone: 'milestone', meterDeltas: { writingSkill: 10, respect: 12 }, moneyDelta: 12000 },
          ],
        },
      ],
      3: [
        {
          id: 'sw_a3_c1', act: 3, chapterNumber: 1, title: 'Show Cancelled Mid-Season!',
          sceneText: `Brutal shock: SABC / e.tv restructuring just froze budgets and cancelled our hit mid-season — plus producers tried to kill my best creator clause!`,
          choices: [
            { id: 'package_new', label: 'Pivot immediately: package my pilot bible to Showmax & Mzansi Magic', outcomeText: 'While others cried in corridors, I turned rejection into a hotter bidding war!', tone: 'milestone', meterDeltas: { respect: 12, writingSkill: 8, burnout: 8 }, moneyDelta: 16000 },
            { id: 'blast_socials', label: 'Insult the broadcaster live on X / Podcast and Chill', outcomeText: 'Fans loved the rant, yet two channels quietly blacklisted my name!', tone: 'bad', meterDeltas: { respect: -18, burnout: 10 }, happinessDelta: -8 },
          ],
        },
        {
          id: 'sw_a3_c2', act: 3, chapterNumber: 2, title: 'Netflix SA Global Contract Trap',
          sceneText: `Netflix South Africa dropped a glittering R450k deal on the table — BUT clause 14 strips my IP ownership and cuts local South African slang!`,
          choices: [
            { id: 'negotiate_ip', label: 'Send Shilombe back in to fight for co-ownership & authentic language', outcomeText: 'Tense 72-hour standoff — Netflix bowed and preserved my creator IP split!', tone: 'milestone', meterDeltas: { respect: 16, writingSkill: 8 }, moneyDelta: 35000, happinessDelta: 10 },
            { id: 'take_cash', label: 'Sign fast for upfront cash and surrender full creative control', outcomeText: 'Bank account swelled, yet watching their watered-down edits stung deeply.', tone: 'normal', meterDeltas: { respect: -4, burnout: 12 }, moneyDelta: 48000 },
          ],
        },
        {
          id: 'sw_a3_c3', act: 3, chapterNumber: 3, title: '3 AM Burnout & Plagiarism Audit',
          sceneText: `Exhausted from 18-hour rewrites, my eyes blur. One rogue freelance writer on my team just submitted a plagiarized episode right before print!`,
          choices: [
            { id: 'catch_rewrite', label: 'Pull an all-nighter catching the theft & rewriting cleanly myself', outcomeText: 'Saved the production from a R2M lawsuit — though Burnout hit hard!', tone: 'good', meterDeltas: { respect: 14, writingSkill: 8, burnout: 18 }, healthDelta: -8 },
            { id: 'ignore_deadline', label: 'Miss deadline / skip checks and rest in clinic', outcomeText: 'Production slipped and producers fumed, even though my body healed.', tone: 'bad', meterDeltas: { respect: -12, burnout: -20 }, healthDelta: 10 },
          ],
        },
        {
          id: 'sw_a3_c4', act: 3, chapterNumber: 4, title: 'Sell Twice Temptation',
          sceneText: `Two rival production houses accidentally bid for the SAME crime thriller script in the same week — R85k upfront if I stay quiet!`,
          choices: [
            { id: 'clean_ethics', label: 'Disclose cleanly & use competition to raise one legal option price', outcomeText: 'Legal triumph! Clean reputation drew NFVF & blue-chip financiers right to me!', tone: 'milestone', meterDeltas: { respect: 15, burnout: -4 }, moneyDelta: 25000 },
            { id: 'double_sell', label: 'Quietly pocket both deposits and hope nobody talks', outcomeText: 'Lawyers smelled blood within 10 days — huge scandal & fine!', tone: 'bad', meterDeltas: { respect: -24, burnout: 15 }, moneyDelta: -18000 },
          ],
        },
        {
          id: 'sw_a3_c5', act: 3, chapterNumber: 5, title: 'Gate of the Final Act',
          sceneText: `Ntate Khumalo retired and placed the golden fountain pen in my palm: "Either you launch your own studio now, or let the sharks chew you up in Act 4."`,
          choices: [
            { id: 'launch_vision', label: 'Prepare my own Production Company & Cinema Feature!', outcomeText: 'Everything is set for the final climb: Ster-Kinekor, Nu Metro & SAFTAs await!', tone: 'milestone', meterDeltas: { respect: 12, writingSkill: 10 }, moneyDelta: 15000 },
          ],
        },
      ],
      4: [
        {
          id: 'sw_a4_c1', act: 4, chapterNumber: 1, title: 'Ster-Kinekor & Nu Metro Premiere Week',
          sceneText: `My debut South African feature film just opened on 110 Ster-Kinekor and Nu Metro screens from Sandton to Durban and Cape Town!`,
          choices: [
            { id: 'township_tour', label: 'Host live Soweto & Durban cinema Q&As all opening weekend', outcomeText: 'Sold-out halls! Box office shattered local indie records!', tone: 'milestone', meterDeltas: { respect: 14, writingSkill: 6, burnout: 6 }, moneyDelta: 65000, happinessDelta: 12 },
            { id: 'safe_press', label: 'Keep interviews crisp from Johannesburg studios', outcomeText: 'Steady box office & glowing reviews across Sunday papers.', tone: 'good', meterDeltas: { respect: 8 }, moneyDelta: 35000 },
          ],
        },
        {
          id: 'sw_a4_c2', act: 4, chapterNumber: 2, title: 'Own Production Company Launch',
          sceneText: `Banks, NFVF, and Tshedza veterans stand outside my newly registered production house in Rosebank! Time to greenlight our first slate.`,
          choices: [
            { id: 'hire_young_writers', label: 'Build a fair writers room training young multilingual Mzansi talent', outcomeText: 'The industry called us the new gold standard of South African storytelling!', tone: 'milestone', meterDeltas: { respect: 16, writingSkill: 8, burnout: -6 }, moneyDelta: 55000 },
            { id: 'solo_control', label: 'Keep control tight and write every single episode solo', outcomeText: 'Pure vision, though crushing burnout threatened my sleep.', tone: 'normal', meterDeltas: { writingSkill: 10, burnout: 18 }, moneyDelta: 30000 },
          ],
        },
        {
          id: 'sw_a4_c3', act: 4, chapterNumber: 3, title: 'Festival & Awards Season Sweep',
          sceneText: `From SAFTAs Golden Horns at Midrand to DIFF, AMVCA, TIFF & Cannes whispers — our feature & flagship telenovela sweep nominations!`,
          choices: [
            { id: 'sweep_stage', label: 'Take the stage proudly for SA cinema & Netflix/Global slate', outcomeText: 'Multiple Golden Horns lifted! Global streamers knocked with 7-figure deals!', tone: 'milestone', meterDeltas: { respect: 18, writingSkill: 8 }, moneyDelta: 95000, happinessDelta: 15 },
            { id: 'sell_out_drama', label: 'Pick a messy tabloid fight & leak spoilers out of spite', outcomeText: 'Awards panel cooled fast — whispers of "washed up & toxic" lingered!', tone: 'bad', meterDeltas: { respect: -25, burnout: 12 }, happinessDelta: -10 },
          ],
        },
        {
          id: 'sw_a4_c4', act: 4, chapterNumber: 4, title: 'The Crown or Writing Cheap Adverts',
          sceneText: `This is the final chapter of #52 TV Scriptwriter. Will I stand as an immortal South African Production Company Boss & Oscar-level Legend, or burn out into obscurity?`,
          choices: [
            { id: 'crown_legend', label: '👑 Claim the Crown — Own Production Studio, Hit Series & Cinema Legacy!', outcomeText: 'From junior storyliner to Mzansi Showrunner Royalty — my stories define a generation!', tone: 'milestone', meterDeltas: { respect: 20, writingSkill: 10 }, moneyDelta: 120000, happinessDelta: 20, endsWith: 'crown' },
            { id: 'crown_walk', label: '⚖️ Step back gracefully & mentor the next generation of writers', outcomeText: 'My production house thrives while I teach new voices across South Africa.', tone: 'good', meterDeltas: { respect: 12, burnout: -20 }, moneyDelta: 45000, endsWith: 'crown' },
            { id: 'fall_adverts', label: '💥 Burn bridges, quit angrily & end up writing cheap 15s adverts', outcomeText: 'Blacklisted from prime-time rooms, I sat alone writing supermarket radio jingles.', tone: 'bad', meterDeltas: { respect: -35, burnout: 20 }, endsWith: 'fall' },
          ],
        },
      ],
    },
  },
  {
    n: 53, id: 'sl_053_record_label_boss', name: 'Record Label Boss', emoji: '💼', slot: 'MAIN', lifestyle: 'LIFESTYLE: LABEL EMPIRE',
    tKind: 'fame_music', minAge: 22, hint: 'Sign hungry talent & dominate music charts', minMoney: 15000,
    hook: 'signing raw township prodigies', stakes: 'artists leaking contracts on Twitter', climax: 'five songs in the Top 10',
    mentor: ['Bra Godfrey', 'Industry Mogul', 'Male'], rival: ['Tumi Rebel', 'Mutinous Star', 'Female'], ally: ['Adv. Patel', 'Entertainment Lawyer', 'Male'],
  },
  {
    n: 54, id: 'sl_054_child_star', name: 'Child Star Grown Up', emoji: '🌟', slot: 'MAIN', lifestyle: 'LIFESTYLE: FORMER KID STAR',
    tKind: 'fame_acting', minAge: 12, maxAge: 28, hint: 'Grow up under cameras & family expectations',
    hook: 'recognised everywhere since primary school', stakes: 'parents controlling the trust fund', climax: 'reclaiming my adult voice',
    mentor: ['Sis Nomsa', 'Set Tutor', 'Female'], rival: ['Uncle Greedy', 'Trust Manager', 'Male'], ally: ['Kamo', 'Normal Best Friend', 'Female'],
  },
  {
    n: 55, id: 'sl_055_paparazzi_war', name: 'Paparazzi War', emoji: '📷', slot: 'SIDE', lifestyle: 'LIFESTYLE: FLASHBULB HEAT',
    tKind: 'fame_social', minAge: 18, hint: 'Public fame attracts relentless camera traps', minFame: 15,
    hook: 'camouflaged photographers at clinics & clubs', stakes: 'privacy invasions hurting family', climax: 'court interdict vs viral clapback',
    mentor: ['Adv. Dube', 'Media Lawyer', 'Female'], rival: ['Flash Benny', 'Tabloid Snapper', 'Male'], ally: ['Tebza Guard', 'Bodyguard', 'Male'],
  },
  {
    n: 56, id: 'sl_056_cancelled_star', name: 'Cancelled & Uncancellable', emoji: '🚫', slot: 'MAIN', lifestyle: 'LIFESTYLE: CANCEL STORM',
    tKind: 'fame_social', minAge: 18, hint: 'Survive viral backlash & rebuild public love',
    hook: 'a 4 AM tweet blowing up nationwide', stakes: 'sponsors dropping like flies', climax: 'turning hate into sold-out support',
    mentor: ['Dr. Mkhize PR', 'Spin Doctor', 'Male'], rival: ['Twitter Mob Lead', 'Cancel Campaigner', 'Female'], ally: ['True Fan Tshepo', 'Day-One Supporter', 'Male'],
  },
  {
    n: 57, id: 'sl_057_comeback_tour', name: 'Comeback Tour', emoji: '🎤', slot: 'MAIN', lifestyle: 'LIFESTYLE: SECOND WIND',
    tKind: 'fame_music', minAge: 24, hint: 'Prove critics wrong after years off stage',
    hook: 'dusting off the mic for small venues first', stakes: 'voice strain & sceptical fans', climax: 'Cape Town Stadium sold-out encore',
    mentor: ['Coach Zola', 'Vocal Coach', 'Female'], rival: ['Young arrogant DJ', 'New School Rival', 'Male'], ally: ['Bandleader Sam', 'Loyal Drummer', 'Male'],
  },
  {
    n: 58, id: 'sl_058_film_director', name: 'Film Director', emoji: '🎥', slot: 'MAIN', lifestyle: 'LIFESTYLE: AUTEUR SET',
    tKind: 'fame_acting', minAge: 21, hint: 'Visionary storytelling & high smarts (55+)', minSmarts: 55,
    hook: 'shooting indie grit on borrowed gear', stakes: 'budget running dry mid-shoot', climax: 'Cannes & Durban Film Fest standing ovation',
    mentor: ['Ntate Molefe', 'Master Filmmaker', 'Male'], rival: ['Network Suit Greg', 'Censor Exec', 'Male'], ally: ['Zinhle DP', 'Cinematographer', 'Female'],
    jobs: ['film_director'],
  },
  {
    n: 59, id: 'sl_059_dance_crew', name: 'Dance Crew Star', emoji: '🕺', slot: 'SIDE', lifestyle: 'LIFESTYLE: PANTSULA CREW',
    tKind: 'fame_social', minAge: 13, hint: 'Street dance battles & viral choreography',
    hook: 'taxi rank pantsula & amapiano footwork', stakes: 'crew splitting before nationals', climax: 'international dance battle trophy',
    mentor: ['Bra Zee', 'Pantsula Legend', 'Male'], rival: ['Razor Crew', 'Rival Choreographers', 'Male'], ally: ['Lindi', 'Lead Dancer', 'Female'],
  },
  {
    n: 60, id: 'sl_060_global_breakout', name: 'International Breakout', emoji: '🌍', slot: 'MAIN', lifestyle: 'LIFESTYLE: GLOBAL STAGE',
    tKind: 'fame_music', minAge: 20, hint: 'Take Mzansi culture onto world stages', minFame: 25,
    hook: 'Grammy & London O2 invitations', stakes: 'homesickness & greedy overseas managers', climax: 'world tour homecoming concert',
    mentor: ['Black Coffee-Type', 'Global Icon', 'Male'], rival: ['Marcus Vance', 'Overseas Shark', 'Male'], ally: ['Thandi Manager', 'SA Tour Lead', 'Female'],
  },
];

// 61-85: POWER / POLITICS
const POLITICS_ROWS: CompactRow[] = [
  {
    n: 61, id: 'sl_061_ward_councillor', name: 'Ward Councillor', emoji: '🏘️', slot: 'MAIN', lifestyle: 'LIFESTYLE: WARD POLITICS',
    tKind: 'politics_civic', minAge: 20, hint: 'Help neighbours, solve civic crises & speak up',
    hook: 'pothole protests & water trucks', stakes: 'angry community halls & budget cuts', climax: 'winning re-election by landslide',
    mentor: ['Ma Dlamini', 'Veteran Activist', 'Female'], rival: ['Mr. Nkuna', 'Rival Candidate', 'Male'], ally: ['Sipho Street', 'Community Marshal', 'Male'],
    jobs: ['ward_councillor'],
  },
  {
    n: 62, id: 'sl_062_mayor', name: 'Executive Mayor', emoji: '🏙️', slot: 'MAIN', lifestyle: 'LIFESTYLE: CITY HALL',
    tKind: 'politics_power', minAge: 24, hint: 'Civic leadership & metro ambition (Smarts 55+)', minSmarts: 55,
    hook: 'metro coalition negotiations', stakes: 'no-confidence motions & grid blackouts', climax: 'the State of the City budget vote',
    mentor: ['Elder Khanyi', 'Coalition Broker', 'Female'], rival: ['Speaker Motsepe', 'Council Saboteur', 'Male'], ally: ['Chief Engineer Piet', 'Grid Lead', 'Male'],
    jobs: ['executive_mayor', 'municipal_speaker'],
  },
  {
    n: 63, id: 'sl_063_premier', name: 'Provincial Premier', emoji: '🏛️', slot: 'MAIN', lifestyle: 'LIFESTYLE: PROVINCIAL SEAT',
    tKind: 'politics_power', minAge: 26, hint: 'High political profile & smarts (60+)', minSmarts: 60,
    hook: 'provincial cabinet reshuffles', stakes: 'leaked tender files', climax: 'the provincial conference vote',
    mentor: ['Ntate Gumede', 'Province Elder', 'Male'], rival: ['MEC Nkomo', 'Ambitious Deputy', 'Male'], ally: ['Dir. Sindi', 'Chief of Staff', 'Female'],
    jobs: ['mec_provincial'],
  },
  {
    n: 64, id: 'sl_064_president', name: 'President of the Republic', emoji: '🇿🇦', slot: 'MAIN', lifestyle: 'LIFESTYLE: PRESIDENT',
    tKind: 'politics_power', minAge: 30, hint: 'Command national politics (Smarts 68+)', minSmarts: 68,
    hook: 'Union Buildings midnight briefings', stakes: 'cabinet betrayals & national protests', climax: 'the historic State of the Nation address',
    mentor: ['Elder Madiba-Spirit', 'Statesperson', 'Male'], rival: ['Opposition Leader V', 'Parliamentary Hawk', 'Female'], ally: ['Gen. Sithole', 'Security Chief', 'Male'],
    jobs: ['president_republic', 'cabinet_minister'],
  },
  {
    n: 65, id: 'sl_065_dictator', name: 'Strongman / Dictator', emoji: '🎖️', slot: 'MAIN', lifestyle: 'LIFESTYLE: IRON RULE',
    tKind: 'politics_power', minAge: 28, hint: 'Ruthless ambition combining power & street fear', minCred: 40,
    hook: 'silencing critics & rewriting rules', stakes: 'palace coups & street uprisings', climax: 'the midnight palace siege',
    mentor: ['Gen. K', 'Hardline General', 'Male'], rival: ['Commander Z', 'Rebel Officer', 'Male'], ally: ['Col. Mabuza', 'Loyal Guard', 'Male'],
    prisonRisk: true,
  },
  {
    n: 66, id: 'sl_066_corrupt_politician', name: 'Corrupt Politician', emoji: '💸', slot: 'MAIN', lifestyle: 'LIFESTYLE: BROWN ENVELOPES',
    tKind: 'politics_power', minAge: 22, hint: 'Mix civic power with shady cash deals',
    hook: 'midnight tender kickbacks', stakes: 'whistleblowers & Hawks raids', climax: 'the commission of inquiry testimony',
    mentor: ['Mr. Fixit', 'Lobbyist', 'Male'], rival: ['Judge Zondo-Style', 'Commission Chair', 'Male'], ally: ['Bongani Cash', 'Bagman', 'Male'],
    prisonRisk: true,
  },
  {
    n: 67, id: 'sl_067_tenderpreneur', name: 'Tenderpreneur', emoji: '🏗️', slot: 'MAIN', lifestyle: 'LIFESTYLE: STATE TENDERS',
    tKind: 'politics_civic', minAge: 21, hint: 'Chase politically connected supply contracts',
    hook: 'R10M blanket & borehole contracts', stakes: 'unfinished sites & investigative journalists', climax: 'the treasury blacklist battle',
    mentor: ['Auntie Tenders', 'Procurement Insider', 'Female'], rival: ['AmaBhungane-Style', 'Investigative Journo', 'Female'], ally: ['Tebza Civil', 'Subcontractor', 'Male'],
    prisonRisk: true,
  },
  {
    n: 68, id: 'sl_068_union_boss', name: 'Union Boss', emoji: '✊', slot: 'MAIN', lifestyle: 'LIFESTYLE: WORKERS POWER',
    tKind: 'politics_civic', minAge: 21, hint: 'Stand up to bosses & lead worker solidarity',
    hook: 'mega-factory picket lines', stakes: 'lockouts & billionaire threats', climax: 'the national minimum wage showdown',
    mentor: ['Comrade Joe', 'Mine Union Veteran', 'Male'], rival: ['CEO Van Dijk', 'Hardline Boss', 'Male'], ally: ['Mama Nomsa', 'Shop Steward', 'Female'],
  },
  {
    n: 69, id: 'sl_069_king_chief', name: 'Traditional King / Chief', emoji: '🦁', slot: 'MAIN', lifestyle: 'LIFESTYLE: ROYAL KRAAL',
    tKind: 'politics_civic', minAge: 22, hint: 'Honour heritage, elders & community dispute resolution',
    hook: 'royal kraal inheritance & land talks', stakes: 'rival uncles contesting the spear', climax: 'the coronation ceremony',
    mentor: ['Induna Mthembu', 'Royal Advisor', 'Male'], rival: ['Prince Duma', 'Half-Brother Claimant', 'Male'], ally: ['Queen Mother', 'Kraal Pillar', 'Female'],
  },
  {
    n: 70, id: 'sl_070_revolutionary', name: 'Revolutionary', emoji: '🔥', slot: 'MAIN', lifestyle: 'LIFESTYLE: REVOLUTION',
    tKind: 'politics_civic', minAge: 18, hint: 'Challenge broken systems fearlessly',
    hook: 'mass campus & township marches', stakes: 'tear gas & detention vans', climax: 'the parliament gates standoff',
    mentor: ['Comrade Biko-Spirit', 'Student Leader', 'Male'], rival: ['Minister Bruton', 'State Enforcer', 'Male'], ally: ['Zanele Fire', 'Co-Organizer', 'Female'],
    prisonRisk: true,
  },
  {
    n: 71, id: 'sl_071_exiled_leader', name: 'Exiled Leader', emoji: '✈️', slot: 'MAIN', lifestyle: 'LIFESTYLE: EXILE RETURN',
    tKind: 'politics_power', minAge: 25, hint: 'Fight political battles from across borders',
    hook: 'encrypted broadcasts from London & Gaborone', stakes: 'passport revocation & agents abroad', climax: 'touching down at OR Tambo to roaring crowds',
    mentor: ['Elder Tambo-Style', 'Exile Strategist', 'Male'], rival: ['Envoy Radebe', 'Regime Agent', 'Male'], ally: ['Miriam', 'Diaspora Organizer', 'Female'],
  },
  {
    n: 72, id: 'sl_072_opposition_firebrand', name: 'Opposition Firebrand', emoji: '📣', slot: 'MAIN', lifestyle: 'LIFESTYLE: POINT OF ORDER',
    tKind: 'politics_civic', minAge: 21, hint: 'Interrupt comfort & grill ministers in public',
    hook: 'viral red-beret speeches', stakes: 'bouncers dragging you from chambers', climax: 'the live impeachment vote',
    mentor: ['CIC Thabo', 'Party Firebrand', 'Male'], rival: ['Speaker Motsepe', 'Parliament Chair', 'Male'], ally: ['Lindiwe Whip', 'Floor Tactician', 'Female'],
  },
  {
    n: 73, id: 'sl_073_parliament_whip', name: 'Parliament Chief Whip', emoji: '⚖️', slot: 'MAIN', lifestyle: 'LIFESTYLE: HOUSE WHIP',
    tKind: 'politics_power', minAge: 25, hint: 'Keep chaotic MPs in line (Smarts 60+)', minSmarts: 60,
    hook: 'late-night committee trade-offs', stakes: 'rebel MPs threatening to cross the floor', climax: 'passing the make-or-break budget bill',
    mentor: ['Madam Speaker', 'House Elder', 'Female'], rival: ['Rebel MP Vusi', 'Rogue Backbencher', 'Male'], ally: ['Clerk Ndlovu', 'Rules Specialist', 'Male'],
  },
  {
    n: 74, id: 'sl_074_cabinet_minister', name: 'Cabinet Minister', emoji: '💼', slot: 'MAIN', lifestyle: 'LIFESTYLE: MINISTERIAL DESK',
    tKind: 'politics_power', minAge: 27, hint: 'Run energy, police or health portfolios', minSmarts: 62,
    hook: 'blue-light convoys & crisis pressers', stakes: 'grid collapse & hostile headlines', climax: 'surviving the midnight cabinet reshuffle',
    mentor: ['Pres. Mokoena', 'Head of State', 'Male'], rival: ['Minister Blade', 'Cabinet Rival', 'Male'], ally: ['DG Khumalo', 'Director-General', 'Female'],
    jobs: ['cabinet_minister'],
  },
  {
    n: 75, id: 'sl_075_activist_leader', name: 'Grassroots Activist', emoji: '🪧', slot: 'SIDE', lifestyle: 'LIFESTYLE: COMMUNITY VOICE',
    tKind: 'politics_civic', minAge: 16, hint: 'Defend clinics, schools & neighbours cleanly',
    hook: 'clinic medicine petitions & solar drives', stakes: 'intimidation from local cartels', climax: 'winning full clinic funding in court',
    mentor: ['Mama Ruth', 'Legal Clinic Hero', 'Female'], rival: ['Mr. Greedy', 'Slumlord', 'Male'], ally: ['Thando', 'Law Student Volunteer', 'Female'],
  },
  {
    n: 76, id: 'sl_076_whistleblower', name: 'State Whistleblower', emoji: '📁', slot: 'MAIN', lifestyle: 'LIFESTYLE: TRUTH LEAKER',
    tKind: 'politics_civic', minAge: 22, hint: 'Expose stolen billions & survive the target', minSmarts: 55,
    hook: 'USB drives packed with bank statements', stakes: 'tailing sedans & frozen salary', climax: 'testifying live to save the country',
    mentor: ['Editor Makhanya', 'Press Protector', 'Male'], rival: ['Don Bigote', 'Syndicate Politician', 'Male'], ally: ['Sgt. Bheki', 'Safe House Guard', 'Male'],
  },
  {
    n: 77, id: 'sl_077_kingmaker', name: 'Backroom Kingmaker', emoji: '♟️', slot: 'MAIN', lifestyle: 'LIFESTYLE: SHADOW BROKER',
    tKind: 'politics_power', minAge: 26, hint: 'Decide who wins without standing on stage', minSmarts: 64,
    hook: 'hotel suite kingmaking deals', stakes: 'ungrateful winners turning on you', climax: 'installing the next leader at 3 AM',
    mentor: ['Bra G', 'Old Strategist', 'Male'], rival: ['Elena V', 'Competing Strategist', 'Female'], ally: ['Kobus', 'Pollster', 'Male'],
  },
  {
    n: 78, id: 'sl_078_election_scandal', name: 'Election Rig Scandal', emoji: '🗳️', slot: 'SIDE', lifestyle: 'LIFESTYLE: BALLOT STORM',
    tKind: 'politics_power', minAge: 21, hint: 'Caught in fierce recount & ballot chaos',
    hook: 'missing ballot boxes at midnight', stakes: 'court annulment & angry voters', climax: 'the Constitutional Court ruling',
    mentor: ['Adv. Mlambo', 'Election Counsel', 'Male'], rival: ['Candidate X', 'Rigging Accuser', 'Male'], ally: ['Naledi', 'IEC Observer', 'Female'],
    prisonRisk: true,
  },
  {
    n: 79, id: 'sl_079_protest_leader', name: 'Fees & Service Protest Lead', emoji: '📢', slot: 'SIDE', lifestyle: 'LIFESTYLE: STREET MARCH',
    tKind: 'politics_civic', minAge: 17, hint: 'Lead student or community marches',
    hook: 'shutting down the main highway peacefully', stakes: 'opportunists looting & police stun grenades', climax: 'signing the historic fee relief deal',
    mentor: ['Comrade Tshepo', 'SRC Alumni', 'Male'], rival: ['Dean Van Rensburg', 'Strict Rector', 'Male'], ally: ['Palesa', 'First Aid Medic', 'Female'],
  },
  {
    n: 80, id: 'sl_080_coup_target', name: 'Palace Coup Target', emoji: '🛡️', slot: 'MAIN', lifestyle: 'LIFESTYLE: UNDER SIEGE',
    tKind: 'politics_power', minAge: 28, hint: 'High office under ruthless internal plot',
    hook: 'guards whispering & jammed phones', stakes: 'not knowing which bodyguard is loyal', climax: 'retaking the broadcast studio by dawn',
    mentor: ['Gen. Dlamini', 'Old Guard Loyalist', 'Male'], rival: ['Deputy Mkhize', 'Coup Plotter', 'Male'], ally: ['Capt. Noma', 'Aide-de-Camp', 'Female'],
  },
  {
    n: 81, id: 'sl_081_diplomat_envoy', name: 'Diplomat Envoy', emoji: '🌐', slot: 'MAIN', lifestyle: 'LIFESTYLE: EMBASSY CIRCUIT',
    tKind: 'politics_power', minAge: 24, hint: 'International diplomacy & high smarts (65+)', minSmarts: 65,
    hook: 'embassy galas & secret trade treaties', stakes: 'spy honeytraps & host-country tension', climax: 'saving a hostage deal in Geneva',
    mentor: ['Amb. Sisulu', 'Career Diplomat', 'Female'], rival: ['Attaché Volkov', 'Foreign Intel Officer', 'Male'], ally: ['Tebogo', 'Embassy Attaché', 'Male'],
  },
  {
    n: 82, id: 'sl_082_municipal_fixer', name: 'Municipal Fixer', emoji: '🔌', slot: 'SIDE', lifestyle: 'LIFESTYLE: BACKROOM FIXER',
    tKind: 'politics_civic', minAge: 21, hint: 'Move council paperwork & keep lights on',
    hook: 'midnight transformer crews & permits', stakes: 'political interference', climax: 'saving the district hospital grid',
    mentor: ['Oom Johan', 'Grid Foreman', 'Male'], rival: ['Councillor Slack', 'Lazy Official', 'Male'], ally: ['Buhle', 'Clerk', 'Female'],
  },
  {
    n: 83, id: 'sl_083_youth_league_boss', name: 'Youth League Boss', emoji: '🧢', slot: 'MAIN', lifestyle: 'LIFESTYLE: YOUTH WING',
    tKind: 'politics_civic', minAge: 18, maxAge: 35, hint: 'Young loud political ambition (Age 18–35)',
    hook: 'packed campus rallies & bold manifestos', stakes: 'elder politicians trying to silence you', climax: 'taking over the national youth podium',
    mentor: ['Comrade Malema-Era', 'Youth Firebrand', 'Male'], rival: ['Elder Ndlovu', 'NEC Gatekeeper', 'Male'], ally: ['Neo', 'Secretary General', 'Male'],
  },
  {
    n: 84, id: 'sl_084_traditional_regent', name: 'Traditional Regent', emoji: '🏺', slot: 'MAIN', lifestyle: 'LIFESTYLE: ANCESTRAL SEAT',
    tKind: 'politics_civic', minAge: 25, hint: 'Balance custom law & modern government',
    hook: 'mining royalty deals for rural villages', stakes: 'corporations bribing council elders', climax: 'the royal imbizos verdict',
    mentor: ['Gogo Makhosi', 'Elder Matriarch', 'Female'], rival: ['Mining Exec Vance', 'Land Grabber', 'Male'], ally: ['Chief Junior', 'Young Heir', 'Male'],
  },
  {
    n: 85, id: 'sl_085_state_capture_witness', name: 'Inquiry Star Witness', emoji: '⚖️', slot: 'SIDE', lifestyle: 'LIFESTYLE: LIVE TESTIMONY',
    tKind: 'politics_power', minAge: 23, hint: 'Sit under hot lights before the nation',
    hook: 'live TV cross-examination', stakes: 'powerful bosses threatening your family', climax: 'handing over the final damning ledger',
    mentor: ['Evidence Leader Adv. Pretorius', 'State Counsel', 'Male'], rival: ['Tycoon Gupta-Style', 'Shadow Financier', 'Male'], ally: ['Bodyguard Bheki', 'Close Protection', 'Male'],
  },
];

// 86-100: FAITH / SPIRITUAL (Part 1)
const FAITH_PART1_ROWS: CompactRow[] = [
  {
    n: 86, id: 'sl_086_pastor', name: 'Pastor', emoji: '⛪', slot: 'MAIN', lifestyle: 'LIFESTYLE: PASTOR CALLING',
    tKind: 'faith_church', minAge: 19, hint: 'Attend church regularly & serve the congregation', minChurch: 3,
    hook: 'Sunday tent revivals & growing flock', stakes: 'deacons fighting over church money', climax: 'dedicating the 3,000-seat sanctuary',
    mentor: ['Bishop Mthembu', 'Senior Bishop', 'Male'], rival: ['Deaconess Martha', 'Gossiping Elder', 'Female'], ally: ['Choir Lead Thandi', 'Faithful Sister', 'Female'],
  },
  {
    n: 87, id: 'sl_087_prophet', name: 'Prophet', emoji: '🕊️', slot: 'MAIN', lifestyle: 'LIFESTYLE: PROPHETIC MINISTRY',
    tKind: 'faith_church', minAge: 20, hint: 'Deep spiritual devotion & bold visions', minChurch: 4,
    hook: 'all-night prayer mountains & prophecies', stakes: 'followers demanding instant miracles', climax: 'the stadium healing crusade',
    mentor: ['Prophetess Joyce', 'Seer Elder', 'Female'], rival: ['Pastor Skeptic', 'Rival Preacher', 'Male'], ally: ['Usher Mandla', 'Armour Bearer', 'Male'],
  },
  {
    n: 88, id: 'sl_088_sangoma', name: 'Sangoma (Thwasa)', emoji: '🌿', slot: 'MAIN', lifestyle: 'LIFESTYLE: ANCESTRAL CALLING',
    tKind: 'faith_ancestors', minAge: 16, hint: 'Visit sangoma, gather herbs & answer dreams',
    hook: 'prophetic dreams & river cleansing', stakes: 'family scepticism & fake muthi scammers', climax: 'the graduation ceremony (Ukuphothula)',
    mentor: ['Gogo Dlamini', 'Gobela Master', 'Female'], rival: ['Fake Inyanga', 'Jealous Rival', 'Male'], ally: ['Sbu', 'Drum Player', 'Male'],
  },
  {
    n: 89, id: 'sl_089_monk', name: 'Temple Monk', emoji: '🧘', slot: 'MAIN', lifestyle: 'LIFESTYLE: MONK VOWS',
    tKind: 'faith_monk', minAge: 16, hint: 'Give to homeless & help strangers peacefully', minHomeless: 3,
    hook: '04:00 temple chanting & alms walks', stakes: 'anger, romance & material temptation', climax: 'receiving Abbot blessing robes',
    mentor: ['Abbot Tenzin', 'Temple Master', 'Male'], rival: ['Temptation Inside', 'Street World Lure', 'Male'], ally: ['Brother Kabelo', 'Fellow Novice', 'Male'],
  },
  {
    n: 90, id: 'sl_090_nun', name: 'Convent Sister / Nun', emoji: '✝️', slot: 'MAIN', lifestyle: 'LIFESTYLE: CONVENT LIFE',
    tKind: 'faith_church', minAge: 18, hint: 'Devoted charity, prayer & vows', minChurch: 3,
    hook: 'mission clinic & orphanage care', stakes: 'a forbidden love test from the past', climax: 'taking lifelong silver vows',
    mentor: ['Mother Superior Agnes', 'Convent Elder', 'Female'], rival: ['Bishop Cold', 'Strict Auditor', 'Male'], ally: ['Sister Grace', 'Mission Nurse', 'Female'],
  },
  {
    n: 91, id: 'sl_091_church_mother', name: 'Church Mother', emoji: '👒', slot: 'FAMILY', lifestyle: 'LIFESTYLE: MOTHERS UNION',
    tKind: 'faith_church', minAge: 28, hint: 'Lead church women’s league & family prayer', minChurch: 3,
    hook: 'Thursday Manyano uniforms & tea tables', stakes: 'youth scandals & choir drama', climax: 'the provincial Manyano conference',
    mentor: ['Ma Mabena', 'Head Deaconess', 'Female'], rival: ['Sis Busi', 'Front-Pew Critic', 'Female'], ally: ['Ma Gumede', 'Prayer Partner', 'Female'],
  },
  {
    n: 92, id: 'sl_092_false_prophet', name: 'False Prophet', emoji: '🐍', slot: 'MAIN', lifestyle: 'LIFESTYLE: FAKE MIRACLES',
    tKind: 'faith_church', minAge: 20, hint: 'Mix church stages with hustle greed', minChurch: 2, minCrimes: 1,
    hook: 'staged crutches & "anointed" water bottles', stakes: 'TV expose crews inside the tent', climax: 'the live microphone exposure vs escape',
    mentor: ['Conman Apostle', 'Showman Mentor', 'Male'], rival: ['Devi-Style Journo', 'TV Investigator', 'Female'], ally: ['Paid Actor Joe', 'Fake Patient', 'Male'],
    prisonRisk: true,
  },
  {
    n: 93, id: 'sl_093_cult_leader', name: 'Cult Leader', emoji: '👁️', slot: 'MAIN', lifestyle: 'LIFESTYLE: ISOLATED COMPOUND',
    tKind: 'faith_church', minAge: 22, hint: 'Extreme charismatic sway & secrets', minChurch: 2, minCred: 35,
    hook: 'moving followers to a secret mountain farm', stakes: 'escaping members calling Hawks', climax: 'the compound police standoff',
    mentor: ['Elder Shadow', 'Inner Circle Enforcer', 'Male'], rival: ['Detective Moyo', 'Missing Persons Unit', 'Male'], ally: ['Devoted Lerato', 'Recruiter', 'Female'],
    prisonRisk: true,
  },
  {
    n: 94, id: 'sl_094_healer', name: 'Community Healer', emoji: '🫖', slot: 'MAIN', lifestyle: 'LIFESTYLE: HERBAL CLINIC',
    tKind: 'faith_ancestors', minAge: 18, hint: 'Heal neighbours with indigenous herbs & care',
    hook: 'ubuntu herbal remedies on cold mornings', stakes: 'big pharma copies & clinic shortages', climax: 'registering an accredited wellness centre',
    mentor: ['Dr. Khumalo', 'Ethnobotanist', 'Female'], rival: ['Quack Seller', 'Toxic Peddler', 'Male'], ally: ['Nurse Zanele', 'Clinic Ally', 'Female'],
  },
  {
    n: 95, id: 'sl_095_ancestor_called', name: 'Ancestral Calling Resist', emoji: '🪘', slot: 'FAMILY', lifestyle: 'LIFESTYLE: CALLING STRUGGLE',
    tKind: 'faith_ancestors', minAge: 14, hint: 'Strange dreams & family elders urging acceptance',
    hook: 'waking up with aching shoulders & visions', stakes: 'modern career clashing with sacred duty', climax: 'accepting or calming the ancestral gift',
    mentor: ['Gogo Ndlovu', 'Family Elder', 'Female'], rival: ['Corporate Boss', 'Sceptical Manager', 'Male'], ally: ['Cousin Sipho', 'Supportive Cousin', 'Male'],
  },
  {
    n: 96, id: 'sl_096_choir_director', name: 'Choir Director', emoji: '🎼', slot: 'SIDE', lifestyle: 'LIFESTYLE: SUNDAY HARMONY',
    tKind: 'faith_church', minAge: 16, hint: 'Lead church or school choir competitions', minChurch: 2,
    hook: '4-part harmony rehearsals until midnight', stakes: 'soloist divas threatening walkouts', climax: 'the national choir championship',
    mentor: ['Ma Sibiya', 'Choirmaster', 'Female'], rival: ['Diva Nomsa', 'Lead Soprano', 'Female'], ally: ['Thabo Piano', 'Organist', 'Male'],
  },
  {
    n: 97, id: 'sl_097_miracle_crusher', name: 'Truth Seeker / Debunker', emoji: '🔦', slot: 'SIDE', lifestyle: 'LIFESTYLE: TRUTH EXPOSER',
    tKind: 'faith_church', minAge: 19, hint: 'Expose fake healers & protect believers', minSmarts: 55,
    hook: 'hidden cameras in exploitative tents', stakes: 'death threats from shady apostles', climax: 'shutting down the biggest scam',
    mentor: ['Adv. Kgosi', 'Consumer Advocate', 'Male'], rival: ['Prophet Slick', 'Scam Pastor', 'Male'], ally: ['Palesa', 'Camera Operator', 'Female'],
  },
  {
    n: 98, id: 'sl_098_mountain_pilgrim', name: 'Moria / Mountain Pilgrim', emoji: '⛰️', slot: 'SIDE', lifestyle: 'LIFESTYLE: PILGRIMAGE WALK',
    tKind: 'faith_church', minAge: 14, hint: 'Walk sacred Easter journeys & pray for breakthrough', minChurch: 2,
    hook: 'overnight buses & hymn singing up the hill', stakes: 'lost faith after harsh loss', climax: 'Easter sunrise blessing on the mountaintop',
    mentor: ['Ntate Molepo', 'Pilgrim Leader', 'Male'], rival: ['Doubt Voice', 'Cynical Relative', 'Male'], ally: ['Gogo', 'Bus Seat Neighbour', 'Female'],
  },
  {
    n: 99, id: 'sl_099_church_split', name: 'Church Split War', emoji: '⚡', slot: 'MAIN', lifestyle: 'LIFESTYLE: PULPIT WAR',
    tKind: 'faith_church', minAge: 24, hint: 'Church politics erupt over succession', minChurch: 4,
    hook: 'two factions fighting over church keys & tithes', stakes: 'court interdicts on Sunday morning', climax: 'reconciling or planting a new ministry',
    mentor: ['Bishop Emeritus', 'Founder', 'Male'], rival: ['Pastor Junior', 'Splinter Rival', 'Male'], ally: ['Elder Sbu', 'Peacekeeper', 'Male'],
  },
  {
    n: 100, id: 'sl_100_street_preacher', name: 'Taxi Rank Preacher', emoji: '📣', slot: 'SIDE', lifestyle: 'LIFESTYLE: RANK PREACHER',
    tKind: 'faith_church', minAge: 17, hint: 'Preach hope at noisy morning taxi queues', minChurch: 2,
    hook: '5 AM microphone by Platform 4', stakes: 'hungover hecklers & cynical hustlers', climax: 'saving a runaway teen at the rank',
    mentor: ['Bro Isaac', 'Rank Evangelist', 'Male'], rival: ['Drunk Heckler', 'Corner Skeptic', 'Male'], ally: ['Mama Kota', 'Stall Owner', 'Female'],
  },
];

export const STORYLINES_CATALOG_PART_1: StorylineDef[] = [
  ...CRIME_ROWS.map((r) => expandPart1Row(r, 'Crime / Underworld', 'red', CRIME_METERS)),
  ...FAME_ROWS.map((r) => expandPart1Row(r, 'Fame / Entertainment', 'purple', FAME_METERS)),
  ...POLITICS_ROWS.map((r) => expandPart1Row(r, 'Power / Politics', 'blue', POLITICS_METERS)),
  ...FAITH_PART1_ROWS.map((r) => expandPart1Row(r, 'Faith / Spiritual', 'amber', FAITH_METERS)),
];
