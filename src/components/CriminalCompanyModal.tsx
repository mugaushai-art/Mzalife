import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { formatRand, SimState } from '../game/mylife';
import {
  ensureCriminalCompanyState,
  getHeatStatusLabel,
  getNextStreetRank,
  getRepStatusLabel,
  getStreetRank,
  getSyndicateProduct,
  getSyndicateTerritory,
  HijackerRankId,
  RotatingStreetEvent,
  RotatingStreetEventChoice,
  STREET_HUSTLER_EVENTS,
  StreetRankDef,
  SYNDICATE_CREW_ROLES,
  SYNDICATE_PRODUCTS,
  SYNDICATE_TERRITORIES,
  SyndicateCrewRoleId,
  SyndicateProductId,
  SyndicateTerritoryId,
} from '../game/criminalCompany';
import { StreetRankUpModal } from './StreetRankUpModal';

interface CriminalCompanyModalProps {
  sim: SimState;
  onFoundCompany: (name: string) => void;
  onRenameCompany: (name: string) => void;
  onDepositCash: (amount: number) => void;
  onWithdrawCash: (amount: number) => void;
  onSelectProduct: (productId: SyndicateProductId) => void;
  onSetPrice: (price: number) => void;
  onSelectTerritory: (territoryId: SyndicateTerritoryId) => void;
  onBuySupply: (units: number, supplier: 'small' | 'cartel') => void;
  onHireCrew: (role: SyndicateCrewRoleId) => void;
  onFireCrew: (role: SyndicateCrewRoleId) => void;
  onRunCycle: () => { ok: boolean; msg: string; cashDelta: number; soldUnits: number; heat: number; rep?: number } | void;
  onAdvanceHijackRank: (target: HijackerRankId) => void;
  onRunHijackJob: () => void;
  onResolveCrisis: (action: 'bribe_2000' | 'fight_rivals' | 'move_territory' | 'hire_lookout' | 'lay_low') => void;
  onCustomEvent?: (opts: {
    logText: string;
    moneyDelta?: number;
    heatDelta?: number;
    repDelta?: number;
    stockDelta?: number;
    happyDelta?: number;
    plugStatus?: 'Neutral' | 'Friendly' | 'Cut Off';
    rivalStatus?: 'Hostile' | 'Truce' | 'Respects You';
    coolHeatCooldownMonths?: number;
    moveToTerritory?: SyndicateTerritoryId;
    toast: string;
    tone: 'good' | 'bad';
  }) => void;
  onClose: () => void;
}

const SELL_STORIES = [
  'A taxi driver bought 2 for his kids and tipped extra.',
  'A gogo stopped by looking for a clean phone for her grandson.',
  'A rival tried to grab your bag, your street instinct saved the stash.',
  'It drizzled all afternoon so sales dipped, you shared amagwinya with regulars.',
  'Salary Friday at the rank — customers paid fast with no haggling.',
  'One buyer tried to bargain hard, you stood firm and got your price.',
  'A braai crowd bought everything quick before sundown.',
  'A Metro van cruised past slowly — you acted cool like you were waiting for a taxi.',
  'A regular brought his cousin from across town to buy from you.',
  'You swept the corner first, kept it low-key, and moved stock fast.',
];

