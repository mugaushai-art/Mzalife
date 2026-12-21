export type BusinessSector =
  | 'Township Food & Beverage'
  | 'Personal Services'
  | 'Retail'
  | 'Media & Digital'
  | 'Tech & Software'
  | 'Logistics & Transport'
  | 'Real Estate'
  | 'Agriculture'
  | 'Manufacturing'
  | 'Energy & Trades'
  | 'Health & Wellness Services';

export type OwnershipStructure =
  | 'sole_proprietorship'
  | 'partnership'
  | 'pty_ltd'
  | 'cooperative'
  | 'scalable_startup';

export interface OwnershipStructureDef {
  id: OwnershipStructure;
  name: string;
  taxRate: number;
  maxFounderEquityPct: number;
  setupFeeZar: number;
  liabilityLabel: string;
  canRaiseVc: boolean;
  canBidGovTenders: boolean;
}

export const OWNERSHIP_STRUCTURES: OwnershipStructureDef[] = [
  {
    id: 'sole_proprietorship',
    name: 'Sole Proprietorship',
    taxRate: 0.18,
    maxFounderEquityPct: 100,
    setupFeeZar: 0,
    liabilityLabel: 'Unlimited personal liability',
    canRaiseVc: false,
    canBidGovTenders: false,
  },
  {
    id: 'partnership',
    name: 'Partnership',
    taxRate: 0.22,
    maxFounderEquityPct: 50,
    setupFeeZar: 650,
    liabilityLabel: 'Shared partner liability',
    canRaiseVc: false,
    canBidGovTenders: true,
  },
  {
    id: 'pty_ltd',
    name: 'Private Company (Pty) Ltd',
    taxRate: 0.27,
    maxFounderEquityPct: 100,
    setupFeeZar: 1750,
    liabilityLabel: 'Limited corporate liability (CIPC)',
    canRaiseVc: true,
    canBidGovTenders: true,
  },
  {
    id: 'cooperative',
    name: 'Worker / Community Co-op',
    taxRate: 0.15,
    maxFounderEquityPct: 35,
    setupFeeZar: 900,
    liabilityLabel: 'Member-owned dividend pool',
    canRaiseVc: false,
    canBidGovTenders: true,
  },
  {
    id: 'scalable_startup',
    name: 'Scalable Tech Startup (Pty) Ltd',
    taxRate: 0.27,
    maxFounderEquityPct: 85,
    setupFeeZar: 3200,
    liabilityLabel: 'ESOP & VC cap-table ready',
    canRaiseVc: true,
    canBidGovTenders: true,
  },
];

export interface VentureCatalogDef {
  id: string;
  name: string;
  sector: BusinessSector;
  emoji: string;
  startupCapitalZar: number;
  monthlyRevenueBaseZar: number;
  monthlyOpexBaseZar: number;
  weeklyFounderHours: number;
  minSmarts: number;
  tenderEligible: boolean;
  nonDoctorNote?: string;
}

