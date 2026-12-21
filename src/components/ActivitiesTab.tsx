import React, { useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  MapPin,
  ShieldAlert,
  Sparkles,
  Sun,
  Ticket,
  Wine,
} from 'lucide-react';
import { formatZAR } from '../game/engine';
import { PROVINCES } from '../game/saData';
import { PlayerCharacter, ProvinceId } from '../game/types';

interface ActivitiesTabProps {
  player: PlayerCharacter;
  onActivity: (
    id:
      | 'gym'
      | 'library'
      | 'sangoma'
      | 'comrades'
      | 'powerball'
      | 'franschhoek'
      | 'solar'
      | 'medical_aid'
      | 'crime_pickpocket'
      | 'crime_tax_scam'
  ) => void;
  onRelocate: (provId: ProvinceId) => void;
}

export const ActivitiesTab: React.FC<ActivitiesTabProps> = ({
  player,
  onActivity,
  onRelocate,
}) => {
  const [subPage, setSubPage] = useState<'main' | 'emigrate' | 'crime'>('main');

  if (subPage === 'emigrate') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubPage('main')}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Activities
        </button>

        <div className="space-y-1">
          <h3 className="font-display text-base font-bold text-white">Semigrate Within South Africa</h3>
          <p className="text-xs text-[#94A3B8]">
            Moving costs {formatZAR(12000)} and updates your city, hospitals, and cost of living.
          </p>
        </div>

        <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
          {Object.values(PROVINCES).map((prov) => {
            const isCurrent = prov.id === player.provinceId;
            const canMove = !isCurrent && player.age >= 18 && player.bankBalance >= 12000 && player.inPrisonYearsLeft === 0;
            return (
              <button
                key={prov.id}
                type="button"
                disabled={!canMove}
                onClick={() => {
                  onRelocate(prov.id);
                  setSubPage('main');
                }}
                className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${
                  isCurrent
                    ? 'bg-[#064E3B]/50'
                    : canMove
                    ? 'hover:bg-white/5'
                    : 'opacity-45 cursor-not-allowed'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white">
                    {prov.name} ({prov.capital})
                  </div>
                  <div className="text-xs text-[#94A3B8] truncate">{prov.vibe}</div>
                </div>
                <span className="text-xs font-semibold text-[#4ADE80] shrink-0">
                  {isCurrent ? 'Current' : 'R 12,000 ›'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (subPage === 'crime') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubPage('main')}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Activities
        </button>

        <div className="p-3.5 rounded-xl bg-[#7F1D1D]/40 border border-[#EF4444]/30 text-xs text-[#FCA5A5]">
          Warning: Committing crimes risks immediate arrest by SAPS or the Hawks and prison time in Pollsmoor.
        </div>

        <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
          <button
            type="button"
            disabled={player.age < 16 || player.inPrisonYearsLeft > 0}
            onClick={() => onActivity('crime_pickpocket')}
            className="w-full px-4 py-3.5 text-left hover:bg-white/5 flex items-center justify-between gap-3 disabled:opacity-45"
          >
            <div>
              <div className="text-sm font-semibold text-[#F87171]">Pickpocket at Taxi Rank</div>
              <div className="text-xs text-[#94A3B8]">Quick cash grab, moderate arrest risk (Age 16+)</div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#F87171] shrink-0" />
          </button>

          <button
            type="button"
            disabled={player.age < 22 || player.inPrisonYearsLeft > 0}
            onClick={() => onActivity('crime_tax_scam')}
            className="w-full px-4 py-3.5 text-left hover:bg-white/5 flex items-center justify-between gap-3 disabled:opacity-45"
          >
            <div>
              <div className="text-sm font-semibold text-[#F87171]">Phantom Municipal Tender</div>
              <div className="text-xs text-[#94A3B8]">Massive payout, 50% Hawks raid risk (Age 22+)</div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#F87171] shrink-0" />
          </button>
        </div>
      </div>
    );
  }

  const rows: {
    id: Parameters<ActivitiesTabProps['onActivity']>[0];
    title: string;
    subtitle: string;
    cost: string;
    minAge: number;
    disabled?: boolean;
    Icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'library', title: 'Library', subtitle: 'Study finance, coding & SA history (+Smarts)', cost: 'Free', minAge: 6, Icon: BookOpen },
    { id: 'gym', title: 'Virgin Active & Run', subtitle: 'Build fitness & looks (+Health, +Looks)', cost: 'R 750', minAge: 14, Icon: Activity },
    { id: 'sangoma', title: 'Sangoma Consultation', subtitle: 'Ancestral guidance & cleansing (+Happiness)', cost: 'R 600', minAge: 14, Icon: Sparkles },
    { id: 'powerball', title: 'SA PowerBall', subtitle: 'Play tonight’s multi-million Rand draw', cost: 'R 100', minAge: 18, Icon: Ticket },
    { id: 'comrades', title: 'Comrades Marathon', subtitle: 'Run 89 km Durban to PMB for the medal', cost: 'R 1,200', minAge: 20, Icon: Award },
    { id: 'franschhoek', title: 'Franschhoek Vacation', subtitle: 'Cape Winelands tram & mountain rest', cost: 'R 6,500', minAge: 18, Icon: Wine },
    {
      id: 'solar',
      title: player.hasSolarInverter ? 'Solar & Inverter (Active)' : 'Install 5kW Solar Setup',
      subtitle: 'Beat Eskom Stage 6 load shedding permanently',
      cost: player.hasSolarInverter ? 'Owned' : 'R 28,000',
      minAge: 18,
      disabled: player.hasSolarInverter,
      Icon: Sun,
    },
    {
      id: 'medical_aid',
      title: player.hasMedicalAid ? 'Medical Aid (Active)' : 'Join Private Medical Aid',
      subtitle: 'Full private hospital & GP cover (R 26k/yr)',
      cost: player.hasMedicalAid ? 'Active' : 'Enroll',
      minAge: 18,
      disabled: player.hasMedicalAid,
      Icon: HeartPulse,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
        {rows.map((row) => {
          const Icon = row.Icon;
          const locked = player.age < row.minAge || player.inPrisonYearsLeft > 0 || row.disabled;
          return (
            <button
              key={row.id}
              type="button"
              disabled={locked}
              onClick={() => onActivity(row.id)}
              className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${
                locked ? 'opacity-45 cursor-not-allowed' : 'hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#14B8A6] text-white flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{row.title}</div>
                  <div className="text-xs text-[#94A3B8] truncate">{row.subtitle}</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs font-mono font-semibold text-[#4ADE80] tabular-nums">{row.cost}</span>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </div>
            </button>
          );
        })}

        <button
          type="button"
          disabled={player.age < 18 || player.inPrisonYearsLeft > 0}
          onClick={() => setSubPage('emigrate')}
          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-white/5 disabled:opacity-45"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#0284C7] text-white flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white">Emigrate / Semigrate</div>
              <div className="text-xs text-[#94A3B8] truncate">Move to another South African province</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>

        <button
          type="button"
          disabled={player.age < 16 || player.inPrisonYearsLeft > 0}
          onClick={() => setSubPage('crime')}
          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-white/5 disabled:opacity-45"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#DC2626] text-white flex items-center justify-center shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#F87171]">Crime & Hustles</div>
              <div className="text-xs text-[#94A3B8] truncate">High-risk illegal schemes (SAPS arrest risk)</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>
      </div>
    </div>
  );
};
