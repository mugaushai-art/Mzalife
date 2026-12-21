import {
  SocietyActionDef,
  SocietyActionTargetType,
  SocietyCategoryId,
  SocietyOutcomeTemplate,
  SocietyPrereqKey,
  SocietyStatDelta,
  SocietySystemLink,
} from './livingSocietyTypes';

export interface RawActionSpec {
  code: string;
  title: string;
  targetType?: SocietyActionTargetType;
  minAge?: number;
  maxAge?: number;
  prereqs?: SocietyPrereqKey[];
  prereqLabel?: string;
  requiresConsent?: boolean;
  costZar?: number;
  durationLabel?: string;
  durationMinutes?: number;
  cooldownTurns?: number;
  simulationNotice?: 'health' | 'gambling' | 'civic' | 'crime';
  delta?: SocietyStatDelta;
  badDelta?: SocietyStatDelta;
  flagSet?: string[];
  flagClear?: string[];
  counterAdd?: Record<string, number>;
  successText?: string;
  mixedText?: string;
  memoryTag?: string;
  flavor?: string;
}

export interface CategoryBuildDefaults {
  category: SocietyCategoryId;
  mappedSystem: SocietySystemLink;
  defaultTarget: SocietyActionTargetType;
  defaultMinAge: number;
  defaultMaxAge: number;
  defaultPrereqs: SocietyPrereqKey[];
  defaultPrereqLabel: string;
  defaultDurationLabel: string;
  defaultDurationMinutes: number;
  defaultCooldownTurns: number;
  requiresConsent?: boolean;
  simulationNotice?: 'health' | 'gambling' | 'civic' | 'crime';
  defaultFlavor: string;
}

export function buildCategoryActions(
  defaults: CategoryBuildDefaults,
  specs: RawActionSpec[]
): SocietyActionDef[] {
  return specs.map((s) => {
    const minAge = s.minAge ?? defaults.defaultMinAge;
    const maxAge = s.maxAge ?? defaults.defaultMaxAge;
    const prereqs = s.prereqs ?? defaults.defaultPrereqs;
    const targetType = s.targetType ?? defaults.defaultTarget;
    const costZar = s.costZar ?? 0;
    const durationLabel = s.durationLabel ?? defaults.defaultDurationLabel;
    const durationMinutes = s.durationMinutes ?? defaults.defaultDurationMinutes;
    const cooldownTurns = s.cooldownTurns ?? defaults.defaultCooldownTurns;
    const delta = s.delta ?? { happiness: 3 };
    const badDelta: SocietyStatDelta = s.badDelta ?? {
      happiness: -2,
      relDelta: delta.relDelta && delta.relDelta > 0 ? -2 : undefined,
    };

    const primarySuccess: SocietyOutcomeTemplate = {
      label: 'Positive Outcome',
      summary:
        s.successText ??
        `You completed "${s.title}" in MzansiLife and felt good about how it played out.`,
      tone: 'good',
      weight: 76,
      delta,
      flagSet: s.flagSet,
      flagClear: s.flagClear,
      counterAdd: s.counterAdd,
    };

    const secondaryOutcome: SocietyOutcomeTemplate = {
      label: 'Complication',
      summary:
        s.mixedText ??
        `You tried "${s.title}", though small delays or awkward moments made the outcome mixed.`,
      tone: badDelta.wantedDelta || (badDelta.health ?? 0) < -3 ? 'bad' : 'normal',
      weight: 24,
      delta: badDelta,
    };

    return {
      id: `ACT_${s.code}`,
      code: s.code,
      title: s.title,
      category: defaults.category,
      actor: 'player',
      targetType,
      minAge,
      maxAge,
      prereqs,
      prereqLabel: s.prereqLabel ?? defaults.defaultPrereqLabel,
      requiresConsent: s.requiresConsent ?? defaults.requiresConsent,
      costZar,
      durationLabel,
      durationMinutes,
      cooldownTurns,
      mappedSystem: defaults.mappedSystem,
      simulationNotice: s.simulationNotice ?? defaults.simulationNotice,
      outcomes: [primarySuccess, secondaryOutcome],
      memoryTag: s.memoryTag ?? s.title.toLowerCase(),
      localizedFlavor: s.flavor ?? defaults.defaultFlavor,
    };
  });
}