export const VENTURES_50_CATALOG: VentureCatalogDef[] = [
  // Township Food & Beverage (5)
  { id: 'v_spaza', name: 'Corner Spaza & Airtime Hub', sector: 'Township Food & Beverage', emoji: '🏪', startupCapitalZar: 18000, monthlyRevenueBaseZar: 22000, monthlyOpexBaseZar: 14500, weeklyFounderHours: 36, minSmarts: 25, tenderEligible: false },
  { id: 'v_kota', name: 'Loaded Kota & Bunny Chow Stand', sector: 'Township Food & Beverage', emoji: '🥪', startupCapitalZar: 14000, monthlyRevenueBaseZar: 19500, monthlyOpexBaseZar: 11800, weeklyFounderHours: 32, minSmarts: 25, tenderEligible: false },
  { id: 'v_shisanyama', name: 'Weekend Shisanyama & Grill', sector: 'Township Food & Beverage', emoji: '🥩', startupCapitalZar: 65000, monthlyRevenueBaseZar: 68000, monthlyOpexBaseZar: 44000, weeklyFounderHours: 38, minSmarts: 32, tenderEligible: false },
  { id: 'v_catering', name: 'Event & Corporate Catering Co.', sector: 'Township Food & Beverage', emoji: '🍲', startupCapitalZar: 38000, monthlyRevenueBaseZar: 46000, monthlyOpexBaseZar: 28000, weeklyFounderHours: 30, minSmarts: 38, tenderEligible: true },
  { id: 'v_coffee_van', name: 'Mobile Artisan Coffee Van', sector: 'Township Food & Beverage', emoji: '☕', startupCapitalZar: 85000, monthlyRevenueBaseZar: 54000, monthlyOpexBaseZar: 31000, weeklyFounderHours: 28, minSmarts: 40, tenderEligible: false },

  // Personal Services (5)
  { id: 'v_salon', name: 'Braids & Hair Styling Studio', sector: 'Personal Services', emoji: '💇‍♀️', startupCapitalZar: 28000, monthlyRevenueBaseZar: 34000, monthlyOpexBaseZar: 19000, weeklyFounderHours: 34, minSmarts: 30, tenderEligible: false },
  { id: 'v_barber', name: 'Executive Barber Lounge', sector: 'Personal Services', emoji: '💈', startupCapitalZar: 24000, monthlyRevenueBaseZar: 29000, monthlyOpexBaseZar: 15500, weeklyFounderHours: 32, minSmarts: 28, tenderEligible: false },
  { id: 'v_nails', name: 'Nail Tech & Lash Studio', sector: 'Personal Services', emoji: '💅', startupCapitalZar: 21000, monthlyRevenueBaseZar: 27000, monthlyOpexBaseZar: 14000, weeklyFounderHours: 30, minSmarts: 30, tenderEligible: false },
  { id: 'v_carwash', name: 'Valet & Car Wash Lounge', sector: 'Personal Services', emoji: '🚿', startupCapitalZar: 42000, monthlyRevenueBaseZar: 44000, monthlyOpexBaseZar: 26000, weeklyFounderHours: 34, minSmarts: 30, tenderEligible: false },
  { id: 'v_laundry', name: 'Coin & Commercial Laundry', sector: 'Personal Services', emoji: '🧺', startupCapitalZar: 75000, monthlyRevenueBaseZar: 56000, monthlyOpexBaseZar: 33000, weeklyFounderHours: 24, minSmarts: 36, tenderEligible: true },

  // Retail (5)
  { id: 'v_sneakers', name: 'Streetwear & Sneaker Boutique', sector: 'Retail', emoji: '👟', startupCapitalZar: 95000, monthlyRevenueBaseZar: 82000, monthlyOpexBaseZar: 54000, weeklyFounderHours: 30, minSmarts: 42, tenderEligible: false },
  { id: 'v_boutique', name: 'Local Fashion Clothing Store', sector: 'Retail', emoji: '👗', startupCapitalZar: 72000, monthlyRevenueBaseZar: 64000, monthlyOpexBaseZar: 41000, weeklyFounderHours: 30, minSmarts: 40, tenderEligible: true },
  { id: 'v_repair', name: 'Phone & Laptop Repair Lab', sector: 'Retail', emoji: '📱', startupCapitalZar: 32000, monthlyRevenueBaseZar: 41000, monthlyOpexBaseZar: 22000, weeklyFounderHours: 32, minSmarts: 48, tenderEligible: true },
  { id: 'v_autoparts', name: 'Taxi & Auto Spares Depot', sector: 'Retail', emoji: '🔧', startupCapitalZar: 140000, monthlyRevenueBaseZar: 122000, monthlyOpexBaseZar: 84000, weeklyFounderHours: 35, minSmarts: 45, tenderEligible: true },
  { id: 'v_hardware', name: 'Community Hardware & Paint Yard', sector: 'Retail', emoji: '🔨', startupCapitalZar: 185000, monthlyRevenueBaseZar: 155000, monthlyOpexBaseZar: 108000, weeklyFounderHours: 34, minSmarts: 46, tenderEligible: true },

  // Media & Digital (5)
  { id: 'v_podcast', name: 'Podcast & Creator Production House', sector: 'Media & Digital', emoji: '🎙️', startupCapitalZar: 58000, monthlyRevenueBaseZar: 49000, monthlyOpexBaseZar: 28000, weeklyFounderHours: 26, minSmarts: 46, tenderEligible: false },
  { id: 'v_photo', name: 'Commercial Photography Studio', sector: 'Media & Digital', emoji: '📸', startupCapitalZar: 45000, monthlyRevenueBaseZar: 42000, monthlyOpexBaseZar: 21000, weeklyFounderHours: 26, minSmarts: 42, tenderEligible: true },
  { id: 'v_print', name: 'Signage, T-Shirt & Tender Printing', sector: 'Media & Digital', emoji: '🖨️', startupCapitalZar: 88000, monthlyRevenueBaseZar: 74000, monthlyOpexBaseZar: 46000, weeklyFounderHours: 30, minSmarts: 44, tenderEligible: true },
  { id: 'v_music_studio', name: 'Amapiano Mixing & Recording Studio', sector: 'Media & Digital', emoji: '🎛️', startupCapitalZar: 110000, monthlyRevenueBaseZar: 78000, monthlyOpexBaseZar: 45000, weeklyFounderHours: 28, minSmarts: 45, tenderEligible: false },
  { id: 'v_digital_agency', name: 'Social & Performance Marketing Agency', sector: 'Media & Digital', emoji: '📣', startupCapitalZar: 36000, monthlyRevenueBaseZar: 68000, monthlyOpexBaseZar: 36000, weeklyFounderHours: 32, minSmarts: 52, tenderEligible: true },

  // Tech & Software (7)
  { id: 'v_dev_agency', name: 'Custom Software & Mobile Dev House', sector: 'Tech & Software', emoji: '💻', startupCapitalZar: 65000, monthlyRevenueBaseZar: 135000, monthlyOpexBaseZar: 78000, weeklyFounderHours: 36, minSmarts: 64, tenderEligible: true },
  { id: 'v_web_studio', name: 'SME Web & E-Commerce Studio', sector: 'Tech & Software', emoji: '🌐', startupCapitalZar: 24000, monthlyRevenueBaseZar: 52000, monthlyOpexBaseZar: 24000, weeklyFounderHours: 28, minSmarts: 54, tenderEligible: true },
  { id: 'v_cyber_firm', name: 'POPIA & Cybersecurity Advisory', sector: 'Tech & Software', emoji: '🔐', startupCapitalZar: 130000, monthlyRevenueBaseZar: 185000, monthlyOpexBaseZar: 105000, weeklyFounderHours: 34, minSmarts: 70, tenderEligible: true },
  { id: 'v_saas', name: 'B2B Payroll & Cloud SaaS Platform', sector: 'Tech & Software', emoji: '☁️', startupCapitalZar: 160000, monthlyRevenueBaseZar: 195000, monthlyOpexBaseZar: 120000, weeklyFounderHours: 38, minSmarts: 70, tenderEligible: true },
  { id: 'v_ai_auto', name: 'Enterprise Workflow Automation', sector: 'Tech & Software', emoji: '⚙️', startupCapitalZar: 115000, monthlyRevenueBaseZar: 165000, monthlyOpexBaseZar: 95000, weeklyFounderHours: 35, minSmarts: 68, tenderEligible: true },
  { id: 'v_fintech', name: 'Instant Merchant Payments Fintech', sector: 'Tech & Software', emoji: '💳', startupCapitalZar: 280000, monthlyRevenueBaseZar: 290000, monthlyOpexBaseZar: 195000, weeklyFounderHours: 40, minSmarts: 74, tenderEligible: false },
  { id: 'v_ecommerce', name: 'Local Brands Online Marketplace', sector: 'Tech & Software', emoji: '🛍️', startupCapitalZar: 90000, monthlyRevenueBaseZar: 112000, monthlyOpexBaseZar: 72000, weeklyFounderHours: 34, minSmarts: 56, tenderEligible: false },

  // Logistics & Transport (4)
  { id: 'v_courier', name: 'Last-Mile Scooter & Van Couriers', sector: 'Logistics & Transport', emoji: '📦', startupCapitalZar: 150000, monthlyRevenueBaseZar: 138000, monthlyOpexBaseZar: 92000, weeklyFounderHours: 36, minSmarts: 46, tenderEligible: true },
  { id: 'v_trucking', name: 'N3 Corridor Freight & Trucking', sector: 'Logistics & Transport', emoji: '🚛', startupCapitalZar: 420000, monthlyRevenueBaseZar: 310000, monthlyOpexBaseZar: 215000, weeklyFounderHours: 36, minSmarts: 50, tenderEligible: true },
  { id: 'v_ehailing', name: 'Managed E-Hailing Vehicle Fleet', sector: 'Logistics & Transport', emoji: '🚕', startupCapitalZar: 260000, monthlyRevenueBaseZar: 145000, monthlyOpexBaseZar: 98000, weeklyFounderHours: 24, minSmarts: 42, tenderEligible: false },
  { id: 'v_coldchain', name: 'Cold-Chain Agri & Pharma Fleet', sector: 'Logistics & Transport', emoji: '❄️', startupCapitalZar: 380000, monthlyRevenueBaseZar: 275000, monthlyOpexBaseZar: 185000, weeklyFounderHours: 32, minSmarts: 54, tenderEligible: true },

  // Real Estate (4)
  { id: 'v_flats', name: 'Backyard Cottages & Rental Flats', sector: 'Real Estate', emoji: '🏘️', startupCapitalZar: 320000, monthlyRevenueBaseZar: 74000, monthlyOpexBaseZar: 26000, weeklyFounderHours: 14, minSmarts: 45, tenderEligible: false },
  { id: 'v_student_accom', name: 'NSFAS-Accredited Student Digz', sector: 'Real Estate', emoji: '🛏️', startupCapitalZar: 450000, monthlyRevenueBaseZar: 135000, monthlyOpexBaseZar: 62000, weeklyFounderHours: 20, minSmarts: 52, tenderEligible: true },
  { id: 'v_airbnb', name: 'Coastal & City Holiday Airbnb Portfolio', sector: 'Real Estate', emoji: '🏖️', startupCapitalZar: 360000, monthlyRevenueBaseZar: 110000, monthlyOpexBaseZar: 54000, weeklyFounderHours: 18, minSmarts: 48, tenderEligible: false },
  { id: 'v_propmgmt', name: 'Body Corporate & Property Management', sector: 'Real Estate', emoji: '🏢', startupCapitalZar: 95000, monthlyRevenueBaseZar: 105000, monthlyOpexBaseZar: 58000, weeklyFounderHours: 28, minSmarts: 55, tenderEligible: true },

  // Agriculture (4)
  { id: 'v_poultry', name: 'Free-Range Broiler & Egg Farm', sector: 'Agriculture', emoji: '🐔', startupCapitalZar: 90000, monthlyRevenueBaseZar: 95000, monthlyOpexBaseZar: 61000, weeklyFounderHours: 36, minSmarts: 40, tenderEligible: true },
  { id: 'v_hydroponics', name: 'Urban Tunnel Hydroponic Greens', sector: 'Agriculture', emoji: '🥬', startupCapitalZar: 120000, monthlyRevenueBaseZar: 92000, monthlyOpexBaseZar: 52000, weeklyFounderHours: 30, minSmarts: 50, tenderEligible: true },
  { id: 'v_dairy', name: 'Cooperative Dairy & Amasi Creamery', sector: 'Agriculture', emoji: '🥛', startupCapitalZar: 210000, monthlyRevenueBaseZar: 165000, monthlyOpexBaseZar: 110000, weeklyFounderHours: 34, minSmarts: 46, tenderEligible: true },
  { id: 'v_nursery', name: 'Indigenous Tree & Garden Nursery', sector: 'Agriculture', emoji: '🪴', startupCapitalZar: 55000, monthlyRevenueBaseZar: 54000, monthlyOpexBaseZar: 31000, weeklyFounderHours: 28, minSmarts: 38, tenderEligible: true },

  // Manufacturing (4)
  { id: 'v_garment', name: 'PPE & School Uniform Factory', sector: 'Manufacturing', emoji: '🧵', startupCapitalZar: 175000, monthlyRevenueBaseZar: 168000, monthlyOpexBaseZar: 115000, weeklyFounderHours: 36, minSmarts: 48, tenderEligible: true },
  { id: 'v_water', name: 'Purified Bottled Water Plant', sector: 'Manufacturing', emoji: '💧', startupCapitalZar: 195000, monthlyRevenueBaseZar: 158000, monthlyOpexBaseZar: 104000, weeklyFounderHours: 32, minSmarts: 48, tenderEligible: true },
  { id: 'v_bakery', name: 'Wholesale Loaf & Confectionery Bakery', sector: 'Manufacturing', emoji: '🥖', startupCapitalZar: 135000, monthlyRevenueBaseZar: 132000, monthlyOpexBaseZar: 88000, weeklyFounderHours: 38, minSmarts: 42, tenderEligible: true },
  { id: 'v_furniture', name: 'Custom Timber & Steel Furniture', sector: 'Manufacturing', emoji: '🪑', startupCapitalZar: 150000, monthlyRevenueBaseZar: 142000, monthlyOpexBaseZar: 96000, weeklyFounderHours: 35, minSmarts: 45, tenderEligible: true },

  // Energy & Trades (4)
  { id: 'v_solar', name: 'Residential & Commercial Solar EPC', sector: 'Energy & Trades', emoji: '☀️', startupCapitalZar: 165000, monthlyRevenueBaseZar: 215000, monthlyOpexBaseZar: 138000, weeklyFounderHours: 36, minSmarts: 56, tenderEligible: true },
  { id: 'v_electrical', name: 'Industrial Electrical & CoC Contracting', sector: 'Energy & Trades', emoji: '⚡', startupCapitalZar: 110000, monthlyRevenueBaseZar: 148000, monthlyOpexBaseZar: 92000, weeklyFounderHours: 34, minSmarts: 54, tenderEligible: true },
  { id: 'v_plumbing', name: 'Municipal & Borehole Plumbing Co.', sector: 'Energy & Trades', emoji: '🚰', startupCapitalZar: 95000, monthlyRevenueBaseZar: 125000, monthlyOpexBaseZar: 78000, weeklyFounderHours: 34, minSmarts: 48, tenderEligible: true },
  { id: 'v_construction', name: 'CIDB Civil & Building Contractors', sector: 'Energy & Trades', emoji: '🏗️', startupCapitalZar: 290000, monthlyRevenueBaseZar: 340000, monthlyOpexBaseZar: 245000, weeklyFounderHours: 38, minSmarts: 58, tenderEligible: true },

  // Health & Wellness Services (3)
  { id: 'v_gym', name: '24/7 Boxing & Strength Fitness Club', sector: 'Health & Wellness Services', emoji: '🏋️', startupCapitalZar: 180000, monthlyRevenueBaseZar: 142000, monthlyOpexBaseZar: 88000, weeklyFounderHours: 30, minSmarts: 44, tenderEligible: false, nonDoctorNote: 'Non-clinical fitness facility' },
  { id: 'v_spa', name: 'Holistic Wellness & Massage Spa', sector: 'Health & Wellness Services', emoji: '🧖', startupCapitalZar: 110000, monthlyRevenueBaseZar: 96000, monthlyOpexBaseZar: 58000, weeklyFounderHours: 28, minSmarts: 42, tenderEligible: false, nonDoctorNote: 'Non-clinical wellness service' },
  { id: 'v_medsupply', name: 'Hospital Consumables & PPE Supply', sector: 'Health & Wellness Services', emoji: '🩺', startupCapitalZar: 160000, monthlyRevenueBaseZar: 195000, monthlyOpexBaseZar: 132000, weeklyFounderHours: 32, minSmarts: 54, tenderEligible: true, nonDoctorNote: 'Logistics & supply only — no clinical practice' },
];

