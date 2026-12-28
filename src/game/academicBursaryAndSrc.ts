import { formatAgeLabel, formatRand, type SimState } from './mylife';
import {
  QUALIFICATIONS_100,
  getQualificationById,
  type AcademicDiscipline,
  type QualificationDef,
  type QualificationTier,
} from './qualificationsCatalog';

// ============================================================================
// 1. LOGICAL ACADEMIC PROGRESSION & DISCIPLINE MATCHING
// ============================================================================

export const DISCIPLINE_LABELS: Record<AcademicDiscipline | 'physics_natural' | 'humanities_arts', string> = {
  commerce_finance: 'Commerce, Accounting & Finance',
  law_justice: 'Law, Governance & Justice',
  computing_data: 'Computer Science, IT & Data',
  engineering_built: 'Engineering & Built Environment',
  health_medicine: 'Health Sciences & Medicine',
  education_humanities: 'Education, Psychology & Social Sciences',
  science_agri: 'Natural, Agricultural & Veterinary Sciences',
  hospitality_sport: 'Hospitality, Tourism & Sport Science',
  physics_natural: 'Physics & Pure Natural Sciences',
  humanities_arts: 'Arts, History, Languages & Anthropology',
};

const TIER_TO_NQF_LABEL: Record<QualificationTier, { label: string; nqf: number; rank: number }> = {
  higher_certificate: { label: 'Higher Certificate', nqf: 5, rank: 1 },
  diploma: { label: 'National Diploma', nqf: 6, rank: 2 },
  bachelor: { label: "Bachelor's Degree", nqf: 7, rank: 3 },
  honours: { label: 'Honours Degree', nqf: 8, rank: 4 },
  masters: { label: "Master's Degree", nqf: 9, rank: 5 },
  phd: { label: 'Doctorate (PhD / LLD)', nqf: 10, rank: 6 },
};

/**
 * Accurately maps a freeform degree/major name (e.g. from BitlifeUniversityFlowModal)
 * to matching QUALIFICATIONS_100 IDs and strict academic discipline(s).
 * Ensures e.g. "BSc Physics" never unlocks "BA Hons Anthropology" or "BCom Hons Accounting".
 */
export function mapDegreeNameToQualIdsAndDiscipline(degreeName?: string | null): {
  qualIds: string[];
  discipline: AcademicDiscipline | 'physics_natural' | 'humanities_arts' | null;
} {
  if (!degreeName) return { qualIds: [], discipline: null };
  const exact = QUALIFICATIONS_100.find(
    (q) => q.name.toLowerCase() === degreeName.trim().toLowerCase()
  );
  if (exact) return { qualIds: [exact.id], discipline: exact.discipline };

  const d = degreeName.trim().toLowerCase();

  // Exact BitLife SA majors mapping
  if (d === 'ba psychology' || d.includes('psychology')) {
    return { qualIds: ['bach_ba_psychology'], discipline: 'education_humanities' };
  }
  if (d === 'bcom accounting' || (d.includes('bcom') && d.includes('account'))) {
    return { qualIds: ['bsc_bcom_accounting'], discipline: 'commerce_finance' };
  }
  if (d === 'bcom finance' || (d.includes('bcom') && d.includes('financ'))) {
    return { qualIds: ['bsc_bcom_finance'], discipline: 'commerce_finance' };
  }
  if (d === 'bcom economics' || d.includes('econom')) {
    return { qualIds: ['bsc_bcom_economics'], discipline: 'commerce_finance' };
  }
  if (d === 'bcom marketing' || d.includes('bba') || d.includes('business admin') || d.includes('marketing')) {
    return { qualIds: ['bsc_bba_management'], discipline: 'commerce_finance' };
  }
  if (d === 'bsc computer science' || d.includes('computer science')) {
    return { qualIds: ['bsc_comp_sci'], discipline: 'computing_data' };
  }
  if (d === 'bsc it' || d.includes('information tech') || d.includes('cyber') || d.includes('information systems')) {
    return { qualIds: ['bsc_cyber_info'], discipline: 'computing_data' };
  }
  if (d === 'bsc maths' || d.includes('math') || d.includes('data science') || d.includes('actuarial')) {
    return { qualIds: ['bsc_data_ai'], discipline: 'computing_data' };
  }
  if (d === 'mbchb medicine' || d.includes('mbchb') || d.includes('medicine') || d.includes('surgery')) {
    return { qualIds: ['bach_mbchb_medicine'], discipline: 'health_medicine' };
  }
  if (d === 'bpharm pharmacy' || d.includes('pharm')) {
    return { qualIds: ['bach_bpharm'], discipline: 'health_medicine' };
  }
  if (d === 'bnurs nursing' || d.includes('nurs')) {
    return { qualIds: ['bach_bnurs'], discipline: 'health_medicine' };
  }
  if (d === 'beng civil' || d.includes('civil eng')) {
    return { qualIds: ['beng_civil'], discipline: 'engineering_built' };
  }
  if (d === 'beng mechanical' || d.includes('mechanical eng')) {
    return { qualIds: ['beng_mechanical_aero'], discipline: 'engineering_built' };
  }
  if (d === 'beng electrical' || d.includes('electrical eng')) {
    return { qualIds: ['beng_electrical_solar'], discipline: 'engineering_built' };
  }
  if (d === 'barch architecture' || d.includes('architect')) {
    return { qualIds: [], discipline: 'engineering_built' };
  }
  if (d === 'llb law' || d.includes('llb') || d.includes('llm') || d.includes('constitutional law')) {
    return { qualIds: ['bach_llb_law'], discipline: 'law_justice' };
  }
  if (d === 'ba law') {
    // BA Law is an undergraduate arts/law foundation (not an LLB itself)
    return { qualIds: ['dip_legal_studies'], discipline: 'law_justice' };
  }
  if (d === 'bed teaching' || d.includes('teaching') || d.includes('education')) {
    return { qualIds: ['bach_bed_education'], discipline: 'education_humanities' };
  }
  if (d.includes('physics') || d.includes('chemistry') || d.includes('astronomy') || d.includes('astrophysics')) {
    return { qualIds: [], discipline: 'physics_natural' };
  }
  if (d.includes('anthropolog') || d.includes('history') || d.includes('english') || d.includes('sociolog') || d.includes('media studies') || d.includes('linguist')) {
    return { qualIds: [], discipline: 'humanities_arts' };
  }
  if (d.includes('agri') || d.includes('vet') || d.includes('ecolog') || d.includes('wildlife')) {
    return { qualIds: ['bach_agric_vet'], discipline: 'science_agri' };
  }
  if (d.includes('sport') || d.includes('tourism') || d.includes('hospitality')) {
    return { qualIds: ['bach_sport_tourism'], discipline: 'hospitality_sport' };
  }
  if (d === 'business') {
    return { qualIds: ['bsc_bba_management'], discipline: 'commerce_finance' };
  }
  if (d === 'law') {
    return { qualIds: ['bach_llb_law'], discipline: 'law_justice' };
  }
  if (d === 'biology') {
    return { qualIds: [], discipline: 'science_agri' };
  }

  return { qualIds: [], discipline: null };
}

