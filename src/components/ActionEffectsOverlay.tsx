import React, { useEffect, useState } from 'react';
import { soundFX } from '../game/sound';

export type ActionEffectType =
  | 'shoot'
  | 'scream'
  | 'punch'
  | 'success'
  | 'fail'
  | 'cash'
  | 'click'
  | 'popup';

export interface ActionEffectOptions {
  gender?: string;
}

interface SparkItem {
  id: string;
  dx: number;
  dy: number;
  color: string;
  size: number;
}

interface ActiveEffectsState {
  gunFlashId: number | null;
  vignetteId: number | null;
  sparks: SparkItem[];
  scream: { id: number; text: string } | null;
  punchId: number | null;
  redFlashId: number | null;
}

const FIREWORK_COLORS = ['#FFD700', '#FF4500', '#FF0000', '#FFFF00', '#FFFFFF'];
const CONFETTI_COLORS = ['#22C55E', '#FFD700', '#4ADE80', '#FACC15'];
const SCREAM_LINES = [
  '😱 AAAAAH! HELP! THIEF!',
  "😱 SCREAMS! 'SOMEBODY HELP!'",
  "😱 'MY BAG! MY BAG!'",
];

type EffectListener = (type: ActionEffectType, opts?: ActionEffectOptions) => void;
const listeners = new Set<EffectListener>();

function applyShellShake(mode: 'big' | 'small') {
  if (typeof window === 'undefined') return;
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const shell = document.getElementById('mzansi-app-shell');
    if (!shell) return;
    const cls = mode === 'big' ? 'app-shake' : 'app-shake-small';
    shell.classList.remove('app-shake', 'app-shake-small');
    // Force reflow so rapid shots retrigger shake cleanly
    void shell.offsetWidth;
    shell.classList.add(cls);
    window.setTimeout(() => {
      shell.classList.remove(cls);
    }, mode === 'big' ? 320 : 240);
  } catch {
    // ignore DOM errors
  }
}

export function triggerEffect(type: ActionEffectType, opts?: ActionEffectOptions) {
  soundFX.ensureAudio();
  if (type === 'shoot') {
    soundFX.playGunshot();
    applyShellShake('big');
  } else if (type === 'scream') {
    soundFX.playScream(opts?.gender);
    applyShellShake('small');
  } else if (type === 'punch') {
    soundFX.playPunch();
    applyShellShake('small');
  } else if (type === 'success') {
    soundFX.playSuccess();
  } else if (type === 'fail') {
    soundFX.playFail();
  } else if (type === 'cash') {
    soundFX.playCash();
  } else if (type === 'click') {
    soundFX.playClick();
  } else if (type === 'popup') {
    soundFX.playPopup();
  }

  listeners.forEach((fn) => {
    try {
      fn(type, opts);
    } catch {
      // keep other listeners alive
    }
  });
}

function makeSparks(count: number, colors: string[], minDist: number, maxDist: number, size: number): SparkItem[] {
  const stamp = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  return Array.from({ length: count }, (_, idx) => {
    const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.35;
    const dist = minDist + Math.random() * (maxDist - minDist);
    return {
      id: `${stamp}_${idx}`,
      dx: Math.round(Math.cos(angle) * dist),
      dy: Math.round(Math.sin(angle) * dist),
      color: colors[idx % colors.length],
      size,
    };
  });
}

