import { ActivityChoiceDef, ActivityStorylineDef } from './activityTypes';

const tr = (
  idx: number,
  title: string,
  emoji: string,
  description: string,
  choices: ActivityChoiceDef[]
): ActivityStorylineDef => ({
  id: `act_tr_${String(idx).padStart(2, '0')}`,
  category: 'taxi_rank',
  title,
  emoji,
  description,
  choices,
});

export const TAXI_RANK_STORIES: ActivityStorylineDef[] = [
  tr(1, 'Taxi Swings Wide on Corner!', '🚐', 'Your Quantum taxi takes a sharp corner way too fast in the rain and skids toward a pole! 🚐', [
    {
      id: 'brace_seat',
      label: 'Grab seat rails & brace hard 🛡️',
      deathRisk: 5,
      apply: ({ age }) => ({
        logText: 'BUMPED the curb hard!! Bruised shoulder and shaking hands, everyone climbed out alive 🚑',
        tone: 'bad',
        stats: { health: -16, happiness: -12 },
        deathRisk: age >= 15 ? 5 : 0,
        deathCause: 'Killed in a high-speed minibus taxi crash',
        deathLogText: '💀 FATAL CRASH! The minibus taxi rolled down the embankment.',
      }),
    },
    {
      id: 'yell_slow',
      label: 'Warn driver early to slow down 🗣️',
      apply: () => ({
        logText: 'Whole taxi backed you up — driver eased off the gas safely 👍',
        tone: 'good',
        stats: { smarts: 8, happiness: 6 },
      }),
    },
  ]),

  tr(2, 'Bass-Boosted Amapiano Ride!', '🎶', 'Driver cranks Kabza De Small so loud the sliding door vibrates in rhythm! 🎶', [
    {
      id: 'vibe_ride',
      label: 'Bob head & enjoy the vibe 🎶',
      apply: () => ({
        logText: 'Whole taxi smiling and humming the hook all the way to CBD 🎶',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
    {
      id: 'earplugs_study',
      label: 'Put earphones in & read notes 📖',
      apply: () => ({
        logText: 'Managed to revise two pages despite shaking windows 📖',
        tone: 'good',
        stats: { smarts: 6, happiness: 2 },
      }),
    },
  ]),

  tr(3, 'Pickpocket / Robbery in Taxi!', '🚨', 'Two sketchy men board at the last stop and try slipping a hand into your bag / demanding cash! 🚨', [
    {
      id: 'shout_alert',
      label: 'Shout "THIEF!" to whole taxi 🗣️',
      deathRisk: 10,
      apply: ({ age }) => ({
        logText: 'Passengers teamed up and shoved them straight out at the robot!! Adrenaline pumping! 💪',
        tone: 'normal',
        stats: { health: -8, happiness: 4 },
        violenceDelta: 6,
        deathRisk: age >= 15 ? 10 : 0,
        deathCause: 'Stabbed resisting a taxi robbery',
        deathLogText: '💀 FATAL! The thief pulled a hidden blade before jumping out.',
      }),
    },
    {
      id: 'hand_cash',
      label: 'Give R250 wallet cash & stay safe 💵',
      apply: ({ money }) => ({
        logText: 'Heart raced wildly, lost some cash, walked away with zero scratches 💵',
        tone: 'bad',
        stats: { happiness: -16 },
        moneyDelta: -Math.min(money, 250),
      }),
    },
  ]),

  tr(4, 'Meet Cute Commuter Next to You!', '💘', 'A stunning guy/girl squeezes onto the back bench beside you and laughs when the taxi hits a speedbump! 💘', [
    {
      id: 'spark_chat',
      label: 'Smile & strike up conversation 💬',
      apply: () => ({
        logText: 'Clicked immediately! Swapped numbers right before your stop ❤️',
        tone: 'milestone',
        stats: { happiness: 18, looks: 4 },
        relationshipDelta: 15,
      }),
    },
    {
      id: 'offer_seat',
      label: 'Hold their heavy bag nicely 😊',
      apply: () => ({
        logText: 'Warm "thank you!" and bright smile all trip 😊',
        tone: 'good',
        stats: { happiness: 10 },
      }),
    },
  ]),

  tr(5, 'Taxi Breaks Down on Highway!', '🔧', 'Thick white smoke hisses from under the seat — driver pulls onto the gravel shoulder! 🔧', [
    {
      id: 'catch_next_taxi',
      label: 'Hop cleanly onto backup taxi (-R20) 🚐',
      apply: ({ money }) => ({
        logText: 'Got straight into the next feeder taxi and arrived safely 🚐',
        tone: 'normal',
        stats: { smarts: 4 },
        moneyDelta: money >= 20 ? -20 : 0,
      }),
    },
    {
      id: 'walk_final_2km',
      label: 'Walk the last stretch on foot 🚶',
      apply: () => ({
        logText: 'Saved fare and got extra steps in the sunshine 🚶',
        tone: 'good',
        stats: { health: 5, happiness: 2 },
      }),
    },
  ]),

  tr(6, 'Sudden R5 Fare Increase Drama!', '💸', 'Driver yells mid-route: "Petrol went up! Today’s trip is R25 instead of R20!" 💸', [
    {
      id: 'pay_calmly',
      label: 'Pay the extra R5 calmly 🪙',
      apply: ({ money }) => ({
        logText: 'Eish cost extra R5, avoided a screaming match and got home fast 🪙',
        tone: 'normal',
        stats: { happiness: -3 },
        moneyDelta: money >= 5 ? -5 : 0,
      }),
    },
    {
      id: 'argue_loudly',
      label: 'Argue over the sticker price 😤',
      apply: () => ({
        logText: 'Driver stopped by the verge and ordered you out 3km early!! Long walk home 😤',
        tone: 'bad',
        stats: { happiness: -12, health: -4 },
      }),
    },
  ]),

  tr(7, 'Front Seat Calculator Stress!', '🧮', 'You accidentally sit in the front passenger seat — everyone passes R20, R50, and R200 notes forward to YOU! 🧮', [
    {
      id: 'count_fast',
      label: 'Count every Rand razor-sharp! 🧠',
      apply: () => ({
        logText: 'Balanced R480 fare to the exact cent!! Driver called you "Minister of Finance!" 😂',
        tone: 'milestone',
        stats: { smarts: 12, happiness: 14 },
      }),
    },
    {
      id: 'swap_seat',
      label: 'Pass bundle carefully back to driver 😅',
      apply: () => ({
        logText: 'Dodged front-seat maths anxiety completely 😅',
        tone: 'normal',
        stats: { happiness: 3 },
      }),
    },
  ]),

  tr(8, 'Queue Marshall Shout-Out', '📢', 'Marshall bellows "BOSMAN! MARABASTAD! ONE SEAT LEFT!" at top volume! 📢', [
    {
      id: 'dash_seat',
      label: 'Claim the last single window seat 🪟',
      apply: () => ({
        logText: 'Breezy window seat straight home — zero squeezing! 🪟',
        tone: 'good',
        stats: { happiness: 10 },
      }),
    },
    {
      id: 'let_pregnant_lady',
      label: 'Give the seat to an expectant mother ❤️',
      apply: () => ({
        logText: 'Everybody at the rank blessed you — marshall put you straight first in next taxi! ❤️',
        tone: 'milestone',
        stats: { happiness: 16, smarts: 4 },
      }),
    },
  ]),

  tr(9, 'Smoky Rank Corner Temptation', '🚬', 'Drivers and commuters puff cigarettes beside the diesel fumes waiting for the rank to fill! 🚬', [
    {
      id: 'step_fresh_air',
      label: 'Stand upwind in clean air 💨',
      apply: () => ({
        logText: 'Protected your lungs cleanly waiting for your taxi 👍',
        tone: 'good',
        stats: { health: 4, smarts: 4 },
      }),
    },
    {
      id: 'bum_a_smoke',
      label: 'Ask someone for a cigarette 🚬',
      apply: () => ({
        logText: 'Harsh smoke worsened your cough and fed nicotine addiction! 🚬',
        tone: 'bad',
        stats: { health: -8, smarts: -4 },
        smokingDelta: 15,
      }),
    },
  ]),

  tr(10, 'R200 Change Shortfall!', '💵', 'Only a R200 note in your pocket at 6 AM — driver glares: "No change for big money!" 💵', [
    {
      id: 'break_at_hawker',
      label: 'Buy R15 vetkoek from rank mama for change 🍩',
      apply: ({ money }) => ({
        logText: 'Warm breakfast AND crisp R10 notes for fare — genius! 🧠',
        tone: 'good',
        stats: { smarts: 8, happiness: 12 },
        moneyDelta: money >= 15 ? -15 : 0,
      }),
    },
    {
      id: 'wait_for_change',
      label: 'Wait politely till other riders pay 👍',
      apply: () => ({
        logText: 'Got your exact change at the CBD rank smoothly 👍',
        tone: 'normal',
        stats: { smarts: 3 },
      }),
    },
  ]),

  tr(11, 'Hawker Selling Warm Mielies & Peanuts', '🥜', 'A friendly rank hawker leans by the window holding salted peanuts and boiled mielies! 🥜', [
    {
      id: 'buy_peanuts',
      label: 'Grab R15 roasted peanuts 🥜',
      apply: ({ money }) => ({
        logText: 'Crunchy salty road snack kept energy up all day 🥜',
        tone: 'good',
        stats: { happiness: 8, health: 3 },
        moneyDelta: money >= 15 ? -15 : 0,
      }),
    },
    {
      id: 'polite_pass',
      label: 'Smile & say "Next time sisi" 😊',
      apply: () => ({
        logText: 'Friendly wave as the taxi rolled out 😊',
        tone: 'normal',
        stats: { happiness: 2 },
      }),
    },
  ]),

  tr(12, 'Wrong Taxi Destination Panic!', '😱', 'You dozed off with headphones on and wake up flying toward Hammanskraal instead of Sunnyside!! 😱', [
    {
      id: 'hop_out_bridge',
      label: 'Shout "SHORT LEFT!" & catch return (-R25) 🚐',
      apply: ({ money }) => ({
        logText: 'Cost extra R25, laughed at yourself all the way back! 😅',
        tone: 'normal',
        stats: { happiness: -4, smarts: 2 },
        moneyDelta: money >= 25 ? -25 : 0,
      }),
    },
  ]),

  tr(13, 'Phone Snatch Through Open Window!', '📱', 'At a red robot, a street runner lunges straight through your open window grabbing for your phone! 📱', [
    {
      id: 'grip_tight_pull',
      label: 'YANK back & slam window shut! 💪',
      apply: () => ({
        logText: 'LIGHTNING REFLEXES!! Saved your phone and jammed the window shut in time! 💪',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
      }),
    },
    {
      id: 'lose_grip',
      label: 'Startled — dropped it into his hand 😭',
      apply: ({ money }) => ({
        logText: 'Eish!! Lost your phone at the robot — cost R1,000 for a basic replacement! 😭',
        tone: 'bad',
        stats: { happiness: -18 },
        moneyDelta: -Math.min(money, 1000),
      }),
    },
  ]),

  tr(14, 'Commuter Debates Politics & Football', '🗣️', 'Whole taxi erupts into a hilarious heated debate about Bafana Bafana vs Springboks! 🗣️', [
    {
      id: 'drop_funny_take',
      label: 'Drop a witty joke everyone loves 😂',
      apply: () => ({
        logText: 'Even the stern driver burst laughing in the rearview mirror 😂',
        tone: 'good',
        stats: { happiness: 12 },
      }),
    },
  ]),

  tr(15, 'Lost Wallet Under Back Seat!', '👛', 'Spot a fat leather wallet tucked beneath the rubber floor mat! 👛', [
    {
      id: 'give_rank_office',
      label: 'Track ID card / return to owner 🙏',
      apply: () => ({
        logText: 'Owner wept with relief — all their rent money was inside! Gave you R200 reward! 💰',
        tone: 'milestone',
        stats: { happiness: 18, smarts: 6 },
        moneyDelta: 200,
      }),
    },
    {
      id: 'keep_cash',
      label: 'Take R150 & leave empty wallet 😬',
      apply: () => ({
        logText: 'Pocketed R150, heavy guilt knowing it was someone’s rent money 😬',
        tone: 'bad',
        stats: { happiness: -12, smarts: -4 },
        moneyDelta: 150,
      }),
    },
  ]),

  tr(16, 'SAPS Roadblock Inspection', '🚓', 'Traffic cops flag your taxi into a full roadblock checking licences and overloading! 🚓', [
    {
      id: 'buckle_up',
      label: 'Buckle seatbelt & wait calmly 🚓',
      apply: () => ({
        logText: 'Smooth check — police complimented tidy commuters 🚓',
        tone: 'normal',
        stats: { smarts: 4 },
      }),
    },
  ]),

  tr(17, 'Flat Tyre Bang in Tunnel!', '💥', 'BANG!! Rear right tyre blows loud — taxi wobbles smoothly to a halt! 💥', [
    {
      id: 'help_jack',
      label: 'Help driver roll out the spare wheel 🔧',
      apply: () => ({
        logText: 'Pit-crew speed!! Back on the road in 8 minutes and driver refunded your fare! 💰',
        tone: 'good',
        stats: { smarts: 6, happiness: 12 },
        moneyDelta: 25,
      }),
    },
  ]),

  tr(18, 'Hand Sign Mystery Mastery', '👆', 'Finally learned every single Pretoria taxi hand sign — pointing down for CBD, circling for local! 👆', [
    {
      id: 'flag_like_pro',
      label: 'Flag taxi smoothly in 3 seconds 😎',
      apply: () => ({
        logText: 'Stopped the right taxi first try like a true local legend 😎',
        tone: 'good',
        stats: { smarts: 8, happiness: 10 },
      }),
    },
  ]),

  tr(19, 'Squeezed Four on a Three-Bench', '😅', '"Shifty-shifty, four-four!" — squeezed like sardines between two shoppers and giant sacks! 😅', [
    {
      id: 'crack_smile',
      label: 'Laugh & make room kindly 😊',
      apply: () => ({
        logText: 'Zero grumpiness — auntie shared a peppermint sweet with you 😊',
        tone: 'good',
        stats: { happiness: 8 },
      }),
    },
  ]),

  tr(20, 'Taxi Rank Preacher & Choir', '⛪', 'A passionate street preacher and harmonizing singers fill the rank concourse! ⛪', [
    {
      id: 'drop_r10',
      label: 'Drop R10 & enjoy the harmony 🎵',
      apply: ({ money }) => ({
        logText: 'Goosebumps listening to pure four-part acapella harmony 🎵',
        tone: 'good',
        stats: { happiness: 12 },
        moneyDelta: money >= 10 ? -10 : 0,
      }),
    },
  ]),

  tr(21, 'Taxi War Tension at Rank!', '🔫', 'Two rival association marshalls start shoving each other screaming over route rights! 🔫', [
    {
      id: 'walk_away_fast',
      label: 'Leave rank fast & take safe alternative 🏃',
      apply: () => ({
        logText: 'Smart street instincts! Left minutes before fist fights erupted 🏃',
        tone: 'good',
        stats: { smarts: 10, happiness: 4 },
      }),
    },
    {
      id: 'stand_filming',
      label: 'Stand right next to them filming 📱',
      deathRisk: 15,
      apply: ({ age }) => ({
        logText: 'Marshall slapped your phone away and shoved you into a metal bollard (-18 Health)! 🤕',
        tone: 'bad',
        stats: { health: -18, happiness: -12 },
        deathRisk: age >= 15 ? 15 : 0,
        deathCause: 'Hit by gunfire while filming a taxi rank clash',
        deathLogText: '💀 FATAL! Shots fired during the turf fight struck you standing nearby.',
      }),
    },
  ]),

  tr(22, 'Kind Driver Waits for Running Rider', '🏃', 'You sprint down the street waving wildly as the taxi starts rolling — driver spots you and stops! 🏃', [
    {
      id: 'thank_driver',
      label: 'Hop in puffing "Dankie Malume!" 🙏',
      apply: () => ({
        logText: 'Saved from being late! Best cardio burst and friendly ride 🙏',
        tone: 'good',
        stats: { health: 4, happiness: 12 },
      }),
    },
  ]),

  tr(23, 'Forgot Fare Money at Home!!', '😱', 'Taxi hits CBD and your hand pats EVERY pocket — empty!! 😱', [
    {
      id: 'explain_honestly',
      label: 'Apologize & offer instant EFT / work it off 🙏',
      apply: () => ({
        logText: 'Kind passenger next to you covered your R20 fare saying "Pay it forward!" ❤️',
        tone: 'milestone',
        stats: { happiness: 16 },
      }),
    },
    {
      id: 'bolt_at_stop',
      label: 'Jump out & sprint away 🏃',
      apply: () => ({
        logText: 'Tripped over a dustbin lid while passengers yelled shame!! 🤕',
        tone: 'bad',
        stats: { health: -10, happiness: -12, looks: -5 },
      }),
    },
  ]),

  tr(24, 'Sudden Rain Trap Under Rank Canopy', '☔', 'Torrential rain floods ankle-deep gutters around the rank! ☔', [
    {
      id: 'buy_umbrella',
      label: 'Buy R50 emergency umbrella from hawker ☂️',
      apply: ({ money }) => ({
        logText: 'Stayed bone dry while everyone else looked like drowned cats ☂️',
        tone: 'good',
        stats: { health: 4, happiness: 10 },
        moneyDelta: money >= 50 ? -50 : 0,
      }),
    },
  ]),

  tr(25, 'Rank Barber Quick Trim', '💈', 'Clean tiny barber kiosk beside Platform 3 offers crisp trims while you wait! 💈', [
    {
      id: 'get_lineup',
      label: 'Clean lineup (-R40) ✨',
      apply: ({ money }) => ({
        logText: 'Sharpest cut on the whole taxi!! Looks boosted cleanly ✨',
        tone: 'good',
        stats: { looks: 8, happiness: 10 },
        moneyDelta: money >= 40 ? -40 : 0,
      }),
    },
  ]),

  tr(26, 'Old Friend Spotted at Platform 4!', '🤗', 'Haven’t seen your childhood primary-school bestie in years — standing right in your queue! 🤗', [
    {
      id: 'catch_up',
      label: 'Hug & grab vetkoek catching up! ❤️',
      apply: () => ({
        logText: 'Picked up like zero time passed — huge smile all week ❤️',
        tone: 'milestone',
        stats: { happiness: 18 },
        relationshipDelta: 15,
      }),
    },
  ]),

  tr(27, 'Dodgy Taxi Drink / Alcohol Pass', '🍺', 'Party guys at the back bench pass around an open cider bottle during a Friday ride! 🍺', [
    {
      id: 'drink_in_taxi',
      label: 'Take two big swigs 🍺',
      apply: () => ({
        logText: 'Police stopped the taxi 5 minutes later — nasty trouble & alcohol habit up! 🍺',
        tone: 'bad',
        stats: { health: -8, smarts: -6, happiness: -4 },
        alcoholDelta: 16,
      }),
    },
    {
      id: 'refuse_bottle',
      label: 'No drinking in taxis, thanks 🙅',
      apply: () => ({
        logText: 'Kept a cool sober head cleanly 🙅',
        tone: 'good',
        stats: { smarts: 6, happiness: 4 },
      }),
    },
  ]),

  tr(28, 'Baby Crying Loudly on Crowded Trip', '👶', 'A tired mama struggles to soothe her crying toddler in bumper-to-bumper traffic! 👶', [
    {
      id: 'make_funny_faces',
      label: 'Pull funny faces & peekaboo 😜',
      apply: () => ({
        logText: 'Baby burst into giggles!! Whole taxi clapped for you! 👏',
        tone: 'good',
        stats: { happiness: 15 },
      }),
    },
  ]),

  tr(29, 'Dropped Groceries Burst on Asphalt', '🍅', 'A plastic Checkers bag rips wide open rolling tomatoes under parked taxis! 🍅', [
    {
      id: 'help_gather',
      label: 'Dive down & gather every tomato 🍅',
      apply: () => ({
        logText: 'Saved dinner for a grateful auntie — pure Ubuntu spirit! ❤️',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
  ]),

  tr(30, 'Taxi Shortcut Through Backstreets', '🛣️', 'Highway gridlocked, so driver takes a twisty backroad saving 35 minutes! 🛣️', [
    {
      id: 'arrive_early',
      label: 'Enjoy beating rush-hour traffic! ⚡',
      apply: () => ({
        logText: 'Made it home with an extra hour to study or chill! ⚡',
        tone: 'good',
        stats: { happiness: 10, smarts: 4 },
      }),
    },
  ]),

  tr(31, 'Free Newspaper Puzzle', '📰', 'Someone left a clean Sowetan newspaper on the seat with today’s crossword & sudoku! 📰', [
    {
      id: 'solve_puzzle',
      label: 'Crack the sudoku before your stop 🧠',
      apply: () => ({
        logText: 'Finished the whole grid cleanly — brain buzzing! 🧠',
        tone: 'good',
        stats: { smarts: 10, happiness: 8 },
      }),
    },
  ]),

  tr(32, 'Gogo Carrying Live Chickens', '🐔', 'Gogo climbs aboard holding a cardboard box softly clucking on her lap! 🐔', [
    {
      id: 'smile_chat',
      label: 'Joke nicely about fresh Sunday stew 😂',
      apply: () => ({
        logText: 'Gogo roared laughing and shared sweet koeksisters with the row 😂',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
  ]),

  tr(33, 'Fake Police Scam at Rank Corner', '🕵️', 'A guy in an unbadged reflector vest asks to "inspect your phone serial number"!', [
    {
      id: 'refuse_walk',
      label: 'Refuse & walk straight into busy rank crowd 🧠',
      apply: () => ({
        logText: 'Classic scam dodged! Real SAPS officers were 20m away anyway 🧠',
        tone: 'good',
        stats: { smarts: 10, happiness: 6 },
      }),
    },
  ]),

  tr(34, 'Scented Taxi Interior Joy', '🍍', 'This brand-new Quantum smells like fresh pineapple air freshener with spotless leather seats! ✨', [
    {
      id: 'smooth_cruise',
      label: 'Lean back & enjoy five-star commute ✨',
      apply: () => ({
        logText: 'Best ride in Pretoria — smooth suspension and fresh air ✨',
        tone: 'good',
        stats: { happiness: 10 },
      }),
    },
  ]),

  tr(35, 'Helping Blind Commuter Cross Rank', '🦯', 'Honking taxis swerve past a visually impaired commuter trying to cross the exit lane! 🦯', [
    {
      id: 'guide_across',
      label: 'Wave taxis to stop & guide safely 🤝',
      apply: () => ({
        logText: 'Drivers stopped respectfully while you guided him safe to the pavement ❤️',
        tone: 'milestone',
        stats: { happiness: 18, smarts: 4 },
      }),
    },
  ]),

  tr(36, 'Rank Chicken Dust Dinner Stop', '🍗', 'Charcoal smoke drifts from a bustling rank shisanyama stand smelling of garlic & spice! 🍗', [
    {
      id: 'grab_quarter_leg',
      label: 'Grab R45 chicken dust + pap 🍗',
      apply: ({ money }) => ({
        logText: 'Tender smoky chicken right before hopping on — peak Mzansi fuel! 😋',
        tone: 'good',
        stats: { happiness: 14, health: 4 },
        moneyDelta: money >= 45 ? -45 : 0,
      }),
    },
  ]),

  tr(37, 'Taxi Door Nearly Jams Fingers', '🚪', 'Heavy sliding door slams shut right as you climb down! 🚪', [
    {
      id: 'pull_hand_fast',
      label: 'Pull hand clear in a flash! ⚡',
      apply: () => ({
        logText: 'Whew!! Narrowly kept all ten fingers safe ⚡',
        tone: 'normal',
        stats: { happiness: 4 },
      }),
    },
  ]),

  tr(38, 'Driver Needs Help Finding Street', '🗺️', 'New driver gets confused around Sunnyside one-way streets! 🗺️', [
    {
      id: 'navigate_pro',
      label: 'Direct him turn-by-turn cleanly 🗺️',
      apply: () => ({
        logText: 'Got everyone there fast — driver gave you free trip! 🗺️',
        tone: 'good',
        stats: { smarts: 8, happiness: 10 },
        moneyDelta: 20,
      }),
    },
  ]),

  tr(39, 'Spilled Drink Inside Taxi', '🥤', 'Pothole bounces a rider’s open Coke right toward your clean white sneakers! 🥤', [
    {
      id: 'lift_feet_fast',
      label: 'Ninja-lift feet onto bag! 🥷',
      apply: () => ({
        logText: 'Saved your clean sneakers completely — reflexes 10/10! 👟',
        tone: 'good',
        stats: { happiness: 8, looks: 4 },
      }),
    },
  ]),

  tr(40, 'Powerbank Lifesaver', '🔋', 'A student next to you panics at 1% battery before calling her ride! 🔋', [
    {
      id: 'lend_charge',
      label: 'Share a quick 10% boost 🔋',
      apply: () => ({
        logText: 'Made a friendly new connection on the route ❤️',
        tone: 'good',
        stats: { happiness: 12 },
        relationshipDelta: 10,
      }),
    },
  ]),

  tr(41, 'Rush-Hour Queue Jumping Fight', '😠', 'A big guy tries cutting in front of 25 patient commuters who waited 30 minutes! 😠', [
    {
      id: 'call_marshall',
      label: 'Call queue marshall calmly 📢',
      apply: () => ({
        logText: 'Marshall sent the jumper right to the very back — justice served! 👏',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
      }),
    },
    {
      id: 'shove_him',
      label: 'Shove him out of the line 👊',
      apply: () => ({
        logText: 'Fistfight at Platform 2!! Bruised knuckles and tore your shirt! 🤕',
        tone: 'bad',
        stats: { health: -14, happiness: -8, looks: -4 },
        violenceDelta: 10,
      }),
    },
  ]),

  tr(42, 'Golden Sunset Over Pretoria Skyline', '🌇', 'Sitting by the open window watching purple jacarandas glow gold against the Union Buildings! 🌇', [
    {
      id: 'soak_view',
      label: 'Breathe & appreciate home 🇿🇦',
      apply: () => ({
        logText: 'Pure gratitude for Pretoria’s beauty 🌇',
        tone: 'good',
        stats: { happiness: 14, health: 2 },
      }),
    },
  ]),

  tr(43, 'Dropped Student Card Found', '🪪', 'Spot a high school / university student ID card lying by the taxi wheel! 🪪', [
    {
      id: 'drop_at_guard',
      label: 'Hand it to rank security desk 🪪',
      apply: () => ({
        logText: 'Saved somebody huge replacement headaches 🙏',
        tone: 'good',
        stats: { smarts: 4, happiness: 10 },
      }),
    },
  ]),

  tr(44, 'Midnight Solo Taxi Risk', '🌙', 'It’s 11 PM and a half-empty unlit taxi pulls up slowly with tinted windows! 🌙', [
    {
      id: 'wait_lit_rank',
      label: 'Skip it & wait inside lit rank shelter 💡',
      apply: () => ({
        logText: 'Smart safety rule! Caught a bright busy taxi 10 minutes later 🛡️',
        tone: 'good',
        stats: { smarts: 10, happiness: 6 },
      }),
    },
    {
      id: 'climb_sketchy',
      label: 'Climb in anyway to rush home 😬',
      deathRisk: 15,
      apply: ({ money, age }) => ({
        logText: 'TERRIFYING ride!! They robbed you of R500 and kicked you out on a dark road! 😱',
        tone: 'bad',
        stats: { health: -15, happiness: -20 },
        moneyDelta: -Math.min(money, 500),
        deathRisk: age >= 15 ? 15 : 0,
        deathCause: 'Killed inside an unlit fake taxi at night',
        deathLogText: '💀 TRAGIC! The tinted-window crew attacked you on a dark stretch.',
      }),
    },
  ]),

  tr(45, 'Hawker Sells Crisp Apples', '🍏', 'Cold crisp green apples & bananas for R10 a bag through the window! 🍏', [
    {
      id: 'buy_fruit',
      label: 'Grab fresh fruit (-R10) 🍏',
      apply: ({ money }) => ({
        logText: 'Healthy snack boost on the move 🍏',
        tone: 'good',
        stats: { health: 6, happiness: 6 },
        moneyDelta: money >= 10 ? -10 : 0,
      }),
    },
  ]),

  tr(46, 'Buskers Breakdance at Concourse', '🕺', 'Street dancers drop cardboard mats and pull insane backflips for commuters! 🕺', [
    {
      id: 'tip_r10',
      label: 'Drop R10 & cheer wildly 👏',
      apply: ({ money }) => ({
        logText: 'Electrifying rank energy lifted your whole mood! ⚡',
        tone: 'good',
        stats: { happiness: 14 },
        moneyDelta: money >= 10 ? -10 : 0,
      }),
    },
  ]),

  tr(47, 'R20 Note Blew Out Window!', '💨', 'Wind gusts through the cracked window whipping your R20 fare straight into the road! 💨', [
    {
      id: 'spare_coins',
      label: 'Dig spare coins calmly out bag 🪙',
      apply: ({ money }) => ({
        logText: 'Always keep emergency coins tucked in the side zip! 🪙',
        tone: 'normal',
        stats: { smarts: 4, happiness: -2 },
        moneyDelta: money >= 20 ? -20 : 0,
      }),
    },
  ]),

  tr(48, 'Driver Tells Hilarious Life Story', '😂', 'Chatty driver turns a slow traffic jam into a full stand-up comedy show! 😂', [
    {
      id: 'laugh_along',
      label: 'Swap funny stories back 😂',
      apply: () => ({
        logText: 'Whole taxi arrived smiling ear-to-ear 😂',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
  ]),

  tr(49, 'Helping Mama With Heavy Luggage', '🧳', 'Tired traveller struggles lifting a giant suitcase onto the taxi roof rack! 🧳', [
    {
      id: 'hoist_luggage',
      label: 'Lift it effortlessly for her 💪',
      apply: () => ({
        logText: 'Strong arms & huge thank-you blessing! 💪',
        tone: 'good',
        stats: { health: 4, happiness: 12 },
      }),
    },
  ]),

  tr(50, 'Smooth Express Ride Home!', '🏁', 'Green lights all the way down Church Street — fastest taxi trip in history! 🏁', [
    {
      id: 'enjoy_breeze',
      label: 'Step off early & stride home happy 😄',
      apply: () => ({
        logText: 'Got home in 12 minutes flat feeling fresh and energized! 🏁',
        tone: 'good',
        stats: { happiness: 14, health: 4 },
      }),
    },
  ]),
];
