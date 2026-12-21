import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Building,
  DollarSign,
  Dumbbell,
  Flame,
  Play,
  Shield,
  TrendingUp,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { formatRand, SimState } from '../game/mylife';
import {
  ensureSoccerCareerState,
  SOCCER_RANK_NAMES,
  SoccerFormation,
  SoccerPosition,
  SoccerTacticStyle,
  TransferOffer,
} from '../game/soccerCareerEngine';

interface SoccerCareerModalProps {
  sim: SimState;
  onSelectPosition: (pos: SoccerPosition) => void;
  onTrainTask: (task: 'fitness' | 'shooting' | 'passing' | 'gym' | 'rest') => void;
  onStartMatch: () => void;
  onResolveMatchStep: (choiceId: string) => void;
  onRehabPhysio: (choice: 'physio_800' | 'rush_back') => void;
  onHandleTransferOffer: (offer: TransferOffer, action: 'accept' | 'negotiate' | 'stay') => void;
  onStartNextSeason: () => void;
  onRetireOrBecomeManager: (mode: 'player_manager' | 'full_manager', clubName: string, badge: string) => void;
  onManagerUpdateTactics: (formation: SoccerFormation, tactics: SoccerTacticStyle) => void;
  onManagerSetTicketPrice: (price: number) => void;
  onManagerPlayClubMatch: (teamTalk: 'motivate' | 'warn' | 'calm', matchOrder: 'attack' | 'park_bus' | 'sub_striker') => void;
  onManagerSignPlayer: (playerId: string) => void;
  onManagerSellPlayer: (playerId: string) => void;
  onManagerUpgradeFacility: (kind: 'stadium' | 'youth') => void;
  onManagerScoutYouth: () => void;
  onClose: () => void;
}

