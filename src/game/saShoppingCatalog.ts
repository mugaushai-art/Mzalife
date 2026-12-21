import type { WorldProvinceId } from '../world/types';
import type { CarGarageDef, CarListingDef, HouseListingDef } from './mylife';

export interface ExpandedCarDef extends CarListingDef {
  brand: string;
  model: string;
  colour: string;
  mileageKm: number;
}

export interface ExpandedHouseDef extends HouseListingDef {
  provinceId: WorldProvinceId;
  bedrooms: number;
  monthlyRentIncome?: number;
}

export type OutfitSlot = 'hat' | 'top' | 'bottoms' | 'shoes' | 'accessory' | 'glasses';

export type ClothingVisualStyle =
  | 'af1'
  | 'jordan1'
  | 'samba'
  | 'puma'
  | 'allstar'
  | 'newbalance'
  | 'vans'
  | 'crocs'
  | 'sandals'
  | 'loafer'
  | 'boot'
  | 'amapiano_pants'
  | 'baggy_jeans'
  | 'jeans'
  | 'chinos'
  | 'joggers'
  | 'shorts'
  | 'hoodie'
  | 'puffer'
  | 'tracksuit'
  | 'school_uniform'
  | 'suit'
  | 'tee'
  | 'jersey'
  | 'bucket_hat'
  | 'beanie'
  | 'cap'
  | 'gold_chain'
  | 'watch'
  | 'belt'
  | 'glasses';

export interface ClothingVisualSpec {
  slot: OutfitSlot;
  style: ClothingVisualStyle;
  primaryColor: string;
  secondaryColor?: string;
}

export interface ClothingItemDef {
  id: string;
  tier: 'normal' | 'luxury';
  storeOrBrand: string;
  name: string;
  category: 'Tops' | 'Bottoms' | 'Footwear' | 'Outerwear' | 'Accessories';
  price: number;
  looksBoost: number;
  happinessBoost: number;
  fameBoost?: number;
  isStreetCulture?: boolean;
  visual?: ClothingVisualSpec;
}

export interface GroceryItemDef {
  id: string;
  name: string;
  unit: string;
  price: number;
  healthBoost: number;
  happinessBoost: number;
  pantryUnits: number;
}

export interface GroceryStoreDef {
  id: 'shoprite' | 'checkers' | 'pnp' | 'woolies' | 'boxer' | 'spar';
  name: string;
  tagline: string;
  tierLabel: string;
  emoji: string;
  items: GroceryItemDef[];
}

