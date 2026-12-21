import { ActivityChoiceDef, ActivityStorylineDef } from './activityTypes';

const ss = (
  idx: number,
  title: string,
  emoji: string,
  description: string,
  choices: ActivityChoiceDef[]
): ActivityStorylineDef => ({
  id: `act_ss_${String(idx).padStart(2, '0')}`,
  category: 'street_soccer',
  title,
  emoji,
  description,
  choices,
});

export const STREET_SOCCER_STORIES: ActivityStorylineDef[] = [
  ss(1, 'Last-Minute Winning Goal!', '⚽', '90th minute in the street cup — score tied 3-3, ball bounces right to your left foot! ⚽', [
    {
      id: 'top_bins',
      label: 'Smash it top corner! 🚀',
      apply: () => ({
        logText: 'LADUUUMAAA!! Top bins between the brick goalposts — kids carried you down the street! 🏆',
        tone: 'milestone',
        stats: { happiness: 18, health: 6, looks: 8 },
      }),
    },
    {
      id: 'pass_mate',
      label: 'Square pass to wide-open mate 🤝',
      apply: () => ({
        logText: 'Selfless assist! Easy tap-in winner and everybody loves playing with you 🤝',
        tone: 'good',
        stats: { happiness: 14, smarts: 5 },
        relationshipDelta: 15,
      }),
    },
  ]),

  ss(2, 'Nasty Pothole Tackle!', '🦴', 'You sprint down the tar road chasing a through-ball and catch your boot inside a deep pothole! 🦴', [
    {
      id: 'keep_playing',
      label: 'Try hobble & keep playing 😬',
      apply: () => ({
        logText: 'Eish!! Heard a painful crack in your ankle/shin — badly swollen for weeks! (-22 Health) 🏥',
        tone: 'bad',
        stats: { health: -22, happiness: -12 },
      }),
    },
    {
      id: 'stop_ice',
      label: 'Stop immediately & put ice on it 🧊',
      apply: () => ({
        logText: 'Smart recovery — twisted ankle hurt, but ice saved you from breaking a bone 🧊',
        tone: 'normal',
        stats: { health: -8, smarts: 6, happiness: -4 },
      }),
    },
  ]),

  ss(3, 'Fierce Fight Over a Foul!', '😡', 'A rival defender slides through your ankles on rough tar and yells "Play on, no foul!" 😡', [
    {
      id: 'swing_fists',
      label: 'Throw hands on the pitch 🥊',
      apply: () => ({
        logText: 'Dusty street brawl broke out! Bruised ribs and game abandoned 🥊',
        tone: 'bad',
        stats: { health: -15, happiness: -10 },
        violenceDelta: 10,
      }),
    },
    {
      id: 'take_freekick',
      label: 'Stay calm & whip in the free-kick 🎯',
      apply: () => ({
        logText: 'Curled the free-kick straight past the keeper — best revenge is scoring! 🎯',
        tone: 'good',
        stats: { happiness: 14, smarts: 6, looks: 5 },
      }),
    },
  ]),

  ss(4, 'PSL Academy Scout Watches!', '👀', 'A man in a Kaizer Chiefs / Sundowns tracksuit stops his Polo by the pavement to watch you play! 👀', [
    {
      id: 'show_skills',
      label: 'Give 110% & showcase skills 🌟',
      apply: () => ({
        logText: 'You nutmegged two defenders and hit the crossbar! The scout handed you his trial card! ⚽',
        tone: 'milestone',
        stats: { happiness: 20, health: 6, looks: 8, smarts: 4 },
        schoolBonusDelta: 4,
      }),
    },
    {
      id: 'play_safe',
      label: 'Pass cleanly & play smart team ball 🧠',
      apply: () => ({
        logText: 'The scout nodded at your football IQ and praised your composure 🧠',
        tone: 'good',
        stats: { smarts: 8, happiness: 12, health: 4 },
      }),
    },
  ]),

  ss(5, 'Chosen for First Team Squad!', '👕', 'Coach Sipho watches your street match and asks you to start for the weekend district team! 👕', [
    {
      id: 'accept_spot',
      label: 'Accept & train hard 💪',
      apply: () => ({
        logText: 'Proud moment putting on the numbered jersey — fitness & confidence soared! 💪',
        tone: 'milestone',
        stats: { health: 10, happiness: 16, looks: 6 },
      }),
    },
    {
      id: 'stay_street',
      label: 'Stay loyal to your corner crew 😎',
      apply: () => ({
        logText: 'Your street squad cheered loudly and played till sunset 😎',
        tone: 'good',
        stats: { happiness: 10 },
        relationshipDelta: 10,
      }),
    },
  ]),

  ss(6, 'R50 Street Bet Match!', '💵', 'Block B challenges your road: "Put down R50 each, winner takes the pot!" 💵', [
    {
      id: 'bet_r50',
      label: 'Drop R50 & ball out (-R50) 💵',
      apply: ({ money, health }) => {
        if (money < 50) return { logText: 'Short on cash, cheered from the sidelines instead 👏', tone: 'normal', stats: { happiness: 4 } };
        return health >= 65 || Math.random() < 0.55
          ? {
              logText: '5-2 demolition!! Walked away R100 richer with bragging rights! 💰',
              tone: 'good',
              stats: { happiness: 15, health: 4 },
              moneyDelta: 100,
            }
          : {
              logText: 'Missed an open net at 4-4 and lost your R50 bet!! Painful walk home 😭',
              tone: 'bad',
              stats: { happiness: -12 },
              moneyDelta: -50,
            };
      },
    },
    {
      id: 'play_friendly',
      label: 'Play for pride, no money 🤝',
      apply: () => ({
        logText: 'Pure fun diski without bruised wallets 🤝',
        tone: 'good',
        stats: { health: 5, happiness: 8 },
      }),
    },
  ]),

  ss(7, 'Pouring Highveld Thunderstorm!', '⛈️', 'Heavy Pretoria rain turns the dusty field into a giant mud slide mid-game! ⛈️', [
    {
      id: 'slide_mud',
      label: 'Keep sliding in the mud! 😂',
      apply: () => ({
        logText: 'Muddy knees, epic sliding tackles, best laugh of the month! (Slight cold later) 😂',
        tone: 'good',
        stats: { happiness: 15, health: -3 },
      }),
    },
    {
      id: 'shelter_garage',
      label: 'Run under shelter till lightning passes ⚡',
      apply: () => ({
        logText: 'Dodged lightning safely and stayed dry ⚡',
        tone: 'normal',
        stats: { smarts: 5, health: 2 },
      }),
    },
  ]),

  ss(8, 'Older Boys Steal the Ball!', '😤', 'Three huge matric guys walk across the street and kick your brand-new ball over their fence! 😤', [
    {
      id: 'demand_ball',
      label: 'Confront them for the ball 👊',
      apply: () => ({
        logText: 'Got shoved in the chest before a neighbour yelled them off — got the ball back bruised 🤕',
        tone: 'bad',
        stats: { health: -12, happiness: -6 },
        violenceDelta: 8,
      }),
    },
    {
      id: 'ask_parent',
      label: 'Fetch an older brother / neighbour 🗣️',
      apply: () => ({
        logText: 'They handed the ball back quietly within two minutes 😌',
        tone: 'good',
        stats: { smarts: 6, happiness: 6 },
      }),
    },
  ]),

  ss(9, 'Crazy Nutmeg Trick!', '🔥', 'The neighbourhood show-off tries pressing you hard — perfect angle for a shibobo nutmeg! 🔥', [
    {
      id: 'shibobo',
      label: 'Pull off the shibobo nutmeg! 🔥',
      apply: () => ({
        logText: 'SHIBOBO!! Ball went clean between his legs — crowd went crazy screaming! 🔥',
        tone: 'milestone',
        stats: { happiness: 16, looks: 8 },
      }),
    },
    {
      id: 'simple_pass',
      label: 'Quick one-two pass instead 🎯',
      apply: () => ({
        logText: 'Clean tiki-taka keeps the ball moving fast 🎯',
        tone: 'good',
        stats: { smarts: 5, health: 4 },
      }),
    },
  ]),

  ss(10, 'Barefoot Goalpost Collision', '🦶', 'Playing barefoot without boots, you kick a defender’s heel instead of the leather ball! 🦶', [
    {
      id: 'shake_it_off',
      label: 'Shake it off & tape toes 🩹',
      apply: () => ({
        logText: 'Stubbed toe throbbed badly, still finished the match like a warrior 🩹',
        tone: 'normal',
        stats: { health: -8, happiness: 4 },
      }),
    },
    {
      id: 'sit_out',
      label: 'Rest on the curb & ref the game 📣',
      apply: () => ({
        logText: 'Rested your foot and kept fair scores for both sides 📣',
        tone: 'good',
        stats: { smarts: 4, happiness: 5 },
      }),
    },
  ]),

  ss(11, 'Ball Smashes Neighbour Window!', '🪟', 'You unleash a rocket volley… straight through Uncle Piet’s lounge window! CRASH!! 🪟', [
    {
      id: 'own_up',
      label: 'Knock & apologize honestly 🙏',
      apply: ({ money }) => ({
        logText: 'Uncle Piet respected your honesty — paid R120 toward glass instead of getting grounded 🙏',
        tone: 'normal',
        stats: { smarts: 8, happiness: -4 },
        moneyDelta: -Math.min(money, 120),
      }),
    },
    {
      id: 'scatter_fast',
      label: 'Shout "CHEESE!" & scatter 🏃',
      apply: () => ({
        logText: 'Sprinted three blocks laughing nervously — got away with it, eish! 🏃',
        tone: 'bad',
        stats: { happiness: 4, smarts: -4 },
      }),
    },
  ]),

  ss(12, 'Goalkeeper Heroics!', '🧤', 'Nobody wants to play keeper in the dusty goal, and a penalty kick is awarded against you! 🧤', [
    {
      id: 'dive_right',
      label: 'Step into goal & dive full stretch 🧤',
      apply: () => ({
        logText: 'SAVED IT!! Tipped the penalty onto the brick post — skinned elbow, massive cheers! 🏆',
        tone: 'milestone',
        stats: { happiness: 16, health: -4, looks: 6 },
      }),
    },
    {
      id: 'rotate_keeper',
      label: 'Suggest keeper rotation fairly 🔄',
      apply: () => ({
        logText: 'Everyone took turns in goal fairly and enjoyed the match 🔄',
        tone: 'good',
        stats: { smarts: 5, happiness: 6 },
      }),
    },
  ]),

  ss(13, 'Crush Watches From the Verandah!', '😍', 'Your crush sits on the wall sipping juice while you have the ball on the wing! 😍', [
    {
      id: 'bicycle_kick',
      label: 'Attempt an acrobatic bicycle kick 🤸',
      apply: () =>
        Math.random() < 0.5
          ? {
              logText: 'UNBELIEVABLE!! Bicycle kick flew top corner while your crush gasped!! 😍',
              tone: 'milestone',
              stats: { happiness: 20, looks: 10 },
              relationshipDelta: 18,
            }
          : {
              logText: 'Missed completely and landed flat on your back!! Whole block burst laughing 😂',
              tone: 'bad',
              stats: { health: -8, happiness: -6, looks: -4 },
            },
    },
    {
      id: 'cool_assist',
      label: 'Dribble cleanly & wave after scoring 😎',
      apply: () => ({
        logText: 'Cool finish, smooth wink — your crush clapped loudly! 😎',
        tone: 'good',
        stats: { happiness: 14, looks: 6 },
        relationshipDelta: 12,
      }),
    },
  ]),

  ss(14, 'Taxi Squeezes Past Pitch', '🚐', 'A speeding Quantum taxi hoots non-stop forcing players to jump onto the curb every 2 minutes! 🚐', [
    {
      id: 'pause_politely',
      label: 'Hold the ball till taxis pass 🛑',
      apply: () => ({
        logText: 'Kept everyone safe and resumed smooth five-a-side 🛑',
        tone: 'good',
        stats: { smarts: 5, health: 4 },
      }),
    },
    {
      id: 'yell_driver',
      label: 'Kick the ball near the bumper 😠',
      apply: () => ({
        logText: 'Driver slammed brakes and chased you half a block yelling! 😱',
        tone: 'bad',
        stats: { happiness: -8, health: -6 },
        violenceDelta: 5,
      }),
    },
  ]),

  ss(15, 'Torn School Takkies Disaster', '👟', 'Halfway through a dribble, the front sole of your school shoe flaps open like a crocodile mouth! 👟', [
    {
      id: 'kick_barefoot',
      label: 'Kick shoes off & play barefoot 🦶',
      apply: () => ({
        logText: 'Played twice as fast barefoot on warm tar — blistering sole, huge smiles! 🦶',
        tone: 'good',
        stats: { happiness: 10, health: -4 },
      }),
    },
    {
      id: 'tape_shoe',
      label: 'Wrap insulation tape round it 🛠️',
      apply: () => ({
        logText: 'Improvised like a true Mzansi engineer and scored twice! 🛠️',
        tone: 'good',
        stats: { smarts: 6, happiness: 8 },
      }),
    },
  ]),

  ss(16, 'Street 5-a-Side Tournament', '🏆', 'Four blocks enter a Saturday street cup — winners share R400 and two crates of cold drinks! 🏆', [
    {
      id: 'play_all_games',
      label: 'Play every match non-stop 💪',
      apply: () => ({
        logText: 'CHAMPIONS!! Exhausted legs, scraped knees, and R150 winner’s share in your hand! 🏆',
        tone: 'milestone',
        stats: { health: 6, happiness: 18, looks: 6 },
        moneyDelta: 150,
      }),
    },
    {
      id: 'coach_sub',
      label: 'Play smart off the bench 🧠',
      apply: () => ({
        logText: 'Subbed on fresh in the final and sealed 2 goals — R100 prize! 💰',
        tone: 'good',
        stats: { smarts: 6, happiness: 12 },
        moneyDelta: 100,
      }),
    },
  ]),

  ss(17, 'Dehydrated in Pretoria Heat', '☀️', '35°C blazing sun on the asphalt — your head starts spinning from running with no water! ☀️', [
    {
      id: 'drink_water',
      label: 'Stop & buy cold water (-R12) 💧',
      apply: ({ money }) => ({
        logText: 'Ice-cold tap & bottled water brought your stamina right back up 💧',
        tone: 'good',
        stats: { health: 8, smarts: 4 },
        moneyDelta: money >= 12 ? -12 : 0,
      }),
    },
    {
      id: 'ignore_dizziness',
      label: 'Push through dizzy spell 😵',
      apply: () => ({
        logText: 'Collapsed on the grass from heat exhaustion — scared everybody! (-12 Health) 😵',
        tone: 'bad',
        stats: { health: -12, happiness: -8 },
      }),
    },
  ]),

  ss(18, 'Smokers Sideline Distraction', '🚬', 'Some teammates sit by the fence lighting cigarettes at halftime telling you to skip the 2nd half! 🚬', [
    {
      id: 'stay_on_pitch',
      label: 'Stay on pitch & run drills ⚽',
      apply: () => ({
        logText: 'Clean lungs powered you past tired defenders all second half! 💪',
        tone: 'good',
        stats: { health: 8, happiness: 10, smarts: 5 },
        smokingDelta: -8,
      }),
    },
    {
      id: 'join_smoke',
      label: 'Have a halftime smoke with them 🚬',
      apply: () => ({
        logText: 'Coughed during the 2nd half and couldn’t keep up at all — addiction grew! 🚬',
        tone: 'bad',
        stats: { health: -10, smarts: -5, happiness: 2 },
        smokingDelta: 15,
      }),
    },
  ]),

  ss(19, 'Flat Ball Crisis!', '⚽', 'Oh no — the only soccer ball goes totally flat right before kick-off! ⚽', [
    {
      id: 'plastic_bag_ball',
      label: 'Tie shopping bags & socks into a ball 🛍️',
      apply: () => ({
        logText: 'Classic township innovation! Played 2 hours with a homemade bag-ball and laughed non-stop 😂',
        tone: 'good',
        stats: { smarts: 6, happiness: 14 },
      }),
    },
    {
      id: 'chip_in_r20',
      label: 'Chip in R20 at the cycle shop pump (-R20) 🔧',
      apply: ({ money }) => ({
        logText: 'Pumped & patched! Match went ahead smoothly 🔧',
        tone: 'good',
        stats: { happiness: 10 },
        moneyDelta: money >= 20 ? -20 : 0,
      }),
    },
  ]),

  ss(20, 'Ball Lands Inside Grumpy Neighbour Yard', '🐕', 'The ball clears the high brick wall right beside Mr. Botha’s barking ridgeback! 🐕', [
    {
      id: 'ring_bell',
      label: 'Ring the front intercom politely 🔔',
      apply: () => ({
        logText: 'Mr. Botha appreciated the manners and tossed the ball straight back 👍',
        tone: 'good',
        stats: { smarts: 6, happiness: 6 },
      }),
    },
    {
      id: 'jump_wall',
      label: 'Vault the wall when dog blinks 😱',
      apply: () => ({
        logText: 'Heart at 200 BPM!! Grabbed the ball just before jaws snapped your shorts! 😱',
        tone: 'bad',
        stats: { health: -6, happiness: 8 },
      }),
    },
  ]),

  ss(21, 'Kasi Flavour Diski Challenge', '🕺', 'Crowd demands pure Kasi Flavour — showboating allowed as long as you don’t lose the ball! 🕺', [
    {
      id: 'showboat_king',
      label: 'Stand on the ball & spin! 🔥',
      apply: () => ({
        logText: 'Pure Mzansi artistry!! Clips got shared across Pretoria WhatsApp groups 🔥',
        tone: 'milestone',
        stats: { happiness: 16, looks: 10 },
      }),
    },
    {
      id: 'serious_tactics',
      label: 'Keep crisp passing tempo 🎯',
      apply: () => ({
        logText: 'Scored three clean goals while defenders watched dizzy 🎯',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
      }),
    },
  ]),

  ss(22, 'Sudden Cramp in Calf!', '🦵', 'Minute 70 — your calf locks up solid like concrete mid-sprint! 🦵', [
    {
      id: 'stretch_banana',
      label: 'Stretch slowly & hydrate 🍌',
      apply: () => ({
        logText: 'Cramp released smoothly — learned proper warmup discipline 🍌',
        tone: 'good',
        stats: { health: 4, smarts: 4 },
      }),
    },
    {
      id: 'sprint_anyway',
      label: 'Sprint hard through the cramp 😣',
      apply: () => ({
        logText: 'Pulled a hamstring hard! Limped home slowly (-10 Health) 😣',
        tone: 'bad',
        stats: { health: -10, happiness: -6 },
      }),
    },
  ]),

  ss(23, 'Younger Sibling Wants to Play', '👦', 'Your little cousin begs to join the big kids’ fast-paced street game! 👦', [
    {
      id: 'pass_to_kid',
      label: 'Let them play & set up a goal ❤️',
      apply: () => ({
        logText: 'Your cousin scored a tap-in and screamed like they won the World Cup ❤️',
        tone: 'milestone',
        stats: { happiness: 16 },
        relationshipDelta: 20,
        targetRelation: 'family',
      }),
    },
    {
      id: 'make_ballboy',
      label: 'Make them fetch stray balls 🏃',
      apply: () => ({
        logText: 'Kept the big game intense, though your cousin pouted on the steps 🏃',
        tone: 'normal',
        stats: { happiness: 4 },
        relationshipDelta: -5,
        targetRelation: 'family',
      }),
    },
  ]),

  ss(24, 'Floodlight Match Under Streetlamp', '💡', 'Dusk falls, so everyone moves under the yellow streetlight for one final "next goal wins" match! 💡', [
    {
      id: 'clutch_winner',
      label: 'Play till someone scores! ⚽',
      apply: () => ({
        logText: 'Twenty minutes of pure adrenaline — curled a low daisy-cutter inside the post! ⚽',
        tone: 'good',
        stats: { happiness: 14, health: 5 },
      }),
    },
    {
      id: 'call_draw',
      label: 'Call it a tie before curfew 🏠',
      apply: () => ({
        logText: 'Got home right on time for warm dinner 🏠',
        tone: 'normal',
        stats: { smarts: 4, happiness: 6 },
      }),
    },
  ]),

  ss(25, 'Rival Offers You Money to Throw Match', '🤫', 'A shady bettor whispers: "Miss your penalty on purpose and I’ll slide you R300!" 🤫', [
    {
      id: 'refuse_bribe',
      label: 'Bury the penalty top corner! ⚽',
      apply: () => ({
        logText: 'Zero sell-out!! Smashed the ball into the net and earned huge street respect 💪',
        tone: 'milestone',
        stats: { smarts: 10, happiness: 16, looks: 6 },
      }),
    },
    {
      id: 'take_bribe',
      label: 'Sky it on purpose (+R300) 💵',
      apply: () => ({
        logText: 'Pocketed R300, though your teammates suspiciously froze you out after 😬',
        tone: 'bad',
        stats: { happiness: -10, smarts: -4 },
        moneyDelta: 300,
        relationshipDelta: -15,
      }),
    },
  ]),

  ss(26, 'Penalty Shootout Pressure!', '🥅', 'Sudden death shootout — all eyes on you walking up to the chalk mark! 🥅', [
    {
      id: 'panenka',
      label: 'Cheeky chip down the middle 😎',
      apply: () =>
        Math.random() < 0.6
          ? {
              logText: 'ICE COLD PANENKA!! Keeper dived early and everybody lost their minds!! 🧊',
              tone: 'milestone',
              stats: { happiness: 18, looks: 8 },
            }
          : {
              logText: 'Keeper stood still and caught it easily with one hand!! Brutal roasts 😂',
              tone: 'bad',
              stats: { happiness: -8, looks: -4 },
            },
    },
    {
      id: 'power_corner',
      label: 'Drill low & hard into bottom corner 🎯',
      apply: () => ({
        logText: 'Unstoppable side-netting laser! Victory guaranteed 🎯',
        tone: 'good',
        stats: { happiness: 14, smarts: 4 },
      }),
    },
  ]),

  ss(27, 'Header Clash at Corner Kick', '🤕', 'Both you and a tall defender jump full height for a bouncing cross — heads collide! 💥', [
    {
      id: 'check_concussion',
      label: 'Sub off & check for dizziness 🏥',
      apply: () => ({
        logText: 'Smart health call — got ice on the bump and recovered quickly 🏥',
        tone: 'normal',
        stats: { health: -6, smarts: 6 },
      }),
    },
    {
      id: 'keep_heading',
      label: 'Keep playing dizzy 😵',
      apply: () => ({
        logText: 'Saw stars all evening and woke up with a pounding migraine (-14 Health) 😵',
        tone: 'bad',
        stats: { health: -14, smarts: -4, happiness: -6 },
      }),
    },
  ]),

  ss(28, 'Local Radio Crew Films Street Skills', '🎥', 'A Tshwane community TV crew pulls up filming street football talent! 🎥', [
    {
      id: 'freestyle_cam',
      label: 'Do around-the-world juggles ⚽',
      apply: () => ({
        logText: '35 keepy-uppies straight without dropping! Made the weekend sports clip! 🎥',
        tone: 'milestone',
        stats: { looks: 10, happiness: 16 },
      }),
    },
    {
      id: 'interview_humble',
      label: 'Give a shoutout to your school & family 🎤',
      apply: () => ({
        logText: 'Mama beamed watching you speak humbly on local TV ❤️',
        tone: 'good',
        stats: { smarts: 6, happiness: 14 },
      }),
    },
  ]),

  ss(29, 'Team Jersey Fundraiser', '👕', 'Your street squad wants matching lime-green bibs (R60 each) so games look pro! 👕', [
    {
      id: 'chip_r60',
      label: 'Buy your jersey (-R60) 👕',
      apply: ({ money }) => ({
        logText: 'Squad looks sharp in matching kits — morale through the roof! 👕',
        tone: 'good',
        stats: { looks: 6, happiness: 12 },
        moneyDelta: money >= 60 ? -60 : 0,
      }),
    },
    {
      id: 'play_shirts_skins',
      label: 'Stick to shirts vs skins 😂',
      apply: () => ({
        logText: 'Free & classic street rules — still tons of fun 😂',
        tone: 'normal',
        stats: { happiness: 6 },
      }),
    },
  ]),

  ss(30, 'Defensive Masterclass Slide', '🛡️', 'Rival striker breaks clean through on goal — last man standing between him and the bricks! 🛡️', [
    {
      id: 'clean_tackle',
      label: 'Time a razor-clean sliding tackle 🦵',
      apply: () => ({
        logText: '100% ball!! Skinned knee on gravel, but saved the game and earned wild applause! 🛡️',
        tone: 'good',
        stats: { health: -5, happiness: 15, looks: 6 },
      }),
    },
    {
      id: 'shirt_pull',
      label: 'Tug his shirt & concede free-kick 😅',
      apply: () => ({
        logText: 'Tactical foul stopped the counter, though teammates groaned 😅',
        tone: 'normal',
        stats: { smarts: 3, happiness: 2 },
      }),
    },
  ]),

  ss(31, 'Post-Match Stretches & Ice', '🧊', 'Coach insists everyone cools down properly instead of rushing off to the spaza! 🧊', [
    {
      id: 'do_cooldown',
      label: 'Stretch & drink electrolytes 💪',
      apply: () => ({
        logText: 'Zero muscle soreness next morning — stamina boosted noticeably 💪',
        tone: 'good',
        stats: { health: 10, smarts: 4, happiness: 6 },
      }),
    },
    {
      id: 'skip_stretch',
      label: 'Sprint off for chips instead 🍟',
      apply: () => ({
        logText: 'Stiff hamstrings all next morning, tasty chips though 🍟',
        tone: 'normal',
        stats: { happiness: 6, health: -2 },
      }),
    },
  ]),

  ss(32, 'Girls vs Boys Street Derby!', '⚡', 'The school netball & girls soccer team challenges your street boys to a 6-a-side match! ⚡', [
    {
      id: 'play_fair_hard',
      label: 'Give them full respect & ball out ⚽',
      apply: () => ({
        logText: 'Fastest, cleanest 4-4 thriller of the month — huge respect on both sides! 🤝',
        tone: 'good',
        stats: { happiness: 14, health: 6, smarts: 4 },
        relationshipDelta: 15,
      }),
    },
    {
      id: 'underestimate',
      label: 'Joke around & take it easy 😏',
      apply: () => ({
        logText: 'Their striker megged you twice and buried a hat-trick!! Humbled 😂',
        tone: 'bad',
        stats: { happiness: -4, looks: -4, smarts: 4 },
      }),
    },
  ]),

  ss(33, 'Broken Glass on Gravel Pitch', '⚠️', 'Wait — you spot shattered beer glass half-buried in the penalty box! ⚠️', [
    {
      id: 'clear_pitch',
      label: 'Pause 5 mins & clear every shard 🧹',
      apply: () => ({
        logText: 'Saved three kids from sliced feet — true captain move 🧹',
        tone: 'good',
        stats: { smarts: 8, happiness: 10 },
      }),
    },
    {
      id: 'avoid_box',
      label: 'Just yell "avoid the right corner!" 🗣️',
      apply: () => ({
        logText: 'Everybody hopped nervously around the corner spot 😅',
        tone: 'normal',
        stats: { health: -3 },
      }),
    },
  ]),

  ss(34, 'Free Soccer Cleats Gift!', '👟', 'An older cousin who made varsity upgrades his Nike boots and hands you his barely worn pair! 👟', [
    {
      id: 'lace_up',
      label: 'Lace up & test them on grass! ⚡',
      apply: () => ({
        logText: 'Unreal grip and bend on your shots — felt like a pro! ⚡',
        tone: 'milestone',
        stats: { looks: 8, happiness: 16, health: 4 },
      }),
    },
    {
      id: 'save_for_trials',
      label: 'Polish & save them for big trials ✨',
      apply: () => ({
        logText: 'Kept them gleaming for official matches ✨',
        tone: 'good',
        stats: { smarts: 5, looks: 5, happiness: 10 },
      }),
    },
  ]),

  ss(35, 'Curved Corner Kick Goal!', '🌀', 'Stepping up for a corner kick with wind blowing straight across the road! 🌀', [
    {
      id: 'olympico',
      label: 'Whip an in-swinger straight at goal 🌀',
      apply: () => ({
        logText: 'OLYMPIKO!! Curled straight over the keeper’s fingertips into the far corner!! ⚽',
        tone: 'milestone',
        stats: { happiness: 18, looks: 6 },
      }),
    },
    {
      id: 'cross_far_post',
      label: 'Float high to the tall striker 🎯',
      apply: () => ({
        logText: 'Pinpoint header finish — textbook wing play 🎯',
        tone: 'good',
        stats: { smarts: 4, happiness: 12 },
      }),
    },
  ]),

  ss(36, 'Bicycle Ambulance Siren Scares', '🚑', 'A mate trips over a kerb chasing a long ball and splits his chin open! 🚑', [
    {
      id: 'help_first_aid',
      label: 'Hold clean shirt on wound & call help 🩹',
      apply: () => ({
        logText: 'Stayed calm and helped your teammate to the clinic — lifelong loyalty! ❤️',
        tone: 'good',
        stats: { smarts: 8, happiness: 10 },
        relationshipDelta: 22,
        targetRelation: 'friend',
      }),
    },
    {
      id: 'panic_freeze',
      label: 'Panic & yell for neighbours 😱',
      apply: () => ({
        logText: 'Auntie next door rushed out with bandages and sorted him out 🩹',
        tone: 'normal',
        stats: { happiness: -4 },
      }),
    },
  ]),

  ss(37, 'Free-Kick Wall Argument', '📏', 'Opponents creep the defensive wall up 2 metres closer on your dead ball! 📏', [
    {
      id: 'chip_over_wall',
      label: 'Don’t argue — chip cleanly over them 🎯',
      apply: () => ({
        logText: 'Sailed smoothly over their heads into the net — zero words needed! 🎯',
        tone: 'good',
        stats: { smarts: 6, happiness: 14 },
      }),
    },
    {
      id: 'shove_wall',
      label: 'Shove them back yelling "TEN PACES!" 😤',
      apply: () => ({
        logText: 'Pushing match killed the vibe and almost ended the game early 😤',
        tone: 'bad',
        stats: { happiness: -6, health: -4 },
        violenceDelta: 5,
      }),
    },
  ]),

  ss(38, 'Night Training Solo Drills', '🌙', 'No one is out tonight, so you practice dribbling cones and left-foot shots against a garage wall! 🌙', [
    {
      id: 'grind_drills',
      label: 'Practice 200 wall passes 💪',
      apply: () => ({
        logText: 'First touch became silky smooth — stamina & discipline shot up! 💪',
        tone: 'good',
        stats: { health: 8, smarts: 6, happiness: 8 },
      }),
    },
    {
      id: 'call_it_early',
      label: 'Kick 10 shots & rest 🛌',
      apply: () => ({
        logText: 'Light evening touch kept legs fresh 🛌',
        tone: 'normal',
        stats: { health: 3, happiness: 4 },
      }),
    },
  ]),

  ss(39, 'Water Balloon Halftime Prank', '💦', 'Hot halftime break — someone passes a secret bucket of icy water balloons! 💦', [
    {
      id: 'soak_rival',
      label: 'Splash the loudest defender 😂',
      apply: () => ({
        logText: 'Direct hit!! Everybody rolled on the grass laughing in the 33°C sun 😂',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
    {
      id: 'stay_focused',
      label: 'Focus on tactical team talk 🧠',
      apply: () => ({
        logText: 'Came back organized and won the second half 3-0 🧠',
        tone: 'good',
        stats: { smarts: 6, happiness: 8 },
      }),
    },
  ]),

  ss(40, 'Sponsorship Boots From Local Shop', '🏪', 'The local sports shop owner offers R200 voucher if your squad wears his shop name on a banner! 🏪', [
    {
      id: 'hang_banner',
      label: 'Put up banner & promote shop 📣',
      apply: () => ({
        logText: 'Smart community deal! Got R200 boots/socks voucher for the squad 💰',
        tone: 'milestone',
        stats: { smarts: 8, happiness: 14 },
        moneyDelta: 200,
      }),
    },
    {
      id: 'keep_pure',
      label: 'Keep the street pitch ad-free ⚽',
      apply: () => ({
        logText: 'Just pure backyard football with friends ⚽',
        tone: 'normal',
        stats: { happiness: 6 },
      }),
    },
  ]),

  ss(41, 'Bafana Jersey Swap Pride', '🇿🇦', 'A visiting kid from Soweto loves your play and swaps his green-and-gold Bafana shirt with yours! 🇿🇦', [
    {
      id: 'swap_jerseys',
      label: 'Swap shirts & make a friend 🤝',
      apply: () => ({
        logText: 'Proudly rocked the Bafana shirt all week — new soccer brother made! 🇿🇦',
        tone: 'milestone',
        stats: { happiness: 16, looks: 8 },
        relationshipDelta: 15,
      }),
    },
    {
      id: 'keep_yours',
      label: 'Keep yours & sign his arm instead ✍️',
      apply: () => ({
        logText: 'Warm high-fives and laughs after a great game ✍️',
        tone: 'good',
        stats: { happiness: 8 },
      }),
    },
  ]),

  ss(42, 'Missed Open Goal Horror', '😬', 'Two metres out, keeper beaten, empty net — you somehow sky the ball over the power lines! 😬', [
    {
      id: 'laugh_it_off',
      label: 'Laugh at yourself & press harder 😂',
      apply: () => ({
        logText: 'Won the ball back 30 seconds later and tapped it in with your knee! Redemption! 💪',
        tone: 'good',
        stats: { happiness: 10, smarts: 4 },
      }),
    },
    {
      id: 'rage_kick_post',
      label: 'Kick the brick goalpost in anger 🦶',
      apply: () => ({
        logText: 'OOWW!! Bricks don’t move — bruised toes AND everyone laughed! 🤕',
        tone: 'bad',
        stats: { health: -10, happiness: -10 },
      }),
    },
  ]),

  ss(43, 'Skipping Homework for Soccer', '📚', 'Sun is golden, mates are shouting outside your gate — but tomorrow’s Maths assignment is untouched! 📚', [
    {
      id: 'homework_first',
      label: 'Finish homework in 45 mins, then play 📚',
      apply: () => ({
        logText: 'Best of both worlds!! Aced Maths AND caught the last hour of soccer 📚',
        tone: 'good',
        stats: { smarts: 10, happiness: 12, health: 4 },
        schoolBonusDelta: 8,
      }),
    },
    {
      id: 'play_till_dark',
      label: 'Forget homework & play till dark ⚽',
      apply: () => ({
        logText: 'Amazing goals today, zero homework tomorrow — teacher gave you a zero! 📉',
        tone: 'bad',
        stats: { happiness: 10, smarts: -6 },
        schoolBonusDelta: -10,
      }),
    },
  ]),

  ss(44, 'Tough Captaincy Choice', '©️', 'Your team appoints you captain, and your closest friend keeps hogging the ball badly! ©️', [
    {
      id: 'coach_kindly',
      label: 'Talk to him calmly at halftime 🤝',
      apply: () => ({
        logText: 'True leadership! He started passing and set up two goals in the win 🤝',
        tone: 'good',
        stats: { smarts: 8, happiness: 12 },
        relationshipDelta: 12,
      }),
    },
    {
      id: 'bench_him',
      label: 'Sub him off in front of everyone 😠',
      apply: () => ({
        logText: 'Won the match, though your friend stormed home fuming 😠',
        tone: 'bad',
        stats: { happiness: -4 },
        relationshipDelta: -15,
      }),
    },
  ]),

  ss(45, 'Rival Gang Interrupts Street Pitch', '🚨', 'Tough street guys stroll across mid-match demanding R100 "pitch rent" from players! 🚨', [
    {
      id: 'pack_up_safe',
      label: 'Grab ball & move to school field 🏃',
      apply: () => ({
        logText: 'Zero drama — kept everyone safe and kept playing down the road 🧠',
        tone: 'good',
        stats: { smarts: 8, happiness: 4 },
      }),
    },
    {
      id: 'fight_gang',
      label: 'Refuse & fight them for the pitch 👊',
      deathRisk: 10,
      apply: ({ age }) => ({
        logText: 'Heavy brawl!! Took punches to the ribs before neighbours intervened (-25 Health) 🤕',
        tone: 'bad',
        stats: { health: -25, happiness: -12 },
        violenceDelta: 16,
        deathRisk: age >= 15 ? 10 : 0,
        deathCause: 'Killed defending a street soccer pitch from armed thugs',
        deathLogText: '💀 FATAL! One of the gang thugs pulled a blade during the pitch fight.',
      }),
    },
  ]),

  ss(46, 'Crossbar Challenge for Cool Drinks', '🥤', 'Everyone chips in R10 each — first person to hit the crossbar from 20m wins the pot! 🥤', [
    {
      id: 'aim_crossbar',
      label: 'Take your shot (-R10) 🎯',
      apply: ({ money }) => {
        if (money < 10) return { logText: 'Cheered loudly as mates clanged balls off the iron pole 👏', tone: 'normal', stats: { happiness: 6 } };
        return Math.random() < 0.4
          ? {
              logText: 'CLANG!! Dead centre of the crossbar — pocketed R80 drink money! 🏆',
              tone: 'good',
              stats: { happiness: 15, looks: 5 },
              moneyDelta: 70,
            }
          : {
              logText: 'Two inches too high — missed the bar by a whisper! 😅',
              tone: 'normal',
              stats: { happiness: 2 },
              moneyDelta: -10,
            };
      },
    },
    {
      id: 'save_coin',
      label: 'Be the official referee instead 📣',
      apply: () => ({
        logText: 'Funny arguments over whether it grazed the crossbar! 📣',
        tone: 'good',
        stats: { happiness: 6 },
      }),
    },
  ]),

  ss(47, 'Volley Off the Verandah Wall', '🧱', 'Crazy fast 1-touch bounce-pass game off the concrete boundary wall! 🧱', [
    {
      id: 'one_touch_king',
      label: 'Show lightning 1-touch control ⚡',
      apply: () => ({
        logText: '22 clean wall bounces without letting it drop — reflexes razor sharp! ⚡',
        tone: 'good',
        stats: { health: 6, smarts: 5, happiness: 10 },
      }),
    },
    {
      id: 'blast_power',
      label: 'Blast full power shots 💥',
      apply: () => ({
        logText: 'Boomed thunderbolts till dusk — great leg workout 💥',
        tone: 'good',
        stats: { health: 6, happiness: 8 },
      }),
    },
  ]),

  ss(48, 'Dog Steals Match Ball!', '🐕', 'A playful Jack Russell darts onto the tar, clamps onto the ball, and bolts through three gardens! 🐕', [
    {
      id: 'chase_comedy',
      label: 'Chase the pup down laughing 😂',
      apply: () => ({
        logText: 'Best cardio sprint ever chasing a tiny dog with teeth glued to a size-5 ball 😂',
        tone: 'good',
        stats: { health: 6, happiness: 14 },
      }),
    },
    {
      id: 'swap_snack',
      label: 'Trade a biscuit piece for the ball 🍪',
      apply: () => ({
        logText: 'Clever trade worked in two seconds flat! 🧠',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
      }),
    },
  ]),

  ss(49, 'Respecting Elder Referee', '👴', 'Grandpa Mokoena sits on his stool calling offsides cleanly for the kids! 👴', [
    {
      id: 'accept_calls',
      label: 'Respect every whistle call 🙏',
      apply: () => ({
        logText: 'Clean sportsmanlike game — Grandpa bought everyone ice lollies after! 🍭',
        tone: 'good',
        stats: { happiness: 14, smarts: 5 },
      }),
    },
    {
      id: 'argue_offside',
      label: 'Shout about his eyesight 🙄',
      apply: () => ({
        logText: 'Aunties scolded you for disrespecting elders — red card from the game! 😳',
        tone: 'bad',
        stats: { happiness: -10, looks: -4 },
      }),
    },
  ]),

  ss(50, 'Township Night Cup Final!', '🏆', 'Floodlit community astroturf finals — full crowd drumming vuvuzelas around the cage! 🎺', [
    {
      id: 'carry_team',
      label: 'Leave everything on the turf! 🔥',
      apply: () => ({
        logText: 'BRACE + ASSIST IN THE FINAL!! Trophy lifted under vuvuzela thunder — legend status! 🏆',
        tone: 'milestone',
        stats: { health: 8, happiness: 22, looks: 10 },
        moneyDelta: 250,
      }),
    },
    {
      id: 'play_calm_dm',
      label: 'Anchor defence & protect the lead 🛡️',
      apply: () => ({
        logText: 'Zero goals conceded all night — R150 clean-sheet bonus! 🛡️',
        tone: 'milestone',
        stats: { health: 6, smarts: 8, happiness: 16 },
        moneyDelta: 150,
      }),
    },
  ]),
];
