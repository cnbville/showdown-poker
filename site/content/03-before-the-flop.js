// Course 3: Before the flop
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "before-the-flop",
 "title": "Before the flop",
 "level": "Beginner",
 "tagline": "Which hands to play from which seat",
 "about": "Choose your starting hands by seat with the school's charts, and know what to do when others call, raise or re-raise before the flop.",
 "lessons": [
  {
   "id": "pre-opening-raise",
   "title": "Your opening raise",
   "summary": "Everyone folded to you: raise to 2.5bb or fold",
   "minutes": 5,
   "goals": [
    "Name three things a raise does that a call cannot",
    "Raise to one standard size, whatever good hand you hold"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Everyone before you folds, and now it is your turn. This happens every few minutes, so one good habit here pays off all night. The habit is simple: raise or fold."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Open",
       "def": "To be the first player to raise before the flop."
      },
      {
       "term": "Limp",
       "def": "To enter the pot before the flop by just calling 1bb, without raising."
      },
      {
       "term": "Initiative",
       "def": "The lead in the betting. The last player to bet or raise has it. Before the flop that is the last raiser, and others tend to check to that player on the flop."
      }
     ]
    },
    {
     "t": "h",
     "text": "What a raise gives you"
    },
    {
     "t": "list",
     "items": [
      "**A win right now.** If everyone folds, you collect the 1.5bb in the blinds without seeing a flop.",
      "**Fewer opponents.** Good hands win more often against one player than against four.",
      "**The initiative.** You showed strength first, so a bet on the flop is easy to believe."
     ]
    },
    {
     "t": "p",
     "text": "A limp gives up all three. The big blind has already paid 1bb and will never fold to a limp, so you cannot win the pot at once. You also let hands stay in that would have folded to a raise."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The same hand, twice",
     "text": "You raise to 2.5bb on the button and only the big blind calls. The flop pot is 2.5 + 2.5 + 0.5 = 5.5bb, with one opponent, and you have the lead. If you limp and both blinds stay in, the pot is 3bb, with two opponents, and nobody has shown any strength."
    },
    {
     "t": "h",
     "text": "How much to raise"
    },
    {
     "t": "p",
     "text": "The school opens to **2.5bb** from every seat. At 1/2 blinds that is 5. Where people call almost every raise, go up to 3bb or a bit more. You still get callers, and they pay more to come along with weaker hands."
    },
    {
     "t": "spot",
     "id": "pre-aj-cutoff",
     "title": "Two folds, then you",
     "format": "cash",
     "difficulty": 1,
     "street": "preflop",
     "pos": "CO",
     "stack": 100,
     "pot": 1.5,
     "toCall": 1,
     "hero": [
      "Ad",
      "Jc"
     ],
     "board": [],
     "story": "UTG and HJ fold. You are in the cutoff with 100bb, and three players still have to act.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "AJ offsuit is good enough to open from every seat. Only three players are left who could hold something better."
      },
      {
       "label": "Call 1bb",
       "grade": "mistake",
       "why": "A limp lets the players behind you in cheaply, and it can never win the blinds at once. This hand is worth a raise, so raise it."
      },
      {
       "label": "Raise to 2.5bb",
       "grade": "best",
       "why": "You can win the 1.5bb right away. If someone calls, you usually play one opponent, have the lead and often hold the better ace."
      }
     ],
     "lesson": "pre-opening-raise"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "A big raise only with aces",
     "text": "Many players make it 6bb with aces and 2.5bb with everything else. Sooner or later friends notice. Then they fold to the big raise and fight back against the small one. Pick one size for the evening and use it for every hand you open."
    },
    {
     "t": "quiz",
     "q": "Tonight you have opened every hand to 2.5bb. Now you look down at two kings and everyone folds to you. What do you do?",
     "cards": [
      "Kh",
      "Kc"
     ],
     "options": [
      "Raise to 6bb to protect them",
      "Limp so that nobody gets scared",
      "Raise to 2.5bb again"
     ],
     "answer": 2,
     "why": "The usual size tells nobody anything, and weaker hands can still call. A new size or a limp makes your kings easier to read."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Raise or fold is a starting rule",
     "text": "Some strong players do limp at times, mostly from the small blind. It takes a careful plan to do well. While you build your game, raising the hands you play and folding the rest is simpler and gives you easier flops to play."
    }
   ],
   "check": [
    {
     "q": "You open to 2.5bb and everyone folds. What have you won?",
     "options": [
      "The 1.5bb in the blinds",
      "Nothing, because there was no flop",
      "2.5bb, the size of your raise"
     ],
     "answer": 0,
     "why": "The blinds put in 0.5bb and 1bb. Your own 2.5bb comes back to you, so your profit is 1.5bb."
    },
    {
     "q": "What is the main problem with limping a good hand when everyone has folded to you?",
     "options": [
      "You could lose your whole stack before the flop",
      "You cannot win the pot at once, and more players stay in",
      "The rules let the big blind raise only after a limp"
     ],
     "answer": 1,
     "why": "The big blind never has to fold to a limp. You lose the chance to take the blinds and you often face more opponents."
    },
    {
     "q": "At your table, two or three people call every 2.5bb open. What is a sensible change?",
     "options": [
      "Limp, since they will call anyway",
      "Raise to 10bb so that everyone folds",
      "Open to about 3bb or a bit more",
      "Open bigger with pairs only"
     ],
     "answer": 2,
     "why": "A slightly bigger size makes the callers pay more with weaker hands. Use it for every hand you open, so the size still tells them nothing."
    },
    {
     "q": "You open to 2.5bb on the button and only the big blind calls. How big is the pot on the flop?",
     "options": [
      "5bb",
      "5.5bb",
      "6.5bb",
      "4bb"
     ],
     "answer": 1,
     "why": "Your 2.5bb, the big blind's 2.5bb and the 0.5bb the small blind left behind add up to 5.5bb."
    }
   ]
  },
  {
   "id": "pre-early-seats",
   "title": "Opening from early seats",
   "summary": "Many players behind you means fewer hands to open",
   "minutes": 6,
   "goals": [
    "Explain why UTG and HJ open so few hands",
    "Use the UTG and HJ charts, also at a bigger or smaller table"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "King-jack offsuit looks pretty. In the hijack you raise it, and one seat earlier you throw it away. The cards are the same. What changes is how many players behind you could still hold something better."
    },
    {
     "t": "p",
     "text": "Each player behind you gets a fresh chance at a big hand. Say you hold KJ offsuit. The hands you do not want to meet are a pair of tens or higher (TT+ in the table), AQ and AK. This table shows how often at least one of the players still to act has one of them."
    },
    {
     "t": "table",
     "head": [
      "Your seat",
      "Players still to act",
      "Someone has TT+, AQ or AK"
     ],
     "rows": [
      [
       "UTG",
       "5",
       "about 20%"
      ],
      [
       "HJ",
       "4",
       "about 16%"
      ],
      [
       "CO",
       "3",
       "about 12%"
      ],
      [
       "BTN",
       "2",
       "about 8%"
      ],
      [
       "SB",
       "1",
       "about 4%"
      ]
     ],
     "caption": "Worked out from the cards alone. The risk in UTG is more than twice the risk on the button."
    },
    {
     "t": "p",
     "text": "There is a second cost. Anyone who calls behind you, apart from the blinds, also acts after you on the flop, turn and river. So the early seats open short lists of strong hands: about **12%** of hands in UTG and about **18%** in HJ."
    },
    {
     "t": "widget",
     "id": "range-chart",
     "pos": "UTG"
    },
    {
     "t": "p",
     "text": "Now tap HJ above the chart and see what lights up. HJ opens everything UTG opens and adds the pairs 44 and 33, ATo, KJo, 98s, and more suited aces, kings, queens and jacks."
    },
    {
     "t": "table",
     "head": [
      "Hand",
      "UTG",
      "HJ"
     ],
     "rows": [
      [
       "AJo",
       "Raise",
       "Raise"
      ],
      [
       "KJo",
       "Fold",
       "Raise"
      ],
      [
       "ATo",
       "Fold",
       "Raise"
      ],
      [
       "44",
       "Fold",
       "Raise"
      ],
      [
       "A9o",
       "Fold",
       "Fold"
      ]
     ],
     "caption": "Everyone before you has folded."
    },
    {
     "t": "quiz",
     "q": "Everyone folds to you in the hijack. What does the chart say?",
     "cards": [
      "As",
      "9c"
     ],
     "options": [
      "Fold",
      "Raise to 2.5bb, because you have an ace",
      "Limp and hope to hit the ace"
     ],
     "answer": 0,
     "why": "A9 offsuit joins the chart one seat later, in the cutoff. With four players behind you, too many better aces can still turn up."
    },
    {
     "t": "h",
     "text": "When the table is not six"
    },
    {
     "t": "p",
     "text": "Count seats back from the button. The name of your seat matters less than how many players still act behind you."
    },
    {
     "t": "list",
     "items": [
      "**8 players:** the first two seats are extra early seats. Use the UTG chart there, or a little less than that.",
      "**5 players:** the first to act uses the HJ chart.",
      "**4 players:** the first to act uses the CO chart."
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The ace that looks big",
     "text": "Opening ATo in UTG is the classic mistake. When you get called or re-raised, the other player often holds AJ, AQ or AK. You pair your ace, feel great, and lose to a better kicker. Fold it here and raise it next time from the hijack."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A memory line for UTG",
     "text": "Pairs of 5s and up, AJ or better, KQ, and two suited cards from ten up. The chart adds a few suited hands such as A9s and T9s, but this line covers most of it."
    }
   ],
   "check": [
    {
     "q": "Why does UTG open fewer hands than HJ?",
     "options": [
      "UTG has already paid a blind",
      "UTG has one more player left to act",
      "UTG acts last after the flop"
     ],
     "answer": 1,
     "why": "Every extra player behind you is one more chance that someone holds a better hand."
    },
    {
     "q": "Everyone folds to you in the hijack and you hold this hand. What is the chart's answer?",
     "cards": [
      "Kc",
      "Jh"
     ],
     "options": [
      "Fold, since it folds in UTG",
      "Limp, because it is close",
      "Raise to 2.5bb"
     ],
     "answer": 2,
     "why": "KJ offsuit is a fold in UTG and an open from the hijack on. One player fewer behind you is enough."
    },
    {
     "q": "Eight friends sit at the table and you are first to act. Which chart is the best guide?",
     "options": [
      "The UTG chart, or a few hands fewer",
      "The HJ chart, because the table is friendly",
      "The CO chart, since more players means more action"
     ],
     "answer": 0,
     "why": "Seven players still act after you, two more than for UTG at a six-seat table. Your hand has to be at least that strong."
    },
    {
     "q": "Only four players are left at the table. You are first to act. Which chart fits?",
     "options": [
      "The UTG chart",
      "The HJ chart",
      "The BTN chart",
      "The CO chart"
     ],
     "answer": 3,
     "why": "Four-handed, the first player has the button and the two blinds behind. That is exactly the cutoff's situation."
    }
   ]
  },
  {
   "id": "pre-late-seats",
   "title": "Opening from late seats",
   "summary": "Open wide on the button, with care in the small blind",
   "minutes": 6,
   "goals": [
    "Explain why the button opens the most hands",
    "Tell apart the opens for CO, BTN and SB",
    "Know when the opening charts no longer apply"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "If you remember one seat from this course, make it the button. Only two players are left who could hold a better hand, and you act last on the flop, turn and river. That is why you can raise about 4 hands in 10 there."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Steal",
       "def": "A raise from CO, BTN or SB made mainly to win the blinds without a fight."
      },
      {
       "term": "Street",
       "def": "One stage of the hand with its own betting: before the flop, the flop, the turn or the river."
      }
     ]
    },
    {
     "t": "p",
     "text": "A steal that works earns 1.5bb without a flop, whatever two cards you hold. So the hand can be modest, as long as it can still win sometimes when a call comes."
    },
    {
     "t": "table",
     "head": [
      "Seat",
      "Opens about",
      "Players behind",
      "After the flop"
     ],
     "rows": [
      [
       "CO",
       "26%",
       "3",
       "Acts last if the button folds"
      ],
      [
       "BTN",
       "42%",
       "2",
       "Always acts last"
      ],
      [
       "SB",
       "31%",
       "1",
       "Always acts first"
      ]
     ],
     "caption": "For comparison, UTG opens about 12% and HJ about 18%."
    },
    {
     "t": "widget",
     "id": "range-chart",
     "pos": "BTN"
    },
    {
     "t": "p",
     "text": "Tap from BTN to SB and watch hands disappear. The small blind has only one opponent left, and still it opens fewer hands. It has to act first on the flop, turn and river, and weak cards are hard to play that way."
    },
    {
     "t": "table",
     "head": [
      "Hand",
      "CO",
      "BTN",
      "SB"
     ],
     "rows": [
      [
       "76s",
       "Raise",
       "Raise",
       "Raise"
      ],
      [
       "A5o",
       "Fold",
       "Raise",
       "Raise"
      ],
      [
       "K8o",
       "Fold",
       "Raise",
       "Fold"
      ],
      [
       "T9o",
       "Fold",
       "Raise",
       "Fold"
      ],
      [
       "J7o",
       "Fold",
       "Fold",
       "Fold"
      ]
     ],
     "caption": "Each hand is what the chart says when everyone has folded to you."
    },
    {
     "t": "quiz",
     "q": "Everyone folds to you in the small blind. The big blind is the only player left. What does the chart say?",
     "cards": [
      "Qd",
      "9s"
     ],
     "options": [
      "Raise, just as you would on the button",
      "Fold, although the button would raise it",
      "Raise bigger, because you act first later"
     ],
     "answer": 1,
     "why": "Q9 offsuit is a button hand. From the small blind you would have to play a weak hand first on every street."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A bigger open from the small blind",
     "text": "The school uses 2.5bb from every seat, so you have one number to remember. Many players make it 3bb from the small blind, because the big blind gets a good price and will act after them. Both are fine."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The chart ends when someone enters",
     "text": "The wide button chart assumes that everybody folded to you. If a player has raised, or has only called 1bb, these percentages no longer fit. A hand like K8o goes straight back to the dealer after a raise."
    },
    {
     "t": "quiz",
     "q": "You are on the button. UTG raises to 2.5bb and everyone else folds. What do you do with this hand?",
     "cards": [
      "Tc",
      "9d"
     ],
     "options": [
      "Raise, it is on the button chart",
      "Call, because you act last",
      "Fold, UTG has shown a strong hand"
     ],
     "answer": 2,
     "why": "The button chart is for pots nobody has entered. UTG opens about 1 hand in 8, and T9 offsuit does badly against that list."
    }
   ],
   "check": [
    {
     "q": "Why does the button open more hands than the small blind?",
     "options": [
      "The button has fewer players behind",
      "The button acts last after the flop",
      "The button has already paid a blind",
      "The button may raise to a bigger size"
     ],
     "answer": 1,
     "why": "The small blind has only one player behind, one fewer than the button. Acting last on every later street is what makes the button's weaker hands playable."
    },
    {
     "q": "Everyone folds to you in the cutoff and you hold 7-6 of the same suit. What does the chart say?",
     "cards": [
      "7d",
      "6d"
     ],
     "options": [
      "Raise to 2.5bb",
      "Fold, it opens only on the button",
      "Limp and hope for a straight"
     ],
     "answer": 0,
     "why": "76s opens from the cutoff on. It can win the blinds now, and it can grow into a straight or a flush when called."
    },
    {
     "q": "On the button you hold A5 offsuit. The hijack has already raised to 2.5bb. What does the button chart tell you?",
     "cards": [
      "Ad",
      "5c"
     ],
     "options": [
      "To raise, because A5o is on it",
      "To call, because A5o is only a small winner",
      "Nothing, since someone has already raised"
     ],
     "answer": 2,
     "why": "The charts cover one situation: everyone has folded to you. After a raise you need a much stronger hand, and A5 offsuit folds."
    },
    {
     "q": "You steal from the button and both blinds fold. What is the best way to look at it?",
     "options": [
      "A wasted hand, since nobody paid you",
      "A lucky escape that you should not repeat",
      "A good result: 1.5bb won without a flop"
     ],
     "answer": 2,
     "why": "Winning the blinds uncontested is a fine result. A few of these per hour cover many of the blinds you pay yourself."
    }
   ]
  },
  {
   "id": "pre-limpers",
   "title": "When others just call",
   "summary": "Raise bigger over limpers, or join them cheaply",
   "minutes": 6,
   "goals": [
    "Pick the right raise size over one or more limpers",
    "Know which hands may call behind"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "One friend calls 1bb, the next one shrugs and calls too, and suddenly it is your turn. The opening charts do not cover this, yet at a home table it may be the most common spot of the night."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Limper",
       "def": "A player who entered the pot by only calling 1bb."
      },
      {
       "term": "Isolate",
       "def": "To raise over a limper so that you play against that one player, with everyone else folding."
      },
      {
       "term": "Call behind",
       "def": "To call 1bb after one or more others have limped."
      },
      {
       "term": "Suited connectors",
       "def": "Two cards of the same suit that are next to each other in rank, such as 8-7 of hearts."
      }
     ]
    },
    {
     "t": "p",
     "text": "Most limpers hold a hand that they like a little and do not love. With a strong hand you want to charge them for that. Raise, get the others out, and play against one weaker hand, best of all with you acting last."
    },
    {
     "t": "formula",
     "name": "Raise size over limpers",
     "expr": "2.5bb + 1bb for each limper",
     "lines": [
      "1 limper: 2.5 + 1 = 3.5bb",
      "2 limpers: 2.5 + 2 = 4.5bb",
      "3 limpers: 2.5 + 3 = 5.5bb",
      "From the blinds, add about 1bb more, because you will act first after the flop"
     ]
    },
    {
     "t": "spot",
     "id": "pre-aq-two-limpers",
     "title": "AQ behind two limpers",
     "format": "cash",
     "difficulty": 1,
     "street": "preflop",
     "pos": "BTN",
     "vs": "HJ",
     "stack": 100,
     "pot": 3.5,
     "toCall": 1,
     "hero": [
      "As",
      "Qd"
     ],
     "board": [],
     "story": "HJ calls 1bb and CO calls 1bb. You are on the button, and the blinds have not acted yet.",
     "options": [
      {
       "label": "Call 1bb",
       "grade": "mistake",
       "why": "AQ is likely the best hand now, and it wins far more often against one player than against four. A call lets everyone stay in for the minimum."
      },
      {
       "label": "Raise to 4.5bb",
       "grade": "best",
       "why": "Your normal 2.5bb plus 1bb for each of the 2 limpers. Weaker aces and queens may still pay, the blinds usually fold, and you act last."
      },
      {
       "label": "Raise to 2.5bb",
       "grade": "ok",
       "why": "Raising is right, but this size ignores the limpers. Each of them has to add only 1.5bb, so you will often play against several people."
      }
     ],
     "lesson": "pre-limpers"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "What the raise achieves",
     "text": "You make it 4.5bb, both blinds and the hijack fold, and the cutoff calls. The pot is 4.5 + 4.5 + 1 + 1.5 = 11.5bb. You have one opponent, the lead and the last word on every street. With a call you would often have shared a pot of about 5bb with four others."
    },
    {
     "t": "h",
     "text": "Which hands do what"
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "What to do"
     ],
     "rows": [
      [
       "TT or better, AQ, AK, AJs, KQs",
       "Raise"
      ],
      [
       "Small and middle pairs, such as 22 to 88",
       "Call behind, best with 2 or more limpers"
      ],
      [
       "Suited connectors and small suited aces, such as 87s or A6s",
       "Call behind in a late seat"
      ],
      [
       "Weak offsuit hands, such as K8o or Q9o",
       "Fold"
      ]
     ],
     "caption": "A guide for a typical home table. Hands in between, such as AJo, KTo or 99, raise most often from late seats."
    },
    {
     "t": "hand",
     "hero": [
      "5h",
      "5c"
     ],
     "board": [
      "Kd",
      "5s",
      "2c"
     ],
     "caption": "This is why small pairs like a cheap flop. You turn a pair into three of a kind on the flop about 1 time in 8 or 9. When it happens, someone with a king may pay you well. When it does not, you usually let the hand go for 1bb."
    },
    {
     "t": "quiz",
     "q": "Three players have limped, and you are on the button with 6-6. What is the simplest good play?",
     "cards": [
      "6s",
      "6d"
     ],
     "options": [
      "Fold, small pairs are too weak",
      "Raise to 2.5bb to test them",
      "Call 1bb and try to hit a third 6"
     ],
     "answer": 2,
     "why": "The price is small, you act last, and several players can pay you if a 6 comes. A raise to 2.5bb would only build a bigger pot for the whole table."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "The big blind sees the flop for free",
     "text": "If people limp and nobody raises, you may check in the big blind and see a flop at no extra cost. With weak cards, do that. With a strong hand, raise, because this is your only chance to make the limpers pay before the flop."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The tiny raise",
     "text": "Making it 2bb over three limpers changes very little. Each of them needs just 1bb more, so they usually all call. Your big pair is now in a bigger pot against the same crowd. Raise by the formula or leave it."
    }
   ],
   "check": [
    {
     "q": "One player limps in the hijack. You are on the button with a hand you want to raise. What is your size?",
     "options": [
      "3.5bb",
      "2bb",
      "2.5bb",
      "7bb"
     ],
     "answer": 0,
     "why": "Your normal 2.5bb plus 1bb for the one limper gives 3.5bb."
    },
    {
     "q": "What are you trying to do when you isolate a limper?",
     "options": [
      "Win a big pot from the whole table",
      "Play one weaker hand and act last",
      "See the flop as cheaply as possible"
     ],
     "answer": 1,
     "why": "The raise is meant to fold out the others and leave you with the player who showed a modest hand."
    },
    {
     "q": "Two players limp and the small blind folds. You are in the big blind with these cards. What now?",
     "cards": [
      "7c",
      "2h"
     ],
     "options": [
      "Raise to push them out",
      "Fold, 7-2 is the worst hand",
      "Call 1bb more",
      "Check and see the flop"
     ],
     "answer": 3,
     "why": "Your 1bb already matches the limps, so checking is free. Folding would give up a free flop, and a raise will usually be called."
    },
    {
     "q": "Which hand is the best candidate to call behind three limpers on the button?",
     "options": [
      "AK, to hide how strong it is",
      "KK, so that nobody folds",
      "8-7 suited, for a cheap flop"
     ],
     "answer": 2,
     "why": "Suited connectors want a cheap flop and several players who can pay. AK and KK are ahead now and should raise."
    }
   ]
  },
  {
   "id": "pre-facing-a-raise",
   "title": "When someone raises first",
   "summary": "Fold more, re-raise the best and a few bluffs, call in position",
   "minutes": 7,
   "goals": [
    "Spot hands that are often dominated and fold them",
    "Re-raise the best hands, and a few as a bluff, to the right size",
    "Choose good calling hands when you act last"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "When everyone folds to you, AJ offsuit is an open from any seat. This time UTG raises before you, and the same hand belongs in the muck. A raise in front of you is information, and it makes your cards worth less than they were a second ago."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "3-bet",
       "def": "The first re-raise before the flop. The big blind counts as bet one, the open as bet two, the re-raise as bet three."
      },
      {
       "term": "Dominated",
       "def": "Sharing a high card with a better hand while your other card is lower, such as AJ against AQ."
      },
      {
       "term": "In position",
       "def": "Acting after your opponent on the flop, turn and river."
      },
      {
       "term": "Out of position",
       "def": "Acting before your opponent on the flop, turn and river. The blinds are out of position against every other seat."
      }
     ]
    },
    {
     "t": "p",
     "text": "The hands to watch out for look strong and share a card with something stronger. See how a queen does against a jack when both players have an ace."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "Ah",
      "Qs"
     ],
     "villain": [
      "Ad",
      "Jc"
     ]
    },
    {
     "t": "showdown",
     "board": [
      "Ac",
      "8d",
      "6c",
      "3s",
      "2h"
     ],
     "players": [
      {
       "name": "You",
       "cards": [
        "Ad",
        "Js"
       ]
      },
      {
       "name": "UTG",
       "cards": [
        "As",
        "Qh"
       ]
      }
     ],
     "winner": "UTG",
     "caption": "The trouble with a dominated hand. You hit the ace you were hoping for, bet or call with confidence, and lose to the better kicker. AJ beats AQ only about 1 time in 4."
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "After an early raise (UTG, HJ)",
      "After a late raise (CO, BTN)"
     ],
     "rows": [
      [
       "QQ, KK, AA, AK",
       "3-bet",
       "3-bet"
      ],
      [
       "AQs, AJs, KQs, 99 to JJ",
       "Call or 3-bet",
       "Call or 3-bet"
      ],
      [
       "AQo",
       "Call or 3-bet, close against UTG",
       "Call or 3-bet"
      ],
      [
       "22 to 88",
       "Call in position if it is cheap",
       "Call in position"
      ],
      [
       "AJo, KQo",
       "Fold. On the button a 3-bet as a bluff is fine",
       "3-bet as a bluff, or fold"
      ],
      [
       "ATo, KJo, QJo",
       "Fold",
       "Fold, or 3-bet as a bluff now and then"
      ],
      [
       "A2s to A5s",
       "Fold",
       "3-bet as a bluff, or call on the button"
      ]
     ],
     "caption": "A simple guide for every seat except the big blind, which gets a better price. Hands that are not listed mostly fold, except on the button after a late raise: suited hands such as 76s can call there."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Whose raise is it?",
     "text": "UTG opens about 12% of hands and the button about 42%. Against the hands on the UTG chart, AJo wins only about 46% of the time. Against the button's list it wins about 60%. So always look at the seat before you look at the size of the raise."
    },
    {
     "t": "formula",
     "name": "3-bet size",
     "expr": "3 × the raise in position, 4 × out of position",
     "lines": [
      "CO opens to 2.5bb, you are on the button: 3 × 2.5 = 7.5bb",
      "CO opens to 2.5bb, you are in the small blind: 4 × 2.5 = 10bb"
     ]
    },
    {
     "t": "p",
     "text": "The larger size out of position makes up for acting first on later streets. In the small blind, mostly **3-bet or fold**. If you only call there, the big blind can join in or raise, and you will act first for the rest of the hand. So after an early raise, 3-bet QQ, KK, AA and AK, and play JJ, TT and AQs too: call or 3-bet. After a late raise, 3-bet all of 99 to JJ, AQ, AJ and KQ."
    },
    {
     "t": "spot",
     "id": "pre-aj-vs-utg",
     "title": "AJ after an early raise",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "HJ",
     "vs": "UTG",
     "stack": 100,
     "pot": 4,
     "toCall": 2.5,
     "hero": [
      "Ah",
      "Jc"
     ],
     "board": [],
     "story": "UTG raises to 2.5bb and it is your turn in the hijack. CO, BTN and both blinds still have to act.",
     "options": [
      {
       "label": "Raise to 7.5bb",
       "grade": "ok",
       "why": "It wins the pot when everyone folds, but the hands that continue are mostly AQ, AK and big pairs. As a bluff this works better on the button, with only the blinds behind you, or after a late raise."
      },
      {
       "label": "Call 2.5bb",
       "grade": "mistake",
       "why": "UTG often holds AQ, AK or a pair that beats you, and four players behind can still raise. When you pair your ace, a better kicker can cost you a lot."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "AJ offsuit is a fine open, but UTG's list is full of hands that dominate it. Folding costs you nothing here."
      }
     ],
     "lesson": "pre-facing-a-raise"
    },
    {
     "t": "spot",
     "id": "pre-ace-four-bluff",
     "title": "A small suited ace on the button",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BTN",
     "vs": "CO",
     "stack": 100,
     "pot": 4,
     "toCall": 2.5,
     "hero": [
      "Ah",
      "4h"
     ],
     "board": [],
     "story": "The cutoff raises to 2.5bb. You are on the button, so only the two blinds act after you. You have not raised for a while, and the cutoff is able to fold.",
     "options": [
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Safe, and it costs nothing. But this is a good moment for a bluff. If you re-raise only with QQ, KK, AA and AK, the others soon know what you have, and nobody pays you."
      },
      {
       "label": "Raise to 7.5bb",
       "grade": "best",
       "why": "A good bluff. The cutoff raises many hands that cannot stand a re-raise, and your ace makes AA and AK less likely. When somebody calls, you can still make a flush or a straight, and you act last."
      },
      {
       "label": "Call 2.5bb",
       "grade": "ok",
       "why": "Fine too, because you act last. But a call cannot win the pot right away, and the blinds can still join in or raise."
      }
     ],
     "lesson": "pre-facing-a-raise"
    },
    {
     "t": "quiz",
     "q": "The hijack raises to 2.5bb and you are on the button with these cards. Which play is best?",
     "cards": [
      "Qs",
      "Qd"
     ],
     "options": [
      "Fold, only aces are safe after a raise",
      "3-bet to about 7.5bb",
      "Call and wait for a good flop"
     ],
     "answer": 1,
     "why": "QQ is ahead of most hands that raised, and worse hands can call you. You act last, so three times the raise is enough."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Treating every raise the same",
     "text": "Calling a UTG raise with AJo because the same call worked against a cutoff raise is a costly habit. When you are unsure and someone in an early seat has raised, fold. You will get a better spot soon."
    }
   ],
   "check": [
    {
     "q": "Which hand is dominated by AK?",
     "options": [
      "A pair of 7s",
      "9-8 suited",
      "KJ offsuit"
     ],
     "answer": 2,
     "why": "KJ shares the king and has the lower second card. It wins only about 1 time in 4 against AK. The other two share no card with it."
    },
    {
     "q": "The cutoff raises to 2.5bb. You are in the small blind with AK. What is the standard size for your re-raise?",
     "cards": [
      "As",
      "Kc"
     ],
     "options": [
      "About 10bb",
      "About 5bb",
      "About 7.5bb",
      "About 20bb"
     ],
     "answer": 0,
     "why": "You will act first after the flop, so use 4 times the raise: 4 × 2.5 = 10bb."
    },
    {
     "q": "Why can you play more hands after a button raise than after a UTG raise?",
     "options": [
      "The button always bets less after the flop",
      "The button raises many more weak hands",
      "The rules give you a cheaper call"
     ],
     "answer": 1,
     "why": "The button opens about 42% of hands and UTG about 12%, so the average button hand is much weaker."
    },
    {
     "q": "The cutoff raises to 2.5bb and you are on the button. Which of these hands is the best one for a re-raise as a bluff?",
     "options": [
      "Jack-seven offsuit",
      "Ace-five of hearts",
      "A pair of 3s"
     ],
     "answer": 1,
     "why": "The ace makes AA and AK less likely, and these two cards can still make a flush or a straight when somebody calls. A small pair does better with a cheap call, and jack-seven has too little when it gets called."
    },
    {
     "q": "UTG raises to 2.5bb and everyone folds to you on the button. What is a sensible play with this hand?",
     "cards": [
      "Th",
      "Ts"
     ],
     "options": [
      "Fold, UTG must have aces",
      "Raise to 25bb to end the hand",
      "Limp by putting in 1bb",
      "Call 2.5bb, you act last"
     ],
     "answer": 3,
     "why": "A pair of tens is good enough to continue, and calling in position keeps the pot manageable. A call must match the full 2.5bb."
    }
   ]
  },
  {
   "id": "pre-big-blind",
   "title": "Defending the big blind",
   "summary": "A good price, a bad seat: what to call and fold",
   "minutes": 6,
   "goals": [
    "Explain why the big blind can call with more hands",
    "Choose between call, 3-bet and fold by raise size and seat"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Each time the button goes around the table, you post 1bb once before you see your cards. When someone raises, that 1bb gives you a discount on the call. The skill is to use the discount with the right hands and let the others go."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Defend",
       "def": "To call or raise when someone bets or raises, so that they do not win the pot without a fight. Defending your blind means calling or re-raising when someone raises before the flop."
      }
     ]
    },
    {
     "t": "formula",
     "name": "What a call costs you",
     "expr": "raise − the 1bb you already paid",
     "lines": [
      "The button raises to 2.5bb and the small blind folds: the pot is 2.5 + 0.5 + 1 = 4bb",
      "You add 2.5 − 1 = 1.5bb",
      "You see a flop with 5.5bb in the middle"
     ]
    },
    {
     "t": "p",
     "text": "Nobody else at the table gets such a deal. On the button you would pay the full 2.5bb for the same call. In the big blind your call also ends the betting round, so nobody can raise behind you."
    },
    {
     "t": "p",
     "text": "The bill comes later. After the flop you act before everyone except the small blind, on every street. So pick hands that can become something you are happy to bet or call with: pairs, suited cards, connected cards and high cards."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "9h",
      "8h"
     ],
     "villain": [
      "As",
      "Kd"
     ]
    },
    {
     "t": "p",
     "text": "Your 9-8 suited wins about 40% of the time, even against AK. Now tap your cards and change them to the king of hearts and the 4 of clubs. The king looks better than a nine, yet the hand drops to about 24%, because AK dominates it."
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "Raise to 2.5bb from BTN",
      "Raise to 2.5bb from UTG"
     ],
     "rows": [
      [
       "QQ, KK, AA, AK",
       "3-bet to 10bb",
       "3-bet to 10bb"
      ],
      [
       "22 to JJ, suited aces",
       "Call",
       "Call"
      ],
      [
       "Suited and connected: 98s, 76s",
       "Call",
       "Call"
      ],
      [
       "High offsuit: KTo, QJo, JTo",
       "Call",
       "Mostly fold, call AJo, AQo and KQo"
      ],
      [
       "Ace with a small card: A7o",
       "Call",
       "Fold"
      ],
      [
       "Offsuit and far apart: K4o, J5o, 94o",
       "Fold",
       "Fold"
      ]
     ],
     "caption": "A guide, with room for judgment in between. Some hands marked call are good bluffs for a 3-bet too, above all suited aces after a late raise."
    },
    {
     "t": "spot",
     "id": "pre-bb-vs-button",
     "title": "A small raise from the button",
     "format": "cash",
     "difficulty": 1,
     "street": "preflop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 4,
     "toCall": 1.5,
     "hero": [
      "9s",
      "7s"
     ],
     "board": [],
     "story": "Everyone folds to the button, who raises to 2.5bb. The small blind folds. You have 1bb in already.",
     "options": [
      {
       "label": "Call 1.5bb",
       "grade": "best",
       "why": "You pay 1.5bb to play for a 5.5bb pot against a seat that opens about 42% of hands. Suited, connected cards can make straights and flushes."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "Against such a wide raise and at this price, folding 9-7 suited gives up too much. If you fold hands like this, the button can steal from you all night."
      },
      {
       "label": "Raise to 10bb",
       "grade": "ok",
       "why": "A good bluff now and then, because the button raises many weak hands and has to fold most of them. It risks more than the cheap call, which does well too."
      }
     ],
     "lesson": "pre-big-blind"
    },
    {
     "t": "spot",
     "id": "pre-bb-vs-big-raise",
     "title": "A big raise from UTG",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "UTG",
     "stack": 100,
     "pot": 5.5,
     "toCall": 3,
     "hero": [
      "Kh",
      "Tc"
     ],
     "board": [],
     "story": "UTG raises to 4bb and everyone folds to you. You have 1bb in already.",
     "options": [
      {
       "label": "Raise to 16bb",
       "grade": "mistake",
       "why": "UTG shows strength from the earliest seat and will mostly continue with hands that beat you. You would play a huge pot, acting first, with king-ten."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "The call costs 3bb, twice as much as against a 2.5bb raise. UTG also holds many hands that dominate you, such as AK, KQ and AT."
      },
      {
       "label": "Call 3bb",
       "grade": "mistake",
       "why": "The discount is mostly gone and you will act first with a hand that is often dominated. Pairing your king against AK or KQ is an expensive way to lose."
      }
     ],
     "lesson": "pre-big-blind"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Seat first, then size",
     "text": "Defend more hands against late seats and fewer against early ones. Then look at the size: the bigger the raise, the more hands you fold. Against the small blind you can defend the most, because there you act last after the flop."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "That 1bb is gone",
     "text": "\"I have to protect my blind\" is how players lose far more than 1bb. Once posted, that chip belongs to the pot. Ask only whether these cards are worth the rest of the price."
    }
   ],
   "check": [
    {
     "q": "The button raises to 2.5bb and the small blind folds. How much more do you add to call in the big blind?",
     "options": [
      "2.5bb",
      "1bb",
      "1.5bb"
     ],
     "answer": 2,
     "why": "You have already posted 1bb, so 2.5 − 1 = 1.5bb completes the call."
    },
    {
     "q": "The button raises to 2.5bb. Which of these hands is the best one to fold in the big blind?",
     "options": [
      "8-7 suited",
      "Jack-five offsuit",
      "A pair of 4s",
      "Ace-six suited"
     ],
     "answer": 1,
     "why": "J5 offsuit seldom makes a strong hand, and when it pairs, it often has a poor kicker. The other three can grow into three of a kind, a straight or a flush."
    },
    {
     "q": "You hold A7 offsuit in the big blind. Against which 2.5bb raise is a call most reasonable?",
     "cards": [
      "Ac",
      "7d"
     ],
     "options": [
      "A raise from the button",
      "A raise from UTG",
      "A raise from the hijack"
     ],
     "answer": 0,
     "why": "The button raises many weak hands, so your ace is often ahead. Earlier seats hold better aces far more often."
    },
    {
     "q": "What makes many calls in the big blind harder to play than they look?",
     "options": [
      "You are not allowed to raise on the flop",
      "You must show your cards first",
      "You usually act first on later streets"
     ],
     "answer": 2,
     "why": "Only the small blind acts before you after the flop. You often have to decide without knowing what the raiser will do."
    }
   ]
  },
  {
   "id": "pre-facing-a-3-bet",
   "title": "When you get re-raised",
   "summary": "Fold most opens, call some, raise the very best",
   "minutes": 6,
   "goals": [
    "Sort your opening hands into 4-bet, call and fold",
    "Adjust to how often this player re-raises"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You open with a nice hand and someone makes it three times as much. It feels like a challenge. It is only a new price, and most of the hands you opened should say no to it."
    },
    {
     "t": "formula",
     "name": "The new price",
     "expr": "their 3-bet − your open",
     "lines": [
      "You open to 2.5bb in the CO, BTN makes it 7.5bb and the blinds fold",
      "You must add 7.5 − 2.5 = 5bb",
      "If you call, the pot is 7.5 + 7.5 + 1.5 = 16.5bb"
     ]
    },
    {
     "t": "p",
     "text": "That is three times the usual 5.5bb pot, before a single shared card is out. The player who re-raised also has a stronger list of hands than a player who just calls."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "4-bet",
       "def": "A raise over a 3-bet before the flop. A good size is a little over 2 times the 3-bet."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "The hand you opened",
      "After a normal 3-bet"
     ],
     "rows": [
      [
       "QQ, KK, AA, AK",
       "4-bet: 17bb to 19bb over a 7.5bb 3-bet"
      ],
      [
       "TT, JJ, AQs",
       "Call, above all when you act last"
      ],
      [
       "99, AQo, AJs, KQs",
       "Close: call in position, otherwise fold"
      ],
      [
       "ATo, KJo, small pairs, most others",
       "Fold"
      ]
     ],
     "caption": "With 100bb stacks. A 4-bet of 17bb to 19bb is about 2.3 to 2.5 times 7.5bb."
    },
    {
     "t": "p",
     "text": "Test a hand from the bottom row. You opened KJo in the cutoff and the button re-raises with AK. You both have a king, so when a king comes, AK still wins with the better kicker. You mostly need a jack, and you win only about 1 time in 4."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "Kd",
      "Jc"
     ],
     "villain": [
      "Ah",
      "Ks"
     ]
    },
    {
     "t": "spot",
     "id": "pre-qq-4bet",
     "title": "Queens get re-raised",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "CO",
     "vs": "BTN",
     "stack": 100,
     "pot": 11.5,
     "toCall": 5,
     "hero": [
      "Qh",
      "Qc"
     ],
     "board": [],
     "story": "You open to 2.5bb in the cutoff. The button, who has re-raised about once every dozen hands tonight, makes it 7.5bb. Both blinds fold.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "Only aces and kings are ahead of you, and this player re-raises often enough to hold many weaker hands. Queens are far too strong to give up."
      },
      {
       "label": "Raise to 18bb",
       "grade": "best",
       "why": "About 2.4 times the re-raise. Hands like JJ, TT and AQ may pay you, and AK has to put in a lot more to see the flop."
      },
      {
       "label": "Call 5bb",
       "grade": "ok",
       "why": "A reasonable play that keeps weaker hands in. You act first after the flop, though, and an ace or a king will often make life hard."
      }
     ],
     "lesson": "pre-facing-a-3-bet"
    },
    {
     "t": "spot",
     "id": "pre-tt-call-3bet",
     "title": "Tens with the last word",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 13,
     "toCall": 7.5,
     "hero": [
      "Ts",
      "Th"
     ],
     "board": [],
     "story": "You open to 2.5bb on the button and the small blind folds. The big blind re-raises to 10bb. This player fights back against the button fairly often.",
     "options": [
      {
       "label": "Call 7.5bb",
       "grade": "best",
       "why": "The big blind knows you open wide and re-raises more than aces and kings. Tens beat much of that list, and you act last on every street."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "Folding tens on the button to an active player is too careful. You would let the big blind push you off nearly every open."
      },
      {
       "label": "Raise to 23bb",
       "grade": "ok",
       "why": "It can win the pot at once. When you get called or pushed all-in, though, you mostly face bigger pairs and AK, so a call suits this hand better."
      }
     ],
     "lesson": "pre-facing-a-3-bet"
    },
    {
     "t": "p",
     "text": "Sometimes your 4-bet is answered with an all-in. With AA and KK, call. With QQ and AK it is close at 100bb: fold against a player who hardly ever does this, and call against one who does it often."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Count their re-raises",
     "text": "If someone re-raises once a night, believe it: fold even AQo and tens more often. If someone does it nearly every time the button goes around the table, their list is full of weaker hands, so call and 4-bet more. When you have not seen enough yet, use the table above."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "But I already put in 2.5bb",
     "text": "Those chips are in the pot, whoever wins it. Calling 5bb more to defend them turns a small loss into a bigger one. Opening and then folding to a re-raise is a normal part of good play."
    }
   ],
   "check": [
    {
     "q": "You open to 2.5bb in the cutoff, the button re-raises to 7.5bb and the blinds fold. You have this hand. What is the usual play?",
     "cards": [
      "Ks",
      "Jd"
     ],
     "options": [
      "Call 5bb, you already have 2.5bb in",
      "4-bet to show that you are not afraid",
      "Fold and wait for the next hand"
     ],
     "answer": 2,
     "why": "KJ offsuit is often dominated by the hands that re-raise, and you would act first after the flop. The 2.5bb is gone either way."
    },
    {
     "q": "Someone 3-bets to 7.5bb and you want to 4-bet with aces. Which size fits?",
     "options": [
      "9bb",
      "18bb",
      "45bb"
     ],
     "answer": 1,
     "why": "A 4-bet is a little over 2 times the 3-bet: 17bb to 19bb here. A raise to 9bb adds less than the minimum, and 45bb scares away weaker hands."
    },
    {
     "q": "Which of these two spots makes a call with JJ easier?",
     "options": [
      "You are on the button, the big blind 3-bets",
      "You are in UTG, the button 3-bets"
     ],
     "answer": 0,
     "why": "On the button you act last on every later street, and the big blind has more reason to re-raise your wide open."
    },
    {
     "q": "A quiet friend re-raises for the first time in three hours. How should that change your play?",
     "options": [
      "Call more, since they are due to be bluffing",
      "Fold more, since their list is very strong",
      "Change nothing, a 3-bet is always the same"
     ],
     "answer": 1,
     "why": "Players who seldom re-raise usually wait for the very best hands. Medium-strong hands such as AQo and TT lose value against them."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "pre-spot-at-utg",
   "title": "First to act with ace-ten",
   "format": "cash",
   "difficulty": 1,
   "street": "preflop",
   "pos": "UTG",
   "stack": 100,
   "pot": 1.5,
   "toCall": 1,
   "hero": [
    "Ad",
    "Tc"
   ],
   "board": [],
   "story": "You are first to act at a full table of six. Five players still have to decide after you.",
   "options": [
    {
     "label": "Raise to 2.5bb",
     "grade": "ok",
     "why": "One hand too many for this seat. It wins the blinds at times, but callers and re-raisers often hold AJ, AQ or AK. From the hijack on, this raise is right."
    },
    {
     "label": "Call 1bb",
     "grade": "mistake",
     "why": "You cannot win the blinds this way, and anyone behind you can raise. You would then hold a hand that often runs into a better ace, with no lead."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "ATo is on the chart from the hijack on. With five players behind you, a better ace or a big pair turns up too often."
    }
   ],
   "lesson": "pre-early-seats"
  },
  {
   "id": "pre-spot-loose-open",
   "title": "Opening at a table that calls",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "CO",
   "stack": 100,
   "pot": 1.5,
   "toCall": 1,
   "hero": [
    "Ah",
    "Qh"
   ],
   "board": [],
   "story": "UTG and HJ fold. So far tonight, every 2.5bb open has been called by two or three players, with all kinds of hands. You have not opened a pot yet.",
   "options": [
    {
     "label": "Raise to 3.5bb",
     "grade": "best",
     "why": "These players call anyway, so make them pay more with weaker hands. AQ suited is happy with a bigger pot. Keep this size for every hand you open tonight."
    },
    {
     "label": "Raise to 2.5bb",
     "grade": "ok",
     "why": "The standard size is never bad. At this table it wins a little less, since worse aces and queens would also call a bit more."
    },
    {
     "label": "Raise to 12bb",
     "grade": "mistake",
     "why": "You risk 12bb to win 1.5bb. Weaker aces and queens that would have paid you fold, and mostly the hands that beat you stay."
    }
   ],
   "lesson": "pre-opening-raise"
  },
  {
   "id": "pre-spot-steal-98",
   "title": "A steal on the button",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BTN",
   "stack": 100,
   "pot": 1.5,
   "toCall": 1,
   "hero": [
    "9c",
    "8d"
   ],
   "board": [],
   "story": "UTG, HJ and CO all fold. Only the two blinds are left, and both fold to raises quite often.",
   "options": [
    {
     "label": "Fold",
     "grade": "ok",
     "why": "A safe choice that costs you nothing. You do miss a small profit, because two players who fold often are ideal for a steal."
    },
    {
     "label": "Raise to 2.5bb",
     "grade": "best",
     "why": "98 offsuit is on the button's chart and on no other. You win 1.5bb when both fold, and when one calls, you act last with cards that can make a straight."
    },
    {
     "label": "Raise to 6bb",
     "grade": "mistake",
     "why": "The blinds are worth the same 1.5bb, but now you risk more than twice as much. When you do get action, you play a big pot with 9 high."
    }
   ],
   "lesson": "pre-late-seats"
  },
  {
   "id": "pre-spot-bb-kings",
   "title": "Kings and three limpers",
   "format": "cash",
   "difficulty": 1,
   "street": "preflop",
   "pos": "BB",
   "vs": "CO",
   "stack": 100,
   "pot": 4.5,
   "toCall": 0,
   "hero": [
    "Kc",
    "Kd"
   ],
   "board": [],
   "story": "HJ, CO and BTN all call 1bb and the small blind folds. You are in the big blind, last to act before the flop.",
   "options": [
    {
     "label": "Check",
     "grade": "mistake",
     "why": "A free flop is nice with weak cards. Kings are ahead now, and against three opponents an ace or a small two pair can beat them for free."
    },
    {
     "label": "Raise to 2bb",
     "grade": "mistake",
     "why": "Each limper needs just 1bb more, so expect all three to call. You still face the whole crowd, and you act first on the flop."
    },
    {
     "label": "Raise to 6.5bb",
     "grade": "best",
     "why": "2.5bb plus 1bb for each of 3 limpers is 5.5bb, and 1bb more because you act first later. Weaker hands pay now, and most of the crowd leaves."
    }
   ],
   "lesson": "pre-limpers"
  },
  {
   "id": "pre-spot-99-vs-hj",
   "title": "Nines against a raise",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BTN",
   "vs": "HJ",
   "stack": 100,
   "pot": 4,
   "toCall": 2.5,
   "hero": [
    "9d",
    "9s"
   ],
   "board": [],
   "story": "HJ raises to 2.5bb and CO folds. You are on the button, with only the blinds left behind you.",
   "options": [
    {
     "label": "Call 2.5bb",
     "grade": "best",
     "why": "Nines are at least a little ahead of every unpaired hand HJ can have, you act last, and a third nine can win a big pot. The call keeps the price low."
    },
    {
     "label": "Raise to 7.5bb",
     "grade": "ok",
     "why": "Many good players do this at times. For a simple game it is thinner: hands you beat often fold, and another raise from HJ would usually force you out."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "A middle pair on the button is one of the best hands to call with. HJ opens about 18% of hands, and many of those are two high cards that miss the flop."
    }
   ],
   "lesson": "pre-facing-a-raise"
  },
  {
   "id": "pre-spot-ak-small-blind",
   "title": "Ace-king in the small blind",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "SB",
   "vs": "CO",
   "stack": 100,
   "pot": 4,
   "toCall": 2,
   "hero": [
    "Ac",
    "Ks"
   ],
   "board": [],
   "story": "The cutoff raises to 2.5bb and the button folds. You have 0.5bb in, and the big blind acts after you.",
   "options": [
    {
     "label": "Raise to 7.5bb",
     "grade": "ok",
     "why": "The right idea, a little small. You will act first after the flop, so this price lets the cutoff call and enjoy position cheaply."
    },
    {
     "label": "Raise to 10bb",
     "grade": "best",
     "why": "AK dominates many hands the cutoff opens, such as AT and KQ. Four times the raise charges them for acting last and often wins the pot at once."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "AK is one of the best starting hands. The cutoff opens about 26% of hands, and only AA and KK leave you in real trouble."
    },
    {
     "label": "Call 2bb",
     "grade": "ok",
     "why": "You hide your strength, but the big blind gets a good price to join and you play first on every street. A 3-bet avoids both problems."
    }
   ],
   "lesson": "pre-facing-a-raise"
  },
  {
   "id": "pre-spot-k9-vs-sb",
   "title": "The small blind raises you",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BB",
   "vs": "SB",
   "stack": 100,
   "pot": 3.5,
   "toCall": 1.5,
   "hero": [
    "Kh",
    "9c"
   ],
   "board": [],
   "story": "Everyone folds to the small blind, who raises to 2.5bb. You are the only player left.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You would fold this against UTG. Here the raise comes from a seat that opens about 31% of hands, and you act last, so folding gives up too much."
    },
    {
     "label": "Raise to 7.5bb",
     "grade": "ok",
     "why": "Strong players mix this in. It can win the pot now, but when you get called or raised, K9 offsuit is often dominated."
    },
    {
     "label": "Call 1.5bb",
     "grade": "best",
     "why": "You pay 1.5bb to play for a 5bb pot. Against the small blind you have position after the flop, so you can defend more hands than against anyone else."
    }
   ],
   "lesson": "pre-big-blind"
  },
  {
   "id": "pre-spot-aq-vs-quiet",
   "title": "A quiet player wakes up",
   "format": "cash",
   "difficulty": 3,
   "street": "preflop",
   "pos": "HJ",
   "vs": "CO",
   "stack": 100,
   "pot": 11.5,
   "toCall": 5,
   "hero": [
    "As",
    "Qd"
   ],
   "board": [],
   "story": "You open to 2.5bb in the hijack. The cutoff makes it 7.5bb and everyone else folds. You have played four hours together and this is the cutoff's first re-raise. The only big pot they won was with aces.",
   "options": [
    {
     "label": "Raise to 18bb",
     "grade": "mistake",
     "why": "This player will fold very little that they chose to re-raise after four quiet hours. You put in 15.5bb more, and AA, KK, QQ and AK are happy to see it."
    },
    {
     "label": "Call 5bb",
     "grade": "mistake",
     "why": "This is fine against someone who re-raises often. Here you are usually behind, you act first, and pairing your ace can cost a lot when they hold AK or AA."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "A first re-raise in four hours points to QQ or better and AK. Against that list AQ offsuit wins only about 1 time in 4."
    }
   ],
   "lesson": "pre-facing-a-3-bet"
  }
 ]
});
