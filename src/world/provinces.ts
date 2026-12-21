import { LocationEntry, ProvinceDef, ProvinceSimState, WorldProvinceId } from './types';

export const WORLD_PROVINCE_DEFS: Record<WorldProvinceId, ProvinceDef> = {
  gauteng: {
    id: 'gauteng',
    name: 'Gauteng',
    capital: 'Johannesburg',
    basePopulationMillions: 16.1,
    baseCostOfLiving: 1.12,
    baseHousingMultiplier: 1.16,
    baseEmploymentDemand: 78,
    educationAccess: 82,
    healthcareAccess: 79,
    infrastructureScore: 72,
    transportScore: 76,
    urbanRuralMix: 96,
    dominantIndustries: ['banking_finance', 'technology', 'retail', 'manufacturing', 'logistics', 'professional_services'],
    vibe: 'Commercial powerhouse linking Johannesburg, Sandton, Soweto & Tshwane.',
  },
  western_cape: {
    id: 'western_cape',
    name: 'Western Cape',
    capital: 'Cape Town',
    basePopulationMillions: 7.4,
    baseCostOfLiving: 1.24,
    baseHousingMultiplier: 1.32,
    baseEmploymentDemand: 74,
    educationAccess: 84,
    healthcareAccess: 83,
    infrastructureScore: 78,
    transportScore: 74,
    urbanRuralMix: 90,
    dominantIndustries: ['technology', 'tourism', 'agriculture', 'retail', 'entertainment', 'banking_finance'],
    vibe: 'Coastal design & software corridor, winelands agriculture & booming tourism.',
  },
  kwazulu_natal: {
    id: 'kwazulu_natal',
    name: 'KwaZulu-Natal',
    capital: 'Pietermaritzburg',
    basePopulationMillions: 12.1,
    baseCostOfLiving: 0.96,
    baseHousingMultiplier: 0.98,
    baseEmploymentDemand: 65,
    educationAccess: 71,
    healthcareAccess: 70,
    infrastructureScore: 63,
    transportScore: 67,
    urbanRuralMix: 62,
    dominantIndustries: ['logistics', 'tourism', 'manufacturing', 'agriculture', 'retail'],
    vibe: 'Subtropical Indian Ocean trade corridor centered on Durban Port & Midlands valleys.',
  },
  eastern_cape: {
    id: 'eastern_cape',
    name: 'Eastern Cape',
    capital: 'Bhisho',
    basePopulationMillions: 7.1,
    baseCostOfLiving: 0.85,
    baseHousingMultiplier: 0.84,
    baseEmploymentDemand: 52,
    educationAccess: 66,
    healthcareAccess: 62,
    infrastructureScore: 54,
    transportScore: 56,
    urbanRuralMix: 49,
    dominantIndustries: ['manufacturing', 'agriculture', 'education', 'public_administration', 'tourism'],
    vibe: 'Auto manufacturing belts in Gqeberha/East London alongside historic university towns.',
  },
  free_state: {
    id: 'free_state',
    name: 'Free State',
    capital: 'Bloemfontein',
    basePopulationMillions: 3.0,
    baseCostOfLiving: 0.84,
    baseHousingMultiplier: 0.82,
    baseEmploymentDemand: 55,
    educationAccess: 69,
    healthcareAccess: 65,
    infrastructureScore: 58,
    transportScore: 60,
    urbanRuralMix: 76,
    dominantIndustries: ['agriculture', 'mining', 'public_administration', 'education', 'healthcare'],
    vibe: 'Central judicial heartland, golden grain fields & tight-knit regional towns.',
  },
  limpopo: {
    id: 'limpopo',
    name: 'Limpopo',
    capital: 'Polokwane',
    basePopulationMillions: 6.4,
    baseCostOfLiving: 0.80,
    baseHousingMultiplier: 0.78,
    baseEmploymentDemand: 54,
    educationAccess: 65,
    healthcareAccess: 61,
    infrastructureScore: 55,
    transportScore: 57,
    urbanRuralMix: 34,
    dominantIndustries: ['mining', 'agriculture', 'tourism', 'retail', 'public_administration'],
    vibe: 'Citrus, macadamia & platinum belt stretching to Kruger and northern borders.',
  },
  mpumalanga: {
    id: 'mpumalanga',
    name: 'Mpumalanga',
    capital: 'Mbombela',
    basePopulationMillions: 5.0,
    baseCostOfLiving: 0.88,
    baseHousingMultiplier: 0.87,
    baseEmploymentDemand: 61,
    educationAccess: 67,
    healthcareAccess: 64,
    infrastructureScore: 60,
    transportScore: 62,
    urbanRuralMix: 52,
    dominantIndustries: ['energy', 'mining', 'agriculture', 'tourism', 'logistics'],
    vibe: 'Energy & industrial corridor paired with misty escarpment estates & Kruger hospitality.',
  },
  north_west: {
    id: 'north_west',
    name: 'North West',
    capital: 'Mahikeng',
    basePopulationMillions: 4.2,
    baseCostOfLiving: 0.86,
    baseHousingMultiplier: 0.83,
    baseEmploymentDemand: 56,
    educationAccess: 66,
    healthcareAccess: 62,
    infrastructureScore: 55,
    transportScore: 58,
    urbanRuralMix: 48,
    dominantIndustries: ['mining', 'agriculture', 'tourism', 'retail', 'public_administration'],
    vibe: 'Platinum mining centres, university life in Potchefstroom & bushveld game routes.',
  },
  northern_cape: {
    id: 'northern_cape',
    name: 'Northern Cape',
    capital: 'Kimberley',
    basePopulationMillions: 1.4,
    baseCostOfLiving: 0.82,
    baseHousingMultiplier: 0.79,
    baseEmploymentDemand: 53,
    educationAccess: 63,
    healthcareAccess: 60,
    infrastructureScore: 59,
    transportScore: 54,
    urbanRuralMix: 74,
    dominantIndustries: ['mining', 'energy', 'agriculture', 'telecommunications'],
    vibe: 'Vast solar renewable parks, diamond heritage & Orange River farming valleys.',
  },
};

