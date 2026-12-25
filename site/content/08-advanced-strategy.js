// Course 8: Advanced strategy
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "advanced-strategy",
 "title": "Advanced strategy",
 "level": "Advanced",
 "tagline": "Whole ranges, pressure and balance",
 "about": "See which player a board favors, bluff and defend at sound frequencies, choose bluffs with blockers and put pressure on good opponents.",
 "lessons": [
  {
   "id": "adv-range-advantage",
   "title": "Who the flop helps",
   "summary": "Compare both ranges with the flop before you bet",
   "minutes": 6,
   "goals": [
    "Say which player's range a flop suits",
    "Tell a better average hand from more of the very best hands",
    "Bet small and often on your flops, and check more on theirs"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You raise, one player calls, and the flop misses you. Sometimes a bet still works well, and sometimes it is asking for trouble. The difference is how the flop fits all the hands each of you can hold."
    },
    {
     "t": "p",
     "text": "Before the flop, every action shapes a range. A BTN raiser can hold AA, KK and AK. A BB who only called rarely has them, because most players would have raised again. Those missing hands decide who a flop belongs to."
    },
    {
     "t": "p",
     "text": "Ask two questions. First, whose **average** hand is better here? That player has the **range advantage** and can bet often. Second, who holds more of the **very best** hands? That player has the **nut advantage** and can make the pot big with less worry."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Range advantage",
       "def": "Your range, taken as a whole, is stronger on this board than your opponent's range."
      },
      {
       "term": "Nut advantage",
       "def": "You hold more of the very best possible hands on this board than your opponent does."
      }
     ]
    },
    {
     "t": "h",
     "text": "The same players, two flops"
    },
    {
     "t": "table",
     "head": [
      "Hands",
      "UTG raiser",
      "BB caller"
     ],
     "rows": [
      [
       "AA or KK on As Kd 4c",
       "6",
       "0"
      ],
      [
       "AK on As Kd 4c",
       "9",
       "0"
      ],
      [
       "Sets on 7h 6d 5c",
       "9",
       "9"
      ],
      [
       "76s, 75s, 65s on 7h 6d 5c",
       "0",
       "6"
      ],
      [
       "98s (a straight) on 7h 6d 5c",
       "0",
       "4"
      ]
     ],
     "caption": "Combinations. UTG uses the school's chart. We assume the BB would 3-bet QQ+ and AK, and calls with small pairs and the suited hands shown."
    },
    {
     "t": "p",
     "text": "On the first flop UTG owns the top of the board, so a small bet with most hands makes sense. On the second flop only the BB has straights and two pair, so UTG should check more. A BTN raiser also opens 98s, 98o, 76s, 75s and 65s, so BTN has straights and two pair there too. That makes 7-6-5 closer to even, and the easy advantage of the first flop is still gone."
    },
    {
     "t": "widget",
     "id": "range-chart",
     "pos": "BTN"
    },
    {
     "t": "p",
     "text": "Try it on the chart. Tap AA, KK and AKs, then 98s and 76s. The button raises all five. Now switch to UTG and tap the last two again: both are folds there. The wider the raiser's seat, the more low cards are in that range."
    },
    {
     "t": "spot",
     "id": "adv-lsn-ace-king-flop",
     "title": "Ace and king on the flop",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "Qs",
      "Ts"
     ],
     "board": [
      "Ah",
      "Kd",
      "4c"
     ],
     "story": "You raised to 2.5bb on the BTN and only the BB called. The BB checks to you.",
     "options": [
      {
       "label": "Check",
       "grade": "ok",
       "why": "A free card is fine, since a jack gives you the best straight. You do pass up a flop on which the BB must worry about AA, KK and AK."
      },
      {
       "label": "Bet 2bb",
       "grade": "best",
       "why": "This flop suits your range far better than the BB's. Betting 2bb to win 5.5bb needs folds only about 27% of the time, and a jack still gives you the top straight."
      },
      {
       "label": "Bet 10bb",
       "grade": "mistake",
       "why": "You risk 10bb to win 5.5bb, so with no help you need about 65% folds. The hands that miss this flop would have folded to 2bb as well."
      }
     ],
     "lesson": "adv-range-advantage"
    },
    {
     "t": "spot",
     "id": "adv-lsn-low-wet-flop",
     "title": "Two high cards, low flop",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 5.5,
     "toCall": 0,
     "hero": [
      "Ac",
      "Qd"
     ],
     "board": [
      "7s",
      "6s",
      "5d"
     ],
     "story": "You raised to 2.5bb on the BTN and only the BB called. The BB checks to you.",
     "options": [
      {
       "label": "Bet 5.5bb",
       "grade": "mistake",
       "why": "The BB has plenty of pairs, straights and draws that will not fold. You build a big pot with ace high on a flop where your range has no clear edge."
      },
      {
       "label": "Bet 2bb",
       "grade": "ok",
       "why": "A small bet can work against someone who folds a lot. Expect many calls here, and some check-raises that push you off your hand."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "The BB has plenty of sets, two pairs, straights and pairs here, so your range has no clear edge. Take the free card, since an ace or a queen may give you the best hand."
      }
     ],
     "lesson": "adv-range-advantage"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Looking only at your own two cards",
     "text": "Many players bet when they hit and check when they miss, whatever the flop. Start with both ranges, then look at your own hand. A strong hand can still bet on a flop that suits the caller. You just bet fewer hands there."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A quick table rule",
     "text": "You raised and one player called. If the flop has an ace or king and few draws, lean toward a small bet. If it has three close cards between 4 and 9, lean toward a check. It is a shortcut, so adjust when your opponent does something unusual. The practice table's coach checks hands with nothing, so betting them because the board suits you is the next step up."
    }
   ],
   "check": [
    {
     "q": "Why does a flop of Ah Kd 4c suit the player who raised before the flop?",
     "options": [
      "The raiser always gets to act last on every street",
      "The caller would usually have 3-bet AA, KK and AK",
      "The caller always folds without an ace",
      "High cards make straight and flush draws more likely"
     ],
     "answer": 1,
     "why": "The raiser can still hold AA, KK and AK. A caller would usually have raised again with those hands, so they are mostly missing."
    },
    {
     "q": "UTG raised and the BB called. Which flop should UTG check most often?",
     "options": [
      "Ks 7d 2c",
      "Ad Kh 4s",
      "7h 6d 5c",
      "As 9d 3h"
     ],
     "answer": 2,
     "why": "UTG opens no hand that makes a straight or two pair here. The BB can hold 98s, 76s, 75s and 65s."
    },
    {
     "q": "What does nut advantage mean?",
     "options": [
      "Your hand is the best one possible",
      "You are the last player to act",
      "More of your hands contain a pair",
      "Your range has more of the very best hands"
     ],
     "answer": 3,
     "why": "It compares ranges and looks only at the top: sets, straights and other hands that want a very big pot."
    },
    {
     "q": "You are UTG with a pair of kings on 7h 6d 5c and the BB checks. What is a sound way to think about it?",
     "cards": [
      "Ks",
      "Kc"
     ],
     "board": [
      "7h",
      "6d",
      "5c"
     ],
     "options": [
      "Bet for value, and expect more trouble than on 9-4-2",
      "Always check, since a flop like this suits the BB better",
      "Move all-in to protect the pair",
      "Bet only if one king is a heart"
     ],
     "answer": 0,
     "why": "The board tells you how often to bet with your whole range. A good hand can still bet for value, because worse pairs and draws will call."
    }
   ]
  },
  {
   "id": "adv-keep-betting",
   "title": "When to keep betting",
   "summary": "Choose the turns and rivers that deserve another bet",
   "minutes": 6,
   "goals": [
    "Sort turn cards into good and bad ones for a second bet",
    "Plan the turn before you bet the flop",
    "Know which hands bet on and which slow down"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You bet the flop with nothing much and got called. The next card is where many players go wrong: some always fire again, others always stop. Let the new card decide."
    },
    {
     "t": "p",
     "text": "Bet again when the turn helps **you** more than **them**. It can help in two ways. It can improve your own hand or give it a draw. Or it can fit the strong hands in your range better than the hands that just called."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Barrel",
       "def": "Another bet on a later street by the player who bet the street before. A bet on flop, turn and river is a triple barrel."
      },
      {
       "term": "Blank",
       "def": "A new card that changes almost nothing for either player."
      }
     ]
    },
    {
     "t": "hand",
     "hero": [
      "Ks",
      "Js"
     ],
     "board": [
      "Qs",
      "8d",
      "3c"
     ],
     "caption": "You opened on the BTN, the BB called, and you bet 2bb into 5.5bb. The BB calls again, so the pot is 9.5bb. Say the BB holds Qd Td. You are behind, and the turn matters a lot."
    },
    {
     "t": "table",
     "head": [
      "Turn card",
      "What it does for you",
      "Plan"
     ],
     "rows": [
      [
       "5s",
       "Flush draw plus three kings: 27.3% to win",
       "Bet again"
      ],
      [
       "Ah",
       "Fits your range, and a ten makes a straight: 13.6%",
       "Bet often"
      ],
      [
       "5h",
       "Only three kings help: 6.8%",
       "Mostly give up"
      ],
      [
       "8h",
       "Callers with an eight now have three of them",
       "Mostly check"
      ]
     ],
     "caption": "Your chance to win is against Qd Td only."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "Ks",
      "Js"
     ],
     "villain": [
      "Qd",
      "Td"
     ],
     "board": [
      "Qs",
      "8d",
      "3c",
      "5s"
     ]
    },
    {
     "t": "p",
     "text": "Now tap the 5 of spades and change it to the 5 of hearts, then to the ace of hearts. One card moves you from more than 1 in 4 to about 1 in 15. When a bluff gets called, that backup is what you have left."
    },
    {
     "t": "h",
     "text": "Plan before the flop bet"
    },
    {
     "t": "p",
     "text": "On Qs 8d 3c with Ks Js, count the turns you like. There are 10 spades. Then add the kings, aces, tens and nines in the other suits, 3 of each, so 12 more. That is 22 of the 47 unseen cards. A bluff with many good turns is a good flop bet. A hand with almost none is a better check."
    },
    {
     "t": "list",
     "items": [
      "**Strong value**, such as three eights or AQ on this flop: plan to bet turn and river, and slow down if an obvious draw gets there.",
      "**Draws and hands with backup**: bet again when the turn adds a draw or suits your range.",
      "**Medium hands**, such as a pair of jacks here: often check the turn. Better hands call a second bet and worse ones fold."
     ]
    },
    {
     "t": "spot",
     "id": "adv-lsn-turn-pairs-eight",
     "title": "The turn pairs the board",
     "format": "cash",
     "difficulty": 2,
     "street": "turn",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 9.5,
     "toCall": 0,
     "hero": [
      "Ks",
      "Js"
     ],
     "board": [
      "Qs",
      "8d",
      "3c",
      "8h"
     ],
     "story": "You raised to 2.5bb on the BTN and the BB called. You bet 2bb on the flop and the BB called. The BB checks the turn.",
     "options": [
      {
       "label": "Check",
       "grade": "best",
       "why": "The hands that called with a pair of eights now have three of a kind, and you gained nothing. Take a free river card and hope for a king."
      },
      {
       "label": "Bet 6.5bb",
       "grade": "mistake",
       "why": "This card helps the caller more than you. If you get called, a king is your only real help, 3 cards of 46."
      },
      {
       "label": "Bet 2.5bb",
       "grade": "ok",
       "why": "A small bet costs little and may move ace high off the pot. Pairs of queens and eights call easily, so do not make it a habit."
      }
     ],
     "lesson": "adv-keep-betting"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "If the river misses too",
     "text": "A third bluff needs a believable story and a player who can fold. If either one is missing, check and give up the pot. Saving that last bet is a good result, because river bets are often the biggest ones."
    }
   ],
   "check": [
    {
     "q": "You bet Ks Js on Qs 8d 3c and got called. Which turn card is best for a second bet?",
     "cards": [
      "Ks",
      "Js"
     ],
     "board": [
      "Qs",
      "8d",
      "3c"
     ],
     "options": [
      "8c",
      "5h",
      "2s",
      "3h"
     ],
     "answer": 2,
     "why": "A spade gives you a flush draw on top of the three kings, so you can still win when a call comes."
    },
    {
     "q": "Why is an ace on the turn often a good card for the player who raised?",
     "options": [
      "The raiser still has more aces than the caller",
      "It is always a blank",
      "It removes every draw from the board",
      "Callers never have an ace"
     ],
     "answer": 0,
     "why": "Many ace-high hands without a pair folded to the flop bet, while the raiser would bet the flop with lots of them. So the ace suits the raiser's story."
    },
    {
     "q": "The flop was Qs 8d 3c and your bet was called. Why is an 8 a poor turn for bluffing?",
     "options": [
      "It completes a flush",
      "It makes your king worthless",
      "It gives the caller a free card",
      "An eight now makes three of a kind"
     ],
     "answer": 3,
     "why": "Middle pairs are a normal part of a flop caller's range. They just got much stronger and will rarely fold."
    },
    {
     "q": "When should you think about which turn cards are good for you?",
     "options": [
      "After the opponent calls the flop",
      "Before you bet the flop",
      "Once you see the river",
      "Only when you have a draw"
     ],
     "answer": 1,
     "why": "A flop bluff is worth more when many turn cards let you bet again. Counting them first tells you whether to start."
    }
   ]
  },
  {
   "id": "adv-check-raise",
   "title": "The check-raise",
   "summary": "A strong answer when you have to act first",
   "minutes": 6,
   "goals": [
    "Choose strong hands and good draws for a check-raise",
    "Size the raise and know what it costs the bettor",
    "Know which opponents and flops to use it on"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "When you call from the BB, you act before the raiser on every later street and know less when you decide. The check-raise is your best tool against that. It turns their easy bet into a hard decision."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Check-raise",
       "def": "You check, an opponent bets, and you raise in the same betting round."
      }
     ]
    },
    {
     "t": "p",
     "text": "Raise with two kinds of hands. The first is **very strong** hands, such as sets and two pair, which want a big pot. The second is **good draws**, which can win at once and can still improve when called. Good and medium pairs usually just call, since they do well in a smaller pot."
    },
    {
     "t": "formula",
     "name": "The size: about 3 times the bet",
     "expr": "pot + bet + your raise",
     "lines": [
      "Pot 5.5bb, BTN bets 2bb: 7.5bb in the middle",
      "You raise to 6.5bb: now 14bb in the middle",
      "BTN must add 4.5bb to continue",
      "If BTN calls, the turn pot is 5.5 + 6.5 + 6.5 = 18.5bb"
     ]
    },
    {
     "t": "h",
     "text": "Three hands on one flop"
    },
    {
     "t": "spot",
     "id": "adv-lsn-set-check-raise",
     "title": "A set in the big blind",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 7.5,
     "toCall": 2,
     "hero": [
      "3s",
      "3d"
     ],
     "board": [
      "8h",
      "6h",
      "3c"
     ],
     "story": "BTN raised to 2.5bb and you called in the BB. You checked, and BTN bets 2bb into 5.5bb.",
     "options": [
      {
       "label": "Raise to 6.5bb",
       "grade": "best",
       "why": "You want a big pot, and hands like overpairs, eights and hearts can pay now. If you wait, a third heart can scare them or beat you."
      },
      {
       "label": "Call 2bb",
       "grade": "ok",
       "why": "This hides your hand and keeps bluffs in. You also let draws see a cheap turn, and it becomes harder to get the whole stack in."
      },
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "Three of a kind is one of the best hands possible here. Only 88 and 66 are ahead of you."
      }
     ],
     "lesson": "adv-check-raise"
    },
    {
     "t": "hand",
     "hero": [
      "Ah",
      "4h"
     ],
     "board": [
      "8h",
      "6h",
      "3c"
     ],
     "caption": "The best flush draw plus an ace that may be good if it pairs. Raising to 6.5bb can win the pot now, and calling 2bb is fine too. Even against two jacks you win about 47% of the time. Raise more often against players who can fold."
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "Ah",
      "4h"
     ],
     "villain": [
      "Jc",
      "Jd"
     ],
     "board": [
      "8h",
      "6h",
      "3c"
     ]
    },
    {
     "t": "spot",
     "id": "adv-lsn-top-pair-call",
     "title": "Top pair facing a small bet",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 7.5,
     "toCall": 2,
     "hero": [
      "Kc",
      "8c"
     ],
     "board": [
      "8h",
      "6h",
      "3c"
     ],
     "story": "BTN raised to 2.5bb and you called in the BB. You checked, and BTN bets 2bb into 5.5bb.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You hold top pair with a king kicker against a small bet. You need to win only about 21% of the time, and you win far more than that."
      },
      {
       "label": "Raise to 6.5bb",
       "grade": "ok",
       "why": "It can work against players who call with worse eights and draws. Against most, worse hands fold and better ones stay, so you win less."
      },
      {
       "label": "Call 2bb",
       "grade": "best",
       "why": "A call keeps BTN's bluffs and weaker pairs in the pot. Your hand is good, and it does not want to play for 100bb."
      }
     ],
     "lesson": "adv-check-raise"
    },
    {
     "t": "list",
     "items": [
      "**Best targets**: players who bet almost every flop after they raise. Their range is full of missed hands.",
      "**Best flops**: low ones with close ranks, such as 7-6-5 or 8-6-3, which suit a caller more than A-K-4 does.",
      "**In a home game**: friends like to call, so lean toward strong hands and raise fewer draws."
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Raising top pair by habit",
     "text": "Check-raising top pair often folds out every worse hand and leaves you against better ones. Before you raise a pair, name the worse hands that would call. If you cannot find enough, just call."
    }
   ],
   "check": [
    {
     "q": "BTN bets 2bb into 5.5bb and you check-raise to 6.5bb. How much more must BTN put in to call?",
     "options": [
      "6.5bb",
      "4.5bb",
      "2bb",
      "8.5bb"
     ],
     "answer": 1,
     "why": "BTN already has 2bb in, so matching 6.5bb takes 4.5bb more."
    },
    {
     "q": "On 8h 6h 3c in the BB, which of these is the best check-raise after BTN bets small?",
     "board": [
      "8h",
      "6h",
      "3c"
     ],
     "options": [
      "Kc 8c",
      "As 6c",
      "Tc Td",
      "6c 6d"
     ],
     "answer": 3,
     "why": "Three sixes is a very strong hand and wants a big pot. The others are single pairs that usually do better by calling."
    },
    {
     "q": "Why is the nut flush draw a good hand to check-raise?",
     "options": [
      "It can win right away or improve later",
      "It is already ahead of any pair",
      "It always makes the flush by the river",
      "A draw may never just call"
     ],
     "answer": 0,
     "why": "You win when they fold now, and when they call you still have 9 flush cards, sometimes with extra outs."
    },
    {
     "q": "Against which player does a check-raise with a draw work best?",
     "options": [
      "One who calls every bet to the river",
      "One who checks unless very strong",
      "One who bets most flops and can fold",
      "One who is almost out of chips"
     ],
     "answer": 2,
     "why": "Someone who bets most flops has many weak hands, and your raise makes money only if those hands can fold."
    }
   ]
  },
  {
   "id": "adv-light-3bets",
   "title": "Bluffing with a 3-bet",
   "summary": "Add a few bluffs that still play well when called",
   "minutes": 6,
   "goals": [
    "Pick good hands for a bluff 3-bet",
    "Choose which openers to attack",
    "Know your plan when the 3-bet gets called"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "If you re-raise only with QQ or better and AK, attentive players notice. They fold, and your aces win only the blinds and one small raise. A few well-chosen bluffs give them a reason to call."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Light 3-bet",
       "def": "A re-raise before the flop with a hand that is weaker than your value hands, made to win the pot at once or to play well when called."
      }
     ]
    },
    {
     "t": "h",
     "text": "Why small suited aces"
    },
    {
     "t": "list",
     "items": [
      "**The ace gets in their way.** With one ace in your hand, AA drops from 6 combinations to 3 and AK from 16 to 12.",
      "**They can still win.** A5s wins about 1 time in 3 against QQ and a little less often against AK.",
      "**They make big hands.** You can hit the best flush, or a straight with the small card.",
      "**They lose little by leaving your calling range.** A2s to A5s seldom make a strong top pair, while AQs and AJs do well as calls."
     ]
    },
    {
     "t": "widget",
     "id": "equity",
     "hero": [
      "As",
      "5s"
     ],
     "villain": [
      "Qh",
      "Qd"
     ]
    },
    {
     "t": "formula",
     "name": "The price of the bluff",
     "expr": "risk / (risk + what is in the middle)",
     "lines": [
      "BTN opens to 2.5bb, SB folds: 2.5 + 0.5 + 1 = 4bb in the middle",
      "You have 1bb in already, so a raise to 10bb risks 9bb more",
      "9 / (9 + 4) = 69% folds with a hand that could never win"
     ]
    },
    {
     "t": "p",
     "text": "A5s does win sometimes, so it needs fewer folds. If it always got back a full third of the 20.5bb pot when called, about 35% folds would be enough. A third of 20.5bb is 6.8bb, so each call costs you 9 − 6.8 = 2.2bb, and 2.2 / (2.2 + 4) = 35%. You act first after the flop and can be raised again, so the real number is likely somewhere between 35% and 69%."
    },
    {
     "t": "h",
     "text": "Aim at wide openers"
    },
    {
     "t": "p",
     "text": "BTN opens about 42% of hands, UTG about 12%. With As 4s in your hand, the UTG chart has 145 combinations left and 27 of them are QQ+ or AK, almost 1 in 5. The BTN chart has 491 left with the same 27 big hands, about 1 in 18. So bluff the BTN and mostly leave UTG alone."
    },
    {
     "t": "spot",
     "id": "adv-lsn-ace-four-button",
     "title": "A small suited ace in the BB",
     "format": "cash",
     "difficulty": 2,
     "street": "preflop",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 4,
     "toCall": 1.5,
     "hero": [
      "As",
      "4s"
     ],
     "board": [],
     "story": "Everyone folds to the BTN, who raises to 2.5bb. The SB folds. This BTN raises often and is able to fold.",
     "options": [
      {
       "label": "Fold",
       "grade": "mistake",
       "why": "You need only 1.5bb more to play for a 5.5bb pot, against a wide opener. A suited ace is too good to throw away."
      },
      {
       "label": "Raise to 10bb",
       "grade": "best",
       "why": "BTN's range is wide, your ace removes some of the hands that would raise again, and you can still make strong hands when called."
      },
      {
       "label": "Call 1.5bb",
       "grade": "ok",
       "why": "A solid choice at a good price, and the better one against a BTN who never folds to a re-raise."
      }
     ],
     "lesson": "adv-light-3bets"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The plan when you get called",
     "text": "The pot is 20.5bb and you have 90bb behind. The stack-to-pot ratio (SPR) is the stack left divided by the pot: 90 / 20.5 = 4.4. The first lesson of The complete player shows how to plan with this number. With As 5s on Ah Tc 4d, bet about 7bb: smaller pairs can call, and you stay careful if you are raised. On Ks Qd 9h with nothing, checking and giving up is fine."
    },
    {
     "t": "widget",
     "id": "spr",
     "stack": 90,
     "pot": 20.5
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Bluffing friends who always call",
     "text": "A light 3-bet needs folds. If someone calls every re-raise, 3-bet more of your good hands, such as AQs, JJ and TT, and just call or fold the small aces."
    }
   ],
   "check": [
    {
     "q": "Why is A5s a better 3-bet bluff than 98s against a player who continues only with big pairs and AK?",
     "options": [
      "It makes top pair or better on most flops",
      "It is a favorite against QQ",
      "Your ace makes AA and AK less likely",
      "It is strong enough to call an all-in"
     ],
     "answer": 2,
     "why": "Your ace cuts AA from 6 combinations to 3 and AK from 16 to 12. So you run into a hand that continues less often."
    },
    {
     "q": "Which player is the best target for a light 3-bet?",
     "options": [
      "A UTG opener who plays few hands",
      "A BTN opener who can fold",
      "A BTN opener who calls every re-raise",
      "Someone who only called 1bb in the SB"
     ],
     "answer": 1,
     "why": "You need a wide opening range and a player who folds the weak part of it."
    },
    {
     "q": "BTN opened to 2.5bb and you made it 10bb from the BB with a small suited ace. BTN calls. What now?",
     "options": [
      "Bet the pot on every flop",
      "Check and fold every flop, even with a pair",
      "Move all-in to finish the bluff",
      "Bet good flops, and give up on many bad ones"
     ],
     "answer": 3,
     "why": "You have about 90bb behind and a 20.5bb pot. There is room to bet the flops that suit you and to stop on the others."
    },
    {
     "q": "A friend calls every 3-bet and folds none. How should you change your 3-betting?",
     "options": [
      "Re-raise only good hands",
      "Add more small suited aces",
      "Use a smaller size with bluffs",
      "Stop re-raising completely"
     ],
     "answer": 0,
     "why": "Bluffs earn nothing when nobody folds. Good hands earn more, because worse ones pay the bigger price."
    }
   ]
  },
  {
   "id": "adv-balance",
   "title": "Value and bluffs in balance",
   "summary": "Mix bluffs with strong hands in the right share",
   "minutes": 6,
   "goals": [
    "Match the share of river bluffs to your bet size",
    "Choose big and small bets for the right hands",
    "Know when to ignore balance"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Picture an opponent who has worked out that you bet the river only with great hands. They fold every time, and your best hands win nothing extra. The cure is a measured dose of bluffs."
    },
    {
     "t": "p",
     "text": "On the river no more cards come, so the decision is pure price. Take a caller whose hand beats only your bluffs. Facing a pot-size bet, that caller needs to win 33% of the time. If fewer than 33% of your bets are bluffs, they should fold. If more are, they should call. At exactly 33%, calling and folding earn them the same. That is a **balanced** bet."
    },
    {
     "t": "formula",
     "name": "Share of bluffs in a balanced river bet",
     "expr": "bet / (pot + 2 × bet)",
     "lines": [
      "Pot 10bb, you bet 10bb",
      "The caller pays 10bb to win 20bb",
      "10 / (10 + 2 × 10) = 33%: 1 bluff for every 2 value hands"
     ]
    },
    {
     "t": "table",
     "head": [
      "River bet",
      "Bluffs",
      "Value to bluff",
      "With 12 value combos"
     ],
     "rows": [
      [
       "Third of the pot",
       "20%",
       "4 to 1",
       "3 bluffs"
      ],
      [
       "Half pot",
       "25%",
       "3 to 1",
       "4 bluffs"
      ],
      [
       "Full pot",
       "33%",
       "2 to 1",
       "6 bluffs"
      ],
      [
       "Twice the pot",
       "40%",
       "3 to 2",
       "8 bluffs"
      ]
     ],
     "caption": "Bigger bets give the caller a worse price, so they allow more bluffs."
    },
    {
     "t": "widget",
     "id": "bluff-math",
     "bet": 100
    },
    {
     "t": "p",
     "text": "Read the third number, the bluffs in a balanced river bet. Slide to 50 and to 200 and compare it with the table."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Counting it out on a real river",
     "text": "The board is Kd 9s 4c 7h 2s and you bet the pot, 10bb into 10bb. Say you bet KK, 99, 77 and 44 for value: 3 combinations each, so 12. Add 6 missed straight draws, such as the four QJ suited and two of the four JT suited. If they always fold, you win 10bb. If they always call, you win 20bb two times in three and lose 10bb one time in three. That is also 10bb on average."
    },
    {
     "t": "quiz",
     "q": "You have 9 value combinations on the river and bet half the pot. About how many bluffs make a balanced mix?",
     "options": [
      "9",
      "6",
      "3",
      "1"
     ],
     "answer": 2,
     "why": "Half pot allows 25% bluffs, which is 3 value hands for each bluff. Nine value hands go with 3 bluffs."
    },
    {
     "t": "h",
     "text": "Which hands like which size"
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Polarized",
       "def": "A betting range made of very strong hands and bluffs, with few hands in between."
      },
      {
       "term": "Balanced",
       "def": "Mixed in such a way that the opponent gains nothing by always calling or always folding."
      }
     ]
    },
    {
     "t": "p",
     "text": "Big bets fit a polarized range, because medium hands gain little from a size that only better hands call. Small bets fit hands that are good without being great. Top pair with a fair kicker can get called by worse pairs for a third of the pot."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Bluffing callers for the sake of balance",
     "text": "Balance protects you against tough opponents who watch your play. Against a friend who calls everything, those 6 bluffs lose 10bb each, and betting only the 12 value hands wins more. There, bluff less and bet your good hands bigger."
    }
   ],
   "check": [
    {
     "q": "You bet the full pot on the river with 8 value combinations. How many bluffs keep it balanced?",
     "options": [
      "2",
      "4",
      "8",
      "16"
     ],
     "answer": 1,
     "why": "A pot-size bet goes with 2 value hands for each bluff, so 8 value hands go with 4 bluffs."
    },
    {
     "q": "What happens to the balanced share of bluffs when you bet bigger?",
     "options": [
      "It goes up",
      "It goes down",
      "It stays at one third",
      "It drops to zero"
     ],
     "answer": 0,
     "why": "A bigger bet gives the caller a worse price, so a call has to win more often to pay. That leaves room for more bluffs."
    },
    {
     "q": "Which hand suits a small river bet best?",
     "options": [
      "The nuts",
      "A missed straight draw",
      "A full house",
      "Top pair with a medium kicker"
     ],
     "answer": 3,
     "why": "It is ahead of many hands and behind some. A small bet lets worse pairs call and keeps the loss low when you are beaten."
    },
    {
     "q": "Your friend has called every river bet tonight. What should you do with your bluffs?",
     "options": [
      "Keep exactly one bluff for every two value hands",
      "Make them bigger",
      "Mostly stop, and bet good hands bigger",
      "Bluff more, since a fold is due"
     ],
     "answer": 2,
     "why": "Balance is protection against opponents who adjust. A caller who never folds gives your bluffs nothing to win."
    }
   ]
  },
  {
   "id": "adv-defending",
   "title": "How often to defend",
   "summary": "Continue often enough that bluffs stop paying",
   "minutes": 6,
   "goals": [
    "Work out the minimum defense frequency for any bet",
    "Use it to split a range into continue and fold",
    "Know when to fold more than the number says"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Fold every time you miss, and a sharp opponent can bet any two cards and make money. One short sum tells you how much folding is too much."
    },
    {
     "t": "formula",
     "name": "Minimum defense frequency",
     "expr": "pot / (pot + bet)",
     "lines": [
      "The pot is 10bb and they bet 10bb",
      "10 / (10 + 10) = 50%",
      "Continue with at least half of the hands you still have"
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Minimum defense frequency",
       "def": "The share of your range that must call or raise so that a bluff with no chance to win makes no profit. Often shortened to MDF."
      }
     ]
    },
    {
     "t": "p",
     "text": "Here is why. They risk 10bb to win 10bb, so the bluff breaks even when you fold half the time. If you fold 70%, any hand at all earns them 0.7 × 10 − 0.3 × 10 = 4bb per bluff. Raises count as continuing, just like calls."
    },
    {
     "t": "table",
     "head": [
      "Bet",
      "Continue with",
      "Out of 40 combos"
     ],
     "rows": [
      [
       "Half pot",
       "66.7%",
       "about 27"
      ],
      [
       "2/3 pot",
       "60%",
       "24"
      ],
      [
       "Full pot",
       "50%",
       "20"
      ],
      [
       "Twice the pot",
       "33.3%",
       "about 13"
      ]
     ]
    },
    {
     "t": "widget",
     "id": "bluff-math",
     "bet": 50
    },
    {
     "t": "p",
     "text": "Look at the second number, how often a defender continues. A small bet asks you to continue with a lot, since it risks so little."
    },
    {
     "t": "h",
     "text": "Splitting 40 combinations"
    },
    {
     "t": "table",
     "head": [
      "Your hands on Kh 9c 3d 6s 2h",
      "Combos",
      "Running total"
     ],
     "rows": [
      [
       "33, 66, K9s, 96s",
       "10",
       "10"
      ],
      [
       "KQ",
       "12",
       "22"
      ],
      [
       "KJ",
       "12",
       "34"
      ],
      [
       "A9s, T9s",
       "6",
       "40"
      ]
     ],
     "caption": "One example range: you called BTN's bets on the flop and turn from the BB and reach the river with these 40."
    },
    {
     "t": "p",
     "text": "Against a pot-size bet you want about the best 20: every set and two pair, and nearly all of KQ. KJ and the nines fold. Against half pot you want about 27, so all of KQ and some of KJ join in. The same hand can be a call against one size and a fold against another."
    },
    {
     "t": "spot",
     "id": "adv-lsn-kq-river",
     "title": "King-queen on the river",
     "format": "cash",
     "difficulty": 3,
     "street": "river",
     "pos": "BB",
     "vs": "BTN",
     "stack": 100,
     "pot": 43,
     "toCall": 21.5,
     "hero": [
      "Kd",
      "Qc"
     ],
     "board": [
      "Kh",
      "9c",
      "3d",
      "6s",
      "2h"
     ],
     "story": "You called BTN's 2.5bb raise in the BB, then 2bb on the flop and 6bb on the turn. The pot was 21.5bb and BTN now bets 21.5bb. BTN is a good player who bluffs sometimes.",
     "options": [
      {
       "label": "Call 21.5bb",
       "grade": "best",
       "why": "KQ sits right after your 10 sets and two pairs, so it belongs in the half that continues. You need to win 33% of the time, and a player who mixes in bluffs gives you that."
      },
      {
       "label": "Raise all-in",
       "grade": "mistake",
       "why": "Worse hands fold and better ones call. A hand that beats only bluffs and the odd weaker pair gains nothing by raising."
      },
      {
       "label": "Fold",
       "grade": "ok",
       "why": "Right against someone who almost never bluffs a river. Against a good player, folding KQ here leaves you defending only 10 of 40 hands."
      }
     ],
     "lesson": "adv-defending"
    },
    {
     "t": "list",
     "items": [
      "**Players who rarely bluff**: fold more than the number says. There is nothing to protect against.",
      "**Pots with three or more players**: the job is shared, so you alone need to defend less.",
      "**Boards that suit the bettor's range**: continue with less, since their bets are strong more often."
     ]
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A starting point",
     "text": "The number is cleanest on the river, where bluffs can no longer improve. Use it to check whether you fold too much against people who bluff. In a friendly game with few bluffers, folding a little more is usually right."
    }
   ],
   "check": [
    {
     "q": "The pot is 12bb and your opponent bets 6bb. How much of your range should continue against a player who bluffs well?",
     "options": [
      "About 33%",
      "About 50%",
      "About 67%",
      "About 25%"
     ],
     "answer": 2,
     "why": "12 / (12 + 6) = 66.7%. The 25% figure is your price for one call, which is a different question."
    },
    {
     "q": "You reach the river with 30 combinations and face a pot-size bet. How many should continue?",
     "options": [
      "About 15",
      "About 10",
      "About 20",
      "All 30"
     ],
     "answer": 0,
     "why": "10 / (10 + 10) is 50% for any pot-size bet, and half of 30 is 15."
    },
    {
     "q": "In which case should you fold more than the number says?",
     "options": [
      "You are heads-up against a bluffer",
      "The bet is very small",
      "You acted last on the flop",
      "The bettor almost never bluffs"
     ],
     "answer": 3,
     "why": "The number guards against bluffs. If a player does not bluff, a call with a medium hand only pays off their good ones."
    },
    {
     "q": "Which hands should make up the part of your range that continues on the river?",
     "options": [
      "A random half of it",
      "The strongest ones you still have",
      "All the draws that missed",
      "Only hands that can beat a set"
     ],
     "answer": 1,
     "why": "Start from the top and work down until you reach the share you need. The weakest hands fold."
    }
   ]
  },
  {
   "id": "adv-blockers",
   "title": "Using blockers",
   "summary": "Use the cards you hold to settle close decisions",
   "minutes": 6,
   "goals": [
    "See which hands your own cards remove",
    "Choose better bluffs and better calls with that",
    "Know when a blocker does not matter"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Every card in your hand is a card your opponent cannot have. On the river, that small fact can choose between two bluffs that look equally hopeless."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Blocker",
       "def": "A card in your hand that makes certain hands less likely, or impossible, for your opponent."
      }
     ]
    },
    {
     "t": "hand",
     "hero": [
      "Ts",
      "8s"
     ],
     "board": [
      "Kh",
      "Qd",
      "Jc",
      "5s",
      "2h"
     ],
     "caption": "Your open-ended straight draw missed. The only straights possible here are AT and T9, and both need a ten. You are holding one."
    },
    {
     "t": "widget",
     "id": "combos",
     "hand": "AT",
     "dead": [
      "Ts",
      "8s",
      "Kh",
      "Qd",
      "Jc",
      "5s",
      "2h"
     ]
    },
    {
     "t": "p",
     "text": "With four tens in the deck, AT has 16 combinations. Your ten cuts it to 12, and T9 also falls from 16 to 12. So 32 straights become 24. A missed 8s 7s removes none of them, so Ts 8s is the better bluff."
    },
    {
     "t": "h",
     "text": "The ace of the flush suit"
    },
    {
     "t": "spot",
     "id": "adv-lsn-ace-of-spades",
     "title": "You hold the key spade",
     "format": "cash",
     "difficulty": 3,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 22.5,
     "toCall": 0,
     "hero": [
      "As",
      "Qd"
     ],
     "board": [
      "Ks",
      "9s",
      "4s",
      "7d",
      "2c"
     ],
     "story": "You raised on the BTN and the BB called. You bet 2bb on the flop and 6.5bb on the turn, and the BB called both. The BB checks the river. The BB is a thoughtful player who can fold a pair.",
     "options": [
      {
       "label": "Bet 6bb",
       "grade": "mistake",
       "why": "A small bet lets a pair of kings or nines call for about 17%. You lose the pressure that makes this bluff work."
      },
      {
       "label": "Bet 22bb",
       "grade": "best",
       "why": "Nobody else can have the ace-high flush, so a big bet is easy to believe. It needs folds about 49% of the time, and one-pair hands hate this size. The practice table's coach checks here, so this bluff is the next step up."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "You give up cheaply with ace high. This becomes the best choice against someone who calls with any pair or any flush."
      }
     ],
     "lesson": "adv-blockers"
    },
    {
     "t": "p",
     "text": "Your ace of spades matters twice there. It removes the best flush completely. It also cuts the possible flushes, counting any two spades that remain, from 45 combinations to 36."
    },
    {
     "t": "h",
     "text": "Cards you would rather not hold"
    },
    {
     "t": "p",
     "text": "You can also block the wrong hands. Say the river is Ks 9s 4d 7h 2c and you missed with 6s 5s. The hands you want to fold are other missed draws and weak pairs, and your two spades remove many of those draws: 55 two-spade combinations become 36. That makes a missed flush draw a weaker bluff than it looks."
    },
    {
     "t": "p",
     "text": "Calling works the other way around. Prefer cards that remove their **value** hands and leave their bluffs alone. On that same river, Kh Qc is a better call than Kh Qs, because the queen of spades removes flush draws that missed."
    },
    {
     "t": "quiz",
     "q": "The river is Ks 9s 4d 7h 2c and you must choose one hand to call a big bet with. Which is best?",
     "board": [
      "Ks",
      "9s",
      "4d",
      "7h",
      "2c"
     ],
     "options": [
      "Kh Js",
      "Kd Jc",
      "Qs 9h",
      "As 9c"
     ],
     "answer": 1,
     "why": "Your king makes AK and KK less likely, and with no spade in your hand all their missed flush draws are still possible."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "A blocker cannot rescue a bad bluff",
     "text": "Blockers shift the odds a little and settle close decisions. If your opponent never folds, the ace of spades wins nothing. First ask whether this player can fold and whether your bets tell a believable story. Then look at your cards."
    }
   ],
   "check": [
    {
     "q": "The river is Kh Qd Jc 5s 2h. Which missed hand is the best bluff?",
     "board": [
      "Kh",
      "Qd",
      "Jc",
      "5s",
      "2h"
     ],
     "options": [
      "8s 7s",
      "7d 6d",
      "4c 3c",
      "Tc 7c"
     ],
     "answer": 3,
     "why": "The ten removes a quarter of the straights, AT and T9. The other three hands remove none of the best hands that would call."
    },
    {
     "q": "You hold the ace of spades and the board has three spades and no pair. What do you know?",
     "options": [
      "Nobody else has the best flush",
      "Nobody else has a flush",
      "Your opponent must hold at least one spade",
      "You are ahead of every pair"
     ],
     "answer": 0,
     "why": "The best flush needs the ace, and you have it. Smaller flushes are still possible."
    },
    {
     "q": "You are thinking about calling a big river bet. Which cards help you most in your own hand?",
     "options": [
      "Cards that block their missed draws",
      "Cards of the suit that missed",
      "Cards that block their value hands",
      "Any two high cards"
     ],
     "answer": 2,
     "why": "With fewer strong hands and all bluffs still possible, a bigger share of their range is bluffing."
    },
    {
     "q": "You have a perfect blocker, and your opponent has called every river bet tonight. What is best with nothing?",
     "options": [
      "Bet the pot",
      "Check and give up",
      "Bet small to look strong",
      "Bet twice the pot"
     ],
     "answer": 1,
     "why": "A bluff needs folds. A blocker makes some hands less likely, and it does nothing to change a player who always calls."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "adv-queens-low-flop",
   "title": "Queens on a caller's flop",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "UTG",
   "vs": "BB",
   "stack": 100,
   "pot": 5.5,
   "toCall": 0,
   "hero": [
    "Qs",
    "Qc"
   ],
   "board": [
    "7h",
    "6d",
    "5c"
   ],
   "story": "You raised to 2.5bb UTG and only the BB called. The BB checks to you.",
   "options": [
    {
     "label": "Check",
     "grade": "ok",
     "why": "Careful and reasonable, since the BB has all the straights and two pairs here. You do let hands with an eight, an ace or a king see a free card."
    },
    {
     "label": "Bet 3.5bb",
     "grade": "best",
     "why": "The flop suits the BB's range, and your own hand is still ahead of most of it. Pairs and draws with an eight can call, so bet for value and be careful if you are raised."
    },
    {
     "label": "Bet 11bb",
     "grade": "mistake",
     "why": "Twice the pot folds the pairs you beat. The sets, two pairs and straights that beat you will call, and only the BB can hold the last two."
    }
   ],
   "lesson": "adv-range-advantage"
  },
  {
   "id": "adv-ace-on-turn",
   "title": "An ace arrives on the turn",
   "format": "cash",
   "difficulty": 1,
   "street": "turn",
   "pos": "CO",
   "vs": "BB",
   "stack": 100,
   "pot": 9.5,
   "toCall": 0,
   "hero": [
    "Qh",
    "Th"
   ],
   "board": [
    "Kc",
    "8h",
    "4d",
    "As"
   ],
   "story": "You raised to 2.5bb in the CO and the BB called. You bet 2bb on the flop and the BB called. The BB checks the turn.",
   "options": [
    {
     "label": "Bet 6bb",
     "grade": "best",
     "why": "The ace fits your range, because you would bet the flop with many aces the BB would have folded. Pairs of kings and eights feel the pressure, and a jack gives you the best straight. The practice table's coach checks here, so this bet is the next step up."
    },
    {
     "label": "Bet 1bb",
     "grade": "mistake",
     "why": "The BB gets to call 1bb with 10.5bb in the middle. Every pair takes that price, so the scary card is wasted."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "You see the river for free with four jacks to hit. That is better against someone who calls with any pair, and it passes up a very good bluffing card against others."
    }
   ],
   "lesson": "adv-keep-betting"
  },
  {
   "id": "adv-set-turn-follow-up",
   "title": "After the check-raise",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 18.5,
   "toCall": 0,
   "hero": [
    "3s",
    "3d"
   ],
   "board": [
    "8h",
    "6h",
    "3c",
    "Ks"
   ],
   "story": "You called BTN's raise in the BB. On the flop you checked, BTN bet 2bb, you raised to 6.5bb and BTN called. You act first on the turn with 91bb behind.",
   "options": [
    {
     "label": "Check",
     "grade": "ok",
     "why": "BTN may bet a king for you. The risk is a free card for hearts and straight draws, and one less bet in the pot with a hand that wants a big one."
    },
    {
     "label": "Bet all-in, 91bb",
     "grade": "mistake",
     "why": "That is almost 5 times the pot. Kings, eights and draws fold, and you mostly hear from the few hands that beat you."
    },
    {
     "label": "Bet 12bb",
     "grade": "best",
     "why": "About two thirds of the pot charges the draws and gets called by kings, eights and overpairs. It also sets up a natural river bet."
    }
   ],
   "lesson": "adv-check-raise"
  },
  {
   "id": "adv-ace-three-vs-utg",
   "title": "A small suited ace against UTG",
   "format": "cash",
   "difficulty": 2,
   "street": "preflop",
   "pos": "BB",
   "vs": "UTG",
   "stack": 100,
   "pot": 4,
   "toCall": 1.5,
   "hero": [
    "Ad",
    "3d"
   ],
   "board": [],
   "story": "UTG, who plays few hands, raises to 2.5bb. Everyone else folds to you.",
   "options": [
    {
     "label": "Raise to 10bb",
     "grade": "ok",
     "why": "The hand type is right for a light 3-bet, and some strong players do it here now and then. Against a tight UTG range you meet QQ+ and AK far too often to do it regularly."
    },
    {
     "label": "Call 1.5bb",
     "grade": "best",
     "why": "You get a good price with a hand that can make the best flush. UTG opens only about 12% of hands, so a bluff re-raise gets fewer folds than against the BTN."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You add 1.5bb to play for 5.5bb, so you need about 27%. A suited ace gets there, as long as you do not overplay a lone pair of aces."
    }
   ],
   "lesson": "adv-light-3bets"
  },
  {
   "id": "adv-three-bet-pot-ace",
   "title": "Your bluff hits an ace",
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
    "5s"
   ],
   "board": [
    "Ac",
    "8d",
    "3h"
   ],
   "story": "BTN raised to 2.5bb, you made it 10bb from the BB and BTN called. You act first with 90bb behind.",
   "options": [
    {
     "label": "Bet 7bb",
     "grade": "best",
     "why": "A third of the pot gets calls from pairs such as TT and hands with an eight. It keeps the pot small enough that you can slow down with a weak kicker if BTN raises."
    },
    {
     "label": "Bet all-in, 90bb",
     "grade": "mistake",
     "why": "With an SPR of 4.4, one pair is not ready for the whole stack at once. Worse hands fold, and better aces and sets call."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "Checking protects a weak kicker and may invite a bluff. It misses value from pairs that would call one small bet."
    }
   ],
   "lesson": "adv-light-3bets"
  },
  {
   "id": "adv-river-size-queen",
   "title": "Choosing a river size",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "HJ",
   "vs": "BB",
   "stack": 100,
   "pot": 9.5,
   "toCall": 0,
   "hero": [
    "Qh",
    "Jh"
   ],
   "board": [
    "Qs",
    "8d",
    "3c",
    "5c",
    "2h"
   ],
   "story": "You raised in the HJ and the BB called. You bet 2bb on the flop and were called, and you both checked the turn. The BB checks the river.",
   "options": [
    {
     "label": "Check",
     "grade": "ok",
     "why": "You win most showdowns here. A small bet earns more, because the BB often has an eight or a weaker queen after checking twice."
    },
    {
     "label": "Bet 14bb",
     "grade": "mistake",
     "why": "A size this big stands for a great hand or a bluff. Eights fold, and you hear mainly from better queens, two pair and sets."
    },
    {
     "label": "Bet 4bb",
     "grade": "best",
     "why": "Top pair with a jack kicker is good without being great. Eights, pocket pairs and QT can call this size, and you lose little when you are beaten."
    }
   ],
   "lesson": "adv-balance"
  },
  {
   "id": "adv-small-bet-defense",
   "title": "Facing a small flop bet",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 7.5,
   "toCall": 2,
   "hero": [
    "Js",
    "Ts"
   ],
   "board": [
    "Qc",
    "8s",
    "2d"
   ],
   "story": "BTN, who bets nearly every flop, raised to 2.5bb and you called in the BB. You checked and BTN bets 2bb into 5.5bb.",
   "options": [
    {
     "label": "Fold",
     "grade": "ok",
     "why": "The practice table's coach folds a gutshot alone, and that is safe. If you fold every hand like this, a 2bb bet wins too often: against it your range should continue about 73% of the time."
    },
    {
     "label": "Raise to 25bb",
     "grade": "mistake",
     "why": "You risk 25bb to win 7.5bb. A check-raise can work with this hand, and about 6.5bb does the same job for far less."
    },
    {
     "label": "Call 2bb",
     "grade": "best",
     "why": "Going past the basic rule is the next step up here. You need about 21%, a nine makes the best straight, and two more spades make a flush. A small bet asks you to defend wide."
    }
   ],
   "lesson": "adv-defending"
  },
  {
   "id": "adv-king-no-spade",
   "title": "The queen without a spade",
   "format": "cash",
   "difficulty": 3,
   "street": "river",
   "pos": "BTN",
   "vs": "CO",
   "stack": 100,
   "pot": 61.5,
   "toCall": 26,
   "hero": [
    "Kh",
    "Qc"
   ],
   "board": [
    "Ks",
    "9s",
    "4d",
    "7h",
    "2c"
   ],
   "story": "You called CO's 2.5bb raise on the BTN and the blinds folded. You called 4.5bb on the flop and 10bb on the turn. The pot was 35.5bb and CO bets 26bb. CO is known to keep betting missed draws.",
   "options": [
    {
     "label": "Fold",
     "grade": "ok",
     "why": "A fair choice against a CO who seldom bluffs. This one does, and your cards leave every missed flush draw in CO's range."
    },
    {
     "label": "Call 26bb",
     "grade": "best",
     "why": "You need about 30%. Your king cuts AK from 12 combinations to 8, and with no spade in your hand CO's chart still has 19 two-spade hands whose flush draw missed. Holding the Qs would cut them to 15."
    },
    {
     "label": "Raise all-in",
     "grade": "mistake",
     "why": "Missed draws fold and lose nothing more, while AK, two pair and sets call. Top pair beats the bluffs, and a call is all you need for that."
    }
   ],
   "lesson": "adv-blockers"
  }
 ]
});
