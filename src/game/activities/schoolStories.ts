import { ActivityChoiceDef, ActivityStorylineDef } from './activityTypes';

const sc = (
  idx: number,
  title: string,
  emoji: string,
  description: string,
  choices: ActivityChoiceDef[],
  extra?: Partial<Pick<ActivityStorylineDef, 'minAge' | 'maxAge'>>
): ActivityStorylineDef => ({
  id: `act_sc_${String(idx).padStart(2, '0')}`,
  category: 'school',
  title,
  emoji,
  description,
  ...extra,
  choices,
});

export const SCHOOL_STORIES: ActivityStorylineDef[] = [
  sc(1, 'Surprise Maths Pop Quiz!', '📝', 'Mr. Nkosi slams down surprise quiz papers: "Pens up, 20 minutes, no talking!" 📝', [
    {
      id: 'focus_solve',
      label: 'Focus & solve step-by-step 🧠',
      apply: ({ smarts, smokingAddiction }) => {
        const pass = smarts - smokingAddiction * 0.25 >= 45;
        return pass
          ? {
              logText: '88%!! Teacher praised your working out in front of the whole class 📝',
              tone: 'good',
              stats: { smarts: 10, happiness: 10 },
              schoolBonusDelta: 10,
            }
          : {
              logText: 'Eish, you blanked on fractions and failed the pop quiz (34%) 📉',
              tone: 'bad',
              stats: { smarts: -4, happiness: -10 },
              schoolBonusDelta: -10,
            };
      },
    },
    {
      id: 'guess_fast',
      label: 'Circle random answers & nap 😴',
      apply: () => ({
        logText: '22%!! Teacher wrote "SEE ME AFTER CLASS" in huge red ink 📉',
        tone: 'bad',
        stats: { smarts: -6, happiness: -8 },
        schoolBonusDelta: -12,
      }),
    },
  ]),

  sc(2, 'Top Score Praise!', '🌟', 'Your English & Life Science marks come back top of the grade — principal announces it at assembly! 🌟', [
    {
      id: 'stay_humble',
      label: 'Thank teachers & keep grinding 📚',
      apply: () => ({
        logText: 'Academic star! Bursary scouts started noticing your name 🌟',
        tone: 'milestone',
        stats: { smarts: 12, happiness: 15, looks: 4 },
        schoolBonusDelta: 12,
      }),
    },
    {
      id: 'help_struggling_mate',
      label: 'Offer to tutor struggling classmates 🤝',
      apply: () => ({
        logText: 'Helped three mates pass — huge respect across the grade! 🤝',
        tone: 'good',
        stats: { smarts: 8, happiness: 14 },
        relationshipDelta: 15,
        schoolBonusDelta: 10,
      }),
    },
  ]),

  sc(3, 'Friends Tempt You to Bunk!', '😈', 'Mates tap the classroom window: "Come bunk Geography and chill by the mall!" 😈', [
    {
      id: 'bunk_class',
      label: 'Climb out & bunk class 😈',
      apply: () => ({
        logText: 'Got caught on the gate camera! Detention + grades slapped downward! 📉',
        tone: 'bad',
        stats: { smarts: -10, happiness: -6 },
        schoolBonusDelta: -15,
      }),
    },
    {
      id: 'stay_in_class',
      label: 'Stay in class & take notes 📖',
      apply: () => ({
        logText: 'Teacher covered exact exam essay questions while your mates got detention 📚',
        tone: 'good',
        stats: { smarts: 10, happiness: 6 },
        schoolBonusDelta: 10,
      }),
    },
  ]),

  sc(4, 'Afternoon Detention Room', '🪑', 'Stuck in silent afternoon detention writing 200 lines while everyone goes home! 🪑', [
    {
      id: 'study_detention',
      label: 'Use quiet time to read textbook 📖',
      apply: () => ({
        logText: 'Turned punishment into study time and nailed tomorrow’s work 📖',
        tone: 'good',
        stats: { smarts: 8, happiness: -2 },
        schoolBonusDelta: 6,
      }),
    },
    {
      id: 'flick_paper',
      label: 'Flick paper balls at the clock 😂',
      apply: () => ({
        logText: 'Teacher extended your detention by another week AND called your parents! 😱',
        tone: 'bad',
        stats: { smarts: -6, happiness: -10 },
        schoolBonusDelta: -10,
      }),
    },
  ]),

  sc(5, 'Falling in Love in Class!', '💘', 'You and your lab partner keep locking eyes over the Bunsen burner and smiling shyly! 💘', [
    {
      id: 'pass_note',
      label: 'Pass a cute note after bell 💌',
      apply: () => ({
        logText: 'They smiled ear-to-ear and walked you straight to the gate holding books ❤️',
        tone: 'milestone',
        stats: { happiness: 16, looks: 5 },
        relationshipDelta: 20,
      }),
    },
    {
      id: 'focus_lab',
      label: 'Nail the science experiment first 🧪',
      apply: () => ({
        logText: 'Impressed them with an A+ lab score AND got their number after 🧪',
        tone: 'good',
        stats: { smarts: 8, happiness: 12 },
        schoolBonusDelta: 6,
      }),
    },
  ]),

  sc(6, 'Leaked Exam Paper Whisper!', '📄', 'Someone slides a WhatsApp photo of tomorrow’s leaked Physical Science paper across your desk! 📄', [
    {
      id: 'report_leak',
      label: 'Delete it & study cleanly 📚',
      apply: () => ({
        logText: 'Smart integrity! The leaked paper got cancelled anyway — your real prep got you 82%! 📚',
        tone: 'good',
        stats: { smarts: 12, happiness: 10 },
        schoolBonusDelta: 12,
      }),
    },
    {
      id: 'memorize_leak',
      label: 'Cram the leaked answers 😈',
      apply: () => ({
        logText: 'BUSTED!! Invigilators traced the WhatsApp forward — suspended for 5 days & zero score! 😭',
        tone: 'bad',
        stats: { smarts: -12, happiness: -18 },
        schoolBonusDelta: -18,
        triggerSuspension: true,
      }),
    },
  ]),

  sc(7, 'Corridor Bully Ambush', '😡', 'A bigger kid shoulders your books into the puddle and laughs in front of Grade 9s! 😡', [
    {
      id: 'stand_and_scrap',
      label: 'Push back & fight 👊',
      apply: () => ({
        logText: 'Scuffle near the lockers! Scraped knuckles and principal warning, stood up for yourself though 👊',
        tone: 'bad',
        stats: { health: -12, happiness: 4, looks: 4 },
        violenceDelta: 8,
        schoolBonusDelta: -5,
      }),
    },
    {
      id: 'report_staff',
      label: 'Report straight to deputy principal 🏫',
      apply: () => ({
        logText: 'Bully got 3 days suspension while your books were replaced cleanly 🏫',
        tone: 'good',
        stats: { smarts: 8, happiness: 4 },
      }),
    },
  ]),

  sc(8, 'Temptation to Cheat in Hall', '👀', 'Exam desk neighbour leaves his neat Geography sheet wide open right next to your elbow! 👀', [
    {
      id: 'eyes_own_paper',
      label: 'Keep eyes on your own paper ✍️',
      apply: () => ({
        logText: 'Worked hard through every question honestly — passed cleanly! ✍️',
        tone: 'good',
        stats: { smarts: 8, happiness: 6 },
        schoolBonusDelta: 8,
      }),
    },
    {
      id: 'copy_answers',
      label: 'Copy 4 long answers fast 😬',
      apply: () =>
        Math.random() < 0.55
          ? {
              logText: 'CAUGHT RED-HANDED!! Zero marks on exam & parents summoned! 😭',
              tone: 'bad',
              stats: { smarts: -10, happiness: -16 },
              schoolBonusDelta: -16,
            }
          : {
              logText: 'Scraped a pass, though you didn’t learn a single thing 😬',
              tone: 'normal',
              stats: { smarts: -3, happiness: 2 },
            },
    },
  ]),

  sc(9, 'Threat of Suspension!', '🚨', 'Principal calls you in over smoking smells / late arrivals: "One more strike and you are SUSPENDED!" 🚨', [
    {
      id: 'promise_change',
      label: 'Apologize & commit to change 🙏',
      apply: () => ({
        logText: 'Took the warning seriously — cut cravings back and hit afternoon study club 🙏',
        tone: 'good',
        stats: { smarts: 8, happiness: 2 },
        smokingDelta: -15,
        schoolBonusDelta: 8,
      }),
    },
    {
      id: 'backchat_principal',
      label: 'Roll eyes & backchat principal 😤',
      apply: () => ({
        logText: '7-DAY SUSPENSION!! Grades crashed hard and parents were furious! 🚨',
        tone: 'bad',
        stats: { smarts: -12, happiness: -15 },
        schoolBonusDelta: -18,
        violenceDelta: 5,
        triggerSuspension: true,
      }),
    },
  ]),

  sc(10, 'University Bursary Interview!', '🎓', 'A top Pretoria bursary officer visits school looking for hardworking learners! 🎓', [
    {
      id: 'pitch_smart',
      label: 'Present your grades & goals boldly 🎓',
      apply: ({ smarts, smokingAddiction }) =>
        smarts >= 65 && smokingAddiction < 30
          ? {
              logText: 'BURSARY AWARDED!! R2,500 book stipend + guaranteed university funding path!! 🎓💰',
              tone: 'milestone',
              stats: { smarts: 10, happiness: 22 },
              moneyDelta: 2500,
              schoolBonusDelta: 15,
              triggerBursary: true,
            }
          : {
              logText: 'Interviewers urged you to raise your Smarts and drop bad habits first 📋',
              tone: 'normal',
              stats: { smarts: 4, happiness: -4 },
            },
    },
    {
      id: 'skip_interview',
      label: 'Too nervous — skip the room 😅',
      apply: () => ({
        logText: 'Missed a huge opportunity — vowed to be braver next time 😅',
        tone: 'bad',
        stats: { happiness: -6 },
      }),
    },
  ]),

  sc(11, 'Science Fair Volcano Explosion', '🌋', 'Your Science Fair team’s baking-soda rocket builds huge pressure on the gym table! 🌋', [
    {
      id: 'calibrate_safely',
      label: 'Measure ratio carefully 🧪',
      apply: () => ({
        logText: '1st PRIZE MEDAL!! Clean launch impressed judges and earned R300 book prize 🏆',
        tone: 'milestone',
        stats: { smarts: 12, happiness: 16 },
        moneyDelta: 300,
        schoolBonusDelta: 10,
      }),
    },
    {
      id: 'double_mixture',
      label: 'Pour double mixture for fun 💥',
      apply: () => ({
        logText: 'BOOM!! Soaked the History teacher’s blazer in red vinegar foam 😂',
        tone: 'bad',
        stats: { happiness: 8, smarts: -4 },
        schoolBonusDelta: -6,
      }),
    },
  ]),

  sc(12, 'Forgotten Homework Excuse', '📓', 'Teacher walks down your aisle checking Maths exercise books — yours is completely blank! 📓', [
    {
      id: 'admit_honestly',
      label: 'Admit it & ask for 1 extra day 🙏',
      apply: () => ({
        logText: 'Teacher appreciated honesty and let you submit after school 👍',
        tone: 'normal',
        stats: { smarts: 4, happiness: 2 },
      }),
    },
    {
      id: 'blame_loadshedding',
      label: 'Blame Stage 6 load shedding 🕯️',
      apply: () => ({
        logText: '"Even during break time?" Teacher gave you extra work plus detention 😂',
        tone: 'bad',
        stats: { smarts: -4, happiness: -6 },
        schoolBonusDelta: -6,
      }),
    },
  ]),

  sc(13, 'Debate Club Showdown', '🎤', 'School debate finals against rival Pretoria high — crowd packed inside the hall! 🎤', [
    {
      id: 'deliver_rebuttal',
      label: 'Deliver razor-sharp closing argument 🎤',
      apply: () => ({
        logText: 'Standing ovation!! Brought the trophy home and boosted Smarts massively 🏆',
        tone: 'milestone',
        stats: { smarts: 14, happiness: 16, looks: 4 },
        schoolBonusDelta: 12,
      }),
    },
    {
      id: 'freeze_mic',
      label: 'Stick quietly to written index cards 📄',
      apply: () => ({
        logText: 'Clean steady speech — solid silver medal performance 📄',
        tone: 'good',
        stats: { smarts: 6, happiness: 6 },
        schoolBonusDelta: 5,
      }),
    },
  ]),

  sc(14, 'Chewing Gum Warning', '🍬', 'Mrs. Dlamini stops mid-sentence: "Who is smacking Chappies in my Accounting class?!" 🍬', [
    {
      id: 'bin_gum',
      label: 'Spit into bin politely 🗑️',
      apply: () => ({
        logText: 'No drama, straight back to balance sheets 👍',
        tone: 'normal',
        stats: { smarts: 3 },
      }),
    },
    {
      id: 'blow_bubble',
      label: 'Blow a huge bubble & grin 😂',
      apply: () => ({
        logText: 'Class roared laughing right before you got sent to sweep the courtyard 😂',
        tone: 'bad',
        stats: { happiness: 6, smarts: -5 },
        schoolBonusDelta: -5,
      }),
    },
  ]),

  sc(15, 'Tuckshop Kota Stampede', '🍔', 'Only five warm kotas left at break — 40 hungry learners surge toward the counter! 🍔', [
    {
      id: 'share_lunch',
      label: 'Share yours with a friend who forgot money ❤️',
      apply: () => ({
        logText: 'Halved your kota with a grateful mate — true friendship ❤️',
        tone: 'good',
        stats: { happiness: 14 },
        relationshipDelta: 18,
      }),
    },
    {
      id: 'pack_healthy',
      label: 'Eat home sandwiches calmly 🥪',
      apply: () => ({
        logText: 'Saved R40 and still got straight back to study 🥪',
        tone: 'good',
        stats: { health: 4, smarts: 3 },
      }),
    },
  ]),

  sc(16, 'Library Silent Study Marathon', '📚', 'Exams start Monday — you lock yourself in the silent library corner for 3 hours! 📚', [
    {
      id: 'deep_focus',
      label: 'Summarize every chapter neatly 📝',
      apply: () => ({
        logText: 'Smarter & calmer! Grades jumped up nicely before exam week 📝',
        tone: 'good',
        stats: { smarts: 14, happiness: 6 },
        schoolBonusDelta: 14,
      }),
    },
    {
      id: 'nap_on_desk',
      label: 'Rest head for 20 mins on textbook 😴',
      apply: () => ({
        logText: 'Quick power nap refreshed your brain before revision 😴',
        tone: 'normal',
        stats: { health: 4, smarts: 4 },
      }),
    },
  ]),

  sc(17, 'Smoke Detector Sets Off Alarm!', '🚨', 'Boys light up inside the school toilets and trigger the fire siren across the whole building! 🚨', [
    {
      id: 'walk_out_fast',
      label: 'Walk out cleanly & report smoke 🚶',
      apply: () => ({
        logText: 'Principal cleared you immediately because your uniform didn’t smell like smoke 👍',
        tone: 'good',
        stats: { smarts: 6, happiness: 4 },
      }),
    },
    {
      id: 'join_toilet_smoke',
      label: 'Take a secret drag inside stall 🚬',
      apply: () => ({
        logText: 'Caught coughing in the smoke!! Suspended 3 days & addiction spiked! 🚬',
        tone: 'bad',
        stats: { health: -10, smarts: -10, happiness: -12 },
        smokingDelta: 20,
        schoolBonusDelta: -15,
      }),
    },
  ]),

  sc(18, 'Inter-High Athletics Sprint!', '🏃', '200m track finals — rival school sprinter taunts you in the starting blocks! 🏃', [
    {
      id: 'explode_blocks',
      label: 'Sprint your heart out! ⚡',
      apply: () => ({
        logText: 'GOLD MEDAL!! Smashed the school record while cheering echoed from the stands! 🥇',
        tone: 'milestone',
        stats: { health: 10, happiness: 18, looks: 8 },
      }),
    },
    {
      id: 'pace_smooth',
      label: 'Run steady for a clean bronze 🥉',
      apply: () => ({
        logText: 'Clean podium finish without pulling a muscle 🥉',
        tone: 'good',
        stats: { health: 6, happiness: 10 },
      }),
    },
  ]),

  sc(19, 'Caught Sleeping on Desk', '😴', 'Teacher taps your shoulder softly while drool spots your History notes! 😴', [
    {
      id: 'wash_face',
      label: 'Apologize & wash face with cold water 💧',
      apply: () => ({
        logText: 'Woke up sharp and answered the next two questions right 💧',
        tone: 'good',
        stats: { smarts: 4, health: 2 },
      }),
    },
    {
      id: 'snore_loudly',
      label: 'Wake up shouting "PRESENT!" 😂',
      apply: () => ({
        logText: 'Whole class cracked up laughing — still had to stand at the back 😂',
        tone: 'normal',
        stats: { happiness: 6, smarts: -4 },
        schoolBonusDelta: -4,
      }),
    },
  ]),

  sc(20, 'Choir & Marimba Auditions', '🎶', 'Music teacher invites talented singers & drummers to audition for the regional showcase! 🎶', [
    {
      id: 'sing_soulful',
      label: 'Audition boldly on stage 🎤',
      apply: () => ({
        logText: 'Chills!! Made the lead chorus and boosted confidence sky high 🎶',
        tone: 'good',
        stats: { happiness: 16, looks: 6 },
      }),
    },
    {
      id: 'help_backstage',
      label: 'Run sound & stage gear 🎚️',
      apply: () => ({
        logText: 'Learned real sound engineering skills backstage 🎚️',
        tone: 'good',
        stats: { smarts: 8, happiness: 8 },
      }),
    },
  ]),

  sc(21, 'School Computer Lab Coding', '💻', 'Your CAT teacher challenges the class to build a neat mini-website before the bell! 💻', [
    {
      id: 'code_website',
      label: 'Build & style a working page 💻',
      apply: () => ({
        logText: 'A+ Distinction!! Teacher asked you to help run the school tech club 💻',
        tone: 'milestone',
        stats: { smarts: 14, happiness: 12 },
        schoolBonusDelta: 12,
      }),
    },
    {
      id: 'play_flash_games',
      label: 'Sneak browser car games instead 🏎️',
      apply: () => ({
        logText: 'Fun 30 minutes until the teacher froze your screen remotely 😂',
        tone: 'bad',
        stats: { happiness: 4, smarts: -4 },
        schoolBonusDelta: -6,
      }),
    },
  ]),

  sc(22, 'Uniform Inspection Shock', '👔', 'Deputy principal checks socks, ties, and tucked shirts at the morning gate! 👔', [
    {
      id: 'neat_uniform',
      label: 'Uniform crisp & shoes polished ✨',
      apply: () => ({
        logText: 'Gold merit point for spotless pride in your uniform ✨',
        tone: 'good',
        stats: { looks: 6, smarts: 4, happiness: 6 },
        schoolBonusDelta: 4,
      }),
    },
    {
      id: 'wrong_takkies',
      label: 'Forgot & wore bright sneakers 😬',
      apply: () => ({
        logText: 'Had to write an apology note and pick up litter at break 😬',
        tone: 'bad',
        stats: { happiness: -6, looks: -3 },
      }),
    },
  ]),

  sc(23, 'Extra Maths Saturday Clinic', '➕', 'Free Saturday morning Maths revision camp runs at school with free sandwiches! ➕', [
    {
      id: 'attend_camp',
      label: 'Attend & smash algebra drills ➕',
      apply: () => ({
        logText: 'Suddenly quadratic equations clicked cleanly!! Smarts & grades surged! 📚',
        tone: 'milestone',
        stats: { smarts: 14, happiness: 10 },
        schoolBonusDelta: 14,
      }),
    },
    {
      id: 'sleep_in',
      label: 'Stay under blankets till noon 🛌',
      apply: () => ({
        logText: 'Cozy sleep, though friends got ahead on exam prep 🛌',
        tone: 'normal',
        stats: { health: 3, happiness: 4 },
      }),
    },
  ]),

  sc(24, 'Prefect / RCL Nomination', '🏅', 'Your class votes for RCL representative to speak up for learners at staff meetings! 🏅', [
    {
      id: 'run_for_rcl',
      label: 'Give an inspiring speech & run 🎤',
      apply: () => ({
        logText: 'ELECTED!! Leadership badge pinned on your blazer & big boost on CV! 🏅',
        tone: 'milestone',
        stats: { smarts: 10, happiness: 18, looks: 6 },
        schoolBonusDelta: 10,
      }),
    },
    {
      id: 'vote_friend',
      label: 'Nominate & campaign for your mate 🤝',
      apply: () => ({
        logText: 'Your mate won and thanked you publicly 🤝',
        tone: 'good',
        stats: { happiness: 10 },
        relationshipDelta: 15,
      }),
    },
  ]),

  sc(25, 'School Trip to Gold Reef City!', '🎢', 'Yellow buses roll up for the end-of-term excursion to Gold Reef City! 🎢', [
    {
      id: 'ride_anaconda',
      label: 'Ride the biggest rollercoaster front row! 🎢',
      apply: () => ({
        logText: 'Screamed your lungs out upside down — best school day of the year!! 🎢',
        tone: 'milestone',
        stats: { happiness: 20, health: 2 },
      }),
    },
    {
      id: 'tour_mine',
      label: 'Explore the gold mine history tour ⛏️',
      apply: () => ({
        logText: 'Cool underground tour — learned real Joburg history ⛏️',
        tone: 'good',
        stats: { smarts: 8, happiness: 12 },
      }),
    },
  ]),

  sc(26, 'Group Project Slacker', '📊', 'You did 90% of the Life Orientation poster while three group mates played cards! 📊', [
    {
      id: 'present_solo',
      label: 'Present clearly & claim fair credit 📊',
      apply: () => ({
        logText: 'Teacher noticed your hard work immediately and gave you 92% 🌟',
        tone: 'good',
        stats: { smarts: 10, happiness: 8 },
        schoolBonusDelta: 10,
      }),
    },
    {
      id: 'cover_for_all',
      label: 'Let everyone share the marks 🤝',
      apply: () => ({
        logText: 'Mates owed you big time and bought you lunch all week 🍔',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
        relationshipDelta: 15,
      }),
    },
  ]),

  sc(27, 'Matric Dance Date Dilemma', '💃', 'Big school dance posters go up — everyone is pairing up nervously! 💃', [
    {
      id: 'ask_crush',
      label: 'Ask your crush creatively 💐',
      apply: () => ({
        logText: 'THEY SAID YES!! Best night dancing and taking photos with the whole crew 💃',
        tone: 'milestone',
        stats: { happiness: 20, looks: 8 },
        relationshipDelta: 22,
      }),
    },
    {
      id: 'go_with_squad',
      label: 'Roll in with your best friends 😎',
      apply: () => ({
        logText: 'Zero stress, maximum dancing and loud laughs with the squad 😎',
        tone: 'good',
        stats: { happiness: 15 },
      }),
    },
  ]),

  sc(28, 'Phone Confiscated in Class!', '📱', 'Your phone blasts an Amapiano ringtone loud right in the middle of silent reading! 📱', [
    {
      id: 'hand_over_calmly',
      label: 'Say sorry & hand it over 🙏',
      apply: () => ({
        logText: 'Teacher locked it safely in the office till Friday without calling home 🙏',
        tone: 'normal',
        stats: { smarts: 2, happiness: -6 },
      }),
    },
    {
      id: 'refuse_handover',
      label: 'Refuse & argue loudly 😤',
      apply: () => ({
        logText: 'Sent straight to the principal’s office — parents called & grades penalized! 📉',
        tone: 'bad',
        stats: { happiness: -12, smarts: -6 },
        schoolBonusDelta: -10,
        violenceDelta: 4,
      }),
    },
  ]),

  sc(29, 'Spelling Bee / Essay Prize', '✍️', 'District essay contest announces a R500 cash prize for best SA story! ✍️', [
    {
      id: 'write_heart',
      label: 'Write a moving story about Pretoria ✍️',
      apply: ({ smarts }) =>
        smarts >= 55
          ? {
              logText: '1ST PLACE!! Won R500 cash and applause from the whole school 🏆',
              tone: 'milestone',
              stats: { smarts: 12, happiness: 18 },
              moneyDelta: 500,
              schoolBonusDelta: 10,
            }
          : {
              logText: 'Honourable mention! Practiced writing sharper and gained +8 Smarts 📝',
              tone: 'good',
              stats: { smarts: 8, happiness: 8 },
              schoolBonusDelta: 6,
            },
    },
    {
      id: 'skip_contest',
      label: 'Skip entering today 🚶',
      apply: () => ({
        logText: 'Watched classmates accept awards wishing you had entered 🚶',
        tone: 'normal',
        stats: { happiness: -2 },
      }),
    },
  ]),

  sc(30, 'Forgotten Lunch Money', '🥪', 'Check your blazer pocket at break — R0 left and stomach growling! 🥪', [
    {
      id: 'ask_bestie',
      label: 'Ask your best friend to share 🤝',
      apply: () => ({
        logText: 'Bestie split their peanut butter sandwich & apple right down the middle ❤️',
        tone: 'good',
        stats: { happiness: 10, health: 2 },
        relationshipDelta: 12,
        targetRelation: 'friend',
      }),
    },
    {
      id: 'study_through',
      label: 'Drink tap water & revise notes 📚',
      apply: () => ({
        logText: 'Hungry till 2 PM, though aced afternoon class test 📚',
        tone: 'normal',
        stats: { smarts: 6, health: -2 },
      }),
    },
  ]),

  sc(31, 'Chemistry Lab Spill!', '🧪', 'A beaker tips over near your desk splashing blue copper sulphate everywhere! 🧪', [
    {
      id: 'follow_safety',
      label: 'Shut valve & alert teacher fast 🛡️',
      apply: () => ({
        logText: 'Textbook lab safety! Teacher praised your quick thinking 🧪',
        tone: 'good',
        stats: { smarts: 10, happiness: 8 },
        schoolBonusDelta: 8,
      }),
    },
    {
      id: 'wipe_barehand',
      label: 'Try wipe chemical bare-handed 😬',
      apply: () => ({
        logText: 'Stinging skin rash sent you to sickbay! Always use gloves! (-8 Health) 🏥',
        tone: 'bad',
        stats: { health: -8, smarts: -4 },
      }),
    },
  ]),

  sc(32, 'Bus Breakdown on Way to Excursion', '🚌', 'The school bus breaks down halfway to Hartbeespoort Dam — 2 hours stuck roadside! 🚌', [
    {
      id: 'lead_songs',
      label: 'Lead choir songs & trivia games 🎶',
      apply: () => ({
        logText: 'Turned a breakdown into a rolling concert — teachers couldn’t stop smiling! 🎶',
        tone: 'good',
        stats: { happiness: 14, looks: 4 },
      }),
    },
    {
      id: 'read_book',
      label: 'Read quietly by the window 📖',
      apply: () => ({
        logText: 'Finished half a novel peacefully while mechanics fixed the belt 📖',
        tone: 'good',
        stats: { smarts: 8, happiness: 4 },
      }),
    },
  ]),

  sc(33, 'Teacher Suspects AI / Plagiarism', '🤖', 'Your Geography essay looks suspiciously polished — teacher calls you to explain it! 🤖', [
    {
      id: 'explain_orally',
      label: 'Explain every paragraph in your own words 🗣️',
      apply: () => ({
        logText: 'Nailed every single question cleanly — 90% confirmed! 🗣️',
        tone: 'good',
        stats: { smarts: 10, happiness: 12 },
        schoolBonusDelta: 10,
      }),
    },
    {
      id: 'mumble_caught',
      label: 'Stumble because you copied online 😬',
      apply: () => ({
        logText: 'Zero marks & parent email sent home — never copy blindly! 📉',
        tone: 'bad',
        stats: { smarts: -8, happiness: -12 },
        schoolBonusDelta: -14,
      }),
    },
  ]),

  sc(34, 'First-Aid & CPR Workshop', '🩺', 'Netcare paramedics visit school teaching real CPR and choking rescue! 🩺', [
    {
      id: 'practice_cpr',
      label: 'Volunteer on the dummy & certify 🩺',
      apply: () => ({
        logText: 'Earned a Junior First Responder certificate — real life-saving skill! 🩺',
        tone: 'milestone',
        stats: { smarts: 10, health: 6, happiness: 10 },
      }),
    },
    {
      id: 'watch_seat',
      label: 'Watch attentively from your seat 👀',
      apply: () => ({
        logText: 'Learned useful emergency steps 👍',
        tone: 'good',
        stats: { smarts: 4 },
      }),
    },
  ]),

  sc(35, 'High School Turf Locker Theft', '🔒', 'Someone snaps a cheap lock and steals a kid’s blazer near the changing rooms! 🔒', [
    {
      id: 'report_clue',
      label: 'Tell coach who ran out holding it 🔍',
      apply: () => ({
        logText: 'Blazer returned before last bell — grateful kid became a loyal mate 🔍',
        tone: 'good',
        stats: { smarts: 6, happiness: 10 },
        relationshipDelta: 14,
      }),
    },
    {
      id: 'check_own_bag',
      label: 'Double-lock your own bag safely 🎒',
      apply: () => ({
        logText: 'Kept all your textbooks and calculator safe 🎒',
        tone: 'normal',
        stats: { smarts: 4 },
      }),
    },
  ]),

  sc(36, 'Art Class Mural Painting', '🎨', 'School paints a giant rainbow-nation mural along the entrance wall! 🎨', [
    {
      id: 'paint_mural',
      label: 'Paint bold protea flowers 🎨',
      apply: () => ({
        logText: 'Everyone took selfies beside your section of the wall!! 🎨',
        tone: 'good',
        stats: { happiness: 14, looks: 6, smarts: 4 },
      }),
    },
    {
      id: 'clean_brushes',
      label: 'Mix colours & help organize supplies 🖌️',
      apply: () => ({
        logText: 'Smooth teamwork made the whole mural shine 🖌️',
        tone: 'good',
        stats: { happiness: 8, smarts: 4 },
      }),
    },
  ]),

  sc(37, 'Netball / Rugby Captain Speech', '🏉', 'Down by 6 points at halftime in the derby — squad looks defeated! 🏉', [
    {
      id: 'rally_team',
      label: 'Give a fiery halftime talk 🔥',
      apply: () => ({
        logText: 'Unreal comeback win!! Carried off the field cheering! 🏆',
        tone: 'milestone',
        stats: { health: 6, happiness: 18, looks: 6 },
      }),
    },
    {
      id: 'focus_basics',
      label: 'Tell everyone "back to basics" 🧠',
      apply: () => ({
        logText: 'Tightened defence and fought hard to the final whistle 💪',
        tone: 'good',
        stats: { health: 5, smarts: 5, happiness: 8 },
      }),
    },
  ]),

  sc(38, 'Careers Expo Day', '💼', 'Doctors, engineers, pilots, and chefs set up stalls inside the school hall! 💼', [
    {
      id: 'network_pros',
      label: 'Ask deep questions & grab pamphlets 💼',
      apply: () => ({
        logText: 'Got clear career goals and huge motivation to raise your grades! 💼',
        tone: 'good',
        stats: { smarts: 12, happiness: 10 },
        schoolBonusDelta: 10,
      }),
    },
    {
      id: 'grab_free_pens',
      label: 'Grab free branded pens & sweets 🖊️',
      apply: () => ({
        logText: 'Pocket full of cool pens and peppermints 😂',
        tone: 'normal',
        stats: { happiness: 6 },
      }),
    },
  ]),

  sc(39, 'Caught With Cigarettes in Bag!', '🚬', 'Random school bag check at morning lines! Teachers unzip your side pocket! 🚬', [
    {
      id: 'clean_bag',
      label: 'Nothing illegal — walk proudly! ✅',
      apply: ({ smokingAddiction }) =>
        smokingAddiction >= 25
          ? {
              logText: 'Busted!! Crushed cigarette pack found in your pocket — parents called & grades dropped! 🚬',
              tone: 'bad',
              stats: { happiness: -16, smarts: -8 },
              schoolBonusDelta: -15,
            }
          : {
              logText: 'Clean bag, zero stress — straight to class! ✅',
              tone: 'good',
              stats: { smarts: 6, happiness: 6 },
              schoolBonusDelta: 4,
            },
    },
  ]),

  sc(40, 'Substitute Teacher Chaos', '😜', 'A super quiet student teacher walks in while rowdy kids throw paper planes! 😜', [
    {
      id: 'help_sub',
      label: 'Sit cleanly & help quiet the rowdy side 🤝',
      apply: () => ({
        logText: 'Teacher sent a glowing note to your register teacher — bonus conduct marks! 🌟',
        tone: 'good',
        stats: { smarts: 8, happiness: 10 },
        schoolBonusDelta: 8,
      }),
    },
    {
      id: 'join_chaos',
      label: 'Launch a giant paper jet ✈️',
      apply: () => ({
        logText: 'Funny till the deputy principal walked through the door right behind it!! 😳',
        tone: 'bad',
        stats: { happiness: -8, smarts: -5 },
        schoolBonusDelta: -8,
      }),
    },
  ]),

  sc(41, 'Reading Out Loud Panic', '📖', 'Teacher picks YOUR name to read three long Shakespeare / Afrikaans paragraphs aloud! 📖', [
    {
      id: 'read_confidently',
      label: 'Read slowly with bold voice 🗣️',
      apply: () => ({
        logText: 'Nailed every tricky word cleanly — teacher nodded "Well done!" 👏',
        tone: 'good',
        stats: { smarts: 8, happiness: 10, looks: 4 },
        schoolBonusDelta: 6,
      }),
    },
    {
      id: 'rush_stumble',
      label: 'Speed-read nervously 😅',
      apply: () => ({
        logText: 'Pronounced one word funny, everybody giggled, still pushed through 😅',
        tone: 'normal',
        stats: { smarts: 3, happiness: -2 },
      }),
    },
  ]),

  sc(42, 'Rainy Day Hall Movies', '🎬', 'Sports day rained out, so the school puts a projector movie on in the hall! 🎬', [
    {
      id: 'chill_popcorn',
      label: 'Share snacks & enjoy the movie 🍿',
      apply: () => ({
        logText: 'Best chill afternoon laughing with friends inside the hall 🍿',
        tone: 'good',
        stats: { happiness: 14 },
      }),
    },
    {
      id: 'finish_notes',
      label: 'Knock out homework in the corner 📝',
      apply: () => ({
        logText: 'Homework done early so your whole weekend is free! 📝',
        tone: 'good',
        stats: { smarts: 8, happiness: 8 },
        schoolBonusDelta: 6,
      }),
    },
  ]),

  sc(43, 'Chess Club Challenge', '♟️', 'Quiet kid at the chess table dares anyone in the hall to beat him in 10 minutes! ♟️', [
    {
      id: 'play_chess',
      label: 'Sit down & play sharp tactics ♟️',
      apply: () => ({
        logText: 'Checkmated him with a knight fork!! Brainpower leveled up! 🧠',
        tone: 'milestone',
        stats: { smarts: 14, happiness: 12 },
        schoolBonusDelta: 8,
      }),
    },
    {
      id: 'learn_openings',
      label: 'Ask him to teach you openings 📖',
      apply: () => ({
        logText: 'Made a smart friend and picked up crisp logic tricks 📖',
        tone: 'good',
        stats: { smarts: 10, happiness: 8 },
        relationshipDelta: 12,
      }),
    },
  ]),

  sc(44, 'Report Card Day Nerves!', '📑', 'Brown sealed envelopes get handed down the rows — time to open your term report! 📑', [
    {
      id: 'check_marks',
      label: 'Open & face your marks 📑',
      apply: ({ smarts, smokingAddiction }) => {
        const eff = smarts - smokingAddiction * 0.25;
        if (eff >= 70) {
          return {
            logText: 'STRAIGHT HONOURS (A/B)!! Parents celebrated with takeaway supper tonight! 🎓',
            tone: 'milestone',
            stats: { happiness: 18, smarts: 6 },
            moneyDelta: 200,
          };
        }
        if (eff >= 45) {
          return {
            logText: 'Steady C-average pass — room to push harder next term! 👍',
            tone: 'normal',
            stats: { happiness: 6, smarts: 3 },
          };
        }
        return {
          logText: 'WARNING!! Failing report card — "Your grades are SLAPPING DOWN - Risk of DROPPING OUT!" 📉',
          tone: 'bad',
          stats: { happiness: -16, smarts: -4 },
        };
      },
    },
  ]),

  sc(45, 'School Garden Eco Club', '🌱', 'Volunteers plant spinach and fruit trees behind the school kitchen for feeding scheme! 🌱', [
    {
      id: 'dig_plant',
      label: 'Dig beds & plant seedlings 🌱',
      apply: () => ({
        logText: 'Fresh air, strong arms, and huge pride helping feed fellow learners ❤️',
        tone: 'good',
        stats: { health: 6, happiness: 14, smarts: 4 },
      }),
    },
    {
      id: 'water_beds',
      label: 'Carry watering cans nicely 💧',
      apply: () => ({
        logText: 'Nice peaceful break tending the garden beds 💧',
        tone: 'good',
        stats: { health: 4, happiness: 8 },
      }),
    },
  ]),

  sc(46, 'After-School Study Buddy Pact', '🤝', 'Your best friend suggests studying together twice a week so both of you smash Matric! 🤝', [
    {
      id: 'make_pact',
      label: 'Lock in the study pact! 📚',
      apply: () => ({
        logText: 'Accountability worked wonders — both of your marks jumped dramatically! 📚',
        tone: 'good',
        stats: { smarts: 12, happiness: 10 },
        relationshipDelta: 15,
        schoolBonusDelta: 12,
      }),
    },
    {
      id: 'prefer_solo',
      label: 'Study solo at your own pace 🎧',
      apply: () => ({
        logText: 'Quiet solo revision kept you steady 🎧',
        tone: 'normal',
        stats: { smarts: 6, happiness: 4 },
        schoolBonusDelta: 5,
      }),
    },
  ]),

  sc(47, 'Fireworks Prank in Courtyard', '🧨', 'Rowdy Grade 10s set off firecrackers near the staffroom windows! 🧨', [
    {
      id: 'stay_far',
      label: 'Walk straight away to safe quad 🚶',
      apply: () => ({
        logText: 'Zero trouble — the pranksters got suspended right after lunch 🚶',
        tone: 'good',
        stats: { smarts: 6 },
      }),
    },
    {
      id: 'laugh_watch_close',
      label: 'Stand right next to them filming 📱',
      apply: () => ({
        logText: 'Spark burned your sleeve AND principal grouped you with the pranksters! 😬',
        tone: 'bad',
        stats: { health: -6, happiness: -8 },
        schoolBonusDelta: -8,
      }),
    },
  ]),

  sc(48, 'Extra Bursary Maths Olympiad', '🧮', 'Optional national Maths Olympiad paper — brutal questions, huge university prestige! 🧮', [
    {
      id: 'enter_olympiad',
      label: 'Enter & test your brain 🧮',
      apply: () => ({
        logText: 'Made the top 10% regional round!! Bursary scouts circled your name! 🏆',
        tone: 'milestone',
        stats: { smarts: 16, happiness: 14 },
        schoolBonusDelta: 14,
      }),
    },
    {
      id: 'skip_olympiad',
      label: 'Focus on regular class tests 📝',
      apply: () => ({
        logText: 'Saved brain energy for core subjects 📝',
        tone: 'normal',
        stats: { smarts: 4 },
      }),
    },
  ]),

  sc(49, 'Broken Chair Prank Victim', '🪑', 'Somebody unscrewed a bolt on your desk chair — you sit down and CRASH to the floor! 🪑', [
    {
      id: 'bow_dramatically',
      label: 'Stand up & take a funny bow 😂',
      apply: () => ({
        logText: 'Turned embarrassment into comedy gold — everyone respected how chill you were 😂',
        tone: 'good',
        stats: { happiness: 10, health: -3, looks: 4 },
      }),
    },
    {
      id: 'swing_at_joker',
      label: 'Throw a textbook at the joker 😡',
      apply: () => ({
        logText: 'Missed him and hit the chalkboard!! Straight to detention! 📉',
        tone: 'bad',
        stats: { happiness: -10, smarts: -4 },
        violenceDelta: 6,
        schoolBonusDelta: -8,
      }),
    },
  ]),

  sc(50, 'Final Year Academic Awards Night', '🎓', 'Parents fill the school hall as top achievers and improved learners get called on stage! 🎓', [
    {
      id: 'walk_stage',
      label: 'Walk up proudly & give your best ✨',
      apply: ({ smarts, smokingAddiction }) =>
        smarts >= 60 && smokingAddiction < 30
          ? {
              logText: 'ACADEMIC DISTINCTION MEDAL!! Parents cried happy tears snapping photos! 🎓❤️',
              tone: 'milestone',
              stats: { smarts: 10, happiness: 22, looks: 6 },
              schoolBonusDelta: 10,
            }
          : {
              logText: 'Clapped for winners and promised yourself next term is YOUR turn! 💪',
              tone: 'normal',
              stats: { smarts: 6, happiness: 4 },
              schoolBonusDelta: 6,
            },
    },
  ]),
];