/**
 * Resolves all completed qualification IDs combining sim.completedQualifications
 * and any degree earned via the BitLife University flow.
 */
export function resolveCompletedQualificationIds(sim: SimState): string[] {
  const ids = new Set<string>(sim.completedQualifications ?? []);
  if (sim.universityDegree) {
    const mapped = mapDegreeNameToQualIdsAndDiscipline(sim.universityDegree);
    for (const qid of mapped.qualIds) ids.add(qid);
  }
  return Array.from(ids);
}

/**
 * Checks whether a source degree (e.g. "BSc Physics") is logically compatible with
 * a postgraduate qualification (e.g. "BA Hons Anthropology") strictly by academic discipline.
 */
export function areDegreesDisciplineCompatible(
  sourceDegree: string,
  targetQualification: string
): { compatible: boolean; reason?: string } {
  const src = mapDegreeNameToQualIdsAndDiscipline(sourceDegree);
  const tgt = mapDegreeNameToQualIdsAndDiscipline(targetQualification);

  if (!src.discipline || !tgt.discipline) {
    return { compatible: false, reason: `Your ${sourceDegree} does not meet the prerequisite field for ${targetQualification}.` };
  }

  if (src.discipline === tgt.discipline) {
    return { compatible: true };
  }

  // Exact physics/natural science vs humanities/arts block and general mismatch block
  const srcLabel = DISCIPLINE_LABELS[src.discipline];
  const tgtLabel = DISCIPLINE_LABELS[tgt.discipline];
  return {
    compatible: false,
    reason: `Incompatible field: ${sourceDegree} (${srcLabel}) cannot progress into ${targetQualification} (${tgtLabel}).`,
  };
}

export interface EarnedAcademicInfo {
  academicLevel: string;
  nqfLevel: number | null;
  primaryDegree: string | null;
  disciplineLabel: string | null;
  qualifications: { id: string; name: string; emoji: string; nqfLevel: number; tierLabel: string }[];
  activeStudyLabel: string | null;
}

/**
 * Single source of truth for ProfileModal academic level, degree, NQF level, and qualifications.
 */
