import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, ChevronRight, Clapperboard, FileText, Landmark, Radio, Sparkles, X } from 'lucide-react';
import {
  CareerHistoryEntry,
  CreateShowPayload,
  ensureScriptwriterState,
  formatRand,
  generateShowTitleSuggestions,
  getScriptwriterRankTitle,
  NfvfPayload,
  PitchPayload,
  SA_BROADCASTERS,
  SA_FILM_FUNDS,
  SA_PRODUCTION_HOUSES,
  SCRIPT_FORMATS,
  SCRIPT_GENRES,
  SCRIPT_LANGUAGES,
  SCRIPT_SETTINGS,
  ScriptFormatId,
  ScriptGenreId,
  ScriptLanguageId,
  ScriptSettingId,
  SimState,
  WriteEpisodePayload,
} from '../game/mylife';

export type ScriptwriterModalKind =
  | 'write_episode'
  | 'create_show'
  | 'develop_script'
  | 'pitch_broadcaster'
  | 'apply_nfvf'
  | 'my_scripts'
  | 'career_history'
  | 'coworkers';

interface ScriptwriterModalsProps {
  sim: SimState;
  modalKind: ScriptwriterModalKind | null;
  onClose: () => void;
  onWriteEpisode: (payload: WriteEpisodePayload) => void;
  onCreateShow: (payload: CreateShowPayload) => void;
  onDevelopScript: (projectId: string, focus: 'research' | 'treatment' | 'pilot' | 'rewrite' | 'notes' | 'table_read') => void;
  onPitchBroadcaster: (payload: PitchPayload) => void;
  onApplyNfvf: (payload: NfvfPayload) => void;
  onSelectCoworker: (index: number) => void;
}

const SCENE_TYPES: WriteEpisodePayload['sceneType'][] = [
  'Cliffhanger',
  'Love',
  'Fight',
  'Funeral',
  'Wedding',
  'Secret Revealed',
];

const SHOW_WORKPLACES = [
  'Assigned Workplace Show (8 PM Drama)',
  'SABC 1 Soapie Writers Room',
  'Mzansi Magic Prime Telenovela',
  'e.tv Daily Drama Desk',
];

const LOGLINES: { label: string; text: string }[] = [
  { label: 'Betrayal & Family Will', text: 'A respected patriarch dies leaving his taxi empire to a hidden outside child.' },
  { label: 'Secret Double Life', text: 'An undercover detective falls in love with the syndicate boss’s sharp-tongued sister.' },
  { label: 'Rise From Nothing', text: 'Three township dreamers gamble everything on one stolen beat to change their bloodline.' },
  { label: 'Church & Corruption', text: 'A charismatic bishop’s megachurch hides dirty municipal tender money behind Sunday hymns.' },
];

