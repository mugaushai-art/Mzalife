import React from 'react';
import { X } from 'lucide-react';
import { SA_WEAPONS, WeaponDef, WeaponId } from '../game/streetWorld';
import { formatRand, SimState } from '../game/mylife';

interface WeaponsShopModalProps {
  sim: SimState;
  onBuyOrEquip: (weapon: WeaponDef) => void;
  onClose: () => void;
}

export const WeaponsShopModal: React.FC<WeaponsShopModalProps> = ({
  sim,
  onBuyOrEquip,
  onClose,
}) => {
  const owned = new Set<WeaponId>(['fists', ...(sim.ownedWeapons ?? [])]);
  const equippedId = sim.equippedWeapon ?? 'fists';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Weapons Shop"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white animate-choice-slide-up"
      >
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-bold tracking-tight">🔪 Weapons Shop</h2>
            <p className="text-[11px] text-white/60">
              Buy, carry & equip weapons to use inside fights · Balance:{' '}
              <span className="text-[#4ADE80] font-mono font-bold">{formatRand(sim.money)}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-full bg-white/10 border border-white/20 text-white/80 hover:text-white flex items-center justify-center shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-3 divide-y divide-white/10 journal-scroll">
          {SA_WEAPONS.map((w) => {
            const isOwned = owned.has(w.id);
            const isEquipped = equippedId === w.id;
            const canAfford = sim.money >= w.price;

            return (
              <div key={w.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-lg leading-none" aria-hidden="true">
                      {w.emoji}
                    </span>
                    <span className="text-sm font-bold">{w.name}</span>
                    {w.illegal && (
                      <span className="text-[10px] font-bold text-[#F87171] uppercase">Illegal</span>
                    )}
                  </div>
                  <p className="text-[11.5px] text-white/70">{w.description}</p>
                  <div className="text-[11px] font-mono tabular-nums flex flex-wrap gap-2.5 pt-0.5">
                    <span className="text-[#4ADE80] font-bold">
                      {w.price === 0 ? 'Free' : formatRand(w.price)}
                    </span>
                    <span className="text-white/60">
                      {w.bonusDamage === 0 ? 'Normal dmg' : `+${w.bonusDamage} dmg`}
                    </span>
                    {w.killChance > 0 && (
                      <span className="text-[#FCA5A5]">{w.killChance}% kill</span>
                    )}
                    {w.policeRiskAfter > 0 && (
                      <span className="text-[#FBBF24]">{w.policeRiskAfter}% SAPS risk</span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isEquipped || (!isOwned && !canAfford)}
                  onClick={() => onBuyOrEquip(w)}
                  className={`min-h-[36px] px-3.5 rounded-full text-xs font-bold shrink-0 transition-colors ${
                    isEquipped
                      ? 'bg-[#22C55E]/20 border border-[#4ADE80]/45 text-[#4ADE80] cursor-default'
                      : isOwned
                      ? 'bg-white/12 hover:bg-white/25 border border-white/25 text-white'
                      : canAfford
                      ? 'bg-white text-[#111111] hover:bg-white/90'
                      : 'bg-white/5 border border-white/15 text-white/35 cursor-not-allowed'
                  }`}
                >
                  {isEquipped ? 'Equipped' : isOwned ? 'Equip' : 'Buy'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
