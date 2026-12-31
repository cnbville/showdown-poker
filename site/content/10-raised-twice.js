// Course 10: Raised twice
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "raised-twice",
 "title": "Raised twice",
 "level": "Expert",
 "tagline": "Every answer to a raise, and the big pots after it",
 "about": "The pots that were raised again before the flop decide most big evenings. After this course you have an answer to every raise from every seat, know who re-raises with what, and play the flop with few chips behind.",
 "lessons": [
  {
   "id": "rt-answers",
   "title": "Every answer to a raise",
   "summary": "Seat, player and chips change it, more than your cards do",
   "minutes": 9,
   "goals": [
    "Name the 4 things that change your answer",
    "Read the chart for any seat and any stack",
    "Know where a call is the wrong middle way"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Somebody raised, and it is your turn. You know one chart for that by now. But the right answer moves, and it moves with 4 things that have little to do with your cards."
    },
    {
     "t": "p",
     "text": "In this course the other player works out what you can hold, unless the story says otherwise. The numbers come from the school's own players, who played these hands out many thousands of times. Real people differ, so take them as a guide."
    },
    {
     "t": "list",
     "items": [
      "**Where they raised from.** Somebody who thinks raises about 1 hand in 8 under the gun, and more than half of all hands on the button. The same 2.5bb can mean a lot or very little.",
      "**Where you sit.** On the button you act last after the flop. In the blinds you act first, but a part of the price is paid already.",
      "**Who they are.** Somebody careful, or somebody who calls a lot, raises only about 1 hand in 25, from every seat.",
      "**How many chips are behind.** With 100bb a small pair can win a big pot. With 20bb it cannot any more."
     ]
    },
    {
     "t": "widget",
     "id": "answers",
     "way": "one",
     "seat": "BB",
     "from": "BTN",
     "who": "mind",
     "stack": 100,
     "hand": "KTo",
     "free": [
      "seat",
      "from",
      "who",
      "stack"
     ]
    },
    {
     "t": "table",
     "head": [
      "They raised from",
      "You raise again",
      "You call",
      "You fold"
     ],
     "rows": [
      [
       "UTG",
       "3%",
       "14%",
       "84%"
      ],
      [
       "HJ",
       "3%",
       "17%",
       "80%"
      ],
      [
       "CO",
       "15%",
       "26%",
       "59%"
      ],
      [
       "BTN",
       "16%",
       "37%",
       "48%"
      ]
     ],
     "caption": "The big blind against a raise to 2.5bb by somebody who thinks. In the chart above, change one thing at a time and watch the colors move: first the seat of the raise, then the player."
    },
    {
     "t": "h",
     "text": "Raise again, call, or let it go"
    },
    {
     "t": "p",
     "text": "**One more raise** can win at once. As long as they know nothing about you, somebody who thinks gives up nearly half of their hands after a raise from the button. Under the gun it is only about 1 in 5. So the later the seat, the more hands of yours can raise again."
    },
    {
     "t": "p",
     "text": "**A call** has to be cheap. In the big blind you pay 1.5bb for a pot of 5.5bb, so 27% is enough, and nobody can raise behind you. That is why so many calls belong there and so few anywhere else."
    },
    {
     "t": "spot",
     "id": "rt-spot-kt-early",
     "title": "King-ten against an early raise",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "UTG",
     "stack": 100,
     "pot": 4,
     "toCall": 1.5,
     "hero": [
      "Kh",
      "Td"
     ],
     "board": [],
     "story": "A player who thinks raises to 2.5bb under the gun. Everybody folds to you in the big blind with king-ten.",
     "options": [
      {
       "label": "Call 1.5bb",
       "grade": "mistake",
       "why": "The price is good, but most of their kings and tens come with a better second card. When you hit, you often pay for it."
      },
      {
       "label": "Raise to 10bb",
       "grade": "mistake",
       "why": "It wins the pot only about 1 time in 5. The hands that stay from this seat are mostly better than yours."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "From the first seat they raise about 1 hand in 8. Against that, king-ten is one of the weaker good-looking hands."
      }
     ],
     "lesson": "rt-answers"
    },
    {
     "t": "spot",
     "id": "rt-spot-kt-late",
     "title": "The same king-ten against the button",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 4,
     "toCall": 1.5,
     "hero": [
      "Kh",
      "Td"
     ],
     "board": [],
     "story": "The same player raises to 2.5bb, but this time on the button. The small blind folds, and you hold king-ten again.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "It costs little this one time. But the button raises more than half of all hands, and if you always fold here, your blind belongs to them."
      },
      {
       "label": "Call 1.5bb",
       "grade": "best",
       "why": "Now you are ahead of a big part of their hands, and you need only 27%."
      },
      {
       "label": "Raise to 10bb",
       "grade": "ok",
       "why": "They give up nearly half of their hands. But a call keeps the weaker kings and tens in."
      }
     ],
     "lesson": "rt-answers"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "A call in the small blind",
     "text": "You pay more than the big blind, you act first for the rest of the hand, and somebody can still raise behind you. With nearly every hand that is worth playing here, one more raise earned more than a call. So raise again or fold."
    },
    {
     "t": "spot",
     "id": "rt-spot-kts-small",
     "title": "King-ten suited in the small blind",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "SB",
     "vs": "BTN",
     "stack": 100,
     "pot": 4,
     "toCall": 2,
     "hero": [
      "Kh",
      "Th"
     ],
     "board": [],
     "story": "A player who thinks raises to 2.5bb on the button, and you are next in the small blind with king-ten suited.",
     "options": [
      {
       "label": "Raise to 10.5bb",
       "grade": "best",
       "why": "They give up more than a third of their hands at once, and the big blind goes away too. When they call, your cards can still make a flush or a straight."
      },
      {
       "label": "Call 2bb",
       "grade": "ok",
       "why": "Playable, but the big blind may come in cheaply, and you act first against both."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "A safe move that gives up a good chance. The button raises with more than half of all hands."
      }
     ],
     "lesson": "rt-answers"
    },
    {
     "t": "h",
     "text": "With few chips"
    },
    {
     "t": "p",
     "text": "With 20bb a re-raise to 9bb is nearly half of what you have. After that you could never fold again. So put everything in at once, or call, or let it go."
    },
    {
     "t": "spot",
     "id": "rt-spot-sevens-20",
     "title": "Sevens with 20bb",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 20,
     "pot": 4,
     "toCall": 1.5,
     "hero": [
      "7h",
      "7d"
     ],
     "board": [],
     "story": "A tournament feeling: you and the button have 20bb each. They raise to 2.5bb, and you hold sevens in the big blind.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You will not get many better hands with 20bb, and the price of a look is small."
      },
      {
       "label": "All-in for 20bb",
       "grade": "best",
       "why": "They give up more than 4 in 10 hands, and against the others your pair wins about half the time."
      },
      {
       "label": "Raise to 8bb",
       "grade": "ok",
       "why": "It does the same job, but they can go all-in, and then you have to pay the rest anyway."
      }
     ],
     "lesson": "rt-answers"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Ask in this order",
     "text": "From which seat did they raise? Who are they? Where do you sit, and how many chips are behind? Look at your cards last."
    }
   ],
   "check": [
    {
     "q": "Somebody who thinks raises on the button. With how many hands do they do that?",
     "options": [
      "About 1 in 8",
      "About 1 in 4",
      "More than half"
     ],
     "answer": 2,
     "why": "Only the 2 blinds are left behind them, so many hands are worth a raise. Under the gun it is about 1 in 8."
    },
    {
     "q": "You are in the big blind and somebody raises to 2.5bb. How often does your call have to win?",
     "options": [
      "About 27%",
      "About 38%",
      "About 50%"
     ],
     "answer": 0,
     "why": "You pay 1.5bb, and then 5.5bb are in the pot. 1.5 / 5.5 = 27%."
    },
    {
     "q": "Why is a call in the small blind mostly wrong?",
     "options": [
      "It costs half of your chips",
      "You act first, and the big blind can still come in",
      "The button never folds"
     ],
     "answer": 1,
     "why": "You get the worst seat for the rest of the hand and do not even know yet how many players there will be."
    },
    {
     "q": "You have 20bb. Why not re-raise to 9bb?",
     "options": [
      "The rules do not allow it",
      "It looks weak",
      "Half of your chips are in, and you could not fold any more"
     ],
     "answer": 2,
     "why": "If you have to pay the rest anyway, put it in right away. Then they have to decide."
    }
   ]
  },
  {
   "id": "rt-squeeze",
   "title": "A raise and a call in front of you",
   "summary": "2 players in, and often both are weaker than they look",
   "minutes": 7,
   "goals": [
    "See why the second player is rarely very strong",
    "Pick the size when there is a caller",
    "Know against whom it does not work"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The CO raises, the button only calls, and you sit in the big blind. 2 players want this pot, so it looks like twice the danger. Often it is the opposite."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Squeeze",
       "def": "A re-raise before the flop after a raise and at least one call. The first player is caught between you and the caller, and that is where the name comes from."
      }
     ]
    },
    {
     "t": "p",
     "text": "Start with the player who called. With aces, kings or queens they would mostly have raised again. So their hand is good, and rarely great. And the player who raised first has to fear 2 people now, you and the one behind."
    },
    {
     "t": "h",
     "text": "How big?"
    },
    {
     "t": "formula",
     "name": "A size that works",
     "expr": "4 × the raise + 1 raise for each caller",
     "lines": [
      "The CO raised to 2.5bb, and one player called",
      "4 × 2.5 + 2.5 = 12.5bb",
      "In the small blind it is the same. On the button 3 × the raise is enough instead of 4"
     ]
    },
    {
     "t": "p",
     "text": "There are 6.5bb in the middle, and you add 11.5bb. If you could never win after the flop, both would have to fold 11.5 / (11.5 + 6.5) = 64% of the time. They do not. When 2 players who think know nothing about you, both give up only about 1 time in 5. Once they have seen you raise now and then, it is more than 1 time in 3. So your cards have to do the rest."
    },
    {
     "t": "spot",
     "id": "rt-spot-squeeze-aq",
     "title": "Ace-queen, a raise and a call",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "CO",
     "stack": 100,
     "pot": 6.5,
     "toCall": 1.5,
     "hero": [
      "Ah",
      "Qh"
     ],
     "board": [],
     "story": "The CO raises to 2.5bb, the button calls, and the small blind folds. You hold ace-queen suited.",
     "options": [
      {
       "label": "Raise to 12.5bb",
       "grade": "best",
       "why": "You are ahead of most hands that only call, and 6.5bb are waiting. With 2 players left the flop is much harder to win."
      },
      {
       "label": "Call 1.5bb",
       "grade": "ok",
       "why": "A cheap look at the flop, but against 2 players and from the worst seat. The raise earned more."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "One of the best hands you will get in the big blind tonight."
      }
     ],
     "lesson": "rt-squeeze"
    },
    {
     "t": "h",
     "text": "Hands for a call"
    },
    {
     "t": "p",
     "text": "A call costs 1.5bb for a pot of 8bb, so 19% is enough. That is a price for hands that can become something very big: small pairs, and suited cards that are close together. They like it when 2 players can pay them."
    },
    {
     "t": "spot",
     "id": "rt-spot-squeeze-54",
     "title": "A small suited hand and a cheap price",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "CO",
     "stack": 100,
     "pot": 6.5,
     "toCall": 1.5,
     "hero": [
      "5h",
      "4h"
     ],
     "board": [],
     "story": "The CO raises to 2.5bb and the button calls. You hold five-four suited in the big blind.",
     "options": [
      {
       "label": "Raise to 12.5bb",
       "grade": "mistake",
       "why": "When somebody stays, you play a pot of more than 25bb with five high."
      },
      {
       "label": "Call 1.5bb",
       "grade": "best",
       "why": "You need 19%, and a straight or a flush can win a big pot from 2 players."
      },
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Safe. But this is about the best price poker offers."
      }
     ],
     "lesson": "rt-squeeze"
    },
    {
     "t": "h",
     "text": "When it does not work"
    },
    {
     "t": "p",
     "text": "All of this rests on a first player who raises many hands and can let go of them. Somebody careful raises only about 1 hand in 25, and hands like that do not fold. So raise with the very best ones only, and call with the hands that can grow."
    },
    {
     "t": "spot",
     "id": "rt-spot-squeeze-careful",
     "title": "The first player is careful",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "CO",
     "stack": 100,
     "pot": 6.5,
     "toCall": 1.5,
     "hero": [
      "Ah",
      "Jh"
     ],
     "board": [],
     "story": "The CO, who has folded nearly everything tonight, raises to 2.5bb, and the button calls. You hold ace-jack suited in the big blind.",
     "options": [
      {
       "label": "Raise to 12.5bb",
       "grade": "mistake",
       "why": "Both fold only about 1 time in 25, and the CO mostly has a big pair or a better ace."
      },
      {
       "label": "Call 1.5bb",
       "grade": "best",
       "why": "You need 19%. A flush or 2 pair can win a big pot from somebody who has a good hand."
      },
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Careful, and no disaster. But the price is really low."
      }
     ],
     "lesson": "rt-squeeze"
    },
    {
     "t": "p",
     "text": "A caller who calls a lot is a different case. Before the flop they let go about as often as others, but after it they do not. So a bluff that gets called is over. Raise your good hands against them, and only call with the small suited aces."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "2 questions",
     "text": "Does the first one raise many hands? Can the second one let go? If both answers are yes, raise your good hands and a few suited aces. If one is no, raise only the hands you want to get paid with."
    }
   ],
   "check": [
    {
     "q": "The CO raises, the button calls. Why does the button rarely hold aces?",
     "options": [
      "Aces are too rare to think about",
      "With aces they would mostly have raised again",
      "They would have folded aces"
     ],
     "answer": 1,
     "why": "A plain call says: good enough to play, too weak to raise again. That is why 2 players can be weaker than one."
    },
    {
     "q": "A raise to 2.5bb and one call. How big is your re-raise from the big blind?",
     "options": [
      "About 7.5bb",
      "About 12.5bb",
      "About 25bb"
     ],
     "answer": 1,
     "why": "4 times the raise is 10bb, and 1 more raise for the caller makes 12.5bb."
    },
    {
     "q": "You call 1.5bb, and then 8bb are in the pot. How often do you have to win?",
     "options": [
      "19%",
      "27%",
      "33%"
     ],
     "answer": 0,
     "why": "1.5 / 8 = 19%. With 2 players in, a cheap hand that can grow is worth it."
    },
    {
     "q": "The first player is careful and raises about 1 hand in 25. What changes?",
     "options": [
      "You raise with more bluffs",
      "Nothing changes",
      "You raise only the very best hands"
     ],
     "answer": 2,
     "why": "They do not let go of hands they raise so rarely. So a bluff burns chips, and a cheap call is the better way to play suited cards."
    }
   ]
  },
  {
   "id": "rt-raised-again",
   "title": "They raise you again",
   "summary": "The same raise can mean everything or nothing",
   "minutes": 8,
   "goals": [
    "Tell from the player what a re-raise means",
    "Compare the price with the hands they do it with",
    "Know when one more raise is the best answer"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You raised with a good hand, and now it costs 3 times as much. Many people always call here, and many always fold. Both is expensive, because the same raise means different things from different people."
    },
    {
     "t": "table",
     "head": [
      "Who re-raises",
      "How often",
      "Aces, kings, queens or ace-king"
     ],
     "rows": [
      [
       "Somebody who thinks",
       "1 hand in 7",
       "17%"
      ],
      [
       "Somebody wild",
       "1 hand in 10",
       "20%"
      ],
      [
       "Somebody steady",
       "1 hand in 23",
       "53%"
      ],
      [
       "Somebody who calls a lot",
       "1 hand in 95",
       "Nearly always"
      ],
      [
       "Somebody careful",
       "1 hand in 136",
       "Nearly always"
      ]
     ],
     "caption": "The CO raises to 2.5bb, and the button makes it more. The last column is how much of it is one of the very best hands."
    },
    {
     "t": "p",
     "text": "So look at the player first and at your cards second. Queens are far ahead of the first two and far behind the last two."
    },
    {
     "t": "widget",
     "id": "answers",
     "way": "again",
     "seat": "CO",
     "from": "BTN",
     "who": "mind",
     "stack": 100,
     "hand": "AJs",
     "free": [
      "seat",
      "from",
      "who"
     ]
    },
    {
     "t": "h",
     "text": "Against somebody who does it often"
    },
    {
     "t": "formula",
     "name": "What they need",
     "expr": "risk / (risk + pot)",
     "lines": [
      "4bb are in the middle, and they make it 8bb",
      "8 / (8 + 4) = 67%",
      "If you fold more than 2 times in 3, any 2 cards earn chips for them"
     ]
    },
    {
     "t": "p",
     "text": "So a part of your hands has to stay. A call costs 5.5bb for a pot of 17.5bb, that is 31%. And one more raise, to about 19bb, wins at once nearly 4 times in 10 against somebody who thinks."
    },
    {
     "t": "spot",
     "id": "rt-spot-aj-again",
     "title": "Ace-jack against somebody who thinks",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 12,
     "toCall": 5.5,
     "hero": [
      "Ah",
      "Jh"
     ],
     "board": [],
     "story": "You raise to 2.5bb with ace-jack suited. The button, who thinks and does this about 1 hand in 7, makes it 8bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "Too good for that. If hands like this fold, the button can take every raise away from you."
      },
      {
       "label": "Raise to 19bb",
       "grade": "best",
       "why": "They give up nearly 4 times in 10. And your ace makes it less likely that they hold aces or ace-king."
      },
      {
       "label": "Call 5.5bb",
       "grade": "ok",
       "why": "You need 31% and have it. But you act first in a pot of 17.5bb."
      }
     ],
     "lesson": "rt-raised-again"
    },
    {
     "t": "spot",
     "id": "rt-spot-tens-again",
     "title": "Tens on the button",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 13.5,
     "toCall": 8,
     "hero": [
      "Th",
      "Td"
     ],
     "board": [],
     "story": "You raise to 2.5bb on the button. The big blind, who raises with all kinds of hands, makes it 10.5bb.",
     "options": [
      {
       "label": "Call 8bb",
       "grade": "best",
       "why": "You beat most of what they do this with, and you act last after the flop."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "Against somebody this wild, tens are one of your best hands."
      },
      {
       "label": "Raise to 24bb",
       "grade": "ok",
       "why": "Fine now and then. But they fold only about 1 time in 3, and a call keeps their weak hands in."
      }
     ],
     "lesson": "rt-raised-again"
    },
    {
     "t": "h",
     "text": "Against somebody who hardly ever does it"
    },
    {
     "t": "p",
     "text": "Here the price does not matter much, because you know their cards almost exactly. Somebody careful re-raises with aces and kings, and with little else. So even queens go away, and even kings only call."
    },
    {
     "t": "spot",
     "id": "rt-spot-queens-careful",
     "title": "Queens, and the quiet player wakes up",
     "format": "cash",
     "difficulty": 3,
     "street": "preflop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 12,
     "toCall": 5.5,
     "hero": [
      "Qh",
      "Qd"
     ],
     "board": [],
     "story": "You raise to 2.5bb with queens. The button has played 4 hands all evening and folded the rest. Now they make it 8bb.",
     "options": [
      {
       "label": "Raise to 19bb",
       "grade": "mistake",
       "why": "They never fold aces or kings to that. You put in more chips exactly when you are behind."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "It hurts, and it is right. Against this player queens are the third best hand far too often."
      },
      {
       "label": "Call 5.5bb",
       "grade": "ok",
       "why": "You can hope for a queen, about 1 flop in 8. Without one, let it go at once."
      }
     ],
     "lesson": "rt-raised-again"
    },
    {
     "t": "spot",
     "id": "rt-spot-aq-steady",
     "title": "Ace-queen against somebody steady",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 12,
     "toCall": 5.5,
     "hero": [
      "Ad",
      "Qc"
     ],
     "board": [],
     "story": "You raise to 2.5bb with ace-queen. The button plays few hands and plays them well. They make it 8bb.",
     "options": [
      {
       "label": "Call 5.5bb",
       "grade": "mistake",
       "why": "More than half of their hands are aces, kings, queens or ace-king. When your ace comes, it often comes for them too."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "You lose 2.5bb. The pots in which ace-queen meets ace-king cost far more."
      },
      {
       "label": "Raise to 19bb",
       "grade": "mistake",
       "why": "They fold about 3 times in 10. The rest of the time you are in a big pot with the worse hand."
      }
     ],
     "lesson": "rt-raised-again"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "First who, then what",
     "text": "Often: raise again or call with your good hands. Seldom: aces raise, kings call, and nearly everything else goes away."
    }
   ],
   "check": [
    {
     "q": "Who re-raises with aces, kings, queens or ace-king nearly every time?",
     "options": [
      "Somebody who thinks",
      "Somebody wild",
      "Somebody careful"
     ],
     "answer": 2,
     "why": "They do it with about 1 hand in 136. There is no room for anything else."
    },
    {
     "q": "4bb are in the middle, and somebody re-raises to 8bb. When does that pay with any 2 cards?",
     "options": [
      "If you fold more than half the time",
      "If you fold more than 2 times in 3",
      "Never"
     ],
     "answer": 1,
     "why": "They risk 8bb to win 4bb: 8 / 12 = 67%."
    },
    {
     "q": "Somebody careful re-raises, and you hold kings. What is best?",
     "options": [
      "All-in",
      "Call",
      "Raise again"
     ],
     "answer": 1,
     "why": "After one more raise you would mostly play against aces. A call keeps the pot small, and you still beat queens and ace-king."
    },
    {
     "q": "Why is ace-jack suited a good hand for one more raise?",
     "options": [
      "It always wins",
      "It hides your aces",
      "It has an ace, and it can still make a flush"
     ],
     "answer": 2,
     "why": "With an ace in your hand they hold aces and ace-king less often. And when they stay, your cards can still become something."
    }
   ]
  },
  {
   "id": "rt-you-raised-last",
   "title": "The flop after your re-raise",
   "summary": "A big pot, few chips behind, and the lead is yours",
   "minutes": 8,
   "goals": [
    "Count how many pots are still behind you",
    "Bet small on flops that fit your raise",
    "Check the flops that fit the caller"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "They raised, you raised again, they called. The pot is now nearly 4 times as big as usual, and the chips behind it are fewer. That changes what one good pair is worth."
    },
    {
     "t": "table",
     "head": [
      "Before the flop",
      "In the pot",
      "Behind you",
      "Pots left"
     ],
     "rows": [
      [
       "One raise and a call",
       "5.5bb",
       "97.5bb",
       "18"
      ],
      [
       "A re-raise and a call",
       "20.5bb",
       "90bb",
       "4.4"
      ],
      [
       "3 raises and a call",
       "39.5bb",
       "81bb",
       "2"
      ]
     ],
     "caption": "With 100bb each. The last number is what is behind you, divided by the pot."
    },
    {
     "t": "p",
     "text": "With 18 pots behind you, one good pair is a hand for 1 or 2 bets. With 4 pots it is often good enough for all your chips. And the first bet can be small: 7bb now, 20bb on the turn, and the last 63bb still fit on the river."
    },
    {
     "t": "h",
     "text": "Whose flop is it?"
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "Qh",
      "Qd"
     ],
     "seat": "BB",
     "board": [
      "Kh",
      "8s",
      "4c"
     ],
     "moves": "BTN r2.5, BB r10, BTN c",
     "notes": [
      "They raised about half of all hands and called your re-raise with nearly half of those. On this flop more than half have nothing, and nearly 3 in 10 have a pair that is afraid of the king."
     ]
    },
    {
     "t": "p",
     "text": "You re-raised, so you hold aces, kings and ace-king more often than they do. On Kh 8s 4c that is easy to see. Bet 7bb, a third of the pot, with nearly everything. It has to work 1 time in 4 with nothing in your hand, and it does."
    },
    {
     "t": "spot",
     "id": "rt-spot-queens",
     "title": "Queens and a king on the flop",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 20.5,
     "toCall": 0,
     "hero": [
      "Qh",
      "Qd"
     ],
     "board": [
      "Kh",
      "8s",
      "4c"
     ],
     "story": "The BTN raised to 2.5bb, you re-raised to 10bb with queens, and they called. A king comes, and you act first.",
     "options": [
      {
       "label": "Bet 7bb",
       "grade": "best",
       "why": "About 1 in 4 hands folds, and you win 2 out of 3 times against the rest. Eights and smaller pairs still pay a small bet."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "You may see the next card for free, but overcards and small pairs get one too. That costs about 2bb."
      },
      {
       "label": "All-in for 90bb",
       "grade": "mistake",
       "why": "8 in 10 hands fold, and what calls is nearly always a king or better."
      }
     ],
     "lesson": "rt-you-raised-last"
    },
    {
     "t": "spot",
     "id": "rt-spot-ace-five-lead",
     "title": "Your bluff got called",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 20.5,
     "toCall": 0,
     "hero": [
      "As",
      "5s"
     ],
     "board": [
      "Kh",
      "8s",
      "4c"
     ],
     "story": "You re-raised to 10bb with A5 suited, and the BTN called. The flop has nothing for you.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "Ace high wins now and then. But this flop fits your story, and the bet is cheap."
      },
      {
       "label": "Bet 21bb",
       "grade": "ok",
       "why": "It works about half the time, and it has to work half the time. The small bet does the same job for a third of the price."
      },
      {
       "label": "Bet 7bb",
       "grade": "best",
       "why": "You need 1 fold in 4 and get a little more. And 3 aces and a few spades can still help you."
      }
     ],
     "lesson": "rt-you-raised-last"
    },
    {
     "t": "h",
     "text": "When it is their flop"
    },
    {
     "t": "p",
     "text": "Now the flop is 9h 8h 6c. Somebody who called has many pairs from 99 down and suited cards close together. Nearly 3 in 10 of their hands are a draw now, and about 2 in 10 are a good pair or better. A small bet makes only 1 in 5 fold."
    },
    {
     "t": "spot",
     "id": "rt-spot-aces-wet",
     "title": "Aces on their flop",
     "format": "cash",
     "difficulty": 3,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 20.5,
     "toCall": 0,
     "hero": [
      "As",
      "Ad"
     ],
     "board": [
      "9h",
      "8h",
      "6c"
     ],
     "story": "You re-raised to 10bb with aces, and the BTN called. The flop is full of straights and draws. You act first.",
     "options": [
      {
       "label": "Bet 21bb",
       "grade": "mistake",
       "why": "Weak hands fold, and draws, sets and straights go on. That costs about 8bb against a check."
      },
      {
       "label": "Bet 7bb",
       "grade": "ok",
       "why": "A small bet is fine, but hardly anybody folds. A check does about 2bb better."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "About 7 in 10 of their hands bet now, many of them with a draw or nothing. You call and win about 2 times in 3."
      }
     ],
     "lesson": "rt-you-raised-last"
    },
    {
     "t": "p",
     "text": "A check here is no surrender. When they bet 13bb, you need 28% and win about 65% with your aces. So call, and let them go on."
    },
    {
     "t": "spot",
     "id": "rt-spot-jacks-behind",
     "title": "Jacks under an ace",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BTN",
     "vs": "CO",
     "stack": 100,
     "pot": 17.5,
     "toCall": 0,
     "hero": [
      "Js",
      "Jd"
     ],
     "board": [
      "Ah",
      "7s",
      "4c"
     ],
     "story": "The CO raised to 2.5bb, you re-raised to 8bb with jacks on the button, and they called. An ace comes, and they check.",
     "options": [
      {
       "label": "Bet 17.5bb",
       "grade": "ok",
       "why": "Half of their hands fold, but the aces stay. A big bet asks the wrong hands."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "You win about 6 times in 10 now. A check keeps the pot small and shows you what they do next."
      },
      {
       "label": "All-in for 92bb",
       "grade": "mistake",
       "why": "Everything you beat folds, and an ace calls. That costs about 10bb."
      }
     ],
     "lesson": "rt-you-raised-last"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Whose cards are they?",
     "text": "One high card and nothing close together: that is your flop, bet a third of the pot with nearly everything. Cards close together or of one suit: that is theirs, so check a lot, good hands too."
    }
   ],
   "check": [
    {
     "q": "The pot is 20.5bb and you have 90bb left. How many pots are behind you?",
     "options": [
      "About 2",
      "More than 4",
      "About 9"
     ],
     "answer": 1,
     "why": "90 / 20.5 = 4.4. After one simple raise it would be 18, so one good pair is worth much more here."
    },
    {
     "q": "You re-raised and got called. On which flop do you bet small with nearly every hand?",
     "options": [
      "Kh 8s 4c",
      "9h 8h 6c",
      "Jh Th 8c"
     ],
     "answer": 0,
     "why": "You hold more kings and aces than the caller, and there is hardly a draw. The other 2 flops fit the hands that call."
    },
    {
     "q": "Why is a check fine with aces on 9h 8h 6c?",
     "options": [
      "Aces have lost already",
      "The caller never bets",
      "Few hands fold, and many bet for you"
     ],
     "answer": 2,
     "why": "Only 1 in 5 folds to a small bet. After a check more than half of their hands bet, and you are ahead of most of them."
    },
    {
     "q": "You bet 7bb into 20.5bb with nothing. How often do they have to fold?",
     "options": [
      "About 25%",
      "About 34%",
      "About 50%"
     ],
     "answer": 0,
     "why": "7 / (20.5 + 7) = 25%. On a flop that fits your raise, that is not much to ask."
    }
   ]
  },
  {
   "id": "rt-you-called",
   "title": "You called the re-raise",
   "summary": "They bet again, and your pair looks small",
   "minutes": 8,
   "goals": [
    "Know what the first bet in a big pot means",
    "Call the small bet with pairs and high cards",
    "Get more careful with every bet"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You raised, they raised again, you called. Now they bet the flop, and your pair of nines looks tiny. It is easy to give up here. But then you paid 7.5bb before the flop for nothing."
    },
    {
     "t": "formula",
     "name": "The price of the small bet",
     "expr": "call / (pot + call)",
     "lines": [
      "The pot was 20.5bb and they bet 7bb, so 27.5bb are in the middle",
      "7 / (27.5 + 7) = 20%",
      "You need to win 1 time in 5"
     ]
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "9h",
      "9d"
     ],
     "seat": "BTN",
     "board": [
      "Kh",
      "8s",
      "4c"
     ],
     "moves": "BTN r2.5, BB r10, BTN c, BB b7",
     "notes": [
      "The re-raise. Somebody who thinks does this with about 1 hand in 6, so aces and kings are only a small part.",
      "The bet on the flop. Nearly half of these hands have nothing, and only about 1 in 4 is a good pair or better."
     ]
    },
    {
     "t": "table",
     "head": [
      "Your hand on Kh 8s 4c",
      "You win",
      "Against 7bb"
     ],
     "rows": [
      [
       "Kd Qc, a pair of kings",
       "About 78%",
       "Call, and let them go on"
      ],
      [
       "9h 9d",
       "About 52%",
       "Call"
      ],
      [
       "Ah Qd",
       "About 42%",
       "Call"
      ],
      [
       "5h 5c",
       "About 44%",
       "Call"
      ],
      [
       "Qh Th, 2 high cards",
       "About 30%",
       "Call"
      ],
      [
       "Jc Td",
       "About 23%",
       "Close"
      ]
     ],
     "caption": "You need 20%, and the hand is not over yet. So a hand just above the price is only close."
    },
    {
     "t": "spot",
     "id": "rt-spot-nines-flop",
     "title": "Nines under a king",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 27.5,
     "toCall": 7,
     "hero": [
      "9h",
      "9d"
     ],
     "board": [
      "Kh",
      "8s",
      "4c"
     ],
     "story": "You raised to 2.5bb with nines, the BB re-raised to 10bb and you called. Now they bet 7bb into 20.5bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You are ahead about half of the time and need only 20%. This fold gives up more than 10bb."
      },
      {
       "label": "Raise to 21bb",
       "grade": "mistake",
       "why": "The hands with nothing fold, and the kings stay. You make the pot big for the wrong hands."
      },
      {
       "label": "Call 7bb",
       "grade": "best",
       "why": "You need 1 in 5 and win about 1 in 2. And you act last on every card that comes."
      }
     ],
     "lesson": "rt-you-called"
    },
    {
     "t": "spot",
     "id": "rt-spot-set-big-pot",
     "title": "Three eights in a big pot",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 27.5,
     "toCall": 7,
     "hero": [
      "8h",
      "8d"
     ],
     "board": [
      "Kh",
      "8s",
      "4c"
     ],
     "story": "You called the re-raise with eights, and the flop brings a third one. The BB bets 7bb into 20.5bb.",
     "options": [
      {
       "label": "Call 7bb",
       "grade": "ok",
       "why": "They stay in with everything, but many of those hands never bet again. It costs about 4bb."
      },
      {
       "label": "Raise to 32.5bb",
       "grade": "best",
       "why": "Kings and aces cannot let go in a pot this big. After this raise the rest goes in on the next card."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You have nearly the best hand there is."
      }
     ],
     "lesson": "rt-you-called"
    },
    {
     "t": "h",
     "text": "The second bet"
    },
    {
     "t": "p",
     "text": "A 2 comes and they bet 20bb. Now only about 1 in 4 of their hands has nothing, and half are a good pair or better. You need 27%."
    },
    {
     "t": "table",
     "head": [
      "On Kh 8s 4c 2d, against 20bb",
      "You win",
      "Your move"
     ],
     "rows": [
      [
       "Kd Qc",
       "About 70%",
       "Call"
      ],
      [
       "9h 9d",
       "About 35%",
       "Call"
      ],
      [
       "Ah Qd",
       "About 28%",
       "Close"
      ],
      [
       "Qs Js",
       "About 15%",
       "Fold"
      ]
     ],
     "caption": "The nines are still good often enough. Two high cards without a pair are not any more."
    },
    {
     "t": "spot",
     "id": "rt-spot-qj-second",
     "title": "High cards and a second bet",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 54.5,
     "toCall": 20,
     "hero": [
      "Qs",
      "Js"
     ],
     "board": [
      "Kh",
      "8s",
      "4c",
      "2d"
     ],
     "story": "You called the re-raise and the small bet with QJ suited. The turn is a 2, and they bet 20bb into 34.5bb.",
     "options": [
      {
       "label": "Call 20bb",
       "grade": "mistake",
       "why": "You need 27% and win about 15%. A queen or a jack is often no help against a king."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "The first call was cheap. This one is not, and nothing got better for you."
      },
      {
       "label": "All-in for 83bb",
       "grade": "mistake",
       "why": "About a third of their hands fold. That is far too rare for 83bb with nothing."
      }
     ],
     "lesson": "rt-you-called"
    },
    {
     "t": "h",
     "text": "The last bet"
    },
    {
     "t": "p",
     "text": "On the river they put the last 63bb in. Now 7 in 10 of their hands are a good pair or better, and you need 31%. A pair of kings is just good enough. A smaller pair is not."
    },
    {
     "t": "spot",
     "id": "rt-spot-kq-last",
     "title": "Your kings and the last 63bb",
     "format": "cash",
     "difficulty": 3,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 137.5,
     "toCall": 63,
     "hero": [
      "Kd",
      "Qc"
     ],
     "board": [
      "Kh",
      "8s",
      "4c",
      "2d",
      "9c"
     ],
     "story": "You called on the flop and on the turn with your pair of kings. The last card is a 9, and they go all-in for 63bb into 74.5bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Close. You would save 63bb when they have it, but you also give up about 3bb on average."
      },
      {
       "label": "Call 63bb",
       "grade": "best",
       "why": "You need 31% and win about 34%. Missed hands and smaller pairs are still in there."
      }
     ],
     "lesson": "rt-you-called"
    },
    {
     "t": "spot",
     "id": "rt-spot-nines-last",
     "title": "Your nines and the last 63bb",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 137.5,
     "toCall": 63,
     "hero": [
      "9h",
      "9d"
     ],
     "board": [
      "Kh",
      "8s",
      "4c",
      "2d",
      "Jc"
     ],
     "story": "You called 2 bets with your nines. The last card is a jack, and they go all-in for 63bb into 74.5bb.",
     "options": [
      {
       "label": "Call 63bb",
       "grade": "mistake",
       "why": "You need 31% and win about 18%. That is a loss of about 25bb."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "2 calls were right, and now the story is too good. Nearly 3 in 4 of these hands are a good pair or better."
      }
     ],
     "lesson": "rt-you-called"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "3 bets, 3 answers",
     "text": "The first small bet: call with every pair and most high cards. The second one: a pair or a good draw. The last one: a good pair at least."
    }
   ],
   "check": [
    {
     "q": "They bet 7bb into 20.5bb after their re-raise. What does your call need?",
     "options": [
      "20%",
      "34%",
      "25%"
     ],
     "answer": 0,
     "why": "7 / (27.5 + 7) = 20%. In a big pot a small bet is still a small bet."
    },
    {
     "q": "How many of these small bets on Kh 8s 4c have nothing yet?",
     "options": [
      "Hardly any",
      "Nearly half",
      "Nearly all"
     ],
     "answer": 1,
     "why": "Whoever re-raised often bets this flop with whatever they have. That is why a pair of nines can call."
    },
    {
     "q": "They bet a second time, 20bb into 34.5bb. Which hand folds?",
     "options": [
      "Kd Qc",
      "9h 9d",
      "Qs Js"
     ],
     "answer": 2,
     "why": "QJ wins only about 15% now and needs 27%. The nines still win about 35%."
    },
    {
     "q": "What changes from the first bet to the last one?",
     "options": [
      "The share of good hands grows",
      "The bets get smaller",
      "Nothing, they always have the same hands"
     ],
     "answer": 0,
     "why": "About 1 in 4 is a good pair or better at the first bet, about half at the second and 7 in 10 at the last."
    }
   ]
  },
  {
   "id": "rt-commit",
   "title": "One bet from all-in",
   "summary": "Know your answer before your chips move",
   "minutes": 8,
   "goals": [
    "Plan bets that put all chips in by the last card",
    "See when a bet promises the rest",
    "Pick smaller bets with hands that must fold"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In a pot that was raised twice, your chips are gone after 2 or 3 bets. So count before you bet. What is left afterwards, and what do you do if they go all-in?"
    },
    {
     "t": "widget",
     "id": "chip-plan",
     "pot": 20.5,
     "stack": 90,
     "bet": 57,
     "streets": 3
    },
    {
     "t": "table",
     "head": [
      "Pot on the flop",
      "Behind",
      "The same bet 3 times"
     ],
     "rows": [
      [
       "5.5bb, one raise",
       "97.5bb",
       "116% of the pot"
      ],
      [
       "20.5bb, a re-raise",
       "90bb",
       "57% of the pot"
      ],
      [
       "39.5bb, 3 raises",
       "81bb",
       "36% of the pot"
      ]
     ],
     "caption": "How big each bet has to be, so that the last chips go in on the river."
    },
    {
     "t": "p",
     "text": "So the bigger the pot before the flop, the smaller your bets can be. Nobody has to bet the whole pot to play for everything."
    },
    {
     "t": "h",
     "text": "The bet that promises the rest"
    },
    {
     "t": "formula",
     "name": "Pots left after your bet",
     "expr": "(behind − bet) / (pot + 2 × bet)",
     "lines": [
      "36.5bb in the pot, 82bb behind, and you bet 18.5bb",
      "(82 − 18.5) / (36.5 + 37) = 0.86",
      "Less than 1 pot is left, so the next bet is all-in"
     ]
    },
    {
     "t": "p",
     "text": "When about 1 pot or less is left, the next bet is for everything. And if they go all-in right now, the price is so good that a good pair can hardly fold."
    },
    {
     "t": "spot",
     "id": "rt-spot-queens-turn",
     "title": "Queens, and 82bb behind",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 36.5,
     "toCall": 0,
     "hero": [
      "Qs",
      "Qd"
     ],
     "board": [
      "Jh",
      "8s",
      "4c",
      "2d"
     ],
     "story": "You re-raised with queens, the BTN called, and they called 8bb on the flop. The pot is 36.5bb and you have 82bb left.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "You win the pot often anyway. But jacks and eights would pay now, and that costs you about 5bb."
      },
      {
       "label": "Bet 18.5bb",
       "grade": "best",
       "why": "7 in 10 hands stay, and you beat nearly 9 in 10 of those. If they go all-in, you call."
      },
      {
       "label": "Bet 5bb",
       "grade": "ok",
       "why": "They call with everything, but too little goes in. The last bet would have to be huge."
      }
     ],
     "lesson": "rt-commit"
    },
    {
     "t": "spot",
     "id": "rt-spot-queens-allin",
     "title": "They put you all-in",
     "format": "cash",
     "difficulty": 3,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 137,
     "toCall": 63.5,
     "hero": [
      "Qs",
      "Qd"
     ],
     "board": [
      "Jh",
      "8s",
      "4c",
      "2d"
     ],
     "story": "You bet 18.5bb into 36.5bb with your queens, and the BTN goes all-in for 82bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You put a fifth of your chips in and run away at the best price of the evening. That costs about 19bb."
      },
      {
       "label": "Call 63.5bb",
       "grade": "best",
       "why": "You need 32% and win about 42%. More than half of these hands beat you, but the draws and jacks are in there too."
      }
     ],
     "lesson": "rt-commit"
    },
    {
     "t": "formula",
     "name": "The price after an all-in",
     "expr": "call / (pot + call)",
     "lines": [
      "36.5 + 18.5 + 82 = 137bb are in the middle, and you add 63.5bb",
      "63.5 / (137 + 63.5) = 32%"
     ]
    },
    {
     "t": "h",
     "text": "Hands that have to fold"
    },
    {
     "t": "p",
     "text": "With tens the same all-in is a different story. They win about 28% and need 32%, so you should let them go. That is fine, if you knew it before. With such a hand bet 12bb: about 1 in 4 folds, eights still pay, and a fold later costs you less."
    },
    {
     "t": "spot",
     "id": "rt-spot-tens-turn",
     "title": "Tens under the jack",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 36.5,
     "toCall": 0,
     "hero": [
      "Th",
      "Tc"
     ],
     "board": [
      "Jh",
      "8s",
      "4c",
      "2d"
     ],
     "story": "The same pot, but this time you hold tens. They called 8bb on the flop, the pot is 36.5bb and 82bb are behind.",
     "options": [
      {
       "label": "Bet 12bb",
       "grade": "best",
       "why": "Eights, small pairs and ace high still pay. And if they go all-in, you can let go of your tens."
      },
      {
       "label": "All-in for 82bb",
       "grade": "mistake",
       "why": "A third stays, and those hands beat you 6 times in 10. That costs about 9bb."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "You keep the pot small, but you are ahead 3 times out of 4 and get nothing for it."
      }
     ],
     "lesson": "rt-commit"
    },
    {
     "t": "spot",
     "id": "rt-spot-ak-last",
     "title": "The last bet with ace-king",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 74.5,
     "toCall": 0,
     "hero": [
      "As",
      "Kd"
     ],
     "board": [
      "Kh",
      "8s",
      "4c",
      "2d",
      "9c"
     ],
     "story": "They called your re-raise, 7bb on the flop and 20bb on the turn. The last card is a 9. The pot is 74.5bb and you have 63bb left.",
     "options": [
      {
       "label": "Check",
       "grade": "mistake",
       "why": "You win anyway, but smaller pairs would have paid. That leaves about 23bb on the table."
      },
      {
       "label": "Bet 24.5bb",
       "grade": "ok",
       "why": "3 in 4 hands call, but far too little goes in. It costs about 8bb."
      },
      {
       "label": "All-in for 63bb",
       "grade": "best",
       "why": "Less than 1 pot is left, so this is a normal bet. More than half of their hands pay, and you beat 8 or 9 in 10 of them."
      }
     ],
     "lesson": "rt-commit"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Say it before you bet",
     "text": "If they go all-in, I call. Or: if they go all-in, I fold. If you cannot say one of the two, check or bet less."
    }
   ],
   "check": [
    {
     "q": "The pot is 36.5bb, you have 82bb and bet 18.5bb. They call. How many pots are left?",
     "options": [
      "About 2",
      "Less than 1",
      "About 4"
     ],
     "answer": 1,
     "why": "(82 − 18.5) / (36.5 + 37) = 0.86. The next bet is for everything."
    },
    {
     "q": "Why can bets be smaller in a pot with a re-raise?",
     "options": [
      "The pot is already big, so small parts of it add up fast",
      "Nobody calls a big bet",
      "The rules say so"
     ],
     "answer": 0,
     "why": "57% of the pot on 3 streets is enough for all chips. After one simple raise you would need more than the whole pot each time."
    },
    {
     "q": "You bet 18.5bb with queens, and they go all-in. The call needs 32%. What decides?",
     "options": [
      "How much you have already put in",
      "How often you win against the hands that do this",
      "Whether you feel lucky"
     ],
     "answer": 1,
     "why": "What you put in belongs to the pot. Your queens win about 42% against these hands, so you call."
    },
    {
     "q": "Which hand should take the smaller bet?",
     "options": [
      "Queens on Jh 8s 4c 2d",
      "3 of a kind",
      "Tens on Jh 8s 4c 2d"
     ],
     "answer": 2,
     "why": "The tens have to fold to an all-in. With a smaller bet that fold costs less, and weaker hands still pay."
    }
   ]
  },
  {
   "id": "rt-three-raises",
   "title": "Three raises and more",
   "summary": "When only a few hands are left",
   "minutes": 7,
   "goals": [
    "Know what a third raise means from each kind of player",
    "Answer an all-in with the price",
    "Play a flop with 2 pots behind you"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A raise, a re-raise, and one more. A fifth of your chips is in the middle, and nobody has seen a shared card yet. Now it matters most who you are playing against."
    },
    {
     "t": "table",
     "head": [
      "Who raises a third time",
      "Aces, kings, queens or ace-king"
     ],
     "rows": [
      [
       "Somebody careful, or who calls a lot",
       "Nearly always"
      ],
      [
       "Somebody steady",
       "Nearly 9 times in 10"
      ],
      [
       "Somebody who thinks",
       "About 2 times in 3"
      ],
      [
       "Somebody wild",
       "About half the time"
      ]
     ],
     "caption": "The CO raised, the BTN made it 8bb, and the CO makes it 19bb. The rest are smaller pairs and bluffs, often with an ace. This third raise is also called a 4-bet, because the big blind counts as the first bet."
    },
    {
     "t": "h",
     "text": "They go all-in"
    },
    {
     "t": "formula",
     "name": "The price of the last call",
     "expr": "call / (pot + call)",
     "lines": [
      "You are in with 19bb, they go all-in for 100bb, so 120.5bb are in the middle",
      "81 / (120.5 + 81) = 40%"
     ]
    },
    {
     "t": "table",
     "head": [
      "Who goes all-in",
      "Queens win",
      "Ace-king wins",
      "So"
     ],
     "rows": [
      [
       "Careful",
       "About 19%",
       "About 13%",
       "Fold both"
      ],
      [
       "Thinks",
       "About 35%",
       "About 34%",
       "Close, fold"
      ],
      [
       "Steady",
       "About 39%",
       "About 35%",
       "Close, fold"
      ],
      [
       "Wild",
       "About 47%",
       "About 42%",
       "Call both"
      ]
     ],
     "caption": "You raised from the CO to 19bb, and the BTN puts in 100bb. You need 40%."
    },
    {
     "t": "spot",
     "id": "rt-spot-queens-wild",
     "title": "Queens against somebody wild",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 120.5,
     "toCall": 81,
     "hero": [
      "Qh",
      "Qd"
     ],
     "board": [],
     "story": "You raised to 2.5bb from the CO, and the BTN, who raises with all kinds of hands, made it 8bb. You raised to 19bb, and now they go all-in for 100bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "It is not far off. But somebody like that also does this with jacks, tens and ace-queen."
      },
      {
       "label": "Call 81bb",
       "grade": "best",
       "why": "You need 40% and win about 47%. You will lose many of these, and it is still the right call."
      }
     ],
     "lesson": "rt-three-raises"
    },
    {
     "t": "spot",
     "id": "rt-spot-ak-careful",
     "title": "Ace-king against somebody careful",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 120.5,
     "toCall": 81,
     "hero": [
      "Ah",
      "Kd"
     ],
     "board": [],
     "story": "You raised to 2.5bb from the CO, and the BTN, who has hardly played a hand tonight, made it 8bb. You raised to 19bb, and they go all-in for 100bb.",
     "options": [
      {
       "label": "Call 81bb",
       "grade": "mistake",
       "why": "Here you see aces or kings nearly every time. You win about 13% and need 40%."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "19bb are gone, and 81bb stay with you. Against this player that is a good evening."
      }
     ],
     "lesson": "rt-three-raises"
    },
    {
     "t": "h",
     "text": "The flop with 2 pots behind"
    },
    {
     "t": "p",
     "text": "When your third raise gets called, 39.5bb are in the middle and 81bb are left. 3 bets of about a third of the pot put everything in. So you never need a big one."
    },
    {
     "t": "spot",
     "id": "rt-spot-ak-four",
     "title": "A king, and 2 pots left",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 39.5,
     "toCall": 0,
     "hero": [
      "As",
      "Kh"
     ],
     "board": [
      "Kc",
      "9h",
      "5c"
     ],
     "story": "You raised a third time to 19bb with ace-king, and the BTN called. A king comes, with 2 clubs. The pot is 39.5bb, and you act first.",
     "options": [
      {
       "label": "Bet 20bb",
       "grade": "best",
       "why": "2 thirds of their hands stay, and you beat about 8 in 10 of those. The rest of the chips follows on the turn."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "They bet now and then. But pairs and clubs get a free card, and that costs about 5bb."
      },
      {
       "label": "Bet 5bb",
       "grade": "ok",
       "why": "Everybody calls, and most of your chips are still behind when the hand is over."
      }
     ],
     "lesson": "rt-three-raises"
    },
    {
     "t": "spot",
     "id": "rt-spot-kings-ace",
     "title": "Kings under an ace",
     "format": "cash",
     "difficulty": 3,
     "street": "flop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 39.5,
     "toCall": 0,
     "hero": [
      "Ks",
      "Kd"
     ],
     "board": [
      "Ah",
      "8s",
      "3c"
     ],
     "story": "You raised a third time to 19bb with kings, and the BTN called. The flop brings an ace, and you act first.",
     "options": [
      {
       "label": "Bet 39.5bb",
       "grade": "mistake",
       "why": "Half of their hands fold, and an ace stays every time. That costs about 10bb."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "About half of their hands beat you now. A check keeps the pot from growing, and you still win against the rest."
      },
      {
       "label": "All-in for 81bb",
       "grade": "mistake",
       "why": "Only hands that beat you call. That costs about 24bb."
      }
     ],
     "lesson": "rt-three-raises"
    },
    {
     "t": "h",
     "text": "When you have not paid yet"
    },
    {
     "t": "p",
     "text": "Somebody raised, somebody raised again, and you sit in the blinds with nothing but your blind in. How strong the 2 of them are depends mostly on the one who raised again."
    },
    {
     "t": "table",
     "head": [
      "Who raised again",
      "You raise",
      "You call"
     ],
     "rows": [
      [
       "Somebody who thinks, or somebody wild",
       "Aces to jacks, ace-king",
       "Tens, ace-queen suited"
      ],
      [
       "Somebody steady",
       "Aces, kings",
       "Queens, ace-king"
      ],
      [
       "Somebody careful, or who calls a lot",
       "Aces",
       "Kings"
      ]
     ],
     "caption": "You sit in one of the blinds with 100bb, and somebody who thinks raised first. Everything else goes away."
    },
    {
     "t": "spot",
     "id": "rt-spot-aq-cold",
     "title": "Ace-queen after 2 raises",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 12,
     "toCall": 7,
     "hero": [
      "As",
      "Qs"
     ],
     "board": [],
     "story": "The CO raises to 2.5bb. The BTN, who plays few hands and plays them well, makes it 8bb, and the small blind folds. You hold ace-queen suited.",
     "options": [
      {
       "label": "Raise to 19bb",
       "grade": "mistake",
       "why": "More than half of what the BTN does this with is aces, kings, queens or ace-king. The hands that stay mostly beat your queen."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "It looks like a hand for a big evening. But you act first, the BTN is strong, and only 1bb of it is yours."
      },
      {
       "label": "Call 7bb",
       "grade": "ok",
       "why": "Against somebody wild it would be a good call. Against somebody steady it is close, and you act first."
      }
     ],
     "lesson": "rt-three-raises"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "First who, then how much",
     "text": "With 3 raises in, the player matters more than your cards. Think of the last few times they did this. Then count the price."
    }
   ],
   "check": [
    {
     "q": "You need 40% for the last call and hold queens. Against whom do you call?",
     "options": [
      "Somebody careful",
      "Somebody wild",
      "Nobody"
     ],
     "answer": 1,
     "why": "Queens win about 47% against the hands somebody wild does this with, and only about 19% against somebody careful."
    },
    {
     "q": "The third raise got called. 39.5bb are in the middle, 81bb behind. How big does a bet have to be?",
     "options": [
      "About a third of the pot is enough",
      "At least the whole pot",
      "All-in at once"
     ],
     "answer": 0,
     "why": "3 bets of about a third of the pot put all your chips in by the river."
    },
    {
     "q": "Somebody raised, somebody steady re-raised, and you hold ace-jack suited in the big blind. What now?",
     "options": [
      "Call, it is suited",
      "Raise to scare both",
      "Fold"
     ],
     "answer": 2,
     "why": "Somebody steady does this with aces, kings, queens or ace-king more than half the time. You act first, and only 1bb of the pot came from you."
    },
    {
     "q": "Why is a raise called a 4-bet when it is only the third one?",
     "options": [
      "It costs 4 times as much",
      "The big blind counts as the first bet",
      "4 players have to be in"
     ],
     "answer": 1,
     "why": "The blind is bet one, the raise is bet two, the re-raise is bet three. One more is a 4-bet."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "rt-x-aq-think",
   "title": "Ace-queen, and both of them think",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 12,
   "toCall": 7,
   "hero": [
    "As",
    "Qs"
   ],
   "board": [],
   "story": "The CO raises to 2.5bb. The BTN, who thinks and re-raises about 1 hand in 7, makes it 8bb. You hold ace-queen suited in the big blind.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "They do this too often for a fold with one of your best hands."
    },
    {
     "label": "Call 7bb",
     "grade": "best",
     "why": "You need 33%, and against so many hands ace-queen has that easily."
    },
    {
     "label": "Raise to 19bb",
     "grade": "ok",
     "why": "Both fold now and then. But a call keeps their weaker aces and queens in."
    }
   ],
   "lesson": "rt-three-raises"
  },
  {
   "id": "rt-x-kings-careful",
   "title": "Kings against the quiet player",
   "format": "cash",
   "difficulty": 3,
   "street": "preflop",
   "pos": "CO",
   "vs": "BTN",
   "stack": 100,
   "pot": 12,
   "toCall": 5.5,
   "hero": [
    "Ks",
    "Kd"
   ],
   "board": [],
   "story": "You raise to 2.5bb with kings. The button, who has folded nearly everything tonight, makes it 8bb.",
   "options": [
    {
     "label": "Raise to 19bb",
     "grade": "mistake",
     "why": "Queens and ace-king may fold, and aces never do. You chase away what you beat."
    },
    {
     "label": "Call 5.5bb",
     "grade": "best",
     "why": "You are ahead of queens and ace-king and behind aces. The pot stays small enough to find out."
    },
    {
     "label": "Fold",
     "grade": "ok",
     "why": "Very careful. Kings are still too good for that most of the time."
    }
   ],
   "lesson": "rt-raised-again"
  },
  {
   "id": "rt-x-98-late",
   "title": "Nine-eight suited in the big blind",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 4,
   "toCall": 1.5,
   "hero": [
    "9h",
    "8h"
   ],
   "board": [],
   "story": "A player who thinks raises to 2.5bb on the button. The small blind folds, and you hold nine-eight suited.",
   "options": [
    {
     "label": "Call 1.5bb",
     "grade": "best",
     "why": "You need only 27%, and these cards make straights and flushes that nobody expects."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "The button raises more than half of all hands. This one is good enough to see a flop for 1.5bb."
    },
    {
     "label": "Raise to 10bb",
     "grade": "ok",
     "why": "It works nearly half the time. But when they stay, you play a big pot with nine high."
    }
   ],
   "lesson": "rt-answers"
  },
  {
   "id": "rt-x-kq-small",
   "title": "King-queen in the small blind",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "SB",
   "vs": "CO",
   "stack": 100,
   "pot": 4,
   "toCall": 2,
   "hero": [
    "Kh",
    "Qd"
   ],
   "board": [],
   "story": "The CO, who thinks, raises to 2.5bb. The BTN folds, and you are in the small blind with king-queen offsuit.",
   "options": [
    {
     "label": "Raise to 10.5bb",
     "grade": "best",
     "why": "About 1 time in 3 the pot is yours at once. When they stay, 2 high cards still make a good pair."
    },
    {
     "label": "Call 2bb",
     "grade": "ok",
     "why": "Good enough to play. But the big blind may come in, and you act first against both."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "From the CO they raise about 1 hand in 3, and king-queen is ahead of many of them."
    }
   ],
   "lesson": "rt-answers"
  },
  {
   "id": "rt-x-a5-short",
   "title": "Ace-five suited with 20bb",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 20,
   "pot": 4,
   "toCall": 1.5,
   "hero": [
    "Ah",
    "5h"
   ],
   "board": [],
   "story": "You and the button have 20bb each. They think, raise to 2.5bb, and you hold ace-five suited in the big blind.",
   "options": [
    {
     "label": "Raise to 8bb",
     "grade": "ok",
     "why": "It looks smaller, but it promises the rest. If they go all-in, you have to pay it."
    },
    {
     "label": "All-in for 20bb",
     "grade": "best",
     "why": "They fold nearly half of their hands. Against the others your ace and the flush still win about 4 times in 10."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You will not find many better hands for your last 20bb."
    }
   ],
   "lesson": "rt-answers"
  },
  {
   "id": "rt-x-ak-low",
   "title": "Ace-king on low cards",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 20.5,
   "toCall": 0,
   "hero": [
    "As",
    "Kd"
   ],
   "board": [
    "8h",
    "5s",
    "2c"
   ],
   "story": "You re-raised to 10bb with ace-king, and the BTN called. The flop brings 3 low cards, and you act first.",
   "options": [
    {
     "label": "Bet 7bb",
     "grade": "best",
     "why": "Many of their hands have nothing either, and a third of the pot has to work only 1 time in 4."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "Ace-king still wins now and then. But a small bet takes a good part of these pots at once."
    },
    {
     "label": "All-in for 90bb",
     "grade": "mistake",
     "why": "You risk 90bb for 20.5bb. The pairs that call are ahead of you."
    }
   ],
   "lesson": "rt-you-raised-last"
  }
 ]
});
