import React, { useEffect, useRef, useState } from 'react';
import type { CareerWorldId } from '../game/careerWorld';
import type { ClothingVisualSpec, EquippedVisuals } from '../game/mylife';

export type WalkLifePhase = 'baby' | 'child' | 'teen' | 'adult' | 'older' | 'old';

export function getWalkLifePhase(age: number): WalkLifePhase {
  if (age <= 5) return 'baby';
  if (age <= 12) return 'child';
  if (age <= 17) return 'teen';
  if (age <= 35) return 'adult';
  if (age <= 60) return 'older';
  return 'old';
}

const PHASE_POP_TEXT: Record<WalkLifePhase, string> = {
  baby: 'New Life!',
  child: 'You grew up!',
  teen: "You're now a Teen!",
  adult: "You're now an Adult!",
  older: 'Middle Age!',
  old: "You're now Old!",
};

const PHASE_SPEED: Record<WalkLifePhase, { step: string; street: string }> = {
  baby: { step: '0.68s', street: '14s' },
  child: { step: '0.42s', street: '7s' },
  teen: { step: '0.5s', street: '8.5s' },
  adult: { step: '0.56s', street: '9.5s' },
  older: { step: '0.72s', street: '12s' },
  old: { step: '0.96s', street: '16.5s' },
};

interface WalkingCharacterSvgProps {
  phase: WalkLifePhase;
  moodEmoji: string;
  gender?: 'Male' | 'Female';
  skinTone?: string;
  careerWorld?: CareerWorldId | null;
  inPrison?: boolean;
  equippedVisuals?: EquippedVisuals;
}

function renderWalkShoe(shoe: ClothingVisualSpec | undefined, isFront: boolean, yBase: number) {
  const w = isFront ? 8.2 : 7.6;
  const op = isFront ? 1 : 0.88;
  if (!shoe) {
    return <rect x="19" y={yBase} width={w} height="3.4" rx="1.6" fill={isFront ? '#0F172A' : '#111827'} opacity={op} />;
  }
  switch (shoe.style) {
    case 'af1':
      return (
        <g opacity={op}>
          <rect x="19" y={yBase - 0.5} width={w + 0.6} height="3.9" rx="1.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.6" />
          <line x1="19.3" y1={yBase + 2.2} x2={19 + w} y2={yBase + 2.2} stroke="#CBD5E1" strokeWidth="0.8" />
        </g>
      );
    case 'jordan1':
      return (
        <g opacity={op}>
          <rect x="19" y={yBase - 2.3} width="5.2" height="3.2" rx="0.8" fill="#DC2626" />
          <rect x="19" y={yBase} width={w + 0.6} height="3.5" rx="1.3" fill="#FFFFFF" stroke="#111827" strokeWidth="0.6" />
          <rect x="23.4" y={yBase + 0.2} width="3.8" height="2" rx="0.7" fill="#DC2626" />
        </g>
      );
    case 'samba':
      return (
        <g opacity={op}>
          <rect x="19" y={yBase} width={w} height="3.3" rx="1.4" fill="#F8FAFC" stroke="#78350F" strokeWidth="0.6" />
          <line x1="20.8" y1={yBase + 0.4} x2="21.5" y2={yBase + 2.3} stroke="#111827" strokeWidth="0.9" />
          <line x1="22.3" y1={yBase + 0.4} x2="23" y2={yBase + 2.3} stroke="#111827" strokeWidth="0.9" />
          <line x1="23.8" y1={yBase + 0.4} x2="24.5" y2={yBase + 2.3} stroke="#111827" strokeWidth="0.9" />
        </g>
      );
    case 'puma':
      return (
        <g opacity={op}>
          <rect x="19" y={yBase} width={w} height="3.3" rx="1.4" fill={shoe.primaryColor} />
          <path d={`M 19.6 ${yBase + 1.8} Q 23 ${yBase + 0.6} ${19 + w - 0.6} ${yBase + 1.8}`} stroke="#FFFFFF" strokeWidth="1" fill="none" />
        </g>
      );
    case 'allstar':
      return (
        <g opacity={op}>
          <rect x="19" y={yBase - 1.8} width="5" height="2.4" rx="0.7" fill={shoe.primaryColor} />
          <rect x="19" y={yBase} width={w} height="3.2" rx="1.3" fill={shoe.primaryColor} />
          <rect x={19 + w - 2.6} y={yBase + 0.3} width="2.6" height="2.6" rx="1" fill="#FFFFFF" />
        </g>
      );
    case 'newbalance':
      return (
        <g opacity={op}>
          <rect x="18.8" y={yBase - 0.4} width={w + 0.8} height="3.8" rx="1.6" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
          <rect x="21" y={yBase + 0.4} width="2.4" height="2" rx="0.4" fill="#16A34A" />
        </g>
      );
    case 'vans':
      return (
        <g opacity={op}>
          <rect x="19" y={yBase} width={w} height="3.3" rx="1.2" fill="#111827" />
          <rect x="19" y={yBase + 2.2} width={w} height="1.1" fill="#FFFFFF" />
          <rect x="21" y={yBase + 0.6} width="3" height="1.2" fill="#FFFFFF" />
        </g>
      );
    case 'crocs':
      return (
        <g opacity={op}>
          <rect x="18.8" y={yBase - 0.3} width={w + 0.5} height="3.7" rx="1.8" fill={shoe.primaryColor} />
          <circle cx="21.5" cy={yBase + 1.2} r="0.45" fill="#0F172A" />
          <circle cx="23.4" cy={yBase + 1.2} r="0.45" fill="#0F172A" />
          <circle cx="25.2" cy={yBase + 1.2} r="0.45" fill="#0F172A" />
        </g>
      );
    case 'sandals':
      return (
        <g opacity={op}>
          <rect x="19" y={yBase + 1.4} width={w} height="1.8" rx="0.9" fill="#92400E" />
          <rect x="21" y={yBase + 0.3} width="3.5" height="1.4" rx="0.6" fill="#B45309" />
        </g>
      );
    default:
      return <rect x="19" y={yBase} width={w} height="3.4" rx="1.5" fill={shoe.primaryColor} opacity={op} />;
  }
}

