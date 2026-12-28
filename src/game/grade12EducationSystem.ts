import { formatAgeLabel } from './simEvents';
import type { SimState } from './mylife';
import {
  QUALIFICATIONS_100,
  checkQualificationEligibility,
} from './qualificationsCatalog';
import {
  areDegreesDisciplineCompatible,
  resolveCompletedQualificationIds,
} from './academicBursaryAndSrc';

export type Grade12QualCategory =
  | 'University Degree'
  | 'Diploma'
  | 'Trade / Certificate';

export type Grade12ApplicationStatus =
  | 'None'
  | 'Pending'
  | 'Accepted'
  | 'Declined'
  | 'Enrolled';

export interface Grade12ApplicationRecord {
  courseName: string;
  university: string;
  durationLabel: string;
  durationYears: number;
  costPerYear: number;
  category: Grade12QualCategory;
  collegeType: 'university' | 'college';
  status: Exclude<Grade12ApplicationStatus, 'None'>;
}

export interface Grade12QualificationItem {
  id: string;
  name: string;
  university: string;
  category: Grade12QualCategory;
  durationYears: number;
  durationLabel: string;
  costPerYear: number;
  requirement: string;
  collegeType: 'university' | 'college';
  emoji: string;
  keywords: string[];
}

export const MAX_GRADE12_APPLICATIONS = 3;

const formatRandLocal = (amount: number): string =>
  `R${Math.round(amount).toLocaleString('en-ZA')}`;

/**
 * 100 unified qualifications in ONE place:
 * - 40 University Degrees
 * - 30 Diplomas
 * - 30 Trades / Certificates
 */
