import { ActivityChoiceDef, ActivityStorylineDef } from './activityTypes';

const ps = (
  idx: number,
  title: string,
  emoji: string,
  description: string,
  choices: ActivityChoiceDef[]
): ActivityStorylineDef => ({
  id: `act_ps_${String(idx).padStart(2, '0')}`,
  category: 'party_shisanyama',
  title,
  emoji,
  description,
  minAge: 13,
  choices,
});

export const PARTY_SHISANYAMA_STORIES: ActivityStorylineDef[] = [
  ps(1, 'Double Shot Drink Offer!', '🥃', 'Someone hands you a tall ice-cold glass at the shisanyama VIP table: "Bottoms up, don’t be shy!" 🥃', [
    {
      id: 'drink_heavy',
      label: 'Down it & order two more 🥃',
      deathRisk: 5,
      apply: ({ age, alcoholAddiction }) => ({
        logText:
          alcoholAddiction === 0
            ? 'Warm buzz hit fast — felt super confident dancing, though your head spun hard! 🥃'
            : 'Wasted night!! Sick stomach, slurred speech, and alcohol craving grew! 🤢',
        tone: 'bad',
        stats: { health: -12, smarts: -6, happiness: 6 },
        alcoholDelta: 20,
        schoolBonusDelta: -8,
        deathRisk: age >= 15 && alcoholAddiction >= 60 ? 5 : 0,
        deathCause: 'Fatal alcohol poisoning at a shisanyama party',
        deathLogText: '💀 ALCOHOL POISONING! Your liver and heart gave out after binge drinking.',
      }),
    },
    {
      id: 'drink_virgin_mojito',
      label: 'Swap for icy lemonade & lime 🍋',
      apply: () => ({
        logText: 'Danced cleanly till 2 AM with zero hangover next morning! 🍋',
        tone: 'good',
        stats: { smarts: 8, happiness: 12, health: 4 },
      }),
    },
  ]),

  ps(2, 'Shisanyama Fight Explodes!', '🍾', 'Two guys bump shoulders over a chair — bottles shatter and fists start flying near the braai pit! 🍾', [
    {
      id: 'jump_in_fight',
      label: 'Swing bottles & jump in! 🍾',
      deathRisk: 15,
      jailRisk: 20,
      apply: ({ age }) => ({
        logText: 'CHAOS!! Took a heavy blow to your eye and barely escaped security (-28 Health)! 🩸',
        tone: 'bad',
        stats: { health: -28, happiness: -15, looks: -5 },
        violenceDelta: 18,
        deathRisk: age >= 15 ? 15 : 0,
        jailRisk: age >= 15 ? 20 : 0,
        deathCause: 'Fatally stabbed with a broken bottle in a shisanyama brawl',
        deathLogText: '💀 FATAL! A jagged bottle hit your neck in the shisanyama chaos.',
        jailLogText: '🚓 SAPS arrested you outside the shisanyama for public assault!',
      }),
    },
    {
      id: 'pull_crew_back',
      label: 'Grab your mates & step safely out 🛡️',
      apply: () => ({
        logText: 'Zero scratches! Kept your whole crew safe eating ribs outside 🛡️',
        tone: 'good',
        stats: { smarts: 10, happiness: 8 },
      }),
    },
  ]),

  ps(3, 'Spot Your Crush Under Purple Lights!', '💘', 'Your crush looks incredible smiling across the shisanyama dancefloor! 💘', [
    {
      id: 'invite_dance',
      label: 'Ask them to dance to Amapiano 💃',
      apply: () => ({
        logText: 'Magic chemistry!! Danced two songs straight and shared grilled ribs together ❤️',
        tone: 'milestone',
        stats: { happiness: 20, looks: 8 },
        relationshipDelta: 22,
      }),
    },
    {
      id: 'buy_drink_treat',
      label: 'Send over a cold drink & meat platter (-R120) 🍖',
      apply: ({ money }) =>
        money >= 120
          ? {
              logText: 'Baller move!! They walked right over blushing and stayed all night 💘',
              tone: 'milestone',
              stats: { happiness: 18, looks: 6 },
              moneyDelta: -120,
              relationshipDelta: 20,
            }
          : {
              logText: 'Wallet shy, walked over with pure charm and still got a huge smile 😊',
              tone: 'good',
              stats: { happiness: 12 },
            },
    },
  ]),

  ps(4, 'SAPS Curfew Raid!', '🚓', 'Blue flashing lights flood the street — police raid shuts down the illegal tavern speakers! 🚓', [
    {
      id: 'stay_sober_calm',
      label: 'Walk out calmly holding ID 🪪',
      jailRisk: 10,
      apply: ({ age, alcoholAddiction }) =>
        alcoholAddiction >= 50 && age < 18
          ? {
              logText: 'Underage drinking bust!! Police called home and slapped a huge fine! 🚓',
              tone: 'bad',
              stats: { happiness: -16, smarts: -6 },
              jailRisk: age >= 15 ? 10 : 0,
              jailLogText: '🚓 Arrested during the tavern raid for disorderly behaviour!',
            }
          : {
              logText: 'Sober and respectful — walked cleanly past the raid straight home 👍',
              tone: 'normal',
              stats: { smarts: 6 },
            },
    },
    {
      id: 'climb_back_fence',
      label: 'Vault the corrugated roof fence 🏃',
      apply: () => ({
        logText: 'Ripped your jeans climbing out — minor bruises, dodged the raid! 😅',
        tone: 'bad',
        stats: { health: -8, looks: -4 },
      }),
    },
  ]),

  ps(5, 'Blackout Drunk Danger!', '🤢', 'You lost count of ciders and shots — the DJ booth starts spinning upside down! 🤢', [
    {
      id: 'drink_water_friend',
      label: 'Ask bestie for water & go home early 💧',
      apply: () => ({
        logText: 'Loyal friend got you safely into bed with two glasses of water ❤️',
        tone: 'normal',
        stats: { health: -8, happiness: -4 },
        alcoholDelta: 10,
        relationshipDelta: 15,
      }),
    },
    {
      id: 'keep_drinking_wild',
      label: 'Order ANOTHER double brandy! 🥃',
      deathRisk: 15,
      apply: ({ age }) => ({
        logText: 'Blacked out behind the crates!! Woke up bruised, robbed of R300, massive hangover! (-25 Health) 🤮',
        tone: 'bad',
        stats: { health: -25, smarts: -10, happiness: -18 },
        moneyDelta: -300,
        alcoholDelta: 25,
        schoolBonusDelta: -14,
        deathRisk: age >= 15 ? 15 : 0,
        deathCause: 'Fatal alcohol overdose & choking while passed out',
        deathLogText: '💀 OVERDOSE! Friends couldn’t wake you after heavy binge drinking.',
      }),
    },
  ]),

  ps(6, 'Amapiano Dance Circle Showdown!', '🕺', 'DJ drops the log-drum beat and everyone clears a massive circle shouting "GO! GO! GO!" 🕺', [
    {
      id: 'unleash_moves',
      label: 'Jump in & tear up the floor! 🔥',
      apply: () => ({
        logText: 'VIRAL!! Everybody whipped out phones cheering as you owned the whole shisanyama! 🔥',
        tone: 'milestone',
        stats: { happiness: 22, looks: 10, health: 4 },
      }),
    },
    {
      id: 'hype_friends',
      label: 'Hype your friends from the ring 👏',
      apply: () => ({
        logText: 'Non-stop joy cheering the crew on all night 👏',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
  ]),

  ps(7, 'Knife Threat Over Spilled Drink!', '🔪', 'You accidentally bump someone’s expensive bottle — he pulls a pocket knife glaring red-eyed! 🔪', [
    {
      id: 'buy_replacement',
      label: 'Apologize fast & replace drink (-R80) 🙏',
      apply: ({ money }) => ({
        logText: 'De-escalated lethal danger instantly for R80 — smartest call of your life! 🙏',
        tone: 'good',
        stats: { smarts: 12, happiness: 4 },
        moneyDelta: money >= 80 ? -80 : 0,
      }),
    },
    {
      id: 'swing_first',
      label: 'Throw a punch at the knife guy! 👊',
      deathRisk: 25,
      jailRisk: 20,
      apply: ({ age }) => ({
        logText: 'HEAVY STAB WOUND!! Slashed deep in the ribs before bouncers pinned him down (-40 Health) 🩸',
        tone: 'bad',
        stats: { health: -40, happiness: -20 },
        violenceDelta: 22,
        deathRisk: age >= 15 ? 25 : 0,
        jailRisk: age >= 15 ? 20 : 0,
        deathCause: 'Fatally stabbed at a shisanyama over a spilled drink',
        deathLogText: '💀 FATAL STABBING! The knife struck fatally right on the dancefloor.',
        jailLogText: '🚓 Arrested outside the club in a bloody brawl!',
      }),
    },
  ]),

  ps(8, 'Sizzling Shisanyama Meat Platter', '🍖', 'Massive wooden board arrives loaded with chuck, lamb chops, boerewors, pap, and chakalaka! 🍖', [
    {
      id: 'feast_with_crew',
      label: 'Chip in R90 & feast like kings! 🍖',
      apply: ({ money }) => ({
        logText: 'Best smoky meat in Soweto/Pretoria — belly happy and vibes unmatched! 🍖',
        tone: 'good',
        stats: { happiness: 18, health: 4 },
        moneyDelta: money >= 90 ? -90 : 0,
      }),
    },
  ]),

  ps(9, 'Unknown Powder Offered in Bathroom', '💊', 'A flashy stranger in sunglasses whispers: "Want a crazy night? Free hubbly + white powder!" 💊', [
    {
      id: 'refuse_hard_drugs',
      label: 'Walk straight out — NEVER touch hard drugs! 🛡️',
      apply: () => ({
        logText: 'Saved your future, health, and brain cleanly! Proud walk back to the meat grill 🛡️',
        tone: 'milestone',
        stats: { smarts: 12, health: 4, happiness: 10 },
      }),
    },
    {
      id: 'try_powder',
      label: 'Snort a line & hit hubbly 💊',
      deathRisk: 25,
      jailRisk: 15,
      apply: ({ age }) => ({
        logText: 'Heart raced to 190 BPM!! Violent nosebleed, paranoia, and terrifying addiction surge! 🚑',
        tone: 'bad',
        stats: { health: -30, smarts: -15, happiness: -15 },
        drugDelta: 35,
        smokingDelta: 15,
        schoolBonusDelta: -18,
        deathRisk: age >= 15 ? 25 : 0,
        jailRisk: age >= 15 ? 15 : 0,
        deathCause: 'Fatal drug overdose in a shisanyama bathroom',
        deathLogText: '💀 OVERDOSE!! Your heart stopped from laced party drugs.',
        jailLogText: '🚓 Busted by undercover narcotics unit inside the venue!',
      }),
    },
  ]),

  ps(10, 'DJ Lets You Spin One Track!', '🎧', 'DJ steps out for meat and asks you to keep the beat smooth for 5 minutes! 🎧', [
    {
      id: 'drop_banger',
      label: 'Drop a smooth Pretoria Amapiano transition 🔥',
      apply: () => ({
        logText: 'ROOF CAME OFF!! Crowd threw hands up cheering — DJ tipped you R150! 🎧',
        tone: 'milestone',
        stats: { happiness: 20, looks: 8 },
        moneyDelta: 150,
      }),
    },
  ]),

  ps(11, 'Spiked Drink Warning!', '⚠️', 'You stepped away for two minutes and come back to find someone lingering awkwardly near your cup! ⚠️', [
    {
      id: 'dump_cup',
      label: 'Dump it straight out & buy fresh sealed bottle 🧠',
      apply: ({ money }) => ({
        logText: 'Smart safety instinct!! Never trust an unattended open drink 🛡️',
        tone: 'good',
        stats: { smarts: 12, happiness: 6 },
        moneyDelta: money >= 25 ? -25 : 0,
      }),
    },
    {
      id: 'drink_anyway',
      label: 'Finish it anyway 🤷',
      deathRisk: 15,
      apply: ({ age }) => ({
        logText: 'Blacked out in 15 minutes and woke up in clinic minus your shoes & phone! (-30 Health) 🏥',
        tone: 'bad',
        stats: { health: -30, happiness: -25 },
        moneyDelta: -400,
        deathRisk: age >= 15 ? 15 : 0,
        deathCause: 'Died from a spiked drink at a party',
        deathLogText: '💀 FATAL! The spiked drink shut down your breathing outside the party.',
      }),
    },
  ]),

  ps(12, 'Hookah / Hubbly Bubble Pipe', '💨', 'Sweet strawberry hubbly pipe rotates round your booth glowing orange coals! 💨', [
    {
      id: 'pass_pipe',
      label: 'Pass it on & stick to cold drink 🥤',
      apply: () => ({
        logText: 'Still part of the vibe without inhaling heavy carbon smoke 👍',
        tone: 'good',
        stats: { smarts: 6, health: 2, happiness: 8 },
      }),
    },
    {
      id: 'smoke_hubbly',
      label: 'Blow thick rings all night 💨',
      apply: () => ({
        logText: 'Splitting headache + deeper smoking craving hit hard next morning! 🚬',
        tone: 'bad',
        stats: { health: -10, smarts: -4 },
        smokingDelta: 15,
        schoolBonusDelta: -6,
      }),
    },
  ]),

  ps(13, 'Surprise Live Celebrity Set!', '🌟', 'A famous SA Amapiano artist walks unannounced into the shisanyama for a surprise 20-minute set! 🌟', [
    {
      id: 'front_row_vibe',
      label: 'Sing every lyric front row! 🎤',
      apply: () => ({
        logText: 'Got a fist-bump and selfie right next to the stage — unforgettable night! 🌟',
        tone: 'milestone',
        stats: { happiness: 22, looks: 6 },
      }),
    },
  ]),

  ps(14, 'Ex Shows Up With Someone New', '💔', 'Your ex walks past the braai stalls laughing loudly holding hands with someone flashy! 💔', [
    {
      id: 'stay_unbothered',
      label: 'Smile, sip drink & enjoy friends 😎',
      apply: () => ({
        logText: 'Zero drama, glowing confidence — looked ten times happier unbothered! 😎',
        tone: 'good',
        stats: { happiness: 10, looks: 8, smarts: 6 },
      }),
    },
    {
      id: 'start_scene',
      label: 'Throw a drink & start screaming 😭',
      apply: () => ({
        logText: 'Bouncers escorted YOU out onto the gravel while everyone filmed! 😳',
        tone: 'bad',
        stats: { happiness: -18, looks: -8 },
        violenceDelta: 8,
      }),
    },
  ]),

  ps(15, 'Drunk Driving Temptation', '🚗', 'Your buzzed friend jingles car keys: "Relax, I can drive us all home fast!" 🚗', [
    {
      id: 'book_safe_ride',
      label: 'Take his keys & split R80 Bolt/Uber 🚕',
      apply: ({ money }) => ({
        logText: 'HERO CALL!! Saved every friend’s life getting everyone home in an Uber safely ❤️',
        tone: 'milestone',
        stats: { smarts: 14, happiness: 14 },
        moneyDelta: money >= 80 ? -80 : 0,
        relationshipDelta: 20,
      }),
    },
    {
      id: 'ride_drunk_car',
      label: 'Hop in drunk friend’s car 💀',
      deathRisk: 30,
      apply: ({ age }) => ({
        logText: 'TERRIFYING CRASH!! Hit a streetlight pole at 90 km/h — hospital ICU (-40 Health)!! 🚑',
        tone: 'bad',
        stats: { health: -40, happiness: -25 },
        deathRisk: age >= 15 ? 30 : 0,
        deathCause: 'Killed in a drunk-driving crash after leaving a shisanyama',
        deathLogText: '💀 FATAL CRASH!! Your drunk friend wrapped the car around a highway pole.',
      }),
    },
  ]),

  ps(16, 'VIP Bottle Tab Trap', '🍾', 'Flashy acquaintances invite you to pop R2,000 champagne, then vanish right when the bill comes! 🍾', [
    {
      id: 'spot_set_up',
      label: 'Buy your own drinks & pay upfront 🧠',
      apply: ({ money }) => ({
        logText: 'Watched them scramble on the bill while you sipped peacefully — sharp street smarts! 🧠',
        tone: 'good',
        stats: { smarts: 12, happiness: 8 },
        moneyDelta: money >= 50 ? -50 : 0,
      }),
    },
    {
      id: 'stuck_with_tab',
      label: 'Trust them & get stuck paying 😭',
      apply: ({ money }) => ({
        logText: 'Burned R1,200 paying fake friends’ champagne tab!! Painful lesson 😭',
        tone: 'bad',
        stats: { happiness: -18, smarts: -6 },
        moneyDelta: -Math.min(money, 1200),
      }),
    },
  ]),

  ps(17, 'Smoking Outside Groove Patio', '🚬', 'Everyone steps out onto the smokey patio passing cigarettes under fairy lights! 🚬', [
    {
      id: 'enjoy_braai_smoke_only',
      label: 'Enjoy fresh night air away from cigs 🌙',
      apply: () => ({
        logText: 'Good chats under the stars with clean lungs 🌙',
        tone: 'good',
        stats: { health: 4, happiness: 10 },
      }),
    },
    {
      id: 'chain_smoke',
      label: 'Smoke 3 cigarettes back-to-back 🚬',
      apply: () => ({
        logText: 'Raspy voice, tight chest, and cigarette craving doubled! 🚬',
        tone: 'bad',
        stats: { health: -12, smarts: -4 },
        smokingDelta: 20,
        moneyDelta: -40,
      }),
    },
  ]),

  ps(18, 'Birthday Sparkler Bottle Parade', '✨', 'Waiters march through cheering holding glowing sparklers for your friend’s birthday! ✨', [
    {
      id: 'toast_friend',
      label: 'Give a loud hilarious toast 🥂',
      apply: () => ({
        logText: 'Best birthday hype — hugged all night and made lifelong memories ❤️',
        tone: 'milestone',
        stats: { happiness: 18 },
        relationshipDelta: 18,
        targetRelation: 'friend',
      }),
    },
  ]),

  ps(19, 'Bouncer Rejects Dress Code', '🕶️', 'Strict bouncer at upscale Menlyn groove points at your dirty takkies: "Not tonight my guy!" 🕶️', [
    {
      id: 'hit_kasi_spot',
      label: 'Laugh & head to chill kasi shisanyama 🔥',
      apply: () => ({
        logText: 'Way better meat, nicer people, zero stuck-up energy — huge win! 🔥',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
    {
      id: 'argue_bouncer',
      label: 'Shove bouncer & demand entry 😡',
      apply: () => ({
        logText: 'Picked up effortlessly and tossed onto the flowerbed!! (-15 Health) 🤕',
        tone: 'bad',
        stats: { health: -15, happiness: -14, looks: -6 },
        violenceDelta: 8,
      }),
    },
  ]),

  ps(20, 'Lost Mate at Crowded Groove', '🔦', 'It’s 1 AM and your friend isn’t answering calls anywhere inside the packed courtyard! 🔦', [
    {
      id: 'search_calmly',
      label: 'Team up & find them safely 🔍',
      apply: () => ({
        logText: 'Found your mate charging their dead phone by the DJ booth — relief hug! ❤️',
        tone: 'good',
        stats: { smarts: 6, happiness: 14 },
        relationshipDelta: 16,
      }),
    },
  ]),

  ps(21, 'Karaoke / Open Mic Groove', '🎤', 'Host hands out wireless mics for a crowd singalong to classic Mzansi anthems! 🎤', [
    {
      id: 'belt_anthem',
      label: 'Belt out Sister Betina / Vulindlela! 🎤',
      apply: () => ({
        logText: 'ENTIRE SHISANYAMA SANG WITH YOU AT THE TOP OF THEIR LUNGS!! Pure euphoria! 🇿🇦',
        tone: 'milestone',
        stats: { happiness: 22, looks: 8 },
      }),
    },
  ]),

  ps(22, 'Car Guard Tip Kindness', '🔦', 'Kind car guard in the rain kept watch over every parked car for 5 hours! 🔦', [
    {
      id: 'tip_r30',
      label: 'Hand him R30 + leftover meat plate ❤️',
      apply: ({ money }) => ({
        logText: 'His huge smile warmed the cold night air ❤️',
        tone: 'good',
        stats: { happiness: 16 },
        moneyDelta: money >= 30 ? -30 : 0,
      }),
    },
  ]),

  ps(23, 'Loud Rival Crew Flexes Watches', '⌚', 'A flashy crew next table keeps glaring trying to bait you into an argument! ⌚', [
    {
      id: 'ignore_smile',
      label: 'Raise a peace toast & ignore ego ✌️',
      apply: () => ({
        logText: 'Zero wasted energy — they eventually got bored and left ✌️',
        tone: 'good',
        stats: { smarts: 8, happiness: 8 },
      }),
    },
    {
      id: 'flip_table',
      label: 'Kick their cooler box over! 💥',
      deathRisk: 15,
      jailRisk: 15,
      apply: ({ age }) => ({
        logText: 'ALL-OUT WAR!! Beer cans, chairs, bruised face — worst night ever (-25 Health)! 🤕',
        tone: 'bad',
        stats: { health: -25, happiness: -18 },
        violenceDelta: 18,
        deathRisk: age >= 15 ? 15 : 0,
        jailRisk: age >= 15 ? 15 : 0,
        deathCause: 'Killed in a rival crew brawl at a shisanyama',
        deathLogText: '💀 FATAL! You got stomped and stabbed in the cooler-box brawl.',
        jailLogText: '🚓 Arrested for starting a riot at the venue!',
      }),
    },
  ]),

  ps(24, 'Early School / Work Tomorrow', '⏰', 'Midnight hits — fun is peaking, but you have a massive exam / shift at 7 AM! ⏰', [
    {
      id: 'leave_responsible',
      label: 'Say cheers & head home on time 🏠',
      apply: () => ({
        logText: 'Slept cleanly and crushed the next morning sharp and fresh! 🧠',
        tone: 'good',
        stats: { smarts: 10, health: 6, happiness: 8 },
        schoolBonusDelta: 8,
      }),
    },
    {
      id: 'party_till_4am',
      label: 'Stay out till 4 AM anyway 🎉',
      apply: () => ({
        logText: 'Dead tired all next day — bombed your class quiz / got warned at work! 📉',
        tone: 'bad',
        stats: { health: -8, smarts: -8, happiness: 6 },
        schoolBonusDelta: -10,
      }),
    },
  ]),

  ps(25, 'Secret Braai Sauce Compliment', '🔥', 'You walk up to the sizzling grill chef and compliment his smoky ribs! 🔥', [
    {
      id: 'chat_braai_master',
      label: 'Ask for his spice tips 🔥',
      apply: () => ({
        logText: 'He slipped you two extra juicy pork ribs for free!! 😋',
        tone: 'good',
        stats: { happiness: 14, smarts: 4 },
      }),
    },
  ]),

  ps(26, 'Fake Designer Crew Hustle', '💰', 'Rich-looking guy offers you R1,000 cash right now to hold a locked backpack for an hour! 💰', [
    {
      id: 'refuse_package',
      label: 'Hell no — never hold unknown bags! 🚨',
      apply: () => ({
        logText: 'Smart!! Ten minutes later undercover police raided that exact booth! 🚨',
        tone: 'milestone',
        stats: { smarts: 14, happiness: 8 },
      }),
    },
    {
      id: 'hold_bag',
      label: 'Hold bag for R1,000 cash 💵',
      jailRisk: 35,
      apply: ({ age }) => ({
        logText: 'Stressful hour sweating bullets — got R1,000 dirty cash, lucky not to get caught! 😰',
        tone: 'bad',
        stats: { happiness: -12, smarts: -6 },
        moneyDelta: 1000,
        violenceDelta: 10,
        jailRisk: age >= 15 ? 35 : 0,
        jailLogText: '🚓 CAUGHT WITH CONTRABAND BAG!! SAPS arrested you holding illegal goods!',
      }),
    },
  ]),

  ps(27, 'Photobooth Memory Strip', '📸', 'Cute pop-up photo booth prints polaroids by the shisanyama garden! 📸', [
    {
      id: 'snap_polaroids',
      label: 'Strike funny poses with friends (-R30) 📸',
      apply: ({ money }) => ({
        logText: 'Priceless framed fridge memory with your favourite people ❤️',
        tone: 'good',
        stats: { happiness: 15, looks: 4 },
        moneyDelta: money >= 30 ? -30 : 0,
      }),
    },
  ]),

  ps(28, 'Drunk Ex-Classmate Picks Beef', '😠', 'Old high school bully stumbles up slurring insults trying to embarrass you! 😠', [
    {
      id: 'smile_walk',
      label: 'Laugh & walk back to your table 😎',
      apply: () => ({
        logText: 'He looked ridiculous yelling at thin air while your table laughed 😎',
        tone: 'good',
        stats: { smarts: 8, happiness: 10 },
      }),
    },
    {
      id: 'knock_him_down',
      label: 'Drop him with a clean right hook 🥊',
      deathRisk: 10,
      jailRisk: 15,
      apply: ({ age }) => ({
        logText: 'One punch dropped him, then his three friends rushed you (-22 Health)! 🤕',
        tone: 'bad',
        stats: { health: -22, happiness: -10 },
        violenceDelta: 14,
        deathRisk: age >= 15 ? 10 : 0,
        jailRisk: age >= 15 ? 15 : 0,
        deathCause: 'Killed when drunk bully’s friends retaliated at a party',
        deathLogText: '💀 FATAL! His mates stomped and stabbed you in the carpark.',
        jailLogText: '🚓 Arrested for knockout assault at the venue!',
      }),
    },
  ]),

  ps(29, 'Free Welcome Shooter Tray', '🥃', 'Promo girls walk around handing out bright sweet jelly shots! 🥃', [
    {
      id: 'no_thanks',
      label: 'Pass politely — stick to water 💧',
      apply: () => ({
        logText: 'Zero mystery sugar alcohol hangover 💧',
        tone: 'good',
        stats: { health: 3, smarts: 4 },
      }),
    },
    {
      id: 'take_three',
      label: 'Knock back 3 neon shots 🥃',
      apply: () => ({
        logText: 'Deceptively strong!! Head buzzed wildly and alcohol habit increased 🤢',
        tone: 'bad',
        stats: { health: -8, smarts: -4, happiness: 6 },
        alcoholDelta: 15,
      }),
    },
  ]),

  ps(30, 'Sudden Load Shedding Groove Saver!', '🕯️', 'Power goes out across the block — speakers go dead silent!! 🕯️', [
    {
      id: 'start_clapping_song',
      label: 'Start clapping & singing amapiano acapella! 🎶',
      apply: () => ({
        logText: '100 people clapped and sang together in darkness till the generator roared on!! Goosebumps! 🎶',
        tone: 'milestone',
        stats: { happiness: 20, looks: 6 },
      }),
    },
  ]),

  ps(31, 'All-White Sunday Chill Theme', '🤍', 'Everyone dressed head-to-toe in crisp fresh white linen & sneakers! 🤍', [
    {
      id: 'rock_fresh_fit',
      label: 'Protect outfit & serve clean looks ✨',
      apply: () => ({
        logText: 'Turned heads walking past every table — pure drip! ✨',
        tone: 'good',
        stats: { looks: 10, happiness: 14 },
      }),
    },
  ]),

  ps(32, 'Helping Injured Partygoer', '🩹', 'Someone twists their ankle badly stepping off the wooden deck in heels! 🩹', [
    {
      id: 'bring_ice_chair',
      label: 'Bring ice & help call their sister 🧊',
      apply: () => ({
        logText: 'Pure kindness! Earned heartfelt hugs and a lifelong friend ❤️',
        tone: 'good',
        stats: { happiness: 15 },
        relationshipDelta: 15,
      }),
    },
  ]),

  ps(33, 'Secret Garden Acoustic Band', '🎸', 'Soft Afro-soul guitar band plays smooth sunset songs on the lawn side! 🎸', [
    {
      id: 'chill_lawn',
      label: 'Relax on beanbags listening peacefully 🌅',
      apply: () => ({
        logText: 'Soul completely recharged under golden Pretoria skies 🌅',
        tone: 'good',
        stats: { happiness: 16, health: 4 },
      }),
    },
  ]),

  ps(34, 'Pocket Wallet Picked Check', '👛', 'Dense crowd crushes through the bar — perfect pickpocket zone! 👛', [
    {
      id: 'front_pocket_safe',
      label: 'Keep phone & cash zipped in front pocket 🛡️',
      apply: () => ({
        logText: 'Caught a sneaky hand reaching and slapped it away cleanly!! 🛡️',
        tone: 'good',
        stats: { smarts: 8, happiness: 8 },
      }),
    },
  ]),

  ps(35, 'Drunk Friend Picks Fight With Bouncer', '🦍', 'Your wasted buddy starts shouting insults at a 120kg bouncer!! 🦍', [
    {
      id: 'drag_friend_uber',
      label: 'Hug-drag friend straight into Uber 🚕',
      apply: () => ({
        logText: 'Saved your friend from getting flattened and banned — legend! ❤️',
        tone: 'good',
        stats: { smarts: 8, happiness: 10 },
        relationshipDelta: 18,
      }),
    },
  ]),

  ps(36, 'Networking With Successful Hustler', '💼', 'Meet a chill local restaurant owner chatting beside the grill! 💼', [
    {
      id: 'swap_contacts',
      label: 'Ask smart business questions 💼',
      apply: () => ({
        logText: 'Got real business wisdom and an open invite to apply anytime! 💼',
        tone: 'milestone',
        stats: { smarts: 12, happiness: 12 },
      }),
    },
  ]),

  ps(37, 'Free Braai Corn & Garlic Bread', '🥖', 'Leftover sizzling garlic rolls & buttered mielies get passed out free at 11 PM! 🥖', [
    {
      id: 'grab_warm_roll',
      label: 'Soak up smoky juices happily 😋',
      apply: () => ({
        logText: 'Late-night carbs hit different — stayed energized cleanly 😋',
        tone: 'good',
        stats: { happiness: 10, health: 2 },
      }),
    },
  ]),

  ps(38, 'Cigarette Burn Hole on Jacket', '🚬', 'Someone swinging a lit cigarette brushes right against your favourite jacket! 🚬', [
    {
      id: 'step_away_calm',
      label: 'Brush sparks off calmly & move tables 🚶',
      apply: () => ({
        logText: 'Saved your jacket and dodged a pointless fight 🚶',
        tone: 'normal',
        stats: { smarts: 5, happiness: 2 },
      }),
    },
  ]),

  ps(39, 'Car Alarm Blaring Outside', '🚨', 'Some idiot reverses right into a parked Golf bumper outside and speeds off!! 🚨', [
    {
      id: 'note_plate',
      label: 'Memorize plate & tell the owner 📝',
      apply: () => ({
        logText: 'Saved the owner thousands in panelbeating — rewarded you R200 on the spot! 💰',
        tone: 'milestone',
        stats: { smarts: 10, happiness: 16 },
        moneyDelta: 200,
      }),
    },
  ]),

  ps(40, 'Water Bottle Hydration Champion', '💧', 'Everyone else is stumbling dehydrated — you sip cold sparkling water between dances! 💧', [
    {
      id: 'stay_hydrated',
      label: 'Dance smart & stay hydrated 💧',
      apply: () => ({
        logText: 'Outlasted everyone on the dancefloor feeling amazing next morning! 💪',
        tone: 'good',
        stats: { health: 6, happiness: 12, looks: 4 },
      }),
    },
  ]),

  ps(41, 'Secret Backyard Dice / Card Ring', '🃏', 'Behind the shisanyama sheds, guys bet R100 notes on fast blackjack! 🃏', [
    {
      id: 'walk_back_party',
      label: 'No gambling tonight — back to music 🎶',
      apply: () => ({
        logText: 'Kept all your cash intact enjoying live music 🧠',
        tone: 'good',
        stats: { smarts: 6, happiness: 6 },
      }),
    },
    {
      id: 'play_r100',
      label: 'Bet R100 in the back shed (-R100) 🃏',
      apply: ({ money }) => {
        if (money < 100) return { logText: 'Short on cash, stayed out of the shed 😅', tone: 'normal', stats: { smarts: 2 } };
        return Math.random() < 0.45
          ? {
              logText: 'BLACKJACK!! Won R250 and dipped immediately before tempers flared! 🤑',
              tone: 'good',
              stats: { happiness: 12 },
              moneyDelta: 150,
            }
          : {
              logText: 'Lost R100 fast and got glared out of the shed 😬',
              tone: 'bad',
              stats: { happiness: -10 },
              moneyDelta: -100,
            };
      },
    },
  ]),

  ps(42, 'Rain Pours Under Tent', '⛈️', 'Sudden thunderstorm slams the gazebo — everybody squeezes together laughing under canvas! ⛈️', [
    {
      id: 'sing_rain',
      label: 'Turn storm into tight warm singalong 🎶',
      apply: () => ({
        logText: 'Warm smoky meat under drumming rain — pure Pretoria magic ⛈️',
        tone: 'good',
        stats: { happiness: 16 },
      }),
    },
  ]),

  ps(43, 'Bouncer Offers Quick Event Cash', '💵', 'Venue is short-staffed clearing empty crates — manager offers R180 for 40 minutes work! 💵', [
    {
      id: 'help_crates',
      label: 'Stack crates & earn R180 💰',
      apply: () => ({
        logText: 'Paid for your whole night PLUS walked home R180 richer! 💰',
        tone: 'good',
        stats: { happiness: 12, smarts: 4 },
        moneyDelta: 180,
      }),
    },
  ]),

  ps(44, 'High-Stakes Pool Table Match', '🎱', 'Pool shark holds the table for 6 straight wins — challenges anyone for R50! 🎱', [
    {
      id: 'play_pool',
      label: 'Sink stripes cleanly (-R50) 🎱',
      apply: ({ money, smarts }) => {
        if (money < 50) return { logText: 'Watched slick bank shots admiringly 👏', tone: 'normal', stats: { happiness: 5 } };
        return smarts >= 55 || Math.random() < 0.5
          ? {
              logText: 'SANK THE BLACK OFF TWO CUSHIONS!! Pocketed R100 pool glory! 🏆',
              tone: 'milestone',
              stats: { happiness: 16, smarts: 4, looks: 4 },
              moneyDelta: 100,
            }
          : {
              logText: 'Scratched the white ball on the black!! Lost R50 laughing 😅',
              tone: 'bad',
              stats: { happiness: -6 },
              moneyDelta: -50,
            };
      },
    },
  ]),

  ps(45, 'Old Friend Breaks Down Crying', '😢', 'A close mate sits quietly by the exit struggling with heavy personal stress! 😢', [
    {
      id: 'sit_and_listen',
      label: 'Skip party & comfort your friend ❤️',
      apply: () => ({
        logText: 'Real friendship shines brightest when the music fades — lifelong bond cemented ❤️',
        tone: 'milestone',
        stats: { happiness: 14, smarts: 4 },
        relationshipDelta: 25,
        targetRelation: 'friend',
      }),
    },
  ]),

  ps(46, 'Rooftop Fireworks Surprise', '🎆', 'Venue sets off bright gold fireworks celebrating a local legend’s birthday! 🎆', [
    {
      id: 'watch_sky',
      label: 'Toast under sparkling fireworks 🎆',
      apply: () => ({
        logText: 'Pure magic lighting up the night sky 🎆',
        tone: 'good',
        stats: { happiness: 18 },
      }),
    },
  ]),

  ps(47, 'Armed Parking Lot Mugging!', '🔫', 'Walking to the gate at 2 AM, two guys jump from behind a bakkie flashing a knife and demand everything! 🔫', [
    {
      id: 'hand_valuables',
      label: 'Stay calm & toss R400 cash 💵',
      apply: ({ money }) => ({
        logText: 'Lost R400 cash, kept your life completely safe and sprinted back to security 💵',
        tone: 'bad',
        stats: { happiness: -20 },
        moneyDelta: -Math.min(money, 400),
      }),
    },
    {
      id: 'fight_muggers',
      label: 'Swing your belt & fight back! 🔪',
      deathRisk: 25,
      apply: ({ age }) => ({
        logText: 'BRUTAL ambush!! Badly cut on your arm before bouncers sprinted out (-38 Health)! 🩸',
        tone: 'bad',
        stats: { health: -38, happiness: -20 },
        violenceDelta: 20,
        deathRisk: age >= 15 ? 25 : 0,
        deathCause: 'Killed during an armed carpark mugging outside a shisanyama',
        deathLogText: '💀 FATAL! Two armed muggers stabbed you fatally in the dark carpark.',
      }),
    },
  ]),

  ps(48, 'Late-Night Boerewors Roll Stand', '🌭', 'Outside the exit gate, an auntie grills buttery boerewors rolls with caramel onions! 🌭', [
    {
      id: 'buy_boerie',
      label: 'Grab hot boerie roll (-R35) 🌭',
      apply: ({ money }) => ({
        logText: 'Best late-night fuel on planet Earth!! Prevented next-day fatigue 😋',
        tone: 'good',
        stats: { happiness: 14, health: 3 },
        moneyDelta: money >= 35 ? -35 : 0,
      }),
    },
  ]),

  ps(49, 'Addiction Wake-Up Mirror Moment', '🪞', 'Splashing cold water in the bathroom mirror, you feel how tired your lungs & wallet are from partying! 🪞', [
    {
      id: 'vow_clean_up',
      label: 'Dump smokes/drinks & choose healthy balance 💪',
      apply: () => ({
        logText: 'Turning point!! Addiction cravings dropped sharply as you chose self-respect 💪',
        tone: 'milestone',
        stats: { health: 8, smarts: 10, happiness: 14 },
        smokingDelta: -20,
        alcoholDelta: -20,
        drugDelta: -20,
      }),
    },
    {
      id: 'keep_partying',
      label: 'Forget it — go order another round 🎉',
      apply: () => ({
        logText: 'Short thrill, deeper hangover and addiction climb 🍺',
        tone: 'bad',
        stats: { health: -8, smarts: -6 },
        alcoholDelta: 15,
      }),
    },
  ]),

  ps(50, 'Sunrise Drive Home Vibes', '🌅', 'Cool morning air hits your face as Amapiano fades gently and birds wake up! 🌅', [
    {
      id: 'home_safe',
      label: 'Get home safe & rest well 🛌',
      apply: () => ({
        logText: 'Safe, happy, full of stories — classic Pretoria weekend memories 🌅',
        tone: 'good',
        stats: { happiness: 16, health: 2 },
      }),
    },
  ]),
];
