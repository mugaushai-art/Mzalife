import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  BusinessListingDef,
  CarGarageDef,
  CarListingDef,
  checkFeatureGate,
  ClothingItemDef,
  createDefaultStockPrices,
  equipClothingItem,
  EquippedOutfit,
  formatAgeLabel,
  formatRand,
  getClothingVisualSpec,
  getCurrentHouseLabel,
  getLivingPlace,
  HouseListingDef,
  normalizeOwnedBusiness,
  OfficeKind,
  QualificationFieldId,
  SA_CARS,
  SA_CLOTHING_LUXURY,
  SA_CLOTHING_NORMAL,
  SA_GARAGES,
  SA_HOUSES,
  SA_SHOPS,
  SA_STOCKS,
  SimState,
  WORLD_PROVINCE_DEFS,
  WorldProvinceId,
} from '../game/mylife';
import { getBusinessIdentity } from '../game/businessStaffAndWar';

type AssetsScreen =
  | 'HOME'
  | 'TRANSACTIONS'
  | 'WARDROBE'
  | 'GARAGES'
  | 'CARS'
  | 'HOUSES'
  | 'SHOPS'
  | 'MY_BUSINESSES'
  | 'STOCKS';

interface SimAssetsPanelProps {
  sim: SimState;
  isBlack: boolean;
  onBuyCar: (car: CarListingDef) => void;
  onBuyHouse: (house: HouseListingDef) => void;
  onBuyShop: (shop: BusinessListingDef) => void;
  onStartBuildShop: (shop: BusinessListingDef) => void;
  onOpenBusinessManage: (shopUid: string) => void;
  onSellCar: (carUid: string) => void;
  onSellHouse: (houseUid: string) => void;
  onSellShop?: (shopUid: string) => void;
  onBuyStock: (stockId: string, qty: number) => void;
  onSellStock: (stockId: string, qty: number) => void;
  onManageBusiness?: (
    shopUid: string,
    action: 'buy_stock' | 'cycle_distributor' | 'raise_price' | 'run_day'
  ) => void;
  onEnterHome: () => void;
  onUpdateSim?: (next: SimState, notice?: string) => void;
  onOpenOccupation?: () => void;
  onOpenBanking?: () => void;
  onOpenInvestments?: () => void;
  onOpenShopping?: () => void;
  onOpenBusinessHub?: () => void;
  onOpenLedger?: () => void;
  onOpenOffice?: (office: OfficeKind) => void;
  onOpenPhone?: () => void;
  onOpenComputer?: () => void;
  onOpenGadgetStore?: () => void;
  onGateBlocked?: (opts: {
    title: string;
    unlockAge: number;
    field: QualificationFieldId | null;
    reason: string;
  }) => void;
}

const ALL_CLOTHING: ClothingItemDef[] = [...SA_CLOTHING_NORMAL, ...SA_CLOTHING_LUXURY];
const CLOTHING_BY_ID: Record<string, ClothingItemDef> = Object.fromEntries(
  ALL_CLOTHING.map((item) => [item.id, item])
);

function getSlotKeyForClothing(item: ClothingItemDef): keyof EquippedOutfit {
  const spec = getClothingVisualSpec(item);
  if (spec.slot === 'hat') return 'hatId';
  if (spec.slot === 'top') return 'topId';
  if (spec.slot === 'bottoms') return 'bottomsId';
  if (spec.slot === 'shoes') return 'shoesId';
  if (spec.slot === 'glasses') return 'glassesId';
  return 'accessoryId';
}

function getSafeSocialSummary(sim: SimState): {
  handle: string;
  followers: number;
  posts: number;
} {
  const apps = sim.socialApps;
  if (apps && apps.handles) {
    const followers = (apps.followersIg ?? 0) + (apps.friendsFb ?? 0);
    const posts = (apps.igPosts?.length ?? 0) + (apps.fbPosts?.length ?? 0);
    return {
      handle: apps.handles.instagram || `@${sim.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14)}_za`,
      followers,
      posts,
    };
  }
  const clean = sim.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'mzansi';
  return {
    handle: `@${clean}_za`,
    followers: 48 + 24,
    posts: 0,
  };
}

