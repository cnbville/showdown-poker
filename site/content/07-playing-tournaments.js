// Course 7: Playing tournaments
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "playing-tournaments",
 "title": "Playing tournaments",
 "level": "Intermediate",
 "tagline": "Rising blinds, short stacks and prizes",
 "about": "Learn how a tournament differs from a cash game, run one at home, and make good all-in decisions as the blinds rise and the prizes get close.",
 "lessons": [
  {
   "id": "tour-how-they-work",
   "title": "How tournaments work",
   "summary": "One entry, equal chips, rising blinds, a few prizes",
   "minutes": 5,
   "goals": [
    "Explain how a tournament differs from a cash game",
    "Work out the prizes from the entries",
    "Know why you need both patience and chips"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A tournament lets a whole group play a full evening for one small, fixed price. The cards and the betting are the same as in a cash game. The chips work very differently, and that changes some of your decisions."
    },
    {
     "t": "p",
     "text": "Everyone pays the same entry and gets the same stack of chips. The blinds rise on a clock. When your chips are gone you are out, and play goes on until one player holds every chip. The last few players share the prizes."
    },
    {
     "t": "table",
     "head": [
      "What",
      "Cash game",
      "Tournament"
     ],
     "rows": [
      [
       "Your chips",
       "Worth their face value in money",
       "Only count inside the tournament"
      ],
      [
       "Blinds",
       "Stay the same all night",
       "Rise every few minutes"
      ],
      [
       "Out of chips",
       "Buy more and play on",
       "You are out, unless rebuys are allowed"
      ],
      [
       "Leaving",
       "Any time, with your chips",
       "You stay until you are out or it ends"
      ],
      [
       "What you can win",
       "Whatever you win in pots",
       "A share of the prizes"
      ]
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Entry",
       "def": "The fixed price each player pays to get into a tournament."
      },
      {
       "term": "Level",
       "def": "A period of the tournament with fixed blinds. When the time is up, the blinds go up."
      },
      {
       "term": "Ante",
       "def": "An extra forced bet on top of the blinds. In many tournaments the big blind posts one ante of 1bb for the whole table."
      },
      {
       "term": "Rebuy",
       "def": "Paying for a new stack after you lose your chips. The host decides whether and until when this is allowed."
      },
      {
       "term": "In the money",
       "def": "Having outlasted enough players to be sure of a prize."
      }
     ]
    },
    {
     "t": "h",
     "text": "Where the money goes"
    },
    {
     "t": "formula",
     "name": "Prize pool",
     "expr": "entries × price, then split by share",
     "lines": [
      "8 players at 10 each: 8 × 10 = 80",
      "1st place 50%: 40",
      "2nd place 30%: 24",
      "3rd place 20%: 16",
      "3rd place gets the entry of 10 back plus 6. The other 5 players get nothing"
     ]
    },
    {
     "t": "quiz",
     "q": "Ten friends each pay 20. The prizes are split 50/30/20. How much does 2nd place get?",
     "options": [
      "30",
      "60",
      "100",
      "40"
     ],
     "answer": 1,
     "why": "The prize pool is 10 × 20 = 200, and 30% of 200 is 60."
    },
    {
     "t": "h",
     "text": "Two jobs at once"
    },
    {
     "t": "p",
     "text": "You have to stay in, because a lost stack usually cannot be replaced. You also have to win chips, because the blinds keep growing. Say you still have 5,000 chips when the blinds reach 400/800. One full round of folding then costs 1,200, almost a quarter of your stack."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Hiding for hours",
     "text": "Many new players fold everything and hope the others knock each other out. The rising blinds take their stack bit by bit, and when a good hand finally comes there is little left to win with. Early on, play your normal good hands."
    },
    {
     "t": "p",
     "text": "Most entries win nothing, even for good players, so results swing more than in a cash game. Treat the entry as the price of the evening. If you play often, set aside more buy-ins than you would for cash games. Choose Tournaments below to see the school's guide: 40, 60 or 100 entries, depending on your comfort level."
    },
    {
     "t": "widget",
     "id": "bankroll"
    }
   ],
   "check": [
    {
     "q": "You have 7,000 chips and want to go home early. What are they worth in cash?",
     "options": [
      "7,000 in the currency you play in",
      "Your entry back",
      "Nothing by themselves",
      "A share of the prize pool equal to your chips"
     ],
     "answer": 2,
     "why": "Tournament chips cannot be cashed in. Only the finishing places are paid, so do not enter unless you can stay."
    },
    {
     "q": "Six players pay 10 each. First gets 40 and second gets the rest. What does second place get?",
     "options": [
      "10",
      "20",
      "24",
      "30"
     ],
     "answer": 1,
     "why": "The prize pool is 6 × 10 = 60. After 40 for first place, 20 is left."
    },
    {
     "q": "Which player is following a good early plan?",
     "options": [
      "Ana folds everything until half the table is gone",
      "Ben goes all-in often to double up fast or go home",
      "Cleo limps into every pot while the blinds are small",
      "Dev raises his usual good hands and folds the rest"
     ],
     "answer": 3,
     "why": "The blinds are small early, so there is no hurry and no reason to hide. Normal good poker wins chips without wild risks."
    },
    {
     "q": "You lose all your chips in level 2. Rebuys are allowed until the end of level 4. What can you do?",
     "options": [
      "Pay again and get a new stack",
      "Borrow chips from the big stack",
      "Wait and come back when one table is left",
      "Nothing, you are out for good"
     ],
     "answer": 0,
     "why": "A rebuy is a new stack for a new payment while the rebuy period is open. Once it closes, losing your chips ends your tournament."
    }
   ]
  },
  {
   "id": "tour-home-tournament",
   "title": "Run a home tournament",
   "summary": "Chips, levels, rebuys and prizes for one table",
   "minutes": 6,
   "goals": [
    "Pick starting stacks and blind levels for one table",
    "Estimate when the tournament will end",
    "Agree rebuys, breaks and prizes before the first hand"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Your friends arrive at 7 and want to be done by about 10. The starting stacks and the blind levels decide whether that works, so plan them before anyone sits down."
    },
    {
     "t": "p",
     "text": "Here is a plan for 8 players that you can copy. Each player starts with 5,000 chips and a level lasts 15 minutes. Use a phone timer that everyone can hear."
    },
    {
     "t": "table",
     "head": [
      "Level",
      "Blinds",
      "Starts after"
     ],
     "rows": [
      [
       "1",
       "25 / 50",
       "0:00"
      ],
      [
       "2",
       "50 / 100",
       "0:15"
      ],
      [
       "3",
       "75 / 150",
       "0:30"
      ],
      [
       "4",
       "100 / 200",
       "0:45"
      ],
      [
       "5",
       "150 / 300",
       "1:00"
      ],
      [
       "6",
       "200 / 400",
       "1:15"
      ],
      [
       "7",
       "300 / 600",
       "1:30"
      ],
      [
       "8",
       "400 / 800",
       "1:45"
      ],
      [
       "9",
       "600 / 1,200",
       "2:00"
      ],
      [
       "10",
       "1,000 / 2,000",
       "2:15"
      ]
     ],
     "caption": "8 players, 5,000 chips each, 15-minute levels. Breaks come on top."
    },
    {
     "t": "p",
     "text": "For each stack of 5,000, hand out 8 chips of 25, 8 of 100, 4 of 500 and 2 of 1,000. That is 22 chips per player and starts everyone with 100 big blinds."
    },
    {
     "t": "h",
     "text": "When will it end?"
    },
    {
     "t": "formula",
     "name": "Finish estimate",
     "expr": "all chips in play / 20 = the big blind near the end",
     "lines": [
      "8 × 5,000 = 40,000 chips in play",
      "40,000 / 20 = 2,000",
      "A big blind of 2,000 is level 10, which starts after 2 hours 15 minutes"
     ]
    },
    {
     "t": "p",
     "text": "It is a rule of thumb. At that point the last two players have 10 big blinds each on average, so all-ins come quickly. A lucky hand can end the night sooner, and a careful pair can make it last longer."
    },
    {
     "t": "quiz",
     "q": "You keep the same plan but use 10-minute levels. After how long does level 10 start?",
     "options": [
      "1 hour 30 minutes",
      "1 hour 40 minutes",
      "2 hours 15 minutes",
      "3 hours"
     ],
     "answer": 0,
     "why": "Nine levels come before level 10, and 9 × 10 minutes is 90 minutes. Shorter levels give a shorter night with less room for patient play."
    },
    {
     "t": "h",
     "text": "Agree this before the first hand"
    },
    {
     "t": "list",
     "items": [
      "**Rebuys:** allowed or not, at what price, and until when. A common choice is once per player, until the end of level 4.",
      "**Break:** stop for 10 minutes when level 5 ends, about halfway.",
      "**Small chips:** from 200/400 on nobody needs the 25s. Swap them for bigger chips during that break and round leftovers up.",
      "**Ante:** simplest is none. If you want more action late on, let the big blind add 1bb from level 6.",
      "**Prizes:** write them down where everyone can see them."
     ]
    },
    {
     "t": "table",
     "head": [
      "Players",
      "Prize pool at 10 each",
      "Prizes"
     ],
     "rows": [
      [
       "6",
       "60",
       "40 and 20"
      ],
      [
       "8",
       "80",
       "40, 24 and 16"
      ],
      [
       "10",
       "100",
       "50, 30 and 20"
      ]
     ],
     "caption": "Paying about a third of the players keeps most people interested. Rebuys are added to the pool."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Blinds that start too high",
     "text": "Starting 5,000 chips at 200/400 gives everyone 12.5bb. People are all-in from the first hands and someone goes home after ten minutes. Aim for 50 to 100 big blinds at the start and save the high blinds for the end."
    }
   ],
   "check": [
    {
     "q": "Six players start with 5,000 chips each. At about which big blind is the tournament nearly over?",
     "options": [
      "500",
      "1,000",
      "1,500",
      "3,000"
     ],
     "answer": 2,
     "why": "There are 30,000 chips in play, and a twentieth of that is 1,500."
    },
    {
     "q": "Eight players normally start with 5,000 chips each. You double every stack to 10,000 and keep the same levels. What happens?",
     "options": [
      "It lasts longer, because stacks stay deep",
      "It ends sooner, because players bet more and the pots are bigger",
      "Nothing changes, because everyone still starts equal",
      "The prizes double as well"
     ],
     "answer": 0,
     "why": "With 80,000 chips in play the estimate points to a big blind of 4,000, twice as high as before. The blinds need more levels to get there, so expect a longer night."
    },
    {
     "q": "Rebuys were allowed and 4 players each bought a second stack of 5,000. What does the host need to expect?",
     "options": [
      "Smaller prizes, because more players share them",
      "An earlier finish",
      "Lower blinds, to make up for the extra chips",
      "A later finish and a bigger prize pool"
     ],
     "answer": 3,
     "why": "Every rebuy adds an entry to the pool and 5,000 chips to the table. More chips in play means the blinds need longer to catch up."
    },
    {
     "q": "The blinds go 25/50, 50/100, 75/150, 100/200, 150/300, 200/400, 300/600 and up from there in hundreds. When can the 25 chips leave the table?",
     "options": [
      "When level 3 starts, at 75/150",
      "When level 6 starts, at 200/400",
      "When the first player is out",
      "When level 10 starts, at 1,000/2,000"
     ],
     "answer": 1,
     "why": "The small blinds of 75 and 150 still need 25s. From 200/400 on, every blind can be paid with 100s and bigger chips."
    }
   ]
  },
  {
   "id": "tour-stack-plans",
   "title": "Your stack sets your plan",
   "summary": "Count big blinds, then choose your plan",
   "minutes": 7,
   "goals": [
    "Turn your chips into big blinds at any level",
    "Pick the right plan for a deep, medium or short stack",
    "Say why stealing the blinds pays more once there is an ante"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You start with 5,000 chips, win one pot, lose one pot, and an hour later you still have 5,000. It feels as if nothing happened, yet your stack has lost most of its power."
    },
    {
     "t": "table",
     "head": [
      "Blinds",
      "5,000 chips are"
     ],
     "rows": [
      [
       "25 / 50",
       "100bb"
      ],
      [
       "50 / 100",
       "50bb"
      ],
      [
       "100 / 200",
       "25bb"
      ],
      [
       "200 / 400",
       "12.5bb"
      ],
      [
       "300 / 600",
       "about 8bb"
      ]
     ],
     "caption": "Divide your chips by the big blind. Do it again every time the blinds go up."
    },
    {
     "t": "h",
     "text": "Three zones"
    },
    {
     "t": "list",
     "items": [
      "**Above 40bb:** play much like a cash game. You have room for calls, draws and small pairs.",
      "**15bb to 40bb:** steal the blinds more, call raises less, and avoid hands that need to hit something big, such as 5-4 suited.",
      "**Under 15bb:** get ready to move all-in or fold before the flop."
     ]
    },
    {
     "t": "p",
     "text": "These borders are a guide. What counts is the smaller stack in the hand: with 60bb against an opponent with 12bb, you are playing a 12bb hand."
    },
    {
     "t": "h",
     "text": "Why stealing pays"
    },
    {
     "t": "p",
     "text": "Count only the times everyone folds. You risk 2.5bb to win the 1.5bb in the blinds, so the raise must work 2.5 / (2.5 + 1.5) = 63% of the time. When the BB also posts a 1bb ante, there is 2.5bb to win, and 2.5 / (2.5 + 2.5) = 50% is enough. For a stack of 20bb, winning that 2.5bb adds an eighth without a showdown."
    },
    {
     "t": "widget",
     "id": "ev",
     "win": 55,
     "pot": 2.5,
     "cost": 2.5
    },
    {
     "t": "p",
     "text": "This is a steal that works 55% of the time with an ante: it earns 0.25bb on average. Now slide what you win down to 1.5bb, as if there were no ante. The same steal loses 0.3bb. In a real hand you also win some of the pots where somebody calls."
    },
    {
     "t": "spot",
     "id": "tour-lsp-fours-60",
     "title": "Pair of fours, 60bb deep",
     "format": "tournament",
     "difficulty": 1,
     "street": "preflop",
     "pos": "BTN",
     "vs": "UTG",
     "stack": 60,
     "pot": 5,
     "toCall": 2.5,
     "hero": [
      "4s",
      "4d"
     ],
     "board": [],
     "story": "There is a 1bb ante. UTG raises to 2.5bb and everyone folds to you on the button. You both started with 60bb.",
     "options": [
      {
       "label": "Call 2.5bb",
       "grade": "best",
       "why": "You act last, the price is small, and there is up to 57.5bb more to win when a third 4 comes. If the flop misses you, you can fold cheaply."
      },
      {
       "label": "Fold",
       "grade": "ok",
       "why": "You lose nothing and UTG has a strong range. With stacks this deep, a call in position can earn a bit more."
      },
      {
       "label": "Raise to 7.5bb",
       "grade": "mistake",
       "why": "Hands you beat mostly fold and bigger pairs continue. You also make the pot big with a hand that wants to see a cheap flop."
      }
     ],
     "lesson": "tour-stack-plans"
    },
    {
     "t": "spot",
     "id": "tour-lsp-fours-18",
     "title": "Pair of fours, 18bb deep",
     "format": "tournament",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BTN",
     "vs": "UTG",
     "stack": 18,
     "pot": 5,
     "toCall": 2.5,
     "hero": [
      "4s",
      "4d"
     ],
     "board": [],
     "story": "The same table an hour later, after the blinds have gone up. There is a 1bb ante, UTG raises to 2.5bb and everyone folds to you on the button. You both started with 18bb.",
     "options": [
      {
       "label": "Call 2.5bb",
       "grade": "mistake",
       "why": "A pair hits its set on the flop only about 1 time in 8.5. With 15.5bb left to bet there is too little to win to pay for all the misses."
      },
      {
       "label": "All-in 18bb",
       "grade": "ok",
       "why": "UTG has to fold about half the time for this to break even, because fours win only about 35% when called. Keep it for opponents who open too many hands."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "At 18bb a small pair no longer gets paid enough when it hits, and UTG's range is too strong to push around. Wait for a pot nobody has entered."
      }
     ],
     "lesson": "tour-stack-plans"
    },
    {
     "t": "formula",
     "name": "Why depth matters for small pairs",
     "expr": "cost × misses / hits = what each hit must win",
     "lines": [
      "A call of 2.5bb misses 88.2% and hits 11.8%",
      "2.5 × 88.2 / 11.8 = about 18.7bb needed per hit, including the 5bb already in the pot",
      "At 18bb: 5bb in the pot + 15.5bb left to bet = 20.5bb, and only if you win UTG's whole stack every time",
      "At 60bb: 5bb + 57.5bb = 62.5bb at the most",
      "Nobody pays you a whole stack every time. That is why the rule from Implied odds asks for stacks of 15 to 20 times the call"
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Counting chips and forgetting the blinds",
     "text": "A big pile can be a short stack. Before every hand, know your stack in big blinds and the stacks of the players still to act. Then choose the plan."
    }
   ],
   "check": [
    {
     "q": "You have 9,000 chips and the blinds are 300/600. Which plan fits?",
     "options": [
      "Deep stack: play like a cash game",
      "At 15bb: steal, and get ready for all-in or fold",
      "At 30bb: steal, and call raises with small pairs and suited cards",
      "No plan is needed while you have the most chips"
     ],
     "answer": 1,
     "why": "9,000 / 600 is 15bb, the border between the two lower zones. You can still steal with a normal raise. At 400/800 the same chips are about 11bb, close to all-in or fold."
    },
    {
     "q": "Why does an ante make stealing better?",
     "options": [
      "Opponents need a better hand to call than before",
      "A steal costs fewer chips",
      "There is more to win for the same raise",
      "The big blind may no longer raise"
     ],
     "answer": 2,
     "why": "The raise still costs 2.5bb, but it now wins 2.5bb in place of 1.5bb. Break-even drops from 63% to 50%."
    },
    {
     "q": "You hold 6h 5h in the HJ with 20bb. UTG raised to 2.5bb. What is the main problem with calling?",
     "cards": [
      "6h",
      "5h"
     ],
     "options": [
      "Suited cards lose value when there is an ante",
      "You would have to act before UTG on the flop, turn and river",
      "Stacks are too short to pay for all the misses",
      "You should save such hands for the big blind"
     ],
     "answer": 2,
     "why": "Suited connectors need deep stacks. At 20bb the call costs an eighth of your stack and the big wins are too small."
    },
    {
     "q": "You have 50bb. The only other player in the pot has 11bb. How deep is this hand?",
     "options": [
      "11bb",
      "39bb",
      "50bb",
      "61bb"
     ],
     "answer": 0,
     "why": "Only the smaller stack can be won or lost between the two of you, so you plan for 11bb."
    }
   ]
  },
  {
   "id": "tour-push-or-fold",
   "title": "All-in or fold",
   "summary": "A simple, strong plan with 10bb or less",
   "minutes": 7,
   "goals": [
    "Know when to stop making normal raises",
    "Choose hands to push from each seat",
    "Explain why calling an all-in takes a better hand than making one"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "With 10bb left, many players tighten up and wait for aces. A short stack has one strong weapon, the all-in that nobody wants to call, and it gets weaker with every blind you pay."
    },
    {
     "t": "p",
     "text": "A normal raise to 2.5bb uses a quarter of a 10bb stack. If someone moves all-in behind you, you must either fold and lose that quarter or call in a spot you did not choose. With about 10bb or less, going all-in or folding is simpler and usually better."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Short stack",
       "def": "A stack that is small compared with the blinds, about 15bb or less."
      },
      {
       "term": "Push",
       "def": "Moving all-in, usually before the flop with a short stack."
      },
      {
       "term": "Fold equity",
       "def": "The part of a bet's value that comes from opponents folding."
      }
     ]
    },
    {
     "t": "p",
     "text": "A push wins in two ways: everyone folds, or you get called and your hand holds up. With a 1bb ante there is 2.5bb in the middle before anyone acts. On 10bb, picking that up without a showdown adds 25% to your stack."
    },
    {
     "t": "formula",
     "name": "A 10bb push from the BTN with Ad 5c",
     "expr": "folds × 2.5bb + calls × average result",
     "lines": [
      "Say both blinds fold 65% of the time: 0.65 × 2.5 = +1.6bb",
      "Called 35%, and you win 40% of those pots. Say the BB calls: a win is 11.5bb, the BB's 10bb plus the small blind and the ante",
      "When called: 0.4 × 11.5 − 0.6 × 10 = −1.4bb, and 0.35 × −1.4 = −0.5bb",
      "Total: about +1.1bb, compared with 0 for a fold"
     ]
    },
    {
     "t": "p",
     "text": "Those numbers are an example. How often people fold depends on your opponents and on your seat. The pattern is what matters: the folds earn the money and the called hands give some of it back."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "Ad",
      "5c"
     ],
     "villain": [
      "Kh",
      "Qs"
     ]
    },
    {
     "t": "p",
     "text": "A called push is often still alive. Ace-five is about a 58% to 42% favorite over king-queen. Change the king to an ace to see the bad case, when the caller holds a better ace."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "A push list you already know",
     "text": "When everyone has folded to you and you have about 10bb, push the hands on the opening chart for your seat. It is a simplification that counts chips only. In late seats, above all the SB, you can push more hands than the chart shows."
    },
    {
     "t": "spot",
     "id": "tour-lsp-push-fives",
     "title": "Fives with 8bb",
     "format": "tournament",
     "difficulty": 1,
     "street": "preflop",
     "pos": "CO",
     "stack": 8,
     "pot": 2.5,
     "toCall": 1,
     "hero": [
      "5h",
      "5c"
     ],
     "board": [],
     "story": "There is a 1bb ante. UTG and HJ fold, and you are in the cutoff with 8bb. The next level starts in two minutes.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "A pair with everyone folded to you is one of the better chances you will get. Each round costs you 2.5bb in blinds and ante, so waiting shrinks the push."
      },
      {
       "label": "Raise to 2.5bb",
       "grade": "ok",
       "why": "It can win the blinds, but anyone may push over you, and you have to call with a small pair anyway. All-in gets more folds."
      },
      {
       "label": "All-in 8bb",
       "grade": "best",
       "why": "You are first in with only three players behind. They fold most hands, and a pair of fives still wins a fair share when it is called."
      },
      {
       "label": "Call 1bb",
       "grade": "mistake",
       "why": "This lets the blinds see a flop cheaply, and most flops bring higher cards. You give up the folds that make a short stack work."
      }
     ],
     "lesson": "tour-push-or-fold"
    },
    {
     "t": "spot",
     "id": "tour-lsp-call-kts",
     "title": "King-ten against a push",
     "format": "tournament",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BTN",
     "vs": "UTG",
     "stack": 10,
     "pot": 12.5,
     "toCall": 10,
     "hero": [
      "Kd",
      "Td"
     ],
     "board": [],
     "story": "There is a 1bb ante. UTG, a sensible player, moves all-in for 10bb. HJ and CO fold. You are on the button with 22bb.",
     "options": [
      {
       "label": "Call 10bb",
       "grade": "mistake",
       "why": "You need about 44% and win about 40% against the hands on the UTG chart. The two blinds behind you could also hold a better hand."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "You would push this hand yourself from any seat, because opponents fold. A caller gets no folds and has to win at the showdown."
      }
     ],
     "lesson": "tour-push-or-fold"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Calling an all-in",
     "text": "The pusher can win by folds and you cannot, so call with fewer hands than you would push. Against 10bb from UTG, pairs of 8s or better and AQ or better are a sensible start. Call wider against late seats and very short stacks, when the price is better."
    }
   ],
   "check": [
    {
     "q": "You are on the BTN with 9bb and everyone has folded to you. Why is all-in with K8o better than waiting for a strong hand?",
     "options": [
      "K8o is a favorite over most of the hands that will call",
      "The blinds have to fold when they are short",
      "Folds earn chips now, and waiting costs blinds",
      "It looks weak, so you will get called more often"
     ],
     "answer": 2,
     "why": "The push earns its profit from folds. When it is called, K8o is usually behind, yet it still wins some of those pots."
    },
    {
     "q": "Which of these is the common short-stack mistake?",
     "options": [
      "Pushing a small pair when first in",
      "Folding until only 3bb is left",
      "Folding KJo to a UTG push",
      "Pushing more hands from the BTN than from UTG"
     ],
     "answer": 1,
     "why": "With 3bb, almost any big blind gets a good price to call, so your all-in gets few folds. Use your stack while it can still make people fold."
    },
    {
     "q": "A player pushes 10bb with A8 suited from the CO. Another player folds A8 suited against a 10bb push from UTG. Who made the mistake?",
     "options": [
      "Neither of them",
      "The player who pushed",
      "The player who folded",
      "Both of them"
     ],
     "answer": 0,
     "why": "The push can win by folds, and A8s is on the CO chart. The caller has no folds to hope for and faces a stronger UTG range, so folding is fine."
    },
    {
     "q": "You have 10bb and there is 2.5bb in the middle. How much does your stack grow when everyone folds to your push?",
     "options": [
      "10%",
      "15%",
      "40%",
      "25%"
     ],
     "answer": 3,
     "why": "You add 2.5bb to a stack of 10bb, and 2.5 / 10 is 25%."
    }
   ]
  },
  {
   "id": "tour-icm",
   "title": "What your chips are worth",
   "summary": "Why the chips you lose cost more than you gain",
   "minutes": 6,
   "goals": [
    "Explain why double the chips is less than double the money",
    "Use the tool to turn stacks into prize money",
    "Know why close all-in calls get worse near the prizes"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Four friends have equal stacks and three prizes are left. You double up by knocking one of them out. You now have twice the chips, but the value of your spot in the tournament has not doubled."
    },
    {
     "t": "p",
     "text": "The reason is the prize list. Even a player who wins every chip gets first prize only, and the rest goes to 2nd and 3rd place. So each extra chip adds a little less prize money than the one before it."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "ICM",
       "def": "Independent Chip Model: a way to turn tournament stacks into prize money by estimating how often each stack finishes in each place."
      }
     ]
    },
    {
     "t": "p",
     "text": "Example: prizes of 50, 30 and 20, and four stacks of 25 chips each. The four stacks are equal, so each one is worth a quarter of the 100 in prizes: 25. Then one player knocks another out."
    },
    {
     "t": "widget",
     "id": "icm",
     "stacks": [
      50,
      25,
      25
     ],
     "prizes": [
      50,
      30,
      20
     ]
    },
    {
     "t": "table",
     "head": [
      "Player",
      "Chips",
      "Prize value"
     ],
     "rows": [
      [
       "The winner of the all-in",
       "25 to 50",
       "25 to about 38.3, up 13.3"
      ],
      [
       "The loser",
       "25 to 0",
       "25 to 0, down 25"
      ],
      [
       "Each player who watched",
       "25 to 25",
       "25 to about 30.8, up 5.8"
      ]
     ],
     "caption": "The winner gained less than the loser lost. The two who folded picked up the difference."
    },
    {
     "t": "h",
     "text": "What a call needs"
    },
    {
     "t": "formula",
     "name": "Break-even for a call",
     "expr": "value if you fold / value if you win, when losing leaves you 0",
     "lines": [
      "Fold and keep 25",
      "Win and have about 38.3, lose and have 0",
      "25 / 38.3 = about 65%"
     ]
    },
    {
     "t": "p",
     "text": "In a cash game an even all-in like this needs 50%. Here you need about 65%, before you count any blinds already in the pot. AK offsuit wins about 43% of the time against a pair of queens and about 74% against AQ offsuit. So call when you expect to be well ahead, and pass on coin flips."
    },
    {
     "t": "quiz",
     "q": "In the tool above, set the prizes to 100, 0 and 0, so the winner takes everything. What is the stack of 50 worth now?",
     "options": [
      "About 38.3",
      "50",
      "25",
      "100"
     ],
     "answer": 1,
     "why": "With one prize there is nothing for 2nd or 3rd place. Half the chips means half the money, and an even all-in needs 50% again."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Half the chips, half the money",
     "text": "With several prizes left, a stack of 50 out of 100 chips is worth about 38 here. Many players see only the chips and call for their whole tournament on a coin flip."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "What the model leaves out",
     "text": "ICM looks at stacks and prizes only. It ignores who plays better, whose turn it is to pay the blinds and who acts last. Use it as a guide. The habit to take to the table: when an all-in could knock you out before the prizes, ask for a clearly better hand."
    }
   ],
   "check": [
    {
     "q": "Why is doubling your stack worth less than double the prize money?",
     "options": [
      "The host keeps part of the pool",
      "The blinds rise faster once somebody has doubled up",
      "First place wins only part of the prizes",
      "Big stacks play worse than small ones"
     ],
     "answer": 2,
     "why": "All the chips together win first prize and no more. The other prizes go to other players, so extra chips lose value."
    },
    {
     "q": "Two of your three opponents go all-in against each other and you fold. Three prizes are left. What usually happens to your stack's value when one of them is knocked out?",
     "options": [
      "It goes up although you won no chips",
      "It stays the same, since your chips are the same",
      "It goes down because the winner has more chips",
      "It becomes the value of 3rd prize"
     ],
     "answer": 0,
     "why": "You moved one place closer to the bigger prizes. In the example, each player who watched went from 25 to about 30.8."
    },
    {
     "q": "Four equal stacks, prizes of 50, 30 and 20. Someone moves all-in. You are fairly sure it is a coin flip. What is the best choice?",
     "options": [
      "Call, because a double-up wins the tournament",
      "Call, because 50% is break-even",
      "Call only when you are the big blind",
      "Fold, because you need about 65%"
     ],
     "answer": 3,
     "why": "You would risk 25 in prize value to gain about 13.3. A coin flip is far from enough."
    },
    {
     "q": "In which tournament do your chips behave most like cash-game money?",
     "options": [
      "Three prizes that are nearly equal",
      "One prize, and the winner takes all",
      "Prizes of 50, 30 and 20",
      "A large field with many small prizes"
     ],
     "answer": 1,
     "why": "With a single prize, a share of the chips is worth the same share of the money. The more is paid to other places, the bigger the gap."
    }
   ]
  },
  {
   "id": "tour-bubble",
   "title": "Bubble and final table",
   "summary": "Big stacks press, middle stacks wait",
   "minutes": 7,
   "goals": [
    "Name the job of a big, a middle and a short stack",
    "Decide whom to attack and whom to avoid",
    "Use the same thinking at every prize jump"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Four players left, three prizes. The next one out goes home with nothing, and everybody knows it. Some players freeze here, and a good player collects chips while they do."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Bubble",
       "def": "The stage when one more player going out means all the others win a prize."
      },
      {
       "term": "Prize jump",
       "def": "The difference in money between one finishing place and the next."
      },
      {
       "term": "Final table",
       "def": "The last table of a tournament, where the biggest prizes are decided."
      }
     ]
    },
    {
     "t": "widget",
     "id": "icm",
     "stacks": [
      40,
      30,
      20,
      10
     ],
     "prizes": [
      50,
      30,
      20
     ]
    },
    {
     "t": "p",
     "text": "The stack of 40 is worth about 33.6 and the stack of 30 about 29.5. The smallest stack of 10 is still worth about 13.3, because somebody else might go out first. Each stack has a different amount to fear."
    },
    {
     "t": "h",
     "text": "Who can hurt you?"
    },
    {
     "t": "table",
     "head": [
      "The 30 stack calls all-in against",
      "It needs about"
     ],
     "rows": [
      [
       "The 40 stack, which can knock you out",
       "73%"
      ],
      [
       "The 20 stack, which costs you two thirds",
       "60%"
      ],
      [
       "The 10 stack, which costs you a third",
       "54%"
      ]
     ],
     "caption": "From the same model, with blinds left out. A cash game would need 50%."
    },
    {
     "t": "p",
     "text": "For the first row, losing leaves you 0. Folding keeps 29.5, and winning gives you 60 chips worth about 40.5. Then 29.5 / 40.5 is about 73%, and few hands win that often against a sensible all-in range. In the other rows you keep some chips when you lose, so you need less."
    },
    {
     "t": "list",
     "items": [
      "**Big stack:** raise often, above all when middle stacks are in the blinds. They need very good hands to fight back.",
      "**Middle stack:** stay out of big pots with any stack that covers you, which means it has more chips than you. Take your chances against smaller ones.",
      "**Short stack:** pick one good all-in while it can still make people fold. If a shorter stack is about to pay the blinds, you can wait a little longer."
     ]
    },
    {
     "t": "spot",
     "id": "tour-lsp-bubble-steal",
     "title": "The leader on the bubble",
     "format": "tournament",
     "difficulty": 2,
     "street": "preflop",
     "pos": "CO",
     "stack": 15,
     "pot": 2.5,
     "toCall": 1,
     "hero": [
      "Ac",
      "7d"
     ],
     "board": [],
     "story": "Four players left, three get paid, and there is a 1bb ante. You lead with 20bb and act first. BTN has 5bb, SB 15bb and BB 10bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "The CO chart folds this hand, so it costs little. But the bubble is when a leader's raises work most often, and you would miss that."
      },
      {
       "label": "Raise to 2.5bb",
       "grade": "best",
       "why": "SB and BB can only fight back by risking their whole tournament, so they fold many decent hands. An ace also makes it less likely that they hold one."
      },
      {
       "label": "All-in 20bb",
       "grade": "ok",
       "why": "It puts everyone to the test, but it risks up to 15bb to win 2.5bb. A normal raise gets most of the same folds for less."
      },
      {
       "label": "Call 1bb",
       "grade": "mistake",
       "why": "A limp gives up the pressure that makes your big stack valuable. The blinds see a flop at a low price."
      }
     ],
     "lesson": "tour-bubble"
    },
    {
     "t": "spot",
     "id": "tour-lsp-bubble-fold",
     "title": "Ace-ten against the leader",
     "format": "tournament",
     "difficulty": 3,
     "street": "preflop",
     "pos": "BB",
     "vs": "SB",
     "stack": 15,
     "pot": 16,
     "toCall": 13,
     "hero": [
      "Ah",
      "Tc"
     ],
     "board": [],
     "story": "Four players left, three get paid 50, 30 and 20. The others have 10bb and 5bb and fold. The leader in the SB, who started with 20bb, moves all-in. You had 15bb and posted the big blind and a 1bb ante.",
     "options": [
      {
       "label": "Call 13bb",
       "grade": "mistake",
       "why": "For chips alone you need about 45%, and AT beats that. In prize money you need about 69%, and AT wins only about 63% even if the leader pushes every hand."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "You keep 13bb and stay ahead of two shorter stacks that may go out first. Losing here means no prize at all."
      }
     ],
     "lesson": "tour-bubble"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Two big stacks clash",
     "text": "The two largest stacks go all-in with fair hands while somebody sits there with 2bb. The tiny stack is the one who profits. Before you play a big pot on the bubble, look around for the shortest stack."
    },
    {
     "t": "p",
     "text": "Once the bubble bursts, the pressure drops for a while and short stacks start pushing again. It comes back at every prize jump: with prizes of 50, 30 and 20, going out 3rd is worth 20 and lasting one place longer is worth 30."
    }
   ],
   "check": [
    {
     "q": "It is the bubble and you have an average stack. Whose raise should you respect the most?",
     "options": [
      "The shortest stack's all-in",
      "The raise of a stack that covers you",
      "The raise of anyone who has talked a lot",
      "Every raise the same, since only cards count"
     ],
     "answer": 1,
     "why": "A player with more chips can knock you out before the prizes. A short stack can only cost you part of your chips."
    },
    {
     "q": "You are the big stack. Which blinds are the best target for a steal?",
     "options": [
      "Middle stacks who want to reach the money",
      "A 2bb stack that must call soon anyway",
      "A player who calls everything",
      "The second-biggest stack, to take the lead"
     ],
     "answer": 0,
     "why": "Middle stacks have the most to lose by calling. Tiny stacks and habitual callers do not fold, so your raise loses its point."
    },
    {
     "q": "Five players are left and four get paid. You have 6bb and JTo in the CO. The HJ, who has only 1bb and posts the big blind next hand, folds. The BTN and both blinds have more chips than you and call a lot. What is the best choice?",
     "options": [
      "Limp and hope to see a cheap flop",
      "Push, because JTo is on the CO chart and you are short",
      "Raise to 2.5bb and fold if someone pushes over you",
      "Fold, because the 1bb stack may go out first"
     ],
     "answer": 3,
     "why": "The chart counts chips only. When a shorter stack is about to be all-in, one patient fold can be worth a prize, above all when the players behind you like to call."
    },
    {
     "q": "The bubble has burst and three players are left, with prizes of 50, 30 and 20. What about the pressure?",
     "options": [
      "It is gone, because everyone still playing is sure of a prize",
      "It only matters to the leader",
      "It returns, because the next place is worth 10 more",
      "It is higher than ever for the shortest stack only"
     ],
     "answer": 2,
     "why": "Finishing 2nd in place of 3rd is worth 30 against 20. Every prize jump brings back a smaller version of the bubble."
    }
   ]
  },
  {
   "id": "tour-heads-up",
   "title": "Short-handed and heads-up",
   "summary": "Fewer players, more hands, new seat order",
   "minutes": 6,
   "goals": [
    "Pick the right chart as the table gets smaller",
    "Get the heads-up blinds and order of action right",
    "Play more hands and trust top pair heads-up"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You waited patiently at a full table and it paid off. Now only three players are left, and the same patience slowly gives your chips away. Fewer players means more hands to play."
    },
    {
     "t": "p",
     "text": "With a 1bb ante, one round costs you 2.5bb: small blind, big blind and ante. The round gets shorter every time a player goes out."
    },
    {
     "t": "table",
     "head": [
      "Players left",
      "Hands per round",
      "Cost per hand"
     ],
     "rows": [
      [
       "6",
       "6",
       "about 0.4bb"
      ],
      [
       "4",
       "4",
       "about 0.6bb"
      ],
      [
       "3",
       "3",
       "about 0.8bb"
      ],
      [
       "2",
       "2",
       "1.25bb"
      ]
     ],
     "caption": "2.5bb per round divided by the number of hands. Heads-up, a 20bb stack that folds everything lasts 16 hands."
    },
    {
     "t": "p",
     "text": "The charts work by the number of players still to act. With 5 left, the first seat uses the HJ chart. With 4 left it uses the CO chart, and with 3 left the BTN chart. A seat's name matters less than how many players still act after it."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Short-handed",
       "def": "Playing with fewer players than a full table, for example three or four."
      },
      {
       "term": "Heads-up",
       "def": "Playing with only two players left."
      }
     ]
    },
    {
     "t": "h",
     "text": "Heads-up order"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Blinds",
       "text": "The button posts the small blind. The other player posts the big blind, and the ante if there is one."
      },
      {
       "title": "Before the flop",
       "text": "The button acts first and may fold, call or raise."
      },
      {
       "title": "After the flop",
       "text": "The big blind acts first on the flop, turn and river. The button always acts last."
      }
     ]
    },
    {
     "t": "quiz",
     "q": "Heads-up, you are on the button. You raise and the big blind calls. Who acts first on the flop?",
     "options": [
      "You, because you raised",
      "You, because you posted the small blind",
      "The big blind",
      "Whoever has fewer chips"
     ],
     "answer": 2,
     "why": "After the flop the button acts last, also heads-up. So the big blind goes first on the flop, the turn and the river."
    },
    {
     "t": "widget",
     "id": "range-chart",
     "pos": "BTN"
    },
    {
     "t": "p",
     "text": "This chart has two players behind the button. Heads-up there is only one, and you still act last after the flop, so raise more than it shows: add every king, most queens and most cards that sit close together. In the big blind, defend widely too: call a 2.5bb raise with any pair, ace or king and with most suited or connected cards. With 10bb or less, go back to all-in or fold."
    },
    {
     "t": "spot",
     "id": "tour-lsp-hu-k5",
     "title": "King-five on the button",
     "format": "tournament",
     "difficulty": 1,
     "street": "preflop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 25,
     "pot": 2.5,
     "toCall": 0.5,
     "hero": [
      "Kd",
      "5c"
     ],
     "board": [],
     "story": "Two players left with 25bb each and a 1bb ante. You are on the button, so you posted the small blind and act first.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "At a full table this is a clear fold. Heads-up, K5 wins about 53% against a random hand, and you act last for the rest of the hand."
      },
      {
       "label": "Call 0.5bb",
       "grade": "ok",
       "why": "A cheap flop in position is playable, and some good players mix this in. You give up the chance to win 2.5bb at once."
      },
      {
       "label": "Raise to 2.5bb",
       "grade": "best",
       "why": "One opponent with a random hand folds often enough, and when called you hold a king and act last. This is a normal heads-up raise."
      }
     ],
     "lesson": "tour-heads-up"
    },
    {
     "t": "p",
     "text": "After the flop, one pair goes up in value. An unpaired hand pairs one of its cards on the flop only 32% of the time, so your single opponent has usually missed. At a full table top pair is a good hand. Heads-up, treat it as a strong one, even with a weak kicker: bet it, and do not fold it to one normal bet."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Play for the chips now",
     "text": "With two players left, both already have 2nd prize. With prizes of 50 and 30, only the 20 between them is still open, and 60% of the chips is worth 60% of it. Chips and money move together again, so close all-in calls that were wrong on the bubble are fine."
    }
   ],
   "check": [
    {
     "q": "Four players are left and you act first before the flop. Which opening chart fits?",
     "options": [
      "CO, because three players are behind you",
      "UTG, because you act first",
      "BTN, because a short table always uses the widest chart",
      "HJ, because four players are left"
     ],
     "answer": 0,
     "why": "At a six-seat table the CO also has three players behind it. The number of players still to act decides."
    },
    {
     "q": "Heads-up, who posts the small blind?",
     "options": [
      "The player with fewer chips",
      "The player who lost the last hand",
      "The player who is not on the button",
      "The player on the button"
     ],
     "answer": 3,
     "why": "With two players the button posts the small blind, acts first before the flop and last on every later street."
    },
    {
     "q": "Heads-up you hold Qd 7d in the big blind and the flop is Qs 9c 4h. Your opponent bets half the pot. What do you have for this situation?",
     "cards": [
      "Qd",
      "7d"
     ],
     "board": [
      "Qs",
      "9c",
      "4h"
     ],
     "options": [
      "A weak hand, because of the kicker",
      "A strong hand that should continue",
      "A medium hand that folds to any bet",
      "A draw to three of a kind"
     ],
     "answer": 1,
     "why": "Your one opponent can bet many hands here and seldom holds a better queen. Against the wide range of a heads-up raiser, top pair is well ahead, so a call is easy."
    },
    {
     "q": "Why can you call an all-in more freely heads-up than on the bubble?",
     "options": [
      "Heads-up you always have a better hand than on the bubble",
      "Two players cannot tie",
      "Chips and money move together again",
      "The big blind gets the ante back"
     ],
     "answer": 2,
     "why": "You already have 2nd prize and one prize jump is left. Nobody else can gain from your all-in, so the normal price of the call is a good guide."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "tour-spot-kings-level-one",
   "title": "Kings in the first level",
   "format": "tournament",
   "difficulty": 1,
   "street": "preflop",
   "pos": "BTN",
   "vs": "CO",
   "stack": 100,
   "pot": 11.5,
   "toCall": 7.5,
   "hero": [
    "Ks",
    "Kc"
   ],
   "board": [],
   "story": "First level, no ante, no rebuys, 100bb each. UTG raises to 2.5bb and CO re-raises to 7.5bb. You are on the button and nobody wants to be the first one out.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "Fear of going out early costs you here. Only aces are ahead of kings, and chances like this are how you build a stack before the blinds grow."
    },
    {
     "label": "Call 7.5bb",
     "grade": "ok",
     "why": "You keep your hand hidden and act last. But UTG and the blinds may come along, and kings do best in a big pot against one player."
    },
    {
     "label": "Raise to 18bb",
     "grade": "best",
     "why": "Queens, jacks and AK can still pay you, and the pot grows while you are ahead. Staying in matters, and so does winning chips."
    },
    {
     "label": "All-in 100bb",
     "grade": "ok",
     "why": "You are happy to get the chips in, but this lets jacks and queens fold. A smaller raise keeps more worse hands in."
    }
   ],
   "lesson": "tour-how-they-work"
  },
  {
   "id": "tour-spot-steal-25bb",
   "title": "First in with 25bb",
   "format": "tournament",
   "difficulty": 1,
   "street": "preflop",
   "pos": "HJ",
   "stack": 25,
   "pot": 2.5,
   "toCall": 1,
   "hero": [
    "Kh",
    "9h"
   ],
   "board": [],
   "story": "The blinds have reached 100/200 with a 200 ante and you have 5,000 chips, which is 25bb. UTG folds and you are in the hijack.",
   "options": [
    {
     "label": "All-in 25bb",
     "grade": "mistake",
     "why": "You risk 25bb to win 2.5bb. Most hands you beat fold, and the hands that call are usually ahead of you."
    },
    {
     "label": "Raise to 2.5bb",
     "grade": "best",
     "why": "K9 suited is on the HJ chart, and with the ante you win 2.5bb whenever everyone folds. You can still fold to a re-raise and keep 22.5bb."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "Folding playable hands when everyone has passed is how a medium stack becomes a short one. This hand is good enough to be first in."
    },
    {
     "label": "Call 1bb",
     "grade": "mistake",
     "why": "A limp cannot win the blinds and ante at once. You also invite several players into a pot where you have a medium hand."
    }
   ],
   "lesson": "tour-stack-plans"
  },
  {
   "id": "tour-spot-top-pair-20bb",
   "title": "Top pair with 20bb",
   "format": "tournament",
   "difficulty": 2,
   "street": "flop",
   "pos": "CO",
   "vs": "BB",
   "stack": 20,
   "pot": 27,
   "toCall": 14.5,
   "hero": [
    "As",
    "Jd"
   ],
   "board": [
    "Jc",
    "8c",
    "3s"
   ],
   "story": "You raised to 2.5bb with 20bb, and BB called and paid the 1bb ante. On the flop BB checked, you bet 3bb into 6.5bb, and BB, who has more chips than you, moved all-in.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "With 100bb left, a huge raise could scare you off one pair. Here the pot is already bigger than your remaining stack, and folding top pair is far too careful."
    },
    {
     "label": "Call 14.5bb",
     "grade": "best",
     "why": "You need 14.5 / 41.5, about 35%. Worse jacks, some eights and club draws can all push here. Top pair with an ace is ahead of most of them, and that makes up for the times you run into a set."
    }
   ],
   "lesson": "tour-stack-plans"
  },
  {
   "id": "tour-spot-not-first-in",
   "title": "Someone was first",
   "format": "tournament",
   "difficulty": 2,
   "street": "preflop",
   "pos": "SB",
   "vs": "UTG",
   "stack": 9,
   "pot": 5,
   "toCall": 2,
   "hero": [
    "Kc",
    "Jd"
   ],
   "board": [],
   "story": "There is a 1bb ante and you have 9bb in the small blind. UTG, who has 40bb and plays few hands, raises to 2.5bb. Everyone folds to you.",
   "options": [
    {
     "label": "All-in 9bb",
     "grade": "mistake",
     "why": "UTG would need to add only 6.5bb to a pot of 13.5bb, so few hands fold. KJ wins about 38% against the UTG chart, and you have lost the folds that make a push good."
    },
    {
     "label": "Call 2bb",
     "grade": "mistake",
     "why": "You would spend more than a fifth of your remaining stack to play out of position. KJ often makes a pair that loses to a better kicker."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "You would push KJ if everyone had folded to you. After a tight UTG raise it is often dominated and rarely wins by folds, so keep the 8.5bb for a pot you can enter first."
    }
   ],
   "lesson": "tour-push-or-fold"
  },
  {
   "id": "tour-spot-bb-price",
   "title": "A tiny push into your blind",
   "format": "tournament",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BB",
   "vs": "SB",
   "stack": 4,
   "pot": 6,
   "toCall": 3,
   "hero": [
    "Qd",
    "8c"
   ],
   "board": [],
   "story": "The prizes are still far away. Everyone folds to the SB, who moves all-in for 4bb in total. You posted the big blind and a 1bb ante, and you had 20bb.",
   "options": [
    {
     "label": "Call 3bb",
     "grade": "best",
     "why": "You pay 3bb to win 6bb and need 33%. Q8 wins about 38% even against the hands on the SB chart, and a 4bb stack pushes more hands than that."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "The hand looks weak, but the price decides. You already have the blind and ante in the middle, and losing 3bb more still leaves you with 15bb."
    }
   ],
   "lesson": "tour-push-or-fold"
  },
  {
   "id": "tour-spot-winner-takes-all",
   "title": "Winner takes all",
   "format": "tournament",
   "difficulty": 3,
   "street": "flop",
   "pos": "BTN",
   "vs": "BB",
   "stack": 15,
   "pot": 19,
   "toCall": 12.5,
   "hero": [
    "Ah",
    "8h"
   ],
   "board": [
    "Kh",
    "9h",
    "4c"
   ],
   "story": "Four players left and only first place wins a prize. You had 15bb, the same as the CO and the SB, and raised to 2.5bb after the CO folded. The SB folded. BB, who started with 25bb, called and paid the 1bb ante. BB now moves all-in on the flop.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "With prizes of 50, 30 and 20 this would be right, since the call would need about 58%. With one prize there is no reward for outlasting anyone, so you give up a profitable call."
    },
    {
     "label": "Call 12.5bb",
     "grade": "best",
     "why": "You need 12.5 / 31.5, about 40%. Against KQ you win about 45%, with 9 hearts and 3 aces to help you. You do worse against AK or a set and better against smaller flush draws. With one prize, chips count at full value."
    }
   ],
   "lesson": "tour-icm"
  },
  {
   "id": "tour-spot-bubble-turn",
   "title": "Top pair against the leader",
   "format": "tournament",
   "difficulty": 3,
   "street": "turn",
   "pos": "CO",
   "vs": "BB",
   "stack": 30,
   "pot": 10.5,
   "toCall": 0,
   "hero": [
    "Kh",
    "Jc"
   ],
   "board": [
    "Kd",
    "9s",
    "5c",
    "2h"
   ],
   "story": "Four players left, three get paid. You started with 30bb, the leader with 40bb and the other two with 20bb and 10bb. You raised to 2.5bb. The leader called in the BB, paid the 1bb ante, and called your 2bb bet on the flop. The leader checks the turn.",
   "options": [
    {
     "label": "Check",
     "grade": "best",
     "why": "The board is dry, so a free card rarely hurts you, and the pot stays small against the one stack that covers you. In a cash game a second bet with this hand is fine too, and the practice table's coach would make it. The bubble is what tips it to a check."
    },
    {
     "label": "Bet 5bb",
     "grade": "ok",
     "why": "A 9 or a weaker king may pay, and you are usually ahead, so many good players bet here too. The risk is an all-in from the only player who can knock you out."
    },
    {
     "label": "All-in 25.5bb",
     "grade": "mistake",
     "why": "Worse hands fold, and two pair or a better king calls. You would risk going out without a prize against one of the few hands that can beat you."
    }
   ],
   "lesson": "tour-bubble"
  },
  {
   "id": "tour-spot-hu-river",
   "title": "A heads-up river bet",
   "format": "tournament",
   "difficulty": 2,
   "street": "river",
   "pos": "BB",
   "vs": "BTN",
   "stack": 25,
   "pot": 18,
   "toCall": 6,
   "hero": [
    "Qd",
    "7d"
   ],
   "board": [
    "Qs",
    "9c",
    "4h",
    "2s",
    "6c"
   ],
   "story": "Two players left with 25bb each. BTN raised to 2.5bb, and you called and paid the 1bb ante. You called 3bb on the flop, both checked the turn, and after your check BTN bets 6bb on the river.",
   "options": [
    {
     "label": "All-in 18.5bb",
     "grade": "mistake",
     "why": "Worse hands fold and better ones call. One pair has done its job when it calls and shows down."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "This is six-player caution. Heads-up, BTN normally raises a wide range and often still has nothing on the river, so top pair is far too good for one half-pot bet."
    },
    {
     "label": "Call 6bb",
     "grade": "best",
     "why": "You need 6 / 24, which is 25%. BTN can have a 9, a missed straight draw or a plain bluff, and only a better queen or a rarer strong hand beats you."
    }
   ],
   "lesson": "tour-heads-up"
  }
 ]
});
