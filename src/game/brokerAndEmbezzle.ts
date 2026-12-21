import { normalizeOwnedBusiness, type BusinessHostSim, type OwnedBusinessItem } from './businessSystem';
import { formatAgeLabel } from './simEvents';
import type { PrisonState } from './copsAndPrison';

export interface BrokerRankDef {
  level: number;
  title: string;
  salary: number;
  minSkill: number;
}

export const BROKER_RANKS: BrokerRankDef[] = [
  { level: 1, title: 'Junior Broker', salary: 18000, minSkill: 0 },
  { level: 2, title: 'Broker', salary: 32000, minSkill: 25 },
  { level: 3, title: 'Senior Broker', salary: 52000, minSkill: 45 },
  { level: 4, title: 'Head Trader', salary: 85000, minSkill: 65 },
  { level: 5, title: 'Fund Manager', salary: 140000, minSkill: 82 },
  { level: 6, title: 'CEO of Brokerage', salary: 250000, minSkill: 95 },
];

export interface BrokerTrainingDef {
  id: 'finance_basics' | 'jse_course' | 'fa_cert' | 'cfa_advanced';
  title: string;
  cost: number;
  monthsLabel: string;
  skillGain: number;
  smartsGain: number;
  unlockText: string;
}

export const BROKER_TRAINING_COURSES: BrokerTrainingDef[] = [
  {
    id: 'finance_basics',
    title: 'Matric / Finance Basics',
    cost: 0,
    monthsLabel: '6 months',
    skillGain: 8,
    smartsGain: 4,
    unlockText: 'Required to apply for Junior Broker (R18,000/mo)',
  },
  {
    id: 'jse_course',
    title: 'JSE Stock Market Course',
    cost: 5000,
    monthsLabel: '3 months',
    skillGain: 15,
    smartsGain: 5,
    unlockText: 'Unlocks stock tips, chart trends & +15 Trading Skill',
  },
  {
    id: 'fa_cert',
    title: 'Financial Advisor Certificate',
    cost: 15000,
    monthsLabel: '6 months',
    skillGain: 20,
    smartsGain: 8,
    unlockText: 'Unlocks managing client funds & higher Broker salary',
  },
  {
    id: 'cfa_advanced',
    title: 'CFA / Advanced Trading',
    cost: 50000,
    monthsLabel: '12 months',
    skillGain: 30,
    smartsGain: 12,
    unlockText: 'Unlocks Fund Manager rank, short selling & Insider Tips (risky)',
  },
];

export type EmbezzleAmountId = 'small' | 'medium' | 'big' | 'safe';
export type EmbezzleMethodId =
  | 'fake_invoices'
  | 'till_skim'
  | 'client_funds'
  | 'ghost_employee'
  | 'cook_books'
  | 'staff_pension'
  | 'supplier_credit'
  | 'paye_tax';

export interface EmbezzleTarget {
  kind: 'business' | 'job';
  shopUid?: string;
  label: string;
  availablePool: number;
}

export interface PendingBrokerEvent {
  id: string;
  kind: 'client_npn' | 'market_crash' | 'bad_stock_push' | 'insider_tip';
  title: string;
  emoji: string;
  story: string;
  choices: {
    id: string;
    label: string;
    sublabel: string;
    danger?: boolean;
    positive?: boolean;
  }[];
}

export interface PendingAuditEvent {
  id: string;
  source: 'SARS' | 'FSCA' | 'STAFF_CAUGHT';
  title: string;
  emoji: string;
  story: string;
  amount: number;
  shopUid?: string;
  choices: {
    id: string;
    label: string;
    sublabel: string;
    costCash?: number;
    danger?: boolean;
    positive?: boolean;
  }[];
}

