export interface CourseDef {
  id: string;
  name: string;
  emoji: string;
  institution: string;
  cost: number;
  durationMonths: number;
  minAge: number;
  minSmarts: number;
  requiresMatric: 'NONE' | 'DIPLOMA' | 'BACHELOR';
  smartsBoost: number;
  careerBenefit: string;
  unlocksSector: string;
}

export interface ActiveCourseState {
  courseId: string;
  name: string;
  monthsCompleted: number;
  durationMonths: number;
  /** Set when enrolled via the 100-Qualification Academic System */
  qualificationId?: string;
}

export const SA_COURSES: CourseDef[] = [
  {
    id: 'course_hospitality',
    name: 'Hospitality & Barista Certificate',
    emoji: '☕',
    institution: 'Tshwane TVET College',
    cost: 1500,
    durationMonths: 6,
    minAge: 16,
    minSmarts: 30,
    requiresMatric: 'NONE',
    smartsBoost: 6,
    careerBenefit: 'Unlocks Hotel, Safari Lodge & Chef roles + 10% hiring edge',
    unlocksSector: 'Hospitality',
  },
  {
    id: 'course_trades_artisan',
    name: 'NQF4 Artisan Trade Certificate',
    emoji: '🔧',
    institution: 'Centurion Artisan Academy',
    cost: 3500,
    durationMonths: 12,
    minAge: 17,
    minSmarts: 40,
    requiresMatric: 'NONE',
    smartsBoost: 8,
    careerBenefit: 'Unlocks Electrician, Solar Installer, Mechanic & Contractor paths',
    unlocksSector: 'Trades',
  },
  {
    id: 'course_transport_pdp',
    name: 'Code 14 & PrDP Fleet Licence',
    emoji: '🚛',
    institution: 'Gauteng Driving Institute',
    cost: 2800,
    durationMonths: 6,
    minAge: 18,
    minSmarts: 35,
    requiresMatric: 'NONE',
    smartsBoost: 5,
    careerBenefit: 'Unlocks Long-Haul Truck Driver, Train Driver & Fleet Dispatcher',
    unlocksSector: 'Transport',
  },
  {
    id: 'course_drama_film',
    name: 'Screen Acting & Media Diploma',
    emoji: '🎬',
    institution: 'SA Film & Drama Studio',
    cost: 4500,
    durationMonths: 12,
    minAge: 17,
    minSmarts: 45,
    requiresMatric: 'NONE',
    smartsBoost: 8,
    careerBenefit: 'Boosts Actor auditions & unlocks Soap Star / Film Lead / Director',
    unlocksSector: 'Entertainment',
  },
  {
    id: 'course_music_prod',
    name: 'Sound Engineering & Amapiano Production',
    emoji: '🎧',
    institution: 'Johannesburg Audio Lab',
    cost: 4000,
    durationMonths: 12,
    minAge: 16,
    minSmarts: 42,
    requiresMatric: 'NONE',
    smartsBoost: 7,
    careerBenefit: 'Unlocks Music Producer, Sound Engineer & Tour Manager',
    unlocksSector: 'Music',
  },
  {
    id: 'course_agric_ranger',
    name: 'Sustainable Farming & Field Guiding',
    emoji: '🌿',
    institution: 'Lowveld Agri & Wildlife College',
    cost: 3200,
    durationMonths: 12,
    minAge: 18,
    minSmarts: 42,
    requiresMatric: 'NONE',
    smartsBoost: 7,
    careerBenefit: 'Unlocks Game Ranger, Agronomist & Commercial Farm Manager',
    unlocksSector: 'Agriculture',
  },
  {
    id: 'course_sports_science',
    name: 'Sports Coaching & Fitness Diploma',
    emoji: '⚽',
    institution: 'High Performance Sport SA',
    cost: 3800,
    durationMonths: 12,
    minAge: 17,
    minSmarts: 42,
    requiresMatric: 'NONE',
    smartsBoost: 6,
    careerBenefit: 'Unlocks Academy Coach, Personal Trainer & Sporting Director',
    unlocksSector: 'Sport',
  },
  {
    id: 'course_it_bootcamp',
    name: 'Full-Stack Coding & Cloud Bootcamp',
    emoji: '💻',
    institution: 'Mzansi Tech Academy',
    cost: 6500,
    durationMonths: 12,
    minAge: 17,
    minSmarts: 58,
    requiresMatric: 'DIPLOMA',
    smartsBoost: 12,
    careerBenefit: 'Unlocks Software Developer, Data Analyst & Cybersecurity Analyst',
    unlocksSector: 'Technology',
  },
  {
    id: 'course_policing_public',
    name: 'Policing & Public Administration Diploma',
    emoji: '🚓',
    institution: 'Tshwane Justice College',
    cost: 4200,
    durationMonths: 12,
    minAge: 18,
    minSmarts: 50,
    requiresMatric: 'DIPLOMA',
    smartsBoost: 8,
    careerBenefit: 'Unlocks SAPS Detective, Municipal Admin & Court Clerk',
    unlocksSector: 'Public Service',
  },
  {
    id: 'course_nursing',
    name: 'Diploma in Nursing Science',
    emoji: '🩺',
    institution: 'Pretoria Health Sciences',
    cost: 7500,
    durationMonths: 18,
    minAge: 18,
    minSmarts: 55,
    requiresMatric: 'DIPLOMA',
    smartsBoost: 10,
    careerBenefit: 'Unlocks Registered Nurse & Emergency Paramedic',
    unlocksSector: 'Healthcare',
  },
  {
    id: 'course_education_bed',
    name: 'Bachelor of Education (BEd)',
    emoji: '📚',
    institution: 'University of Pretoria',
    cost: 9500,
    durationMonths: 18,
    minAge: 18,
    minSmarts: 64,
    requiresMatric: 'BACHELOR',
    smartsBoost: 12,
    careerBenefit: 'Unlocks High School Teacher, Principal & University Professor',
    unlocksSector: 'Education',
  },
  {
    id: 'course_commerce_ca',
    name: 'BCom Accounting & Finance',
    emoji: '📊',
    institution: 'Wits / UP Business Faculty',
    cost: 12000,
    durationMonths: 18,
    minAge: 18,
    minSmarts: 68,
    requiresMatric: 'BACHELOR',
    smartsBoost: 14,
    careerBenefit: 'Unlocks Chartered Accountant, Financial Advisor & Branch Manager',
    unlocksSector: 'Business',
  },
  {
    id: 'course_law_llb',
    name: 'LLB Law Degree',
    emoji: '⚖️',
    institution: 'University of Pretoria Law',
    cost: 14000,
    durationMonths: 18,
    minAge: 18,
    minSmarts: 70,
    requiresMatric: 'BACHELOR',
    smartsBoost: 15,
    careerBenefit: 'Unlocks Attorney, Public Prosecutor & Magistrate',
    unlocksSector: 'Law & Public Service',
  },
  {
    id: 'course_engineering',
    name: 'BEng Civil & Renewable Engineering',
    emoji: '🏗️',
    institution: 'UP Engineering Campus',
    cost: 15000,
    durationMonths: 18,
    minAge: 18,
    minSmarts: 72,
    requiresMatric: 'BACHELOR',
    smartsBoost: 15,
    careerBenefit: 'Unlocks Civil Engineer, Solar Grid Architect & Airline Pilot tracks',
    unlocksSector: 'Engineering & Aviation',
  },
  {
    id: 'course_medical_prep',
    name: 'First Aid & Pre-Med Clinical Care Certificate',
    emoji: '🩹',
    institution: 'Pretoria Clinical Skills Academy',
    cost: 4800,
    durationMonths: 6,
    minAge: 18,
    minSmarts: 55,
    requiresMatric: 'DIPLOMA',
    smartsBoost: 6,
    careerBenefit: 'Practical CPR, triage & clinical support prep (does not grant Doctor/MBChB status)',
    unlocksSector: 'Healthcare',
  },
];

export const LEGACY_COURSE_TO_QUALS: Record<string, string[]> = {
  course_hospitality: ['hc_hospitality_barista', 'dip_hospitality_hotel'],
  course_trades_artisan: ['hc_electrical_solar', 'hc_auto_mechanics', 'hc_construction_masonry'],
  course_transport_pdp: ['hc_fitness_pdp', 'dip_logistics_aviation'],
  course_drama_film: ['hc_acting_screen', 'dip_film_drama'],
  course_music_prod: ['hc_media_sound', 'dip_music_production'],
  course_agric_ranger: ['hc_crop_farming', 'dip_agriculture_wildlife'],
  course_sports_science: ['hc_fitness_pdp', 'dip_sport_exercise'],
  course_it_bootcamp: ['hc_web_coding', 'dip_software_dev', 'bsc_comp_sci'],
  course_policing_public: ['hc_policing_security', 'dip_policing', 'dip_public_admin'],
  course_nursing: ['dip_nursing_science', 'dip_emergency_care', 'bach_bnurs'],
  course_education_bed: ['bach_bed_education'],
  course_commerce_ca: ['bsc_bcom_accounting', 'bsc_bcom_finance'],
  course_law_llb: ['bach_llb_law'],
  course_engineering: ['beng_civil', 'beng_electrical_solar', 'beng_mechanical_aero'],
  course_medical_prep: ['hc_auxiliary_nursing'],
};

export type JobSectorId =
  | 'Teen & Youth'
  | 'Entertainment'
  | 'Music'
  | 'Business'
  | 'Public Service'
  | 'Politics'
  | 'Education'
  | 'Healthcare'
  | 'Trades'
  | 'Transport'
  | 'Sport'
  | 'Agriculture'
  | 'Technology'
  | 'Hospitality'
  | 'Community'
  | 'Criminal';

