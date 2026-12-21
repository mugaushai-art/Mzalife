import React, { useState } from 'react';
import { CardItem, createShuffledDeck } from '../game/leisureAndCasino';
import { formatRand } from '../game/mylife';
import { soundFX } from '../game/sound';
import { CHIP_RAND_VALUE } from './AviatorGame';

interface CasinoCardGameProps {
  chips: number;
  onDeductChips: (chips: number) => boolean;
  onFinishRound: (opts: {
    won: boolean;
    betChips: number;
    payoutChips: number;
    summary: string;
  }) => void;
  onBuyChipsQuick: (chipsToBuy: number) => void;
}

function hiLoRankValue(card: CardItem): number {
  if (card.rank === 'A') return 14;
  if (card.rank === 'K') return 13;
  if (card.rank === 'Q') return 12;
  if (card.rank === 'J') return 11;
  return card.value;
}

function isRedSuit(suit: string): boolean {
  return suit.includes('♥') || suit.includes('♦');
}

export function computeHiLoOdds(currentCard: CardItem): {
  higherMult: number;
  lowerMult: number;
  sameMult: number;
} {
  const val = hiLoRankValue(currentCard);
  const higherCount = Math.max(0, (14 - val) * 4);
  const lowerCount = Math.max(0, (val - 2) * 4);
  const totalOther = 51;
  const higherMult =
    higherCount > 0 ? Math.min(8.5, Math.max(1.12, Number(((totalOther / higherCount) * 0.92).toFixed(2)))) : 0;
  const lowerMult =
    lowerCount > 0 ? Math.min(8.5, Math.max(1.12, Number(((totalOther / lowerCount) * 0.92).toFixed(2)))) : 0;
  return { higherMult, lowerMult, sameMult: 10.0 };
}

const CardFace: React.FC<{ card: CardItem; highlight?: 'win' | 'loss' | null }> = ({
  card,
  highlight,
}) => {
  const red = isRedSuit(card.suit);
  return (
    <div
      className={`w-[88px] h-[126px] rounded-2xl bg-white shadow-xl border-2 flex flex-col justify-between p-2.5 select-none transition-transform ${
        highlight === 'win'
          ? 'border-[#22C55E] scale-105'
          : highlight === 'loss'
          ? 'border-rose-500 scale-95'
          : 'border-white/80'
      }`}
    >
      <div className={`text-sm font-black leading-none ${red ? 'text-red-600' : 'text-zinc-900'}`}>
        {card.rank}
        <span className="ml-0.5 text-xs">{card.suit}</span>
      </div>
      <div className={`text-4xl text-center leading-none ${red ? 'text-red-600' : 'text-zinc-900'}`}>
        {card.suit}
      </div>
      <div
        className={`text-sm font-black leading-none self-end rotate-180 ${
          red ? 'text-red-600' : 'text-zinc-900'
        }`}
      >
        {card.rank}
        <span className="ml-0.5 text-xs">{card.suit}</span>
      </div>
    </div>
  );
};

