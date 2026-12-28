import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  Gamepad2,
  Landmark,
  MapPin,
  Smartphone,
  Sparkles,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import {
  createInitialLivingEconomy,
  estimateMortgageMonthlyZar,
  getCreditScoreTier,
  getEconomyImpactMultipliers,
  getProvinceEconomy,
  relocateToProvince,
  SA_PROVINCE_ECONOMIES,
  type EconomyHistoryPoint,
  type SAProvinceCode,
} from '../game/livingEconomy';
import {
  calculateLegacyScore,
  computeEstateSettlement,
  createDefaultWillPlan,
  type HeirDistributionMode,
} from '../game/generationalLegacy';
import {
  createInitialMiniGameStats,
  generateMiniGameChallenge,
  MINI_GAMES_CATALOG,
  playInteractiveMiniGame,
  type MiniGameChallenge,
} from '../game/miniGamesEngine';
import { SA_ACHIEVEMENTS } from '../game/achievements';
import { formatRand, type SimState } from '../game/mylife';

export type LivingNationTab = 'ECONOMY' | 'PHONE' | 'EMPIRE' | 'LEGACY' | 'ARCADE';

export type PhoneShortcutId =
  | 'inbox'
  | 'banking'
  | 'social'
  | 'education'
  | 'workplace'
  | 'assets'
  | 'politics'
  | 'achievements'
  | 'savemanager';

interface LivingNationModalProps {
  sim: SimState;
  initialTab?: LivingNationTab;
  onUpdateSim: (next: SimState, notice?: string) => void;
  onLaunchShortcut?: (id: PhoneShortcutId) => void;
  onClose: () => void;
}

type ChartMetricKey =
  | 'netWorthZar'
  | 'creditScore'
  | 'inflationRate'
  | 'repoRate'
  | 'fuelPriceZar'
  | 'unemploymentRate'
  | 'propertyIndex'
  | 'gdpGrowthRate';

const CHART_METRICS: { key: ChartMetricKey; label: string; color: string; suffix: string; prefix?: string }[] = [
  { key: 'inflationRate', label: 'CPI %', color: '#FACC15', suffix: '%' },
  { key: 'repoRate', label: 'Repo %', color: '#38BDF8', suffix: '%' },
  { key: 'fuelPriceZar', label: 'Fuel 95', color: '#FB7185', suffix: '/L', prefix: 'R' },
  { key: 'propertyIndex', label: 'Property', color: '#4ADE80', suffix: '' },
  { key: 'unemploymentRate', label: 'Unemp %', color: '#F97316', suffix: '%' },
  { key: 'gdpGrowthRate', label: 'GDP %', color: '#A78BFA', suffix: '%' },
  { key: 'creditScore', label: 'Credit', color: '#2DD4BF', suffix: '' },
  { key: 'netWorthZar', label: 'Net Worth', color: '#34D399', suffix: '', prefix: 'R' },
];

