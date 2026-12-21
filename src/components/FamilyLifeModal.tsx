import React, { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { SimState } from '../game/mylife';
import {
  attemptReconciliation,
  calculateMonthlyExpensesCents,
  completeDomesticResponsibility,
  ensureFamilyLifeState,
  formatCentsRand,
  ParentingActionId,
  payHouseholdArrears,
  performCohabitation,
  performParentingAction,
  setContributionAgreement,
  treatChildCondition,
  triggerSeparationOrDivorce,
  updateHouseholdRuleAgreement,
} from '../game/familyEngine';
import type { ContributionAgreement, FamilyHealthRecord } from '../game/familyTypes';
import { DOMESTIC_EVENT_COUNT } from '../game/familyEventsCatalog';

type FamilyTab = 'home' | 'partner' | 'children' | 'rules' | 'chores' | 'finances' | 'history';

interface FamilyLifeModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState, notice?: string) => void;
  onClose: () => void;
}

function barColor(val: number, invert = false): string {
  const effective = invert ? 100 - val : val;
  if (effective >= 70) return 'bg-emerald-500';
  if (effective >= 40) return 'bg-amber-400';
  return 'bg-red-500';
}

const AGREEMENTS: { id: ContributionAgreement; label: string }[] = [
  { id: 'income_proportional', label: 'Income-Proportional' },
  { id: 'equal', label: 'Equal 50/50 Split' },
  { id: 'single_income', label: 'Single Income (Player)' },
  { id: 'negotiated', label: 'Negotiated Split' },
  { id: 'shared_savings', label: 'Shared Savings' },
  { id: 'separate', label: 'Separate Finances' },
  { id: 'joint_account', label: 'Joint Account' },
];

