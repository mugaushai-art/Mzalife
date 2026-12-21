import type { ActionCounterKey, ForbiddenActionTag } from './lifePathsData';
import type { WorldStreetActionId } from './lifePathsEngine';

export interface StreetSceneChoice {
  id: string;
  label: string;
  outcomeText: string;
  tone: 'good' | 'bad' | 'normal' | 'milestone';
  moneyDelta?: number;
  moneyRange?: [number, number];
  healthDelta?: number;
  happinessDelta?: number;
  smartsDelta?: number;
  respectDelta?: number;
  streetCredDelta?: number;
  relDelta?: number;
  arrestChancePct?: number;
  crimeLabel?: string;
  bonusCounters?: Partial<Record<ActionCounterKey, number>>;
  forbiddenTag?: ForbiddenActionTag;
  vowWarning?: string;
}

export interface StreetActionScene {
  id: string;
  actionId: WorldStreetActionId;
  title: string;
  emoji: string;
  logIntro: string;
  promptText: string;
  choices: StreetSceneChoice[];
}

export interface PendingStreetSceneState {
  scene: StreetActionScene;
  actionId: WorldStreetActionId;
  costPaid: number;
}

function makeScene(
  actionId: WorldStreetActionId,
  idx: number,
  emoji: string,
  title: string,
  logIntro: string,
  promptText: string,
  choices: StreetSceneChoice[]
): StreetActionScene {
  return {
    id: `${actionId}_scene_${idx}`,
    actionId,
    title,
    emoji,
    logIntro,
    promptText,
    choices,
  };
}