export const SA_CARS_50: ExpandedCarDef[] = [
  // Soweto Auto - Starter & Legend Rides (14)
  { id: 'tazz', garageId: 'soweto_auto', brand: 'Toyota', model: 'Tazz 130', name: 'Toyota Tazz', year: 1999, colour: 'White', mileageKm: 248000, condition: 62, price: 24000, isNew: false, happinessBoost: 8, looksBoost: 2 },
  { id: 'corolla_98', garageId: 'soweto_auto', brand: 'Toyota', model: 'Corolla 160i GLE', name: 'Toyota Corolla 1998', year: 1998, colour: 'Champagne Gold', mileageKm: 285000, condition: 68, price: 32000, isNew: false, happinessBoost: 9, looksBoost: 2 },
  { id: 'golf_mk1', garageId: 'soweto_auto', brand: 'Volkswagen', model: 'Citi Golf 1.4i', name: 'VW Golf Mk1 Citi', year: 2004, colour: 'Tornado Red', mileageKm: 195000, condition: 72, price: 38000, isNew: false, happinessBoost: 12, looksBoost: 4 },
  { id: 'bmw_e30', garageId: 'soweto_auto', brand: 'BMW', model: '325i E30 (Gusheshe)', name: 'BMW 325i E30', year: 1991, colour: 'Cinnabar Red', mileageKm: 210000, condition: 78, price: 95000, isNew: false, happinessBoost: 18, looksBoost: 8 },
  { id: 'opel_corsa_lite', garageId: 'soweto_auto', brand: 'Opel', model: 'Corsa Lite 1.4', name: 'Opel Corsa Lite', year: 2006, colour: 'Silver', mileageKm: 182000, condition: 69, price: 36000, isNew: false, happinessBoost: 8, looksBoost: 2 },
  { id: 'ford_bantam', garageId: 'soweto_auto', brand: 'Ford', model: 'Bantam 1.3i', name: 'Ford Bantam Utility', year: 2008, colour: 'White', mileageKm: 205000, condition: 71, price: 54000, isNew: false, happinessBoost: 10, looksBoost: 3 },
  { id: 'hyundai_atos', garageId: 'soweto_auto', brand: 'Hyundai', model: 'Atos Prime 1.1', name: 'Hyundai Atos', year: 2012, colour: 'Sky Blue', mileageKm: 138000, condition: 76, price: 68000, isNew: false, happinessBoost: 10, looksBoost: 3 },
  { id: 'renault_kwid', garageId: 'soweto_auto', brand: 'Renault', model: 'Kwid 1.0 Dynamique', name: 'Renault Kwid', year: 2021, colour: 'Fiery Red', mileageKm: 48000, condition: 89, price: 135000, isNew: false, happinessBoost: 12, looksBoost: 4 },
  { id: 'suzuki_spresso', garageId: 'soweto_auto', brand: 'Suzuki', model: 'S-Presso 1.0 GL', name: 'Suzuki S-Presso', year: 2023, colour: 'Sizzle Orange', mileageKm: 21000, condition: 94, price: 158000, isNew: false, happinessBoost: 13, looksBoost: 4 },
  { id: 'toyota_etios', garageId: 'soweto_auto', brand: 'Toyota', model: 'Etios 1.5 Xi', name: 'Toyota Etios Hatch', year: 2018, colour: 'Glacier White', mileageKm: 92000, condition: 85, price: 145000, isNew: false, happinessBoost: 13, looksBoost: 4 },
  { id: 'datsun_go', garageId: 'soweto_auto', brand: 'Datsun', model: 'Go 1.2 Lux', name: 'Datsun Go', year: 2019, colour: 'Ruby Red', mileageKm: 74000, condition: 81, price: 112000, isNew: false, happinessBoost: 10, looksBoost: 3 },
  { id: 'kia_picanto', garageId: 'soweto_auto', brand: 'Kia', model: 'Picanto 1.0 Street', name: 'Kia Picanto', year: 2022, colour: 'Clear White', mileageKm: 39000, condition: 91, price: 185000, isNew: false, happinessBoost: 14, looksBoost: 5 },
  { id: 'vw_e36_328', garageId: 'soweto_auto', brand: 'BMW', model: '328i E36 Individual', name: 'BMW 328i E36', year: 1997, colour: 'Estoril Blue', mileageKm: 225000, condition: 75, price: 118000, isNew: false, happinessBoost: 17, looksBoost: 7 },
  { id: 'honda_ballade_99', garageId: 'soweto_auto', brand: 'Honda', model: 'Ballade 160i VTEC', name: 'Honda Ballade VTEC', year: 1999, colour: 'Emerald Green', mileageKm: 230000, condition: 74, price: 78000, isNew: false, happinessBoost: 14, looksBoost: 5 },

  // Durban Car Dealers - Hatchbacks, Sedans, Crossovers & Taxis (14)
  { id: 'polo_vivo', garageId: 'durban_dealers', brand: 'Volkswagen', model: 'Polo Vivo 1.4 Trendline', name: 'VW Polo Vivo', year: 2025, colour: 'Reflex Silver', mileageKm: 45, condition: 99, price: 272000, isNew: true, happinessBoost: 18, looksBoost: 7 },
  { id: 'corolla_cross', garageId: 'durban_dealers', brand: 'Toyota', model: 'Corolla Cross 1.8 XR Hybrid', name: 'Toyota Corolla Cross', year: 2025, colour: 'Celestite Grey', mileageKm: 30, condition: 100, price: 465000, isNew: true, happinessBoost: 20, looksBoost: 8 },
  { id: 'quantum_taxi', garageId: 'durban_dealers', brand: 'Toyota', model: 'Quantum 2.5 D-4D Sesfikile', name: 'Toyota Quantum Taxi', year: 2024, colour: 'Ivory White', mileageKm: 18000, condition: 94, price: 565000, isNew: false, happinessBoost: 18, looksBoost: 5 },
  { id: 'suzuki_swift', garageId: 'durban_dealers', brand: 'Suzuki', model: 'Swift 1.2 GLX', name: 'Suzuki Swift GLX', year: 2025, colour: 'Lucent Orange', mileageKm: 25, condition: 100, price: 238000, isNew: true, happinessBoost: 16, looksBoost: 6 },
  { id: 'toyota_starlet', garageId: 'durban_dealers', brand: 'Toyota', model: 'Starlet 1.5 XR', name: 'Toyota Starlet', year: 2025, colour: 'Midnight Black', mileageKm: 40, condition: 100, price: 295000, isNew: true, happinessBoost: 18, looksBoost: 7 },
  { id: 'vw_polo_gti', garageId: 'durban_dealers', brand: 'Volkswagen', model: 'Polo GTI 2.0 TSI', name: 'VW Polo GTI', year: 2025, colour: 'Kings Red', mileageKm: 15, condition: 100, price: 558000, isNew: true, happinessBoost: 25, looksBoost: 11 },
  { id: 'hyundai_i20', garageId: 'durban_dealers', brand: 'Hyundai', model: 'i20 1.0T N Line', name: 'Hyundai i20 N Line', year: 2025, colour: 'Dragon Red', mileageKm: 20, condition: 100, price: 445000, isNew: true, happinessBoost: 20, looksBoost: 8 },
  { id: 'haval_jolion', garageId: 'durban_dealers', brand: 'Haval', model: 'Jolion 1.5T Super Luxury', name: 'Haval Jolion', year: 2025, colour: 'Hamilton White', mileageKm: 35, condition: 100, price: 418000, isNew: true, happinessBoost: 21, looksBoost: 9 },
  { id: 'chery_tiggo_4', garageId: 'durban_dealers', brand: 'Chery', model: 'Tiggo 4 Pro 1.5T Elite', name: 'Chery Tiggo 4 Pro', year: 2025, colour: 'Phantom Grey', mileageKm: 18, condition: 100, price: 379000, isNew: true, happinessBoost: 19, looksBoost: 8 },
  { id: 'mazda_cx3', garageId: 'durban_dealers', brand: 'Mazda', model: 'CX-3 2.0 Individual', name: 'Mazda CX-3', year: 2024, colour: 'Soul Red Crystal', mileageKm: 11200, condition: 96, price: 425000, isNew: false, happinessBoost: 21, looksBoost: 9 },
  { id: 'kia_seltos', garageId: 'durban_dealers', brand: 'Kia', model: 'Seltos 1.5 CRDi EX+', name: 'Kia Seltos', year: 2025, colour: 'Imperial Blue', mileageKm: 28, condition: 100, price: 495000, isNew: true, happinessBoost: 22, looksBoost: 9 },
  { id: 'vw_golf_8_gti', garageId: 'durban_dealers', brand: 'Volkswagen', model: 'Golf 8 GTI', name: 'VW Golf 8 GTI (Vrrrpha)', year: 2025, colour: 'Moonstone Grey', mileageKm: 12, condition: 100, price: 825000, isNew: true, happinessBoost: 29, looksBoost: 14 },
  { id: 'toyota_corolla_sedan', garageId: 'durban_dealers', brand: 'Toyota', model: 'Corolla Sedan 2.0 XR', name: 'Toyota Corolla Sedan', year: 2025, colour: 'Oxide Bronze', mileageKm: 50, condition: 100, price: 540000, isNew: true, happinessBoost: 21, looksBoost: 9 },
  { id: 'iveco_sprinter_taxi', garageId: 'durban_dealers', brand: 'Iveco', model: 'Daily 22-Seater Commuter', name: 'Iveco Commuter Bus', year: 2024, colour: 'White', mileageKm: 32000, condition: 92, price: 890000, isNew: false, happinessBoost: 18, looksBoost: 6 },

  // Pretoria Bakkie Centre (10)
  { id: 'nissan_1400', garageId: 'pretoria_bakkie', brand: 'Nissan', model: '1400 Champ Pickup', name: 'Nissan 1400 Bakkie', year: 2001, colour: 'White', mileageKm: 235000, condition: 70, price: 44000, isNew: false, happinessBoost: 12, looksBoost: 3 },
  { id: 'hilux', garageId: 'pretoria_bakkie', brand: 'Toyota', model: 'Hilux 2.8 GD-6 Legend', name: 'Toyota Hilux', year: 2025, colour: 'Sand Beige', mileageKm: 35, condition: 100, price: 820000, isNew: true, happinessBoost: 25, looksBoost: 11 },
  { id: 'ranger_raptor', garageId: 'pretoria_bakkie', brand: 'Ford', model: 'Ranger Raptor 3.0 V6', name: 'Ford Ranger Raptor', year: 2025, colour: 'Code Orange', mileageKm: 15, condition: 100, price: 1250000, isNew: true, happinessBoost: 29, looksBoost: 14 },
  { id: 'isuzu_dmax', garageId: 'pretoria_bakkie', brand: 'Isuzu', model: 'D-Max 3.0TD V-Cross 4x4', name: 'Isuzu D-Max V-Cross', year: 2025, colour: 'Dolomite White', mileageKm: 25, condition: 100, price: 845000, isNew: true, happinessBoost: 24, looksBoost: 10 },
  { id: 'vw_amarok', garageId: 'pretoria_bakkie', brand: 'Volkswagen', model: 'Amarok 3.0 V6 Aventura', name: 'VW Amarok V6', year: 2025, colour: 'Bright Blue', mileageKm: 10, condition: 100, price: 1180000, isNew: true, happinessBoost: 27, looksBoost: 13 },
  { id: 'nissan_np200', garageId: 'pretoria_bakkie', brand: 'Nissan', model: 'NP200 1.6 Safety Pack', name: 'Nissan NP200', year: 2023, colour: 'Arctic White', mileageKm: 42000, condition: 91, price: 215000, isNew: false, happinessBoost: 15, looksBoost: 5 },
  { id: 'suzuki_jimny', garageId: 'pretoria_bakkie', brand: 'Suzuki', model: 'Jimny 1.5 GLX AllGrip 5-Door', name: 'Suzuki Jimny 5-Door', year: 2025, colour: 'Jungle Green', mileageKm: 22, condition: 100, price: 455000, isNew: true, happinessBoost: 23, looksBoost: 11 },
  { id: 'mahindra_pikup', garageId: 'pretoria_bakkie', brand: 'Mahindra', model: 'Pik Up 2.2 mHawk Karoo Dusk', name: 'Mahindra Pik Up Karoo', year: 2025, colour: 'Matte Black', mileageKm: 30, condition: 100, price: 545000, isNew: true, happinessBoost: 20, looksBoost: 8 },
  { id: 'gwm_pseries', garageId: 'pretoria_bakkie', brand: 'GWM', model: 'P-Series 2.0TD LTD 4x4', name: 'GWM P-Series', year: 2025, colour: 'Pittsburgh Silver', mileageKm: 20, condition: 100, price: 685000, isNew: true, happinessBoost: 22, looksBoost: 10 },
  { id: 'toyota_fortuner', garageId: 'pretoria_bakkie', brand: 'Toyota', model: 'Fortuner 2.8 GD-6 VX 4x4', name: 'Toyota Fortuner VX', year: 2025, colour: 'Attitude Black', mileageKm: 18, condition: 100, price: 965000, isNew: true, happinessBoost: 27, looksBoost: 13 },

  // Sandton Luxury Motors (12)
  { id: 'bmw_m4', garageId: 'sandton_luxury', brand: 'BMW', model: 'M4 Competition Coupe', name: 'BMW M4', year: 2025, colour: 'Isle of Man Green', mileageKm: 12, condition: 100, price: 2150000, isNew: true, happinessBoost: 34, looksBoost: 16 },
  { id: 'merc_c63', garageId: 'sandton_luxury', brand: 'Mercedes-AMG', model: 'C63 S E Performance', name: 'Mercedes C63', year: 2025, colour: 'Obsidian Black', mileageKm: 8, condition: 100, price: 2380000, isNew: true, happinessBoost: 35, looksBoost: 18 },
  { id: 'bmw_320d', garageId: 'sandton_luxury', brand: 'BMW', model: '320d M Sport', name: 'BMW 320d M Sport', year: 2025, colour: 'Brooklyn Grey', mileageKm: 20, condition: 100, price: 980000, isNew: true, happinessBoost: 28, looksBoost: 13 },
  { id: 'merc_a45s', garageId: 'sandton_luxury', brand: 'Mercedes-AMG', model: 'A45 S 4MATIC+', name: 'Mercedes-AMG A45 S', year: 2025, colour: 'Mountain Grey', mileageKm: 14, condition: 100, price: 1490000, isNew: true, happinessBoost: 31, looksBoost: 15 },
  { id: 'audi_rs3', garageId: 'sandton_luxury', brand: 'Audi', model: 'RS3 Sportback Quattro', name: 'Audi RS3 Sportback', year: 2025, colour: 'Kyalami Green', mileageKm: 11, condition: 100, price: 1520000, isNew: true, happinessBoost: 32, looksBoost: 16 },
  { id: 'range_rover_sport', garageId: 'sandton_luxury', brand: 'Land Rover', model: 'Range Rover Sport P530 Autobiography', name: 'Range Rover Sport', year: 2025, colour: 'Santorini Black', mileageKm: 10, condition: 100, price: 2750000, isNew: true, happinessBoost: 36, looksBoost: 17 },
  { id: 'merc_g63', garageId: 'sandton_luxury', brand: 'Mercedes-AMG', model: 'G63 AMG', name: 'Mercedes G-Wagon G63', year: 2025, colour: 'Matte Night Black', mileageKm: 5, condition: 100, price: 4350000, isNew: true, happinessBoost: 42, looksBoost: 20 },
  { id: 'porsche_911', garageId: 'sandton_luxury', brand: 'Porsche', model: '911 Carrera GTS', name: 'Porsche 911 GTS', year: 2025, colour: 'GT Silver', mileageKm: 8, condition: 100, price: 3650000, isNew: true, happinessBoost: 40, looksBoost: 19 },
  { id: 'lamborghini_urus', garageId: 'sandton_luxury', brand: 'Lamborghini', model: 'Urus SE Hybrid', name: 'Lamborghini Urus', year: 2025, colour: 'Giallo Inti', mileageKm: 4, condition: 100, price: 5900000, isNew: true, happinessBoost: 46, looksBoost: 22 },
  { id: 'ferrari_296', garageId: 'sandton_luxury', brand: 'Ferrari', model: '296 GTB', name: 'Ferrari 296 GTB', year: 2025, colour: 'Rosso Corsa', mileageKm: 6, condition: 100, price: 7850000, isNew: true, happinessBoost: 50, looksBoost: 24 },
  { id: 'bentley_cont', garageId: 'sandton_luxury', brand: 'Bentley', model: 'Continental GT Speed', name: 'Bentley Continental GT', year: 2025, colour: 'British Racing Green', mileageKm: 5, condition: 100, price: 6400000, isNew: true, happinessBoost: 47, looksBoost: 22 },
  { id: 'rolls_cullinan', garageId: 'sandton_luxury', brand: 'Rolls-Royce', model: 'Cullinan Black Badge', name: 'Rolls-Royce Cullinan', year: 2025, colour: 'Diamond Black', mileageKm: 3, condition: 100, price: 11800000, isNew: true, happinessBoost: 55, looksBoost: 25 },
];

