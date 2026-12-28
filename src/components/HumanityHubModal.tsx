import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Heart,
  History,
  MessageSquare,
  Network,
  Users,
  X,
} from 'lucide-react';
import {
  attendNpcFuneral,
  borrowMoneyFromNpc,
  ensureHumanityState,
  getDirectionalRelationship,
  lendMoneyToNpc,
  repayNpcLoan,
  resolveNpcInitiatedEvent,
  resolveWorldNewsAction,
  visitNpcGrave,
} from '../core/HumanityEngine';
import type { HumanityNpc, FamilyEdgeKind } from '../core/HumanityTypes';
import { formatRand, type SimState } from '../game/mylife';

type HubTab = 'UPDATES' | 'INBOX' | 'FAMILY' | 'PEOPLE';
type ProfileTab = 'OVERVIEW' | 'RELATIONSHIP' | 'INTERACTIONS' | 'MEMORIES' | 'FAMILY' | 'HISTORY';

interface HumanityHubModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState, notice?: string) => void;
  onClose: () => void;
  initialTab?: HubTab;
}

const EDGE_LABELS: Record<FamilyEdgeKind, string> = {
  biological_parent: 'Biological Parent',
  adoptive_parent: 'Adoptive Parent',
  step_parent: 'Step-Parent',
  guardian: 'Guardian',
  sibling: 'Sibling',
  half_sibling: 'Half-Sibling',
  step_sibling: 'Step-Sibling',
  grandparent: 'Grandparent',
  great_grandparent: 'Great-Grandparent',
  uncle_aunt: 'Aunt / Uncle',
  cousin: 'Cousin',
  niece_nephew: 'Niece / Nephew',
  spouse: 'Spouse',
  former_spouse: 'Former Spouse',
  biological_child: 'Biological Child',
  adoptive_child: 'Adoptive Child',
  grandchild: 'Grandchild',
  in_law: 'In-Law',
};

