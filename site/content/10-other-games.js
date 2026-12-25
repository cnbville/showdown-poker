// Course 10: Dealer's choice
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "other-games",
 "title": "Dealer's choice",
 "level": "Game night",
 "tagline": "Omaha, stud, draw and more for your evenings",
 "about": "Learn the rules, the good starting hands and the traps of the other popular poker games, and run an evening on which everybody picks one.",
 "lessons": [
  {
   "id": "og-one-deck",
   "title": "One deck, many games",
   "summary": "Five questions, and you can join any poker game",
   "minutes": 4,
   "goals": [
    "Ask the five questions that explain any poker game",
    "Know what stays the same when the game changes"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Hold'em is one poker game out of many. On a relaxed evening it is fun to let the dealer choose the next one. Almost everything you know still counts. You only have to hear five things about a new game."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "How many cards?",
       "text": "Two in Hold'em, four in Omaha, five in draw, seven in stud."
      },
      {
       "title": "What is shared?",
       "text": "Some games put cards in the middle for everybody. In draw and stud nobody shares anything."
      },
      {
       "title": "Who pays first?",
       "text": "Two blinds as in Hold'em, or an ante, a small amount from everybody."
      },
      {
       "title": "How big may a bet be?",
       "text": "No-limit goes up to all your chips. Pot-limit goes up to the size of the pot. Fixed limit has one set size."
      },
      {
       "title": "What wins?",
       "text": "The best hand, the lowest hand, or both, and then they share the pot."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Game",
      "Your cards",
      "Shared",
      "Wins"
     ],
     "rows": [
      [
       "Hold'em",
       "2",
       "5",
       "The best hand"
      ],
      [
       "Omaha",
       "4",
       "5",
       "The best hand, with two of yours"
      ],
      [
       "Omaha hi-lo",
       "4",
       "5",
       "The best and the lowest hand share"
      ],
      [
       "Short deck",
       "2",
       "5",
       "The best hand, from 36 cards"
      ],
      [
       "Five-card draw",
       "5",
       "0",
       "The best hand"
      ],
      [
       "Seven-card stud",
       "7",
       "0",
       "The best hand"
      ],
      [
       "Razz",
       "7",
       "0",
       "The lowest hand"
      ]
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Dealer's choice",
       "def": "A home game in which the person with the button picks the game."
      },
      {
       "term": "Pot-limit",
       "def": "A bet or raise can be as big as the pot, counted after your own call."
      },
      {
       "term": "Fixed limit",
       "def": "Bets and raises have one set size. In the later rounds that size often doubles."
      }
     ]
    },
    {
     "t": "h",
     "text": "What stays the same"
    },
    {
     "t": "p",
     "text": "The order of the hands is the same in almost every game. The button moves on by one seat after each hand, and it stays an advantage to act late. Pot odds, patience and a good look at the people around you work everywhere."
    },
    {
     "t": "h",
     "text": "What changes"
    },
    {
     "t": "p",
     "text": "The more cards everybody gets, the better the hand that usually wins. In Hold'em you have one pair of cards to work with. In Omaha you have six, and so does everybody else. That is why one pair wins far fewer pots there."
    },
    {
     "t": "formula",
     "name": "Pairs of cards in your hand",
     "expr": "cards × (cards − 1) / 2",
     "lines": [
      "Hold'em: 2 cards make 1 pair of cards",
      "Pineapple: 3 cards make 3",
      "Omaha: 4 cards make 6"
     ]
    },
    {
     "t": "quiz",
     "q": "Your friend deals four cards to everybody and later puts five in the middle. Which game is it?",
     "options": [
      "Seven-card stud",
      "Five-card draw",
      "Omaha"
     ],
     "answer": 2,
     "why": "Four of your own and five shared cards: that is Omaha. Stud and draw have no shared cards."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "One new game at a time",
     "text": "Play a new game for tiny stakes first. Stay with it for a full round, so that everybody has had every seat once."
    }
   ],
   "check": [
    {
     "q": "Which of these games has no shared cards?",
     "options": [
      "Omaha",
      "Seven-card stud",
      "Short deck"
     ],
     "answer": 1,
     "why": "In stud everybody plays with their own seven cards. Omaha and short deck have five shared cards, like Hold'em."
    },
    {
     "q": "What does dealer's choice mean?",
     "options": [
      "The dealer plays every hand",
      "The dealer gets one more card",
      "The person with the button picks the game"
     ],
     "answer": 2,
     "why": "The button moves on, and with it the right to choose the next game."
    },
    {
     "q": "Why does one pair win less often in Omaha than in Hold'em?",
     "options": [
      "Everybody has six pairs of cards to work with",
      "The deck has more cards",
      "A pair ranks lower there"
     ],
     "answer": 0,
     "why": "Four cards make six pairs of cards. With so many chances, somebody often has more than one pair."
    },
    {
     "q": "Which of these stays the same in almost every poker game?",
     "options": [
      "The number of cards",
      "That acting late is an advantage",
      "The size of the bets"
     ],
     "answer": 1,
     "why": "Whoever acts late has seen what the others do. That helps in every game."
    }
   ]
  },
  {
   "id": "og-omaha",
   "title": "Omaha: use exactly two",
   "summary": "Two of your own cards, three from the table",
   "minutes": 5,
   "goals": [
    "Find your best hand in Omaha",
    "Avoid the three mistakes every Hold'em player makes"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Omaha looks like Hold'em with four cards instead of two. One rule makes it a different game: you use exactly two of your own cards and exactly three from the table."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Four cards each",
       "text": "Everybody gets four cards, face down. Then comes the usual round of betting."
      },
      {
       "title": "Flop, turn and river",
       "text": "Five shared cards with a round of betting after each step, as in Hold'em."
      },
      {
       "title": "Two and three",
       "text": "At the end your hand is two of your four cards and three of the five shared cards. One, three or none of your own is not allowed."
      }
     ]
    },
    {
     "t": "hand",
     "game": "omaha",
     "hero": [
      "Ah",
      "Ks",
      "Kd",
      "7c"
     ],
     "board": [
      "Qh",
      "9h",
      "4h",
      "2h",
      "Kc"
     ],
     "caption": "Four hearts on the table and the ace of hearts in your hand. In Hold'em that is the best flush. Here you would need two hearts of your own, so you have three kings."
    },
    {
     "t": "widget",
     "id": "omaha-five",
     "hero": [
      "Kh",
      "Jc",
      "Td",
      "4s"
     ],
     "board": [
      "7h",
      "7d",
      "7s",
      "Kc",
      "2d"
     ]
    },
    {
     "t": "table",
     "head": [
      "On the table",
      "In your hand",
      "What you have"
     ],
     "rows": [
      [
       "Four hearts",
       "One heart",
       "No flush"
      ],
      [
       "9-8-7-6",
       "One ten, and nothing else that fits",
       "No straight"
      ],
      [
       "Three sevens and a king",
       "One king",
       "Three sevens. A full house takes a pair in your hand"
      ],
      [
       "Two aces and two eights",
       "One ace",
       "Three aces. A full house takes an ace and an eight"
      ]
     ],
     "caption": "Four traps for people who know Hold'em."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Say it to yourself",
     "text": "Two from my hand, three from the table. Say it at every showdown until it comes by itself."
    },
    {
     "t": "quiz",
     "q": "What is your best hand in Omaha?",
     "cards": [
      "As",
      "9s",
      "9d",
      "4c"
     ],
     "board": [
      "Ks",
      "Js",
      "6s",
      "2d",
      "9c"
     ],
     "options": [
      "Three nines",
      "A flush",
      "One pair"
     ],
     "answer": 1,
     "why": "The ace and the nine of spades are two spades of your own, and three more are on the table. That is a flush, and it beats three nines."
    },
    {
     "t": "p",
     "text": "Good hands are common here, since everybody has six pairs of cards. A straight or a small flush can easily be second best. Before you put in a lot of chips, ask what the best possible hand is, and whether somebody could have it."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Show all four cards",
     "text": "At the showdown, put all four cards on the table and move the two that count a little forward. That saves you every argument."
    }
   ],
   "check": [
    {
     "q": "How many of your own cards do you use in Omaha?",
     "options": [
      "At least one",
      "Exactly two",
      "As many as you like"
     ],
     "answer": 1,
     "why": "Always two of your own and three from the table."
    },
    {
     "q": "What do you have in Omaha?",
     "cards": [
      "Ah",
      "Kc",
      "8d",
      "3s"
     ],
     "board": [
      "Qh",
      "Th",
      "7h",
      "5h",
      "2c"
     ],
     "options": [
      "A flush",
      "A straight",
      "Ace high"
     ],
     "answer": 2,
     "why": "You have only one heart of your own, so there is no flush. Nothing pairs up either."
    },
    {
     "q": "What is your best hand in Omaha?",
     "cards": [
      "Jh",
      "Tc",
      "6s",
      "6d"
     ],
     "board": [
      "9d",
      "8s",
      "2c",
      "6h",
      "Kh"
     ],
     "options": [
      "Three sixes",
      "A straight",
      "Two pair"
     ],
     "answer": 0,
     "why": "Your two sixes and the six on the table. The jack and the ten would need a seven or a queen for a straight."
    },
    {
     "q": "The table shows 8-8-8-K-4 and you hold K-Q-J-10. What do you have?",
     "options": [
      "Eights full of kings",
      "Three eights",
      "Two pair"
     ],
     "answer": 1,
     "why": "The full house would use only one card of your own, the king. With two of your own you get three eights with a king and a queen beside them."
    }
   ]
  },
  {
   "id": "og-omaha-hands",
   "title": "Good hands in Omaha",
   "summary": "Four cards that help each other",
   "minutes": 5,
   "goals": [
    "Tell four cards that work together from four that do not",
    "Know why aces are worth less here",
    "Play for the best possible hand"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In Hold'em a pair of aces is far ahead of everything before the flop. In Omaha the gap is small. What counts is how well your four cards work together."
    },
    {
     "t": "table",
     "head": [
      "All-in before the flop",
      "Game",
      "The first hand wins"
     ],
     "rows": [
      [
       "A-A against 8-7 of one suit",
       "Hold'em",
       "77%"
      ],
      [
       "A-A-K-K with two suits against 8-7-6-5 with two suits",
       "Omaha",
       "About 58%"
      ],
      [
       "A-A-8-3 in four suits against J-10-9-8 with two suits",
       "Omaha",
       "About 52%"
      ]
     ],
     "caption": "Computed by the school. The Omaha numbers come from 400,000 dealt boards each."
    },
    {
     "t": "cards",
     "label": "Four cards that help each other",
     "cards": [
      "As",
      "Ks",
      "Qh",
      "Jh"
     ],
     "caption": "Two suits, each with a high card, and every two of these cards can make a straight."
    },
    {
     "t": "list",
     "items": [
      "**Cards close together**, such as J-10-9-8. Every two of them can make a straight.",
      "**An ace with another card of its suit.** It makes the best flush, and the best flush wins the big pots.",
      "**Two cards each of two suits.** That is twice the chance of a flush.",
      "**A high pair with company**, such as K-K-Q-J. A pair on its own has to find a third card of its rank."
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Double-suited",
       "def": "Four cards with two of one suit and two of another."
      },
      {
       "term": "Rundown",
       "def": "Four cards in a row or close to it, such as J-10-9-8."
      }
     ]
    },
    {
     "t": "cards",
     "label": "Four cards in each other's way",
     "cards": [
      "Kd",
      "Ks",
      "Kh",
      "4c"
     ],
     "caption": "Three kings look strong. But you may use only two, and the third one is a card you would love to see on the table."
    },
    {
     "t": "quiz",
     "q": "Which hand would you rather play?",
     "options": [
      "9-9-9-2 in four suits",
      "J-10-9-8 with two suits",
      "K-8-5-2 in four suits"
     ],
     "answer": 1,
     "why": "Every two cards of the rundown can make a straight, and it has two flushes to go for. In the other two, hardly anything fits together."
    },
    {
     "t": "h",
     "text": "Play for the best hand"
    },
    {
     "t": "p",
     "text": "In Hold'em a small flush is usually good. In Omaha somebody often has a bigger one. The same goes for the low end of a straight and for a low set. Play for the nuts: the highest flush, the top of the straight, the highest full house."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Everything looks good",
     "text": "With four cards nearly every hand has something. Most of them still lose money. Throw away hands with a card that fits nothing, above all when many people act after you."
    }
   ],
   "check": [
    {
     "q": "Which four cards work together best?",
     "options": [
      "A-9-6-2 in four suits",
      "K-K-K-7",
      "A-K-Q-J with two suits"
     ],
     "answer": 2,
     "why": "All four cards make straights with each other, and two suits give two chances for a flush, one of them with the ace."
    },
    {
     "q": "You hold the 7 and the 6 of hearts, and the flop has three hearts. What is the danger?",
     "options": [
      "You need one more heart of your own",
      "Somebody may have a higher flush",
      "None, a flush always wins"
     ],
     "answer": 1,
     "why": "You do have a flush. With four cards each, another player with two higher hearts is nothing unusual."
    },
    {
     "q": "Why are three cards of the same rank bad in Omaha?",
     "options": [
      "You may use only two, and one of the cards you need is gone",
      "It is against the rules",
      "They cannot make a full house"
     ],
     "answer": 0,
     "why": "The third card cannot play, and it is no longer in the deck to help you."
    },
    {
     "q": "A-A with two loose cards is all-in against J-10-9-8 with two suits. How often do the aces win?",
     "options": [
      "About 9 times in 10",
      "About 7 times in 10",
      "About 5 times in 10"
     ],
     "answer": 2,
     "why": "About 52%. The four cards in a row have many ways to make a straight, a flush or two pair."
    }
   ]
  },
  {
   "id": "og-pot-limit",
   "title": "The biggest raise in pot-limit",
   "summary": "Call first, then raise by the pot",
   "minutes": 4,
   "goals": [
    "Work out the biggest raise in pot-limit",
    "Know how fast such a pot grows"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Omaha is usually played pot-limit. You may bet as much as there is in the pot. For a raise there is one detail that people get wrong: your own call counts first."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Call in your head",
       "text": "Add the chips you need for a call to the pot."
      },
      {
       "title": "Look at the pot now",
       "text": "That is how much you may raise by."
      },
      {
       "title": "Add both",
       "text": "Your call and that raise together are the most you can put in."
      }
     ]
    },
    {
     "t": "formula",
     "name": "The biggest raise",
     "expr": "3 × the bet + the pot before it",
     "lines": [
      "The pot is 20 and somebody bets 10",
      "You call 10. Now 20 + 10 + 10 = 40 is in the middle",
      "You raise by 40, so you put in 10 + 40 = 50",
      "The quick way: 3 × 10 + 20 = 50"
     ]
    },
    {
     "t": "widget",
     "id": "pot-limit",
     "pot": 12,
     "bet": 8
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Before the flop",
     "text": "The blinds are 1 and 2. The big blind is the bet, and the small blind is the pot before it: 3 × 2 + 1 = 7. So the biggest first raise is to 7, which is 3.5 big blinds."
    },
    {
     "t": "quiz",
     "q": "The pot is 30 and nobody has bet. How much may you bet?",
     "options": [
      "30",
      "60",
      "All your chips"
     ],
     "answer": 0,
     "why": "Without a bet there is nothing to call. The pot itself is the limit."
    },
    {
     "t": "h",
     "text": "Small steps, big pots"
    },
    {
     "t": "p",
     "text": "You cannot put a hundred big blinds in with one move before the flop. Still, the pot grows fast: when somebody bets the full pot and one player calls, it is three times as big as before."
    },
    {
     "t": "table",
     "head": [
      "Street",
      "Bet",
      "Pot after the call"
     ],
     "rows": [
      [
       "Flop",
       "7",
       "21"
      ],
      [
       "Turn",
       "21",
       "63"
      ],
      [
       "River",
       "63",
       "189"
      ]
     ],
     "caption": "A pot of 7 with a full bet and one call on every street. Each of the two puts in 7 + 21 + 63 = 91."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Just say pot",
     "text": "You can say that you bet or raise the pot. Then somebody works it out for you, and nobody has to guess."
    }
   ],
   "check": [
    {
     "q": "The pot is 10 and a friend bets 5. What is the most you can put in?",
     "options": [
      "15",
      "20",
      "25"
     ],
     "answer": 2,
     "why": "3 × 5 + 10 = 25. You call 5, then 20 is in the middle, and you raise by 20."
    },
    {
     "q": "The pot is 40 and somebody bets 40. What is the most you can put in?",
     "options": [
      "160",
      "120",
      "80"
     ],
     "answer": 0,
     "why": "3 × 40 + 40 = 160. After your call 120 is in the middle, and you may raise by that much."
    },
    {
     "q": "What counts as the pot when you want to raise?",
     "options": [
      "Only what was there before the bet",
      "Everything in the middle, with the bet and your own call",
      "Only the bet you face"
     ],
     "answer": 1,
     "why": "The bet is already in the middle, and your call goes in before the raise."
    },
    {
     "q": "The blinds are 2 and 4. How big is the biggest first raise?",
     "options": [
      "To 8",
      "To 12",
      "To 14"
     ],
     "answer": 2,
     "why": "3 × 4 + 2 = 14, again 3.5 big blinds."
    }
   ]
  },
  {
   "id": "og-hi-lo",
   "title": "Omaha hi-lo: two winners",
   "summary": "Half for the best hand, half for the best low",
   "minutes": 6,
   "goals": [
    "Tell whether a low is possible, and which one wins",
    "Work out who gets which part of the pot"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In this version the pot is cut in half. One half goes to the best hand, the other to the best low hand. The aim is to win both."
    },
    {
     "t": "p",
     "text": "A low is five cards of different ranks, none higher than an eight. The ace is the lowest card. Straights and flushes do not hurt, so 5-4-3-2-A is the best low there is. As always in Omaha, you use two of your own cards and three from the table."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Read it from the top",
       "text": "Name a low from its highest card down. 7-5-4-2-A is a seven-five."
      },
      {
       "title": "The lower top card wins",
       "text": "7-6-5-4-3 beats 8-4-3-2-A, because a seven is lower than an eight."
      },
      {
       "title": "Equal? Take the next card",
       "text": "7-5-4-2-A beats 7-6-3-2-A, because a five is lower than a six."
      }
     ]
    },
    {
     "t": "hand",
     "game": "omaha",
     "hero": [
      "Ac",
      "2d",
      "Kc",
      "Kh"
     ],
     "board": [
      "8c",
      "5c",
      "3h",
      "Kd",
      "9s"
     ],
     "caption": "Your high hand is three kings. For the low you use the ace and the two instead: 8-5-3-2-A. You may take different cards for each half."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Is a low possible?",
     "text": "The table needs three different ranks from ace to eight. That happens in about 60% of all hands. If it does not, the best hand wins the whole pot."
    },
    {
     "t": "quiz",
     "q": "What is your low?",
     "cards": [
      "As",
      "3s",
      "Jd",
      "Jh"
     ],
     "board": [
      "7d",
      "6c",
      "2h",
      "Jc",
      "Qs"
     ],
     "options": [
      "7-6-3-2-A",
      "6-3-2-A",
      "You have no low"
     ],
     "answer": 0,
     "why": "The ace and the three from your hand, the seven, the six and the two from the table. A low always has five cards."
    },
    {
     "t": "table",
     "head": [
      "What happens in a pot of 100",
      "You get"
     ],
     "rows": [
      [
       "You have the best hand and the best low",
       "100"
      ],
      [
       "You have the best hand, and no low is possible",
       "100"
      ],
      [
       "You have only the best low",
       "50"
      ],
      [
       "You share the best low with one other player",
       "25"
      ]
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Hi-lo",
       "def": "A game in which the best hand and the best low hand share the pot."
      },
      {
       "term": "Scoop",
       "def": "To win both halves of the pot."
      },
      {
       "term": "Quartered",
       "def": "To share one half with another player, so that only a quarter is yours."
      }
     ]
    },
    {
     "t": "p",
     "text": "A quarter is often a loss. Three people put in 40 each, so the pot is 120. A quarter of it is 30. You paid 40 and get 30 back, although you had the best low."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Cards that win both ways",
     "text": "Look for an ace with a two or a three, and for cards beside them that can win the high half. An ace and a two of one suit with two high cards is a good start. Four middle cards such as 9-8-7-6 seldom win either half."
    }
   ],
   "check": [
    {
     "q": "Which low wins?",
     "options": [
      "8-4-3-2-A",
      "They share it",
      "7-6-5-4-2"
     ],
     "answer": 2,
     "why": "Compare the highest card first. A seven is lower than an eight."
    },
    {
     "q": "The table shows K-Q-9-7-2. Is a low possible?",
     "options": [
      "Yes, with two low cards in your hand",
      "No"
     ],
     "answer": 1,
     "why": "You need three cards from ace to eight on the table. Here there are only two, the seven and the two."
    },
    {
     "q": "You end up with 5-4-3-2-A. What is it in Omaha hi-lo?",
     "options": [
      "The best low, and a straight for the high half",
      "Only a straight",
      "Nothing, because a straight ruins a low"
     ],
     "answer": 0,
     "why": "Straights do not count against a low, so the same five cards can win both halves."
    },
    {
     "q": "Two players share the best low, and a third one wins the high half. The pot is 200. What does each of the two get?",
     "options": [
      "100",
      "50",
      "25"
     ],
     "answer": 1,
     "why": "The low half is 100, and two players share it."
    }
   ]
  },
  {
   "id": "og-short-deck",
   "title": "Short deck: 36 cards",
   "summary": "Hold'em without the low cards",
   "minutes": 5,
   "goals": [
    "Name the two rules that change",
    "Adjust your odds to a smaller deck"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Take out all twos, threes, fours and fives, and play Hold'em with the 36 cards that are left. Strong hands come more often, and the odds you learned have to change with them."
    },
    {
     "t": "table",
     "head": [
      "What changes",
      "Hold'em",
      "Short deck"
     ],
     "rows": [
      [
       "Cards in the deck",
       "52",
       "36"
      ],
      [
       "Flush against full house",
       "The full house wins",
       "The flush wins"
      ],
      [
       "The lowest straight",
       "5-4-3-2-A",
       "9-8-7-6-A"
      ],
      [
       "You are dealt a pair",
       "5.9%",
       "8.6%"
      ],
      [
       "You are dealt two aces",
       "0.5%",
       "1.0%"
      ]
     ]
    },
    {
     "t": "p",
     "text": "A flush beats a full house here, because it is harder to get: each suit has only nine cards instead of thirteen. Some groups also let three of a kind beat a straight. Agree on that before the first hand."
    },
    {
     "t": "showdown",
     "game": "short",
     "board": [
      "Qh",
      "8h",
      "6h",
      "Kd",
      "Ks"
     ],
     "players": [
      {
       "name": "You",
       "cards": [
        "Ah",
        "Th"
       ]
      },
      {
       "name": "Your friend",
       "cards": [
        "Kh",
        "Qs"
       ]
      }
     ],
     "winner": "You",
     "caption": "A flush against a full house. In Hold'em your friend would win this pot. Here it is yours."
    },
    {
     "t": "quiz",
     "q": "You hold A-9 and the table shows 8-7-6-K-Q. What do you have in short deck?",
     "options": [
      "Ace high",
      "A straight",
      "One pair"
     ],
     "answer": 1,
     "why": "The ace also counts below the six. A-6-7-8-9 is the lowest straight."
    },
    {
     "t": "table",
     "head": [
      "Two cards to come",
      "Hold'em",
      "Short deck"
     ],
     "rows": [
      [
       "Straight draw, open on both ends",
       "31.5%",
       "45.6%"
      ],
      [
       "Flush draw",
       "35.0%",
       "30.1%"
      ]
     ],
     "caption": "The straight draw has 8 outs in both games. The flush draw has 9 outs in Hold'em and only 5 in short deck."
    },
    {
     "t": "p",
     "text": "The quick rule of 2 and 4 is too low here, because fewer cards are unseen. In short deck count about **3% per out** for one card and about **6% per out** for two. With 8 outs that gives 48%, close to the real 45.6%."
    },
    {
     "t": "table",
     "head": [
      "All-in before the flop",
      "Hold'em",
      "Short deck"
     ],
     "rows": [
      [
       "A-A against K-K",
       "81.3%",
       "74.3%"
      ],
      [
       "A-A against J-10 of one suit",
       "78.3%",
       "62.5%"
      ],
      [
       "A-K against Q-Q",
       "42.8%",
       "51.5%"
      ],
      [
       "A-K against 10-10",
       "42.7%",
       "49.2%"
      ]
     ],
     "caption": "How often the first hand wins, computed by the school."
    },
    {
     "t": "p",
     "text": "The hands come closer together. Cards in a row gain, and a big pair loses part of its lead. So see more flops with high cards that fit together, and do not fall in love with one pair."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Antes instead of blinds",
     "text": "Short deck is often played without blinds. Everybody pays an ante, and the button pays one more. There is something to win in every pot from the start."
    }
   ],
   "check": [
    {
     "q": "What wins in short deck?",
     "options": [
      "A full house against a flush",
      "A flush against a full house",
      "They share the pot"
     ],
     "answer": 1,
     "why": "With nine cards in each suit a flush is harder to get, so it ranks higher."
    },
    {
     "q": "You have two spades and two more are on the flop. How many outs to the flush do you have in short deck?",
     "options": [
      "5",
      "7",
      "9"
     ],
     "answer": 0,
     "why": "Each suit has nine cards. You see four of them, so five are left."
    },
    {
     "q": "What is the lowest straight in short deck?",
     "options": [
      "5-4-3-2-A",
      "10-9-8-7-6",
      "9-8-7-6-A"
     ],
     "answer": 2,
     "why": "The low cards are gone, so the ace steps in below the six."
    },
    {
     "q": "A-K against a pair of queens, all-in before the flop. What is different in short deck?",
     "options": [
      "A-K becomes a small favorite",
      "The queens win much more often",
      "Nothing"
     ],
     "answer": 0,
     "why": "In Hold'em the queens are ahead. With fewer low cards in the deck, an ace or a king comes more often, and straights do too."
    }
   ]
  },
  {
   "id": "og-draw",
   "title": "Five-card draw",
   "summary": "Keep the good ones, swap the rest",
   "minutes": 5,
   "goals": [
    "Know which cards to keep",
    "Read what others have from the cards they take"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "This is the poker of old films: five cards in your hand and nothing on the table. You see no cards of the others. But you do see how many they throw away."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Pay and deal",
       "text": "Everybody pays an ante, or two players pay blinds. Each player gets five cards, face down."
      },
      {
       "title": "First bets",
       "text": "One round of betting, as you know it."
      },
      {
       "title": "The draw",
       "text": "In turn, everybody throws away up to three cards and gets as many new ones. You may also keep all five."
      },
      {
       "title": "Last bets",
       "text": "One more round of betting. Then the best five cards win."
      }
     ]
    },
    {
     "t": "p",
     "text": "Half of all dealt hands do not even have a pair. Only about 1 in 5 has a pair of jacks or better. When several people are still to act, take that as the least you want to start with."
    },
    {
     "t": "table",
     "head": [
      "You hold",
      "You throw away",
      "It gets better"
     ],
     "rows": [
      [
       "One pair",
       "3 cards",
       "28.7%"
      ],
      [
       "Two pair",
       "1 card",
       "8.5%"
      ],
      [
       "Three of a kind",
       "2 cards",
       "10.4%"
      ],
      [
       "Four cards of one suit",
       "1 card",
       "19.1%, to a flush"
      ],
      [
       "Four in a row, open on both ends",
       "1 card",
       "17.0%, to a straight"
      ],
      [
       "Four to a straight with a gap",
       "1 card",
       "8.5%, to a straight"
      ]
     ]
    },
    {
     "t": "widget",
     "id": "draw-five",
     "cards": [
      "Jh",
      "Jc",
      "Ad",
      "7s",
      "3c"
     ]
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Keep the ace beside your pair?",
     "text": "With a pair and an ace you improve 25.9% of the time, and with the pair alone 28.7%. In return your two pair is higher, and people may think you have three of a kind. Do it now and then, so that nobody can be sure."
    },
    {
     "t": "h",
     "text": "Read the draw"
    },
    {
     "t": "list",
     "items": [
      "**Three new cards:** most likely one pair.",
      "**Two:** three of a kind, or a pair with a high card beside it.",
      "**One:** two pair, or four cards to a straight or a flush.",
      "**None:** a finished hand, or a bold bluff."
     ]
    },
    {
     "t": "quiz",
     "q": "A friend raises, takes one card and bets again. You have a pair of aces. What is their most likely hand?",
     "options": [
      "One pair",
      "Two pair, or a draw that may have come in",
      "Nothing at all"
     ],
     "answer": 1,
     "why": "People with one pair take three cards. One card means two pair or a draw, and two pair already beats your aces."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Act late",
     "text": "Whoever acts after the others sees how many cards they take before choosing. That is the best information this game has."
    }
   ],
   "check": [
    {
     "q": "You have 9-9-K-6-2. What do you throw away?",
     "options": [
      "The 6 and the 2",
      "The K, the 6 and the 2",
      "Only the 2"
     ],
     "answer": 1,
     "why": "Keep the pair and take three new cards. That improves your hand 28.7% of the time."
    },
    {
     "q": "You have Q-Q-5-5-8 and take one card. How often do you get a full house?",
     "options": [
      "About 1 time in 12",
      "About 1 time in 4",
      "About 1 time in 2"
     ],
     "answer": 0,
     "why": "Four of the 47 cards you have not seen help: two queens and two fives. That is 8.5%."
    },
    {
     "q": "What do you throw away?",
     "cards": [
      "Ah",
      "Jh",
      "8h",
      "4h",
      "9c"
     ],
     "options": [
      "The four and the nine",
      "Everything but the ace",
      "The nine of clubs"
     ],
     "answer": 2,
     "why": "You have four hearts. One new card makes the flush 19.1% of the time."
    },
    {
     "q": "Somebody keeps all five cards. What does that usually mean?",
     "options": [
      "One pair",
      "Two pair",
      "A straight, a flush or better"
     ],
     "answer": 2,
     "why": "With one or two pair a player would swap something. Keeping all five says that the hand is finished, or that it is a bluff."
    }
   ]
  },
  {
   "id": "og-stud",
   "title": "Seven-card stud",
   "summary": "Look at every card on the table",
   "minutes": 6,
   "goals": [
    "Follow a hand of stud from the ante to the last card",
    "Use the cards you can see to change your odds"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "For a long time stud was the main game in American card rooms. Nothing is shared. Instead you see some cards of every player, and remembering them is half the game."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Ante",
       "text": "Everybody pays a small amount."
      },
      {
       "title": "Three cards",
       "text": "Two face down, one face up. The lowest up card has to open with a small bet, the bring-in. If two are equal, clubs count as lowest, then diamonds, hearts and spades."
      },
      {
       "title": "Three more, face up",
       "text": "One at a time, with a round of betting after each. From now on the best hand on the table starts."
      },
      {
       "title": "The seventh card",
       "text": "It comes face down, followed by the last round of betting."
      },
      {
       "title": "Showdown",
       "text": "The best five of your seven cards win."
      }
     ]
    },
    {
     "t": "cards",
     "label": "What you see of another player",
     "cards": [
      "Qh",
      "Qd",
      "8s",
      "3c"
     ],
     "caption": "Four up cards at the end, and three more you cannot see. The pair of queens is certain. Is there a third one?"
    },
    {
     "t": "p",
     "text": "Stud is usually played with fixed limits: one size for the first two rounds, and twice that size from the fifth card on. In a game of 2 and 4, every bet and raise is 2 at first and 4 later."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Bring-in",
       "def": "The small bet that one player has to make to open a hand of stud."
      },
      {
       "term": "Dead cards",
       "def": "Cards you need that cannot come any more, because you have already seen them."
      }
     ]
    },
    {
     "t": "p",
     "text": "Look at the up cards of the others before you stay for a flush or a straight. Players who fold turn their cards over, so remember them. Every card you need that lies on the table is a card you will not get."
    },
    {
     "t": "widget",
     "id": "dead-cards",
     "at": "3",
     "seen": 7,
     "suit": 2
    },
    {
     "t": "table",
     "head": [
      "Hearts among 7 other up cards",
      "You make the flush"
     ],
     "rows": [
      [
       "None",
       "23.6%"
      ],
      [
       "Two",
       "15.8%"
      ],
      [
       "Four",
       "9.1%"
      ]
     ],
     "caption": "You start with three hearts, and four more cards are still to come."
    },
    {
     "t": "list",
     "items": [
      "**Three of a kind** is rare and very strong.",
      "**A high pair** is best when both cards are hidden.",
      "**Three of one suit or three in a row** are good as long as few of the cards you need are gone."
     ]
    },
    {
     "t": "quiz",
     "q": "You start with three spades. Four more spades lie in front of the others. What now?",
     "options": [
      "Play on, a flush draw is a flush draw",
      "Fold more often, because many of your cards are gone",
      "Raise, so that nobody notices"
     ],
     "answer": 1,
     "why": "Ten spades could have helped you, and four of them are gone. Your chance is less than half of what it looked like."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "If the deck runs out",
     "text": "With eight players there may not be enough cards for everybody. Then one last card is dealt face up in the middle, and everybody shares it."
    }
   ],
   "check": [
    {
     "q": "Who has to open the betting after the first three cards?",
     "options": [
      "The player left of the dealer",
      "The player with the lowest up card",
      "The player with the highest up card"
     ],
     "answer": 1,
     "why": "The lowest up card pays the bring-in. The suit decides when two are equal."
    },
    {
     "q": "How many cards of each player are face down at the end?",
     "options": [
      "Two",
      "Three",
      "Four"
     ],
     "answer": 1,
     "why": "Two at the start and the seventh card."
    },
    {
     "q": "You start with three hearts, and none of the seven other up cards is a heart. What does that mean?",
     "options": [
      "Your chance of a flush went up",
      "Your chance of a flush went down",
      "Nothing changes"
     ],
     "answer": 0,
     "why": "All ten other hearts are still among the cards you have not seen."
    },
    {
     "q": "Who acts first from the fourth card on?",
     "options": [
      "The dealer",
      "The player who raised last",
      "The best hand on the table"
     ],
     "answer": 2,
     "why": "The up cards decide it again in every round."
    }
   ]
  },
  {
   "id": "og-lowball",
   "title": "The lowest hand wins",
   "summary": "Razz and other upside-down games",
   "minutes": 5,
   "goals": [
    "Find the best low in seven cards",
    "Compare two low hands"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In some games everything is turned around, and the lowest hand takes the pot. It sounds easy, until your last card pairs your ace."
    },
    {
     "t": "p",
     "text": "The best known of them is **razz**. You deal it like seven-card stud, but you want the five lowest of your seven cards. Aces are low. Straights and flushes do not matter, so 5-4-3-2-A is the best hand of all."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Pairs are bad",
       "text": "Five different ranks beat every hand with a pair in it."
      },
      {
       "title": "Read from the highest card",
       "text": "8-6-4-2-A is an eight-six. The lower the highest card, the better."
      },
      {
       "title": "Then the next one",
       "text": "8-5-4-3-2 beats 8-6-3-2-A, because a five is lower than a six."
      }
     ]
    },
    {
     "t": "widget",
     "id": "low-five",
     "cards": [
      "Kd",
      "8c",
      "5s",
      "5h",
      "3d",
      "2s",
      "Ac"
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Lowball",
       "def": "A poker game in which the lowest hand wins."
      },
      {
       "term": "Razz",
       "def": "Seven-card stud in which the lowest five cards win."
      }
     ]
    },
    {
     "t": "quiz",
     "q": "Which hand wins in razz?",
     "options": [
      "9-4-3-2-A",
      "8-7-6-5-4",
      "K-K-3-2-A"
     ],
     "answer": 1,
     "why": "Compare the highest cards first: an eight is lower than a nine. The straight does no harm in razz."
    },
    {
     "t": "h",
     "text": "What to start with"
    },
    {
     "t": "p",
     "text": "Start with three different cards of eight or lower. Then look around. It is good for you when the others show cards of **your** ranks, because then you will not pair them so easily. It is bad when they show the low cards that you still need."
    },
    {
     "t": "p",
     "text": "In razz the **highest** up card has to open with the bring-in, and from the fourth card on the lowest hand on the table starts. Everybody sees four of your seven cards, so when you show a king and somebody shows 7-5-3, let it go early."
    },
    {
     "t": "table",
     "head": [
      "Game",
      "Cards",
      "The best hand"
     ],
     "rows": [
      [
       "Razz",
       "7, as in stud",
       "5-4-3-2-A"
      ],
      [
       "Deuce-to-seven triple draw",
       "5, with three draws",
       "7-5-4-3-2"
      ],
      [
       "Badugi",
       "4, with three draws",
       "A-2-3-4 in four suits"
      ]
     ],
     "caption": "In deuce-to-seven aces are high, and straights and flushes do count. So 6-5-4-3-2 is a straight there, and 7-5-4-3-2 is the best hand."
    }
   ],
   "check": [
    {
     "q": "What is the best hand in razz?",
     "options": [
      "6-5-4-3-2",
      "5-4-3-2-A",
      "A royal flush"
     ],
     "answer": 1,
     "why": "The ace is low, and the straight does not matter."
    },
    {
     "q": "Which hand is better in razz?",
     "options": [
      "8-7-3-2-A",
      "8-6-5-3-2",
      "They are equal"
     ],
     "answer": 1,
     "why": "Both have an eight on top. The next card decides, and a six is lower than a seven."
    },
    {
     "q": "Your seven cards are Q-9-7-4-4-3-A. What is your best low?",
     "options": [
      "7-4-4-3-A",
      "Q-9-7-4-3",
      "9-7-4-3-A"
     ],
     "answer": 2,
     "why": "The five lowest different ranks are 9, 7, 4, 3 and the ace. The second four would be a pair."
    },
    {
     "q": "Who opens the betting in razz?",
     "options": [
      "The player with the highest up card",
      "The button",
      "The player with the lowest up card"
     ],
     "answer": 0,
     "why": "It is the other way round than in stud: a high card is bad here, so it pays the bring-in."
    }
   ]
  },
  {
   "id": "og-your-night",
   "title": "Run a dealer's choice night",
   "summary": "Agree on the rules, then let the button decide",
   "minutes": 5,
   "goals": [
    "Set up an evening with several games",
    "Know the popular twists on Hold'em"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You know the games now. A good evening of dealer's choice also needs a few agreements before the first card, so that nobody argues about a rule with a big pot in the middle."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Make a list",
       "text": "Agree on five or six games that everybody has tried. Keep the rule cards of this school open on a phone."
      },
      {
       "title": "One round for each choice",
       "text": "Whoever has the button chooses, and you play that game until everybody has had every seat once."
      },
      {
       "title": "Fix the limits",
       "text": "Agree on blinds, antes and the biggest bet for each game. No-limit and pot-limit can cost far more than fixed limit with the same blinds."
      },
      {
       "title": "Say the twist out loud",
       "text": "Before the cards, the dealer repeats the rule people forget: exactly two in Omaha, a flush over a full house in short deck."
      }
     ]
    },
    {
     "t": "h",
     "text": "Twists on Hold'em"
    },
    {
     "t": "list",
     "items": [
      "**Pineapple:** three cards each, and one goes away before the flop. In Crazy Pineapple it goes after the betting on the flop.",
      "**Bomb pot:** everybody pays the same amount and you start on the flop. With two boards, each is worth half the pot.",
      "**Straddle:** the player after the big blind pays twice the big blind before the deal and then acts last before the flop. The stakes of that hand double.",
      "**Seven-deuce game:** whoever wins a pot with 7-2 gets a small bonus from everybody.",
      "**Run it twice:** two players are all-in, and the rest of the board is dealt twice, each time for half the pot."
     ]
    },
    {
     "t": "p",
     "text": "Running it twice does not change your average. If you win 35% of the time, you still get 35% of the pot on average. You just leave with everything or with nothing less often."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "A joker mixes up the odds",
     "text": "Some families play with a joker that can be any card. In a deck with one joker there are 137,280 hands with three of a kind and only 123,552 with two pair. The better hand comes more often than the weaker one. It is fun, and best kept for tiny stakes."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Straddle",
       "def": "A voluntary third blind, usually twice the big blind, paid before the cards are dealt."
      },
      {
       "term": "Bomb pot",
       "def": "A hand in which everybody pays the same amount and the betting starts on the flop."
      }
     ]
    },
    {
     "t": "quiz",
     "q": "Why play a full round of each game?",
     "options": [
      "So that the deck lasts longer",
      "So that everybody has every seat once",
      "Because the rules of poker ask for it"
     ],
     "answer": 1,
     "why": "Acting late is an advantage in every game. After a full round everybody has had it once."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "How many can play",
     "text": "Hold'em and Omaha work with up to ten people, seven-card stud with seven, five-card draw with six. With more, the deck runs out."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Keep it small",
     "text": "New games cost money while you learn them. Halve your usual stakes for the first evening, and decide before you start how much the night may cost you."
    }
   ],
   "check": [
    {
     "q": "What should you agree on before the first hand?",
     "options": [
      "The games and the limits for each of them",
      "Who gets the last pot",
      "Nothing, questions come up by themselves"
     ],
     "answer": 0,
     "why": "A rule is easy to agree on before the cards are dealt, and hard with a pot in the middle."
    },
    {
     "q": "What does running it twice change?",
     "options": [
      "Your average result",
      "Who has the better hand",
      "How often you win or lose everything"
     ],
     "answer": 2,
     "why": "The average stays the same. Two boards make it more likely that the pot is shared."
    },
    {
     "q": "In Crazy Pineapple, when does the third card go away?",
     "options": [
      "Before the flop",
      "After the betting on the flop",
      "On the river"
     ],
     "answer": 1,
     "why": "In plain Pineapple it goes before the flop. In the crazy version you see the flop with three cards."
    },
    {
     "q": "Nine friends want to play five-card draw. What is the problem?",
     "options": [
      "Forty-five cards are gone before the first swap",
      "Draw needs a joker",
      "Nothing"
     ],
     "answer": 0,
     "why": "Nine times five is 45, so only 7 cards are left for swapping. Six players are the comfortable limit."
    }
   ]
  }
 ],
 "spots": []
});
