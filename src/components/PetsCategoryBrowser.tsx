import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Lock } from 'lucide-react';
import { evaluateActionEligibility } from '../game/livingSocietyEngine';
import type { SocietyActionDef } from '../game/livingSocietyTypes';
import { formatRand, type SimState } from '../game/mylife';

export type PetsSubView =
  | 'MENU'
  | 'SHELTER'
  | 'CAT_BREEDERS'
  | 'DOG_BREEDERS'
  | 'EXOTIC'
  | 'HORSE_RANCH'
  | 'PET_STORE';

interface PetsCategoryBrowserProps {
  sim: SimState;
  actions: SocietyActionDef[];
  onSelectAction: (action: SocietyActionDef) => void;
}

const SHELTER_ANIMALS: Array<{
  id: string;
  icon: string;
  name: string;
  breedLabel: string;
  ageLabel: string;
  code: string;
}> = [
  { id: 'sh_keith', icon: '🐱', name: 'Keith', breedLabel: 'House Cat', ageLabel: '10-Year Old Cat', code: '1362' },
  { id: 'sh_max', icon: '🐕', name: 'Max', breedLabel: 'Africanis Mix', ageLabel: '4-Year Old Dog', code: '1361' },
  { id: 'sh_bella', icon: '🐶', name: 'Bella', breedLabel: 'Labrador Mix', ageLabel: '2-Year Old Dog', code: '1361' },
  { id: 'sh_milo', icon: '🐈', name: 'Milo', breedLabel: 'Tabby Cat', ageLabel: '3-Year Old Cat', code: '1362' },
  { id: 'sh_biscuit', icon: '🐰', name: 'Biscuit', breedLabel: 'Lop Rabbit', ageLabel: '1-Year Old Rabbit', code: '1363' },
  { id: 'sh_sky', icon: '🦜', name: 'Sky', breedLabel: 'Lovebird', ageLabel: '2-Year Old Bird', code: '1364' },
  { id: 'sh_bubbles', icon: '🐟', name: 'Bubbles', breedLabel: 'Goldfish', ageLabel: '1-Year Old Fish', code: '1365' },
];

const CAT_BREEDS = [
  'Abyssinian',
  'American Shorthair',
  'Bengal',
  'Birman',
  'Chartreux',
  'Himalayan',
  'Maine Coon',
  'Persian',
  'Ragdoll',
  'Savannah',
  'Siamese',
  'Sphynx',
];

const DOG_BREEDS = [
  'Australian Shepherd',
  'Beagle',
  'Bernese Mountain Dog',
  'Border Collie',
  'Boxer',
  'Bulldog',
  'Dachshund',
  'Doberman',
  'French Bulldog',
  'German Shepherd',
  'Golden Retriever',
  'Husky',
  'Labrador',
  'Poodle',
  'Pug',
  'Rottweiler',
];

const EXOTIC_LISTINGS: Array<{ id: string; icon: string; name: string; type: string; ageLabel: string; code: string }> = [
  { id: 'ex_cockatoo', icon: '🦜', name: 'Koko', type: 'Cockatoo', ageLabel: '4-Year Old Exotic Bird', code: '1364' },
  { id: 'ex_macaw', icon: '🦚', name: 'Rio', type: 'Blue Macaw', ageLabel: '3-Year Old Exotic Bird', code: '1364' },
  { id: 'ex_angora', icon: '🐇', name: 'Cloud', type: 'Angora Rabbit', ageLabel: '2-Year Old Exotic Rabbit', code: '1363' },
  { id: 'ex_koi', icon: '🐠', name: 'Zuma', type: 'Koi Fish', ageLabel: '2-Year Old Exotic Fish', code: '1365' },
];

const HORSE_BREEDS = [
  'Appaloosa',
  'Arabian',
  'Friesian',
  'Mustang',
  'Quarter Horse',
  'Thoroughbred',
];