export const SA_HOUSES_50: ExpandedHouseDef[] = [
  // Gauteng (14)
  { id: 'rdp_house', name: 'RDP Starter Home', location: 'Mamelodi, Pretoria', provinceId: 'gauteng', bedrooms: 2, price: 165000, happinessBoost: 14, healthBoost: 4 },
  { id: 'soweto_2bed', name: 'Soweto 2-Bedroom', location: 'Orlando West, Soweto', provinceId: 'gauteng', bedrooms: 2, price: 460000, happinessBoost: 20, healthBoost: 6 },
  { id: 'centurion_th', name: 'Centurion Security Townhouse', location: 'Centurion Estate', provinceId: 'gauteng', bedrooms: 3, price: 1280000, happinessBoost: 26, healthBoost: 8 },
  { id: 'sandton_mansion', name: 'Sandton Mansion', location: 'Sandhurst, Sandton', provinceId: 'gauteng', bedrooms: 6, price: 8900000, happinessBoost: 38, healthBoost: 12 },
  { id: 'alex_room_yard', name: 'Alexandra Backroom & Yard', location: 'Alexandra, Johannesburg', provinceId: 'gauteng', bedrooms: 1, price: 140000, happinessBoost: 11, healthBoost: 2 },
  { id: 'tembisa_3bed', name: 'Tembisa Renovated 3-Bed', location: 'Tembisa, Ekurhuleni', provinceId: 'gauteng', bedrooms: 3, price: 590000, happinessBoost: 21, healthBoost: 6 },
  { id: 'sunnyside_flat', name: 'Sunnyside High-Rise Flat', location: 'Sunnyside, Pretoria', provinceId: 'gauteng', bedrooms: 2, price: 420000, happinessBoost: 16, healthBoost: 4 },
  { id: 'hatfield_loft', name: 'Hatfield Metro Studio Loft', location: 'Hatfield, Pretoria', provinceId: 'gauteng', bedrooms: 1, price: 780000, happinessBoost: 22, healthBoost: 6 },
  { id: 'midrand_estate', name: 'Midrand Carlswald Duplex', location: 'Midrand, Gauteng', provinceId: 'gauteng', bedrooms: 3, price: 1650000, happinessBoost: 27, healthBoost: 8 },
  { id: 'bryanston_home', name: 'Bryanston Solar Cluster', location: 'Bryanston, Johannesburg', provinceId: 'gauteng', bedrooms: 4, price: 3950000, happinessBoost: 32, healthBoost: 10 },
  { id: 'waterkloof_ridge', name: 'Waterkloof Diplomatic Villa', location: 'Waterkloof, Pretoria', provinceId: 'gauteng', bedrooms: 5, price: 7400000, happinessBoost: 36, healthBoost: 11 },
  { id: 'steyn_city_villa', name: 'Steyn City Golf Signature', location: 'Fourways, Johannesburg', provinceId: 'gauteng', bedrooms: 6, price: 16500000, happinessBoost: 46, healthBoost: 15 },
  { id: 'melrose_arch_pent', name: 'Melrose Arch Penthouse', location: 'Melrose Arch, Joburg', provinceId: 'gauteng', bedrooms: 3, price: 9400000, happinessBoost: 40, healthBoost: 12 },
  { id: 'kempton_park_sub', name: 'Kempton Park Family Home', location: 'Kempton Park, Ekurhuleni', provinceId: 'gauteng', bedrooms: 3, price: 980000, happinessBoost: 23, healthBoost: 7 },

  // Western Cape (10)
  { id: 'ct_beach_house', name: 'Cape Town Beach House', location: 'Camps Bay, Cape Town', provinceId: 'western_cape', bedrooms: 5, price: 13500000, happinessBoost: 45, healthBoost: 15 },
  { id: 'khayelitsha_3bed', name: 'Khayelitsha Extended Home', location: 'Khayelitsha, Cape Town', provinceId: 'western_cape', bedrooms: 3, price: 480000, happinessBoost: 18, healthBoost: 5 },
  { id: 'mitchells_plain_semi', name: 'Mitchells Plain Semi-Detached', location: 'Mitchells Plain, Cape Flats', provinceId: 'western_cape', bedrooms: 3, price: 690000, happinessBoost: 20, healthBoost: 6 },
  { id: 'obs_victorian', name: 'Observatory Victorian Cottage', location: 'Observatory, Cape Town', provinceId: 'western_cape', bedrooms: 2, price: 1950000, happinessBoost: 28, healthBoost: 9 },
  { id: 'century_city_apt', name: 'Century City Canal Apartment', location: 'Milnerton, Cape Town', provinceId: 'western_cape', bedrooms: 2, price: 2350000, happinessBoost: 29, healthBoost: 9 },
  { id: 'sea_point_ocean', name: 'Sea Point Promenade Suite', location: 'Sea Point, Cape Town', provinceId: 'western_cape', bedrooms: 3, price: 5400000, happinessBoost: 36, healthBoost: 12 },
  { id: 'stellenbosch_wine', name: 'Stellenbosch Vineyard Manor', location: 'Stellenbosch, Winelands', provinceId: 'western_cape', bedrooms: 5, price: 11200000, happinessBoost: 42, healthBoost: 14 },
  { id: 'clifton_cliff', name: 'Clifton 4th Beach Glass Estate', location: 'Clifton, Cape Town', provinceId: 'western_cape', bedrooms: 6, price: 29500000, happinessBoost: 55, healthBoost: 18 },
  { id: 'george_garden', name: 'George Garden Route Residence', location: 'George, Garden Route', provinceId: 'western_cape', bedrooms: 4, price: 3250000, happinessBoost: 33, healthBoost: 11 },
  { id: 'knysna_lagoon', name: 'Knysna Thesen Island Home', location: 'Knysna, Western Cape', provinceId: 'western_cape', bedrooms: 4, price: 6150000, happinessBoost: 38, healthBoost: 13 },

  // KwaZulu-Natal (7)
  { id: 'umlazi_family', name: 'Umlazi Brick Family House', location: 'Umlazi, Durban', provinceId: 'kwazulu_natal', bedrooms: 3, price: 520000, happinessBoost: 19, healthBoost: 5 },
  { id: 'phoenix_duplex', name: 'Phoenix Corner Duplex', location: 'Phoenix, Durban', provinceId: 'kwazulu_natal', bedrooms: 3, price: 790000, happinessBoost: 22, healthBoost: 6 },
  { id: 'morningside_durban', name: 'Morningside Veranda Home', location: 'Morningside, Durban', provinceId: 'kwazulu_natal', bedrooms: 3, price: 1850000, happinessBoost: 28, healthBoost: 9 },
  { id: 'umhlanga_pent', name: 'Umhlanga Pearls Sea View', location: 'Umhlanga Rocks, KZN', provinceId: 'kwazulu_natal', bedrooms: 3, price: 4850000, happinessBoost: 36, healthBoost: 12 },
  { id: 'ballito_zimbali', name: 'Zimbali Coastal Forest Villa', location: 'Ballito, Dolphin Coast', provinceId: 'kwazulu_natal', bedrooms: 5, price: 8200000, happinessBoost: 41, healthBoost: 14 },
  { id: 'pmb_hilton', name: 'Hilton Midlands Stone Cottage', location: 'Pietermaritzburg / Hilton', provinceId: 'kwazulu_natal', bedrooms: 3, price: 1480000, happinessBoost: 27, healthBoost: 10 },
  { id: 'richards_bay_sub', name: 'Richards Bay Waterfront House', location: 'Richards Bay, KZN', provinceId: 'kwazulu_natal', bedrooms: 3, price: 1220000, happinessBoost: 25, healthBoost: 8 },

  // Eastern Cape (5)
  { id: 'mdantsane_house', name: 'Mdantsane Starter House', location: 'Mdantsane, East London', provinceId: 'eastern_cape', bedrooms: 2, price: 340000, happinessBoost: 16, healthBoost: 5 },
  { id: 'motherwell_home', name: 'Motherwell 3-Bed Family Home', location: 'Gqeberha (PE)', provinceId: 'eastern_cape', bedrooms: 3, price: 495000, happinessBoost: 19, healthBoost: 6 },
  { id: 'summerstrand_ec', name: 'Summerstrand Beach Apartment', location: 'Gqeberha Coast', provinceId: 'eastern_cape', bedrooms: 3, price: 1680000, happinessBoost: 28, healthBoost: 10 },
  { id: 'nahoon_el', name: 'Nahoon Reef Surfer Home', location: 'East London, EC', provinceId: 'eastern_cape', bedrooms: 4, price: 2450000, happinessBoost: 31, healthBoost: 11 },
  { id: 'mthatha_suburb', name: 'Mthatha Southernwood House', location: 'Mthatha, Eastern Cape', provinceId: 'eastern_cape', bedrooms: 3, price: 860000, happinessBoost: 22, healthBoost: 7 },

  // Free State (4)
  { id: 'mangaung_3bed', name: 'Mangaung Rocklands House', location: 'Bloemfontein, Free State', provinceId: 'free_state', bedrooms: 3, price: 460000, happinessBoost: 18, healthBoost: 5 },
  { id: 'langenhoven_bloem', name: 'Langenhoven Park Townhouse', location: 'Bloemfontein, FS', provinceId: 'free_state', bedrooms: 3, price: 1150000, happinessBoost: 25, healthBoost: 8 },
  { id: 'clarens_lodge', name: 'Clarens Sandstone Mountain Cabin', location: 'Clarens, Maluti', provinceId: 'free_state', bedrooms: 3, price: 2100000, happinessBoost: 32, healthBoost: 12 },
  { id: 'welkom_homestead', name: 'Welkom Garden Homestead', location: 'Welkom, Goldfields', provinceId: 'free_state', bedrooms: 3, price: 680000, happinessBoost: 20, healthBoost: 6 },

  // Limpopo (3)
  { id: 'seshego_brick', name: 'Seshego Modern Facebrick', location: 'Polokwane, Limpopo', provinceId: 'limpopo', bedrooms: 3, price: 540000, happinessBoost: 19, healthBoost: 6 },
  { id: 'bendor_polokwane', name: 'Bendor Security Estate Home', location: 'Polokwane, Limpopo', provinceId: 'limpopo', bedrooms: 4, price: 1950000, happinessBoost: 29, healthBoost: 9 },
  { id: 'hoedspruit_bush', name: 'Hoedspruit Wildlife Reserve House', location: 'Hoedspruit, Lowveld', provinceId: 'limpopo', bedrooms: 4, price: 4650000, happinessBoost: 37, healthBoost: 13 },

  // Mpumalanga (3)
  { id: 'mbombela_hill', name: 'West Acres Tropical House', location: 'Mbombela (Nelspruit)', provinceId: 'mpumalanga', bedrooms: 3, price: 1450000, happinessBoost: 27, healthBoost: 9 },
  { id: 'emalahleni_home', name: 'Tasbet Park Family Residence', location: 'eMalahleni, Mpumalanga', provinceId: 'mpumalanga', bedrooms: 3, price: 960000, happinessBoost: 23, healthBoost: 7 },
  { id: 'hazyview_retreat', name: 'Hazyview Kruger Riverside Manor', location: 'Hazyview, Panorama', provinceId: 'mpumalanga', bedrooms: 4, price: 3750000, happinessBoost: 35, healthBoost: 12 },

  // North West (2)
  { id: 'mahikeng_home', name: 'Mmabatho Unit 5 Family Home', location: 'Mahikeng, North West', provinceId: 'north_west', bedrooms: 3, price: 720000, happinessBoost: 21, healthBoost: 7 },
  { id: 'harties_waterfront', name: 'Hartbeespoort Dam Marina House', location: 'Hartbeespoort, North West', provinceId: 'north_west', bedrooms: 4, price: 4250000, happinessBoost: 36, healthBoost: 12 },

  // Northern Cape (2)
  { id: 'kimberley_diamond', name: 'Kimberley Monument Heights Home', location: 'Kimberley, Northern Cape', provinceId: 'northern_cape', bedrooms: 3, price: 940000, happinessBoost: 23, healthBoost: 7 },
  { id: 'upington_orange', name: 'Upington Orange River Plot', location: 'Upington, Green Kalahari', provinceId: 'northern_cape', bedrooms: 3, price: 1280000, happinessBoost: 26, healthBoost: 9 },
];

