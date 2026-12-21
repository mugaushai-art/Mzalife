export type ShortCourseCategory =
  | 'Business & Management'
  | 'Technology & Digital'
  | 'Finance & Compliance'
  | 'Creative & Media'
  | 'Trades & Safety'
  | 'Health & Wellness'
  | 'Agriculture & Green'
  | 'Hospitality & Retail'
  | 'Civic & Career Prep';

export interface ShortCourseDef {
  id: string;
  name: string;
  category: ShortCourseCategory;
  provider: string;
  durationWeeks: number;
  hoursPerWeek: number;
  cost: number;
  minAge: number;
  minSmarts: number;
  accreditationLabel: string;
  skillGainLabel: string;
  smartsBoost: number;
  neverUnlocksRegulatedProfession: true;
  assessmentPassMinSmarts: number;
}

interface RawCourseSpec {
  id: string;
  name: string;
  category: ShortCourseCategory;
  weeks: number;
  hours: number;
  cost: number;
  minSmarts: number;
  skill: string;
  smartsBoost: number;
}

const RAW_SHORT_COURSES: RawCourseSpec[] = [
  // Business & Management (16)
  { id: 'sc_proj_mgmt', name: 'Project Management Fundamentals', category: 'Business & Management', weeks: 6, hours: 8, cost: 2400, minSmarts: 42, skill: 'Operations & Scheduling', smartsBoost: 4 },
  { id: 'sc_office_admin', name: 'Office Administration & Reception', category: 'Business & Management', weeks: 4, hours: 6, cost: 1400, minSmarts: 32, skill: 'Office Operations', smartsBoost: 3 },
  { id: 'sc_hr_basics', name: 'Human Resources & BCEA Basics', category: 'Business & Management', weeks: 6, hours: 8, cost: 2200, minSmarts: 44, skill: 'People Operations', smartsBoost: 4 },
  { id: 'sc_supply_chain', name: 'Supply Chain & Procurement Practice', category: 'Business & Management', weeks: 8, hours: 8, cost: 2900, minSmarts: 46, skill: 'Procurement & Inventory', smartsBoost: 5 },
  { id: 'sc_logistics_ops', name: 'Logistics & Fleet Coordination', category: 'Business & Management', weeks: 6, hours: 8, cost: 2500, minSmarts: 42, skill: 'Dispatch & Freight', smartsBoost: 4 },
  { id: 'sc_event_mgmt', name: 'Event & Festival Management', category: 'Business & Management', weeks: 5, hours: 7, cost: 2100, minSmarts: 38, skill: 'Venue & Vendor Planning', smartsBoost: 3 },
  { id: 'sc_entrepreneurship', name: 'Township & SME Entrepreneurship', category: 'Business & Management', weeks: 6, hours: 8, cost: 1200, minSmarts: 36, skill: 'Venture Planning', smartsBoost: 5 },
  { id: 'sc_sales_negotiation', name: 'B2B Sales & Contract Negotiation', category: 'Business & Management', weeks: 4, hours: 6, cost: 1800, minSmarts: 40, skill: 'Negotiation', smartsBoost: 4 },
  { id: 'sc_customer_service', name: 'Customer Experience & Call Centre', category: 'Business & Management', weeks: 3, hours: 6, cost: 950, minSmarts: 30, skill: 'Client Support', smartsBoost: 3 },
  { id: 'sc_pub_speaking', name: 'Public Speaking & Pitch Delivery', category: 'Business & Management', weeks: 4, hours: 5, cost: 1600, minSmarts: 38, skill: 'Rhetoric & Confidence', smartsBoost: 4 },
  { id: 'sc_leadership_sup', name: 'Supervisory Leadership Skills', category: 'Business & Management', weeks: 5, hours: 6, cost: 2300, minSmarts: 45, skill: 'Team Management', smartsBoost: 4 },
  { id: 'sc_biz_writing', name: 'Business Writing & Tender Proposals', category: 'Business & Management', weeks: 4, hours: 6, cost: 1750, minSmarts: 42, skill: 'Proposal Drafting', smartsBoost: 4 },
  { id: 'sc_retail_ops', name: 'Retail Store & Stock Control', category: 'Business & Management', weeks: 4, hours: 6, cost: 1200, minSmarts: 32, skill: 'Merchandising', smartsBoost: 3 },
  { id: 'sc_export_import', name: 'Cross-Border SADC Trade Compliance', category: 'Business & Management', weeks: 6, hours: 8, cost: 3100, minSmarts: 50, skill: 'Customs & Export Docs', smartsBoost: 5 },
  { id: 'sc_quality_iso', name: 'Quality Assurance & Process Control', category: 'Business & Management', weeks: 5, hours: 7, cost: 2600, minSmarts: 46, skill: 'QA Audits', smartsBoost: 4 },
  { id: 'sc_agile_scrum', name: 'Agile Delivery & Scrum Essentials', category: 'Business & Management', weeks: 4, hours: 8, cost: 2800, minSmarts: 50, skill: 'Agile Planning', smartsBoost: 4 },

  // Technology & Digital (18)
  { id: 'sc_computer_literacy', name: 'Digital Literacy & Cloud Office', category: 'Technology & Digital', weeks: 4, hours: 6, cost: 800, minSmarts: 25, skill: 'Desktop & Cloud Tools', smartsBoost: 4 },
  { id: 'sc_excel_adv', name: 'Advanced Excel & Financial Modelling', category: 'Technology & Digital', weeks: 4, hours: 8, cost: 1900, minSmarts: 45, skill: 'Spreadsheets & Macros', smartsBoost: 5 },
  { id: 'sc_data_analysis', name: 'Data Analytics & Power BI', category: 'Technology & Digital', weeks: 8, hours: 10, cost: 3800, minSmarts: 54, skill: 'BI Dashboards & SQL', smartsBoost: 6 },
  { id: 'sc_web_design', name: 'Responsive Web Design (HTML/CSS)', category: 'Technology & Digital', weeks: 6, hours: 10, cost: 2800, minSmarts: 46, skill: 'Frontend UI Markup', smartsBoost: 5 },
  { id: 'sc_software_intro', name: 'Introduction to Programming (Python)', category: 'Technology & Digital', weeks: 8, hours: 10, cost: 3200, minSmarts: 50, skill: 'Scripting & Logic', smartsBoost: 6 },
  { id: 'sc_sql_db', name: 'Relational Databases & SQL Querying', category: 'Technology & Digital', weeks: 6, hours: 8, cost: 2900, minSmarts: 50, skill: 'Database Design', smartsBoost: 5 },
  { id: 'sc_cyber_awareness', name: 'Cybersecurity & POPIA Awareness', category: 'Technology & Digital', weeks: 4, hours: 6, cost: 2100, minSmarts: 44, skill: 'InfoSec Hygiene', smartsBoost: 4 },
  { id: 'sc_cloud_foundations', name: 'Cloud Computing Practitioner Prep', category: 'Technology & Digital', weeks: 6, hours: 8, cost: 3400, minSmarts: 52, skill: 'Cloud Architecture', smartsBoost: 5 },
  { id: 'sc_it_helpdesk_sc', name: 'IT Support & Hardware Troubleshooting', category: 'Technology & Digital', weeks: 6, hours: 8, cost: 2200, minSmarts: 42, skill: 'PC & Network Repair', smartsBoost: 5 },
  { id: 'sc_ecommerce_ops', name: 'E-Commerce & Takealot Seller Ops', category: 'Technology & Digital', weeks: 4, hours: 6, cost: 1500, minSmarts: 38, skill: 'Online Storefronts', smartsBoost: 4 },
  { id: 'sc_mobile_app_proto', name: 'No-Code & Mobile Prototyping', category: 'Technology & Digital', weeks: 5, hours: 8, cost: 2400, minSmarts: 45, skill: 'App Prototyping', smartsBoost: 4 },
  { id: 'sc_ui_ux_craft', name: 'UI/UX Wireframing & User Testing', category: 'Technology & Digital', weeks: 6, hours: 8, cost: 3000, minSmarts: 48, skill: 'Interaction Design', smartsBoost: 5 },
  { id: 'sc_ai_prompting', name: 'Practical Applied AI Workflows', category: 'Technology & Digital', weeks: 4, hours: 6, cost: 2100, minSmarts: 46, skill: 'Automation Workflows', smartsBoost: 5 },
  { id: 'sc_networking_ccna', name: 'Fibre & Local Area Networking', category: 'Technology & Digital', weeks: 6, hours: 8, cost: 2900, minSmarts: 48, skill: 'Routing & LAN', smartsBoost: 5 },
  { id: 'sc_word_press', name: 'CMS & Small Business Websites', category: 'Technology & Digital', weeks: 4, hours: 6, cost: 1500, minSmarts: 38, skill: 'Web Publishing', smartsBoost: 4 },
  { id: 'sc_seo_sem', name: 'Search Engine Marketing & Analytics', category: 'Technology & Digital', weeks: 4, hours: 6, cost: 1800, minSmarts: 42, skill: 'Traffic & Ad Spend', smartsBoost: 4 },
  { id: 'sc_qa_manual', name: 'Software QA Testing Essentials', category: 'Technology & Digital', weeks: 5, hours: 8, cost: 2500, minSmarts: 46, skill: 'Bug Triage & QA', smartsBoost: 5 },
  { id: 'sc_gis_mapping', name: 'GIS Spatial Mapping Basics', category: 'Technology & Digital', weeks: 6, hours: 8, cost: 3100, minSmarts: 52, skill: 'Geo-Data Mapping', smartsBoost: 5 },

  // Finance & Compliance (12)
  { id: 'sc_bookkeeping', name: 'Bookkeeping & Pastel Payroll Basics', category: 'Finance & Compliance', weeks: 8, hours: 8, cost: 2700, minSmarts: 46, skill: 'Ledgers & Payroll', smartsBoost: 5 },
  { id: 'sc_fin_literacy', name: 'Personal Financial Literacy & Budgeting', category: 'Finance & Compliance', weeks: 3, hours: 5, cost: 650, minSmarts: 25, skill: 'Household Finance', smartsBoost: 4 },
  { id: 'sc_tax_vat', name: 'Small Business VAT & SARS eFiling Prep', category: 'Finance & Compliance', weeks: 4, hours: 6, cost: 1950, minSmarts: 44, skill: 'VAT & Compliance', smartsBoost: 4 },
  { id: 'sc_cipc_csd', name: 'CIPC Registration & CSD Tender Compliance', category: 'Finance & Compliance', weeks: 3, hours: 6, cost: 1100, minSmarts: 38, skill: 'Tender Documentation', smartsBoost: 4 },
  { id: 'sc_credit_control', name: 'Debt Recovery & Credit Control', category: 'Finance & Compliance', weeks: 4, hours: 6, cost: 1650, minSmarts: 40, skill: 'Receivables', smartsBoost: 4 },
  { id: 'sc_invest_basics', name: 'JSE ETFs & Tax-Free Savings Basics', category: 'Finance & Compliance', weeks: 4, hours: 6, cost: 1450, minSmarts: 42, skill: 'Retail Investing', smartsBoost: 5 },
  { id: 'sc_bbbee_docs', name: 'B-BBEE Scorecard & Affidavit Compliance', category: 'Finance & Compliance', weeks: 3, hours: 5, cost: 1300, minSmarts: 40, skill: 'BEE Compliance', smartsBoost: 4 },
  { id: 'sc_aml_fica', name: 'FICA & Anti-Money Laundering Basics', category: 'Finance & Compliance', weeks: 4, hours: 6, cost: 2100, minSmarts: 46, skill: 'KYC & Risk', smartsBoost: 4 },
  { id: 'sc_insurance_rep', name: 'Short-Term Insurance Claims Admin', category: 'Finance & Compliance', weeks: 5, hours: 7, cost: 2250, minSmarts: 44, skill: 'Claims Handling', smartsBoost: 4 },
  { id: 'sc_stock_valuation', name: 'Small Shop Margin & Cashflow Control', category: 'Finance & Compliance', weeks: 3, hours: 5, cost: 900, minSmarts: 34, skill: 'Unit Economics', smartsBoost: 4 },
  { id: 'sc_microfinance', name: 'Stokvel Governance & Cooperative Finance', category: 'Finance & Compliance', weeks: 3, hours: 5, cost: 750, minSmarts: 30, skill: 'Group Savings', smartsBoost: 4 },
  { id: 'sc_audit_prep', name: 'Internal Audit Support & Controls', category: 'Finance & Compliance', weeks: 6, hours: 8, cost: 2900, minSmarts: 52, skill: 'Control Testing', smartsBoost: 5 },

  // Creative & Media (16)
  { id: 'sc_digital_mkt', name: 'Digital Marketing & Social Growth', category: 'Creative & Media', weeks: 6, hours: 8, cost: 2200, minSmarts: 40, skill: 'Campaign Strategy', smartsBoost: 4 },
  { id: 'sc_graphic_design', name: 'Graphic Design & Brand Identity', category: 'Creative & Media', weeks: 6, hours: 8, cost: 2400, minSmarts: 40, skill: 'Visual Design', smartsBoost: 4 },
  { id: 'sc_video_editing', name: 'Video Editing & Short-Form Reels', category: 'Creative & Media', weeks: 5, hours: 8, cost: 2100, minSmarts: 38, skill: 'Post-Production', smartsBoost: 4 },
  { id: 'sc_photography', name: 'Commercial Photography & Lighting', category: 'Creative & Media', weeks: 5, hours: 7, cost: 2300, minSmarts: 36, skill: 'Camera & Composition', smartsBoost: 4 },
  { id: 'sc_music_daw', name: 'Music Production & Beat Making (DAW)', category: 'Creative & Media', weeks: 8, hours: 10, cost: 2900, minSmarts: 40, skill: 'Audio Sequencing', smartsBoost: 5 },
  { id: 'sc_sound_live', name: 'Live PA Setup & Sound Mixing', category: 'Creative & Media', weeks: 6, hours: 8, cost: 2600, minSmarts: 40, skill: 'PA & Mixing', smartsBoost: 4 },
  { id: 'sc_dj_craft', name: 'Club DJ Mixing & Crowd Control', category: 'Creative & Media', weeks: 4, hours: 8, cost: 1850, minSmarts: 32, skill: 'Beatmatching', smartsBoost: 3 },
  { id: 'sc_content_creator', name: 'Content Creation & Brand Sponsorships', category: 'Creative & Media', weeks: 4, hours: 6, cost: 1500, minSmarts: 36, skill: 'Creator Economy', smartsBoost: 4 },
  { id: 'sc_podcasting', name: 'Podcast & Radio Presenting', category: 'Creative & Media', weeks: 4, hours: 6, cost: 1400, minSmarts: 38, skill: 'Broadcast Voice', smartsBoost: 4 },
  { id: 'sc_copywriting', name: 'Commercial Copywriting & PR', category: 'Creative & Media', weeks: 4, hours: 6, cost: 1650, minSmarts: 44, skill: 'Brand Messaging', smartsBoost: 4 },
  { id: 'sc_music_rights', name: 'SAMRO / CAPASSO Music Royalties & Splits', category: 'Creative & Media', weeks: 3, hours: 5, cost: 1100, minSmarts: 40, skill: 'Music Publishing', smartsBoost: 4 },
  { id: 'sc_fashion_styling', name: 'Fashion Styling & Garment Alteration', category: 'Creative & Media', weeks: 6, hours: 8, cost: 2100, minSmarts: 34, skill: 'Tailoring & Styling', smartsBoost: 3 },
  { id: 'sc_acting_audition', name: 'Screen Audition & Voice Acting Workshop', category: 'Creative & Media', weeks: 4, hours: 6, cost: 1900, minSmarts: 36, skill: 'Camera Presence', smartsBoost: 3 },
  { id: 'sc_motion_gfx', name: 'Motion Graphics & Broadcast Titles', category: 'Creative & Media', weeks: 6, hours: 8, cost: 2800, minSmarts: 46, skill: 'Animation', smartsBoost: 4 },
  { id: 'sc_drone_media', name: 'Aerial Photography Fundamentals', category: 'Creative & Media', weeks: 4, hours: 6, cost: 2700, minSmarts: 44, skill: 'Gimbal & Framing', smartsBoost: 4 },
  { id: 'sc_artist_mgmt', name: 'Independent Artist Management & Bookings', category: 'Creative & Media', weeks: 5, hours: 6, cost: 1950, minSmarts: 42, skill: 'Booking Contracts', smartsBoost: 4 },

  // Trades & Safety (16)
  { id: 'sc_solar_install', name: 'Solar PV & Inverter Installation Basics', category: 'Trades & Safety', weeks: 6, hours: 10, cost: 3400, minSmarts: 44, skill: 'PV Wiring & Batteries', smartsBoost: 5 },
  { id: 'sc_plumbing_assist', name: 'Plumbing & Geyser Maintenance Assistant', category: 'Trades & Safety', weeks: 6, hours: 10, cost: 2600, minSmarts: 36, skill: 'Pipefitting & Repair', smartsBoost: 4 },
  { id: 'sc_welding_basic', name: 'Arc & MIG Welding Workshop', category: 'Trades & Safety', weeks: 6, hours: 12, cost: 3200, minSmarts: 38, skill: 'Structural Welding', smartsBoost: 4 },
  { id: 'sc_auto_diag', name: 'Automotive Diagnostics & Servicing', category: 'Trades & Safety', weeks: 6, hours: 10, cost: 2900, minSmarts: 42, skill: 'OBD2 & Engine Care', smartsBoost: 4 },
  { id: 'sc_carpentry_joinery', name: 'Carpentry & Cabinet Joinery', category: 'Trades & Safety', weeks: 6, hours: 10, cost: 2400, minSmarts: 36, skill: 'Woodwork & Fitting', smartsBoost: 4 },
  { id: 'sc_tiling_plaster', name: 'Building Maintenance, Tiling & Painting', category: 'Trades & Safety', weeks: 4, hours: 10, cost: 1700, minSmarts: 30, skill: 'Site Finishing', smartsBoost: 3 },
  { id: 'sc_hvac_fridge', name: 'Aircon & Commercial Refrigeration Care', category: 'Trades & Safety', weeks: 6, hours: 10, cost: 3100, minSmarts: 44, skill: 'Cooling Systems', smartsBoost: 4 },
  { id: 'sc_ohs_safety', name: 'Occupational Health & Safety (SHE Rep)', category: 'Trades & Safety', weeks: 3, hours: 6, cost: 1400, minSmarts: 36, skill: 'Site Safety Audits', smartsBoost: 4 },
  { id: 'sc_fire_marshal', name: 'Workplace Fire Fighting & Evacuation', category: 'Trades & Safety', weeks: 2, hours: 6, cost: 1100, minSmarts: 30, skill: 'Emergency Drills', smartsBoost: 3 },
  { id: 'sc_forklift_op', name: 'Warehouse Forklift & Reach Truck Op', category: 'Trades & Safety', weeks: 3, hours: 10, cost: 1800, minSmarts: 32, skill: 'Pallet Handling', smartsBoost: 3 },
  { id: 'sc_psira_grade', name: 'Security Site Control & Access Procedures', category: 'Trades & Safety', weeks: 4, hours: 8, cost: 1350, minSmarts: 30, skill: 'Gate & CCTV Ops', smartsBoost: 3 },
  { id: 'sc_cidb_site', name: 'Construction Site Supervision & BOQ Reading', category: 'Trades & Safety', weeks: 6, hours: 8, cost: 2950, minSmarts: 48, skill: 'Site Quantities', smartsBoost: 5 },
  { id: 'sc_phone_repair', name: 'Smartphone Micro-Soldering & Screen Repair', category: 'Trades & Safety', weeks: 4, hours: 8, cost: 2100, minSmarts: 42, skill: 'Electronics Repair', smartsBoost: 4 },
  { id: 'sc_k53_defensive', name: 'Defensive & Fleet Driver Safety', category: 'Trades & Safety', weeks: 2, hours: 6, cost: 1150, minSmarts: 30, skill: 'Road Hazard Control', smartsBoost: 3 },
  { id: 'sc_fibre_splicing', name: 'FTTH Fibre Splicing & Installation', category: 'Trades & Safety', weeks: 4, hours: 8, cost: 2800, minSmarts: 44, skill: 'Optical Splicing', smartsBoost: 4 },
  { id: 'sc_borehole_pumps', name: 'Borehole & Backup Water Pump Setup', category: 'Trades & Safety', weeks: 4, hours: 8, cost: 2300, minSmarts: 42, skill: 'Water Reticulation', smartsBoost: 4 },

  // Health & Wellness (non-doctor, strictly NEVER grants MBChB or licensed Doctor status) (10)
  { id: 'sc_first_aid_12', name: 'First Aid Level 1 & Level 2', category: 'Health & Wellness', weeks: 2, hours: 8, cost: 950, minSmarts: 30, skill: 'CPR & Trauma Triage', smartsBoost: 3 },
  { id: 'sc_home_care', name: 'Home-Based Frail Care & Support', category: 'Health & Wellness', weeks: 6, hours: 8, cost: 1800, minSmarts: 36, skill: 'Patient Comfort Care', smartsBoost: 4 },
  { id: 'sc_nutrition_coach', name: 'Community Nutrition & Meal Planning', category: 'Health & Wellness', weeks: 4, hours: 6, cost: 1450, minSmarts: 38, skill: 'Dietary Wellness', smartsBoost: 4 },
  { id: 'sc_fitness_instruct', name: 'Group Fitness & Gym Floor Instruction', category: 'Health & Wellness', weeks: 5, hours: 8, cost: 2100, minSmarts: 36, skill: 'Conditioning', smartsBoost: 3 },
  { id: 'sc_hiv_counselling', name: 'Community Health Outreach & Adherence', category: 'Health & Wellness', weeks: 4, hours: 6, cost: 1100, minSmarts: 38, skill: 'Patient Outreach', smartsBoost: 4 },
  { id: 'sc_mental_first_aid', name: 'Mental Health First Aid & Peer Support', category: 'Health & Wellness', weeks: 3, hours: 5, cost: 1200, minSmarts: 40, skill: 'Crisis Listening', smartsBoost: 4 },
  { id: 'sc_med_reception', name: 'Medical Practice Reception & Billing Codes', category: 'Health & Wellness', weeks: 5, hours: 6, cost: 2200, minSmarts: 42, skill: 'Medical Admin', smartsBoost: 4 },
  { id: 'sc_sports_massage', name: 'Sports Recovery & Taping Workshop', category: 'Health & Wellness', weeks: 4, hours: 6, cost: 1950, minSmarts: 38, skill: 'Athlete Recovery', smartsBoost: 3 },
  { id: 'sc_beauty_salon', name: 'Nail Tech, Barbering & Salon Hygiene', category: 'Health & Wellness', weeks: 4, hours: 8, cost: 1650, minSmarts: 30, skill: 'Personal Grooming', smartsBoost: 3 },
  { id: 'sc_child_safety', name: 'Early Childhood Safety & Hygiene', category: 'Health & Wellness', weeks: 3, hours: 6, cost: 1050, minSmarts: 32, skill: 'Crèche Safety', smartsBoost: 3 },

  // Agriculture & Green (8)
  { id: 'sc_poultry_prod', name: 'Commercial Poultry Broiler Farming', category: 'Agriculture & Green', weeks: 4, hours: 8, cost: 1400, minSmarts: 34, skill: 'Flock Management', smartsBoost: 4 },
  { id: 'sc_hydroponics', name: 'Urban Hydroponics & Tunnel Veg', category: 'Agriculture & Green', weeks: 5, hours: 8, cost: 2200, minSmarts: 42, skill: 'Controlled Irrigation', smartsBoost: 5 },
  { id: 'sc_soil_compost', name: 'Soil Health, Drip Irrigation & Yield', category: 'Agriculture & Green', weeks: 4, hours: 6, cost: 1500, minSmarts: 38, skill: 'Agronomy Basics', smartsBoost: 4 },
  { id: 'sc_livestock_care', name: 'Smallholder Cattle & Goat Husbandry', category: 'Agriculture & Green', weeks: 5, hours: 8, cost: 1600, minSmarts: 34, skill: 'Herd Care', smartsBoost: 4 },
  { id: 'sc_beekeeping', name: 'Apiculture & Raw Honey Harvesting', category: 'Agriculture & Green', weeks: 3, hours: 6, cost: 1350, minSmarts: 36, skill: 'Hive Keeping', smartsBoost: 3 },
  { id: 'sc_recycling_waste', name: 'Waste Sorting & Buy-Back Centre Ops', category: 'Agriculture & Green', weeks: 3, hours: 6, cost: 900, minSmarts: 30, skill: 'Circular Economy', smartsBoost: 3 },
  { id: 'sc_eco_guiding', name: 'Nature Trail & Birding Guiding Intro', category: 'Agriculture & Green', weeks: 4, hours: 8, cost: 2100, minSmarts: 40, skill: 'Bush Interpretation', smartsBoost: 4 },
  { id: 'sc_food_garden', name: 'Seedling Nursery & Market Gardening', category: 'Agriculture & Green', weeks: 3, hours: 6, cost: 850, minSmarts: 28, skill: 'Propagating Crops', smartsBoost: 3 },

  // Hospitality & Retail (10)
  { id: 'sc_barista_pro', name: 'Specialty Barista & Espresso Craft', category: 'Hospitality & Retail', weeks: 3, hours: 8, cost: 1300, minSmarts: 30, skill: 'Latte Art & Coffee', smartsBoost: 3 },
  { id: 'sc_bakery_pastry', name: 'Artisanal Baking & Confectionery', category: 'Hospitality & Retail', weeks: 5, hours: 10, cost: 1900, minSmarts: 34, skill: 'Commercial Baking', smartsBoost: 3 },
  { id: 'sc_food_safety', name: 'HACCP Food Hygiene & Kitchen Safety', category: 'Hospitality & Retail', weeks: 2, hours: 6, cost: 950, minSmarts: 32, skill: 'Kitchen Compliance', smartsBoost: 3 },
  { id: 'sc_front_desk', name: 'Hotel Front Desk & Guest Concierge', category: 'Hospitality & Retail', weeks: 4, hours: 8, cost: 1750, minSmarts: 36, skill: 'Booking Systems', smartsBoost: 4 },
  { id: 'sc_mixology', name: 'Responsible Bartending & Mixology', category: 'Hospitality & Retail', weeks: 3, hours: 6, cost: 1500, minSmarts: 32, skill: 'Beverage Service', smartsBoost: 3 },
  { id: 'sc_shisanyama_catering', name: 'Mobile Catering & Street Food Compliance', category: 'Hospitality & Retail', weeks: 4, hours: 8, cost: 1450, minSmarts: 34, skill: 'Event Catering', smartsBoost: 4 },
  { id: 'sc_housekeeping_sup', name: 'Lodge Housekeeping Supervision', category: 'Hospitality & Retail', weeks: 3, hours: 6, cost: 1200, minSmarts: 30, skill: 'Hospitality Standards', smartsBoost: 3 },
  { id: 'sc_butchery_skills', name: 'Retail Blockman & Butchery Cuts', category: 'Hospitality & Retail', weeks: 4, hours: 10, cost: 1750, minSmarts: 32, skill: 'Meat Processing', smartsBoost: 3 },
  { id: 'sc_tour_host', name: 'Township Cultural Tour Hosting', category: 'Hospitality & Retail', weeks: 3, hours: 6, cost: 1100, minSmarts: 36, skill: 'Tourism Guiding', smartsBoost: 4 },
  { id: 'sc_pos_cashier', name: 'Retail POS Cash-Up & Loss Prevention', category: 'Hospitality & Retail', weeks: 2, hours: 6, cost: 750, minSmarts: 28, skill: 'Till Reconciliation', smartsBoost: 3 },

  // Civic & Career Prep (10)
  { id: 'sc_cv_interview', name: 'CV Writing & Job Interview Readiness', category: 'Civic & Career Prep', weeks: 2, hours: 5, cost: 450, minSmarts: 25, skill: 'Career Positioning', smartsBoost: 3 },
  { id: 'sc_k53_learners', name: 'K53 Road Rules & Learner Test Prep', category: 'Civic & Career Prep', weeks: 2, hours: 5, cost: 550, minSmarts: 25, skill: 'Road Code', smartsBoost: 3 },
  { id: 'sc_ward_committee', name: 'Municipal IDP & Ward Budgeting Intro', category: 'Civic & Career Prep', weeks: 4, hours: 6, cost: 1200, minSmarts: 44, skill: 'Local Government', smartsBoost: 4 },
  { id: 'sc_paralegal_intro', name: 'Community Advice & Labour Law Rights', category: 'Civic & Career Prep', weeks: 6, hours: 8, cost: 2100, minSmarts: 48, skill: 'CCMA & Tenant Rights', smartsBoost: 5 },
  { id: 'sc_isizulu_comm', name: 'Conversational isiZulu Workplace Course', category: 'Civic & Career Prep', weeks: 6, hours: 5, cost: 1100, minSmarts: 32, skill: 'Multilingual Comm', smartsBoost: 4 },
  { id: 'sc_sepedi_comm', name: 'Conversational Sepedi / Setswana Course', category: 'Civic & Career Prep', weeks: 6, hours: 5, cost: 1100, minSmarts: 32, skill: 'Multilingual Comm', smartsBoost: 4 },
  { id: 'sc_sign_language', name: 'South African Sign Language (SASL) Intro', category: 'Civic & Career Prep', weeks: 6, hours: 6, cost: 1250, minSmarts: 36, skill: 'Inclusive Comm', smartsBoost: 4 },
  { id: 'sc_conflict_med', name: 'Conflict Resolution & Community Mediation', category: 'Civic & Career Prep', weeks: 4, hours: 6, cost: 1600, minSmarts: 42, skill: 'Dispute Settlement', smartsBoost: 4 },
  { id: 'sc_travel_agency', name: 'Visa Documentation & Travel Desk Admin', category: 'Civic & Career Prep', weeks: 4, hours: 6, cost: 1850, minSmarts: 42, skill: 'Itinerary & Passports', smartsBoost: 4 },
  { id: 'sc_tutor_skills', name: 'After-School Literacy & Maths Tutoring', category: 'Civic & Career Prep', weeks: 4, hours: 6, cost: 950, minSmarts: 48, skill: 'Learner Support', smartsBoost: 4 },
];

