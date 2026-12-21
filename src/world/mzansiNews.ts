import { nextSeededRandom } from './economy';
import { WORLD_PROVINCE_DEFS } from './provinces';
import {
  ActiveWorldEvent,
  EconomyIndicators,
  GovernmentState,
  InfrastructureState,
  NewsCategoryId,
  WorldNewsArticle,
  WorldProvinceId,
} from './types';

/**
 * Generates fictional in-game Mzansi News strictly grounded in real simulated world events
 * and actual indicator shifts — never fabricating claims contradicting WorldState.
 */
export function generateMzansiNewsForPeriod(params: {
  year: number;
  months: number;
  periodStep: number;
  prevEconomy: EconomyIndicators;
  economy: EconomyIndicators;
  phaseChanged: boolean;
  infrastructure: InfrastructureState;
  government: GovernmentState;
  newlyTriggeredEvents: ActiveWorldEvent[];
  electionHeld: boolean;
  electionHeadline?: string;
  playerProvinceId: WorldProvinceId;
  rngState: number;
}): { articles: WorldNewsArticle[]; nextRngState: number } {
  const articles: WorldNewsArticle[] = [];
  let rng = params.rngState;

  const makeId = (suffix: string) =>
    `mnews_${params.periodStep}_${params.year}_${params.months}_${suffix}`;

  // 1. News directly from newly triggered simulated WorldEvents
  for (const ev of params.newlyTriggeredEvents) {
    articles.push({
      id: makeId(ev.id),
      fictionalTag: 'FICTIONAL IN-GAME NEWS',
      year: params.year,
      months: params.months,
      periodStep: params.periodStep,
      category: ev.category,
      headline: ev.title,
      summary: ev.summary,
      sourceEventId: ev.id,
      provinceId: ev.provinceId,
      impactNote: describeEventImpact(ev),
    });
  }

  // 2. Nonpartisan fictional election report when an election actually occurred
  if (params.electionHeld && params.electionHeadline) {
    articles.push({
      id: makeId('election'),
      fictionalTag: 'FICTIONAL IN-GAME NEWS',
      year: params.year,
      months: params.months,
      periodStep: params.periodStep,
      category: 'Politics',
      headline: `${params.government.administrationName} Secures ${params.year} Mandate`,
      summary: params.electionHeadline,
      impactNote: `Focus: ${params.government.focusPriority} · VAT ${(params.government.policies.vatRate * 100).toFixed(1)}%`,
    });
  }

  // 3. Economic cycle or SARB rate news when real changes occur
  const repoChanged = Math.abs(params.economy.repoRate - params.prevEconomy.repoRate) >= 0.25;
  if (params.phaseChanged || repoChanged) {
    articles.push({
      id: makeId('econ'),
      fictionalTag: 'FICTIONAL IN-GAME NEWS',
      year: params.year,
      months: params.months,
      periodStep: params.periodStep,
      category: 'Economy',
      headline: params.phaseChanged
        ? `SA Economy Enters ${params.economy.cyclePhase} Phase`
        : `Reserve Rate Adjusts to ${params.economy.repoRate.toFixed(2)}%`,
      summary: `Simulated GDP stands at ${params.economy.gdpGrowthRate.toFixed(1)}%, CPI inflation at ${params.economy.inflationRate.toFixed(1)}%, and USD/ZAR at R${params.economy.usdZarRate.toFixed(2)}.`,
      impactNote: `Prime lending ${params.economy.primeLendingRate.toFixed(2)}% · Savings avg ${params.economy.savingsInterestRate.toFixed(2)}%`,
    });
  }

  // 4. Keep feed lively (max 2-3 crisp items per period) with truthful snapshot bulletins if quiet
  if (articles.length === 0) {
    const roll = nextSeededRandom(rng);
    rng = roll.nextRngState;
    const prov = WORLD_PROVINCE_DEFS[params.playerProvinceId];

    const pool: { category: NewsCategoryId; headline: string; summary: string; impactNote: string }[] = [
      {
        category: 'National',
        headline: `National Pulse: ${params.economy.cyclePhase} Conditions Hold`,
        summary: `Consumer confidence measures ${params.economy.consumerConfidence}/100 while unemployment tracks at ${params.economy.unemploymentRate.toFixed(1)}%.`,
        impactNote: `Electricity reliability ${params.infrastructure.electricityReliability}% (Stage ${params.infrastructure.loadSheddingStage})`,
      },
      {
        category: 'Provincial',
        headline: `${prov.name} Regional Outlook Steady`,
        summary: `Cost-of-living index in ${prov.name} sits at ${prov.baseCostOfLiving.toFixed(2)}x national baseline with active trade across ${prov.capital}.`,
        impactNote: `Education access ${prov.educationAccess}% · Healthcare ${prov.healthcareAccess}%`,
      },
      {
        category: 'Infrastructure',
        headline:
          params.infrastructure.loadSheddingStage === 0
            ? 'Zero Load Shedding Held Across National Grid'
            : `Stage ${params.infrastructure.loadSheddingStage} Power Schedule Active`,
        summary: `National electricity reliability recorded ${params.infrastructure.electricityReliability}% alongside ${params.infrastructure.waterSupplyReliability}% water stability.`,
        impactNote: `Weather: ${params.infrastructure.climateCondition}`,
      },
    ];

    const picked = pool[Math.floor(roll.value * pool.length) % pool.length];
    articles.push({
      id: makeId(`pulse_${picked.category.toLowerCase()}`),
      fictionalTag: 'FICTIONAL IN-GAME NEWS',
      year: params.year,
      months: params.months,
      periodStep: params.periodStep,
      category: picked.category,
      headline: picked.headline,
      summary: picked.summary,
      provinceId: picked.category === 'Provincial' ? params.playerProvinceId : undefined,
      impactNote: picked.impactNote,
    });
  }

  return { articles, nextRngState: rng };
}

function describeEventImpact(ev: ActiveWorldEvent): string {
  const parts: string[] = [];
  if (ev.effects.gdpDelta) {
    parts.push(`GDP ${ev.effects.gdpDelta > 0 ? '+' : ''}${ev.effects.gdpDelta.toFixed(1)}%`);
  }
  if (ev.effects.inflationDelta) {
    parts.push(`CPI ${ev.effects.inflationDelta > 0 ? '+' : ''}${ev.effects.inflationDelta.toFixed(1)}%`);
  }
  if (ev.effects.electricityDelta) {
    parts.push(`Grid ${ev.effects.electricityDelta > 0 ? '+' : ''}${ev.effects.electricityDelta}%`);
  }
  if (ev.effects.usdZarDelta) {
    parts.push(`ZAR ${ev.effects.usdZarDelta < 0 ? 'stronger' : 'softer'}`);
  }
  return parts.length > 0 ? parts.join(' · ') : `${ev.remainingPeriods} periods remaining`;
}
