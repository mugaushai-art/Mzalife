import { MZANSI_DILEMMAS, PASSIVE_YEAR_EVENTS } from './events';
import {
  ARCHETYPE_PRESETS,
  CAREERS,
  DEGREES,
  HAIR_COLORS,
  PROVINCES,
  SA_FIRST_NAMES_FEMALE,
  SA_FIRST_NAMES_MALE,
  SA_HEIRLOOMS,
  SA_LANGUAGES,
  SA_SURNAMES,
  SIDE_HUSTLES,
  SKIN_TONES,
} from './saData';
import {
  CharacterAppearance,
  DegreeProgram,
  Gender,
  InvestmentHolding,
  JobOption,
  JournalEntry,
  LifeEventDilemma,
  LifeRecord,
  LifeStage,
  NPC,
  PlayerCharacter,
  PropertyItem,
  ProvinceId,
  VehicleItem,
} from './types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function clamp(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function formatZAR(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = abs.toLocaleString('en-ZA');
  return amount < 0 ? `-R ${formatted}` : `R ${formatted}`;
}

export function getLifeStage(age: number): LifeStage {
  if (age <= 4) return 'Infant';
  if (age <= 12) return 'Child';
  if (age <= 18) return 'Teen';
  if (age <= 34) return 'Young Adult';
  if (age <= 59) return 'Adult';
  return 'Senior';
}

export function randomAppearance(gender: Gender): CharacterAppearance {
  const stylesFemale: CharacterAppearance['hairStyle'][] = ['braids', 'afro', 'long', 'bob'];
  const stylesMale: CharacterAppearance['hairStyle'][] = ['short', 'fade', 'afro', 'braids'];
  return {
    skinTone: pick(SKIN_TONES),
    hairColor: pick(HAIR_COLORS),
    hairStyle: gender === 'Female' ? pick(stylesFemale) : pick(stylesMale),
    hasGlasses: Math.random() < 0.22,
  };
}

function makeNpc(
  role: NPC['role'],
  lastName: string,
  age: number,
  gender?: Gender,
  baseAppearance?: CharacterAppearance
): NPC {
  const g = gender ?? (Math.random() > 0.5 ? 'Female' : 'Male');
  const first = g === 'Female' ? pick(SA_FIRST_NAMES_FEMALE) : pick(SA_FIRST_NAMES_MALE);
  const occupations = [
    'Teacher', 'Nurse', 'Accountant', 'Sales Rep', 'Driver', 'Small Business Owner',
    'Civil Servant', 'Engineer', 'Chef', 'Pharmacist', 'Graphic Designer',
  ];
  return {
    id: `npc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: `${first} ${lastName}`,
    role,
    age,
    gender: g,
    relationship: randInt(58, 92),
    alive: true,
    occupation: age < 18 ? 'Scholar' : age > 64 ? 'Retired' : pick(occupations),
    appearance: {
      skinTone: baseAppearance ? baseAppearance.skinTone : pick(SKIN_TONES),
      hairColor: pick(HAIR_COLORS),
      hairStyle: g === 'Female' ? pick(['braids', 'afro', 'long', 'bob']) : pick(['short', 'fade', 'afro']),
      hasGlasses: Math.random() < 0.25,
    },
  };
}

export function calculateNetWorth(player: PlayerCharacter): number {
  const propSum = player.properties.reduce((acc, p) => acc + p.currentValue, 0);
  const vehSum = player.vehicles.reduce((acc, v) => acc + Math.round(v.price * Math.max(0.25, 1 - v.ageYears * 0.08)), 0);
  const invSum = player.investments.reduce((acc, i) => acc + i.currentValue, 0);
  const heirSum = (player.heirlooms ?? []).reduce((acc, h) => acc + h.value, 0);
  return Math.round(player.bankBalance + propSum + vehSum + invSum + heirSum - player.studentDebt);
}

export interface CreateCharacterOptions {
  firstName?: string;
  lastName?: string;
  gender?: Gender;
  provinceId?: ProvinceId;
  city?: string;
  startAge?: number;
  skinTone?: string;
  hairStyle?: CharacterAppearance['hairStyle'];
}

export function createNewLife(opts: CreateCharacterOptions = {}): PlayerCharacter {
  const provinceIds = Object.keys(PROVINCES) as ProvinceId[];
  const provinceId = opts.provinceId ?? pick(provinceIds);
  const prov = PROVINCES[provinceId];
  const city = opts.city && prov.cities.includes(opts.city) ? opts.city : pick(prov.cities);
  const gender: Gender = opts.gender ?? (Math.random() > 0.5 ? 'Female' : 'Male');
  const firstName =
    opts.firstName?.trim() ||
    (gender === 'Female' ? pick(SA_FIRST_NAMES_FEMALE) : pick(SA_FIRST_NAMES_MALE));
  const lastName = opts.lastName?.trim() || pick(SA_SURNAMES);

  const startAge = opts.startAge ?? 0;
  const currentYear = 2026;
  const birthYear = currentYear - startAge;

  const socioRoll = Math.random();
  const socioeconomicStart: PlayerCharacter['socioeconomicStart'] =
    socioRoll < 0.42 ? 'Working Class' : socioRoll < 0.85 ? 'Middle Class' : 'Affluent';

  const appearance = randomAppearance(gender);
  if (opts.skinTone) appearance.skinTone = opts.skinTone;
  if (opts.hairStyle) appearance.hairStyle = opts.hairStyle;

  const mother = makeNpc('Mother', lastName, startAge + randInt(22, 34), 'Female', appearance);
  const father = makeNpc('Father', lastName, startAge + randInt(24, 38), 'Male', appearance);
  const npcs: NPC[] = [mother, father];

  if (Math.random() > 0.38) {
    const sibAge = Math.max(0, startAge + randInt(-4, 6));
    npcs.push(makeNpc('Sibling', lastName, sibAge, undefined, appearance));
  }
  npcs.push(makeNpc('Friend', pick(SA_SURNAMES), Math.max(2, startAge)));

  const hospital = pick(prov.hospitals);
  const language = pick(SA_LANGUAGES);

  let startBalance = socioeconomicStart === 'Affluent' ? 18000 : socioeconomicStart === 'Middle Class' ? 3500 : 400;
  let education: PlayerCharacter['education'] = {
    level: 'None',
    institution: 'Home',
    yearsCompleted: 0,
    yearsRequired: 5,
    annualFee: 0,
    performance: 75,
  };
  let hasMatric = false;
  let completedDegrees: string[] = [];
  let job: PlayerCharacter['job'] = null;
  const badges: string[] = [];

  if (startAge === 0) {
    startBalance = 0;
  } else if (startAge >= 13 && startAge <= 17) {
    education = {
      level: 'High School',
      institution: pick(prov.highSchools),
      yearsCompleted: startAge - 13,
      yearsRequired: 5,
      annualFee: 0,
      performance: randInt(60, 88),
    };
  } else if (startAge >= 18) {
    hasMatric = true;
    badges.push('matric_pass');
    if (startAge >= 22) {
      const deg = pick(DEGREES.slice(0, 6));
      completedDegrees = [deg.name];
      badges.push('uni_grad');
      const matchedJob = CAREERS.find((c) => c.requiredCategory === deg.category) ?? CAREERS[3];
      job = {
        id: matchedJob.id,
        title: matchedJob.title,
        sector: matchedJob.sector,
        company: matchedJob.company,
        annualSalary: matchedJob.annualSalary,
        yearsInRole: startAge >= 30 ? 4 : 1,
        level: startAge >= 40 ? 2 : 0,
        promotionTitles: matchedJob.promotionTitles,
        performance: 75,
        fameBoost: matchedJob.fameBoost ?? 0,
        stressLevel: matchedJob.stressLevel,
      };
      startBalance = startAge >= 45 ? randInt(180000, 520000) : randInt(22000, 75000);
    }
  }

  const journal: JournalEntry[] = [
    {
      id: `j_${Date.now()}_0`,
      age: startAge,
      year: currentYear,
      text:
        startAge === 0
          ? `Born in ${city}, ${prov.name} at ${hospital}. Your home language is ${language}, and your parents ${mother.name} and ${father.name} couldn’t be prouder.`
          : `You begin your story in ${city}, ${prov.name} at age ${startAge}. Born at ${hospital} into a ${socioeconomicStart.toLowerCase()} ${language}-speaking household.`,
      tone: 'milestone',
      category: 'Origins',
    },
  ];

  return {
    id: `life_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    firstName,
    lastName,
    gender,
    age: startAge,
    birthYear,
    currentYear,
    provinceId,
    city,
    birthHospital: hospital,
    homeLanguage: language,
    socioeconomicStart,
    appearance,
    stats: {
      happiness: randInt(68, 92),
      health: randInt(74, 96),
      smarts: startAge >= 15 ? randInt(58, 86) : randInt(48, 85),
      looks: randInt(52, 88),
      fame: 0,
      karma: 10,
    },
    bankBalance: startBalance,
    studentDebt: 0,
    hasMedicalAid: socioeconomicStart !== 'Working Class' || startAge >= 24,
    hasSolarInverter: startAge >= 45,
    hasMatric,
    completedDegrees,
    education,
    job,
    activeHustles: [],
    vehicles: [],
    properties: [],
    investments: [],
    heirlooms: [],
    pendingHeirloom: true,
    npcs,
    flags: startAge >= 45 ? ['SOLAR_INSTALLED'] : [],
    earnedBadges: badges,
    inPrisonYearsLeft: 0,
    criminalRecord: [],
    journal,
    alive: true,
    peakNetWorth: startBalance,
    peakSalary: job ? job.annualSalary : 0,
    totalYearsWorked: job ? Math.max(1, startAge - 22) : 0,
    generation: 1,
  };
}

