export type SocialPlatformId = 'tiktok' | 'instagram' | 'facebook' | 'whatsapp';

export type TikTokVideoCategory =
  | 'amapiano_dance'
  | 'loadshedding_skit'
  | 'school_vlog'
  | 'soccer_trick'
  | 'taxi_storytime';

export interface TikTokComment {
  id: string;
  author: string;
  text: string;
  likes: number;
}

export interface TikTokVideoItem {
  id: string;
  creatorHandle: string;
  creatorName: string;
  avatarEmoji: string;
  sceneEmoji: string;
  sceneBadge: string;
  caption: string;
  soundTitle: string;
  gradientClass: string;
  views: number;
  likes: number;
  shares: number;
  comments: TikTokComment[];
  isOwnVideo?: boolean;
  isViral?: boolean;
  isFlop?: boolean;
  likedByMe?: boolean;
  followedCreator?: boolean;
}

export interface TikTokAccountState {
  handle: string;
  followers: number;
  following: number;
  totalLikes: number;
  videosPosted: number;
  followingHandles: string[];
  likedVideoIds: string[];
  videos: TikTokVideoItem[];
}

export interface TikTokCreateOption {
  id: TikTokVideoCategory;
  label: string;
  emoji: string;
  soundTitle: string;
  gradientClass: string;
  captionPool: string[];
}

export interface TikTokDramaPrompt {
  id: string;
  dissHandle: string;
  dissAvatarEmoji: string;
  dissLine: string;
  targetPostId?: string;
}

export const CREATE_VIDEO_OPTIONS: TikTokCreateOption[] = [
  {
    id: 'amapiano_dance',
    label: 'Dance to Amapiano',
    emoji: '💃',
    soundTitle: 'Tshwala Bam (Pretoria Bass Mix) 🔊',
    gradientClass: 'from-[#2A103D] via-[#12121A] to-[#0B1D2C]',
    captionPool: [
      'Pretoria groove check — hit the Tshwala Bam step cleanly 🔥🇿🇦 #Amapiano #PtaTikTok',
      'Backyard Amapiano footwork before supper 😂💃 #MzansiDance #Amapiano',
      'Wait for the log drum drop at 0:08!! 🥁🇿🇦 #AmapianoChallenge',
    ],
  },
  {
    id: 'loadshedding_skit',
    label: 'Funny Skit about Load Shedding',
    emoji: '🕯️',
    soundTitle: 'Original Sound - Eskom Stage 6 Vibes 😂',
    gradientClass: 'from-[#2B1F0A] via-[#131318] to-[#1E1418]',
    captionPool: [
      'POV: Eskom cuts power right as your kota is heating in the microwave 😭🕯️ #LoadShedding #Mzansi',
      'Stage 6 got me charging my phone inside the taxi 💀⚡ #EskomChronicles',
      'Mama shouting at the fridge like I switched off the grid 😂🕯️ #SouthAfricaTikTok',
    ],
  },
  {
    id: 'school_vlog',
    label: 'School Vlog',
    emoji: '🎒',
    soundTitle: 'Break Time Tuckshop Beats 📚',
    gradientClass: 'from-[#0E2433] via-[#121319] to-[#191E2D]',
    captionPool: [
      'A day in my Pretoria school life — tuckshop queue took the whole break 🥪🏫 #SchoolVlog #SA',
      'Grading my friends’ lunchboxes before Maths period 😂📚 #HighSchoolSA',
      'Walking home in blazer heatwave, send cold water 😭☀️ #PretoriaLife',
    ],
  },
  {
    id: 'soccer_trick',
    label: 'Soccer Trick',
    emoji: '⚽',
    soundTitle: 'Kasie Diski Freestyle ⚽🔥',
    gradientClass: 'from-[#0B291B] via-[#111518] to-[#18222B]',
    captionPool: [
      'Nutmegged three okes on tar road — PSL scouts watch till the end ⚽🔥 #KasiDiski #SoccerSA',
      'Top bins off the dusty crossbar in one take!! 🎯⚽ #DiskiTok',
      'Barefoot juggle challenge in the street, rate out of 10 ⚡🇿🇦 #StreetSoccer',
    ],
  },
  {
    id: 'taxi_storytime',
    label: 'Storytime about Taxi',
    emoji: '🚐',
    soundTitle: 'Storytime Beats - Front Seat Chaos 🚐',
    gradientClass: 'from-[#2D1418] via-[#121217] to-[#17212B]',
    captionPool: [
      'Why did the taxi driver make ME hold R200 change for 14 people 😭🚐 #TaxiStorytime #Mzansi',
      'Almost missed my stop because I was scared to shout "Sharp driver!" 😂✋ #PretoriaTaxi',
      'Grandma in the front seat started preaching while Amapiano slapped 🔊🚐 #TaxiChronicles',
    ],
  },
];