const PET_STORE_PETS: Array<{
  id: string;
  icon: string;
  name: string;
  type: string;
  ageLabel: string;
  code: string;
}> = [
  { id: 'ps_turtle', icon: '🐢', name: 'Shelly', type: 'Turtle', ageLabel: '2-Year Old Turtle', code: '1365' },
  { id: 'ps_guinea', icon: '🐹', name: 'Peanut', type: 'Guinea Pig', ageLabel: '1-Year Old Guinea Pig', code: '1363' },
  { id: 'ps_finch', icon: '🐦', name: 'Pip', type: 'Finch', ageLabel: '1-Year Old Finch', code: '1364' },
  { id: 'ps_rabbit', icon: '🐰', name: 'Thumper', type: 'Rabbit', ageLabel: '6-Month Old Rabbit', code: '1363' },
  { id: 'ps_cockatoo', icon: '🦜', name: 'Sunny', type: 'Cockatoo', ageLabel: '3-Year Old Cockatoo', code: '1364' },
  { id: 'ps_gerbil', icon: '🐭', name: 'Nibbles', type: 'Gerbil', ageLabel: '1-Year Old Gerbil', code: '1363' },
  { id: 'ps_goldfish', icon: '🐟', name: 'Goldie', type: 'Goldfish', ageLabel: '1-Year Old Goldfish', code: '1365' },
  { id: 'ps_parakeet', icon: '🐦', name: 'Kiwi', type: 'Parakeet', ageLabel: '2-Year Old Parakeet', code: '1364' },
  { id: 'ps_cat', icon: '🐱', name: 'Mittens', type: 'Shorthair Cat', ageLabel: '1-Year Old Cat', code: '1362' },
  { id: 'ps_dog', icon: '🐕', name: 'Bruno', type: 'Mixed Puppy', ageLabel: '8-Month Old Dog', code: '1361' },
];

const CATEGORY_ROWS: Array<{
  id: Exclude<PetsSubView, 'MENU'>;
  emoji: string;
  title: string;
  subtitle: string;
}> = [
  { id: 'SHELTER', emoji: '🏠', title: 'Animal Shelter', subtitle: 'Rescue an animal in need' },
  { id: 'CAT_BREEDERS', emoji: '🐱', title: 'Cat Breeders', subtitle: 'Buy a pure bred cat' },
  { id: 'DOG_BREEDERS', emoji: '🐕', title: 'Dog Breeders', subtitle: 'Buy a pure bred dog' },
  { id: 'EXOTIC', emoji: '🦜', title: 'Exotic Pet Dealer', subtitle: 'Look for an exotic pet' },
  { id: 'HORSE_RANCH', emoji: '🐴', title: 'Horse Ranch', subtitle: 'Buy a horse' },
  { id: 'PET_STORE', emoji: '🛒', title: 'Pet Store', subtitle: 'Visit the pet store' },
];

const SHELTER_ACTION_CODES = new Set(['1392', '1397', '1398', '1400']);
const STORE_CARE_CODES = new Set(['1382', '1383', '1384', '1385', '1386', '1389']);