export function createPresetLife(presetId: string): PlayerCharacter {
  const preset = ARCHETYPE_PRESETS.find((p) => p.id === presetId) ?? ARCHETYPE_PRESETS[0];
  return createNewLife({
    firstName: preset.firstName,
    lastName: preset.lastName,
    gender: preset.gender,
    provinceId: preset.provinceId,
    city: preset.city,
    startAge: preset.startAge,
  });
}

export function createChildLegacyLife(parent: PlayerCharacter, child: NPC): PlayerCharacter {
  const parts = child.name.split(' ');
  const firstName = parts[0] || 'Kagiso';
  const lastName = parts.slice(1).join(' ') || parent.lastName;
  const inheritance = Math.max(0, Math.round(calculateNetWorth(parent) * 0.85)); // After estate duty

  const next = createNewLife({
    firstName,
    lastName,
    gender: child.gender,
    provinceId: parent.provinceId,
    city: parent.city,
    startAge: Math.min(45, Math.max(18, child.age)),
    skinTone: child.appearance.skinTone,
    hairStyle: child.appearance.hairStyle,
  });

  next.bankBalance += inheritance;
  next.generation = parent.generation + 1;
  next.peakNetWorth = Math.max(next.bankBalance, next.peakNetWorth);
  next.journal = [
    {
      id: `j_inherit_${Date.now()}`,
      age: next.age,
      year: next.currentYear,
      text: `Generation ${next.generation}: Following the passing of ${parent.firstName} ${parent.lastName}, you inherited ${formatZAR(inheritance)} and carry the family legacy forward in ${next.city}.`,
      tone: 'milestone',
      category: 'Legacy',
    },
  ];
  return next;
}

export interface AdvanceYearResult {
  player: PlayerCharacter;
  pendingDilemma: LifeEventDilemma | null;
}

