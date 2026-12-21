import { applyPlayerPolicyReform } from '../world/politicsAndPolicies';
import type { PolicyState } from '../world/types';
import type { SimState } from './mylife';
import { formatRand } from './mylife';
import {
  createDefaultCareerMetrics,
  getCareerWorldTransformPopup,
  resolveCareerWorldId,
} from './careerWorld';

export interface TaxReceipt {
  age: number;
  months: number;
  grossSalary: number;
  payeTax: number;
  grossBusinessProfit: number;
  businessTax: number;
  totalTaxPaid: number;
  effectivePayePct: number;
  corporateRatePct: number;
  vatRatePct: number;
}

export interface PoliticalOfficeState {
  roleId: 'councillor' | 'mayor' | 'minister' | 'president';
  title: string;
  partyName: string;
  termYearsLeft: number;
  approvalRating: number;
  policiesEnacted: number;
}

export interface FictionalPoliticalParty {
  id: string;
  name: string;
  abbr: string;
  platform: string;
  emoji: string;
}

export const FICTIONAL_SA_PARTIES: FictionalPoliticalParty[] = [
  {
    id: 'muc',
    name: 'Mzansi Unity Coalition',
    abbr: 'MUC',
    platform: 'Balanced infrastructure growth, moderate tax & clean-grid rollout',
    emoji: '🤝',
  },
  {
    id: 'cba',
    name: 'Civic Builders Alliance',
    abbr: 'CBA',
    platform: 'Municipal water/roads, small-business tax relief & job growth',
    emoji: '🏗️',
  },
  {
    id: 'uwm',
    name: 'Ubuntu Social Forum',
    abbr: 'USF',
    platform: 'Public healthcare, free TVET/NSFAS expansion & wage support',
    emoji: '🩺',
  },
  {
    id: 'prf',
    name: 'Progressive Market Party',
    abbr: 'PMP',
    platform: 'Investment incentives, solar deregulation & export ports',
    emoji: '📈',
  },
];

/**
 * Computes progressive SA SARS-inspired PAYE income tax for a work period (e.g. 6 months).
 * Scales brackets smoothly with `payeMultiplier` from WorldState government policies.
 */
export function calculatePayeForPeriod(
  periodGross: number,
  monthsInPeriod: number,
  payeMultiplier: number = 1
): { tax: number; net: number; effectivePct: number } {
  if (periodGross <= 0 || monthsInPeriod <= 0) {
    return { tax: 0, net: periodGross, effectivePct: 0 };
  }
  const annualEquivalent = periodGross * (12 / monthsInPeriod);
  const taxFreeThreshold = 95750; // SA annual primary rebate threshold baseline
  if (annualEquivalent <= taxFreeThreshold) {
    return { tax: 0, net: periodGross, effectivePct: 0 };
  }

  let annualTax = 0;
  const taxable = annualEquivalent;

  // Progressive SA-style annual brackets
  if (taxable <= 237100) {
    annualTax = (taxable - taxFreeThreshold) * 0.18;
  } else if (taxable <= 370500) {
    annualTax = (237100 - taxFreeThreshold) * 0.18 + (taxable - 237100) * 0.26;
  } else if (taxable <= 512800) {
    annualTax =
      (237100 - taxFreeThreshold) * 0.18 +
      (370500 - 237100) * 0.26 +
      (taxable - 370500) * 0.31;
  } else if (taxable <= 673000) {
    annualTax =
      (237100 - taxFreeThreshold) * 0.18 +
      (370500 - 237100) * 0.26 +
      (512800 - 370500) * 0.31 +
      (taxable - 512800) * 0.36;
  } else if (taxable <= 857900) {
    annualTax =
      (237100 - taxFreeThreshold) * 0.18 +
      (370500 - 237100) * 0.26 +
      (512800 - 370500) * 0.31 +
      (673000 - 512800) * 0.36 +
      (taxable - 673000) * 0.39;
  } else {
    annualTax =
      (237100 - taxFreeThreshold) * 0.18 +
      (370500 - 237100) * 0.26 +
      (512800 - 370500) * 0.31 +
      (673000 - 512800) * 0.36 +
      (857900 - 673000) * 0.39 +
      (taxable - 857900) * 0.42;
  }

  const periodTax = Math.max(
    0,
    Math.round(annualTax * (monthsInPeriod / 12) * Math.max(0.65, Math.min(1.45, payeMultiplier)))
  );
  const clampedTax = Math.min(Math.round(periodGross * 0.44), periodTax);
  const effectivePct = Math.round((clampedTax / periodGross) * 100);
  return {
    tax: clampedTax,
    net: periodGross - clampedTax,
    effectivePct,
  };
}

/**
 * Computes Business / Corporate Income Tax on shop profits.
 */
export function calculateBusinessTax(
  grossProfit: number,
  corporateTaxRate: number = 0.27
): { tax: number; net: number } {
  if (grossProfit <= 0) return { tax: 0, net: grossProfit };
  const clampedRate = Math.max(0.12, Math.min(0.4, corporateTaxRate));
  const tax = Math.round(grossProfit * clampedRate);
  return { tax, net: grossProfit - tax };
}

