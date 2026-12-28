import { formatAgeLabel, formatRand, type SimState } from './mylife';
import { calculatePayeForPeriod } from './taxesAndPolitics';

// ============================================================================
// 1. GADGETS / DEVICES (SMARTPHONES: iOS & Android | COMPUTERS: macOS & Windows)
// ============================================================================

export type PhoneOs = 'ios' | 'android';
export type ComputerOs = 'macos' | 'windows';

export interface PhoneCatalogItem {
  id: string;
  os: PhoneOs;
  brand: string;
  model: string;
  storage: string;
  color: string;
  price: number;
  tagline: string;
  emoji: string;
}

export interface ComputerCatalogItem {
  id: string;
  os: ComputerOs;
  brand: string;
  model: string;
  specs: string;
  color: string;
  price: number;
  tagline: string;
  emoji: string;
}

export const PHONE_CATALOG: PhoneCatalogItem[] = [
  {
    id: 'and_a15',
    os: 'android',
    brand: 'Samsung',
    model: 'Galaxy A15 5G',
    storage: '128GB',
    color: 'Blue Black',
    price: 3999,
    tagline: 'Affordable Android smartphone for social media & WhatsApp.',
    emoji: '🤖',
  },
  {
    id: 'and_pixel9',
    os: 'android',
    brand: 'Google',
    model: 'Pixel 9',
    storage: '256GB',
    color: 'Obsidian',
    price: 15999,
    tagline: 'Clean Material You Android with pro camera & blazing speed.',
    emoji: '📱',
  },
  {
    id: 'and_s24u',
    os: 'android',
    brand: 'Samsung',
    model: 'Galaxy S24 Ultra',
    storage: '512GB',
    color: 'Titanium Grey',
    price: 25999,
    tagline: 'Flagship Android beast with S-Pen, 200MP camera & 120Hz AMOLED.',
    emoji: '⚡',
  },
  {
    id: 'ios_se',
    os: 'ios',
    brand: 'Apple',
    model: 'iPhone SE (3rd Gen)',
    storage: '64GB',
    color: 'Midnight',
    price: 9499,
    tagline: 'Compact entry-level iPhone running smooth iOS.',
    emoji: '🍎',
  },
  {
    id: 'ios_15',
    os: 'ios',
    brand: 'Apple',
    model: 'iPhone 15',
    storage: '128GB',
    color: 'Black Titanium',
    price: 17999,
    tagline: 'Dynamic Island, USB-C & silky iOS social experience.',
    emoji: '📲',
  },
  {
    id: 'ios_16pm',
    os: 'ios',
    brand: 'Apple',
    model: 'iPhone 16 Pro Max',
    storage: '512GB',
    color: 'Desert Titanium',
    price: 31999,
    tagline: 'Top flagship iPhone for creators, influencers & executives.',
    emoji: '✨',
  },
];

export const COMPUTER_CATALOG: ComputerCatalogItem[] = [
  {
    id: 'win_ideapad',
    os: 'windows',
    brand: 'Lenovo',
    model: 'IdeaPad Slim 3 (Win 11)',
    specs: 'i3 · 8GB RAM · 256GB SSD',
    color: 'Arctic Grey',
    price: 6999,
    tagline: 'Budget Windows laptop for varsity apps, CVs & social media.',
    emoji: '💻',
  },
  {
    id: 'win_xps15',
    os: 'windows',
    brand: 'Dell',
    model: 'XPS 15 (Win 11 Pro)',
    specs: 'i7 · 16GB RAM · 1TB SSD',
    color: 'Platinum Silver',
    price: 26999,
    tagline: 'Sleek Windows ultrabook for careers, finance & study.',
    emoji: '🖥️',
  },
  {
    id: 'win_workstation',
    os: 'windows',
    brand: 'HP',
    model: 'Spectre / Omen Pro (Win 11)',
    specs: 'i9 · 32GB RAM · 2TB SSD',
    color: 'Shadow Black',
    price: 38999,
    tagline: 'Flagship Windows powerhouse built for high-end multitasking.',
    emoji: '🚀',
  },
  {
    id: 'mac_air_m2',
    os: 'macos',
    brand: 'Apple',
    model: 'MacBook Air 13" (M2)',
    specs: 'M2 · 8GB · 256GB SSD',
    color: 'Midnight',
    price: 18999,
    tagline: 'Ultra-thin macOS laptop for students, creatives & job hunting.',
    emoji: '🍎',
  },
  {
    id: 'mac_air_m3',
    os: 'macos',
    brand: 'Apple',
    model: 'MacBook Air 15" (M3)',
    specs: 'M3 · 16GB · 512GB SSD',
    color: 'Starlight',
    price: 28999,
    tagline: 'Roomy Retina display macOS experience with all-day battery.',
    emoji: '✨',
  },
  {
    id: 'mac_pro_m4',
    os: 'macos',
    brand: 'Apple',
    model: 'MacBook Pro 16" (M4 Pro)',
    specs: 'M4 Pro · 36GB · 1TB SSD',
    color: 'Space Black',
    price: 49999,
    tagline: 'Executive macOS workstation for developers, lawyers & CEOs.',
    emoji: '👑',
  },
];