export const SA_FYP_VIDEOS: TikTokVideoItem[] = [
  {
    id: 'fyp_thabo_soweto',
    creatorHandle: '@thabo_soweto',
    creatorName: 'Thabo Soweto',
    avatarEmoji: '😎',
    sceneEmoji: '🚐🔥',
    sceneBadge: 'Soweto Skit',
    caption: 'When you sit front seat and have to calculate R200 change for 15 passengers 😭🧮 #Soweto #TaxiMaths',
    soundTitle: 'Original Sound - @thabo_soweto',
    gradientClass: 'from-[#2E131D] via-[#121217] to-[#0E1E2B]',
    views: 482000,
    likes: 64300,
    shares: 8420,
    comments: [
      { id: 'c1', author: '@naledi_dances', text: 'Front seat stress is a real matric exam 😭😭', likes: 412 },
      { id: 'c2', author: '@kayle_kaap', text: 'Eish this guy 😂 too accurate!!', likes: 189 },
      { id: 'c3', author: '@sipho_b', text: 'W video bro 🔥', likes: 94 },
    ],
  },
  {
    id: 'fyp_naledi_dances',
    creatorHandle: '@naledi_dances',
    creatorName: 'Naledi M.',
    avatarEmoji: '💃',
    sceneEmoji: '💃🔊',
    sceneBadge: 'Amapiano Dance',
    caption: 'Teaching gogo the new Pretoria Amapiano step in the driveway 😂🎶🇿🇦 #Amapiano #MzansiGroove',
    soundTitle: 'Kabza x Tyler ICU - Log Drum Mix',
    gradientClass: 'from-[#2A103D] via-[#14121C] to-[#1A1A28]',
    views: 915000,
    likes: 128400,
    shares: 19200,
    comments: [
      { id: 'c4', author: '@lerato_vibes', text: 'Gogo ate and left zero crumbs!! 🔥🔥', likes: 920 },
      { id: 'c5', author: '@thabo_soweto', text: 'Cleanest footwork on the app today 💯', likes: 304 },
      { id: 'c6', author: '@tumi_pta', text: 'Follow back? ❤️', likes: 48 },
    ],
  },
  {
    id: 'fyp_kayle_kaap',
    creatorHandle: '@kayle_kaap',
    creatorName: 'Kayle Kaap',
    avatarEmoji: '🥪',
    sceneEmoji: '🥪🌶️',
    sceneBadge: 'Kota Review',
    caption: 'Rating the R45 Fully Loaded Soweto Kota vs Cape Town Gatsby!! 👀🔥 #KotaReview #MzansiFood',
    soundTitle: 'Amapiano Chill Loop - DJ Maphorisa Style',
    gradientClass: 'from-[#2E1F0B] via-[#121216] to-[#1C1216]',
    views: 312000,
    likes: 39100,
    shares: 5110,
    comments: [
      { id: 'c7', author: '@kota_king_pta', text: 'The polony + russian + extra atchar combo never loses 🔥', likes: 277 },
      { id: 'c8', author: '@priya_dbn', text: 'Wait till you try Durban bunny chow next!! 🍛', likes: 164 },
    ],
  },
  {
    id: 'fyp_matric_dance',
    creatorHandle: '@lerato_matric',
    creatorName: 'Lerato Styles',
    avatarEmoji: '✨',
    sceneEmoji: '👗🚘',
    sceneBadge: 'Matric Dance',
    caption: 'Pulling up to Matric Dance in a clean BMW 325i E30 gusheshe!! 🇿🇦✨ #MatricDance #Gusheshe',
    soundTitle: 'Luxury Mzansi Intro 🎷',
    gradientClass: 'from-[#102235] via-[#121218] to-[#261429]',
    views: 640000,
    likes: 88900,
    shares: 11200,
    comments: [
      { id: 'c9', author: '@chad_sandton', text: 'E30 entrance clears every supercar 🔥🔥', likes: 512 },
      { id: 'c10', author: '@naledi_dances', text: 'Outfit 10/10 sis!! 😍', likes: 215 },
    ],
  },
  {
    id: 'fyp_eskom_skit',
    creatorHandle: '@pretoria_skits',
    creatorName: 'Pretoria Skits',
    avatarEmoji: '😂',
    sceneEmoji: '🕯️⚡',
    sceneBadge: 'Soweto Comedy',
    caption: 'Stage 6 schedule updating 3 times in 10 minutes like a toxic ex 💀⚡ #LoadShedding #SAHumor',
    soundTitle: 'Funny Mzansi Sound Effect 😂',
    gradientClass: 'from-[#20192D] via-[#121216] to-[#1A1610]',
    views: 278000,
    likes: 33400,
    shares: 7400,
    comments: [
      { id: 'c11', author: '@pieter_braai', text: 'Braai meat stays undefeated during load shedding 😂🥩', likes: 198 },
      { id: 'c12', author: '@sipho_kasi', text: 'Eish this guy 😂 facts!', likes: 87 },
    ],
  },
  {
    id: 'fyp_kasi_diski',
    creatorHandle: '@mamelodi_ballers',
    creatorName: 'Mamelodi Ballers',
    avatarEmoji: '⚽',
    sceneEmoji: '⚽🥅',
    sceneBadge: 'Street Soccer',
    caption: '5v5 street diski R50 winner-takes-all in Mamelodi — watch that rainbow flick! ⚽🔥 #KasiDiski',
    soundTitle: 'Kasi Crowd Hyped 🔊',
    gradientClass: 'from-[#0D2818] via-[#111418] to-[#161B26]',
    views: 194000,
    likes: 24700,
    shares: 3100,
    comments: [
      { id: 'c13', author: '@thabo_soweto', text: 'Bro ended his whole career on tar road 💀⚽', likes: 340 },
      { id: 'c14', author: '@boks_fan', text: 'Sign him for Sundowns right now!!', likes: 112 },
    ],
  },
];