function buildClothes(
  tier: 'normal' | 'luxury',
  prefix: string,
  defs: [string, string, ClothingItemDef['category'], number, number, number, number?][]
): ClothingItemDef[] {
  return defs.map(([storeOrBrand, name, category, price, looksBoost, happinessBoost, fameBoost], idx) => ({
    id: `${prefix}_${idx + 1}`,
    tier,
    storeOrBrand,
    name,
    category,
    price,
    looksBoost,
    happinessBoost,
    fameBoost,
  }));
}

export const SA_STREET_CULTURE_ITEMS: ClothingItemDef[] = [
  // Requested 9 Shoes
  {
    id: 'cl_street_af1',
    tier: 'normal',
    storeOrBrand: 'Sportscene / Nike',
    name: 'Nike Air Force 1 Triple White',
    category: 'Footwear',
    price: 1899,
    looksBoost: 7,
    happinessBoost: 8,
    fameBoost: 2,
    isStreetCulture: true,
    visual: { slot: 'shoes', style: 'af1', primaryColor: '#FFFFFF', secondaryColor: '#E2E8F0' },
  },
  {
    id: 'cl_street_jordan1',
    tier: 'normal',
    storeOrBrand: 'Archive / Jordan',
    name: 'Jordan 1 Retro High Chicago',
    category: 'Footwear',
    price: 2499,
    looksBoost: 9,
    happinessBoost: 10,
    fameBoost: 3,
    isStreetCulture: true,
    visual: { slot: 'shoes', style: 'jordan1', primaryColor: '#DC2626', secondaryColor: '#FFFFFF' },
  },
  {
    id: 'cl_street_samba',
    tier: 'normal',
    storeOrBrand: 'Archive / Adidas',
    name: 'Adidas Samba OG Classic',
    category: 'Footwear',
    price: 1799,
    looksBoost: 6,
    happinessBoost: 7,
    isStreetCulture: true,
    visual: { slot: 'shoes', style: 'samba', primaryColor: '#F8FAFC', secondaryColor: '#111827' },
  },
  {
    id: 'cl_street_nb',
    tier: 'normal',
    storeOrBrand: 'Sportscene / New Balance',
    name: 'New Balance 550 Street',
    category: 'Footwear',
    price: 1999,
    looksBoost: 7,
    happinessBoost: 7,
    isStreetCulture: true,
    visual: { slot: 'shoes', style: 'newbalance', primaryColor: '#E2E8F0', secondaryColor: '#16A34A' },
  },
  {
    id: 'cl_street_crocs',
    tier: 'normal',
    storeOrBrand: 'Exact / Crocs',
    name: 'Crocs Classic Clogs',
    category: 'Footwear',
    price: 799,
    looksBoost: 3,
    happinessBoost: 6,
    isStreetCulture: true,
    visual: { slot: 'shoes', style: 'crocs', primaryColor: '#06B6D4', secondaryColor: '#164E63' },
  },
  {
    id: 'cl_street_sandals',
    tier: 'normal',
    storeOrBrand: 'PEP / Bata',
    name: 'Everyday Street Sandals',
    category: 'Footwear',
    price: 149,
    looksBoost: 1,
    happinessBoost: 2,
    isStreetCulture: true,
    visual: { slot: 'shoes', style: 'sandals', primaryColor: '#92400E', secondaryColor: '#D97706' },
  },
  {
    id: 'cl_street_takkies',
    tier: 'normal',
    storeOrBrand: 'Mr Price',
    name: 'Clean Everyday Takkies',
    category: 'Footwear',
    price: 299,
    looksBoost: 3,
    happinessBoost: 3,
    isStreetCulture: true,
    visual: { slot: 'shoes', style: 'allstar', primaryColor: '#1E293B', secondaryColor: '#F8FAFC' },
  },
  // Requested Street Clothes & Accessories
  {
    id: 'cl_street_amapiano_pants',
    tier: 'normal',
    storeOrBrand: 'Archive / Redbat',
    name: 'Amapiano Wide-Leg Pants',
    category: 'Bottoms',
    price: 599,
    looksBoost: 6,
    happinessBoost: 7,
    isStreetCulture: true,
    visual: { slot: 'bottoms', style: 'amapiano_pants', primaryColor: '#1F2937', secondaryColor: '#FACC15' },
  },
  {
    id: 'cl_street_baggy_jeans',
    tier: 'normal',
    storeOrBrand: 'Markham / Relay',
    name: 'Baggy Jeans Street Wash',
    category: 'Bottoms',
    price: 699,
    looksBoost: 6,
    happinessBoost: 6,
    isStreetCulture: true,
    visual: { slot: 'bottoms', style: 'baggy_jeans', primaryColor: '#2563EB', secondaryColor: '#60A5FA' },
  },
  {
    id: 'cl_street_hoodie',
    tier: 'normal',
    storeOrBrand: 'Redbat / Sportscene',
    name: 'Streetwear Heavyweight Hoodie',
    category: 'Outerwear',
    price: 599,
    looksBoost: 5,
    happinessBoost: 6,
    isStreetCulture: true,
    visual: { slot: 'top', style: 'hoodie', primaryColor: '#DC2626', secondaryColor: '#991B1B' },
  },
  {
    id: 'cl_street_beanie',
    tier: 'normal',
    storeOrBrand: 'Mr Price',
    name: 'Ribbed Street Beanie',
    category: 'Accessories',
    price: 119,
    looksBoost: 3,
    happinessBoost: 3,
    isStreetCulture: true,
    visual: { slot: 'hat', style: 'beanie', primaryColor: '#B91C1C', secondaryColor: '#111827' },
  },
  {
    id: 'cl_street_cap',
    tier: 'normal',
    storeOrBrand: 'Sportscene / New Era',
    name: 'Flat-Peak Street Cap',
    category: 'Accessories',
    price: 299,
    looksBoost: 4,
    happinessBoost: 4,
    isStreetCulture: true,
    visual: { slot: 'hat', style: 'cap', primaryColor: '#111827', secondaryColor: '#FACC15' },
  },
  {
    id: 'cl_street_gold_chain',
    tier: 'normal',
    storeOrBrand: 'Sterns / Drip',
    name: 'Cuban Gold Chain',
    category: 'Accessories',
    price: 1499,
    looksBoost: 7,
    happinessBoost: 8,
    fameBoost: 2,
    isStreetCulture: true,
    visual: { slot: 'accessory', style: 'gold_chain', primaryColor: '#FACC15', secondaryColor: '#FEF08A' },
  },
  {
    id: 'cl_street_tracksuit',
    tier: 'normal',
    storeOrBrand: 'Totalsports / Adidas',
    name: 'Mzansi Drip Tracksuit',
    category: 'Outerwear',
    price: 1299,
    looksBoost: 6,
    happinessBoost: 7,
    isStreetCulture: true,
    visual: { slot: 'top', style: 'tracksuit', primaryColor: '#0F766E', secondaryColor: '#FACC15' },
  },
  {
    id: 'cl_street_school_uniform',
    tier: 'normal',
    storeOrBrand: 'Ackermans',
    name: 'Official School Uniform Set',
    category: 'Tops',
    price: 349,
    looksBoost: 3,
    happinessBoost: 3,
    isStreetCulture: true,
    visual: { slot: 'top', style: 'school_uniform', primaryColor: '#1E3A5F', secondaryColor: '#FFFFFF' },
  },
  {
    id: 'cl_street_watch',
    tier: 'normal',
    storeOrBrand: 'Markham',
    name: 'Steel Street Wrist Watch',
    category: 'Accessories',
    price: 699,
    looksBoost: 4,
    happinessBoost: 4,
    isStreetCulture: true,
    visual: { slot: 'accessory', style: 'watch', primaryColor: '#CBD5E1', secondaryColor: '#FACC15' },
  },
];

