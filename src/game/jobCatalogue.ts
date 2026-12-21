export interface JobNotificationEntry {
  id: string;
  jobId: string;
  jobTitle: string;
  title: string;
  text: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  moneyDelta?: number;
  happinessDelta?: number;
  healthDelta?: number;
  smartsDelta?: number;
}

export interface JobInteractionChoice {
  id: string;
  label: string;
  outcomeText: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  moneyDelta?: number;
  happinessDelta?: number;
  healthDelta?: number;
  smartsDelta?: number;
  looksDelta?: number;
  streetCredDelta?: number;
  copRisk?: number;
  copReason?: string;
}

export interface JobInteractionEntry {
  id: string;
  jobId: string;
  jobTitle: string;
  title: string;
  emoji: string;
  description: string;
  choices: JobInteractionChoice[];
}

// =========================================================================
// BATCH 1: 10 DISTINCT JOBS × (10 DISTINCT INTERACTIONS + 10 DISTINCT NOTIFICATIONS)
// REAL COUNT: 100 INTERACTIONS + 100 NOTIFICATIONS = 200 DISTINCT ITEMS
// =========================================================================

const BATCH_1_JOB_SEEDS: {
  jobId: string;
  jobTitle: string;
  emoji: string;
  notifications: [string, string, 'normal' | 'good' | 'bad' | 'milestone', number?][];
  interactions: {
    idSuffix: string;
    title: string;
    desc: string;
    c1: [string, string, 'normal' | 'good' | 'bad' | 'milestone', number?, number?, number?, number?]; // label, outcome, tone, money, happy, health, smarts
    c2: [string, string, 'normal' | 'good' | 'bad' | 'milestone', number?, number?, number?, number?];
    copRiskOnC1?: number;
  }[];
}[] = [
  // 1. PRIME-TIME / FILM ACTOR
  {
    jobId: 'soap_actor',
    jobTitle: 'Actor',
    emoji: '🎬',
    notifications: [
      ['Audition Callback', 'Casting directors in Auckland Park want you back for lead chemistry read! 🌟', 'milestone', 0],
      ['Viral Soapie Cliffhanger', 'Your dramatic slap scene hit #1 trending on SA Twitter all night! 📱', 'good', 2500],
      ['Brand Ambassador DM', 'A local sneaker brand wired R4,500 for an Instagram reel shoutout! 💰', 'good', 4500],
      ['SAFTA Red Carpet', 'Magazines listed you in Top 5 Best Dressed at Sun City! ✨', 'milestone', 0],
      ['04:30 Call Sheet', 'Brutal early winter call time on set for outdoor rain scenes 🥶', 'normal', 0],
      ['Royalty Cheque Arrived', 'Repeat broadcast royalties just dropped smoothly into your account! 💵', 'good', 3200],
      ['Paparazzi Outside Gym', 'Tabloid snapped you leaving gym looking slightly grumpy 📸', 'normal', 0],
      ['Table Read Cancelled', 'Load shedding hit set generators — unpaid day delay today 🕯️', 'bad', -500],
      ['Acting Coach Praise', 'Veteran SA actress pulled you aside calling you a natural! ❤️', 'good', 0],
      ['Streaming Deal Buzz', 'An international streaming producer asked for your showreel! 🌍', 'milestone', 5000],
    ],
    interactions: [
      {
        idSuffix: 'crying_scene', title: 'Emotional Monologue Take 7',
        desc: 'Director screams "GIVE ME REAL TEARS!" while 40 crew members stare silently in studio.',
        c1: ['Channel real heartbreak & nail it 😭', 'Boom mic operator wiped a tear — Standing ovation & R3,000 bonus!', 'milestone', 3000, 12, 0, 4],
        c2: ['Fake-yawn eyeing cue cards 😅', 'Director sighed and cut your scenes back slightly.', 'bad', 0, -8, 0, 0],
      },
      {
        idSuffix: 'stunt_staircase', title: 'Dangerous Rooftop Stunt',
        desc: 'Producer asks if you want to jump two metres onto cardboard boxes without waiting for the stunt double.',
        c1: ['Jump yourself for glory! 💥', 'Sprained your ankle badly, though director loved the raw grit!', 'bad', 1500, 4, -14, 0],
        c2: ['Insist on safety protocol & stunt pro 🛡️', 'Crew respected your professionalism — shoot ran safely!', 'good', 0, 4, 2, 4],
      },
      {
        idSuffix: 'diva_costar', title: 'Co-Star Refuses Lines',
        desc: 'Famous lead co-star changes your shared dialogue mid-take to hog all close-ups.',
        c1: ['Out-act them cold on camera 😎', 'Producers saw your sharp presence and doubled your screen time!', 'milestone', 2500, 10, 0, 4],
        c2: ['Storm to your trailer screaming 😡', 'Got warned by HR about set attitude!', 'bad', -800, -10, 0, 0],
      },
      {
        idSuffix: 'shady_sponsor', title: 'Sketchy Skin-Cream Promo',
        desc: 'An unapproved online hustle offers R6,000 to endorse dodgy weight-loss tea to your fans.',
        c1: ['Take the R6,000 cash grab 💸', 'Fans dragged you badly after stomach complaints hit TikTok!', 'bad', 6000, -16, 0, -4],
        c2: ['Decline & endorse legit SA youth brand 🌱', 'Reputation soared and bigger clean sponsor signed next week!', 'good', 3500, 12, 0, 5],
      },
      {
        idSuffix: 'improv_hit', title: 'Generator Flicker Ad-Lib',
        desc: 'Props phone rings during a serious wedding scene! Cameras are still rolling!',
        c1: ['Stay in character & weave it into line 🎭', 'Best comic moment of the season — viral clip!', 'milestone', 2000, 14, 0, 5],
        c2: ['Freeze & ruin the 6-minute shot 😬', 'Director rubbed temples calling break for 30 minutes.', 'bad', 0, -8, 0, 0],
      },
      {
        idSuffix: 'fan_mob', title: 'Mall Walk Fan Stampede',
        desc: 'Shoppers recognize your villain character in Checkers and start screaming your soap name!',
        c1: ['Sign autographs & take smiling selfies 📸', 'Sweet grandma bought your groceries calling you brilliant!', 'good', 400, 14, 0, 0],
        c2: ['Pull hoodie up & sprint exit 🏃', 'Tripped over a display stand on TikTok!', 'bad', 0, -6, -4, 0],
      },
      {
        idSuffix: 'contract_cut', title: 'Contract Renewal Squeeze',
        desc: 'Network accountants try offering 15% less per episode blaming budget cuts.',
        c1: ['Hire sharp agent & counter +25% ⚖️', 'Network folded cleanly and bumped your monthly fee!', 'milestone', 5000, 10, 0, 6],
        c2: ['Sign panic deal silently 😔', 'Underpaid all year watching co-stars earn double.', 'bad', -2000, -10, 0, 0],
      },
      {
        idSuffix: 'language_coach', title: 'Multi-Lingual Accent Role',
        desc: 'Netflix script demands switching seamlessly between isiZulu, Afrikaans, and English in one scene.',
        c1: ['Drill pronunciation 10 hours with coach 📚', 'Flawless delivery! Critics raved nationwide!', 'milestone', 3500, 12, 0, 8],
        c2: ['Wing the accents casually 😅', 'Twitter roasted your accent for three straight days!', 'bad', 0, -10, 0, 0],
      },
      {
        idSuffix: 'afterparty_trap', title: 'Wrap Party Open Bar',
        desc: 'Season finale wrap party flows till 4am while you have a morning commercial shoot at 7am.',
        c1: ['Partied till dawn slamming shots 🍾', 'Looked wrecked on camera next day and lost commercial fee!', 'bad', -2500, 4, -10, 0],
        c2: ['Mingle two hours & head home early 🚕', 'Fresh face crushed commercial shoot for R4,000!', 'good', 4000, 8, 4, 4],
      },
      {
        idSuffix: 'indie_short', title: 'Township Indie Passion Film',
        desc: 'Hungry young Soweto director asks you to headline a zero-budget short film on weekend.',
        c1: ['Act for free to help new talent ❤️', 'Film won Durban International Fest — massive prestige!', 'milestone', 1500, 18, 0, 4],
        c2: ['Demand R20k or walk away 💰', 'Lost out on an award-winning classic role.', 'normal', 0, -4, 0, 0],
      },
    ],
  },

  // 2. MUSICIAN (AMAPIANO / SA MUSIC)
  {
    jobId: 'amapiano_artist',
    jobTitle: 'Musician',
    emoji: '🎤',
    notifications: [
      ['Log Drum Banger Blows Up', 'Your latest groove chorus hit 250k TikTok dance challenges! 🔥', 'milestone', 6000],
      ['SAMRO Royalties Landed', 'Radio play on Metro FM & YFM paid out sweet royalties! 📻', 'good', 4200],
      ['Club Booking Cancelled', 'Promoter vanished before soundcheck — frustrating night 😤', 'bad', -600],
      ['Headline Gig Confirmed', 'Booked for huge weekend line-up in Pretoria & Durban! 🎶', 'milestone', 5000],
      ['Feature Verse Paid', 'Paid R3,500 upfront to drop 16 bars for an upcoming producer 💰', 'good', 3500],
      ['Laptop Hard-Drive Scare', 'Backed up unreleased beats just before studio power tripped! ⚡', 'normal', 0],
      ['Sold-Out Venue Roar', 'Crowd sang every single word back to you under stage lights ❤️', 'milestone', 3000],
      ['Voice Strain Warning', 'Too many back-to-back sets strained your throat — hot honey tea time 🍯', 'bad', 0],
      ['Spotify Playlist Cover', 'Global editorial playlist put your smiling face right on the cover! 🌍', 'milestone', 4500],
      ['Street Merch Sold Out', 'Hoodies & caps flew off tables outside Zone 6! 🧢', 'good', 2800],
    ],
    interactions: [
      {
        idSuffix: 'unpaid_promoter', title: 'Promoter Dodges Settlement',
        desc: '1:30am backstage — club is packed, yet sketchy promoter says "Sing first, I eWallet tomorrow."',
        c1: ['Refuse stage until full cash lands 💼', 'He panicked and counted R5,000 crisp notes into your hand!', 'milestone', 5000, 10, 0, 5],
        c2: ['Trust him & perform anyway 🎤', 'He blocked your WhatsApp at 4am!! Zero cents!', 'bad', -1500, -16, 0, 0],
      },
      {
        idSuffix: 'leak_snippet', title: 'Unreleased Banger Leaked',
        desc: 'Someone ripped your studio demo off a USB and people are sharing it everywhere!',
        c1: ['Master & drop official single tonight 🚀', 'Turned a leak into #1 Apple Music hit overnight!', 'milestone', 7000, 14, 0, 4],
        c2: ['Freeze releases sulking for months 😠', 'Hype died completely while clout faded.', 'bad', 0, -12, 0, 0],
      },
      {
        idSuffix: 'beef_diss', title: 'Rapper / DJ Diss Track',
        desc: 'A rival artist drops a freestyle taking shots at your vocals and upbringing.',
        c1: ['Respond with surgical studio hit 🔥', 'Earned huge respect & 40k streams overnight!', 'good', 3500, 10, 0, 4],
        c2: ['Pull up to his club throwing bottles 🍾', 'Security tackled both crews right into SAPS headlights!', 'bad', -1000, -10, -8, 0],
        copRiskOnC1: 0,
      },
      {
        idSuffix: 'label_advance', title: '360 Record Deal Temptation',
        desc: 'Shiny label boss lays R80,000 cash on table demanding 100% ownership of your masters forever.',
        c1: ['Walk away & stay independent distro 🧠', 'Kept 100% masters and built lasting wealth!', 'milestone', 6000, 12, 0, 8],
        c2: ['Grab fast money signing blind 💸', 'Locked into brutal contract recouping every cent!', 'bad', 15000, -10, 0, -5],
      },
      {
        idSuffix: 'sound_crash', title: 'Decks Died Mid-Chorus',
        desc: 'Stage power cuts silently right during the drop in front of 3,000 fans!',
        c1: ['Lead entire stadium acapella chant 🎶', 'Goosebumps!! Best live moment clip all year!', 'milestone', 3000, 18, 0, 4],
        c2: ['Curse sound guy & walk off stage 😡', 'Crowd booed loudly tossing plastic cups.', 'bad', -1200, -15, 0, 0],
      },
      {
        idSuffix: 'studio_marathon', title: '48-Hour Album Lock-In',
        desc: 'In the zone creating 6 beats straight — coffee & snacks only.',
        c1: ['Push smart breaks & craft masterpiece 🎹', 'Dropped your cleanest EP without burning out!', 'good', 4500, 10, 2, 4],
        c2: ['Binge energy drinks till heart races 😵', 'Collapsed outside booth paying R900 clinic bill!', 'bad', -900, -8, -14, 0],
      },
      {
        idSuffix: 'sample_clear', title: '1980s Mbaqanga Sample',
        desc: 'You chopped a legendary vintage guitar riff that sounds unreal.',
        c1: ['Pay fair royalty split to veteran family ❤️', 'Original legend praised you publicly on radio!', 'good', -1000, 16, 0, 5],
        c2: ['Drop uncleared hoping nobody notices 😬', 'Got sued immediately and song wiped off Spotify!', 'bad', -6000, -14, 0, 0],
      },
      {
        idSuffix: 'festival_helicopter', title: 'Double Booking Dash',
        desc: 'Gauteng gig finishes at 11pm and Mpumalanga festival headliner slot starts 12:30am.',
        c1: ['Pool transport cleanly & stay punctual 🚐', 'Nailed both stages collecting full double fees!', 'milestone', 8000, 10, -2, 4],
        c2: ['Party late at first club & miss second 🥂', 'Lost deposit & bruised reputation badly.', 'bad', -3000, -12, 0, 0],
      },
      {
        idSuffix: 'rookie_feature', title: 'Unknown Kid Sends Fire Hook',
        desc: 'A 17-year-old from Atteridgeville DMs an insane chorus recorded on earphones.',
        c1: ['Invite them studio & credit fairly 🌟', 'Song blew sky high and launched a new star!', 'milestone', 5500, 18, 0, 4],
        c2: ['Steal their melody uncredited 😈', 'Internet exposed screenshots instantly — massive backlash!', 'bad', -1500, -18, 0, 0],
      },
      {
        idSuffix: 'live_band', title: 'Tiny Desk / Live Band Invite',
        desc: 'Big acoustic showcase wants you performing stripped-down with live brass & percussion.',
        c1: ['Rehearse tightly with full band 🎺', 'Vocals stunned skeptics everywhere!', 'milestone', 4000, 16, 0, 6],
        c2: ['Lip-sync over MP3 track 😅', 'Crowd spotted dead mic instantly!', 'bad', 0, -14, 0, 0],
      },
    ],
  },

  // 3. MEDICAL DOCTOR
  {
    jobId: 'doctor',
    jobTitle: 'Doctor',
    emoji: '🩺',
    notifications: [
      ['Life Saved in Trauma', 'Pulled a multi-car crash victim back from the brink at 3am! ❤️', 'milestone', 0],
      ['24-Hour Call Survived', 'Slept 20 minutes on an office chair — fueled purely by black coffee ☕', 'bad', 0],
      ['Medical Board Commendation', 'Patient family wrote a glowing letter thanking your calm care! 🌟', 'good', 2500],
      ['Private Locum Shift Bonus', 'Covered weekend casualty in Pretoria East for extra R6,500! 💰', 'good', 6500],
      ['Stage 6 Backup Generator Win', 'Surgical theatre UPS held rock solid through a brutal operation ⚡', 'normal', 0],
      ['Flu Outbreak Rush', 'Saw 58 winter patients today — sanitized your hands 90 times 😷', 'normal', 0],
      ['Research Case Published', 'Your rare clinical case study got accepted in SA Medical Journal! 📚', 'milestone', 3000],
      ['Faulty Equipment Frustration', 'Ward blood pressure cuffs broke again causing delays 😤', 'bad', 0],
      ['Intern Mentorship Joy', 'Taught nervous interns their cleanest suturing technique yet 👨‍⚕️', 'good', 0],
      ['Specialist Fellowship Hint', 'Head of Surgery encouraged you to apply for fellowship next year! 🎓', 'milestone', 0],
    ],
    interactions: [
      {
        idSuffix: 'ambiguous_symptoms', title: '2am ICU Code Blue',
        desc: 'Monitor screeches as a post-op patient crashes rapidly with unusual symptoms.',
        c1: ['Run rapid differential & spot hidden clot 🧠', 'Caught pulmonary embolism in seconds — patient stabilized!', 'milestone', 3000, 16, 0, 8],
        c2: ['Guess routine painkillers blindly 😬', 'Scary near-miss forced Chief Consultant rescue!', 'bad', 0, -14, 0, -2],
      },
      {
        idSuffix: 'vip_queue_jump', title: 'VIP Politician Demands Skip',
        desc: 'Bodyguards push a minor bruised politician ahead of a bleeding child in emergency!',
        c1: ['Stand firm on strict medical triage 🛡️', 'Treated child first! Nurses applauded your courage!', 'milestone', 0, 16, 0, 4],
        c2: ['Fold under threats & bump VIP ahead 😔', 'Child suffered longer and guilt crushed your night.', 'bad', 1000, -18, 0, 0],
      },
      {
        idSuffix: 'pharma_bribe', title: 'Sketchy Pharma Kickback',
        desc: 'Rep slides VIP rugby tickets & cash envelope asking you to over-prescribe pricey pills.',
        c1: ['Report ethics breach immediately ⚖️', 'Hospital praised your spotless integrity!', 'good', 1500, 10, 0, 5],
        c2: ['Accept envelope & sign scripts 💸', 'Audit flagged abnormal prescriptions — severe reprimand!', 'bad', -4000, -15, 0, -4],
      },
      {
        idSuffix: 'burnout_weekend', title: 'Triple Shift Exhaustion',
        desc: 'Colleague fell sick leaving you eyed for 36 hours straight on ward.',
        c1: ['Take locum money cleanly after rest 💤', 'Protected patient safety and took paid cover smartly!', 'good', 3500, 6, 4, 3],
        c2: ['Push straight through hallucinating tired 😵', 'Made chart error and fainted in breakroom!', 'bad', 0, -10, -15, 0],
      },
      {
        idSuffix: 'needle_stick', title: 'Emergency Needle Prick',
        desc: 'Patient jerked violently during IV line insertion and pricked your gloved thumb!',
        c1: ['Follow full PEP clinic protocol immediately 🩺', 'All tests cleared negative — textbook safety!', 'good', 0, 4, 2, 4],
        c2: ['Shrug it off & skip reporting 🙄', 'Month of anxious stress before late check!', 'bad', 0, -12, -8, 0],
      },
      {
        idSuffix: 'uninsured_patient', title: 'Uninsured Grandma Needs Meds',
        desc: 'Pensioner cries at discharge because pharmacy ran out of her chronic heart drops.',
        c1: ['Pitch R400 & arrange clinic stock ❤️', 'She kissed your hand weeping tears of relief!', 'milestone', -400, 18, 0, 2],
        c2: ['Say "Next patient please" coldly 😐', 'Moved through queue faster feeling hollow.', 'normal', 0, -6, 0, 0],
      },
      {
        idSuffix: 'drunk_aggressive_er', title: 'Hostile Brawler in Casualty',
        desc: 'Irate patient hurls a metal stool past nurses screaming for instant stitches.',
        c1: ['Use calm de-escalation + hospital security 🛡️', 'Calmed room safely without injury!', 'good', 0, 8, 2, 5],
        c2: ['Shove him back aggressively 👊', 'SAPS & hospital inquiry opened instantly!', 'bad', -1000, -12, -8, 0],
      },
      {
        idSuffix: 'rural_outreach', title: 'Limpopo Mobile Clinic Drive',
        desc: 'Weekend charity medical camp invites doctors to run free screenings.',
        c1: ['Volunteer Saturday helping 90 patients 🚑', 'Most fulfilling weekend of your career!', 'milestone', 0, 20, 2, 5],
        c2: ['Stay home playing console 🎮', 'Missed a meaningful experience.', 'normal', 0, 2, 0, 0],
      },
      {
        idSuffix: 'fake_sick_note', title: 'Friend Begs Fake Sick Note',
        desc: 'Old mate offers R500 for backdated medical certificate so he avoids fraud hearing.',
        c1: ['Flatly refuse tampering HPCSA pad 🚫', 'Kept medical licence clean for life!', 'good', 0, 6, 0, 5],
        c2: ['Scribble fake diagnosis for R500 💸', 'HR verified date — HPCSA disciplinary fine!', 'bad', -5000, -18, 0, -4],
      },
      {
        idSuffix: 'surgical_breakthrough', title: 'Innovative Low-Cost Splint',
        desc: 'Your improvised splint technique cuts emergency orthopaedics wait times in half.',
        c1: ['Share training guide across Gauteng wards 📋', 'Adopted province-wide with R4,000 innovation prize!', 'milestone', 4000, 15, 0, 7],
        c2: ['Keep trick quietly to yourself 🤐', 'Good local help, missed bigger impact.', 'normal', 0, 2, 0, 2],
      },
    ],
  },

  // 4. POLICE OFFICER (SAPS)
  {
    jobId: 'police_officer',
    jobTitle: 'Police Officer',
    emoji: '🚓',
    notifications: [
      ['Hijacked Car Recovered', 'Tracked tracker signal into warehouse and returned family Toyota Hilux! 🚙', 'milestone', 2000],
      ['Quiet Night Patrol', 'Six hours patrolling Hatfield streets without a single brick thrown 🌙', 'normal', 0],
      ['Court Testimony Nailed', 'Your sharp pocketbook notes put a serial robber behind bars! ⚖️', 'good', 0],
      ['Long Roadblock Shift', 'Stood 9 hours in winter wind checking licences on N4 🥶', 'bad', 0],
      ['Community Thank You', 'Primary school kids waved cheering when your patrol van drove past ❤️', 'good', 0],
      ['Overtime Allowance Paid', 'Election & festive patrol overtime landed fat on payslip! 💰', 'good', 3500],
      ['Patrol Tyre Blowout', 'Chased a fleeing suspect straight over a giant Mamelodi pothole 💥', 'bad', 0],
      ['Commendation Medal', 'Station Commander praised your calm hostage negotiation! 🏅', 'milestone', 2500],
      ['Missing Child Reunited', 'Found scared lost 6-year-old outside mall and got them home safely 👨‍👧', 'milestone', 0],
      ['Dockets Piling High', '32 case dockets still waiting on your metal desk for statements 📁', 'normal', 0],
    ],
    interactions: [
      {
        idSuffix: 'bribe_driver', title: 'Speeder Offers Cooldrink Money',
        desc: 'Tinted sports sedan caught at 155km/h slides a crisp R1,000 inside their licence folder.',
        c1: ['Handcuff for bribery + issue full fine ⚖️', 'Sergeant witnessed it — integrity promotion track!', 'milestone', 2000, 10, 0, 4],
        c2: ['Pocket the R1,000 looking away 💸', 'Anti-Corruption sting team filmed the dashcam!!', 'bad', -4000, -18, 0, -4],
      },
      {
        idSuffix: 'domestic_callout', title: 'Heated Family Disturbance',
        desc: 'Neighbours called 10111 over loud screaming behind a locked gate.',
        c1: ['Listen carefully, separate safely & follow law 🛡️', 'Resolved safely and protected vulnerable victim ❤️', 'good', 0, 10, 0, 4],
        c2: ['Mock them & drive off fast 🚓', 'Complaint filed at IPID station desk!', 'bad', -1000, -10, 0, 0],
      },
      {
        idSuffix: 'corner_suspect', title: 'Foot Chase Through Alley',
        desc: 'Phone snatcher bolts over two corrugated fences into dark alleyways!',
        c1: ['Vault fences & tackle cleanly into cuffs 🏃', 'Phone returned to crying nurse! Hero commendation!', 'milestone', 1500, 14, -4, 3],
        c2: ['Watch from patrol van drinking tea ☕', 'Victim posted video of idle van online!', 'bad', 0, -12, 0, 0],
      },
      {
        idSuffix: 'evidence_cash', title: 'Unlogged Cash at Scene',
        desc: 'During a raid on empty building, you spot R8,000 loose on a dusty mattress.',
        c1: ['Bag, seal & log every single rand on SAP13 📋', 'Clean audit score + unit trust sky-high!', 'good', 1000, 8, 0, 4],
        c2: ['Slip half into your tactical boot 💸', 'Forensic inventory mismatch triggered investigation!', 'bad', -4500, -16, 0, -4],
      },
      {
        idSuffix: 'crowd_protest', title: 'Service Delivery Barricade',
        desc: 'Frustrated residents burning tyres demand ward councillor fix 4-day water outage.',
        c1: ['Open dialogue peacefully with elders 🤝', 'Road cleared safely without a single shot fired!', 'milestone', 0, 14, 2, 6],
        c2: ['Charge in firing stun grenades blind 💥', 'Chaos wounded innocent bystanders & sparked uproar!', 'bad', 0, -16, -10, 0],
      },
      {
        idSuffix: 'partner_slack', title: 'Partner Sleeps on Graveyard Shift',
        desc: '3am patrol — your partner leans seat flat snoring right near a robbery hotspot.',
        c1: ['Wake him calmly & stay vigilant together 👀', 'Intercepted break-in squad right at corner garage!', 'good', 1800, 8, 0, 3],
        c2: ['Pull van behind bushes & nap too 😴', 'Armed robbery happened 100m away while you slept!', 'bad', -1500, -12, 0, 0],
      },
      {
        idSuffix: 'youth_diversion', title: '13-Year-Old Caught Shoplifting Bread',
        desc: 'Skinny barefoot boy caught hiding two loaves of brown bread under his jersey.',
        c1: ['Buy food, call social worker & guide family ❤️', 'Mama wept blessing you for mercy & wise care!', 'milestone', -150, 18, 0, 3],
        c2: ['Lock him in adult holding cells harsh ⛓️', 'Brutalized a hungry kid needlessly.', 'bad', 0, -14, 0, 0],
      },
      {
        idSuffix: 'stolen_cables', title: 'Copper Syndicate Tip-Off',
        desc: 'Anonymous informer phones location of huge underground cable chopping yard.',
        c1: ['Coordinate backup & raid properly 🚨', 'Massive R2M network bust! Bonus cheque incoming!', 'milestone', 4500, 14, 0, 5],
        c2: ['Storm in solo unannounced 🤠', 'Ambushed in dark yard — took heavy blows!', 'bad', 0, -10, -22, 0],
      },
      {
        idSuffix: 'k9_training', title: 'Tactical K9 Unit Trial',
        desc: 'SAPS K9 handler offers intense 2-week night fitness & tracking selection.',
        c1: ['Grind trails & qualify with partner dog 🐕', 'Top-tier unit qualification unlocked!', 'good', 2000, 12, 6, 4],
        c2: ['Skip training for weekend chill 🛋️', 'Missed rare career specialization.', 'normal', 0, 2, 0, 0],
      },
      {
        idSuffix: 'courthouse_lost_docket', title: 'Key Witness Scared to Testify',
        desc: 'Witness phones trembling because gang cousins are glaring in the court corridor.',
        c1: ['Escort discreetly via witness protection room 🛡️', 'Testified safely & gang boss got 15 years!', 'milestone', 2000, 14, 0, 5],
        c2: ['Tell witness "Just walk fast" 😬', 'Witness bolted and case collapsed!', 'bad', 0, -14, 0, 0],
      },
    ],
  },

  // 5. SOFTWARE DEVELOPER
  {
    jobId: 'software_dev',
    jobTitle: 'Software Developer',
    emoji: '💻',
    notifications: [
      ['Zero-Bug Payday Deploy', 'Payment gateway handled 200k end-of-month salaries without flinching! 🚀', 'milestone', 4000],
      ['Stage 6 Inverter Hero', 'Kept standup running smoothly during 4-hour blackout on lithium UPS ⚡', 'good', 0],
      ['Git Merge Conflict Hell', 'Fourteen devs edited auth.ts on the exact same Friday afternoon 😵', 'bad', 0],
      ['Dollar Remote Freelance Gig', 'Fixed an overseas startup bug on weekend for extra R5,500! 💰', 'good', 5500],
      ['Production DB Scare', 'Caught missing WHERE clause 1 second before pressing Enter!! 😅', 'normal', 0],
      ['Tech Lead Praise', 'Your clean TypeScript refactor cut page load speed by 65%! ✨', 'milestone', 2500],
      ['Chair Posture Reality Check', 'Lower back reminded you you haven’t stretched since 9am 🪑', 'bad', 0],
      ['AI Hackathon Win', 'Team built an isiZulu voice assistant prototype winning R6,000! 🏆', 'milestone', 6000],
      ['Recruiter Flooded LinkedIn', 'Six fintech firms sliding in asking your salary expectations 💼', 'good', 0],
      ['Fibre Cut in Estate', 'Hotspotting entire Docker build off 4G prepaid data 📱', 'bad', -400],
    ],
    interactions: [
      {
        idSuffix: 'friday_deploy', title: 'Friday 4:45pm Hotfix Push',
        desc: 'Manager whispers "Just push this quick payment tweak live before weekend, no tests needed."',
        c1: ['Insist on staging tests & rollback guard 🧠', 'Caught critical tax calculation bug — saved millions!', 'milestone', 3500, 12, 0, 6],
        c2: ['YOLO push straight to main 💥', 'Checkout crashed nationwide at 5:15pm — brutal Saturday war room!', 'bad', -1500, -18, -4, 0],
      },
      {
        idSuffix: 'phishing_audit', title: 'Suspicious Admin API Key',
        desc: 'You spot a hardcoded secret key sitting inside a public repo pull request.',
        c1: ['Rotate keys immediately & patch CI check 🔐', 'Prevented catastrophic data breach! CTO stunned!', 'milestone', 5000, 14, 0, 7],
        c2: ['Leave comment "Fix later" 🙄', 'Bots scraped key in 10 minutes costing R40k cloud bill!', 'bad', -3000, -16, 0, -3],
      },
      {
        idSuffix: 'junior_stuck', title: 'Junior Dev Panicking',
        desc: 'New intern broke local build before demo and looks ready to cry.',
        c1: ['Pair-program 40 mins & teach cleanly 🤝', 'Intern nailed demo and became your fiercely loyal teammate!', 'good', 1000, 14, 0, 4],
        c2: ['Mock their code in public Slack 😒', 'HR pulled you into tense culture meeting!', 'bad', 0, -10, 0, 0],
      },
      {
        idSuffix: 'remote_double_job', title: 'Secret Overseas Contract',
        desc: 'London startup offers R12,000 side sprint overlapping slightly with SA office hours.',
        c1: ['Do honestly strictly after 5pm & weekends 💪', 'Cleared clean extra R12,000 ethically!', 'milestone', 12000, 10, -4, 5],
        c2: ['Double-book overlapping Zoom calls 😬', 'Unmuted wrong mic during SA review — fired warning!', 'bad', -4000, -16, 0, 0],
      },
      {
        idSuffix: 'legacy_spaghetti', title: '12-Year-Old Legacy Code',
        desc: 'Nobody dares touch a fragile 5,000-line PHP file running payroll.',
        c1: ['Write characterization tests & modernize safely 📚', 'Cut bug rate by 90% and earned bonus!', 'milestone', 4500, 12, 0, 8],
        c2: ['Rewrite everything blindly overnight 🤯', 'Half the system went down Monday morning!', 'bad', -2000, -14, 0, 0],
      },
      {
        idSuffix: 'toxic_deadline', title: 'Unrealistic Client Scope Creep',
        desc: 'Sales promised a full mobile app in 6 days without consulting devs.',
        c1: ['Present crisp phased roadmap & MVP scope 📊', 'Client loved transparent plan and extended deadline!', 'good', 2000, 10, 2, 5],
        c2: ['Nod silently & sleep 3 hours all week 😵', 'Exhausted burnout yielded buggy screens.', 'bad', 0, -12, -12, 0],
      },
      {
        idSuffix: 'open_source_fix', title: 'Mzansi Open-Source Library',
        desc: 'Local payment SDK crashes on Capitec Pay callbacks; 500 SA devs are stuck.',
        c1: ['Submit clean PR fix overnight 🛠️', 'Became legend in SA dev community & job offers flew!', 'milestone', 3000, 16, 0, 6],
        c2: ['Fork privately & gatekeep it 🤐', 'Missed big community prestige.', 'normal', 0, 0, 0, 2],
      },
      {
        idSuffix: 'office_coffee_war', title: 'Menlyn Office Espresso Machine',
        desc: 'Executive assistant asks who keeps breaking the R40,000 bean grinder.',
        c1: ['Clean filter & write cute usage sticky note ☕', 'Office crowned you MVP of Floor 4!', 'good', 500, 8, 2, 2],
        c2: ['Blame QA team openly 🤥', 'Awkward coffee tension all week.', 'bad', 0, -6, 0, 0],
      },
      {
        idSuffix: 'cloud_cost_spike', title: 'Infinite Loop Cloud Bill',
        desc: 'AWS/GCP Lambda bug spun 800,000 loops overnight costing R2,500/hour!',
        c1: ['Trace log metric & kill loop in 4 minutes ⚡', 'Saved company fortune — earned instant R3,500 spot award!', 'milestone', 3500, 12, 0, 6],
        c2: ['Mute email alerts till Monday 😱', 'Finance freaked out at Monday R90k invoice!', 'bad', -2000, -16, 0, 0],
      },
      {
        idSuffix: 'tech_conference', title: 'DevConf Sandton Speaker',
        desc: 'Organizers invite you to speak 30 mins about building offline-first Mzansi apps.',
        c1: ['Prep live demo & kill keynote stage! 🎤', 'Standing ovation + R4,000 honorarium!', 'milestone', 4000, 18, 0, 6],
        c2: ['Read wall-of-text slides monotone 😴', 'Crowd checked phones halfway through.', 'bad', 0, -8, 0, 0],
      },
    ],
  },

  // 6. AUTO MECHANIC
  {
    jobId: 'mechanic',
    jobTitle: 'Mechanic',
    emoji: '🔧',
    notifications: [
      ['Citi Golf Purring Like New', 'Tuned carburettor cleanly — owner tipped R400 smiling ear-to-ear! 🚗', 'good', 400],
      ['Weekend Private Jobs Boomed', 'Serviced three neighbour Polos on Saturday for clean cash! 💰', 'good', 2400],
      ['Snapped Exhaust Stud Nightmare', 'Spent 4 hours drilling a rusted bolt out in freezing garage wind 😤', 'bad', 0],
      ['Diagnostic Genius Spot', 'Found sneaky vacuum leak two dealerships couldn’t crack! 🧠', 'milestone', 1800],
      ['Quantum Fleet Contract', 'Taxi owner brought 5 Quantums in for monthly pads & oil! 🚐', 'milestone', 3500],
      ['Oil Filter Shower', 'Hot black sump oil splashed straight onto your clean overalls 🛢️', 'normal', 0],
      ['Hydraulics Lift Jammed', 'Workshop lift stuck halfway up during Stage 6 blackout ⚡', 'bad', 0],
      ['Apprentice Thanked You', 'Young trainee passed Trade Test cleanly after your coaching! 🎓', 'good', 0],
      ['Turbo Rebuild Masterclass', 'Flawless boost on Golf GTI test lap around block! 🏎️', 'milestone', 2200],
      ['10mm Socket Missing Again', 'Entire toolbox searched twice — 10mm vanished into parallel universe 🔧', 'normal', 0],
    ],
    interactions: [
      {
        idSuffix: 'fake_fault_upsell', title: 'Manager Pushes Fake Repairs',
        desc: 'Boss whispers: "Tell that auntie her whole gearbox needs replacing for R9,000 — it’s just a R150 cable."',
        c1: ['Fix the R150 cable honestly ❤️', 'Auntie burst crying grateful — sent 12 referrals straight to YOU!', 'milestone', 2500, 16, 0, 4],
        c2: ['Lie to scam her R9,000 💸', 'Motor Ombud inspected car & slammed shop!', 'bad', -2500, -16, 0, 0],
      },
      {
        idSuffix: 'stolen_vin_golf', title: 'Dodgy Tampered Engine Number',
        desc: 'Customer brings a slick Polo with scratched-out VIN offering R3,000 cash quick respray.',
        c1: ['Refuse hot stolen vehicle immediately 🚫', 'SAPS raided down the street hour later — stayed spotless!', 'good', 0, 8, 0, 6],
        c2: ['Take R3,000 & grind VIN smooth 😈', 'Hawks detectives cuffed workshop staff!', 'bad', 3000, -14, 0, 0],
        copRiskOnC1: 0,
      },
      {
        idSuffix: 'brake_shortcut', title: 'Worn Brake Pads Rush',
        desc: 'Taxi driver begs you reuse cracked brake pads so he makes afternoon rank queue.',
        c1: ['Refuse unsafe brakes & fit proper set 🛡️', 'Saved dozens of passengers on steep Pretoria hill!', 'good', 900, 12, 0, 4],
        c2: ['Send him out on metal-to-metal brakes 😬', 'Taxi clipped wall down street — huge liability!', 'bad', -3000, -18, 0, 0],
      },
      {
        idSuffix: 'hydraulic_jack_slip', title: 'Unstable Jack Stand Check',
        desc: 'Apprentice crawls underneath 2-ton bakkie without sliding solid axle stands under!',
        c1: ['Yank apprentice clear & lock stands first! 🦺', 'Hydraulic seal leaked 2 mins later — literally saved a life!', 'milestone', 1200, 18, 0, 5],
        c2: ['Leave him rushing to finish ⏰', 'Bakkie dropped inches away breaking his wrist!', 'bad', -1500, -18, -6, 0],
      },
      {
        idSuffix: 'classic_bmw_e30', title: 'Collector E30 Restoration',
        desc: 'Collector brings a pristine 1991 BMW 325iS needing rare idle tuning.',
        c1: ['Dial timing smoothly by ear & gauge 🎯', 'Ran crisp as showroom 1991! R4,500 tip!', 'milestone', 4500, 16, 0, 6],
        c2: ['Rev cold engine hard to show off 💥', 'Blew head gasket spitting steam everywhere!', 'bad', -3500, -16, 0, 0],
      },
      {
        idSuffix: 'roadside_breakdown', title: 'Late Night N1 Family Stranded',
        desc: 'Family with toddler broke down on highway shoulder at 9pm — snapped fan belt.',
        c1: ['Drive out 20 mins with spare belt 🔧', 'Father paid R1,200 weeping thanks on highway!', 'milestone', 1200, 18, 0, 3],
        c2: ['Turn phone off watching Netflix 📺', 'Quiet night, missed kind hero moment.', 'normal', 0, 0, 0, 0],
      },
      {
        idSuffix: 'battery_spark', title: 'Acid Battery Short Near Fuel',
        desc: 'Spanner drops near petrol lines while engine bay smells strong of fumes.',
        c1: ['Disconnect negative terminal safely first 🔋', 'Textbook safe repair in 15 mins flat!', 'good', 400, 6, 2, 4],
        c2: ['Ignore smell & crank starter 💥', 'Flash fire singed your eyebrows badly!', 'bad', -800, -12, -16, 0],
      },
      {
        idSuffix: 'scrap_goldmine', title: 'Closed Garage Auction',
        desc: 'Retiring mechanic sells R12,000 worth of Snap-on tools for R3,000 cash today.',
        c1: ['Invest R3,000 in pro toolkit 🧰', 'Work speed doubled — earning extra R3k/month!', 'milestone', 3500, 14, 0, 5],
        c2: ['Blow R3,000 at weekend club 🍾', 'Still borrowing rusty spanners Monday!', 'bad', -3000, -4, 0, 0],
      },
      {
        idSuffix: 'angry_tuner', title: 'Client Blames Own Blown Turbo',
        desc: 'Guy raced his car dry of oil then storms workshop shouting you ruined his engine.',
        c1: ['Show dry dipstick photos calmly 📸', 'Insurance backed your spotless log — cleared completely!', 'good', 800, 8, 0, 4],
        c2: ['Swing torque wrench at him 🤬', 'Garage fight brought SAPS sirens instantly!', 'bad', -1200, -12, -10, 0],
      },
      {
        idSuffix: 'solar_ev_training', title: 'Hybrid & EV Battery Course',
        desc: 'Workshop offers Saturday training on high-voltage hybrid & electric vehicles.',
        c1: ['Attend & master EV systems ⚡', 'Only EV tech in town — salary bump + tips!', 'milestone', 3000, 10, 0, 8],
        c2: ['Say "Real cars only burn petrol" 😂', 'Left behind as new models roll in.', 'normal', 0, 0, 0, -2],
      },
    ],
  },

  // 7. TAXI DRIVER
  {
    jobId: 'taxi_driver',
    jobTitle: 'Taxi Driver',
    emoji: '🚐',
    notifications: [
      ['Non-Stop Rank Trips', 'Six packed trips before noon — cash bag jingling heavy! 💰', 'good', 2200],
      ['Passenger Returned Wallet', 'Spotted dropped R2,000 wallet on back row & chased owner — got R400 reward! ❤️', 'milestone', 400],
      ['Traffic Cop Pull-Over', 'Metro officer checked fire extinguisher & triangle cleanly — zero fine ✅', 'normal', 0],
      ['Quantum Diesel Price Bite', 'Fill-up at Engen took a huge chunk out of Friday takings ⛽', 'bad', -800],
      ['Hero During Rainstorm', 'Delivered elderly passengers straight to their muddy gates carefully 🌧️', 'good', 300],
      ['Side Mirror Clipped', 'Narrow CBD gap clipped passenger mirror against a bus 💥', 'bad', -600],
      ['Special Airport Charter', 'Hired whole Quantum for church choir trip to Rustenburg! 🎶', 'milestone', 3800],
      ['Smooth Hand Signals Champion', 'Commuters praised your zero-drama, comfy driving all week 🙌', 'good', 250],
      ['Speed Hump Scrape', 'Missed un-painted speed bump in Atteridgeville — passengers bounced! 😅', 'normal', 0],
      ['Owner Gave Weekend Car Keys', 'Boss trusts your Quantum maintenance so much you keep extra share! 🔑', 'milestone', 1800],
    ],
    interactions: [
      {
        idSuffix: 'front_seat_maths', title: 'Short Change Chaos at 100km/h',
        desc: 'Back seat passes R200 note for 7 different stops yelling different destinations at once!',
        c1: ['Stay calm, calculate sharp & pull over safely 🧠', 'Every cent matched! Commuters cheered your wizard maths!', 'good', 600, 12, 0, 5],
        c2: ['Curse whole taxi & drop everyone early 😡', 'Rank chairman fined your route slot R500!', 'bad', -500, -12, 0, 0],
      },
      {
        idSuffix: 'pavement_shortcut', title: '1-Hour Traffic Standstill',
        desc: 'Gridlock on R55 — other drivers mount dusty pavement kicking up rocks.',
        c1: ['Wait patiently in lane playing cool jams 🎶', 'Metro cops hiding ahead busted every pavement jumper!', 'good', 400, 10, 0, 5],
        c2: ['Blast horn mounting curb past bus 🚐', 'Instant R1,500 Metro fine + impounded disc!', 'bad', -1500, -14, 0, 0],
      },
      {
        idSuffix: 'pregnant_emergency', title: 'Passenger Goes Into Labour!',
        desc: 'Mid-trip to CBD, woman on middle bench shouts "My water just broke!!"',
        c1: ['Hazards on straight to Kalafong maternity ER! 🏥', 'Baby delivered safely!! Whole rank hailed you hero & radio interviewed you!', 'milestone', 2000, 22, 0, 4],
        c2: ['Tell her get off at spaza shop 😱', 'Backlash got you suspended from rank for a month!', 'bad', -2000, -20, 0, 0],
      },
      {
        idSuffix: 'rank_fight_overcharge', title: 'Drunk Refuses R25 Fare',
        desc: 'Big passenger wakes up at last stop claiming he already paid twice.',
        c1: ['Ask fellow passengers politely to confirm 🤝', 'Other commuters backed you and he paid up sheepishly!', 'good', 100, 8, 0, 4],
        c2: ['Grab tyre lever swinging outside door 😡', 'Brawl erupted right next to SAPS van!', 'bad', -600, -10, -10, 0],
      },
      {
        idSuffix: 'bald_tyre_rain', title: 'Smooth Back Tyres Before Storm',
        desc: 'Back right tyre threads are showing white wires just as dark hail clouds gather.',
        c1: ['Pause 1 trip & fit safe R850 tyre immediately 🔧', 'Braked safely past jackknifed truck in pouring rain!', 'good', -850, 8, 4, 6],
        c2: ['Keep pushing till nightfall 🌧️', 'Hydroplaned into barrier — hospital + huge repair bill!', 'bad', -2500, -16, -20, 0],
      },
      {
        idSuffix: 'forgotten_laptop_bag', title: 'Student Left Laptop Bag!',
        desc: 'At 7pm depot sweep, you find a backpack holding a MacBook and student ID.',
        c1: ['Drive back 15 mins to return directly ❤️', 'Grateful parents cried and handed R1,500 reward!', 'milestone', 1500, 18, 0, 3],
        c2: ['Sell laptop quick on street corner 💰', 'Find-My pinged cops right to your taxi number!', 'bad', 1200, -16, 0, 0],
      },
      {
        idSuffix: 'route_turf_threat', title: 'Rival Association Threat',
        desc: 'Unfamiliar men tap your window warning "Don’t pick up outside Mall gate anymore."',
        c1: ['Report straight to your Association Exco safely 📋', 'Marshals settled border peacefully without shooting!', 'good', 300, 6, 0, 6],
        c2: ['Rev engine swearing back at them 🤬', 'Stones cracked your windshield outside rank!', 'bad', -1800, -14, -8, 0],
      },
      {
        idSuffix: 'fuel_siphon_tempt', title: 'Dodgy Cheap Diesel Drum',
        desc: 'Guy behind scrapyard sells 40L "pure diesel" at half garage price.',
        c1: ['Stick strictly to clean garage pumps ⛽', 'Engine purred 300,000km cleanly!', 'good', -300, 4, 0, 5],
        c2: ['Pour sketchy paraffin-mix into tank 💀', 'Injectors seized up for R7,000!', 'bad', -4000, -16, 0, 0],
      },
      {
        idSuffix: 'granny_groceries', title: 'Granny With 6 Heavy Bags',
        desc: 'Old gogo struggles lifting 10kg maize meal and potatoes onto step.',
        c1: ['Hop out, load bags neatly & drop at gate ❤️', 'Blessings rained all day — busiest profitable shift ever!', 'milestone', 1400, 16, 2, 2],
        c2: ['Tap impatiently on steering wheel 😒', 'Passengers tutted quietly entire ride.', 'normal', 0, -6, 0, 0],
      },
      {
        idSuffix: 'buy_own_taxi_save', title: 'Second-Hand Taxi Deposit Tip',
        desc: 'Boss offers his well-kept spare Quantum if you put down R4,000 savings this quarter.',
        c1: ['Lock discipline & pay starter deposit 💰', 'Built equity towards owning your own taxi!', 'milestone', 2500, 14, 0, 6],
        c2: ['Spend stack at tavern weekends 🍺', 'Still driving for wages five years later.', 'bad', -1000, -8, 0, 0],
      },
    ],
  },

  // 8. CASHIER / RETAIL
  {
    jobId: 'cashier',
    jobTitle: 'Cashier',
    emoji: '🛒',
    notifications: [
      ['Zero Till Discrepancy Month', 'Checkers manager awarded you Employee of the Month voucher! 🏆', 'milestone', 800],
      ['Nice Customer Tip', 'Tourist thanked your warm SA smile with crisp R200 tip! 😊', 'good', 200],
      ['Broken Barcode Scanner', 'Had to punch 19-digit codes manually all rush hour ⌨️', 'bad', 0],
      ['Sixty60 Packing Record', 'Packed 40 orders in 2 hours cleanly without breaking one egg 🥚', 'good', 450],
      ['Black Friday Queue Blitz', 'Feet aching bad after 9 straight hours standing behind register 🦶', 'bad', -0],
      ['Caught Fake R200 Note', 'Spotted blurry watermark instantly — security praised eagle eyes! 💵', 'milestone', 500],
      ['Friendly Co-Worker Swap', 'Swapped shift smoothly so you caught Sunday family braai ❤️', 'good', 0],
      ['Milk Spill Cleanup', 'Toddler dropped 2L milk right at till 4 sliding past aisles 🥛', 'normal', 0],
      ['Supervisor Training Invite', 'Manager asked if you want Head Cashier training next month! 📈', 'milestone', 0],
      ['Card Machine Timeout', 'Bank network hung for 20 minutes with angry trolley queue 😬', 'bad', 0],
    ],
    interactions: [
      {
        idSuffix: 'fake_r200_note', title: 'Dodgy Smooth-Paper R200',
        desc: 'Nervous customer slides a slightly waxy R200 note to pay for a R12 gum!',
        c1: ['Hold under UV light & call supervisor calmly 🔍', 'Saved till from counterfeit scam — R500 security bonus!', 'milestone', 500, 12, 0, 5],
        c2: ['Accept fast without checking 💵', 'Till counted R200 short — docked from wages!', 'bad', -200, -10, 0, 0],
      },
      {
        idSuffix: 'angry_voucher_lady', title: 'Screaming Expired Coupon Karen',
        desc: 'Shopper throws expired bread voucher shouting "I know the CEO, fire this idiot!"',
        c1: ['Stay ice-cool smiling & call floor manager 😌', 'Manager kicked her out and praised your grace!', 'good', 300, 10, 0, 4],
        c2: ['Throw receipt back yelling louder 🤬', 'Issued final written disciplinary warning!', 'bad', -300, -14, 0, 0],
      },
      {
        idSuffix: 'hungry_elder_short', title: 'Pensioner R35 Short for Maize',
        desc: 'Elderly mkhulu fumbles empty coin pouch looking embarrassed holding R120 groceries.',
        c1: ['Tap R35 from your own pocket quietly ❤️', 'He whispered deep blessings — customer behind tipped you R150!', 'milestone', 115, 18, 0, 2],
        c2: ['Hold up queue yelling "REMOVE ITEMS!" 📢', 'Whole aisle glared awkwardly.', 'bad', 0, -8, 0, 0],
      },
      {
        idSuffix: 'friend_free_scan', title: 'Buddy Wants Free Steak Skip-Scan',
        desc: 'High school mate winks sliding R600 steak pack past scanner: "Pretend it beeped, bro."',
        c1: ['Scan every item honestly: "Cameras watch till 4" 📹', 'Loss prevention actually WAS testing till 4 — promoted!', 'milestone', 1200, 12, 0, 5],
        c2: ['Wave steak straight into bag 😬', 'Caught on overhead dome camera & fired!', 'bad', -800, -16, 0, -4],
      },
      {
        idSuffix: 'leftover_rotisserie', title: 'Closing-Time Bakery Markdowns',
        desc: 'Bakery throws crisp warm chicken & rolls 70% off at 7:45pm close.',
        c1: ['Grab R40 supper pack legitimately 🍗', 'Saved R200 groceries this week cleanly!', 'good', 150, 8, 2, 2],
        c2: ['Stuff unpaid rolls inside locker 🥐', 'Routine bag check at exit busted you!', 'bad', -500, -14, 0, 0],
      },
      {
        idSuffix: 'broken_glass_baby', title: 'Shattered Pickle Jar Hazard',
        desc: 'Jars smashed right before rush hour — slippery vinegar + sharp glass everywhere.',
        c1: ['Drop yellow wet-floor cone & guard till cleaner arrives ⚠️', 'Zero customer slips — clean store record!', 'good', 200, 6, 2, 4],
        c2: ['Ignore & keep scanning fast 🙄', 'Man slipped badly — massive corporate headache!', 'bad', 0, -10, 0, 0],
      },
      {
        idSuffix: 'overpaid_e_wallet', title: 'Extra R500 Found Under Drawer',
        desc: 'Lifting plastic till tray, you spot an uncounted R500 tucked underneath.',
        c1: ['Hand straight into safe count with slip 📋', 'Cashier trust score 100% — promoted keyholder!', 'milestone', 1000, 12, 0, 4],
        c2: ['Stuff R500 in sock discreetly 💵', 'End-of-day variance triggered camera playback!', 'bad', -900, -16, 0, -4],
      },
      {
        idSuffix: 'rush_bag_help', title: 'Sixty60 Driver Waiting Urgent',
        desc: 'Delivery driver stands desperate while 2 lanes broke down.',
        c1: ['Organize fast relay bagging neatly 📦', 'Beat dispatch SLA — extra shift bonus!', 'good', 400, 10, 0, 3],
        c2: ['Work extra slow staring at clock 🐢', 'Lost overtime shift eligibility.', 'bad', 0, -6, 0, 0],
      },
      {
        idSuffix: 'register_freeze', title: 'POS System Froze Mid-Card Tap',
        desc: 'Customer claims bank SMS went through while till says "DECLINED"!',
        c1: ['Print receipt log & wait calm 3-min manager void 🧾', 'Avoided double-charge chaos cleanly!', 'good', 150, 6, 0, 5],
        c2: ['Wave trolley out hoping bank catches up 😬', 'Till R900 short at closing!!', 'bad', -900, -14, 0, 0],
      },
      {
        idSuffix: 'stock_inventory', title: 'Night Stocktake Overtime',
        desc: 'Manager needs reliable staff from 9pm to 2am counting aisles for R550 bonus.',
        c1: ['Coffee up & count spot-on 🔢', 'Zero variance + R550 clean pocket cash!', 'good', 550, 6, -2, 4],
        c2: ['Skip for late party 🍺', 'Blew R400 instead of earning R550.', 'normal', -200, 2, 0, 0],
      },
    ],
  },

  // 9. GAME RANGER / FARMER (AGRICULTURE)
  {
    jobId: 'game_ranger',
    jobTitle: 'Game Ranger',
    emoji: '🦁',
    notifications: [
      ['Black Rhino Sighted Healthy', 'Spotted newborn calf trotting behind mom safely at dawn! 🦏', 'milestone', 0],
      ['Dollar Tip From Guests', 'Overseas guests loved your bush breakfast story and tipped R2,800! 💵', 'good', 2800],
      ['Leopard Tracked in Marula', 'Found resting male leopard draped cleanly along sunset branches 🐆', 'milestone', 0],
      ['Stuck Land Cruiser in Mud', 'Spent two hours winching 4x4 out of Limpopo riverbed after storm 🌧️', 'bad', 0],
      ['Snare Wire Patrol Clear', 'Removed 14 wire snares before any antelope got hurt! 🌿', 'good', 1000],
      ['Hippo Blocked Camp Path', 'Waited 40 minutes politely while grumpy bull grazed outside tent 🦛', 'normal', 0],
      ['Bush Fire Line Held', 'Back-burn crew saved main thatched lodge cleanly from wildfire! 🔥', 'good', 1500],
      ['Snake Under Porch Deck', 'Safely relocated 2m black mamba far back into reserve gorge 🐍', 'normal', 0],
      ['Stargazing Bush Braai', 'Explained Southern Cross while roaring lions echoed across valley ✨', 'good', 0],
      ['Anti-Poaching Drone Upgrade', 'Reserve added thermal drone patrol cutting trespassers to zero! 🛸', 'milestone', 0],
    ],
    interactions: [
      {
        idSuffix: 'poacher_tracks', title: 'Fresh Bootprints by Rhino Pan',
        desc: '6am sweep reveals three fresh boot tracks cutting boundary fence toward waterhole.',
        c1: ['Radio tactical APU unit & secure perimeter 📡', 'Reserve team intercepted gang safely before shot fired! R3,500 medal bonus!', 'milestone', 3500, 16, 0, 6],
        c2: ['Walk silently solo deep into thornbush 🤠', 'Ambushed in tall grass before backup arrived!', 'bad', 0, -14, -18, 0],
      },
      {
        idSuffix: 'tourist_exit_car', title: 'Tourist Steps Out Near Lions!',
        desc: 'Reckless visitor unclips door to stand taking selfie 10 metres from lion pride!',
        c1: ['Sharp firm command: "BACK INSIDE NOW!" 🛡️', 'Saved idiot’s life in 1 second flat!', 'milestone', 1200, 12, 0, 5],
        c2: ['Chuckle nervously watching 👀', 'Lion charged bonnet smashing mirror — lodge furious!', 'bad', -1500, -16, 0, 0],
      },
      {
        idSuffix: 'injured_elephant', title: 'Bull Elephant With Snare Wound',
        desc: 'Massive limping bull paces near dam with tight cable cutting his ankle.',
        c1: ['Track calmly & call wildlife vet chopper 🚁', 'Vet darted, cut snare & saved giant bull safely! ❤️', 'milestone', 1500, 20, 0, 5],
        c2: ['Drive closer honking to inspect 🚙', 'Angry 6-ton bull charged cruiser nearly flipping it!', 'bad', -1000, -12, -16, 0],
      },
      {
        idSuffix: 'illegal_horn_offer', title: 'Syndicate Middleman Bribe',
        desc: 'Man in hotel bar offers R25,000 just for GPS coordinates of white rhino sleeping sites.',
        c1: ['Fake interest & hand name to Hawks Wildlife Unit ⚖️', 'Busted entire smuggling ring cleanly!', 'milestone', 5000, 18, 0, 6],
        c2: ['Sell GPS dots for dirty cash 💰', 'Hawks traced leaked logs straight to prison!', 'bad', -6000, -20, 0, -5],
      },
      {
        idSuffix: 'veldfire_wind', title: 'Runaway Wind-Driven Veldfire',
        desc: 'Dry August gusts push roaring flames straight toward staff huts.',
        c1: ['Coordinate firebreak & soaked beaters 🔥', 'Saved huts and every single goat cleanly!', 'good', 1200, 12, -4, 4],
        c2: ['Drive Land Rover through blinding smoke 🚙', 'Tyres melted & inhaled brutal ash!', 'bad', -800, -10, -16, 0],
      },
      {
        idSuffix: 'river_flood_camp', title: 'Flash River Cut Camp In Half',
        desc: 'Guests on far bank dining deck cannot cross sudden swollen drift.',
        c1: ['Radio high road detour & escort calmly 🗺️', 'Adventure guests raved calling it 5-star care!', 'good', 1800, 12, 0, 4],
        c2: ['Try gunning 4x4 straight into brown torrent 🌊', 'Truck washed sideways trapping everyone on roof!', 'bad', -2000, -16, -12, 0],
      },
      {
        idSuffix: 'community_fence_kids', title: 'Village Kids Lost Inside Fence',
        desc: 'Two excited schoolboys crawled under boundary wire looking for marula fruit.',
        c1: ['Give water & walk safely home explaining dangers ❤️', 'Village chief thanked you & boosted fence patrols!', 'good', 0, 14, 2, 4],
        c2: ['Scream & scare them half to death 😠', 'Built bitter village resentment against reserve.', 'bad', 0, -10, 0, 0],
      },
      {
        idSuffix: 'mamba_cruiser', title: 'Snake Coiled Under Spare Wheel',
        desc: 'Pulling jack out after puncture, 2m Boomslang drops beside boots!',
        c1: ['Freeze calm, step back & relocate gently 🐍', 'Textbook wildlife respect — zero bites!', 'good', 400, 8, 2, 5],
        c2: ['Flail shovel wildly backward 😵', 'Tripped backward onto thorns & got nicked!', 'bad', 0, -10, -14, 0],
      },
      {
        idSuffix: 'drought_waterhole', title: 'Broken Solar Borehole Pump',
        desc: 'Main waterhole dried mud while buffalo herd gathers thirsty.',
        c1: ['Repair pump wiring cleanly in 42°C sun 🔧', 'Water gushed fresh and herds drank happily!', 'milestone', 1400, 16, -3, 5],
        c2: ['Leave repair order for next week 😴', 'Sick animals hurt reserve eco-rating.', 'bad', 0, -12, 0, 0],
      },
      {
        idSuffix: 'eco_documentary', title: 'BBC/SA Nature Crew Fixer',
        desc: 'Wildlife documentary crew needs expert tracking for rare pangolin footage.',
        c1: ['Track nocturnal trail patiently for 3 nights 📸', 'Captured once-in-a-lifetime footage & R5,500 pay!', 'milestone', 5500, 18, 0, 5],
        c2: ['Drive heavy noisy truck rushing them 🚙', 'Scared wildlife away — crew packed early.', 'bad', 0, -10, 0, 0],
      },
    ],
  },

  // 10. SYNDICATE GANG BOSS
  {
    jobId: 'gang_boss',
    jobTitle: 'Gang Boss',
    emoji: '👑',
    notifications: [
      ['Weekly Corner Tribute Landed', 'Enforcers dropped fat wrapped stacks on your office desk! 💰', 'milestone', 14000],
      ['Rival Crew Pushed Back', 'Took two more blocks of taxi rank protection territory! 😈', 'good', 6000],
      ['SAPS Hawk Unit Rumours', 'Informant warns federal detectives taped phones across town 👀', 'bad', 0],
      ['Club VIP Respect Check', 'Whole lounge stood quiet pouring Hennessy when you walked in 🍾', 'good', 0],
      ['Lieutenant Skimmed Cash', 'Caught a runner trying to hide R3,000 off weekend drop 😡', 'bad', -3000],
      ['Smooth Offshore Wash', 'Cleaned R12,000 cleanly through car wash & tavern books 🧼', 'milestone', 12000],
      ['Sleepless Paranoia Night', 'Checked driveway security cameras every 20 minutes till 5am 🔫', 'bad', 0],
      ['Peace Deal Over Beef', 'Forced two warring lieutenants to shake hands keeping cash flowing 🤝', 'good', 4500],
      ['Bribe Kept Docks Quiet', 'Slipped R2,500 quietly to make an awkward docket disappear 💸', 'normal', -2500],
      ['New Laaitie Recruited', 'Hungry loyal driver joined your inner circle tonight 🕶️', 'good', 2000],
    ],
    interactions: [
      {
        idSuffix: 'rat_lieutenant', title: 'Inner-Circle Snitch Suspected',
        desc: 'Your top driver kept skipping raids five minutes before SAPS stormed every stash house!',
        c1: ['Feed fake warehouse info to trap proof 🧠', 'Exposed the mole cleanly & seized back R10,000!', 'milestone', 10000, 10, 0, 6],
        c2: ['Launch reckless public street shootout 🔫', 'Chaos alerted Hawks helicopter overhead!!', 'bad', -5000, -12, -10, 0],
        copRiskOnC1: 20,
      },
      {
        idSuffix: 'rival_sitdown', title: 'Syndicate Border Sitdown',
        desc: 'Cape/Gauteng boss requests neutral restaurant sitdown to split highway routes.',
        c1: ['Negotiate crisp 60/40 peaceful split 🤝', 'Money doubled smoothly with zero funerals!', 'milestone', 15000, 14, 0, 7],
        c2: ['Flip table pulling piece at dinner 💥', 'Waiters dialed 10111 & gunfight tore restaurant apart!', 'bad', -4000, -14, -18, 0],
        copRiskOnC1: 15,
      },
      {
        idSuffix: 'dirty_cop_extort', title: 'Corrupt Captain Doubles Price',
        desc: 'Officer guarding your routes suddenly demands R8,000 monthly instead of R3,000.',
        c1: ['Pay R5,000 compromise keeping shield strong 🛡️', 'Bought quiet streets for six straight months!', 'good', -5000, 6, 0, 4],
        c2: ['Tell him go chase himself 🤬', 'Four patrol vans raided every tavern you run tonight!', 'bad', -8000, -18, 0, 0],
      },
      {
        idSuffix: 'launder_carwash', title: 'Buying Legit Front Business',
        desc: 'Accountant warns SARS is sniffing around your three cash luxury cars.',
        c1: ['Buy legit taxi & car wash fleet books 🧼', 'Clean paper trail protected millions!', 'milestone', 8000, 10, 0, 8],
        c2: ['Hide R40,000 cash in ceiling dust 💰', 'Mold & rats ate half — plus SARS audit hit!', 'bad', -12000, -16, 0, 0],
      },
      {
        idSuffix: 'rookie_mistake', title: 'Young Runner Flashy Flexing',
        desc: 'Your 18-year-old runner posted TikTok live waving stolen watches & cash stacks!',
        c1: ['Delete clip, bench him & teach silence 🤫', 'Dodged Hawks sweep by inches!', 'good', 2000, 8, 0, 6],
        c2: ['Repost laughing with flexing emojis 🔥', 'Cyber unit traced GPS tag straight to safe house!', 'bad', -5000, -14, 0, -4],
      },
      {
        idSuffix: 'community_gogo', title: 'Hood Funeral & School Donation',
        desc: 'Local primary school roof collapsed and families know you run the block.',
        c1: ['Pay R6,000 anonymously to fix roof ❤️', 'Entire neighbourhood shields your name fiercely!', 'milestone', -6000, 20, 0, 4],
        c2: ['Mock broke locals from SUV window 😒', 'People started dialing Crime Stop anonymously!', 'bad', -2000, -14, 0, 0],
      },
      {
        idSuffix: 'ambush_hotel', title: 'Hotel Penthouse Tip-Off',
        desc: 'Hotel bellboy whispers strange armed guys checked into room opposite yours.',
        c1: ['Slip quietly down service stairs switching cars 🏃', 'Dodged midnight hit squad untouched!', 'milestone', 3000, 12, 4, 6],
        c2: ['Stay drinking champagne waiting 🍾', 'Door kicked off hinges in explosive shootout!', 'bad', -6000, -18, -28, 0],
      },
      {
        idSuffix: 'shipment_port', title: 'Durban Container Jam',
        desc: 'High-value cargo stuck in customs check — drivers begging instructions.',
        c1: ['Write off small batch & burn paper links 🧠', 'Lost cargo yet walked 100% free without trace!', 'good', -4000, 6, 0, 7],
        c2: ['Send boys to storm port gate 💥', 'Armoured security & SAPS captured entire convoy!', 'bad', -10000, -20, -12, 0],
      },
      {
        idSuffix: 'brother_wants_in', title: 'Younger Sibling Wants Your Throne',
        desc: 'Your smart younger sibling asks you for a gun so they can join your top crew.',
        c1: ['Refuse & pay their university tuition clean 🎓', 'Kept family bloodline safe and proud!', 'milestone', -8000, 22, 0, 5],
        c2: ['Hand them keys to fast street corner 😈', 'Caught in crossfire within months — crushing heartbreak!', 'bad', 3000, -28, 0, 0],
      },
      {
        idSuffix: 'exit_clean_option', title: 'Clean Retirement Temptation',
        desc: 'You’ve got stacks — legit property investor offers you clean equity partnership.',
        c1: ['Move 50% quietly into clean real estate 🏢', 'Smart empire pivot securing true generational wealth!', 'milestone', 18000, 16, 4, 6],
        c2: ['Say "I’m never leaving the streets!" 👑', 'Crown stays heavy with nonstop heat.', 'normal', 6000, 4, -4, 0],
      },
    ],
  },
];