export const GRADE12_QUALIFICATIONS_100: Grade12QualificationItem[] = [
  // =========================================================================
  // 1. UNIVERSITY DEGREES (40)
  // =========================================================================
  {
    id: 'uni_bsc_cs',
    name: 'BSc Computer Science',
    university: 'University of Pretoria',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 52000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '💻',
    keywords: ['software', 'coding', 'developer', 'programmer', 'tech', 'it', 'ai', 'computer'],
  },
  {
    id: 'uni_bsc_it',
    name: 'BSc IT',
    university: 'University of Johannesburg',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 46000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🖥️',
    keywords: ['information technology', 'software', 'tech', 'network', 'cyber', 'developer'],
  },
  {
    id: 'uni_mbchb_medicine',
    name: 'MBChB Medicine',
    university: 'University of Cape Town',
    category: 'University Degree',
    durationYears: 6,
    durationLabel: '6 years',
    costPerYear: 78000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🩺',
    keywords: ['doctor', 'medical', 'surgeon', 'physician', 'health', 'hospital', 'gp'],
  },
  {
    id: 'uni_bpharm',
    name: 'BPharm Pharmacy',
    university: 'Rhodes University',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 54000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '💊',
    keywords: ['pharmacist', 'medicine', 'health', 'drugs', 'chemist', 'hospital'],
  },
  {
    id: 'uni_bnurs',
    name: 'BNurs Nursing',
    university: 'University of KwaZulu-Natal',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 38000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '👩‍⚕️',
    keywords: ['nurse', 'health', 'hospital', 'clinic', 'medical', 'care'],
  },
  {
    id: 'uni_bds_dentistry',
    name: 'BDS Dentistry',
    university: 'Wits University',
    category: 'University Degree',
    durationYears: 5,
    durationLabel: '5 years',
    costPerYear: 74000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🦷',
    keywords: ['dentist', 'doctor', 'teeth', 'medical', 'oral', 'surgeon'],
  },
  {
    id: 'uni_bvsc_vet',
    name: 'BVSc Veterinary Science',
    university: 'University of Pretoria',
    category: 'University Degree',
    durationYears: 6,
    durationLabel: '6 years',
    costPerYear: 68000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🐾',
    keywords: ['vet', 'doctor', 'animals', 'wildlife', 'clinic', 'medical'],
  },
  {
    id: 'uni_ba_psychology',
    name: 'BA Psychology',
    university: 'Wits University',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 44000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🧠',
    keywords: ['psychologist', 'therapy', 'mental health', 'counsellor', 'human'],
  },
  {
    id: 'uni_ba_law',
    name: 'BA Law',
    university: 'Stellenbosch University',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 49000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '⚖️',
    keywords: ['lawyer', 'attorney', 'advocate', 'legal', 'court', 'law'],
  },
  {
    id: 'uni_llb_law',
    name: 'LLB Law',
    university: 'Wits University',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 56000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '📜',
    keywords: ['lawyer', 'attorney', 'advocate', 'judge', 'legal', 'court', 'law'],
  },
  {
    id: 'uni_bcom_accounting',
    name: 'BCom Accounting',
    university: 'University of Pretoria',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 51000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '📊',
    keywords: ['accountant', 'ca', 'audit', 'finance', 'tax', 'money', 'commerce'],
  },
  {
    id: 'uni_bcom_finance',
    name: 'BCom Finance',
    university: 'University of Cape Town',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 57000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '💰',
    keywords: ['banker', 'investment', 'money', 'stocks', 'economy', 'commerce'],
  },
  {
    id: 'uni_beng_civil',
    name: 'BEng Civil',
    university: 'Stellenbosch University',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 61000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🏗️',
    keywords: ['engineer', 'construction', 'bridges', 'roads', 'building', 'civil'],
  },
  {
    id: 'uni_beng_mechanical',
    name: 'BEng Mechanical',
    university: 'University of Pretoria',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 62000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '⚙️',
    keywords: ['engineer', 'machines', 'cars', 'manufacturing', 'mechanical'],
  },
  {
    id: 'uni_beng_electrical',
    name: 'BEng Electrical',
    university: 'Wits University',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 64000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '⚡',
    keywords: ['engineer', 'power', 'eskom', 'electronics', 'energy', 'electrical'],
  },
  {
    id: 'uni_beng_chemical',
    name: 'BEng Chemical',
    university: 'North-West University',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 58000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '⚗️',
    keywords: ['engineer', 'sasol', 'chemistry', 'mining', 'fuel', 'process'],
  },
  {
    id: 'uni_beng_industrial',
    name: 'BEng Industrial',
    university: 'University of Pretoria',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 59000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🏭',
    keywords: ['engineer', 'systems', 'operations', 'logistics', 'management'],
  },
  {
    id: 'uni_bed_teaching',
    name: 'BEd Teaching',
    university: 'UNISA',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 22000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '📚',
    keywords: ['teacher', 'school', 'education', 'lecturer', 'classroom'],
  },
  {
    id: 'uni_barch_architecture',
    name: 'BArch Architecture',
    university: 'University of Cape Town',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 59000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🏛️',
    keywords: ['architect', 'design', 'buildings', 'houses', 'blueprint'],
  },
  {
    id: 'uni_bsc_datascience',
    name: 'BSc Data Science',
    university: 'Stellenbosch University',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 55000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '📈',
    keywords: ['data', 'ai', 'machine learning', 'analytics', 'coding', 'stats'],
  },
  {
    id: 'uni_bsc_actuarial',
    name: 'BSc Actuarial Science',
    university: 'University of Cape Town',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 61000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🧮',
    keywords: ['actuary', 'maths', 'insurance', 'finance', 'risk', 'money'],
  },
  {
    id: 'uni_bcom_economics',
    name: 'BCom Economics',
    university: 'University of Johannesburg',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 44000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🌍',
    keywords: ['economist', 'finance', 'reserve bank', 'policy', 'commerce'],
  },
  {
    id: 'uni_bcom_marketing',
    name: 'BCom Marketing',
    university: 'University of Pretoria',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 46000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '📣',
    keywords: ['marketing', 'brand', 'advertising', 'business', 'sales'],
  },
  {
    id: 'uni_bcom_hr',
    name: 'BCom Human Resources',
    university: 'University of Johannesburg',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 41000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🤝',
    keywords: ['hr', 'recruiter', 'people', 'management', 'office'],
  },
  {
    id: 'uni_bcom_supplychain',
    name: 'BCom Supply Chain',
    university: 'University of KwaZulu-Natal',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 42000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🚢',
    keywords: ['logistics', 'transport', 'shipping', 'commerce', 'warehouse'],
  },
  {
    id: 'uni_bcom_law',
    name: 'BCom Law',
    university: 'University of Pretoria',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 49000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🏛️',
    keywords: ['law', 'corporate', 'lawyer', 'commerce', 'legal', 'business'],
  },
  {
    id: 'uni_bsc_physio',
    name: 'BSc Physiotherapy',
    university: 'Wits University',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 53000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🦵',
    keywords: ['physio', 'health', 'sports', 'rehab', 'medical', 'doctor'],
  },
  {
    id: 'uni_bsc_dietetics',
    name: 'BSc Dietetics',
    university: 'North-West University',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 44000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🥗',
    keywords: ['nutrition', 'diet', 'health', 'hospital', 'food', 'medical'],
  },
  {
    id: 'uni_bsc_ot',
    name: 'BSc Occupational Therapy',
    university: 'University of Cape Town',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 51000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🤲',
    keywords: ['therapy', 'health', 'rehab', 'hospital', 'medical'],
  },
  {
    id: 'uni_bsc_radiography',
    name: 'BSc Radiography',
    university: 'University of Johannesburg',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 45000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🩻',
    keywords: ['xray', 'scan', 'hospital', 'medical', 'health'],
  },
  {
    id: 'uni_bsc_biotech',
    name: 'BSc Biotechnology',
    university: 'Stellenbosch University',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 48000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🧬',
    keywords: ['science', 'genetics', 'lab', 'research', 'biology'],
  },
  {
    id: 'uni_bsc_physics',
    name: 'BSc Physics',
    university: 'Wits University',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 46000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '⚛️',
    keywords: ['science', 'astronomy', 'space', 'research', 'energy'],
  },
  {
    id: 'uni_bsc_chemistry',
    name: 'BSc Chemistry',
    university: 'University of Pretoria',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 46000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🧪',
    keywords: ['chemist', 'lab', 'science', 'research', 'pharma'],
  },
  {
    id: 'uni_bsc_maths',
    name: 'BSc Mathematics',
    university: 'Rhodes University',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 44000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '➗',
    keywords: ['maths', 'statistics', 'science', 'finance', 'quant'],
  },
  {
    id: 'uni_ba_journalism',
    name: 'BA Journalism & Media',
    university: 'Rhodes University',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 45000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '📰',
    keywords: ['journalist', 'news', 'reporter', 'media', 'tv', 'radio'],
  },
  {
    id: 'uni_ba_politics',
    name: 'BA Political Science',
    university: 'University of Cape Town',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 47000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🗳️',
    keywords: ['politics', 'government', 'diplomat', 'policy', 'parliament'],
  },
  {
    id: 'uni_ba_socialwork',
    name: 'BA Social Work',
    university: 'University of KwaZulu-Natal',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 36000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🫶',
    keywords: ['social worker', 'community', 'welfare', 'counsellor', 'help'],
  },
  {
    id: 'uni_bsc_envsci',
    name: 'BSc Environmental Science',
    university: 'North-West University',
    category: 'University Degree',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 41000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🌱',
    keywords: ['environment', 'climate', 'conservation', 'nature', 'green'],
  },
  {
    id: 'uni_bsc_agriculture',
    name: 'BSc Agriculture',
    university: 'University of the Free State',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 39000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🚜',
    keywords: ['farmer', 'agri', 'farming', 'crops', 'livestock', 'science'],
  },
  {
    id: 'uni_bmus_music',
    name: 'BMus Music & Production',
    university: 'Wits University',
    category: 'University Degree',
    durationYears: 4,
    durationLabel: '4 years',
    costPerYear: 45000,
    requirement: 'Need Matric (Bachelor)',
    collegeType: 'university',
    emoji: '🎵',
    keywords: ['music', 'artist', 'producer', 'sound', 'amapiano', 'song'],
  },

  // =========================================================================
  // 2. DIPLOMAS (30)
  // =========================================================================
  {
    id: 'dip_it',
    name: 'Diploma IT',
    university: 'Tshwane University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 29000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '💻',
    keywords: ['information technology', 'software', 'coding', 'network', 'support', 'tech'],
  },
  {
    id: 'dip_accounting',
    name: 'Diploma Accounting',
    university: 'Durban University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 27000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '📒',
    keywords: ['accountant', 'bookkeeper', 'tax', 'finance', 'payroll'],
  },
  {
    id: 'dip_nursing',
    name: 'Diploma Nursing',
    university: 'Netcare Education College',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 31000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🏥',
    keywords: ['nurse', 'doctor', 'hospital', 'health', 'clinic', 'medical'],
  },
  {
    id: 'dip_hospitality',
    name: 'Diploma Hospitality',
    university: 'Capsicum & Hotel School',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 34000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🏨',
    keywords: ['hotel', 'chef', 'restaurant', 'catering', 'guest'],
  },
  {
    id: 'dip_tourism',
    name: 'Diploma Tourism',
    university: 'Cape Peninsula University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 26000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '✈️',
    keywords: ['travel', 'tour guide', 'flight', 'safari', 'airline'],
  },
  {
    id: 'dip_eng_civil',
    name: 'Diploma Engineering (Civil)',
    university: 'Tshwane University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 32000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🧱',
    keywords: ['engineer', 'construction', 'roads', 'building', 'site'],
  },
  {
    id: 'dip_eng_mechanical',
    name: 'Diploma Engineering (Mechanical)',
    university: 'Vaal University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 31000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🔧',
    keywords: ['engineer', 'factory', 'machines', 'artisan', 'mechanical'],
  },
  {
    id: 'dip_eng_electrical',
    name: 'Diploma Engineering (Electrical)',
    university: 'Cape Peninsula University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 32000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🔌',
    keywords: ['engineer', 'electrician', 'power', 'wiring', 'energy'],
  },
  {
    id: 'dip_graphic_design',
    name: 'Diploma Graphic Design',
    university: 'Vega School',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 38000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🎨',
    keywords: ['design', 'art', 'photoshop', 'logo', 'creative', 'branding'],
  },
  {
    id: 'dip_business_mgmt',
    name: 'Diploma Business Management',
    university: 'Rosebank College',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 25000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '💼',
    keywords: ['business', 'manager', 'entrepreneur', 'office', 'commerce'],
  },
  {
    id: 'dip_hr',
    name: 'Diploma Human Resources',
    university: 'Boston City Campus',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 26000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🗂️',
    keywords: ['hr', 'payroll', 'recruiter', 'office', 'staff'],
  },
  {
    id: 'dip_marketing',
    name: 'Diploma Marketing',
    university: 'IMM Graduate School',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 29000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '📢',
    keywords: ['sales', 'advertising', 'digital', 'brand', 'social media'],
  },
  {
    id: 'dip_pr',
    name: 'Diploma Public Relations',
    university: 'University of Johannesburg',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 27000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🎤',
    keywords: ['pr', 'comms', 'media', 'events', 'spokesperson'],
  },
  {
    id: 'dip_logistics',
    name: 'Diploma Logistics & Supply Chain',
    university: 'Durban University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 26000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🚚',
    keywords: ['logistics', 'truck', 'fleet', 'warehouse', 'supply'],
  },
  {
    id: 'dip_law_paralegal',
    name: 'Diploma Law (Paralegal)',
    university: 'UNISA',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 19000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '📑',
    keywords: ['law', 'lawyer', 'legal', 'court', 'attorney', 'paralegal'],
  },
  {
    id: 'dip_journalism',
    name: 'Diploma Journalism',
    university: 'Tshwane University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 25000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🎙️',
    keywords: ['news', 'radio', 'tv', 'writer', 'reporter', 'media'],
  },
  {
    id: 'dip_film_video',
    name: 'Diploma Film & Video Production',
    university: 'AFDA',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 46000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🎬',
    keywords: ['film', 'movie', 'director', 'camera', 'editing', 'actor'],
  },
  {
    id: 'dip_fashion',
    name: 'Diploma Fashion Design',
    university: 'LISOF Fashion School',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 41000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '👗',
    keywords: ['fashion', 'clothes', 'designer', 'style', 'drip', 'sewing'],
  },
  {
    id: 'dip_interior_design',
    name: 'Diploma Interior Design',
    university: 'Inscape Design College',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 39000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🛋️',
    keywords: ['interior', 'decor', 'house', 'architecture', 'design'],
  },
  {
    id: 'dip_events',
    name: 'Diploma Event Management',
    university: 'Rosebank College',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 24000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🎉',
    keywords: ['events', 'wedding', 'festival', 'concert', 'planner'],
  },
  {
    id: 'dip_agriculture',
    name: 'Diploma Agriculture',
    university: 'Central University of Technology',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 24000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🌽',
    keywords: ['farm', 'farmer', 'crops', 'agri', 'cattle'],
  },
  {
    id: 'dip_education',
    name: 'Diploma Education (Early Childhood)',
    university: 'STADIO',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 22000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🧸',
    keywords: ['teacher', 'creche', 'school', 'kids', 'education'],
  },
  {
    id: 'dip_policing',
    name: 'Diploma Policing & Security',
    university: 'UNISA',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 18000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '👮',
    keywords: ['police', 'saps', 'cop', 'security', 'detective', 'law'],
  },
  {
    id: 'dip_real_estate',
    name: 'Diploma Real Estate',
    university: 'University of Johannesburg',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 25000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🏠',
    keywords: ['property', 'agent', 'houses', 'broker', 'rental'],
  },
  {
    id: 'dip_retail',
    name: 'Diploma Retail Management',
    university: 'Boston City Campus',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 23000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🛍️',
    keywords: ['shop', 'store', 'mall', 'manager', 'sales'],
  },
  {
    id: 'dip_sound_eng',
    name: 'Diploma Sound Engineering',
    university: 'SAE Institute',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 44000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🎚️',
    keywords: ['audio', 'music', 'studio', 'producer', 'dj', 'sound'],
  },
  {
    id: 'dip_animation',
    name: 'Diploma 3D Animation',
    university: 'Animation School SA',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 48000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🕹️',
    keywords: ['animation', 'games', 'vfx', 'art', 'design', '3d'],
  },
  {
    id: 'dip_sport_mgmt',
    name: 'Diploma Sports Management',
    university: 'Nelson Mandela University',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 26000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '⚽',
    keywords: ['soccer', 'football', 'coach', 'gym', 'fitness', 'sport'],
  },
  {
    id: 'dip_social_work',
    name: 'Diploma Social Work Assistant',
    university: 'Damelin',
    category: 'Diploma',
    durationYears: 2,
    durationLabel: '2 years',
    costPerYear: 21000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '❤️',
    keywords: ['welfare', 'community', 'care', 'counsellor', 'help'],
  },
  {
    id: 'dip_banking',
    name: 'Diploma Banking & Insurance',
    university: 'Milpark Education',
    category: 'Diploma',
    durationYears: 3,
    durationLabel: '3 years',
    costPerYear: 27000,
    requirement: 'Need Matric (Diploma)',
    collegeType: 'college',
    emoji: '🏦',
    keywords: ['bank', 'teller', 'loans', 'insurance', 'finance', 'money'],
  },

  // =========================================================================
  // 3. TRADES / CERTIFICATES (30)
  // =========================================================================
  {
    id: 'trade_plumbing',
    name: 'Certificate Plumbing',
    university: 'Tshwane North TVET',
    category: 'Trade / Certificate',
    durationYears: 2,
    durationLabel: '2 years',
    costPerYear: 12000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🚰',
    keywords: ['plumber', 'pipes', 'water', 'artisan', 'trade', 'fix'],
  },
  {
    id: 'trade_electrician',
    name: 'Certificate Electrician',
    university: 'Ekurhuleni East TVET',
    category: 'Trade / Certificate',
    durationYears: 2,
    durationLabel: '2 years',
    costPerYear: 14000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '⚡',
    keywords: ['electric', 'wiring', 'solar', 'coc', 'artisan', 'trade'],
  },
  {
    id: 'trade_carpentry',
    name: 'Certificate Carpentry',
    university: 'False Bay TVET',
    category: 'Trade / Certificate',
    durationYears: 2,
    durationLabel: '2 years',
    costPerYear: 11000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🪚',
    keywords: ['wood', 'furniture', 'cabinets', 'build', 'artisan', 'trade'],
  },
  {
    id: 'trade_welding',
    name: 'Certificate Welding',
    university: 'Central Johannesburg TVET',
    category: 'Trade / Certificate',
    durationYears: 2,
    durationLabel: '2 years',
    costPerYear: 13000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🔥',
    keywords: ['welder', 'steel', 'metal', 'boilermaker', 'artisan', 'trade'],
  },
  {
    id: 'trade_hairdressing',
    name: 'Certificate Hairdressing',
    university: 'Capri Beauty College',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 15000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '💇‍♀️',
    keywords: ['hair', 'salon', 'stylist', 'braids', 'wig', 'beauty'],
  },
  {
    id: 'trade_chef',
    name: 'Certificate Chef',
    university: 'Capsicum Culinary Studio',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 26000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '👨‍🍳',
    keywords: ['cook', 'culinary', 'food', 'kitchen', 'restaurant', 'chef'],
  },
  {
    id: 'trade_solar',
    name: 'Certificate Solar Installation',
    university: 'GreenTech TVET Academy',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 16500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '☀️',
    keywords: ['solar', 'panels', 'inverter', 'loadshedding', 'energy', 'electric'],
  },
  {
    id: 'trade_coding_bootcamp',
    name: 'Coding Bootcamp',
    university: 'HyperionDev',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 22000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🧑‍💻',
    keywords: ['coding', 'programming', 'web', 'app', 'software', 'developer', 'it'],
  },
  {
    id: 'trade_digital_marketing',
    name: 'Digital Marketing Certificate',
    university: 'Red & Yellow School',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 18000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '📱',
    keywords: ['social media', 'ads', 'seo', 'tiktok', 'influencer', 'marketing'],
  },
  {
    id: 'trade_auto_mechanic',
    name: 'Certificate Motor Mechanic',
    university: 'South West Gauteng TVET',
    category: 'Trade / Certificate',
    durationYears: 2,
    durationLabel: '2 years',
    costPerYear: 13500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🚗',
    keywords: ['mechanic', 'cars', 'engine', 'garage', 'service', 'artisan'],
  },
  {
    id: 'trade_diesel_mechanic',
    name: 'Certificate Diesel Mechanic',
    university: 'Majuba TVET College',
    category: 'Trade / Certificate',
    durationYears: 2,
    durationLabel: '2 years',
    costPerYear: 14500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🚛',
    keywords: ['diesel', 'trucks', 'mining', 'heavy', 'mechanic', 'artisan'],
  },
  {
    id: 'trade_bricklaying',
    name: 'Certificate Bricklaying & Masonry',
    university: 'Sedibeng TVET College',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 9500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🧱',
    keywords: ['builder', 'brick', 'wall', 'construction', 'masonry'],
  },
  {
    id: 'trade_tiling',
    name: 'Certificate Tiling & Paving',
    university: 'Tshwane South TVET',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 8500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '⬜',
    keywords: ['tiles', 'paving', 'floor', 'construction', 'home'],
  },
  {
    id: 'trade_painting',
    name: 'Certificate Painting & Decorating',
    university: 'False Bay TVET',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 7500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🖌️',
    keywords: ['painter', 'wall', 'decor', 'renovation', 'home'],
  },
  {
    id: 'trade_hvac',
    name: 'Certificate HVAC / Aircon Tech',
    university: 'Ekurhuleni West TVET',
    category: 'Trade / Certificate',
    durationYears: 2,
    durationLabel: '2 years',
    costPerYear: 14000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '❄️',
    keywords: ['aircon', 'fridge', 'cooling', 'hvac', 'repair', 'artisan'],
  },
  {
    id: 'trade_locksmith',
    name: 'Certificate Locksmithing',
    university: 'SA Locksmith Academy',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 12000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🔑',
    keywords: ['keys', 'locks', 'safe', 'security', 'door'],
  },
  {
    id: 'trade_barbering',
    name: 'Certificate Barbering',
    university: 'Johannesburg Barber Academy',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 10500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '💈',
    keywords: ['barber', 'fade', 'haircut', 'grooming', 'salon'],
  },
  {
    id: 'trade_beauty_nails',
    name: 'Certificate Beauty & Nail Tech',
    university: 'Camelot International',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 16000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '💅',
    keywords: ['nails', 'makeup', 'lashes', 'spa', 'beauty', 'salon'],
  },
  {
    id: 'trade_photography',
    name: 'Certificate Photography',
    university: 'Orms Cape Town School',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 17500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '📸',
    keywords: ['camera', 'photo', 'wedding', 'studio', 'creative'],
  },
  {
    id: 'trade_video_editing',
    name: 'Certificate Videography & Editing',
    university: 'AFDA Short Academy',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 19000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🎥',
    keywords: ['video', 'youtube', 'tiktok', 'editor', 'film', 'camera'],
  },
  {
    id: 'trade_graphic_cert',
    name: 'Certificate Graphic Design Essentials',
    university: 'Boston City Campus',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 14000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🖌️',
    keywords: ['design', 'canva', 'logo', 'poster', 'creative'],
  },
  {
    id: 'trade_bookkeeping',
    name: 'Certificate Bookkeeping',
    university: 'ICB / Damelin',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 11500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🧾',
    keywords: ['accounting', 'payroll', 'tax', 'sage', 'finance'],
  },
  {
    id: 'trade_real_estate_nqf4',
    name: 'Certificate Real Estate (NQF4)',
    university: 'PropAcademy SA',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 13000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🗝️',
    keywords: ['agent', 'property', 'houses', 'estate', 'sales'],
  },
  {
    id: 'trade_security_psira',
    name: 'Certificate Security Officer (PSIRA)',
    university: 'Tshwane Security College',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 6500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🛡️',
    keywords: ['security', 'guard', 'bouncer', 'protection', 'psira'],
  },
  {
    id: 'trade_forklift',
    name: 'Certificate Forklift Operator',
    university: 'SA Logistics Training',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 5500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '📦',
    keywords: ['forklift', 'warehouse', 'logistics', 'driver', 'operator'],
  },
  {
    id: 'trade_drone_pilot',
    name: 'Certificate Drone Pilot Licence',
    university: 'SA Drone Academy',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 21000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🛸',
    keywords: ['drone', 'pilot', 'aviation', 'film', 'survey'],
  },
  {
    id: 'trade_barista',
    name: 'Certificate Barista & Café Mgmt',
    university: 'Truth Coffee Academy',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 9500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '☕',
    keywords: ['coffee', 'barista', 'cafe', 'restaurant', 'hospitality'],
  },
  {
    id: 'trade_baking',
    name: 'Certificate Baking & Pastry Arts',
    university: 'Jacobsberg Culinary',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 18500,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🧁',
    keywords: ['baker', 'cakes', 'pastry', 'chef', 'bread', 'food'],
  },
  {
    id: 'trade_landscaping',
    name: 'Certificate Landscaping & Garden',
    university: 'Lifestyle Horticulture',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 10000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🌳',
    keywords: ['garden', 'plants', 'landscaping', 'outdoor', 'green'],
  },
  {
    id: 'trade_appliance_repair',
    name: 'Certificate Appliance Repair Tech',
    university: 'Central Johannesburg TVET',
    category: 'Trade / Certificate',
    durationYears: 1,
    durationLabel: '1 year',
    costPerYear: 9000,
    requirement: 'Need Matric',
    collegeType: 'college',
    emoji: '🛠️',
    keywords: ['repair', 'fridge', 'stove', 'washing machine', 'fix', 'tv'],
  },
];