export const PROVINCE_LOCATIONS: LocationEntry[] = [
  // Gauteng
  { id: 'jhb', name: 'Johannesburg CBD & Braamfontein', provinceId: 'gauteng', settlementType: 'City', costMultiplier: 1.12, jobMultiplier: 1.18, infraBonus: 4, vibe: 'Dense urban commerce & creative energy.' },
  { id: 'sandton', name: 'Sandton & Rosebank', provinceId: 'gauteng', settlementType: 'City', costMultiplier: 1.32, jobMultiplier: 1.24, infraBonus: 8, vibe: 'Corporate headquarters, luxury towers & fintech hubs.' },
  { id: 'pta', name: 'Pretoria & Hatfield', provinceId: 'gauteng', settlementType: 'City', costMultiplier: 1.06, jobMultiplier: 1.10, infraBonus: 5, vibe: 'Jacaranda avenues, universities & civic ministries.' },
  { id: 'soweto', name: 'Soweto (Orlando West)', provinceId: 'gauteng', settlementType: 'City', costMultiplier: 0.92, jobMultiplier: 1.02, infraBonus: 1, vibe: 'Historic avenues, Vilakazi vibes & vibrant local businesses.' },
  { id: 'cullinan', name: 'Cullinan', provinceId: 'gauteng', settlementType: 'Town', costMultiplier: 0.88, jobMultiplier: 0.94, infraBonus: -1, vibe: 'Quiet diamond-heritage town east of Pretoria.' },
  // Western Cape
  { id: 'cpt', name: 'Cape Town Metro', provinceId: 'western_cape', settlementType: 'City', costMultiplier: 1.28, jobMultiplier: 1.15, infraBonus: 8, vibe: 'Atlantic coastline, studios & international startups.' },
  { id: 'khayelitsha', name: 'Khayelitsha', provinceId: 'western_cape', settlementType: 'City', costMultiplier: 0.95, jobMultiplier: 0.96, infraBonus: 0, vibe: 'Resilient community markets, creatives & coastal commuters.' },
  { id: 'stellenbosch', name: 'Stellenbosch', provinceId: 'western_cape', settlementType: 'Town', costMultiplier: 1.18, jobMultiplier: 1.08, infraBonus: 6, vibe: 'Historic oak campus, winelands & innovation parks.' },
  { id: 'karoo_wc', name: 'Beaufort West', provinceId: 'western_cape', settlementType: 'Rural', costMultiplier: 0.78, jobMultiplier: 0.85, infraBonus: -4, vibe: 'Wide Karoo plains under clear desert stars.' },
  // KwaZulu-Natal
  { id: 'durban', name: 'Durban & Umhlanga', provinceId: 'kwazulu_natal', settlementType: 'City', costMultiplier: 1.02, jobMultiplier: 1.06, infraBonus: 3, vibe: 'Warm oceanfront, busy harbour & commercial towers.' },
  { id: 'pmb', name: 'Pietermaritzburg', provinceId: 'kwazulu_natal', settlementType: 'City', costMultiplier: 0.90, jobMultiplier: 0.96, infraBonus: 0, vibe: 'Provincial capital surrounded by lush hills.' },
  { id: 'bergville', name: 'Drakensberg Foothills', provinceId: 'kwazulu_natal', settlementType: 'Rural', costMultiplier: 0.79, jobMultiplier: 0.84, infraBonus: -3, vibe: 'Mountain eco-lodges & family smallholdings.' },
  // Eastern Cape
  { id: 'gqeberha', name: 'Gqeberha (Port Elizabeth)', provinceId: 'eastern_cape', settlementType: 'City', costMultiplier: 0.89, jobMultiplier: 0.95, infraBonus: 1, vibe: 'Friendly Bay coastlines & automotive assembly lines.' },
  { id: 'makhanda', name: 'Makhanda', provinceId: 'eastern_cape', settlementType: 'Town', costMultiplier: 0.82, jobMultiplier: 0.88, infraBonus: -1, vibe: 'Festival town, university life & sandstone streets.' },
  { id: 'wild_coast', name: 'Coffee Bay / Wild Coast', provinceId: 'eastern_cape', settlementType: 'Rural', costMultiplier: 0.72, jobMultiplier: 0.78, infraBonus: -6, vibe: 'Dramatic ocean cliffs & traditional rural homesteads.' },
  // Free State
  { id: 'bloem', name: 'Bloemfontein', provinceId: 'free_state', settlementType: 'City', costMultiplier: 0.86, jobMultiplier: 0.94, infraBonus: 2, vibe: 'City of Roses, high courts & central university.' },
  { id: 'bethlehem_fs', name: 'Bethlehem & Clarens', provinceId: 'free_state', settlementType: 'Town', costMultiplier: 0.80, jobMultiplier: 0.86, infraBonus: -1, vibe: 'Sandstone mountain villages & weekend art galleries.' },
  // Limpopo
  { id: 'polokwane', name: 'Polokwane', provinceId: 'limpopo', settlementType: 'City', costMultiplier: 0.84, jobMultiplier: 0.93, infraBonus: 1, vibe: 'Northern commercial gateway & bright winter sun.' },
  { id: 'tzaneen', name: 'Tzaneen & Lowveld', provinceId: 'limpopo', settlementType: 'Rural', costMultiplier: 0.74, jobMultiplier: 0.85, infraBonus: -4, vibe: 'Avocado orchards, misty forests & citrus estates.' },
  // Mpumalanga
  { id: 'mbombela', name: 'Mbombela (Nelspruit)', provinceId: 'mpumalanga', settlementType: 'City', costMultiplier: 0.90, jobMultiplier: 0.98, infraBonus: 2, vibe: 'Tropical capital bordering nature reserves.' },
  { id: 'emalahleni', name: 'eMalahleni', provinceId: 'mpumalanga', settlementType: 'Town', costMultiplier: 0.87, jobMultiplier: 0.97, infraBonus: -2, vibe: 'Heavy energy & industrial hub along the N4.' },
  // North West
  { id: 'potch', name: 'Potchefstroom', provinceId: 'north_west', settlementType: 'Town', costMultiplier: 0.87, jobMultiplier: 0.94, infraBonus: 2, vibe: 'Leafy university town & sports science campus.' },
  { id: 'rustenburg', name: 'Rustenburg', provinceId: 'north_west', settlementType: 'City', costMultiplier: 0.89, jobMultiplier: 0.98, infraBonus: 0, vibe: 'Magaliesberg slopes & major mining hubs.' },
  // Northern Cape
  { id: 'kimberley', name: 'Kimberley', provinceId: 'northern_cape', settlementType: 'City', costMultiplier: 0.83, jobMultiplier: 0.91, infraBonus: 1, vibe: 'Historic Big Hole & university precinct.' },
  { id: 'upington', name: 'Upington & Green Kalahari', provinceId: 'northern_cape', settlementType: 'Rural', costMultiplier: 0.76, jobMultiplier: 0.86, infraBonus: -2, vibe: 'Solar arrays along the wide Orange River.' },
];

