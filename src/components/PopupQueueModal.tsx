import React from 'react';
import type { QueuedPopupItem } from '../game/integrationSystems';

interface PopupQueueModalProps {
  popup: QueuedPopupItem;
  onChoose: (choiceId: string) => void;
  onOk: () => void;
}

export const PopupQueueModal: React.FC<PopupQueueModalProps> = ({
  popup,
  onChoose,
  onOk,
}) => {
  if (popup.type === 'toast') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={popup.title}
        onClick={onOk}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50"
      >
        <div className="w-[84%] max-w-[300px] max-h-[85dvh] overflow-y-auto rounded-[16px] bg-white text-[#111827] p-4 shadow-xl text-center space-y-1.5 break-words">
          <div className="text-3xl leading-none">{popup.emoji}</div>
          <div className="text-[17px] font-bold">{popup.title}</div>
          <p className="text-[13px] text-[#374151] leading-snug">{popup.body}</p>
          <p className="text-[10.5px] text-[#9CA3AF] pt-1">Tap anywhere to continue</p>
        </div>
      </div>
    );
  }

  if (popup.type === 'info') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={popup.title}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60"
      >
        <div className="w-[90%] max-w-[340px] max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white text-[#111827] p-4 shadow-xl text-center space-y-3 break-words">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#0B5FA5]">
            {popup.category}
          </div>
          <div className="text-4xl leading-none">{popup.emoji}</div>
          <h3 className="text-[17px] font-bold leading-tight">{popup.title}</h3>
          <p className="text-[13.5px] text-[#374151] leading-relaxed">{popup.body}</p>
          <button
            type="button"
            onClick={onOk}
            className="w-full h-[46px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] active:scale-[0.98] text-white text-[14px] font-bold"
          >
            OK
          </button>
        </div>
      </div>
    );
  }

  // Type A: Choice Event (no X button so player must choose one option)
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={popup.title}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/65"
    >
      <div className="w-[92%] max-w-[350px] max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white text-[#111827] p-4 shadow-xl space-y-3 text-center break-words">
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#0B5FA5]">
          {popup.category}
        </div>
        <div className="text-3xl leading-none">{popup.emoji}</div>
        <h3 className="text-[17px] font-bold leading-tight">{popup.title}</h3>
        <p className="text-[13px] text-[#374151] leading-relaxed">{popup.body}</p>
        <div className="flex flex-col gap-2 pt-1">
          {(popup.choices ?? []).map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChoose(choice.id)}
              className="w-full min-h-[44px] px-3 py-2 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[13.5px] font-bold leading-snug"
            >
              {choice.label}
            </button>
          ))}
        </div>
        {popup.allowSurprise && (popup.choices?.length ?? 0) > 1 && (
          <button
            type="button"
            onClick={() => onChoose('__surprise__')}
            className="text-[12px] font-semibold text-[#0B5FA5] underline underline-offset-2 pt-0.5"
          >
            Surprise me!
          </button>
        )}
      </div>
    </div>
  );
};
