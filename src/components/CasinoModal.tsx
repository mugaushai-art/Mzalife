import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  CardItem,
  createShuffledDeck,
  RED_ROULETTE_NUMBERS,
  scoreBlackjackHand,
} from '../game/leisureAndCasino';
import { FOOTBALL_FIXTURES, formatRand, SimState } from '../game/mylife';
import { formatAgeLabel } from '../game/simEvents';
import { soundFX } from '../game/sound';
import { computeAddictionGain, formatAddictionGainNote } from '../game/traitsAndAddiction';
import { AviatorGame, CHIP_RAND_VALUE } from './AviatorGame';
import { CasinoCardGame } from './CasinoCardGame';

type CasinoTab = 'aviator' | 'hilo' | 'slots' | 'blackjack' | 'poker' | 'roulette' | 'sports';

interface CasinoModalProps {
  sim: SimState;
  onUpdateSim?: (next: SimState) => void;
  onResolveBet: (gameName: string, bet: number, payout: number, summary: string) => string;
  onRehabGambling: () => void;
  onClose: () => void;
}

const SLOT_ICONS = ['🍒', '🍋', '💎', '7️⃣', '🦁', '🔔'];

export const CasinoModal: React.FC<CasinoModalProps> = ({
  sim,
  onUpdateSim,
  onResolveBet,
  onRehabGambling,
  onClose,
}) => {
  const [tab, setTab] = useState<CasinoTab>('aviator');
  const [bet, setBet] = useState<number>(100);
  const [resultBanner, setResultBanner] = useState<string | null>(null);

  // Latest sim ref prevents stale closures during live Aviator intervals
  const latestSimRef = useRef<SimState>(sim);
  latestSimRef.current = sim;

  const currentChips = sim.casinoChips ?? (!sim.casinoChipsClaimed ? 500 : 0);

  // Grant one-time 500 welcome chips on first visit to Montecasino
  useEffect(() => {
    if (sim.age < 18 || !onUpdateSim) return;
    if (sim.casinoChips === undefined && !sim.casinoChipsClaimed) {
      const next: SimState = {
        ...sim,
        casinoChips: 500,
        casinoChipsClaimed: true,
      };
      latestSimRef.current = next;
      onUpdateSim(next);
    }
  }, [sim, onUpdateSim]);

  const commitSim = (next: SimState) => {
    latestSimRef.current = next;
    if (onUpdateSim) onUpdateSim(next);
  };

  const handleBuyChips = (amountChips: number) => {
    const curr = latestSimRef.current;
    const cost = amountChips * CHIP_RAND_VALUE;
    if (curr.money < cost) {
      setResultBanner(`Need ${formatRand(cost)} in Wallet to buy ${amountChips} Chips.`);
      soundFX.playWarningTone();
      return;
    }
    const next: SimState = {
      ...curr,
      money: curr.money - cost,
      casinoChips: (curr.casinoChips ?? 0) + amountChips,
      casinoChipsClaimed: true,
    };
    commitSim(next);
    soundFX.playCashSound();
    setResultBanner(`Bought ${amountChips} Chips for ${formatRand(cost)}.`);
  };

  const handleCashOutChips = () => {
    const curr = latestSimRef.current;
    const chipCount = curr.casinoChips ?? 0;
    if (chipCount <= 0) {
      setResultBanner('No chips to cash out.');
      return;
    }
    const payout = chipCount * CHIP_RAND_VALUE;
    const agePrefix = formatAgeLabel(curr.age, curr.months ?? 0);
    const next: SimState = {
      ...curr,
      money: curr.money + payout,
      casinoChips: 0,
      casinoChipsClaimed: true,
      logs: [
        ...curr.logs,
        {
          id: `log_chip_out_${Date.now()}`,
          age: curr.age,
          months: curr.months,
          text: `${agePrefix}: 🎰 Cashed out ${chipCount} Casino Chips for ${formatRand(payout)} at Montecasino.`,
          tone: 'good',
        },
      ],
    };
    commitSim(next);
    soundFX.playCashSound();
    setResultBanner(`✅ Cashed out ${chipCount} Chips → +${formatRand(payout)} to Wallet!`);
  };

  const handleDeductChips = (betChips: number): boolean => {
    const curr = latestSimRef.current;
    if ((curr.rehabMonthsRemaining ?? 0) > 0) {
      setResultBanner(`🏥 You are in rehab (${curr.rehabMonthsRemaining} month(s) left). Gambling is blocked while recovering.`);
      soundFX.playWarningTone();
      return false;
    }
    const avail = curr.casinoChips ?? (!curr.casinoChipsClaimed ? 500 : 0);
    if (betChips <= 0 || avail < betChips) return false;
    const next: SimState = {
      ...curr,
      casinoChips: avail - betChips,
      casinoChipsClaimed: true,
    };
    commitSim(next);
    return true;
  };

  const handleFinishChipRound = (opts: {
    gameLabel: string;
    won: boolean;
    betChips: number;
    payoutChips: number;
    summary: string;
  }) => {
    const curr = latestSimRef.current;
    const avail = curr.casinoChips ?? (!curr.casinoChipsClaimed ? 500 : 0);
    const nextChips = Math.max(0, avail + opts.payoutChips);
    const isCancel = opts.betChips === 0;
    const plays = isCancel ? (curr.gamblingPlaysCount ?? 0) : (curr.gamblingPlaysCount ?? 0) + 1;
    let addiction = curr.gamblingAddiction ?? 0;
    let happy = curr.stats.happiness;
    let addictionNote = '';

    if (!isCancel) {
      const proneness = curr.addictionProneness ?? 50;
      const relapsed = (curr.completedRehabCount ?? 0) > 0;
      const gambGain = computeAddictionGain(proneness, 'gambling', { relapsedAfterRehab: relapsed });
      addiction = Math.min(100, addiction + gambGain);
      addictionNote = ` · ${formatAddictionGainNote('Gambling', gambGain, proneness, relapsed)}`;
      if (plays % 5 === 0) {
        happy = Math.max(0, happy - 6);
      }
      happy = opts.won ? Math.min(100, happy + 8) : Math.max(0, happy - 3);
    }

    const agePrefix = formatAgeLabel(curr.age, curr.months ?? 0);
    const next: SimState = {
      ...curr,
      casinoChips: nextChips,
      casinoChipsClaimed: true,
      gamblingPlaysCount: plays,
      gamblingAddiction: addiction,
      usedSubstanceThisTurn: isCancel ? curr.usedSubstanceThisTurn : true,
      stats: {
        ...curr.stats,
        happiness: happy,
      },
      logs: isCancel
        ? curr.logs
        : [
            ...curr.logs,
            {
              id: `log_cas_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              age: curr.age,
              months: curr.months,
              text: `${agePrefix}: ${opts.gameLabel}: ${opts.summary}${addictionNote}`,
              tone: opts.won ? 'good' : 'normal',
            },
          ],
    };
    commitSim(next);
  };

  // Slots state
  const [reels, setReels] = useState<string[]>(['7️⃣', '💎', '7️⃣']);

  // Blackjack state
  const [bjDeck, setBjDeck] = useState<CardItem[]>([]);
  const [bjPlayer, setBjPlayer] = useState<CardItem[]>([]);
  const [bjDealer, setBjDealer] = useState<CardItem[]>([]);
  const [bjBet, setBjBet] = useState<number>(100);
  const [bjActive, setBjActive] = useState<boolean>(false);

  // Poker state
  const [pokerHole, setPokerHole] = useState<CardItem[]>([]);
  const [pokerBoard, setPokerBoard] = useState<CardItem[]>([]);
  const [pokerPot, setPokerPot] = useState<number>(0);
  const [pokerActive, setPokerActive] = useState<boolean>(false);

  // Roulette state
  const [rouletteNumberPick, setRouletteNumberPick] = useState<number>(7);
  const [lastSpin, setLastSpin] = useState<{ num: number; color: string } | null>(null);

  // Sports Betting state
  const [selectedFixtureId, setSelectedFixtureId] = useState<string>(FOOTBALL_FIXTURES[0].id);

  const addiction = sim.gamblingAddiction ?? 0;

  if (sim.age < 18) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        onClick={onClose}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0B0D12]"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-sm rounded-[24px] bg-[#121217] border border-white/20 p-5 text-white text-center space-y-3"
        >
          <div className="text-3xl">🔞</div>
          <h2 className="text-lg font-bold">Montecasino / SunBet — 18+ Only</h2>
          <p className="text-xs text-white/70">Come back when you turn Age 18 to enter the casino floor.</p>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-full bg-white text-black font-bold text-sm"
          >
            ← Back to Life
          </button>
        </div>
      </div>
    );
  }

  const clampBet = (v: number) => Math.max(50, Math.min(sim.money, v));

  const playSlots = () => {
    if (sim.money < bet) {
      setResultBanner(`Need ${formatRand(bet)} to spin.`);
      return;
    }
    const r = [
      SLOT_ICONS[Math.floor(Math.random() * SLOT_ICONS.length)],
      SLOT_ICONS[Math.floor(Math.random() * SLOT_ICONS.length)],
      SLOT_ICONS[Math.floor(Math.random() * SLOT_ICONS.length)],
    ];
    setReels(r);
    let payout = 0;
    let summary = `Spun ${r.join(' ')} — No match.`;
    if (r[0] === r[1] && r[1] === r[2]) {
      const mult = r[0] === '7️⃣' ? 12 : r[0] === '💎' ? 8 : 5;
      payout = bet * mult;
      summary = `JACKPOT ${r.join(' ')}!! Won ${formatRand(payout)}!`;
    } else if (r[0] === r[1] || r[1] === r[2] || r[0] === r[2]) {
      payout = Math.round(bet * 1.6);
      summary = `Two matching reels ${r.join(' ')}! Won ${formatRand(payout)}!`;
    }
    setResultBanner(onResolveBet('Slots', bet, payout, summary));
  };

  const startBlackjack = () => {
    if (sim.money < bet) {
      setResultBanner(`Need ${formatRand(bet)} for Blackjack.`);
      return;
    }
    const deck = createShuffledDeck();
    const p = [deck.pop()!, deck.pop()!];
    const d = [deck.pop()!, deck.pop()!];
    setBjDeck(deck);
    setBjPlayer(p);
    setBjDealer(d);
    setBjBet(bet);
    setBjActive(true);
    setResultBanner(null);

    if (scoreBlackjackHand(p) === 21) {
      setBjActive(false);
      const payout = Math.round(bet * 2.5);
      setResultBanner(onResolveBet('Blackjack', bet, payout, `BLACKJACK 21! Paid ${formatRand(payout)}!`));
    }
  };

  const hitBlackjack = () => {
    if (!bjActive) return;
    const deck = [...bjDeck];
    const card = deck.pop()!;
    const nextP = [...bjPlayer, card];
    setBjDeck(deck);
    setBjPlayer(nextP);
    const total = scoreBlackjackHand(nextP);
    if (total > 21) {
      setBjActive(false);
      setResultBanner(onResolveBet('Blackjack', bjBet, 0, `Bust at ${total}! Dealer wins.`));
    }
  };

  const standBlackjack = () => {
    if (!bjActive) return;
    const deck = [...bjDeck];
    const nextD = [...bjDealer];
    while (scoreBlackjackHand(nextD) < 17 && deck.length > 0) {
      nextD.push(deck.pop()!);
    }
    setBjDealer(nextD);
    setBjActive(false);
    const pScore = scoreBlackjackHand(bjPlayer);
    const dScore = scoreBlackjackHand(nextD);
    if (dScore > 21 || pScore > dScore) {
      const payout = bjBet * 2;
      setResultBanner(
        onResolveBet('Blackjack', bjBet, payout, `You ${pScore} vs Dealer ${dScore} — YOU WIN ${formatRand(payout)}!`)
      );
    } else if (pScore === dScore) {
      setResultBanner(onResolveBet('Blackjack', bjBet, bjBet, `Push at ${pScore} — Stake returned.`));
    } else {
      setResultBanner(onResolveBet('Blackjack', bjBet, 0, `You ${pScore} vs Dealer ${dScore} — Dealer wins.`));
    }
  };

  const startPoker = () => {
    if (sim.money < bet) {
      setResultBanner(`Need ${formatRand(bet)} ante for Poker.`);
      return;
    }
    const deck = createShuffledDeck();
    setPokerHole([deck.pop()!, deck.pop()!]);
    setPokerBoard([deck.pop()!, deck.pop()!, deck.pop()!]);
    setPokerPot(bet * 4);
    setPokerActive(true);
    setResultBanner('Sipho, Kirsten & Rohan checked — Fold, Call, or Raise & Bluff!');
  };

  const resolvePoker = (move: 'fold' | 'call' | 'raise') => {
    if (!pokerActive) return;
    setPokerActive(false);
    if (move === 'fold') {
      setResultBanner(onResolveBet('Poker vs 3 AI', bet, 0, 'Folded pre-turn against the table.'));
      return;
    }
    const rankScore = (cards: CardItem[]) => {
      const counts: Record<string, number> = {};
      let high = 0;
      for (const c of cards) {
        counts[c.rank] = (counts[c.rank] ?? 0) + 1;
        high = Math.max(high, c.value);
      }
      const pairs = Object.values(counts).filter((n) => n >= 2).length;
      const trips = Object.values(counts).some((n) => n >= 3);
      return (trips ? 60 : pairs * 22) + high;
    };
    const playerStrength = rankScore([...pokerHole, ...pokerBoard]) + (move === 'raise' ? 12 : 0);
    const aiRoll = 28 + Math.floor(Math.random() * 44);
    const totalStake = move === 'raise' ? Math.min(sim.money, bet * 2) : bet;
    const potWin = move === 'raise' ? Math.round(pokerPot * 1.45) : pokerPot;
    if (playerStrength >= aiRoll) {
      setResultBanner(
        onResolveBet('Poker vs 3 AI', totalStake, potWin, `Won the pot (${formatRand(potWin)}) against Sipho, Kirsten & Rohan!`)
      );
    } else {
      setResultBanner(
        onResolveBet('Poker vs 3 AI', totalStake, 0, 'Kirsten showed Trips on the showdown — lost pot.')
      );
    }
  };

  const spinRoulette = (pickType: 'red' | 'black' | 'number') => {
    if (sim.money < bet) {
      setResultBanner(`Need ${formatRand(bet)} to spin Roulette.`);
      return;
    }
    const num = Math.floor(Math.random() * 37);
    const color = num === 0 ? 'GREEN' : RED_ROULETTE_NUMBERS.has(num) ? 'RED' : 'BLACK';
    setLastSpin({ num, color });
    let payout = 0;
    let summary = `Ball landed on ${num} (${color}).`;
    if (pickType === 'red' && color === 'RED') {
      payout = bet * 2;
      summary = `Landed ${num} RED! Won ${formatRand(payout)}!`;
    } else if (pickType === 'black' && color === 'BLACK') {
      payout = bet * 2;
      summary = `Landed ${num} BLACK! Won ${formatRand(payout)}!`;
    } else if (pickType === 'number' && num === rouletteNumberPick) {
      payout = bet * 36;
      summary = `STRAIGHT HIT ${num}!! Won ${formatRand(payout)}!`;
    }
    setResultBanner(onResolveBet('Roulette', bet, payout, summary));
  };

  const betFootball = (side: 'home' | 'draw' | 'away') => {
    if (sim.money < bet) {
      setResultBanner(`Need ${formatRand(bet)} for sports bet.`);
      return;
    }
    const fixture = FOOTBALL_FIXTURES.find((f) => f.id === selectedFixtureId) ?? FOOTBALL_FIXTURES[0];
    const roll = Math.random();
    const outcome: 'home' | 'draw' | 'away' = roll < 0.42 ? 'home' : roll < 0.68 ? 'draw' : 'away';
    const odds =
      side === 'home' ? fixture.homeOdds : side === 'draw' ? fixture.drawOdds : fixture.awayOdds;
    const scoreStr =
      outcome === 'home' ? '2-1' : outcome === 'draw' ? '1-1' : '0-2';
    const won = outcome === side;
    const payout = won ? Math.round(bet * odds) : 0;
    const label =
      side === 'home' ? fixture.homeTeam : side === 'draw' ? 'Draw' : fixture.awayTeam;
    const summary = won
      ? `${fixture.homeTeam} ${scoreStr} ${fixture.awayTeam} — Backed ${label} (${odds}x) & WON ${formatRand(payout)}!`
      : `${fixture.homeTeam} ${scoreStr} ${fixture.awayTeam} — Backed ${label}, ticket lost.`;
    setResultBanner(onResolveBet('Football Bet', bet, payout, summary));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SA Casino & Sportsbook"
      className="fixed inset-0 z-[70] bg-[#0B0D12] flex flex-col overflow-hidden"
    >
      <div className="w-full max-w-2xl mx-auto h-full bg-[#111319] sm:border-x sm:border-white/15 flex flex-col overflow-hidden text-white">
        <header className="px-3.5 pt-3 pb-2.5 border-b border-white/15 bg-[#161923] shrink-0 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-white text-xs font-extrabold shrink-0"
            >
              ← Life
            </button>
            <div className="text-center min-w-0 flex-1">
              <h2 className="text-sm sm:text-base font-extrabold tracking-tight truncate">
                {tab === 'aviator'
                  ? '✈️ AVIATOR - MonteCasino'
                  : tab === 'hilo'
                  ? '🃏 Hi-Lo Cards - MonteCasino'
                  : '🎰 Montecasino & Betway'}
              </h2>
              <p className="text-[11px] font-mono tabular-nums text-white/75 truncate">
                Wallet: <span className="text-[#4ADE80] font-bold">{formatRand(sim.money)}</span> | Chips:{' '}
                <span className="text-amber-300 font-bold">{currentChips.toLocaleString('en-ZA')}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Casino"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chip Cashier Bar */}
          <div className="flex items-center justify-between gap-2 bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 text-[10.5px]">
            <span className="text-white/60 font-semibold truncate">
              1 Chip = R{CHIP_RAND_VALUE} · Addict:{' '}
              <strong className={addiction >= 40 ? 'text-rose-400' : 'text-amber-300'}>
                {addiction}%
              </strong>
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => handleBuyChips(100)}
                className="px-2 py-1 rounded-lg bg-[#22C55E]/20 border border-[#22C55E]/40 text-[#86EFAC] font-bold"
              >
                +100 (R1k)
              </button>
              <button
                type="button"
                onClick={() => handleBuyChips(500)}
                className="px-2 py-1 rounded-lg bg-[#22C55E]/20 border border-[#22C55E]/40 text-[#86EFAC] font-bold"
              >
                +500 (R5k)
              </button>
              <button
                type="button"
                disabled={currentChips <= 0}
                onClick={handleCashOutChips}
                className="px-2 py-1 rounded-lg bg-amber-400/20 border border-amber-400/40 text-amber-200 font-bold disabled:opacity-35"
              >
                Cash Out
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 journal-scroll">
            {(
              [
                { id: 'aviator', label: '✈️ Aviator' },
                { id: 'hilo', label: '🃏 Hi-Lo' },
                { id: 'slots', label: '🎰 Slots' },
                { id: 'blackjack', label: '🃏 Blackjack' },
                { id: 'poker', label: '♠️ Poker' },
                { id: 'roulette', label: '🎡 Roulette' },
                { id: 'sports', label: '⚽ Bet' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setResultBanner(null);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  tab === t.id
                    ? t.id === 'aviator'
                      ? 'bg-[#EF4444] text-white'
                      : 'bg-amber-400 text-black'
                    : 'bg-white/10 text-white/75 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 space-y-3.5 journal-scroll">
          {resultBanner && (
            <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-400/35 text-xs font-semibold text-amber-100 flex items-center justify-between gap-2">
              <span>{resultBanner}</span>
              <button
                type="button"
                aria-label="Dismiss banner"
                onClick={() => setResultBanner(null)}
                className="w-6 h-6 rounded-full bg-black/25 hover:bg-black/45 flex items-center justify-center shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {tab === 'aviator' && (
            <AviatorGame
              walletMoney={sim.money}
              chips={currentChips}
              onDeductChips={handleDeductChips}
              onBuyChipsQuick={handleBuyChips}
              onBackToCasino={() => setTab('slots')}
              onFinishRound={({ won, betChips, payoutChips, multiplier, crashPoint, summary }) => {
                handleFinishChipRound({
                  gameLabel: `✈️ Aviator (${won ? `${multiplier.toFixed(2)}x` : `Crash ${crashPoint.toFixed(2)}x`})`,
                  won,
                  betChips,
                  payoutChips,
                  summary,
                });
              }}
            />
          )}

          {tab === 'hilo' && (
            <CasinoCardGame
              chips={currentChips}
              onDeductChips={handleDeductChips}
              onBuyChipsQuick={handleBuyChips}
              onFinishRound={({ won, betChips, payoutChips, summary }) => {
                handleFinishChipRound({
                  gameLabel: '🃏 Hi-Lo Cards',
                  won,
                  betChips,
                  payoutChips,
                  summary,
                });
              }}
            />
          )}

          {tab !== 'aviator' && tab !== 'hilo' && (
            <div className="flex items-center justify-between gap-2 bg-white/5 px-3 py-2 rounded-2xl border border-white/10">
              <span className="text-xs text-white/70 font-semibold">Stake</span>
              <div className="flex items-center gap-1.5">
                {[50, 100, 250, 500].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setBet(clampBet(amt))}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold ${
                      bet === amt ? 'bg-white text-black' : 'bg-white/10 text-white/80'
                    }`}
                  >
                    R{amt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === 'slots' && (
            <div className="space-y-3 text-center">
              <div className="grid grid-cols-3 gap-2 py-4 px-3 rounded-2xl bg-black/50 border border-amber-400/30 text-4xl">
                <div>{reels[0]}</div>
                <div>{reels[1]}</div>
                <div>{reels[2]}</div>
              </div>
              <button
                type="button"
                onClick={playSlots}
                className="w-full py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-sm"
              >
                SPIN REELS ({formatRand(bet)})
              </button>
            </div>
          )}

          {tab === 'blackjack' && (
            <div className="space-y-3">
              {bjPlayer.length > 0 && (
                <div className="p-3 rounded-2xl bg-black/45 border border-white/15 space-y-2 text-xs">
                  <div>
                    <div className="text-white/60 mb-1">
                      Dealer ({bjActive ? '?' : scoreBlackjackHand(bjDealer)})
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                      {bjDealer.map((c, idx) => (
                        <span key={idx} className="px-2 py-1 rounded bg-white text-black font-bold">
                          {bjActive && idx === 1 ? '🂠' : `${c.rank}${c.suit}`}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-1 border-t border-white/10">
                    <div className="text-amber-300 font-bold mb-1">
                      Your Hand ({scoreBlackjackHand(bjPlayer)})
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                      {bjPlayer.map((c, idx) => (
                        <span key={idx} className="px-2 py-1 rounded bg-white text-black font-bold">
                          {c.rank}{c.suit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {!bjActive ? (
                <button
                  type="button"
                  onClick={startBlackjack}
                  className="w-full py-3 rounded-full bg-white text-black font-extrabold text-sm"
                >
                  Deal Blackjack ({formatRand(bet)})
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={hitBlackjack}
                    className="py-2.5 rounded-full bg-emerald-500 text-black font-bold text-sm"
                  >
                    🃏 Hit
                  </button>
                  <button
                    type="button"
                    onClick={standBlackjack}
                    className="py-2.5 rounded-full bg-amber-400 text-black font-bold text-sm"
                  >
                    ✋ Stand
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === 'poker' && (
            <div className="space-y-3">
              <div className="text-xs text-white/70">
                3 AI Opponents: <span className="text-white font-semibold">Sipho · Kirsten · Rohan</span>
              </div>
              {pokerHole.length > 0 && (
                <div className="p-3 rounded-2xl bg-black/45 border border-white/15 space-y-2 text-xs">
                  <div>
                    <div className="text-white/60 mb-1">Flop Board (Pot: {formatRand(pokerPot)})</div>
                    <div className="flex gap-1.5">
                      {pokerBoard.map((c, i) => (
                        <span key={i} className="px-2 py-1 rounded bg-white text-black font-bold">
                          {c.rank}{c.suit}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-amber-300 font-bold mb-1">Your Hole Cards</div>
                    <div className="flex gap-1.5">
                      {pokerHole.map((c, i) => (
                        <span key={i} className="px-2 py-1 rounded bg-amber-200 text-black font-bold">
                          {c.rank}{c.suit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {!pokerActive ? (
                <button
                  type="button"
                  onClick={startPoker}
                  className="w-full py-3 rounded-full bg-white text-black font-extrabold text-sm"
                >
                  Deal Texas Hold&apos;em ({formatRand(bet)})
                </button>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => resolvePoker('fold')}
                    className="py-2.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold"
                  >
                    Fold
                  </button>
                  <button
                    type="button"
                    onClick={() => resolvePoker('call')}
                    className="py-2.5 rounded-full bg-emerald-500 text-black text-xs font-bold"
                  >
                    Call
                  </button>
                  <button
                    type="button"
                    onClick={() => resolvePoker('raise')}
                    className="py-2.5 rounded-full bg-amber-400 text-black text-xs font-bold"
                  >
                    Raise/Bluff
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === 'roulette' && (
            <div className="space-y-3">
              {lastSpin && (
                <div className="text-center py-2 rounded-2xl bg-black/45 border border-white/15 text-sm font-bold">
                  Last Spin: <span className="text-amber-300">{lastSpin.num} ({lastSpin.color})</span>
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => spinRoulette('red')}
                  className="py-3 rounded-2xl bg-red-600/80 hover:bg-red-500 font-bold text-sm"
                >
                  🔴 Bet RED (2x)
                </button>
                <button
                  type="button"
                  onClick={() => spinRoulette('black')}
                  className="py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 border border-white/20 font-bold text-sm"
                >
                  ⚫ Bet BLACK (2x)
                </button>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={36}
                  value={rouletteNumberPick}
                  onChange={(e) => setRouletteNumberPick(Math.max(0, Math.min(36, Number(e.target.value) || 0)))}
                  className="w-20 px-3 py-2 rounded-xl bg-black/50 border border-white/20 text-center font-mono text-sm"
                />
                <button
                  type="button"
                  onClick={() => spinRoulette('number')}
                  className="flex-1 py-2.5 rounded-full bg-amber-400 text-black font-bold text-xs"
                >
                  🎯 Exact Number {rouletteNumberPick} (36x)
                </button>
              </div>
            </div>
          )}

          {tab === 'sports' && (
            <div className="space-y-2.5">
              {FOOTBALL_FIXTURES.map((f) => {
                const selected = f.id === selectedFixtureId;
                return (
                  <div
                    key={f.id}
                    onClick={() => setSelectedFixtureId(f.id)}
                    className={`p-3 rounded-2xl border cursor-pointer space-y-2 ${
                      selected ? 'bg-white/10 border-amber-400/50' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold">
                        {f.homeTeam} vs {f.awayTeam}
                      </span>
                      <span className="text-[10px] text-white/55">{f.league}</span>
                    </div>
                    {selected && (
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => betFootball('home')}
                          className="py-1.5 px-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-bold"
                        >
                          Home {f.homeOdds}x
                        </button>
                        <button
                          type="button"
                          onClick={() => betFootball('draw')}
                          className="py-1.5 px-2 rounded-lg bg-white/10 border border-white/20 text-[11px] font-bold"
                        >
                          Draw {f.drawOdds}x
                        </button>
                        <button
                          type="button"
                          onClick={() => betFootball('away')}
                          className="py-1.5 px-2 rounded-lg bg-sky-500/20 border border-sky-400/40 text-[11px] font-bold"
                        >
                          Away {f.awayOdds}x
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Rehab button when addicted */}
          {addiction > 0 && (
            <div className="pt-2 border-t border-white/15 flex items-center justify-between gap-2">
              <span className="text-[11px] text-red-300">
                ⚠️ Gambling Addiction: {addiction}% (+20% every 5 plays)
              </span>
              <button
                type="button"
                disabled={sim.money < 400}
                onClick={onRehabGambling}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 ${
                  sim.money < 400
                    ? 'bg-white/5 text-white/35 cursor-not-allowed'
                    : 'bg-emerald-500 text-black'
                }`}
              >
                Rehab R400
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
