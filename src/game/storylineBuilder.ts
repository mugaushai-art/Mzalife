import {
  ACT_TITLES,
  StorylineActNumber,
  StorylineCategory,
  StorylineChapterDef,
  StorylineDef,
  StorylineMeterDef,
  StorylineNpcBlueprint,
  StorylineSlot,
  StorylineTriggerSpec,
} from './storylinesTypes';

export interface StorylineSeed {
  number: number;
  id: string;
  name: string;
  emoji: string;
  slotType: StorylineSlot;
  category: StorylineCategory;
  lifestyleLabel: string;
  accentColor: StorylineDef['accentColor'];
  trigger: StorylineTriggerSpec;
  triggerIntro: string;
  goalSummary: string;
  meters: [StorylineMeterDef, StorylineMeterDef] | [StorylineMeterDef, StorylineMeterDef, StorylineMeterDef];
  mentorNpc: StorylineNpcBlueprint;
  rivalNpc: StorylineNpcBlueprint;
  allyNpc: StorylineNpcBlueprint;
  linkedJobIds?: string[];
  hookTopic: string;
  stakesTopic: string;
  climaxTopic: string;
  crownTitle: string;
  crownSummary: string;
  fallTitle: string;
  fallSummary: string;
  leaveWarning: string;
  leaveResult: string;
  crownBonus?: number;
  prisonRisk?: boolean;
  customChapters?: Partial<Record<StorylineActNumber, StorylineChapterDef[]>>;
}