export const SA_CLOTHING_NORMAL: ClothingItemDef[] = [
  ...SA_STREET_CULTURE_ITEMS,
  ...buildClothes('normal', 'cl_norm', [
    ['Mr Price', 'Basic Cotton Crew Tee', 'Tops', 119, 1, 2],
    ['Mr Price', 'Relaxed Fleece Hoodie', 'Outerwear', 299, 2, 3],
    ['Mr Price', 'Skinny Stretch Denim Jeans', 'Bottoms', 279, 2, 2],
    ['Mr Price', 'Cargo Utility Joggers', 'Bottoms', 259, 2, 3],
    ['Mr Price', 'Canvas Low-Top Takkies', 'Footwear', 249, 2, 3],
    ['Mr Price', 'Bucket Hat Mzansi Edition', 'Accessories', 129, 3, 4],
    ['PEP Clothing', 'Essential Ribbed Vest', 'Tops', 79, 1, 1],
    ['PEP Clothing', 'School-Run Windbreaker', 'Outerwear', 249, 1, 2],
    ['PEP Clothing', 'Everyday Chino Shorts', 'Bottoms', 149, 1, 2],
    ['PEP Clothing', 'Comfort Tracksuit Set', 'Outerwear', 299, 2, 3],
    ['Ackermans', 'Classic Pique Golf Shirt', 'Tops', 169, 2, 2],
    ['Ackermans', 'Smart Casual Trousers', 'Bottoms', 289, 2, 2],
    ['Ackermans', 'Fleece Quarter-Zip Pullover', 'Outerwear', 269, 2, 3],
    ['Woolworths', 'Organic Cotton Oxford Shirt', 'Tops', 599, 4, 4],
    ['Woolworths', 'Slim Tailored Chinos', 'Bottoms', 699, 4, 4],
    ['Woolworths', 'Merino Wool Knit Crewneck', 'Outerwear', 899, 5, 5],
    ['Woolworths', 'Leather Loafers Classic', 'Footwear', 1199, 5, 5],
    ['Woolworths', 'Linen Summer Blazer', 'Outerwear', 1499, 6, 6],
    ['Foschini', 'Pleated Midi Dress', 'Tops', 749, 5, 5],
    ['Foschini', 'Structured Trench Coat', 'Outerwear', 1299, 6, 6],
    ['Foschini', 'Tailored Wide-Leg Pants', 'Bottoms', 649, 4, 4],
    ['Foschini', 'Gold-Tone Hoop & Cuff Set', 'Accessories', 299, 2, 3],
    ['Truworths', 'Daniel Hechter Formal Shirt', 'Tops', 699, 4, 4],
    ['Truworths', 'Tailored Executive Suit Jacket', 'Outerwear', 1999, 7, 7],
    ['Truworths', 'Uzzi Oversized Graphic Tee', 'Tops', 449, 3, 4],
    ['Truworths', 'Uzzi Tapered Denim', 'Bottoms', 799, 4, 4],
    ['Totalsports', 'Nike Dri-FIT Running Tee', 'Tops', 649, 3, 4],
    ['Totalsports', 'Adidas Classic Track Pants', 'Bottoms', 899, 4, 4],
    ['Totalsports', 'Puma Suede Everyday Sneakers', 'Footwear', 1499, 5, 6],
    ['Totalsports', 'Bafana Supporters Jersey', 'Tops', 1099, 4, 8],
    ['Totalsports', 'Springbok Replica Supporter Tee', 'Tops', 1199, 5, 9],
    ['Cotton On', 'Vintage Wash Boxy Tee', 'Tops', 299, 3, 3],
    ['Cotton On', 'Relaxed Corduroy Overshirt', 'Outerwear', 649, 4, 4],
    ['Cotton On', 'Straight 90s Blue Jeans', 'Bottoms', 699, 4, 4],
    ['Sportscene', 'Redbat Zip Puffer Jacket', 'Outerwear', 1199, 6, 6],
    ['Sportscene', 'Converse Chuck Taylor All Star', 'Footwear', 1299, 6, 6],
    ['Sportscene', 'Vans Old Skool Skate', 'Footwear', 1399, 6, 6],
    ['Superbalist', 'Weekday Minimalist Hoodie', 'Outerwear', 549, 4, 4],
    ['Superbalist', 'Polaroid UV Sunglasses', 'Accessories', 699, 4, 4],
    ['Jet', 'Checkered Flannel Long Sleeve', 'Tops', 219, 2, 2],
    ['Jet', 'Heavy Duty Leather Belt', 'Accessories', 159, 1, 2],
    ['Pick n Pay Clothing', 'Everyday Joggers Charcoal', 'Bottoms', 199, 2, 2],
    ['Pick n Pay Clothing', 'Summer Flip-Flops', 'Footwear', 89, 1, 2],
    ['Markham', 'Slim Chambray Button-Down', 'Tops', 599, 4, 4],
    ['Markham', 'Chelsea Leather Ankle Boots', 'Footwear', 1299, 5, 5],
    ['Markham', 'Relay Jeans Denim Jacket', 'Outerwear', 999, 5, 5],
    ['Edgars', 'Kelso Evening Blouse', 'Tops', 549, 4, 4],
    ['Edgars', 'Charter Club Wool Scarf', 'Accessories', 299, 2, 3],
    ['Exact', 'Streetwear Graphic Sweatshirt', 'Outerwear', 399, 3, 3],
    ['Exact', 'Smart Derby Formal Shoes', 'Footwear', 749, 4, 4],
  ]),
];