export interface BrokerHostSim extends BusinessHostSim {
  tradingSkill?: number;
  brokerTrainingDone?: string[];
  brokerLicenseRevoked?: boolean;
  brokerLicenseRevokedAgeMonths?: number;
  clientFundsManaged?: number;
  heat?: number; // 0..100
  fakeBooksEnabled?: boolean;
  fakeBooksSkimmedTotal?: number;
  pendingBrokerEvent?: PendingBrokerEvent | null;
  pendingAuditEvent?: PendingAuditEvent | null;
  isFugitive?: boolean;
  jailCount?: number;
  prison?: PrisonState | null;
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function isStockBrokerJob(sim: Pick<BrokerHostSim, 'job'>): boolean {
  const t = (sim.job?.title ?? '').toLowerCase();
  const id = (sim.job?.id ?? '').toLowerCase();
  return id.includes('broker') || t.includes('broker') || t.includes('trader') || t.includes('fund manager');
}

export function isCorporateEmbezzleJob(sim: Pick<BrokerHostSim, 'job'>): boolean {
  if (!sim.job) return false;
  if (isStockBrokerJob(sim)) return true;
  const t = sim.job.title.toLowerCase();
  return (
    t.includes('bank') ||
    t.includes('teller') ||
    t.includes('accountant') ||
    t.includes('manager') ||
    t.includes('ceo') ||
    t.includes('director') ||
    t.includes('clerk') ||
    t.includes('cashier') ||
    t.includes('finance') ||
    t.includes('treasur')
  );
}

export function getMaxSharesForSkill(tradingSkill: number): number {
  if (tradingSkill >= 90) return 500;
  if (tradingSkill >= 60) return 100;
  if (tradingSkill >= 30) return 20;
  return 5;
}

export function getBrokerTierLabel(tradingSkill: number): string {
  if (tradingSkill >= 90) return 'Legend (Insider Info · 500 shares max)';
  if (tradingSkill >= 60) return 'Pro (Hot Tips · Short Sell · 100 shares max)';
  if (tradingSkill >= 30) return 'Trained (Trends · 20 shares max)';
  return 'Rookie (5 shares max)';
}

export function applyAsStockBroker<T extends BrokerHostSim>(prev: T): { ok: boolean; state: T; msg: string } {
  const done = prev.brokerTrainingDone ?? [];
  if (prev.brokerLicenseRevoked) {
    return {
      ok: false,
      state: prev,
      msg: 'Your FSCA Broker License is revoked! Pay R100,000 for reinstatement after 2 clean years.',
    };
  }
  if (!done.includes('finance_basics')) {
    return {
      ok: false,
      state: prev,
      msg: 'Complete [Matric / Finance Basics] training first before applying as Junior Broker.',
    };
  }
  if (prev.stats.smarts < 70) {
    return {
      ok: false,
      state: prev,
      msg: `You need Smarts 70+ to become a Stock Broker (currently ${prev.stats.smarts}%).`,
    };
  }
  if ((prev.jailCount ?? 0) > 0) {
    return {
      ok: false,
      state: prev,
      msg: 'Brokerages require a clean criminal record to start.',
    };
  }

  const skill = prev.tradingSkill ?? 8;
  const rank = [...BROKER_RANKS].reverse().find((r) => skill >= r.minSkill) ?? BROKER_RANKS[0];
  const agePrefix = formatAgeLabel(prev.age, prev.months ?? 0);
  const msg = `You were hired as ${rank.title} at Sandton Securities! Salary: R${rank.salary.toLocaleString('en-ZA')}/mo. Broker Mode ON!`;
  return {
    ok: true,
    state: {
      ...prev,
      job: {
        id: 'stock_broker',
        title: rank.title,
        workplace: 'Sandton Securities (JSE Desk)',
        monthlySalary: rank.salary,
      },
      tradingSkill: Math.max(8, skill),
      clientFundsManaged: Math.max(500000, prev.clientFundsManaged ?? 500000),
      logs: [
        ...prev.logs,
        {
          id: `log_broker_hire_${Date.now()}`,
          age: prev.age,
          months: prev.months ?? 0,
          text: `${agePrefix}: 📈 ${msg}`,
          tone: 'milestone',
        },
      ],
    },
    msg,
  };
}

export function completeBrokerTraining<T extends BrokerHostSim>(
  prev: T,
  courseId: BrokerTrainingDef['id']
): { ok: boolean; state: T; msg: string } {
  const course = BROKER_TRAINING_COURSES.find((c) => c.id === courseId);
  if (!course) return { ok: false, state: prev, msg: 'Course not found.' };
  const done = prev.brokerTrainingDone ?? [];
  if (done.includes(course.id)) {
    return { ok: false, state: prev, msg: `You already completed ${course.title}.` };
  }
  if (prev.money < course.cost) {
    return { ok: false, state: prev, msg: `Need R${course.cost.toLocaleString('en-ZA')} for ${course.title}.` };
  }

  const nextSkill = clamp((prev.tradingSkill ?? 0) + course.skillGain);
  const nextDone = [...done, course.id];
  const agePrefix = formatAgeLabel(prev.age, prev.months ?? 0);
  const msg = `Completed ${course.title}! Trading Skill +${course.skillGain} (now ${nextSkill}), Smarts +${course.smartsGain}.`;
  return {
    ok: true,
    state: {
      ...prev,
      money: prev.money - course.cost,
      stats: { ...prev.stats, smarts: clamp(prev.stats.smarts + course.smartsGain) },
      tradingSkill: nextSkill,
      brokerTrainingDone: nextDone,
      logs: [
        ...prev.logs,
        {
          id: `log_btrain_${Date.now()}`,
          age: prev.age,
          months: prev.months ?? 0,
          text: `${agePrefix}: 🎓 ${msg}`,
          tone: 'good',
        },
      ],
    },
    msg,
  };
}

export function reinstateBrokerLicense<T extends BrokerHostSim>(
  prev: T
): { ok: boolean; state: T; msg: string } {
  if (!prev.brokerLicenseRevoked) return { ok: false, state: prev, msg: 'License is already active.' };
  const nowMonths = prev.age * 12 + (prev.months ?? 0);
  const cleanMonths = nowMonths - (prev.brokerLicenseRevokedAgeMonths ?? 0);
  if (cleanMonths < 24) {
    return {
      ok: false,
      state: prev,
      msg: `Need 24 clean months (${Math.max(1, 24 - cleanMonths)} months left) to reinstate.`,
    };
  }
  if (prev.money < 100000) {
    return { ok: false, state: prev, msg: 'Need R100,000 fee to reinstate your FSCA Broker License.' };
  }
  const agePrefix = formatAgeLabel(prev.age, prev.months ?? 0);
  const msg = 'Your FSCA Stock Broker License has been reinstated! (-R100,000)';
  return {
    ok: true,
    state: {
      ...prev,
      money: prev.money - 100000,
      brokerLicenseRevoked: false,
      logs: [
        ...prev.logs,
        {
          id: `log_reinstate_${Date.now()}`,
          age: prev.age,
          months: prev.months ?? 0,
          text: `${agePrefix}: ✅ ${msg}`,
          tone: 'milestone',
        },
      ],
    },
    msg,
  };
}

// ========================================================
// EMBEZZLEMENT ENGINE (Businesses + Corporate Jobs)
// ========================================================
export const EMBEZZLE_AMOUNTS: {
  id: EmbezzleAmountId;
  label: string;
  rangeLabel: string;
  baseRiskPct: number;
  heatAdd: number;
  min: number;
  max: number;
}[] = [
  { id: 'small', label: 'Small Skim', rangeLabel: 'R1,000 – R5,000', baseRiskPct: 10, heatAdd: 12, min: 1000, max: 5000 },
  { id: 'medium', label: 'Medium Skim', rangeLabel: 'R10,000 – R50,000', baseRiskPct: 30, heatAdd: 22, min: 10000, max: 50000 },
  { id: 'big', label: 'Big Heist', rangeLabel: 'R100,000 – R500,000', baseRiskPct: 60, heatAdd: 35, min: 100000, max: 500000 },
  { id: 'safe', label: 'Clean Out The Safe', rangeLabel: 'All available money', baseRiskPct: 85, heatAdd: 45, min: 25000, max: 750000 },
];

export const EMBEZZLE_METHODS: {
  id: EmbezzleMethodId;
  label: string;
  desc: string;
  riskDeltaPct: number;
  onlyFor?: 'business' | 'job' | 'broker';
  minSmarts?: number;
}[] = [
  { id: 'fake_invoices', label: 'Fake Invoices', desc: 'Smarts 60+ · -10% caught chance', riskDeltaPct: -10, minSmarts: 60 },
  { id: 'till_skim', label: 'Till Skimming', desc: 'No skill needed · +20% risk if CCTV installed', riskDeltaPct: 5 },
  { id: 'client_funds', label: 'Client Funds (Broker Only)', desc: 'Trade client money for yourself · High reward', riskDeltaPct: 12, onlyFor: 'broker' },
  { id: 'ghost_employee', label: 'Ghost Employee', desc: 'Add fake worker salary · -15% risk', riskDeltaPct: -15 },
  { id: 'cook_books', label: 'Cook The Books', desc: 'Smarts 80+ · Edits Ledger numbers (SARS jail risk)', riskDeltaPct: -5, minSmarts: 80 },
  { id: 'staff_pension', label: 'Staff Pension Fund', desc: 'Business Owner · Staff Trust -50% if caught', riskDeltaPct: 0, onlyFor: 'business' },
  { id: 'supplier_credit', label: 'Supplier Credit Money', desc: 'Business Owner · Suppliers cut deliveries 3 mo if caught', riskDeltaPct: -5, onlyFor: 'business' },
  { id: 'paye_tax', label: 'SARS PAYE Tax Money', desc: 'Business Owner · SARS audit + fine if caught', riskDeltaPct: 5, onlyFor: 'business' },
];

export interface EmbezzleResult<T extends BrokerHostSim> {
  ok: boolean;
  caught: boolean;
  amount: number;
  state: T;
  msg: string;
  auditEvent?: PendingAuditEvent | null;
}

export function executeEmbezzlement<T extends BrokerHostSim>(
  prev: T,
  target: EmbezzleTarget,
  amountId: EmbezzleAmountId,
  methodId: EmbezzleMethodId
): EmbezzleResult<T> {
  const amtDef = EMBEZZLE_AMOUNTS.find((a) => a.id === amountId) ?? EMBEZZLE_AMOUNTS[0];
  const methodDef = EMBEZZLE_METHODS.find((m) => m.id === methodId) ?? EMBEZZLE_METHODS[0];
  if (methodDef.minSmarts && prev.stats.smarts < methodDef.minSmarts) {
    return {
      ok: false,
      caught: false,
      amount: 0,
      state: prev,
      msg: `Need Smarts ${methodDef.minSmarts}+ to use ${methodDef.label}.`,
    };
  }

  let hasCctv = false;
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const shopIdx = target.shopUid ? shops.findIndex((s) => s.uid === target.shopUid) : -1;
  if (shopIdx >= 0) {
    hasCctv = (shops[shopIdx].upgrades ?? []).includes('cctv');
  }

  const rawRisk =
    amtDef.baseRiskPct +
    methodDef.riskDeltaPct +
    (methodId === 'till_skim' && hasCctv ? 20 : 0);
  const riskPct = clamp(rawRisk, 5, 95);

  const amount =
    amountId === 'safe'
      ? Math.max(amtDef.min, Math.min(amtDef.max, Math.max(target.availablePool, 50000)))
      : randInt(amtDef.min, amtDef.max);

  const nextHeat = clamp((prev.heat ?? 0) + amtDef.heatAdd);
  const caught = Math.random() * 100 < riskPct;
  const agePrefix = formatAgeLabel(prev.age, prev.months ?? 0);

  if (!caught) {
    const next: T = {
      ...prev,
      money: prev.money + amount,
      heat: nextHeat,
      fakeBooksSkimmedTotal: (prev.fakeBooksSkimmedTotal ?? 0) + amount,
      logs: [
        ...prev.logs,
        {
          id: `log_emb_ok_${Date.now()}`,
          age: prev.age,
          months: prev.months ?? 0,
          text: `${agePrefix}: 💰 You embezzled R${amount.toLocaleString('en-ZA')} from ${target.label} (${methodDef.label}). No one noticed... yet! (Heat ${nextHeat}%)`,
          tone: 'good',
          effects: [
            { label: `+R${amount.toLocaleString('en-ZA')}`, positive: true },
            { label: `Heat +${amtDef.heatAdd}%`, positive: false },
          ],
        },
      ],
    };
    return {
      ok: true,
      caught: false,
      amount,
      state: next,
      msg: `You got away with it! +R${amount.toLocaleString('en-ZA')} added to Wallet. No one noticed... your hands are shaking. (Heat now ${nextHeat}%)`,
    };
  }

  // CAUGHT — generate appropriate scene!
  const isBroker = target.kind === 'job' && isStockBrokerJob(prev);
  let auditEvent: PendingAuditEvent;

  if (isBroker) {
    auditEvent = {
      id: `audit_fsca_${Date.now()}`,
      source: 'FSCA',
      emoji: '⚖️',
      title: 'FSCA Investigation — Client Funds!',
      story: `FSCA regulators froze your JSE desk over R${amount.toLocaleString('en-ZA')} missing from client accounts!`,
      amount,
      choices: [
        { id: 'return_money', label: `Return R${amount.toLocaleString('en-ZA')} Immediately`, sublabel: 'Lose Broker License · No jail', costCash: amount, positive: true },
        { id: 'lie_fsca', label: 'Lie To Investigators', sublabel: '70% chance 12 mo Jail + Lose License', danger: true },
        { id: 'flee_province', label: 'Flee To Another Province', sublabel: 'Become fugitive · Lose job & assets', danger: true },
      ],
    };
  } else if (amountId === 'small') {
    auditEvent = {
      id: `audit_small_${Date.now()}`,
      source: 'STAFF_CAUGHT',
      emoji: '👀',
      title: 'Caught Taking From The Till!',
      story: `A staff member spotted you skimming R${amount.toLocaleString('en-ZA')} from ${target.label}!`,
      amount,
      shopUid: target.shopUid,
      choices: [
        { id: 'bribe_staff', label: 'Bribe Them (-R5,000)', sublabel: 'They keep quiet · Heat +5%', costCash: 5000 },
        { id: 'threaten_staff', label: 'Threaten Them', sublabel: '50% chance they report you anyway!', danger: true },
        { id: 'confess_small', label: 'Confess & Repay', sublabel: `Repay R${amount.toLocaleString('en-ZA')} · Rep -10%, no jail`, positive: true },
      ],
    };
  } else {
    auditEvent = {
      id: `audit_sars_${Date.now()}`,
      source: 'SARS',
      emoji: '🚨',
      title: `SARS & Police Audit (${target.label})!`,
      story: `Investigators uncovered ${methodDef.label} covering R${amount.toLocaleString('en-ZA')}!`,
      amount,
      shopUid: target.shopUid,
      choices: [
        { id: 'pay_fine', label: `Pay Back + Fine (R${Math.round(amount * 1.5).toLocaleString('en-ZA')})`, sublabel: 'No jail · Rep -30%', positive: true },
        { id: 'hire_lawyer', label: 'Hire Lawyer (-R20,000)', sublabel: '50% chance to beat the case', costCash: 20000 },
        { id: 'run_away', label: 'Run Away (Fugitive)', sublabel: 'Lose job · Wanted by SAPS', danger: true },
        { id: 'confess_jail', label: 'Confess (12 mo Jail)', sublabel: 'Lose job/shop · Go to Kgosi Mampuru', danger: true },
      ],
    };
  }

  // Apply shop-specific consequences immediately if owner embezzlement caught
  if (shopIdx >= 0) {
    const biz = { ...shops[shopIdx] };
    if (methodId === 'staff_pension') biz.staffTrust = clamp((biz.staffTrust ?? 70) - 50);
    if (methodId === 'supplier_credit') biz.supplierTrust = clamp((biz.supplierTrust ?? 70) - 45);
    shops[shopIdx] = biz;
  }

  const next: T = {
    ...prev,
    ownedShops: shops,
    heat: nextHeat,
    pendingAuditEvent: auditEvent,
    logs: [
      ...prev.logs,
      {
        id: `log_emb_caught_${Date.now()}`,
        age: prev.age,
        months: prev.months ?? 0,
        text: `${agePrefix}: 🚨 CAUGHT embezzling R${amount.toLocaleString('en-ZA')} from ${target.label}! ${auditEvent.title}`,
        tone: 'bad',
      },
    ],
  };

  return { ok: true, caught: true, amount, state: next, msg: auditEvent.story, auditEvent };
}

export function resolveAuditEventChoice<T extends BrokerHostSim>(
  prev: T,
  ev: PendingAuditEvent,
  choiceId: string
): { state: T; msg: string; tone: 'normal' | 'good' | 'bad' } {
  const next: T = {
    ...prev,
    pendingAuditEvent: null,
    logs: [...prev.logs],
    stats: { ...prev.stats },
  };
  const nowMonths = next.age * 12 + (next.months ?? 0);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  let msg = '';
  let tone: 'normal' | 'good' | 'bad' = 'bad';

  const sendToJail = (months: number, crime: string) => {
    next.jailCount = (next.jailCount ?? 0) + 1;
    next.job = null;
    if (ev.shopUid && next.ownedShops) {
      next.ownedShops = next.ownedShops.filter((s) => s.uid !== ev.shopUid);
    }
    next.prison = {
      inPrison: true,
      facilityName: 'Kgosi Mampuru',
      charge: crime,
      sentenceYears: Math.max(1, Math.round(months / 12)),
      yearsLeft: Math.max(1, Math.round(months / 12)),
      sentenceMonths: months,
      monthsServed: 0,
      conduct: 50,
      respect: 20,
      fear: 15,
      bailAmount: 25000,
      didPrisonCourse: false,
      completedRehab: false,
      cellmateName: 'Sbu',
      cellmateRespect: 40,
      prisonGang: null,
      hasProtection: false,
      tattoos: [],
      jobsDone: 0,
      riotsJoined: 0,
      commissaryMoney: 0,
    };
    next.stats.happiness = clamp(next.stats.happiness - 25);
  };

  if (ev.source === 'FSCA') {
    if (choiceId === 'return_money') {
      next.money -= Math.min(next.money, ev.amount);
      next.brokerLicenseRevoked = true;
      next.brokerLicenseRevokedAgeMonths = nowMonths;
      next.job = null;
      next.heat = clamp((next.heat ?? 0) - 35);
      msg = `You repaid the client funds and surrendered your FSCA Broker License. No jail, but you're banned for 2 years.`;
      tone = 'normal';
    } else if (choiceId === 'lie_fsca') {
      if (Math.random() < 0.7) {
        next.brokerLicenseRevoked = true;
        next.brokerLicenseRevokedAgeMonths = nowMonths;
        sendToJail(12, 'FSCA Financial Fraud');
        msg = `You lied to FSCA — they proved everything! License revoked, sentenced to 12 months in jail.`;
      } else {
        next.heat = clamp((next.heat ?? 0) - 20);
        msg = `Miracle! Your story confused FSCA just enough to drop the charge for now.`;
        tone = 'good';
      }
    } else {
      next.isFugitive = true;
      next.job = null;
      next.brokerLicenseRevoked = true;
      next.brokerLicenseRevokedAgeMonths = nowMonths;
      msg = `You fled to another province as a fugitive to dodge FSCA!`;
    }
  } else if (ev.source === 'STAFF_CAUGHT') {
    if (choiceId === 'bribe_staff') {
      next.money -= 5000;
      next.heat = clamp((next.heat ?? 0) + 5);
      msg = `You bribed the witness R5,000 to stay silent about the till skim.`;
      tone = 'normal';
    } else if (choiceId === 'threaten_staff') {
      if (Math.random() < 0.5) {
        next.heat = clamp((next.heat ?? 0) + 25);
        msg = `Your threat backfired! They went straight to SAPS (+25% Heat)!`;
      } else {
        msg = `The staff member got scared and stayed quiet.`;
        tone = 'normal';
      }
    } else {
      next.money -= Math.min(next.money, ev.amount);
      next.reputation = clamp((next.reputation ?? 50) - 10);
      msg = `You confessed and put back R${ev.amount.toLocaleString('en-ZA')}. No jail, slight rep hit.`;
      tone = 'good';
    }
  } else {
    // SARS
    if (choiceId === 'pay_fine') {
      const fine = Math.round(ev.amount * 1.5);
      next.money -= fine;
      next.reputation = clamp((next.reputation ?? 50) - 30);
      next.heat = clamp((next.heat ?? 0) - 45);
      msg = `You settled the SARS audit & fine (-R${fine.toLocaleString('en-ZA')}). Avoided jail (-30% Rep).`;
      tone = 'normal';
    } else if (choiceId === 'hire_lawyer') {
      next.money -= 20000;
      if (Math.random() < 0.5) {
        next.heat = clamp((next.heat ?? 0) - 40);
        msg = `Your lawyer tore the SARS case apart (-R20,000 fees)! Case dismissed!`;
        tone = 'good';
      } else {
        sendToJail(12, 'Tax Evasion & Embezzlement');
        msg = `Your lawyer lost the case (-R20,000)! Sentenced to 12 months in jail.`;
      }
    } else if (choiceId === 'run_away') {
      next.isFugitive = true;
      next.job = null;
      msg = `You went on the run from SARS and SAPS! You are now a fugitive.`;
    } else {
      sendToJail(12, 'Embezzlement');
      msg = `You confessed and were sentenced to 12 months in Kgosi Mampuru Prison.`;
    }
  }

  next.logs.push({
    id: `log_audit_res_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ⚖️ ${msg}`,
    tone,
  });

  return { state: next, msg, tone };
}

export function lowerHeatAction<T extends BrokerHostSim>(
  prev: T,
  action: 'lay_low' | 'accountant' | 'charity' | 'bribe_auditor'
): { ok: boolean; state: T; msg: string; tone: 'good' | 'bad' | 'normal' } {
  const agePrefix = formatAgeLabel(prev.age, prev.months ?? 0);
  let heatDelta = 0;
  let cashCost = 0;
  let repDelta = 0;
  let msg = '';
  let tone: 'good' | 'bad' | 'normal' = 'good';

  if (action === 'lay_low') {
    heatDelta = -20;
    msg = 'You laid low for a cycle. Heat dropped -20%.';
  } else if (action === 'accountant') {
    cashCost = 10000;
    heatDelta = -30;
    msg = 'You hired a sharp accountant (-R10,000) to tidy up the books. Heat -30%.';
  } else if (action === 'charity') {
    cashCost = 5000;
    heatDelta = -10;
    repDelta = 5;
    msg = 'You donated R5,000 to township charity. Heat -10%, Rep +5%.';
  } else {
    cashCost = 20000;
    if (Math.random() < 0.2) {
      heatDelta = 50;
      tone = 'bad';
      msg = 'BACKFIRE! The auditor was honest and reported your R20,000 bribe! Heat +50%!!';
    } else {
      heatDelta = -50;
      msg = 'The auditor pocketed R20,000 and closed the file! Heat -50%.';
    }
  }

  if (prev.money < cashCost) {
    return { ok: false, state: prev, msg: `Need R${cashCost.toLocaleString('en-ZA')} cash.`, tone: 'bad' };
  }

  const nextHeat = clamp((prev.heat ?? 0) + heatDelta);
  return {
    ok: true,
    tone,
    msg,
    state: {
      ...prev,
      money: prev.money - cashCost,
      heat: nextHeat,
      reputation: clamp((prev.reputation ?? 50) + repDelta),
      logs: [
        ...prev.logs,
        {
          id: `log_heat_${Date.now()}`,
          age: prev.age,
          months: prev.months ?? 0,
          text: `${agePrefix}: 🧊 ${msg} (Heat now ${nextHeat}%)`,
          tone,
        },
      ],
    },
  };
}

// ========================================================
// TURN TICK: Heat/Audit checks + Broker XP + Broker Work/Insider Events
// ========================================================
export function processBrokerAndAuditTurn<T extends BrokerHostSim>(next: T): void {
  const heat = next.heat ?? 0;

  // 1. Audit check
  if (!next.pendingAuditEvent && (heat > 80 || (heat > 50 && Math.random() < 0.3))) {
    const amt = Math.max(25000, Math.round((next.fakeBooksSkimmedTotal ?? 30000) * 0.6));
    next.pendingAuditEvent = {
      id: `audit_rand_${Date.now()}`,
      source: isStockBrokerJob(next) ? 'FSCA' : 'SARS',
      emoji: '🚨',
      title: isStockBrokerJob(next) ? 'Surprise FSCA Audit!' : 'Surprise SARS Tax Audit!',
      story: `Your Heat hit ${heat}%! Investigators arrived unannounced demanding proof for R${amt.toLocaleString('en-ZA')}.`,
      amount: amt,
      choices: [
        { id: 'pay_fine', label: `Settle + Fine (R${Math.round(amt * 1.5).toLocaleString('en-ZA')})`, sublabel: 'No jail · Rep -30%', positive: true },
        { id: 'hire_lawyer', label: 'Hire Lawyer (-R20,000)', sublabel: '50% chance to beat the audit', costCash: 20000 },
        { id: 'run_away', label: 'Run Away (Fugitive)', sublabel: 'Lose job · Wanted', danger: true },
        { id: 'confess_jail', label: 'Confess (12 mo Jail)', sublabel: 'Serve time at Kgosi Mampuru', danger: true },
      ],
    };
  }

  // 2. Broker On-The-Job training + Work Events / Insider Trading
  if (!isStockBrokerJob(next) || next.pendingBrokerEvent) return;

  next.tradingSkill = clamp((next.tradingSkill ?? 0) + 5);
  next.stats.smarts = clamp(next.stats.smarts + 5);

  // Auto-promote if skill qualifies
  const eligibleRank = [...BROKER_RANKS].reverse().find((r) => (next.tradingSkill ?? 0) >= r.minSkill);
  if (eligibleRank && next.job && eligibleRank.salary > next.job.monthlySalary) {
    next.job = { ...next.job, title: eligibleRank.title, monthlySalary: eligibleRank.salary };
    const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
    next.logs.push({
      id: `log_bpromo_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: 🎉 Promoted to ${eligibleRank.title}! Salary now R${eligibleRank.salary.toLocaleString('en-ZA')}/mo!`,
      tone: 'milestone',
    });
  }

  if ((next.tradingSkill ?? 0) > 70 && Math.random() < 0.35) {
    next.pendingBrokerEvent = {
      id: `br_insider_${Date.now()}`,
      kind: 'insider_tip',
      emoji: '🤫',
      title: 'ILLEGAL INSIDER TIP (SHP)',
      story: `A CEO friend whispers at lunch: "Shoprite (SHP) is announcing record profits tomorrow morning."`,
      choices: [
        { id: 'buy_insider', label: 'Buy Now (Illegal Insider Trade)', sublabel: '+R100,000 profit · Heat +30% (FSCA jail risk)', danger: true },
        { id: 'ignore_insider', label: 'Ignore — Stay Clean', sublabel: 'Zero heat · Reputation +3%', positive: true },
      ],
    };
    return;
  }

  const events: PendingBrokerEvent[] = [
    {
      id: `br_npn_${Date.now()}`,
      kind: 'client_npn',
      emoji: '📈',
      title: 'Client Asks About Naspers (NPN)',
      story: `A big Sandton client calls your desk: "Should I Buy, Hold, or Sell NPN today?"`,
      choices: [
        { id: 'buy', label: 'Advise BUY', sublabel: 'Right call = +R5,000 bonus & +6 Skill', positive: true },
        { id: 'hold', label: 'Advise HOLD', sublabel: 'Safe middle call' },
        { id: 'sell', label: 'Advise SELL', sublabel: 'Big gain if dip hits' },
      ],
    },
    {
      id: `br_crash_${Date.now()}`,
      kind: 'market_crash',
      emoji: '📉',
      title: 'Market Crash! SHP -20%',
      story: `Shoprite dropped 20% in 10 minutes! Your clients are panicking on the phone.`,
      choices: [
        { id: 'sell_all', label: 'Sell Everything', sublabel: 'Client Trust -10%, safe cash' },
        { id: 'hold_firm', label: 'Hold Through Panic', sublabel: 'Risky — big bonus if rebounds' },
        { id: 'buy_dip', label: 'Buy The Dip!', sublabel: 'High reward (+R12,000) if market bounces', positive: true },
      ],
    },
    {
      id: `br_push_${Date.now()}`,
      kind: 'bad_stock_push',
      emoji: '🐍',
      title: 'Boss Says: Push A Bad Stock',
      story: `Your boss leans over: "Dump this weak penny stock onto your clients and I'll cut you +R10,000 commission."`,
      choices: [
        { id: 'push_it', label: 'Push It (+R10,000)', sublabel: 'Reputation -20%, Heat +15% if caught', danger: true },
        { id: 'refuse_push', label: 'Refuse Boss', sublabel: 'Boss annoyed · Clean conscience', positive: true },
      ],
    },
  ];
  next.pendingBrokerEvent = events[Math.floor(Math.random() * events.length)];
}

export function resolveBrokerEventChoice<T extends BrokerHostSim>(
  prev: T,
  ev: PendingBrokerEvent,
  choiceId: string
): { state: T; msg: string; tone: 'normal' | 'good' | 'bad' | 'milestone' } {
  const next: T = { ...prev, pendingBrokerEvent: null, logs: [...prev.logs] };
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  let msg = '';
  let tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal';

  if (ev.kind === 'insider_tip') {
    if (choiceId === 'buy_insider') {
      next.money += 100000;
      next.heat = clamp((next.heat ?? 0) + 30);
      tone = 'milestone';
      msg = `Your insider SHP trade exploded! +R100,000 profit added — Heat surged +30% (now ${next.heat}%)!`;
    } else {
      next.reputation = clamp((next.reputation ?? 50) + 3);
      tone = 'good';
      msg = `You ignored the illegal insider tip and kept your Broker License squeaky clean (+3% Rep).`;
    }
  } else if (ev.kind === 'client_npn') {
    const win = Math.random() < ((next.tradingSkill ?? 20) >= 40 ? 0.65 : 0.45);
    if (win) {
      next.money += 5000;
      next.tradingSkill = clamp((next.tradingSkill ?? 0) + 6);
      tone = 'good';
      msg = `Great call advising ${choiceId.toUpperCase()} on NPN! Client made bank (+R5,000 bonus, +6 Skill).`;
    } else {
      next.reputation = clamp((next.reputation ?? 50) - 6);
      tone = 'bad';
      msg = `NPN swung against your ${choiceId.toUpperCase()} call. Client Trust -6%.`;
    }
  } else if (ev.kind === 'market_crash') {
    if (choiceId === 'buy_dip' && Math.random() < 0.6) {
      next.money += 12000;
      next.tradingSkill = clamp((next.tradingSkill ?? 0) + 8);
      tone = 'milestone';
      msg = `SHP bounced right back! Buying the dip made you a Sandton hero (+R12,000 bonus)!`;
    } else if (choiceId === 'sell_all') {
      next.reputation = clamp((next.reputation ?? 50) - 8);
      tone = 'normal';
      msg = `You exited all SHP positions during the panic. Clients grumbled (-8% Rep).`;
    } else {
      next.money += 3000;
      tone = 'good';
      msg = `Markets stabilized after the SHP wobble (+R3,000 fee bonus).`;
    }
  } else {
    if (choiceId === 'push_it') {
      next.money += 10000;
      next.heat = clamp((next.heat ?? 0) + 15);
      next.reputation = clamp((next.reputation ?? 50) - 20);
      tone = 'bad';
      msg = `You pushed the bad stock for +R10,000 commission! Clients noticed (-20% Rep, +15% Heat).`;
    } else {
      tone = 'good';
      msg = `You refused to scam your clients. Your boss frowned, but you kept your integrity.`;
    }
  }

  next.logs.push({
    id: `log_broker_ev_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${ev.emoji} ${msg}`,
    tone,
  });

  return { state: next, msg, tone };
}

export function getRealVsFakeLedgerEntries<T extends { id: string; description: string; amountZar: number; balanceAfterZar: number; age: number; months?: number; category: string }>(
  entries: T[],
  showFake: boolean,
  skimmedTotal: number
): T[] {
  if (!showFake || skimmedTotal <= 0) return entries;
  return entries.map((e, i) => {
    if (i < 4 && e.amountZar < 0) {
      return { ...e, amountZar: Math.round(e.amountZar * 0.7), description: `${e.description} [Adjusted]` };
    }
    return e;
  });
}
