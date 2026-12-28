import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import {
  buyFarmMachinery,
  calculateExpectedHarvestIncome,
  ensureFarmingState,
  extendFarmLease,
  FARM_CROPS,
  FARM_LAND_CARE,
  FARM_LAND_PRICES,
  FARM_MACHINERY_COSTS,
  FARM_WORKER_COSTS,
  fireFarmWorker,
  getFarmSpeedMultiplier,
  getOwnedMachineryList,
  harvestFarmCrop,
  hireFarmWorker,
  leaseFarmland,
  payFarmWorkerWages,
  plantFarmCrop,
  prepareFarmSeedbed,
  purchaseFarmland,
  repairFarmMachinery,
  sellFarmHarvest,
  sellOrLeaveFarmland,
  testFarmSoil,
  type FarmActionResult,
} from '../game/farmingHub';
import { formatRand, type SimState } from '../game/mylife';

interface FarmingHubModalProps {
  sim: SimState;
  onUpdateSim: (nextSim: SimState, msg?: string) => void;
  onClose: () => void;
}

export const FarmingHubModal: React.FC<FarmingHubModalProps> = ({
  sim,
  onUpdateSim,
  onClose,
}) => {
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const farm = useMemo(() => ensureFarmingState(sim), [sim]);
  const hasLand = farm.landStatus !== 'none';
  const ownedMachinery = useMemo(() => getOwnedMachineryList(farm), [farm]);
  const speedMult = useMemo(() => getFarmSpeedMultiplier(farm), [farm]);
  const expectedIncome = useMemo(() => calculateExpectedHarvestIncome(farm), [farm]);
  const wageDue = farm.workersCount * FARM_WORKER_COSTS.wagePerWorkerZar;

  const runAction = (res: FarmActionResult) => {
    setFeedback({ ok: res.ok, msg: res.msg });
    if (res.ok) {
      onUpdateSim(res.state, res.msg);
    }
  };

  const renderSectionTitle = (label: string) => (
    <div className="text-[16px] font-bold text-white pt-4 pb-2 leading-[1.35]">
      {label}
    </div>
  );

  const renderActionRow = (opts: {
    key: string;
    emoji: string;
    title: string;
    subtitle: string;
    rightLabel?: string;
    disabled?: boolean;
    tone?: 'default' | 'emerald' | 'amber' | 'red';
    onClick: () => void;
  }) => {
    const rightColor =
      opts.tone === 'emerald'
        ? 'text-[#22C55E]'
        : opts.tone === 'amber'
          ? 'text-[#FACC15]'
          : opts.tone === 'red'
            ? 'text-[#EF4444]'
            : 'text-[#9AA3B2]';

    return (
      <button
        key={opts.key}
        type="button"
        disabled={opts.disabled}
        onClick={opts.onClick}
        className={`mz-row list-item w-full text-left transition-colors ${
          opts.disabled
            ? 'cursor-not-allowed'
            : 'hover:bg-[#21252F]'
        }`}
      >
        <div className="w-10 h-10 rounded-[12px] bg-[#0F1115] border border-[#2A2E38] flex items-center justify-center text-[20px] leading-none shrink-0">
          {opts.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className={`text-[15px] font-semibold leading-[1.35] whitespace-normal break-words ${opts.disabled ? 'text-[#9AA3B2]' : 'text-white'}`}>
            {opts.title}
          </div>
          <div className="text-[13px] text-[#9AA3B2] mt-0.5 leading-[1.4] whitespace-normal break-words">
            {opts.subtitle}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {opts.rightLabel && (
            <span className={`text-[13px] font-bold tabular-nums ${opts.disabled ? 'text-[#9AA3B2]' : rightColor}`}>
              {opts.rightLabel}
            </span>
          )}
          {opts.disabled ? (
            <Lock className="w-4 h-4 text-[#9AA3B2]" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[#9AA3B2]" />
          )}
        </div>
      </button>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Farming Hub"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92dvh] bg-[#0F1115] text-white rounded-[16px] border border-[#2A2E38] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-20 shrink-0 px-4 py-3 border-b border-[#2A2E38] bg-[#0F1115] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to Activities"
            className="min-h-[44px] px-3 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] flex items-center gap-1 text-[13px] font-bold text-white shrink-0 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <div className="min-w-0 flex-1 text-center">
            <h2 className="text-[20px] font-bold leading-[1.25] whitespace-normal break-words">
              🌾 Farming Hub
            </h2>
            <p className="text-[13px] text-[#9AA3B2] tabular-nums leading-[1.35] mt-0.5 whitespace-normal break-words">
              Age {sim.age} · Wallet:{' '}
              <span className="text-[#22C55E] font-semibold">{formatRand(sim.money)}</span>
              {sim.job?.id === 'farmer' ? ' · Job: Farmer' : ''}
            </p>
          </div>
          <div className="w-[44px] shrink-0" aria-hidden="true" />
        </header>

        {/* Scrollable Content */}
        <div className="mz-modal-scroll">
          {feedback && (
            <div
              className={`mz-card text-[13px] font-semibold leading-[1.4] whitespace-normal break-words ${
                feedback.ok
                  ? 'border-[#22C55E]/50 text-[#86EFAC]'
                  : 'border-[#EF4444]/50 text-[#FCA5A5]'
              }`}
            >
              {feedback.msg}
            </div>
          )}

          {!hasLand ? (
            /* NO LAND: Show ONLY these 2 options */
            <div>
              {renderActionRow({
                key: 'lease_1281',
                emoji: '📜',
                title: 'Lease farmland',
                subtitle: `#${FARM_LAND_PRICES.leaseCode} · ${FARM_LAND_PRICES.leaseSizeHa} ha · ${FARM_LAND_PRICES.leaseMonths} months · Age ${FARM_LAND_PRICES.leaseMinAge}+`,
                rightLabel: formatRand(FARM_LAND_PRICES.leaseCostZar),
                tone: 'emerald',
                disabled: sim.age < FARM_LAND_PRICES.leaseMinAge || sim.money < FARM_LAND_PRICES.leaseCostZar,
                onClick: () => runAction(leaseFarmland(sim)),
              })}
              {renderActionRow({
                key: 'purchase_1282',
                emoji: '🚜',
                title: 'Purchase farmland',
                subtitle: `#${FARM_LAND_PRICES.purchaseCode} · ${FARM_LAND_PRICES.purchaseSizeHa} ha · Permanent ownership · Age ${FARM_LAND_PRICES.purchaseMinAge}+`,
                rightLabel: formatRand(FARM_LAND_PRICES.purchaseCostZar),
                tone: 'emerald',
                disabled: sim.age < FARM_LAND_PRICES.purchaseMinAge || sim.money < FARM_LAND_PRICES.purchaseCostZar,
                onClick: () => runAction(purchaseFarmland(sim)),
              })}
            </div>
          ) : (
            /* LAND OWNED OR LEASED: Management Dashboard */
            <>
              {/* Status Summary Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
                <div className="p-3.5 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-[#9AA3B2]">Land status</div>
                  <div className="text-[15px] font-semibold text-white mt-1 leading-[1.3]">
                    {farm.landStatus === 'owned' ? 'Owned' : 'Leased'}
                  </div>
                  <div className="text-[12px] text-[#9AA3B2] mt-0.5 leading-[1.3]">
                    {farm.landStatus === 'leased'
                      ? `${farm.leaseMonthsRemaining} mo left`
                      : 'Permanent deed'}
                  </div>
                </div>

                <div className="p-3.5 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-[#9AA3B2]">Land size</div>
                  <div className="text-[15px] font-semibold text-white mt-1 tabular-nums leading-[1.3]">
                    {farm.landSizeHa} ha
                  </div>
                  <div className="text-[12px] text-[#9AA3B2] mt-0.5 leading-[1.3]">
                    Soil {farm.soilQuality}%{farm.seedbedPrepared ? ' · Seedbed ✓' : ''}
                  </div>
                </div>

                <div className="p-3.5 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-[#9AA3B2]">Current crop</div>
                  <div className="text-[15px] font-semibold text-white mt-1 leading-[1.3] whitespace-normal break-words">
                    {farm.currentCrop
                      ? `${farm.currentCrop.emoji} ${farm.currentCrop.label}`
                      : farm.storedHarvest
                        ? `${farm.storedHarvest.emoji} Stored`
                        : 'None'}
                  </div>
                  <div className="text-[12px] text-[#9AA3B2] mt-0.5 tabular-nums leading-[1.3]">
                    {farm.currentCrop
                      ? `${farm.currentCrop.growthPct}% grown`
                      : farm.storedHarvest
                        ? 'Ready to sell'
                        : 'Plant a crop'}
                  </div>
                </div>

                <div className="p-3.5 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-[#9AA3B2]">Workers employed</div>
                  <div className="text-[15px] font-semibold text-white mt-1 tabular-nums leading-[1.3]">
                    {farm.workersCount} / {FARM_WORKER_COSTS.maxWorkers}
                  </div>
                  <div className="text-[12px] text-[#9AA3B2] mt-0.5 leading-[1.3]">
                    {farm.workersCount === 0
                      ? 'Solo farmer'
                      : farm.wagesPaidForCycle
                        ? 'Wages paid (+30%)'
                        : 'Wages unpaid (+22%)'}
                  </div>
                </div>

                <div className="p-3.5 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-[#9AA3B2]">Machinery owned</div>
                  <div className="text-[15px] font-semibold text-white mt-1 leading-[1.3] whitespace-normal break-words">
                    {ownedMachinery.length > 0 ? ownedMachinery.join(', ') : 'None'}
                  </div>
                  <div className="text-[12px] text-[#9AA3B2] mt-0.5 tabular-nums leading-[1.3]">
                    Speed {speedMult}x · Cond {farm.machineryCondition}%
                  </div>
                </div>

                <div className="p-3.5 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38] min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-[#9AA3B2]">Expected harvest income</div>
                  <div className="text-[15px] font-semibold text-[#22C55E] mt-1 tabular-nums leading-[1.3]">
                    {formatRand(expectedIncome)}
                  </div>
                  <div className="text-[12px] text-[#9AA3B2] mt-0.5 tabular-nums leading-[1.3]">
                    Total earned {formatRand(farm.totalHarvestIncome)}
                  </div>
                </div>
              </div>

              {/* 1. Choose Crop */}
              <div className="space-y-1.5">
                {renderSectionTitle('Choose Crop')}
                {FARM_CROPS.map((crop) => {
                  const est = calculateExpectedHarvestIncome(farm, crop.id);
                  const blocked =
                    Boolean(farm.currentCrop && !farm.currentCrop.harvested) ||
                    sim.money < crop.plantCostZar;
                  return renderActionRow({
                    key: `crop_${crop.id}`,
                    emoji: crop.emoji,
                    title: crop.label,
                    subtitle: `#${crop.code} · Est. harvest ${formatRand(est)}`,
                    rightLabel: formatRand(crop.plantCostZar),
                    tone: 'emerald',
                    disabled: blocked,
                    onClick: () => runAction(plantFarmCrop(sim, crop.id)),
                  });
                })}
              </div>

              {/* 2. Land Care */}
              <div className="space-y-1.5">
                {renderSectionTitle('Land Care')}
                {renderActionRow({
                  key: 'test_soil',
                  emoji: '🧪',
                  title: 'Test soil',
                  subtitle: `#${FARM_LAND_CARE.testSoilCode} · Check & enrich soil (Smarts +3, Soil +8%)`,
                  rightLabel: formatRand(FARM_LAND_CARE.testSoilCostZar),
                  tone: 'emerald',
                  disabled: sim.money < FARM_LAND_CARE.testSoilCostZar,
                  onClick: () => runAction(testFarmSoil(sim)),
                })}
                {renderActionRow({
                  key: 'prepare_seedbed',
                  emoji: '⛏️',
                  title: 'Prepare seedbed',
                  subtitle: `#${FARM_LAND_CARE.seedbedCode} · ${
                    farm.seedbedPrepared
                      ? 'Already prepared (+15% yield ready)'
                      : '+15% harvest yield & +20% starting growth'
                  }`,
                  rightLabel: farm.seedbedPrepared ? 'Done' : 'Free',
                  tone: 'emerald',
                  disabled: farm.seedbedPrepared,
                  onClick: () => runAction(prepareFarmSeedbed(sim)),
                })}
              </div>

              {/* 3. Employ People */}
              <div className="space-y-1.5">
                {renderSectionTitle('Employ People')}
                {renderActionRow({
                  key: 'hire_worker',
                  emoji: '👷',
                  title: 'Hire farm worker',
                  subtitle: `#${FARM_WORKER_COSTS.hireCode} · Workers boost harvest yield (${farm.workersCount}/${FARM_WORKER_COSTS.maxWorkers})`,
                  rightLabel: formatRand(FARM_WORKER_COSTS.hireCostZar),
                  tone: 'emerald',
                  disabled:
                    farm.workersCount >= FARM_WORKER_COSTS.maxWorkers ||
                    sim.money < FARM_WORKER_COSTS.hireCostZar,
                  onClick: () => runAction(hireFarmWorker(sim)),
                })}
                {renderActionRow({
                  key: 'fire_worker',
                  emoji: '👋',
                  title: 'Fire worker',
                  subtitle: 'Remove 1 employed farm worker',
                  rightLabel: farm.workersCount > 0 ? 'Free' : 'None',
                  disabled: farm.workersCount <= 0,
                  onClick: () => runAction(fireFarmWorker(sim)),
                })}
                {renderActionRow({
                  key: 'pay_wages',
                  emoji: '💸',
                  title: 'Pay wages',
                  subtitle:
                    farm.workersCount <= 0
                      ? 'Hire a worker first'
                      : farm.wagesPaidForCycle
                        ? 'Paid for this cycle (+30% per worker)'
                        : `${formatRand(FARM_WORKER_COSTS.wagePerWorkerZar)}/worker · Boosts worker yield to +30%`,
                  rightLabel:
                    farm.workersCount <= 0
                      ? '—'
                      : farm.wagesPaidForCycle
                        ? 'Paid'
                        : formatRand(wageDue),
                  tone: 'amber',
                  disabled:
                    farm.workersCount <= 0 ||
                    farm.wagesPaidForCycle ||
                    sim.money < wageDue,
                  onClick: () => runAction(payFarmWorkerWages(sim)),
                })}
              </div>

              {/* 4. Machinery */}
              <div className="space-y-1.5">
                {renderSectionTitle('Machinery')}
                {renderActionRow({
                  key: 'buy_tractor',
                  emoji: '🚜',
                  title: 'Buy tractor',
                  subtitle: '+30% harvest income & +0.35x growth speed',
                  rightLabel: farm.machinery.tractor ? 'Owned' : formatRand(FARM_MACHINERY_COSTS.tractor),
                  tone: 'emerald',
                  disabled: farm.machinery.tractor || sim.money < FARM_MACHINERY_COSTS.tractor,
                  onClick: () => runAction(buyFarmMachinery(sim, 'tractor')),
                })}
                {renderActionRow({
                  key: 'buy_irrigation',
                  emoji: '💧',
                  title: 'Buy irrigation',
                  subtitle: '+25% harvest income & +0.40x growth speed',
                  rightLabel: farm.machinery.irrigation ? 'Owned' : formatRand(FARM_MACHINERY_COSTS.irrigation),
                  tone: 'emerald',
                  disabled: farm.machinery.irrigation || sim.money < FARM_MACHINERY_COSTS.irrigation,
                  onClick: () => runAction(buyFarmMachinery(sim, 'irrigation')),
                })}
                {renderActionRow({
                  key: 'buy_tools',
                  emoji: '🧰',
                  title: 'Buy tools',
                  subtitle: '+15% harvest income & +0.20x growth speed',
                  rightLabel: farm.machinery.tools ? 'Owned' : formatRand(FARM_MACHINERY_COSTS.tools),
                  tone: 'emerald',
                  disabled: farm.machinery.tools || sim.money < FARM_MACHINERY_COSTS.tools,
                  onClick: () => runAction(buyFarmMachinery(sim, 'tools')),
                })}
                {renderActionRow({
                  key: 'repair_machinery',
                  emoji: '🔧',
                  title: 'Repair machinery',
                  subtitle:
                    ownedMachinery.length === 0
                      ? 'Buy machinery first'
                      : `Current condition: ${farm.machineryCondition}%`,
                  rightLabel:
                    ownedMachinery.length === 0
                      ? '—'
                      : farm.machineryCondition >= 100
                        ? '100%'
                        : formatRand(FARM_MACHINERY_COSTS.repair),
                  tone: 'amber',
                  disabled:
                    ownedMachinery.length === 0 ||
                    farm.machineryCondition >= 100 ||
                    sim.money < FARM_MACHINERY_COSTS.repair,
                  onClick: () => runAction(repairFarmMachinery(sim)),
                })}
              </div>

              {/* 5. Harvest & Sell */}
              <div className="space-y-1.5">
                {renderSectionTitle('Harvest & Sell')}
                {renderActionRow({
                  key: 'harvest_crop',
                  emoji: '🧺',
                  title: 'Harvest crop',
                  subtitle: farm.currentCrop
                    ? `${farm.currentCrop.emoji} ${farm.currentCrop.label} · ${farm.currentCrop.growthPct}% grown${
                        farm.currentCrop.growthPct < 100 ? ' (early harvest allowed)' : ' (full yield!)'
                      }`
                    : 'Plant a crop first',
                  rightLabel: farm.currentCrop ? `${farm.currentCrop.growthPct}%` : '—',
                  tone: 'emerald',
                  disabled: !farm.currentCrop || Boolean(farm.storedHarvest),
                  onClick: () => runAction(harvestFarmCrop(sim)),
                })}
                {renderActionRow({
                  key: 'sell_harvest',
                  emoji: '💰',
                  title: 'Sell harvest',
                  subtitle: farm.storedHarvest
                    ? `${farm.storedHarvest.emoji} ${farm.storedHarvest.label} (${farm.storedHarvest.yieldPct}% yield) ready to sell`
                    : 'Harvest a crop first',
                  rightLabel: farm.storedHarvest ? formatRand(farm.storedHarvest.estimatedValueZar) : '—',
                  tone: 'emerald',
                  disabled: !farm.storedHarvest,
                  onClick: () => runAction(sellFarmHarvest(sim)),
                })}
              </div>

              {/* 6. Land Options */}
              <div className="space-y-1.5 pb-4">
                {renderSectionTitle('Land Options')}
                {renderActionRow({
                  key: 'extend_lease',
                  emoji: '📜',
                  title: 'Extend lease',
                  subtitle:
                    farm.landStatus === 'leased'
                      ? `Add ${FARM_LAND_PRICES.leaseMonths} months (${farm.leaseMonthsRemaining} mo left)`
                      : 'Only available on leased land',
                  rightLabel:
                    farm.landStatus === 'leased' ? formatRand(FARM_LAND_PRICES.leaseCostZar) : 'Owned',
                  tone: 'amber',
                  disabled:
                    farm.landStatus !== 'leased' || sim.money < FARM_LAND_PRICES.leaseCostZar,
                  onClick: () => runAction(extendFarmLease(sim)),
                })}
                {renderActionRow({
                  key: 'buy_leased_land',
                  emoji: '🏡',
                  title: 'Buy leased land',
                  subtitle:
                    farm.landStatus === 'leased'
                      ? `Convert to Owned (${FARM_LAND_PRICES.purchaseSizeHa} ha permanent deed)`
                      : 'Already owned',
                  rightLabel:
                    farm.landStatus === 'leased' ? formatRand(FARM_LAND_PRICES.purchaseCostZar) : 'Owned',
                  tone: 'emerald',
                  disabled:
                    farm.landStatus !== 'leased' || sim.money < FARM_LAND_PRICES.purchaseCostZar,
                  onClick: () => runAction(purchaseFarmland(sim)),
                })}
                {renderActionRow({
                  key: 'sell_land',
                  emoji: '🚪',
                  title: 'Sell land',
                  subtitle:
                    farm.landStatus === 'owned'
                      ? `Sell your ${farm.landSizeHa} ha farm${sim.job?.id === 'farmer' ? ' (removes Farmer job)' : ''}`
                      : `Leave leased land${sim.job?.id === 'farmer' ? ' (removes Farmer job)' : ''}`,
                  rightLabel:
                    farm.landStatus === 'owned'
                      ? formatRand(FARM_LAND_PRICES.sellOwnedLandZar)
                      : 'End lease',
                  tone: 'red',
                  onClick: () => runAction(sellOrLeaveFarmland(sim)),
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
