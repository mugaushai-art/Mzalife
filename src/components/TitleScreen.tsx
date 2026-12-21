import React, { useState } from 'react';
import { Shuffle, ArrowRight, Play } from 'lucide-react';
import { CreateCharacterOptions } from '../game/engine';
import {
  ARCHETYPE_PRESETS,
  PROVINCES,
  SA_FIRST_NAMES_FEMALE,
  SA_FIRST_NAMES_MALE,
  SA_SURNAMES,
  SKIN_TONES,
} from '../game/saData';
import { CharacterAppearance, Gender, ProvinceId } from '../game/types';

interface TitleScreenProps {
  hasSavedLife: boolean;
  savedLifeSummary?: string;
  onResumeLife: () => void;
  onStartRandom: () => void;
  onStartPreset: (presetId: string) => void;
  onStartCustom: (opts: CreateCharacterOptions) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasSavedLife,
  savedLifeSummary,
  onResumeLife,
  onStartRandom,
  onStartPreset,
  onStartCustom,
}) => {
  const [brokenPresets, setBrokenPresets] = useState<Record<string, boolean>>({});

  const [gender, setGender] = useState<Gender>('Female');
  const [firstName, setFirstName] = useState('Naledi');
  const [lastName, setLastName] = useState('Mokoena');
  const [provinceId, setProvinceId] = useState<ProvinceId>('gauteng');
  const [city, setCity] = useState(PROVINCES.gauteng.cities[0]);
  const [startAge, setStartAge] = useState<number>(0);
  const [skinTone, setSkinTone] = useState<string>(SKIN_TONES[2]);
  const [hairStyle, setHairStyle] = useState<CharacterAppearance['hairStyle']>('braids');

  const handleProvinceChange = (newProv: ProvinceId) => {
    setProvinceId(newProv);
    setCity(PROVINCES[newProv].cities[0]);
  };

  const handleRandomizeCustom = () => {
    const nextGender: Gender = Math.random() > 0.5 ? 'Female' : 'Male';
    const names = nextGender === 'Female' ? SA_FIRST_NAMES_FEMALE : SA_FIRST_NAMES_MALE;
    const provKeys = Object.keys(PROVINCES) as ProvinceId[];
    const nextProv = provKeys[Math.floor(Math.random() * provKeys.length)];
    setGender(nextGender);
    setFirstName(names[Math.floor(Math.random() * names.length)]);
    setLastName(SA_SURNAMES[Math.floor(Math.random() * SA_SURNAMES.length)]);
    setProvinceId(nextProv);
    setCity(PROVINCES[nextProv].cities[0]);
    setSkinTone(SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)]);
    setHairStyle(nextGender === 'Female' ? 'braids' : 'fade');
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Compact Start / Resume Bar */}
      <section className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onStartRandom}
          className="px-6 py-3 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 shadow-lg"
        >
          Start Random Mzansi Life
          <ArrowRight className="w-4 h-4" />
        </button>
        {hasSavedLife && (
          <button
            type="button"
            onClick={onResumeLife}
            className="px-5 py-3 bg-[#1F2229] hover:bg-[#2A2E37] border border-white/20 text-white font-bold text-sm rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4 text-[#4ADE80]" />
            Resume {savedLifeSummary || 'Current Life'}
          </button>
        )}
      </section>

      {/* Featured Starting Stories */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Featured Starting Stories</h2>
          <p className="text-sm text-[#94A3B8]">Jump directly into an iconic South African chapter or design your own below.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARCHETYPE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onStartPreset(preset.id)}
              className="text-left bg-[#181B20] rounded-xl border border-white/10 hover:border-[#22D3EE] p-5 transition-all group flex flex-col gap-4 focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#0B2942] border border-white/15 shrink-0 flex items-center justify-center">
                  {!brokenPresets[preset.id] ? (
                    <img
                      src={preset.imagePath}
                      alt={preset.title}
                      referrerPolicy="no-referrer"
                      onError={() => setBrokenPresets((prev) => ({ ...prev, [preset.id]: true }))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-lg font-bold text-[#FACC15]">
                      {preset.firstName[0]}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                    {preset.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-0.5">{preset.subtitle}</p>
                </div>
              </div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed flex-1">
                {preset.description}
              </p>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#4ADE80]">
                <span>Play as {preset.firstName} {preset.lastName}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Custom Character Builder */}
      <section className="bg-[#181B20] rounded-2xl border border-white/10 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Custom Life Builder</h2>
            <p className="text-sm text-[#94A3B8]">Choose your name, province, city, and starting age anywhere across South Africa.</p>
          </div>
          <button
            type="button"
            onClick={handleRandomizeCustom}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#1F2229] hover:bg-[#2A2E37] border border-white/15 rounded-lg transition-colors flex items-center gap-2 self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-4 h-4 text-[#FACC15]" />
            Randomize Details
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#67E8F9]">First Name</span>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              maxLength={24}
              className="w-full px-3.5 py-2.5 text-sm text-white bg-[#111317] border border-white/15 rounded-lg focus:outline-none focus:border-[#22D3EE]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#67E8F9]">Surname</span>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              maxLength={28}
              className="w-full px-3.5 py-2.5 text-sm text-white bg-[#111317] border border-white/15 rounded-lg focus:outline-none focus:border-[#22D3EE]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#67E8F9]">Province</span>
            <select
              value={provinceId}
              onChange={(e) => handleProvinceChange(e.target.value as ProvinceId)}
              className="w-full px-3.5 py-2.5 text-sm text-white bg-[#111317] border border-white/15 rounded-lg focus:outline-none focus:border-[#22D3EE]"
            >
              {Object.values(PROVINCES).map((prov) => (
                <option key={prov.id} value={prov.id}>
                  {prov.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#67E8F9]">City / Township</span>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm text-white bg-[#111317] border border-white/15 rounded-lg focus:outline-none focus:border-[#22D3EE]"
            >
              {PROVINCES[provinceId].cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[#67E8F9]">Gender</span>
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#111317] border border-white/10 rounded-lg">
              {(['Female', 'Male'] as Gender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGender(g);
                    setHairStyle(g === 'Female' ? 'braids' : 'fade');
                  }}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors ${
                    gender === g ? 'bg-[#14B8A6] text-black' : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[#67E8F9]">Starting Chapter</span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#111317] border border-white/10 rounded-lg">
              {[
                { label: 'Birth (0)', age: 0 },
                { label: 'Teen (16)', age: 16 },
                { label: 'Grad (22)', age: 22 },
              ].map((opt) => (
                <button
                  key={opt.age}
                  type="button"
                  onClick={() => setStartAge(opt.age)}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    startAge === opt.age ? 'bg-[#14B8A6] text-black' : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <span className="block text-xs font-semibold text-[#67E8F9]">Skin Tone & Hair</span>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-2">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    aria-label={`Select skin tone ${tone}`}
                    onClick={() => setSkinTone(tone)}
                    style={{ backgroundColor: tone }}
                    className={`w-7 h-7 rounded-full border-2 transition-transform ${
                      skinTone === tone ? 'border-[#22D3EE] scale-110' : 'border-white/25'
                    }`}
                  />
                ))}
              </div>
              <select
                value={hairStyle}
                onChange={(e) => setHairStyle(e.target.value as CharacterAppearance['hairStyle'])}
                className="px-3 py-1.5 text-xs text-white bg-[#111317] border border-white/15 rounded-lg focus:outline-none focus:border-[#22D3EE]"
              >
                <option value="braids">Braids</option>
                <option value="afro">Natural Afro</option>
                <option value="fade">Clean Fade</option>
                <option value="short">Short Crop</option>
                <option value="bob">Bob Cut</option>
                <option value="long">Long Hair</option>
              </select>
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
          <p className="text-xs text-[#94A3B8]">
            {PROVINCES[provinceId].name} — {PROVINCES[provinceId].vibe}
          </p>
          <button
            type="button"
            onClick={() =>
              onStartCustom({
                firstName,
                lastName,
                gender,
                provinceId,
                city,
                startAge,
                skinTone,
                hairStyle,
              })
            }
            className="px-6 py-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Start Custom Life
          </button>
        </div>
      </section>
    </main>
  );
};
