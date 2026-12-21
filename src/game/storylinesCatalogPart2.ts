import { compileStorylineSeed, StorylineSeed } from './storylineBuilder';
import { StorylineDef, StorylineMeterDef, StorylineNpcBlueprint, StorylineSlot, StorylineTriggerKind } from './storylinesTypes';

interface CompactRow2 {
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
}

function makeNpc(tuple: [string, string, 'Male' | 'Female'], relation: string, personality: StorylineNpcBlueprint['personality'], line: string): StorylineNpcBlueprint {
  return { name: tuple[0], role: tuple[1], gender: tuple[2], relation, personality, line };
}

function expandPart2Row(
  r: CompactRow2,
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
    triggerIntro: `My choices unlocked #${r.n} ${r.name}. ${r.mentor[0]} stepped into my path, and my days will never look the same again.`,
    goalSummary: `Walk through all 4 Acts of ${r.name} and reach the Crown without breaking.`,
    meters: r.meters ?? defaultMeters,
    mentorNpc: makeNpc(r.mentor, 'Story Mentor', 'Strict', `"Stay sharp — ${r.name} breaks people who hesitate."`),
    rivalNpc: makeNpc(r.rival, 'Story Rival', 'Bold', `"Everyone knows I deserve this spot more than you."`),
    allyNpc: makeNpc(r.ally, 'Story Ally', 'Warm', `"Call me whenever trouble hits — we finish together."`),
    linkedJobIds: r.jobs,
    hookTopic: r.hook,
    stakesTopic: r.stakes,
    climaxTopic: r.climax,
    crownTitle: `Mzansi Legend: ${r.name}`,
    crownSummary: `I conquered #${r.n} ${r.name}, overcame ${r.rival[0]}, and claimed my Crown!`,
    fallTitle: `The Fall of ${r.name}`,
    fallSummary: `Everything in #${r.n} ${r.name} crashed down under ${r.rival[0]}'s pressure.`,
    leaveWarning: `Stepping out of ${r.name} leaves unfinished scores, whispers, and pride at the door.`,
    leaveResult: `I left #${r.n} ${r.name} behind, paying a heavy toll to regain my freedom.`,
    prisonRisk: r.prisonRisk,
  });
}

const FAITH_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'faith', label: 'Faith', initial: 58, tone: 'gold' },
  { key: 'congregation', label: 'Flock Trust', initial: 44, tone: 'good' },
  { key: 'temptation', label: 'Temptation', initial: 18, tone: 'danger' },
];

const SPORT_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'form', label: 'Match Form', initial: 46, tone: 'good' },
  { key: 'fame', label: 'Sports Fame', initial: 24, tone: 'gold' },
  { key: 'pressure', label: 'Media Pressure', initial: 22, tone: 'warn' },
];

const FAMILY_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'drama', label: 'Family Drama', initial: 54, tone: 'danger' },
  { key: 'love', label: 'Blood Bond', initial: 58, tone: 'good' },
  { key: 'secrets', label: 'Secrets', initial: 32, tone: 'warn' },
];

const BIZ_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'empire', label: 'Empire Power', initial: 34, tone: 'gold' },
  { key: 'cashflow', label: 'Cashflow', initial: 48, tone: 'good' },
  { key: 'risk', label: 'Audit Risk', initial: 20, tone: 'danger' },
];

const YOUTH_METERS: [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef] = [
  { key: 'grit', label: 'Mzansi Grit', initial: 45, tone: 'good' },
  { key: 'reputation', label: 'Hood Rep', initial: 30, tone: 'gold' },
  { key: 'trouble', label: 'Heat', initial: 24, tone: 'danger' },
];

// =========================================================
// 101–110: FAITH / SPIRITUAL (Part 2)
// =========================================================
const FAITH_PART2_ROWS: CompactRow2[] = [
  {
    n: 101, id: 'sl_101_bishop_rival', name: 'Bishop Rival War', emoji: '⛪', slot: 'MAIN', lifestyle: 'LIFESTYLE: SYNOD RIVALRY',
    tKind: 'faith_church', minAge: 28, hint: 'Senior pastor faces ambitious synod rival', minChurch: 5,
    hook: 'regional synod votes & big tent conferences', stakes: 'whispers splitting four sister churches', climax: 'the national bishop election Sunday',
    mentor: ['Archbishop Khosa', 'Synod Chair', 'Male'], rival: ['Bishop Vusi', 'Ambitious Rival', 'Male'], ally: ['Deaconess Beauty', 'Prayer Lead', 'Female'],
  },
  {
    n: 102, id: 'sl_102_spiritual_medium', name: 'Prophetic Dreamer', emoji: '🌙', slot: 'SIDE', lifestyle: 'LIFESTYLE: VISIONS & DREAMS',
    tKind: 'faith_ancestors', minAge: 16, hint: 'Vivid midnight dreams come true repeatedly',
    hook: 'writing midnight dreams in a worn school exercise book', stakes: 'neighbours banging on your gate at 3 AM', climax: 'predicting a family crisis just in time',
    mentor: ['Gogo Dlamini', 'Dream Elder', 'Female'], rival: ['Skeptic Cousin', 'Loud Doubter', 'Male'], ally: ['Tante Rose', 'Quiet Listener', 'Female'],
  },
  {
    n: 103, id: 'sl_103_youth_pastor', name: 'Youth Pastor', emoji: '🎸', slot: 'MAIN', lifestyle: 'LIFESTYLE: FRIDAY YOUTH NIGHT',
    tKind: 'faith_church', minAge: 18, hint: 'Keep township teens off corners through faith', minChurch: 2,
    hook: 'Friday night worship jams in the hall', stakes: 'local gang recruiters outside the church gate', climax: 'pulling twenty teens back from a gang war',
    mentor: ['Pastor Lunga', 'Lead Minister', 'Male'], rival: ['Bra Spike', 'Corner Recruiter', 'Male'], ally: ['Zoe', 'Youth Drummer', 'Female'],
  },
  {
    n: 104, id: 'sl_104_megachurch_builder', name: 'Megachurch Builder', emoji: '🏟️', slot: 'MAIN', lifestyle: 'LIFESTYLE: AUDITORIUM VISION',
    tKind: 'faith_church', minAge: 26, hint: 'Turn a shack church into a 5,000-seat dome', minChurch: 5, minMoney: 8000,
    hook: 'building fund pledges & live YouTube broadcasts', stakes: 'bank loans vs congregation murmurs', climax: 'opening night of the grand sanctuary',
    mentor: ['Pastor Grace', 'Founder', 'Female'], rival: ['Trustee Sol', 'Board Rebel', 'Male'], ally: ['Architect Lebo', 'Builder', 'Male'],
  },
  {
    n: 105, id: 'sl_105_confessor_priest', name: 'Keeper of Secrets', emoji: '🕯️', slot: 'SIDE', lifestyle: 'LIFESTYLE: SACRED TRUST',
    tKind: 'faith_church', minAge: 25, hint: 'Hold town confessions without breaking vows', minChurch: 4,
    hook: 'hearing a politician confess inside a quiet vestry', stakes: 'police detectives demanding names', climax: 'convincing the guilty soul to turn themselves in',
    mentor: ['Father Nkosi', 'Senior Priest', 'Male'], rival: ['Capt. Vorster', 'Investigator', 'Male'], ally: ['Sister Thuli', 'Parish Keeper', 'Female'],
  },
  {
    n: 106, id: 'sl_106_cleansing_ritualist', name: 'River Cleansing Guide', emoji: '🌊', slot: 'SIDE', lifestyle: 'LIFESTYLE: SACRED WATERS',
    tKind: 'faith_ancestors', minAge: 21, hint: 'Guide troubled souls to dawn river cleansings',
    hook: 'sunrise white-robe prayers by the Vaal', stakes: 'tabloid mockery & fake practitioners nearby', climax: 'healing a broken family curse at dawn',
    mentor: ['Mkhulu Shabangu', 'River Elder', 'Male'], rival: ['Blogger Tea', 'TikTok Mocker', 'Female'], ally: ['Nomsa', 'Choir Soprano', 'Female'],
  },
  {
    n: 107, id: 'sl_107_choir_scandal', name: 'Gospel Choir Scandal', emoji: '🎤', slot: 'SIDE', lifestyle: 'LIFESTYLE: FRONT-ROW DRAMA',
    tKind: 'faith_church', minAge: 17, hint: 'Navigate envy & secret romances inside the choir', minChurch: 2,
    hook: 'leaked WhatsApp voice notes before Easter service', stakes: 'choir members splitting into two rival mics', climax: 'live TV Easter duet showdown',
    mentor: ['Ma Khoza', 'Matron', 'Female'], rival: ['Precious', 'Envious Soloist', 'Female'], ally: ['Bongani', 'Keyboardist', 'Male'],
  },
  {
    n: 108, id: 'sl_108_quiet_intercessor', name: 'Midnight Prayer Warrior', emoji: '🙏', slot: 'FAMILY', lifestyle: 'LIFESTYLE: 3 AM INTERCESSION',
    tKind: 'faith_church', minAge: 15, hint: 'Carry an entire chaotic household in quiet prayer', minChurch: 2,
    hook: 'kneeling beside an empty stove at 3 AM', stakes: 'mockery from wild relatives until crises hit', climax: 'uniting the whole family at the altar',
    mentor: ['Gogo Esther', 'Prayer Matriarch', 'Female'], rival: ['Uncle Trouble', 'Cynical Relative', 'Male'], ally: ['Mama', 'Mother', 'Female'],
  },
  {
    n: 109, id: 'sl_109_healing_revival', name: 'Tent Revival Crusade', emoji: '⛺', slot: 'MAIN', lifestyle: 'LIFESTYLE: REVIVAL TOUR',
    tKind: 'faith_church', minAge: 23, hint: 'Take massive white tents across Mzansi provinces', minChurch: 4,
    hook: 'generators humming over muddy township grounds', stakes: 'storm winds & hostile rival evangelists', climax: '10,000 hands raised under rain in Limpopo',
    mentor: ['Evangelist Paul', 'Tour Chief', 'Male'], rival: ['Prophet Cash', 'Rival Promoter', 'Male'], ally: ['Soundman Tebo', 'Crew Boss', 'Male'],
  },
  {
    n: 110, id: 'sl_110_missionary_walk', name: 'Rural Clinic & Mission', emoji: '🌍', slot: 'MAIN', lifestyle: 'LIFESTYLE: BORDERLANDS MISSION',
    tKind: 'faith_church', minAge: 21, hint: 'Serve remote villages far from city comforts', minChurch: 3, minHomeless: 2,
    hook: 'dusty bakkie deliveries of food parcels & Bibles', stakes: 'malaria scares & flooded gravel bridges', climax: 'building a borehole & school in one village',
    mentor: ['Sister Agnes', 'Field Director', 'Female'], rival: ['Corrupt Official', 'Supply Hoarder', 'Male'], ally: ['Dr. Tshepo', 'Volunteer Doc', 'Male'],
  },
];