export interface PrivateInvestorDef {
  id: string;
  name: string;
  firmName: string;
  focusSectors: BusinessSector[];
  initialLiquidCapitalZar: number;
  maxSingleTicketZar: number;
  minEquityAskPct: number;
  riskAppetite: 'Conservative' | 'Balanced' | 'Aggressive';
}

export const SA_PRIVATE_INVESTORS: PrivateInvestorDef[] = [
  { id: 'inv_kgosi', name: 'Thabo Kgosi', firmName: 'Kgosi Family Industrial Trust', focusSectors: ['Energy & Trades', 'Manufacturing', 'Agriculture', 'Logistics & Transport'], initialLiquidCapitalZar: 4_500_000, maxSingleTicketZar: 1_200_000, minEquityAskPct: 18, riskAppetite: 'Conservative' },
  { id: 'inv_naidoo', name: 'Priya Naidoo', firmName: 'Horizon Tech & Fintech Ventures', focusSectors: ['Tech & Software', 'Media & Digital', 'Retail'], initialLiquidCapitalZar: 3_200_000, maxSingleTicketZar: 950_000, minEquityAskPct: 15, riskAppetite: 'Aggressive' },
  { id: 'inv_vanzyl', name: 'Willem van Zyl', firmName: 'Cape Peninsula Property Capital', focusSectors: ['Real Estate', 'Agriculture', 'Energy & Trades'], initialLiquidCapitalZar: 5_000_000, maxSingleTicketZar: 1_500_000, minEquityAskPct: 22, riskAppetite: 'Conservative' },
  { id: 'inv_ndlovu', name: 'Zanele Ndlovu', firmName: 'Ubuntu SME Township Fund', focusSectors: ['Township Food & Beverage', 'Personal Services', 'Retail', 'Health & Wellness Services'], initialLiquidCapitalZar: 1_800_000, maxSingleTicketZar: 450_000, minEquityAskPct: 14, riskAppetite: 'Balanced' },
  { id: 'inv_khoding', name: 'Sipho Mabena', firmName: 'Khoding Tech Seed Angels', focusSectors: ['Tech & Software', 'Media & Digital', 'Logistics & Transport'], initialLiquidCapitalZar: 2_400_000, maxSingleTicketZar: 700_000, minEquityAskPct: 12, riskAppetite: 'Aggressive' },
];

