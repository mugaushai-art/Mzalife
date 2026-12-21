import { IndustryDef, IndustryId, IndustryState } from './types';

export const WORLD_INDUSTRY_DEFS: Record<IndustryId, IndustryDef> = {
  agriculture: {
    id: 'agriculture',
    name: 'Agriculture & Agri-Business',
    emoji: '🌾',
    baseGrowthRate: 2.2,
    baseEmploymentDemand: 64,
    baseSalaryModifier: 0.92,
    baseBusinessOpportunity: 68,
    economicSensitivity: 0.65,
    techAdoption: 52,
    strongProvinces: ['western_cape', 'free_state', 'limpopo', 'mpumalanga', 'kwazulu_natal'],
    description: 'Grain, fruit exports, livestock & commercial estates.',
  },
  mining: {
    id: 'mining',
    name: 'Mining & Minerals',
    emoji: '⛏️',
    baseGrowthRate: 1.6,
    baseEmploymentDemand: 58,
    baseSalaryModifier: 1.14,
    baseBusinessOpportunity: 52,
    economicSensitivity: 1.15,
    techAdoption: 64,
    strongProvinces: ['north_west', 'limpopo', 'mpumalanga', 'northern_cape', 'free_state'],
    description: 'Platinum, gold, coal & mineral beneficiation.',
  },
  manufacturing: {
    id: 'manufacturing',
    name: 'Manufacturing & Auto',
    emoji: '🏭',
    baseGrowthRate: 1.9,
    baseEmploymentDemand: 61,
    baseSalaryModifier: 1.04,
    baseBusinessOpportunity: 62,
    economicSensitivity: 1.2,
    techAdoption: 68,
    strongProvinces: ['gauteng', 'eastern_cape', 'kwazulu_natal'],
    description: 'Vehicles, steel fabrication, food processing & packaging.',
  },
  construction: {
    id: 'construction',
    name: 'Construction & Civil Works',
    emoji: '🏗️',
    baseGrowthRate: 2.1,
    baseEmploymentDemand: 62,
    baseSalaryModifier: 1.02,
    baseBusinessOpportunity: 70,
    economicSensitivity: 1.35,
    techAdoption: 54,
    strongProvinces: ['gauteng', 'western_cape', 'kwazulu_natal'],
    description: 'Housing estates, roads, bridges & municipal upgrades.',
  },
  technology: {
    id: 'technology',
    name: 'Technology & Fintech',
    emoji: '💻',
    baseGrowthRate: 4.8,
    baseEmploymentDemand: 82,
    baseSalaryModifier: 1.28,
    baseBusinessOpportunity: 84,
    economicSensitivity: 0.85,
    techAdoption: 94,
    strongProvinces: ['gauteng', 'western_cape'],
    description: 'Cloud engineering, payments, AI systems & digital studios.',
  },
  banking_finance: {
    id: 'banking_finance',
    name: 'Banking & Financial Services',
    emoji: '🏦',
    baseGrowthRate: 3.1,
    baseEmploymentDemand: 74,
    baseSalaryModifier: 1.24,
    baseBusinessOpportunity: 71,
    economicSensitivity: 1.1,
    techAdoption: 86,
    strongProvinces: ['gauteng', 'western_cape'],
    description: 'Retail banking, Sandton capital markets, insurance & auditing.',
  },
  retail: {
    id: 'retail',
    name: 'Retail & Consumer Trade',
    emoji: '🛍️',
    baseGrowthRate: 2.3,
    baseEmploymentDemand: 71,
    baseSalaryModifier: 0.94,
    baseBusinessOpportunity: 78,
    economicSensitivity: 1.25,
    techAdoption: 69,
    strongProvinces: ['gauteng', 'kwazulu_natal', 'western_cape', 'limpopo'],
    description: 'Supermarkets, malls, e-commerce delivery & spaza trade.',
  },
  healthcare: {
    id: 'healthcare',
    name: 'Healthcare & Medical',
    emoji: '🩺',
    baseGrowthRate: 3.0,
    baseEmploymentDemand: 84,
    baseSalaryModifier: 1.18,
    baseBusinessOpportunity: 66,
    economicSensitivity: 0.4,
    techAdoption: 73,
    strongProvinces: ['gauteng', 'western_cape', 'kwazulu_natal', 'free_state'],
    description: 'Public academic hospitals, private clinics & pharmacies.',
  },
  education: {
    id: 'education',
    name: 'Education & Research',
    emoji: '🎓',
    baseGrowthRate: 2.4,
    baseEmploymentDemand: 76,
    baseSalaryModifier: 1.0,
    baseBusinessOpportunity: 58,
    economicSensitivity: 0.35,
    techAdoption: 65,
    strongProvinces: ['gauteng', 'western_cape', 'eastern_cape', 'free_state'],
    description: 'Schools, TVET campuses, universities & EdTech tutoring.',
  },
  tourism: {
    id: 'tourism',
    name: 'Tourism & Hospitality',
    emoji: '🦁',
    baseGrowthRate: 3.6,
    baseEmploymentDemand: 69,
    baseSalaryModifier: 0.96,
    baseBusinessOpportunity: 79,
    economicSensitivity: 1.4,
    techAdoption: 62,
    strongProvinces: ['western_cape', 'kwazulu_natal', 'mpumalanga', 'limpopo', 'north_west'],
    description: 'Safari lodges, hotels, beaches, dining & heritage tours.',
  },
  logistics: {
    id: 'logistics',
    name: 'Logistics & Transport',
    emoji: '🚛',
    baseGrowthRate: 2.5,
    baseEmploymentDemand: 68,
    baseSalaryModifier: 1.03,
    baseBusinessOpportunity: 74,
    economicSensitivity: 1.15,
    techAdoption: 66,
    strongProvinces: ['kwazulu_natal', 'gauteng', 'mpumalanga', 'eastern_cape'],
    description: 'Ports, N3 freight corridors, rail fleets & passenger transit.',
  },
  telecommunications: {
    id: 'telecommunications',
    name: 'Telecommunications',
    emoji: '📡',
    baseGrowthRate: 3.5,
    baseEmploymentDemand: 72,
    baseSalaryModifier: 1.16,
    baseBusinessOpportunity: 65,
    economicSensitivity: 0.6,
    techAdoption: 91,
    strongProvinces: ['gauteng', 'western_cape', 'northern_cape'],
    description: 'Fibre networks, 5G towers, data centres & mobile connectivity.',
  },
  energy: {
    id: 'energy',
    name: 'Energy & Renewables',
    emoji: '⚡',
    baseGrowthRate: 3.9,
    baseEmploymentDemand: 73,
    baseSalaryModifier: 1.17,
    baseBusinessOpportunity: 82,
    economicSensitivity: 0.85,
    techAdoption: 80,
    strongProvinces: ['mpumalanga', 'northern_cape', 'gauteng', 'eastern_cape'],
    description: 'Grid operations, rooftop solar, battery storage & wind farms.',
  },
  entertainment: {
    id: 'entertainment',
    name: 'Entertainment & Media',
    emoji: '🎬',
    baseGrowthRate: 3.4,
    baseEmploymentDemand: 60,
    baseSalaryModifier: 1.08,
    baseBusinessOpportunity: 77,
    economicSensitivity: 1.25,
    techAdoption: 84,
    strongProvinces: ['gauteng', 'western_cape', 'kwazulu_natal'],
    description: 'Amapiano music, soapies, film sets, streaming & sports media.',
  },
  professional_services: {
    id: 'professional_services',
    name: 'Legal & Professional Services',
    emoji: '⚖️',
    baseGrowthRate: 2.8,
    baseEmploymentDemand: 70,
    baseSalaryModifier: 1.22,
    baseBusinessOpportunity: 69,
    economicSensitivity: 0.9,
    techAdoption: 77,
    strongProvinces: ['gauteng', 'western_cape', 'kwazulu_natal'],
    description: 'Law firms, architecture, engineering & corporate consulting.',
  },
  public_administration: {
    id: 'public_administration',
    name: 'Public Administration & Civic',
    emoji: '🏛️',
    baseGrowthRate: 1.7,
    baseEmploymentDemand: 67,
    baseSalaryModifier: 1.01,
    baseBusinessOpportunity: 42,
    economicSensitivity: 0.3,
    techAdoption: 55,
    strongProvinces: ['gauteng', 'eastern_cape', 'free_state', 'limpopo', 'north_west'],
    description: 'Municipal governance, national ministries, justice & public safety.',
  },
};

