// Course 6: Reading your opponents
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "reading-opponents",
 "title": "Reading your opponents",
 "level": "Intermediate",
 "tagline": "From watching people to reading their cards",
 "about": "Notice how each friend plays, work out which hands they can have, and adjust your calls, value bets and bluffs to them.",
 "lessons": [
  {
   "id": "read-player-types",
   "title": "Four kinds of player",
   "summary": "Two questions that sort almost everyone you play with",
   "minutes": 5,
   "goals": [
    "Sort a player by how many hands they play and how often they raise",
    "Know what a big bet from each type usually means",
    "Make one simple change against each type"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Think about the last game you played. One friend was in every pot, another folded for an hour and then raised. Two questions turn that feeling into a read: a first guess about how someone plays."
    },
    {
     "t": "p",
     "text": "**Question 1: how many hands do they play?** Many is loose, few is tight. **Question 2: when they are in, do they mostly bet and raise, or mostly call?** Betting and raising is aggressive, checking and calling is passive."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Loose",
       "def": "Plays many starting hands."
      },
      {
       "term": "Tight",
       "def": "Plays few starting hands and folds the rest."
      },
      {
       "term": "Passive",
       "def": "Mostly checks and calls, and seldom raises."
      },
      {
       "term": "Aggressive",
       "def": "Mostly bets and raises when in a hand."
      }
     ]
    },
    {
     "t": "p",
     "text": "Put the two answers together and you get four types. Each one gives you a clue about their big bets and one good change to make."
    },
    {
     "t": "table",
     "head": [
      "Type",
      "How to spot it",
      "Their big bet usually means",
      "Your first change"
     ],
     "rows": [
      [
       "Loose, passive",
       "In most pots, calls and calls again",
       "A very strong hand",
       "Bet good hands for more, stop bluffing"
      ],
      [
       "Tight, passive",
       "Folds a lot, calls when in, almost never raises",
       "A very strong hand",
       "Raise their blinds often, believe their raises"
      ],
      [
       "Loose, aggressive",
       "In most pots, raises most of them",
       "Anything from nothing to a very strong hand",
       "Keep calling their bets with good pairs"
      ],
      [
       "Tight, aggressive",
       "Folds a lot, raises when they do play",
       "Often strong, with a few bluffs",
       "Skip borderline hands when they act after you"
      ]
     ],
     "caption": "These are starting points. Real friends sit somewhere in between."
    },
    {
     "t": "quiz",
     "q": "You are on the BTN and everyone has folded to you. Both players in the blinds are tight and passive. Which change suits them?",
     "options": [
      "Raise a few more hands than usual",
      "Wait for a very strong hand",
      "Limp in and see a cheap flop"
     ],
     "answer": 0,
     "why": "They fold a lot, so your raise often wins the 1.5bb at once. If one of them raises back, believe it and fold your weaker hands."
    },
    {
     "t": "h",
     "text": "What to count"
    },
    {
     "t": "list",
     "items": [
      "**Pots entered.** Count only chips put in by choice. Posting a blind does not count.",
      "**Raises before the flop.** Many calls and few raises points to passive.",
      "**Hands shown at the end.** They tell you which cards were behind the bets you just saw."
     ]
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Two tallies after 20 hands",
     "text": "Nina entered 13 of 20 pots and raised 1 of them: loose and passive. Leo entered 4 of 20 and raised 3 of those 4: tight and aggressive. With six seats, about 4 or fewer out of 20 looks tight and about 8 or more looks loose. That is a rough guide."
    },
    {
     "t": "quiz",
     "q": "Maya has played most hands tonight and raised once all evening. On the turn you bet and she raises. What is the best first guess?",
     "options": [
      "She is tired of being pushed around",
      "She holds a very strong hand",
      "She missed a draw and is bluffing"
     ],
     "answer": 1,
     "why": "Loose and passive players call with almost everything, so a raise is a big change. When they do it, a very strong hand is by far the most common reason."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Deciding after one hand",
     "text": "Someone who plays 1 hand in 4 will average 5 out of 20, yet anything from 2 to 8 is normal luck. Twenty hands give a first guess. Keep counting, and change your mind when new hands disagree."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Start with one person",
     "text": "Next time, pick the player on your left and count only them for 20 hands. They act after you most of the time, so that read helps you most."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Two of a kind, two people",
     "text": "Inside each type everybody has small habits. One bets small with everything, one waits with a strong hand, one hates to fold. The computer players at the six-seat tables have them as well. After some hands the list of players beside the table tells you what stands out about somebody."
    }
   ],
   "check": [
    {
     "q": "Over 20 hands, Ben enters 3 pots by choice. He calls each time and never raises. Which type fits best so far?",
     "options": [
      "Tight and aggressive",
      "Loose and passive",
      "Tight and passive",
      "Loose and aggressive"
     ],
     "answer": 2,
     "why": "Few pots means tight, and calling without raising means passive. It is still a first guess after 20 hands."
    },
    {
     "q": "A loose, passive player has called you on the flop. You have a strong hand on the turn. What suits this player?",
     "options": [
      "Bet a good size, because they call a lot",
      "Check, so that you do not scare them away",
      "Bet tiny, so that they are sure to call"
     ],
     "answer": 0,
     "why": "They pay with many weaker hands, so a good hand should charge them. Checking or betting tiny leaves chips in their stack."
    },
    {
     "q": "In the first hand of the night a friend shows down a bluff with 7-2. What do you know about them?",
     "options": [
      "They are loose and aggressive players",
      "They bluff often, so call them all night",
      "They can bluff, and one hand is one clue"
     ],
     "answer": 2,
     "why": "You need more hands before you judge. The tightest player at the table can also try a single bluff."
    },
    {
     "q": "You have a good pair. Against which type should you keep calling bets more often?",
     "options": [
      "Tight and passive, once they raise",
      "Loose and aggressive",
      "Loose and passive, once they raise"
     ],
     "answer": 1,
     "why": "They bet with many weak hands, so a good pair is ahead more often. Big bets from the two passive types usually mean real strength."
    }
   ]
  },
  {
   "id": "read-loose-tables",
   "title": "Beating a loose table",
   "summary": "What to change when nobody wants to fold",
   "minutes": 6,
   "goals": [
    "Bet bigger with good hands and bluff less when friends call a lot",
    "Judge one pair more carefully in a pot with several players",
    "Stay patient when everyone else plays every hand"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You raise, three friends call, and nobody folds a pair before the river. This is the usual home game. You can do well here once you stop trying to push people out and let them pay you."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Multiway pot",
       "def": "A pot with three or more players still in."
      },
      {
       "term": "Calling station",
       "def": "A player who calls far too often and rarely folds or raises."
      }
     ]
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Bet your good hands bigger",
       "text": "They call with worse hands at almost any size, so choose a larger one: about three quarters of the pot."
      },
      {
       "title": "Bluff less",
       "text": "A bluff needs folds, and this table does not fold. With nothing, check and give up."
      },
      {
       "title": "Pick hands that can grow",
       "text": "Pocket pairs and suited aces can become sets and big flushes, and those get paid by several players at once."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Your bet into 10bb",
      "Two friends call",
      "Pot on the turn"
     ],
     "rows": [
      [
       "3.5bb",
       "they add 7bb",
       "20.5bb"
      ],
      [
       "5bb",
       "they add 10bb",
       "25bb"
      ],
      [
       "7.5bb",
       "they add 15bb",
       "32.5bb"
      ]
     ],
     "caption": "If the same two friends call either way, the biggest bet brings in more than twice as much as the smallest."
    },
    {
     "t": "spot",
     "id": "read-loose-in-wet",
     "title": "Top pair, three callers",
     "format": "cash",
     "difficulty": 1,
     "street": "flop",
     "pos": "CO",
     "vs": "BB",
     "stack": 100,
     "pot": 10,
     "toCall": 0,
     "hero": [
      "Ad",
      "Js"
     ],
     "board": [
      "Jh",
      "9h",
      "7c"
     ],
     "story": "You raised to 2.5bb in the cutoff. The button, the small blind and the big blind all called. Both blinds check to you. This group rarely folds a pair or a draw.",
     "options": [
      {
       "label": "Bet 3.5bb",
       "grade": "ok",
       "why": "You do get value from worse hands. The size is small for this table, and it lets every heart and straight draw continue cheaply."
      },
      {
       "label": "Bet 7.5bb",
       "grade": "best",
       "why": "Worse jacks, nines and draws all call. A flush draw must pay 7.5bb and hits the next card only about 1 time in 5."
      },
      {
       "label": "Check",
       "grade": "mistake",
       "why": "Three players get to see the turn for free, and many cards can hurt you. You also miss a bet that worse hands would have paid."
      }
     ],
     "lesson": "read-loose-tables"
    },
    {
     "t": "h",
     "text": "One pair shrinks in a crowd"
    },
    {
     "t": "p",
     "text": "Against one opponent, top pair is usually the best hand. With three opponents there are three chances that somebody has more. The practice table calls every top pair good. The next step up is to look at the kicker in a crowd: keep betting with a strong one, and treat a weak one as a **medium** hand."
    },
    {
     "t": "quiz",
     "q": "You raised in the cutoff and three friends called. How should you treat this hand?",
     "cards": [
      "Ks",
      "8s"
     ],
     "board": [
      "Kd",
      "Tc",
      "5h"
     ],
     "options": [
      "As a medium hand: keep the pot small",
      "As a strong hand: play for all your chips",
      "As nothing: fold to any bet"
     ],
     "answer": 0,
     "why": "You have top pair, but KQ, KJ and AK all beat your 8 kicker, and three players may hold them. It can still win a small pot."
    },
    {
     "t": "spot",
     "id": "read-loose-in-missed",
     "title": "Ace-king misses four ways",
     "format": "cash",
     "difficulty": 2,
     "street": "flop",
     "pos": "HJ",
     "vs": "BB",
     "stack": 100,
     "pot": 10.5,
     "toCall": 0,
     "hero": [
      "Ah",
      "Kd"
     ],
     "board": [
      "Qd",
      "7c",
      "3s"
     ],
     "story": "You raised to 2.5bb in the hijack. The cutoff, the button and the big blind called. The big blind checks. These friends call with any pair.",
     "options": [
      {
       "label": "Bet 8bb",
       "grade": "mistake",
       "why": "You need all three to fold, and any pair is staying. When someone calls you are usually behind with six cards that pair you."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "You have ace high against three players who do not fold pairs. Checking costs nothing, and an ace or a king on the turn can still give you top pair."
      },
      {
       "label": "Bet 3.5bb",
       "grade": "ok",
       "why": "A small bet sometimes works on a dry flop against people who can fold. Here it mostly builds a pot in which you are behind."
      }
     ],
     "lesson": "read-loose-tables"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "When the caller raises, believe it",
     "text": "A passive friend who has only called all night and now raises has told you something. One pair is rarely enough. Fold it without regret and save your chips for your own big hand."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Joining in because everyone does",
     "text": "If four people play every hand, it feels slow to fold. In a cash game the blinds never rise: with six players, a full round costs you 1.5bb. One well-paid top pair covers many rounds of waiting."
    }
   ],
   "check": [
    {
     "q": "At a very loose table, why do you bet top pair with a strong kicker bigger than usual?",
     "options": [
      "To make sure that everybody folds at once",
      "Because worse hands will still call",
      "Because no one at the table can beat you now"
     ],
     "answer": 1,
     "why": "Bigger bets earn more when worse hands keep calling. You want those calls."
    },
    {
     "q": "You are on the button and several loose friends are already in the pot. Which hand gains most from the crowd?",
     "options": [
      "King-nine offsuit",
      "Queen-ten offsuit",
      "Jack-eight offsuit",
      "Ace-six suited"
     ],
     "answer": 3,
     "why": "Ace-six suited can make the best possible flush and win a big pot from several players. The offsuit hands mostly make one pair with a doubtful kicker."
    },
    {
     "q": "You bet top pair on the turn. A friend who has only called all night raises big. What now?",
     "options": [
      "Fold in most cases",
      "Raise again to find out",
      "Call, since loose players hold junk"
     ],
     "answer": 0,
     "why": "A loose, passive player calls with weak hands and raises with very strong ones. The raise removes the weak hands you were beating."
    },
    {
     "q": "You have folded four full rounds at a six-player cash table and lost 6bb in blinds. What is the best plan?",
     "options": [
      "Play any two cards until you win a pot",
      "Raise big next hand to win it back",
      "Keep waiting for hands worth playing"
     ],
     "answer": 2,
     "why": "Blinds in a cash game stay the same, so waiting is cheap. One good hand at a loose table wins 6bb back easily."
    }
   ]
  },
  {
   "id": "read-tells",
   "title": "Tells you can trust",
   "summary": "Betting first, timing second, body last",
   "minutes": 5,
   "goals": [
    "Rank the clues a player gives by how far you can trust them",
    "Compare behavior with how that person normally acts",
    "Give away less yourself"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Films show a hero who spots a twitching eye and folds a full house. Real tells are quieter, and the best ones come from the chips."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Tell",
       "def": "Something a player does that gives away information about their hand."
      },
      {
       "term": "Baseline",
       "def": "How a person normally acts, so that you can notice when something changes."
      }
     ]
    },
    {
     "t": "p",
     "text": "Start with **what they bet**, because every bet costs them chips. Then look at **how long they took**. Look at the **body** last, since nerves, a bad chair or a phone message can all look like a tell."
    },
    {
     "t": "table",
     "head": [
      "What you notice",
      "What it often means",
      "How much to trust it"
     ],
     "rows": [
      [
       "The betting breaks their own pattern",
       "Their hand is unusual too",
       "Most: it costs them chips"
      ],
      [
       "An instant call",
       "A medium hand or a draw",
       "Some: a strong hand often stops to think about raising"
      ],
      [
       "Staring you down, loud talk, chips slammed in",
       "A show of strength that can hide weakness",
       "A little: some people always do it"
      ],
      [
       "Shaking hands on a big bet",
       "Excitement about a big hand",
       "A little: some people always shake"
      ]
     ],
     "caption": "These are tendencies. They vary from person to person."
    },
    {
     "t": "quiz",
     "q": "You bet half the pot on this flop and Leo calls before your chips have landed. He usually takes his time. What is the most useful guess?",
     "board": [
      "Jh",
      "9h",
      "4c"
     ],
     "options": [
      "A set, and he is setting a trap",
      "A medium pair or a draw",
      "Nothing at all"
     ],
     "answer": 1,
     "why": "With a very strong hand most people pause and think about raising. An instant call often means the choice was easy: good enough to continue, too weak to raise."
    },
    {
     "t": "h",
     "text": "Learn the baseline first"
    },
    {
     "t": "p",
     "text": "Shaking hands say nothing about a friend whose hands always shake. Watch people while you are out of the hand: how they sit, how fast they act, how they stack chips. A clue starts when something **changes**."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "A tell decides close choices only",
     "text": "The pot is 8bb and your opponent bets 4bb on the river. Calling 4bb for a final pot of 16bb needs 25%. With a medium pair you think you win about 1 time in 4, so it is close, and a tell you trust may tip it. With a set you win far more often than that, and no nervous smile should make you fold."
    },
    {
     "t": "hand",
     "hero": [
      "8c",
      "8d"
     ],
     "board": [
      "Kd",
      "8h",
      "3s",
      "5c",
      "Qh"
     ],
     "caption": "A friend bets half the pot on this river, leans back and smiles. You feel beaten. Only three kings or three queens can beat your three eights here, so the smile changes nothing: raise."
    },
    {
     "t": "quiz",
     "q": "Omar has chatted all night. He bets big on the river and goes silent. You have watched him for three hours and have a close decision. How do you use this?",
     "options": [
      "Ignore it, since tells never mean anything",
      "Fold at once, whatever cards you happen to hold",
      "Let it tip the choice between call and fold"
     ],
     "answer": 2,
     "why": "You know his baseline, something changed, and the decision is close. Those are the three conditions for using a tell. Think back to what he showed the last time he went quiet."
    },
    {
     "t": "h",
     "text": "Give away less yourself"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Wait before you look",
       "text": "Check your cards when it is your turn, so that nobody sees your plans early."
      },
      {
       "title": "Take the same short pause",
       "text": "Count to three every time, also when the choice is easy."
      },
      {
       "title": "Act the same way each time",
       "text": "Say the action, then move the chips in one motion, with aces and with a bluff."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Folding a strong hand on a feeling",
     "text": "Tells are easy to imagine when you are scared of losing a big pot. Decide first what your cards and the price say. Use a tell only when that answer is nearly a tie."
    }
   ],
   "check": [
    {
     "q": "Which clue should you trust most?",
     "options": [
      "A quiet player bets triple the usual size",
      "A new player will not look at you after betting",
      "A friend sighs and shakes his head before calling"
     ],
     "answer": 0,
     "why": "A bet that breaks a player's own pattern costs chips, so it carries real information. The other two need a baseline and are easy to fake."
    },
    {
     "q": "You sit down with a stranger. In the first hand he bets the river and his hands shake. What is that worth?",
     "options": [
      "He is bluffing, so you should call",
      "He has the best hand, so you should fold",
      "Very little until you know his baseline"
     ],
     "answer": 2,
     "why": "Without a baseline you cannot tell a change from a habit. Decide with your cards, the bet and the price."
    },
    {
     "q": "Your friend acts strong: stares, talks loudly, slams the chips in. What does this tend to mean?",
     "options": [
      "A very strong hand that wants a call",
      "A weaker hand that wants a fold",
      "A medium hand that wants a cheap showdown"
     ],
     "answer": 1,
     "why": "People who want a fold often act strong. It is a tendency, so check it against how this friend plays when the cards are shown."
    },
    {
     "q": "What is the best way to hide your own tells?",
     "options": [
      "Act weak when you are strong",
      "Bet quickly so that nobody can watch",
      "Joke more whenever you bluff",
      "Do everything at one steady speed"
     ],
     "answer": 3,
     "why": "If every hand looks the same, there is nothing to compare. Acting is a pattern of its own, and friends learn it."
    }
   ]
  },
  {
   "id": "read-bet-sizes",
   "title": "What bet sizes say",
   "summary": "Many players let their hand pick the size",
   "minutes": 5,
   "goals": [
    "Say what tiny, big and minimum-raise sizes often mean",
    "Check a read against the hands shown at the end",
    "Fold one pair to the bets that deserve it"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A friend bets 3bb, 4bb and 3bb all evening. Then, on one river, 25bb goes in. The number changed for a reason, and the reason is usually in their cards."
    },
    {
     "t": "p",
     "text": "Good players pick a size to get a certain reaction. Many casual players pick it by how they **feel** about their hand: small when unsure, big when excited. That makes the size a clue."
    },
    {
     "t": "table",
     "head": [
      "What you see",
      "What it often means",
      "What to do"
     ],
     "rows": [
      [
       "A tiny bet, such as 2bb into 20bb",
       "A weak pair or a draw hoping for a cheap card",
       "Raise good hands, and call with most hands that can still win"
      ],
      [
       "A sudden big river bet from a quiet player",
       "A strong hand",
       "Fold one pair in most cases"
      ],
      [
       "A minimum raise on the turn or river",
       "A very strong hand that wants a call",
       "Fold one pair in most cases, even though it looks cheap"
      ],
      [
       "Any size that breaks their own pattern",
       "Something about this hand is different",
       "Slow down and think back over the hand"
      ]
     ],
     "caption": "Tendencies to test at your own table. Some friends do the opposite, and strong players mix their sizes."
    },
    {
     "t": "h",
     "text": "The cheap raise trap"
    },
    {
     "t": "p",
     "text": "The pot is 16bb, you bet 10bb with top pair, and a quiet player makes it 20bb. Now 46bb is in the middle and you must call 10bb, so you need 10 / 56 = 18%. That looks cheap. Yet if one pair wins only 1 time in 10 against this raise, the call still loses."
    },
    {
     "t": "spot",
     "id": "read-sizes-in-river",
     "title": "A cheap raise on the river",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "CO",
     "vs": "BB",
     "stack": 100,
     "pot": 55.5,
     "toCall": 10,
     "hero": [
      "Kc",
      "Qs"
     ],
     "board": [
      "Qd",
      "Th",
      "4c",
      "7s",
      "2d"
     ],
     "story": "You raised to 2.5bb and only the big blind called. They called 3bb on the flop and 7bb on the turn. You bet 10bb into 25.5bb on the river, and they make it 20bb. They are quiet, and in months of playing together every river raise they showed was two pair or better.",
     "options": [
      {
       "label": "Call 10bb",
       "grade": "mistake",
       "why": "The price is only 10 / 65.5 = 15%, but one pair wins even less often than that against this raise. Against someone who also raises as a bluff, a call could be right."
      },
      {
       "label": "Raise all-in",
       "grade": "mistake",
       "why": "Hands worse than top pair fold and better hands call. Another raise wins nothing extra and risks the rest of your stack."
      },
      {
       "label": "Fold",
       "grade": "best",
       "why": "Your bet was fine, because worse queens and tens can call it. This player raises the river only with stronger hands, and the small size asks for a call."
      }
     ],
     "lesson": "read-bet-sizes"
    },
    {
     "t": "widget",
     "id": "pot-odds",
     "pot": 20,
     "bet": 5
    },
    {
     "t": "p",
     "text": "Slide the bet from 5bb to 20bb and watch the price climb from 16.7% to 33.3%. A big bet asks you to win more often. From a player who bets big only with strong hands, you also win less often. Both push you toward a fold."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Match the size to the cards shown",
     "text": "Three of Kofi's hands were shown tonight. A third of the pot: a medium pair. A third again: a missed flush draw. A full-pot bet: three nines. Three hands prove little, but they fit together. If Kofi now bets the full pot, one pair is in trouble."
    },
    {
     "t": "quiz",
     "q": "Iris bets half the pot every time. She has shown a set, top pair and a missed draw, all with that size. Now she bets half the pot on the river. What does the size tell you?",
     "options": [
      "She has a medium hand this time",
      "She is afraid that you will raise",
      "Almost nothing about her hand"
     ],
     "answer": 2,
     "why": "A size is a clue only when it changes with the hand. Iris uses one size for everything, so look at her other actions instead."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Look at every hand that is shown",
     "text": "You can learn a lot in pots you have already folded. When cards are turned over, think back: how big was the bet with that hand? Two or three matching examples make a read you can start to use."
    }
   ],
   "check": [
    {
     "q": "A casual player bets 2bb into a 20bb pot on the turn. What is the most likely reason?",
     "options": [
      "They want to see the river cheaply",
      "They have the best possible hand",
      "They always bet one tenth of the pot"
     ],
     "answer": 0,
     "why": "A tiny bet often comes from a weak pair or a draw that fears a bigger bet from you. Test it: some friends do this with very strong hands."
    },
    {
     "q": "A quiet player makes a minimum raise on the turn. You have one pair, and a friend says the call is cheap. What is missing?",
     "options": [
      "Minimum raises are against the rules here",
      "How rarely you win against this raise",
      "Nothing, since a cheap call is always right"
     ],
     "answer": 1,
     "why": "A price means something only next to your chance of winning. Against this raise from this player, one pair seldom wins."
    },
    {
     "q": "A very good player bets the full pot on the river. How should you read the size?",
     "options": [
      "It is a bluff, since good players hide strength",
      "It is a strong hand, since the bet is so big",
      "It says less, since they mix their sizes"
     ],
     "answer": 2,
     "why": "Strong players use the same sizes with good hands and bluffs. The size clue works best against people who have never thought about it."
    },
    {
     "q": "How do you find out whether a friend's sizes mean anything?",
     "options": [
      "Ask them about it during the hand",
      "Call every big bet they make once",
      "Assume they play like everyone else",
      "Compare sizes with shown hands"
     ],
     "answer": 3,
     "why": "Shown hands are the only real proof. They are free to you, and they build a read that fits this one person."
    }
   ]
  },
  {
   "id": "read-ranges",
   "title": "Think in ranges",
   "summary": "Replace one guess with a list of hands",
   "minutes": 6,
   "goals": [
    "Explain what a range is",
    "Use the seat and the opening charts to build a first list",
    "See why the same hand is worth more against a wide range"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "\"I put you on ace-king\" is the most common guess in poker, and it is usually wrong. Nobody can name two hidden cards. You can list every hand that fits, and that list is enough to decide well."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Range",
       "def": "All the hands a player could hold after acting the way they did."
      }
     ]
    },
    {
     "t": "p",
     "text": "Start with the seat. Someone who raises from UTG has five players left to act and should have a good hand. Someone who raises on the BTN has only the blinds left and can raise far more. The opening charts you know are a fair first list for other people too."
    },
    {
     "t": "widget",
     "id": "range-chart",
     "pos": "UTG"
    },
    {
     "t": "p",
     "text": "Read the chart as **their** cards this time. UTG raises about 12%, which is 164 of the 1,326 possible hands. Now tap BTN: about 42%, or 550 hands, more than three times as many. That is what an unknown raise from each seat can contain."
    },
    {
     "t": "hand",
     "hero": [
      "Kh",
      "Js"
     ],
     "board": [
      "Kd",
      "7c",
      "2s"
     ],
     "caption": "You called a raise from the big blind and now have top pair. Is it good? That depends on who raised."
    },
    {
     "t": "table",
     "head": [
      "Hands with a pair of kings or better",
      "If UTG raised",
      "If BTN raised"
     ],
     "rows": [
      [
       "AA",
       "6",
       "6"
      ],
      [
       "AK and KQ",
       "16",
       "16"
      ],
      [
       "Three of a kind (KK, 77, 22)",
       "4",
       "7"
      ],
      [
       "Two pair (K7s, K2s)",
       "0",
       "2"
      ],
      [
       "**All that beat you**",
       "**26**",
       "**31**"
      ],
      [
       "KJ, which ties",
       "1",
       "6"
      ],
      [
       "Kings with a lower kicker",
       "2",
       "32"
      ]
     ],
     "caption": "Counted from the charts, with your two cards and the flop removed."
    },
    {
     "t": "p",
     "text": "Against UTG, 26 of these hands beat you and 3 do not. Against BTN it is 31 against 38. Your cards are the same, and the risk is very different. Keep the pot small against the UTG raise, and call more happily against the BTN one. The same count shows why KJ offsuit calls a BTN raise and usually folds to a UTG raise before the flop."
    },
    {
     "t": "h",
     "text": "Adjust the list to the person"
    },
    {
     "t": "p",
     "text": "The chart is a model. A tight friend raises fewer hands, so cross off the weakest ones. A loose friend raises more, so add weaker kings, small suited cards and any ace. Two hands you have seen them raise from that seat tell you more than the model does."
    },
    {
     "t": "quiz",
     "q": "A friend who follows the school's charts raises first. Which hand is on the list from BTN and missing from UTG?",
     "options": [
      "A pair of sevens",
      "Ace-five offsuit",
      "Ten-nine suited",
      "Ace-queen offsuit"
     ],
     "answer": 1,
     "why": "Ace-five offsuit opens only from BTN and SB. The other three open from every seat, so they belong on both lists."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Always saying ace-king",
     "text": "AK is 16 of the 164 hands in the UTG list, about 1 in 10. In the BTN list it is 16 of 550, about 1 in 34. If you plan your whole hand around AK, you plan for a small part of what they hold."
    }
   ],
   "check": [
    {
     "q": "What is an opponent's range?",
     "options": [
      "The single hand they are most likely to hold",
      "Every hand they would play this way",
      "The highest number of chips they can bet"
     ],
     "answer": 1,
     "why": "A range is the full list of hands that fits their actions so far. You decide against the whole list."
    },
    {
     "q": "UTG raised, you called, and you have top pair with a jack kicker. Why is this riskier than against a BTN raise?",
     "options": [
      "UTG acts last on every street after the flop",
      "UTG raisers bluff much more often than BTN",
      "UTG has fewer weak hands in the list"
     ],
     "answer": 2,
     "why": "The UTG list is short and strong, so few of its top pairs have a worse kicker than yours. BTN raises many weaker kings."
    },
    {
     "q": "A friend who follows the UTG chart raises. Which hand from that list has a queen with a worse kicker than yours?",
     "cards": [
      "Qs",
      "Jd"
     ],
     "board": [
      "Qc",
      "8h",
      "4d"
     ],
     "options": [
      "Queen-ten suited",
      "Ace-queen offsuit",
      "King-queen suited",
      "Queen-nine suited"
     ],
     "answer": 0,
     "why": "Queen-ten suited is on the UTG chart and loses to your jack kicker. Queen-nine suited is also worse, but UTG does not open it."
    },
    {
     "q": "A very loose friend raises from UTG with any ace and any two face cards. How do you change the list?",
     "options": [
      "Keep the UTG chart, since the seat decides",
      "Shorten it to big pairs and ace-king",
      "Make it longer, with more weak hands"
     ],
     "answer": 2,
     "why": "The chart is only a starting model. This friend raises many more hands, so your good pairs are ahead more often."
    }
   ]
  },
  {
   "id": "read-narrowing",
   "title": "Narrowing a range",
   "summary": "Cross hands off the list after every action",
   "minutes": 6,
   "goals": [
    "Ask one question after every action",
    "Shorten a list from the first raise to the river",
    "Carry the list from street to street without starting again"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A detective starts with ten suspects and crosses off names as facts come in. Reading a hand works the same way: the list is longest before the flop and gets shorter with every check, call and raise."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "One question, every action",
     "text": "Of the hands still on the list, which ones would do **this**? Keep those and cross off the others. A hand that you crossed off for a good reason stays off, whatever card comes next."
    },
    {
     "t": "p",
     "text": "Here is one hand from start to end. You raise to 2.5bb on the BTN with As Kc and the BB calls. The BB is a quiet, sensible player who seldom raises."
    },
    {
     "t": "table",
     "head": [
      "What happens",
      "Cross off",
      "Still on the list"
     ],
     "rows": [
      [
       "BB calls your raise",
       "AA, KK and most AK (they would raise again), and the weakest hands",
       "Smaller pairs, suited cards, kings with a medium kicker"
      ],
      [
       "Flop Kd 7c 2s: you bet 2bb, BB calls",
       "Hands that missed, such as QJ and T9",
       "Kings, sevens, pairs like 99, sets"
      ],
      [
       "Turn 5h: you bet 6bb, BB calls",
       "Most sevens and smaller pairs",
       "Mostly kings, and a few sets and two pairs"
      ],
      [
       "River 9d: you bet 12bb, BB raises to 36bb",
       "Kings with one pair, which would only call",
       "Two pair and three of a kind"
      ]
     ],
     "caption": "The list gets shorter every time. It never grows back."
    },
    {
     "t": "quiz",
     "q": "Go back to the flop. You bet 2bb and the big blind calls. Which hand should you cross off?",
     "board": [
      "Kd",
      "7c",
      "2s"
     ],
     "options": [
      "Jack-ten of hearts",
      "King-ten of hearts",
      "A pair of eights",
      "Seven-six of hearts"
     ],
     "answer": 0,
     "why": "Jack-ten has no pair and no real draw on this flop, so it would fold. The other three have a pair and can call a small bet."
    },
    {
     "t": "p",
     "text": "Now look at the river from this list. On the turn, most of it was kings with a worse kicker, and you were well ahead. The raise takes exactly those hands away."
    },
    {
     "t": "spot",
     "id": "read-narrow-in-river",
     "title": "The river raise",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 69.5,
     "toCall": 24,
     "hero": [
      "As",
      "Kc"
     ],
     "board": [
      "Kd",
      "7c",
      "2s",
      "5h",
      "9d"
     ],
     "story": "You raised to 2.5bb and the big blind called. They called 2bb on the flop and 6bb on the turn. You bet 12bb on the river and they raise to 36bb. In months of playing together, they have never shown a big river raise with less than two pair.",
     "options": [
      {
       "label": "Fold",
       "grade": "best",
       "why": "KQ, KJ and KT would only call. The hands that raise are 77, 22, K9 and the like, so you win far less than the 26% you need."
      },
      {
       "label": "Call 24bb",
       "grade": "mistake",
       "why": "The price is 24 / 93.5 = 26%, which looks fine. But this raise crossed off the kings you beat. Against a player who bluffs rivers, a call could be right."
      },
      {
       "label": "Raise all-in",
       "grade": "mistake",
       "why": "Nothing you beat can call another raise. You would put your whole stack in against two pair or better."
      }
     ],
     "lesson": "read-narrowing"
    },
    {
     "t": "h",
     "text": "Silence is an action too"
    },
    {
     "t": "p",
     "text": "A raise that never came also tells you something. On a flop full of draws, most players raise a set or two pair to make the draws pay. If your friend only calls there, and calls again on the turn, those strong hands become less likely."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "A fresh guess on each street",
     "text": "An ace falls on the river and your stomach says pocket aces. Check the list first: aces would have raised again before the flop, so you crossed them off long ago. Some players do like to trap, so for them leave a few strong hands on the list."
    }
   ],
   "check": [
    {
     "q": "The big blind only calls your raise before the flop. Which hand is now least likely?",
     "options": [
      "A pair of nines",
      "Jack-ten suited",
      "A pair of kings",
      "King-ten suited"
     ],
     "answer": 2,
     "why": "Most players raise again with a pair of kings. The other three are typical hands for a call from the big blind."
    },
    {
     "q": "A sensible player called before the flop, on a king-high flop and on the turn. The river is an ace. Do you now fear a pair of aces in their hand?",
     "options": [
      "No, it was crossed off before the flop",
      "Yes, since the ace is on the board now",
      "Yes, since everyone plays aces slowly"
     ],
     "answer": 0,
     "why": "Most players raise again with aces before the flop, so the first call made them unlikely. A river card does not put them back on the list."
    },
    {
     "q": "On this wet flop a friend just calls your bet, then calls again on a harmless turn card. What does the missing raise suggest?",
     "board": [
      "Th",
      "9h",
      "8c"
     ],
     "options": [
      "They must have made a straight",
      "Sets are now less likely",
      "They have nothing and will fold the river"
     ],
     "answer": 1,
     "why": "On a flop with many draws, strong hands usually raise. Two calls point to one pair or a draw, though a careful trap is possible."
    },
    {
     "q": "What do you ask after each action?",
     "options": [
      "What is the worst hand I could be facing?",
      "Which exact two cards do they have?",
      "What did they hold the last time they bet?",
      "Which hands on the list would do this?"
     ],
     "answer": 3,
     "why": "You start with the list you already have and keep only the hands that fit the new action."
    }
   ]
  },
  {
   "id": "read-combos",
   "title": "Counting combinations",
   "summary": "Some hands are far more common than others",
   "minutes": 6,
   "goals": [
    "Know the numbers 6, 4 and 12",
    "Count what is left after removing the cards you see",
    "Use the count to compare two hands"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "On the opening chart, a pair of aces fills one box and ace-king offsuit fills one box. They look equally likely. Ace-king offsuit is in fact dealt twice as often."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Combination",
       "def": "One exact pair of cards, such as Ah Kd. Often shortened to combo."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Kind of hand",
      "Combinations",
      "Example"
     ],
     "rows": [
      [
       "A pair",
       "6",
       "QQ"
      ],
      [
       "Suited",
       "4, one for each suit",
       "AKs"
      ],
      [
       "Offsuit",
       "12",
       "AKo"
      ],
      [
       "Suited and offsuit together",
       "16",
       "AK"
      ]
     ],
     "caption": "Before you have seen any cards."
    },
    {
     "t": "p",
     "text": "Then remove every card you can see. A card in your hand or on the board cannot be in theirs, so each one you see makes some hands rarer."
    },
    {
     "t": "formula",
     "name": "Count what is left",
     "expr": "two ranks: unseen × unseen. A pair: unseen × (unseen − 1) / 2",
     "lines": [
      "AK with 2 kings and 4 aces unseen: 2 × 4 = 8",
      "77 with 3 sevens unseen: 3 × 2 / 2 = 3"
     ]
    },
    {
     "t": "hand",
     "hero": [
      "Kh",
      "Qd"
     ],
     "board": [
      "Ks",
      "7d",
      "2c"
     ],
     "caption": "You have top pair with a queen kicker and face a big bet. Two kinds of hands worry you: a better king, and a set."
    },
    {
     "t": "p",
     "text": "Count the better king first. You see two kings, so two are left, and all four aces are unseen. In the tool the two kings are already removed: **8** ways to hold AK."
    },
    {
     "t": "widget",
     "id": "combos",
     "hand": "AK",
     "dead": [
      "Ks",
      "Kh"
     ]
    },
    {
     "t": "p",
     "text": "Now the sets. One seven is on the board, which leaves **3** ways to hold 77. The same goes for 22, so the two sets make 6. A better king is more likely than one of these sets, 8 against 6."
    },
    {
     "t": "widget",
     "id": "combos",
     "hand": "77",
     "dead": [
      "7d"
     ]
    },
    {
     "t": "quiz",
     "q": "Same hand, same flop. Which is more common in their hand, AK or a pair of sevens?",
     "cards": [
      "Kh",
      "Qd"
     ],
     "board": [
      "Ks",
      "7d",
      "2c"
     ],
     "options": [
      "A pair of sevens",
      "They are equal",
      "AK"
     ],
     "answer": 2,
     "why": "AK has 8 combinations left and 77 has 3. Each is one name on the list, yet AK turns up more than twice as often."
    },
    {
     "t": "p",
     "text": "The count shows what is **possible**. The betting shows what is **likely**. If this friend always raises again with AK before the flop and only called, cross off the 8 and compare what remains."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Treating every box as equal",
     "text": "Your fear remembers sets, because losing to them hurts. The cards have no memory. Count first: a set that uses one board card has 3 combinations, and a top pair with a given kicker often has 8 or more."
    }
   ],
   "check": [
    {
     "q": "You have a pair of aces. How many combinations of ace-queen can your opponent hold?",
     "cards": [
      "As",
      "Js"
     ],
     "board": [
      "Ah",
      "9c",
      "4d"
     ],
     "options": [
      "16",
      "8",
      "6",
      "12"
     ],
     "answer": 1,
     "why": "Two aces and four queens are unseen, and 2 × 4 = 8. The 16 counts only before you see any cards."
    },
    {
     "q": "You hold Ad Kd before the flop. How many ways can someone hold a pair of aces?",
     "options": [
      "6",
      "4",
      "1",
      "3"
     ],
     "answer": 3,
     "why": "Three aces are unseen, and 3 × 2 / 2 = 3. Your single ace cuts the chance of aces in half."
    },
    {
     "q": "Before you see any cards, which hand has the most combinations?",
     "options": [
      "King-jack offsuit",
      "Ace-king suited",
      "A pair of kings"
     ],
     "answer": 0,
     "why": "An offsuit hand has 12 combinations, a pair has 6 and a suited hand has 4."
    },
    {
     "q": "You hold no queen, jack or five. Which hand can your opponent hold in more ways?",
     "board": [
      "Qs",
      "Jc",
      "5d"
     ],
     "options": [
      "A pair of queens for three of a kind",
      "Queen-jack for two pair",
      "Both in the same number of ways"
     ],
     "answer": 1,
     "why": "Three queens and three jacks are unseen, so QJ has 3 × 3 = 9 ways. A pair of queens has 3."
    }
   ]
  },
  {
   "id": "read-bluffs",
   "title": "When a bluff works",
   "summary": "The right person, the right story, the right card",
   "minutes": 6,
   "goals": [
    "Choose an opponent who is able to fold",
    "Check that your bets tell a believable story",
    "Notice when a card helps or hurts the bluff"
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Bluffing feels like courage. It is closer to shopping: you pay a price and need enough folds in return, so you go where the folds are."
    },
    {
     "t": "p",
     "text": "You know the price already: a bluff must work 33% of the time at half pot, 43% at three quarters and 50% at full pot. The harder part is knowing who will fold that often, and when."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "The right person",
       "text": "They can fold a pair. Tight players often can. A calling station cannot, whatever your story is."
      },
      {
       "title": "The right story",
       "text": "Your bets since the first raise fit a strong hand from your seat. Someone who checked twice and suddenly bets big is hard to believe."
      },
      {
       "title": "The right card",
       "text": "The newest card helps the hand you claim. An ace or a king often helps the player who raised first."
      }
     ]
    },
    {
     "t": "hand",
     "hero": [
      "Js",
      "Ts"
     ],
     "board": [
      "Qd",
      "9c",
      "3h",
      "5s",
      "Ac"
     ],
     "caption": "You raised on the BTN, then bet the flop and turn with an open-ended straight draw. It missed. The ace fits your story, since a raiser holds many aces. You have no pair, so you almost never win if you check."
    },
    {
     "t": "spot",
     "id": "read-bluffs-in-tight",
     "title": "A believable river bet",
     "format": "cash",
     "difficulty": 2,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 27.5,
     "toCall": 0,
     "hero": [
      "Js",
      "Ts"
     ],
     "board": [
      "Qd",
      "9c",
      "3h",
      "5s",
      "Ac"
     ],
     "story": "You raised to 2.5bb, then bet 3bb on the flop and 8bb on the turn. The big blind called each time and now checks. They are tight, and you have seen them fold one pair to big river bets.",
     "options": [
      {
       "label": "Bet 5bb",
       "grade": "mistake",
       "why": "They pay 5bb to win 32.5bb, so any pair can call. A cheap bluff buys very few folds here."
      },
      {
       "label": "Check",
       "grade": "ok",
       "why": "It costs nothing, but you have no pair and almost always lose at the showdown. You give up a good chance against a player who can fold."
      },
      {
       "label": "Bet 20bb",
       "grade": "best",
       "why": "All three parts fit: a player who folds one pair, steady betting since the first raise, and an ace that helps you. The bet must work 42% of the time."
      }
     ],
     "lesson": "read-bluffs"
    },
    {
     "t": "h",
     "text": "Same cards, different person"
    },
    {
     "t": "spot",
     "id": "read-bluffs-in-caller",
     "title": "The friend who never folds",
     "format": "cash",
     "difficulty": 1,
     "street": "river",
     "pos": "BTN",
     "vs": "BB",
     "stack": 100,
     "pot": 27.5,
     "toCall": 0,
     "hero": [
      "Js",
      "Ts"
     ],
     "board": [
      "Qd",
      "9c",
      "3h",
      "5s",
      "Ac"
     ],
     "story": "You raised to 2.5bb, then bet 3bb on the flop and 8bb on the turn with a draw that missed. The big blind called each time and now checks. This friend has called every river bet tonight with any pair.",
     "options": [
      {
       "label": "Bet 20bb",
       "grade": "mistake",
       "why": "The ace fits your story, but this friend does not listen to stories. They call with any queen or nine, and you lose 20bb more."
      },
      {
       "label": "Check",
       "grade": "best",
       "why": "Without folds a bluff cannot make money. Give up this pot, and bet big the next time you have a strong hand against this friend."
      },
      {
       "label": "Bet 9bb",
       "grade": "mistake",
       "why": "A smaller bluff still needs folds: 9 / 36.5 = 25% of the time. This friend has not folded a river pair all night."
      }
     ],
     "lesson": "read-bluffs"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "What the person is worth",
     "text": "You bet 20bb to win 27.5bb. If the tight player folds half the time, you average 13.75 − 10 = +3.75bb. If the calling friend folds 1 time in 5, you average 5.5 − 16 = −10.5bb. Same cards, same bet."
    },
    {
     "t": "p",
     "text": "Bluff one opponent and rarely two. If two players each fold half the time, both fold only 1 time in 4. That is below the price of even a half-pot bet."
    },
    {
     "t": "quiz",
     "q": "A new hand: you raised on the BTN and bet this flop and turn with nothing. A tight big blind called twice. Which river helps your story most?",
     "board": [
      "9d",
      "6c",
      "2h",
      "4s"
     ],
     "options": [
      "The nine of spades",
      "The six of diamonds",
      "The king of clubs"
     ],
     "answer": 2,
     "why": "A raiser holds many kings, so the king is believable. A nine or a six can turn a pair that called you into three of a kind."
    },
    {
     "t": "p",
     "text": "A bluff starts long before the bet. When people have seen you bet and turn over strong hands, they believe the next bet as well. That is the moment for a bluff. When they have just caught you bluffing, they call more. Then wait, and bet your good hands: they pay more than usual now."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "They watch you too",
     "text": "The computer players at the six-seat tables remember what you showed. Look for \"What they think of you\" beside the table. Careful players react the most, and at the first levels people hardly look. But nobody likes to be pushed around. If you take pot after pot and never show a card, some have had enough: they call and raise you back. Then your next good hand earns more."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "\"It was the only way to win\"",
     "text": "That is how most bad bluffs begin. A missed draw is worth 0 from here if you give up, and a bluff into a caller is worth less than 0. Look for the person, the story and the card. If one is clearly missing, check."
    }
   ],
   "check": [
    {
     "q": "Who is the best target for a big river bluff?",
     "options": [
      "A tight player who can fold one pair",
      "A loose friend who hates to fold a pair",
      "Whoever has just won the last big pot"
     ],
     "answer": 0,
     "why": "A bluff earns only when they fold, so pick someone who does. The loose friend is the one to value bet."
    },
    {
     "q": "You checked the flop and the turn. A small card falls on the river and you now bet the full pot with nothing. What is the main problem?",
     "options": [
      "A full-pot bet is not allowed after two checks",
      "A bluff on the river must always be small",
      "Your checks do not fit a strong hand"
     ],
     "answer": 2,
     "why": "Strong hands usually bet earlier. When the story has a hole in it, people call to see."
    },
    {
     "q": "Two opponents are left and each folds about half the time. You think of bluffing half the pot, which needs 33%. Good idea?",
     "options": [
      "Yes, because each of them folds more than 33%",
      "No, both fold only 25% of the time",
      "Yes, because two players make the pot bigger"
     ],
     "answer": 1,
     "why": "Both must fold: half of a half is 25%, which is below 33%."
    },
    {
     "q": "Your draw missed and you cannot win by checking. What should decide whether you bluff?",
     "options": [
      "The feeling that you came too far to stop",
      "How many chips you have already put in",
      "Whether this player folds often enough",
      "The fact that a bluff is your only chance"
     ],
     "answer": 2,
     "why": "Chips already in the pot are gone, and having no other way to win creates no folds. The bluff needs a player who gives them."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "read-s-lag-turn",
   "title": "A second bet from a wild raiser",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "BB",
   "vs": "BTN",
   "stack": 100,
   "pot": 19.5,
   "toCall": 8,
   "hero": [
    "Kh",
    "Td"
   ],
   "board": [
    "Ks",
    "9d",
    "4c",
    "2h"
   ],
   "story": "The button raised to 2.5bb and you called. You checked and called 3bb on the flop, and now they bet 8bb. They raise most hands, bet almost every street, and have shown two bluffs tonight.",
   "options": [
    {
     "label": "Call 8bb",
     "grade": "best",
     "why": "You need 29%. This player keeps betting with missed hands and weak pairs, so top pair is ahead far more often than that. Calling lets the bluffs continue."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "Against a tight, quiet player you could start to worry. Folding top pair to someone who bets almost everything gives them just what they want."
    },
    {
     "label": "Raise to 24bb",
     "grade": "mistake",
     "why": "The bluffs fold and better kings stay in. You would chase away the hands that make your call profitable."
    }
   ],
   "lesson": "read-player-types"
  },
  {
   "id": "read-s-loose-limp",
   "title": "Everyone is playing this hand",
   "format": "cash",
   "difficulty": 1,
   "street": "preflop",
   "pos": "HJ",
   "vs": "UTG",
   "stack": 100,
   "pot": 2.5,
   "toCall": 1,
   "hero": [
    "Qd",
    "9c"
   ],
   "board": [],
   "story": "UTG limped for 1bb and it is your turn. At this table four or five friends see every flop. You have folded for 20 minutes.",
   "options": [
    {
     "label": "Call 1bb",
     "grade": "mistake",
     "why": "It is only 1bb, but queen-nine offsuit mostly makes one pair with a weak kicker. In a crowd, that wins small pots and loses bigger ones."
    },
    {
     "label": "Raise to 3.5bb",
     "grade": "mistake",
     "why": "Loose friends call raises too. You would build a pot from an early seat with a hand that is usually behind when they call."
    },
    {
     "label": "Fold",
     "grade": "best",
     "why": "Blinds do not rise in a cash game, so waiting is cheap. At a loose table you earn by having the better hand when all those calls come in."
    }
   ],
   "lesson": "read-loose-tables"
  },
  {
   "id": "read-s-tells-set",
   "title": "Shaking hands",
   "format": "cash",
   "difficulty": 1,
   "street": "flop",
   "pos": "BTN",
   "vs": "HJ",
   "stack": 100,
   "pot": 10,
   "toCall": 3.5,
   "hero": [
    "6s",
    "6c"
   ],
   "board": [
    "Qc",
    "6h",
    "2d"
   ],
   "story": "The hijack raised to 2.5bb and you called on the button. They bet 3.5bb, and their hands shake. You have seen that once before, with a big pair.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "The tell may be right: they could well have a big pair. Your three sixes beat every big pair, and only three queens is ahead of you."
    },
    {
     "label": "Raise to 11bb",
     "grade": "best",
     "why": "If the tell means a big pair, this is the best time to raise, because aces and kings will pay. On this flop only a pair of queens beats you."
    },
    {
     "label": "Call 3.5bb",
     "grade": "ok",
     "why": "You keep their weaker hands in, which is fine. If you trust the read that they like their hand, you win more by raising now."
    }
   ],
   "lesson": "read-tells"
  },
  {
   "id": "read-s-sizes-tiny",
   "title": "A tiny bet into you",
   "format": "cash",
   "difficulty": 2,
   "street": "turn",
   "pos": "CO",
   "vs": "BB",
   "stack": 100,
   "pot": 13,
   "toCall": 1.5,
   "hero": [
    "As",
    "Jd"
   ],
   "board": [
    "Jc",
    "7d",
    "3h",
    "9s"
   ],
   "story": "You raised to 2.5bb and the big blind called. They called 3bb on the flop. Now they bet 1.5bb into 11.5bb. Twice tonight a tiny bet like this was a weak pair.",
   "options": [
    {
     "label": "Call 1.5bb",
     "grade": "ok",
     "why": "You are usually ahead, so a call makes money. But you let a weak pair or a draw see the river for the price they chose."
    },
    {
     "label": "Raise to 9bb",
     "grade": "best",
     "why": "The tiny bet often means a weak pair or a draw, and your top pair has the best kicker. A raise makes them pay a real price, and many will."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "You need to win only about 10% of the time and you have top pair. A bet from the player who checked before can surprise you, but the size here looks weak."
    }
   ],
   "lesson": "read-bet-sizes"
  },
  {
   "id": "read-s-ranges-sb",
   "title": "What can the small blind have?",
   "format": "cash",
   "difficulty": 2,
   "street": "flop",
   "pos": "BB",
   "vs": "SB",
   "stack": 100,
   "pot": 7.5,
   "toCall": 2.5,
   "hero": [
    "Jc",
    "Th"
   ],
   "board": [
    "Td",
    "6c",
    "3h"
   ],
   "story": "Everyone folded to the small blind, who raised to 2.5bb. You called. They bet 2.5bb into 5bb. They open about the hands on the school's chart.",
   "options": [
    {
     "label": "Raise to 9bb",
     "grade": "ok",
     "why": "You are often ahead, and hands with two higher cards, such as king-queen, have to pay more. But weaker hands mostly fold, and the ones that continue are often better than yours."
    },
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "This pictures one scary hand, such as aces. Only 52 of the 340 hands the small blind can hold here beat you, about 15%."
    },
    {
     "label": "Call 2.5bb",
     "grade": "best",
     "why": "The small blind opens about 31% of hands, and most of them missed this flop. You have top pair, act last, and keep all the weaker hands in."
    }
   ],
   "lesson": "read-ranges"
  },
  {
   "id": "read-s-narrow-value",
   "title": "Two calls and no raise",
   "format": "cash",
   "difficulty": 3,
   "street": "river",
   "pos": "BTN",
   "vs": "BB",
   "stack": 100,
   "pot": 31.5,
   "toCall": 0,
   "hero": [
    "Qs",
    "Qc"
   ],
   "board": [
    "Jd",
    "Td",
    "7c",
    "2s",
    "3h"
   ],
   "story": "You raised to 2.5bb and the big blind called. They called 4bb on this wet flop and 9bb on the turn. The river is a harmless 3 and they check. They usually raise two pair or better early in the hand.",
   "options": [
    {
     "label": "Bet 16bb",
     "grade": "best",
     "why": "They would have raised strong hands on that flop. What remains is mostly jacks, tens and missed draws, and the jacks can pay you half the pot."
    },
    {
     "label": "Check",
     "grade": "ok",
     "why": "You usually win at the showdown and avoid a rare trap. But the list is full of one-pair hands that would have paid another bet."
    },
    {
     "label": "Bet all-in",
     "grade": "mistake",
     "why": "You have 84.5bb left and the pot is 31.5bb. Jacks and tens fold to that size, so you mostly hear from the few hands that beat you."
    }
   ],
   "lesson": "read-narrowing"
  },
  {
   "id": "read-s-combos-qq",
   "title": "More than aces and kings",
   "format": "cash",
   "difficulty": 3,
   "street": "preflop",
   "pos": "UTG",
   "vs": "CO",
   "stack": 50,
   "pot": 69.5,
   "toCall": 32,
   "hero": [
    "Qs",
    "Qh"
   ],
   "board": [],
   "story": "Stacks are 50bb. You raised to 2.5bb, the cutoff made it 7.5bb, you raised to 18bb and they moved all-in for 50bb. You believe they do this with AA, KK and AK, and nothing else.",
   "options": [
    {
     "label": "Fold",
     "grade": "mistake",
     "why": "Fear pictures AA and KK, which are 12 combinations. AK adds 16 more, and you are a small favorite against those. Folding gives up a good price."
    },
    {
     "label": "Call 32bb",
     "grade": "best",
     "why": "You need 32 / 101.5 = 32%. Against 12 combinations of AA and KK plus 16 of AK, queens win about 40% of the time, so the call makes money."
    }
   ],
   "lesson": "read-combos"
  },
  {
   "id": "read-s-bluff-two",
   "title": "Two players and a bad card",
   "format": "cash",
   "difficulty": 2,
   "street": "river",
   "pos": "HJ",
   "vs": "BB",
   "stack": 100,
   "pot": 20,
   "toCall": 0,
   "hero": [
    "Jd",
    "Td"
   ],
   "board": [
    "9s",
    "8c",
    "3d",
    "2c",
    "9h"
   ],
   "story": "You raised to 2.5bb, and the button and the big blind called. Both called your 4bb flop bet, and everyone checked the turn. The big blind checks. The button acts after you.",
   "options": [
    {
     "label": "Bet 13bb",
     "grade": "mistake",
     "why": "This must work 39% of the time. If each opponent folded 60%, both would fold only 36%, and the 9 gives three of a kind to hands that called with a nine."
    },
    {
     "label": "Bet 5bb",
     "grade": "mistake",
     "why": "It is cheap, but two players have to fold and any small pair gets a great price. The two nines on the board belong to everyone, so nearly every hand that calls beats yours."
    },
    {
     "label": "Check",
     "grade": "best",
     "why": "Two opponents, a check on the turn that weakens your story, and a card that helps their hands. All three reasons say to give up and lose no more."
    }
   ],
   "lesson": "read-bluffs"
  }
 ]
});
