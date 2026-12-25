// Course 9: The complete player
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "the-complete-player",
 "title": "The complete player",
 "level": "Advanced",
 "tagline": "Big decisions, steady nerves, honest review",
 "about": "Play for whole stacks with a plan, handle deep stacks and crowded pots, make close river calls, adjust to anyone, and keep improving from your own sessions.",
 "lessons": [
  {
   "id": "pro-spr",
   "title": "Stack-to-pot ratio",
   "summary": "How much is left to bet decides what one pair is worth",
   "minutes": 6,
   "goals": [
    "Work out the stack-to-pot ratio on any flop",
    "Decide early whether your hand can play for the whole stack",
    "Spot when a short stack changes the plan"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A pair of queens can be a hand to put all your chips behind, or a hand to keep in a small pot. The cards are the same both times. The difference is how much money is left to bet compared with the pot."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Stack-to-pot ratio (SPR)",
       "def": "The smaller stack still left to bet divided by the pot on the flop. It tells you how much is still at risk for each chip already in the middle."
      },
      {
       "term": "3-bet pot",
       "def": "A pot that was raised and re-raised before the flop, so it is already big when the flop comes."
      },
      {
       "term": "Commit",
       "def": "To decide that you will put in your whole stack with this hand if the betting goes that far."
      }
     ]
    },
    {
     "t": "formula",
     "name": "Stack-to-pot ratio",
     "expr": "smaller stack left / pot on the flop",
     "lines": [
      "You open to 2.5bb with 100bb and the BB calls",
      "Left: 97.5bb each. Pot: 2.5 + 2.5 + 0.5 = 5.5bb",
      "97.5 / 5.5 = about 18"
     ]
    },
    {
     "t": "p",
     "text": "You met this number briefly in the lesson on bluff 3-bets. Here is how to use it. The betting before the flop sets it: every extra raise makes the pot bigger and the rest of the stack smaller, so the SPR drops fast. These are the usual pots when both players start with 100bb. After the table, set the tool to all three. Its stack slider moves in whole big blinds, so use 98 for 97.5."
    },
    {
     "t": "table",
     "head": [
      "Before the flop",
      "Pot",
      "Left",
      "SPR"
     ],
     "rows": [
      [
       "Raise to 2.5bb, BB calls",
       "5.5bb",
       "97.5bb",
       "About 18"
      ],
      [
       "BB re-raises to 10bb, you call",
       "20.5bb",
       "90bb",
       "4.4"
      ],
      [
       "You make it 22bb, BB calls",
       "44.5bb",
       "78bb",
       "About 1.8"
      ]
     ],
     "caption": "You are in a seat from UTG to BTN and the SB has folded, so its 0.5bb is in every pot."
    },
    {
     "t": "widget",
     "id": "spr",
     "stack": 90,
     "pot": 20.5
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Three bands for one pair",
     "text": "**SPR 3 or lower:** top pair or an overpair can play for the whole stack. **Above 3 and up to 8:** bet it for value, with care when the pot grows. **Above 8:** a pot for all the chips usually needs two pair or better. The bands are a simplification. Opponents and the board can move them."
    },
    {
     "t": "p",
     "text": "The reason is who pays you. When the pot is already big next to the stacks, people put in the rest with weaker pairs and draws, so your pair is often ahead. When 97.5bb has to go into a 5.5bb pot, it takes several big bets or raises, and few players pay them all with a hand that loses to one pair."
    },
    {
     "t": "spot",
     "id": "pro-spr-queens-low",
     "title": "Queens in a 4-bet pot",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 137.5,
     "toCall": 63,
     "hero": [
      "Qs",
      "Qc"
     ],
     "board": [
      "Jd",
      "8s",
      "3c"
     ],
     "story": "You raised to 2.5bb, the BB made it 10bb, you made it 22bb and the BB called. The flop pot was 44.5bb with 78bb left to bet. The BB checked, you bet 15bb and the BB moved all-in for 78bb.",
     "options": [
      {
       "label": "Call 63bb",
       "grade": "best",
       "why": "The flop SPR was about 1.8, so an overpair is ready to commit. You need 31.4% (63 / 200.5). Kings, aces and sets beat you, but you have about 80% against AJ and about 75% against T9."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "With this little behind, the BB can also move in with AJ, tens or a straight draw. Folding an overpair here gives up 137.5bb when you only need to win about 1 time in 3."
      }
     ]
    },
    {
     "t": "spot",
     "id": "pro-spr-queens-high",
     "title": "Same queens, small pot",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 23.5,
     "toCall": 10,
     "hero": [
      "Qs",
      "Qc"
     ],
     "board": [
      "Jd",
      "8s",
      "3c"
     ],
     "story": "You raised to 2.5bb and only the BB called. The flop pot was 5.5bb with 97.5bb left to bet. The BB checked, you bet 4bb and the BB raised to 14bb.",
     "options": [
      {
       "label": "All-in for 97.5bb",
       "grade": "mistake",
       "why": "The SPR is about 18. Most hands that call this much are sets and two pair, and most hands you beat fold. You turn a good hand into a guess for 100bb."
      },
      {
       "label": "Call 10bb",
       "grade": "best",
       "why": "You need 29.9% (10 / 33.5) and you still beat AJ, KJ and T9. A call keeps those hands in and keeps the pot at a size one pair can handle."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "One raise on this flop can still be a worse pair or a straight draw. Fold later if big bets keep coming, but the first price is good."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Count the smaller stack",
     "text": "You have 100bb, but your friend in the BB started with 18bb and called your raise to 2.5bb. Only 15.5bb can go in, so the SPR is 15.5 / 5.5, about 2.8. Against this friend top pair can commit, whatever your own stack says."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "One plan for every pot",
     "text": "Some players always lose their stack with an overpair, and others fold it to any raise. Work out the SPR as the flop is dealt, before you look at who bets. Then your plan is ready when the raise comes."
    }
   ],
   "check": [
    {
     "q": "Everyone has 100bb. The CO opens to 2.5bb, the BTN makes it 7.5bb, the blinds fold and the CO calls. What is the SPR on the flop?",
     "options": [
      "About 18",
      "About 12",
      "About 5.6",
      "About 2"
     ],
     "answer": 2,
     "why": "The pot is 7.5 + 7.5 + 1.5 = 16.5bb and each player has 92.5bb left. 92.5 / 16.5 is about 5.6."
    },
    {
     "q": "You have 100bb. The BB started the hand with 30bb and calls your raise to 2.5bb. Everyone else folded. Which SPR do you plan with?",
     "options": [
      "18, from your own stack",
      "5, from the smaller stack",
      "12, from the average stack"
     ],
     "answer": 1,
     "why": "Only the smaller stack can go in. The BB has 27.5bb left and the pot is 5.5bb, so the SPR is 5."
    },
    {
     "q": "The SPR on this flop is 2. Your opponent bets half the pot. What is a sensible plan?",
     "cards": [
      "Ad",
      "Kh"
     ],
     "board": [
      "Kc",
      "9s",
      "4h"
     ],
     "options": [
      "Fold, since a king could be beaten by a set",
      "Call now and fold to any bet on the turn",
      "Be ready to play for the whole stack"
     ],
     "answer": 2,
     "why": "At an SPR of 3 or lower, top pair with the best kicker is strong enough to commit. Weaker kings, smaller pairs and draws can all be in there with you."
    },
    {
     "q": "Why does the same overpair deserve more caution at an SPR of 18?",
     "options": [
      "Few worse hands put in that much money",
      "The overpair is ahead less often on the flop",
      "Opponents can no longer have a draw",
      "The pot odds on every call are worse"
     ],
     "answer": 0,
     "why": "The pair is as good on the flop as before. The trouble comes when all the chips go in, because most hands that go that far beat one pair."
    }
   ]
  },
  {
   "id": "pro-deep-stacks",
   "title": "Playing deep stacks",
   "summary": "What changes when everyone has 200bb or more",
   "minutes": 6,
   "goals": [
    "Know which starting hands gain and lose value when stacks are deep",
    "Keep one pair out of giant pots",
    "Pick raise sizes that fit a deep table"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Late in a home game the chips pile up. Two friends who started with 100bb can easily sit there with 250bb each. A mistake that used to cost 100bb can now cost 250bb, so the best hands and the best seats matter more."
    },
    {
     "t": "formula",
     "name": "The same raise, two depths",
     "expr": "stack left / pot on the flop",
     "lines": [
      "100bb each: 97.5 / 5.5 = about 18",
      "250bb each: 247.5 / 5.5 = 45",
      "The pot is the same. 150bb more can still be bet."
     ]
    },
    {
     "t": "p",
     "text": "One idea explains the rest: the deeper the stacks, the more the very best hands are worth and the less one pair is worth. A set can now win 250bb. A pair of aces that refuses to fold can lose it."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "As",
      "Ah"
     ],
     "villain": [
      "9c",
      "9d"
     ],
     "board": [
      "9h",
      "6s",
      "2c"
     ]
    },
    {
     "t": "p",
     "text": "Aces win only 8.6% of the time from here, and the flop looks harmless. The player with aces sees no reason to worry until a big raise comes on a later street. When stacks are deep, that raise is the warning to listen to."
    },
    {
     "t": "h",
     "text": "Which hands go up and down"
    },
    {
     "t": "table",
     "head": [
      "Hand",
      "Deep value",
      "Why"
     ],
     "rows": [
      [
       "Pocket pairs like 77",
       "Up",
       "A set is hidden and can win a whole stack"
      ],
      [
       "Suited aces like As 5s",
       "Up",
       "They can make the best possible flush"
      ],
      [
       "Suited connectors like 8h 7h",
       "Up in position",
       "Straights and flushes, if you act last"
      ],
      [
       "Offsuit cards like KTo",
       "Down",
       "They mostly make one pair with a weak kicker"
      ]
     ],
     "caption": "A guide for close decisions. The opening charts for 100bb are still a good start."
    },
    {
     "t": "showdown",
     "board": [
      "Kh",
      "9h",
      "4c",
      "2h",
      "Js"
     ],
     "players": [
      {
       "name": "You",
       "cards": [
        "6h",
        "5h"
       ]
      },
      {
       "name": "Friend",
       "cards": [
        "Ah",
        "Th"
       ]
      }
     ],
     "winner": "Friend",
     "caption": "Both have a flush. With 100bb left to bet, this is a bad night for a small flush. With 250bb it can cost 2.5 times as much. Reverse implied odds grow with the stacks, so prefer draws to the best flush and slow down with the small ones."
    },
    {
     "t": "list",
     "items": [
      "**Position is worth more.** There is more money still to bet, and the player who acts last sees each decision first.",
      "**Raise a little bigger before the flop.** Open to about 3bb instead of 2.5bb when the table is deep.",
      "**3-bet bigger out of position.** Use about 5 times the open instead of 4, so 12.5bb against 2.5bb. It brings the SPR down and makes calling cost more.",
      "**Watch the ratio.** In the tool below, slide the stack from 200bb down to 100bb and leave the pot at 5.5bb. The SPR drops from 36 to 18. The deeper the stacks, the higher the SPR, and the less one pair is worth."
     ]
    },
    {
     "t": "widget",
     "id": "spr",
     "stack": 200,
     "pot": 5.5
    },
    {
     "t": "quiz",
     "q": "You both have 250bb and you called the flop and turn in position. On the river your friend bets big and you hold this. What do you have?",
     "cards": [
      "8h",
      "7h"
     ],
     "board": [
      "Qh",
      "Jh",
      "5c",
      "2d",
      "3h"
     ],
     "options": [
      "The best possible hand here",
      "A flush that can still be beaten",
      "One pair with a flush draw"
     ],
     "answer": 1,
     "why": "Your flush beats every pair, set and straight. An opponent with two hearts and one of them above your 8 beats you. A call can be right, but a raise for 250bb mostly gets called by those bigger flushes."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Deep means both of you",
     "text": "If you have 250bb and your opponent has 60bb, you are playing 60bb deep against that person. Look around the table before each hand and note who can really win or lose a big stack."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "One pair for 250bb",
     "text": "Going all-in with an overpair is often fine when stacks are 40bb. At 250bb the same habit pays off sets and two pair for a fortune. Bet one pair for value, then stop when a steady player raises big."
    }
   ],
   "check": [
    {
     "q": "You and one opponent have 200bb each. You raise to 2.5bb and only the BB calls. About what is the SPR on the flop?",
     "options": [
      "36",
      "18",
      "80",
      "8"
     ],
     "answer": 0,
     "why": "The pot is 5.5bb and 197.5bb is left. 197.5 / 5.5 is about 36, twice the usual number at 100bb."
    },
    {
     "q": "Which hand gains the most from deep stacks when you can call in position?",
     "options": [
      "King-ten offsuit",
      "Ace-nine offsuit",
      "A pair of sixes"
     ],
     "answer": 2,
     "why": "A pair of sixes can flop a hidden set that beats top pair and overpairs. The offsuit hands mostly make one pair, which is hard to play for a deep stack."
    },
    {
     "q": "You have 300bb. Your opponent has 45bb. How deep are you playing against this person?",
     "options": [
      "300bb deep",
      "45bb deep",
      "About 170bb deep"
     ],
     "answer": 1,
     "why": "You can only win or lose the smaller stack, so against this person it is a 45bb game. Implied odds for small pairs shrink with it."
    },
    {
     "q": "You are in the BB with aces, 250bb deep, and the BTN opens to 2.5bb. Which size suits this depth best?",
     "cards": [
      "Ac",
      "Ad"
     ],
     "options": [
      "Raise to 6bb, so that worse hands stay in",
      "Raise to 10bb, the size for every depth",
      "Call, to keep your aces hidden",
      "Raise to about 12.5bb, a bigger 3-bet"
     ],
     "answer": 3,
     "why": "Out of position and deep, a bigger 3-bet charges the caller more and lowers the SPR. Then your overpair has fewer difficult streets to survive."
    }
   ]
  },
  {
   "id": "pro-multiway",
   "title": "Pots with three or more",
   "summary": "More opponents mean better hands and fewer bluffs",
   "minutes": 6,
   "goals": [
    "Say how a third and fourth player change your hand's value",
    "Work out why bluffs fail in crowded pots",
    "Respect the players still to act behind you"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Your bluff only has to get past one person when two of you see the flop. At a home game four people often do, and then all three opponents have to give up."
    },
    {
     "t": "p",
     "text": "Start with your good hands. Against 1 opponent with random cards, a pair of aces wins about 85% of the time. Against 3 it wins about 64%. Aces are still a big favorite over each person, but the chance that at least one of the three beats them is higher. Real opponents choose their cards, so expect a bit less."
    },
    {
     "t": "table",
     "head": [
      "Opponents",
      "Chance that all fold",
      "Average for the bluff"
     ],
     "rows": [
      [
       "1",
       "60%",
       "+4bb"
      ],
      [
       "2",
       "0.6 × 0.6 = 36%",
       "+0.4bb"
      ],
      [
       "3",
       "0.6 × 0.6 × 0.6 = 21.6%",
       "−1.76bb"
      ]
     ],
     "caption": "You bluff 5bb into 10bb and each player folds 60% of the time. The bet needs 33.3% folds to break even."
    },
    {
     "t": "widget",
     "id": "ev",
     "win": 22,
     "pot": 10,
     "cost": 5
    },
    {
     "t": "p",
     "text": "In the tool, \"How often you win\" stands for how often all three fold, about 22%. The bet that earned 4bb against one player now loses money, with the same cards and the same size. Against three players, a flop bluff needs each of them to fold about 69% of the time (0.69 × 0.69 × 0.69 is about 33%). Few home games fold that much."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Move your hand down one group",
     "text": "With three or more players, treat top pair with a weak kicker like a medium hand, as you did at a loose table. Now go one step further and treat a medium pair like a hand to give up. Two pair and sets stay strong, though you want the money in sooner."
    },
    {
     "t": "table",
     "head": [
      "On Kc 8s 5s",
      "One opponent",
      "Three opponents"
     ],
     "rows": [
      [
       "8d 8h, a set",
       "Bet for value",
       "Bet bigger, more people can pay"
      ],
      [
       "Kh 9h, weak kicker",
       "Bet once or twice",
       "Check or call one small bet"
      ],
      [
       "As Js, nut flush draw",
       "Bet or call",
       "Mostly call, the best flush wins"
      ],
      [
       "Ts 9s, lower flush draw",
       "Bet or call",
       "Careful, a bigger flush may be out"
      ],
      [
       "Ad Qh, nothing",
       "Small bet can work",
       "Check"
      ]
     ],
     "caption": "Typical plans. The price and the players can change each one."
    },
    {
     "t": "h",
     "text": "Caught in the middle"
    },
    {
     "t": "p",
     "text": "Seat order counts more with several players. Say the SB bets, you are next, and two players wait behind you. Your call does not close the betting. One of them can raise, and then you have paid for a card you never see. So a call with players behind needs a stronger hand than the same call as the last to act."
    },
    {
     "t": "quiz",
     "q": "Four players see the flop. The SB bets 6bb into 10bb. When is it safest to call with a medium pair?",
     "options": [
      "As the BB, with two players still to act",
      "As the BTN, after the others have folded",
      "As the CO, with the BTN still to act"
     ],
     "answer": 1,
     "why": "On the BTN nobody is left to raise, and the only opponent is the bettor. In the other seats a raise behind you can force you off the hand."
    },
    {
     "t": "formula",
     "name": "Shared defense",
     "expr": "1 − (share each may fold)",
     "lines": [
      "A half-pot bluff breaks even when all fold 33.3% of the time",
      "Three opponents who each fold 69%: 0.69 × 0.69 × 0.69 = about 33%",
      "So each needs to continue only about 31%, against 66.7% when alone"
     ]
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Fold more, without guilt",
     "text": "When someone bets into a crowd, the other players share the job of stopping bluffs. A person who bets into three opponents also tends to have something. Folding a weak pair here is good play."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The leftover bluff",
     "text": "A flop bet with two high cards works well against one BB caller, so it becomes a habit. Count the opponents first. With three of them, check and save the chips for a hand that can be called."
    }
   ],
   "check": [
    {
     "q": "Two opponents each fold 50% of the time to your flop bet. How often do you win the pot at once?",
     "options": [
      "50%",
      "100%",
      "25%",
      "33%"
     ],
     "answer": 2,
     "why": "Both have to fold: 0.5 × 0.5 = 25%. That is below the 33.3% a half-pot bluff needs."
    },
    {
     "q": "Three opponents, and a player in front of you bets three quarters of the pot. Two people still act after you. What fits best?",
     "cards": [
      "Kh",
      "6h"
     ],
     "board": [
      "Kc",
      "9s",
      "8s"
     ],
     "options": [
      "Fold, with a weak kicker",
      "Call, since top pair is always worth one bet",
      "Raise, to push the draws out"
     ],
     "answer": 0,
     "why": "Top pair with a weak kicker plays like a medium hand here. A big bet into a crowd is often strong, and you could still be raised after you call."
    },
    {
     "q": "Which draw gains the most value in a pot with four players?",
     "options": [
      "Six-five of spades, four to a small flush",
      "Ace-four of spades, four to the best flush",
      "Jack-ten, four to a straight on a paired board"
     ],
     "answer": 1,
     "why": "With several players, two of them can hold the same draw. The best flush gets paid by the smaller ones, while a small flush pays the best one."
    },
    {
     "q": "You hold a set against three callers on a wet flop. How should the extra players change your bet?",
     "options": [
      "Bet small, so that nobody gets scared away",
      "Check, since someone else will bet for you",
      "Bet bigger, since several hands can pay"
     ],
     "answer": 2,
     "why": "A crowd holds more pairs and draws that will pay, and those draws can beat you later. A bigger bet earns more now and charges them for the next card."
    }
   ]
  },
  {
   "id": "pro-bluff-catching",
   "title": "Catching a river bluff",
   "summary": "Price, value hands, missed draws, then the player",
   "minutes": 7,
   "goals": [
    "Turn a river bet into the share of bluffs you need",
    "Count value hands and missed draws",
    "Let the player's habits settle a close call"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The river is dealt, a friend bets big, and you hold one pair. You cannot improve any more. Instead of guessing whether it is a bluff, count how often it would have to be one."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Bluff catcher",
       "def": "A hand that beats an opponent's bluffs and loses to the hands they bet for value. Calling with it wins only when they are bluffing."
      }
     ]
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Work out the price",
       "text": "Divide the call by the pot after your call. That is the share of the time you must win."
      },
      {
       "title": "Count the value hands",
       "text": "List the hands that beat you and would bet this size. Count their combinations."
      },
      {
       "title": "Count the missed draws",
       "text": "List the draws that called earlier and missed. These are the natural bluffs."
      },
      {
       "title": "Compare, then think of the player",
       "text": "Check whether there are enough bluffs, and whether this person really bets them."
      }
     ]
    },
    {
     "t": "hand",
     "hero": [
      "Ah",
      "Ks"
     ],
     "board": [
      "Kd",
      "Ts",
      "7s",
      "3h",
      "2c"
     ],
     "caption": "You raised from the HJ and the BTN called. You bet the flop and turn and got called. On the river you check and the BTN bets 15bb into 20bb. This friend re-raises QQ, better pairs and AK before the flop, and would check a weaker king now."
    },
    {
     "t": "table",
     "head": [
      "Hands on the BTN",
      "Combinations",
      "Type"
     ],
     "rows": [
      [
       "TT, 77, 33, 22",
       "4 × 3 = 12",
       "Value"
      ],
      [
       "KT suited",
       "2",
       "Value"
      ],
      [
       "QJ suited and 98 suited",
       "4 + 4 = 8",
       "Missed draw"
      ],
      [
       "As Qs, As Js, 6s 5s, 5s 4s",
       "4",
       "Missed draw"
      ]
     ],
     "caption": "14 value combinations and the 12 most likely missed draws, after removing the cards you can see. Before the flop this friend folds K7, T7 and the offsuit versions of KT, QJ and 98."
    },
    {
     "t": "formula",
     "name": "How many bluffs you need",
     "expr": "call / (pot after the bet + call)",
     "lines": [
      "15 / (35 + 15) = 30%",
      "6 bluffs next to 14 value hands: 6 / 20 = 30%",
      "So you break even if the BTN bluffs with 6 of the 12 missed draws"
     ]
    },
    {
     "t": "p",
     "text": "Now it is a question about a person. Someone who bets most missed draws gets there easily, so you call. Someone who checks and gives up when a draw misses does not come close, so you fold. Passive players rarely bluff the river, which makes folding right against them more often than it feels."
    },
    {
     "t": "widget",
     "id": "pot-odds",
     "pot": 20,
     "bet": 15
    },
    {
     "t": "p",
     "text": "Nobody expects you to call every time. Facing a bet of three quarters of the pot, a whole range should continue about 57% of the time (20 / 35). The other 43% may fold, and some of those will be bluff catchers. When you do call, pick a hand whose cards are not part of the missed draws. Then every bluff on your list is still possible."
    },
    {
     "t": "spot",
     "id": "pro-catch-aggressive",
     "title": "A friend who fires a lot",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "SB",
     "vs": "BB",
     "stack": 100,
     "pot": 20,
     "toCall": 10,
     "hero": [
      "Qd",
      "Js"
     ],
     "board": [
      "Qh",
      "9h",
      "4c",
      "7s",
      "2d"
     ],
     "story": "You raised to 2.5bb and the BB called. The BB called your 2.5bb flop bet and you both checked the turn. On the river you check and the BB bets 10bb into 10bb. Twice tonight this player has shown a missed flush draw after a big river bet.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You need 33.3%, so one bluff for every two value hands is enough. Hearts and JT or T8 all missed, and you have seen this player bet hands like that."
      },
      {
       "label": "Call 10bb",
       "grade": "best",
       "why": "You pay 10bb to win 20bb and need 33.3%. For every 8 value combinations 4 bluffs are enough, and this player has many missed hearts and straight draws to bet."
      },
      {
       "label": "Raise to 35bb",
       "grade": "mistake",
       "why": "Missed draws fold to a raise and better hands call. A bluff catcher earns its money by calling."
      }
     ]
    },
    {
     "t": "spot",
     "id": "pro-catch-quiet",
     "title": "The same cards, a quiet friend",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "SB",
     "vs": "BB",
     "stack": 100,
     "pot": 20,
     "toCall": 10,
     "hero": [
      "Qd",
      "Js"
     ],
     "board": [
      "Qh",
      "9h",
      "4c",
      "7s",
      "2d"
     ],
     "story": "You raised to 2.5bb and the BB called. The BB called your 2.5bb flop bet and you both checked the turn. On the river you check and the BB bets 10bb into 10bb. This player has made five big river bets tonight and showed two pair or better every time.",
     "options": [
      {
       "label": "Call 10bb",
       "grade": "mistake",
       "why": "The price is still 33.3%, but the missed draws only help you if this player bets them. Five strong hands out of five say that they mostly get checked."
      },
      {
       "label": "Raise to 35bb",
       "grade": "mistake",
       "why": "You hope to fold out a hand that beats you. A quiet player who bets the full pot already likes the hand and calls."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "The same cards could hold missed hearts, yet this person checks them. Without enough bluffs, the call loses money even at a fair price. The practice table's coach calls with any top pair, so this fold is the next step up."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Paying to see it",
     "text": "Calling to find out is the most expensive habit on the river. If you cannot name the missed draws that would bet, fold. Ask about the hand after the game."
    }
   ],
   "check": [
    {
     "q": "The pot is 12bb and your opponent bets 6bb on the river. How often must your bluff catcher win?",
     "options": [
      "33.3%",
      "25%",
      "50%"
     ],
     "answer": 1,
     "why": "You call 6bb and the pot becomes 24bb. 6 / 24 is 25%, so one bluff for every three value hands is enough."
    },
    {
     "q": "Your opponent bets the full pot. You count 10 value combinations. How many bluffs make a call break even?",
     "options": [
      "10",
      "3",
      "5",
      "20"
     ],
     "answer": 2,
     "why": "A pot-size bet gives a price of 33.3%. With 5 bluffs you win 5 of 15 times, which is exactly one third."
    },
    {
     "q": "What makes a hand a bluff catcher?",
     "options": [
      "It beats only the bluffs",
      "It was a draw that missed on the river",
      "It is too strong to fold on any river"
     ],
     "answer": 0,
     "why": "The definition depends on the hands they bet. The same top pair can be a value hand against one bet and a bluff catcher against a bigger one."
    },
    {
     "q": "No flush draw or open-ended straight draw was possible on any street. A player you barely know bets the full pot. What does the count tell you?",
     "options": [
      "Bluffs are likely, since the board is harmless",
      "The price is so good that you should call",
      "There is no way to judge without a tell",
      "Bluffs are hard to find, so lean to a fold"
     ],
     "answer": 3,
     "why": "Most river bluffs start as draws that called and missed. When no draw existed, it is hard to find one bluff for every two value hands."
    }
   ]
  },
  {
   "id": "pro-exploit",
   "title": "Balance or exploit",
   "summary": "Play solid, then lean toward the habit you can prove",
   "minutes": 6,
   "goals": [
    "Compare a player's habit with the break-even number",
    "Shift your play in small steps and know the risk",
    "Use one checklist for any decision"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Say a friend folds to river bets far too often. Balanced play still wins against this friend, but it leaves money on the table every time you check a missed draw."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Exploit",
       "def": "To change your play on purpose to profit from a habit an opponent has."
      }
     ]
    },
    {
     "t": "p",
     "text": "Balance protects you. If your bets hold a sound mix of value and bluffs, a strong player cannot do much against you. An exploit earns more than that against someone with a clear habit, and it opens a hole that a watchful opponent could use. So start balanced and move when you have evidence."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The friend who folds too much",
     "text": "You bluff 5bb into 10bb on the river. The bluff needs 33.3% folds. This friend folds 60%. Average: 60% × 10bb minus 40% × 5bb = 6 − 2 = **+4bb** for each bluff. Every missed draw you check here costs you about 4bb."
    },
    {
     "t": "widget",
     "id": "ev",
     "win": 60,
     "pot": 10,
     "cost": 5
    },
    {
     "t": "p",
     "text": "In the tool, \"How often you win\" stands for how often the friend folds. Slide it to 0. That is the friend who never folds, and each bluff loses the full 5bb. The answer to that person is the opposite: drop the bluffs, bet more of your good hands, and choose a bigger size when worse hands will still call."
    },
    {
     "t": "table",
     "head": [
      "Habit you saw",
      "Your shift",
      "Risk if you are wrong"
     ],
     "rows": [
      [
       "Folds the river too often",
       "Bluff more missed draws",
       "You bluff into calls"
      ],
      [
       "Calls with any pair",
       "No bluffs, bigger value bets",
       "Only better hands call"
      ],
      [
       "Bets most missed draws",
       "Call with more bluff catchers",
       "You pay off real hands"
      ],
      [
       "Raises only with big hands",
       "Fold one pair to raises",
       "You get pushed off winners"
      ],
      [
       "Folds the BB too much",
       "Open more hands on BTN and SB",
       "You face more 3-bets"
      ]
     ],
     "caption": "Each shift is a lean away from solid play. Keep the solid version ready."
    },
    {
     "t": "quiz",
     "q": "A friend folds only 25% of the time to a half-pot river bet. You have nothing. What does a 5bb bluff into 10bb earn on average?",
     "options": [
      "+2.5bb",
      "+1.25bb",
      "−1.25bb",
      "−5bb"
     ],
     "answer": 2,
     "why": "25% × 10bb minus 75% × 5bb = 2.5 − 3.75 = −1.25bb. The friend folds less than the 33.3% you need, so check."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Collect evidence",
       "text": "One strange hand proves little. Wait until you have seen the habit in several showdowns or a good number of river bets."
      },
      {
       "title": "Shift one step",
       "text": "Add your best missed draws as bluffs first, or bet one group of hands more for value. Leave the rest of your game alone."
      },
      {
       "title": "Watch the answer",
       "text": "People notice. When the folder starts calling, your extra bluffs lose money."
      },
      {
       "title": "Go back",
       "text": "Once the habit is gone, return to balanced play and collect new evidence."
      }
     ]
    },
    {
     "t": "h",
     "text": "Four questions for any decision"
    },
    {
     "t": "p",
     "text": "These questions tie the whole school together. When a decision is hard, go through them in this order."
    },
    {
     "t": "list",
     "items": [
      "**Range:** which hands would this player hold here, after every action so far?",
      "**Price:** what do I risk, what can I win, and what share must work?",
      "**Frequency:** how often should a fold, call or bluff happen at that price?",
      "**Opponent:** does this person do it more or less than that number? Lean that way."
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Exploiting a story",
     "text": "The usual mistake is to act on a label such as \"always bluffs\" after one memorable hand. Another is to bluff a caller because a balanced player would. Ask what you have really counted."
    }
   ],
   "check": [
    {
     "q": "A pot-size river bluff needs 50% folds. From what you have counted, this player folds about 35%. What is the right shift?",
     "options": [
      "Bluff more, since 35% is a lot of folds",
      "Bluff the same, to stay balanced",
      "Bluff less and value bet more hands"
     ],
     "answer": 2,
     "why": "The folds fall short of the 50% you need, so bluffs lose. A player who folds too little calls with worse hands, which is good for value bets."
    },
    {
     "q": "When is balanced play the best choice?",
     "options": [
      "Against a strong stranger",
      "Against a friend who calls every bet",
      "Against someone who folds every river"
     ],
     "answer": 0,
     "why": "Balance protects you when you have no clear habit to attack. The other two have shown a habit that a shift in your play can profit from."
    },
    {
     "q": "You have been bluffing a tight friend on many rivers. The friend has now called you three times with weak pairs. What do you do?",
     "options": [
      "Bluff bigger, to get the folds back",
      "Return to a normal mix and watch again",
      "Never bluff this friend for the rest of the year"
     ],
     "answer": 1,
     "why": "The habit you were using seems to be gone. Go back to solid play, collect evidence, and shift again when there is a new pattern."
    },
    {
     "q": "You have two pair on the river and a player who calls with any pair whatever the size. What earns the most over time?",
     "cards": [
      "As",
      "9d"
     ],
     "board": [
      "Ac",
      "9s",
      "6h",
      "4d",
      "Jc"
     ],
     "options": [
      "Check, to protect a balanced checking range",
      "Bet a third of the pot, so the call is easy",
      "Bet a tiny amount and hope for a raise",
      "Bet the full pot, as worse pairs still call"
     ],
     "answer": 3,
     "why": "If the calls come at any size, the bigger bet wins more from the same worse hands. Balance matters less against someone who does not adjust."
    }
   ]
  },
  {
   "id": "pro-tilt",
   "title": "Swings and tilt",
   "summary": "Luck runs the evening, your decisions run the year",
   "minutes": 6,
   "goals": [
    "Judge a hand by the decision instead of the result",
    "Recognize your own signs of tilt",
    "Set limits before the first card is dealt"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You get all the money in with aces against kings, a big favorite, and a king comes on the river. You did everything right. What you do in the next ten minutes matters more than that pot."
    },
    {
     "t": "p",
     "text": "Aces beat kings about 81% of the time, so they lose nearly 1 time in 5. All-in for 100bb each, you get back about 162bb of the 200bb on average. That is a profit of about 62bb, and it stays true on the night you lose."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Three in a row",
     "text": "The chance of losing with aces against kings three times running is about 0.19 × 0.19 × 0.19, or roughly 1 in 150. It sounds impossible, but a group that plays often will see runs like it. It says nothing about how you play."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Variance",
       "def": "The ups and downs that luck causes in the short run, even when every decision is good."
      },
      {
       "term": "Tilt",
       "def": "Playing worse because you are upset, tired or trying to win money back."
      }
     ]
    },
    {
     "t": "p",
     "text": "Say you play better than your friends and win 10bb on average per evening of 100 hands. A single evening still swings by about 100bb in either direction. Even after a whole year with one evening a week, about 1 in 4 such players is behind."
    },
    {
     "t": "widget",
     "id": "swings",
     "win": 10,
     "evenings": 52
    },
    {
     "t": "table",
     "head": [
      "Decision",
      "Result",
      "What to do with it"
     ],
     "rows": [
      [
       "Good",
       "Won",
       "Keep doing it"
      ],
      [
       "Good",
       "Lost",
       "Keep doing it, luck was against you"
      ],
      [
       "Poor",
       "Won",
       "Fix it, although it felt great"
      ],
      [
       "Poor",
       "Lost",
       "Fix it, and leave the anger out"
      ]
     ],
     "caption": "You control the first column only."
    },
    {
     "t": "h",
     "text": "Know your own signs"
    },
    {
     "t": "list",
     "items": [
      "You play hands you normally fold, because you want to be in the action.",
      "You raise to punish someone, and the cards hardly matter.",
      "You think about the last pot while the next one is being played.",
      "You stay past your finish time to get even."
     ]
    },
    {
     "t": "quiz",
     "q": "You lose a 200bb pot with a set against a flush that came on the river. All the money went in while you were ahead. What is the best next step?",
     "options": [
      "Play more hands while the loss is fresh",
      "Take a 10-minute break first",
      "Raise the player who won it at every chance"
     ],
     "answer": 1,
     "why": "The decision was good, so there is nothing to fix tonight. The danger is the next few hands, and a short break costs you almost nothing."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Set a loss limit",
       "text": "Before you sit down, choose the most you will lose tonight, for example 2 buy-ins, as in **Buy-ins and bankroll**. When it is gone, you are done."
      },
      {
       "title": "Set a finish time",
       "text": "Tired players make poor decisions. Leave at the time you chose, whether you are up or down."
      },
      {
       "title": "Plan a break",
       "text": "After any loss that stings, take 10 minutes away from the table before the next hand."
      },
      {
       "title": "Write it down",
       "text": "Note 2 or 3 hands, including ones you won. Tomorrow, check each decision with pot odds and ranges."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Playing to get even",
     "text": "The cards do not know that you are behind. Playing for bigger stakes or with weaker hands to win it back is a new risk, taken when you are thinking least clearly. Tonight is one session among many, so leave it as it is and come back fresh."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "When it stops being fun",
     "text": "If playing no longer feels good, or money becomes a worry, take a real break and talk to someone you trust or to a local support service. Good friends will save you a seat for when you want it."
    }
   ],
   "check": [
    {
     "q": "You call an all-in with 60% equity when you need 33%. You lose. How do you rate the call?",
     "options": [
      "A mistake, because it lost the pot",
      "Impossible to say from one hand",
      "A good decision with a bad result"
     ],
     "answer": 2,
     "why": "You needed 33% and had 60%, so the call makes money on average. One result cannot change that."
    },
    {
     "q": "When should you choose your loss limit for the evening?",
     "options": [
      "Before the first hand, while you are calm",
      "After the first big loss, when you know the damage",
      "When you have lost what you brought"
     ],
     "answer": 0,
     "why": "A limit works because the calm version of you sets it. In the middle of a bad run it is easy to talk yourself into one more buy-in."
    },
    {
     "q": "Which of these is the clearest sign of tilt?",
     "options": [
      "You fold ten hands in a row",
      "You lose with a flush against a full house",
      "You take a break after a big pot",
      "You open a weak hand to win some back"
     ],
     "answer": 3,
     "why": "Tilt shows in decisions that change because of feelings. Folding, unlucky losses and breaks are all part of normal play."
    },
    {
     "q": "Aces win about 81% against kings. You lose with them twice in one evening. What does that tell you?",
     "options": [
      "That you should stop going all-in with aces",
      "Very little, since each time was a big favorite",
      "That the deck is running against you tonight"
     ],
     "answer": 1,
     "why": "The chance of two losses in a row is about 0.19 × 0.19, roughly 1 in 28. That happens to everyone, and the cards have no memory."
    }
   ]
  },
  {
   "id": "pro-review",
   "title": "Review your own hands",
   "summary": "A short routine that keeps you improving after this school",
   "minutes": 6,
   "goals": [
    "Take notes that are useful the next day",
    "Go through a hand one decision at a time",
    "Leave each session with one thing to practice"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "From here on you are your own coach. Fifteen honest minutes after a session can teach you more about your game than another evening of playing on autopilot."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Note one or two hard hands",
       "text": "During a break, write down the seats, the stacks in bb, your cards, the board and each action. Skip the feelings."
      },
      {
       "title": "Wait until tomorrow",
       "text": "Go through the hand when the result no longer hurts or flatters you."
      },
      {
       "title": "Stop at each decision",
       "text": "Ask three things: their range, the price, and what else you could have done."
      },
      {
       "title": "Pick one thing to practice",
       "text": "One clear task for the next session is easier to remember than ten."
      }
     ]
    },
    {
     "t": "h",
     "text": "One hand, fully reviewed"
    },
    {
     "t": "hand",
     "hero": [
      "Ad",
      "Qs"
     ],
     "board": [
      "Qh",
      "8c",
      "4c",
      "2d",
      "6s"
     ],
     "caption": "From the notes: 100bb each, you on the BTN, your friend in the BB. You called a 10bb river bet, saw Qd Td and won 32.5bb. Now cover the result and look at the decisions."
    },
    {
     "t": "table",
     "head": [
      "Street",
      "What happened",
      "Review"
     ],
     "rows": [
      [
       "Before the flop",
       "Raise to 2.5bb, BB calls",
       "Good. AQ opens from every seat"
      ],
      [
       "Flop, pot 5.5bb",
       "Bet 3.5bb, called",
       "Good. KQ, QJ, QT and clubs can pay"
      ],
      [
       "Turn, pot 12.5bb",
       "BB checks, I check",
       "Missed bet. The same worse hands call 8bb"
      ],
      [
       "River, pot 12.5bb",
       "BB bets 10bb, I call",
       "Good. I need 10 / 32.5, about 31%"
      ]
     ],
     "caption": "The river call holds up: the BB can hold more KQ, QJ, QT and missed clubs than sets, two pair and straights. Your turn check invites some of them to bet, and you need to be ahead only about 31% of the time."
    },
    {
     "t": "p",
     "text": "The pot was won, and the review still found a mistake. The turn was a safe card, top pair with an ace kicker was ahead, and 8bb would often have been called. The task for next time is one sentence: \"Before I check a good hand, I name the worse hands that would call.\" The tool below shows how far ahead you were on the turn."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "Ad",
      "Qs"
     ],
     "villain": [
      "Qd",
      "Td"
     ],
     "board": [
      "Qh",
      "8c",
      "4c",
      "2d"
     ]
    },
    {
     "t": "quiz",
     "q": "Which note will help you most tomorrow?",
     "options": [
      "Lost a huge pot with kings against the luckiest player at the table",
      "HJ, 90bb, KK on Jd 7d 2s: bet 4, he made it 13, I went all-in",
      "He always hits his flush against me",
      "Down 80bb, played badly after 11 pm"
     ],
     "answer": 1,
     "why": "This one records a decision with seat, stack, cards and sizes, so you can test it. The others record results or feelings, and there is nothing to check."
    },
    {
     "t": "table",
     "head": [
      "Session",
      "Time and buy-ins",
      "Result",
      "Mood and note"
     ],
     "rows": [
      [
       "1",
       "4 h, 1 buy-in",
       "−100bb",
       "Calm. Lost a coin flip"
      ],
      [
       "2",
       "3 h, 1 buy-in",
       "+45bb",
       "Good. Missed a turn bet"
      ],
      [
       "3",
       "4 h, 2 buy-ins",
       "−60bb",
       "Tired. Two loose calls late"
      ],
      [
       "4",
       "4 h, 1 buy-in",
       "+180bb",
       "Good. Two big hands held"
      ],
      [
       "5",
       "3 h, 1 buy-in",
       "−30bb",
       "Calm. Folded well"
      ]
     ],
     "caption": "A simple log: 18 hours, +35bb in total, and 3 of the 5 sessions lost money."
    },
    {
     "t": "p",
     "text": "Losing sessions belong in every honest log. Even a player who wins 6 sessions out of 10 will lose three chosen sessions in a row about 6% of the time (0.4 × 0.4 × 0.4). Read the mood column too. If tired evenings keep costing you, an earlier finish is the best fix you have."
    },
    {
     "t": "h",
     "text": "Which lesson fixes it"
    },
    {
     "t": "list",
     "items": [
      "Paid too much for a draw: repeat **Pot odds**.",
      "Guessed one exact hand: repeat **Think in ranges**.",
      "Checked a hand that worse ones would pay: repeat **Betting for value**.",
      "Lost a stack with one pair: repeat **Stack-to-pot ratio**.",
      "Played angry or tired: repeat **Swings and tilt**."
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Reviewing only the losses",
     "text": "If you only study lost pots, you miss the mistakes that luck covered up, like the turn check above. For every hand you lost, review one that you won. Bring one to your friends too, once the game is over."
    }
   ],
   "check": [
    {
     "q": "You won a big pot last night and feel great about it. Why review the hand anyway?",
     "options": [
      "A win can hide a poor decision",
      "To remember how it felt to win",
      "To see if your friend played badly"
     ],
     "answer": 0,
     "why": "The result and the quality of a decision are two different things. Hands you won are where unnoticed mistakes like to hide."
    },
    {
     "q": "Which question belongs at every decision you review?",
     "options": [
      "Did I win the pot in the end, and how much?",
      "What two cards did they show?",
      "Which hands could they have?"
     ],
     "answer": 2,
     "why": "You had to decide without seeing their cards, so review it the same way. Their range, the price and your other options are what you could know."
    },
    {
     "q": "You review a river call. You needed 25%, the count gave you about 40%, and you lost. What goes in your notes?",
     "options": [
      "\"Fold more rivers against this player\"",
      "\"Good call, the count and the price were right\"",
      "\"Bad call, he had it\"",
      "\"Never call a big river bet without two pair\""
     ],
     "answer": 1,
     "why": "40% is well above the 25% you needed, so the call earns money on average. The loss is luck, and changing your play because of it would be the mistake."
    },
    {
     "q": "Your review finds five things you could do better. What is the best plan for next session?",
     "options": [
      "Work on all five at once, a little each hand",
      "Wait until you have found ten",
      "Practice the most frequent one"
     ],
     "answer": 2,
     "why": "Attention at the table is limited. One clear task has a good chance of becoming a habit, and the other four will still be in your notes."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "pro-spot-turn-geometry",
   "title": "Two bets for the stack",
   "format": "cash",
   "difficulty": 3,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 34.5,
   "toCall": 0,
   "hero": [
    "As",
    "Kh"
   ],
   "board": [
    "Ks",
    "8d",
    "4h",
    "2c"
   ],
   "story": "The BTN raised to 2.5bb, you made it 10bb and the BTN called. You bet 7bb into the 20.5bb flop pot and got called. You each have 83bb left and you act first on the turn.",
   "options": [
    {
     "label": "Check",
     "grade": "ok",
     "why": "A check can catch bluffs and keeps the pot smaller, which is safe with one pair. It also lets KQ, KJ and middle pairs see the river for free when they would have paid."
    },
    {
     "label": "Bet 20bb",
     "grade": "best",
     "why": "The flop SPR was 4.4, so top pair with the best kicker bets for value. If called, the pot is 74.5bb with 63bb left, so a river bet a little below the pot can put in the rest."
    },
    {
     "label": "All-in for 83bb",
     "grade": "mistake",
     "why": "That is 2.4 times the pot. KQ and KJ fold much more often than they would to 20bb, while sets always call. You lose the money that worse kings would pay."
    }
   ],
   "lesson": "pro-spr"
  },
  {
   "id": "pro-spot-deep-sevens",
   "title": "Small pair, deep stacks",
   "format": "cash",
   "difficulty": 1,
   "street": "preflop",
   "pos": "BTN",
   "vs": "HJ",
   "stack": 250,
   "pot": 4.5,
   "toCall": 3,
   "hero": [
    "7s",
    "7d"
   ],
   "board": [],
   "story": "You and the HJ both have 250bb, more than anyone else at the table. The HJ raises to 3bb and the CO folds. It is your turn on the BTN.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You give up a hand that gets better with depth. A set comes on the flop about 1 time in 8.5, it is well hidden, and here it can win up to 247bb more."
    },
    {
     "label": "Raise to 10bb",
     "grade": "ok",
     "why": "It can win the pot at once or play a big pot in position. It also lets the HJ re-raise and push you off a pair that wanted a cheap flop."
    },
    {
     "label": "Call 3bb",
     "grade": "best",
     "why": "You act last after the flop and pay little for the chance of a set in a very deep pot. If you miss and the HJ keeps betting, folding is easy."
    }
   ],
   "lesson": "pro-deep-stacks"
  },
  {
   "id": "pro-spot-deep-river-raise",
   "title": "A giant river raise",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 250,
   "pot": 166.5,
   "toCall": 88,
   "hero": [
    "As",
    "Kd"
   ],
   "board": [
    "Kh",
    "9c",
    "4s",
    "7d",
    "2h"
   ],
   "story": "You raised to 3bb and the BB called. You bet 4bb on the flop and 10bb on the turn, called both times. On the river you bet 22bb and the BB, a steady player who seldom bluffs, raises to 110bb. You both started with 250bb.",
   "options": [
    {
     "label": "Call 88bb",
     "grade": "mistake",
     "why": "You need 34.6% (88 / 254.5). Two pair and sets take this line, no flush draw was possible, and a steady player seldom turns a pair into a raise this big."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "Your 22bb value bet was fine. The raise changes the picture: at this depth a steady player raises to 110bb with two pair or a set, and one pair beats none of that. The practice table's coach calls with any top pair, so this fold is the next step up."
    },
    {
     "label": "All-in for 233bb",
     "grade": "mistake",
     "why": "Every worse hand folds and every set calls. Going all-in with one pair at 250bb is how the biggest losses in deep games happen."
    }
   ],
   "lesson": "pro-deep-stacks"
  },
  {
   "id": "pro-spot-middle",
   "title": "Bet and raise before you",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "CO",
   "vs": "BB",
   "stack": 100,
   "pot": 36,
   "toCall": 20,
   "hero": [
    "Kh",
    "Qd"
   ],
   "board": [
    "Kc",
    "8s",
    "5s"
   ],
   "story": "You raised to 2.5bb and the BTN, SB and BB all called, so the pot was 10bb. The SB bets 6bb, the BB raises to 20bb and it is your turn. The BTN still acts after you.",
   "options": [
    {
     "label": "Fold",
     "grade": "best",
     "why": "A bet and a raise with four players in the pot shows real strength, and two people can still act after you. One pair is a medium hand here, so give it up."
    },
    {
     "label": "Call 20bb",
     "grade": "mistake",
     "why": "You need 35.7% (20 / 56), and the price can get worse. The BTN or the SB can raise again and make you fold after you paid 20bb."
    },
    {
     "label": "Raise to 55bb",
     "grade": "mistake",
     "why": "Sets, two pair and AK stay in, along with a few strong draws. Weaker kings fold, so you build a huge pot mainly against hands that beat you."
    }
   ],
   "lesson": "pro-multiway"
  },
  {
   "id": "pro-spot-set-crowd",
   "title": "Top set, three callers",
   "format": "cash",
   "difficulty": 1,
   "street": "flop",
   "pos": "UTG",
   "vs": "BB",
   "stack": 100,
   "pot": 10.5,
   "toCall": 0,
   "hero": [
    "Qc",
    "Qd"
   ],
   "board": [
    "Qh",
    "Jh",
    "9s"
   ],
   "story": "You raised to 2.5bb and the CO, BTN and BB called. The BB checks to you. The CO and BTN act after you.",
   "options": [
    {
     "label": "Bet 3bb",
     "grade": "ok",
     "why": "It gets money in, but the first caller pays 3bb to win 13.5bb, about 18%. Flush and straight draws are happy with that price, and you wanted more from three players."
    },
    {
     "label": "Check",
     "grade": "mistake",
     "why": "If the others check too, a heart, king, ten or eight can beat you or stop the action. You also miss a bet from everyone with a queen, a jack or a draw."
    },
    {
     "label": "Bet 8bb",
     "grade": "best",
     "why": "About three quarters of the pot gets paid by pairs and draws, and there are three players who may have one. If a straight is out already, the board can still pair and give you a full house."
    }
   ],
   "lesson": "pro-multiway"
  },
  {
   "id": "pro-spot-no-draws",
   "title": "A big bet and no missed draws",
   "format": "cash",
   "difficulty": 3,
   "street": "river",
   "pos": "CO",
   "vs": "BTN",
   "stack": 100,
   "pot": 47,
   "toCall": 23.5,
   "hero": [
    "Ks",
    "Td"
   ],
   "board": [
    "Kc",
    "8d",
    "3s",
    "2h",
    "Jd"
   ],
   "story": "You raised to 2.5bb and only the BTN called. The BTN called your 2.5bb flop bet. On the turn you checked and called 6bb. On the river you check and the BTN, whom you hardly know, bets the full pot of 23.5bb.",
   "options": [
    {
     "label": "Raise all-in",
     "grade": "mistake",
     "why": "Bluffs fold and better hands call. A bluff catcher gains nothing by raising."
    },
    {
     "label": "Call 23.5bb",
     "grade": "ok",
     "why": "The price is 33.3%, and against a player you know to be wild this wins money. Without that read, you are hoping for bluffs that are hard to name on this board."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "You need one bluff for every two value hands. 88, 33 and 22 alone are 9 combinations, and no flush draw was ever possible, so few hands had a reason to call and then bluff. The practice table's coach calls with any top pair, so this fold is the next step up."
    }
   ],
   "lesson": "pro-bluff-catching"
  },
  {
   "id": "pro-spot-thin-value",
   "title": "Second pair, eager caller",
   "format": "cash",
   "difficulty": 3,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 11.5,
   "toCall": 0,
   "hero": [
    "Qd",
    "Jd"
   ],
   "board": [
    "Kc",
    "Js",
    "7d",
    "4h",
    "2s"
   ],
   "story": "You raised to 2.5bb and the BB called. You bet 3bb on the flop and got called, and the turn was checked by both. The BB checks the river. Tonight this friend has called three river bets with ace-high or a pair of fours.",
   "options": [
    {
     "label": "Bet 6bb",
     "grade": "best",
     "why": "You have seen this friend call with ace-high and small pairs, so second pair is a value hand here. A king beats you sometimes, but plenty of worse hands pay. The practice table's coach checks a medium pair, so this bet is the next step up."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "Against a careful player this is reasonable, since few worse hands call. Against this friend it gives up chips that the evidence says you would win."
    },
    {
     "label": "Bet 25bb",
     "grade": "mistake",
     "why": "More than twice the pot asks too much, even from a loose caller. Ace-high and small pairs start to fold, and mostly kings stay."
    }
   ],
   "lesson": "pro-exploit"
  },
  {
   "id": "pro-spot-after-the-loss",
   "title": "The hand after a bad beat",
   "format": "cash",
   "difficulty": 1,
   "street": "preflop",
   "pos": "CO",
   "vs": "UTG",
   "stack": 100,
   "pot": 4,
   "toCall": 2.5,
   "hero": [
    "Qs",
    "Qd"
   ],
   "board": [],
   "story": "Two minutes ago your aces lost a 200bb pot to kings. You bought in again. Now the UTG player who won that pot raises to 2.5bb, the HJ folds and it is your turn in the CO.",
   "options": [
    {
     "label": "Raise to 7.5bb",
     "grade": "best",
     "why": "QQ re-raises an early raise on any calm evening, so it does so now. Three times the open is the usual size in position. Playing scared after a loss is tilt too."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "The last pot makes you see aces everywhere. Only AA and KK are ahead of you, and queens win about 2 times in 3 against the hands on the UTG chart."
    },
    {
     "label": "Call 2.5bb",
     "grade": "ok",
     "why": "You keep a strong hand in play and act after UTG on every later street, but you win less from the worse pairs and AQ that would have paid."
    }
   ],
   "lesson": "pro-tilt"
  }
 ]
});