export const FamilyLifeModal: React.FC<FamilyLifeModalProps> = ({
  sim,
  onUpdateSim,
  onClose,
}) => {
  const [tab, setTab] = useState<FamilyTab>('home');
  const [banner, setBanner] = useState<string | null>(null);
  const fl = ensureFamilyLifeState(sim);
  const hh = fl.household;
  const p = fl.partnerProfile;
  const monthlyExpenseMap = calculateMonthlyExpensesCents(
    sim,
    hh,
    fl.children,
    Boolean(p?.cohabiting)
  );

  const runRes = (res: { ok?: boolean; state: SimState; msg: string }) => {
    setBanner(res.msg);
    onUpdateSim(res.state, res.msg);
  };

  const tabs: { id: FamilyTab; label: string; emoji: string }[] = [
    { id: 'home', label: 'Home', emoji: '🏠' },
    { id: 'partner', label: 'Partner', emoji: '💞' },
    { id: 'children', label: `Kids (${fl.children.length})`, emoji: '👶' },
    { id: 'rules', label: 'Rules', emoji: '📜' },
    { id: 'chores', label: 'Chores', emoji: '🧹' },
    { id: 'finances', label: 'Finances', emoji: '💰' },
    { id: 'history', label: 'History', emoji: '🧠' },
  ];

  const getParentingButtons = (stage: string): { id: ParentingActionId; label: string }[] => {
    if (stage === 'infant') {
      return [
        { id: 'feed_baby', label: '🍼 Feed Baby' },
        { id: 'change_nappy', label: '🧷 Change Nappy' },
        { id: 'bathe_baby', label: '🛁 Bathe Baby' },
        { id: 'hold_comfort', label: '🤗 Hold & Comfort' },
        { id: 'read_to_child', label: '📖 Read Story' },
        { id: 'play_together', label: '🧸 Gentle Play' },
      ];
    }
    if (stage === 'toddler') {
      return [
        { id: 'teach_walk', label: '👣 Teach Walking' },
        { id: 'teach_speak', label: '🗣️ Teach Speaking' },
        { id: 'potty_train', label: '🚽 Potty Training' },
        { id: 'manage_tantrum', label: '😌 Calm Tantrum' },
        { id: 'bedtime_routine', label: '🌙 Bedtime Routine' },
        { id: 'play_together', label: '🎨 Play Together' },
      ];
    }
    if (stage === 'child') {
      return [
        { id: 'help_homework', label: '📚 Homework Help' },
        { id: 'school_supplies', label: '🎒 School Supplies (R350)' },
        { id: 'pocket_money', label: '🪙 Pocket Money (R150)' },
        { id: 'sports_day', label: '⚽ Sports Activity' },
        { id: 'discuss_hobbies', label: '🎨 Support Hobbies' },
        { id: 'bedtime_routine', label: '🌙 Bedtime Routine' },
      ];
    }
    return [
      { id: 'career_chat', label: '🎓 Career Ambitions' },
      { id: 'peer_pressure_talk', label: '🗣️ Peer Pressure Talk' },
      { id: 'substance_talk', label: '🚭 Substance-Use Talk' },
      { id: 'mental_health_check', label: '💚 Mental Health Check' },
      { id: 'prepare_adulthood', label: '🔑 Prepare For Adulthood' },
      { id: 'pocket_money', label: '🪙 Allowance (R150)' },
    ];
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Family Life and Household Hub"
      className="fixed inset-0 z-[72] flex flex-col bg-[#0B0D12] text-white"
    >
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-[#141720]">
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          ← Life
        </button>
        <div className="text-center min-w-0">
          <div className="text-sm font-black text-cyan-300 truncate">
            🏠 FAMILY LIFE &amp; HOUSEHOLD
          </div>
          <div className="text-[10px] text-white/55 truncate">
            {hh.propertyName} · {DOMESTIC_EVENT_COUNT} Live Events Active
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Family Life"
          className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      {/* Tabs */}
      <div className="shrink-0 flex items-center gap-1.5 overflow-x-auto px-3 py-2 bg-[#11141C] border-b border-white/10">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
              tab === t.id
                ? 'bg-cyan-500 text-black'
                : 'bg-white/[0.06] text-white/80 hover:bg-white/15'
            }`}
          >
            {t.emoji} {t.label}
          </button>
        ))}
      </div>

      {banner && (
        <div className="shrink-0 px-4 py-2 bg-cyan-950/80 border-b border-cyan-500/30 text-xs font-semibold text-cyan-100 flex items-center justify-between gap-2">
          <span>{banner}</span>
          <button type="button" onClick={() => setBanner(null)} className="text-white/70 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Body */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 max-w-[680px] w-full mx-auto">
        {tab === 'home' && (
          <>
            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-base font-black">{hh.propertyName}</div>
                  <div className="text-xs text-white/60">
                    {hh.bedrooms} Bedroom(s) · Members: {hh.memberIds.length}/{hh.occupancyCapacity} · Energy: {fl.playerEnergy}%
                  </div>
                </div>
                <div className="text-right text-xs tabular-nums">
                  <div className="text-white/50">Monthly Bills</div>
                  <div className="font-black text-amber-300">{formatCentsRand(hh.monthlyExpensesCents)}</div>
                </div>
              </div>

              {hh.arrearsCents > 0 && (
                <div className="rounded-xl bg-red-600/20 border border-red-500/45 px-3 py-2 flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-red-200">
                    ⚠️ Household Arrears: {formatCentsRand(hh.arrearsCents)}
                  </span>
                  <button
                    type="button"
                    onClick={() => runRes(payHouseholdArrears(sim))}
                    className="px-2.5 py-1 rounded-lg bg-red-500 hover:bg-red-400 text-white font-black text-[11px]"
                  >
                    Pay Now
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: 'Cleanliness', val: hh.cleanliness, inv: false },
                  { label: 'Odour (lower better)', val: hh.odour, inv: true },
                  { label: 'Safety', val: hh.safety, inv: false },
                  { label: 'Stability', val: hh.stability, inv: false },
                  { label: 'Tension (lower better)', val: hh.tension, inv: true },
                  { label: 'Happiness', val: hh.happiness, inv: false },
                ].map((m) => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-white/75">{m.label}</span>
                      <span className="tabular-nums">{m.val}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColor(m.val, m.inv)}`}
                        style={{ width: `${Math.max(0, Math.min(100, m.val))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {p ? (
              <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-base font-black text-pink-300">{p.name}</div>
                    <div className="text-xs text-white/65">
                      {p.relationshipStatus.toUpperCase()} · {p.cohabiting ? 'Cohabiting' : 'Living Apart'} · Mood: <span className="text-cyan-300 font-bold">{p.mood}</span>
                    </div>
                  </div>
                  <div className="text-xs text-right text-white/65">
                    {p.employmentStatus}<br />
                    <span className="text-emerald-400 font-bold tabular-nums">{formatCentsRand(p.monthlyIncomeCents)}/mo</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                  {[
                    { l: 'Trust', v: p.trust },
                    { l: 'Affection', v: p.affection },
                    { l: 'Respect', v: p.respect },
                    { l: 'Satisfaction', v: p.satisfaction },
                  ].map((s) => (
                    <div key={s.l} className="rounded-xl bg-black/35 border border-white/10 p-2">
                      <div className="text-[10px] text-white/55">{s.l}</div>
                      <div className={`text-sm font-black tabular-nums ${s.v >= 65 ? 'text-emerald-400' : s.v >= 40 ? 'text-amber-300' : 'text-red-400'}`}>
                        {s.v}%
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {!p.cohabiting && p.relationshipStatus !== 'separated' && p.relationshipStatus !== 'divorced' && (
                    <button
                      type="button"
                      onClick={() => runRes(performCohabitation(sim))}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-black"
                    >
                      🏠 Move In Together
                    </button>
                  )}
                  {(p.relationshipStatus === 'separated' || p.relationshipStatus === 'divorced') ? (
                    <button
                      type="button"
                      onClick={() => runRes(attemptReconciliation(sim))}
                      className="px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-black"
                    >
                      🕊️ Propose Reconciliation
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => runRes(triggerSeparationOrDivorce(sim))}
                      className="px-3 py-2 rounded-xl bg-red-600/80 hover:bg-red-500 text-xs font-black"
                    >
                      💔 {p.relationshipStatus === 'married' ? 'Divorce' : 'Separate'}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 text-xs text-white/70">
                No active romantic partner yet. Meet someone in the Relationships tab to unlock cohabitation, marriage, shared rules, and household autonomy!
              </div>
            )}
          </>
        )}

        {tab === 'partner' && (
          p ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2">
                <div className="text-sm font-black text-cyan-300">{p.name} — Emotional State</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {[
                    ['Happiness', p.happiness],
                    ['Anger', p.anger],
                    ['Stress', p.stress],
                    ['Exhaustion', p.exhaustion],
                    ['Jealousy', p.jealousy],
                    ['Sep. Intention', p.separationIntention],
                  ].map(([k, v]) => (
                    <div key={String(k)} className="rounded-xl bg-black/30 p-2 border border-white/10 flex justify-between">
                      <span className="text-white/65">{k}</span>
                      <span className="font-black tabular-nums">{v}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2">
                <div className="text-sm font-black text-amber-300">16 Persistent Personality Traits</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(p.traits).map(([k, v]) => (
                    <div key={k} className="space-y-1">
                      <div className="flex justify-between capitalize">
                        <span className="text-white/70">{k.replace(/([A-Z])/g, ' $1')}</span>
                        <span className="font-bold tabular-nums">{v}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {(p.activeGrievances.length > 0 || p.promises.length > 0) && (
                <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2 text-xs">
                  {p.activeGrievances.length > 0 && (
                    <div>
                      <div className="font-black text-red-300 mb-1">Active Grievances</div>
                      {p.activeGrievances.map((g, i) => (
                        <div key={i} className="text-white/80">• {g}</div>
                      ))}
                    </div>
                  )}
                  {p.promises.length > 0 && (
                    <div className="pt-2">
                      <div className="font-black text-emerald-300 mb-1">Promises</div>
                      {p.promises.map((pr) => (
                        <div key={pr.id} className="text-white/80">• {pr.description} ({pr.status})</div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 text-xs text-white/70">
              No partner currently linked.
            </div>
          )
        )}

        {tab === 'children' && (
          fl.children.length === 0 ? (
            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 text-xs text-white/70">
              No children yet. When you have children, every child becomes a persistent developing NPC here with age-appropriate parenting, development metrics, medical care, custody, and maintenance.
            </div>
          ) : (
            <div className="space-y-4">
              {fl.children.map((ch) => (
                <div key={ch.npcId} className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-base font-black text-emerald-300">{ch.name}</div>
                      <div className="text-xs text-white/65">
                        {Math.floor(ch.ageMonths / 12)}y {ch.ageMonths % 12}m · Stage: <span className="uppercase font-bold text-cyan-300">{ch.stage}</span> · {ch.educationStatus}
                      </div>
                    </div>
                    <div className="text-[11px] text-right text-white/60">
                      Bond: <span className="text-emerald-400 font-black">{ch.bondingWithPlayer}%</span><br />
                      {ch.visitationSchedule}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10.5px]">
                    {[
                      ['Health', ch.health],
                      ['Happy', ch.happiness],
                      ['Hunger', 100 - ch.hunger],
                      ['Hygiene', ch.hygiene],
                      ['Energy', ch.energy],
                      ['Safety', ch.safety],
                      ['Security', ch.emotionalSecurity],
                      ['Independence', ch.development.independence],
                    ].map(([l, v]) => (
                      <div key={String(l)} className="rounded-lg bg-black/30 px-2 py-1.5 flex justify-between border border-white/10">
                        <span className="text-white/65">{l}</span>
                        <span className="font-bold tabular-nums">{v}%</span>
                      </div>
                    ))}
                  </div>

                  {ch.medicalConditions.length > 0 && (
                    <div className="space-y-2 rounded-xl bg-red-950/50 border border-red-500/40 p-3">
                      {ch.medicalConditions.map((med) => (
                        <div key={med.id} className="space-y-1.5">
                          <div className="text-xs font-black text-red-200">
                            🩺 {med.name} ({med.severity}) — {med.causeNote}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {(['Public Clinic', 'Public Hospital', 'Private Healthcare'] as FamilyHealthRecord['facility'][]).map((fac) => (
                              <button
                                key={fac}
                                type="button"
                                onClick={() => runRes(treatChildCondition(sim, ch.npcId, med.id, fac))}
                                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10.5px] font-bold"
                              >
                                {fac} ({fac === 'Public Clinic' ? 'Free' : fac === 'Public Hospital' ? 'R120' : 'R950'})
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-1.5">
                    {getParentingButtons(ch.stage).map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => runRes(performParentingAction(sim, ch.npcId, btn.id))}
                        className="px-3 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] border border-white/10 text-xs font-bold text-left"
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'rules' && (
          <div className="space-y-2.5">
            {hh.rules.map((r) => (
              <div key={r.id} className="rounded-2xl bg-[#161A24] border border-white/10 p-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-black">
                      {r.description}
                      {r.childSafetyMandatory && (
                        <span className="ml-1.5 text-[10px] text-red-300 font-bold">(Child Safety)</span>
                      )}
                    </div>
                    <div className="text-[10.5px] text-white/60 mt-0.5">{r.consequenceNote}</div>
                  </div>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-white/10 shrink-0">
                    {r.agreementStatus}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[10.5px]">
                  <span className={r.violationCount > 0 ? 'text-red-300 font-bold' : 'text-emerald-300'}>
                    Violations: {r.violationCount}
                  </span>
                  <div className="flex gap-1.5">
                    {(['accepted', 'negotiated', 'rejected'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        disabled={r.childSafetyMandatory && st === 'rejected'}
                        onClick={() => runRes(updateHouseholdRuleAgreement(sim, r.id, st))}
                        className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 font-bold capitalize"
                      >
                        {st === 'accepted' ? 'Accept' : st === 'negotiated' ? 'Negotiate' : 'Reject'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'chores' && (
          <div className="space-y-2">
            {hh.responsibilities.map((r) => (
              <div key={r.id} className="rounded-2xl bg-[#161A24] border border-white/10 p-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-black truncate">{r.title}</div>
                  <div className="text-[10.5px] text-white/60">
                    Assigned: {r.assignedTo} · {r.frequency} · Energy -{r.energyCost}
                    {r.costCents > 0 ? ` · ${formatCentsRand(r.costCents)}` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={r.completed}
                  onClick={() => runRes(completeDomesticResponsibility(sim, r.id))}
                  className={`px-3 py-2 rounded-xl text-xs font-black shrink-0 ${
                    r.completed
                      ? 'bg-emerald-900/50 text-emerald-300 cursor-default'
                      : 'bg-cyan-600 hover:bg-cyan-500 text-white'
                  }`}
                >
                  {r.completed ? 'Done ✓' : 'Complete'}
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'finances' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-white/60">
                Contribution Agreement
              </div>
              <div className="flex flex-wrap gap-1.5">
                {AGREEMENTS.map((ag) => (
                  <button
                    key={ag.id}
                    type="button"
                    onClick={() => runRes(setContributionAgreement(sim, ag.id))}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border ${
                      hh.contributionAgreement === ag.id
                        ? 'bg-emerald-600 border-emerald-400 text-white'
                        : 'bg-white/5 border-white/15 text-white/75 hover:bg-white/15'
                    }`}
                  >
                    {ag.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-1.5 text-xs">
              <div className="text-xs font-black uppercase tracking-wider text-white/60 mb-1">
                Monthly Itemized Budget (Total: {formatCentsRand(hh.monthlyExpensesCents)}/mo)
              </div>
              {Object.entries(monthlyExpenseMap)
                .filter(([, v]) => v > 0)
                .map(([k, v]) => (
                  <div key={k} className="flex justify-between py-0.5 border-b border-white/5">
                    <span className="capitalize text-white/75">{k.replace(/_/g, ' ')}</span>
                    <span className="font-mono font-bold tabular-nums">{formatCentsRand(v)}</span>
                  </div>
                ))}
            </div>

            {fl.maintenanceObligations.length > 0 && (
              <div className="rounded-2xl bg-[#161A24] border border-amber-400/30 p-4 space-y-1.5 text-xs">
                <div className="font-black text-amber-300">Child Maintenance Obligations</div>
                {fl.maintenanceObligations.map((m) => (
                  <div key={m.id} className="flex justify-between">
                    <span>{m.childName} ({m.active ? 'Active' : 'Closed'})</span>
                    <span className="font-mono font-bold">
                      {formatCentsRand(m.monthlyAmountCents)}/mo (Arrears: {formatCentsRand(m.arrearsCents)})
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2">
              <div className="text-xs font-black uppercase tracking-wider text-white/60">
                Transaction Ledger ({fl.expensesLedger.length})
              </div>
              {fl.expensesLedger.length === 0 ? (
                <div className="text-xs text-white/55">No household transactions logged yet.</div>
              ) : (
                fl.expensesLedger.slice(0, 15).map((item) => (
                  <div key={item.id} className="text-xs border-b border-white/5 pb-1.5">
                    <div className="flex justify-between font-bold">
                      <span>{item.label}</span>
                      <span className={item.paidBy === 'arrears' ? 'text-red-400' : 'text-emerald-400'}>
                        {formatCentsRand(item.amountCents)}
                      </span>
                    </div>
                    <div className="text-[10.5px] text-white/60">{item.description}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === 'history' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2 text-xs">
              <div className="font-black text-amber-300">🏆 Family Achievements ({fl.achievements.length})</div>
              {fl.achievements.length === 0 ? (
                <div className="text-white/55">Keep building your family to unlock milestones!</div>
              ) : (
                fl.achievements.map((a) => (
                  <div key={a.id} className="flex items-center gap-2">
                    <span className="text-lg">{a.emoji}</span>
                    <div>
                      <div className="font-bold">{a.title}</div>
                      <div className="text-[10.5px] text-white/60">{a.description}</div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2 text-xs">
              <div className="font-black text-cyan-300">🧠 NPC Relationship Memories ({fl.memories.length})</div>
              {fl.memories.length === 0 ? (
                <div className="text-white/55">No major memories recorded yet.</div>
              ) : (
                fl.memories.slice(0, 15).map((m) => (
                  <div key={m.id} className="border-b border-white/5 pb-1.5">
                    <div className="font-semibold">{m.summary}</div>
                    <div className="text-[10px] text-white/55">
                      {m.timestampPeriod} · {m.impact} · Intensity {m.intensity}%{m.persistent ? ' · Long-Term' : ''}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2 text-xs">
              <div className="font-black text-rose-300">⚠️ Behavioural Incidents ({fl.incidents.length})</div>
              {fl.incidents.length === 0 ? (
                <div className="text-white/55">Clean record!</div>
              ) : (
                fl.incidents.slice(0, 12).map((inc) => (
                  <div key={inc.id} className="border-b border-white/5 pb-1.5">
                    <div className="font-semibold">{inc.description}</div>
                    <div className="text-[10px] text-white/55">
                      {inc.severity.toUpperCase()} · {inc.discovered ? 'Discovered' : 'Hidden'}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-1 text-xs">
              <div className="font-black text-emerald-300">🌳 Generational Legacy</div>
              <div>Upbringing Quality: <span className="font-black">{fl.generationalLegacy.upbringingQuality}%</span></div>
              <div>Values: {fl.generationalLegacy.inheritedValues.join(', ')}</div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