export const ActionEffectsOverlay: React.FC = () => {
  const [fx, setFx] = useState<ActiveEffectsState>({
    gunFlashId: null,
    vignetteId: null,
    sparks: [],
    scream: null,
    punchId: null,
    redFlashId: null,
  });

  useEffect(() => {
    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
    };

    const handle: EffectListener = (type) => {
      const now = Date.now() + Math.floor(Math.random() * 1000);
      if (type === 'shoot') {
        const sparks = makeSparks(24, FIREWORK_COLORS, 80, 220, 6);
        setFx((prev) => ({
          ...prev,
          gunFlashId: now,
          vignetteId: now,
          sparks: [...prev.sparks.slice(-24), ...sparks],
        }));
        schedule(() => {
          setFx((prev) => ({ ...prev, gunFlashId: prev.gunFlashId === now ? null : prev.gunFlashId }));
        }, 260);
        schedule(() => {
          setFx((prev) => ({ ...prev, vignetteId: prev.vignetteId === now ? null : prev.vignetteId }));
        }, 420);
        schedule(() => {
          const ids = new Set(sparks.map((s) => s.id));
          setFx((prev) => ({ ...prev, sparks: prev.sparks.filter((s) => !ids.has(s.id)) }));
        }, 600);
      } else if (type === 'scream') {
        const line = SCREAM_LINES[Math.floor(Math.random() * SCREAM_LINES.length)];
        setFx((prev) => ({ ...prev, scream: { id: now, text: line }, redFlashId: now }));
        schedule(() => {
          setFx((prev) => ({ ...prev, redFlashId: prev.redFlashId === now ? null : prev.redFlashId }));
        }, 220);
        schedule(() => {
          setFx((prev) => ({ ...prev, scream: prev.scream?.id === now ? null : prev.scream }));
        }, 920);
      } else if (type === 'punch') {
        setFx((prev) => ({ ...prev, punchId: now }));
        schedule(() => {
          setFx((prev) => ({ ...prev, punchId: prev.punchId === now ? null : prev.punchId }));
        }, 380);
      } else if (type === 'success') {
        const confetti = makeSparks(12, CONFETTI_COLORS, 60, 150, 7);
        setFx((prev) => ({ ...prev, sparks: [...prev.sparks.slice(-24), ...confetti] }));
        schedule(() => {
          const ids = new Set(confetti.map((s) => s.id));
          setFx((prev) => ({ ...prev, sparks: prev.sparks.filter((s) => !ids.has(s.id)) }));
        }, 600);
      } else if (type === 'fail') {
        setFx((prev) => ({ ...prev, redFlashId: now }));
        schedule(() => {
          setFx((prev) => ({ ...prev, redFlashId: prev.redFlashId === now ? null : prev.redFlashId }));
        }, 220);
      }
    };

    listeners.add(handle);
    return () => {
      listeners.delete(handle);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <>
      {/* Full-screen red-hot radial muzzle flash + gun + BANG! */}
      {fx.gunFlashId !== null && (
        <div
          id="gun-flash"
          key={`gf_${fx.gunFlashId}`}
          aria-hidden="true"
          className="fixed inset-0 z-[200] pointer-events-none flex flex-col items-center justify-center animate-gun-flash"
          style={{
            background:
              'radial-gradient(circle at center, rgba(255,255,0,0.92) 0%, rgba(255,140,0,0.85) 28%, rgba(255,0,0,0.72) 58%, rgba(255,0,0,0) 100%)',
          }}
        >
          <div className="flex flex-col items-center animate-bang-pop">
            <span className="text-[80px] leading-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.7)]">
              🔫
            </span>
            <span
              className="text-[28px] font-black tracking-wider text-white mt-1"
              style={{
                textShadow:
                  '-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000, 0 4px 10px rgba(0,0,0,0.8)',
              }}
            >
              BANG!
            </span>
          </div>
        </div>
      )}

      {/* Red inset vignette for gunshots (400ms) */}
      {fx.vignetteId !== null && (
        <div
          id="red-vignette"
          key={`rv_${fx.vignetteId}`}
          aria-hidden="true"
          className="fixed inset-0 z-[199] pointer-events-none animate-red-vignette"
          style={{
            boxShadow: 'inset 0 0 90px 30px rgba(239, 68, 68, 0.85)',
          }}
        />
      )}

      {/* Light red flash for scream / fail (200ms) */}
      {fx.redFlashId !== null && (
        <div
          key={`rf_${fx.redFlashId}`}
          aria-hidden="true"
          className="fixed inset-0 z-[198] pointer-events-none bg-[#EF4444] animate-red-flash"
        />
      )}

      {/* Fireworks / success confetti sparks (auto-cleaned after 600ms) */}
      {fx.sparks.length > 0 && (
        <div aria-hidden="true" className="fixed inset-0 z-[200] pointer-events-none overflow-hidden">
          {fx.sparks.map((spark) => (
            <span
              key={spark.id}
              className="spark absolute left-1/2 top-1/2 rounded-full animate-spark-fly"
              style={
                {
                  width: `${spark.size}px`,
                  height: `${spark.size}px`,
                  backgroundColor: spark.color,
                  boxShadow: `0 0 8px ${spark.color}`,
                  '--dx': `${spark.dx}px`,
                  '--dy': `${spark.dy}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Robbery scream bubble + shaking face */}
      {fx.scream && (
        <div
          key={`sc_${fx.scream.id}`}
          aria-hidden="true"
          className="fixed inset-0 z-[201] pointer-events-none flex flex-col items-center justify-center px-6"
        >
          <div className="flex flex-col items-center animate-scream-bubble">
            <span className="text-[60px] leading-none mb-2 animate-scream-icon drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
              😱
            </span>
            <div
              id="scream-bubble"
              className="rounded-2xl bg-white border-[3px] border-[#EF4444] px-4 py-2.5 shadow-2xl text-[15px] font-black text-[#991B1B] text-center max-w-[290px]"
            >
              {fx.scream.text}
            </div>
          </div>
        </div>
      )}

      {/* Punch hit pop */}
      {fx.punchId !== null && (
        <div
          key={`pn_${fx.punchId}`}
          aria-hidden="true"
          className="fixed inset-0 z-[200] pointer-events-none flex items-center justify-center"
        >
          <span className="text-[40px] leading-none animate-punch-pop drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]">
            💥
          </span>
        </div>
      )}
    </>
  );
};