export function resolveEarnedAcademicInfo(sim: SimState): EarnedAcademicInfo {
  const resolvedIds = resolveCompletedQualificationIds(sim);
  const quals: QualificationDef[] = resolvedIds
    .map((id) => getQualificationById(id))
    .filter((q): q is QualificationDef => Boolean(q));

  quals.sort((a, b) => b.nqfLevel - a.nqfLevel);

  const highestQual = quals[0] ?? null;

  let academicLevel = 'Early Childhood';
  let nqfLevel: number | null = null;

  if (highestQual) {
    const info = TIER_TO_NQF_LABEL[highestQual.tier];
    academicLevel = info.label;
    nqfLevel = highestQual.nqfLevel;
  } else if (sim.universityDegree) {
    academicLevel = "Bachelor's Degree";
    nqfLevel = 7;
  } else if (sim.completedCommunityCollege || sim.collegeDiploma) {
    academicLevel = 'College Diploma / Certificate';
    nqfLevel = 5;
  } else if (sim.matricTier === 'BACHELOR' || sim.matricTier === 'DIPLOMA') {
    academicLevel =
      sim.matricTier === 'BACHELOR'
        ? 'Matric (Bachelor Pass)'
        : 'Matric (Diploma Pass)';
    nqfLevel = 4;
  } else if (sim.schoolDroppedOut) {
    academicLevel = `Incomplete High School (left age ${sim.droppedOutAge ?? sim.age})`;
    nqfLevel = 2;
  } else if (sim.schoolProgress && sim.schoolProgress.currentGrade >= 8 && sim.schoolProgress.currentGrade <= 12) {
    academicLevel =
      sim.schoolProgress.currentGrade === 12
        ? 'High School — Grade 12 (Matric)'
        : `High School — Grade ${sim.schoolProgress.currentGrade}`;
    nqfLevel = null;
  } else if (sim.schoolProgress && sim.schoolProgress.currentGrade >= 1 && sim.schoolProgress.currentGrade < 8) {
    academicLevel = `Primary School — Grade ${sim.schoolProgress.currentGrade}`;
    nqfLevel = null;
  } else if (sim.schoolProgress && sim.schoolProgress.currentGrade >= 13) {
    academicLevel = 'Matric Graduate';
    nqfLevel = 4;
  } else if (sim.age >= 18) {
    academicLevel = 'No Formal Qualification';
    nqfLevel = null;
  }

  const primaryDegree = sim.universityDegree || highestQual?.name || sim.collegeDiploma || null;
  const disciplineKey =
    highestQual?.discipline ??
    mapDegreeNameToQualIdsAndDiscipline(sim.universityDegree).discipline;
  const disciplineLabel = disciplineKey ? DISCIPLINE_LABELS[disciplineKey] : null;

  const activeStudyLabel =
    sim.isStudying && sim.enrolledSchool
      ? `${sim.enrolledMajor || sim.enrolledSchool} · Year ${sim.enrolledYear ?? 1} of ${sim.enrolledTotalYears ?? 4}`
      : null;

  return {
    academicLevel,
    nqfLevel,
    primaryDegree,
    disciplineLabel,
    qualifications: quals.map((q) => ({
      id: q.id,
      name: q.name,
      emoji: q.emoji,
      nqfLevel: q.nqfLevel,
      tierLabel: TIER_TO_NQF_LABEL[q.tier].label,
    })),
    activeStudyLabel,
  };
}

// ============================================================================
// 2. SOUTH AFRICAN BURSARY FUNDING SCHEMES (6 SCHEMES, INCL. KTB)
// ============================================================================

export type BursaryId =
  | 'ktb'
  | 'funza_lushaka'
  | 'nsfas'
  | 'sasol'
  | 'allan_gray'
  | 'samhb';

export interface BursarySchemeDef {
  id: BursaryId;
  name: string;
  shortCode: string;
  provider: string;
  emoji: string;
  fieldLabel: string;
  minSmarts: number;
  annualStipend: number;
  coversTuition: boolean;
  includesLaptop?: boolean;
  acceptChanceBase: number;
  description: string;
  benefits: string[];
  matchKeywords: string[] | 'ALL';
}

export const BURSARY_SCHEMES: BursarySchemeDef[] = [
  {
    id: 'ktb',
    name: 'Khoding Technologies Bursary',
    shortCode: 'KTB',
    provider: 'Khoding Technologies',
    emoji: '💻',
    fieldLabel: 'IT, Computer Science, Engineering, Maths & Data',
    minSmarts: 65,
    annualStipend: 24000,
    coversTuition: true,
    includesLaptop: true,
    acceptChanceBase: 0.72,
    description:
      'Flagship South African tech bursary backing future software engineers, data scientists, cybersecurity specialists, and engineers.',
    benefits: ['100% Tuition Covered', 'R24,000/yr Living Stipend', 'Free Developer Laptop', 'Graduate Internship Track'],
    matchKeywords: ['computer', 'bsc it', 'it ', 'software', 'cyber', 'data', 'eng', 'math', 'tech', 'coding', 'actuar', 'physics'],
  },
  {
    id: 'funza_lushaka',
    name: 'Funza Lushaka Bursary',
    shortCode: 'Funza Lushaka',
    provider: 'Dept. of Basic Education',
    emoji: '📚',
    fieldLabel: 'Teaching & Education (BEd / PGCE)',
    minSmarts: 55,
    annualStipend: 18000,
    coversTuition: true,
    includesLaptop: false,
    acceptChanceBase: 0.78,
    description:
      'National government bursary funding dedicated student teachers committed to serving South African public schools.',
    benefits: ['100% Tuition Covered', 'R18,000/yr Allowance', 'Public School Placement'],
    matchKeywords: ['bed', 'teaching', 'education', 'grade r'],
  },
  {
    id: 'nsfas',
    name: 'NSFAS Bursary',
    shortCode: 'NSFAS',
    provider: 'National Student Financial Aid Scheme',
    emoji: '🇿🇦',
    fieldLabel: 'All Eligible Undergraduate Degrees & Diplomas',
    minSmarts: 45,
    annualStipend: 16500,
    coversTuition: true,
    includesLaptop: false,
    acceptChanceBase: 0.82,
    description:
      'Broad national financial aid scheme supporting eligible South African university and TVET students with tuition, accommodation, and living costs.',
    benefits: ['100% Tuition Covered', 'R16,500/yr Living Allowance', 'No Student Loan Debt'],
    matchKeywords: 'ALL',
  },
  {
    id: 'sasol',
    name: 'Sasol Bursary',
    shortCode: 'Sasol',
    provider: 'Sasol Foundation',
    emoji: '⚗️',
    fieldLabel: 'Engineering, Science, Chemistry & Accounting',
    minSmarts: 72,
    annualStipend: 28000,
    coversTuition: true,
    includesLaptop: true,
    acceptChanceBase: 0.62,
    description:
      'Prestigious energy and industrial bursary offering top academic performers full funding, tech gear, and vacation work.',
    benefits: ['100% Tuition Covered', 'R28,000/yr Stipend', 'Free Laptop & Textbooks', 'Paid Vacation Work'],
    matchKeywords: ['eng', 'science', 'chem', 'phys', 'math', 'account', 'finance', 'data', 'computer'],
  },
  {
    id: 'allan_gray',
    name: 'Allan Gray Orbis Fellowship',
    shortCode: 'Allan Gray',
    provider: 'Allan Gray Orbis Foundation',
    emoji: '🌟',
    fieldLabel: 'Commerce, Law, CS, Humanities & Leadership',
    minSmarts: 75,
    annualStipend: 30000,
    coversTuition: true,
    includesLaptop: false,
    acceptChanceBase: 0.55,
    description:
      'High-impact entrepreneurial fellowship investing in future South African leaders across business, law, tech, and social sciences.',
    benefits: ['100% Tuition Covered', 'R30,000/yr Stipend', 'Leadership Mentorship', 'Entrepreneurship Fund'],
    matchKeywords: ['bcom', 'bba', 'account', 'finance', 'econom', 'market', 'law', 'llb', 'computer', 'psych', 'media', 'sociol', 'history', 'english', 'business'],
  },
  {
    id: 'samhb',
    name: 'SA Medical & Health Bursary',
    shortCode: 'SAMHB',
    provider: 'Dept. of Health (South Africa)',
    emoji: '🏥',
    fieldLabel: 'Medicine, Nursing, Pharmacy & Dentistry',
    minSmarts: 65,
    annualStipend: 22000,
    coversTuition: true,
    includesLaptop: false,
    acceptChanceBase: 0.68,
    description:
      'National healthcare bursary funding medical doctors, registered nurses, pharmacists, and dentists for South African hospitals and clinics.',
    benefits: ['100% Tuition Covered', 'R22,000/yr Allowance', 'Clinical Internship Guarantee'],
    matchKeywords: ['mbchb', 'med', 'nurs', 'pharm', 'dent', 'health', 'emergency', 'vet'],
  },
];

