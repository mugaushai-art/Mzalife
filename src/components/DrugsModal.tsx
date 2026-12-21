import React from 'react';
import { X } from 'lucide-react';
import { DrugDef, DrugId, SA_DRUGS } from '../game/streetWorld';
import { formatRand, SimState } from '../game/mylife';
import { getTuckQty } from '../game/tuckShopAndStash';

interface DrugsModalProps {
  sim: SimState;
  onBuyDrug: (drug: DrugDef) => void;
  onUseDrug: (drug: DrugDef) => void;
  onSellDrug: (drug: DrugDef) => void;
  onTriggerDrugStory: () => void;
  onRehab: () => void;
  onOpenHome?: () => void;
  onOpenTuckShop?: () => void;
  onClose: () => void;
}

export const DrugsModal: React.FC<DrugsModalProps> = ({
  sim,
  onBuyDrug,
  onSellDrug,
  onTriggerDrugStory,
  onRehab,
  onOpenHome,
  onOpenTuckShop,
  onClose,
}) => {
  const stash: Record<DrugId, number> = {
    weed: Number((sim.drugStash?.weed ?? 0).toFixed(2)),
    lean: sim.drugStash?.lean ?? 0,
    mandrax: sim.drugStash?.mandrax ?? 0,
    tik: sim.drugStash?.tik ?? 0,
    nyaope: sim.drugStash?.nyaope ?? 0,
    pills: sim.drugStash?.pills ?? 0,
    coke: sim.drugStash?.coke ?? 0,
  };
  const drugAddiction = sim.drugAddiction ?? 0;
  const papers = getTuckQty(sim, 'rolling_papers');
  const lighters = getTuckQty(sim, 'matches_lighter');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Drugs & Street Stash"
      className="fixed inset-0 z-[70] bg-[#0B0D12] flex flex-col overflow-hidden"
    >
      <div className="w-full max-w-2xl mx-auto h-full bg-[#111319] sm:border-x sm:border-white/15 flex flex-col overflow-hidden text-white">
        <header className="px-3.5 py-3 border-b border-white/15 bg-[#161923] shrink-0 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-white text-xs font-extrabold shrink-0"
          >
            ← Life
          </button>
          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm sm:text-base font-extrabold truncate">💊 Street Plug & Stash</h2>
            <p className="text-[11px] text-white/65 tabular-nums truncate">
              Addiction:{' '}
              <span className={drugAddiction >= 50 ? 'text-[#F87171] font-bold' : 'text-[#FBBF24] font-bold'}>
                {drugAddiction}%
              </span>{' '}
              · Cash: <span className="font-mono font-bold text-[#4ADE80]">{formatRand(sim.money)}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 space-y-3 journal-scroll">
          {/* Important notice: Drugs go to HOME STASH */}
          <div className="rounded-2xl bg-purple-500/12 border border-purple-400/35 p-3 space-y-2 text-xs">
            <div className="font-bold text-purple-100">
              🏠 Anything you buy goes straight to your Home Stash!
            </div>
            <div className="text-[11px] text-white/70">
              Papers: <strong className={papers > 0 ? 'text-emerald-300' : 'text-rose-400'}>{papers}</strong> · Lighter:{' '}
              <strong className={lighters > 0 ? 'text-emerald-300' : 'text-rose-400'}>{lighters}</strong>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {onOpenTuckShop && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTuckShop();
                  }}
                  className="min-h-[38px] rounded-xl bg-amber-400 text-black font-extrabold text-[11px]"
                >
                  🏪 Tuck Shop (Papers)
                </button>
              )}
              {onOpenHome && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenHome();
                  }}
                  className="min-h-[38px] rounded-xl bg-[#2563EB] text-white font-extrabold text-[11px]"
                >
                  🏠 Go to Home Stash
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onTriggerDrugStory}
              className="rounded-2xl bg-[#A855F7]/25 hover:bg-[#A855F7]/35 border border-[#C084FC]/40 py-2.5 px-3 text-xs font-bold text-white text-center transition-colors"
            >
              🎲 Drug Interaction (16+)
            </button>
            <button
              type="button"
              disabled={drugAddiction === 0 || sim.money < 500}
              onClick={onRehab}
              className="rounded-2xl bg-[#22C55E]/20 hover:bg-[#22C55E]/30 disabled:opacity-40 border border-[#4ADE80]/35 py-2.5 px-3 text-xs font-bold text-white text-center transition-colors"
            >
              🏥 Rehab (-R500)
            </button>
          </div>

          <div className="divide-y divide-white/10">
            {SA_DRUGS.map((drug) => {
              const count = stash[drug.id];
              const canBuy = sim.money >= drug.buyPrice;
              return (
                <div key={drug.id} className="py-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{drug.emoji}</span>
                      <div>
                        <div className="text-sm font-bold">{drug.name}</div>
                        <div className="text-[11px] font-semibold text-amber-200">
                          You own: <span className="font-mono">{count}</span> {drug.name} in Home Stash
                        </div>
                        <div className="text-[11px] text-white/60 tabular-nums">
                          Buy: <span className="text-[#FCA5A5]">{formatRand(drug.buyPrice)}</span> · Sell:{' '}
                          <span className="text-[#4ADE80]">
                            {formatRand(drug.sellMin)}–{formatRand(drug.sellMax)}
                          </span>{' '}
                          · Bust risk: {drug.bustRisk}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      disabled={!canBuy}
                      onClick={() => onBuyDrug(drug)}
                      className="rounded-full bg-white text-[#111111] hover:bg-white/90 disabled:opacity-35 py-2 text-xs font-extrabold"
                    >
                      Buy {formatRand(drug.buyPrice)}
                    </button>
                    <button
                      type="button"
                      disabled={count <= 0}
                      onClick={() => {
                        onClose();
                        if (onOpenHome) onOpenHome();
                      }}
                      className="rounded-full bg-[#2563EB]/30 hover:bg-[#2563EB]/45 disabled:opacity-35 border border-sky-400/40 py-2 text-xs font-bold text-sky-200"
                    >
                      Home Stash →
                    </button>
                    <button
                      type="button"
                      disabled={count < 1}
                      onClick={() => onSellDrug(drug)}
                      className="rounded-full bg-[#22C55E]/25 hover:bg-[#22C55E]/35 disabled:opacity-35 border border-[#4ADE80]/35 py-2 text-xs font-bold text-[#86EFAC]"
                    >
                      Sell
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