export function advanceYear(
  prev: PlayerCharacter,
  seenDilemmaIds: string[]
): AdvanceYearResult {
  if (!prev.alive) return { player: prev, pendingDilemma: null };

  const p: PlayerCharacter = structuredClone(prev);
  p.age += 1;
  p.currentYear += 1;
  const logs: JournalEntry[] = [];
  const pushLog = (text: string, tone: JournalEntry['tone'] = 'neutral', category = 'Life') => {
    logs.push({
      id: `j_${p.currentYear}_${Math.random().toString(36).slice(2, 7)}`,
      age: p.age,
      year: p.currentYear,
      text,
      tone,
      category,
    });
  };

  const prov = PROVINCES[p.provinceId];

  // 1. Prison handling
  if (p.inPrisonYearsLeft > 0) {
    p.inPrisonYearsLeft -= 1;
    p.stats.happiness = clamp(p.stats.happiness - 7);
    p.stats.health = clamp(p.stats.health - 4);
    if (p.inPrisonYearsLeft === 0) {
      pushLog('You completed your sentence at Pollsmoor Correctional Centre and stepped back into the South African sunshine.', 'milestone', 'Justice');
    } else {
      pushLog(`Served another year inside. ${p.inPrisonYearsLeft} year(s) left on your sentence.`, 'warning', 'Justice');
    }
  }

  // 2. Education progression
  if (p.inPrisonYearsLeft === 0) {
    if (p.age === 3 && p.education.level === 'None') {
      p.education = {
        level: 'Creche',
        institution: `${p.city} Little Stars Crèche`,
        yearsCompleted: 0,
        yearsRequired: 3,
        annualFee: 0,
        performance: 75,
      };
      pushLog(`Started crèche at ${p.education.institution}.`, 'positive', 'Education');
    } else if (p.age === 6) {
      p.education = {
        level: 'Primary School',
        institution: `${p.city} Primary School`,
        yearsCompleted: 0,
        yearsRequired: 7,
        annualFee: 0,
        performance: clamp(p.stats.smarts + 10),
      };
      pushLog(`Put on your new school shoes for Grade 1 at ${p.education.institution}.`, 'milestone', 'Education');
    } else if (p.age === 13) {
      p.education = {
        level: 'High School',
        institution: pick(prov.highSchools),
        yearsCompleted: 0,
        yearsRequired: 5,
        annualFee: 0,
        performance: clamp(p.stats.smarts + 8),
      };
      pushLog(`Entered Grade 8 at ${p.education.institution}!`, 'milestone', 'Education');
    } else if (p.education.level !== 'None') {
      p.education.yearsCompleted += 1;

      if (p.education.level === 'University' || p.education.level === 'TVET College') {
        if (p.education.funding === 'Cash') {
          if (p.bankBalance >= p.education.annualFee) {
            p.bankBalance -= p.education.annualFee;
          } else {
            p.studentDebt += p.education.annualFee;
            pushLog(`Short on cash for fees — added ${formatZAR(p.education.annualFee)} to student debt.`, 'warning', 'Education');
          }
        } else if (p.education.funding === 'Student Loan') {
          p.studentDebt += p.education.annualFee;
        }
        p.stats.smarts = clamp(p.stats.smarts + randInt(2, 4));
      }

      if (p.education.yearsCompleted >= p.education.yearsRequired) {
        if (p.education.level === 'High School') {
          const passed = p.stats.smarts >= 28 || Math.random() > 0.15;
          p.hasMatric = passed;
          if (passed) {
            const exemption = p.stats.smarts >= 55 ? 'with a Bachelor’s University Exemption' : 'with a National Senior Certificate';
            pushLog(`Matric Results Day! You passed Matric ${exemption}!`, 'milestone', 'Education');
            if (!p.earnedBadges.includes('matric_pass')) p.earnedBadges.push('matric_pass');
          } else {
            pushLog('Tough Matric results — you didn’t clear Maths and need a rewrite or trade path.', 'danger', 'Education');
          }
          p.education = { level: 'None', institution: 'Graduated', yearsCompleted: 0, yearsRequired: 0, annualFee: 0, performance: 0 };
        } else if (p.education.level === 'University' || p.education.level === 'TVET College') {
          const degName = p.education.programName || 'Qualification';
          p.completedDegrees.push(degName);
          if (!p.earnedBadges.includes('uni_grad')) p.earnedBadges.push('uni_grad');
          pushLog(`Graduation Day! You walked the stage at ${p.education.institution} with your ${degName}.`, 'milestone', 'Education');
          p.stats.happiness = clamp(p.stats.happiness + 10);
          p.education = { level: 'None', institution: 'Graduated', yearsCompleted: 0, yearsRequired: 0, annualFee: 0, performance: 0 };
        }
      }
    }
  }

  // 3. Job Income, Promotions, Taxes (SARS), and Expenses
  let annualNetCashflow = 0;

  if (p.job && p.inPrisonYearsLeft === 0) {
    p.job.yearsInRole += 1;
    p.totalYearsWorked += 1;

    // Effective SARS progressive approximation
    const gross = p.job.annualSalary;
    const taxRate = gross < 120000 ? 0.04 : gross < 300000 ? 0.16 : gross < 650000 ? 0.25 : 0.34;
    const netSalary = Math.round(gross * (1 - taxRate));
    annualNetCashflow += netSalary;

    if (p.job.fameBoost > 0) {
      p.stats.fame = clamp(p.stats.fame + randInt(1, Math.max(2, Math.round(p.job.fameBoost * 0.6))));
    }

    // Promotion check
    if (p.job.yearsInRole >= 3 && p.job.level < p.job.promotionTitles.length - 1 && p.job.performance >= 65) {
      if (Math.random() < 0.52) {
        p.job.level += 1;
        p.job.yearsInRole = 0;
        p.job.title = p.job.promotionTitles[p.job.level];
        const raise = Math.round(p.job.annualSalary * randInt(18, 32) / 100);
        p.job.annualSalary += raise;
        p.stats.happiness = clamp(p.stats.happiness + 8);
        pushLog(`Promoted to ${p.job.title} at ${p.job.company}! New salary: ${formatZAR(p.job.annualSalary)}/yr.`, 'positive', 'Career');
      }
    }

    // Small COLA raise
    p.job.annualSalary = Math.round(p.job.annualSalary * 1.045);
    p.peakSalary = Math.max(p.peakSalary, p.job.annualSalary);

    // Stress effect
    if (p.job.stressLevel >= 4) {
      p.stats.health = clamp(p.stats.health - 1);
    }
  }

  // Side hustles
  if (p.activeHustles.length > 0 && p.inPrisonYearsLeft === 0) {
    for (const hId of p.activeHustles) {
      const hustle = SIDE_HUSTLES.find((s) => s.id === hId);
      if (!hustle) continue;
      const profit = randInt(hustle.annualProfitRange[0], hustle.annualProfitRange[1]);
      annualNetCashflow += profit;
      if (profit < 0) {
        pushLog(`Your ${hustle.name} side hustle took a knock (${formatZAR(profit)}).`, 'warning', 'Hustle');
      } else if (profit > 100000) {
        pushLog(`${hustle.name} boomed this year, netting ${formatZAR(profit)}!`, 'positive', 'Hustle');
      }
    }
  }

  // Vehicles upkeep & taxi revenue
  for (const veh of p.vehicles) {
    veh.ageYears += 1;
    veh.condition = clamp(veh.condition - randInt(3, 8));
    annualNetCashflow -= veh.annualUpkeep;
    if (veh.isCommercial && veh.annualIncome) {
      const taxiProfit = randInt(Math.round(veh.annualIncome * 0.7), Math.round(veh.annualIncome * 1.2));
      annualNetCashflow += taxiProfit;
    }
  }

  // Properties appreciation & rent
  for (const prop of p.properties) {
    const appreciation = 1 + randInt(3, 8) / 100;
    prop.currentValue = Math.round(prop.currentValue * appreciation);
    annualNetCashflow -= prop.annualUpkeep;
    if (prop.isRentedOut) {
      annualNetCashflow += prop.annualRentIncome;
    }
  }

  // Investments growth
  for (const inv of p.investments) {
    const swing = (Math.random() * 2 - 0.85) * inv.volatility;
    const rate = inv.expectedReturn + swing;
    inv.currentValue = Math.max(0, Math.round(inv.currentValue * (1 + rate)));
  }

  // Adult Living Expenses & Student Loan Repayment
  if (p.age >= 19 && p.inPrisonYearsLeft === 0) {
    const ownsHome = p.properties.some((pr) => !pr.isRentedOut);
    const rent = ownsHome ? 0 : Math.round(52000 * prov.costOfLivingMultiplier);
    const groceriesAndUtilities = Math.round(32000 * prov.costOfLivingMultiplier);
    const medicalAidFee = p.hasMedicalAid ? 26000 : 0;
    const livingCost = rent + groceriesAndUtilities + medicalAidFee;
    annualNetCashflow -= livingCost;

    if (p.studentDebt > 0) {
      const payment = Math.min(p.studentDebt, Math.max(6000, Math.round(p.studentDebt * 0.14)));
      if (p.bankBalance + annualNetCashflow > payment) {
        p.studentDebt -= payment;
        annualNetCashflow -= payment;
      } else {
        p.studentDebt = Math.round(p.studentDebt * 1.07); // Interest
      }
    }
  }

  p.bankBalance += annualNetCashflow;

  // 4. NPC aging & family milestones
  for (const npc of p.npcs) {
    if (!npc.alive) continue;
    npc.age += 1;
    if (npc.age > 68 && Math.random() < (npc.age - 64) * 0.024) {
      npc.alive = false;
      p.stats.happiness = clamp(p.stats.happiness - 18);
      pushLog(`Heartbreaking news: your ${npc.role.toLowerCase()}, ${npc.name}, passed away peacefully at age ${npc.age}.`, 'danger', 'Family');
    }
  }

  // Natural health & age curve
  if (p.age > 55) {
    p.stats.health = clamp(p.stats.health - randInt(1, 3));
  }
  if (p.age > 45) {
    p.stats.looks = clamp(p.stats.looks - randInt(0, 2));
  }

  // Passive flavor log if not too noisy
  const matchingPassives = PASSIVE_YEAR_EVENTS.filter((e) => p.age >= e.minAge && p.age <= e.maxAge);
  if (matchingPassives.length > 0 && Math.random() < 0.65) {
    const ev = pick(matchingPassives);
    pushLog(ev.text, ev.tone, 'Mzansi');
    if (ev.statDeltas) {
      if (ev.statDeltas.happiness) p.stats.happiness = clamp(p.stats.happiness + ev.statDeltas.happiness);
      if (ev.statDeltas.health) p.stats.health = clamp(p.stats.health + ev.statDeltas.health);
      if (ev.statDeltas.smarts) p.stats.smarts = clamp(p.stats.smarts + ev.statDeltas.smarts);
      if (ev.statDeltas.looks) p.stats.looks = clamp(p.stats.looks + ev.statDeltas.looks);
    }
  }

  // Periodic SA heirloom chance
  if (!p.pendingHeirloom && p.age >= 6 && Math.random() < 0.14) {
    p.pendingHeirloom = true;
  }

  // Update badges & peaks
  const nw = calculateNetWorth(p);
  p.peakNetWorth = Math.max(p.peakNetWorth, nw);
  if (nw >= 1000000 && !p.earnedBadges.includes('millionaire_zar')) p.earnedBadges.push('millionaire_zar');
  if (nw >= 10000000 && !p.earnedBadges.includes('sandton_tycoon')) p.earnedBadges.push('sandton_tycoon');
  if (p.stats.fame >= 60 && !p.earnedBadges.includes('amapiano_star')) p.earnedBadges.push('amapiano_star');
  if (p.age >= 100 && !p.earnedBadges.includes('centenarian')) p.earnedBadges.push('centenarian');

  // 5. Mortality Check
  let died = false;
  let deathCause = '';
  if (p.stats.health <= 0) {
    died = true;
    deathCause = 'Heart failure following severe poor health';
  } else if (p.age >= 72) {
    const mortalityChance = (p.age - 70) * 0.016 + (100 - p.stats.health) * 0.003;
    if (Math.random() < mortalityChance || p.age >= 106) {
      died = true;
      deathCause = p.age >= 95 ? 'Peacefully in sleep of old age' : 'Natural causes';
    }
  }

  if (died) {
    p.alive = false;
    p.causeOfDeath = deathCause;
    pushLog(`${p.firstName} ${p.lastName} passed away at age ${p.age} (${deathCause}).`, 'danger', 'Obituary');
    p.journal = [...logs, ...p.journal];
    return { player: p, pendingDilemma: null };
  }

  // 6. Pick a fresh South African Dilemma (~55% chance per year after age 4)
  let pendingDilemma: LifeEventDilemma | null = null;
  if (p.age >= 4 && p.inPrisonYearsLeft === 0 && Math.random() < 0.62) {
    const eligible = MZANSI_DILEMMAS.filter(
      (d) =>
        p.age >= d.minAge &&
        p.age <= d.maxAge &&
        (!d.condition || d.condition(p)) &&
        !seenDilemmaIds.includes(d.id)
    );
    const pool =
      eligible.length > 0
        ? eligible
        : MZANSI_DILEMMAS.filter((d) => p.age >= d.minAge && p.age <= d.maxAge && (!d.condition || d.condition(p)));
    if (pool.length > 0) {
      pendingDilemma = pick(pool);
    }
  }

  if (logs.length === 0) {
    pushLog(`Turned ${p.age} in ${p.city}, ${prov.name}.`, 'neutral', 'Birthday');
  }

  p.journal = [...logs, ...p.journal];
  return { player: p, pendingDilemma };
}

