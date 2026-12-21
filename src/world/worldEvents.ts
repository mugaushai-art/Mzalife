import { nextSeededRandom } from './economy';
import { WORLD_PROVINCE_DEFS } from './provinces';
import { ActiveWorldEvent, EconomyIndicators, WorldEventDef, WorldProvinceId } from './types';

export const WORLD_EVENT_DEFINITIONS: WorldEventDef[] = [
  {
    id: 'solar_grid_surge',
    title: 'Utility-Scale Solar & Battery Rollout',
    category: 'Infrastructure',
    summaryTemplate: 'Major solar & battery facilities connected to the grid, easing Stage pressure in {province}.',
    baseProbability: 0.14,
    durationPeriods: 3,
    cooldownPeriods: 6,
    exclusiveGroup: 'power_grid',
    targetProvince: 'ANY',
    targetIndustry: 'energy',
    effects: { gdpDelta: 0.45, electricityDelta: 9, confidenceDelta: 6 },
  },
  {
    id: 'grid_generation_strain',
    title: 'Power Station Maintenance Outages',
    category: 'Infrastructure',
    summaryTemplate: 'Unplanned unit trips tightened electricity margins across {province} and national corridors.',
    baseProbability: 0.14,
    durationPeriods: 2,
    cooldownPeriods: 5,
    exclusiveGroup: 'power_grid',
    targetProvince: 'ANY',
    targetIndustry: 'energy',
    effects: { gdpDelta: -0.4, electricityDelta: -9, confidenceDelta: -5, costOfLivingMultDelta: 0.02 },
  },
  {
    id: 'tech_fintech_boom',
    title: 'Mzansi Tech & Cloud Investment Wave',
    category: 'Technology',
    summaryTemplate: 'Global venture capital backed software & fintech teams across {province}.',
    baseProbability: 0.11,
    durationPeriods: 3,
    cooldownPeriods: 6,
    targetProvince: 'gauteng',
    targetIndustry: 'technology',
    effects: { gdpDelta: 0.5, unemploymentDelta: -0.5, confidenceDelta: 6, usdZarDelta: -0.4 },
  },
  {
    id: 'coastal_tourism_record',
    title: 'Record Tourism & Conference Season',
    category: 'Business',
    summaryTemplate: 'International flights and packed venues lifted hospitality revenues across {province}.',
    baseProbability: 0.12,
    durationPeriods: 2,
    cooldownPeriods: 5,
    targetProvince: 'western_cape',
    targetIndustry: 'tourism',
    effects: { gdpDelta: 0.4, unemploymentDelta: -0.45, usdZarDelta: -0.35, confidenceDelta: 5 },
  },
  {
    id: 'port_freight_expansion',
    title: 'Durban & Rail Freight Corridor Upgrade',
    category: 'Business',
    summaryTemplate: 'Faster container turnaround in {province} cut wholesale shipping delays.',
    baseProbability: 0.1,
    durationPeriods: 3,
    cooldownPeriods: 6,
    targetProvince: 'kwazulu_natal',
    targetIndustry: 'logistics',
    effects: { gdpDelta: 0.38, inflationDelta: -0.35, confidenceDelta: 4 },
  },
  {
    id: 'el_nino_drought',
    title: 'Regional Dry Spell & Reservoir Alert',
    category: 'Weather',
    summaryTemplate: 'Low rainfall tightened dam reserves and raised grain prices in {province}.',
    baseProbability: 0.1,
    durationPeriods: 2,
    cooldownPeriods: 7,
    exclusiveGroup: 'climate_water',
    targetProvince: 'ANY',
    targetIndustry: 'agriculture',
    effects: { inflationDelta: 0.65, waterDelta: -8, costOfLivingMultDelta: 0.03 },
  },
  {
    id: 'bumper_harvest',
    title: 'Bumper Maize & Citrus Harvest',
    category: 'Weather',
    summaryTemplate: 'Steady rains delivered strong agricultural yields across {province}, cooling food inflation.',
    baseProbability: 0.11,
    durationPeriods: 2,
    cooldownPeriods: 6,
    exclusiveGroup: 'climate_water',
    targetProvince: 'free_state',
    targetIndustry: 'agriculture',
    effects: { gdpDelta: 0.35, inflationDelta: -0.55, waterDelta: 7, costOfLivingMultDelta: -0.02 },
  },
  {
    id: 'commodity_export_rally',
    title: 'Global Platinum & Minerals Rally',
    category: 'Economy',
    summaryTemplate: 'Higher mineral export prices strengthened trade balances and mining hiring in {province}.',
    baseProbability: 0.1,
    durationPeriods: 2,
    cooldownPeriods: 6,
    targetProvince: 'north_west',
    targetIndustry: 'mining',
    effects: { gdpDelta: 0.45, usdZarDelta: -0.65, unemploymentDelta: -0.35, confidenceDelta: 5 },
  },
  {
    id: 'global_oil_spike',
    title: 'Global Crude Oil & Fuel Shock',
    category: 'Economy',
    summaryTemplate: 'Higher international fuel benchmarks lifted petrol pump costs across Mzansi.',
    baseProbability: 0.1,
    durationPeriods: 2,
    cooldownPeriods: 7,
    effects: { inflationDelta: 0.75, usdZarDelta: 0.6, confidenceDelta: -5, costOfLivingMultDelta: 0.03 },
  },
  {
    id: 'clinic_modernization',
    title: 'Provincial Hospital & Clinic Upgrade',
    category: 'Healthcare',
    summaryTemplate: 'New diagnostic equipment and community clinics opened across {province}.',
    baseProbability: 0.09,
    durationPeriods: 3,
    cooldownPeriods: 7,
    targetProvince: 'ANY',
    targetIndustry: 'healthcare',
    effects: { healthAccessDelta: 8, confidenceDelta: 4 },
  },
  {
    id: 'tvet_skills_compact',
    title: 'National Artisan & STEM Bursary Compact',
    category: 'Education',
    summaryTemplate: 'Expanded bursaries & coding labs opened at TVETs and universities in {province}.',
    baseProbability: 0.1,
    durationPeriods: 3,
    cooldownPeriods: 7,
    targetProvince: 'ANY',
    targetIndustry: 'education',
    effects: { unemploymentDelta: -0.4, confidenceDelta: 4 },
  },
  {
    id: 'springbok_rugby_triumph',
    title: 'National Sports Championship Victory',
    category: 'Sports',
    summaryTemplate: 'Mzansi united in green and gold celebrations after a thrilling international triumph!',
    baseProbability: 0.09,
    durationPeriods: 1,
    cooldownPeriods: 6,
    targetProvince: 'ANY',
    targetIndustry: 'entertainment',
    effects: { confidenceDelta: 8, gdpDelta: 0.15 },
  },
  {
    id: 'amapiano_global_tour',
    title: 'Mzansi Music & Film Global Wave',
    category: 'Entertainment',
    summaryTemplate: 'Sold-out arena tours and streaming hits spotlighted {province} creators globally.',
    baseProbability: 0.09,
    durationPeriods: 2,
    cooldownPeriods: 6,
    targetProvince: 'gauteng',
    targetIndustry: 'entertainment',
    effects: { gdpDelta: 0.25, confidenceDelta: 5 },
  },
  {
    id: 'housing_credit_surge',
    title: 'First-Home Buyer Subsidy Expansion',
    category: 'Provincial',
    summaryTemplate: 'Lower transfer bottlenecks boosted residential estate construction in {province}.',
    baseProbability: 0.09,
    durationPeriods: 3,
    cooldownPeriods: 7,
    targetProvince: 'ANY',
    targetIndustry: 'construction',
    effects: { housingIndexDelta: 0.04, gdpDelta: 0.3, unemploymentDelta: -0.3 },
  },
];

