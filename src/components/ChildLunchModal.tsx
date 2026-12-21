import React, { useState } from 'react';
import { Code2, Copy, Sandwich, Sparkles } from 'lucide-react';
import {
  ChildLunchChoiceId,
  ChildLunchPromptState,
  formatRand,
} from '../game/mylife';
import {
  buildChildLunchExportJson,
  buildChildLunchPythonCode,
  downloadTextFile,
} from '../game/prisonExportPack';

interface ChildLunchModalProps {
  prompt: ChildLunchPromptState;
  currentMoney: number;
  onChoose: (choiceId: ChildLunchChoiceId) => void;
}

export const ChildLunchModal: React.FC<ChildLunchModalProps> = ({
  prompt,
  currentMoney,
  onChoose,
}) => {
  const [codeTab, setCodeTab] = useState<'none' | 'json' | 'python'>('none');
  const [copied, setCopied] = useState(false);

  const codeText =
    codeTab === 'json'
      ? buildChildLunchExportJson()
      : codeTab === 'python'
      ? buildChildLunchPythonCode()
      : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="School Term Lunch Money"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60"
    >
      <div className="w-[88%] max-w-[340px] max-h-[60dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl overflow-hidden flex flex-col">
        <div className="h-[46px] px-3 shrink-0 bg-[#0A1931] text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Sandwich className="w-4 h-4 text-[#FFD700] shrink-0" />
            <div className="min-w-0 leading-tight">
              <div className="text-[10px] font-bold uppercase text-white/75 truncate">
                Age {prompt.age} · Term Lunch
              </div>
              <h2 className="text-[13px] font-bold text-white truncate">
                Lunch Money: {formatRand(prompt.lunchAmount)}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCodeTab((c) => (c === 'none' ? 'json' : 'none'))}
            className="rounded-full bg-white/15 hover:bg-white/25 px-2 py-0.5 text-[9.5px] font-bold text-white flex items-center gap-1 shrink-0"
          >
            <Code2 className="w-2.5 h-2.5" />
            {codeTab === 'none' ? 'Code' : 'Back'}
          </button>
        </div>

        {codeTab !== 'none' ? (
          <div className="p-3 space-y-2 overflow-y-auto bg-white">
            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setCodeTab('json')}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    codeTab === 'json' ? 'bg-[#0A1931] text-white' : 'bg-[#E5E7EB] text-[#111827]'
                  }`}
                >
                  JSON
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTab('python')}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    codeTab === 'python' ? 'bg-[#0A1931] text-white' : 'bg-[#E5E7EB] text-[#111827]'
                  }`}
                >
                  Python
                </button>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-2 py-0.5 rounded-full bg-[#22C55E] text-white text-[11px] font-bold flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      codeTab === 'json' ? 'child_lunch_system.json' : 'child_lunch_system.py',
                      codeText
                    )
                  }
                  className="px-2 py-0.5 rounded-full bg-[#0A1931] text-white text-[11px] font-bold"
                >
                  Save
                </button>
              </div>
            </div>
            <textarea
              readOnly
              value={codeText}
              className="w-full h-44 rounded-[8px] bg-slate-900 border border-[#E5E7EB] p-2 font-mono text-[10px] text-[#22C55E] resize-none focus:outline-none"
            />
          </div>
        ) : (
          <div className="p-3 space-y-2 overflow-y-auto journal-scroll bg-white text-[#000000]">
            <div className="flex items-center justify-between text-[11px] text-[#111827]">
              <span>Saved Cash: <strong className="text-[#16A34A]">{formatRand(currentMoney)}</strong></span>
              <span className="text-[#0A1931] font-bold">{prompt.classLabel}</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => onChoose('spend_lunch')}
                className="w-full h-[44px] text-left rounded-[8px] bg-[#22C55E] hover:bg-[#16A34A] text-white px-2.5 flex flex-col justify-center transition"
              >
                <div className="text-[12px] font-bold leading-tight">🥪 Spend on Lunch</div>
                <div className="text-[10px] text-white/90 leading-tight truncate">Health +5 · Spend {formatRand(prompt.lunchAmount)}</div>
              </button>

              <button
                type="button"
                onClick={() => onChoose('save_it')}
                className="w-full h-[44px] text-left rounded-[8px] bg-[#0A1931] hover:bg-[#0F2340] text-white px-2.5 flex flex-col justify-center transition"
              >
                <div className="text-[12px] font-bold leading-tight">🐷 Save It</div>
                <div className="text-[10px] text-white/85 leading-tight truncate">+{formatRand(prompt.lunchAmount)} saved · Health -2</div>
              </button>

              <button
                type="button"
                onClick={() => onChoose('buy_sweets')}
                className="w-full h-[44px] text-left rounded-[8px] bg-[#0A1931] hover:bg-[#0F2340] text-white px-2.5 flex flex-col justify-center transition"
              >
                <div className="text-[12px] font-bold leading-tight">🍬 Buy Sweets &amp; Chips</div>
                <div className="text-[10px] text-white/85 leading-tight truncate">Happiness +10 · Health -3</div>
              </button>

              <button
                type="button"
                onClick={() => onChoose('share_friend')}
                className="w-full h-[44px] text-left rounded-[8px] bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] px-2.5 flex flex-col justify-center transition"
              >
                <div className="text-[12px] font-bold leading-tight">🤝 Share With Friend</div>
                <div className="text-[10px] text-[#374151] leading-tight truncate">Relationship +10 · Spend {formatRand(prompt.lunchAmount)}</div>
              </button>
            </div>

            <div className="flex items-center gap-1 text-[9.5px] text-slate-500">
              <Sparkles className="w-2.5 h-2.5 text-[#0A1931] shrink-0" />
              <span className="truncate">Repeats until next check (17m). Stops at Age 14.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
