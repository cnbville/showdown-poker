// Course 13: The last card
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "the-last-card",
 "title": "The last card",
 "level": "Expert",
 "tagline": "What to do when no more cards come",
 "about": "On the last card there is no more luck, only decisions. After this course you know which hands want to be paid, which only want to see the cards and which have to bet, and you answer a big bet or a raise with a count.",
 "lessons": [
  {
   "id": "lc-three-kinds",
   "title": "Three kinds of hands",
   "summary": "Get paid, see the cards, or make them fold",
   "minutes": 7,
   "goals": [
    "Sort your hand before you touch your chips",
    "Know why the middle checks",
    "Find the hands that can only win by betting"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "After the last card nothing can change any more. Your hand is as good as it will ever be, so only one question is left: what can a bet still do for it?"
    },
    {
     "t": "p",
     "text": "In this course the other player works out what you can hold, unless the story says otherwise. The counts come from the school's own players: the engine goes through every hand they can have after the moves you see. Real people differ, so take the numbers as a guide and keep watching your table."
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "What a bet does",
      "Your move"
     ],
     "rows": [
      [
       "Beats most of the hands that call",
       "Worse hands pay you",
       "Bet"
      ],
      [
       "Beats what folds, loses to what calls",
       "Nothing good",
       "Check and see the cards"
      ],
      [
       "Beats almost nothing",
       "It wins the pot when they fold",
       "Bet or give up"
      ]
     ],
     "caption": "Every hand on the last card is one of these 3 kinds."
    },
    {
     "t": "p",
     "text": "The middle row feels wrong at first, because with a middling hand you are ahead quite often. But look at what happens after a bet. The hands you beat fold and pay nothing. The hands that beat you call. Checking wins the same pots and loses less in the others."
    },
    {
     "t": "widget",
     "id": "bet-sizes",
     "hero": [
      "Kc",
      "Qc"
     ],
     "seat": "BTN",
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d",
      "Tc"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6, BB c, BB k",
     "hands": [
      [
       "Kc",
       "Qc"
      ],
      [
       "As",
       "8h"
      ],
      [
       "7h",
       "6h"
      ],
      [
       "8d",
       "8c"
      ]
     ]
    },
    {
     "t": "p",
     "text": "KQ earns with a small bet, because weaker pairs still pay it. The 3 eights want as much money in the pot as possible. 76 was drawing to a straight and missed, so it wins only when the other player folds, and for that the bet has to be big enough. With A8 every bet of half the pot or more loses against a check."
    },
    {
     "t": "h",
     "text": "A look at the middle"
    },
    {
     "t": "hand",
     "hero": [
      "As",
      "8h"
     ],
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d",
      "Tc"
     ],
     "caption": "You raised from the BTN, the BB called, and called again on the flop and the turn. When you both check now, you win about 64% of these pots. When you bet half the pot, about half their hands fold, nearly all of them worse than yours. Against the hands that call you win only about 29%."
    },
    {
     "t": "spot",
     "id": "lc-spot-second-pair",
     "title": "Ahead, and still no bet",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 21.5,
     "toCall": 0,
     "hero": [
      "As",
      "8h"
     ],
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d",
      "Tc"
     ],
     "story": "You raised to 2.5bb and the BB called. They called your 2bb on the flop and your 6bb on the turn. After the last card the BB checks.",
     "options": [
      {
       "label": "Check",
       "grade": "best",
       "why": "You win about 64% of these pots when the cards are shown. A bigger bet chases away the hands you beat and gets called by the hands that beat you."
      },
      {
       "label": "Bet 7bb",
       "grade": "ok",
       "why": "A small bet gets called by worse pairs about as often as by better ones. It earns nothing extra and costs nothing."
      },
      {
       "label": "Bet 21bb",
       "grade": "mistake",
       "why": "A bet of the full pot folds out nearly everything you beat. Of the hands that call, about 4 in 5 beat a pair of eights."
      }
     ],
     "lesson": "lc-three-kinds"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Name the hands first",
     "text": "Before you bet, answer 2 questions. Which worse hands call? Which better hands fold? If you find no answer to either, check."
    },
    {
     "t": "spot",
     "id": "lc-spot-missed-76",
     "title": "Seven high",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 21.5,
     "toCall": 0,
     "hero": [
      "7h",
      "6h"
     ],
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d",
      "Tc"
     ],
     "story": "You raised to 2.5bb and the BB called. You bet 2bb on the flop and 6bb on the turn with a draw to a straight, and the BB called both. The last card is no help, and the BB checks.",
     "options": [
      {
       "label": "Bet 7bb",
       "grade": "mistake",
       "why": "A third of the pot is cheap for them. Only about 1 hand in 6 folds, and you need 1 in 4."
      },
      {
       "label": "Bet 14bb",
       "grade": "best",
       "why": "Seven high never wins when the cards are shown. A bet of about two thirds of the pot makes more than half their hands fold, and you need 40%."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "Giving up costs you no more chips. But with a hand that wins only 1 pot in 100 this way, a bet earns more."
      }
     ],
     "lesson": "lc-three-kinds"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Sort before the last card falls",
     "text": "While the other player thinks about the turn, ask yourself where your hand will stand if nothing changes. You will act faster and give less away."
    }
   ],
   "check": [
    {
     "q": "Your hand beats everything that would fold and loses to everything that would call. Nobody has bet. What is best?",
     "options": [
      "A small bet, to be safe",
      "A big bet, to end it",
      "Check"
     ],
     "answer": 2,
     "why": "A bet cannot win anything extra here: worse hands fold, and better hands call. Checking wins the same pots for less."
    },
    {
     "q": "You missed your draw and hold seven high. How can you still win this pot?",
     "options": [
      "Only with a bet that makes them fold",
      "By checking, because they often have less",
      "With a small bet that gets called"
     ],
     "answer": 0,
     "why": "Seven high beats almost nothing. A bet that gets called loses, and a check loses too. Only a fold wins."
    },
    {
     "q": "You check second pair. The other player shows ace high, and you win. Did you miss a bet?",
     "options": [
      "Yes, ace high would have paid half the pot",
      "No, ace high folds to a bet",
      "Yes, a full pot bet would have won more"
     ],
     "answer": 1,
     "why": "Ace high beats only bluffs, so it folds to nearly any bet. You won exactly what there was to win."
    },
    {
     "q": "Which hands does it make sense to bet on the last card?",
     "options": [
      "The good ones only",
      "The good ones and the ones in the middle",
      "The good ones and some that beat nothing"
     ],
     "answer": 2,
     "why": "Good hands get paid by worse ones, and hopeless hands can make better ones fold. The middle does neither, so it checks."
    }
   ]
  },
  {
   "id": "lc-thin",
   "title": "One pair, one more bet",
   "summary": "When enough worse hands pay you",
   "minutes": 7,
   "goals": [
    "Judge a bet by the hands that call it",
    "Work out what one more bet earns",
    "See when the last card takes the bet away"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You hold one pair, all 5 cards are out and the other player checks. Many people turn their hand over and take the pot. Very often there was one more bet in it."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Thin value bet",
       "def": "A value bet with a hand that is good but far from the best. A few better hands call it too, so it earns only when worse hands call more often."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Look only at the calls",
     "text": "If you beat more than half of the hands that call, the bet earns. If you beat fewer, check. The hands that fold change nothing, because you win those pots anyway."
    },
    {
     "t": "hand",
     "hero": [
      "Qc",
      "Jc"
     ],
     "board": [
      "Qh",
      "7s",
      "3d",
      "4c",
      "9s"
     ],
     "caption": "You raised from the BTN and the BB called. They also called 2bb on the flop and 6bb on the turn, and now they check. The pot is 21.5bb. You beat about 9 in 10 of the hands they can have, so there is something to earn. The question is how much they will pay."
    },
    {
     "t": "formula",
     "name": "What one more bet earns",
     "expr": "how often they call × (you win − you lose) × bet",
     "lines": [
      "They call 7bb with 84 of 100 hands, and you beat 90% of those",
      "84% × (90% − 10%) × 7bb = 4.7bb more than a check",
      "They call 54bb with 17 of 100 hands, and you beat only half of those",
      "17% × (50% − 50%) × 54bb = nothing"
     ]
    },
    {
     "t": "widget",
     "id": "bet-sizes",
     "hero": [
      "Qc",
      "Jc"
     ],
     "seat": "BTN",
     "board": [
      "Qh",
      "7s",
      "3d",
      "4c",
      "9s"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6, BB c, BB k",
     "kinds": [
      "mind",
      "station",
      "rock"
     ]
    },
    {
     "t": "p",
     "text": "Now change who sits there. Somebody who calls a lot pays bigger bets with the same weak pairs, so ask for more. Somebody careful has already folded those pairs on the flop and the turn. What is left is good, and your queen is the hand in the middle: check."
    },
    {
     "t": "h",
     "text": "What the last card changes"
    },
    {
     "t": "table",
     "head": [
      "Last card on Qs Ts 6h 3d",
      "AQ still beats",
      "The bet that earns most"
     ],
     "rows": [
      [
       "2c, nothing changed",
       "About 96%",
       "The full pot"
      ],
      [
       "8c, two straights got there",
       "About 90%",
       "Half the pot"
      ],
      [
       "8 of spades, and the flush too",
       "About 80%",
       "Half the pot or less"
      ]
     ],
     "caption": "You bet the flop and the turn from the CO and the BB called both. The more hands got there, the smaller the bet."
    },
    {
     "t": "spot",
     "id": "lc-spot-checked-turn",
     "title": "After a checked turn",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 9.5,
     "toCall": 0,
     "hero": [
      "Kc",
      "Tc"
     ],
     "board": [
      "Kh",
      "9d",
      "4s",
      "7h",
      "3c"
     ],
     "story": "You raised to 2.5bb and the BB called your raise and 2bb on the flop. You both checked the turn. After the last card the BB checks again.",
     "options": [
      {
       "label": "Check",
       "grade": "mistake",
       "why": "You beat about 90% of what they can have. Taking the pot now leaves more than 4bb on the table."
      },
      {
       "label": "Bet 9bb",
       "grade": "best",
       "why": "Your check on the turn looked weak, so they do not believe you now. Two thirds of their hands still call the full pot, and you beat about 85% of those."
      },
      {
       "label": "All-in for 95.5bb",
       "grade": "mistake",
       "why": "That bet is 10 times the pot. Everything worse folds, and what calls has you beaten."
      }
     ],
     "lesson": "lc-thin"
    },
    {
     "t": "spot",
     "id": "lc-spot-aj-pot",
     "title": "Best pair, low cards",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "CO",
     "vs": "BB",
     "stack": 100,
     "pot": 27.5,
     "toCall": 0,
     "hero": [
      "Ah",
      "Jh"
     ],
     "board": [
      "Js",
      "9h",
      "4c",
      "4d",
      "2s"
     ],
     "story": "You raised to 2.5bb from the CO and the BB called. They called 3bb on the flop and 8bb on the turn. The last card is a 2 and the BB checks.",
     "options": [
      {
       "label": "Bet 27bb",
       "grade": "best",
       "why": "Many draws missed here, so a big bet looks like a bluff and gets called by worse pairs. You beat more than 9 in 10 of the hands that call."
      },
      {
       "label": "Bet 9bb",
       "grade": "ok",
       "why": "It gets called, but these hands also pay 3 times as much. You leave about 7bb behind."
      },
      {
       "label": "Check",
       "grade": "mistake",
       "why": "You beat about 96% of their hands. A check earns nothing from all of those pairs."
      }
     ],
     "lesson": "lc-thin"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "They will only call with better",
     "text": "People say it all evening and it is rarely true. Name 3 worse hands that called you on the turn. If they still beat a missed draw, they will look at you once more."
    }
   ],
   "check": [
    {
     "q": "Your bet gets called 50 times. You win 30 of those pots. What does that say about the bet?",
     "options": [
      "It loses, because 20 hands beat you",
      "It earns, because you win more than half of the calls",
      "Nothing, you need to know how often they fold"
     ],
     "answer": 1,
     "why": "You win the bet 30 times and lose it 20 times. The folds do not matter, since you win those pots with a check as well."
    },
    {
     "q": "They fold 70 of 100 hands to your bet. Of the 30 hands that call you beat 12. What is better?",
     "options": [
      "Check",
      "Bet, because they fold so often",
      "Bet more, so that they all fold"
     ],
     "answer": 0,
     "why": "You beat 12 of 30, which is less than half. The 70 hands that fold were losing to you anyway."
    },
    {
     "q": "You bet 10bb. They call with 60 of 100 hands and you beat 70% of those. How much more than a check does this earn?",
     "options": [
      "4.2bb",
      "6bb",
      "1.2bb",
      "2.4bb"
     ],
     "answer": 3,
     "why": "60% × (70% − 30%) × 10bb = 2.4bb."
    },
    {
     "q": "With one pair a bet of the full pot often earns less than a small one. Why?",
     "options": [
      "They raise big bets more often",
      "Worse pairs fold and better hands stay",
      "The pot gets too big for one pair"
     ],
     "answer": 1,
     "why": "The bigger the bet, the better the hands that call it. At some size you no longer beat half of them."
    }
   ]
  },
  {
   "id": "lc-overbet",
   "title": "More than the pot",
   "summary": "The biggest bet belongs to the best hands",
   "minutes": 8,
   "goals": [
    "Know why the best hands want the biggest bet",
    "See when the other player cannot have the best hands",
    "Pick the right bluffs for it"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "At most home tables nobody ever bets more than what is in the middle. With the right hand on the last card it is the bet that earns the most."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Overbet",
       "def": "A bet that is bigger than the pot."
      },
      {
       "term": "Capped",
       "def": "Said of somebody who can hardly hold the very best hands any more, because they would have raised with them earlier."
      }
     ]
    },
    {
     "t": "p",
     "text": "Take a player who knows the prices. They call just often enough that a bluff earns you nothing. The bigger your bet, the rarer they call. Your best hands still win more, because each call pays so much."
    },
    {
     "t": "table",
     "head": [
      "Your bet",
      "They call",
      "A hand that cannot lose wins"
     ],
     "rows": [
      [
       "Half the pot",
       "2 times in 3",
       "1.33 pots"
      ],
      [
       "The pot",
       "Half the time",
       "1.5 pots"
      ],
      [
       "Twice the pot",
       "1 time in 3",
       "1.67 pots"
      ],
      [
       "5 times the pot",
       "1 time in 6",
       "1.83 pots"
      ]
     ],
     "caption": "On average, with the pot itself included. Computed for a player who calls exactly as often as the price demands."
    },
    {
     "t": "p",
     "text": "That is a sum for perfect players. At a real table it needs 2 things: you can hold the best hands, and they cannot. Think about the BB who called on the flop and on the turn. With 2 pair or better most people would have raised by now. On many boards only about 1 in 10 of their hands is that good. They are capped, and you are not."
    },
    {
     "t": "widget",
     "id": "bet-sizes",
     "hero": [
      "Qd",
      "Jd"
     ],
     "seat": "CO",
     "board": [
      "Td",
      "9c",
      "3s",
      "8h",
      "Ac"
     ],
     "moves": "CO r2.5, BB c, BB k, CO b3.5, BB c, BB k, CO b9, BB c, BB k",
     "hands": [
      [
       "Qd",
       "Jd"
      ],
      [
       "Kc",
       "Tc"
      ],
      [
       "Kh",
       "Qh"
      ]
     ]
    },
    {
     "t": "p",
     "text": "QJ has the best straight, and its line keeps climbing up to twice the pot. KT has a pair of tens. It likes a bet too, but after about the full pot its line falls, because the hands that still call get better and better. KQ has nothing. It tells the same story as the straight and wins when the other player gives up, and a small bet does that nearly as well."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Can you have the best hands?",
       "text": "Go back through your own moves. Would you have played a straight, a flush or 3 of a kind like this?"
      },
      {
       "title": "Can they have them?",
       "text": "A player who only called all the way has them rarely. A player who raised, or who checked and called on a very wet board, may have them."
      },
      {
       "title": "Which hands go along as bluffs?",
       "text": "Take hands that win nothing at the showdown. With twice the pot you may have 2 bluffs for every 3 best hands."
      }
     ]
    },
    {
     "t": "spot",
     "id": "lc-spot-flush-big",
     "title": "A flush, and they checked",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 27.5,
     "toCall": 0,
     "hero": [
      "As",
      "Qs"
     ],
     "board": [
      "Ks",
      "9s",
      "4d",
      "7s",
      "2c"
     ],
     "story": "You raised to 2.5bb and the BB called. They called 3bb on the flop and 8bb on the turn, when the third spade came. After the last card they check.",
     "options": [
      {
       "label": "Bet 9bb",
       "grade": "ok",
       "why": "They call it a lot, but with the best flush you want more. A third of the pot leaves about 4bb behind."
      },
      {
       "label": "Bet 27bb",
       "grade": "best",
       "why": "You cannot lose. A bet of about the pot gets called by kings, by weaker flushes and by everybody who does not believe you."
      },
      {
       "label": "All-in for 86.5bb",
       "grade": "ok",
       "why": "That is 3 times the pot. They fold about 4 hands in 5, but each call pays you 86.5bb. In the long run it earns about as much."
      },
      {
       "label": "Check",
       "grade": "mistake",
       "why": "Nobody can bet for you any more. You act last, so a check ends the hand."
      }
     ],
     "lesson": "lc-overbet"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "With one pair it turns around",
     "text": "KQ on K 8 5 2 T earns with a small bet. Move all-in for 4 times the pot, and more than half of the hands that still call beat you. The bigger the bet, the better your hand has to be."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Look at who sits there",
     "text": "Somebody who calls a lot pays your best hands far too much, so bet big and leave the bluffs out. Somebody careful folds nearly everything to a big bet, so there the bluff earns."
    }
   ],
   "check": [
    {
     "q": "A player calls exactly as often as the price demands. You bet twice the pot with a hand that cannot lose. How often do they call?",
     "options": [
      "1 time in 3",
      "1 time in 2",
      "2 times in 3"
     ],
     "answer": 0,
     "why": "They call 1 / (1 + 2) of the time. You then win the pot always and 2 more pots in a third of the hands, 1.67 pots on average."
    },
    {
     "q": "Which player is capped?",
     "options": [
      "The one who has fewer chips",
      "The one who only called on the flop and the turn",
      "The one who bet twice"
     ],
     "answer": 1,
     "why": "With their best hands most players raise at some point. Somebody who only called rarely has them on the last card."
    },
    {
     "q": "You hold a good pair with a good kicker. Why is a bet of 3 times the pot bad?",
     "options": [
      "It is against good manners",
      "They will always fold, and you win nothing",
      "The hands that still call mostly beat you"
     ],
     "answer": 2,
     "why": "A giant bet picks out the best of their hands. Against those, one pair loses more often than it wins."
    },
    {
     "q": "You bet the pot with your best hands. How many bluffs fit next to 10 of them?",
     "options": [
      "5",
      "10",
      "2"
     ],
     "answer": 0,
     "why": "They need 1 / 3 to call a full pot bet. With 5 bluffs next to 10 best hands they win exactly 5 of 15 times, so calling and folding come out the same."
    }
   ]
  },
  {
   "id": "lc-missed",
   "title": "The draw that missed",
   "summary": "Which missed draws bluff, and for how much",
   "minutes": 8,
   "goals": [
    "Choose the right missed draws for a bluff",
    "See why the cheap bluff is the worst one",
    "Give up when the player never folds"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Your draw did not get there. You have nothing, and the other player checks. Most bluffs happen in this moment, and a lot of them are made with the wrong hands."
    },
    {
     "t": "p",
     "text": "If you bluffed with every missed draw, you would bluff far too often. So choose. The hands that lose anyway do the bluffing, and the hands that still win a pot now and then check."
    },
    {
     "t": "table",
     "head": [
      "Your hand on Kh 9h 6c 2s 2d",
      "Wins if you both check",
      "Better"
     ],
     "rows": [
      [
       "Ah 5h, ace high",
       "About 17%",
       "Check"
      ],
      [
       "Qh Jh, queen high",
       "About 12%",
       "Check, but it is close"
      ],
      [
       "Th 7h, ten high",
       "About 6%",
       "Bluff"
      ],
      [
       "8c 7c, a missed straight",
       "About 5%",
       "Bluff"
      ]
     ],
     "caption": "You bet the flop and the turn from the BTN, and the BB called both times. The pot is 30.5bb."
    },
    {
     "t": "p",
     "text": "There is a second reason. If you hold 2 hearts, the other player holds the missed hearts less often, and those were the hands that would have folded. The 87 without a heart leaves them all in the deck. That is why it is an even better bluff than the ten high with 2 hearts."
    },
    {
     "t": "h",
     "text": "What the bluff costs"
    },
    {
     "t": "table",
     "head": [
      "Your bet",
      "It has to work",
      "It works"
     ],
     "rows": [
      [
       "10bb, a third of the pot",
       "25% of the time",
       "About 25%"
      ],
      [
       "15bb, half the pot",
       "33%",
       "About 45%"
      ],
      [
       "21bb, two thirds",
       "41%",
       "About 55%"
      ],
      [
       "46bb, one and a half pots",
       "60%",
       "About 70%"
      ]
     ],
     "caption": "Against a player who works out what you can hold. The first column of numbers is bet / (pot + bet)."
    },
    {
     "t": "widget",
     "id": "bet-sizes",
     "hero": [
      "8c",
      "7c"
     ],
     "seat": "BTN",
     "board": [
      "Kh",
      "9h",
      "6c",
      "2s",
      "2d"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b3.5, BB c, BB k, BTN b9, BB c, BB k",
     "kinds": [
      "mind",
      "station",
      "rock"
     ],
     "view": "fold"
    },
    {
     "t": "p",
     "text": "The small bet looks safe, but it earns nothing. 3 in 4 hands call a third of the pot. From half the pot on they have to think, and the weaker pairs go."
    },
    {
     "t": "spot",
     "id": "lc-spot-missed-87",
     "title": "Nothing left but a bet",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 30.5,
     "toCall": 0,
     "hero": [
      "8c",
      "7c"
     ],
     "board": [
      "Kh",
      "9h",
      "6c",
      "2s",
      "2d"
     ],
     "story": "You raised to 2.5bb and the BB called. You bet 3.5bb on the flop and 9bb on the turn with your straight draw, and they called both. The last card is another 2, and the BB checks.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "It costs nothing more, but eight high wins only about 1 pot in 20."
      },
      {
       "label": "Bet 21bb",
       "grade": "best",
       "why": "This needs 41% folds, and close to 6 in 10 of their hands fold. You also block none of the missed hearts that give up."
      },
      {
       "label": "Bet 10bb",
       "grade": "mistake",
       "why": "They get a wonderful price. About 3 in 4 hands call, and you lose 10bb for nothing."
      }
     ],
     "lesson": "lc-missed"
    },
    {
     "t": "spot",
     "id": "lc-spot-missed-a5",
     "title": "Ace high with hearts",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 30.5,
     "toCall": 0,
     "hero": [
      "Ah",
      "5h"
     ],
     "board": [
      "Kh",
      "9h",
      "6c",
      "2s",
      "2d"
     ],
     "story": "You raised to 2.5bb and the BB called. You bet 3.5bb on the flop and 9bb on the turn with a flush draw, and they called both. The last card is another 2, and the BB checks.",
     "options": [
      {
       "label": "Bet 10bb",
       "grade": "mistake",
       "why": "Too small to make a pair fold, and what does fold is mostly worse than ace high."
      },
      {
       "label": "Bet 21bb",
       "grade": "ok",
       "why": "It works often enough to come out even. But you give up the pots that ace high wins for free."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "Ace high beats every missed draw they have and wins about 1 pot in 6 without another chip. Leave the bluffing to weaker hands."
      }
     ],
     "lesson": "lc-missed"
    },
    {
     "t": "quiz",
     "q": "The same missed draw, but this player has called every bet tonight, with any pair. What now?",
     "options": [
      "Bet bigger, until it works",
      "Check and give up",
      "Bet small, it is cheaper"
     ],
     "answer": 1,
     "why": "A bluff wins only when somebody folds. Against a player who does not fold, save it and wait for a good hand. Those they pay too."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Bluff from the bottom",
     "text": "The best bluffs are the hands that win least at the showdown and that leave the missed draws to the other player."
    }
   ],
   "check": [
    {
     "q": "The pot is 30bb and you bluff with 15bb. How often does it have to work?",
     "options": [
      "1 time in 3",
      "1 time in 2",
      "1 time in 4"
     ],
     "answer": 0,
     "why": "15 / (30 + 15) = 1 / 3. Everything above that is profit."
    },
    {
     "q": "Two missed draws, one with an ace and one with ten high. Which one bluffs?",
     "options": [
      "The ace, because it is stronger",
      "The ten high, because it never wins by checking",
      "Neither, missed draws give up"
     ],
     "answer": 1,
     "why": "Ace high wins some pots at the showdown. Ten high has nothing to lose, so it makes the better bluff."
    },
    {
     "q": "Why can it hurt a bluff to hold 2 cards of the missed flush draw?",
     "options": [
      "Your bet looks weaker",
      "They call more often out of fear",
      "They hold the missed draw less often, and it would have folded"
     ],
     "answer": 2,
     "why": "Your cards are missing in their hands. If you hold the hearts, they have fewer missed hearts and more pairs."
    },
    {
     "q": "A bet of a third of the pot has to work only 25% of the time. Why is it often a bad bluff?",
     "options": [
      "Almost nobody folds to it",
      "It wins too little when it works",
      "The other player always raises"
     ],
     "answer": 0,
     "why": "The price for you is good, and the price for them is even better. Nearly every pair calls."
    }
   ]
  },
  {
   "id": "lc-big-bet",
   "title": "They bet big",
   "summary": "Count what beats you before you call",
   "minutes": 8,
   "goals": [
    "Turn the bet into a price",
    "Ask what they had at every step before",
    "Let the kind of player decide the close ones"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "All 5 cards are out, you hold one pair and the other player bets nearly the whole pot. Folding feels weak and calling feels brave. Forget both feelings and count."
    },
    {
     "t": "formula",
     "name": "The price",
     "expr": "call / (pot + call)",
     "lines": [
      "The pot was 22.5bb and they bet 22bb, so 44.5bb are in the middle",
      "22 / (44.5 + 22) = 33%",
      "You need to be ahead 1 time in 3"
     ]
    },
    {
     "t": "p",
     "text": "One bet on its own tells you little. The whole hand tells you a lot: what they raised before the flop, what kept betting on the turn, and what is left now. Go through it with the tool. The bigger a square, the more of those hands fit the story."
    },
    {
     "t": "widget",
     "id": "holding",
     "hero": [
      "Kc",
      "Jc"
     ],
     "seat": "BB",
     "board": [
      "Kd",
      "9s",
      "4h",
      "6c",
      "2s"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6.5, BB c, BB k, BTN b22",
     "notes": [
      "From the last seat before the blinds they raise a lot of hands, good ones and thin ones.",
      "A small bet on the flop comes with nearly everything. It says almost nothing.",
      "The second bet is a stronger sign. Hands that were only curious have dropped out.",
      "A big bet at the end. Many good kings are here, and so are the hands that missed and have no other way to win."
     ]
    },
    {
     "t": "p",
     "text": "Your king with a jack beats about 6 in 10 of these hands, twice as many as you need. A pair of nines beats fewer than 3 in 10, because it loses to every king and to every bigger pair. Both hands only beat what is weak. The king just beats much more of it."
    },
    {
     "t": "table",
     "head": [
      "Who bets big at the end",
      "Has nothing",
      "Has 2 pair or better"
     ],
     "rows": [
      [
       "Somebody wild",
       "28%",
       "35%"
      ],
      [
       "Somebody who thinks",
       "12%",
       "41%"
      ],
      [
       "A steady player",
       "9%",
       "59%"
      ],
      [
       "Somebody who calls a lot",
       "2%",
       "80%"
      ],
      [
       "Somebody careful",
       "Almost never",
       "84%"
      ]
     ],
     "caption": "Bets of 60% of the pot or more on the last card, counted in 72,000 hands of the school's players. The rest are single pairs."
    },
    {
     "t": "spot",
     "id": "lc-spot-king-call",
     "title": "A king against a big bet",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 44.5,
     "toCall": 22,
     "hero": [
      "Kc",
      "Jc"
     ],
     "board": [
      "Kd",
      "9s",
      "4h",
      "6c",
      "2s"
     ],
     "story": "The BTN raised to 2.5bb and you called. You called 2bb on the flop and 6.5bb on the turn. Now you check and they bet 22bb. This player thinks and knows how to bluff.",
     "options": [
      {
       "label": "Call 22bb",
       "grade": "best",
       "why": "You need 33% and win about 6 times in 10. They bet weaker pairs and missed hands here too."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "That gives up a hand that beats most of what they can hold. The call is worth about 20bb."
      },
      {
       "label": "All-in for 89bb",
       "grade": "mistake",
       "why": "Worse hands fold and better ones call. The call already earns what there is to earn."
      }
     ],
     "lesson": "lc-big-bet"
    },
    {
     "t": "spot",
     "id": "lc-spot-king-fold",
     "title": "The same king, somebody careful",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 44.5,
     "toCall": 22,
     "hero": [
      "Kc",
      "Jc"
     ],
     "board": [
      "Kd",
      "9s",
      "4h",
      "6c",
      "2s"
     ],
     "story": "The same cards and the same bets: 2.5bb, 2bb, 6.5bb and now 22bb. But the BTN is a careful player who has not shown a single bluff all evening.",
     "options": [
      {
       "label": "Call 22bb",
       "grade": "mistake",
       "why": "The price is still 33%, but somebody careful bets this only with better kings or more. You win almost never."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "What somebody bets 3 times and who bets it matters more than your own cards. Here nearly every hand beats you."
      },
      {
       "label": "All-in for 89bb",
       "grade": "mistake",
       "why": "They bet 3 times because they like their hand. They will not fold it now."
      }
     ],
     "lesson": "lc-big-bet"
    },
    {
     "t": "spot",
     "id": "lc-spot-nine-fold",
     "title": "A pair in the middle",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BB",
     "vs": "CO",
     "stack": 100,
     "pot": 38.5,
     "toCall": 17,
     "hero": [
      "9s",
      "8s"
     ],
     "board": [
      "Qd",
      "9c",
      "4h",
      "3s",
      "Kd"
     ],
     "story": "The CO raised to 2.5bb and you called. You called 2bb on the flop and 6bb on the turn with your nines. The last card is a king, you check, and they bet 17bb into 21.5bb. This player thinks and knows how to bluff.",
     "options": [
      {
       "label": "Fold",
       "grade": "best",
       "why": "You need 31% and win about 26%. The king passed your nines, and it helped many of the hands they bet."
      },
      {
       "label": "Call 17bb",
       "grade": "mistake",
       "why": "A pair of nines beats only what missed. They bluff here too, but too seldom for this price."
      }
     ],
     "lesson": "lc-big-bet"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Call with your better hands",
     "text": "Nobody has to call every time. If you meet a big bet with all your kings and let the nines go, you call often enough, and with the right ones."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "I want to see it",
     "text": "Curiosity costs 22bb here. If you want to know, fold and ask after the game."
    }
   ],
   "check": [
    {
     "q": "The pot is 20bb and they bet 20bb. How often do you have to be ahead?",
     "options": [
      "50%",
      "33%",
      "25%"
     ],
     "answer": 1,
     "why": "You call 20bb and the pot becomes 60bb. 20 / 60 = 33%."
    },
    {
     "q": "A careful player bets the flop, the turn and nearly the pot at the end. You hold a good pair. What is likely?",
     "options": [
      "They have at least a better pair",
      "They missed a draw",
      "They want to know where they stand"
     ],
     "answer": 0,
     "why": "Careful players bet 3 times with hands they are happy to show. More than 8 of 10 such bets were 2 pair or better."
    },
    {
     "q": "Why does a good king call and a pair of nines fold, although both only beat weak hands?",
     "options": [
      "Kings are luckier",
      "The nines could still improve",
      "The king also beats the weaker pairs they bet"
     ],
     "answer": 2,
     "why": "Both beat a missed draw. The king also beats every smaller pair, and that makes it win twice as often."
    },
    {
     "q": "You need 33% and think you win about 28%. What do you do?",
     "options": [
      "Fold, and do not worry about it",
      "Call, it is nearly enough",
      "Raise, so that the price no longer matters"
     ],
     "answer": 0,
     "why": "A close fold costs almost nothing when it is wrong. Many close calls add up."
    }
   ]
  },
  {
   "id": "lc-raised",
   "title": "Raised at the very end",
   "summary": "The strongest move there is, and how to use it",
   "minutes": 8,
   "goals": [
    "Know what a raise on the last card means",
    "Fold a good hand at a good price",
    "Find the hand that can raise as a bluff"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You bet your good hand on the last card, and the other player raises. It feels like an insult. Take it as news, because with the players of this school no other move means a strong hand so often."
    },
    {
     "t": "table",
     "head": [
      "2 pair or better when they raise",
      "Somebody who thinks",
      "A steady player",
      "Somebody wild"
     ],
     "rows": [
      [
       "On the flop",
       "25%",
       "32%",
       "17%"
      ],
      [
       "On the turn",
       "55%",
       "58%",
       "36%"
      ],
      [
       "On the last card",
       "83%",
       "84%",
       "51%"
      ]
     ],
     "caption": "Counted in 72,000 hands. On the flop a raise can be a draw. On the last card no draw is left."
    },
    {
     "t": "p",
     "text": "Think about it from their side. Your bet says that you like your hand. To raise anyway they need a hand that beats good ones, or a lot of courage. With a middling hand hardly anybody raises here, because a call is so much cheaper."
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
      "2d",
      "Jc"
     ],
     "moves": "BTN r2.5, BB c, BB k, BTN b2, BB c, BB k, BTN b6.5, BB c, BB k, BTN b13, BB r42",
     "notes": [
      "They only called your raise, so the very best pairs are rare here.",
      "The call on the flop keeps most pairs and some draws.",
      "After the second call it is mostly pairs. Many 2 pair hands would have raised by now.",
      "They check to you, you bet, and they raise to 42bb. Look how little is left."
     ]
    },
    {
     "t": "formula",
     "name": "The price",
     "expr": "call / (pot + call)",
     "lines": [
      "77.5bb are in the middle and you have to add 29bb",
      "29 / (77.5 + 29) = 27%",
      "AK wins about 25% here"
     ]
    },
    {
     "t": "spot",
     "id": "lc-spot-ak-raised",
     "title": "Top pair, best kicker",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 77.5,
     "toCall": 29,
     "hero": [
      "As",
      "Kd"
     ],
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d",
      "Jc"
     ],
     "story": "You raised to 2.5bb and the BB called. They called 2bb on the flop and 6.5bb on the turn. After the last card they check, you bet 13bb and they raise to 42bb.",
     "options": [
      {
       "label": "All-in for 89bb",
       "grade": "mistake",
       "why": "Everything you beat folds, and everything that beats you calls. That is the worst of both."
      },
      {
       "label": "Call 29bb",
       "grade": "ok",
       "why": "You win about 1 time in 4 and need 27%. The mistake is small, and it gets big against somebody careful."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "The bet was right and the fold is right too. 3 in 4 of their hands are 2 pair or better now."
      }
     ],
     "lesson": "lc-raised"
    },
    {
     "t": "spot",
     "id": "lc-spot-kj-raised",
     "title": "Two pair and a raise",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 77.5,
     "toCall": 29,
     "hero": [
      "Kd",
      "Jd"
     ],
     "board": [
      "Kh",
      "8s",
      "5c",
      "2d",
      "Jc"
     ],
     "story": "The same hand with KJ. The last card gives you 2 pair, you bet 13bb after a check, and the BB raises to 42bb.",
     "options": [
      {
       "label": "Call 29bb",
       "grade": "best",
       "why": "You beat every smaller 2 pair and win about 6 times in 10. You only need 27%."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You have the best 2 pair on this board. Only 3 of a kind beats it."
      },
      {
       "label": "All-in for 89bb",
       "grade": "mistake",
       "why": "Only the hands that beat you are sure to call. A call wins the same from all the others."
      }
     ],
     "lesson": "lc-raised"
    },
    {
     "t": "h",
     "text": "Plan it before you bet"
    },
    {
     "t": "p",
     "text": "A bet that you may have to give up is still a good bet. The 13bb with AK earn from all the kings and jacks that only call. Decide in advance: if they raise, I fold. Then the raise costs you 13bb and nothing more."
    },
    {
     "t": "h",
     "text": "And now you raise"
    },
    {
     "t": "p",
     "text": "Everybody believes a raise on the last card, so it is also the strongest bluff there is. All-in for 89bb into 44.5bb has to work 67% of the time. Against a player who thinks it works about 3 times in 4. Keep it for the right hand: one that is too weak to call, with a card in it that they would need for 2 pair or 3 of a kind."
    },
    {
     "t": "spot",
     "id": "lc-spot-nine-raise",
     "title": "Too weak to call",
     "format": "cash",
     "difficulty": 3,
     "street": "river",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 44.5,
     "toCall": 22,
     "hero": [
      "9c",
      "8c"
     ],
     "board": [
      "Kd",
      "9s",
      "4h",
      "6c",
      "2s"
     ],
     "story": "The BTN raised to 2.5bb and you called with 98. You called 2bb on the flop and 6.5bb on the turn. Now you check and they bet 22bb into 22.5bb. This player thinks, and you have not been caught bluffing tonight.",
     "options": [
      {
       "label": "Call 22bb",
       "grade": "mistake",
       "why": "You need 33% and win less than 3 times in 10. The nines beat only the hands that missed."
      },
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Nothing is wrong with that. But here a raise earns more than it risks."
      },
      {
       "label": "All-in for 89bb",
       "grade": "best",
       "why": "It has to work 2 times in 3 and works about 3 times in 4. Your nine makes 3 nines and 2 pair rarer in their hand."
      }
     ],
     "lesson": "lc-raised"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "This bluff needs a listener",
     "text": "Somebody careful or somebody who calls a lot has a real hand after 3 bets and pays you. And once you have been caught, even the players who think will look you up more often."
    }
   ],
   "check": [
    {
     "q": "A careful player raises your bet on the last card. You hold top pair with the best kicker. What do you do?",
     "options": [
      "Fold",
      "Call, the price is good",
      "Raise again to find out"
     ],
     "answer": 0,
     "why": "Careful players raise here with 2 pair or better almost every time. One pair has no chance often enough."
    },
    {
     "q": "Why is a raise on the flop less scary than one on the last card?",
     "options": [
      "The chips are smaller",
      "On the flop it can be a draw",
      "People do not think on the flop"
     ],
     "answer": 1,
     "why": "On the flop there are many draws that raise. On the last card a draw got there or missed, and few people raise with a miss."
    },
    {
     "q": "You plan to bet 13bb and to fold to a raise. Is that a contradiction?",
     "options": [
      "Yes, never bet a hand you would fold",
      "No, worse hands pay the bet and only better ones raise",
      "Yes, you lose 13bb for nothing"
     ],
     "answer": 1,
     "why": "The bet earns from all the worse hands that call. When the raise comes, the news is worth more than the 13bb."
    },
    {
     "q": "77bb are in the middle and you have to call 29bb. You win about 1 time in 4. What is this call?",
     "options": [
      "Clearly good",
      "A disaster",
      "Close, and a little too expensive"
     ],
     "answer": 2,
     "why": "29 / (77 + 29) = 27%, and you win about 25%. That is almost even, so the kind of player decides."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "lc-x-sets",
   "title": "Three nines and no scare card",
   "format": "cash",
   "difficulty": 1,
   "street": "river",
   "pos": "HJ",
   "vs": "BB",
   "stack": 100,
   "pot": 30.5,
   "toCall": 0,
   "hero": [
    "9d",
    "9s"
   ],
   "board": [
    "Kh",
    "9h",
    "6c",
    "2s",
    "Qd"
   ],
   "story": "You raised to 2.5bb from the HJ and the BB called. They called 3.5bb on the flop and 9bb on the turn. The last card misses every flush draw, and the BB checks.",
   "options": [
    {
     "label": "Bet 10bb",
     "grade": "ok",
     "why": "It earns, but a third of the pot is little for 3 of a kind. You leave about 4bb behind."
    },
    {
     "label": "Bet 30bb",
     "grade": "best",
     "why": "Only a pair of kings or queens in the hand could beat you, and those raise earlier. Kings and queens pay a full pot bet."
    },
    {
     "label": "Check",
     "grade": "mistake",
     "why": "You act last. Nobody will put money in for you."
    }
   ],
   "lesson": "lc-overbet"
  },
  {
   "id": "lc-x-tens",
   "title": "A pair of tens on a queen",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 21.5,
   "toCall": 0,
   "hero": [
    "Td",
    "Th"
   ],
   "board": [
    "Qs",
    "7c",
    "4d",
    "2h",
    "Js"
   ],
   "story": "You raised to 2.5bb and the BB called. They called 2bb on the flop and 6bb on the turn. The last card is a jack, and the BB checks.",
   "options": [
    {
     "label": "Bet 7bb",
     "grade": "best",
     "why": "Sevens, fours and small pairs still pay a third of the pot. You beat about 4 in 5 of the hands that call."
    },
    {
     "label": "Bet 21bb",
     "grade": "mistake",
     "why": "Against a full pot bet the small pairs fold. More than half of the hands that call beat you."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "You win the pot 4 times in 5. But a small bet would have earned a few chips more."
    }
   ],
   "lesson": "lc-thin"
  },
  {
   "id": "lc-x-65",
   "title": "Six high after two bets",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 24.5,
   "toCall": 0,
   "hero": [
    "6c",
    "5c"
   ],
   "board": [
    "Ks",
    "8h",
    "7c",
    "2d",
    "Qs"
   ],
   "story": "You raised to 2.5bb and the BB called. You bet 2.5bb on the flop and 7bb on the turn with your straight draw. The queen does not help, and the BB checks.",
   "options": [
    {
     "label": "Bet 8bb",
     "grade": "mistake",
     "why": "A third of the pot folds out about 1 hand in 4. That is just the price, so you earn nothing."
    },
    {
     "label": "Bet 13bb",
     "grade": "best",
     "why": "The queen helps your story. More than half of their hands fold, and you need about 35%."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "Six high never wins. Giving up is cheap, but the bet earns more."
    }
   ],
   "lesson": "lc-missed"
  },
  {
   "id": "lc-x-flushcard",
   "title": "The third heart",
   "format": "cash",
   "difficulty": 3,
   "street": "river",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 52.5,
   "toCall": 22,
   "hero": [
    "Jc",
    "Td"
   ],
   "board": [
    "Jh",
    "8h",
    "4c",
    "2s",
    "3h"
   ],
   "story": "The BTN raised to 2.5bb and you called with JT. You called 3.5bb on the flop and 9bb on the turn. The last card is the third heart, you check and they bet 22bb into 30.5bb.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "The heart looks bad, but it also completes only a part of what they bet. You still win about 4 times in 10."
    },
    {
     "label": "Call 22bb",
     "grade": "best",
     "why": "You need 30%. Between the flushes there are many weaker pairs and missed straights that also bet."
    },
    {
     "label": "All-in for 85bb",
     "grade": "mistake",
     "why": "Everything worse folds and every flush calls."
    }
   ],
   "lesson": "lc-big-bet"
  },
  {
   "id": "lc-x-nines",
   "title": "The nines again, another player",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 44.5,
   "toCall": 22,
   "hero": [
    "9c",
    "8c"
   ],
   "board": [
    "Kd",
    "9s",
    "4h",
    "6c",
    "2s"
   ],
   "story": "The BTN is somebody who calls nearly everything and seldom bets. Today they raised to 2.5bb and bet 2bb, 6.5bb and now 22bb into 22.5bb. You called 3 times with 98.",
   "options": [
    {
     "label": "Fold",
     "grade": "best",
     "why": "Somebody who seldom bets has bet 3 times. You win almost never, and they never fold."
    },
    {
     "label": "Call 22bb",
     "grade": "mistake",
     "why": "Your nines beat a bluff, and this player does not bluff."
    },
    {
     "label": "All-in for 89bb",
     "grade": "mistake",
     "why": "A bluff needs somebody who can fold. This player calls with every king."
    }
   ],
   "lesson": "lc-raised"
  },
  {
   "id": "lc-x-kings-raised",
   "title": "Three kings and a raise",
   "format": "cash",
   "difficulty": 1,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 77.5,
   "toCall": 29,
   "hero": [
    "Kd",
    "Ks"
   ],
   "board": [
    "Kh",
    "8s",
    "5c",
    "2d",
    "Jc"
   ],
   "story": "You raised to 2.5bb and the BB called. You bet the flop, the turn and 13bb on the last card. Now the BB raises to 42bb.",
   "options": [
    {
     "label": "Call 29bb",
     "grade": "mistake",
     "why": "You cannot lose this hand. A call leaves 47bb behind that many of their hands would still pay."
    },
    {
     "label": "All-in for 89bb",
     "grade": "best",
     "why": "No hand beats 3 kings on this board. About half of their raises pay you off."
    }
   ],
   "lesson": "lc-raised"
  },
  {
   "id": "lc-x-aq-small",
   "title": "A pair of fives on the board",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 21.5,
   "toCall": 0,
   "hero": [
    "Ad",
    "Qc"
   ],
   "board": [
    "Qh",
    "8d",
    "5s",
    "5c",
    "3h"
   ],
   "story": "You raised to 2.5bb and the BB called. They called 2bb on the flop and 6bb on the turn, when the second 5 came. After the last card they check.",
   "options": [
    {
     "label": "Check",
     "grade": "mistake",
     "why": "You beat about 96% of their hands. A check gives away about 6bb."
    },
    {
     "label": "Bet 7bb",
     "grade": "best",
     "why": "Nearly every hand they have pays a third of the pot, and you beat nearly all of them."
    },
    {
     "label": "Bet 14bb",
     "grade": "ok",
     "why": "It earns well too. But about 6 in 10 of their hands fold, so the small bet earns a little more."
    }
   ],
   "lesson": "lc-thin"
  },
  {
   "id": "lc-x-straight",
   "title": "The best straight, an ace falls",
   "format": "cash",
   "difficulty": 1,
   "street": "river",
   "pos": "CO",
   "vs": "BB",
   "stack": 100,
   "pot": 30.5,
   "toCall": 0,
   "hero": [
    "Qd",
    "Jd"
   ],
   "board": [
    "Td",
    "9c",
    "3s",
    "8h",
    "Ac"
   ],
   "story": "You raised to 2.5bb from the CO and the BB called. They called 3.5bb on the flop and 9bb on the turn, when the 8 gave you a straight. The last card is an ace, and they check.",
   "options": [
    {
     "label": "Bet 10bb",
     "grade": "ok",
     "why": "About half their hands pay it, and you could ask for 3 times as much. You leave about 6bb behind."
    },
    {
     "label": "Bet 30bb",
     "grade": "best",
     "why": "You cannot lose. The ace is a card you like to bet, so many pairs do not believe you and call."
    },
    {
     "label": "Check",
     "grade": "mistake",
     "why": "You act last, so a check ends the hand. With the best straight that costs you more than 11bb."
    }
   ],
   "lesson": "lc-overbet"
  }
 ]
});