export const WalkingCharacterSvg: React.FC<WalkingCharacterSvgProps> = ({
  phase,
  moodEmoji,
  gender = 'Male',
  skinTone = '#8D5524',
  careerWorld = null,
  inPrison = false,
  equippedVisuals,
}) => {
  const isFemale = gender === 'Female';
  const { step } = PHASE_SPEED[phase];
  const styleVars = { '--step-duration': step } as React.CSSProperties;

  if (phase === 'baby') {
    return (
      <div className="relative flex flex-col items-center" style={styleVars}>
        <span
          className="text-[12px] leading-none mb-0.5 select-none animate-mood-float"
          aria-hidden="true"
        >
          {moodEmoji}
        </span>
        <svg
          width="46"
          height="32"
          viewBox="0 0 46 32"
          className="animate-baby-crawl overflow-visible"
          aria-hidden="true"
        >
          <rect x="27" y="18" width="5" height="10" rx="2.5" fill={skinTone} opacity="0.82" className="animate-walker-arm-back" />
          <rect x="10" y="19" width="5" height="10" rx="2.5" fill={skinTone} opacity="0.82" className="animate-walker-leg-back" />
          <rect x="10" y="12" width="19" height="11" rx="5.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <rect x="8" y="19" width="5.5" height="10" rx="2.5" fill={skinTone} className="animate-walker-leg-front" />
          <rect x="24" y="18" width="5.5" height="10" rx="2.5" fill={skinTone} className="animate-walker-arm-front" />
          <circle cx="33" cy="12" r="7.5" fill={skinTone} />
          <path d="M31 5 Q34 2 36 5" stroke="#1E293B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="36" cy="11" r="1.1" fill="#111827" />
          <circle cx="39.5" cy="14.5" r="2.3" fill="#38BDF8" />
          <circle cx="40.5" cy="14.5" r="1.2" fill="none" stroke="#BAE6FD" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  const isOld = phase === 'old';
  const isOlder = phase === 'older';
  const isTeen = phase === 'teen';
  const isChild = phase === 'child';

  let shirtColor = isChild
    ? '#2563EB'
    : isTeen
    ? '#EF4444'
    : phase === 'adult'
    ? '#1E293B'
    : isOlder
    ? '#0F766E'
    : '#64748B';
  let pantsColor = isChild
    ? '#F59E0B'
    : isTeen
    ? '#1E3A8A'
    : phase === 'adult'
    ? '#0F172A'
    : isOlder
    ? '#334155'
    : '#475569';

  if (inPrison) {
    shirtColor = '#EA580C';
    pantsColor = '#C2410C';
  } else if (careerWorld === 'crime') {
    shirtColor = '#111827';
    pantsColor = '#090D16';
  } else if (careerWorld === 'president') {
    shirtColor = '#0F172A';
    pantsColor = '#020617';
  } else if (careerWorld === 'ceo') {
    shirtColor = '#1E293B';
    pantsColor = '#0F172A';
  } else if (careerWorld === 'doctor') {
    shirtColor = '#0D9488';
    pantsColor = '#115E59';
  } else if (careerWorld === 'police') {
    shirtColor = '#1D4ED8';
    pantsColor = '#1E3A8A';
  } else if (careerWorld === 'teacher') {
    shirtColor = '#15803D';
    pantsColor = '#334155';
  } else if (careerWorld === 'spaza') {
    shirtColor = '#D97706';
    pantsColor = '#334155';
  } else if (careerWorld === 'soccer') {
    shirtColor = '#FACC15';
    pantsColor = '#16A34A';
  } else if (careerWorld === 'music') {
    shirtColor = '#7C3AED';
    pantsColor = '#111827';
  }

  if (!inPrison && equippedVisuals?.top) {
    shirtColor = equippedVisuals.top.primaryColor;
  }
  if (!inPrison && equippedVisuals?.bottoms) {
    pantsColor = equippedVisuals.bottoms.primaryColor;
  }

  const hairColor = isOld ? '#E2E8F0' : '#1E293B';
  const scale = isChild ? 0.88 : 1;
  const eqHat = !inPrison ? equippedVisuals?.hat : undefined;
  const eqTop = !inPrison ? equippedVisuals?.top : undefined;
  const eqBottoms = !inPrison ? equippedVisuals?.bottoms : undefined;
  const eqShoes = !inPrison ? equippedVisuals?.shoes : undefined;
  const eqAcc = !inPrison ? equippedVisuals?.accessory : undefined;
  const eqGlasses = !inPrison ? equippedVisuals?.glasses : undefined;

  const showCareerCap = !eqHat && (isTeen || careerWorld === 'crime' || careerWorld === 'police' || careerWorld === 'taxi');
  const capColor = eqHat
    ? eqHat.primaryColor
    : careerWorld === 'crime'
    ? '#111827'
    : careerWorld === 'police'
    ? '#1E3A8A'
    : careerWorld === 'taxi'
    ? '#CA8A04'
    : '#1D4ED8';
  const legWidth = eqBottoms?.style === 'amapiano_pants' || eqBottoms?.style === 'baggy_jeans' ? 6.8 : 5.2;
  const isWearingShorts = eqBottoms?.style === 'shorts' || (isChild && !eqBottoms);

  const legFrontClass = isFemale ? 'animate-walker-leg-front-female' : 'animate-walker-leg-front';
  const legBackClass = isFemale ? 'animate-walker-leg-back-female' : 'animate-walker-leg-back';
  const armFrontClass = isFemale ? 'animate-walker-arm-front-female' : 'animate-walker-arm-front';
  const armBackClass = isFemale ? 'animate-walker-arm-back-female' : 'animate-walker-arm-back';
  const bounceClass = isFemale ? 'animate-walk-bounce-female' : 'animate-walk-bounce';
  const wearDressOrSkirt = isFemale && !inPrison && !eqBottoms;

  if (isFemale && !inPrison && !eqTop) {
    shirtColor = isChild
      ? '#EC4899'
      : isTeen
      ? '#DB2777'
      : phase === 'adult'
      ? '#9333EA'
      : isOlder
      ? '#0D9488'
      : '#64748B';
  }

  return (
    <div
      className="relative flex flex-col items-center"
      style={{ ...styleVars, transform: `scale(${scale * 0.92})`, transformOrigin: 'bottom center' }}
    >
      <span
        className="text-[11px] leading-none -mb-0.5 select-none animate-mood-float"
        aria-hidden="true"
      >
        {moodEmoji}
      </span>

      <div className="flex items-end">
        <svg
          width="44"
          height="50"
          viewBox="0 0 44 50"
          className={`${bounceClass} overflow-visible`}
          aria-hidden="true"
        >
          <g transform={isOld ? 'rotate(9 22 40)' : undefined}>
            {isChild && !careerWorld && !inPrison && (
              <rect x="11" y="19" width="7" height="12" rx="2.5" fill={isFemale ? '#F472B6' : '#DC2626'} />
            )}

            {/* Female Back Hair / Ponytail */}
            {isFemale && (
              <path
                d="M16 10 Q10 14 12.5 22 Q16 20 17.5 14 Z"
                fill={hairColor}
              />
            )}

            {/* Back Leg */}
            <g className={legBackClass}>
              {wearDressOrSkirt ? (
                <rect x="19.6" y="34" width="3.8" height="11" rx="1.9" fill={skinTone} opacity="0.88" />
              ) : (
                <>
                  <rect
                    x={legWidth > 5.5 ? 18.2 : 19}
                    y="32"
                    width={isFemale ? 4.4 : legWidth}
                    height={isWearingShorts ? 9 : 13}
                    rx="2.2"
                    fill={pantsColor}
                    opacity="0.82"
                  />
                  {isWearingShorts && <rect x="19" y="40" width="4.2" height="4" rx="1.5" fill={skinTone} opacity="0.82" />}
                </>
              )}
              {renderWalkShoe(eqShoes, false, 44)}
            </g>

            {/* Back Arm */}
            <g className={armBackClass}>
              <rect x="19.6" y="19" width={isFemale ? 3.6 : 4.5} height="12" rx="1.9" fill={isFemale ? skinTone : shirtColor} opacity="0.88" />
              <circle cx={isFemale ? 21.4 : 21.7} cy="31.5" r={isFemale ? 1.8 : 2.1} fill={skinTone} opacity="0.85" />
            </g>

            {/* Torso (Female: tapered waist + optional skirt/dress; Male: broader straight torso) */}
            {isFemale ? (
              wearDressOrSkirt ? (
                <path
                  d="M18 17.5 Q22 16 25.5 17.5 L24.5 26 L28.5 36.5 Q22 38.5 15 36.5 L19 26 Z"
                  fill={shirtColor}
                />
              ) : (
                <path
                  d="M18 17.5 Q22 16 25.5 17.5 L24.5 26 L26 32.5 L17.5 32.5 L19 26 Z"
                  fill={shirtColor}
                />
              )
            ) : (
              <rect
                x={eqTop?.style === 'puffer' ? 14 : 15.2}
                y="17"
                width={eqTop?.style === 'puffer' ? 15 : 13}
                height="16"
                rx="3.8"
                fill={shirtColor}
              />
            )}

            {/* Equipped Top Visuals (Hoodie / Puffer / Tracksuit / School Uniform / Suit / Jersey) */}
            {!inPrison && eqTop?.style === 'puffer' && (
              <g stroke={eqTop.secondaryColor ?? '#991B1B'} strokeWidth="1" opacity="0.9">
                <line x1="15.5" y1="21" x2="27.5" y2="21" />
                <line x1="15.5" y1="25" x2="27.5" y2="25" />
                <line x1="15.5" y1="29" x2="27.5" y2="29" />
              </g>
            )}
            {!inPrison && eqTop?.style === 'hoodie' && (
              <>
                <path d="M16 17 Q21.5 13.5 27 17" fill={shirtColor} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="0.8" />
                <rect x="18" y="25" width="7" height="5" rx="1.5" fill="#FFFFFF" fillOpacity="0.18" />
              </>
            )}
            {!inPrison && eqTop?.style === 'tracksuit' && (
              <>
                <line x1="17" y1="18" x2="17" y2="32" stroke={eqTop.secondaryColor ?? '#FACC15'} strokeWidth="1.4" />
                <line x1="25" y1="18" x2="25" y2="32" stroke={eqTop.secondaryColor ?? '#FACC15'} strokeWidth="1.4" />
              </>
            )}
            {!inPrison && eqTop?.style === 'school_uniform' && (
              <>
                <rect x="18" y="17.5" width="7" height="2.2" fill="#FFFFFF" />
                <polygon points="20.8,18.2 22.8,18.2 22.2,26 21.4,26" fill="#D97706" />
              </>
            )}
            {!inPrison && eqTop?.style === 'jersey' && (
              <rect x="16.5" y="22" width="10" height="3.2" fill={eqTop.secondaryColor ?? '#FACC15'} />
            )}

            {/* Career / Suit Details */}
            {!inPrison && (eqTop?.style === 'suit' || (!eqTop && (phase === 'adult' || careerWorld === 'president' || careerWorld === 'ceo'))) && (
              <>
                <polygon
                  points="21.5,18 24.5,18 23.5,27 22.5,27"
                  fill={careerWorld === 'president' ? '#FACC15' : careerWorld === 'ceo' ? '#22D3EE' : '#38BDF8'}
                />
                <rect x="18" y="17.5" width="7" height="2" fill="#FFFFFF" />
              </>
            )}
            {!inPrison && careerWorld === 'president' && (
              <circle cx="19" cy="21" r="1.4" fill="#16A34A" stroke="#FACC15" strokeWidth="0.6" />
            )}
            {!inPrison && careerWorld === 'police' && (
              <polygon points="24,20 25.5,21.5 24,23 22.5,21.5" fill="#FACC15" />
            )}
            {!inPrison && careerWorld === 'doctor' && (
              <path d="M18 18 Q21.5 25 25 18" fill="none" stroke="#E2E8F0" strokeWidth="1.2" />
            )}
            {!inPrison && !eqTop && (isTeen || careerWorld === 'crime') && (
              <rect x="18" y="25" width="7" height="5" rx="1.5" fill={careerWorld === 'crime' ? '#1F2937' : '#B91C1C'} />
            )}

            {/* Equipped Gold Chain on Chest */}
            {!inPrison && eqAcc?.style === 'gold_chain' && (
              <path
                d="M18 18.2 Q22 24.5 25.8 18.2"
                fill="none"
                stroke={eqAcc.primaryColor}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}

            {/* Front Leg */}
            <g className={legFrontClass}>
              {wearDressOrSkirt ? (
                <rect x="20" y="34" width="3.9" height="11" rx="1.9" fill={skinTone} />
              ) : (
                <>
                  <rect
                    x={legWidth > 5.5 ? 18.2 : 19}
                    y="32"
                    width={isFemale ? 4.5 : legWidth}
                    height={isWearingShorts ? 9 : 13}
                    rx="2.2"
                    fill={pantsColor}
                  />
                  {eqBottoms?.style === 'joggers' && (
                    <line x1="21.5" y1="33" x2="21.5" y2="44" stroke={eqBottoms.secondaryColor ?? '#FFFFFF'} strokeWidth="1" />
                  )}
                  {isWearingShorts && <rect x="19.2" y="40" width="4.4" height="4" rx="1.5" fill={skinTone} />}
                </>
              )}
              {renderWalkShoe(eqShoes, true, 44)}
            </g>

            {/* Head */}
            <circle cx="22" cy="10.5" r="6.3" fill={skinTone} />
            {isFemale ? (
              <path d="M15.2 10.5 C15.2 3.2, 28.2 3.2, 28.4 9.2 C25.2 7.2, 19.2 7.6, 15.2 10.5 Z" fill={hairColor} />
            ) : (
              <path d="M15.5 9.5 C16 3.5, 28 3.5, 28.5 9.5 C25 7.5, 19 7.5, 15.5 9.5 Z" fill={hairColor} />
            )}

            {/* Hats (Bucket Hat, Beanie, Cap, or Career Cap) */}
            {!inPrison && eqHat?.style === 'bucket_hat' && (
              <g>
                <path d="M16 7.5 C17 3, 27 3, 28 7.5 Z" fill={eqHat.primaryColor} />
                <ellipse cx="22" cy="7.8" rx="9" ry="1.9" fill={eqHat.primaryColor} stroke={eqHat.secondaryColor ?? '#FACC15'} strokeWidth="0.6" />
              </g>
            )}
            {!inPrison && eqHat?.style === 'beanie' && (
              <g>
                <path d="M15.4 8.4 C15.8 2.2, 28.2 2.2, 28.6 8.4 Z" fill={eqHat.primaryColor} />
                <rect x="15" y="6.8" width="14" height="2.4" rx="1.1" fill={eqHat.secondaryColor ?? '#111827'} />
              </g>
            )}
            {(eqHat?.style === 'cap' || (showCareerCap && !isFemale)) && !inPrison && (
              <>
                <path d="M15.5 8.5 C16 3, 27.5 3, 28 8.5 Z" fill={capColor} />
                <rect x="21" y="6.8" width="10" height="2.4" rx="1.2" fill={capColor} />
              </>
            )}

            {/* Eye (+ lashes & lip tint for Female) */}
            <circle cx="25.2" cy="10.2" r="1.05" fill="#111827" />
            {isFemale && (
              <>
                <line x1="25.6" y1="9.2" x2="27" y2="8.7" stroke="#111827" strokeWidth="0.7" strokeLinecap="round" />
                <path d="M25.2 13.5 Q26.4 14.1 27.4 13.4" stroke="#E11D48" strokeWidth="0.95" fill="none" strokeLinecap="round" />
              </>
            )}

            {/* Glasses (equipped shades or Older / Teacher / Music — stripped in prison) */}
            {!inPrison && (eqGlasses || isOlder || isOld || careerWorld === 'teacher' || careerWorld === 'music') && (
              <g
                stroke="#0F172A"
                strokeWidth="1"
                fill={eqGlasses || careerWorld === 'music' ? '#111827' : 'rgba(255,255,255,0.28)'}
              >
                <rect x="23" y="8.4" width="4.8" height="3.4" rx="0.8" />
                <line x1="19" y1="9.8" x2="23" y2="9.8" stroke="#0F172A" strokeWidth="0.9" />
              </g>
            )}

            {/* Beard for Older Man / Old Man only */}
            {!isFemale && (isOlder || isOld) && (
              <path
                d="M19.5 13.2 Q24 18.2 28 13.6 L26.2 15.8 Q22.5 17 19.5 13.2 Z"
                fill={isOld ? '#E2E8F0' : '#1E293B'}
              />
            )}

            {/* Front Arm + Watch + Career Props */}
            <g className={armFrontClass}>
              <rect x="19.6" y="19" width={isFemale ? 3.8 : 4.6} height="12" rx="1.9" fill={isFemale ? skinTone : shirtColor} />
              {isFemale && !inPrison && (
                <rect x="19.2" y="18.8" width="4.4" height="4.2" rx="1.6" fill={shirtColor} />
              )}
              {!inPrison && eqAcc?.style === 'watch' && (
                <rect x="19.3" y="28.2" width="5" height="2" rx="0.6" fill={eqAcc.primaryColor} />
              )}
              <circle cx={isFemale ? 21.5 : 21.8} cy="31.5" r={isFemale ? 1.9 : 2.2} fill={skinTone} />

              {/* Crime Gun Prop */}
              {!inPrison && careerWorld === 'crime' && (
                <g transform="translate(23, 28)">
                  <rect x="0" y="0" width="8" height="2.6" rx="0.6" fill="#475569" stroke="#0F172A" strokeWidth="0.6" />
                  <rect x="0" y="2" width="2.8" height="4" rx="0.6" fill="#1E293B" />
                </g>
              )}

              {/* Adult Prop: Female Handbag / Male Briefcase */}
              {!inPrison && (phase === 'adult' || careerWorld === 'ceo') && careerWorld !== 'crime' && careerWorld !== 'soccer' && (
                isFemale ? (
                  <g transform="translate(18.5, 31)">
                    <path d="M2 2 Q4.2 -1 6.4 2" fill="none" stroke="#9D174D" strokeWidth="1.1" />
                    <rect x="0.8" y="2" width="7.2" height="5.8" rx="1.4" fill="#BE185D" />
                  </g>
                ) : (
                  <g transform="translate(18, 31)">
                    <rect x="0" y="2" width="10" height="7" rx="1.3" fill={careerWorld === 'ceo' ? '#1E293B' : '#78350F'} />
                    <rect x="3" y="0" width="4" height="2.2" rx="0.8" fill="none" stroke="#FACC15" strokeWidth="1.1" />
                  </g>
                )
              )}

              {/* Teen Skateboard (non-crime) */}
              {isTeen && !inPrison && careerWorld !== 'crime' && (
                <g transform="translate(16, 28) rotate(-25)">
                  <rect x="0" y="0" width="15" height="3" rx="1.5" fill="#FACC15" stroke="#1E293B" strokeWidth="0.7" />
                  <circle cx="3.2" cy="3.8" r="1.3" fill="#0F172A" />
                  <circle cx="11.8" cy="3.8" r="1.3" fill="#0F172A" />
                </g>
              )}

              {/* Musician Mic */}
              {!inPrison && careerWorld === 'music' && (
                <g transform="translate(23, 26)">
                  <rect x="0" y="2" width="2" height="6" rx="0.8" fill="#111827" />
                  <circle cx="1" cy="1.2" r="2" fill="#94A3B8" />
                </g>
              )}

              {/* Old Man Walking Cane */}
              {isOld && (
                <g transform="translate(21, 30)">
                  <path d="M1 1 C1 -1.2, 4.5 -1.2, 4.5 1 L4.5 18" stroke="#92400E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                </g>
              )}
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

interface LifeWalkingBannerProps {
  age: number;
  happiness: number;
  gender?: 'Male' | 'Female';
  isSick?: boolean;
  skinTone?: string;
  careerWorld?: CareerWorldId | null;
  inPrison?: boolean;
  equippedVisuals?: EquippedVisuals;
}

export const LifeWalkingBanner: React.FC<LifeWalkingBannerProps> = ({
  age,
  happiness,
  gender = 'Male',
  isSick = false,
  skinTone = '#8D5524',
  careerWorld = null,
  inPrison = false,
  equippedVisuals,
}) => {
  const phase = getWalkLifePhase(age);
  const prevPhaseRef = useRef<WalkLifePhase>(phase);
  const [morphLabel, setMorphLabel] = useState<string | null>(null);
  const [morphKey, setMorphKey] = useState(0);
  const [walkerLeftPct, setWalkerLeftPct] = useState(14);

  const moodEmoji = isSick ? '🤒' : happiness >= 50 ? '😊' : '😢';

  useEffect(() => {
    const speedStep =
      phase === 'child'
        ? 1.25
        : phase === 'teen'
        ? 1.05
        : phase === 'adult'
        ? gender === 'Female'
          ? 0.85
          : 0.95
        : phase === 'older'
        ? 0.7
        : phase === 'old'
        ? 0.45
        : 0.6;

    const timer = window.setInterval(() => {
      setWalkerLeftPct((prev) => (prev >= 104 ? -8 : prev + speedStep));
    }, 55);
    return () => window.clearInterval(timer);
  }, [phase, gender]);

  useEffect(() => {
    if (prevPhaseRef.current !== phase) {
      prevPhaseRef.current = phase;
      setMorphLabel(PHASE_POP_TEXT[phase]);
      setMorphKey((k) => k + 1);
      const t = window.setTimeout(() => setMorphLabel(null), 2300);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  const skyGradient = inPrison
    ? 'linear-gradient(180deg, #94A3B8 0%, #CBD5E1 78%, #9CA3AF 78%, #6B7280 100%)'
    : 'linear-gradient(180deg, #87CEEB 0%, #BFE8FF 78%, #9CA3AF 78%, #6B7280 100%)';

  return (
    <div
      className="relative w-full h-[70px] shrink-0 overflow-hidden select-none border-b border-[#9CA3AF]"
      style={{ background: skyGradient }}
      aria-label={`Life walking animation, ${gender}, stage: ${phase}`}
    >
      {/* Yellow sun top-right */}
      <div
        className="absolute top-2 right-4 w-5 h-5 rounded-full bg-[#FFD700] shadow-[0_0_8px_rgba(255,215,0,0.65)]"
        aria-hidden="true"
      />

      {/* Video street scene: blue roof house, green trees, red roof house */}
      <div
        className="absolute inset-x-0 bottom-[15px] h-[38px] flex items-end justify-around px-3 pointer-events-none"
        aria-hidden="true"
      >
        {/* Tree */}
        <svg width="22" height="30" viewBox="0 0 22 30">
          <rect x="9" y="16" width="4" height="14" fill="#92400E" />
          <circle cx="11" cy="11" r="8" fill="#22C55E" />
        </svg>

        {/* Blue roof white house */}
        <svg width="42" height="32" viewBox="0 0 42 32">
          <polygon points="21,2 2,15 40,15" fill="#3B82F6" />
          <rect x="6" y="15" width="30" height="17" fill="#FFFFFF" />
          <rect x="17" y="21" width="8" height="11" fill="#0A1931" />
          <rect x="9" y="19" width="5" height="5" fill="#87CEEB" />
          <rect x="28" y="19" width="5" height="5" fill="#87CEEB" />
        </svg>

        {/* Tree */}
        <svg width="20" height="28" viewBox="0 0 22 30">
          <rect x="9" y="16" width="4" height="14" fill="#92400E" />
          <circle cx="11" cy="11" r="7.5" fill="#22C55E" />
        </svg>

        {/* Red roof white house */}
        <svg width="42" height="32" viewBox="0 0 42 32">
          <polygon points="21,2 2,15 40,15" fill="#EF4444" />
          <rect x="6" y="15" width="30" height="17" fill="#FFFFFF" />
          <rect x="17" y="21" width="8" height="11" fill="#92400E" />
          <rect x="9" y="19" width="5" height="5" fill="#87CEEB" />
          <rect x="28" y="19" width="5" height="5" fill="#87CEEB" />
        </svg>

        {/* Tree */}
        <svg width="22" height="30" viewBox="0 0 22 30">
          <rect x="9" y="16" width="4" height="14" fill="#92400E" />
          <circle cx="11" cy="11" r="8" fill="#22C55E" />
        </svg>
      </div>

      {/* Grey pavement line & road */}
      <div className="absolute inset-x-0 bottom-[7px] h-[8px] bg-[#9CA3AF] border-t border-[#6B7280]" />
      <div className="absolute inset-x-0 bottom-0 h-[7px] bg-[#6B7280]" />

      {/* Walking Human Figure (matches player Gender) */}
      <div
        className="absolute bottom-[9px] z-10 pointer-events-none transition-[left] duration-75 linear origin-bottom scale-[0.95]"
        style={{ left: `${walkerLeftPct}%` }}
      >
        <WalkingCharacterSvg
          phase={phase}
          moodEmoji={moodEmoji}
          gender={gender}
          skinTone={skinTone}
          careerWorld={careerWorld}
          inPrison={inPrison}
          equippedVisuals={equippedVisuals}
        />

        {morphLabel && (
          <div
            key={`spark-${morphKey}`}
            className="absolute -top-2 left-1/2 -translate-x-1/2 text-base animate-morph-sparkle pointer-events-none"
          >
            ✨
          </div>
        )}
      </div>

      {morphLabel && (
        <div
          key={`pop-${morphKey}`}
          className="absolute top-2 left-1/2 z-20 px-2.5 py-0.5 rounded-full bg-[#111827]/90 border border-[#FACC15] text-[#FACC15] text-[11px] font-black shadow-lg whitespace-nowrap animate-morph-pop pointer-events-none"
        >
          ✨ {morphLabel}
        </div>
      )}
    </div>
  );
};

export const OFFICIAL_LOGO_SRC = '/assets/aistudio/IMG-20261209-WA0032_dfda05cf.jpg';

interface OfficialBrandLogoProps {
  className?: string;
  alt?: string;
}

export const OfficialBrandLogo: React.FC<OfficialBrandLogoProps> = ({
  className = 'w-8 h-8 rounded-lg object-contain bg-black',
  alt = 'MZANSILIFE Official Logo',
}) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        aria-label={alt}
        className={`${className} flex items-center justify-center border border-[#FACC15]/50 text-[#FACC15] font-black text-xs select-none`}
      >
        🇿🇦 MZ
      </div>
    );
  }
  return (
    <img
      src={OFFICIAL_LOGO_SRC}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface SplashWalkingOverlayProps {
  onFinish: () => void;
}

const SPLASH_STAGES: { phase: WalkLifePhase; label: string }[] = [
  { phase: 'child', label: 'Child' },
  { phase: 'teen', label: 'Teen' },
  { phase: 'adult', label: 'Adult' },
  { phase: 'older', label: 'Middle Age' },
  { phase: 'old', label: 'Elder' },
];

export const SplashWalkingOverlay: React.FC<SplashWalkingOverlayProps> = ({ onFinish }) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [leftPct, setLeftPct] = useState(5);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const stageTimer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % SPLASH_STAGES.length);
    }, 160);

    const walkTimer = window.setInterval(() => {
      setLeftPct((prev) => (prev >= 88 ? 5 : prev + 5.5));
      setProgress((prev) => Math.min(100, prev + 8));
    }, 50);

    const autoClose = window.setTimeout(() => {
      onFinish();
    }, 800);

    return () => {
      window.clearInterval(stageTimer);
      window.clearInterval(walkTimer);
      window.clearTimeout(autoClose);
    };
  }, [onFinish]);

  const currentStage = SPLASH_STAGES[stageIdx];

  return (
    <div
      onClick={onFinish}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onFinish();
      }}
      aria-label="MZANSILIFE Loading Screen - Tap to enter game"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between px-6 py-10 text-white cursor-pointer select-none overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0D1117 0%, #111827 55%, #090C12 100%)',
      }}
    >
      <div className="pt-4 flex flex-col items-center text-center gap-3">
        <OfficialBrandLogo
          className="w-28 h-28 rounded-2xl object-contain bg-black border border-white/20 shadow-2xl motion-reduce:animate-none"
          alt="MZANSILIFE Official Logo"
        />
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#FACC15]">
          MZANSILIFE
        </h1>
        <p className="text-xs sm:text-sm font-bold text-white/90 tracking-wide">
          v1.0 — The Real World Update · South African Life Simulator 🇿🇦
        </p>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#22D3EE]">
          Developed by Khoding Technologies
        </p>
      </div>

      <div className="w-full max-w-xs flex flex-col items-center gap-2">
        <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#FACC15] transition-all duration-100 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-black uppercase tracking-widest text-white/85">
          Growing up: {currentStage.label}
        </span>
        <span className="text-[11px] font-semibold text-white/65">
          Tap anywhere to play
        </span>
      </div>

      {/* Bottom Walking Stage Loop */}
      <div className="relative w-full max-w-md h-20 border-b-4 border-white/25 overflow-hidden">
        <div
          className="absolute bottom-0 transition-[left] duration-75 linear motion-reduce:transition-none"
          style={{ left: `${leftPct}%` }}
        >
          <WalkingCharacterSvg phase={currentStage.phase} moodEmoji="😊" />
        </div>
      </div>
    </div>
  );
};

interface OperationLoadingOverlayProps {
  visible: boolean;
  label?: string;
}

export const OperationLoadingOverlay: React.FC<OperationLoadingOverlayProps> = ({
  visible,
  label = 'Loading Mzansi World...',
}) => {
  if (!visible) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center gap-3 bg-black/80 backdrop-blur-md text-white px-6"
    >
      <OfficialBrandLogo
        className="w-20 h-20 rounded-2xl object-contain bg-black border border-white/20 shadow-xl animate-pulse motion-reduce:animate-none"
        alt="MZANSILIFE Loading"
      />
      <div className="text-sm font-extrabold tracking-wide text-[#FACC15]">{label}</div>
      <div className="text-[10.5px] uppercase tracking-widest text-white/60">
        Khoding Technologies
      </div>
    </div>
  );
};
