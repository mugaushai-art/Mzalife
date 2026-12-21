import {
  PRISON_COMMISSARY_CATALOG,
  PRISON_JOBS_CATALOG,
} from './copsAndPrison';
import { MOVIE_STORYLINES_50 } from './movieStorylines';
import {
  buildChildLunchExportJson,
  buildChildLunchPythonCode,
} from './childLunchSystem';

export function buildPrisonExportJson(): string {
  const payload = {
    game: 'MzansiLife',
    version: '2.1',
    child_lunch_money_system: JSON.parse(buildChildLunchExportJson()),
    prison_mode_swap: {
      rule: 'When player.in_prison == True, remove all free-man activities, relationships, assets, and jobs, and load ONLY prison equivalents.',
      gang_storyline_failed_rule:
        'If sentence_months >= 300 or is_life_sentence == True, set gang_storyline_failed = True, show "STORYLINE FAILED: Gang Storyline Failed", and unlock Prison Storylines.',
      activities: [
        { id: 'exercise_yard', label: 'Exercise Yard', effects: 'Health +10, Strength +5' },
        { id: 'work_shift', label: 'Work Shift', effects: 'Kitchen/Laundry +R50 Commissary, Behaviour +8' },
        { id: 'read_book', label: 'Read Book', effects: 'Smarts +5' },
        { id: 'pray', label: 'Pray', effects: 'Happiness +5, Behaviour +5' },
        { id: 'play_soccer', label: 'Play Soccer in Yard', effects: 'Respect +3' },
        { id: 'write_letter', label: 'Write Letter to Family', effects: 'Happiness +4, Family +6' },
        { id: 'family_visiting', label: 'Visit - Family Visiting Day', effects: 'Happiness +8 (+R100 chance)' },
      ],
      relationships: [
        'Mom - Visiting',
        'Dad - Visiting',
        'Cellmate Small Thabo - Friend',
        'Big Joe - Prison Boss - Bully',
        'Warder Van Der Merwe - Enemy',
        'Prison Pastor',
        'Lawyer - Parole',
        'Prison Nurse',
      ],
      assets_and_escape_tools: PRISON_COMMISSARY_CATALOG.map((item) => ({
        id: item.id,
        name: item.name,
        price_rand: item.price,
        kind: item.kind,
        risky: Boolean(item.risky),
        description: item.description,
      })),
      jobs: PRISON_JOBS_CATALOG.map((j) => ({
        id: j.id,
        title: j.title,
        commissary_pay: j.commissaryPay,
        behaviour_delta: j.behaviourDelta,
        smarts_delta: j.smartsDelta,
        health_delta: j.healthDelta,
      })),
    },
    escape_trial_and_error: {
      fail_penalties: [
        '+5 Years added to sentence',
        'Solitary Confinement (1 Month)',
        'Health -20',
        'Lose all Escape Tools & Prison Job',
        'KEEP all learned knowledge (+15% chance per clue on next try)',
      ],
      methods: [
        {
          id: 'climb_fence',
          label: 'Climb Fence',
          requirements: ['Wire Cutter', 'Strength >= 60', 'Civilian Clothes'],
        },
        {
          id: 'dig_tunnel',
          label: 'Dig Tunnel',
          requirements: ['Spoon', 'Tunnel progress >= 30 days', 'Prison Job == Laundry'],
        },
        {
          id: 'bribe_warder',
          label: 'Bribe Warder',
          requirements: ['R2000 Commissary/Bribe Money', 'Warder != Warder Van Der Merwe'],
        },
        {
          id: 'laundry_truck',
          label: 'Hide in Laundry Truck',
          requirements: ['Prison Job == Laundry', 'Small Thabo == Friend', 'Civilian Clothes'],
        },
      ],
    },
    storylines_50: MOVIE_STORYLINES_50.map((s) => ({
      number: s.number,
      id: s.id,
      title: s.title,
      genre: s.genre,
      trigger_rule: s.triggerRule,
      achievement: s.achievementTitle ?? `Storyline #${s.number}: ${s.title}`,
      logline: s.logline,
      acts: 3,
      episodes_count: s.episodes.length,
      scenes_count: s.episodes.length * 10,
      endings: s.endings,
    })),
  };

  return JSON.stringify(payload, null, 2);
}

export function buildPrisonAndStorylinesPythonCode(): string {
  const storySummaryLines = MOVIE_STORYLINES_50.map(
    (s) =>
      `    {"number": ${s.number}, "id": "${s.id}", "title": ${JSON.stringify(
        s.title
      )}, "genre": ${JSON.stringify(s.genre)}, "trigger": ${JSON.stringify(
        s.triggerRule
      )}, "achievement": ${JSON.stringify(
        s.achievementTitle ?? `Storyline #${s.number}: ${s.title}`
      )}, "good_ending": ${JSON.stringify(
        s.endings.goodTitle
      )}, "bad_ending": ${JSON.stringify(s.endings.badTitle)}},`
  ).join('\n');

  return `# ==========================================
# MZANSILIFE - PRISON MODE + ESCAPE TRIAL & ERROR + 50 STORYLINES
# Complete Python Engine Export (SA Version)
# ==========================================

import random

