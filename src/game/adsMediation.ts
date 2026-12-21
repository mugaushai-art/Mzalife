import { formatAgeLabel } from './simEvents';
import type { SimState } from './mylife';

export type PlayerRegionCode = 'ZA' | 'US' | 'GB' | 'CA' | 'ROW';

export type AdNetworkId =
  | 'admob'
  | 'unity_ads'
  | 'applovin_max'
  | 'meta_audience_network';

export type AdPlacementType = 'rewarded_revive' | 'rewarded_cash_5000' | 'banner' | 'interstitial';

export interface AdNetworkAdapterConfig {
  id: AdNetworkId;
  name: string;
  sdkEnvKey: string;
  enabled: boolean;
  bidding: boolean;
  supportsRewarded: boolean;
  supportsInterstitial: boolean;
  supportsBanner: boolean;
}

export interface AdMobMediationConfig {
  mediationPlatform: 'Google AdMob Mediation';
  appIdEnvKey: string;
  rewardedUnitEnvKey: string;
  interstitialUnitEnvKey: string;
  bannerUnitEnvKey: string;
  geoTargetingEnabled: boolean;
  blockSaOnlyAdsOverseas: boolean;
  maxRewardedAdsPerDay: number;
  adapters: AdNetworkAdapterConfig[];
}

export const ADMOB_MEDIATION_CONFIG: AdMobMediationConfig = {
  mediationPlatform: 'Google AdMob Mediation',
  appIdEnvKey: 'VITE_ADMOB_APP_ID',
  rewardedUnitEnvKey: 'VITE_ADMOB_REWARDED_UNIT_ID',
  interstitialUnitEnvKey: 'VITE_ADMOB_INTERSTITIAL_UNIT_ID',
  bannerUnitEnvKey: 'VITE_ADMOB_BANNER_UNIT_ID',
  geoTargetingEnabled: true,
  blockSaOnlyAdsOverseas: true,
  maxRewardedAdsPerDay: 3,
  adapters: [
    {
      id: 'admob',
      name: 'Google AdMob',
      sdkEnvKey: 'VITE_ADMOB_APP_ID',
      enabled: true,
      bidding: true,
      supportsRewarded: true,
      supportsInterstitial: true,
      supportsBanner: true,
    },
    {
      id: 'unity_ads',
      name: 'Unity Ads',
      sdkEnvKey: 'VITE_UNITY_ADS_GAME_ID',
      enabled: true,
      bidding: true,
      supportsRewarded: true,
      supportsInterstitial: true,
      supportsBanner: false,
    },
    {
      id: 'applovin_max',
      name: 'AppLovin MAX',
      sdkEnvKey: 'VITE_APPLOVIN_MAX_SDK_KEY',
      enabled: true,
      bidding: true,
      supportsRewarded: true,
      supportsInterstitial: true,
      supportsBanner: true,
    },
    {
      id: 'meta_audience_network',
      name: 'Meta Audience Network',
      sdkEnvKey: 'VITE_META_AUDIENCE_PLACEMENT_ID',
      enabled: true,
      bidding: true,
      supportsRewarded: true,
      supportsInterstitial: true,
      supportsBanner: true,
    },
  ],
};

export const SA_MEMBER_TITLE = 'SA Member - Go Adless';
export const MAX_REWARDED_ADS_PER_DAY = 3;
export const REWARDED_CASH_AMOUNT_ZAR = 5000;

export const REGION_STORAGE_KEY = 'mzansilife_region_override_v1';
export const REWARDED_ADS_STORAGE_KEY = 'mzansilife_rewarded_ads_v1';

export interface LocalizedMemberPricing {
  region: PlayerRegionCode;
  regionLabel: string;
  currency: 'ZAR' | 'USD';
  monthlyAmount: number;
  monthlyLabel: string;
  billingNote: string;
  flag: string;
}

export function detectPlayerRegion(): PlayerRegionCode {
  try {
    const lang = (navigator.language || '').toLowerCase();
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
    if (lang.endsWith('-za') || tz.includes('johannesburg') || tz.includes('africa/maseru')) {
      return 'ZA';
    }
    if (lang.endsWith('-us') || tz.includes('america/new_york') || tz.includes('america/chicago') || tz.includes('america/denver') || tz.includes('america/los_angeles')) {
      return 'US';
    }
    if (lang.endsWith('-gb') || tz.includes('europe/london')) {
      return 'GB';
    }
    if (lang.endsWith('-ca') || tz.includes('america/toronto') || tz.includes('america/vancouver')) {
      return 'CA';
    }
    return 'ROW';
  } catch {
    return 'ROW';
  }
}

