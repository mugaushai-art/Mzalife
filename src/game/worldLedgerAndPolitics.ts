export type LedgerCategory =
  | 'Salary'
  | 'Music Royalties & Gigs'
  | 'Business & Tenders'
  | 'Taxes (SARS)'
  | 'Education'
  | 'Housing & Assets'
  | 'Travel & Visas'
  | 'Entertainment & Mini-Games'
  | 'Crime & Legal'
  | 'General';

export interface LedgerEntry {
  id: string;
  age: number;
  months: number;
  category: LedgerCategory;
  description: string;
  amountZar: number; // positive = inflow, negative = outflow
  balanceAfterZar: number;
}

export function createLedgerEntry(
  age: number,
  months: number,
  category: LedgerCategory,
  description: string,
  amountZar: number,
  balanceAfterZar: number
): LedgerEntry {
  return {
    id: `led_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    age,
    months,
    category,
    description,
    amountZar: Math.round(amountZar),
    balanceAfterZar: Math.round(balanceAfterZar),
  };
}

export function summarizeLedger(entries: LedgerEntry[]): {
  totalInflow: number;
  totalOutflow: number;
  netFlow: number;
  byCategory: Record<string, number>;
} {
  let totalInflow = 0;
  let totalOutflow = 0;
  const byCategory: Record<string, number> = {};
  for (const e of entries) {
    if (e.amountZar >= 0) totalInflow += e.amountZar;
    else totalOutflow += Math.abs(e.amountZar);
    byCategory[e.category] = (byCategory[e.category] ?? 0) + e.amountZar;
  }
  return {
    totalInflow,
    totalOutflow,
    netFlow: totalInflow - totalOutflow,
    byCategory,
  };
}

// =========================================================================
// 20 CONSTITUTIONAL CABINET PORTFOLIOS & GOVERNANCE GUARDS
// =========================================================================
export interface CabinetPortfolioDef {
  id: string;
  title: string;
  emoji: string;
  budgetDomain: string;
}

export const CABINET_PORTFOLIOS_20: CabinetPortfolioDef[] = [
  { id: 'cab_finance', title: 'Minister of Finance (National Treasury)', emoji: '💰', budgetDomain: 'Fiscal & Tax Allocation' },
  { id: 'cab_health', title: 'Minister of Health', emoji: '🏥', budgetDomain: 'Public Hospitals & Clinics' },
  { id: 'cab_basic_ed', title: 'Minister of Basic Education', emoji: '🏫', budgetDomain: 'Schools & Matric Support' },
  { id: 'cab_higher_ed', title: 'Minister of Higher Education & Training', emoji: '🎓', budgetDomain: 'Universities & TVET NSFAS' },
  { id: 'cab_home_affairs', title: 'Minister of Home Affairs', emoji: '🛂', budgetDomain: 'Smart ID & SA Passports' },
  { id: 'cab_justice', title: 'Minister of Justice & Constitutional Development', emoji: '⚖️', budgetDomain: 'Courts Administration (Never Verdicts)' },
  { id: 'cab_police', title: 'Minister of Police', emoji: '🚓', budgetDomain: 'Community Policing Budgets' },
  { id: 'cab_energy', title: 'Minister of Electricity & Energy', emoji: '⚡', budgetDomain: 'Grid Reliability & Renewables' },
  { id: 'cab_trade', title: 'Minister of Trade, Industry & Competition', emoji: '🏭', budgetDomain: 'Industrial Hubs & Exports' },
  { id: 'cab_transport', title: 'Minister of Transport', emoji: '🚆', budgetDomain: 'PRASA, Roads & Airports' },
  { id: 'cab_agriculture', title: 'Minister of Agriculture & Land Reform', emoji: '🌾', budgetDomain: 'Food Security & Farms' },
  { id: 'cab_water', title: 'Minister of Water & Sanitation', emoji: '💧', budgetDomain: 'Dams & Bulk Water Supply' },
  { id: 'cab_labour', title: 'Minister of Employment & Labour', emoji: '👷', budgetDomain: 'Workplace Standards & UIF' },
  { id: 'cab_social_dev', title: 'Minister of Social Development', emoji: '🤝', budgetDomain: 'SASSA Social Grants' },
  { id: 'cab_comms', title: 'Minister of Communications & Digital Tech', emoji: '📡', budgetDomain: 'Spectrum & Broadband' },
  { id: 'cab_tourism', title: 'Minister of Tourism', emoji: '🗺️', budgetDomain: 'International Visitor Marketing' },
  { id: 'cab_sports_arts', title: 'Minister of Sports, Arts & Culture', emoji: '🎭', budgetDomain: 'Creative Grants & Stadiums' },
  { id: 'cab_foreign', title: 'Minister of International Relations (DIRCO)', emoji: '🌐', budgetDomain: 'Embassies & Diplomacy' },
  { id: 'cab_environment', title: 'Minister of Forestry, Fisheries & Environment', emoji: '🌿', budgetDomain: 'SANParks & Conservation' },
  { id: 'cab_human_settlements', title: 'Minister of Human Settlements', emoji: '🏘️', budgetDomain: 'Affordable Housing & Deeds' },
];

export interface CustomPoliticalParty {
  id: string;
  name: string;
  abbr: string;
  ideology: string;
  foundedAge: number;
  seatSharePct: number;
}

export interface ExpandedPoliticsState {
  foundedParty: CustomPoliticalParty | null;
  parliamentSeatSharePct: number;
  coalitionPartners: string[];
  appointedCabinet: Record<string, string>; // portfolioId -> appointeeName
  impeachmentRiskPct: number;
  judicialStrikesCount: number;
  sarbIndependenceIntact: boolean;
  constitutionalLog: string[];
}

export function createInitialExpandedPolitics(): ExpandedPoliticsState {
  return {
    foundedParty: null,
    parliamentSeatSharePct: 0,
    coalitionPartners: [],
    appointedCabinet: {},
    impeachmentRiskPct: 0,
    judicialStrikesCount: 0,
    sarbIndependenceIntact: true,
    constitutionalLog: [],
  };
}

export function foundCustomPoliticalParty(
  politics: ExpandedPoliticsState,
  opts: { name: string; abbr: string; ideology: string; playerAge: number; playerMoney: number; playerSmarts: number }
): { nextPolitics: ExpandedPoliticsState; moneyDelta: number; ok: boolean; msg: string } {
  if (opts.playerAge < 18) return { nextPolitics: politics, moneyDelta: 0, ok: false, msg: 'IEC registration requires Age 18+.' };
  const cleanName = opts.name.trim();
  const cleanAbbr = opts.abbr.trim().toUpperCase().slice(0, 6);
  if (cleanName.length < 3 || cleanAbbr.length < 2) {
    return { nextPolitics: politics, moneyDelta: 0, ok: false, msg: 'Enter a valid party name (3+ chars) and abbreviation (2-6 chars).' };
  }
  const deposit = 200000;
  if (opts.playerMoney < deposit) {
    return { nextPolitics: politics, moneyDelta: 0, ok: false, msg: 'IEC National Party Registration Deposit costs R200,000.' };
  }
  const next = structuredClone(politics);
  const initialShare = Math.min(28, Math.max(4, Math.round(opts.playerSmarts / 7)));
  next.foundedParty = {
    id: `party_custom_${Date.now()}`,
    name: cleanName,
    abbr: cleanAbbr,
    ideology: opts.ideology || 'Civic Renewal & Growth',
    foundedAge: opts.playerAge,
    seatSharePct: initialShare,
  };
  next.parliamentSeatSharePct = initialShare;
  next.constitutionalLog.unshift(`Age ${opts.playerAge}: Founded ${cleanName} (${cleanAbbr}) with ${initialShare}% initial National Assembly projection.`);
  return {
    nextPolitics: next,
    moneyDelta: -deposit,
    ok: true,
    msg: `Registered ${cleanName} (${cleanAbbr}) with the IEC (-R200,000)! Projected ${initialShare}% National Assembly seats.`,
  };
}

export type ProtectedInstitution = 'sarb_monetary' | 'high_court_verdict' | 'csd_tender_adjudication';

/**
 * Constitutional Separation of Powers Guard:
 * No executive office (Mayor, Minister, or President) can override SARB monetary rates,
 * reverse independent High Court verdicts, or award public tenders outside CSD rules.
 */
export function attemptExecutiveInterference(
  politics: ExpandedPoliticsState,
  opts: { target: ProtectedInstitution; holdsExecutiveOffice: boolean; playerAge: number }
): { nextPolitics: ExpandedPoliticsState; blocked: boolean; impeachmentTriggered: boolean; msg: string } {
  const next = structuredClone(politics);
  if (!opts.holdsExecutiveOffice) {
    return {
      nextPolitics: next,
      blocked: true,
      impeachmentTriggered: false,
      msg: 'You do not hold executive office — independent institutions remain safeguarded.',
    };
  }
  next.judicialStrikesCount += 1;
  next.impeachmentRiskPct = Math.min(100, next.impeachmentRiskPct + 35);

  const label =
    opts.target === 'sarb_monetary'
      ? 'SA Reserve Bank (SARB) Repo Rate Independence (Constitution s224)'
      : opts.target === 'high_court_verdict'
      ? 'High Court Judicial Independence (Constitution s165)'
      : 'Independent Public Procurement & Tender Adjudication (s217)';

  const impeachmentTriggered = next.impeachmentRiskPct >= 100;
  next.constitutionalLog.unshift(
    `Age ${opts.playerAge}: BLOCKED executive interference with ${label}. Judicial strike-down #${next.judicialStrikesCount}!`
  );

  return {
    nextPolitics: next,
    blocked: true,
    impeachmentTriggered,
    msg: impeachmentTriggered
      ? `CONSTITUTIONAL IMPEACHMENT VOTE! Repeated attempts to override ${label} triggered Parliament removal (s89/s102)!`
      : `STRUCK DOWN BY CONSTITUTIONAL COURT: ${label} cannot be overridden by any politician. Impeachment risk now ${next.impeachmentRiskPct}%.`,
  };
}