export type TenderStage =
  | 'CIPC_REG'
  | 'SARS_PIN'
  | 'CSD_REG'
  | 'BBBEE_CERT'
  | 'CIDB_REG'
  | 'TENDER_MATCH'
  | 'COMPETING_BIDS'
  | 'BID_SUBMISSION'
  | 'EVALUATION_AWARD'
  | 'MOBILISATION'
  | 'MILESTONE_DELIVERY'
  | 'SITE_INSPECTION'
  | 'SARS_AUDIT_DISPUTE'
  | 'FINAL_SIGN_OFF';

export const TENDER_14_STAGES: { stage: TenderStage; step: number; label: string; desc: string }[] = [
  { stage: 'CIPC_REG', step: 1, label: '1. CIPC Company Reg', desc: 'Register (Pty) Ltd or Co-op with CIPC.' },
  { stage: 'SARS_PIN', step: 2, label: '2. SARS Tax Clearance', desc: 'Verify Good Standing Tax Compliance PIN.' },
  { stage: 'CSD_REG', step: 3, label: '3. Treasury CSD Profile', desc: 'Verify National Treasury Central Supplier Database MAAA number.' },
  { stage: 'BBBEE_CERT', step: 4, label: '4. B-BBEE Affidavit/Cert', desc: 'File sworn B-BBEE Level 1–4 credentials.' },
  { stage: 'CIDB_REG', step: 5, label: '5. Sector & CIDB Grade', desc: 'Qualify grading (CIDB 1–5GB/CE or IT/Supply band).' },
  { stage: 'TENDER_MATCH', step: 6, label: '6. Open RFP Selection', desc: 'Match a municipal, provincial, or national contract.' },
  { stage: 'COMPETING_BIDS', step: 7, label: '7. Competing Bid Intel', desc: 'Benchmark pricing against competing private bidders.' },
  { stage: 'BID_SUBMISSION', step: 8, label: '8. Bid Pack Submission', desc: 'Submit sealed technical + 80/20 pricing schedules.' },
  { stage: 'EVALUATION_AWARD', step: 9, label: '9. PPPFA Adjudication', desc: 'Bid Adjudication Committee awards contract.' },
  { stage: 'MOBILISATION', step: 10, label: '10. Capital Mobilisation', desc: 'Deploy company treasury for fleet, stock, & labour.' },
  { stage: 'MILESTONE_DELIVERY', step: 11, label: '11. Milestone Execution', desc: 'Complete deliverables & submit progress invoices.' },
  { stage: 'SITE_INSPECTION', step: 12, label: '12. Technical Inspection', desc: 'Municipal engineers inspect workmanship quality.' },
  { stage: 'SARS_AUDIT_DISPUTE', step: 13, label: '13. Auditor-General & SARS Check', desc: 'Clear compliance audit (irregularities trigger dispute/blacklist).' },
  { stage: 'FINAL_SIGN_OFF', step: 14, label: '14. Final Retention Payout', desc: 'Receive remaining 10% retention + clean reference.' },
];

export interface TenderOpportunityDef {
  id: string;
  department: string;
  title: string;
  sector: BusinessSector;
  contractValueZar: number;
  requiredWorkingCapitalZar: number;
  minTrackScore: number;
  deadlineMonths: number;
}