export const STREET_ACTION_SCENES: Record<WorldStreetActionId, StreetActionScene[]> = {
  // A) PULL A PETTY STREET HUSTLE / THEFT (5+ scenes)
  street_crime: [
    makeScene(
      'street_crime',
      1,
      '📱',
      'Taxi Rank Phone Snatch',
      'At the crowded taxi rank, a man is texting carelessly with a brand-new phone near the sliding door.',
      'A commuter holds an expensive phone loosely in the queue. What is your move?',
      [
        {
          id: 'snatch_run',
          label: 'Snatch it and sprint into the alley',
          outcomeText: 'You yanked the phone and vanished behind the rank shacks! Sold it quick for R480.',
          tone: 'milestone',
          moneyRange: [380, 620],
          streetCredDelta: 4,
          respectDelta: -2,
          arrestChancePct: 18,
          crimeLabel: 'Taxi rank phone snatch',
          forbiddenTag: 'steal',
        },
        {
          id: 'pickpocket_smooth',
          label: 'Bump him gently and slip his wallet instead',
          outcomeText: 'Smooth hands! You lifted R240 cash without anyone shouting.',
          tone: 'good',
          moneyRange: [180, 320],
          streetCredDelta: 3,
          arrestChancePct: 10,
          crimeLabel: 'Rank pickpocket',
          forbiddenTag: 'steal',
        },
        {
          id: 'abort_walk',
          label: 'Too many eyes — walk away cool',
          outcomeText: 'You spotted a plainclothes officer near the rank and backed off smartly.',
          tone: 'normal',
          smartsDelta: 1,
        },
      ]
    ),
    makeScene(
      'street_crime',
      2,
      '💪',
      'Big Guy Grabs Your Shirt',
      'You dipped your hand near a shopper’s coat pocket — suddenly a huge guy spins around and grabs your collar!',
      'A massive man pins your shirt and shouts "Thief!" How do you escape?',
      [
        {
          id: 'throw_punch',
          label: 'Swing hard and break free',
          outcomeText: 'You landed a sharp jab, tore your shirt free, and bolted with R190!',
          tone: 'bad',
          moneyRange: [140, 260],
          healthDelta: -8,
          streetCredDelta: 5,
          arrestChancePct: 22,
          crimeLabel: 'Street theft brawl',
          forbiddenTag: 'fight',
        },
        {
          id: 'drop_beg',
          label: 'Drop the item and play innocent bystander',
          outcomeText: 'You pointed down the street yelling "He ran that way!" — barely slipped away empty-handed.',
          tone: 'normal',
          happinessDelta: -3,
          smartsDelta: 1,
        },
        {
          id: 'bribe_walk',
          label: 'Slip him R100 hush cash to let go',
          outcomeText: 'He snatched your R100 and shoved you into the dirt — expensive lesson.',
          tone: 'bad',
          moneyDelta: -100,
          happinessDelta: -5,
        },
      ]
    ),
    makeScene(
      'street_crime',
      3,
      '🧥',
      'Selling Stolen Phones Behind the Wall',
      'While you are trying to offload two stolen smartphones behind the hardware wall, a desperate homeless man pulls a bottle shard!',
      'A street scavenger tries to rob YOU of the stolen phones!',
      [
        {
          id: 'fight_him_off',
          label: 'Stand your ground and scare him off',
          outcomeText: 'You squared up fiercely, kept the stock, and sold both phones for R650!',
          tone: 'milestone',
          moneyRange: [500, 780],
          healthDelta: -4,
          streetCredDelta: 6,
          crimeLabel: 'Black-market phone flip',
          forbiddenTag: 'steal',
        },
        {
          id: 'toss_one',
          label: 'Toss him one cracked phone and keep the good one',
          outcomeText: 'You avoided bleeding in an alley and still sold the clean phone for R320.',
          tone: 'normal',
          moneyRange: [260, 380],
          streetCredDelta: 2,
          forbiddenTag: 'steal',
        },
      ]
    ),
    makeScene(
      'street_crime',
      4,
      '🔒',
      'Angry Buyer & iCloud Lock',
      'A guy you sold a stolen phone to yesterday shows up with two tough friends shouting that the screen is iCloud-locked!',
      'The angry buyer and his friends surround you demanding a refund!',
      [
        {
          id: 'refund_swap',
          label: 'Swap it with another hustle item + R150 calm-down',
          outcomeText: 'You smoothed over the beef and kept your street name clean for future buyers.',
          tone: 'normal',
          moneyDelta: -150,
          respectDelta: 2,
          streetCredDelta: 3,
        },
        {
          id: 'bluff_crew',
          label: 'Tell him "No refunds on the street" and stare him down',
          outcomeText: 'They threw a wild punch before backing off — bruised cheek, kept the cash (+R220 extra sold elsewhere).',
          tone: 'bad',
          moneyRange: [150, 280],
          healthDelta: -10,
          streetCredDelta: 5,
          forbiddenTag: 'fight',
        },
        {
          id: 'sprint_roof',
          label: 'Dash through the spaza yard and jump the fence',
          outcomeText: 'You hopped two corrugated fences and escaped with R280 untouched!',
          tone: 'good',
          moneyRange: [220, 340],
          healthDelta: 1,
          streetCredDelta: 2,
          forbiddenTag: 'steal',
        },
      ]
    ),
    makeScene(
      'street_crime',
      5,
      '🚓',
      'Blue Lights Slow Down on the Corner',
      'Just as you stash a stolen parcel in your hoodie, an unmarked SAPS Quantum slows right beside the pavement!',
      'Police officers roll down the window staring straight at your bulging pocket!',
      [
        {
          id: 'cool_chat',
          label: 'Act relaxed and ask them for directions',
          outcomeText: 'Ice in your veins! The cops drove off and you flipped the parcel for R520!',
          tone: 'milestone',
          moneyRange: [420, 620],
          smartsDelta: 2,
          streetCredDelta: 5,
          forbiddenTag: 'steal',
        },
        {
          id: 'dump_bin',
          label: 'Drop the goods quietly in a dustbin and walk',
          outcomeText: 'You lost the score, but stayed out of handcuffs tonight.',
          tone: 'normal',
          happinessDelta: -2,
        },
        {
          id: 'bolt_alley',
          label: 'Make a run for it between the shacks',
          outcomeText: 'You sprinted blindly — risky move with blue lights chasing!',
          tone: 'bad',
          moneyRange: [180, 300],
          arrestChancePct: 38,
          streetCredDelta: 4,
          crimeLabel: 'Fleeing SAPS patrol',
          forbiddenTag: 'steal',
        },
      ]
    ),
  ],

  // B) ATTEND SUNDAY CHURCH SERVICE (5 scenes)
  visit_church: [
    makeScene(
      'visit_church',
      1,
      '⛪',
      'Morning Choir & Altar Call',
      'You arrived early at Sunday church. The choir’s harmonies shake the tin roof as the Pastor opens the sermon.',
      'The congregation stands during the emotional altar call. What do you do?',
      [
        {
          id: 'sing_heart',
          label: 'Join the front rows and sing with all your heart',
          outcomeText: 'Peace filled the whole sanctuary! Aunties hugged you after service (+6 Happiness, +3 Respect).',
          tone: 'good',
          happinessDelta: 6,
          respectDelta: 3,
          relDelta: 4,
        },
        {
          id: 'volunteer_ushers',
          label: 'Help the ushers seat elderly gogos',
          outcomeText: 'Deacon Bongani thanked you warmly for serving (+4 Happiness, +5 Respect).',
          tone: 'good',
          happinessDelta: 4,
          respectDelta: 5,
        },
      ]
    ),
    makeScene(
      'visit_church',
      2,
      '😊',
      'Friendly Smile Across the Pew',
      'During the announcements, a cute youth choir member across the aisle catches your eye and smiles warmly.',
      'After the final Amen, they walk toward the tea table near you.',
      [
        {
          id: 'respectful_chat',
          label: 'Introduce yourself kindly over tea and scones',
          outcomeText: 'Great Sunday conversation without crossing any lines (+6 Happiness, +4 Rel).',
          tone: 'good',
          happinessDelta: 6,
          respectDelta: 2,
          relDelta: 5,
        },
        {
          id: 'flirt_bold',
          label: 'Ask them out loudly for a date tonight',
          outcomeText: 'You got their number grinning — though church elders side-eyed the flirting!',
          tone: 'normal',
          happinessDelta: 5,
          respectDelta: -2,
          forbiddenTag: 'date_romance',
          vowWarning: 'Monk vow check: romantic flirting noticed!',
        },
      ]
    ),
    makeScene(
      'visit_church',
      3,
      '🎙️',
      'Open Testimony Microphone',
      'The Pastor passes the cordless mic down the aisle asking anyone to share a 1-minute testimony.',
      'The mic reaches your row and neighbours nudge you to speak.',
      [
        {
          id: 'honest_testimony',
          label: 'Share an honest story of surviving tough times',
          outcomeText: 'The church erupted with "Amen!" Several elders praised your courage (+7 Happiness, +5 Respect).',
          tone: 'milestone',
          happinessDelta: 7,
          respectDelta: 5,
        },
        {
          id: 'short_prayer',
          label: 'Pass politely and pray silently in your seat',
          outcomeText: 'Quiet reflection calmed your spirit for the week ahead (+4 Happiness).',
          tone: 'normal',
          happinessDelta: 4,
          smartsDelta: 1,
        },
      ]
    ),
    makeScene(
      'visit_church',
      4,
      '🎶',
      'Visiting Youth Choir Rehearsal',
      'After service, Mother Grace invites visitors to stay back for an upbeat gospel rehearsal.',
      'Do you stay for choir practice or help pack chairs?',
      [
        {
          id: 'stay_choir',
          label: 'Stay and clap along with the choir',
          outcomeText: 'Your energy lifted the room! Mother Grace invited you back next Sunday (+6 Happiness, +3 Respect).',
          tone: 'good',
          happinessDelta: 6,
          respectDelta: 3,
        },
        {
          id: 'pack_chairs',
          label: 'Stack plastic chairs and sweep the hall',
          outcomeText: 'Hard humble work earned genuine respect from church elders (+5 Respect, +3 Health).',
          tone: 'good',
          respectDelta: 5,
          healthDelta: 3,
          happinessDelta: 2,
        },
      ]
    ),
    makeScene(
      'visit_church',
      5,
      '🙏',
      'Elderly Mama Needs Prayer',
      'Outside the church gate, an elderly mama sitting on a bench asks if you have a minute to pray for her sick knees.',
      'How do you respond to Gogo outside the church?',
      [
        {
          id: 'pray_walk_home',
          label: 'Pray with her and carry her Bible to the corner',
          outcomeText: 'She blessed your entire week with tears of gratitude (+5 Happiness, +6 Respect, +10 Karma feel)!',
          tone: 'milestone',
          happinessDelta: 5,
          respectDelta: 6,
          relDelta: 6,
        },
        {
          id: 'give_coin',
          label: 'Say a quick prayer and hand her R20 taxi fare',
          outcomeText: 'She smiled brightly waving from the corner (-R20, +7 Respect).',
          tone: 'good',
          moneyDelta: -20,
          respectDelta: 7,
          happinessDelta: 5,
        },
      ]
    ),
  ],

  // C) GIVE CHURCH TITHE / OFFERING R50 (5 scenes)
  give_tithe: [
    makeScene(
      'give_tithe',
      1,
      '🧺',
      'Offering Basket Down Your Row',
      'The silver offering basket moves slowly down the wooden pew while everyone watches and sings softly.',
      'Your R50 offering is ready, and the whole row can see the basket. What do you do?',
      [
        {
          id: 'give_50',
          label: 'Drop the neat R50 envelope humbly',
          outcomeText: 'Clean heart, faithful giving (+5 Happiness, +4 Respect).',
          tone: 'good',
          happinessDelta: 5,
          respectDelta: 4,
        },
        {
          id: 'give_extra_150',
          label: 'Add an extra R150 for the soup kitchen',
          outcomeText: 'Pastor Khumalo nodded gratefully at your generosity (-R150 extra, +8 Respect, +7 Happiness)!',
          tone: 'milestone',
          moneyDelta: -150,
          happinessDelta: 7,
          respectDelta: 8,
        },
        {
          id: 'fake_drop',
          label: 'Pretend to drop it and palm R50 back',
          outcomeText: 'An usher spotted your hand immediately! Deep embarrassment (+R50 back, -8 Respect, -5 Happy).',
          tone: 'bad',
          moneyDelta: 50,
          respectDelta: -8,
          happinessDelta: -5,
          forbiddenTag: 'steal',
        },
      ]
    ),
    makeScene(
      'give_tithe',
      2,
      '🎒',
      'School Uniform Outreach Collection',
      'Today’s R50 offering goes toward buying school shoes for local orphans in the township.',
      'How do you participate in the uniform drive?',
      [
        {
          id: 'bless_shoes',
          label: 'Dedicate your R50 and volunteer to help distribute shoes',
          outcomeText: 'Three kids walked out beaming in fresh Toughees (+7 Happiness, +6 Respect)!',
          tone: 'milestone',
          happinessDelta: 7,
          respectDelta: 6,
          bonusCounters: { strangersHelpedCount: 1 },
        },
        {
          id: 'quiet_drop',
          label: 'Drop your R50 quietly with a prayer',
          outcomeText: 'You felt quiet joy knowing you helped (+4 Happiness, +3 Respect).',
          tone: 'good',
          happinessDelta: 4,
          respectDelta: 3,
        },
      ]
    ),
    makeScene(
      'give_tithe',
      3,
      '🧱',
      'Church Roof Building Pledge',
      'Rain leaked through the church roof last week. The treasurer announces a special pledge fund.',
      'Your R50 is in the tin — do you pledge time or extra coins?',
      [
        {
          id: 'pledge_labour',
          label: 'Offer Saturday morning labour to help fix the roof',
          outcomeText: 'Deacon Bongani shook your hand firmly (+6 Respect, +3 Health).',
          tone: 'good',
          respectDelta: 6,
          healthDelta: 3,
          happinessDelta: 3,
        },
        {
          id: 'double_tithe',
          label: 'Add another R50 note for iron sheets',
          outcomeText: 'The roof fund surged ahead (-R50 extra, +6 Happiness, +5 Respect).',
          tone: 'good',
          moneyDelta: -50,
          happinessDelta: 6,
          respectDelta: 5,
        },
      ]
    ),
    makeScene(
      'give_tithe',
      4,
      '✉️',
      'Blessed Envelope Surprise',
      'As you drop your R50 tithe envelope, a small business owner next to you recognizes your loyalty from previous Sundays.',
      'After service, the businessman pulls you aside with a warm smile.',
      [
        {
          id: 'accept_blessing',
          label: 'Thank him politely for encouraging your walk',
          outcomeText: 'He slipped a R100 gratitude gift for lunch into your hand (+R100, +5 Happiness)!',
          tone: 'milestone',
          moneyDelta: 100,
          happinessDelta: 5,
          respectDelta: 3,
        },
        {
          id: 'ask_youth_job',
          label: 'Introduce yourself and ask about community projects',
          outcomeText: 'Great connection for future opportunities (+3 Smarts, +5 Respect).',
          tone: 'good',
          smartsDelta: 3,
          respectDelta: 5,
        },
      ]
    ),
    makeScene(
      'give_tithe',
      5,
      '🕯️',
      'Sacrifice Sunday',
      'You gave R50 even though money was tight this week. Walking home, you reflect on the sacrifice.',
      'A hungry neighbour spots you on the walk back.',
      [
        {
          id: 'share_tea',
          label: 'Invite them for hot tea and bread at home',
          outcomeText: 'Warmth and peace filled the house (+6 Happiness, +5 Rel).',
          tone: 'good',
          happinessDelta: 6,
          relDelta: 5,
        },
        {
          id: 'walk_peaceful',
          label: 'Walk home peacefully listening to gospel hums',
          outcomeText: 'Light spirit and zero stress (+4 Happiness, +2 Respect).',
          tone: 'good',
          happinessDelta: 4,
          respectDelta: 2,
        },
      ]
    ),
  ],

  // D) COLLECT WILD BUSH HERBS (5 scenes)
  collect_herbs: [
    makeScene(
      'collect_herbs',
      1,
      '🌿',
      'Fragrant Wild Impepho',
      'High on the rocky Magaliesberg ridge, you spot silvery-green wild impepho shimmering in the morning mist.',
      'How do you harvest the sacred impepho patch?',
      [
        {
          id: 'harvest_careful',
          label: 'Cut gently leaving the roots intact',
          outcomeText: 'Gogo Sangoma would be proud! Pure aromatic bundle gathered (+3 Health, +2 Smarts, +3 Respect).',
          tone: 'milestone',
          healthDelta: 3,
          smartsDelta: 2,
          respectDelta: 3,
        },
        {
          id: 'sell_bundles',
          label: 'Gather extra bundles to sell near the rank',
          outcomeText: 'Sold two fresh bundles to aunties for R85 (+R85, +2 Health)!',
          tone: 'good',
          moneyDelta: 85,
          healthDelta: 2,
        },
      ]
    ),
    makeScene(
      'collect_herbs',
      2,
      '👵',
      'Old Village Gogo Shares Root Wisdom',
      'An elderly herbalist carrying a woven basket pauses beside you near the acacia trees.',
      'She points at two similar-looking wild roots. Which lesson do you take?',
      [
        {
          id: 'learn_roots',
          label: 'Listen carefully and write down how to brew stomach roots',
          outcomeText: 'Priceless traditional knowledge! (+4 Smarts, +4 Health, +4 Happiness).',
          tone: 'milestone',
          smartsDelta: 4,
          healthDelta: 4,
          happinessDelta: 4,
        },
        {
          id: 'carry_basket',
          label: 'Carry her heavy basket back to her gate',
          outcomeText: 'She gifted you cured umhlonyane leaves and warm blessings (+5 Respect, +4 Health).',
          tone: 'good',
          respectDelta: 5,
          healthDelta: 4,
          bonusCounters: { strangersHelpedCount: 1 },
        },
      ]
    ),
    makeScene(
      'collect_herbs',
      3,
      '🐍',
      'Puff Adder in the Long Grass',
      'As you reach under a thornbush for bitter African potato roots, something hisses dangerously inches from your ankle!',
      'A thick snake coils right next to your hand!',
      [
        {
          id: 'freeze_step_back',
          label: 'Freeze, breathe slowly, and step back calmly',
          outcomeText: 'Zero panic! The snake slithered away and you found another patch (+2 Smarts, +2 Health).',
          tone: 'good',
          smartsDelta: 2,
          healthDelta: 2,
        },
        {
          id: 'grab_stick_rush',
          label: 'Swing a stick and grab the root anyway',
          outcomeText: 'Ouch — twisted your ankle scrambling through thorns, though you grabbed the root (-6 Health, +2 Smarts).',
          tone: 'bad',
          healthDelta: -6,
          smartsDelta: 2,
        },
      ]
    ),
    makeScene(
      'collect_herbs',
      4,
      '🌙',
      'Cool Dusk Mist & Strange Dream Vision',
      'Dusk falls quickly across the bushveld while you sort healing leaves by scent.',
      'A vivid shiver runs down your spine as owls call from the koppies.',
      [
        {
          id: 'honour_moment',
          label: 'Pause quietly and burn a pinch of dried leaf in gratitude',
          outcomeText: 'Deep spiritual calm washed over you (+6 Happiness, +3 Respect).',
          tone: 'milestone',
          happinessDelta: 6,
          respectDelta: 3,
        },
        {
          id: 'hurry_home',
          label: 'Pack up quickly and jog back before dark',
          outcomeText: 'Great cardio back down the ridge (+4 Health, +1 Smarts).',
          tone: 'good',
          healthDelta: 4,
          smartsDelta: 1,
        },
      ]
    ),
    makeScene(
      'collect_herbs',
      5,
      '💧',
      'Riverbank Ubulawu White Foam',
      'Down by the clear stream, you spot rare climbing roots used for traditional ubulawu cleansing.',
      'The muddy bank is slippery. How do you collect them?',
      [
        {
          id: 'use_rope_branch',
          label: 'Brace against a willow root and pull cleanly',
          outcomeText: 'Clean harvest! Brewed refreshing herbal tea at home (+5 Health, +2 Smarts).',
          tone: 'good',
          healthDelta: 5,
          smartsDelta: 2,
        },
        {
          id: 'leap_mud',
          label: 'Jump straight onto the wet stones',
          outcomeText: 'Slipped knee-deep in river mud! Embarrassing walk home, minor scrape (-3 Health, -2 Happy).',
          tone: 'bad',
          healthDelta: -3,
          happinessDelta: -2,
        },
      ]
    ),
  ],

  // E) DRINK BEERS AT SHISANYAMA TAVERN R80 (5 scenes)
  drink_tavern: [
    makeScene(
      'drink_tavern',
      1,
      '🍺',
      'Boys Order Ice-Cold Quarts',
      'The tavern speakers pound Amapiano while your boys slam three ice-cold 750ml quarts onto the plastic table!',
      'Everyone raises their glasses shouting your name. How hard do you go?',
      [
        {
          id: 'drink_heavy',
          label: 'Match them quart for quart until midnight',
          outcomeText: 'Wild night of laughs, though your head pounded next morning (+7 Happiness, -5 Health).',
          tone: 'normal',
          happinessDelta: 7,
          healthDelta: -5,
          forbiddenTag: 'drink_alcohol',
          vowWarning: 'You broke your vows drinking at the tavern!',
        },
        {
          id: 'sip_slow_water',
          label: 'Sip one beer slowly and switch to ginger beer',
          outcomeText: 'Kept the vibe high without wrecking your health (+4 Happiness, -1 Health).',
          tone: 'good',
          happinessDelta: 4,
          healthDelta: -1,
          forbiddenTag: 'drink_alcohol',
        },
        {
          id: 'leave_now',
          label: 'Push the quart away and walk out before drinking',
          outcomeText: 'Boys teased you, but your discipline stayed unbroken (+2 Smarts, +2 Respect).',
          tone: 'good',
          smartsDelta: 2,
          respectDelta: 2,
        },
      ]
    ),
    makeScene(
      'drink_tavern',
      2,
      '🥊',
      'Tavern Pool Table Fight Erupts',
      'Two loud guys bump your table spilling beer over your sneakers — suddenly chairs start scraping!',
      'A tavern brawl is inches from kicking off!',
      [
        {
          id: 'swing_chair',
          label: 'Jump into the brawl swinging fists',
          outcomeText: 'Bruised ribs and torn jacket — bouncers threw everyone outside (-10 Health, +3 Street Cred)!',
          tone: 'bad',
          healthDelta: -10,
          happinessDelta: -4,
          streetCredDelta: 3,
          arrestChancePct: 16,
          crimeLabel: 'Tavern brawl',
          forbiddenTag: 'fight',
        },
        {
          id: 'calm_peace',
          label: 'Step in calmly and buy the guy a replacement drink',
          outcomeText: 'De-escalated a nasty fight before bottles flew (-R45, +5 Respect, +3 Happiness).',
          tone: 'good',
          moneyDelta: -45,
          respectDelta: 5,
          happinessDelta: 3,
          forbiddenTag: 'drink_alcohol',
        },
      ]
    ),
    makeScene(
      'drink_tavern',
      3,
      '💃',
      'Flirty Stranger at the Bar',
      'Under the neon lights, someone stunning leans against the counter smiling and asks you to buy the next round.',
      'The DJ drops a massive log-drum track as they pull you closer.',
      [
        {
          id: 'dance_round',
          label: 'Buy a round and dance until 2 AM',
          outcomeText: 'Unforgettable groove! Wallet felt lighter (-R120, +9 Happiness, -4 Health).',
          tone: 'good',
          moneyDelta: -120,
          happinessDelta: 9,
          healthDelta: -4,
          forbiddenTag: 'drink_alcohol',
        },
        {
          id: 'chat_clean',
          label: 'Just dance and laugh without buying pricey rounds',
          outcomeText: 'Great vibes without blowing rent money (+6 Happiness, -2 Health).',
          tone: 'good',
          happinessDelta: 6,
          healthDelta: -2,
          forbiddenTag: 'clubbing',
        },
      ]
    ),
    makeScene(
      'drink_tavern',
      4,
      '📵',
      'Too Drunk & Lost Your Phone',
      'You lost count after the fourth quart. Stepping into the cold night air, you pat your pockets — your phone is gone!',
      'Your head spins outside the tavern gate. What now?',
      [
        {
          id: 'search_bouncer',
          label: 'Check with the bartender and pay R150 finder fee',
          outcomeText: 'Lucky! The barman kept it under the till (-R150, -4 Health, -3 Happy).',
          tone: 'bad',
          moneyDelta: -150,
          healthDelta: -4,
          happinessDelta: -3,
          forbiddenTag: 'drink_alcohol',
        },
        {
          id: 'stumble_home',
          label: 'Accept the L and catch a late taxi straight home',
          outcomeText: 'Rough hangover and lost contacts (-R300 replacement cost, -6 Health, -6 Happy).',
          tone: 'bad',
          moneyDelta: -300,
          healthDelta: -6,
          happinessDelta: -6,
          forbiddenTag: 'drink_alcohol',
        },
      ]
    ),
    makeScene(
      'drink_tavern',
      5,
      '🕶️',
      'Old Acquaintance Offers Sketchy Job',
      'In the dark corner booth, an old school acquaintance leans over smelling of brandy: "Need quick cash? Drive a parcel to Joburg tonight."',
      'He slides R400 cash across the sticky table as a deposit.',
      [
        {
          id: 'take_sketchy',
          label: 'Pocket the R400 deposit and hear him out',
          outcomeText: 'Risky underworld connection made (+R400, +4 Street Cred, -3 Respect).',
          tone: 'bad',
          moneyDelta: 400,
          streetCredDelta: 4,
          respectDelta: -3,
          arrestChancePct: 12,
          crimeLabel: 'Tavern illicit courier deal',
          forbiddenTag: 'drink_alcohol',
        },
        {
          id: 'refuse_drink',
          label: 'Laugh it off and stick to your own lane',
          outcomeText: 'Smart boundary kept even over cold drinks (+3 Smarts, +3 Happiness).',
          tone: 'good',
          smartsDelta: 3,
          happinessDelta: 3,
          forbiddenTag: 'drink_alcohol',
        },
      ]
    ),
  ],

  // F) EAT MEAT PLATTER AT SHISANYAMA R95 (5 scenes)
  eat_shisanyama: [
    makeScene(
      'eat_shisanyama',
      1,
      '🥩',
      'Sizzling Wors, Chuck & Pap Board',
      'Smoke rises off the braai drums as a giant wooden board of boerewors, chuck steak, chakalaka, and hot pap lands in front of you.',
      'The aroma hits hard. Dig in?',
      [
        {
          id: 'devour_board',
          label: 'Eat every last bite with hot chakalaka',
          outcomeText: 'Pure Mzansi Sunday bliss! (+8 Happiness, +3 Health)',
          tone: 'good',
          happinessDelta: 8,
          healthDelta: 3,
          forbiddenTag: 'eat_meat',
          vowWarning: 'Monk vegetarian vow broken at the shisanyama!',
        },
        {
          id: 'eat_pap_chakalaka_only',
          label: 'Eat ONLY the pap & chakalaka and give the meat to a friend',
          outcomeText: 'Your friend cheered, and clean discipline stayed intact (+5 Rel, +4 Happiness)!',
          tone: 'milestone',
          relDelta: 5,
          happinessDelta: 4,
        },
      ]
    ),
    makeScene(
      'eat_shisanyama',
      2,
      '😏',
      'Friends Tease You Over Ribs',
      'Your mates hold glistening pork & beef ribs right under your nose laughing: "One bite won’t hurt, stop acting holy!"',
      'Everyone at the table is watching to see if you fold.',
      [
        {
          id: 'bite_ribs',
          label: 'Give in and tear into the smoky ribs',
          outcomeText: 'Delicious, though guilt crept in if you swore off meat (+7 Happiness, +2 Health).',
          tone: 'normal',
          happinessDelta: 7,
          healthDelta: 2,
          forbiddenTag: 'eat_meat',
        },
        {
          id: 'order_veg_salad',
          label: 'Stand firm and ask the braai master for grilled mielies',
          outcomeText: 'Your mates stopped laughing and respected your willpower (+5 Respect, +4 Health)!',
          tone: 'good',
          respectDelta: 5,
          healthDelta: 4,
          happinessDelta: 3,
        },
      ]
    ),
    makeScene(
      'eat_shisanyama',
      3,
      '🔥',
      'Chef’s Secret Spice Platter',
      'The shisanyama braai master insists you try his famous secret peri-peri lamb chops straight off the coals.',
      'Steam rolls off the wooden platter.',
      [
        {
          id: 'enjoy_chops',
          label: 'Taste the lamb chops and compliment the chef',
          outcomeText: 'The braai master added extra wors for free! (+8 Happiness, +3 Health)',
          tone: 'good',
          happinessDelta: 8,
          healthDelta: 3,
          forbiddenTag: 'eat_meat',
        },
        {
          id: 'tip_chef',
          label: 'Tip the braai master R20 for his hard work in the heat',
          outcomeText: 'He grinned wide and saved you VIP seating anytime (-R20, +5 Respect, +5 Happy).',
          tone: 'good',
          moneyDelta: -20,
          respectDelta: 5,
          happinessDelta: 5,
          forbiddenTag: 'eat_meat',
        },
      ]
    ),
    makeScene(
      'eat_shisanyama',
      4,
      '🍞',
      'Hungry Beggar Outside the Gate',
      'Just as you lift your first forkful, a hungry young man outside the palisade fence watches your overflowing platter.',
      'You have plenty of meat and pap on the board.',
      [
        {
          id: 'split_platter',
          label: 'Pack half the platter into a takeaway foil for him',
          outcomeText: 'He blessed you deeply — kindness tasted better than steak (+8 Happiness, +6 Respect)!',
          tone: 'milestone',
          happinessDelta: 8,
          respectDelta: 6,
          bonusCounters: { homelessGivenCount: 1 },
          forbiddenTag: 'eat_meat',
        },
        {
          id: 'eat_alone',
          label: 'Finish the platter quickly inside',
          outcomeText: 'Full stomach, quiet walk home (+4 Happiness, +2 Health).',
          tone: 'normal',
          happinessDelta: 4,
          healthDelta: 2,
          forbiddenTag: 'eat_meat',
        },
      ]
    ),
    makeScene(
      'eat_shisanyama',
      5,
      '🤢',
      'Dodgy Cold-Chain Warning',
      'Halfway through your plate, you notice one piece of sausage near the edge smells slightly off from yesterday’s load shedding.',
      'What do you do with the questionable wors?',
      [
        {
          id: 'send_back',
          label: 'Call the owner politely and swap it for fresh grill',
          outcomeText: 'The owner apologized immediately and threw fresh steak on the fire (+5 Happiness, +3 Health, +2 Smarts).',
          tone: 'good',
          happinessDelta: 5,
          healthDelta: 3,
          smartsDelta: 2,
          forbiddenTag: 'eat_meat',
        },
        {
          id: 'eat_anyway',
          label: 'Pour extra chili sauce and swallow it anyway',
          outcomeText: 'Bad stomach cramps all night! (-7 Health, -4 Happiness)',
          tone: 'bad',
          healthDelta: -7,
          happinessDelta: -4,
          forbiddenTag: 'eat_meat',
        },
      ]
    ),
  ],

  // G) FIX BROKEN CAR / ENGINE (5 scenes)
  fix_car: [
    makeScene(
      'fix_car',
      1,
      '🔧',
      'Citi Golf Won’t Start at the Traffic Light',
      'A classic red Citi Golf stalls dead in the morning rush. Smoke puffs lightly under the bonnet while drivers hoot!',
      'The panicked driver lifts the hood. How do you fix it?',
      [
        {
          id: 'clean_spark_plugs',
          label: 'Clean fouled spark plugs & tap the starter solenoid',
          outcomeText: 'VROOM! The Citi fired right up — grateful driver paid you R160 cash!',
          tone: 'milestone',
          moneyDelta: 160,
          smartsDelta: 2,
          respectDelta: 4,
        },
        {
          id: 'push_jump',
          label: 'Organize bystanders for a quick clutch-pop push start',
          outcomeText: 'Engine roared back to life in 20 seconds! Earned R90 tip (+R90, +3 Respect).',
          tone: 'good',
          moneyDelta: 90,
          respectDelta: 3,
          healthDelta: 2,
        },
      ]
    ),
    makeScene(
      'fix_car',
      2,
      '🚐',
      'Stranded Quantum Taxi Full of Commuters',
      'A fully loaded Toyota Quantum taxi drops a fan belt 2km outside the rank — 15 angry workers are late!',
      'The driver yells asking if anyone knows engines.',
      [
        {
          id: 'swap_belt',
          label: 'Fit his spare belt and tension the alternator fast',
          outcomeText: 'Hero of the morning commute! Taxi driver handed you R220 + free rides (+R220, +6 Respect)!',
          tone: 'milestone',
          moneyDelta: 220,
          respectDelta: 6,
          smartsDelta: 2,
        },
        {
          id: 'patch_temp',
          label: 'Rig a temporary limp-home fix to the nearest workshop',
          outcomeText: 'Got everyone safely to the rank! Earned R110 (+R110, +3 Respect).',
          tone: 'good',
          moneyDelta: 110,
          respectDelta: 3,
        },
      ]
    ),
    makeScene(
      'fix_car',
      3,
      '🚙',
      'Rich Man with a Suspicious Stolen BMW',
      'A flashy guy in dark shades rolls a scratched BMW with punched ignition wires into the back alley: "Fix this ignition quick, R1,500 cash, no questions!"',
      'The VIN plate looks scratched off. What do you do?',
      [
        {
          id: 'refuse_hot_car',
          label: 'Refuse hot stolen cars and tell him to roll out',
          outcomeText: 'Clean hands! A local mechanic boss heard you refused stolen work (+5 Respect, +2 Smarts).',
          tone: 'good',
          respectDelta: 5,
          smartsDelta: 2,
        },
        {
          id: 'bypass_ignition',
          label: 'Bypass the ignition wire and take the dirty R950',
          outcomeText: 'Fast dirty cash (+R950, +5 Street Cred), though chop-shop heat rises!',
          tone: 'bad',
          moneyDelta: 950,
          streetCredDelta: 5,
          arrestChancePct: 24,
          crimeLabel: 'Tampering with stolen vehicle',
          forbiddenTag: 'steal',
        },
      ]
    ),
    makeScene(
      'fix_car',
      4,
      '🔥',
      'Burnt Hand on Hot Exhaust Manifold',
      'A neighbour asks you to check an overheating Polo Vivo — the radiator and manifold are blazing hot!',
      'How do you approach the steaming engine?',
      [
        {
          id: 'wait_rag',
          label: 'Wait 10 minutes with a thick wet rag before bleeding air',
          outcomeText: 'Safe pro move! Fixed the thermostat leak cleanly (+R150, +3 Smarts).',
          tone: 'good',
          moneyDelta: 150,
          smartsDelta: 3,
          respectDelta: 3,
        },
        {
          id: 'rush_barehand',
          label: 'Reach in quick to show off',
          outcomeText: 'Sizzling burn across your knuckles! Finished the job slower for R80 (-6 Health, +R80).',
          tone: 'bad',
          moneyDelta: 80,
          healthDelta: -6,
        },
      ]
    ),
    makeScene(
      'fix_car',
      5,
      '🔋',
      'Flat Battery Outside the Mall',
      'A mother with groceries cannot turn over her Corolla in the parking lot as rain clouds gather.',
      'You have jumper leads in your backpack.',
      [
        {
          id: 'jump_inspect',
          label: 'Jump-start it AND clean the corroded battery terminals',
          outcomeText: 'Started first crank! She tipped you R140 with deep thanks (+R140, +5 Respect, +4 Happy).',
          tone: 'good',
          moneyDelta: 140,
          respectDelta: 5,
          happinessDelta: 4,
        },
        {
          id: 'help_free',
          label: 'Jump it for free and refuse payment',
          outcomeText: 'She blessed you warmly and told half the street how solid you are (+7 Respect, +6 Happy).',
          tone: 'milestone',
          respectDelta: 7,
          happinessDelta: 6,
          bonusCounters: { strangersHelpedCount: 1 },
        },
      ]
    ),
  ],

  // H) HELP OUT AT CORNER SPAZA (5 scenes)
  help_spaza: [
    makeScene(
      'help_spaza',
      1,
      '🍞',
      'Early Morning Bread Crate Rush',
      'The Albany bread truck arrives at 05:30 AM and 20 commuters are already knocking on the burglar gate!',
      'Ma Gladys asks you to manage the morning rush.',
      [
        {
          id: 'fast_counter',
          label: 'Serve bread, milk & airtime lightning-fast without a single mistake',
          outcomeText: 'Zero missing change! Ma Gladys handed you R120 + warm kota (+R120, +4 Respect)!',
          tone: 'good',
          moneyDelta: 120,
          respectDelta: 4,
          happinessDelta: 3,
        },
        {
          id: 'upsell_combo',
          label: 'Bundle bread + atchar + chips breakfast specials',
          outcomeText: 'Sold out before 8 AM! Ma Gladys paid R175 bonus (+R175, +3 Smarts, +4 Respect)!',
          tone: 'milestone',
          moneyDelta: 175,
          smartsDelta: 3,
          respectDelta: 4,
        },
      ]
    ),
    makeScene(
      'help_spaza',
      2,
      '📒',
      'Neighbour Begs Credit in the Book',
      'A broke neighbour leans through the burglar bars whispering: "Please put two loaves and cooking oil in the credit book until Friday..."',
      'Ma Gladys is in the back room. Your call!',
      [
        {
          id: 'check_book_fair',
          label: 'Check if they paid last time, allow 1 loaf cleanly logged',
          outcomeText: 'Balanced kindness with business sense! Ma Gladys praised your judgement (+R95, +3 Smarts, +4 Respect).',
          tone: 'good',
          moneyDelta: 95,
          smartsDelta: 3,
          respectDelta: 4,
        },
        {
          id: 'cover_own_pocket',
          label: 'Pay R40 yourself for their bread and keep the till square',
          outcomeText: 'Neighbour nearly cried thanking you; Ma Gladys noticed (+R60 pay, +6 Respect, +5 Happy).',
          tone: 'milestone',
          moneyDelta: 60,
          respectDelta: 6,
          happinessDelta: 5,
        },
      ]
    ),
    makeScene(
      'help_spaza',
      3,
      '🚨',
      'Teenager Tries Pocket-Stealing Chips',
      'Through the dusty mirror above the fridge, you spot a youngster stuffing 2L cold drink and big Simba packets inside his school blazer!',
      'He is heading fast for the door.',
      [
        {
          id: 'calm_stop',
          label: 'Block the door firmly and make him put them back without violence',
          outcomeText: 'Stock saved! Ma Gladys trusted you with the main keys (+R130, +5 Respect).',
          tone: 'good',
          moneyDelta: 130,
          respectDelta: 5,
        },
        {
          id: 'let_slide',
          label: 'Look the other way — not your shop anyway',
          outcomeText: 'Ma Gladys noticed the missing cold drink at till count (-4 Respect, +R55 base).',
          tone: 'bad',
          moneyDelta: 55,
          respectDelta: -4,
        },
      ]
    ),
    makeScene(
      'help_spaza',
      4,
      '🧮',
      'Ma Gladys Teaches Wholesale Margins',
      'Mid-afternoon is quiet. Ma Gladys pulls out her Makro receipts and offers to show you how real profit margins work.',
      'Do you sit and learn the numbers or take an early break?',
      [
        {
          id: 'learn_margins',
          label: 'Study invoices, markups & expiry rotation with her',
          outcomeText: 'Sharp business mind unlocked! (+R100, +4 Smarts, +4 Respect)',
          tone: 'milestone',
          moneyDelta: 100,
          smartsDelta: 4,
          respectDelta: 4,
        },
        {
          id: 'clean_fridges',
          label: 'Deep-clean the beverage fridges and restock ice',
          outcomeText: 'Cold drinks sparkled all weekend! (+R115, +3 Respect)',
          tone: 'good',
          moneyDelta: 115,
          respectDelta: 3,
        },
      ]
    ),
    makeScene(
      'help_spaza',
      5,
      '🚚',
      'Unloading Heavy 50kg Maize Meal Sacks',
      'A big delivery truck drops twenty 50kg bags of Ace maize meal and sugar out on the dusty pavement.',
      'How do you tackle the heavy offload?',
      [
        {
          id: 'stack_neat',
          label: 'Haul every sack neatly onto wooden pallets',
          outcomeText: 'Serious gym workout AND paid R140 + snacks (+R140, +5 Health, +4 Respect)!',
          tone: 'good',
          moneyDelta: 140,
          healthDelta: 5,
          respectDelta: 4,
        },
        {
          id: 'hire_kid_split',
          label: 'Split work with a neighbourhood youngster & share pay',
          outcomeText: 'Finished in half the time and helped a kid earn (+R85, +4 Happiness, +4 Rel).',
          tone: 'good',
          moneyDelta: 85,
          happinessDelta: 4,
          relDelta: 4,
        },
      ]
    ),
  ],

  // I) PLAY STREET DISKI & SCORE (5 scenes)
  play_soccer_goal: [
    makeScene(
      'play_soccer_goal',
      1,
      '⚽',
      'Shibobo Defender on Dusty Pitch',
      'The gravel township pitch is packed with chanting spectators! You receive the ball wide on the wing with a cocky defender diving in.',
      'Everyone yells "SHIBOBO!" — what skill do you pull?',
      [
        {
          id: 'nutmeg_top_bins',
          label: 'Nutmeg him clean and curl into the top corner!',
          outcomeText: 'TSHI! Ball ripped the net — fans stormed the touchline cheering (+2 Goals, +5 Respect, +6 Happy)!',
          tone: 'milestone',
          healthDelta: 4,
          happinessDelta: 6,
          respectDelta: 5,
          bonusCounters: { soccerGoalsCount: 1 },
        },
        {
          id: 'square_assist',
          label: 'Draw two defenders and square a golden pass',
          outcomeText: 'Unselfish vision! Teammate tapped it home (+3 Health, +5 Rel, +4 Happiness).',
          tone: 'good',
          healthDelta: 3,
          happinessDelta: 4,
          relDelta: 5,
        },
      ]
    ),
    makeScene(
      'play_soccer_goal',
      2,
      '📋',
      'Coach Watching from the Sideline',
      'Mid-match, you spot a local club coach in a tracksuit holding a clipboard behind the goalposts!',
      'This could get you noticed. How do you play the last 10 minutes?',
      [
        {
          id: 'work_rate_goal',
          label: 'Sprint back to defend AND counter-attack for the winner',
          outcomeText: 'Coach nodded furiously writing your name down! (+4 Health, +5 Respect, +5 Happy)',
          tone: 'milestone',
          healthDelta: 4,
          respectDelta: 5,
          happinessDelta: 5,
          bonusCounters: { trainingCount: 1 },
        },
        {
          id: 'showboat_tricks',
          label: 'Do 5 step-overs purely for crowd applause',
          outcomeText: 'Crowd went wild shouting "Kasi Flava!", though Coach wanted end-product (+6 Happy, +2 Health).',
          tone: 'good',
          happinessDelta: 6,
          healthDelta: 2,
        },
      ]
    ),
    makeScene(
      'play_soccer_goal',
      3,
      '🩹',
      'Heavy Stud Tackle on the Ankle',
      'A tough centre-back flies in late right across your standing ankle on the hard dirt!',
      'You hit the dust wincing while players crowd around.',
      [
        {
          id: 'shake_off_score',
          label: 'Get up, lace boots tighter, and bury the free kick',
          outcomeText: 'Unstoppable top-corner free kick! Tough mentality (+4 Respect, +5 Happy, -2 Health).',
          tone: 'milestone',
          respectDelta: 4,
          happinessDelta: 5,
          healthDelta: -2,
        },
        {
          id: 'sub_ice',
          label: 'Step off and ice the ankle smartly',
          outcomeText: 'Protected your body from a worse tear (+2 Smarts, +1 Health).',
          tone: 'normal',
          smartsDelta: 2,
          healthDelta: 1,
        },
      ]
    ),
    makeScene(
      'play_soccer_goal',
      4,
      '🏟️',
      'Crowd Chants Your Nickname',
      'Score is 2-2 in the kasi tournament quarterfinal and every touch you make gets louder cheers.',
      'Last kick of the match — ball drops on your weaker foot outside the box!',
      [
        {
          id: 'half_volley',
          label: 'Strike a fearless half-volley first time!',
          outcomeText: 'BAR-DOWN SCREAMER! Spectators lifted you onto their shoulders (+2 Goals, +7 Happy, +6 Respect)!',
          tone: 'milestone',
          happinessDelta: 7,
          respectDelta: 6,
          healthDelta: 3,
          bonusCounters: { soccerGoalsCount: 1 },
        },
        {
          id: 'control_pass',
          label: 'Take a calm touch and feed the striker cleanly',
          outcomeText: 'Smart composure under pressure! Team won 3-2 (+4 Happiness, +4 Rel, +3 Health).',
          tone: 'good',
          happinessDelta: 4,
          relDelta: 4,
          healthDelta: 3,
        },
      ]
    ),
    makeScene(
      'play_soccer_goal',
      5,
      '🥅',
      'Penalty Shootout for R200 Winner-Takes-All',
      'Two street crews put R100 each on a 5-kick shootout at sunset. It comes down to your fifth kick!',
      'Keeper dances on the line trying to rattle you.',
      [
        {
          id: 'calm_bottom_corner',
          label: 'Stare left, pass cleanly into the right corner',
          outcomeText: 'Keeper dived the wrong way! Your squad split the pot (+R120 share, +6 Happy, +4 Respect)!',
          tone: 'milestone',
          moneyDelta: 120,
          happinessDelta: 6,
          respectDelta: 4,
          healthDelta: 2,
        },
        {
          id: 'blast_power',
          label: 'Put full laces behind a rocket shot',
          outcomeText: 'Smacked the crossbar into the sky! Close call, great practice (+2 Health, -2 Happy).',
          tone: 'bad',
          healthDelta: 2,
          happinessDelta: -2,
        },
      ]
    ),
  ],

  // J1) GIVE FOOD / R20 TO HOMELESS (5 scenes)
  give_homeless: [
    makeScene(
      'give_homeless',
      1,
      '🍞',
      'Cold Morning at the Traffic Light',
      'An elderly homeless man shivering in a thin jersey taps gently near the robot holding a cardboard sign.',
      'You have R20 set aside. How do you help him?',
      [
        {
          id: 'warm_bread_tea',
          label: 'Buy him warm bread and hot coffee with your R20',
          outcomeText: 'He held the hot cup close with tears in his eyes: "God guard your steps!" (+6 Happiness, +4 Respect)',
          tone: 'good',
          happinessDelta: 6,
          respectDelta: 4,
        },
        {
          id: 'give_cash_talk',
          label: 'Hand him the R20 note and ask his name',
          outcomeText: 'His name is Ntate Piet — treating him with dignity meant everything (+5 Happiness, +5 Respect).',
          tone: 'good',
          happinessDelta: 5,
          respectDelta: 5,
        },
      ]
    ),
    makeScene(
      'give_homeless',
      2,
      '👶',
      'Young Mother With a Sleeping Baby',
      'Outside the shopping centre, a young mother sits on a crate rocking a sleeping baby wrapped in a torn towel.',
      'Shoppers hurry past ignoring her.',
      [
        {
          id: 'buy_milk_bread',
          label: 'Use the R20 for milk and fresh rolls for her',
          outcomeText: 'She whispered a heartfelt blessing over you (+7 Happiness, +5 Respect)!',
          tone: 'milestone',
          happinessDelta: 7,
          respectDelta: 5,
        },
        {
          id: 'extra_50_blanket',
          label: 'Give an extra R50 so she can afford a warm blanket',
          outcomeText: 'Huge heart! Security guards watched admiringly (-R50 extra, +8 Happiness, +7 Respect).',
          tone: 'milestone',
          moneyDelta: -50,
          happinessDelta: 8,
          respectDelta: 7,
        },
      ]
    ),
    makeScene(
      'give_homeless',
      3,
      '🙏',
      'Silent Prayer Under the Bridge',
      'Under the Pretoria bridge, a quiet man accepts your R20 food parcel and asks if he can bless your journey.',
      'Pause for a moment?',
      [
        {
          id: 'sit_listen',
          label: 'Sit for two minutes and listen to his story',
          outcomeText: 'You gained humble perspective on life (+5 Happiness, +2 Smarts, +4 Respect).',
          tone: 'good',
          happinessDelta: 5,
          smartsDelta: 2,
          respectDelta: 4,
        },
        {
          id: 'smile_wave',
          label: 'Smile warmly and wish him strength',
          outcomeText: 'Simple kindness travels far (+4 Happiness, +3 Respect).',
          tone: 'good',
          happinessDelta: 4,
          respectDelta: 3,
        },
      ]
    ),
    makeScene(
      'give_homeless',
      4,
      '🔁',
      'The Grateful Stranger Remembers You',
      'As you hand over R20 outside the spaza, the man recognizes your face from weeks ago: "Wait — you helped me in the rain before!"',
      'He reaches into his pocket holding a shiny dropped car key & R100.',
      [
        {
          id: 'help_return',
          label: 'Help him return the key to the shop owner inside',
          outcomeText: 'The grateful motorist rewarded BOTH of you R150 each! (+R150, +7 Respect, +6 Happy)',
          tone: 'milestone',
          moneyDelta: 150,
          respectDelta: 7,
          happinessDelta: 6,
        },
        {
          id: 'warn_watch',
          label: 'Share your food and listen to his tip about pickpockets',
          outcomeText: 'He warned you which alley to avoid today (+2 Smarts, +4 Happiness).',
          tone: 'good',
          smartsDelta: 2,
          happinessDelta: 4,
        },
      ]
    ),
    makeScene(
      'give_homeless',
      5,
      '🍲',
      'Community Soup Queue',
      'Volunteers are running short on bread loaves at the evening street soup table.',
      'Put your R20 directly into the bread pot?',
      [
        {
          id: 'help_serve',
          label: 'Donate the R20 and help ladle soup for 20 minutes',
          outcomeText: 'Everyone smiled eating warm food (+6 Happiness, +6 Respect, +3 Rel)!',
          tone: 'milestone',
          happinessDelta: 6,
          respectDelta: 6,
          relDelta: 3,
          bonusCounters: { strangersHelpedCount: 1 },
        },
        {
          id: 'drop_leave',
          label: 'Hand over the R20 for two loaves',
          outcomeText: 'Clean good deed done for the day (+4 Happiness, +3 Respect).',
          tone: 'good',
          happinessDelta: 4,
          respectDelta: 3,
        },
      ]
    ),
  ],

  // J2) HELP LOST STRANGER (5 scenes)
  help_stranger: [
    makeScene(
      'help_stranger',
      1,
      '🛍️',
      'Heavy Shopping Bags Across the Rank',
      'An auntie’s plastic grocery handle snaps right in the middle of the busy taxi crossing!',
      'Oranges and maize meal start rolling toward traffic.',
      [
        {
          id: 'carry_all_way',
          label: 'Scoop everything up and carry her bags to her taxi',
          outcomeText: 'She gave you a big hug and R30 cold-drink thank-you (+R30, +5 Respect, +5 Happy)!',
          tone: 'good',
          moneyDelta: 30,
          respectDelta: 5,
          happinessDelta: 5,
        },
        {
          id: 'refuse_cash_help',
          label: 'Help pack her taxi and refuse any money',
          outcomeText: 'Everyone in the queue applauded your Ubuntu spirit (+7 Respect, +6 Happiness)!',
          tone: 'milestone',
          respectDelta: 7,
          happinessDelta: 6,
        },
      ]
    ),
    makeScene(
      'help_stranger',
      2,
      '🗺️',
      'Lost Rural Visitor Looking for Home Affairs',
      'A nervous first-time visitor from Limpopo stares at confusing CBD street signs clutching faded papers.',
      'How do you assist him?',
      [
        {
          id: 'walk_corner',
          label: 'Walk him two blocks straight to the Home Affairs gate',
          outcomeText: 'He bowed deeply thanking you for saving him from scammers (+6 Respect, +4 Happy).',
          tone: 'milestone',
          respectDelta: 6,
          happinessDelta: 4,
        },
        {
          id: 'draw_directions',
          label: 'Draw clear landmarks step-by-step on his paper',
          outcomeText: 'Clear, helpful guidance (+3 Respect, +2 Smarts, +3 Happy).',
          tone: 'good',
          respectDelta: 3,
          smartsDelta: 2,
          happinessDelta: 3,
        },
      ]
    ),
    makeScene(
      'help_stranger',
      3,
      '🌧️',
      'Sudden Highveld Hailstorm',
      'Black storm clouds dump icy rain suddenly! A schoolkid stands soaked at the bus shelter without a jersey.',
      'You are carrying a spare umbrella / raincoat.',
      [
        {
          id: 'walk_kid',
          label: 'Share your umbrella walking them safely to their street',
          outcomeText: 'Their grateful mama waved from the veranda (+6 Respect, +5 Happy, +2 Health).',
          tone: 'good',
          respectDelta: 6,
          happinessDelta: 5,
          healthDelta: 2,
        },
        {
          id: 'call_parent',
          label: 'Wait with them under shelter and let them phone home',
          outcomeText: 'Safe and kind (+4 Respect, +4 Happiness).',
          tone: 'good',
          respectDelta: 4,
          happinessDelta: 4,
        },
      ]
    ),
    makeScene(
      'help_stranger',
      4,
      '💳',
      'Dropped Wallet Near the ATM',
      'Someone drops a thick brown wallet walking fast away from the Capitec ATM without noticing!',
      'There is easily R900 inside plus an ID card.',
      [
        {
          id: 'chase_return',
          label: 'Sprint after them and hand back every single Rand',
          outcomeText: 'The shocked owner handed you R100 honesty reward! (+R100, +8 Respect, +7 Happy)',
          tone: 'milestone',
          moneyDelta: 100,
          respectDelta: 8,
          happinessDelta: 7,
        },
        {
          id: 'keep_cash',
          label: 'Slip the R500 cash out and leave the ID',
          outcomeText: 'Pocketed R500, though guilt and CCTV eyes lingered (+R500, -8 Respect).',
          tone: 'bad',
          moneyDelta: 500,
          respectDelta: -8,
          streetCredDelta: 3,
          forbiddenTag: 'steal',
        },
      ]
    ),
    makeScene(
      'help_stranger',
      5,
      '🦽',
      'Wheelchair Stuck in a Pothole',
      'A commuter in a wheelchair hits a deep crack at the zebra crossing while traffic waits impatiently.',
      'Step onto the road?',
      [
        {
          id: 'lift_safe',
          label: 'Wave traffic still and lift them smoothly onto the pavement',
          outcomeText: 'Driver next to you gave a thumbs up — pure Mzansi Ubuntu (+6 Respect, +6 Happy)!',
          tone: 'milestone',
          respectDelta: 6,
          happinessDelta: 6,
          healthDelta: 2,
        },
        {
          id: 'escort_mall',
          label: 'Push them safely all the way inside the mall entrance',
          outcomeText: 'Warm laughter and new neighbourhood respect (+5 Respect, +5 Happy).',
          tone: 'good',
          respectDelta: 5,
          happinessDelta: 5,
        },
      ]
    ),
  ],

  // REMAINING ACTIONS (Each with 5 rich randomized scenes!)
  study_book: [
    makeScene('study_book', 1, '📚', 'Quiet Library Corner', 'Sunlight hits the wooden desk at Pretoria Public Library as you open a thick textbook.', 'How do you tackle today’s study hour?', [
      { id: 'deep_notes', label: 'Summarize every chapter with mind maps', outcomeText: 'Sharp recall locked in (+4 Smarts, +2 Happiness)!', tone: 'milestone', smartsDelta: 4, happinessDelta: 2 },
      { id: 'skim_quiz', label: 'Test yourself with past exam questions', outcomeText: 'Practical exam readiness boosted (+3 Smarts, +1 Respect).', tone: 'good', smartsDelta: 3, respectDelta: 1 },
    ]),
    makeScene('study_book', 2, '🕯️', 'Load Shedding Candlelight Study', 'Stage 6 cuts the power mid-chapter! You light a small candle and keep the textbook open.', 'Keep grinding or rest?', [
      { id: 'candle_grind', label: 'Push through two extra chapters by candlelight', outcomeText: 'Unbreakable focus (+4 Smarts, +3 Respect)!', tone: 'milestone', smartsDelta: 4, respectDelta: 3 },
      { id: 'audio_review', label: 'Save eyesight and recite key definitions aloud', outcomeText: 'Smart adaptation (+3 Smarts, +2 Happiness).', tone: 'good', smartsDelta: 3, happinessDelta: 2 },
    ]),
    makeScene('study_book', 3, '🩺', 'Biology & Anatomy Diagrams', 'You borrow an advanced human anatomy & medical ethics book from the top shelf.', 'Which section draws your focus?', [
      { id: 'master_triage', label: 'Study emergency first-aid & vital signs charts', outcomeText: 'Practical medical smarts gained (+4 Smarts, +2 Health)!', tone: 'good', smartsDelta: 4, healthDelta: 2 },
      { id: 'memorize_terms', label: 'Flashcard clinical terminology for an hour', outcomeText: 'Brain firing cleanly (+3 Smarts).', tone: 'good', smartsDelta: 3 },
    ]),
    makeScene('study_book', 4, '⚖️', 'Constitution & Business Law', 'A sharp study partner offers to debate South African law & entrepreneurship chapters with you.', 'Join the debate?', [
      { id: 'debate_partner', label: 'Debate real court scenarios together', outcomeText: 'Razor-sharp logic (+4 Smarts, +3 Rel, +2 Happiness)!', tone: 'good', smartsDelta: 4, relDelta: 3, happinessDelta: 2 },
      { id: 'solo_case', label: 'Read case studies quietly solo', outcomeText: 'Steady retention (+3 Smarts).', tone: 'good', smartsDelta: 3 },
    ]),
    makeScene('study_book', 5, '🧠', 'Late-Night Exam Cram', 'Rain taps on the zinc roof while you finish the final chapter of your study guide.', 'Reward yourself?', [
      { id: 'sleep_early', label: 'Close the book satisfied and sleep cleanly', outcomeText: 'Memory consolidated overnight (+3 Smarts, +3 Health)!', tone: 'good', smartsDelta: 3, healthDelta: 3 },
      { id: 'extra_problem', label: 'Solve five bonus maths problems first', outcomeText: 'Maths confidence soared (+4 Smarts, +2 Happy).', tone: 'milestone', smartsDelta: 4, happinessDelta: 2 },
    ]),
  ],

  help_patient: [
    makeScene('help_patient', 1, '🩹', 'Busy Clinic Queue', 'Nurses at the local day clinic are overwhelmed as dozens wait with fevers and scrapes.', 'Where do you step in?', [
      { id: 'dress_wounds', label: 'Fetch clean bandages and help triage minor cuts', outcomeText: 'Sister Lerato praised your calm hands (+4 Smarts, +5 Respect, +4 Happy)!', tone: 'milestone', smartsDelta: 4, respectDelta: 5, happinessDelta: 4 },
      { id: 'comfort_elders', label: 'Bring water cups and organize patient cards', outcomeText: 'Queue moved smoothly (+3 Respect, +4 Happiness).', tone: 'good', respectDelta: 3, happinessDelta: 4 },
    ]),
    makeScene('help_patient', 2, '🚑', 'Cyclist Crash Near the Corner', 'A bicycle delivery rider skids on loose gravel scraping his arm and knee badly.', 'Traffic gathers around him.', [
      { id: 'first_aid', label: 'Clean gravel with saline, wrap dressing & check concussion', outcomeText: 'Pro first-aid care! Crowd clapped (+3 Smarts, +6 Respect, +4 Happy).', tone: 'milestone', smartsDelta: 3, respectDelta: 6, happinessDelta: 4 },
      { id: 'flag_ambulance', label: 'Call EMS and keep him calm in the shade', outcomeText: 'Safe stabilization until paramedics arrived (+4 Respect, +3 Happy).', tone: 'good', respectDelta: 4, happinessDelta: 3 },
    ]),
    makeScene('help_patient', 3, '🩺', 'Blood Pressure Drive', 'A weekend wellness tent sets up outside the hall testing neighbours for high blood pressure.', 'Assist the nurses?', [
      { id: 'log_vitals', label: 'Record readings neatly and explain diet tips', outcomeText: 'Dr. Mkhize noticed your precision (+4 Smarts, +4 Respect, +2 Health)!', tone: 'good', smartsDelta: 4, respectDelta: 4, healthDelta: 2 },
      { id: 'guide_patients', label: 'Translate instructions for gogos gently', outcomeText: 'Warm trust built across the block (+5 Respect, +4 Happy).', tone: 'good', respectDelta: 5, happinessDelta: 4 },
    ]),
    makeScene('help_patient', 4, '🤒', 'Neighbour Kid High Fever', 'A neighbour bangs on the door panicked — her toddler has a burning fever after clinic hours.', 'How do you help safely?', [
      { id: 'cool_sponge_clinic', label: 'Apply cool damp cloth & escort them to 24hr casualty', outcomeText: 'Fever dropped safely! Doctor praised quick thinking (+3 Smarts, +6 Respect, +5 Happy).', tone: 'milestone', smartsDelta: 3, respectDelta: 6, happinessDelta: 5 },
      { id: 'check_hydration', label: 'Mix oral rehydration salts and monitor closely', outcomeText: 'Steady, caring help (+2 Smarts, +4 Respect).', tone: 'good', smartsDelta: 2, respectDelta: 4 },
    ]),
    makeScene('help_patient', 5, '💊', 'Sorting Clinic Pharmacy Boxes', 'Boxes of bandages and vitamins sit unpacked in the clinic store room.', 'Pitch in?', [
      { id: 'organize_dates', label: 'Sort every pack by expiry date and label shelves', outcomeText: 'Pharmacist gave you multivitamins in thanks (+3 Health, +3 Smarts, +4 Respect).', tone: 'good', healthDelta: 3, smartsDelta: 3, respectDelta: 4 },
      { id: 'deliver_packs', label: 'Walk chronic meds safely to two housebound elders', outcomeText: 'Deep neighbourhood appreciation (+5 Respect, +5 Happy).', tone: 'good', respectDelta: 5, happinessDelta: 5 },
    ]),
  ],

  report_crime: [
    makeScene('report_crime', 1, '📞', 'Spotting Phone Snatchers on Third Street', 'You witness two guys on a scooter snatching handbags from students near the station.', 'You have clear plate details.', [
      { id: 'call_10111', label: 'Call 10111 cleanly with plate number & direction', outcomeText: 'SAPS intercepted them two blocks down! (+4 Respect, +2 Smarts)', tone: 'milestone', respectDelta: 4, smartsDelta: 2, forbiddenTag: 'snitch' },
      { id: 'warn_students', label: 'Warn students and hand footage discreetly to security', outcomeText: 'Campus security locked the block down (+3 Respect, +3 Happy).', tone: 'good', respectDelta: 3, happinessDelta: 3, forbiddenTag: 'snitch' },
    ]),
    makeScene('report_crime', 2, '🚨', 'Copper Cable Thieves at Midnight', 'Sparks fly near the substation as thieves try cutting neighbourhood power cables!', 'Lights could go out for a week.', [
      { id: 'tip_patrol', label: 'Tip off Sector Police immediately from inside the gate', outcomeText: 'Police van rolled up lights flashing — power saved! (+5 Respect, +3 Happy)', tone: 'milestone', respectDelta: 5, happinessDelta: 3, forbiddenTag: 'snitch' },
      { id: 'record_safe', label: 'Snap distant photo evidence for SAPS docket', outcomeText: 'Investigators thanked you for the lead (+3 Smarts, +3 Respect).', tone: 'good', smartsDelta: 3, respectDelta: 3, forbiddenTag: 'snitch' },
    ]),
    makeScene('report_crime', 3, '🏪', 'Suspicious Car Casing the Spaza', 'A tinted car with fake plates keeps circling Ma Gladys’s shop before closing time.', 'Alert authorities?', [
      { id: 'alert_saps', label: 'Give Captain Mabena’s station the make and plates', outcomeText: 'Patrol parked outside the spaza — heist prevented (+5 Respect, +4 Happy)!', tone: 'good', respectDelta: 5, happinessDelta: 4, forbiddenTag: 'snitch' },
      { id: 'warn_glady', label: 'Warn Ma Gladys to lock early and notify community group', outcomeText: 'Everyone locked up safe (+4 Respect, +3 Rel).', tone: 'good', respectDelta: 4, relDelta: 3, forbiddenTag: 'snitch' },
    ]),
    makeScene('report_crime', 4, '🚲', 'Stolen Bicycle Found in Bush', 'Walking home, you spot a stolen mountain bike hidden behind bushes near the bridge.', 'Leave it or report it?', [
      { id: 'report_station', label: 'Report location cleanly to SAPS desk', outcomeText: 'Returned to a local schoolboy! (+4 Respect, +5 Happy)', tone: 'good', respectDelta: 4, happinessDelta: 5, forbiddenTag: 'snitch' },
      { id: 'guard_wait', label: 'Wait safely from afar until patrol picks it up', outcomeText: 'Officers appreciated your civic duty (+4 Respect, +2 Smarts).', tone: 'good', respectDelta: 4, smartsDelta: 2, forbiddenTag: 'snitch' },
    ]),
    makeScene('report_crime', 5, '📝', 'Giving Witness Statement', 'An investigator asks for a clear timeline of an incident you saw near the mall.', 'Cooperate carefully?', [
      { id: 'accurate_statement', label: 'Give calm, factual witness statement', outcomeText: 'Docket strengthened without drama (+4 Respect, +3 Smarts).', tone: 'good', respectDelta: 4, smartsDelta: 3, forbiddenTag: 'snitch' },
      { id: 'anonymous_tip', label: 'Submit through anonymous crime-line', outcomeText: 'Protected yourself while helping justice (+2 Smarts, +2 Respect).', tone: 'normal', smartsDelta: 2, respectDelta: 2, forbiddenTag: 'snitch' },
    ]),
  ],

  help_police: [
    makeScene('help_police', 1, '🚓', 'School Crossing Traffic Chaos', 'Robots are dead from load shedding outside the primary school while taxis weave wildly!', 'SAPS officer waves for community help.', [
      { id: 'direct_safely', label: 'Put on a high-vis vest and help kids cross safely', outcomeText: 'Kids crossed grinning and Captain Mabena saluted (+5 Respect, +4 Happy)!', tone: 'milestone', respectDelta: 5, happinessDelta: 4, forbiddenTag: 'help_police' },
      { id: 'clear_bus_lane', label: 'Keep taxis behind the white line calmly', outcomeText: 'Smooth morning flow (+4 Respect, +2 Smarts).', tone: 'good', respectDelta: 4, smartsDelta: 2, forbiddenTag: 'help_police' },
    ]),
    makeScene('help_police', 2, '🔦', 'Community Night Watch Patrol', 'Neighbourhood watch teams up with SAPS to patrol dark alleys with torches.', 'Walk the beat?', [
      { id: 'walk_beat', label: 'Patrol the whole sector alertly with officers', outcomeText: 'Quiet, safe night for every family (+5 Respect, +3 Health, +3 Happy)!', tone: 'good', respectDelta: 5, healthDelta: 3, happinessDelta: 3, forbiddenTag: 'help_police' },
      { id: 'check_elders', label: 'Check that elderly residents’ gates are locked', outcomeText: 'Gogos thanked the watch warmly (+6 Respect, +4 Rel).', tone: 'milestone', respectDelta: 6, relDelta: 4, forbiddenTag: 'help_police' },
    ]),
    makeScene('help_police', 3, '📢', 'Missing Child at the Market', 'A frantic mother screams at the flea market — her 6-year-old wandered off!', 'SAPS asks volunteers to spread out.', [
      { id: 'check_toy_stall', label: 'Check the sweet & balloon stalls calmly and spot him', outcomeText: 'Found him safe! Mother wept hugging you (+8 Respect, +8 Happy)!', tone: 'milestone', respectDelta: 8, happinessDelta: 8, forbiddenTag: 'help_police' },
      { id: 'guard_exit', label: 'Watch the main taxi exit gate carefully', outcomeText: 'Teamwork brought the boy back within minutes (+5 Respect, +4 Happy).', tone: 'good', respectDelta: 5, happinessDelta: 4, forbiddenTag: 'help_police' },
    ]),
    makeScene('help_police', 4, '🚧', 'Roadblock Water & Support', 'Officers are running a hot afternoon safety roadblock checking worn tyres and licences.', 'Help out?', [
      { id: 'log_cones', label: 'Help set warning cones and hand out safety pamphlets', outcomeText: 'Officers praised your discipline (+4 Respect, +3 Smarts).', tone: 'good', respectDelta: 4, smartsDelta: 3, forbiddenTag: 'help_police' },
      { id: 'fetch_water', label: 'Bring chilled water bottles for the heat', outcomeText: 'Sgt. Zanele smiled wide (+5 Respect, +3 Happy).', tone: 'good', respectDelta: 5, happinessDelta: 3, forbiddenTag: 'help_police' },
    ]),
    makeScene('help_police', 5, '🛡️', 'Community Crime Prevention Meeting', 'Residents debate how to stop break-ins at the civic hall.', 'Speak up?', [
      { id: 'street_lights_plan', label: 'Propose WhatsApp street-watch & solar floodlights', outcomeText: 'Captain Mabena adopted your proposal (+5 Smarts, +5 Respect)!', tone: 'milestone', smartsDelta: 5, respectDelta: 5, forbiddenTag: 'help_police' },
      { id: 'volunteer_roster', label: 'Sign up for Saturday patrol roster', outcomeText: 'Reliable community leader (+4 Respect, +2 Happy).', tone: 'good', respectDelta: 4, happinessDelta: 2, forbiddenTag: 'help_police' },
    ]),
  ],

  ride_taxi: [
    makeScene('ride_taxi', 1, '🚐', 'Front Seat Fare Calculator', 'You hop in front next to Bra Sello. A pile of R10, R20, and R200 notes lands in your lap: "Pass change to the back!"', '14 commuters wait for exact change.', [
      { id: 'count_fast', label: 'Calculate every Rand cleanly without losing a cent', outcomeText: 'Driver whistled impressed: "You’ve got sharp hands!" (+3 Smarts, +4 Respect, +3 Happy)', tone: 'milestone', smartsDelta: 3, respectDelta: 4, happinessDelta: 3 },
      { id: 'shout_stops', label: 'Help shout "Short left!" and open the sliding door smoothly', outcomeText: 'Fast smooth commute (+3 Happiness, +2 Respect).', tone: 'good', happinessDelta: 3, respectDelta: 2 },
    ]),
    makeScene('ride_taxi', 2, '🎶', 'Amapiano Bass Rattling the Roof', 'The Quantum’s subwoofers shake the windows from Mbombela past the mountains as commuters nod along.', 'How is the ride?', [
      { id: 'chat_driver', label: 'Chat routes and diesel prices with the driver', outcomeText: 'Learned rank secrets and made a friend (+3 Smarts, +3 Rel, +3 Happy).', tone: 'good', smartsDelta: 3, relDelta: 3, happinessDelta: 3 },
      { id: 'enjoy_view', label: 'Enjoy the breeze and music straight to town', outcomeText: 'Refreshing ride (+4 Happiness).', tone: 'good', happinessDelta: 4 },
    ]),
    makeScene('ride_taxi', 3,
      '👮', 'Traffic Officer Pulls Taxi Over', 'A metro officer flags the Quantum over for overloading checking permits.', 'Passengers groan.', [
      { id: 'stay_chill', label: 'Wait calmly while the driver shows his clean disc', outcomeText: 'Cleared in 2 minutes! Driver appreciated calm riders (+2 Respect, +2 Happy).', tone: 'good', respectDelta: 2, happinessDelta: 2 },
      { id: 'hop_out_walk', label: 'Hop out two blocks early and jog the rest', outcomeText: 'Beat traffic and got extra steps (+3 Health, +1 Happy).', tone: 'normal', healthDelta: 3, happinessDelta: 1 },
    ]),
    makeScene('ride_taxi', 4, '👵', 'Gogo Needs the Front Seat', 'An elderly gogo with heavy bags struggles to climb to the back bench.', 'Offer your front seat?', [
      { id: 'give_front', label: 'Swap seats cheerfully and help lift her bags', outcomeText: 'Driver bumped the horn respecting you (+6 Respect, +5 Happy)!', tone: 'milestone', respectDelta: 6, happinessDelta: 5, bonusCounters: { strangersHelpedCount: 1 } },
      { id: 'hold_bags', label: 'Hold her heavy basket on your lap up front', outcomeText: 'Grateful smile all the way (+4 Respect, +4 Happy).', tone: 'good', respectDelta: 4, happinessDelta: 4 },
    ]),
    makeScene('ride_taxi', 5, '🌧️', 'Muddy Backroad Shortcut', 'To dodge N4 jam, the driver takes a bumpy dirt detour with puddles everywhere.', 'Hold tight!', [
      { id: 'guide_pothole', label: 'Spot deep puddles ahead for him cleanly', outcomeText: 'Made it on time! Driver didn’t even charge next short hop (+R25 refund, +3 Smarts)!', tone: 'good', moneyDelta: 25, smartsDelta: 3, happinessDelta: 3 },
      { id: 'laugh_bumps', label: 'Laugh with commuters over the bounce', outcomeText: 'True Mzansi road camaraderie (+4 Happiness).', tone: 'good', happinessDelta: 4 },
    ]),
  ],

  visit_sangoma: [
    makeScene('visit_sangoma', 1, '🦴', 'Throwing the Bones Inside the Ndumba', 'Smoke of impepho curls toward the thatch roof as Gogo Sangoma shakes her pouch and casts the bones on the reed mat.', 'Gogo gazes sharply at the pattern before you.', [
      { id: 'listen_humble', label: 'Clap softly ("Thokoza!") and listen deeply to every word', outcomeText: 'Gogo revealed clear guidance about your destiny (+5 Happiness, +3 Smarts, +4 Health)!', tone: 'milestone', happinessDelta: 5, smartsDelta: 3, healthDelta: 4 },
      { id: 'ask_herbs', label: 'Ask which healing herbs strengthen family luck', outcomeText: 'Learned sacred cleansing teas (+4 Health, +3 Smarts).', tone: 'good', healthDelta: 4, smartsDelta: 3 },
    ]),
    makeScene('visit_sangoma', 2, '🥁', 'Evening Ancestral Drums', 'Young thwasas beat steady cowhide drums while singing echoes through the yard.', 'Do you join the circle respectfully?', [
      { id: 'clap_circle', label: 'Clap rhythmically and feel the ancestral rhythm', outcomeText: 'Deep peace and strength flooded your chest (+6 Happiness, +4 Health, +3 Respect)!', tone: 'good', happinessDelta: 6, healthDelta: 4, respectDelta: 3 },
      { id: 'help_water', label: 'Fetch fresh spring water for the initiates', outcomeText: 'Gogo Makhosi smiled approvingly (+5 Respect, +3 Happy).', tone: 'good', respectDelta: 5, happinessDelta: 3 },
    ]),
    makeScene('visit_sangoma', 3, '🍵', 'Bitter Cleansing Brew', 'Gogo pours a dark steaming clay cup of traditional tonic from wild roots.', 'Drink the bitter cup?', [
      { id: 'drink_all', label: 'Drink it down cleanly in faith', outcomeText: 'Tough taste, incredible vitality afterwards (+6 Health, +3 Happy)!', tone: 'good', healthDelta: 6, happinessDelta: 3 },
      { id: 'sip_slow', label: 'Sip slowly and breathe through the bitterness', outcomeText: 'Stomach settled calmly (+3 Health, +2 Smarts).', tone: 'normal', healthDelta: 3, smartsDelta: 2 },
    ]),
    makeScene('visit_sangoma', 4, '💭', 'Interpreting Your Night Dream', 'You tell Gogo about a strange dream of crossing a swollen river barefoot.', 'She leans forward.', [
      { id: 'accept_meaning', label: 'Receive her interpretation with open humility', outcomeText: 'Confusion lifted like morning mist (+5 Happiness, +3 Smarts, +3 Respect)!', tone: 'good', happinessDelta: 5, smartsDelta: 3, respectDelta: 3 },
      { id: 'dismiss_dream', label: 'Laugh it off as just too much pap last night', outcomeText: 'Gogo frowned warningly — never mock a calling dream (-3 Respect, -2 Happy).', tone: 'bad', respectDelta: -3, happinessDelta: -2, forbiddenTag: 'refuse_dream' },
    ]),
    makeScene('visit_sangoma', 5, '🕯️', 'Bad Luck Temptation', 'A shady stranger outside whispers offering cash if you ask Gogo for harmful muthi against his rival.', 'Refuse or ask?', [
      { id: 'chase_shady', label: 'Refuse firmly — healing is ONLY for life & peace', outcomeText: 'Gogo heard everything and honoured your pure spirit (+7 Respect, +5 Happy)!', tone: 'milestone', respectDelta: 7, happinessDelta: 5 },
      { id: 'ask_harm', label: 'Whisper asking about harmful muthi', outcomeText: 'Gogo’s eyes flashed with fury and threw you out (-10 Respect, -6 Happy)!', tone: 'bad', respectDelta: -10, happinessDelta: -6, forbiddenTag: 'harm_muthi' },
    ]),
  ],

  help_homework: [
    makeScene('help_homework', 1, '✏️', 'Long Division Under the Streetlamp', 'Three Grade 5 kids sit on milk crates struggling with long division & fractions before tomorrow’s test.', 'How do you teach them?', [
      { id: 'use_apples', label: 'Break fractions down with real spaza vetkoek slices', outcomeText: 'Their eyes lit up: "OHH! Easy!" (+4 Smarts, +5 Respect, +5 Happy)', tone: 'milestone', smartsDelta: 4, respectDelta: 5, happinessDelta: 5 },
      { id: 'step_check', label: 'Walk through five neat practice sums step by step', outcomeText: 'Every kid finished cleanly (+3 Smarts, +4 Respect).', tone: 'good', smartsDelta: 3, respectDelta: 4 },
    ]),
    makeScene('help_homework', 2, '📖', 'Reading Aloud Practice', 'A shy 8-year-old stumbles over English paragraphs afraid classmates will laugh.', 'Encourage them?', [
      { id: 'patient_read', label: 'Read one line together and cheer every word', outcomeText: 'They beamed finishing a whole page aloud (+5 Happiness, +5 Respect, +2 Smarts)!', tone: 'good', happinessDelta: 5, respectDelta: 5, smartsDelta: 2 },
      { id: 'word_game', label: 'Turn hard words into a fun spelling game', outcomeText: 'Laughter echoed down the street (+4 Happy, +3 Smarts).', tone: 'good', happinessDelta: 4, smartsDelta: 3 },
    ]),
    makeScene('help_homework', 3, '🔬', 'Volcano Science Project Night', 'Two cousins forgot their cardboard volcano poster is due at 07:30 AM tomorrow!', 'Help build it?', [
      { id: 'build_bake', label: 'Mix baking soda + vinegar demo and neat labels', outcomeText: 'Best science model in Grade 6! (+4 Smarts, +5 Respect, +4 Happy)', tone: 'milestone', smartsDelta: 4, respectDelta: 5, happinessDelta: 4 },
      { id: 'neat_poster', label: 'Help sketch clean diagrams and definitions', outcomeText: 'Saved their mark cleanly (+3 Smarts, +3 Respect).', tone: 'good', smartsDelta: 3, respectDelta: 3 },
    ]),
    makeScene('help_homework', 4, '😤', 'Restless Teen Wants to Quit', 'A Grade 9 learner tosses his pencil across the table: "Maths is useless anyway!"', 'Respond carefully.', [
      { id: 'connect_real', label: 'Show how profits, music beats & salaries use maths', outcomeText: 'He picked his pencil back up smiling (+4 Smarts, +5 Respect, +4 Happy)!', tone: 'good', smartsDelta: 4, respectDelta: 5, happinessDelta: 4 },
      { id: 'calm_break', label: 'Take a 5-minute breather then finish two sums', outcomeText: 'Calm patience won the evening (+3 Respect, +2 Smarts).', tone: 'good', respectDelta: 3, smartsDelta: 2 },
    ]),
    makeScene('help_homework', 5, '🍎', 'Grateful Mama Brings Scones', 'After tutoring kids on the stoep, a mother walks over carrying a warm plate of homemade scones and R50 thanks.', 'Accept?', [
      { id: 'accept_tea', label: 'Share the warm scones with the kids and smile', outcomeText: 'Warmth all round (+6 Happiness, +5 Respect, +3 Rel)!', tone: 'good', happinessDelta: 6, respectDelta: 5, relDelta: 3 },
      { id: 'save_reward', label: 'Thank her warmly and put the R50 toward study stationery', outcomeText: 'Bought fresh pens for the whole group (+R50, +4 Smarts, +4 Happy).', tone: 'good', moneyDelta: 50, smartsDelta: 4, happinessDelta: 4 },
    ]),
  ],

  train_hard: [
    makeScene('train_hard', 1, '🏃', '5 AM Hill Sprints', 'Fog hangs over the koppie road as you lace up trainers before anyone wakes up.', 'How hard do you push the hills?', [
      { id: 'all_out_sprints', label: 'Run 10 explosive hill sprints with crisp form', outcomeText: 'Lungs burned like fire — serious fitness spike (+7 Health, +3 Happy)!', tone: 'milestone', healthDelta: 7, happinessDelta: 3 },
      { id: 'steady_5k', label: 'Keep steady 5km endurance pace', outcomeText: 'Clean cardiovascular base (+5 Health, +2 Happiness).', tone: 'good', healthDelta: 5, happinessDelta: 2 },
    ]),
    makeScene('train_hard', 2, '💪', 'Park Pull-Up Bars & Push-Ups', 'At the outdoor township gym park, older athletes are smashing sets of 30 push-ups.', 'Join the set?', [
      { id: 'max_reps', label: 'Match them rep for rep cleanly', outcomeText: 'Respect earned on the bars! Arms pumped (+6 Health, +4 Respect, +3 Happy).', tone: 'good', healthDelta: 6, respectDelta: 4, happinessDelta: 3 },
      { id: 'core_focus', label: 'Focus on core planks and agility cones', outcomeText: 'Explosive balance improved (+5 Health, +2 Smarts).', tone: 'good', healthDelta: 5, smartsDelta: 2 },
    ]),
    makeScene('train_hard', 3, '⚡', 'Cone Agility & Footwork Drills', 'You set old cool-drink bottles in zig-zags on the dirt pitch for fast-feet ladders.', 'Push speed?', [
      { id: 'fast_feet', label: 'Blitz quick touches without knocking a single bottle', outcomeText: 'Razor-sharp footwork (+5 Health, +4 Happiness, +2 Respect)!', tone: 'good', healthDelta: 5, happinessDelta: 4, respectDelta: 2 },
      { id: 'endurance_shuttle', label: 'Add shuttle sprints until sunset', outcomeText: 'Iron stamina (+6 Health).', tone: 'good', healthDelta: 6 },
    ]),
    makeScene('train_hard', 4, '🦵', 'Tight Hamstring Warning', 'Halfway through warmups, your left hamstring twinges tightly.', 'Smart athlete decision?', [
      { id: 'stretch_ice', label: 'Stretch gently, hydrate & train upper body instead', outcomeText: 'Avoided a 2-month tear while staying active (+4 Health, +3 Smarts)!', tone: 'good', healthDelta: 4, smartsDelta: 3 },
      { id: 'ignore_sprint', label: 'Sprint hard through the pain anyway', outcomeText: 'Ouch! Pulled muscle forced you to limp home (-5 Health, -3 Happy).', tone: 'bad', healthDelta: -5, happinessDelta: -3 },
    ]),
    makeScene('train_hard', 5, '🌅', 'Boxing Bag & Rope Skipping', 'You wrap your hands and hit the heavy bag hanging under a marula tree.', 'Round 6 awaits.', [
      { id: 'skip_combo', label: '15 minutes double-under skipping + clean combos', outcomeText: 'Peak conditioning unlocked (+6 Health, +4 Happiness, +2 Street Cred)!', tone: 'milestone', healthDelta: 6, happinessDelta: 4, streetCredDelta: 2 },
      { id: 'shadow_footwork', label: 'Shadowbox focused footwork and breathing', outcomeText: 'Calm endurance (+4 Health, +2 Happiness).', tone: 'good', healthDelta: 4, happinessDelta: 2 },
    ]),
  ],

  record_song: [
    makeScene('record_song', 1, '🎛️', 'Heavy Log-Drum Bassline', 'Sitting at a secondhand laptop in your bedroom, you load log-drum presets at 112 BPM.', 'Shape the groove!', [
      { id: 'deep_groove', label: 'Layer warm Rhodes chords over crisp shakers & log-drums', outcomeText: 'CERTIFIED HEAT! Cousins started dancing through the wall (+6 Happiness, +3 Smarts, +3 Respect)!', tone: 'milestone', happinessDelta: 6, smartsDelta: 3, respectDelta: 3 },
      { id: 'hard_kasi', label: 'Go raw high-energy Sgija bass drop', outcomeText: 'Club speakers are going to shake! (+5 Happiness, +2 Street Cred)', tone: 'good', happinessDelta: 5, streetCredDelta: 2 },
    ]),
    makeScene('record_song', 2, '🎙️', 'Sock-Over-Mic Vocal Hook', 'Using a makeshift pop filter, you step up to lay the catchy chorus chant.', 'Pick the vocal vibe.', [
      { id: 'catchy_chant', label: 'Drop a hypnotic township hook in Vernac', outcomeText: 'Instant earworm! Shared a snippet that blew up group chats (+5 Happy, +4 Respect).', tone: 'good', happinessDelta: 5, respectDelta: 4 },
      { id: 'invite_vocalist', label: 'Invite a talented neighbour singer onto the verse', outcomeText: 'Magic studio chemistry! (+6 Happiness, +5 Rel)', tone: 'milestone', happinessDelta: 6, relDelta: 5 },
    ]),
    makeScene('record_song', 3, '⚡', 'Laptop Freezes Before Saving!', 'Right as the beat peaks, the battery blinks red and FL Studio stutters!', 'Act fast!', [
      { id: 'save_ctrl_s', label: 'Smash Save & export WAV stems before blackout', outcomeText: 'Saved by one second! Clean master locked (+3 Smarts, +4 Happy).', tone: 'good', smartsDelta: 3, happinessDelta: 4 },
      { id: 'rebuild_better', label: 'Power dies — hum the melody into phone voice notes', outcomeText: 'Saved the core idea for tomorrow (+2 Smarts, -1 Happy).', tone: 'normal', smartsDelta: 2, happinessDelta: -1 },
    ]),
    makeScene('record_song', 4, '🔥', 'Local DJ Asks for Exclusives', 'A WhatsApp message pops up: "Yo, heard your 30-sec clip — send the clean MP3, I’ll pay R180 for weekend rotation!"', 'Send or hold?', [
      { id: 'sell_promo', label: 'Send watermarked promo mix for R180', outcomeText: 'Track spun at three parties AND paid R180 (+R180, +5 Happy, +4 Respect)!', tone: 'milestone', moneyDelta: 180, happinessDelta: 5, respectDelta: 4 },
      { id: 'send_free_tag', label: 'Send it free with your producer tag loud at the front', outcomeText: 'Everyone knows your name now (+5 Respect, +4 Happy).', tone: 'good', respectDelta: 5, happinessDelta: 4 },
    ]),
    makeScene('record_song', 5, '🎧', 'Sampling Temptation', 'You find an unreleased beat online from another bedroom producer with zero watermark.', 'Steal it or craft original?', [
      { id: 'build_original', label: 'Replay inspired drums cleanly from scratch', outcomeText: '100% original masters owned by you (+4 Smarts, +4 Happiness, +3 Respect)!', tone: 'good', smartsDelta: 4, happinessDelta: 4, respectDelta: 3 },
      { id: 'steal_loop', label: 'Rip his loop straight into your track', outcomeText: 'Fast upload, but producer community called it out (-6 Respect, -3 Happy)!', tone: 'bad', respectDelta: -6, happinessDelta: -3, forbiddenTag: 'steal_song' },
    ]),
  ],

  play_gig: [
    makeScene('play_gig', 1, '🎤', 'Packed Block Party Crowd', 'Two hundred people pack the street tar under colourful lights waiting for your set!', 'How do you open the show?', [
      { id: 'drop_banger', label: 'Open with your loudest original log-drum banger', outcomeText: 'Crowd went ballistic screaming "REWIND!" Promoter tipped extra (+R340 total, +6 Happy, +5 Respect)!', tone: 'milestone', moneyDelta: 340, happinessDelta: 6, respectDelta: 5 },
      { id: 'warm_crowd', label: 'Build groove slowly with classic Kwaito & Piano', outcomeText: 'Smooth groove all night (+R250 pay, +5 Happiness, +3 Respect).', tone: 'good', moneyDelta: 250, happinessDelta: 5, respectDelta: 3 },
    ]),
    makeScene('play_gig', 2, '🔌', 'Sound Cable Cuts Mid-Drop!', 'Someone trips over the speaker jack right at the biggest drop — dead silence!', 'Crowd stares at the booth.', [
      { id: 'mic_chant', label: 'Hype the crowd a-capella while plugging the jack back in', outcomeText: 'Turned a disaster into an iconic viral moment! (+R280, +6 Respect, +5 Happy)', tone: 'milestone', moneyDelta: 280, respectDelta: 6, happinessDelta: 5 },
      { id: 'panic_fumble', label: 'Fumble cables quietly for 2 minutes', outcomeText: 'Awkward pause before sound returned, still got paid (+R190, -2 Happy).', tone: 'normal', moneyDelta: 190, happinessDelta: -2 },
    ]),
    makeScene('play_gig', 3, '🤝', 'Stingy Promoter Wants to Underpay', 'After rocking the tavern until 1 AM, the promoter tries sliding only R120 instead of the agreed R250!', 'Stand your ground?', [
      { id: 'firm_value', label: 'Show your packed crowd videos & ask respectfully for full R250', outcomeText: 'He sighed and paid every Rand plus booked next Friday (+R260, +5 Respect, +3 Smarts)!', tone: 'good', moneyDelta: 260, respectDelta: 5, smartsDelta: 3 },
      { id: 'walk_quiet', label: 'Take R150 and vow never to book him again', outcomeText: 'Lesson learned on written deposits (+R150, +2 Smarts, -2 Happy).', tone: 'normal', moneyDelta: 150, smartsDelta: 2, happinessDelta: -2 },
    ]),
    makeScene('play_gig', 4, '🍾', 'VIP Table Invites You Over', 'Local hustlers and influencers at the VIP corner wave you over offering free bottles after your set.', 'Join them?', [
      { id: 'network_sober', label: 'Shake hands, grab a soda, and swap contacts', outcomeText: 'Booked a corporate birthday gig next month! (+R250, +4 Respect, +4 Happy)', tone: 'good', moneyDelta: 250, respectDelta: 4, happinessDelta: 4 },
      { id: 'party_bottles', label: 'Pop bottles till sunrise', outcomeText: 'Wild memories, rough morning (+R250, +7 Happy, -4 Health).', tone: 'normal', moneyDelta: 250, happinessDelta: 7, healthDelta: -4, forbiddenTag: 'drink_alcohol' },
    ]),
    makeScene('play_gig', 5, '🌧️', 'Rain Threatens Outdoor Stage', 'Dark drizzle hits just as your slot starts.', 'Cancel or push on?', [
      { id: 'play_under_gazebo', label: 'Tarp the decks and rock a legendary rain set', outcomeText: 'Fans danced soaked in the rain — unforgettable! (+R310, +7 Happy, +6 Respect)', tone: 'milestone', moneyDelta: 310, happinessDelta: 7, respectDelta: 6, healthDelta: -1 },
      { id: 'skip_show', label: 'Pack up and skip the show before touching the decks', outcomeText: 'Promoter was furious you walked out (-R0, -6 Respect, -3 Happy).', tone: 'bad', respectDelta: -6, happinessDelta: -3, forbiddenTag: 'miss_show' },
    ]),
  ],

  pick_fight: [
    makeScene('pick_fight', 1, '🥊', 'Heated Corner Confrontation', 'Someone steps on your brand-new sneakers outside the tuckshop and refuses to apologize.', 'Fists clench fast.', [
      { id: 'throw_hands', label: 'Swing a sharp right hook immediately', outcomeText: 'Wild punches flew until neighbours broke it up! Scraped knuckles (-6 Health, +4 Street Cred, -3 Respect).', tone: 'bad', healthDelta: -6, streetCredDelta: 4, respectDelta: -3, arrestChancePct: 16, crimeLabel: 'Street assault', forbiddenTag: 'fight' },
      { id: 'body_slam', label: 'Tackle him hard to the ground', outcomeText: 'Ended it quick, ripped jeans (-4 Health, +5 Street Cred).', tone: 'bad', healthDelta: -4, streetCredDelta: 5, arrestChancePct: 20, crimeLabel: 'Street brawl', forbiddenTag: 'fight' },
      { id: 'walk_cold', label: 'Stare him down and walk away intact', outcomeText: 'No broken nose, peace intact (+2 Smarts, +2 Respect).', tone: 'good', smartsDelta: 2, respectDelta: 2 },
    ]),
    makeScene('pick_fight', 2, '💢', 'Trash Talk at the Pool Table', 'A rival crew claims your corner table and laughs in your face.', 'Crowd forms a ring!', [
      { id: 'square_up', label: 'Take off your jacket and trade punches', outcomeText: 'Swollen lip and loud shouting — broke peaceful vows (-7 Health, +4 Street Cred).', tone: 'bad', healthDelta: -7, streetCredDelta: 4, happinessDelta: -3, arrestChancePct: 15, crimeLabel: 'Tavern assault', forbiddenTag: 'fight' },
      { id: 'win_pool', label: 'Challenge him to R50 pool instead of fists', outcomeText: 'Cleared the table cleanly in 3 shots (+R50, +4 Respect, +4 Happy)!', tone: 'milestone', moneyDelta: 50, respectDelta: 4, happinessDelta: 4 },
    ]),
    makeScene('pick_fight', 3, '😡', 'Defending Your Cousin’s Honour', 'Two loud bullies push your younger cousin down near the soccer pitch.', 'Step in?', [
      { id: 'brawl_bullies', label: 'Charge in throwing fists at both bullies', outcomeText: 'They ran off bruised, though you took a heavy kick (-8 Health, +5 Rel, +4 Street Cred).', tone: 'bad', healthDelta: -8, relDelta: 5, streetCredDelta: 4, forbiddenTag: 'fight' },
      { id: 'scare_loud', label: 'Stand tall between them and roar them off calmly', outcomeText: 'Bullies backed down without a single punch thrown (+5 Rel, +5 Respect)!', tone: 'good', relDelta: 5, respectDelta: 5 },
    ]),
    makeScene('pick_fight', 4, '🚑', 'Bigger Opponent Than Expected', 'The guy you challenged turns out to be an amateur boxer twice your shoulder width!', 'Too late to blink?', [
      { id: 'duck_counter', label: 'Bob, weave and survive two chaotic minutes', outcomeText: 'Tough chin! Got tagged twice before folks pulled you apart (-9 Health, +3 Street Cred).', tone: 'bad', healthDelta: -9, streetCredDelta: 3, forbiddenTag: 'fight' },
      { id: 'shake_hands', label: 'Laugh: "My bad bro, let’s leave it"', outcomeText: 'Swallowed pride, kept your teeth (+2 Smarts).', tone: 'normal', smartsDelta: 2 },
    ]),
    makeScene('pick_fight', 5, '🚓', 'Siren Echoes Two Streets Over', 'Right as punches land outside the tavern, blue lights turn onto your avenue!', 'Freeze or split?', [
      { id: 'one_last_hit', label: 'Land one more shot before running', outcomeText: 'Risky ego move! (-5 Health, +3 Street Cred)', tone: 'bad', healthDelta: -5, streetCredDelta: 3, arrestChancePct: 30, crimeLabel: 'Public fighting', forbiddenTag: 'fight' },
      { id: 'scatter_fast', label: 'Break off immediately and vanish into the crowd', outcomeText: 'Escaped handcuffs with a bruised brow (-3 Health, -2 Happy).', tone: 'normal', healthDelta: -3, happinessDelta: -2, forbiddenTag: 'fight' },
    ]),
  ],
};

