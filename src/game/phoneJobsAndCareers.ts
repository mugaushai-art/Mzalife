/**
 * MZANSI LIFE — PHONE JOB SEARCH & SPECIAL CAREER PATHS ENGINE
 *
 * Strictly offline, zero external APIs, preserves all existing salaries,
 * qualifications, and saves. Degree jobs live ONLY in the in-game Phone
 * "Job Search" app with firm listings, max 3 active applications,
 * multi-stage interviews, offers, rejections, and 6–12 month per-firm cooldowns.
 */

export type PhoneJobCategory =
  | 'Healthcare'
  | 'Law'
  | 'Education'
  | 'SAPS & Safety'
  | 'Engineering'
  | 'Finance'
  | 'Tech'
  | 'Media'
  | 'Government';

export const PHONE_JOB_CATEGORIES: PhoneJobCategory[] = [
  'Healthcare',
  'Law',
  'Education',
  'SAPS & Safety',
  'Engineering',
  'Finance',
  'Tech',
  'Media',
  'Government',
];

export interface PhoneJobListing {
  id: string;
  company: string;
  jobId: string;
  jobTitle: string;
  category: PhoneJobCategory;
  city: string;
  monthlySalary: number;
  requiredQualIds: string[];
  requiredQualLabel: string;
  minExperienceYears: number;
  minAge: number;
  requiresLicense?: boolean;
  cleanRecordRequired?: boolean;
  closingVibe: string;
}

export interface InterviewChoice {
  id: string;
  label: string;
  scoreBonus: number;
}

export interface PhoneJobApplication {
  id: string;
  listingId: string;
  company: string;
  jobId: string;
  jobTitle: string;
  category: PhoneJobCategory;
  city: string;
  monthlySalary: number;
  appliedAtTotalMonths: number;
  status:
    | 'sent'
    | 'interview_invited'
    | 'interview_rescheduled'
    | 'offer_pending'
    | 'accepted'
    | 'rejected'
    | 'cancelled';
  interviewReadyAtTotalMonths: number;
  interviewQuestion?: string;
  interviewChoices?: InterviewChoice[];
  rejectionReason?: string;
  offerStartDate?: string;
  rescheduleCount: number;
}

export interface PendingPhoneJobPopup {
  kind: 'interview_invite' | 'interview_question' | 'offer' | 'rejected' | 'cancelled' | 'record_deal' | 'ordination';
  applicationId?: string;
  title: string;
  company: string;
  jobTitle: string;
  body: string;
  monthlySalary?: number;
  startDate?: string;
  question?: string;
  choices?: InterviewChoice[];
  dealAdvance?: number;
  dealMonthly?: number;
  labelName?: string;
}

export interface MusicSongRecord {
  id: string;
  title: string;
  quality: number;
  streams: number;
  viral: boolean;
  releasedAtAge: number;
}

export interface MusicHobbyState {
  practiceLevel: number;
  followers: number;
  songs: MusicSongRecord[];
  signedLabel: string | null;
  dealDeclinedCooldownAge: number;
  pendingDealOffer: {
    labelName: string;
    advanceZar: number;
    monthlyIncomeZar: number;
  } | null;
  lastPracticeTurnKey?: string;
  lastPracticeScenarioId?: string;
}

export interface MinistryCareerState {
  stage: 'none' | 'volunteer' | 'youth_leader' | 'ordained' | 'pastor';
  faith: number;
  congregationSize: number;
  churchName: string | null;
  ordinationPending: boolean;
  lastVolunteerTurnKey?: string;
  lastYouthTurnKey?: string;
  lastGrowTurnKey?: string;
  lastScenarioId?: string;
}

export interface PoliticsCampaignState {
  office: 'ward_councillor' | 'mayor' | 'mp';
  party: string;
  budgetZar: number;
  supportPct: number;
  eventsDone: number;
  active: boolean;
}

export const MAX_ACTIVE_PHONE_APPLICATIONS = 3;

/**
 * Exact Section A classification: ALL degree / qualification jobs removed from
 * Occupation > Jobs / Job Market and moved ONLY to Phone > Job Search.
 */
export const PHONE_ONLY_JOB_IDS = new Set<string>([
  // Healthcare
  'doctor',
  'surgeon',
  'nurse',
  'enrolled_nurse',
  'pharmacist',
  'pharmacy_asst',
  'dentist',
  'clinical_psychologist',
  'physiotherapist',
  'paramedic',
  // Law
  'lawyer',
  'prosecutor',
  'magistrate',
  'const_judge',
  'court_clerk',
  // Education
  'teacher',
  'ecd_teacher',
  'tvet_lecturer',
  'school_principal',
  'univ_professor',
  // SAPS & Safety
  'police_officer',
  'saps_detective',
  'hawks_investigator',
  // Engineering & Aviation
  'engineer',
  'grid_architect',
  'building_contractor',
  'airline_pilot',
  'drone_pilot',
  'mine_manager',
  // Finance & Corporate
  'chartered_acct',
  'financial_advisor',
  'bank_manager',
  'investment_banker',
  'chief_economist',
  'corporate_ceo',
  'bookkeeper_clerk',
  'hr_officer',
  'supply_planner',
  // Tech
  'software_dev',
  'data_analyst',
  'cyber_analyst',
  'ai_scientist',
  'cto_exec',
  'ux_designer',
  'qa_tester',
  'it_helpdesk',
  // Community / Media / Agriculture degree jobs
  'social_worker',
  'ngo_director',
  'veterinarian',
  'agronomist',
  'sports_scientist',
  'community_health',
  'municipal_clerk',
  'home_affairs_mgr',
  'scriptwriter',
]);

/**
 * Exact Section B classification: Special Careers that stay in Occupation
 * under "Special Careers" with their own dedicated paths (NOT phone firms).
 */
export const SPECIAL_CAREER_JOB_IDS = new Set<string>([
  // Politician
  'ward_councillor',
  'municipal_speaker',
  'executive_mayor',
  'mec_provincial',
  'cabinet_minister',
  'president_republic',
  // Minister / Pastor & Sangoma
  'pastor_prophet',
  'sangoma',
  // Musician / Rapper / Amapiano
  'amapiano_artist',
  'club_dj',
  'gospel_singer',
  'music_producer',
  'backing_vocalist',
  // Actor / TV / Entertainment
  'bg_extra',
  'theater_actor',
  'soap_actor',
  'tv_presenter',
  'film_lead',
  'film_director',
  'stunt_double',
  'voice_artist',
  // Influencer / Model
  'influencer',
  'fashion_model',
  // Pro Athlete
  'soccer_player',
  'rugby_player',
  'cricket_pro',
  'marathon_runner',
  // Business / Fleet / Farm Owners
  'taxi_boss',
  'farm_manager',
  'winemaker',
  // Street Hustler / Underworld
  'street_hustler_boss',
]);

const PHONE_ONLY_TITLE_REGEX =
  /\b(doctor|surgeon|nurse|pharmacist|dentist|psychologist|lawyer|advocate|magistrate|judge|prosecutor|teacher|lecturer|principal|professor|police officer|detective|hawks|engineer|architect|accountant|auditor|financial analyst|financial advisor|economist|developer|data analyst|cybersecurity|social worker|journalist|veterinarian|pilot|air traffic controller)\b/i;

export function isPhoneOnlyDegreeJob(job: { id: string; title: string }): boolean {
  if (SPECIAL_CAREER_JOB_IDS.has(job.id)) return false;
  if (PHONE_ONLY_JOB_IDS.has(job.id)) return true;
  return PHONE_ONLY_TITLE_REGEX.test(job.title);
}

export function isSpecialCareerJob(job: { id: string; sector?: string; requiredMatric?: string }): boolean {
  if (SPECIAL_CAREER_JOB_IDS.has(job.id)) return true;
  if (job.sector === 'Politics') return true;
  return false;
}

export function isMarketNormalJob(job: {
  id: string;
  title: string;
  sector?: string;
  requiredMatric?: string;
}): boolean {
  if (job.sector === 'Criminal') return false;
  if (isPhoneOnlyDegreeJob(job)) return false;
  if (isSpecialCareerJob(job)) return false;
  return true;
}