export function applyDilemmaChoice(
  prev: PlayerCharacter,
  dilemma: LifeEventDilemma,
  choiceId: string
): PlayerCharacter {
  const p: PlayerCharacter = structuredClone(prev);
  const choice = dilemma.choices.find((c) => c.id === choiceId);
  if (!choice) return p;

  const outcome = choice.resolve(p);
  if (outcome.moneyDelta) p.bankBalance += outcome.moneyDelta;
  if (outcome.statDeltas) {
    if (outcome.statDeltas.happiness) p.stats.happiness = clamp(p.stats.happiness + outcome.statDeltas.happiness);
    if (outcome.statDeltas.health) p.stats.health = clamp(p.stats.health + outcome.statDeltas.health);
    if (outcome.statDeltas.smarts) p.stats.smarts = clamp(p.stats.smarts + outcome.statDeltas.smarts);
    if (outcome.statDeltas.looks) p.stats.looks = clamp(p.stats.looks + outcome.statDeltas.looks);
    if (outcome.statDeltas.fame) p.stats.fame = clamp(p.stats.fame + outcome.statDeltas.fame);
    if (outcome.statDeltas.karma) p.stats.karma = clamp(p.stats.karma + outcome.statDeltas.karma, -100, 100);
  }

  if (outcome.addFlag && !p.flags.includes(outcome.addFlag)) {
    p.flags.push(outcome.addFlag);
    if (outcome.addFlag === 'SOLAR_INSTALLED') p.hasSolarInverter = true;
  }

  if (outcome.grantBadge && !p.earnedBadges.includes(outcome.grantBadge)) {
    p.earnedBadges.push(outcome.grantBadge);
  }

  if (outcome.triggerArrest) {
    p.inPrisonYearsLeft = outcome.triggerArrest.years;
    p.bankBalance -= outcome.triggerArrest.fine;
    p.criminalRecord.push(outcome.triggerArrest.charge);
    p.job = null;
    if (!p.earnedBadges.includes('skelm_life')) p.earnedBadges.push('skelm_life');
  }

  p.journal = [
    {
      id: `j_evt_${Date.now()}`,
      age: p.age,
      year: p.currentYear,
      text: outcome.logText,
      tone: outcome.tone,
      category: dilemma.category,
    },
    ...p.journal,
  ];

  const nw = calculateNetWorth(p);
  p.peakNetWorth = Math.max(p.peakNetWorth, nw);
  return p;
}

