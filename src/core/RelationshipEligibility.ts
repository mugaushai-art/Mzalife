/**
 * Engine-level relationship eligibility & safety validator.
 * Prevents inappropriate romantic or intimate interactions between relatives
 * and enforces consenting-adult (18+) restrictions in both engine and UI layers.
 */
export type RelationshipKind =
  | 'mother'
  | 'father'
  | 'guardian'
  | 'sibling'
  | 'half_sibling'
  | 'step_sibling'
  | 'grandparent'
  | 'child'
  | 'grandchild'
  | 'cousin'
  | 'aunt'
  | 'uncle'
  | 'niece'
  | 'nephew'
  | 'in_law'
  | 'friend'
  | 'best_friend'
  | 'classmate'
  | 'colleague'
  | 'manager'
  | 'teacher'
  | 'lecturer'
  | 'romantic_partner'
  | 'spouse'
  | 'ex_partner'
  | 'neighbour'
  | 'business_partner'
  | 'rival'
  | 'stranger';

export type RelationshipActionKind =
  | 'chat'
  | 'compliment'
  | 'gift'
  | 'spend_time'
  | 'argue'
  | 'support'
  | 'flirt'
  | 'date'
  | 'propose'
  | 'marry'
  | 'intimate'
  | 'try_for_baby';

const BLOCKED_FAMILY_RELATIONS = new Set<RelationshipKind>([
  'mother',
  'father',
  'guardian',
  'sibling',
  'half_sibling',
  'step_sibling',
  'grandparent',
  'child',
  'grandchild',
  'cousin',
  'aunt',
  'uncle',
  'niece',
  'nephew',
  'in_law',
]);

const ROMANTIC_ACTIONS = new Set<RelationshipActionKind>(['flirt', 'date', 'propose', 'marry']);
const ADULT_INTIMATE_ACTIONS = new Set<RelationshipActionKind>(['intimate', 'try_for_baby']);

export interface EligibilityCheckInput {
  playerAge: number;
  targetAge: number;
  relationshipKind: RelationshipKind;
  action: RelationshipActionKind;
  isBloodOrLegalRelative?: boolean;
  consenting?: boolean;
}

export interface EligibilityCheckResult {
  allowed: boolean;
  reason?: string;
}

