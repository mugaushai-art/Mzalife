import React from 'react';
import { CharacterAppearance, Gender } from '../game/types';
import type { CareerWorldId } from '../game/careerWorld';
import type { EquippedVisuals } from '../game/mylife';

interface CharacterPortraitProps {
  appearance: CharacterAppearance;
  age: number;
  gender: Gender;
  happiness?: number;
  inPrison?: boolean;
  alive?: boolean;
  size?: 'sm' | 'md' | 'lg';
  careerWorld?: CareerWorldId | null;
  equippedVisuals?: EquippedVisuals;
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  appearance,
  age,
  gender,
  happiness = 75,
  inPrison = false,
  alive = true,
  size = 'lg',
  careerWorld = null,
  equippedVisuals,
}) => {
  const dim = size === 'sm' ? 'w-11 h-11' : size === 'md' ? 'w-16 h-16' : 'w-24 h-24';
  const isElder = age >= 60;
  const isSchool = age >= 6 && age <= 18;
  const isBaby = age <= 4;
  const eqHat = !inPrison ? equippedVisuals?.hat : undefined;
  const eqTop = !inPrison ? equippedVisuals?.top : undefined;
  const eqAcc = !inPrison ? equippedVisuals?.accessory : undefined;
  const eqGlasses = !inPrison ? equippedVisuals?.glasses : undefined;

  const hairFill = isElder ? '#CBD5E1' : appearance.hairColor;
  let shirtColor = inPrison
    ? '#EA580C'
    : isBaby
    ? '#F59E0B'
    : isSchool
    ? '#1E3A5F'
    : isElder
    ? '#7C5338'
    : '#046A38';

  if (!inPrison && eqTop) {
    shirtColor = eqTop.primaryColor;
  } else if (!inPrison && careerWorld) {
    if (careerWorld === 'crime') shirtColor = '#111827';
    else if (careerWorld === 'president') shirtColor = '#0F172A';
    else if (careerWorld === 'ceo') shirtColor = '#1E293B';
    else if (careerWorld === 'doctor') shirtColor = '#0D9488';
    else if (careerWorld === 'police') shirtColor = '#1D4ED8';
    else if (careerWorld === 'teacher') shirtColor = '#15803D';
    else if (careerWorld === 'spaza') shirtColor = '#D97706';
    else if (careerWorld === 'soccer') shirtColor = '#EAB308';
    else if (careerWorld === 'music') shirtColor = '#7C3AED';
  }

  const backdropColor = inPrison
    ? '#F3ECE7'
    : careerWorld === 'crime'
    ? '#1F2937'
    : careerWorld === 'president'
    ? '#FEF3C7'
    : careerWorld === 'ceo'
    ? '#E0F2FE'
    : '#EAEFE8';

  const mouthPath = !alive
    ? 'M 42 64 L 58 64'
    : happiness >= 65
    ? 'M 41 61 Q 50 69 59 61'
    : happiness >= 35
    ? 'M 42 63 Q 50 64 58 63'
    : 'M 41 66 Q 50 60 59 66';

  return (
    <div
      className={`${dim} rounded-xl overflow-hidden border border-[#DDE2DA] bg-[#EDF0EA] shrink-0 flex items-center justify-center relative`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Career-aware backdrop */}
        <rect width="100" height="100" fill={backdropColor} />

        {/* Back hair for long/braids/afro (removed in prison for short prison cut) */}
        {!isBaby && !inPrison && appearance.hairStyle === 'afro' && (
          <circle cx="50" cy="40" r="28" fill={hairFill} />
        )}
        {!isBaby && !inPrison && appearance.hairStyle === 'long' && (
          <path d="M 24 44 C 22 65, 23 82, 27 88 L 73 88 C 77 82, 78 65, 76 44 Z" fill={hairFill} />
        )}
        {!isBaby && !inPrison && appearance.hairStyle === 'braids' && (
          <g fill={hairFill}>
            <rect x="24" y="38" width="8" height="44" rx="4" />
            <rect x="68" y="38" width="8" height="44" rx="4" />
            <circle cx="50" cy="36" r="24" />
          </g>
        )}
        {!isBaby && !inPrison && appearance.hairStyle === 'bob' && (
          <path d="M 25 42 C 23 62, 26 70, 32 72 L 68 72 C 74 70, 77 62, 75 42 Z" fill={hairFill} />
        )}

        {/* Shoulders & outfit */}
        <path d="M 16 100 C 18 78, 32 73, 50 73 C 68 73, 82 78, 84 100 Z" fill={shirtColor} />
        {!inPrison && eqTop?.style === 'puffer' && (
          <g stroke={eqTop.secondaryColor ?? '#991B1B'} strokeWidth="2" opacity="0.85">
            <line x1="22" y1="84" x2="78" y2="84" />
            <line x1="18" y1="93" x2="82" y2="93" />
          </g>
        )}
        {!inPrison && eqTop?.style === 'tracksuit' && (
          <g stroke={eqTop.secondaryColor ?? '#FACC15'} strokeWidth="2.5">
            <line x1="27" y1="78" x2="22" y2="99" />
            <line x1="73" y1="78" x2="78" y2="99" />
          </g>
        )}
        {!inPrison && eqTop?.style === 'hoodie' && (
          <path d="M 35 74 Q 50 66 65 74" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
        )}
        {!inPrison && (eqTop?.style === 'school_uniform' || (isSchool && !eqTop && !careerWorld)) && (
          <>
            <polygon points="44,73 50,86 56,73" fill="#FFFFFF" />
            <polygon points="48,78 50,94 52,78" fill="#D97706" />
          </>
        )}
        {!inPrison && (eqTop?.style === 'suit' || (!eqTop && (careerWorld === 'president' || careerWorld === 'ceo'))) && (
          <>
            <polygon points="43,73 50,88 57,73" fill="#FFFFFF" />
            <polygon points="48,76 50,96 52,76" fill={careerWorld === 'president' ? '#FACC15' : '#0284C7'} />
            {careerWorld === 'president' && <circle cx="64" cy="83" r="3" fill="#16A34A" stroke="#FACC15" strokeWidth="1.2" />}
          </>
        )}
        {!inPrison && eqAcc?.style === 'gold_chain' && (
          <path d="M 36 74 Q 50 93 64 74" fill="none" stroke={eqAcc.primaryColor} strokeWidth="3.5" strokeLinecap="round" />
        )}
        {!inPrison && careerWorld === 'doctor' && (
          <path d="M 38 74 Q 50 92 62 74" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        )}
        {!inPrison && careerWorld === 'police' && (
          <polygon points="64,79 68,83 64,87 60,83" fill="#FACC15" />
        )}
        {!inPrison && careerWorld === 'crime' && (
          <g transform="translate(65, 80)">
            <rect x="0" y="0" width="13" height="4.5" rx="1" fill="#94A3B8" />
            <rect x="0" y="4" width="4.5" height="7" rx="1" fill="#475569" />
          </g>
        )}
        {!isSchool && !isBaby && !inPrison && !eqTop && (!careerWorld || careerWorld === 'normal_job' || careerWorld === 'teacher') && (
          <path d="M 41 73 L 50 83 L 59 73" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        )}

        {/* Neck */}
        <rect x="43" y="62" width="14" height="14" rx="5" fill={appearance.skinTone} />

        {/* Ears */}
        <circle cx="28" cy="48" r="5" fill={appearance.skinTone} />
        <circle cx="72" cy="48" r="5" fill={appearance.skinTone} />

        {/* Head */}
        <ellipse cx="50" cy="46" rx={isBaby ? 22 : 21} ry={isBaby ? 22 : 24} fill={appearance.skinTone} />

        {/* Top hair */}
        {isBaby ? (
          <path d="M 44 25 Q 50 18 55 25" fill="none" stroke={hairFill} strokeWidth="3" strokeLinecap="round" />
        ) : (
          <path d="M 29 42 C 29 24, 71 24, 71 42 C 66 32, 34 32, 29 42 Z" fill={hairFill} />
        )}

        {/* Equipped Hats (Bucket Hat, Beanie, Cap) or Career Cap */}
        {!inPrison && eqHat?.style === 'bucket_hat' && (
          <g>
            <path d="M 31 32 C 33 17, 67 17, 69 32 Z" fill={eqHat.primaryColor} />
            <ellipse cx="50" cy="33" rx="28" ry="6" fill={eqHat.primaryColor} stroke={eqHat.secondaryColor ?? '#FACC15'} strokeWidth="1.4" />
          </g>
        )}
        {!inPrison && eqHat?.style === 'beanie' && (
          <g>
            <path d="M 27 35 C 28 16, 72 16, 73 35 Z" fill={eqHat.primaryColor} />
            <rect x="26" y="30" width="48" height="7" rx="3" fill={eqHat.secondaryColor ?? '#111827'} />
          </g>
        )}
        {!inPrison && (eqHat?.style === 'cap' || (!eqHat && (careerWorld === 'crime' || careerWorld === 'police' || careerWorld === 'taxi'))) && (
          <g>
            <path
              d="M 28 35 C 29 19, 71 19, 72 35 Z"
              fill={eqHat ? eqHat.primaryColor : careerWorld === 'crime' ? '#111827' : careerWorld === 'police' ? '#1E3A8A' : '#CA8A04'}
            />
            <rect
              x="36"
              y="31"
              width="40"
              height="6"
              rx="3"
              fill={eqHat ? (eqHat.secondaryColor ?? '#1F2937') : careerWorld === 'crime' ? '#1F2937' : careerWorld === 'police' ? '#1E40AF' : '#A16207'}
            />
          </g>
        )}

        {/* Eyes */}
        {alive ? (
          <g>
            <circle cx="41" cy="47" r="2.6" fill="#1C1917" />
            <circle cx="59" cy="47" r="2.6" fill="#1C1917" />
            <circle cx="41.8" cy="46.2" r="0.8" fill="#FFFFFF" />
            <circle cx="59.8" cy="46.2" r="0.8" fill="#FFFFFF" />
          </g>
        ) : (
          <g stroke="#1C1917" strokeWidth="2" strokeLinecap="round">
            <line x1="38" y1="45" x2="44" y2="49" />
            <line x1="44" y1="45" x2="38" y2="49" />
            <line x1="56" y1="45" x2="62" y2="49" />
            <line x1="62" y1="45" x2="56" y2="49" />
          </g>
        )}

        {/* Eyebrows */}
        <path d="M 36 41 Q 41 39 45 41" fill="none" stroke={hairFill} strokeWidth="2" strokeLinecap="round" />
        <path d="M 55 41 Q 59 39 64 41" fill="none" stroke={hairFill} strokeWidth="2" strokeLinecap="round" />

        {/* Glasses (removed in prison) */}
        {!inPrison && (eqGlasses || appearance.hasGlasses || isElder || careerWorld === 'teacher' || careerWorld === 'music') && (
          <g fill={eqGlasses || careerWorld === 'music' ? '#111827' : 'none'} stroke="#374151" strokeWidth="1.8">
            <rect x="34" y="42" width="13" height="10" rx="3" />
            <rect x="53" y="42" width="13" height="10" rx="3" />
            <line x1="47" y1="47" x2="53" y2="47" />
          </g>
        )}

        {/* Nose */}
        <path d="M 50 47 L 48.5 54 L 51.5 54" fill="none" stroke="#000000" strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round" />

        {/* Mouth */}
        <path d={mouthPath} fill="none" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />

        {/* Elder subtle laugh lines */}
        {isElder && (
          <g stroke="#000000" strokeOpacity="0.16" strokeWidth="1.2" strokeLinecap="round">
            <line x1="36" y1="56" x2="38" y2="62" />
            <line x1="64" y1="56" x2="62" y2="62" />
          </g>
        )}
      </svg>
    </div>
  );
};