export const SoccerCareerModal: React.FC<SoccerCareerModalProps> = ({
  sim,
  onSelectPosition,
  onTrainTask,
  onStartMatch,
  onResolveMatchStep,
  onRehabPhysio,
  onHandleTransferOffer,
  onStartNextSeason,
  onRetireOrBecomeManager,
  onManagerUpdateTactics,
  onManagerSetTicketPrice,
  onManagerPlayClubMatch,
  onManagerSignPlayer,
  onManagerSellPlayer,
  onManagerUpgradeFacility,
  onManagerScoutYouth,
  onClose,
}) => {
  const sc = ensureSoccerCareerState(sim.soccerCareer);
  const mc = sc.managerClub;
  const [tab, setTab] = useState<'season' | 'train' | 'table' | 'manager'>(mc?.active ? 'manager' : 'season');
  const [clubNameInput, setClubNameInput] = useState(`${sim.name.split(' ')[0]} United FC`);
  const [badgeInput, setBadgeInput] = useState('🦁');
  const [teamTalk, setTeamTalk] = useState<'motivate' | 'warn' | 'calm'>('motivate');
  const [matchOrder, setMatchOrder] = useState<'attack' | 'park_bus' | 'sub_striker'>('sub_striker');

  const sortedTable = [...sc.leagueTable].sort((a, b) => b.points - a.points || b.gd - a.gd);
  const canLaunchManager = !mc?.active && (sc.rank >= 5 || sc.retired || sim.money >= 500000);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Soccer Career & Football Manager"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-[90dvh] max-h-[840px] rounded-[24px] bg-[#0B1510] border border-emerald-500/40 text-white flex flex-col overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.92)]"
      >
        {/* Header */}
        <div className="px-4 py-3.5 bg-gradient-to-r from-emerald-950/90 via-[#0E1E16] to-amber-950/40 border-b border-emerald-500/30 flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-300">
              Rank {sc.rank}/8 · {SOCCER_RANK_NAMES[sc.rank] ?? sc.leagueName}
            </div>
            <h2 className="text-base sm:text-lg font-black text-white truncate flex items-center gap-2">
              <span>⚽</span>
              <span>{mc?.active ? `${mc.badgeEmoji} ${mc.clubName}` : sc.clubName}</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Soccer Career"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Key Career Stats Bar */}
        <div className="px-4 py-2.5 bg-black/45 border-b border-white/10 grid grid-cols-4 gap-2 text-center shrink-0">
          <div>
            <div className="text-[10px] text-white/55 uppercase">Contract</div>
            <div className="text-xs sm:text-sm font-mono font-black text-emerald-300 tabular-nums">
              {formatRand(sc.contractSalary)}/mo
            </div>
          </div>
          <div>
            <div className="text-[10px] text-white/55 uppercase">Season</div>
            <div className="text-xs sm:text-sm font-mono font-black text-white tabular-nums">
              {sc.matchesPlayed}/{sc.matchesTotalInSeason} · {sc.seasonGoals}G {sc.seasonAssists}A
            </div>
          </div>
          <div>
            <div className="text-[10px] text-white/55 uppercase">Rating</div>
            <div className="text-xs sm:text-sm font-mono font-black text-amber-300 tabular-nums">
              {sc.avgMatchRating}/10
            </div>
          </div>
          <div>
            <div className="text-[10px] text-white/55 uppercase">Coach Trust</div>
            <div className="text-xs sm:text-sm font-mono font-black text-cyan-300 tabular-nums">
              {sc.managerTrust}%
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-4 py-2 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto shrink-0">
          {(
            [
              ['season', '⚽ Matchday & Contract'],
              ['train', '🏃 Training & Stats'],
              ['table', '🏆 League Table'],
              ['manager', mc?.active ? '👔 Club Manager Hub' : '🏟️ Own / Manage Club'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap transition ${
                tab === id ? 'bg-emerald-400 text-slate-950' : 'bg-white/10 text-white/75 hover:bg-white/15'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 journal-scroll">
          {tab === 'season' && (
            <div className="space-y-4">
              {/* Injury Alert */}
              {sc.injuryMonths > 0 && (
                <div className="rounded-2xl bg-rose-950/70 border border-rose-400/60 p-3.5 space-y-2">
                  <div className="text-xs font-black text-rose-200">
                    🩹 Injured ({sc.injuryMonths} months out) — Cannot play matches until cleared!
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onRehabPhysio('physio_800')}
                      className="flex-1 rounded-xl bg-emerald-500/25 hover:bg-emerald-500/35 border border-emerald-400/50 py-2 text-xs font-black text-emerald-100"
                    >
                      🩺 Physio Rehab (R800)
                    </button>
                    <button
                      type="button"
                      onClick={() => onRehabPhysio('rush_back')}
                      className="flex-1 rounded-xl bg-rose-500/25 hover:bg-rose-500/35 border border-rose-400/50 py-2 text-xs font-bold text-rose-100"
                    >
                      ⚡ Rush Back Early (Risk!)
                    </button>
                  </div>
                </div>
              )}

              {/* Interactive 3-Moment Match Day */}
              {sc.pendingMatch ? (
                <div className="rounded-2xl bg-emerald-950/60 border-2 border-emerald-400/70 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-black text-emerald-300">
                    <span>🏟️ LIVE MATCH · STEP {sc.pendingMatch.step}/3 vs {sc.pendingMatch.opponent}</span>
                    <span className="font-mono text-white text-sm">
                      {sc.pendingMatch.userGoals} - {sc.pendingMatch.oppGoals} (★ {sc.pendingMatch.matchRating})
                    </span>
                  </div>
                  <p className="text-sm text-white font-semibold leading-relaxed">{sc.pendingMatch.prompt}</p>
                  <div className="space-y-2">
                    {sc.pendingMatch.choices.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onResolveMatchStep(c.id)}
                        className="w-full text-left rounded-xl bg-black/45 hover:bg-emerald-500/25 border border-white/15 px-3.5 py-2.5 text-xs font-black text-white transition"
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : sc.pendingTransferOffers.length > 0 ? (
                <div className="rounded-2xl bg-amber-950/50 border-2 border-amber-400/60 p-4 space-y-3">
                  <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                    📞 Agent {sc.agentName}: End-of-Season Transfer Offers!
                  </div>
                  {sc.pendingTransferOffers.map((off) => (
                    <div
                      key={off.clubName}
                      className="rounded-xl bg-black/50 border border-white/15 p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-black text-white">{off.clubName}</div>
                          <div className="text-[11px] text-amber-200">{SOCCER_RANK_NAMES[off.leagueRank]}</div>
                        </div>
                        <div className="text-right font-mono text-xs">
                          <div className="font-black text-emerald-300">{formatRand(off.monthlySalary)}/mo</div>
                          <div className="text-white/65">+{formatRand(off.signingBonus)} signing</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onHandleTransferOffer(off, 'accept')}
                          className="flex-1 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 py-1.5 text-xs font-black"
                        >
                          ✅ Accept Move
                        </button>
                        <button
                          type="button"
                          onClick={() => onHandleTransferOffer(off, 'negotiate')}
                          className="flex-1 rounded-lg bg-amber-500/25 hover:bg-amber-500/35 border border-amber-400/50 py-1.5 text-xs font-black text-amber-100"
                        >
                          💬 Ask +15% Wage
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => onHandleTransferOffer(sc.pendingTransferOffers[0], 'stay')}
                    className="w-full rounded-xl bg-white/10 hover:bg-white/20 py-2 text-xs font-bold"
                  >
                    Stay Loyal at {sc.clubName} &amp; Start Season {sc.seasonYear + 1}
                  </button>
                </div>
              ) : sc.matchesPlayed >= sc.matchesTotalInSeason ? (
                <button
                  type="button"
                  onClick={onStartNextSeason}
                  className="w-full rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3.5 text-sm"
                >
                  🏆 Start Season {sc.seasonYear + 1}
                </button>
              ) : (
                <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold uppercase text-white/60">Next Fixture</div>
                      <div className="text-sm font-black text-white">
                        {sc.clubName} vs {sc.nextOpponent}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-emerald-300 font-bold">
                      Season {sc.seasonYear} · Match {sc.matchesPlayed + 1}/{sc.matchesTotalInSeason}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={sc.injuryMonths > 0 || sc.retired}
                    onClick={onStartMatch}
                    className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 disabled:opacity-40 text-slate-950 font-black py-3 text-sm flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Play 3-Moment Matchday</span>
                  </button>
                </div>
              )}

              {/* Contract, Position, Sponsors & Teammate Note */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-black text-white/85 flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-emerald-400" />
                    <span>Position &amp; Contract</span>
                  </span>
                  <select
                    value={sc.position}
                    onChange={(e) => onSelectPosition(e.target.value as SoccerPosition)}
                    className="rounded-lg bg-black/50 border border-white/20 px-2.5 py-1 text-xs font-bold text-white"
                  >
                    {(['Striker', 'Winger', 'Midfielder', 'Defender', 'Goalkeeper'] as const).map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-white/80">
                  <div>Agent: <span className="font-bold text-white">{sc.agentName}</span></div>
                  <div>Contract Left: <span className="font-bold text-white">{sc.contractYearsLeft} yr(s)</span></div>
                  <div>Release Clause: <span className="font-mono font-bold text-amber-300">{formatRand(sc.releaseClause)}</span></div>
                  <div>Followers: <span className="font-mono font-bold text-cyan-300">{sc.followers.toLocaleString()}</span></div>
                </div>
                {sc.sponsorName && (
                  <div className="text-[11px] text-emerald-300 font-bold">
                    💼 Sponsor: {sc.sponsorName} (+{formatRand(sc.sponsorMonthly)}/mo)
                  </div>
                )}
                {sc.lastTeammateNote && (
                  <div className="rounded-xl bg-black/40 p-2 text-[11px] text-white/80">
                    🤝 Dressing Room ({sc.teammateBond}% Bond): {sc.lastTeammateNote}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'train' && (
            <div className="space-y-4">
              {/* 7 Football Attributes */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-3.5 space-y-2.5">
                <div className="text-xs font-black text-white/80 flex items-center justify-between">
                  <span>Player Attributes</span>
                  <span className="text-amber-300">Career Goals: {sc.careerGoals}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(
                    [
                      ['Pace', sc.attrs.pace],
                      ['Shooting', sc.attrs.shooting],
                      ['Passing', sc.attrs.passing],
                      ['Dribbling', sc.attrs.dribbling],
                      ['Defending', sc.attrs.defending],
                      ['Fitness', sc.attrs.fitness],
                      ['Sport Skill', sc.attrs.skill],
                    ] as const
                  ).map(([label, val]) => (
                    <div key={label} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-white/75">{label}</span>
                        <span className="font-mono font-black text-emerald-300">{val}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-black/50 overflow-hidden">
                        <div className="h-full bg-emerald-400" style={{ width: `${val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daily Training Tasks */}
              <div className="space-y-2">
                <div className="text-xs font-black uppercase tracking-wider text-white/70 flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Daily Training Session (Watch Fitness!)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(
                    [
                      ['fitness', '🏃 Sprint & Fitness', '+4 Fitness, +2 Pace (+Injury risk if low)'],
                      ['shooting', '⚽ Top-Bins Shooting', '+3 Shooting, +2 Skill (-4 Fitness)'],
                      ['passing', '🎯 Rondos & Passing Vision', '+3 Passing, +2 Dribbling (-3 Fitness)'],
                      ['gym', '💪 Core & Gym Strength', '+3 Defending, +2 Skill (-4 Fitness)'],
                      ['rest', '🧊 Ice Bath & Recovery', '+16 Fitness, +3 Health'],
                    ] as const
                  ).map(([id, title, sub]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onTrainTask(id)}
                      className="text-left rounded-xl bg-white/[0.05] hover:bg-emerald-500/20 border border-white/15 p-3 transition"
                    >
                      <div className="text-xs font-black text-white">{title}</div>
                      <div className="text-[10.5px] text-white/70 mt-0.5">{sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'table' && (
            <div className="rounded-2xl bg-white/[0.04] border border-white/15 overflow-hidden">
              <div className="px-3.5 py-2.5 bg-black/40 border-b border-white/10 text-xs font-black flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>{sc.leagueName} Standings</span>
              </div>
              <table className="w-full text-xs">
                <thead className="text-[10px] uppercase text-white/55 bg-black/30">
                  <tr>
                    <th className="py-2 px-3 text-left"># Club</th>
                    <th className="py-2 px-2 text-center">P</th>
                    <th className="py-2 px-2 text-center">W</th>
                    <th className="py-2 px-2 text-center">D</th>
                    <th className="py-2 px-2 text-center">L</th>
                    <th className="py-2 px-2 text-center">GD</th>
                    <th className="py-2 px-3 text-right">Pts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {sortedTable.map((row, idx) => (
                    <tr
                      key={row.name}
                      className={row.isUserClub ? 'bg-emerald-500/20 font-black text-emerald-200' : 'text-white/85'}
                    >
                      <td className="py-2 px-3 truncate max-w-[160px]">
                        {idx + 1}. {row.name}
                      </td>
                      <td className="py-2 px-2 text-center font-mono">{row.played}</td>
                      <td className="py-2 px-2 text-center font-mono">{row.won}</td>
                      <td className="py-2 px-2 text-center font-mono">{row.drawn}</td>
                      <td className="py-2 px-2 text-center font-mono">{row.lost}</td>
                      <td className="py-2 px-2 text-center font-mono">{row.gd >= 0 ? `+${row.gd}` : row.gd}</td>
                      <td className="py-2 px-3 text-right font-mono font-black">{row.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'manager' && (
            <div className="space-y-4">
              {!mc?.active ? (
                <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-4 space-y-3">
                  <div className="text-sm font-black text-amber-300 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span>Launch Football Manager / Club Owner Mode</span>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Unlocks at Rank 5+ (PSL) with R500,000 capital OR after retirement. Create your own SA club, manage a 22-man squad, sign youth wonderkids, set formations, ticket prices &amp; stadium upgrades!
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={clubNameInput}
                      onChange={(e) => setClubNameInput(e.target.value)}
                      className="col-span-2 rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs font-bold text-white"
                      placeholder="Club Name"
                    />
                    <select
                      value={badgeInput}
                      onChange={(e) => setBadgeInput(e.target.value)}
                      className="rounded-xl bg-black/50 border border-white/20 px-2.5 py-2 text-xs font-bold text-white"
                    >
                      {['🦁', '🦅', '⚡', '👑', '🔥', '🛡️'].map((em) => (
                        <option key={em} value={em}>
                          {em} Badge
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={!canLaunchManager}
                      onClick={() => onRetireOrBecomeManager('player_manager', clubNameInput, badgeInput)}
                      className="rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-35 text-slate-950 font-black py-2.5 text-xs"
                    >
                      ⚽ Become Player-Manager
                    </button>
                    <button
                      type="button"
                      disabled={!canLaunchManager}
                      onClick={() => onRetireOrBecomeManager('full_manager', clubNameInput, badgeInput)}
                      className="rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-35 text-slate-950 font-black py-2.5 text-xs"
                    >
                      👔 Buy Club &amp; Manage Full-Time
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Board & Finances */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div className="rounded-xl bg-black/45 border border-white/10 p-2.5">
                      <div className="text-[10px] text-white/55">Club Cash</div>
                      <div className="text-xs font-mono font-black text-emerald-300">{formatRand(mc.clubCash)}</div>
                    </div>
                    <div className="rounded-xl bg-black/45 border border-white/10 p-2.5">
                      <div className="text-[10px] text-white/55">Board Trust</div>
                      <div className="text-xs font-mono font-black text-amber-300">{mc.boardConfidence}%</div>
                    </div>
                    <div className="rounded-xl bg-black/45 border border-white/10 p-2.5">
                      <div className="text-[10px] text-white/55">Stadium Lvl</div>
                      <div className="text-xs font-mono font-black text-cyan-300">{mc.stadiumLevel}/4</div>
                    </div>
                    <div className="rounded-xl bg-black/45 border border-white/10 p-2.5">
                      <div className="text-[10px] text-white/55">Academy Lvl</div>
                      <div className="text-xs font-mono font-black text-purple-300">{mc.youthAcademyLevel}/4</div>
                    </div>
                  </div>

                  {/* Formation, Tactics, Team Talk & Play Match */}
                  <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-3.5 space-y-3">
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-emerald-400" />
                      <span>Tactics, Team Talk &amp; Matchday Orders</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={mc.formation}
                        onChange={(e) => onManagerUpdateTactics(e.target.value as SoccerFormation, mc.tactics)}
                        className="rounded-lg bg-black/50 border border-white/20 px-2.5 py-2 text-xs font-bold text-white"
                      >
                        {(['4-4-2', '4-3-3', '3-5-2', '4-2-3-1'] as const).map((f) => (
                          <option key={f} value={f}>Formation: {f}</option>
                        ))}
                      </select>
                      <select
                        value={mc.tactics}
                        onChange={(e) => onManagerUpdateTactics(mc.formation, e.target.value as SoccerTacticStyle)}
                        className="rounded-lg bg-black/50 border border-white/20 px-2.5 py-2 text-xs font-bold text-white"
                      >
                        {(['Attacking', 'Balanced', 'Defensive', 'Counter-Attack', 'Possession'] as const).map((t) => (
                          <option key={t} value={t}>Style: {t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={teamTalk}
                        onChange={(e) => setTeamTalk(e.target.value as typeof teamTalk)}
                        className="rounded-lg bg-black/50 border border-white/20 px-2.5 py-2 text-xs font-bold text-white"
                      >
                        <option value="motivate">Talk: 🔥 Motivate Squad</option>
                        <option value="warn">Talk: ⚠️ Warn Complacency</option>
                        <option value="calm">Talk: 🧘 Calm Nerves</option>
                      </select>
                      <select
                        value={matchOrder}
                        onChange={(e) => setMatchOrder(e.target.value as typeof matchOrder)}
                        className="rounded-lg bg-black/50 border border-white/20 px-2.5 py-2 text-xs font-bold text-white"
                      >
                        <option value="sub_striker">Order: ⚡ Bring on Striker</option>
                        <option value="attack">Order: 🔥 Attack All Out</option>
                        <option value="park_bus">Order: 🛡️ Park the Bus</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => onManagerPlayClubMatch(teamTalk, matchOrder)}
                      className="w-full rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black py-2.5 text-xs"
                    >
                      🏟️ Manage Club Fixture vs {sc.nextOpponent}
                    </button>
                  </div>

                  {/* Ticket Pricing & Upgrades */}
                  <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-3.5 space-y-2.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="flex items-center gap-1.5"><DollarSign className="w-4 h-4 text-amber-400" /> Ticket Price: R{mc.ticketPrice}</span>
                      <span className="text-white/70">Target: {mc.boardTarget}</span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={250}
                      step={10}
                      value={mc.ticketPrice}
                      onChange={(e) => onManagerSetTicketPrice(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => onManagerUpgradeFacility('stadium')}
                        className="rounded-lg bg-white/10 hover:bg-white/20 py-2 px-2 text-[11px] font-bold flex items-center justify-center gap-1"
                      >
                        <Building className="w-3.5 h-3.5" /> Stadium +1
                      </button>
                      <button
                        type="button"
                        onClick={() => onManagerUpgradeFacility('youth')}
                        className="rounded-lg bg-white/10 hover:bg-white/20 py-2 px-2 text-[11px] font-bold flex items-center justify-center gap-1"
                      >
                        <TrendingUp className="w-3.5 h-3.5" /> Academy +1
                      </button>
                      <button
                        type="button"
                        onClick={onManagerScoutYouth}
                        className="rounded-lg bg-purple-500/25 hover:bg-purple-500/35 border border-purple-400/40 py-2 px-2 text-[11px] font-black text-purple-100 flex items-center justify-center gap-1"
                      >
                        <Flame className="w-3.5 h-3.5" /> Scout Wonderkid
                      </button>
                    </div>
                  </div>

                  {/* Transfer Market & Squad */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-3 space-y-2">
                      <div className="text-xs font-black text-emerald-300 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" /> Squad ({mc.squad.length} Players)
                      </div>
                      <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                        {mc.squad.map((p) => (
                          <div key={p.id} className="flex items-center justify-between text-[11px] bg-black/40 rounded-lg px-2 py-1.5">
                            <div className="truncate">
                              <span className="font-bold">{p.name}</span>{' '}
                              <span className="text-white/60">({p.position.slice(0, 3)} · {p.rating})</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onManagerSellPlayer(p.id)}
                              className="text-[10px] font-bold text-amber-300 hover:underline shrink-0 ml-1"
                            >
                              Sell {formatRand(p.value)}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-3 space-y-2">
                      <div className="text-xs font-black text-amber-300">Transfer &amp; Youth Targets</div>
                      <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                        {mc.transferMarket.map((p) => (
                          <div key={p.id} className="flex items-center justify-between text-[11px] bg-black/40 rounded-lg px-2 py-1.5">
                            <div className="truncate">
                              <span className="font-bold">{p.name}</span>{' '}
                              <span className="text-emerald-300">{p.isWonderkid ? '🌟' : ''}{p.rating}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onManagerSignPlayer(p.id)}
                              className="text-[10px] font-black text-emerald-300 hover:underline shrink-0 ml-1"
                            >
                              Sign {formatRand(p.value)}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
