import type { WorldState } from '../world/types';
import type { SimState } from './mylife';
import { formatRand } from './mylife';

export type MarketCategoryId =
  | 'Property'
  | 'Stocks'
  | 'Options'
  | 'Towns'
  | 'Crypto'
  | 'Forex';

export const MARKET_CATEGORIES: MarketCategoryId[] = [
  'Property',
  'Stocks',
  'Options',
  'Towns',
  'Crypto',
  'Forex',
];

export interface MarketInstrumentDef {
  id: string;
  symbol: string;
  name: string;
  category: MarketCategoryId;
  subLabel: string;
  basePrice: number;
  volatility: number; // fraction per 5s tick, e.g. 0.008 - 0.055
  dividendYieldPct?: number;
}

export interface MarketRuntimeState {
  prices: Record<string, number>;
  prevPrices: Record<string, number>;
  history: Record<string, number[]>;
  tickCount: number;
  lastUpdatedAt: number;
}

export interface MarketHolding {
  instrumentId: string;
  units: number;
  avgCost: number;
}

function buildItems(
  category: MarketCategoryId,
  prefix: string,
  volatility: number,
  defs: [string, string, string, number][]
): MarketInstrumentDef[] {
  return defs.map(([symbol, name, subLabel, basePrice], idx) => ({
    id: `${prefix}_${idx + 1}_${symbol.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
    symbol,
    name,
    category,
    subLabel,
    basePrice,
    volatility,
  }));
}

// 1. PROPERTY (40)
const PROPERTY_40 = buildItems('Property', 'prop', 0.009, [
  ['SDN-APT', 'Sandton Central Studio ETF', 'Gauteng · Commercial', 1450],
  ['CPT-WAT', 'V&A Waterfront Marina Unit', 'Western Cape · Luxury', 3850],
  ['UMH-RES', 'Umhlanga Ridge Apartments', 'KwaZulu-Natal · Coastal', 2100],
  ['PTA-STU', 'Hatfield Student Res Share', 'Gauteng · Student Housing', 980],
  ['SOW-RET', 'Soweto Maponya Retail REIT', 'Gauteng · Retail', 1120],
  ['STEL-WIN', 'Stellenbosch Wine Estate Bond', 'Western Cape · Hospitality', 2950],
  ['MID-LOG', 'Midrand N1 Logistics Park', 'Gauteng · Industrial', 1750],
  ['CEN-TH', 'Centurion Golf Estate Share', 'Gauteng · Residential', 1840],
  ['CB-VIL', 'Camps Bay Cliff Villa Share', 'Western Cape · Ultra-Lux', 5600],
  ['DUR-PORT', 'Durban Harbour Warehouse REIT', 'KwaZulu-Natal · Freight', 1320],
  ['BLOEM-MED', 'Bloemfontein Medical Suites', 'Free State · Healthcare', 940],
  ['PLK-SOL', 'Polokwane Mall Expansion', 'Limpopo · Retail', 890],
  ['NEL-TRD', 'Mbombela Kruger Lodge Share', 'Mpumalanga · Safari', 1620],
  ['GQE-IND', 'Coega Auto Factory Park', 'Eastern Cape · Industrial', 1180],
  ['RUS-RES', 'Rustenburg Executive Flats', 'North West · Mining Hub', 840],
  ['KIM-COM', 'Kimberley Solar Plaza REIT', 'Northern Cape · Energy', 760],
  ['ROS-OFF', 'Rosebank Gautrain Tower', 'Gauteng · A-Grade Office', 2680],
  ['SEA-PRO', 'Sea Point Promenade Flats', 'Western Cape · Short-Stay', 3100],
  ['OBS-COL', 'Observatory Co-Living Hub', 'Western Cape · Student', 1390],
  ['FOUR-EST', 'Fourways Steyn City Villa', 'Gauteng · Estate', 3450],
  ['BAL-COAST', 'Ballito Simbithi Echo Share', 'KwaZulu-Natal · Estate', 2400],
  ['KNYS-LAG', 'Knysna Waterfront Quays', 'Western Cape · Tourism', 1950],
  ['GEORGE-G', 'George Fancourt Fairway Lot', 'Western Cape · Leisure', 2280],
  ['POTCH-UNI', 'Potchefstroom Bult Student Res', 'North West · Student', 910],
  ['BRAM-ART', 'Braamfontein Creative Lofts', 'Gauteng · Urban Tech', 1190],
  ['MEN-MAIN', 'Menlyn Maine Green Towers', 'Gauteng · Mixed-Use', 2520],
  ['CLARE-CAB', 'Clarens Mountain Cottages', 'Free State · Tourism', 1420],
  ['TZAN-AG', 'Tzaneen Packhouse Complex', 'Limpopo · Agri-Logistics', 860],
  ['EL-COAST', 'East London Nahoon Units', 'Eastern Cape · Coastal', 1050],
  ['MTH-MALL', 'Mthatha BT Ngebs Mall REIT', 'Eastern Cape · Retail', 790],
  ['SEC-RES', 'Secunda Sasol Staff Quarters', 'Mpumalanga · Industrial', 970],
  ['JHB-DATA', 'Samrand Hyperscale Data Center', 'Gauteng · Cloud REIT', 4200],
  ['CPT-TECH', 'Century City Tech Campus', 'Western Cape · Office', 2740],
  ['PMB-OFF', 'Pietermaritzburg Civic Square', 'KwaZulu-Natal · Office', 880],
  ['UPN-SOL', 'Upington Solar Tech Village', 'Northern Cape · Green', 820],
  ['HERM-SEA', 'Hermanus Whale-Coast Suites', 'Western Cape · Holiday', 2180],
  ['HOED-SAF', 'Hoedspruit Wildlife Reserve', 'Limpopo · Eco-Estate', 2650],
  ['KHA-HUB', 'Khayelitsha Micro-Retail Hub', 'Western Cape · Retail', 640],
  ['MAM-COM', 'Mamelodi Commuter Plaza', 'Gauteng · Township Retail', 720],
  ['PAARL-VAL', 'Paarl Val de Vie Polo Estate', 'Western Cape · Estate', 3920],
]);

// 2. STOCKS (40 JSE Stocks)
const STOCKS_40 = buildItems('Stocks', 'stk', 0.018, [
  ['NPN', 'Naspers Ltd', 'JSE · Tech & Internet', 3850],
  ['PRX', 'Prosus N.V.', 'JSE · Global Tech', 690],
  ['CPI', 'Capitec Bank Holdings', 'JSE · Retail Banking', 2980],
  ['FSR', 'FirstRand (FNB / RMB)', 'JSE · Financial Services', 78],
  ['SBK', 'Standard Bank Group', 'JSE · Banking', 238],
  ['ABG', 'Absa Group Ltd', 'JSE · Banking', 176],
  ['NED', 'Nedbank Group', 'JSE · Banking', 284],
  ['DSY', 'Discovery Ltd', 'JSE · Insurance & Bank', 182],
  ['SLM', 'Sanlam Ltd', 'JSE · Wealth & Insurance', 86],
  ['SOL', 'Sasol Energy & Chem', 'JSE · Energy', 135],
  ['MTN', 'MTN Group Telecoms', 'JSE · Telecom', 96],
  ['VOD', 'Vodacom Group', 'JSE · Telecom', 108],
  ['SHP', 'Shoprite Holdings', 'JSE · Retail Supermarkets', 295],
  ['CLS', 'Clicks Group', 'JSE · Pharmacy Retail', 372],
  ['WHL', 'Woolworths Holdings', 'JSE · Premium Retail', 64],
  ['SPP', 'SPAR Group', 'JSE · Grocery Distribution', 134],
  ['PIK', 'Pick n Pay Stores', 'JSE · Retail', 29],
  ['MRP', 'Mr Price Group', 'JSE · Apparel Retail', 264],
  ['TFG', 'The Foschini Group', 'JSE · Fashion', 152],
  ['TRU', 'Truworths International', 'JSE · Fashion', 104],
  ['PPH', 'Pepkor Holdings', 'JSE · Value Retail', 24],
  ['BVT', 'Bidvest Group', 'JSE · Services & Freight', 278],
  ['BID', 'Bidcorp Foodservice', 'JSE · Global Food', 445],
  ['REM', 'Remgro Investment Co', 'JSE · Conglomerate', 148],
  ['AGL', 'Anglo American plc', 'JSE · Diversified Mining', 540],
  ['GFI', 'Gold Fields Ltd', 'JSE · Gold Mining', 292],
  ['HAR', 'Harmony Gold Mining', 'JSE · Gold Mining', 186],
  ['SSW', 'Sibanye Stillwater', 'JSE · PGM & Gold', 22],
  ['IMP', 'Impala Platinum', 'JSE · Platinum', 112],
  ['KIO', 'Kumba Iron Ore', 'JSE · Iron Ore', 355],
  ['EXX', 'Exxaro Resources', 'JSE · Energy & Renewables', 168],
  ['TGA', 'Thungela Resources', 'JSE · Export Coal', 138],
  ['APN', 'Aspen Pharmacare', 'JSE · Pharmaceuticals', 194],
  ['NTC', 'Netcare Ltd', 'JSE · Private Hospitals', 15],
  ['LHC', 'Life Healthcare', 'JSE · Healthcare', 18],
  ['TBS', 'Tiger Brands', 'JSE · Food FMCG', 252],
  ['AVI', 'AVI Brands', 'JSE · Consumer Goods', 109],
  ['MCG', 'MultiChoice Group', 'JSE · Media & DStv', 112],
  ['TKG', 'Telkom SA SOC', 'JSE · Fibre & Mobile', 32],
  ['KRO', 'Karooooo (Cartrack)', 'JSE · Mobility SaaS', 760],
]);

// 3. OPTIONS (40 Derivatives Contracts)
const OPTIONS_40 = buildItems('Options', 'opt', 0.048, [
  ['TOP40-C85', 'JSE Top40 Call 85,000', 'Index Call · High Beta', 420],
  ['TOP40-P80', 'JSE Top40 Put 80,000', 'Index Hedge Put', 310],
  ['NPN-C4200', 'Naspers Call 4200C', 'Tech Leverage Call', 290],
  ['NPN-P3500', 'Naspers Put 3500P', 'Tech Downside Put', 245],
  ['CPI-C3200', 'Capitec Call 3200C', 'Banking Momentum Call', 210],
  ['CPI-P2700', 'Capitec Put 2700P', 'Banking Hedge Put', 180],
  ['SOL-C160', 'Sasol Breakout Call 160C', 'Energy Volatility Call', 95],
  ['SOL-P110', 'Sasol Protection Put 110P', 'Energy Downside Put', 88],
  ['GFI-C330', 'Gold Fields Bull Call 330C', 'Precious Metals Call', 165],
  ['GFI-P250', 'Gold Fields Put 250P', 'Gold Retrace Put', 135],
  ['ZAR-C19', 'USD/ZAR Call R19.00', 'Rand Hedge Call', 195],
  ['ZAR-P17', 'USD/ZAR Put R17.00', 'Rand Strength Put', 175],
  ['MTN-C115', 'MTN Recovery Call 115C', 'Telecom Call', 72],
  ['SHP-C330', 'Shoprite Retail Call 330C', 'Retail Bull Call', 150],
  ['FSR-C88', 'FirstRand Call 88C', 'Bank Earnings Call', 64],
  ['SBK-C265', 'Standard Bank Call 265C', 'Dividend Capture Call', 120],
  ['AGL-C600', 'Anglo Mining Call 600C', 'Commodity Cycle Call', 260],
  ['AGL-P480', 'Anglo Mining Put 480P', 'Commodity Bear Put', 225],
  ['IMP-C135', 'Impala Platinum Call 135C', 'PGM Rebound Call', 110],
  ['BTC-C110K', 'Bitcoin CME Call $110k', 'Crypto Derivative Call', 580],
  ['BTC-P85K', 'Bitcoin Hedge Put $85k', 'Crypto Volatility Put', 440],
  ['ETH-C4K', 'Ethereum 4000C Option', 'Smart-Contract Call', 310],
  ['SOL-OPT', 'Solana High-Gamma Call', 'Altcoin Call', 240],
  ['STX40-STR', 'Satrix 40 Straddle Vol', 'Volatility Spread', 360],
  ['STXFIN-C', 'Satrix FINI-15 Call', 'Financial Sector Call', 140],
  ['STXRES-C', 'Satrix RESI-10 Call', 'Resources Sector Call', 215],
  ['STXIND-C', 'Satrix INDI-25 Call', 'Industrial Index Call', 235],
  ['WHL-C75', 'Woolies Call 75C', 'Consumer Call', 58],
  ['MRP-C300', 'Mr Price Call 300C', 'Apparel Call', 142],
  ['DSY-C210', 'Discovery Call 210C', 'Fintech Insurer Call', 128],
  ['VOD-C125', 'Vodacom Call 125C', 'Yield Call', 68],
  ['APN-C230', 'Aspen Pharma Call 230C', 'Healthcare Call', 132],
  ['BVT-C310', 'Bidvest Call 310C', 'Freight & Infra Call', 155],
  ['KIO-C400', 'Kumba Iron Call 400C', 'China Steel Call', 205],
  ['GOLD-STR', 'Krugerrand Vol Straddle', 'Safe Haven Spread', 390],
  ['ELEC-FUT', 'IPP Solar Grid Futures', 'Grid Transition Call', 275],
  ['AGRI-C', 'SAFEX White Maize Call', 'Food Commodity Call', 160],
  ['WHEAT-P', 'SAFEX Wheat Hedge Put', 'Agri Put', 145],
  ['SOIL-C', 'Agri-Export Basket Call', 'Citrus & Wine Call', 170],
  ['FIN-VOL', 'SARB Rate Decision Straddle', 'Monetary Policy Spread', 325],
]);

// 4. TOWNS & MUNICIPAL GROWTH INDICES (40)
const TOWNS_40 = buildItems('Towns', 'twn', 0.011, [
  ['JHB-SDN', 'Sandton Financial Core', 'Gauteng · Metro CBD', 2450],
  ['JHB-SOW', 'Soweto Heritage & Retail', 'Gauteng · Township Metro', 920],
  ['PTA-EST', 'Pretoria East Growth Index', 'Gauteng · Suburbia', 1680],
  ['PTA-CEN', 'Centurion Tech Corridor', 'Gauteng · Metro', 1540],
  ['JHB-MID', 'Midrand Waterfall City', 'Gauteng · High Growth', 1920],
  ['JHB-ROS', 'Rosebank Urban Precinct', 'Gauteng · Transit Hub', 1850],
  ['JHB-4WY', 'Fourways Commercial', 'Gauteng · Northern Metro', 1460],
  ['CPT-CBD', 'Cape Town City Bowl', 'Western Cape · Core', 2780],
  ['CPT-SEA', 'Sea Point Atlantic Bond', 'Western Cape · Seaboard', 2520],
  ['WC-STEL', 'Stellenbosch Knowledge Town', 'Western Cape · Winelands', 2140],
  ['WC-PRL', 'Paarl Valley Development', 'Western Cape · Winelands', 1380],
  ['WC-GRG', 'George Garden Route Fund', 'Western Cape · Coastal', 1590],
  ['WC-KNY', 'Knysna Tourism Rebuild', 'Western Cape · Coastal', 1320],
  ['CPT-KHA', 'Khayelitsha Civic Bond', 'Western Cape · Metro', 740],
  ['KZN-UMH', 'Umhlanga Ridgeside Growth', 'KwaZulu-Natal · Coastal', 2080],
  ['KZN-BAL', 'Ballito Dolphin Coast', 'KwaZulu-Natal · Resort', 1820],
  ['KZN-DBN', 'Durban Point Maritime', 'KwaZulu-Natal · Port', 1290],
  ['KZN-PMB', 'Pietermaritzburg Midlands', 'KwaZulu-Natal · Capital', 980],
  ['EC-GQE', 'Gqeberha Bay Auto Zone', 'Eastern Cape · Port', 1120],
  ['EC-EL', 'East London IDZ Index', 'Eastern Cape · Coast', 960],
  ['EC-MAK', 'Makhanda University Town', 'Eastern Cape · Civic', 780],
  ['EC-JBY', 'Jeffreys Bay Surf Estate', 'Eastern Cape · Coastal', 1440],
  ['FS-BLM', 'Bloemfontein Judicial Hub', 'Free State · Capital', 1080],
  ['FS-CLR', 'Clarens Foothills Town', 'Free State · Tourism', 1360],
  ['FS-WEL', 'Welkom Goldfields Solar', 'Free State · Transition', 720],
  ['LP-PLK', 'Polokwane Logistics Hub', 'Limpopo · Capital', 1190],
  ['LP-TZN', 'Tzaneen Tropical Fruit', 'Limpopo · Agriculture', 1020],
  ['LP-THO', 'Thohoyandou Civic Market', 'Limpopo · Regional', 840],
  ['MP-MBM', 'Mbombela Lowveld Hub', 'Mpumalanga · Capital', 1260],
  ['MP-WRV', 'White River Estates', 'Mpumalanga · Escarpment', 1410],
  ['LP-HDS', 'Hoedspruit Eco Safari Hub', 'Limpopo · Conservation', 1760],
  ['MP-SEC', 'Secunda Petrochem Town', 'Mpumalanga · Energy', 1150],
  ['NW-RST', 'Rustenburg Platinum Belt', 'North West · Mining', 1090],
  ['NW-HRT', 'Hartbeespoort Dam Estates', 'North West · Leisure', 1580],
  ['NW-POT', 'Potchefstroom Varsity Town', 'North West · Education', 1240],
  ['NW-MAH', 'Mahikeng Civic Corridor', 'North West · Capital', 830],
  ['NC-KIM', 'Kimberley Diamond & Solar', 'Northern Cape · Capital', 950],
  ['NC-UPN', 'Upington Green Hydrogen', 'Northern Cape · Energy', 1160],
  ['NC-SPR', 'Springbok Boegoebaai Port', 'Northern Cape · Coastal', 890],
  ['WC-HER', 'Hermanus Overstrand Fund', 'Western Cape · Seaboard', 1960],
]);

// 5. CRYPTO (40 Digital Assets Priced in ZAR)
const CRYPTO_40 = buildItems('Crypto', 'cry', 0.042, [
  ['BTC', 'Bitcoin', 'Layer 1 · Store of Value', 1750000],
  ['ETH', 'Ethereum', 'Layer 1 · Smart Contracts', 62000],
  ['SOL', 'Solana', 'Layer 1 · High Throughput', 3600],
  ['BNB', 'BNB Chain', 'Exchange Ecosystem', 11500],
  ['XRP', 'Ripple XRP', 'Cross-Border Settlement', 44],
  ['ADA', 'Cardano', 'Academic Layer 1', 18],
  ['AVAX', 'Avalanche', 'Subnet Platform', 740],
  ['DOT', 'Polkadot', 'Interchain Protocol', 155],
  ['LINK', 'Chainlink', 'Oracle Network', 390],
  ['POL', 'Polygon (POL)', 'Ethereum Scaling', 12],
  ['UNI', 'Uniswap', 'DeFi AMM DEX', 240],
  ['LTC', 'Litecoin', 'Payments Network', 2100],
  ['BCH', 'Bitcoin Cash', 'Peer-to-Peer Cash', 8600],
  ['ATOM', 'Cosmos Hub', 'IBC Interchain', 145],
  ['NEAR', 'NEAR Protocol', 'AI & Consumer L1', 118],
  ['APT', 'Aptos', 'Move Layer 1', 195],
  ['SUI', 'Sui Network', 'Object L1', 72],
  ['ARB', 'Arbitrum', 'Ethereum L2 Rollup', 19],
  ['OP', 'Optimism', 'Superchain L2', 41],
  ['XLM', 'Stellar Lumens', 'Remittances', 8],
  ['ALGO', 'Algorand', 'Pure PoS', 7],
  ['FIL', 'Filecoin', 'Decentralized Storage', 112],
  ['HBAR', 'Hedera Hashgraph', 'Enterprise DLT', 5],
  ['VET', 'VeChain', 'Supply Chain', 1],
  ['ICP', 'Internet Computer', 'On-Chain Cloud', 220],
  ['INJ', 'Injective', 'Orderbook DeFi', 460],
  ['TIA', 'Celestia', 'Modular DA', 135],
  ['SEI', 'Sei Network', 'Trading L1', 11],
  ['RUNE', 'THORChain', 'Cross-Chain Liquidity', 110],
  ['AAVE', 'Aave Protocol', 'DeFi Lending', 5200],
  ['MKR', 'MakerDAO', 'DeFi Collateral', 32000],
  ['SNX', 'Synthetix', 'On-Chain Perps', 48],
  ['LDO', 'Lido DAO', 'Liquid Staking', 39],
  ['DOGE', 'Dogecoin', 'Meme Coin', 6],
  ['SHIB', 'Shiba Inu Micro-Bundle', '100k Meme Tokens', 5],
  ['PEPE', 'Pepe Community Pack', '1M Meme Tokens', 4],
  ['TON', 'Toncoin', 'Messenger Layer 1', 112],
  ['FET', 'ASI Alliance AI', 'AI Compute Token', 31],
  ['ZARP', 'ZARP Rand Treasury Yield', 'SA Stablecoin Bond', 100],
  ['MZNS', 'Mzansi Chain Token', 'Simulated SA Web3', 28],
]);

// 6. FOREX (40 Currency & Precious Metals ZAR Crosses)
const FOREX_40 = buildItems('Forex', 'fx', 0.012, [
  ['USD/ZAR', 'US Dollar / Rand', 'Major ZAR Pair', 18.15],
  ['EUR/ZAR', 'Euro / Rand', 'Eurozone Cross', 19.65],
  ['GBP/ZAR', 'British Pound / Rand', 'UK Cross', 23.10],
  ['CHF/ZAR', 'Swiss Franc / Rand', 'Safe Haven Cross', 20.55],
  ['AUD/ZAR', 'Australian Dollar / Rand', 'Commodity Cross', 11.95],
  ['CAD/ZAR', 'Canadian Dollar / Rand', 'North America Cross', 13.12],
  ['JPY/ZAR', 'Japanese Yen (x100) / Rand', 'Carry Trade Cross', 12.05],
  ['CNY/ZAR', 'Chinese Yuan / Rand', 'BRICS Trade Cross', 2.52],
  ['BWP/ZAR', 'Botswana Pula / Rand', 'SADC Regional', 1.35],
  ['NAD/ZAR', 'Namibian Dollar / Rand', 'CMA Pegged Cross', 1.00],
  ['SZL/ZAR', 'Eswatini Lilangeni / Rand', 'CMA Regional', 1.00],
  ['LSL/ZAR', 'Lesotho Loti / Rand', 'CMA Regional', 1.00],
  ['MUR/ZAR', 'Mauritian Rupee (x10) / Rand', 'Indian Ocean Trade', 3.95],
  ['KES/ZAR', 'Kenyan Shilling (x100) / Rand', 'East Africa Cross', 14.05],
  ['NGN/ZAR', 'Nigerian Naira (x1000) / Rand', 'West Africa Cross', 11.40],
  ['GHS/ZAR', 'Ghanaian Cedi / Rand', 'West Africa Cross', 1.22],
  ['EGP/ZAR', 'Egyptian Pound (x10) / Rand', 'North Africa Cross', 3.72],
  ['AED/ZAR', 'UAE Dirham / Rand', 'Dubai Trade Hub', 4.94],
  ['SAR/ZAR', 'Saudi Riyal / Rand', 'Gulf Energy Cross', 4.84],
  ['INR/ZAR', 'Indian Rupee (x100) / Rand', 'BRICS Asia Cross', 21.45],
  ['BRL/ZAR', 'Brazilian Real / Rand', 'BRICS LatAm Cross', 3.18],
  ['MXN/ZAR', 'Mexican Peso (x10) / Rand', 'Emerging Markets', 9.05],
  ['SGD/ZAR', 'Singapore Dollar / Rand', 'Asia Finance Cross', 13.55],
  ['NZD/ZAR', 'New Zealand Dollar / Rand', 'Pacific Cross', 10.85],
  ['SEK/ZAR', 'Swedish Krona (x10) / Rand', 'Nordic Cross', 16.95],
  ['NOK/ZAR', 'Norwegian Krone (x10) / Rand', 'Energy Cross', 16.65],
  ['PLN/ZAR', 'Polish Zloty / Rand', 'EU East Cross', 4.54],
  ['TRY/ZAR', 'Turkish Lira (x10) / Rand', 'EM High Yield', 5.28],
  ['KRW/ZAR', 'South Korean Won (x1000)', 'Tech Export Cross', 13.10],
  ['HKD/ZAR', 'Hong Kong Dollar (x10)', 'Asia Liquidity', 23.35],
  ['EUR/USD', 'Euro / US Dollar (x10)', 'Global G10 Major', 10.82],
  ['GBP/USD', 'Pound / US Dollar (x10)', 'Global Cable', 12.72],
  ['USD/JPY', 'Dollar / Yen (x0.1)', 'G10 Yield Pair', 15.05],
  ['AUD/USD', 'Aussie / US Dollar (x10)', 'Commodity Major', 6.58],
  ['XAU/ZAR', 'Spot Gold (0.01 oz) / Rand', 'Precious Metal Hedge', 482.00],
  ['XAG/ZAR', 'Spot Silver (1 oz) / Rand', 'Industrial Metal', 565.00],
  ['XPT/ZAR', 'SA Platinum (0.05 oz) / Rand', 'SA PGM Export', 895.00],
  ['XPD/ZAR', 'SA Palladium (0.05 oz) / Rand', 'SA PGM Export', 940.00],
  ['BRENT/Z', 'Brent Crude Barrel (0.1 bbl)', 'Energy Import Benchmark', 138.50],
  ['KRUGR', '1/10oz Krugerrand Bullion FX', 'SA Sovereign Gold', 4950.00],
]);

export const ALL_LIVE_MARKETS: MarketInstrumentDef[] = [
  ...PROPERTY_40,
  ...STOCKS_40,
  ...OPTIONS_40,
  ...TOWNS_40,
  ...CRYPTO_40,
  ...FOREX_40,
];

export const MARKET_BY_ID: Record<string, MarketInstrumentDef> = Object.fromEntries(
  ALL_LIVE_MARKETS.map((m) => [m.id, m])
);

export function getMarketCounts(): Record<MarketCategoryId | 'total', number> {
  return {
    Property: PROPERTY_40.length,
    Stocks: STOCKS_40.length,
    Options: OPTIONS_40.length,
    Towns: TOWNS_40.length,
    Crypto: CRYPTO_40.length,
    Forex: FOREX_40.length,
    total: ALL_LIVE_MARKETS.length,
  };
}

export function createInitialMarketRuntime(worldState?: WorldState): MarketRuntimeState {
  const prices: Record<string, number> = {};
  const prevPrices: Record<string, number> = {};
  const history: Record<string, number[]> = {};
  const usdZar = worldState?.economy.usdZarRate ?? 18.15;

  for (const item of ALL_LIVE_MARKETS) {
    let p = item.basePrice;
    if (item.symbol === 'USD/ZAR') p = usdZar;
    // Generate initial 16-point mini sparkline around base price
    const pts: number[] = [];
    let cur = p * (0.97 + Math.random() * 0.05);
    for (let i = 0; i < 15; i++) {
      const step = (Math.random() - 0.49) * item.volatility * 1.4;
      cur = Math.max(0.5, Number((cur * (1 + step)).toFixed(2)));
      pts.push(cur);
    }
    const finalP = Math.max(0.5, Number(p.toFixed(2)));
    pts.push(finalP);
    prices[item.id] = finalP;
    prevPrices[item.id] = pts[pts.length - 2] ?? finalP;
    history[item.id] = pts;
  }

  return {
    prices,
    prevPrices,
    history,
    tickCount: 0,
    lastUpdatedAt: Date.now(),
  };
}

/**
 * Advances all 240 market instruments by one 5-second tick, anchored softly to WorldState cycle & USD/ZAR.
 */
export function tickLiveMarkets(
  runtime: MarketRuntimeState,
  worldState?: WorldState
): MarketRuntimeState {
  const nextPrices: Record<string, number> = {};
  const nextPrev: Record<string, number> = {};
  const nextHistory: Record<string, number[]> = {};

  const cycleBias =
    worldState?.economy.cyclePhase === 'Boom'
      ? 0.0025
      : worldState?.economy.cyclePhase === 'Expansion'
      ? 0.0012
      : worldState?.economy.cyclePhase === 'Recession'
      ? -0.0022
      : worldState?.economy.cyclePhase === 'Slowdown'
      ? -0.0008
      : 0.001;

  for (const item of ALL_LIVE_MARKETS) {
    const oldPrice = runtime.prices[item.id] ?? item.basePrice;
    // Mean reversion + cycle bias + random shock
    const anchor = item.symbol === 'USD/ZAR' && worldState ? worldState.economy.usdZarRate : item.basePrice;
    const distanceRatio = (anchor - oldPrice) / Math.max(1, anchor);
    const meanPull = Math.max(-0.01, Math.min(0.01, distanceRatio * 0.06));
    const bias = item.category === 'Crypto' ? 0.0005 : cycleBias;
    const noise = (Math.random() * 2 - 1) * item.volatility;
    const rawNew = oldPrice * (1 + bias + meanPull + noise);
    // Clamp between 35% and 380% of basePrice so charts stay clean and playable
    const clamped = Math.max(
      Math.max(0.4, item.basePrice * 0.35),
      Math.min(item.basePrice * 3.8, rawNew)
    );
    const rounded = Number(clamped.toFixed(item.basePrice < 50 ? 2 : 0));

    nextPrev[item.id] = oldPrice;
    nextPrices[item.id] = rounded;
    const prevHist = runtime.history[item.id] ?? [oldPrice];
    nextHistory[item.id] = [...prevHist.slice(-23), rounded];
  }

  return {
    prices: nextPrices,
    prevPrices: nextPrev,
    history: nextHistory,
    tickCount: runtime.tickCount + 1,
    lastUpdatedAt: Date.now(),
  };
}

export function buyLiveMarketAsset(
  prev: SimState,
  instrumentId: string,
  units: number,
  currentPrice: number
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'You are no longer alive.' };
  if (prev.age < 18) {
    return { state: prev, ok: false, msg: 'Live financial markets require Age 18+.' };
  }
  const inst = MARKET_BY_ID[instrumentId];
  if (!inst) return { state: prev, ok: false, msg: 'Instrument not found.' };

  const cleanUnits = Number(units.toFixed(4));
  if (!Number.isFinite(cleanUnits) || cleanUnits <= 0) {
    return { state: prev, ok: false, msg: 'Enter a valid unit quantity.' };
  }
  const totalCost = Math.round(cleanUnits * currentPrice);
  if (totalCost <= 0) return { state: prev, ok: false, msg: 'Order size too small.' };
  if (prev.money < totalCost) {
    return {
      state: prev,
      ok: false,
      msg: `Need ${formatRand(totalCost)} to buy ${cleanUnits} × ${inst.symbol}.`,
    };
  }

  const next: SimState = structuredClone(prev);
  next.money -= totalCost;
  const portfolio = { ...(next.livePortfolio ?? {}) };
  const existing = portfolio[instrumentId];

  if (existing) {
    const newUnits = Number((existing.units + cleanUnits).toFixed(4));
    const newAvg =
      (existing.units * existing.avgCost + totalCost) / Math.max(0.0001, newUnits);
    portfolio[instrumentId] = {
      instrumentId,
      units: newUnits,
      avgCost: Number(newAvg.toFixed(2)),
    };
  } else {
    portfolio[instrumentId] = {
      instrumentId,
      units: cleanUnits,
      avgCost: currentPrice,
    };
  }
  next.livePortfolio = portfolio;

  return {
    state: next,
    ok: true,
    msg: `Bought ${cleanUnits} ${inst.symbol} at ${formatRand(currentPrice)} (${formatRand(totalCost)}).`,
  };
}

export function sellLiveMarketAsset(
  prev: SimState,
  instrumentId: string,
  units: number,
  currentPrice: number
): { state: SimState; ok: boolean; msg: string } {
  const inst = MARKET_BY_ID[instrumentId];
  if (!inst) return { state: prev, ok: false, msg: 'Instrument not found.' };

  const holding = prev.livePortfolio?.[instrumentId];
  if (!holding || holding.units <= 0) {
    return { state: prev, ok: false, msg: `You do not own any ${inst.symbol}.` };
  }

  const cleanUnits = Math.min(holding.units, Number(units.toFixed(4)));
  if (cleanUnits <= 0) return { state: prev, ok: false, msg: 'Enter valid units to sell.' };

  const proceeds = Math.round(cleanUnits * currentPrice);
  const costBasis = Math.round(cleanUnits * holding.avgCost);
  const pnl = proceeds - costBasis;

  const next: SimState = structuredClone(prev);
  next.money += proceeds;
  const portfolio = { ...(next.livePortfolio ?? {}) };
  const remaining = Number((holding.units - cleanUnits).toFixed(4));
  if (remaining <= 0.0001) {
    delete portfolio[instrumentId];
  } else {
    portfolio[instrumentId] = { ...holding, units: remaining };
  }
  next.livePortfolio = portfolio;

  return {
    state: next,
    ok: true,
    msg: `Sold ${cleanUnits} ${inst.symbol} for ${formatRand(proceeds)} (${
      pnl >= 0 ? `+${formatRand(pnl)} profit` : `${formatRand(pnl)} loss`
    }).`,
  };
}