export function isPlayerInGrade12(sim: SimState): boolean {
  if (sim.schoolDroppedOut) return false;
  if (sim.schoolProgress) {
    return sim.schoolProgress.currentGrade === 12;
  }
  return sim.age === 17 && sim.matricTier === 'NONE';
}

export function hasPlayerFinishedGrade12(sim: SimState): boolean {
  if (sim.schoolProgress && sim.schoolProgress.currentGrade >= 13) return true;
  if (sim.matricTier && sim.matricTier !== 'NONE') return true;
  if (!sim.schoolProgress && sim.age >= 18) return true;
  return false;
}

/**
 * Required API: openApplicationsPopup()
 * Marks the one-time Grade 12 applications popup open.
 */
export function openApplicationsPopup(prev: SimState): SimState {
  const next: SimState = structuredClone(prev);
  next.pendingGrade12AppsOpen = true;
  next.grade12AppsPopupShown = true;
  return next;
}

/**
 * Required API: showQualificationsList()
 * Returns all 100 qualifications in a single unified list.
 */
export function showQualificationsList(): Grade12QualificationItem[] {
  return GRADE12_QUALIFICATIONS_100;
}

export function findGrade12Course(
  courseName: string,
  university?: string
): Grade12QualificationItem | undefined {
  const normName = courseName.trim().toLowerCase();
  const normUni = university?.trim().toLowerCase();
  if (normUni) {
    const exact = GRADE12_QUALIFICATIONS_100.find(
      (c) => c.name.toLowerCase() === normName && c.university.toLowerCase() === normUni
    );
    if (exact) return exact;
  }
  return GRADE12_QUALIFICATIONS_100.find((c) => c.name.toLowerCase() === normName);
}