export function isBursaryCompatibleWithMajor(
  scheme: BursarySchemeDef,
  majorName?: string | null
): boolean {
  if (!majorName || scheme.matchKeywords === 'ALL') return true;
  const low = majorName.trim().toLowerCase();
  return scheme.matchKeywords.some((kw) => low.includes(kw));
}

export function getBursaryById(id?: string | null): BursarySchemeDef | undefined {
  return BURSARY_SCHEMES.find((b) => b.id === id);
}

export function applyForBursary(
  prev: SimState,
  schemeId: BursaryId,
  targetMajor?: string
): { state: SimState; ok: boolean; awarded: boolean; title: string; msg: string } {
  const scheme = getBursaryById(schemeId);
  if (!scheme) {
    return { state: prev, ok: false, awarded: false, title: 'Not Found', msg: 'Bursary scheme not found.' };
  }
  if (prev.prison?.inPrison) {
    return { state: prev, ok: false, awarded: false, title: 'Unavailable', msg: 'Cannot apply for a bursary while in prison.' };
  }
  const inMatric =
    !prev.schoolDroppedOut &&
    (prev.schoolProgress
      ? prev.schoolProgress.currentGrade === 12
      : prev.age === 17 && prev.matricTier === 'NONE');
  const postMatric = !inMatric && (prev.age >= 17 || prev.matricTier !== 'NONE');
  if (!inMatric && !postMatric) {
    return {
      state: prev,
      ok: false,
      awarded: false,
      title: 'Too Early',
      msg: 'Bursary applications open in Matric (Grade 12)!',
    };
  }
  if (prev.awardedBursary) {
    return {
      state: prev,
      ok: false,
      awarded: false,
      title: 'Already Funded',
      msg: `You already hold the ${prev.awardedBursary.name} (${prev.awardedBursary.shortCode}).`,
    };
  }
  const applied = new Set(prev.appliedBursaries ?? []);
  if (applied.has(scheme.id)) {
    return {
      state: prev,
      ok: false,
      awarded: false,
      title: 'Already Applied',
      msg: `You already applied to the ${scheme.name} this cycle.`,
    };
  }
  const effectiveMajor = targetMajor || prev.appliedCourse || prev.enrolledMajor || '';
  if (effectiveMajor && !isBursaryCompatibleWithMajor(scheme, effectiveMajor)) {
    return {
      state: prev,
      ok: false,
      awarded: false,
      title: 'Field Mismatch',
      msg: `${scheme.name} only funds ${scheme.fieldLabel}. Your selected course (${effectiveMajor}) is not eligible.`,
    };
  }

  const next: SimState = structuredClone(prev);
  applied.add(scheme.id);
  next.appliedBursaries = Array.from(applied);

  const smarts = next.stats.smarts;
  const gradesBoost = (next.enrolledGrades ?? smarts) >= 75 ? 0.12 : 0;
  const smartsPenalty = smarts < scheme.minSmarts ? -0.45 : (smarts - scheme.minSmarts) * 0.008;
  const chance = Math.max(0.08, Math.min(0.96, scheme.acceptChanceBase + gradesBoost + smartsPenalty));
  const awarded = smarts >= scheme.minSmarts - 5 && Math.random() < chance;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (awarded) {
    next.awardedBursary = {
      id: scheme.id,
      name: scheme.name,
      shortCode: scheme.shortCode,
      annualStipend: scheme.annualStipend,
      coversTuition: scheme.coversTuition,
      includesLaptop: scheme.includesLaptop,
      fieldLabel: scheme.fieldLabel,
    };
    next.stats.happiness = Math.min(100, next.stats.happiness + 10);
    next.logs.push({
      id: `log_bursary_win_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: I was awarded the ${scheme.name} (${scheme.shortCode})! Full tuition + ${formatRand(scheme.annualStipend)}/yr stipend${scheme.includesLaptop ? ' + free laptop' : ''}.`,
      tone: 'milestone',
      effects: [
        { label: `${scheme.shortCode} Bursary`, positive: true },
        { label: 'Happiness +10', positive: true },
      ],
    });
    return {
      state: next,
      ok: true,
      awarded: true,
      title: 'Bursary Awarded! 🎉',
      msg: `Congratulations! You were awarded the ${scheme.name} (${scheme.shortCode}). It covers 100% tuition plus a ${formatRand(scheme.annualStipend)}/yr stipend${scheme.includesLaptop ? ' and a brand-new laptop' : ''}!`,
    };
  }

  next.stats.happiness = Math.max(0, next.stats.happiness - 4);
  const reason =
    smarts < scheme.minSmarts
      ? `Your Smarts (${Math.round(smarts)}%) fell short of the ${scheme.minSmarts}% benchmark.`
      : 'Competition was fierce this intake and the panel selected other candidates.';
  next.logs.push({
    id: `log_bursary_rej_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: My ${scheme.name} (${scheme.shortCode}) bursary application was unsuccessful.`,
    tone: 'bad',
  });
  return {
    state: next,
    ok: true,
    awarded: false,
    title: 'Application Unsuccessful',
    msg: `${scheme.name} declined your application. ${reason} You can still apply to other bursary schemes!`,
  };
}