export const PHONE_JOB_LISTINGS: PhoneJobListing[] = [
  // ================= HEALTHCARE =================
  {
    id: 'ph_doc_rob',
    company: 'Rob Ferreira Hospital',
    jobId: 'doctor',
    jobTitle: 'Medical Doctor',
    category: 'Healthcare',
    city: 'Mbombela',
    monthlySalary: 58000,
    requiredQualIds: ['bach_mbchb_medicine', 'msc_mmed_health', 'phd_medical_science'],
    requiredQualLabel: 'MBChB Degree',
    minExperienceYears: 0,
    minAge: 23,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_doc_kalafong',
    company: 'Kalafong Provincial Hospital',
    jobId: 'doctor',
    jobTitle: 'Medical Doctor',
    category: 'Healthcare',
    city: 'Pretoria',
    monthlySalary: 58000,
    requiredQualIds: ['bach_mbchb_medicine', 'msc_mmed_health', 'phd_medical_science'],
    requiredQualLabel: 'MBChB Degree',
    minExperienceYears: 0,
    minAge: 23,
    cleanRecordRequired: true,
    closingVibe: 'Urgent hire',
  },
  {
    id: 'ph_doc_netcare',
    company: 'Netcare Pretoria East',
    jobId: 'doctor',
    jobTitle: 'Senior Medical Doctor',
    category: 'Healthcare',
    city: 'Pretoria',
    monthlySalary: 72000,
    requiredQualIds: ['bach_mbchb_medicine', 'msc_mmed_health', 'phd_medical_science'],
    requiredQualLabel: 'MBChB + 2 yrs exp',
    minExperienceYears: 2,
    minAge: 25,
    cleanRecordRequired: true,
    closingVibe: 'Competitive',
  },
  {
    id: 'ph_surg_mediclinic',
    company: 'Mediclinic Sandton',
    jobId: 'surgeon',
    jobTitle: 'Specialist Surgeon',
    category: 'Healthcare',
    city: 'Johannesburg',
    monthlySalary: 95000,
    requiredQualIds: ['msc_mmed_health', 'phd_medical_science'],
    requiredQualLabel: 'MMed / Medical PhD',
    minExperienceYears: 0,
    minAge: 26,
    cleanRecordRequired: true,
    closingVibe: 'Closing soon',
  },
  {
    id: 'ph_surg_steve',
    company: 'Steve Biko Academic Hospital',
    jobId: 'surgeon',
    jobTitle: 'Specialist Surgeon',
    category: 'Healthcare',
    city: 'Pretoria',
    monthlySalary: 95000,
    requiredQualIds: ['msc_mmed_health', 'phd_medical_science'],
    requiredQualLabel: 'MMed / Medical PhD',
    minExperienceYears: 0,
    minAge: 26,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_nurse_rob',
    company: 'Rob Ferreira Hospital',
    jobId: 'nurse',
    jobTitle: 'Registered Nurse',
    category: 'Healthcare',
    city: 'Mbombela',
    monthlySalary: 23500,
    requiredQualIds: ['dip_nursing_science', 'bach_bnurs'],
    requiredQualLabel: 'Diploma / BNurs Nursing',
    minExperienceYears: 0,
    minAge: 20,
    cleanRecordRequired: true,
    closingVibe: 'Urgent hire',
  },
  {
    id: 'ph_nurse_netcare',
    company: 'Netcare Milpark Hospital',
    jobId: 'nurse',
    jobTitle: 'Registered Nurse',
    category: 'Healthcare',
    city: 'Johannesburg',
    monthlySalary: 26500,
    requiredQualIds: ['dip_nursing_science', 'bach_bnurs'],
    requiredQualLabel: 'Diploma / BNurs + 2 yrs exp',
    minExperienceYears: 2,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Competitive',
  },
  {
    id: 'ph_nurse_mediclinic',
    company: 'Mediclinic Cape Town',
    jobId: 'nurse',
    jobTitle: 'Registered Nurse',
    category: 'Healthcare',
    city: 'Cape Town',
    monthlySalary: 23500,
    requiredQualIds: ['dip_nursing_science', 'bach_bnurs'],
    requiredQualLabel: 'Diploma / BNurs Nursing',
    minExperienceYears: 0,
    minAge: 20,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_pharm_clicks',
    company: 'Clicks Pharmacy',
    jobId: 'pharmacist',
    jobTitle: 'Pharmacist',
    category: 'Healthcare',
    city: 'Mbombela',
    monthlySalary: 42000,
    requiredQualIds: ['bach_bpharm', 'bach_mbchb_medicine'],
    requiredQualLabel: 'BPharm Degree',
    minExperienceYears: 0,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_pharm_dischem',
    company: 'Dis-Chem Dispensary',
    jobId: 'pharmacist',
    jobTitle: 'Pharmacist',
    category: 'Healthcare',
    city: 'Johannesburg',
    monthlySalary: 45500,
    requiredQualIds: ['bach_bpharm', 'bach_mbchb_medicine'],
    requiredQualLabel: 'BPharm + 2 yrs exp',
    minExperienceYears: 2,
    minAge: 24,
    cleanRecordRequired: true,
    closingVibe: 'Closing soon',
  },
  {
    id: 'ph_dent_sandton',
    company: 'Sandton Dental Studio',
    jobId: 'dentist',
    jobTitle: 'Dentist',
    category: 'Healthcare',
    city: 'Johannesburg',
    monthlySalary: 68000,
    requiredQualIds: ['bach_mbchb_medicine', 'msc_mmed_health'],
    requiredQualLabel: 'MBChB / Dental Pathway',
    minExperienceYears: 0,
    minAge: 23,
    cleanRecordRequired: true,
    closingVibe: 'Competitive',
  },
  {
    id: 'ph_psych_ct',
    company: 'Cape Town Mental Wellness',
    jobId: 'clinical_psychologist',
    jobTitle: 'Clinical Psychologist',
    category: 'Healthcare',
    city: 'Cape Town',
    monthlySalary: 46000,
    requiredQualIds: ['msc_med_psychology', 'hon_psychology'],
    requiredQualLabel: 'Psychology Honours / Masters',
    minExperienceYears: 0,
    minAge: 23,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_vet_onder',
    company: 'Onderstepoort Vet Clinic',
    jobId: 'veterinarian',
    jobTitle: 'Veterinarian',
    category: 'Healthcare',
    city: 'Pretoria',
    monthlySalary: 52000,
    requiredQualIds: ['bach_agric_vet', 'msc_agri_bio'],
    requiredQualLabel: 'BSc Agric / Vet Degree',
    minExperienceYears: 0,
    minAge: 23,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_vet_kruger',
    company: 'Mpumalanga Wildlife Vet Unit',
    jobId: 'veterinarian',
    jobTitle: 'Veterinarian',
    category: 'Healthcare',
    city: 'Mbombela',
    monthlySalary: 52000,
    requiredQualIds: ['bach_agric_vet', 'msc_agri_bio'],
    requiredQualLabel: 'BSc Agric / Vet Degree',
    minExperienceYears: 0,
    minAge: 23,
    cleanRecordRequired: true,
    closingVibe: 'Urgent hire',
  },

  // ================= LAW =================
  {
    id: 'ph_law_legalaid',
    company: 'Legal Aid SA',
    jobId: 'lawyer',
    jobTitle: 'Lawyer',
    category: 'Law',
    city: 'Mbombela',
    monthlySalary: 48000,
    requiredQualIds: ['bach_llb_law', 'msc_llm_law', 'phd_law_lld'],
    requiredQualLabel: 'LLB Degree',
    minExperienceYears: 0,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_law_maseko',
    company: 'Maseko & Partners Law Firm',
    jobId: 'lawyer',
    jobTitle: 'Lawyer',
    category: 'Law',
    city: 'Mbombela',
    monthlySalary: 48000,
    requiredQualIds: ['bach_llb_law', 'msc_llm_law', 'phd_law_lld'],
    requiredQualLabel: 'LLB Degree',
    minExperienceYears: 0,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Hiring now',
  },
  {
    id: 'ph_law_chambers',
    company: 'Brooklyn Law Chambers',
    jobId: 'lawyer',
    jobTitle: 'Advocate / Senior Lawyer',
    category: 'Law',
    city: 'Pretoria',
    monthlySalary: 62000,
    requiredQualIds: ['bach_llb_law', 'msc_llm_law', 'phd_law_lld'],
    requiredQualLabel: 'LLB + 3 yrs exp',
    minExperienceYears: 3,
    minAge: 25,
    cleanRecordRequired: true,
    closingVibe: 'Competitive',
  },
  {
    id: 'ph_law_npa',
    company: 'National Prosecuting Authority',
    jobId: 'prosecutor',
    jobTitle: 'Public Prosecutor',
    category: 'Law',
    city: 'Pretoria',
    monthlySalary: 42000,
    requiredQualIds: ['bach_llb_law', 'msc_llm_law', 'phd_law_lld'],
    requiredQualLabel: 'LLB Degree',
    minExperienceYears: 0,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_mag_ng',
    company: 'North Gauteng Magistrate Court',
    jobId: 'magistrate',
    jobTitle: 'Regional Magistrate',
    category: 'Law',
    city: 'Pretoria',
    monthlySalary: 68000,
    requiredQualIds: ['bach_llb_law', 'msc_llm_law', 'phd_law_lld'],
    requiredQualLabel: 'LLB + 4 yrs exp',
    minExperienceYears: 4,
    minAge: 28,
    cleanRecordRequired: true,
    closingVibe: 'Closing soon',
  },

  // ================= EDUCATION =================
  {
    id: 'ph_edu_mp',
    company: 'Department of Education - Mpumalanga',
    jobId: 'teacher',
    jobTitle: 'Teacher',
    category: 'Education',
    city: 'Mbombela',
    monthlySalary: 21500,
    requiredQualIds: ['bach_bed_education', 'hon_education_mgmt', 'msc_med_psychology'],
    requiredQualLabel: 'BEd Education Degree',
    minExperienceYears: 0,
    minAge: 20,
    cleanRecordRequired: true,
    closingVibe: 'Urgent hire',
  },
  {
    id: 'ph_edu_phs',
    company: 'Pretoria High School',
    jobId: 'teacher',
    jobTitle: 'High School Teacher',
    category: 'Education',
    city: 'Pretoria',
    monthlySalary: 21500,
    requiredQualIds: ['bach_bed_education', 'hon_education_mgmt', 'msc_med_psychology'],
    requiredQualLabel: 'BEd Education Degree',
    minExperienceYears: 0,
    minAge: 20,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_edu_tvet',
    company: 'Tshwane North TVET',
    jobId: 'tvet_lecturer',
    jobTitle: 'Lecturer',
    category: 'Education',
    city: 'Pretoria',
    monthlySalary: 27000,
    requiredQualIds: ['bach_bed_education', 'hon_education_mgmt', 'msc_med_psychology'],
    requiredQualLabel: 'BEd / Honours Degree',
    minExperienceYears: 0,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_edu_princ',
    company: 'Department of Education - Gauteng',
    jobId: 'school_principal',
    jobTitle: 'School Principal',
    category: 'Education',
    city: 'Johannesburg',
    monthlySalary: 44000,
    requiredQualIds: ['hon_education_mgmt', 'msc_med_psychology', 'phd_education'],
    requiredQualLabel: 'BEd Honours / MEd + 3 yrs exp',
    minExperienceYears: 3,
    minAge: 27,
    cleanRecordRequired: true,
    closingVibe: 'Closing soon',
  },

  // ================= SAPS & SAFETY =================
  {
    id: 'ph_saps_mbombela',
    company: 'SAPS Mbombela Station',
    jobId: 'police_officer',
    jobTitle: 'Police Officer (SAPS)',
    category: 'SAPS & Safety',
    city: 'Mbombela',
    monthlySalary: 16500,
    requiredQualIds: ['hc_policing_security', 'dip_policing', 'bach_policing_forensics'],
    requiredQualLabel: 'Policing Cert / Diploma',
    minExperienceYears: 0,
    minAge: 18,
    cleanRecordRequired: true,
    closingVibe: 'Urgent hire',
  },
  {
    id: 'ph_saps_pta',
    company: 'SAPS Pretoria Central',
    jobId: 'police_officer',
    jobTitle: 'Police Officer (SAPS)',
    category: 'SAPS & Safety',
    city: 'Pretoria',
    monthlySalary: 16500,
    requiredQualIds: ['hc_policing_security', 'dip_policing', 'bach_policing_forensics'],
    requiredQualLabel: 'Policing Cert / Diploma',
    minExperienceYears: 0,
    minAge: 18,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_saps_det',
    company: 'Gauteng Organized Crime Unit',
    jobId: 'saps_detective',
    jobTitle: 'Detective',
    category: 'SAPS & Safety',
    city: 'Johannesburg',
    monthlySalary: 28000,
    requiredQualIds: ['dip_policing', 'bach_policing_forensics', 'hon_policing_science'],
    requiredQualLabel: 'Policing Diploma / Degree + 2 yrs exp',
    minExperienceYears: 2,
    minAge: 21,
    cleanRecordRequired: true,
    closingVibe: 'Competitive',
  },

  // ================= ENGINEERING & AVIATION =================
  {
    id: 'ph_eng_eskom',
    company: 'Eskom',
    jobId: 'engineer',
    jobTitle: 'Electrical Engineer',
    category: 'Engineering',
    city: 'Johannesburg',
    monthlySalary: 46000,
    requiredQualIds: ['beng_civil', 'beng_electrical_solar', 'hon_structural_energy', 'msc_engineering'],
    requiredQualLabel: 'BEng Degree',
    minExperienceYears: 0,
    minAge: 21,
    cleanRecordRequired: true,
    closingVibe: 'Hiring now',
  },
  {
    id: 'ph_eng_transnet',
    company: 'Transnet',
    jobId: 'engineer',
    jobTitle: 'Civil / Mechanical Engineer',
    category: 'Engineering',
    city: 'Durban',
    monthlySalary: 46000,
    requiredQualIds: ['beng_civil', 'beng_electrical_solar', 'beng_mechanical_aero', 'msc_engineering'],
    requiredQualLabel: 'BEng Degree',
    minExperienceYears: 0,
    minAge: 21,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_eng_arch',
    company: 'Mpumalanga Design Architects',
    jobId: 'grid_architect',
    jobTitle: 'Architect',
    category: 'Engineering',
    city: 'Mbombela',
    monthlySalary: 74000,
    requiredQualIds: ['beng_civil', 'beng_electrical_solar', 'hon_structural_energy', 'msc_engineering'],
    requiredQualLabel: 'BEng / Honours + 3 yrs exp',
    minExperienceYears: 3,
    minAge: 24,
    cleanRecordRequired: true,
    closingVibe: 'Competitive',
  },
  {
    id: 'ph_pilot_saa',
    company: 'South African Airways',
    jobId: 'airline_pilot',
    jobTitle: 'Commercial Pilot',
    category: 'Engineering',
    city: 'Johannesburg',
    monthlySalary: 88000,
    requiredQualIds: ['beng_mechanical_aero', 'dip_logistics_aviation', 'msc_engineering'],
    requiredQualLabel: 'Aviation Diploma / BEng',
    minExperienceYears: 0,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Closing soon',
  },
  {
    id: 'ph_atc_ort',
    company: 'ATNS OR Tambo',
    jobId: 'drone_pilot',
    jobTitle: 'Air Traffic Controller',
    category: 'Engineering',
    city: 'Johannesburg',
    monthlySalary: 42000,
    requiredQualIds: ['dip_logistics_aviation', 'beng_mechanical_aero'],
    requiredQualLabel: 'Aviation Diploma / BEng',
    minExperienceYears: 0,
    minAge: 21,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },

  // ================= FINANCE =================
  {
    id: 'ph_fin_capitec',
    company: 'Capitec Bank HQ',
    jobId: 'financial_advisor',
    jobTitle: 'Financial Analyst',
    category: 'Finance',
    city: 'Cape Town',
    monthlySalary: 44000,
    requiredQualIds: ['bsc_bcom_finance', 'bsc_bcom_accounting', 'hon_finance', 'msc_mcom_finance'],
    requiredQualLabel: 'BCom Finance / Accounting',
    minExperienceYears: 0,
    minAge: 21,
    cleanRecordRequired: true,
    closingVibe: 'Hiring now',
  },
  {
    id: 'ph_fin_fnb',
    company: 'FNB',
    jobId: 'chartered_acct',
    jobTitle: 'Accountant / Auditor',
    category: 'Finance',
    city: 'Johannesburg',
    monthlySalary: 56000,
    requiredQualIds: ['bsc_bcom_accounting', 'hon_accounting_cta', 'msc_mcom_finance'],
    requiredQualLabel: 'BCom Accounting / CTA',
    minExperienceYears: 0,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_fin_sbank',
    company: 'Standard Bank',
    jobId: 'bank_manager',
    jobTitle: 'Corporate Branch Manager',
    category: 'Finance',
    city: 'Johannesburg',
    monthlySalary: 64000,
    requiredQualIds: ['bsc_bcom_finance', 'bsc_bcom_accounting', 'hon_finance', 'msc_mba'],
    requiredQualLabel: 'BCom + 3 yrs exp',
    minExperienceYears: 3,
    minAge: 25,
    cleanRecordRequired: true,
    closingVibe: 'Competitive',
  },
  {
    id: 'ph_fin_deloitte',
    company: 'Sandton Audit Partners',
    jobId: 'chartered_acct',
    jobTitle: 'Chartered Accountant (CA)',
    category: 'Finance',
    city: 'Johannesburg',
    monthlySalary: 56000,
    requiredQualIds: ['hon_accounting_cta', 'msc_mcom_finance', 'phd_finance'],
    requiredQualLabel: 'CTA / BCom Honours',
    minExperienceYears: 0,
    minAge: 23,
    cleanRecordRequired: true,
    closingVibe: 'Closing soon',
  },

  // ================= TECH =================
  {
    id: 'ph_tech_fnb',
    company: 'FNB Digital Labs',
    jobId: 'software_dev',
    jobTitle: 'IT Developer',
    category: 'Tech',
    city: 'Johannesburg',
    monthlySalary: 42000,
    requiredQualIds: ['dip_software_dev', 'bsc_comp_sci', 'hon_comp_sci', 'msc_comp_sci'],
    requiredQualLabel: 'Software Dev Diploma / BSc CS',
    minExperienceYears: 0,
    minAge: 19,
    closingVibe: 'Urgent hire',
  },
  {
    id: 'ph_tech_capitec',
    company: 'Capitec Tech',
    jobId: 'software_dev',
    jobTitle: 'IT Developer',
    category: 'Tech',
    city: 'Cape Town',
    monthlySalary: 42000,
    requiredQualIds: ['dip_software_dev', 'bsc_comp_sci', 'hon_comp_sci', 'msc_comp_sci'],
    requiredQualLabel: 'Software Dev Diploma / BSc CS',
    minExperienceYears: 0,
    minAge: 19,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_tech_midrand',
    company: 'Midrand Telecom HQ',
    jobId: 'data_analyst',
    jobTitle: 'Data Analyst',
    category: 'Tech',
    city: 'Johannesburg',
    monthlySalary: 34000,
    requiredQualIds: ['bsc_data_ai', 'bsc_comp_sci', 'hon_cyber_data', 'msc_comp_sci'],
    requiredQualLabel: 'BSc Data / Comp Sci',
    minExperienceYears: 0,
    minAge: 20,
    closingVibe: 'Hiring now',
  },
  {
    id: 'ph_tech_soc',
    company: 'Standard Bank SOC',
    jobId: 'cyber_analyst',
    jobTitle: 'Cybersecurity Analyst',
    category: 'Tech',
    city: 'Johannesburg',
    monthlySalary: 48000,
    requiredQualIds: ['dip_cybersecurity', 'bsc_cyber_info', 'hon_cyber_data', 'phd_cyber_data'],
    requiredQualLabel: 'Cybersecurity Dip / BSc',
    minExperienceYears: 1,
    minAge: 20,
    cleanRecordRequired: true,
    closingVibe: 'Competitive',
  },

  // ================= MEDIA =================
  {
    id: 'ph_media_sabc',
    company: 'SABC',
    jobId: 'scriptwriter',
    jobTitle: 'Journalist',
    category: 'Media',
    city: 'Johannesburg',
    monthlySalary: 22000,
    requiredQualIds: ['dip_film_drama', 'hc_media_sound', 'bach_ba_psychology', 'dip_public_admin'],
    requiredQualLabel: 'Media / Drama / BA Diploma',
    minExperienceYears: 0,
    minAge: 19,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_media_mzansi',
    company: 'Mzansi Newsroom',
    jobId: 'scriptwriter',
    jobTitle: 'Journalist',
    category: 'Media',
    city: 'Cape Town',
    monthlySalary: 22000,
    requiredQualIds: ['dip_film_drama', 'hc_media_sound', 'bach_ba_psychology', 'dip_public_admin'],
    requiredQualLabel: 'Media / Drama / BA Diploma',
    minExperienceYears: 0,
    minAge: 19,
    closingVibe: 'Hiring now',
  },

  // ================= GOVERNMENT =================
  {
    id: 'ph_gov_social',
    company: 'Department of Social Development',
    jobId: 'social_worker',
    jobTitle: 'Social Worker',
    category: 'Government',
    city: 'Mbombela',
    monthlySalary: 21000,
    requiredQualIds: ['bach_ba_psychology', 'hon_psychology'],
    requiredQualLabel: 'BA Psychology / Social Work',
    minExperienceYears: 0,
    minAge: 21,
    cleanRecordRequired: true,
    closingVibe: 'Urgent hire',
  },
  {
    id: 'ph_gov_muni',
    company: 'City of Mbombela Municipality',
    jobId: 'municipal_clerk',
    jobTitle: 'Municipal Administrator',
    category: 'Government',
    city: 'Mbombela',
    monthlySalary: 18000,
    requiredQualIds: ['hc_civic_governance', 'dip_public_admin', 'bach_polsci_gov'],
    requiredQualLabel: 'Public Admin Cert / Diploma',
    minExperienceYears: 0,
    minAge: 19,
    cleanRecordRequired: true,
    closingVibe: 'Rolling intake',
  },
  {
    id: 'ph_gov_home',
    company: 'Department of Home Affairs',
    jobId: 'home_affairs_mgr',
    jobTitle: 'Home Affairs Operations Lead',
    category: 'Government',
    city: 'Pretoria',
    monthlySalary: 26000,
    requiredQualIds: ['dip_public_admin', 'bach_polsci_gov', 'hon_public_policy'],
    requiredQualLabel: 'Public Admin Dip / Degree',
    minExperienceYears: 1,
    minAge: 22,
    cleanRecordRequired: true,
    closingVibe: 'Closing soon',
  },
];

