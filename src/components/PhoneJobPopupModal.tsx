import React from 'react';
import type { PendingPhoneJobPopup } from '../game/phoneJobsAndCareers';

interface PhoneJobPopupModalProps {
  popup: PendingPhoneJobPopup;
  onInterviewAction: (action: 'attend' | 'decline' | 'reschedule') => void;
  onAnswerQuestion: (choiceId: string) => void;
  onOfferDecision: (accept: boolean) => void;
  onRecordDealDecision: (action: 'accept' | 'decline' | 'negotiate') => void;
  onOrdinationDecision: (accept: boolean) => void;
  onDismiss: () => void;
}

export const PhoneJobPopupModal: React.FC<PhoneJobPopupModalProps> = ({
  popup,
  onInterviewAction,
  onAnswerQuestion,
  onOfferDecision,
  onRecordDealDecision,
  onOrdinationDecision,
  onDismiss,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={popup.title}
      className="fixed inset-0 z-[10070] flex items-center justify-center p-4 bg-black/65"
    >
      <div className="w-[90%] max-w-[340px] max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white text-[#111827] p-4 shadow-xl text-center space-y-3 break-words">
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#0B5FA5]">
          {popup.kind === 'record_deal'
            ? 'Music Career'
            : popup.kind === 'ordination'
            ? 'Ministry'
            : 'Phone Job Search'}
        </div>
        <div className="text-4xl leading-none">
          {popup.kind === 'offer'
            ? '🎉'
            : popup.kind === 'rejected' || popup.kind === 'cancelled'
            ? '📩'
            : popup.kind === 'record_deal'
            ? '🎤'
            : popup.kind === 'ordination'
            ? '⛪'
            : '💼'}
        </div>
        <h3 className="text-[17px] font-bold leading-tight">{popup.title}</h3>
        <div className="text-[12px] font-bold text-[#0B5FA5]">
          {popup.company} · {popup.jobTitle}
        </div>
        <p className="text-[13px] text-[#374151] leading-relaxed">{popup.body}</p>

        {popup.kind === 'interview_invite' && (
          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() => onInterviewAction('attend')}
              className="w-full min-h-[44px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13.5px] font-bold"
            >
              Attend Interview
            </button>
            <button
              type="button"
              onClick={() => onInterviewAction('reschedule')}
              className="w-full min-h-[42px] rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-bold"
            >
              Ask to Reschedule
            </button>
            <button
              type="button"
              onClick={() => onInterviewAction('decline')}
              className="w-full min-h-[40px] rounded-[10px] border border-slate-300 text-slate-700 text-[13px] font-bold"
            >
              Decline
            </button>
          </div>
        )}

        {popup.kind === 'interview_question' && (
          <div className="flex flex-col gap-2 pt-1">
            {popup.question && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-[12.5px] font-semibold text-left">
                “{popup.question}”
              </div>
            )}
            {(popup.choices ?? []).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onAnswerQuestion(c.id)}
                className="w-full min-h-[44px] rounded-[10px] bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-[12.5px] font-bold px-3 text-left"
              >
                {c.label}
              </button>
            ))}
          </div>
        )}

        {popup.kind === 'offer' && (
          <div className="space-y-2.5 pt-1">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-[12px]">
              <div className="font-black text-emerald-800 text-sm">
                R{(popup.monthlySalary ?? 0).toLocaleString('en-ZA')}/month
              </div>
              <div className="text-emerald-700">Start: {popup.startDate ?? 'Next month'}</div>
            </div>
            <button
              type="button"
              onClick={() => onOfferDecision(true)}
              className="w-full min-h-[46px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[14px] font-bold"
            >
              Accept Offer
            </button>
            <button
              type="button"
              onClick={() => onOfferDecision(false)}
              className="w-full min-h-[42px] rounded-[10px] border border-slate-300 text-slate-700 text-[13px] font-bold"
            >
              Decline Offer
            </button>
          </div>
        )}

        {popup.kind === 'record_deal' && (
          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() => onRecordDealDecision('accept')}
              className="w-full min-h-[46px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13.5px] font-bold"
            >
              Accept Record Deal
            </button>
            <button
              type="button"
              onClick={() => onRecordDealDecision('negotiate')}
              className="w-full min-h-[42px] rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-bold"
            >
              Negotiate Higher Pay
            </button>
            <button
              type="button"
              onClick={() => onRecordDealDecision('decline')}
              className="w-full min-h-[40px] rounded-[10px] border border-slate-300 text-slate-700 text-[13px] font-bold"
            >
              Decline
            </button>
          </div>
        )}

        {popup.kind === 'ordination' && (
          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() => onOrdinationDecision(true)}
              className="w-full min-h-[46px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13.5px] font-bold"
            >
              Accept Ordination
            </button>
            <button
              type="button"
              onClick={() => onOrdinationDecision(false)}
              className="w-full min-h-[40px] rounded-[10px] border border-slate-300 text-slate-700 text-[13px] font-bold"
            >
              Not Yet
            </button>
          </div>
        )}

        {(popup.kind === 'rejected' || popup.kind === 'cancelled') && (
          <button
            type="button"
            onClick={onDismiss}
            className="w-full min-h-[44px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[14px] font-bold"
          >
            OK
          </button>
        )}
      </div>
    </div>
  );
};