// ============================================================================
// 3. SOUTH AFRICAN UNIVERSITY SRC (HIERARCHY, STRUCTURE & FUNCTIONS)
// ============================================================================

export type SrcRoleTier = 'Executive Committee' | 'Portfolio Officer';

export interface SrcRoleDef {
  title: string;
  tier: SrcRoleTier;
  rank: number;
  minApproval: number;
  minCampaignPoints: number;
  canManageBudget: boolean;
  canCallStrike: boolean;
  responsibility: string;
  emoji: string;
}

export const SRC_HIERARCHY: SrcRoleDef[] = [
  {
    title: 'President',
    tier: 'Executive Committee',
    rank: 13,
    minApproval: 75,
    minCampaignPoints: 80,
    canManageBudget: true,
    canCallStrike: true,
    responsibility: 'Chairs the SRC, sits on University Council & Senate, leads negotiations with the Vice-Chancellor.',
    emoji: '👑',
  },
  {
    title: 'Deputy President',
    tier: 'Executive Committee',
    rank: 12,
    minApproval: 68,
    minCampaignPoints: 65,
    canManageBudget: true,
    canCallStrike: true,
    responsibility: 'Oversees SRC portfolios, chairs policy committees, and acts as President when needed.',
    emoji: '🏛️',
  },
  {
    title: 'Secretary-General',
    tier: 'Executive Committee',
    rank: 11,
    minApproval: 60,
    minCampaignPoints: 50,
    canManageBudget: false,
    canCallStrike: true,
    responsibility: 'Chief administrator, keeps SRC minutes, signs official communiqués & constitutional notices.',
    emoji: '📜',
  },
  {
    title: 'Deputy Secretary-General',
    tier: 'Executive Committee',
    rank: 10,
    minApproval: 52,
    minCampaignPoints: 35,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Coordinates sub-committees, membership registers, and General Assembly logistics.',
    emoji: '🗂️',
  },
  {
    title: 'Treasurer-General',
    tier: 'Executive Committee',
    rank: 9,
    minApproval: 55,
    minCampaignPoints: 40,
    canManageBudget: true,
    canCallStrike: false,
    responsibility: 'Controls the R2.5M SRC budget, audits clubs & societies allocations, approves disbursements.',
    emoji: '💰',
  },
  {
    title: 'Academic Officer',
    tier: 'Portfolio Officer',
    rank: 8,
    minApproval: 35,
    minCampaignPoints: 15,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Defends students on exam timetables, supplementary tests, academic exclusions & faculty boards.',
    emoji: '📘',
  },
  {
    title: 'Transformation & Gender Officer',
    tier: 'Portfolio Officer',
    rank: 7,
    minApproval: 30,
    minCampaignPoints: 10,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Champions anti-GBV campaigns, inclusivity, language policy & social justice on campus.',
    emoji: '✊',
  },
  {
    title: 'Accommodation & Residence Officer',
    tier: 'Portfolio Officer',
    rank: 6,
    minApproval: 30,
    minCampaignPoints: 10,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Handles res placement crises, NSFAS-accredited digs, maintenance & student housing protests.',
    emoji: '🏠',
  },
  {
    title: 'Health & Welfare Officer',
    tier: 'Portfolio Officer',
    rank: 5,
    minApproval: 25,
    minCampaignPoints: 10,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Runs campus food banks, mental health drives, clinic advocacy & sanitary dignity programmes.',
    emoji: '🩺',
  },
  {
    title: 'Clubs & Societies Officer',
    tier: 'Portfolio Officer',
    rank: 4,
    minApproval: 20,
    minCampaignPoints: 5,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Registers student societies, approves Freshers events & recommends society funding grants.',
    emoji: '🎭',
  },
  {
    title: 'Sports & Recreation Officer',
    tier: 'Portfolio Officer',
    rank: 3,
    minApproval: 20,
    minCampaignPoints: 5,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Coordinates Varsity Cup spirit, inter-res tournaments, gym access & campus sport budgets.',
    emoji: '🏆',
  },
  {
    title: 'Legal & Constitutional Officer',
    tier: 'Portfolio Officer',
    rank: 2,
    minApproval: 25,
    minCampaignPoints: 10,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Represents students at disciplinary hearings and defends the SRC Constitution.',
    emoji: '⚖️',
  },
  {
    title: 'Media & Communications Officer',
    tier: 'Portfolio Officer',
    rank: 1,
    minApproval: 15,
    minCampaignPoints: 0,
    canManageBudget: false,
    canCallStrike: false,
    responsibility: 'Runs official SRC social media, campus radio updates, and press statements.',
    emoji: '📢',
  },
];