export interface PhoneSimLike {
  age: number;
  months?: number;
  money: number;
  alive: boolean;
  city: string;
  stats: { happiness: number; health: number; smarts: number; looks: number };
  hasCriminalRecord?: boolean;
  completedHigherEd?: string[];
  completedCourses?: string[];
  qualifiedFields?: string[];
  universityDegree?: string | null;
  job: {
    id: string;
    title: string;
    monthlySalary: number;
    sector?: string;
    workplace?: string;
    hoursPerWeek?: number;
    promotions?: number;
  } | null;
  workPerformance?: number;
  jobMonthsWorked?: number;
  jobsHeld?: string[];
  karma?: number;
  reputation?: number;
  musicFame?: number;
  hasLicense?: boolean;
  logs: Array<{ id: string; age: number; months?: number; text: string; tone?: string }>;
  phoneJobApps?: PhoneJobApplication[];
  phoneJobCooldowns?: Record<string, number>;
  pendingPhoneJobPopup?: PendingPhoneJobPopup | null;
  musicHobby?: MusicHobbyState;
  ministryCareer?: MinistryCareerState;
  politicsCampaign?: PoliticsCampaignState | null;
}

export function getTotalMonths(sim: { age: number; months?: number }): number {
  return Math.max(0, Math.floor(sim.age) * 12 + Math.floor(sim.months ?? 0));
}