function StatBar({ label, value, color = 'bg-emerald-400' }: { label: string; value: number; color?: string }) {
  const safe = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="space-y-0.5">
      <div className="flex justify-between text-[10px] font-bold">
        <span className="text-white/70">{label}</span>
        <span>{safe}</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${safe}%` }} />
      </div>
    </div>
  );
}

export const HumanityHubModal: React.FC<HumanityHubModalProps> = ({
  sim,
  onUpdateSim,
  onClose,
  initialTab = 'INBOX',
}) => {
  const [tab, setTab] = useState<HubTab>(initialTab);
  const [selectedNpcId, setSelectedNpcId] = useState<string | null>(null);
  const [profileTab, setProfileTab] = useState<ProfileTab>('OVERVIEW');
  const [loanAmount, setLoanAmount] = useState('500');
  const [funeralContribution, setFuneralContribution] = useState('1000');
  const [notice, setNotice] = useState<{ text: string; tone: 'ok' | 'err' } | null>(null);

  const humanity = useMemo(() => {
    const cloned = structuredClone(sim);
    return ensureHumanityState(cloned);
  }, [sim]);

  const npcsList = useMemo(
    () =>
      Object.values(humanity.npcs).sort((a, b) => {
        if (a.alive !== b.alive) return a.alive ? -1 : 1;
        if (a.tier !== b.tier) return a.tier - b.tier;
        return a.fullName.localeCompare(b.fullName);
      }),
    [humanity]
  );

  const selectedNpc: HumanityNpc | null = selectedNpcId ? humanity.npcs[selectedNpcId] ?? null : null;

  const flash = (text: string, tone: 'ok' | 'err' = 'ok') => setNotice({ text, tone });

  const mutate = (fn: (draft: SimState) => { ok: boolean; msg: string }) => {
    const draft = structuredClone(sim);
    const res = fn(draft);
    if (res.ok) {
      flash(res.msg, 'ok');
      onUpdateSim(draft, res.msg);
    } else {
      flash(res.msg, 'err');
    }
  };

  const renderProfile = (npc: HumanityNpc) => {
    const rel = getDirectionalRelationship(humanity, npc.id, 'player');
    const ageY = Math.floor(npc.ageMonths / 12);
    const npcLoans = humanity.loans.filter((l) => l.status === 'active' && (l.lenderId === npc.id || l.borrowerId === npc.id));
    const npcEdges = humanity.familyEdges.filter((e) => e.fromId === npc.id || e.toId === npc.id);

    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setSelectedNpcId(null)}
          className="text-[11px] font-bold text-[#FACC15] flex items-center gap-1 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to People
        </button>

        <div className="rounded-[18px] bg-white/[0.06] border border-white/15 p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-sm font-black">
                {npc.fullName}{' '}
                {!npc.alive && <span className="text-rose-300 text-xs font-bold">(Deceased)</span>}
              </div>
              <div className="text-[11px] text-white/65">
                {npc.relationToPlayer} · Age {npc.alive ? ageY : npc.deathAgeYears ?? ageY} · {npc.currentResidence}
              </div>
              <div className="text-[10.5px] text-white/55 mt-0.5">
                {npc.occupation} · Mood: <span className="text-emerald-300 font-bold">{npc.moodLabel}</span> · Tier {npc.tier}
              </div>
            </div>
            {rel && (
              <span className="shrink-0 rounded-full bg-white/10 border border-white/15 px-2 py-0.5 text-[9.5px] font-extrabold uppercase">
                {rel.friendshipStage.replace('_', ' ')}
              </span>
            )}
          </div>
        </div>

        {/* Profile Sub-tabs */}
        <div className="flex gap-1 overflow-x-auto pb-1">
          {(['OVERVIEW', 'RELATIONSHIP', 'INTERACTIONS', 'MEMORIES', 'FAMILY', 'HISTORY'] as ProfileTab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setProfileTab(t)}
              className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[10px] font-extrabold border ${
                profileTab === t
                  ? 'bg-[#FACC15] border-[#FACC15] text-[#1A1303]'
                  : 'bg-white/[0.05] border-white/10 text-white/70 hover:bg-white/10'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {profileTab === 'OVERVIEW' && (
          <div className="space-y-2 text-[11.5px]">
            <div className="rounded-[16px] bg-white/[0.04] border border-white/10 p-3 space-y-1.5">
              <div><span className="text-white/50">Languages:</span> {npc.languages.join(', ')}</div>
              <div><span className="text-white/50">Education:</span> {npc.educationLevel.toUpperCase()}</div>
              <div><span className="text-white/50">Employment:</span> {npc.employmentStatus} ({npc.occupation})</div>
              <div><span className="text-white/50">Romance:</span> {npc.romanticStatus}</div>
              <div><span className="text-white/50">Background:</span> {npc.familyBackground}</div>
              <div><span className="text-white/50">Ambition:</span> {npc.ambitions[0] ?? 'Living peacefully'}</div>
              <div><span className="text-white/50">Hobbies:</span> {npc.hobbies.join(', ') || 'Relaxing'}</div>
            </div>

            <div className="rounded-[16px] bg-white/[0.04] border border-white/10 p-3 space-y-1.5">
              <div className="text-[11px] font-extrabold text-[#FACC15]">Finances &amp; Assets</div>
              {npc.revealedFinances ? (
                <>
                  <div><span className="text-white/50">Monthly Income:</span> {formatRand(Math.round(npc.monthlyIncomeCents / 100))}</div>
                  <div><span className="text-white/50">Savings:</span> {formatRand(Math.round(npc.savingsCents / 100))}</div>
                  <div><span className="text-white/50">Properties:</span> {npc.ownedProperties.join(', ') || 'None'}</div>
                  <div><span className="text-white/50">Vehicles:</span> {npc.ownedVehicles.join(', ') || 'None'}</div>
                  <div><span className="text-white/50">Businesses:</span> {npc.ownedBusinesses.join(', ') || 'None'}</div>
                </>
              ) : (
                <div className="text-white/50 italic">Private — build closer trust or become partners to reveal exact finances.</div>
              )}
            </div>

            <div className="rounded-[16px] bg-white/[0.04] border border-white/10 p-3 space-y-1.5">
              <div className="text-[11px] font-extrabold text-sky-300">Personality Traits</div>
              {npc.revealedPersonality ? (
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                  <StatBar label="Loyalty" value={npc.personality.loyalty} color="bg-emerald-400" />
                  <StatBar label="Honesty" value={npc.personality.honesty} color="bg-sky-400" />
                  <StatBar label="Ambition" value={npc.personality.ambition} color="bg-amber-400" />
                  <StatBar label="Empathy" value={npc.personality.empathy} color="bg-pink-400" />
                  <StatBar label="Discipline" value={npc.personality.financialDiscipline} color="bg-violet-400" />
                  <StatBar label="Forgiveness" value={npc.personality.forgiveness} color="bg-teal-400" />
                </div>
              ) : (
                <div className="text-white/50 italic">Spend more time together to learn their deeper personality traits.</div>
              )}
            </div>
          </div>
        )}

        {profileTab === 'RELATIONSHIP' && rel && (
          <div className="rounded-[16px] bg-white/[0.04] border border-white/10 p-3 space-y-2">
            <div className="text-[11px] font-extrabold text-pink-300">How {npc.firstName} Feels About You</div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2">
              <StatBar label="Affection" value={rel.affection} color="bg-pink-400" />
              <StatBar label="Trust" value={rel.trust} color="bg-emerald-400" />
              <StatBar label="Respect" value={rel.respect} color="bg-sky-400" />
              <StatBar label="Loyalty" value={rel.loyalty} color="bg-indigo-400" />
              <StatBar label="Familiarity" value={rel.familiarity} color="bg-cyan-400" />
              <StatBar label="Closeness" value={rel.emotionalCloseness} color="bg-fuchsia-400" />
              <StatBar label="Communication" value={rel.communication} color="bg-teal-400" />
              <StatBar label="Gratitude" value={rel.gratitude} color="bg-amber-400" />
              <StatBar label="Romance" value={rel.romanticAttraction} color="bg-rose-400" />
              <StatBar label="Dependence" value={rel.dependence} color="bg-violet-400" />
              <StatBar label="Resentment" value={rel.resentment} color="bg-red-500" />
              <StatBar label="Jealousy" value={rel.jealousy} color="bg-orange-400" />
              <StatBar label="Fear" value={rel.fear} color="bg-slate-400" />
            </div>
            <div className="text-[10px] text-white/50 pt-1">
              Periods since last contact: {rel.periodsSinceContact}
            </div>
          </div>
        )}

        {profileTab === 'INTERACTIONS' && (
          <div className="space-y-3">
            {!npc.alive ? (
              <div className="rounded-[16px] bg-white/[0.04] border border-white/15 p-3 space-y-2.5">
                <div className="text-xs font-extrabold text-white/85">In Loving Memory</div>
                <div className="text-[11px] text-white/60">
                  Passed away at age {npc.deathAgeYears ?? '?'} ({npc.deathCause ?? 'Natural causes'}).
                  Grave visits: {npc.graveVisits}.
                </div>
                {!npc.funeralAttended && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-white/60 block">Funeral Contribution (Rands)</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min={0}
                        value={funeralContribution}
                        onChange={(e) => setFuneralContribution(e.target.value)}
                        className="flex-1 rounded-xl bg-black/40 border border-white/20 px-3 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => mutate((d) => attendNpcFuneral(d, npc.id, Number(funeralContribution) || 0))}
                        className="rounded-xl bg-amber-500 hover:bg-amber-400 text-black px-3 py-1.5 text-xs font-black"
                      >
                        Attend Funeral
                      </button>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => mutate((d) => visitNpcGrave(d, npc.id))}
                  className="w-full rounded-xl bg-white/10 hover:bg-white/20 py-2 text-xs font-bold"
                >
                  🕊️ Visit Grave
                </button>
              </div>
            ) : (
              <div className="rounded-[16px] bg-white/[0.04] border border-white/15 p-3 space-y-2.5">
                <div className="text-xs font-extrabold text-[#FACC15]">Direct Loans (Real Money Transfer)</div>
                <input
                  type="number"
                  min={50}
                  step={50}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  placeholder="Amount in Rands"
                  className="w-full rounded-xl bg-black/40 border border-white/20 px-3 py-2 text-xs text-white"
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => mutate((d) => lendMoneyToNpc(d, npc.id, Number(loanAmount) || 0))}
                    className="rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] py-2 text-[11px] font-black"
                  >
                    Lend R{Number(loanAmount || 0).toLocaleString('en-ZA')}
                  </button>
                  <button
                    type="button"
                    onClick={() => mutate((d) => borrowMoneyFromNpc(d, npc.id, Number(loanAmount) || 0))}
                    className="rounded-xl bg-sky-500 hover:bg-sky-400 text-[#04243A] py-2 text-[11px] font-black"
                  >
                    Borrow R{Number(loanAmount || 0).toLocaleString('en-ZA')}
                  </button>
                </div>

                {npcLoans.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    <div className="text-[10.5px] font-bold text-white/65">Active Loans</div>
                    {npcLoans.map((l) => {
                      const owedByPlayer = l.borrowerId === 'player';
                      const rem = Math.round(l.remainingCents / 100);
                      return (
                        <div key={l.id} className="flex items-center justify-between gap-2 text-[11px] rounded-xl bg-black/30 p-2">
                          <div>
                            <div className="font-bold">
                              {owedByPlayer ? 'You owe' : 'Owes you'} {formatRand(rem)}
                            </div>
                            <div className="text-[10px] text-white/50">{l.reason}</div>
                          </div>
                          {owedByPlayer && (
                            <button
                              type="button"
                              onClick={() => mutate((d) => repayNpcLoan(d, l.id))}
                              className="rounded-lg bg-[#FACC15] text-black px-2.5 py-1 text-[10.5px] font-black"
                            >
                              Repay
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {profileTab === 'MEMORIES' && (
          <div className="space-y-1.5">
            {npc.memories.length === 0 ? (
              <div className="text-xs text-white/50 text-center py-4">No recorded memories yet.</div>
            ) : (
              npc.memories.map((m) => (
                <div key={m.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-[11px]">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-extrabold ${
                        m.valence === 'positive'
                          ? 'text-emerald-300'
                          : m.valence === 'negative'
                          ? 'text-rose-300'
                          : 'text-white/75'
                      }`}
                    >
                      Age {m.playerAge} · {m.eventType.replace('_', ' ')}
                    </span>
                    <span className="text-[9.5px] text-white/45">
                      Imp {m.importance} {m.forgiven ? '· Forgiven' : m.resolved ? '' : '· Unresolved'}
                    </span>
                  </div>
                  <div className="text-white/80 mt-0.5">{m.description}</div>
                </div>
              ))
            )}
          </div>
        )}

        {profileTab === 'FAMILY' && (
          <div className="space-y-1.5">
            {npcEdges.length === 0 ? (
              <div className="text-xs text-white/50 text-center py-4">No family tree links recorded.</div>
            ) : (
              npcEdges.map((e) => (
                <div key={e.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-[11.5px] flex justify-between">
                  <span className="font-bold">{EDGE_LABELS[e.kind]}</span>
                  <span className="text-white/60">{e.toId === 'player' ? `to ${sim.name}` : e.toId}</span>
                </div>
              ))
            )}
          </div>
        )}

        {profileTab === 'HISTORY' && (
          <div className="space-y-1.5">
            {npc.lifeHistory.length === 0 ? (
              <div className="text-xs text-white/50 text-center py-4">No independent life milestones recorded yet.</div>
            ) : (
              npc.lifeHistory.map((ev) => (
                <div key={ev.id} className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-[11px]">
                  <div className="text-[10px] text-[#FACC15] font-bold">
                    Age {ev.ageYears}y {ev.months}m · {ev.category.toUpperCase()}
                  </div>
                  <div className="text-white/85 mt-0.5">{ev.description}</div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="People & Living World"
      onClick={onClose}
      className="fixed inset-0 z-[58] flex items-center justify-center p-3 bg-black/80 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] max-h-[88vh] flex flex-col rounded-[24px] bg-[#15151B] border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.9)] text-white overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10">
          <div>
            <h3 className="text-base font-extrabold flex items-center gap-2">
              <Heart className="w-4 h-4 text-pink-400" />
              <span>Living World &amp; People</span>
            </h3>
            <p className="text-[10.5px] text-white/55">
              {npcsList.filter((n) => n.alive).length} living · {humanity.pendingEvents.length} pending message
              {humanity.pendingEvents.length === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Living World"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Top Tabs */}
        {!selectedNpc && (
          <div className="grid grid-cols-4 gap-1 px-3 pt-3">
            {(
              [
                { id: 'INBOX', label: 'Inbox', icon: MessageSquare, badge: humanity.pendingEvents.length },
                { id: 'UPDATES', label: 'Updates', icon: Bell, badge: humanity.newsFeed.filter((n) => !n.actedUpon).length },
                { id: 'FAMILY', label: 'Tree', icon: Network, badge: 0 },
                { id: 'PEOPLE', label: 'People', icon: Users, badge: 0 },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`relative rounded-xl border py-2 text-[10.5px] font-extrabold flex flex-col items-center gap-0.5 ${
                    active
                      ? 'bg-[#FACC15] border-[#FACC15] text-[#1A1303]'
                      : 'bg-white/[0.05] border-white/10 text-white/75 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                  {t.badge > 0 && (
                    <span className="absolute -top-1 -right-1 rounded-full bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.2">
                      {t.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Content */}
        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          {notice && (
            <div
              className={`rounded-xl border px-3 py-2 text-[11px] font-bold ${
                notice.tone === 'ok'
                  ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                  : 'bg-rose-500/15 border-rose-400/35 text-rose-200'
              }`}
            >
              {notice.text}
            </div>
          )}

          {selectedNpc ? (
            renderProfile(selectedNpc)
          ) : tab === 'INBOX' ? (
            <div className="space-y-2.5">
              {humanity.pendingEvents.length === 0 ? (
                <div className="rounded-[18px] border border-dashed border-white/15 p-6 text-center text-xs text-white/50">
                  No new messages right now. People will reach out as life progresses!
                </div>
              ) : (
                humanity.pendingEvents.map((ev) => (
                  <div key={ev.id} className="rounded-[18px] bg-white/[0.06] border border-white/15 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#FACC15]">{ev.title}</span>
                      <span className="text-[10px] text-white/50">{ev.relationLabel}</span>
                    </div>
                    <div className="text-[11.5px] text-white/85 leading-snug">{ev.message}</div>
                    <div className="space-y-1.5 pt-1">
                      {ev.choices.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => mutate((d) => resolveNpcInitiatedEvent(d, ev.id, c.id))}
                          className="w-full text-left rounded-xl bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 px-3 py-2 text-[11px] font-bold flex items-center justify-between gap-2"
                        >
                          <span>{c.label}</span>
                          {c.costRands ? (
                            <span className="text-amber-300 text-[10px] font-black shrink-0">-{formatRand(c.costRands)}</span>
                          ) : null}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}

              {humanity.eventHistory.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  <div className="text-[10px] font-extrabold text-white/50 uppercase flex items-center gap-1">
                    <History className="w-3 h-3" /> Recent Replies
                  </div>
                  {humanity.eventHistory.slice(0, 4).map((ev) => (
                    <div key={ev.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-2 text-[10.5px] text-white/65">
                      <span className="font-bold text-white/85">{ev.npcName}:</span> {ev.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : tab === 'UPDATES' ? (
            <div className="space-y-2">
              {humanity.newsFeed.length === 0 ? (
                <div className="rounded-[18px] border border-dashed border-white/15 p-6 text-center text-xs text-white/50">
                  No world updates yet. Age up to see what your friends and family achieve!
                </div>
              ) : (
                humanity.newsFeed.map((item) => (
                  <div key={item.id} className="rounded-[16px] bg-white/[0.05] border border-white/15 p-3 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-bold text-[#FACC15] uppercase">
                          {item.relationLabel} · Age {item.playerAge}
                        </div>
                        <div className="text-[11.5px] font-bold mt-0.5">{item.headline}</div>
                      </div>
                      {item.actedUpon && (
                        <span className="text-[9.5px] rounded-full bg-emerald-500/20 text-emerald-300 px-2 py-0.5 font-bold">
                          Done
                        </span>
                      )}
                    </div>
                    {!item.actedUpon && (
                      <div className="flex flex-wrap gap-1">
                        {(
                          [
                            { id: 'congratulate', label: 'Congratulate' },
                            { id: 'call', label: 'Call' },
                            { id: 'visit', label: 'Visit' },
                            { id: 'gift', label: 'Gift R500' },
                            { id: 'offer_help', label: 'Help R1,000' },
                            { id: 'ignore', label: 'Ignore' },
                          ] as const
                        ).map((a) => (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() => mutate((d) => resolveWorldNewsAction(d, item.id, a.id))}
                            className="rounded-lg bg-white/[0.08] hover:bg-white/[0.18] border border-white/10 px-2 py-1 text-[10px] font-bold"
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          ) : tab === 'FAMILY' ? (
            <div className="space-y-2">
              {humanity.familyEdges.length === 0 ? (
                <div className="rounded-[18px] border border-dashed border-white/15 p-6 text-center text-xs text-white/50">
                  No family edges recorded yet.
                </div>
              ) : (
                Object.entries(
                  humanity.familyEdges.reduce<Record<string, typeof humanity.familyEdges>>((acc, e) => {
                    (acc[e.kind] = acc[e.kind] ?? []).push(e);
                    return acc;
                  }, {})
                ).map(([kind, edges]) => (
                  <div key={kind} className="rounded-[16px] bg-white/[0.05] border border-white/15 p-3 space-y-1.5">
                    <div className="text-[10.5px] font-extrabold text-[#FACC15] uppercase">
                      {EDGE_LABELS[kind as FamilyEdgeKind] ?? kind}
                    </div>
                    {edges.map((e) => {
                      const npc = humanity.npcs[e.fromId];
                      return (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => {
                            if (npc) {
                              setSelectedNpcId(npc.id);
                              setProfileTab('OVERVIEW');
                            }
                          }}
                          className="w-full text-left rounded-xl bg-white/[0.06] hover:bg-white/[0.14] px-3 py-2 text-xs flex items-center justify-between"
                        >
                          <span className="font-bold">
                            {npc ? npc.fullName : e.fromId}{' '}
                            {npc && !npc.alive ? <span className="text-rose-300 text-[10px]">(Deceased)</span> : null}
                          </span>
                          <span className="text-[10px] text-white/55">
                            {npc ? `Age ${Math.floor(npc.ageMonths / 12)} · ${npc.moodLabel}` : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {npcsList.length === 0 ? (
                <div className="rounded-[18px] border border-dashed border-white/15 p-6 text-center text-xs text-white/50">
                  No people recorded yet.
                </div>
              ) : (
                npcsList.map((npc) => {
                  const rel = getDirectionalRelationship(humanity, npc.id, 'player');
                  return (
                    <button
                      key={npc.id}
                      type="button"
                      onClick={() => {
                        setSelectedNpcId(npc.id);
                        setProfileTab('OVERVIEW');
                      }}
                      className="w-full text-left rounded-[16px] bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 p-3 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold truncate">
                          {npc.fullName}{' '}
                          {!npc.alive && <span className="text-rose-300 text-[10px]">(Deceased)</span>}
                        </div>
                        <div className="text-[10.5px] text-white/60">
                          {npc.relationToPlayer} · Age {Math.floor(npc.ageMonths / 12)} · {npc.occupation}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[10px] font-black text-emerald-300">
                          {npc.moodLabel}
                        </div>
                        {rel && (
                          <div className="text-[9.5px] text-white/50">
                            Trust {rel.trust} · T{npc.tier}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
