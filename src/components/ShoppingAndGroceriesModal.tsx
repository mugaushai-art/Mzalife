import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, ShoppingBasket, Sparkles, X } from 'lucide-react';
import {
  calculateVatBreakdown,
  ClothingItemDef,
  computeWorldModifiers,
  formatRand,
  GroceryItemDef,
  GroceryStoreDef,
  SA_CLOTHING_LUXURY,
  SA_CLOTHING_NORMAL,
  SA_GROCERY_STORES,
  SimState,
} from '../game/mylife';

interface ShoppingAndGroceriesModalProps {
  sim: SimState;
  onBuyClothing: (item: ClothingItemDef) => void;
  onEquipClothing?: (item: ClothingItemDef) => void;
  onBuyGrocery: (store: GroceryStoreDef, item: GroceryItemDef) => void;
  onClose: () => void;
}

export const ShoppingAndGroceriesModal: React.FC<ShoppingAndGroceriesModalProps> = ({
  sim,
  onBuyClothing,
  onEquipClothing,
  onBuyGrocery,
  onClose,
}) => {
  const [tab, setTab] = useState<'normal' | 'luxury' | 'groceries'>('normal');
  const [search, setSearch] = useState('');
  const [selectedStoreId, setSelectedStoreId] = useState<GroceryStoreDef['id']>('shoprite');

  const vatRate = sim.worldState?.government.policies.vatRate ?? 0.15;
  const inflMult = sim.worldState ? computeWorldModifiers(sim.worldState).groceryCostMultiplier : 1;
  const ownedClothing = new Set(sim.ownedClothing ?? []);
  const selectedStore =
    SA_GROCERY_STORES.find((s) => s.id === selectedStoreId) ?? SA_GROCERY_STORES[0];

  const filteredClothing = useMemo(() => {
    const list = tab === 'luxury' ? SA_CLOTHING_LUXURY : SA_CLOTHING_NORMAL;
    const q = search.trim().toLowerCase();
    return q
      ? list.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.storeOrBrand.toLowerCase().includes(q) ||
            c.category.toLowerCase().includes(q)
        )
      : list;
  }, [tab, search]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SA Clothing & Grocery Stores"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92dvh] rounded-[24px] bg-[#111319] border border-white/15 text-white flex flex-col overflow-hidden"
      >
        <header className="px-4 py-3 border-b border-white/15 bg-[#161923] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5 text-[#FBBF24]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-extrabold truncate">Mzansi Retail &amp; Groceries</h2>
              <p className="text-[11px] text-white/65 tabular-nums truncate">
                Cash: <strong className="text-[#22C55E]">{formatRand(sim.money)}</strong> · Wardrobe:{' '}
                <strong>{ownedClothing.size}/100</strong> · Pantry:{' '}
                <strong>{sim.pantrySupplies ?? 0} units</strong> · VAT {Math.round(vatRate * 100)}%
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Shopping"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <nav className="px-3 py-2 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto bg-[#0E1016] shrink-0">
          <button
            type="button"
            onClick={() => setTab('normal')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              tab === 'normal' ? 'bg-white text-black' : 'border border-white/15 text-white/70'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Clothing &amp; Drip ({SA_CLOTHING_NORMAL.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('luxury')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              tab === 'luxury' ? 'bg-white text-black' : 'border border-white/15 text-white/70'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Luxury Designers (50)
          </button>
          <button
            type="button"
            onClick={() => setTab('groceries')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              tab === 'groceries' ? 'bg-white text-black' : 'border border-white/15 text-white/70'
            }`}
          >
            <ShoppingBasket className="w-3.5 h-3.5" />
            SA Grocery Stores (6)
          </button>
        </nav>

        <main className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 journal-scroll">
          {(tab === 'normal' || tab === 'luxury') && (
            <>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search store, brand, or garment..."
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                {filteredClothing.map((item) => {
                  const netScaled = Math.round(item.price * inflMult);
                  const vat = calculateVatBreakdown(netScaled, vatRate);
                  const isOwned = ownedClothing.has(item.id);
                  const outfit = sim.equippedOutfit ?? {};
                  const isWearing =
                    outfit.hatId === item.id ||
                    outfit.topId === item.id ||
                    outfit.bottomsId === item.id ||
                    outfit.shoesId === item.id ||
                    outfit.accessoryId === item.id ||
                    outfit.glassesId === item.id;
                  const canAfford = sim.alive && sim.money >= vat.totalWithVat;

                  return (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">
                          {item.name}{' '}
                          {isWearing ? (
                            <span className="text-[11px] font-mono text-[#FACC15]">· Wearing</span>
                          ) : isOwned ? (
                            <span className="text-[11px] font-mono text-[#22C55E]">· Owned</span>
                          ) : null}
                        </div>
                        <div className="text-[11px] text-white/60">
                          {item.storeOrBrand} · {item.category} · +{item.looksBoost} Looks · +
                          {item.happinessBoost} Happy
                          {item.fameBoost ? ` · +${item.fameBoost} Fame` : ''}
                        </div>
                        <div className="text-xs font-mono tabular-nums text-[#22C55E] mt-0.5">
                          {formatRand(vat.totalWithVat)}{' '}
                          <span className="text-white/50 text-[10.5px]">
                            (Net {formatRand(vat.netPrice)} + VAT {formatRand(vat.vatAmount)})
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isOwned && onEquipClothing && (
                          <button
                            type="button"
                            onClick={() => onEquipClothing(item)}
                            className={`min-h-[38px] px-3 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${
                              isWearing
                                ? 'bg-[#FACC15] text-black'
                                : 'border border-[#22C55E]/50 text-[#22C55E] hover:bg-[#22C55E] hover:text-black'
                            }`}
                          >
                            {isWearing ? 'Wearing' : 'Wear'}
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => onBuyClothing(item)}
                          className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${
                            canAfford
                              ? 'border border-white/25 text-white hover:bg-white hover:text-black'
                              : 'border border-white/10 text-white/35 cursor-not-allowed'
                          }`}
                        >
                          Buy
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'groceries' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SA_GROCERY_STORES.map((store) => {
                  const active = selectedStore.id === store.id;
                  return (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() => setSelectedStoreId(store.id)}
                      className={`rounded-xl p-2.5 text-left border transition-colors ${
                        active
                          ? 'border-white bg-white/[0.08]'
                          : 'border-white/15 bg-white/[0.03] hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="text-xs font-bold truncate">
                        {store.emoji} {store.name}
                      </div>
                      <div className="text-[10.5px] text-white/55 truncate">{store.tierLabel}</div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3 text-xs">
                <div className="font-bold text-sm">
                  {selectedStore.emoji} {selectedStore.name}
                </div>
                <div className="text-white/65">{selectedStore.tagline}</div>
              </div>

              <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                {selectedStore.items.map((gItem) => {
                  const netScaled = Math.round(gItem.price * inflMult);
                  const vat = calculateVatBreakdown(netScaled, vatRate);
                  const canAfford = sim.alive && sim.money >= vat.totalWithVat;

                  return (
                    <div key={gItem.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-bold">{gItem.name}</div>
                        <div className="text-[11px] text-white/60">
                          {gItem.unit} · +{gItem.pantryUnits} Pantry · +{gItem.healthBoost} Health · +
                          {gItem.happinessBoost} Happy
                        </div>
                        <div className="text-xs font-mono tabular-nums text-[#22C55E] mt-0.5">
                          {formatRand(vat.totalWithVat)}{' '}
                          <span className="text-white/50 text-[10.5px]">
                            (Net {formatRand(vat.netPrice)} + VAT {formatRand(vat.vatAmount)})
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onBuyGrocery(selectedStore, gItem)}
                        className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${
                          canAfford
                            ? 'border border-white/25 text-white hover:bg-white hover:text-black'
                            : 'border border-white/10 text-white/35 cursor-not-allowed'
                        }`}
                      >
                        Buy
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
