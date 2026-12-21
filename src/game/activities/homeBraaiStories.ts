import { ActivityChoiceDef, ActivityStorylineDef } from './activityTypes';

const hb = (
  idx: number,
  title: string,
  emoji: string,
  description: string,
  choices: ActivityChoiceDef[]
): ActivityStorylineDef => ({
  id: `act_hb_${String(idx).padStart(2, '0')}`,
  category: 'home_braai',
  title,
  emoji,
  description,
  choices,
});

export const HOME_BRAAI_STORIES: ActivityStorylineDef[] = [
  hb(1, 'Gogo Tells Old Pretoria Stories', '👵', 'Gogo sits beside the warm braai coals telling wild stories from back in the day! 👵', [
    {
      id: 'listen_gogo',
      label: 'Pour rooibos & listen closely 🍵',
      apply: () => ({
        logText: 'Gogo beamed warmly and passed down priceless family wisdom + R50 sweet money ❤️',
        tone: 'milestone',
        stats: { smarts: 8, happiness: 14 },
        moneyDelta: 50,
        relationshipDelta: 18,
        targetRelation: 'family',
      }),
    },
    {
      id: 'check_phone',
      label: 'Scroll phone nodding along 📱',
      apply: () => ({
        logText: 'Gogo clicked her tongue quietly at kids these days and stopped mid-story 😅',
        tone: 'bad',
        stats: { happiness: -4 },
        relationshipDelta: -10,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(2, 'Stage 6 Load Shedding Supper!', '🕯️', 'Power cuts out right as the stove starts boiling pap — pitch black house! 🕯️', [
    {
      id: 'cook_on_coals',
      label: 'Move pots onto the braai grid! 🔥',
      apply: () => ({
        logText: 'Smoky flame-cooked pap & wors tasted ten times better than electric stove food! 🔥',
        tone: 'good',
        stats: { happiness: 14, smarts: 4 },
      }),
    },
    {
      id: 'shadow_puppets',
      label: 'Do candle shadow puppets with family 🕯️',
      apply: () => ({
        logText: 'Non-stop laughs telling ghost stories in the candlelight 🕯️',
        tone: 'good',
        stats: { happiness: 12 },
        relationshipDelta: 10,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(3, 'Loud Family Argument Over Bills', '😤', 'Relatives start shouting across the dining table over electricity money and chores! 😤', [
    {
      id: 'mediate_peace',
      label: 'Bring cold drinks & calm everyone 🤝',
      apply: () => ({
        logText: 'Your calm voice cooled down the yelling — everyone felt grateful 🤝',
        tone: 'good',
        stats: { smarts: 8, happiness: 8 },
        relationshipDelta: 15,
        targetRelation: 'family',
      }),
    },
    {
      id: 'slam_door',
      label: 'Shout louder & slam bedroom door 🚪',
      apply: () => ({
        logText: 'Whole house stayed tense all weekend — awful mood 🚪',
        tone: 'bad',
        stats: { happiness: -12 },
        relationshipDelta: -15,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(4, 'Uncle Gets Drunk at the Braai', '🍺', 'Uncle finishes six beers, drops tongs on the lawn, and starts picking arguments! 🍺', [
    {
      id: 'take_tongs',
      label: 'Gently hand him water & take over grill 🔥',
      apply: () => ({
        logText: 'Saved the boerewors from burning AND got Uncle to sit down safely 🔥',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
        relationshipDelta: 10,
        targetRelation: 'family',
      }),
    },
    {
      id: 'sneak_beer',
      label: 'Sneak one of Uncle’s cold beers 🍺',
      apply: () => ({
        logText: 'Bitter foam, dizzy head, and Auntie spotted you right away! Alcohol craving sparked 🍺',
        tone: 'bad',
        stats: { health: -8, smarts: -6, happiness: -2 },
        alcoholDelta: 18,
      }),
    },
  ]),

  hb(5, 'Mama’s Purse Left Unattended', '👜', 'Mama leaves her handbag wide open on the couch with crisp R200 notes peeking out! 👜', [
    {
      id: 'zip_purse_safe',
      label: 'Zip it up & hand it to Mama safely 🙏',
      apply: () => ({
        logText: 'Mama hugged you tight and gave you R50 pocket money for honesty ❤️',
        tone: 'good',
        stats: { happiness: 14, smarts: 6 },
        moneyDelta: 50,
        relationshipDelta: 18,
        targetRelation: 'family',
      }),
    },
    {
      id: 'steal_r200',
      label: 'Slip R200 out quickly 😈',
      apply: () => ({
        logText: 'Got R200 cash, though Mama counted her wallet later and cried — crushing guilt! 💔',
        tone: 'bad',
        stats: { happiness: -14, smarts: -6 },
        moneyDelta: 200,
        relationshipDelta: -25,
        targetRelation: 'family',
        violenceDelta: 4,
      }),
    },
  ]),

  hb(6, 'Helping Cook Pap & Chakalaka', '🍲', 'Mama asks for help stirring thick stiff pap and grating carrots for spicy chakalaka! 🍲', [
    {
      id: 'cook_pro',
      label: 'Stir lump-free pap like a chef 👨‍🍳',
      apply: () => ({
        logText: 'Masterpiece Sunday plate!! Everybody asked for seconds and praised your cooking 🍲',
        tone: 'milestone',
        stats: { smarts: 6, happiness: 15, health: 4 },
        relationshipDelta: 15,
        targetRelation: 'family',
      }),
    },
    {
      id: 'burn_pot',
      label: 'Rush it & check phone while stirring 😅',
      apply: () => ({
        logText: 'Smelled burnt pap crust from the driveway — had to scrub the pot for an hour 😂',
        tone: 'bad',
        stats: { happiness: -6 },
      }),
    },
  ]),

  hb(7, 'Cousin Steals Your Phone Charger', '🔌', 'Your battery is at 3% and your cheeky cousin hid your fast charger under their pillow! 🔌', [
    {
      id: 'trade_chips',
      label: 'Bribe cousin with half a biscuit pack 🍪',
      apply: () => ({
        logText: 'Charger returned in 5 seconds — diplomacy wins every time! 🍪',
        tone: 'good',
        stats: { smarts: 5, happiness: 8 },
      }),
    },
    {
      id: 'wrestle_pillow',
      label: 'Start a full couch cushion war! 🛋️',
      apply: () => ({
        logText: 'Hilarious pillow wrestling until Auntie yelled "DON’T BREAK THE TV!" 😂',
        tone: 'normal',
        stats: { health: -3, happiness: 10 },
      }),
    },
  ]),

  hb(8, 'Braai Smoke In Your Eyes!', '💨', 'Wind flips suddenly blowing thick charcoal smoke straight across the patio table! 💨', [
    {
      id: 'fan_coals',
      label: 'Move the stand & flip lamb chops 🔥',
      apply: () => ({
        logText: 'Juicy medium-well chops with crispy fat — everybody licked their fingers 🔥',
        tone: 'good',
        stats: { happiness: 14, health: 3 },
      }),
    },
    {
      id: 'cough_escape',
      label: 'Run indoors coughing 😂',
      apply: () => ({
        logText: 'Eyes watering like you chopped ten onions 😂',
        tone: 'normal',
        stats: { happiness: 4 },
      }),
    },
  ]),

  hb(9, 'Secret Midnight Fridge Raid', '🌙', 'Everyone is asleep and leftover marinated braai chicken sits wrapped in foil on the middle shelf! 🌙', [
    {
      id: 'eat_quietly',
      label: 'Creep in barefoot & feast silently 🍗',
      apply: () => ({
        logText: 'Cold braai chicken at 1 AM tastes elite — left zero crumbs behind! 🍗',
        tone: 'good',
        stats: { happiness: 12 },
      }),
    },
    {
      id: 'save_for_lunch',
      label: 'Leave it for tomorrow’s lunchbox 🥪',
      apply: () => ({
        logText: 'Next day’s lunch tasted unreal while everyone else ate plain bread 🥪',
        tone: 'good',
        stats: { smarts: 4, happiness: 10 },
      }),
    },
  ]),

  hb(10, 'Lawn Mower & Yard Clean-Up', '🌿', 'Dad offers R100 to anyone who trims the tall kikuyu grass and sweeps the paving! 🌿', [
    {
      id: 'mow_yard',
      label: 'Mow lawn & edge pavers cleanly 💰',
      apply: () => ({
        logText: 'Spotless yard!! Earned R100 cash and soaked up healthy vitamin D 💪',
        tone: 'good',
        stats: { health: 6, happiness: 10 },
        moneyDelta: 100,
      }),
    },
    {
      id: 'nap_hammock',
      label: 'Skip chores & chill indoors 🛋️',
      apply: () => ({
        logText: 'Lazy afternoon indoors watching repeats 🛋️',
        tone: 'normal',
        stats: { happiness: 3 },
      }),
    },
  ]),

  hb(11, 'DStv / Wi-Fi Goes Down During Derby', '📺', 'Kaizer Chiefs vs Orlando Pirates kicks off and the dish signal drops during heavy clouds! 📺', [
    {
      id: 'fix_lbc',
      label: 'Climb ladder safely & wipe rain off dish 🛠️',
      apply: () => ({
        logText: 'HD PICTURE BACK!! Whole family roared as the opening goal went in! 🏆',
        tone: 'milestone',
        stats: { smarts: 8, happiness: 18 },
      }),
    },
    {
      id: 'listen_radio',
      label: 'Huddle around FM radio commentary 📻',
      apply: () => ({
        logText: 'Old-school radio excitement around the table — pure goosebumps! 📻',
        tone: 'good',
        stats: { happiness: 12 },
      }),
    },
  ]),

  hb(12, 'Dog Steals Raw Boerewors Coil!', '🐕', 'You turn around to grab tongs and the family dog bolts across the grass with the whole wors coil!! 🐕', [
    {
      id: 'save_second_coil',
      label: 'Laugh & throw second coil on coals 😂',
      apply: () => ({
        logText: 'Dog ate like royalty tonight while everyone laughed till stomachs hurt 😂',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
    {
      id: 'yell_chase',
      label: 'Sprint barefoot yelling "DROP IT!" 🏃',
      apply: () => ({
        logText: 'Too late — swallowed whole in three chomps!! 😂',
        tone: 'normal',
        stats: { health: 2, happiness: 6 },
      }),
    },
  ]),

  hb(13, 'Homework Around the Kitchen Table', '📖', 'Mama brews warm tea while checking your school exercise books at the kitchen table! 📖', [
    {
      id: 'study_together',
      label: 'Review weak topics with Mama 📚',
      apply: () => ({
        logText: 'Cleared up tricky sections fast — school grades bounced upward! 📚',
        tone: 'good',
        stats: { smarts: 12, happiness: 10 },
        schoolBonusDelta: 12,
        relationshipDelta: 12,
        targetRelation: 'family',
      }),
    },
    {
      id: 'hide_bad_marks',
      label: 'Hide failing test sheet at bottom 😬',
      apply: () => ({
        logText: 'She flipped right to the last page anyway! Grounded from chilling at the corner 😢',
        tone: 'bad',
        stats: { happiness: -10, smarts: -4 },
        schoolBonusDelta: -6,
      }),
    },
  ]),

  hb(14, 'Surprise Birthday Cake!', '🎂', 'Family sneaks into the lounge singing loudly with a giant chocolate caramel cake! 🎂', [
    {
      id: 'celebrate_big',
      label: 'Blow candles & hug everyone 🎂',
      apply: () => ({
        logText: 'Warmest family love and huge cake slices all round 🎂',
        tone: 'milestone',
        stats: { happiness: 18 },
        relationshipDelta: 16,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(15, 'Washing Family Car for Braai Tunes', '🚗', 'Blast Amapiano from the parked car while soaking it in bubbly foam! 🚗', [
    {
      id: 'detail_interior',
      label: 'Vacuum mats & polish dashboard ✨',
      apply: () => ({
        logText: 'Showroom clean! Dad slid you R80 tip for petrol & snacks ✨',
        tone: 'good',
        stats: { happiness: 12, looks: 4 },
        moneyDelta: 80,
      }),
    },
    {
      id: 'hosepipe_fight',
      label: 'Spray cousins with icy hose water 💦',
      apply: () => ({
        logText: 'Total soaked water battle across the driveway — priceless memories 💦',
        tone: 'good',
        stats: { happiness: 15 },
      }),
    },
  ]),

  hb(16, 'Quiet Guitar / Beatmaking Session', '🎸', 'An old acoustic guitar sits leaning against the cupboard during a rainy Sunday! 🎸', [
    {
      id: 'practice_chords',
      label: 'Learn 4 chords & jam by the fire 🎸',
      apply: () => ({
        logText: 'Played a smooth melody while cousins sang harmony — huge talent spark! 🎶',
        tone: 'good',
        stats: { smarts: 6, happiness: 14, looks: 4 },
      }),
    },
    {
      id: 'make_beats',
      label: 'Record log-drum beats on phone 🥁',
      apply: () => ({
        logText: 'Cooked up a groovy Amapiano loop everyone nodded to 🥁',
        tone: 'good',
        stats: { smarts: 5, happiness: 12 },
      }),
    },
  ]),

  hb(17, 'Smoke Outside Back Wall', '🚬', 'When family isn’t looking behind the Wendy house, you feel tempted to light a hidden cigarette! 🚬', [
    {
      id: 'snap_cigarette',
      label: 'Snap it in half & throw it away 💪',
      apply: () => ({
        logText: 'Proud willpower!! Broke part of the craving cycle right at home 💪',
        tone: 'good',
        stats: { health: 6, smarts: 8, happiness: 10 },
        smokingDelta: -15,
      }),
    },
    {
      id: 'puff_secretly',
      label: 'Light up & blow smoke over wall 🚬',
      apply: () => ({
        logText: 'Auntie smelled tobacco on your hoodie immediately — huge trouble & worse lungs! 🚬',
        tone: 'bad',
        stats: { health: -8, smarts: -6, happiness: -10 },
        smokingDelta: 15,
        schoolBonusDelta: -8,
      }),
    },
  ]),

  hb(18, 'Neighbour Drops Off Hot Koeksisters', '🥨', 'Tannie next door rings the bell holding a tray of sticky golden braided koeksisters! 🥨', [
    {
      id: 'return_plates_full',
      label: 'Send back warm braai ribs on her plate 🤝',
      apply: () => ({
        logText: 'Classic South African neighbourly love — whole street smiling! ❤️',
        tone: 'good',
        stats: { happiness: 14 },
        relationshipDelta: 15,
      }),
    },
    {
      id: 'gobble_all',
      label: 'Eat four straight from the dish 😋',
      apply: () => ({
        logText: 'Syrup sugar rush hit hard and tasted glorious 😋',
        tone: 'good',
        stats: { happiness: 10, health: -2 },
      }),
    },
  ]),

  hb(19, '30-Seconds Board Game War!', '⏱️', 'After lunch everyone pulls out 30 Seconds — teams screaming clues across the lounge! ⏱️', [
    {
      id: 'clutch_clues',
      label: 'Speed-fire 5 clues in 30 seconds! 🧠',
      apply: () => ({
        logText: 'UNDEFEATED!! Your team swept the board laughing till voices went hoarse 🏆',
        tone: 'milestone',
        stats: { smarts: 8, happiness: 18 },
      }),
    },
    {
      id: 'argue_timer',
      label: 'Flip the sand timer accusing cheating 😂',
      apply: () => ({
        logText: 'Classic dramatic 30 Seconds family chaos 😂',
        tone: 'good',
        stats: { happiness: 10 },
      }),
    },
  ]),

  hb(20, 'Fixing Leaking Kitchen Tap', '🔧', 'Water keeps dripping loudly under the sink while plumbers charge R800! 🔧', [
    {
      id: 'youtube_fix',
      label: 'Watch tutorial & tighten washer neatly 🔧',
      apply: () => ({
        logText: 'FIXED IT!! Saved the family R800 and earned R150 handyman bonus! 💰',
        tone: 'milestone',
        stats: { smarts: 12, happiness: 14 },
        moneyDelta: 150,
      }),
    },
    {
      id: 'bucket_under',
      label: 'Put an ice-cream tub underneath 😅',
      apply: () => ({
        logText: 'Temporary Pretoria fix held till Monday 😅',
        tone: 'normal',
        stats: { happiness: 2 },
      }),
    },
  ]),

  hb(21, 'Heavy Hailstorm Pounds Roof', '🧊', 'Golf-ball hailstones hammer the carport and rattle windows! 🧊', [
    {
      id: 'move_cars_under',
      label: 'Quickly toss blankets over car windshields 🛡️',
      apply: () => ({
        logText: 'Saved the glass right before giant stones smashed down — hero move! 🛡️',
        tone: 'good',
        stats: { smarts: 8, happiness: 12 },
      }),
    },
    {
      id: 'watch_porch',
      label: 'Drink warm Milo watching hail bounce ☕',
      apply: () => ({
        logText: 'Cozy rainy-day Milo & buttered toast indoors ☕',
        tone: 'good',
        stats: { happiness: 10 },
      }),
    },
  ]),

  hb(22, 'Family Braai Playlist DJ', '🎧', 'They hand YOU the Bluetooth speaker before guests arrive! 🎧', [
    {
      id: 'mix_classics_piano',
      label: 'Blend Brenda Fassie, Mandoza & Amapiano 🎶',
      apply: () => ({
        logText: 'Gogos AND cousins danced together till sunset — best DJ ever! 🎶',
        tone: 'milestone',
        stats: { happiness: 18, looks: 6 },
      }),
    },
    {
      id: 'play_hard_bass',
      label: 'Blast full-volume heavy club bass 🔊',
      apply: () => ({
        logText: 'Uncle turned it down after two songs yelling about dishes rattling 😂',
        tone: 'normal',
        stats: { happiness: 6 },
      }),
    },
  ]),

  hb(23, 'Home Push-Up & Bodyweight Grind', '💪', 'No gym fee needed — clear space on the bedroom rug for intense push-ups and planks! 💪', [
    {
      id: 'finish_100',
      label: 'Knock out 100 push-ups & squats 💪',
      apply: () => ({
        logText: 'Sore chest, sharp jawline, strong heart — pure free fitness! 💪',
        tone: 'good',
        stats: { health: 10, looks: 8, happiness: 10 },
      }),
    },
    {
      id: 'stretch_yoga',
      label: 'Gentle 20-minute mobility stretch 🧘',
      apply: () => ({
        logText: 'Back pain vanished completely 🧘',
        tone: 'good',
        stats: { health: 6, happiness: 6 },
      }),
    },
  ]),

  hb(24, 'Organizing Dusty Garage Boxes', '📦', 'Cleaning out the storeroom reveals old vinyl records and forgotten R20 coins! 📦', [
    {
      id: 'clean_thoroughly',
      label: 'Sort boxes cleanly & bag coins 💰',
      apply: () => ({
        logText: 'Found R135 in dusty jars plus cool retro sunglasses! 😎',
        tone: 'good',
        stats: { happiness: 12, looks: 4 },
        moneyDelta: 135,
      }),
    },
    {
      id: 'look_old_photos',
      label: 'Flip through baby photo albums 📸',
      apply: () => ({
        logText: 'Cute nostalgic laughs looking at toddler photos with Mama 📸',
        tone: 'good',
        stats: { happiness: 12 },
      }),
    },
  ]),

  hb(25, 'Boerboel Gate Left Unlocked!', '🐾', 'Panic — someone left the driveway gate ajar while delivery scooters zoom past! 🐾', [
    {
      id: 'sprint_lock',
      label: 'Dash out & call dog cleanly back 🐕',
      apply: () => ({
        logText: 'Caught the gate in time — dog safe & zero street scares! 🐕',
        tone: 'good',
        stats: { health: 4, happiness: 10 },
      }),
    },
    {
      id: 'yell_brother',
      label: 'Yell inside for someone else to close it 🗣️',
      apply: () => ({
        logText: 'Had to chase the dog two blocks in slippers 😂',
        tone: 'normal',
        stats: { health: 2, happiness: 2 },
      }),
    },
  ]),

  hb(26, 'Testing Homemade Chilli Sauce', '🌶️', 'Your brother dares you to try one full teaspoon of his home-grown habanero chakalaka! 🌶️', [
    {
      id: 'bravely_taste',
      label: 'Eat a full spoon without blinking 🌶️',
      apply: () => ({
        logText: 'FACE RED AS A ROBOT!! Drank a litre of milk, won R50 bet though! 🔥',
        tone: 'good',
        stats: { happiness: 10, health: -2 },
        moneyDelta: 50,
      }),
    },
    {
      id: 'tiny_dab',
      label: 'Just dip one meat corner 😋',
      apply: () => ({
        logText: 'Perfect punchy heat on grilled steak 😋',
        tone: 'good',
        stats: { happiness: 8 },
      }),
    },
  ]),

  hb(27, 'Teaching Gogo WhatsApp Video Calls', '📱', 'Gogo holds the tablet upside down trying to video call relatives in Durban! 📱', [
    {
      id: 'patiently_teach',
      label: 'Write step-by-step sticker labels ❤️',
      apply: () => ({
        logText: 'Gogo shouted "YEBO!" seeing Durban cousins live on screen ❤️',
        tone: 'milestone',
        stats: { smarts: 6, happiness: 16 },
        relationshipDelta: 18,
        targetRelation: 'family',
      }),
    },
    {
      id: 'do_it_fast',
      label: 'Tap connect quickly & walk off 😅',
      apply: () => ({
        logText: 'Connected the call, though she still asked again ten minutes later 😅',
        tone: 'normal',
        stats: { happiness: 4 },
      }),
    },
  ]),

  hb(28, 'Secret Cupboard Snack Raid', '🍪', 'Found hidden Ouma rusks and Nutella behind the cereal boxes! 🍪', [
    {
      id: 'make_tea_rusk',
      label: 'Dip one rusk nicely with rooibos ☕',
      apply: () => ({
        logText: 'Crunchy sweet perfection ☕',
        tone: 'good',
        stats: { happiness: 9 },
      }),
    },
    {
      id: 'hide_jar',
      label: 'Eat half the jar in your room 😈',
      apply: () => ({
        logText: 'Sweet victory till your sister opened the empty jar screaming 😂',
        tone: 'normal',
        stats: { happiness: 8, health: -2 },
      }),
    },
  ]),

  hb(29, 'Power Surge Fried Kettle', '⚡', 'Eskom power snaps back on with a loud POP and sparks from the kitchen wall plug! ⚡', [
    {
      id: 'trip_breaker',
      label: 'Flip DB board safety switch fast 🛡️',
      apply: () => ({
        logText: 'Saved the fridge & TV from burning out!! Smart quick reaction 🛡️',
        tone: 'good',
        stats: { smarts: 10, happiness: 10 },
      }),
    },
    {
      id: 'unplug_late',
      label: 'Unplug stuff calmly after surge 🔌',
      apply: () => ({
        logText: 'Lost the cheap kettle, main appliances stayed safe 🔌',
        tone: 'normal',
        stats: { smarts: 4 },
      }),
    },
  ]),

  hb(30, 'Backyard Braai Smoke Alarm Prank', '🚒', 'Braai smoke drifts through the kitchen window right into the ceiling detector — BEEP BEEP BEEP! 🚨', [
    {
      id: 'waft_towel',
      label: 'Wave dish towel & open back doors 😂',
      apply: () => ({
        logText: 'Cleared the room laughing before neighbours peeked over the fence 😂',
        tone: 'good',
        stats: { happiness: 10 },
      }),
    },
  ]),

  hb(31, 'Helping Paint Backyard Wall', '🎨', 'Fresh white PVA paint buckets sit waiting to brighten the weathered courtyard! 🎨', [
    {
      id: 'paint_clean',
      label: 'Roll neat coats cleanly 🎨',
      apply: () => ({
        logText: 'Bright spotless courtyard — earned R120 labour money! 💰',
        tone: 'good',
        stats: { happiness: 12, health: 4 },
        moneyDelta: 120,
      }),
    },
    {
      id: 'paint_dots',
      label: 'Dab paint on cousin’s nose 😂',
      apply: () => ({
        logText: 'Turned into a polka-dot paint war across the driveway 😂',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
  ]),

  hb(32, 'Late Night Study With Hot Milo', '📚', 'Quiet house at 10 PM — zero distractions, warm mug beside your textbook! 📚', [
    {
      id: 'read_chapter',
      label: 'Grind two tough chapters 📚',
      apply: () => ({
        logText: 'Massive brain boost! Ready to crush upcoming class tests 📚',
        tone: 'good',
        stats: { smarts: 12, happiness: 6 },
        schoolBonusDelta: 12,
      }),
    },
    {
      id: 'sleep_early',
      label: 'Get 9 hours deep healthy sleep 🛌',
      apply: () => ({
        logText: 'Woke up glowing, energized, and rested 🛌',
        tone: 'good',
        stats: { health: 8, looks: 4, happiness: 6 },
      }),
    },
  ]),

  hb(33, 'Marinating Chicken Drumsticks', '🍗', 'Braai master lets YOU mix the secret peri-peri marinade! 🍗', [
    {
      id: 'secret_mix',
      label: 'Blend lemon, garlic, chutney & chilli 🍗',
      apply: () => ({
        logText: 'CROWD FAVOURITE!! Everyone demanded your marinade recipe 🔥',
        tone: 'milestone',
        stats: { happiness: 16, smarts: 4 },
      }),
    },
    {
      id: 'use_bottle',
      label: 'Pour standard store braai spice 👍',
      apply: () => ({
        logText: 'Quick, crispy, classic braai flavour 👍',
        tone: 'good',
        stats: { happiness: 8 },
      }),
    },
  ]),

  hb(34, 'Sibling Tries Smoking Out Back', '🚬', 'You catch your younger sibling lighting up a stolen cigarette behind the washing line! 🚬', [
    {
      id: 'talk_heart_to_heart',
      label: 'Sit down & warn them kindly ❤️',
      apply: () => ({
        logText: 'Your honest talk made them drop the pack and hug you — huge big-sibling moment ❤️',
        tone: 'milestone',
        stats: { smarts: 8, happiness: 14 },
        smokingDelta: -10,
        relationshipDelta: 20,
        targetRelation: 'family',
      }),
    },
    {
      id: 'snitch_loudly',
      label: 'Scream for Mama immediately 🗣️',
      apply: () => ({
        logText: 'Mama stopped it fast, though sibling sulked for a week 🗣️',
        tone: 'normal',
        stats: { smarts: 4 },
        relationshipDelta: -10,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(35, 'Washing Braai Grids Effort', '🧼', 'Next morning crusted braai grid sits soaking in dish soap outside! 🧼', [
    {
      id: 'scrub_grid',
      label: 'Scrub with lemon & wire brush ✨',
      apply: () => ({
        logText: 'Shining stainless steel! Family thanked you warmly ✨',
        tone: 'good',
        stats: { happiness: 10, smarts: 3 },
      }),
    },
    {
      id: 'burn_clean_later',
      label: 'Say "fire kills germs" & leave it 😂',
      apply: () => ({
        logText: 'Classic lazy braai excuse got laughs around the table 😂',
        tone: 'normal',
        stats: { happiness: 5 },
      }),
    },
  ]),

  hb(36, 'Auntie Shows Old Wedding Album', '💍', 'Rain keeps everyone indoors flipping through glossy 1990s family wedding photos! 💍', [
    {
      id: 'roast_hairstyles',
      label: 'Laugh kindly at retro suits & hair 😂',
      apply: () => ({
        logText: 'Whole couch wept laughing at Uncle’s neon jacket 😂',
        tone: 'good',
        stats: { happiness: 14 },
        relationshipDelta: 12,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(37, 'Fixing Broken Wi-Fi Router', '📶', 'Internet freezes during everyone’s weekend streaming! 📶', [
    {
      id: 'reset_dns',
      label: 'Reboot fibre ONT & fix cables 💻',
      apply: () => ({
        logText: 'Family cheered like you just landed on Mars 💻',
        tone: 'good',
        stats: { smarts: 8, happiness: 12 },
      }),
    },
  ]),

  hb(38, 'Cold Pool / Hose Splash Day', '🏊', '36°C scorching Pretoria heatwave — lawn sprinkler spinning full blast! 🏊', [
    {
      id: 'run_sprinkler',
      label: 'Jump through icy spray with kids 💦',
      apply: () => ({
        logText: 'Cooled down instantly laughing under rainbows 🌈',
        tone: 'good',
        stats: { health: 6, happiness: 14 },
      }),
    },
  ]),

  hb(39, 'Gogo Teaches Homemade Vetkoek', '🍩', 'Gogo kneads flour dough by hand and invites you to shape crispy magwinya! 🍩', [
    {
      id: 'learn_recipe',
      label: 'Learn her secret rising trick 🍩',
      apply: () => ({
        logText: 'Golden fluffy pillows!! Unlocked lifetime kitchen skill ❤️',
        tone: 'milestone',
        stats: { smarts: 8, happiness: 16 },
        relationshipDelta: 16,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(40, 'Water Pipe Burst in Garden', '🚰', 'Geyser overflow / garden tap bursts spraying water across the flowerbed! 🚰', [
    {
      id: 'shut_main_valve',
      label: 'Sprint to main street meter & shut valve 🔧',
      apply: () => ({
        logText: 'Saved thousands of litres AND kept the bill down — hero! 🔧',
        tone: 'good',
        stats: { smarts: 10, happiness: 12 },
      }),
    },
  ]),

  hb(41, 'Seven-Colours Sunday Feast', '🍽️', 'Beetroot, rice, pumpkin, chicken, creamy spinach, and potato salad fill every plate! 🍽️', [
    {
      id: 'enjoy_family',
      label: 'Eat slow & thank the cooks ❤️',
      apply: () => ({
        logText: 'Full belly, warm home, unmatched Sunday peace ❤️',
        tone: 'good',
        stats: { health: 6, happiness: 16 },
        relationshipDelta: 12,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(42, 'R400 Missing Electric Token Scare', '💡', 'Prepaid meter beeps red at 11 PM — 2 units left! 💡', [
    {
      id: 'chip_in_units',
      label: 'Buy R100 emergency electricity token 💡',
      apply: ({ money }) =>
        money >= 100
          ? {
              logText: 'Kept the lights & fridge humming till morning — huge relief! 💡',
              tone: 'good',
              stats: { happiness: 12, smarts: 4 },
              moneyDelta: -100,
              relationshipDelta: 15,
              targetRelation: 'family',
            }
          : {
              logText: 'Sat calmly with solar lanterns till morning payday 🕯️',
              tone: 'normal',
              stats: { happiness: 2 },
            },
    },
    {
      id: 'switch_off_geyser',
      label: 'Turn geyser off to stretch units 🧠',
      apply: () => ({
        logText: 'Smart saving! Those 2 units lasted straight through till dawn 🧠',
        tone: 'good',
        stats: { smarts: 8, happiness: 6 },
      }),
    },
  ]),

  hb(43, 'Backyard Boxing Sparring Gloves', '🥊', 'Cousin brings padded boxing gloves to spar light fitness rounds on the grass! 🥊', [
    {
      id: 'light_cardio_spar',
      label: 'Do clean technical 3-round spar 🥊',
      apply: () => ({
        logText: 'Razor reflexes, clean footwork, massive cardio sweat! 💪',
        tone: 'good',
        stats: { health: 8, happiness: 12, looks: 4 },
        violenceDelta: 3,
      }),
    },
    {
      id: 'hit_too_hard',
      label: 'Swing wild haymakers 😠',
      apply: () => ({
        logText: 'Clipped noses and caused tears on the grass — stopped immediately 🤕',
        tone: 'bad',
        stats: { health: -10, happiness: -10 },
        violenceDelta: 8,
      }),
    },
  ]),

  hb(44, 'Budgeting Your Pocket Money', '📊', 'You sit quietly at your desk counting Rands and planning next month’s goals! 📊', [
    {
      id: 'save_plan',
      label: 'Lock away savings & cut junk food 💰',
      apply: () => ({
        logText: 'Saved extra R100 change from pockets and felt super focused 💰',
        tone: 'good',
        stats: { smarts: 8, happiness: 10 },
        moneyDelta: 100,
      }),
    },
  ]),

  hb(45, 'Hadeda Alarm Clock Chaos', '🐦', 'Six giant hadedas perch on your bedroom roof screaming HAA-HAA-HAAA at 5:30 AM! 🐦', [
    {
      id: 'get_up_jog',
      label: 'Use early wake-up for morning jog 🏃',
      apply: () => ({
        logText: 'Beat the heat with a crisp 4km sunrise jog around Pretoria! 🏃',
        tone: 'good',
        stats: { health: 8, happiness: 10, looks: 4 },
      }),
    },
    {
      id: 'pillow_ears',
      label: 'Pull pillow over ears groaning 😴',
      apply: () => ({
        logText: 'Eventually drifted back to sleep once they flew off 😴',
        tone: 'normal',
        stats: { happiness: 3 },
      }),
    },
  ]),

  hb(46, 'Washing Braai Pots in Rain', '🌧️', 'Warm indoor kitchen chat while rain taps softly on window panes! 🌧️', [
    {
      id: 'help_dishes',
      label: 'Dry & pack every dish neatly 🍽️',
      apply: () => ({
        logText: 'Kitchen spotless in 15 minutes — Mama slipped you R30 dessert cash 🍫',
        tone: 'good',
        stats: { happiness: 10 },
        moneyDelta: 30,
      }),
    },
  ]),

  hb(47, 'Home Haircut & Trim Day', '💈', 'Brother sets up clippers on the patio chair offering fresh fades before Monday! 💈', [
    {
      id: 'sharp_fade',
      label: 'Get clean taper fade ✨',
      apply: () => ({
        logText: 'Lineup razor crisp!! Confidence & Looks shot straight up ✨',
        tone: 'good',
        stats: { looks: 10, happiness: 12 },
      }),
    },
    {
      id: 'slip_clippers',
      label: 'Joke while he cuts 🙈',
      apply: () => ({
        logText: 'Moved mid-laugh and got a funny patch above your ear 😂',
        tone: 'bad',
        stats: { looks: -6, happiness: 4 },
      }),
    },
  ]),

  hb(48, 'Sneaking Home Past Curfew!', '🕰️', 'You tiptoe through the squeaky back gate at 11:45 PM hoping lights are off! 🕰️', [
    {
      id: 'own_up_text',
      label: 'Text Mama earlier so she isn’t worried 📱',
      apply: () => ({
        logText: 'Safe communication saved you from getting grounded 👍',
        tone: 'good',
        stats: { smarts: 6, happiness: 6 },
      }),
    },
    {
      id: 'creek_door',
      label: 'Sneak in silently in dark 🤫',
      apply: () => ({
        logText: 'ALL LIGHTS FLICKED ON!! Mama waiting in a dressing gown with crossed arms 😱',
        tone: 'bad',
        stats: { happiness: -12 },
        relationshipDelta: -10,
        targetRelation: 'family',
      }),
    },
  ]),

  hb(49, 'Grilling Mielies on Hot Coals', '🌽', 'Fresh sweet white mielies brushed with salted butter sizzle over fading coals! 🌽', [
    {
      id: 'roast_mielie',
      label: 'Roast golden mielies for everyone 🌽',
      apply: () => ({
        logText: 'Charred buttered sweetness — unbeatable evening around the fire 🌽',
        tone: 'good',
        stats: { health: 4, happiness: 14 },
      }),
    },
  ]),

  hb(50, 'Heartfelt Family Toast', '🥂', 'Sun sets purple over Pretoria while the whole family raises cool drinks around the fire! 🌅', [
    {
      id: 'toast_gratitude',
      label: 'Share what you’re grateful for ❤️',
      apply: () => ({
        logText: 'Deep peaceful warmth around the braai — reminded what truly matters ❤️',
        tone: 'milestone',
        stats: { happiness: 20, health: 4 },
        relationshipDelta: 20,
        targetRelation: 'family',
      }),
    },
  ]),
];