export const TENDER_OPPORTUNITIES: TenderOpportunityDef[] = [
  { id: 'td_school_feeding', department: 'Gauteng Dept of Education', title: 'District School Nutrition & Catering Supply', sector: 'Township Food & Beverage', contractValueZar: 420000, requiredWorkingCapitalZar: 75000, minTrackScore: 20, deadlineMonths: 6 },
  { id: 'td_municipal_solar', department: 'City of Tshwane Energy', title: 'Clinic Rooftop Solar PV & Battery Backups', sector: 'Energy & Trades', contractValueZar: 1350000, requiredWorkingCapitalZar: 240000, minTrackScore: 35, deadlineMonths: 12 },
  { id: 'td_sita_cyber', department: 'SITA Digital Infrastructure', title: 'Provincial POPIA Audit & Network Hardening', sector: 'Tech & Software', contractValueZar: 980000, requiredWorkingCapitalZar: 165000, minTrackScore: 40, deadlineMonths: 12 },
  { id: 'td_health_ppe', department: 'KZN Dept of Health', title: 'Regional Hospital Sterile Consumables & PPE', sector: 'Health & Wellness Services', contractValueZar: 840000, requiredWorkingCapitalZar: 180000, minTrackScore: 30, deadlineMonths: 6 },
  { id: 'td_roads_civil', department: 'SANRAL & Provincial Roads', title: 'Township Stormwater Drainage & Road Rehab', sector: 'Energy & Trades', contractValueZar: 2200000, requiredWorkingCapitalZar: 410000, minTrackScore: 50, deadlineMonths: 18 },
  { id: 'td_agri_tunnel', department: 'Dept of Rural Development', title: 'Community Hydroponic Food Security Rollout', sector: 'Agriculture', contractValueZar: 640000, requiredWorkingCapitalZar: 110000, minTrackScore: 25, deadlineMonths: 12 },
  { id: 'td_gov_print', department: 'GCIS Public Communications', title: 'Civic Election & Municipal Signage Printing', sector: 'Media & Digital', contractValueZar: 390000, requiredWorkingCapitalZar: 68000, minTrackScore: 20, deadlineMonths: 6 },
  { id: 'td_courier_fleet', department: 'South African Post & Labs', title: 'Inter-Clinic Cold-Chain Specimen Logistics', sector: 'Logistics & Transport', contractValueZar: 1180000, requiredWorkingCapitalZar: 220000, minTrackScore: 35, deadlineMonths: 12 },
];

export interface PlayerVentureCompany {
  uid: string;
  ventureId: string;
  name: string;
  sector: BusinessSector;
  emoji: string;
  structure: OwnershipStructure;
  founderEquityPct: number;
  treasuryBalanceZar: number;
  monthlyRevenueZar: number;
  monthlyOpexZar: number;
  employeesCount: number;
  compliance: {
    cipcRegistered: boolean;
    sarsPinActive: boolean;
    csdRegistered: boolean;
    bbbeeLevel: 1 | 2 | 4 | null;
    cidbGrade: number; // 0 = none, 1..5
  };
  investorBackers: { investorId: string; investorName: string; investedZar: number; equityPct: number }[];
  tendersWon: number;
  blacklistedUntilAge: number | null;
}

export interface ActiveTenderBid {
  uid: string;
  companyUid: string;
  tenderId: string;
  tenderTitle: string;
  department: string;
  contractValueZar: number;
  requiredWorkingCapitalZar: number;
  currentStageIndex: number; // 0..13
  bidPriceZar: number;
  competitorBids: { companyName: string; priceZar: number; score: number }[];
  auditFlagged: boolean;
  disputeFiled: boolean;
  milestonesCompletePct: number;
  paidOutZar: number;
}

export interface EntrepreneurshipState {
  companies: PlayerVentureCompany[];
  activeTenders: ActiveTenderBid[];
  investorsCapital: Record<string, number>; // investorId -> remainingLiquidCapital
  ownerSalaryDrawnTotalZar: number;
  corporateTaxesPaidZar: number;
}

export function createInitialEntrepreneurshipState(): EntrepreneurshipState {
  const investorsCapital: Record<string, number> = {};
  for (const inv of SA_PRIVATE_INVESTORS) {
    investorsCapital[inv.id] = inv.initialLiquidCapitalZar;
  }
  return {
    companies: [],
    activeTenders: [],
    investorsCapital,
    ownerSalaryDrawnTotalZar: 0,
    corporateTaxesPaidZar: 0,
  };
}