// =========================================================
// 111–130: SPORT (20 Storylines)
// =========================================================
const SPORT_ROWS: CompactRow2[] = [
  {
    n: 111, id: 'sl_111_street_diski', name: 'Street Diski Kid', emoji: '⚽', slot: 'SIDE', lifestyle: 'LIFESTYLE: KASIDISKI PRODIGY',
    tKind: 'sport_diski', minAge: 8, maxAge: 22, hint: 'Play dusty street diski & pull shibobos', minSoccer: 2,
    hook: '2-litre bottle goalposts & nutmegging older boys', stakes: 'torn school shoes vs strict Mama rules', climax: 'winning the township Easter tournament final',
    mentor: ['Coach Shoes', 'Kasi Legend', 'Male'], rival: ['Spinza', 'Rival Wing', 'Male'], ally: ['Kabelo', 'Goalkeeper Bro', 'Male'],
  },
  {
    n: 112, id: 'sl_112_psl_star', name: 'PSL Superstar', emoji: '🏟️', slot: 'MAIN', lifestyle: 'LIFESTYLE: PSL PREMIER STAR',
    tKind: 'sport_diski', minAge: 17, hint: 'Train hard & score goals to hit PSL stardom', minSoccer: 4, minTraining: 3,
    hook: 'Soweto Derby tunnel nerves & packed stands', stakes: 'tabloid nightlife traps & jealous benchwarmers', climax: 'last-minute bicycle kick at FNB Stadium',
    mentor: ['Coach Themba', 'Head Coach', 'Male'], rival: ['Strikers Mdu', 'Senior No. 9', 'Male'], ally: ['Captain Sbu', 'Skipper', 'Male'],
    jobs: ['soccer_player'],
  },
  {
    n: 113, id: 'sl_113_bafana_legend', name: 'National Team Captain', emoji: '🇿🇦', slot: 'MAIN', lifestyle: 'LIFESTYLE: NATIONAL CAPTAIN',
    tKind: 'sport_diski', minAge: 21, hint: 'Carry the green & gold armband across Africa', minSoccer: 6, minFame: 30,
    hook: 'AFCON camp pressure & national anthem chills', stakes: 'cruel social media critics & injury scares', climax: 'penalty shootout for the continental trophy',
    mentor: ['Coach Pitso-Style', 'Tactician', 'Male'], rival: ['Foreign Striker', 'Opposing Ace', 'Male'], ally: ['Keeper Ronwen-Style', 'Shot Stopper', 'Male'],
  },
  {
    n: 114, id: 'sl_114_player_manager', name: 'Player-Manager', emoji: '📋', slot: 'MAIN', lifestyle: 'LIFESTYLE: TOUCHLINE BOSS',
    tKind: 'sport_diski', minAge: 29, hint: 'Retire from boots straight into the dugout', minSoccer: 5, minTraining: 4,
    hook: 'drawing 4-3-3 formations at 2 AM before matchday', stakes: 'relegation pressure & moody dressing rooms', climax: 'lifting the Nedbank Cup as rookie gaffer',
    mentor: ['Bra Dan', 'Veteran Manager', 'Male'], rival: ['Director Vuyo', 'Impatient Owner', 'Male'], ally: ['Asst. Coach Rex', 'Scout', 'Male'],
  },
  {
    n: 115, id: 'sl_115_club_owner', name: 'Football Club Owner', emoji: '🏆', slot: 'MAIN', lifestyle: 'LIFESTYLE: CLUB CHAIRMAN',
    tKind: 'sport_diski', minAge: 26, hint: 'Buy & run a South African football club', minMoney: 40000,
    hook: 'signing transfer checks & fixing stadium budgets', stakes: 'agent commissions & relegation panic', climax: 'clinching league promotion or top-8 glory',
    mentor: ['Chairman Lucas', 'League Elder', 'Male'], rival: ['Rival Chairman', 'Poacher Owner', 'Male'], ally: ['Agent Karabo', 'Deal Maker', 'Female'],
  },
  {
    n: 116, id: 'sl_116_boxing_champ', name: 'Township Boxing Champ', emoji: '🥊', slot: 'MAIN', lifestyle: 'LIFESTYLE: HEAVYWEIGHT RING',
    tKind: 'sport_general', minAge: 16, hint: 'Train relentlessly in gyms & throw hands', minTraining: 4,
    hook: 'skipping rope in a humid Soweto boxing hall', stakes: 'crooked promoters stealing purse cuts', climax: '12-round title bout at Emperors Palace',
    mentor: ['Trainer Bra Pat', 'Cutman', 'Male'], rival: ['The Hammer', 'Undefeated Champ', 'Male'], ally: ['Sbu Corner', 'Sparring Mate', 'Male'],
  },
  {
    n: 117, id: 'sl_117_rugby_star', name: 'Springbok Hope', emoji: '🏉', slot: 'MAIN', lifestyle: 'LIFESTYLE: GREEN & GOLD SCRUM',
    tKind: 'sport_general', minAge: 17, hint: 'Push athletic limits in rugby tackles & gym', minTraining: 5,
    hook: 'bloodied jerseys & icy morning lineouts', stakes: 'concussion protocol & selection politics', climax: 'Cape Town Stadium test match victory',
    mentor: ['Coach Francois', 'Forwards Coach', 'Male'], rival: ['All-Black Enforcer', 'Test Rival', 'Male'], ally: ['Wing Cheslin-Style', 'Flyhalf', 'Male'],
    jobs: ['rugby_player'],
  },
  {
    n: 118, id: 'sl_118_fallen_athlete', name: 'Broke Ex-Athlete', emoji: '💔', slot: 'MAIN', lifestyle: 'LIFESTYLE: POST-FAME CRASH',
    tKind: 'sport_diski', minAge: 26, hint: 'Fame fades fast when money dries up', minFame: 20, maxMoney: 2500,
    hook: 'selling old medals quietly to pay rent', stakes: 'fake friends vanishing once clubs release you', climax: 'rebuilding dignity coaching kids for free',
    mentor: ['Coach Themba', 'Old Mentor', 'Male'], rival: ['Troll Pundit', 'TV Critic', 'Male'], ally: ['Auntie Busi', 'Real Friend', 'Female'],
  },
  {
    n: 119, id: 'sl_119_betting_athlete', name: 'Betting Slip Addict', emoji: '🎲', slot: 'SIDE', lifestyle: 'LIFESTYLE: ODDMAKER TRAP',
    tKind: 'sport_general', minAge: 18, hint: 'Sports obsession collides with reckless betting', minTraining: 2,
    hook: 'checking live odds on your phone at halftime', stakes: 'bookie threats & match-integrity traps', climax: 'deleting every betting app before arrest',
    mentor: ['Union Rep Sam', 'Players Union', 'Male'], rival: ['Shady Fixer', 'Syndicate Bettor', 'Male'], ally: ['Teammate Lindo', 'Concerned Mate', 'Male'],
    prisonRisk: true,
  },
  {
    n: 120, id: 'sl_120_track_sprinter', name: 'Olympic Sprinter', emoji: '⚡', slot: 'MAIN', lifestyle: 'LIFESTYLE: 100M LIGHTNING',
    tKind: 'sport_general', minAge: 15, hint: 'Chase world-class speed through daily workouts', minTraining: 5,
    hook: 'chasing 9.9s under blistering Pretoria sun', stakes: 'hamstring pulls & zero sponsor funding', climax: 'Olympic 100m final lane 4',
    mentor: ['Coach Wayde', 'Sprint Guru', 'Male'], rival: ['Jamaican Bullet', 'Track Rival', 'Male'], ally: ['Physio Kayla', 'Physio', 'Female'],
  },
  {
    n: 121, id: 'sl_121_cricket_protea', name: 'Protea Cricket Star', emoji: '🏏', slot: 'MAIN', lifestyle: 'LIFESTYLE: NEWLANDS CREASE',
    tKind: 'sport_general', minAge: 18, hint: 'High smarts + elite gym fitness unlock cricket fame', minTraining: 4, minSmarts: 55,
    hook: '145 km/h yorkers at Newlands', stakes: 'IPL contract distraction vs national pride', climax: 'chasing 320 on Day 5 at Wanderers',
    mentor: ['Coach Makhaya', 'Bowling Legend', 'Male'], rival: ['Aussie Pace', 'Sledger', 'Male'], ally: ['Wicketkeeper Dev', 'Teammate', 'Male'],
    jobs: ['cricket_pro'],
  },
  {
    n: 122, id: 'sl_122_netball_captain', name: 'Protea Court Captain', emoji: '🏀', slot: 'MAIN', lifestyle: 'LIFESTYLE: COURT LEADER',
    tKind: 'sport_general', minAge: 16, hint: 'Lead fiercely in courts & team sports', minTraining: 4,
    hook: 'sweat-drenched indoor arenas & sharp passes', stakes: 'underfunded federation stipends', climax: 'World Cup semi-final overtime buzzer',
    mentor: ['Coach Norma', 'Court Strategist', 'Female'], rival: ['Silver Fern GS', 'Rival Shooter', 'Female'], ally: ['Wing Attack Buhle', 'Co-Captain', 'Female'],
  },
  {
    n: 123, id: 'sl_123_comrades_runner', name: 'Comrades Ultra Legend', emoji: '🏅', slot: 'SIDE', lifestyle: 'LIFESTYLE: 89KM DOWN RUN',
    tKind: 'sport_general', minAge: 20, hint: 'Obsessed with endurance & sunrise training', minTraining: 4,
    hook: '4 AM runs up Polly Shortts hill in mist', stakes: 'bleeding blisters & 12-hour cutoff gun', climax: 'crossing Kingsmead turf before the final siren',
    mentor: ['Veteran Wally', 'Green Number', 'Male'], rival: ['Clock Pace', 'Cutoff Runner', 'Male'], ally: ['Sister Nomsa', 'Water Table', 'Female'],
  },
  {
    n: 124, id: 'sl_124_academy_prodigy', name: 'Europe Youth Academy', emoji: '✈️', slot: 'MAIN', lifestyle: 'LIFESTYLE: EUROPEAN TRIALS',
    tKind: 'sport_diski', minAge: 14, maxAge: 20, hint: 'Teen talent scouted far away from home', minSoccer: 3,
    hook: 'freezing snow training pitches in Amsterdam', stakes: 'homesickness & greedy overseas agents', climax: 'earning your first senior European debut',
    mentor: ['Scout Willem', 'Academy Chief', 'Male'], rival: ['Local Prospect', 'Academy Rival', 'Male'], ally: ['Mama on Video', 'Home Anchor', 'Female'],
  },
  {
    n: 125, id: 'sl_125_match_fixing', name: 'Dirty Match-Fixer Trap', emoji: '💼', slot: 'SIDE', lifestyle: 'LIFESTYLE: ENVELOPE UNDER DOOR',
    tKind: 'sport_diski', minAge: 19, hint: 'Tempted with cash to concede a fake penalty', minSoccer: 4,
    hook: 'a brown envelope slipped into your locker', stakes: 'syndicate blackmail vs lifetime football ban', climax: 'blowing the whistle or faking an own goal',
    mentor: ['Integrity Chief', 'League Officer', 'Male'], rival: ['Syndicate Boss', 'Fixer', 'Male'], ally: ['Teammate Tshepo', 'Midfielder', 'Male'],
    prisonRisk: true,
  },
  {
    n: 126, id: 'sl_126_injury_comeback', name: 'ACL Comeback Story', emoji: '🩹', slot: 'SIDE', lifestyle: 'LIFESTYLE: REHAB WARRIOR',
    tKind: 'sport_general', minAge: 17, hint: 'Refuse to quit after brutal physical setback', minTraining: 3,
    hook: 'watching matches on crutches from the tunnel', stakes: 'club wanting to cancel your contract', climax: 'stepping back onto the grass to thunderous applause',
    mentor: ['Dr. Govender', 'Sports Surgeon', 'Male'], rival: ['Replacement Kid', 'New Signing', 'Male'], ally: ['Physio Kayla', 'Rehab Angel', 'Female'],
  },
  {
    n: 127, id: 'sl_127_locker_rebel', name: 'Dressing Room Rebel', emoji: '🔥', slot: 'SIDE', lifestyle: 'LIFESTYLE: BENCH REVOLT',
    tKind: 'sport_diski', minAge: 18, hint: 'Talented hothead fighting coaches every week', minSoccer: 3, minCrimes: 1,
    hook: 'throwing water bottles after getting subbed off', stakes: 'transfer-listed before deadline day', climax: 'channeling rage into a hat-trick truce',
    mentor: ['Veteran Midfielder', 'Peacemaker', 'Male'], rival: ['Coach Strict', 'Hardliner', 'Male'], ally: ['Best Friend', 'Locker Ally', 'Male'],
  },
  {
    n: 128, id: 'sl_128_overseas_scout', name: 'Last-Chance Scout Trial', emoji: '⏱️', slot: 'SIDE', lifestyle: 'LIFESTYLE: 90-MINUTE AUDITION',
    tKind: 'sport_diski', minAge: 18, maxAge: 28, hint: 'One dusty showcase match decides your future', minSoccer: 2,
    hook: 'three European scouts sitting in folding chairs', stakes: 'cramping calves in the 82nd minute', climax: 'winning a signed plane ticket at the whistle',
    mentor: ['Agent Zee', 'Trial Fixer', 'Female'], rival: ['Tryout Striker', 'Ball Hog', 'Male'], ally: ['Midfield Maestro', 'Passer', 'Male'],
  },
  {
    n: 129, id: 'sl_129_derby_hero', name: 'Soweto Derby Hero', emoji: '🎺', slot: 'SIDE', lifestyle: 'LIFESTYLE: VUVUZELA THUNDER',
    tKind: 'sport_diski', minAge: 19, hint: 'Live for derby chaos and trophy nights', minSoccer: 4,
    hook: 'vuvuzelas shaking 90,000 seats', stakes: 'red-card provocation from old rivals', climax: '90+3 winner straight into the fans',
    mentor: ['Legend Doctor', 'Club Icon', 'Male'], rival: ['Derby Defender', 'Enforcer', 'Male'], ally: ['Superfan Braam', 'Stand Leader', 'Male'],
  },
  {
    n: 130, id: 'sl_130_hall_of_fame', name: 'Legend of the Pitch', emoji: '👑', slot: 'MAIN', lifestyle: 'LIFESTYLE: IMMORTAL LEGEND',
    tKind: 'sport_diski', minAge: 32, hint: 'Veteran icon chasing one last farewell trophy', minSoccer: 7, minFame: 40,
    hook: 'testimonial match rumors & statue talk', stakes: 'father time knocking on every sprint', climax: 'raising the final cup before hanging up boots',
    mentor: ['FIFA Envoy', 'Sport Icon', 'Male'], rival: ['Young Prodigy', 'Next King', 'Male'], ally: ['Your Child', 'Mascot Kid', 'Female'],
  },
];