/**
 * Required API: applyForCourse(courseName, university)
 * Lets a Grade 12 student apply for up to 3 courses. Does NOT start the course yet.
 */
export function applyForCourse(
  prev: SimState,
  courseName: string,
  university: string
): { state: SimState; ok: boolean; msg: string } {
  if (!isPlayerInGrade12(prev)) {
    return {
      state: prev,
      ok: false,
      msg: 'Applications are only submitted during Grade 12. Once you finish Matric, you can enrol directly!',
    };
  }

  const existing = [...(prev.grade12Applications ?? [])];
  if (
    existing.some(
      (a) =>
        a.courseName.toLowerCase() === courseName.trim().toLowerCase() &&
        a.university.toLowerCase() === university.trim().toLowerCase()
    )
  ) {
    return {
      state: prev,
      ok: false,
      msg: `You already applied for ${courseName} at ${university}.`,
    };
  }

  if (existing.length >= MAX_GRADE12_APPLICATIONS) {
    return {
      state: prev,
      ok: false,
      msg: `You already used all ${MAX_GRADE12_APPLICATIONS} Grade 12 applications.`,
    };
  }

  // Prevent Grade 12 students from applying directly to postgraduate (Hons/MSc/PhD) qualifications
  const matchedQual = QUALIFICATIONS_100.find(
    (q) => q.name.toLowerCase() === courseName.trim().toLowerCase()
  );
  if (
    matchedQual &&
    (matchedQual.tier === 'honours' ||
      matchedQual.tier === 'masters' ||
      matchedQual.tier === 'phd')
  ) {
    return {
      state: prev,
      ok: false,
      msg: `You cannot apply directly for ${courseName} from Grade 12. Complete a matching undergraduate degree first.`,
    };
  }

  const course = findGrade12Course(courseName, university);
  const record: Grade12ApplicationRecord = {
    courseName,
    university,
    durationLabel: course?.durationLabel ?? '3 years',
    durationYears: course?.durationYears ?? 3,
    costPerYear: course?.costPerYear ?? 35000,
    category: course?.category ?? 'University Degree',
    collegeType: course?.collegeType ?? 'university',
    status: 'Pending',
  };

  const next: SimState = structuredClone(prev);
  const updatedApps = [...existing, record];
  next.grade12Applications = updatedApps;
  next.appliedCourse = courseName;
  next.appliedUniversity = university;
  next.applicationStatus = 'Pending';

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_g12_apply_${Date.now()}_${updatedApps.length}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: I applied for ${courseName} at ${university} while in Grade 12.`,
    tone: 'milestone',
  });

  return {
    state: next,
    ok: true,
    msg: `Applied (${updatedApps.length}/${MAX_GRADE12_APPLICATIONS}): ${courseName} at ${university} (Pending).`,
  };
}

/**
 * Required API: graduateGrade12()
 * Immediately checks appliedCourse when finishing Grade 12 (NO gap year!).
 * - If applied: opens acceptance popup
 * - If did NOT apply: immediately opens unified qualifications list
 */
export function graduateGrade12(prev: SimState): { state: SimState; hasApplications: boolean } {
  const next: SimState = structuredClone(prev);
  next.pendingGrade12AppsOpen = false;
  next.pendingHighSchoolGrad = false;

  const apps = [...(next.grade12Applications ?? [])];
  const hasApp = Boolean(next.appliedCourse) || apps.length > 0;

  if (hasApp) {
    if (apps.length === 0 && next.appliedCourse && next.appliedUniversity) {
      const course = findGrade12Course(next.appliedCourse, next.appliedUniversity);
      apps.push({
        courseName: next.appliedCourse,
        university: next.appliedUniversity,
        durationLabel: course?.durationLabel ?? '3 years',
        durationYears: course?.durationYears ?? 3,
        costPerYear: course?.costPerYear ?? 35000,
        category: course?.category ?? 'University Degree',
        collegeType: course?.collegeType ?? 'university',
        status: 'Accepted',
      });
    } else {
      for (const app of apps) {
        if (app.status === 'Pending') app.status = 'Accepted';
      }
    }
    next.grade12Applications = apps;
    next.appliedCourse = next.appliedCourse ?? apps[0].courseName;
    next.appliedUniversity = next.appliedUniversity ?? apps[0].university;
    next.applicationStatus = 'Accepted';
    next.pendingGrade12Acceptance = true;
    next.pendingPostMatricCatalog = false;
    return { state: next, hasApplications: true };
  }

  // Did NOT apply in Grade 12 -> immediately unlock and show qualifications list (no gap year!)
  next.applicationStatus = 'None';
  next.pendingGrade12Acceptance = false;
  next.pendingPostMatricCatalog = true;

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_g12_open_quals_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Qualifications are now available! Choose a degree, diploma or trade.`,
    tone: 'milestone',
  });

  return { state: next, hasApplications: false };
}