export function getEstimatedExperienceYears(sim: PhoneSimLike): number {
  const fromCurrent = (sim.jobMonthsWorked ?? 0) / 12;
  const fromPast = (sim.jobsHeld?.length ?? 0) * 1.25;
  return Math.floor(fromCurrent + fromPast);
}

const QUAL_TO_FIELD_MAP: Record<string, string> = {
  bach_mbchb_medicine: 'medicine',
  msc_mmed_health: 'medicine',
  phd_medical_science: 'medicine',
  dip_nursing_science: 'nursing',
  bach_bnurs: 'nursing',
  bach_bpharm: 'pharmacy',
  bach_llb_law: 'law',
  msc_llm_law: 'law',
  phd_law_lld: 'law',
  bach_bed_education: 'education',
  hon_education_mgmt: 'education',
  msc_med_psychology: 'education',
  phd_education: 'education',
  hc_policing_security: 'policing',
  dip_policing: 'policing',
  bach_policing_forensics: 'policing',
  hon_policing_science: 'policing',
  beng_civil: 'engineering',
  beng_electrical_solar: 'engineering',
  beng_mechanical_aero: 'engineering',
  hon_structural_energy: 'engineering',
  msc_engineering: 'engineering',
  bsc_bcom_finance: 'finance',
  bsc_bcom_accounting: 'finance',
  hon_accounting_cta: 'finance',
  hon_finance: 'finance',
  msc_mcom_finance: 'finance',
  phd_finance: 'finance',
  dip_software_dev: 'tech',
  bsc_comp_sci: 'tech',
  hon_comp_sci: 'tech',
  msc_comp_sci: 'tech',
  bsc_data_ai: 'tech',
  dip_cybersecurity: 'tech',
  bsc_cyber_info: 'tech',
  hon_cyber_data: 'tech',
  phd_cyber_data: 'tech',
};

export function playerMeetsListingQualification(sim: PhoneSimLike, listing: PhoneJobListing): boolean {
  if (!listing.requiredQualIds || listing.requiredQualIds.length === 0) return true;
  const owned = new Set(sim.completedHigherEd ?? []);
  if (listing.requiredQualIds.some((qid) => owned.has(qid))) return true;
  // Also honor Study-to-Qualify field completion so players who studied in either flow qualify seamlessly
  const fields = new Set(sim.qualifiedFields ?? []);
  if (listing.requiredQualIds.some((qid) => {
    const f = QUAL_TO_FIELD_MAP[qid];
    return f ? fields.has(f) : false;
  })) {
    return true;
  }
  // Honor degree string match for legacy saves
  const deg = (sim.universityDegree ?? '').toLowerCase();
  if (deg) {
    if (listing.category === 'Law' && /law|llb|llm/.test(deg)) return true;
    if (listing.category === 'Healthcare' && /med|mbchb|nurs|pharm|psych|vet|dent/.test(deg)) return true;
    if (listing.category === 'Education' && /edu|bed|teach/.test(deg)) return true;
    if (listing.category === 'Engineering' && /eng|beng|arch|aviat/.test(deg)) return true;
    if (listing.category === 'Finance' && /fin|acc|bcom|cta|mba|econ/.test(deg)) return true;
    if (listing.category === 'Tech' && /comp|soft|data|cyber|it\b/.test(deg)) return true;
    if (listing.category === 'SAPS & Safety' && /polic|forens|crim/.test(deg)) return true;
  }
  return false;
}

export function getListingLockReason(sim: PhoneSimLike, listing: PhoneJobListing): string | null {
  if (sim.age < listing.minAge) return `Requires: Age ${listing.minAge}+`;
  if (listing.cleanRecordRequired && sim.hasCriminalRecord) return 'Requires: Clean criminal record';
  if (!playerMeetsListingQualification(sim, listing)) return `Requires: ${listing.requiredQualLabel}`;
  const exp = getEstimatedExperienceYears(sim);
  if (exp < listing.minExperienceYears) {
    return `Requires: ${listing.minExperienceYears} yrs experience (you have ${exp})`;
  }
  const nowMonths = getTotalMonths(sim);
  const coolUntil = sim.phoneJobCooldowns?.[listing.company] ?? 0;
  if (coolUntil > nowMonths) {
    const left = coolUntil - nowMonths;
    return `Re-apply in ${left} mo (cooldown)`;
  }
  const activeApps = (sim.phoneJobApps ?? []).filter(
    (a) => a.status === 'sent' || a.status === 'interview_invited' || a.status === 'interview_rescheduled' || a.status === 'offer_pending'
  );
  if (activeApps.some((a) => a.company === listing.company && a.jobId === listing.jobId)) {
    return 'Application already active';
  }
  if (activeApps.length >= MAX_ACTIVE_PHONE_APPLICATIONS) {
    return `Max ${MAX_ACTIVE_PHONE_APPLICATIONS} active applications reached`;
  }
  return null;
}

export function countActivePhoneApplications(sim: PhoneSimLike): number {
  return (sim.phoneJobApps ?? []).filter(
    (a) =>
      a.status === 'sent' ||
      a.status === 'interview_invited' ||
      a.status === 'interview_rescheduled' ||
      a.status === 'offer_pending'
  ).length;
}

