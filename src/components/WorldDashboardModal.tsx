import React, { useMemo, useState } from 'react';
import { Globe2, MapPin, Newspaper, Search, X } from 'lucide-react';
import {
  computeWorldModifiers,
  createInitialWorldState,
  formatRand,
  getLocationById,
  NewsCategoryId,
  PROVINCE_LOCATIONS,
  SimState,
  WORLD_PROVINCE_DEFS,
  WorldProvinceId,
} from '../game/mylife';

type WorldTabId =
  | 'overview'
  | 'provinces'
  | 'economy'
  | 'industries'
  | 'news'
  | 'politics'
  | 'infrastructure'
  | 'diagnostics';

const NEWS_CATS: ('ALL' | NewsCategoryId)[] = [
  'ALL',
  'National',
  'Provincial',
  'Economy',
  'Business',
  'Politics',
  'Technology',
  'Education',
  'Healthcare',
  'Sports',
  'Entertainment',
  'Infrastructure',
  'Weather',
];

interface WorldDashboardModalProps {
  sim: SimState;
  onRelocate: (locationId: string) => void;
  onOpenPolitics: () => void;
  onClose: () => void;
}

function renderMiniChart(values: number[], strokeHex: string, label: string, unit = '') {
  if (values.length < 2) {
    return (
      <div className="h-20 flex items-center justify-center text-[11px] text-white/45 border border-white/10 rounded-xl">
        Age up once to plot {label} history
      </div>
    );
  }
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.01, max - min);
  const w = 260;
  const h = 64;
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * (w - 8) + 4;
      const y = h - 6 - ((v - min) / span) * (h - 14);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const latest = values[values.length - 1];

  return (
    <div className="rounded-xl border border-white/15 bg-black/35 p-3 space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-white/70 font-semibold">{label}</span>
        <span className="font-mono font-bold tabular-nums text-white">
          {latest.toFixed(2)}
          {unit}
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-16 overflow-visible">
        <polyline
          fill="none"
          stroke={strokeHex}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={pts}
        />
      </svg>
      <div className="flex justify-between text-[10px] font-mono text-white/45 tabular-nums">
        <span>Min {min.toFixed(1)}{unit}</span>
        <span>{values.length} periods</span>
        <span>Max {max.toFixed(1)}{unit}</span>
      </div>
    </div>
  );
}

