import {
  EventChoiceDef,
  EventChoiceOutcome,
  MonthlyEventDef,
  SA_LIFESTYLE_EVENTS,
} from './saLifestyleEvents';

export type { EventChoiceDef, EventChoiceOutcome, MonthlyEventDef };

export function formatAgeLabel(age: number, months: number): string {
  const safeRawMonths = Math.max(0, Math.floor(months || 0));
  const normAge = Math.max(0, Math.floor(age || 0)) + Math.floor(safeRawMonths / 12);
  const normMonths = safeRawMonths % 12;
  const yearUnit = normAge === 1 ? 'Year' : 'Years';
  const monthUnit = normMonths === 1 ? 'Month' : 'Months';
  return `Age: ${normAge} ${yearUnit}, ${normMonths} ${monthUnit}`;
}

export const MONTHLY_EVENTS: MonthlyEventDef[] = [
  // =========================================================================
  // PRIMARY SCHOOL EVENTS (AGES 5 - 12) — 19 EVENTS
  // =========================================================================
  {
    id: 'family_move_job',
    minAge: 5,
    maxAge: 12,
    description: 'Your father got a new job in Pretoria and your family has to move. How do you feel? 🏠',
    choices: [
      {
        id: 'happy',
        label: 'Happy 😊',
        apply: () => ({
          logText: 'You are happy that your father got a new job and your family is moving 😊',
          tone: 'good',
          stats: { happiness: 8, smarts: 2 },
        }),
      },
      {
        id: 'sad',
        label: 'Sad 😢',
        apply: () => ({
          logText: 'You are sad because you have to leave your friends and move 😢',
          tone: 'bad',
          stats: { happiness: -7 },
        }),
      },
    ],
  },
  {
    id: 'grow_up_question',
    minAge: 5,
    maxAge: 10,
    description: 'Your teacher asks: "What do you want to be when you grow up?" 🏫',
    choices: [
      {
        id: 'doctor',
        label: 'Doctor 🩺',
        apply: () => ({
          logText: 'You shouted "Doctor!" and your teacher smiled proudly at you 😊',
          tone: 'good',
          stats: { smarts: 5, happiness: 4 },
        }),
      },
      {
        id: 'soccer',
        label: 'Soccer Player ⚽',
        apply: () => ({
          logText: 'You yelled "Bafana Bafana striker!" and celebrated at your desk ⚽',
          tone: 'good',
          stats: { health: 5, happiness: 5 },
        }),
      },
      {
        id: 'youtuber',
        label: 'YouTuber 📱',
        apply: () => ({
          logText: 'You told the class to like and subscribe. Everyone laughed 😂',
          tone: 'normal',
          stats: { happiness: 5, looks: 3, smarts: -2 },
        }),
      },
      {
        id: 'idk',
        label: "I don't know 🤷",
        apply: () => ({
          logText: 'You shrugged and said you just want break time 😅',
          tone: 'normal',
          stats: { happiness: -2, smarts: 1 },
        }),
      },
    ],
  },
  {
    id: 'bully_steals_lunch',
    minAge: 6,
    maxAge: 12,
    description: 'A bully steals your lunch near the swings. What do you do? 😡',
    choices: [
      {
        id: 'fight',
        label: 'Fight him 👊',
        apply: ({ health }) =>
          health >= 55 || Math.random() > 0.4
            ? {
                logText: 'You fought the bully and won! He ran off crying 💪',
                tone: 'good',
                stats: { happiness: 10, health: -4, looks: 2 },
              }
            : {
                logText: 'You swung at the bully and missed. You got bruised up 🤕',
                tone: 'bad',
                stats: { health: -8, happiness: -6 },
              },
      },
      {
        id: 'tell_teacher',
        label: 'Tell teacher 🏫',
        apply: () => ({
          logText: 'You told the teacher and she made him stand in the corner all break 😌',
          tone: 'normal',
          stats: { smarts: 4, happiness: -1 },
        }),
      },
      {
        id: 'share_lunch',
        label: 'Share lunch 🤝',
        apply: () => ({
          logText: 'You shared your sandwich and the bully actually became your friend 😊',
          tone: 'good',
          stats: { happiness: 6, health: -2 },
        }),
      },
    ],
  },
  {
    id: 'mom_wash_dishes',
    minAge: 6,
    maxAge: 12,
    description: 'Your mom asks you to wash the dishes before cartoons. What do you do? 🍽️',
    choices: [
      {
        id: 'do_it',
        label: 'Do it 🧽',
        apply: () => ({
          logText: 'You washed every pot clean! Mom gave you R30 for sweets 😊',
          tone: 'good',
          stats: { smarts: 4, happiness: 4 },
          moneyDelta: 30,
        }),
      },
      {
        id: 'pretend_sick',
        label: "Pretend you're sick 🤒",
        apply: () =>
          Math.random() > 0.55
            ? {
                logText: 'You faked a cough and got out of washing dishes 😏',
                tone: 'normal',
                stats: { happiness: 5 },
              }
            : {
                logText: 'Mom saw straight through your fake cough and gave you double chores 😢',
                tone: 'bad',
                stats: { happiness: -7, health: -2 },
              },
      },
      {
        id: 'run_away',
        label: 'Run away 🏃',
        apply: () => ({
          logText: 'You ran outside to play soccer and got grounded when you came back 😅',
          tone: 'bad',
          stats: { health: 3, happiness: -6 },
        }),
      },
    ],
  },
  {
    id: 'found_r50_ground',
    minAge: 6,
    maxAge: 12,
    description: 'You found R50 on the ground at school 💰',
    choices: [
      {
        id: 'keep_it',
        label: 'Keep it 😏',
        apply: () => ({
          logText: 'You kept the R50. You feel sneaky 😏',
          tone: 'good',
          stats: { happiness: 6 },
          moneyDelta: 50,
        }),
      },
      {
        id: 'give_teacher',
        label: 'Give to teacher 😇',
        apply: () => ({
          logText: 'You gave the R50 to your teacher. She praised your honesty 😊',
          tone: 'good',
          stats: { smarts: 6, happiness: 3 },
        }),
      },
      {
        id: 'buy_sweets',
        label: 'Buy sweets 🍬',
        apply: () => ({
          logText: 'You spent the R50 on sweets for everyone and felt like a superstar 🤩',
          tone: 'milestone',
          stats: { happiness: 10, health: -3 },
        }),
      },
    ],
  },
  {
    id: 'spelling_bee',
    minAge: 7,
    maxAge: 12,
    description: 'You were called on stage to spell "Jacaranda" in assembly 📚',
    choices: [
      {
        id: 'focus_spell',
        label: 'Spell it carefully 🧠',
        apply: ({ smarts }) =>
          smarts >= 55 || Math.random() > 0.35
            ? {
                logText: 'You spelled J-A-C-A-R-A-N-D-A and the whole hall cheered! 🎉',
                tone: 'good',
                stats: { smarts: 8, happiness: 8 },
              }
            : {
                logText: 'You spelled it wrong and heard giggles from the front row 😳',
                tone: 'bad',
                stats: { happiness: -5, smarts: 2 },
              },
      },
      {
        id: 'make_joke',
        label: 'Say "Purple Tree" 😂',
        apply: () => ({
          logText: 'You said "Purple Tree!" into the mic. The kids loved it 😂',
          tone: 'normal',
          stats: { happiness: 6, smarts: -3 },
        }),
      },
    ],
  },
  {
    id: 'barefoot_athletics',
    minAge: 6,
    maxAge: 12,
    description: 'It is Sports Day 100m sprint on the grass field 🏃',
    choices: [
      {
        id: 'kick_shoes_off',
        label: 'Sprint barefoot 🥇',
        apply: () => ({
          logText: 'You kicked off your shoes, flew down the field, and came 1st! 🥇',
          tone: 'milestone',
          stats: { health: 8, happiness: 7, looks: 2 },
        }),
      },
      {
        id: 'fake_cramp',
        label: 'Fake a cramp 🤕',
        apply: () => ({
          logText: 'You fell down pretending your leg hurt so you could eat an ice lolly 😅',
          tone: 'bad',
          stats: { health: -3, happiness: -3 },
        }),
      },
    ],
  },
  {
    id: 'loose_tooth',
    minAge: 6,
    maxAge: 10,
    description: 'Your front tooth is super loose during reading time 🦷',
    choices: [
      {
        id: 'yank_it',
        label: 'Pull it out 😬',
        apply: () => ({
          logText: 'Pop! Out came the tooth and the Tooth Mouse left R20 under your pillow 💰',
          tone: 'good',
          stats: { happiness: 5, looks: -2 },
          moneyDelta: 20,
        }),
      },
      {
        id: 'bite_apple',
        label: 'Bite an apple 🍎',
        apply: () => ({
          logText: 'Crunch! Your tooth got stuck in the apple and everyone screamed 😂',
          tone: 'normal',
          stats: { health: 3, happiness: 4 },
        }),
      },
    ],
  },
  {
    id: 'tuckshop_queue_jumper',
    minAge: 7,
    maxAge: 12,
    description: 'Someone jumps ahead of you in the tuckshop line 😡',
    choices: [
      {
        id: 'confront',
        label: 'Call them out 😤',
        apply: () => ({
          logText: 'You sent them to the back of the line and got the last sausage roll 😎',
          tone: 'good',
          stats: { happiness: 6, looks: 2 },
        }),
      },
      {
        id: 'buy_niknaks',
        label: 'Just buy NikNaks 😌',
        apply: () => ({
          logText: 'You stayed calm and enjoyed cheesy NikNaks under a tree 😌',
          tone: 'normal',
          stats: { happiness: 3, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'mango_tree_raid',
    minAge: 7,
    maxAge: 12,
    description: 'Giant ripe mangoes are hanging over your neighbour’s wall 🥭',
    choices: [
      {
        id: 'climb_fence',
        label: 'Knock one down 😏',
        apply: () =>
          Math.random() > 0.4
            ? {
                logText: 'You knocked down two sweet mangoes and shared them with friends 😋',
                tone: 'good',
                stats: { happiness: 7, health: 4 },
              }
            : {
                logText: 'The neighbour sprayed you with the garden hose! You ran home soaked 😂',
                tone: 'bad',
                stats: { happiness: -5, health: 2 },
              },
      },
      {
        id: 'ask_politely',
        label: 'Ask nicely 😊',
        apply: () => ({
          logText: 'Your neighbour smiled at your manners and gave you a whole bag of mangoes 😊',
          tone: 'good',
          stats: { happiness: 5, smarts: 4, health: 3 },
        }),
      },
    ],
  },
  {
    id: 'chappies_dare',
    minAge: 6,
    maxAge: 12,
    description: 'Your friend bets R10 you don’t know the Chappies wrapper trivia fact 🍬',
    choices: [
      {
        id: 'guess_smart',
        label: 'Answer it 🧠',
        apply: ({ smarts }) =>
          smarts >= 50 || Math.random() > 0.45
            ? {
                logText: 'You nailed the trivia fact and won R10 from your friend! 💰',
                tone: 'good',
                stats: { smarts: 5, happiness: 5 },
                moneyDelta: 10,
              }
            : {
                logText: 'Wrong answer! You had to hand over R10 😢',
                tone: 'bad',
                stats: { happiness: -4, smarts: 2 },
                moneyDelta: -10,
              },
      },
      {
        id: 'eat_gum',
        label: 'Chew 5 Chappies at once 😋',
        apply: () => ({
          logText: 'You stuffed 5 gums in your mouth and blew a bubble bigger than your face 😂',
          tone: 'normal',
          stats: { happiness: 6, health: -3 },
        }),
      },
    ],
  },
  {
    id: 'stray_puppy',
    minAge: 5,
    maxAge: 12,
    description: 'A cute scruffy puppy follows you home from the school gate 🐶',
    choices: [
      {
        id: 'feed_play',
        label: 'Play fetch 🐾',
        apply: () => ({
          logText: 'You gave the puppy water and played fetch until his owner found him 😊',
          tone: 'good',
          stats: { happiness: 9, health: 3 },
        }),
      },
      {
        id: 'sneak_bedroom',
        label: 'Hide him in your room 🤫',
        apply: () => ({
          logText: 'He barked when Mom walked in! You had to sweep the whole yard 😅',
          tone: 'bad',
          stats: { happiness: -4, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'science_volcano',
    minAge: 8,
    maxAge: 12,
    description: 'It is your turn at the school Science Fair volcano project 🌋',
    choices: [
      {
        id: 'pour_all',
        label: 'Pour all the vinegar 💥',
        apply: () => ({
          logText: 'BOOM! Foam hit the ceiling and soaked the front row. Everyone cheered! 🎉',
          tone: 'milestone',
          stats: { happiness: 8, smarts: -3 },
        }),
      },
      {
        id: 'measure_carefully',
        label: 'Measure neatly 🧪',
        apply: () => ({
          logText: 'Clean eruption! You won 1st prize at the science fair 🏅',
          tone: 'good',
          stats: { smarts: 8, happiness: 4 },
        }),
      },
    ],
  },
  {
    id: 'rainy_puddles',
    minAge: 5,
    maxAge: 11,
    description: 'A big rainstorm left a huge muddy puddle outside school 🌧️',
    choices: [
      {
        id: 'cannonball',
        label: 'Jump right in 💦',
        apply: () => ({
          logText: 'SPLASH! You got mud everywhere and laughed the whole walk home 😄',
          tone: 'normal',
          stats: { happiness: 9, looks: -4 },
        }),
      },
      {
        id: 'tiptoe_around',
        label: 'Walk around carefully 👞',
        apply: () => ({
          logText: 'You kept your school shoes spotless and dry 😎',
          tone: 'good',
          stats: { looks: 4, smarts: 3 },
        }),
      },
    ],
  },
  {
    id: 'chalkboard_drawing',
    minAge: 6,
    maxAge: 12,
    description: 'The teacher steps out and leaves colourful chalk on the board 🏫',
    choices: [
      {
        id: 'draw_caricature',
        label: 'Draw funny cartoons 🎨',
        apply: () =>
          Math.random() > 0.5
            ? {
                logText: 'The class howled with laughter and you erased it just in time! 😂',
                tone: 'good',
                stats: { happiness: 8 },
              }
            : {
                logText: 'Teacher walked back in and caught you! Detention after school 😢',
                tone: 'bad',
                stats: { happiness: -7, smarts: -2 },
              },
      },
      {
        id: 'solve_maths',
        label: 'Practice maths silently 📖',
        apply: () => ({
          logText: 'You stayed focused and mastered your times tables 😊',
          tone: 'good',
          stats: { smarts: 6, happiness: 2 },
        }),
      },
    ],
  },
  {
    id: 'jumping_castle_party',
    minAge: 5,
    maxAge: 11,
    description: 'You are at a cousin’s birthday party with a giant jumping castle 🎉',
    choices: [
      {
        id: 'backflip',
        label: 'Do wild flips 🤸',
        apply: () => ({
          logText: 'You bounced off the wall straight into the grass! Totally worth it 😄',
          tone: 'normal',
          stats: { happiness: 7, health: -4 },
        }),
      },
      {
        id: 'cake_line',
        label: 'Guard the cake table 🍰',
        apply: () => ({
          logText: 'You got the biggest corner slice with extra icing! 😋',
          tone: 'good',
          stats: { happiness: 5, health: -2 },
        }),
      },
    ],
  },
  {
    id: 'cartoon_loadshedding',
    minAge: 6,
    maxAge: 12,
    description: 'Load shedding just turned off the TV right during cartoons ⚡',
    choices: [
      {
        id: 'read_book',
        label: 'Read by torchlight 🔦',
        apply: () => ({
          logText: 'You built a blanket fort and read stories until the power came back 😊',
          tone: 'good',
          stats: { smarts: 6, happiness: 3 },
        }),
      },
      {
        id: 'street_diski',
        label: 'Play street soccer ⚽',
        apply: () => ({
          logText: 'You used two bricks as goalposts and played street soccer till dark! ⚽',
          tone: 'good',
          stats: { health: 7, happiness: 6 },
        }),
      },
    ],
  },
  {
    id: 'class_monitor_power',
    minAge: 8,
    maxAge: 12,
    description: 'Teacher makes you class monitor to write down noisy kids 📝',
    choices: [
      {
        id: 'strict_list',
        label: 'Write every name down ✍️',
        apply: () => ({
          logText: 'Kids glared at you at break, though Teacher praised you 😊',
          tone: 'normal',
          stats: { smarts: 5, happiness: -4 },
        }),
      },
      {
        id: 'let_slide',
        label: 'Leave the paper blank 😎',
        apply: () => ({
          logText: 'Zero names written down — you became the class hero! 🎉',
          tone: 'good',
          stats: { happiness: 8, smarts: -3 },
        }),
      },
    ],
  },
  {
    id: 'grandma_bonus',
    minAge: 5,
    maxAge: 12,
    description: 'Gogo came to visit with warm vetkoek! 👵',
    choices: [
      {
        id: 'sing_song',
        label: 'Show your school books 📚',
        apply: () => ({
          logText: 'Gogo beamed with pride and slipped R100 into your hand 💰',
          tone: 'milestone',
          stats: { happiness: 8 },
          moneyDelta: 100,
        }),
      },
      {
        id: 'eat_vetkoek',
        label: 'Eat three vetkoek 😋',
        apply: () => ({
          logText: 'You devoured warm vetkoek with apricot jam in record time 😋',
          tone: 'good',
          stats: { happiness: 6, health: 3 },
        }),
      },
    ],
  },

  // =========================================================================
  // HIGH SCHOOL EVENTS (AGES 13 - 18) — 18 EVENTS
  // =========================================================================
  {
    id: 'hs_cigarette_offer',
    minAge: 13,
    maxAge: 18,
    description: 'A classmate offers you a cigarette behind the tuckshop. What do you do? 🚬',
    choices: [
      {
        id: 'accept',
        label: 'Accept 🚬',
        apply: () => ({
          logText: 'You smoked it and coughed all afternoon. You feel dizzy 🤢',
          tone: 'bad',
          stats: { happiness: 3, health: -12, looks: -2 },
        }),
      },
      {
        id: 'decline',
        label: 'Decline ✋',
        apply: () => ({
          logText: 'You turned it down and bought a cold Cream Soda instead 😎',
          tone: 'good',
          stats: { health: 5, smarts: 4 },
        }),
      },
    ],
  },
  {
    id: 'hs_crush_homework',
    minAge: 13,
    maxAge: 18,
    description: 'Your crush texts: "Hey 😊 please send me the Maths homework?" 📱',
    choices: [
      {
        id: 'send_photos',
        label: 'Send the answers 📸',
        apply: () => ({
          logText: 'Your crush sent heart emojis back! You feel ecstatic 😍',
          tone: 'good',
          stats: { happiness: 7, smarts: -2 },
        }),
      },
      {
        id: 'teach_them',
        label: 'Study together early 📚',
        apply: () => ({
          logText: 'You met at the library and explained the problems together 😊',
          tone: 'milestone',
          stats: { smarts: 5, happiness: 5, looks: 3 },
        }),
      },
      {
        id: 'ignore_text',
        label: 'Leave on read 🙄',
        apply: () => ({
          logText: 'Your crush glared at you in class, though your homework stayed safe 😅',
          tone: 'normal',
          stats: { smarts: 3, happiness: -4 },
        }),
      },
    ],
  },
  {
    id: 'hs_uniform_inspection',
    minAge: 13,
    maxAge: 18,
    description: 'The principal is doing a strict uniform check at the gate! 🏫',
    choices: [
      {
        id: 'tuck_fast',
        label: 'Fix your tie fast 👔',
        apply: () => ({
          logText: 'You tucked in your shirt just in time and passed inspection 😎',
          tone: 'good',
          stats: { looks: 4, smarts: 2 },
        }),
      },
      {
        id: 'argue_style',
        label: 'Argue about fashion 😤',
        apply: () => ({
          logText: 'You looked sharp, but got Friday detention for talking back 😢',
          tone: 'bad',
          stats: { happiness: -6, looks: 3 },
        }),
      },
    ],
  },
  {
    id: 'hs_tiktok_quad',
    minAge: 13,
    maxAge: 18,
    description: 'An Amapiano dance battle starts in the school quad! 🎶',
    choices: [
      {
        id: 'hit_dance',
        label: 'Join the circle 🕺',
        apply: () => ({
          logText: 'You dropped insane footwork and everyone cheered wildly! 🔥',
          tone: 'milestone',
          stats: { happiness: 9, looks: 5 },
        }),
      },
      {
        id: 'film_it',
        label: 'Film your friends 📱',
        apply: () => ({
          logText: 'You caught every angle cleanly and stayed out of trouble 😄',
          tone: 'normal',
          stats: { happiness: 4, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'hs_derby_day',
    minAge: 13,
    maxAge: 18,
    description: 'It is Derby Day against Pretoria’s biggest rival school! ⚽',
    choices: [
      {
        id: 'play_hard',
        label: 'Play your heart out ⚽',
        apply: () => ({
          logText: 'You made the winning play in front of the whole school! 🎉',
          tone: 'good',
          stats: { health: 7, happiness: 6, looks: 3 },
        }),
      },
      {
        id: 'war_cry',
        label: 'Lead the cheers 📣',
        apply: () => ({
          logText: 'You lost your voice cheering from the stands! What a day 😄',
          tone: 'normal',
          stats: { happiness: 8, health: -2 },
        }),
      },
    ],
  },
  {
    id: 'hs_surprise_quiz',
    minAge: 13,
    maxAge: 18,
    description: 'Your Maths teacher drops a surprise pop quiz! 📝',
    choices: [
      {
        id: 'wing_it',
        label: 'Try your best 🧠',
        apply: ({ smarts }) =>
          smarts >= 58 || Math.random() > 0.45
            ? {
                logText: 'You remembered the formulas and scored 82%! 😎',
                tone: 'good',
                stats: { smarts: 6, happiness: 5 },
              }
            : {
                logText: 'You blanked on half the page and got 34% 😢',
                tone: 'bad',
                stats: { happiness: -6, smarts: 2 },
              },
      },
      {
        id: 'peek_neighbour',
        label: 'Peek at your neighbour 👀',
        apply: () =>
          Math.random() > 0.55
            ? {
                logText: 'Sneaky! You copied three answers and passed cleanly 😏',
                tone: 'normal',
                stats: { happiness: 3, smarts: -2 },
              }
            : {
                logText: 'Busted! The teacher tore up your quiz in front of everybody 😳',
                tone: 'bad',
                stats: { happiness: -8, smarts: -5 },
              },
      },
    ],
  },
  {
    id: 'hs_taxi_front_seat',
    minAge: 14,
    maxAge: 18,
    description: 'You got stuck in the front seat of a packed Quantum taxi 🚕',
    choices: [
      {
        id: 'collect_fares',
        label: 'Count all the fares 💰',
        apply: () => ({
          logText: 'You handled every R10 and R20 note like a pro! The driver nodded 😎',
          tone: 'good',
          stats: { smarts: 5, happiness: 4 },
        }),
      },
      {
        id: 'mess_change',
        label: 'Drop the change 😅',
        apply: () => ({
          logText: 'You dropped coins under the seat and the whole taxi groaned 😳',
          tone: 'bad',
          stats: { happiness: -5 },
        }),
      },
    ],
  },
  {
    id: 'hs_phone_confiscated',
    minAge: 13,
    maxAge: 18,
    description: 'Your phone buzzes loudly in your blazer during History class 📱',
    choices: [
      {
        id: 'hide_blazer',
        label: 'Mute it secretly 🤫',
        apply: () => ({
          logText: 'Smooth move! Teacher looked right at you and suspected nothing 😏',
          tone: 'good',
          stats: { happiness: 4, smarts: 2 },
        }),
      },
      {
        id: 'hand_over',
        label: 'Get caught 😢',
        apply: () => ({
          logText: 'Teacher locked your phone in the office safe until Friday 😢',
          tone: 'bad',
          stats: { happiness: -7 },
        }),
      },
    ],
  },
  {
    id: 'hs_group_slackers',
    minAge: 14,
    maxAge: 18,
    description: 'Your group partners did zero work on tomorrow’s project 😡',
    choices: [
      {
        id: 'carry_team',
        label: 'Finish it yourself 📚',
        apply: () => ({
          logText: 'You stayed up late doing everything and got 90%, though you feel exhausted 😴',
          tone: 'good',
          stats: { smarts: 7, health: -5 },
        }),
      },
      {
        id: 'expose_them',
        label: 'Put only your name 😈',
        apply: () => ({
          logText: 'Teacher gave you full marks and gave the slackers zero! Justice 😈',
          tone: 'normal',
          stats: { smarts: 4, happiness: 4 },
        }),
      },
    ],
  },
  {
    id: 'hs_valentine_rose',
    minAge: 14,
    maxAge: 18,
    description: 'Someone delivered a mystery red rose to your desk 🌹',
    choices: [
      {
        id: 'flash_smile',
        label: 'Smile & own it 😎',
        apply: () => ({
          logText: 'Half the class wondered who sent it! Your confidence soared 😎',
          tone: 'good',
          stats: { happiness: 7, looks: 5 },
        }),
      },
      {
        id: 'check_handwriting',
        label: 'Investigate who sent it 🕵️',
        apply: () => ({
          logText: 'You figured out your secret admirer and left a cute note back 😊',
          tone: 'normal',
          stats: { smarts: 4, happiness: 3 },
        }),
      },
    ],
  },
  {
    id: 'hs_hatfield_party',
    minAge: 15,
    maxAge: 18,
    description: 'Friends invite you to a big Friday party in Hatfield 🎉',
    choices: [
      {
        id: 'go_party',
        label: 'Sneak out past curfew 🎉',
        apply: () =>
          Math.random() > 0.45
            ? {
                logText: 'Wild night of dancing and you snuck back in unseen! 🎉',
                tone: 'good',
                stats: { happiness: 9, health: -4 },
              }
            : {
                logText: 'Dad was waiting in the dark lounge! Grounded for a whole month 😢',
                tone: 'bad',
                stats: { happiness: -9, health: -2 },
              },
      },
      {
        id: 'stay_home',
        label: 'Stay home safely 🏠',
        apply: () => ({
          logText: 'You avoided any drama and got plenty of sleep 😌',
          tone: 'normal',
          stats: { health: 4, smarts: 3 },
        }),
      },
    ],
  },
  {
    id: 'hs_kota_tab',
    minAge: 13,
    maxAge: 18,
    description: 'You smell fresh kotas outside the school gate 🍔',
    choices: [
      {
        id: 'buy_kota',
        label: 'Buy a kota (-R45) 😋',
        apply: ({ money }) => ({
          logText: 'That loaded kota with spicy atchar hit the spot! 😋',
          tone: 'good',
          stats: { happiness: 9, health: -3 },
          moneyDelta: money >= 45 ? -45 : 0,
        }),
      },
      {
        id: 'save_cash',
        label: 'Save your cash 🍎',
        apply: () => ({
          logText: 'You walked past the kota stand and ate healthy at home 😌',
          tone: 'normal',
          stats: { health: 5, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'hs_loadshedding_study',
    minAge: 13,
    maxAge: 18,
    description: 'Stage 6 load shedding hits right when you need to study ⚡',
    choices: [
      {
        id: 'candle_study',
        label: 'Study by lantern 🔦',
        apply: () => ({
          logText: 'You studied by lantern light while everyone else complained! 📚',
          tone: 'good',
          stats: { smarts: 8, happiness: -3 },
        }),
      },
      {
        id: 'sleep_early',
        label: 'Go to sleep 😴',
        apply: () => ({
          logText: 'You got 10 hours of sleep and felt super refreshed 😴',
          tone: 'normal',
          stats: { health: 6, smarts: -3 },
        }),
      },
    ],
  },
  {
    id: 'hs_glowup_hair',
    minAge: 14,
    maxAge: 18,
    description: 'You have R150 saved for a fresh haircut or braids 💈',
    choices: [
      {
        id: 'fresh_cut',
        label: 'Visit the barber/salon ✨',
        apply: ({ money }) => ({
          logText: 'Fresh look! Everyone complimented your hair on Monday morning ✨',
          tone: 'good',
          stats: { looks: 8, happiness: 6 },
          moneyDelta: money >= 150 ? -150 : 0,
        }),
      },
      {
        id: 'diy_scissors',
        label: 'Cut it yourself ✂️',
        apply: () => ({
          logText: 'Big mistake! One side came out crooked and you wore a beanie all month 😳',
          tone: 'bad',
          stats: { looks: -8, happiness: -5 },
        }),
      },
    ],
  },
  {
    id: 'hs_career_day',
    minAge: 15,
    maxAge: 18,
    description: 'Doctors and engineers visit your school for Career Day 🎓',
    choices: [
      {
        id: 'ask_questions',
        label: 'Ask smart questions 🙋',
        apply: () => ({
          logText: 'A software developer gave you great advice about getting 70%+ for Matric! 💡',
          tone: 'milestone',
          stats: { smarts: 7, happiness: 4 },
        }),
      },
      {
        id: 'free_pens',
        label: 'Just grab free sweets 🍬',
        apply: () => ({
          logText: 'You left with pocketfuls of free pens and zero notes 😅',
          tone: 'normal',
          stats: { happiness: 4 },
        }),
      },
    ],
  },
  {
    id: 'hs_life_orientation',
    minAge: 13,
    maxAge: 18,
    description: 'Teacher asks if money buys happiness in Life Orientation 💬',
    choices: [
      {
        id: 'debate_yes',
        label: '"Biltong isn’t free!" 😂',
        apply: () => ({
          logText: 'The whole class burst out laughing and clapped at your point! 😂',
          tone: 'good',
          stats: { happiness: 6, smarts: 3 },
        }),
      },
      {
        id: 'debate_health',
        label: '"Health comes first" 💚',
        apply: () => ({
          logText: 'Great speech! You got top marks for class participation 😊',
          tone: 'good',
          stats: { smarts: 5, health: 3 },
        }),
      },
    ],
  },
  {
    id: 'hs_weekend_hustle',
    minAge: 15,
    maxAge: 18,
    description: 'Your uncle offers you Saturday work sweeping his shop 💰',
    choices: [
      {
        id: 'work_shift',
        label: 'Work Saturday (+R350) 💪',
        apply: () => ({
          logText: 'Hard work paid off! Your uncle handed you R350 cash 💰',
          tone: 'good',
          stats: { health: 3, happiness: -2 },
          moneyDelta: 350,
        }),
      },
      {
        id: 'sleep_saturday',
        label: 'Sleep till noon 😴',
        apply: () => ({
          logText: 'You stayed under the blankets scrolling memes all morning 😌',
          tone: 'normal',
          stats: { happiness: 5 },
        }),
      },
    ],
  },
  {
    id: 'hs_bunk_pavilion',
    minAge: 14,
    maxAge: 18,
    description: 'Friends whisper: "Let’s bunk Biology and chill outside!" 😏',
    choices: [
      {
        id: 'bunk_now',
        label: 'Bunk class 😏',
        apply: () =>
          Math.random() > 0.5
            ? {
                logText: 'You chilled behind the pavilion eating chips and never got caught! 😏',
                tone: 'normal',
                stats: { happiness: 7, smarts: -4 },
              }
            : {
                logText: 'Caught by the deputy principal! Your parents were called 😢',
                tone: 'bad',
                stats: { happiness: -7, smarts: -4 },
              },
      },
      {
        id: 'stay_class',
        label: 'Stay in class 📖',
        apply: () => ({
          logText: 'You stayed in Biology and actually understood the whole lesson! 😊',
          tone: 'good',
          stats: { smarts: 6 },
        }),
      },
    ],
  },

  // =========================================================================
  // ADULT LIFE EVENTS (AGES 18+) — 19 EVENTS (TOTAL = 56 EVENTS)
  // =========================================================================
  {
    id: 'adult_stage6_dinner',
    minAge: 18,
    maxAge: 95,
    description: 'Eskom Stage 6 cuts the power right at dinner time ⚡',
    choices: [
      {
        id: 'braai_outside',
        label: 'Light a braai 🔥',
        apply: ({ money }) => ({
          logText: 'You lit the braai and had a great evening with neighbours under the stars 🔥',
          tone: 'good',
          stats: { happiness: 9 },
          moneyDelta: money >= 200 ? -200 : 0,
        }),
      },
      {
        id: 'buy_inverter',
        label: 'Buy mini UPS (-R650) 💡',
        apply: ({ money }) =>
          money >= 650
            ? {
                logText: 'Wi-Fi stayed on all night while the whole block went dark! 💡',
                tone: 'good',
                stats: { smarts: 6, happiness: 5 },
                moneyDelta: -650,
              }
            : {
                logText: 'Not enough Rand for a UPS — you ate cereal in the dark 😢',
                tone: 'bad',
                stats: { happiness: -6 },
              },
      },
      {
        id: 'stare_dark',
        label: 'Stare at ceiling 😑',
        apply: () => ({
          logText: 'You sat in silence watching your phone battery drop to 1% 😑',
          tone: 'bad',
          stats: { happiness: -6 },
        }),
      },
    ],
  },
  {
    id: 'adult_pothole_trap',
    minAge: 18,
    maxAge: 85,
    description: 'A rain puddle hides a giant pothole right in front of you! 🚗',
    choices: [
      {
        id: 'swerve_fast',
        label: 'Swerve fast 🏎️',
        apply: () =>
          Math.random() > 0.45
            ? {
                logText: 'F1 reflexes! You dodged the pothole cleanly 😎',
                tone: 'good',
                stats: { happiness: 5, looks: 2 },
              }
            : {
                logText: 'BANG! Popped a tyre — R1,800 repair bill 😢',
                tone: 'bad',
                stats: { happiness: -8 },
                moneyDelta: -1800,
              },
      },
      {
        id: 'crawl_hazards',
        label: 'Crawl slowly 🐢',
        apply: () => ({
          logText: 'Safe and steady! You saved your tyres 😌',
          tone: 'normal',
          stats: { smarts: 4 },
        }),
      },
    ],
  },
  {
    id: 'adult_family_loan',
    minAge: 18,
    maxAge: 80,
    description: 'Your cousin texts: "Please spot me R1,000 until Friday, urgent 🙏" 💰',
    choices: [
      {
        id: 'send_cash',
        label: 'Send R1,000 💸',
        apply: ({ money }) =>
          money >= 1000
            ? {
                logText: 'You sent R1,000. On Friday his profile picture mysteriously vanished 😅',
                tone: 'normal',
                stats: { happiness: 4 },
                moneyDelta: -1000,
              }
            : {
                logText: 'You sent a screenshot of your empty balance! He said "Sorry cuz 😂"',
                tone: 'normal',
                stats: { happiness: -2 },
              },
      },
      {
        id: 'blame_debit_orders',
        label: 'Say you’re broke 🙅',
        apply: () => ({
          logText: 'You blamed debit orders and kept your R1,000 safe 😌',
          tone: 'good',
          stats: { smarts: 4, happiness: -2 },
        }),
      },
    ],
  },
  {
    id: 'adult_scam_sms',
    minAge: 18,
    maxAge: 95,
    description: 'SMS: "You won R250,000! Send R300 admin fee to claim!" 📱',
    choices: [
      {
        id: 'pay_fee',
        label: 'Pay R300 fee 😱',
        apply: () => ({
          logText: 'Scammed! The number blocked you right after taking your R300 😢',
          tone: 'bad',
          stats: { happiness: -10, smarts: -4 },
          moneyDelta: -300,
        }),
      },
      {
        id: 'troll_scammer',
        label: 'Reply "Deduct it!" 😂',
        apply: () => ({
          logText: 'The scammer cursed at you and hung up! Top-tier comedy 😂',
          tone: 'good',
          stats: { smarts: 6, happiness: 5 },
        }),
      },
    ],
  },
  {
    id: 'adult_boss_saturday',
    minAge: 18,
    maxAge: 70,
    description: 'Your boss asks you to work Saturday morning for free 💼',
    choices: [
      {
        id: 'work_free',
        label: 'Work Saturday 💼',
        apply: () => ({
          logText: 'You worked all Saturday, though your manager slipped you an R800 bonus! 💰',
          tone: 'normal',
          stats: { smarts: 4, happiness: -6 },
          moneyDelta: 800,
        }),
      },
      {
        id: 'say_wedding',
        label: 'Say you’re busy 🎉',
        apply: () => ({
          logText: 'You protected your weekend and relaxed at home 😌',
          tone: 'good',
          stats: { happiness: 7 },
        }),
      },
    ],
  },
  {
    id: 'adult_fridge_lunch_thief',
    minAge: 18,
    maxAge: 70,
    description: 'Somebody ate your leftover lunch straight out of the work fridge! 😡',
    choices: [
      {
        id: 'spicy_trap',
        label: 'Set a spicy trap 🌶️',
        apply: () => ({
          logText: 'At 1 PM Derek from Accounting ran out sweating! The thief was caught! 😂',
          tone: 'milestone',
          stats: { happiness: 9, smarts: -2 },
        }),
      },
      {
        id: 'report_hr',
        label: 'Email everyone 📧',
        apply: () => ({
          logText: 'Nobody confessed, though nobody touched the fridge for a week 😤',
          tone: 'normal',
          stats: { smarts: 2, happiness: -3 },
        }),
      },
    ],
  },
  {
    id: 'adult_roadblock',
    minAge: 18,
    maxAge: 85,
    description: 'Metro police wave you over at a Saturday morning roadblock 🚓',
    choices: [
      {
        id: 'polite_papers',
        label: 'Be super polite 😊',
        apply: () => ({
          logText: 'All papers were clean! The officer smiled and waved you through 😊',
          tone: 'good',
          stats: { smarts: 4, happiness: 3 },
        }),
      },
      {
        id: 'cheeky_remark',
        label: 'Crack a joke 😬',
        apply: () => ({
          logText: 'Wrong crowd! Officer found a worn wiper and gave you a R500 ticket 😢',
          tone: 'bad',
          stats: { happiness: -6 },
          moneyDelta: -500,
        }),
      },
    ],
  },
  {
    id: 'adult_hadeda_choir',
    minAge: 18,
    maxAge: 95,
    description: 'Hadedas start screaming HAA-HAA-HAA on your roof at 5:00 AM 🐦',
    choices: [
      {
        id: 'morning_run',
        label: 'Go for a jog 🏃',
        apply: () => ({
          logText: 'You turned annoyance into fitness and ran 5km through Pretoria! 💪',
          tone: 'good',
          stats: { health: 7, looks: 3, happiness: 3 },
        }),
      },
      {
        id: 'wave_plakkie',
        label: 'Shout out the window 😡',
        apply: () => ({
          logText: 'The hadeda stared into your soul and screamed even louder 😑',
          tone: 'normal',
          stats: { happiness: -4 },
        }),
      },
    ],
  },
  {
    id: 'adult_springbok_test',
    minAge: 18,
    maxAge: 95,
    description: 'The Springboks are playing! Friends invite you to a big braai 🏉',
    choices: [
      {
        id: 'cheer_bokke',
        label: 'Go cheer & braai 🇿🇦',
        apply: ({ money }) => ({
          logText: 'The Bokke won by 1 point in the last minute! You cheered till hoarse! 🎉',
          tone: 'milestone',
          stats: { happiness: 11, health: -2 },
          moneyDelta: money >= 250 ? -250 : 0,
        }),
      },
      {
        id: 'nap_instead',
        label: 'Take a nap 😴',
        apply: () => ({
          logText: 'You slept peacefully right through the noise and woke up rested 😴',
          tone: 'normal',
          stats: { health: 6 },
        }),
      },
    ],
  },
  {
    id: 'adult_crypto_braai',
    minAge: 19,
    maxAge: 75,
    description: 'A guy at a braai pitches "MzansiCoin — double R2,000 by Friday!" 📈',
    choices: [
      {
        id: 'invest_2k',
        label: 'Invest R2,000 💸',
        apply: ({ money }) => {
          if (money < 2000) {
            return {
              logText: 'Your card declined! Being short on cash saved you from a scam 😅',
              tone: 'good',
              stats: { smarts: 3 },
            };
          }
          return Math.random() > 0.78
            ? {
                logText: 'Miracle! You cashed out R4,500 right before the coin crashed! 🤑',
                tone: 'milestone',
                stats: { happiness: 10 },
                moneyDelta: 2500,
              }
            : {
                logText: 'Rug pull! The website vanished and his phone went to voicemail 😢',
                tone: 'bad',
                stats: { happiness: -10 },
                moneyDelta: -2000,
              };
        },
      },
      {
        id: 'grab_chop',
        label: 'Grab a lamb chop & walk 🍖',
        apply: () => ({
          logText: 'You smiled, grabbed two lamb chops, and kept your R2,000 safe 😎',
          tone: 'good',
          stats: { smarts: 4, happiness: 4 },
        }),
      },
    ],
  },
  {
    id: 'adult_menlyn_blackfriday',
    minAge: 18,
    maxAge: 75,
    description: 'There is a 50% off air-fryer special at Menlyn Mall! 🛍️',
    choices: [
      {
        id: 'sprint_aisle',
        label: 'Sprint for it (-R900) 🏃',
        apply: ({ money }) =>
          money >= 900
            ? {
                logText: 'You dove past two trolleys and scored the last air-fryer! 🎉',
                tone: 'good',
                stats: { happiness: 8, health: -3 },
                moneyDelta: -900,
              }
            : {
                logText: 'You beat the crowd and then saw your bank balance was too low 😢',
                tone: 'bad',
                stats: { happiness: -4 },
              },
      },
      {
        id: 'stay_online',
        label: 'Skip the crowd ☕',
        apply: () => ({
          logText: 'No crowds, no stress — you stayed home sipping rooibos tea 😌',
          tone: 'normal',
          stats: { smarts: 3, happiness: 3 },
        }),
      },
    ],
  },
  {
    id: 'adult_petrol_wednesday',
    minAge: 18,
    maxAge: 85,
    description: 'Petrol jumps tonight! The queue at the garage is huge ⛽',
    choices: [
      {
        id: 'queue_late',
        label: 'Wait in line 🚗',
        apply: () => ({
          logText: 'You filled up at 11:52 PM and saved R85! Felt like a genius 😎',
          tone: 'normal',
          stats: { smarts: 3, happiness: -2 },
          moneyDelta: 85,
        }),
      },
      {
        id: 'skip_queue',
        label: 'Walk more this month 🚶',
        apply: () => ({
          logText: 'You skipped the traffic and walked to nearby shops — great cardio! 💪',
          tone: 'good',
          stats: { health: 6, happiness: 2 },
        }),
      },
    ],
  },
  {
    id: 'adult_powerball_ticket',
    minAge: 18,
    maxAge: 95,
    description: 'The cashier asks if you want a R20 PowerBall ticket 🎟️',
    choices: [
      {
        id: 'buy_ticket',
        label: 'Buy R20 ticket 🎟️',
        apply: () =>
          Math.random() < 0.18
            ? {
                logText: 'YOU MATCHED 4 NUMBERS! Won R12,500 cash!! 🤑🎉',
                tone: 'milestone',
                stats: { happiness: 12 },
                moneyDelta: 12500,
              }
            : {
                logText: 'Zero matching numbers. Another R20 gone 😅',
                tone: 'normal',
                stats: { happiness: -2 },
                moneyDelta: -20,
              },
      },
      {
        id: 'buy_pie',
        label: 'Buy a pie instead (-R30) 🥧',
        apply: ({ money }) => ({
          logText: 'That warm pepper steak pie beat lottery odds any day 😋',
          tone: 'good',
          stats: { happiness: 5, health: -1 },
          moneyDelta: money >= 30 ? -30 : 0,
        }),
      },
    ],
  },
  {
    id: 'adult_gym_salesman',
    minAge: 18,
    maxAge: 75,
    description: 'A gym salesman corners you at Brooklyn Mall! 💪',
    choices: [
      {
        id: 'sign_up',
        label: 'Join & train (-R550) 🏋️',
        apply: ({ money }) =>
          money >= 550
            ? {
                logText: 'You hit the gym hard all month and started turning heads! 💪✨',
                tone: 'good',
                stats: { health: 10, looks: 6 },
                moneyDelta: -550,
              }
            : {
                logText: 'Card declined — you did pushups on your living room rug instead! 💪',
                tone: 'normal',
                stats: { health: 5 },
              },
      },
      {
        id: 'run_past',
        label: 'Fake a phone call 📱',
        apply: () => ({
          logText: 'You tapped your phone pretending it was urgent and escaped cleanly 😅',
          tone: 'normal',
          stats: { happiness: 3, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'adult_sneaker_vendor',
    minAge: 18,
    maxAge: 65,
    description: 'A street seller whispers: "Original Jordans, R400 cash right now!" 👟',
    choices: [
      {
        id: 'buy_kicks',
        label: 'Buy for R400 👟',
        apply: ({ money }) => {
          if (money < 400) {
            return {
              logText: 'Only had R30 on you — walked away in your old takkies 😅',
              tone: 'normal',
              stats: { smarts: 2 },
            };
          }
          return Math.random() > 0.55
            ? {
                logText: 'Looking clean! Everybody complimented your new kicks 😎',
                tone: 'good',
                stats: { looks: 6, happiness: 5 },
                moneyDelta: -400,
              }
            : {
                logText: 'The sole peeled off in the rain and the logo said "Jordun" 😢',
                tone: 'bad',
                stats: { looks: -5, happiness: -6 },
                moneyDelta: -400,
              };
        },
      },
      {
        id: 'pass_bargain',
        label: 'Walk away 🚶',
        apply: () => ({
          logText: 'Smart move — you kept your R400 safely in your wallet 😌',
          tone: 'normal',
          stats: { smarts: 4 },
        }),
      },
    ],
  },
  {
    id: 'adult_landlord_rent',
    minAge: 19,
    maxAge: 80,
    description: 'Your landlord tries to hike your rent by R1,200 mid-year! 🏠',
    choices: [
      {
        id: 'negotiate_lease',
        label: 'Show the signed lease 📄',
        apply: () => ({
          logText: 'You quoted Clause 4 and your landlord backed straight down! 😎',
          tone: 'good',
          stats: { smarts: 6, happiness: 6 },
        }),
      },
      {
        id: 'pay_quietly',
        label: 'Pay R1,200 anyway 😢',
        apply: ({ money }) => ({
          logText: 'You paid the extra R1,200 to avoid drama and felt annoyed 😢',
          tone: 'bad',
          stats: { happiness: -5 },
          moneyDelta: money >= 1200 ? -1200 : 0,
        }),
      },
    ],
  },
  {
    id: 'adult_kota_vs_salad',
    minAge: 18,
    maxAge: 85,
    description: 'Your coworker is ordering loaded kotas for lunch 🍔',
    choices: [
      {
        id: 'order_kota',
        label: 'Order Full House Kota (-R60) 😋',
        apply: ({ money }) => ({
          logText: 'Best lunch ever! Though you wanted a nap right after 😋',
          tone: 'good',
          stats: { happiness: 9, health: -3 },
          moneyDelta: money >= 60 ? -60 : 0,
        }),
      },
      {
        id: 'eat_healthy',
        label: 'Eat healthy salad 🥗',
        apply: () => ({
          logText: 'Clean energy! You felt sharp and healthy all afternoon 💪',
          tone: 'normal',
          stats: { health: 6, looks: 2, happiness: -2 },
        }),
      },
    ],
  },
  {
    id: 'adult_taxi_rank_argument',
    minAge: 18,
    maxAge: 80,
    description: 'Someone tries to cut in front of 15 people at the taxi rank 🚕',
    choices: [
      {
        id: 'stand_ground',
        label: 'Tell the queue marshal 🗣️',
        apply: () => ({
          logText: 'The queue marshal sent them straight to the back! You got the window seat 😎',
          tone: 'good',
          stats: { happiness: 5, smarts: 3 },
        }),
      },
      {
        id: 'wait_next',
        label: 'Wait for next taxi 😌',
        apply: () => ({
          logText: 'Zero stress — you caught the next taxi 4 minutes later 😌',
          tone: 'normal',
          stats: { health: 3, happiness: -2 },
        }),
      },
    ],
  },
  {
    id: 'adult_harties_trip',
    minAge: 19,
    maxAge: 75,
    description: 'Friends invite you for a weekend getaway at Harties Dam! 🚤',
    choices: [
      {
        id: 'join_trip',
        label: 'Go to Harties (-R1,500) 🎉',
        apply: ({ money }) =>
          money >= 1500
            ? {
                logText: 'Unforgettable sunset braai at Harties Dam! You feel amazing 🎉',
                tone: 'milestone',
                stats: { happiness: 14, looks: 3 },
                moneyDelta: -1500,
              }
            : {
                logText: 'Short on cash — you threw a budget balcony braai in Pretoria instead! 😊',
                tone: 'normal',
                stats: { happiness: 5 },
              },
      },
      {
        id: 'skip_save',
        label: 'Stay home & rest 🏠',
        apply: () => ({
          logText: 'You saved R1,500 and caught up on rest 😌',
          tone: 'normal',
          stats: { health: 5, smarts: 2 },
        }),
      },
    ],
  },
  // =========================================================================
  // EXTRA SOUTH AFRICAN SCHOOL SYSTEM EVENTS (GRADE R - MATRIC)
  // =========================================================================
  {
    id: 'sa_grade_r_fingerpaint',
    minAge: 5,
    maxAge: 6,
    description: 'During Grade R ring time, your teacher hands out colourful paint and Oros juice 🎨',
    choices: [
      {
        id: 'paint_flag',
        label: 'Paint the SA flag 🇿🇦',
        apply: () => ({
          logText: 'Your teacher pinned your South African flag painting right on the wall! 😊',
          tone: 'good',
          stats: { smarts: 4, happiness: 6 },
        }),
      },
      {
        id: 'fingerpaint_face',
        label: 'Paint your own face 😂',
        apply: () => ({
          logText: 'You turned yourself into a blue smurf and made the whole Grade R class giggle 😂',
          tone: 'normal',
          stats: { happiness: 8, looks: -2 },
        }),
      },
    ],
  },
  {
    id: 'sa_grade7_prefect',
    minAge: 12,
    maxAge: 12,
    description: 'Teachers are picking Grade 7 Prefects / RCL leaders for Primary School 🏅',
    choices: [
      {
        id: 'give_speech',
        label: 'Apply & give a speech 🎤',
        apply: ({ smarts }) =>
          smarts >= 55 || Math.random() > 0.35
            ? {
                logText: 'You got pinned with the shiny Prefect badge at Monday assembly! 🏅',
                tone: 'milestone',
                stats: { smarts: 5, happiness: 8, looks: 3 },
              }
            : {
                logText: 'You missed out on the badge this time, though your speech sounded confident 👏',
                tone: 'normal',
                stats: { smarts: 3, happiness: -2 },
              },
      },
      {
        id: 'skip_prefect',
        label: 'Stay a regular learner 😎',
        apply: () => ({
          logText: 'No assembly duty for you — more break time for touch rugby and soccer! ⚽',
          tone: 'normal',
          stats: { happiness: 5, health: 3 },
        }),
      },
    ],
  },
  {
    id: 'sa_grade9_subjects',
    minAge: 14,
    maxAge: 15,
    description: 'It is time to pick your Grade 10–12 High School subjects! 📚',
    choices: [
      {
        id: 'maths_science',
        label: 'Pure Maths & Physical Science 🧪',
        apply: () => ({
          logText: 'Tough timetable ahead, though it opens every top university door! 🧠',
          tone: 'good',
          stats: { smarts: 8, happiness: -3 },
        }),
      },
      {
        id: 'commerce_tourism',
        label: 'Accounting & Business Studies 💼',
        apply: () => ({
          logText: 'You balanced your first trial ledger and felt like a future CEO! 💼',
          tone: 'good',
          stats: { smarts: 5, happiness: 3 },
        }),
      },
    ],
  },
  {
    id: 'sa_matric_dance',
    minAge: 17,
    maxAge: 18,
    description: 'The Grade 12 Matric Dance is next weekend! Everyone is renting suits and gowns ✨',
    choices: [
      {
        id: 'arrive_style',
        label: 'Dress up & arrive in style ✨',
        apply: ({ money }) => ({
          logText: 'You walked down the red carpet at the Matric Dance looking like royalty! ✨',
          tone: 'milestone',
          stats: { looks: 8, happiness: 12 },
          moneyDelta: money >= 600 ? -600 : 0,
        }),
      },
      {
        id: 'chill_afterparty',
        label: 'Keep it simple & dance 🕺',
        apply: () => ({
          logText: 'Zero stress on outfits — you owned the Amapiano dance floor all night! 🎶',
          tone: 'good',
          stats: { happiness: 9, health: 2 },
        }),
      },
    ],
  },
  ...SA_LIFESTYLE_EVENTS,
];