export const CasinoCardGame: React.FC<CasinoCardGameProps> = ({
  chips,
  onDeductChips,
  onFinishRound,
  onBuyChipsQuick,
}) => {
  const [betInput, setBetInput] = useState('50');
  const [deck, setDeck] = useState<CardItem[]>([]);
  const [currentCard, setCurrentCard] = useState<CardItem | null>(null);
  const [lastCard, setLastCard] = useState<CardItem | null>(null);
  const [activeBet, setActiveBet] = useState(0);
  const [currentMult, setCurrentMult] = useState(1.0);
  const [streak, setStreak] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [lastOutcome, setLastOutcome] = useState<'win' | 'loss' | null>(null);

  const parsedBet = Math.max(0, Math.floor(Number(betInput.replace(/[^0-9]/g, '')) || 0));
  const potChips = Math.round(activeBet * currentMult);

  const dealStart = () => {
    if (parsedBet <= 0) {
      setStatus('Enter a chip bet greater than 0.');
      return;
    }
    if (chips < parsedBet) {
      setStatus(`Need ${parsedBet} Chips (${formatRand(parsedBet * CHIP_RAND_VALUE)}) to deal.`);
      soundFX.playWarningTone();
      return;
    }
    if (!onDeductChips(parsedBet)) return;
    const fresh = createShuffledDeck();
    const first = fresh.pop()!;
    setDeck(fresh);
    setCurrentCard(first);
    setLastCard(null);
    setActiveBet(parsedBet);
    setCurrentMult(1.0);
    setStreak(0);
    setPlaying(true);
    setLastOutcome(null);
    setStatus(`Card dealt: ${first.rank}${first.suit}. Will the next card be HIGHER, LOWER, or SAME?`);
  };

  const makeGuess = (guess: 'higher' | 'lower' | 'same') => {
    if (!playing || !currentCard) return;
    const pool = deck.length > 0 ? [...deck] : createShuffledDeck();
    const next = pool.pop()!;
    const odds = computeHiLoOdds(currentCard);
    const prevVal = hiLoRankValue(currentCard);
    const nextVal = hiLoRankValue(next);

    let hit = false;
    let factor = 1;
    if (guess === 'higher' && nextVal > prevVal) {
      hit = true;
      factor = odds.higherMult;
    } else if (guess === 'lower' && nextVal < prevVal) {
      hit = true;
      factor = odds.lowerMult;
    } else if (guess === 'same' && nextVal === prevVal) {
      hit = true;
      factor = odds.sameMult;
    }

    setDeck(pool);
    setLastCard(currentCard);
    setCurrentCard(next);

    if (hit) {
      const nextMult = Number((currentMult * factor).toFixed(2));
      const nextStreak = streak + 1;
      setCurrentMult(nextMult);
      setStreak(nextStreak);
      setLastOutcome('win');
      soundFX.playCashSound();
      setStatus(
        `✅ HIT! ${next.rank}${next.suit} (${guess.toUpperCase()})! Multiplier now ${nextMult.toFixed(2)}x — Cash Out or keep going!`
      );
    } else {
      setPlaying(false);
      setLastOutcome('loss');
      soundFX.playWarningTone();
      const summary = `Hi-Lo Bust on ${next.rank}${next.suit} (guessed ${guess.toUpperCase()} after ${currentCard.rank}${currentCard.suit}). Lost ${activeBet} Chips (${formatRand(activeBet * CHIP_RAND_VALUE)}).`;
      setStatus(`❌ Wrong! Drew ${next.rank}${next.suit}. Lost ${activeBet} Chips.`);
      onFinishRound({
        won: false,
        betChips: activeBet,
        payoutChips: 0,
        summary,
      });
    }
  };

  const cashOutPot = () => {
    if (!playing || streak === 0) return;
    setPlaying(false);
    soundFX.playCashSound();
    const summary = `Hi-Lo Cashed Out (${streak} win streak @ ${currentMult.toFixed(2)}x)! Won +${potChips} Chips (${formatRand(potChips * CHIP_RAND_VALUE)})!`;
    setStatus(`✅ ${summary}`);
    setLastOutcome('win');
    onFinishRound({
      won: true,
      betChips: activeBet,
      payoutChips: potChips,
      summary,
    });
  };

  const odds = currentCard ? computeHiLoOdds(currentCard) : null;

  return (
    <div className="space-y-3">
      {/* Felt Table */}
      <div className="rounded-3xl bg-gradient-to-b from-[#0C3526] to-[#081F17] border border-emerald-400/35 p-4 text-center space-y-3">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span className="text-emerald-200 uppercase tracking-wider">Hi-Lo Streak Cards</span>
          <span className="font-mono text-amber-300">
            Streak: {streak} · {currentMult.toFixed(2)}x
          </span>
        </div>

        <div className="flex items-center justify-center gap-4 min-h-[136px]">
          {lastCard && (
            <div className="opacity-55 scale-90">
              <div className="text-[10px] text-white/60 mb-1">Prev</div>
              <CardFace card={lastCard} />
            </div>
          )}

          {currentCard ? (
            <div>
              <div className="text-[10px] text-emerald-200 font-bold mb-1">Current Card</div>
              <CardFace card={currentCard} highlight={lastOutcome} />
            </div>
          ) : (
            <div className="w-[88px] h-[126px] rounded-2xl bg-black/35 border-2 border-dashed border-emerald-300/40 flex flex-col items-center justify-center gap-1 text-emerald-200/75">
              <span className="text-3xl">🂠</span>
              <span className="text-[10px] font-bold">Tap Deal</span>
            </div>
          )}
        </div>

        {playing && (
          <div className="text-xs font-mono font-extrabold text-amber-200">
            Current Pot: {potChips} Chips ({formatRand(potChips * CHIP_RAND_VALUE)})
          </div>
        )}
      </div>

      {status && (
        <div
          className={`p-2.5 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 ${
            lastOutcome === 'win'
              ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
              : lastOutcome === 'loss'
              ? 'bg-rose-500/15 border-rose-400/40 text-rose-100'
              : 'bg-white/5 border-white/15 text-white/85'
          }`}
        >
          <span>{status}</span>
          {!playing && chips < parsedBet && (
            <button
              type="button"
              onClick={() => onBuyChipsQuick(Math.max(100, parsedBet))}
              className="px-2.5 py-1 rounded-lg bg-[#22C55E] text-black text-[11px] font-extrabold shrink-0"
            >
              Buy Chips
            </button>
          )}
        </div>
      )}

      {!playing ? (
        <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-3 space-y-2.5">
          <div className="grid grid-cols-5 gap-1.5">
            {[10, 25, 50, 100].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setBetInput(String(amt))}
                className={`min-h-[40px] rounded-xl text-xs font-mono font-extrabold ${
                  parsedBet === amt ? 'bg-amber-400 text-black' : 'bg-white/10 text-white'
                }`}
              >
                {amt}
              </button>
            ))}
            <input
              type="text"
              inputMode="numeric"
              value={betInput}
              onChange={(e) => setBetInput(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="Bet"
              aria-label="Custom Hi-Lo bet"
              className="min-h-[40px] rounded-xl bg-black/50 border border-white/20 px-2 text-center text-xs font-mono font-bold text-white"
            />
          </div>
          <button
            type="button"
            onClick={dealStart}
            className="w-full min-h-[52px] rounded-2xl bg-[#22C55E] hover:bg-[#4ADE80] text-black font-black text-base"
          >
            🃏 DEAL HI-LO ({parsedBet} Chips · {formatRand(parsedBet * CHIP_RAND_VALUE)})
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              disabled={!odds || odds.higherMult === 0}
              onClick={() => makeGuess('higher')}
              className="min-h-[54px] rounded-2xl bg-sky-500/25 border border-sky-400/50 hover:bg-sky-500/35 text-sky-100 font-extrabold text-xs disabled:opacity-35"
            >
              <div>▲ HIGHER</div>
              <div className="font-mono text-[11px] text-sky-300">
                {odds && odds.higherMult > 0 ? `${odds.higherMult.toFixed(2)}x` : 'N/A'}
              </div>
            </button>
            <button
              type="button"
              onClick={() => makeGuess('same')}
              className="min-h-[54px] rounded-2xl bg-amber-500/20 border border-amber-400/50 hover:bg-amber-500/30 text-amber-100 font-extrabold text-xs"
            >
              <div>= SAME</div>
              <div className="font-mono text-[11px] text-amber-300">10.00x</div>
            </button>
            <button
              type="button"
              disabled={!odds || odds.lowerMult === 0}
              onClick={() => makeGuess('lower')}
              className="min-h-[54px] rounded-2xl bg-purple-500/25 border border-purple-400/50 hover:bg-purple-500/35 text-purple-100 font-extrabold text-xs disabled:opacity-35"
            >
              <div>▼ LOWER</div>
              <div className="font-mono text-[11px] text-purple-300">
                {odds && odds.lowerMult > 0 ? `${odds.lowerMult.toFixed(2)}x` : 'N/A'}
              </div>
            </button>
          </div>

          {streak > 0 && (
            <button
              type="button"
              onClick={cashOutPot}
              className="w-full min-h-[56px] rounded-2xl bg-[#22C55E] hover:bg-[#4ADE80] text-black font-black text-base animate-aviator-pulse"
            >
              💰 CASH OUT {potChips} Chips ({formatRand(potChips * CHIP_RAND_VALUE)})
            </button>
          )}
        </div>
      )}
    </div>
  );
};
