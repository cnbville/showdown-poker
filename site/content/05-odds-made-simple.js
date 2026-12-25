// Course 5: Odds made simple
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "odds-made-simple",
 "title": "Odds made simple",
 "level": "Intermediate",
 "tagline": "Outs, pot odds and expected value",
 "about": "Count the cards that help you, turn them into a chance and compare it with the price of a call. Simple arithmetic is all you need.",
 "lessons": [
  {
   "id": "odds-equity",
   "title": "Which hand is ahead",
   "summary": "How often one hand beats another before the cards are out",
   "minutes": 4,
   "goals": [
    "Say what equity means in one sentence",
    "Estimate the common match-ups before the flop",
    "Know when a hand is a favorite and when it is a coin flip"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Two friends are all-in before the flop. One turns over a pair of queens, the other ace-king of clubs. Learn a handful of these match-ups and you will know at a glance who is ahead, and by how much."
    },
    {
     "t": "quiz",
     "q": "Make a guess first. You hold the queens, your friend holds the ace and king of clubs, and all five shared cards are still to come. Who is ahead?",
     "cards": [
      "Qs",
      "Qh"
     ],
     "options": [
      "The ace-king, by a lot",
      "The queens, by a lot",
      "The queens, by a little"
     ],
     "answer": 2,
     "why": "The queens win about 54% of the time. They already have a pair, while ace-king usually has to improve, but it has many ways to do so."
    },
    {
     "t": "p",
     "text": "That 54% is the **equity** of the queens: how often a hand wins if all the cards come out, with a tie counted as half a win. The ace-king has the rest, about 46%."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "Qs",
      "Qh"
     ],
     "villain": [
      "Ac",
      "Kc"
     ]
    },
    {
     "t": "p",
     "text": "Now change the opponent's cards in the tool. Turn them into two fives and the queens jump to about 80%. Turn them into an ace and a queen of different suits and the queens win about 70%, because your friend's queen is almost no help against two queens."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Equity",
       "def": "How often a hand wins if all the cards come out, with a tie counted as half a win."
      },
      {
       "term": "Favorite",
       "def": "The hand that wins more often. The other hand is the underdog."
      },
      {
       "term": "Coin flip",
       "def": "A match-up where both hands win about half the time, such as a pair against two higher cards."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Match-up",
      "Example",
      "Equity"
     ],
     "rows": [
      [
       "Pair against two higher cards",
       "Eights against ace-king",
       "about 55 to 45"
      ],
      [
       "Higher pair against lower pair",
       "Kings against queens",
       "about 82 to 18"
      ],
      [
       "Same ace, better kicker",
       "Ace-king against ace-queen",
       "about 74 to 26"
      ],
      [
       "Two high cards against two lower suited cards",
       "Ace-king against 9-8 suited",
       "about 60 to 40"
      ],
      [
       "Aces against the worst hand",
       "Aces against 7-2 offsuit",
       "about 88 to 12"
      ]
     ],
     "caption": "Before the flop. Suits and gaps move these numbers by a few points."
    },
    {
     "t": "p",
     "text": "Look for the pattern. A lower pair is in trouble because only 2 cards in the deck make it three of a kind. A shared ace is trouble too, because an ace on the board helps both players. Even so, 7-2 offsuit, often called the worst starting hand, beats aces about 1 time in 8."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "What 54% is worth",
     "text": "You and a friend are both all-in for 100bb, so 200bb is in the middle. Tonight one of you takes all of it. Over many such hands the queens collect about 54% of the money, or 108bb each time on average, and the ace-king about 92bb."
    },
    {
     "t": "quiz",
     "q": "You are all-in before the flop with ace-king. Which hand do you most want to see on the other side?",
     "cards": [
      "As",
      "Kh"
     ],
     "options": [
      "A pair of twos",
      "Ace-queen, different suits",
      "9-8 of diamonds",
      "A pair of queens"
     ],
     "answer": 1,
     "why": "Ace-queen shares your ace and has the worse kicker, so you win about 74%. Against 9-8 of diamonds you win about 60%, against the twos about 47% and against the queens about 43%."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Thinking ace-king beats a small pair",
     "text": "Ace-king looks far stronger than a pair of twos. All-in before the flop, though, the twos are a tiny favorite, about 53 to 47. Ace-king has no pair yet, and all five shared cards bring an ace or a king only about half the time."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Use it without seeing their cards",
     "text": "At the table you do not see the other hand. Name two or three hands this friend would play this way and look up your match-up against each. That gives you a far better guess than looking at your own cards alone."
    }
   ],
   "check": [
    {
     "q": "You are all-in against one opponent and your hand has 40% equity. What does that tell you?",
     "options": [
      "You need a bet of 40% of the pot",
      "You win about 4 times in 10",
      "Your hand is ahead right now",
      "You will lose this hand"
     ],
     "answer": 1,
     "why": "Equity is an average over many hands. You are the underdog, and you still win about 2 times in 5."
    },
    {
     "q": "An opponent with ace-king is all-in before the flop and you call with a pair of sevens. Who is the favorite?",
     "cards": [
      "7c",
      "7d"
     ],
     "options": [
      "You, by a lot",
      "The ace-king, by a lot",
      "The ace-king, by a little",
      "You, by a little"
     ],
     "answer": 3,
     "why": "A pair against two higher cards is close to a coin flip, with the pair slightly ahead at about 55 to 45."
    },
    {
     "q": "You are all-in with kings against jacks and you lose. How unusual is that?",
     "cards": [
      "Ks",
      "Kh"
     ],
     "options": [
      "It happens about 1 time in 5",
      "It happens about 1 time in 100",
      "It happens about half the time"
     ],
     "answer": 0,
     "why": "A higher pair wins about 81% against a lower pair, so it loses about 19%, close to 1 time in 5. Losing does not mean you played it badly."
    },
    {
     "q": "You hold ace-jack and your opponent has ace-king, all-in before the flop. About how often do you win?",
     "cards": [
      "Ad",
      "Jc"
     ],
     "options": [
      "About 45%",
      "About 10%",
      "About 26%",
      "About 35%"
     ],
     "answer": 2,
     "why": "You share the ace and have the worse kicker, so you mostly need a jack. That is the 74 to 26 match-up from the losing side."
    }
   ]
  },
  {
   "id": "odds-outs",
   "title": "Counting your outs",
   "summary": "Count the unseen cards that make your hand",
   "minutes": 5,
   "goals": [
    "Count the outs of the common draws",
    "Avoid counting the same card twice",
    "Spot outs that may also help an opponent"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You have four hearts and need one more. Every decision with a draw starts from the same small number: how many cards in the deck would make your hand."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Out",
       "def": "An unseen card that makes your hand the likely winner."
      }
     ]
    },
    {
     "t": "p",
     "text": "Start with the hand below. There are 13 hearts in the deck and you can see 4 of them, 2 in your hand and 2 on the table. That leaves 13 − 4 = 9 outs for the flush. Find all nine. The tool then shows a percentage as well, which the next lesson explains."
    },
    {
     "t": "widget",
     "id": "outs",
     "hero": [
      "Ah",
      "9h"
     ],
     "board": [
      "Kh",
      "7h",
      "2c"
     ],
     "target": "Flush"
    },
    {
     "t": "table",
     "head": [
      "What you have",
      "What you need",
      "Outs"
     ],
     "rows": [
      [
       "Flush draw",
       "Any of the 13 − 4 cards left in the suit",
       "9"
      ],
      [
       "Open-ended straight draw",
       "Either of 2 ranks, 4 cards each",
       "8"
      ],
      [
       "Two cards higher than the board",
       "A pair with either card, 3 cards each",
       "6, not all safe"
      ],
      [
       "Gutshot",
       "1 exact rank",
       "4"
      ],
      [
       "Pocket pair",
       "One of the 2 cards left for a set",
       "2"
      ]
     ],
     "caption": "Learn 9, 8, 4 and 2 by heart. They cover most of the draws you will see."
    },
    {
     "t": "quiz",
     "q": "How many outs do you have to a straight?",
     "cards": [
      "Qs",
      "Jd"
     ],
     "board": [
      "Kc",
      "9h",
      "4s"
     ],
     "options": [
      "4",
      "8",
      "2",
      "6"
     ],
     "answer": 0,
     "why": "Only a ten fills the gap in king, queen, jack, ten, nine, and there are 4 tens. One missing rank in the middle is a gutshot."
    },
    {
     "t": "widget",
     "id": "outs",
     "hero": [
      "9c",
      "8d"
     ],
     "board": [
      "7h",
      "6s",
      "Kd"
     ],
     "target": "Straight"
    },
    {
     "t": "h",
     "text": "Two draws at once"
    },
    {
     "t": "hand",
     "hero": [
      "Jh",
      "Th"
     ],
     "board": [
      "9h",
      "8h",
      "2c"
     ],
     "caption": "You have a flush draw and an open-ended straight draw. Any heart, any queen or any seven gives you a straight or better."
    },
    {
     "t": "p",
     "text": "Count the 9 hearts first. Then count the straight cards: 4 queens and 4 sevens, so 8. The queen of hearts and the seven of hearts are in both groups. Take those 2 away once and you have 9 + 8 − 2 = 15 outs."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Counting a card twice",
     "text": "Adding 9 and 8 to get 17 is the usual slip when you have two draws. Count the flush cards first, then add only the straight cards of the other three suits."
    },
    {
     "t": "p",
     "text": "Some outs are shaky. Say you hold a black nine-eight and the flop is seven and six of hearts with the king of diamonds. The five of hearts and the ten of hearts complete your straight, but they also put three hearts on the board, so someone may have a flush. To be careful, count your 8 outs as about 6 there. Outs that only make a pair deserve the same care."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Folded cards do not change the count",
     "text": "Some of your hearts may already be folded, or in someone's hand. You cannot know, so count every card you have not seen as if it were still in the deck. That is how all the usual numbers are worked out."
    }
   ],
   "check": [
    {
     "q": "How many cards give you a flush or a straight?",
     "cards": [
      "Ah",
      "Qh"
     ],
     "board": [
      "Kh",
      "Th",
      "4c"
     ],
     "options": [
      "9",
      "13",
      "12",
      "4"
     ],
     "answer": 2,
     "why": "There are 9 hearts, plus the 4 jacks for a straight, minus the jack of hearts that you already counted. That makes 12."
    },
    {
     "q": "How many outs do you have to make three of a kind?",
     "cards": [
      "6c",
      "6d"
     ],
     "board": [
      "Kh",
      "9s",
      "3c"
     ],
     "options": [
      "4",
      "2",
      "3",
      "9"
     ],
     "answer": 1,
     "why": "Four sixes exist and you hold two of them, so 2 are left."
    },
    {
     "q": "A king or an eight completes your straight. Which of these outs is the least safe?",
     "cards": [
      "Js",
      "Tc"
     ],
     "board": [
      "Qd",
      "9d",
      "3h"
     ],
     "options": [
      "The king of diamonds",
      "The eight of spades",
      "The king of clubs",
      "The eight of clubs"
     ],
     "answer": 0,
     "why": "The king of diamonds puts a third diamond on the board, so an opponent with two diamonds makes a flush and beats your straight."
    },
    {
     "q": "You have a flush draw on the flop, and four players folded before the flop. How should you count your outs?",
     "options": [
      "7, because some hearts were folded",
      "8, to be on the safe side",
      "It cannot be counted now",
      "9, as usual"
     ],
     "answer": 3,
     "why": "You did not see the folded cards, so they are unknown like the rest of the deck. You see 4 hearts, and 9 are unseen."
    }
   ]
  },
  {
   "id": "odds-two-and-four",
   "title": "The 2 and 4 rule",
   "summary": "From a number of outs to a percentage in your head",
   "minutes": 4,
   "goals": [
    "Estimate your chance with one or two cards to come",
    "Pick times 2 or times 4 correctly",
    "Correct the estimate for very big draws"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You have a flush draw with 9 outs and somebody bets. You want to know how often you will hit. The exact sum needs a calculator, but multiplying your outs by 2 or by 4 gets you close enough in a second."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The rule of 2 and 4",
     "text": "**Outs times 2** is roughly your percentage for the next card. **Outs times 4** is roughly your percentage for the turn and the river together."
    },
    {
     "t": "p",
     "text": "It works because about 47 cards are unseen after the flop, so each single out is worth a bit more than 2%. With two cards to come you get two tries, which roughly doubles it."
    },
    {
     "t": "table",
     "head": [
      "Outs",
      "One card: rule / exact",
      "Two cards: rule / exact"
     ],
     "rows": [
      [
       "4 (gutshot)",
       "8% / 8.7%",
       "16% / 16.5%"
      ],
      [
       "8 (open-ended draw)",
       "16% / 17.4%",
       "32% / 31.5%"
      ],
      [
       "9 (flush draw)",
       "18% / 19.6%",
       "36% / 35.0%"
      ],
      [
       "12 (flush draw and gutshot)",
       "24% / 26.1%",
       "48% / 45.0%"
      ],
      [
       "15 (flush and open-ended)",
       "30% / 32.6%",
       "60% / 54.1%"
      ]
     ],
     "caption": "One card means the river, seen from the turn. Two cards means turn and river, seen from the flop."
    },
    {
     "t": "widget",
     "id": "rule-24",
     "outs": 9
    },
    {
     "t": "h",
     "text": "One draw, two streets"
    },
    {
     "t": "hand",
     "hero": [
      "9c",
      "8d"
     ],
     "board": [
      "7h",
      "6s",
      "Kd"
     ],
     "caption": "A five or a ten makes your straight, so you have 8 outs. Turn and river together: 8 × 4 = 32%. The exact number is 31.5%."
    },
    {
     "t": "p",
     "text": "Now the turn is the two of clubs and you missed. The 8 outs are the same, but only one card is left, so use 8 × 2 = 16%. The exact number is 17.4%. Your chance has almost halved because a card came that did not help."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Using times 4 for one card",
     "text": "Times 4 counts the turn and the river. It fits on the flop when your only opponent is all-in, because you will see both cards for one price. If more betting can follow, your call buys only the next card and you may have to pay again. Then start with times 2."
    },
    {
     "t": "quiz",
     "q": "The flop is out. Your only opponent is all-in, and you have a flush draw. Which number do you use?",
     "cards": [
      "Qh",
      "Jh"
     ],
     "board": [
      "Ah",
      "8h",
      "3c"
     ],
     "options": [
      "9 × 2 = 18%",
      "9 × 4 = 36%"
     ],
     "answer": 1,
     "why": "After this call there is no more betting, so you are sure to see both the turn and the river. The exact figure is 35.0%."
    },
    {
     "t": "quiz",
     "q": "Same flop and same draw, but now both of you have 90bb left and your opponent bets half the pot. What does this call buy you?",
     "cards": [
      "Qh",
      "Jh"
     ],
     "board": [
      "Ah",
      "8h",
      "3c"
     ],
     "options": [
      "The turn card, so 9 × 2 = 18%",
      "Both cards, so 9 × 4 = 36%"
     ],
     "answer": 0,
     "why": "The call pays for the turn only. On the turn your opponent can bet again and ask a new price for the river. With 90bb left this draw can still be a call, because you can win more chips when you hit. The lesson Implied odds covers that."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A quick fix for big draws",
     "text": "With more than 8 outs, times 4 runs high. Take away 1 point for each out above 8. For 15 outs that is 60 − 7 = 53%, close to the exact 54.1%. For 12 outs it is 48 − 4 = 44%, against 45.0%."
    }
   ],
   "check": [
    {
     "q": "You are on the turn with an open-ended straight draw, 8 outs. About how often do you hit on the river?",
     "options": [
      "About 8%",
      "About 32%",
      "About 24%",
      "About 16%"
     ],
     "answer": 3,
     "why": "One card is left, so 8 × 2 = 16%. The exact number is 17.4%."
    },
    {
     "q": "You have a pocket pair, and on the flop you are all-in against a higher pair. You have 2 outs to a set. About how often will you make it by the river?",
     "options": [
      "About 2%",
      "About 8%",
      "About 20%"
     ],
     "answer": 1,
     "why": "Both cards are still to come and there is no more betting, so 2 × 4 = 8%."
    },
    {
     "q": "A friend on the turn says: \"I have a flush draw, so I get there 36% of the time.\" What went wrong?",
     "options": [
      "A flush draw has only 8 outs",
      "Nothing, 36% is right",
      "Times 4 is for two cards, not one",
      "Times 3 is the rule on the turn"
     ],
     "answer": 2,
     "why": "36% belongs to two cards. On the turn it is 9 × 2 = 18%, and exactly 19.6%."
    },
    {
     "q": "You have 15 outs on the flop and you are all-in. What is the most accurate thing to say about your chance?",
     "cards": [
      "Jh",
      "Th"
     ],
     "board": [
      "9h",
      "8h",
      "2c"
     ],
     "options": [
      "A bit over 50%",
      "Exactly 60%",
      "About 30%",
      "About 75%"
     ],
     "answer": 0,
     "why": "Times 4 says 60%, but it runs high with many outs. The exact figure is 54.1%, so your draw completes a little more than half the time."
    }
   ]
  },
  {
   "id": "odds-pot-odds",
   "title": "Pot odds",
   "summary": "Compare the price of a call with your chance",
   "minutes": 5,
   "goals": [
    "Turn any bet into the percentage you need",
    "Remember the price of four common bet sizes",
    "Decide a call by comparing price and chance"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A raffle ticket costs 4 and the prize is 16. If it wins more than 1 time in 4, it is a good buy. Every call in poker works the same way, and you can work out the price in your head."
    },
    {
     "t": "p",
     "text": "**Pot odds** are the price of a call, written as a share of the whole pot after you have called. The rule is short: call when your chance of winning is higher than the price."
    },
    {
     "t": "formula",
     "name": "Pot odds",
     "expr": "call / (pot after the bet + call)",
     "lines": [
      "The pot is 8bb and your opponent bets 4bb, so 12bb is in the middle.",
      "You must call 4bb, which makes the whole pot 12 + 4 = 16bb.",
      "4 / 16 = 25%. You need to win more than 25% of the time."
     ]
    },
    {
     "t": "widget",
     "id": "pot-odds",
     "pot": 8,
     "bet": 4
    },
    {
     "t": "table",
     "head": [
      "Bet into a 12bb pot",
      "Sum",
      "Price"
     ],
     "rows": [
      [
       "A third of the pot, 4bb",
       "4 / 20",
       "20%"
      ],
      [
       "Half the pot, 6bb",
       "6 / 24",
       "25%"
      ],
      [
       "Three quarters, 9bb",
       "9 / 30",
       "30%"
      ],
      [
       "Full pot, 12bb",
       "12 / 36",
       "33%"
      ]
     ],
     "caption": "The price depends only on the size of the bet compared with the pot, so these four numbers work for every pot."
    },
    {
     "t": "h",
     "text": "The same draw, two answers"
    },
    {
     "t": "hand",
     "hero": [
      "Qh",
      "Jh"
     ],
     "board": [
      "Ah",
      "8h",
      "3c",
      "5s"
     ],
     "caption": "UTG raised to 2.5bb, the CO and you in the BB called, and the flop was checked. The pot is 8bb. On the turn you check, UTG bets 4bb and the CO folds."
    },
    {
     "t": "p",
     "text": "You have 9 outs and one card to come, so you hit 19.6% of the time. The price is 25%. Your chance is lower than the price, so on price alone you fold. This counts every hit as a win and every miss as a loss, a simplification that is close enough here. The plan in After the flop was simpler: a strong draw calls one bet of up to half the pot. Checking the price first on the turn is the next step up."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "All-in on the flop",
     "text": "Go back to the flop, before the five came, with the same 8bb pot. This time UTG has a short stack and goes all-in for the last 4bb, and the CO folds. The price is still 25%, but now it buys you the turn and the river, and your flush comes 35% of the time. 35 is more than 25, so you call."
    },
    {
     "t": "quiz",
     "q": "The pot is 12bb and your opponent bets 9bb. You think you win 40% of the time. What is right?",
     "options": [
      "Fold, because the price is 43%",
      "Fold, because you lose more often than you win",
      "Call, because the price is 30%"
     ],
     "answer": 2,
     "why": "You call 9bb and the whole pot becomes 12 + 9 + 9 = 30bb, so the price is 30%. You do not need to win half the time to make a good call."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Leaving out your own call",
     "text": "The pot is 8bb, the bet is 4bb, and many players say 4 / 12 = 33%. The chips you put in are part of the pot you win, so the sum is 4 / 16 = 25%. Leave them out and you fold hands that should call."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Useful at the table tonight",
     "text": "With a flush draw and only the river to come, the price alone is right when the bet is a little under a third of the pot, or smaller. Bigger bets need another reason to call, such as chips you can still win later."
    }
   ],
   "check": [
    {
     "q": "The pot is 10bb and your opponent bets 5bb. How often must you win for the call to be right?",
     "options": [
      "33%",
      "25%",
      "50%",
      "20%"
     ],
     "answer": 1,
     "why": "You call 5bb for a pot of 10 + 5 + 5 = 20bb, and 5 / 20 = 25%. The 33% answer forgets your own call."
    },
    {
     "q": "The BTN raises to 2.5bb and the SB folds. You are in the BB with 1bb already in, so you add 1.5bb. What price are you getting?",
     "options": [
      "About 60%",
      "About 38%",
      "About 15%",
      "About 27%"
     ],
     "answer": 3,
     "why": "The pot after your call is 2.5 + 2.5 + 0.5 = 5.5bb, and 1.5 / 5.5 is about 27%. You also have to play well after the flop from the first seat, so do not call with everything."
    },
    {
     "q": "On the turn you have an open-ended straight draw and hit about 17% of the time. Your opponent bets the full pot, and nobody has chips left for the river. What do you do?",
     "options": [
      "Fold, because you need 33%",
      "Call, because 8 outs is a lot",
      "Call, because the price is 17%"
     ],
     "answer": 0,
     "why": "A bet the size of the pot costs 33%. With a 17% chance and nothing more to win on the river, the call loses chips on average."
    },
    {
     "q": "It is the turn, the pot is 12bb, and your flush draw hits 19.6% of the time. Which bet can you call on price alone?",
     "options": [
      "6bb",
      "12bb",
      "2bb",
      "9bb"
     ],
     "answer": 2,
     "why": "Calling 2bb costs 2 / 16 = 12.5%, which is below 19.6%. The 6bb bet already costs 25%."
    }
   ]
  },
  {
   "id": "odds-implied",
   "title": "Implied odds",
   "summary": "When chips won later pay for a call now",
   "minutes": 5,
   "goals": [
    "Work out how much more you must win when you hit",
    "Judge whether an opponent will really pay",
    "Know when a small pair may call to hit a set"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A flush draw facing a half-pot bet on the turn is too expensive on price alone, yet strong players sometimes call. They count the chips they expect to win on the river as well."
    },
    {
     "t": "p",
     "text": "Chips you can still win after you hit are your **implied odds**. Take the hand from the pot odds lesson: the pot is 8bb, the bet is 4bb, and your flush draw with queen-jack of hearts has 9 outs. The price is 25% and the chance is 19.6%. This sum shows how much is missing."
    },
    {
     "t": "formula",
     "name": "What you must still win",
     "expr": "call / chance − pot after your call",
     "lines": [
      "4bb / 0.196 = about 20.4bb. To break even you must collect this much each time you hit, your own call included.",
      "The pot after your call is 8 + 4 + 4 = 16bb.",
      "20.4 − 16 = 4.4bb. Round it up: about 4.5bb more from your opponent on the river."
     ]
    },
    {
     "t": "p",
     "text": "The pot on the river is 16bb. Say your flush comes and you bet 6bb. If your opponent calls 3 times out of 4, you win 4.5bb more on average, and the turn call breaks even. If your opponent folds as soon as the third heart lands, the turn call loses chips."
    },
    {
     "t": "list",
     "items": [
      "**Can they pay?** Look at the smaller stack. With only 2bb left, nobody can pay you 4.5bb.",
      "**Will they pay?** A friend who hates folding a pair is worth more than a careful one.",
      "**Is it hidden?** A third heart scares people. A straight made with both of your own cards is much harder to see."
     ]
    },
    {
     "t": "p",
     "text": "The same idea explains why a flush draw can usually call a half-pot bet on the flop when stacks are deep. The next card completes it only about 19% of the time, but a hit can be paid on two streets, and sometimes a check gives you the river for free."
    },
    {
     "t": "quiz",
     "q": "Your hand completes on the river in each case. Which one is likely to win the most extra chips?",
     "options": [
      "A flush, with four hearts on the board",
      "A straight with 9-8 on K-7-6-2-5 in mixed suits",
      "A flush, against a player with 2bb left"
     ],
     "answer": 1,
     "why": "The straight uses both of your cards and the mixed suits allow no flush, so a player with a king will often call. Four hearts on the board stop most calls, and an empty stack cannot pay."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Implied odds",
       "def": "Extra chips you expect to win on later streets when you hit."
      },
      {
       "term": "Set mining",
       "def": "Calling before the flop with a pocket pair mainly to make three of a kind on the flop."
      },
      {
       "term": "Reverse implied odds",
       "def": "Chips you expect to lose on later streets when you hit your hand and it is second best."
      }
     ]
    },
    {
     "t": "h",
     "text": "Small pairs and deep stacks"
    },
    {
     "t": "p",
     "text": "A pocket pair makes a set or better on the flop 11.8% of the time, about 1 time in 8.5. When you miss, you mostly fold to a bet. So the one hit must pay for more than seven misses, and that takes deep stacks. A common rule of thumb: the smaller stack should be at least 15 to 20 times the call."
    },
    {
     "t": "spot",
     "id": "odds-set-mine-deep",
     "title": "Fives against an early raise",
     "format": "cash",
     "difficulty": 1,
     "street": "preflop",
     "pos": "BTN",
     "vs": "UTG",
     "stack": 100,
     "pot": 4,
     "toCall": 2.5,
     "hero": [
      "5s",
      "5h"
     ],
     "board": [],
     "story": "UTG raises to 2.5bb and everyone folds to you on the BTN. All stacks are 100bb, and UTG does not like to fold a big pair.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Folding costs nothing and is fine when the others seldom pay a big bet. With 100bb stacks and the best seat you are giving up a small profit."
      },
      {
       "label": "Call 2.5bb",
       "grade": "best",
       "why": "The stacks are 40 times your call, so a set can win far more than your misses cost. You also act last on every street after the flop."
      },
      {
       "label": "Raise to 7.5bb",
       "grade": "mistake",
       "why": "UTG raises mostly strong hands and will often call or raise again. You make the pot big before you know whether you have a set."
      }
     ],
     "lesson": "odds-implied"
    },
    {
     "t": "hand",
     "hero": [
      "7h",
      "6h"
     ],
     "board": [
      "Kh",
      "Qh",
      "4c"
     ],
     "caption": "Reverse implied odds: another heart gives you a flush, but the best heart in your hand is only a seven. Anyone with two hearts and one of them above your seven beats you, and you may pay several bets to find out."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Expecting full payment every time",
     "text": "It is easy to say \"they have 90bb, so I can win 90bb\". When a flush is obvious, most players check or call one small bet. Count what this opponent usually pays, and when you are unsure, count less."
    }
   ],
   "check": [
    {
     "q": "Your opponent is all-in on the turn and you are the only other player in the hand. How big are your implied odds?",
     "options": [
      "There are none",
      "As big as your own stack",
      "As big as the pot"
     ],
     "answer": 0,
     "why": "Your opponent has no chips left to put in, so nothing more can be won. Only the plain pot odds count."
    },
    {
     "q": "Your turn call needs about 6bb more on the river when you hit. Your opponent has 3bb left. What does that say about your call?",
     "options": [
      "It is fine, because the last 3bb will go in anyway",
      "It is fine, because your own stack is deep",
      "It loses chips on average"
     ],
     "answer": 2,
     "why": "The most you can still win is 3bb, and you need 6bb. Implied odds are limited by the smaller stack."
    },
    {
     "q": "You hold a pair of threes and face a raise. Which change is the best reason to fold them?",
     "cards": [
      "3s",
      "3h"
     ],
     "options": [
      "The raiser has 200bb",
      "The raiser has 20bb",
      "You are on the BTN"
     ],
     "answer": 1,
     "why": "You flop a set about 1 time in 8.5. Against 20bb there is too little to win on that one hit. Deep stacks and a late seat both help you."
    },
    {
     "q": "Which draw has the biggest problem with reverse implied odds?",
     "options": [
      "9-8 on a 7-6-2 board with three suits",
      "A flush draw with ace-five in your hand",
      "A pair of eights hoping for a set",
      "A flush draw with six-five in your hand"
     ],
     "answer": 3,
     "why": "A low flush can complete and still lose to a bigger one, and then the bets on later streets cost you. The other three usually win when they hit."
    }
   ]
  },
  {
   "id": "odds-expected-value",
   "title": "Expected value",
   "summary": "Compare choices by their average result",
   "minutes": 5,
   "goals": [
    "Work out the average result of a call",
    "Compare two choices and pick the higher average",
    "Judge a decision without looking at the result"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You make a call and lose 4bb. One hand cannot tell you whether the call was right. The average of every hand like it can, and you can work that out in two short sums."
    },
    {
     "t": "formula",
     "name": "Expected value",
     "expr": "chance to win × what you win − chance to lose × what you lose",
     "lines": [
      "Your flush draw faces an all-in on the flop. You win the 12bb in the middle 35% of the time: 0.35 × 12 = 4.2bb",
      "You lose your 4bb call 65% of the time: 0.65 × 4 = 2.6bb",
      "4.2 − 2.6 = +1.6bb on average"
     ]
    },
    {
     "t": "p",
     "text": "The call earns 1.6bb on average, even though you lose it about 2 times in 3. Nobody ever wins exactly 1.6bb in one hand. It is what the choice is worth if you could play it again and again."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Expected value (EV)",
       "def": "The average result of a choice if you could make it many times."
      },
      {
       "term": "Break-even",
       "def": "A choice with an average result of zero: it neither wins nor loses chips over time."
      }
     ]
    },
    {
     "t": "widget",
     "id": "ev",
     "win": 35,
     "pot": 12,
     "cost": 4
    },
    {
     "t": "table",
     "head": [
      "You win",
      "Sum",
      "Average"
     ],
     "rows": [
      [
       "20%",
       "2.4 − 3.2",
       "−0.8bb"
      ],
      [
       "25%",
       "3 − 3",
       "0"
      ],
      [
       "35%",
       "4.2 − 2.6",
       "+1.6bb"
      ],
      [
       "50%",
       "6 − 2",
       "+4bb"
      ]
     ],
     "caption": "The same call each time: 4bb to win 12bb."
    },
    {
     "t": "p",
     "text": "Look at the 25% row. The average is zero there, and 25% is exactly the pot odds of this call. Pot odds tell you where **break-even** is. Expected value tells you how much you gain or lose on either side of it."
    },
    {
     "t": "h",
     "text": "Folding is zero"
    },
    {
     "t": "p",
     "text": "Count from this moment on. Chips you put in earlier belong to the pot now, so folding neither wins nor loses anything more: its average is 0. A call with a positive average beats folding. A call with a negative average is worse than folding, however much you have already put in."
    },
    {
     "t": "quiz",
     "q": "The pot after a bet is 12bb and you must call 4bb. It is the turn, you win 20% of the time, and there is no more betting. Which choice has the better average?",
     "options": [
      "Call, at +0.8bb",
      "Fold, at 0",
      "They are equal"
     ],
     "answer": 1,
     "why": "The call is 0.20 × 12 − 0.80 × 4 = 2.4 − 3.2 = −0.8bb. Folding at 0 is better."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Choosing between two good bets",
     "text": "It is the river, the pot is 10bb and you are sure you have the best hand. You think a 4bb bet gets called 60% of the time: 0.60 × 4 = 2.4bb extra. You think an 8bb bet gets called 40% of the time: 0.40 × 8 = 3.2bb extra. The bigger bet is called less often and still earns more."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Judging a choice by one result",
     "text": "\"I lost, so the call was bad\" is how players unlearn good habits. With a 35% chance at a price of 25% you lose 65 times in 100, and the call is right every time. After a hand, ask what your chance was and what the price was."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Rough numbers are enough",
     "text": "You will not know your exact chance at the table. Try the sum with a low guess and a high guess. If both averages are positive, call. If both are negative, fold. If one is above zero and one below, it is usually a close decision and you lose little either way."
    }
   ],
   "check": [
    {
     "q": "You win 10bb 40% of the time and lose 5bb 60% of the time. What is the average?",
     "options": [
      "−1bb",
      "+4bb",
      "+1bb",
      "+7bb"
     ],
     "answer": 2,
     "why": "0.40 × 10 = 4bb and 0.60 × 5 = 3bb. The difference is +1bb each time."
    },
    {
     "q": "You have already put 20bb into the pot. A call now has an average result of −2bb. What should you do?",
     "options": [
      "Fold, because 0 is better than −2bb",
      "Call, to protect your 20bb",
      "Call, because −2bb is small next to 20bb"
     ],
     "answer": 0,
     "why": "The 20bb is part of the pot whatever you do. From here on folding costs 0 and calling costs 2bb on average."
    },
    {
     "q": "You call an all-in with a 35% chance at a price of 25%, and you lose. What is true?",
     "options": [
      "The call was wrong, because you lost",
      "It was wrong, because 35% is under half",
      "You cannot know without seeing the next hand",
      "The call was right"
     ],
     "answer": 3,
     "why": "Your chance was higher than the price, so the average was positive. Losing is the more common result with 35%, and it does not change that."
    },
    {
     "q": "On the river you surely have the best hand. A 5bb bet gets called 80% of the time, a 10bb bet 30% of the time. Which earns more on average?",
     "options": [
      "The 10bb bet, because it wins more when called",
      "The 5bb bet",
      "Both earn the same"
     ],
     "answer": 1,
     "why": "0.80 × 5 = 4bb beats 0.30 × 10 = 3bb. Sometimes the bigger bet earns more and sometimes the smaller one, so do the sum."
    }
   ]
  },
  {
   "id": "odds-bluffs",
   "title": "The price of a bluff",
   "summary": "How many folds a bluff needs to break even",
   "minutes": 5,
   "goals": [
    "Find the break-even folds for any bluff size",
    "Compare that number with how often they really fold",
    "See why outs make a bluff cheaper"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A bluff is a purchase. You pay with your bet and hope to take the pot without a fight. As with any purchase, look at the price first: it tells you how often your friends must fold."
    },
    {
     "t": "formula",
     "name": "Folds a bluff needs",
     "expr": "bet / (pot + bet)",
     "lines": [
      "The pot is 10bb and you bet 5bb with nothing.",
      "When they fold you win 10bb. When they call you lose 5bb.",
      "5 / (10 + 5) = 33.3%. At that share of folds you break even."
     ]
    },
    {
     "t": "p",
     "text": "Check it with averages. Out of 3 bluffs, one works and wins 10bb, and two fail and lose 5bb each. That adds up to zero. If they fold more often than 1 time in 3, a half-pot bluff earns chips even when you can never win after a call."
    },
    {
     "t": "widget",
     "id": "bluff-math",
     "bet": 50
    },
    {
     "t": "p",
     "text": "Read the first number in the tool: the folds a pure bluff needs. The other two come up in a later course. Slide the size and watch the first number climb. A small bluff needs few folds, a big one needs many."
    },
    {
     "t": "table",
     "head": [
      "Bet size",
      "Folds the bluffer needs",
      "Price the caller gets"
     ],
     "rows": [
      [
       "Half pot",
       "33.3%",
       "25%"
      ],
      [
       "2/3 pot",
       "40%",
       "28.6%"
      ],
      [
       "Full pot",
       "50%",
       "33.3%"
      ],
      [
       "Double pot",
       "66.7%",
       "40%"
      ]
     ],
     "caption": "Two different questions about the same bet."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Mixing up the two sums",
     "text": "The caller divides by pot + bet + call. The bluffer divides by pot + bet, because when the bluff works nobody calls. Half pot is 25% for the caller and 33.3% for the bluffer."
    },
    {
     "t": "quiz",
     "q": "The pot is 9bb and you bluff with 3bb. How often must your opponent fold for you to break even?",
     "options": [
      "33%",
      "20%",
      "50%",
      "25%"
     ],
     "answer": 3,
     "why": "3 / (9 + 3) = 25%. You risk 3bb to win 9bb."
    },
    {
     "t": "h",
     "text": "Will they really fold"
    },
    {
     "t": "p",
     "text": "Now compare the number with the person. Someone who calls to \"keep you honest\" may fold 1 river in 5. Then a half-pot bluff loses chips, so check. Two opponents make it harder still: if each folds 60% of the time, both fold only 0.6 × 0.6 = 36% of the time."
    },
    {
     "t": "hand",
     "hero": [
      "Qh",
      "Jh"
     ],
     "board": [
      "Ah",
      "8h",
      "3c",
      "5s"
     ],
     "caption": "A bluff with outs. The pot is 10bb on the turn and you bet 6bb. You have 9 outs to a flush if someone calls."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "What the outs are worth",
     "text": "With no outs you need 6 / 16 = 37.5% folds. With 9 outs you can still win after a call: 16bb in 19.6% of cases, against 6bb lost in the other 80.4%. So a call costs you only about 1.7bb on average. Put that smaller cost into the bluff formula: 1.7 / (10 + 1.7) = 14.5% folds. This assumes no more betting on the river and that your flush wins."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Break-even is the minimum",
     "text": "Passing 14.5% only means the bet does not lose chips. Checking has value too, because you may see the river for free. Bet the draw when you expect clearly more folds than the minimum."
    }
   ],
   "check": [
    {
     "q": "The pot is 9bb and you bluff with 6bb. How often must they fold for you to break even?",
     "options": [
      "67%",
      "40%",
      "29%",
      "60%"
     ],
     "answer": 1,
     "why": "6 / (9 + 6) = 40%. The 29% answer is the caller's price, 6 / 21."
    },
    {
     "q": "It is the river, you have nothing, and one opponent folds about 1 time in 5. What about a half-pot bluff?",
     "options": [
      "Skip it, it needs 33% folds",
      "Make it, half pot is cheap",
      "Make it a full-pot bluff instead"
     ],
     "answer": 0,
     "why": "That is 20% folds, and you need 33.3%. A bigger bluff needs even more folds, so check and give up."
    },
    {
     "q": "Two opponents each fold half the time. How often do both fold?",
     "options": [
      "50%",
      "100%",
      "25%",
      "75%"
     ],
     "answer": 2,
     "why": "0.5 × 0.5 = 25%. That is below the 33.3% a half-pot bluff needs, so a pure bluff at that size loses chips."
    },
    {
     "q": "Why does a bet with a flush draw on the turn need fewer folds than a bet with nothing?",
     "options": [
      "Opponents fold more often when you have a draw",
      "The bet costs you fewer chips",
      "A draw always gets a free river card",
      "You still win some of the time when called"
     ],
     "answer": 3,
     "why": "Your outs give you a second way to win. Nobody can see that you have a draw, so the number of folds itself does not change."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "odds-spot-ak-short-all-in",
   "title": "Ace-king against a short all-in",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 12,
   "pot": 13.5,
   "toCall": 11,
   "hero": [
    "As",
    "Kd"
   ],
   "board": [],
   "story": "The BTN is down to 12bb and goes all-in. The SB folds. You expect any pair, most aces and good high cards from this player.",
   "options": [
    {
     "label": "Call 11bb",
     "grade": "best",
     "why": "You need 11 / 24.5 = 45%. You have about 43% to 47% against pairs from twos to queens and about 74% against a hand like ace-queen. Across a wide list like this one you win about 60%, well above the price."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "Being a small underdog to a pair is no reason to fold here. The price is only 45%, and many of the BTN's hands are aces you are far ahead of."
    }
   ],
   "lesson": "odds-equity"
  },
  {
   "id": "odds-spot-gutshot-flop",
   "title": "One card fills the gap",
   "format": "cash",
   "difficulty": 1,
   "street": "flop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 11,
   "toCall": 5.5,
   "hero": [
    "9h",
    "8h"
   ],
   "board": [
    "Kd",
    "6c",
    "5s"
   ],
   "story": "The BTN raised to 2.5bb and you called in the BB. The pot was 5.5bb. You check, and the BTN bets the full pot, 5.5bb.",
   "options": [
    {
     "label": "Call 5.5bb",
     "grade": "mistake",
     "why": "Only the 4 sevens make your straight. That is about 8% for the turn and 16% for both cards, and you must act first on every street that follows."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "You need 5.5 / 16.5 = 33%. Even times 4 gives you only 16%, and with plenty of chips left you may have to pay again on the turn."
    }
   ],
   "lesson": "odds-two-and-four"
  },
  {
   "id": "odds-spot-big-draw-all-in",
   "title": "Fifteen outs on the flop",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "SB",
   "vs": "BB",
   "stack": 15,
   "pot": 20,
   "toCall": 10,
   "hero": [
    "Jh",
    "Th"
   ],
   "board": [
    "9h",
    "8h",
    "2c"
   ],
   "story": "You raise to 2.5bb from the SB and the BB, who started with 15bb, calls. The pot is 5bb. You bet 2.5bb and the BB goes all-in for 12.5bb.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You have no pair yet, but you do have 9 hearts plus 6 more straight cards. Folding a hand that makes a straight or a flush more than half the time gives up a lot."
    },
    {
     "label": "Call 10bb",
     "grade": "best",
     "why": "The price is 10 / 30 = 33%. With 15 outs and two cards to come you make a straight or a flush 54% of the time, and even against a set of twos you win about 42%."
    }
   ],
   "lesson": "odds-outs"
  },
  {
   "id": "odds-spot-small-turn-bet",
   "title": "A small bet on the turn",
   "format": "cash",
   "difficulty": 1,
   "street": "turn",
   "pos": "HJ",
   "vs": "BTN",
   "stack": 100,
   "pot": 13,
   "toCall": 2.5,
   "hero": [
    "Qd",
    "Td"
   ],
   "board": [
    "Ad",
    "7d",
    "2c",
    "5s"
   ],
   "story": "You raised to 2.5bb and the BTN called. You bet 2bb on the flop and got called, so the pot was 10.5bb. On the turn you check and the BTN bets 2.5bb.",
   "options": [
    {
     "label": "Raise to 10bb",
     "grade": "ok",
     "why": "This can win at once and you still have 9 outs when called. It costs much more, though, and a player who holds an ace often calls."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "The bet is under a quarter of the pot. Folding a flush draw at this price gives away a call that earns chips on average."
    },
    {
     "label": "Call 2.5bb",
     "grade": "best",
     "why": "You need 2.5 / 15.5 = 16%, and 9 outs hit 19.6% of the time on the river. The price alone is right, and any bet you win on the river is extra."
    }
   ],
   "lesson": "odds-pot-odds"
  },
  {
   "id": "odds-spot-set-mine-short",
   "title": "Threes against a short stack",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BTN",
   "vs": "UTG",
   "stack": 20,
   "pot": 4,
   "toCall": 2.5,
   "hero": [
    "3s",
    "3h"
   ],
   "board": [],
   "story": "UTG, who plays few hands, raises to 2.5bb from a stack of only 20bb. Everyone folds to you on the BTN, and you have 100bb.",
   "options": [
    {
     "label": "Fold",
     "grade": "best",
     "why": "You flop a set about 1 time in 8.5. To pay for the misses you need to win about 15bb more on each hit, and UTG has only 17.5bb left. You would have to win nearly all of it on every hit."
    },
    {
     "label": "Call 2.5bb",
     "grade": "mistake",
     "why": "UTG's whole stack is only 8 times your call, well below the 15 to 20 times a small pair wants. Your own 100bb does not help, because you can only win what UTG has."
    },
    {
     "label": "Raise to 7.5bb",
     "grade": "mistake",
     "why": "A tight player who raised from UTG and has 20bb will often go all-in. Then you must fold, or call when you are usually up against a higher pair or two higher cards."
    }
   ],
   "lesson": "odds-implied"
  },
  {
   "id": "odds-spot-hidden-straight",
   "title": "A straight nobody will see",
   "format": "cash",
   "difficulty": 3,
   "street": "turn",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 8.5,
   "toCall": 3,
   "hero": [
    "9c",
    "8d"
   ],
   "board": [
    "7h",
    "6s",
    "Kd",
    "2c"
   ],
   "story": "You raised to 2.5bb and the BB called. You both checked the flop. On the turn the BB bets 3bb into 5.5bb. You both had 97.5bb left before this bet, and this friend almost never folds a pair.",
   "options": [
    {
     "label": "Fold",
     "grade": "ok",
     "why": "On price alone this is right: you need 3 / 11.5 = 26% and hit 17%. It gives up the chips this opponent would pay you on the river."
    },
    {
     "label": "Raise to 10bb",
     "grade": "mistake",
     "why": "A raise with a draw needs folds, and this player almost never folds a pair. You would pay more for the same 8 outs."
    },
    {
     "label": "Call 3bb",
     "grade": "best",
     "why": "You need about 6bb more on average when you hit, and the river pot will be 11.5bb. A five or a ten gives you the best possible hand, it is hard to see, and the BB likes to call."
    }
   ],
   "lesson": "odds-implied"
  },
  {
   "id": "odds-spot-river-average",
   "title": "Tens and a small river bet",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "UTG",
   "vs": "BB",
   "stack": 100,
   "pot": 12,
   "toCall": 2.5,
   "hero": [
    "Th",
    "Td"
   ],
   "board": [
    "Qs",
    "8s",
    "5h",
    "3d",
    "2c"
   ],
   "story": "You raised to 2.5bb and the BB called, then called 2bb on the flop. The turn was checked. The pot was 9.5bb and the BB now bets 2.5bb. From past hands you think your tens are best about 1 time in 4.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You need only 2.5 / 14.5 = 17%, and you expect to win 25%. You will lose this call most of the time, and folding is still worse on average."
    },
    {
     "label": "Call 2.5bb",
     "grade": "best",
     "why": "Winning 12bb 25% of the time is 3bb, and losing 2.5bb 75% of the time is about 1.9bb. The call earns about 1.1bb on average."
    },
    {
     "label": "Raise to 9bb",
     "grade": "mistake",
     "why": "Missed draws fold and a queen calls, so you put in more chips mainly when you are behind. Calling already wins against everything you beat."
    }
   ],
   "lesson": "odds-expected-value"
  },
  {
   "id": "odds-spot-bluff-two-players",
   "title": "Missed draw, two opponents",
   "format": "cash",
   "difficulty": 3,
   "street": "river",
   "pos": "CO",
   "vs": "BTN",
   "stack": 100,
   "pot": 20,
   "toCall": 0,
   "hero": [
    "Ks",
    "Qs"
   ],
   "board": [
    "Js",
    "7s",
    "2d",
    "4c",
    "3h"
   ],
   "story": "The BTN and the BB called your 2.5bb raise and your 4bb flop bet. The turn was checked. Now the BB checks and the BTN acts after you. You think each of them folds about half the time to any bet.",
   "options": [
    {
     "label": "Bet 10bb",
     "grade": "mistake",
     "why": "Half pot needs 33.3% folds. Both fold only 0.5 × 0.5 = 25% of the time, so this loses about 2.5bb on average."
    },
    {
     "label": "Bet 20bb",
     "grade": "mistake",
     "why": "A full-pot bluff needs both to fold 50% of the time. At 25% you lose 10bb on average. You risk twice as much for the same few folds."
    },
    {
     "label": "Check",
     "grade": "best",
     "why": "You need both players to fold, and that happens only 25% of the time. Neither size earns enough folds here, so checking keeps your chips."
    }
   ],
   "lesson": "odds-bluffs"
  }
 ]
});
