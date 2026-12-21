import type { Gender } from './mylife';

export type PrisonStoryPhase = 'inside_prison' | 'coming_out' | 'back_to_crime';

export interface PrisonStoryChoiceDef {
  id: string;
  label: string;
  requiresMinMoney?: number;
}

export interface PrisonStorylineDef {
  number: number; // 1 to 35
  id: string; // 'psl_1' .. 'psl_35'
  phase: PrisonStoryPhase;
  title: string;
  emoji: string;
  description: string | ((ctx: { playerGender: Gender; partnerName?: string | null; oppositeGenderLabel: string }) => string);
  choices: PrisonStoryChoiceDef[];
}

export const PRISON_STORYLINES_35: PrisonStorylineDef[] = [
  // ==========================================================
  // INSIDE PRISON (1 - 10)
  // ==========================================================
  {
    number: 1,
    id: 'psl_1',
    phase: 'inside_prison',
    title: 'Storyline #1: New Fish Bully',
    emoji: '🔒',
    description:
      'Your first week inside the cell block. A hulking inmate steps over your mattress: "New fish! Hand over your supper tray or we settle this right here."',
    choices: [
      { id: 'fight', label: 'Stand up & fight him 👊' },
      { id: 'give_food', label: 'Hand over supper quietly 🍲' },
      { id: 'ask_boss', label: 'Ask Prison Boss for backing 🤝' },
    ],
  },
  {
    number: 2,
    id: 'psl_2',
    phase: 'inside_prison',
    title: 'Storyline #2: Prison Pastor Tries to Save You',
    emoji: '🙏',
    description:
      'Pastor Dlamini visits C-Block carrying worn Bibles: "God has not forgotten you behind these bars, my child. Come join our circle."',
    choices: [
      { id: 'pray', label: 'Join prayer & Bible study (+Behaviour, +Karma) 🙏' },
      { id: 'listen', label: 'Listen respectfully & think 😌' },
      { id: 'walk_away', label: 'Walk away to the yard 🚶' },
    ],
  },
  {
    number: 3,
    id: 'psl_3',
    phase: 'inside_prison',
    title: 'Storyline #3: Smuggled Phone in the Cell',
    emoji: '📱',
    description:
      'After lights out, your cellmate pulls a tiny smuggled smartphone from under a loose tile: "R150 airtime for 5 minutes — or keep quiet."',
    choices: [
      { id: 'use_phone', label: 'Use phone to call home / hustle 📱' },
      { id: 'report_phone', label: 'Report phone to Warder (+15 Behaviour, Snitch risk) 🚨' },
      { id: 'ignore_phone', label: 'Pretend you saw nothing 😶' },
    ],
  },
  {
    number: 4,
    id: 'psl_4',
    phase: 'inside_prison',
    title: 'Storyline #4: Gang Initiation',
    emoji: '🔱',
    description:
      'Numbers Gang captains corner you by the laundry showers: "Take our mark and run with the 26s, or walk alone and take your beating."',
    choices: [
      { id: 'accept_gang', label: 'Accept gang initiation (+Respect, -Behaviour) 🔱' },
      { id: 'refuse_beating', label: 'Refuse & take the beating (-22 Health, stay clean) 🩸' },
    ],
  },
  {
    number: 5,
    id: 'psl_5',
    phase: 'inside_prison',
    title: 'Storyline #5: Innocent Cellmate',
    emoji: '⚖️',
    description:
      'Your quiet cellmate Sizwe shows you blurry court papers: "I was nowhere near that hijacking. Help me write a proper High Court appeal in the library?"',
    choices: [
      { id: 'help_appeal', label: 'Help prove his innocence (+Karma, +Smarts) 📚' },
      { id: 'mind_business', label: 'Focus on your own sentence only 😐' },
    ],
  },
  {
    number: 6,
    id: 'psl_6',
    phase: 'inside_prison',
    title: 'Storyline #6: Prison Riot Erupts',
    emoji: '🔥',
    description:
      'Trays smash in the dining hall! Tear gas fills the corridor as inmates charge the steel gates.',
    choices: [
      { id: 'hide_bunks', label: 'Hide under bunks until lockdown (+Behaviour, Safe) 🛡️' },
      { id: 'join_riot', label: 'Fight in the riot (+Respect, -Behaviour, Injury Risk) 🔥' },
      { id: 'shield_warder', label: 'Pull injured warder to safety (+18 Behaviour) 👮' },
    ],
  },
  {
    number: 7,
    id: 'psl_7',
    phase: 'inside_prison',
    title: 'Storyline #7: Nurse Romance Inside',
    emoji: '🩺',
    description: ({ playerGender }) =>
      playerGender === 'Male'
        ? 'A kind female prison nurse bandages your knuckles in the clinic and whispers gently: "Stay out of trouble so I stop seeing you in here..."'
        : 'A kind male prison nurse bandages your knuckles in the clinic and whispers gently: "Stay out of trouble so I stop seeing you in here..."',
    choices: [
      { id: 'pass_note', label: 'Slip a sweet note (+14 Happiness, Solitary Risk) 💘' },
      { id: 'smile_promise', label: 'Promise to behave & see them outside 😊' },
      { id: 'keep_professional', label: 'Thank them respectfully 🤝' },
    ],
  },
  {
    number: 8,
    id: 'psl_8',
    phase: 'inside_prison',
    title: 'Storyline #8: Mother Visits & Cries',
    emoji: '😭',
    description:
      'Mama sits across the thick Plexiglas staring at your orange uniform, wiping tears away: "My child... what happened to the baby I raised?"',
    choices: [
      { id: 'promise_mama', label: 'Hold the phone & swear to change (+Karma, +Mama Rel) ❤️' },
      { id: 'act_tough', label: 'Act cold so she leaves early (-Rel, -Happy) 🧊' },
      { id: 'ask_commissary', label: 'Ask Mama for R300 commissary cash 💸' },
    ],
  },
  {
    number: 9,
    id: 'psl_9',
    phase: 'inside_prison',
    title: 'Storyline #9: Learn a Prison Trade',
    emoji: '🔧',
    description:
      'The prison vocational instructor opens slots for hands-on certification before release.',
    choices: [
      { id: 'learn_welding', label: 'Certify in Welding & Metalwork (+Smarts, +Trade) 🔥' },
      { id: 'learn_cooking', label: 'Certify in Industrial Cooking (+Health, +Smarts) 🍲' },
      { id: 'skip_trade', label: 'Skip class & lift yard weights (+Strength) 💪' },
    ],
  },
  {
    number: 10,
    id: 'psl_10',
    phase: 'inside_prison',
    title: 'Storyline #10: Parole Board Hearing',
    emoji: '⚖️',
    description:
      'Three stern Parole Board members flip through your prison docket: "Explain why South Africa should trust you outside these walls today."',
    choices: [
      { id: 'tell_truth', label: 'Tell the raw truth & show remorse (+Parole odds) 🙏' },
      { id: 'lie_blame', label: 'Lie & blame your old crew (Risky) 🎭' },
      { id: 'silent_stare', label: 'Say nothing & serve it out 😶' },
    ],
  },

  // ==========================================================
  // COMING OUT (11 - 20)
  // ==========================================================
  {
    number: 11,
    id: 'psl_11',
    phase: 'coming_out',
    title: 'Storyline #11: Nobody Picks You Up at the Gate',
    emoji: '🚪',
    description:
      'Heavy steel gates clang shut behind you. You hold a plastic bag of clothes on the dusty curb — nobody came to fetch you.',
    choices: [
      { id: 'walk_township', label: 'Walk home through the heat & reflect 🚶' },
      { id: 'catch_taxi', label: 'Spend R50 on a minibus taxi back 🚐' },
    ],
  },
  {
    number: 12,
    id: 'psl_12',
    phase: 'coming_out',
    title: 'Storyline #12: Old Crew Waits Outside',
    emoji: '🚘',
    description:
      'Two blocks from the gate, a black Golf GTI with dark tints slows beside you. Your old crew rolls the window down: "Welcome back, boss! Hop in!"',
    choices: [
      { id: 'wave_off', label: 'Wave them off — swear to stay clean (+Karma) 🕊️' },
      { id: 'hop_in', label: 'Hop in for "just one drink" (+Street Cred, Risk) 🍻' },
    ],
  },
  {
    number: 13,
    id: 'psl_13',
    phase: 'coming_out',
    title: 'Storyline #13: Blocked From Seeing Family / Child',
    emoji: '💔',
    description:
      'When you knock at the gate, your ex / relative refuses to let you see the family child: "Not with a prison record on your ID. Prove yourself first."',
    choices: [
      { id: 'respect_space', label: 'Respect boundary & focus on fixing life (+Karma) 🙏' },
      { id: 'send_support', label: 'Leave R500 for groceries quietly (-R500, +Trust) 💵', requiresMinMoney: 500 },
      { id: 'shout_gate', label: 'Shout at the gate in anger (-Happiness, -Rel) 😡' },
    ],
  },
  {
    number: 14,
    id: 'psl_14',
    phase: 'coming_out',
    title: 'Storyline #14: ID Check Flashes Criminal Record',
    emoji: '💻',
    description:
      'At a sleek office desk, the HR manager scans your South African ID and freezes at the screen: "Eish... your SAPS clearance flagged a conviction."',
    choices: [
      { id: 'explain_changed', label: 'Stay calm & ask about labour / Car Wash leads 🗣️' },
      { id: 'storm_out', label: 'Slam the chair & storm out (-Happiness) 😤' },
    ],
  },
  {
    number: 15,
    id: 'psl_15',
    phase: 'coming_out',
    title: 'Storyline #15: Landlord Refuses Rent (Ex-Con)',
    emoji: '🏠',
    description:
      'You find a decent flat, then the caretaker googles your name and hands back your ID: "Sorry, body corporate says no ex-convicts in this block."',
    choices: [
      { id: 'try_backroom', label: 'Look for an informal township backroom instead 🏚️' },
      { id: 'offer_double', label: 'Offer R3,000 extra cash assurance (if you have it) 💸', requiresMinMoney: 3000 },
    ],
  },
  {
    number: 16,
    id: 'psl_16',
    phase: 'coming_out',
    title: 'Storyline #16: Old Enemy Wants Revenge',
    emoji: '🔪',
    description:
      'Outside the spaza shop, an old street enemy locks eyes with you: "Heard you finally touched road! We still got unfinished business."',
    choices: [
      { id: 'fight_enemy', label: 'Square up right here 🥊' },
      { id: 'walk_calm', label: 'De-escalate: "Prison taught me better" 🕊️' },
      { id: 'pay_peace', label: 'Give him R800 peace tax (-R800) 💸', requiresMinMoney: 800 },
    ],
  },
  {
    number: 17,
    id: 'psl_17',
    phase: 'coming_out',
    title: 'Storyline #17: Younger Brother Runs Your Old Corner',
    emoji: '⚠️',
    description:
      'Shock hits your chest — your younger brother is standing on your old street corner holding a small bag for the syndicate.',
    choices: [
      { id: 'pull_brother', label: 'Pull him off the corner & send him home (+Karma) 🫂' },
      { id: 'coach_him', label: 'Show him how to avoid cops (+Street Cred, -Karma) 🕶️' },
    ],
  },
  {
    number: 18,
    id: 'psl_18',
    phase: 'coming_out',
    title: 'Storyline #18: Car Wash Boss Steals Your Pay',
    emoji: '🧽',
    description:
      'You washed 22 taxis in the baking sun all weekend, and the Car Wash boss hands you half your pay: "Take it or leave — who else hires ex-cons?"',
    choices: [
      { id: 'demand_pay', label: 'Confront him firmly for full R600 wages 💪' },
      { id: 'swallow_pride', label: 'Swallow pride & take the R300 quietly 😔' },
      { id: 'steal_till', label: 'Snatch R900 from his unlocked cashbox (Cop Risk!) 😈' },
    ],
  },
  {
    number: 19,
    id: 'psl_19',
    phase: 'coming_out',
    title: 'Storyline #19: Weekly Police Harassment',
    emoji: '🚓',
    description:
      'Blue lights flash behind you on the walk home. Constable sneers: "Empty your pockets! Once a criminal, always a criminal!"',
    choices: [
      { id: 'cooperate_calm', label: 'Keep hands visible & stay polite ✅' },
      { id: 'argue_cops', label: 'Snap back about harassment (High arrest risk) 🗣️' },
      { id: 'bribe_200', label: 'Quietly slide R200 cold drink 💸', requiresMinMoney: 200 },
    ],
  },
  {
    number: 20,
    id: 'psl_20',
    phase: 'coming_out',
    title: 'Storyline #20: Sweet Church Crush Knows Nothing',
    emoji: '⛪',
    description: ({ oppositeGenderLabel }) =>
      `A kind ${oppositeGenderLabel.toLowerCase()} from Sunday choir invites you for rooibos tea and vetkoek — they have no idea about your criminal record.`,
    choices: [
      { id: 'tell_honest', label: 'Be honest about your prison past ❤️' },
      { id: 'hide_past', label: 'Keep quiet & hope it never comes up 🤐' },
      { id: 'decline_tea', label: 'Politely decline — focus on rebuilding 🙏' },
    ],
  },

  // ==========================================================
  // BACK TO CRIME LOOP (21 - 35)
  // ==========================================================
  {
    number: 21,
    id: 'psl_21',
    phase: 'back_to_crime',
    title: 'Storyline #21: STEAL OR STARVE',
    emoji: '🥖',
    description:
      'Zero job callbacks. Every background check flagged your criminal record. Your stomach growls loudly while rent is due tomorrow.',
    choices: [
      { id: 'steal', label: 'Steal to survive (+R2,500, Back To Crime!) 🕶️' },
      { id: 'starve', label: 'Starve & stay honest (-20 Health, -15 Happiness) 🙏' },
    ],
  },
  {
    number: 22,
    id: 'psl_22',
    phase: 'back_to_crime',
    title: 'Storyline #22: Crew Offers Hijacking',
    emoji: '🚙',
    description:
      'Your old crew has eyes on an unlocked luxury SUV idling outside a Sandton gym with a signal jammer ready: "R18,000 split tonight."',
    choices: [
      { id: 'join_hijack', label: 'Join the hijacking (+R18,000, High SAPS Risk) 🔫' },
      { id: 'refuse_hijack', label: 'Refuse — too hot right now ✋' },
    ],
  },
  {
    number: 23,
    id: 'psl_23',
    phase: 'back_to_crime',
    title: 'Storyline #23: Getaway Driver for Old Friends',
    emoji: '💨',
    description:
      '"You don’t even touch the vault," your friend promises, tossing Polo keys on the table. "Just keep the engine running outside the mall."',
    choices: [
      { id: 'drive_getaway', label: 'Drive the getaway car (+R9,500, Cop Risk) 🚗' },
      { id: 'toss_keys_back', label: 'Toss the keys back & walk out (+Karma) 🔑' },
    ],
  },
  {
    number: 24,
    id: 'psl_24',
    phase: 'back_to_crime',
    title: 'Storyline #24: Sell Stolen Phones at Taxi Rank',
    emoji: '📲',
    description:
      'A runner drops a backpack of 6 locked smartphones near Marabastad rank: "Quick flip — move them for R4,500 profit before noon."',
    choices: [
      { id: 'flip_phones', label: 'Flip the phones at the rank (+R4,500, Cop Risk) 📱' },
      { id: 'walk_past_rank', label: 'Leave the dirty stock alone 🚶' },
    ],
  },
  {
    number: 25,
    id: 'psl_25',
    phase: 'back_to_crime',
    title: 'Storyline #25: Run Unlicensed Shebeen',
    emoji: '🍺',
    description:
      'Neighbours offer R3,500/weekend if you open an after-hours unlicensed tavern out of your back yard with Amapiano speakers pumping.',
    choices: [
      { id: 'run_shebeen', label: 'Open unlicensed shebeen (+R6,000, Raid Risk) 🍻' },
      { id: 'keep_yard_quiet', label: 'Keep your place quiet & legal 🏠' },
    ],
  },
  {
    number: 26,
    id: 'psl_26',
    phase: 'back_to_crime',
    title: 'Storyline #26: Protect Local Spaza Shop',
    emoji: '🏪',
    description:
      'Three local tsotsis keep robbing the corner spaza. The terrified owner whispers: "Watch my shop at night — I’ll pay you R3,000."',
    choices: [
      { id: 'enforcer_fee', label: 'Protect spaza for R3,000 fee (+Street Cred, +Cash) 🏏' },
      { id: 'help_free', label: 'Chase the tsotsis off for free (+Rep, +Karma) 🤝' },
    ],
  },
  {
    number: 27,
    id: 'psl_27',
    phase: 'back_to_crime',
    title: 'Storyline #27: Old Prison Boss Collects His Debt',
    emoji: '😈',
    description:
      'Prison Boss catches you outside the butcher shop: "Remember who stopped Big Joe from breaking your ribs inside? You owe me now."',
    choices: [
      { id: 'do_errand', label: 'Run his underground package (+Street Cred, Cop Risk) 📦' },
      { id: 'pay_debt_boss', label: 'Pay R3,500 to buy your freedom (-R3,500) 💸', requiresMinMoney: 3500 },
      { id: 'defy_boss', label: 'Refuse & fight right there 🥊' },
    ],
  },
  {
    number: 28,
    id: 'psl_28',
    phase: 'back_to_crime',
    title: 'Storyline #28: Corrupt Parole Officer Wants a Bribe',
    emoji: '💼',
    description:
      'Your parole officer taps his pen lazily: "I see you missed Tuesday check-in... R800 makes this file look spotless."',
    choices: [
      { id: 'pay_po_bribe', label: 'Pay R800 bribe (-R800, Safe from violation) 💸', requiresMinMoney: 800 },
      { id: 'report_po', label: 'Refuse extortion & file complaint (+Karma, Risk) ⚖️' },
    ],
  },
  {
    number: 29,
    id: 'psl_29',
    phase: 'back_to_crime',
    title: 'Storyline #29: Friend Killed in Robbery You Planned',
    emoji: '⚰️',
    description:
      'Breaking news hits your phone — your longtime homie was shot dead during a cash-in-transit job you helped map out.',
    choices: [
      { id: 'attend_funeral', label: 'Attend funeral quietly & swear off blood (-Happy, +Karma) 🕊️' },
      { id: 'lay_low', label: 'Burn your SIM & lay low (-15 Happiness) 🕶️' },
    ],
  },
  {
    number: 30,
    id: 'psl_30',
    phase: 'back_to_crime',
    title: 'Storyline #30: Save a Child From a Robbery',
    emoji: '🦸',
    description:
      'Two armed muggers corner a crying schoolkid outside the clinic gates right in front of you.',
    choices: [
      { id: 'save_child', label: 'Step in & rescue the child (+20 Rep, +15 Karma) 🛡️' },
      { id: 'shout_crowd', label: 'Alert community patrol from across street 📢' },
    ],
  },
  {
    number: 31,
    id: 'psl_31',
    phase: 'back_to_crime',
    title: 'Storyline #31: Police Informant Double Life',
    emoji: '🕵️',
    description:
      'Hawks detective traps you in an alley: "Give us names inside the syndicate and your past dockets disappear. Refuse and we bury you."',
    choices: [
      { id: 'snitch_deal', label: 'Become secret police informant (Record wipe chance, Revenge risk) 🕵️' },
      { id: 'stay_solid', label: 'Refuse to snitch & disappear into shadows (+Street Cred) 🤐' },
    ],
  },
  {
    number: 32,
    id: 'psl_32',
    phase: 'back_to_crime',
    title: 'Storyline #32: Legit Car Wash Cover Business',
    emoji: '🚗',
    description:
      'With street cash piling up, your accountant whispers: "Buy a real corner Car Wash for R4,000 so SARS and SAPS see clean receipts."',
    choices: [
      { id: 'open_cover', label: 'Open Car Wash cover (-R4,000, +Clean income boost) 🧽', requiresMinMoney: 4000 },
      { id: 'keep_cash_mattress', label: 'Hide cash under the mattress instead 💵' },
    ],
  },
  {
    number: 33,
    id: 'psl_33',
    phase: 'back_to_crime',
    title: 'Storyline #33: Mother Needs R5,000 Hospital Care',
    emoji: '🏥',
    description:
      'Urgent call: Mama collapsed and needs R5,000 for private clinic tests immediately!',
    choices: [
      { id: 'pay_legit_5k', label: 'Pay R5,000 from your pocket (-R5,000, +Mama Rel) ❤️', requiresMinMoney: 5000 },
      { id: 'fast_score_5k', label: 'Pull a risky midnight heist for R5,000 (Cop Risk!) 🔫' },
      { id: 'public_clinic', label: 'Wait in the free public hospital queue 🙏' },
    ],
  },
  {
    number: 34,
    id: 'psl_34',
    phase: 'back_to_crime',
    title: 'Storyline #34: Caught Again — Harsh 2nd Offence',
    emoji: '🚨',
    description:
      'Tactical Response Team kicks down your gate at 4am with warrants from old street jobs. As an ex-con, the magistrate will be ruthless!',
    choices: [
      { id: 'face_court', label: 'Put hands up & face High Court ⚖️' },
      { id: 'bolt_fence', label: 'Jump the back wall into darkness (50% Escape / 50% Shot/Caught) 🏃' },
    ],
  },
  {
    number: 35,
    id: 'psl_35',
    phase: 'back_to_crime',
    title: 'Storyline #35: Final Crossroads — Your Legend',
    emoji: '👑',
    description:
      'After everything you survived inside and outside bars, Pretoria’s streets and your own soul wait for one final decision.',
    choices: [
      { id: 'claim_godfather', label: 'Claim Godfather Crown (Rule the Underworld!) 👑' },
      { id: 'escape_province', label: 'Escape to Western Cape & start fresh 🌊' },
      { id: 'youth_mentor', label: 'Go clean & become a Youth Mentor 🕊️' },
    ],
  },
];