export function foundPlayerCompany(
  ent: EntrepreneurshipState,
  opts: {
    ventureId: string;
    structure: OwnershipStructure;
    customName?: string;
    playerMoney: number;
    playerSmarts: number;
    playerAge: number;
  }
): {
  nextEnt: EntrepreneurshipState;
  moneyDelta: number;
  ok: boolean;
  msg: string;
  company?: PlayerVentureCompany;
} {
  if (opts.playerAge < 18) {
    return { nextEnt: ent, moneyDelta: 0, ok: false, msg: 'Company registration opens at Age 18+.' };
  }
  const def = VENTURES_50_CATALOG.find((v) => v.id === opts.ventureId);
  const stDef = OWNERSHIP_STRUCTURES.find((s) => s.id === opts.structure);
  if (!def || !stDef) {
    return { nextEnt: ent, moneyDelta: 0, ok: false, msg: 'Invalid venture or ownership structure.' };
  }
  if (opts.playerSmarts < def.minSmarts) {
    return { nextEnt: ent, moneyDelta: 0, ok: false, msg: `Requires ${def.minSmarts}% Smarts to run ${def.name}.` };
  }
  const totalStartupNeeded = def.startupCapitalZar + stDef.setupFeeZar;
  if (opts.playerMoney < totalStartupNeeded) {
    return {
      nextEnt: ent,
      moneyDelta: 0,
      ok: false,
      msg: `Need R${totalStartupNeeded.toLocaleString('en-ZA')} (R${def.startupCapitalZar.toLocaleString('en-ZA')} initial treasury + R${stDef.setupFeeZar.toLocaleString('en-ZA')} CIPC/reg).`,
    };
  }

  const company: PlayerVentureCompany = {
    uid: `co_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    ventureId: def.id,
    name: opts.customName?.trim() || `${def.name}${opts.structure === 'pty_ltd' || opts.structure === 'scalable_startup' ? ' (Pty) Ltd' : ''}`,
    sector: def.sector,
    emoji: def.emoji,
    structure: opts.structure,
    founderEquityPct: stDef.maxFounderEquityPct,
    treasuryBalanceZar: def.startupCapitalZar,
    monthlyRevenueZar: def.monthlyRevenueBaseZar,
    monthlyOpexZar: def.monthlyOpexBaseZar,
    employeesCount: Math.max(1, Math.round(def.monthlyOpexBaseZar / 25000)),
    compliance: {
      cipcRegistered: opts.structure === 'pty_ltd' || opts.structure === 'scalable_startup' || opts.structure === 'cooperative',
      sarsPinActive: false,
      csdRegistered: false,
      bbbeeLevel: null,
      cidbGrade: 0,
    },
    investorBackers: [],
    tendersWon: 0,
    blacklistedUntilAge: null,
  };

  return {
    nextEnt: {
      ...ent,
      companies: [company, ...ent.companies],
    },
    moneyDelta: -totalStartupNeeded,
    ok: true,
    msg: `Founded ${company.name} with R${company.treasuryBalanceZar.toLocaleString('en-ZA')} in corporate treasury!`,
    company,
  };
}

export function injectOrDrawCompanyTreasury(
  ent: EntrepreneurshipState,
  opts: { companyUid: string; mode: 'inject' | 'draw_dividend'; amountZar: number; playerMoney: number }
): { nextEnt: EntrepreneurshipState; playerMoneyDelta: number; taxPaid: number; ok: boolean; msg: string } {
  const amt = Math.round(opts.amountZar);
  if (amt <= 0) return { nextEnt: ent, playerMoneyDelta: 0, taxPaid: 0, ok: false, msg: 'Enter a positive ZAR amount.' };
  const idx = ent.companies.findIndex((c) => c.uid === opts.companyUid);
  if (idx === -1) return { nextEnt: ent, playerMoneyDelta: 0, taxPaid: 0, ok: false, msg: 'Company not found.' };

  const nextCompanies = ent.companies.map((c) => ({ ...c }));
  const co = nextCompanies[idx];

  if (opts.mode === 'inject') {
    if (opts.playerMoney < amt) {
      return { nextEnt: ent, playerMoneyDelta: 0, taxPaid: 0, ok: false, msg: 'Insufficient personal cash to inject into company treasury.' };
    }
    co.treasuryBalanceZar += amt;
    return {
      nextEnt: { ...ent, companies: nextCompanies },
      playerMoneyDelta: -amt,
      taxPaid: 0,
      ok: true,
      msg: `Injected R${amt.toLocaleString('en-ZA')} into ${co.name} corporate treasury.`,
    };
  }

  // Draw owner dividend (respects founder equity % and 20% SA Dividend Withholding Tax on Pty/Startup)
  if (co.treasuryBalanceZar < amt) {
    return { nextEnt: ent, playerMoneyDelta: 0, taxPaid: 0, ok: false, msg: 'Insufficient corporate treasury funds.' };
  }
  const founderCut = Math.round(amt * (co.founderEquityPct / 100));
  const divTaxRate = co.structure === 'sole_proprietorship' ? 0.08 : 0.2;
  const taxPaid = Math.round(founderCut * divTaxRate);
  const netToFounder = founderCut - taxPaid;
  co.treasuryBalanceZar -= amt;

  return {
    nextEnt: {
      ...ent,
      companies: nextCompanies,
      ownerSalaryDrawnTotalZar: ent.ownerSalaryDrawnTotalZar + netToFounder,
      corporateTaxesPaidZar: ent.corporateTaxesPaidZar + taxPaid,
    },
    playerMoneyDelta: netToFounder,
    taxPaid,
    ok: true,
    msg: `Declared R${amt.toLocaleString('en-ZA')} distribution from ${co.name}: Your ${co.founderEquityPct}% share netted R${netToFounder.toLocaleString('en-ZA')} after R${taxPaid.toLocaleString('en-ZA')} DWT.`,
  };
}

export function pitchPrivateInvestor(
  ent: EntrepreneurshipState,
  opts: { companyUid: string; investorId: string; askAmountZar: number; offerEquityPct: number; playerSmarts: number }
): { nextEnt: EntrepreneurshipState; ok: boolean; msg: string; investedZar: number } {
  const coIdx = ent.companies.findIndex((c) => c.uid === opts.companyUid);
  const inv = SA_PRIVATE_INVESTORS.find((i) => i.id === opts.investorId);
  if (coIdx === -1 || !inv) {
    return { nextEnt: ent, ok: false, msg: 'Company or investor not found.', investedZar: 0 };
  }
  const co = ent.companies[coIdx];
  const stDef = OWNERSHIP_STRUCTURES.find((s) => s.id === co.structure);
  if (!stDef?.canRaiseVc) {
    return { nextEnt: ent, ok: false, msg: `${stDef?.name ?? co.structure} cannot issue private investor equity. Register a (Pty) Ltd or Startup.`, investedZar: 0 };
  }

  const remainingCap = ent.investorsCapital[inv.id] ?? inv.initialLiquidCapitalZar;
  if (remainingCap <= 0) {
    return { nextEnt: ent, ok: false, msg: `${inv.firmName} has fully deployed its R${inv.initialLiquidCapitalZar.toLocaleString('en-ZA')} fund cap!`, investedZar: 0 };
  }
  const ask = Math.round(opts.askAmountZar);
  if (!Number.isFinite(ask) || ask <= 0 || ask > remainingCap) {
    return {
      nextEnt: ent,
      ok: false,
      msg: `Capital cap exceeded: ${inv.name} only has R${remainingCap.toLocaleString('en-ZA')} liquid capital remaining.`,
      investedZar: 0,
    };
  }
  if (ask > inv.maxSingleTicketZar) {
    return {
      nextEnt: ent,
      ok: false,
      msg: `${inv.firmName}'s single-deal mandate limit is R${inv.maxSingleTicketZar.toLocaleString('en-ZA')}.`,
      investedZar: 0,
    };
  }
  if (opts.offerEquityPct < inv.minEquityAskPct || co.founderEquityPct - opts.offerEquityPct < 15) {
    return {
      nextEnt: ent,
      ok: false,
      msg: `Equity mismatch: ${inv.name} requires >= ${inv.minEquityAskPct}% equity and founder must keep >= 15%.`,
      investedZar: 0,
    };
  }

  const sectorMatch = inv.focusSectors.includes(co.sector);
  const odds = Math.min(0.92, (sectorMatch ? 0.55 : 0.25) + opts.playerSmarts * 0.004 + (co.tendersWon * 0.05));
  if (Math.random() > odds) {
    return {
      nextEnt: ent,
      ok: false,
      msg: `${inv.name} (${inv.firmName}) passed on the pitch: "${sectorMatch ? 'Margins need tightening before we commit.' : 'Outside our core thesis.'}"`,
      investedZar: 0,
    };
  }

  const nextCompanies = ent.companies.map((c, idx) =>
    idx === coIdx
      ? {
          ...c,
          founderEquityPct: c.founderEquityPct - opts.offerEquityPct,
          treasuryBalanceZar: c.treasuryBalanceZar + ask,
          monthlyRevenueZar: Math.round(c.monthlyRevenueZar * 1.18),
          investorBackers: [
            ...c.investorBackers,
            { investorId: inv.id, investorName: inv.name, investedZar: ask, equityPct: opts.offerEquityPct },
          ],
        }
      : c
  );

  return {
    nextEnt: {
      ...ent,
      companies: nextCompanies,
      investorsCapital: {
        ...ent.investorsCapital,
        [inv.id]: Math.max(0, remainingCap - ask),
      },
    },
    ok: true,
    investedZar: ask,
    msg: `DEAL CLOSED! ${inv.name} wired R${ask.toLocaleString('en-ZA')} into ${co.name} treasury for ${opts.offerEquityPct}% equity. Fund remaining: R${(remainingCap - ask).toLocaleString('en-ZA')}.`,
  };
}

