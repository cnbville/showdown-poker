// Course 1: Poker from zero
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "poker-from-zero",
 "title": "Poker from zero",
 "level": "Beginner",
 "tagline": "Never played? Start here.",
 "about": "Learn Texas Hold'em from the first card to the showdown, one small step at a time. Afterwards you can follow a full hand, name the winner and know what you may do when it is your turn.",
 "lessons": [
  {
   "id": "start-ten-hands",
   "title": "The ten hands",
   "summary": "The cards, and every hand in poker with pictures",
   "minutes": 7,
   "goals": [
    "Know the four suits and the 13 ranks",
    "Recognize each of the ten hands",
    "Say which of two hands is stronger"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In poker the strongest hand takes the chips. A hand is five cards, and there are only ten kinds of hand. Once you can tell them apart, you can follow any game."
    },
    {
     "t": "p",
     "text": "You do not need to know any of this yet, and you do not have to learn it by heart today. **Hand rankings** at the top of every page opens the list. It stays open next to your lesson or your table until you close it."
    },
    {
     "t": "cards",
     "label": "The four suits",
     "cards": [
      "As",
      "Ah",
      "Ad",
      "Ac"
     ],
     "caption": "Spades, hearts, diamonds and clubs. No suit is worth more than another."
    },
    {
     "t": "cards",
     "label": "The 13 ranks, from low to high",
     "cards": [
      "2s",
      "3s",
      "4s",
      "5s",
      "6s",
      "7s",
      "8s",
      "9s",
      "Ts",
      "Js",
      "Qs",
      "Ks",
      "As"
     ],
     "caption": "After the 10 come the jack (J), the queen (Q) and the king (K). The ace (A) is the highest card. Every suit has all 13 ranks, which makes a deck of 52 cards."
    },
    {
     "t": "h",
     "text": "Three things to look for"
    },
    {
     "t": "cards",
     "label": "The same rank",
     "cards": [
      "8s",
      "8h"
     ],
     "caption": "Two 8s are a pair. Three 8s are better, and four are better still."
    },
    {
     "t": "cards",
     "label": "Five in a row",
     "cards": [
      "5c",
      "6d",
      "7s",
      "8h",
      "9c"
     ],
     "name": "Straight",
     "caption": "5, 6, 7, 8 and 9 make a straight. The suits can be mixed."
    },
    {
     "t": "cards",
     "label": "Five of one suit",
     "cards": [
      "Ah",
      "Jh",
      "8h",
      "4h",
      "2h"
     ],
     "name": "Flush",
     "caption": "Five hearts make a flush. The ranks can be anything."
    },
    {
     "t": "widget",
     "id": "ten-hands"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Rare hands beat common ones",
     "text": "The harder a hand is to get, the higher it stands. Deal five cards and you get a pair 42 times in 100. A flush comes about once in 500 deals, and a royal flush once in 650,000."
    },
    {
     "t": "widget",
     "id": "name-five"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "One card short",
     "text": "Four hearts are no flush, and 5 6 7 8 is no straight. Both need all five cards. Until the fifth one is there, you only have a pair or a high card."
    },
    {
     "t": "widget",
     "id": "stronger"
    }
   ],
   "check": [
    {
     "q": "What do these five cards make?",
     "cards": [
      "9s",
      "9h",
      "9d",
      "Kc",
      "4h"
     ],
     "options": [
      "Two pair",
      "Three of a kind",
      "Full house"
     ],
     "answer": 1,
     "why": "Three 9s are three of a kind. For a full house the other two cards would have to be a pair."
    },
    {
     "q": "What do these five cards make?",
     "cards": [
      "Qd",
      "8d",
      "Jd",
      "3d",
      "5d"
     ],
     "options": [
      "Straight",
      "High card",
      "Flush"
     ],
     "answer": 2,
     "why": "All five are diamonds, and five cards of one suit are a flush. The ranks and the order make no difference."
    },
    {
     "q": "What do these five cards make?",
     "cards": [
      "6c",
      "7h",
      "8s",
      "9d",
      "Kd"
     ],
     "options": [
      "High card",
      "Straight",
      "One pair"
     ],
     "answer": 0,
     "why": "6, 7, 8 and 9 are only four in a row, and a straight needs five. All that counts here is the highest card, the king."
    },
    {
     "q": "Which of these hands is the strongest?",
     "options": [
      "Three of a kind",
      "Two pair",
      "Straight"
     ],
     "answer": 2,
     "why": "From weak to strong it goes: two pair, three of a kind, straight."
    },
    {
     "q": "Which card has the highest rank?",
     "options": [
      "The king of hearts",
      "The ace of clubs",
      "The 10 of spades"
     ],
     "answer": 1,
     "why": "The ace is the highest rank, and the king comes next. Suits do not make a card higher or lower."
    }
   ]
  },
  {
   "id": "start-how-you-win",
   "title": "How you win a hand",
   "summary": "Two ways to win the chips, and your best five cards",
   "minutes": 5,
   "goals": [
    "Name the two ways to win a pot",
    "Find the best five cards out of the seven you can use"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You know the ten hands. Now to the chips in the middle of the table. There are only two ways to win them, and you can learn both in the next minute."
    },
    {
     "t": "p",
     "text": "Each player gets **2 cards** that nobody else can see. Then **5 shared cards** are dealt face up in the middle, and everyone may use them. Along the way players bet chips, and all those chips go into one pile. One such round, from the deal until somebody takes the pile, is also called a hand."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Bet",
       "def": "To put chips into the middle. Whoever wants to stay in has to match them."
      },
      {
       "term": "Pot",
       "def": "All the chips that have been bet in this hand. The winner takes them."
      },
      {
       "term": "Hole cards",
       "def": "The 2 private cards you are dealt. Only you can see and use them."
      },
      {
       "term": "Board",
       "def": "The shared cards, face up in the middle. Every player may use them."
      },
      {
       "term": "Fold",
       "def": "To give up your cards. You are out of this hand and cannot win the pot."
      },
      {
       "term": "Showdown",
       "def": "The end of a hand, when the players who are left turn over their cards and compare them."
      }
     ]
    },
    {
     "t": "h",
     "text": "Two ways to win"
    },
    {
     "t": "list",
     "items": [
      "**Have the best hand at the showdown.** The players who are left show their cards, and the best five-card hand takes the pot.",
      "**Be the last one left.** If everyone else folds, you win the pot at once. You do not have to show your cards, even if they were weak."
     ]
    },
    {
     "t": "p",
     "text": "Your hand is always the **best five cards** out of the seven you can use: your 2 and the 5 on the board. The other two do not count for anything."
    },
    {
     "t": "widget",
     "id": "best-five",
     "hero": [
      "Ah",
      "Kh"
     ],
     "board": [
      "Ks",
      "7h",
      "2h",
      "9c",
      "Qh"
     ],
     "hint": "Count the hearts before you tap."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "What was in those seven cards",
     "text": "You could see a pair of kings. You could also find five hearts: A, K, Q, 7 and 2. That is a flush, and a flush beats a pair, so the flush is your hand. It uses both of your cards and three from the board."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Thinking both of your cards must play",
     "text": "You may use two, one or none of your own cards. If the best five happen to be four from the board and one of yours, that is your hand."
    },
    {
     "t": "quiz",
     "q": "You hold the 7 of clubs and the 2 of diamonds, and you bet. Every other player folds. What happens?",
     "cards": [
      "7c",
      "2d"
     ],
     "options": [
      "You show your cards, and then you win",
      "The rest of the board is dealt first",
      "You win the pot and may keep your cards hidden"
     ],
     "answer": 2,
     "why": "When you are the last one left, the pot is yours right away. Even the weakest cards win if nobody stays in against them."
    }
   ],
   "check": [
    {
     "q": "Which of your own cards are part of your best five?",
     "cards": [
      "9s",
      "3d"
     ],
     "board": [
      "Ks",
      "Ts",
      "8h",
      "6s",
      "2s"
     ],
     "options": [
      "Both of them",
      "Only the 9",
      "Only the 3",
      "Neither of them"
     ],
     "answer": 1,
     "why": "Four spades on the board and your 9 of spades make a flush. The 3 of diamonds stays out of it."
    },
    {
     "q": "Your cards are weak. How can you still win the pot?",
     "options": [
      "Everyone else folds",
      "You hold spades, the top suit",
      "You cannot, the best cards always win"
     ],
     "answer": 0,
     "why": "If everyone else folds, the pot is yours and no cards are compared. The four suits are all equal."
    },
    {
     "q": "What does your hand consist of at the showdown?",
     "options": [
      "Your 2 cards and any 3 from the board",
      "All seven cards together",
      "Your 2 cards only",
      "The best five of your seven cards"
     ],
     "answer": 3,
     "why": "Any five of the seven may count. That can include two, one or none of your own."
    },
    {
     "q": "What is your best hand?",
     "cards": [
      "8c",
      "8d"
     ],
     "board": [
      "Kh",
      "Qs",
      "8h",
      "4c",
      "2d"
     ],
     "options": [
      "One pair",
      "Two pair",
      "Three of a kind"
     ],
     "answer": 2,
     "why": "Your two 8s and the 8 on the board are three of a kind. The king and the queen fill the hand up to five."
    }
   ]
  },
  {
   "id": "start-hand-rankings",
   "title": "Which hand wins?",
   "summary": "Name both hands, then compare them",
   "minutes": 5,
   "goals": [
    "Look at two hands and say which one wins",
    "Avoid the three common mix-ups",
    "Know when an ace may be low"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Two players turn over their cards. One has a flush, the other a straight. You know both from the list. Now you learn to say who wins before the dealer does."
    },
    {
     "t": "p",
     "text": "First name each hand, then compare the two. The harder a hand is to get in five cards, the higher it ranks. When you are not sure, open **Hand rankings** at the top of the page: the hand that stands higher on the list wins."
    },
    {
     "t": "h",
     "text": "Three common mix-ups"
    },
    {
     "t": "cards",
     "label": "Beats every straight",
     "cards": [
      "Kd",
      "Jd",
      "8d",
      "5d",
      "3d"
     ],
     "name": "Flush",
     "caption": "Among five-card hands there are about half as many flushes as straights, so the flush ranks higher. The cards do not have to be in a row."
    },
    {
     "t": "cards",
     "label": "Beats every two pair",
     "cards": [
      "4s",
      "4h",
      "4d",
      "Kc",
      "9s"
     ],
     "name": "Three of a kind",
     "caption": "Three small cards look modest, but they beat two pair, even aces and kings."
    },
    {
     "t": "cards",
     "label": "Beats every flush",
     "cards": [
      "Ts",
      "Tc",
      "Td",
      "6h",
      "6s"
     ],
     "name": "Full house",
     "caption": "Also called a boat. Only four of a kind, a straight flush and a royal flush rank higher."
    },
    {
     "t": "p",
     "text": "The ace is the highest card. In a straight it may also be the lowest: A 2 3 4 5 counts. It cannot sit in the middle, so Q K A 2 3 is no straight."
    },
    {
     "t": "showdown",
     "board": [
      "Tc",
      "9s",
      "8c",
      "4c",
      "2h"
     ],
     "players": [
      {
       "name": "You",
       "cards": [
        "Jd",
        "Qh"
       ]
      },
      {
       "name": "Ben",
       "cards": [
        "Ac",
        "5c"
       ]
      }
     ],
     "winner": "Ben",
     "caption": "You have Q J 10 9 8, a straight. Ben has five clubs, a flush. The flush wins, even though your cards run in a neat row."
    },
    {
     "t": "widget",
     "id": "rank-check"
    },
    {
     "t": "quiz",
     "q": "Your opponent shows the ace and king of hearts. Who wins?",
     "cards": [
      "Js",
      "Jc"
     ],
     "board": [
      "Jd",
      "8h",
      "7h",
      "3h",
      "2c"
     ],
     "options": [
      "You, with three jacks",
      "Your opponent, with a flush",
      "You, with a full house"
     ],
     "answer": 1,
     "why": "You have three jacks. Your opponent has five hearts with A, K, 8, 7 and 3, and a flush beats three of a kind."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Say both names",
     "text": "At every showdown, name your own hand, name the other one, and only then look for the winner. It takes two seconds, and you will not overlook a hand that has won."
    }
   ],
   "check": [
    {
     "q": "Your opponent shows the ace and 5 of clubs. Who wins?",
     "cards": [
      "6h",
      "6d"
     ],
     "board": [
      "Kc",
      "6c",
      "9c",
      "9h",
      "2c"
     ],
     "options": [
      "Your opponent, with a flush",
      "You, with a full house",
      "Your opponent, with a straight"
     ],
     "answer": 1,
     "why": "You have three 6s and two 9s, a full house. It beats the flush your opponent made with five clubs."
    },
    {
     "q": "Which five cards are a straight?",
     "options": [
      "Q K A 2 3",
      "5 6 7 8 10",
      "2 4 6 8 10",
      "A 2 3 4 5"
     ],
     "answer": 3,
     "why": "The ace may be the lowest card of a straight. A straight never goes around the corner from king to ace to 2, and it has no gaps."
    },
    {
     "q": "Which list goes from weakest to strongest?",
     "options": [
      "Two pair, three of a kind, straight, flush",
      "Two pair, three of a kind, flush, straight",
      "Three of a kind, two pair, straight, flush"
     ],
     "answer": 0,
     "why": "Three of a kind beats two pair, a straight beats three of a kind, and a flush beats a straight."
    },
    {
     "q": "Your opponent shows a pair of 4s, the 4 of hearts and the 4 of clubs. Who wins?",
     "cards": [
      "As",
      "Kc"
     ],
     "board": [
      "Ah",
      "Kd",
      "9c",
      "4s",
      "2d"
     ],
     "options": [
      "You, because aces and kings are higher",
      "Nobody, the pot is split",
      "Your opponent, with three 4s"
     ],
     "answer": 2,
     "why": "With the 4 on the board your opponent has three of a kind. That beats any two pair, even aces and kings."
    }
   ]
  },
  {
   "id": "start-kickers",
   "title": "Kickers and split pots",
   "summary": "Who wins when both players hold the same kind of hand",
   "minutes": 5,
   "goals": [
    "Compare two hands of the same kind card by card",
    "Use the kicker to find the winner",
    "Know when a pot is split"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You have a pair of kings. So does your opponent. This happens all the time, and one more card usually decides who gets the chips."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Compare the cards that make the hand",
       "text": "A pair of kings beats a pair of 9s. A straight up to the queen beats a straight up to the 10. A flush with an ace beats a flush with a king. With two full houses, compare the three of a kind first."
      },
      {
       "title": "Compare the other cards, highest first",
       "text": "If the pairs are equal, look at the highest card beside them. If that is equal too, look at the next one. Stop when five cards are used up."
      },
      {
       "title": "All five equal? Split the pot",
       "text": "Both players take half. The sixth and seventh cards never count."
      }
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Kicker",
       "def": "A card beside your pair, two pair, three of a kind or four of a kind that breaks a tie. The higher kicker wins."
      },
      {
       "term": "Split pot",
       "def": "When the best five cards of two or more players are equal, they share the pot."
      }
     ]
    },
    {
     "t": "showdown",
     "board": [
      "Kh",
      "9s",
      "6d",
      "4c",
      "2h"
     ],
     "players": [
      {
       "name": "You",
       "cards": [
        "Kd",
        "Qs"
       ]
      },
      {
       "name": "Ben",
       "cards": [
        "Kc",
        "Js"
       ]
      }
     ],
     "winner": "You",
     "caption": "You have K K Q 9 6 and Ben has K K J 9 6. The pairs are equal, so your queen against his jack decides the hand."
    },
    {
     "t": "h",
     "text": "Two pair and one kicker"
    },
    {
     "t": "p",
     "text": "With two pair, compare the higher pair first, then the lower pair, then the one card that is left. More than two pairs is impossible, because a hand has only five cards."
    },
    {
     "t": "widget",
     "id": "best-five",
     "hero": [
      "Ac",
      "4d"
     ],
     "board": [
      "Ad",
      "Kc",
      "9h",
      "9s",
      "4s"
     ],
     "hint": "You can see three pairs here. Only five cards count."
    },
    {
     "t": "p",
     "text": "The best five are A A 9 9 K. Your pair of 4s drops out, because aces and 9s are the two highest pairs, and the king is a better fifth card than a 4."
    },
    {
     "t": "showdown",
     "board": [
      "As",
      "Ks",
      "Qd",
      "Jc",
      "Th"
     ],
     "players": [
      {
       "name": "You",
       "cards": [
        "3c",
        "3d"
       ]
      },
      {
       "name": "Ben",
       "cards": [
        "8h",
        "2s"
       ]
      }
     ],
     "winner": "split",
     "caption": "The board itself is a straight up to the ace. Nobody can improve on it, so both of you play the five shared cards. Players say that the board plays."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Using suits to break a tie",
     "text": "Spades do not beat hearts, and no suit beats another. If the five ranks are the same, the pot is split, whatever the suits are."
    },
    {
     "t": "quiz",
     "q": "Your opponent has an ace and a 7. Who wins?",
     "cards": [
      "Ah",
      "9d"
     ],
     "board": [
      "Ac",
      "Kd",
      "Qs",
      "Jh",
      "3c"
     ],
     "options": [
      "You, the 9 is a higher kicker",
      "It is a split pot",
      "Your opponent wins"
     ],
     "answer": 1,
     "why": "Both hands are A A K Q J. The three kickers all come from the board, so your 9 is the sixth card and never counts."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Count to five, then stop",
     "text": "Say the five cards out loud: \"ace, ace, king, queen, jack\". If both players say the same five ranks, the hand is over and the pot is split."
    }
   ],
   "check": [
    {
     "q": "You both have a flush in hearts. Your opponent has K 10 9 4 2. Who wins?",
     "cards": [
      "Jh",
      "7c"
     ],
     "board": [
      "Kh",
      "9h",
      "8s",
      "4h",
      "2h"
     ],
     "options": [
      "Split pot, both have a king-high flush",
      "Your opponent",
      "You"
     ],
     "answer": 2,
     "why": "Compare from the top. The kings are equal, then your jack beats the 10. Your flush is K J 9 4 2."
    },
    {
     "q": "Your opponent has a pair of 5s in the hand. Who wins?",
     "cards": [
      "Qs",
      "Jd"
     ],
     "board": [
      "Ks",
      "Kd",
      "Ah",
      "8h",
      "8c"
     ],
     "options": [
      "It is a split pot",
      "Your opponent, with three pairs",
      "You, with a queen"
     ],
     "answer": 0,
     "why": "The board gives both of you K K 8 8 A. A third pair of 5s does not fit into five cards, and neither does your queen."
    },
    {
     "q": "Your opponent has a king and a queen. Which card decides this hand?",
     "cards": [
      "Ac",
      "Qh"
     ],
     "board": [
      "Qs",
      "Qd",
      "7h",
      "4c",
      "2s"
     ],
     "options": [
      "The 7 on the board",
      "The suit of your queen",
      "Your opponent's king",
      "Your ace"
     ],
     "answer": 3,
     "why": "Both of you have a pair of queens on the board plus one more queen, so three queens each. Your ace is a higher kicker than the king."
    },
    {
     "q": "Your opponent has a 9 and a 7, so 9s and 7s. Who wins?",
     "cards": [
      "Kc",
      "4c"
     ],
     "board": [
      "Kh",
      "9s",
      "7d",
      "4s",
      "2h"
     ],
     "options": [
      "Your opponent, because 7s beat 4s",
      "You, because kings beat 9s",
      "Split pot, both have two pair"
     ],
     "answer": 1,
     "why": "The highest pair is compared first. Kings beat 9s, so the smaller pairs are never looked at."
    }
   ]
  },
  {
   "id": "start-one-hand",
   "title": "One hand, step by step",
   "summary": "From the first forced bets to the showdown",
   "minutes": 5,
   "goals": [
    "Name every stage of a hand in order",
    "Know how many shared cards are out at each stage",
    "Say when a hand ends early"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Every hand of Texas Hold'em walks the same path. See it once from start to end, and you will never have to ask what comes next."
    },
    {
     "t": "p",
     "text": "Before the cards come out, two players must put chips into the pot. These forced bets are called **blinds**. Thanks to them there is always something to win, so nobody can wait all night for free."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Small blind",
       "def": "The smaller forced bet, usually half the big blind. Also the name of the seat that pays it."
      },
      {
       "term": "Big blind",
       "def": "The full forced bet. Also the name of the seat that pays it."
      },
      {
       "term": "Betting round",
       "def": "One round of decisions. It ends when everyone still in has had a turn and has put in the same amount."
      },
      {
       "term": "Flop",
       "def": "The first three shared cards, dealt together."
      },
      {
       "term": "Turn",
       "def": "The fourth shared card."
      },
      {
       "term": "River",
       "def": "The fifth and last shared card."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Stage",
      "New cards",
      "Then"
     ],
     "rows": [
      [
       "Blinds",
       "None",
       "The deal"
      ],
      [
       "The deal",
       "2 private cards each",
       "Betting round 1"
      ],
      [
       "Flop",
       "3 shared cards",
       "Betting round 2"
      ],
      [
       "Turn",
       "1 shared card, 4 in all",
       "Betting round 3"
      ],
      [
       "River",
       "1 shared card, 5 in all",
       "Betting round 4"
      ],
      [
       "Showdown",
       "None",
       "The best hand wins the pot"
      ]
     ]
    },
    {
     "t": "p",
     "text": "Now step through one whole hand. The small blind is 1 chip and the big blind is 2. Watch the pot grow, and do not worry yet about why the players bet what they bet."
    },
    {
     "t": "widget",
     "id": "hand-flow"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Where the 49 chips came from",
     "text": "You and the big blind each put in 6 before the flop, and the small blind left 1 chip behind: 13. You both put in 6 more on the flop: 25. Then 12 each on the turn: 49. Nobody bet on the river, so the winner takes 49."
    },
    {
     "t": "quiz",
     "q": "The betting on the turn has just ended and three players are still in. What comes next?",
     "options": [
      "The showdown",
      "The flop",
      "Another round of betting on the turn",
      "The river card"
     ],
     "answer": 3,
     "why": "After the turn comes the fifth shared card, the river. Then there is one last betting round before anyone shows cards."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Waiting for a showdown every time",
     "text": "Many hands never get that far. In the hand above, if your opponent folds to your bet on the flop, you win right there. There is no turn, no river, and nobody shows cards."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "How decision cards count chips",
     "text": "Sometimes the school asks you for a decision at the table. Those cards count in big blinds, written **bb**. With blinds of 1 and 2 chips, 1bb is 2 chips and 2.5bb is 5 chips."
    }
   ],
   "check": [
    {
     "q": "How many shared cards are on the table once the turn has been dealt?",
     "options": [
      "3",
      "4",
      "5"
     ],
     "answer": 1,
     "why": "The flop brings 3 cards at once and the turn adds 1, which makes 4. The river will be the fifth."
    },
    {
     "q": "What are the blinds for?",
     "options": [
      "They give every pot a starting prize",
      "They pay the dealer for the cards",
      "They show who has the strongest hand"
     ],
     "answer": 0,
     "why": "Two players must bet before the deal, so every pot starts with something in it. The blinds say nothing about the cards."
    },
    {
     "q": "You bet on the flop and the last opponent folds. What happens now?",
     "options": [
      "The turn and river are dealt to see who would win",
      "You both show your cards",
      "You win the pot and the hand is over"
     ],
     "answer": 2,
     "why": "A hand ends the moment one player is left. The next cards are not needed."
    },
    {
     "q": "A hand goes all the way to the showdown. How many betting rounds were there?",
     "options": [
      "Three",
      "Five",
      "Four"
     ],
     "answer": 2,
     "why": "One after the deal, one after the flop, one after the turn and one after the river. The flop is three cards but only one round."
    }
   ]
  },
  {
   "id": "start-five-moves",
   "title": "Your five moves",
   "summary": "Fold, check, call, bet or raise, and when you may",
   "minutes": 5,
   "goals": [
    "Name the moves you have at any moment",
    "Work out how much a call costs",
    "Know when a betting round is over"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The others are looking at you. It is your turn. One question tells you what you may do: **has anyone bet in this round?**"
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Check",
       "def": "To pass without betting while nobody has bet. You stay in the hand for free."
      },
      {
       "term": "Bet",
       "def": "To put in the first chips of a betting round."
      },
      {
       "term": "Call",
       "def": "To match the bet in front of you and stay in."
      },
      {
       "term": "Raise",
       "def": "To make the bet bigger. The others must match the new amount, raise again or fold."
      }
     ]
    },
    {
     "t": "list",
     "items": [
      "**Nobody has bet:** you check or bet.",
      "**Somebody has bet:** you fold (give up your cards), call or raise. Checking is gone."
     ]
    },
    {
     "t": "widget",
     "id": "moves"
    },
    {
     "t": "h",
     "text": "One betting round, move by move"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Four players on the flop, 20 chips in the pot",
     "text": "Ana checks. Ben bets 4. You call 4. Dev raises to 12. Ana folds. Ben calls, which costs him 8 more because 4 are already in. You fold and leave your 4 behind. Ben and Dev have both put in 12, so the round is over. The pot is 20 + 12 + 12 + 4 = 48."
    },
    {
     "t": "p",
     "text": "Ana's check bought her no safety. When someone bets after you, the action comes back around and you have to answer the bet. The round ends only when everyone still in has had a turn and has put in the same amount."
    },
    {
     "t": "quiz",
     "q": "You bet 4. The next player raises to 12. How much more do you need to put in to call?",
     "options": [
      "12 chips",
      "8 chips",
      "4 chips"
     ],
     "answer": 1,
     "why": "Raising to 12 means 12 in total for this round. You already have 4 in, so 12 − 4 = 8."
    },
    {
     "t": "h",
     "text": "Before the flop"
    },
    {
     "t": "p",
     "text": "The blinds count as bets, so the first player cannot check. With blinds of 1 and 2 the choices are fold, call 2 or raise. The player in the big blind already has 2 in. If everyone else only calls, that player may check, or raise, before the flop is dealt."
    },
    {
     "t": "quiz",
     "q": "You are in the big blind with 2 chips in. Three players called 2 and nobody raised. What can you do?",
     "options": [
      "Check or raise",
      "Call 2 more chips or fold",
      "Nothing, the round is already over"
     ],
     "answer": 0,
     "why": "You have matched the bet already, so staying in is free. You also have the right to raise before the flop comes."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Folding when checking is free",
     "text": "If nobody has bet, a check costs you nothing and the next card may help you. Keep your cards until somebody asks you to pay for them."
    }
   ],
   "check": [
    {
     "q": "You are first to act on the flop and you have a weak hand. What makes sense?",
     "options": [
      "Fold, because the hand is weak",
      "Call and see the next card",
      "Check, because it is free"
     ],
     "answer": 2,
     "why": "Nobody has bet, so there is nothing to call and no reason to fold. A check keeps you in for free."
    },
    {
     "q": "The player before you bets 10. Which move can you **not** make?",
     "options": [
      "Fold",
      "Check",
      "Call",
      "Raise"
     ],
     "answer": 1,
     "why": "Checking is only possible while nobody has bet. Facing a bet, you fold, call or raise."
    },
    {
     "q": "You check on the turn. The next player bets 6 and it comes back to you. What may you do?",
     "options": [
      "Fold, call or raise",
      "Fold or call, a raise is not allowed",
      "Check again",
      "Nothing, you already had your turn"
     ],
     "answer": 0,
     "why": "The bet has to be answered, and all three answers are open to you. Raising after a check is part of the game."
    },
    {
     "q": "You are in the big blind with 2 chips in. Someone raises to 6 and the others fold. What does a call cost you?",
     "options": [
      "6 chips",
      "2 chips",
      "4 chips",
      "Nothing, you already paid"
     ],
     "answer": 2,
     "why": "The raise is to 6 in total and your 2 chips count toward it. You add 4."
    }
   ]
  },
  {
   "id": "start-seats",
   "title": "Seats and the button",
   "summary": "Who acts first, who acts last, and why it matters",
   "minutes": 5,
   "goals": [
    "Name the six seats at the table",
    "Say who acts first before and after the flop",
    "Explain why acting last helps"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Where you sit is worth chips. The later you act, the more you have seen before you decide, and one small disc on the table sets the order for everyone."
    },
    {
     "t": "p",
     "text": "That disc is the **dealer button**. After every hand it moves one seat to the left, so everyone gets the good seat in turn. The next player to the left of the button pays the small blind (SB), and the one after that pays the big blind (BB)."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Button (BTN)",
       "def": "The seat with the dealer button. It acts last on the flop, the turn and the river."
      },
      {
       "term": "Under the gun (UTG)",
       "def": "The seat to the left of the big blind. It acts first before the flop."
      },
      {
       "term": "Hijack (HJ)",
       "def": "The seat after UTG, two seats before the button."
      },
      {
       "term": "Cutoff (CO)",
       "def": "The seat right before the button."
      },
      {
       "term": "Position",
       "def": "Your place in the order of action. Good position means acting after your opponents."
      }
     ]
    },
    {
     "t": "widget",
     "id": "seats"
    },
    {
     "t": "table",
     "head": [
      "Betting round",
      "First",
      "Then",
      "Last"
     ],
     "rows": [
      [
       "Before the flop",
       "UTG",
       "HJ, CO, BTN, SB",
       "BB"
      ],
      [
       "Flop, turn and river",
       "SB",
       "BB, UTG, HJ, CO",
       "BTN"
      ]
     ],
     "caption": "SB is the small blind and BB the big blind. Before the flop they act last, because they have already put chips in."
    },
    {
     "t": "p",
     "text": "After the flop, begin to the left of the button and skip everyone who has folded. The first player still in starts, and the last one still in finishes."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Three players see a flop",
     "text": "UTG, CO and BB are in, and the others have folded. On the flop BB acts first, then UTG, then CO. The player on the button has folded, so CO is last this time and stays last on the turn and river."
    },
    {
     "t": "quiz",
     "q": "You are on the button. HJ, you and BB are still in. Who acts first on this flop?",
     "cards": [
      "Ad",
      "Jc"
     ],
     "board": [
      "Ts",
      "6h",
      "3d"
     ],
     "options": [
      "HJ",
      "You, on the button",
      "BB"
     ],
     "answer": 2,
     "why": "Start to the left of the button. SB has folded, so BB is the first player still in. Then comes HJ, and you act last."
    },
    {
     "t": "h",
     "text": "What acting last gives you"
    },
    {
     "t": "hand",
     "hero": [
      "8h",
      "7h"
     ],
     "board": [
      "Ks",
      "8d",
      "3c"
     ],
     "caption": "Two opponents are in. On the button you see both of them check before you decide, a hint that they may not have much. You can bet, or check and see the next card for free. In the first seat you must choose with no hint at all."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Expecting the same order all hand long",
     "text": "The big blind acts last before the flop and among the first after it. When the flop comes down, look at the button again and find the first player to its left who is still in."
    }
   ],
   "check": [
    {
     "q": "Six players have just been dealt their cards. Who acts first?",
     "options": [
      "The small blind",
      "UTG",
      "The button",
      "The big blind"
     ],
     "answer": 1,
     "why": "Before the flop the seat to the left of the big blind starts, and that is UTG. The small blind starts only after the flop."
    },
    {
     "q": "BB, CO and BTN are still in on the turn. Who acts last?",
     "options": [
      "BTN",
      "CO",
      "BB"
     ],
     "answer": 0,
     "why": "After the flop the button is always last if it is still in. BB acts last only before the flop."
    },
    {
     "q": "Why is the button the best seat?",
     "options": [
      "It is dealt better cards on average",
      "It wins when two hands are equal",
      "It cannot be raised",
      "It decides after seeing the others act"
     ],
     "answer": 3,
     "why": "The cards are the same for every seat. The advantage is information: on the flop, turn and river the others have to act before the button decides."
    },
    {
     "q": "You have the button in this hand. Which seat do you have in the next hand?",
     "options": [
      "CO",
      "SB",
      "BTN again"
     ],
     "answer": 0,
     "why": "The button moves to the player on your left. You are now the seat right before it, which is the cutoff."
    }
   ]
  },
  {
   "id": "start-first-hands",
   "title": "Which hands to play",
   "summary": "One short list to raise with, and the courage to fold",
   "minutes": 6,
   "goals": [
    "Read shorthand such as AKs, AJ+ and 55+",
    "Use one short list of starting hands",
    "Fold hands that only look good"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Folding is the most useful skill a new player can learn. Good players throw away most of the hands they are dealt, and when they do play, they usually come in with a raise."
    },
    {
     "t": "table",
     "head": [
      "Shorthand",
      "What it means"
     ],
     "rows": [
      [
       "T",
       "Ten, as in KT"
      ],
      [
       "AKs",
       "Ace and king of the same suit (**s** for suited)"
      ],
      [
       "AKo",
       "Ace and king of different suits (**o** for offsuit)"
      ],
      [
       "AK",
       "Ace and king, suited or not"
      ],
      [
       "55+",
       "A pair of 5s or any higher pair"
      ],
      [
       "AJ+",
       "AJ or better with an ace: AJ, AQ, AK"
      ]
     ],
     "caption": "Players write starting hands this way, and so does the school."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Suited",
       "def": "Two hole cards of the same suit. They make a flush more often than two different suits do."
      },
      {
       "term": "Offsuit",
       "def": "Two hole cards of different suits."
      },
      {
       "term": "Pocket pair",
       "def": "Two hole cards of the same rank, such as 8 and 8."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The short list",
     "text": "Raise with **pairs of 5s and up**, **AJ or better**, **KQ**, and **two suited cards from ten up**. Fold the rest. A normal raise is to 2.5bb, which is 5 chips at blinds of 1 and 2. The list is fine from every seat as long as nobody has raised before you. If others have only called, raise 1bb more for each of them."
    },
    {
     "t": "table",
     "head": [
      "Your cards",
      "Shorthand",
      "Verdict"
     ],
     "rows": [
      [
       "8 of hearts, 8 of clubs",
       "88",
       "Raise, a pair of 5s or higher"
      ],
      [
       "King and 10 of spades",
       "KTs",
       "Raise, suited and both ten or higher"
      ],
      [
       "King of spades, 10 of hearts",
       "KTo",
       "Fold, the suits differ"
      ],
      [
       "Ace of clubs, 9 of hearts",
       "A9o",
       "Fold, weaker than AJ"
      ],
      [
       "4 of spades, 4 of diamonds",
       "44",
       "Fold, the pair is too small"
      ]
     ],
     "caption": "These verdicts fit every seat while you use the short list. Later seats can add hands, and the course Before the flop shows which."
    },
    {
     "t": "p",
     "text": "Here is the school's chart for the first seat, UTG. Pairs run down the diagonal, suited hands are above it, offsuit hands below. The boxes in the Raise color add up to about 12% of the hands you are dealt, or 1 in 8. Four suited hands on the chart (A9s, A5s, A4s and T9s) are not on the short list. They are extras you can add later. Stay on UTG for now."
    },
    {
     "t": "widget",
     "id": "range-chart",
     "pos": "UTG"
    },
    {
     "t": "spot",
     "id": "start-utg-jts",
     "title": "Two suited cards, first to act",
     "format": "cash",
     "difficulty": 1,
     "street": "preflop",
     "pos": "UTG",
     "stack": 100,
     "pot": 1.5,
     "toCall": 1,
     "hero": [
      "Js",
      "Ts"
     ],
     "board": [],
     "story": "You are under the gun, so you act first. The small blind (0.5bb) and the big blind (1bb) are in the pot.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Folding costs you no chips, so this is a small miss at worst. The hand is on the short list, though: two suited cards from ten up."
      },
      {
       "label": "Call 1bb",
       "grade": "mistake",
       "why": "A call lets the players behind you in cheaply and never wins the pot at once. A hand worth playing first is worth a raise."
      },
      {
       "label": "Raise to 2.5bb",
       "grade": "best",
       "why": "It is on the list, so raise. Everyone may fold and give you the blinds, and if someone calls you can still make a straight or a flush."
      }
     ],
     "lesson": "start-first-hands"
    },
    {
     "t": "showdown",
     "board": [
      "Ad",
      "9s",
      "7c",
      "3h",
      "2c"
     ],
     "players": [
      {
       "name": "You",
       "cards": [
        "Ah",
        "6d"
       ]
      },
      {
       "name": "Ben",
       "cards": [
        "As",
        "Qc"
       ]
      }
     ],
     "winner": "Ben",
     "caption": "Both of you have a pair of aces, and Ben's queen kicker wins. This is how a weak ace loses chips: it hits its card and still comes second."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Playing any ace",
     "text": "An ace looks strong, and it comes along often. With a small offsuit card beside it, the players who stay in against you tend to have a better ace or a big pair. When the suits differ, fold every ace from A2 up to AT."
    },
    {
     "t": "quiz",
     "q": "You are under the gun. What do you do with this hand?",
     "cards": [
      "Qs",
      "Tc"
     ],
     "options": [
      "Raise, both cards are high",
      "Call and hope for a cheap flop",
      "Fold"
     ],
     "answer": 2,
     "why": "This is QTo. Two cards from ten up need to be suited to make the list, and only AJ or better and KQ get in offsuit."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Two cases the list does not cover",
     "text": "In the big blind, you may check any hand for free when nobody raised, so never fold there. And when someone raised before you, a hand needs to be stronger than the list asks. Until you reach the course Before the flop, folding is a safe answer there with everything except your best hands."
    }
   ],
   "check": [
    {
     "q": "You are under the gun. Which hand do you raise?",
     "options": [
      "Ace of diamonds, 8 of clubs",
      "King of spades, 10 of diamonds",
      "Queen of hearts, jack of hearts",
      "3 of clubs, 3 of spades"
     ],
     "answer": 2,
     "why": "QJs is two suited cards from ten up. A8o and KTo are offsuit and too weak, and the pair of 3s is below 5s."
    },
    {
     "q": "What does AQo mean?",
     "options": [
      "An ace and a queen of different suits",
      "An ace and a queen of the same suit",
      "An ace with a queen or lower"
     ],
     "answer": 0,
     "why": "The o stands for offsuit: two different suits. AQs would be the suited version."
    },
    {
     "q": "You are under the gun. What do you do?",
     "cards": [
      "6c",
      "6d"
     ],
     "options": [
      "Fold, the pair is too small",
      "Raise",
      "Call, and wait for a third 6"
     ],
     "answer": 1,
     "why": "A pair of 6s is on the list, because it starts at 5s. When you are the first to play a hand, raise."
    },
    {
     "q": "About how many hands does the school raise from UTG?",
     "options": [
      "1 in 8",
      "1 in 4",
      "1 in 2"
     ],
     "answer": 0,
     "why": "The chart raises about 12% of all hands, which is close to 1 in 8. From this seat you fold about 7 hands out of 8, and that is normal."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "start-spot-kings",
   "title": "Kings in the first seat",
   "format": "cash",
   "stack": 100,
   "difficulty": 1,
   "street": "preflop",
   "pos": "UTG",
   "pot": 1.5,
   "toCall": 1,
   "hero": [
    "Ks",
    "Kh"
   ],
   "board": [],
   "story": "You are under the gun, so you are the first to act. Only the blinds are in the pot.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "Only a pair of aces is a better starting hand than this. You fold the weak hands so that you can play this one."
    },
    {
     "label": "Raise to 2.5bb",
     "grade": "best",
     "why": "A strong hand wants chips in the pot. The raise makes weaker hands pay to see the flop and keeps the number of opponents small."
    },
    {
     "label": "Call 1bb",
     "grade": "mistake",
     "why": "Several players can now come in cheaply, and the big blind stays in for free. The more opponents see the flop, the more often someone beats your pair."
    }
   ],
   "lesson": "start-first-hands"
  },
  {
   "id": "start-spot-weak-ace",
   "title": "An ace with a small friend",
   "format": "cash",
   "stack": 100,
   "difficulty": 1,
   "street": "preflop",
   "pos": "UTG",
   "pot": 1.5,
   "toCall": 1,
   "hero": [
    "Ac",
    "8d"
   ],
   "board": [],
   "story": "You act first, with five players still to come. Only the blinds are in the pot.",
   "options": [
    {
     "label": "Raise to 2.5bb",
     "grade": "mistake",
     "why": "Five players still have to act. Those who call or raise often hold a better ace, and then your 8 loses the kicker battle."
    },
    {
     "label": "Call 1bb",
     "grade": "mistake",
     "why": "Cheap is still too much for a hand that is not on the list. If an ace comes, you will not know if your 8 is good enough."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "Offsuit aces start at AJ on the short list. Folding costs you nothing here, and a better hand will come."
    }
   ],
   "lesson": "start-first-hands"
  },
  {
   "id": "start-spot-free-flop",
   "title": "A bad hand in the big blind",
   "format": "cash",
   "stack": 100,
   "difficulty": 1,
   "street": "preflop",
   "pos": "BB",
   "pot": 3,
   "toCall": 0,
   "hero": [
    "8d",
    "3c"
   ],
   "board": [],
   "story": "UTG and HJ fold, CO calls 1bb, BTN folds and SB calls. Nobody raised, and your 1bb is already in the pot. It is your turn.",
   "options": [
    {
     "label": "Check",
     "grade": "best",
     "why": "You have already paid the full price, so you see three more cards for free. If they miss you, fold to the first bet."
    },
    {
     "label": "Raise to 4bb",
     "grade": "mistake",
     "why": "Two players already like their cards enough to call. A raise builds a bigger pot with one of the weakest hands at the table."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "Your cards are poor, but staying in costs nothing. Never fold while you may check."
    }
   ],
   "lesson": "start-five-moves"
  },
  {
   "id": "start-spot-nothing",
   "title": "No pair and a bet to pay",
   "format": "cash",
   "stack": 100,
   "difficulty": 1,
   "street": "flop",
   "pos": "BB",
   "vs": "BTN",
   "pot": 5,
   "toCall": 2,
   "hero": [
    "9c",
    "4d"
   ],
   "board": [
    "Ks",
    "Qh",
    "7s"
   ],
   "story": "BTN and SB called 1bb and you checked in the big blind, so the pot was 3bb. On the flop SB and you check, BTN bets 2bb and SB folds.",
   "options": [
    {
     "label": "Call 2bb",
     "grade": "mistake",
     "why": "You would pay with no pair and no real chance of a straight or a flush. Even if a 9 or a 4 comes, a player with a king or a queen still beats you."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "Until now your hand was free. Now it has a price, and it has not connected with the board at all. Give it up and wait for the next deal."
    },
    {
     "label": "Raise to 6bb",
     "grade": "mistake",
     "why": "This only works if BTN folds, and BTN has just shown interest in a board with two high cards. If you are called, you have almost nothing."
    }
   ],
   "lesson": "start-five-moves"
  },
  {
   "id": "start-spot-last-to-act",
   "title": "Checked to you on the button",
   "format": "cash",
   "stack": 100,
   "difficulty": 2,
   "street": "flop",
   "pos": "BTN",
   "vs": "BB",
   "pot": 5.5,
   "toCall": 0,
   "hero": [
    "Kc",
    "Qd"
   ],
   "board": [
    "Kh",
    "8s",
    "3d"
   ],
   "story": "Everyone folds to you before the flop. You raise to 2.5bb and BB calls. On the flop BB acts first and checks.",
   "options": [
    {
     "label": "Check",
     "grade": "ok",
     "why": "This is safe and still leaves you ahead most of the time. But a free card gives a worse hand the chance to catch up, and you win nothing extra from weaker hands."
    },
    {
     "label": "Bet 40bb",
     "grade": "mistake",
     "why": "That is far more than the 5.5bb in the pot. Weaker hands fold, and the hands that call are mostly the few that beat you."
    },
    {
     "label": "Bet 3bb",
     "grade": "best",
     "why": "You have seen the check, and you hold a pair of kings with a good kicker. A weaker king or a pair of 8s can pay you."
    }
   ],
   "lesson": "start-seats"
  },
  {
   "id": "start-spot-full-house",
   "title": "Hearts on the board",
   "format": "cash",
   "stack": 100,
   "difficulty": 2,
   "street": "river",
   "pos": "CO",
   "vs": "BB",
   "pot": 17,
   "toCall": 5.5,
   "hero": [
    "9s",
    "9d"
   ],
   "board": [
    "Kh",
    "9h",
    "4h",
    "2s",
    "4c"
   ],
   "story": "You raised to 2.5bb and BB called. On the flop you bet 3bb and BB called. Nobody bet on the turn. The river is the 4 of clubs, and BB bets 5.5bb into a pot of 11.5bb.",
   "options": [
    {
     "label": "Raise to 18bb",
     "grade": "best",
     "why": "You have a full house, three 9s and two 4s, which beats every flush. An opponent with two hearts or a 4 can pay you a lot more."
    },
    {
     "label": "Call 5.5bb",
     "grade": "ok",
     "why": "You will almost always win the pot this way. But a flush will often pay a raise too, so a call leaves chips behind."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "Three hearts on the board look scary, but a full house ranks above a flush. Only a bigger full house or four 4s can beat you."
    }
   ],
   "lesson": "start-hand-rankings"
  },
  {
   "id": "start-spot-one-to-come",
   "title": "Four hearts, one card to come",
   "format": "cash",
   "stack": 100,
   "difficulty": 2,
   "street": "turn",
   "pos": "HJ",
   "vs": "BB",
   "pot": 5.5,
   "toCall": 0,
   "hero": [
    "Ah",
    "Qh"
   ],
   "board": [
    "Kh",
    "6h",
    "2c",
    "Ts"
   ],
   "story": "You raised to 2.5bb and BB called. You both checked on the flop. On the turn BB checks again, and you act last.",
   "options": [
    {
     "label": "Bet 3bb",
     "grade": "ok",
     "why": "This can win the pot right now if BB folds, and a heart can still save you if BB calls. Many good players bet here, and the course After the flop shows why. While you learn, the free card is the simpler choice."
    },
    {
     "label": "Check",
     "grade": "best",
     "why": "You have only an ace for now, but any heart on the river gives you the highest possible flush, and a jack makes a straight. After your check, that last card is free."
    },
    {
     "label": "Bet 40bb",
     "grade": "mistake",
     "why": "You would risk 40bb to win 5.5bb without even a pair. When someone calls that much, you need help from the last card, and most of the time it does not come."
    }
   ],
   "lesson": "start-one-hand"
  },
  {
   "id": "start-spot-board-plays",
   "title": "The best hand is on the table",
   "format": "cash",
   "stack": 100,
   "difficulty": 3,
   "street": "river",
   "pos": "SB",
   "vs": "BB",
   "pot": 8,
   "toCall": 3,
   "hero": [
    "8s",
    "8d"
   ],
   "board": [
    "Ac",
    "Kd",
    "Qs",
    "Jh",
    "Td"
   ],
   "story": "You raised to 2.5bb from the small blind and BB called. Nobody bet on the flop or the turn. On the river you check and BB bets 3bb into 5bb.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You would give away half of the pot. A pair of 8s looks weak, but your hand is the straight on the board, and nobody can have better."
    },
    {
     "label": "Call 3bb",
     "grade": "best",
     "why": "The board is a straight up to the ace, and no flush or full house is possible. You both play it and split 11bb: you pay 3bb and get 5.5bb back."
    }
   ],
   "lesson": "start-kickers"
  }
 ]
});