export function enrollInDegree(
  prev: PlayerCharacter,
  degree: DegreeProgram,
  funding: 'NSFAS' | 'Student Loan' | 'Cash'
): { player: PlayerCharacter; message: string; ok: boolean } {
  const p: PlayerCharacter = structuredClone(prev);
  if (!p.hasMatric) return { player: p, message: 'You need to pass Matric first.', ok: false };
  if (p.education.level === 'University' || p.education.level === 'TVET College') {
    return { player: p, message: 'You are already enrolled in a qualification.', ok: false };
  }
  if (p.stats.smarts < degree.minSmarts) {
    return { player: p, message: `Minimum Smarts of ${degree.minSmarts}% required for ${degree.name}.`, ok: false };
  }
  if (funding === 'NSFAS' && p.socioeconomicStart === 'Affluent') {
    return { player: p, message: 'Your household income exceeds the NSFAS funding threshold.', ok: false };
  }
  if (funding === 'Cash' && p.bankBalance < degree.annualTuition) {
    return { player: p, message: `You need ${formatZAR(degree.annualTuition)} cash for first-year tuition.`, ok: false };
  }

  const prov = PROVINCES[p.provinceId];
  const inst = degree.category === 'Trade' ? `${p.city} TVET College` : pick(prov.universities);

  if (funding === 'Cash') p.bankBalance -= degree.annualTuition;
  if (funding === 'Student Loan') p.studentDebt += degree.annualTuition;

  p.education = {
    level: degree.category === 'Trade' ? 'TVET College' : 'University',
    institution: inst,
    programName: degree.name,
    yearsCompleted: 0,
    yearsRequired: degree.yearsRequired,
    funding,
    annualFee: degree.annualTuition,
    performance: clamp(p.stats.smarts),
  };

  p.journal = [
    {
      id: `j_edu_${Date.now()}`,
      age: p.age,
      year: p.currentYear,
      text: `Accepted at ${inst} to study ${degree.name} (${funding})!`,
      tone: 'milestone',
      category: 'Education',
    },
    ...p.journal,
  ];
  return { player: p, message: `Enrolled at ${inst}!`, ok: true };
}

export function applyForJob(prev: PlayerCharacter, jobOpt: JobOption): { player: PlayerCharacter; ok: boolean; message: string } {
  const p: PlayerCharacter = structuredClone(prev);
  if (p.age < 16) return { player: p, ok: false, message: 'You must be at least 16 to hold a formal job.' };
  if (p.inPrisonYearsLeft > 0) return { player: p, ok: false, message: 'Cannot apply for jobs while incarcerated.' };

  if (jobOpt.requiredCategory === 'Matric' && !p.hasMatric) {
    return { player: p, ok: false, message: 'Requires a Matric certificate.' };
  }
  if (
    jobOpt.requiredCategory &&
    jobOpt.requiredCategory !== 'None' &&
    jobOpt.requiredCategory !== 'Matric'
  ) {
    const hasQual = p.completedDegrees.some((degName) => {
      const deg = DEGREES.find((d) => d.name === degName);
      return deg?.category === jobOpt.requiredCategory;
    });
    if (!hasQual) {
      return { player: p, ok: false, message: `Requires a ${jobOpt.requiredCategory} qualification.` };
    }
  }

  if (p.stats.smarts < jobOpt.minSmarts) {
    return { player: p, ok: false, message: `Interview feedback: build Smarts to ${jobOpt.minSmarts}% first.` };
  }

  if (p.criminalRecord.length > 0 && ['Law', 'Finance & Audit', 'Healthcare'].includes(jobOpt.sector)) {
    return { player: p, ok: false, message: 'Background check failed due to criminal record.' };
  }

  p.job = {
    id: jobOpt.id,
    title: jobOpt.title,
    sector: jobOpt.sector,
    company: jobOpt.company,
    annualSalary: jobOpt.annualSalary,
    yearsInRole: 0,
    level: 0,
    promotionTitles: jobOpt.promotionTitles,
    performance: 72,
    fameBoost: jobOpt.fameBoost ?? 0,
    stressLevel: jobOpt.stressLevel,
  };
  p.peakSalary = Math.max(p.peakSalary, jobOpt.annualSalary);

  p.journal = [
    {
      id: `j_job_${Date.now()}`,
      age: p.age,
      year: p.currentYear,
      text: `You landed a position as ${jobOpt.title} at ${jobOpt.company} earning ${formatZAR(jobOpt.annualSalary)}/year!`,
      tone: 'positive',
      category: 'Career',
    },
    ...p.journal,
  ];
  return { player: p, ok: true, message: `Hired as ${jobOpt.title}!` };
}

