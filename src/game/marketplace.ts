export type MarketplaceItemId =
  | 'bitizenship'
  | 'influencer'
  | 'soccer_star'
  | 'amapiano_artist'
  | 'taxi_boss'
  | 'sangoma'
  | 'spaza_business'
  | 'pastor_prophet'
  | 'police_metro'
  | 'teacher_nurse'
  | 'actor'
  | 'model_influencer'
  | 'dealer'
  | 'mafia';

export type JobPackId = Exclude<MarketplaceItemId, 'bitizenship'>;

export interface MarketplaceItemDef {
  id: MarketplaceItemId;
  title: string;
  subtitle: string;
  iconEmoji: string;
  category: 'member' | 'free' | 'job_pack';
  jobSector?: string;
}

export interface MarketplaceState {
  saMemberActive: boolean;
  owned: Record<MarketplaceItemId, boolean>;
}

export const MARKETPLACE_STORAGE_KEY = 'mzansilife_marketplace_v3';

export const SA_MEMBER_ITEM: MarketplaceItemDef = {
  id: 'bitizenship',
  title: 'SA MEMBER - Go Adless',
  subtitle: "Removes all ads. That's it. No gameplay perks, no extra jobs, no boosts.",
  iconEmoji: '👑',
  category: 'member',
};

export const FREE_CAREER_ITEM: MarketplaceItemDef = {
  id: 'influencer',
  title: 'Influencer / Content Creator',
  subtitle: 'Post TikToks, go viral & land local brand deals.',
  iconEmoji: '📱',
  category: 'free',
  jobSector: 'Music',
};

export const MARKETPLACE_JOB_PACKS: MarketplaceItemDef[] = [
  {
    id: 'soccer_star',
    title: 'Soccer Star',
    subtitle: 'Try out for Chiefs, Pirates or Sundowns.',
    iconEmoji: '⚽',
    category: 'job_pack',
    jobSector: 'Sport',
  },
  {
    id: 'amapiano_artist',
    title: 'Amapiano Artist',
    subtitle: 'Make beats, drop singles & play groove sets.',
    iconEmoji: '🎹',
    category: 'job_pack',
    jobSector: 'Music',
  },
  {
    id: 'taxi_boss',
    title: 'Taxi Driver / Taxi Boss',
    subtitle: 'Drive routes, buy a Quantum & run a fleet.',
    iconEmoji: '🚐',
    category: 'job_pack',
    jobSector: 'Transport',
  },
  {
    id: 'sangoma',
    title: 'Sangoma / Traditional Healer',
    subtitle: 'Train with Gogo, throw bones & heal clients.',
    iconEmoji: '🦴',
    category: 'job_pack',
    jobSector: 'Community',
  },
  {
    id: 'spaza_business',
    title: 'Spaza / Street Vendor',
    subtitle: 'Buy or build shops, manage stock & staff.',
    iconEmoji: '🏪',
    category: 'job_pack',
    jobSector: 'Business',
  },
  {
    id: 'pastor_prophet',
    title: 'Pastor / Prophet',
    subtitle: 'Grow your church, tithes & TV channel.',
    iconEmoji: '⛪',
    category: 'job_pack',
    jobSector: 'Community',
  },
  {
    id: 'police_metro',
    title: 'Police / Metro Police',
    subtitle: 'Join SAPS or Metro, patrol & rise in rank.',
    iconEmoji: '👮',
    category: 'job_pack',
    jobSector: 'Public Service',
  },
  {
    id: 'teacher_nurse',
    title: 'Teacher / Nurse',
    subtitle: 'Public servant shifts, strikes & promotions.',
    iconEmoji: '🩺',
    category: 'job_pack',
    jobSector: 'Healthcare',
  },
  {
    id: 'actor',
    title: 'Actor',
    subtitle: 'Audition for SA soapies & Mzansi Magic.',
    iconEmoji: '🎭',
    category: 'job_pack',
    jobSector: 'Entertainment',
  },
  {
    id: 'model_influencer',
    title: 'Model / Influencer',
    subtitle: 'Sandton castings, SA Fashion Week & local brands.',
    iconEmoji: '📸',
    category: 'job_pack',
    jobSector: 'Entertainment',
  },
  {
    id: 'dealer',
    title: 'Dealer',
    subtitle: 'Street hustle, stash drops & cartel heat.',
    iconEmoji: '🌿',
    category: 'job_pack',
    jobSector: 'Criminal',
  },
  {
    id: 'mafia',
    title: 'Mafia / Syndicate',
    subtitle: 'Lead a crime crew & fight turf wars.',
    iconEmoji: '🔫',
    category: 'job_pack',
    jobSector: 'Criminal',
  },
];

export const ALL_FREE_CAREER_ITEMS: MarketplaceItemDef[] = [
  FREE_CAREER_ITEM,
  ...MARKETPLACE_JOB_PACKS,
];

export const MARKETPLACE_PACK_ITEMS: MarketplaceItemDef[] = [
  SA_MEMBER_ITEM,
  ...ALL_FREE_CAREER_ITEMS,
];

export function getMarketplaceItem(id: MarketplaceItemId): MarketplaceItemDef {
  return MARKETPLACE_PACK_ITEMS.find((p) => p.id === id) ?? MARKETPLACE_JOB_PACKS[0];
}

export function createDefaultMarketplaceState(): MarketplaceState {
  return {
    saMemberActive: false,
    owned: {
      bitizenship: false,
      influencer: true,
      soccer_star: true,
      amapiano_artist: true,
      taxi_boss: true,
      sangoma: true,
      spaza_business: true,
      pastor_prophet: true,
      police_metro: true,
      teacher_nurse: true,
      actor: true,
      model_influencer: true,
      dealer: true,
      mafia: true,
    },
  };
}

export function setSaMemberActive(
  prev: MarketplaceState,
  active: boolean
): MarketplaceState {
  return {
    ...prev,
    saMemberActive: active,
    owned: {
      ...prev.owned,
      bitizenship: active,
    },
  };
}

export function isJobPackOwnedForJobId(
  _mp: MarketplaceState,
  jobId: string,
  _sector?: string
): JobPackId | null {
  if (jobId === 'soccer_player') return 'soccer_star';
  if (jobId === 'amapiano_artist' || jobId === 'club_dj' || jobId === 'music_producer') {
    return 'amapiano_artist';
  }
  if (jobId === 'taxi_boss') return 'taxi_boss';
  if (jobId === 'sangoma') return 'sangoma';
  if (jobId === 'pastor_prophet') return 'pastor_prophet';
  if (jobId === 'fashion_model') return 'model_influencer';
  if (jobId === 'soap_actor' || jobId === 'film_lead') return 'actor';
  if (jobId === 'cartel_supplier' || jobId === 'cocaine_dealer') return 'dealer';
  return null;
}

export function loadMarketplaceState(): MarketplaceState {
  const def = createDefaultMarketplaceState();
  try {
    const raw = localStorage.getItem(MARKETPLACE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<MarketplaceState>;
      const active = Boolean(parsed.saMemberActive || parsed.owned?.bitizenship);
      return setSaMemberActive(def, active);
    }
    // Preserve SA Member status only from v2 if already subscribed
    const prevRaw = localStorage.getItem('mzansilife_marketplace_v2');
    if (prevRaw) {
      const prev = JSON.parse(prevRaw) as { owned?: Record<string, boolean> };
      if (prev.owned?.bitizenship) {
        return setSaMemberActive(def, true);
      }
    }
    return def;
  } catch {
    return def;
  }
}

export function saveMarketplaceState(state: MarketplaceState): void {
  try {
    localStorage.setItem(MARKETPLACE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