export function findPrisonStorylineById(id: string): PrisonStorylineDef | undefined {
  return PRISON_STORYLINES_35.find((s) => s.id === id);
}

export function pickNextPrisonStoryline(opts: {
  inPrison: boolean;
  isExCon: boolean;
  unemployedMonths: number;
  backToCrimeActive: boolean;
  completedNumbers: number[];
  lastEventId?: string;
}): PrisonStorylineDef | null {
  const done = new Set(opts.completedNumbers);

  if (opts.inPrison) {
    const pool = PRISON_STORYLINES_35.filter(
      (s) => s.phase === 'inside_prison' && !done.has(s.number) && s.id !== opts.lastEventId
    );
    if (pool.length > 0) return pool[0];
    const fallback = PRISON_STORYLINES_35.filter((s) => s.phase === 'inside_prison' && s.id !== opts.lastEventId);
    return fallback.length > 0 ? fallback[Math.floor(Math.random() * fallback.length)] : null;
  }

  if (!opts.isExCon) return null;

  // Storyline #21 ("STEAL OR STARVE") triggers when an ex-con goes unemployed!
  if (!done.has(21) && opts.unemployedMonths >= 5) {
    return PRISON_STORYLINES_35.find((s) => s.number === 21) ?? null;
  }

  // First prioritize Coming Out stories (11-20) right after release
  const comingOutPool = PRISON_STORYLINES_35.filter(
    (s) => s.phase === 'coming_out' && !done.has(s.number) && s.id !== opts.lastEventId
  );
  if (comingOutPool.length > 0 && (!opts.backToCrimeActive || Math.random() < 0.65)) {
    return comingOutPool[0];
  }

  // Then Back To Crime Loop (22-35), holding #35 until at least 3 post-prison crime stories completed
  const crimePool = PRISON_STORYLINES_35.filter(
    (s) =>
      s.phase === 'back_to_crime' &&
      s.number >= 22 &&
      (s.number < 35 || opts.completedNumbers.filter((n) => n >= 21).length >= 3) &&
      !done.has(s.number) &&
      s.id !== opts.lastEventId
  );
  if (crimePool.length > 0) {
    return crimePool[0];
  }

  return null;
}

export function renderPrisonStoryDescription(
  story: PrisonStorylineDef,
  ctx: { playerGender: Gender; partnerName?: string | null }
): string {
  const oppositeGenderLabel = ctx.playerGender === 'Male' ? 'Woman' : 'Man';
  if (typeof story.description === 'function') {
    return story.description({
      playerGender: ctx.playerGender,
      partnerName: ctx.partnerName,
      oppositeGenderLabel,
    });
  }
  return story.description;
}
