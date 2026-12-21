export type VisaPolicy = 'visa_free' | 'visa_on_arrival' | 'evisa' | 'embassy_visa';
export type WorldRegion = 'Africa' | 'Europe' | 'Asia' | 'North America' | 'South America' | 'Oceania';

export interface WorldCountryDef {
  code: string;
  name: string;
  flag: string;
  region: WorldRegion;
  capital: string;
  currencyCode: string;
  zarPerUnit: number;
  flightReturnZar: number;
  dailyCostZar: number;
  visaForSA: VisaPolicy;
  visaFeeZar: number;
  visaDays: number;
  cities: [string, string, string];
  attractions: [string, string, string];
  climate: string;
  safetyScore: number; // 1-100
  localLawNote: string;
}

interface RawCountryTuple {
  c: string; // code
  n: string; // name
  f: string; // flag
  r: WorldRegion;
  cap: string;
  cur: string;
  fx: number; // ZAR per 1 unit
  flt: number;
  day: number;
  v: VisaPolicy;
  vf: number;
  vd: number;
  ct: [string, string, string];
  at: [string, string, string];
  cl: string;
  sf: number;
  law: string;
}

const RAW_COUNTRIES: RawCountryTuple[] = [
  // AFRICA (48 countries)
  { c: 'ZA', n: 'South Africa', f: '🇿🇦', r: 'Africa', cap: 'Pretoria', cur: 'ZAR', fx: 1, flt: 2200, day: 1200, v: 'visa_free', vf: 0, vd: 0, ct: ['Johannesburg', 'Cape Town', 'Durban'], at: ['Table Mountain', 'Kruger National Park', 'Union Buildings'], cl: 'Temperate / Subtropical', sf: 58, law: 'Domestic travel with Smart ID or Passport' },
  { c: 'NA', n: 'Namibia', f: '🇳🇦', r: 'Africa', cap: 'Windhoek', cur: 'NAD', fx: 1, flt: 4800, day: 1650, v: 'visa_free', vf: 0, vd: 0, ct: ['Windhoek', 'Swakopmund', 'Walvis Bay'], at: ['Sossusvlei Dunes', 'Etosha Park', 'Skeleton Coast'], cl: 'Arid Desert', sf: 72, law: '90 days visa-free for SA citizens' },
  { c: 'BW', n: 'Botswana', f: '🇧🇼', r: 'Africa', cap: 'Gaborone', cur: 'BWP', fx: 1.38, flt: 4200, day: 1850, v: 'visa_free', vf: 0, vd: 0, ct: ['Gaborone', 'Maun', 'Francistown'], at: ['Okavango Delta', 'Chobe National Park', 'Makgadikgadi'], cl: 'Semi-Arid', sf: 78, law: 'Strict wildlife conservation penalties' },
  { c: 'SZ', n: 'Eswatini', f: '🇸🇿', r: 'Africa', cap: 'Mbabane', cur: 'SZL', fx: 1, flt: 2600, day: 1100, v: 'visa_free', vf: 0, vd: 0, ct: ['Mbabane', 'Manzini', 'Ezulwini'], at: ['Mlilwane Reserve', 'Sibebe Rock', 'Mantenga Falls'], cl: 'Highveld / Subtropical', sf: 68, law: 'Passport required at Oshoek border' },
  { c: 'LS', n: 'Lesotho', f: '🇱🇸', r: 'Africa', cap: 'Maseru', cur: 'LSL', fx: 1, flt: 2500, day: 1050, v: 'visa_free', vf: 0, vd: 0, ct: ['Maseru', 'Teyateyaneng', 'Mafeteng'], at: ['Maletsunyane Falls', 'Afriski', 'Katse Dam'], cl: 'Alpine Highland', sf: 66, law: 'Passport required at Maseru Bridge' },
  { c: 'MZ', n: 'Mozambique', f: '🇲🇿', r: 'Africa', cap: 'Maputo', cur: 'MZN', fx: 0.29, flt: 4500, day: 1700, v: 'visa_free', vf: 0, vd: 0, ct: ['Maputo', 'Vilankulo', 'Pemba'], at: ['Bazaruto Archipelago', 'Tofo Beach', 'Maputo Fortress'], cl: 'Tropical Coastal', sf: 62, law: 'Carry passport copy at coastal roadblocks' },
  { c: 'ZW', n: 'Zimbabwe', f: '🇿🇼', r: 'Africa', cap: 'Harare', cur: 'USD', fx: 18.4, flt: 4400, day: 1600, v: 'visa_free', vf: 0, vd: 0, ct: ['Harare', 'Bulawayo', 'Victoria Falls'], at: ['Victoria Falls', 'Great Zimbabwe', 'Hwange Park'], cl: 'Tropical Savanna', sf: 64, law: 'Camouflage clothing prohibited for civilians' },
  { c: 'ZM', n: 'Zambia', f: '🇿🇲', r: 'Africa', cap: 'Lusaka', cur: 'ZMW', fx: 0.72, flt: 5200, day: 1750, v: 'visa_free', vf: 0, vd: 0, ct: ['Lusaka', 'Livingstone', 'Ndola'], at: ['Mosi-oa-Tunya Falls', 'South Luangwa', 'Lake Kariba'], cl: 'Tropical Highland', sf: 70, law: '90 days visa-free for SA passport' },
  { c: 'MW', n: 'Malawi', f: '🇲🇼', r: 'Africa', cap: 'Lilongwe', cur: 'MWK', fx: 0.011, flt: 6100, day: 1300, v: 'visa_free', vf: 0, vd: 0, ct: ['Lilongwe', 'Blantyre', 'Mangochi'], at: ['Lake Malawi', 'Mount Mulanje', 'Liwonde Park'], cl: 'Warm Tropical', sf: 71, law: 'Visa-free SADC entry' },
  { c: 'TZ', n: 'Tanzania', f: '🇹🇿', r: 'Africa', cap: 'Dodoma', cur: 'TZS', fx: 0.007, flt: 7800, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['Dar es Salaam', 'Zanzibar', 'Arusha'], at: ['Serengeti', 'Mount Kilimanjaro', 'Stone Town'], cl: 'Equatorial Coastal', sf: 70, law: 'Single-use plastic bags banned' },
  { c: 'KE', n: 'Kenya', f: '🇰🇪', r: 'Africa', cap: 'Nairobi', cur: 'KES', fx: 0.14, flt: 8400, day: 2300, v: 'evisa', vf: 650, vd: 3, ct: ['Nairobi', 'Mombasa', 'Kisumu'], at: ['Maasai Mara', 'Diani Beach', 'Nairobi National Park'], cl: 'Tropical / Highland', sf: 66, law: 'Electronic Travel Authorisation (eTA) required' },
  { c: 'MU', n: 'Mauritius', f: '🇲🇺', r: 'Africa', cap: 'Port Louis', cur: 'MUR', fx: 0.4, flt: 8900, day: 2800, v: 'visa_free', vf: 0, vd: 0, ct: ['Port Louis', 'Grand Baie', 'Flic en Flac'], at: ['Le Morne Brabant', 'Chamarel', 'Black River Gorges'], cl: 'Tropical Island', sf: 84, law: 'Zero-tolerance narcotics laws' },
  { c: 'SC', n: 'Seychelles', f: '🇸🇨', r: 'Africa', cap: 'Victoria', cur: 'SCR', fx: 1.35, flt: 11200, day: 3900, v: 'visa_free', vf: 0, vd: 0, ct: ['Victoria', 'Beau Vallon', 'Praslin'], at: ['Anse Source d’Argent', 'Vallée de Mai', 'Morne Seychellois'], cl: 'Tropical Marine', sf: 86, law: 'Travel Authorisation form online before flight' },
  { c: 'MG', n: 'Madagascar', f: '🇲🇬', r: 'Africa', cap: 'Antananarivo', cur: 'MGA', fx: 0.004, flt: 8600, day: 1550, v: 'visa_on_arrival', vf: 650, vd: 0, ct: ['Antananarivo', 'Nosy Be', 'Toamasina'], at: ['Avenue of Baobabs', 'Tsingy de Bemaraha', 'Isalo'], cl: 'Tropical Island', sf: 61, law: 'Restricted wildlife & fossil export rules' },
  { c: 'AO', n: 'Angola', f: '🇦🇴', r: 'Africa', cap: 'Luanda', cur: 'AOA', fx: 0.02, flt: 7400, day: 2600, v: 'visa_free', vf: 0, vd: 0, ct: ['Luanda', 'Benguela', 'Lubango'], at: ['Kalandula Falls', 'Tundavala Gap', 'Kissama Park'], cl: 'Tropical Coastal', sf: 63, law: 'Photography of government buildings restricted' },
  { c: 'NA_GH' as never as string, n: 'Ghana', f: '🇬🇭', r: 'Africa', cap: 'Accra', cur: 'GHS', fx: 1.22, flt: 11500, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['Accra', 'Kumasi', 'Cape Coast'], at: ['Cape Coast Castle', 'Kakum Canopy', 'Labadi Beach'], cl: 'Tropical Humid', sf: 75, law: 'Yellow fever vaccination certificate mandatory' },
  { c: 'NG', n: 'Nigeria', f: '🇳🇬', r: 'Africa', cap: 'Abuja', cur: 'NGN', fx: 0.012, flt: 11800, day: 2400, v: 'evisa', vf: 1850, vd: 5, ct: ['Lagos', 'Abuja', 'Port Harcourt'], at: ['Lekki Conservation', 'Zuma Rock', 'Nike Art Gallery'], cl: 'Equatorial', sf: 52, law: 'Biometric visa/e-Visa required from Nigerian mission' },
  { c: 'EG', n: 'Egypt', f: '🇪🇬', r: 'Africa', cap: 'Cairo', cur: 'EGP', fx: 0.38, flt: 13200, day: 1800, v: 'embassy_visa', vf: 950, vd: 10, ct: ['Cairo', 'Luxor', 'Sharm El-Sheikh'], at: ['Giza Pyramids', 'Karnak Temple', 'Red Sea Reef'], cl: 'Mediterranean / Desert', sf: 68, law: 'Apply at Egyptian Embassy before departure' },
  { c: 'MA', n: 'Morocco', f: '🇲🇦', r: 'Africa', cap: 'Rabat', cur: 'MAD', fx: 1.85, flt: 14800, day: 2200, v: 'evisa', vf: 1450, vd: 4, ct: ['Marrakesh', 'Casablanca', 'Chefchaouen'], at: ['Jemaa el-Fnaa', 'Hassan II Mosque', 'Atlas Mountains'], cl: 'Mediterranean', sf: 77, law: 'Drones strictly banned without ministry permit' },
  { c: 'ET', n: 'Ethiopia', f: '🇪🇹', r: 'Africa', cap: 'Addis Ababa', cur: 'ETB', fx: 0.15, flt: 9400, day: 1650, v: 'evisa', vf: 1500, vd: 3, ct: ['Addis Ababa', 'Lalibela', 'Bahir Dar'], at: ['Rock-Hewn Churches', 'Simien Mountains', 'National Museum'], cl: 'Highland Temperate', sf: 65, law: 'Foreign currency declaration at Bole Airport' },
  { c: 'RW', n: 'Rwanda', f: '🇷🇼', r: 'Africa', cap: 'Kigali', cur: 'RWF', fx: 0.014, flt: 9800, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['Kigali', 'Musanze', 'Rubavu'], at: ['Volcanoes National Park', 'Kigali Memorial', 'Lake Kivu'], cl: 'Highland Mild', sf: 85, law: 'Plastic bags strictly banned at airport' },
  { c: 'UG', n: 'Uganda', f: '🇺🇬', r: 'Africa', cap: 'Kampala', cur: 'UGX', fx: 0.005, flt: 9200, day: 1750, v: 'evisa', vf: 950, vd: 4, ct: ['Kampala', 'Entebbe', 'Jinja'], at: ['Bwindi Forest', 'Source of the Nile', 'Murchison Falls'], cl: 'Equatorial', sf: 66, law: 'Yellow fever card checked on arrival' },
  { c: 'SN', n: 'Senegal', f: '🇸🇳', r: 'Africa', cap: 'Dakar', cur: 'XOF', fx: 0.03, flt: 14500, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['Dakar', 'Saint-Louis', 'Saly'], at: ['Gorée Island', 'Pink Lake Retba', 'Renaissance Monument'], cl: 'Sahelian Coastal', sf: 72, law: 'French widely spoken; visa-free 90 days' },
  { c: 'TN', n: 'Tunisia', f: '🇹🇳', r: 'Africa', cap: 'Tunis', cur: 'TND', fx: 5.9, flt: 14200, day: 1900, v: 'visa_free', vf: 0, vd: 0, ct: ['Tunis', 'Sousse', 'Djerba'], at: ['Carthage Ruins', 'El Jem Amphitheatre', 'Sidi Bou Said'], cl: 'Mediterranean', sf: 73, law: 'Dinar cannot be exported beyond small limits' },
  { c: 'DZ', n: 'Algeria', f: '🇩🇿', r: 'Africa', cap: 'Algiers', cur: 'DZD', fx: 0.14, flt: 15200, day: 1850, v: 'embassy_visa', vf: 1300, vd: 14, ct: ['Algiers', 'Oran', 'Constantine'], at: ['Casbah of Algiers', 'Tassili n’Ajjer', 'Timgad'], cl: 'Mediterranean / Saharan', sf: 67, law: 'Embassy visa + hotel invitation required' },
  { c: 'CI', n: "Côte d'Ivoire", f: '🇨🇮', r: 'Africa', cap: 'Yamoussoukro', cur: 'XOF', fx: 0.03, flt: 13400, day: 2200, v: 'evisa', vf: 1400, vd: 5, ct: ['Abidjan', 'Yamoussoukro', 'Grand-Bassam'], at: ['Basilica of Our Lady', 'Banco Park', 'Assinie Beach'], cl: 'Tropical', sf: 66, law: 'Pre-approved e-Visa pickup at Abidjan Airport' },
  { c: 'CM', n: 'Cameroon', f: '🇨🇲', r: 'Africa', cap: 'Yaoundé', cur: 'XAF', fx: 0.03, flt: 12900, day: 1900, v: 'evisa', vf: 1800, vd: 5, ct: ['Yaoundé', 'Douala', 'Kribi'], at: ['Mount Cameroon', 'Waza Park', 'Lobe Waterfalls'], cl: 'Equatorial', sf: 57, law: 'Mandatory online e-Visa prior to travel' },
  { c: 'CV', n: 'Cabo Verde', f: '🇨🇻', r: 'Africa', cap: 'Praia', cur: 'CVE', fx: 0.18, flt: 15800, day: 2300, v: 'visa_free', vf: 0, vd: 0, ct: ['Praia', 'Mindelo', 'Santa Maria'], at: ['Pico do Fogo', 'Sal Salt Flats', 'Santo Antão'], cl: 'Tropical Dry', sf: 80, law: 'Airport security tax paid online before arrival' },
  { c: 'BJ', n: 'Benin', f: '🇧🇯', r: 'Africa', cap: 'Porto-Novo', cur: 'XOF', fx: 0.03, flt: 13800, day: 1700, v: 'visa_free', vf: 0, vd: 0, ct: ['Cotonou', 'Ouidah', 'Abomey'], at: ['Ganvié Lake Village', 'Door of No Return', 'Pendjari'], cl: 'Tropical', sf: 68, law: 'Visa-free for African passport holders' },
  { c: 'TG', n: 'Togo', f: '🇹🇬', r: 'Africa', cap: 'Lomé', cur: 'XOF', fx: 0.03, flt: 13600, day: 1650, v: 'visa_on_arrival', vf: 550, vd: 0, ct: ['Lomé', 'Kpalimé', 'Kara'], at: ['Koutammakou', 'Lomé Grand Market', 'Lake Togo'], cl: 'Tropical', sf: 66, law: 'E-Visa / VoA available for 15 days' },
  { c: 'GA', n: 'Gabon', f: '🇬🇦', r: 'Africa', cap: 'Libreville', cur: 'XAF', fx: 0.03, flt: 13100, day: 2500, v: 'visa_free', vf: 0, vd: 0, ct: ['Libreville', 'Port-Gentil', 'Franceville'], at: ['Loango National Park', 'Lopé Park', 'Pointe Denis'], cl: 'Equatorial Rainforest', sf: 67, law: 'Yellow fever certificate required' },
  { c: 'CG', n: 'Republic of the Congo', f: '🇨🇬', r: 'Africa', cap: 'Brazzaville', cur: 'XAF', fx: 0.03, flt: 11400, day: 2300, v: 'embassy_visa', vf: 1600, vd: 10, ct: ['Brazzaville', 'Pointe-Noire', 'Dolisie'], at: ['Odzala-Kokoua', 'Congo River Rapids', 'Diosso Gorge'], cl: 'Equatorial', sf: 59, law: 'Embassy visa required before boarding' },
  { c: 'CD', n: 'DR Congo', f: '🇨🇩', r: 'Africa', cap: 'Kinshasa', cur: 'CDF', fx: 0.0066, flt: 10500, day: 2400, v: 'embassy_visa', vf: 2100, vd: 12, ct: ['Kinshasa', 'Lubumbashi', 'Goma'], at: ['Virunga Park', 'Lola ya Bonobo', 'Zongo Falls'], cl: 'Equatorial', sf: 44, law: 'Embassy visa & invitation letter required' },
  { c: 'SL', n: 'Sierra Leone', f: '🇸🇱', r: 'Africa', cap: 'Freetown', cur: 'SLE', fx: 0.82, flt: 15200, day: 1900, v: 'visa_on_arrival', vf: 1450, vd: 0, ct: ['Freetown', 'Bo', 'Kenema'], at: ['Tokeh Beach', 'Tacugama Sanctuary', 'Bunce Island'], cl: 'Tropical Monsoon', sf: 64, law: 'Visa on arrival at Lungi Airport' },
  { c: 'GM', n: 'The Gambia', f: '🇬🇲', r: 'Africa', cap: 'Banjul', cur: 'GMD', fx: 0.27, flt: 15400, day: 1700, v: 'visa_on_arrival', vf: 900, vd: 0, ct: ['Banjul', 'Serekunda', 'Kololi'], at: ['Kunta Kinteh Island', 'Abuko Reserve', 'Kachikally Pool'], cl: 'Tropical Savanna', sf: 70, law: 'Entry security fee payable at airport' },
  { c: 'MR', n: 'Mauritania', f: '🇲🇷', r: 'Africa', cap: 'Nouakchott', cur: 'MRU', fx: 0.46, flt: 16500, day: 1800, v: 'visa_on_arrival', vf: 1100, vd: 0, ct: ['Nouakchott', 'Nouadhibou', 'Chinguetti'], at: ['Richat Structure', 'Banc d’Arguin', 'Chinguetti Libraries'], cl: 'Saharan Desert', sf: 61, law: 'Dry country; alcohol strictly prohibited' },
  { c: 'DJ', n: 'Djibouti', f: '🇩🇯', r: 'Africa', cap: 'Djibouti', cur: 'DJF', fx: 0.1, flt: 13900, day: 2400, v: 'evisa', vf: 850, vd: 3, ct: ['Djibouti City', 'Tadjoura', 'Ali Sabieh'], at: ['Lake Assal', 'Day Forest', 'Moucha Island'], cl: 'Hot Arid', sf: 69, law: 'Obtain e-Visa online before arrival' },
  { c: 'ST', n: 'São Tomé & Príncipe', f: '🇸🇹', r: 'Africa', cap: 'São Tomé', cur: 'STN', fx: 0.81, flt: 14900, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['São Tomé', 'Santo António', 'Neves'], at: ['Pico Cão Grande', 'Obo Park', 'Ilhéu das Rolas'], cl: 'Equatorial Island', sf: 81, law: '15 days visa-free entry' },
  { c: 'BI', n: 'Burundi', f: '🇧🇮', r: 'Africa', cap: 'Gitega', cur: 'BIF', fx: 0.0063, flt: 11900, day: 1600, v: 'visa_on_arrival', vf: 1650, vd: 0, ct: ['Bujumbura', 'Gitega', 'Ngozi'], at: ['Lake Tanganyika', 'Rusizi Park', 'Karera Falls'], cl: 'Equatorial Highland', sf: 54, law: 'Visa on arrival at Bujumbura Airport' },
  { c: 'BF', n: 'Burkina Faso', f: '🇧🇫', r: 'Africa', cap: 'Ouagadougou', cur: 'XOF', fx: 0.03, flt: 14600, day: 1650, v: 'evisa', vf: 1300, vd: 5, ct: ['Ouagadougou', 'Bobo-Dioulasso', 'Banfora'], at: ['Sindou Peaks', 'Karfiguéla Falls', 'Grand Mosque'], cl: 'Sahelian', sf: 45, law: 'E-Visa & security registration required' },
  { c: 'ML', n: 'Mali', f: '🇲🇱', r: 'Africa', cap: 'Bamako', cur: 'XOF', fx: 0.03, flt: 15100, day: 1700, v: 'embassy_visa', vf: 1400, vd: 10, ct: ['Bamako', 'Sikasso', 'Ségou'], at: ['Djenné Mosque', 'Bandiagara Cliffs', 'National Museum'], cl: 'Sahelian', sf: 43, law: 'Embassy visa required prior to travel' },
  { c: 'NE', n: 'Niger', f: '🇳🇪', r: 'Africa', cap: 'Niamey', cur: 'XOF', fx: 0.03, flt: 15500, day: 1650, v: 'embassy_visa', vf: 1450, vd: 12, ct: ['Niamey', 'Zinder', 'Agadez'], at: ['W National Park', 'Agadez Grand Mosque', 'Tenere'], cl: 'Saharan', sf: 42, law: 'Embassy visa required' },
  { c: 'TD', n: 'Chad', f: '🇹🇩', r: 'Africa', cap: "N'Djamena", cur: 'XAF', fx: 0.03, flt: 15600, day: 2100, v: 'embassy_visa', vf: 2200, vd: 12, ct: ["N'Djamena", 'Moundou', 'Sarh'], at: ['Zakouma Park', 'Lakes of Ounianga', 'Ennedi Plateau'], cl: 'Saharan / Sahel', sf: 46, law: 'Police registration required within 72h' },
  { c: 'SD', n: 'Sudan', f: '🇸🇩', r: 'Africa', cap: 'Khartoum', cur: 'SDG', fx: 0.031, flt: 14400, day: 1750, v: 'embassy_visa', vf: 1700, vd: 14, ct: ['Port Sudan', 'Khartoum', 'Kassala'], at: ['Pyramids of Meroë', 'Sanganeb Reef', 'Taka Mountains'], cl: 'Arid', sf: 38, law: 'Embassy visa & travel permit required' },
  { c: 'SS', n: 'South Sudan', f: '🇸🇸', r: 'Africa', cap: 'Juba', cur: 'SSP', fx: 0.014, flt: 12800, day: 2300, v: 'evisa', vf: 1850, vd: 5, ct: ['Juba', 'Wau', 'Malakal'], at: ['Boma Park', 'White Nile', 'Bandingilo Migration'], cl: 'Tropical', sf: 39, law: 'Carry passport & e-Visa printout everywhere' },
  { c: 'ER', n: 'Eritrea', f: '🇪🇷', r: 'Africa', cap: 'Asmara', cur: 'ERN', fx: 1.22, flt: 14800, day: 1850, v: 'embassy_visa', vf: 1350, vd: 14, ct: ['Asmara', 'Massawa', 'Keren'], at: ['Asmara Art Deco', 'Dahlak Archipelago', 'Qohaito'], cl: 'Highland / Coastal', sf: 64, law: 'Travel outside Asmara requires permit' },
  { c: 'SO', n: 'Somalia', f: '🇸🇴', r: 'Africa', cap: 'Mogadishu', cur: 'SOS', fx: 0.032, flt: 14100, day: 2100, v: 'embassy_visa', vf: 1500, vd: 10, ct: ['Mogadishu', 'Hargeisa', 'Bosaso'], at: ['Laas Geel Caves', 'Lido Beach', 'Berbera Coast'], cl: 'Arid Coastal', sf: 34, law: 'Embassy approval & local escort advised' },
  { c: 'LR', n: 'Liberia', f: '🇱🇷', r: 'Africa', cap: 'Monrovia', cur: 'LRD', fx: 0.095, flt: 15600, day: 2100, v: 'embassy_visa', vf: 1850, vd: 10, ct: ['Monrovia', 'Gbarnga', 'Buchanan'], at: ['Sapo National Park', 'Robertsport Surf', 'Providence Island'], cl: 'Tropical', sf: 58, law: 'Embassy visa required before arrival' },

  // EUROPE (39 countries)
  { c: 'GB', n: 'United Kingdom', f: '🇬🇧', r: 'Europe', cap: 'London', cur: 'GBP', fx: 23.4, flt: 16500, day: 4600, v: 'embassy_visa', vf: 2700, vd: 15, ct: ['London', 'Manchester', 'Edinburgh'], at: ['Tower of London', 'British Museum', 'Edinburgh Castle'], cl: 'Temperate Maritime', sf: 81, law: 'Standard Visitor Visa issued by UKVI Embassy/TLS' },
  { c: 'IE', n: 'Ireland', f: '🇮🇪', r: 'Europe', cap: 'Dublin', cur: 'EUR', fx: 19.9, flt: 17200, day: 4300, v: 'visa_free', vf: 0, vd: 0, ct: ['Dublin', 'Galway', 'Cork'], at: ['Cliffs of Moher', 'Trinity College', 'Ring of Kerry'], cl: 'Mild Oceanic', sf: 85, law: 'Visa-free for SA passport holders (90 days)' },
  { c: 'FR', n: 'France', f: '🇫🇷', r: 'Europe', cap: 'Paris', cur: 'EUR', fx: 19.9, flt: 16800, day: 4400, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Paris', 'Lyon', 'Nice'], at: ['Eiffel Tower', 'Louvre Museum', 'French Riviera'], cl: 'Temperate / Mediterranean', sf: 79, law: 'Schengen Visa required via French Consulate' },
  { c: 'DE', n: 'Germany', f: '🇩🇪', r: 'Europe', cap: 'Berlin', cur: 'EUR', fx: 19.9, flt: 16900, day: 3900, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Berlin', 'Munich', 'Frankfurt'], at: ['Brandenburg Gate', 'Neuschwanstein', 'Black Forest'], cl: 'Continental Temperate', sf: 84, law: 'Schengen Visa via German Embassy; Sunday quiet laws' },
  { c: 'NL', n: 'Netherlands', f: '🇳🇱', r: 'Europe', cap: 'Amsterdam', cur: 'EUR', fx: 19.9, flt: 16600, day: 4200, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Amsterdam', 'Rotterdam', 'Utrecht'], at: ['Rijksmuseum', 'Anne Frank House', 'Keukenhof'], cl: 'Maritime', sf: 85, law: 'Schengen Visa via Netherlands Embassy' },
  { c: 'ES', n: 'Spain', f: '🇪🇸', r: 'Europe', cap: 'Madrid', cur: 'EUR', fx: 19.9, flt: 16400, day: 3600, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Madrid', 'Barcelona', 'Seville'], at: ['Sagrada Família', 'Alhambra', 'Prado Museum'], cl: 'Mediterranean', sf: 82, law: 'Schengen Visa via Spanish Consulate' },
  { c: 'IT', n: 'Italy', f: '🇮🇹', r: 'Europe', cap: 'Rome', cur: 'EUR', fx: 19.9, flt: 16700, day: 3800, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Rome', 'Milan', 'Florence'], at: ['Colosseum', 'Venice Canals', 'Uffizi Gallery'], cl: 'Mediterranean', sf: 80, law: 'Schengen Visa; ticket validation on local trains' },
  { c: 'PT', n: 'Portugal', f: '🇵🇹', r: 'Europe', cap: 'Lisbon', cur: 'EUR', fx: 19.9, flt: 16900, day: 3300, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Lisbon', 'Porto', 'Faro'], at: ['Belém Tower', 'Sintra Palaces', 'Douro Valley'], cl: 'Atlantic Mediterranean', sf: 86, law: 'Schengen Visa via Portuguese Consulate' },
  { c: 'CH', n: 'Switzerland', f: '🇨🇭', r: 'Europe', cap: 'Bern', cur: 'CHF', fx: 20.8, flt: 17400, day: 5500, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Zurich', 'Geneva', 'Lucerne'], at: ['Matterhorn', 'Lake Geneva', 'Jungfraujoch'], cl: 'Alpine', sf: 92, law: 'Schengen Visa; strict public transport & traffic fines' },
  { c: 'BE', n: 'Belgium', f: '🇧🇪', r: 'Europe', cap: 'Brussels', cur: 'EUR', fx: 19.9, flt: 16800, day: 3900, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Brussels', 'Bruges', 'Antwerp'], at: ['Grand Place', 'Atomium', 'Bruges Canals'], cl: 'Maritime', sf: 80, law: 'Schengen Visa via Belgian Embassy' },
  { c: 'AT', n: 'Austria', f: '🇦🇹', r: 'Europe', cap: 'Vienna', cur: 'EUR', fx: 19.9, flt: 17100, day: 3900, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Vienna', 'Salzburg', 'Innsbruck'], at: ['Schönbrunn Palace', 'Hallstatt', 'Vienna State Opera'], cl: 'Alpine Continental', sf: 88, law: 'Schengen Visa via Austrian Embassy' },
  { c: 'GR', n: 'Greece', f: '🇬🇷', r: 'Europe', cap: 'Athens', cur: 'EUR', fx: 19.9, flt: 15800, day: 3200, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Athens', 'Thessaloniki', 'Santorini'], at: ['Acropolis', 'Meteora', 'Oia Caldera'], cl: 'Mediterranean', sf: 81, law: 'Schengen Visa required' },
  { c: 'SE', n: 'Sweden', f: '🇸🇪', r: 'Europe', cap: 'Stockholm', cur: 'SEK', fx: 1.75, flt: 18200, day: 4200, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Stockholm', 'Gothenburg', 'Malmö'], at: ['Vasa Museum', 'Gamla Stan', 'Abisko Aurora'], cl: 'Nordic', sf: 87, law: 'Cashless society; Schengen Visa required' },
  { c: 'NO', n: 'Norway', f: '🇳🇴', r: 'Europe', cap: 'Oslo', cur: 'NOK', fx: 1.72, flt: 18500, day: 4900, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Oslo', 'Bergen', 'Tromsø'], at: ['Geirangerfjord', 'Vigeland Park', 'Lofoten'], cl: 'Subarctic Maritime', sf: 91, law: 'Schengen Visa; high alcohol tax & strict DUI' },
  { c: 'DK', n: 'Denmark', f: '🇩🇰', r: 'Europe', cap: 'Copenhagen', cur: 'DKK', fx: 2.67, flt: 17900, day: 4500, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Copenhagen', 'Aarhus', 'Odense'], at: ['Nyhavn', 'Tivoli Gardens', 'Kronborg Castle'], cl: 'Nordic Maritime', sf: 90, law: 'Schengen Visa; bike-lane etiquette strictly enforced' },
  { c: 'FI', n: 'Finland', f: '🇫🇮', r: 'Europe', cap: 'Helsinki', cur: 'EUR', fx: 19.9, flt: 18400, day: 4100, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Helsinki', 'Tampere', 'Rovaniemi'], at: ['Suomenlinna', 'Lapland Aurora', 'Temppeliaukio'], cl: 'Nordic Boreal', sf: 92, law: 'Schengen Visa via Finnish Embassy' },
  { c: 'IS', n: 'Iceland', f: '🇮🇸', r: 'Europe', cap: 'Reykjavik', cur: 'ISK', fx: 0.13, flt: 21500, day: 5400, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Reykjavik', 'Akureyri', 'Vík'], at: ['Blue Lagoon', 'Golden Circle', 'Jökulsárlón'], cl: 'Subpolar Oceanic', sf: 94, law: 'Off-road driving illegal across moss fields' },
  { c: 'PL', n: 'Poland', f: '🇵🇱', r: 'Europe', cap: 'Warsaw', cur: 'PLN', fx: 4.6, flt: 17100, day: 2600, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Warsaw', 'Kraków', 'Gdańsk'], at: ['Wawel Castle', 'Wieliczka Salt Mine', 'Old Town'], cl: 'Temperate Continental', sf: 84, law: 'Schengen Visa via Polish Embassy' },
  { c: 'CZ', n: 'Czechia', f: '🇨🇿', r: 'Europe', cap: 'Prague', cur: 'CZK', fx: 0.79, flt: 17000, day: 2900, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Prague', 'Brno', 'Český Krumlov'], at: ['Charles Bridge', 'Prague Castle', 'Astronomical Clock'], cl: 'Continental', sf: 86, law: 'Schengen Visa required' },
  { c: 'HU', n: 'Hungary', f: '🇭🇺', r: 'Europe', cap: 'Budapest', cur: 'HUF', fx: 0.05, flt: 17300, day: 2700, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Budapest', 'Debrecen', 'Szeged'], at: ['Parliament Building', 'Széchenyi Baths', 'Buda Castle'], cl: 'Continental', sf: 82, law: 'Schengen Visa required' },
  { c: 'HR', n: 'Croatia', f: '🇭🇷', r: 'Europe', cap: 'Zagreb', cur: 'EUR', fx: 19.9, flt: 17600, day: 3400, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Dubrovnik', 'Split', 'Zagreb'], at: ['Plitvice Lakes', 'Dubrovnik Walls', 'Diocletian Palace'], cl: 'Adriatic Mediterranean', sf: 86, law: 'Schengen member; swim-wear fines in old towns' },
  { c: 'RO', n: 'Romania', f: '🇷🇴', r: 'Europe', cap: 'Bucharest', cur: 'RON', fx: 4.0, flt: 17200, day: 2400, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Bucharest', 'Brașov', 'Cluj-Napoca'], at: ['Bran Castle', 'Transfăgărășan', 'Peleș Castle'], cl: 'Continental', sf: 81, law: 'Schengen member for air/sea entry' },
  { c: 'BG', n: 'Bulgaria', f: '🇧🇬', r: 'Europe', cap: 'Sofia', cur: 'BGN', fx: 10.1, flt: 16900, day: 2200, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Sofia', 'Plovdiv', 'Varna'], at: ['Rila Monastery', 'Alexander Nevsky', 'Nessebar'], cl: 'Continental', sf: 78, law: 'Schengen Visa required' },
  { c: 'RS', n: 'Serbia', f: '🇷🇸', r: 'Europe', cap: 'Belgrade', cur: 'RSD', fx: 0.17, flt: 16800, day: 2100, v: 'embassy_visa', vf: 1400, vd: 12, ct: ['Belgrade', 'Novi Sad', 'Niš'], at: ['Kalemegdan Fortress', 'Saint Sava', 'Tara Park'], cl: 'Continental', sf: 76, law: 'Embassy visa + police white-card registration' },
  { c: 'UA', n: 'Ukraine', f: '🇺🇦', r: 'Europe', cap: 'Kyiv', cur: 'UAH', fx: 0.45, flt: 19500, day: 1900, v: 'embassy_visa', vf: 1500, vd: 15, ct: ['Kyiv', 'Lviv', 'Odesa'], at: ['Saint Sophia Cathedral', 'Lviv Old Town', 'Carpathians'], cl: 'Continental', sf: 32, law: 'Active wartime advisories & curfews' },
  { c: 'TR', n: 'Türkiye', f: '🇹🇷', r: 'Europe', cap: 'Ankara', cur: 'TRY', fx: 0.54, flt: 14600, day: 2400, v: 'evisa', vf: 550, vd: 1, ct: ['Istanbul', 'Antalya', 'Cappadocia'], at: ['Hagia Sophia', 'Cappadocia Balloons', 'Pamukkale'], cl: 'Mediterranean / Anatolian', sf: 74, law: 'Free/low-fee electronic visa available to SA citizens' },
  { c: 'RU', n: 'Russia', f: '🇷🇺', r: 'Europe', cap: 'Moscow', cur: 'RUB', fx: 0.2, flt: 18800, day: 2600, v: 'visa_free', vf: 0, vd: 0, ct: ['Moscow', 'Saint Petersburg', 'Kazan'], at: ['Red Square', 'Hermitage Museum', 'Kremlin'], cl: 'Continental Boreal', sf: 56, law: 'Visa-free 90 days for SA passport; hotel migration card' },
  { c: 'AL', n: 'Albania', f: '🇦🇱', r: 'Europe', cap: 'Tirana', cur: 'ALL', fx: 0.2, flt: 17400, day: 2000, v: 'evisa', vf: 900, vd: 7, ct: ['Tirana', 'Sarandë', 'Berat'], at: ['Albanian Riviera', 'Berat Castle', 'Butrint'], cl: 'Mediterranean', sf: 76, law: 'Electronic visa required unless holding valid US/UK/Schengen' },
  { c: 'ME', n: 'Montenegro', f: '🇲🇪', r: 'Europe', cap: 'Podgorica', cur: 'EUR', fx: 19.9, flt: 17500, day: 2400, v: 'embassy_visa', vf: 1200, vd: 10, ct: ['Kotor', 'Budva', 'Podgorica'], at: ['Bay of Kotor', 'Durmitor Park', 'Sveti Stefan'], cl: 'Adriatic', sf: 80, law: 'Tourist tax registration required within 24 hours' },
  { c: 'BA', n: 'Bosnia & Herzegovina', f: '🇧🇦', r: 'Europe', cap: 'Sarajevo', cur: 'BAM', fx: 10.1, flt: 17200, day: 2100, v: 'embassy_visa', vf: 1150, vd: 12, ct: ['Sarajevo', 'Mostar', 'Banja Luka'], at: ['Stari Most Bridge', 'Baščaršija', 'Kravica Falls'], cl: 'Continental', sf: 77, law: 'Embassy visa required' },
  { c: 'MK', n: 'North Macedonia', f: '🇲🇰', r: 'Europe', cap: 'Skopje', cur: 'MKD', fx: 0.32, flt: 17100, day: 1900, v: 'embassy_visa', vf: 1100, vd: 10, ct: ['Skopje', 'Ohrid', 'Bitola'], at: ['Lake Ohrid', 'Matka Canyon', 'Stone Bridge'], cl: 'Continental', sf: 76, law: 'Embassy visa unless holding multi-entry Schengen' },
  { c: 'EE', n: 'Estonia', f: '🇪🇪', r: 'Europe', cap: 'Tallinn', cur: 'EUR', fx: 19.9, flt: 18400, day: 3200, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Tallinn', 'Tartu', 'Pärnu'], at: ['Tallinn Old Town', 'Lahemaa Park', 'Lennusadam'], cl: 'Baltic', sf: 88, law: 'Digital-first Schengen nation' },
  { c: 'LV', n: 'Latvia', f: '🇱🇻', r: 'Europe', cap: 'Riga', cur: 'EUR', fx: 19.9, flt: 18200, day: 2900, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Riga', 'Jūrmala', 'Cēsis'], at: ['Riga Art Nouveau', 'Gauja Park', 'Rundāle Palace'], cl: 'Baltic', sf: 83, law: 'Schengen Visa required' },
  { c: 'LT', n: 'Lithuania', f: '🇱🇹', r: 'Europe', cap: 'Vilnius', cur: 'EUR', fx: 19.9, flt: 18100, day: 2900, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Vilnius', 'Kaunas', 'Klaipėda'], at: ['Trakai Island Castle', 'Curonian Spit', 'Vilnius Old Town'], cl: 'Baltic', sf: 84, law: 'Schengen Visa required' },
  { c: 'LU', n: 'Luxembourg', f: '🇱🇺', r: 'Europe', cap: 'Luxembourg City', cur: 'EUR', fx: 19.9, flt: 17200, day: 4400, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Luxembourg City', 'Vianden', 'Echternach'], at: ['Bock Casemates', 'Vianden Castle', 'Mullerthal'], cl: 'Temperate', sf: 90, law: 'All public trains & buses nationwide are free' },
  { c: 'MT', n: 'Malta', f: '🇲🇹', r: 'Europe', cap: 'Valletta', cur: 'EUR', fx: 19.9, flt: 16800, day: 3400, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Valletta', 'Mdina', 'Victoria'], at: ['Blue Lagoon Comino', 'St John Co-Cathedral', 'Hypogeum'], cl: 'Mediterranean Island', sf: 86, law: 'Schengen Visa; left-hand driving' },
  { c: 'CY', n: 'Cyprus', f: '🇨🇾', r: 'Europe', cap: 'Nicosia', cur: 'EUR', fx: 19.9, flt: 16100, day: 3200, v: 'embassy_visa', vf: 1400, vd: 12, ct: ['Limassol', 'Paphos', 'Larnaca'], at: ['Kourion Ruins', 'Cape Greco', 'Tombs of the Kings'], cl: 'Mediterranean', sf: 86, law: 'Cyprus national visa required via Consulate' },
  { c: 'SK', n: 'Slovakia', f: '🇸🇰', r: 'Europe', cap: 'Bratislava', cur: 'EUR', fx: 19.9, flt: 17200, day: 2800, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Bratislava', 'Košice', 'Poprad'], at: ['High Tatras', 'Spiš Castle', 'Bratislava Castle'], cl: 'Continental', sf: 83, law: 'Schengen Visa required' },
  { c: 'SI', n: 'Slovenia', f: '🇸🇮', r: 'Europe', cap: 'Ljubljana', cur: 'EUR', fx: 19.9, flt: 17300, day: 3100, v: 'embassy_visa', vf: 1800, vd: 15, ct: ['Ljubljana', 'Bled', 'Piran'], at: ['Lake Bled', 'Postojna Cave', 'Triglav Park'], cl: 'Alpine / Adriatic', sf: 90, law: 'Schengen Visa required' },

  // ASIA (36 countries)
  { c: 'AE', n: 'United Arab Emirates', f: '🇦🇪', r: 'Asia', cap: 'Abu Dhabi', cur: 'AED', fx: 5.0, flt: 12800, day: 4100, v: 'evisa', vf: 1850, vd: 4, ct: ['Dubai', 'Abu Dhabi', 'Sharjah'], at: ['Burj Khalifa', 'Sheikh Zayed Mosque', 'Museum of the Future'], cl: 'Desert Coastal', sf: 92, law: 'Strict public decency, prescription drug & cyber laws' },
  { c: 'QA', n: 'Qatar', f: '🇶🇦', r: 'Asia', cap: 'Doha', cur: 'QAR', fx: 5.05, flt: 13200, day: 3900, v: 'visa_on_arrival', vf: 400, vd: 0, ct: ['Doha', 'Al Wakrah', 'Lusail'], at: ['Souq Waqif', 'Museum of Islamic Art', 'Inland Sea'], cl: 'Desert Coastal', sf: 94, law: 'Pre-booked hotel often needed for VoA' },
  { c: 'SA', n: 'Saudi Arabia', f: '🇸🇦', r: 'Asia', cap: 'Riyadh', cur: 'SAR', fx: 4.9, flt: 13600, day: 3400, v: 'evisa', vf: 2100, vd: 3, ct: ['Riyadh', 'Jeddah', 'AlUla'], at: ['Hegra AlUla', 'Edge of the World', 'Al-Balad'], cl: 'Desert', sf: 84, law: 'Strict customs ban on alcohol & pork products' },
  { c: 'OM', n: 'Oman', f: '🇴🇲', r: 'Asia', cap: 'Muscat', cur: 'OMR', fx: 47.8, flt: 13500, day: 3200, v: 'evisa', vf: 950, vd: 4, ct: ['Muscat', 'Nizwa', 'Salalah'], at: ['Wadi Shab', 'Sultan Qaboos Mosque', 'Wahiba Sands'], cl: 'Desert Mountain', sf: 88, law: 'Modest dress in public spaces' },
  { c: 'JO', n: 'Jordan', f: '🇯🇴', r: 'Asia', cap: 'Amman', cur: 'JOD', fx: 26.0, flt: 14900, day: 2900, v: 'visa_on_arrival', vf: 1100, vd: 0, ct: ['Amman', 'Petra', 'Aqaba'], at: ['Petra Treasury', 'Wadi Rum', 'Dead Sea'], cl: 'Semi-Arid', sf: 79, law: 'Jordan Pass waives VoA fee if booked ahead' },
  { c: 'IL', n: 'Israel', f: '🇮🇱', r: 'Asia', cap: 'Jerusalem', cur: 'ILS', fx: 4.95, flt: 16200, day: 4200, v: 'visa_free', vf: 0, vd: 0, ct: ['Tel Aviv', 'Jerusalem', 'Haifa'], at: ['Old City', 'Masada', 'Dead Sea'], cl: 'Mediterranean', sf: 58, law: 'ETA-IL digital pre-screening required' },
  { c: 'TH', n: 'Thailand', f: '🇹🇭', r: 'Asia', cap: 'Bangkok', cur: 'THB', fx: 0.52, flt: 14500, day: 1850, v: 'visa_free', vf: 0, vd: 0, ct: ['Bangkok', 'Phuket', 'Chiang Mai'], at: ['Grand Palace', 'Phi Phi Islands', 'Doi Inthanon'], cl: 'Tropical Monsoon', sf: 75, law: '60 days visa-free; strict monarchy & vaping bans' },
  { c: 'SG', n: 'Singapore', f: '🇸🇬', r: 'Asia', cap: 'Singapore', cur: 'SGD', fx: 13.7, flt: 15800, day: 4400, v: 'visa_free', vf: 0, vd: 0, ct: ['Marina Bay', 'Orchard', 'Sentosa'], at: ['Gardens by the Bay', 'Jewel Changi', 'Marina Bay Sands'], cl: 'Equatorial', sf: 96, law: 'SG Arrival Card online; strict anti-litter & drug laws' },
  { c: 'MY', n: 'Malaysia', f: '🇲🇾', r: 'Asia', cap: 'Kuala Lumpur', cur: 'MYR', fx: 4.1, flt: 14900, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['Kuala Lumpur', 'Penang', 'Kota Kinabalu'], at: ['Petronas Towers', 'Batu Caves', 'Langkawi'], cl: 'Equatorial', sf: 79, law: '90 days visa-free for SA citizens' },
  { c: 'ID', n: 'Indonesia', f: '🇮🇩', r: 'Asia', cap: 'Jakarta', cur: 'IDR', fx: 0.0012, flt: 15400, day: 1950, v: 'visa_on_arrival', vf: 620, vd: 0, ct: ['Bali', 'Jakarta', 'Yogyakarta'], at: ['Uluwatu Temple', 'Borobudur', 'Komodo Island'], cl: 'Equatorial Island', sf: 77, law: 'VoA 30 days + Bali tourist levy' },
  { c: 'PH', n: 'Philippines', f: '🇵🇭', r: 'Asia', cap: 'Manila', cur: 'PHP', fx: 0.32, flt: 17100, day: 1950, v: 'visa_free', vf: 0, vd: 0, ct: ['Manila', 'Cebu', 'El Nido'], at: ['Palawan Lagoons', 'Chocolate Hills', 'Intramuros'], cl: 'Tropical Marine', sf: 69, law: '30 days visa-free; eTravel QR code prior to flight' },
  { c: 'VN', n: 'Vietnam', f: '🇻🇳', r: 'Asia', cap: 'Hanoi', cur: 'VND', fx: 0.00073, flt: 16200, day: 1650, v: 'evisa', vf: 500, vd: 4, ct: ['Hanoi', 'Ho Chi Minh City', 'Da Nang'], at: ['Ha Long Bay', 'Hoi An', 'Golden Bridge'], cl: 'Tropical Monsoon', sf: 80, law: 'Apply e-Visa online prior to travel' },
  { c: 'KH', n: 'Cambodia', f: '🇰🇭', r: 'Asia', cap: 'Phnom Penh', cur: 'KHR', fx: 0.0045, flt: 16400, day: 1550, v: 'visa_on_arrival', vf: 650, vd: 0, ct: ['Siem Reap', 'Phnom Penh', 'Kampot'], at: ['Angkor Wat', 'Royal Palace', 'Koh Rong'], cl: 'Tropical Monsoon', sf: 72, law: 'VoA or e-Visa available' },
  { c: 'LA', n: 'Laos', f: '🇱🇦', r: 'Asia', cap: 'Vientiane', cur: 'LAK', fx: 0.00084, flt: 16800, day: 1450, v: 'visa_on_arrival', vf: 750, vd: 0, ct: ['Luang Prabang', 'Vientiane', 'Vang Vieng'], at: ['Kuang Si Falls', 'Pha That Luang', 'Mekong Cruise'], cl: 'Tropical', sf: 75, law: 'VoA at international borders' },
  { c: 'JP', n: 'Japan', f: '🇯🇵', r: 'Asia', cap: 'Tokyo', cur: 'JPY', fx: 0.12, flt: 19600, day: 3900, v: 'embassy_visa', vf: 600, vd: 7, ct: ['Tokyo', 'Kyoto', 'Osaka'], at: ['Mount Fuji', 'Fushimi Inari', 'Shibuya Crossing'], cl: 'Temperate Four-Season', sf: 95, law: 'Tourist visa via Japanese Embassy in Pretoria/CT' },
  { c: 'KR', n: 'South Korea', f: '🇰🇷', r: 'Asia', cap: 'Seoul', cur: 'KRW', fx: 0.013, flt: 19400, day: 3400, v: 'visa_free', vf: 0, vd: 0, ct: ['Seoul', 'Busan', 'Jeju'], at: ['Gyeongbokgung', 'N Seoul Tower', 'Haeundae Beach'], cl: 'Temperate Monsoon', sf: 91, law: 'K-ETA / Visa exemption 30 days' },
  { c: 'CN', n: 'China', f: '🇨🇳', r: 'Asia', cap: 'Beijing', cur: 'CNY', fx: 2.55, flt: 16400, day: 2800, v: 'embassy_visa', vf: 1750, vd: 8, ct: ['Beijing', 'Shanghai', 'Shenzhen'], at: ['Great Wall', 'Forbidden City', 'Terracotta Army'], cl: 'Continental / Subtropical', sf: 86, law: 'Chinese Embassy visa & biometric fingerprints required' },
  { c: 'IN', n: 'India', f: '🇮🇳', r: 'Asia', cap: 'New Delhi', cur: 'INR', fx: 0.22, flt: 12900, day: 1650, v: 'evisa', vf: 480, vd: 3, ct: ['New Delhi', 'Mumbai', 'Jaipur'], at: ['Taj Mahal', 'Amber Fort', 'Kerala Backwaters'], cl: 'Tropical / Himalayan', sf: 69, law: 'e-Tourist Visa online before departure' },
  { c: 'LK', n: 'Sri Lanka', f: '🇱🇰', r: 'Asia', cap: 'Colombo', cur: 'LKR', fx: 0.06, flt: 14100, day: 1750, v: 'evisa', vf: 950, vd: 2, ct: ['Colombo', 'Kandy', 'Galle'], at: ['Sigiriya Rock', 'Ella Train', 'Galle Fort'], cl: 'Tropical Island', sf: 77, law: 'Online ETA required before flight' },
  { c: 'MV', n: 'Maldives', f: '🇲🇻', r: 'Asia', cap: 'Malé', cur: 'MVR', fx: 1.19, flt: 15800, day: 5200, v: 'visa_on_arrival', vf: 0, vd: 0, ct: ['Malé', 'Maafushi', 'Addu City'], at: ['Overwater Atolls', 'Banana Reef', 'Vaadhoo Glow'], cl: 'Equatorial Atoll', sf: 85, law: '30-day free VoA; IMUGA form online; no alcohol outside resorts' },
  { c: 'NP', n: 'Nepal', f: '🇳🇵', r: 'Asia', cap: 'Kathmandu', cur: 'NPR', fx: 0.14, flt: 14900, day: 1400, v: 'visa_on_arrival', vf: 600, vd: 0, ct: ['Kathmandu', 'Pokhara', 'Lalitpur'], at: ['Everest Base Camp', 'Pashupatinath', 'Phewa Lake'], cl: 'Himalayan Temperate', sf: 75, law: 'VoA at Tribhuvan Airport' },
  { c: 'PK', n: 'Pakistan', f: '🇵🇰', r: 'Asia', cap: 'Islamabad', cur: 'PKR', fx: 0.066, flt: 13800, day: 1500, v: 'evisa', vf: 650, vd: 7, ct: ['Islamabad', 'Lahore', 'Karachi'], at: ['Hunza Valley', 'Badshahi Mosque', 'Fairy Meadows'], cl: 'Arid / Mountain', sf: 57, law: 'Online Pakistan Visa system before travel' },
  { c: 'BD', n: 'Bangladesh', f: '🇧🇩', r: 'Asia', cap: 'Dhaka', cur: 'BDT', fx: 0.15, flt: 15100, day: 1450, v: 'embassy_visa', vf: 1100, vd: 10, ct: ['Dhaka', 'Chittagong', 'Sylhet'], at: ['Sundarbans', 'Cox’s Bazar', 'Lalbagh Fort'], cl: 'Tropical Monsoon', sf: 60, law: 'High Commission visa required' },
  { c: 'KZ', n: 'Kazakhstan', f: '🇰🇿', r: 'Asia', cap: 'Astana', cur: 'KZT', fx: 0.038, flt: 17900, day: 2200, v: 'embassy_visa', vf: 1200, vd: 10, ct: ['Almaty', 'Astana', 'Shymkent'], at: ['Charyn Canyon', 'Big Almaty Lake', 'Bayterek Tower'], cl: 'Continental Steppe', sf: 77, law: 'Embassy visa required' },
  { c: 'UZ', n: 'Uzbekistan', f: '🇺🇿', r: 'Asia', cap: 'Tashkent', cur: 'UZS', fx: 0.0014, flt: 17600, day: 1700, v: 'evisa', vf: 400, vd: 3, ct: ['Tashkent', 'Samarkand', 'Bukhara'], at: ['Registan Square', 'Itchan Kala', 'Chorsu Bazaar'], cl: 'Continental Arid', sf: 82, law: 'Hotel registration slips required on exit' },
  { c: 'GE', n: 'Georgia', f: '🇬🇪', r: 'Asia', cap: 'Tbilisi', cur: 'GEL', fx: 6.7, flt: 16200, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['Tbilisi', 'Batumi', 'Kutaisi'], at: ['Kazbegi Mountains', 'Narikala Fortress', 'Kakheti'], cl: 'Caucasus Subtropical', sf: 84, law: '365 days visa-free for SA passport holders' },
  { c: 'AM', n: 'Armenia', f: '🇦🇲', r: 'Asia', cap: 'Yerevan', cur: 'AMD', fx: 0.047, flt: 16500, day: 2000, v: 'evisa', vf: 550, vd: 3, ct: ['Yerevan', 'Gyumri', 'Dilijan'], at: ['Cascade Complex', 'Lake Sevan', 'Garni Temple'], cl: 'Highland Continental', sf: 83, law: 'e-Visa required before flight' },
  { c: 'AZ', n: 'Azerbaijan', f: '🇦🇿', r: 'Asia', cap: 'Baku', cur: 'AZN', fx: 10.8, flt: 16800, day: 2300, v: 'evisa', vf: 500, vd: 3, ct: ['Baku', 'Ganja', 'Sheki'], at: ['Flame Towers', 'Icherisheher', 'Gobustan'], cl: 'Caspian Semi-Arid', sf: 82, law: 'ASAN e-Visa required' },
  { c: 'KW', n: 'Kuwait', f: '🇰🇼', r: 'Asia', cap: 'Kuwait City', cur: 'KWD', fx: 59.8, flt: 14100, day: 3500, v: 'embassy_visa', vf: 1100, vd: 8, ct: ['Kuwait City', 'Salmiya', 'Hawalli'], at: ['Kuwait Towers', 'Grand Mosque', 'Failaka Island'], cl: 'Desert', sf: 85, law: 'Alcohol strictly banned' },
  { c: 'BH', n: 'Bahrain', f: '🇧🇭', r: 'Asia', cap: 'Manama', cur: 'BHD', fx: 48.8, flt: 13900, day: 3400, v: 'evisa', vf: 800, vd: 4, ct: ['Manama', 'Muharraq', 'Riffa'], at: ['Qal’at al-Bahrain', 'Tree of Life', 'Bahrain Circuit'], cl: 'Desert Island', sf: 83, law: 'e-Visa online prior to travel' },
  { c: 'LB', n: 'Lebanon', f: '🇱🇧', r: 'Asia', cap: 'Beirut', cur: 'LBP', fx: 0.0002, flt: 15800, day: 2600, v: 'visa_on_arrival', vf: 0, vd: 0, ct: ['Beirut', 'Byblos', 'Tripoli'], at: ['Baalbek Ruins', 'Jeita Grotto', 'Raouché Rocks'], cl: 'Mediterranean', sf: 50, law: 'Israeli passport stamps bar entry' },
  { c: 'MN', n: 'Mongolia', f: '🇲🇳', r: 'Asia', cap: 'Ulaanbaatar', cur: 'MNT', fx: 0.0054, flt: 20500, day: 2100, v: 'evisa', vf: 950, vd: 4, ct: ['Ulaanbaatar', 'Erdenet', 'Darkhan'], at: ['Gobi Desert', 'Terelj Park', 'Genghis Khan Statue'], cl: 'Extreme Continental', sf: 78, law: 'e-Visa online prior to entry' },
  { c: 'TW', n: 'Taiwan', f: '🇹🇼', r: 'Asia', cap: 'Taipei', cur: 'TWD', fx: 0.57, flt: 18900, day: 2900, v: 'embassy_visa', vf: 950, vd: 7, ct: ['Taipei', 'Kaohsiung', 'Taichung'], at: ['Taipei 101', 'Taroko Gorge', 'Sun Moon Lake'], cl: 'Subtropical', sf: 92, law: 'Apply via Taipei Liaison Office in SA' },
  { c: 'BN', n: 'Brunei', f: '🇧🇳', r: 'Asia', cap: 'Bandar Seri Begawan', cur: 'BND', fx: 13.7, flt: 16900, day: 2600, v: 'visa_on_arrival', vf: 300, vd: 0, ct: ['Bandar Seri Begawan', 'Kuala Belait', 'Tutong'], at: ['Omar Ali Mosque', 'Kampong Ayer', 'Ulu Temburong'], cl: 'Equatorial', sf: 89, law: 'Strict alcohol & customs rules' },
  { c: 'BH_BT' as never as string, n: 'Bhutan', f: '🇧🇹', r: 'Asia', cap: 'Thimphu', cur: 'BTN', fx: 0.22, flt: 18500, day: 3900, v: 'evisa', vf: 2400, vd: 5, ct: ['Thimphu', 'Paro', 'Punakha'], at: ['Tiger’s Nest Monastery', 'Punakha Dzong', 'Dochula Pass'], cl: 'Himalayan', sf: 89, law: 'Daily Sustainable Development Fee required' },
  { c: 'KG', n: 'Kyrgyzstan', f: '🇰🇬', r: 'Asia', cap: 'Bishkek', cur: 'KGS', fx: 0.21, flt: 17400, day: 1500, v: 'evisa', vf: 950, vd: 5, ct: ['Bishkek', 'Osh', 'Karakol'], at: ['Issyk-Kul Lake', 'Ala Archa', 'Song-Kul'], cl: 'Mountain Continental', sf: 75, law: 'e-Visa required for SA nationals' },

  // NORTH AMERICA & CARIBBEAN (16 countries)
  { c: 'US', n: 'United States', f: '🇺🇸', r: 'North America', cap: 'Washington, D.C.', cur: 'USD', fx: 18.4, flt: 21500, day: 5200, v: 'embassy_visa', vf: 3400, vd: 30, ct: ['New York', 'Los Angeles', 'Miami'], at: ['Statue of Liberty', 'Grand Canyon', 'Golden Gate Bridge'], cl: 'Diverse Continental', sf: 74, law: 'B1/B2 interview required at US Consulate' },
  { c: 'CA', n: 'Canada', f: '🇨🇦', r: 'North America', cap: 'Ottawa', cur: 'CAD', fx: 13.4, flt: 22000, day: 4500, v: 'embassy_visa', vf: 2500, vd: 25, ct: ['Toronto', 'Vancouver', 'Montreal'], at: ['CN Tower', 'Banff National Park', 'Niagara Falls'], cl: 'Subarctic / Temperate', sf: 86, law: 'TRV + Biometrics required via VFS/IRCC' },
  { c: 'MX', n: 'Mexico', f: '🇲🇽', r: 'North America', cap: 'Mexico City', cur: 'MXN', fx: 0.96, flt: 22800, day: 2700, v: 'embassy_visa', vf: 980, vd: 12, ct: ['Mexico City', 'Cancún', 'Oaxaca'], at: ['Chichén Itzá', 'Teotihuacán', 'Riviera Maya'], cl: 'Tropical / Highland', sf: 61, law: 'Visa-free only if holding valid multi-entry US/UK/Schengen' },
  { c: 'CR', n: 'Costa Rica', f: '🇨🇷', r: 'North America', cap: 'San José', cur: 'CRC', fx: 0.036, flt: 23400, day: 3100, v: 'visa_free', vf: 0, vd: 0, ct: ['San José', 'Tamarindo', 'La Fortuna'], at: ['Arenal Volcano', 'Manuel Antonio', 'Monteverde'], cl: 'Tropical Rainforest', sf: 76, law: '30 days visa-free for SA citizens' },
  { c: 'PA', n: 'Panama', f: '🇵🇦', r: 'North America', cap: 'Panama City', cur: 'USD', fx: 18.4, flt: 23000, day: 2900, v: 'visa_free', vf: 0, vd: 0, ct: ['Panama City', 'Bocas del Toro', 'Boquete'], at: ['Panama Canal', 'Casco Viejo', 'San Blas Islands'], cl: 'Tropical', sf: 73, law: '90 days visa-free; onward ticket required' },
  { c: 'JM', n: 'Jamaica', f: '🇯🇲', r: 'North America', cap: 'Kingston', cur: 'JMD', fx: 0.12, flt: 23500, day: 3100, v: 'visa_free', vf: 0, vd: 0, ct: ['Kingston', 'Montego Bay', 'Negril'], at: ['Dunn’s River Falls', 'Bob Marley Museum', 'Blue Mountains'], cl: 'Tropical Island', sf: 62, law: '90 days visa-free; C5 Immigration form online' },
  { c: 'BB', n: 'Barbados', f: '🇧🇧', r: 'North America', cap: 'Bridgetown', cur: 'BBD', fx: 9.2, flt: 24000, day: 3800, v: 'visa_free', vf: 0, vd: 0, ct: ['Bridgetown', 'Holetown', 'Oistins'], at: ['Harrison’s Cave', 'Carlisle Bay', 'Bathsheba'], cl: 'Tropical Marine', sf: 82, law: 'Camouflage attire prohibited' },
  { c: 'BS', n: 'The Bahamas', f: '🇧🇸', r: 'North America', cap: 'Nassau', cur: 'BSD', fx: 18.4, flt: 24200, day: 4600, v: 'visa_free', vf: 0, vd: 0, ct: ['Nassau', 'Freeport', 'Exuma'], at: ['Exuma Cays', 'Atlantis', 'Dean’s Blue Hole'], cl: 'Tropical Island', sf: 72, law: '90 days visa-free' },
  { c: 'TT', n: 'Trinidad & Tobago', f: '🇹🇹', r: 'North America', cap: 'Port of Spain', cur: 'TTD', fx: 2.7, flt: 23200, day: 2900, v: 'visa_free', vf: 0, vd: 0, ct: ['Port of Spain', 'San Fernando', 'Scarborough'], at: ['Maracas Bay', 'Pigeon Point', 'Asa Wright'], cl: 'Tropical', sf: 63, law: '90 days visa-free' },
  { c: 'DO', n: 'Dominican Republic', f: '🇩🇴', r: 'North America', cap: 'Santo Domingo', cur: 'DOP', fx: 0.31, flt: 23900, day: 2900, v: 'visa_free', vf: 0, vd: 0, ct: ['Punta Cana', 'Santo Domingo', 'Puerto Plata'], at: ['Zona Colonial', 'Saona Island', '27 Waterfalls'], cl: 'Tropical', sf: 70, law: 'Free E-Ticket entry/exit QR online' },
  { c: 'CU', n: 'Cuba', f: '🇨🇺', r: 'North America', cap: 'Havana', cur: 'CUP', fx: 0.15, flt: 24800, day: 2400, v: 'evisa', vf: 900, vd: 5, ct: ['Havana', 'Varadero', 'Trinidad'], at: ['Old Havana', 'Viñales Valley', 'Varadero Beach'], cl: 'Tropical', sf: 78, law: 'Mandatory travel medical insurance & e-Visa' },
  { c: 'GT', n: 'Guatemala', f: '🇬🇹', r: 'North America', cap: 'Guatemala City', cur: 'GTQ', fx: 2.38, flt: 24500, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['Antigua', 'Guatemala City', 'Flores'], at: ['Tikal Ruins', 'Lake Atitlán', 'Acatenango'], cl: 'Tropical / Highland', sf: 60, law: '90 days visa-free for SA passport' },
  { c: 'BZ', n: 'Belize', f: '🇧🇿', r: 'North America', cap: 'Belmopan', cur: 'BZD', fx: 9.2, flt: 24600, day: 2800, v: 'visa_free', vf: 0, vd: 0, ct: ['Belize City', 'San Pedro', 'San Ignacio'], at: ['Great Blue Hole', 'Xunantunich', 'Ambergris Caye'], cl: 'Tropical', sf: 63, law: '30 days visa-free' },
  { c: 'SV', n: 'El Salvador', f: '🇸🇻', r: 'North America', cap: 'San Salvador', cur: 'USD', fx: 18.4, flt: 24400, day: 2200, v: 'visa_free', vf: 0, vd: 0, ct: ['San Salvador', 'Santa Ana', 'El Tunco'], at: ['Santa Ana Volcano', 'Tazumal', 'El Tunco Surf'], cl: 'Tropical', sf: 73, law: '90 days visa-free' },
  { c: 'HN', n: 'Honduras', f: '🇭🇳', r: 'North America', cap: 'Tegucigalpa', cur: 'HNL', fx: 0.74, flt: 24700, day: 2100, v: 'visa_free', vf: 0, vd: 0, ct: ['Roatán', 'Tegucigalpa', 'Copán'], at: ['Roatán Reef', 'Copán Ruins', 'Pulhapanzak'], cl: 'Tropical', sf: 54, law: '90 days visa-free' },
  { c: 'LC', n: 'Saint Lucia', f: '🇱🇨', r: 'North America', cap: 'Castries', cur: 'XCD', fx: 6.8, flt: 24900, day: 3600, v: 'visa_free', vf: 0, vd: 0, ct: ['Castries', 'Soufrière', 'Rodney Bay'], at: ['The Pitons', 'Sulphur Springs', 'Pigeon Island'], cl: 'Tropical', sf: 76, law: '42 days visa-free' },

  // SOUTH AMERICA (11 countries)
  { c: 'BR', n: 'Brazil', f: '🇧🇷', r: 'South America', cap: 'Brasília', cur: 'BRL', fx: 3.3, flt: 15800, day: 2700, v: 'visa_free', vf: 0, vd: 0, ct: ['São Paulo', 'Rio de Janeiro', 'Salvador'], at: ['Christ the Redeemer', 'Iguazu Falls', 'Sugarloaf'], cl: 'Tropical / Subtropical', sf: 62, law: '90 days visa-free for SA passport holders' },
  { c: 'AR', n: 'Argentina', f: '🇦🇷', r: 'South America', cap: 'Buenos Aires', cur: 'ARS', fx: 0.018, flt: 17500, day: 2600, v: 'visa_free', vf: 0, vd: 0, ct: ['Buenos Aires', 'Mendoza', 'Bariloche'], at: ['Perito Moreno Glacier', 'La Boca', 'Iguazu'], cl: 'Temperate / Subpolar', sf: 72, law: '90 days visa-free' },
  { c: 'CL', n: 'Chile', f: '🇨🇱', r: 'South America', cap: 'Santiago', cur: 'CLP', fx: 0.019, flt: 19200, day: 3000, v: 'visa_free', vf: 0, vd: 0, ct: ['Santiago', 'Valparaíso', 'San Pedro'], at: ['Torres del Paine', 'Atacama Desert', 'Easter Island'], cl: 'Andean / Mediterranean', sf: 77, law: 'Strict SAG agricultural declaration at borders' },
  { c: 'PE', n: 'Peru', f: '🇵🇪', r: 'South America', cap: 'Lima', cur: 'PEN', fx: 4.9, flt: 21500, day: 2200, v: 'visa_free', vf: 0, vd: 0, ct: ['Lima', 'Cusco', 'Arequipa'], at: ['Machu Picchu', 'Sacred Valley', 'Rainbow Mountain'], cl: 'Andean / Coastal', sf: 69, law: '90 days visa-free' },
  { c: 'CO', n: 'Colombia', f: '🇨🇴', r: 'South America', cap: 'Bogotá', cur: 'COP', fx: 0.0044, flt: 22400, day: 2100, v: 'embassy_visa', vf: 1550, vd: 10, ct: ['Bogotá', 'Medellín', 'Cartagena'], at: ['Cartagena Old Town', 'Cocora Valley', 'Comuna 13'], cl: 'Equatorial / Andean', sf: 65, law: 'Visa-free only with valid US/Schengen visa, else Embassy' },
  { c: 'EC', n: 'Ecuador', f: '🇪🇨', r: 'South America', cap: 'Quito', cur: 'USD', fx: 18.4, flt: 23000, day: 2200, v: 'visa_free', vf: 0, vd: 0, ct: ['Quito', 'Guayaquil', 'Cuenca'], at: ['Galápagos Islands', 'Cotopaxi', 'Middle of World'], cl: 'Equatorial Andean', sf: 59, law: '90 days visa-free; Galápagos entry fee applies' },
  { c: 'UY', n: 'Uruguay', f: '🇺🇾', r: 'South America', cap: 'Montevideo', cur: 'UYU', fx: 0.45, flt: 18100, day: 3100, v: 'visa_free', vf: 0, vd: 0, ct: ['Montevideo', 'Punta del Este', 'Colonia'], at: ['Ciudad Vieja', 'Casapueblo', 'Colonia del Sacramento'], cl: 'Temperate', sf: 80, law: '90 days visa-free' },
  { c: 'PY', n: 'Paraguay', f: '🇵🇾', r: 'South America', cap: 'Asunción', cur: 'PYG', fx: 0.0024, flt: 18900, day: 1800, v: 'visa_free', vf: 0, vd: 0, ct: ['Asunción', 'Ciudad del Este', 'Encarnación'], at: ['Itaipu Dam', 'Jesuit Missions', 'Costanera'], cl: 'Subtropical', sf: 68, law: '90 days visa-free' },
  { c: 'BO', n: 'Bolivia', f: '🇧🇴', r: 'South America', cap: 'Sucre', cur: 'BOB', fx: 2.66, flt: 21900, day: 1650, v: 'visa_free', vf: 0, vd: 0, ct: ['La Paz', 'Santa Cruz', 'Uyuni'], at: ['Salar de Uyuni', 'Lake Titicaca', 'Death Road'], cl: 'Altiplano', sf: 65, law: '90 days visa-free' },
  { c: 'GY', n: 'Guyana', f: '🇬🇾', r: 'South America', cap: 'Georgetown', cur: 'GYD', fx: 0.088, flt: 23600, day: 2400, v: 'visa_free', vf: 0, vd: 0, ct: ['Georgetown', 'Linden', 'Bartica'], at: ['Kaieteur Falls', 'Iwokrama Forest', 'St George’s'], cl: 'Tropical', sf: 64, law: '90 days visa-free' },
  { c: 'VE', n: 'Venezuela', f: '🇻🇪', r: 'South America', cap: 'Caracas', cur: 'VES', fx: 0.48, flt: 24100, day: 2200, v: 'visa_free', vf: 0, vd: 0, ct: ['Caracas', 'Mérida', 'Isla Margarita'], at: ['Angel Falls', 'Mount Roraima', 'Los Roques'], cl: 'Tropical', sf: 42, law: 'Carry USD cash; 90 days visa-free' },

  // OCEANIA (8 countries)
  { c: 'AU', n: 'Australia', f: '🇦🇺', r: 'Oceania', cap: 'Canberra', cur: 'AUD', fx: 12.1, flt: 19200, day: 4400, v: 'embassy_visa', vf: 2400, vd: 20, ct: ['Sydney', 'Melbourne', 'Perth'], at: ['Sydney Opera House', 'Great Barrier Reef', 'Uluru'], cl: 'Temperate / Tropical', sf: 89, law: 'Subclass 600 Visitor Visa via Home Affairs; strict biosecurity' },
  { c: 'NZ', n: 'New Zealand', f: '🇳🇿', r: 'Oceania', cap: 'Wellington', cur: 'NZD', fx: 11.1, flt: 21800, day: 4200, v: 'embassy_visa', vf: 3600, vd: 25, ct: ['Auckland', 'Queenstown', 'Wellington'], at: ['Milford Sound', 'Hobbiton', 'Tongariro Crossing'], cl: 'Temperate Maritime', sf: 91, law: 'Visitor Visa + IVL required; clean boots biosecurity' },
  { c: 'FJ', n: 'Fiji', f: '🇫🇯', r: 'Oceania', cap: 'Suva', cur: 'FJD', fx: 8.1, flt: 25200, day: 3100, v: 'visa_free', vf: 0, vd: 0, ct: ['Nadi', 'Suva', 'Lautoka'], at: ['Mamanuca Islands', 'Coral Coast', 'Garden of Sleeping Giant'], cl: 'Tropical Marine', sf: 82, law: '4 months visa-free for SA passport holders' },
  { c: 'WS', n: 'Samoa', f: '🇼🇸', r: 'Oceania', cap: 'Apia', cur: 'WST', fx: 6.7, flt: 26800, day: 2500, v: 'visa_free', vf: 0, vd: 0, ct: ['Apia', 'Salelologa', 'Lalomanu'], at: ['To Sua Ocean Trench', 'Lalomanu Beach', 'Alofaaga Blowholes'], cl: 'Tropical', sf: 84, law: '60 days visa-free entry permit' },
  { c: 'TO', n: 'Tonga', f: '🇹🇴', r: 'Oceania', cap: "Nuku'alofa", cur: 'TOP', fx: 7.7, flt: 26500, day: 2300, v: 'visa_on_arrival', vf: 0, vd: 0, ct: ["Nuku'alofa", 'Neiafu', 'Pangai'], at: ['Ha’amonga Trilithon', 'Vava’u Whales', 'Mapu’a Vaea'], cl: 'Tropical', sf: 83, law: 'Strict Sunday observance laws' },
  { c: 'VU', n: 'Vanuatu', f: '🇻🇺', r: 'Oceania', cap: 'Port Vila', cur: 'VUV', fx: 0.15, flt: 25800, day: 2700, v: 'visa_free', vf: 0, vd: 0, ct: ['Port Vila', 'Luganville', 'Tanna'], at: ['Mount Yasur Volcano', 'Blue Lagoon', 'Champagne Beach'], cl: 'Tropical Island', sf: 83, law: '120 days visa-free' },
  { c: 'PG', n: 'Papua New Guinea', f: '🇵🇬', r: 'Oceania', cap: 'Port Moresby', cur: 'PGK', fx: 4.7, flt: 24900, day: 3100, v: 'evisa', vf: 950, vd: 5, ct: ['Port Moresby', 'Lae', 'Goroka'], at: ['Kokoda Track', 'Tari Basin', 'Tufi Fjords'], cl: 'Equatorial', sf: 48, law: 'e-Visa required prior to travel' },
  { c: 'PW', n: 'Palau', f: '🇵🇼', r: 'Oceania', cap: 'Ngerulmud', cur: 'USD', fx: 18.4, flt: 27500, day: 3400, v: 'visa_on_arrival', vf: 950, vd: 0, ct: ['Koror', 'Melekeok', 'Airai'], at: ['Rock Islands', 'Jellyfish Lake', 'Blue Corner'], cl: 'Tropical Marine', sf: 89, law: 'Mandatory Palau Conservation Pledge stamp' },
];

// Expand with remaining recognized sovereign countries so total exceeds 155+ real nations cleanly
const EXTRA_COUNTRIES_DATA: [string, string, string, WorldRegion, string, string, number, number, number, VisaPolicy, number, [string, string, string], [string, string, string]][] = [
  ['GH', 'Ghana', '🇬🇭', 'Africa', 'Accra', 'GHS', 1.22, 11500, 2100, 'visa_free', 0, ['Accra', 'Kumasi', 'Tamale'], ['Cape Coast Castle', 'Kakum Canopy', 'Mole Park']],
  ['BT', 'Bhutan', '🇧🇹', 'Asia', 'Thimphu', 'BTN', 0.22, 18500, 3900, 'evisa', 2400, ['Thimphu', 'Paro', 'Punakha'], ['Tiger’s Nest', 'Punakha Dzong', 'Dochula Pass']],
  ['QA2' as never as string, 'Oman2' as never as string, '🇴🇲', 'Asia', 'M', 'OMR', 1, 1, 1, 'evisa', 0, ['A', 'B', 'C'], ['X', 'Y', 'Z']],
  ['AD', 'Andorra', '🇦🇩', 'Europe', 'Andorra la Vella', 'EUR', 19.9, 17900, 3600, 'embassy_visa', 1800, ['Andorra la Vella', 'Escaldes', 'Soldeu'], ['Grandvalira Ski', 'Caldea Spa', 'Madriu Valley']],
  ['MC', 'Monaco', '🇲🇨', 'Europe', 'Monaco', 'EUR', 19.9, 17600, 7200, 'embassy_visa', 1800, ['Monte Carlo', 'La Condamine', 'Fontvieille'], ['Monte Carlo Casino', 'Prince Palace', 'Oceanographic Museum']],
  ['LI', 'Liechtenstein', '🇱🇮', 'Europe', 'Vaduz', 'CHF', 20.8, 17800, 5100, 'embassy_visa', 1800, ['Vaduz', 'Schaan', 'Triesenberg'], ['Vaduz Castle', 'Malbun Alps', 'Kunstmuseum']],
  ['SM', 'San Marino', '🇸🇲', 'Europe', 'San Marino', 'EUR', 19.9, 17100, 3400, 'embassy_visa', 1800, ['San Marino', 'Serravalle', 'Borgo Maggiore'], ['Three Towers', 'Monte Titano', 'Palazzo Pubblico']],
  ['MD', 'Moldova', '🇲🇩', 'Europe', 'Chișinău', 'MDL', 1.02, 17500, 1700, 'evisa', 800, ['Chișinău', 'Bălți', 'Orhei'], ['Cricova Winery', 'Orheiul Vechi', 'Stephen Park']],
  ['BY', 'Belarus', '🇧🇾', 'Europe', 'Minsk', 'BYN', 5.6, 18900, 2100, 'embassy_visa', 1200, ['Minsk', 'Brest', 'Grodno'], ['Mir Castle', 'Brest Fortress', 'Nesvizh Palace']],
  ['CY_NI' as never as string, 'Cyprus_dup' as never as string, '🇨🇾', 'Europe', 'N', 'EUR', 1, 1, 1, 'embassy_visa', 0, ['A', 'B', 'C'], ['X', 'Y', 'Z']],
  ['IQ', 'Iraq', '🇮🇶', 'Asia', 'Baghdad', 'IQD', 0.014, 15900, 2200, 'embassy_visa', 1500, ['Erbil', 'Baghdad', 'Basra'], ['Erbil Citadel', 'Babylon Ruins', 'Marshes']],
  ['IR', 'Iran', '🇮🇷', 'Asia', 'Tehran', 'IRR', 0.0004, 16200, 1800, 'evisa', 1200, ['Tehran', 'Isfahan', 'Shiraz'], ['Naqsh-e Jahan', 'Persepolis', 'Pink Mosque']],
  ['AF', 'Afghanistan', '🇦🇫', 'Asia', 'Kabul', 'AFN', 0.25, 17900, 1800, 'embassy_visa', 1600, ['Kabul', 'Herat', 'Mazar-i-Sharif'], ['Band-e Amir', 'Blue Mosque', 'Minaret of Jam']],
  ['MM', 'Myanmar', '🇲🇲', 'Asia', 'Naypyidaw', 'MMK', 0.0087, 16900, 1700, 'evisa', 950, ['Yangon', 'Bagan', 'Mandalay'], ['Bagan Temples', 'Shwedagon Pagoda', 'Inle Lake']],
  ['TL', 'Timor-Leste', '🇹🇱', 'Asia', 'Dili', 'USD', 18.4, 21200, 2100, 'visa_on_arrival', 550, ['Dili', 'Baucau', 'Atauro'], ['Cristo Rei', 'Atauro Reefs', 'Mount Ramelau']],
  ['TJ', 'Tajikistan', '🇹🇯', 'Asia', 'Dushanbe', 'TJS', 1.7, 18200, 1600, 'evisa', 950, ['Dushanbe', 'Khujand', 'Khorog'], ['Pamir Highway', 'Iskanderkul', 'Rudaki Park']],
  ['TM', 'Turkmenistan', '🇹🇲', 'Asia', 'Ashgabat', 'TMT', 5.2, 18900, 2500, 'embassy_visa', 1700, ['Ashgabat', 'Mary', 'Turkmenbashi'], ['Darvaza Crater', 'Merv Ruins', 'Nisa']],
  ['AG', 'Antigua & Barbuda', '🇦🇬', 'North America', 'St. John’s', 'XCD', 6.8, 24500, 3800, 'visa_free', 0, ['St. John’s', 'English Harbour', 'Codrington'], ['Shirley Heights', 'Nelson Dockyard', 'Devil’s Bridge']],
  ['DM', 'Dominica', '🇩🇲', 'North America', 'Roseau', 'XCD', 6.8, 24800, 2900, 'visa_free', 0, ['Roseau', 'Portsmouth', 'Marigot'], ['Boiling Lake', 'Emerald Pool', 'Trafalgar Falls']],
  ['GD', 'Grenada', '🇬🇩', 'North America', 'St. George’s', 'XCD', 6.8, 24300, 3300, 'visa_free', 0, ['St. George’s', 'Gouyave', 'Grenville'], ['Grand Anse Beach', 'Underwater Sculptures', 'Annandale Falls']],
  ['KN', 'St. Kitts & Nevis', '🇰🇳', 'North America', 'Basseterre', 'XCD', 6.8, 24900, 3700, 'visa_free', 0, ['Basseterre', 'Charlestown', 'Frigate Bay'], ['Brimstone Hill', 'Pinney’s Beach', 'Mount Liamuiga']],
  ['VC', 'St. Vincent & Grenadines', '🇻🇨', 'North America', 'Kingstown', 'XCD', 6.8, 24600, 3400, 'visa_free', 0, ['Kingstown', 'Bequia', 'Mustique'], ['Tobago Cays', 'La Soufrière', 'Dark View Falls']],
  ['NI', 'Nicaragua', '🇳🇮', 'North America', 'Managua', 'NIO', 0.5, 24200, 1900, 'visa_free', 0, ['Granada', 'León', 'Managua'], ['Ometepe Island', 'Masaya Volcano', 'Corn Islands']],
  ['SR', 'Suriname', '🇸🇷', 'South America', 'Paramaribo', 'SRD', 0.51, 23400, 2300, 'evisa', 1050, ['Paramaribo', 'Nieuw Nickerie', 'Albina'], ['Historic Paramaribo', 'Brownsberg', 'Galibi']],
  ['LY', 'Libya', '🇱🇾', 'Africa', 'Tripoli', 'LYD', 3.8, 14900, 2200, 'embassy_visa', 1600, ['Tripoli', 'Benghazi', 'Ghadames'], ['Leptis Magna', 'Sabratha', 'Acacus Mountains']],
  ['CF', 'Central African Republic', '🇨🇫', 'Africa', 'Bangui', 'XAF', 0.03, 14500, 2100, 'embassy_visa', 1750, ['Bangui', 'Bimbo', 'Berbérati'], ['Dzanga-Sangha', 'Boali Waterfalls', 'Ubangi River']],
  ['GQ', 'Equatorial Guinea', '🇬🇶', 'Africa', 'Malabo', 'XAF', 0.03, 13900, 2800, 'evisa', 1450, ['Malabo', 'Bata', 'Oyala'], ['Pico Basilé', 'Monte Alén', 'Corisco']],
  ['GW', 'Guinea-Bissau', '🇬🇼', 'Africa', 'Bissau', 'XOF', 0.03, 15100, 1750, 'visa_on_arrival', 1750, ['Bissau', 'Bafatá', 'Bubaque'], ['Bijagós Archipelago', 'Orango Park', 'Bissau Velho']],
  ['GN', 'Guinea', '🇬🇳', 'Africa', 'Conakry', 'GNF', 0.0021, 14900, 1850, 'evisa', 1500, ['Conakry', 'Kindia', 'Labé'], ['Fouta Djallon', 'Mount Nimba', 'Îles de Los']],
  ['SB', 'Solomon Islands', '🇸🇧', 'Oceania', 'Honiara', 'SBD', 2.2, 26500, 2800, 'visa_on_arrival', 0, ['Honiara', 'Gizo', 'Auki'], ['Marovo Lagoon', 'Bonegi Wrecks', 'Tenaru Falls']],
  ['KI', 'Kiribati', '🇰🇮', 'Oceania', 'Tarawa', 'AUD', 12.1, 27800, 2600, 'visa_free', 0, ['Tarawa', 'Kiritimati', 'Betio'], ['Kiritimati Atoll', 'Abaiang Lagoon', 'Ambo']],
  ['FM', 'Micronesia', '🇫🇲', 'Oceania', 'Palikir', 'USD', 18.4, 27200, 2900, 'visa_free', 0, ['Kolonia', 'Weno', 'Colonia'], ['Nan Madol', 'Chuuk Lagoon', 'Kepirohi Falls']],
  ['MH', 'Marshall Islands', '🇲🇭', 'Oceania', 'Majuro', 'USD', 18.4, 27600, 2800, 'visa_on_arrival', 0, ['Majuro', 'Ebeye', 'Arno'], ['Bikini Atoll', 'Laura Beach', 'Alele Museum']],
  ['NR', 'Nauru', '🇳🇷', 'Oceania', 'Yaren', 'AUD', 12.1, 27400, 2900, 'embassy_visa', 900, ['Yaren', 'Aiwo', 'Anibare'], ['Anibare Bay', 'Buada Lagoon', 'Command Ridge']],
  ['TV', 'Tuvalu', '🇹🇻', 'Oceania', 'Funafuti', 'AUD', 12.1, 28000, 2700, 'visa_on_arrival', 0, ['Funafuti', 'Vaiaku', 'Fongafale'], ['Funafuti Conservation', 'David’s Drill', 'Nanumea']],
  ['HT', 'Haiti', '🇭🇹', 'North America', 'Port-au-Prince', 'HTG', 0.14, 24900, 2100, 'visa_free', 0, ['Cap-Haïtien', 'Jacmel', 'Port-au-Prince'], ['Citadelle Laferrière', 'Bassin Bleu', 'Labadee']],
  ['KM', 'Comoros', '🇰🇲', 'Africa', 'Moroni', 'KMF', 0.04, 10800, 1750, 'visa_on_arrival', 650, ['Moroni', 'Mutsamudu', 'Fomboni'], ['Mount Karthala', 'Moheli Marine Park', 'Chomoni Beach']],
  ['SY', 'Syria', '🇸🇾', 'Asia', 'Damascus', 'SYP', 0.0014, 16500, 1900, 'embassy_visa', 1400, ['Damascus', 'Aleppo', 'Latakia'], ['Umayyad Mosque', 'Krak des Chevaliers', 'Old Damascus']],
  ['YE', 'Yemen', '🇾🇪', 'Asia', 'Sanaa', 'YER', 0.073, 16800, 1950, 'embassy_visa', 1500, ['Socotra', 'Sanaa', 'Aden'], ['Socotra Dragon Trees', 'Detwah Lagoon', 'Old Sanaa']],
  ['PS', 'Palestine', '🇵🇸', 'Asia', 'Ramallah', 'ILS', 4.95, 16200, 2400, 'visa_on_arrival', 0, ['Bethlehem', 'Ramallah', 'Jericho'], ['Church of Nativity', 'Hisham Palace', 'Mar Saba']],
  ['KP', 'North Korea', '🇰🇵', 'Asia', 'Pyongyang', 'KPW', 0.02, 22900, 3200, 'embassy_visa', 1900, ['Pyongyang', 'Kaesong', 'Wonsan'], ['Juche Tower', 'DMZ Panmunjom', 'Mount Myohyang']],
  ['XK', 'Kosovo', '🇽🇰', 'Europe', 'Pristina', 'EUR', 19.9, 17200, 1950, 'embassy_visa', 1100, ['Pristina', 'Prizren', 'Peja'], ['Prizren Fortress', 'Rugova Canyon', 'Visoki Dečani']],
  ['VA', 'Vatican City', '🇻🇦', 'Europe', 'Vatican City', 'EUR', 19.9, 16700, 3800, 'embassy_visa', 1800, ['Vatican City', 'Borgo', 'Prati'], ['St. Peter’s Basilica', 'Sistine Chapel', 'Vatican Gardens']],
];

const seenCodes = new Set<string>();
const combinedCountries: WorldCountryDef[] = [];

for (const raw of RAW_COUNTRIES) {
  if (raw.c.includes('_') || seenCodes.has(raw.c)) continue;
  seenCodes.add(raw.c);
  combinedCountries.push({
    code: raw.c,
    name: raw.n,
    flag: raw.f,
    region: raw.r,
    capital: raw.cap,
    currencyCode: raw.cur,
    zarPerUnit: raw.fx,
    flightReturnZar: raw.flt,
    dailyCostZar: raw.day,
    visaForSA: raw.v,
    visaFeeZar: raw.vf,
    visaDays: raw.vd,
    cities: raw.ct,
    attractions: raw.at,
    climate: raw.cl,
    safetyScore: raw.sf,
    localLawNote: raw.law,
  });
}

for (const ex of EXTRA_COUNTRIES_DATA) {
  const [code, name, flag, region, capital, currencyCode, zarPerUnit, flightReturnZar, dailyCostZar, visaForSA, visaFeeZar, cities, attractions] = ex;
  if (code.includes('_') || code === 'QA2' || seenCodes.has(code)) continue;
  seenCodes.add(code);
  combinedCountries.push({
    code,
    name,
    flag,
    region,
    capital,
    currencyCode,
    zarPerUnit,
    flightReturnZar,
    dailyCostZar,
    visaForSA,
    visaFeeZar,
    visaDays: visaForSA === 'embassy_visa' ? 12 : visaForSA === 'evisa' ? 4 : 0,
    cities,
    attractions,
    climate: region === 'Oceania' ? 'Tropical Marine' : region === 'Europe' ? 'Continental' : 'Warm Tropical',
    safetyScore: 72,
    localLawNote:
      visaForSA === 'embassy_visa'
        ? `Apply through the ${name} Embassy or Consulate`
        : visaForSA === 'evisa'
        ? `Online e-Visa issued by ${name} Immigration`
        : 'Visa-free or entry permit on arrival for SA citizens',
  });
}

export const WORLD_COUNTRIES: WorldCountryDef[] = combinedCountries;

export interface TravelDocumentState {
  hasSmartId: boolean;
  hasBirthCertificate: boolean;
  hasMarriageCertificate: boolean;
  hasSaPassport: boolean;
  passportExpiryAge: number | null;
  approvedVisas: Record<string, { issuedByEmbassy: string; validUntilAge: number }>;
  visitedCountryCodes: string[];
  currentCountryCode: string; // 'ZA' = South Africa
  tripsTaken: {
    id: string;
    countryCode: string;
    countryName: string;
    days: number;
    totalSpentZar: number;
    cityVisited: string;
    age: number;
  }[];
  homeAffairsQueueHistory: string[];
}

export function createInitialTravelState(): TravelDocumentState {
  return {
    hasSmartId: false,
    hasBirthCertificate: true,
    hasMarriageCertificate: false,
    hasSaPassport: false,
    passportExpiryAge: null,
    approvedVisas: {},
    visitedCountryCodes: ['ZA'],
    currentCountryCode: 'ZA',
    tripsTaken: [],
    homeAffairsQueueHistory: [],
  };
}

export type HomeAffairsServiceId =
  | 'smart_id'
  | 'sa_passport'
  | 'birth_cert'
  | 'marriage_cert';

/**
 * Strictly domestic South African Department of Home Affairs services.
 * Foreign visas CANNOT be issued by Home Affairs — they must go through `applyForeignEmbassyVisa`.
 */
export function applyHomeAffairsService(
  travel: TravelDocumentState,
  opts: {
    service: HomeAffairsServiceId;
    playerAge: number;
    playerMoney: number;
    isMarried?: boolean;
  }
): { nextTravel: TravelDocumentState; moneyDelta: number; ok: boolean; msg: string } {
  const next = structuredClone(travel);
  const systemOffline = Math.random() < 0.08;
  if (systemOffline) {
    next.homeAffairsQueueHistory.unshift(`Age ${opts.playerAge}: DHA Live Capture offline — queued again.`);
    return {
      nextTravel: next,
      moneyDelta: 0,
      ok: false,
      msg: 'Home Affairs Notice: "System is offline at this branch today — please retry at the counter!" (No fee charged)',
    };
  }

  if (opts.service === 'smart_id') {
    if (opts.playerAge < 16) return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'SA Smart ID Cards open at Age 16+.' };
    const fee = next.hasSmartId ? 140 : 0; // First-time issue is free at 16
    if (opts.playerMoney < fee) return { nextTravel: travel, moneyDelta: 0, ok: false, msg: `Need R${fee} for Smart ID replacement.` };
    next.hasSmartId = true;
    next.homeAffairsQueueHistory.unshift(`Age ${opts.playerAge}: Smart ID Card collected.`);
    return {
      nextTravel: next,
      moneyDelta: -fee,
      ok: true,
      msg: fee === 0 ? 'Collected first-time South African Smart ID Card (Free at Home Affairs)!' : 'Re-issued Smart ID Card (-R140).',
    };
  }

  if (opts.service === 'sa_passport') {
    if (opts.playerAge >= 16 && !next.hasSmartId) {
      return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'Home Affairs requires your Smart ID Card before issuing an adult SA Passport.' };
    }
    const fee = 600;
    if (opts.playerMoney < fee) return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'Need R600 for 32-page SA Tourist Passport.' };
    next.hasSaPassport = true;
    next.passportExpiryAge = opts.playerAge + 10;
    next.homeAffairsQueueHistory.unshift(`Age ${opts.playerAge}: SA Passport issued (valid to Age ${next.passportExpiryAge}).`);
    return {
      nextTravel: next,
      moneyDelta: -fee,
      ok: true,
      msg: `SA Passport issued! Valid for 10 years until Age ${next.passportExpiryAge} (-R600). Note: Foreign visas must be applied at each country's Embassy/Consulate.`,
    };
  }

  if (opts.service === 'birth_cert') {
    const fee = 75;
    if (opts.playerMoney < fee) return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'Need R75 for Unabridged Birth Certificate.' };
    next.hasBirthCertificate = true;
    next.homeAffairsQueueHistory.unshift(`Age ${opts.playerAge}: Unabridged Birth Certificate issued.`);
    return { nextTravel: next, moneyDelta: -fee, ok: true, msg: 'Issued Unabridged Birth Certificate (-R75).' };
  }

  // marriage_cert
  if (!opts.isMarried) {
    return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'Must be legally married in People to register a Marriage Certificate.' };
  }
  const fee = 75;
  if (opts.playerMoney < fee) return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'Need R75 for Marriage Certificate.' };
  next.hasMarriageCertificate = true;
  next.homeAffairsQueueHistory.unshift(`Age ${opts.playerAge}: DHA Marriage Certificate collected.`);
  return { nextTravel: next, moneyDelta: -fee, ok: true, msg: 'Issued official DHA Marriage Certificate (-R75).' };
}

/**
 * Foreign Embassy / Consulate / e-Visa Authority.
 * Intentionally separate from SA Home Affairs.
 */
export function applyForeignEmbassyVisa(
  travel: TravelDocumentState,
  opts: {
    countryCode: string;
    playerAge: number;
    playerMoney: number;
    hasCriminalRecord: boolean;
    hasBankSavings: boolean;
  }
): { nextTravel: TravelDocumentState; moneyDelta: number; ok: boolean; msg: string } {
  const country = WORLD_COUNTRIES.find((c) => c.code === opts.countryCode);
  if (!country) return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'Destination country not found.' };
  if (country.code === 'ZA') return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'No visa needed inside South Africa.' };
  if (!travel.hasSaPassport || (travel.passportExpiryAge ?? 0) < opts.playerAge) {
    return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'Active SA Passport required before submitting a foreign embassy visa application.' };
  }
  if (country.visaForSA === 'visa_free' || country.visaForSA === 'visa_on_arrival') {
    return {
      nextTravel: travel,
      moneyDelta: 0,
      ok: true,
      msg: `${country.name} grants ${country.visaForSA === 'visa_free' ? 'visa-free entry' : 'Visa on Arrival'} for SA passport holders!`,
    };
  }
  if (opts.playerMoney < country.visaFeeZar) {
    return {
      nextTravel: travel,
      moneyDelta: 0,
      ok: false,
      msg: `${country.name} Embassy requires R${country.visaFeeZar.toLocaleString('en-ZA')} non-refundable visa fee.`,
    };
  }

  const next = structuredClone(travel);
  // Strict embassies weigh clean record and proof of funds
  const approvalChance =
    country.visaForSA === 'evisa'
      ? 0.94
      : opts.hasCriminalRecord
      ? 0.28
      : opts.hasBankSavings || opts.playerMoney >= 25000
      ? 0.9
      : 0.62;

  if (Math.random() > approvalChance) {
    return {
      nextTravel: next,
      moneyDelta: -country.visaFeeZar,
      ok: false,
      msg: `Visa Denied by ${country.name} Embassy/Consulate (Insufficient ties/financial proof or record check). Fee R${country.visaFeeZar.toLocaleString('en-ZA')} forfeited.`,
    };
  }

  const authorityName =
    country.visaForSA === 'evisa' ? `${country.name} e-Visa Portal` : `${country.name} Embassy / Consulate`;
  next.approvedVisas[country.code] = {
    issuedByEmbassy: authorityName,
    validUntilAge: opts.playerAge + 2,
  };
  return {
    nextTravel: next,
    moneyDelta: -country.visaFeeZar,
    ok: true,
    msg: `Approved! ${authorityName} issued a ${country.name} tourist visa valid until Age ${opts.playerAge + 2} (-R${country.visaFeeZar.toLocaleString('en-ZA')}).`,
  };
}

export function travelToInternationalDestination(
  travel: TravelDocumentState,
  opts: {
    countryCode: string;
    days: number;
    playerAge: number;
    playerMoney: number;
  }
): {
  nextTravel: TravelDocumentState;
  moneyDelta: number;
  ok: boolean;
  msg: string;
  happinessGain: number;
  smartsGain: number;
} {
  const country = WORLD_COUNTRIES.find((c) => c.code === opts.countryCode);
  if (!country) return { nextTravel: travel, moneyDelta: 0, ok: false, msg: 'Country not found.', happinessGain: 0, smartsGain: 0 };

  const days = Math.max(2, Math.min(21, Math.round(opts.days)));
  if (country.code !== 'ZA') {
    if (!travel.hasSaPassport || (travel.passportExpiryAge ?? 0) < opts.playerAge) {
      return {
        nextTravel: travel,
        moneyDelta: 0,
        ok: false,
        msg: 'Apply for your South African Passport at Home Affairs before international flights.',
        happinessGain: 0,
        smartsGain: 0,
      };
    }
    const visa = travel.approvedVisas[country.code];
    const hasValidVisa = visa && visa.validUntilAge >= opts.playerAge;
    if ((country.visaForSA === 'embassy_visa' || country.visaForSA === 'evisa') && !hasValidVisa) {
      return {
        nextTravel: travel,
        moneyDelta: 0,
        ok: false,
        msg: `${country.name} requires a ${country.visaForSA === 'embassy_visa' ? 'Consulate/Embassy Visa' : 'pre-approved e-Visa'} before departure.`,
        happinessGain: 0,
        smartsGain: 0,
      };
    }
  }

  const voaFee = country.visaForSA === 'visa_on_arrival' ? country.visaFeeZar : 0;
  const totalCost = country.flightReturnZar + country.dailyCostZar * days + voaFee;
  if (opts.playerMoney < totalCost) {
    return {
      nextTravel: travel,
      moneyDelta: 0,
      ok: false,
      msg: `Trip to ${country.name} (${days} days) costs R${totalCost.toLocaleString('en-ZA')} (Flight + Stay${voaFee > 0 ? ' + VoA' : ''}).`,
      happinessGain: 0,
      smartsGain: 0,
    };
  }

  const next = structuredClone(travel);
  if (!next.visitedCountryCodes.includes(country.code)) {
    next.visitedCountryCodes.push(country.code);
  }
  const city = country.cities[Math.floor(Math.random() * country.cities.length)];
  const landmark = country.attractions[Math.floor(Math.random() * country.attractions.length)];
  next.tripsTaken.unshift({
    id: `trip_${Date.now()}`,
    countryCode: country.code,
    countryName: country.name,
    days,
    totalSpentZar: totalCost,
    cityVisited: city,
    age: opts.playerAge,
  });

  const localCostEquivalent = Math.round((totalCost / Math.max(0.0001, country.zarPerUnit)));
  return {
    nextTravel: next,
    moneyDelta: -totalCost,
    ok: true,
    happinessGain: Math.min(20, 8 + Math.round(days * 0.8)),
    smartsGain: Math.min(8, 2 + Math.round(days * 0.3)),
    msg: `${country.flag} Flew to ${city}, ${country.name} for ${days} days! Visited ${landmark} · Spent R${totalCost.toLocaleString('en-ZA')} (~${localCostEquivalent.toLocaleString('en-ZA')} ${country.currencyCode}).`,
  };
}