export function normalizeRelationshipKind(rawLabel: string): RelationshipKind {
  const s = (rawLabel || '').trim().toLowerCase();
  if (s.includes('in-law') || s.includes('in law')) return 'in_law';
  if (s.includes('grandmother') || s.includes('grandfather') || s.includes('grandparent') || s.includes('gogo') || s.includes('mkhulu') || s.includes('ouma') || s.includes('oupa')) return 'grandparent';
  if (s.includes('grandchild') || s.includes('grandson') || s.includes('granddaughter')) return 'grandchild';
  if (s.includes('step-sibling') || s.includes('step sibling') || s.includes('stepbrother') || s.includes('stepsister') || s.includes('step-brother') || s.includes('step-sister')) return 'step_sibling';
  if (s.includes('half-sibling') || s.includes('half sibling') || s.includes('half brother') || s.includes('half sister') || s.includes('half-brother') || s.includes('half-sister')) return 'half_sibling';
  if (s.includes('stepmother') || s.includes('step-mother') || s.includes('step mother')) return 'mother';
  if (s.includes('stepfather') || s.includes('step-father') || s.includes('step father')) return 'father';
  if (s.includes('stepson') || s.includes('stepdaughter') || s.includes('step-child') || s.includes('stepchild') || s.includes('adopted') || s.includes('foster child')) return 'child';
  if (s.includes('mother') || s === 'mom' || s === 'mama' || s === 'ma' || s.includes('my mom')) return 'mother';
  if (s.includes('father') || s === 'dad' || s === 'baba' || s.includes('my dad')) return 'father';
  if (s.includes('guardian')) return 'guardian';
  if (s.includes('niece')) return 'niece';
  if (s.includes('nephew')) return 'nephew';
  if (s.includes('sibling') || s.includes('brother') || s.includes('sister')) return 'sibling';
  if (s === 'child' || s === 'son' || s === 'daughter' || s.includes('my child') || s.includes('my son') || s.includes('my daughter')) return 'child';
  if (s.includes('cousin') || s.includes('umzala')) return 'cousin';
  if (s.includes('aunt') || s.includes('tannie') || s.includes('rakgadi') || s.includes('mamncane') || s.includes('ubabekazi')) return 'aunt';
  if (s.includes('uncle') || s === 'oom' || s.includes('malume')) return 'uncle';
  if (s.includes('ex-') || s.includes('ex ')) return 'ex_partner';
  if (s.includes('spouse') || s.includes('wife') || s.includes('husband')) return 'spouse';
  if (s.includes('boyfriend') || s.includes('girlfriend') || s.includes('fiancé') || s.includes('fiance') || s.includes('lover') || s === 'bae') return 'romantic_partner';
  if (s.includes('partner') && !s.includes('business')) return 'romantic_partner';
  if (s.includes('business')) return 'business_partner';
  if (s.includes('best friend')) return 'best_friend';
  if (s.includes('friend')) return 'friend';
  if (s.includes('classmate')) return 'classmate';
  if (s.includes('colleague') || s.includes('coworker') || s.includes('workmate')) return 'colleague';
  if (s.includes('manager') || s.includes('boss')) return 'manager';
  if (s.includes('teacher')) return 'teacher';
  if (s.includes('lecturer') || s.includes('professor')) return 'lecturer';
  if (s.includes('neighbour') || s.includes('neighbor')) return 'neighbour';
  if (s.includes('rival') || s.includes('enemy')) return 'rival';
  return 'stranger';
}

export function checkRelationshipActionEligibility(
  input: EligibilityCheckInput
): EligibilityCheckResult {
  const isRomantic = ROMANTIC_ACTIONS.has(input.action);
  const isIntimate = ADULT_INTIMATE_ACTIONS.has(input.action);

  if (!isRomantic && !isIntimate) {
    return { allowed: true };
  }

  // Reject non-finite or negative ages so NaN cannot bypass age gates
  if (
    !Number.isFinite(input.playerAge) ||
    !Number.isFinite(input.targetAge) ||
    input.playerAge < 0 ||
    input.targetAge < 0
  ) {
    return {
      allowed: false,
      reason: 'Valid ages are required for romantic or intimate interactions.',
    };
  }

  // Strictly block family / relative romance or intimacy
  if (input.isBloodOrLegalRelative || BLOCKED_FAMILY_RELATIONS.has(input.relationshipKind)) {
    return {
      allowed: false,
      reason: 'Romantic or intimate actions are not allowed with family members or relatives.',
    };
  }

  // Intimate actions and marriage strictly require consenting adults (18+)
  if (isIntimate || input.action === 'propose' || input.action === 'marry') {
    if (input.playerAge < 18 || input.targetAge < 18) {
      return {
        allowed: false,
        reason: 'This action is strictly restricted to consenting adults (18+).',
      };
    }
    if (input.consenting === false) {
      return {
        allowed: false,
        reason: 'Mutual consent is required for this action.',
      };
    }
  }

  // Teen dating/flirting restricted strictly to peers (no adult-minor romance!)
  if (isRomantic && (input.action === 'flirt' || input.action === 'date')) {
    const oneMinor = input.playerAge < 18 || input.targetAge < 18;
    const oneAdult = input.playerAge >= 18 || input.targetAge >= 18;
    if (oneMinor && oneAdult) {
      return {
        allowed: false,
        reason: 'Romantic interactions between adults and minors are not permitted.',
      };
    }
    if (input.playerAge < 13 || input.targetAge < 13) {
      return {
        allowed: false,
        reason: 'Romantic interactions are not available under age 13.',
      };
    }
  }

  return { allowed: true };
}