export function createInitialIndustries(): Record<IndustryId, IndustryState> {
  const result = {} as Record<IndustryId, IndustryState>;
  (Object.keys(WORLD_INDUSTRY_DEFS) as IndustryId[]).forEach((id) => {
    const def = WORLD_INDUSTRY_DEFS[id];
    result[id] = {
      id: def.id,
      name: def.name,
      growthRate: def.baseGrowthRate,
      employmentDemand: def.baseEmploymentDemand,
      salaryModifier: def.baseSalaryModifier,
      businessOpportunity: def.baseBusinessOpportunity,
      techAdoption: def.techAdoption,
      cycleImpactLabel: 'Balanced',
    };
  });
  return result;
}

export function mapJobSectorToIndustry(sector?: string): IndustryId {
  switch (sector) {
    case 'Agriculture':
      return 'agriculture';
    case 'Technology':
      return 'technology';
    case 'Banking & Finance':
    case 'Business':
      return 'banking_finance';
    case 'Retail':
      return 'retail';
    case 'Healthcare':
      return 'healthcare';
    case 'Education':
      return 'education';
    case 'Hospitality':
      return 'tourism';
    case 'Transport':
      return 'logistics';
    case 'Entertainment':
    case 'Music':
    case 'Sport':
      return 'entertainment';
    case 'Trades':
      return 'construction';
    case 'Public Service':
    case 'Politics':
    case 'Community':
      return 'public_administration';
    default:
      return 'retail';
  }
}
