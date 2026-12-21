import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Hammer,
  Package,
  ShieldCheck,
  Sparkles,
  Store,
  Tag,
  TrendingDown,
  TrendingUp,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  BUSINESS_UPGRADES,
  BusinessListingDef,
  BusinessPriceTier,
  BusinessSupplierKind,
  BusinessUpgradeId,
  formatRand,
  getBusinessDef,
  getBusinessSellQuote,
  getSuggestedBusinessName,
  getSupplierQuote,
  normalizeOwnedBusiness,
  SimState,
} from '../game/mylife';
import {
  ensureStaffRoster,
  generateHireCandidates,
  getBusinessIdentity,
  getCrashOutOpeningLine,
  giveStaffWarning,
  hireCandidateToBusiness,
  INTERVIEW_ANSWERS,
  resolveFireStaffChoice,
  type FireChoiceId,
  type HireCandidate,
  type StaffMember,
} from '../game/businessStaffAndWar';

interface BuildBusinessModalProps {
  sim: SimState;
  shop: BusinessListingDef;
  onConfirmBuild: (shop: BusinessListingDef, customName: string) => void;
  onClose: () => void;
}

export const BuildBusinessModal: React.FC<BuildBusinessModalProps> = ({
  sim,
  shop,
  onConfirmBuild,
  onClose,
}) => {
  const [customName, setCustomName] = useState(() => getSuggestedBusinessName(sim.name, shop));
  const [submitting, setSubmitting] = useState(false);

  const canAfford = sim.money >= shop.buildPrice;
  const trimmed = customName.trim();
  const canSubmit = !submitting && sim.alive && canAfford && trimmed.length >= 2;

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#0B0D12] flex items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Build ${shop.name}`}
    >
      <div className="w-full h-full sm:h-auto sm:max-w-md bg-[#14151B] border border-white/15 sm:rounded-2xl text-white overflow-hidden shadow-2xl flex flex-col">
        <div className="px-3 py-3 border-b border-white/10 flex items-center justify-between gap-2 bg-[#1A1C24] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-xs font-extrabold flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Life
          </button>
          <div className="min-w-0 text-center">
            <h2 className="text-sm font-extrabold truncate">Build {shop.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4 flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="text-[11px] text-white/55">Build Cost</div>
              <div className={`text-base font-black font-mono mt-0.5 ${canAfford ? 'text-[#22C55E]' : 'text-[#F87171]'}`}>
                {formatRand(shop.buildPrice)}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="text-[11px] text-white/55">Build Time</div>
              <div className="text-base font-black font-mono mt-0.5 text-[#FACC15]">2 × +5 Months</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="build-business-name" className="block text-xs font-bold uppercase tracking-wider text-white/75">
              Name Your Business
            </label>
            <input
              id="build-business-name"
              type="text"
              maxLength={40}
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-[#0D0E13] border border-white/20 px-3.5 text-sm font-semibold text-white"
            />
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[44px] rounded-xl border border-white/20 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!canSubmit}
              onClick={() => {
                if (!canSubmit) return;
                setSubmitting(true);
                onConfirmBuild(shop, trimmed);
              }}
              className={`flex-[1.5] min-h-[44px] rounded-xl text-xs font-black ${
                canSubmit ? 'bg-[#22C55E] text-black' : 'bg-white/10 text-white/40'
              }`}
            >
              🧱 Start Building (-{formatRand(shop.buildPrice)})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

type ManageActionTab = 'OVERVIEW' | 'STOCK' | 'PRICES' | 'STAFF' | 'UPGRADES' | 'SELL';

interface BusinessManageModalProps {
  sim: SimState;
  shopUid: string;
  onOrderStock: (shopUid: string, supplier: BusinessSupplierKind) => void;
  onDumpExpired: (shopUid: string) => void;
  onSetPriceTier: (shopUid: string, tier: BusinessPriceTier) => void;
  onHireStaff: (shopUid: string) => void;
  onFireStaff: (shopUid: string) => void;
  onVisitShop: (shopUid: string) => void;
  onRepairShop: (shopUid: string) => void;
  onBuyUpgrade: (shopUid: string, upgradeId: BusinessUpgradeId) => void;
  onConfirmSell: (shopUid: string) => void;
  onUpdateSim?: (next: SimState, msg?: string, tone?: 'good' | 'bad' | 'normal') => void;
  onOpenEmbezzle?: (shopUid: string) => void;
  onGoToLife?: () => void;
  onGoToStats?: () => void;
  onClose: () => void;
}

export const BusinessManageModal: React.FC<BusinessManageModalProps> = ({
  sim,
  shopUid,
  onOrderStock,
  onDumpExpired,
  onSetPriceTier,
  onVisitShop,
  onRepairShop,
  onBuyUpgrade,
  onConfirmSell,
  onUpdateSim,
  onOpenEmbezzle,
  onGoToLife,
  onGoToStats,
  onClose,
}) => {
  const [tab, setTab] = useState<ManageActionTab>('OVERVIEW');
  const [busySell, setBusySell] = useState(false);

  // Interactive Scene Popup State (guarantees EVERY button gives real visual feedback!)
  const [scenePopup, setScenePopup] = useState<{
    emoji: string;
    title: string;
    body: string;
    tone: 'good' | 'bad' | 'normal';
    deliveryAnim?: boolean;
    beforeAfter?: boolean;
  } | null>(null);

  // Visit Shop Mini-Scene
  const [visitSceneOpen, setVisitSceneOpen] = useState(false);

  // Price Slider State
  const [priceSlider, setPriceSlider] = useState<number>(() => {
    const raw = (sim.ownedShops ?? []).find((s) => s.uid === shopUid);
    const tier = raw ? normalizeOwnedBusiness(raw).priceTier : 'Normal';
    return tier === 'Cheap' ? 0 : tier === 'Expensive' ? 2 : 1;
  });

  // Sell Negotiation
  const [counterAsked, setCounterAsked] = useState(false);

  // Full 3-Step Hire Interview State
  const [hireStep, setHireStep] = useState<'closed' | 'pick' | 'interview'>('closed');
  const [selectedCandidate, setSelectedCandidate] = useState<HireCandidate | null>(null);

  // Full 3-Step Fire Staff Crash-Out Scene State
  const [fireStep, setFireStep] = useState<'closed' | 'pick' | 'confirm' | 'dialogue'>('closed');
  const [fireTarget, setFireTarget] = useState<StaffMember | null>(null);
  const [flyingStaffId, setFlyingStaffId] = useState<string | null>(null);

  const rawShopIndex = (sim.ownedShops ?? []).findIndex((s) => s.uid === shopUid);
  const rawShop = rawShopIndex >= 0 ? (sim.ownedShops ?? [])[rawShopIndex] : undefined;
  if (!rawShop) return null;

  const biz = normalizeOwnedBusiness(rawShop);
  const identity = getBusinessIdentity(biz, rawShopIndex);
  const roster = ensureStaffRoster(biz);
  const candidates = useMemo(() => generateHireCandidates(biz), [biz.uid, roster.length]);
  const def = getBusinessDef(biz.id);

  const stockPct = biz.stock ?? 0;
  const conditionPct = biz.condition ?? 80;
  const repStars = biz.reputation ?? 3.0;
  const staffCount = roster.length;
  const totalWages = roster.reduce((acc, s) => acc + s.wage, 0);
  const tillCash = biz.tillCash ?? 0;
  const lastProfit = biz.lastMonthlyProfit ?? 0;
  const isBuilt = biz.isBuilt !== false;
  const turnsLeft = biz.buildTurnsRemaining ?? 0;
  const repairCost = Math.max(1200, Math.round(biz.price * 0.04));
  const sellQuote = getBusinessSellQuote(biz);
  const lowOffer = Math.round(sellQuote.totalPayout * 0.85);
  const highOffer = Math.round(sellQuote.totalPayout * 1.12);

  const backToLife = () => {
    setScenePopup(null);
    if (onGoToLife) onGoToLife();
    else onClose();
  };

  const applyActionPopup = (
    emoji: string,
    title: string,
    body: string,
    tone: 'good' | 'bad' | 'normal' = 'good',
    extra?: { deliveryAnim?: boolean; beforeAfter?: boolean }
  ) => {
    setScenePopup({ emoji, title, body, tone, ...extra });
  };

  const stockBarColor =
    stockPct >= 50 ? 'bg-[#22C55E]' : stockPct >= 20 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]';
  const condBarColor =
    conditionPct >= 65 ? 'bg-[#22C55E]' : conditionPct >= 40 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]';

  const navTabs: { id: ManageActionTab; label: string }[] = [
    { id: 'OVERVIEW', label: 'Operations' },
    { id: 'STOCK', label: 'Order Stock' },
    { id: 'PRICES', label: 'Set Prices' },
    { id: 'STAFF', label: `Staff (${staffCount})` },
    { id: 'UPGRADES', label: 'Upgrades' },
    { id: 'SELL', label: 'Sell' },
  ];

  const handleVisitChoice = (kind: 'clean' | 'serve' | 'check_till') => {
    setVisitSceneOpen(false);
    onVisitShop(biz.uid);
    if (kind === 'clean') {
      applyActionPopup(
        '🧹',
        'Shop Sparkles!',
        `You mopped the aisles and wiped the counter at ${biz.customName}. Condition improved & Till collected (${formatRand(tillCash)})!`,
        'good',
        { beforeAfter: true }
      );
    } else if (kind === 'serve') {
      applyActionPopup(
        '😊',
        'Angry Customer Calmed!',
        `You jumped behind the counter at 7am, served the morning queue, and banked ${formatRand(tillCash)} from the till!`,
        'good'
      );
    } else {
      const sus = roster.some((s) => s.personality === 'thief' || s.resentful);
      applyActionPopup(
        sus ? '🕵️' : '✅',
        sus ? 'Till Audit Warning!' : 'Till Checks Out!',
        sus
          ? `You counted every note in ${biz.customName}'s till. A staff member looks nervous — watch Trust closely!`
          : `Every rand accounted for in ${biz.customName}! Banked ${formatRand(tillCash)}.`,
        sus ? 'bad' : 'good'
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[65] bg-[#0B0D12] flex flex-col text-white overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Manage ${biz.customName}`}
    >
      {/* ALWAYS-VISIBLE TOP BAR: [← Life] [My Businesses] [Stats] [X] */}
      <header className="px-3 py-2.5 border-b border-white/15 bg-[#12151E] flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={backToLife}
          className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-xs font-extrabold flex items-center gap-1 shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Life
        </button>

        <div className="min-w-0 text-center flex-1">
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-sm font-black truncate">{biz.customName}</span>
            <span className="text-[10.5px] font-mono font-bold text-[#22D3EE] shrink-0">
              Lv.{biz.level ?? 1}
            </span>
          </div>
          <div className="text-[10px] text-white/55 truncate">
            {identity.district} · {identity.branchVibe}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onGoToStats && (
            <button
              type="button"
              onClick={onGoToStats}
              className="min-h-[34px] px-2.5 rounded-full border border-white/20 text-[11px] font-bold hover:bg-white/10"
            >
              Stats
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to My Businesses"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* SUB-NAV TABS */}
      <div className="px-3 py-2 border-b border-white/10 bg-[#171A24] flex items-center gap-1.5 overflow-x-auto shrink-0">
        {navTabs.map((t) => {
          const active = tab === t.id;
          const isSell = t.id === 'SELL';
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                active
                  ? isSell
                    ? 'bg-[#EF4444] text-white'
                    : 'bg-white text-black'
                  : isSell
                  ? 'text-[#F87171] hover:bg-rose-500/15'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* SCROLLABLE MAIN BODY */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 max-w-2xl w-full mx-auto space-y-4 journal-scroll">
        {/* DISTINCT BUSINESS IDENTITY + CLEAR STATS STRIP */}
        <div className={`p-3.5 rounded-2xl bg-[#141720] border ${identity.borderClass} space-y-3`}>
          <p className="text-[11.5px] text-white/70 italic">&ldquo;{identity.storyBlurb}&rdquo;</p>

          <div className="text-[11px] font-mono tabular-nums text-white/90 bg-black/30 rounded-xl px-3 py-2 leading-relaxed">
            Cash: <span className="text-[#22C55E] font-bold">{formatRand(sim.money)}</span> | Stock:{' '}
            <span className={stockPct === 0 ? 'text-rose-400 font-black' : 'font-bold'}>{stockPct}%</span> | Staff:{' '}
            <span className="font-bold">{staffCount}</span> | Cond:{' '}
            <span className="font-bold">{conditionPct}%</span> | Rep:{' '}
            <span className="text-[#FACC15] font-bold">{repStars.toFixed(1)}/5</span> | Last Mo:{' '}
            <span className={lastProfit >= 0 ? 'text-[#22C55E] font-bold' : 'text-rose-400 font-bold'}>
              {lastProfit >= 0 ? '+' : ''}
              {formatRand(lastProfit)}
            </span>{' '}
            | Till: <span className="text-[#FACC15] font-bold">{formatRand(tillCash)}</span>
          </div>

          {/* CRITICAL WARNINGS */}
          {isBuilt && stockPct === 0 && (
            <div className="p-2.5 rounded-xl bg-rose-600/25 border border-rose-500/60 text-xs font-black text-rose-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-300" />
              ⚠️ NO STOCK! Customers are leaving! Order Stock NOW!
            </div>
          )}
          {(biz.staffTrust ?? 70) < 45 && staffCount > 0 && (
            <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-xs font-bold text-amber-200">
              ⚠️ Staff are unhappy ({biz.staffTrust ?? 70}% Trust) — they might steal or quit!
            </div>
          )}

          {/* BARS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {[
              { label: 'Stock', val: stockPct, cls: stockBarColor },
              { label: 'Condition', val: conditionPct, cls: condBarColor },
              { label: 'Security', val: biz.securityLevel ?? 30, cls: 'bg-sky-400' },
              { label: 'Staff Trust', val: biz.staffTrust ?? 70, cls: 'bg-purple-400' },
              { label: 'Community', val: biz.communityRep ?? 60, cls: 'bg-emerald-400' },
              { label: 'Supplier', val: biz.supplierTrust ?? 70, cls: 'bg-amber-400' },
            ].map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="flex justify-between text-[10.5px]">
                  <span className="text-white/60 font-semibold">{m.label}</span>
                  <span className="font-mono font-bold tabular-nums">{m.val}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full ${m.cls}`} style={{ width: `${m.val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* EXPIRED STOCK ALERT */}
        {biz.expiredStock && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-between gap-3">
            <span className="text-xs font-bold text-rose-200">⚠️ Expired stock on shelves!</span>
            <button
              type="button"
              onClick={() => {
                onDumpExpired(biz.uid);
                applyActionPopup('🗑️', 'Expired Stock Cleared', 'You cleared the spoiled items before the health inspector arrived.', 'normal');
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-600 text-xs font-black"
            >
              Dump Expired
            </button>
          </div>
        )}

        {/* TAB: OVERVIEW */}
        {tab === 'OVERVIEW' && (
          <div className="space-y-2.5">
            {!isBuilt && turnsLeft > 0 && (
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/35 text-xs text-amber-200 font-bold">
                <Hammer className="w-4 h-4 inline mr-1.5" />
                Under Construction — {turnsLeft} × +5 Months left.
              </div>
            )}

            <button
              type="button"
              disabled={!sim.alive || !isBuilt}
              onClick={() => setVisitSceneOpen(true)}
              className={`w-full min-h-[52px] px-4 rounded-xl text-left flex items-center justify-between gap-3 ${
                sim.alive && isBuilt
                  ? 'bg-[#22C55E] hover:bg-[#16A34A] text-black'
                  : 'bg-white/10 text-white/40 cursor-not-allowed'
              }`}
            >
              <div>
                <div className="text-sm font-black">
                  🏪 Visit Shop / Work Shift {tillCash > 0 ? `(Collect ${formatRand(tillCash)})` : ''}
                </div>
                <div className="text-[11px] opacity-80">Opens 7am mini-scene with choices</div>
              </div>
              <Sparkles className="w-5 h-5 shrink-0" />
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setTab('STOCK')} className="min-h-[50px] p-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-left">
                <div className="text-xs font-bold flex items-center gap-1.5"><Package className="w-4 h-4 text-[#22D3EE]" /> Order Stock</div>
                <div className="text-[10.5px] text-white/60">Wholesale, Local, Black Market</div>
              </button>
              <button type="button" onClick={() => setTab('PRICES')} className="min-h-[50px] p-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-left">
                <div className="text-xs font-bold flex items-center gap-1.5"><Tag className="w-4 h-4 text-[#FACC15]" /> Set Prices ({biz.priceTier ?? 'Normal'})</div>
                <div className="text-[10.5px] text-white/60">Interactive pricing slider</div>
              </button>
              <button type="button" onClick={() => setTab('STAFF')} className="min-h-[50px] p-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-left">
                <div className="text-xs font-bold flex items-center gap-1.5"><Users className="w-4 h-4 text-[#A78BFA]" /> Hire / Fire Staff</div>
                <div className="text-[10.5px] text-white/60">{staffCount} staff · Interviews &amp; Crash-outs</div>
              </button>
              <button type="button" onClick={() => setTab('UPGRADES')} className="min-h-[50px] p-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-left">
                <div className="text-xs font-bold flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#22C55E]" /> Upgrade Shop</div>
                <div className="text-[10.5px] text-white/60">{(biz.upgrades ?? []).length}/{BUSINESS_UPGRADES.length} installed</div>
              </button>
            </div>

            {onOpenEmbezzle && (
              <button
                type="button"
                onClick={() => onOpenEmbezzle(biz.uid)}
                className="w-full min-h-[48px] px-4 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-xs font-black text-amber-200 flex items-center justify-between"
              >
                <span>💰 Embezzle From This Business</span>
                <span className="text-[10.5px] text-rose-300">Pension · Suppliers · Tax</span>
              </button>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!sim.alive || sim.money < repairCost}
                onClick={() => {
                  onRepairShop(biz.uid);
                  applyActionPopup(
                    '✨',
                    'Cleaned & Repaired!',
                    `Fresh paint, swept floors, and sparkling shelves at ${biz.customName}! Rep +10%, Condition boosted (-${formatRand(repairCost)}).`,
                    'good',
                    { beforeAfter: true }
                  );
                }}
                className={`flex-1 min-h-[46px] px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${
                  sim.alive && sim.money >= repairCost
                    ? 'border-white/25 hover:bg-white/10 text-white'
                    : 'border-white/10 text-white/40'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" /> Clean &amp; Repair (-{formatRand(repairCost)})
              </button>
              <button
                type="button"
                onClick={() => setTab('SELL')}
                className="min-h-[46px] px-4 rounded-xl border border-rose-500/45 bg-rose-500/15 hover:bg-rose-500/25 text-xs font-bold text-rose-200"
              >
                Sell Shop
              </button>
            </div>
          </div>
        )}

        {/* TAB: ORDER STOCK (3 Suppliers + Delivery Animation) */}
        {tab === 'STOCK' && (
          <div className="space-y-2.5">
            {(['wholesale', 'local', 'dodgy'] as BusinessSupplierKind[]).map((kind) => {
              const quote = getSupplierQuote(biz, kind);
              const canAfford = sim.alive && isBuilt && sim.money >= quote.cost;
              const title =
                kind === 'wholesale'
                  ? '📦 Wholesale Depot (Cheap, Slow)'
                  : kind === 'local'
                  ? '🚚 Local SA Supplier (Fast, Pricey)'
                  : '🤫 Black Market Supplier (Very Cheap, 30% Police Risk)';
              return (
                <div
                  key={kind}
                  className="p-3.5 rounded-xl bg-white/[0.04] border border-white/12 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold">{title}</div>
                    <div className="text-[11px] text-[#22D3EE] font-semibold">
                      +{quote.stockGain}% Stock · {quote.arrivalLabel}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => {
                      onOrderStock(biz.uid, kind);
                      applyActionPopup(
                        '🚚',
                        kind === 'dodgy' ? 'Backdoor Delivery Arrived!' : 'Stock Ordered!',
                        kind === 'dodgy'
                          ? `You ordered cheap black-market stock (-${formatRand(quote.cost)}) for ${biz.customName}. Watch for health inspectors & SAPS!`
                          : `Delivery van heading to ${biz.customName} (+${quote.stockGain}% Stock, -${formatRand(quote.cost)})!`,
                        kind === 'dodgy' ? 'normal' : 'good',
                        { deliveryAnim: true }
                      );
                    }}
                    className={`min-h-[44px] px-3.5 rounded-xl text-xs font-black font-mono shrink-0 ${
                      canAfford ? 'bg-white text-black hover:bg-white/90' : 'bg-white/10 text-white/40'
                    }`}
                  >
                    {formatRand(quote.cost)}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB: SET PRICES (Interactive Slider + Preview) */}
        {tab === 'PRICES' && (
          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/12 space-y-4">
            <div className="flex justify-between text-xs font-black">
              <span className={priceSlider === 0 ? 'text-[#22C55E]' : 'text-white/50'}>Cheap</span>
              <span className={priceSlider === 1 ? 'text-[#FACC15]' : 'text-white/50'}>Normal</span>
              <span className={priceSlider === 2 ? 'text-rose-400' : 'text-white/50'}>Expensive</span>
            </div>
            <input
              type="range"
              min={0}
              max={2}
              step={1}
              value={priceSlider}
              onChange={(e) => setPriceSlider(Number(e.target.value))}
              className="w-full accent-[#22C55E] h-2 cursor-pointer"
            />
            <div className="p-3 rounded-xl bg-black/40 text-xs text-white/85 leading-relaxed">
              {priceSlider === 0 && 'Cheap = More customers (+15%), less profit per item, Community Rep climbs fast!'}
              {priceSlider === 1 && 'Normal = Balanced township pricing, steady customers & healthy margins.'}
              {priceSlider === 2 && 'Expensive = Less customers, +38% more profit per item, but Community Rep drops!'}
            </div>
            <button
              type="button"
              onClick={() => {
                const tier: BusinessPriceTier = priceSlider === 0 ? 'Cheap' : priceSlider === 2 ? 'Expensive' : 'Normal';
                onSetPriceTier(biz.uid, tier);
                applyActionPopup(
                  '🏷️',
                  `Prices Set to ${tier}`,
                  `${biz.customName}'s price board has been updated to ${tier}.`,
                  tier === 'Expensive' ? 'normal' : 'good'
                );
              }}
              className="w-full min-h-[48px] rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-black text-sm font-black"
            >
              Confirm Price Tier
            </button>
          </div>
        )}

        {/* TAB: STAFF ROSTER (INTERVIEW TO HIRE + 3-STEP CRASH-OUT TO FIRE) */}
        {tab === 'STAFF' && (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-sm">Team: {staffCount} / 5 Staff</div>
                <div className="text-white/60">Monthly Wages: <strong className="text-white font-mono">{formatRand(totalWages)}/mo</strong></div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={!sim.alive || staffCount >= 5 || sim.money < 1500}
                  onClick={() => setHireStep('pick')}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-black ${
                    sim.alive && staffCount < 5 && sim.money >= 1500
                      ? 'bg-[#22C55E] text-black'
                      : 'bg-white/10 text-white/40'
                  }`}
                >
                  + Hire Cashier
                </button>
                <button
                  type="button"
                  disabled={!sim.alive || staffCount <= 0}
                  onClick={() => setFireStep('pick')}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-black border ${
                    sim.alive && staffCount > 0
                      ? 'border-rose-500/50 bg-rose-500/15 text-rose-200'
                      : 'border-white/10 text-white/40'
                  }`}
                >
                  − Fire Staff
                </button>
              </div>
            </div>

            {roster.length === 0 ? (
              <div className="p-6 text-center rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/60">
                No staff hired yet. Tap [+ Hire Cashier] to interview 3 candidates!
              </div>
            ) : (
              <div className="space-y-2">
                {roster.map((s) => (
                  <div
                    key={s.id}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                      flyingStaffId === s.id
                        ? 'animate-staff-fly-away bg-rose-500/20 border-rose-500/50'
                        : 'bg-white/[0.04] border-white/12'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-11 h-11 rounded-full ${s.accentBg} flex items-center justify-center text-2xl shrink-0`}>
                        {s.avatarEmoji}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">
                          {s.name} · {s.age} · {s.role}
                        </div>
                        <div className="text-[11px] text-white/65 truncate">
                          Trust <strong className={s.trust < 50 ? 'text-rose-400' : 'text-emerald-400'}>{s.trust}%</strong> · {s.vibe} · {s.monthsWorked}m
                        </div>
                        {s.resentful && <div className="text-[10px] font-bold text-rose-300">⚠️ Resentful after near-firing</div>}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-mono font-bold text-white/90">{formatRand(s.wage)}/mo</div>
                      <button
                        type="button"
                        onClick={() => {
                          setFireTarget(s);
                          setFireStep('confirm');
                        }}
                        className="text-[10.5px] font-bold text-rose-300 hover:text-rose-200 underline mt-0.5"
                      >
                        Fire
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: UPGRADES */}
        {tab === 'UPGRADES' && (
          <div className="space-y-2.5">
            {BUSINESS_UPGRADES.map((upg) => {
              const owned = (biz.upgrades ?? []).includes(upg.id);
              const canBuy = sim.alive && !owned && sim.money >= upg.cost;
              return (
                <div
                  key={upg.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                    owned ? 'bg-[#22C55E]/10 border-[#22C55E]/40' : 'bg-white/[0.04] border-white/12'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold">{upg.emoji} {upg.name}</div>
                    <div className="text-[11px] text-white/65">{upg.effectText}</div>
                  </div>
                  {owned ? (
                    <span className="px-3 py-1 rounded-lg bg-[#22C55E]/20 text-[#22C55E] text-xs font-extrabold">Installed</span>
                  ) : (
                    <button
                      type="button"
                      disabled={!canBuy}
                      onClick={() => {
                        onBuyUpgrade(biz.uid, upg.id);
                        applyActionPopup(upg.emoji, `${upg.name} Installed!`, `${upg.effectText} — now active at ${biz.customName}!`, 'good');
                      }}
                      className={`min-h-[42px] px-3 rounded-xl text-xs font-black font-mono ${
                        canBuy ? 'bg-white text-black' : 'bg-white/10 text-white/40'
                      }`}
                    >
                      {formatRand(upg.cost)}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB: SELL NEGOTIATION */}
        {tab === 'SELL' && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/35 space-y-3">
            <div className="flex items-center gap-2 text-sm font-black">
              <Building2 className="w-5 h-5 text-rose-400" /> Buyer Offer — {biz.customName}
            </div>
            <p className="text-xs text-white/80">
              A township buyer looked around and whispered: &ldquo;I&apos;ll give you{' '}
              <strong className="text-amber-300">{formatRand(counterAsked ? highOffer : lowOffer)}</strong> cash today.&rdquo;
            </p>
            <div className="flex gap-2">
              {!counterAsked && (
                <button
                  type="button"
                  onClick={() => {
                    setCounterAsked(true);
                    applyActionPopup('🤝', 'Counter-Offer Accepted!', `You pushed hard and the buyer raised their offer to ${formatRand(highOffer)}!`, 'good');
                  }}
                  className="flex-1 min-h-[46px] rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-black"
                >
                  Counter Higher ({formatRand(highOffer)})
                </button>
              )}
              <button
                type="button"
                disabled={busySell || !sim.alive}
                onClick={() => {
                  if (busySell) return;
                  setBusySell(true);
                  onConfirmSell(biz.uid);
                }}
                className="flex-1 min-h-[46px] rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black"
              >
                Sell Now (+{formatRand(sellQuote.totalPayout)})
              </button>
            </div>
          </div>
        )}
      </div>

      {/* === POPUP: 7AM VISIT SHOP MINI-SCENE === */}
      {visitSceneOpen && (
        <div className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#141720] border border-emerald-400/40 p-5 space-y-4">
            <div className="text-4xl">🌅</div>
            <h3 className="text-lg font-black">7:00 AM at {biz.customName}</h3>
            <p className="text-sm text-white/80">
              You arrive at 7am. The shop floor is dirty and a customer at the front is angry about waiting. What do you do?
            </p>
            <div className="space-y-2">
              <button type="button" onClick={() => handleVisitChoice('clean')} className="w-full min-h-[50px] px-4 rounded-xl bg-white/10 hover:bg-white/20 text-left text-sm font-bold">
                🧹 Clean Shop (+Condition &amp; Rep, Collect Till)
              </button>
              <button type="button" onClick={() => handleVisitChoice('serve')} className="w-full min-h-[50px] px-4 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-black text-left text-sm font-black">
                😊 Serve Customers (+Cash, +Rep, Collect Till)
              </button>
              <button type="button" onClick={() => handleVisitChoice('check_till')} className="w-full min-h-[50px] px-4 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-left text-sm font-bold text-amber-200">
                🔍 Check Till Closely (Reveals theft &amp; collects till)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === POPUP: HIRE STAFF — STEP 1 PICK CANDIDATE === */}
      {hireStep === 'pick' && (
        <div className="fixed inset-0 z-[80] bg-[#0B0D12] flex flex-col p-4 overflow-y-auto">
          <div className="max-w-lg w-full mx-auto space-y-3 my-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black">Choose a Candidate to Interview</h3>
              <button type="button" onClick={() => setHireStep('closed')} className="p-2 rounded-full bg-white/10"><X className="w-4 h-4" /></button>
            </div>
            {candidates.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedCandidate(c);
                  setHireStep('interview');
                }}
                className="w-full p-4 rounded-2xl bg-[#141720] border border-white/15 hover:border-[#22C55E] text-left flex items-center gap-3.5"
              >
                <div className={`w-12 h-12 rounded-full ${c.accentBg} flex items-center justify-center text-3xl shrink-0`}>
                  {c.avatarEmoji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-black">{c.name} — {c.age} — {c.experienceLabel}</div>
                  <div className="text-xs font-mono text-[#22C55E]">{formatRand(c.wage)}/mo · Trust {c.trust}%</div>
                  <div className="text-xs text-white/65">{c.vibe}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* === POPUP: HIRE STAFF — STEP 2 INTERVIEW === */}
      {hireStep === 'interview' && selectedCandidate && (
        <div className="fixed inset-0 z-[82] bg-[#0B0D12] flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl bg-[#141720] border border-emerald-400/40 p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 rounded-full ${selectedCandidate.accentBg} flex items-center justify-center text-3xl`}>
                {selectedCandidate.avatarEmoji}
              </div>
              <div>
                <h3 className="text-lg font-black">Interview: {selectedCandidate.name}</h3>
                <div className="text-xs text-white/60">Onboarding fee R1,500 · {formatRand(selectedCandidate.wage)}/mo</div>
              </div>
            </div>
            <p className="p-3 rounded-xl bg-black/40 text-sm italic text-white/90">
              {selectedCandidate.interviewQuestion}
            </p>
            <div className="space-y-2">
              {INTERVIEW_ANSWERS.map((ans) => (
                <button
                  key={ans.id}
                  type="button"
                  onClick={() => {
                    const res = hireCandidateToBusiness(sim, biz.uid, selectedCandidate, ans.id);
                    setHireStep('closed');
                    setSelectedCandidate(null);
                    if (res.ok && onUpdateSim) {
                      onUpdateSim(res.state, res.msg, 'good');
                    }
                    applyActionPopup('💼', res.ok ? `You Hired ${selectedCandidate.name}!` : 'Cannot Hire', res.msg, res.ok ? 'good' : 'bad');
                  }}
                  className="w-full p-3.5 rounded-xl bg-white/[0.06] hover:bg-emerald-500/20 border border-white/15 text-left"
                >
                  <div className="text-xs font-bold">{ans.label}</div>
                  <div className="text-[11px] text-emerald-300 mt-0.5">{ans.effectText}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === POPUP: FIRE STAFF — STEP 1 PICK === */}
      {fireStep === 'pick' && (
        <div className="fixed inset-0 z-[80] bg-[#0B0D12] flex flex-col p-4 overflow-y-auto">
          <div className="max-w-lg w-full mx-auto space-y-3 my-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-rose-300">Who Do You Want To Fire?</h3>
              <button type="button" onClick={() => setFireStep('closed')} className="p-2 rounded-full bg-white/10"><X className="w-4 h-4" /></button>
            </div>
            {roster.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setFireTarget(s);
                  setFireStep('confirm');
                }}
                className="w-full p-4 rounded-2xl bg-[#141720] border border-white/15 hover:border-rose-500 text-left flex items-center gap-3.5"
              >
                <div className={`w-12 h-12 rounded-full ${s.accentBg} flex items-center justify-center text-3xl shrink-0`}>
                  {s.avatarEmoji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-black">{s.name} - {s.age} - {s.role}</div>
                  <div className="text-xs text-white/70">Trust {s.trust}% · {s.vibe} · {s.monthsWorked} months</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* === POPUP: FIRE STAFF — STEP 2 CONFIRM === */}
      {fireStep === 'confirm' && fireTarget && (
        <div className="fixed inset-0 z-[82] bg-black/95 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl bg-[#181217] border border-rose-500/45 p-5 space-y-4 text-center">
            <div className="text-5xl">{fireTarget.avatarEmoji}</div>
            <h3 className="text-lg font-black">Fire {fireTarget.name}?</h3>
            <p className="text-sm text-white/85">
              Are you sure you want to fire <strong>{fireTarget.name}</strong>? {fireTarget.pronoun === 'she' ? 'She' : 'He'} has been with you for{' '}
              <strong>{fireTarget.monthsWorked} months</strong>. {fireTarget.pronoun === 'she' ? 'She' : 'He'} will NOT take this well.
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setFireStep('dialogue')}
                className="w-full min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-500 text-sm font-black"
              >
                Yes, Fire {fireTarget.pronoun === 'she' ? 'Her' : 'Him'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const res = giveStaffWarning(sim, biz.uid, fireTarget.id);
                  if (onUpdateSim) onUpdateSim(res.state, res.msg, 'normal');
                  setFireStep('closed');
                  setFireTarget(null);
                  applyActionPopup('⚠️', 'Written Warning Issued', res.msg, 'normal');
                }}
                className="w-full min-h-[46px] rounded-xl bg-amber-500/20 border border-amber-400/40 text-xs font-bold text-amber-200"
              >
                Give Warning Instead
              </button>
              <button
                type="button"
                onClick={() => {
                  setFireStep('closed');
                  setFireTarget(null);
                }}
                className="w-full min-h-[46px] rounded-xl border border-white/20 text-xs font-bold"
              >
                No, Keep {fireTarget.pronoun === 'she' ? 'Her' : 'Him'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === POPUP: FIRE STAFF — STEP 3 FULL-SCREEN CRASH-OUT DIALOGUE === */}
      {fireStep === 'dialogue' && fireTarget && (
        <div className="fixed inset-0 z-[85] bg-[#0B0D12] flex flex-col justify-center p-4 overflow-y-auto">
          <div className="max-w-lg w-full mx-auto rounded-2xl bg-[#181217] border border-rose-500/50 p-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className={`w-16 h-16 rounded-full ${fireTarget.accentBg} flex items-center justify-center text-4xl shrink-0`}>
                {fireTarget.avatarEmoji}
              </div>
              <div>
                <div className="text-[10.5px] font-black uppercase tracking-wider text-rose-300">
                  {fireTarget.personality.toUpperCase()} PERSONALITY · CRASH-OUT SCENE
                </div>
                <h3 className="text-xl font-black">{fireTarget.name}</h3>
              </div>
            </div>
            <p className="p-3.5 rounded-xl bg-black/45 text-sm font-semibold text-rose-100 leading-relaxed">
              {getCrashOutOpeningLine(fireTarget)}
            </p>
            <div className="space-y-2">
              {(
                [
                  { id: 'business_is_business', label: 'A) "Sorry, business is business."', sub: 'Leaves quietly · Community Rep -5%' },
                  { id: 'accuse_stealing', label: 'B) "You were stealing from the till!"', sub: 'CRASHES OUT! Rep -15%, Trust -10%, 20% police leak' },
                  { id: 'severance_2000', label: 'C) "I’ll give you R2,000 severance, go in peace."', sub: '-R2,000 · No rep loss, calm exit' },
                  { id: 'one_more_chance', label: 'D) "Okay fine, stay — one more chance."', sub: 'Stays · Trust +5%, becomes resentful' },
                ] as { id: FireChoiceId; label: string; sub: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    const targetId = fireTarget.id;
                    const res = resolveFireStaffChoice(sim, biz.uid, targetId, opt.id);
                    if (res.fired) setFlyingStaffId(targetId);
                    window.setTimeout(() => {
                      setFlyingStaffId(null);
                      if (onUpdateSim) onUpdateSim(res.state, res.msg, res.tone);
                      setFireStep('closed');
                      setFireTarget(null);
                      applyActionPopup(res.fired ? '🚪' : '🤝', res.fired ? `${fireTarget.name} Fired` : `${fireTarget.name} Stayed`, res.msg, res.tone);
                    }, res.fired ? 450 : 0);
                  }}
                  className="w-full p-3.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-left"
                >
                  <div className="text-xs font-black">{opt.label}</div>
                  <div className="text-[11px] text-white/65">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === UNIVERSAL ACTION RESULT POPUP WITH BIG BLUE [Continue → Back to Life] === */}
      {scenePopup && (
        <div className="fixed inset-0 z-[92] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl bg-[#141720] border border-white/20 p-6 text-center space-y-4 shadow-2xl">
            <div className={`text-5xl ${scenePopup.deliveryAnim ? 'animate-delivery-truck inline-block' : ''}`}>
              {scenePopup.emoji}
            </div>
            {scenePopup.beforeAfter && (
              <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                <div className="p-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-200">Before: Dusty</div>
                <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-200">After: Sparkling ✨</div>
              </div>
            )}
            <h3 className="text-xl font-black">{scenePopup.title}</h3>
            <p className="text-sm text-white/85 leading-relaxed">{scenePopup.body}</p>
            <button
              type="button"
              onClick={backToLife}
              className="w-full min-h-[50px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-black text-white"
            >
              Continue → Back to Life
            </button>
            <button
              type="button"
              onClick={() => setScenePopup(null)}
              className="w-full py-2 text-xs font-bold text-white/60 hover:text-white"
            >
              Stay In Business Manager
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