export function performNpcAction(
  prev: PlayerCharacter,
  npcId: string,
  action: 'spend_time' | 'braai' | 'ewallet' | 'argue' | 'ask_out' | 'lobola_marry' | 'break_up' | 'have_child'
): { player: PlayerCharacter; message: string } {
  const p: PlayerCharacter = structuredClone(prev);
  const idx = p.npcs.findIndex((n) => n.id === npcId);
  if (idx === -1) return { player: p, message: 'Person not found.' };

  const npc = p.npcs[idx];
  if (!npc.alive) return { player: p, message: `${npc.name} has passed away.` };

  let msg = '';
  if (action === 'spend_time') {
    npc.relationship = clamp(npc.relationship + randInt(7, 14));
    p.stats.happiness = clamp(p.stats.happiness + 4);
    msg = `Had a lekker catch-up and coffee with ${npc.name}.`;
  } else if (action === 'braai') {
    if (p.bankBalance < 400) return { player: p, message: 'Need R 400 for braai meat & drinks.' };
    p.bankBalance -= 400;
    npc.relationship = clamp(npc.relationship + randInt(12, 20));
    p.stats.happiness = clamp(p.stats.happiness + 8);
    if (!p.earnedBadges.includes('braai_master')) p.earnedBadges.push('braai_master');
    msg = `Hosted a Sunday braai for ${npc.name} with boerewors and chakalaka.`;
  } else if (action === 'ewallet') {
    if (p.bankBalance < 1000) return { player: p, message: 'Need R 1,000 to send an eWallet.' };
    p.bankBalance -= 1000;
    npc.relationship = clamp(npc.relationship + randInt(14, 22));
    p.stats.karma = clamp(p.stats.karma + 4, -100, 100);
    msg = `Sent R 1,000 via eWallet to ${npc.name}.`;
  } else if (action === 'argue') {
    npc.relationship = clamp(npc.relationship - randInt(15, 25));
    p.stats.happiness = clamp(p.stats.happiness - 6);
    msg = `Had a heated argument with ${npc.name}.`;
  } else if (action === 'ask_out') {
    if (p.gender === npc.gender) {
      return {
        player: p,
        message: `You can't date ${npc.name}. In this game: Men date Women, Women date Men.`,
      };
    }
    if (npc.relationship >= 55) {
      npc.role = 'Partner';
      npc.relationship = clamp(npc.relationship + 12);
      p.stats.happiness = clamp(p.stats.happiness + 12);
      msg = `You and ${npc.name} are now officially dating!`;
    } else {
      npc.relationship = clamp(npc.relationship - 10);
      msg = `${npc.name} friend-zoned you gently.`;
    }
  } else if (action === 'lobola_marry') {
    const lobolaCost = 25000;
    if (p.bankBalance < lobolaCost) {
      return { player: p, message: `You need ${formatZAR(lobolaCost)} for lobola & wedding celebrations.` };
    }
    p.bankBalance -= lobolaCost;
    npc.role = 'Spouse';
    npc.lobolaPaid = true;
    npc.marriedYear = p.currentYear;
    npc.relationship = clamp(npc.relationship + 20);
    p.stats.happiness = clamp(p.stats.happiness + 18);
    if (!p.earnedBadges.includes('lobola_honour')) p.earnedBadges.push('lobola_honour');
    msg = `The malumes agreed! You completed lobola negotiations and married ${npc.name} in a joyful celebration.`;
  } else if (action === 'break_up') {
    npc.role = 'Ex';
    npc.relationship = clamp(npc.relationship - 45);
    p.stats.happiness = clamp(p.stats.happiness - 10);
    msg = `You ended things with ${npc.name}.`;
  } else if (action === 'have_child') {
    if (p.age < 19 || p.age > 52) return { player: p, message: 'Not eligible to have a child at this age.' };
    const baby = makeNpc('Child', p.lastName, 0, undefined, p.appearance);
    p.npcs.push(baby);
    p.stats.happiness = clamp(p.stats.happiness + 16);
    msg = `Welcome to the world! You and ${npc.name} welcomed baby ${baby.name} at ${PROVINCES[p.provinceId].hospitals[0]}.`;
  }

  p.journal = [
    {
      id: `j_rel_${Date.now()}`,
      age: p.age,
      year: p.currentYear,
      text: msg,
      tone: action === 'argue' || action === 'break_up' ? 'warning' : 'positive',
      category: 'Relationships',
    },
    ...p.journal,
  ];
  return { player: p, message: msg };
}

export function meetNewPerson(prev: PlayerCharacter, kind: 'Friend' | 'Date'): { player: PlayerCharacter; message: string } {
  const p: PlayerCharacter = structuredClone(prev);
  const targetGender: Gender | undefined =
    kind === 'Date' ? (p.gender === 'Male' ? 'Female' : 'Male') : undefined;
  const npc = makeNpc(
    kind === 'Friend' ? 'Friend' : 'Partner',
    pick(SA_SURNAMES),
    Math.max(18, p.age + randInt(-4, 4)),
    targetGender
  );
  if (kind === 'Date') {
    npc.relationship = randInt(62, 84);
  }
  p.npcs.push(npc);
  const msg =
    kind === 'Friend'
      ? `You met ${npc.name} (${npc.occupation}) at a local coffee spot in ${p.city}.`
      : `You matched with ${npc.name} (${npc.occupation}) in ${p.city} and went out for drinks!`;
  p.journal = [
    {
      id: `j_meet_${Date.now()}`,
      age: p.age,
      year: p.currentYear,
      text: msg,
      tone: 'positive',
      category: 'Relationships',
    },
    ...p.journal,
  ];
  return { player: p, message: msg };
}

export function buyVehicle(
  prev: PlayerCharacter,
  item: { id: string; name: string; price: number; annualUpkeep: number; isCommercial?: boolean; annualIncome?: number; looksBoost: number }
): { player: PlayerCharacter; ok: boolean; message: string } {
  const p: PlayerCharacter = structuredClone(prev);
  if (p.age < 18) return { player: p, ok: false, message: 'Must be 18+ to register a vehicle.' };
  if (p.bankBalance < item.price) return { player: p, ok: false, message: `Need ${formatZAR(item.price)} cash.` };

  p.bankBalance -= item.price;
  const veh: VehicleItem = {
    id: `veh_${Date.now()}`,
    name: item.name,
    price: item.price,
    annualUpkeep: item.annualUpkeep,
    condition: 100,
    ageYears: 0,
    isCommercial: item.isCommercial,
    annualIncome: item.annualIncome,
    looksBoost: item.looksBoost,
  };
  p.vehicles.push(veh);
  p.stats.looks = clamp(p.stats.looks + Math.round(item.looksBoost * 0.5));
  p.stats.happiness = clamp(p.stats.happiness + 8);
  if (item.isCommercial && !p.earnedBadges.includes('taxi_mogul')) p.earnedBadges.push('taxi_mogul');

  const msg = `Bought a ${item.name} for ${formatZAR(item.price)}!`;
  p.journal = [
    { id: `j_veh_${Date.now()}`, age: p.age, year: p.currentYear, text: msg, tone: 'milestone', category: 'Assets' },
    ...p.journal,
  ];
  return { player: p, ok: true, message: msg };
}

