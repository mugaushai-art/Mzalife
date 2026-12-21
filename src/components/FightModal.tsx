import React, { useEffect, useRef } from 'react';
import {
  FightMoveId,
  FightSession,
  WeaponDef,
} from '../game/streetWorld';
import { formatRand } from '../game/mylife';

interface FightModalProps {
  playerName: string;
  session: FightSession;
  equippedWeapon: WeaponDef;
  hasGang: boolean;
  onMove: (move: FightMoveId) => void;
  onFinishFight: () => void;
}

export const FightModal: React.FC<FightModalProps> = ({
  playerName,
  session,
  equippedWeapon,
  hasGang,
  onMove,
  onFinishFight,
}) => {
  const logEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [session.logs]);

  const playerPct = Math.max(0, Math.min(100, Math.round((session.playerHealth / session.playerMaxHealth) * 100)));
  const oppPct = Math.max(0, Math.min(100, Math.round((session.opponent.health / session.opponent.maxHealth) * 100)));

  const hasCarriedWeapon = equippedWeapon.id !== 'fists';

  const resultBanner =
    session.outcome === 'killed'
      ? { title: '💀 OPPONENT KILLED!', color: 'text-[#F87171]', sub: `Dropped ${formatRand(session.opponent.cashDrop)} · Police Risk!` }
      : session.outcome === 'win'
      ? { title: '🏆 YOU WON THE FIGHT!', color: 'text-[#4ADE80]', sub: `+${session.opponent.streetGain} Street Cred · Looted ${formatRand(session.opponent.cashDrop)}` }
      : session.outcome === 'escaped'
      ? { title: '🏃 YOU ESCAPED!', color: 'text-[#60A5FA]', sub: 'You got away before things got worse.' }
      : session.outcome === 'lose'
      ? { title: '🏥 KNOCKED OUT!', color: 'text-[#F87171]', sub: 'Health -40 · Happiness -30 · Sent to Hospital' }
      : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Turn-Based Fight"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md"
    >
      <div className="w-full max-w-md max-h-[92dvh] rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white animate-choice-slide-up">
        {/* HEADER */}
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 text-center space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#F87171]">
            {session.opponent.isGangWar ? '🔥 GANG WAR FIGHT' : '🥊 STREET FIGHT'} · ROUND {session.round}
          </div>
          <p className="text-xs text-white/75">{session.reason}</p>
        </header>

        {/* FIGHTERS + HEALTH BARS */}
        <div className="px-5 py-3.5 border-b border-white/15 shrink-0 space-y-3 bg-white/[0.03]">
          <div className="grid grid-cols-2 gap-3">
            {/* PLAYER */}
            <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="truncate">{playerName.split(' ')[0]}</span>
                <span className="font-mono text-[#4ADE80] tabular-nums">
                  {session.playerHealth}/{session.playerMaxHealth}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    playerPct > 50 ? 'bg-[#22C55E]' : playerPct > 25 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'
                  }`}
                  style={{ width: `${playerPct}%` }}
                />
              </div>
              <div className="text-[10.5px] text-white/60 truncate">
                {equippedWeapon.emoji} {equippedWeapon.name}
                {hasGang ? ' · 😈 Gang' : ''}
              </div>
            </div>

            {/* OPPONENT */}
            <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="truncate">
                  {session.opponent.emoji} {session.opponent.name}
                </span>
                <span className="font-mono text-[#F87171] tabular-nums">
                  {session.opponent.health}/{session.opponent.maxHealth}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#EF4444] transition-all duration-300"
                  style={{ width: `${oppPct}%` }}
                />
              </div>
              <div className="text-[10.5px] text-white/60 truncate">{session.opponent.role}</div>
            </div>
          </div>

          {resultBanner && (
            <div className="rounded-2xl bg-black/55 border border-white/20 p-3 text-center space-y-0.5">
              <div className={`text-sm font-extrabold ${resultBanner.color}`}>{resultBanner.title}</div>
              <div className="text-[11.5px] text-white/80">{resultBanner.sub}</div>
            </div>
          )}
        </div>

        {/* SCROLLING FIGHT LOG */}
        <div className="flex-1 min-h-[140px] max-h-56 overflow-y-auto px-5 py-3 space-y-1.5 journal-scroll">
          {session.logs.map((line, i) => {
            const isEnemyHit = line.includes('He ') || line.includes('MISSED — slammed') || line.includes('knocked down');
            const isGoodHit = line.includes('You ') || line.includes('gang boys') || line.includes('CRITICAL');
            return (
              <div
                key={`${i}_${line.slice(0, 12)}`}
                className={`text-xs leading-snug py-1 border-b border-white/[0.07] last:border-b-0 ${
                  isEnemyHit
                    ? 'text-[#FCA5A5]'
                    : isGoodHit
                    ? 'text-[#86EFAC]'
                    : 'text-white/85'
                }`}
              >
                {line}
              </div>
            );
          })}
          <div ref={logEndRef} />
        </div>

        {/* MOVE BUTTONS OR CONTINUE */}
        <footer className="px-5 py-3.5 border-t border-white/15 shrink-0 bg-[#0D0D12]">
          {session.finished ? (
            <button
              type="button"
              onClick={onFinishFight}
              className="w-full rounded-full bg-white text-[#111111] hover:bg-white/90 py-3 px-5 text-xs font-extrabold active:scale-[0.98] transition-all"
            >
              Finish & Continue
            </button>
          ) : (
            <div className="space-y-2">
              <div className="text-[11px] font-semibold text-white/60 text-center">Choose Your Move:</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onMove('punch')}
                  className="rounded-2xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 py-2.5 px-3 text-left active:scale-[0.98] transition-all"
                >
                  <div className="text-xs font-bold">👊 Punch</div>
                  <div className="text-[10px] text-white/60">10–20 dmg · 80% hit</div>
                </button>
                <button
                  type="button"
                  onClick={() => onMove('kick')}
                  className="rounded-2xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 py-2.5 px-3 text-left active:scale-[0.98] transition-all"
                >
                  <div className="text-xs font-bold">🦵 Kick</div>
                  <div className="text-[10px] text-white/60">15–25 dmg · 60% hit</div>
                </button>
                <button
                  type="button"
                  onClick={() => onMove('tackle')}
                  className="rounded-2xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 py-2.5 px-3 text-left active:scale-[0.98] transition-all"
                >
                  <div className="text-xs font-bold">🤼 Tackle</div>
                  <div className="text-[10px] text-white/60">20–30 dmg · 50% hit</div>
                </button>
                <button
                  type="button"
                  onClick={() => onMove('block')}
                  className="rounded-2xl bg-[#3B82F6]/20 hover:bg-[#3B82F6]/30 border border-[#60A5FA]/35 py-2.5 px-3 text-left active:scale-[0.98] transition-all"
                >
                  <div className="text-xs font-bold">🛡️ Block</div>
                  <div className="text-[10px] text-white/70">0 dmg taken · Heal +5</div>
                </button>
              </div>

              <div className={`grid gap-2 ${hasCarriedWeapon ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {hasCarriedWeapon && (
                  <button
                    type="button"
                    onClick={() => onMove('weapon')}
                    className="rounded-2xl bg-[#EF4444]/25 hover:bg-[#EF4444]/35 border border-[#F87171]/45 py-2.5 px-3 text-left active:scale-[0.98] transition-all"
                  >
                    <div className="text-xs font-bold">
                      {equippedWeapon.emoji} Use {equippedWeapon.name}
                    </div>
                    <div className="text-[10px] text-[#FCA5A5]">
                      +{equippedWeapon.bonusDamage} dmg · {equippedWeapon.killChance}% kill
                    </div>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onMove('run')}
                  className="rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 py-2.5 px-3 text-center active:scale-[0.98] transition-all"
                >
                  <div className="text-xs font-bold">🏃 Run Away</div>
                  <div className="text-[10px] text-white/60">70% escape chance</div>
                </button>
              </div>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};
