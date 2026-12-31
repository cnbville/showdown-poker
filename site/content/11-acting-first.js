// Course 11: Acting first
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "acting-first",
 "title": "Acting first",
 "level": "Expert",
 "tagline": "Win from the harder seat",
 "about": "After this course you know what the seat costs, how to answer the first bet, when to check a strong hand, how to raise on the turn, and what to do when nobody wants the pot.",
 "lessons": [
  {
   "id": "af-price",
   "title": "What it costs to act first",
   "summary": "The seat takes chips, even with the same cards",
   "minutes": 7,
   "goals": [
    "Name what the last player can do and you cannot",
    "Know why the small blind plays so few hands",
    "Choose hands that can live with acting first"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "When you act first, you decide before you know anything. The other player always decides with one more piece of news than you. That costs chips, even with the same cards."
    },
    {
     "t": "p",
     "text": "In this course the other player works out what you can hold, unless the story says otherwise. The counts come from the school's own players: the engine goes through every hand they can have after the moves you see. Real people differ, so take the numbers as a guide and keep watching your table."
    },
    {
     "t": "table",
     "head": [
      "With the same hand",
      "You act last",
      "You act first"
     ],
     "rows": [
      [
       "A draw",
       "After their check you can take a free card",
       "They decide whether it is free"
      ],
      [
       "A good pair",
       "You see their check and then bet",
       "You bet into the unknown, or check and wait"
      ],
      [
       "A pair in the middle",
       "A check ends the round",
       "After your check they can still bet"
      ],
      [
       "On the last card",
       "You choose the last bet",
       "They do"
      ]
     ]
    },
    {
     "t": "p",
     "text": "How much is that worth? We let 2 equal players who think play the same pot many thousand times, with any 2 cards and 3bb each already in the middle. Whoever acted last won about half a big blind more than an even share, in a pot of 6bb. Nobody played badly. The seat did it."
    },
    {
     "t": "h",
     "text": "So you start with better hands"
    },
    {
     "t": "p",
     "text": "This is why the small blind is the hardest seat. It pays half a blind, acts first in every round after the flop, and the big blind can still come in behind. The big blind also acts first, but it has already paid 1bb, gets a better price, and nobody can raise after its call."
    },
    {
     "t": "widget",
     "id": "answers",
     "way": "one",
     "seat": "SB",
     "from": "BTN",
     "who": "mind",
     "stack": 100,
     "hand": "KTo",
     "free": [
      "seat",
      "from"
     ]
    },
    {
     "t": "p",
     "text": "Change your seat from SB to BB and watch the chart fill up. Against the same raise the big blind plays about 4 in 10 hands. The small blind needs a hand that is good enough for the seat too."
    },
    {
     "t": "spot",
     "id": "af-spot-kto",
     "title": "A king and a ten in the small blind",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "SB",
     "vs": "CO",
     "stack": 100,
     "pot": 4,
     "toCall": 2,
     "hero": [
      "Kd",
      "Tc"
     ],
     "board": [],
     "story": "The CO raises to 2.5bb and the BTN folds. You are in the small blind with king-ten offsuit, and the BB is still behind you.",
     "options": [
      {
       "label": "Call 2bb",
       "grade": "mistake",
       "why": "You would act first in every round, and the big blind can still join in. Against a better king you lose a lot and win little."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "You paid 0.5bb, and that is all it costs. This hand needs a better seat."
      },
      {
       "label": "Raise to 10bb",
       "grade": "mistake",
       "why": "They fold too rarely, and when somebody stays you play a big pot first to act with a weak king."
      }
     ],
     "lesson": "af-price"
    },
    {
     "t": "spot",
     "id": "af-spot-t8",
     "title": "Ten-eight in the big blind",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "SB",
     "stack": 100,
     "pot": 3.5,
     "toCall": 1.5,
     "hero": [
      "Th",
      "8c"
     ],
     "board": [],
     "story": "Everybody folds to the small blind, who raises to 2.5bb. You are in the big blind with ten-eight offsuit.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "It is close, and a fold loses only the blind. But here you have the better seat."
      },
      {
       "label": "Call 1.5bb",
       "grade": "best",
       "why": "You pay 1.5bb for a pot of 5bb, and this time you act last after the flop. That makes many hands playable."
      },
      {
       "label": "Raise to 7.5bb",
       "grade": "ok",
       "why": "A re-raise as a bluff works now and then. With the last word, a call is calmer."
      }
     ],
     "lesson": "af-price"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Three ways to make up for it",
     "text": "Play fewer and better hands first. Check a lot, good hands too. And raise when they bet with everything. The next lessons take one at a time."
    }
   ],
   "check": [
    {
     "q": "You have a flush draw and act first. What can the other player do that hurts you most?",
     "options": [
      "See your cards",
      "Decide whether your next card is free",
      "Fold before you bet"
     ],
     "answer": 1,
     "why": "After your check they can bet and make the draw expensive. If you acted last, you could simply check behind."
    },
    {
     "q": "Why can the big blind play more hands than the small blind against the same raise?",
     "options": [
      "It acts last after the flop",
      "It is allowed to raise more",
      "It has already paid 1bb, and nobody can raise after its call"
     ],
     "answer": 2,
     "why": "Both act early after the flop. But the price is better, and the big blind closes the round before the flop."
    },
    {
     "q": "2 equal players, the same cards. Who wins more over the years?",
     "options": [
      "The one who acts last",
      "The one who acts first",
      "Nobody, it evens out"
     ],
     "answer": 0,
     "why": "The last player always knows one thing more. In our count that was worth about half a big blind in a pot of 6bb."
    },
    {
     "q": "Everybody folds to the small blind, who raises. You are in the big blind. Who acts first after the flop?",
     "options": [
      "You",
      "The small blind",
      "The one who raised"
     ],
     "answer": 1,
     "why": "The small blind sits first to the left of the button. So for once the big blind has the better seat."
    }
   ]
  },
  {
   "id": "af-first-bet",
   "title": "Answer the first bet",
   "summary": "They bet the flop, and you folded too often",
   "minutes": 8,
   "goals": [
    "Keep enough hands against a small bet",
    "Call with a pair and with high cards",
    "Pick the hands that raise"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You called in the big blind, you act first, and they bet the flop. No situation comes up more often after the flop. Most people fold here far too much."
    },
    {
     "t": "formula",
     "name": "The price of a small bet",
     "expr": "call / (pot + call)",
     "lines": [
      "The pot was 5.5bb and they bet 2bb, so 7.5bb are in the middle",
      "2 / (7.5 + 2) = 21%",
      "You need to win about 1 time in 5"
     ]
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "5h",
      "5d"
     ],
     "seat": "BB",
     "board": [
      "Kd",
      "8s",
      "3c"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2",
     "notes": [
      "The BTN raises about half of all hands. Look how many squares are filled.",
      "And they bet nearly all of those on the flop. More than half are still nothing."
     ]
    },
    {
     "t": "p",
     "text": "Nearly 6 in 10 of these bets have nothing yet. A bet of a third of the pot does not promise a king. It only asks whether you have anything. And very often you have enough."
    },
    {
     "t": "table",
     "head": [
      "Your hand on Kd 8s 3c",
      "You win",
      "Against 2bb"
     ],
     "rows": [
      [
       "8h 7h, a pair of eights",
       "60%",
       "Call"
      ],
      [
       "5h 5d, a small pair",
       "47%",
       "Call"
      ],
      [
       "Ac 5c, ace high",
       "45%",
       "Call"
      ],
      [
       "Qc Jc, 2 high cards",
       "About 40%",
       "Call, or raise as a bluff"
      ],
      [
       "Th 9h, 2 middle cards",
       "About 26%",
       "Close"
      ],
      [
       "6h 4h, nothing",
       "About 14%",
       "Fold, or raise as a bluff"
      ]
     ],
     "caption": "You need 21%. The rest of the hand still costs something, so leave yourself a little room."
    },
    {
     "t": "spot",
     "id": "af-spot-a5",
     "title": "Ace high against a small bet",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 7.5,
     "toCall": 2,
     "hero": [
      "Ac",
      "5c"
     ],
     "board": [
      "Kd",
      "8s",
      "3c"
     ],
     "story": "The BTN raised to 2.5bb and you called in the big blind. You check, and they bet 2bb into 5.5bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "Ace high beats more than half of what they bet here. You fold about 3bb away."
      },
      {
       "label": "Call 2bb",
       "grade": "best",
       "why": "You need 21% and win about 45%. Three aces and a few straights and flushes may still help you."
      },
      {
       "label": "Raise to 7bb",
       "grade": "ok",
       "why": "It wins the pot about half the time. But ace high already does well with a call."
      }
     ],
     "lesson": "af-first-bet"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Three hands in four",
     "text": "Against a bet of a third of the pot, keep about 3 of 4 hands. If you fold more, they can bet any 2 cards and earn on it."
    },
    {
     "t": "h",
     "text": "When the bet is bigger"
    },
    {
     "t": "p",
     "text": "Against 5.5bb into 5.5bb you need 33%. The pair of eights still calls with ease. The small pair and the 2 high cards are close now. A big bet is also made with better hands, so start folding from the bottom."
    },
    {
     "t": "spot",
     "id": "af-spot-qj-pot",
     "title": "High cards, a bet of the pot",
     "format": "cash",
     "difficulty": 3,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 11,
     "toCall": 5.5,
     "hero": [
      "Qc",
      "Jc"
     ],
     "board": [
      "Kd",
      "8s",
      "3c"
     ],
     "story": "The BTN raised to 2.5bb and you called. You check, and they bet the whole pot, 5.5bb.",
     "options": [
      {
       "label": "Call 5.5bb",
       "grade": "best",
       "why": "You need 33% and win about 40%. A queen, a jack or a ten can still turn this into a good hand."
      },
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Close. You save yourself a hard turn, and it costs you less than 1bb."
      },
      {
       "label": "All-in for 97.5bb",
       "grade": "mistake",
       "why": "You risk 97.5bb for 11bb. The few hands that call beat you nearly always."
      }
     ],
     "lesson": "af-first-bet"
    },
    {
     "t": "spot",
     "id": "af-spot-set",
     "title": "Three of a kind on the flop",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 7.5,
     "toCall": 2,
     "hero": [
      "3h",
      "3d"
     ],
     "board": [
      "Kd",
      "8s",
      "3c"
     ],
     "story": "The BTN raised to 2.5bb and you called with 2 threes. The flop gives you 3 of a kind. You check, and they bet 2bb.",
     "options": [
      {
       "label": "Raise to 9bb",
       "grade": "best",
       "why": "Kings and eights call, and the pot grows for the bets that follow. You also raise some bluffs, so nobody can be sure."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You have nearly the best hand there is."
      },
      {
       "label": "Call 2bb",
       "grade": "ok",
       "why": "A quiet call is nearly as good. They will often bet again with nothing."
      }
     ],
     "lesson": "af-first-bet"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "I will wait for a better hand",
     "text": "You get a pair or better on the flop only about 1 time in 3. If you wait for that, they win the other 2 pots for free."
    }
   ],
   "check": [
    {
     "q": "They bet 2bb into 5.5bb. How often does your call have to win?",
     "options": [
      "36%",
      "21%",
      "27%"
     ],
     "answer": 1,
     "why": "2 / (7.5 + 2) = 21%. They made it cheap for themselves and for you."
    },
    {
     "q": "Which of these is worth a call against a small bet on Kd 8s 3c?",
     "options": [
      "Ace high",
      "Six high",
      "Only a king or better"
     ],
     "answer": 0,
     "why": "More than half of the hands that bet are nothing, and ace high beats those."
    },
    {
     "q": "You fold every hand without a pair to a small bet. What does a watchful player do?",
     "options": [
      "Bet less often",
      "Check until you have something",
      "Bet every flop with any 2 cards"
     ],
     "answer": 2,
     "why": "You miss about 2 of 3 flops. A bet of a third of the pot has to work only 27% of the time."
    },
    {
     "q": "Which hands raise best from the first seat?",
     "options": [
      "Every pair",
      "The very good ones and a few with nothing",
      "Ace high"
     ],
     "answer": 1,
     "why": "The good ones build the pot, and a few weak ones make the raise hard to read. Pairs and ace high do better with a call."
    }
   ]
  },
  {
   "id": "af-good-hands",
   "title": "Check your good hands too",
   "summary": "When a check earns more than a bet",
   "minutes": 7,
   "goals": [
    "Know why the first player checks so much",
    "Let them bet with nothing",
    "Call after your check instead of raising"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You raised, somebody behind you called, and now you act first with a good hand. The habit says bet. Very often the check earns more."
    },
    {
     "t": "p",
     "text": "Think about what a player does after your check. They see weakness and a pot that nobody wants. So about half of all their hands bet, and most of those have nothing. After a bet from you the same hands simply fold."
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "Ah",
      "Kd"
     ],
     "seat": "HJ",
     "board": [
      "Kh",
      "7s",
      "3c"
     ],
     "moves": "HJ r2.5, BTN c, HJ k, BTN b4",
     "notes": [
      "They called behind you. That keeps many pairs and suited cards, and they act last from now on.",
      "After your check they bet, and more than half of those hands are nothing. A bet from you would have sent them away."
     ]
    },
    {
     "t": "table",
     "head": [
      "You act first on Kh 7s 3c",
      "What is best",
      "Why"
     ],
     "rows": [
      [
       "A K",
       "Check, then call",
       "Weak hands bet for you"
      ],
      [
       "7 7, 3 of a kind",
       "Check, then call or raise",
       "They need time to get something"
      ],
      [
       "9 9",
       "A small bet, or check",
       "It wins now or sees who is there"
      ],
      [
       "Q J",
       "A small bet",
       "It hardly ever wins by checking"
      ]
     ],
     "caption": "You raised from the HJ, only the BTN called. The pot is 6.5bb."
    },
    {
     "t": "p",
     "text": "The difference is about 1bb each time, so a bet with AK is no crime. But there is a second gain. If you bet all your good hands, your check means weakness, and they can push you around every time you check. A few strong checks end that."
    },
    {
     "t": "spot",
     "id": "af-spot-ak-check",
     "title": "Top pair, first to act",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "HJ",
     "vs": "BTN",
     "stack": 100,
     "pot": 6.5,
     "toCall": 0,
     "hero": [
      "Ah",
      "Kd"
     ],
     "board": [
      "Kh",
      "7s",
      "3c"
     ],
     "story": "You raised to 2.5bb from the HJ and only the BTN called. The flop gives you a pair of kings, and you act first.",
     "options": [
      {
       "label": "Bet 3.5bb",
       "grade": "ok",
       "why": "You are far ahead, but about half of their hands fold right away. Those would have bet for you."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "About half of their hands bet after a check, mostly with nothing. You call and are far ahead."
      },
      {
       "label": "Bet 16bb",
       "grade": "mistake",
       "why": "That is 2.5 times the pot. 3 in 4 hands fold, and you win the smallest pot there is."
      }
     ],
     "lesson": "af-good-hands"
    },
    {
     "t": "spot",
     "id": "af-spot-ak-call",
     "title": "The trap works",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "HJ",
     "vs": "BTN",
     "stack": 100,
     "pot": 10.5,
     "toCall": 4,
     "hero": [
      "Ah",
      "Kd"
     ],
     "board": [
      "Kh",
      "7s",
      "3c"
     ],
     "story": "You checked your pair of kings, and the BTN bets 4bb into 6.5bb.",
     "options": [
      {
       "label": "Raise to 14bb",
       "grade": "mistake",
       "why": "Now the bluffs fold after all. You worked for this bet and send it away."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You win about 85% of the time against this bet."
      },
      {
       "label": "Call 4bb",
       "grade": "best",
       "why": "Let them go on. Many of these hands bet a second time, and you still have the best pair and the best kicker."
      }
     ],
     "lesson": "af-good-hands"
    },
    {
     "t": "h",
     "text": "When to bet anyway"
    },
    {
     "t": "p",
     "text": "Bet when a check gives too much away. Against 2 or more players somebody always has a draw. Against somebody who calls a lot and never bets, a check earns nothing. And a hand like QJ needs the folds, so it cannot wait for them."
    },
    {
     "t": "quiz",
     "q": "You raised, and the BTN called. This player calls everything and hardly ever bets. You hold a pair of kings and act first. What now?",
     "options": [
      "Check, and wait for their bet",
      "Bet, they will pay",
      "Bet the pot three times over"
     ],
     "answer": 1,
     "why": "A check only earns when they bet for you. Somebody who only calls has to be asked to pay."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "The check is a move",
     "text": "Take the same time for a check with a strong hand as for one with nothing. If you look at your chips first, everybody knows."
    }
   ],
   "check": [
    {
     "q": "Why can a check with a strong hand earn more than a bet?",
     "options": [
      "It is more polite",
      "Hands with nothing bet after it, and would fold to your bet",
      "You see their cards"
     ],
     "answer": 1,
     "why": "More than half of the bets after your check are nothing. Those chips never come in if you bet first."
    },
    {
     "q": "You check your pair of kings, and they bet. What is usually best?",
     "options": [
      "Raise at once",
      "Fold, they have something",
      "Call, and let them go on"
     ],
     "answer": 2,
     "why": "A raise makes the bluffs fold. With a call they stay in and often bet again."
    },
    {
     "q": "When is a bet better than the check?",
     "options": [
      "Against 3 players and many draws",
      "Against somebody who bets a lot",
      "With 3 of a kind on a dry flop"
     ],
     "answer": 0,
     "why": "With more players somebody usually has a draw, and a free card helps them. There you want chips in now."
    },
    {
     "q": "If you only check your weak hands, what will a watchful player do?",
     "options": [
      "Check behind you",
      "Bet every time you check",
      "Fold to your bets less often"
     ],
     "answer": 1,
     "why": "Your check then says that you give up. A few strong hands in your checks stop that."
    }
   ]
  },
  {
   "id": "af-check-raise",
   "title": "The raise on the turn",
   "summary": "Two bets in, and then you wake up",
   "minutes": 7,
   "goals": [
    "Know when to raise and when to call on",
    "Pick a size that keeps them in",
    "See why this is a bad place for a bluff"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You check and call on the flop. The turn makes your hand strong, you check again, and they bet a second time. Now there is enough in the middle for a raise that hurts."
    },
    {
     "t": "p",
     "text": "Why not raise on the flop already? Because more than half of what they bet there is nothing, and it folds. If you wait one card, some of it bets again. That second bet is 3 times as big as the first, and it comes with better hands, which can pay."
    },
    {
     "t": "table",
     "head": [
      "On Kd 8d 3c 7h they bet 6.5bb",
      "You win",
      "Your move"
     ],
     "rows": [
      [
       "8c 7c, 2 pair",
       "About 80%",
       "Raise to 22bb"
      ],
      [
       "3h 3s, 3 of a kind",
       "About 93%",
       "Raise to 22bb"
      ],
      [
       "Kc Tc, a pair of kings",
       "About 67%",
       "Call"
      ],
      [
       "Jd Td, a flush draw",
       "About 36%",
       "Call"
      ],
      [
       "6s 5s, an open straight draw",
       "About 20%",
       "Close, call or fold"
      ]
     ],
     "caption": "You called 2bb on the flop. The pot is 16bb with their second bet, so a call needs 29%."
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "8c",
      "7c"
     ],
     "seat": "BB",
     "board": [
      "Kd",
      "8d",
      "3c",
      "7h"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6.5",
     "notes": [
      "A raise from the BTN, with about half of all hands.",
      "The small bet on the flop comes with nearly all of them.",
      "The second bet. Half of these hands are a good pair or better now. Those pay your raise."
     ]
    },
    {
     "t": "spot",
     "id": "af-spot-two-pair",
     "title": "Two pair on the turn",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 16,
     "toCall": 6.5,
     "hero": [
      "8c",
      "7c"
     ],
     "board": [
      "Kd",
      "8d",
      "3c",
      "7h"
     ],
     "story": "The BTN raised to 2.5bb and you called with 87 suited. You called 2bb on the flop with your eights. The 7 gives you 2 pair, you check, and they bet 6.5bb.",
     "options": [
      {
       "label": "Call 6.5bb",
       "grade": "ok",
       "why": "You keep every bluff in, and it earns nearly as much. But diamonds and higher cards can spoil your hand."
      },
      {
       "label": "Raise to 22bb",
       "grade": "best",
       "why": "Kings, tens and flush draws pay. About 4 in 10 hands fold, and the others are behind you most of the time."
      },
      {
       "label": "All-in for 95.5bb",
       "grade": "mistake",
       "why": "9 in 10 hands fold, and only better ones call. You wanted to be paid."
      }
     ],
     "lesson": "af-check-raise"
    },
    {
     "t": "formula",
     "name": "What a raise asks them",
     "expr": "call / (pot + call)",
     "lines": [
      "You raise their 6.5bb to 22bb, so the pot is 9.5 + 6.5 + 22 = 38bb",
      "They have to add 15.5bb: 15.5 / (38 + 15.5) = 29%",
      "A pair of kings cannot fold for that price"
     ]
    },
    {
     "t": "h",
     "text": "Why not with a draw?"
    },
    {
     "t": "p",
     "text": "A raise to 22bb wins 16bb when they fold, so it has to work 58% of the time. It works about 4 times in 10, because they have already bet twice. With a draw the call is cheaper, and when you hit, they often still have a hand that pays."
    },
    {
     "t": "spot",
     "id": "af-spot-draw-calls",
     "title": "A flush draw in the same spot",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 16,
     "toCall": 6.5,
     "hero": [
      "Jd",
      "Td"
     ],
     "board": [
      "Kd",
      "8d",
      "3c",
      "7h"
     ],
     "story": "The BTN raised to 2.5bb and you called with JT suited. You called 2bb on the flop with your flush draw. The turn is a 7, you check, and they bet 6.5bb.",
     "options": [
      {
       "label": "Raise to 22bb",
       "grade": "mistake",
       "why": "Only about 4 in 10 hands fold. You build a big pot with 1 card to come, and that costs about 5bb."
      },
      {
       "label": "Call 6.5bb",
       "grade": "best",
       "why": "9 diamonds and 3 more nines win for you, and a jack or a ten sometimes helps. You need 29% and win about 36%."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "That gives up about 3bb. The price is good enough for this many cards."
      }
     ],
     "lesson": "af-check-raise"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Look at who bets",
     "text": "Somebody wild bets twice with anything, so a call keeps the bluffs coming. Somebody careful bets twice with a real hand, and that hand pays a raise."
    }
   ],
   "check": [
    {
     "q": "Why wait for the turn with a strong hand instead of raising on the flop?",
     "options": [
      "The flop is too early for a raise",
      "More chips go in, from hands that can pay",
      "They cannot fold on the turn"
     ],
     "answer": 1,
     "why": "On the flop most of their bets are nothing. The second bet is bigger and comes with better hands."
    },
    {
     "q": "They bet 6.5bb into 9.5bb, and you raise to 22bb as a bluff. How often does it have to work?",
     "options": [
      "58%",
      "29%",
      "42%"
     ],
     "answer": 0,
     "why": "You risk 22bb to win 16bb: 22 / (22 + 16) = 58%. Somebody who has bet twice does not fold that often."
    },
    {
     "q": "Which hand is best for a raise on Kd 8d 3c 7h?",
     "options": [
      "Jd Td",
      "Kc Tc",
      "3h 3s"
     ],
     "answer": 2,
     "why": "3 of a kind is far ahead of the kings that call. The king and the draw do better with a call."
    },
    {
     "q": "Your raise asks them for 15.5bb into a pot of 38bb. What does a pair of kings do?",
     "options": [
      "Usually calls, the price is good",
      "Always folds",
      "Always raises"
     ],
     "answer": 0,
     "why": "They need 29%. A good pair wins often enough against somebody who sometimes raises a draw, so it stays, and pays."
    }
   ]
  },
  {
   "id": "af-they-checked",
   "title": "They checked behind you",
   "summary": "What a missed bet on the flop gives away",
   "minutes": 7,
   "goals": [
    "Read what a check behind you means",
    "Take the pot with nothing",
    "Go on betting, or stop"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You called in the big blind and checked the flop. Now something unusual happens: they check too. They just told you a lot about their cards."
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "Qc",
      "Jc"
     ],
     "seat": "BB",
     "board": [
      "Kd",
      "8s",
      "3c"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN k",
     "ask": false,
     "notes": [
      "The raise from the BTN, about half of all hands.",
      "They could have bet, and they did not. Look at the color for a good pair: it is nearly gone."
     ]
    },
    {
     "t": "p",
     "text": "Most players bet a king here. So after a check hardly a king is left. Nearly 6 in 10 of their hands are nothing, and most of the rest are small pairs. You are first to act on the turn, and nobody seems to want this pot."
    },
    {
     "t": "table",
     "head": [
      "Your hand on Kd 8s 3c 5d",
      "Your move",
      "Why"
     ],
     "rows": [
      [
       "Q J",
       "Bet 4bb",
       "6 in 10 hands fold, and you need 42%"
      ],
      [
       "8 7",
       "Bet 2bb to 4bb",
       "Ace high and small pairs still pay"
      ],
      [
       "K T",
       "Check once more",
       "They often bet now, or pay on the last card"
      ],
      [
       "3 3",
       "Check once more",
       "The same, and there is no hurry"
      ]
     ],
     "caption": "The pot is 5.5bb. Nobody bet the flop."
    },
    {
     "t": "spot",
     "id": "af-spot-qj-stab",
     "title": "Nobody wants this pot",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "Qc",
      "Jc"
     ],
     "board": [
      "Kd",
      "8s",
      "3c",
      "5d"
     ],
     "story": "The BTN raised to 2.5bb and you called. Both of you checked the flop. A 5 comes, and you act first.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "You may win with a queen or a jack later. But you give up a pot that is lying there."
      },
      {
       "label": "Bet 4bb",
       "grade": "best",
       "why": "About 6 in 10 hands fold, and you need 42%. If they call, 6 cards give you a good pair."
      },
      {
       "label": "All-in for 97.5bb",
       "grade": "mistake",
       "why": "They fold even more, but you risk 97.5bb for 5.5bb. The rare call costs you everything."
      }
     ],
     "lesson": "af-they-checked"
    },
    {
     "t": "spot",
     "id": "af-spot-kt-wait",
     "title": "A king that waits",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "Kc",
      "Tc"
     ],
     "board": [
      "Kd",
      "8s",
      "3c",
      "5d"
     ],
     "story": "The BTN raised to 2.5bb and you called with KT. Both of you checked the flop with your king. A 5 comes, and you act first.",
     "options": [
      {
       "label": "Bet 14bb",
       "grade": "mistake",
       "why": "2.5 times the pot folds out nearly 8 in 10 hands. You are far ahead and want company."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "About 4 in 10 of their hands bet now. The others may catch a small pair and pay on the last card."
      },
      {
       "label": "Bet 3bb",
       "grade": "ok",
       "why": "You are ahead, but half of their hands fold at once. It costs you about 1bb."
      }
     ],
     "lesson": "af-they-checked"
    },
    {
     "t": "h",
     "text": "When they call"
    },
    {
     "t": "p",
     "text": "Sometimes your 4bb gets called. Then it is mostly a pair of eights or something smaller. On the last card half the pot still makes about half of those fold, because one small pair does not like a second bet. A tiny bet does not: only about 1 in 5 folds to it."
    },
    {
     "t": "spot",
     "id": "af-spot-qj-again",
     "title": "One more bet, or stop?",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 13.5,
     "toCall": 0,
     "hero": [
      "Qc",
      "Jc"
     ],
     "board": [
      "Kd",
      "8s",
      "3c",
      "5d",
      "2h"
     ],
     "story": "You bet 4bb on the turn with queen high and got called. The last card is a 2, and you act first again.",
     "options": [
      {
       "label": "Bet 4.5bb",
       "grade": "mistake",
       "why": "A third of the pot gets called by every pair. Only about 1 hand in 5 folds, and you need 1 in 4."
      },
      {
       "label": "Bet 7bb",
       "grade": "best",
       "why": "About half of their hands fold, and you need 34%. Your story is a king, and it fits."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "You save chips, but queen high wins only about 1 time in 10."
      }
     ],
     "lesson": "af-they-checked"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Not against everybody",
     "text": "Somebody who calls a lot often checks a real pair and calls you with it. Save the bluff there, and bet your pairs instead."
    }
   ],
   "check": [
    {
     "q": "They raised before the flop and check behind you on Kd 8s 3c. Which hands are nearly gone?",
     "options": [
      "Kings",
      "Small pairs",
      "Hands with nothing"
     ],
     "answer": 0,
     "why": "Most players bet a king to get paid. The check leaves small pairs and hands with nothing."
    },
    {
     "q": "You bet 4bb into 5.5bb with nothing. How often does it have to work?",
     "options": [
      "73%",
      "42%",
      "50%"
     ],
     "answer": 1,
     "why": "4 / (5.5 + 4) = 42%. About 6 in 10 of their hands fold after they checked the flop."
    },
    {
     "q": "You hold a king and nobody bet the flop. Why check once more?",
     "options": [
      "To see a free card",
      "Because a king is too weak",
      "They bet weaker hands now, or pay later"
     ],
     "answer": 2,
     "why": "You are far ahead. After your check about 4 in 10 of their hands bet, and the others may still catch something."
    },
    {
     "q": "Your bet on the turn was called, and you still have nothing. Which size works as a second bluff?",
     "options": [
      "The smallest possible",
      "About half the pot",
      "4 times the pot"
     ],
     "answer": 1,
     "why": "A tiny bet gets called by every pair. Half the pot makes about half of their hands fold, and you need a third."
    }
   ]
  },
  {
   "id": "af-blinds",
   "title": "Blind against blind",
   "summary": "Everybody folded, and only you two are left",
   "minutes": 8,
   "goals": [
    "Know which hands the small blind raises",
    "Defend the big blind with the better seat",
    "Play flops where nobody has much"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Everybody folds, and only the 2 blinds are left. Both hold random cards, both have chips in, and one of them acts first for the rest of the hand. Good players win a lot here, because most others play it like a normal hand."
    },
    {
     "t": "p",
     "text": "The small blind has 2 choices that make sense: raise, or let it go. A raise to 2.5bb wins the big blind about 4 times in 10. But when it is called, the small blind acts first with a hand that is often weak. So the list stays shorter than on the button."
    },
    {
     "t": "spot",
     "id": "af-spot-sb-a7",
     "title": "Ace-seven in the small blind",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "SB",
     "vs": "BB",
     "stack": 100,
     "pot": 1.5,
     "toCall": 0.5,
     "hero": [
      "Ah",
      "7d"
     ],
     "board": [],
     "story": "Everybody folds to you in the small blind. You hold ace-seven offsuit, and only the big blind is left.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "You lose half a blind. But an ace is good enough against one random hand."
      },
      {
       "label": "Call 0.5bb",
       "grade": "ok",
       "why": "A cheap look, but it gives the big blind a free flop with the better seat."
      },
      {
       "label": "Raise to 2.5bb",
       "grade": "best",
       "why": "About 4 in 10 hands fold at once. When you get called, an ace is often the best hand."
      }
     ],
     "lesson": "af-blinds"
    },
    {
     "t": "h",
     "text": "The big blind has the seat"
    },
    {
     "t": "widget",
     "id": "answers",
     "way": "one",
     "seat": "BB",
     "from": "SB",
     "who": "mind",
     "stack": 100,
     "hand": "J7s",
     "free": [
      "who",
      "stack"
     ]
    },
    {
     "t": "p",
     "text": "Against the small blind you play more than half of your hands. You pay 1.5bb for a pot of 5bb, and you act last in every round. Change the player to somebody careful and see how many hands leave the chart."
    },
    {
     "t": "h",
     "text": "Flops where nobody has much"
    },
    {
     "t": "table",
     "head": [
      "On Qd 7s 3c the BB has",
      "After calling 2.5bb"
     ],
     "rows": [
      [
       "Nothing",
       "62%"
      ],
      [
       "A weaker pair",
       "22%"
      ],
      [
       "One good pair",
       "13%"
      ],
      [
       "2 pair or better",
       "3%"
      ]
     ],
     "caption": "Two random hands miss most flops. So whoever takes the first small step often wins the pot."
    },
    {
     "t": "spot",
     "id": "af-spot-sb-flop",
     "title": "You raised, and the flop missed",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "SB",
     "vs": "BB",
     "stack": 100,
     "pot": 5,
     "toCall": 0,
     "hero": [
      "Kh",
      "6h"
     ],
     "board": [
      "Qd",
      "7s",
      "3c"
     ],
     "story": "You raised to 2.5bb from the small blind and the BB called. The flop has nothing for you, and you act first with king high.",
     "options": [
      {
       "label": "Bet 1.5bb",
       "grade": "best",
       "why": "A third of the pot has to work 1 time in 4, and it works about 1 time in 3. King high can even win later."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "That is fine too. But the big blind will often bet, and king high does not like to call."
      },
      {
       "label": "Bet 12bb",
       "grade": "mistake",
       "why": "You risk 2.5 pots to win one. A small bet does nearly the same for much less."
      }
     ],
     "lesson": "af-blinds"
    },
    {
     "t": "spot",
     "id": "af-spot-bb-stab",
     "title": "The small blind checks",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BB",
     "vs": "SB",
     "stack": 100,
     "pot": 5,
     "toCall": 0,
     "hero": [
      "Th",
      "8c"
     ],
     "board": [
      "Kd",
      "7s",
      "3c"
     ],
     "story": "The small blind raised to 2.5bb and you called with T8. The flop is no help, and the small blind checks.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "You see a free card. But the pot is up for grabs right now."
      },
      {
       "label": "Bet 2.5bb",
       "grade": "best",
       "why": "7 in 10 of their hands are nothing now. Nearly half fold at once, and you need a third."
      },
      {
       "label": "All-in for 97.5bb",
       "grade": "mistake",
       "why": "They fold, but you do not need 97.5bb for that. One king ends your evening."
      }
     ],
     "lesson": "af-blinds"
    },
    {
     "t": "quiz",
     "q": "You are in the big blind with 75 on Kd 7s 3c. The small blind raised before the flop and now bets 2bb into 5bb. What do you do?",
     "options": [
      "Fold, they raised and they bet",
      "Call, a pair of sevens is good here",
      "Move all-in"
     ],
     "answer": 1,
     "why": "More than half of their bets are nothing here. The sevens win about 6 times in 10, and you need only 22%."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "It is only the small blind",
     "text": "The pots are small, but they come up in every round of the table. Half a blind here and there is what separates a good evening from a bad one."
    }
   ],
   "check": [
    {
     "q": "Everybody folds to you in the small blind. What are the 2 good choices?",
     "options": [
      "Raise or fold",
      "Call or fold",
      "Raise or check"
     ],
     "answer": 0,
     "why": "A call gives the big blind a free flop with the better seat. If the hand is good enough, raise it."
    },
    {
     "q": "Who has the better seat after the flop, blind against blind?",
     "options": [
      "The small blind",
      "The big blind",
      "The one who raised"
     ],
     "answer": 1,
     "why": "The small blind acts first in every round. That is why the big blind can play more than half of its hands."
    },
    {
     "q": "The small blind raised, you called, and they check the flop. What does that tell you?",
     "options": [
      "Mostly that they have nothing",
      "That they are setting a trap",
      "That they have a king"
     ],
     "answer": 0,
     "why": "About 7 in 10 of their hands have nothing after the check. A bet of half the pot takes many of these pots."
    },
    {
     "q": "How much does the big blind pay to call a raise to 2.5bb?",
     "options": [
      "2.5bb",
      "1bb",
      "1.5bb"
     ],
     "answer": 2,
     "why": "The 1bb is already in. 1.5bb for a pot of 5bb is a very good price."
    }
   ]
  },
  {
   "id": "af-crowd",
   "title": "Somebody behind you",
   "summary": "Pots with 3 players, and you in the middle",
   "minutes": 8,
   "goals": [
    "See why a bluff needs 2 folds now",
    "Count the player who has not acted yet",
    "Bet good hands for what they are worth"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Three players see the flop. Now it is not enough that one of them has nothing. And when you call, somebody may still raise behind you."
    },
    {
     "t": "formula",
     "name": "Both have to fold",
     "expr": "share of one × share of the other",
     "lines": [
      "Each of them folds to your bet half the time",
      "50% × 50% = 25%, and a bet of half the pot has to work 33% of the time",
      "So a pure bluff that wins against one player loses against two"
     ]
    },
    {
     "t": "table",
     "head": [
      "You bet first on Kh 8s 5s",
      "Your move",
      "Why"
     ],
     "rows": [
      [
       "A K",
       "Bet 5bb to 8bb",
       "Kings, eights and spades pay"
      ],
      [
       "A Q, nothing",
       "Check, or a small bet",
       "Both fold only about 1 time in 4"
      ],
      [
       "Q Q",
       "Check",
       "Weaker hands fold, kings call"
      ]
     ],
     "caption": "You raised from the CO, the BTN and the BB called. The BB has checked, the BTN acts after you. The pot is 8bb."
    },
    {
     "t": "spot",
     "id": "af-spot-ak-three",
     "title": "Top pair against two",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 8,
     "toCall": 0,
     "hero": [
      "Ah",
      "Kd"
     ],
     "board": [
      "Kh",
      "8s",
      "5s"
     ],
     "story": "You raised to 2.5bb from the CO. The BTN and the BB called. The BB checks, and the BTN acts after you.",
     "options": [
      {
       "label": "Check",
       "grade": "mistake",
       "why": "2 players see the next card for free, and spades and straights are out there. That costs about 2bb."
      },
      {
       "label": "Bet 6bb",
       "grade": "best",
       "why": "Weaker kings, eights and spade draws pay. You win about 7 pots in 10 against both of them."
      },
      {
       "label": "All-in for 97.5bb",
       "grade": "mistake",
       "why": "Everything you beat folds. What calls 12 times the pot is mostly better."
      }
     ],
     "lesson": "af-crowd"
    },
    {
     "t": "h",
     "text": "The one who has not acted"
    },
    {
     "t": "p",
     "text": "You are on the button with a pair of nines on Kh 8s 5s. The CO bets 5bb into 8bb, and the BB still sits behind you. Alone against the CO your price would be about right. But the BB can have something too, and then your call was only the first payment."
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "9h",
      "9d"
     ],
     "seat": "BTN",
     "of": "CO",
     "board": [
      "Kh",
      "8s",
      "5s"
     ],
     "moves": "CO r2.5, BTN c, BB c, BB k, CO b5",
     "notes": [
      "A raise from the CO, about a third of all hands.",
      "A bet into 2 players. Look how little of it is nothing: 1 hand in 100. Nobody bluffs here for fun."
     ]
    },
    {
     "t": "spot",
     "id": "af-spot-nines-squeezed",
     "title": "A pair in the middle seat",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BTN",
     "vs": "CO",
     "stack": 100,
     "pot": 13,
     "toCall": 5,
     "hero": [
      "9h",
      "9d"
     ],
     "board": [
      "Kh",
      "8s",
      "5s"
     ],
     "story": "The CO raised to 2.5bb, you and the BB called. The BB checks and the CO bets 5bb into 8bb. The BB still acts after you.",
     "options": [
      {
       "label": "Call 5bb",
       "grade": "mistake",
       "why": "You win about 30% against both and need 28%. The bets that still come make it a losing call."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "Somebody who bets into 2 players has something. Your nines are behind or in for a hard time."
      },
      {
       "label": "Raise to 15bb",
       "grade": "mistake",
       "why": "Only about 1 time in 8 both let go. You pay 3 times the price for the same news."
      }
     ],
     "lesson": "af-crowd"
    },
    {
     "t": "spot",
     "id": "af-spot-kt-two-checks",
     "title": "Two checks in front of you",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 8,
     "toCall": 0,
     "hero": [
      "Kc",
      "Tc"
     ],
     "board": [
      "Kh",
      "8s",
      "5s"
     ],
     "story": "The CO raised, you and the BB called. On the flop both check to you.",
     "options": [
      {
       "label": "Bet 3bb",
       "grade": "best",
       "why": "Nobody claimed a king, so yours is good about 2 times in 3. Eights and draws have to pay now, and a small bet gets the most calls."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "You keep the pot small, but 2 players get a free card on a board with many draws."
      },
      {
       "label": "All-in for 97.5bb",
       "grade": "mistake",
       "why": "They fold 9 times in 10, and the call comes from a hand that beats you."
      }
     ],
     "lesson": "af-crowd"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "One more player, one step up",
     "text": "With each player more, play as if your hand were a little worse. Top pair turns into a hand for 2 bets, a middle pair into a hand for none."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Somebody will have it",
     "text": "With 2 opponents, leave the bluffs out unless your hand can still become very good. Two people are much harder to scare than one."
    }
   ],
   "check": [
    {
     "q": "2 players each fold to your bet 60% of the time. How often do you win the pot at once?",
     "options": [
      "60%",
      "36%",
      "30%"
     ],
     "answer": 1,
     "why": "Both have to fold: 60% × 60% = 36%. A bet of two thirds of the pot would need 40%."
    },
    {
     "q": "You are between a bet and a player who has not acted yet. How does that change your call?",
     "options": [
      "Not at all",
      "It gets better, more chips can come in",
      "It gets worse, they can still raise"
     ],
     "answer": 2,
     "why": "You pay without knowing what the last player does. So you need a better hand than the price alone says."
    },
    {
     "q": "Somebody bets into 2 players on Kh 8s 5s. What do they usually have?",
     "options": [
      "Something real or a good draw",
      "Nothing, it is a cheap try",
      "Always 3 of a kind"
     ],
     "answer": 0,
     "why": "Few people bluff into a crowd. In our count only about 1 in 100 of these bets had nothing at all."
    },
    {
     "q": "You hold QQ on Kh 8s 5s against 2 players, and the first one checks. What works?",
     "options": [
      "A big bet, to protect the queens",
      "All-in",
      "A check, or a very small bet"
     ],
     "answer": 2,
     "why": "Bigger bets chase away what you beat and keep the kings. The queens want a cheap look at the last cards."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "af-x-87-small",
   "title": "Second pair, a small bet",
   "format": "cash",
   "difficulty": 1,
   "street": "flop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 7.5,
   "toCall": 2,
   "hero": [
    "8h",
    "7h"
   ],
   "board": [
    "Kd",
    "8s",
    "3c"
   ],
   "story": "The BTN raised to 2.5bb and you called with 87 suited. You check your pair of eights, and they bet 2bb into 5.5bb.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You win about 60% and need 21%. A fold costs about 4bb."
    },
    {
     "label": "Call 2bb",
     "grade": "best",
     "why": "Your eights beat more than half of what they bet, and the pot stays small."
    },
    {
     "label": "Raise to 8bb",
     "grade": "mistake",
     "why": "Weaker hands fold, and kings stay. A call keeps the bluffs in."
    }
   ],
   "lesson": "af-first-bet"
  },
  {
   "id": "af-x-65-draw",
   "title": "Bottom pair and a flush draw",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 9,
   "toCall": 3.5,
   "hero": [
    "6h",
    "5h"
   ],
   "board": [
    "Jh",
    "8h",
    "4c"
   ],
   "story": "The BTN raised to 2.5bb and you called with 65 suited. The flop gives you a flush draw, you check, and they bet 3.5bb into 5.5bb.",
   "options": [
    {
     "label": "Call 3.5bb",
     "grade": "best",
     "why": "You win about half of the time with 2 cards to come and need only 28%."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "9 hearts and a few straights are far too many cards to throw away."
    },
    {
     "label": "Raise to 14bb",
     "grade": "ok",
     "why": "Half of their hands fold, and you can still hit. It earns a little less than the call."
    }
   ],
   "lesson": "af-first-bet"
  },
  {
   "id": "af-x-aa-check",
   "title": "Aces, first to act",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "HJ",
   "vs": "BTN",
   "stack": 100,
   "pot": 6.5,
   "toCall": 0,
   "hero": [
    "As",
    "Ad"
   ],
   "board": [
    "Jh",
    "7s",
    "3c"
   ],
   "story": "You raised to 2.5bb with aces from the HJ and only the BTN called. The flop is low and dry, and you act first.",
   "options": [
    {
     "label": "Bet 4.5bb",
     "grade": "ok",
     "why": "A pair of jacks pays you. But more than half of their hands fold right now."
    },
    {
     "label": "Check",
     "grade": "best",
     "why": "They bet about half of their hands after this check, mostly with nothing. You call and stay far ahead."
    },
    {
     "label": "Bet 16bb",
     "grade": "ok",
     "why": "Big, and nearly 3 in 4 hands fold. A check earns about 1bb more."
    }
   ],
   "lesson": "af-good-hands"
  },
  {
   "id": "af-x-kt-turn",
   "title": "A king against the second bet",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 16,
   "toCall": 6.5,
   "hero": [
    "Kc",
    "Tc"
   ],
   "board": [
    "Kd",
    "8d",
    "3c",
    "7h"
   ],
   "story": "The BTN raised to 2.5bb and you called with KT. You called 2bb on the flop. The turn is a 7, you check, and they bet 6.5bb.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You win about two thirds of the time. A fold costs about 9bb."
    },
    {
     "label": "Raise to 22bb",
     "grade": "ok",
     "why": "Not terrible, but what stays in is mostly ahead or a good draw. The call earns more."
    },
    {
     "label": "Call 6.5bb",
     "grade": "best",
     "why": "A good pair with a weak kicker likes a normal pot. Their bluffs stay in."
    }
   ],
   "lesson": "af-check-raise"
  },
  {
   "id": "af-x-two-pair-wait",
   "title": "Two pair, nobody bet",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 5.5,
   "toCall": 0,
   "hero": [
    "7c",
    "4d"
   ],
   "board": [
    "Kd",
    "7s",
    "4c",
    "2d"
   ],
   "story": "You called in the big blind with a strange hand and hit 2 pair. Both of you checked the flop. A 2 comes, and you act first.",
   "options": [
    {
     "label": "Check",
     "grade": "best",
     "why": "They checked, so they have little. About 4 in 10 of their hands bet now, and the others may still get something."
    },
    {
     "label": "Bet 3bb",
     "grade": "ok",
     "why": "More than half of their hands fold. A check gives them one more chance to put chips in."
    },
    {
     "label": "Bet 14bb",
     "grade": "mistake",
     "why": "Nearly 9 in 10 hands fold to that. You win a tiny pot with a big hand."
    }
   ],
   "lesson": "af-they-checked"
  },
  {
   "id": "af-x-nut-draw-three",
   "title": "The best flush draw against two",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "BB",
   "vs": "CO",
   "stack": 100,
   "pot": 18,
   "toCall": 5,
   "hero": [
    "As",
    "4s"
   ],
   "board": [
    "Kh",
    "8s",
    "5s"
   ],
   "story": "The CO raised, the BTN and you called. You check, the CO bets 5bb and the BTN calls. Now it is on you with the best flush draw.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You need 22% and win about 40% against both. This is what you came for."
    },
    {
     "label": "Call 5bb",
     "grade": "best",
     "why": "18bb are in the middle for 5bb, and nobody acts after you. When a spade comes, 2 players may pay."
    },
    {
     "label": "Raise to 20bb",
     "grade": "mistake",
     "why": "2 players who like their hands hardly ever both fold. You pay more for the same draw."
    }
   ],
   "lesson": "af-crowd"
  },
  {
   "id": "af-x-set-three",
   "title": "Three eights against two",
   "format": "cash",
   "difficulty": 1,
   "street": "flop",
   "pos": "BB",
   "vs": "CO",
   "stack": 100,
   "pot": 18,
   "toCall": 5,
   "hero": [
    "8h",
    "8d"
   ],
   "board": [
    "Kh",
    "8s",
    "5s"
   ],
   "story": "You called before the flop with 2 eights and hit the third one. You check, the CO bets 5bb and the BTN calls.",
   "options": [
    {
     "label": "Call 5bb",
     "grade": "mistake",
     "why": "You are far ahead, but the draws get a cheap card and the pot stays too small. That costs more than 15bb."
    },
    {
     "label": "Raise to 22bb",
     "grade": "best",
     "why": "Both have shown that they like their hands. They hardly ever fold, and you win about 8 times in 10."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You have 3 of a kind. Only 3 kings beat you."
    }
   ],
   "lesson": "af-crowd"
  },
  {
   "id": "af-x-q8-first",
   "title": "Top pair in the small blind",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "SB",
   "vs": "BB",
   "stack": 100,
   "pot": 5,
   "toCall": 0,
   "hero": [
    "Qh",
    "8h"
   ],
   "board": [
    "Qd",
    "7s",
    "3c"
   ],
   "story": "You raised to 2.5bb from the small blind with Q8 suited and the BB called. The flop gives you a pair of queens, and you act first.",
   "options": [
    {
     "label": "Check",
     "grade": "best",
     "why": "6 in 10 of their hands are nothing, and they like to bet after a check. Then you call."
    },
    {
     "label": "Bet 1.5bb",
     "grade": "ok",
     "why": "A small bet gets called by sevens and small pairs. It is about as good."
    },
    {
     "label": "Bet 12bb",
     "grade": "mistake",
     "why": "Only better hands and stubborn pairs call 2.5 times the pot."
    }
   ],
   "lesson": "af-blinds"
  }
 ]
});
