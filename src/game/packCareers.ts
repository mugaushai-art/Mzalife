import { formatAgeLabel } from './simEvents';
import type { MarketplaceItemId } from './marketplace';
import {
  buildLeagueTable,
  ensureSoccerCareerState,
  SOCCER_RANK_NAMES,
} from './soccerCareerEngine';
import type { SimState } from './mylife';

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function fmtR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('en-ZA');
  return amount < 0 ? `-R${abs}` : `R${abs}`;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pushLog(
  next: SimState,
  text: string,
  tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal',
  effects?: { label: string; positive: boolean }[]
) {
  const m = next.months ?? 0;
  const agePrefix = formatAgeLabel(next.age, m);
  const full = text.startsWith('Age:') ? text : `${agePrefix}: ${text}`;
  next.logs.push({
    id: `log_pack_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    age: next.age,
    months: m,
    text: full,
    tone,
    effects: effects && effects.length > 0 ? effects : undefined,
  });
}

export const PSL_TRYOUT_CLUBS = [
  { id: 'kaizer_chiefs', name: 'Kaizer Chiefs', baseSalary: 55000, emoji: '🟡' },
  { id: 'orlando_pirates', name: 'Orlando Pirates', baseSalary: 58000, emoji: '☠️' },
  { id: 'mamelodi_sundowns', name: 'Mamelodi Sundowns', baseSalary: 72000, emoji: '🇧🇷' },
] as const;

export const TAXI_ROUTES = [
  { id: 'soweto_jhb', label: 'Soweto – JHB CBD', farePay: 1450, dangerPct: 18 },
  { id: 'alex_sandton', label: 'Alexandra – Sandton', farePay: 1850, dangerPct: 22 },
  { id: 'durban_cbd', label: 'Durban CBD Rank', farePay: 1300, dangerPct: 15 },
] as const;

export const SA_LOCAL_BRANDS = [
  'Bathu Sneakers',
  'Woolworths SA',
  'Mr Price',
  'Drip Footwear',
  'Vodacom Mzansi',
  'Nando’s SA',
  'Ackermans',
] as const;

export interface PackActionDef {
  id: string;
  label: string;
  subtitle: string;
  cost?: number;
  emoji: string;
  danger?: boolean;
}

export function getPackActions(itemId: MarketplaceItemId, sim: SimState): PackActionDef[] {
  const sc = ensureSoccerCareerState(sim.soccerCareer);
  switch (itemId) {
    case 'soccer_star':
      return [
        ...(!sc.active
          ? PSL_TRYOUT_CLUBS.map((c) => ({
              id: `try_club_${c.id}`,
              label: `Try Out for ${c.name}`,
              subtitle: `PSL trial · Earn ${fmtR(c.baseSalary)}/mo if signed`,
              emoji: c.emoji,
            }))
          : [
              {
                id: 'soccer_train_quick',
                label: 'Train Hard at Club',
                subtitle: `Boost shooting, pace & fitness (+Manager Trust)`,
                emoji: '🏃',
              },
              {
                id: 'soccer_bafana_push',
                label: 'Play for Bafana Bafana Call-Up',
                subtitle: 'Perform in front of national scouts',
                emoji: '🇿🇦',
              },
            ]),
      ];

    case 'amapiano_artist':
      return [
        { id: 'piano_join', label: 'Go Pro as Amapiano Artist', subtitle: 'Switch job to Amapiano Artist (Soweto / Pretoria)', emoji: '🎹' },
        { id: 'piano_beat', label: 'Make Beat in Studio', subtitle: 'Cook a log-drum banger (-R400 studio time)', cost: 400, emoji: '🎛️' },
        { id: 'piano_single', label: 'Drop Single & Post TikTok', subtitle: 'Chance to go viral + streaming royalties', emoji: '🔥' },
        { id: 'piano_booking', label: 'Book Soweto / Pretoria Groove', subtitle: 'Perform live set for cash bookings', emoji: '🎤' },
        { id: 'piano_beef', label: 'Beef with Rival Artist', subtitle: 'Big clout & viral drama — or backlash', emoji: '⚡', danger: true },
      ];

    case 'taxi_boss':
      return [
        { id: 'taxi_join_driver', label: 'Start as Taxi Driver', subtitle: 'Begin driving daily rank loads', emoji: '🚐' },
        { id: 'taxi_buy_quantum', label: 'Buy Toyota Quantum', subtitle: 'Own your own taxi & unlock Taxi Boss title (-R35,000 deposit)', cost: 35000, emoji: '🔑' },
        { id: 'taxi_route_soweto', label: 'Drive Soweto – JHB Route', subtitle: 'Busy peak fares (load shedding & petrol impact)', emoji: '🛣️' },
        { id: 'taxi_route_alex', label: 'Drive Alexandra – Sandton', subtitle: 'High Sandton tips, heavier rank war risk', emoji: '🏙️' },
        { id: 'taxi_route_durban', label: 'Drive Durban CBD Route', subtitle: 'Steady coastal commuter loads', emoji: '🌊' },
        { id: 'taxi_rank_boss', label: 'Expand to Taxi Boss Fleet', subtitle: 'Claim rank leadership & collect daily rank cuts', emoji: '👑', danger: true },
      ];

    case 'sangoma':
      return [
        { id: 'sangoma_join', label: 'Accept Calling (Become Sangoma)', subtitle: 'Set career to Sangoma / Traditional Healer', emoji: '🦴' },
        { id: 'sangoma_train', label: 'Train with Gogo (Ukuthwasa)', subtitle: 'Deepen ancestral gift & community respect', emoji: '🕯️' },
        { id: 'sangoma_bones', label: 'Throw the Bones for Client', subtitle: 'Earn consultation cash & build reputation', emoji: '✨' },
        { id: 'sangoma_muthi', label: 'Prepare Traditional Muthi', subtitle: 'Help neighbours with healing blends (+Health & cash)', emoji: '🌿' },
        { id: 'sangoma_scam', label: 'Sell Fake Lucky Water', subtitle: 'Fast big cash — high fake-healer scandal risk!', emoji: '⚠️', danger: true },
      ];

    case 'pastor_prophet':
      return [
        { id: 'pastor_join', label: 'Start Small Church in Garage', subtitle: 'Launch your ministry as Pastor / Prophet', emoji: '⛪' },
        { id: 'pastor_preach', label: 'Preach Sunday Service', subtitle: 'Grow congregation & collect weekly tithes', emoji: '📖' },
        { id: 'pastor_tv', label: 'Launch Prophetic TV Channel', subtitle: 'Massive reach & TV offerings (-R8,000 setup)', cost: 8000, emoji: '📺' },
        { id: 'pastor_steal', label: 'Steal from Church Offering', subtitle: 'Huge cash grab — scandal & arrest risk!', emoji: '💸', danger: true },
      ];

    case 'police_metro':
      return [
        { id: 'cop_join_saps', label: 'Join SAPS Police', subtitle: 'Start as SAPS Police Officer (R16,500/mo)', emoji: '👮' },
        { id: 'cop_join_metro', label: 'Join Metro Police', subtitle: 'Start as JMPD / TMPD Metro Officer (R15,800/mo)', emoji: '🚓' },
        { id: 'cop_patrol_clean', label: 'Patrol & Stay Clean', subtitle: 'Catch offenders (+Respect & Detective progress)', emoji: '🛡️' },
        { id: 'cop_bribe', label: 'Take "Cooldrink" Bribe', subtitle: 'Quick R800–R2,500 cash — firing & jail risk!', emoji: '🥤', danger: true },
        { id: 'cop_detective', label: 'Apply for Detective Promotion', subtitle: 'Move up to SAPS Detective (R28,000/mo)', emoji: '🕵️' },
      ];

    case 'teacher_nurse':
      return [
        { id: 'pub_join_teacher', label: 'Become Public School Teacher', subtitle: 'Classroom career (R21,500/mo)', emoji: '📚' },
        { id: 'pub_join_nurse', label: 'Become Hospital Ward Nurse', subtitle: 'Ward shifts career (R23,500/mo)', emoji: '🩺' },
        { id: 'pub_work_shift', label: 'Work Double Shift', subtitle: 'Extra overtime pay (+burnout risk)', emoji: '⏰' },
        { id: 'pub_strike', label: 'Join Union Salary Strike', subtitle: 'Fight for higher pay — warning risk', emoji: '🪧', danger: true },
        { id: 'pub_promote', label: 'Apply for HOD / Matron Promotion', subtitle: 'Step up into leadership pay', emoji: '📈' },
        { id: 'pub_rest', label: 'Take Burnout Recovery Day', subtitle: 'Restore Health & Happiness', emoji: '☕' },
      ];

    case 'model_influencer':
      return [
        { id: 'model_join', label: 'Start Model / Influencer Career', subtitle: 'Sandton castings & SA campaigns', emoji: '📸' },
        { id: 'model_casting', label: 'Go to Casting in Sandton', subtitle: 'Audition for paid SA commercial shoot', emoji: '🎬' },
        { id: 'model_safw', label: 'Walk SA Fashion Week', subtitle: 'Boost fame & runway booking fee', emoji: '👗' },
        { id: 'model_pageant', label: 'Enter Mr / Miss SA Pageant', subtitle: 'Compete for crown, R150k & national fame', emoji: '👑' },
        { id: 'model_brand', label: 'Sign Local SA Brand Deal', subtitle: 'Bathu, Woolworths, Mr Price, Vodacom & more', emoji: '🤝' },
      ];

    case 'actor':
      return [
        { id: 'actor_join', label: 'Become Prime-Time Actor', subtitle: 'Start at SABC / e.tv Soapies', emoji: '🎭' },
        { id: 'actor_audition', label: 'Audition for Mzansi Magic', subtitle: 'Land a paid recurring drama role', emoji: '🎬' },
        { id: 'actor_scene', label: 'Shoot Lead Film Scene', subtitle: 'Earn set fee & chase SAFTA buzz', emoji: '🎥' },
        { id: 'actor_saftas', label: 'Attend SAFTAs Red Carpet', subtitle: 'Big fame & networking boost', emoji: '🏆' },
      ];

    case 'influencer':
      return [
        { id: 'inf_viral', label: 'Post Viral TikTok Trend', subtitle: 'Grow followers & trigger ad payouts', emoji: '🎵' },
        { id: 'inf_brand', label: 'Pitch Local Brand Deal', subtitle: 'Partner with SA labels for cash', emoji: '💼' },
        { id: 'inf_cancel', label: 'Reply to Cancel Culture Drama', subtitle: 'Risk losing followers — or turn viral', emoji: '🔥', danger: true },
      ];

    default:
      return [];
  }
}

export function performPackCareerAction(
  prev: SimState,
  actionId: string
): { state: SimState; ok: boolean; msg: string; tone: 'good' | 'bad' | 'normal' | 'milestone' } {
  if (!prev.alive) {
    return { state: prev, ok: false, msg: 'Start a new life first.', tone: 'bad' };
  }
  const next = structuredClone(prev);
  let msg = '';
  let ok = true;
  let tone: 'good' | 'bad' | 'normal' | 'milestone' = 'good';

  // --- SOCCER STAR ---
  if (actionId.startsWith('try_club_')) {
    const clubId = actionId.replace('try_club_', '');
    const club = PSL_TRYOUT_CLUBS.find((c) => c.id === clubId) ?? PSL_TRYOUT_CLUBS[0];
    const successOdds = Math.min(92, 55 + Math.round((next.footballSkill ?? 40) * 0.4) + Math.round(next.stats.health * 0.2));
    if (Math.random() * 100 <= successOdds) {
      const sc = ensureSoccerCareerState(next.soccerCareer);
      sc.unlocked = true;
      sc.active = true;
      sc.trialCompleted = true;
      sc.rank = 5;
      sc.clubName = club.name;
      sc.leagueName = SOCCER_RANK_NAMES[5];
      sc.contractSalary = club.baseSalary;
      sc.contractYearsLeft = 2;
      sc.leagueTable = buildLeagueTable(5, club.name);
      sc.nextOpponent = sc.leagueTable.find((r) => !r.isUserClub)?.name ?? 'Orlando Pirates';
      next.soccerCareer = sc;
      next.scoutedForPro = true;
      next.job = {
        id: 'soccer_player',
        title: `${club.name} (${sc.position})`,
        workplace: 'Premier Soccer League (PSL)',
        monthlySalary: club.baseSalary,
        hoursPerWeek: 36,
        promotions: 0,
        sector: 'Sport',
      };
      next.stats.happiness = clamp(next.stats.happiness + 18);
      next.reputation = clamp((next.reputation ?? 50) + 18);
      msg = `SIGNED! I impressed at trials and joined ${club.name} on ${fmtR(club.baseSalary)}/mo! ⚽🔥`;
      tone = 'milestone';
      pushLog(next, msg, tone, [
        { label: club.name, positive: true },
        { label: `+${fmtR(club.baseSalary)}/mo`, positive: true },
      ]);
    } else {
      next.stats.happiness = clamp(next.stats.happiness - 6);
      msg = `${club.name} coaches said my match sharpness needs work — train up and try again!`;
      ok = false;
      tone = 'bad';
      pushLog(next, msg, tone);
    }
    return { state: next, ok, msg, tone };
  }
  if (actionId === 'soccer_train_quick') {
    const sc = ensureSoccerCareerState(next.soccerCareer);
    sc.attrs.shooting = Math.min(100, sc.attrs.shooting + 4);
    sc.attrs.pace = Math.min(100, sc.attrs.pace + 3);
    sc.managerTrust = Math.min(100, sc.managerTrust + 5);
    next.footballSkill = clamp((next.footballSkill ?? 50) + 5);
    next.soccerCareer = sc;
    msg = `Put in an intense PSL session with ${sc.clubName} (+Shooting, +Pace, +Manager Trust). ⚽`;
    pushLog(next, msg, 'good');
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'soccer_bafana_push') {
    const sc = ensureSoccerCareerState(next.soccerCareer);
    if (Math.random() < 0.6) {
      sc.careerCapsBafana = (sc.careerCapsBafana ?? 0) + 1;
      sc.rank = Math.max(sc.rank, 6);
      sc.leagueName = SOCCER_RANK_NAMES[6];
      const bonus = 35000;
      next.money += bonus;
      next.reputation = clamp((next.reputation ?? 50) + 15);
      next.soccerCareer = sc;
      msg = `CALLED UP TO BAFANA BAFANA! Earned cap #${sc.careerCapsBafana} & ${fmtR(bonus)} match bonus! 🇿🇦⚽`;
      tone = 'milestone';
      pushLog(next, msg, tone, [{ label: `+${fmtR(bonus)}`, positive: true }]);
    } else {
      msg = `Bafana scouts watched closely — keep scoring goals for ${sc.clubName} to earn your jersey.`;
      tone = 'normal';
      pushLog(next, msg, tone);
    }
    return { state: next, ok: true, msg, tone };
  }

  // --- AMAPIANO ARTIST ---
  if (actionId === 'piano_join') {
    next.job = {
      id: 'amapiano_artist',
      title: 'Amapiano Artist',
      workplace: 'Soweto & Pretoria Studio Circuit',
      monthlySalary: 0,
      hoursPerWeek: 28,
      promotions: 0,
      sector: 'Music',
    };
    msg = 'I went full-time as an Amapiano Artist — ready to flood the streets with log drums! 🎹';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'piano_beat') {
    if (next.money < 400) return { state: prev, ok: false, msg: 'Need R400 for studio time.', tone: 'bad' };
    next.money -= 400;
    next.musicFame = clamp((next.musicFame ?? 0) + 6);
    next.stats.happiness = clamp(next.stats.happiness + 8);
    msg = 'Cooked a heavy log-drum Amapiano beat in studio (-R400, +6 Music Fame). 🎛️';
    pushLog(next, msg, 'good');
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'piano_single') {
    const viral = Math.random() < 0.42;
    const pay = viral ? randInt(12000, 48000) : randInt(1200, 5200);
    next.money += pay;
    next.musicFame = clamp((next.musicFame ?? 0) + (viral ? 16 : 5));
    next.reputation = clamp((next.reputation ?? 50) + (viral ? 12 : 3));
    if (next.tiktok) next.tiktok.followers += viral ? randInt(8000, 45000) : randInt(400, 1800);
    msg = viral
      ? `VIRAL ON TIKTOK! My Amapiano single exploded across Mzansi (+${fmtR(pay)} streams & royalties)! 🔥`
      : `Dropped a fresh Amapiano single on streaming platforms (+${fmtR(pay)}). 🎶`;
    tone = viral ? 'milestone' : 'good';
    pushLog(next, msg, tone, [{ label: `+${fmtR(pay)}`, positive: true }]);
    return { state: next, ok: true, msg, tone };
  }
  if (actionId === 'piano_booking') {
    const spots = ['Konka Soweto', 'Hatfield Pretoria Groove', 'Propaganda Pretoria', 'Zone 6 Venue'];
    const venue = spots[randInt(0, spots.length - 1)];
    const fee = randInt(4500, 18000) + (next.musicFame ?? 0) * 180;
    next.money += fee;
    next.stats.happiness = clamp(next.stats.happiness + 6);
    msg = `Headlined a packed Amapiano set at ${venue} (+${fmtR(fee)} booking fee)! 🎤`;
    pushLog(next, msg, 'milestone', [{ label: `+${fmtR(fee)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'piano_beef') {
    const won = Math.random() < 0.55;
    next.musicFame = clamp((next.musicFame ?? 0) + (won ? 10 : -3));
    next.stats.happiness = clamp(next.stats.happiness + (won ? 5 : -8));
    if (won) {
      next.money += 6000;
      msg = 'Started spicy Twitter/X beef with a rival producer — SA picked my side! (+R6,000 viral streams, +10 Fame) ⚡';
      tone = 'good';
    } else {
      msg = 'My artist beef backfired and fans dragged me in the comments (-3 Fame). 😬';
      tone = 'bad';
    }
    pushLog(next, msg, tone);
    return { state: next, ok: true, msg, tone };
  }

  // --- TAXI DRIVER / BOSS ---
  if (actionId === 'taxi_join_driver') {
    next.job = {
      id: 'taxi_driver',
      title: 'Taxi Driver',
      workplace: 'Soweto / Alex / Durban Rank',
      monthlySalary: 9500,
      hoursPerWeek: 50,
      promotions: 0,
      sector: 'Transport',
    };
    msg = 'I got my keys and started driving morning peak shifts as a Taxi Driver! 🚐';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'taxi_buy_quantum') {
    if (next.money < 35000) return { state: prev, ok: false, msg: 'Need R35,000 deposit to buy a Toyota Quantum.', tone: 'bad' };
    next.money -= 35000;
    next.job = {
      id: 'taxi_boss',
      title: 'Taxi Boss / Fleet Owner',
      workplace: 'Association Route Fleet',
      monthlySalary: 32000,
      hoursPerWeek: 44,
      promotions: 1,
      sector: 'Transport',
    };
    next.ownedCars = [
      ...(next.ownedCars ?? []),
      {
        uid: `quantum_${Date.now()}`,
        id: 'toyota_quantum',
        name: 'Toyota Quantum Ses’fikile',
        brand: 'Toyota',
        model: 'Quantum',
        year: 2022,
        price: 380000,
        condition: 90,
        garageName: 'Durban Car Dealers',
      },
    ];
    msg = 'I bought my own Toyota Quantum Ses’fikile (-R35,000 deposit) and became a Taxi Boss! 🔑🚐';
    pushLog(next, msg, 'milestone', [{ label: 'Taxi Boss', positive: true }]);
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId.startsWith('taxi_route_')) {
    const rMap: Record<string, (typeof TAXI_ROUTES)[number]> = {
      taxi_route_soweto: TAXI_ROUTES[0],
      taxi_route_alex: TAXI_ROUTES[1],
      taxi_route_durban: TAXI_ROUTES[2],
    };
    const route = rMap[actionId] ?? TAXI_ROUTES[0];
    const petrolHike = Math.random() < 0.35;
    const loadSheddingTraffic = Math.random() < 0.3;
    const rankWar = Math.random() * 100 < route.dangerPct;
    let earned = route.farePay - (petrolHike ? 320 : 0) + (loadSheddingTraffic ? 250 : 0);
    if (rankWar) {
      earned = Math.max(200, earned - 600);
      next.stats.health = clamp(next.stats.health - 6);
      next.streetCred = clamp((next.streetCred ?? 10) + 5);
      msg = `Drove ${route.label} — rival taxi rank flare-up slowed queues! Still cleared +${fmtR(earned)} (-6 Health, +5 Cred). ⚠️`;
      tone = 'bad';
    } else {
      msg = `Ran ${route.label} peak loads (+${fmtR(earned)} cash${petrolHike ? ' · petrol hike bit into profit' : ''}${loadSheddingTraffic ? ' · dark traffic lights kept taxis packed' : ''}). 🚐`;
      tone = 'good';
    }
    next.money += earned;
    pushLog(next, msg, tone, [{ label: `+${fmtR(earned)}`, positive: true }]);
    return { state: next, ok: true, msg, tone };
  }
  if (actionId === 'taxi_rank_boss') {
    const cut = randInt(8000, 22000);
    next.money += cut;
    next.streetCred = clamp((next.streetCred ?? 10) + 10);
    next.job = {
      id: 'taxi_boss',
      title: 'Taxi Boss / Fleet Owner',
      workplace: 'Gauteng Taxi Association',
      monthlySalary: 45000,
      hoursPerWeek: 40,
      promotions: 2,
      sector: 'Transport',
    };
    msg = `Claimed rank boss authority across my fleet routes — collected ${fmtR(cut)} rank cuts! 👑`;
    pushLog(next, msg, 'milestone', [{ label: `+${fmtR(cut)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'milestone' };
  }

  // --- SANGOMA ---
  if (actionId === 'sangoma_join') {
    next.job = {
      id: 'sangoma',
      title: 'Sangoma / Traditional Healer',
      workplace: 'Indumba & Community Practice',
      monthlySalary: 14500,
      hoursPerWeek: 34,
      promotions: 0,
      sector: 'Community',
    };
    msg = 'I answered the ancestral calling and opened my Indumba practice! 🦴';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'sangoma_train') {
    next.stats.smarts = clamp(next.stats.smarts + 4);
    next.reputation = clamp((next.reputation ?? 50) + 8);
    next.stats.happiness = clamp(next.stats.happiness + 6);
    msg = 'Trained with Gogo through Ukuthwasa rituals (+8 Respect, +4 Smarts). 🕯️';
    pushLog(next, msg, 'good');
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'sangoma_bones') {
    const fee = randInt(800, 3800);
    next.money += fee;
    next.reputation = clamp((next.reputation ?? 50) + 6);
    msg = `Threw the bones for three worried clients — guidance brought them peace (+${fmtR(fee)}, +6 Respect). 🦴`;
    pushLog(next, msg, 'good', [{ label: `+${fmtR(fee)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'sangoma_muthi') {
    const fee = randInt(600, 2200);
    next.money += fee;
    next.stats.health = clamp(next.stats.health + 6);
    next.reputation = clamp((next.reputation ?? 50) + 4);
    msg = `Mixed authentic traditional muthi herbs for the community (+${fmtR(fee)}, +6 Health). 🌿`;
    pushLog(next, msg, 'good');
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'sangoma_scam') {
    const exposed = Math.random() < 0.45;
    if (exposed) {
      next.reputation = clamp((next.reputation ?? 50) - 22);
      next.money = Math.max(0, next.money - 2500);
      msg = 'SCANDAL! Exposed as a fake healer selling tap water on TikTok (-22 Respect, -R2,500 fine)! ⚠️';
      tone = 'bad';
    } else {
      const cash = randInt(6000, 14000);
      next.money += cash;
      msg = `Sold overpriced "lucky water" bottles without getting caught (+${fmtR(cash)}). 😬`;
      tone = 'normal';
    }
    pushLog(next, msg, tone);
    return { state: next, ok: true, msg, tone };
  }

  // --- PASTOR / PROPHET ---
  if (actionId === 'pastor_join') {
    next.job = {
      id: 'pastor_prophet',
      title: 'Pastor / Prophet',
      workplace: 'Garage Fellowship Church',
      monthlySalary: 16000,
      hoursPerWeek: 36,
      promotions: 0,
      sector: 'Community',
    };
    msg = 'Opened my first small church in the family garage — 14 members attended! ⛪';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'pastor_preach') {
    const tithes = randInt(2500, 14000) + (next.reputation ?? 50) * 120;
    next.money += tithes;
    next.reputation = clamp((next.reputation ?? 50) + 5);
    msg = `Preached a fiery Sunday service — congregation grew and gave ${fmtR(tithes)} in tithes! 📖`;
    pushLog(next, msg, 'good', [{ label: `+${fmtR(tithes)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'pastor_tv') {
    if (next.money < 8000) return { state: prev, ok: false, msg: 'Need R8,000 to launch Prophetic TV channel.', tone: 'bad' };
    next.money -= 8000;
    const offerings = randInt(18000, 52000);
    next.money += offerings;
    next.reputation = clamp((next.reputation ?? 50) + 12);
    msg = `Launched my own Prophetic TV Channel (-R8,000 setup) — viewers sent ${fmtR(offerings)} in seed offerings! 📺`;
    pushLog(next, msg, 'milestone', [{ label: `+${fmtR(offerings - 8000)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'pastor_steal') {
    const caught = Math.random() < 0.45;
    if (caught) {
      next.reputation = clamp((next.reputation ?? 50) - 35);
      next.money = Math.max(0, next.money - 10000);
      next.hasCriminalRecord = true;
      msg = 'CHURCH SCANDAL! Deacon caught me stealing offering money — headlines exploded & criminal record added! 🚨';
      tone = 'bad';
    } else {
      const cash = randInt(18000, 42000);
      next.money += cash;
      msg = `Quietly siphoned ${fmtR(cash)} from the Sunday offering basket... nobody checked the books. 😬`;
      tone = 'normal';
    }
    pushLog(next, msg, tone);
    return { state: next, ok: true, msg, tone };
  }

  // --- POLICE / METRO ---
  if (actionId === 'cop_join_saps' || actionId === 'cop_join_metro') {
    const isMetro = actionId === 'cop_join_metro';
    next.job = {
      id: isMetro ? 'metro_police' : 'police_officer',
      title: isMetro ? 'Metro Police Officer' : 'Police Officer',
      workplace: isMetro ? 'JMPD / TMPD Metro Roads' : 'SAPS Pretoria Central',
      monthlySalary: isMetro ? 15800 : 16500,
      hoursPerWeek: 44,
      promotions: 0,
      sector: 'Public Service',
    };
    msg = isMetro
      ? 'Joined Metro Police (JMPD/TMPD) on R15,800/mo! 🚓'
      : 'Swore in as a SAPS Police Officer on R16,500/mo! 👮';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'cop_patrol_clean') {
    next.reputation = clamp((next.reputation ?? 50) + 6);
    next.workPerformance = clamp((next.workPerformance ?? 70) + 8);
    next.money += 1200;
    msg = 'Completed a clean shift patrol — kept the streets safe & earned R1,200 overtime (+8 Performance). 🛡️';
    pushLog(next, msg, 'good');
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'cop_bribe') {
    const caught = Math.random() < 0.35;
    if (caught) {
      next.job = null;
      next.reputation = clamp((next.reputation ?? 50) - 25);
      next.hasCriminalRecord = true;
      msg = 'BUSTED by internal affairs taking a roadblock bribe! Fired & criminal record added. 🚨';
      tone = 'bad';
    } else {
      const cash = randInt(800, 2600);
      next.money += cash;
      next.policeBribeCount = (next.policeBribeCount ?? 0) + 1;
      msg = `Accepted a "cooldrink" bribe at the roadblock (+${fmtR(cash)} cash). 🥤`;
      tone = 'normal';
    }
    pushLog(next, msg, tone);
    return { state: next, ok: true, msg, tone };
  }
  if (actionId === 'cop_detective') {
    next.job = {
      id: 'saps_detective',
      title: 'SAPS Detective',
      workplace: 'Gauteng Organized Crime Unit',
      monthlySalary: 28000,
      hoursPerWeek: 48,
      promotions: 1,
      sector: 'Public Service',
    };
    next.reputation = clamp((next.reputation ?? 50) + 10);
    msg = 'PROMOTED to SAPS Detective on R28,000/mo! 🕵️';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }

  // --- TEACHER / NURSE ---
  if (actionId === 'pub_join_teacher' || actionId === 'pub_join_nurse') {
    const isTeacher = actionId === 'pub_join_teacher';
    next.job = {
      id: isTeacher ? 'teacher' : 'nurse',
      title: isTeacher ? 'High School Teacher' : 'Registered Nurse',
      workplace: isTeacher ? 'Township Public High School' : 'Steve Biko Academic Hospital',
      monthlySalary: isTeacher ? 21500 : 23500,
      hoursPerWeek: isTeacher ? 40 : 45,
      promotions: 0,
      sector: isTeacher ? 'Education' : 'Healthcare',
    };
    msg = isTeacher
      ? 'Started teaching packed Grade 10–12 classes (R21,500/mo)! 📚'
      : 'Started ward shifts as a Registered Nurse (R23,500/mo)! 🩺';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'pub_work_shift') {
    const ot = randInt(1200, 3200);
    next.money += ot;
    next.stats.health = clamp(next.stats.health - 6);
    next.stats.happiness = clamp(next.stats.happiness - 7);
    next.workPerformance = clamp((next.workPerformance ?? 70) + 8);
    msg = `Pulled a brutal double shift (+${fmtR(ot)} overtime, feeling burnout -6 Health / -7 Happiness). ⏰`;
    pushLog(next, msg, 'normal');
    return { state: next, ok: true, msg, tone: 'normal' };
  }
  if (actionId === 'pub_strike') {
    const won = Math.random() < 0.6;
    if (won && next.job) {
      next.job.monthlySalary = Math.round(next.job.monthlySalary * 1.12);
      next.stats.happiness = clamp(next.stats.happiness + 10);
      msg = `Union strike worked! Salary raised +12% to ${fmtR(next.job.monthlySalary)}/mo! 🪧`;
      tone = 'milestone';
    } else {
      next.workPerformance = clamp((next.workPerformance ?? 70) - 10);
      next.stats.happiness = clamp(next.stats.happiness - 5);
      msg = 'Strike stalled with no pay increase — management issued a stern warning.';
      tone = 'bad';
    }
    pushLog(next, msg, tone);
    return { state: next, ok: true, msg, tone };
  }
  if (actionId === 'pub_promote') {
    const isNurse = next.job?.id === 'nurse';
    next.job = {
      id: isNurse ? 'nurse' : 'teacher',
      title: isNurse ? 'Senior Hospital Matron' : 'Head of Department (HOD)',
      workplace: isNurse ? 'Provincial Hospital' : 'Gauteng Public High',
      monthlySalary: isNurse ? 36000 : 34000,
      hoursPerWeek: 45,
      promotions: (next.job?.promotions ?? 0) + 1,
      sector: isNurse ? 'Healthcare' : 'Education',
    };
    msg = `Promoted to ${next.job.title} earning ${fmtR(next.job.monthlySalary)}/mo! 📈`;
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'pub_rest') {
    next.stats.health = clamp(next.stats.health + 12);
    next.stats.happiness = clamp(next.stats.happiness + 14);
    msg = 'Took a mental health day away from burnout (+12 Health, +14 Happiness). ☕';
    pushLog(next, msg, 'good');
    return { state: next, ok: true, msg, tone: 'good' };
  }

  // --- MODEL / INFLUENCER ---
  if (actionId === 'model_join') {
    next.job = {
      id: 'fashion_model',
      title: 'Model / Influencer',
      workplace: 'Sandton, SA Fashion Week & Mr/Miss SA',
      monthlySalary: 24000,
      hoursPerWeek: 30,
      promotions: 0,
      sector: 'Entertainment',
    };
    msg = 'Signed with a Sandton agency as a Model / Influencer! 📸';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'model_casting') {
    const pay = randInt(4000, 14000);
    next.money += pay;
    next.actorFame = clamp((next.actorFame ?? 0) + 6);
    msg = `Booked a commercial photoshoot in Sandton (+${fmtR(pay)}, +6 Fame)! 📸`;
    pushLog(next, msg, 'good', [{ label: `+${fmtR(pay)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'model_safw') {
    const pay = randInt(12000, 32000);
    next.money += pay;
    next.actorFame = clamp((next.actorFame ?? 0) + 12);
    next.reputation = clamp((next.reputation ?? 50) + 8);
    msg = `Walked the main runway at SA Fashion Week (+${fmtR(pay)}, +12 Fame)! 👗`;
    pushLog(next, msg, 'milestone', [{ label: `+${fmtR(pay)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'model_pageant') {
    const won = Math.random() < 0.35 || next.stats.looks >= 80;
    if (won) {
      next.money += 150000;
      next.actorFame = clamp((next.actorFame ?? 0) + 30);
      next.reputation = clamp((next.reputation ?? 50) + 25);
      msg = 'CROWNED MR / MISS SOUTH AFRICA! Won R150,000 + national stardom! 👑🇿🇦';
      tone = 'milestone';
    } else {
      next.actorFame = clamp((next.actorFame ?? 0) + 8);
      msg = 'Made the Top 10 at Mr / Miss SA — great publicity (+8 Fame)! ✨';
      tone = 'good';
    }
    pushLog(next, msg, tone);
    return { state: next, ok: true, msg, tone };
  }
  if (actionId === 'model_brand') {
    const brand = SA_LOCAL_BRANDS[randInt(0, SA_LOCAL_BRANDS.length - 1)];
    const pay = randInt(9000, 28000);
    next.money += pay;
    msg = `Signed a local SA influencer campaign with ${brand} (+${fmtR(pay)})! 🤝`;
    pushLog(next, msg, 'milestone', [{ label: `+${fmtR(pay)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'milestone' };
  }

  // --- ACTOR ---
  if (actionId === 'actor_join') {
    next.job = {
      id: 'soap_actor',
      title: 'Prime-Time Actor',
      workplace: 'SABC / e.tv Soapies',
      monthlySalary: 28000,
      hoursPerWeek: 42,
      promotions: 0,
      sector: 'Entertainment',
    };
    msg = 'Cast in a prime-time SA soapie (R28,000/mo)! 🎭';
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'actor_audition') {
    const pay = randInt(3500, 12000);
    next.money += pay;
    next.actorFame = clamp((next.actorFame ?? 0) + 8);
    msg = `Nailed an audition at Mzansi Magic (+${fmtR(pay)} call-back fee, +8 Fame)! 🎬`;
    pushLog(next, msg, 'good');
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'actor_scene') {
    const pay = randInt(8000, 25000);
    next.money += pay;
    next.actorFame = clamp((next.actorFame ?? 0) + 10);
    msg = `Filmed a blockbuster dramatic scene in Joburg (+${fmtR(pay)}, +10 Fame)! 🎥`;
    pushLog(next, msg, 'milestone');
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'actor_saftas') {
    next.actorFame = clamp((next.actorFame ?? 0) + 12);
    next.stats.happiness = clamp(next.stats.happiness + 10);
    msg = 'Stepped onto the SAFTAs red carpet under flashing cameras (+12 Fame)! 🏆';
    pushLog(next, msg, 'good');
    return { state: next, ok: true, msg, tone: 'good' };
  }

  // --- FREE INFLUENCER ---
  if (actionId === 'inf_viral') {
    const gain = randInt(1200, 18000);
    const cash = randInt(600, 6500);
    if (next.tiktok) next.tiktok.followers += gain;
    next.money += cash;
    next.musicFame = clamp((next.musicFame ?? 0) + 4);
    msg = `Posted a viral Mzansi TikTok (+${gain.toLocaleString()} followers, +${fmtR(cash)} creator payout)! 📱`;
    pushLog(next, msg, 'good', [{ label: `+${fmtR(cash)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'good' };
  }
  if (actionId === 'inf_brand') {
    const brand = SA_LOCAL_BRANDS[randInt(0, SA_LOCAL_BRANDS.length - 1)];
    const cash = randInt(2500, 14000);
    next.money += cash;
    msg = `Closed a sponsored reel with ${brand} (+${fmtR(cash)})! 🤝`;
    pushLog(next, msg, 'milestone', [{ label: `+${fmtR(cash)}`, positive: true }]);
    return { state: next, ok: true, msg, tone: 'milestone' };
  }
  if (actionId === 'inf_cancel') {
    const survived = Math.random() < 0.5;
    if (survived) {
      next.money += 4500;
      msg = 'Clapped back cleanly during cancel culture drama — fans respected it (+R4,500 engagement)! 🔥';
      tone = 'good';
    } else {
      if (next.tiktok) next.tiktok.followers = Math.max(0, next.tiktok.followers - 3500);
      next.reputation = clamp((next.reputation ?? 50) - 12);
      msg = 'Cancelled on SA Twitter/X for 48 hours (-3,500 followers, -12 Rep)! 😬';
      tone = 'bad';
    }
    pushLog(next, msg, tone);
    return { state: next, ok: true, msg, tone };
  }

  return { state: prev, ok: false, msg: 'Action unavailable.', tone: 'normal' };
}