const INTERVIEW_QUESTIONS: Record<PhoneJobCategory, { q: string; choices: InterviewChoice[] }> = {
  Healthcare: {
    q: 'A busy ward has two urgent patients. How do you handle the shift?',
    choices: [
      { id: 'triage', label: 'Triage clinically and call for backup', scoreBonus: 18 },
      { id: 'rush', label: 'Rush through both alone', scoreBonus: -10 },
      { id: 'calm', label: 'Keep calm and follow protocol', scoreBonus: 14 },
    ],
  },
  Law: {
    q: 'A client asks you to hide an inconvenient document. Your response?',
    choices: [
      { id: 'ethics', label: 'Refuse and uphold court ethics', scoreBonus: 20 },
      { id: 'delay', label: 'Delay responding for weeks', scoreBonus: -8 },
      { id: 'consult', label: 'Consult a senior partner immediately', scoreBonus: 14 },
    ],
  },
  Education: {
    q: 'How do you motivate a struggling learner before Matric exams?',
    choices: [
      { id: 'mentor', label: 'Extra lessons and encouragement', scoreBonus: 18 },
      { id: 'ignore', label: 'Tell them to figure it out', scoreBonus: -14 },
      { id: 'group', label: 'Pair them in a study group', scoreBonus: 14 },
    ],
  },
  'SAPS & Safety': {
    q: 'A driver offers cooldrink money at a roadblock. What do you do?',
    choices: [
      { id: 'refuse', label: 'Refuse and issue a lawful citation', scoreBonus: 22 },
      { id: 'take', label: 'Take it quietly', scoreBonus: -30 },
      { id: 'warn', label: 'Give a firm verbal warning', scoreBonus: 6 },
    ],
  },
  Engineering: {
    q: 'Your team discovers a small safety flaw one day before sign-off.',
    choices: [
      { id: 'halt', label: 'Halt sign-off and fix the flaw', scoreBonus: 20 },
      { id: 'ship', label: 'Approve it to hit deadline', scoreBonus: -20 },
      { id: 'report', label: 'Escalate with a repair plan', scoreBonus: 16 },
    ],
  },
  Finance: {
    q: 'You notice an unusual expense inside a quarterly audit.',
    choices: [
      { id: 'flag', label: 'Flag it and trace the invoices', scoreBonus: 20 },
      { id: 'skip', label: 'Ignore it if it looks small', scoreBonus: -18 },
      { id: 'ask', label: 'Ask the manager for documentation', scoreBonus: 15 },
    ],
  },
  Tech: {
    q: 'Production crashes 10 minutes before payday Friday.',
    choices: [
      { id: 'rollback', label: 'Roll back cleanly and inspect logs', scoreBonus: 20 },
      { id: 'panic', label: 'Patch straight on live server', scoreBonus: -12 },
      { id: 'comms', label: 'Alert stakeholders and fix root cause', scoreBonus: 16 },
    ],
  },
  Media: {
    q: 'A breaking rumour hits WhatsApp groups before verification.',
    choices: [
      { id: 'verify', label: 'Verify two sources before publishing', scoreBonus: 20 },
      { id: 'post', label: 'Post first and edit later', scoreBonus: -16 },
      { id: 'hold', label: 'Hold until official statement', scoreBonus: 14 },
    ],
  },
  Government: {
    q: 'Residents demand faster service delivery at a community hall.',
    choices: [
      { id: 'listen', label: 'Listen openly and share clear timelines', scoreBonus: 18 },
      { id: 'promise', label: 'Make unrealistic promises', scoreBonus: -12 },
      { id: 'plan', label: 'Log priorities with the ward team', scoreBonus: 15 },
    ],
  },
};

export function submitPhoneJobApplication<T extends PhoneSimLike>(
  sim: T,
  listingId: string,
  rng: () => number = Math.random
): { state: T; ok: boolean; msg: string } {
  const listing = PHONE_JOB_LISTINGS.find((l) => l.id === listingId);
  if (!listing) return { state: sim, ok: false, msg: 'Job listing not found.' };
  const reason = getListingLockReason(sim, listing);
  if (reason) return { state: sim, ok: false, msg: reason };

  const nowMonths = getTotalMonths(sim);
  const qDef = INTERVIEW_QUESTIONS[listing.category];
  const app: PhoneJobApplication = {
    id: `pja_${Date.now()}_${Math.floor(rng() * 10000)}`,
    listingId: listing.id,
    company: listing.company,
    jobId: listing.jobId,
    jobTitle: listing.jobTitle,
    category: listing.category,
    city: listing.city,
    monthlySalary: listing.monthlySalary,
    appliedAtTotalMonths: nowMonths,
    status: 'sent',
    interviewReadyAtTotalMonths: nowMonths,
    interviewQuestion: qDef.q,
    interviewChoices: qDef.choices,
    rescheduleCount: 0,
  };

  const next: T = {
    ...sim,
    phoneJobApps: [...(sim.phoneJobApps ?? []), app],
    logs: [
      ...sim.logs,
      {
        id: `log_pja_${Date.now()}_${Math.floor(rng() * 1000)}`,
        age: sim.age,
        months: sim.months ?? 0,
        text: `Age ${sim.age}: I applied to ${listing.company} for a ${listing.jobTitle} position via my phone.`,
        tone: 'normal',
      },
    ],
  };

  return {
    state: next,
    ok: true,
    msg: `Application sent to ${listing.company}! Watch for your interview invite.`,
  };
}

/**
 * Called on Grow Age or immediately if player triggers pending review.
 * Advances 'sent' -> 'interview_invited' popup cleanly (one popup at a time).
 */
export function advancePhoneJobApplications<T extends PhoneSimLike>(
  sim: T,
  rng: () => number = Math.random
): T {
  const apps = sim.phoneJobApps ?? [];
  if (apps.length === 0 || sim.pendingPhoneJobPopup) return sim;

  const nowMonths = getTotalMonths(sim);
  const ready = apps.find(
    (a) =>
      (a.status === 'sent' || a.status === 'interview_rescheduled') &&
      nowMonths >= a.interviewReadyAtTotalMonths
  );
  if (!ready) return sim;

  // Small chance a rescheduled interview gets cancelled
  if (ready.status === 'interview_rescheduled' && rng() < 0.2) {
    const updatedApps = apps.map((a) =>
      a.id === ready.id ? { ...a, status: 'cancelled' as const } : a
    );
    return {
      ...sim,
      phoneJobApps: updatedApps,
      pendingPhoneJobPopup: {
        kind: 'cancelled',
        applicationId: ready.id,
        title: 'Interview Cancelled',
        company: ready.company,
        jobTitle: ready.jobTitle,
        body: `${ready.company} closed the ${ready.jobTitle} role before your rescheduled interview.`,
      },
      logs: [
        ...sim.logs,
        {
          id: `log_pj_canc_${Date.now()}_${Math.floor(rng() * 1000)}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: ${ready.company} cancelled my rescheduled interview for ${ready.jobTitle}.`,
          tone: 'bad',
        },
      ],
    };
  }

  const updatedApps = apps.map((a) =>
    a.id === ready.id ? { ...a, status: 'interview_invited' as const } : a
  );
  return {
    ...sim,
    phoneJobApps: updatedApps,
    pendingPhoneJobPopup: {
      kind: 'interview_invite',
      applicationId: ready.id,
      title: 'Interview Invitation',
      company: ready.company,
      jobTitle: ready.jobTitle,
      body: `${ready.company} invited you to an interview for the ${ready.jobTitle} position.`,
      monthlySalary: ready.monthlySalary,
    },
  };
}

export function respondToInterviewInvite<T extends PhoneSimLike>(
  sim: T,
  applicationId: string,
  action: 'attend' | 'decline' | 'reschedule',
  rng: () => number = Math.random
): { state: T; msg: string } {
  const apps = sim.phoneJobApps ?? [];
  const app = apps.find((a) => a.id === applicationId);
  if (!app) {
    return { state: { ...sim, pendingPhoneJobPopup: null }, msg: 'Application closed.' };
  }

  if (action === 'decline') {
    return {
      state: {
        ...sim,
        phoneJobApps: apps.map((a) => (a.id === app.id ? { ...a, status: 'cancelled' as const } : a)),
        pendingPhoneJobPopup: null,
        logs: [
          ...sim.logs,
          {
            id: `log_pj_decl_${Date.now()}_${Math.floor(rng() * 1000)}`,
            age: sim.age,
            months: sim.months ?? 0,
            text: `Age ${sim.age}: I declined the interview invitation from ${app.company}.`,
            tone: 'normal',
          },
        ],
      },
      msg: `Declined interview at ${app.company}.`,
    };
  }

  if (action === 'reschedule') {
    const cancelledNow = rng() < 0.25;
    if (cancelledNow) {
      return {
        state: {
          ...sim,
          phoneJobApps: apps.map((a) => (a.id === app.id ? { ...a, status: 'cancelled' as const } : a)),
          pendingPhoneJobPopup: {
            kind: 'cancelled',
            applicationId: app.id,
            title: 'Interview Cancelled',
            company: app.company,
            jobTitle: app.jobTitle,
            body: `${app.company} said they couldn't hold the slot and moved forward with another applicant.`,
          },
          logs: [
            ...sim.logs,
            {
              id: `log_pj_rcan_${Date.now()}_${Math.floor(rng() * 1000)}`,
              age: sim.age,
              months: sim.months ?? 0,
              text: `Age ${sim.age}: I asked to reschedule at ${app.company}, and they cancelled the interview.`,
              tone: 'bad',
            },
          ],
        },
        msg: `${app.company} cancelled after reschedule request.`,
      };
    }
    const nextReady = getTotalMonths(sim) + 6;
    return {
      state: {
        ...sim,
        phoneJobApps: apps.map((a) =>
          a.id === app.id
            ? {
                ...a,
                status: 'interview_rescheduled' as const,
                interviewReadyAtTotalMonths: nextReady,
                rescheduleCount: a.rescheduleCount + 1,
              }
            : a
        ),
        pendingPhoneJobPopup: null,
        logs: [
          ...sim.logs,
          {
            id: `log_pj_resch_${Date.now()}_${Math.floor(rng() * 1000)}`,
            age: sim.age,
            months: sim.months ?? 0,
            text: `Age ${sim.age}: I rescheduled my ${app.jobTitle} interview with ${app.company}.`,
            tone: 'normal',
          },
        ],
      },
      msg: `Interview rescheduled with ${app.company}.`,
    };
  }

  // Attend -> ask 1 simple question before deciding result
  return {
    state: {
      ...sim,
      pendingPhoneJobPopup: {
        kind: 'interview_question',
        applicationId: app.id,
        title: `${app.company} Interview`,
        company: app.company,
        jobTitle: app.jobTitle,
        body: 'The hiring panel asks you one key question:',
        question: app.interviewQuestion ?? 'Tell us why you are the right fit for this role.',
        choices: app.interviewChoices ?? [
          { id: 'calm', label: 'Share your qualifications calmly', scoreBonus: 16 },
          { id: 'wing', label: 'Wing it casually', scoreBonus: -10 },
        ],
      },
    },
    msg: 'Interview started!',
  };
}