export function buyProperty(
  prev: PlayerCharacter,
  item: { id: string; name: string; location: string; purchasePrice: number; annualUpkeep: number; annualRentIncome: number; bedrooms: number }
): { player: PlayerCharacter; ok: boolean; message: string } {
  const p: PlayerCharacter = structuredClone(prev);
  if (p.age < 18) return { player: p, ok: false, message: 'Must be 18+ to sign a property deed.' };
  if (p.bankBalance < item.purchasePrice) return { player: p, ok: false, message: `Need ${formatZAR(item.purchasePrice)} cash.` };

  p.bankBalance -= item.purchasePrice;
  const prop: PropertyItem = {
    id: `prop_${Date.now()}`,
    name: item.name,
    location: item.location,
    purchasePrice: item.purchasePrice,
    currentValue: item.purchasePrice,
    annualUpkeep: item.annualUpkeep,
    annualRentIncome: item.annualRentIncome,
    isRentedOut: p.properties.length > 0, // First house is primary residence
    bedrooms: item.bedrooms,
  };
  p.properties.push(prop);
  p.stats.happiness = clamp(p.stats.happiness + 12);

  const msg = `Deeds Office confirmed! You purchased ${item.name} in ${item.location} for ${formatZAR(item.purchasePrice)}.`;
  p.journal = [
    { id: `j_prop_${Date.now()}`, age: p.age, year: p.currentYear, text: msg, tone: 'milestone', category: 'Property' },
    ...p.journal,
  ];
  return { player: p, ok: true, message: msg };
}

export function investFunds(
  prev: PlayerCharacter,
  name: string,
  type: InvestmentHolding['type'],
  amount: number,
  expectedReturn: number,
  volatility: number
): { player: PlayerCharacter; ok: boolean; message: string } {
  const p: PlayerCharacter = structuredClone(prev);
  if (p.bankBalance < amount) return { player: p, ok: false, message: `Need ${formatZAR(amount)} to invest.` };
  p.bankBalance -= amount;
  const existing = p.investments.find((i) => i.name === name);
  if (existing) {
    existing.investedAmount += amount;
    existing.currentValue += amount;
  } else {
    p.investments.push({
      id: `inv_${Date.now()}`,
      name,
      type,
      investedAmount: amount,
      currentValue: amount,
      volatility,
      expectedReturn,
    });
  }
  const msg = `Invested ${formatZAR(amount)} into ${name}.`;
  p.journal = [
    { id: `j_inv_${Date.now()}`, age: p.age, year: p.currentYear, text: msg, tone: 'positive', category: 'Finance' },
    ...p.journal,
  ];
  return { player: p, ok: true, message: msg };
}

export function performMzansiActivity(
  prev: PlayerCharacter,
  activityId:
    | 'gym'
    | 'library'
    | 'sangoma'
    | 'comrades'
    | 'powerball'
    | 'franschhoek'
    | 'solar'
    | 'medical_aid'
    | 'crime_pickpocket'
    | 'crime_tax_scam'
): { player: PlayerCharacter; message: string; tone: JournalEntry['tone'] } {
  const p: PlayerCharacter = structuredClone(prev);
  let message = '';
  let tone: JournalEntry['tone'] = 'neutral';

  switch (activityId) {
    case 'gym': {
      if (p.bankBalance < 750) return { player: p, message: 'Virgin Active / Run Club costs R 750.', tone: 'warning' };
      p.bankBalance -= 750;
      p.stats.health = clamp(p.stats.health + 7);
      p.stats.looks = clamp(p.stats.looks + 4);
      p.stats.happiness = clamp(p.stats.happiness + 5);
      message = 'Completed a solid fitness block along the promenade & Virgin Active.';
      tone = 'positive';
      break;
    }
    case 'library': {
      p.stats.smarts = clamp(p.stats.smarts + randInt(4, 7));
      p.stats.happiness = clamp(p.stats.happiness + 1);
      message = 'Spent a focused afternoon studying South African history, coding, and finance.';
      tone = 'positive';
      break;
    }
    case 'sangoma': {
      if (p.bankBalance < 600) return { player: p, message: 'Consultation fee is R 600.', tone: 'warning' };
      p.bankBalance -= 600;
      p.stats.happiness = clamp(p.stats.happiness + 9);
      p.stats.karma = clamp(p.stats.karma + 6, -100, 100);
      message = 'Visited a respected traditional healer for guidance and cleansing herbs. You feel grounded.';
      tone = 'positive';
      break;
    }
    case 'comrades': {
      if (p.age < 20 || p.stats.health < 55) {
        return { player: p, message: 'Need age 20+ and at least 55% Health to run the Comrades Marathon.', tone: 'warning' };
      }
      if (p.bankBalance < 1200) return { player: p, message: 'Comrades entry & travel costs R 1,200.', tone: 'warning' };
      p.bankBalance -= 1200;
      p.stats.health = clamp(p.stats.health + 6);
      p.stats.happiness = clamp(p.stats.happiness + 16);
      if (!p.earnedBadges.includes('comrades_medal')) p.earnedBadges.push('comrades_medal');
      message = 'You conquered the 89 km Comrades Marathon between Durban and Pietermaritzburg and earned your medal!';
      tone = 'milestone';
      break;
    }
    case 'powerball': {
      if (p.age < 18) return { player: p, message: 'Must be 18+ to play SA PowerBall.', tone: 'warning' };
      if (p.bankBalance < 100) return { player: p, message: 'Ticket bundle costs R 100.', tone: 'warning' };
      p.bankBalance -= 100;
      const roll = Math.random();
      if (roll < 0.008) {
        const win = randInt(2500000, 18000000);
        p.bankBalance += win;
        p.stats.happiness = 100;
        message = `JACKPOT! Your SA PowerBall numbers matched and you won ${formatZAR(win)}!`;
        tone = 'milestone';
      } else if (roll < 0.14) {
        const small = randInt(350, 4500);
        p.bankBalance += small;
        message = `Matched 3 numbers on PowerBall and won ${formatZAR(small)}!`;
        tone = 'positive';
      } else {
        message = 'No luck on tonight’s PowerBall draw.';
        tone = 'neutral';
      }
      break;
    }
    case 'franschhoek': {
      if (p.bankBalance < 6500) return { player: p, message: 'Wine Tram & Franschhoek weekend costs R 6,500.', tone: 'warning' };
      p.bankBalance -= 6500;
      p.stats.happiness = clamp(p.stats.happiness + 14);
      p.stats.health = clamp(p.stats.health + 2);
      message = 'Escaped to Franschhoek for mountain views, wine tram tasting, and artisan cheese.';
      tone = 'positive';
      break;
    }
    case 'solar': {
      if (p.hasSolarInverter) return { player: p, message: 'You already have solar backup installed.', tone: 'neutral' };
      if (p.bankBalance < 28000) return { player: p, message: '5kW Solar + Lithium setup costs R 28,000.', tone: 'warning' };
      p.bankBalance -= 28000;
      p.hasSolarInverter = true;
      p.stats.happiness = clamp(p.stats.happiness + 12);
      if (!p.earnedBadges.includes('stage6_survivor')) p.earnedBadges.push('stage6_survivor');
      message = 'Installed rooftop solar panels & lithium inverter. Load shedding no longer touches your home.';
      tone = 'milestone';
      break;
    }
    case 'medical_aid': {
      if (p.hasMedicalAid) return { player: p, message: 'You already have active Medical Aid.', tone: 'neutral' };
      p.hasMedicalAid = true;
      p.stats.health = clamp(p.stats.health + 5);
      message = 'Signed up for Comprehensive South African Medical Aid (R 26,000/yr).';
      tone = 'positive';
      break;
    }
    case 'crime_pickpocket': {
      if (Math.random() < 0.42) {
        p.inPrisonYearsLeft = 2;
        p.criminalRecord.push('Theft at Taxi Rank');
        p.job = null;
        if (!p.earnedBadges.includes('skelm_life')) p.earnedBadges.push('skelm_life');
        message = 'Caught red-handed by Metro Police! Sentenced to 2 years in Pollsmoor Correctional Centre.';
        tone = 'danger';
      } else {
        const loot = randInt(900, 4800);
        p.bankBalance += loot;
        p.stats.karma = clamp(p.stats.karma - 18, -100, 100);
        message = `Snatched an unattended wallet and pocketed ${formatZAR(loot)}.`;
        tone = 'warning';
      }
      break;
    }
    case 'crime_tax_scam': {
      if (Math.random() < 0.5) {
        p.inPrisonYearsLeft = 4;
        p.bankBalance -= 45000;
        p.criminalRecord.push('Tender Fraud & Embezzlement');
        p.job = null;
        if (!p.earnedBadges.includes('skelm_life')) p.earnedBadges.push('skelm_life');
        message = 'The Hawks raided your office at 5 AM! Sentenced to 4 years for fraudulent procurement.';
        tone = 'danger';
      } else {
        const loot = randInt(45000, 180000);
        p.bankBalance += loot;
        p.stats.karma = clamp(p.stats.karma - 30, -100, 100);
        message = `You invoiced a phantom municipal stationery contract and walked away with ${formatZAR(loot)}.`;
        tone = 'warning';
      }
      break;
    }
  }

  p.peakNetWorth = Math.max(p.peakNetWorth, calculateNetWorth(p));
  p.journal = [
    { id: `j_act_${Date.now()}`, age: p.age, year: p.currentYear, text: message, tone, category: 'Activity' },
    ...p.journal,
  ];
  return { player: p, message, tone };
}

