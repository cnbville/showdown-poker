// Course 2: Your first home game
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "first-home-game",
 "title": "Your first home game",
 "level": "Beginner",
 "tagline": "Rules, manners, money and hosting",
 "about": "Get ready for a real evening with friends. You will know the betting rules, handle side pots, set a budget you can afford, follow a simple plan and be able to host a cash game yourself.",
 "lessons": [
  {
   "id": "home-bets-in-big-blinds",
   "title": "Bets in big blinds",
   "summary": "One unit for every stack, bet and raise",
   "minutes": 6,
   "goals": [
    "Turn any number of chips into big blinds",
    "Work out the smallest legal raise",
    "Announce a bet so that nobody has to guess"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A raise to 6 chips is large in one game and tiny in the next. Count in big blinds and a size means the same at every table, whatever the chips are worth."
    },
    {
     "t": "p",
     "text": "Divide the chips by the big blind. The result is written in **bb**. From here on the school counts most stacks, bets and pots this way, and the decision cards always do. Your **stack** is all the chips you have in front of you. How deep it is means how many big blinds it holds. Blinds are written as a pair: blinds of **1/2** are a small blind of 1 and a big blind of 2."
    },
    {
     "t": "formula",
     "name": "Chips to big blinds",
     "expr": "chips / big blind = bb",
     "lines": [
      "Blinds 1/2, a stack of 200 chips: 200 / 2 = 100bb",
      "Blinds 1/2, a raise to 6 chips: 6 / 2 = 3bb",
      "Blinds 5/10, a stack of 750 chips: 750 / 10 = 75bb"
     ]
    },
    {
     "t": "quiz",
     "q": "The blinds are 5/10 and you have 350 chips. How deep is your stack?",
     "options": [
      "70bb",
      "350bb",
      "35bb"
     ],
     "answer": 2,
     "why": "Divide by the big blind: 350 / 10 = 35bb. Dividing by the small blind gives 70, which is double the real number."
    },
    {
     "t": "h",
     "text": "Three size rules"
    },
    {
     "t": "list",
     "items": [
      "**Smallest bet:** 1bb.",
      "**Smallest raise:** it adds at least as much as the last bet or raise added.",
      "**Largest bet:** every chip in front of you. That is what no-limit means. If your whole stack is less than the minimum, you may still put it all in."
     ]
    },
    {
     "t": "table",
     "head": [
      "What just happened",
      "It added",
      "Smallest raise now"
     ],
     "rows": [
      [
       "The big blind, 1bb",
       "1bb",
       "to 2bb"
      ],
      [
       "Raise to 3bb",
       "2bb",
       "to 5bb"
      ],
      [
       "Raise again to 9bb",
       "6bb",
       "to 15bb"
      ],
      [
       "Bet of 4bb on the flop",
       "4bb",
       "to 8bb"
      ]
     ],
     "caption": "Take the bet you face and add what the last bet or raise added. The first three rows are one hand before the flop."
    },
    {
     "t": "quiz",
     "q": "On the flop one player bets 6bb and the next raises to 15bb. What is the smallest raise you can make now?",
     "options": [
      "To 21bb",
      "To 24bb",
      "To 30bb",
      "To 16bb"
     ],
     "answer": 1,
     "why": "The raise from 6bb to 15bb added 9bb. You must add at least 9bb as well, so 15 + 9 = 24bb."
    },
    {
     "t": "h",
     "text": "Speak first, then move chips"
    },
    {
     "t": "p",
     "text": "Say \"call\", \"bet 4\" or \"raise to 9\" before your hand touches the chips. Once you have said it in turn, it counts. **Raise to 9** names the total you will have in for this round, and that is the clearest way to say it."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "bb",
       "def": "Short for big blind: a chip amount divided by the big blind, so stacks and bets can be compared between games."
      },
      {
       "term": "Minimum raise",
       "def": "The smallest legal raise. It adds at least as much as the last bet or raise in this round added."
      },
      {
       "term": "String bet",
       "def": "Moving chips forward in two or more motions without having announced the amount. Only the first motion counts."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "One large chip without a word",
     "text": "The blinds are 1/2 and a friend bets 10. You put in a single 25 chip and say nothing. That counts as a **call**, and you get 15 back. If you wanted to raise, say \"raise to 25\" first."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "\"I call... and raise\"",
     "text": "The first word stands, so this is a call. The extra words also show everybody how much you like your hand. Decide first, then say one thing."
    }
   ],
   "check": [
    {
     "q": "The blinds are 2/4 and you have 300 chips. What is your stack in big blinds?",
     "options": [
      "150bb",
      "75bb",
      "50bb",
      "300bb"
     ],
     "answer": 1,
     "why": "300 / 4 = 75bb. Only the big blind counts in this sum."
    },
    {
     "q": "Before the flop UTG raises to 2.5bb. What is the smallest raise the next player can make?",
     "options": [
      "To 3.5bb",
      "To 5bb",
      "To 7.5bb",
      "To 4bb"
     ],
     "answer": 3,
     "why": "The raise went from 1bb to 2.5bb, so it added 1.5bb. The next raise adds at least 1.5bb: 2.5 + 1.5 = 4bb. Doubling the bet is legal, but it is more than the minimum."
    },
    {
     "q": "Someone bets 5bb. You say \"call\", then see your cards again and want to raise. What happens?",
     "options": [
      "Your call stands",
      "You may raise until the next player acts",
      "You may raise if you add at least 5bb"
     ],
     "answer": 0,
     "why": "The first thing you say in turn is your action. In this round you get another chance to raise only if someone raises after you."
    },
    {
     "q": "Nobody has bet on the flop. The pot is 10bb and you have 30bb left. What is the most you can bet?",
     "options": [
      "10bb",
      "20bb",
      "30bb",
      "15bb"
     ],
     "answer": 2,
     "why": "In no-limit you can bet everything in front of you, 30bb here. The size of the pot sets no limit."
    }
   ]
  },
  {
   "id": "home-side-pots",
   "title": "All-in and side pots",
   "summary": "Who can win which chips",
   "minutes": 6,
   "goals": [
    "Split the chips into a main pot and side pots",
    "Know the most you can win or lose in a hand",
    "Award each pot to the right player"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You have 20bb left and love your hand, but the bet in front of you is 80bb. You can still call with your 20bb and stay until the end. This is how the chips get divided."
    },
    {
     "t": "p",
     "text": "Two rules cover everything. First, you play only with the chips you had in front of you when the hand began. A player with more chips cannot force you out by betting more than you have. Second, from each opponent you can win at most as much as you put in yourself."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "All-in",
       "def": "Having put every chip in front of you into the pot. You keep your cards until the showdown and make no more decisions."
      },
      {
       "term": "Main pot",
       "def": "The chips that every player still in the hand has matched. The shortest all-in player can win only this pot."
      },
      {
       "term": "Side pot",
       "def": "A separate pot for chips the shortest stack could not match. Only the players who paid into it can win it."
      },
      {
       "term": "Effective stack",
       "def": "The smaller of two players' stacks. It is the most either of them can lose to the other in one hand."
      }
     ]
    },
    {
     "t": "h",
     "text": "Split the chips in four steps"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Match the shortest stack",
       "text": "Take that amount from every player who is still in, and up to the same amount from anyone who put chips in and then folded. This is the main pot."
      },
      {
       "title": "Match the next stack",
       "text": "From what is left, take the next shortest player's chips and the same amount from everyone who can still pay it. This is the side pot. Repeat if there are more stacks."
      },
      {
       "title": "Give back the rest",
       "text": "Chips that no opponent matched return to their owner. Nobody can win them."
      },
      {
       "title": "Award the side pot first",
       "text": "Compare the hands of the players in the side pot, then compare everybody for the main pot."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Player and stack",
      "Main pot",
      "Side pot",
      "Returned"
     ],
     "rows": [
      [
       "Kim, 20bb",
       "20bb",
       "0",
       "0"
      ],
      [
       "Jay, 50bb",
       "20bb",
       "30bb",
       "0"
      ],
      [
       "Alex, 80bb",
       "20bb",
       "30bb",
       "30bb"
      ],
      [
       "Total",
       "60bb",
       "60bb",
       "30bb"
      ]
     ],
     "caption": "Kim, Jay and Alex are all-in before the flop. They sat on the button and in the two blinds, so no folded player has chips in the pot."
    },
    {
     "t": "showdown",
     "board": [
      "Ts",
      "7d",
      "2c",
      "4h",
      "3s"
     ],
     "players": [
      {
       "name": "Kim (20bb)",
       "cards": [
        "Kh",
        "Kd"
       ]
      },
      {
       "name": "Jay (50bb)",
       "cards": [
        "Jc",
        "Jd"
       ]
      },
      {
       "name": "Alex (80bb)",
       "cards": [
        "Ah",
        "Qs"
       ]
      }
     ],
     "winner": "Kim (20bb)",
     "caption": "Side pot first: Jay's jacks beat Alex's ace high, so Jay wins 60bb. Then the main pot: Kim's kings are best of all three and win 60bb."
    },
    {
     "t": "p",
     "text": "Kim turns 20bb into 60bb. Jay lost to the kings and still leaves the hand with 60bb, 10bb more than before. Alex keeps the 30bb that nobody matched."
    },
    {
     "t": "quiz",
     "q": "Same three stacks, but this time Alex (80bb) has the best hand and Kim (20bb) is second best. Who gets what?",
     "options": [
      "Alex wins 120bb and gets 30bb back",
      "Alex wins 60bb, Kim wins 60bb",
      "Alex wins only the 60bb side pot"
     ],
     "answer": 0,
     "why": "Alex paid into both pots, so the best hand wins both: 60 + 60 = 120bb. Kim is only in the main pot and comes second there, which earns nothing."
    },
    {
     "t": "p",
     "text": "Sometimes only the shortest stack is all-in and the others still have chips. They carry on betting, and those new bets go into the side pot. The all-in player waits for the showdown and can still win the main pot."
    },
    {
     "t": "quiz",
     "q": "You have 100bb. The only other player in the hand began it with 35bb. What is the effective stack?",
     "options": [
      "100bb",
      "65bb",
      "135bb",
      "35bb"
     ],
     "answer": 3,
     "why": "You can never lose more to this player than the 35bb they have, and they cannot lose more than that to you."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Giving the short stack everything",
     "text": "The **short stack** is the player with the fewest chips. The best hand in that seat does not always collect the whole table, so ask who paid into each pot. A player who was all-in for 20bb against two others can win 60bb, plus at most 20bb from each player who put chips in and then folded."
    }
   ],
   "check": [
    {
     "q": "Three players are all-in with 10bb, 40bb and 40bb. Everyone else folded without putting chips in. How big is the main pot?",
     "options": [
      "90bb",
      "40bb",
      "30bb",
      "20bb"
     ],
     "answer": 2,
     "why": "Match the shortest stack: 10bb from each of three players makes 30bb. The other 30bb from each of the two bigger stacks makes a 60bb side pot."
    },
    {
     "q": "Main pot 30bb, side pot 60bb. The all-in short stack shows a flush, player B two pair and player C one pair. Who wins what?",
     "options": [
      "The flush wins 90bb",
      "The flush wins 30bb, B wins 60bb",
      "The flush wins 30bb, B and C split 60bb",
      "The flush wins 60bb, B wins 30bb"
     ],
     "answer": 1,
     "why": "The short stack paid only into the main pot. In the side pot B's two pair beats C's one pair, so B takes all 60bb."
    },
    {
     "q": "You have 60bb, your one opponent has 25bb, and you are both all-in. You lose. How many chips do you have left?",
     "options": [
      "35bb",
      "0",
      "25bb",
      "10bb"
     ],
     "answer": 0,
     "why": "Your opponent could match only 25bb, so that is all you can lose. The other 35bb come back to you."
    },
    {
     "q": "Ana is all-in on the flop. On the turn, Ben bets 20bb and Cleo calls. Where do those 40bb go?",
     "options": [
      "Into the main pot, so Ana can win them",
      "Back to Ben and Cleo after the hand",
      "Into a side pot for Ben and Cleo"
     ],
     "answer": 2,
     "why": "Ana could not match the new bets, so she cannot win them. She can still win the main pot at the showdown."
    }
   ]
  },
  {
   "id": "home-table-manners",
   "title": "Good table manners",
   "summary": "Be clear, be prompt, be kind",
   "minutes": 5,
   "goals": [
    "Act in turn and keep the game moving",
    "Know who shows their cards first",
    "Ask for help without giving anything away"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Nobody minds a new player who asks whose turn it is. You will be welcome at any table if you are clear, prompt and kind."
    },
    {
     "t": "h",
     "text": "While a hand is being played"
    },
    {
     "t": "list",
     "items": [
      "**Act in turn.** Wait until the player on your right has finished.",
      "**Keep your cards on the table** where everyone can see that you are still in.",
      "**Say what you do:** \"fold\", \"call\", \"raise to 6\".",
      "**Keep your big chips in front,** so others can see how much you have.",
      "**Do not talk about a hand that is still being played,** even after you folded. Saying \"I had a queen\" changes what the others know."
     ]
    },
    {
     "t": "widget",
     "id": "seats"
    },
    {
     "t": "p",
     "text": "Choose a seat above, switch between before and after the flop, and name the player who acts right before you. If your seat shows 1, you start the round. Watching that one player is the easiest way to be ready on time."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Acting out of turn",
     "text": "You are on the BTN and throw your cards away while the CO is still thinking. The CO now knows that the player with the best seat is gone and can bet more freely. The players who waited politely pay for it. Hold your cards until it is your turn."
    },
    {
     "t": "h",
     "text": "At the showdown"
    },
    {
     "t": "p",
     "text": "The order of showing is fixed. If there was a bet or raise on the river, the last player to bet or raise shows first. If everybody checked, the first player still in to the left of the button shows first. The rest follow clockwise, and a beaten player may fold without showing."
    },
    {
     "t": "showdown",
     "board": [
      "Jc",
      "Td",
      "4s",
      "8h",
      "7d"
     ],
     "players": [
      {
       "name": "You",
       "cards": [
        "9c",
        "9d"
       ]
      },
      {
       "name": "Sam",
       "cards": [
        "Js",
        "4c"
       ]
      }
     ],
     "winner": "You",
     "caption": "Sam shows two pair. You see a pair of 9s and feel beaten, but your 9 connects 7, 8, 10 and jack. Lay both cards face up and let the table read them."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Muck",
       "def": "To give up your cards face down, or the pile of discarded cards itself. A mucked hand cannot win."
      },
      {
       "term": "Slow roll",
       "def": "Making an opponent wait at the showdown although you know that you have won. It is considered rude."
      }
     ]
    },
    {
     "t": "quiz",
     "q": "On the river the HJ bets, the BTN raises and the HJ calls. Who shows first?",
     "options": [
      "The HJ, who bet first",
      "The BTN, who raised last",
      "Whoever has the better hand"
     ],
     "answer": 1,
     "why": "The last player to bet or raise shows first. The HJ paid to see that hand."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Three questions you can always ask",
     "text": "**Is it my turn? How much is it to call? May I have a moment?** None of them tells anyone about your cards. If you ask them in easy hands as well as hard ones, they give away even less."
    },
    {
     "t": "p",
     "text": "Good company matters more than good cards. Give no advice in the middle of a hand, and no lecture to someone who hit a lucky river. They played for fun and won a pot. \"Nice hand\" is enough, and it keeps people coming back."
    }
   ],
   "check": [
    {
     "q": "You folded before the flop. Two friends are still playing, and one asks what you had. What do you say?",
     "options": [
      "The truth, since you are out of the hand",
      "Only the suits of your cards",
      "Only the higher card",
      "\"I'll tell you after the hand\""
     ],
     "answer": 3,
     "why": "Your folded cards tell the players which cards cannot come and cannot be held by the other. It costs nothing to wait until the hand is over."
    },
    {
     "q": "The BB, the HJ and the BTN reach the river, and all three check. Who shows first?",
     "options": [
      "The BB",
      "The BTN",
      "The HJ",
      "Whoever raised before the flop"
     ],
     "answer": 0,
     "why": "With no bet on the river, start left of the button. The SB has folded, so the BB is the first player still in."
    },
    {
     "q": "You bet the river with this hand and get called. What is the polite thing to do?",
     "cards": [
      "Ah",
      "Kh"
     ],
     "board": [
      "Qh",
      "9h",
      "4h",
      "2c",
      "7s"
     ],
     "options": [
      "Ask your friend to show first",
      "Look worried for a moment, then show",
      "Turn both cards over at once"
     ],
     "answer": 2,
     "why": "You bet last, so you show first, and an ace-high flush is the best possible hand here. Making a friend wait for the bad news is a slow roll."
    },
    {
     "q": "You are on the BTN and know you will fold. The CO is still thinking. What do you do?",
     "options": [
      "Fold now to save time",
      "Wait for the CO to act, then fold",
      "Tell the CO that you are folding"
     ],
     "answer": 1,
     "why": "An early fold is useful information for the CO and unfair to the players who wait. It takes only a few seconds to act in turn."
    }
   ]
  },
  {
   "id": "home-bankroll",
   "title": "Buy-ins and bankroll",
   "summary": "Pick stakes and a budget that cannot hurt you",
   "minutes": 6,
   "goals": [
    "Work out what a buy-in costs at any blinds",
    "Choose stakes that fit the money you set aside",
    "Set a stop point before the first hand"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The better hand still loses regularly, sometimes several times in one evening. Choose your budget at home, while you are calm, and a bad night stays a small thing."
    },
    {
     "t": "p",
     "text": "In a **cash game** the chips stand for real money. The blinds stay the same all night. You may add chips between hands and you may leave when you like, with whatever is in front of you."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Buy-in",
       "def": "The money you exchange for chips to sit down. In cash games 100 big blinds is the usual amount."
      },
      {
       "term": "Bankroll",
       "def": "Money you set aside for poker only, which you could lose without touching rent, bills or savings."
      },
      {
       "term": "Tilt",
       "def": "Playing worse because you are upset, tired or trying to win money back."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Blinds",
      "Buy-in of 100bb",
      "25 buy-ins"
     ],
     "rows": [
      [
       "0.10/0.20",
       "20",
       "500"
      ],
      [
       "0.25/0.50",
       "50",
       "1,250"
      ],
      [
       "0.50/1",
       "100",
       "2,500"
      ],
      [
       "1/2",
       "200",
       "5,000"
      ]
     ],
     "caption": "Multiply the big blind by 100 for one buy-in. The amounts are in your own currency."
    },
    {
     "t": "h",
     "text": "Why one buy-in is not enough"
    },
    {
     "t": "p",
     "text": "You have a pair of jacks, a friend has a pair of 8s, and you are both all-in before the flop. You are the **favorite**, the player who wins more often. Look below at how often the 8s win anyway."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "Jc",
      "Jh"
     ],
     "villain": [
      "8d",
      "8s"
     ],
     "board": []
    },
    {
     "t": "formula",
     "name": "An 80% favorite, five times",
     "expr": "0.8 × 0.8 × 0.8 × 0.8 × 0.8 = 0.33",
     "lines": [
      "Jacks beat eights about 80% of the time",
      "Winning all five all-ins: about 33%",
      "Losing at least one of them: 100% − 33% = 67%"
     ]
    },
    {
     "t": "p",
     "text": "You can play well and still lose a few buy-ins. Common guides for cash games are **15 buy-ins** if you play just for fun, **25** as a standard and **40** if you want to be careful. Type in your own buy-in below. If the total is more than you can spare, choose smaller blinds."
    },
    {
     "t": "widget",
     "id": "bankroll"
    },
    {
     "t": "quiz",
     "q": "You have 600 set aside for poker and want the standard 25 buy-ins of 100bb. Which blinds fit?",
     "options": [
      "0.10/0.20",
      "0.25/0.50",
      "0.50/1",
      "1/2"
     ],
     "answer": 0,
     "why": "600 / 25 = 24 for one buy-in. At 0.10/0.20 a buy-in is 20, which fits. At 0.25/0.50 it is 50, so 600 is only 12 buy-ins."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "One evening with friends",
     "text": "If you play now and then, an evening budget is enough. Decide on an amount you can spend like a dinner out, such as one or two small buy-ins, and a time to go home. When either is reached, you are done. Stop earlier if you notice that you are upset."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Raising the stakes to win it back",
     "text": "After a loss, bigger blinds feel like a shortcut. They only make the next loss bigger, at the moment when you play your worst. Keep the same blinds or stop. If money you need is ever at risk, take a break from the game and talk to someone you trust."
    }
   ],
   "check": [
    {
     "q": "Which money belongs in a poker bankroll?",
     "options": [
      "Next month's rent, if you plan to win",
      "Part of your emergency savings",
      "Money you could lose without any harm"
     ],
     "answer": 2,
     "why": "A bankroll has to be able to disappear without changing your life. Good play does not protect rent or savings from a bad run."
    },
    {
     "q": "You are an 80% favorite in 5 separate all-ins. How likely is it that you lose at least one?",
     "options": [
      "About 20%",
      "About 33%",
      "About 50%",
      "About 67%"
     ],
     "answer": 3,
     "why": "Winning all five happens 0.8 × 0.8 × 0.8 × 0.8 × 0.8 = 33% of the time, so 67% of the time you lose at least one. The 20% is the risk in a single hand."
    },
    {
     "q": "You play just for fun and follow the guide of 15 buy-ins. The blinds are 0.10/0.20. How much do you set aside?",
     "options": [
      "150",
      "300",
      "500",
      "20"
     ],
     "answer": 1,
     "why": "One buy-in is 100 × 0.20 = 20, and 15 × 20 = 300. Using the small blind by mistake gives 150, and 500 is the standard guide of 25."
    },
    {
     "q": "Your limit for tonight was two buy-ins, and both are gone. A friend offers to double the blinds so you can win it back. What is the best answer?",
     "options": [
      "Stop playing for tonight",
      "Play the higher blinds for one round",
      "Buy in once more at the same blinds"
     ],
     "answer": 0,
     "why": "You set the limit while you were calm, for this exact moment. Cards have no memory, so a losing evening does not make a winning hand more likely."
    }
   ]
  },
  {
   "id": "home-first-night",
   "title": "A first-night plan",
   "summary": "Simple defaults before and after the flop",
   "minutes": 7,
   "goals": [
    "Decide before the flop with one short list",
    "Know your default after the flop for any hand",
    "Resist bluffing friends who like to call"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Most rushed mistakes happen when a decision arrives before a plan does. Settle a few defaults at home, and the game will feel slower when you sit down."
    },
    {
     "t": "h",
     "text": "Before the flop"
    },
    {
     "t": "p",
     "text": "If nobody has raised, play one short list from every seat: **pairs of 5s and higher, AJ or better, KQ, and two suited cards from ten up.** Raise to 2.5bb, or to 3bb if your friends call a lot. If some of them have already called 1bb, add 1bb for each. With a pair of 5s to 8s you may also just call then. Fold the rest. In the BB, check the rest instead, because that is free."
    },
    {
     "t": "p",
     "text": "If someone raised before you, be stricter. For the first evening, call with pairs of tens and higher and with AK, and fold everything else. With aces or kings, a raise to 3 times theirs is even better. If you raised and someone raises again, use the same list: call with those hands and fold the rest. Good players continue with more hands and often raise again. You will learn that in Before the flop."
    },
    {
     "t": "spot",
     "id": "home-spot-ajo-first-in",
     "title": "First to act with ace-jack",
     "format": "cash",
     "difficulty": 1,
     "street": "preflop",
     "pos": "UTG",
     "stack": 100,
     "pot": 1.5,
     "toCall": 1,
     "hero": [
      "Ac",
      "Jd"
     ],
     "board": [],
     "story": "First hand of the evening. You are UTG, so nobody has acted yet.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "AJ is on your short list. Folding hands this good leaves you with almost nothing to play."
      },
      {
       "label": "Raise to 2.5bb",
       "grade": "best",
       "why": "Your default. You may win the blinds at once, and if someone calls you have taken the lead with a good hand."
      },
      {
       "label": "Call 1bb",
       "grade": "mistake",
       "why": "Everyone behind you gets in cheaply, and the blinds cannot be won right away. When you are first in, raise or fold."
      }
     ],
     "lesson": "home-first-night"
    },
    {
     "t": "h",
     "text": "After the flop"
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Top pair",
       "def": "A pair made with one of your cards and the highest shared card."
      },
      {
       "term": "Draw",
       "def": "A hand that needs one more card to become strong: four cards of one suit, or four in a row with room at both ends."
      },
      {
       "term": "Bluff",
       "def": "A bet with a weak hand that hopes everyone folds."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "What you have",
      "Nobody has bet",
      "Someone bets"
     ],
     "rows": [
      [
       "Two pair or better, using your own cards",
       "Bet half the pot",
       "Raise"
      ],
      [
       "Top pair, or a higher pair in your hand",
       "Bet half the pot",
       "Call"
      ],
      [
       "A smaller pair, or a draw",
       "Check",
       "Call one small bet"
      ],
      [
       "Nothing",
       "Check",
       "Fold"
      ]
     ],
     "caption": "Small means up to about half the pot. With a smaller pair or a draw, fold to a bigger bet or to a second one. On the river a missed draw counts as nothing, and a smaller pair folds. These are first-night habits; reasons and exceptions come later."
    },
    {
     "t": "hand",
     "hero": [
      "Ac",
      "Jd"
     ],
     "board": [
      "Jh",
      "8s",
      "3c"
     ],
     "caption": "You raised to 2.5bb and only the BB called, so the pot is 5.5bb. The BB checks. You have top pair: bet about half the pot, 3bb."
    },
    {
     "t": "quiz",
     "q": "The pot is 6bb and a friend bets 2bb into it. What does the plan say?",
     "cards": [
      "Ts",
      "9s"
     ],
     "board": [
      "Ks",
      "7s",
      "2d"
     ],
     "options": [
      "Fold, because you have no pair yet",
      "Raise all-in, because a flush is close",
      "Call this small bet"
     ],
     "answer": 2,
     "why": "Four spades are a draw: one more spade makes a flush, and 9 spades are still unseen. A third of the pot is a small bet, so the plan calls."
    },
    {
     "t": "quiz",
     "q": "Everyone checks to you on this flop. What is your default with this hand?",
     "cards": [
      "8h",
      "8c"
     ],
     "board": [
      "Kd",
      "9s",
      "4c"
     ],
     "options": [
      "Bet the size of the pot",
      "Check",
      "Fold"
     ],
     "answer": 1,
     "why": "Your 8s are a smaller pair than a possible pair of kings or 9s. Checking keeps the pot small and costs nothing."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Bluffing friends who like to call",
     "text": "A bluff works only if the other player folds. At many friendly tables people call to see what you have. For the first night, bet when you have something and check when you have nothing."
    },
    {
     "t": "p",
     "text": "Now try the plan at the **Practice table**. Its blinds are 1 and 2, so a raise to 5 chips is 2.5bb. The coach uses the same groups after the flop. It also counts how often the others fold, so it likes more bluffs than this plan does. Before the flop it raises more hands than your short list, most of all from later seats, and may mark some of your folds down. Those folds are safe while you learn."
    }
   ],
   "check": [
    {
     "q": "You are UTG with this hand and nobody has raised. What does the plan say?",
     "cards": [
      "Qd",
      "Td"
     ],
     "options": [
      "Raise to 2.5bb",
      "Call 1bb",
      "Fold"
     ],
     "answer": 0,
     "why": "Two suited cards from ten up are on the short list, and the list is played with a raise. The same hand in two different suits would be a fold here."
    },
    {
     "q": "UTG has raised to 3bb and you are on the BTN with this hand. What does the plan say?",
     "cards": [
      "As",
      "Jh"
     ],
     "options": [
      "Raise to 9bb",
      "Call 3bb",
      "Go all-in",
      "Fold"
     ],
     "answer": 3,
     "why": "AJ is good enough to raise first. Against a raise from the earliest seat you often face a better ace or a higher pair, so the first-night plan keeps only AK and tens or higher."
    },
    {
     "q": "The pot is 8bb and your friend checks to you. What does the plan say?",
     "cards": [
      "Qh",
      "Jh"
     ],
     "board": [
      "Qs",
      "7c",
      "4d"
     ],
     "options": [
      "Check and hope for another queen",
      "Bet about 4bb",
      "Bet 1bb so that nobody gets scared",
      "Go all-in so that nobody can catch up"
     ],
     "answer": 1,
     "why": "You have top pair, so bet about half the pot. Worse pairs can call 4bb. A 1bb bet earns little, and an all-in mostly gets called by better hands."
    },
    {
     "q": "You raised before the flop and a friend bets half the pot into you here. What does the plan say?",
     "cards": [
      "Ad",
      "Kc"
     ],
     "board": [
      "8s",
      "6c",
      "2h"
     ],
     "options": [
      "Call, because AK is a big hand",
      "Raise, because you raised before",
      "Fold"
     ],
     "answer": 2,
     "why": "AK is a great hand before the flop, but here it has no pair and no draw. That counts as nothing, so the plan folds. Experienced players sometimes call here. The lesson How often to defend, in Advanced strategy, explains why."
    }
   ]
  },
  {
   "id": "home-table-setup",
   "title": "Set up the table",
   "summary": "Chips, blinds, seats and the deal",
   "minutes": 6,
   "goals": [
    "Count out the chips for any number of guests",
    "Pick blinds everyone is happy with",
    "Deal a hand in the right order"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A good host does most of the work before the doorbell rings. With the chips counted and the blinds chosen, you can sit down and play like everyone else."
    },
    {
     "t": "p",
     "text": "Put these on the table: chips in 3 or 4 colors, a marker for the dealer button, and paper for the buy-ins. A second deck helps too. One person shuffles it while the other deck is being dealt."
    },
    {
     "t": "table",
     "head": [
      "Chip value",
      "Each player gets",
      "Worth",
      "For 6 players"
     ],
     "rows": [
      [
       "1",
       "20 chips",
       "20",
       "120 chips"
      ],
      [
       "5",
       "16 chips",
       "80",
       "96 chips"
      ],
      [
       "25",
       "4 chips",
       "100",
       "24 chips"
      ],
      [
       "Total",
       "40 chips",
       "200",
       "240 chips"
      ]
     ],
     "caption": "One way to build 100bb at blinds of 1/2. Keep some extra chips for players who buy in again."
    },
    {
     "t": "p",
     "text": "Choose the blinds from the money, starting with the guest who wants to spend least. A stack of 100bb should be an amount all of them can lose. The number on a chip does not have to be the price: if a chip of 1 stands for 0.10, the stack of 200 above costs 20."
    },
    {
     "t": "quiz",
     "q": "The blinds are 1/2. A guest has 14 chips of 1, 9 chips of 5 and 3 chips of 25. How deep is that stack?",
     "options": [
      "134bb",
      "26bb",
      "67bb",
      "52bb"
     ],
     "answer": 2,
     "why": "14 + 45 + 75 = 134 in chips. Divide by the big blind: 134 / 2 = 67bb."
    },
    {
     "t": "h",
     "text": "Seats and the deal"
    },
    {
     "t": "p",
     "text": "Let people sit where they like or draw cards for seats. Then everybody draws one card, and the **highest card gets the button** for the first hand. If two players tie, they draw again. In most home games the player on the button deals. After each hand the button moves one seat to the left."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Shuffle and cut",
       "text": "Shuffle well. Then the player on the dealer's right cuts the deck: they lift off the top part, and the rest goes on top of it."
      },
      {
       "title": "Post the blinds",
       "text": "The first two players left of the button put in the small and the big blind."
      },
      {
       "title": "Deal two cards each",
       "text": "Start with the small blind. Go around the table one card at a time, twice."
      },
      {
       "title": "Burn one, deal the flop",
       "text": "After the first betting round, put one card aside face down and turn over three."
      },
      {
       "title": "Burn one, deal the turn",
       "text": "After the next betting round, burn a card and turn over one. Do the same again for the river."
      }
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Burn card",
       "def": "The top card of the deck, put aside face down before the flop, the turn and the river, in case someone has seen it."
      },
      {
       "term": "Heads-up",
       "def": "Playing with only two players in the game or in the hand."
      }
     ]
    },
    {
     "t": "p",
     "text": "Step through this hand as if you were the dealer. The screen leaves out the burn cards, so say \"burn\" each time you would put one aside. You should say it three times."
    },
    {
     "t": "widget",
     "id": "hand-flow"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "When only two players are left",
     "text": "The **button posts the small blind** and acts first before the flop. The other player posts the big blind, gets the first card, and acts first on the flop, turn and river."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Too few small chips",
     "text": "If everyone starts with mostly 25s, somebody needs change in nearly every hand and nobody can post a small blind of 1. Give each player at least 15 to 20 of the smallest chip, and make change between hands."
    }
   ],
   "check": [
    {
     "q": "Your guests are happy to risk 40 each and you want 100bb stacks. Which blinds fit?",
     "options": [
      "0.10/0.20",
      "0.20/0.40",
      "0.50/1",
      "2/4"
     ],
     "answer": 1,
     "why": "40 / 100 = 0.40 for the big blind. At 0.50/1 a full stack would cost 100, more than your guests agreed to."
    },
    {
     "q": "Five friends are playing. Who gets the first card of the hand?",
     "options": [
      "The player on the button",
      "The big blind",
      "The player who won the last pot",
      "The small blind"
     ],
     "answer": 3,
     "why": "The deal starts with the first player to the left of the button, which is the small blind."
    },
    {
     "q": "The betting on the flop is finished. What does the dealer do next?",
     "options": [
      "Burn one card, then turn over one",
      "Turn over one card, then burn one",
      "Burn one card, then turn over two"
     ],
     "answer": 0,
     "why": "The turn is a single card, and the burn comes before it. The river works the same way."
    },
    {
     "q": "It is late and only two players are left. Who posts the small blind?",
     "options": [
      "The player without the button",
      "Nobody, there is only a big blind",
      "The player on the button"
     ],
     "answer": 2,
     "why": "With two players the button posts the small blind and acts first before the flop. After the flop the button acts last, as always."
    }
   ]
  },
  {
   "id": "home-house-rules",
   "title": "House rules and cashing out",
   "summary": "Agree early, count every chip at the end",
   "minutes": 6,
   "goals": [
    "Read out a short list of rules before play",
    "Settle an evening so that the money adds up",
    "Find the cause when the count is off"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Arguments between friends usually start with something nobody agreed on. Two short lists prevent most of them: one before the first hand, one after the last."
    },
    {
     "t": "h",
     "text": "Before the first hand"
    },
    {
     "t": "list",
     "items": [
      "**Stakes:** the blinds and the buy-in range, for example 50bb to 100bb.",
      "**More chips:** only between hands, and every buy-in is written down.",
      "**Finish:** a time, with the last round announced so nobody is surprised.",
      "**Phones:** away while you are in a hand.",
      "**Dealing errors:** what happens after a misdeal or an exposed card.",
      "**Disputes:** one person decides, and the game goes on."
     ]
    },
    {
     "t": "p",
     "text": "For dealing errors, one simple rule is enough among friends: if a card is turned over or dealt wrong before anyone has acted, shuffle and deal again. Card rooms often just replace a single exposed card, which is fine too if you agree on it. Extras such as straddles make pots bigger, so the simplest rule is to have none."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Misdeal",
       "def": "A deal with a mistake, such as a wrong number of cards. The cards are shuffled and dealt again."
      },
      {
       "term": "Straddle",
       "def": "An optional extra blind, usually 2bb, that a player posts before seeing any cards."
      },
      {
       "term": "Banker",
       "def": "The one person who sells chips, writes down every buy-in and pays out at the end."
      }
     ]
    },
    {
     "t": "quiz",
     "q": "The flop is out and you love it, but you have only 8bb left. May you buy more chips now?",
     "options": [
      "Yes, if the banker agrees",
      "Yes, but only up to 100bb",
      "No, only after this hand"
     ],
     "answer": 2,
     "why": "Chips are added between hands. Otherwise players could wait for a great hand and then raise the amount at risk. For this hand you play your 8bb."
    },
    {
     "t": "h",
     "text": "After the last hand"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Count",
       "text": "Each player counts their own stack. The banker checks the number."
      },
      {
       "title": "Add up",
       "text": "The banker adds all the stacks and all the buy-ins on the list."
      },
      {
       "title": "Compare",
       "text": "Chips out must equal money in. Nobody is paid until they match."
      },
      {
       "title": "Pay",
       "text": "Each result is chips out minus money in. If everyone paid at the start, the banker hands each player the value of their chips. If not, the players who lost pay the players who won."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Player",
      "Money in",
      "Chips out",
      "Result"
     ],
     "rows": [
      [
       "Ana",
       "100",
       "160",
       "+60"
      ],
      [
       "Ben",
       "100",
       "115",
       "+15"
      ],
      [
       "Cleo",
       "100",
       "65",
       "−35"
      ],
      [
       "Dan",
       "200",
       "160",
       "−40"
      ],
      [
       "Total",
       "500",
       "500",
       "0"
      ]
     ],
     "caption": "Dan bought in twice. The results add up to zero: 60 + 15 = 75 won, and 35 + 40 = 75 lost."
    },
    {
     "t": "p",
     "text": "If nobody paid in advance, Cleo gives Ana 35. Dan gives Ana 25 and Ben 15. Three payments and everyone is settled."
    },
    {
     "t": "quiz",
     "q": "The list shows 500 paid in, but the stacks add up to 600. A buy-in is 100. What most likely happened?",
     "options": [
      "Someone won more than they should have",
      "A second buy-in was not written down",
      "Someone forgot to count a stack"
     ],
     "answer": 1,
     "why": "Playing cannot create chips. Exactly 100 too many looks like one buy-in missing from the list. A forgotten stack would make the count too low."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Trusting your memory",
     "text": "At midnight nobody is sure who bought in twice. Write each buy-in on the list before you hand over the chips. If the count is still off after a recount, let everyone help find the gap before any money moves."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "No cut for the host",
     "text": "Every chip goes back to the players. Share the cost of food separately if you like. Laws on home games differ by place, and taking a cut can change what is allowed, so check the rules where you live."
    }
   ],
   "check": [
    {
     "q": "A card flips face up during the deal, before anyone has acted. What should settle it?",
     "options": [
      "A vote by the players in that hand",
      "The rule you agreed before the first hand",
      "The player with the most chips"
     ],
     "answer": 1,
     "why": "A vote in the middle of a hand is a vote about money, because everyone has already seen the card. A rule agreed early is fair to all."
    },
    {
     "q": "Dan buys in for 100, loses it, buys in for another 100 and ends the night with 160. What is his result?",
     "options": [
      "+60",
      "+160",
      "−140",
      "−40"
     ],
     "answer": 3,
     "why": "He paid in 200 and takes out 160, so 160 − 200 = −40. Forgetting the first buy-in would make it look like +60."
    },
    {
     "q": "Four people played. Three results are +45, −20 and −50. What is the fourth?",
     "options": [
      "+25",
      "−25",
      "+75",
      "0"
     ],
     "answer": 0,
     "why": "All results must add up to zero: 45 − 20 − 50 = −25, so the fourth player won 25."
    },
    {
     "q": "The buy-ins total 600 and the counted stacks total 580. What do you do first?",
     "options": [
      "Take 5 from each of four players",
      "Let the host pay the missing 20",
      "Count every stack again",
      "Pay the winners and look for it tomorrow"
     ],
     "answer": 2,
     "why": "A counting error or a chip on the floor would explain it. Pay nobody until money in and chips out match."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "home-spot-k9o-first-in",
   "title": "A king with a weak partner",
   "format": "cash",
   "difficulty": 1,
   "street": "preflop",
   "pos": "UTG",
   "stack": 100,
   "pot": 1.5,
   "toCall": 1,
   "hero": [
    "Kh",
    "9d"
   ],
   "board": [],
   "story": "You are UTG and act first. Five players are still waiting behind you.",
   "options": [
    {
     "label": "Call 1bb",
     "grade": "mistake",
     "why": "A call cannot win the blinds at once and lets others in cheaply behind you. When a king comes, any opponent with a better king is ahead of you."
    },
    {
     "label": "Raise to 2.5bb",
     "grade": "mistake",
     "why": "You may win the blinds, but five players still have to act. Those who call or raise often hold a better king, an ace or a pair, and against the HJ, CO and BTN you act first after the flop."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "K9 in two suits is not on your short list. One high card is not enough from the first seat, and folding costs you nothing."
    }
   ],
   "lesson": "home-first-night"
  },
  {
   "id": "home-spot-legal-raise",
   "title": "How much is a raise?",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BTN",
   "vs": "HJ",
   "stack": 100,
   "pot": 4.5,
   "toCall": 3,
   "hero": [
    "As",
    "Ad"
   ],
   "board": [],
   "story": "The HJ raises to 3bb and the CO folds. You are on the BTN with the best starting hand and want to raise again.",
   "options": [
    {
     "label": "Raise to 4bb",
     "grade": "mistake",
     "why": "This is not a legal raise. Going from 1bb to 3bb added 2bb, so the next raise must go to 5bb or more."
    },
    {
     "label": "Raise to 9bb",
     "grade": "best",
     "why": "Legal, and big enough to matter. Three times the raise builds a pot for your best hand and makes others pay to come along."
    },
    {
     "label": "Raise to 5bb",
     "grade": "ok",
     "why": "This is the smallest legal raise. It lets the HJ see a flop for only 2bb more, so you win less than you could."
    },
    {
     "label": "Call 3bb",
     "grade": "ok",
     "why": "Aces are ahead of every other starting hand, and some players call to hide them. You give up the chance to grow the pot now."
    }
   ],
   "lesson": "home-bets-in-big-blinds"
  },
  {
   "id": "home-spot-set-facing-bet",
   "title": "Three of a kind, and they bet",
   "format": "cash",
   "difficulty": 1,
   "street": "flop",
   "pos": "UTG",
   "vs": "BB",
   "stack": 100,
   "pot": 8.5,
   "toCall": 3,
   "hero": [
    "7s",
    "7c"
   ],
   "board": [
    "Kd",
    "7h",
    "2c"
   ],
   "story": "You raised to 2.5bb from UTG and the BB called. On the flop the BB bets 3bb into 5.5bb.",
   "options": [
    {
     "label": "Raise to 9bb",
     "grade": "best",
     "why": "With two pair or better, raise when someone bets. A player who bets here often has a king and will pay more to continue."
    },
    {
     "label": "Call 3bb",
     "grade": "ok",
     "why": "Calling hides your hand and keeps them betting. You usually win a bigger pot if you raise early."
    },
    {
     "label": "Go all-in for 97.5bb",
     "grade": "mistake",
     "why": "You risk your whole stack to win 8.5bb. Most hands that you beat will fold, and those are the ones you want to be paid by."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You have three 7s, and only a player holding two kings is ahead of you. This is a hand to win chips with."
    }
   ],
   "lesson": "home-first-night"
  },
  {
   "id": "home-spot-flush-draw-price",
   "title": "One card from a flush",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "UTG",
   "vs": "BTN",
   "stack": 100,
   "pot": 8.5,
   "toCall": 2,
   "hero": [
    "Ah",
    "Th"
   ],
   "board": [
    "Kh",
    "7h",
    "3c"
   ],
   "story": "You raised to 2.5bb from UTG and only the BTN called. You check the flop and the BTN bets 2bb into 6.5bb.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You would give up a hand that can become the best possible flush, to save only 2bb. That is too careful at this price."
    },
    {
     "label": "Call 2bb",
     "grade": "best",
     "why": "Any of the 9 remaining hearts makes your flush, and 2bb is a small bet into a pot of 6.5bb. Calling one small bet with a draw is your default."
    },
    {
     "label": "Raise to 8bb",
     "grade": "ok",
     "why": "Experienced players do this at times, because the BTN may fold and you can still hit. It costs more when you miss, so calling is simpler."
    }
   ],
   "lesson": "home-first-night"
  },
  {
   "id": "home-spot-second-bet",
   "title": "The second bet is bigger",
   "format": "cash",
   "difficulty": 3,
   "street": "turn",
   "pos": "HJ",
   "vs": "BTN",
   "stack": 100,
   "pot": 22.5,
   "toCall": 10,
   "hero": [
    "9s",
    "9c"
   ],
   "board": [
    "Kd",
    "7h",
    "3c",
    "2s"
   ],
   "story": "You raised to 2.5bb from the HJ and the BTN called. You checked the flop and called a bet of 3bb. You check the turn, and now the BTN bets 10bb into 12.5bb.",
   "options": [
    {
     "label": "Call 10bb",
     "grade": "ok",
     "why": "Reasonable against someone who bluffs often. Casual players who bet twice tend to have a king or better, and a river bet may still follow."
    },
    {
     "label": "Raise to 30bb",
     "grade": "mistake",
     "why": "Hands you beat will fold, and a king or better will call. You put in many chips exactly when you are behind."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "Your 9s are a smaller pair. You paid for one small bet, and the second one is 80% of the pot. This is the moment to let go."
    }
   ],
   "lesson": "home-first-night"
  },
  {
   "id": "home-spot-side-pot-bet",
   "title": "One player is already all-in",
   "format": "cash",
   "difficulty": 3,
   "street": "flop",
   "pos": "UTG",
   "vs": "BB",
   "stack": 100,
   "pot": 30.5,
   "toCall": 0,
   "hero": [
    "Ah",
    "Kh"
   ],
   "board": [
    "Ks",
    "8d",
    "3c"
   ],
   "story": "You raised to 2.5bb from UTG. The BTN went all-in for 10bb, the BB called, and so did you. The main pot is 30.5bb. The BB checks the flop to you. You and the BB each have 90bb left.",
   "options": [
    {
     "label": "Bet 15bb",
     "grade": "best",
     "why": "The new chips form a side pot that only you and the BB can win. Worse kings and smaller pairs can call, and you can win the side pot even if the BTN has the best hand."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "Many players check and simply go to the showdown. With top pair and an ace you are often ahead of the BB, so you miss chips."
    },
    {
     "label": "Go all-in for 90bb",
     "grade": "mistake",
     "why": "Three times the pot folds out the hands you beat. When the BB calls such a bet, you are usually behind."
    }
   ],
   "lesson": "home-side-pots"
  },
  {
   "id": "home-spot-river-no-bluff",
   "title": "A friend who always calls",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 10.5,
   "toCall": 0,
   "hero": [
    "Js",
    "Ts"
   ],
   "board": [
    "As",
    "7s",
    "4d",
    "2c",
    "9h"
   ],
   "story": "You raised to 2.5bb on the BTN and the BB called. You both checked the flop. On the turn you called a bet of 2.5bb. The spades never came, and now the BB checks. This friend has called every bet tonight.",
   "options": [
    {
     "label": "Bet 5bb",
     "grade": "mistake",
     "why": "You have no pair, so you almost never win when they call, and this friend always calls. Save the bet for a hand that wants a call."
    },
    {
     "label": "Check",
     "grade": "best",
     "why": "Your draw missed, so you have nothing. Checking ends the hand for free, and a friend who always calls is the wrong target for a bluff."
    },
    {
     "label": "Go all-in for 95bb",
     "grade": "mistake",
     "why": "A bigger bluff only helps against someone who can fold. Here you risk 95bb to win 10.5bb from a player who likes to call."
    }
   ],
   "lesson": "home-first-night"
  },
  {
   "id": "home-spot-after-a-bad-beat",
   "title": "Right after a lost pot",
   "format": "cash",
   "difficulty": 1,
   "street": "preflop",
   "pos": "CO",
   "vs": "UTG",
   "stack": 100,
   "pot": 4,
   "toCall": 2.5,
   "hero": [
    "Ad",
    "7c"
   ],
   "board": [],
   "story": "You lost a big pot a minute ago, bought in again and want your chips back. UTG raises to 2.5bb, the HJ folds and it is your turn.",
   "options": [
    {
     "label": "Raise to 7.5bb",
     "grade": "mistake",
     "why": "Anger is choosing this raise. When UTG continues you usually face a better ace or a high pair, now in a bigger pot."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "Play this hand as you would have played it an hour ago. An ace with a 7 is not on your list, and the lost pot changes nothing about that."
    },
    {
     "label": "Call 2.5bb",
     "grade": "mistake",
     "why": "Any ace looks good when you want to win it back. A UTG raiser with an ace usually has a better second card, so hitting your ace can cost you more."
    }
   ],
   "lesson": "home-bankroll"
  }
 ]
});