export function stepWorldEvents(
  prevActive: ActiveWorldEvent[],
  prevCooldowns: Record<string, number>,
  currentYear: number,
  economy: EconomyIndicators,
  rngState: number
): {
  activeEvents: ActiveWorldEvent[];
  cooldowns: Record<string, number>;
  newlyTriggered: ActiveWorldEvent[];
  nextRngState: number;
} {
  let rng = rngState;

  // Decrement cooldowns & remaining durations
  const cooldowns: Record<string, number> = {};
  for (const [k, v] of Object.entries(prevCooldowns)) {
    if (v > 1) cooldowns[k] = v - 1;
  }

  const activeEvents: ActiveWorldEvent[] = prevActive
    .map((ev) => ({ ...ev, remainingPeriods: ev.remainingPeriods - 1 }))
    .filter((ev) => ev.remainingPeriods > 0);

  const newlyTriggered: ActiveWorldEvent[] = [];
  const activeIds = new Set(activeEvents.map((e) => e.id));
  const activeGroups = new Set(
    activeEvents
      .map((e) => WORLD_EVENT_DEFINITIONS.find((d) => d.id === e.id)?.exclusiveGroup)
      .filter(Boolean)
  );

  const provinceKeys = Object.keys(WORLD_PROVINCE_DEFS) as WorldProvinceId[];

  // Cap active world events at 3 so economy stays clear & legible
  if (activeEvents.length < 3) {
    for (const def of WORLD_EVENT_DEFINITIONS) {
      if (activeEvents.length >= 3) break;
      if (activeIds.has(def.id)) continue;
      if ((cooldowns[def.id] ?? 0) > 0) continue;
      if (def.exclusiveGroup && activeGroups.has(def.exclusiveGroup)) continue;
      if (def.minYear && currentYear < def.minYear) continue;

      // Cycle-weighted adjustment
      let prob = def.baseProbability;
      if (economy.cyclePhase === 'Boom' && (def.effects.gdpDelta ?? 0) > 0) prob *= 1.15;
      if (economy.cyclePhase === 'Recession' && (def.effects.gdpDelta ?? 0) < 0) prob *= 1.1;

      const roll = nextSeededRandom(rng);
      rng = roll.nextRngState;
      if (roll.value < prob * 0.45) {
        const provPick = nextSeededRandom(rng);
        rng = provPick.nextRngState;
        const provinceId: WorldProvinceId =
          def.targetProvince && def.targetProvince !== 'ANY'
            ? def.targetProvince
            : provinceKeys[Math.floor(provPick.value * provinceKeys.length) % provinceKeys.length];
        const provinceName = WORLD_PROVINCE_DEFS[provinceId].name;
        const summary = def.summaryTemplate.replace('{province}', provinceName);

        const created: ActiveWorldEvent = {
          id: def.id,
          title: def.title,
          category: def.category,
          provinceId,
          provinceName,
          industryId: def.targetIndustry,
          startedYear: currentYear,
          remainingPeriods: def.durationPeriods,
          summary,
          effects: def.effects,
        };

        activeEvents.push(created);
        newlyTriggered.push(created);
        activeIds.add(def.id);
        if (def.exclusiveGroup) activeGroups.add(def.exclusiveGroup);
        cooldowns[def.id] = def.cooldownPeriods;
      }
    }
  }

  return { activeEvents, cooldowns, newlyTriggered, nextRngState: rng };
}