// =========================================================================
// 5 ORGANISED CRIME SYNDICATES (CONSEQUENCE-BASED)
// =========================================================================
export interface CrimeSyndicateDef {
  id: string;
  name: string;
  region: string;
  specialty: string;
  minSmarts: number;
  basePayoutZar: number;
  captureRiskPct: number;
}

export const CRIME_SYNDICATES_5: CrimeSyndicateDef[] = [
  { id: 'syn_cape_numbers', name: 'Table Bay Syndicate', region: 'Western Cape', specialty: 'Contraband Port Customs', minSmarts: 35, basePayoutZar: 24000, captureRiskPct: 26 },
  { id: 'syn_jozi_cit', name: 'Highveld Vault Ring', region: 'Gauteng', specialty: 'Vault Logistics & Heists', minSmarts: 55, basePayoutZar: 68000, captureRiskPct: 38 },
  { id: 'syn_durban_cargo', name: 'Harbour Ghost Network', region: 'KwaZulu-Natal', specialty: 'Container Manifest Fraud', minSmarts: 50, basePayoutZar: 49000, captureRiskPct: 30 },
  { id: 'syn_cyber_sandton', name: 'Sandton Zero-Day Crew', region: 'Gauteng', specialty: 'Corporate Wire Fraud', minSmarts: 72, basePayoutZar: 95000, captureRiskPct: 32 },
  { id: 'syn_border_smugglers', name: 'Limpopo Ghost Convoy', region: 'Limpopo', specialty: 'Cross-Border Smuggling', minSmarts: 40, basePayoutZar: 31000, captureRiskPct: 24 },
];