export function loadRegionOverride(): PlayerRegionCode | null {
  try {
    const raw = localStorage.getItem(REGION_STORAGE_KEY);
    if (raw === 'ZA' || raw === 'US' || raw === 'GB' || raw === 'CA' || raw === 'ROW') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveRegionOverride(region: PlayerRegionCode | null): void {
  try {
    if (!region) localStorage.removeItem(REGION_STORAGE_KEY);
    else localStorage.setItem(REGION_STORAGE_KEY, region);
  } catch {
    // Ignore storage errors
  }
}

export function resolveEffectiveRegion(override?: PlayerRegionCode | null): PlayerRegionCode {
  return override ?? detectPlayerRegion();
}

export function getLocalizedMemberPricing(region: PlayerRegionCode): LocalizedMemberPricing {
  if (region === 'ZA') {
    return {
      region: 'ZA',
      regionLabel: 'South Africa',
      currency: 'ZAR',
      monthlyAmount: 10,
      monthlyLabel: 'R10 / month',
      billingNote: 'Google Play / App Store local ZAR billing · Cancel anytime',
      flag: '🇿🇦',
    };
  }
  const meta: Record<Exclude<PlayerRegionCode, 'ZA'>, { label: string; flag: string }> = {
    US: { label: 'United States', flag: '🇺🇸' },
    GB: { label: 'United Kingdom', flag: '🇬🇧' },
    CA: { label: 'Canada', flag: '🇨🇦' },
    ROW: { label: 'International', flag: '🌍' },
  };
  return {
    region,
    regionLabel: meta[region].label,
    currency: 'USD',
    monthlyAmount: 0.99,
    monthlyLabel: '$0.99 / month',
    billingNote: 'App Store / Google Play local currency billing · Cancel anytime',
    flag: meta[region].flag,
  };
}

export interface AdCreative {
  id: string;
  headline: string;
  sponsor: string;
  description: string;
  ctaLabel: string;
  emoji: string;
  geoTargeting: 'ZA_ONLY' | 'GLOBAL';
  networkPool: AdNetworkId[];
}

export const AD_CREATIVE_POOL: AdCreative[] = [
  // South Africa only creatives — NEVER served to overseas players
  {
    id: 'za_fibre_deal',
    headline: 'Uncapped Township Fibre',
    sponsor: 'MzansiConnect (SA Only)',
    description: 'Stay online during load shedding with backup-powered home Wi-Fi across Gauteng.',
    ctaLabel: 'Check SA Coverage',
    emoji: '📶',
    geoTargeting: 'ZA_ONLY',
    networkPool: ['admob', 'meta_audience_network'],
  },
  {
    id: 'za_bank_rewards',
    headline: 'Zero-Fee Everyday Banking',
    sponsor: 'JoziBank (SA Only)',
    description: 'Send instant cash anywhere in South Africa with zero monthly account fees.',
    ctaLabel: 'Learn More',
    emoji: '🏦',
    geoTargeting: 'ZA_ONLY',
    networkPool: ['admob', 'applovin_max'],
  },
  // Global creatives — safe & relevant for USA, UK, Canada & Rest of World (and SA fallback)
  {
    id: 'global_strategy_game',
    headline: 'Build Your Empire Worldwide',
    sponsor: 'Apex Strategy Mobile',
    description: 'Join 20 million players worldwide in fast-paced tactical guild battles.',
    ctaLabel: 'Play Free',
    emoji: '⚔️',
    geoTargeting: 'GLOBAL',
    networkPool: ['unity_ads', 'applovin_max', 'admob'],
  },
  {
    id: 'global_music_stream',
    headline: 'Global Beats & Amapiano Playlists',
    sponsor: 'WaveStream Audio',
    description: 'Stream trending tracks offline wherever you travel — try 30 days free.',
    ctaLabel: 'Listen Free',
    emoji: '🎧',
    geoTargeting: 'GLOBAL',
    networkPool: ['meta_audience_network', 'admob', 'applovin_max'],
  },
  {
    id: 'global_puzzle_quest',
    headline: 'Daily Brain Challenge',
    sponsor: 'MindSpark Games',
    description: 'Relax with quick 60-second word & logic puzzles between sessions.',
    ctaLabel: 'Install Free',
    emoji: '🧩',
    geoTargeting: 'GLOBAL',
    networkPool: ['unity_ads', 'admob', 'meta_audience_network'],
  },
];

export interface MediationBidResult {
  networkId: AdNetworkId;
  networkName: string;
  ecpmUsd: number;
  eligible: boolean;
}

export interface MediationAuctionOutcome {
  region: PlayerRegionCode;
  placement: AdPlacementType;
  winner: MediationBidResult;
  allBids: MediationBidResult[];
  creative: AdCreative;
  isOverseasGeoTargeted: boolean;
}

/**
 * Returns ONLY geo-eligible creatives for the player's region.
 * Overseas players (US, GB, CA, ROW) NEVER receive ZA_ONLY ads.
 */
export function getEligibleCreativesForRegion(region: PlayerRegionCode): AdCreative[] {
  if (region === 'ZA') {
    return AD_CREATIVE_POOL;
  }
  return AD_CREATIVE_POOL.filter((c) => c.geoTargeting === 'GLOBAL');
}

/**
 * Real-time bidding simulation across AdMob + Unity Ads + AppLovin MAX + Meta Audience Network.
 * Dynamic per-region market demand ensures bids vary automatically (no single hard-coded ad price).
 * Native Android/iOS builds swap this call with the real Google Mobile Ads Mediation SDK request.
 */
export function runMediationAuction(
  region: PlayerRegionCode,
  placement: AdPlacementType,
  rng: () => number = Math.random
): MediationAuctionOutcome {
  const isRewarded = placement === 'rewarded_revive' || placement === 'rewarded_cash_5000';
  const regionMultiplier: Record<PlayerRegionCode, number> = {
    US: 5.5,
    CA: 4.1,
    GB: 3.8,
    ROW: 1.6,
    ZA: 1.0,
  };
  const basePlacementFactor = isRewarded ? 2.6 : placement === 'interstitial' ? 1.2 : 0.45;
  const mult = regionMultiplier[region] * basePlacementFactor;

  const eligibleAdapters = ADMOB_MEDIATION_CONFIG.adapters.filter((a) => {
    if (!a.enabled) return false;
    if (isRewarded) return a.supportsRewarded;
    if (placement === 'interstitial') return a.supportsInterstitial;
    return a.supportsBanner;
  });

  const allBids: MediationBidResult[] = eligibleAdapters.map((adapter) => {
    const jitter = 0.72 + rng() * 0.95;
    const rawEcpm = Number((2.2 * mult * jitter).toFixed(2));
    return {
      networkId: adapter.id,
      networkName: adapter.name,
      ecpmUsd: rawEcpm,
      eligible: true,
    };
  });

  allBids.sort((a, b) => b.ecpmUsd - a.ecpmUsd);
  const winner = allBids[0] ?? {
    networkId: 'admob',
    networkName: 'Google AdMob',
    ecpmUsd: 1.0,
    eligible: true,
  };

  const creatives = getEligibleCreativesForRegion(region);
  const matched = creatives.filter((c) => c.networkPool.includes(winner.networkId));
  const pool = matched.length > 0 ? matched : creatives;
  const creative = pool[Math.floor(rng() * pool.length)] ?? creatives[0];

  return {
    region,
    placement,
    winner,
    allBids,
    creative,
    isOverseasGeoTargeted: region !== 'ZA',
  };
}

export interface RewardedAdDailyState {
  dateKey: string;
  watchedToday: number;
}

export function getTodayKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadRewardedAdState(now: Date = new Date()): RewardedAdDailyState {
  const today = getTodayKey(now);
  try {
    const raw = localStorage.getItem(REWARDED_ADS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<RewardedAdDailyState>;
      if (parsed.dateKey === today && typeof parsed.watchedToday === 'number') {
        return {
          dateKey: today,
          watchedToday: Math.max(0, Math.min(MAX_REWARDED_ADS_PER_DAY, parsed.watchedToday)),
        };
      }
    }
  } catch {
    // Ignore storage errors
  }
  return { dateKey: today, watchedToday: 0 };
}

export function saveRewardedAdState(state: RewardedAdDailyState): void {
  try {
    localStorage.setItem(REWARDED_ADS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function getRewardedAdsRemaining(state: RewardedAdDailyState, now: Date = new Date()): number {
  const today = getTodayKey(now);
  const used = state.dateKey === today ? state.watchedToday : 0;
  return Math.max(0, MAX_REWARDED_ADS_PER_DAY - used);
}

export function recordRewardedAdWatch(
  prev: RewardedAdDailyState,
  now: Date = new Date()
): { state: RewardedAdDailyState; allowed: boolean; remaining: number } {
  const today = getTodayKey(now);
  const currentUsed = prev.dateKey === today ? prev.watchedToday : 0;
  if (currentUsed >= MAX_REWARDED_ADS_PER_DAY) {
    return {
      state: { dateKey: today, watchedToday: MAX_REWARDED_ADS_PER_DAY },
      allowed: false,
      remaining: 0,
    };
  }
  const nextUsed = currentUsed + 1;
  return {
    state: { dateKey: today, watchedToday: nextUsed },
    allowed: true,
    remaining: Math.max(0, MAX_REWARDED_ADS_PER_DAY - nextUsed),
  };
}

export function applyRewardedCashBonus(prev: SimState): { state: SimState; msg: string } {
  const next = structuredClone(prev);
  next.money += REWARDED_CASH_AMOUNT_ZAR;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `Watched a rewarded ad and claimed +R${REWARDED_CASH_AMOUNT_ZAR.toLocaleString('en-ZA')}!`;
  next.logs.push({
    id: `log_ad_cash_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${msg}`,
    tone: 'good',
    effects: [{ label: `+R${REWARDED_CASH_AMOUNT_ZAR.toLocaleString('en-ZA')}`, positive: true }],
  });
  return { state: next, msg };
}

export function revivePlayerAfterAd(prev: SimState): { state: SimState; msg: string } {
  const next = structuredClone(prev);
  next.alive = true;
  next.deathCause = null;
  next.stats.health = Math.max(65, next.stats.health || 0);
  next.stats.happiness = Math.max(60, next.stats.happiness || 0);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = 'Revived! I cheated death after a miracle second chance!';
  next.logs.push({
    id: `log_ad_revive_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${msg}`,
    tone: 'milestone',
    effects: [
      { label: 'REVIVED', positive: true },
      { label: 'Health 65%+', positive: true },
    ],
  });
  return { state: next, msg };
}
