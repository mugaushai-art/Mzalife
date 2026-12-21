import React, { useEffect, useMemo, useState } from 'react';
import { Activity, Search, TrendingDown, TrendingUp, X } from 'lucide-react';
import {
  ALL_LIVE_MARKETS,
  buyLiveMarketAsset,
  formatRand,
  MARKET_CATEGORIES,
  MarketCategoryId,
  MarketInstrumentDef,
  MarketRuntimeState,
  sellLiveMarketAsset,
  SimState,
  tickLiveMarkets,
} from '../game/mylife';
import { soundFX } from '../game/sound';
import { getMaxSharesForSkill, isStockBrokerJob } from '../game/brokerAndEmbezzle';

interface InvestmentsModalProps {
  sim: SimState;
  marketRuntime: MarketRuntimeState;
  onUpdateMarketRuntime: (next: MarketRuntimeState) => void;
  onUpdateSim: (next: SimState) => void;
  onClose: () => void;
}

export const InvestmentsModal: React.FC<InvestmentsModalProps> = ({
  sim,
  marketRuntime,
  onUpdateMarketRuntime,
  onUpdateSim,
  onClose,
}) => {
  const [category, setCategory] = useState<'PORTFOLIO' | MarketCategoryId>('Stocks');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(ALL_LIVE_MARKETS[40]?.id ?? ALL_LIVE_MARKETS[0].id);
  const [unitsInput, setUnitsInput] = useState('5');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Live 5-second market tick synced with WorldState
  useEffect(() => {
    const timer = window.setInterval(() => {
      onUpdateMarketRuntime(tickLiveMarkets(marketRuntime, sim.worldState));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [marketRuntime, sim.worldState, onUpdateMarketRuntime]);

  const portfolio = sim.livePortfolio ?? {};
  const holdingIds = Object.keys(portfolio).filter((id) => (portfolio[id]?.units ?? 0) > 0);

  const portfolioSummary = useMemo(() => {
    let totalValue = 0;
    let totalCost = 0;
    for (const id of holdingIds) {
      const h = portfolio[id];
      const price = marketRuntime.prices[id] ?? 0;
      totalValue += h.units * price;
      totalCost += h.units * h.avgCost;
    }
    return {
      totalValue,
      totalCost,
      pnl: totalValue - totalCost,
    };
  }, [holdingIds, portfolio, marketRuntime.prices]);

  const visibleInstruments: MarketInstrumentDef[] = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base =
      category === 'PORTFOLIO'
        ? ALL_LIVE_MARKETS.filter((m) => (portfolio[m.id]?.units ?? 0) > 0)
        : ALL_LIVE_MARKETS.filter((m) => m.category === category);
    return q
      ? base.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.symbol.toLowerCase().includes(q) ||
            m.subLabel.toLowerCase().includes(q)
        )
      : base;
  }, [category, search, portfolio]);

  const selectedInstrument =
    ALL_LIVE_MARKETS.find((m) => m.id === selectedId) ?? visibleInstruments[0] ?? ALL_LIVE_MARKETS[0];
  const currentPrice = marketRuntime.prices[selectedInstrument.id] ?? selectedInstrument.basePrice;
  const prevPrice = marketRuntime.prevPrices[selectedInstrument.id] ?? currentPrice;
  const history = marketRuntime.history[selectedInstrument.id] ?? [currentPrice];
  const changePct = prevPrice > 0 ? ((currentPrice - prevPrice) / prevPrice) * 100 : 0;
  const ownedUnits = portfolio[selectedInstrument.id]?.units ?? 0;
  const avgCost = portfolio[selectedInstrument.id]?.avgCost ?? 0;
  const parsedUnits = Math.max(0, Math.floor(Number(unitsInput) || 0));

  // Build SVG path
  const svgW = 320;
  const svgH = 88;
  const minP = Math.min(...history);
  const maxP = Math.max(...history);
  const span = Math.max(0.01, maxP - minP);
  const points =
    history.length >= 2
      ? history
          .map((v, i) => {
            const x = (i / (history.length - 1)) * (svgW - 10) + 5;
            const y = svgH - 8 - ((v - minP) / span) * (svgH - 18);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(' ')
      : `5,${svgH / 2} ${svgW - 5},${svgH / 2}`;

  const strokeColor = changePct >= 0 ? '#22C55E' : '#EF4444';

  const brokerOn = isStockBrokerJob(sim);
  const tradingSkill = sim.tradingSkill ?? 0;
  const maxSharesAllowed = brokerOn ? getMaxSharesForSkill(tradingSkill) : 99999;

  const handleTrade = (side: 'buy' | 'sell') => {
    if (brokerOn && parsedUnits > maxSharesAllowed) {
      setFeedback({
        ok: false,
        msg: `Trading Skill ${tradingSkill}/100 limits you to ${maxSharesAllowed} shares per trade. Complete Broker Training to unlock more!`,
      });
      soundFX.playWarningTone();
      return;
    }
    const res =
      side === 'buy'
        ? buyLiveMarketAsset(sim, selectedInstrument.id, parsedUnits, currentPrice)
        : sellLiveMarketAsset(sim, selectedInstrument.id, parsedUnits, currentPrice);
    setFeedback({ ok: res.ok, msg: res.msg });
    if (res.ok) {
      onUpdateSim(res.state);
      soundFX.playCashSound();
    } else {
      soundFX.playWarningTone();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Live South African & Global Investment Markets"
      className="fixed inset-0 z-[70] bg-[#0B0D12] flex flex-col overflow-hidden"
    >
      <div className="w-full max-w-5xl mx-auto h-full bg-[#111319] sm:border-x sm:border-white/15 text-white flex flex-col overflow-hidden">
        <header className="px-3.5 py-3 border-b border-white/15 bg-[#161923] flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-3 rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-white text-xs font-extrabold shrink-0"
          >
            ← Life
          </button>
          <div className="flex items-center gap-2 min-w-0 flex-1 justify-center">
            <Activity className="w-4 h-4 text-[#22D3EE] shrink-0" />
            <div className="min-w-0 text-center">
              <h2 className="text-sm font-extrabold truncate">
                Live Markets ({ALL_LIVE_MARKETS.length} Assets)
              </h2>
              <p className="text-[10.5px] text-white/65 tabular-nums truncate">
                Cash: <strong className="text-[#22C55E]">{formatRand(sim.money)}</strong> · Portfolio:{' '}
                <strong className="text-white">{formatRand(portfolioSummary.totalValue)}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Markets"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {brokerOn && (
          <div className="px-4 py-2 bg-cyan-500/15 border-b border-cyan-400/30 text-[11px] font-bold text-cyan-200 flex items-center justify-between flex-wrap gap-2 shrink-0">
            <span>📈 Broker Mode: ON · Trading Skill {tradingSkill}/100 · Max {maxSharesAllowed} shares/trade</span>
            <span className="font-mono">Heat {sim.heat ?? 0}% · Client Funds: {formatRand(sim.clientFundsManaged ?? 500000)}</span>
          </div>
        )}

        <nav className="px-3 py-2 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto bg-[#0E1016] shrink-0">
          {(['PORTFOLIO', ...MARKET_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-white text-black'
                  : 'border border-white/15 text-white/70 hover:text-white'
              }`}
            >
              {cat === 'PORTFOLIO' ? `My Holdings (${holdingIds.length})` : `${cat} (40)`}
            </button>
          ))}
        </nav>

        {feedback && (
          <div
            className={`px-4 py-2 text-xs font-semibold border-b border-white/10 ${
              feedback.ok ? 'bg-[#14532D]/60 text-[#BBF7D0]' : 'bg-[#7F1D1D]/60 text-[#FECACA]'
            }`}
          >
            {feedback.msg}
          </div>
        )}

        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          {/* Left: Asset List */}
          <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-white/10 flex flex-col min-h-0 max-h-[42dvh] md:max-h-none">
            <div className="p-2.5 border-b border-white/10">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search symbol or name..."
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-white/40"
                />
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-white/10 journal-scroll">
              {visibleInstruments.length === 0 ? (
                <div className="p-6 text-center text-xs text-white/55">
                  No instruments found in this view.
                </div>
              ) : (
                visibleInstruments.map((item) => {
                  const p = marketRuntime.prices[item.id] ?? item.basePrice;
                  const prev = marketRuntime.prevPrices[item.id] ?? p;
                  const pct = prev > 0 ? ((p - prev) / prev) * 100 : 0;
                  const held = portfolio[item.id]?.units ?? 0;
                  const active = selectedInstrument.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors ${
                        active ? 'bg-white/[0.09]' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">
                          {item.symbol} · {item.name}
                        </div>
                        <div className="text-[11px] text-white/55 truncate">
                          {item.subLabel}
                          {held > 0 ? ` · Own ${held}` : ''}
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <div className="text-xs font-bold">{formatRand(p)}</div>
                        <div
                          className={`text-[10.5px] ${
                            pct >= 0 ? 'text-[#22C55E]' : 'text-[#F87171]'
                          }`}
                        >
                          {pct >= 0 ? '+' : ''}
                          {pct.toFixed(2)}%
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: Live Price Chart & Trade Desk */}
          <div className="md:col-span-6 p-4 overflow-y-auto journal-scroll space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] text-white/55">
                  {selectedInstrument.category} · {selectedInstrument.subLabel}
                </div>
                <h3 className="text-base font-extrabold truncate">
                  {selectedInstrument.symbol} — {selectedInstrument.name}
                </h3>
              </div>
              <div className="text-right font-mono tabular-nums shrink-0">
                <div className="text-lg font-black text-white">{formatRand(currentPrice)}</div>
                <div
                  className={`text-xs font-bold flex items-center justify-end gap-1 ${
                    changePct >= 0 ? 'text-[#22C55E]' : 'text-[#F87171]'
                  }`}
                >
                  {changePct >= 0 ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5" />
                  )}
                  {changePct >= 0 ? '+' : ''}
                  {changePct.toFixed(2)}%
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/15 bg-black/40 p-3 space-y-1.5">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-24 overflow-visible">
                <polyline
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={points}
                />
              </svg>
              <div className="flex justify-between text-[10.5px] font-mono text-white/50 tabular-nums">
                <span>Low {formatRand(minP)}</span>
                <span>Live 5s Chart ({history.length} pts)</span>
                <span>High {formatRand(maxP)}</span>
              </div>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3 grid grid-cols-3 gap-2 text-xs tabular-nums">
              <div>
                <div className="text-white/55">Units Owned</div>
                <div className="font-mono font-bold text-sm">{ownedUnits}</div>
              </div>
              <div>
                <div className="text-white/55">Avg Cost</div>
                <div className="font-mono font-bold text-sm">{formatRand(avgCost)}</div>
              </div>
              <div>
                <div className="text-white/55">Position Value</div>
                <div className="font-mono font-bold text-sm text-[#22C55E]">
                  {formatRand(ownedUnits * currentPrice)}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-white/75">
                Order Quantity (Units)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  value={unitsInput}
                  onChange={(e) => setUnitsInput(e.target.value)}
                  className="flex-1 rounded-xl bg-black/40 border border-white/20 px-3 py-2 text-sm font-mono text-white"
                />
                {[1, 5, 25, 100].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setUnitsInput(String(q))}
                    className="px-2.5 rounded-xl border border-white/15 text-xs font-mono hover:bg-white/10"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <div className="text-xs font-mono text-white/60 tabular-nums">
                Estimated Order Value: <strong className="text-white">{formatRand(parsedUnits * currentPrice)}</strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={!sim.alive || parsedUnits <= 0 || sim.money < parsedUnits * currentPrice}
                onClick={() => handleTrade('buy')}
                className="min-h-[44px] rounded-xl bg-[#22C55E] text-black font-bold text-xs hover:bg-[#4ADE80] disabled:opacity-35"
              >
                Buy {parsedUnits} Units
              </button>
              <button
                type="button"
                disabled={!sim.alive || parsedUnits <= 0 || ownedUnits < parsedUnits}
                onClick={() => handleTrade('sell')}
                className="min-h-[44px] rounded-xl bg-[#EF4444] text-white font-bold text-xs hover:bg-[#F87171] disabled:opacity-35"
              >
                Sell {parsedUnits} Units
              </button>
            </div>

            {ownedUnits > 0 && (
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  const res = sellLiveMarketAsset(sim, selectedInstrument.id, ownedUnits, currentPrice);
                  setFeedback({ ok: res.ok, msg: res.msg });
                  if (res.ok) {
                    onUpdateSim(res.state);
                    soundFX.playCashSound();
                  }
                }}
                className="w-full min-h-[40px] rounded-xl border border-white/25 text-xs font-bold hover:bg-white hover:text-black"
              >
                Sell All {ownedUnits} Units ({formatRand(ownedUnits * currentPrice)})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