export const PetsCategoryBrowser: React.FC<PetsCategoryBrowserProps> = ({
  sim,
  actions,
  onSelectAction,
}) => {
  const [subView, setSubView] = useState<PetsSubView>('MENU');

  const actionByCode = useMemo(() => {
    const map = new Map<string, SocietyActionDef>();
    for (const a of actions) map.set(a.code, a);
    return map;
  }, [actions]);

  const otherCareActions = useMemo(
    () =>
      actions.filter(
        (a) =>
          !['1361', '1362', '1363', '1364', '1365'].includes(a.code) &&
          !SHELTER_ACTION_CODES.has(a.code) &&
          !STORE_CARE_CODES.has(a.code)
      ),
    [actions]
  );

  const renderActionRow = (act: SocietyActionDef) => {
    const elig = evaluateActionEligibility(sim, act);
    return (
      <button
        key={act.id}
        type="button"
        onClick={() => onSelectAction(act)}
        className="mz-row list-item w-full text-left hover:bg-[#21252F] transition-colors"
      >
        <div className="min-w-0 flex-1 space-y-1">
          <div
            className={`text-[15px] font-semibold leading-[1.35] whitespace-normal break-words ${
              elig.eligible ? 'text-white' : 'text-[#9AA3B2]'
            }`}
          >
            <span className="text-[12px] font-mono text-[#9AA3B2] tabular-nums mr-1.5">
              #{act.code}
            </span>
            {act.title}
          </div>
          <div className="text-[13px] text-[#9AA3B2] flex items-center gap-2 flex-wrap leading-[1.4]">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {act.durationLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className={act.costZar > 0 ? 'text-[#22C55E] font-semibold' : ''}>
              {act.costZar === 0 ? 'Free' : formatRand(act.costZar)}
            </span>
            {!elig.eligible && elig.reason && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#FACC15]">{elig.reason}</span>
              </>
            )}
          </div>
        </div>
        <span
          className={`shrink-0 min-w-[76px] h-[40px] px-3 rounded-full flex items-center justify-center text-[13px] font-bold ${
            elig.eligible
              ? 'bg-[#3B82F6] text-white'
              : 'bg-[#2A2E38] text-[#9AA3B2]'
          }`}
        >
          {elig.eligible ? 'Open' : 'Locked'}
        </span>
      </button>
    );
  };

  const renderMappedPetRow = (
    key: string,
    icon: string,
    primary: string,
    secondary: string | null,
    code: string
  ) => {
    const act = actionByCode.get(code);
    if (!act) return null;
    const elig = evaluateActionEligibility(sim, act);
    return (
      <button
        key={key}
        type="button"
        onClick={() => onSelectAction(act)}
        className="mz-row list-item w-full text-left hover:bg-[#21252F] transition-colors"
      >
        <div
          className="w-10 h-10 rounded-[12px] bg-[#0F1115] border border-[#2A2E38] flex items-center justify-center text-[22px] leading-none shrink-0"
          aria-hidden="true"
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <div
            className={`text-[15px] font-semibold leading-[1.35] whitespace-normal break-words ${
              elig.eligible ? 'text-white' : 'text-[#9AA3B2]'
            }`}
          >
            {primary}
          </div>
          {secondary && (
            <div className="text-[13px] text-[#9AA3B2] mt-0.5 leading-[1.4] whitespace-normal break-words">
              {secondary}
            </div>
          )}
          <div className="text-[12px] text-[#9AA3B2] mt-0.5 flex items-center gap-1.5 flex-wrap leading-[1.35]">
            <span className="font-mono">#{act.code}</span>
            <span>·</span>
            <span>{act.title}</span>
            <span>·</span>
            <span className={act.costZar > 0 ? 'text-[#22C55E] font-semibold' : ''}>
              {act.costZar === 0 ? 'Free' : formatRand(act.costZar)}
            </span>
            {!elig.eligible && elig.reason && (
              <>
                <span>·</span>
                <span className="text-[#FACC15]">{elig.reason}</span>
              </>
            )}
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-[#9AA3B2] shrink-0" />
      </button>
    );
  };

  // ==================== MAIN 6-ROW PETS CATEGORY MENU ====================
  if (subView === 'MENU') {
    return (
      <div>
        <div className="mz-list mb-4">
          {CATEGORY_ROWS.map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => setSubView(row.id)}
              className="mz-row list-item w-full text-left hover:bg-[#21252F] transition-colors"
            >
              <div
                className="w-10 h-10 rounded-[12px] bg-[#0F1115] border border-[#2A2E38] flex items-center justify-center text-[22px] leading-none shrink-0"
                aria-hidden="true"
              >
                {row.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-semibold text-white leading-[1.35] whitespace-normal break-words">
                  {row.title}
                </div>
                <div className="text-[13px] text-[#9AA3B2] mt-0.5 leading-[1.4] whitespace-normal break-words">
                  {row.subtitle}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#9AA3B2] shrink-0" />
            </button>
          ))}
        </div>

        <div>
          <div className="text-[16px] font-bold text-white mb-2.5">
            Pet Care &amp; Other Actions ({otherCareActions.length})
          </div>
          <div className="mz-list">{otherCareActions.map(renderActionRow)}</div>
        </div>
      </div>
    );
  }

  // ==================== SUB-LIST HEADER (Back arrow top-left + Title) ====================
  const meta = CATEGORY_ROWS.find((r) => r.id === subView)!;

  return (
    <div>
      <div className="flex items-center gap-3 pb-3 mb-3 border-b border-[#2A2E38]">
        <button
          type="button"
          onClick={() => setSubView('MENU')}
          aria-label="Back to Pets"
          className="w-11 h-11 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] flex items-center justify-center shrink-0"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="text-[18px] font-bold text-white leading-[1.25] whitespace-normal break-words">
            {meta.emoji} {meta.title}
          </h3>
          <p className="text-[13px] text-[#9AA3B2] leading-[1.35] whitespace-normal break-words">
            {meta.subtitle}
          </p>
        </div>
      </div>

      {subView === 'SHELTER' && (
        <div>
          <div className="mb-4">
            {SHELTER_ANIMALS.map((pet) =>
              renderMappedPetRow(
                pet.id,
                pet.icon,
                `${pet.name} (${pet.breedLabel})`,
                pet.ageLabel,
                pet.code
              )
            )}
          </div>

          <div>
            <div className="text-[16px] font-bold text-white mb-2.5">
              Shelter &amp; Rescue Actions
            </div>
            <div>
              {actions
                .filter((a) => SHELTER_ACTION_CODES.has(a.code))
                .map(renderActionRow)}
            </div>
          </div>
        </div>
      )}

      {subView === 'CAT_BREEDERS' && (
        <div>
          {CAT_BREEDS.map((breed) =>
            renderMappedPetRow(`cat_${breed}`, '🐱', breed, null, '1362')
          )}
        </div>
      )}

      {subView === 'DOG_BREEDERS' && (
        <div>
          {DOG_BREEDS.map((breed) =>
            renderMappedPetRow(`dog_${breed}`, '🐕', breed, null, '1361')
          )}
        </div>
      )}

      {subView === 'EXOTIC' && (
        <div>
          {EXOTIC_LISTINGS.map((pet) =>
            renderMappedPetRow(
              pet.id,
              pet.icon,
              `${pet.name} (${pet.type})`,
              pet.ageLabel,
              pet.code
            )
          )}
        </div>
      )}

      {subView === 'HORSE_RANCH' && (
        <div>
          <div className="mz-card border-[#FACC15]/40 text-[13px] text-[#FEF08A] flex items-center gap-2">
            <Lock className="w-4 h-4 shrink-0" />
            <span>Horse Ranch preview — no existing horse purchase action yet.</span>
          </div>
          <div>
            {HORSE_BREEDS.map((breed) => (
              <div key={breed} className="mz-row list-item">
                <div
                  className="w-10 h-10 rounded-[12px] bg-[#0F1115] border border-[#2A2E38] flex items-center justify-center text-[22px] leading-none shrink-0"
                  aria-hidden="true"
                >
                  🐴
                </div>
                <span className="flex-1 min-w-0 text-[15px] font-semibold text-[#9AA3B2] leading-[1.35] whitespace-normal break-words">
                  {breed}
                </span>
                <span className="text-[12px] text-[#9AA3B2] shrink-0">View only</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {subView === 'PET_STORE' && (
        <div>
          <div className="mb-4">
            {PET_STORE_PETS.map((pet) =>
              renderMappedPetRow(
                pet.id,
                pet.icon,
                `${pet.name} (${pet.type})`,
                pet.ageLabel,
                pet.code
              )
            )}
          </div>

          <div>
            <div className="text-[16px] font-bold text-white mb-2.5">
              Pet Store Supplies &amp; Services
            </div>
            <div>
              {actions
                .filter((a) => STORE_CARE_CODES.has(a.code))
                .map(renderActionRow)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
