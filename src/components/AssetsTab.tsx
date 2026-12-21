import React, { useState } from 'react';
import { Car, ChevronLeft, ChevronRight, Gift, Home, TrendingUp } from 'lucide-react';
import { calculateNetWorth, formatZAR } from '../game/engine';
import { PROPERTY_CATALOG, VEHICLE_CATALOG } from '../game/saData';
import { PlayerCharacter } from '../game/types';

interface AssetsTabProps {
  player: PlayerCharacter;
  onBuyVehicle: (item: (typeof VEHICLE_CATALOG)[number]) => void;
  onBuyProperty: (item: (typeof PROPERTY_CATALOG)[number]) => void;
  onToggleRentProperty: (propId: string) => void;
  onSellProperty: (propId: string) => void;
  onSellVehicle: (vehId: string) => void;
  onInvest: (name: string, type: 'ETF' | 'Bonds' | 'Crypto' | 'Stokvel', amount: number, expectedReturn: number, volatility: number) => void;
  onCashOutInvestment: (invId: string) => void;
}

export const AssetsTab: React.FC<AssetsTabProps> = ({
  player,
  onBuyVehicle,
  onBuyProperty,
  onToggleRentProperty,
  onSellProperty,
  onSellVehicle,
  onInvest,
  onCashOutInvestment,
}) => {
  const [subPage, setSubPage] = useState<'main' | 'property' | 'vehicles' | 'invest' | 'heirlooms'>('main');
  const netWorth = calculateNetWorth(player);
  const heirlooms = player.heirlooms ?? [];

  if (subPage === 'heirlooms') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubPage('main')}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Assets
        </button>

        <h4 className="font-display text-base font-bold text-white">South African Family Heirlooms</h4>
        {heirlooms.length === 0 ? (
          <p className="text-sm text-[#94A3B8] p-4 rounded-xl border border-white/10 bg-[#1F2229]">
            Claim the yellow "New Heirloom!" ribbon on your life stream when it appears to collect treasures.
          </p>
        ) : (
          <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
            {heirlooms.map((h) => (
              <div key={h.id} className="px-4 py-3 flex items-center justify-between gap-2">
                <div className="text-sm font-semibold text-white">{h.name}</div>
                <span className="font-mono text-sm font-bold text-[#FACC15] tabular-nums">{formatZAR(h.value)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (subPage === 'property') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubPage('main')}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Assets
        </button>

        {player.properties.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[#67E8F9]">Your Properties</h4>
            <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
              {player.properties.map((pr) => (
                <div key={pr.id} className="p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-white">{pr.name}</div>
                      <div className="text-xs text-[#94A3B8]">
                        {pr.location} · {pr.isRentedOut ? `Rented (+${formatZAR(pr.annualRentIncome)}/yr)` : 'Primary Home'}
                      </div>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#4ADE80] tabular-nums">
                      {formatZAR(pr.currentValue)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleRentProperty(pr.id)}
                      className="px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/15 text-white rounded-md"
                    >
                      {pr.isRentedOut ? 'Move In' : 'Rent Out'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onSellProperty(pr.id)}
                      className="px-3 py-1.5 text-xs font-semibold bg-[#7F1D1D]/70 hover:bg-[#991B1B] text-[#FCA5A5] rounded-md"
                    >
                      Sell
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-[#67E8F9]">Real Estate Brokers</h4>
          <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
            {PROPERTY_CATALOG.map((item) => {
              const canAfford = player.age >= 18 && player.bankBalance >= item.purchasePrice;
              return (
                <div key={item.id} className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{item.name}</div>
                    <div className="text-xs text-[#94A3B8] truncate">{item.location} · {item.bedrooms} Bed</div>
                    <div className="text-xs font-mono text-[#4ADE80] tabular-nums">
                      {formatZAR(item.purchasePrice)} · Rent {formatZAR(item.annualRentIncome)}/yr
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onBuyProperty(item)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 ${
                      canAfford ? 'bg-[#16A34A] hover:bg-[#15803D] text-white' : 'bg-white/5 text-white/30 cursor-not-allowed'
                    }`}
                  >
                    Buy
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (subPage === 'vehicles') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubPage('main')}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Assets
        </button>

        {player.vehicles.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[#67E8F9]">Your Garage</h4>
            <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
              {player.vehicles.map((v) => {
                const resale = Math.round(v.price * Math.max(0.25, 1 - v.ageYears * 0.08));
                return (
                  <div key={v.id} className="px-4 py-3 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-white">{v.name}</div>
                      <div className="text-xs font-mono text-[#94A3B8] tabular-nums">
                        Cond: {v.condition}% · Resale: {formatZAR(resale)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSellVehicle(v.id)}
                      className="px-3 py-1.5 text-xs font-semibold bg-[#7F1D1D]/70 hover:bg-[#991B1B] text-[#FCA5A5] rounded-md"
                    >
                      Sell
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-[#67E8F9]">SA Dealerships & Taxi Permits</h4>
          <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
            {VEHICLE_CATALOG.map((item) => {
              const canAfford = player.age >= 18 && player.bankBalance >= item.price;
              return (
                <div key={item.id} className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{item.name}</div>
                    <div className="text-xs font-mono text-[#4ADE80] tabular-nums">
                      {formatZAR(item.price)} · Upkeep {formatZAR(item.annualUpkeep)}/yr
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onBuyVehicle(item)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 ${
                      canAfford ? 'bg-[#16A34A] hover:bg-[#15803D] text-white' : 'bg-white/5 text-white/30 cursor-not-allowed'
                    }`}
                  >
                    Buy
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (subPage === 'invest') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubPage('main')}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Assets
        </button>

        {player.investments.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[#67E8F9]">Your Investments</h4>
            <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
              {player.investments.map((inv) => {
                const gain = inv.currentValue - inv.investedAmount;
                return (
                  <div key={inv.id} className="px-4 py-3 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-white">{inv.name}</div>
                      <div className="text-xs font-mono text-[#4ADE80] tabular-nums">
                        {formatZAR(inv.currentValue)} ({gain >= 0 ? '+' : ''}{formatZAR(gain)})
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCashOutInvestment(inv.id)}
                      className="px-3 py-1.5 text-xs font-bold bg-[#14B8A6] hover:bg-[#0D9488] text-black rounded-md"
                    >
                      Sell
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-[#67E8F9]">JSE & Savings Brokers</h4>
          <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
            {[
              { name: 'Satrix JSE Top 40 ETF', type: 'ETF' as const, amount: 15000, ret: 0.11, vol: 0.14, desc: 'Steady equity growth across SA blue-chips' },
              { name: 'RSA Retail Savings Bond', type: 'Bonds' as const, amount: 10000, ret: 0.085, vol: 0.01, desc: 'Fixed yield government-backed bond' },
              { name: 'Luno Bitcoin & Crypto', type: 'Crypto' as const, amount: 10000, ret: 0.16, vol: 0.45, desc: 'High volatility digital coins' },
            ].map((opt) => {
              const canAfford = player.age >= 18 && player.bankBalance >= opt.amount;
              return (
                <div key={opt.name} className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">{opt.name}</div>
                    <div className="text-xs text-[#94A3B8]">{opt.desc}</div>
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onInvest(opt.name, opt.type, opt.amount, opt.ret, opt.vol)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 ${
                      canAfford ? 'bg-[#16A34A] hover:bg-[#15803D] text-white' : 'bg-white/5 text-white/30 cursor-not-allowed'
                    }`}
                  >
                    {formatZAR(opt.amount)}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[#1F2229] border border-white/10 grid grid-cols-2 gap-3">
        <div>
          <div className="text-xs text-[#67E8F9]">Bank Balance</div>
          <div className="font-mono text-base font-bold text-white tabular-nums">{formatZAR(player.bankBalance)}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-[#67E8F9]">Total Net Worth</div>
          <div className="font-mono text-base font-bold text-[#4ADE80] tabular-nums">{formatZAR(netWorth)}</div>
        </div>
      </div>

      <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
        <button
          type="button"
          onClick={() => setSubPage('property')}
          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#14B8A6] text-white flex items-center justify-center shrink-0">
              <Home className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Real Estate</div>
              <div className="text-xs text-[#94A3B8]">{player.properties.length} properties owned</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setSubPage('vehicles')}
          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#0284C7] text-white flex items-center justify-center shrink-0">
              <Car className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Vehicles & Taxis</div>
              <div className="text-xs text-[#94A3B8]">{player.vehicles.length} vehicles in garage</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setSubPage('invest')}
          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Investments (JSE & Bonds)</div>
              <div className="text-xs text-[#94A3B8]">{player.investments.length} active holdings</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setSubPage('heirlooms')}
          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#FACC15] text-black flex items-center justify-center shrink-0">
              <Gift className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Family Heirlooms</div>
              <div className="text-xs text-[#94A3B8]">{heirlooms.length} items collected</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>
      </div>
    </div>
  );
};
