export type GameScreen = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER' | 'GRAVEYARD' | 'ACHIEVEMENTS' | 'HOW_TO_PLAY';

export type WorkspaceTab = 'JOURNAL' | 'CAREER' | 'RELATIONSHIPS' | 'ASSETS' | 'ACTIVITIES';

export type Gender = 'Female' | 'Male';

export type LifeStage = 'Infant' | 'Child' | 'Teen' | 'Young Adult' | 'Adult' | 'Senior';

export type ProvinceId =
  | 'gauteng'
  | 'western_cape'
  | 'kwazulu_natal'
  | 'eastern_cape'
  | 'free_state'
  | 'limpopo'
  | 'mpumalanga'
  | 'north_west'
  | 'northern_cape';

export interface ProvinceInfo {
  id: ProvinceId;
  name: string;
  capital: string;
  cities: string[];
  hospitals: string[];
  highSchools: string[];
  universities: string[];
  costOfLivingMultiplier: number;
  vibe: string;
}

export interface CharacterAppearance {
  skinTone: string;
  hairColor: string;
  hairStyle: 'short' | 'fade' | 'braids' | 'afro' | 'long' | 'bob';
  hasGlasses: boolean;
}

export interface CharacterStats {
  happiness: number; // 0-100
  health: number; // 0-100
  smarts: number; // 0-100
  looks: number; // 0-100
  fame: number; // 0-100
  karma: number; // -100 to 100
}

export type RelationshipRole = 'Mother' | 'Father' | 'Sibling' | 'Friend' | 'Partner' | 'Spouse' | 'Child' | 'Ex';

export interface NPC {
  id: string;
  name: string;
  role: RelationshipRole;
  age: number;
  gender: Gender;
  relationship: number; // 0-100
  alive: boolean;
  occupation: string;
  appearance: CharacterAppearance;
  marriedYear?: number;
  lobolaPaid?: boolean;
}

export interface DegreeProgram {
  id: string;
  name: string;
  institution: string;
  yearsRequired: number;
  annualTuition: number;
  minSmarts: number;
  category: 'Medicine' | 'Commerce' | 'Engineering' | 'Law' | 'Arts' | 'Tech' | 'Trade';
}

export interface ActiveEducation {
  level: 'Creche' | 'Primary School' | 'High School' | 'University' | 'TVET College' | 'None';
  institution: string;
  programName?: string;
  yearsCompleted: number;
  yearsRequired: number;
  funding?: 'NSFAS' | 'Student Loan' | 'Parents' | 'Cash';
  annualFee: number;
  performance: number; // 0-100
}

export interface JobOption {
  id: string;
  title: string;
  sector: string;
  company: string;
  annualSalary: number;
  minSmarts: number;
  requiredCategory?: DegreeProgram['category'] | 'Matric' | 'None';
  fameBoost?: number;
  stressLevel: number; // 1-5
  promotionTitles: string[];
}

export interface ActiveJob {
  id: string;
  title: string;
  sector: string;
  company: string;
  annualSalary: number;
  yearsInRole: number;
  level: number;
  promotionTitles: string[];
  performance: number; // 0-100
  fameBoost: number;
  stressLevel: number;
}

export interface SideHustle {
  id: string;
  name: string;
  description: string;
  startupCost: number;
  annualProfitRange: [number, number];
  riskFactor: number; // 0-1
  minSmarts: number;
}

export interface VehicleItem {
  id: string;
  name: string;
  price: number;
  annualUpkeep: number;
  condition: number; // 0-100
  ageYears: number;
  isCommercial?: boolean;
  annualIncome?: number;
  looksBoost: number;
}

export interface PropertyItem {
  id: string;
  name: string;
  location: string;
  purchasePrice: number;
  currentValue: number;
  annualUpkeep: number;
  annualRentIncome: number;
  isRentedOut: boolean;
  bedrooms: number;
}

export interface InvestmentHolding {
  id: string;
  name: string;
  type: 'ETF' | 'Bonds' | 'Crypto' | 'Stokvel';
  investedAmount: number;
  currentValue: number;
  volatility: number;
  expectedReturn: number;
}

export interface JournalEntry {
  id: string;
  age: number;
  year: number;
  text: string;
  tone: 'neutral' | 'positive' | 'warning' | 'milestone' | 'danger';
  category: string;
}

export interface EventChoiceOutcome {
  logText: string;
  tone: JournalEntry['tone'];
  statDeltas?: Partial<CharacterStats>;
  moneyDelta?: number;
  addFlag?: string;
  triggerArrest?: { charge: string; years: number; fine: number };
  grantBadge?: string;
}

export interface EventChoice {
  id: string;
  label: string;
  sublabel?: string;
  minCashRequired?: number;
  resolve: (player: PlayerCharacter) => EventChoiceOutcome;
}

export interface LifeEventDilemma {
  id: string;
  title: string;
  category: string;
  description: string;
  minAge: number;
  maxAge: number;
  condition?: (player: PlayerCharacter) => boolean;
  choices: EventChoice[];
}

export interface PlayerCharacter {
  id: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  age: number;
  birthYear: number;
  currentYear: number;
  provinceId: ProvinceId;
  city: string;
  birthHospital: string;
  homeLanguage: string;
  socioeconomicStart: 'Working Class' | 'Middle Class' | 'Affluent';
  appearance: CharacterAppearance;
  stats: CharacterStats;
  bankBalance: number;
  studentDebt: number;
  hasMedicalAid: boolean;
  hasSolarInverter: boolean;
  hasMatric: boolean;
  completedDegrees: string[];
  education: ActiveEducation;
  job: ActiveJob | null;
  activeHustles: string[];
  vehicles: VehicleItem[];
  properties: PropertyItem[];
  investments: InvestmentHolding[];
  heirlooms: { id: string; name: string; value: number }[];
  pendingHeirloom: boolean;
  npcs: NPC[];
  flags: string[];
  earnedBadges: string[];
  inPrisonYearsLeft: number;
  criminalRecord: string[];
  journal: JournalEntry[];
  alive: boolean;
  causeOfDeath?: string;
  peakNetWorth: number;
  peakSalary: number;
  totalYearsWorked: number;
  generation: number;
}

export interface LifeRecord {
  id: string;
  fullName: string;
  gender: Gender;
  provinceName: string;
  city: string;
  ageAtDeath: number;
  birthYear: number;
  deathYear: number;
  finalNetWorth: number;
  peakCareer: string;
  ribbon: string;
  causeOfDeath: string;
  childrenCount: number;
  earnedBadges: string[];
  generation: number;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  category: 'Milestone' | 'Career' | 'Wealth' | 'Mzansi' | 'Wildcard';
}