export function hasPhone(sim: SimState): boolean {
  return Boolean(sim.ownedPhone);
}

export function hasComputer(sim: SimState): boolean {
  return Boolean(sim.ownedComputer);
}

export function hasSocialMediaAccess(sim: SimState): boolean {
  return Boolean(sim.ownedPhone || sim.ownedComputer);
}

function recordGadgetPurchase(next: SimState, label: string, price: number) {
  next.financialLedger = [
    {
      id: `led_dev_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      age: next.age,
      months: next.months,
      category: 'General',
      description: label,
      amountZar: -price,
      balanceAfterZar: next.money,
    },
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  if (next.bankAccounts && next.bankAccounts.length > 0) {
    const primary = next.bankAccounts[0];
    next.bankTransactions = [
      ...(next.bankTransactions ?? []),
      {
        id: `tx_dev_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        accountId: primary.id,
        bankName: primary.bankName,
        type: 'withdraw' as const,
        amount: -price,
        balanceAfter: primary.balance,
        note: `TECH STORE: ${label}`,
        age: next.age,
        months: next.months,
      },
    ].slice(-120);
  }
}

export function buyPhone(
  prev: SimState,
  phoneId: string
): { state: SimState; ok: boolean; msg: string } {
  const item = PHONE_CATALOG.find((p) => p.id === phoneId);
  if (!item) return { state: prev, ok: false, msg: 'Phone model not found.' };
  if (prev.prison?.inPrison) {
    return { state: prev, ok: false, msg: 'Cannot buy smartphones while in prison.' };
  }
  if (prev.money < item.price) {
    return {
      state: prev,
      ok: false,
      msg: `Need ${formatRand(item.price)} to buy the ${item.brand} ${item.model} (Wallet: ${formatRand(prev.money)}).`,
    };
  }
  const next: SimState = structuredClone(prev);
  next.money -= item.price;
  const owned = {
    id: item.id,
    os: item.os,
    model: `${item.brand} ${item.model}`,
    price: item.price,
    boughtAge: next.age,
    storage: item.storage,
    color: item.color,
  };
  next.ownedPhone = owned;
  const list = (next.ownedPhones ?? []).filter((p) => p.id !== item.id);
  next.ownedPhones = [owned, ...list];
  next.stats.happiness = Math.min(100, next.stats.happiness + 8);
  recordGadgetPurchase(next, `Bought ${owned.model} (${item.os.toUpperCase()})`, item.price);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_buy_phone_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: I bought a new ${owned.model} (${item.os === 'ios' ? 'iOS' : 'Android'}) for ${formatRand(item.price)}!`,
    tone: 'good',
    effects: [{ label: `-${formatRand(item.price)}`, positive: false }, { label: 'Happiness +8', positive: true }],
  });
  return {
    state: next,
    ok: true,
    msg: `Purchased ${owned.model} (${item.os === 'ios' ? 'iOS' : 'Android'})! Open it anytime to access Social Media.`,
  };
}

export function buyComputer(
  prev: SimState,
  compId: string
): { state: SimState; ok: boolean; msg: string } {
  const item = COMPUTER_CATALOG.find((c) => c.id === compId);
  if (!item) return { state: prev, ok: false, msg: 'Computer model not found.' };
  if (prev.prison?.inPrison) {
    return { state: prev, ok: false, msg: 'Cannot buy computers while in prison.' };
  }
  if (prev.money < item.price) {
    return {
      state: prev,
      ok: false,
      msg: `Need ${formatRand(item.price)} to buy the ${item.brand} ${item.model} (Wallet: ${formatRand(prev.money)}).`,
    };
  }
  const next: SimState = structuredClone(prev);
  next.money -= item.price;
  const owned = {
    id: item.id,
    os: item.os,
    model: `${item.brand} ${item.model}`,
    price: item.price,
    boughtAge: next.age,
    specs: item.specs,
    color: item.color,
  };
  next.ownedComputer = owned;
  const list = (next.ownedComputers ?? []).filter((c) => c.id !== item.id);
  next.ownedComputers = [owned, ...list];
  next.stats.happiness = Math.min(100, next.stats.happiness + 10);
  next.stats.smarts = Math.min(100, next.stats.smarts + 2);
  recordGadgetPurchase(next, `Bought ${owned.model} (${item.os === 'macos' ? 'macOS' : 'Windows'})`, item.price);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_buy_pc_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: I bought a new ${owned.model} (${item.os === 'macos' ? 'macOS' : 'Windows 11'}) for ${formatRand(item.price)}!`,
    tone: 'milestone',
    effects: [{ label: `-${formatRand(item.price)}`, positive: false }, { label: 'Happiness +10', positive: true }],
  });
  return {
    state: next,
    ok: true,
    msg: `Purchased ${owned.model}! You can now apply for jobs, university, and use social media.`,
  };
}

