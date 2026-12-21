import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Gender } from '../game/mylife';

interface AttackScreenModalProps {
  targetName: string;
  targetGender: Gender;
  reason: string;
  onExecuteAttack: (move: string, targetPart: string) => { title: string; msg: string; tone: 'good' | 'bad' };
  onClose: () => void;
}

const MOVES = ['Pound', 'Uppercut', 'Roundhouse Kick', 'Headbutt', 'Slap'];
const TARGETS = [
  'Her finger',
  'His nose',
  'Her shin',
  'His stomach',
  'Her ear',
  'His jaw',
];

export const AttackScreenModal: React.FC<AttackScreenModalProps> = ({
  targetName,
  targetGender,
  reason,
  onExecuteAttack,
  onClose,
}) => {
  const [move, setMove] = useState('Pound');
  const [targetPart, setTargetPart] = useState(
    targetGender === 'Female' ? 'Her finger' : 'His nose'
  );
  const [result, setResult] = useState<{ title: string; msg: string; tone: 'good' | 'bad' } | null>(null);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Attack Classmate"
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-[350px] rounded-2xl bg-white text-[#111827] shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#0B2B53] text-white px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-black uppercase tracking-wide">⚔️ Attack {targetName}</span>
          <span className="text-xs font-bold text-white/80">School Scrap</span>
        </div>

        <div className="p-4 space-y-4">
          {!result ? (
            <>
              <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                {reason}. Choose how you want to strike {targetName}:
              </p>

              <div className="space-y-3">
                <label className="block space-y-1">
                  <span className="text-xs font-extrabold text-slate-800">Pick your move:</span>
                  <select
                    value={move}
                    onChange={(e) => setMove(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    {MOVES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-extrabold text-slate-800">Pick your target:</span>
                  <select
                    value={targetPart}
                    onChange={(e) => setTargetPart(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    {TARGETS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <button
                type="button"
                onClick={() => {
                  const res = onExecuteAttack(move, targetPart);
                  setResult(res);
                }}
                className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-black tracking-wide shadow-md active:scale-[0.98] transition-all"
              >
                Attack
              </button>
            </>
          ) : (
            <div className="space-y-3 text-center py-1">
              <div className="text-4xl leading-none">{result.tone === 'good' ? '💥' : '🤕'}</div>
              <h3 className="text-base font-black text-slate-900">{result.title}</h3>
              <p className="text-xs font-medium text-slate-700 leading-relaxed">{result.msg}</p>
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-black"
              >
                Continue
              </button>
            </div>
          )}
        </div>

        {/* Red X button bottom-right */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Attack Screen"
          className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#EF4444] hover:bg-[#DC2626] text-white flex items-center justify-center shadow-md"
        >
          <X className="w-4 h-4 stroke-[2.75]" />
        </button>
      </div>
    </div>
  );
};