export const JOB_NOTIFICATIONS_CATALOGUE: JobNotificationEntry[] = BATCH_1_JOB_SEEDS.flatMap((job) =>
  job.notifications.map((n, idx) => ({
    id: `jnot_${job.jobId}_${idx + 1}`,
    jobId: job.jobId,
    jobTitle: job.jobTitle,
    title: n[0],
    text: n[1],
    tone: n[2],
    moneyDelta: n[3],
  }))
);

export const JOB_INTERACTIONS_CATALOGUE: JobInteractionEntry[] = BATCH_1_JOB_SEEDS.flatMap((job) =>
  job.interactions.map((item) => ({
    id: `jint_${job.jobId}_${item.idSuffix}`,
    jobId: job.jobId,
    jobTitle: job.jobTitle,
    title: item.title,
    emoji: job.emoji,
    description: item.desc,
    choices: [
      {
        id: 'opt_1',
        label: item.c1[0],
        outcomeText: item.c1[1],
        tone: item.c1[2],
        moneyDelta: item.c1[3],
        happinessDelta: item.c1[4],
        healthDelta: item.c1[5],
        smartsDelta: item.c1[6],
        copRisk: item.copRiskOnC1,
        copReason: `${job.jobTitle}: ${item.title}`,
      },
      {
        id: 'opt_2',
        label: item.c2[0],
        outcomeText: item.c2[1],
        tone: item.c2[2],
        moneyDelta: item.c2[3],
        happinessDelta: item.c2[4],
        healthDelta: item.c2[5],
        smartsDelta: item.c2[6],
      },
    ],
  }))
);