const REJECTION_REASONS = [
  'They chose a candidate with more experience.',
  'The panel felt another applicant was a stronger culture fit.',
  'Budget changed and they paused external hiring for now.',
  'They wanted stronger interview examples for this role.',
];

export function answerPhoneJobInterview<T extends PhoneSimLike>(
  sim: T,
  applicationId: string,
  choiceId: string,
  rng: () => number = Math.random
): { state: T; accepted: boolean; msg: string } {
  const apps = sim.phoneJobApps ?? [];
  const app = apps.find((a) => a.id === applicationId);
  if (!app) {
    return { state: { ...sim, pendingPhoneJobPopup: null }, accepted: false, msg: 'Interview expired.' };
  }

  const chosen = app.interviewChoices?.find((c) => c.id === choiceId);
  const answerBonus = chosen?.scoreBonus ?? 0;
  const smarts = sim.stats.smarts ?? 50;
  const perf = sim.workPerformance ?? 65;
  const expYears = getEstimatedExperienceYears(sim);
  const score =
    38 +
    Math.round((smarts - 50) * 0.45) +
    Math.round((perf - 50) * 0.25) +
    Math.min(18, expYears * 4) +
    answerBonus +
    Math.floor(rng() * 26);

  const accepted = score >= 62;
  if (accepted) {
    const startLabel = `Next month (Age ${sim.age})`;
    return {
      state: {
        ...sim,
        phoneJobApps: apps.map((a) =>
          a.id === app.id
            ? { ...a, status: 'offer_pending' as const, offerStartDate: startLabel }
            : a
        ),
        pendingPhoneJobPopup: {
          kind: 'offer',
          applicationId: app.id,
          title: 'Job Offer!',
          company: app.company,
          jobTitle: app.jobTitle,
          monthlySalary: app.monthlySalary,
          startDate: startLabel,
          body: `${app.company} loved your interview and offered you the ${app.jobTitle} position!`,
        },
      },
      accepted: true,
      msg: `Offer received from ${app.company}!`,
    };
  }

  const cooldownMonths = 6 + Math.floor(rng() * 7); // 6–12 months
  const reason = REJECTION_REASONS[Math.floor(rng() * REJECTION_REASONS.length) % REJECTION_REASONS.length];
  const nextCooldowns = {
    ...(sim.phoneJobCooldowns ?? {}),
    [app.company]: getTotalMonths(sim) + cooldownMonths,
  };
  const nextHappiness = Math.max(0, Math.min(100, Math.round(sim.stats.happiness - 6)));
  return {
    state: {
      ...sim,
      stats: { ...sim.stats, happiness: nextHappiness },
      phoneJobApps: apps.map((a) =>
        a.id === app.id ? { ...a, status: 'rejected' as const, rejectionReason: reason } : a
      ),
      phoneJobCooldowns: nextCooldowns,
      pendingPhoneJobPopup: {
        kind: 'rejected',
        applicationId: app.id,
        title: 'Application Unsuccessful',
        company: app.company,
        jobTitle: app.jobTitle,
        body: `${reason} You can apply to other firms right away, or re-apply to ${app.company} in ${cooldownMonths} months.`,
      },
      logs: [
        ...sim.logs,
        {
          id: `log_pj_rej_${Date.now()}_${Math.floor(rng() * 1000)}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: ${app.company} rejected my ${app.jobTitle} application. ${reason}`,
          tone: 'bad',
        },
      ],
    },
    accepted: false,
    msg: `Rejected by ${app.company} (${cooldownMonths} mo cooldown).`,
  };
}

export function respondToPhoneJobOffer<T extends PhoneSimLike>(
  sim: T,
  applicationId: string,
  accept: boolean,
  rng: () => number = Math.random
): { state: T; msg: string } {
  const apps = sim.phoneJobApps ?? [];
  const app = apps.find((a) => a.id === applicationId);
  if (!app) {
    return { state: { ...sim, pendingPhoneJobPopup: null }, msg: 'Offer no longer available.' };
  }

  if (!accept) {
    return {
      state: {
        ...sim,
        phoneJobApps: apps.map((a) => (a.id === app.id ? { ...a, status: 'cancelled' as const } : a)),
        pendingPhoneJobPopup: null,
        logs: [
          ...sim.logs,
          {
            id: `log_pj_offdec_${Date.now()}_${Math.floor(rng() * 1000)}`,
            age: sim.age,
            months: sim.months ?? 0,
            text: `Age ${sim.age}: I declined the ${app.jobTitle} job offer from ${app.company}.`,
            tone: 'normal',
          },
        ],
      },
      msg: `Declined offer from ${app.company}.`,
    };
  }

  const prevJobsHeld = new Set(sim.jobsHeld ?? []);
  prevJobsHeld.add(app.jobTitle);
  const salaryStr = Math.round(app.monthlySalary).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const sectorMap: Record<PhoneJobCategory, string> = {
    Healthcare: 'Healthcare',
    Law: 'Public Service',
    Education: 'Education',
    'SAPS & Safety': 'Public Service',
    Engineering: 'Technology',
    Finance: 'Business',
    Tech: 'Technology',
    Media: 'Entertainment',
    Government: 'Public Service',
  };

  return {
    state: {
      ...sim,
      job: {
        id: app.jobId,
        title: app.jobTitle,
        workplace: `${app.company} (${app.city})`,
        monthlySalary: app.monthlySalary,
        sector: sectorMap[app.category] ?? 'Business',
        hoursPerWeek: 42,
        promotions: 0,
      },
      jobMonthsWorked: 0,
      jobsHeld: Array.from(prevJobsHeld),
      workPerformance: 65,
      phoneJobApps: apps.map((a) => (a.id === app.id ? { ...a, status: 'accepted' as const } : a)),
      pendingPhoneJobPopup: null,
      stats: { ...sim.stats, happiness: Math.min(100, sim.stats.happiness + 10) },
      logs: [
        ...sim.logs,
        {
          id: `log_pj_hire_${Date.now()}_${Math.floor(rng() * 1000)}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: I was hired as a ${app.jobTitle} at ${app.company}. Salary R${salaryStr}/month.`,
          tone: 'milestone',
        },
      ],
    },
    msg: `Hired as ${app.jobTitle} at ${app.company}!`,
  };
}

// ============================================================================
// SPECIAL PATH 1: MUSICIAN / AMAPIANO HOBBY -> RECORD DEAL -> OFFICIAL JOB
// ============================================================================

export const DEFAULT_MUSIC_HOBBY: MusicHobbyState = {
  practiceLevel: 10,
  followers: 0,
  songs: [],
  signedLabel: null,
  dealDeclinedCooldownAge: 0,
  pendingDealOffer: null,
};

const SA_RECORD_LABELS = ['Soweto Wave Records', 'Jozi Sound Lab', 'Ekhaya Beats SA', 'Kasi Anthem Music'];
const SA_SONG_TITLES = [
  'Midnight in Sandton',
  'Sunday Braai Groove',
  'Kombi to Pretoria',
  'Stage 4 Candlelight',
  'Amapiano Sunrise',
  'Township Gold',
  'Taxi Rank Rhythm',
  'Mzansi Nights',
];

export function practiceMusicHobby<T extends PhoneSimLike>(sim: T): { state: T; msg: string } {
  const m = { ...DEFAULT_MUSIC_HOBBY, ...(sim.musicHobby ?? {}) };
  m.practiceLevel = Math.min(100, m.practiceLevel + 6);
  return {
    state: {
      ...sim,
      musicHobby: m,
      stats: { ...sim.stats, happiness: Math.min(100, sim.stats.happiness + 4) },
      logs: [
        ...sim.logs,
        {
          id: `log_mus_pr_${Date.now()}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: I practiced music production and vocals (Skill: ${m.practiceLevel}%).`,
          tone: 'normal',
        },
      ],
    },
    msg: `Practiced music! Skill is now ${m.practiceLevel}%.`,
  };
}

