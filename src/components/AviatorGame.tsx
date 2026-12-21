import React, { useEffect, useRef, useState } from 'react';
import { formatRand } from '../game/mylife';
import { soundFX } from '../game/sound';

export const CHIP_RAND_VALUE = 10; // 1 Chip = R10

export function generateAviatorCrashPoint(rng: () => number = Math.random): number {
  const r = Math.min(0.999999, Math.max(0.000001, rng()));
  // ~4% instant crash (1.01x - 1.05x), balanced mid multipliers, rare 100x moonshot
  if (r < 0.04) {
    return Number((1.01 + (r / 0.04) * 0.04).toFixed(2));
  }
  const raw = 0.96 / (1 - r);
  return Math.min(100.0, Math.max(1.01, Number(raw.toFixed(2))));
}

export function computeAviatorMultiplier(elapsedMs: number): number {
  const sec = Math.max(0, elapsedMs / 1000);
  // Smooth exponential curve: ~1.5x at 2.8s, ~2.0x at 4.6s, ~5.0x at 10.6s, ~10x at 15.2s
  const m = Math.exp(0.151 * sec);
  return Math.min(100.0, Math.max(1.0, Number(m.toFixed(2))));
}

type AviatorPhase = 'betting' | 'waiting' | 'flying' | 'cashed_out' | 'crashed';

interface AviatorGameProps {
  walletMoney: number;
  chips: number;
  onDeductChips: (chips: number) => boolean;
  onFinishRound: (opts: {
    won: boolean;
    betChips: number;
    payoutChips: number;
    multiplier: number;
    crashPoint: number;
    summary: string;
  }) => void;
  onBuyChipsQuick: (chipsToBuy: number) => void;
  onBackToCasino: () => void;
}

const PRESET_BETS = [10, 25, 50, 100];