export function getJobCatalogueCounts() {
  const uniqueJobs = new Set(JOB_INTERACTIONS_CATALOGUE.map((i) => i.jobId));
  return {
    batchNumber: 1,
    jobsCoveredCount: uniqueJobs.size,
    interactionsCount: JOB_INTERACTIONS_CATALOGUE.length,
    notificationsCount: JOB_NOTIFICATIONS_CATALOGUE.length,
    targetPerJob: 1000,
    remainingJobsToFullTarget: 100 - uniqueJobs.size,
  };
}

export function pickJobInteractionForJob(
  jobId: string,
  seenIds: string[]
): JobInteractionEntry | null {
  const matching = JOB_INTERACTIONS_CATALOGUE.filter((e) => e.jobId === jobId);
  const pool = matching.length > 0 ? matching : [];
  if (pool.length === 0) return null;
  const unseen = pool.filter((e) => !seenIds.includes(e.id));
  const active = unseen.length > 0 ? unseen : pool;
  return active[Math.floor(Math.random() * active.length)];
}

export function pickJobNotificationForJob(jobId: string): JobNotificationEntry | null {
  const matching = JOB_NOTIFICATIONS_CATALOGUE.filter((n) => n.jobId === jobId);
  if (matching.length === 0) return null;
  return matching[Math.floor(Math.random() * matching.length)];
}