export const DEFAULT_SRC_BUDGET = 2500000;

export function getSrcRoleDef(title?: string | null): SrcRoleDef | undefined {
  if (!title) return undefined;
  return SRC_HIERARCHY.find((r) => r.title === title);
}

export type SrcActionId =
  | 'campaign'
  | 'mass_meeting'
  | 'nsfas_appeal'
  | 'res_crisis'
  | 'academic_policy'
  | 'food_security'
  | 'clubs_funding'
  | 'manage_budget'
  | 'campus_strike'
  | 'resign';

export interface SrcActionDef {
  id: SrcActionId;
  title: string;
  subtitle: string;
  emoji: string;
  requiresRole: boolean;
  requiresExecBudget?: boolean;
  requiresStrikePower?: boolean;
}

export const SRC_FUNCTIONS: SrcActionDef[] = [
  {
    id: 'campaign',
    title: 'Campaign on Campus',
    subtitle: 'Hand out flyers at the plaza & build student votes',
    emoji: '📣',
    requiresRole: false,
  },
  {
    id: 'mass_meeting',
    title: 'Host SRC Mass Meeting',
    subtitle: 'Address students at the Great Hall / Amphitheatre',
    emoji: '🎤',
    requiresRole: false,
  },
  {
    id: 'nsfas_appeal',
    title: 'NSFAS & Fee-Exclusion Appeal',
    subtitle: 'Fight financial exclusion for struggling students',
    emoji: '💳',
    requiresRole: true,
  },
  {
    id: 'res_crisis',
    title: 'Residence & Housing Intervention',
    subtitle: 'Resolve emergency accommodation & sleep-in cases',
    emoji: '🏠',
    requiresRole: true,
  },
  {
    id: 'academic_policy',
    title: 'Academic Policy & Exam Timetable',
    subtitle: 'Negotiate clashes, DP rules & supplementary exams',
    emoji: '📘',
    requiresRole: true,
  },
  {
    id: 'food_security',
    title: 'Student Welfare & Food Bank',
    subtitle: 'Deliver meal parcels & mental health support',
    emoji: '🍲',
    requiresRole: true,
  },
  {
    id: 'clubs_funding',
    title: 'Allocate Clubs & Societies Grant',
    subtitle: 'Support campus societies, debate & culture events',
    emoji: '🎭',
    requiresRole: true,
  },
  {
    id: 'manage_budget',
    title: 'Audit & Manage SRC Budget',
    subtitle: 'Treasurer / Deputy / President financial oversight',
    emoji: '💰',
    requiresRole: true,
    requiresExecBudget: true,
  },
  {
    id: 'campus_strike',
    title: 'Call Campus Protest / Shutdown',
    subtitle: 'High-stakes stand-off with University Management',
    emoji: '✊',
    requiresRole: true,
    requiresStrikePower: true,
  },
  {
    id: 'resign',
    title: 'Resign from SRC',
    subtitle: 'Step down from your current elected office',
    emoji: '🚪',
    requiresRole: true,
  },
];

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function runForSrcRole(
  prev: SimState,
  targetRoleTitle: string
): { state: SimState; ok: boolean; title: string; msg: string } {
  const role = getSrcRoleDef(targetRoleTitle);
  if (!role) return { state: prev, ok: false, title: 'Error', msg: 'SRC role not found.' };
  if (!prev.isStudying || prev.enrolledSchoolId !== 'university') {
    return { state: prev, ok: false, title: 'Students Only', msg: 'You must be enrolled at University to run for SRC.' };
  }
  const current = getSrcRoleDef(prev.srcRole);
  if (current && current.rank >= role.rank) {
    return {
      state: prev,
      ok: false,
      title: 'Already Higher / Same Role',
      msg: `You already serve as SRC ${current.title}.`,
    };
  }

  const approval = prev.srcApproval ?? 40;
  const campaignPts = prev.srcCampaignPoints ?? 0;

  if (approval < role.minApproval || campaignPts < role.minCampaignPoints) {
    return {
      state: prev,
      ok: false,
      title: 'Not Enough Support',
      msg: `To win ${role.title}, you need Approval ≥ ${role.minApproval}% (yours: ${approval}%) and Campaign Points ≥ ${role.minCampaignPoints} (yours: ${campaignPts}). Campaign on campus first!`,
    };
  }

  const next: SimState = structuredClone(prev);
  const winChance = Math.min(0.92, 0.48 + (approval - role.minApproval) * 0.01 + (next.stats.looks > 70 ? 0.05 : 0));
  const won = Math.random() < winChance;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (won) {
    next.srcRole = role.title;
    next.srcApproval = clamp((next.srcApproval ?? 45) + 8);
    next.srcBudget = typeof next.srcBudget === 'number' ? next.srcBudget : DEFAULT_SRC_BUDGET;
    next.srcTermYears = 1;
    next.reputation = clamp((next.reputation ?? 50) + 12);
    next.stats.happiness = clamp(next.stats.happiness + 10);
    next.logs.push({
      id: `log_src_win_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: I was elected as SRC ${role.title} at university!`,
      tone: 'milestone',
      effects: [
        { label: `SRC ${role.title}`, positive: true },
        { label: 'Popularity +12', positive: true },
      ],
    });
    return {
      state: next,
      ok: true,
      title: `Elected: ${role.title}! 🎉`,
      msg: `The students spoke! You won the campus ballot and are now SRC ${role.title}.`,
    };
  }

  next.srcApproval = clamp(approval - 4);
  next.srcCampaignPoints = Math.max(0, campaignPts - 5);
  next.stats.happiness = clamp(next.stats.happiness - 5);
  next.logs.push({
    id: `log_src_lose_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: I ran for SRC ${role.title} but narrowly lost the campus election.`,
    tone: 'bad',
  });
  return {
    state: next,
    ok: true,
    title: 'Election Lost',
    msg: `You narrowly lost the race for SRC ${role.title}. Keep campaigning to win student trust!`,
  };
}