/**
 * Required API: acceptAppliedCourse()
 * Accepts the Grade 12 offer and immediately begins studying at the chosen university/college.
 */
export function acceptAppliedCourse(
  prev: SimState,
  chosenCourseName?: string,
  chosenUniversity?: string
): { state: SimState; ok: boolean; msg: string } {
  const courseName =
    chosenCourseName ?? prev.appliedCourse ?? prev.grade12Applications?.[0]?.courseName;
  const university =
    chosenUniversity ?? prev.appliedUniversity ?? prev.grade12Applications?.[0]?.university;

  if (!courseName || !university) {
    return { state: prev, ok: false, msg: 'No accepted application found.' };
  }

  const course = findGrade12Course(courseName, university);
  const collegeType: 'university' | 'college' = course?.collegeType ?? 'university';
  const durationYears = course?.durationYears ?? (collegeType === 'university' ? 3 : 2);
  const costPerYear = course?.costPerYear ?? (collegeType === 'university' ? 45000 : 18000);

  const next: SimState = structuredClone(prev);
  next.pendingGrade12Acceptance = false;
  next.pendingPostMatricCatalog = false;
  next.pendingHighSchoolGrad = false;
  next.appliedCourse = courseName;
  next.appliedUniversity = university;
  next.applicationStatus = 'Enrolled';
  next.currentEducation = courseName;

  next.grade12Applications = (next.grade12Applications ?? []).map((a) =>
    a.courseName === courseName && a.university === university
      ? { ...a, status: 'Enrolled' }
      : a
  );

  // Tuition: deduct first year if affordable, otherwise NSFAS covers first year so player is never softlocked
  const paidSelf = next.money >= costPerYear;
  if (paidSelf) {
    next.money -= costPerYear;
  }

  const yearsTotal = Math.max(1, Math.round(durationYears));
  next.isStudying = true;
  next.enrolledSchool = courseName;
  next.enrolledSchoolId = collegeType === 'university' ? 'university' : 'community_college';
  next.enrolledMajor = courseName;
  next.enrolledYear = 1;
  next.enrolledTotalYears = yearsTotal;
  next.yearsRemaining = yearsTotal;
  next.enrolledAnnualCost = costPerYear;

  // Start studying immediately (no gap year!)
  next.collegeState = {
    type: collegeType,
    programName: courseName,
    institution: university,
    clicksDone: 0,
    totalClicks: Math.max(2, yearsTotal * 2),
  };

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_accept_course_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: I started studying ${courseName} at ${university}.${
      paidSelf
        ? ` (Paid ${formatRandLocal(costPerYear)} year 1 tuition)`
        : ' (NSFAS / Bursary covered year 1 tuition)'
    }`,
    tone: 'milestone',
  });

  return {
    state: next,
    ok: true,
    msg: `Welcome to ${university}! You started studying ${courseName}.`,
  };
}

export function declineAppliedCourse(prev: SimState): SimState {
  const next: SimState = structuredClone(prev);
  next.pendingGrade12Acceptance = false;
  next.applicationStatus = 'Declined';
  next.pendingPostMatricCatalog = true;
  next.grade12Applications = (next.grade12Applications ?? []).map((a) =>
    a.status === 'Accepted' ? { ...a, status: 'Declined' } : a
  );
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_decline_offer_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: I declined my Grade 12 offer. Qualifications are now available! Choose a degree, diploma or trade.`,
    tone: 'normal',
  });
  return next;
}