function buildActChapters(seed: StorylineSeed, act: StorylineActNumber): StorylineChapterDef[] {
  const custom = seed.customChapters?.[act];
  if (custom && custom.length >= 5) return custom;

  const m0 = seed.meters[0].key;
  const m1 = seed.meters[1].key;
  const m2 = seed.meters[2]?.key ?? m0;
  const mentor = seed.mentorNpc.name;
  const rival = seed.rivalNpc.name;
  const ally = seed.allyNpc.name;
  const cat = seed.category;

  const isCrime = cat === 'Crime / Underworld';
  const isFame = cat === 'Fame / Entertainment';
  const isPolitics = cat === 'Power / Politics';
  const isFaith = cat === 'Faith / Spiritual';
  const isSport = cat === 'Sport';
  const isFamily = cat === 'Family / Tyler Perry Drama';
  const isBiz = cat === 'Business / Wealth';

  const cashWin = isBiz ? 18000 : isPolitics ? 14000 : isCrime ? 7500 : isFame ? 11000 : isSport ? 9000 : isFaith ? 4500 : isFamily ? 3000 : 2500;
  const cashSide = Math.round(cashWin * 0.45);
  const cashRiskLoss = Math.round(cashWin * 0.4);

  const actTemplates: Record<StorylineActNumber, { title: string; scene: string; c1: string; o1: string; c2: string; o2: string; c3: string; o3: string }[]> = {
    1: [
      {
        title: `First Footstep into ${seed.name}`,
        scene: `${mentor} (${seed.mentorNpc.role}) pulled me aside in {CITY} after watching my moves with ${seed.hookTopic}. "Everyone watches the quiet ones first," ${mentor} warned. "Are you ready for what this chapter costs?"`,
        c1: `Commit fully & ask ${mentor} for the first real assignment`,
        o1: `I looked ${mentor} straight in the eye and stepped all the way in. Word spread fast across {CITY} that I meant business.`,
        c2: `Stay guarded and observe the room before speaking`,
        o2: `I kept my cards close, watching who actually held power in {CITY} while making quiet notes.`,
        c3: `Brag loudly to impress ${ally}`,
        o3: `I talked big around ${ally}, drawing immediate side-eyes from ${rival}.`,
      },
      {
        title: `The Unspoken Rule`,
        scene: `Word of my new path reached ${ally} (${seed.allyNpc.relation}). While walking near {CITY}, ${ally} handed me a folded note about ${seed.stakesTopic} and whispered: "Watch ${rival} closely — jealousy moves faster than loyalty here."`,
        c1: `Take ${ally}'s advice and tighten my circle`,
        o1: `I thanked ${ally} and locked down my schedule before rumours could grow teeth.`,
        c2: `Test ${rival} directly to see where they stand`,
        o2: `I confronted ${rival} casually, leaving no doubt I wasn't easy prey.`,
        c3: `Ignore the warning and celebrate early`,
        o3: `I brushed off the tension and focused on enjoying the first rush of momentum.`,
      },
      {
        title: `First Real Pressure`,
        scene: `My phone buzzed at midnight. Something tied to ${seed.hookTopic} needed immediate handling before sunrise in {CITY}, and ${mentor} was testing whether I'd panic or step up.`,
        c1: `Handle it myself right away — no excuses`,
        o1: `I showed up before dawn and solved the mess smoothly. ${mentor} nodded once with quiet respect.`,
        c2: `Call ${ally} to split the pressure`,
        o2: `${ally} backed me up cleanly, strengthening our bond under pressure.`,
        c3: `Switch my phone off and sleep till morning`,
        o3: `By sunrise, ${rival} had filled the gap I left behind and mocked my hesitation.`,
      },
      {
        title: `Family & Street Whispers`,
        scene: `{FAMILY} noticed my changing hours and new company in {CITY}. Over supper, questions flew about ${seed.name}, while ${rival} dropped subtle shade nearby.`,
        c1: `Reassure {FAMILY} gently & protect my focus`,
        o1: `I kept my tone warm at home while refusing to quit the path I chose.`,
        c2: `Show off my early gains on the table`,
        o2: `Cash and confidence quieted half the room, though Mama's eyes stayed worried.`,
        c3: `Walk out slamming the door`,
        o3: `The argument echoed down the street, leaving resentment lingering at home.`,
      },
      {
        title: `Small Opportunity, Sharp Teeth`,
        scene: `An unexpected opening around ${seed.stakesTopic} landed right in front of me in {CITY}. Taking it meant stepping ahead of ${rival} — and paying a price upfront.`,
        c1: `Seize the opportunity with everything I have`,
        o1: `I jumped on the chance before anyone blinked, proving my hunger in ${seed.name}.`,
        c2: `Play it safe and wait for a cleaner opening`,
        o2: `I protected my position and avoided unnecessary risk for now.`,
        c3: `Sabotage ${rival}'s chance quietly`,
        o3: `I tipped the scales against ${rival}, earning heat I'd definitely see again later.`,
      },
      {
        title: `Gate of Act 2`,
        scene: `${mentor} summoned me to close out my initiation in {CITY}. "${rival} already knows your name," ${mentor} said. "From tomorrow, you're not a rookie in ${seed.name} anymore."`,
        c1: `Swear loyalty to the grind & step up to Act 2`,
        o1: `I stepped past the threshold with higher stakes, sharper allies, and real weight on my shoulders.`,
        c2: `Ask for clear boundaries and fair terms first`,
        o2: `${mentor} respected the spine, though warning me the next tier plays by harder rules.`,
        c3: `Take a reckless shortcut to fast-track status`,
        o3: `I forced my way upward fast — thrilling, loud, and dangerous.`,
      },
    ],
    2: [
      {
        title: `Rising Name in {CITY}`,
        scene: `People across {CITY} are talking about me now. When I walked into a spot near ${seed.hookTopic}, heads turned. ${ally} smiled, while ${rival} stared coldly from the corner.`,
        c1: `Deliver big and cement my rising reputation`,
        o1: `I delivered a standout performance on the spot, sending my standing soaring.`,
        c2: `Stay humble & share credit with ${ally}`,
        o2: `My humility won quiet loyalty from people who actually matter.`,
        c3: `Publicly flex over ${rival}`,
        o3: `The flex went viral in {CITY}, turning ${rival}'s envy into open hostility.`,
      },
      {
        title: `The Temptation of Fast Gain`,
        scene: `A shady middleman offered a lucrative shortcut involving ${seed.stakesTopic}. Fast rewards were right there — if I didn't mind bending my own code.`,
        c1: `Take the fast reward & deal with fallout later`,
        o1: `The gain hit immediately, though the whispers behind my back grew louder.`,
        c2: `Refuse the dirty shortcut and build the right way`,
        o2: `Turning down easy bait took discipline, earning deep respect from ${mentor}.`,
        c3: `Expose the middleman to win favour`,
        o3: `I exposed the setup cleanly, making a new enemy while tightening my standing.`,
      },
      {
        title: `Midnight Turning Point`,
        scene: `Rain hammered the tin roofs of {CITY} when {PARTNER} called worried about how deep I was getting into ${seed.name}. At the same moment, ${mentor} texted: "Meeting now."`,
        c1: `Show up for ${mentor}'s midnight call`,
        o1: `I showed up where the big decisions happen, advancing my position even as home felt the strain.`,
        c2: `Comfort {PARTNER} first & arrive late`,
        o2: `Home stayed steady and warm, though ${mentor} frowned at my late arrival.`,
        c3: `Send ${ally} in my place while I stay low`,
        o3: `${ally} covered for me, though rumors questioned my nerve.`,
      },
      {
        title: `Rival Strikes First`,
        scene: `${rival} finally moved against me, spreading poison around ${seed.stakesTopic} in {CITY} to undermine everything I built.`,
        c1: `Hit back twice as smart & dismantle ${rival}'s play`,
        o1: `I flipped ${rival}'s trap cleanly in front of everyone — my status shot up overnight!`,
        c2: `Let results speak & rise above the petty noise`,
        o2: `Ignoring the bait kept my hands clean while ${rival} looked desperate.`,
        c3: `Confront ${rival} aggressively face-to-face`,
        o3: `Tempers exploded in public — we both took bruises and drew heavy eyes.`,
      },
      {
        title: `Big League Payday`,
        scene: `My rising profile in ${seed.name} unlocked a major opportunity tied to ${seed.hookTopic}. Everyone is waiting to see if I belong at the big table.`,
        c1: `Go all in and claim the big moment`,
        o1: `I nailed the breakthrough moment in {CITY}, banking real rewards and respect!`,
        c2: `Negotiate cautiously with ${mentor} backing me`,
        o2: `Careful terms protected my downside and built long-term trust.`,
        c3: `Freeze slightly under the spotlight`,
        o3: `Nerves cost me half the upside, though I survived to fight on.`,
      },
      {
        title: `Entering the Storm`,
        scene: `Act 2 ends with my name etched deep into ${seed.name}. ${mentor} warned me quietly: "Now comes the real test — money, power, or love always tries to break you in Act 3."`,
        c1: `Face Act 3 head-on with total confidence`,
        o1: `I stepped into the fire ready for whatever betrayal or crown waited ahead.`,
        c2: `Fortify allies & prepare a backup plan`,
        o2: `I quietly reinforced my circle with ${ally} before the storm hit.`,
        c3: `Demand even bigger control immediately`,
        o3: `My hunger raised every eyebrow in {CITY} — high reward, zero margin for error.`,
      },
    ],
    3: [
      {
        title: `The Betrayal Whisper`,
        scene: `Shockwaves hit {CITY}: someone inside my circle leaked sensitive truths about ${seed.climaxTopic}! Finger-pointing erupts between ${ally} and ${rival}.`,
        c1: `Investigate quietly & catch the real traitor cold`,
        o1: `Patient detective work exposed the leak cleanly — nobody could question my sharpness.`,
        c2: `Stand by ${ally} against ${rival}'s accusations`,
        o2: `My loyalty cemented ${ally} as family for life.`,
        c3: `Lash out blindly at everyone in the room`,
        o3: `My paranoia cracked trust across the whole circle.`,
      },
      {
        title: `Scandal at the Worst Moment`,
        scene: `Right when ${seed.name} peaked, ugly headlines and gossip around ${seed.stakesTopic} exploded across {CITY}, reaching {FAMILY} and {PARTNER}!`,
        c1: `Face the storm publicly & own my truth`,
        o1: `Bold honesty stunned critics and turned half the crowd back onto my side.`,
        c2: `Call ${mentor} to help contain the fallout`,
        o2: `${mentor} pulled quiet strings behind closed doors to calm the fire.`,
        c3: `Deny everything & blame ${rival}`,
        o3: `The loud denial sparked a bitter war of words that dragged on.`,
      },
      {
        title: `War for Control`,
        scene: `${rival} gathered opposition in {CITY}, trying to push me completely out of ${seed.climaxTopic}. It's make-or-break inside Act 3.`,
        c1: `Make a decisive power play right now`,
        o1: `I crushed ${rival}'s push at the decisive moment — everyone saw who runs the lane!`,
        c2: `Offer a tactical truce to buy time`,
        o2: `A cold handshake cooled the war temporarily, saving energy for the finale.`,
        c3: `Slip out the back to protect what I have`,
        o3: `Retreating cost me face, though I stayed alive for Act 4.`,
      },
      {
        title: `Price Paid at Home`,
        scene: `Late nights and high drama around ${seed.name} pushed {FAMILY} and {PARTNER} to the brink. Tears and ultimatums hit the kitchen table in {CITY}.`,
        c1: `Humble myself, apologize & make real time for home`,
        o1: `My honesty softened hearts at home — they still worry, yet love stays intact.`,
        c2: `Promise one more final push before slowing down`,
        o2: `They accepted reluctantly, watching closely to see if I keep my word.`,
        c3: `Tell everyone my ambition comes first`,
        o3: `Cold silence fell over the house — victory won't mean much if nobody's left.`,
      },
      {
        title: `${mentor}'s Crossroad`,
        scene: `${mentor} fell into serious trouble tied to ${seed.climaxTopic} and asked me to take a massive risk in {CITY} to save them.`,
        c1: `Risk everything to rescue ${mentor}`,
        o1: `I stepped into danger without blinking and pulled ${mentor} out of the fire!`,
        c2: `Help from the shadows without exposing myself`,
        o2: `Clever maneuvering kept ${mentor} breathing while shielding my name.`,
        c3: `Leave ${mentor} to handle their own mess & step past them`,
        o3: `Walking away left me colder and alone — now the top spot is wide open.`,
      },
      {
        title: `Eve of the Finale`,
        scene: `Everything in ${seed.name} now converges on one final reckoning in {CITY}. ${ally} checks on me one last time as Act 4 dawns: Crown or Fall.`,
        c1: `Lock in my winning strategy for the finale`,
        o1: `Every lesson, scar, and ally aligns as I walk into the final act.`,
        c2: `Go rogue & trust my gut only`,
        o2: `Unpredictable and fierce — nobody knows what I'll pull next.`,
        c3: `Hesitate under the weight of all this pressure`,
        o3: `My doubt shows just as the curtains rise on Act 4.`,
      },
    ],
    4: [
      {
        title: `All Eyes on {CITY}`,
        scene: `Act 4 opens under bright lights and heavy sirens. The entire ${seed.category} world watches how I handle ${seed.climaxTopic}.`,
        c1: `Command the room with fearless poise`,
        o1: `I commanded every eye in {CITY} — momentum surged unmistakably in my favour!`,
        c2: `Play smart defense and let ${rival} overreach`,
        o2: `${rival} swung too hard and stumbled right into my trap.`,
        c3: `Make a desperate gamble for quick relief`,
        o3: `The reckless move shook the board dangerously.`,
      },
      {
        title: `The Secret Lever`,
        scene: `Inside the final stretch of ${seed.name}, ${ally} uncovers a hidden truth about ${seed.climaxTopic} that can make or break everything.`,
        c1: `Use the truth ethically to build lasting power`,
        o1: `Clean leverage shifted the whole balance in my favour!`,
        c2: `Weaponize it ruthlessly against ${rival}`,
        o2: `${rival} folded instantly under the pressure, though fear replaced warmth.`,
        c3: `Bury the secret to protect someone I love`,
        o3: `Sacrificing an edge for loyalty cost leverage, yet saved a soul.`,
      },
      {
        title: `${rival}'s Last Stand`,
        scene: `${rival} shows up cornered and desperate in {CITY}, trying one final ambush to ruin my name and take my place.`,
        c1: `Outclass ${rival} decisively & end the rivalry`,
        o1: `Clean, surgical, undeniable — ${rival}'s run is finished in {CITY}.`,
        c2: `Offer mercy and convert ${rival} into peace`,
        o2: `Extending a hand shocked everyone — even bitter rivals bowed to the grace.`,
        c3: `Get dragged into a messy public brawl`,
        o3: `Chaos broke out right when I needed calm!`,
      },
      {
        title: `The Ultimate Temptation`,
        scene: `Before the final whistle, a massive offer lands on the table around ${seed.climaxTopic}: take a fortune and sell out my people, or stand tall for the Crown.`,
        c1: `Refuse to sell out — stand for legacy & honour`,
        o1: `Word spread like wildfire: I couldn't be bought at any price!`,
        c2: `Take the money quietly & hedge my future`,
        o2: `Bank balance jumped hugely, even as old allies looked away quietly.`,
        c3: `Flip the table & expose the bribe to {CITY}`,
        o3: `Exposing the setup electrified everyone watching!`,
      },
      {
        title: `Storm Before Dawn`,
        scene: `Final hours before my ${seed.name} fate is sealed. One last test arrives from ${seed.stakesTopic} — pass this and nothing stops the Crown.`,
        c1: `Give everything left in my tank right now`,
        o1: `I held nothing back and broke clean through the storm!`,
        c2: `Rely on ${ally} & ${mentor} to finish strong together`,
        o2: `United loyalty carried us past the hardest barrier cleanly.`,
        c3: `Crack under exhaustion at the eleventh hour`,
        o3: `Stumbling right before the finish line put everything on a knife-edge.`,
      },
      {
        title: `The Crown or The Fall`,
        scene: `This is it — the final chapter of #${seed.number} ${seed.name}. Everything in {CITY} stops for my final choice on ${seed.climaxTopic}.`,
        c1: `👑 Claim the Crown — seize my destiny & legacy!`,
        o1: `${seed.crownSummary}`,
        c2: `⚖️ Walk away clean with dignity & hard-won wisdom`,
        o2: `I stepped out on my own terms, carrying battle-tested respect across {CITY}.`,
        c3: `💥 Go down swinging in one wild blaze!`,
        o3: `${seed.fallSummary}`,
      },
    ],
  };

  const rows = actTemplates[act];
  return rows.map((row, idx) => {
    const isFinalChapter = act === 4 && idx === rows.length - 1;
    return {
      id: `${seed.id}_a${act}_c${idx + 1}`,
      act,
      chapterNumber: idx + 1,
      title: row.title,
      sceneText: row.scene,
      choices: [
        {
          id: 'bold',
          label: row.c1,
          outcomeText: row.o1,
          tone: isFinalChapter || idx >= 4 ? 'milestone' : 'good',
          meterDeltas: {
            [m0]: isCrime && act >= 3 ? 6 : 12,
            [m1]: 14,
            ...(seed.meters[2] ? { [m2]: isPolitics || isFaith || isCrime ? 8 : 10 } : {}),
          },
          moneyDelta: idx % 2 === 1 ? cashWin : cashSide,
          happinessDelta: 6,
          smartsDelta: act === 1 || act === 3 ? 2 : 1,
          respectDelta: 6,
          streetCredDelta: isCrime ? 8 : 2,
          mentorRelDelta: 8,
          npcRelDelta: 6,
          ...(isFinalChapter ? { endsWith: 'crown' as const } : {}),
        },
        {
          id: 'smart',
          label: row.c2,
          outcomeText: row.o2,
          tone: 'good',
          meterDeltas: {
            [m0]: -4,
            [m1]: 8,
            ...(seed.meters[2] ? { [m2]: -5 } : {}),
          },
          moneyDelta: cashSide,
          happinessDelta: 5,
          smartsDelta: 4,
          respectDelta: 5,
          mentorRelDelta: 6,
          npcRelDelta: 8,
          ...(isFinalChapter ? { endsWith: 'crown' as const } : {}),
        },
        {
          id: 'reckless',
          label: row.c3,
          outcomeText: row.o3,
          tone: 'bad',
          meterDeltas: {
            [m0]: 16,
            [m1]: -8,
            ...(seed.meters[2] ? { [m2]: 15 } : {}),
          },
          moneyDelta: idx === 1 ? cashSide : -Math.min(cashRiskLoss, 1500),
          healthDelta: isSport || isCrime ? -6 : -2,
          happinessDelta: -7,
          respectDelta: -6,
          mentorRelDelta: -8,
          npcRelDelta: -10,
          ...(isFinalChapter
            ? seed.prisonRisk
              ? { endsWith: 'prison' as const, prisonCharge: `${seed.name} Fallout`, prisonYears: 4 }
              : { endsWith: 'fall' as const }
            : {}),
        },
      ],
    };
  });
}