export const CriminalCompanyModal: React.FC<CriminalCompanyModalProps> = ({
  sim,
  onFoundCompany,
  onSelectProduct,
  onSelectTerritory,
  onBuySupply,
  onHireCrew,
  onFireCrew,
  onRunCycle,
  onRunHijackJob,
  onResolveCrisis,
  onCustomEvent,
  onClose,
}) => {
  const company = ensureCriminalCompanyState(
    sim.criminalCompany,
    sim.name,
    sim.actionCounters?.crimesCommittedCount ?? 0
  );
  const [nameInput, setNameInput] = useState(company.companyName);
  const [tab, setTab] = useState<'sell' | 'buy' | 'crew'>('sell');
  const [showProducts, setShowProducts] = useState(false);
  const [showTerritories, setShowTerritories] = useState(false);
  const [toast, setToast] = useState<{ text: string; tone: 'good' | 'bad' } | null>(null);
  const [lastResult, setLastResult] = useState<string | null>(company.lastCycleSummary || null);
  const [storyPopup, setStoryPopup] = useState<RotatingStreetEvent | null>(null);
  const [queuedRankUp, setQueuedRankUp] = useState<StreetRankDef | null>(null);
  const [flyingBadge, setFlyingBadge] = useState<{ text: string; positive: boolean } | null>(null);
  const [sellCountSinceEvent, setSellCountSinceEvent] = useState(0);

  const activeProd = getSyndicateProduct(company.activeProductId);
  const activeTerr = getSyndicateTerritory(company.territoryId);
  const rank = getStreetRank(company.reputation);
  const nextRank = getNextStreetRank(company.reputation);
  const smallUnitCost = activeProd.unitCost;
  const cartelUnitCost = Math.round(activeProd.unitCost * 0.65);
  const heatInfo = getHeatStatusLabel(company.heat);
  const repWord = getRepStatusLabel(company.reputation);
  const totalCash = company.companyCash + sim.money;
  const coolCooldown = company.coolHeatCooldownMonths ?? 0;
  const heatIsLow = company.heat < 35;
  const canPayCoolHeat = !heatIsLow && coolCooldown <= 0;

  const progressPct = nextRank
    ? Math.max(
        4,
        Math.min(
          100,
          Math.round(((company.reputation - rank.minRep) / Math.max(1, nextRank.minRep - rank.minRep)) * 100)
        )
      )
    : 100;

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!flyingBadge) return;
    const t = window.setTimeout(() => setFlyingBadge(null), 1600);
    return () => window.clearTimeout(t);
  }, [flyingBadge]);

  const pulseFeedback = (text: string, tone: 'good' | 'bad', badgeText?: string) => {
    setToast({ text, tone });
    setLastResult(text);
    if (badgeText) setFlyingBadge({ text: badgeText, positive: tone === 'good' });
    try {
      if (tone === 'good' && typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(30);
      }
    } catch {
      // ignore haptic failure
    }
  };

  const checkRankUp = (prevRep: number, nextRep: number) => {
    const before = getStreetRank(prevRep);
    const after = getStreetRank(nextRep);
    if (after.level > before.level) {
      setQueuedRankUp(after);
      onCustomEvent?.({
        logText: `🎉 RANK UP! You are now ${after.title.toUpperCase()} (${nextRep}/100 Rep)! ${after.unlockHighlights.join(' • ')}`,
        toast: `🎉 RANK UP: ${after.title.toUpperCase()}!`,
        tone: 'good',
      });
    }
  };

  const handleBuy = (units: number, supplier: 'small' | 'cartel') => {
    if (supplier === 'cartel' && !rank.canUseCartelPlug) {
      pulseFeedback('Reach Rank 3: Plug (41 Rep) to unlock Cartel Plug!', 'bad');
      return;
    }
    const unitCost = supplier === 'cartel' ? cartelUnitCost : smallUnitCost;
    const total = unitCost * units;
    if (totalCash < total) {
      pulseFeedback(`Need ${formatRand(total)} to buy stock!`, 'bad');
      return;
    }
    onBuySupply(units, supplier);
    const label = supplier === 'cartel' ? 'Cartel Plug' : 'Small Plug';
    pulseFeedback(
      `✅ Bought +${units} ${activeProd.name} (${formatRand(total)}) from ${label}. Stock: ${company.stockUnits + units}`,
      'good',
      `-${formatRand(total)}`
    );
  };

  const handlePickEventChoice = (choice: RotatingStreetEventChoice) => {
    const prevRep = company.reputation;
    setStoryPopup(null);
    if (choice.riskChance && choice.riskFail && Math.random() < choice.riskChance) {
      const fail = choice.riskFail;
      onCustomEvent?.({
        logText: fail.logText,
        moneyDelta: fail.moneyDelta,
        heatDelta: fail.heatDelta,
        repDelta: fail.repDelta,
        stockDelta: fail.stockDelta,
        happyDelta: fail.happyDelta,
        toast: fail.toast,
        tone: 'bad',
      });
      pulseFeedback(fail.toast, 'bad', fail.moneyDelta ? `${formatRand(fail.moneyDelta)}` : undefined);
      if (fail.repDelta) checkRankUp(prevRep, Math.max(0, Math.min(100, prevRep + fail.repDelta)));
      return;
    }
    onCustomEvent?.({
      logText: choice.logText,
      moneyDelta: choice.moneyDelta,
      heatDelta: choice.heatDelta,
      repDelta: choice.repDelta,
      stockDelta: choice.stockDelta,
      happyDelta: choice.happyDelta,
      plugStatus: choice.plugStatus,
      rivalStatus: choice.rivalStatus,
      toast: choice.toast,
      tone: choice.tone === 'red' && (choice.moneyDelta ?? 0) < 0 ? 'bad' : 'good',
    });
    const badge = choice.moneyDelta
      ? `${choice.moneyDelta > 0 ? '+' : ''}${formatRand(choice.moneyDelta)}`
      : undefined;
    pulseFeedback(choice.toast, choice.tone === 'red' && (choice.moneyDelta ?? 0) < 0 ? 'bad' : 'good', badge);
    if (choice.repDelta) checkRankUp(prevRep, Math.max(0, Math.min(100, prevRep + choice.repDelta)));
  };

  const executeSell = () => {
    const prevRep = company.reputation;
    const outcome = onRunCycle();
    if (outcome && !outcome.ok) {
      pulseFeedback(outcome.msg || 'Could not sell stock right now.', 'bad');
      return;
    }
    const realCashDelta = outcome ? outcome.cashDelta : 0;
    const realSold = outcome ? outcome.soldUnits : Math.min(company.stockUnits, 4);
    const nextRep = outcome?.rep ?? Math.min(100, prevRep + (realSold >= 8 ? 4 : 2));
    const nextHeat = outcome ? outcome.heat : company.heat;
    const earnText =
      realCashDelta >= 0 ? `+${formatRand(realCashDelta)}` : `-${formatRand(Math.abs(realCashDelta))}`;

    pulseFeedback(
      `🔥 Sold ${realSold} ${activeProd.name} (${earnText}) · Rep +${Math.max(1, nextRep - prevRep)}!`,
      realCashDelta >= 0 ? 'good' : 'bad',
      earnText
    );

    const nextCount = sellCountSinceEvent + 1;
    setSellCountSinceEvent(nextCount);

    // Check Rank Up first!
    const beforeRank = getStreetRank(prevRep);
    const afterRank = getStreetRank(nextRep);
    if (afterRank.level > beforeRank.level) {
      setQueuedRankUp(afterRank);
      onCustomEvent?.({
        logText: `🎉 RANK UP! You are now ${afterRank.title.toUpperCase()} (${nextRep}/100 Rep)! ${afterRank.unlockHighlights.join(' • ')}`,
        toast: `🎉 RANK UP: ${afterRank.title.toUpperCase()}!`,
        tone: 'good',
      });
      return;
    }

    // Trigger 1 rotating Street Event every 2 SELLs (never dead spam!)
    if (nextCount % 2 === 0) {
      const ev = STREET_HUSTLER_EVENTS[Math.floor(Math.random() * STREET_HUSTLER_EVENTS.length)];
      setStoryPopup(ev);
      return;
    }

    // Otherwise show a lively rotating corner story
    const story = SELL_STORIES[Math.floor(Math.random() * SELL_STORIES.length)];
    setStoryPopup({
      id: 'corner_story',
      emoji: '🔥',
      title: 'Corner Sales Story',
      body: outcome?.msg ? `${story} (${outcome.msg})` : `${story} You moved ${realSold} ${activeProd.name}.`,
      tradeoff: `Heat: ${getHeatStatusLabel(nextHeat).label} • Rep: ${nextRep}/100`,
      choices: [
        {
          label: 'OK, Nice!',
          tone: 'green',
          logText: '',
          toast: 'Back to the corner.',
        },
      ],
    });
  };

  const handleSellTap = () => {
    if (company.stockUnits <= 0) {
      pulseFeedback('Buy stock first! Tap the BUY tab ↑', 'bad');
      return;
    }
    if (company.heat >= 70) {
      setStoryPopup({
        id: 'heat_high_warning',
        emoji: '🚨',
        title: 'Heat Is HIGH!',
        body: 'SAPS is close to your corner. Sell anyway and risk a raid, or lay low first?',
        tradeoff: 'More money = More SAPS risk.',
        choices: [
          {
            label: 'Sell Anyway (Risk Raid)',
            tone: 'red',
            logText: 'You pushed through high heat on the corner.',
            toast: 'Risky sale underway!',
          },
          {
            label: 'Lay Low (-25 Heat, -3 Rep)',
            tone: 'green',
            heatDelta: -25,
            repDelta: -3,
            logText: 'You laid low to dodge a SAPS raid. Heat dropped, though corner cooled off slightly.',
            toast: '🕶️ Laid low — Heat -25!',
          },
        ],
      });
      return;
    }
    executeSell();
  };

  const handleCoolHeat = () => {
    if (heatIsLow) {
      pulseFeedback('Heat is Low, SAPS is not watching. Save your money.', 'bad');
      return;
    }
    if (coolCooldown > 0) {
      pulseFeedback(`Tipster cooling off — wait ${coolCooldown} more month(s).`, 'bad');
      return;
    }
    if (totalCash < 500) {
      pulseFeedback('Need R500 to pay the informant.', 'bad');
      return;
    }
    onCustomEvent?.({
      logText: 'You paid R500 to a local tipster. SAPS cooled off your corner (Heat -25). Next bribe available in 5 months.',
      moneyDelta: -500,
      heatDelta: -25,
      coolHeatCooldownMonths: 5,
      toast: '✅ Paid R500. Heat -25 (Cooldown 5mo).',
      tone: 'good',
    });
    pulseFeedback('✅ Paid R500. SAPS backed off (-25 Heat).', 'good', '-R500');
  };

  const handleLayLow = () => {
    onCustomEvent?.({
      logText: 'You laid low. SAPS lost your trail (-20 Heat, -4 Rep).',
      heatDelta: -20,
      repDelta: -4,
      toast: '🏠 Laid low — Heat -20, Rep -4.',
      tone: 'good',
    });
    pulseFeedback('🏠 Laid low — Heat dropped.', 'good');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Syndicate Hub"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-[90%] max-w-[385px] max-h-[72dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Flying money badge */}
        {flyingBadge && (
          <div
            className={`absolute top-12 right-4 z-30 pointer-events-none px-2 py-0.5 rounded-full text-[12px] font-black shadow-lg animate-bounce ${
              flyingBadge.positive ? 'bg-[#22C55E] text-white' : 'bg-[#DC2626] text-white'
            }`}
          >
            {flyingBadge.text}
          </div>
        )}

        {/* Dark Navy Header */}
        <div className="px-3 py-2 bg-[#0A1931] text-white flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0 leading-tight">
            <div className="text-[10px] font-bold uppercase text-[#FACC15]">
              Rank {rank.level}/5: {rank.title} • Street Hustler
            </div>
            <h2 className="text-[14px] font-bold text-white truncate">
              🕶️ {company.founded ? company.companyName : 'Start Your Hustle'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Syndicate"
            className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Instant Toast inside popup */}
        {toast && (
          <div
            className={`px-3 py-1.5 text-[11.5px] font-bold shrink-0 ${
              toast.tone === 'good' ? 'bg-[#22C55E] text-white' : 'bg-[#DC2626] text-white'
            }`}
          >
            {toast.text}
          </div>
        )}

        {!company.founded ? (
          <div className="p-3 space-y-2.5 overflow-y-auto bg-white">
            <p className="text-[12.5px] text-[#111827] leading-snug">
              Start solo with no boss. Buy stock, sell on the corner, climb from Corner Boy to Kingpin, and build your street empire.
            </p>
            <input
              type="text"
              maxLength={32}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full rounded-[8px] bg-slate-50 border border-[#E5E7EB] px-3 py-2 text-[13px] font-bold text-[#000000] focus:outline-none focus:border-[#0A1931]"
              placeholder="e.g. Soweto Corner Hustle"
            />
            <button
              type="button"
              onClick={() => {
                onFoundCompany(nameInput.trim() || `${sim.name.split(' ')[0]} Hustle`);
                pulseFeedback('✅ Hustle launched! Buy stock first.', 'good');
              }}
              className="w-full h-[42px] rounded-[8px] bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-[13px]"
            >
              Launch My Hustle
            </button>
          </div>
        ) : (
          <>
            {/* RANK PROGRESSION BAR (Shows real movement every SELL!) */}
            <div className="px-3 py-1.5 bg-[#111827] text-white shrink-0 space-y-1">
              <div className="flex items-center justify-between text-[10.5px] font-bold gap-2">
                <span className="truncate text-[#FACC15]">
                  Rep {company.reputation}/100 — {rank.title}
                </span>
                <span className="text-white/80 shrink-0">
                  {nextRank
                    ? `Next: ${nextRank.title} (${nextRank.minRep - company.reputation} more)`
                    : '👑 MAX RANK'}
                </span>
              </div>
              <div className="w-full h-[7px] rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* School penalty warning for under-18 teens */}
            {sim.age < 18 && (
              <div className="px-3 py-1.5 bg-amber-100 border-b border-amber-300 text-[10.5px] font-bold text-amber-900 shrink-0">
                ⚠️ You are still in school. Hustling hurts Grades -5 per term. Below 40% may get you expelled.
              </div>
            )}

            {/* 1-Line Compact Status Bar */}
            <div className="px-3 py-1.5 bg-slate-50 border-b border-[#E5E7EB] flex items-center justify-between gap-2 text-[11px] font-semibold shrink-0 flex-wrap">
              <span className="tabular-nums">
                Cash <strong className="text-[#16A34A]">{formatRand(company.companyCash)}</strong>
              </span>
              <span className="tabular-nums">
                Wallet <strong>{formatRand(sim.money)}</strong>
              </span>
              <span className={heatInfo.cls}>
                Heat: <strong>{heatInfo.label}</strong>
              </span>
              <span className="text-[#0A1931]">
                <strong>{repWord}</strong>
              </span>
            </div>

            {lastResult && (
              <div className="px-3 py-1 bg-white border-b border-[#E5E7EB] text-[10.5px] text-slate-600 truncate shrink-0">
                Last: {lastResult}
              </div>
            )}

            {/* 3 Simple Tabs ONLY */}
            <div className="grid grid-cols-3 border-b border-[#E5E7EB] bg-white shrink-0">
              {([
                ['sell', 'SELL'],
                ['buy', 'BUY'],
                ['crew', 'CREW'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTab(id);
                    setShowProducts(false);
                    setShowTerritories(false);
                  }}
                  className={`py-2 text-[12px] font-bold border-b-2 transition-colors ${
                    tab === id
                      ? 'border-[#0A1931] text-[#0A1931] bg-slate-50'
                      : 'border-transparent text-slate-500 hover:text-[#0A1931]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2.5 journal-scroll bg-white">
              {/* Active Crisis inside Hub */}
              {company.pendingCrisis && (
                <div className="rounded-[8px] bg-red-50 border border-red-200 p-2.5 space-y-1.5">
                  <div className="text-[12.5px] font-bold text-[#DC2626]">
                    {company.pendingCrisis.title}
                  </div>
                  <p className="text-[11.5px] text-[#111827] leading-snug">
                    {company.pendingCrisis.description}
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onResolveCrisis('bribe_2000');
                        pulseFeedback('Paid bribe to settle crisis.', 'bad');
                      }}
                      className="h-[34px] rounded-[6px] bg-[#0A1931] text-white text-[11px] font-bold"
                    >
                      Bribe R2,000
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResolveCrisis('lay_low');
                        pulseFeedback('Laid low — heat dropped.', 'good');
                      }}
                      className="h-[34px] rounded-[6px] bg-[#E5E7EB] text-[#111827] text-[11px] font-bold"
                    >
                      Lay Low
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 1: SELL */}
              {tab === 'sell' && (
                <div className="space-y-2.5">
                  <div className="rounded-[8px] border border-[#E5E7EB] p-2.5 flex items-center justify-between gap-2 bg-slate-50">
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-[#000000] truncate">
                        {activeProd.emoji} {activeProd.name}
                      </div>
                      <div className="text-[11px] text-slate-600 tabular-nums">
                        Stock: <strong>{company.stockUnits}</strong> · {formatRand(company.unitPrice)}/unit
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowProducts((v) => !v)}
                      className="px-2.5 h-[32px] rounded-[6px] bg-[#0A1931] text-white text-[11px] font-bold shrink-0"
                    >
                      {showProducts ? 'Done' : 'Change'}
                    </button>
                  </div>

                  {showProducts && (
                    <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-[8px] overflow-hidden bg-white">
                      {SYNDICATE_PRODUCTS.map((p) => {
                        const active = company.activeProductId === p.id;
                        const unlocked = rank.unlockedProducts.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            disabled={!unlocked}
                            onClick={() => {
                              onSelectProduct(p.id);
                              setShowProducts(false);
                              pulseFeedback(`Switched to ${p.emoji} ${p.name}`, 'good');
                            }}
                            className={`w-full px-2.5 py-2 flex items-center justify-between text-left ${
                              active ? 'bg-emerald-50' : !unlocked ? 'opacity-45 bg-slate-50' : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-[12px] font-bold text-[#000000]">
                                {p.emoji} {p.name}
                              </div>
                              <div className="text-[10.5px] text-slate-500 truncate">
                                {!unlocked ? '🔒 Rank up to unlock' : p.note}
                              </div>
                            </div>
                            <span className="text-[11px] font-bold text-[#0A1931] shrink-0">
                              R{p.unitCost}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleSellTap}
                    className={`w-full h-[46px] rounded-[8px] text-[14px] font-black transition-all active:scale-[0.98] ${
                      company.stockUnits <= 0
                        ? 'bg-[#E5E7EB] text-slate-600'
                        : 'bg-[#22C55E] hover:bg-[#16A34A] text-white shadow'
                    }`}
                  >
                    {company.stockUnits <= 0
                      ? 'No stock! Buy stock first → BUY'
                      : `💰 SELL TODAY — Stock: ${company.stockUnits}`}
                  </button>

                  {/* COOL HEAT (GUARDED — CANNOT SPAM AT LOW HEAT) */}
                  <div className="rounded-[8px] border border-[#E5E7EB] p-2.5 flex items-center justify-between gap-2 bg-white">
                    <div className="min-w-0">
                      <div className={`text-[12px] font-bold ${heatInfo.cls}`}>
                        Heat: {heatInfo.label} — {heatInfo.desc}
                      </div>
                      <div className="text-[10.5px] text-slate-500 truncate">
                        {activeTerr.emoji} {activeTerr.name}
                        {coolCooldown > 0 ? ` • Wait ${coolCooldown}mo` : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={handleCoolHeat}
                        className={`px-2 h-[32px] rounded-[6px] text-[10.5px] font-bold ${
                          canPayCoolHeat
                            ? 'bg-[#0A1931] text-white'
                            : 'bg-[#E5E7EB] text-slate-500'
                        }`}
                      >
                        {heatIsLow ? 'Heat Low' : coolCooldown > 0 ? `Wait ${coolCooldown}mo` : 'Pay R500'}
                      </button>
                      <button
                        type="button"
                        onClick={handleLayLow}
                        className="px-2 h-[32px] rounded-[6px] bg-[#E5E7EB] text-[#111827] text-[10.5px] font-bold"
                      >
                        Lay Low
                      </button>
                    </div>
                  </div>

                  {rank.level >= 5 && (
                    <div className="rounded-[8px] bg-amber-50 border border-amber-300 px-2.5 py-2 text-[11px] font-bold text-amber-900">
                      👑 Kingpin Empire Active: +R2,000/month passive income &amp; slower SAPS Heat!
                    </div>
                  )}

                  {company.hijackerRank !== 'none' && (
                    <button
                      type="button"
                      onClick={() => {
                        onRunHijackJob();
                        pulseFeedback('🚘 Ran hijack job! Check Life Log.', 'good');
                      }}
                      className="w-full h-[40px] rounded-[8px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12px] font-bold"
                    >
                      🚘 Hijack Car Parts — High Heat
                    </button>
                  )}
                </div>
              )}

              {/* TAB 2: BUY */}
              {tab === 'buy' && (
                <div className="space-y-2.5">
                  <div className="text-[11px] font-bold text-slate-500">
                    Buy {activeProd.emoji} {activeProd.name} (Stock: {company.stockUnits})
                  </div>

                  <div className="rounded-[8px] border border-[#E5E7EB] p-2.5 space-y-1.5 bg-white">
                    <div className="text-[12.5px] font-bold text-[#000000]">
                      🛒 Small Plug (Mr. van der Merwe) — Safe
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[5, 15, 30].map((qty) => (
                        <button
                          key={qty}
                          type="button"
                          onClick={() => handleBuy(qty, 'small')}
                          className="h-[36px] rounded-[6px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[11px] font-bold"
                        >
                          +{qty} {formatRand(qty * smallUnitCost)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[8px] border border-[#E5E7EB] p-2.5 space-y-1.5 bg-slate-50">
                    <div className="text-[12.5px] font-bold text-[#000000]">
                      📦 Cartel Plug — Cheap, High Heat
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[15, 30, 60].map((qty) => (
                        <button
                          key={qty}
                          type="button"
                          disabled={!rank.canUseCartelPlug}
                          onClick={() => handleBuy(qty, 'cartel')}
                          className="h-[36px] rounded-[6px] bg-[#0A1931] hover:bg-[#0F2340] disabled:bg-[#E5E7EB] disabled:text-slate-400 text-white text-[11px] font-bold"
                        >
                          +{qty} {formatRand(qty * cartelUnitCost)}
                        </button>
                      ))}
                    </div>
                    {!rank.canUseCartelPlug && (
                      <div className="text-[10px] text-slate-500">
                        Reach Rank 3: Plug (41 Rep) to unlock Cartel Plug.
                      </div>
                    )}
                  </div>

                  <div className="rounded-[8px] border border-[#E5E7EB] p-2.5 flex items-center justify-between gap-2 bg-white">
                    <div className="min-w-0">
                      <div className="text-[12px] font-bold text-[#000000] truncate">
                        📍 {activeTerr.emoji} {activeTerr.name}
                      </div>
                      <div className="text-[10.5px] text-slate-500 truncate">
                        {activeTerr.policeRiskPct >= 25 ? 'Heavy SAPS patrols' : 'Quieter corner'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowTerritories((v) => !v)}
                      className="px-2.5 h-[32px] rounded-[6px] bg-[#E5E7EB] text-[#111827] text-[11px] font-bold shrink-0"
                    >
                      {showTerritories ? 'Done' : 'Change'}
                    </button>
                  </div>

                  {showTerritories && (
                    <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-[8px] overflow-hidden bg-white">
                      {SYNDICATE_TERRITORIES.map((t) => {
                        const active = company.territoryId === t.id;
                        const unlocked = rank.unlockedTurfs.includes(t.id);
                        return (
                          <button
                            key={t.id}
                            type="button"
                            disabled={!unlocked}
                            onClick={() => {
                              onSelectTerritory(t.id);
                              setShowTerritories(false);
                              pulseFeedback(`Moved corner to ${t.name}.`, 'good');
                            }}
                            className={`w-full px-2.5 py-2 flex items-center justify-between text-left ${
                              active ? 'bg-emerald-50' : !unlocked ? 'opacity-45 bg-slate-50' : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-[12px] font-bold text-[#000000]">
                                {t.emoji} {t.name}
                              </div>
                              <div className="text-[10.5px] text-slate-500 truncate">
                                {!unlocked ? '🔒 Rank up to unlock turf' : t.vibe}
                              </div>
                            </div>
                            <span className="text-[10.5px] font-bold text-slate-600 shrink-0">
                              {t.policeRiskPct >= 25 ? 'Risky' : 'Safe'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: CREW */}
              {tab === 'crew' && (
                <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-[8px] overflow-hidden bg-white">
                  {SYNDICATE_CREW_ROLES.map((role) => {
                    const count = company.crew[role.id] ?? 0;
                    const unlocked = rank.unlockedCrew.includes(role.id);
                    const wage = rank.wageDiscountPct > 0
                      ? Math.round(role.monthlyWage * (1 - rank.wageDiscountPct / 100))
                      : role.monthlyWage;
                    return (
                      <div
                        key={role.id}
                        className={`p-2.5 flex items-center justify-between gap-2 ${
                          unlocked ? 'bg-white' : 'bg-slate-50 opacity-55'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-bold text-[#000000]">
                            {role.emoji} {role.title} x{count} {count > 0 ? '😊' : ''}
                          </div>
                          <div className="text-[10.5px] text-slate-500 truncate">
                            {unlocked
                              ? `${formatRand(wage)}/cycle${rank.wageDiscountPct > 0 ? ' (-20%)' : ''} · ${role.note}`
                              : '🔒 Rank up to unlock'}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={count <= 0}
                            onClick={() => {
                              onFireCrew(role.id);
                              pulseFeedback(`Let go of 1 ${role.title}.`, 'bad');
                            }}
                            className="px-2 h-[32px] rounded-[6px] bg-[#E5E7EB] disabled:opacity-40 text-[#111827] text-[11px] font-bold"
                          >
                            Fire
                          </button>
                          <button
                            type="button"
                            disabled={!unlocked}
                            onClick={() => {
                              if (totalCash < wage) {
                                pulseFeedback(`Need ${formatRand(wage)} to hire ${role.title}!`, 'bad');
                                return;
                              }
                              onHireCrew(role.id);
                              pulseFeedback(`✅ Hired ${role.title}!`, 'good', `-${formatRand(wage)}`);
                            }}
                            className="px-2.5 h-[32px] rounded-[6px] bg-[#22C55E] hover:bg-[#16A34A] disabled:bg-slate-300 text-white text-[11px] font-bold"
                          >
                            + Hire
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* ROTATING STREET EVENT / STORY POPUP */}
        {storyPopup && (
          <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-3">
            <div className="w-[88%] max-w-[335px] max-h-[62dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl overflow-hidden flex flex-col">
              <div className="bg-[#0A1931] px-3 py-2 flex items-center justify-between text-white shrink-0">
                <span className="text-[13.5px] font-bold truncate">
                  {storyPopup.emoji} {storyPopup.title}
                </span>
                <button
                  type="button"
                  onClick={() => setStoryPopup(null)}
                  className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-white"
                  aria-label="Close"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              <div className="p-3 space-y-2 overflow-y-auto bg-white">
                <p className="text-[12.5px] text-[#000000] leading-snug">{storyPopup.body}</p>
                <p className="text-[11px] font-semibold text-slate-600">{storyPopup.tradeoff}</p>
                <div className="flex flex-col gap-1.5 pt-0.5">
                  {storyPopup.choices.map((ch) => (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => {
                        if (storyPopup.title === 'Corner Sales Story') {
                          setStoryPopup(null);
                          return;
                        }
                        if (storyPopup.title === 'Heat Is HIGH!' && ch.label.startsWith('Sell Anyway')) {
                          setStoryPopup(null);
                          executeSell();
                          return;
                        }
                        handlePickEventChoice(ch);
                      }}
                      className={`w-full min-h-[38px] px-2 py-1.5 rounded-[8px] text-[12px] font-bold ${
                        ch.tone === 'green'
                          ? 'bg-[#22C55E] hover:bg-[#16A34A] text-white'
                          : ch.tone === 'red'
                          ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
                          : ch.tone === 'grey'
                          ? 'bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827]'
                          : 'bg-[#0A1931] hover:bg-[#0F2340] text-white'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RANK UP CELEBRATION POPUP */}
        {queuedRankUp && (
          <StreetRankUpModal rank={queuedRankUp} onClose={() => setQueuedRankUp(null)} />
        )}
      </div>
    </div>
  );
};
