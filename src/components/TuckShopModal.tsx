import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2, X } from 'lucide-react';
import { formatRand, SimState } from '../game/mylife';
import {
  buyTuckItem,
  getTuckQty,
  TUCK_SHOP_ITEMS,
  TuckCategory,
  TuckShopItem,
} from '../game/tuckShopAndStash';
import { soundFX } from '../game/sound';

interface TuckShopModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState) => void;
  onGoHome?: () => void;
  onClose: () => void;
}

const CATEGORIES: { id: 'all' | TuckCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food & Drinks' },
  { id: 'smoking', label: 'Smoking Stuff' },
  { id: 'daily', label: 'Daily Needs' },
];

export const TuckShopModal: React.FC<TuckShopModalProps> = ({
  sim,
  onUpdateSim,
  onGoHome,
  onClose,
}) => {
  const [cat, setCat] = useState<'all' | TuckCategory>('all');
  const [pendingItem, setPendingItem] = useState<TuckShopItem | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const lockRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!errorMsg) return;
    const t = window.setTimeout(() => setErrorMsg(null), 4000);
    return () => window.clearTimeout(t);
  }, [errorMsg]);

  const ownsSpaza = (sim.ownedShops ?? []).some(
    (s) => s.businessType?.toLowerCase().includes('spaza') || s.name?.toLowerCase().includes('spaza')
  );

  const visibleItems =
    cat === 'all' ? TUCK_SHOP_ITEMS : TUCK_SHOP_ITEMS.filter((i) => i.category === cat);

  const startBuy = (item: TuckShopItem) => {
    if (lockRef.current || isProcessing) return;
    const owned = getTuckQty(sim, item.id);
    if (item.oneTime && owned >= 1) {
      setErrorMsg(`You already own a ${item.name}.`);
      return;
    }
    if (sim.money < item.price) {
      setErrorMsg(`Not enough cash! Need ${formatRand(item.price)} for ${item.name}.`);
      soundFX.playWarningTone();
      return;
    }
    setPendingItem(item);
  };

  const confirmBuy = () => {
    if (!pendingItem || lockRef.current) return;
    const item = pendingItem;
    setPendingItem(null);
    lockRef.current = true;
    setIsProcessing(true);

    const res = buyTuckItem(sim, item.id);
    if (res.ok) {
      onUpdateSim(res.state);
      soundFX.playCashSound();
      setSuccessMsg(res.msg);
    } else {
      soundFX.playWarningTone();
      setErrorMsg(res.msg);
    }

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      lockRef.current = false;
      setIsProcessing(false);
      timerRef.current = null;
    }, 1000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mama's Tuck Shop - Soweto"
      className="fixed inset-0 z-[70] bg-[#0B0D12] flex flex-col overflow-hidden"
    >
      <div className="w-full max-w-2xl mx-auto h-full bg-[#111319] sm:border-x sm:border-white/15 flex flex-col overflow-hidden text-white relative">
        <header className="px-3.5 py-3 border-b border-white/15 bg-[#161923] shrink-0 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-white text-xs font-extrabold shrink-0"
            >
              ← Life
            </button>
            <div className="text-center min-w-0 flex-1">
              <h2 className="text-sm sm:text-base font-extrabold truncate">
                🏪 Mama&apos;s Tuck Shop - Soweto
              </h2>
              <p className="text-[11px] font-mono tabular-nums text-white/75 truncate">
                My Cash: <strong className="text-[#4ADE80]">{formatRand(sim.money)}</strong> · Airtime:{' '}
                <strong className="text-sky-300">R{sim.airtime ?? 0}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Tuck Shop"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {ownsSpaza && (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-3 py-1.5 text-[11px] font-bold text-emerald-200 text-center">
              🏬 Your Spaza sells these items too.
            </div>
          )}

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 journal-scroll">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  cat === c.id
                    ? 'bg-amber-400 text-black'
                    : 'bg-white/10 text-white/75 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </header>

        {errorMsg && (
          <div className="px-3.5 py-2 bg-rose-900/85 border-b border-rose-400/30 text-xs font-bold text-rose-100 flex items-center justify-between gap-2 shrink-0">
            <span>{errorMsg}</span>
            <button type="button" onClick={() => setErrorMsg(null)} className="p-1">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Quick Stash Supply Summary */}
        <div className="px-3.5 py-2 bg-[#0D1017] border-b border-white/10 flex items-center justify-between gap-2 text-[10.5px] font-mono text-white/70 overflow-x-auto shrink-0">
          <span className="shrink-0">📄 Papers: <strong className="text-white">{getTuckQty(sim, 'rolling_papers')}</strong></span>
          <span className="shrink-0">🔥 Lighter: <strong className="text-white">{getTuckQty(sim, 'matches_lighter')}</strong></span>
          <span className="shrink-0">🧻 Filters: <strong className="text-white">{getTuckQty(sim, 'filter_tips')}</strong></span>
          <span className="shrink-0">🚬 Cigs: <strong className="text-white">{getTuckQty(sim, 'cigarettes_box') + getTuckQty(sim, 'single_cig')}</strong></span>
          {onGoHome && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoHome();
              }}
              className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-sans font-bold shrink-0"
            >
              🏠 Home Stash
            </button>
          )}
        </div>

        <main className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-2.5 journal-scroll">
          {visibleItems.map((item) => {
            const owned = getTuckQty(sim, item.id);
            const alreadyOwned = Boolean(item.oneTime && owned >= 1);
            const canAfford = sim.money >= item.price;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/12 bg-white/[0.03] p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="text-2xl shrink-0">{item.emoji}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold truncate">
                      {item.name}
                      {!item.instantConsume && owned > 0 && (
                        <span className="ml-1.5 text-[10.5px] font-mono text-emerald-300">
                          (Own: {owned})
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-white/65 leading-snug">{item.description}</div>
                    <div className="text-[10.5px] font-mono text-white/45 mt-0.5">
                      Stock: {item.stock} · Price: <span className="text-[#4ADE80] font-bold">R{item.price}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={alreadyOwned || !canAfford || isProcessing}
                  onClick={() => startBuy(item)}
                  className={`min-h-[42px] px-3.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                    alreadyOwned
                      ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 cursor-default'
                      : !canAfford
                      ? 'bg-zinc-800 text-white/40 cursor-not-allowed'
                      : 'bg-[#22C55E] hover:bg-[#4ADE80] text-black'
                  }`}
                >
                  {isProcessing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : alreadyOwned ? (
                    'Owned ✓'
                  ) : (
                    `Buy R${item.price}`
                  )}
                </button>
              </div>
            );
          })}
        </main>

        {/* Confirmation Popup (Stops double-tap spam) */}
        {pendingItem && (
          <div className="absolute inset-0 z-20 bg-black/85 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#161923] border border-white/20 p-5 space-y-4 animate-choice-slide-up">
              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Confirm Purchase
                </div>
                <h3 className="text-base font-extrabold">
                  {pendingItem.emoji} Buy {pendingItem.name} for R{pendingItem.price}?
                </h3>
                <p className="text-xs text-white/70">{pendingItem.description}</p>
              </div>
              <div className="rounded-xl bg-black/45 border border-white/10 p-3 text-xs font-mono flex justify-between">
                <span className="text-white/65">Cash after purchase</span>
                <span className="font-bold text-[#4ADE80]">{formatRand(sim.money - pendingItem.price)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPendingItem(null)}
                  className="min-h-[44px] rounded-xl border border-white/25 text-white font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={confirmBuy}
                  className="min-h-[44px] rounded-xl bg-[#22C55E] text-black font-extrabold text-xs hover:bg-[#4ADE80]"
                >
                  Yes, Buy
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Popup */}
        {successMsg && (
          <div className="absolute inset-0 z-30 bg-black/85 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#161923] border border-[#22C55E]/40 p-5 space-y-4 text-center animate-choice-slide-up">
              <CheckCircle2 className="w-11 h-11 text-[#22C55E] mx-auto" />
              <div className="text-base font-extrabold">Purchase Complete!</div>
              <p className="text-xs text-white/80 leading-relaxed">{successMsg}</p>
              <div className="space-y-2">
                {onGoHome && (
                  <button
                    type="button"
                    onClick={() => {
                      setSuccessMsg(null);
                      onClose();
                      onGoHome();
                    }}
                    className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white font-extrabold text-xs"
                  >
                    🏠 Go Home / Use Stash
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSuccessMsg(null)}
                  className="w-full min-h-[44px] rounded-xl bg-[#22C55E] text-black font-extrabold text-xs"
                >
                  Keep Shopping
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessMsg(null);
                    onClose();
                  }}
                  className="w-full min-h-[42px] rounded-xl border border-white/25 text-white font-bold text-xs"
                >
                  ← Back to Life
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