// =========================================================
// 131–165: FAMILY / TYLER PERRY DRAMA (35 Storylines)
// =========================================================
const FAMILY_ROWS: CompactRow2[] = [
  {
    n: 131, id: 'sl_131_tyler_perry_family', name: 'Tyler Perry Family', emoji: '🍲', slot: 'FAMILY', lifestyle: 'LIFESTYLE: FAMILY DRAMA',
    tKind: 'family_drama', minAge: 14, hint: 'Wild Sunday dinners, secrets & explosive family love',
    hook: 'Sunday lunch turning into shouted family truths', stakes: 'old grudges tearing siblings apart', climax: 'forgiveness tear-fest on Gogo’s stoep',
    mentor: ['Gogo Ndlovu', 'Matriarch', 'Female'], rival: ['Auntie Thoko', 'Drama Queen', 'Female'], ally: ['Sister Naledi', 'Real One', 'Female'],
  },
  {
    n: 132, id: 'sl_132_secret_baby', name: 'Secret Baby Surprise', emoji: '👶', slot: 'FAMILY', lifestyle: 'LIFESTYLE: SURPRISE PARENT',
    tKind: 'family_drama', minAge: 18, hint: 'Someone knocks on your gate with a DNA surprise',
    hook: 'a toddler holding your exact jawline on the doorstep', stakes: 'partner fury & instant child maintenance', climax: 'stepping up as real parent in front of family',
    mentor: ['Mama', 'Grandmother', 'Female'], rival: ['Suspicious Ex', 'Accuser', 'Female'], ally: ['Best Mate', 'Confidant', 'Male'],
  },
  {
    n: 133, id: 'sl_133_baby_mama_drama', name: 'Baby Mama / Papa War', emoji: '📱', slot: 'FAMILY', lifestyle: 'LIFESTYLE: CUSTODY CHAOS',
    tKind: 'family_marriage', minAge: 19, hint: 'Co-parenting erupts into WhatsApp screenshots', reqKids: 1,
    hook: 'maintenance court summons & Facebook sub-posts', stakes: 'your child caught in grown-up crossfire', climax: 'mediation peace deal for the child’s sake',
    mentor: ['Mediator Adv. Zama', 'Family Lawyer', 'Female'], rival: ['Bitter Ex', 'Co-Parent', 'Female'], ally: ['Your Child', 'Little Heart', 'Male'],
  },
  {
    n: 134, id: 'sl_134_rich_family_secrets', name: 'Sandton Family Secrets', emoji: '🥂', slot: 'FAMILY', lifestyle: 'LIFESTYLE: MANSION SECRETS',
    tKind: 'family_wealth', minAge: 16, hint: 'Rich household hides dark skeleton keys', minMoney: 25000,
    hook: 'whispered phone calls behind electric gates', stakes: 'offshore trust fraud threatening the estate', climax: 'telling the truth at the charity gala',
    mentor: ['Grandfather', 'Patriarch', 'Male'], rival: ['Cousin Alistair', 'Trust Shark', 'Male'], ally: ['Butler Isaac', 'Witness', 'Male'],
  },
  {
    n: 135, id: 'sl_135_poor_family_struggle', name: 'Backroom Survivors', emoji: '🕯️', slot: 'FAMILY', lifestyle: 'LIFESTYLE: TOUGH HOUSEHOLD',
    tKind: 'family_struggle', minAge: 10, hint: 'Stretch every loaf of bread across one house', maxMoney: 1800,
    hook: 'sharing one candle & school jersey in winter', stakes: 'rent arrears & pride keeping you awake', climax: 'lifting the whole household out of poverty',
    mentor: ['Mama', 'Fighter Mother', 'Female'], rival: ['Mean Landlord', 'Rent Collector', 'Male'], ally: ['Little Brother', 'Hope Anchor', 'Male'],
  },
  {
    n: 136, id: 'sl_136_cheating_spouse', name: 'Cheating Partner War', emoji: '💔', slot: 'FAMILY', lifestyle: 'LIFESTYLE: BETRAYAL AT HOME',
    tKind: 'family_marriage', minAge: 19, hint: 'Suspicious second phone buzzes in the night', reqPartner: true,
    hook: 'lipstick on a collar & midnight Uber receipts', stakes: 'public heartbreak vs quiet revenge', climax: 'confrontation dinner with receipts on the table',
    mentor: ['Auntie Busi', 'Street-Smart Aunt', 'Female'], rival: ['Sneaky Side-Piece', 'Homewrecker', 'Female'], ally: ['Lawyer Thando', 'Divorce Ally', 'Female'],
  },
  {
    n: 137, id: 'sl_137_mother_in_law_war', name: 'Mother-in-Law Cold War', emoji: '🍵', slot: 'FAMILY', lifestyle: 'LIFESTYLE: IN-LAW BATTLE',
    tKind: 'family_marriage', minAge: 20, hint: 'Your spouse’s mother critiques your every pot', reqMarried: true,
    hook: 'unannounced Saturday visits & kitchen inspections', stakes: 'marriage cracking down the middle', climax: 'setting respectful iron boundaries together',
    mentor: ['Pastor Lunga', 'Marriage Elder', 'Male'], rival: ['Gogo-in-Law', 'Critical Elder', 'Female'], ally: ['Your Spouse', 'Caught Partner', 'Female'],
  },
  {
    n: 138, id: 'sl_138_inheritance_fight', name: 'Estate & Will War', emoji: '📜', slot: 'FAMILY', lifestyle: 'LIFESTYLE: PROBATE CHAOS',
    tKind: 'family_drama', minAge: 20, hint: 'Relatives fight over Gogo’s house deeds',
    hook: 'forged signatures & uncles arriving in hired suits', stakes: 'ancestral home nearly auctioned off', climax: 'reading the true witnessed will in court',
    mentor: ['Executor Moyo', 'Attorney', 'Male'], rival: ['Greedy Uncle Jabu', 'Deed Grabber', 'Male'], ally: ['Cousin Lerato', 'Truth Teller', 'Female'],
  },
  {
    n: 139, id: 'sl_139_lost_father', name: 'Long-Lost Father Returns', emoji: '🚪', slot: 'FAMILY', lifestyle: 'LIFESTYLE: ABSENT DAD RETURNS',
    tKind: 'family_drama', minAge: 16, hint: 'After years missing, Dad knocks now that you shine',
    hook: 'a stranger with your eyes standing by the gate', stakes: '20 years of anger vs need for closure', climax: 'deciding whether to shut the gate or forgive',
    mentor: ['Mama', 'Sole Provider', 'Female'], rival: ['Absent Father', 'Returning Dad', 'Male'], ally: ['Best Friend', 'Reality Check', 'Male'],
  },
  {
    n: 140, id: 'sl_140_twin_secret', name: 'Hidden Twin Truth', emoji: '🪞', slot: 'FAMILY', lifestyle: 'LIFESTYLE: DOUBLE MIRROR',
    tKind: 'family_drama', minAge: 16, hint: 'Hospital mix-up reveals a sibling living nearby',
    hook: 'seeing your exact face across a Pretoria mall', stakes: 'two mothers hiding a 20-year birth secret', climax: 'bringing both halves of the family together',
    mentor: ['Nurse Retired', 'Midwife Witness', 'Female'], rival: ['Secret Keeper', 'Panicked Elder', 'Male'], ally: ['Your Twin', 'Lost Half', 'Male'],
  },
  {
    n: 141, id: 'sl_141_church_family_drama', name: 'Church Family Explosion', emoji: '🕊️', slot: 'FAMILY', lifestyle: 'LIFESTYLE: FRONT-PEW GOSSIP',
    tKind: 'family_drama', minAge: 17, hint: 'Your household secrets become Sunday sermon gossip',
    hook: 'hushed whispers in purple church hats', stakes: 'hypocrisy vs defending your family name', climax: 'speaking raw truth right before benediction',
    mentor: ['Bishop Rose', 'Elder', 'Female'], rival: ['Deacon Gossip', 'Busybody', 'Female'], ally: ['Cousin Sipho', 'Seat Mate', 'Male'],
  },
  {
    n: 142, id: 'sl_142_madea_gogo', name: 'Gogo Rules This House', emoji: '👜', slot: 'FAMILY', lifestyle: 'LIFESTYLE: GOGO LAW',
    tKind: 'family_drama', minAge: 10, hint: 'No nonsense allowed under Gogo’s iron wooden spoon',
    hook: 'Gogo locking the gate at 6 PM sharp', stakes: 'wild cousins testing Gogo’s last nerve', climax: 'Gogo bailing everyone out in true comic style',
    mentor: ['Gogo Madea-Style', 'Iron Grandma', 'Female'], rival: ['Wild Cousin', 'Troublemaker', 'Male'], ally: ['Uncle Ben', 'Soft Heart', 'Male'],
  },
  {
    n: 143, id: 'sl_143_lobola_war', name: 'Lobola Negotiation War', emoji: '🐄', slot: 'FAMILY', lifestyle: 'LIFESTYLE: UNCLES AT THE TABLE',
    tKind: 'family_marriage', minAge: 20, hint: 'Malume & uncles demand outrageous cattle numbers', reqPartner: true,
    hook: 'suits, brown envelopes & heated Malume speeches', stakes: 'greedy uncles nearly ruining true love', climax: 'shaking hands with whiskey & ululating aunties',
    mentor: ['Malume Kabelo', 'Chief Negotiator', 'Male'], rival: ['Greedy Uncle', 'Price Raiser', 'Male'], ally: ['Fiancee', 'True Love', 'Female'],
  },
  {
    n: 144, id: 'sl_144_half_sibling', name: 'Outside Child Arrives', emoji: '🧳', slot: 'FAMILY', lifestyle: 'LIFESTYLE: NEW SIBLING AT GATE',
    tKind: 'family_drama', minAge: 14, hint: 'Papa’s secret other child moves into your yard',
    hook: 'one suitcase & a shocked silence in the lounge', stakes: 'splitting affection, rooms & family allowance', climax: 'choosing brotherhood over inherited bitterness',
    mentor: ['Papa', 'Conflicted Dad', 'Male'], rival: ['Bitter Relative', 'Instigator', 'Female'], ally: ['Half-Sibling', 'Newcomer', 'Male'],
  },
  {
    n: 145, id: 'sl_145_jealous_auntie', name: 'Jealous Auntie Plot', emoji: '🐍', slot: 'FAMILY', lifestyle: 'LIFESTYLE: SABOTAGE AT HOME',
    tKind: 'family_drama', minAge: 16, hint: 'A smiling relative secretly prays for your downfall',
    hook: 'fake praise at parties paired with poisoned rumours', stakes: 'job & marriage nearly destroyed by inside lies', climax: 'playing recorded proof at the family meeting',
    mentor: ['Gogo', 'Sharp Elder', 'Female'], rival: ['Auntie V', 'Two-Faced Aunt', 'Female'], ally: ['Sister Naledi', 'Watcher', 'Female'],
  },
  {
    n: 146, id: 'sl_146_whatsapp_war', name: 'Family WhatsApp Group War', emoji: '📲', slot: 'FAMILY', lifestyle: 'LIFESTYLE: GROUP CHAT CHAOS',
    tKind: 'family_drama', minAge: 15, hint: '42 unread voice notes ignite a clan war',
    hook: '"This message was deleted" at 11 PM', stakes: 'accidental screenshot posted to the whole family', climax: 'muting the chaos and fixing real peace offline',
    mentor: ['Admin Cousin', 'Group Mod', 'Female'], rival: ['Uncle Caps-Lock', 'Screenshot King', 'Male'], ally: ['Little Sister', 'Meme Sender', 'Female'],
  },
  {
    n: 147, id: 'sl_147_second_family', name: 'Double Life Husband/Wife', emoji: '🔑', slot: 'FAMILY', lifestyle: 'LIFESTYLE: TWO HOUSES',
    tKind: 'family_marriage', minAge: 23, hint: 'Secret second household threatens total ruin', reqMarried: true,
    hook: 'two sets of car keys & clashing school runs', stakes: 'both partners ending up at the same Spar', climax: 'explosive collision & life-changing reckoning',
    mentor: ['Fixer Friend', 'Secret Keeper', 'Male'], rival: ['Second Household', 'Exposed Truth', 'Female'], ally: ['Spouse', 'Original Love', 'Female'],
  },
  {
    n: 148, id: 'sl_148_wedding_betrayal', name: 'Wedding Day Walkout', emoji: '💒', slot: 'FAMILY', lifestyle: 'LIFESTYLE: ALTAR SHOCKWAVE',
    tKind: 'family_marriage', minAge: 21, hint: 'A bombshell drops 10 minutes before "I Do"', reqPartner: true,
    hook: 'white marquee shaking with whispered panic', stakes: '400 guests waiting while secrets spill out', climax: 'saying "I Do" anyway or running out the tent',
    mentor: ['Wedding Planner', 'Crisis Boss', 'Female'], rival: ['Vengeful Ex', 'Altar Crasher', 'Male'], ally: ['Best Man/Maid', 'Shield', 'Female'],
  },
  {
    n: 149, id: 'sl_149_prodigal_son', name: 'Prodigal Child Returns', emoji: '🏠', slot: 'FAMILY', lifestyle: 'LIFESTYLE: COMING BACK HOME',
    tKind: 'family_struggle', minAge: 18, hint: 'Return broke to parents after big-city pride', maxMoney: 1500,
    hook: 'carrying plastic bags back to your childhood gate', stakes: 'sibling resentment & bruised pride', climax: 'earning back home’s trust through humble work',
    mentor: ['Papa', 'Quiet Father', 'Male'], rival: ['Golden Sibling', 'Resentful Bro', 'Male'], ally: ['Mama', 'Open Arms', 'Female'],
  },
  {
    n: 150, id: 'sl_150_will_explosion', name: 'Funeral & Will Explosion', emoji: '⚰️', slot: 'FAMILY', lifestyle: 'LIFESTYLE: AFTER-TEARS FIGHT',
    tKind: 'family_drama', minAge: 19, hint: 'Tears turn to fistfights over catering & pots',
    hook: 'loud arguments beside the funeral marquee', stakes: 'splitting the family forever over greed', climax: 'honoring the deceased with dignity & peace',
    mentor: ['Elder Tau', 'Clan Elder', 'Male'], rival: ['Cousin Bheki', 'Loud Instigator', 'Male'], ally: ['Sister', 'Peacemaker', 'Female'],
  },
  {
    n: 151, id: 'sl_151_toxic_stepparent', name: 'Cold Step-Parent Battle', emoji: '🗝️', slot: 'FAMILY', lifestyle: 'LIFESTYLE: LOCKED FRIDGE HOUSE',
    tKind: 'family_struggle', minAge: 10, maxAge: 23, hint: 'Survive a cruel step-parent until independence',
    hook: 'hiding homework by streetlight & cold leftovers', stakes: 'getting pushed out before finishing school', climax: 'moving into your own place victorious',
    mentor: ['School Teacher', 'Lifeline Mentor', 'Female'], rival: ['Step-Parent', 'Cold Bully', 'Female'], ally: ['Gogo', 'Safe Haven', 'Female'],
  },
  {
    n: 152, id: 'sl_152_cousin_scammer', name: 'Cousin Ponzi Scammer', emoji: '💳', slot: 'FAMILY', lifestyle: 'LIFESTYLE: COUSIN STEALS ID',
    tKind: 'family_drama', minAge: 18, hint: 'Trusted cousin uses your name for shady loans',
    hook: 'debt collectors calling you for a car you never saw', stakes: 'blood loyalty vs reporting fraud to SAPS', climax: 'forcing your cousin to confess & clear your name',
    mentor: ['Bank Manager', 'Fraud Officer', 'Female'], rival: ['Cousin Slick', 'Scam Relative', 'Male'], ally: ['Uncle Sam', 'Witness', 'Male'],
  },
  {
    n: 153, id: 'sl_153_black_tax', name: 'Black Tax Breaking Point', emoji: '🧾', slot: 'FAMILY', lifestyle: 'LIFESTYLE: PAYDAY QUEUE AT HOME',
    tKind: 'family_wealth', minAge: 20, hint: 'Every payday vanishes fixing the whole clan’s bills', minMoney: 6000,
    hook: 'ten "eWallet please" messages before 8 AM on the 25th', stakes: 'burnout & empty savings while carrying everyone', climax: 'teaching the clan hustle instead of endless handouts',
    mentor: ['Advisor Thandi', 'Wealth Mentor', 'Female'], rival: ['Lazy Relative', 'Entitled Caller', 'Male'], ally: ['Mama', 'Grateful Parent', 'Female'],
  },
  {
    n: 154, id: 'sl_154_family_biz_feud', name: 'Family Butchery Empire', emoji: '🥩', slot: 'FAMILY', lifestyle: 'LIFESTYLE: FAMILY BUSINESS WAR',
    tKind: 'family_wealth', minAge: 21, hint: 'Run or ruin the family shisanyama / store together',
    hook: 'missing till cash & stubborn brothers in the backroom', stakes: 'franchise buyout offer splitting the family vote', climax: 'turning the family name into a clean powerhouse',
    mentor: ['Founder Papa', 'Old Boss', 'Male'], rival: ['Brother Vusi', 'Reckless Partner', 'Male'], ally: ['Sister Zanele', 'Bookkeeper', 'Female'],
  },
  {
    n: 155, id: 'sl_155_gogos_land', name: "Gogo's Land Dispute", emoji: '🏡', slot: 'FAMILY', lifestyle: 'LIFESTYLE: PROTECT THE YARD',
    tKind: 'family_drama', minAge: 18, hint: 'Corrupt developers try grabbing Gogo’s plot',
    hook: 'bulldozers idling outside Gogo’s peach trees', stakes: 'bribes vs ancestral title deeds', climax: 'winning the High Court land victory together',
    mentor: ['Lawyer Zama', 'Land Rights', 'Female'], rival: ['Developer Rex', 'Land Grabber', 'Male'], ally: ['Gogo', 'Landowner', 'Female'],
  },
  {
    n: 156, id: 'sl_156_young_parent', name: 'Young Parent Hustle', emoji: '🍼', slot: 'FAMILY', lifestyle: 'LIFESTYLE: DIAPERS & EXAMS',
    tKind: 'family_struggle', minAge: 16, maxAge: 24, hint: 'Raise a baby young while chasing your dreams', reqKids: 1,
    hook: 'studying with a sleeping baby strapped to your back', stakes: 'judging stares & sleepless double shifts', climax: 'walking the stage holding your child’s hand',
    mentor: ['Mama', 'Night Babysitter', 'Female'], rival: ['Gossip Neighbour', 'Small Town Critic', 'Female'], ally: ['Study Buddy', 'True Mate', 'Female'],
  },
  {
    n: 157, id: 'sl_157_runaway_bride', name: 'Cold Feet Before Lobola', emoji: '💐', slot: 'FAMILY', lifestyle: 'LIFESTYLE: HEART VS TRADITION',
    tKind: 'family_marriage', minAge: 21, hint: 'Two families plan a huge wedding while doubt grows', reqPartner: true,
    hook: 'customary cows paid while your heart screams run', stakes: 'shame across two proud surnames', climax: 'honest confession that frees or unites both hearts',
    mentor: ['Tante Grace', 'Confidante', 'Female'], rival: ['Pressuring Uncle', 'Pride Keeper', 'Male'], ally: ['Best Friend', 'Getaway Driver', 'Male'],
  },
  {
    n: 158, id: 'sl_158_adoption_truth', name: 'Sealed Birth Certificate', emoji: '📂', slot: 'FAMILY', lifestyle: 'LIFESTYLE: WHO AM I REALLY?',
    tKind: 'family_drama', minAge: 15, hint: 'Old tin trunk reveals hidden adoption papers',
    hook: 'blood types not matching in a clinic checkup', stakes: 'anger at loving parents vs search for roots', climax: 'embracing both the blood and the love that raised you',
    mentor: ['Social Worker', 'Records Guide', 'Female'], rival: ['Defensive Uncle', 'Truth Hider', 'Male'], ally: ['Adoptive Mama', 'Tearful Mother', 'Female'],
  },
  {
    n: 159, id: 'sl_159_disowned_heir', name: 'Cut Off From the Estate', emoji: '✂️', slot: 'FAMILY', lifestyle: 'LIFESTYLE: FROM MANSION TO ZERO',
    tKind: 'family_wealth', minAge: 19, hint: 'Rich patriarch freezes every card after an argument', minMoney: 10000,
    hook: 'declined Porsche card at a Sandton dinner', stakes: 'surviving from zero to prove your worth', climax: 'building bigger wealth than the estate itself',
    mentor: ['Ex-Chauffeur', 'Real Mentor', 'Male'], rival: ['Father Patriach', 'Iron Stubborn', 'Male'], ally: ['Street Friend', 'Hustle Mate', 'Male'],
  },
  {
    n: 160, id: 'sl_160_sunday_confessions', name: 'Seven Dish Confessions', emoji: '🍽️', slot: 'FAMILY', lifestyle: 'LIFESTYLE: SUNDAY TABLE BOMB',
    tKind: 'family_drama', minAge: 17, hint: 'Every Sunday meal uncovers one buried family lie',
    hook: 'potato salad flying during a shocking toast', stakes: 'three generations of silence exploding at once', climax: 'tears, hugs, and clean slates by sunset',
    mentor: ['Gogo', 'Table Head', 'Female'], rival: ['Cousin Diva', 'Truth Dropper', 'Female'], ally: ['Brother', 'Plate Holder', 'Male'],
  },
  {
    n: 161, id: 'sl_161_step_sister_war', name: 'Sibling Crown Rivalry', emoji: '👠', slot: 'FAMILY', lifestyle: 'LIFESTYLE: SIBLING SHADOWS',
    tKind: 'family_drama', minAge: 15, hint: 'Compete fiercely with a favoured sibling for love & success',
    hook: 'parents clapping louder for your sibling’s small wins', stakes: 'jealous sabotage turning toxic fast', climax: 'standing together when outside enemies strike',
    mentor: ['Auntie', 'Truth Mirror', 'Female'], rival: ['Golden Sibling', 'Rival Blood', 'Female'], ally: ['Little Cuz', 'Neutral Spy', 'Male'],
  },
  {
    n: 162, id: 'sl_162_foreclosure_crisis', name: 'Save the Family House', emoji: '🏦', slot: 'FAMILY', lifestyle: 'LIFESTYLE: AUCTION COUNTDOWN',
    tKind: 'family_struggle', minAge: 19, hint: 'Bank sheriff tapes an auction notice on Mama’s gate',
    hook: '14 days to raise arrears before sheriff day', stakes: 'scrambling legal work vs tempting dirty money', climax: 'paying off the bond right on the courthouse steps',
    mentor: ['Legal Aid Sam', 'Attorney', 'Male'], rival: ['Auction Shark', 'Bidder', 'Male'], ally: ['Mama', 'Homekeeper', 'Female'],
  },
  {
    n: 163, id: 'sl_163_rich_uncle_mystery', name: 'Missing Uncle Fortune', emoji: '🧭', slot: 'FAMILY', lifestyle: 'LIFESTYLE: TREASURE & CLUES',
    tKind: 'family_wealth', minAge: 20, hint: 'Eccentric rich uncle vanishes leaving a locked safe',
    hook: 'three keys hidden across three provinces', stakes: 'greedy cousins racing to crack the safe first', climax: 'finding the truth behind why Uncle disappeared',
    mentor: ['Notary Pillay', 'Keeper', 'Male'], rival: ['Cousin Hawk', 'Key Hunter', 'Male'], ally: ['Auntie Jo', 'Clue Reader', 'Female'],
  },
  {
    n: 164, id: 'sl_164_clan_peacemaker', name: 'Bloodline Healer', emoji: '🌿', slot: 'FAMILY', lifestyle: 'LIFESTYLE: HEALING THE CLAN',
    tKind: 'family_drama', minAge: 24, hint: 'Mend a decade-old feud between two proud households',
    hook: 'two elders refusing to attend the same weddings', stakes: 'reopening buried wounds to clean them', climax: 'both surnames dancing together at dusk',
    mentor: ['Chief Elder', 'Peacemaker', 'Male'], rival: ['Stubborn Uncle', 'Grudge Holder', 'Male'], ally: ['Spouse', 'Bridge Builder', 'Female'],
  },
  {
    n: 165, id: 'sl_165_patriarch_crown', name: 'Head of the Family', emoji: '🏡', slot: 'FAMILY', lifestyle: 'LIFESTYLE: CLAN PATRIARCH',
    tKind: 'family_wealth', minAge: 35, hint: 'Become the respected pillar every generation leans on', minMoney: 15000,
    hook: 'your yard hosting 40 cousins every December', stakes: 'keeping love, discipline & wealth intact', climax: 'passing down land, names & peace to the kids',
    mentor: ['Ancestral Memory', 'Wisdom', 'Female'], rival: ['Impatient Heir', 'Young Rebel', 'Male'], ally: ['Lifelong Partner', 'Co-Pillar', 'Female'],
  },
];