export function enrolFromQualificationsList(
  prev: SimState,
  courseName: string,
  university: string,
  opts?: { durationYears?: number; costPerYear?: number; collegeType?: 'university' | 'college' }
): { state: SimState; ok: boolean; msg: string } {
  if (!hasPlayerFinishedGrade12(prev)) {
    return {
      state: prev,
      ok: false,
      msg: 'Finish Grade 12 first to enrol! While in Grade 12 you can apply for up to 3 courses.',
    };
  }
  if (prev.prison?.inPrison) {
    return {
      state: prev,
      ok: false,
      msg: 'Cannot enrol in qualifications while in prison.',
    };
  }

  // Strict academic progression & discipline matching check
  const completedIds = resolveCompletedQualificationIds(prev);
  const matchedQual = QUALIFICATIONS_100.find(
    (q) => q.name.toLowerCase() === courseName.trim().toLowerCase()
  );
  if (matchedQual) {
    const elig = checkQualificationEligibility(matchedQual, {
      age: prev.age,
      smarts: prev.stats.smarts,
      matricTier: prev.matricTier,
      completedIds,
      hasActiveCourse: Boolean(prev.isStudying),
      inPrison: Boolean(prev.prison?.inPrison),
    });
    if (!elig.eligible) {
      return {
        state: prev,
        ok: false,
        msg: elig.reason
          ? `Cannot enrol in ${courseName}: ${elig.reason}.`
          : `You do not meet the academic prerequisites for ${courseName}.`,
      };
    }
  } else if (
    /\b(hons|honours|masters|msc|mcom|med|meng|mba|llm|phd|doctorate)\b/i.test(courseName)
  ) {
    if (!prev.universityDegree) {
      return {
        state: prev,
        ok: false,
        msg: `${courseName} requires a matching undergraduate degree first.`,
      };
    }
    const compat = areDegreesDisciplineCompatible(prev.universityDegree, courseName);
    if (!compat.compatible) {
      return {
        state: prev,
        ok: false,
        msg: compat.reason || `Your ${prev.universityDegree} does not match ${courseName}.`,
      };
    }
  }

  if (opts) {
    const collegeType = opts.collegeType ?? 'university';
    const durationYears = Math.max(1, opts.durationYears ?? 3);
    const costPerYear = Math.max(0, opts.costPerYear ?? 25000);
    const next: SimState = structuredClone(prev);
    next.pendingGrade12Acceptance = false;
    next.pendingPostMatricCatalog = false;
    next.pendingHighSchoolGrad = false;
    next.appliedCourse = courseName;
    next.appliedUniversity = university;
    next.applicationStatus = 'Enrolled';
    next.currentEducation = courseName;

    const paidByBursary =
      Boolean(next.awardedBursary?.coversTuition) &&
      (next.awardedBursary?.fieldLabel.toLowerCase().includes('all eligible') ||
        (next.awardedBursary?.id === 'ktb' &&
          /it|comp|soft|cyber|data|eng|math|phys|tech/i.test(courseName)) ||
        (next.awardedBursary?.id === 'funza_lushaka' && /bed|teach|edu/i.test(courseName)) ||
        (next.awardedBursary?.id === 'sasol' && /eng|sci|chem|phys|math|acc|fin|data|comp/i.test(courseName)) ||
        (next.awardedBursary?.id === 'samhb' && /mbchb|med|nurs|pharm|dent|health|vet/i.test(courseName)) ||
        (next.awardedBursary?.id === 'allan_gray' && /bcom|bba|acc|fin|econ|market|law|llb|comp|psych|media|sociol|hist|eng/i.test(courseName)));

    const paidSelf = !paidByBursary && next.money >= costPerYear;
    if (paidSelf) {
      next.money -= costPerYear;
    }

    const yearsTotal = Math.max(1, Math.round(durationYears));
    next.isStudying = true;
    next.enrolledSchool = courseName;
    next.enrolledSchoolId = collegeType === 'university' ? 'university' : 'community_college';
    next.enrolledMajor = courseName;
    next.enrolledYear = 1;
    next.enrolledTotalYears = yearsTotal;
    next.yearsRemaining = yearsTotal;
    next.enrolledAnnualCost = costPerYear;
    next.enrolledGrades = 50;
    next.enrolledStress = 20;
    next.universityPaymentMethod = paidByBursary ? 'bursary' : paidSelf ? 'self' : 'nsfas_loan';

    next.collegeState = {
      type: collegeType,
      programName: courseName,
      institution: university,
      clicksDone: 0,
      totalClicks: Math.max(2, yearsTotal * 2),
    };

    const agePrefix = formatAgeLabel(next.age, next.months);
    next.logs.push({
      id: `log_accept_course_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: I started studying ${courseName} at ${university}.${
        paidByBursary && next.awardedBursary
          ? ` (Funded by ${next.awardedBursary.shortCode} bursary)`
          : paidSelf
          ? ` (Paid ${formatRandLocal(costPerYear)} year 1 tuition)`
          : ' (NSFAS / Bursary covered year 1 tuition)'
      }`,
      tone: 'milestone',
    });

    return {
      state: next,
      ok: true,
      msg: `Welcome to ${university}! You started studying ${courseName}.`,
    };
  }
  return acceptAppliedCourse(prev, courseName, university);
}