export const ScriptwriterModals: React.FC<ScriptwriterModalsProps> = ({
  sim,
  modalKind,
  onClose,
  onWriteEpisode,
  onCreateShow,
  onDevelopScript,
  onPitchBroadcaster,
  onApplyNfvf,
  onSelectCoworker,
}) => {
  const sw = useMemo(() => ensureScriptwriterState(sim), [sim]);

  // Write Episode state
  const [epShow, setEpShow] = useState<string>(SHOW_WORKPLACES[0]);
  const [epScene, setEpScene] = useState<WriteEpisodePayload['sceneType']>('Cliffhanger');

  // Create Show state
  const [format, setFormat] = useState<ScriptFormatId>('Telenovela');
  const [genre, setGenre] = useState<ScriptGenreId>('Township Drama');
  const [language, setLanguage] = useState<ScriptLanguageId>('isiZulu');
  const [setting, setSetting] = useState<ScriptSettingId>('Soweto');
  const suggestedTitles = useMemo(() => generateShowTitleSuggestions(genre, setting), [genre, setting]);
  const [selectedSuggestionIdx, setSelectedSuggestionIdx] = useState(0);
  const [customTitle, setCustomTitle] = useState('');
  const [loglineIdx, setLoglineIdx] = useState(0);

  // Develop / Pitch / NFVF state
  const [selectedProjectId, setSelectedProjectId] = useState<string>(sw.projects[0]?.id ?? '');
  const [developFocus, setDevelopFocus] = useState<'research' | 'treatment' | 'pilot' | 'rewrite' | 'notes' | 'table_read'>('treatment');
  const [broadcasterId, setBroadcasterId] = useState<string>(SA_BROADCASTERS[1].id);
  const [prodHouse, setProdHouse] = useState<string>(SA_PRODUCTION_HOUSES[0]);
  const [fundId, setFundId] = useState<string>(SA_FILM_FUNDS[0].id);

  if (!modalKind) return null;

  const activeProject = sw.projects.find((p) => p.id === selectedProjectId) ?? sw.projects[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Career Action Sheet"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] max-h-[88dvh] overflow-y-auto journal-scroll rounded-[22px] bg-[#14151B] border border-white/15 p-4 text-white shadow-[0_24px_60px_rgba(0,0,0,0.8)] space-y-4"
      >
        {/* CO-WORKERS VERTICAL LIST */}
        {modalKind === 'coworkers' && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div>
                <h3 className="text-base font-bold text-white">Co-workers ({sim.coworkers?.length ?? 0})</h3>
                <p className="text-xs text-white/60">{sim.job?.workplace} — tap someone to interact in Life Log</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-white/10">
              {(sim.coworkers ?? []).length === 0 ? (
                <p className="py-6 text-center text-xs text-white/60">No active co-workers in this role.</p>
              ) : (
                sim.coworkers!.map((cw, idx) => (
                  <button
                    key={`${cw.name}_${idx}`}
                    type="button"
                    onClick={() => onSelectCoworker(idx)}
                    className="w-full min-h-[52px] py-2.5 px-1 flex items-center justify-between gap-3 text-left hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{cw.name}</div>
                      <div className="text-xs text-white/60 truncate">
                        {cw.role} · {cw.personality} · Relationship {cw.relation}%
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/45 shrink-0" />
                  </button>
                ))
              )}
            </div>
          </>
        )}

        {/* 1. WRITE EPISODE SCRIPT */}
        {modalKind === 'write_episode' && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-400" />
                <div>
                  <h3 className="text-base font-bold">Write Episode Script</h3>
                  <p className="text-xs text-white/60">Pick show & scene beat, then write inside Life Log</p>
                </div>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/55 mb-1.5">1. Show / Workplace</div>
                <div className="divide-y divide-white/10 border border-white/10 rounded-xl overflow-hidden">
                  {[
                    ...sw.projects.filter((p) => p.dealStatus === 'Full Series' || p.dealStatus === 'Commissioned Pilot').map((p) => `${p.title} (${p.broadcaster ?? 'Original'})`),
                    ...SHOW_WORKPLACES,
                  ].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setEpShow(s)}
                      className={`w-full min-h-[42px] px-3 py-2 text-left text-xs font-medium flex items-center justify-between ${
                        epShow === s ? 'bg-sky-500/20 text-sky-200 font-bold' : 'bg-white/[0.03] text-white/80 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="truncate">{s}</span>
                      {epShow === s && <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/55 mb-1.5">2. Scene Type</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SCENE_TYPES.map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      onClick={() => setEpScene(sc)}
                      className={`min-h-[40px] rounded-xl border px-2.5 text-xs font-semibold transition-colors ${
                        epScene === sc
                          ? 'bg-sky-500/25 border-sky-400 text-white'
                          : 'bg-white/[0.04] border-white/10 text-white/75 hover:bg-white/[0.08]'
                      }`}
                    >
                      {sc}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onWriteEpisode({ showName: epShow, sceneType: epScene })}
                className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white"
              >
                Write Episode & Go to Life Log
              </button>
            </div>
          </>
        )}

        {/* 2. CREATE SCRIPT / NEW SHOW (STEP-BY-STEP PICKER) */}
        {modalKind === 'create_show' && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <div>
                  <h3 className="text-base font-bold">Create Script / New Show</h3>
                  <p className="text-xs text-white/60">Step-by-step SA concept builder — saved permanently</p>
                </div>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="text-[11px] font-bold text-white/60">Format</span>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value as ScriptFormatId)}
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                  >
                    {SCRIPT_FORMATS.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] font-bold text-white/60">Genre</span>
                  <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value as ScriptGenreId)}
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                  >
                    {SCRIPT_GENRES.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] font-bold text-white/60">Language</span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as ScriptLanguageId)}
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                  >
                    {SCRIPT_LANGUAGES.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] font-bold text-white/60">Setting</span>
                  <select
                    value={setting}
                    onChange={(e) => setSetting(e.target.value as ScriptSettingId)}
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                  >
                    {SCRIPT_SETTINGS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div>
                <div className="text-[11px] font-bold text-white/60 mb-1.5">Pick Generated Title (or type below)</div>
                <div className="space-y-1.5">
                  {suggestedTitles.map((t, idx) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setSelectedSuggestionIdx(idx);
                        setCustomTitle('');
                      }}
                      className={`w-full min-h-[38px] rounded-xl border px-3 text-left font-semibold flex items-center justify-between ${
                        !customTitle.trim() && selectedSuggestionIdx === idx
                          ? 'bg-amber-500/20 border-amber-400 text-amber-100'
                          : 'bg-white/[0.04] border-white/10 text-white/80'
                      }`}
                    >
                      <span>{t}</span>
                      {!customTitle.trim() && selectedSuggestionIdx === idx && <CheckCircle2 className="w-4 h-4 text-amber-300" />}
                    </button>
                  ))}
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Optional custom title..."
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-3 text-white placeholder:text-white/40"
                  />
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-white/60 mb-1">Logline Hook</div>
                <select
                  value={loglineIdx}
                  onChange={(e) => setLoglineIdx(Number(e.target.value))}
                  className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                >
                  {LOGLINES.map((ll, i) => (
                    <option key={ll.label} value={i}>{ll.label}: {ll.text}</option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() =>
                  onCreateShow({
                    title: customTitle.trim() || suggestedTitles[selectedSuggestionIdx] || suggestedTitles[0],
                    format,
                    genre,
                    language,
                    setting,
                    logline: LOGLINES[loglineIdx]?.text ?? LOGLINES[0].text,
                  })
                }
                className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white"
              >
                Create Project (Idea 10%) & Go to Life Log
              </button>
            </div>
          </>
        )}

        {/* 3. DEVELOP SCRIPT */}
        {modalKind === 'develop_script' && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div>
                <h3 className="text-base font-bold">Develop Script</h3>
                <p className="text-xs text-white/60">Idea 10% → Treatment 30% → Pilot 60% → Full Script 100%</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            {sw.projects.length === 0 ? (
              <div className="py-5 text-center space-y-2">
                <p className="text-xs text-white/70">No scripts saved yet. Use "Create Script / New Show" first!</p>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div>
                  <div className="text-[11px] font-bold text-white/60 mb-1">Select Project</div>
                  <select
                    value={activeProject?.id ?? ''}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                  >
                    {sw.projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.stage} · {p.statusPct}%)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="text-[11px] font-bold text-white/60 mb-1.5">Development Step</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { id: 'research', label: 'Research & Field Notes' },
                      { id: 'treatment', label: 'Write Treatment' },
                      { id: 'pilot', label: 'Write Pilot Script' },
                      { id: 'rewrite', label: 'Rewrite Draft' },
                      { id: 'notes', label: 'Script Editor Notes' },
                      { id: 'table_read', label: 'Table Read w/ Actors' },
                    ].map((step) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setDevelopFocus(step.id as any)}
                        className={`min-h-[40px] rounded-xl border px-2.5 text-left font-semibold ${
                          developFocus === step.id
                            ? 'bg-sky-500/25 border-sky-400 text-white'
                            : 'bg-white/[0.04] border-white/10 text-white/75'
                        }`}
                      >
                        {step.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => activeProject && onDevelopScript(activeProject.id, developFocus)}
                  className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white"
                >
                  Advance Draft & Go to Life Log
                </button>
              </div>
            )}
          </>
        )}

        {/* 4. PITCH TO BROADCASTER / PRODUCTION HOUSE */}
        {modalKind === 'pitch_broadcaster' && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-400" />
                <div>
                  <h3 className="text-base font-bold">Pitch to Broadcaster</h3>
                  <p className="text-xs text-white/60">Ranked from Community TV up to Netflix SA & Amazon</p>
                </div>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            {sw.projects.length === 0 ? (
              <p className="py-5 text-center text-xs text-white/70">Create a project first before pitching broadcasters!</p>
            ) : (
              <div className="space-y-3 text-xs">
                <label className="block space-y-1">
                  <span className="text-[11px] font-bold text-white/60">Script to Pitch</span>
                  <select
                    value={activeProject?.id ?? ''}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                  >
                    {sw.projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.stage} {p.statusPct}% · Quality {p.qualityPct}%)
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-bold text-white/60">Production House Partner</span>
                  <select
                    value={prodHouse}
                    onChange={(e) => setProdHouse(e.target.value)}
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                  >
                    {SA_PRODUCTION_HOUSES.map((ph) => (
                      <option key={ph} value={ph}>{ph}</option>
                    ))}
                  </select>
                </label>

                <div>
                  <div className="text-[11px] font-bold text-white/60 mb-1">Broadcaster (Difficulty Order)</div>
                  <div className="max-h-48 overflow-y-auto divide-y divide-white/10 border border-white/10 rounded-xl">
                    {SA_BROADCASTERS.map((b) => {
                      const blacklisted = sw.blacklistedBroadcasters.includes(b.name);
                      return (
                        <button
                          key={b.id}
                          type="button"
                          disabled={blacklisted}
                          onClick={() => setBroadcasterId(b.id)}
                          className={`w-full min-h-[44px] px-3 py-2 text-left flex items-center justify-between ${
                            blacklisted
                              ? 'opacity-40 cursor-not-allowed'
                              : broadcasterId === b.id
                              ? 'bg-emerald-500/20 text-emerald-100'
                              : 'hover:bg-white/[0.04]'
                          }`}
                        >
                          <div>
                            <div className="font-semibold">{b.name} {blacklisted ? '(Blacklisted)' : ''}</div>
                            <div className="text-[11px] text-white/60 tabular-nums">
                              {b.tierLabel} · Full Series {formatRand(b.commissionFee)} · Reach {b.audienceReachM}M
                            </div>
                          </div>
                          {broadcasterId === b.id && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => activeProject && onPitchBroadcaster({ projectId: activeProject.id, broadcasterId, prodHouse })}
                  className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white"
                >
                  Enter Pitch Boardroom & Go to Life Log
                </button>
              </div>
            )}
          </>
        )}

        {/* 5. APPLY NFVF & FILM FUNDING */}
        {modalKind === 'apply_nfvf' && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Landmark className="w-4 h-4 text-amber-400" />
                <div>
                  <h3 className="text-base font-bold">NFVF & SA Film Funding</h3>
                  <p className="text-xs text-white/60">NFVF, DTIC Rebates & Provincial Commissions</p>
                </div>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            {sw.projects.length === 0 ? (
              <p className="py-5 text-center text-xs text-white/70">Create a project first before applying for film funding!</p>
            ) : (
              <div className="space-y-3 text-xs">
                <label className="block space-y-1">
                  <span className="text-[11px] font-bold text-white/60">Project Application</span>
                  <select
                    value={activeProject?.id ?? ''}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className="w-full h-10 rounded-xl bg-[#1D202A] border border-white/15 px-2.5 text-white"
                  >
                    {sw.projects.map((p) => (
                      <option key={p.id} value={p.id}>{p.title} ({p.stage} {p.statusPct}%)</option>
                    ))}
                  </select>
                </label>

                {activeProject && (
                  <div className="border-y border-white/10 py-2 text-[11px] text-white/75 flex flex-wrap gap-x-3 gap-y-1">
                    <span>✓ Synopsis</span>
                    <span>{activeProject.statusPct >= 30 ? '✓' : '○'} Treatment (30%+)</span>
                    <span>✓ Writer CV</span>
                    <span>✓ Budget Plan</span>
                    <span>✓ Chain of Title</span>
                  </div>
                )}

                <div className="max-h-48 overflow-y-auto divide-y divide-white/10 border border-white/10 rounded-xl">
                  {SA_FILM_FUNDS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFundId(f.id)}
                      className={`w-full min-h-[44px] px-3 py-2 text-left flex items-center justify-between ${
                        fundId === f.id ? 'bg-amber-500/20 text-amber-100' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{f.name}</div>
                        <div className="text-[11px] text-white/60 tabular-nums">
                          {f.category} · {formatRand(f.minAmt)} – {formatRand(f.maxAmt)}
                        </div>
                      </div>
                      {fundId === f.id && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => activeProject && onApplyNfvf({ projectId: activeProject.id, fundId })}
                  className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white"
                >
                  Submit Dossier & Go to Life Log
                </button>
              </div>
            )}
          </>
        )}

        {/* 6. MY SCRIPTS & SHOWS (PERSISTENT FILMOGRAPHY) */}
        {modalKind === 'my_scripts' && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Clapperboard className="w-4 h-4 text-sky-400" />
                <div>
                  <h3 className="text-base font-bold">My Scripts & Shows</h3>
                  <p className="text-xs text-white/60 tabular-nums">
                    Rank {sw.rankIndex}/10: {getScriptwriterRankTitle(sw)} · {sw.projects.length} projects · {sw.awardsWon.length} awards
                  </p>
                </div>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            {sw.awardsWon.length > 0 && (
              <div className="border-b border-white/10 pb-2.5 text-xs space-y-1">
                <div className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" /> Awards Cabinet
                </div>
                <div className="text-white/80 leading-relaxed">{sw.awardsWon.join(' · ')}</div>
              </div>
            )}

            <div className="divide-y divide-white/10">
              {sw.projects.length === 0 ? (
                <p className="py-6 text-center text-xs text-white/60">
                  No original scripts yet. Use "Create Script / New Show" to build your catalog!
                </p>
              ) : (
                sw.projects.map((p) => (
                  <div key={p.id} className="py-3 space-y-1 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-white">{p.title}</span>
                      <span className="font-mono text-[11px] font-bold text-sky-300 tabular-nums">{p.stage} ({p.statusPct}%)</span>
                    </div>
                    <div className="text-white/65">
                      {p.format} · {p.genre} · {p.language} · {p.setting}
                    </div>
                    <div className="text-white/80 italic">&ldquo;{p.logline}&rdquo;</div>
                    <div className="text-[11px] text-white/70 tabular-nums pt-0.5">
                      Broadcaster: <span className="text-white">{p.broadcaster ?? 'Unpitched'}</span>
                      {p.prodHouse ? ` · ${p.prodHouse}` : ''} · Deal: <span className="text-emerald-300">{p.dealStatus}</span>
                    </div>
                    <div className="text-[11px] text-white/70 tabular-nums">
                      Eps: {p.episodes} · Ratings: {p.ratingsPct}% · Audience: {p.audienceMillions}M · Revenue: {formatRand(p.revenue)}
                    </div>
                    {p.awards.length > 0 && (
                      <div className="text-[11px] text-amber-300">🏆 {p.awards.join(', ')}</div>
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* 7. CAREER HISTORY */}
        {modalKind === 'career_history' && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div>
                <h3 className="text-base font-bold">Career History & Filmography</h3>
                <p className="text-xs text-white/60">Your saved record across every job in this life</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-white/10">
              {(sim.careerHistory ?? []).length === 0 ? (
                <p className="py-6 text-center text-xs text-white/60">No past jobs archived yet.</p>
              ) : (
                (sim.careerHistory ?? []).map((h: CareerHistoryEntry) => (
                  <div key={h.id} className="py-3 text-xs space-y-0.5">
                    <div className="font-bold text-sm text-white">{h.rankTitle}</div>
                    <div className="text-white/65">{h.workplace} · {h.sector} · Left Age {h.leftAge}</div>
                    <div className="text-white/75 tabular-nums">
                      Peak {formatRand(h.peakSalary)}/mo · {h.yearsWorked} yrs · Promotions {h.promotions}
                      {h.projectsCount > 0 ? ` · ${h.projectsCount} projects · ${h.awardsWon} awards` : ''}
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