export const SA_CLOTHING_LUXURY: ClothingItemDef[] = buildClothes('luxury', 'cl_lux', [
  ['Gucci', 'GG Monogram Silk Bowling Shirt', 'Tops', 21500, 10, 12, 3],
  ['Gucci', 'Rhyton Leather Sneakers', 'Footwear', 19800, 10, 12, 3],
  ['Gucci', 'GG Marmont Reversible Belt', 'Accessories', 11200, 7, 8, 2],
  ['Gucci', 'Horsebit Velvet Evening Loafer', 'Footwear', 18500, 10, 11, 3],
  ['Gucci', 'GG Jacquard Track Jacket', 'Outerwear', 34500, 12, 14, 4],
  ['Louis Vuitton', 'Monogram Varsity Leather Blouson', 'Outerwear', 89000, 16, 18, 6],
  ['Louis Vuitton', 'LV Trainer Low-Top Blue', 'Footwear', 26500, 12, 13, 4],
  ['Louis Vuitton', 'Keepall Bandouliere 50 Weekender', 'Accessories', 48500, 14, 15, 5],
  ['Louis Vuitton', 'Damier Cashmere Crewneck', 'Tops', 28900, 11, 12, 4],
  ['Louis Vuitton', 'LV Millionaire 1.1 Sunglasses', 'Accessories', 17400, 9, 10, 3],
  ['Prada', 'Re-Nylon Technical Bomber', 'Outerwear', 42000, 13, 14, 4],
  ['Prada', 'Monolith Brushed Leather Boots', 'Footwear', 24500, 11, 12, 3],
  ['Prada', 'Saffiano Triangle Crossbody', 'Accessories', 39500, 12, 13, 4],
  ['Prada', 'Symbole Jacquard Cardigan', 'Tops', 31000, 11, 12, 3],
  ['Balenciaga', 'Triple S Chunky Sneakers', 'Footwear', 22800, 11, 12, 4],
  ['Balenciaga', 'Oversized Distressed Couture Hoodie', 'Outerwear', 24500, 10, 11, 4],
  ['Balenciaga', 'Hourglass Metallic Mini Bag', 'Accessories', 52000, 14, 15, 5],
  ['Balenciaga', 'Baggy Tailored Wool Cargo Trousers', 'Bottoms', 27900, 11, 12, 3],
  ['Dior', 'Oblique Jacquard Silk Overshirt', 'Tops', 33000, 12, 13, 4],
  ['Dior', 'B30 Technical Mesh Sneakers', 'Footwear', 23900, 11, 12, 3],
  ['Dior', 'Lady Dior Cannage Calfskin Bag', 'Accessories', 118000, 18, 20, 7],
  ['Dior', 'Tailored Virgin Wool Bar Suit', 'Outerwear', 74000, 16, 17, 6],
  ['Versace', 'Barocco Silk Dress Shirt', 'Tops', 19500, 10, 11, 3],
  ['Versace', 'Medusa Biggie Gold Shades', 'Accessories', 7800, 7, 8, 2],
  ['Versace', 'Trigreca Gold-Trim Sneakers', 'Footwear', 18900, 10, 11, 3],
  ['Rolex', 'Submariner Date Oystersteel', 'Accessories', 235000, 20, 22, 9],
  ['Rolex', 'Day-Date 40 Everose Gold (President)', 'Accessories', 820000, 25, 28, 14],
  ['Cartier', 'Santos Medium Two-Tone Watch', 'Accessories', 165000, 18, 20, 8],
  ['Cartier', 'Love 18k Yellow Gold Bracelet', 'Accessories', 142000, 16, 18, 7],
  ['MaXhosa Africa', 'Isidima Merino Knit Cardigan', 'Outerwear', 16500, 13, 16, 5],
  ['MaXhosa Africa', 'Heritage Geometric Silk Gown', 'Tops', 22400, 14, 17, 5],
  ['MaXhosa Africa', 'Knitwear Tailored Blazer', 'Outerwear', 26800, 15, 18, 6],
  ['Thebe Magugu', 'Sculptural Heritage Trench', 'Outerwear', 29500, 14, 16, 5],
  ['Rich Mnisi', 'Runway Tailored Silk Trousers', 'Bottoms', 14800, 11, 13, 4],
  ['Burberry', 'Heritage Gabardine Kensington Trench', 'Outerwear', 49500, 14, 15, 5],
  ['Burberry', 'Vintage Check Cashmere Scarf', 'Accessories', 11900, 8, 9, 2],
  ['Tom Ford', 'OConnor Peak-Lapel Tuxedo', 'Outerwear', 92000, 18, 20, 7],
  ['Tom Ford', 'Italian Calfskin Chelsea Boots', 'Footwear', 28400, 12, 13, 4],
  ['Christian Louboutin', 'So Kate 120 Patent Pumps', 'Footwear', 18600, 12, 13, 4],
  ['Christian Louboutin', 'Louis Junior Spikes Sneakers', 'Footwear', 21200, 11, 12, 4],
  ['Hermès', 'Birkin 30 Togo Leather', 'Accessories', 340000, 22, 25, 12],
  ['Hermès', 'H-Buckle Constance Box Leather Belt', 'Accessories', 21900, 10, 11, 3],
  ['Bottega Veneta', 'Intrecciato Woven Leather Tote', 'Accessories', 64000, 15, 16, 5],
  ['YSL Saint Laurent', 'Cassandre Velvet Moto Jacket', 'Outerwear', 58500, 15, 16, 5],
  ['Off-White', 'Out Of Office Calfskin Sneakers', 'Footwear', 13500, 9, 10, 3],
  ['Moncler', 'Maya Glossy Down Puffer', 'Outerwear', 36000, 13, 14, 4],
  ['Patek Philippe', 'Nautilus 5711 Stainless', 'Accessories', 1450000, 28, 32, 18],
  ['Richard Mille', 'RM 11-03 Automatic Flyback', 'Accessories', 4200000, 32, 35, 22],
  ['Tiffany & Co.', '1.5ct Solitaire Platinum Ring', 'Accessories', 295000, 20, 24, 9],
  ['Zegna', 'Oasi Cashmere Unstructured Suit', 'Outerwear', 84000, 16, 17, 6],
]);