// ============================================================================
// UNIVERSITY JOBS TAB — JOBS UNLOCKED BY QUALIFICATIONS
// ============================================================================
export interface QualifiedJobDef {
  id: string;
  title: string;
  salaryPerYear: number;
  requiredLabel: string;
  emoji: string;
  qualIds?: string[];
  /** Keywords matched against universityDegree / completedCourses / currentEducation */
  nameKeywords: string[];
  /** Optional minimum completed tier */
  requiredTier?: 'honours' | 'masters' | 'phd';
}

export const QUALIFIED_JOBS_CATALOG: QualifiedJobDef[] = [
  {
    id: 'job_psychologist',
    title: 'Psychologist',
    salaryPerYear: 540000,
    requiredLabel: 'BA Psychology',
    emoji: '🧠',
    qualIds: ['bach_ba_psychology', 'hons_psychology', 'msc_education_psych'],
    nameKeywords: ['psychology'],
  },
  {
    id: 'job_counsellor',
    title: 'Counsellor',
    salaryPerYear: 320000,
    requiredLabel: 'BA Psychology',
    emoji: '💬',
    qualIds: ['bach_ba_psychology', 'hons_psychology'],
    nameKeywords: ['psychology', 'social work'],
  },
  {
    id: 'job_hr_manager',
    title: 'HR Manager',
    salaryPerYear: 480000,
    requiredLabel: 'BA Psychology',
    emoji: '🤝',
    qualIds: ['bach_ba_psychology', 'dip_business_mgmt', 'bsc_bba'],
    nameKeywords: ['psychology', 'human resources', 'business administration'],
  },
  {
    id: 'job_accountant',
    title: 'Accountant',
    salaryPerYear: 520000,
    requiredLabel: 'BCom Accounting',
    emoji: '📊',
    qualIds: ['bsc_bcom_accounting', 'dip_accounting', 'hons_accounting_cta'],
    nameKeywords: ['accounting', 'business'],
  },
  {
    id: 'job_auditor',
    title: 'Auditor',
    salaryPerYear: 610000,
    requiredLabel: 'BCom Accounting',
    emoji: '🔍',
    qualIds: ['bsc_bcom_accounting', 'hons_accounting_cta'],
    nameKeywords: ['accounting'],
  },
  {
    id: 'job_investment_analyst',
    title: 'Investment Analyst',
    salaryPerYear: 680000,
    requiredLabel: 'BCom Finance',
    emoji: '💰',
    qualIds: ['bsc_bcom_finance', 'bsc_bcom_economics'],
    nameKeywords: ['finance', 'investment', 'economics'],
  },
  {
    id: 'job_software_dev',
    title: 'Software Developer',
    salaryPerYear: 640000,
    requiredLabel: 'BSc Computer Science',
    emoji: '💻',
    qualIds: ['bsc_comp_sci', 'dip_software_dev', 'bsc_bit_cyber'],
    nameKeywords: ['computer science', 'software', 'bsc it', 'information systems'],
  },
  {
    id: 'job_it_manager',
    title: 'IT Manager',
    salaryPerYear: 780000,
    requiredLabel: 'BSc Computer Science',
    emoji: '🖥️',
    qualIds: ['bsc_comp_sci', 'bsc_bit_cyber', 'bsc_data_science'],
    nameKeywords: ['computer science', 'bsc it', 'information systems', 'data science'],
  },
  {
    id: 'job_data_scientist',
    title: 'Data Scientist',
    salaryPerYear: 750000,
    requiredLabel: 'BSc Data Science',
    emoji: '📈',
    qualIds: ['bsc_data_science', 'bsc_comp_sci'],
    nameKeywords: ['data science', 'actuarial'],
  },
  {
    id: 'job_doctor',
    title: 'Doctor',
    salaryPerYear: 920000,
    requiredLabel: 'MBChB Medicine',
    emoji: '🩺',
    qualIds: ['bach_mbchb_medicine'],
    nameKeywords: ['mbchb', 'medicine'],
  },
  {
    id: 'job_surgeon',
    title: 'Surgeon',
    salaryPerYear: 1350000,
    requiredLabel: 'MBChB Medicine',
    emoji: '🏥',
    qualIds: ['bach_mbchb_medicine'],
    nameKeywords: ['mbchb', 'medicine'],
  },
  {
    id: 'job_pharmacist',
    title: 'Pharmacist',
    salaryPerYear: 580000,
    requiredLabel: 'BPharm Pharmacy',
    emoji: '💊',
    qualIds: ['bach_bpharm'],
    nameKeywords: ['pharmacy', 'bpharm'],
  },
  {
    id: 'job_registered_nurse',
    title: 'Registered Nurse',
    salaryPerYear: 390000,
    requiredLabel: 'BNurs Nursing',
    emoji: '👩‍⚕️',
    qualIds: ['bach_bnurs', 'dip_nursing_science'],
    nameKeywords: ['nursing', 'bnurs'],
  },
  {
    id: 'job_lawyer',
    title: 'Lawyer',
    salaryPerYear: 720000,
    requiredLabel: 'LLB Law',
    emoji: '⚖️',
    qualIds: ['bach_llb_law'],
    nameKeywords: ['llb', 'law'],
  },
  {
    id: 'job_advocate',
    title: 'Advocate',
    salaryPerYear: 960000,
    requiredLabel: 'LLB Law',
    emoji: '🏛️',
    qualIds: ['bach_llb_law'],
    nameKeywords: ['llb', 'law'],
  },
  {
    id: 'job_teacher',
    title: 'Teacher',
    salaryPerYear: 340000,
    requiredLabel: 'BEd Teaching',
    emoji: '📚',
    qualIds: ['bach_bed_education', 'dip_grade_r_edu'],
    nameKeywords: ['education', 'bed', 'teaching'],
  },
  {
    id: 'job_civil_eng',
    title: 'Civil Engineer',
    salaryPerYear: 660000,
    requiredLabel: 'BEng Civil',
    emoji: '🏗️',
    qualIds: ['beng_civil', 'dip_civil_eng'],
    nameKeywords: ['civil'],
  },
  {
    id: 'job_electrical_eng',
    title: 'Electrical Engineer',
    salaryPerYear: 690000,
    requiredLabel: 'BEng Electrical',
    emoji: '⚡',
    qualIds: ['beng_electrical', 'dip_electrical_eng'],
    nameKeywords: ['electrical'],
  },
  {
    id: 'job_mechanical_eng',
    title: 'Mechanical Engineer',
    salaryPerYear: 680000,
    requiredLabel: 'BEng Mechanical',
    emoji: '⚙️',
    qualIds: ['beng_mechanical', 'dip_mechanical_mining'],
    nameKeywords: ['mechanical'],
  },
  {
    id: 'job_forensic_detective',
    title: 'Forensic Investigator',
    salaryPerYear: 440000,
    requiredLabel: 'Bachelor of Policing',
    emoji: '🕵️',
    qualIds: ['bach_policing_forensics', 'dip_policing'],
    nameKeywords: ['policing', 'forensic'],
  },
  {
    id: 'job_vet',
    title: 'Veterinarian',
    salaryPerYear: 620000,
    requiredLabel: 'BSc Agriculture & Veterinary',
    emoji: '🐾',
    qualIds: ['bach_agric_vet'],
    nameKeywords: ['veterinary', 'agriculture'],
  },
  {
    id: 'job_hotel_mgr',
    title: 'Hotel Manager',
    salaryPerYear: 380000,
    requiredLabel: 'Diploma in Hospitality',
    emoji: '🏨',
    qualIds: ['dip_hospitality_hotel', 'bach_sport_tourism'],
    nameKeywords: ['hospitality', 'tourism'],
  },
  {
    id: 'job_paramedic',
    title: 'Paramedic',
    salaryPerYear: 310000,
    requiredLabel: 'Diploma in Emergency Care',
    emoji: '🚑',
    qualIds: ['dip_emergency_care'],
    nameKeywords: ['emergency medical', 'paramedic'],
  },
  {
    id: 'job_bookkeeper',
    title: 'Bookkeeper',
    salaryPerYear: 240000,
    requiredLabel: 'HC Bookkeeping & Payroll',
    emoji: '🧾',
    qualIds: ['hc_accounting_bookkeeping', 'dip_accounting', 'bsc_bcom_accounting'],
    nameKeywords: ['bookkeeping', 'accounting'],
  },
  {
    id: 'job_it_support',
    title: 'IT Support Technician',
    salaryPerYear: 220000,
    requiredLabel: 'HC IT Support',
    emoji: '🛠️',
    qualIds: ['hc_it_support', 'dip_software_dev', 'bsc_comp_sci'],
    nameKeywords: ['it support', 'networking', 'computer science'],
  },
  {
    id: 'job_uni_lecturer',
    title: 'University Lecturer',
    salaryPerYear: 780000,
    requiredLabel: 'MSc / MA Masters',
    emoji: '🎓',
    requiredTier: 'masters',
    nameKeywords: ['master', 'msc', 'mcom', 'llm', 'meng', 'mmed', 'med'],
  },
  {
    id: 'job_professor',
    title: 'Senior Professor',
    salaryPerYear: 1150000,
    requiredLabel: 'PhD Doctorate',
    emoji: '🎖️',
    requiredTier: 'phd',
    nameKeywords: ['phd', 'doctorate', 'lld'],
  },
];