export interface StreetHustlerRankInfo {
  tier: 0 | 1 | 2 | 3;
  title: string;
  subtitle: string;
  unlockedItems: string[];
  passiveIncomePer5M: number;
  policeRiskNote: string;
}

export function getStreetHustlerRankInfo(crimesCommittedCount: number): StreetHustlerRankInfo {
  if (crimesCommittedCount >= 50) {
    return {
      tier: 3,
      title: 'Hustler Boss (Rank 3)',
      subtitle: 'Boys sell phones, sneakers & perfumes for you across corners — passive hustle income every +5M!',
      unlockedItems: ['Stolen Phones', 'Street Sneakers', 'Designer Perfumes', 'Crew Cut'],
      passiveIncomePer5M: 1850,
      policeRiskNote: 'High SAPS & Rival Risk',
    };
  }
  if (crimesCommittedCount >= 30) {
    return {
      tier: 2,
      title: 'Street Seller (Rank 2)',
      subtitle: 'Unlocked bulk flip routes: stolen phones, sneakers & perfumes!',
      unlockedItems: ['Stolen Phones', 'Street Sneakers', 'Designer Perfumes'],
      passiveIncomePer5M: 650,
      policeRiskNote: 'Medium-High SAPS Risk',
    };
  }
  if (crimesCommittedCount >= 15) {
    return {
      tier: 1,
      title: 'Phone Snatcher (Rank 1)',
      subtitle: 'Known solo Street Hustler at taxi ranks & corners.',
      unlockedItems: ['Stolen Phones'],
      passiveIncomePer5M: 250,
      policeRiskNote: 'Moderate SAPS Risk',
    };
  }
  return {
    tier: 0,
    title: 'Amateur Hustler',
    subtitle: 'Keep hustling solo (15x Rank 1 · 30x Rank 2 · 50x Hustler Boss · 5x Unlocks Own Hustle Company).',
    unlockedItems: [],
    passiveIncomePer5M: 0,
    policeRiskNote: 'Low SAPS Heat',
  };
}

export function pickRandomStreetScene(actionId: WorldStreetActionId): StreetActionScene {
  const pool = STREET_ACTION_SCENES[actionId];
  return pool[Math.floor(Math.random() * pool.length)];
}