/**
 * Computes VAT component on retail / luxury / vehicle / grocery purchases.
 */
export function calculateVatBreakdown(
  netPrice: number,
  vatRate: number = 0.15
): { netPrice: number; vatAmount: number; totalWithVat: number } {
  const clamped = Math.max(0.08, Math.min(0.22, vatRate));
  const vatAmount = Math.round(netPrice * clamped);
  return {
    netPrice,
    vatAmount,
    totalWithVat: netPrice + vatAmount,
  };
}

export function voteInNationalElection(
  prev: SimState,
  partyId: string
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'You are no longer alive.' };
  if (prev.age < 18) return { state: prev, ok: false, msg: 'IEC voter registration starts at Age 18.' };
  if (prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Cannot campaign from prison.' };

  const party = FICTIONAL_SA_PARTIES.find((p) => p.id === partyId) ?? FICTIONAL_SA_PARTIES[0];
  const next: SimState = structuredClone(prev);
  next.stats.happiness = Math.min(100, next.stats.happiness + 4);
  next.stats.smarts = Math.min(100, next.stats.smarts + 2);
  next.karma = Math.min(100, (next.karma ?? 50) + 4);

  if (next.worldState) {
    next.worldState.government.publicApproval = Math.max(
      20,
      Math.min(92, next.worldState.government.publicApproval + (partyId === 'muc' ? 3 : -1))
    );
  }

  next.logs.push({
    id: `log_vote_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `Age: ${next.age} years${next.months ? ` ${next.months} months` : ''}: 🗳️ Cast your IEC ballot for ${party.name} (${party.abbr}).`,
    tone: 'good',
  });

  return {
    state: next,
    ok: true,
    msg: `You voted for ${party.name} (${party.abbr})! Civic pride +4 Happiness, +2 Smarts.`,
  };
}

export interface PoliticalOfficeOption {
  roleId: PoliticalOfficeState['roleId'];
  title: string;
  minAge: number;
  minSmarts: number;
  campaignCost: number;
  monthlySalary: number;
  requiredQualIds: string[];
  powers: string;
}

export const POLITICAL_OFFICE_TRACK: PoliticalOfficeOption[] = [
  {
    roleId: 'councillor',
    title: 'Ward Councillor',
    minAge: 21,
    minSmarts: 56,
    campaignCost: 8500,
    monthlySalary: 28500,
    requiredQualIds: ['hc_civic_governance', 'dip_public_admin', 'bach_polsci_gov', 'hon_public_policy'],
    powers: 'Advocate for local water, clinic & pothole budgets in the metro.',
  },
  {
    roleId: 'mayor',
    title: 'Executive Mayor',
    minAge: 26,
    minSmarts: 70,
    campaignCost: 45000,
    monthlySalary: 78000,
    requiredQualIds: ['bach_polsci_gov', 'hon_public_policy', 'msc_policing_policy', 'msc_mba', 'phd_public_admin'],
    powers: 'Adjust municipal infrastructure & policing funding levels.',
  },
  {
    roleId: 'minister',
    title: 'Cabinet Minister',
    minAge: 30,
    minSmarts: 78,
    campaignCost: 140000,
    monthlySalary: 115000,
    requiredQualIds: ['hon_public_policy', 'msc_policing_policy', 'msc_mcom_finance', 'phd_public_admin', 'phd_law_lld'],
    powers: 'Reform national Healthcare, Education, Infrastructure & Policing allocations.',
  },
  {
    roleId: 'president',
    title: 'President of the Republic',
    minAge: 35,
    minSmarts: 82,
    campaignCost: 450000,
    monthlySalary: 185000,
    requiredQualIds: ['msc_policing_policy', 'msc_mcom_finance', 'msc_mba', 'phd_public_admin', 'phd_law_lld', 'phd_economics'],
    powers: 'Full Union Buildings mandate: set PAYE Tax, Corporate Tax, VAT & National Budgets.',
  },
];

export function runForPoliticalOffice(
  prev: SimState,
  roleId: PoliticalOfficeState['roleId'],
  partyId: string
): { state: SimState; ok: boolean; won: boolean; msg: string } {
  const opt = POLITICAL_OFFICE_TRACK.find((o) => o.roleId === roleId);
  if (!opt) return { state: prev, ok: false, won: false, msg: 'Political office not found.' };
  if (prev.prison?.inPrison || prev.hasCriminalRecord) {
    return {
      state: prev,
      ok: false,
      won: false,
      msg: 'IEC ethics rules require a clean criminal record to hold public office.',
    };
  }
  if (prev.age < opt.minAge) {
    return { state: prev, ok: false, won: false, msg: `Requires Age ${opt.minAge}+.` };
  }
  if (prev.stats.smarts < opt.minSmarts) {
    return { state: prev, ok: false, won: false, msg: `Requires ${opt.minSmarts}% Smarts.` };
  }

  const quals = new Set(prev.completedQualifications ?? []);
  const hasQual = opt.requiredQualIds.some((id) => quals.has(id));
  if (!hasQual) {
    return {
      state: prev,
      ok: false,
      won: false,
      msg: `Strict professional requirement: complete a matching Governance / Policy / Law / Finance qualification first.`,
    };
  }

  if (prev.money < opt.campaignCost) {
    return {
      state: prev,
      ok: false,
      won: false,
      msg: `Campaign requires ${formatRand(opt.campaignCost)} deposit.`,
    };
  }

  const party = FICTIONAL_SA_PARTIES.find((p) => p.id === partyId) ?? FICTIONAL_SA_PARTIES[0];
  const next: SimState = structuredClone(prev);
  next.money -= opt.campaignCost;

  // Win probability scales with Smarts, Reputation & prior political experience
  const priorExpBonus = prev.politicalOffice ? 0.18 : 0;
  const winChance = Math.min(
    0.92,
    0.45 + (prev.stats.smarts - 55) * 0.008 + ((prev.reputation ?? 50) - 50) * 0.004 + priorExpBonus
  );
  const won = Math.random() < winChance;

  const ageLabel = `Age: ${next.age} years${next.months ? ` ${next.months} months` : ''}`;

  if (!won) {
    next.stats.happiness = Math.max(0, next.stats.happiness - 10);
    next.logs.push({
      id: `log_pol_loss_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${ageLabel}: 🗳️ Narrowly lost the election for ${opt.title} (${party.abbr}) after spending ${formatRand(opt.campaignCost)}.`,
      tone: 'bad',
    });
    return {
      state: next,
      ok: true,
      won: false,
      msg: `You ran a strong campaign for ${opt.title} (${party.abbr}) but narrowly missed out on election night.`,
    };
  }

  next.politicalOffice = {
    roleId: opt.roleId,
    title: opt.title,
    partyName: party.name,
    termYearsLeft: 5,
    approvalRating: 62,
    policiesEnacted: 0,
  };
  next.job = {
    id: roleId === 'president' ? 'president_republic' : roleId === 'minister' ? 'cabinet_minister' : roleId === 'mayor' ? 'executive_mayor' : 'ward_councillor',
    title: opt.title,
    sector: 'Politics',
    workplace: roleId === 'president' || roleId === 'minister' ? 'Union Buildings, Pretoria' : 'Metro Council Chambers',
    monthlySalary: opt.monthlySalary,
    hoursPerWeek: 54,
    promotions: 0,
  };
  next.reputation = Math.min(100, (next.reputation ?? 50) + 18);
  next.stats.happiness = Math.min(100, next.stats.happiness + 18);
  if (next.worldState) {
    next.worldState.government.administrationName = `${party.name} Government`;
    next.worldState.government.publicApproval = 62;
  }

  const cwId = resolveCareerWorldId(next);
  if (cwId) {
    const jobKey = `${cwId}:${next.job.id}`;
    next.careerWorldMetrics = createDefaultCareerMetrics(cwId, opt.title, jobKey);
    next.pendingCareerTransformPopup = getCareerWorldTransformPopup(opt.title, cwId, jobKey);
  }

  next.logs.push({
    id: `log_pol_win_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${ageLabel}: 🏛️ ELECTED ${opt.title.toUpperCase()} (${party.abbr})! Salary: ${formatRand(opt.monthlySalary)}/mo.`,
    tone: 'milestone',
  });

  return {
    state: next,
    ok: true,
    won: true,
    msg: `Victory! Sworn in as ${opt.title} for ${party.name}! You now earn ${formatRand(
      opt.monthlySalary
    )}/mo and can enact national policy.`,
  };
}

export function enactPoliticalPolicy(
  prev: SimState,
  patch: Partial<PolicyState>,
  summaryLabel: string
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.politicalOffice) {
    return {
      state: prev,
      ok: false,
      msg: 'You must hold elected office (Councillor, Mayor, Minister, or President) to enact policy.',
    };
  }
  const role = prev.politicalOffice.roleId;
  const touchesNationalTaxes =
    patch.payeTaxMultiplier !== undefined ||
    patch.corporateTaxRate !== undefined ||
    patch.vatRate !== undefined;
  if (touchesNationalTaxes && role !== 'president' && role !== 'minister') {
    return {
      state: prev,
      ok: false,
      msg: 'National Tax rates (PAYE / Corporate / VAT) require Cabinet Minister or President office.',
    };
  }

  const next: SimState = structuredClone(prev);
  if (next.worldState) {
    next.worldState.government = applyPlayerPolicyReform(next.worldState.government, patch);
  }
  if (next.politicalOffice) {
    next.politicalOffice.policiesEnacted += 1;
    next.politicalOffice.approvalRating = Math.max(
      25,
      Math.min(95, next.politicalOffice.approvalRating + 2)
    );
  }

  return {
    state: next,
    ok: true,
    msg: `Policy enacted by ${prev.politicalOffice.title}: ${summaryLabel}. World economy & infrastructure updated!`,
  };
}