export function hasRequiredQualificationForJob(
  sim: SimState,
  job: QualifiedJobDef
): boolean {
  const completedIds = new Set(sim.completedQualifications ?? []);
  const completedCourses = new Set(sim.completedCourses ?? []);

  if (job.requiredTier === 'phd') {
    return Array.from(completedIds).some((id) => id.startsWith('phd_'));
  }
  if (job.requiredTier === 'masters') {
    return Array.from(completedIds).some(
      (id) => id.startsWith('msc_') || id.startsWith('phd_')
    );
  }
  if (job.requiredTier === 'honours') {
    return Array.from(completedIds).some(
      (id) => id.startsWith('hons_') || id.startsWith('msc_') || id.startsWith('phd_')
    );
  }

  if (job.qualIds?.some((id) => completedIds.has(id))) {
    return true;
  }

  // Match earned universityDegree / legacy course names cleanly
  const earnedStrings = [
    sim.universityDegree ?? '',
    sim.collegeDiploma ?? '',
    ...Array.from(completedCourses),
  ]
    .filter(Boolean)
    .map((s) => s.toLowerCase());

  if (earnedStrings.length === 0) return false;
  return job.nameKeywords.some((kw) =>
    earnedStrings.some((earned) => earned.includes(kw.toLowerCase()))
  );
}

export function applyForQualifiedJob(
  prev: SimState,
  job: QualifiedJobDef
): { state: SimState; ok: boolean; msg: string } {
  if (!hasRequiredQualificationForJob(prev, job)) {
    return {
      state: prev,
      ok: false,
      msg: `Need ${job.requiredLabel} to apply for ${job.title}.`,
    };
  }
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_qual_job_${Date.now()}_${job.id}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: I applied for ${job.title} job.`,
    tone: 'good',
  });
  return {
    state: next,
    ok: true,
    msg: `I applied for ${job.title} job.`,
  };
}