export function relocateProvince(
  prev: PlayerCharacter,
  targetProvince: ProvinceId
): { player: PlayerCharacter; ok: boolean; message: string } {
  const p: PlayerCharacter = structuredClone(prev);
  const cost = 12000;
  if (p.bankBalance < cost) return { player: p, ok: false, message: `Relocation & moving truck costs ${formatZAR(cost)}.` };
  if (p.provinceId === targetProvince) return { player: p, ok: false, message: 'You already live in this province.' };

  p.bankBalance -= cost;
  p.provinceId = targetProvince;
  const prov = PROVINCES[targetProvince];
  p.city = pick(prov.cities);
  p.stats.happiness = clamp(p.stats.happiness + 8);
  const message = `Packed the bakkie and semigrated to ${p.city}, ${prov.name}!`;
  p.journal = [
    { id: `j_move_${Date.now()}`, age: p.age, year: p.currentYear, text: message, tone: 'milestone', category: 'Relocation' },
    ...p.journal,
  ];
  return { player: p, ok: true, message };
}

export function buildLifeRecord(p: PlayerCharacter): LifeRecord {
  const nw = calculateNetWorth(p);
  let ribbon = 'Everyday Mzansi Citizen';
  if (p.criminalRecord.length >= 2) ribbon = 'Notorious Skelm';
  else if (nw >= 10000000) ribbon = 'Sandton & Seaboard Tycoon';
  else if (p.stats.fame >= 65) ribbon = 'National Icon';
  else if (p.stats.karma >= 45 && p.age >= 75) ribbon = 'Beloved Elder';
  else if (nw >= 1500000) ribbon = 'Prosperous Builder';
  else if (p.completedDegrees.length > 0) ribbon = 'Dedicated Scholar';

  return {
    id: p.id,
    fullName: `${p.firstName} ${p.lastName}`,
    gender: p.gender,
    provinceName: PROVINCES[p.provinceId].name,
    city: p.city,
    ageAtDeath: p.age,
    birthYear: p.birthYear,
    deathYear: p.currentYear,
    finalNetWorth: nw,
    peakCareer: p.job?.title || (p.completedDegrees[0] ?? 'Independent Hustler'),
    ribbon,
    causeOfDeath: p.causeOfDeath || 'Natural causes',
    childrenCount: p.npcs.filter((n) => n.role === 'Child').length,
    earnedBadges: p.earnedBadges,
    generation: p.generation,
  };
}

export function claimHeirloom(prev: PlayerCharacter): { player: PlayerCharacter; name: string; value: number } {
  const p: PlayerCharacter = structuredClone(prev);
  const item = pick(SA_HEIRLOOMS);
  if (!p.heirlooms) p.heirlooms = [];
  p.heirlooms.push({
    id: `heir_${Date.now()}`,
    name: item.name,
    value: item.value,
  });
  p.pendingHeirloom = false;
  p.bankBalance += Math.round(item.value * 0.25); // Small cash dividend / appraisal bonus
  p.stats.happiness = clamp(p.stats.happiness + 8);
  p.journal = [
    {
      id: `j_heir_${Date.now()}`,
      age: p.age,
      year: p.currentYear,
      text: `You discovered a South African family heirloom: ${item.name} (valued at ${formatZAR(item.value)})!`,
      tone: 'positive',
      category: 'Heirloom',
    },
    ...p.journal,
  ];
  p.peakNetWorth = Math.max(p.peakNetWorth, calculateNetWorth(p));
  return { player: p, name: item.name, value: item.value };
}