// ============================================================================
// 2. SOUTH AFRICAN WORKPLACE, PAYSLIP, UIF, GEPF & SARS TAX RETURN ENGINE
// ============================================================================

export function isPublicSectorJob(sim: SimState): boolean {
  if (!sim.job) return false;
  const sectorLow = (sim.job.sector ?? '').toLowerCase();
  const titleLow = (sim.job.title ?? '').toLowerCase();
  const placeLow = (sim.job.workplace ?? '').toLowerCase();
  return (
    sectorLow.includes('public') ||
    sectorLow.includes('gov') ||
    sectorLow.includes('education') ||
    sectorLow.includes('health') ||
    titleLow.includes('teacher') ||
    titleLow.includes('police') ||
    titleLow.includes('soldier') ||
    titleLow.includes('nurse') ||
    titleLow.includes('doctor') ||
    placeLow.includes('saps') ||
    placeLow.includes('sandf') ||
    placeLow.includes('department of') ||
    placeLow.includes('hospital') ||
    placeLow.includes('municipality')
  );
}

export interface MonthlyPayslipBreakdown {
  employer: string;
  jobTitle: string;
  isPublicSector: boolean;
  grossMonthly: number;
  payeMonthly: number;
  uifEmployeeMonthly: number;
  uifEmployerMonthly: number;
  gepfEmployeeMonthly: number;
  gepfEmployerMonthly: number;
  netMonthly: number;
  effectiveTaxPct: number;
}

export function calculateMonthlyPayslip(sim: SimState): MonthlyPayslipBreakdown | null {
  if (!sim.job) return null;
  const grossMonthly = Math.max(0, Math.round(sim.job.monthlySalary));
  const payeMult = sim.worldState?.government?.policies?.payeTaxMultiplier ?? 1;
  const paye = calculatePayeForPeriod(grossMonthly, 1, payeMult);
  const uifMonthly = Math.round(Math.min(177.12, grossMonthly * 0.01));
  const publicSec = isPublicSectorJob(sim);
  const gepfEmp = publicSec ? Math.round(grossMonthly * 0.075) : 0;
  const gepfEr = publicSec ? Math.round(grossMonthly * 0.13) : 0;
  const netMonthly = Math.max(0, grossMonthly - paye.tax - uifMonthly - gepfEmp);
  return {
    employer: sim.job.workplace || sim.job.sector || 'South African Employer',
    jobTitle: sim.job.title,
    isPublicSector: publicSec,
    grossMonthly,
    payeMonthly: paye.tax,
    uifEmployeeMonthly: uifMonthly,
    uifEmployerMonthly: uifMonthly,
    gepfEmployeeMonthly: gepfEmp,
    gepfEmployerMonthly: gepfEr,
    netMonthly,
    effectiveTaxPct: paye.effectivePct,
  };
}