const PROVIDERS_BY_CAT: Record<ShortCourseCategory, string> = {
  'Business & Management': 'Mzansi Enterprise Institute',
  'Technology & Digital': 'Tshwane Digital Skills Hub',
  'Finance & Compliance': 'SA Accounting & Compliance Short Lab',
  'Creative & Media': 'Braamfontein Creative Academy',
  'Trades & Safety': 'Ekurhuleni Artisan Workshop',
  'Health & Wellness': 'Pretoria Care & First Aid Centre',
  'Agriculture & Green': 'Lowveld Agri Skills Academy',
  'Hospitality & Retail': 'Cape & Gauteng Hospitality Hub',
  'Civic & Career Prep': 'Civic & Workplace Readiness Centre',
};

export const SHORT_COURSES_CATALOG: ShortCourseDef[] = RAW_SHORT_COURSES.map((r) => ({
  id: r.id,
  name: r.name,
  category: r.category,
  provider: PROVIDERS_BY_CAT[r.category],
  durationWeeks: r.weeks,
  hoursPerWeek: r.hours,
  cost: r.cost,
  minAge: 16,
  minSmarts: r.minSmarts,
  accreditationLabel: `Skills Certificate (${r.weeks} Weeks · Non-Degree)`,
  skillGainLabel: r.skill,
  smartsBoost: r.smartsBoost,
  neverUnlocksRegulatedProfession: true,
  assessmentPassMinSmarts: Math.max(25, r.minSmarts - 4),
}));

export function getShortCourseById(id: string): ShortCourseDef | undefined {
  return SHORT_COURSES_CATALOG.find((c) => c.id === id);
}