export const TIKTOK_DRAMA_PROMPTS: Omit<TikTokDramaPrompt, 'targetPostId'>[] = [
  {
    id: 'drama_duet_diss',
    dissHandle: '@kasi_roaster_za',
    dissAvatarEmoji: '🤡',
    dissLine: 'Someone duetted your video and dissed you in front of 40K people: "Bro really thought he cooked with this 💀😂"',
  },
  {
    id: 'drama_fake_expose',
    dissHandle: '@pretoria_tea_room',
    dissAvatarEmoji: '👀',
    dissLine: 'A gossip page stitched your clip saying: "Why is everybody hyping this mid Pretoria video??"',
  },
  {
    id: 'drama_school_bully',
    dissHandle: '@chad_clout012',
    dissAvatarEmoji: '😈',
    dissLine: 'Someone from school duetted your post laughing and tagged your whole class to clown your outfit!',
  },
];

export const TIKTOK_VIRAL_COMMENTS: string[] = [
  'W video bro 🔥🔥',
  'Eish this guy 😂 too funny!',
  'Mzansi to the world 🇿🇦💯',
  'Pretoria carries TikTok frfr 🔊',
  'Follow back? You going straight to 1M!! 🚀',
  'Watched this 10 times already 😂🔥',
  'Brand deal incoming soon!! 💰✨',
];

export const TIKTOK_MID_COMMENTS: string[] = [
  'Not bad ngl 👀',
  'W effort bro 🔥',
  'Follow back? 🙏',
  'Eish Pretoria vibes 😂',
  'Keep posting more skits!',
];

export const TIKTOK_HATE_COMMENTS: string[] = [
  'Bro please delete this rn 💀',
  'Zero vibes, wasted my data 😭📉',
  'Eish who told you to post this 😂❌',
  'Skip ⏭️ embarrassing for 012',
];

export function formatHandleFromName(name: string): string {
  const clean = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `@${clean || 'mzansi_user'}`;
}

export function createDefaultTikTokState(playerName: string): TikTokAccountState {
  return {
    handle: formatHandleFromName(playerName),
    followers: 42,
    following: 18,
    totalLikes: 120,
    videosPosted: 0,
    followingHandles: [],
    likedVideoIds: [],
    videos: SA_FYP_VIDEOS.map((v) => ({
      ...v,
      comments: v.comments.map((c) => ({ ...c })),
    })),
  };
}

export function formatCompactCount(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return `${Math.max(0, Math.round(num))}`;
}