export function applyMusicPracticeOutcome<T extends PhoneSimLike>(
  sim: T,
  opts: {
    turnKey: string;
    scenarioId: string;
    scenarioTitle: string;
    outcomeText: string;
    skillDelta: number;
    happinessDelta: number;
    followersDelta?: number;
    moneyDelta?: number;
    viralChance?: number;
    quality: 'great' | 'mixed' | 'bad';
  },
  rng: () => number = Math.random
): { state: T; summaryChips: string[]; wentViral: boolean } {
  const m: MusicHobbyState = { ...DEFAULT_MUSIC_HOBBY, ...(sim.musicHobby ?? {}) };
  m.practiceLevel = Math.max(0, Math.min(100, m.practiceLevel + opts.skillDelta));
  m.lastPracticeTurnKey = opts.turnKey;
  m.lastPracticeScenarioId = opts.scenarioId;

  let followersGain = opts.followersDelta ?? 0;
  let wentViral = false;
  if (opts.quality === 'great' && opts.viralChance && rng() < opts.viralChance) {
    wentViral = true;
    followersGain += 120 + Math.floor(rng() * 180);
  }
  if (followersGain > 0) {
    m.followers += followersGain;
  }

  const nextMoney = sim.money + (opts.moneyDelta ?? 0);
  const nextHappy = Math.max(0, Math.min(100, sim.stats.happiness + opts.happinessDelta));
  const chips: string[] = [
    `Skill ${opts.skillDelta >= 0 ? '+' : ''}${opts.skillDelta}%`,
    `Happiness ${opts.happinessDelta >= 0 ? '+' : ''}${opts.happinessDelta}`,
  ];
  if (followersGain > 0) chips.push(`Followers +${followersGain}`);
  if (opts.moneyDelta) chips.push(`${opts.moneyDelta > 0 ? '+' : ''}R${opts.moneyDelta.toLocaleString('en-ZA')}`);
  if (wentViral) chips.push('🔥 Mini-Viral!');

  return {
    state: {
      ...sim,
      money: nextMoney,
      musicHobby: m,
      stats: { ...sim.stats, happiness: nextHappy },
      logs: [
        ...sim.logs,
        {
          id: `log_mus_sc_${Date.now()}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: Music Practice (${opts.scenarioTitle}) — ${opts.outcomeText} [${chips.join(', ')}]`,
          tone: opts.quality === 'great' ? 'good' : opts.quality === 'bad' ? 'bad' : 'normal',
        },
      ],
    },
    summaryChips: chips,
    wentViral,
  };
}

export function releaseHobbySong<T extends PhoneSimLike>(
  sim: T,
  customTitle?: string,
  rng: () => number = Math.random
): { state: T; ok: boolean; msg: string } {
  const cost = 800;
  if (sim.money < cost) {
    return { state: sim, ok: false, msg: `You need R${cost} to record and release a song.` };
  }
  const m: MusicHobbyState = {
    ...DEFAULT_MUSIC_HOBBY,
    ...(sim.musicHobby ?? {}),
    songs: [...(sim.musicHobby?.songs ?? [])],
  };
  const title =
    customTitle?.trim() ||
    SA_SONG_TITLES[m.songs.length % SA_SONG_TITLES.length] + (m.songs.length >= SA_SONG_TITLES.length ? ` Vol. ${m.songs.length + 1}` : '');
  const quality = Math.min(100, Math.round(25 + m.practiceLevel * 0.45 + sim.stats.smarts * 0.2 + rng() * 25));
  const viral = rng() < (quality >= 75 ? 0.28 : 0.1);
  const gainedFollowers = viral
    ? 6000 + Math.floor(rng() * 14000)
    : Math.max(180, Math.round(quality * (18 + rng() * 28)));
  const streams = gainedFollowers * (4 + Math.floor(rng() * 12));

  m.followers += gainedFollowers;
  m.songs.push({
    id: `song_${Date.now()}_${Math.floor(rng() * 1000)}`,
    title,
    quality,
    streams,
    viral,
    releasedAtAge: sim.age,
  });

  const logs = [
    ...sim.logs,
    {
      id: `log_mus_rel_${Date.now()}_${Math.floor(rng() * 1000)}`,
      age: sim.age,
      months: sim.months ?? 0,
      text: `Age ${sim.age}: I released "${title}"${viral ? ' — it went VIRAL!' : '.'} (+${gainedFollowers.toLocaleString('en-ZA')} followers, total ${m.followers.toLocaleString('en-ZA')}).`,
      tone: viral ? 'milestone' : 'good',
    },
  ];

  // Phase 2: Only offer Record Deal after followers threshold (10,000+) or viral hit
  let pendingPhoneJobPopup = sim.pendingPhoneJobPopup ?? null;
  if (!m.signedLabel && !m.pendingDealOffer && m.followers >= 10000 && sim.age >= m.dealDeclinedCooldownAge) {
    const labelName = SA_RECORD_LABELS[Math.floor(rng() * SA_RECORD_LABELS.length) % SA_RECORD_LABELS.length];
    const advanceZar = 25000 + Math.floor(rng() * 35000);
    const monthlyIncomeZar = 28000 + Math.floor(rng() * 22000);
    m.pendingDealOffer = { labelName, advanceZar, monthlyIncomeZar };
    pendingPhoneJobPopup = {
      kind: 'record_deal',
      title: 'Record Deal Offer!',
      company: labelName,
      jobTitle: 'Recording Artist',
      labelName,
      dealAdvance: advanceZar,
      dealMonthly: monthlyIncomeZar,
      body: `${labelName} noticed your ${m.followers.toLocaleString('en-ZA')} followers and wants to sign you! Advance R${advanceZar.toLocaleString('en-ZA')} + R${monthlyIncomeZar.toLocaleString('en-ZA')}/mo.`,
    };
  }

  return {
    state: {
      ...sim,
      money: Math.round(sim.money - cost),
      musicHobby: m,
      musicFame: Math.min(100, (sim.musicFame ?? 0) + (viral ? 12 : 2)),
      pendingPhoneJobPopup,
      logs,
    },
    ok: true,
    msg: `Released "${title}" (+${gainedFollowers.toLocaleString('en-ZA')} followers${viral ? ' 🔥 VIRAL!' : ''})`,
  };
}

export function respondToRecordDeal<T extends PhoneSimLike>(
  sim: T,
  action: 'accept' | 'decline' | 'negotiate',
  rng: () => number = Math.random
): { state: T; msg: string } {
  const m = { ...DEFAULT_MUSIC_HOBBY, ...(sim.musicHobby ?? {}) };
  const offer = m.pendingDealOffer;
  if (!offer) {
    return { state: { ...sim, pendingPhoneJobPopup: null }, msg: 'No active record deal.' };
  }

  if (action === 'decline') {
    m.pendingDealOffer = null;
    m.dealDeclinedCooldownAge = sim.age + 2;
    return {
      state: {
        ...sim,
        musicHobby: m,
        pendingPhoneJobPopup: null,
        logs: [
          ...sim.logs,
          {
            id: `log_mus_dec_${Date.now()}`,
            age: sim.age,
            months: sim.months ?? 0,
            text: `Age ${sim.age}: I declined the record deal offer from ${offer.labelName}.`,
            tone: 'normal',
          },
        ],
      },
      msg: 'Declined record deal. You remain an independent artist.',
    };
  }

  if (action === 'negotiate') {
    const won = rng() < 0.65;
    if (won) {
      offer.advanceZar = Math.round(offer.advanceZar * 1.25);
      offer.monthlyIncomeZar = Math.round(offer.monthlyIncomeZar * 1.2);
      m.pendingDealOffer = offer;
      return {
        state: {
          ...sim,
          musicHobby: m,
          pendingPhoneJobPopup: {
            kind: 'record_deal',
            title: 'Counter-Offer Accepted!',
            company: offer.labelName,
            jobTitle: 'Recording Artist',
            labelName: offer.labelName,
            dealAdvance: offer.advanceZar,
            dealMonthly: offer.monthlyIncomeZar,
            body: `${offer.labelName} raised their offer to R${offer.advanceZar.toLocaleString('en-ZA')} advance + R${offer.monthlyIncomeZar.toLocaleString('en-ZA')}/mo!`,
          },
        },
        msg: 'Negotiation succeeded! Better deal offered.',
      };
    }
    m.pendingDealOffer = null;
    m.dealDeclinedCooldownAge = sim.age + 1;
    return {
      state: {
        ...sim,
        musicHobby: m,
        pendingPhoneJobPopup: null,
        logs: [
          ...sim.logs,
          {
            id: `log_mus_negf_${Date.now()}`,
            age: sim.age,
            months: sim.months ?? 0,
            text: `Age ${sim.age}: ${offer.labelName} walked away after I tried to negotiate the deal.`,
            tone: 'bad',
          },
        ],
      },
      msg: `${offer.labelName} pulled their offer.`,
    };
  }

  // Phase 3: Accept deal -> official job in top bar!
  m.signedLabel = offer.labelName;
  m.pendingDealOffer = null;
  const jobsHeld = Array.from(new Set([...(sim.jobsHeld ?? []), 'Amapiano Artist']));
  return {
    state: {
      ...sim,
      money: Math.round(sim.money + offer.advanceZar),
      musicHobby: m,
      musicFame: Math.min(100, (sim.musicFame ?? 0) + 18),
      job: {
        id: 'amapiano_artist',
        title: 'Amapiano Artist',
        workplace: offer.labelName,
        monthlySalary: offer.monthlyIncomeZar,
        sector: 'Music',
        hoursPerWeek: 30,
        promotions: 0,
      },
      jobsHeld,
      pendingPhoneJobPopup: null,
      logs: [
        ...sim.logs,
        {
          id: `log_mus_sign_${Date.now()}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: I signed a record deal with ${offer.labelName}! Advance R${offer.advanceZar.toLocaleString('en-ZA')}, monthly income R${offer.monthlyIncomeZar.toLocaleString('en-ZA')}/month.`,
          tone: 'milestone',
        },
      ],
    },
    msg: `Signed with ${offer.labelName}! Official career started.`,
  };
}

// ============================================================================
// SPECIAL PATH 2: MINISTER / PASTOR (Volunteer -> Ordination -> Congregation)
// ============================================================================