export interface TaxReturnEstimate {
  annualGross: number;
  gepfDeduction: number;
  taxableIncome: number;
  calculatedAnnualTax: number;
  payeAlreadyPaid: number;
  /** Positive = SARS owes you a refund; Negative = You owe SARS */
  refundOrOwed: number;
  alreadyFiledThisYear: boolean;
}

export function estimateAnnualTaxReturn(sim: SimState): TaxReturnEstimate {
  const slip = calculateMonthlyPayslip(sim);
  const annualGross =
    (sim.ytdGrossIncome ?? 0) > 0
      ? Math.round(sim.ytdGrossIncome ?? 0)
      : (slip?.grossMonthly ?? 0) * 12;
  const gepfPaid =
    (sim.ytdGepfPaid ?? 0) > 0
      ? Math.round(sim.ytdGepfPaid ?? 0)
      : (slip?.gepfEmployeeMonthly ?? 0) * 12;
  // SA retirement fund deduction cap: 27.5% of gross up to R350,000/yr
  const gepfDeduction = Math.min(gepfPaid, Math.round(annualGross * 0.275), 350000);
  const taxableIncome = Math.max(0, annualGross - gepfDeduction);
  const payeMult = sim.worldState?.government?.policies?.payeTaxMultiplier ?? 1;
  const taxCalc = calculatePayeForPeriod(taxableIncome, 12, payeMult);
  const payePaid =
    (sim.ytdPayePaid ?? 0) > 0
      ? Math.round(sim.ytdPayePaid ?? 0)
      : (slip?.payeMonthly ?? 0) * 12;

  return {
    annualGross,
    gepfDeduction,
    taxableIncome,
    calculatedAnnualTax: taxCalc.tax,
    payeAlreadyPaid: payePaid,
    refundOrOwed: payePaid - taxCalc.tax,
    alreadyFiledThisYear: sim.lastTaxFilingAge === sim.age,
  };
}