export const SimAssetsPanel: React.FC<SimAssetsPanelProps> = ({
  sim,
  isBlack,
  onBuyCar,
  onBuyHouse,
  onBuyShop,
  onStartBuildShop,
  onOpenBusinessManage,
  onSellCar,
  onSellHouse,
  onBuyStock,
  onSellStock,
  onEnterHome,
  onUpdateSim,
  onOpenOccupation,
  onOpenBanking,
  onOpenInvestments,
  onOpenShopping,
  onOpenBusinessHub,
  onOpenLedger,
  onOpenOffice,
  onOpenPhone,
  onOpenComputer,
  onOpenGadgetStore,
  onGateBlocked,
}) => {
  void isBlack;
  const [screen, setScreen] = useState<AssetsScreen>('HOME');
  const [inlineNotice, setInlineNotice] = useState<string | null>(null);
  const [selectedGarageId, setSelectedGarageId] = useState<'ALL' | CarGarageDef['id']>('soweto_auto');
  const [carSearch, setCarSearch] = useState('');
  const [houseSearch, setHouseSearch] = useState('');
  const [houseProvinceFilter, setHouseProvinceFilter] = useState<'ALL' | WorldProvinceId>('ALL');

  const ownedCars = sim.ownedCars ?? [];
  const ownedHouses = sim.ownedHouses ?? [];
  const ownedShops = useMemo(
    () => (sim.ownedShops ?? []).map(normalizeOwnedBusiness),
    [sim.ownedShops]
  );

  const ownedClothingIds = sim.ownedClothing ?? [];
  const ownedClothingItems = useMemo(
    () =>
      ownedClothingIds
        .map((id) => CLOTHING_BY_ID[id])
        .filter((item): item is ClothingItemDef => Boolean(item)),
    [ownedClothingIds]
  );

  const stockPrices = useMemo(
    () => ({ ...createDefaultStockPrices(), ...(sim.stockPrices ?? {}) }),
    [sim.stockPrices]
  );
  const stockValue = useMemo(
    () =>
      SA_STOCKS.reduce(
        (sum, s) => sum + (sim.stockPortfolio?.[s.id] ?? 0) * (stockPrices[s.id] ?? s.basePrice),
        0
      ),
    [sim.stockPortfolio, stockPrices]
  );
  const savingsTotal = useMemo(
    () => (sim.bankAccounts ?? []).reduce((sum, a) => sum + Math.round(a.balance ?? 0), 0),
    [sim.bankAccounts]
  );
  const wardrobeValue = useMemo(
    () => ownedClothingItems.reduce((sum, item) => sum + Math.round(item.price), 0),
    [ownedClothingItems]
  );
  const carsValue = useMemo(
    () => ownedCars.reduce((sum, c) => sum + Math.round(c.price * 0.8), 0),
    [ownedCars]
  );
  const housesValue = useMemo(
    () => ownedHouses.reduce((sum, h) => sum + Math.round(h.price * 0.85), 0),
    [ownedHouses]
  );
  const shopsValue = useMemo(
    () => ownedShops.reduce((sum, b) => sum + Math.round(b.price ?? 0), 0),
    [ownedShops]
  );
  const totalDebt = Math.max(0, Math.round(sim.officeBankDebt ?? 0));
  const netWorth = Math.round(
    sim.money + savingsTotal + carsValue + housesValue + shopsValue + wardrobeValue + stockValue - totalDebt
  );

  const socialSummary = useMemo(() => getSafeSocialSummary(sim), [sim]);

  // Last 20 money changes directly from the player's real Life Log
  const recentTransactions = useMemo(() => {
    const rows: { id: string; label: string; amountText: string; positive: boolean; ageLabel: string }[] = [];
    for (let i = sim.logs.length - 1; i >= 0 && rows.length < 20; i--) {
      const entry = sim.logs[i];
      if (!entry?.text) continue;
      const match = entry.text.match(/([+-])\s*R\s*([\d\s,]+)/);
      if (!match) continue;
      const positive = match[1] === '+';
      const num = Number(match[2].replace(/[\s,]/g, ''));
      if (!Number.isFinite(num) || num <= 0) continue;
      const cleaned = entry.text
        .replace(/^.*?:\s*/, '')
        .replace(/\s*\([+-]\s*R[\d\s,]+\)\s*/g, ' ')
        .trim();
      rows.push({
        id: entry.id || `tx_${i}`,
        label: cleaned || entry.text,
        amountText: `${positive ? '+' : '-'}${formatRand(num)}`,
        positive,
        ageLabel: formatAgeLabel(entry.age, entry.months),
      });
    }
    return rows;
  }, [sim.logs]);

  const handleSellClothing = (item: ClothingItemDef) => {
    if (!sim.alive || !onUpdateSim) return;
    const resale = Math.max(1, Math.round(item.price * 0.5));
    const next: SimState = structuredClone(sim);
    next.money += resale;
    next.ownedClothing = (next.ownedClothing ?? []).filter((id) => id !== item.id);
    const slotKey = getSlotKeyForClothing(item);
    if (next.equippedOutfit?.[slotKey] === item.id) {
      next.equippedOutfit = { ...next.equippedOutfit, [slotKey]: undefined };
    }
    const agePrefix = formatAgeLabel(next.age, next.months);
    const msg = `Sold ${item.name} for ${formatRand(resale)} (+${formatRand(resale)}).`;
    next.logs.push({
      id: `log_sell_cloth_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 👕 ${msg}`,
      tone: 'good',
    });
    setInlineNotice(msg);
    onUpdateSim(next, msg);
  };

  const handleToggleWear = (item: ClothingItemDef) => {
    if (!sim.alive || !onUpdateSim) return;
    const res = equipClothingItem(sim, item);
    setInlineNotice(res.msg);
    onUpdateSim(res.state, res.msg);
  };

  const currentHomeName = getCurrentHouseLabel(sim);
  const livingDef = getLivingPlace(sim.livingPlaceId);
  const hasHome = sim.livingPlaceId !== 'homeless' && !sim.prison?.inPrison;
  const homeCostLabel =
    ownedHouses.length > 0
      ? 'Owned'
      : livingDef.monthlyRent === 0
      ? 'Free'
      : `${formatRand(livingDef.monthlyRent)}/mo`;

  const renderSectionHeader = (label: string) => (
    <div className="bg-[#6B7280] h-[28px] px-3 py-[6px] text-[12px] leading-[16px] font-bold text-[#FFFFFF] uppercase tracking-[0.5px] text-left truncate">
      {label}
    </div>
  );

  const renderRow = (opts: {
    key: string;
    emoji: string;
    title: string;
    subtitle?: string;
    right?: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
  }) => {
    const content = (
      <>
        <span
          aria-hidden="true"
          className="w-[32px] h-[32px] shrink-0 flex items-center justify-center text-[22px] leading-none"
        >
          {opts.emoji}
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-[15px] leading-[19px] font-bold text-[#111827] truncate">
            {opts.title}
          </div>
          {opts.subtitle ? (
            <div className="text-[12px] leading-[15px] text-[#6B7280] truncate mt-[1px]">
              {opts.subtitle}
            </div>
          ) : null}
        </div>
        {opts.right ? <div className="shrink-0 flex items-center">{opts.right}</div> : null}
      </>
    );

    if (!opts.onClick) {
      return (
        <div
          key={opts.key}
          className="w-full h-[56px] px-3 py-[10px] bg-[#FFFFFF] border-b border-[#E5E7EB] flex items-center gap-3 text-left"
        >
          {content}
        </div>
      );
    }

    return (
      <button
        key={opts.key}
        type="button"
        disabled={opts.disabled}
        onClick={opts.onClick}
        className={`w-full h-[56px] px-3 py-[10px] bg-[#FFFFFF] border-b border-[#E5E7EB] flex items-center gap-3 text-left transition-colors ${
          opts.disabled ? 'opacity-50 cursor-not-allowed' : 'active:bg-[#EFF6FF]'
        }`}
      >
        {content}
      </button>
    );
  };

  const renderSubHeader = (title: string, backTo: AssetsScreen) => (
    <div className="h-[46px] px-3 bg-[#FFFFFF] border-b border-[#E5E7EB] flex items-center justify-between gap-2 shrink-0">
      <button
        type="button"
        onClick={() => {
          setInlineNotice(null);
          setScreen(backTo);
        }}
        className="flex items-center gap-0.5 text-[13px] font-bold text-[#1E3A8A] shrink-0 active:opacity-70"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Assets</span>
      </button>
      <span className="text-[13px] font-extrabold uppercase tracking-[0.5px] text-[#111827] truncate">
        {title}
      </span>
      <span className="text-[12px] font-bold tabular-nums text-[#16A34A] shrink-0">
        {formatRand(sim.money)}
      </span>
    </div>
  );

  const renderShoppingFooter = () => (
    <button
      type="button"
      onClick={() => {
        if (onOpenShopping) onOpenShopping();
        else setScreen('WARDROBE');
      }}
      className="w-full h-[48px] shrink-0 bg-[#2DD4BF] active:bg-[#14B8A6] text-white font-bold text-[15px] flex items-center justify-center gap-1.5 rounded-none m-0"
    >
      <span aria-hidden="true">🛍️</span>
      <span>Mzansi Retail &amp; Groceries</span>
    </button>
  );

  // --- SUB-SCREEN: RECENT MONEY / TRANSACTIONS ---
  if (screen === 'TRANSACTIONS') {
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
        {renderSubHeader('RECENT MONEY', 'HOME')}
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF]">
          {recentTransactions.length === 0 ? (
            <div className="p-6 text-center text-[13px] text-[#6B7280]">
              No money entries in your Life Log yet.
            </div>
          ) : (
            recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="min-h-[52px] px-3 py-2 border-b border-[#E5E7EB] flex items-center justify-between gap-2"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#111827] truncate">{tx.label}</div>
                  <div className="text-[11px] text-[#6B7280]">{tx.ageLabel}</div>
                </div>
                <span
                  className={`text-[13px] font-extrabold tabular-nums shrink-0 ${
                    tx.positive ? 'text-[#16A34A]' : 'text-[#DC2626]'
                  }`}
                >
                  {tx.amountText}
                </span>
              </div>
            ))
          )}
        </main>
        {renderShoppingFooter()}
      </div>
    );
  }

  // --- SUB-SCREEN: MY WARDROBE (from Mzansi Retail & Groceries) ---
  if (screen === 'WARDROBE') {
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
        {renderSubHeader(`WARDROBE (${ownedClothingItems.length}/${ALL_CLOTHING.length})`, 'HOME')}
        {inlineNotice && (
          <div className="px-3 py-2 bg-[#EFF6FF] border-b border-[#BFDBFE] text-[12px] font-semibold text-[#1E3A8A]">
            {inlineNotice}
          </div>
        )}
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF]">
          {ownedClothingItems.length === 0 ? (
            <div className="p-6 text-center space-y-2">
              <div className="text-[32px]">👕</div>
              <div className="text-[14px] font-bold text-[#111827]">No clothes yet</div>
              <div className="text-[12px] text-[#6B7280]">
                Open Mzansi Retail &amp; Groceries below to buy outfits and luxury drip.
              </div>
            </div>
          ) : (
            ownedClothingItems.map((item) => {
              const slotKey = getSlotKeyForClothing(item);
              const isWearing = sim.equippedOutfit?.[slotKey] === item.id;
              const statsText = [
                `+${item.looksBoost} Looks`,
                `+${item.happinessBoost} Happy`,
                item.fameBoost ? `+${item.fameBoost} Fame` : null,
              ]
                .filter(Boolean)
                .join(' · ');
              return (
                <div
                  key={item.id}
                  className="min-h-[62px] px-3 py-2.5 border-b border-[#E5E7EB] flex items-center gap-2.5 bg-[#FFFFFF]"
                >
                  <span className="w-[30px] h-[30px] shrink-0 flex items-center justify-center text-[20px]">
                    {item.tier === 'luxury' ? '💎' : item.category === 'Footwear' ? '👟' : '👕'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[14px] font-bold text-[#111827] truncate">{item.name}</span>
                      {isWearing && (
                        <span className="shrink-0 bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold px-[6px] py-[2px] rounded-[8px]">
                          Wearing
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#6B7280] truncate">
                      {item.storeOrBrand} · {formatRand(item.price)} · {statsText}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleWear(item)}
                      className={`h-[30px] px-2 rounded-[6px] text-[11px] font-bold ${
                        isWearing ? 'bg-[#E5E7EB] text-[#374151]' : 'bg-[#1E3A8A] text-white'
                      }`}
                    >
                      {isWearing ? 'Off' : 'Wear'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSellClothing(item)}
                      className="h-[30px] px-2 rounded-[6px] bg-[#EF4444] text-white text-[11px] font-bold"
                    >
                      Sell
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </main>
        {renderShoppingFooter()}
      </div>
    );
  }

  // --- SUB-SCREEN: CAR DEALERSHIPS ---
  if (screen === 'GARAGES') {
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
        {renderSubHeader('CAR DEALERSHIPS', 'HOME')}
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF]">
          {renderRow({
            key: 'gar_all',
            emoji: '🚗',
            title: `Browse All ${SA_CARS.length} Vehicles`,
            subtitle: 'Full Mzansi catalogue · Search brand, model & colour',
            right: <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />,
            onClick: () => {
              setSelectedGarageId('ALL');
              setCarSearch('');
              setScreen('CARS');
            },
          })}
          {SA_GARAGES.map((g) => {
            const count = SA_CARS.filter((c) => c.garageId === g.id).length;
            return renderRow({
              key: g.id,
              emoji: '🚘',
              title: g.name,
              subtitle: `${g.subtitle} · ${count} cars`,
              right: <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />,
              onClick: () => {
                setSelectedGarageId(g.id);
                setCarSearch('');
                setScreen('CARS');
              },
            });
          })}
        </main>
        {renderShoppingFooter()}
      </div>
    );
  }

  // --- SUB-SCREEN: CARS ---
  if (screen === 'CARS') {
    const selectedGarage =
      selectedGarageId === 'ALL'
        ? { id: 'ALL' as const, name: `All ${SA_CARS.length} Cars` }
        : SA_GARAGES.find((g) => g.id === selectedGarageId) ?? SA_GARAGES[0];
    const q = carSearch.trim().toLowerCase();
    const list = SA_CARS.filter((c) =>
      selectedGarageId === 'ALL' ? true : c.garageId === selectedGarageId
    ).filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        (c.brand ?? '').toLowerCase().includes(q) ||
        (c.model ?? '').toLowerCase().includes(q)
    );
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
        {renderSubHeader(selectedGarage.name, 'GARAGES')}
        <div className="px-3 py-2 border-b border-[#E5E7EB]">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={carSearch}
              onChange={(e) => setCarSearch(e.target.value)}
              placeholder="Search brand, model..."
              className="w-full rounded-[8px] bg-[#F3F4F6] border border-[#E5E7EB] pl-8 pr-3 py-1.5 text-[12px] text-[#111827]"
            />
          </div>
        </div>
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF]">
          {list.map((car) => (
            <div
              key={car.id}
              className="px-3 py-2.5 border-b border-[#E5E7EB] flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-[14px] font-bold truncate">
                  {car.brand ? `${car.brand} ${car.model ?? car.name}` : car.name}
                </div>
                <div className="text-[12px] text-[#6B7280] tabular-nums">
                  {car.year} · Cond {car.condition}% · {formatRand(car.price)}
                </div>
              </div>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => onBuyCar(car)}
                className={`h-[32px] px-3 rounded-[8px] text-[12px] font-bold shrink-0 ${
                  sim.money >= car.price ? 'bg-[#1E3A8A] text-white' : 'bg-[#E5E7EB] text-[#6B7280]'
                }`}
              >
                Buy
              </button>
            </div>
          ))}
        </main>
        {renderShoppingFooter()}
      </div>
    );
  }

  // --- SUB-SCREEN: HOUSES ---
  if (screen === 'HOUSES') {
    const provKeys = Object.keys(WORLD_PROVINCE_DEFS) as WorldProvinceId[];
    const q = houseSearch.trim().toLowerCase();
    const filtered = SA_HOUSES.filter((h) =>
      houseProvinceFilter === 'ALL' ? true : h.provinceId === houseProvinceFilter
    ).filter((h) => !q || h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q));
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
        {renderSubHeader(`SA PROPERTIES (${filtered.length})`, 'HOME')}
        <div className="px-3 py-2 border-b border-[#E5E7EB] space-y-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={houseSearch}
              onChange={(e) => setHouseSearch(e.target.value)}
              placeholder="Search suburb, estate..."
              className="w-full rounded-[8px] bg-[#F3F4F6] border border-[#E5E7EB] pl-8 pr-3 py-1.5 text-[12px] text-[#111827]"
            />
          </div>
          <div className="flex gap-1 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setHouseProvinceFilter('ALL')}
              className={`px-2 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                houseProvinceFilter === 'ALL' ? 'bg-[#1E3A8A] text-white' : 'bg-[#F3F4F6] text-[#374151]'
              }`}
            >
              All
            </button>
            {provKeys.map((pid) => (
              <button
                key={pid}
                type="button"
                onClick={() => setHouseProvinceFilter(pid)}
                className={`px-2 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                  houseProvinceFilter === pid ? 'bg-[#1E3A8A] text-white' : 'bg-[#F3F4F6] text-[#374151]'
                }`}
              >
                {WORLD_PROVINCE_DEFS[pid].name}
              </button>
            ))}
          </div>
        </div>
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF]">
          {filtered.map((h) => (
            <div
              key={h.id}
              className="px-3 py-2.5 border-b border-[#E5E7EB] flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-[14px] font-bold truncate">{h.name}</div>
                <div className="text-[12px] text-[#6B7280] truncate">
                  {h.location} · {formatRand(h.price)}
                </div>
              </div>
              <button
                type="button"
                disabled={!sim.alive || sim.age < 18}
                onClick={() => onBuyHouse(h)}
                className={`h-[32px] px-3 rounded-[8px] text-[12px] font-bold shrink-0 ${
                  sim.age < 18
                    ? 'bg-[#E5E7EB] text-[#6B7280] cursor-not-allowed'
                    : sim.money >= h.price
                    ? 'bg-[#1E3A8A] text-white'
                    : 'bg-[#E5E7EB] text-[#6B7280]'
                }`}
              >
                {sim.age < 18 ? 'Locked - Age 18' : 'Buy'}
              </button>
            </div>
          ))}
        </main>
        {renderShoppingFooter()}
      </div>
    );
  }

  // --- SUB-SCREEN: ORIGINAL JSE STOCK MARKET (from game's existing SA_STOCKS) ---
  if (screen === 'STOCKS') {
    const portfolio = sim.stockPortfolio ?? {};
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
        {renderSubHeader('JSE STOCK MARKET', 'HOME')}
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF]">
          <div className="px-3 py-2 bg-[#F3F4F6] border-b border-[#E5E7EB] text-[12px] text-[#4B5563]">
            Prices move every +6 Months. Buy low, sell high!
          </div>
          {SA_STOCKS.map((stk) => {
            const curPrice = stockPrices[stk.id] ?? stk.basePrice;
            const owned = portfolio[stk.id] ?? 0;
            const deltaPct = Math.round(((curPrice - stk.basePrice) / stk.basePrice) * 100);
            return (
              <div key={stk.id} className="px-3 py-3 border-b border-[#E5E7EB] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold truncate">
                      {stk.ticker} · {stk.name}
                    </div>
                    <div className="text-[12px] text-[#6B7280]">
                      {stk.sector} · Owned: <span className="font-bold text-[#111827]">{owned}</span> (
                      {formatRand(owned * curPrice)})
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[14px] font-extrabold text-[#16A34A] tabular-nums">
                      {formatRand(curPrice)}
                    </div>
                    <div
                      className={`text-[11px] font-bold ${
                        deltaPct >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'
                      }`}
                    >
                      {deltaPct >= 0 ? `+${deltaPct}%` : `${deltaPct}%`} vs base
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={!sim.alive || sim.money < curPrice}
                    onClick={() => onBuyStock(stk.id, 1)}
                    className={`h-[32px] px-3 rounded-[6px] text-[12px] font-bold ${
                      sim.money >= curPrice
                        ? 'bg-[#22C55E] text-white'
                        : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                    }`}
                  >
                    Buy 1
                  </button>
                  <button
                    type="button"
                    disabled={!sim.alive || sim.money < curPrice * 5}
                    onClick={() => onBuyStock(stk.id, 5)}
                    className={`h-[32px] px-3 rounded-[6px] text-[12px] font-bold ${
                      sim.money >= curPrice * 5
                        ? 'bg-[#1E3A8A] text-white'
                        : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                    }`}
                  >
                    Buy 5
                  </button>
                  <button
                    type="button"
                    disabled={!sim.alive || owned < 1}
                    onClick={() => onSellStock(stk.id, 1)}
                    className={`h-[32px] px-3 rounded-[6px] text-[12px] font-bold ${
                      owned >= 1
                        ? 'bg-[#EF4444] text-white'
                        : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                    }`}
                  >
                    Sell 1
                  </button>
                  <button
                    type="button"
                    disabled={!sim.alive || owned < 1}
                    onClick={() => onSellStock(stk.id, owned)}
                    className={`h-[32px] px-3 rounded-[6px] text-[12px] font-bold ${
                      owned >= 1
                        ? 'bg-[#F3F4F6] text-[#111827] border border-[#D1D5DB]'
                        : 'bg-[#F3F4F6] text-[#9CA3AF] cursor-not-allowed'
                    }`}
                  >
                    Sell All
                  </button>
                </div>
              </div>
            );
          })}
        </main>
        {renderShoppingFooter()}
      </div>
    );
  }

  // --- SUB-SCREEN: MY BUSINESSES / SHOPS ---
  if (screen === 'MY_BUSINESSES') {
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
        {renderSubHeader(`MY BUSINESSES (${ownedShops.length})`, 'HOME')}
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain p-3 space-y-2 bg-[#FFFFFF]">
          {ownedShops.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <p className="text-[13px] text-[#6B7280]">You don’t own any businesses yet.</p>
              <button
                type="button"
                onClick={() => setScreen('SHOPS')}
                className="h-[36px] px-4 rounded-[8px] bg-[#1E3A8A] text-white text-[12px] font-bold"
              >
                Browse Businesses
              </button>
            </div>
          ) : (
            ownedShops.map((biz, idx) => {
              const identity = getBusinessIdentity(biz, idx);
              return (
                <button
                  key={biz.uid}
                  type="button"
                  onClick={() => onOpenBusinessManage(biz.uid)}
                  className="w-full p-3 rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] text-left space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-bold truncate">{biz.customName}</span>
                    <span className="text-[12px] font-bold text-[#1E3A8A] shrink-0">Manage ›</span>
                  </div>
                  <div className="text-[11px] text-[#6B7280]">
                    {identity.district} · Stock {biz.stock ?? 0}% · Staff {biz.staffCount ?? 0} · Till{' '}
                    {formatRand(biz.tillCash ?? 0)}
                  </div>
                </button>
              );
            })
          )}
        </main>
        {renderShoppingFooter()}
      </div>
    );
  }

  if (screen === 'SHOPS') {
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
        {renderSubHeader('BUY OR BUILD', 'HOME')}
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF]">
          {SA_SHOPS.map((shop) => (
            <div key={shop.id} className="px-3 py-3 border-b border-[#E5E7EB] space-y-2">
              <div className="text-[14px] font-bold text-[#111827]">{shop.name}</div>
              <div className="text-[12px] text-[#6B7280]">{shop.subtitle}</div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onBuyShop(shop)}
                  className="flex-1 h-[34px] rounded-[8px] bg-[#1E3A8A] text-white text-[12px] font-bold"
                >
                  Buy ({formatRand(shop.price)})
                </button>
                <button
                  type="button"
                  onClick={() => onStartBuildShop(shop)}
                  className="flex-1 h-[34px] rounded-[8px] bg-[#E5E7EB] text-[#111827] text-[12px] font-bold"
                >
                  Build ({formatRand(shop.buildPrice)})
                </button>
              </div>
            </div>
          ))}
        </main>
        {renderShoppingFooter()}
      </div>
    );
  }

  // --- MAIN ASSETS SCREEN: 100% ORIGINAL MZANSI LIFE ASSETS IN CLEAN BITLIFE UI ---
  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
      <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF] [-webkit-overflow-scrolling:touch]">
        {/* 1. MY MONEY (No grey header above top balance card) */}
        <div className="px-3 py-3 bg-[#FFFFFF] border-b border-[#E5E7EB] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#6B7280]">
              Bank Balance
            </div>
            <div className="text-[22px] leading-tight font-black text-[#111827] tabular-nums">
              {formatRand(sim.money)}
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#6B7280]">
              Net Worth
            </div>
            <div className="text-[15px] font-extrabold text-[#16A34A] tabular-nums">
              {formatRand(netWorth)}
            </div>
          </div>
        </div>

        {renderRow({
          key: 'recent_money',
          emoji: '📄',
          title: 'Recent Money & Transactions',
          subtitle: `Last ${recentTransactions.length} money changes from your Life Log`,
          right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
          onClick: () => setScreen('TRANSACTIONS'),
        })}
        {onOpenBanking &&
          renderRow({
            key: 'banking_app',
            emoji: '🏦',
            title: 'Banking App',
            subtitle: `Monthly Bank Statement · 7 SA Banks · Savings: ${formatRand(savingsTotal)}`,
            right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
            onClick: onOpenBanking,
          })}
        {onOpenOffice &&
          sim.age >= 16 &&
          renderRow({
            key: 'bank_office',
            emoji: '🚪',
            title: 'Enter Bank Office',
            subtitle: `Mrs. Naidoo · Loans R500–R5k${totalDebt > 0 ? ` · Owed: ${formatRand(totalDebt)}` : ''}`,
            right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
            onClick: () => onOpenOffice('bank'),
          })}
        {onOpenLedger &&
          renderRow({
            key: 'financial_ledger',
            emoji: '📒',
            title: 'Financial Ledger',
            subtitle: 'Inflow, Outflow & Tax Logs',
            right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
            onClick: onOpenLedger,
          })}

        {/* 2. MY WARDROBE / CLOTHES (from Mzansi Retail & Groceries) */}
        {renderSectionHeader('Wardrobe & Shopping')}
        {renderRow({
          key: 'my_wardrobe',
          emoji: '👕',
          title: `Wardrobe (${ownedClothingItems.length}/${ALL_CLOTHING.length})`,
          subtitle:
            ownedClothingItems.length > 0
              ? `Value ${formatRand(wardrobeValue)} · Wear or sell clothes`
              : 'No clothes owned yet — shop below',
          right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
          onClick: () => setScreen('WARDROBE'),
        })}
        {onOpenShopping &&
          renderRow({
            key: 'mzansi_retail',
            emoji: '🛍️',
            title: 'Mzansi Retail & Groceries',
            subtitle: `Clothing & Drip (${SA_CLOTHING_NORMAL.length}) · Luxury Designers (${SA_CLOTHING_LUXURY.length})`,
            right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
            onClick: onOpenShopping,
          })}

        {/* 3. DEVICES & GADGETS (Phone, Computer & Tech Store — Social Media, Jobs & Uni live inside) */}
        {(onOpenPhone || onOpenComputer || onOpenGadgetStore) && (
          <>
            {renderSectionHeader('Devices & Gadgets')}
            {onOpenPhone &&
              renderRow({
                key: 'my_phone',
                emoji: '📱',
                title: sim.ownedPhone
                  ? `${sim.ownedPhone.model} (${sim.ownedPhone.os === 'ios' ? 'iOS' : 'Android'})`
                  : 'Smartphone (Not Owned)',
                subtitle: sim.ownedPhone
                  ? `Tap to open · Social Media (${socialSummary.followers} followers) & Banking`
                  : 'Buy Android or iOS — required for Social Media',
                right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                onClick: onOpenPhone,
              })}
            {onOpenComputer &&
              renderRow({
                key: 'my_computer',
                emoji: '💻',
                title: sim.ownedComputer
                  ? `${sim.ownedComputer.model} (${sim.ownedComputer.os === 'macos' ? 'macOS' : 'Windows'})`
                  : 'Computer (Not Owned)',
                subtitle: sim.ownedComputer
                  ? 'Tap to open · Jobs, University, Bursaries & Social Media'
                  : 'Buy macOS or Windows — required for Jobs & University',
                right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                onClick: onOpenComputer,
              })}
            {onOpenGadgetStore &&
              renderRow({
                key: 'tech_store',
                emoji: '🛍️',
                title: 'Mzansi Tech & Gadget Store',
                subtitle: 'Buy or switch Android, iPhone, Windows & MacBook devices',
                right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                onClick: onOpenGadgetStore,
              })}
          </>
        )}

        {/* 4. MY OWNED BELONGINGS & PROPERTIES (ONLY what player actually bought) */}
        {renderSectionHeader('My Belongings & Properties')}
        {renderRow({
          key: 'your_home',
          emoji: '🏠',
          title: hasHome ? currentHomeName : 'No Home (Homeless / Prison)',
          subtitle: hasHome ? `${homeCostLabel} · Tap to enter home` : 'Rent or buy a home to enter',
          right: hasHome ? <span className="text-[16px] text-[#9CA3AF]">&gt;</span> : undefined,
          disabled: !sim.alive || !hasHome,
          onClick: onEnterHome,
        })}
        {ownedCars.map((c) => (
          <div
            key={c.uid}
            className="min-h-[56px] px-3 py-2 bg-[#FFFFFF] border-b border-[#E5E7EB] flex items-center gap-3"
          >
            <span className="w-[32px] h-[32px] shrink-0 flex items-center justify-center text-[22px]">
              🚗
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-bold text-[#111827] truncate">
                {c.year} {c.brand ? `${c.brand} ${c.model ?? c.name}` : c.name}
              </div>
              <div className="text-[12px] text-[#6B7280] truncate">
                Cond {c.condition}% · Value {formatRand(Math.round(c.price * 0.8))}
              </div>
            </div>
            <button
              type="button"
              disabled={!sim.alive}
              onClick={() => onSellCar(c.uid)}
              className="h-[30px] px-2.5 rounded-[6px] bg-[#EF4444] text-white text-[11px] font-bold shrink-0"
            >
              Sell
            </button>
          </div>
        ))}
        {ownedHouses.map((h) => (
          <div
            key={h.uid}
            className="min-h-[56px] px-3 py-2 bg-[#FFFFFF] border-b border-[#E5E7EB] flex items-center gap-3"
          >
            <span className="w-[32px] h-[32px] shrink-0 flex items-center justify-center text-[22px]">
              🏡
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-bold text-[#111827] truncate">{h.name}</div>
              <div className="text-[12px] text-[#6B7280] truncate">
                {h.location} · Value {formatRand(Math.round(h.price * 0.85))}
              </div>
            </div>
            <button
              type="button"
              disabled={!sim.alive}
              onClick={() => onSellHouse(h.uid)}
              className="h-[30px] px-2.5 rounded-[6px] bg-[#EF4444] text-white text-[11px] font-bold shrink-0"
            >
              Sell
            </button>
          </div>
        ))}
        {ownedShops.map((biz) =>
          renderRow({
            key: biz.uid,
            emoji: '🏪',
            title: biz.customName || biz.name,
            subtitle: `Stock ${biz.stock ?? 0}% · Staff ${biz.staffCount ?? 0} · Till ${formatRand(biz.tillCash ?? 0)}`,
            right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
            onClick: () => onOpenBusinessManage(biz.uid),
          })
        )}

        {/* 5. MARKETPLACE (ORIGINAL MZANSI CARS, HOUSES, BUSINESSES) */}
        {renderSectionHeader('SA Marketplace')}
        {renderRow({
          key: 'cat_my_businesses',
          emoji: '📊',
          title: `My Businesses (${ownedShops.length})`,
          subtitle: 'Manage stock, pricing, staff & till cash',
          right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
          onClick: () => setScreen('MY_BUSINESSES'),
        })}
        {(() => {
          const bizGate = checkFeatureGate(sim, { unlockAge: 21, field: 'Business', readyLabel: '✅ Qualified - Open' });
          const carGate = checkFeatureGate(sim, { unlockAge: 21, field: 'Learners', readyLabel: '✅ Qualified - Browse' });
          const houseGate = checkFeatureGate(sim, { unlockAge: 25, field: null, readyLabel: '✅ Qualified - Browse' });
          const invGate = checkFeatureGate(sim, { unlockAge: 18, field: 'Finance', readyLabel: '✅ Qualified - Invest' });
          return (
            <>
              {renderRow({
                key: 'cat_buy_business',
                emoji: bizGate.state === 'locked_age' ? '🔒' : '🏪',
                title: `Buy or Build a Business (${SA_SHOPS.length})`,
                subtitle: bizGate.state === 'qualified' ? '✅ Qualified · Buy Existing or Build Your Own' : bizGate.statusText,
                right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                onClick: () => {
                  if (bizGate.state !== 'qualified' && onGateBlocked) {
                    onGateBlocked({
                      title: 'Start Business',
                      unlockAge: 21,
                      field: 'Business',
                      reason: bizGate.reasonText,
                    });
                    return;
                  }
                  setScreen('SHOPS');
                },
              })}
              {renderRow({
                key: 'cat_cars',
                emoji: carGate.state === 'locked_age' ? '🔒' : '🚗',
                title: `Cars (${SA_CARS.length} Vehicles)`,
                subtitle: carGate.state === 'qualified' ? '✅ Qualified · 4 SA Garages · Tazz to Cullinan' : carGate.statusText,
                right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                onClick: () => {
                  if (carGate.state !== 'qualified' && onGateBlocked) {
                    onGateBlocked({
                      title: 'Buy / Drive Car',
                      unlockAge: 21,
                      field: 'Learners',
                      reason: carGate.reasonText,
                    });
                    return;
                  }
                  setScreen('GARAGES');
                },
              })}
              {renderRow({
                key: 'cat_houses',
                emoji: houseGate.state === 'locked_age' ? '🔒' : '🏠',
                title: `Houses / Property (${SA_HOUSES.length} Homes)`,
                subtitle: houseGate.state === 'qualified' ? '✅ Qualified · All 9 SA Provinces · RDP to Clifton' : houseGate.statusText,
                right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                onClick: () => {
                  if (houseGate.state !== 'qualified' && onGateBlocked) {
                    onGateBlocked({
                      title: 'Buy House (Bond)',
                      unlockAge: 25,
                      field: null,
                      reason: houseGate.reasonText,
                    });
                    return;
                  }
                  setScreen('HOUSES');
                },
              })}
              {onOpenBusinessHub &&
                renderRow({
                  key: 'cat_ventures',
                  emoji: bizGate.state === 'locked_age' ? '🔒' : '🏢',
                  title: 'Ventures & SA Tenders',
                  subtitle: bizGate.state === 'qualified' ? '50 Companies · Investors · CSD' : bizGate.statusText,
                  right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                  onClick: () => {
                    if (bizGate.state !== 'qualified' && onGateBlocked) {
                      onGateBlocked({
                        title: 'Start Business & Tenders',
                        unlockAge: 21,
                        field: 'Business',
                        reason: bizGate.reasonText,
                      });
                      return;
                    }
                    onOpenBusinessHub();
                  },
                })}

              {/* 6. ORIGINAL INVESTMENTS (existing game systems only) */}
              {renderSectionHeader('Investments')}
              {renderRow({
                key: 'orig_jse_stocks',
                emoji: invGate.state === 'locked_age' ? '🔒' : '📈',
                title: 'JSE Stock Market',
                subtitle: invGate.state === 'qualified' ? `Owned Value: ${formatRand(stockValue)} · Sasol, Capitec, MTN, Shoprite, Naspers` : invGate.statusText,
                right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                onClick: () => {
                  if (invGate.state !== 'qualified' && onGateBlocked) {
                    onGateBlocked({
                      title: 'Investing / Stocks',
                      unlockAge: 18,
                      field: 'Finance',
                      reason: invGate.reasonText,
                    });
                    return;
                  }
                  setScreen('STOCKS');
                },
              })}
              {onOpenInvestments &&
                renderRow({
                  key: 'orig_live_markets',
                  emoji: invGate.state === 'locked_age' ? '🔒' : '📊',
                  title: 'Live Markets',
                  subtitle: invGate.state === 'qualified' ? '240 Assets · 5s Charts' : invGate.statusText,
                  right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
                  onClick: () => {
                    if (invGate.state !== 'qualified' && onGateBlocked) {
                      onGateBlocked({
                        title: 'Live Markets Investing',
                        unlockAge: 18,
                        field: 'Finance',
                        reason: invGate.reasonText,
                      });
                      return;
                    }
                    onOpenInvestments();
                  },
                })}
            </>
          );
        })()}

        {/* 7. OCCUPATION SHORTCUT */}
        {onOpenOccupation && (
          <>
            {renderSectionHeader('Career')}
            {renderRow({
              key: 'cat_occupation',
              emoji: '💼',
              title: 'Occupation & Freelance Gigs',
              subtitle: 'Just For You, Freelance Gigs, Recruiter & Careers',
              right: <span className="text-[16px] text-[#9CA3AF]">&gt;</span>,
              onClick: onOpenOccupation,
            })}
          </>
        )}
      </main>

      {/* STICKY TEAL BOTTOM BUTTON: PLAYER'S OWN MZANSI RETAIL & GROCERIES */}
      {renderShoppingFooter()}
    </div>
  );
};
