import type { SocialClassId } from './classSystem';

export type ChildLunchChoiceId = 'spend_lunch' | 'save_it' | 'buy_sweets' | 'share_friend';

export interface ChildLunchPromptState {
  id: string;
  age: number;
  months: number;
  socialClass: SocialClassId;
  classLabel: string;
  lunchAmount: number;
}

/**
 * Exact Child Lunch Money rules for Ages 5 to 13:
 * - Poor / Broke Kid: R10 at all ages 5-13 (stays same, never grows)
 * - Middle Class Kid: Age 5-7 = R20, Age 8-10 = R30, Age 11-13 = R50
 * - Rich Kid: Age 5-7 = R50, Age 8-10 = R80, Age 11-13 = R150
 */
export function getLunchMoneyAmount(age: number, socialClass: SocialClassId): number {
  if (age < 5 || age > 13) return 0;
  if (socialClass === 'BROKE') {
    return 10;
  }
  if (socialClass === 'MIDDLE') {
    if (age <= 7) return 20;
    if (age <= 10) return 30;
    return 50;
  }
  // RICH
  if (age <= 7) return 50;
  if (age <= 10) return 80;
  return 150;
}

export function getChildClassLabel(socialClass: SocialClassId): string {
  if (socialClass === 'RICH') return 'Rich';
  if (socialClass === 'MIDDLE') return 'Middle';
  return 'Poor';
}

export const ALLOWANCE_POPUP_INTERVAL_MONTHS = 17; // 1 year and 5 months

export function getTotalAgeMonths(ageYears: number, ageMonths: number): number {
  return ageYears * 12 + (ageMonths || 0);
}

export function shouldShowAllowancePopup(
  ageYears: number,
  ageMonths: number,
  lastAllowanceDecisionAgeMonths?: number | null
): boolean {
  if (ageYears < 5 || ageYears > 13) return false;
  if (typeof lastAllowanceDecisionAgeMonths !== 'number') return true;
  const currentTotalMonths = getTotalAgeMonths(ageYears, ageMonths);
  return currentTotalMonths - lastAllowanceDecisionAgeMonths >= ALLOWANCE_POPUP_INTERVAL_MONTHS;
}

export function createChildLunchPrompt(
  age: number,
  months: number,
  socialClass: SocialClassId
): ChildLunchPromptState | null {
  if (age < 5 || age > 13) return null;
  const lunchAmount = getLunchMoneyAmount(age, socialClass);
  return {
    id: `lunch_${age}_${months}_${Date.now()}`,
    age,
    months,
    socialClass,
    classLabel: getChildClassLabel(socialClass),
    lunchAmount,
  };
}

export function buildChildLunchExportJson(): string {
  return JSON.stringify(
    {
      system: 'MzansiLife Child Lunch Money System (Ages 5-13)',
      frequency_rule:
        'Show Lunch Money popup ONLY every 1 Year and 5 Months (17 months) using totalAgeMonths = (ageYears * 12) + ageMonths. Between popups (< 17 months), auto-apply player.allowancePreference silently.',
      tracked_fields: {
        lastAllowanceDecisionAgeMonths: 'total age in months when player last chose',
        allowancePreference: 'spend_lunch | save_it | buy_sweets | share_friend',
      },
      lunch_money_table: {
        Poor: { '5-7': 10, '8-10': 10, '11-13': 10, note: 'Stays same, never grows' },
        Middle: { '5-7': 20, '8-10': 30, '11-13': 50 },
        Rich: { '5-7': 50, '8-10': 80, '11-13': 150 },
      },
      choices: [
        { id: 'spend_lunch', label: '[1] Spend on Lunch', effects: { health: '+5', money: '-lunch_amount (spent)' } },
        { id: 'save_it', label: '[2] Save It', effects: { money: '+lunch_amount (saved)', health: '-2' } },
        { id: 'buy_sweets', label: '[3] Buy Sweets/Chips', effects: { happiness: '+10', health: '-3', money: '-lunch_amount (spent)' } },
        { id: 'share_friend', label: '[4] Share With Friend', effects: { relationship: '+10', money: '-lunch_amount (spent)' } },
      ],
    },
    null,
    2
  );
}

export function buildChildLunchPythonCode(): string {
  return `def get_lunch_money(age, family_class):
    if family_class == "Poor":
        return 10  # Stays same, never grows
    elif family_class == "Middle":
        if age <= 7:
            return 20
        elif age <= 10:
            return 30
        else:
            return 50
    elif family_class == "Rich":
        if age <= 7:
            return 50
        elif age <= 10:
            return 80
        else:
            return 150
    return 0


def apply_lunch_preference(player, lunch, preference):
    if preference == "spend":
        player.health = min(100, player.health + 5)
        player.money = max(0, player.money - lunch)
    elif preference == "save":
        # Keeps +lunch added this term
        player.health = max(0, player.health - 2)
    elif preference == "sweets":
        player.happiness = min(100, player.happiness + 10)
        player.health = max(0, player.health - 3)
        player.money = max(0, player.money - lunch)
    elif preference == "share":
        player.relationship = min(100, player.relationship + 10)
        player.money = max(0, player.money - lunch)


def on_plus_5_months(player):
    if 5 <= player.age <= 13:
        lunch = get_lunch_money(player.age, player.family_class)
        player.money += lunch
        current_total_months = (player.age * 12) + player.age_months
        last_dec = player.lastAllowanceDecisionAgeMonths
        if last_dec is None or (current_total_months - last_dec >= 17):
            # Show popup (every 1 year 5 months = 17 months)
            choice = player.choose_lunch_option()  # "spend" | "save" | "sweets" | "share"
            player.lastAllowanceDecisionAgeMonths = current_total_months
            player.allowancePreference = choice
            apply_lunch_preference(player, lunch, choice)
        else:
            # Auto-apply saved preference silently without popup
            apply_lunch_preference(player, lunch, player.allowancePreference or "spend")
    elif player.age > 13:
        player.run_allowance_or_job_system()
`;
}