// =========================================================
// 166–185: BUSINESS / WEALTH (20 Storylines)
// =========================================================
const BIZ_ROWS: CompactRow2[] = [
  {
    n: 166, id: 'sl_166_spaza_empire', name: 'Spaza Owner to Empire', emoji: '🏪', slot: 'MAIN', lifestyle: 'LIFESTYLE: RETAIL HUSTLER',
    tKind: 'business_hustle', minAge: 18, hint: 'Turn a small corner spaza into a national chain',
    hook: '5 AM Marabastad wholesale stock runs', stakes: 'credit defaulters & extortion thugs at the counter', climax: 'cutting the ribbon on Store #10 in Sandton',
    mentor: ['Mama Gladys', 'Market Queen', 'Female'], rival: ['MegaChain Rep', 'Bullying Giant', 'Male'], ally: ['Cashier Lindo', 'Right Hand', 'Female'],
  },
  {
    n: 167, id: 'sl_167_taxi_boss', name: 'Taxi Association Boss', emoji: '🚐', slot: 'MAIN', lifestyle: 'LIFESTYLE: TAXI RANK KING',
    tKind: 'business_hustle', minAge: 21, hint: 'Operate Quantum taxis & rule profitable routes', minMoney: 5000,
    hook: 'buying your first Quantum & defending route permits', stakes: 'route wars & corrupt traffic traps', climax: 'elected Chairman of the Metro Taxi Rank',
    mentor: ['Chair Bra Joe', 'Rank Boss', 'Male'], rival: ['Rival Assoc', 'Route Raider', 'Male'], ally: ['Driver Mandla', 'Lead Driver', 'Male'],
    prisonRisk: true,
  },
  {
    n: 168, id: 'sl_168_real_estate_tycoon', name: 'Property Empire Mogul', emoji: '🏘️', slot: 'MAIN', lifestyle: 'LIFESTYLE: PROPERTY BARON',
    tKind: 'business_wealth', minAge: 23, hint: 'Flip backrooms, student flats & Sandton towers', minMoney: 25000,
    hook: 'bidding at sheriff auctions with sharp spreadsheets', stakes: 'interest rate spikes & hijacked buildings', climax: 'unveiling your own city skyline tower',
    mentor: ['Adv. Patel', 'Property Guru', 'Male'], rival: ['Slumlord Vic', 'Dirty Landlord', 'Male'], ally: ['Agent Priya', 'Deal Finder', 'Female'],
    jobs: ['investment_banker'],
  },
  {
    n: 169, id: 'sl_169_scandal_billionaire', name: 'Boardroom CEO War', emoji: '🏢', slot: 'MAIN', lifestyle: 'LIFESTYLE: CORNER OFFICE TITAN',
    tKind: 'business_wealth', minAge: 25, hint: 'Reach massive corporate height with high smarts', minMoney: 50000, minSmarts: 65,
    hook: 'hostile boardroom coups & JSE bell ringing', stakes: 'short-sellers digging through every old invoice', climax: 'surviving the AGM vote to rule the group',
    mentor: ['Chairwoman Ruth', 'Board Mentor', 'Female'], rival: ['CFO Damian', 'Board Snake', 'Male'], ally: ['VP Thabo', 'Loyal Exec', 'Male'],
    jobs: ['corporate_ceo'],
  },
  {
    n: 170, id: 'sl_170_tech_founder', name: 'Silicon Cape Founder', emoji: '💻', slot: 'MAIN', lifestyle: 'LIFESTYLE: STARTUP UNICORN',
    tKind: 'business_wealth', minAge: 18, hint: 'Smart mind building a fintech app from a laptop', minSmarts: 70,
    hook: 'coding during load shedding on a borrowed inverter', stakes: 'VC sharks trying to steal 60% equity', climax: 'R100M acquisition offer in Cape Town',
    mentor: ['Angel Investor', 'Tech Legend', 'Female'], rival: ['Copycat App', 'Clone Founder', 'Male'], ally: ['Dev Sipho', 'CTO Mate', 'Male'],
    jobs: ['chief_economist'],
  },
  {
    n: 171, id: 'sl_171_kota_king', name: 'Kota Franchise King', emoji: '🥪', slot: 'MAIN', lifestyle: 'LIFESTYLE: TOWNSHIP FOOD BRAND',
    tKind: 'business_hustle', minAge: 16, hint: 'Feed the hood from a sizzling street grill',
    hook: 'secret spicy chakalaka sauce queues round the block', stakes: 'health inspectors & jealous rival stalls', climax: 'national supermarket sauce deal',
    mentor: ['Gogo Chef', 'Recipe Keeper', 'Female'], rival: ['Burger Corp', 'Suit Bully', 'Male'], ally: ['Grillman Tumi', 'Head Chef', 'Male'],
  },
  {
    n: 172, id: 'sl_172_tender_millionaire', name: 'Tender Millionaire', emoji: '📑', slot: 'MAIN', lifestyle: 'LIFESTYLE: TENDER RICHES',
    tKind: 'business_hustle', minAge: 23, hint: 'Chasing fast government contracts & luxury cars', minMoney: 10000,
    hook: 'Champagne brunches waiting for tender awards', stakes: 'SIU probes & fake subcontractors', climax: 'going legit cleanly or handcuffed on TV',
    mentor: ['Fixer Bra Sbu', 'Consultant', 'Male'], rival: ['SIU Auditor', 'Investigator', 'Female'], ally: ['Accountant Mia', 'Tax Shield', 'Female'],
    prisonRisk: true,
  },
  {
    n: 173, id: 'sl_173_crypto_survivor', name: 'Crypto Boom & Crash', emoji: '📉', slot: 'SIDE', lifestyle: 'LIFESTYLE: GREEN & RED CANDLES',
    tKind: 'business_hustle', minAge: 18, hint: 'Chasing wild coins & risky fast money', minSmarts: 50,
    hook: '400% gains overnight & Lamborghinis on screen', stakes: 'rug-pull scams & angry Discord investors', climax: 'cashing out at the exact peak before crash',
    mentor: ['Quant Dev', 'Algo Trader', 'Male'], rival: ['Scam Guru', 'Coin Shiller', 'Male'], ally: ['Bro Keegan', 'Chart Nerd', 'Male'],
  },
  {
    n: 174, id: 'sl_174_nightclub_mogul', name: 'Sandton & Konka Mogul', emoji: '🍾', slot: 'MAIN', lifestyle: 'LIFESTYLE: VIP BOTTLE EMPIRE',
    tKind: 'business_wealth', minAge: 21, hint: 'Own the hottest club nights in South Africa', minMoney: 20000,
    hook: 'sparklers, velvet ropes & DJ bookings', stakes: 'bouncer brawls & liquor license raids', climax: 'hosting the New Year’s Eve mega-festival',
    mentor: ['Promoter King', 'Night Legend', 'Male'], rival: ['Rival Club', 'Saboteur', 'Male'], ally: ['Head Bouncer', 'Door Chief', 'Male'],
  },
  {
    n: 175, id: 'sl_175_farming_baron', name: 'Karoo & Limpopo Baron', emoji: '🚜', slot: 'MAIN', lifestyle: 'LIFESTYLE: COMMERCIAL FARM BOSS',
    tKind: 'business_wealth', minAge: 22, hint: 'Build massive citrus & cattle export farms', minMoney: 15000,
    hook: '5 AM tractor engines & export container contracts', stakes: 'severe drought & diesel theft rings', climax: 'signing direct European supermarket exports',
    mentor: ['Oom Pieter', 'Agri Veteran', 'Male'], rival: ['Syndicate Rustler', 'Cattle Thief', 'Male'], ally: ['Agronomist Lindi', 'Farm Lead', 'Female'],
  },
  {
    n: 176, id: 'sl_176_logistics_fleet', name: 'N3 Freight Fleet Boss', emoji: '🚛', slot: 'MAIN', lifestyle: 'LIFESTYLE: HIGHWAY LOGISTICS',
    tKind: 'business_wealth', minAge: 23, hint: 'Own cross-border trucks running Durban to Jozi', minMoney: 25000,
    hook: 'diesel slips, tracking apps & 18-wheeler convoys', stakes: 'highway hijacking syndicates on the N3', climax: '30-truck cross-border logistics contract',
    mentor: ['Dispatcher Sol', 'Route Veteran', 'Male'], rival: ['Truck Hijacker', 'Highway Wolf', 'Male'], ally: ['Driver Big D', 'Lead Driver', 'Male'],
  },
  {
    n: 177, id: 'sl_177_mashonisa_shark', name: 'Mashonisa Loan Shark', emoji: '💵', slot: 'MAIN', lifestyle: 'LIFESTYLE: 50% INTEREST STREET BANK',
    tKind: 'business_hustle', minAge: 20, hint: 'Lend hard cash with steep street interest', minMoney: 4000, minCrimes: 1,
    hook: 'SASSA & bank cards stacked in a lockbox', stakes: 'desperate debtors turning violent or snitching', climax: 'converting into a legal micro-lender or raid',
    mentor: ['Old Mashonisa', 'Street Lender', 'Female'], rival: ['Credit Regulator', 'SAPS Squad', 'Male'], ally: ['Collector Zakes', 'Enforcer', 'Male'],
    prisonRisk: true,
  },
  {
    n: 178, id: 'sl_178_mining_magnate', name: 'Platinum & Chrome Baron', emoji: '⛏️', slot: 'MAIN', lifestyle: 'LIFESTYLE: MINERAL EMPIRE',
    tKind: 'business_wealth', minAge: 28, hint: 'Massive wealth enters Rustenburg mineral deals', minMoney: 100000,
    hook: 'helicopter flights over North West shafts', stakes: 'wildcat strikes & billionaire boardroom snakes', climax: 'signing the historic green-minerals deal',
    mentor: ['Dr. Patrice-Style', 'Mining Icon', 'Male'], rival: ['Foreign Cartel', 'Mineral Hawk', 'Male'], ally: ['Union Leader', 'Shaft Voice', 'Male'],
  },
  {
    n: 179, id: 'sl_179_mall_developer', name: 'Township Mall Builder', emoji: '🏬', slot: 'MAIN', lifestyle: 'LIFESTYLE: RETAIL MONUMENT',
    tKind: 'business_wealth', minAge: 27, hint: 'Build modern malls right where people live', minMoney: 60000,
    hook: 'blueprints, bank syndication & community jobs', stakes: 'construction mafia demanding "protection" fees', climax: '50,000 shoppers flooding opening weekend',
    mentor: ['Banker Govender', 'Financier', 'Male'], rival: ['Site Mafia', 'Extortion Crew', 'Male'], ally: ['Ward Elder', 'Local Backer', 'Female'],
  },
  {
    n: 180, id: 'sl_180_fashion_mogul', name: 'Mzansi Streetwear Brand', emoji: '🧥', slot: 'MAIN', lifestyle: 'LIFESTYLE: DRIP EMPIRE',
    tKind: 'business_hustle', minAge: 17, hint: 'Design hoodies & sneakers kids line up at dawn for', minMoney: 2500,
    hook: 'sewing sample hoodies in a backyard garage', stakes: 'knockoff fakes flooding downtown markets', climax: 'international sneaker collab sellout in 4 minutes',
    mentor: ['Tailor Ma Dube', 'Pattern Pro', 'Female'], rival: ['Fake Factory', 'Bootlegger', 'Male'], ally: ['Stylist Kayla', 'Lookbook Star', 'Female'],
  },
  {
    n: 181, id: 'sl_181_bankruptcy_comeback', name: 'Bankrupt to Back Up', emoji: '🔄', slot: 'MAIN', lifestyle: 'LIFESTYLE: PHOENIX REBUILD',
    tKind: 'business_hustle', minAge: 24, hint: 'Lose everything and claw back to wealth smarter', maxMoney: 1000, minSmarts: 55,
    hook: 'sheriff auctioning your sofa while phones ring off', stakes: 'depression & mocking former competitors', climax: 'paying back every cent and relaunching stronger',
    mentor: ['Accountant Lou', 'Turnaround Pro', 'Male'], rival: ['Ex-Partner', 'Vulture Buyer', 'Male'], ally: ['True Spouse/Mate', 'Rock', 'Female'],
  },
  {
    n: 182, id: 'sl_182_family_trust_battle', name: 'Generational Trust Boss', emoji: '🏛️', slot: 'MAIN', lifestyle: 'LIFESTYLE: LEGACY ARCHITECT',
    tKind: 'business_wealth', minAge: 34, hint: 'Protect your millions so kids never start broke', minMoney: 80000, reqKids: 1,
    hook: 'trust deeds, scholarships & strict heir rules', stakes: 'spoiled heirs suing for early payouts', climax: 'locking a 100-year Mzansi dynasty foundation',
    mentor: ['Senior Counsel', 'Trust Lawyer', 'Female'], rival: ['Spoiled Cousin', 'Free-Loader', 'Male'], ally: ['Responsible Heir', 'Next Gen', 'Female'],
  },
  {
    n: 183, id: 'sl_183_shark_investor', name: 'Angel Shark Investor', emoji: '🦈', slot: 'SIDE', lifestyle: 'LIFESTYLE: DEAL ROOM SHARK',
    tKind: 'business_wealth', minAge: 26, hint: 'Back hungry young founders for huge upside', minMoney: 35000,
    hook: 'hearing 20 pitches a day in Rosebank coffee shops', stakes: 'one brilliant founder secretly burning cash', climax: 'your best bet becomes a R1 Billion giant',
    mentor: ['Veteran VC', 'Partner', 'Female'], rival: ['Rival Fund', 'Term-Sheet Thief', 'Male'], ally: ['Scrappy Kid', 'Best Bet', 'Male'],
  },
  {
    n: 184, id: 'sl_184_solar_entrepreneur', name: 'Load-Shedding Solar King', emoji: '☀️', slot: 'MAIN', lifestyle: 'LIFESTYLE: OFF-GRID POWER',
    tKind: 'business_hustle', minAge: 21, hint: 'Solve blackouts with batteries & solar rigs', minSmarts: 60,
    hook: 'wiring inverters across dark suburbs every night', stakes: 'cheap faulty imports damaging your brand', climax: 'powering entire industrial parks off-grid',
    mentor: ['Eng. Nkosi', 'Grid Wizard', 'Male'], rival: ['Cowboy Installer', 'Price Slasher', 'Male'], ally: ['Sparky Tshepo', 'Lead Tech', 'Male'],
  },
  {
    n: 185, id: 'sl_185_sandton_titan', name: 'Billionaire Philanthropist', emoji: '💎', slot: 'MAIN', lifestyle: 'LIFESTYLE: MZANSI TITAN',
    tKind: 'business_wealth', minAge: 35, hint: 'Massive wealth fuels scholarships & legacy power', minMoney: 250000,
    hook: 'funding hospitals & 500 bursaries every spring', stakes: 'cynics doubting every pure motive', climax: 'forever etched among Mzansi’s greatest builders',
    mentor: ['Board Elder', 'Wise Voice', 'Male'], rival: ['Tax Hawk', 'Critic', 'Male'], ally: ['Bursary Kid', 'Living Proof', 'Female'],
  },
];