export interface ExpandedJobDef {
  id: string;
  title: string;
  sector: JobSectorId;
  workplace: string;
  monthlySalary: number;
  isRandomPay?: boolean;
  salaryRangeLabel?: string;
  hoursPerWeek: number;
  minAge: number;
  maxAge?: number;
  requiredMatric: 'NONE' | 'FAILED' | 'DIPLOMA' | 'BACHELOR' | 'SPECIAL';
  requiredCourseId?: string;
  /** Strict 100-Qualification match: player must hold AT LEAST ONE of these qualification IDs */
  requiredQualIds?: string[];
  requiredSmarts?: number;
  requiredLooks?: number;
  requiredStreetCred?: number;
  cleanRecordRequired?: boolean;
  exConFriendly?: boolean;
  neverExCon?: boolean;
  progressionRanks?: string[];
  tagline: string;
}

export const EXPANDED_SA_JOBS: ExpandedJobDef[] = [
  // 1. TEEN & YOUTH (7 jobs)
  { id: 'sell_sweets', sector: 'Teen & Youth', title: 'Sell Sweets', workplace: 'School Tuckshop & Taxi Queue', monthlySalary: 95, salaryRangeLabel: 'R50–R150/mo', hoursPerWeek: 8, minAge: 13, maxAge: 15, requiredMatric: 'NONE', tagline: 'Flip Chappies, lollipops & sour worms during break.' },
  { id: 'wash_cars', sector: 'Teen & Youth', title: 'Wash Cars', workplace: 'Neighbourhood Driveways', monthlySalary: 120, salaryRangeLabel: 'R50–R150/mo', hoursPerWeek: 10, minAge: 13, maxAge: 15, requiredMatric: 'NONE', tagline: 'Buckets, polish & weekend hustle money.' },
  { id: 'help_spaza', sector: 'Teen & Youth', title: 'Help at Spaza', workplace: "Uncle's Corner Spaza", monthlySalary: 145, salaryRangeLabel: 'R50–R150/mo', hoursPerWeek: 12, minAge: 13, maxAge: 15, requiredMatric: 'NONE', tagline: 'Pack bread, sweep outside & hand out change.' },
  { id: 'work_kfc', sector: 'Teen & Youth', title: 'Work at KFC', workplace: 'Hatfield KFC', monthlySalary: 850, hoursPerWeek: 20, minAge: 16, maxAge: 18, requiredMatric: 'NONE', tagline: 'Pack Streetwise 2 boxes and work the rush counter.' },
  { id: 'work_shoprite', sector: 'Teen & Youth', title: 'Work at Shoprite', workplace: 'Pretoria CBD Shoprite', monthlySalary: 1100, hoursPerWeek: 22, minAge: 16, maxAge: 18, requiredMatric: 'NONE', tagline: 'Pack shelves and assist weekend grocery shoppers.' },
  { id: 'taxi_assistant', sector: 'Teen & Youth', title: 'Taxi Assistant', workplace: 'Marabastad Taxi Rank', monthlySalary: 950, hoursPerWeek: 24, minAge: 16, maxAge: 18, requiredMatric: 'NONE', tagline: 'Shout routes, collect fares & call "Centurion R25!"' },
  { id: 'delivery_youth', sector: 'Teen & Youth', title: 'Delivery Scooter Rider', workplace: 'Mr D / Sixty60 Scooter', monthlySalary: 1450, hoursPerWeek: 25, minAge: 16, maxAge: 18, requiredMatric: 'NONE', tagline: 'Fast food & grocery runs across suburbs.' },

  // 2. ENTERTAINMENT (10 jobs)
  { id: 'bg_extra', sector: 'Entertainment', title: 'TV Background Extra', workplace: 'Auckland Park Sets', monthlySalary: 4800, hoursPerWeek: 25, minAge: 18, requiredMatric: 'NONE', progressionRanks: ['Featured Extra', 'Recurring Extra'], tagline: 'Walk behind soapie stars and eat free set catering.' },
  { id: 'theater_actor', sector: 'Entertainment', title: 'Stage Actor', workplace: 'Pretoria State Theatre', monthlySalary: 9500, hoursPerWeek: 35, minAge: 18, requiredMatric: 'NONE', requiredLooks: 55, progressionRanks: ['Lead Stage Actor', 'Theatre Director'], tagline: 'Live monologues under bright stage spotlights.' },
  { id: 'voice_artist', sector: 'Entertainment', title: 'Radio & Voice Artist', workplace: 'SABC & Ad Studios', monthlySalary: 14000, hoursPerWeek: 25, minAge: 18, requiredMatric: 'DIPLOMA', progressionRanks: ['Senior Voice Talent', 'Lead Broadcast Voice'], tagline: 'Narrate adverts, cartoons & Mzansi promos.' },
  { id: 'stunt_double', sector: 'Entertainment', title: 'Film Stunt Double', workplace: 'Joburg Action Sets', monthlySalary: 19000, hoursPerWeek: 38, minAge: 18, requiredMatric: 'NONE', requiredCourseId: 'course_drama_film', requiredQualIds: ['hc_acting_screen', 'dip_film_drama'], tagline: 'Car flips, high falls & explosive film scenes.' },
  { id: 'soap_actor', sector: 'Entertainment', title: 'Prime-Time Actor', workplace: 'SABC / e.tv Soapies', monthlySalary: 28000, isRandomPay: true, salaryRangeLabel: 'R20k–R55k/mo', hoursPerWeek: 42, minAge: 18, requiredMatric: 'SPECIAL', requiredLooks: 65, progressionRanks: ['Fan Favourite', 'Show Lead'], tagline: 'Famous household face from Generations to Uzalo!' },
  { id: 'tv_presenter', sector: 'Entertainment', title: 'TV Presenter', workplace: 'Mzansi Magic Studios', monthlySalary: 32000, hoursPerWeek: 34, minAge: 18, requiredMatric: 'SPECIAL', requiredCourseId: 'course_drama_film', requiredQualIds: ['hc_acting_screen', 'dip_film_drama'], tagline: 'Host red carpets, awards & prime-time lifestyle shows.' },
  { id: 'film_lead', sector: 'Entertainment', title: 'Feature Film Actor', workplace: 'Netflix SA & Global Sets', monthlySalary: 68000, isRandomPay: true, salaryRangeLabel: 'R45k–R120k/mo', hoursPerWeek: 45, minAge: 20, requiredMatric: 'SPECIAL', requiredCourseId: 'course_drama_film', requiredQualIds: ['dip_film_drama'], progressionRanks: ['SAFTA Nominee', 'International Box-Office Star'], tagline: 'Lead movies streaming worldwide from Cape Town to Hollywood.' },
  { id: 'scriptwriter', sector: 'Entertainment', title: 'TV Scriptwriter', workplace: 'Johannesburg Writers Room', monthlySalary: 22000, hoursPerWeek: 40, minAge: 19, requiredMatric: 'DIPLOMA', requiredSmarts: 56, tagline: 'Craft cliffhanger drama twists SA watches every night.' },
  { id: 'fashion_model', sector: 'Entertainment', title: 'Model / Influencer', workplace: 'Sandton, SA Fashion Week & Mr/Miss SA', monthlySalary: 24000, isRandomPay: true, salaryRangeLabel: 'R14k–R55k/mo', hoursPerWeek: 30, minAge: 18, requiredMatric: 'SPECIAL', requiredLooks: 72, progressionRanks: ['Sandton Casting Model', 'SA Fashion Week Lead', 'Mr/Miss SA Star'], tagline: 'Castings in Sandton, SA Fashion Week, Mr/Miss SA & Bathu/Woolworths/Mr Price deals.' },
  { id: 'film_director', sector: 'Entertainment', title: 'Film Director', workplace: 'Mzansi Independent Films', monthlySalary: 52000, hoursPerWeek: 50, minAge: 23, requiredMatric: 'BACHELOR', requiredCourseId: 'course_drama_film', requiredQualIds: ['dip_film_drama'], requiredSmarts: 64, tagline: 'Call Action on feature films & big-budget commercials.' },

  // 3. MUSIC (8 jobs)
  { id: 'backing_vocalist', sector: 'Music', title: 'Session Vocalist', workplace: 'Soweto Recording Booths', monthlySalary: 6500, hoursPerWeek: 26, minAge: 18, requiredMatric: 'NONE', tagline: 'Contracted session hooks and backing harmonies for studio producers.' },
  { id: 'club_dj', sector: 'Music', title: 'Amapiano Club DJ', workplace: 'Pretoria & Soweto Decks', monthlySalary: 0, isRandomPay: true, salaryRangeLabel: 'Bookings & Royalties', hoursPerWeek: 28, minAge: 18, requiredMatric: 'NONE', progressionRanks: ['Resident DJ', 'Headline Festival DJ'], tagline: 'Independent artist: earn strictly from club bookings, sets, and royalties.' },
  { id: 'amapiano_artist', sector: 'Music', title: 'Amapiano Artist', workplace: 'Soweto & Pretoria Studio Circuit', monthlySalary: 0, isRandomPay: true, salaryRangeLabel: 'Bookings & Streams', hoursPerWeek: 28, minAge: 18, requiredMatric: 'SPECIAL', progressionRanks: ['Bedroom Beatmaker', 'Groove Headliner', 'Platinum Hitmaker'], tagline: 'Make beats, drop singles, go viral on TikTok & headline groove bookings.' },
  { id: 'sound_engineer', sector: 'Music', title: 'Sound Engineer', workplace: 'Sun City & Arena Sound', monthlySalary: 19500, hoursPerWeek: 42, minAge: 18, requiredMatric: 'NONE', requiredCourseId: 'course_music_prod', requiredQualIds: ['hc_media_sound', 'dip_music_production'], tagline: 'Salaried venue/studio technician mixing live concerts and albums.' },
  { id: 'music_producer', sector: 'Music', title: 'Music Producer', workplace: 'Independent Beat Lab', monthlySalary: 0, isRandomPay: true, salaryRangeLabel: 'Beat Leases & Royalties', hoursPerWeek: 40, minAge: 19, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_music_prod', requiredQualIds: ['dip_music_production'], tagline: 'Independent producer earning from beat placements, syncs & royalties.' },
  { id: 'gospel_singer', sector: 'Music', title: 'Gospel Lead Artist', workplace: 'Independent Worship Tours', monthlySalary: 0, isRandomPay: true, salaryRangeLabel: 'Bookings & Merch', hoursPerWeek: 30, minAge: 18, requiredMatric: 'NONE', tagline: 'Independent ministry artist earning through live bookings, CDs & streaming.' },
  { id: 'tour_manager', sector: 'Music', title: 'Artist Tour Manager', workplace: 'National Festival Circuits', monthlySalary: 24000, hoursPerWeek: 48, minAge: 21, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_music_prod', requiredQualIds: ['dip_music_production', 'dip_business_mgmt'], tagline: 'Salaried logistics lead booking flights, riders, venues & schedules.' },
  { id: 'influencer', sector: 'Music', title: 'Digital Influencer', workplace: 'TikTok, YouTube & Brand Deals', monthlySalary: 0, isRandomPay: true, salaryRangeLabel: 'Sponsorships & Views', hoursPerWeek: 20, minAge: 18, requiredMatric: 'SPECIAL', tagline: 'Variable creator income driven by brand sponsorships, views & live promos.' },

  // 4. BUSINESS, BANKING & FINANCE (15 jobs)
  { id: 'cashier', sector: 'Business', title: 'Cashier', workplace: 'Checkers Brooklyn', monthlySalary: 4500, hoursPerWeek: 40, minAge: 18, requiredMatric: 'NONE', neverExCon: true, tagline: 'Fast checkout scanning and Sixty60 packing.' },
  { id: 'spaza_worker', sector: 'Business', title: 'Spaza Shop Worker', workplace: 'Corner Spaza & Kota', monthlySalary: 5000, hoursPerWeek: 42, minAge: 18, requiredMatric: 'FAILED', tagline: 'Sell bread, airtime, and cold drinks to neighbours.' },
  { id: 'bookkeeper_clerk', sector: 'Business', title: 'Junior Bookkeeper', workplace: 'Centurion SME Accounting', monthlySalary: 11500, hoursPerWeek: 40, minAge: 18, requiredMatric: 'FAILED', requiredQualIds: ['hc_accounting_bookkeeping', 'dip_accounting', 'bsc_bcom_accounting'], cleanRecordRequired: true, tagline: 'Reconcile SARS VAT returns and monthly payroll.' },
  { id: 'call_centre', sector: 'Business', title: 'Call Centre Agent', workplace: 'Centurion BPO Hub', monthlySalary: 12000, hoursPerWeek: 40, minAge: 18, requiredMatric: 'DIPLOMA', tagline: 'Handle customer support calls with coffee on standby.' },
  { id: 'bank_teller', sector: 'Business', title: 'Bank Teller', workplace: 'Capitec Menlyn Branch', monthlySalary: 13500, hoursPerWeek: 40, minAge: 18, requiredMatric: 'DIPLOMA', cleanRecordRequired: true, tagline: 'Open accounts, process cash & assist daily clients.' },
  { id: 'sales_exec', sector: 'Business', title: 'Car Sales Executive', workplace: 'Hatfield Dealership', monthlySalary: 18500, isRandomPay: true, salaryRangeLabel: 'R10k–R35k/mo', hoursPerWeek: 45, minAge: 19, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_marketing_sales', 'dip_marketing', 'dip_business_mgmt', 'bsc_bba_management'], tagline: 'Close Polo Vivo & Hilux deals for juicy commissions.' },
  { id: 'estate_agent', sector: 'Business', title: 'Property Estate Agent', workplace: 'Sandton & Pretoria East Realty', monthlySalary: 26000, isRandomPay: true, salaryRangeLabel: 'R12k–R60k/mo', hoursPerWeek: 42, minAge: 20, requiredMatric: 'DIPLOMA', cleanRecordRequired: true, tagline: 'Show townhouses & mansions for big transfer fees.' },
  { id: 'hr_officer', sector: 'Business', title: 'HR Officer', workplace: 'Midrand Corporate Campus', monthlySalary: 24000, hoursPerWeek: 40, minAge: 21, requiredMatric: 'BACHELOR', requiredQualIds: ['dip_business_mgmt', 'bsc_bba_management', 'bach_ba_psychology'], cleanRecordRequired: true, tagline: 'Interview talent, manage payroll & workplace wellness.' },
  { id: 'supply_planner', sector: 'Business', title: 'Supply Chain Planner', workplace: 'Gauteng Logistics Hub', monthlySalary: 30000, hoursPerWeek: 42, minAge: 21, requiredMatric: 'BACHELOR', requiredQualIds: ['hc_retail_supply', 'dip_logistics_aviation', 'bsc_bba_management'], tagline: 'Coordinate warehouses and national retail stock.' },
  { id: 'chartered_acct', sector: 'Business', title: 'Chartered Accountant (CA)', workplace: 'Sandton Audit Partners', monthlySalary: 56000, hoursPerWeek: 48, minAge: 23, requiredMatric: 'BACHELOR', requiredCourseId: 'course_commerce_ca', requiredQualIds: ['hon_accounting_cta', 'msc_mcom_finance', 'phd_finance'], requiredSmarts: 74, cleanRecordRequired: true, progressionRanks: ['Senior Audit Manager', 'Audit Partner'], tagline: 'Requires CTA/BCom Honours in Accounting. Audit JSE giants.' },
  { id: 'financial_advisor', sector: 'Business', title: 'Wealth Financial Advisor', workplace: 'Brooklyn Private Wealth', monthlySalary: 44000, hoursPerWeek: 42, minAge: 22, requiredMatric: 'BACHELOR', requiredCourseId: 'course_commerce_ca', requiredQualIds: ['bsc_bcom_finance', 'hon_finance', 'msc_mcom_finance'], requiredSmarts: 70, cleanRecordRequired: true, tagline: 'Grow retirement funds and tax-free portfolios.' },
  { id: 'bank_manager', sector: 'Business', title: 'Corporate Branch Manager', workplace: 'FNB / Standard Bank Sandton', monthlySalary: 64000, hoursPerWeek: 46, minAge: 25, requiredMatric: 'BACHELOR', requiredCourseId: 'course_commerce_ca', requiredQualIds: ['bsc_bcom_finance', 'bsc_bcom_accounting', 'hon_finance', 'msc_mba'], requiredSmarts: 72, cleanRecordRequired: true, tagline: 'Lead a flagship branch and approve million-rand deals.' },
  { id: 'investment_banker', sector: 'Business', title: 'Sandton Investment Banker', workplace: 'Rand Merchant / Investec Tower', monthlySalary: 98000, hoursPerWeek: 58, minAge: 24, requiredMatric: 'BACHELOR', requiredQualIds: ['hon_finance', 'msc_mcom_finance', 'msc_mba', 'phd_finance'], requiredSmarts: 80, cleanRecordRequired: true, progressionRanks: ['M&A Associate', 'Managing Director'], tagline: 'Requires Finance Honours / MCom / MBA. Structure billion-rand M&A.' },
  { id: 'chief_economist', sector: 'Business', title: 'Reserve Bank Chief Economist', workplace: 'SARB Pretoria HQ', monthlySalary: 122000, hoursPerWeek: 46, minAge: 27, requiredMatric: 'BACHELOR', requiredQualIds: ['hon_economics', 'msc_mcom_finance', 'phd_economics', 'phd_finance'], requiredSmarts: 85, cleanRecordRequired: true, tagline: 'Requires Economics Honours / PhD. Set interest-rate guidance.' },
  { id: 'corporate_ceo', sector: 'Business', title: 'Company CEO', workplace: 'JSE Listed Holding Group', monthlySalary: 145000, hoursPerWeek: 55, minAge: 28, requiredMatric: 'BACHELOR', requiredCourseId: 'course_commerce_ca', requiredQualIds: ['msc_mba', 'msc_mcom_finance', 'phd_business_leadership', 'phd_finance'], requiredSmarts: 78, cleanRecordRequired: true, tagline: 'Requires MBA / Masters / PhD in Business. Lead JSE acquisitions.' },

  // 5. PUBLIC SERVICE & LAW (12 jobs)
  { id: 'security_guard', sector: 'Public Service', title: 'Security Guard', workplace: 'Hatfield Estate Security', monthlySalary: 7500, hoursPerWeek: 48, minAge: 18, requiredMatric: 'FAILED', cleanRecordRequired: true, tagline: 'Night shifts at booms and shopping centres.' },
  { id: 'traffic_officer', sector: 'Public Service', title: 'Metro Traffic Officer', workplace: 'TMPD Pretoria Roads', monthlySalary: 14500, hoursPerWeek: 44, minAge: 18, requiredMatric: 'DIPLOMA', cleanRecordRequired: true, tagline: 'Control intersections during power cuts & issue citations.' },
  { id: 'metro_police', sector: 'Public Service', title: 'Metro Police Officer', workplace: 'JMPD / TMPD Metro Roads', monthlySalary: 15800, hoursPerWeek: 44, minAge: 18, requiredMatric: 'DIPLOMA', cleanRecordRequired: true, progressionRanks: ['Metro Sergeant', 'Inspector'], tagline: 'Patrol roadblocks, stay clean or risk taking cooldrink bribes.' },
  { id: 'police_officer', sector: 'Public Service', title: 'Police Officer', workplace: 'SAPS Pretoria Central', monthlySalary: 16500, hoursPerWeek: 44, minAge: 18, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_policing_security', 'dip_policing', 'bach_policing_forensics'], cleanRecordRequired: true, progressionRanks: ['SAPS Sergeant', 'Station Commander'], tagline: 'Patrol streets, respond to 10111 & keep Mzansi safe.' },
  { id: 'municipal_clerk', sector: 'Public Service', title: 'Municipal Administrator', workplace: 'City of Tshwane Offices', monthlySalary: 18000, hoursPerWeek: 40, minAge: 19, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_policing_public', requiredQualIds: ['hc_civic_governance', 'dip_public_admin', 'bach_polsci_gov'], cleanRecordRequired: true, tagline: 'Manage civic permits, utilities & community tenders.' },
  { id: 'court_clerk', sector: 'Public Service', title: 'Magistrate Court Clerk', workplace: 'Pretoria Magistrate Court', monthlySalary: 19500, hoursPerWeek: 40, minAge: 20, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_policing_public', requiredQualIds: ['hc_paralegal_studies', 'dip_legal_studies', 'bach_llb_law'], cleanRecordRequired: true, tagline: 'Organize court dockets and file legal summonses.' },
  { id: 'saps_detective', sector: 'Public Service', title: 'SAPS Detective', workplace: 'Gauteng Organized Crime Unit', monthlySalary: 28000, hoursPerWeek: 48, minAge: 21, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_policing_public', requiredQualIds: ['dip_policing', 'bach_policing_forensics', 'hon_policing_science'], requiredSmarts: 60, cleanRecordRequired: true, tagline: 'Track syndicates, build dockets & crack hard cases.' },
  { id: 'hawks_investigator', sector: 'Public Service', title: 'Hawks Forensic Investigator', workplace: 'DPCI Priority Crime Unit', monthlySalary: 44000, hoursPerWeek: 48, minAge: 24, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_policing_forensics', 'hon_policing_science', 'msc_policing_policy', 'phd_policing_criminology'], requiredSmarts: 72, cleanRecordRequired: true, tagline: 'Requires Policing Honours/Masters. Hunt state-capture fraud & syndicates.' },
  { id: 'home_affairs_mgr', sector: 'Public Service', title: 'Home Affairs Operations Lead', workplace: 'Pretoria Civic Branch', monthlySalary: 26000, hoursPerWeek: 40, minAge: 22, requiredMatric: 'BACHELOR', requiredQualIds: ['dip_public_admin', 'bach_polsci_gov', 'hon_public_policy'], cleanRecordRequired: true, tagline: 'Keep Smart ID queues moving & fight network downtime.' },
  { id: 'prosecutor', sector: 'Public Service', title: 'Public Prosecutor', workplace: 'National Prosecuting Authority', monthlySalary: 42000, hoursPerWeek: 46, minAge: 23, requiredMatric: 'BACHELOR', requiredCourseId: 'course_law_llb', requiredQualIds: ['bach_llb_law', 'msc_llm_law', 'phd_law_lld'], requiredSmarts: 70, cleanRecordRequired: true, tagline: 'Requires LLB Law. Present State evidence inside High Court.' },
  { id: 'lawyer', sector: 'Public Service', title: 'Corporate Lawyer', workplace: 'Brooklyn Law Chambers', monthlySalary: 48000, hoursPerWeek: 48, minAge: 22, requiredMatric: 'BACHELOR', requiredCourseId: 'course_law_llb', requiredQualIds: ['bach_llb_law', 'msc_llm_law', 'phd_law_lld'], requiredSmarts: 72, cleanRecordRequired: true, progressionRanks: ['Senior Associate', 'Senior Counsel'], tagline: 'Requires LLB Law. Draft contracts and win high-stakes litigation.' },
  { id: 'magistrate', sector: 'Public Service', title: 'Regional Magistrate', workplace: 'North Gauteng Court', monthlySalary: 68000, hoursPerWeek: 45, minAge: 28, requiredMatric: 'BACHELOR', requiredCourseId: 'course_law_llb', requiredQualIds: ['bach_llb_law', 'msc_llm_law', 'phd_law_lld'], requiredSmarts: 76, cleanRecordRequired: true, tagline: 'Preside on the bench delivering fair Mzansi justice.' },
  { id: 'const_judge', sector: 'Public Service', title: 'Constitutional Court Judge', workplace: 'Constitution Hill, Braamfontein', monthlySalary: 118000, hoursPerWeek: 48, minAge: 34, requiredMatric: 'BACHELOR', requiredQualIds: ['msc_llm_law', 'phd_law_lld'], requiredSmarts: 84, cleanRecordRequired: true, tagline: 'Requires LLM / LLD Law. Safeguard the Constitution of the Republic.' },

  // 6. POLITICS & GOVERNANCE (6 jobs)
  { id: 'ward_councillor', sector: 'Politics', title: 'Ward Councillor', workplace: 'Local Ward Municipality', monthlySalary: 28500, hoursPerWeek: 45, minAge: 21, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_civic_governance', 'dip_public_admin', 'bach_polsci_gov', 'hon_public_policy'], requiredSmarts: 56, cleanRecordRequired: true, tagline: 'Represent your ward on water, clinics, potholes & budget priorities.' },
  { id: 'municipal_speaker', sector: 'Politics', title: 'Council Speaker', workplace: 'Metro Council Chambers', monthlySalary: 46000, hoursPerWeek: 46, minAge: 24, requiredMatric: 'BACHELOR', requiredQualIds: ['dip_public_admin', 'bach_polsci_gov', 'hon_public_policy', 'msc_policing_policy'], requiredSmarts: 64, cleanRecordRequired: true, tagline: 'Chair chaotic council sittings and enforce civic bylaws.' },
  { id: 'executive_mayor', sector: 'Politics', title: 'Executive Mayor', workplace: 'Metro City Hall', monthlySalary: 78000, hoursPerWeek: 54, minAge: 26, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_polsci_gov', 'hon_public_policy', 'msc_policing_policy', 'msc_mba', 'phd_public_admin'], requiredSmarts: 70, cleanRecordRequired: true, tagline: 'Lead the metro budget, infrastructure grid & city policing.' },
  { id: 'mec_provincial', sector: 'Politics', title: 'MEC / Provincial Minister', workplace: 'Provincial Legislature', monthlySalary: 88000, hoursPerWeek: 54, minAge: 27, requiredMatric: 'BACHELOR', requiredQualIds: ['hon_public_policy', 'msc_policing_policy', 'msc_mba', 'phd_public_admin'], requiredSmarts: 74, cleanRecordRequired: true, tagline: 'Requires Honours/Masters in Policy/Admin. Run provincial departments.' },
  { id: 'cabinet_minister', sector: 'Politics', title: 'Cabinet Minister', workplace: 'Union Buildings, Pretoria', monthlySalary: 115000, hoursPerWeek: 58, minAge: 30, requiredMatric: 'BACHELOR', requiredQualIds: ['hon_public_policy', 'msc_policing_policy', 'msc_mcom_finance', 'phd_public_admin', 'phd_law_lld'], requiredSmarts: 78, cleanRecordRequired: true, tagline: 'Lead national Cabinet portfolios shaping taxes & public services.' },
  { id: 'president_republic', sector: 'Politics', title: 'President of the Republic', workplace: 'Union Buildings & Mahlambandlopfu', monthlySalary: 185000, hoursPerWeek: 65, minAge: 35, requiredMatric: 'BACHELOR', requiredQualIds: ['msc_policing_policy', 'msc_mcom_finance', 'msc_mba', 'phd_public_admin', 'phd_law_lld', 'phd_economics'], requiredSmarts: 82, cleanRecordRequired: true, tagline: 'Head of State & Government. Requires Masters/PhD & spotless record.' },

  // 7. EDUCATION (7 jobs)
  { id: 'educator_assistant', sector: 'Education', title: 'School Teaching Assistant', workplace: 'Sunnyside Primary', monthlySalary: 6200, hoursPerWeek: 32, minAge: 18, requiredMatric: 'DIPLOMA', cleanRecordRequired: true, tagline: 'Help teachers mark workbooks and supervise break.' },
  { id: 'ecd_teacher', sector: 'Education', title: 'Pre-School Educator', workplace: 'Little Jacaranda Crèche', monthlySalary: 9800, hoursPerWeek: 36, minAge: 18, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_early_childhood', 'dip_grade_r_edu', 'bach_bed_education'], cleanRecordRequired: true, tagline: 'Teach ABCs, songs & playground kindness.' },
  { id: 'private_tutor', sector: 'Education', title: 'Private Maths Tutor', workplace: 'Pretoria East Study Hubs', monthlySalary: 13500, hoursPerWeek: 24, minAge: 18, requiredMatric: 'BACHELOR', requiredSmarts: 70, tagline: 'Help matrics jump from 40% to distinctions!' },
  { id: 'teacher', sector: 'Education', title: 'High School Teacher', workplace: 'Pretoria High School', monthlySalary: 21500, hoursPerWeek: 40, minAge: 20, requiredMatric: 'BACHELOR', requiredCourseId: 'course_education_bed', requiredQualIds: ['bach_bed_education', 'hon_education_mgmt', 'msc_med_psychology'], cleanRecordRequired: true, progressionRanks: ['Head of Department', 'Deputy Principal'], tagline: 'Shape teenagers & survive Term 3 marking.' },
  { id: 'tvet_lecturer', sector: 'Education', title: 'TVET College Lecturer', workplace: 'Tshwane North TVET', monthlySalary: 27000, hoursPerWeek: 38, minAge: 22, requiredMatric: 'BACHELOR', requiredCourseId: 'course_education_bed', requiredQualIds: ['bach_bed_education', 'hon_education_mgmt', 'msc_med_psychology'], tagline: 'Train artisan and IT diplomas for real jobs.' },
  { id: 'school_principal', sector: 'Education', title: 'School Principal', workplace: 'Gauteng Public High', monthlySalary: 44000, hoursPerWeek: 46, minAge: 27, requiredMatric: 'BACHELOR', requiredCourseId: 'course_education_bed', requiredQualIds: ['hon_education_mgmt', 'msc_med_psychology', 'phd_education'], requiredSmarts: 70, cleanRecordRequired: true, tagline: 'Requires Education Honours/MEd. Lead 1,200 learners & matric pass rates.' },
  { id: 'univ_professor', sector: 'Education', title: 'University Professor', workplace: 'University of Pretoria', monthlySalary: 68000, hoursPerWeek: 42, minAge: 28, requiredMatric: 'BACHELOR', requiredCourseId: 'course_education_bed', requiredQualIds: ['phd_education', 'phd_finance', 'phd_computer_science', 'phd_medical_science', 'phd_law_lld'], requiredSmarts: 84, cleanRecordRequired: true, tagline: 'Requires a PhD. Publish peer-reviewed research & chair faculties.' },

  // 8. HEALTHCARE (11 jobs)
  { id: 'clinic_receptionist', sector: 'Healthcare', title: 'Clinic Receptionist', workplace: 'Sunnyside Day Clinic', monthlySalary: 8200, hoursPerWeek: 40, minAge: 18, requiredMatric: 'FAILED', tagline: 'Pull patient files smoothly and calm busy queues.' },
  { id: 'pharmacy_asst', sector: 'Healthcare', title: 'Pharmacy Assistant', workplace: 'Clicks / Dis-Chem Menlyn', monthlySalary: 12500, hoursPerWeek: 42, minAge: 18, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_pharmacy_dispensing', 'bach_bpharm'], cleanRecordRequired: true, tagline: 'Sort prescriptions & help customers find relief.' },
  { id: 'enrolled_nurse', sector: 'Healthcare', title: 'Enrolled Nurse', workplace: 'Kalafong Clinic', monthlySalary: 16500, hoursPerWeek: 44, minAge: 19, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_auxiliary_nursing', 'dip_nursing_science', 'bach_bnurs'], cleanRecordRequired: true, tagline: 'Triage vitals, dress wounds & serve communities.' },
  { id: 'nurse', sector: 'Healthcare', title: 'Registered Nurse', workplace: 'Steve Biko Academic Hospital', monthlySalary: 23500, hoursPerWeek: 45, minAge: 20, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_nursing', requiredQualIds: ['dip_nursing_science', 'bach_bnurs'], cleanRecordRequired: true, progressionRanks: ['Senior Sister', 'Matron'], tagline: 'Backbone of SA hospital wards through day & night shifts.' },
  { id: 'paramedic', sector: 'Healthcare', title: 'Emergency Paramedic', workplace: 'Gauteng EMS Ambulances', monthlySalary: 25000, hoursPerWeek: 48, minAge: 20, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_nursing', requiredQualIds: ['dip_emergency_care', 'dip_nursing_science'], cleanRecordRequired: true, tagline: 'Race sirens through traffic to save lives on scene.' },
  { id: 'clinical_psychologist', sector: 'Healthcare', title: 'Clinical Psychologist', workplace: 'Cape Town Mental Wellness', monthlySalary: 46000, hoursPerWeek: 40, minAge: 25, requiredMatric: 'BACHELOR', requiredQualIds: ['msc_med_psychology'], requiredSmarts: 76, cleanRecordRequired: true, tagline: 'Requires MA Clinical Psychology. Treat trauma & mental wellness.' },
  { id: 'physiotherapist', sector: 'Healthcare', title: 'Physiotherapist', workplace: 'Loftus Sports Clinic', monthlySalary: 32000, hoursPerWeek: 40, minAge: 21, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_bnurs', 'dip_sport_exercise', 'bach_sport_tourism'], cleanRecordRequired: true, tagline: 'Rehab injured athletes & car-crash survivors.' },
  { id: 'pharmacist', sector: 'Healthcare', title: 'Pharmacist', workplace: 'Pretoria Regional Dispensary', monthlySalary: 42000, hoursPerWeek: 42, minAge: 22, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_bpharm', 'bach_mbchb_medicine'], cleanRecordRequired: true, tagline: 'Requires BPharm degree. Verify safe dosages and run hospital dispensaries.' },
  { id: 'dentist', sector: 'Healthcare', title: 'Dentist', workplace: 'Sandton Dental Studio', monthlySalary: 68000, hoursPerWeek: 40, minAge: 23, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_mbchb_medicine', 'msc_mmed_health'], requiredSmarts: 74, cleanRecordRequired: true, progressionRanks: ['Senior Dentist', 'Orthodontic Partner'], tagline: 'Keep Mzansi smiles bright with top-tier dental care.' },
  { id: 'doctor', sector: 'Healthcare', title: 'Medical Doctor', workplace: 'Steve Biko Academic Hospital', monthlySalary: 58000, hoursPerWeek: 52, minAge: 24, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_mbchb_medicine', 'msc_mmed_health', 'phd_medical_science'], requiredSmarts: 76, cleanRecordRequired: true, progressionRanks: ['Medical Intern', 'Community Service MO', 'Senior Medical Officer'], tagline: 'Requires 6-Year MBChB Medicine degree & HPCSA pathway.' },
  { id: 'surgeon', sector: 'Healthcare', title: 'Specialist Surgeon', workplace: 'Netcare Pretoria East', monthlySalary: 95000, hoursPerWeek: 55, minAge: 27, requiredMatric: 'BACHELOR', requiredQualIds: ['msc_mmed_health', 'phd_medical_science'], requiredSmarts: 82, cleanRecordRequired: true, tagline: 'Requires MMed / Medical PhD. Operate in sterile theatres.' },

  // 9. TRADES & TECHNICAL (12 jobs)
  { id: 'cleaner', sector: 'Trades', title: 'Office Cleaner', workplace: 'Menlyn Office Park', monthlySalary: 4500, hoursPerWeek: 40, minAge: 18, requiredMatric: 'FAILED', tagline: 'Keep glass towers shining before staff arrive.' },
  { id: 'car_wash_worker', sector: 'Trades', title: 'Car Wash Attendant', workplace: 'Sunnyside Corner Car Wash', monthlySalary: 4200, hoursPerWeek: 42, minAge: 18, requiredMatric: 'NONE', exConFriendly: true, tagline: 'Wash & wax taxis and sedans — hires ex-cons with no background check.' },
  { id: 'piece_job_worker', sector: 'Trades', title: 'Piece Job Labourer', workplace: 'Local Yards & Deliveries', monthlySalary: 3400, isRandomPay: true, salaryRangeLabel: 'R2k–R5k/mo', hoursPerWeek: 35, minAge: 18, requiredMatric: 'NONE', exConFriendly: true, tagline: 'Day-by-day digging, moving & clearing odd jobs — no ID record check.' },
  { id: 'construction_labourer', sector: 'Trades', title: 'Construction Worker', workplace: 'Centurion Site Crew', monthlySalary: 5600, hoursPerWeek: 45, minAge: 18, requiredMatric: 'NONE', exConFriendly: true, tagline: 'Mix cement, haul bricks & lay foundations — second-chance friendly.' },
  { id: 'painter_handyman', sector: 'Trades', title: 'Painter & Handyman', workplace: 'Pretoria Suburbs', monthlySalary: 7800, hoursPerWeek: 42, minAge: 18, requiredMatric: 'NONE', exConFriendly: true, tagline: 'Fix gutters, paint boundary walls & mend gates — hires ex-cons.' },
  { id: 'mechanic', sector: 'Trades', title: 'Auto Mechanic', workplace: 'Pretoria Auto Workshop', monthlySalary: 12500, hoursPerWeek: 45, minAge: 18, requiredMatric: 'FAILED', progressionRanks: ['Master Diagnostic Tech', 'Workshop Foreman'], tagline: 'Service Citi Golfs, Polos, and Quantum taxis.' },
  { id: 'panel_beater', sector: 'Trades', title: 'Panel Beater & Spray Painter', workplace: 'Silverton Auto Body', monthlySalary: 15500, hoursPerWeek: 45, minAge: 18, requiredMatric: 'NONE', requiredCourseId: 'course_trades_artisan', requiredQualIds: ['hc_auto_mechanics'], tagline: 'Erase bumper dents & lay glossy metallic paint.' },
  { id: 'plumber', sector: 'Trades', title: 'Master Plumber', workplace: 'Tshwane Emergency Plumbing', monthlySalary: 18000, hoursPerWeek: 44, minAge: 19, requiredMatric: 'NONE', requiredCourseId: 'course_trades_artisan', requiredQualIds: ['hc_construction_masonry'], tagline: 'Fix burst geysers in winter & earn high callout fees.' },
  { id: 'electrician', sector: 'Trades', title: 'Licensed Electrician', workplace: 'Gauteng Grid & Residential', monthlySalary: 22000, hoursPerWeek: 44, minAge: 19, requiredMatric: 'NONE', requiredCourseId: 'course_trades_artisan', requiredQualIds: ['hc_electrical_solar', 'dip_electrical_eng'], tagline: 'Wire homes, test breakers & restore safe power.' },
  { id: 'solar_installer', sector: 'Trades', title: 'Solar & Inverter Installer', workplace: 'SunPower Mzansi', monthlySalary: 26500, hoursPerWeek: 42, minAge: 19, requiredMatric: 'NONE', requiredCourseId: 'course_trades_artisan', requiredQualIds: ['hc_electrical_solar', 'dip_electrical_eng'], tagline: 'Install rooftop panels & beat Stage 6 load shedding permanently!' },
  { id: 'welder', sector: 'Trades', title: 'Coded Boiler & Welder', workplace: 'Vanderbijlpark Steel Works', monthlySalary: 29000, hoursPerWeek: 46, minAge: 20, requiredMatric: 'NONE', requiredCourseId: 'course_trades_artisan', requiredQualIds: ['hc_construction_masonry', 'dip_mechanical_mining'], tagline: 'High-heat structural steel welds for mines & bridges.' },
  { id: 'building_contractor', sector: 'Trades', title: 'Building Contractor', workplace: 'Centurion Estates Site', monthlySalary: 38000, hoursPerWeek: 48, minAge: 22, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_trades_artisan', requiredQualIds: ['dip_civil_eng', 'beng_civil'], tagline: 'Manage crews building double-storey houses from slab up.' },

  // 10. TRANSPORT & AVIATION (9 jobs)
  { id: 'uber_driver', sector: 'Transport', title: 'E-Hailing Driver', workplace: 'Pretoria & OR Tambo Routes', monthlySalary: 10500, isRandomPay: true, salaryRangeLabel: 'R7k–R16k/mo', hoursPerWeek: 48, minAge: 18, requiredMatric: 'FAILED', cleanRecordRequired: true, tagline: 'Airport trips, surge Friday nights & avoiding metered cabs.' },
  { id: 'taxi_driver', sector: 'Transport', title: 'Taxi Driver', workplace: 'Pretoria CBD Taxi Rank', monthlySalary: 9500, hoursPerWeek: 50, minAge: 18, requiredMatric: 'NONE', exConFriendly: true, tagline: 'Fast morning commutes across Pretoria and Mamelodi — hires ex-cons.' },
  { id: 'rank_marshal', sector: 'Transport', title: 'Taxi Rank Marshal', workplace: 'Marabastad & Noord Ranks', monthlySalary: 6800, hoursPerWeek: 46, minAge: 18, requiredMatric: 'NONE', exConFriendly: true, tagline: 'Organise taxi queues and load commuters — no criminal record block.' },
  { id: 'fleet_dispatcher', sector: 'Transport', title: 'Logistics Fleet Dispatcher', workplace: 'N1 Freight Hub', monthlySalary: 18500, hoursPerWeek: 42, minAge: 19, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_transport_pdp', requiredQualIds: ['dip_logistics_aviation', 'hc_retail_supply'], tagline: 'Route 40 trucks smoothly avoiding toll bottlenecks.' },
  { id: 'truck_driver', sector: 'Transport', title: 'Long-Haul Truck Driver', workplace: 'N3 Joburg–Durban Freight', monthlySalary: 24500, hoursPerWeek: 52, minAge: 21, requiredMatric: 'NONE', requiredCourseId: 'course_transport_pdp', cleanRecordRequired: true, tagline: 'Cross Van Reenen’s Pass in 18-wheelers keeping shelves full.' },
  { id: 'train_driver', sector: 'Transport', title: 'Gautrain / Rail Driver', workplace: 'Midrand Rail Control', monthlySalary: 31000, hoursPerWeek: 40, minAge: 21, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_transport_pdp', cleanRecordRequired: true, tagline: 'Pilot sleek express commuter trains at 160km/h.' },
  { id: 'drone_pilot', sector: 'Transport', title: 'Commercial Drone Pilot', workplace: 'SACAA Survey & Media', monthlySalary: 28000, hoursPerWeek: 36, minAge: 20, requiredMatric: 'DIPLOMA', requiredQualIds: ['dip_logistics_aviation', 'hc_it_support'], tagline: 'Map mines, farms & film aerial cinema shots.' },
  { id: 'racing_instructor', sector: 'Transport', title: 'Track Racing Instructor', workplace: 'Kyalami Circuit', monthlySalary: 35000, hoursPerWeek: 38, minAge: 21, requiredMatric: 'DIPLOMA', tagline: 'Coach apex lines inside screaming V8 sports cars.' },
  { id: 'airline_pilot', sector: 'Transport', title: 'Commercial Airline Pilot', workplace: 'OR Tambo International', monthlySalary: 88000, hoursPerWeek: 42, minAge: 23, requiredMatric: 'BACHELOR', requiredCourseId: 'course_engineering', requiredQualIds: ['beng_mechanical_aero', 'dip_logistics_aviation', 'msc_engineering'], requiredSmarts: 74, cleanRecordRequired: true, progressionRanks: ['First Officer', 'Senior Boeing Captain'], tagline: 'Fly domestic & international skies above the clouds.' },
  { id: 'taxi_boss', sector: 'Transport', title: 'Taxi Boss / Fleet Owner', workplace: 'Soweto–JHB, Alex–Sandton & Durban Ranks', monthlySalary: 32000, isRandomPay: true, salaryRangeLabel: 'R20k–R95k/mo', hoursPerWeek: 46, minAge: 20, requiredMatric: 'NONE', exConFriendly: true, progressionRanks: ['Quantum Owner', 'Association Route Boss', 'Fleet Kingpin'], tagline: 'Own Toyota Quantums, run peak routes, handle rank wars & petrol hikes.' },

  // 11. SPORT (8 jobs)
  { id: 'soccer_ref', sector: 'Sport', title: 'Football Referee', workplace: 'SAFA Regional League', monthlySalary: 0, salaryRangeLabel: 'R350–R18k/match', hoursPerWeek: 12, minAge: 18, requiredMatric: 'NONE', cleanRecordRequired: true, requiredSmarts: 40, tagline: 'Start in SAFA Regional League (R350/match, R1,500 course). Climb to ABC Motsepe & Betway PSL.' },
  { id: 'personal_trainer', sector: 'Sport', title: 'Personal Fitness Coach', workplace: 'Virgin Active Menlyn', monthlySalary: 14000, hoursPerWeek: 36, minAge: 18, requiredMatric: 'NONE', requiredCourseId: 'course_sports_science', requiredQualIds: ['hc_fitness_pdp', 'dip_sport_exercise'], tagline: 'Push clients through burpees & transformation goals.' },
  { id: 'youth_coach', sector: 'Sport', title: 'Youth Academy Coach', workplace: 'Pretoria Development Academy', monthlySalary: 17500, hoursPerWeek: 38, minAge: 19, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_sports_science', requiredQualIds: ['dip_sport_exercise', 'bach_sport_tourism'], tagline: 'Spot raw township talent and teach discipline.' },
  { id: 'sports_scientist', sector: 'Sport', title: 'High Performance Biomechanist', workplace: 'Springbok / PSL Lab', monthlySalary: 42000, hoursPerWeek: 40, minAge: 23, requiredMatric: 'BACHELOR', requiredQualIds: ['hon_sport_science', 'msc_sport_tourism', 'phd_sport_biomech'], requiredSmarts: 74, tagline: 'Requires Sport Honours/Masters/PhD. Optimize national athletes.' },
  { id: 'marathon_runner', sector: 'Sport', title: 'Sponsored Long-Distance Athlete', workplace: 'Comrades & Two Oceans Circuit', monthlySalary: 22000, isRandomPay: true, salaryRangeLabel: 'R10k–R45k/mo', hoursPerWeek: 35, minAge: 18, requiredMatric: 'NONE', tagline: 'Dawn road runs for podium cheques & shoe sponsors.' },
  { id: 'rugby_player', sector: 'Sport', title: 'Provincial Rugby Player', workplace: 'Loftus Versfeld Stadium', monthlySalary: 54000, hoursPerWeek: 38, minAge: 18, requiredMatric: 'SPECIAL', tagline: 'Hard tackles under floodlights chasing Currie Cup glory!' },
  { id: 'cricket_pro', sector: 'Sport', title: 'Franchise Cricket Pro', workplace: 'SuperSport Park Centurion', monthlySalary: 58000, hoursPerWeek: 36, minAge: 18, requiredMatric: 'SPECIAL', tagline: 'Smash sixes and bowl 145km/h rockets in SA20!' },
  { id: 'soccer_player', sector: 'Sport', title: 'Pro Soccer Player', workplace: 'Premier Soccer League Club', monthlySalary: 68000, isRandomPay: true, salaryRangeLabel: 'R45k–R140k/mo', hoursPerWeek: 36, minAge: 18, requiredMatric: 'SPECIAL', progressionRanks: ['Club Starter', 'Bafana Star', 'European Transfer'], tagline: 'Play under floodlights for massive wages & crowds!' },

  // 12. AGRICULTURE & MINING (9 jobs)
  { id: 'farm_hand', sector: 'Agriculture', title: 'Farm Work Labourer', workplace: 'Cullinan Citrus Farms', monthlySalary: 4800, hoursPerWeek: 45, minAge: 18, requiredMatric: 'NONE', exConFriendly: true, tagline: 'Harvest fresh oranges under crisp open skies — hires ex-cons.' },
  { id: 'tractor_op', sector: 'Agriculture', title: 'Tractor & Harvester Operator', workplace: 'Mpumalanga Maize Belt', monthlySalary: 10500, hoursPerWeek: 45, minAge: 18, requiredMatric: 'FAILED', tagline: 'Plough golden rows from sunrise to dusk.' },
  { id: 'poultry_mgr', sector: 'Agriculture', title: 'Poultry Unit Supervisor', workplace: 'Brits Commercial Farms', monthlySalary: 14500, hoursPerWeek: 44, minAge: 19, requiredMatric: 'NONE', requiredCourseId: 'course_agric_ranger', requiredQualIds: ['hc_crop_farming', 'dip_agriculture_wildlife'], tagline: 'Manage brooders, feed schedules & clean coops.' },
  { id: 'game_ranger', sector: 'Agriculture', title: 'Conservation Game Ranger', workplace: 'Greater Kruger Reserves', monthlySalary: 21000, hoursPerWeek: 48, minAge: 19, requiredMatric: 'NONE', requiredCourseId: 'course_agric_ranger', requiredQualIds: ['dip_agriculture_wildlife', 'hon_conservation'], cleanRecordRequired: true, tagline: 'Track rhinos at dawn & stop poachers cold.' },
  { id: 'winemaker', sector: 'Agriculture', title: 'Cellar Winemaker', workplace: 'Stellenbosch Estates', monthlySalary: 32000, hoursPerWeek: 42, minAge: 21, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_agric_ranger', requiredQualIds: ['dip_agriculture_wildlife', 'bach_agric_vet'], tagline: 'Craft award-winning Pinotage for export.' },
  { id: 'agronomist', sector: 'Agriculture', title: 'Soil Agronomist', workplace: 'Free State Agri Advisory', monthlySalary: 36000, hoursPerWeek: 40, minAge: 22, requiredMatric: 'BACHELOR', requiredCourseId: 'course_agric_ranger', requiredQualIds: ['bach_agric_vet', 'hon_agronomy', 'msc_agri_bio'], tagline: 'Boost crop yields and smart irrigation across droughts.' },
  { id: 'farm_manager', sector: 'Agriculture', title: 'Commercial Farm Manager', workplace: 'Limpopo Macadamia Estate', monthlySalary: 46000, hoursPerWeek: 48, minAge: 23, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_agric_ranger', requiredQualIds: ['dip_agriculture_wildlife', 'bach_agric_vet', 'hon_agronomy'], tagline: 'Run export harvests, tractors & 80 farm staff.' },
  { id: 'veterinarian', sector: 'Agriculture', title: 'Veterinarian', workplace: 'Onderstepoort Vet Clinic', monthlySalary: 52000, hoursPerWeek: 42, minAge: 23, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_agric_vet', 'msc_agri_bio'], requiredSmarts: 72, cleanRecordRequired: true, progressionRanks: ['Wildlife Vet', 'Chief Veterinary Surgeon'], tagline: 'Treat pets, farm livestock & Kruger wildlife.' },
  { id: 'mine_manager', sector: 'Agriculture', title: 'Platinum Mine Operations Manager', workplace: 'Rustenburg Deep Shaft', monthlySalary: 82000, hoursPerWeek: 50, minAge: 26, requiredMatric: 'BACHELOR', requiredQualIds: ['dip_mechanical_mining', 'beng_mechanical_aero', 'msc_engineering'], requiredSmarts: 74, cleanRecordRequired: true, tagline: 'Lead deep-level safety, ventilation & mineral output.' },

  // 13. TECHNOLOGY & ENGINEERING (10 jobs)
  { id: 'it_helpdesk', sector: 'Technology', title: 'IT Helpdesk Technician', workplace: 'Centurion Office Towers', monthlySalary: 13500, hoursPerWeek: 40, minAge: 18, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_it_support', 'hc_web_coding', 'dip_software_dev'], tagline: '"Have you tried switching it off and on again?"' },
  { id: 'qa_tester', sector: 'Technology', title: 'Software QA Tester', workplace: 'Pretoria App Studio', monthlySalary: 19000, hoursPerWeek: 40, minAge: 18, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_web_coding', 'dip_software_dev', 'bsc_comp_sci'], tagline: 'Break apps before payday Friday so devs panic!' },
  { id: 'ux_designer', sector: 'Technology', title: 'UI / UX Product Designer', workplace: 'Rosebank Digital Agency', monthlySalary: 28000, hoursPerWeek: 40, minAge: 19, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_it_bootcamp', requiredQualIds: ['hc_web_coding', 'dip_software_dev', 'bsc_comp_sci'], tagline: 'Design silky mobile banking apps South Africans love.' },
  { id: 'data_analyst', sector: 'Technology', title: 'Data & BI Analyst', workplace: 'Midrand Telecom HQ', monthlySalary: 34000, hoursPerWeek: 40, minAge: 20, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_it_bootcamp', requiredQualIds: ['bsc_data_ai', 'bsc_comp_sci', 'hon_cyber_data', 'msc_comp_sci'], tagline: 'Turn millions of transactions into smart strategy.' },
  { id: 'software_dev', sector: 'Technology', title: 'Software Developer', workplace: 'Menlyn Fintech Studio', monthlySalary: 42000, hoursPerWeek: 40, minAge: 19, requiredMatric: 'BACHELOR', requiredCourseId: 'course_it_bootcamp', requiredQualIds: ['dip_software_dev', 'bsc_comp_sci', 'hon_comp_sci', 'msc_comp_sci'], progressionRanks: ['Senior Software Engineer', 'Principal Architect'], tagline: 'Ship banking & AI apps with solar inverter Wi-Fi.' },
  { id: 'cyber_analyst', sector: 'Technology', title: 'Cybersecurity Analyst', workplace: 'Sandton Banking SOC', monthlySalary: 48000, hoursPerWeek: 42, minAge: 20, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_it_bootcamp', requiredQualIds: ['dip_cybersecurity', 'bsc_cyber_info', 'hon_cyber_data', 'phd_cyber_data'], cleanRecordRequired: true, tagline: 'Defend banks from phishing gangs & hackers 24/7.' },
  { id: 'engineer', sector: 'Technology', title: 'Civil & Solar Engineer', workplace: 'Gauteng Infrastructure Projects', monthlySalary: 46000, hoursPerWeek: 44, minAge: 21, requiredMatric: 'BACHELOR', requiredCourseId: 'course_engineering', requiredQualIds: ['beng_civil', 'beng_electrical_solar', 'hon_structural_energy', 'msc_engineering', 'phd_civil_infra'], progressionRanks: ['Lead Project Engineer', 'Chief Infrastructure Director'], tagline: 'Design bridges, dams & megawatt solar grids.' },
  { id: 'grid_architect', sector: 'Technology', title: 'National Renewable Grid Architect', workplace: 'Eskom Transmission / IPP Office', monthlySalary: 74000, hoursPerWeek: 46, minAge: 25, requiredMatric: 'BACHELOR', requiredQualIds: ['beng_electrical_solar', 'hon_structural_energy', 'msc_engineering', 'phd_civil_infra'], requiredSmarts: 78, cleanRecordRequired: true, tagline: 'Design utility solar + battery plants ending load shedding.' },
  { id: 'ai_scientist', sector: 'Technology', title: 'Principal AI Research Scientist', workplace: 'Cape Town DeepTech Lab', monthlySalary: 96000, hoursPerWeek: 44, minAge: 25, requiredMatric: 'BACHELOR', requiredQualIds: ['msc_comp_sci', 'phd_computer_science', 'phd_cyber_data'], requiredSmarts: 84, cleanRecordRequired: true, tagline: 'Requires MSc/PhD in Computer Science. Train African LLMs.' },
  { id: 'cto_exec', sector: 'Technology', title: 'Chief Technology Officer', workplace: 'Cape Town Tech Unicorn', monthlySalary: 92000, hoursPerWeek: 50, minAge: 25, requiredMatric: 'BACHELOR', requiredCourseId: 'course_it_bootcamp', requiredQualIds: ['hon_comp_sci', 'msc_comp_sci', 'phd_computer_science', 'msc_mba'], requiredSmarts: 82, cleanRecordRequired: true, tagline: 'Steer 150 engineers scaling African fintech globally.' },

  // 14. HOSPITALITY & COMMUNITY (10 jobs)
  { id: 'barista_waiter', sector: 'Hospitality', title: 'Barista & Waiter', workplace: 'Hazelwood Bistro', monthlySalary: 7200, isRandomPay: true, salaryRangeLabel: 'R5k–R11k/mo', hoursPerWeek: 40, minAge: 18, requiredMatric: 'NONE', tagline: 'Pull espresso shots & earn weekend table tips.' },
  { id: 'hotel_reception', sector: 'Hospitality', title: 'Hotel Front Desk Host', workplace: 'Sandton Sun Suites', monthlySalary: 11500, hoursPerWeek: 42, minAge: 18, requiredMatric: 'NONE', requiredCourseId: 'course_hospitality', requiredQualIds: ['hc_hospitality_barista', 'dip_hospitality_hotel'], tagline: 'Check in VIP guests and smooth travel stress.' },
  { id: 'sous_chef', sector: 'Hospitality', title: 'Grill & Sous Chef', workplace: 'Time Square Kitchen', monthlySalary: 17500, hoursPerWeek: 48, minAge: 19, requiredMatric: 'NONE', requiredCourseId: 'course_hospitality', requiredQualIds: ['hc_hospitality_barista', 'dip_hospitality_hotel'], tagline: 'Sear steaks cleanly through Friday night chaos.' },
  { id: 'head_chef', sector: 'Hospitality', title: 'Executive Head Chef', workplace: 'Sandton Rooftop Dining', monthlySalary: 32000, hoursPerWeek: 50, minAge: 22, requiredMatric: 'NONE', requiredCourseId: 'course_hospitality', requiredQualIds: ['dip_hospitality_hotel'], tagline: 'Command a buzzing brigade plating luxury Mzansi fusion.' },
  { id: 'safari_guide', sector: 'Hospitality', title: 'Luxury Safari Field Guide', workplace: 'Sabi Sands Private Lodge', monthlySalary: 26000, isRandomPay: true, salaryRangeLabel: 'R18k–R40k/mo', hoursPerWeek: 45, minAge: 20, requiredMatric: 'NONE', requiredCourseId: 'course_hospitality', requiredQualIds: ['dip_hospitality_hotel', 'dip_agriculture_wildlife', 'bach_sport_tourism'], tagline: 'Lead dawn 4x4 leopard drives with huge dollar tips!' },
  { id: 'lodge_manager', sector: 'Hospitality', title: '5-Star Hotel General Manager', workplace: 'Umhlanga / Sandton Resort', monthlySalary: 42000, hoursPerWeek: 48, minAge: 24, requiredMatric: 'DIPLOMA', requiredCourseId: 'course_hospitality', requiredQualIds: ['dip_hospitality_hotel', 'bach_sport_tourism', 'msc_sport_tourism'], cleanRecordRequired: true, tagline: 'Run luxury suites, weddings & international guests.' },
  { id: 'community_health', sector: 'Community', title: 'Community Health Worker', workplace: 'Mamelodi Outreach Clinic', monthlySalary: 9500, hoursPerWeek: 38, minAge: 18, requiredMatric: 'DIPLOMA', requiredQualIds: ['hc_auxiliary_nursing', 'hon_public_health'], tagline: 'Home visits checking blood pressure & medicine deliveries.' },
  { id: 'youth_mentor', sector: 'Community', title: 'Youth Centre Mentor', workplace: 'Soweto Community Hall', monthlySalary: 11000, hoursPerWeek: 36, minAge: 19, requiredMatric: 'DIPLOMA', tagline: 'Keep teens off corners with music, sports & homework help.' },
  { id: 'sangoma', sector: 'Community', title: 'Sangoma / Traditional Healer', workplace: 'Indumba & Community Practice', monthlySalary: 14500, isRandomPay: true, salaryRangeLabel: 'R8k–R45k/mo', hoursPerWeek: 34, minAge: 18, requiredMatric: 'NONE', progressionRanks: ['Thwasa Initiate', 'Practising Sangoma', 'Respected Gogo'], tagline: 'Train with Gogo, throw bones, heal clients & guard against fake-healer scandals.' },
  { id: 'pastor_prophet', sector: 'Community', title: 'Pastor / Prophet', workplace: 'Garage Church to TV Ministry', monthlySalary: 16000, isRandomPay: true, salaryRangeLabel: 'Tithes & TV Offerings', hoursPerWeek: 36, minAge: 19, requiredMatric: 'NONE', progressionRanks: ['Garage Pastor', 'Tent Revival Leader', 'TV Channel Prophet'], tagline: 'Grow congregation, collect tithes, launch TV channel — beware offering scandals.' },
  { id: 'social_worker', sector: 'Community', title: 'Registered Social Worker', workplace: 'Gauteng Social Development', monthlySalary: 21000, hoursPerWeek: 42, minAge: 21, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_ba_psychology', 'hon_psychology'], cleanRecordRequired: true, tagline: 'Protect vulnerable kids & connect families to support.' },
  { id: 'ngo_director', sector: 'Community', title: 'NGO Program Coordinator', workplace: 'Mzansi Youth Foundation', monthlySalary: 31000, hoursPerWeek: 40, minAge: 22, requiredMatric: 'BACHELOR', requiredQualIds: ['bach_polsci_gov', 'hon_public_policy', 'hon_public_health'], tagline: 'Secure bursary grants feeding thousands across provinces.' },

  // 15. CRIMINAL & SYNDICATE PROGRESSION (14 jobs - Fictional consequences)
  { id: 'street_hustler_boss', sector: 'Criminal', title: 'Street Hustler (Own Boss)', workplace: 'Self-Employed Street Corner', monthlySalary: 4200, isRandomPay: true, salaryRangeLabel: 'Self-Employed R/mo', hoursPerWeek: 24, minAge: 14, requiredMatric: 'NONE', requiredStreetCred: 0, progressionRanks: ['Phone Snatcher', 'Street Seller', 'Hustler Boss'], tagline: 'Start solo with NO boss! Build your own Street Hustle / Criminal Company.' },
  { id: 'street_pickpocket', sector: 'Criminal', title: 'Pickpocket Runner', workplace: 'CBD Crowds & Ranks', monthlySalary: 5500, isRandomPay: true, salaryRangeLabel: 'R2k–R9k/mo', hoursPerWeek: 24, minAge: 16, requiredMatric: 'NONE', requiredStreetCred: 20, tagline: 'Fictional risky street pickpocketing. High mob & SAPS risk.' },
  { id: 'dealer', sector: 'Criminal', title: 'Corner Street Dealer', workplace: 'Township Side Streets', monthlySalary: 13500, isRandomPay: true, salaryRangeLabel: 'R7k–R22k/mo', hoursPerWeek: 30, minAge: 18, requiredMatric: 'NONE', requiredStreetCred: 35, tagline: 'High-risk corner hustle (Needs Street Cred 35%+).' },
  { id: 'weed_dealer', sector: 'Criminal', title: 'Weed Dealer', workplace: 'Corners, Ranks & Student Pads', monthlySalary: 16500, isRandomPay: true, salaryRangeLabel: 'R9k–R28k/mo', hoursPerWeek: 28, minAge: 18, requiredMatric: 'NONE', requiredStreetCred: 40, tagline: 'Steady high-demand herb bags (Low heat +5, steady clientele).' },
  { id: 'car_thief', sector: 'Criminal', title: 'Hijacker / Car Thief (Chop-Shop Crew)', workplace: 'Hidden Backlot Chop-Shop', monthlySalary: 25000, isRandomPay: true, salaryRangeLabel: 'R15k–R42k/mo', hoursPerWeek: 32, minAge: 18, requiredMatric: 'NONE', requiredStreetCred: 48, tagline: 'Boost Polo Vivos & luxury SUVs at night (Severe SAPS & tracker risk).' },
  { id: 'house_robber', sector: 'Criminal', title: 'House Robber', workplace: 'Estate & Suburb Night Crew', monthlySalary: 24000, isRandomPay: true, salaryRangeLabel: 'R12k–R45k/mo', hoursPerWeek: 28, minAge: 18, requiredMatric: 'NONE', requiredStreetCred: 50, tagline: 'Break into empty houses for electronics & safes (Armed security risk).' },
  { id: 'tik_dealer', sector: 'Criminal', title: 'Tik / Crystal Dealer', workplace: 'Backstreet Trap Houses', monthlySalary: 32000, isRandomPay: true, salaryRangeLabel: 'R20k–R52k/mo', hoursPerWeek: 34, minAge: 18, requiredMatric: 'NONE', requiredStreetCred: 55, tagline: 'High-profit crystal trade with violent rivals & Heat +20 risk.' },
  { id: 'smuggler_runner', sector: 'Criminal', title: 'Cartel Runner', workplace: 'N1 & N4 Night Routes', monthlySalary: 28000, isRandomPay: true, salaryRangeLabel: 'R18k–R46k/mo', hoursPerWeek: 32, minAge: 18, requiredMatric: 'NONE', requiredStreetCred: 58, tagline: 'Underground supply runs dodging SAPS roadblocks.' },
  { id: 'cocaine_dealer', sector: 'Criminal', title: 'Cocaine Dealer', workplace: 'Sandton VIP Clubs & Penthouses', monthlySalary: 46000, isRandomPay: true, salaryRangeLabel: 'R30k–R80k/mo', hoursPerWeek: 30, minAge: 20, requiredMatric: 'NONE', requiredStreetCred: 66, tagline: 'VIP white powder clientele (Massive money, Heat +35 Hawks risk).' },
  { id: 'syndicate_enforcer', sector: 'Criminal', title: 'Syndicate Enforcer', workplace: 'Turf Protection Units', monthlySalary: 36000, hoursPerWeek: 35, minAge: 19, requiredMatric: 'NONE', requiredStreetCred: 68, tagline: 'Heavy debt collection & turf protection (Deadly rivalry risk).' },
  { id: 'cartel_supplier', sector: 'Criminal', title: 'Cartel Supplier', workplace: 'Cross-Border Bulk Warehouses', monthlySalary: 68000, isRandomPay: true, salaryRangeLabel: 'R45k–R125k/mo', hoursPerWeek: 34, minAge: 21, requiredMatric: 'NONE', requiredStreetCred: 75, tagline: 'Wholesale bulk supply to dealers across Gauteng.' },
  { id: 'hitman', sector: 'Criminal', title: 'Underworld Hitman', workplace: 'Secret Syndicate Contracts', monthlySalary: 58000, isRandomPay: true, salaryRangeLabel: 'R35k–R110k/mo', hoursPerWeek: 25, minAge: 21, requiredMatric: 'NONE', requiredStreetCred: 75, tagline: 'High-risk fictional contract hits. Extreme death, SAPS & betrayal risk.' },
  { id: 'atm_bomber', sector: 'Criminal', title: 'ATM Bomber', workplace: 'Midnight Petrol Station Vaults', monthlySalary: 78000, isRandomPay: true, salaryRangeLabel: 'R40k–R145k/mo', hoursPerWeek: 20, minAge: 21, requiredMatric: 'NONE', requiredStreetCred: 80, tagline: 'Explosives & dye-pack cash raids (Extreme SAPS Tactical Unit & injury risk).' },
  { id: 'heist_planner', sector: 'Criminal', title: 'Underworld Mastermind', workplace: 'Backroom Vault Maps', monthlySalary: 62000, isRandomPay: true, salaryRangeLabel: 'R35k–R95k/mo', hoursPerWeek: 30, minAge: 21, requiredMatric: 'NONE', requiredStreetCred: 80, requiredSmarts: 60, tagline: 'Coordinate syndicate crews (Extreme SAPS Task Team heat).' },
  { id: 'gang_boss', sector: 'Criminal', title: 'Syndicate Gang Boss', workplace: 'Mzansi Crime Empire', monthlySalary: 95000, isRandomPay: true, salaryRangeLabel: 'R55k–R180k/mo', hoursPerWeek: 35, minAge: 22, requiredMatric: 'NONE', requiredStreetCred: 88, progressionRanks: ['City Don', 'National Syndicate Kingpin'], tagline: 'Command street corners & syndicates. Rival hits & prison always loom.' },
];

export function getCourseById(id?: string): CourseDef | undefined {
  return SA_COURSES.find((c) => c.id === id);
}

export function isExConFriendlyJob(job: { id: string; title: string; exConFriendly?: boolean }): boolean {
  if (job.exConFriendly) return true;
  return /car wash|construction|painter|taxi driver|rank marshal|farm work|piece job/i.test(job.title);
}

export function isNeverExConJob(
  job: { id: string; title: string; sector?: string; neverExCon?: boolean }
): boolean {
  if (job.neverExCon) return true;
  if (job.sector === 'Politics' || job.sector === 'Public Service' || job.sector === 'Education') {
    return true;
  }
  return /police|traffic officer|detective|hawks|security|bank|cashier|teacher|educator|principal|professor|government|municipal|minister|mayor|president|councillor|prosecutor|magistrate|judge/i.test(
    job.title
  );
}