const InteractiveEconomyChart: React.FC<{
  history: EconomyHistoryPoint[];
  metric: ChartMetricKey;
}> = ({ history, metric }) => {
  const cfg = CHART_METRICS.find((m) => m.key === metric) ?? CHART_METRICS[0];
  const points = history.length >= 2 ? history : [history[0], history[0]].filter(Boolean);
  if (points.length === 0) return null;

  const vals = points.map((p) => Number(p[metric] ?? 0));
  const minVal = Math.min(...vals);
  const maxVal = Math.max(...vals);
  const range = Math.max(0.5, maxVal - minVal);
  const W = 320;
  const H = 110;
  const padX = 12;
  const padY = 14;

  const coords = vals.map((v, i) => {
    const x = padX + (i / Math.max(1, vals.length - 1)) * (W - padX * 2);
    const y = H - padY - ((v - minVal) / range) * (H - padY * 2);
    return { x, y, v, label: points[i]?.periodLabel ?? '' };
  });
  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${H - padY} L${coords[0].x.toFixed(1)},${H - padY} Z`;
  const latest = vals[vals.length - 1];

  return (
    <div className="rounded-2xl bg-black/40 border border-white/10 p-3 space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-bold text-white/70">{cfg.label} History ({history.length} pts)</span>
        <span className="font-black tabular-nums" style={{ color: cfg.color }}>
          {cfg.prefix ?? ''}
          {metric === 'netWorthZar' ? Math.round(latest).toLocaleString('en-ZA') : latest}
          {cfg.suffix}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-28 overflow-visible" role="img" aria-label={`${cfg.label} chart`}>
        <path d={areaPath} fill={cfg.color} fillOpacity={0.14} />
        <path d={linePath} fill="none" stroke={cfg.color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
        {coords.map((c, idx) => (
          <circle key={idx} cx={c.x} cy={c.y} r={idx === coords.length - 1 ? 4 : 2} fill={cfg.color} />
        ))}
      </svg>
      <div className="flex justify-between text-[9.5px] text-white/45 font-mono">
        <span>{points[0]?.periodLabel}</span>
        <span>Min: {cfg.prefix ?? ''}{Math.round(minVal * 10) / 10}{cfg.suffix} · Max: {cfg.prefix ?? ''}{Math.round(maxVal * 10) / 10}{cfg.suffix}</span>
        <span>{points[points.length - 1]?.periodLabel}</span>
      </div>
    </div>
  );
};

export const LivingNationModal: React.FC<LivingNationModalProps> = ({
  sim,
  initialTab = 'ECONOMY',
  onUpdateSim,
  onLaunchShortcut,
  onClose,
}) => {
  const [tab, setTab] = useState<LivingNationTab>(initialTab);
  const [chartMetric, setChartMetric] = useState<ChartMetricKey>('inflationRate');
  const [activeChallenge, setActiveChallenge] = useState<MiniGameChallenge | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [raAmount, setRaAmount] = useState('500');

  const eco = useMemo(
    () => sim.livingEconomy ?? createInitialLivingEconomy(sim.city, sim.age),
    [sim.livingEconomy, sim.city, sim.age]
  );
  const activeProv = useMemo(() => getProvinceEconomy(eco.activeProvinceCode), [eco.activeProvinceCode]);
  const creditTier = getCreditScoreTier(eco.creditScore);
  const impact = getEconomyImpactMultipliers(eco);
  const mortgage = estimateMortgageMonthlyZar(1_000_000, eco, 20);
  const will = sim.legacyPlan ?? createDefaultWillPlan();

  const kidsCount = Math.max(sim.kidsCount ?? 0, (sim.contacts ?? []).filter((c) => c.group === 'Kids').length);
  const houses = sim.ownedHouses ?? [];
  const shops = sim.ownedShops ?? [];
  const estate = computeEstateSettlement({
    cashZar: sim.money,
    housesCount: houses.length,
    housesValueZar: houses.reduce((s, h) => s + (h.price ?? 0), 0),
    businessesCount: shops.length,
    businessesValueZar: shops.reduce((s, b) => s + ((b as any).price ?? (b as any).value ?? 0), 0),
    kidsCount,
    hasPartner: Boolean(sim.partner),
    will,
  });
  const legacyScore = calculateLegacyScore({
    netWorthZar: estate.grossEstateZar,
    age: sim.age,
    generation: sim.generation ?? 1,
    achievementsCount: (sim.unlockedAchievements ?? []).length,
    kidsCount,
    fame: Math.max(sim.musicFame ?? 0, sim.actorFame ?? 0),
    businessesCount: shops.length,
    propertiesCount: houses.length,
    educationLevelBonus: sim.universityDegree ? 300 : sim.matricTier === 'BACHELOR' ? 150 : 0,
    hasPoliticalOffice: Boolean(sim.politicalOffice),
    hasCriminalRecord: Boolean(sim.hasCriminalRecord),
  });

  const mgStats = sim.miniGameStats ?? createInitialMiniGameStats();

  const handleRelocate = (code: SAProvinceCode) => {
    const res = relocateToProvince(eco, code);
    const next = structuredClone(sim);
    next.livingEconomy = res.eco;
    next.city = `${res.province.flagshipCity}, ${res.province.name}`;
    setNotice(`Moved to ${res.province.flagshipCity}, ${res.province.name}! Salary x${res.province.salaryMultiplier}, Living Cost x${res.province.livingCostMultiplier}.`);
    onUpdateSim(next, `Relocated to ${res.province.name}`);
  };

  const handleContributeRa = () => {
    const amt = Math.max(0, Math.round(Number(raAmount) || 0));
    if (amt <= 0) return;
    if (sim.money < amt) {
      setNotice(`Insufficient cash to deposit ${formatRand(amt)} into Retirement Annuity.`);
      return;
    }
    const next = structuredClone(sim);
    next.money -= amt;
    const nextEco = next.livingEconomy
      ? { ...next.livingEconomy }
      : createInitialLivingEconomy(next.city, next.age);
    nextEco.retirementFundZar = (nextEco.retirementFundZar ?? 0) + amt;
    next.livingEconomy = nextEco;
    setNotice(`Deposited ${formatRand(amt)} into your RA / Retirement Fund! Total: ${formatRand(nextEco.retirementFundZar)}.`);
    onUpdateSim(next);
  };

  const handleUpdateWill = (patch: Partial<typeof will>) => {
    const next = structuredClone(sim);
    next.legacyPlan = { ...(next.legacyPlan ?? createDefaultWillPlan()), ...patch };
    setNotice('Will & Estate plan updated.');
    onUpdateSim(next);
  };

  const handlePlayMiniGameOption = (gameId: string, optionId: string) => {
    const res = playInteractiveMiniGame(mgStats, {
      gameId,
      optionId,
      playerAge: sim.age,
      playerMoney: sim.money,
    });
    const next = structuredClone(sim);
    next.miniGameStats = res.nextStats;
    next.money += res.moneyDelta;
    next.stats.smarts = Math.max(0, Math.min(100, next.stats.smarts + res.statDeltas.smarts));
    next.stats.health = Math.max(0, Math.min(100, next.stats.health + res.statDeltas.health));
    next.stats.happiness = Math.max(0, Math.min(100, next.stats.happiness + res.statDeltas.happiness));
    next.stats.looks = Math.max(0, Math.min(100, next.stats.looks + res.statDeltas.looks));
    next.musicFame = Math.max(0, Math.min(100, (next.musicFame ?? 0) + res.statDeltas.fame));
    setActiveChallenge(null);
    setNotice(`${res.won ? '🏆 ' : '🎮 '}${res.msg}`);
    onUpdateSim(next, res.msg);
  };

  const handleToggleSelfExclude = () => {
    const next = structuredClone(sim);
    const s = { ...(next.miniGameStats ?? createInitialMiniGameStats()) };
    s.adultSelfExcluded = !s.adultSelfExcluded;
    next.miniGameStats = s;
    setNotice(
      s.adultSelfExcluded
        ? 'Responsible play self-exclusion ENABLED. 18+ virtual odds games locked.'
        : 'Responsible play self-exclusion lifted.'
    );
    onUpdateSim(next);
  };

  const launch = (id: PhoneShortcutId) => {
    if (onLaunchShortcut) {
      onClose();
      onLaunchShortcut(id);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Living Nation Hub"
      onClick={onClose}
      className="fixed inset-0 z-[59] flex items-center justify-center p-2.5 sm:p-4 bg-black/80 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] max-h-[92vh] flex flex-col rounded-[24px] bg-[#15151B] border border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.92)] text-white overflow-hidden"
      >
        {/* Sticky Top Bar */}
        <div className="shrink-0 bg-[#15151B] border-b border-white/15 px-3 py-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center gap-1 text-xs font-extrabold"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.75]" />
            Back
          </button>
          <div className="text-center min-w-0">
            <h2 className="text-sm font-black truncate">🇿🇦 Living Nation 4.0</h2>
            <p className="text-[10px] text-white/55 truncate">
              {activeProv.name} · Cycle: <span className="text-[#FACC15] uppercase">{eco.cycle}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Living Nation"
            className="w-10 h-10 shrink-0 rounded-full bg-black/85 hover:bg-black border-2 border-white/30 flex items-center justify-center text-white"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="shrink-0 grid grid-cols-5 gap-1 px-2.5 pt-2.5 pb-1">
          {(
            [
              { id: 'ECONOMY', label: 'Economy', icon: TrendingUp },
              { id: 'PHONE', label: 'Phone', icon: Smartphone },
              { id: 'EMPIRE', label: 'Empire', icon: Sparkles },
              { id: 'LEGACY', label: 'Legacy', icon: Landmark },
              { id: 'ARCADE', label: 'Games', icon: Gamepad2 },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setActiveChallenge(null);
                }}
                className={`rounded-xl border py-2 text-[10px] font-extrabold flex flex-col items-center gap-0.5 ${
                  active
                    ? 'bg-[#FACC15] border-[#FACC15] text-black'
                    : 'bg-white/[0.05] border-white/10 text-white/75 hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3 overscroll-contain">
          {notice && (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-3 py-2 text-[11px] font-bold text-emerald-200">
              {notice}
            </div>
          )}

          {tab === 'ECONOMY' && (
            <div className="space-y-3">
              {/* Macro KPIs */}
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                  <div className="text-[10px] text-white/55">GDP / Inflation</div>
                  <div className="font-black text-sm tabular-nums">
                    {eco.gdpGrowthRate >= 0 ? '+' : ''}
                    {eco.gdpGrowthRate}% · {eco.inflationRate}%
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                  <div className="text-[10px] text-white/55">SARB Repo / Prime</div>
                  <div className="font-black text-sm tabular-nums text-sky-300">
                    {eco.repoRate}% / {eco.primeRate}%
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                  <div className="text-[10px] text-white/55">Petrol 95 / Unemp</div>
                  <div className="font-black text-sm tabular-nums text-rose-300">
                    R{eco.fuelPriceZar}/L · {eco.unemploymentRate}%
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                  <div className="text-[10px] text-white/55">Credit Score</div>
                  <div className={`font-black text-sm tabular-nums ${creditTier.color}`}>
                    {eco.creditScore} ({creditTier.label})
                  </div>
                </div>
              </div>

              {/* Interactive Historical Charts */}
              <div className="space-y-2">
                <div className="flex gap-1 overflow-x-auto pb-1">
                  {CHART_METRICS.map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setChartMetric(m.key)}
                      className={`shrink-0 rounded-lg px-2 py-1 text-[10px] font-bold border ${
                        chartMetric === m.key
                          ? 'bg-white text-black border-white'
                          : 'bg-white/[0.05] border-white/10 text-white/70'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <InteractiveEconomyChart history={eco.history} metric={chartMetric} />
              </div>

              {/* Mortgage Estimate & RA Retirement */}
              <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-3 space-y-2 text-[11px]">
                <div className="font-extrabold text-[#FACC15]">🏦 R1M Bond Estimate &amp; Retirement Fund</div>
                <div className="text-white/75">
                  20-yr bond @ <span className="font-bold text-white">{mortgage.effectiveAnnualRatePct}%</span> ={' '}
                  <span className="font-black text-emerald-300">{formatRand(mortgage.monthlyPaymentZar)}/mo</span>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-white/10">
                  <span className="text-white/65">Retirement Annuity Balance</span>
                  <span className="font-black text-emerald-300">{formatRand(eco.retirementFundZar)}</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={100}
                    step={100}
                    value={raAmount}
                    onChange={(e) => setRaAmount(e.target.value)}
                    className="flex-1 rounded-xl bg-black/40 border border-white/20 px-3 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={handleContributeRa}
                    className="rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] px-3 py-1.5 text-xs font-black"
                  >
                    Invest RA
                  </button>
                </div>
              </div>

              {/* 9 South African Provinces */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-extrabold text-[#FACC15] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> All 9 Provinces ({eco.periodsVisitedProvinces.length}/9 Explored)
                </div>
                <div className="space-y-1.5">
                  {SA_PROVINCE_ECONOMIES.map((p) => {
                    const isHere = p.code === activeProv.code;
                    return (
                      <div
                        key={p.code}
                        className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 text-[10.5px] ${
                          isHere
                            ? 'bg-[#FACC15]/15 border-[#FACC15]/45'
                            : 'bg-white/[0.04] border-white/10'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-extrabold text-xs">
                            {p.name} <span className="text-white/50 font-normal">({p.flagshipCity})</span>
                          </div>
                          <div className="text-white/60">
                            Unemp {p.unemploymentRate}% · Salary x{p.salaryMultiplier} · Cost x{p.livingCostMultiplier}
                          </div>
                          <div className="text-white/45 truncate">{p.keyIndustries.join(' · ')}</div>
                        </div>
                        <button
                          type="button"
                          disabled={isHere}
                          onClick={() => handleRelocate(p.code)}
                          className={`shrink-0 rounded-lg px-2.5 py-1.5 font-black text-[10px] ${
                            isHere
                              ? 'bg-[#FACC15] text-black'
                              : 'bg-white/10 hover:bg-white/20 text-white'
                          }`}
                        >
                          {isHere ? 'LIVE HERE' : 'Move'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'PHONE' && (
            <div className="space-y-3">
              <div className="rounded-[24px] bg-black/60 border-2 border-white/20 p-3.5 space-y-3">
                <div className="flex justify-between text-[10px] text-white/60 font-mono px-1">
                  <span>MzansiOS 4G</span>
                  <span>Age {sim.age}y {sim.months ?? 0}m</span>
                  <span>{formatRand(sim.money)}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'inbox', label: 'Messages', emoji: '💬', badge: sim.humanity?.pendingEvents?.length ?? 0 },
                      { id: 'banking', label: 'Banking', emoji: '🏦', badge: 0 },
                      { id: 'social', label: 'Social', emoji: '📱', badge: 0 },
                      { id: 'education', label: 'Study', emoji: '🎓', badge: 0 },
                      { id: 'workplace', label: 'Careers', emoji: '💼', badge: 0 },
                      { id: 'assets', label: 'Market', emoji: '🏠', badge: 0 },
                      { id: 'politics', label: 'Politics', emoji: '🏛️', badge: 0 },
                      { id: 'achievements', label: 'Trophies', emoji: '🏆', badge: (sim.unlockedAchievements ?? []).length },
                      { id: 'savemanager', label: 'Saves', emoji: '💾', badge: 0 },
                    ] as const
                  ).map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => launch(app.id)}
                      className="relative rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 py-3 px-2 flex flex-col items-center gap-1 active:scale-95 transition-all"
                    >
                      <span className="text-xl">{app.emoji}</span>
                      <span className="text-[10px] font-bold">{app.label}</span>
                      {app.badge > 0 && (
                        <span className="absolute top-1 right-1 rounded-full bg-rose-500 text-white text-[8.5px] font-black px-1.5">
                          {app.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
                <div className="text-[10px] text-center text-white/45">
                  All apps connect directly to your live bank, inbox, career &amp; world state.
                </div>
              </div>
            </div>
          )}

          {tab === 'EMPIRE' && (
            <div className="space-y-3 text-[11.5px]">
              <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-3 space-y-1.5">
                <div className="font-extrabold text-[#FACC15]">📈 Economic Impact on Your Empire</div>
                <div>Business Demand Multiplier: <span className="font-black text-emerald-300">x{impact.businessDemandMult}</span></div>
                <div>Salary Regional Factor: <span className="font-black text-sky-300">x{impact.salaryMult}</span></div>
                <div>Fuel Logistics Cost: <span className="font-black text-rose-300">x{impact.logisticsFuelMult}</span> (R{eco.fuelPriceZar}/L)</div>
                <div>Property Valuation Factor: <span className="font-black text-amber-300">x{impact.housingMult}</span></div>
              </div>

              <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-3 space-y-1.5">
                <div className="font-extrabold text-sky-300">🏢 Ventures &amp; Tenders</div>
                <div>Companies Founded: <span className="font-bold">{sim.entrepreneurship?.companies.length ?? 0}</span></div>
                <div>Shops Owned: <span className="font-bold">{shops.length}</span></div>
                <div>Tenders Won: <span className="font-bold">{(sim.entrepreneurship?.companies ?? []).reduce((a, c) => a + c.tendersWon, 0)}</span></div>
                <button
                  type="button"
                  onClick={() => launch('workplace')}
                  className="mt-1 w-full rounded-xl bg-white/10 hover:bg-white/20 py-2 text-[11px] font-bold"
                >
                  Open Workplace &amp; Career Hub →
                </button>
              </div>

              <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-3 space-y-1.5">
                <div className="font-extrabold text-pink-300">🎤 Fame, Music &amp; Politics</div>
                <div>Music Fame: <span className="font-bold">{sim.musicFame ?? 0}%</span> · Acting Fame: <span className="font-bold">{sim.actorFame ?? 0}%</span></div>
                <div>Releases: <span className="font-bold">{sim.musicCareer?.releases.length ?? 0}</span> · Gigs: <span className="font-bold">{sim.musicCareer?.gigsPlayed ?? 0}</span></div>
                <div>Reputation: <span className="font-bold">{sim.reputation ?? 50}%</span> · Karma: <span className="font-bold">{sim.karma ?? 50}%</span></div>
                <div>Political Office: <span className="font-bold">{sim.politicalOffice ? sim.politicalOffice.roleId : 'Citizen'}</span></div>
              </div>
            </div>
          )}

          {tab === 'LEGACY' && (
            <div className="space-y-3 text-[11.5px]">
              <div className="rounded-2xl bg-amber-500/10 border border-amber-400/35 p-3 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold text-amber-300 uppercase">Dynasty Generation {sim.generation ?? 1}</div>
                  <div className="text-lg font-black tabular-nums">{legacyScore.toLocaleString('en-ZA')} Legacy Pts</div>
                </div>
                <button
                  type="button"
                  onClick={() => launch('achievements')}
                  className="rounded-xl bg-[#FACC15] text-black px-3 py-2 text-[10.5px] font-black flex items-center gap-1"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  {(sim.unlockedAchievements ?? []).length}/{SA_ACHIEVEMENTS.length}
                </button>
              </div>

              {/* Will Configuration */}
              <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-3 space-y-2.5">
                <div className="font-extrabold text-[#FACC15]">📜 Registered Will &amp; Succession</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'equal_children', label: 'Equal Children' },
                      { id: 'eldest_child', label: 'Eldest Gets All' },
                      { id: 'partner_first', label: 'Partner First (50%)' },
                      { id: 'charity_legacy', label: 'Charity Trust (50%)' },
                    ] as { id: HeirDistributionMode; label: string }[]
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleUpdateWill({ mode: m.id })}
                      className={`rounded-xl border py-2 px-2 text-[10.5px] font-bold ${
                        will.mode === m.id
                          ? 'bg-[#FACC15] border-[#FACC15] text-black'
                          : 'bg-white/[0.05] border-white/15 text-white/80'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-white/70">Charity Bequest: {will.charityPercent}%</span>
                  <input
                    type="range"
                    min={0}
                    max={50}
                    step={5}
                    value={will.charityPercent}
                    onChange={(e) => handleUpdateWill({ charityPercent: Number(e.target.value) })}
                    className="w-32 accent-[#FACC15]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                  <button
                    type="button"
                    onClick={() => handleUpdateWill({ includePropertySuccession: !will.includePropertySuccession })}
                    className="rounded-lg bg-white/[0.07] border border-white/15 py-1.5 px-2 font-bold"
                  >
                    {will.includePropertySuccession ? '✅' : '⬜'} Pass Properties
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUpdateWill({ includeBusinessSuccession: !will.includeBusinessSuccession })}
                    className="rounded-lg bg-white/[0.07] border border-white/15 py-1.5 px-2 font-bold"
                  >
                    {will.includeBusinessSuccession ? '✅' : '⬜'} Pass Businesses
                  </button>
                </div>
              </div>

              {/* Live Estate Settlement Preview */}
              <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-3 space-y-1">
                <div className="font-extrabold text-emerald-300">Estate Duty Preview (SA Rules)</div>
                <div className="flex justify-between"><span>Gross Estate</span><span className="font-bold">{formatRand(estate.grossEstateZar)}</span></div>
                <div className="flex justify-between"><span>Executor Fee (3.5%)</span><span className="text-rose-300">-{formatRand(estate.executorFeeZar)}</span></div>
                <div className="flex justify-between"><span>SA Estate Duty (20% &gt; R3.5M)</span><span className="text-rose-300">-{formatRand(estate.estateDutyZar)}</span></div>
                <div className="flex justify-between border-t border-white/10 pt-1"><span>Next Gen Heir Receives</span><span className="font-black text-emerald-300">{formatRand(estate.heirShareZar)}</span></div>
                <div className="text-[10px] text-white/55 pt-1">Dispute Risk: <span className="uppercase font-bold">{estate.familyDisputeRisk}</span> — {estate.familyDisputeSummary}</div>
              </div>

              {(sim.legacyHistory?.length ?? 0) > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10.5px] font-extrabold text-white/60 uppercase">Past Generations</div>
                  {sim.legacyHistory!.map((g) => (
                    <div key={`${g.generation}-${g.name}`} className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-[10.5px]">
                      <div className="font-bold">Gen {g.generation}: {g.name} (Age {g.ageDied})</div>
                      <div className="text-white/60">Legacy {g.legacyScore} pts · Passed {formatRand(g.inheritedByChildZar)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'ARCADE' && (
            <div className="space-y-3">
              {activeChallenge ? (
                <div className="rounded-2xl bg-white/[0.07] border border-[#FACC15]/40 p-3.5 space-y-2.5">
                  <div className="text-xs font-extrabold text-[#FACC15]">{activeChallenge.prompt}</div>
                  <div className="text-[10.5px] text-white/60">{activeChallenge.contextNote}</div>
                  <div className="space-y-1.5">
                    {activeChallenge.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handlePlayMiniGameOption(activeChallenge.gameId, opt.id)}
                        className="w-full text-left rounded-xl bg-white/[0.08] hover:bg-white/[0.18] border border-white/15 px-3 py-2 text-xs font-bold"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveChallenge(null)}
                    className="text-[10.5px] text-white/60 underline"
                  >
                    Cancel Challenge
                  </button>
                </div>
              ) : (
                <>
                  <div className="rounded-xl bg-white/[0.05] border border-white/15 p-2.5 flex items-center justify-between text-[10.5px]">
                    <div>
                      Played: <span className="font-black">{mgStats.gamesPlayed}</span> · Won:{' '}
                      <span className="font-black text-emerald-300">{mgStats.gamesWon}</span> · Tokens:{' '}
                      <span className="font-black text-amber-300">{mgStats.adultVirtualTokens}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleSelfExclude}
                      className={`rounded-lg px-2 py-1 text-[9.5px] font-black border ${
                        mgStats.adultSelfExcluded
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                          : 'bg-rose-500/20 border-rose-400/40 text-rose-200'
                      }`}
                    >
                      {mgStats.adultSelfExcluded ? '18+ Locked' : 'Lock 18+'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5">
                    {MINI_GAMES_CATALOG.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setActiveChallenge(generateMiniGameChallenge(g.id))}
                        className="w-full text-left rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 p-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold truncate">
                            {g.emoji} {g.title}
                          </div>
                          <div className="text-[10px] text-white/55 truncate">
                            Age {g.minAge}+ · {g.rewardDescription}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-lg bg-[#FACC15] text-black px-2 py-1 text-[10px] font-black">
                          PLAY
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="shrink-0 bg-[#15151B] border-t border-white/15 p-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-black text-sm font-black"
          >
            Done - Back to Game
          </button>
        </div>
      </div>
    </div>
  );
};
