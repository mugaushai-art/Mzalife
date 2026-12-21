import React, { useState } from 'react';
import { Landmark, Receipt, ShieldCheck, Vote, X } from 'lucide-react';
import {
  attemptInterferenceAction,
  CABINET_PORTFOLIOS_20,
  enactPoliticalPolicy,
  FICTIONAL_SA_PARTIES,
  formatRand,
  foundPartyAction,
  getQualificationById,
  POLITICAL_OFFICE_TRACK,
  PoliticalOfficeOption,
  ProtectedInstitution,
  runForPoliticalOffice,
  SimState,
  voteInNationalElection,
} from '../game/mylife';
import { soundFX } from '../game/sound';

interface PoliticsModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState) => void;
  onClose: () => void;
}

export const PoliticsModal: React.FC<PoliticsModalProps> = ({ sim, onUpdateSim, onClose }) => {
  const [tab, setTab] = useState<'vote' | 'run' | 'policies' | 'cabinet' | 'taxes'>('vote');
  const [selectedPartyId, setSelectedPartyId] = useState<string>(FICTIONAL_SA_PARTIES[0].id);
  const [partyNameInput, setPartyNameInput] = useState('');
  const [partyAbbrInput, setPartyAbbrInput] = useState('');
  const [partyIdeology, setPartyIdeology] = useState('Pragmatic Constitutional Democracy');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const quals = new Set(sim.completedQualifications ?? []);
  const office = sim.politicalOffice ?? null;
  const policies = sim.worldState?.government.policies;
  const receipt = sim.lastTaxReceipt ?? null;
  const expPol = sim.expandedPolitics;

  const applyAction = (res: { state: SimState; ok: boolean; msg: string }) => {
    setFeedback({ ok: res.ok, msg: res.msg });
    if (res.ok && res.state !== sim) {
      onUpdateSim(res.state);
      soundFX.playSuccessChord();
    } else if (!res.ok) {
      soundFX.playWarningTone();
    }
  };

  const handleRunOffice = (opt: PoliticalOfficeOption) => {
    const res = runForPoliticalOffice(sim, opt.roleId, selectedPartyId);
    setFeedback({ ok: res.ok && res.won, msg: res.msg });
    if (res.state !== sim) {
      onUpdateSim(res.state);
      if (res.won) soundFX.playCashSound();
      else soundFX.playWarningTone();
    } else {
      soundFX.playWarningTone();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mzansi Politics, Governance & SARS Taxes"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92dvh] rounded-[24px] bg-[#111319] border border-white/15 text-white flex flex-col overflow-hidden"
      >
        <header className="px-4 py-3 border-b border-white/15 bg-[#161923] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5 text-[#22D3EE]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-extrabold truncate">
                Civic Politics, Governance &amp; SARS Taxes
              </h2>
              <p className="text-[11px] text-white/65 truncate tabular-nums">
                {office ? `${office.title} (${office.partyName})` : 'Citizen Voter'} · Lifetime Taxes:{' '}
                <strong className="text-[#FBBF24]">{formatRand(sim.totalTaxesPaid ?? 0)}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Politics"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <nav className="px-3 py-2 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto bg-[#0E1016] shrink-0">
          {(
            [
              ['vote', 'IEC Voting'],
              ['run', 'Run for Office'],
              ['policies', 'Policy Reforms'],
              ['cabinet', 'Party & Cabinet'],
              ['taxes', 'SARS Tax Returns'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${
                tab === id ? 'bg-white text-black' : 'border border-white/15 text-white/70'
              }`}
            >
              {label}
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

        <main className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 journal-scroll">
          {tab === 'vote' && (
            <div className="space-y-3">
              <p className="text-xs text-white/70">
                Fictional nonpartisan civic parties for simulated elections. Vote to support a policy mandate or choose a ticket for your own campaign.
              </p>
              <div className="divide-y divide-white/10 rounded-xl border border-white/15 px-3">
                {FICTIONAL_SA_PARTIES.map((party) => {
                  const selected = selectedPartyId === party.id;
                  return (
                    <div key={party.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-bold">
                          {party.emoji} {party.name} ({party.abbr})
                        </div>
                        <p className="text-[11px] text-white/65">{party.platform}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedPartyId(party.id)}
                          className={`min-h-[36px] px-3 rounded-lg text-xs font-bold ${
                            selected
                              ? 'bg-white text-black'
                              : 'border border-white/20 text-white/75'
                          }`}
                        >
                          {selected ? 'Ticket' : 'Pick'}
                        </button>
                        <button
                          type="button"
                          disabled={!sim.alive || sim.age < 18}
                          onClick={() => applyAction(voteInNationalElection(sim, party.id))}
                          className="min-h-[36px] px-3 rounded-lg bg-[#22C55E] text-black text-xs font-bold flex items-center gap-1 disabled:opacity-40"
                        >
                          <Vote className="w-3.5 h-3.5" />
                          Vote
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'run' && (
            <div className="space-y-3">
              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3 text-xs flex items-center justify-between gap-2">
                <span>
                  Campaign Ticket:{' '}
                  <strong>{FICTIONAL_SA_PARTIES.find((p) => p.id === selectedPartyId)?.name}</strong>
                </span>
                <span className="font-mono text-[#22C55E] tabular-nums">
                  Cash: {formatRand(sim.money)}
                </span>
              </div>

              <div className="space-y-2.5">
                {POLITICAL_OFFICE_TRACK.map((opt) => {
                  const hasQual = opt.requiredQualIds.some((id) => quals.has(id));
                  const qualNames = opt.requiredQualIds
                    .map((id) => getQualificationById(id)?.name ?? id)
                    .slice(0, 3)
                    .join(' / ');
                  const locked =
                    !sim.alive ||
                    Boolean(sim.hasCriminalRecord) ||
                    Boolean(sim.prison?.inPrison) ||
                    sim.age < opt.minAge ||
                    sim.stats.smarts < opt.minSmarts ||
                    !hasQual ||
                    sim.money < opt.campaignCost;

                  return (
                    <div
                      key={opt.roleId}
                      className="rounded-xl border border-white/15 bg-white/[0.03] p-3.5 space-y-2 text-xs"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-bold">{opt.title}</div>
                          <p className="text-white/65">{opt.powers}</p>
                        </div>
                        <div className="text-right font-mono tabular-nums shrink-0">
                          <div className="text-[#22C55E] font-bold">{formatRand(opt.monthlySalary)}/mo</div>
                          <div className="text-white/55">Deposit {formatRand(opt.campaignCost)}</div>
                        </div>
                      </div>
                      <div className="text-[11px] text-white/60 space-y-0.5">
                        <div>
                          Min Age {opt.minAge} · Min Smarts {opt.minSmarts}% · Clean Criminal Record
                        </div>
                        <div className={hasQual ? 'text-[#22C55E]' : 'text-[#FCA5A5]'}>
                          {hasQual
                            ? '✓ Qualification Requirement Met'
                            : `Requires: ${qualNames}`}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => handleRunOffice(opt)}
                        className="w-full min-h-[40px] rounded-xl bg-white text-black font-bold text-xs disabled:opacity-35"
                      >
                        {office?.roleId === opt.roleId ? 'Re-Run for Office' : `Campaign for ${opt.title}`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'policies' && (
            <div className="space-y-3 text-xs">
              {!office ? (
                <div className="rounded-xl border border-white/15 p-6 text-center space-y-2">
                  <ShieldCheck className="w-8 h-8 text-white/45 mx-auto" />
                  <div className="text-sm font-bold">Executive Office Required</div>
                  <p className="text-white/65">
                    Win election as Ward Councillor, Executive Mayor, Cabinet Minister, or President to adjust national tax rates and budgets.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">{office.title}</div>
                      <div className="text-white/60">
                        Approval: {office.approvalRating}% · Policies Enacted: {office.policiesEnacted}
                      </div>
                    </div>
                    <span className="font-mono text-white/70">{office.termYearsLeft}y left</span>
                  </div>

                  {policies && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          applyAction(
                            enactPoliticalPolicy(
                              sim,
                              { payeTaxMultiplier: Math.max(0.8, Number((policies.payeTaxMultiplier - 0.05).toFixed(2))) },
                              'Cut SARS PAYE Personal Income Tax (-5%)'
                            )
                          )
                        }
                        className="min-h-[44px] rounded-xl border border-white/20 p-3 text-left hover:bg-white/10"
                      >
                        <div className="font-bold">Cut PAYE Tax (-5%)</div>
                        <div className="text-white/60">Current: {policies.payeTaxMultiplier.toFixed(2)}x</div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          applyAction(
                            enactPoliticalPolicy(
                              sim,
                              { vatRate: Math.max(0.12, Number((policies.vatRate - 0.01).toFixed(2))) },
                              'Lower VAT Rate (-1%)'
                            )
                          )
                        }
                        className="min-h-[44px] rounded-xl border border-white/20 p-3 text-left hover:bg-white/10"
                      >
                        <div className="font-bold">Lower VAT (-1%)</div>
                        <div className="text-white/60">Current: {Math.round(policies.vatRate * 100)}%</div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          applyAction(
                            enactPoliticalPolicy(
                              sim,
                              { corporateTaxRate: Math.max(0.18, Number((policies.corporateTaxRate - 0.02).toFixed(2))) },
                              'Small Business Corporate Tax Cut (-2%)'
                            )
                          )
                        }
                        className="min-h-[44px] rounded-xl border border-white/20 p-3 text-left hover:bg-white/10"
                      >
                        <div className="font-bold">Cut Corporate Tax (-2%)</div>
                        <div className="text-white/60">Current: {Math.round(policies.corporateTaxRate * 100)}%</div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          applyAction(
                            enactPoliticalPolicy(
                              sim,
                              {
                                infrastructureFunding: Math.min(100, policies.infrastructureFunding + 10),
                              },
                              'Boost Grid & Infrastructure Budget (+10)'
                            )
                          )
                        }
                        className="min-h-[44px] rounded-xl border border-white/20 p-3 text-left hover:bg-white/10"
                      >
                        <div className="font-bold">Boost Electricity &amp; Roads (+10)</div>
                        <div className="text-white/60">Funding: {Math.round(policies.infrastructureFunding)}/100</div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          applyAction(
                            enactPoliticalPolicy(
                              sim,
                              { educationFunding: Math.min(100, policies.educationFunding + 10) },
                              'Expand NSFAS & Schools Budget (+10)'
                            )
                          )
                        }
                        className="min-h-[44px] rounded-xl border border-white/20 p-3 text-left hover:bg-white/10"
                      >
                        <div className="font-bold">Boost Education Funding (+10)</div>
                        <div className="text-white/60">Funding: {Math.round(policies.educationFunding)}/100</div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          applyAction(
                            enactPoliticalPolicy(
                              sim,
                              { healthcareFunding: Math.min(100, policies.healthcareFunding + 10) },
                              'Fund Public Hospitals & Clinics (+10)'
                            )
                          )
                        }
                        className="min-h-[44px] rounded-xl border border-white/20 p-3 text-left hover:bg-white/10"
                      >
                        <div className="font-bold">Boost Healthcare Clinics (+10)</div>
                        <div className="text-white/60">Funding: {Math.round(policies.healthcareFunding)}/100</div>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {tab === 'cabinet' && (
            <div className="space-y-4 text-xs">
              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3.5 space-y-2.5">
                <div className="font-bold text-sm">🏛️ Register Custom IEC Political Party (R200,000)</div>
                {expPol?.foundedParty ? (
                  <div className="rounded-lg bg-emerald-500/15 border border-emerald-400/35 p-2.5">
                    <div className="font-bold text-emerald-200">
                      Registered Party: {expPol.foundedParty.name} ({expPol.foundedParty.abbr})
                    </div>
                    <div className="text-[11px] text-white/75">
                      Ideology: {expPol.foundedParty.ideology} · Projected Seat Share:{' '}
                      {expPol.foundedParty.seatSharePct}% · Founded Age {expPol.foundedParty.foundedAge}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={partyNameInput}
                        onChange={(e) => setPartyNameInput(e.target.value)}
                        placeholder="Party Name (e.g. Mzansi Future)"
                        className="sm:col-span-2 rounded-lg bg-black/40 border border-white/20 px-2.5 py-2 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={partyAbbrInput}
                        onChange={(e) => setPartyAbbrInput(e.target.value)}
                        placeholder="Abbr (MFP)"
                        className="rounded-lg bg-black/40 border border-white/20 px-2.5 py-2 text-xs text-white uppercase"
                      />
                    </div>
                    <input
                      type="text"
                      value={partyIdeology}
                      onChange={(e) => setPartyIdeology(e.target.value)}
                      placeholder="Ideology & Manifesto"
                      className="w-full rounded-lg bg-black/40 border border-white/20 px-2.5 py-2 text-xs text-white"
                    />
                    <button
                      type="button"
                      disabled={!sim.alive || sim.age < 18}
                      onClick={() =>
                        applyAction(
                          foundPartyAction(sim, {
                            name: partyNameInput,
                            abbr: partyAbbrInput,
                            ideology: partyIdeology,
                          })
                        )
                      }
                      className="w-full min-h-[38px] rounded-xl bg-cyan-400 text-black font-bold disabled:opacity-40"
                    >
                      Register Party with IEC (R200,000)
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-red-400/25 bg-red-500/5 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-sm text-red-200">
                    ⚖️ Constitutional Separation of Powers Guard
                  </div>
                  <span className="font-mono text-[11px] text-amber-300">
                    Strikes: {expPol?.judicialStrikesCount ?? 0} · Impeachment {expPol?.impeachmentRiskPct ?? 0}%
                  </span>
                </div>
                <p className="text-[11px] text-white/70">
                  Executive interference with SARB Monetary Policy, High Court Judges, or CSD Tender Awards is blocked by constitutional checks and triggers impeachment proceedings after repeated strikes.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      ['sarb_monetary', '🏦 Override SARB Rates'],
                      ['high_court_verdict', '⚖️ Pressure High Court'],
                      ['csd_tender_adjudication', '📑 Rig CSD Tenders'],
                    ] as [ProtectedInstitution, string][]
                  ).map(([inst, label]) => (
                    <button
                      key={inst}
                      type="button"
                      onClick={() => {
                        const res = attemptInterferenceAction(sim, inst);
                        setFeedback({ ok: false, msg: res.msg });
                        onUpdateSim(res.state);
                        soundFX.playWarningTone();
                      }}
                      className="rounded-lg border border-red-400/35 bg-red-500/15 hover:bg-red-500/25 px-2.5 py-2 text-[11px] font-bold text-red-100 text-left"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3.5 space-y-2">
                <div className="font-bold text-sm">
                  🗂️ National Cabinet ({CABINET_PORTFOLIOS_20.length} Portfolios)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-56 overflow-y-auto journal-scroll pr-1">
                  {CABINET_PORTFOLIOS_20.map((port) => (
                    <div
                      key={port.id}
                      className="rounded-lg border border-white/10 bg-black/25 px-2.5 py-2 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-bold truncate text-white">
                          {port.emoji} {port.title}
                        </div>
                        <div className="text-[10px] text-white/55 truncate">
                          {port.budgetDomain}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'taxes' && (
            <div className="space-y-3 text-xs">
              <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <Receipt className="w-4 h-4 text-[#FBBF24]" />
                  SARS Tax Compliance Summary
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono tabular-nums pt-1">
                  <div>
                    <div className="text-white/55">Lifetime Taxes Paid</div>
                    <div className="text-base font-bold text-[#FBBF24]">{formatRand(sim.totalTaxesPaid ?? 0)}</div>
                  </div>
                  <div>
                    <div className="text-white/55">VAT Benchmark</div>
                    <div className="text-base font-bold">{Math.round((policies?.vatRate ?? 0.15) * 100)}%</div>
                  </div>
                  <div>
                    <div className="text-white/55">Corporate Rate</div>
                    <div className="text-base font-bold">{Math.round((policies?.corporateTaxRate ?? 0.27) * 100)}%</div>
                  </div>
                </div>
              </div>

              {receipt ? (
                <div className="rounded-xl border border-white/15 p-4 space-y-1.5 font-mono tabular-nums">
                  <div className="font-sans font-bold text-sm">
                    Latest 6-Month IRP5 / Tax Assessment (Age {receipt.age})
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Gross Salary:</span>
                    <span>{formatRand(receipt.grossSalary)}</span>
                  </div>
                  <div className="flex justify-between text-[#F87171]">
                    <span>PAYE Income Tax ({receipt.effectivePayePct}% eff.):</span>
                    <span>-{formatRand(receipt.payeTax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Gross Business Profit:</span>
                    <span>{formatRand(receipt.grossBusinessProfit)}</span>
                  </div>
                  <div className="flex justify-between text-[#F87171]">
                    <span>Corporate Tax ({receipt.corporateRatePct}%):</span>
                    <span>-{formatRand(receipt.businessTax)}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/15 pt-1.5 font-bold">
                    <span>Total Direct Period Tax:</span>
                    <span className="text-[#FBBF24]">{formatRand(receipt.totalTaxPaid)}</span>
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center text-white/55">
                  Earn salary or shop revenue across an Age-Up to generate your SARS assessment receipt.
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