export function compileStorylineSeed(seed: StorylineSeed): StorylineDef {
  return {
    id: seed.id,
    number: seed.number,
    name: seed.name,
    emoji: seed.emoji,
    slotType: seed.slotType,
    category: seed.category,
    lifestyleLabel: seed.lifestyleLabel,
    accentColor: seed.accentColor,
    trigger: seed.trigger,
    triggerIntro: seed.triggerIntro,
    goalSummary: seed.goalSummary,
    meters: seed.meters,
    mentorNpc: seed.mentorNpc,
    rivalNpc: seed.rivalNpc,
    allyNpc: seed.allyNpc,
    linkedJobIds: seed.linkedJobIds,
    leavePenalty: {
      warningText: seed.leaveWarning,
      resultText: seed.leaveResult,
      moneyPenalty: seed.category === 'Business / Wealth' ? 4000 : 1200,
      happinessDelta: -12,
      respectDelta: -10,
      heatDelta: seed.category === 'Crime / Underworld' ? 18 : 0,
    },
    endingCrown: {
      title: seed.crownTitle,
      summary: seed.crownSummary,
      moneyBonus: seed.crownBonus ?? (seed.category === 'Business / Wealth' ? 85000 : seed.category === 'Crime / Underworld' ? 45000 : seed.category === 'Fame / Entertainment' ? 55000 : 25000),
      respectBonus: 20,
    },
    endingFall: {
      title: seed.fallTitle,
      summary: seed.fallSummary,
      moneyPenalty: 3500,
      happinessPenalty: 18,
    },
    acts: {
      1: { title: ACT_TITLES[1], chapters: buildActChapters(seed, 1) },
      2: { title: ACT_TITLES[2], chapters: buildActChapters(seed, 2) },
      3: { title: ACT_TITLES[3], chapters: buildActChapters(seed, 3) },
      4: { title: ACT_TITLES[4], chapters: buildActChapters(seed, 4) },
    },
  };
}