export function advanceCompanyComplianceStage(
  ent: EntrepreneurshipState,
  opts: { companyUid: string; action: 'cipc' | 'sars' | 'csd' | 'bbbee' | 'cidb'; hasCriminalRecord: boolean }
): { nextEnt: EntrepreneurshipState; ok: boolean; msg: string } {
  const idx = ent.companies.findIndex((c) => c.uid === opts.companyUid);
  if (idx === -1) return { nextEnt: ent, ok: false, msg: 'Company not found.' };
  const co = structuredClone(ent.companies[idx]);

  if (opts.action === 'cipc') {
    if (co.compliance.cipcRegistered) return { nextEnt: ent, ok: false, msg: 'CIPC already registered.' };
    if (co.treasuryBalanceZar < 500) return { nextEnt: ent, ok: false, msg: 'Company treasury needs R500 for CIPC filing.' };
    co.treasuryBalanceZar -= 500;
    co.compliance.cipcRegistered = true;
  } else if (opts.action === 'sars') {
    if (!co.compliance.cipcRegistered) return { nextEnt: ent, ok: false, msg: 'Complete Stage 1 (CIPC) first.' };
    if (co.treasuryBalanceZar < 400) return { nextEnt: ent, ok: false, msg: 'Treasury needs R400 for SARS tax verification.' };
    co.treasuryBalanceZar -= 400;
    co.compliance.sarsPinActive = true;
  } else if (opts.action === 'csd') {
    if (!co.compliance.sarsPinActive) return { nextEnt: ent, ok: false, msg: 'Complete Stage 2 (SARS PIN) first.' };
    if (opts.hasCriminalRecord) return { nextEnt: ent, ok: false, msg: 'CSD compliance rejected: active criminal record flagged.' };
    co.compliance.csdRegistered = true;
  } else if (opts.action === 'bbbee') {
    if (!co.compliance.csdRegistered) return { nextEnt: ent, ok: false, msg: 'Complete Stage 3 (CSD) first.' };
    if (co.treasuryBalanceZar < 1200) return { nextEnt: ent, ok: false, msg: 'Treasury needs R1,200 for B-BBEE verification.' };
    co.treasuryBalanceZar -= 1200;
    co.compliance.bbbeeLevel = co.monthlyRevenueZar <= 150000 ? 1 : 2;
  } else if (opts.action === 'cidb') {
    if (!co.compliance.bbbeeLevel) return { nextEnt: ent, ok: false, msg: 'Complete Stage 4 (B-BBEE) first.' };
    if (co.treasuryBalanceZar < 1800) return { nextEnt: ent, ok: false, msg: 'Treasury needs R1,800 for CIDB/sector grading.' };
    co.treasuryBalanceZar -= 1800;
    co.compliance.cidbGrade = Math.min(5, Math.max(1, co.compliance.cidbGrade + 1));
  }

  const nextCompanies = ent.companies.map((c, i) => (i === idx ? co : c));
  return {
    nextEnt: { ...ent, companies: nextCompanies },
    ok: true,
    msg: `${co.name}: Updated compliance (${opts.action.toUpperCase()}) cleanly.`,
  };
}