class Player:
    def __init__(self, name="Thabo"):
        self.name = name
        self.in_prison = False
        self.prison_name = None
        self.sentence_months = 0
        self.commissary = 0
        self.behaviour = 60
        self.respect = 25
        self.health = 100
        self.happiness = 75
        self.smarts = 60
        self.strength = 45
        self.stress = 20
        self.job = None
        self.prison_job = None
        self.assets = []
        self.tools = []
        self.knowledge = []
        self.tunnel_days = 0
        self.warder = "Warder Van Der Merwe"
        self.small_thabo_status = "Neutral"
        self.gang_storyline_failed = False
        self.achievements = []

def enter_prison(player, prison_name, sentence_months):
    player.in_prison = True
    player.prison_name = prison_name
    player.sentence_months = sentence_months
    player.job = None
    player.assets = ["Toothbrush", "Soap", "Orange Uniform"]
    player.tools = []
    if sentence_months >= 300:
        player.gang_storyline_failed = True
        print("STORYLINE FAILED: Gang Storyline Failed -> Prison Storylines Unlocked!")

def exit_prison(player):
    player.in_prison = False
    player.prison_name = None
    player.prison_job = None
    player.tools = []
    print("EXITED PRISON: Free-man Activities, Relationships, Assets, and Jobs restored.")

def get_activities(player):
    if player.in_prison:
        return [
            "Exercise Yard - Health +10, Strength +5",
            "Work Shift - Kitchen/Laundry - +R50 Commissary, Behaviour +8",
            "Read Book - Smarts +5",
            "Pray - Happiness +5, Behaviour +5",
            "Play Soccer in Yard - Respect +3",
            "Write Letter to Family",
            "Visit - Family Visiting Day",
        ]
    return ["Gym", "Cinema", "Club", "Travel", "Beach", "Mall", "Party"]

def get_relationships(player):
    if player.in_prison:
        return [
            "Mom - Visiting",
            "Dad - Visiting",
            "Cellmate Small Thabo - Friend",
            "Big Joe - Prison Boss - Bully",
            "Warder Van Der Merwe - Enemy",
            "Prison Pastor",
            "Lawyer - Parole",
            "Prison Nurse",
        ]
    return ["Friends", "Girlfriend", "Family", "Meet New People"]

def get_assets(player):
    if player.in_prison:
        return [
            "Toothbrush - R20",
            "Soap - R15",
            "Extra Blanket - R100",
            "Radio - R300",
            "Extra Food - R50",
            "Bible - R50",
            "Spoon - R20",
            "Civilian Clothes - R500",
            "Wire Cutter - R800",
            "Smuggled Phone - R1000 (RISKY)",
            "Fake ID - R1500",
            "Bribe Money - R2000",
        ]
    return ["Cars", "Houses", "Businesses"]

def get_jobs(player):
    if player.in_prison:
        return [
            "Kitchen - +R50 Commissary, Behaviour +8",
            "Laundry - +R50 Commissary",
            "Clean Toilets - +R30 Commissary",
            "Library - +R40 Commissary, Smarts +5",
            "Garden - +R40 Commissary, Health +5",
        ]
    return ["Developer", "Doctor", "Business Owner", "Taxi Driver"]

def attempt_escape(player, method):
    def fail(learned=None):
        if learned and learned not in player.knowledge:
            player.knowledge.append(learned)
        player.sentence_months += 60  # +5 Years
        player.health = max(5, player.health - 20)
        player.tools = []             # Wipe tools
        player.prison_job = None      # Lose job
        if player.sentence_months >= 300:
            player.gang_storyline_failed = True
        return False, learned

    if method == "climb_fence":
        if "Wire Cutter" not in player.tools:
            return fail("Fence needs Wire Cutter")
        if player.strength < 60:
            return fail("Fence climb needs Strength 60+ (Exercise Yard)")
        if "Civilian Clothes" not in player.tools:
            return fail("Fence weak on north side - wear Civilian Clothes")
    elif method == "dig_tunnel":
        if "Spoon" not in player.tools:
            return fail("Tunnel needs Spoon")
        if player.tunnel_days < 30:
            return fail("Tunnel takes 30+ days of digging")
        if player.prison_job != "Laundry":
            return fail("Tunnel exit connects under Laundry Room job")
    elif method == "bribe_warder":
        if "Bribe Money" not in player.tools and player.commissary < 2000:
            return fail("Bribe needs R2000 cash or Bribe Money tool")
        if player.warder == "Warder Van Der Merwe":
            player.warder = "Warder Nkosi"
            return fail("Van Der Merwe takes bribe and snitches")
    elif method == "laundry_truck":
        if player.prison_job != "Laundry":
            return fail("Need Laundry job to hide in the Laundry Truck")
        if player.small_thabo_status != "Friend":
            return fail("Need Small Thabo as Friend for Laundry Truck escape")
        if "Civilian Clothes" not in player.tools:
            return fail("Truck leaves Tuesday 6am - need Civilian Clothes")

    chance = min(0.92, 0.50 + 0.15 * len(player.knowledge))
    if random.random() < chance:
        exit_prison(player)
        return True, "Escaped!"
    return fail("Learned guard patrol timing")

STORYLINES_50 = [
${storySummaryLines}
]

# ==========================================
# CHILD LUNCH MONEY SYSTEM (AGES 5 TO 13)
# ==========================================

${buildChildLunchPythonCode()}
`;
}

export { buildChildLunchExportJson, buildChildLunchPythonCode };

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
