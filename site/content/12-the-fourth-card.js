// Course 12: The fourth card
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "the-fourth-card",
 "title": "The fourth card",
 "level": "Expert",
 "tagline": "The bet that decides how big the pot gets",
 "about": "After this course you know who is still in the hand after the flop, which cards change it, when to bet a second time, and what to do when they bet again or raise.",
 "lessons": [
  {
   "id": "tc-who-is-left",
   "title": "Who is still here",
   "summary": "What a call on the flop tells you, and what it hides",
   "minutes": 7,
   "goals": [
    "Say what a call on the flop still can be",
    "See which hands leave when you bet again",
    "Know what each call does to your own hand"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "On the fourth card the pot is still small, and most of the chips are still in front of you. What happens now decides how big this pot gets. So before you bet, look at who is still here."
    },
    {
     "t": "p",
     "text": "In this course the other player works out what you can hold, unless the story says otherwise. The counts come from the school's own players: the engine goes through every hand they can have after the moves you see. Real people differ, so take the numbers as a guide and keep watching your table."
    },
    {
     "t": "table",
     "head": [
      "What the BB has",
      "After calling 2bb on the flop",
      "After calling 6bb on the turn"
     ],
     "rows": [
      [
       "Nothing yet",
       "23%",
       "1%"
      ],
      [
       "A draw or a weaker pair",
       "63%",
       "81%"
      ],
      [
       "One good pair",
       "12%",
       "16%"
      ],
      [
       "2 pair or better",
       "1%",
       "2%"
      ]
     ],
     "caption": "You raised from the BTN with Kc Qc and bet on Kh 8s 5c, and again when the 2d came."
    },
    {
     "t": "p",
     "text": "The first bet was cheap, so many hands came along that have nothing yet. The second bet costs real money, and they are gone. Now you know that they have a pair. And 2 pair or better stays rare, because most players would have raised with it."
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "Kc",
      "Qc"
     ],
     "seat": "BTN",
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6, BB c",
     "both": true,
     "notes": [
      "The BB already has a chip in the pot and gets a good price, so they call with a lot of hands.",
      "A small bet lets nearly every pair stay, and a few high cards that hope for more.",
      "The bigger bet cleans up. Look how many squares are gone, and what color the rest have."
     ]
    },
    {
     "t": "p",
     "text": "Switch the view and see what they think about you. After 2 bets, about 3 in 10 of the hands that you can have are still nothing. That is why a small pair calls you: from their side it is ahead often enough."
    },
    {
     "t": "h",
     "text": "What it does to your hand"
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "After the flop call",
      "After the turn call",
      "After the last card"
     ],
     "rows": [
      [
       "Kc Qc, a pair of kings",
       "82%",
       "88%",
       "92%"
      ],
      [
       "As 8h, a pair of eights",
       "68%",
       "65%",
       "64%"
      ],
      [
       "7h 6h, a straight draw",
       "44%",
       "22%",
       "1%"
      ]
     ],
     "caption": "How often you win against everything they still have. The last card is the Tc."
    },
    {
     "t": "p",
     "text": "A good pair gains with each card, because the draws run out of time. A pair in the middle stands still while the pot grows. A draw melts away. So the good pair bets, the draw bets as long as it has 2 ways to win, and the middle keeps the pot small."
    },
    {
     "t": "spot",
     "id": "tc-spot-middle",
     "title": "Second pair after a call",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 9.5,
     "toCall": 0,
     "hero": [
      "9d",
      "8d"
     ],
     "board": [
      "Ks",
      "9h",
      "4d",
      "3c"
     ],
     "story": "You raised to 2.5bb and the BB called. They called your 2bb on the flop. The fourth card is a 3, and the BB checks.",
     "options": [
      {
       "label": "Check",
       "grade": "best",
       "why": "You win about 6 times in 10 and keep the pot small. If the BB bets the last card, you can still call once."
      },
      {
       "label": "Bet 5bb",
       "grade": "ok",
       "why": "About 4 in 10 hands fold, but nearly all of them were behind you. It is no better than a check."
      },
      {
       "label": "All-in for 95.5bb",
       "grade": "mistake",
       "why": "You risk 95.5bb to win 9.5bb. The few hands that call beat you 5 times in 6."
      }
     ],
     "lesson": "tc-who-is-left"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "First who, then how much",
     "text": "At every step ask: which hands came along, and how many of them do I beat? The size of the bet comes after that."
    }
   ],
   "check": [
    {
     "q": "They called 2bb on the flop. You bet 6bb on the turn. Which hands leave first?",
     "options": [
      "Hands without a pair",
      "Pairs with a good kicker",
      "2 pair, because it is afraid"
     ],
     "answer": 0,
     "why": "A cheap bet lets hands without a pair stay and hope. A bigger one asks for real money, and they have nothing to pay for."
    },
    {
     "q": "Why is 2 pair or better so rare after 2 calls?",
     "options": [
      "It is hard to make on any board",
      "Most players would have raised with it",
      "They fold it on the turn"
     ],
     "answer": 1,
     "why": "A strong hand wants a bigger pot. Somebody who only called twice usually has one pair."
    },
    {
     "q": "You hold a pair in the middle, and they call bet after bet. What happens to your hand?",
     "options": [
      "It gets better, because draws miss",
      "It wins about as often, in a bigger pot",
      "It turns into a bluff"
     ],
     "answer": 1,
     "why": "The hands that keep calling are the better ones. You win no more often, but you risk more each time."
    },
    {
     "q": "Which hand gains the most when the next cards change nothing?",
     "options": [
      "A flush draw",
      "A pair in the middle",
      "A good pair with a good kicker"
     ],
     "answer": 2,
     "why": "The draws lose their chance with each card, and weaker pairs keep paying. That is why the good pair bets."
    }
   ]
  },
  {
   "id": "tc-next-card",
   "title": "Every next card",
   "summary": "47 cards can come, and you can sort them now",
   "minutes": 7,
   "goals": [
    "Sort the next cards into 4 kinds",
    "Know which cards tell your story",
    "Stop being afraid of harmless cards"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "After the flop you know 5 cards, so 47 can come next. Good players have sorted them before the dealer moves. Then no card takes them by surprise, and none makes them stop and think."
    },
    {
     "t": "table",
     "head": [
      "The card on Kh 9h 6c",
      "What it does to Ad Kc",
      "What you do"
     ],
     "rows": [
      [
       "2 of spades, fits nobody",
       "You win about 85%",
       "Bet half the pot"
      ],
      [
       "Ace of spades, helps you",
       "About 92%",
       "Bet small, so that they stay"
      ],
      [
       "9c, pairs the board",
       "About 71%",
       "Bet a third of the pot"
      ],
      [
       "8c, draws come closer",
       "About 76%",
       "Bet up to half the pot"
      ],
      [
       "Th, a flush and a straight",
       "About 60%",
       "Check"
      ]
     ],
     "caption": "You raised before the flop, bet 3.5bb on the flop and the BB called."
    },
    {
     "t": "widget",
     "id": "next-card",
     "hero": [
      "Ad",
      "Kc"
     ],
     "seat": "BTN",
     "board": [
      "Kh",
      "9h",
      "6c"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b3.5, BB c"
    },
    {
     "t": "p",
     "text": "Most cards change little. The bad ones are the cards that finish 2 draws at once, like the ten of hearts. A third heart alone is also bad, but fewer hands have 2 hearts than you fear. About 1 in 7 is a flush now, even after they called."
    },
    {
     "t": "h",
     "text": "Cards that tell your story"
    },
    {
     "t": "p",
     "text": "Some cards help you even when they give you nothing. You raised before the flop, so aces and kings belong to you. Take 7c 6c on Ks 9h 4d after a call. If a 3 comes, a bet of half the pot makes about 4 in 10 hands fold. If an ace comes, it is more than half."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Scare card",
       "def": "A card that could have helped somebody a lot, such as an ace or a third heart. It changes what people dare to do, even when it helped nobody."
      }
     ]
    },
    {
     "t": "spot",
     "id": "tc-spot-ace-turn",
     "title": "An ace falls",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 9.5,
     "toCall": 0,
     "hero": [
      "7c",
      "6c"
     ],
     "board": [
      "Ks",
      "9h",
      "4d",
      "Ac"
     ],
     "story": "You raised to 2.5bb with 76 suited and the BB called. They called your 2bb on the flop. The fourth card is an ace, and the BB checks.",
     "options": [
      {
       "label": "Bet 3bb",
       "grade": "ok",
       "why": "A third of the pot folds out about 1 hand in 4. That pays for itself, but not much more."
      },
      {
       "label": "Bet 5bb",
       "grade": "best",
       "why": "The ace is your card. More than half their hands fold, and you need only 34%."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "Seven high wins about 1 pot in 20. This is the best card in the deck for another bet."
      }
     ],
     "lesson": "tc-next-card"
    },
    {
     "t": "spot",
     "id": "tc-spot-ten-hearts",
     "title": "The worst card in the deck",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 12.5,
     "toCall": 0,
     "hero": [
      "Ad",
      "Kc"
     ],
     "board": [
      "Kh",
      "9h",
      "6c",
      "Th"
     ],
     "story": "You raised to 2.5bb and the BB called. They called 3.5bb on the flop. The ten of hearts comes, and the BB checks.",
     "options": [
      {
       "label": "Bet 12bb",
       "grade": "mistake",
       "why": "Only 1 hand in 5 folds, and half of the others are ahead of you. You build a big pot at the wrong moment."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "You still win about 6 times in 10, but the hands that would call now are strong. See the last card for free."
      },
      {
       "label": "Bet 4bb",
       "grade": "ok",
       "why": "A small bet does no harm. Many draws call, and it is no better than a check."
      }
     ],
     "lesson": "tc-next-card"
    },
    {
     "t": "spot",
     "id": "tc-spot-king-turn",
     "title": "A king over your queens",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 12.5,
     "toCall": 0,
     "hero": [
      "Qs",
      "Qd"
     ],
     "board": [
      "Jh",
      "8s",
      "4c",
      "Kd"
     ],
     "story": "You raised to 2.5bb with 2 queens and the BB called. They called 3.5bb on the flop. The fourth card is a king, and the BB checks.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "You give free cards to all the jacks and eights. That costs a little more than 1bb."
      },
      {
       "label": "Bet 6bb",
       "grade": "best",
       "why": "They called on J 8 4, and hardly any hand with a king does that. You still win about 8 times in 10."
      },
      {
       "label": "All-in for 94bb",
       "grade": "mistake",
       "why": "Everything worse folds. A king and 2 pair call."
      }
     ],
     "lesson": "tc-next-card"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Afraid of every card",
     "text": "If you stop at every ace, every king, every heart and every pair, you check half of all turns. Ask how many of their hands the card really helped."
    }
   ],
   "check": [
    {
     "q": "Which card is the worst for AK on Kh 9h 6c after a call?",
     "options": [
      "The ten of hearts",
      "The 2 of spades",
      "The ace of spades",
      "The 6 of spades"
     ],
     "answer": 0,
     "why": "It finishes the flush draw and brings a straight with 87 or QJ closer or home. No other card helps as many of their hands."
    },
    {
     "q": "You raised before the flop and hold nothing. Which card on Ks 9h 4d is the best for a second bet?",
     "options": [
      "A 3",
      "An ace",
      "A 9"
     ],
     "answer": 1,
     "why": "You have more aces than they do, and they know it. More than half their hands fold to half the pot."
    },
    {
     "q": "A king falls on Jh 8s 4c. You hold QQ, and they called on the flop. How bad is it?",
     "options": [
      "Terrible, they have a king half the time",
      "You must check now",
      "Not so bad, few hands with a king called there"
     ],
     "answer": 2,
     "why": "With a king and no pair most people fold on J 8 4. The card looks worse than it is."
    },
    {
     "q": "How many different cards can come on the turn, from what you see?",
     "options": [
      "52",
      "47",
      "45"
     ],
     "answer": 1,
     "why": "You see your 2 cards and 3 on the board. 52 − 5 = 47."
    }
   ]
  },
  {
   "id": "tc-second-bet",
   "title": "The second bet",
   "summary": "Who bets again after a call, and why",
   "minutes": 8,
   "goals": [
    "Bet again with the right hands",
    "Work out a bet with 2 ways to win",
    "Stop when the player never folds"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You bet the flop and they called. Many people stop here unless they are strong. That makes them easy to read, and it leaves chips on the table."
    },
    {
     "t": "p",
     "text": "The second bet does 3 jobs at once. Weaker pairs pay you. Draws pay for their last card. And about half of all the hands that came along on the flop leave when you bet two thirds of the pot."
    },
    {
     "t": "table",
     "head": [
      "Your hand on Ks 9h 4d 3c",
      "Your move",
      "Why"
     ],
     "rows": [
      [
       "K Q",
       "Bet 5bb",
       "Weaker pairs pay, and you win 87%"
      ],
      [
       "K T",
       "Check or bet 5bb",
       "It comes out even, better kings call more often"
      ],
      [
       "9 8",
       "Check",
       "The hand in the middle"
      ],
      [
       "A T",
       "Check",
       "The ace wins some pots for free"
      ],
      [
       "Q J",
       "Bet 7bb",
       "4 tens make a straight, and half their hands fold"
      ],
      [
       "7 6",
       "Bet 7bb",
       "It wins no other way"
      ]
     ],
     "caption": "The pot is 9.5bb. You raised from the BTN and the BB called 2bb on the flop."
    },
    {
     "t": "widget",
     "id": "bet-sizes",
     "hero": [
      "Kd",
      "Qd"
     ],
     "seat": "BTN",
     "board": [
      "Ks",
      "9h",
      "4d",
      "3c"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k",
     "hands": [
      [
       "Kd",
       "Qd"
      ],
      [
       "9d",
       "8d"
      ],
      [
       "Qd",
       "Jd"
      ],
      [
       "7c",
       "6c"
      ]
     ],
     "view": "fold"
    },
    {
     "t": "formula",
     "name": "A bet with 2 ways to win",
     "expr": "(they fold × pot) + (they call × what is left for you)",
     "lines": [
      "QJ bets 7bb into 9.5bb. Half their hands fold: 50% × 9.5bb = 4.75bb",
      "They call, and you win 18% of 23.5bb for your 7bb: 50% × (4.25bb − 7bb) = −1.4bb",
      "Together about 3.3bb. A check wins 27% of 9.5bb, about 2.6bb"
     ]
    },
    {
     "t": "spot",
     "id": "tc-spot-qj",
     "title": "A gutshot and nothing else",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 9.5,
     "toCall": 0,
     "hero": [
      "Qd",
      "Jd"
     ],
     "board": [
      "Ks",
      "9h",
      "4d",
      "3c"
     ],
     "story": "You raised to 2.5bb and the BB called. They called your 2bb on the flop. The fourth card is a 3, and the BB checks.",
     "options": [
      {
       "label": "Bet 7bb",
       "grade": "best",
       "why": "About half their hands fold at once. When they call, 4 tens still give you the best straight."
      },
      {
       "label": "Bet 3bb",
       "grade": "mistake",
       "why": "Only about 1 hand in 6 folds to a third of the pot. You pay for nothing."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "You see the last card for free, but you give up all the pots that a bet wins right now."
      }
     ],
     "lesson": "tc-second-bet"
    },
    {
     "t": "h",
     "text": "The person decides"
    },
    {
     "t": "spot",
     "id": "tc-spot-careful",
     "title": "Somebody careful called once",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 9.5,
     "toCall": 0,
     "hero": [
      "7c",
      "6c"
     ],
     "board": [
      "Ks",
      "9h",
      "4d",
      "3c"
     ],
     "story": "You raised to 2.5bb and the BB called, a careful player who only stays with something real. They called 2bb on the flop. The fourth card is a 3, and they check.",
     "options": [
      {
       "label": "Check",
       "grade": "mistake",
       "why": "You have nothing, and this player folds to pressure. Giving up here costs about 4bb."
      },
      {
       "label": "Bet 5bb",
       "grade": "ok",
       "why": "It works about 3 times in 4. A bit more would work even better."
      },
      {
       "label": "Bet 9bb",
       "grade": "best",
       "why": "Careful players call once with a pair and then get scared. About 9 in 10 hands fold to a bet of the pot."
      }
     ],
     "lesson": "tc-second-bet"
    },
    {
     "t": "spot",
     "id": "tc-spot-caller",
     "title": "Somebody who calls a lot",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 9.5,
     "toCall": 0,
     "hero": [
      "Qd",
      "Jd"
     ],
     "board": [
      "Ks",
      "9h",
      "4d",
      "3c"
     ],
     "story": "The same cards as before, but the BB calls nearly everything tonight. They called 2bb on the flop and check the 3.",
     "options": [
      {
       "label": "Bet 9bb",
       "grade": "ok",
       "why": "About half fold even here, but the rest never lets go again. It earns no more than a check."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "You still beat nobody who calls. Take the free card, and bet when the ten comes. This player will pay."
      },
      {
       "label": "All-in for 95.5bb",
       "grade": "mistake",
       "why": "Somebody who calls a lot calls this too, and you win only 1 time in 7."
      }
     ],
     "lesson": "tc-second-bet"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "One bet and done",
     "text": "If you bet every flop, but the turn only with good hands, everybody who watches you calls once and waits. Mix a few draws and a few lost hands into your second bets."
    }
   ],
   "check": [
    {
     "q": "You bet the flop with nothing and got called. When do you bet again?",
     "options": [
      "Always, or the first bet was wasted",
      "When enough hands fold, or when a card can still save you",
      "Never, a call means strength"
     ],
     "answer": 1,
     "why": "The first bet is gone either way. The second one has to earn its own money, by folds or by a draw."
    },
    {
     "q": "QJ bets 7bb into 9.5bb and half the hands fold. How much does the fold part earn on average?",
     "options": [
      "4.75bb",
      "7bb",
      "9.5bb"
     ],
     "answer": 0,
     "why": "You win the 9.5bb in half of the cases: 50% × 9.5bb = 4.75bb. What happens after a call is counted separately."
    },
    {
     "q": "Which hand checks on Ks 9h 4d 3c?",
     "options": [
      "K Q",
      "7 6",
      "9 8"
     ],
     "answer": 2,
     "why": "98 beats what would fold and loses to most of what would call. KQ gets paid, and 76 wins no other way."
    },
    {
     "q": "Your opponent calls nearly everything. What happens to your second bets?",
     "options": [
      "More with good hands, fewer with nothing",
      "Fewer with all hands",
      "More with everything"
     ],
     "answer": 0,
     "why": "Good hands get paid more often, so bet them bigger. Bluffs need a fold, and this player does not fold."
    }
   ]
  },
  {
   "id": "tc-they-bet-again",
   "title": "They bet again",
   "summary": "A pair against the second bet",
   "minutes": 8,
   "goals": [
    "Know what a second bet stands for",
    "Call or fold by player and by card",
    "Think about the last card before you call"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "They bet the flop and you called with a pair. Now they bet again, and it is more. Here chips get lost slowly: some people fold too much, others pay everybody."
    },
    {
     "t": "formula",
     "name": "The price",
     "expr": "call / (pot + call)",
     "lines": [
      "The pot was 9.5bb and they bet 6.5bb, so 16bb are in the middle",
      "6.5 / (16 + 6.5) = 29%"
     ]
    },
    {
     "t": "table",
     "head": [
      "Who bets a second time",
      "Nothing or a draw",
      "One good pair or better"
     ],
     "rows": [
      [
       "Somebody wild",
       "43%",
       "44%"
      ],
      [
       "Somebody who thinks",
       "27%",
       "60%"
      ],
      [
       "A steady player",
       "22%",
       "71%"
      ],
      [
       "Somebody who calls a lot",
       "8%",
       "84%"
      ],
      [
       "Somebody careful",
       "1%",
       "96%"
      ]
     ],
     "caption": "Counted in 72,000 hands of the school's players. The rest are weaker pairs."
    },
    {
     "t": "p",
     "text": "That is the average over all boards. In front of you lies one board, and you know your own cards. Step through this hand and watch how much of it is still nothing when the second bet comes."
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "9c",
      "8c"
     ],
     "seat": "BB",
     "board": [
      "Kd",
      "9s",
      "4s",
      "6h"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6.5",
     "notes": [
      "Half of all hands get raised from the BTN. That is a lot, and you may defend against it.",
      "A small bet on the flop. More than half of the hands behind it are nothing yet.",
      "The bigger bet. Some give up here, and you see it in the squares. But draws and plain courage are still in there."
     ]
    },
    {
     "t": "p",
     "text": "Your nines win about 45% against that, and you need 29%. So you call, even though most of what beats you is still there. Fold here every time, and people who think will simply bet twice at you with anything."
    },
    {
     "t": "spot",
     "id": "tc-spot-nines-call",
     "title": "The second bet of a thinker",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 16,
     "toCall": 6.5,
     "hero": [
      "9c",
      "8c"
     ],
     "board": [
      "Kd",
      "9s",
      "4s",
      "6h"
     ],
     "story": "The BTN raised to 2.5bb and you called with 98. You called 2bb on the flop. The fourth card is a 6, you check and they bet 6.5bb. This player thinks.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You win about 45% of the time and need 29%. A fold here costs about 3.5bb each time."
      },
      {
       "label": "Call 6.5bb",
       "grade": "best",
       "why": "Flush draws, straight draws and plain bluffs are all in there. Your pair beats them."
      },
      {
       "label": "Raise to 20bb",
       "grade": "mistake",
       "why": "Worse hands mostly fold, and kings call. A pair in the middle wants a small pot."
      }
     ],
     "lesson": "tc-they-bet-again"
    },
    {
     "t": "spot",
     "id": "tc-spot-nines-fold",
     "title": "The second bet of a careful player",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 16,
     "toCall": 6.5,
     "hero": [
      "9c",
      "8c"
     ],
     "board": [
      "Kd",
      "9s",
      "4s",
      "6h"
     ],
     "story": "The same cards and the same bets, but the BTN is somebody careful. They raise only good hands and have not shown a bluff tonight.",
     "options": [
      {
       "label": "Call 6.5bb",
       "grade": "mistake",
       "why": "They bet twice with a good pair or more, nearly always. You win about 1 time in 10."
      },
      {
       "label": "Raise to 20bb",
       "grade": "ok",
       "why": "A brave idea. They fold more often than you think, but a plain fold is just as good and much calmer."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "Nothing says bluff here. The price is good, and your chance is a lot worse."
      }
     ],
     "lesson": "tc-they-bet-again"
    },
    {
     "t": "h",
     "text": "Which pair lets go first"
    },
    {
     "t": "p",
     "text": "A new card higher than your pair takes away chances. With 9c 8c and an ace on the turn you win about 33%, which is just enough. A smaller pair like 7h 7d on Kd 9s 4s Jc wins about 17%. Now the jacks beat it too, and the draws that bet have more ways to get there."
    },
    {
     "t": "spot",
     "id": "tc-spot-sevens",
     "title": "Two cards above your pair",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 16,
     "toCall": 6.5,
     "hero": [
      "7h",
      "7d"
     ],
     "board": [
      "Kd",
      "9s",
      "4s",
      "Jc"
     ],
     "story": "The BTN raised to 2.5bb and you called with 2 sevens. You called 2bb on the flop. A jack comes, you check and they bet 6.5bb.",
     "options": [
      {
       "label": "Call 6.5bb",
       "grade": "mistake",
       "why": "You need 29% and win about 17%. Nearly every card on the last street makes it worse."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "The first call was fine. Now kings, nines and jacks beat you, and only 2 sevens help."
      },
      {
       "label": "Raise to 20bb",
       "grade": "mistake",
       "why": "They bet a board that fits them well. Only about 1 hand in 6 folds."
      }
     ],
     "lesson": "tc-they-bet-again"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "One street further",
     "text": "Before you call, name the cards on which you give up. If that is half the deck, your call was only half as good as it looked."
    }
   ],
   "check": [
    {
     "q": "9.5bb are in the pot and they bet 6.5bb. How often must your call win?",
     "options": [
      "41%",
      "29%",
      "68%"
     ],
     "answer": 1,
     "why": "You pay 6.5bb and the pot becomes 22.5bb. 6.5 / 22.5 = 29%."
    },
    {
     "q": "Whose second bet is nothing or a draw most often?",
     "options": [
      "Somebody careful",
      "Somebody who calls a lot",
      "Somebody wild"
     ],
     "answer": 2,
     "why": "43 of 100 second bets of the wild players were nothing or a draw, and only about 1 of 100 of the careful ones."
    },
    {
     "q": "You called on the flop with a pair of sevens. The turn brings a jack, and they bet again. Why fold now?",
     "options": [
      "One more card beats you, and you hardly ever improve",
      "A second bet is never a bluff",
      "You already lost those chips"
     ],
     "answer": 0,
     "why": "Your chance falls with each higher card. The chips from the flop belong to the pot and do not count any more."
    },
    {
     "q": "What happens if you fold every pair in the middle to a second bet?",
     "options": [
      "You save a lot of chips in the long run",
      "People who think will bet twice at you with anything",
      "Nothing, everybody does it"
     ],
     "answer": 1,
     "why": "Whoever notices it needs no hand against you any more. Some of these pairs have to call."
    }
   ]
  },
  {
   "id": "tc-one-card",
   "title": "One card to come",
   "summary": "What a draw is worth on the turn",
   "minutes": 8,
   "goals": [
    "Know the chance with 1 card to come",
    "Count what the last card has to bring in",
    "Choose between a call, a fold and a bet"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "On the flop your draw had 2 cards to come. Now there is only 1. Your chance is about half of what it was, and the bet you face is usually bigger."
    },
    {
     "t": "table",
     "head": [
      "Your draw",
      "You hit",
      "You can call a bet of"
     ],
     "rows": [
      [
       "Gutshot, 4 outs",
       "9%",
       "A tenth of the pot"
      ],
      [
       "Open straight draw, 8 outs",
       "17%",
       "A quarter of the pot"
      ],
      [
       "Flush draw, 9 outs",
       "20%",
       "A third of the pot"
      ],
      [
       "Flush and open straight draw, 15 outs",
       "33%",
       "Nearly the whole pot"
      ]
     ],
     "caption": "By price alone. The chance is outs / 46, because you know 6 cards."
    },
    {
     "t": "p",
     "text": "Most bets on the turn are bigger than that. So a plain draw needs help from somewhere: more chips on the last card, a pair that also wins, or a player who folds."
    },
    {
     "t": "formula",
     "name": "What the last card has to bring",
     "expr": "call / chance − pot after your call",
     "lines": [
      "They bet 6.5bb into 9.5bb, and you have a flush draw with 19.6%",
      "6.5bb / 19.6% = 33bb must be in the pot when you hit",
      "After your call it holds 22.5bb, so about 10.5bb have to come later"
     ]
    },
    {
     "t": "p",
     "text": "Is that likely? They have bet twice, so they often have something that pays. But a third spade is easy to see, and many people slow down then. A straight that uses both of your cards is hidden better and gets paid more often."
    },
    {
     "t": "widget",
     "id": "next-card",
     "hero": [
      "As",
      "5s"
     ],
     "seat": "BB",
     "board": [
      "Kd",
      "9s",
      "4s",
      "2c"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6.5, BB c"
    },
    {
     "t": "p",
     "text": "This draw is much better than its 9 spades. An ace often wins too, a 3 makes a straight, and against a missed draw ace high is already good. All together it wins about half of the time against somebody who thinks."
    },
    {
     "t": "spot",
     "id": "tc-spot-ace-draw",
     "title": "The best flush draw",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 16,
     "toCall": 6.5,
     "hero": [
      "As",
      "5s"
     ],
     "board": [
      "Kd",
      "9s",
      "4s",
      "2c"
     ],
     "story": "The BTN raised to 2.5bb and you called with A5 suited. You called 2bb on the flop. The fourth card is a 2, you check and they bet 6.5bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You win about half of the time and need 29%. That fold costs about 6bb."
      },
      {
       "label": "Call 6.5bb",
       "grade": "best",
       "why": "9 spades, 3 aces and the threes help you, and ace high beats their missed draws."
      },
      {
       "label": "Raise to 20bb",
       "grade": "mistake",
       "why": "Only about 4 in 10 hands fold, and the ones that stay are ahead. Your call is worth more than that."
      }
     ],
     "lesson": "tc-one-card"
    },
    {
     "t": "spot",
     "id": "tc-spot-small-draw",
     "title": "A small flush draw, a big bet",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "CO",
     "stack": 100,
     "pot": 19,
     "toCall": 9.5,
     "hero": [
      "8s",
      "7s"
     ],
     "board": [
      "Kd",
      "9s",
      "4s",
      "2c"
     ],
     "story": "The CO is a careful player. They raised to 2.5bb and bet 2bb on the flop, and you called with your draw. The fourth card is a 2, you check and they bet the whole pot, 9.5bb.",
     "options": [
      {
       "label": "Raise to 28bb",
       "grade": "mistake",
       "why": "Somebody careful who bets the pot has a hand they like. Most of the time they do not fold."
      },
      {
       "label": "Call 9.5bb",
       "grade": "ok",
       "why": "You hit about 1 time in 5 and need 1 in 3. It is only close because they pay you when a spade comes."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "9 outs with 1 card to come are 20%. A bet of the full pot asks for 33%."
      }
     ],
     "lesson": "tc-one-card"
    },
    {
     "t": "h",
     "text": "Bet it yourself"
    },
    {
     "t": "p",
     "text": "When it is checked to you, a draw is a good hand to bet. You win when they fold and you win when you hit. When they bet first it is harder, because they have shown strength twice, and a raise puts a lot of chips in with 1 card to come."
    },
    {
     "t": "spot",
     "id": "tc-spot-draw-bets",
     "title": "Checked to your draw",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 10.5,
     "toCall": 0,
     "hero": [
      "6h",
      "5h"
     ],
     "board": [
      "Kh",
      "8h",
      "4c",
      "Qs"
     ],
     "story": "You raised to 2.5bb with 65 suited and the BB called. They called 2.5bb on the flop. A queen comes, and the BB checks.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "A free card is nice, but six high wins nothing on its own. You give up the folds."
      },
      {
       "label": "Bet 3bb",
       "grade": "mistake",
       "why": "Only about 1 hand in 7 folds to such a small bet, and that is too few."
      },
      {
       "label": "Bet 6bb",
       "grade": "best",
       "why": "The queen helps your story, and more than 4 in 10 hands fold. If they call, 9 hearts and 3 sevens are still left."
      }
     ],
     "lesson": "tc-one-card"
    }
   ],
   "check": [
    {
     "q": "You have 9 outs and 1 card to come. How often do you hit?",
     "options": [
      "About 35%",
      "About 20%",
      "About 9%"
     ],
     "answer": 1,
     "why": "9 of 46 unknown cards help you: 9 / 46 = 19.6%. The 35% were for 2 cards."
    },
    {
     "q": "They bet half the pot. You have 8 outs and nothing else. What does the price say?",
     "options": [
      "Call, you need 17%",
      "Fold, you need 25% and have 17%",
      "It is exactly even"
     ],
     "answer": 1,
     "why": "Half the pot asks for 25%. 8 outs give 17%, so the rest has to come from the last card, or you fold."
    },
    {
     "q": "A call of 10bb with a 20% chance. The pot after your call is 35bb. How much has to come later?",
     "options": [
      "15bb",
      "25bb",
      "5bb"
     ],
     "answer": 0,
     "why": "10bb / 20% = 50bb must be there when you hit. 50 − 35 = 15bb."
    },
    {
     "q": "Which draw gets paid more often when it hits?",
     "options": [
      "A flush, because it is stronger",
      "A straight that uses both of your cards",
      "Both get paid equally"
     ],
     "answer": 1,
     "why": "Everybody sees 3 cards of a suit on the board. A straight with 2 of your cards is easy to miss."
    }
   ]
  },
  {
   "id": "tc-raised",
   "title": "Raised on the turn",
   "summary": "A good pair in a pot that grows fast",
   "minutes": 8,
   "goals": [
    "Know what a raise on the turn can be",
    "Count both prices, now and on the last card",
    "Find the draws that raise back"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You bet the fourth card with a good pair, and now they raise. The pot is suddenly big, and the last card can make it bigger still. Take your time here."
    },
    {
     "t": "table",
     "head": [
      "A raise on the turn is",
      "Somebody who thinks",
      "A steady player",
      "Somebody wild"
     ],
     "rows": [
      [
       "Nothing or a draw",
       "12%",
       "25%",
       "38%"
      ],
      [
       "A weaker pair",
       "4%",
       "4%",
       "11%"
      ],
      [
       "One good pair",
       "30%",
       "13%",
       "15%"
      ],
      [
       "2 pair or better",
       "55%",
       "58%",
       "36%"
      ]
     ],
     "caption": "Counted in 72,000 hands on all kinds of boards."
    },
    {
     "t": "p",
     "text": "More than half of these raises beat one pair. That sounds like a fold. But look at the price first, because they make you a good offer."
    },
    {
     "t": "formula",
     "name": "The price",
     "expr": "call / (pot + call)",
     "lines": [
      "You bet 6.5bb and they raise to 20bb, so 36bb are in the middle",
      "13.5 / (36 + 13.5) = 27%"
     ]
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "As",
      "Kd"
     ],
     "seat": "BTN",
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6.5, BB r20",
     "notes": [
      "They only called before the flop. AA, KK and AK are mostly gone.",
      "A call on the flop. Many hands are left, and few of them are strong.",
      "Now the raise. The strong hands do it nearly always, some weaker kings do it, and a few draws and small pairs too."
     ]
    },
    {
     "t": "p",
     "text": "On this board hardly anything made 2 pair, and no flush draw is possible. So AK wins about 65% here. On a wet board the same raise hits you harder: with Kh 9h 6c 8c it is about 43%. Both are calls, and none of them is a reason to raise again."
    },
    {
     "t": "spot",
     "id": "tc-spot-ak-raise",
     "title": "Top pair, best kicker, raised",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 36,
     "toCall": 13.5,
     "hero": [
      "As",
      "Kd"
     ],
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d"
     ],
     "story": "You raised to 2.5bb and the BB called. They called 2bb on the flop. On the turn they check, you bet 6.5bb and they raise to 20bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You need 27% and win about 65%. A fold costs more than 20bb here."
      },
      {
       "label": "Call 13.5bb",
       "grade": "best",
       "why": "Weaker kings and bluffs stay in, and you see what they do on the last card."
      },
      {
       "label": "All-in for 95.5bb",
       "grade": "mistake",
       "why": "About 3 in 4 hands fold, all the ones you beat. What calls is nearly always ahead."
      }
     ],
     "lesson": "tc-raised"
    },
    {
     "t": "h",
     "text": "The second price"
    },
    {
     "t": "p",
     "text": "A call now is only the first half. On the last card they often bet again, for example 33bb into 49.5bb. When a small card falls, AK still wins about 33% and needs 29%, so it can just call again. KT wins about 13% then and has to fold. Know before you call how far your hand goes."
    },
    {
     "t": "spot",
     "id": "tc-spot-gutshot-raised",
     "title": "A thin draw against a raise",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 36,
     "toCall": 13.5,
     "hero": [
      "Qs",
      "Js"
     ],
     "board": [
      "Kh",
      "8s",
      "5c",
      "9d"
     ],
     "story": "You raised to 2.5bb and the BB called. They called 2bb on the flop. The 9 gives you a gutshot, you bet 6.5bb and they raise to 20bb.",
     "options": [
      {
       "label": "Call 13.5bb",
       "grade": "mistake",
       "why": "4 tens are 9%, and you need 27%. Not even a big pot on the last card makes up for that."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "Your bet had 2 ways to win. One of them is gone now, and the other one is thin."
      },
      {
       "label": "All-in for 95.5bb",
       "grade": "mistake",
       "why": "They have just raised. About 3 in 10 hands call, and against those you win almost never."
      }
     ],
     "lesson": "tc-raised"
    },
    {
     "t": "spot",
     "id": "tc-spot-nut-draw-raised",
     "title": "The best flush draw, raised",
     "format": "cash",
     "difficulty": 3,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 38.5,
     "toCall": 14,
     "hero": [
      "Ah",
      "Qh"
     ],
     "board": [
      "Kh",
      "8h",
      "5c",
      "2d"
     ],
     "story": "You raised to 2.5bb and the BB called. They called 2.5bb on the flop. On the turn you bet 7bb with your flush draw, and they raise to 21bb.",
     "options": [
      {
       "label": "Call 14bb",
       "grade": "ok",
       "why": "You win about 30% and need 27%. The call is fine, but it lets every weaker king see the last card."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "9 hearts and some aces are enough for this price."
      },
      {
       "label": "All-in for 95bb",
       "grade": "best",
       "why": "About 7 in 10 hands fold, because one pair is not enough for all their chips. When they call, you still win about 1 time in 4."
      }
     ],
     "lesson": "tc-raised"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "I have come this far",
     "text": "The chips in the pot are gone, whoever they came from. Look only at the price in front of you and at the next one."
    }
   ],
   "check": [
    {
     "q": "They raise your 6.5bb bet to 20bb, and 36bb are in the middle. How often must a call win?",
     "options": [
      "27%",
      "37%",
      "55%"
     ],
     "answer": 0,
     "why": "You add 13.5bb and the pot becomes 49.5bb. 13.5 / 49.5 = 27%."
    },
    {
     "q": "Why is the raise on Kh 8s 5c 2d easier to call than on Kh 9h 6c 8c?",
     "options": [
      "The kings are worth more there",
      "Fewer hands made 2 pair, a straight or a flush",
      "People bluff only on dry boards"
     ],
     "answer": 1,
     "why": "On the dry board most of their hands are single pairs. On the wet one a lot of draws got there."
    },
    {
     "q": "You call a raise on the turn with a weaker king. What should you know already?",
     "options": [
      "That you fold to another big bet on the last card",
      "That you will raise on the last card",
      "That you never fold a king"
     ],
     "answer": 0,
     "why": "The weaker king is good enough for the first price. For the second one it beats too few hands."
    },
    {
     "q": "Why can the best flush draw move all-in over a raise, but a gutshot cannot?",
     "options": [
      "The flush draw looks stronger",
      "A gutshot can never win",
      "When they call, the flush draw still wins about 1 time in 4"
     ],
     "answer": 2,
     "why": "Both need folds. The flush draw has a second way to win when the folds do not come."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "tc-x-paired",
   "title": "The board pairs",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 9.5,
   "toCall": 0,
   "hero": [
    "7c",
    "6c"
   ],
   "board": [
    "Ks",
    "9h",
    "4d",
    "9c"
   ],
   "story": "You raised to 2.5bb with 76 suited and the BB called. They called 2bb on the flop. A second 9 comes, and the BB checks.",
   "options": [
    {
     "label": "Bet 5bb",
     "grade": "best",
     "why": "More than half their hands fold to half the pot. Small pairs hate this card, and you have nothing to lose."
    },
    {
     "label": "Bet 24bb",
     "grade": "mistake",
     "why": "2.5 times the pot folds out only a few hands more, and everybody with a 9 calls."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "Seven high wins about 1 pot in 10. A small second bet earns more."
    }
   ],
   "lesson": "tc-next-card"
  },
  {
   "id": "tc-x-ace-close",
   "title": "A pair of nines and an ace",
   "format": "cash",
   "difficulty": 3,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 16,
   "toCall": 6.5,
   "hero": [
    "9c",
    "8c"
   ],
   "board": [
    "Kd",
    "9s",
    "4s",
    "Ac"
   ],
   "story": "The BTN raised to 2.5bb and you called with 98. You called 2bb on the flop. An ace comes, you check and they bet 6.5bb. This player thinks and knows that the ace looks good for them.",
   "options": [
    {
     "label": "Fold",
     "grade": "ok",
     "why": "It is close. You save yourself a hard decision on the last card."
    },
    {
     "label": "Call 6.5bb",
     "grade": "best",
     "why": "You need 29% and win about 33%. They also bet this ace with hands that missed."
    },
    {
     "label": "Raise to 20bb",
     "grade": "mistake",
     "why": "A raise folds out the bluffs you beat. Aces and kings stay."
    }
   ],
   "lesson": "tc-they-bet-again"
  },
  {
   "id": "tc-x-straight",
   "title": "A hidden straight",
   "format": "cash",
   "difficulty": 1,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 16,
   "toCall": 6.5,
   "hero": [
    "Jh",
    "Td"
   ],
   "board": [
    "Kd",
    "9s",
    "4s",
    "Qc"
   ],
   "story": "The BTN raised to 2.5bb and you called with JT. You called 2bb on the flop with your straight draw. The queen gives you the straight, you check and they bet 6.5bb.",
   "options": [
    {
     "label": "Call 6.5bb",
     "grade": "mistake",
     "why": "A call lets the spades and the pairs see the last card cheaply. With this hand you want chips in now."
    },
    {
     "label": "Raise to 23bb",
     "grade": "best",
     "why": "Nobody expects a straight here. Kings, queens and flush draws pay, and only 1 in 4 hands folds."
    },
    {
     "label": "All-in for 95.5bb",
     "grade": "mistake",
     "why": "Most of their hands fold. A normal raise keeps the kings in."
    }
   ],
   "lesson": "tc-one-card"
  },
  {
   "id": "tc-x-combo",
   "title": "Fifteen cards that help",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 19.5,
   "toCall": 8,
   "hero": [
    "Js",
    "Ts"
   ],
   "board": [
    "9s",
    "8d",
    "3s",
    "2c"
   ],
   "story": "The BTN raised to 2.5bb and you called with JT suited. You called 3bb on the flop. You have a flush draw and an open straight draw, a 2 comes, you check and they bet 8bb.",
   "options": [
    {
     "label": "Call 8bb",
     "grade": "best",
     "why": "15 cards finish your hand, and a jack or a ten can win too. You need 29% and win about 45%."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "This is one of the best draws there is. A fold gives away more than 6bb."
    },
    {
     "label": "Raise to 24bb",
     "grade": "mistake",
     "why": "Only about 1 hand in 5 folds, because they have bet twice. Keep the price low and see the card."
    }
   ],
   "lesson": "tc-one-card"
  },
  {
   "id": "tc-x-kt-river",
   "title": "The second price",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 82.5,
   "toCall": 33,
   "hero": [
    "Kc",
    "Tc"
   ],
   "board": [
    "Kh",
    "8s",
    "5c",
    "2d",
    "3c"
   ],
   "story": "You bet the turn with KT, the BB raised to 20bb and you called. The last card is a 3. Now they bet 33bb into 49.5bb.",
   "options": [
    {
     "label": "Call 33bb",
     "grade": "mistake",
     "why": "You need 29% and win about 20%. Better kings and 2 pair are most of what is left."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "The first call was fine. A raise followed by a big bet is too much for a king with a ten."
    },
    {
     "label": "All-in for 75.5bb",
     "grade": "mistake",
     "why": "They have put in 55bb and will not let go. Only better hands call."
    }
   ],
   "lesson": "tc-raised"
  },
  {
   "id": "tc-x-ak-river",
   "title": "They raised, now they check",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 49.5,
   "toCall": 0,
   "hero": [
    "As",
    "Kd"
   ],
   "board": [
    "Kh",
    "8s",
    "5c",
    "2d",
    "3c"
   ],
   "story": "You bet the turn with AK, the BB raised to 20bb and you called. The last card is a 3, and now they check.",
   "options": [
    {
     "label": "Check",
     "grade": "ok",
     "why": "You win about 8 times in 10 and give up a bit more than 3bb."
    },
    {
     "label": "Bet 25bb",
     "grade": "best",
     "why": "A check after a raise is weakness. Weaker kings still pay half the pot."
    },
    {
     "label": "All-in for 75.5bb",
     "grade": "mistake",
     "why": "That folds out the weaker kings. What calls beats you 2 times in 3."
    }
   ],
   "lesson": "tc-raised"
  },
  {
   "id": "tc-x-ace-kq",
   "title": "An ace over your king",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 9.5,
   "toCall": 0,
   "hero": [
    "Kd",
    "Qd"
   ],
   "board": [
    "Ks",
    "9h",
    "4d",
    "Ac"
   ],
   "story": "You raised to 2.5bb with KQ and the BB called. They called 2bb on the flop. An ace comes, and the BB checks.",
   "options": [
    {
     "label": "Bet 5bb",
     "grade": "best",
     "why": "They rarely called K 9 4 with an ace. You still win about 3 times in 4, and nines and small pairs pay once more."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "Safe, but you let their draws and small pairs see the last card for free."
    },
    {
     "label": "Bet 24bb",
     "grade": "mistake",
     "why": "A bet of 2.5 pots only gets called by aces and better."
    }
   ],
   "lesson": "tc-next-card"
  },
  {
   "id": "tc-x-wild",
   "title": "The wild one bets again",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 16,
   "toCall": 6.5,
   "hero": [
    "9c",
    "8c"
   ],
   "board": [
    "Kd",
    "9s",
    "4s",
    "6h"
   ],
   "story": "The BTN bets and raises all evening, with anything. They raised to 2.5bb, bet 2bb on the flop and now 6.5bb on the turn. You called twice with 98 and checked.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You win more than half of the time and need 29%. Folding is what this player lives from."
    },
    {
     "label": "Call 6.5bb",
     "grade": "best",
     "why": "Let them keep betting. Their weak hands stay in, and you win about 55%."
    },
    {
     "label": "All-in for 95.5bb",
     "grade": "mistake",
     "why": "Everything worse folds. You wanted those bluffs to go on."
    }
   ],
   "lesson": "tc-they-bet-again"
  }
 ]
});