export const AviatorGame: React.FC<AviatorGameProps> = ({
  walletMoney,
  chips,
  onDeductChips,
  onFinishRound,
  onBuyChipsQuick,
  onBackToCasino,
}) => {
  const [phase, setPhase] = useState<AviatorPhase>('betting');
  const [betInput, setBetInput] = useState<string>('100');
  const [activeBetChips, setActiveBetChips] = useState<number>(0);
  const [countdown, setCountdown] = useState<number>(5);
  const [multiplier, setMultiplier] = useState<number>(1.0);
  const [crashPoint, setCrashPoint] = useState<number>(1.0);
  const [flightProgress, setFlightProgress] = useState<number>(0); // 0..1 visual path progress
  const [history, setHistory] = useState<number[]>([2.47, 1.32, 6.84, 1.08, 3.15, 14.2, 1.77, 2.05]);
  const [resultModal, setResultModal] = useState<{
    won: boolean;
    headline: string;
    detail: string;
    sub: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const countdownTimerRef = useRef<number | null>(null);
  const flyTimerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const crashPointRef = useRef<number>(2.0);
  const roundSettledRef = useRef<boolean>(false);
  const activeBetRef = useRef<number>(0);

  const clearTimers = () => {
    if (countdownTimerRef.current !== null) {
      window.clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    if (flyTimerRef.current !== null) {
      window.clearInterval(flyTimerRef.current);
      flyTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const parsedBet = Math.max(0, Math.floor(Number(betInput.replace(/[^0-9]/g, '')) || 0));
  const potentialWinChips = Math.round((phase === 'flying' || phase === 'cashed_out' ? activeBetChips : parsedBet) * multiplier);
  const potentialWinRand = potentialWinChips * CHIP_RAND_VALUE;

  const startFlight = () => {
    clearTimers();
    const targetCrash = generateAviatorCrashPoint();
    crashPointRef.current = targetCrash;
    setCrashPoint(targetCrash);
    setMultiplier(1.0);
    setFlightProgress(0);
    setPhase('flying');
    roundSettledRef.current = false;
    startTimeRef.current = Date.now();

    flyTimerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const liveMult = computeAviatorMultiplier(elapsed);

      if (liveMult >= crashPointRef.current) {
        // Plane flew away / crashed!
        clearTimers();
        const cp = crashPointRef.current;
        setMultiplier(cp);
        setFlightProgress(1);
        setHistory((prev) => [cp, ...prev].slice(0, 10));

        if (!roundSettledRef.current) {
          roundSettledRef.current = true;
          setPhase('crashed');
          const lostChips = activeBetRef.current;
          const summary = `FLEW AWAY at ${cp.toFixed(2)}x! Lost ${lostChips} Chips (${formatRand(lostChips * CHIP_RAND_VALUE)}).`;
          soundFX.playWarningTone();
          onFinishRound({
            won: false,
            betChips: lostChips,
            payoutChips: 0,
            multiplier: cp,
            crashPoint: cp,
            summary,
          });
          setResultModal({
            won: false,
            headline: `💥 FLEW AWAY at ${cp.toFixed(2)}x!`,
            detail: `Lost ${lostChips} Chips (${formatRand(lostChips * CHIP_RAND_VALUE)})`,
            sub: 'You waited too long. Cash out before the plane flies off next round!',
          });
        }
        return;
      }

      setMultiplier(liveMult);
      // Smoothly move plane along the diagonal sky curve (saturates nicely near 0.88 so it stays in frame)
      const norm = Math.min(0.88, 1 - Math.exp(-elapsed / 4200));
      setFlightProgress(norm);
    }, 50);
  };

  const handlePlaceBet = () => {
    setErrorMsg(null);
    if (phase !== 'betting') return;
    if (parsedBet <= 0) {
      setErrorMsg('Enter a chip bet greater than 0.');
      return;
    }
    if (chips < parsedBet) {
      setErrorMsg(
        `Not enough chips! Need ${parsedBet} Chips (${formatRand(parsedBet * CHIP_RAND_VALUE)}). Use Buy Chips above.`
      );
      soundFX.playWarningTone();
      return;
    }
    const ok = onDeductChips(parsedBet);
    if (!ok) {
      setErrorMsg('Could not place bet — check your chip balance.');
      return;
    }
    activeBetRef.current = parsedBet;
    setActiveBetChips(parsedBet);
    setResultModal(null);
    setCountdown(5);
    setMultiplier(1.0);
    setFlightProgress(0);
    setPhase('waiting');

    let secLeft = 5;
    countdownTimerRef.current = window.setInterval(() => {
      secLeft -= 1;
      if (secLeft <= 0) {
        clearTimers();
        startFlight();
      } else {
        setCountdown(secLeft);
      }
    }, 1000);
  };

  const handleCancelWaiting = () => {
    if (phase !== 'waiting') return;
    clearTimers();
    const refund = activeBetRef.current;
    activeBetRef.current = 0;
    setActiveBetChips(0);
    setPhase('betting');
    // Refund chips cleanly by recording a neutral cancel return
    onFinishRound({
      won: true,
      betChips: 0,
      payoutChips: refund,
      multiplier: 1,
      crashPoint: 1,
      summary: `Cancelled Aviator bet — refunded ${refund} Chips.`,
    });
  };

  const handleCashOut = () => {
    if (phase !== 'flying' || roundSettledRef.current) return;
    roundSettledRef.current = true;
    clearTimers();

    const lockedMult = Math.max(1.01, multiplier);
    const betPlaced = activeBetRef.current;
    const payoutChips = Math.round(betPlaced * lockedMult);
    const payoutRand = payoutChips * CHIP_RAND_VALUE;
    setPhase('cashed_out');
    setHistory((prev) => [crashPointRef.current, ...prev].slice(0, 10));
    soundFX.playCashSound();

    const summary = `Cashed out at ${lockedMult.toFixed(2)}x! Won +${payoutChips} Chips (${formatRand(payoutRand)})!`;
    onFinishRound({
      won: true,
      betChips: betPlaced,
      payoutChips,
      multiplier: lockedMult,
      crashPoint: crashPointRef.current,
      summary,
    });

    setResultModal({
      won: true,
      headline: `✅ Cashed out at ${lockedMult.toFixed(2)}x!`,
      detail: `Won +${payoutChips} Chips (${formatRand(payoutRand)})!`,
      sub: `Round would have flown away at ${crashPointRef.current.toFixed(2)}x.`,
    });
  };

  const resetForNextRound = () => {
    clearTimers();
    setResultModal(null);
    activeBetRef.current = 0;
    setActiveBetChips(0);
    setMultiplier(1.0);
    setFlightProgress(0);
    setPhase('betting');
  };

  // Visual coordinates for SVG viewBox 360 x 210
  const startX = 28;
  const startY = 176;
  const endX = phase === 'crashed' ? 395 : startX + flightProgress * 280;
  const endY = phase === 'crashed' ? -25 : startY - Math.pow(flightProgress, 1.15) * 140;
  const ctrlX = startX + (endX - startX) * 0.52;
  const ctrlY = startY - (startY - endY) * 0.14;
  const curvePath = `M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;
  const areaPath = `${curvePath} L ${endX} ${startY} L ${startX} ${startY} Z`;

  const skyBg =
    phase === 'crashed'
      ? 'from-[#2A090F] via-[#1B070B] to-[#0D0A10]'
      : multiplier >= 10
      ? 'from-[#2C1457] via-[#1B1040] to-[#0B0D18]'
      : multiplier >= 2.5
      ? 'from-[#1B1848] via-[#121633] to-[#090D16]'
      : 'from-[#0E1E3A] via-[#0B1529] to-[#080C15]';

  const multColor =
    phase === 'crashed'
      ? 'text-rose-400'
      : phase === 'cashed_out'
      ? 'text-[#4ADE80]'
      : multiplier >= 10
      ? 'text-amber-300'
      : multiplier >= 2.5
      ? 'text-purple-300'
      : 'text-white';

  return (
    <div className="space-y-3 relative">
      {/* Recent Crash History Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
        <span className="text-[10px] font-bold uppercase tracking-wider text-white/50 shrink-0 mr-1">
          Recent:
        </span>
        {history.map((h, idx) => (
          <span
            key={`${h}_${idx}`}
            className={`px-2 py-0.5 rounded-full text-[10.5px] font-mono font-bold shrink-0 border ${
              h >= 10
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                : h >= 2
                ? 'bg-purple-500/20 border-purple-400/40 text-purple-200'
                : 'bg-sky-500/15 border-sky-400/35 text-sky-200'
            }`}
          >
            {h.toFixed(2)}x
          </span>
        ))}
      </div>

      {/* Main Animated Sky + Runway + Red Plane Stage */}
      <div
        className={`relative rounded-3xl overflow-hidden border ${
          phase === 'crashed'
            ? 'border-rose-500/60'
            : phase === 'cashed_out'
            ? 'border-[#22C55E]/60'
            : 'border-white/15'
        } bg-gradient-to-b ${skyBg} transition-colors duration-700 h-[230px] select-none`}
      >
        {/* Subtle Stars / Grid */}
        <svg
          viewBox="0 0 360 210"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="aviatorTrailFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={phase === 'cashed_out' ? '#22C55E' : '#EF4444'} stopOpacity="0.45" />
              <stop offset="100%" stopColor={phase === 'cashed_out' ? '#22C55E' : '#EF4444'} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal altitude grid lines */}
          {[45, 90, 135].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="360"
              y2={y}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="4 6"
            />
          ))}

          {/* Drifting cloud shapes */}
          <g className={phase === 'flying' ? 'animate-cloud-track' : ''} opacity="0.22">
            <ellipse cx="75" cy="48" rx="34" ry="12" fill="#94A3B8" />
            <ellipse cx="95" cy="43" rx="22" ry="10" fill="#CBD5E1" />
            <ellipse cx="265" cy="68" rx="40" ry="13" fill="#94A3B8" />
            <ellipse cx="290" cy="63" rx="24" ry="10" fill="#CBD5E1" />
            <ellipse cx="180" cy="30" rx="26" ry="9" fill="#64748B" />
          </g>

          {/* Runway strip */}
          <rect x="0" y="176" width="360" height="34" fill="#0F172A" />
          <line x1="0" y1="176" x2="360" y2="176" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          {[18, 52, 86, 120, 154, 188, 222, 256, 290, 324].map((x) => (
            <rect key={x} x={x} y="189" width="18" height="3.5" rx="1.5" fill="rgba(250,204,21,0.55)" />
          ))}

          {/* Glowing red flight path area & line */}
          {(phase === 'flying' || phase === 'cashed_out') && flightProgress > 0.01 && (
            <>
              <path d={areaPath} fill="url(#aviatorTrailFill)" />
              <path
                d={curvePath}
                fill="none"
                stroke={phase === 'cashed_out' ? '#22C55E' : '#EF4444'}
                strokeWidth="4"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Animated Red Aviator Plane */}
          {phase !== 'waiting' && (
            <g
              transform={`translate(${endX}, ${endY})`}
              className={phase === 'flying' ? 'transition-transform duration-75 ease-linear' : ''}
            >
              <g className={phase === 'flying' ? 'animate-aviator-bob' : ''} style={{ transform: 'rotate(-16deg)' }}>
                {/* Exhaust flame */}
                {phase === 'flying' && (
                  <polygon points="-22,0 -34,-5 -31,0 -35,5" fill="#FACC15" opacity="0.9" />
                )}
                {/* Wing & Fuselage */}
                <path
                  d="M-20,3 L-8,-3 L18,-2 C25,-1 27,2 25,4 L18,6 L-18,7 Z"
                  fill="#EF4444"
                  stroke="#FCA5A5"
                  strokeWidth="1"
                />
                {/* Tail fin */}
                <path d="M-20,3 L-25,-9 L-14,-4 L-12,3 Z" fill="#DC2626" />
                {/* Upper wing */}
                <path d="M-6,-2 L4,-11 L11,-9 L3,-1 Z" fill="#B91C1C" />
                {/* Cockpit */}
                <ellipse cx="9" cy="0" rx="5.5" ry="2.6" fill="#E0F2FE" />
                {/* Spinning nose propeller */}
                <rect x="25" y="-8" width="2.4" height="17" rx="1.2" fill="#FFFFFF" opacity={phase === 'flying' ? '0.85' : '0.45'} />
              </g>
            </g>
          )}
        </svg>

        {/* Center Multiplier & Status Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-3">
          {phase === 'waiting' && (
            <div className="text-center space-y-1.5 bg-black/55 px-5 py-3 rounded-2xl border border-amber-400/40 backdrop-blur-sm">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Waiting for next round...
              </div>
              <div className="text-5xl font-mono font-black text-white tabular-nums">
                {countdown}
              </div>
              <div className="text-[11px] text-white/75 font-semibold">
                Bet Locked: {activeBetChips} Chips ({formatRand(activeBetChips * CHIP_RAND_VALUE)})
              </div>
            </div>
          )}

          {phase === 'betting' && (
            <div className="text-center space-y-1 bg-black/45 px-5 py-3 rounded-2xl border border-white/15 backdrop-blur-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Ready for Takeoff
              </div>
              <div className="text-4xl font-mono font-black text-white tabular-nums">1.00x</div>
              <div className="text-[11px] text-white/70">Place your bet below & cash out before it flies away!</div>
            </div>
          )}

          {(phase === 'flying' || phase === 'cashed_out' || phase === 'crashed') && (
            <div className="text-center">
              {phase === 'crashed' && (
                <div className="text-xs font-black uppercase tracking-widest text-rose-300 bg-rose-950/80 border border-rose-400/50 rounded-full px-3 py-0.5 inline-block mb-1">
                  FLEW AWAY!
                </div>
              )}
              {phase === 'cashed_out' && (
                <div className="text-xs font-black uppercase tracking-widest text-emerald-200 bg-emerald-950/80 border border-emerald-400/50 rounded-full px-3 py-0.5 inline-block mb-1">
                  CASHED OUT!
                </div>
              )}
              <div
                className={`text-6xl font-mono font-black tabular-nums drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] ${multColor}`}
              >
                {multiplier.toFixed(2)}x
              </div>
              <div className="mt-1 inline-block px-3 py-1 rounded-full bg-black/60 border border-white/15 text-xs font-mono font-bold tabular-nums text-white/95">
                {phase === 'crashed'
                  ? `Lost ${activeBetChips} Chips (${formatRand(activeBetChips * CHIP_RAND_VALUE)})`
                  : `Potential Win: ${formatRand(potentialWinRand)} (${potentialWinChips} Chips)`}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Inline Error / Low Chips helper */}
      {errorMsg && (
        <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs font-semibold text-rose-200 flex items-center justify-between gap-2">
          <span>{errorMsg}</span>
          {chips < parsedBet && walletMoney >= parsedBet * CHIP_RAND_VALUE && (
            <button
              type="button"
              onClick={() => {
                onBuyChipsQuick(Math.max(100, parsedBet));
                setErrorMsg(null);
              }}
              className="px-2.5 py-1 rounded-lg bg-[#22C55E] text-black text-[11px] font-extrabold whitespace-nowrap shrink-0"
            >
              Buy {Math.max(100, parsedBet)} Chips
            </button>
          )}
        </div>
      )}

      {/* Bet Selector & Custom Amount */}
      <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-bold text-white/75">Bet (Chips) · 1 Chip = R{CHIP_RAND_VALUE}</span>
          <span className="font-mono font-bold text-[#22C55E] tabular-nums">
            = {formatRand(parsedBet * CHIP_RAND_VALUE)}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {PRESET_BETS.map((amt) => (
            <button
              key={amt}
              type="button"
              disabled={phase !== 'betting'}
              onClick={() => {
                setBetInput(String(amt));
                setErrorMsg(null);
              }}
              className={`min-h-[40px] rounded-xl text-xs font-mono font-extrabold transition-colors disabled:opacity-40 ${
                parsedBet === amt
                  ? 'bg-amber-400 text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {amt}
            </button>
          ))}
          <input
            type="text"
            inputMode="numeric"
            disabled={phase !== 'betting'}
            value={betInput}
            onChange={(e) => {
              setBetInput(e.target.value.replace(/[^0-9]/g, ''));
              setErrorMsg(null);
            }}
            placeholder="Custom"
            aria-label="Custom chip bet"
            className="min-h-[40px] rounded-xl bg-black/50 border border-white/20 px-2 text-center text-xs font-mono font-bold text-white disabled:opacity-40"
          />
        </div>

        {/* BIG Primary Action Button */}
        {phase === 'betting' && (
          <button
            type="button"
            onClick={handlePlaceBet}
            className="w-full min-h-[58px] rounded-2xl bg-[#EF4444] hover:bg-[#F87171] text-white font-black text-lg tracking-wide shadow-lg transition-colors"
          >
            ✈️ PLACE BET — {parsedBet} Chips ({formatRand(parsedBet * CHIP_RAND_VALUE)})
          </button>
        )}

        {phase === 'waiting' && (
          <button
            type="button"
            onClick={handleCancelWaiting}
            className="w-full min-h-[58px] rounded-2xl bg-amber-500/20 border border-amber-400/50 hover:bg-amber-500/30 text-amber-200 font-extrabold text-sm"
          >
            ⏳ Waiting... {countdown}s (Tap to Cancel & Refund {activeBetChips} Chips)
          </button>
        )}

        {phase === 'flying' && (
          <button
            type="button"
            onClick={handleCashOut}
            className="w-full min-h-[68px] rounded-2xl bg-[#22C55E] hover:bg-[#4ADE80] text-black font-black text-xl tracking-tight animate-aviator-pulse transition-colors"
          >
            💰 CASH OUT — {formatRand(potentialWinRand)} ({potentialWinChips} Chips)
          </button>
        )}

        {(phase === 'cashed_out' || phase === 'crashed') && (
          <button
            type="button"
            onClick={resetForNextRound}
            className="w-full min-h-[56px] rounded-2xl bg-white text-black font-black text-base hover:bg-white/90"
          >
            ✈️ Fly Next Round
          </button>
        )}
      </div>

      {/* Round Result Popup */}
      {resultModal && (
        <div className="rounded-2xl border p-4 space-y-3 text-center animate-choice-slide-up bg-[#141720] border-white/20">
          <div
            className={`text-lg font-black ${resultModal.won ? 'text-[#4ADE80]' : 'text-rose-400'}`}
          >
            {resultModal.headline}
          </div>
          <div className="text-sm font-mono font-extrabold text-white">{resultModal.detail}</div>
          <p className="text-xs text-white/65">{resultModal.sub}</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={resetForNextRound}
              className="min-h-[44px] rounded-xl bg-[#22C55E] text-black font-extrabold text-xs"
            >
              Play Again
            </button>
            <button
              type="button"
              onClick={onBackToCasino}
              className="min-h-[44px] rounded-xl border border-white/25 text-white font-bold text-xs hover:bg-white/10"
            >
              Back to Casino
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