export const SA_GROCERY_STORES: GroceryStoreDef[] = [
  {
    id: 'shoprite',
    name: 'Shoprite',
    tagline: 'Lowest prices in Mzansi · Staple maize, rice & combo deals',
    tierLabel: 'Budget Essentials',
    emoji: '🛒',
    items: [
      { id: 'sr_maize', name: 'White Star Super Maize Meal (10kg)', unit: '10kg bag', price: 119, healthBoost: 3, happinessBoost: 2, pantryUnits: 8 },
      { id: 'sr_rice', name: 'Tastic Long Grain Rice (2kg)', unit: '2kg pack', price: 42, healthBoost: 2, happinessBoost: 2, pantryUnits: 4 },
      { id: 'sr_combo', name: 'Ritebrand Monthly Pantry Combo', unit: 'Oil + Flour + Sugar + Beans', price: 299, healthBoost: 5, happinessBoost: 4, pantryUnits: 14 },
      { id: 'sr_chicken', name: 'Frozen Braai Pack Chicken (2kg)', unit: '2kg pack', price: 89, healthBoost: 3, happinessBoost: 3, pantryUnits: 5 },
      { id: 'sr_kota_bundle', name: 'Polony, Atchar & Loaves Bundle', unit: 'Family pack', price: 95, healthBoost: 1, happinessBoost: 5, pantryUnits: 4 },
    ],
  },
  {
    id: 'checkers',
    name: 'Checkers (Sixty60)',
    tagline: 'Forage & Feast steaks, cheeses & 60-minute doorstep delivery',
    tierLabel: 'Mid-to-Upper',
    emoji: '🛵',
    items: [
      { id: 'ck_wors', name: 'Championship Boerewors (1kg)', unit: '1kg coil', price: 129, healthBoost: 3, happinessBoost: 6, pantryUnits: 4 },
      { id: 'ck_rump', name: 'Forage & Feast Aged Rump Steak (600g)', unit: '2 steaks', price: 169, healthBoost: 4, happinessBoost: 7, pantryUnits: 3 },
      { id: 'ck_veggies', name: 'Fresh Seasonal Veg & Fruit Crate', unit: '5kg crate', price: 145, healthBoost: 7, happinessBoost: 4, pantryUnits: 6 },
      { id: 'ck_coffee', name: 'House of Coffees Dark Roast Beans', unit: '500g bag', price: 115, healthBoost: 1, happinessBoost: 5, pantryUnits: 3 },
      { id: 'ck_feast', name: 'Checkers Sixty60 Weekly Family Trolley', unit: 'Full week groceries', price: 950, healthBoost: 8, happinessBoost: 9, pantryUnits: 18 },
    ],
  },
  {
    id: 'pnp',
    name: 'Pick n Pay',
    tagline: 'Smart Shopper family groceries, fresh bakery & weekday dinners',
    tierLabel: 'Family Everyday',
    emoji: '🛍️',
    items: [
      { id: 'pnp_bakery', name: 'Fresh Sourdough + Croissants Box', unit: 'Bakery pack', price: 78, healthBoost: 2, happinessBoost: 5, pantryUnits: 3 },
      { id: 'pnp_milk', name: 'Full Cream Milk 6-Pack + Eggs (30)', unit: 'Dairy bundle', price: 185, healthBoost: 5, happinessBoost: 4, pantryUnits: 7 },
      { id: 'pnp_biltong', name: 'PnP Butchery Sliced Beef Biltong (250g)', unit: '250g pack', price: 110, healthBoost: 3, happinessBoost: 6, pantryUnits: 2 },
      { id: 'pnp_smart_shop', name: 'Smart Shopper Balanced Trolley', unit: '10-day groceries', price: 780, healthBoost: 7, happinessBoost: 7, pantryUnits: 15 },
    ],
  },
  {
    id: 'woolies',
    name: 'Woolworths Food',
    tagline: 'Organic avocados, rotisserie chicken & chuckles indulgence',
    tierLabel: 'Premium Fresh',
    emoji: '🥑',
    items: [
      { id: 'ww_roast', name: 'Free-Range Rotisserie Chicken + Salad', unit: 'Hot meal kit', price: 175, healthBoost: 6, happinessBoost: 7, pantryUnits: 3 },
      { id: 'ww_chuckles', name: 'Woolies Chuckles Malt Puffs + Juice', unit: 'Treat duo', price: 98, healthBoost: 0, happinessBoost: 8, pantryUnits: 2 },
      { id: 'ww_salmon', name: 'Norwegian Salmon + Organic Greens', unit: 'Chef box', price: 320, healthBoost: 10, happinessBoost: 7, pantryUnits: 3 },
      { id: 'ww_hamper', name: 'Woolworths Organic Weekly Hamper', unit: 'Full fresh box', price: 1450, healthBoost: 12, happinessBoost: 11, pantryUnits: 16 },
    ],
  },
  {
    id: 'boxer',
    name: 'Boxer Superstore',
    tagline: 'Bulky cash-and-carry packs for big families & stokvels',
    tierLabel: 'Wholesale Bulk',
    emoji: '📦',
    items: [
      { id: 'bx_rice_10', name: 'Bulk Parboiled Rice (10kg)', unit: '10kg sack', price: 149, healthBoost: 3, happinessBoost: 3, pantryUnits: 10 },
      { id: 'bx_oil_5l', name: 'Pure Sunflower Cooking Oil (5L)', unit: '5L bottle', price: 165, healthBoost: 1, happinessBoost: 2, pantryUnits: 6 },
      { id: 'bx_stokvel', name: 'Stokvel Bulk Pantry Mega Load', unit: '30 days basics', price: 1250, healthBoost: 6, happinessBoost: 8, pantryUnits: 32 },
    ],
  },
  {
    id: 'spar',
    name: 'SPAR / Tops',
    tagline: 'My SPAR convenience braai meats, fresh rolls & corner quick-runs',
    tierLabel: 'Neighbourhood Fresh',
    emoji: '🌲',
    items: [
      { id: 'sp_rolls', name: 'Fresh Portuguese Rolls + Chakalaka', unit: '6 rolls + tub', price: 54, healthBoost: 2, happinessBoost: 4, pantryUnits: 3 },
      { id: 'sp_lamb', name: 'SPAR Karoo Lamb Chops (800g)', unit: '800g tray', price: 195, healthBoost: 5, happinessBoost: 8, pantryUnits: 3 },
      { id: 'sp_weekend', name: 'Weekend Braai & Breakfast Basket', unit: 'Family weekend', price: 490, healthBoost: 6, happinessBoost: 8, pantryUnits: 9 },
    ],
  },
];