export function fileSarsTaxReturn(
  prev: SimState
): { state: SimState; ok: boolean; title: string; msg: string } {
  const est = estimateAnnualTaxReturn(prev);
  if (est.alreadyFiledThisYear) {
    return {
      state: prev,
      ok: false,
      title: 'Already Filed',
      msg: `You already submitted your ITR12 return for Age ${prev.age}. Next filing opens next tax year!`,
    };
  }
  if (est.annualGross <= 0) {
    return {
      state: prev,
      ok: false,
      title: 'No Taxable Income',
      msg: 'You have no declared employment income this tax year (nil return not required).',
    };
  }

  const next: SimState = structuredClone(prev);
  next.lastTaxFilingAge = next.age;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (est.refundOrOwed > 0) {
    next.money += est.refundOrOwed;
    next.stats.happiness = Math.min(100, next.stats.happiness + 6);
    next.financialLedger = [
      {
        id: `led_sars_ref_${Date.now()}`,
        age: next.age,
        months: next.months,
        category: 'Taxes (SARS)',
        description: `SARS ITR12 Tax Refund (Age ${next.age})`,
        amountZar: est.refundOrOwed,
        balanceAfterZar: next.money,
      },
      ...(next.financialLedger ?? []).slice(0, 140),
    ];
    if (next.bankAccounts && next.bankAccounts.length > 0) {
      const primary = next.bankAccounts[0];
      next.bankTransactions = [
        ...(next.bankTransactions ?? []),
        {
          id: `tx_sars_ref_${Date.now()}`,
          accountId: primary.id,
          bankName: primary.bankName,
          type: 'deposit' as const,
          amount: est.refundOrOwed,
          balanceAfter: primary.balance,
          note: `SARS eFiling ITR12 Refund`,
          age: next.age,
          months: next.months,
        },
      ].slice(-120);
    }
    next.logs.push({
      id: `log_sars_ref_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: Filed my SARS ITR12 tax return and received a refund of ${formatRand(est.refundOrOwed)}!`,
      tone: 'milestone',
    });
    return {
      state: next,
      ok: true,
      title: 'SARS Refund Approved! 🎉',
      msg: `Your ITR12 assessment is complete! SARS paid a refund of ${formatRand(est.refundOrOwed)} into your wallet.`,
    };
  }

  if (est.refundOrOwed < 0) {
    const owed = Math.abs(est.refundOrOwed);
    next.money -= owed;
    next.totalTaxesPaid = (next.totalTaxesPaid ?? 0) + owed;
    next.financialLedger = [
      {
        id: `led_sars_due_${Date.now()}`,
        age: next.age,
        months: next.months,
        category: 'Taxes (SARS)',
        description: `SARS ITR12 Tax Settlement (Age ${next.age})`,
        amountZar: -owed,
        balanceAfterZar: next.money,
      },
      ...(next.financialLedger ?? []).slice(0, 140),
    ];
    next.logs.push({
      id: `log_sars_due_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: Filed my SARS ITR12 tax return and settled ${formatRand(owed)} owed.`,
      tone: 'normal',
    });
    return {
      state: next,
      ok: true,
      title: 'ITR12 Filed & Settled',
      msg: `Your tax return was assessed. You paid the outstanding balance of ${formatRand(owed)} to SARS.`,
    };
  }

  next.logs.push({
    id: `log_sars_nil_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Filed my SARS ITR12 tax return. Account balanced at R0 due!`,
    tone: 'good',
  });
  return {
    state: next,
    ok: true,
    title: 'Assessment Balanced',
    msg: 'Your ITR12 is verified and completely balanced — R0 owed and R0 refund!',
  };
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export function performBossAction(
  prev: SimState,
  action: 'work_harder' | 'suck_up' | 'ask_raise' | 'ask_promo' | 'sick_leave' | 'annual_leave'
): { state: SimState; ok: boolean; title: string; msg: string } {
  if (!prev.job) return { state: prev, ok: false, title: 'Unemployed', msg: 'You do not have a job.' };
  const next: SimState = structuredClone(prev);
  const boss = next.bossName || 'Your Manager';
  const agePrefix = formatAgeLabel(next.age, next.months);
  let title = 'Workplace';
  let msg = '';
  let tone: 'good' | 'bad' | 'milestone' | 'normal' = 'good';

  switch (action) {
    case 'work_harder': {
      next.workPerformance = clamp((next.workPerformance ?? 60) + 10);
      next.workHardCountSincePromo = (next.workHardCountSincePromo ?? 0) + 1;
      next.enrolledStress = clamp((next.enrolledStress ?? 20) + 5);
      next.stats.health = clamp(next.stats.health - 2);
      title = 'Solid Shift!';
      msg = `You crushed your targets and impressed ${boss}. Performance +10% (now ${next.workPerformance}%).`;
      break;
    }
    case 'suck_up': {
      const ok = Math.random() < 0.72;
      if (ok) {
        next.bossMood = 'Happy';
        next.workPerformance = clamp((next.workPerformance ?? 60) + 6);
        title = 'Good Impression';
        msg = `${boss} loved your attitude and praised you in the team huddle! Boss mood: Happy, Performance +6%.`;
      } else {
        next.bossMood = 'Angry';
        tone = 'bad';
        title = 'Awkward Moment';
        msg = `${boss} saw right through your flattery and rolled their eyes. Boss mood: Angry.`;
      }
      break;
    }
    case 'ask_raise': {
      if (next.job && next.job.monthlySalary === 0) {
        return {
          state: prev,
          ok: false,
          title: 'Independent Earnings Only',
          msg: 'Independent artists, DJs & producers earn from bookings, royalties & deals — not fixed salary raises.',
        };
      }
      const perf = next.workPerformance ?? 60;
      const approved = perf >= 72 && next.bossMood !== 'Angry' && Math.random() < 0.6;
      if (approved && next.job) {
        const pct = 0.08 + Math.random() * 0.08;
        const inc = Math.round(next.job.monthlySalary * pct);
        next.job.monthlySalary += inc;
        tone = 'milestone';
        title = 'Raise Approved! 💰';
        msg = `${boss} approved a ${Math.round(pct * 100)}% salary raise (+${formatRand(inc)}/mo)! New gross: ${formatRand(next.job.monthlySalary)}/mo.`;
      } else {
        tone = 'bad';
        title = 'Raise Declined';
        msg = `${boss} said budget is tight and asked to see higher performance (${perf}%).`;
      }
      break;
    }
    case 'ask_promo': {
      if (next.job && next.job.monthlySalary === 0) {
        return {
          state: prev,
          ok: false,
          title: 'Independent Career Path',
          msg: 'Grow your fame, releases & bookings to earn more as an independent artist.',
        };
      }
      const perf = next.workPerformance ?? 60;
      const approved = perf >= 80 && (next.workHardCountSincePromo ?? 0) >= 1 && Math.random() < 0.55;
      if (approved && next.job) {
        const inc = Math.round(next.job.monthlySalary * 0.22);
        next.job.monthlySalary += inc;
        if (!next.job.title.startsWith('Senior ')) {
          next.job.title = `Senior ${next.job.title}`;
        }
        next.workHardCountSincePromo = 0;
        next.stats.happiness = clamp(next.stats.happiness + 12);
        tone = 'milestone';
        title = 'Promoted! 🎉';
        msg = `Congratulations! You were promoted to ${next.job.title} (+${formatRand(inc)}/mo)!`;
      } else {
        tone = 'bad';
        title = 'Not Yet';
        msg = `${boss} says you need consistent 80%+ performance before promotion.`;
      }
      break;
    }
    case 'sick_leave': {
      next.stats.health = clamp(next.stats.health + 6);
      next.stats.happiness = clamp(next.stats.happiness + 5);
      next.workPerformance = clamp((next.workPerformance ?? 60) - 2);
      title = 'Sick Day Logged';
      msg = `HR approved your sick note. You rested at home! Health +6, Happiness +5.`;
      break;
    }
    case 'annual_leave': {
      const left = typeof next.leaveDaysRemaining === 'number' ? next.leaveDaysRemaining : 21;
      if (left < 5) {
        return {
          state: prev,
          ok: false,
          title: 'Low Leave Balance',
          msg: `You only have ${left} annual leave day(s) left this year.`,
        };
      }
      next.leaveDaysRemaining = left - 5;
      next.stats.happiness = clamp(next.stats.happiness + 12);
      next.stats.health = clamp(next.stats.health + 4);
      title = 'Annual Leave Approved!';
      msg = `You took 5 paid leave days (${next.leaveDaysRemaining} days remaining). Happiness +12, Health +4!`;
      break;
    }
  }

  next.logs.push({
    id: `log_wp_boss_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: [Workplace] ${msg}`,
    tone,
  });
  return { state: next, ok: true, title, msg };
}

export function performWorkmateAction(
  prev: SimState,
  coworkerId: string,
  action: 'chat' | 'compliment' | 'coffee' | 'help' | 'prank' | 'argue'
): { state: SimState; ok: boolean; title: string; msg: string } {
  const cw = (prev.coworkers ?? []).find((c) => c.name === coworkerId);
  if (!cw) return { state: prev, ok: false, title: 'Not Found', msg: 'Colleague not found.' };
  const next: SimState = structuredClone(prev);
  const target = (next.coworkers ?? []).find((c) => c.name === coworkerId)!;
  let title = target.name;
  let msg = '';
  let tone: 'good' | 'bad' | 'normal' = 'good';

  switch (action) {
    case 'chat':
      target.relation = clamp(target.relation + 5);
      next.stats.happiness = clamp(next.stats.happiness + 3);
      msg = `You caught up with ${target.name} about weekend plans and load-shedding. Relationship +5.`;
      break;
    case 'compliment':
      target.relation = clamp(target.relation + 8);
      next.stats.happiness = clamp(next.stats.happiness + 4);
      msg = `You complimented ${target.name}'s work on the latest project! Relationship +8.`;
      break;
    case 'coffee':
      next.money = Math.max(0, next.money - 85);
      target.relation = clamp(target.relation + 10);
      next.stats.happiness = clamp(next.stats.happiness + 6);
      msg = `You bought coffee & kotas with ${target.name} (-R85). Relationship +10!`;
      break;
    case 'help':
      target.relation = clamp(target.relation + 7);
      next.workPerformance = clamp((next.workPerformance ?? 60) + 5);
      msg = `You stayed late helping ${target.name} clear their backlog. Performance +5%, Relationship +7.`;
      break;
    case 'prank':
      if (Math.random() < 0.6) {
        target.relation = clamp(target.relation + 3);
        next.stats.happiness = clamp(next.stats.happiness + 7);
        msg = `Your harmless desk prank cracked up the whole office and ${target.name} laughed it off!`;
      } else {
        target.relation = clamp(target.relation - 12);
        tone = 'bad';
        msg = `Your prank backfired! ${target.name} reported you to ${next.bossName || 'your boss'}. Relationship -12.`;
      }
      break;
    case 'argue':
      target.relation = clamp(target.relation - 16);
      next.stats.happiness = clamp(next.stats.happiness - 6);
      tone = 'bad';
      msg = `You got into a heated argument with ${target.name} in the boardroom! Relationship -16.`;
      break;
  }

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_wp_cw_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: [Workmate] ${msg}`,
    tone,
  });
  return { state: next, ok: true, title, msg };
}

export function performHrAction(
  prev: SimState,
  action: 'grievance' | 'letter' | 'wellness' | 'leave_check' | 'resign',
  subject?: string
): { state: SimState; ok: boolean; title: string; msg: string } {
  if (!prev.job) return { state: prev, ok: false, title: 'Unemployed', msg: 'No active employment record.' };
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const leaveLeft = typeof next.leaveDaysRemaining === 'number' ? next.leaveDaysRemaining : 21;

  if (action === 'grievance') {
    const cleanSub = (subject || 'Workplace fairness & hours').trim();
    next.hrGrievances = [
      { id: `hr_${Date.now()}`, subject: cleanSub, status: 'Under HR Review', age: next.age },
      ...(next.hrGrievances ?? []).slice(0, 12),
    ];
    next.logs.push({
      id: `log_hr_gr_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: [HR] Logged a formal grievance: "${cleanSub}".`,
      tone: 'normal',
    });
    return {
      state: next,
      ok: true,
      title: 'Grievance Logged',
      msg: `HR opened a confidential ticket for "${cleanSub}". Status: Under HR Review.`,
    };
  }
  if (action === 'letter') {
    return {
      state: prev,
      ok: true,
      title: 'Employment Letter Issued',
      msg: `HR issued an official confirmation letter verifying ${prev.name} is employed as ${prev.job.title} at ${prev.job.workplace || prev.job.sector} earning ${formatRand(prev.job.monthlySalary)}/mo gross.`,
    };
  }
  if (action === 'wellness') {
    next.stats.health = clamp(next.stats.health + 5);
    next.stats.happiness = clamp(next.stats.happiness + 8);
    next.logs.push({
      id: `log_hr_eap_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: [HR] Used the free Employee Assistance & Wellness session (+5 Health, +8 Happiness).`,
      tone: 'good',
    });
    return {
      state: next,
      ok: true,
      title: 'Wellness Session Done',
      msg: 'Your free HR counselling & wellness check helped reset your mood. Health +5, Happiness +8!',
    };
  }
  if (action === 'leave_check') {
    return {
      state: prev,
      ok: true,
      title: 'Leave Balance',
      msg: `Annual Leave Remaining: ${leaveLeft} / 21 days · Sick Leave Cycle: 30 days (per 3-year BCEA cycle) · Family Responsibility: 3 days/yr.`,
    };
  }
  // Resign
  const currentJob = next.job!;
  const leftTitle = currentJob.title;
  const leftPlace = currentJob.workplace || currentJob.sector;
  next.job = null;
  next.jobWarnings = 0;
  next.workHardCountSincePromo = 0;
  next.logs.push({
    id: `log_hr_resign_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: [HR] I handed in my resignation from ${leftTitle} at ${leftPlace}.`,
    tone: 'normal',
  });
  return {
    state: next,
    ok: true,
    title: 'Resigned',
    msg: `HR processed your resignation from ${leftTitle}. Your UIF and GEPF records remain saved.`,
  };
}