export function createInitialProvinces(): Record<WorldProvinceId, ProvinceSimState> {
  const result = {} as Record<WorldProvinceId, ProvinceSimState>;
  (Object.keys(WORLD_PROVINCE_DEFS) as WorldProvinceId[]).forEach((id) => {
    const def = WORLD_PROVINCE_DEFS[id];
    result[id] = {
      id: def.id,
      name: def.name,
      populationMillions: def.basePopulationMillions,
      costOfLiving: def.baseCostOfLiving,
      housingCostMultiplier: def.baseHousingMultiplier,
      employmentDemand: def.baseEmploymentDemand,
      educationAccess: def.educationAccess,
      healthcareAccess: def.healthcareAccess,
      infrastructureScore: def.infrastructureScore,
      transportScore: def.transportScore,
      regionalGrowthRate: 1.8,
      droughtLevel: id === 'northern_cape' || id === 'eastern_cape' ? 28 : 14,
      floodRiskLevel: id === 'kwazulu_natal' ? 30 : 12,
      localDisruptionLabel: null,
    };
  });
  return result;
}

export function getLocationsForProvince(provinceId: WorldProvinceId): LocationEntry[] {
  return PROVINCE_LOCATIONS.filter((l) => l.provinceId === provinceId);
}

export function getLocationById(locationId: string): LocationEntry {
  return PROVINCE_LOCATIONS.find((l) => l.id === locationId) ?? PROVINCE_LOCATIONS[2];
}

export function inferProvinceFromCityName(cityName?: string): WorldProvinceId {
  const text = (cityName ?? '').toLowerCase();
  if (text.includes('cape town') || text.includes('stellenbosch') || text.includes('khayelitsha')) return 'western_cape';
  if (text.includes('durban') || text.includes('umhlanga') || text.includes('pietermaritzburg')) return 'kwazulu_natal';
  if (text.includes('gqeberha') || text.includes('east london') || text.includes('makhanda')) return 'eastern_cape';
  if (text.includes('bloemfontein')) return 'free_state';
  if (text.includes('polokwane') || text.includes('tzaneen')) return 'limpopo';
  if (text.includes('mbombela') || text.includes('nelspruit') || text.includes('emalahleni')) return 'mpumalanga';
  if (text.includes('rustenburg') || text.includes('potch') || text.includes('mahikeng')) return 'north_west';
  if (text.includes('kimberley') || text.includes('upington')) return 'northern_cape';
  return 'gauteng';
}
