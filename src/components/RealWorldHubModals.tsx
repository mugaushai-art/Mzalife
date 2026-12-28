import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  advanceCompanyComplianceAction,
  applyVisaAction,
  companyTreasuryAction,
  CRIME_SYNDICATES_5,
  doHomeAffairsAction,
  formatRand,
  foundCompanyAction,
  generateMiniGameChallenge,
  HomeAffairsServiceId,
  joinSyndicateAction,
  LedgerCategory,
  MINI_GAMES_CATALOG,
  MiniGameCategory,
  MUSIC_BOOKING_TIERS,
  MusicGenre,
  OWNERSHIP_STRUCTURES,
  OwnershipStructure,
  performMusicGigAction,
  pitchInvestorAction,
  playMiniGameAction,
  releaseMusicAction,
  runSyndicateMissionAction,
  runTenderStageAction,
  SA_PRIVATE_INVESTORS,
  SimState,
  summarizeLedger,
  TENDER_14_STAGES,
  TENDER_OPPORTUNITIES,
  toggleGamblingSelfExclusionAction,
  travelAbroadAction,
  VENTURES_50_CATALOG,
  WORLD_COUNTRIES,
} from '../game/mylife';

export type RealWorldHubKind =
  | 'music'
  | 'business'
  | 'travel'
  | 'minigames'
  | 'ledger'
  | 'syndicates';

interface RealWorldHubModalsProps {
  kind: RealWorldHubKind;
  sim: SimState;
  onUpdateSim: (next: SimState, msg?: string, isPositive?: boolean) => void;
  onClose: () => void;
}

const MUSIC_GENRES: MusicGenre[] = ['Amapiano', 'Afropop', 'Hip-Hop', 'Gospel', 'House', 'Maskandi'];

const MINIGAME_CATEGORIES: ('ALL' | MiniGameCategory)[] = [
  'ALL',
  'Cognitive & School',
  'Driving & Career',
  'Business & Governance',
  'Sports & Athletics',
  'Music & Creative',
  'Adult Virtual Odds (18+)',
];

const LEDGER_CATEGORIES: ('ALL' | LedgerCategory)[] = [
  'ALL',
  'Salary',
  'Music Royalties & Gigs',
  'Business & Tenders',
  'Taxes (SARS)',
  'Education',
  'Housing & Assets',
  'Travel & Visas',
  'Entertainment & Mini-Games',
  'Crime & Legal',
  'General',
];