export function startOrAdvanceTenderBid(
  ent: EntrepreneurshipState,
  opts: {
    companyUid: string;
    tenderId?: string;
    bidUid?: string;
    bidDiscountPct?: number;
    playerAge: number;
    playerSmarts: number;
  }
): { nextEnt: EntrepreneurshipState; ok: boolean; msg: string } {
  const coIdx = ent.companies.findIndex((c) => c.uid === opts.companyUid);
  if (coIdx === -1) return { nextEnt: ent, ok: false, msg: 'Company not found.' };
  const co = structuredClone(ent.companies[coIdx]);

  if (co.blacklistedUntilAge && opts.playerAge < co.blacklistedUntilAge) {
    return { nextEnt: ent, ok: false, msg: `CSD Blacklisted until Age ${co.blacklistedUntilAge} following audit failure.` };
  }
  const stDef = OWNERSHIP_STRUCTURES.find((s) => s.id === co.structure);
  if (!stDef?.canBidGovTenders) {
    return { nextEnt: ent, ok: false, msg: `${stDef?.name ?? co.structure} is not eligible for government tenders.` };
  }
  if (!co.compliance.cipcRegistered || !co.compliance.sarsPinActive || !co.compliance.csdRegistered || !co.compliance.bbbeeLevel) {
    return {
      nextEnt: ent,
      ok: false,
      msg: 'Stages 1–4 mandatory: Complete CIPC, SARS PIN, Treasury CSD & B-BBEE verification before bidding.',
    };
  }

  // Create new tender bid (Stage 6 -> 7)
  if (!opts.bidUid) {
    const td = TENDER_OPPORTUNITIES.find((t) => t.id === opts.tenderId);
    if (!td) return { nextEnt: ent, ok: false, msg: 'Tender RFP not found.' };
    const bidPriceZar = Math.round(td.contractValueZar * (1 - Math.min(0.15, Math.max(0, opts.bidDiscountPct ?? 0.04))));
    const competitorBids = [
      { companyName: 'Mzansi Civil Works (Pty) Ltd', priceZar: Math.round(td.contractValueZar * 0.99), score: 74 },
      { companyName: 'Ubuntu Supply Holdings', priceZar: Math.round(td.contractValueZar * 0.94), score: 79 },
      { companyName: 'Apex Metro Projects', priceZar: Math.round(td.contractValueZar * 1.03), score: 71 },
    ];
    const bid: ActiveTenderBid = {
      uid: `bid_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      companyUid: co.uid,
      tenderId: td.id,
      tenderTitle: td.title,
      department: td.department,
      contractValueZar: td.contractValueZar,
      requiredWorkingCapitalZar: td.requiredWorkingCapitalZar,
      currentStageIndex: 7, // Bid Submission
      bidPriceZar,
      competitorBids,
      auditFlagged: false,
      disputeFiled: false,
      milestonesCompletePct: 0,
      paidOutZar: 0,
    };
    return {
      nextEnt: { ...ent, activeTenders: [bid, ...ent.activeTenders] },
      ok: true,
      msg: `Submitted Bid for ${td.title} at R${bidPriceZar.toLocaleString('en-ZA')} against 3 competing bidders!`,
    };
  }

  // Advance existing tender bid stages 8..14
  const bIdx = ent.activeTenders.findIndex((b) => b.uid === opts.bidUid);
  if (bIdx === -1) return { nextEnt: ent, ok: false, msg: 'Active tender bid not found.' };
  const bid = structuredClone(ent.activeTenders[bIdx]);
  const nextActive = [...ent.activeTenders];
  let msg = '';

  if (bid.currentStageIndex === 7) {
    // Stage 8 -> 9 Adjudication Award
    const playerScore =
      52 +
      (co.compliance.bbbeeLevel === 1 ? 20 : 16) +
      Math.min(15, Math.round(opts.playerSmarts * 0.15)) +
      (bid.bidPriceZar <= bid.competitorBids[1].priceZar ? 8 : 2);
    const bestCompetitor = Math.max(...bid.competitorBids.map((b) => b.score));
    if (playerScore < bestCompetitor) {
      nextActive.splice(bIdx, 1);
      return {
        nextEnt: { ...ent, activeTenders: nextActive },
        ok: false,
        msg: `Tender Regret (${bid.tenderTitle}): Scored ${playerScore}/100 vs winning competitor ${bestCompetitor}/100.`,
      };
    }
    bid.currentStageIndex = 9; // Mobilisation
    msg = `TENDER AWARDED! ${bid.department} awarded ${bid.tenderTitle} (Score ${playerScore}/100). Next: Mobilise working capital.`;
  } else if (bid.currentStageIndex === 9) {
    if (co.treasuryBalanceZar < bid.requiredWorkingCapitalZar) {
      return {
        nextEnt: ent,
        ok: false,
        msg: `Company treasury needs R${bid.requiredWorkingCapitalZar.toLocaleString('en-ZA')} to mobilise contract.`,
      };
    }
    co.treasuryBalanceZar -= bid.requiredWorkingCapitalZar;
    bid.currentStageIndex = 10;
    bid.milestonesCompletePct = 35;
    msg = `Mobilised R${bid.requiredWorkingCapitalZar.toLocaleString('en-ZA')} from treasury for Stage 11 milestone delivery.`;
  } else if (bid.currentStageIndex === 10) {
    const firstPayout = Math.round(bid.bidPriceZar * 0.45);
    co.treasuryBalanceZar += firstPayout;
    bid.paidOutZar += firstPayout;
    bid.milestonesCompletePct = 80;
    bid.currentStageIndex = 11;
    msg = `Milestone completed! ${bid.department} paid progress invoice R${firstPayout.toLocaleString('en-ZA')} to treasury. Next: Site Inspection.`;
  } else if (bid.currentStageIndex === 11) {
    const passInspection = opts.playerSmarts >= 45 || Math.random() < 0.72;
    if (!passInspection) {
      const reworkCost = Math.min(co.treasuryBalanceZar, 25000);
      co.treasuryBalanceZar -= reworkCost;
      msg = `Site inspection flagged snag defects! Spent R${reworkCost.toLocaleString('en-ZA')} on remedial work — re-inspect.`;
    } else {
      const secondPayout = Math.round(bid.bidPriceZar * 0.45);
      co.treasuryBalanceZar += secondPayout;
      bid.paidOutZar += secondPayout;
      bid.milestonesCompletePct = 100;
      bid.currentStageIndex = 12;
      msg = `Site inspection PASSED! Progress tranche R${secondPayout.toLocaleString('en-ZA')} settled. Next: AG/SARS Compliance Audit.`;
    }
  } else if (bid.currentStageIndex === 12) {
    if (Math.random() < 0.14 && !bid.disputeFiled) {
      bid.auditFlagged = true;
      bid.disputeFiled = true;
      msg = `Auditor-General requested supporting invoices & dispute review. Tap again to resolve formal appeal.`;
    } else {
      bid.auditFlagged = false;
      bid.currentStageIndex = 13;
      msg = `Clean Audit Certificate issued! Ready for Stage 14 final retention payout.`;
    }
  } else {
    const retention = Math.max(0, bid.bidPriceZar - bid.paidOutZar);
    const corpTax = Math.round(Math.max(0, bid.bidPriceZar - bid.requiredWorkingCapitalZar) * 0.27);
    co.treasuryBalanceZar += Math.max(0, retention - corpTax);
    co.tendersWon += 1;
    nextActive.splice(bIdx, 1);
    const nextCompanies = ent.companies.map((c, i) => (i === coIdx ? co : c));
    return {
      nextEnt: {
        ...ent,
        companies: nextCompanies,
        activeTenders: nextActive,
        corporateTaxesPaidZar: ent.corporateTaxesPaidZar + corpTax,
      },
      ok: true,
      msg: `CONTRACT CLOSED! Settled R${retention.toLocaleString('en-ZA')} final retention (Corporate tax R${corpTax.toLocaleString('en-ZA')}). Track record: ${co.tendersWon} tenders!`,
    };
  }

  nextActive[bIdx] = bid;
  const nextCompanies = ent.companies.map((c, i) => (i === coIdx ? co : c));
  return {
    nextEnt: { ...ent, companies: nextCompanies, activeTenders: nextActive },
    ok: true,
    msg,
  };
}

export function stepEntrepreneurshipPeriod(
  ent: EntrepreneurshipState,
  months: number
): { nextEnt: EntrepreneurshipState; summaryText: string | null } {
  if (ent.companies.length === 0) return { nextEnt: ent, summaryText: null };
  const factor = months / 6;
  let totalNet = 0;
  let totalTax = 0;
  const nextCompanies = ent.companies.map((co) => {
    const stDef = OWNERSHIP_STRUCTURES.find((s) => s.id === co.structure);
    const grossPeriodRev = Math.round(co.monthlyRevenueZar * 6 * factor * (0.88 + Math.random() * 0.26));
    const periodOpex = Math.round(co.monthlyOpexZar * 6 * factor);
    const ebit = grossPeriodRev - periodOpex;
    const tax = ebit > 0 ? Math.round(ebit * (stDef?.taxRate ?? 0.27)) : 0;
    const net = ebit - tax;
    totalNet += net;
    totalTax += tax;
    return {
      ...co,
      treasuryBalanceZar: Math.round(co.treasuryBalanceZar + net),
    };
  });

  return {
    nextEnt: {
      ...ent,
      companies: nextCompanies,
      corporateTaxesPaidZar: ent.corporateTaxesPaidZar + totalTax,
    },
    summaryText: `Corporate Treasuries settled ${totalNet >= 0 ? '+' : ''}R${totalNet.toLocaleString('en-ZA')} net profit across ${nextCompanies.length} company(ies) (Tax: R${totalTax.toLocaleString('en-ZA')}).`,
  };
}
