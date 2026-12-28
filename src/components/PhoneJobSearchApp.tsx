import React, { useMemo, useState } from 'react';
import { ChevronLeft, Search } from 'lucide-react';
import {
  countActivePhoneApplications,
  getEstimatedExperienceYears,
  getListingLockReason,
  MAX_ACTIVE_PHONE_APPLICATIONS,
  PHONE_JOB_CATEGORIES,
  PHONE_JOB_LISTINGS,
  PhoneJobCategory,
  PhoneJobListing,
} from '../game/phoneJobsAndCareers';
import type { SimState } from '../game/mylife';

interface PhoneJobSearchAppProps {
  sim: SimState;
  onApply: (listingId: string) => { ok: boolean; msg: string };
  onReviewReadyApp?: () => void;
  onBack: () => void;
}

export const PhoneJobSearchApp: React.FC<PhoneJobSearchAppProps> = ({
  sim,
  onApply,
  onReviewReadyApp,
  onBack,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'ALL' | PhoneJobCategory>('ALL');
  const [tab, setTab] = useState<'BROWSE' | 'APPLICATIONS'>('BROWSE');
  const [confirmListing, setConfirmListing] = useState<PhoneJobListing | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeCount = countActivePhoneApplications(sim);
  const expYears = getEstimatedExperienceYears(sim);
  const apps = sim.phoneJobApps ?? [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PHONE_JOB_LISTINGS.filter((item) => {
      if (category !== 'ALL' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.company.toLowerCase().includes(q) ||
        item.jobTitle.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="flex-1 flex flex-col bg-[#F3F4F6] text-[#111827] overflow-hidden">
      {/* Header */}
      <div className="shrink-0 bg-[#1E3A8A] text-white px-3 py-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Phone Home"
          className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-black leading-tight truncate">Job Search · Careers</div>
          <div className="text-[10px] text-blue-100 truncate">
            Degree &amp; Professional Firms · Exp: {expYears} yr{expYears === 1 ? '' : 's'}
          </div>
        </div>
        <div className="text-[10px] font-bold bg-white/15 px-2 py-1 rounded-full shrink-0 tabular-nums">
          {activeCount}/{MAX_ACTIVE_PHONE_APPLICATIONS}
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="shrink-0 grid grid-cols-2 bg-white border-b border-slate-200 text-xs font-bold">
        <button
          type="button"
          onClick={() => setTab('BROWSE')}
          className={`py-2.5 border-b-2 ${
            tab === 'BROWSE' ? 'border-[#1E3A8A] text-[#1E3A8A]' : 'border-transparent text-slate-500'
          }`}
        >
          Browse Firms ({PHONE_JOB_LISTINGS.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('APPLICATIONS')}
          className={`py-2.5 border-b-2 ${
            tab === 'APPLICATIONS' ? 'border-[#1E3A8A] text-[#1E3A8A]' : 'border-transparent text-slate-500'
          }`}
        >
          My Apps ({apps.length})
        </button>
      </div>

      {sim.job && (
        <div className="shrink-0 mx-2.5 mt-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px]">
          <div className="font-bold text-emerald-900">
            Current: {sim.job.title}
          </div>
          <div className="text-emerald-700 truncate">
            {sim.job.workplace ?? 'Employed'} · R{sim.job.monthlySalary.toLocaleString('en-ZA')}/mo (You can apply elsewhere without quitting first.)
          </div>
        </div>
      )}

      {feedback && (
        <div className="shrink-0 mx-2.5 mt-2 rounded-lg bg-[#0A1931] text-white px-3 py-2 text-[11px] flex items-center justify-between gap-2">
          <span className="leading-snug">{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-[#FACC15] font-bold shrink-0"
          >
            OK
          </button>
        </div>
      )}

      {tab === 'BROWSE' ? (
        <>
          <div className="shrink-0 px-2.5 pt-2 space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search firm, job, or city..."
                className="w-full rounded-xl bg-white border border-slate-200 pl-8 pr-3 py-2 text-xs text-[#111827] placeholder:text-slate-400"
              />
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1.5">
              {(['ALL', ...PHONE_JOB_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap shrink-0 ${
                    category === cat
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-white border border-slate-200 text-slate-600'
                  }`}
                >
                  {cat === 'ALL' ? 'All' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-2.5 pb-4 space-y-2">
            {filtered.map((listing) => {
              const lockReason = getListingLockReason(sim, listing);
              const locked = Boolean(lockReason);
              return (
                <div
                  key={listing.id}
                  className={`rounded-xl border p-2.5 space-y-1.5 ${
                    locked ? 'bg-slate-50 border-slate-200' : 'bg-white border-blue-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-black text-[#111827] leading-tight">
                        {listing.jobTitle}
                      </div>
                      <div className="text-[11px] font-semibold text-[#0B5FA5] truncate">
                        {listing.company}
                      </div>
                      <div className="text-[10.5px] text-slate-500">
                        {listing.city} · {listing.category} · {listing.closingVibe}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[12px] font-mono font-black text-emerald-700 tabular-nums">
                        R{listing.monthlySalary.toLocaleString('en-ZA')}/mo
                      </div>
                      <div className="text-[9.5px] text-slate-500">
                        Age {listing.minAge}+ · {listing.minExperienceYears === 0 ? 'Entry' : `${listing.minExperienceYears}+ yr exp`}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    {locked ? (
                      <span className="text-[10.5px] font-bold text-rose-600 leading-tight">
                        🔒 {lockReason}
                      </span>
                    ) : (
                      <span className="text-[10.5px] font-semibold text-emerald-700">
                        ✅ Meets requirements
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={locked}
                      onClick={() => setConfirmListing(listing)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 ${
                        locked
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-[#22C55E] hover:bg-[#16A34A] text-white'
                      }`}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="flex-1 overflow-y-auto px-2.5 py-2 space-y-2">
          {apps.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              No phone job applications yet. Browse firms and tap Apply!
            </div>
          ) : (
            [...apps].reverse().map((app) => (
              <div key={app.id} className="rounded-xl bg-white border border-slate-200 p-2.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-black truncate">{app.jobTitle}</div>
                    <div className="text-[11px] text-[#0B5FA5] truncate">{app.company}</div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0 ${
                      app.status === 'accepted'
                        ? 'bg-emerald-100 text-emerald-800'
                        : app.status === 'offer_pending'
                        ? 'bg-blue-100 text-blue-800'
                        : app.status === 'rejected' || app.status === 'cancelled'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {app.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-[10.5px] text-slate-500">
                  {app.city} · R{app.monthlySalary.toLocaleString('en-ZA')}/mo
                </div>
                {app.rejectionReason && (
                  <div className="text-[10.5px] text-rose-600">{app.rejectionReason}</div>
                )}
                {(app.status === 'sent' || app.status === 'interview_invited' || app.status === 'offer_pending') &&
                  onReviewReadyApp && (
                    <button
                      type="button"
                      onClick={onReviewReadyApp}
                      className="w-full mt-1 py-1.5 rounded-lg bg-[#1E3A8A] text-white text-[11px] font-bold"
                    >
                      Check Application Status
                    </button>
                  )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Confirm Apply Popup */}
      {confirmListing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[10060] flex items-center justify-center p-4 bg-black/70"
        >
          <div className="w-[90%] max-w-[320px] rounded-[16px] bg-white text-[#111827] p-4 shadow-xl text-center space-y-3">
            <div className="text-3xl leading-none">📨</div>
            <h3 className="text-[16px] font-bold">Confirm Application</h3>
            <p className="text-[13px] text-[#374151] leading-snug">
              Apply to <strong>{confirmListing.company}</strong> as <strong>{confirmListing.jobTitle}</strong>?
            </p>
            <div className="text-[11px] text-slate-500">
              {confirmListing.city} · R{confirmListing.monthlySalary.toLocaleString('en-ZA')}/mo
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmListing(null)}
                className="flex-1 h-[42px] rounded-[10px] border border-slate-300 text-[13px] font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const res = onApply(confirmListing.id);
                  setConfirmListing(null);
                  setFeedback(res.msg);
                  if (res.ok) setTab('APPLICATIONS');
                }}
                className="flex-1 h-[42px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13px] font-bold"
              >
                Yes, Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
