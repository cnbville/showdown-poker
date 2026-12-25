// Course 4: After the flop
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "after-the-flop",
 "title": "After the flop",
 "level": "Intermediate",
 "tagline": "Bet, check, call or fold with a reason",
 "about": "See what the flop gave you, read the board, and pick a sensible bet, check, call or fold on the flop, turn and river.",
 "lessons": [
  {
   "id": "post-what-you-have",
   "title": "What the flop gave you",
   "summary": "Sort your hand into 1 of 5 groups on every flop",
   "minutes": 5,
   "goals": [
    "Sort any hand on any flop into 1 of 5 groups",
    "Spot flush draws and open-ended straight draws",
    "Tell your own pair from a pair on the board"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Three shared cards have just landed and it will soon be your turn. Before you think about betting, answer one question: what do I have? This lesson gives you 5 groups to sort every hand into."
    },
    {
     "t": "p",
     "text": "Here is one flop, the jack of hearts, the 8 of hearts and the 3 of clubs, with hands from each group. The practice table's coach sorts your hand the same way, so these 5 words will keep coming back."
    },
    {
     "t": "table",
     "head": [
      "Group",
      "What it means",
      "On J 8 3 with 2 hearts"
     ],
     "rows": [
      [
       "**Strong**",
       "Two pair or better, using your own cards",
       "88 (three 8s), J8 (two pair)"
      ],
      [
       "**Good**",
       "A pair of the highest shared card, or a higher pair in your hand",
       "AJ, QQ"
      ],
      [
       "**Medium**",
       "Any lower pair",
       "T8, 55"
      ],
      [
       "**Draw**",
       "4 cards to a flush, or 4 in a row that can grow at both ends",
       "A5 of hearts, T9"
      ],
      [
       "**Nothing**",
       "None of the above",
       "AK or QT, with no heart"
      ]
     ]
    },
    {
     "t": "hand",
     "hero": [
      "8s",
      "8c"
     ],
     "board": [
      "Jh",
      "8h",
      "3c"
     ],
     "caption": "**Strong.** A pair in your hand found a third 8 on the board. This is called a set, and opponents rarely see it coming."
    },
    {
     "t": "hand",
     "hero": [
      "Ts",
      "9s"
     ],
     "board": [
      "Jh",
      "8h",
      "3c"
     ],
     "caption": "**Draw.** You have 8, 9, T and J in a row. A 7 or a queen completes a straight, so this one is open at both ends."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Top pair",
       "def": "A pair made with one of your cards and the highest shared card."
      },
      {
       "term": "Overpair",
       "def": "A pair in your hand that is higher than every shared card."
      },
      {
       "term": "Set",
       "def": "Three of a kind made with a pair in your hand and one shared card."
      },
      {
       "term": "Flush draw",
       "def": "4 cards of one suit, using at least one of yours, with a card still to come."
      },
      {
       "term": "Open-ended draw",
       "def": "4 cards in a row that become a straight with a card at either end."
      },
      {
       "term": "Gutshot",
       "def": "A straight draw that only one rank can fill, usually because the gap is in the middle. QT on J 8 3 needs a 9."
      }
     ]
    },
    {
     "t": "quiz",
     "q": "You hold a pair of 5s. Which group is it on this flop?",
     "cards": [
      "5s",
      "5d"
     ],
     "board": [
      "Jh",
      "8h",
      "3c"
     ],
     "options": [
      "Good, because it is a pocket pair",
      "Strong, because both cards are yours",
      "Medium, because the jack is higher"
     ],
     "answer": 2,
     "why": "Compare your pair with the highest shared card. A jack is on the board, so a pair of 5s is a lower pair: medium."
    },
    {
     "t": "h",
     "text": "Ask in this order"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Do I have a pair or better?",
       "text": "Count it only if at least one of your own cards is part of it. Two pair or better is strong."
      },
      {
       "title": "Is my single pair on top?",
       "text": "If it matches the highest shared card, or is a pair in your hand above all of them, it is good. Any lower pair is medium."
      },
      {
       "title": "Do I have a strong draw?",
       "text": "Look for 4 of one suit or 4 in a row open at both ends. With no pair, or only a lower pair, that makes your hand a draw. A gutshot alone counts as nothing. The practice table also files a lower pair with a gutshot under draws."
      }
     ]
    },
    {
     "t": "quiz",
     "q": "Which group is ace-queen here?",
     "cards": [
      "Ah",
      "Qd"
     ],
     "board": [
      "Kd",
      "Kc",
      "6s"
     ],
     "options": [
      "Good: a pair of kings",
      "Nothing: the kings belong to everyone",
      "Medium: a pair with an ace beside it"
     ],
     "answer": 1,
     "why": "Both kings are shared cards, so every player at the table has that pair. Your ace and queen have not paired anything yet."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Counting a pair on the board as your own",
     "text": "When the board shows a pair, take it away in your mind and look again. QQ on 8 8 3 is two pair on paper, yet everyone shares the 8s, so judge the queens alone: a pair above the board, good. AQ on K K 6 counts as ace high: nothing."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Sort again on every street",
     "text": "A street is one stage of betting: the flop, the turn or the river. Each new card can move you up or down. T9 on J 8 3 is a draw. If the turn is a 7 you are strong, and if the river comes and you still have no pair, a draw becomes nothing."
    }
   ],
   "check": [
    {
     "q": "Which group is this hand?",
     "cards": [
      "Ks",
      "Qs"
     ],
     "board": [
      "As",
      "9s",
      "4d"
     ],
     "options": [
      "Medium",
      "Nothing",
      "Good",
      "Draw"
     ],
     "answer": 3,
     "why": "You have no pair, but 4 spades. One more spade makes a flush, so this is a flush draw."
    },
    {
     "q": "The flop is T 7 4 in 3 suits. Which of these hands is medium?",
     "board": [
      "Td",
      "7c",
      "4s"
     ],
     "options": [
      "AT",
      "87",
      "JJ",
      "T7"
     ],
     "answer": 1,
     "why": "87 has a pair of 7s with a ten above it. AT is top pair and JJ is an overpair, both good, and T7 is two pair, which is strong."
    },
    {
     "q": "Which cards complete your straight?",
     "cards": [
      "Qs",
      "Js"
     ],
     "board": [
      "Kh",
      "Td",
      "4c"
     ],
     "options": [
      "Any ace or any 9",
      "Only an ace",
      "Only a 9",
      "Any ace, 9 or 8"
     ],
     "answer": 0,
     "why": "T, J, Q and K are 4 in a row. An ace on top or a 9 at the bottom makes 5, so this is an open-ended draw."
    },
    {
     "q": "You hold a pair of 9s. On which flop is it an overpair?",
     "cards": [
      "9s",
      "9c"
     ],
     "options": [
      "T 6 2",
      "9 6 2",
      "8 5 3",
      "A 8 4"
     ],
     "answer": 2,
     "why": "An overpair is higher than every shared card, and only 8 5 3 has nothing above a 9. On 9 6 2 you have a set, which is even better."
    }
   ]
  },
  {
   "id": "post-board-texture",
   "title": "Dry and wet flops",
   "summary": "See how fast a flop can change who is winning",
   "minutes": 5,
   "goals": [
    "Tell dry, wet and paired flops apart at a glance",
    "Name the best possible hand on a flop",
    "Explain why the same pair is safer on some flops"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The same two hands meet on two flops. On the first, a pair of jacks wins 75% of the time. On the second it wins 33%. Only the shared cards changed, and you can learn to see the difference in seconds."
    },
    {
     "t": "p",
     "text": "Look at 3 things on the flop: how many suits, how close the ranks are, and whether 2 cards match. Together they tell you how many hands could connect and how much the turn can change."
    },
    {
     "t": "cards",
     "label": "Dry",
     "cards": [
      "Kd",
      "7c",
      "2s"
     ],
     "caption": "3 suits and ranks far apart. There is no flush draw and no open-ended draw, so the best hand now usually stays best."
    },
    {
     "t": "cards",
     "label": "Wet",
     "cards": [
      "9h",
      "8h",
      "7c"
     ],
     "caption": "2 cards share a suit and all 3 are in a row. Straights, flush draws, straight draws and pairs with a draw are all possible."
    },
    {
     "t": "cards",
     "label": "Paired",
     "cards": [
      "8s",
      "8d",
      "3c"
     ],
     "caption": "2 of the four 8s are already on the board, so few hands hit this flop. Most players have what they had before it."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Dry flop",
       "def": "A flop with different suits and ranks far apart, where few draws are possible."
      },
      {
       "term": "Wet flop",
       "def": "A flop with close ranks and a shared suit, where many hands and draws connect."
      },
      {
       "term": "Paired flop",
       "def": "A flop where 2 of the 3 shared cards have the same rank."
      },
      {
       "term": "The nuts",
       "def": "The best hand anyone could have with the shared cards showing now."
      }
     ]
    },
    {
     "t": "h",
     "text": "One match-up, two flops"
    },
    {
     "t": "p",
     "text": "You hold ace-jack and your opponent has the king and queen of hearts. On J 7 2 with no hearts you win 75% of the time. Now make the flop J T 8 with 2 hearts. You are still ahead with your pair of jacks, but any heart, ace, king, queen or 9 on the next card puts you behind. Try it below, then change the flop."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "As",
      "Jd"
     ],
     "villain": [
      "Kh",
      "Qh"
     ],
     "board": [
      "Jh",
      "Th",
      "8c"
     ]
    },
    {
     "t": "p",
     "text": "Naming **the nuts** is a quick way to feel a flop. On K 7 2 it is a pair of kings in the hand, for three kings. On 9 8 7 it is JT, which already has a straight, so even three 9s can be behind. Train this in the Spot the nuts drill."
    },
    {
     "t": "widget",
     "id": "texture"
    },
    {
     "t": "quiz",
     "q": "The trainer deals only clear flops. At the table many sit in between. How would you describe this one?",
     "board": [
      "Kh",
      "8h",
      "3c"
     ],
     "options": [
      "Dry, because no straight is possible yet",
      "Wet, because 2 cards share a suit",
      "In between: a flush draw, but ranks far apart"
     ],
     "answer": 2,
     "why": "2 hearts allow a flush draw, while K, 8 and 3 are too far apart for an open-ended draw. Treat it with a little more care than K 7 2 in 3 suits."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Looking only at your own 2 cards",
     "text": "AA feels the same on every flop, but it is far safer on K 7 2 than on 9 8 7 with 2 hearts. Read the board first, then your hand. On a wet flop, be careful with a good pair. If nobody bets, everyone gets a free card, which means they see the next card without paying. That card can beat you."
    }
   ],
   "check": [
    {
     "q": "Which of these flops is the wettest?",
     "options": [
      "Q 7 2 in 3 suits",
      "K 6 6 in 3 suits",
      "A 8 3 in 3 suits",
      "T 9 8 with 2 spades"
     ],
     "answer": 3,
     "why": "T 9 8 is in a row and has 2 spades, so straights, straight draws and flush draws are all there. The others allow few draws."
    },
    {
     "q": "Which hand is the nuts on this flop?",
     "board": [
      "Jh",
      "Th",
      "8c"
     ],
     "options": [
      "JJ, for three jacks",
      "Q9, for a straight",
      "KQ of hearts, for 2 draws",
      "JT, for two pair"
     ],
     "answer": 1,
     "why": "Q9 makes 8, 9, T, J, Q, the highest straight possible here, and no flush or full house can exist yet. Three jacks is strong but behind it."
    },
    {
     "q": "Why does a flop of 8 8 3 help so few hands?",
     "options": [
      "Only 2 more 8s are left in the deck",
      "Pairs on the board do not count",
      "It gives everyone a flush draw",
      "Nobody plays hands with an 8"
     ],
     "answer": 0,
     "why": "With 2 of the four 8s on the board, only 2 remain for all the players. The pair does count, for everyone equally."
    },
    {
     "q": "You hold AA. What is different on 9 8 7 with 2 hearts compared with K 7 2 in 3 suits?",
     "options": [
      "Your hand is now only medium",
      "Opponents can no longer have a set",
      "More turn cards can put you behind",
      "You should always fold to a bet"
     ],
     "answer": 2,
     "why": "AA is still an overpair and often ahead. On the wet flop many cards complete a straight or flush, so your lead is less safe. That calls for care, and folding every time would be too much."
    }
   ]
  },
  {
   "id": "post-position",
   "title": "In and out of position",
   "summary": "Use the last word, and cope without it",
   "minutes": 5,
   "goals": [
    "Use the last turn to bet, or to see a card for free",
    "Follow a simple plan when you must act first",
    "Know why the same hand is worth less out of position"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A pair of 9s on the button and the same pair of 9s in the big blind are two different hands. The cards match. The difference is who has to speak first on the flop, turn and river."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "In position",
       "def": "You act after your opponent on the flop, the turn and the river."
      },
      {
       "term": "Out of position",
       "def": "You act before your opponent on the flop, the turn and the river."
      },
      {
       "term": "Check back",
       "def": "To check when your opponent has checked to you, which ends the betting on that street."
      },
      {
       "term": "Check-raise",
       "def": "To check first and then raise after your opponent bets."
      }
     ]
    },
    {
     "t": "p",
     "text": "Acting last gives you 2 advantages. You see what the other player does before you decide. And if they check, you choose the price of the street: you can bet, or you can make it cost nothing."
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "In position",
      "Out of position"
     ],
     "rows": [
      [
       "Strong or good",
       "They check: bet. They bet: call or raise",
       "Check to the raiser, then call or raise"
      ],
      [
       "Medium",
       "Check back and keep it cheap",
       "Check, call 1 modest bet"
      ],
      [
       "Draw",
       "Bet, or take a free card",
       "Check, and hope the price is low"
      ],
      [
       "Nothing",
       "Check back, or bluff small sometimes",
       "Check and fold to a bet"
      ]
     ],
     "caption": "A starting plan against one opponent. In the right column the other player raised before the flop."
    },
    {
     "t": "h",
     "text": "Same cards, two seats"
    },
    {
     "t": "p",
     "text": "Now play one hand from both sides. You hold the 9 and 8 of hearts on K 9 4 in 3 suits. That is a pair with a king above it: medium. The button raised to 2.5bb and the big blind called, so the pot is 5.5bb."
    },
    {
     "t": "spot",
     "id": "post-in-position",
     "title": "Second pair on the button",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "9h",
      "8h"
     ],
     "board": [
      "Kd",
      "9c",
      "4s"
     ],
     "story": "You raised to 2.5bb on the button and the big blind called. On the flop the big blind checks to you.",
     "options": [
      {
       "label": "Bet 2bb",
       "grade": "ok",
       "why": "A small bet can fold out hands like QJ that could still beat you. A king never folds though, and only a few worse pairs, such as 77 or a pair of 4s, may call. You gain less than you might expect."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "You check back and see the turn for free. The pot stays small, which suits a medium hand, and a pair of 9s can still win at the showdown."
      },
      {
       "label": "Bet 5bb",
       "grade": "mistake",
       "why": "Almost the whole pot is too much for this hand. Kings call, most worse hands fold, and you have built a big pot with a medium pair."
      }
     ],
     "lesson": "post-position"
    },
    {
     "t": "spot",
     "id": "post-out-of-position",
     "title": "Second pair in the big blind",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 7.5,
     "toCall": 2,
     "hero": [
      "9h",
      "8h"
     ],
     "board": [
      "Kd",
      "9c",
      "4s"
     ],
     "story": "The button raised to 2.5bb and you called. You checked the flop and the button bet 2bb into 5.5bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Careful, but it gives up a hand that is often ahead. The bet is small and the button bets many hands that missed this flop, so your pair is good enough to pay 2bb."
      },
      {
       "label": "Raise to 8bb",
       "grade": "mistake",
       "why": "Worse hands fold and kings stay, so you mostly put in more chips when you are behind. Keep the check-raise for stronger hands."
      },
      {
       "label": "Call 2bb",
       "grade": "best",
       "why": "You pay a modest price, and your pair beats every missed hand the button bets. If a big bet follows on the turn, you can let it go."
      }
     ],
     "lesson": "post-position"
    },
    {
     "t": "p",
     "text": "Compare the two. On the button the flop cost you 0bb, by your own choice. In the big blind it cost 2bb, the button picked the price, and you must act first again on the turn. That is one reason you open fewer hands from the early seats than from the button."
    },
    {
     "t": "quiz",
     "q": "You called in the big blind and now have a set of 4s on K 9 4. Which line is a check-raise?",
     "options": [
      "Bet 3bb, then raise if they raise",
      "Check, they bet 2bb, you raise to 7bb",
      "Check, they check, you bet the turn"
     ],
     "answer": 1,
     "why": "A check-raise needs their bet in between: you check, they bet, you raise. It wins extra chips with strong hands such as this set."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Checking to the raiser is a habit with exceptions",
     "text": "It works because many players bet the flop after raising. Against a friend who only bets when they hit, nobody will bet your strong hands for you, so start betting them yourself."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Betting to find out where you are",
     "text": "Out of position with a medium pair, some players bet to see what happens. Worse hands fold and better hands stay, so you pay to learn very little. Check, and decide when you see their bet."
    }
   ],
   "check": [
    {
     "q": "The cutoff raised and only the big blind called. Who is in position after the flop?",
     "options": [
      "The big blind, because they called",
      "The cutoff, on every street",
      "The cutoff on the flop only",
      "Whoever has the better hand"
     ],
     "answer": 1,
     "why": "The big blind sits closer to the left of the button, so it acts first on the flop, turn and river. The cutoff acts last each time."
    },
    {
     "q": "You are on the button with a flush draw and the big blind checks. What can position give you here?",
     "options": [
      "A smaller chance of losing to a flush",
      "The right to act first on the turn",
      "A look at the turn for free",
      "A rule that the big blind must fold"
     ],
     "answer": 2,
     "why": "If you check back, the turn comes without another chip going in. The player in the big blind cannot force that, because you still have the last word."
    },
    {
     "q": "You called a button raise from the big blind and flopped a set. What is the usual first move?",
     "options": [
      "Check, planning to raise a bet",
      "Fold, because you act first",
      "Go all-in before they can act",
      "Check, planning to fold to a bet"
     ],
     "answer": 0,
     "why": "The raiser often bets the flop for you, and then you can raise. If they tend to check, betting yourself is fine too."
    },
    {
     "q": "You face the same bet with the same weak pair, once on the button and once in the big blind. Where should you fold sooner?",
     "options": [
      "On the button, facing the big blind",
      "It makes no difference where you sit",
      "In the big blind, facing the button"
     ],
     "answer": 2,
     "why": "Out of position you must act first on the turn and river too, without knowing what they will do. Close calls are worth less there."
    }
   ]
  },
  {
   "id": "post-value-bets",
   "title": "Betting for value",
   "summary": "Bet good hands so that worse hands pay you",
   "minutes": 6,
   "goals": [
    "Test whether a bet will get called by worse hands",
    "Choose a size that fits the flop",
    "Know when a pair should check on the river"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Good hands do not come often. When you have one, you want chips in the pot while worse hands are still willing to pay. That is a value bet, and it is where most of your profit against friends will come from."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Value bet",
       "def": "A bet you make because worse hands will call it often enough."
      }
     ]
    },
    {
     "t": "hand",
     "hero": [
      "Ah",
      "Qh"
     ],
     "board": [
      "Qs",
      "7d",
      "2h"
     ],
     "caption": "Top pair with the best kicker. The flop is dry, so there are few draws to fear."
    },
    {
     "t": "table",
     "head": [
      "What calls you",
      "What they have",
      "How often you win"
     ],
     "rows": [
      [
       "KQ",
       "The same pair, a worse kicker",
       "87%"
      ],
      [
       "QT",
       "The same pair, a worse kicker",
       "87%"
      ],
      [
       "88",
       "A lower pair in the hand",
       "92%"
      ],
      [
       "A7",
       "A pair of 7s",
       "92%"
      ]
     ],
     "caption": "AQ of hearts against each hand on this flop, averaged over the suits, with the turn and river still to come. When these hands call, you are the one making money."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The test of 3 worse hands",
     "text": "Before you bet for value, name 3 worse hands that would call. With AQ on Q 7 2 you can say KQ, QJ, QT, 88 and A7. If you cannot find 3, checking is usually better."
    },
    {
     "t": "spot",
     "id": "post-top-pair-bet",
     "title": "Top pair, best kicker",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "CO",
     "vs": "BB",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "Ah",
      "Qh"
     ],
     "board": [
      "Qs",
      "7d",
      "2h"
     ],
     "story": "You raised to 2.5bb in the cutoff and the big blind called. The big blind checks the flop to you.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "It is safe and can look weak, but the pot stays at 5.5bb. Queens, 7s and pairs like 88 would have paid you now."
      },
      {
       "label": "Bet 15bb",
       "grade": "mistake",
       "why": "That is almost 3 times the pot. KQ might stay, but 88 and A7 fold, and those are the hands you want to be paid by."
      },
      {
       "label": "Bet 3bb",
       "grade": "best",
       "why": "A little over half the pot. Worse queens, 7s and middle pairs can all call, and the pot starts growing while you are ahead."
      }
     ],
     "lesson": "post-value-bets"
    },
    {
     "t": "formula",
     "name": "Bet size as a share of the pot",
     "expr": "bet / pot before the bet",
     "lines": [
      "The pot is 10bb and you bet 5bb: 5 / 10 = half pot",
      "The pot is 5.5bb: half is about 2.75bb, 2 thirds about 3.7bb",
      "When half pot is called, the pot doubles: 10 + 5 + 5 = 20bb"
     ]
    },
    {
     "t": "table",
     "head": [
      "Situation",
      "A sensible size",
      "Why"
     ],
     "rows": [
      [
       "Dry flop, good hand",
       "A third to just over half",
       "Worse pairs can call and few draws are chasing you"
      ],
      [
       "Wet flop, good hand",
       "2 thirds to 3 quarters",
       "Draws are happy to call, so let them pay more"
      ],
      [
       "Strong hand, much left to bet",
       "2 thirds or more",
       "A bigger flop bet makes every later bet bigger"
      ]
     ],
     "caption": "If you want one habit to begin with, half the pot is fine almost everywhere."
    },
    {
     "t": "p",
     "text": "Let the flop choose your size, and use the same size there with good hands and with bluffs. If you bet big only with great cards, attentive friends will simply fold. The last row works best against friends who call a lot and pay little attention to your sizes."
    },
    {
     "t": "spot",
     "id": "post-river-small-pair",
     "title": "A small pair on the river",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 9.5,
     "toCall": 0,
     "hero": [
      "5s",
      "5d"
     ],
     "board": [
      "Js",
      "9d",
      "4c",
      "Kh",
      "8c"
     ],
     "story": "You raised on the button and the big blind called. You bet 2bb on the flop and got called. Both of you checked the turn, and the big blind checks the river.",
     "options": [
      {
       "label": "Check",
       "grade": "best",
       "why": "You go to the showdown for free and win against ace high, a pair of 4s and smaller pairs. A bet fails the test: hardly any worse hand would call."
      },
      {
       "label": "Bet 3bb",
       "grade": "ok",
       "why": "It costs little and a 4 may call. Most hands that call hold a jack, 9, 8 or king though, so you lose a bit more than you win."
      },
      {
       "label": "Bet 9bb",
       "grade": "mistake",
       "why": "A bet of almost the whole pot folds out the few hands you beat and gets called by the ones that beat you. Your pair already wins some showdowns for free."
      }
     ],
     "lesson": "post-value-bets"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Hiding a strong hand until it is too late",
     "text": "Say the pot is 5.5bb and you bet half pot. Called on 3 streets, an opponent pays you 2.75 + 5.5 + 11 = 19.25bb. Check the flop to be tricky and 2 streets bring only 2.75 + 5.5 = 8.25bb."
    }
   ],
   "check": [
    {
     "q": "The pot is 8bb and you want to bet 3 quarters of it. How much is that?",
     "options": [
      "4bb",
      "6bb",
      "8bb",
      "12bb"
     ],
     "answer": 1,
     "why": "8 × 0.75 = 6bb. Half would be 4bb and the full pot 8bb."
    },
    {
     "q": "It is the river and you cannot name a worse hand that would call your bet. What do you do with your pair?",
     "options": [
      "Bet small so that you do not look weak",
      "Bet big so that better hands fold",
      "Check and see the showdown"
     ],
     "answer": 2,
     "why": "A value bet needs worse hands that call. Without them, a bet mostly gets chips from you when you are behind. Checking lets your pair win against hands that missed."
    },
    {
     "q": "You have top pair with a strong kicker. On which flop does a bigger bet fit best?",
     "options": [
      "J T 8 with 2 hearts",
      "J 7 2 in 3 suits",
      "Q 8 2 in 3 suits"
     ],
     "answer": 0,
     "why": "On the wet flop many draws will call, and each free or cheap card can hurt you. Dry flops need less, since few hands are chasing."
    },
    {
     "q": "Why use the same size for a good hand and for a bluff on the same flop?",
     "options": [
      "Because every bet must be half the pot",
      "So that a bluff never costs you chips",
      "So that good hands always get called",
      "So that your size gives away nothing"
     ],
     "answer": 3,
     "why": "If big means strong and small means weak, observant opponents know what to do. One size for the situation keeps them guessing."
    }
   ]
  },
  {
   "id": "post-continuation-bet",
   "title": "The continuation bet",
   "summary": "Keep the lead when the flop missed you",
   "minutes": 5,
   "goals": [
    "Know when a small flop bet works without a pair",
    "Recognize the flops where checking is better",
    "Choose a size that keeps the bluff cheap"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You raised with AJ and the flop is K 7 2. You have nothing, and quite often your opponent has nothing either. Because you showed strength before the flop, you are the one who can say \"I have it\"."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Continuation bet",
       "def": "A flop bet by the player who made the last raise before the flop, often called a c-bet."
      }
     ]
    },
    {
     "t": "p",
     "text": "Flops miss people more than they hit. A hand with 2 different ranks pairs at least one of them on the flop only 32% of the time, about 1 time in 3. So a single opponent is often left with nothing worth calling."
    },
    {
     "t": "p",
     "text": "The bet can be small. Put 2bb into a pot of 5.5bb, and suppose they fold every second time. In 2 tries you win 5.5bb once and lose 2bb once, so you come out 3.5bb ahead, and sometimes you improve after a call. On a dry flop a big bet would buy few extra folds."
    },
    {
     "t": "spot",
     "id": "post-cbet-dry",
     "title": "Ace high on a dry flop",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "Ah",
      "Js"
     ],
     "board": [
      "Kd",
      "7c",
      "2s"
     ],
     "story": "You raised to 2.5bb on the button and the big blind called. The big blind checks this flop to you.",
     "options": [
      {
       "label": "Bet 2bb",
       "grade": "best",
       "why": "About a third of the pot. A king fits your raise, hands like QT and 98 will fold, and an ace on the turn can still save you when called."
      },
      {
       "label": "Bet 8bb",
       "grade": "mistake",
       "why": "The hands that missed would fold to 2bb too. You risk 4 times as much to move a few weak pairs, and the hands that still call mostly have you beat."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "A free turn card is fine with ace high, and it is what the practice coach prefers. You do pass up a flop where a small bet wins often."
      }
     ],
     "lesson": "post-continuation-bet"
    },
    {
     "t": "table",
     "head": [
      "Look at",
      "Bet more often",
      "Check more often"
     ],
     "rows": [
      [
       "The flop",
       "Dry, with an ace or king",
       "Wet, with middle cards in a row"
      ],
      [
       "Opponents",
       "1",
       "2 or more"
      ],
      [
       "Their habits",
       "They fold when they miss",
       "They call with anything"
      ],
      [
       "Your hand",
       "Good hand, or a draw to help you",
       "Nothing, and few cards improve it"
      ]
     ],
     "caption": "The more answers you have in the middle column, the better the bet."
    },
    {
     "t": "spot",
     "id": "post-cbet-wet",
     "title": "Ace-king misses a wet flop",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "HJ",
     "vs": "BB",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "Ac",
      "Kd"
     ],
     "board": [
      "9h",
      "8h",
      "7c"
     ],
     "story": "You raised to 2.5bb in the hijack and the big blind called. The big blind checks to you.",
     "options": [
      {
       "label": "Bet 2bb",
       "grade": "ok",
       "why": "It wins now and then, but pairs, straight draws and heart draws all call. You will often face a turn card with nothing and a bigger pot."
      },
      {
       "label": "Bet 5bb",
       "grade": "mistake",
       "why": "Big blind hands like T9, 87 and two hearts love this flop and will not fold. You spend 5bb on a bluff that gets called too often."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "This flop suits the caller's middle cards far better than your AK. Checking is free, and an ace or king on the turn may give you the best hand."
      }
     ],
     "lesson": "post-continuation-bet"
    },
    {
     "t": "p",
     "text": "Good hands make continuation bets too. When you bet a set, top pair and some missed hands for the same small size on dry flops, nobody can tell which one you have this time."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "This is the next step up",
     "text": "The practice table's coach checks when you missed, which is a safe way to learn. Add the small bet once you can sort flops quickly, and start with the clearest case: dry flop, one opponent, someone who can fold."
    },
    {
     "t": "quiz",
     "q": "You raised with KQ and one player called. On which flop is a small bet most likely to win at once?",
     "options": [
      "T 9 8 with 2 hearts",
      "A 7 2 in 3 suits",
      "8 7 6 with 2 spades"
     ],
     "answer": 1,
     "why": "A 7 2 is dry and the ace fits a raise, so a missed hand has little reason to stay. On the other two, many hands have a pair or a draw and will call."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Betting every flop",
     "text": "If you always bet the flop, friends notice and start calling or raising you. Against a table that hates folding, keep your chips and wait for a hand that wants a call."
    }
   ],
   "check": [
    {
     "q": "An opponent holds 2 cards of different ranks. How often does the flop pair at least one of them?",
     "options": [
      "About 1 time in 2",
      "About 2 times in 3",
      "About 1 time in 3",
      "About 1 time in 10"
     ],
     "answer": 2,
     "why": "It is 32%, close to 1 in 3. That is why a believable flop bet against a single opponent can work without a pair."
    },
    {
     "q": "You raised before the flop and missed. Which fact speaks most against a small bet?",
     "options": [
      "A second player also called your raise",
      "The flop is dry with one high card",
      "Your opponent folds whenever they miss"
     ],
     "answer": 0,
     "why": "With 2 opponents, both have to fold for your bluff to work, which happens much less often. A dry flop and an opponent who folds are reasons to bet."
    },
    {
     "q": "You missed on K 7 2 in 3 suits. Your only opponent has called every flop bet tonight. What now?",
     "options": [
      "Bet a third of the pot as usual",
      "Bet much bigger than usual",
      "Check and give up the bluff",
      "Go all-in to make them fold"
     ],
     "answer": 2,
     "why": "A bluff needs someone who folds. Against this player, save your chips and bet when you have a hand that wants a call."
    },
    {
     "q": "Why is a third of the pot often enough on a dry flop?",
     "options": [
      "It is the smallest bet the rules allow",
      "Hands that missed fold to a small bet anyway",
      "Better hands will fold to it"
     ],
     "answer": 1,
     "why": "On a dry flop most hands have clearly hit or clearly missed. The missed ones fold to 2bb almost as often as to 5bb, so keep the bluff cheap."
    }
   ]
  },
  {
   "id": "post-draws",
   "title": "Playing your draws",
   "summary": "When to bet, call or fold an unfinished hand",
   "minutes": 5,
   "goals": [
    "Bet a strong draw to win in 2 ways",
    "Decide which draws can call a bet",
    "Prefer draws that make the best hand"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "4 hearts are worth nothing at the showdown. Still, a hand that is one card away from a flush can win pots today, by hitting or by making everyone else fold first."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Semi-bluff",
       "def": "A bet with a hand that is probably behind now but can become the best hand later."
      },
      {
       "term": "Nut draw",
       "def": "A draw that makes the best possible hand of its kind when it hits, such as a flush with the ace."
      }
     ]
    },
    {
     "t": "p",
     "text": "With a flush draw or an open-ended straight draw and nobody betting yet, you have 2 fine choices. A bet can win at once and still leaves you the draw when someone calls. A check in position lets you see the next card for free."
    },
    {
     "t": "spot",
     "id": "post-draw-bet",
     "title": "The best flush draw",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "CO",
     "vs": "BB",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "Ah",
      "5h"
     ],
     "board": [
      "Kh",
      "9h",
      "4c"
     ],
     "story": "You raised to 2.5bb in the cutoff and the big blind called. The big blind checks the flop.",
     "options": [
      {
       "label": "Bet 20bb",
       "grade": "mistake",
       "why": "Hands that missed would fold to 3bb too. You risk almost 4 times the pot to win 5.5bb, and the hands that still call are mostly strong kings and better."
      },
      {
       "label": "Bet 3bb",
       "grade": "best",
       "why": "You can win in 2 ways. Hands that missed fold now, and when you are called a heart gives you the best flush."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "A free card is good with a draw, and the practice coach likes this choice. You give up the chance that they fold right away."
      }
     ],
     "lesson": "post-draws"
    },
    {
     "t": "h",
     "text": "Draw to the best hand"
    },
    {
     "t": "p",
     "text": "Two flush draws can meet. Here the 6 and 5 of hearts face the ace and 3 of hearts on the same flop. When a heart comes, both make a flush and the ace collects. The lower draw wins only 21% of the time. In the tool below, change the opponent's cards to the ace and king of clubs. Now a heart usually wins for you, and you are at about 39%."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "6h",
      "5h"
     ],
     "villain": [
      "Ah",
      "3h"
     ],
     "board": [
      "Kh",
      "9h",
      "4c"
     ]
    },
    {
     "t": "table",
     "head": [
      "Facing a bet",
      "Small bet",
      "Big bet"
     ],
     "rows": [
      [
       "Flush draw or open-ended, on the flop",
       "Call",
       "Usually call, with care"
      ],
      [
       "The same draw, on the turn",
       "Usually call",
       "Often fold"
      ],
      [
       "Gutshot alone",
       "Usually fold",
       "Fold"
      ]
     ],
     "caption": "A rough guide until you learn to compare chance and price exactly, in the course Odds made simple."
    },
    {
     "t": "p",
     "text": "The turn row is stricter because only one card is left. On the flop your draw still has 2 cards to arrive, on the turn it has 1, and your chance is roughly cut in half. A big bet on the turn asks you to pay the most for the least hope."
    },
    {
     "t": "spot",
     "id": "post-draw-fold",
     "title": "A gutshot facing a bet",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "BB",
     "vs": "CO",
     "stack": 100,
     "pot": 9.5,
     "toCall": 4,
     "hero": [
      "7d",
      "6d"
     ],
     "board": [
      "Kc",
      "9s",
      "5h"
     ],
     "story": "The cutoff raised to 2.5bb and you called in the big blind. You checked, and the cutoff bet 4bb into 5.5bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "best",
       "why": "Only an 8 completes your straight, and there are four in the deck. You have no pair and no flush draw to fall back on, and the bet is large."
      },
      {
       "label": "Call 4bb",
       "grade": "mistake",
       "why": "An 8 comes on the turn about 1 time in 12. Most other times you still have nothing or a small pair, you act first, and you may well face another bet."
      },
      {
       "label": "Raise to 13bb",
       "grade": "mistake",
       "why": "You put in 13bb with 7 high against someone who raised before the flop and bet again. When they call, four cards in the deck save you."
      }
     ],
     "lesson": "post-draws"
    },
    {
     "t": "quiz",
     "q": "3 players hold 2 clubs each and a third club comes on the turn after this flop. Who drew to the best flush?",
     "board": [
      "Jc",
      "8c",
      "2d"
     ],
     "options": [
      "KQ of clubs",
      "65 of clubs",
      "A3 of clubs"
     ],
     "answer": 2,
     "why": "All 3 would have a flush, and the highest club decides. The ace beats both of the others, so it can call and bet with more confidence."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Chasing every draw at any size",
     "text": "\"I had a draw\" is no reason to call any bet. Ask 2 things first: is it a strong draw, and is the bet small enough? If either answer is no, folding is normal."
    }
   ],
   "check": [
    {
     "q": "What makes a bet a semi-bluff?",
     "options": [
      "You bet half of what a bluff costs",
      "You have the best hand and bet small",
      "You are likely behind but can improve"
     ],
     "answer": 2,
     "why": "A semi-bluff can win at once when they fold, and it can still win later when your draw comes in."
    },
    {
     "q": "You face a small bet. Which hand has the best reason to call?",
     "board": [
      "Kd",
      "9d",
      "3c"
     ],
     "options": [
      "Jd Td",
      "Ac 7h",
      "5h 4h",
      "As 6c"
     ],
     "answer": 0,
     "why": "JT of diamonds has a flush draw plus a gutshot, since a queen makes 9, T, J, Q, K. The other hands have no pair and no strong draw."
    },
    {
     "q": "You have a flush draw on the turn and your opponent bets the whole pot. Why is this harder to call than the same bet on the flop?",
     "options": [
      "Flushes lose to straights on the river",
      "Only one card is left to help you",
      "You may not call twice in one hand",
      "The pot is always smaller on the turn"
     ],
     "answer": 1,
     "why": "On the flop 2 cards were still to come. Now it is 1, so your chance is about half of what it was, while the price is high."
    },
    {
     "q": "The flop is 9 6 2 with 2 spades. Which draw should you like most?",
     "board": [
      "9s",
      "6s",
      "2d"
     ],
     "options": [
      "7 and 4 of spades",
      "J and 3 of spades",
      "A and T of hearts",
      "A and 5 of spades"
     ],
     "answer": 3,
     "why": "The ace of spades gives you the best flush when a spade comes. The lower spades can hit and still lose, and AT of hearts has no draw here."
    }
   ]
  },
  {
   "id": "post-facing-a-bet",
   "title": "When someone bets",
   "summary": "3 questions to ask before you call",
   "minutes": 6,
   "goals": [
    "Ask 3 questions before you answer a bet",
    "Match call, raise or fold to your hand group",
    "Let a pair go when the bets keep coming"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Someone slides chips forward and the table looks at you. Many big losses begin here, with a quick call that felt reasonable. 3 short questions slow you down and make most answers clear."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Which group is my hand in?",
       "text": "Strong, good, medium, draw or nothing. This decides most of your answer."
      },
      {
       "title": "How big is the bet?",
       "text": "Compare it with the pot before the bet. A third is small, half is normal, the whole pot is big. Bigger bets need better hands."
      },
      {
       "title": "Who still acts after me?",
       "text": "If players behind you have not decided yet, one of them can raise. Be stricter, because your call may not be the last chip you pay."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "One small or half-pot bet",
      "Big or repeated bets"
     ],
     "rows": [
      [
       "Strong",
       "Raise for value",
       "Raise or call"
      ],
      [
       "Good",
       "Call, seldom raise",
       "Call the flop and turn, then think hard"
      ],
      [
       "Medium",
       "Call once",
       "Fold"
      ],
      [
       "Draw",
       "Strong draws call",
       "Often fold on the turn"
      ],
      [
       "Nothing",
       "Fold",
       "Fold"
      ]
     ],
     "caption": "This is the coach's plan at the practice table, plus the next step up: folding more when the bets keep coming."
    },
    {
     "t": "spot",
     "id": "post-call-once",
     "title": "A pair of 9s on the button",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "BTN",
     "vs": "HJ",
     "stack": 100,
     "pot": 9.5,
     "toCall": 3,
     "hero": [
      "Ts",
      "9s"
     ],
     "board": [
      "Qd",
      "9c",
      "4h"
     ],
     "story": "The hijack raised to 2.5bb, you called on the button and the blinds folded. On the flop the hijack bets 3bb into 6.5bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "A careful choice, and fine against someone who never bluffs. Most players bet this flop with many missed hands though, and those are behind your pair."
      },
      {
       "label": "Call 3bb",
       "grade": "best",
       "why": "Medium hand, a bet under half the pot, and nobody left to act after you. You also have position on the turn, so one call is reasonable."
      },
      {
       "label": "Raise to 10bb",
       "grade": "mistake",
       "why": "Missed hands fold and queens stay. A raise turns a cheap look at the turn into a big pot against better hands."
      }
     ],
     "lesson": "post-facing-a-bet"
    },
    {
     "t": "quiz",
     "q": "You hold a set of 6s and an opponent bets half the pot. What does the plan say?",
     "cards": [
      "6s",
      "6c"
     ],
     "board": [
      "8h",
      "7h",
      "6d"
     ],
     "options": [
      "Call, so nobody notices you are strong",
      "Fold, because a straight is possible",
      "Raise, because worse hands will pay"
     ],
     "answer": 2,
     "why": "A set is strong, and this wet flop is full of pairs and draws that will call a raise. Waiting gives them a cheap card that may ruin your hand or stop them paying. Some hands do beat you, and you can still improve against them."
    },
    {
     "t": "h",
     "text": "One call or 3 calls"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The real price of seeing it through",
     "text": "The pot is 5.5bb and they bet half pot on every street: 2.75bb, then 5.5bb, then 11bb. Calling once costs 2.75bb. Calling to the end costs 19.25bb, 7 times as much, against a player who keeps saying they have a hand."
    },
    {
     "t": "p",
     "text": "The later the street, the more a big bet means. A raise means even more, above all from a quiet player who rarely raises. When someone like that raises the turn or river, one pair is rarely enough, even top pair with an ace."
    },
    {
     "t": "spot",
     "id": "post-river-raise",
     "title": "A quiet player raises the river",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "CO",
     "vs": "BB",
     "stack": 100,
     "pot": 77.5,
     "toCall": 28,
     "hero": [
      "As",
      "Qd"
     ],
     "board": [
      "Qh",
      "8s",
      "3c",
      "6d",
      "Jc"
     ],
     "story": "You raised in the cutoff, the big blind called, and they called your bets on the flop and turn. You bet 12bb into 25.5bb on the river and this quiet player raises to 40bb.",
     "options": [
      {
       "label": "Call 28bb",
       "grade": "mistake",
       "why": "You beat little except a bluff, and a quiet player who called twice seldom bluffs here. A straight, a set or two pair is what you usually see."
      },
      {
       "label": "Go all-in",
       "grade": "mistake",
       "why": "Hardly any worse hand calls and hardly any better hand folds. This is the most expensive way to find out that one pair was not enough."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "Your bet was fine and worse queens would have called. The raise changes the picture: T9 made a straight, and QJ and J8 made two pair."
      }
     ],
     "lesson": "post-facing-a-bet"
    },
    {
     "t": "quiz",
     "q": "3 players see the flop. The first bets, you are next, and one player acts after you. You hold 87 on K 7 3, a pair of 7s. What changes?",
     "options": [
      "You need a better hand to call, as someone may still raise",
      "Nothing changes, a pair is always one call",
      "You should raise so the last player must fold"
     ],
     "answer": 0,
     "why": "A player behind you can raise and make your call worthless. A medium hand that calls once against one opponent can fold here, above all to a bet of half the pot or more."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Calling 3 streets to see what they have",
     "text": "Curiosity is an expensive reason to call. With a small pair, decide in advance that you will pay one modest bet. When a second big bet comes and your hand has not improved, let it go."
    }
   ],
   "check": [
    {
     "q": "Which is the first question when an opponent bets?",
     "options": [
      "Have they been lucky tonight?",
      "Which group is my hand in?",
      "How much have I already put in?"
     ],
     "answer": 1,
     "why": "Your hand group decides most of the answer. Chips you put in earlier belong to the pot now, so they should not affect your choice."
    },
    {
     "q": "You called a small flop bet with a pair of 8s. The turn is a harmless 2 and they bet 3 quarters of the pot. What does this lesson's plan say?",
     "cards": [
      "8s",
      "7s"
     ],
     "board": [
      "Kd",
      "8c",
      "3h",
      "2d"
     ],
     "options": [
      "Call again, since you called once",
      "Raise, to end the hand now",
      "Fold, because the bets keep coming",
      "Call the turn and the river"
     ],
     "answer": 2,
     "why": "A medium hand is worth one modest call. A second, bigger bet usually means a better hand, and the river may bring an even bigger one. The practice coach still calls here, so this fold is the next step up."
    },
    {
     "q": "You have top pair with a good kicker, and one opponent bets half the pot on the flop. What fits best most of the time?",
     "options": [
      "Fold and wait for two pair",
      "Call and see what they do next",
      "Raise all-in to protect the pair"
     ],
     "answer": 1,
     "why": "Good hands mostly call. Worse hands keep betting and paying, while a large raise tends to fold them out and leaves you facing the better ones."
    },
    {
     "q": "Which river action should worry you most when you hold one pair?",
     "options": [
      "A raise from a player who rarely raises",
      "A small bet from a player who bets often",
      "A check from a player who bet the flop"
     ],
     "answer": 0,
     "why": "Rare actions carry the most information. A quiet player who suddenly raises the river nearly always has more than one pair."
    }
   ]
  },
  {
   "id": "post-planning-streets",
   "title": "Planning turn and river",
   "summary": "Match the size of the pot to your hand",
   "minutes": 6,
   "goals": [
    "Decide on the flop how many bets a hand is worth",
    "Use a check to keep a pot small",
    "Change the plan when the turn changes the board"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Bet a third of the pot on all 3 streets and the final pot is 25.5bb. Bet 2 thirds each time and it is 69.9bb, almost 3 times as big. Your flop bet already shapes the final pot, so make your plan on the flop."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Street",
       "def": "One stage of the hand with its own betting: before the flop, the flop, the turn or the river."
      },
      {
       "term": "Pot control",
       "def": "Checking or calling on one street to keep the pot small with a hand that wins often but cannot take a lot of pressure."
      }
     ]
    },
    {
     "t": "p",
     "text": "One sentence covers most plans: **big hand, big pot; medium hand, small pot**. On the flop, decide how many bets your hand is worth if everything stays calm."
    },
    {
     "t": "table",
     "head": [
      "Group",
      "Streets worth betting",
      "Example on K 8 4 in 3 suits"
     ],
     "rows": [
      [
       "Strong",
       "3",
       "88, K8"
      ],
      [
       "Good",
       "Usually 2, sometimes 3",
       "KT: 2 streets. AK: 2 or 3"
      ],
      [
       "Medium",
       "1 at most",
       "98, 77"
      ],
      [
       "Draw or nothing",
       "1, then look again",
       "QJ"
      ]
     ],
     "caption": "Here and there an opponent or a card will change the number. It is a plan to start from."
    },
    {
     "t": "formula",
     "name": "How a pot grows",
     "expr": "pot after a called bet = pot + 2 × bet",
     "lines": [
      "Start with 5.5bb on the flop and bet on all 3 streets",
      "A third of the pot each time: 9.2bb, 15.3bb, 25.5bb",
      "Half the pot each time: 11bb, 22bb, 44bb",
      "2 thirds of the pot each time: 12.8bb, 29.9bb, 69.9bb"
     ]
    },
    {
     "t": "p",
     "text": "With three 8s, 69.9bb is the pot you want. With one pair it is far more than you want, since few worse hands stay for 3 large bets. Bet smaller or leave out one street. The next 2 decisions are the same hand on the turn and the river."
    },
    {
     "t": "spot",
     "id": "post-turn-pot-control",
     "title": "Top pair with a middling kicker",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 11.5,
     "toCall": 0,
     "hero": [
      "Kc",
      "Td"
     ],
     "board": [
      "Kh",
      "8d",
      "4s",
      "2c"
     ],
     "story": "You raised on the button and the big blind called. You bet 3bb on the flop and were called. The turn is a harmless 2 and the big blind checks.",
     "options": [
      {
       "label": "Bet 6bb",
       "grade": "ok",
       "why": "The practice coach likes this bet, and many players make it. Against a friend who calls with any pair it is strong. Then plan to check most rivers, so you still have 2 bets in total."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "KT is worth about 2 bets and you have made one. Few draws are out there, so the free card costs little, and an 8 will often call you on the river. Leaving out a street like this is the next step up from the coach's plan."
      },
      {
       "label": "Bet 14bb",
       "grade": "mistake",
       "why": "More than the pot folds out the 8s and small pairs that would pay you. What is left is mostly better kings, two pair and sets."
      }
     ],
     "lesson": "post-planning-streets"
    },
    {
     "t": "spot",
     "id": "post-river-second-bet",
     "title": "The second bet, on the river",
     "format": "cash",
     "difficulty": 1,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 11.5,
     "toCall": 0,
     "hero": [
      "Kc",
      "Td"
     ],
     "board": [
      "Kh",
      "8d",
      "4s",
      "2c",
      "6h"
     ],
     "story": "It is the same hand. You checked back the turn, the river is a 6, and the big blind checks again.",
     "options": [
      {
       "label": "Bet 6bb",
       "grade": "best",
       "why": "Two checks suggest your opponent is not strong. Your turn check made you look weaker too, so an 8 or a small pair can call half the pot."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "You will win most showdowns, but only the 11.5bb already there. Naming worse hands that call is easy here: 98, 87 and 77."
      },
      {
       "label": "Bet 25bb",
       "grade": "mistake",
       "why": "More than twice the pot scares away everything you beat. When someone does call this, you should expect to see better than KT."
      }
     ],
     "lesson": "post-planning-streets"
    },
    {
     "t": "h",
     "text": "When to change the plan"
    },
    {
     "t": "list",
     "items": [
      "**An obvious draw comes in.** A third heart or a fourth card to a straight arrives: slow down with one pair.",
      "**Your hand improves.** A pair that becomes two pair or a set moves up a group and earns another bet.",
      "**Your bluff was called.** If the turn does not help your hand, give up most of the time.",
      "**They raise.** Your plan was for a calm hand. Sort your hand again and be careful with one pair."
     ]
    },
    {
     "t": "quiz",
     "q": "You raised, bet 2bb on the flop and were called. The turn is a 4 and your opponent checks. What is the usual plan?",
     "cards": [
      "Ah",
      "Js"
     ],
     "board": [
      "Kd",
      "7c",
      "2s",
      "4d"
     ],
     "options": [
      "Bet 4bb, because you started the bluff",
      "Bet 9bb, to make them believe it",
      "Check, because the 4 changed nothing"
     ],
     "answer": 2,
     "why": "A player who called on K 7 2 usually has a pair, and the 4 will not make them fold it. Your one small bluff has been answered. Take the free card and hope for an ace."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Building a huge pot with one pair",
     "text": "If you find yourself putting in most of your 100bb with top pair, look back at the plan. Your good hands win many small and medium pots. The very big pots usually go to two pair or better."
    }
   ],
   "check": [
    {
     "q": "The pot is 6bb. You bet half of it and get called. How big is the pot on the next street?",
     "options": [
      "9bb",
      "12bb",
      "15bb",
      "18bb"
     ],
     "answer": 1,
     "why": "Half of 6bb is 3bb. You put in 3bb and so does the caller: 6 + 3 + 3 = 12bb."
    },
    {
     "q": "Which hand is most clearly worth betting on all 3 streets if the board stays calm?",
     "board": [
      "9d",
      "6c",
      "2s"
     ],
     "options": [
      "A9, for top pair",
      "76, for a pair of 6s",
      "KK, for a pair in the hand",
      "66, for a set"
     ],
     "answer": 3,
     "why": "Three 6s is strong, so you want a big pot and worse hands can pay on each street. A9 and KK are good, usually worth 2 bets and sometimes 3. 76 is medium."
    },
    {
     "q": "You have a pair of aces with no heart, and your plan was 2 bets. Your flop bet was called and the turn is the third heart. What now?",
     "cards": [
      "As",
      "Ac"
     ],
     "board": [
      "Jh",
      "8h",
      "4c",
      "3h"
     ],
     "options": [
      "Bet big, because that was the plan",
      "Fold at once, even if they check",
      "Slow down and often check this street"
     ],
     "answer": 2,
     "why": "The most obvious draw has just come in, and one pair without a heart cannot improve to a flush. Checking keeps the pot at a size your hand can handle."
    },
    {
     "q": "What does it mean to use pot control?",
     "options": [
      "You check a street to keep the pot small",
      "You choose the size of everyone's bets",
      "You bet the full pot on each street",
      "You count the pot out loud before acting"
     ],
     "answer": 0,
     "why": "Pot control means leaving out a bet with a hand that wants a cheap showdown. It is used mostly with medium hands and weaker top pairs."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "post-s-board-two-pair",
   "title": "Two pair that everyone has",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 17.5,
   "toCall": 6,
   "hero": [
    "Qc",
    "Jc"
   ],
   "board": [
    "Th",
    "9s",
    "4d",
    "4c",
    "Ts"
   ],
   "story": "You raised on the button and the big blind called. Your 3bb flop bet was called and the turn went check, check. On the river the big blind bets 6bb into 11.5bb.",
   "options": [
    {
     "label": "Raise to 20bb",
     "grade": "mistake",
     "why": "You would be claiming a full house. Any ten or 4 already has one and will not fold, and many friends call with a 9 too, so this bluff costs more than it brings in."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "Both pairs, the tens and the 4s, are on the board and belong to everyone. Your open-ended draw missed, so what you really hold is queen high."
    },
    {
     "label": "Call 6bb",
     "grade": "mistake",
     "why": "Calling only wins if they bluff with a hand worse than queen high. Any ten, 9, 4, ace or king beats you, so the call almost never works."
    }
   ],
   "lesson": "post-what-you-have"
  },
  {
   "id": "post-s-kings-wet-flop",
   "title": "Kings on a wet flop",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "UTG",
   "vs": "BTN",
   "stack": 100,
   "pot": 6.5,
   "toCall": 0,
   "hero": [
    "Ks",
    "Kc"
   ],
   "board": [
    "9h",
    "8h",
    "6c"
   ],
   "story": "You raised to 2.5bb under the gun, only the button called, and the blinds folded. You act first on this flop.",
   "options": [
    {
     "label": "Bet 4bb",
     "grade": "best",
     "why": "Close ranks and 2 hearts mean many draws and pairs can call. Around 2 thirds of the pot makes them pay for the next card while you are likely ahead."
    },
    {
     "label": "Bet 1bb",
     "grade": "mistake",
     "why": "Nearly every hand can call this, including the draws you should charge. On a flop this wet, a tiny bet gives away a cheap card."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "This flop does help a caller, and many good players check here when they act first. The cost is that hearts and straight draws may see the turn for free."
    }
   ],
   "lesson": "post-board-texture"
  },
  {
   "id": "post-s-two-pair-first",
   "title": "Two pair, and you act first",
   "format": "cash",
   "difficulty": 1,
   "street": "flop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 5.5,
   "toCall": 0,
   "hero": [
    "Kc",
    "9c"
   ],
   "board": [
    "Kd",
    "9s",
    "4h"
   ],
   "story": "The button raised to 2.5bb and you called in the big blind. The flop gives you two pair, and it is your turn.",
   "options": [
    {
     "label": "Bet 25bb",
     "grade": "mistake",
     "why": "A bet of more than 4 times the pot folds out nearly every hand you beat. Two pair on a dry flop is in little danger, so let worse hands stay in."
    },
    {
     "label": "Bet 3bb",
     "grade": "ok",
     "why": "Fine against someone who rarely bets, because it starts building the pot. Against a player who raises and then bets often, you miss a chance to win more."
    },
    {
     "label": "Check",
     "grade": "best",
     "why": "The button raised before the flop and will often bet for you. Then you can check-raise and win their bet plus a call. The flop is dry, so a free card is a small risk."
    }
   ],
   "lesson": "post-position"
  },
  {
   "id": "post-s-flush-river",
   "title": "The best flush, first to act",
   "format": "cash",
   "difficulty": 1,
   "street": "river",
   "pos": "SB",
   "vs": "BB",
   "stack": 100,
   "pot": 10,
   "toCall": 0,
   "hero": [
    "Ad",
    "9d"
   ],
   "board": [
    "Kd",
    "7d",
    "3s",
    "Jc",
    "4d"
   ],
   "story": "You raised to 2.5bb in the small blind and the big blind called. They called 2.5bb on the flop, and both of you checked the turn. The river completes your flush.",
   "options": [
    {
     "label": "Check",
     "grade": "ok",
     "why": "You hope to raise their bet. It works against players who bet a lot, but many people check behind with a king or a jack and you win nothing more."
    },
    {
     "label": "Bet 1bb",
     "grade": "mistake",
     "why": "Every pair calls this, and most would have paid several times as much. The best possible hand deserves a real bet."
    },
    {
     "label": "Bet 7bb",
     "grade": "best",
     "why": "Kings, jacks and smaller flushes can all call. This is the last street, so any chips they do not pay now stay in their stack."
    }
   ],
   "lesson": "post-value-bets"
  },
  {
   "id": "post-s-two-callers",
   "title": "Ace-queen against 2 callers",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "HJ",
   "vs": "BB",
   "stack": 100,
   "pot": 8,
   "toCall": 0,
   "hero": [
    "Ac",
    "Qh"
   ],
   "board": [
    "Js",
    "8s",
    "5d"
   ],
   "story": "You raised to 2.5bb in the hijack, and both the button and the big blind called. The big blind checks. The button acts after you.",
   "options": [
    {
     "label": "Bet 8bb",
     "grade": "mistake",
     "why": "A pot-size bluff into 2 players needs both of them to fold. One pair of jacks or one spade draw is enough to ruin it."
    },
    {
     "label": "Check",
     "grade": "best",
     "why": "You missed, 2 opponents saw the flop, and it offers pairs, straight draws and a spade draw. Save the continuation bet for dry flops against 1 player."
    },
    {
     "label": "Bet 3bb",
     "grade": "ok",
     "why": "Sometimes both missed and you win at once. With 2 opponents that happens much less often than with 1, so it is a small gamble."
    }
   ],
   "lesson": "post-continuation-bet"
  },
  {
   "id": "post-s-turn-draw-price",
   "title": "A big bet on the turn",
   "format": "cash",
   "difficulty": 3,
   "street": "turn",
   "pos": "BB",
   "vs": "CO",
   "stack": 40,
   "pot": 27,
   "toCall": 13.5,
   "hero": [
    "8h",
    "7h"
   ],
   "board": [
    "Kh",
    "9h",
    "3c",
    "2d"
   ],
   "story": "You and the cutoff started with 40bb. You called their raise to 2.5bb, then checked and called 4bb on the flop. You check the turn and they bet the whole pot, 13.5bb, with 20bb left.",
   "options": [
    {
     "label": "Call 13.5bb",
     "grade": "mistake",
     "why": "A heart comes about 1 time in 5. That one hit wins 47bb at most: the 27bb in the pot and their last 20bb. The 4 misses cost 4 × 13.5 = 54bb, so you lose chips."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "You have one card to come, about 1 chance in 5, and the price is a full pot. The same draw could call a small bet on this turn. The practice coach calls with draws at any price, so weighing the size is the next step up."
    },
    {
     "label": "Go all-in",
     "grade": "mistake",
     "why": "They have put in half their stack and will rarely fold now. When they call, you win only about 1 time in 5."
    }
   ],
   "lesson": "post-draws"
  },
  {
   "id": "post-s-third-barrel",
   "title": "The third bet in a row",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "HJ",
   "stack": 100,
   "pot": 48.5,
   "toCall": 20,
   "hero": [
    "9s",
    "9c"
   ],
   "board": [
    "Qd",
    "7h",
    "3c",
    "5s",
    "Kd"
   ],
   "story": "The hijack raised and you called on the button. You called 3bb on the flop and 8bb on the turn. On the river they bet 20bb into 28.5bb.",
   "options": [
    {
     "label": "Call 20bb",
     "grade": "mistake",
     "why": "You beat only a bluff, and someone who bets 3 times usually has more than that. The king also helped hands like AK. This last call costs more than your first 2 together."
    },
    {
     "label": "Raise to 60bb",
     "grade": "mistake",
     "why": "A king or a set will call and the bluffs would have lost anyway. Raising a pair with 2 higher cards on the board gains nothing."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "A pair of 9s was fine for a modest flop bet, and folding to the bigger turn bet was already reasonable. After 3 growing bets and a second card above your pair, it is time to let it go."
    }
   ],
   "lesson": "post-facing-a-bet"
  },
  {
   "id": "post-s-flush-arrives",
   "title": "Queens when the flush arrives",
   "format": "cash",
   "difficulty": 3,
   "street": "turn",
   "pos": "CO",
   "vs": "BB",
   "stack": 100,
   "pot": 11.5,
   "toCall": 0,
   "hero": [
    "Qs",
    "Qc"
   ],
   "board": [
    "Jh",
    "8h",
    "3c",
    "4h"
   ],
   "story": "You raised in the cutoff and the big blind called. You bet 3bb on the flop and were called. The turn is a third heart and the big blind checks.",
   "options": [
    {
     "label": "Bet 5bb",
     "grade": "ok",
     "why": "This is close, and the practice coach would bet. A jack or a single high heart may still pay, so a modest bet has a point. Be ready to fold to a raise, since you hold no heart yourself."
    },
    {
     "label": "Bet 12bb",
     "grade": "mistake",
     "why": "A pot-size bet folds out most jacks and all the 8s. Flushes, sets and big hearts stay, so you build a large pot against the wrong hands."
    },
    {
     "label": "Check",
     "grade": "best",
     "why": "The obvious draw just came in and you hold no heart. Checking keeps the pot at 11.5bb, avoids a painful raise, and leaves room to call or bet on the river. Slowing down on a card like this is the next step up from the coach's plan."
    }
   ],
   "lesson": "post-planning-streets"
  }
 ]
});