export const DEFAULT_MINISTRY_STATE: MinistryCareerState = {
  stage: 'none',
  faith: 20,
  congregationSize: 0,
  churchName: null,
  ordinationPending: false,
};

export function advanceMinistryAction<T extends PhoneSimLike>(
  sim: T,
  action: 'volunteer' | 'lead_youth' | 'grow_church',
  rng: () => number = Math.random
): { state: T; msg: string } {
  const min: MinistryCareerState = { ...DEFAULT_MINISTRY_STATE, ...(sim.ministryCareer ?? {}) };
  if (action === 'volunteer') {
    min.faith = Math.min(100, min.faith + 14);
    min.congregationSize += 5 + Math.floor(rng() * 8);
    if (min.stage === 'none') min.stage = 'volunteer';
    const nextJob = sim.job;
    return {
      state: {
        ...sim,
        ministryCareer: min,
        karma: Math.min(100, (sim.karma ?? 50) + 5),
        job: nextJob,
        logs: [
          ...sim.logs,
          {
            id: `log_min_vol_${Date.now()}`,
            age: sim.age,
            months: sim.months ?? 0,
            text: `Age ${sim.age}: I volunteered at church (Faith: ${min.faith}%, Congregation: ${min.congregationSize}).`,
            tone: 'good',
          },
        ],
      },
      msg: `Volunteered at church (Faith ${min.faith}%).`,
    };
  }
  if (action === 'lead_youth') {
    min.faith = Math.min(100, min.faith + 18);
    min.congregationSize += 12 + Math.floor(rng() * 18);
    if (min.stage === 'none' || min.stage === 'volunteer') min.stage = 'youth_leader';
    let popup = sim.pendingPhoneJobPopup ?? null;
    if (min.faith >= 60 && min.congregationSize >= 35 && min.stage !== 'pastor') {
      min.ordinationPending = true;
      popup = {
        kind: 'ordination',
        title: 'Ordination Invitation!',
        company: 'Community Fellowship',
        jobTitle: 'Pastor / Minister',
        body: `Your congregation (${min.congregationSize} members) wants to ordain you as Pastor / Minister!`,
      };
    }
    return {
      state: {
        ...sim,
        ministryCareer: min,
        pendingPhoneJobPopup: popup,
        logs: [
          ...sim.logs,
          {
            id: `log_min_yl_${Date.now()}`,
            age: sim.age,
            months: sim.months ?? 0,
            text: `Age ${sim.age}: I led youth ministry services (Congregation: ${min.congregationSize}).`,
            tone: 'good',
          },
        ],
      },
      msg: `Led youth ministry! Congregation: ${min.congregationSize}.`,
    };
  }

  // Grow church offerings income
  if (min.stage !== 'pastor') {
    return { state: sim, msg: 'Get ordained first by volunteering and leading youth ministry.' };
  }
  min.congregationSize += 20 + Math.floor(rng() * 35);
  const offerings = Math.max(4500, Math.round(min.congregationSize * 95));
  return {
    state: {
      ...sim,
      ministryCareer: min,
      job: sim.job
        ? { ...sim.job, monthlySalary: offerings }
        : {
            id: 'pastor_prophet',
            title: 'Pastor / Minister',
            workplace: min.churchName ?? 'New Hope Fellowship',
            monthlySalary: offerings,
            sector: 'Community',
            hoursPerWeek: 34,
            promotions: 0,
          },
      logs: [
        ...sim.logs,
        {
          id: `log_min_grow_${Date.now()}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: My church grew to ${min.congregationSize} members (Offerings: R${offerings.toLocaleString('en-ZA')}/month).`,
          tone: 'good',
        },
      ],
    },
    msg: `Church grew to ${min.congregationSize} members!`,
  };
}

export function applyMinistrySceneOutcome<T extends PhoneSimLike>(
  sim: T,
  opts: {
    action: 'volunteer' | 'lead_youth' | 'grow_church';
    turnKey: string;
    scenarioId: string;
    scenarioTitle: string;
    outcomeText: string;
    faithDelta: number;
    membersDelta: number;
    happinessDelta: number;
    karmaDelta: number;
    moneyDelta?: number;
    quality: 'great' | 'mixed' | 'bad';
  }
): { state: T; summaryChips: string[] } {
  const min: MinistryCareerState = { ...DEFAULT_MINISTRY_STATE, ...(sim.ministryCareer ?? {}) };
  min.faith = Math.max(0, Math.min(100, min.faith + opts.faithDelta));
  min.congregationSize = Math.max(0, min.congregationSize + opts.membersDelta);
  min.lastScenarioId = opts.scenarioId;

  if (opts.action === 'volunteer') {
    min.lastVolunteerTurnKey = opts.turnKey;
    if (opts.quality !== 'bad' && min.stage === 'none') min.stage = 'volunteer';
  } else if (opts.action === 'lead_youth') {
    min.lastYouthTurnKey = opts.turnKey;
    if (opts.quality !== 'bad' && (min.stage === 'none' || min.stage === 'volunteer')) {
      min.stage = 'youth_leader';
    }
  } else {
    min.lastGrowTurnKey = opts.turnKey;
  }

  let popup = sim.pendingPhoneJobPopup ?? null;
  if (
    opts.action !== 'grow_church' &&
    min.faith >= 60 &&
    min.congregationSize >= 35 &&
    min.stage !== 'pastor'
  ) {
    min.ordinationPending = true;
    popup = {
      kind: 'ordination',
      title: 'Ordination Invitation!',
      company: 'Community Fellowship',
      jobTitle: 'Pastor / Minister',
      body: `Your congregation (${min.congregationSize} members) wants to ordain you as Pastor / Minister!`,
    };
  }

  let nextJob = sim.job;
  if (opts.action === 'grow_church' && min.stage === 'pastor') {
    const offerings = Math.max(4500, Math.round(min.congregationSize * 95));
    nextJob = sim.job
      ? { ...sim.job, monthlySalary: offerings }
      : {
          id: 'pastor_prophet',
          title: 'Pastor / Minister',
          workplace: min.churchName ?? 'New Hope Fellowship',
          monthlySalary: offerings,
          sector: 'Community',
          hoursPerWeek: 34,
          promotions: 0,
        };
  }

  const nextHappy = Math.max(0, Math.min(100, sim.stats.happiness + opts.happinessDelta));
  const nextKarma = Math.max(0, Math.min(100, (sim.karma ?? 50) + opts.karmaDelta));
  const nextMoney = sim.money + (opts.moneyDelta ?? 0);

  const chips: string[] = [];
  if (opts.faithDelta) chips.push(`Faith ${opts.faithDelta > 0 ? '+' : ''}${opts.faithDelta}%`);
  if (opts.membersDelta) chips.push(`Members ${opts.membersDelta > 0 ? '+' : ''}${opts.membersDelta}`);
  if (opts.happinessDelta) chips.push(`Happiness ${opts.happinessDelta > 0 ? '+' : ''}${opts.happinessDelta}`);
  if (opts.karmaDelta) chips.push(`Karma ${opts.karmaDelta > 0 ? '+' : ''}${opts.karmaDelta}`);
  if (opts.moneyDelta) chips.push(`${opts.moneyDelta > 0 ? '+' : ''}R${opts.moneyDelta.toLocaleString('en-ZA')}`);

  return {
    state: {
      ...sim,
      money: nextMoney,
      karma: nextKarma,
      ministryCareer: min,
      job: nextJob,
      pendingPhoneJobPopup: popup,
      stats: { ...sim.stats, happiness: nextHappy },
      logs: [
        ...sim.logs,
        {
          id: `log_min_sc_${Date.now()}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: Ministry (${opts.scenarioTitle}) — ${opts.outcomeText} [${chips.join(', ')}]`,
          tone: opts.quality === 'great' ? 'good' : opts.quality === 'bad' ? 'bad' : 'normal',
        },
      ],
    },
    summaryChips: chips,
  };
}

export function respondToOrdination<T extends PhoneSimLike>(
  sim: T,
  accept: boolean
): { state: T; msg: string } {
  const min: MinistryCareerState = { ...DEFAULT_MINISTRY_STATE, ...(sim.ministryCareer ?? {}) };
  min.ordinationPending = false;
  if (!accept) {
    return {
      state: { ...sim, ministryCareer: min, pendingPhoneJobPopup: null },
      msg: 'Declined ordination for now.',
    };
  }
  min.stage = 'pastor';
  min.churchName = min.churchName ?? `${sim.city} Fellowship Church`;
  const monthlyOfferings = Math.max(8500, Math.round(min.congregationSize * 120));
  return {
    state: {
      ...sim,
      ministryCareer: min,
      job: {
        id: 'pastor_prophet',
        title: 'Pastor / Minister',
        workplace: min.churchName,
        monthlySalary: monthlyOfferings,
        sector: 'Community',
        hoursPerWeek: 34,
        promotions: 0,
      },
      jobsHeld: Array.from(new Set([...(sim.jobsHeld ?? []), 'Pastor / Minister'])),
      pendingPhoneJobPopup: null,
      logs: [
        ...sim.logs,
        {
          id: `log_min_ord_${Date.now()}`,
          age: sim.age,
          months: sim.months ?? 0,
          text: `Age ${sim.age}: I was ordained as Pastor / Minister at ${min.churchName}! Offerings income: R${monthlyOfferings.toLocaleString('en-ZA')}/month.`,
          tone: 'milestone',
        },
      ],
    },
    msg: `Ordained as Pastor at ${min.churchName}!`,
  };
}