export function performSrcFunction(
  prev: SimState,
  actionId: SrcActionId
): { state: SimState; ok: boolean; title: string; msg: string } {
  if (!prev.isStudying || prev.enrolledSchoolId !== 'university') {
    return { state: prev, ok: false, title: 'University Only', msg: 'You must be enrolled at University.' };
  }
  const roleDef = getSrcRoleDef(prev.srcRole);
  const actionDef = SRC_FUNCTIONS.find((a) => a.id === actionId);
  if (!actionDef) return { state: prev, ok: false, title: 'Invalid Action', msg: 'Unknown SRC action.' };
  if (actionDef.requiresRole && !roleDef) {
    return { state: prev, ok: false, title: 'SRC Members Only', msg: 'Run for an SRC portfolio first!' };
  }
  if (actionDef.requiresExecBudget && !roleDef?.canManageBudget) {
    return {
      state: prev,
      ok: false,
      title: 'Executive Access Only',
      msg: 'Only the President, Deputy President, or Treasurer-General can manage the SRC budget.',
    };
  }
  if (actionDef.requiresStrikePower && !roleDef?.canCallStrike) {
    return {
      state: prev,
      ok: false,
      title: 'Top Executive Only',
      msg: 'Only the President, Deputy President, or Secretary-General can officially call a campus shutdown.',
    };
  }

  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  if (typeof next.srcBudget !== 'number') next.srcBudget = DEFAULT_SRC_BUDGET;
  if (typeof next.srcApproval !== 'number') next.srcApproval = 45;
  if (typeof next.srcCampaignPoints !== 'number') next.srcCampaignPoints = 0;

  let title = actionDef.title;
  let msg = '';
  let tone: 'good' | 'bad' | 'milestone' | 'normal' = 'good';

  switch (actionId) {
    case 'campaign': {
      const pts = 12 + Math.floor(Math.random() * 14);
      const app = 4 + Math.floor(Math.random() * 7);
      next.srcCampaignPoints += pts;
      next.srcApproval = clamp(next.srcApproval + app);
      next.reputation = clamp((next.reputation ?? 50) + 4);
      msg = pick([
        `You handed out manifestos outside the student centre! Campaign Points +${pts}, Approval +${app}%.`,
        `Your viral TikTok debate clip won over first-years! Campaign Points +${pts}, Approval +${app}%.`,
        `You toured the residences late at night listening to student grievances. Campaign Points +${pts}, Approval +${app}%.`,
      ]);
      title = 'Campaign Momentum!';
      break;
    }
    case 'mass_meeting': {
      const ok = Math.random() < 0.72;
      if (ok) {
        next.srcApproval = clamp(next.srcApproval + 9);
        next.srcCampaignPoints += 10;
        next.reputation = clamp((next.reputation ?? 50) + 6);
        title = 'Great Hall Roared!';
        msg = 'You delivered a sharp speech on fees and housing. The amphitheatre broke into applause! Approval +9%, Campaign Points +10.';
      } else {
        next.srcApproval = clamp(next.srcApproval - 5);
        tone = 'bad';
        title = 'Tough Crowd';
        msg = 'Rival factions heckled you over load-shedding backup in the library. Approval -5%.';
      }
      break;
    }
    case 'nsfas_appeal': {
      const win = Math.random() < 0.7;
      if (win) {
        next.srcApproval = clamp(next.srcApproval + 11);
        next.stats.happiness = clamp(next.stats.happiness + 6);
        title = 'Clearance Granted!';
        msg = 'Your appeal cleared 140 financially excluded students to register before exams! Approval +11%.';
      } else {
        next.srcApproval = clamp(next.srcApproval - 4);
        next.enrolledStress = clamp((next.enrolledStress ?? 20) + 8);
        tone = 'bad';
        title = 'Delayed at Finance';
        msg = 'The university finance office rejected half the appeal batch. Stress +8, Approval -4%.';
      }
      break;
    }
    case 'res_crisis': {
      const win = Math.random() < 0.75;
      if (win) {
        next.srcBudget = Math.max(0, next.srcBudget - 150000);
        next.srcApproval = clamp(next.srcApproval + 10);
        title = 'Beds Secured!';
        msg = 'You negotiated emergency accredited accommodation using R150,000 of SRC relief funds. Approval +10%.';
      } else {
        next.srcApproval = clamp(next.srcApproval - 3);
        tone = 'bad';
        title = 'Overcrowded Res';
        msg = 'Landlords stalled on signing new leases and students remained frustrated. Approval -3%.';
      }
      break;
    }
    case 'academic_policy': {
      next.srcApproval = clamp(next.srcApproval + 7);
      next.stats.smarts = clamp(next.stats.smarts + 3);
      next.enrolledGrades = clamp((next.enrolledGrades ?? 50) + 3);
      title = 'Senate Victory!';
      msg = 'You successfully shifted two clashing exam papers and extended the DP appeals window. Grades +3, Approval +7%.';
      break;
    }
    case 'food_security': {
      next.srcBudget = Math.max(0, next.srcBudget - 80000);
      next.srcApproval = clamp(next.srcApproval + 9);
      next.stats.happiness = clamp(next.stats.happiness + 5);
      title = 'Food Drive Success';
      msg = 'The SRC distributed 500 grocery parcels and sanitary packs (R80,000 budget). Approval +9%, Happiness +5.';
      break;
    }
    case 'clubs_funding': {
      next.srcBudget = Math.max(0, next.srcBudget - 120000);
      next.srcApproval = clamp(next.srcApproval + 6);
      next.reputation = clamp((next.reputation ?? 50) + 5);
      title = 'Societies Funded';
      msg = 'You disbursed R120,000 to Debate, Tech Society, Choir, and Varsity Sports clubs. Approval +6%, Popularity +5.';
      break;
    }
    case 'manage_budget': {
      const outcome = pick(['audit_clean', 'sponsor', 'scandal']);
      if (outcome === 'audit_clean') {
        next.srcApproval = clamp(next.srcApproval + 8);
        next.stats.smarts = clamp(next.stats.smarts + 4);
        title = 'Clean Audit!';
        msg = `You balanced every receipt cleanly. Current SRC balance: ${formatRand(next.srcBudget)}. Approval +8%, Smarts +4.`;
      } else if (outcome === 'sponsor') {
        next.srcBudget += 350000;
        next.srcApproval = clamp(next.srcApproval + 10);
        title = 'Donor Funding Secured!';
        msg = 'You secured a R350,000 corporate sponsorship for student bursary top-ups and laptops!';
      } else {
        next.srcBudget = Math.max(0, next.srcBudget - 200000);
        next.srcApproval = clamp(next.srcApproval - 12);
        tone = 'bad';
        title = 'Irregular Expenditure!';
        msg = 'An unapproved catering invoice triggered an audit query (R200,000 written off). Approval -12%.';
      }
      break;
    }
    case 'campus_strike': {
      const win = Math.random() < 0.55;
      if (win) {
        next.srcApproval = clamp(next.srcApproval + 18);
        next.reputation = clamp((next.reputation ?? 50) + 12);
        next.enrolledStress = clamp((next.enrolledStress ?? 20) + 10);
        tone = 'milestone';
        title = 'Management Conceded!';
        msg = 'After a tense two-day shutdown, the Vice-Chancellor froze registration fee hikes! Approval +18%, Popularity +12.';
      } else {
        next.srcApproval = clamp(next.srcApproval - 10);
        next.enrolledGrades = clamp((next.enrolledGrades ?? 50) - 6);
        next.enrolledStress = clamp((next.enrolledStress ?? 20) + 15);
        tone = 'bad';
        title = 'Campus Interdict!';
        msg = 'Management obtained a court interdict and suspended classes. Grades -6, Stress +15, Approval -10%.';
      }
      break;
    }
    case 'resign': {
      const old = next.srcRole;
      next.srcRole = null;
      next.srcTermYears = 0;
      tone = 'normal';
      title = 'Resigned from SRC';
      msg = `You stepped down from your role as SRC ${old}.`;
      break;
    }
  }

  next.logs.push({
    id: `log_src_${actionId}_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: [SRC] ${msg}`,
    tone,
  });

  return { state: next, ok: true, title, msg };
}