export const RealWorldHubModals: React.FC<RealWorldHubModalsProps> = ({
  kind,
  sim,
  onUpdateSim,
  onClose,
}) => {
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);

  // Music Studio state
  const [releaseTitle, setReleaseTitle] = useState('Midnight in Jozi');
  const [releaseKind, setReleaseKind] = useState<'single' | 'ep' | 'album'>('single');
  const [releaseGenre, setReleaseGenre] = useState<MusicGenre>(sim.musicCareer?.genre ?? 'Amapiano');
  const [studioBudget, setStudioBudget] = useState(2500);
  const [marketingBudget, setMarketingBudget] = useState(2000);

  // Business / Entrepreneurship state
  const [bizTab, setBizTab] = useState<'companies' | 'found' | 'investors' | 'tenders'>('companies');
  const [ventureSearch, setVentureSearch] = useState('');
  const [selectedStructure, setSelectedStructure] = useState<OwnershipStructure>('pty_ltd');
  const [customCompanyName, setCustomCompanyName] = useState('');
  const [selectedCompanyUid, setSelectedCompanyUid] = useState<string>(
    sim.entrepreneurship?.companies[0]?.uid ?? ''
  );
  const [treasuryAmt, setTreasuryAmt] = useState(10000);
  const [askAmt, setAskAmt] = useState(150000);
  const [offerEquity, setOfferEquity] = useState(15);

  // Travel state
  const [travelTab, setTravelTab] = useState<'destinations' | 'home_affairs' | 'history'>('destinations');
  const [countrySearch, setCountrySearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('ALL');
  const [tripDays, setTripDays] = useState(5);
  const [countryLimit, setCountryLimit] = useState(50);

  // Mini-Games state
  const [mgCat, setMgCat] = useState<'ALL' | MiniGameCategory>('ALL');
  const [activeChallengeGameId, setActiveChallengeGameId] = useState<string | null>(null);

  // Ledger state
  const [ledgerFilter, setLedgerFilter] = useState<'ALL' | LedgerCategory>('ALL');
  const [showFakeBooks, setShowFakeBooks] = useState(false);

  const notify = (next: SimState, msg: string, ok: boolean) => {
    setFeedback({ text: msg, ok });
    if (next !== sim) {
      onUpdateSim(next, msg, ok);
    }
  };

  const mus = sim.musicCareer;
  const ent = sim.entrepreneurship;
  const trv = sim.travelState;
  const mg = sim.miniGameStats;
  const ledger = sim.financialLedger ?? [];
  const syn = sim.crimeSyndicateState;

  const activeCompany =
    ent?.companies.find((c) => c.uid === selectedCompanyUid) ?? ent?.companies[0] ?? null;

  const filteredVentures = useMemo(() => {
    const q = ventureSearch.trim().toLowerCase();
    return VENTURES_50_CATALOG.filter(
      (v) =>
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.sector.toLowerCase().includes(q)
    );
  }, [ventureSearch]);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    return WORLD_COUNTRIES.filter((c) => (regionFilter === 'ALL' ? true : c.region === regionFilter)).filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.currencyCode.toLowerCase().includes(q)
    );
  }, [regionFilter, countrySearch]);

  const filteredMiniGames = useMemo(
    () => MINI_GAMES_CATALOG.filter((g) => (mgCat === 'ALL' ? true : g.category === mgCat)),
    [mgCat]
  );

  const ledgerSummary = useMemo(() => summarizeLedger(ledger), [ledger]);
  const filteredLedger = useMemo(
    () => ledger.filter((e) => (ledgerFilter === 'ALL' ? true : e.category === ledgerFilter)),
    [ledger, ledgerFilter]
  );

  const titles: Record<RealWorldHubKind, string> = {
    music: '🎶 Music Studio, Royalties & Tours',
    business: '🏢 Entrepreneurship, Investors & SA Tenders',
    travel: `✈️ World Travel (${WORLD_COUNTRIES.length} Countries) & Home Affairs`,
    minigames: `🎮 Interactive Arcade (${MINI_GAMES_CATALOG.length} Mini-Games)`,
    ledger: '📒 Financial Ledger & Cashflow History',
    syndicates: '🕶️ Organised Crime Syndicates',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titles[kind]}
      className="fixed inset-0 z-[70] flex flex-col bg-[#0F1115] text-white overflow-hidden"
    >
      <div className="relative w-full max-w-3xl mx-auto h-full max-h-[100dvh] bg-[#0F1115] sm:border-x sm:border-[#2A2E38] flex flex-col overflow-hidden text-white">
        <header className="sticky top-0 z-20 px-4 py-3.5 border-b border-[#2A2E38] bg-[#0F1115] shrink-0 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-3.5 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] text-white text-[13px] font-bold shrink-0"
          >
            ← Back
          </button>
          <div className="min-w-0 text-center flex-1">
            <h2 className="text-[18px] sm:text-[20px] font-bold tracking-tight leading-[1.25] whitespace-normal break-words">
              {titles[kind]}
            </h2>
            <p className="text-[13px] text-[#9AA3B2] tabular-nums leading-[1.35] mt-0.5 whitespace-normal break-words">
              Age {sim.age} · Wallet:{' '}
              <span className="text-[#22C55E] font-semibold">{formatRand(sim.money)}</span>
              {kind === 'business' && activeCompany && (
                <>
                  {' '}
                  · Treasury:{' '}
                  <span className="text-[#3B82F6] font-semibold">
                    {formatRand(activeCompany.treasuryBalanceZar)}
                  </span>
                </>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-11 h-11 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] text-white flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {feedback && (
          <div
            className={`mx-4 mt-3 shrink-0 rounded-[14px] px-4 py-2.5 text-[13px] font-semibold border leading-[1.4] whitespace-normal break-words ${
              feedback.ok
                ? 'bg-[#1A1D24] border-[#22C55E]/50 text-[#86EFAC]'
                : 'bg-[#1A1D24] border-[#EF4444]/50 text-[#FCA5A5]'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {kind === 'travel' && (
          <div className="shrink-0 relative z-20 px-4 pt-3 pb-3 bg-[#0F1115] border-b border-[#2A2E38] space-y-2.5">
            <div className="grid grid-cols-3 gap-1.5 bg-[#1A1D24] p-1 rounded-full border border-[#2A2E38]">
              {(
                [
                  ['destinations', `Destinations (${WORLD_COUNTRIES.length})`],
                  ['home_affairs', 'Home Affairs'],
                  ['history', `Stamps (${trv?.visitedCountryCodes.length ?? 1})`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTravelTab(id);
                    setCountryLimit(50);
                  }}
                  className={`min-h-[38px] px-2 rounded-full text-[11px] sm:text-[12px] font-bold truncate transition-colors ${
                    travelTab === id
                      ? 'bg-white text-black'
                      : 'bg-transparent text-[#9AA3B2] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {travelTab === 'destinations' && (
              <div className="space-y-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#9AA3B2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={countrySearch}
                    onChange={(e) => {
                      setCountrySearch(e.target.value);
                      setCountryLimit(50);
                    }}
                    placeholder={`Search ${WORLD_COUNTRIES.length} countries...`}
                    className="w-full min-h-[42px] rounded-[12px] bg-[#1A1D24] border border-[#2A2E38] pl-9 pr-3 py-2 text-[13px] text-white placeholder:text-[#9AA3B2]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={regionFilter}
                    onChange={(e) => {
                      setRegionFilter(e.target.value);
                      setCountryLimit(50);
                    }}
                    className="min-h-[40px] rounded-[12px] bg-[#1A1D24] border border-[#2A2E38] px-2.5 py-2 text-[13px] text-white"
                  >
                    <option value="ALL">All Regions</option>
                    <option value="Africa">Africa</option>
                    <option value="Europe">Europe</option>
                    <option value="Asia">Asia</option>
                    <option value="North America">North America</option>
                    <option value="South America">South America</option>
                    <option value="Oceania">Oceania</option>
                  </select>
                  <select
                    value={tripDays}
                    onChange={(e) => setTripDays(Number(e.target.value))}
                    className="min-h-[40px] rounded-[12px] bg-[#1A1D24] border border-[#2A2E38] px-2.5 py-2 text-[13px] text-white"
                  >
                    <option value={3}>3 Days</option>
                    <option value={5}>5 Days</option>
                    <option value={7}>7 Days</option>
                    <option value={14}>14 Days</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mz-modal-scroll">
          {/* ==================== 1. MUSIC STUDIO & TOURS ==================== */}
          {kind === 'music' && (
            <>
              {/* Artist Economy Purple Card */}
              <div className="mz-card border-[#A855F7]/50">
                <div className="text-[12px] font-bold uppercase tracking-wider text-[#A855F7] leading-[1.4]">
                  Artist Economy
                </div>
                <div className="text-[15px] font-semibold text-white mt-1 leading-[1.4] whitespace-normal break-words">
                  R0 Fixed Monthly Salary — Earnings via Live Gigs &amp; Streaming Royalties
                </div>
                <div className="mt-3 text-[13px] font-semibold text-[#C084FC] tabular-nums">
                  Music Fame: {sim.musicFame ?? 0}%
                </div>
                <div className="grid grid-cols-3 gap-3 mt-3 tabular-nums">
                  <div className="rounded-[12px] bg-[#0F1115] border border-[#2A2E38] p-3 min-w-0">
                    <div className="text-[11px] text-[#9AA3B2] leading-[1.3]">Total Streams</div>
                    <div className="text-[14px] font-bold text-white mt-1 break-words">
                      {(mus?.totalStreams ?? 0).toLocaleString('en-ZA')}
                    </div>
                  </div>
                  <div className="rounded-[12px] bg-[#0F1115] border border-[#2A2E38] p-3 min-w-0">
                    <div className="text-[11px] text-[#9AA3B2] leading-[1.3]">Gigs Played</div>
                    <div className="text-[14px] font-bold text-white mt-1">
                      {mus?.gigsPlayed ?? 0}
                    </div>
                  </div>
                  <div className="rounded-[12px] bg-[#0F1115] border border-[#2A2E38] p-3 min-w-0">
                    <div className="text-[11px] text-[#9AA3B2] leading-[1.3]">Ownership</div>
                    <div className="text-[14px] font-bold text-[#22C55E] mt-1">
                      {mus?.masterOwnershipPct ?? 100}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Perform Live Gig Section — 2-column grid gap 10px */}
              <div className="mz-card">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-bold text-white leading-[1.35] whitespace-normal break-words">
                      🎤 Perform Live Gig / Tour Date
                    </h3>
                    <p className="text-[13px] text-[#9AA3B2] mt-1 leading-[1.4] whitespace-normal break-words">
                      Booking fee scales from R0–R150 Open Mic to R50,000–R250,000 Major Festivals by Fame.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!sim.alive || sim.age < 15 || Boolean(sim.prison?.inPrison)}
                    onClick={() => {
                      const res = performMusicGigAction(sim);
                      notify(res.state, res.msg, res.ok);
                    }}
                    className="shrink-0 min-h-[44px] px-5 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-[13px] font-bold disabled:bg-[#2A2E38] disabled:text-[#9AA3B2]"
                  >
                    Play Live Gig
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-[10px] mt-4">
                  {MUSIC_BOOKING_TIERS.map((tier) => {
                    const activeTier = (sim.musicFame ?? 0) >= tier.minFame;
                    return (
                      <div
                        key={tier.id}
                        className={`rounded-[14px] border p-3 min-w-0 ${
                          activeTier
                            ? 'border-[#A855F7]/60 bg-[#0F1115] text-white'
                            : 'border-[#2A2E38] bg-[#0F1115] text-[#9AA3B2]'
                        }`}
                      >
                        <div className="text-[13px] font-semibold leading-[1.35] whitespace-normal break-words">
                          {tier.name}
                        </div>
                        <div className="text-[12px] text-[#22C55E] tabular-nums mt-1 leading-[1.35] whitespace-normal break-words">
                          {formatRand(tier.minFee)}–{formatRand(tier.maxFee)}
                        </div>
                        <div className="text-[11px] text-[#9AA3B2] mt-0.5 tabular-nums">
                          {tier.minFame}+ Fame
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Release Single / EP / Album */}
              <div className="mz-card space-y-3">
                <h3 className="text-[16px] font-bold text-white leading-[1.35]">
                  💿 Record &amp; Release Project
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={releaseTitle}
                    onChange={(e) => setReleaseTitle(e.target.value)}
                    placeholder="Track or Album Title"
                    className="min-h-[44px] rounded-[12px] bg-[#0F1115] border border-[#2A2E38] px-3 py-2 text-[13px] text-white"
                  />
                  <select
                    value={releaseKind}
                    onChange={(e) => setReleaseKind(e.target.value as 'single' | 'ep' | 'album')}
                    className="min-h-[44px] rounded-[12px] bg-[#0F1115] border border-[#2A2E38] px-3 py-2 text-[13px] text-white"
                  >
                    <option value="single">Single</option>
                    <option value="ep">EP (Extended Play)</option>
                    <option value="album">Full Studio Album</option>
                  </select>
                  <select
                    value={releaseGenre}
                    onChange={(e) => setReleaseGenre(e.target.value as MusicGenre)}
                    className="min-h-[44px] rounded-[12px] bg-[#0F1115] border border-[#2A2E38] px-3 py-2 text-[13px] text-white"
                  >
                    {MUSIC_GENRES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                  <label className="block space-y-1">
                    <span className="text-[#9AA3B2]">Studio Production: {formatRand(studioBudget)}</span>
                    <input
                      type="range"
                      min={0}
                      max={25000}
                      step={500}
                      value={studioBudget}
                      onChange={(e) => setStudioBudget(Number(e.target.value))}
                      className="w-full accent-[#A855F7]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[#9AA3B2]">Promo &amp; PR Budget: {formatRand(marketingBudget)}</span>
                    <input
                      type="range"
                      min={0}
                      max={25000}
                      step={500}
                      value={marketingBudget}
                      onChange={(e) => setMarketingBudget(Number(e.target.value))}
                      className="w-full accent-[#A855F7]"
                    />
                  </label>
                </div>
                <button
                  type="button"
                  disabled={!sim.alive || sim.age < 13 || sim.money < studioBudget + marketingBudget}
                  onClick={() => {
                    const res = releaseMusicAction(sim, {
                      title: releaseTitle,
                      kind: releaseKind,
                      genre: releaseGenre,
                      studioBudget,
                      marketingBudget,
                    });
                    notify(res.state, res.msg, res.ok);
                  }}
                  className="w-full min-h-[44px] rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-[14px] font-bold disabled:bg-[#2A2E38] disabled:text-[#9AA3B2]"
                >
                  Release {releaseKind.toUpperCase()} ({formatRand(studioBudget + marketingBudget)} Total)
                </button>
              </div>

              {/* Discography */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white/60">
                  Your Discography ({mus?.releases.length ?? 0})
                </h3>
                {(mus?.releases ?? []).length === 0 ? (
                  <p className="text-xs text-white/50">No releases yet. Drop your first track above!</p>
                ) : (
                  (mus?.releases ?? []).map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-xs flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-bold truncate">
                          {r.title} <span className="text-white/55">({r.kind.toUpperCase()} · {r.genre})</span>
                        </div>
                        <div className="text-[11px] text-white/60 tabular-nums">
                          Quality {r.qualityScore}/100 · Territory: ZA {r.territorySplit.saPct}% / Africa {r.territorySplit.africaPct}% / Global {r.territorySplit.globalPct}%
                        </div>
                      </div>
                      <div className="text-right shrink-0 tabular-nums">
                        <div className="font-bold text-cyan-300">{r.streams.toLocaleString('en-ZA')} streams</div>
                        <div className="text-[11px] text-emerald-300">{formatRand(r.lifetimeRoyaltiesZar)} earned</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* ==================== 2. ENTREPRENEURSHIP, INVESTORS & TENDERS ==================== */}
          {kind === 'business' && (
            <>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
                {(
                  [
                    ['companies', `My Companies (${ent?.companies.length ?? 0})`],
                    ['found', `Start Business (${VENTURES_50_CATALOG.length})`],
                    ['investors', `Investors (${SA_PRIVATE_INVESTORS.length})`],
                    ['tenders', `Gov Tenders (${TENDER_OPPORTUNITIES.length})`],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setBizTab(id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${
                      bizTab === id ? 'bg-white text-black' : 'border border-white/15 text-white/75'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {bizTab === 'companies' && (
                <div className="space-y-3">
                  {(ent?.companies ?? []).length === 0 ? (
                    <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-4 text-xs text-white/75 space-y-2">
                      <p>You do not own a registered venture yet. Choose from 50 real South African businesses across 5 legal structures.</p>
                      <button
                        type="button"
                        onClick={() => setBizTab('found')}
                        className="px-4 py-2 rounded-full bg-white text-black font-bold text-xs"
                      >
                        Browse 50 Business Ventures →
                      </button>
                    </div>
                  ) : (
                    (ent?.companies ?? []).map((co) => (
                      <div
                        key={co.uid}
                        onClick={() => setSelectedCompanyUid(co.uid)}
                        className={`rounded-2xl border p-3.5 space-y-3 cursor-pointer ${
                          activeCompany?.uid === co.uid
                            ? 'border-sky-400/60 bg-sky-500/10'
                            : 'border-white/15 bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-extrabold">
                              {co.emoji} {co.name}
                            </div>
                            <div className="text-[11px] text-white/65">
                              {co.sector} · Founder Equity {co.founderEquityPct}% · Staff {co.employeesCount} · Tenders Won {co.tendersWon}
                            </div>
                          </div>
                          <div className="text-right tabular-nums">
                            <div className="text-[10px] text-white/55">Corporate Treasury</div>
                            <div className="text-sm font-mono font-extrabold text-sky-300">
                              {formatRand(co.treasuryBalanceZar)}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[10.5px]">
                          {(
                            [
                              ['cipc', '1. CIPC', co.compliance.cipcRegistered],
                              ['sars', '2. SARS PIN', co.compliance.sarsPinActive],
                              ['csd', '3. CSD', co.compliance.csdRegistered],
                              ['bbbee', `4. B-BBEE ${co.compliance.bbbeeLevel ? `L${co.compliance.bbbeeLevel}` : ''}`, Boolean(co.compliance.bbbeeLevel)],
                              ['cidb', `5. CIDB G${co.compliance.cidbGrade}`, co.compliance.cidbGrade > 0],
                            ] as const
                          ).map(([act, lbl, done]) => (
                            <button
                              key={act}
                              type="button"
                              disabled={done}
                              onClick={(e) => {
                                e.stopPropagation();
                                const res = advanceCompanyComplianceAction(sim, { companyUid: co.uid, action: act });
                                notify(res.state, res.msg, res.ok);
                              }}
                              className={`rounded-lg px-2 py-1.5 font-bold border ${
                                done
                                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                                  : 'bg-black/40 border-white/20 text-white hover:bg-white/10'
                              }`}
                            >
                              {done ? `✓ ${lbl}` : lbl}
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <input
                            type="number"
                            min={1000}
                            step={1000}
                            value={treasuryAmt}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => setTreasuryAmt(Math.max(1000, Number(e.target.value) || 0))}
                            className="w-28 rounded-xl bg-black/50 border border-white/20 px-2.5 py-1.5 text-xs font-mono"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const res = companyTreasuryAction(sim, {
                                companyUid: co.uid,
                                amountZar: treasuryAmt,
                                mode: 'inject',
                              });
                              notify(res.state, res.msg, res.ok);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-200 text-xs font-bold"
                          >
                            Inject Personal → Treasury
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const res = companyTreasuryAction(sim, {
                                companyUid: co.uid,
                                amountZar: treasuryAmt,
                                mode: 'draw_dividend',
                              });
                              notify(res.state, res.msg, res.ok);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold"
                          >
                            Draw Owner Dividend
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {bizTab === 'found' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={customCompanyName}
                      onChange={(e) => setCustomCompanyName(e.target.value)}
                      placeholder="Optional custom company name..."
                      className="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white"
                    />
                    <select
                      value={selectedStructure}
                      onChange={(e) => setSelectedStructure(e.target.value as OwnershipStructure)}
                      className="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white"
                    >
                      {OWNERSHIP_STRUCTURES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({Math.round(s.taxRate * 100)}% tax · Fee {formatRand(s.setupFeeZar)})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={ventureSearch}
                      onChange={(e) => setVentureSearch(e.target.value)}
                      placeholder="Search 50 SA business models..."
                      className="w-full rounded-xl bg-white/[0.06] border border-white/15 pl-8 pr-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="divide-y divide-white/10">
                    {filteredVentures.map((v) => {
                      const stFee =
                        OWNERSHIP_STRUCTURES.find((s) => s.id === selectedStructure)?.setupFeeZar ?? 0;
                      const needed = v.startupCapitalZar + stFee;
                      const blocked = sim.age < 18 || sim.stats.smarts < v.minSmarts || sim.money < needed;
                      return (
                        <div key={v.id} className="py-2.5 flex items-center justify-between gap-2.5">
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">
                              {v.emoji} {v.name} <span className="text-white/50">· {v.sector}</span>
                            </div>
                            <div className="text-[11px] text-white/60 tabular-nums">
                              Capital {formatRand(needed)} · Est Rev {formatRand(v.monthlyRevenueBaseZar)}/mo · {v.weeklyFounderHours}h/wk · {v.minSmarts}% Smarts
                            </div>
                            {v.nonDoctorNote && (
                              <div className="text-[10px] text-amber-300">{v.nonDoctorNote}</div>
                            )}
                          </div>
                          <button
                            type="button"
                            disabled={blocked}
                            onClick={() => {
                              const res = foundCompanyAction(sim, {
                                ventureId: v.id,
                                customName: customCompanyName,
                                structure: selectedStructure,
                              });
                              if (res.ok && res.state.entrepreneurship?.companies[0]) {
                                setSelectedCompanyUid(res.state.entrepreneurship.companies[0].uid);
                                setBizTab('companies');
                              }
                              notify(res.state, res.msg, res.ok);
                            }}
                            className="px-3 py-1.5 rounded-full bg-white text-black text-xs font-bold shrink-0 disabled:opacity-35"
                          >
                            Found
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {bizTab === 'investors' && (
                <div className="space-y-3">
                  {!activeCompany ? (
                    <p className="text-xs text-white/65">Found a company first to pitch investors.</p>
                  ) : (
                    <>
                      <div className="rounded-xl border border-white/15 bg-black/35 p-3 text-xs grid grid-cols-2 gap-2">
                        <label className="space-y-1">
                          <span className="text-white/65">Ask Capital: {formatRand(askAmt)}</span>
                          <input
                            type="range"
                            min={50000}
                            max={1500000}
                            step={25000}
                            value={askAmt}
                            onChange={(e) => setAskAmt(Number(e.target.value))}
                            className="w-full"
                          />
                        </label>
                        <label className="space-y-1">
                          <span className="text-white/65">Equity Offered: {offerEquity}%</span>
                          <input
                            type="range"
                            min={5}
                            max={45}
                            step={1}
                            value={offerEquity}
                            onChange={(e) => setOfferEquity(Number(e.target.value))}
                            className="w-full"
                          />
                        </label>
                      </div>
                      {SA_PRIVATE_INVESTORS.map((inv) => {
                        const rem = ent?.investorsCapital[inv.id] ?? inv.initialLiquidCapitalZar;
                        return (
                          <div
                            key={inv.id}
                            className="rounded-xl border border-white/15 bg-white/[0.03] p-3 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold">{inv.name} · {inv.firmName}</div>
                              <div className="text-[11px] text-white/60 tabular-nums">
                                Focus: {inv.focusSectors.join(', ')} · Min {inv.minEquityAskPct}% equity
                              </div>
                              <div className="text-[11px] text-emerald-300 tabular-nums">
                                Remaining Liquid Capital: {formatRand(rem)} (Max ticket {formatRand(inv.maxSingleTicketZar)})
                              </div>
                            </div>
                            <button
                              type="button"
                              disabled={rem <= 0}
                              onClick={() => {
                                const res = pitchInvestorAction(sim, {
                                  companyUid: activeCompany.uid,
                                  investorId: inv.id,
                                  askAmountZar: askAmt,
                                  offerEquityPct: offerEquity,
                                });
                                notify(res.state, res.msg, res.ok);
                              }}
                              className="px-3 py-1.5 rounded-full bg-amber-400 text-black text-xs font-bold shrink-0 disabled:opacity-35"
                            >
                              Pitch {activeCompany.name.split(' ')[0]}
                            </button>
                          </div>
                        );
                      })}
                    </>
                  )}
                </div>
              )}

              {bizTab === 'tenders' && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-2.5 text-[11px] text-cyan-100">
                    14-Stage SA Public Procurement Lifecycle: {TENDER_14_STAGES.slice(0, 6).map((s) => s.label).join(' → ')} → Bid → Award → Delivery → Audit → Retention.
                  </div>
                  {(ent?.activeTenders ?? []).length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                        Active Tender Contracts
                      </h4>
                      {(ent?.activeTenders ?? []).map((b) => (
                        <div
                          key={b.uid}
                          className="rounded-xl border border-amber-400/40 bg-amber-500/10 p-3 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-extrabold truncate">{b.tenderTitle}</div>
                            <div className="text-[11px] text-white/75">
                              Stage {b.currentStageIndex + 1}/14: {TENDER_14_STAGES[b.currentStageIndex]?.label ?? 'Stage'} · Paid {formatRand(b.paidOutZar)} / {formatRand(b.bidPriceZar)}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const res = runTenderStageAction(sim, {
                                companyUid: b.companyUid,
                                bidUid: b.uid,
                              });
                              notify(res.state, res.msg, res.ok);
                            }}
                            className="px-3 py-1.5 rounded-full bg-[#FACC15] text-black font-black text-xs shrink-0"
                          >
                            Next Stage
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {!activeCompany ? (
                    <p className="text-xs text-white/65">Found &amp; register a company first (Stages 1–4 CIPC, SARS, CSD, B-BBEE).</p>
                  ) : (
                    TENDER_OPPORTUNITIES.map((t) => (
                      <div
                        key={t.id}
                        className="rounded-xl border border-white/15 bg-white/[0.03] p-3 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-bold truncate">{t.title}</div>
                          <div className="text-[11px] text-white/60 tabular-nums">
                            {t.department} · Contract {formatRand(t.contractValueZar)} · Mobilisation {formatRand(t.requiredWorkingCapitalZar)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const res = runTenderStageAction(sim, {
                              companyUid: activeCompany.uid,
                              tenderId: t.id,
                              bidDiscountPct: 0.05,
                            });
                            notify(res.state, res.msg, res.ok);
                          }}
                          className="px-3 py-1.5 rounded-full bg-white text-black font-bold text-xs shrink-0"
                        >
                          Submit Bid
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}

          {/* ==================== 3. INTERNATIONAL TRAVEL & HOME AFFAIRS ==================== */}
          {kind === 'travel' && (
            <>
              {travelTab === 'home_affairs' && (
                <div>
                  <div className="mz-card border-[#3B82F6]/45 text-[13px] text-[#BFDBFE] leading-[1.4]">
                    🛂 <strong>Department of Home Affairs (RSA)</strong> issues Smart IDs, Birth/Marriage Certificates, and 10-year SA Passports. Foreign entry visas are strictly handled by each destination country&apos;s Embassy/Consulate.
                  </div>
                  {(
                    [
                      ['smart_id', '🪪 Apply / Collect SA Smart ID Card', trv?.hasSmartId ? 'Issued ✓ (R140 re-issue)' : 'Free first issue at Age 16+'],
                      ['sa_passport', '📘 Apply for 32-Page SA Tourist Passport', trv?.hasSaPassport ? `Valid to Age ${trv.passportExpiryAge} ✓` : 'R600 · Requires Smart ID at 16+'],
                      ['birth_cert', '📄 Unabridged Birth Certificate', trv?.hasBirthCertificate ? 'On file ✓ (R75 copy)' : 'R75 DHA counter fee'],
                      ['marriage_cert', '💍 Unabridged Marriage Certificate', trv?.hasMarriageCertificate ? 'On file ✓ (R75 copy)' : 'R75 · Married players only'],
                    ] as [HomeAffairsServiceId, string, string][]
                  ).map(([svc, title, sub]) => (
                    <div key={svc} className="mz-row">
                      <div className="min-w-0 flex-1">
                        <div className="text-[15px] font-semibold text-white leading-[1.4] whitespace-normal break-words">
                          {title}
                        </div>
                        <div className="text-[13px] text-[#9AA3B2] mt-0.5 leading-[1.4] whitespace-normal break-words">
                          {sub}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const res = doHomeAffairsAction(sim, svc);
                          notify(res.state, res.msg, res.ok);
                        }}
                        className="shrink-0 min-w-[76px] h-[40px] px-4 rounded-full bg-[#3B82F6] hover:bg-[#2563EB] text-white text-[13px] font-bold"
                      >
                        Queue
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {travelTab === 'destinations' && (
                <div className="mz-list">
                  {filteredCountries.slice(0, countryLimit).map((c) => {
                    const visaHeld = trv?.approvedVisas[c.code];
                    const needsEmbassy =
                      (c.visaForSA === 'embassy_visa' || c.visaForSA === 'evisa') &&
                      (!visaHeld || visaHeld.validUntilAge < sim.age);
                    const tripCost =
                      c.flightReturnZar +
                      c.dailyCostZar * tripDays +
                      (c.visaForSA === 'visa_on_arrival' ? c.visaFeeZar : 0);
                    return (
                      <div key={c.code} className="mz-row list-item">
                        <div className="min-w-0 flex-1">
                          <div className="text-[15px] font-semibold text-white leading-[1.35] whitespace-normal break-words">
                            {c.flag} {c.name}
                          </div>
                          <div className="text-[13px] text-[#9AA3B2] mt-0.5 tabular-nums leading-[1.4] whitespace-normal break-words">
                            FX: 1 {c.currencyCode} = R{c.zarPerUnit} · Total {tripDays}d:{' '}
                            <span className="text-[#22C55E] font-semibold">{formatRand(tripCost)}</span>
                          </div>
                          <div className="text-[12px] text-[#9AA3B2] mt-0.5 leading-[1.35] whitespace-normal break-words">
                            {c.visaForSA === 'visa_free'
                              ? 'Visa-Free'
                              : c.visaForSA === 'visa_on_arrival'
                              ? `Visa on Arrival (${formatRand(c.visaFeeZar)})`
                              : needsEmbassy
                              ? `Embassy/eVisa (${formatRand(c.visaFeeZar)})`
                              : 'Visa Approved ✓'}
                          </div>
                        </div>
                        <div className="shrink-0 flex flex-col gap-1.5 items-end">
                          {needsEmbassy && (
                            <button
                              type="button"
                              onClick={() => {
                                const res = applyVisaAction(sim, c.code);
                                notify(res.state, res.msg, res.ok);
                              }}
                              className="min-w-[84px] h-[38px] px-3 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-black font-bold text-[12px]"
                            >
                              Apply Visa
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              const res = travelAbroadAction(sim, c.code, tripDays);
                              notify(res.state, res.msg, res.ok);
                            }}
                            className="min-w-[76px] h-[40px] px-4 rounded-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold text-[13px]"
                          >
                            Fly
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  {filteredCountries.length > countryLimit && (
                    <button
                      type="button"
                      onClick={() => setCountryLimit((prev) => prev + 50)}
                      className="list-item w-full min-h-[48px] rounded-[14px] bg-[#1A1D24] border border-[#2A2E38] hover:bg-[#21252F] text-[14px] font-bold text-[#3B82F6] flex items-center justify-center"
                    >
                      Load More ({filteredCountries.length - countryLimit} remaining)
                    </button>
                  )}
                </div>
              )}

              {travelTab === 'history' && (
                <div className="space-y-2 text-xs">
                  <div className="rounded-xl border border-white/15 bg-black/35 p-3">
                    Passport Stamps ({trv?.visitedCountryCodes.length ?? 1} / {WORLD_COUNTRIES.length}):{' '}
                    <span className="font-bold text-cyan-300">
                      {(trv?.visitedCountryCodes ?? ['ZA']).join(', ')}
                    </span>
                  </div>
                  {(trv?.tripsTaken ?? []).map((t) => (
                    <div key={t.id} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 flex justify-between">
                      <span>
                        ✈️ {t.cityVisited}, {t.countryName} (Age {t.age}, {t.days}d)
                      </span>
                      <span className="font-mono text-white/70">{formatRand(t.totalSpentZar)}</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* ==================== 4. 40 INTERACTIVE MINI-GAMES ==================== */}
          {kind === 'minigames' && (
            <>
              <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="tabular-nums">
                  <div className="font-bold text-amber-200">
                    🏆 Played: {mg?.gamesPlayed ?? 0} · Won: {mg?.gamesWon ?? 0} · Unique: {mg?.playedIds.length ?? 0}/40
                  </div>
                  <div className="text-[11px] text-white/75">
                    Virtual Odds (18+): {mg?.adultVirtualTokens ?? 500} Tokens · Period Wagered {mg?.adultDailyWageredTokens ?? 0}/{mg?.adultDailyLimitTokens ?? 200} · No Cash-Out
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const res = toggleGamblingSelfExclusionAction(sim);
                    notify(res.state, res.msg, true);
                  }}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold border ${
                    mg?.adultSelfExcluded
                      ? 'bg-red-500/25 border-red-400/50 text-red-100'
                      : 'bg-white/10 border-white/25 text-white'
                  }`}
                >
                  {mg?.adultSelfExcluded ? '🛡️ Self-Excluded (Lift)' : '🛡️ Enable Self-Exclusion'}
                </button>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 journal-scroll">
                {MINIGAME_CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setMgCat(c)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 ${
                      mgCat === c ? 'bg-white text-black' : 'border border-white/15 text-white/75'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {activeChallengeGameId && (() => {
                const ch = generateMiniGameChallenge(activeChallengeGameId);
                const def = MINI_GAMES_CATALOG.find((g) => g.id === activeChallengeGameId);
                return (
                  <div className="rounded-2xl border border-cyan-400/50 bg-cyan-950/35 p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-extrabold">
                        {def?.emoji} {def?.title}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveChallengeGameId(null)}
                        className="text-xs text-white/60 hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-white">{ch.prompt}</p>
                    <p className="text-[11px] text-white/65">{ch.contextNote}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {ch.options.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => {
                            const res = playMiniGameAction(sim, activeChallengeGameId, o.id);
                            notify(res.state, res.msg, res.won || res.ok);
                            setActiveChallengeGameId(null);
                          }}
                          className="rounded-xl border border-white/20 bg-black/40 hover:bg-white/15 px-3 py-2 text-xs font-bold text-left"
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredMiniGames.map((g) => {
                  const locked =
                    sim.age < g.minAge ||
                    sim.money < g.entryCostZar ||
                    Boolean(g.isAdultVirtualOdds && mg?.adultSelfExcluded);
                  return (
                    <div
                      key={g.id}
                      className="rounded-xl border border-white/15 bg-white/[0.03] p-3 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">
                          {g.emoji} {g.title}
                        </div>
                        <div className="text-[10.5px] text-white/60 truncate">{g.rewardDescription}</div>
                        <div className="text-[10px] text-cyan-300 tabular-nums">
                          Age {g.minAge}+ · {g.entryCostZar > 0 ? formatRand(g.entryCostZar) : 'Free'}
                          {mg?.highScores[g.id] ? ` · Best ${mg.highScores[g.id]}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => setActiveChallengeGameId(g.id)}
                        className="px-3 py-1.5 rounded-full bg-white text-black text-xs font-bold shrink-0 disabled:opacity-35"
                      >
                        Play
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* ==================== 5. FINANCIAL LEDGER ==================== */}
          {kind === 'ledger' && (
            <>
              <div className="grid grid-cols-3 gap-2 text-xs tabular-nums">
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-2.5">
                  <div className="text-[10px] text-emerald-200">Total Inflow</div>
                  <div className="font-mono font-extrabold text-emerald-300">
                    +{formatRand(ledgerSummary.totalInflow)}
                  </div>
                </div>
                <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-2.5">
                  <div className="text-[10px] text-red-200">Total Outflow</div>
                  <div className="font-mono font-extrabold text-red-300">
                    -{formatRand(ledgerSummary.totalOutflow)}
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.04] p-2.5">
                  <div className="text-[10px] text-white/65">Net Cashflow</div>
                  <div className="font-mono font-extrabold">
                    {ledgerSummary.netFlow >= 0 ? '+' : ''}
                    {formatRand(ledgerSummary.netFlow)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] border border-white/15 p-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowFakeBooks(false)}
                  className={`flex-1 py-2 rounded-lg font-bold ${!showFakeBooks ? 'bg-[#22C55E] text-black' : 'text-white/70'}`}
                >
                  📒 Show Real Books
                </button>
                <button
                  type="button"
                  onClick={() => setShowFakeBooks(true)}
                  className={`flex-1 py-2 rounded-lg font-bold ${showFakeBooks ? 'bg-amber-400 text-black' : 'text-white/70'}`}
                >
                  👀 Show Fake Books
                </button>
              </div>
              {showFakeBooks && (
                <div className="rounded-xl bg-amber-500/15 border border-amber-400/35 px-3 py-2 text-[11px] text-amber-200 font-semibold">
                  Showing cooked ledger numbers for tax/audit eyes (Heat: {sim.heat ?? 0}%). Real skimmed total: {formatRand(sim.fakeBooksSkimmedTotal ?? 0)}.
                </div>
              )}

              <select
                value={ledgerFilter}
                onChange={(e) => setLedgerFilter(e.target.value as 'ALL' | LedgerCategory)}
                className="w-full rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white"
              >
                {LEDGER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'ALL' ? 'All Ledger Categories' : c}
                  </option>
                ))}
              </select>

              <div className="divide-y divide-white/10">
                {filteredLedger.length === 0 ? (
                  <p className="py-6 text-center text-xs text-white/55">
                    No transactions recorded yet — earn salary, study, pay taxes, or trade to build your ledger.
                  </p>
                ) : (
                  filteredLedger.map((entry, idx) => {
                    const dispAmt = showFakeBooks && entry.amountZar < 0 && idx < 4 ? Math.round(entry.amountZar * 0.7) : entry.amountZar;
                    return (
                    <div key={entry.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold truncate">
                          {entry.description}{showFakeBooks && idx < 4 && entry.amountZar < 0 ? ' [Adjusted]' : ''}
                        </div>
                        <div className="text-[10.5px] text-white/55">
                          Age {entry.age}
                          {entry.months ? ` ${entry.months}m` : ''} · {entry.category}
                        </div>
                      </div>
                      <div className="text-right font-mono shrink-0 tabular-nums">
                        <div className={dispAmt >= 0 ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                          {dispAmt >= 0 ? '+' : ''}
                          {formatRand(dispAmt)}
                        </div>
                        <div className="text-[10px] text-white/50">Bal {formatRand(entry.balanceAfterZar)}</div>
                      </div>
                    </div>
                  );})
                )}
              </div>
            </>
          )}

          {/* ==================== 6. 5 ORGANISED CRIME SYNDICATES ==================== */}
          {kind === 'syndicates' && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-red-400/35 bg-red-950/35 p-3 text-xs text-red-100">
                🕶️ Abstract organised crime simulation. High payouts carry Hawks heat, criminal records, SAPS arrests, and Kgosi Mampuru prison terms.
              </div>
              {syn?.joinedSyndicateId && (
                <div className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-3 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-extrabold">
                      Active Syndicate: {CRIME_SYNDICATES_5.find((s) => s.id === syn.joinedSyndicateId)?.name} (Rank {syn.syndicateRank})
                    </div>
                    <div className="text-[11px] text-white/75 tabular-nums">
                      Ops Completed: {syn.operationsCompleted} · Hawks Heat: {syn.hawksHeatPct}% · Total Cut: {formatRand(syn.launderedTotalZar)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const res = runSyndicateMissionAction(sim);
                      notify(res.state, res.msg, res.ok);
                    }}
                    className="px-3.5 py-2 rounded-full bg-red-500 hover:bg-red-400 text-white font-bold text-xs shrink-0"
                  >
                    Run Operation
                  </button>
                </div>
              )}

              {CRIME_SYNDICATES_5.map((s) => {
                const isMember = syn?.joinedSyndicateId === s.id;
                return (
                  <div
                    key={s.id}
                    className="rounded-xl border border-white/15 bg-white/[0.03] p-3 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-extrabold">
                        {s.name} <span className="text-white/50">({s.region})</span>
                      </div>
                      <div className="text-[11px] text-white/60 tabular-nums">
                        {s.specialty} · Base Cut {formatRand(s.basePayoutZar)} · Risk {s.captureRiskPct}% · {s.minSmarts}% Smarts
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={isMember || sim.age < 18 || sim.stats.smarts < s.minSmarts}
                      onClick={() => {
                        const res = joinSyndicateAction(sim, s.id);
                        notify(res.state, res.msg, res.ok);
                      }}
                      className="px-3 py-1.5 rounded-full bg-white text-black font-bold text-xs shrink-0 disabled:opacity-35"
                    >
                      {isMember ? 'Joined' : 'Join'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
