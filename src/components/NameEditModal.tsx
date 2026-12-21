import React, { useState } from 'react';
import { X } from 'lucide-react';

interface NameEditModalProps {
  currentName: string;
  onSave: (firstName: string, surname: string) => void;
  onClose: () => void;
}

export const NameEditModal: React.FC<NameEditModalProps> = ({
  currentName,
  onSave,
  onClose,
}) => {
  const parts = currentName.trim().split(/\s+/);
  const [firstName, setFirstName] = useState(parts[0] ?? '');
  const [surname, setSurname] = useState(parts.slice(1).join(' '));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) return;
    onSave(firstName, surname);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Change Name"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/65 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[336px] rounded-[24px] bg-[#121216]/90 backdrop-blur-xl border-[0.5px] border-white/20 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.78)] flex flex-col gap-3.5 animate-choice-slide-up"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-white/10 border border-white/20 text-white/80 hover:text-white flex items-center justify-center"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="text-center space-y-1">
          <div className="text-3xl leading-none">✏️</div>
          <h3 className="text-[18px] font-semibold text-white tracking-tight">Change Name</h3>
          <p className="text-[11px] text-white/60">
            Updates your name on your profile, TikTok, and family tree.
          </p>
        </div>

        <div className="space-y-2.5 text-left">
          <label className="block space-y-1">
            <span className="text-[11px] font-medium text-white/70 pl-1">First Name:</span>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              maxLength={24}
              placeholder="e.g. Thabo"
              autoFocus
              className="w-full rounded-full bg-white/[0.08] border-[0.5px] border-white/25 px-4 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/55"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-[11px] font-medium text-white/70 pl-1">Surname:</span>
            <input
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              maxLength={28}
              placeholder="e.g. Mokoena"
              className="w-full rounded-full bg-white/[0.08] border-[0.5px] border-white/25 px-4 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/55"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={!firstName.trim()}
          className="w-full rounded-full bg-white text-[#111111] hover:bg-white/90 disabled:opacity-40 py-2.5 px-5 text-xs font-bold shadow-[0_6px_18px_rgba(255,255,255,0.16)] active:scale-[0.98] transition-all"
        >
          Save
        </button>
      </form>
    </div>
  );
};
