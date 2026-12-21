export interface CinemaMovieDef {
  id: 'avengers' | 'gangster_paradise' | 'horror' | 'comedy';
  title: string;
  emoji: string;
  price: number;
  happinessBoost: number;
  tagline: string;
}

export const CINEMA_MOVIES: CinemaMovieDef[] = [
  {
    id: 'avengers',
    title: 'Avengers',
    emoji: '🦸',
    price: 100,
    happinessBoost: 25,
    tagline: 'IMAX explosions, popcorn & massive superhero hype!',
  },
  {
    id: 'gangster_paradise',
    title: 'SA Movie - Gangster Paradise',
    emoji: '🇿🇦',
    price: 100,
    happinessBoost: 25,
    tagline: 'Classic Mzansi gritty crime drama on the big screen.',
  },
  {
    id: 'horror',
    title: 'Horror',
    emoji: '👻',
    price: 100,
    happinessBoost: 25,
    tagline: 'Jump scares that make the whole cinema scream and laugh!',
  },
  {
    id: 'comedy',
    title: 'Comedy',
    emoji: '😂',
    price: 100,
    happinessBoost: 25,
    tagline: 'Stomach-aching SA stand-up chaos with extra butter popcorn.',
  },
];

export interface HotelOptionDef {
  id: 'cheap_lodge' | 'mid_hotel' | 'five_star';
  name: string;
  emoji: string;
  price: number;
  happinessBoost: number;
  loveBoost: number;
  description: string;
}

export const HOTEL_OPTIONS: HotelOptionDef[] = [
  {
    id: 'cheap_lodge',
    name: 'Cheap Lodge',
    emoji: '🏚️',
    price: 150,
    happinessBoost: 10,
    loveBoost: 5,
    description: 'Budget overnight room (+10 Happy, 30% chance cockroaches -5 Health).',
  },
  {
    id: 'mid_hotel',
    name: 'Nice City Hotel',
    emoji: '🏨',
    price: 500,
    happinessBoost: 30,
    loveBoost: 30,
    description: 'Crisp sheets & room service (+30 Happy, +30 Love, 20% ex drama).',
  },
  {
    id: 'five_star',
    name: '5-Star Sandton Hotel',
    emoji: '🌟',
    price: 3000,
    happinessBoost: 50,
    loveBoost: 35,
    description: 'Rooftop pool, spa & champagne breakfast (+50 Happy, luxury vibe).',
  },
];

export interface FootballMatchFixture {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  homeOdds: number;
  drawOdds: number;
  awayOdds: number;
}

export const FOOTBALL_FIXTURES: FootballMatchFixture[] = [
  { id: 'soweto_derby', homeTeam: 'Kaizer Chiefs', awayTeam: 'Orlando Pirates', league: 'PSL Soweto Derby', homeOdds: 2.3, drawOdds: 2.9, awayOdds: 2.2 },
  { id: 'masandawana', homeTeam: 'Mamelodi Sundowns', awayTeam: 'Orlando Pirates', league: 'Betway Premiership', homeOdds: 1.75, drawOdds: 3.1, awayOdds: 3.4 },
  { id: 'chiefs_downs', homeTeam: 'Mamelodi Sundowns', awayTeam: 'Kaizer Chiefs', league: 'Loftus Clash', homeOdds: 1.65, drawOdds: 3.2, awayOdds: 3.8 },
  { id: 'utd_real', homeTeam: 'Man United', awayTeam: 'Real Madrid', league: 'Champions Exhibition', homeOdds: 3.1, drawOdds: 3.2, awayOdds: 1.85 },
  { id: 'real_downs', homeTeam: 'Real Madrid', awayTeam: 'Mamelodi Sundowns', league: 'Club World Friendly', homeOdds: 1.55, drawOdds: 3.4, awayOdds: 4.5 },
];

export interface CardItem {
  rank: string;
  suit: string;
  value: number;
}

export function createShuffledDeck(): CardItem[] {
  const suits = ['♠️', '♥️', '♦️', '♣️'];
  const ranks = [
    { rank: 'A', value: 11 },
    { rank: '2', value: 2 },
    { rank: '3', value: 3 },
    { rank: '4', value: 4 },
    { rank: '5', value: 5 },
    { rank: '6', value: 6 },
    { rank: '7', value: 7 },
    { rank: '8', value: 8 },
    { rank: '9', value: 9 },
    { rank: '10', value: 10 },
    { rank: 'J', value: 10 },
    { rank: 'Q', value: 10 },
    { rank: 'K', value: 10 },
  ];
  const deck: CardItem[] = [];
  for (const s of suits) {
    for (const r of ranks) {
      deck.push({ rank: r.rank, suit: s, value: r.value });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function scoreBlackjackHand(cards: CardItem[]): number {
  let total = cards.reduce((acc, c) => acc + c.value, 0);
  let aces = cards.filter((c) => c.rank === 'A').length;
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  return total;
}

export const RED_ROULETTE_NUMBERS = new Set([
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
]);