export const SA_GARAGES_META: CarGarageDef[] = [
  { id: 'soweto_auto', name: 'Soweto Auto - Starter & Legends', subtitle: 'Classic SA hatchbacks, e30s & affordable rides' },
  { id: 'durban_dealers', name: 'Durban Car Dealers - Modern & Taxis', subtitle: 'Polos, crossovers, GTI hot hatches & taxis' },
  { id: 'pretoria_bakkie', name: 'Pretoria Bakkie Centre', subtitle: 'Tough South African workhorse & 4x4 bakkies' },
  { id: 'sandton_luxury', name: 'Sandton Luxury Motors', subtitle: 'AMGs, M-Cars, Porsches & ultra-luxury whips' },
];

export function getAllClothingItems(): ClothingItemDef[] {
  return [...SA_CLOTHING_NORMAL, ...SA_CLOTHING_LUXURY];
}

export function findClothingById(id?: string | null): ClothingItemDef | undefined {
  if (!id) return undefined;
  return SA_CLOTHING_NORMAL.find((c) => c.id === id) ?? SA_CLOTHING_LUXURY.find((c) => c.id === id);
}

export function getClothingVisualSpec(item: ClothingItemDef): ClothingVisualSpec {
  if (item.visual) return item.visual;
  const n = item.name.toLowerCase();

  // Footwear mapping
  if (item.category === 'Footwear') {
    if (n.includes('air force') || n.includes('af1') || n.includes('triple s')) {
      return { slot: 'shoes', style: 'af1', primaryColor: '#FFFFFF', secondaryColor: '#CBD5E1' };
    }
    if (n.includes('jordan')) {
      return { slot: 'shoes', style: 'jordan1', primaryColor: '#DC2626', secondaryColor: '#FFFFFF' };
    }
    if (n.includes('samba')) {
      return { slot: 'shoes', style: 'samba', primaryColor: '#F8FAFC', secondaryColor: '#111827' };
    }
    if (n.includes('puma')) {
      return { slot: 'shoes', style: 'puma', primaryColor: '#111827', secondaryColor: '#F8FAFC' };
    }
    if (n.includes('all star') || n.includes('converse') || n.includes('takkies')) {
      return { slot: 'shoes', style: 'allstar', primaryColor: '#1E293B', secondaryColor: '#FFFFFF' };
    }
    if (n.includes('new balance')) {
      return { slot: 'shoes', style: 'newbalance', primaryColor: '#E2E8F0', secondaryColor: '#16A34A' };
    }
    if (n.includes('vans')) {
      return { slot: 'shoes', style: 'vans', primaryColor: '#111827', secondaryColor: '#FFFFFF' };
    }
    if (n.includes('crocs')) {
      return { slot: 'shoes', style: 'crocs', primaryColor: '#06B6D4', secondaryColor: '#0E7490' };
    }
    if (n.includes('flip-flop') || n.includes('sandal') || n.includes('pumps')) {
      return { slot: 'shoes', style: 'sandals', primaryColor: '#B45309', secondaryColor: '#FDE68A' };
    }
    if (n.includes('boot')) {
      return { slot: 'shoes', style: 'boot', primaryColor: '#451A03', secondaryColor: '#1E293B' };
    }
    if (n.includes('loafer') || n.includes('derby')) {
      return { slot: 'shoes', style: 'loafer', primaryColor: '#292524', secondaryColor: '#78350F' };
    }
    return {
      slot: 'shoes',
      style: item.tier === 'luxury' ? 'af1' : 'puma',
      primaryColor: item.tier === 'luxury' ? '#F8FAFC' : '#334155',
      secondaryColor: '#FACC15',
    };
  }

  // Accessories & Hats & Glasses
  if (item.category === 'Accessories') {
    if (n.includes('bucket hat')) {
      return { slot: 'hat', style: 'bucket_hat', primaryColor: '#16A34A', secondaryColor: '#FACC15' };
    }
    if (n.includes('beanie')) {
      return { slot: 'hat', style: 'beanie', primaryColor: '#B91C1C', secondaryColor: '#111827' };
    }
    if (n.includes('cap')) {
      return { slot: 'hat', style: 'cap', primaryColor: '#111827', secondaryColor: '#FACC15' };
    }
    if (n.includes('sunglass') || n.includes('shades')) {
      return { slot: 'glasses', style: 'glasses', primaryColor: '#0F172A', secondaryColor: '#FACC15' };
    }
    if (n.includes('chain') || n.includes('bracelet') || n.includes('hoop') || n.includes('ring')) {
      return { slot: 'accessory', style: 'gold_chain', primaryColor: '#FACC15', secondaryColor: '#FEF08A' };
    }
    if (n.includes('rolex') || n.includes('cartier') || n.includes('patek') || n.includes('richard mille') || n.includes('watch')) {
      return { slot: 'accessory', style: 'watch', primaryColor: '#FACC15', secondaryColor: '#CBD5E1' };
    }
    return { slot: 'accessory', style: 'gold_chain', primaryColor: '#FACC15', secondaryColor: '#E2E8F0' };
  }

  // Bottoms
  if (item.category === 'Bottoms') {
    if (n.includes('amapiano')) {
      return { slot: 'bottoms', style: 'amapiano_pants', primaryColor: '#1E293B', secondaryColor: '#FACC15' };
    }
    if (n.includes('baggy') || n.includes('wide-leg')) {
      return { slot: 'bottoms', style: 'baggy_jeans', primaryColor: '#1D4ED8', secondaryColor: '#93C5FD' };
    }
    if (n.includes('shorts')) {
      return { slot: 'bottoms', style: 'shorts', primaryColor: '#B45309', secondaryColor: '#78350F' };
    }
    if (n.includes('jogger') || n.includes('track') || n.includes('cargo')) {
      return { slot: 'bottoms', style: 'joggers', primaryColor: '#1F2937', secondaryColor: '#F8FAFC' };
    }
    if (n.includes('chino') || n.includes('trouser')) {
      return { slot: 'bottoms', style: 'chinos', primaryColor: '#78350F', secondaryColor: '#451A03' };
    }
    return { slot: 'bottoms', style: 'jeans', primaryColor: '#1E3A8A', secondaryColor: '#3B82F6' };
  }

  // Tops & Outerwear
  if (n.includes('school')) {
    return { slot: 'top', style: 'school_uniform', primaryColor: '#1E3A5F', secondaryColor: '#FFFFFF' };
  }
  if (n.includes('puffer')) {
    return { slot: 'top', style: 'puffer', primaryColor: item.tier === 'luxury' ? '#0F172A' : '#DC2626', secondaryColor: '#991B1B' };
  }
  if (n.includes('hoodie') || n.includes('sweatshirt')) {
    return { slot: 'top', style: 'hoodie', primaryColor: item.tier === 'luxury' ? '#1E293B' : '#4F46E5', secondaryColor: '#FFFFFF' };
  }
  if (n.includes('tracksuit') || n.includes('track jacket')) {
    return { slot: 'top', style: 'tracksuit', primaryColor: '#047857', secondaryColor: '#FACC15' };
  }
  if (n.includes('suit') || n.includes('blazer') || n.includes('tuxedo') || n.includes('trench')) {
    return { slot: 'top', style: 'suit', primaryColor: '#0F172A', secondaryColor: '#FACC15' };
  }
  if (n.includes('bafana')) {
    return { slot: 'top', style: 'jersey', primaryColor: '#FACC15', secondaryColor: '#16A34A' };
  }
  if (n.includes('springbok')) {
    return { slot: 'top', style: 'jersey', primaryColor: '#14532D', secondaryColor: '#FACC15' };
  }
  if (n.includes('maxhosa') || n.includes('heritage')) {
    return { slot: 'top', style: 'jersey', primaryColor: '#B91C1C', secondaryColor: '#FACC15' };
  }
  if (n.includes('dress') || n.includes('blouse')) {
    return { slot: 'top', style: 'tee', primaryColor: '#BE185D', secondaryColor: '#FBCFE8' };
  }
  return {
    slot: 'top',
    style: 'tee',
    primaryColor: item.tier === 'luxury' ? '#7C3AED' : '#2563EB',
    secondaryColor: '#FFFFFF',
  };
}