// =========================================================
// 186–200: YOUTH / STREET / WILDCARD (15 Storylines)
// =========================================================
const YOUTH_WILDCARD_ROWS: CompactRow2[] = [
  {
    n: 186, id: 'sl_186_school_rebel', name: 'High School Rebel', emoji: '🎒', slot: 'SIDE', lifestyle: 'LIFESTYLE: DETENTION LEGEND',
    tKind: 'school_rebel', minAge: 12, maxAge: 19, hint: 'Skip class, roast teachers & rule the tuckshop fence',
    hook: 'jumping the back brick wall at breaktime', stakes: 'expulsion warning vs street popularity', climax: 'choosing whether to crash or ace Matric',
    mentor: ['Bra Terror', 'Fence Senior', 'Male'], rival: ['Mr. Dlamini', 'Principal', 'Male'], ally: ['Desk Mate', 'Note Sharer', 'Male'],
  },
  {
    n: 187, id: 'sl_187_matric_top_achiever', name: 'National Matric Top 10', emoji: '🎓', slot: 'SIDE', lifestyle: 'LIFESTYLE: 7 DISTINCTIONS GRIND',
    tKind: 'school_nerd', minAge: 14, maxAge: 19, hint: 'Obsessive study chasing full distinctions & bursaries', minSmarts: 72,
    hook: 'past exam papers & 4 AM coffee by candlelight', stakes: 'burnout vs bullies mocking your glasses', climax: 'TV cameras announcing your 7 distinctions',
    mentor: ['Mrs. Naidoo', 'Maths Teacher', 'Female'], rival: ['Top Rival', 'Class #2', 'Male'], ally: ['Study Partner', 'Library Mate', 'Female'],
  },
  {
    n: 188, id: 'sl_188_dropout_comeback', name: 'Dropout Comeback', emoji: '🔥', slot: 'MAIN', lifestyle: 'LIFESTYLE: SELF-MADE CLIMB',
    tKind: 'wildcard', minAge: 17, hint: 'Leave school early & prove the world wrong', minMoney: 500,
    hook: 'everyone whispering "you ruined your life"', stakes: 'closed HR doors & low-pay hustle', climax: 'hiring the classmates who laughed at you',
    mentor: ['Garage Boss', 'Old Hustler', 'Male'], rival: ['Snob Classmate', 'Degree Flexer', 'Female'], ally: ['Mama', 'Quiet Believer', 'Female'],
  },
  {
    n: 189, id: 'sl_189_struggling_graduate', name: 'Degree on the Pavement', emoji: '📜', slot: 'MAIN', lifestyle: 'LIFESTYLE: GRADUATE HUSTLE',
    tKind: 'school_nerd', minAge: 21, maxAge: 34, hint: 'Hold high smarts while pounding endless CVs', minSmarts: 65, maxMoney: 6000,
    hook: 'printing 50 CVs at the internet café every Monday', stakes: 'rejections & ghosted HR emails', climax: 'turning small side skills into your real breakthrough',
    mentor: ['Prof. Molefe', 'Old Lecturer', 'Male'], rival: ['Nepotism Hire', 'Connected Kid', 'Male'], ally: ['Cafe Owner', 'Free Printer', 'Female'],
  },
  {
    n: 190, id: 'sl_190_varsity_hustler', name: 'Res & NSFAS Hustler', emoji: '🍜', slot: 'SIDE', lifestyle: 'LIFESTYLE: CAMPUS SURVIVOR',
    tKind: 'school_nerd', minAge: 18, maxAge: 26, hint: 'Sell snacks, hairstyles & prints inside varsity res', minSmarts: 50,
    hook: 'cooking two-minute noodles while running side hustles', stakes: 'NSFAS delays & exam week exhaustion', climax: 'graduating debt-free with a booming hustle',
    mentor: ['Res Matron', 'Hall Mother', 'Female'], rival: ['Roommate Snitch', 'Res Rival', 'Male'], ally: ['Corridor Mate', 'Customer #1', 'Female'],
  },
  {
    n: 191, id: 'sl_191_taxi_queue_poet', name: 'Township Storyteller', emoji: '✍️', slot: 'SIDE', lifestyle: 'LIFESTYLE: PEN & NOTEBOOK',
    tKind: 'wildcard', minAge: 15, hint: 'Read books & write raw Mzansi street stories', minSmarts: 58,
    hook: 'scribbling lines on till slips during bus rides', stakes: 'mockery that "books don’t pay rent"', climax: 'bestselling book & Netflix adaptation deal',
    mentor: ['Librarian Jo', 'Book Keeper', 'Female'], rival: ['Publisher Snob', 'Gatekeeper', 'Male'], ally: ['Reader Fan', 'First Fan', 'Female'],
  },
  {
    n: 192, id: 'sl_192_township_genius', name: 'Backyard Lab Inventor', emoji: '🔬', slot: 'MAIN', lifestyle: 'LIFESTYLE: KASITEC GENIUS',
    tKind: 'school_nerd', minAge: 13, hint: 'Turn scrap wires & smarts into real inventions', minSmarts: 74,
    hook: 'fixing neighbours’ radios & building water sensors', stakes: 'zero lab gear & adults stealing your patents', climax: 'international science prize & tech patent',
    mentor: ['Eng. Khumalo', 'Lab Mentor', 'Male'], rival: ['Corporate Thief', 'Patent Shark', 'Male'], ally: ['Scrapyard Sam', 'Parts Friend', 'Male'],
  },
  {
    n: 193, id: 'sl_193_prodigal_friend', name: 'Ride-or-Die Pact', emoji: '🤜', slot: 'SIDE', lifestyle: 'LIFESTYLE: TWO FRIENDS ONE DREAM',
    tKind: 'wildcard', minAge: 12, hint: 'Swear an unbreakable childhood pact with one best mate',
    hook: 'sharing R5 chips & dreaming on a dusty wall', stakes: 'money & fame trying to split the friendship', climax: 'keeping the childhood promise twenty years later',
    mentor: ['Coach Oldie', 'Corner Elder', 'Male'], rival: ['Fake New Crew', 'Clout Leeches', 'Male'], ally: ['Day-One Bro', 'Best Friend', 'Male'],
  },
  {
    n: 194, id: 'sl_194_neighbourhood_hero', name: 'Street Patrol Hero', emoji: '🔦', slot: 'SIDE', lifestyle: 'LIFESTYLE: NIGHT WATCHMAN',
    tKind: 'wildcard', minAge: 18, hint: 'Protect your street by reporting crime & helping strangers',
    hook: 'whistles & reflective vests patrolling dark lanes', stakes: 'angry thugs marking your house gate', climax: 'making the entire block safe for kids again',
    mentor: ['Sgt. Khumalo', 'Sector Cop', 'Male'], rival: ['Copper Thief', 'Night Raider', 'Male'], ally: ['Mama Next Door', 'Whistle Mate', 'Female'],
  },
  {
    n: 195, id: 'sl_195_cyber_apprentice', name: 'Ethical Hacker Rise', emoji: '🛡️', slot: 'MAIN', lifestyle: 'LIFESTYLE: CYBER DEFENDER',
    tKind: 'school_nerd', minAge: 17, hint: 'Elite smarts & tech obsession catch cyber criminals', minSmarts: 78,
    hook: 'spotting a banking phishing ring in real time', stakes: 'temptation to cross over to darknet money', climax: 'saving a major SA bank from a R500M heist',
    mentor: ['Cyber Chief', 'SOC Director', 'Female'], rival: ['Darknet Ghost', 'Black Hat', 'Male'], ally: ['Ops Mate', 'Debugger', 'Male'],
  },
  {
    n: 196, id: 'sl_196_street_racer', name: 'Midnight Spinning & Drag', emoji: '🏎️', slot: 'SIDE', lifestyle: 'LIFESTYLE: BURNING RUBBER',
    tKind: 'street_hustle', minAge: 18, hint: 'Gusheshe smoke, midnight drags & car obsession',
    hook: 'tyre smoke & pink-slip bets at midnight', stakes: 'SAPS spikes & blown engines before dawn', climax: 'crowned undefeated Gusheshe King of the strip',
    mentor: ['Mechanic Bra Z', 'Turbo Tuner', 'Male'], rival: ['Golf GTI Guy', 'Rival Driver', 'Male'], ally: ['Spotter Sbu', 'Flag Guy', 'Male'],
    prisonRisk: true,
  },
  {
    n: 197, id: 'sl_197_loadshedding_hero', name: 'Micro-Grid Builder', emoji: '🔋', slot: 'SIDE', lifestyle: 'LIFESTYLE: STAGE 8 SURVIVOR',
    tKind: 'wildcard', minAge: 18, hint: 'Keep hospitals & neighbours powered during blackouts', minSmarts: 58,
    hook: 'rigging backup power when Stage 6 hits at dinner', stakes: 'copper cable thieves & tight budgets', climax: 'lighting up the entire clinic through winter storms',
    mentor: ['Tech Teacher', 'Mentor', 'Male'], rival: ['Cable Bandit', 'Thief', 'Male'], ally: ['Neighbour Doc', 'Clinic Ally', 'Female'],
  },
  {
    n: 198, id: 'sl_198_hustler_to_ceo', name: 'Car Guard to Chairman', emoji: '🚀', slot: 'MAIN', lifestyle: 'LIFESTYLE: ZERO TO HERO',
    tKind: 'wildcard', minAge: 19, hint: 'Start with almost nothing & climb endlessly', maxMoney: 2500,
    hook: 'watching executives pass you in the mall parking lot', stakes: 'slow brutal grind with no shortcuts', climax: 'owning a seat on the very board above that mall',
    mentor: ['Kind Executive', 'First Break', 'Male'], rival: ['Arrogant Boss', 'Gatekeeper', 'Male'], ally: ['Security Mate', 'Old Pal', 'Male'],
  },
  {
    n: 199, id: 'sl_199_quiet_survivor', name: 'Quiet Good Soul', emoji: '🌱', slot: 'FAMILY', lifestyle: 'LIFESTYLE: PEACEFUL KINDNESS',
    tKind: 'wildcard', minAge: 12, hint: 'Keep your heart soft through hard South African seasons',
    hook: 'small daily kindnesses nobody puts on Instagram', stakes: 'people mistaking gentleness for weakness', climax: 'discovering the whole community stands behind you',
    mentor: ['Gogo', 'Kind Soul', 'Female'], rival: ['Loud Bully', 'Street Cynic', 'Male'], ally: ['Stray Kid', 'Saved Friend', 'Female'],
  },
  {
    n: 200, id: 'sl_200_mzansi_legend', name: 'The Mzansi Legend', emoji: '🌟', slot: 'MAIN', lifestyle: 'LIFESTYLE: LIVING ICON',
    tKind: 'wildcard', minAge: 38, hint: 'Rich, famous, or deeply respected across Mzansi', minFame: 35, minMoney: 30000,
    hook: 'streets naming murals after your real story', stakes: 'staying humble while the whole nation watches', climax: 'looking back at a legendary South African life',
    mentor: ['Elder Historian', 'Chronicler', 'Male'], rival: ['Clickbait Critic', 'Tabloid', 'Female'], ally: ['Family & Day-Ones', 'Your Circle', 'Female'],
  },
];

export const STORYLINES_CATALOG_PART_2: StorylineDef[] = [
  ...FAITH_PART2_ROWS.map((r) => expandPart2Row(r, 'Faith / Spiritual', 'amber', FAITH_METERS)),
  ...SPORT_ROWS.map((r) => expandPart2Row(r, 'Sport', 'emerald', SPORT_METERS)),
  ...FAMILY_ROWS.map((r) => expandPart2Row(r, 'Family / Tyler Perry Drama', 'pink', FAMILY_METERS)),
  ...BIZ_ROWS.map((r) => expandPart2Row(r, 'Business / Wealth', 'orange', BIZ_METERS)),
  ...YOUTH_WILDCARD_ROWS.map((r) => expandPart2Row(r, 'Youth / Street / Wildcard', 'cyan', YOUTH_METERS)),
];