export interface CrimeSyndicateState {
  joinedSyndicateId: string | null;
  syndicateRank: number; // 1-5
  hawksHeatPct: number; // 0-100
  launderedTotalZar: number;
  operationsCompleted: number;
}

export function createInitialCrimeSyndicateState(): CrimeSyndicateState {
  return {
    joinedSyndicateId: null,
    syndicateRank: 0,
    hawksHeatPct: 0,
    launderedTotalZar: 0,
    operationsCompleted: 0,
  };
}

// =========================================================================
// 7-PLATFORM SOCIAL MEDIA EXPANSION + CELEBRITY DIRECTORY
// =========================================================================
export type ExtendedSocialPlatform = 'tiktok' | 'instagram' | 'facebook' | 'whatsapp' | 'x' | 'youtube' | 'linkedin';

export interface CelebrityProfile {
  id: string;
  name: string;
  handle: string;
  role: string;
  followersLabel: string;
  category: 'Music' | 'Business' | 'Sport' | 'Film & TV' | 'Tech';
  city: string;
  collabMinFame: number;
}

export const SA_CELEBRITIES_DIRECTORY: CelebrityProfile[] = [
  { id: 'celeb_1', name: 'Kabelo "PianoDon" Mokoena', handle: '@PianoDonZA', role: 'Amapiano Super-Producer', followersLabel: '4.2M', category: 'Music', city: 'Johannesburg', collabMinFame: 35 },
  { id: 'celeb_2', name: 'Nomzamo Khumalo', handle: '@NomzamoScreen', role: 'Lead Drama Actress', followersLabel: '3.6M', category: 'Film & TV', city: 'Cape Town', collabMinFame: 40 },
  { id: 'celeb_3', name: 'Patrice Ndlovu', handle: '@NdlovuCapital', role: 'Mining & FinTech Industrialist', followersLabel: '1.1M', category: 'Business', city: 'Sandton', collabMinFame: 55 },
  { id: 'celeb_4', name: 'Siya Masilela', handle: '@CaptainMasilela', role: 'National Rugby Skipper', followersLabel: '2.8M', category: 'Sport', city: 'Pretoria', collabMinFame: 45 },
  { id: 'celeb_5', name: 'Zinhle Govender', handle: '@ZinhleBuilds', role: 'AI & Payment Founder', followersLabel: '890K', category: 'Tech', city: 'Durban', collabMinFame: 30 },
  { id: 'celeb_6', name: 'Thabo "DJ Sunset" Dube', handle: '@DJSunsetLive', role: 'Festival Headliner', followersLabel: '5.1M', category: 'Music', city: 'Soweto', collabMinFame: 45 },
];