export const WorldDashboardModal: React.FC<WorldDashboardModalProps> = ({
  sim,
  onRelocate,
  onOpenPolitics,
  onClose,
}) => {
  const [tab, setTab] = useState<WorldTabId>('overview');
  const [newsCategory, setNewsCategory] = useState<'ALL' | NewsCategoryId>('ALL');
  const [newsSearch, setNewsSearch] = useState('');
  const [provinceFilter, setProvinceFilter] = useState<'ALL' | WorldProvinceId>('ALL');

  const world = useMemo(
    () => sim.worldState ?? createInitialWorldState({ seed: sim.id, cityName: sim.birthplace }),
    [sim.worldState, sim.id, sim.birthplace]
  );
  const mods = useMemo(() => computeWorldModifiers(world), [world]);
  const currentLoc = getLocationById(world.playerLocationId);
  const currentProv = world.provinces[world.playerProvinceId];
  const provinceList = Object.values(world.provinces);
  const industryList = Object.values(world.industries);

  const filteredNews = useMemo(() => {
    const q = newsSearch.trim().toLowerCase();
    return [...world.newsArchive]
      .reverse()
      .filter((n) => (newsCategory === 'ALL' ? true : n.category === newsCategory))
      .filter((n) =>
        q
          ? n.headline.toLowerCase().includes(q) ||
            n.summary.toLowerCase().includes(q) ||
            n.category.toLowerCase().includes(q)
          : true
      );
  }, [world.newsArchive, newsCategory, newsSearch]);

  const filteredLocations = useMemo(
    () =>
      PROVINCE_LOCATIONS.filter((loc) =>
        provinceFilter === 'ALL' ? true : loc.provinceId === provinceFilter
      ),
    [provinceFilter]
  );

  const TABS: { id: WorldTabId; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'provinces', label: 'Provinces' },
    { id: 'economy', label: 'Economy' },
    { id: 'industries', label: 'Industries' },
    { id: 'news', label: 'Mzansi News' },
    { id: 'politics', label: 'Governance' },
    { id: 'infrastructure', label: 'Grid & Climate' },
    { id: 'diagnostics', label: 'World Seed' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mzansi Living Nation Dashboard"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[92dvh] rounded-[24px] bg-[#111319] border border-white/15 text-white flex flex-col overflow-hidden"
      >
        <header className="px-4 py-3 border-b border-white/15 bg-[#161923] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <Globe2 className="w-5 h-5 text-[#22D3EE]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-extrabold tracking-tight truncate">
                Mzansi Living Nation · {world.currentYear}
                {world.currentMonths > 0 ? ` (${world.currentMonths}m)` : ''}
              </h2>
              <p className="text-[11px] text-white/65 truncate">
                {currentLoc.name} · {currentProv.name} · {world.economy.cyclePhase} Cycle
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close World Dashboard"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <nav className="px-3 py-2 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto journal-scroll shrink-0 bg-[#0E1016]">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-white text-black'
                    : 'border border-white/15 text-white/70 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </nav>

        <main className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 journal-scroll">
          {tab === 'overview' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3">
                  <div className="text-[11px] text-white/55">GDP Growth</div>
                  <div className="text-lg font-mono font-bold tabular-nums text-[#22C55E]">
                    {world.economy.gdpGrowthRate >= 0 ? '+' : ''}
                    {world.economy.gdpGrowthRate.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3">
                  <div className="text-[11px] text-white/55">Inflation CPI</div>
                  <div className="text-lg font-mono font-bold tabular-nums text-[#FBBF24]">
                    {world.economy.inflationRate.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3">
                  <div className="text-[11px] text-white/55">SARB Repo Rate</div>
                  <div className="text-lg font-mono font-bold tabular-nums text-[#22D3EE]">
                    {world.economy.repoRate.toFixed(2)}%
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3">
                  <div className="text-[11px] text-white/55">USD / ZAR</div>
                  <div className="text-lg font-mono font-bold tabular-nums text-white">
                    R{world.economy.usdZarRate.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold">Your Local Modifiers ({currentProv.name})</h3>
                  <span className="text-[11px] font-mono text-white/60 tabular-nums">
                    Stage {world.infrastructure.loadSheddingStage} Load Shedding
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs tabular-nums">
                  <div>
                    <span className="text-white/55">Salaries: </span>
                    <strong className="font-mono">{(mods.salaryMultiplier * 100).toFixed(0)}%</strong>
                  </div>
                  <div>
                    <span className="text-white/55">Groceries: </span>
                    <strong className="font-mono">{(mods.groceryCostMultiplier * 100).toFixed(0)}%</strong>
                  </div>
                  <div>
                    <span className="text-white/55">Property: </span>
                    <strong className="font-mono">{(mods.propertyPriceMultiplier * 100).toFixed(0)}%</strong>
                  </div>
                  <div>
                    <span className="text-white/55">Job Odds: </span>
                    <strong className="font-mono">{(mods.employmentOpportunityMultiplier * 100).toFixed(0)}%</strong>
                  </div>
                  <div>
                    <span className="text-white/55">VAT Rate: </span>
                    <strong className="font-mono">{(mods.vatRate * 100).toFixed(0)}%</strong>
                  </div>
                  <div>
                    <span className="text-white/55">Savings APR: </span>
                    <strong className="font-mono text-[#22C55E]">{world.economy.savingsInterestRate.toFixed(2)}%</strong>
                  </div>
                </div>
              </div>

              {world.activeEvents.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white/60">
                    Active National &amp; Regional Events ({world.activeEvents.length})
                  </h3>
                  <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                    {world.activeEvents.map((ev) => (
                      <div key={ev.id} className="py-2.5 text-xs space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-white">{ev.title}</span>
                          <span className="text-[11px] text-white/55 font-mono shrink-0">
                            {ev.category} · {ev.remainingPeriods} periods left
                          </span>
                        </div>
                        <p className="text-white/70">{ev.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'provinces' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs text-white/55">Current Residence</div>
                  <div className="text-sm font-bold truncate">
                    {currentLoc.name} · {currentProv.name} ({currentLoc.settlementType})
                  </div>
                  <div className="text-[11px] text-white/65">{currentLoc.vibe}</div>
                </div>
                <span className="text-xs font-mono text-[#22D3EE] shrink-0">
                  Fee: {sim.age >= 18 ? formatRand(1500) : 'Free'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
                <button
                  type="button"
                  onClick={() => setProvinceFilter('ALL')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                    provinceFilter === 'ALL'
                      ? 'bg-white text-black'
                      : 'border border-white/15 text-white/70'
                  }`}
                >
                  All 9 Provinces
                </button>
                {provinceList.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProvinceFilter(p.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                      provinceFilter === p.id
                        ? 'bg-white text-black'
                        : 'border border-white/15 text-white/70'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {provinceList
                  .filter((p) => provinceFilter === 'ALL' || p.id === provinceFilter)
                  .map((p) => {
                    const def = WORLD_PROVINCE_DEFS[p.id];
                    return (
                      <div key={p.id} className="rounded-xl border border-white/15 bg-white/[0.03] p-3 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-sm">
                            {p.name} {p.id === world.playerProvinceId ? '· Home' : ''}
                          </span>
                          <span className="font-mono text-white/60 tabular-nums">{p.populationMillions.toFixed(1)}M</span>
                        </div>
                        <p className="text-[11px] text-white/65">{def.vibe}</p>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono tabular-nums text-white/80">
                          <span>Jobs {Math.round(p.employmentDemand)}%</span>
                          <span>Cost x{p.costOfLiving.toFixed(2)}</span>
                          <span>Infra {Math.round(p.infrastructureScore)}</span>
                          <span>Health {Math.round(p.healthcareAccess)}</span>
                        </div>
                      </div>
                    );
                  })}
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white/60">
                  Relocate Across South Africa ({filteredLocations.length} Cities, Towns &amp; Rural Hubs)
                </h3>
                <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                  {filteredLocations.map((loc) => {
                    const isHere = loc.id === world.playerLocationId;
                    const provName = world.provinces[loc.provinceId].name;
                    return (
                      <div key={loc.id} className="py-2.5 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-xs font-bold flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                            <span className="truncate">{loc.name}</span>
                            <span className="text-white/50 font-normal">
                              · {provName} · {loc.settlementType}
                            </span>
                          </div>
                          <div className="text-[11px] text-white/60 truncate">
                            {loc.vibe} · Pay x{loc.jobMultiplier.toFixed(2)} · Cost x{loc.costMultiplier.toFixed(2)}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={isHere || !sim.alive}
                          onClick={() => onRelocate(loc.id)}
                          className={`min-h-[38px] px-3 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${
                            isHere
                              ? 'border border-white/15 text-white/40 cursor-default'
                              : 'border border-white/25 text-white hover:bg-white hover:text-black'
                          }`}
                        >
                          {isHere ? 'Current' : 'Move Here'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'economy' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs tabular-nums">
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Phase</div>
                  <div className="font-bold text-sm mt-0.5">{world.economy.cyclePhase}</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Unemployment</div>
                  <div className="font-mono font-bold text-sm mt-0.5">{world.economy.unemploymentRate.toFixed(1)}%</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Prime Lending</div>
                  <div className="font-mono font-bold text-sm mt-0.5">{world.economy.primeLendingRate.toFixed(2)}%</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Housing Index</div>
                  <div className="font-mono font-bold text-sm mt-0.5">{world.economy.housingMarketIndex.toFixed(2)}x</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Consumer Conf.</div>
                  <div className="font-mono font-bold text-sm mt-0.5">{Math.round(world.economy.consumerConfidence)}/100</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">CPI Index</div>
                  <div className="font-mono font-bold text-sm mt-0.5">{world.economy.cpiIndex.toFixed(2)}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {renderMiniChart(world.history.map((h) => h.gdpGrowthRate), '#22C55E', 'GDP Growth', '%')}
                {renderMiniChart(world.history.map((h) => h.inflationRate), '#FBBF24', 'Inflation', '%')}
                {renderMiniChart(world.history.map((h) => h.usdZarRate), '#22D3EE', 'USD/ZAR Rate', '')}
                {renderMiniChart(world.history.map((h) => h.repoRate), '#EC4899', 'SARB Repo Rate', '%')}
              </div>
            </div>
          )}

          {tab === 'industries' && (
            <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
              {industryList.map((ind) => (
                <div key={ind.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="font-bold text-sm">{ind.name}</div>
                    <div className="text-white/60">
                      {ind.cycleImpactLabel} · Tech {Math.round(ind.techAdoption)}% · Biz Opp {Math.round(ind.businessOpportunity)}
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums shrink-0">
                    <div className={ind.growthRate >= 0 ? 'text-[#22C55E] font-bold' : 'text-[#F87171] font-bold'}>
                      {ind.growthRate >= 0 ? '+' : ''}
                      {ind.growthRate.toFixed(1)}%
                    </div>
                    <div className="text-white/60">
                      Demand {Math.round(ind.employmentDemand)}% · Pay x{ind.salaryModifier.toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'news' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-white/70">
                <span className="flex items-center gap-1.5 font-bold text-[#FBBF24]">
                  <Newspaper className="w-4 h-4" />
                  Mzansi News · FICTIONAL IN-GAME NEWS
                </span>
                <span className="font-mono tabular-nums">{filteredNews.length} stories</span>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={newsSearch}
                  onChange={(e) => setNewsSearch(e.target.value)}
                  placeholder="Search fictional headlines..."
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
                {NEWS_CATS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNewsCategory(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                      newsCategory === cat
                        ? 'bg-white text-black'
                        : 'border border-white/15 text-white/70'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredNews.length === 0 ? (
                <div className="py-8 text-center text-xs text-white/55">
                  No headlines match your filter yet. Age up to generate new bulletins.
                </div>
              ) : (
                <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                  {filteredNews.map((art) => (
                    <article key={art.id} className="py-3 space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2 text-[10.5px] text-white/55 font-mono">
                        <span>
                          {art.fictionalTag} · {art.category}
                        </span>
                        <span>
                          {art.year}
                          {art.months ? ` (${art.months}m)` : ''}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{art.headline}</h4>
                      <p className="text-white/75 leading-relaxed">{art.summary}</p>
                      <div className="text-[11px] text-[#22D3EE]">{art.impactNote}</div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'politics' && (
            <div className="space-y-3 text-xs">
              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold">{world.government.administrationName}</h3>
                  <span className="font-mono text-white/70">Next IEC Poll: {world.government.nextElectionYear}</span>
                </div>
                <p className="text-white/70">{world.government.lastElectionSummary}</p>
                <div className="grid grid-cols-3 gap-2 pt-1 font-mono tabular-nums">
                  <div>Approval: <strong>{Math.round(world.government.publicApproval)}%</strong></div>
                  <div>Service: <strong>{Math.round(world.government.servicePerformance)}%</strong></div>
                  <div>Fiscal: <strong>{Math.round(world.government.fiscalStability)}%</strong></div>
                </div>
              </div>

              <div className="rounded-xl border border-white/15 p-3.5 space-y-2">
                <h4 className="font-bold text-sm">Active National Policies &amp; Budgets</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono tabular-nums">
                  <div>PAYE Mult: {world.government.policies.payeTaxMultiplier.toFixed(2)}x</div>
                  <div>Corp Tax: {Math.round(world.government.policies.corporateTaxRate * 100)}%</div>
                  <div>VAT Rate: {Math.round(world.government.policies.vatRate * 100)}%</div>
                  <div>Infrastructure: {Math.round(world.government.policies.infrastructureFunding)}/100</div>
                  <div>Education: {Math.round(world.government.policies.educationFunding)}/100</div>
                  <div>Healthcare: {Math.round(world.government.policies.healthcareFunding)}/100</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPolitics();
                }}
                className="w-full min-h-[44px] rounded-xl bg-white text-black font-bold text-xs hover:bg-white/90"
              >
                Open Elections, Political Career &amp; SARS Taxes
              </button>
            </div>
          )}

          {tab === 'infrastructure' && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 tabular-nums">
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Load Shedding</div>
                  <div className="text-base font-mono font-bold text-[#FBBF24]">
                    Stage {world.infrastructure.loadSheddingStage}
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Electricity Grid</div>
                  <div className="text-base font-mono font-bold">{Math.round(world.infrastructure.electricityReliability)}%</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Water Supply</div>
                  <div className="text-base font-mono font-bold">{Math.round(world.infrastructure.waterSupplyReliability)}%</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Roads &amp; Freight</div>
                  <div className="text-base font-mono font-bold">{Math.round(world.infrastructure.roadNetworkCondition)}%</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">5G &amp; Fibre</div>
                  <div className="text-base font-mono font-bold">{Math.round(world.infrastructure.internetConnectivity)}%</div>
                </div>
                <div className="rounded-xl border border-white/15 p-3">
                  <div className="text-white/55">Climate</div>
                  <div className="text-sm font-bold">{world.infrastructure.climateCondition}</div>
                </div>
              </div>
              <p className="text-white/65">
                Grid reliability &amp; climate shift national operating costs ({world.infrastructure.nationalCostImpactPct >= 0 ? '+' : ''}
                {world.infrastructure.nationalCostImpactPct.toFixed(1)}%) and business margins automatically each Age-Up.
              </p>
            </div>
          )}

          {tab === 'diagnostics' && (
            <div className="rounded-xl border border-white/15 p-3.5 space-y-2 text-xs font-mono tabular-nums">
              <div>Engine Version: v{world.version}</div>
              <div>Seed: {world.seed}</div>
              <div>RNG State: {world.rngState}</div>
              <div>Total Period Ticks: {world.periodStep}</div>
              <div>Player Residence: {world.playerLocationId} ({world.playerProvinceId})</div>
              <div>History Snapshots: {world.history.length}</div>
              <div>Archived News: {world.newsArchive.length}</div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
