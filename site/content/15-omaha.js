// Course 15: Omaha, card by card
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "omaha",
 "title": "Omaha, card by card",
 "level": "Game night",
 "tagline": "4 cards, big draws and the best hand there can be",
 "about": "The rules of Omaha take 5 minutes. Here you learn to play it: which 4 cards to raise, how to see the best possible hand, what a draw with 20 cards is worth, and when even the best hand of the moment is a fold.",
 "lessons": [
  {
   "id": "om-six-pairs",
   "title": "4 cards are 6 pairs",
   "summary": "See how good a starting hand really is",
   "minutes": 5,
   "goals": [
    "Look at 4 cards as 6 pairs of cards",
    "Find the card that works with none of the others",
    "Name the 3 things that make a hand good"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In Hold'em you have 2 cards. In Omaha you have 4, and any 2 of them can make your hand. So you play 6 hands at once. A good start is one where most of the 6 are worth something."
    },
    {
     "t": "cards",
     "label": "All 6 pairs work",
     "cards": [
      "As",
      "Ks",
      "Qh",
      "Jh"
     ],
     "caption": "A-K and Q-J each share a suit, and any 2 of the 4 can make a straight. Only about 2 or 3 of 100 hands are better."
    },
    {
     "t": "list",
     "items": [
      "**High pairs.** Aces are the best and kings come next. A low pair mostly makes a low 3 of a kind, and that loses to a higher one.",
      "**2 cards of one suit.** They can make a flush, and with the ace it is the best one.",
      "**Cards close together.** The closer they are, the more boards give you a straight."
     ]
    },
    {
     "t": "h",
     "text": "The card that fits nothing"
    },
    {
     "t": "p",
     "text": "Every card is part of 3 of your 6 pairs. So if one card works with none of the others, half of your hand is gone before the flop. J-10-9-8 with 2 suits is among the best 10 of 100 hands. Put a 2 in the place of the 8 and its suit, and 50 of 100 hands are better."
    },
    {
     "t": "widget",
     "id": "omaha-four",
     "hero": [
      "Jh",
      "Th",
      "9c",
      "2d"
     ]
    },
    {
     "t": "table",
     "head": [
      "Your 4 cards",
      "How often you get them"
     ],
     "rows": [
      [
       "2 suits, 2 cards each",
       "13 of 100 hands"
      ],
      [
       "One suit with 2 cards, the others alone",
       "58 of 100 hands"
      ],
      [
       "3 or 4 cards of one suit",
       "18 of 100 hands"
      ],
      [
       "4 different suits",
       "11 of 100 hands"
      ],
      [
       "A pair of aces",
       "1 of 40 hands"
      ]
     ],
     "caption": "Worked out from all 270,725 hands you can be dealt."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "3 of a kind in your hand",
     "text": "K-K-K-4 looks strong and is one of the worst hands there is. You may use 2 of the kings, and only one king is left that could help you. 3 cards of one suit have the same problem on a smaller scale."
    },
    {
     "t": "quiz",
     "q": "Which of these is the best start?",
     "options": [
      "K-K-7-2 in 4 suits",
      "J-10-9-8 with 2 suits",
      "K-K-K-4 in 3 suits"
     ],
     "answer": 1,
     "why": "About 10 of 100 hands are better than this J-10-9-8. For K-K-7-2 it is about 27, because the 7 and the 2 bring nothing. K-K-K-4 is near the very end of the list."
    }
   ],
   "check": [
    {
     "q": "How many pairs of cards are in a hand of 4?",
     "options": [
      "4",
      "6",
      "8"
     ],
     "answer": 1,
     "why": "Each of the 4 cards goes with 3 others. That counts every pair twice, so it is 4 × 3 / 2 = 6."
    },
    {
     "q": "One of your cards works with none of the others. How many of your 6 pairs are left?",
     "options": [
      "5",
      "4",
      "3"
     ],
     "answer": 2,
     "why": "The loose card is part of 3 pairs. The other 3 cards make the 3 pairs that are left."
    },
    {
     "q": "What do the ace and the 5 of hearts give you in one hand?",
     "options": [
      "A chance for the best flush",
      "A chance for a high pair of 5s",
      "Nothing, they are too far apart"
     ],
     "answer": 0,
     "why": "2 cards of one suit make a flush with 3 more on the table, and with the ace no other flush is higher."
    },
    {
     "q": "Why is 9-9-8-7 with 2 suits better than 9-9-5-2 in 4 suits?",
     "options": [
      "The pair is higher",
      "More of its 6 pairs work",
      "It is easier to fold"
     ],
     "answer": 1,
     "why": "The nines are the same. But 9-8, 9-7 and 8-7 make straights and the suits can make flushes, while the 5 and the 2 do next to nothing."
    }
   ]
  },
  {
   "id": "om-first-raise",
   "title": "Which hands to raise",
   "summary": "The same 4 cards from 5 seats",
   "minutes": 6,
   "goals": [
    "Raise the full pot when you are first",
    "Play more hands when fewer people act after you",
    "Know what to do when somebody has raised already"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Before the flop a full raise goes to 3.5 big blinds. Whether your cards are good enough for it depends on how many people can still act after you."
    },
    {
     "t": "table",
     "head": [
      "Your hand is",
      "Under the gun",
      "Cutoff",
      "Button"
     ],
     "rows": [
      [
       "Among the best 6 of 100",
       "+4bb",
       "+4bb",
       "+4bb"
      ],
      [
       "From 6 to 20",
       "+1.5bb",
       "+1.5bb",
       "+2bb"
      ],
      [
       "From 20 to 30",
       "+1bb",
       "+1.5bb",
       "+1.5bb"
      ],
      [
       "From 30 to 42",
       "+0.5bb",
       "+0.5bb",
       "+1bb"
      ],
      [
       "From 42 to 60",
       "0bb",
       "+0.5bb",
       "+0.5bb"
      ],
      [
       "One of the other 40",
       "−1bb",
       "0bb",
       "0bb"
      ]
     ],
     "caption": "What a full raise earns on average, when everybody before you folded. Counted by the school on 200,000 hands at a table of 6 with 100bb, and rounded to half a big blind."
    },
    {
     "t": "p",
     "text": "With the best 30 of 100 hands a raise earns something from every seat. After that the seat decides. From the button the next hands still earn 1 big blind. Under the gun they come out about even, and the weak ones lose. These are the numbers at the tables of this school. Where people often raise back, play fewer hands."
    },
    {
     "t": "widget",
     "id": "omaha-first",
     "hands": [
      [
       "As",
       "Ah",
       "Kd",
       "Ts"
      ],
      [
       "Jh",
       "Th",
       "9c",
       "8c"
      ],
      [
       "Kc",
       "Tc",
       "6h",
       "5h"
      ],
      [
       "Qc",
       "Jc",
       "7d",
       "7h"
      ],
      [
       "Kh",
       "Jd",
       "8h",
       "5c"
      ],
      [
       "Jd",
       "9s",
       "6h",
       "3c"
      ]
     ],
     "seat": "UTG"
    },
    {
     "t": "p",
     "text": "From the button you act last on the flop, the turn and the river. You see what everybody does before you put in a chip. In Omaha that is worth even more than in Hold'em, because the bets grow with the pot."
    },
    {
     "t": "h",
     "text": "Somebody raised before you"
    },
    {
     "t": "p",
     "text": "Now a call costs 3.5bb, and a second raise goes to 12bb. Nobody can tell you yet what the flop will be like, so ask 2 things: is the hand good, and do you act last?"
    },
    {
     "t": "table",
     "head": [
      "On the button",
      "A call",
      "A second raise"
     ],
     "rows": [
      [
       "The best 2 of 100",
       "+6.5bb",
       "+10.5bb"
      ],
      [
       "From 2 to 6",
       "+4bb",
       "+4bb"
      ],
      [
       "From 6 to 12",
       "+2.5bb",
       "0bb"
      ],
      [
       "From 12 to 30",
       "+1.5bb",
       "−1bb"
      ],
      [
       "From 30 to 60",
       "+1.5bb",
       "−2bb"
      ],
      [
       "One of the other 40",
       "0bb",
       "−3bb"
      ]
     ],
     "caption": "One player has raised to 3.5bb and nobody has called. 100bb each, rounded to half a big blind."
    },
    {
     "t": "p",
     "text": "A second raise is for the very best hands, and 7 of 10 of them are aces. With the other good hands call, as long as you act last. From the small blind you act first on every street, and there a call with an average hand earns nothing."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Qs",
      "Js",
      "Td",
      "9d"
     ],
     "seat": "BTN",
     "board": [],
     "moves": "CO p",
     "who": {
      "CO": "tag"
     },
     "why": "4 cards in a row with 2 suits are made for a flop with several people. A second raise makes the pot big before you know what you have, and it brings the aces into play.",
     "best": [
      "call"
     ]
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "As",
      "Ah",
      "Jd",
      "Ts"
     ],
     "seat": "BTN",
     "board": [],
     "moves": "CO p",
     "who": {
      "CO": "tag"
     },
     "why": "Aces with 2 cards that help them are the hand to raise again. Every chip that goes in now goes in while you are ahead.",
     "best": [
      "raise"
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Good, or gone",
     "text": "An average hand of 4 cards looks playable nearly every time. As a first raise it earns next to nothing, and it gets you into big pots with the second best hand. Fold it, and wait for cards that work together."
    }
   ],
   "check": [
    {
     "q": "About 40 of 100 hands are better than yours, and nobody has raised. From where is it a good raise?",
     "options": [
      "Under the gun",
      "From the button",
      "From nowhere"
     ],
     "answer": 1,
     "why": "From the button a raise earns about 1 big blind with it. Under the gun it comes out even, because 5 people can still have something better."
    },
    {
     "q": "Why can you raise more hands from the button?",
     "options": [
      "Your cards are better there",
      "Only the 2 blinds are left, and you act last after the flop",
      "The raise is smaller"
     ],
     "answer": 1,
     "why": "Fewer people can wake up with something good, and from the flop on you always see their moves first."
    },
    {
     "q": "How big is a full first raise?",
     "options": [
      "2 big blinds",
      "3.5 big blinds",
      "10 big blinds"
     ],
     "answer": 1,
     "why": "3 times the big blind and the half of the small blind: 3 × 1 + 0.5 = 3.5."
    },
    {
     "q": "A steady player raises and you hold J-10-9-8 with 2 suits on the button. What is good?",
     "options": [
      "Call",
      "Fold",
      "Raise again to scare them"
     ],
     "answer": 0,
     "why": "The hand plays well after the flop, and you act last. A second raise earns less with it, because the hands that go on against it are mostly the best pairs."
    }
   ]
  },
  {
   "id": "om-nuts",
   "title": "The best hand there can be",
   "summary": "Read the board before you read your cards",
   "minutes": 6,
   "goals": [
    "Find the best possible hand on any board",
    "Know how often somebody holds it",
    "Treat the second best hand with care"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The best hand that anybody can have on a board is called the nuts. In Omaha somebody holds it 4 times as often as in Hold'em. So look for it first, and then at your own cards."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Is there a pair on the table?",
       "text": "Then a full house or 4 of a kind is possible, and a flush or a straight can be beaten."
      },
      {
       "title": "Are there 3 cards of one suit?",
       "text": "Then a flush is possible. The best one belongs to whoever holds the highest card of that suit that is missing, and one more of the suit."
      },
      {
       "title": "Are there 3 cards within 5 ranks?",
       "text": "Then a straight is possible. The best one takes the highest 2 cards that fit."
      },
      {
       "title": "None of it?",
       "text": "Then a pair in the hand that matches the highest card on the table is the best: 3 of a kind."
      }
     ]
    },
    {
     "t": "widget",
     "id": "omaha-nuts",
     "board": [
      "Qd",
      "9h",
      "8c"
     ]
    },
    {
     "t": "p",
     "text": "Every new card can change the answer. On Q-9-8 the best hand is J-10. If a 2 comes, it stays that way. If a 9 comes, the straight is suddenly behind every full house and behind 4 nines."
    },
    {
     "t": "table",
     "head": [
      "Players in the hand",
      "Omaha",
      "Hold'em"
     ],
     "rows": [
      [
       "2",
       "5 of 100",
       "1 of 100"
      ],
      [
       "3",
       "8 of 100",
       "2 of 100"
      ],
      [
       "4",
       "10 of 100",
       "2 of 100"
      ],
      [
       "6",
       "14 of 100",
       "4 of 100"
      ]
     ],
     "caption": "How often at least one of them holds the best hand there can be after the last card, if everybody has any cards and stays in. Counted by the school on 60,000 boards."
    },
    {
     "t": "h",
     "text": "Second best costs the most"
    },
    {
     "t": "p",
     "text": "A hand that is far behind loses little, because you let it go. A hand that is nearly the best pays every bet and still loses. In Omaha that happens with small flushes, with the low end of a straight and with a low 3 of a kind."
    },
    {
     "t": "widget",
     "id": "omaha-crowd",
     "hero": [
      "9h",
      "8h",
      "Qd",
      "Js"
     ],
     "board": [
      "Th",
      "7h",
      "3h",
      "5s",
      "2c"
     ],
     "others": 3
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Ask before you pay",
     "text": "What is the best hand here? Do I have it? If not, how many better ones are there, and would this player bet them this way?"
    }
   ],
   "check": [
    {
     "q": "What is the best hand anybody can have here?",
     "board": [
      "Kh",
      "9h",
      "4h",
      "9c",
      "2s"
     ],
     "options": [
      "A flush with the ace",
      "4 nines",
      "Kings full of nines"
     ],
     "answer": 1,
     "why": "The board has a pair, so 9-9 makes 4 of a kind. It beats every flush and every full house."
    },
    {
     "q": "Which 2 cards make the best hand here?",
     "board": [
      "Qd",
      "Js",
      "8c",
      "3d"
     ],
     "options": [
      "Q-Q",
      "10-9",
      "K-10"
     ],
     "answer": 1,
     "why": "10-9 makes a straight from 8 to queen. K-10 would still need a 9 or an ace."
    },
    {
     "q": "You hold the ace of hearts and no other heart. What do you have?",
     "board": [
      "Kh",
      "Jh",
      "6h",
      "3h",
      "2c"
     ],
     "options": [
      "The best flush",
      "A flush, but a low one",
      "No flush at all"
     ],
     "answer": 2,
     "why": "A flush takes 2 hearts from your hand. With one you have none, however many hearts lie on the table."
    },
    {
     "q": "Which hand loses the most chips over time?",
     "options": [
      "The best one",
      "The second best one",
      "The worst one"
     ],
     "answer": 1,
     "why": "The worst hand is folded early. The second best is good enough to pay and loses when it matters."
    }
   ]
  },
  {
   "id": "om-big-draws",
   "title": "Draws with 20 cards",
   "summary": "Count a wrap, and count the good cards twice",
   "minutes": 6,
   "goals": [
    "Spot a wrap on the flop",
    "Turn the number of cards into a chance",
    "Know which of them give you the best hand"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In Hold'em a good straight draw has 8 cards that help. With 4 cards of your own there can be 20. Then the draw can be ahead of the hand it is chasing."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Wrap",
       "def": "A straight draw in Omaha with more than 8 cards that help. 3 or 4 of your cards lie around 2 cards of the flop."
      }
     ]
    },
    {
     "t": "cards",
     "label": "A wrap on a flop of 9-8-2",
     "cards": [
      "Js",
      "Td",
      "7c",
      "6h"
     ],
     "caption": "Every queen, jack, 10, 7, 6 and 5 makes a straight here. That is 20 cards out of the 45 you have not seen."
    },
    {
     "t": "widget",
     "id": "omaha-outs",
     "hero": [
      "Qh",
      "Jd",
      "Tc",
      "4s"
     ],
     "board": [
      "9d",
      "8c",
      "2h"
     ]
    },
    {
     "t": "table",
     "head": [
      "Cards that help",
      "On the next card",
      "With 2 to come"
     ],
     "rows": [
      [
       "8",
       "18%",
       "33%"
      ],
      [
       "9",
       "20%",
       "36%"
      ],
      [
       "13",
       "29%",
       "50%"
      ],
      [
       "17",
       "38%",
       "62%"
      ],
      [
       "20",
       "44%",
       "70%"
      ]
     ],
     "caption": "After the flop 45 cards are unseen: 52 without your 4 and the 3 on the table."
    },
    {
     "t": "p",
     "text": "Take J-10-7-6 on 9-8-2 against 3 nines, the best hand of the moment. If all the chips go in, the draw wins 54 times out of 100. The nines have the better hand and are still a little behind."
    },
    {
     "t": "h",
     "text": "Which cards are really good?"
    },
    {
     "t": "p",
     "text": "After a jack or a 10 you have a straight too, but somebody with Q-10 or Q-J has a higher one. That leaves 14 of the 20 cards that give you the best hand. With 7-6-5-4 on the same flop 13 cards help, and only 3 of them give you the best straight."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Js",
      "Td",
      "7c",
      "6h"
     ],
     "seat": "BTN",
     "board": [
      "9d",
      "8c",
      "2h"
     ],
     "moves": "CO p, BTN c, CO p",
     "who": {
      "CO": "tag"
     },
     "why": "A big draw wants to raise. Sometimes everybody folds, and when they stay you still win more than half of the time.",
     "best": [
      "raise"
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The low end",
     "text": "A wrap below the cards on the table makes the low straights. You hit often, and then you pay off somebody with the high one. Count only the cards that give you the best hand, and let the rest be a bonus."
    }
   ],
   "check": [
    {
     "q": "13 cards help you on the flop. How often does one of them come if you see both cards?",
     "options": [
      "About 3 times in 10",
      "About 5 times in 10",
      "About 8 times in 10"
     ],
     "answer": 1,
     "why": "On the next card it is 29%, and with 2 cards to come 50%."
    },
    {
     "q": "The flop is 9-8-2. Which hand has the better draw?",
     "options": [
      "Q-J-10-4",
      "7-6-5-4"
     ],
     "answer": 0,
     "why": "Both have 13 cards that make a straight. With Q-J-10 all 13 give the best one. With 7-6-5-4 only 3 do."
    },
    {
     "q": "All the chips go in on 9-8-2: J-10-7-6 against 3 nines. Who is ahead?",
     "options": [
      "The nines, by a lot",
      "The draw, by a little",
      "The draw, by a lot"
     ],
     "answer": 1,
     "why": "The draw wins 54 times out of 100. The nines win the rest, often because the board pairs."
    },
    {
     "q": "What makes a draw in Omaha really strong?",
     "options": [
      "Many cards that give you the best hand",
      "Many cards that give you any straight",
      "High cards in your hand"
     ],
     "answer": 0,
     "why": "A straight or a flush that is only second best costs chips when it comes."
    }
   ]
  },
  {
   "id": "om-sets",
   "title": "2 pair and 3 of a kind",
   "summary": "Best on the flop, and at the end?",
   "minutes": 6,
   "goals": [
    "Know how long a good flop stays good",
    "See the second life of 3 of a kind",
    "Let 2 pair go when the board gets dangerous"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "2 pair on the flop is nearly always the best hand of the moment. But 2 more cards come, and every opponent has 6 pairs of cards that can use them."
    },
    {
     "t": "table",
     "head": [
      "Your hand on K-9-4",
      "Best now, against 3",
      "At the end, against 1",
      "At the end, against 3"
     ],
     "rows": [
      [
       "K-K: 3 kings",
       "100%",
       "90%",
       "74%"
      ],
      [
       "4-4: 3 fours",
       "89%",
       "83%",
       "59%"
      ],
      [
       "K-9: 2 pair",
       "91%",
       "78%",
       "50%"
      ],
      [
       "A-A: 1 pair",
       "54%",
       "61%",
       "27%"
      ]
     ],
     "caption": "The K, 9 and 4 have 3 different suits. The others hold any cards, and everybody stays to the end. Counted by the school on 40,000 boards each."
    },
    {
     "t": "p",
     "text": "On K-9-8 with 2 hearts more can go wrong. There 3 kings hold up 62 times out of 100 against 3 players, and K-9 only 42 times."
    },
    {
     "t": "h",
     "text": "When the board pairs"
    },
    {
     "t": "p",
     "text": "3 of a kind has a second life. When any card on the table comes twice, you have a full house or better. From the flop on that happens 1 time in 3. With 2 pair only 4 cards do it, and that is 1 time in 6."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "9s",
      "9d",
      "Ah",
      "4h"
     ],
     "seat": "BTN",
     "board": [
      "9h",
      "8c",
      "2s"
     ],
     "moves": "CO p, BTN c, CO p",
     "who": {
      "CO": "tag"
     },
     "why": "Now you have the best hand, and many draws are out there. Let them pay as much as they can.",
     "best": [
      "raise"
     ]
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "9s",
      "9d",
      "Ah",
      "4h"
     ],
     "seat": "BTN",
     "board": [
      "9h",
      "8c",
      "2s",
      "Td"
     ],
     "moves": "CO p, BTN c, CO p, BTN c, CO p",
     "who": {
      "CO": "tag"
     },
     "why": "The 10 brings straights, so a raise mostly gets called by better hands. But 10 cards still give you a full house, and that is enough for the price.",
     "best": [
      "call"
     ]
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Kd",
      "Qh",
      "9s",
      "8c"
     ],
     "seat": "BTN",
     "board": [
      "Kh",
      "Qd",
      "6s",
      "Jd"
     ],
     "moves": "CO p, BTN c, BB c, BB k, CO p, BTN c, BB c, BB k, CO p",
     "who": {
      "CO": "tag",
      "BB": "station"
     },
     "why": "It was the best hand on the flop. Now 2 people have paid a full bet, a steady player bets the pot again, and the jack made straights. 2 pair has only 4 cards that turn it into a full house.",
     "best": [
      "fold"
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Fast or not at all",
     "text": "Bet 2 pair and 3 of a kind on the flop, while you are ahead and the draws have to pay. When a bad card comes and somebody bets the pot, 3 of a kind can often go on. 2 pair mostly cannot."
    }
   ],
   "check": [
    {
     "q": "How often do 3 of a kind on the flop become a full house or better by the river?",
     "options": [
      "About 1 time in 3",
      "About 1 time in 6",
      "About 2 times in 3"
     ],
     "answer": 0,
     "why": "7 cards do it on the turn and 10 on the river. Together that is 35%."
    },
    {
     "q": "You have top 2 pair on a dry flop against 3 players who all stay. How often do you win?",
     "options": [
      "About 9 times in 10",
      "About 7 times in 10",
      "About 5 times in 10"
     ],
     "answer": 2,
     "why": "On K-9-4 it is 50%. You are ahead now 91 times out of 100, and then 2 cards come for 18 pairs of cards."
    },
    {
     "q": "Why is a low 3 of a kind dangerous in Omaha?",
     "options": [
      "It cannot become a full house",
      "Somebody can have a higher one",
      "It is hard to see"
     ],
     "answer": 1,
     "why": "Everybody has 6 pairs of cards, so a higher pair that hit the flop too is more common. When both fill up, the higher full house wins."
    },
    {
     "q": "The turn makes a straight possible and somebody bets the pot. Which hand can go on?",
     "options": [
      "2 pair",
      "3 of a kind",
      "Neither"
     ],
     "answer": 1,
     "why": "10 cards still give 3 of a kind a full house or better. 2 pair has only 4."
    }
   ]
  },
  {
   "id": "om-pot-bets",
   "title": "The pot sets the price",
   "summary": "3 full bets, and all the chips are in",
   "minutes": 5,
   "goals": [
    "See how fast the pot grows",
    "Know the price of a full bet",
    "Plan the hand before the first bet"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In pot-limit you cannot go all-in whenever you like. But each full bet makes the next one 3 times as big, and 3 of them are enough for 100 big blinds."
    },
    {
     "t": "table",
     "head": [
      "After the flop",
      "Full bet",
      "Pot after one call",
      "What you have left"
     ],
     "rows": [
      [
       "Flop",
       "7.5bb",
       "22.5bb",
       "89bb"
      ],
      [
       "Turn",
       "22.5bb",
       "67.5bb",
       "66.5bb"
      ],
      [
       "River",
       "66.5bb, all of it",
       "200.5bb",
       "0bb"
      ]
     ],
     "caption": "You started with 100bb. One raise to 3.5bb, one call from the big blind."
    },
    {
     "t": "p",
     "text": "So a call on the flop is more than a call for 7.5bb. It is the first of 3 steps, and each step costs 3 times as much as the one before. Decide on the flop how many of them your hand can go."
    },
    {
     "t": "widget",
     "id": "chip-plan",
     "pot": 7.5,
     "stack": 96.5,
     "bet": 100,
     "streets": 3
    },
    {
     "t": "formula",
     "name": "What a call has to win",
     "expr": "bet / (pot + 2 × bet)",
     "lines": [
      "A full bet: 10 / (10 + 20) = 1 time in 3",
      "A full raise over it, to 40: 30 more to win 60. 30 / 90 = 1 time in 3",
      "Half the pot: 5 / (10 + 10) = 1 time in 4"
     ]
    },
    {
     "t": "p",
     "text": "Every full bet and every full raise asks for the same: win 1 time in 3. The other side of it: a full bet with nothing has to make them fold 1 time in 2."
    },
    {
     "t": "h",
     "text": "After 2 raises"
    },
    {
     "t": "p",
     "text": "If the button raises again to 12bb and one player calls, 25.5bb are in the middle and 88bb are left. Now 2 full bets are enough. That is why a second raise before the flop needs a hand that is happy to go all the way."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "As",
      "Ks",
      "7d",
      "2c"
     ],
     "seat": "BB",
     "board": [
      "Qs",
      "9s",
      "4h"
     ],
     "moves": "CO p, BTN c, BB c",
     "who": {
      "CO": "tag",
      "BTN": "lag"
     },
     "why": "With 9 cards for a flush and little else, half the pot does the job. It lets worse hands pay for the pot you may win, and it costs less when no spade comes.",
     "best": [
      "bet"
     ]
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Say the next bet",
     "text": "Before you bet or call, say how big the next full bet will be. If you do not want to pay that one, think again about this one."
    }
   ],
   "check": [
    {
     "q": "The pot is 20bb and somebody bets 20bb. How often do you have to win for a call?",
     "options": [
      "1 time in 2",
      "1 time in 3",
      "1 time in 4"
     ],
     "answer": 1,
     "why": "20 / (20 + 40) = 1/3. That is the same for every full bet."
    },
    {
     "q": "The pot is 10bb. A full bet and one call on the flop, and the same on the turn. How big is the pot?",
     "options": [
      "30bb",
      "50bb",
      "90bb"
     ],
     "answer": 2,
     "why": "10 becomes 30 after the flop, and 30 becomes 90 after the turn. Each time it is 3 times as big."
    },
    {
     "q": "You bet the full pot with nothing. How often do they have to fold?",
     "options": [
      "1 time in 2",
      "1 time in 3",
      "2 times in 3"
     ],
     "answer": 0,
     "why": "You risk as much as you can win. So it has to work half of the time."
    },
    {
     "q": "Why is a second raise before the flop a big step?",
     "options": [
      "It is against the rules",
      "After it 2 full bets put all the chips in",
      "It shows your cards"
     ],
     "answer": 1,
     "why": "About 25bb are in the pot and 88bb behind. The first full bet makes the next one all-in."
    }
   ]
  },
  {
   "id": "om-crowd",
   "title": "Who bets, and how many",
   "summary": "The same hand can be a call or a fold",
   "minutes": 7,
   "goals": [
    "Know which hands win at the end in Omaha",
    "Ask who is betting before you pay",
    "Fold even the best hand when it can only get worse"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "With 2 opponents you face 12 pairs of cards, and with 3 of them 18. So look at 2 things before you put in chips: how many people are in, and what kind of people."
    },
    {
     "t": "table",
     "head": [
      "The winner had",
      "Omaha",
      "Hold'em",
      "Omaha, big pots"
     ],
     "rows": [
      [
       "1 pair or less",
       "7%",
       "39%",
       "2%"
      ],
      [
       "2 pair",
       "31%",
       "33%",
       "15%"
      ],
      [
       "3 of a kind",
       "14%",
       "8%",
       "18%"
      ],
      [
       "A straight",
       "18%",
       "8%",
       "17%"
      ],
      [
       "A flush",
       "15%",
       "7%",
       "20%"
      ],
      [
       "A full house or better",
       "15%",
       "6%",
       "28%"
      ]
     ],
     "caption": "9,000 hands of Omaha and 40,000 of Hold'em, played by the school's own players with 6 at a table. In a big pot somebody lost 40bb or more."
    },
    {
     "t": "p",
     "text": "One pair, the hand that wins so many pots in Hold'em, wins next to nothing here. And when the pot is big, 2 of 3 winners have a straight or better."
    },
    {
     "t": "h",
     "text": "Who is it?"
    },
    {
     "t": "p",
     "text": "You have a flush with a 10 at the top. The last card is out, and the player in the cutoff bets the whole pot. Play it against 4 kinds of people."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "9h",
      "8h",
      "Qd",
      "Js"
     ],
     "seat": "BTN",
     "board": [
      "Th",
      "7h",
      "3h",
      "5s",
      "2c"
     ],
     "moves": "CO p, BTN c, CO b5, BTN c, CO k, BTN k, CO p",
     "who": {
      "CO": "tag"
     },
     "of": "CO",
     "kinds": [
      "tag",
      "lag",
      "rock",
      "station"
     ],
     "why": "A wild or a steady player also bets missed draws and weaker hands like this. A careful one, or one who only ever calls, bets the whole pot with a hand that beats you.",
     "best": [
      "call",
      "call",
      "fold",
      "fold"
     ]
    },
    {
     "t": "h",
     "text": "The best hand, and still a fold"
    },
    {
     "t": "p",
     "text": "J-10 on 9-8-7 is the best hand there can be. Against one bet that is an easy call. The second time a player who mostly calls bets the pot, and somebody calls it before you."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Js",
      "Td",
      "Ah",
      "Kc"
     ],
     "seat": "BTN",
     "board": [
      "9d",
      "8c",
      "7h"
     ],
     "moves": "CO p, BTN c, CO p",
     "who": {
      "CO": "tag"
     },
     "why": "A raise would make the weaker hands fold. With a call they stay in and go on betting.",
     "best": [
      "call"
     ]
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Js",
      "Td",
      "Ah",
      "Kc"
     ],
     "seat": "BTN",
     "board": [
      "9d",
      "8c",
      "7h"
     ],
     "moves": "CO p, BTN c, BB c, BB p, CO c",
     "who": {
      "CO": "tag",
      "BB": "station"
     },
     "why": "They have J-10 as well, or 3 of a kind. Against J-10 you can only share, and against 3 of a kind you lose when the board pairs. Your ace and your king cannot help you.",
     "best": [
      "fold"
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "A hand with a second way",
     "text": "The best hand of the flop is safe only if it can still get better. A straight with a flush draw or with 3 of a kind can go all the way. A straight alone wants a small pot."
    }
   ],
   "check": [
    {
     "q": "What do most winners of a big pot in Omaha hold?",
     "options": [
      "One high pair",
      "2 pair",
      "A straight or better"
     ],
     "answer": 2,
     "why": "In the big pots of the school's own tables it was 65 of 100: straights 17, flushes 20, full houses and better 28."
    },
    {
     "q": "A player who mostly calls suddenly bets the whole pot. What does it tell you?",
     "options": [
      "They want to try something",
      "They have a very good hand",
      "Nothing at all"
     ],
     "answer": 1,
     "why": "Somebody who calls with everything seldom bets with nothing. Such a bet is about as honest as it gets."
    },
    {
     "q": "You and somebody else hold the same straight. Who is better off?",
     "options": [
      "Whoever can still make a flush",
      "Whoever bets first",
      "Nobody, it is always shared"
     ],
     "answer": 0,
     "why": "Both share the pot if nothing changes. But one of you can still win all of it."
    },
    {
     "q": "How many pairs of cards do 3 opponents have together?",
     "options": [
      "3",
      "12",
      "18"
     ],
     "answer": 2,
     "why": "Each of them has 6, so it is 3 × 6 = 18."
    }
   ]
  },
  {
   "id": "om-blockers",
   "title": "The card they need",
   "summary": "What you hold, nobody else can hold",
   "minutes": 6,
   "goals": [
    "Use a single card to know what others cannot have",
    "Bluff with the ace of the suit",
    "Leave out bluffs against people who call"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Every card in your hand is one that nobody else has. With 4 cards that matters more often than in Hold'em. Sometimes a card that gives you nothing is the reason to bet."
    },
    {
     "t": "hand",
     "game": "omaha",
     "hero": [
      "Ah",
      "Ks",
      "Qd",
      "Js"
     ],
     "board": [
      "Th",
      "7h",
      "3h",
      "5s",
      "2c"
     ],
     "caption": "You have no flush, because that takes 2 hearts of your own. But nobody can have the best flush either, and everybody with a lower one has to fear it."
    },
    {
     "t": "table",
     "head": [
      "Hearts in your hand",
      "One opponent has a flush"
     ],
     "rows": [
      [
       "None",
       "23%"
      ],
      [
       "1",
       "19%"
      ],
      [
       "2",
       "15%"
      ]
     ],
     "caption": "3 hearts on the table and all 5 cards out. The opponent holds any 4 cards."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Ah",
      "Ks",
      "Qd",
      "Js"
     ],
     "seat": "BTN",
     "board": [
      "Th",
      "7h",
      "3h",
      "5s",
      "2c"
     ],
     "moves": "CO p, BTN c, CO b5, BTN c, CO k, BTN k, CO k",
     "who": {
      "CO": "tag"
     },
     "of": "CO",
     "kinds": [
      "tag",
      "station"
     ],
     "why": "They bet the flop and then stopped twice, so they seldom have a flush. A steady player gives up often enough. Somebody who calls a lot does not, and then the best bluff is none.",
     "best": [
      "bet",
      "check"
     ]
    },
    {
     "t": "p",
     "text": "The ace does 2 jobs here. It takes the best flush away from the others, and it lets you bet like somebody who has it. A bluff with 2 black cards would tell the same story, but then somebody could still hold the ace."
    },
    {
     "t": "h",
     "text": "The same with straights"
    },
    {
     "t": "table",
     "head": [
      "In your hand on 9-8-7",
      "One opponent has J-10"
     ],
     "rows": [
      [
       "No jack and no 10",
       "8.4%"
      ],
      [
       "One 10",
       "6.4%"
      ],
      [
       "2 tens",
       "4.4%"
      ]
     ],
     "caption": "J-10 is the best hand here. The opponent holds any 4 cards."
    },
    {
     "t": "p",
     "text": "2 tens cut the danger in half. So with 10-10 you can call a bet on 9-8-7 more easily, or bet as if you had the straight yourself."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "First the person, then the card",
     "text": "A blocker makes a good bluff better. It does not turn a bad one into a good one. If they never fold, it helps you nothing."
    }
   ],
   "check": [
    {
     "q": "4 spades lie on the table and you hold the ace of spades without another spade. What is true?",
     "options": [
      "You have the best flush",
      "Nobody has the best flush",
      "Everybody can see your ace"
     ],
     "answer": 1,
     "why": "You need 2 spades for a flush, so you have none. But the best one would need your ace."
    },
    {
     "q": "When is a bluff with the ace of the suit good?",
     "options": [
      "When they bet every street",
      "When they stopped betting and can fold",
      "Always"
     ],
     "answer": 1,
     "why": "They have to be weak enough and able to let a hand go. Against somebody who calls a lot it loses chips."
    },
    {
     "q": "You hold 2 tens on 9-8-7. What happens to the chance that one opponent has J-10?",
     "options": [
      "It stays the same",
      "It is about half as big",
      "It is zero"
     ],
     "answer": 1,
     "why": "Only 2 tens are left for them. The chance goes from 8.4% to 4.4%."
    }
   ]
  },
  {
   "id": "om-aces",
   "title": "Aces in Omaha",
   "summary": "The best start, and what it is worth later",
   "minutes": 7,
   "goals": [
    "Know how far ahead aces are",
    "Put the chips in before the flop",
    "Let them go when the flop does not help"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A pair of aces is the best start in Omaha as well. But it is still one pair, and after the flop one pair wins few pots. So it matters what lies next to the aces, and when the chips go in."
    },
    {
     "t": "table",
     "head": [
      "Your 4 cards",
      "Against 1",
      "Against 3",
      "Against 5"
     ],
     "rows": [
      [
       "A-A-J-10 with 2 suits",
       "70%",
       "44%",
       "32%"
      ],
      [
       "A-A-7-2 in 4 suits",
       "62%",
       "29%",
       "18%"
      ],
      [
       "J-10-9-8 with 2 suits",
       "56%",
       "33%",
       "24%"
      ],
      [
       "An equal share",
       "50%",
       "25%",
       "17%"
      ]
     ],
     "caption": "How often it wins if everybody holds any cards and all the cards come. Counted by the school, up to 1 point off."
    },
    {
     "t": "p",
     "text": "Against one player aces are ahead even with 2 loose cards. Against 3 the loose ones win 29 times out of 100, hardly more than the 25 of an equal share."
    },
    {
     "t": "widget",
     "id": "omaha-four",
     "hero": [
      "As",
      "Ah",
      "7d",
      "2c"
     ]
    },
    {
     "t": "h",
     "text": "After the flop"
    },
    {
     "t": "p",
     "text": "The flop brings a third ace 1 time in 8. Without it you still have one pair. On K-9-4 it wins 27 times out of 100 against 3 players who stay, and on K-9-8 with 2 hearts 17 times."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "As",
      "Ah",
      "7d",
      "2c"
     ],
     "seat": "CO",
     "board": [
      "8h",
      "7s",
      "6h"
     ],
     "moves": "CO p, BTN c, BB c, BB k",
     "who": {
      "BTN": "tag",
      "BB": "station"
     },
     "why": "You raised, but this flop belongs to the others. A bet gets calls from everything that beats you or soon will.",
     "best": [
      "check"
     ]
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "As",
      "Ah",
      "7d",
      "2c"
     ],
     "seat": "CO",
     "board": [
      "8h",
      "7s",
      "6h"
     ],
     "moves": "CO p, BTN c, BB c, BB k, CO k, BTN p, BB f",
     "who": {
      "BTN": "tag",
      "BB": "station"
     },
     "why": "One pair against a full bet on 8-7-6. It feels bad to fold aces, and it is right.",
     "best": [
      "fold"
     ]
    },
    {
     "t": "h",
     "text": "So raise again before the flop"
    },
    {
     "t": "p",
     "text": "Before the flop the aces are ahead of everybody. On the button against one raise, the best 2 of 100 hands earn 10.5bb with a second raise and 6.5bb with a call. Most of these hands are aces. The second raise also leaves fewer people for the flop, and a pot in which 2 full bets are all your chips."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "As",
      "Ah",
      "Jd",
      "Ts"
     ],
     "seat": "BTN",
     "board": [],
     "moves": "HJ p, CO c",
     "who": {
      "HJ": "tag",
      "CO": "station"
     },
     "why": "2 people have put in chips already. A full raise makes them pay while you are ahead, and leaves fewer of them for the flop.",
     "best": [
      "raise"
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Big before, small after",
     "text": "With aces you want the pot big before the flop and the decisions easy after it. If the flop does not help and somebody bets the pot, remember that you have one pair."
    }
   ],
   "check": [
    {
     "q": "A-A-7-2 in 4 suits is all-in against 3 players with any cards. How often does it win?",
     "options": [
      "About 3 times in 10",
      "About 5 times in 10",
      "About 8 times in 10"
     ],
     "answer": 0,
     "why": "It is 29%. An equal share would be 25%, so it is only a little ahead."
    },
    {
     "q": "How often does the flop bring a third ace?",
     "options": [
      "1 time in 3",
      "1 time in 8",
      "1 time in 20"
     ],
     "answer": 1,
     "why": "2 aces are left among 48 cards, and 3 cards come. That is 12%."
    },
    {
     "q": "What makes a pair of aces much better in Omaha?",
     "options": [
      "2 other cards that work with each other or with the aces",
      "2 other aces",
      "A low card for the low straight"
     ],
     "answer": 0,
     "why": "A-A-J-10 with 2 suits wins 44 times out of 100 against 3 players, A-A-7-2 only 29."
    },
    {
     "q": "You have aces on 8-7-6 with 2 hearts and no help. A steady player bets the pot. What now?",
     "options": [
      "Raise, aces are the best pair",
      "Call to see one more card",
      "Fold"
     ],
     "answer": 2,
     "why": "You win fewer than 2 times in 10 there, and a call has to win 1 time in 3."
    }
   ]
  },
  {
   "id": "om-one-hand",
   "title": "One hand to the end",
   "summary": "5 decisions with Q-J-10-9",
   "minutes": 7,
   "goals": [
    "Play one hand from the first card to the last",
    "Change your plan when a new card comes",
    "Get paid when they are weak"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You are on the button with Q-J-10-9 and 2 suits. A steady player in the cutoff raises. Now it goes on to the last card, and you decide every time."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Qs",
      "Js",
      "Td",
      "9d"
     ],
     "seat": "BTN",
     "board": [],
     "moves": "CO p",
     "who": {
      "CO": "tag"
     },
     "why": "It is a hand for the flop. Behind you are only the blinds, and later you act last.",
     "best": [
      "call"
     ]
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Qs",
      "Js",
      "Td",
      "9d"
     ],
     "seat": "BTN",
     "board": [
      "Ts",
      "8h",
      "3s"
     ],
     "moves": "CO p, BTN c, CO p",
     "who": {
      "CO": "tag"
     },
     "why": "Top pair, 11 cards for a straight and 9 spades. You win about 2 times in 3, so call or raise. Only a fold would be wrong.",
     "best": [
      "raise"
     ]
    },
    {
     "t": "p",
     "text": "Say you called. The turn is the 7 of clubs, and it could hardly be better: with J-9 you have the best straight, and the spades can still come. The other player stops betting."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Qs",
      "Js",
      "Td",
      "9d"
     ],
     "seat": "BTN",
     "board": [
      "Ts",
      "8h",
      "3s",
      "7c"
     ],
     "moves": "CO p, BTN c, CO p, BTN c, CO k",
     "who": {
      "CO": "tag"
     },
     "why": "They looked weak, but they may pay with 2 pair, with 3 of a kind or with spades. A check would give them the last card for free.",
     "best": [
      "bet"
     ]
    },
    {
     "t": "p",
     "text": "They call. The river is the 3 of hearts, and the board has a pair now. Full houses are possible. The other player checks once more."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Qs",
      "Js",
      "Td",
      "9d"
     ],
     "seat": "BTN",
     "board": [
      "Ts",
      "8h",
      "3s",
      "7c",
      "3h"
     ],
     "moves": "CO p, BTN c, CO p, BTN c, CO k, BTN p, CO c, CO k",
     "who": {
      "CO": "tag"
     },
     "why": "Somebody with a full house would mostly bet it. The check says that you are still ahead, and half the pot gets called by weaker hands.",
     "best": [
      "bet"
     ]
    },
    {
     "t": "h",
     "text": "And if they bet?"
    },
    {
     "t": "p",
     "text": "Now the same river, but this time the other player puts in all the chips."
    },
    {
     "t": "widget",
     "id": "omaha-play",
     "hero": [
      "Qs",
      "Js",
      "Td",
      "9d"
     ],
     "seat": "BTN",
     "board": [
      "Ts",
      "8h",
      "3s",
      "7c",
      "3h"
     ],
     "moves": "CO p, BTN c, CO p, BTN c, CO k, BTN p, CO c, CO all",
     "who": {
      "CO": "tag"
     },
     "why": "It is close. The bet is smaller than the pot, so you need less than 1 time in 3. A careful player would only do this with a full house, and against them you fold.",
     "best": [
      "call"
     ]
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Now at the table",
     "text": "You know enough to sit down. On the Play page under Another game a table for Omaha waits for you, with a coach who counts every move."
    }
   ],
   "check": [
    {
     "q": "Why is the 7 of clubs on 10-8-3 such a good card for Q-J-10-9?",
     "options": [
      "It makes 2 pair",
      "It makes the best straight, and the flush can still come",
      "It scares everybody away"
     ],
     "answer": 1,
     "why": "J-9 with 10-8-7 is the highest straight there can be, and you still have 2 spades."
    },
    {
     "q": "The board pairs on the river and a steady player checks. What does it mean for your straight?",
     "options": [
      "It is probably still the best hand",
      "It is certainly beaten",
      "Nothing"
     ],
     "answer": 0,
     "why": "A full house wants to be paid, so it would mostly bet. Against the hands that check, your straight wins about 9 times in 10."
    },
    {
     "q": "Why bet half the pot on the river and not the whole pot?",
     "options": [
      "More of the weaker hands can call",
      "It is the biggest bet allowed",
      "It looks weaker"
     ],
     "answer": 0,
     "why": "You want a call. They fold less often to half the pot, and that is where the straight earns its chips."
    }
   ]
  }
 ],
 "spots": []
});
