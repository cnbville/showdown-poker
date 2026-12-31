/* Schemes: the plans that people at a real table follow. They come from books, columns and interviews of players, put into our own words (docs/schemes.md names every source).
   A style (bots.js) says how somebody plays on an ordinary night. A scheme says what they are up to: something with a beginning and a purpose, that you can notice, name and beat.

   What a seat needs for it, all of it plain data:
     seat.ploys = { trap: .8, float: .5 }   the plans of this person, and how often they follow each one when its moment comes, 0 to 1. Any of them can be combined.
     seat.duo = "a"                         only for "pair": the two seats with the same word belong together. Without it all seats with "pair" do
     seat.turn = { style, mind, own, at }   only for "role": who is really sitting there, and after how many hands it comes out. seat.style is the part they play until then
   What grows while people play, also plain data and worth keeping for somebody you meet again:
     seat.out = { trap: 1 }                 what the student has found out about this person. Only that counts for the coach and for the other players
     seat.book = { ... }                    the notes about this person, counted from what everybody could see
     seat.plot = { ... }                    where the long plans stand
   A seat without ploys plays exactly as it did before there were schemes. Nobody looks at a closed card of somebody else, and all chance comes from the numbers that are passed in. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, Bt = () => node ? require("./bots.js") : root.Bots;
const { ID, mix } = Tb, clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- the book ---------- */
/* name: how the school calls it. aka: how poker players call it. part: when it happens. leak: a weak spot and no weapon. hard: how difficult it is to notice, 1 to 5.
   is: what somebody does. signs: how you notice it. beat: how you beat it. why: why people do it. story: something that really happened, with where it is told */
const BOOK = {
  /* before the flop */
  steal: { name: "The blind thief", aka: "Stealing the blinds", part: "before", hard: 1,
    is: "Raises from the last seats with nearly any 2 cards, because only the blinds are left to say no.",
    signs: ["Everybody folds to them in one of the last seats, and they raise nearly every time.", "In the first seats they play far fewer hands.", "They give up quickly when somebody raises back."],
    beat: "Stay in more often when you sit in the blinds, and raise back with your better hands. A thief has little to stand on.",
    why: "A raise to 5 chips to win blinds of 3 chips pays when it works more than 5 times in 8. In quiet games it does.",
    story: ["In 2007 Annette Obrestad won an online tournament with 180 players and looked at her cards only once. A sticky note on the screen covered them. She played the seats and the people instead.", "Poker Power"] },
  resteal: { name: "Raises you back", aka: "The re-steal", part: "before", hard: 2,
    is: "Sits in the blinds, sees a raise from one of the last seats, and raises again with all kinds of hands.",
    signs: ["You raise from a late seat, and the same person in the blinds raises again.", "It happens far more often than anybody gets good cards.", "When a first seat raises, they stay quiet."],
    beat: "Raise a little less often in front of them, and when they raise back, go on with every good hand. Now and then raise a 3rd time.",
    why: "A raise from a late seat is often weak, and they know it. A second raise makes most weak hands fold at once.",
    story: ["In 2005 Phil Ivey and Paul Jackson raised each other 4 times on a flop of 7, jack and jack. Ivey held queen-8 and Jackson 6-5, so neither had more than the 2 jacks on the table. Ivey went all-in, and Jackson folded.", "PokerNews"] },
  squeeze: { name: "The squeeze", aka: "The squeeze play", part: "before", hard: 2,
    is: "Waits until one player raises and another one only calls. Then they raise big, and both are caught in between.",
    signs: ["A very big raise right after a raise and a call.", "They hardly ever do it when nobody has called.", "The cards you see afterwards are often weak."],
    beat: "Go on with a hand that can stand it. Against somebody who does it often, even a middling pair is good enough to call.",
    why: "The first player does not know what the second one will do. And the second one had no hand to raise with. So both fold a lot.",
    story: ["At the final table of the World Series of Poker in 2004 one player raised with king-9 and another one called with ace-2. Dan Harrington was known as a very careful player. He went all-in for 1,200,000 chips with 6-2, and everybody folded.", "Card Player"] },
  isolate: { name: "Wants you alone", aka: "The isolation play", part: "before", hard: 1,
    is: "Somebody only calls the big blind. They raise to get rid of everybody else and play the pot against that one person.",
    signs: ["They raise nearly every time somebody has only called.", "The raise is bigger than their usual one.", "Without a caller in front of them they play fewer hands."],
    beat: "Stop just calling. Raise or fold. When it happens to somebody else, raise again with your good hands, because theirs is often weak.",
    why: "Whoever only calls seldom has a great hand. Alone against them, with the last word, an average hand earns money.",
    story: null },
  limptrap: { name: "The quiet monster", aka: "The limp and re-raise", part: "before", hard: 3,
    is: "Holds one of the best hands there are, only calls the big blind, and waits for somebody to raise. Then comes the second raise.",
    signs: ["They only call before the flop, somebody raises, and suddenly they raise again.", "It happens rarely.", "When you see the cards, they are aces, kings or queens."],
    beat: "When somebody calls first and then raises again, believe it. Let go of everything but the very best.",
    why: "Nobody expects a great hand behind a quiet call. So the next player walks right into it.",
    story: null },
  jam: { name: "All-in or nothing", aka: "Shove or fold", part: "before", hard: 1,
    is: "With few chips they put in everything before the flop, or they fold. No small raises, no calls, no decisions afterwards.",
    signs: ["All-in before the flop, again and again.", "They never just call."],
    beat: "Count how often it comes. The more often they do it, the more hands are good enough to call. Never call because you are annoyed.",
    why: "Whoever has less experience loses most of it on the later streets. All-in takes those streets away.",
    story: ["The book Kill Phil by Blair Rodman and Lee Nelson builds a whole system on it. It is meant for beginners who have to sit down with professionals.", "Huntington Press"] },
  stopgo: { name: "Stop and go", aka: "The stop-and-go", part: "before", hard: 3,
    is: "Has few chips left and faces a raise. They do not go all-in at once. They call, and then go all-in on the flop, whatever it brings.",
    signs: ["They call a raise although they have hardly any chips left.", "Then they are all-in on the flop before anybody else can bet."],
    beat: "Call with any pair. With an ace, too, when it costs you little. On most flops they have nothing either.",
    why: "Two cards of different ranks miss the flop 2 times out of 3. Before the flop you would have called. Now you have nothing and fold.",
    story: null },
  rush: { name: "On a roll", aka: "Playing the rush", part: "before", leak: true, hard: 2,
    is: "Has just won a pot and believes in the lucky streak. So they play the next hand, whatever the cards are.",
    signs: ["Right after a win they are in the next hand nearly every time.", "The cards you see afterwards are weak."],
    beat: "When they have just won a pot, play your good hands against them. They have 2 random cards.",
    why: "The cards remember nothing. But many people keep away from a winner, and sometimes that is enough.",
    story: ["Jack Straus had won a few pots in a row, so he raised with 7-2, the worst hand there is. Later in the hand he offered to show one of his 2 cards for $25. The other player paid and saw a 2. They thought the second card was a 2 as well, and folded the better hand.", "Wikipedia"] },
  visit: { name: "Wants to see everything", aka: "Limping in", part: "before", leak: true, hard: 1,
    is: "Only calls the big blind, with nearly any 2 cards, and wants to see every flop for little money.",
    signs: ["They are in nearly every hand, and they hardly ever raise.", "When somebody raises after them, they often give up.", "The cards you see afterwards are all over the place."],
    beat: "Raise when they have only called. Most of the time they fold. When they stay, you have the better hand.",
    why: "The next flop could always be the big one. So a fold feels like missing something.",
    story: null },
  guard: { name: "Nobody takes my blind", aka: "Defending too much", part: "before", leak: true, hard: 2,
    is: "Has paid the big blind and will not give it up. Whoever raises gets called, whatever the cards are.",
    signs: ["In the big blind they call nearly every raise.", "In the other seats they play far fewer hands.", "On the flop they often have nothing and let go."],
    beat: "Raise with good hands and not with a bluff. Then bet again on the flop, because that is where they give up.",
    why: "It still feels like their own money. But once the chips are in the middle, they belong to the pot.",
    story: ["Lee Jones once wrote a well-known book for beginners. In it stood that 5-4 is good enough for half a bet in the small blind. Years later Jones read it again, asked which moron had written that, and advised everybody to throw the hand away.", "Card Player"] },
  early: { name: "The false first seat", aka: "The light raise under the gun", part: "before", hard: 2,
    is: "Raises from the first seats with weak hands, because everybody believes a raise from there.",
    signs: ["They raise from the first seats far more often than others like them.", "From the last seats they are quieter.", "The cards you see afterwards are weak."],
    beat: "Do not fold only because the raise comes from the front. Call with the hands you would play against a late seat, and raise back with the best ones.",
    why: "From the first seats everybody else still has to act, so only good hands are worth a raise. Everybody knows that, and that is what they use.",
    story: ["Barry Tanenbaum does it now and then with a 9 and a 7 of one suit, from the second seat. More than once in 3 or 4 evenings is too much, Tanenbaum writes, because it only works as long as people believe you.", "Card Player"] },
  suits: { name: "In love with a suit", aka: "Overplaying suited cards", part: "before", leak: true, hard: 2,
    is: "2 cards of the same suit are too beautiful to fold. They play all of them, and they pay any price as long as a flush is possible.",
    signs: ["Most hands they show have 2 cards of the same suit.", "They call big bets when 2 cards of one suit lie on the table.", "Some of these hands are as weak as jack-3."],
    beat: "Make it expensive before the last card, because they pay. When the 3rd card of a suit comes and they wake up, let go.",
    why: "A flush is easy to dream of. But 2 cards of the same suit turn into one only about 6 times in 100.",
    story: ["Neil Gibson knows the excuse from many tables: It was suited! But queen-8 of one suit wins only about 2.5 pots in 100 more than queen-8 of 2 suits.", "PokerNews"] },
  lucky: { name: "The lucky number", aka: "The favorite hand", part: "before", leak: true, hard: 3,
    is: "Believes in one number. Every hand with that card in it gets played, for nearly any price.",
    signs: ["The same number turns up in their cards again and again.", "The other card can be anything, even a 2.", "The number never changes."],
    beat: "Find out the number. When it lies on the table and they bet, they often have a pair of it. Otherwise play your good hands against them.",
    why: "They once won a big pot with it. Everybody remembers that, and nobody counts the pots it has cost since.",
    story: ["Doyle Brunson won the World Series of Poker in 1976 and again in 1977, and both times the last hand was a 10 and a 2. Both times Brunson was behind and made a full house. To this day players call that hand by Brunson's name.", "Wikipedia"] },

  /* after the flop */
  trap: { name: "The slow trap", aka: "Slow playing", part: "after", hard: 3,
    is: "Has a very strong hand and acts as if it were nothing special. They check, they call, and they wait for the last card.",
    signs: ["They check and call, and then raise late in the hand.", "After the hand you see a very strong hand that had only checked.", "They like it best against people who bet a lot."],
    beat: "Do not bet just because they check. With one pair, check as well. When the raise comes late, let go.",
    why: "Whoever bets at everything does the work for them.",
    story: ["In the last hand of the World Series of Poker in 1988 Johnny Chan had a straight on the flop. He only called, and on the turn he checked. Erik Seidel had a pair of queens, went all-in on the river, and Chan was world champion.", "PokerNews"] },
  checkraise: { name: "Check, then raise", aka: "The check-raise", part: "after", hard: 1,
    is: "Checks, lets you bet, and then raises. Sometimes with a great hand, sometimes with nothing.",
    signs: ["They check, somebody bets, they raise. More than once.", "They seldom bet first."],
    beat: "When they check, take the free card with a middling hand. Bet hands that can stand a raise, and hands you can throw away without pain.",
    why: "Your bet is already in the middle when the raise comes. So it wins more than a bet of their own.",
    story: ["In some home games and small casino games a house rule forbids it. Older books call it sandbagging.", "Wikipedia"] },
  float: { name: "Calls now, takes later", aka: "The float", part: "after", hard: 3,
    is: "Calls your bet on the flop with nothing at all. When you check on the turn, they bet and take the pot.",
    signs: ["They call on the flop, you check the turn, they bet. Every time.", "They only do it when they speak after you."],
    beat: "Bet again on the turn. Or check a good hand on purpose, and raise when they bet.",
    why: "Many people bet the flop with everything and give up on the turn. They have noticed that.",
    story: null },
  delay: { name: "The late bet", aka: "The delayed bet", part: "after", hard: 3,
    is: "Raised before the flop, but checks the flop. The bet comes on the turn, when everybody thinks the pot is free.",
    signs: ["They raise before the flop, check the flop, and bet the turn.", "It comes with good hands and with nothing."],
    beat: "Bet the turn yourself before they can. If they speak first, call once with any pair.",
    why: "On the flop nobody has shown any interest. So the bet on the turn meets weak hands, and it costs less than two bets.",
    story: null },
  barrel: { name: "Three shots", aka: "The triple barrel", part: "after", hard: 2,
    is: "Bets the flop, the turn and the river, with a great hand or with nothing. Each bet is bigger than the one before.",
    signs: ["They keep betting after somebody has called.", "When somebody calls to the end, there is often nothing."],
    beat: "Decide early. With a good pair, call to the end. With a weak one, fold before it gets expensive.",
    why: "Most people can call once. The third bet asks for everything they have.",
    story: ["In the last match of the World Series of Poker in 2016 Qui Nguyen bet the flop, the turn and then all he had, 73,200,000 chips, with jack-5. Gordon Vayo had a pair of 9s all along. He folded.", "PokerNews"] },
  lead: { name: "Bets into you", aka: "The donk bet", part: "after", hard: 1,
    is: "You raised before the flop, so everybody expects a bet from you. They bet first, and small, with a middling hand.",
    signs: ["They bet on the flop although somebody else had raised before it.", "The bet is small.", "The cards you see are a weak pair, or a hand that still needs a card."],
    beat: "Raise. A small bet like that seldom stands up to it.",
    why: "They are afraid of a bigger bet from you, so they set the price themselves.",
    story: null },
  block: { name: "The small stopper", aka: "The blocking bet", part: "after", hard: 3,
    is: "Bets a little on the river with a middling hand, so that you do not bet a lot.",
    signs: ["A small bet on the river, about a quarter of the pot, from somebody who speaks before you.", "With very good hands their bet is bigger."],
    beat: "Raise with your good hands, and now and then with nothing. They have one pair and do not want to pay more.",
    why: "Most people just call a small bet. So a middling hand gets to see the cards for little money.",
    story: null },
  over: { name: "More than the pot", aka: "The overbet", part: "after", hard: 2,
    is: "Bets more than there is in the middle, mostly on the river, and mostly with a hand that cannot lose.",
    signs: ["A bet that is bigger than the pot.", "When somebody calls, it is nearly always very strong."],
    beat: "Fold one pair. Call only with your best hands, until you have seen them do it with nothing.",
    why: "A strange bet makes people curious. And curious people pay.",
    story: null },
  click: { name: "The smallest raise", aka: "The min-raise", part: "after", leak: true, hard: 2,
    is: "Raises by the smallest amount that is allowed. It looks friendly. It is the best hand they know.",
    signs: ["A raise that only doubles the bet.", "Behind it there is a very good pair or better."],
    beat: "Believe the small raise. Pay it with a great hand, or when one more card gives you one, because the price is good. Fold the rest.",
    why: "They are afraid that you run away. So they ask for a little.",
    story: null },
  stab: { name: "Takes what nobody wants", aka: "The stab", part: "after", hard: 2,
    is: "As soon as everybody has checked once, they bet. What they hold does not matter.",
    signs: ["Everybody checks, and on the next card they bet. Nearly every time.", "They give up when somebody calls or raises."],
    beat: "Call with any pair, or raise. They bet at your check, not at your hand.",
    why: "A bet of half the pot only has to work 1 time in 3 to pay for itself.",
    story: null },
  sheriff: { name: "The sheriff", aka: "The hero caller", part: "after", leak: true, hard: 1,
    is: "Wants to keep everybody honest. They call to the end with any pair, and sometimes with just an ace.",
    signs: ["They call on every street and never raise.", "On the river they show a small pair, or nothing but an ace."],
    beat: "Do not bluff them. Bet your good hands bigger, and bet them 3 times.",
    why: "Against people who bluff all the time it even works. Against everybody else it is expensive.",
    story: ["In 1990 Stu Ungar called an all-in on the river with nothing but a 10 as his best card. First he told Mansour Matloubi which hands he could have: 4-5 or 5-6. It was 4-5, and Ungar had won the match for $50,000.", "SoMuchPoker"] },
  small: { name: "Many small pots", aka: "Small ball", part: "after", hard: 4,
    is: "Raises little and often, bets little and often, and never plays a big pot without a big hand.",
    signs: ["They raise with many hands before the flop, and always by the smallest amount.", "Their bets are about a third of the pot.", "They fold as soon as it gets expensive."],
    beat: "Make the pots bigger. Raise again before the flop, and raise their small bets when you have something.",
    why: "Every mistake stays cheap, and after the flop the better player wins.",
    story: ["Daniel Negreanu explained this style in his newspaper column. His rule for tournaments: never raise to more than 2½ big blinds.", "Falls Church News-Press"] },
  scale: { name: "The size tells", aka: "The bet sizing tell", part: "after", leak: true, hard: 3,
    is: "Bets big with a good hand and small with a weak one. Every time.",
    signs: ["Compare the size of the bet with the cards you see afterwards. It always fits."],
    beat: "Fold to the big bets and raise the small ones.",
    why: "Nobody has told them. This is a weak spot, not a plan.",
    story: null },
  mirror: { name: "The size lies", aka: "Reversed bet sizes", part: "after", hard: 4,
    is: "Bets big with nothing and small with a very good hand, because everybody expects the opposite.",
    signs: ["Compare the size of the bet with the cards you see afterwards. It is always the wrong way around."],
    beat: "Fear the small bets and call the big ones. But look twice before you do that, because with most people it is the other way around.",
    why: "Many people bet big with a good hand. Whoever knows that can tell a lie with the chips.",
    story: ["Ed Miller had ace-king and no pair, and bet more than the pot. In that game such a bet always meant a good pair. One player thought about it for 90 seconds. In the end all 3 of them folded.", "Card Player"] },
  once: { name: "One shot", aka: "One and done", part: "after", leak: true, hard: 2,
    is: "Raises before the flop and bets the flop every time, whatever it brings. When somebody calls, the courage is gone.",
    signs: ["They bet nearly every flop after a raise of their own.", "When somebody has called, they check the turn.", "After that check they fold to a bet."],
    beat: "Call the flop with any pair and with any good draw. When they check the turn, bet. The pot is yours.",
    why: "They have learned that the first bet often works. Nobody has told them what to do when it does not.",
    story: null },
  scare: { name: "The card you fear", aka: "Betting the scare card", part: "after", hard: 3,
    is: "Waits for a card that frightens everybody: an ace, a king, or the 3rd card of a suit. Then they bet big, whatever they hold.",
    signs: ["An ace or a king falls, and suddenly they bet.", "The 3rd card of a suit comes, and suddenly they bet.", "On harmless cards they stay quiet."],
    beat: "Ask yourself what they had before this card. Whoever has only called until now seldom has exactly the ace. Call with a good pair.",
    why: "You are afraid of the card, too. And a bet of half the pot only has to work 1 time in 3 to pay for itself.",
    story: null },
  semi: { name: "Half a hand", aka: "The semi-bluff", part: "after", hard: 3,
    is: "Bets and raises hard when one more card would make a flush or a straight. With a finished hand they only call.",
    signs: ["They raise on the flop, and afterwards you see a hand that still needed a card.", "With a good pair they only call.", "When the card does not come, they go quiet."],
    beat: "Stay in with a good pair when they raise on the flop. If the next cards bring no flush and no straight, call again. If they do, let go.",
    why: "They can win in 2 ways. You fold now, or the card comes later.",
    story: null },
  thin: { name: "Takes the small change", aka: "Thin value", part: "after", hard: 4,
    is: "Bets the last card with a middling hand, because somebody with a worse one will pay. Others would just check.",
    signs: ["On the last card they bet about half the pot, and then you see one pair.", "With nothing they check.", "When somebody raises, they fold."],
    beat: "Stop paying them with your weakest pairs. And raise now and then, because a middling hand cannot stand that.",
    why: "The bet pays as soon as they are ahead more than half of the times you call. Over an evening that adds up.",
    story: null },
  price: { name: "Only at the right price", aka: "Calling by the size", part: "after", leak: true, hard: 3,
    is: "Looks at the price and hardly at the cards. A small bet gets called with nearly anything, a big one hardly ever.",
    signs: ["They call small bets on every street.", "As soon as a bet is about as big as the pot, they fold.", "After a small bet you often see weak cards."],
    beat: "Bet big when you have nothing. With a good hand bet small, and do it on every street.",
    why: "A small price never feels like a mistake. But 3 small ones are a big one.",
    story: null },

  /* chips and prizes */
  bully: { name: "The big stack", aka: "The big stack bully", part: "chips", hard: 2,
    is: "Has the most chips and lets everybody feel it. They raise and bet at everybody who could go broke.",
    signs: ["Since they have the most chips, they play far more hands.", "They bet at people with few chips and leave the others alone."],
    beat: "Wait for a good hand and put everything in. They bet with too many hands, and they have the chips to pay you.",
    why: "You can lose everything in this hand. They cannot.",
    story: ["At the World Series of Poker in 1997 Stu Ungar came to the final table with about twice as many chips as anybody else. He raised hand after hand, and most of the others folded or fell apart. It was his third title.", "Card Player"] },
  ladder: { name: "Waits for the prizes", aka: "Laddering", part: "chips", leak: true, hard: 2,
    is: "Would rather survive than win. When only a few players are left, they fold nearly everything until somebody else goes broke.",
    signs: ["As soon as somebody else has very few chips, they stop playing.", "They give up their blinds without a fight."],
    beat: "Raise when they sit in the blinds, every time. And when they do put chips in, get out of the way.",
    why: "One more player out means a better place for everybody who is left.",
    story: ["In 2023 Joe Hachem, a former world champion, folded a pair of kings shortly before the prizes began. The other player showed a pair of aces.", "PokerNews"] },

  /* plans that need a whole evening */
  advert: { name: "The advertisement", aka: "Advertising", part: "plot", hard: 4,
    is: "Plays a silly hand on purpose and makes sure that everybody sees it. After that, they only bet good hands.",
    signs: ["Early in the evening they show a wild bluff and laugh about it.", "From then on they play few hands, and they bet all of them."],
    beat: "Forget the show. Count what they have done since.",
    why: "You remember the one hand that made you laugh. So the next time they bet, you call.",
    story: ["Mike Caro used to burn $100 bills at the table before he played. Everybody thought he did not care about money, and he waited for good hands. He called it very cheap advertising.", "PokerNews"] },
  sleeper: { name: "The sleeper", aka: "Cashing in a tight image", part: "plot", hard: 5,
    is: "Folds for a long time, until everybody believes in their good hands. Then comes one big bluff.",
    signs: ["Many hands without a single bet.", "Then suddenly a big raise, just when everybody looks weak."],
    beat: "Count the quiet hands. The first big bet after a long sleep is the one that may have nothing behind it.",
    why: "Whoever has waited for an hour gets believed. That is worth one big pot.",
    story: null },
  role: { name: "Plays a part", aka: "The hustle", part: "plot", hard: 5,
    is: "Plays like a beginner for a long time. They call too much and say silly things. When the pots get big, somebody else is sitting there.",
    signs: ["From one hand to the next they play completely differently.", "It does not come after a bad loss. It comes when there is something to win."],
    beat: "Look at their last 10 hands, not at the first 30. The old picture is the trap.",
    why: "You have made up your mind about them, and people seldom look twice.",
    story: ["Titanic Thompson, a gambler of the 1920s, played golf equally well with both hands. He played rich men with one hand and hid how good he was. Then he offered them double or nothing, and said he would use the other hand.", "Card Player"] },
  revenge: { name: "Wants it back", aka: "Revenge tilt", part: "plot", leak: true, hard: 2,
    is: "Has lost a big pot to somebody. From now on they play against that one person, whatever the cards are.",
    signs: ["After a big loss they fight with the winner in nearly every hand.", "Against everybody else they play as before."],
    beat: "If they are after you, wait for a good hand and let them come. Do not bluff, they will not fold.",
    why: "It is not a plan, it is anger. To them it feels like a plan.",
    story: ["At the final table of 1997 Ron Stanley lost a big pot with a pair of kings. Soon after that he went all-in with jack-8 and ran into a pair of aces.", "Card Player"] },
  hunter: { name: "Picks a target", aka: "Hunting the weak player", part: "plot", hard: 4,
    is: "Has chosen one person at the table and plays nearly only with them. Mostly it is the one who calls too much or folds too much.",
    signs: ["They raise whenever that person is in the hand.", "When that person folds, they fold as well."],
    beat: "Find out who it is. If it is you, fight back with your good hands. If it is somebody else, join in: the hunter seldom has much.",
    why: "At most tables the chips come from 1 or 2 people. Whoever plays the most hands with them wins the most.",
    story: null },
  study: { name: "Learns you by heart", aka: "Exploitative play", part: "plot", hard: 5,
    is: "Watches what you do and picks the plan that hurts you most. If you fold a lot, they bluff. If you call a lot, they wait for good hands.",
    signs: ["A while after you change something, they change something, too."],
    beat: "Keep changing. As soon as they have an answer, give them another question.",
    why: "Every habit has an answer. They only need to know yours.",
    story: null },
  score: { name: "Watches the score", aka: "Playing to get even", part: "plot", leak: true, hard: 3,
    is: "Counts what the evening has cost so far. Ahead, they guard it and fold nearly everything. Behind, they want it all back and play nearly everything.",
    signs: ["Compare their chips with what they had at the start.", "After a good run they stop playing.", "After losses they are in nearly every hand."],
    beat: "When they are ahead, take their blinds and bet, because they do not want trouble. When they are behind, wait for a good hand. They will pay.",
    why: "The cards do not know how the evening has gone. But hardly anybody likes to go home with less than they brought.",
    story: ["In 2009 a study of 226,351 hands at tables of 6 came out. In the 12 hands after a big loss 135 players played more hands than before. After a big win only 68 did.", "PokerNews"] },
  shows: { name: "Shows only the good ones", aka: "Showing to be believed", part: "plot", hard: 4,
    is: "Everybody has folded, and they turn over a great hand anyway. After that everybody believes them for a while. That is when they bluff.",
    signs: ["They show good hands that nobody has paid for.", "In the hands after it they bet more often.", "When they win and show nothing, there was mostly nothing to show."],
    beat: "What they show is what they want you to know. In the next hands call a little more often.",
    why: "A picture stays longer in the head than a number. You have seen the aces, so the next bet looks like aces, too.",
    story: null },
  gears: { name: "Ebb and flood", aka: "Changing gears", part: "plot", hard: 4,
    is: "Folds nearly everything for 6 hands. Then plays nearly everything for 6 hands. Then it begins again.",
    signs: ["They play in waves: many hands in a row, then none.", "It has nothing to do with winning or losing.", "What was true 10 minutes ago is wrong now."],
    beat: "Count along. When they are quiet, believe every bet. When the wave comes, play your good hands against them.",
    why: "Everybody needs a while to notice that something has changed. In that time they earn.",
    story: ["Doyle Brunson tells of Bill, who always played carefully. One night Bill suddenly bet and raised like mad and won a pile of chips. Then Bill was careful again, and everybody kept paying. Later Bill apologized. It was no plan at all, there had been a fight at home.", "Poker1"] },

  /* words and small movements */
  actor: { name: "The bad actor", aka: "Weak means strong", part: "words", hard: 2,
    is: "Sighs when the cards are great, and puffs up when they are bad.",
    signs: ["They sigh or shrug, bet, and then they have it.", "They stare at you, slam the chips down, and have nothing."],
    beat: "Turn it around. Weak means strong, and strong means weak.",
    why: "Whoever puts on a show wants you to do the wrong thing. So they show you the opposite.",
    story: ["It is an old rule: whoever is weak acts strong, and whoever is strong acts weak. Mike Caro has written a whole book about such signs.", "Wikipedia"] },
  truth: { name: "Tells the truth", aka: "Honest table talk", part: "words", hard: 3,
    is: "Says out loud what they have. It is true, and nobody believes it.",
    signs: ["Compare what they say with the cards you see afterwards. It fits every time."],
    beat: "Believe them. Then decide.",
    why: "At a poker table everybody expects a lie.",
    story: ["In the last hand of the World Series of Poker in 2006 Paul Wasicka said that he had no queen. Jamie Gold answered: Then I've got you. It was the truth. Wasicka called, and Gold won $12,000,000.", "VegasSlotsOnline"] },
  liar: { name: "Says the opposite", aka: "Reverse table talk", part: "words", hard: 3,
    is: "Talks about the hand, and it is never true. Whoever hears that there is nothing should run, and whoever hears that it is strong should stay.",
    signs: ["Compare what they say with the cards you see afterwards. It never fits."],
    beat: "Turn every sentence around. Then decide.",
    why: "Whoever bets and talks the hand down wants to be paid. Whoever warns you wants you to leave.",
    story: ["Zachary Elwood watched 100 hours of poker on video for a book about what players say. Whoever bets and talks down the own hand mostly has a strong one, Elwood found.", "Boing Boing and Zachary Elwood"] },
  dark: { name: "Has not looked", aka: "Playing blind", part: "words", hard: 2,
    is: "Says that they have not looked at their cards, and plays anyway. It is true. They can hold any 2 cards.",
    signs: ["They say it right after the deal, and then they raise.", "The cards you see afterwards are now and then great, and mostly bad.", "After the flop they look, and play like before."],
    beat: "Raise back with a good hand, and call with an average one. Any 2 cards are weaker than you think.",
    why: "Nobody can read in their face what they do not know themselves. And most people do not believe it.",
    story: ["Once a year Matt Matros met friends for a game in Atlantic City in which they raised without looking. One time a player with 8 chips left folded to a bet after long thought. Matros looked afterwards and had queen-3.", "Card Player"] },
  reach: { name: "Reaches too early", aka: "The chip grab", part: "words", leak: true, hard: 3,
    is: "It is somebody else's turn, and they already reach for their chips. It looks like strength. They only want nobody to bet.",
    signs: ["They reach for their chips before it is their turn.", "When somebody bets anyway, they fold.", "When they really have something, they sit still."],
    beat: "Bet. The hand on the chips means: please do not.",
    why: "With a weak hand they want to see the next card for free. With a strong one they would be glad about a bet.",
    story: ["Robert Woolley had missed everything with 5-4. Then the other player picked up a stack of chips, held it over the table and stared. Woolley bet about two thirds of the pot, and the other player folded in disgust.", "PokerNews"] },
  needle: { name: "Gets under your skin", aka: "Needling", part: "words", hard: 3,
    is: "Teases you after every pot you lose, until you want to teach them a lesson. Then they only bet good hands against you.",
    signs: ["They have a remark ready whenever you lose.", "After the remark their bets against you are real."],
    beat: "Smile and fold. The remark is part of the bet.",
    why: "An angry player calls too much.",
    story: null },
  clock: { name: "The clock tells", aka: "The timing tell", part: "words", leak: true, hard: 3,
    is: "Thinks for a long time when the hand is strong, and acts at once when it is weak. They do not notice it themselves.",
    signs: ["Compare how long they think with the cards you see afterwards."],
    beat: "After a long pause, be careful. After a quick call, bet again.",
    why: "With a weak hand there is nothing to think about. With a strong one they work out how to get paid.",
    story: null },
  tell: { name: "One small movement", aka: "The tell", part: "words", leak: true, hard: 4,
    is: "Does the same small thing again and again, and it always means the same.",
    signs: ["Watch for the movement. Then look at the cards when the hand is over."],
    beat: "Find out what it means, say nothing, and use it.",
    why: "Most people control their face and forget their hands.",
    story: ["The player Steve O'Dwyer calls a sign that is right every time an Oreo cookie tell. In the film Rounders a man breaks a cookie apart and eats the cream whenever his hand is good.", "PokerNews"] },

  /* two people */
  pair: { name: "Two against the table", aka: "Collusion", part: "two", hard: 5,
    is: "2 people secretly play together. They never hurt each other, they show each other what they have with small signs, and they push out whoever gets between them.",
    signs: ["When only the 2 of them are left, nobody bets.", "One raises, the other one raises again, and at the end one of them folds.", "Before one of them raises, the other one makes the same small movement."],
    beat: "Never get caught between their raises without a great hand. When you are sure who they are, tell the floor, quietly. Do not shout it across the table.",
    why: "Two hands know more than one, and two raises cost you twice. It is cheating, and no room allows it.",
    story: null }
};
const IDS = Object.keys(BOOK);
IDS.forEach(id => { BOOK[id].id = id; });
const PARTS = { before: "Before the flop", after: "After the flop", chips: "Chips and places", plot: "Plans for a whole evening", words: "Words and small movements", two: "Two people" };

/* Which plans fit the people of the career (people.js). A plan that goes with what everybody already says about them, and for most of them a second one that nobody has noticed yet */
const WHO = {
  joy: { sheriff: .8 }, sam: { lead: .8, block: .6 }, nico: { advert: .8, over: .5 }, edda: { limptrap: .9 }, gus: { isolate: .8 },
  walt: { bully: .9, barrel: .5 }, rita: { rush: .9, jam: .6 }, otis: { trap: .9, click: .6 }, lou: { revenge: .9, clock: .7 },
  magnus: { delay: .8, sleeper: .8 }, frank: { limptrap: .9, ladder: .8 }, priya: { study: .8 }, ivy: { checkraise: .8, truth: .7 },
  cleo: { squeeze: .8, float: .6 }, omar: { hunter: .8, needle: .6 }, yuki: { stab: .9, float: .7 }, marta: { sheriff: .9, tell: .8 },
  vera: { study: .9 }, theo: { over: .8, actor: .8 }, zoe: { barrel: .8, resteal: .6 }, lasse: { small: .8, steal: .8 }
};
/* What they try after that. Once you have found out everything about somebody, and it no longer works against you, they give it up and come back with something new (learns, keep). pair, role, scale and stopgo stay free for people in later places */
const NEXT = {
  joy: ["checkraise", "truth", "tell"], sam: ["delay", "clock", "checkraise"], nico: ["trap", "needle", "small"], edda: ["steal", "float", "checkraise"], gus: ["squeeze", "trap", "stab"],
  walt: ["actor", "trap", "hunter"], rita: ["click", "resteal", "truth"], otis: ["lead", "tell", "stab"], lou: ["over", "squeeze", "actor"],
  magnus: ["float", "over", "needle"], frank: ["steal", "checkraise", "float"], priya: ["stab", "lead", "clock"], ivy: ["barrel", "isolate", "hunter"],
  cleo: ["small", "trap", "delay"], omar: ["block", "limptrap", "over"], yuki: ["hunter", "clock", "actor"], marta: ["lead", "delay", "truth"],
  vera: ["trap", "barrel", "hunter"], theo: ["click", "checkraise", "stab"], zoe: ["squeeze", "trap", "clock"], lasse: ["over", "needle", "trap"]
};
/* The people of the places bring theirs along, in site/tales/*.js: ploys: { scale: .95 }, next: ["trap", "barrel", "actor"]. How to choose: docs/places.md */
const known = id => { let C = node ? null : (root.People || {}).CAST; if (node) try { C = require("./people.js").CAST; } catch (e) { C = null; } return C || {}; };
/* What does not go together, because both want something different of the same cards, or one of them hides the other */
const APART = { trap: "checkraise over scale barrel", small: "barrel over scale bully", delay: "barrel", scale: "block over", lead: "checkraise", jam: "stopgo ladder", ladder: "bully sheriff", sheriff: "small block", revenge: "hunter", actor: "truth clock tell", truth: "clock tell", clock: "tell", sleeper: "steal rush bully small stab barrel sheriff revenge",
  mirror: "scale block over small thin", once: "barrel delay stab", visit: "steal early small limptrap isolate", price: "sheriff", thin: "block small scale", semi: "checkraise click", guard: "resteal ladder", suits: "lucky visit", lucky: "visit rush", score: "ladder bully revenge", shows: "advert", gears: "rush bully steal score shows advert role", liar: "actor truth clock tell", reach: "actor truth clock tell liar", dark: "actor truth clock tell liar reach", early: "sleeper gears" }, ALONE = ["role", "pair"];
const apart = (a, b) => a !== b && (ALONE.includes(a) || ALONE.includes(b) || (APART[a] || "").split(" ").includes(b) || (APART[b] || "").split(" ").includes(a));
// what somebody tries one after the other. Who comes without a list gets three that fit, always the same ones: nothing that somebody else in the same place does, and nothing that needs few chips or a second person
function next(id) {
  if (NEXT[id]) return NEXT[id]; const C = known(), c = C[id]; if (!c || !c.ploys) return []; if (c.next) return c.next; const near = new Set(Object.values(C).filter(x => x.place && x.place === c.place).flatMap(x => Object.keys(x.ploys || {})));
  return c.next = P.shuffle(IDS.filter(x => !/^(pair|role|sleeper|jam|stopgo|ladder)$/.test(x) && fits(c, x) && !near.has(x)), P.seeded(word(id))).slice(0, 3);
}
// what somebody of the career or of a place is up to these days. N: what stayed from earlier evenings (keep), N.more: how often they have tried something new by now
const now = (id, N) => { const n = N && N.more || 0, L = n ? next(id) : []; return n && L.length ? { [L[Math.min(n, L.length) - 1]]: .9 } : WHO[id] || (known()[id] || {}).ploys || null; };
// a long time has gone by, and somebody comes back with something new, whatever you knew. Nothing changes for somebody who has no other idea
const anew = (id, N) => { const n = N && N.more || 0; return n < next(id).length ? { more: n + 1, old: [...(N && N.old || []), ...Object.keys(now(id, N) || {})], fresh: 1, book: { h: 0 } } : N || null; };
/* Somebody whom you have met before sits down again. s: the seat of people.js, N: what stayed (keep). They may have something new, and whoever played a part does not do so any longer once you know it */
function come(s, N) {
  if (!N) return s; if (N.more) s.ploys = { ...now(s.who, N) }; if (N.out && N.out.role && s.turn) { s.style = s.base = s.turn.style; if (s.turn.mind) s.mind = 1; else delete s.mind; if (s.turn.own) s.own = { ...s.turn.own }; } return s;
}


/* Everybody else is drawn anew for every table (Bots.field). Which kinds of player each scheme fits: a style, "mind" for somebody who thinks, "" for all of them. Only those for whom it would be unusual, so that it can be noticed: somebody who raises all the time anyway does not steal, they just raise.
   Two of them need more than a seat: "role" somebody who plays a part, "pair" a second person. They only come up where cast() is told so */
const FITS = {
  steal: "tag rock", resteal: "tag lag rock", squeeze: "tag lag rock mind", isolate: "tag rock", limptrap: "rock tag mind", jam: "rock station lag", stopgo: "tag lag station mind", rush: "", trap: "tag lag mind", checkraise: "tag rock station mind", float: "tag rock mind", delay: "tag rock station mind",
  barrel: "lag tag mind", lead: "station rock mind", block: "tag rock station mind", over: "lag tag rock mind", click: "", stab: "tag rock station mind", sheriff: "rock lag tag station", small: "tag lag mind", scale: "station rock tag lag", bully: "tag mind rock", ladder: "station lag", advert: "lag tag", sleeper: "tag lag mind",
  role: "tag lag mind", revenge: "station lag tag", hunter: "tag lag mind", study: "mind", actor: "", truth: "", needle: "lag tag mind", clock: "", tell: "", pair: "",
  visit: "rock tag lag", guard: "rock lag tag mind", early: "rock tag mind", suits: "rock lag tag", lucky: "rock lag tag mind", mirror: "station rock tag lag", once: "", scare: "tag rock mind station", semi: "tag rock station mind", thin: "rock tag mind station", price: "station rock tag lag", score: "", shows: "rock tag mind", gears: "", liar: "", dark: "", reach: ""
};
const fits = (s, id) => !FITS[id] || FITS[id].split(" ").includes(s.mind ? "mind" : s.style);
/* Gives some of the people at a new table a scheme. o.n: how many of them, o.hard: how difficult they may be to notice, from and to, o.found: what the student has found out before (that comes up less often. The three that only exist in tournaments come up more often there), o.more: may somebody play a part, may two belong together?
   Somebody who watches you anyway (adapt: Vera) always studies you, and has a second scheme that is another one every time. Gives back who got what: [[seat, id], ...] */
// people for one evening: with these styles it would take several to notice it
const SLOW = { lucky: ["lag"], price: ["tag", "lag"], score: ["rock", "tag"] };
function cast(T, o, rng) {
  const r = rng || Math.random, out = [], [lo, hi] = o.hard || [1, 5], found = o.found || {}, deep = T.kind !== "sng" ? 1e9 : Math.min(T.seats[0].stack / T.bb, (T.per || 99) * 8), much = () => Math.round((.85 + .15 * r()) * 100) / 100, free = () => T.seats.map((s, i) => i).filter(i => !T.seats[i].you && !T.seats[i].ploys);
  const give = (i, id) => { const s = T.seats[i]; (s.ploys = s.ploys || {})[id] = much(); out.push([i, id]); if (id === "role") { s.turn = { style: s.style, ...(s.mind ? { mind: 1 } : {}), ...(s.own ? { own: s.own } : {}), at: 18 + Math.floor(r() * 8) }; s.style = "station"; if (s.base) s.base = "station"; s.gear = ""; delete s.mind; } if (id === "pair") { const j = P.shuffle(free().filter(j => j !== i), r)[0]; T.seats[j].ploys = { pair: s.ploys.pair }; s.duo = T.seats[j].duo = "a"; out.push([j, id]); } };
  const may = id => { const b = BOOK[id]; if (b.hard < lo || b.hard > hi || out.some(x => x[1] === id)) return false; if (id === "role" || id === "pair") return !!o.more && T.seats.length > 4 && free().length > 1; if (id === "jam" || id === "stopgo") return deep < 80; if (id === "ladder") return T.kind === "sng" && (T.prizes || [40, 20]).length > 1 && T.seats.length > 4; if (id === "early") return T.seats.length > 4; return id !== "sleeper" || deep > 80; };
  T.seats.forEach((s, i) => { if (s.adapt && !s.ploys) { give(i, "study"); give(i, P.shuffle(["trap", "checkraise", "barrel", "over", "delay", "float", "block", "actor", "clock"].filter(id => !out.some(x => x[1] === id)), r).sort((a, b) => !!found[a] - !!found[b])[0]); } });
  for (let n = o.n || 0; n > 0; n--) {
    const L = IDS.filter(may).map(id => [id, free().filter(i => fits(T.seats[i], id) && !(SLOW[id] || []).includes(T.seats[i].style)), (found[id] ? 1 : 4) * (/^(jam|stopgo|ladder)$/.test(id) ? 3 : 1)]).filter(x => x[1].length); if (!L.length) break; let x = r() * L.reduce((a, l) => a + l[2], 0); const [id, seats] = L.find(l => (x -= l[2]) < 0) || L[L.length - 1]; give(seats[Math.floor(r() * seats.length)], id);
  }
  return out;
}

/* ---------- what a plan has to know ---------- */
// how strongly seat i follows each plan in this hand. A plan that has just failed twice rests for a while, and somebody who studies you borrows the plan that fits you
function plans(T, i) {
  const s = T.seats[i], L = s.ploys, m = s.plot || {}; if (!L) return null; const o = {}; let n = 0;
  for (const id of ORDER) if (L[id]) { o[id] = clamp(L[id] * ((m.rest || {})[id] >= T.hand ? .3 : 1), 0, 1); n++; }
  if (o.study && m.plan) { o[m.plan] = Math.max(o[m.plan] || 0, o.study); } return n ? o : null;
}
// the other half of a pair, or -1. That can be you (your seat has a duo and no plans)
function mate(T, i) { const s = T.seats[i]; if (!s.ploys || !s.ploys.pair) return -1; return T.seats.findIndex((x, j) => j !== i && (x.ploys ? x.ploys.pair : x.you && x.duo) && (x.duo || "") === (s.duo || "")); }
// you tell your partner that you have a very good hand. How: the same small movements as everybody else
function give(T, i) { if (T.street || signs(T).some(x => x.i === i && x.id === "pair")) return false; note(T, { i, k: T.log.length, id: "pair", v: "strong", t: "*" + HINTS[1] }); return true; }
const LATE = ["CO", "BTN", "SB"], SLEEP = 14; // so many quiet hands until a sleeper wakes up
const CALLING = 8; // shows: for so many hands after they have shown a good one they bluff
const WAVE = 6, AHEAD = 12, BEHIND = 10, NUMBERS = "23456789"; // gears: so many hands to a wave. score: with so many big blinds more than at the start somebody guards their chips, with so many fewer they want them back
// the newest card frightens everybody: an ace or a king above the others, or the 3rd card of a suit
const scary = (T, st) => { if (st < 2 || T.board.length < st + 2) return false; const old = T.board.slice(0, st + 1), c = T.board[st + 1], v = x => P.RANKS.indexOf(x[0]); return v(c) > 10 && old.every(x => v(x) < v(c)) || old.filter(x => x[1] === c[1]).length === 2; };
// two cards of a suit on the table, so that a flush is possible
const suited = (T, st) => st > 0 && ["s", "h", "d", "c"].some(y => T.board.slice(0, st + 2).filter(x => x[1] === y).length > 1);
// three of a suit: now somebody can have the flush
const triple = (T, st) => st > 0 && ["s", "h", "d", "c"].some(y => T.board.slice(0, st + 2).filter(x => x[1] === y).length > 2);
// the number somebody believes in, and which wave they are in. Both hang on the name, so they stay the same from evening to evening. A person of a place can bring a number along (luck: "7")
const luck = s => s.who !== "" && s.luck || NUMBERS[word(s.name + "#") % NUMBERS.length], tide = s => (Math.floor(((s.plot || {}).n || 0) / WAVE) + (word(s.name) & 1)) % 2 ? "flood" : "ebb";
/* The situation of seat i in front of entry k of the log (without k: now): what the whole table can see.
   by: who is thought to have just bet, for the question what somebody would do after a bet that has not been made yet */
function scan(T, i, k, by) {
  const s = T.seats[i], L = T.log, end = k == null ? L.length : Math.min(k, L.length), street = k != null && k < L.length ? L[k].s : T.street;
  const gone = T.seats.map(x => !x.pos), last = [-1, -1, -1, -1], checked = new Set(), acted = new Set(), calls = new Set(), limped = new Set(); let raises = 0, called = false, bet = false;
  for (let j = 0; j < end; j++) {
    const e = L[j]; if (e.i < 0 || !e.pot) continue; if (e.a === "fold") { gone[e.i] = true; continue; } if (e.s === street) acted.add(e.i);
    if (e.a === "bet" || e.a === "raise") { last[e.s] = e.i; if (!e.s) raises++; if (e.s === street && e.i === i) bet = true; } else if (e.a === "call") { if (!e.s) { if (raises) { if (e.i === i) called = true; } else limped.add(e.i); } if (e.i === i) calls.add(e.s); } else if (e.a === "check" && e.s === street) checked.add(e.i);
  }
  if (by != null) { last[street] = by; if (!street) raises++; } const boss = last[0], foe = last[street], prev = street ? last[street - 1] : -1, inn = j => j >= 0 && j !== i && !gone[j], left = T.seats.map((x, j) => j).filter(inn), rest = Math.max(1, ...left.map(j => T.seats[j].from));
  // bet: has bet or raised on this street, limped: only called before anybody raised, called: called a raise before the flop, passed: has checked on this street, pfr: raised last before the flop
  // ahead: whoever raised before the flop still has to speak, quiet: nobody bet on the street before, took: called a bet on the street before, fell: whoever made that bet has checked now
  // shot: was the last one to bet the flop, scare: a card has come that frightens everybody, two: a flush is possible, score: 1 clearly more chips than at the start of the evening, -1 clearly fewer, dark: has said that they have not looked
  return { shot: street > 1 && last[1] === i, scare: scary(T, street), two: suited(T, street), score: (x => x >= AHEAD ? 1 : x <= -BEHIND ? -1 : 0)((s.from - (s.bought || T.start || s.from)) / T.bb), dark: signs(T).some(x => x.id === "dark" && x.i === i), street, bet, limped: limped.has(i), called, passed: checked.has(i), pfr: boss === i, ahead: inn(boss) && !acted.has(boss), quiet: street > 1 && prev < 0, took: street > 0 && calls.has(street - 1) && prev !== i && (street > 1 || called), fell: inn(prev) && checked.has(prev), few: s.from <= 16 * T.bb,
    won: ((s.plot || s.book || {}).wins || []).includes(T.hand - 1), rich: s.from >= 1.4 * rest && s.from >= 20 * T.bb, near: near(T, i), foe, left, acted, limps: limped };
}
// the prizes are near when one more has to go, or when somebody else has next to nothing left
function near(T, i) {
  const s = T.seats[i], live = T.seats.filter(x => x.pos).length, poor = T.seats.some((x, j) => j !== i && x.pos && x.from > 0 && x.from < 8 * T.bb && x.from < .5 * s.from), paid = T.kind === "sng" ? (T.prizes || [40, 20]).length : 0;
  return live > 2 && s.from > 5 * T.bb && (poor || live === paid + 1);
}
// the same with the plans of seat i and where they stand. Null for a seat without plans
function facts(T, i, k, by) {
  const p = plans(T, i); if (!p) return null; const f = scan(T, i, k, by), m = T.seats[i].plot || {}, { left, foe, street } = f; f.p = p;
  const mark = j => !left.includes(j) ? "" : foe === j ? "bet" : left.length === 1 ? "only" : street ? "in" : f.limps.has(j) ? "limp" : !f.acted.has(j) && (T.seats[j].pos === "SB" || T.seats[j].pos === "BB") ? "blind" : f.acted.has(j) ? "in" : "";
  if (p.revenge && m.foe) f.foe2 = mark(m.foe.i); if (p.hunter && m.prey) { f.prey = mark(m.prey.i); f.kind = m.prey.k; f.out = !left.includes(m.prey.i); }
  if (p.needle && m.sore >= T.hand) { const y = you(T); f.sore = left.includes(y) && (foe === y || left.length === 1); }
  if (p.advert) f.ad = (m.ad || {}).k || "show"; if (p.sleeper) f.awake = (m.quiet || 0) >= SLEEP; if (p.lucky) f.luck = luck(T.seats[i]); if (p.gears) f.tide = tide(T.seats[i]); if (p.shows) f.show = (m.sh || 0) > 0;
  if (p.pair) { const j = mate(T, i); if (left.includes(j)) { f.third = left.filter(y => y !== j && (street || f.acted.has(y) || T.seats[y].pos === "BB")).length; f.mate = foe === j ? "bet" : left.length === 1 ? "only" : "in"; f.sign = signs(T).some(x => x.id === "pair" && x.i === j); } }
  return f;
}
const you = T => T.seats.findIndex(x => x.you);
// what the others know of it: only the plans that have come out
function open(f, s) { if (!f || !s.out) return null; const p = {}, lent = s.out.study && (s.plot || {}).plan; let n = 0; for (const id in f.p) if (s.out[id] || id === lent) { p[id] = f.p[id]; n++; } return n ? { ...f, p } : null; }

/* ---------- how a plan bends a move ---------- */
/* p: the chances for [fold, check or call, bet or raise] that the style gives. A plan pulls them towards what it wants, the more the stronger it is (x). So the same function that makes somebody act tells
   the coach, once the plan has come out, which hands fit. t: the place of the two cards among all hands before the flop, 0 best, 1 worst. c: nothing, draw, medium, good, strong */
const up = (p, v, x) => { const r = p[2] + Math.max(0, v - p[2]) * x, k = p[2] < 1 ? (1 - r) / (1 - p[2]) : 0; return [p[0] * k, p[1] * k, r]; };
const down = (p, v, x) => { const r = p[2] - Math.max(0, p[2] - v) * x; return [p[0], p[1] + p[2] - r, r]; };
const stay = (p, v, x) => { const add = Math.max(0, v - 1 + p[0]) * x; return [p[0] - add, p[1] + add, p[2]]; };
const quit = (p, v, x) => { const s = 1 - p[0], w = s - Math.max(0, s - v) * x, k = s ? w / s : 0; return [1 - w, p[1] * k, p[2] * k]; };
const all = (p, k, x) => p.map((v, n) => v * (1 - x) + (n === k ? x : 0)), FOLD = 0, CALL = 1, RAISE = 2;
// the order counts: what stands later decides when two plans want something different
const ORDER = ["sheriff", "price", "small", "suits", "lucky", "visit", "early", "steal", "guard", "resteal", "squeeze", "isolate", "bully", "rush", "jam", "stopgo", "stab", "float", "delay", "once", "lead", "barrel", "scare", "semi", "block", "thin", "over", "checkraise", "trap", "limptrap", "click", "scale", "mirror", "value", "study", "hunter", "revenge", "needle", "score", "gears", "shows", "advert", "sleeper", "ladder", "dark", "role", "pair", "actor", "truth", "liar", "clock", "tell", "reach"];
const SMALL = { UTG: .3, HJ: .36, CO: .46, BTN: .62, SB: .5, BB: 0 }, MORE = { UTG: .2, HJ: .26, CO: .36, BTN: .52, SB: .45, BB: 0 };
/* Many plans for later need a flop first, so these people come along more often: with a raise of their own (opens), from the blinds (defends), when they speak last (joins), or for a small price from everywhere (visits) */
const opens = (p, q, t, x) => !q.raises && !q.limp && t < MORE[q.pos] + (q.n < 4 ? .15 : 0) ? up(p, .95, x) : p, one = q => q.raises === 1 && !q.mine && !q.jam && !q.done && q.eff > 14 && q.call <= 5;
const defends = (p, q, t, x) => one(q) && (q.pos === "BB" || q.pos === "SB") && t < (q.pos === "BB" ? .7 : .45) ? stay(p, .85, x) : p, joins = (p, q, t, x) => one(q) && (q.last || q.late) && q.callers < 2 && t < .7 ? stay(down(p, .05, x), .95, x) : p;
const visits = (p, q, t, x) => one(q) && t < (q.last || q.pos === "BB" ? .45 : .28) ? stay(p, .8, x) : !q.raises && q.pos !== "BB" && q.eff > 14 && t < .42 ? stay(p, .7, x) : p;
// two cards that are too dear to somebody to be folded. v: how often they raise with them when nobody has yet
const dear = (p, q, t, x, v) => q.jam && t > .2 ? p : !q.raises ? stay(up(p, v, x), .98, x) : q.raises === 1 ? stay(p, q.call < .25 * q.eff ? .96 : .5, x) : q.call < .3 * q.eff ? stay(p, .7, x) : p;
// cards that often become half of something: two of a suit that lie close together or with an ace, and neighbors
const hopes = code => { const [a, b] = [...code].map(x => P.RANKS.indexOf(x)), d = a - b; return code[2] === "s" ? d < 5 || a === 12 : d === 1 && b > 2; };
const PRE = {
  float: joins, lead: (p, q, t, x) => defends(visits(p, q, t, x), q, t, x), checkraise: defends, delay: opens, barrel: opens, stab: visits, block: (p, q, t, x) => defends(visits(p, q, t, x), q, t, x), over: visits, click: (p, q, t, x, f) => q.raises === 1 && !q.mine && !q.jam && t < .07 ? up(p, .92, x) : visits(p, q, t, x), trap: visits, sheriff: visits, scale: visits,
  steal: (p, q, t, x) => !q.raises && !q.limp && q.eff > 10 && (q.n === 2 ? q.pos === "BTN" : q.late) ? up(p, t < .8 ? 1 : .7, x) : p,
  resteal: (p, q, t, x) => q.raises === 1 && !q.mine && !q.callers && !q.jam && !q.done && (q.pos === "BB" || q.pos === "SB") && LATE.includes(q.opener) && t > .03 ? up(p, t < .5 ? .95 : t < .85 ? .7 : .3, x) : p,
  squeeze: (p, q, t, x) => q.raises === 1 && !q.mine && q.callers && !q.jam && !q.done && t > .03 ? up(p, t < .5 ? .9 : t < .85 ? .6 : .2, x) : p,
  isolate: (p, q, t, x, f) => !q.raises && q.limp && q.limp < 3 && !f.limped && q.eff > 10 ? up(p, t < .7 ? .95 : t < .9 ? .6 : 0, x) : p,
  // other hands only call as well, or a call would give the big ones away
  limptrap: (p, q, t, x, f) => !q.raises && q.eff > 12 && q.pos !== "BB" ? t < .09 ? all(p, CALL, x) : t < .3 ? all(p, CALL, .4 * x) : p : q.raises && f.limped && !q.done ? t < .09 ? all(p, RAISE, x) : t < .16 ? all(p, RAISE, .5 * x) : p : p,
  jam: (p, q, t, x) => {
    if (q.jam || q.done || q.eff > 26) return p; if (!q.raises) return all(p, t < (q.n === 2 ? .5 : q.late ? .34 : .2) ? RAISE : FOLD, x);
    return q.raises === 1 && !q.mine ? all(p, t < (LATE.includes(q.opener) ? .13 : .085) ? RAISE : FOLD, x) : p;
  },
  stopgo: (p, q, t, x) => q.raises === 1 && !q.mine && !q.done && q.eff <= 15 && (q.pos === "BB" || q.pos === "SB") && !q.last && q.call < .5 * q.eff && t < .5 ? all(p, CALL, x) : p,
  rush: (p, q, t, x, f) => !f.won || q.jam ? p : !q.raises ? up(p, .97, x) : q.raises === 1 ? stay(p, q.call < .25 * q.eff ? .97 : .8, x) : t < .4 ? stay(p, .8, x) : p,
  small: (p, q, t, x) => !q.raises ? t < SMALL[q.pos] + (q.n < 4 ? .15 : 0) ? up(p, .95, x) : p : q.raises > 1 && q.mine && t > .03 ? quit(p, .2, x) : p,
  bully: (p, q, t, x, f) => !f.rich || q.jam ? p : !q.raises ? up(p, t < .85 ? .97 : .75, x) : q.raises === 1 && !q.mine && t < .5 ? up(p, .35, x) : p,
  ladder: (p, q, t, x, f) => f.near && t > (q.jam || q.done ? .013 : .03) ? all(p, FOLD, x) : p,
  advert: (p, q, t, x, f) => f.ad === "show" ? q.jam || t < .3 ? p : !q.raises ? up(p, .7, x) : q.raises === 1 && q.call <= 4 ? stay(p, .55, x) : p : t > .15 ? quit(p, .04, x) : p,
  sleeper: (p, q, t, x, f) => !f.awake ? t > .06 ? quit(p, .03, x) : p : !q.jam && !q.done && q.eff > 15 && q.callers < 2 && (q.raises ? q.raises === 1 && !q.mine : q.late || q.n < 4) ? up(p, .9, x) : p,
  revenge: (p, q, t, x, f) => !f.foe2 || q.jam && t > .3 ? p : f.foe2 === "bet" ? stay(up(p, t < .3 ? .55 : t < .6 ? .15 : 0, x), t < .75 ? .85 : .3, x) : !q.raises && f.foe2 !== "in" ? up(p, t < .7 ? .75 : .2, x) : p,
  hunter: (p, q, t, x, f) => f.prey == null ? p : f.out ? t > .08 ? quit(p, .4, x) : p : q.jam ? p : f.prey === "bet" ? stay(up(p, t < .3 ? .45 : 0, x), t < .5 ? .8 : 0, x) : f.prey === "limp" && !q.raises ? up(p, t < .6 ? .95 : 0, x) : f.prey && !q.raises ? up(p, t < .5 ? .7 : 0, x) : p,
  // calls first with nearly anything. Only the best hands raise, and when somebody else raises, it is mostly too much
  visit: (p, q, t, x, f) => !q.raises && q.pos !== "BB" && q.eff > 10 ? t > .05 ? all(p, CALL, t < .9 ? x : .5 * x) : p : f.limped && q.raises === 1 && t > .18 ? quit(p, .1, x) : p,
  guard: (p, q, t, x) => one(q) && (q.pos === "BB" || q.pos === "SB") ? stay(p, q.pos === "BB" ? .98 : .8, x) : p,
  early: (p, q, t, x) => !q.raises && !q.limp && q.eff > 10 && (q.pos === "UTG" || q.pos === "HJ") ? up(p, t < .55 ? .96 : .45, x) : p,
  // these two look for something else than good cards, and everything without it is less fun. code: "AKs", "72o", "77"
  suits: (p, q, t, x, f, code) => code[2] === "s" ? dear(p, q, t, x, 0) : code[2] && t > .08 ? quit(p, .2, x) : p, lucky: (p, q, t, x, f, code) => code.includes(f.luck) ? dear(p, q, t, x, .5) : t > .08 ? quit(p, .2, x) : p, semi: (p, q, t, x, f, code) => hopes(code) ? dear(p, q, t, x, .3) : p,
  price: (p, q, t, x) => !q.raises ? visits(p, q, t, x) : q.raises > 1 || q.mine || q.jam || q.done ? p : q.call > 3 ? t > .05 ? quit(p, .06, x) : p : t < (q.pos === "BB" ? .65 : .55) ? stay(p, .92, x) : p,
  once: (p, q, t, x) => q.late && t > .3 ? p : opens(p, q, t, x), scare: visits, thin: visits, mirror: visits, reach: visits,
  score: (p, q, t, x, f) => f.score > 0 ? t > .1 ? quit(p, .05, x) : p : !f.score ? p : q.jam ? stay(p, t < .3 ? .7 : 0, x) : !q.raises ? stay(up(p, t < .35 ? .65 : .2, x), t < .8 ? .94 : .5, x) : q.raises === 1 ? stay(p, t < .65 ? .9 : .3, x) : t < .3 ? stay(p, .6, x) : p,
  gears: (p, q, t, x, f) => f.tide === "ebb" ? t > .06 ? quit(p, .04, x) : p : q.jam ? p : !q.raises ? stay(up(p, t < .4 ? .6 : .2, x), t < .85 ? .94 : .6, x) : q.raises === 1 && !q.done ? stay(p, t < .7 ? .9 : .3, x) : p,
  shows: (p, q, t, x, f) => !f.show || q.jam ? p : !q.raises ? up(p, t < .65 ? .9 : .4, x) : q.raises === 1 && !q.mine && !q.done && t < .5 ? up(p, .35, x) : p,
  // nobody has looked at these cards, so they cannot make a difference. When it gets expensive, they look
  dark: (p, q, t, x, f) => !f.dark || q.mine || q.jam || q.raises > 1 ? p : q.raises ? [.25, .45, .3] : [.03, .07, .9],
  // never against each other. With somebody in between: raise again, also with nothing, when the other one has made the sign
  pair: (p, q, t, x, f) => !f.mate ? p : f.mate === "bet" ? f.third ? q.jam ? p : up(p, f.sign ? t < .6 ? .8 : .3 : t < .1 ? .6 : 0, x) : t > .015 ? all(p, FOLD, x) : p : f.sign && !q.jam && q.raises < 2 ? up(p, t < .6 ? .6 : 0, x) : p
};
const POST = {
  sheriff: (p, q, c, g, x) => !q.call ? p : c === 2 ? down(stay(p, [.99, .98, .96][q.street - 1], x), 0, x) : c === 0 ? stay(p, (g & 32 ? [.95, .88, .85] : [.7, .5, .35])[q.street - 1], x) : p,
  small: (p, q, c, g, x) => !q.call ? up(p, [.5, .65, .5, .85, .85][c], x) : c < 3 && (q.agg > 1 || q.big > 1) ? quit(p, .12, x) : p,
  stab: (p, q, c, g, x, f) => !q.call && !f.pfr && (f.quiet || q.last && q.street === 1 && !f.ahead) ? up(p, [.92, .94, .82, .95, .95][c], x) : f.bet && q.call && c < 2 ? quit(p, .05, x) : p,
  float: (p, q, c, g, x, f) => q.street < 3 && q.call && q.agg === 1 && q.opp < 3 && q.last && q.big < 2 && c < 2 ? stay(down(p, 0, x), q.street === 1 ? .96 : .55, x) : q.street > 1 && f.took && f.fell && !q.call && q.last ? up(p, [.92, .92, .8, .95, .95][c], x) : p,
  delay: (p, q, c, g, x, f) => !f.pfr || q.call ? p : q.street === 1 ? down(p, [.03, .08, .05, .1, .12][c], x) : f.quiet && q.street === 2 ? up(p, [.92, .95, .92, .97, .97][c], x) : p,
  lead: (p, q, c, g, x, f) => q.street === 1 && !q.call && !q.last && f.ahead ? c === 4 ? down(p, .1, x) : up(p, [.65, .94, .96, .9][c], x) : p,
  barrel: (p, q, c, g, x, f) => q.call || !(q.lead && q.street > 1 || f.pfr && q.street === 1) ? p : c === 2 && q.street > 2 ? down(p, .25, x) : up(p, [[.94, .95, .85, .97, .97], [.95, .96, .75, .97, .98], [.92, .92, 0, .92, .98]][q.street - 1][c], x),
  block: (p, q, c, g, x, f) => q.street < 2 ? p : !q.call && !q.last ? c === 2 ? up(p, .85, x) : c === 3 ? up(p, .75, x) : c === 1 && q.street === 2 ? up(p, .7, x) : p : q.call && f.bet && c < 4 ? quit(p, c === 3 ? .5 : .12, x) : p,
  over: (p, q, c, g, x) => q.street < 2 || q.call ? p : c === 4 || c === 3 && q.street === 3 ? up(p, .97, x) : c === 0 ? up(p, .3, x) : c === 2 ? down(p, .05, x) : p,
  scale: (p, q, c, g, x) => q.call ? p : up(p, [.4, .6, .55, .9, .94][c], x),
  checkraise: (p, q, c, g, x, f) => !q.call ? !q.last && q.street < 3 ? down(p, [.12, .25, .15, .2, .06][c], x) : p : f.passed && q.agg === 1 ? up(p, [.5, .85, .2, .75, .97][c], x) : p,
  // with a good hand they wait on the flop as well, only the very strong ones keep waiting
  trap: (p, q, c, g, x) => c === 3 && q.street === 1 ? down(p, q.call ? .06 : .15, x) : c !== 4 ? p : q.street === 3 ? up(p, .96, x) : !q.call ? down(p, .06, x) : q.street === 1 ? down(p, .04, x) : up(down(p, .5, x), .5, x),
  click: (p, q, c, g, x) => !q.call ? p : c === 4 ? up(p, .95, x) : c === 3 ? up(p, q.agg === 1 ? .7 : .2, x) : down(p, .02, x),
  value: (p, q, c, g, x) => c < 2 ? down(p, .04, x) : !q.call && c > 2 ? up(p, .96, x) : p,
  bully: (p, q, c, g, x, f) => !f.rich ? p : !q.call ? up(p, [.75, .85, .6, .92, .92][c], x) : c < 2 && q.agg === 1 ? up(p, [.12, .4][c], x) : p,
  hunter: (p, q, c, g, x, f) => f.prey == null || f.out || f.prey === "in" ? p : f.kind === "calls" ? !q.call ? c < 2 ? down(p, .12, x) : up(p, [0, 0, .62, .96, .96][c], x) : p : !q.call ? up(p, [.85, .88, .5, .9, .92][c], x) : c < 2 ? up(p, [.12, .35][c], x) : p,
  revenge: (p, q, c, g, x, f) => !f.foe2 || f.foe2 === "in" ? p : !q.call ? up(p, [.75, .85, .55, .92, .92][c], x) : stay(up(p, [.18, .42, .1, .4, .7][c], x), [.45, .95, .95, 1, 1][c], x),
  needle: (p, q, c, g, x, f) => !f.sore ? p : c < 2 ? down(p, 0, x) : c > 2 && !q.call ? up(p, .97, x) : p,
  advert: (p, q, c, g, x, f) => f.ad === "show" ? c > 1 ? p : !q.call ? q.street === 3 ? down(p, .1, x) : up(p, q.street === 1 ? .92 : .6, x) : q.street === 3 && q.big < 2 ? stay(p, .4, x) : p : c < 2 ? down(p, 0, x) : !q.call ? c === 2 ? down(p, .05, x) : up(p, .97, x) : p,
  sleeper: (p, q, c, g, x, f) => !f.awake ? c < 2 ? quit(down(p, 0, x), .1, x) : p : !q.call && (q.lead || f.pfr) ? up(p, .94, x) : p,
  ladder: (p, q, c, g, x, f) => !f.near ? p : c < 3 ? quit(down(p, .03, x), c === 1 && q.big < 1 ? .5 : .1, x) : c === 3 && q.call && q.big > 1 ? quit(p, .4, x) : p,
  pair: (p, q, c, g, x, f) => !f.mate ? p : f.mate === "only" || f.mate === "bet" && !f.third ? !q.call ? down(p, 0, x) : c < 4 ? all(p, FOLD, x) : down(p, 0, x) : !q.call ? up(p, [.4, .6, .4, .9, .9][c], x) : f.mate === "bet" && q.agg === 1 ? up(p, [.35, .5, .1, .5, .85][c], x) : p,
  suits: (p, q, c, g, x, f) => c === 1 && q.call && f.two && q.street < 3 ? stay(p, .98, x) : p,
  once: (p, q, c, g, x, f) => q.street === 1 ? !q.call && f.pfr ? up(p, [.95, .96, .93, .97, .97][c], x) : f.bet && q.call && c < 3 ? quit(p, c === 1 ? .35 : .08, x) : p : !f.shot || c > 2 ? p : q.call ? quit(p, c === 2 ? .15 : .05, x) : down(p, .03, x),
  // quiet until the card has come, and then loud with anything
  scare: (p, q, c, g, x, f) => q.street < 2 ? p : f.scare ? !q.call ? up(p, [.92, .93, .85, .95, .95][c], x) : c < 2 && q.agg === 1 && q.opp < 3 ? up(p, .3, x) : p : !q.call && c < 3 ? down(p, [.08, .2, .15][c], x) : p,
  // loud as long as something is missing, calm as soon as it is there
  semi: (p, q, c, g, x) => q.street > 2 ? c < 2 ? down(p, .05, x) : p : c === 1 ? !q.call ? up(p, .97, x) : q.agg === 1 ? up(p, .8, x) : stay(p, .8, x) : c > 2 ? down(p, q.call ? 0 : .2, x) : !c && g >> 3 & 3 ? !q.call ? up(p, .85, x) : q.agg === 1 ? stay(up(p, .35, x), .8, x) : p : p,
  thin: (p, q, c, g, x, f) => q.street < 3 ? c === 2 && q.call && q.big < 2 ? stay(p, .92, x) : p : !q.call ? c < 2 ? down(p, .04, x) : up(p, [0, 0, .93, .96, .9][c], x) : f.bet && c < 4 ? quit(p, c === 3 ? .4 : .04, x) : p,
  price: (p, q, c, g, x) => !q.call ? p : q.big === 0 ? stay(p, [.85, .98, .98, 1, 1][c], x) : q.big === 2 && c < 4 ? quit(p, c === 3 ? .35 : .05, x) : p,
  mirror: (p, q, c, g, x) => q.call ? p : up(p, [.4, .55, .4, .9, .94][c], x),
  score: (p, q, c, g, x, f) => f.score > 0 ? c < 3 ? quit(down(p, .05, x), .2, x) : p : !f.score ? p : !q.call ? up(p, [.45, .7, .5, .9, .9][c], x) : stay(p, [.4, .95, .95, 1, 1][c], x),
  gears: (p, q, c, g, x, f) => f.tide === "ebb" ? c < 2 ? down(p, .05, x) : p : !q.call ? up(p, [.45, .7, .5, .9, .9][c], x) : c === 2 ? stay(p, .9, x) : p,
  shows: (p, q, c, g, x, f) => f.show && !q.call ? up(p, [.85, .92, .5, .9, .9][c], x) : p,
  // few chips, and the call came before the flop: now everything, whatever lies there
  stopgo: (p, q, c, g, x, f) => q.street === 1 && !q.call && f.few && f.called ? up(p, .97, x) : p
};
/* which: only the plans that have come out are in q.s when somebody else asks. why: a list that takes [id, before, after] of every plan that changed something, for the count of what a plan has done */
function pre(p, q, t, why, code) { const f = q.s; for (const id of ORDER) if (f.p[id] && PRE[id]) { const was = p; p = PRE[id](p, q, t, f.p[id], f, code || ""); if (why && was !== p) why.push([id, was, p]); } return q.call ? p : [0, p[0] + p[1], p[2]]; }
// nobody gives up a big pot to save a few chips, whatever the plan is
function post(p, q, g, why) { const f = q.s, c = g & 7, base = p; for (const id of ORDER) if (f.p[id] && POST[id]) { const was = p; p = POST[id](p, q, c, g, f.p[id], f); if (why && was !== p) why.push([id, was, p]); } return !q.call ? [0, p[0] + p[1], p[2]] : p[0] > base[0] && (q.call < .18 * q.pot && q.done || q.call >= q.stack && q.call < .45 * q.pot) ? base : p; }

/* ---------- how much ---------- */
/* The size of a bet when nobody has bet yet: [the chances for a small, a normal and a big one, and if the plan has a size of its own the part of the pot from and to]. Small is up to .42 of the pot, normal up to .8 */
const SIZE = {
  small: (q, c) => c === 4 && q.street > 1 ? null : [[1, 0, 0], .28, .38], lead: (q, c, f) => q.street === 1 && !q.last && f.ahead ? [[1, 0, 0], .26, .4] : null, barrel: (q, c, f) => q.lead && q.street > 1 ? [[0, .35, .65], 0, 0] : null,
  block: (q, c) => q.street > 1 && !q.last && c > 0 && c < 4 && (q.street === 2 || c > 1) ? [[1, 0, 0], .2, .3] : null, over: (q, c) => q.street > 1 && (c === 4 || c === 0 || c === 3 && q.street === 3) ? [[0, 0, 1], 1.3, 2.1] : null, scale: (q, c) => c > 2 ? [[0, 0, 1], .9, 1.15] : [[1, 0, 0], .25, .36],
  value: (q, c) => c > 2 ? [[.1, .5, .4], 0, 0] : null, needle: (q, c, f) => f.sore && c > 2 ? [[0, .5, .5], 0, 0] : null, advert: (q, c, f) => f.ad === "show" ? [[.9, .1, 0], 0, 0] : c > 2 ? [[.1, .5, .4], 0, 0] : null, sleeper: (q, c, f) => f.awake ? [[0, .4, .6], 0, 0] : null, stab: (q, c, f) => f.quiet && !f.pfr ? [[.3, .7, 0], 0, 0] : null,
  thin: (q, c) => q.street === 3 && (c === 2 || c === 3) ? [[0, 1, 0], .44, .58] : null, scare: (q, c, f) => f.scare ? [[0, 0, 1], .85, 1.1] : null, once: (q, c, f) => q.street === 1 && f.pfr ? [[0, 1, 0], .5, .66] : null, semi: (q, c) => c < 2 && q.street < 3 ? [[0, .5, .5], 0, 0] : null, shows: (q, c, f) => f.show ? [[0, .6, .4], 0, 0] : null,
  mirror: (q, c) => c > 2 ? [[1, 0, 0], .25, .36] : [[0, 0, 1], .9, 1.15]
};
// the plan that decides about the size for this group, with its three chances, its own size (from and to, or 0) and how strong it is. Null when there is none
function wants(q, c) { const f = q.s; let w = null; for (const id of ORDER) if (f.p[id] && SIZE[id]) { const s = SIZE[id](q, c, f); if (s) w = { id, z: s[0], from: s[1], to: s[2], x: f.p[id] }; } return w; }
// which plans show in the size of a bet, y: the part of the pot
const sized = (q, c, y) => { const f = q.s, on = id => f.p[id] && SIZE[id](q, c, f); return ["over", "block", "small", "scale", "mirror"].filter(id => on(id) && (id === "over" ? y >= 1.27 : id === "block" ? y <= .33 : id === "small" ? y <= .41 : c > 2 === (id === "mirror" ? y <= .5 : y > .5))); };
// z: the three chances of the style
function sizes(z, q, c) { const f = q.s; for (const id of ORDER) if (f.p[id] && SIZE[id]) { const s = SIZE[id](q, c, f), x = f.p[id]; if (s) z = z.map((v, k) => v * (1 - x) + s[0][k] * x); } return z; }
// the bet itself, as a part of the pot. x: which of the three it is
function part(q, c, x, usual, r) { const f = q.s; let id = "", s = null; for (const k of ORDER) if (f.p[k] && SIZE[k]) { const y = SIZE[k](q, c, f); if (y && y[1]) { id = k; s = y; } } return s && s[0][x] === 1 && r() < .35 + .65 * f.p[id] ? s[1] + (s[2] - s[1]) * r() : usual; }
// a raise to how much: before the flop a factor for the usual size, "min" for the smallest and "max" for everything
function raise(q, c, r) {
  const f = q.s, on = id => f.p[id] && r() < .25 + .75 * f.p[id]; if (!q.street) return q.eff <= 26 && !q.jam && f.p.jam && q.raises < 2 && on("jam") ? "max" : q.eff <= 13 ? 1 : f.p.small && !q.raises && !q.limp && on("small") || f.p.click && q.raises && !q.jam && on("click") ? "min" : q.raises === 1 && q.callers && f.p.squeeze ? 1.3 : !q.raises && q.limp && f.p.isolate ? 1.2 : 1;
  return q.street === 1 && !q.call && f.few && f.called && f.p.stopgo ? "max" : q.call && c > 2 && f.p.click && on("click") ? "min" : 1;
}

/* ---------- words and small movements ---------- */
/* Most of what somebody does at the table means nothing. With a few plans it does, and only then it depends on the own two cards, because giving something away is what these people do.
   T.signs keeps it for the hand: { i: who, k: the entry in the log it belongs to, id: the plan or "" for a movement without a meaning, v: what everybody could see, t: the text }. A text with a star in front is a movement, not words */
const MOVES = ["touches the watch", "looks at the chips", "leans back", "sits up straight", "taps the table", "rubs the chin", "looks out of the window", "takes a sip of water", "straightens the cards", "turns a chip over"];
const HINTS = ["touches the left ear", "puts a chip on the cards", "coughs quietly", "folds both hands"]; // how one of a pair tells the other one
const WORDS = {
  actor: { weak: ["*sighs", "*shrugs", "I suppose I have to bet.", "*looks unhappy", "Oh well."], strong: ["*stares at you", "*slams the chips down", "You don't want to call this.", "*pushes the chips far into the middle"] },
  truth: { have: ["I have it. Really.", "Fold. I mean it.", "This one is strong. Don't pay me.", "I would not call."], nothing: ["I have nothing at all.", "Pure bluff. Call me.", "There is nothing behind this.", "Honestly? Nothing."] },
  clock: { slow: ["*thinks for a long time"], fast: ["*acts at once"] },
  needle: { tease: ["You make this too easy.", "I could do this all night.", "Same time tomorrow?", "Did you look at your cards at all?", "Don't be angry. It's only money.", "I almost felt sorry. Almost."] },
  revenge: { start: ["I'll get that back.", "That one was mine. You'll see.", "We're not done, you and I."], end: ["Now we're even.", "That's better."] },
  study: { note: ["*writes something down", "*watches you for a while", "*nods slowly and looks at your chips"] },
  role: { naive: ["Is a flush better than a straight?", "Wait, is it my turn?", "What beats two pair?", "Do I have to bet now?", "I never know when to stop.", "My cousin says I should just call."], out: ["It took you long enough.", "Ah. You noticed.", "And I was having such a good time."] },
  hunter: { eye: ["*looks at NAME first, then at the cards"] },
  dark: { blind: ["I have not looked at my cards.", "I'll play this one without looking.", "No idea what I have. Let's go.", "Cards? I'll look later."] },
  reach: { grab: ["*reaches for the chips", "*picks up a handful of chips", "*already counts out a bet"] },
  new: { hello: ["Last time you knew what I was doing. Not tonight.", "I have changed a few things since last time.", "You will not catch me with that again.", "I have been practicing. You will see.", "I know that you know. So I stopped."] } // the first words of somebody who has given up a scheme (keep)
};
WORDS.liar = WORDS.truth; // the same sentences, and nobody can hear which of the two it is
/* What some people say while their plan is at work, now and then. By the move that they make. It is no sign for the coach, it only makes somebody easier to notice, and more like somebody you know */
const LINES = {
  sheriff: { call: ["Somebody has to keep you honest.", "I pay to see it.", "Then show me."] }, visit: { call: ["I only want to see the flop.", "It's just 1 big blind.", "I'm in. It's cheap."], fold: ["Then without me.", "I only wanted to look."] },
  guard: { call: ["Not so fast. I paid for this.", "That is my blind.", "You want it? Come and get it."] }, suits: { call: ["They look so good together.", "I can't fold those 2."], raise: ["They look so good together."] },
  lucky: { call: ["That's my number.", "I have a good feeling."], raise: ["That's my number.", "I have a good feeling."] }, price: { call: ["For that little? Sure.", "I can afford that."], fold: ["Too expensive.", "Not for that much."] },
  score: { fold: ["I have what I came for.", "I'm happy with what I have."], call: ["I'm not going home like this.", "I need one good hand now."], raise: ["I'm not going home like this.", "Time to get it back."] },
  rush: { call: ["I can't lose tonight.", "Don't stop me now."], raise: ["I can't lose tonight.", "Don't stop me now."] }, bully: { raise: ["How much do you have left?", "Can you afford that?"] }, ladder: { fold: ["I'm in no hurry.", "After you."] },
  jam: { raise: ["All or nothing.", "Let's get it over with."] }, stab: { raise: ["Nobody? Then it's mine.", "If nobody wants it."] }, resteal: { raise: ["Always from that seat.", "Not today."] }, isolate: { raise: ["Just the 2 of us.", "Let's keep this small."] },
  small: { raise: ["Just a little one.", "Nothing big."] }, once: { check: ["It was worth a try.", "Fine."], fold: ["It was worth a try.", "Fine, take it."] }, thin: { raise: ["A little something for me.", "Just the change."] }, block: { raise: ["I'll set the price."] }
};
const TALK = { score: .08, visit: .12, sheriff: .12, bully: .15, price: .18, rush: .2 }; // how often, for those whose plan is at work in nearly every hand. For the others .28
const word = t => { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x9E3779B1) >>> 0; return (h ^ h >>> 13) >>> 0; };
// the one movement of somebody with "tell", and whether it means a good hand or nothing. Both hang on the name, so they stay the same from evening to evening
const habit = s => { const h = word(s.name + "?"); return { t: MOVES[h % MOVES.length], v: h >>> 8 & 1 ? "good" : "bad" }; }, hint = (T, i) => HINTS[word([T.seats[i].name, (T.seats[mate(T, i)] || {}).name || ""].sort().join()) % HINTS.length];
const signs = T => T.signs && T.signs.h === T.hand ? T.signs.l : [], used = T => T.used && T.used.h === T.hand ? T.used.l : [];
const say = (id, v, n) => { const L = WORDS[id][v]; return L[Math.floor(n * L.length) % L.length]; }, note = (T, x) => { if (!T.signs || T.signs.h !== T.hand) T.signs = { h: T.hand, l: [] }; T.signs.l.push(x); };
// right after the deal: one of a pair has a very good hand and shows it to the other one
function dealt(T) {
  T.signs = { h: T.hand, l: [] }; T.used = { h: T.hand, l: [] };
  T.seats.forEach((s, i) => { const m = s.plot; if (!m || !m.foes) return; const j = T.seats.findIndex((x, k) => k !== i && (x.you ? m.foes[0] === "you" : x.name === m.foes[0])); if (j >= 0) m.foe = { i: j, left: m.foes[1], who: m.foes[0] }; delete m.foes; });
  if (T.hand === 1) { const i = T.seats.findIndex(s => s.fresh && s.pos); if (i >= 0) note(T, { i, k: T.log.length, id: "new", v: "", t: say("new", "hello", P.seeded(mix(T.r, 1, i, 97))()) }); }
  T.seats.forEach((s, i) => { if (s.pos && s.ploys && s.ploys.pair && mate(T, i) >= 0 && T.seats[mate(T, i)].pos && s.cards.length === 2 && Bt().TOP[P.codeOf(s.cards)] < .1) note(T, { i, k: T.log.length, id: "pair", v: "strong", t: "*" + hint(T, i) }); });
  // somebody plays this hand without looking. Which hand that is has nothing to do with the cards
  if (!T.signs.l.length) { const i = T.seats.findIndex((s, i) => s.pos && s.ploys && s.ploys.dark && s.stack > 9 * T.bb && P.seeded(mix(T.r, T.hand, i, 53))() < .36 * s.ploys.dark); if (i >= 0) note(T, { i, k: T.log.length, id: "dark", v: "blind", t: say("dark", "blind", P.seeded(mix(T.r, T.hand, i, 59))()) }); }
}
/* The only sign that comes before somebody else has decided. Nobody has bet, and whoever still has to speak and has little already reaches for the chips, so that nobody does. Asked after every move and every new card (said), once in every round. Who comes after you waits with it until it is your turn, so that you see it while you decide */
function waits(T) {
  const j = T.turn, k = T.log.length, L = signs(T), n = T.seats.length; if (T.over || T.todo || !T.street || j < 0 || !T.seats.some(s => s.ploys && s.ploys.reach) || Tb.legal(T).call || L.some(x => x.k === k || x.k === k - 1 && x.i === T.log[k - 1].i)) return; const board = Bt().boardInfo(T.board.map(c => ID[c]));
  for (let d = 1; d < n; d++) {
    const i = (j + d) % n, s = T.seats[i], can = s.pos && !s.fold && !s.done && s.stack > 0; if (s.you && can) return; const x = can && (plans(T, i) || {}).reach; if (!x || L.some(y => y.i === i && y.id === "reach" && y.s === T.street)) continue;
    const r = P.seeded(mix(T.r, T.hand, i, k, 61)); if (r() < x * SAYS.reach.grab[Bt().group(ID[s.cards[0]], ID[s.cards[1]], board) & 7]) return note(T, { i, k, s: T.street, id: "reach", v: "grab", t: say("reach", "grab", r()) });
  }
}
// what goes with the plan that has just made somebody move (LINES)
const chat = (T, i, a, r) => { const k = T.log.length, x = used(T).find(([j, id, n]) => j === i && n === k && LINES[id] && LINES[id][a]); if (!x || r() > (TALK[x[1]] || .28)) return false; const m = T.seats[i].plot = T.seats[i].plot || {}, L = LINES[x[1]][a].filter(t => t !== m.line); if (!L.length) return false; m.line = L[Math.floor(r() * L.length)]; note(T, { i, k, id: "say", v: "", t: m.line }); return true; };
/* What seat i shows with the move it is about to make. c: its group after the flop, -1 before it. a: the move */
function show(T, i, a, c, r) {
  const s = T.seats[i], p = plans(T, i) || {}, k = T.log.length, put = (id, v, t) => note(T, { i, k, id, v, t: t || say(id, v, r()) }), hot = a === "raise", m = s.plot || {};
  if (p.role && !m.turned && r() < .1) return put("role", "naive"); if (p.hunter && m.prey && !T.street && hot && T.seats[m.prey.i] && !T.seats[m.prey.i].fold && r() < .7) return put("hunter", "eye", say("hunter", "eye", 0).replace("NAME", T.seats[m.prey.i].you ? "you" : T.seats[m.prey.i].name));
  if (p.study && m.fresh === T.hand && !signs(T).some(x => x.i === i)) return put("study", "note"); if (c < 0) return chat(T, i, a, r) || (r() < .03 ? idle(T, i, k, r) : null);
  if (p.actor && hot && c !== 2 && r() < .85 * p.actor) return put("actor", c > 2 ? "weak" : "strong"); if (p.truth && hot && c !== 2 && r() < .85 * p.truth) return put("truth", c > 2 ? "have" : "nothing"); if (p.liar && hot && c !== 2 && r() < .85 * p.liar) return put("liar", c > 2 ? "nothing" : "have");
  if (p.clock && a !== "fold" && c !== 2 && r() < p.clock) return put("clock", c > 2 ? "slow" : "fast"); if (p.tell && a !== "fold" && (habit(s).v === "good") === c > 2 && c !== 2 && r() < p.tell) return put("tell", habit(s).v, "*" + habit(s).t);
  return chat(T, i, a, r) || (r() < .05 ? idle(T, i, k, r) : null);
}
// a movement without a meaning, never the one that gives this person away
const idle = (T, i, k, r) => { const s = T.seats[i], own = s.ploys && s.ploys.tell ? habit(s).t : "", L = MOVES.filter(t => t !== own); note(T, { i, k, id: "", v: "", t: "*" + L[Math.floor(r() * L.length)] }); };
// the newest sign that belongs to the last move, or to the deal: { i, t, k }, k: how many moves the hand had by then, as in talk.js
function said(T) { waits(T); const k = T.log.length, L = signs(T).filter(x => /^(pair|new|dark|reach)$/.test(x.id) ? x.k === k : x.k === k - 1 && (T.log[k - 1] || {}).i === x.i), x = L[L.length - 1]; return x ? { i: x.i, t: x.t, k } : null; }
/* Once a sign has come out, it says something about the cards: how likely each group shows it. c: the group of a hand at that moment. Null when the sign says nothing about a hand after the flop */
const SAYS = { actor: { weak: [.03, .03, .06, .8, .8], strong: [.8, .8, .06, .03, .03] }, truth: { have: [.03, .03, .06, .8, .8], nothing: [.8, .8, .06, .03, .03] }, clock: { slow: [.03, .03, .08, .9, .9], fast: [.9, .9, .2, .03, .03] }, tell: { good: [.03, .03, .05, .8, .8], bad: [.8, .8, .05, .03, .03] }, liar: { nothing: [.03, .03, .06, .8, .8], have: [.8, .8, .06, .03, .03] }, reach: { grab: [.85, .5, .35, .04, .04] } };
// does sign x belong to the move at entry k of the log? Whoever reaches too early does so before the move
const goes = (T, x, k) => x.id !== "reach" ? x.k === k : k >= x.k && (T.log[k] || {}).i === x.i && T.log[k].s === x.s && !T.log.slice(x.k, k).some(e => e.i === x.i);
function weight(T, i, k, c) { const s = T.seats[i]; let w = 1; if (!s.out) return w; for (const x of signs(T)) if (x.i === i && s.out[x.id] && SAYS[x.id] && goes(T, x, k)) w *= SAYS[x.id][x.v][c]; return w; }
// somebody has reached for the chips and has not moved since: how likely that is with each group of hands, or null
const waiting = (T, i) => { const s = T.seats[i], x = !T.over && s.out && s.out.reach && signs(T).find(x => x.i === i && x.id === "reach" && x.s === T.street); return x && !T.log.slice(x.k).some(e => e.i === i) ? SAYS.reach.grab : null; };
// a number for the signs at entry k of the log that say something by now, 0 without any (for the memory of mind.js)
const trace = (T, k) => { let h = 0; for (const x of signs(T)) if (SAYS[x.id] && (T.seats[x.i].out || {})[x.id] && goes(T, x, k)) h = mix(h, x.i, word(x.id + x.v)); return h; };
// what the coach and the players who think have to look at again when it changes
const key = T => T.seats.map(s => s.out ? JSON.stringify([s.out, s.ploys, s.plot || 0]) : "").join("|") + (T.know || 0) + ":" + signs(T).length;
// the sign of a pair means a very good hand before the flop
const strong = (T, i) => { const s = T.seats[i]; return !!(s.out && s.out.pair) && signs(T).some(x => x.i === i && x.id === "pair"); };

/* ---------- who somebody really is ---------- */
// somebody who plays a part acts, after a while, like the person they are. The table still sees the part until it has come out
function real(T, i) { const s = T.seats[i], t = s.turn; if (!t || !s.ploys || !s.ploys.role || !(s.plot || {}).turned || (s.out || {}).role) return T; return { ...T, seats: T.seats.map((x, j) => j === i ? { ...x, style: t.style, mind: t.mind, own: t.own || null } : x) }; }

/* ---------- what the coach says about it ---------- */
/* One sentence about somebody whose plan has come out, when that plan matters for the decision of seat me right now: { i, id, t }, or null. The numbers of the coach count with it already, this is the reason in words */
function words(T, me) {
  if (T.over || !T.seats.some((s, i) => i !== me && s.out && !s.fold && s.pos)) return null; const B = Bt(), L = T.log, st = T.street, seats = T.seats, nm = j => j === me ? "you" : seats[j].name, live = j => j >= 0 && j !== me && seats[j].pos && !seats[j].fold, known = j => live(j) && seats[j].out;
  const view = (j, k) => { const f = facts(T, j, k); return f && open(f, seats[j]); }, last = (j, t) => L.reduce((a, e, k) => e.i === j && e.s === t && e.pot && up2(e) ? k : a, -1);
  // two who play together, and somebody who stands between them
  const a2 = seats.findIndex((s, j) => known(j) && s.out.pair && live(mate(T, j))); if (a2 >= 0 && L.some(e => (e.i === a2 || e.i === mate(T, a2)) && e.s === st && e.pot && up2(e))) return { i: a2, id: "pair", t: `${nm(a2)} and ${nm(mate(T, a2))} play together. Do not get caught between them without a great hand.` };
  let k = -1; for (let n = L.length - 1; n >= 0 && k < 0; n--) if (L[n].i >= 0 && L[n].i !== me && L[n].s === st && L[n].pot && up2(L[n])) k = n; const L2 = Tb.legal(T), facing = L2 && L2.call > 0 && k >= 0;
  if (facing && known(L[k].i)) { // somebody has bet or raised, and you have to answer
    const e = L[k], j = e.i, n = nm(j), f = view(j, k), q = st ? B.askPost(T, j, k) : B.askPre(T, j, k), on = id => f && f.p[id], out = (id, t) => ({ i: j, id, t }), size = e.n / Math.max(1, e.pot), sign = signs(T).find(x => x.i === j && x.k === k && SAYS[x.id] && seats[j].out[x.id]), after = f && f.foe2 && (seats[j].plot || {}).foe, prey = f && f.prey && (seats[j].plot || {}).prey, lent = seats[j].out.study && (seats[j].plot || {}).plan;
    if (sign) { const good = sign.id === "liar" ? sign.v === "nothing" : { weak: 1, have: 1, slow: 1, good: 1 }[sign.v], end = good ? "a good hand" : "a weak hand"; return out(sign.id, sign.id === "actor" ? good ? `${n} looked unhappy before this ${e.a}. With ${n} that means a good hand.` : `${n} tries to look strong. With ${n} that means there is nothing behind it.` : sign.id === "truth" ? `${n} says ${good ? "the hand is good" : "there is nothing behind it"}, and ${n} tells the truth.` : sign.id === "liar" ? `${n} says ${good ? "there is nothing behind it" : "the hand is good"}. With ${n} the opposite is true.` : sign.id === "clock" ? `${n} ${good ? "thought for a long time" : "acted at once"}. With ${n} that means ${end}.` : `${n} ${sign.t.replace(/^\*/, "")}. With ${n} that means ${end}.`); }
    const ahead = on("score") && f.score > 0, behind = on("score") && f.score < 0;
    if (!st) {
      if (on("dark") && f.dark) return out("dark", `${n} has not looked at the cards. So this can be any 2 cards.`);
      if (on("limptrap") && f.limped) return out("limptrap", `${n} only called at first and now raises. That means one of the best hands.`);
      if (on("jam") && e.all && q.eff <= 26) return out("jam", `With few chips ${n} goes all-in with many hands, not only with the best ones.`);
      if (after) return out("revenge", `${n} wants the chips back from ${nm(after.i)}${after.i === me ? "" : ","} and raises with many hands.`.replace(", and", " and"));
      if (prey) return out("hunter", prey.i === me ? `${n} has picked you as the target, so this can be an average hand.` : `${n} is after ${nm(prey.i)}, so this can be an average hand.`);
      if (on("sleeper") && f.awake) return out("sleeper", `${n} has been quiet for a long time. This is the moment for a big bluff.`);
      if (on("advert")) return out("advert", f.ad === "cash" ? `Since the show ${n} raises only with good hands.` : `${n} is putting on a show again and raises with silly hands.`);
      if (on("ladder") && f.near) return out("ladder", `${n} is waiting for somebody else to go broke. A raise now means one of the best hands.`);
      if (on("shows") && f.show) return out("shows", `${n} has just shown a good hand, so that everybody believes the next raise. This one can be weak.`);
      if (on("gears")) return out("gears", f.tide === "ebb" ? `${n} is in a quiet phase. A raise now means a very good hand.` : `${n} is in a wild phase and plays nearly everything.`);
      if (ahead) return out("score", `${n} is ahead tonight and guards the chips. A raise means a very good hand.`); if (behind) return out("score", `${n} has lost chips tonight, wants them back and raises with many hands.`);
      if (on("visit")) return out("visit", `${n} mostly just calls before the flop. A raise is rare and means a very good hand.`);
      if (on("squeeze") && q.raises === 1 && q.callers) return out("squeeze", `${n} raises big whenever somebody has only called, also with weak hands.`);
      if (on("resteal") && q.raises === 1 && !q.callers && (q.pos === "BB" || q.pos === "SB") && LATE.includes(q.opener)) return out(lent === "resteal" ? "study" : "resteal", lent === "resteal" ? `${n} has noticed that you raise a lot, and raises back with all kinds of hands.` : `From the blinds ${n} raises back with all kinds of hands.`);
      if (on("isolate") && !q.raises && q.limp) return out("isolate", `${n} raises at everybody who only calls, so this need not be a strong hand.`);
      if (on("rush") && f.won) return out("rush", `${n} has just won a pot and plays nearly every hand now.`);
      if (on("bully") && f.rich) return out("bully", `With the most chips at the table ${n} raises with nearly anything.`);
      if (on("steal") && !q.raises && !q.limp && q.late) return out(lent === "steal" ? "study" : "steal", lent === "steal" ? `${n} has noticed that you raise back seldom, and goes for the blinds with nearly any 2 cards.` : `From a late seat ${n} raises with nearly any 2 cards when only the blinds are left.`);
      if (on("early") && !q.raises && !q.limp && (q.pos === "UTG" || q.pos === "HJ")) return out("early", `${n} raises from the first seats with weak hands too, because everybody believes it.`);
      if (on("small") && !q.raises) return out("small", `${n} raises with many hands, but gives most of them up when it gets expensive.`);
      if (on("lucky") && q.raises < 2) return out("lucky", `${n} plays every hand with ${f.luck === "8" ? "an" : "a"} ${f.luck} in it. So a raise says less than usual.`); return null;
    }
    if (on("dark") && f.dark) return out("dark", `${n} played this hand without looking at the cards first. So any 2 cards are possible.`);
    if (on("stopgo") && st === 1 && e.all && f.few && f.called) return out("stopgo", `${n} decided on this all-in before the flop came, so it can be anything.`);
    if (on("needle") && f.sore) return out("needle", `After the remark ${n} bets only good hands against you.`);
    if (after && f.foe2 !== "in") return out("revenge", after.i === me ? `${n} is after you and bets with many hands.` : `${n} is after ${nm(after.i)} and bets with many hands.`);
    if (prey && !f.out && f.prey !== "in") return out("hunter", prey.i !== me ? `${n} is after ${nm(prey.i)}.` : f.kind === "calls" ? `${n} has noticed that you call a lot, and bets only good hands against you.` : `${n} has noticed that you fold a lot, and bets with nearly anything.`);
    if (on("advert")) return out("advert", f.ad === "cash" ? `Since the show ${n} bets only good hands.` : `${n} is putting on a show again and bets with silly hands.`);
    if (on("sleeper") && f.awake) return out("sleeper", `${n} has been quiet for a long time. This is the moment for a big bluff.`);
    if (on("ladder") && f.near) return out("ladder", `So close to the prizes ${n} bets only very good hands.`);
    if (on("shows") && f.show) return out("shows", `${n} has just shown a good hand, so that everybody believes the next bets. This one can be a bluff.`);
    if (on("click") && e.a === "raise" && !e.all && e.to <= 2.1 * e.bet) return out("click", `With ${n} the smallest raise means a very good hand.`);
    if (on("checkraise") && e.a === "raise" && f.passed) return out("checkraise", `${n} likes to check and then raise, with good hands and with draws.`);
    if (on("trap") && st > 1 && (e.a === "raise" || st === 3 && !q.lead)) return out("trap", `${n} likes to wait with a very strong hand and to strike late. This looks like it.`);
    if (on("over") && st === 3 && e.a === "bet" && size >= 1.27) return out("over", `When ${n} bets more than the pot, it is nearly always a very strong hand.`);
    if (on("block") && st > 1 && e.a === "bet" && size <= .33) return out("block", `With ${n} a small bet late in the hand means a middling hand.`);
    if (on("scale") && e.a === "bet") return out("scale", size > .5 ? `With ${n} a big bet means a good hand.` : `With ${n} a small bet means a weak hand.`);
    if (on("mirror") && e.a === "bet") return out("mirror", size > .5 ? `With ${n} it is the other way around: a big bet means a weak hand.` : `With ${n} it is the other way around: a small bet means a good hand.`);
    if (on("once") && e.a === "bet" && (st === 1 ? f.pfr : f.shot)) return out("once", st === 1 ? `After a raise ${n} bets nearly every flop, also with nothing, and mostly gives up when somebody calls.` : `${n} mostly stops after the first bet. So this one is real.`);
    if (on("scare") && st > 1 && e.a === "bet") return out("scare", f.scare ? `${n} bets big at every card that frightens people, also with nothing.` : `${n} likes to bet at cards that frighten people. This one is harmless, so the bet is real.`);
    if (on("semi")) return out("semi", st < 3 ? `${n} bets and raises while a card is still missing, and stays calm with a good hand.` : `On the last card ${n} does not bluff.`);
    if (on("thin") && st === 3 && e.a === "bet") return out("thin", `${n} bets the last card with middling hands too, and folds them when somebody raises.`);
    if (on("gears")) return out("gears", f.tide === "ebb" ? `${n} is in a quiet phase. So this ${e.a} is real.` : `${n} is in a wild phase and bets with many hands.`);
    if (ahead) return out("score", `${n} is ahead tonight and guards the chips. So this ${e.a} is real.`); if (behind) return out("score", `${n} wants the lost chips back and bets with many hands.`);
    if (on("lead") && st === 1 && e.a === "bet" && f.ahead) return out("lead", `${n} bets into the raiser with draws and middling hands. A raise often ends it.`);
    if (lent) return out("study", lent === "value" ? `${n} has noticed that you call a lot, and bets only good hands against you.` : `${n} has watched you, and thinks that you fold too often. So this can be a bluff.`);
    if (on("float") && st > 1 && f.took && f.fell) return out("float", `${n} called before to take the pot now, often with nothing.`);
    if (on("delay") && st === 2 && f.pfr && f.quiet) return out("delay", `${n} likes to save the bet for the turn, with good hands and with nothing.`);
    if (on("stab") && e.a === "bet" && !f.pfr && (f.quiet || q.last)) return out("stab", `${n} bets as soon as nobody shows any interest, whatever the cards are.`);
    if (on("barrel") && e.a === "bet" && (q.lead || f.pfr)) return out("barrel", `${n} keeps betting, with good hands and with nothing.`);
    if (on("bully") && f.rich) return out("bully", `With the most chips ${n} bets with nearly anything.`);
    if (on("small") && e.a === "bet" && size <= .41) return out("small", `${n} bets small with nearly everything and gives up when it gets expensive.`);
    if (on("sheriff") && e.a === "raise") return out("sheriff", `${n} calls with nearly everything and hardly ever raises. So this raise is real.`);
    if (on("suits") && triple(T, st)) return out("suits", `${n} loves 2 cards of the same suit, and 3 of one suit lie there. So a flush is more likely than with others.`);
    if (on("lucky") && T.board.slice(0, st + 2).some(c => c[0] === f.luck)) return out("lucky", `${n} plays every hand with ${f.luck === "8" ? "an" : "a"} ${f.luck} in it, and one lies on the table. So a pair of them is likely.`); return null;
  }
  if (facing || !L2) return null; const me2 = scan(T, me, null), rest = seats.map((s, j) => j).filter(known); // nobody has bet: what will they do when you bet, or when you check?
  for (const j of rest) {
    const n = nm(j), f = view(j, null), on = id => f && f.p[id], out = (id, t) => ({ i: j, id, t }), m = seats[j].plot || {}, blind = seats[j].pos === "BB" || seats[j].pos === "SB", spoke = L.some(e => e.i === j && e.s === st && e.pot), ahead = on("score") && f.score > 0, behind = on("score") && f.score < 0; if (!f) continue;
    if (!st) {
      if (on("limptrap") && f.limped) return out("limptrap", `${n} has only called. That can be one of the best hands, waiting for a raise.`); if (on("ladder") && f.near && blind) return out("ladder", `${n} folds nearly everything until somebody else is out. So a raise often wins the blinds.`);
      if (on("dark") && f.dark) return out("dark", `${n} has not looked at the cards. So a good hand of yours is probably ahead.`); if (on("visit") && f.limped) return out("visit", `${n} has only called to see a cheap flop. A raise often makes ${n} fold.`);
      if (blind && !spoke && m.foe && m.foe.i === me && on("revenge")) return out("revenge", `${n} is after you and hardly ever folds to you. A bluff is wasted.`); if (blind && !spoke && on("resteal") && ["CO", "BTN", "SB"].includes(seats[me].pos)) return out("resteal", `${n} often raises back from the blinds, so think about what you do then.`);
      if (blind && !spoke && (ahead || on("gears") && f.tide === "ebb")) return out(ahead ? "score" : "gears", `${n} ${ahead ? "is ahead tonight" : "is in a quiet phase"} and folds nearly everything. So a raise often wins the blinds.`);
      if (blind && !spoke && (behind || on("gears"))) return out(behind ? "score" : "gears", `${n} ${behind ? "wants the lost chips back" : "is in a wild phase"} and plays nearly everything. So raise with good hands, not with a bluff.`);
      if (seats[j].pos === "BB" && !spoke && on("guard")) return out("guard", `${n} hardly ever gives up the big blind. So raise with good hands, not with a bluff.`);
      if (blind && !spoke && on("price")) return out("price", `${n} calls what is cheap and folds what is expensive, whatever the cards are.`); continue;
    }
    if (waiting(T, j)) return out("reach", `${n} is already reaching for the chips. With ${n} that means a weak hand that does not want a bet.`);
    if (on("revenge") && m.foe && m.foe.i === me) return out("revenge", `${n} is after you and hardly ever folds to you. A bluff is wasted.`); if (on("ladder") && f.near) return out("ladder", `${n} folds nearly everything until somebody else is out.`);
    if (on("once") && f.shot && spoke) return out("once", `${n} bet the flop and has given up now. A bet often ends it.`); if (on("thin") && st === 3 && spoke) return out("thin", `On the last card ${n} bets even middling hands. So this check means there is little.`);
    if (on("trap") && spoke) return out("trap", `${n} likes to wait with a very strong hand, so a check from ${n} says little.`); if (on("checkraise") && spoke && st < 3) return out("checkraise", `${n} likes to check and then raise. So bet hands that can stand it, or hands you can throw away.`);
    if (on("semi") && spoke && st < 3) return out("semi", `${n} often checks a good hand and bets when a card is still missing. So this check says little.`);
    if (on("price")) return out("price", `With a good hand bet small, because ${n} pays. With nothing bet big, because ${n} folds.`);
    if (ahead) return out("score", `${n} is ahead tonight and gives up everything but good hands.`); if (behind) return out("score", `${n} wants the lost chips back and hardly ever folds. A bluff is wasted.`);
    if (on("sheriff")) return out("sheriff", `${n} calls with any pair and more. Bet your good hands, and do not bluff.`); if (on("float") && f.took && !spoke) return out("float", `When you check, ${n} bets with nearly anything.`); if (on("delay") && st === 1 && f.pfr && !spoke) return out("delay", `${n} often checks this flop and bets the turn.`);
    if (on("stab") && !spoke && !f.pfr) return out("stab", `When everybody checks, ${n} bets with nearly anything.`); if (on("small")) return out("small", `${n} does not pay for a big pot without a big hand. So a bigger bet works better than a small one.`);
    if (on("once") && st === 1 && f.pfr && !spoke) return out("once", `When you check, ${n} nearly always bets this flop.`); if (on("suits") && f.two && st < 3) return out("suits", `${n} pays any price while a flush is possible. With a good hand make it expensive.`);
  }
  return null;
}
/* How somebody who has raised looks by now, when what has come out changes the picture: "lag" for a raise with nearly anything, "rock" for one that means a very good hand, "" when it changes nothing */
function like(T, j) { const x = share(T, j); return !x ? "" : x.w > .3 && x.w > 1.25 * x.u ? "lag" : x.w < .07 && x.w < .7 * x.u ? "rock" : ""; }
// with how many of all hands somebody made their last raise before the flop. w: with what has come out about them, u: without it. Null when nothing has come out that says something here
function share(T, j) {
  const s = T.seats[j], B = Bt(); if (!s || !s.out) return null; let k = -1; T.log.forEach((e, n) => { if (e.i === j && !e.s && up2(e)) k = n; }); if (k < 0) return null; const q = B.askPre(T, j, k), f = q.s && open(q.s, s); if (!f) return null;
  const run = x => { let a = 0; for (const c of B.CODES) a += B.preOdds(s.style, { ...q, own: null, s: x }, c)[2] * (c.length === 2 ? 6 : c[2] === "s" ? 4 : 12) / 1326; return a; }; return { w: run(f), u: run(null) };
}

/* ---------- what a plan has done ---------- */
// the plans that made this move more likely are kept until the hand is over. k: 0 fold, 1 check or call, 2 bet or raise
function mark(T, i, why, k, extra) {
  if (!T.used || T.used.h !== T.hand) T.used = { h: T.hand, l: [] }; const ids = new Set(why.filter(([, a, b]) => b[k] - a[k] > .15).map(x => x[0])); (extra || []).forEach(id => ids.add(id)); ids.forEach(id => T.used.l.push([i, id, T.log.length]));
}

/* ---------- the notes ---------- */
/* What everybody could see somebody do, counted for every opponent, also for those without a plan. [does this decision count, did they do it] with q (bots.js, askPre and askPost), f (scan) and e, the entry in the log.
   With "seen" the cards have to be open after the hand: then g is the group of the hand at that moment, 0 nothing to 4 strong. With "cards" t is the place of the two cards among all hands before the flop, 0 best, 1 worst, code their short name ("AKs") and more what is missing for a straight or a flush after the flop: 0 a lot, 1 four cards help, 2 eight or more */
const up2 = e => e.a === "bet" || e.a === "raise", frac = (q, e) => e.n / Math.max(1, e.pot);
const LOOK = {
  steal: [(q, f, e) => !e.s && !q.raises && !q.limp && q.eff > 10 && (q.n === 2 ? q.pos === "BTN" : q.late), (q, f, e) => up2(e)],
  resteal: [(q, f, e) => !e.s && q.raises === 1 && !q.mine && !q.callers && !q.jam && (q.pos === "BB" || q.pos === "SB") && LATE.includes(q.opener), (q, f, e) => up2(e)],
  squeeze: [(q, f, e) => !e.s && q.raises === 1 && !q.mine && q.callers > 0 && !q.jam, (q, f, e) => up2(e)],
  isolate: [(q, f, e) => !e.s && !q.raises && q.limp > 0 && q.limp < 3 && !f.limped && q.eff > 10, (q, f, e) => up2(e)],
  limptrap: [(q, f, e) => !e.s && f.limped && q.raises > 0, (q, f, e) => up2(e)],
  jam: [(q, f, e) => !e.s && q.eff <= 26 && q.eff > 5 && (up2(e) || e.a === "call") && q.raises < 2 && !q.jam, (q, f, e) => up2(e) && (e.all || e.to >= .9 * q.eff * f.bb)],
  stopgo: [(q, f, e) => e.s === 1 && !q.call && f.few && f.called && !q.last, (q, f, e) => up2(e) && e.all],
  stopgo2: [(q, f, e) => !e.s && q.raises === 1 && !q.mine && !q.last && f.few && (q.pos === "BB" || q.pos === "SB") && q.call < .5 * q.eff, (q, f, e) => e.a === "call"],
  rush: [(q, f, e) => !e.s && f.won && !q.jam && q.raises < 2 && !(q.call === 0 && e.a === "check"), (q, f, e) => e.a !== "fold"],
  bully: [(q, f, e) => !e.s && f.rich && !q.raises, (q, f, e) => up2(e)],
  ladder: [(q, f, e) => !e.s && f.near && q.call > 0, (q, f, e) => e.a === "fold"],
  checkraise: [(q, f, e) => e.s > 0 && f.passed && q.call > 0 && q.agg === 1, (q, f, e) => up2(e)],
  float: [(q, f, e) => e.s > 1 && f.took && f.fell && !q.call, (q, f, e) => up2(e)],
  delay: [(q, f, e) => e.s === 2 && f.pfr && f.quiet && !q.call, (q, f, e) => up2(e)],
  barrel: [(q, f, e) => e.s > 1 && q.lead && !q.call, (q, f, e) => up2(e)],
  lead: [(q, f, e) => e.s === 1 && !q.call && !q.last && f.ahead, (q, f, e) => up2(e)],
  stab: [(q, f, e) => e.s > 0 && !q.call && !f.pfr && (f.quiet || q.last && e.s === 1 && !f.ahead), (q, f, e) => up2(e)],
  sheriff: [(q, f, e) => e.s > 0 && q.call > 0 && q.f > .2, (q, f, e) => e.a === "call"],
  block: [(q, f, e) => e.s > 1 && !q.last && e.a === "bet", (q, f, e) => frac(q, e) <= .33],
  over: [(q, f, e) => e.s > 1 && e.a === "bet" && !e.all, (q, f, e) => frac(q, e) >= 1.27],
  small: [(q, f, e) => e.s > 0 && e.a === "bet" && !e.all, (q, f, e) => frac(q, e) <= .4],
  click: [(q, f, e) => e.a === "raise" && (e.s > 0 || q.raises > 0) && !e.all, (q, f, e) => e.to <= 2.1 * e.bet],
  trap: [(q, f, e, g) => e.s > 0 && e.s < 3 && !q.call && (g === 4 || g === 3 && e.s === 1), (q, f, e) => !up2(e), "seen"],
  visit: [(q, f, e) => !e.s && !q.raises && q.pos !== "BB" && q.eff > 10, (q, f, e) => e.a === "call"],
  guard: [(q, f, e) => !e.s && q.raises === 1 && !q.mine && !q.jam && (q.pos === "BB" || q.pos === "SB"), (q, f, e) => e.a !== "fold"],
  early: [(q, f, e) => !e.s && !q.raises && !q.limp && q.eff > 10 && (q.pos === "UTG" || q.pos === "HJ"), (q, f, e) => up2(e)],
  suits: [(q, f, e) => !e.s && !q.mine && !f.limped && !f.called && (e.a === "call" || up2(e)), (q, f, e, g, t, code) => code[2] === "s", "cards"],
  once: [(q, f, e) => e.s === 2 && f.shot && !q.call, (q, f, e) => !up2(e)],
  scare: [(q, f, e) => e.s > 1 && f.scare && !q.call, (q, f, e) => up2(e) && frac(q, e) > .6],
  semi: [(q, f, e, g) => (e.s === 1 || e.s === 2) && up2(e), (q, f, e, g, t, code, more) => g === 1 || !g && more > 0, "seen"],
  thin: [(q, f, e, g) => e.s === 3 && !q.call && g === 2, (q, f, e) => up2(e), "seen"],
  price: [(q, f, e) => e.s > 0 && q.call > 0 && q.big === 2, (q, f, e) => e.a === "fold"],
  mirror: [(q, f, e, g) => e.s > 0 && e.a === "bet" && !e.all && (frac(q, e) <= .37 || frac(q, e) > .85), (q, f, e, g) => g > 2 === frac(q, e) <= .5, "seen"],
  score: [(q, f, e) => !e.s && f.score > 0 && q.call > 0, (q, f, e) => e.a === "fold"],
  // a second or third sign of the same plan ends with a 2 or a 3
  visit2: [(q, f, e) => !e.s && f.limped && q.raises > 0 && !q.jam, (q, f, e) => e.a === "fold"],
  early2: [(q, f, e) => !e.s && !q.raises && !q.limp && q.eff > 10 && (q.pos === "UTG" || q.pos === "HJ") && up2(e), (q, f, e, g, t) => t > .22, "cards"],
  once2: [(q, f, e) => e.s === 1 && f.pfr && !q.call, (q, f, e) => up2(e)],
  once3: [(q, f, e) => e.s > 1 && f.shot && f.passed && q.call > 0, (q, f, e) => e.a === "fold"],
  semi2: [(q, f, e, g) => (e.s === 1 || e.s === 2) && g > 2, (q, f, e) => !up2(e), "seen"],
  price2: [(q, f, e) => e.s > 0 && q.call > 0 && q.big === 0, (q, f, e) => e.a !== "fold"],
  score2: [(q, f, e) => !e.s && f.score < 0 && q.raises < 2 && !q.jam && q.call > 0, (q, f, e) => e.a !== "fold"],
  trap2: [(q, f, e, g) => e.s === 1 && q.call > 0 && g > 2, (q, f, e) => !up2(e), "seen"],
  limptrap2: [(q, f, e, g, t) => !e.s && !q.raises && q.pos !== "BB" && t < .06, (q, f, e) => e.a === "call", "cards"],
  ladder2: [(q, f, e, g, t) => !e.s && f.near && q.call > 0 && t < .15, (q, f, e) => e.a === "fold", "cards"],
  delay2: [(q, f, e) => e.s === 1 && f.pfr && !q.call, (q, f, e) => !up2(e)],
  barrel2: [(q, f, e, g) => e.s > 1 && q.lead && !q.call && g >= 0 && g < 2, (q, f, e) => up2(e), "seen"],
  float2: [(q, f, e, g) => e.s === 1 && q.call > 0 && q.agg === 1 && q.opp < 3 && q.last && q.big < 2 && g === 0, (q, f, e) => e.a === "call", "seen"],
  sheriff2: [(q, f, e, g) => e.s === 3 && q.call > 0 && q.f > .2 && g >= 0 && g < 3, (q, f, e) => e.a === "call", "seen"],
  scale: [(q, f, e, g) => e.s > 0 && e.a === "bet" && !e.all && (frac(q, e) <= .37 || frac(q, e) > .85), (q, f, e, g) => g > 2 === frac(q, e) > .5, "seen"]
};
// the same in words. y: how often, n: out of how many
const NOTES = {
  steal: "Raises from the last seats when everybody else has folded", resteal: "Raises again from the blinds after a raise from a late seat", squeeze: "Raises big after a raise and a call", isolate: "Raises when somebody has only called",
  limptrap: "Only calls at first, then raises again after a raise", jam: "Comes in with few chips and puts in everything", stopgo: "Calls a raise with few chips, then goes all-in on the flop", rush: "Is in the next hand right after winning a pot",
  bully: "Raises with the most chips at the table", ladder: "Folds when somebody else is almost out of chips", checkraise: "Checks, then raises when somebody bets", float: "Calls a bet, then bets as soon as you check",
  delay: "Raises before the flop, checks the flop, bets the turn", barrel: "Bets again after somebody has called", lead: "Bets on the flop into the player who raised", stab: "Bets when nobody has shown any interest", sheriff: "Calls when somebody bets after the flop",
  block: "Bets a little late in the hand, speaking first", over: "Bets more than the pot late in the hand", small: "Bets about a third of the pot, not more", click: "Raises by the smallest amount", trap: "Had a good hand and checked", trap2: "Had a good hand on the flop and only called", limptrap2: "Had one of the best hands and only called before the flop", stopgo2: "Only calls a raise in the blinds with few chips", ladder2: "Folded a very good hand while somebody else was almost out of chips", delay2: "Raises before the flop and then checks the flop",
  visit: "Only calls when nobody has raised yet", visit2: "Calls first, and folds when somebody raises", guard: "Stays in the blinds when somebody raises", early: "Raises from the first seats", early2: "Raised from the first seats with a weak hand", suits: "Played, and had 2 cards of the same suit", once: "Bets the flop and checks the turn", once2: "Raises before the flop and bets the flop", once3: "Bets the flop, checks the next card and folds",
  scare: "Bets big when an ace, a king or the 3rd card of a suit comes", semi: "Bet or raised before the river, and the hand still needed a card", semi2: "Had a good hand before the river and did not bet or raise", thin: "Bet the river with a middling hand", price: "Folds to a big bet", price2: "Pays a small bet", mirror: "Small bet with a good hand, big bet with a weak one", score: "Folds with clearly more chips than at the start", score2: "Plays with clearly fewer chips than at the start",
  barrel2: "Kept betting with nothing", float2: "Called a bet on the flop with nothing", sheriff2: "Called on the river with a weak pair or less", scale: "Big bet with a good hand, small bet with a weak one"
};
/* how often people with the plan do it, and how often everybody else does: [with the plan, somebody who calls a lot, who plays few hands, who bets a lot, who bets good hands, somebody who thinks].
   Measured over many hands (tools/test-schemes.js rates does it again). The difference says how much a note tells */
const RATE = {
  steal: [.84, .04, .03, .55, .32, .37], resteal: [.6, .02, .02, .11, .06, .13], squeeze: [.64, .02, .02, .09, .04, .12], isolate: [.7, .04, .04, .26, .07, .47], limptrap: [.5, .01, .02, .07, .02, .1], limptrap2: [.87, .29, .29, .09, .02, .02],
  jam: [.85, .02, .22, .31, .41, .48], stopgo: [.9, .12, .17, .34, .27, .12], stopgo2: [.46, .46, .14, .19, .06, .07], rush: [.88, .56, .18, .52, .21, .3], bully: [.84, .04, .05, .49, .29, .29], ladder: [.92, .45, .84, .5, .84, .72], ladder2: [.78, .02, .2, .05, .24, .23],
  checkraise: [.48, .05, .03, .16, .07, .07], float: [.75, .2, .15, .45, .5, .55], float2: [.74, .4, .08, .22, .15, .15], delay: [.86, .28, .28, .44, .36, .4], delay2: [.9, .65, .62, .35, .4, .41], barrel: [.8, .38, .27, .51, .38, .36],
  barrel2: [.82, .09, .03, .43, .25, .24], lead: [.66, .12, .11, .4, .24, .07], stab: [.8, .11, .1, .33, .14, .11], sheriff: [.72, .52, .24, .34, .31, .43], sheriff2: [.68, .41, .04, .29, .16, .31], block: [.6, .13, .04, .08, .12, .06],
  over: [.58, .01, .01, .02, .01, .32], small: [.82, .35, .36, .2, .4, .18], click: [.82, .01, .01, .02, .03, .03], trap: [.82, .57, .6, .23, .24, .33], trap2: [.92, .78, .82, .71, .7, .75], scale: [.95, .68, .58, .49, .68, .63],
  visit: [.76, .5, .11, .08, .02, .02], guard: [.88, .6, .17, .46, .13, .25], early: [.66, .04, .04, .38, .16, .16], suits: [.61, .31, .4, .31, .34, .33], once: [.74, .57, .6, .37, .5, .5], scare: [.74, .07, .05, .25, .11, .2], semi: [.66, .1, .08, .22, .2, .2], thin: [.82, .04, .03, .18, .04, .17], price: [.79, .55, .8, .66, .7, .51], mirror: [.95, .31, .5, .52, .35, .4], score: [.85, .44, .86, .47, .79, .7], visit2: [.9, .28, .5, .6, .7, .5], early2: [.63, .03, .03, .44, .1, .1], once2: [.9, .36, .42, .64, .56, .6], once3: [.76, .2, .75, .55, .65, .6], semi2: [.86, .67, .68, .37, .41, .36], price2: [.92, .66, .39, .62, .56, .57], score2: [.68, .57, .16, .48, .19, .28]
};
// usual: somebody whose habits are known better than that, as you at Wanda's kitchen table (thursday.js)
const usually = (id, s) => { if (s.usual && s.usual[id]) return s.usual[id]; const k = s.mind ? 4 : ["station", "rock", "lag", "tag"].indexOf(s.style), r = RATE[id]; return k < 0 ? (r[1] + r[2] + r[3] + r[4]) / 4 : r[k + 1]; };
// how often somebody like that lets a round go by without a bet, alone against one other
const CALM = { station: .82, rock: .83, lag: .4, tag: .56 }, calm = s => s.mind ? .5 : CALM[s.style] || .65;
/* The entry of one kind of move: [how often they did it, how often they could have, how much that tells, how often somebody like them does it, added up]. The last two follow the style of that very hand, because people change during an evening.
   open: can the student see the cards of everybody after a hand (sight.js), or only those that were shown. who: only this seat, also when it is the student: what the others can write down about you (thursday.js) */
const tenth = x => Math.round(x * 100) / 100, odds = (yes, h, u) => Math.log(yes ? h / u : (1 - h) / (1 - u));
function watch(T, open, who) {
  const B = Bt(), R = T.result, y = you(T); if (!R || who == null && !T.seats.some(s => s.ploys)) return; const ids = T.board.map(c => ID[c]), boards = [null, 3, 4, 5].map(n => n && ids.length >= n ? B.boardInfo(ids.slice(0, n)) : null);
  T.seats.forEach((s, i) => {
    if ((who == null ? i === y : i !== who) || !s.pos) return; const b = s.book = s.book || {}, c = b.c = b.c || {}, seen = s.cards.length === 2 && (open || R.show && !s.fold), add = (o, k, yes) => { const x = o[k] = o[k] || [0, 0]; x[1]++; if (yes) x[0]++; }, G = {}, t = seen ? B.TOP[P.codeOf(s.cards)] : 1; let first = null, bold = false;
    const code = seen ? P.codeOf(s.cards) : ""; T.log.forEach((e, k) => {
      if (e.i !== i || !e.pot || e.a === "bomb") return; const q = e.s ? B.askPost(T, i, k) : B.askPre(T, i, k), f = scan(T, i, k), whole = e.s && seen && boards[e.s] ? B.group(ID[s.cards[0]], ID[s.cards[1]], boards[e.s]) : -1, g = whole < 0 ? -1 : whole & 7, miss = whole < 0 ? 0 : whole >> 3 & 3; f.bb = T.bb; G[k] = g; if (up2(e)) bold = true; if (!e.s && !first) first = { q, f, e }; if (f.dark && !e.s) return; // without a look at the cards a move says nothing about how somebody plays
      for (const id in LOOK) { const [when, did, see] = LOOK[id]; if ((!see || (see === "cards" ? seen : g >= 0)) && when(q, f, e, g, t, code, miss)) { const yes = did(q, f, e, g, t, code, miss), u = usually(id, s), x = c[id] = c[id] || [0, 0, 0, 0]; x[1]++; if (yes) x[0]++; x[2] = tenth(x[2] + odds(yes, RATE[id][0], u)); x[3] = tenth(x[3] + u); } }
    });
    b.h = (b.h || 0) + 1;
    // how many hands they raise: the last 60, for somebody who changes from one hand to the next. Not while they are upset or in another gear, which everybody can see
    if (!s.mood) b.r = ((b.r || "") + (T.log.some(e => e.i === i && !e.s && e.a === "raise") ? "R" : T.log.some(e => e.i === i && e.a !== "bomb" && up2(e)) ? "B" : T.log.some(e => e.i === i && e.a === "call") ? "C" : "-")).slice(-60);
    // a long silence, and what ended it
    const run = b.q || 0; if (bold) { if (run >= SLEEP - 1) { const e = T.log.filter(x => x.i === i && x.s && up2(x)).pop(), k = T.log.indexOf(e); b.w = { h: T.hand, n: run, v: e && seen ? G[k] < 2 ? "bad" : G[k] > 2 ? "good" : "" : "" }; } b.q = 0; } else b.q = run + 1;
    // the last hands: were they in it by choice? For somebody who plays in waves. And what they came in with, for somebody who believes in a number
    const went = first && (first.e.a === "call" || up2(first.e)); if (first && !(first.e.a === "check")) b.g = ((b.g || "") + (went ? "1" : "0")).slice(-96); else b.g = ((b.g || "") + "-").slice(-96);
    if (went && seen) { const z = b.n = b.n || { n: 0 }; z.n++; for (const c of new Set(s.cards.map(c => c[0]))) if (NUMBERS.includes(c)) z[c] = (z[c] || 0) + 1; }
    // the bets of this hand with cards that came out: a wild one early in the evening, the good ones after it, and those after a remark
    const bets = T.log.map((e, k) => [e, k]).filter(([e, k]) => e.i === i && e.s && up2(e) && G[k] >= 0), wild = bets.length && bets.every(([, k]) => G[k] < 2) && B.TOP[P.codeOf(s.cards)] > .3;
    if (b.a && b.a.h === T.hand) { } else if (wild && (!b.a || !b.a.show && b.a.y < b.a.n)) b.a = { h: T.hand, y: 0, n: 0 }; else if (b.a && bets.length && T.hand - b.a.h <= 20) { b.a.n++; if (G[bets[bets.length - 1][1]] > 2) b.a.y++; }
    if (b.s && b.s.h < T.hand && b.s.h >= T.hand - CALLING && bets.length) { b.s.n++; if (G[bets[bets.length - 1][1]] < 2) b.s.y++; }
    if (b.t && b.t.h < T.hand && b.t.h >= T.hand - 9 && bets.length && T.log.some(e => e.i === y && e.s)) { b.t.n++; if (G[bets[bets.length - 1][1]] > 2) b.t.y++; }
    // words and movements, with what was behind them
    for (const x of signs(T)) if (x.i === i && x.id !== "new" && x.id !== "say") { const key = x.id === "tell" || !x.id || x.id === "pair" || x.id === "study" || x.id === "hunter" ? x.t.replace(/^\*/, "") : x.id + ":" + x.v, m = b.m = b.m || {}, z = m[key] = m[key] || [0, 0, 0]; z[2]++; const g = x.id === "dark" ? !seen ? -1 : t < .12 ? 3 : t > .3 ? 0 : 2 : G[x.id === "reach" ? T.log.findIndex((e, k) => goes(T, x, k)) : x.k]; if (g > 2) z[0]++; else if (g >= 0 && g < 2) z[1]++; if (Object.keys(m).length > 14) delete m[Object.keys(m).find(j => m[j][2] < 2) || Object.keys(m)[0]]; }
    // whom they go after: raises when somebody is in the hand already, and against the one who took a big pot from them
    if (first) {
      const { q, f, e } = first, came = T.log.slice(0, T.log.indexOf(e)).filter(x => x.pot && !x.s && (x.a === "call" || up2(x))).map(x => x.i), v = b.v = b.v || {}; T.seats.forEach((x, j) => { if (j !== i && x.pos) add(v, j + (came.includes(j) ? "" : "-"), up2(e)); });
      if (b.l && T.hand - b.l.h > 14) { const z = b.lp = b.lp || [0, 0, 0]; z[0] += b.l.y; z[1] += b.l.n; if (b.l.said) z[2]++; b.l = null; } if (b.l) { const j = b.l.j; if (came.includes(j) || !q.raises && T.seats[j] && (T.seats[j].pos === "BB" || T.seats[j].pos === "SB")) { b.l.n++; if (up2(e) || came.includes(j) && e.a === "call") b.l.y++; } }
    }
    const lost = -(R.net[i] || 0); if (lost >= 6 * T.bb) { const j = R.net.indexOf(Math.max(...R.net)); if (j !== i && R.net[j] > 0) { if (b.l) { const z = b.lp = b.lp || [0, 0, 0]; z[0] += b.l.y; z[1] += b.l.n; if (b.l.said) z[2]++; } b.l = { j, h: T.hand, y: 0, n: 0, ...((s.plot || {}).vow === T.hand ? { said: 1 } : {}) }; } }
    // two who never bet against each other
    T.seats.forEach((x, j) => { if (j === i || j === y || !x.pos) return; for (let st = 1; st < 4; st++) { const L = T.log.filter(e => e.s === st && e.pot), out = new Set(T.log.filter(e => e.s < st && e.a === "fold").map(e => e.i)), in2 = T.seats.map((z, n) => n).filter(n => T.seats[n].pos && !out.has(n)); if (in2.length === 2 && in2.includes(i) && in2.includes(j) && L.length > 1) { const yes = !L.some(up2), z = (b.d = b.d || {})[x.name] = b.d[x.name] || [0, 0, 0]; z[1]++; if (yes) z[0]++; z[2] = tenth(z[2] + odds(yes, .96, calm(s) * calm(x))); } } });
  });
}

/* What stands out about somebody: a list of { id, w: how much it tells, t: the strongest note in words, y: how often you have seen it, all: every note about it [{ t, k: what was counted, u: how often somebody like them does it }] }, the strongest first. It follows from the notes alone, so it can also point the wrong way */
const times = n => n === 1 ? "1 time" : n + " times", list = n => n === 2 ? "both times" : "every time";
function suspects(T, i, need) {
  const s = T.seats[i], b = s.book || {}, L = [], nm = j => (T.seats[j] || {}).you ? "you" : (T.seats[j] || {}).name || "", put = (id, w, t, y, k, u) => { const x = L.find(z => z.id === id), a = { t, ...(k ? { k, u } : {}) }; if (!x) return L.push({ id, w, t, v: w, y: y || 0, all: [a] }); x.w += w; x.y += y || 0; if (w > x.v) { x.v = w; x.t = t; x.all.unshift(a); } else x.all.push(a); };
  for (const id in b.c || {}) { const [y, n, w, e] = b.c[id]; if (y || w < 0) put(id.replace(/\d$/, ""), w, `${NOTES[id]}: ${n === 1 ? "1 time" : y === n ? `${n} times out of ${n}` : `${y} of ${n} times`}.`, y, id, e / n); }
  if (b.w) put("sleeper", b.w.v === "bad" ? 3 : b.w.v === "good" ? -1 : 1.4, `Did not bet for ${b.w.n} hands. Then came a big bet${b.w.v === "bad" ? ", with nothing" : b.w.v === "good" ? ", with a good hand" : ""}.`, 3);
  if (b.a) put("advert", (b.a.show ? 2.2 : .3) + .5 * b.a.y - .9 * (b.a.n - b.a.y), `${b.a.show ? "Turned over" : "Showed"} a wild bluff${b.a.h > 0 ? ` in hand ${b.a.h}` : ""}${b.a.show ? " and laughed about it" : ""}.${b.a.n > 1 ? ` Since then you saw ${times(b.a.n)} what they bet with: ${b.a.y === b.a.n ? "always a good hand" : `a good hand ${b.a.y} of ${times(b.a.n)}`}.` : ""}`, (b.a.show ? 2 : 1) + b.a.y);
  if (b.t) put("needle", b.t.y < b.t.n ? .2 : .9 * b.t.c + .8 * b.t.n, `Teases you after you have lost a pot: ${times(b.t.c)}.${b.t.n > 1 ? ` What they bet with after that: a good hand ${b.t.y === b.t.n ? list(b.t.n) : `${b.t.y} of ${times(b.t.n)}`}.` : ""}`, b.t.c + b.t.n);
  if (b.s) put("shows", 1.2 * b.s.c + .9 * b.s.y - .5 * (b.s.n - b.s.y), `Turned over a good hand that nobody wanted to see: ${times(b.s.c)}.${b.s.n ? ` What they bet with soon after that: nothing ${b.s.n === 1 ? b.s.y ? "that time" : "never" : `${b.s.y} of ${times(b.s.n)}`}.` : ""}`, b.s.c + b.s.y);
  // the same number again and again. By chance alone one of the 8 numbers turns up more often than the others, and that is taken off
  if (b.n && b.n.n > 1) { const k = [...NUMBERS].sort((x, y) => (b.n[y] || 0) - (b.n[x] || 0))[0], y = b.n[k] || 0, w = y * Math.log(.6 / .16) + (b.n.n - y) * Math.log(.4 / .84) - 1.8; if (y > 1) put("lucky", w, `Played, and had ${k === "8" ? "an 8" : `a ${k}`}: ${y} of ${times(b.n.n)}.`, y); }
  // waves: the same rhythm of so many hands in and so many hands out. How much better does it fit than somebody who always plays the same?
  const g = b.g || ""; if (g.length >= 2 * WAVE) { let best = null; const L3 = (y, n) => { const u = (y + .5) / (n + 1); return n ? y * Math.log(u) + (n - y) * Math.log(1 - u) : 0; }, all = [...g].filter(x => x !== "-"), y0 = all.filter(x => x === "1").length; for (let o = 0; o < 2 * WAVE; o++) { let a = 0, an = 0, z = 0, zn = 0; [...g].forEach((x, k) => { if (x === "-") return; if ((g.length - k + o) % (2 * WAVE) < WAVE) { an++; if (x === "1") a++; } else { zn++; if (x === "1") z++; } }); const w = L3(a, an) + L3(z, zn) - L3(y0, all.length); if (an > 3 && zn > 3 && a / an - z / zn > .4 && (!best || w > best.w)) best = { w, a, an, z, zn }; } if (best && best.w > 3) put("gears", 1.3 * (best.w - 2.4), `Plays in waves of about ${WAVE} hands: in the busy ones ${best.a} of ${best.an} hands, in the quiet ones ${best.z} of ${best.zn}.`, 3); }
  const z = b.lp || [0, 0, 0], l = b.l || { y: 0, n: 0 }, said = z[2] + (l.said ? 1 : 0), ly = z[0] + l.y, ln = z[1] + l.n;
  const inn = (b.r || "").length > 9 ? clamp((b.r.length - b.r.split("-").length + 1) / b.r.length, .2, .8) : .5; if (said || ln > 1) put("revenge", 1.6 * said + ly * odds(true, .85, inn) + (ln - ly) * odds(false, .85, inn), `${said ? `Lost a big pot and said they want it back${said > 1 ? `, ${times(said)}` : ""}.` : `Lost a big pot${b.l ? ` to ${nm(l.j)} in hand ${l.h}` : ""}.`}${ln > 1 ? ` After that they went against whoever won it ${ly} of ${times(ln)}.` : ""}`, said + ly);
  // somebody who plays differently from one hand to the next: where is the cut that fits best, and how much better does it fit than no cut?
  const r = b.r || "", f = x => x.split("R").length - 1, L2 = (y, n) => { const u = (y + .3) / (n + .6); return y * Math.log(u) + (n - y) * Math.log(1 - u); }; if (r.length >= 20) { let best = null; for (let k = 10; k <= r.length - 6; k++) { const a = r.slice(0, k), z = r.slice(k), w = L2(f(a), a.length) + L2(f(z), z.length) - L2(f(r), r.length); if (f(z) / z.length - f(a) / a.length > .3 && (!best || w > best.w)) best = { w, a: f(a), an: k, z: f(z), zn: z.length }; } if (best && best.w > 2.6) put("role", best.w - 1.6, `Raised in ${best.a} of ${best.an} hands before the flop. Then in ${best.z} of the last ${best.zn}.`, 3); }
  // the one they raise most
  let top = null; for (const k in b.v || {}) if (!k.endsWith("-")) { const [y, n] = b.v[k]; let oy = 0, on = 0; for (const o in b.v) if (o !== k && o !== k + "-" && !o.endsWith("-")) { oy += b.v[o][0]; on += b.v[o][1]; } if (n > 3 && on > 3) { const w = 6 * (y / n - (oy + .5) / (on + 1)) * Math.min(1, n / 6); if (!top || w > top.w) top = { w, j: +k, y, n, oy, on }; } } if (top && top.w > 1) put("hunter", top.w, `Raises when ${nm(top.j)} ${nm(top.j) === "you" ? "are" : "is"} in the hand: ${top.y} of ${top.n} times. With the others: ${top.oy} of ${top.on}.`, top.y);
  let move = null, two = null; const eyes = [0, []]; // eyes: how often, and what: somebody who studies you
  for (const k in b.m || {}) {
    const [g, n, all] = b.m[k], [id, v] = k.split(":"), sum = g + n, seen = sum ? `${sum === g ? `a good hand ${sum === 1 ? "" : list(sum)}` : sum === n ? `nothing ${sum === 1 ? "" : list(sum)}` : `a good hand ${times(g)}, nothing ${times(n)}`}`.trim() : "";
    if (id === "reach") put(id, .45 * all + .9 * n - 1.2 * g, `Reaches for the chips before it is their turn: ${times(all)}.${seen ? ` The cards you saw: ${seen}.` : ""}`, all);
    else if (id === "dark") put(id, 1.1 * all, `Says that they have not looked at their cards: ${times(all)}.${seen ? ` The cards you saw: ${seen}.` : ""}`, all);
    else if (WORDS[id] && v && SAYS[id]) put(id, (id === "liar" ? v === "have" ? n - 2 * g : g - 2 * n : v === "weak" || v === "have" || v === "slow" ? g - 2 * n : n - 2 * g) * 1.1, `${{ weak: "Sighs or shrugs before a bet", strong: "Stares or slams the chips down before a bet", have: "Says the hand is good", nothing: "Says there is nothing behind the bet", slow: "Thinks for a long time", fast: "Acts at once" }[v]}: ${times(all)}.${seen ? ` The cards you saw: ${seen}.` : ""}`, sum);
    else if (HINTS.includes(k)) put("pair", all > 1 ? .8 * all : .5, `Always the same small movement right after the deal: ${k}, ${times(all)}.`, all); else if (WORDS.study.note.includes("*" + k)) { eyes[0] += all; eyes[1].push(k.replace("*", "")); } else if (/first, then at the cards/.test(k)) put("hunter", .7 * all, `${k[0].toUpperCase() + k.slice(1)}: ${times(all)}.`, all);
    else if (MOVES.includes(k) && all > 1) { const w = sum > 1 ? Math.abs(g - n) === sum ? 1.1 * sum : -1 : .2; if (!move || w > move.w) move = { w, y: sum, t: `${k[0].toUpperCase() + k.slice(1)}: ${times(all)}.${seen ? ` The cards you saw: ${seen}.` : ""}` }; }
  }
  if (eyes[0]) { const t = eyes[1].join(", "); put("study", .9 * eyes[0] - .2, `${t[0].toUpperCase() + t.slice(1)}: ${times(eyes[0])}. Nobody else does that.`, eyes[0]); }
  if (move) put("tell", move.w, move.t, move.y);
  for (const k in b.d || {}) { const [y, n] = b.d[k]; const w = b.d[k][2]; if (n > 1 && (!two || w > two.w)) two = { w, y, t: `When only ${s.name} and ${k} are left, nobody bets: ${y} of ${times(n)}.` }; }
  if (two && two.w > 0) put("pair", two.w, two.t, two.y);
  return L.filter(x => need == null ? x.w > 0 : x.w >= need).sort((a, b) => b.w - a.w);
}

/* ---------- after a hand ---------- */
/* The long plans move on, and what the plans of this hand have done is counted. Gives back what happened: [{ i, id, k }], k: "won" or "lost" chips with it, "start" or "end" of a long plan, "show" for cards that somebody turns over on purpose,
   with t: words that go with it. The numbers by chance come from the state of the table, so the next deal is the same as without all this */
function after(T) {
  const R = T.result, out = []; if (!R || T.plain || !T.seats.some(s => s.ploys)) return out; const B = Bt(), y = you(T), me = T.seats[y], n = T.seats.length, big = 8 * T.bb, wins = i => R.pots.some(p => !p.back && p.win.includes(i)), did = i => T.log.some(e => e.i === i && e.a !== "bomb" && up2(e));
  T.seats.forEach((s, i) => { if (s.pos && wins(i)) { const m = s.ploys ? s.plot = s.plot || {} : s.book = s.book || {}; m.wins = [T.hand, ...(m.wins || [])].slice(0, 2); } });
  T.seats.forEach((s, i) => {
    if (!s.ploys || !s.pos) return; const m = s.plot = s.plot || {}, p = s.ploys, r = P.seeded(mix(T.r, T.hand, i, 97)), tell = (id, k, t) => out.push({ i, id, k, ...(t ? { t } : {}) }), net = R.net[i] || 0; m.n = (m.n || 0) + 1;
    // what the plans of this hand brought in, and how much of it was yours. A plan that has failed twice against you lately rests for a while
    const acts = [...used(T).filter(x => x[0] === i).map(x => [x[1], x[2]]), ...signs(T).filter(x => x.i === i && (SAYS[x.id] || x.id === "dark")).map(x => [x.id, x.k])], ids = [...new Set(acts.map(x => x[0]))], from = y >= 0 ? Math.min(...acts.map(x => x[1])) : 0, there = y >= 0 && me.pos && me.all > 0 && !T.log.slice(0, from).some(e => e.i === y && e.a === "fold"), yours = there ? net > 0 ? Math.min(net, me.all) : -Math.min(-net, Math.max(0, R.net[y])) : 0;
    ids.forEach(id => { if (id === "value") id = "study"; if (!BOOK[id] || !p[id]) return; const a = m.did = m.did || {}, z = a[id] = a[id] || [0, 0, 0]; z[0]++; z[1] += Math.round(net); z[2] += Math.round(yours); tell(id, net > 0 ? "won" : net < 0 ? "lost" : "even"); if (net < 0 && there && R.net[y] > 0) { if ((s.out || {})[id]) m.beat = (m.beat || 0) + 1; if (SAYS[id]) return; const f = m.fail = m.fail || {}; f[id] = [T.hand, ...(f[id] || [])].slice(0, 2); if (f[id].length > 1 && T.hand - f[id][1] <= 16) { (m.rest = m.rest || {})[id] = T.hand + 10; f[id] = []; tell(id, "rest"); } } });
    m.quiet = did(i) ? 0 : (m.quiet || 0) + 1; const seen = s.cards.length === 2, silly = seen && B.TOP[P.codeOf(s.cards)] > .3 && T.log.some(e => e.i === i && e.s && B.bluffed(T, e) === 1);
    if (p.advert) { // the show is over once everybody has seen it. Then it takes a while until people forget
      const a = m.ad = m.ad || { k: "show", left: 14 }; a.left--; if (a.k === "show" && silly && (R.show && !s.fold || wins(i))) { m.ad = { k: "cash", left: 22 + Math.floor(r() * 10) }; { const z = (s.book = s.book || {}).a; s.book.a = { y: 0, n: 0, ...(z && z.show ? z : {}), h: T.hand, show: 1 }; } tell("advert", "show", `*turns over ${s.cards.map(P.label).join(" and ")} and laughs`); } else if (a.left <= 0) m.ad = { k: a.k === "show" ? "cash" : "show", left: 14 }; }
    if (p.shows) { // a good hand that nobody has paid for is turned over, and for a while everybody believes the next bets
      if (m.sh) m.sh--; const e = T.log.filter(e => e.i === i && e.a !== "bomb" && up2(e)).pop(), g = e && e.s && seen ? B.group(ID[s.cards[0]], ID[s.cards[1]], B.boardInfo(T.board.slice(0, e.s + 2).map(c => ID[c]))) & 7 : 0; if (!m.sh && e && seen && wins(i) && !R.show && (e.s ? g > 2 : B.TOP[P.codeOf(s.cards)] < .1)) { m.sh = CALLING; const z = (s.book = s.book || {}).s; s.book.s = { y: 0, n: 0, ...(z || {}), c: ((z || {}).c || 0) + 1, h: T.hand }; tell("shows", "show", `*turns over ${s.cards.map(P.label).join(" and ")}`); } }
    if (p.revenge) { // whoever takes a big pot from them is the one from now on, until it is paid back or forgotten
      const f = m.foe, big = 6 * T.bb; if (f) { f.left--; if ((R.net[f.i] || 0) < 0 && net >= big / 2) { m.foe = null; tell("revenge", "end", say("revenge", "end", r())); } else if (f.left <= 0 || !T.seats[f.i].stack) m.foe = null; }
      if (net <= -big) { const j = R.net.indexOf(Math.max(...R.net)); if (j !== i && R.net[j] > 0 && T.seats[j].stack > 0) { m.foe = { i: j, left: 12 + Math.floor(r() * 5), who: T.seats[j].you ? "you" : T.seats[j].name }; m.vow = T.hand; tell("revenge", "start", say("revenge", "start", r())); } } }
    if (p.needle && y >= 0 && me.pos && (wins(i) && R.net[y] <= -2 * T.bb || R.net[y] <= -6 * T.bb) && !(m.sore >= T.hand + 4)) { m.sore = T.hand + 8; const z = (s.book = s.book || {}).t; s.book.t = { y: 0, n: 0, ...(z || {}), c: ((z || {}).c || 0) + 1, h: T.hand }; tell("needle", "start", say("needle", "tease", r())); }
    if (p.hunter && T.hand >= 7 && (!m.prey || !(T.seats[m.prey.i] || {}).stack)) { // the one who gives away the most: calls a lot and seldom raises, or folds to every bet
      let best = null; T.seats.forEach((x, j) => { if (j === i || j === mate(T, i) || !x.stack || !x.seen.n) return; const { n, v, r: up } = x.seen, im = B.image(T, j), calls = (v - up) / n, folds = im ? .9 * im.soft : v / n < .2 ? .25 : 0, w = Math.max(calls, folds) + .12 * r(); if (!best || w > best.w) best = { w, i: j, k: calls >= folds ? "calls" : "folds" }; }); m.prey = best && { i: best.i, k: best.k }; if (m.prey) tell("hunter", "start"); }
    if (p.study && y >= 0 && me.pos && T.hand % 4 === 0) { // the plan that fits what the student does. It changes when the student changes
      const im = B.image(T, y); if (im && im.n >= 8) { const c = [["barrel", im.soft / .15], ["value", Math.max(-im.soft / .2, im.doubt < 0 ? 0 : -im.soft / .3)], ["resteal", im.pre / .5], ["steal", -im.pre / .45], ["stab", .55]].sort((a, b) => b[1] - a[1])[0][0]; if (c !== m.plan) { if (m.plan) tell("study", "change"); m.plan = c; m.fresh = T.hand + 1; } else if (r() < .4) m.fresh = T.hand + 1; } }
    if (p.role && s.turn && !m.turned && m.n >= (s.turn.at || 28)) { m.turned = true; tell("role", "start"); }
  });
  return out;
}
// everything about one plan has come out: from now on the coach and the others count with it. Somebody who played a part is from now on who they really are
function reveal(T, i, id) {
  const s = T.seats[i]; if (!BOOK[id]) return; (s.out = s.out || {})[id] = 1; T.know = (T.know || 0) + 1; if (id === "pair") { const j = mate(T, i); if (j >= 0) (T.seats[j].out = T.seats[j].out || {}).pair = 1; }
  if (id === "role" && s.turn) { s.face = s.style; s.style = s.base = s.turn.style; s.mood = null; if (s.turn.mind) s.mind = 1; else delete s.mind; if (s.turn.own) s.own = s.turn.own; (s.plot = s.plot || {}).turned = true; }
}

/* Your turn: the same moves, played by the student. [how often, what to do, what has to be true of the move besides LOOK, another way to look]. Only those that win chips at the right moment, and none that is somebody's weakness, except the call of the sheriff, which is right against somebody who bluffs.
   A move counts when the hand is won and the coach did not call it a mistake (casebook.js). x: { q, f, e, g } as in LOOK, c: the bet as a share of the pot, pot: the pot at the end in big blinds, over: did the hand end before the flop, top: did nobody have as many chips as you,
   show: were cards compared at the end, calm: how many hands in a row without a bet of yours came before this one, had: your bets earlier in this hand, by street */
const YOURS = {
  steal: [3, "Everybody before you has folded, and you have one of the last 3 seats before the big blind. Raise, and win before the flop.", x => x.over],
  resteal: [2, "Somebody raises from one of the last 3 seats before the big blind. Raise again from a blind, and win the hand."],
  squeeze: [2, "Somebody raises, and somebody else calls. Raise again, and win the hand."],
  isolate: [3, "Somebody has only called the big blind. Raise, and win the hand."],
  jam: [2, "You have 13 big blinds or less. Go all-in before the flop, and win the hand.", x => x.q.eff <= 13 && !!x.e.all],
  stopgo: [1, "You have 16 big blinds or less. Call a raise in one of the blinds, go all-in on the flop before anybody else bets, and win the hand."],
  bully: [3, "You have the most chips at the table by far. Be the first to raise, and win the hand.", x => x.top],
  checkraise: [1, "Check after the flop, raise when somebody bets, and win the hand."],
  float: [2, "Call a bet after the flop. When they check the next card, bet, and win the hand."],
  delay: [2, "Raise before the flop, check the flop, bet the turn, and win the hand."],
  barrel: [2, "Bet the flop, the turn and the river in the same hand, and win it.", x => x.e.s === 3 && x.had[1] && x.had[2]],
  stab: [2, "You did not raise before the flop, and everybody checks. Bet, and win the hand."],
  block: [2, "Speak first on the turn or the river, bet a third of the pot or less, and win the hand.", x => x.c <= .36, x => x.e.s > 1 && !x.q.last && x.e.a === "bet"],
  over: [2, "Bet 1.3 times the pot or more on the turn or the river, and win the hand.", x => x.c >= 1.25, x => x.e.s > 1 && x.e.a === "bet"],
  small: [3, "Bet about a third of the pot on the flop, and win the hand.", x => x.e.s === 1 && x.c <= .4],
  trap: [1, "Have two pair or better after the flop, check it, and win a pot of 15 big blinds or more.", x => x.g === 4 && x.pot >= 15],
  sheriff: [1, "Call a bet on the river with no more than a middling pair, and win the hand.", x => x.e.s === 3 && x.g < 3],
  sleeper: [1, "Do not bet or raise for 10 hands. Then bet with nothing, and win the hand.", x => x.g === 0 && x.calm > 9, x => x.e.s > 0 && up2(x.e)],
  scare: [2, "An ace, a king or the 3rd card of a suit comes. Bet half the pot or more with nothing, and win the hand.", x => x.g < 2 && x.c >= .45, x => x.e.s > 1 && x.f.scare && !x.q.call && up2(x.e)],
  semi: [2, "Bet or raise while your hand still needs a card for a flush or a straight, and win the hand.", null, x => (x.e.s === 1 || x.e.s === 2) && x.g === 1 && up2(x.e)],
  thin: [2, "Bet the last card with a middling pair. Somebody with a worse hand calls, and you win.", x => x.show, x => x.e.s === 3 && x.g === 2 && x.e.a === "bet"]
};
// what entry k of the log looks like for YOURS. y: what is known about the whole hand
function looks(T, i, k, y) {
  const B = Bt(), s = T.seats[i], e = T.log[k], q = e.s ? B.askPost(T, i, k) : B.askPre(T, i, k), f = scan(T, i, k), g = e.s && T.board.length >= e.s + 2 ? B.group(ID[s.cards[0]], ID[s.cards[1]], B.boardInfo(T.board.slice(0, e.s + 2).map(c => ID[c]))) & 7 : -1; f.bb = T.bb; return { q, f, e, g, c: e.s ? frac(q, e) : 0, ...y };
}
const does = (id, x, t) => { const [, , more, look] = YOURS[id]; return !!((look ? look(x) : LOOK[id][0](x.q, x.f, x.e, x.g, t) && LOOK[id][1](x.q, x.f, x.e, x.g)) && (!more || more(x))); }, richest = (T, i) => T.seats.every((z, j) => j === i || !z.pos || z.from < T.seats[i].from), bets = (T, i, k) => { const had = {}; T.log.slice(0, k).forEach(e => { if (e.i === i && e.pot && e.a !== "bomb" && up2(e)) had[e.s] = 1; }); return had; };
// which of them seat i has done in the hand that is over, and won: [{ id, n }], n: which of the moves of the hand it was, blinds not counted
function deeds(T, i, calm) {
  const B = Bt(), R = T.result, s = T.seats[i], out = []; if (!R || !s.pos || s.cards.length !== 2 || !(R.net[i] > 0)) return out; const t = B.TOP[P.codeOf(s.cards)]; let n = 0;
  const y = { pot: R.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0) / T.bb, over: !T.log.some(e => e.i >= 0 && e.s > 0) && !R.show, top: richest(T, i), show: !!R.show, calm: calm || 0 };
  T.log.forEach((e, k) => { const at = n; if (e.i >= 0 && !/^(sb|bb|ante|bomb)$/.test(e.a)) n++; if (e.i !== i || !e.pot || e.a === "bomb") return; const x = looks(T, i, k, { ...y, had: bets(T, i, k) }); for (const id in YOURS) if (does(id, x, t) && !out.some(y => y.id === id)) out.push({ id, n: at }); });
  return out;
}
/* Is this the moment for plan id? The moves of seat i, whose turn it is, that would count if the hand is won with them: [{ a, to }]. What is only known at the end of the hand is taken as good: that everybody folds, that the pot gets big, that somebody pays */
function moment(T, i, id, calm, only) {
  const L = !T.over && T.turn === i && Tb.legal(T), t = Bt().TOP[P.codeOf(T.seats[i].cards)], out = []; if (!L) return out; const pot = Tb.pot(T), y = { pot: 99, over: true, top: richest(T, i), show: true, calm: calm || 0 }, sizes = L.raise ? [...new Set([...(L.bet ? [.33, .66, 1, 1.4].map(x => Tb.fit(T, pot * x)) : [Tb.fit(T, (T.street ? 3 : T.raises ? 3 : 2.5) * T.bet)]), L.max])] : [];
  for (const m of only ? [only] : [{ a: "call" }, ...sizes.map(to => ({ a: "raise", to }))]) { const Z = JSON.parse(JSON.stringify(T)), k = Z.log.length; Tb.act(Z, m.a, m.to || 0); const e = Z.log[k]; if (e && e.i === i && e.pot && does(id, looks(Z, i, k, { ...y, had: bets(Z, i, k) }), t)) out.push({ a: e.a, to: m.to || 0, n: e.n, all: !!e.all }); }
  return out;
}

/* Does somebody notice by the end of this evening that you see through them? You know everything about them, and it has cost them chips against you twice, or they have tried it for two more evenings. Then they give it up */
const learns = s => { const m = s.plot || {}, L = Object.keys(s.who && now(s.who, s) || {}); return L.length > 0 && (s.more || 0) < next(s.who).length && L.every(id => (s.out || {})[id]) && ((m.beat || 0) > 1 || (m.known || 0) > 1); };
/* What stays when the evening is over and you meet this person again another day: { out, book, plot, more, old }, small and without seats and numbers of hands, which mean nothing at the next table.
   more: how often they have tried something new, old: what they have given up, fresh: they come back with something new and you do not know it yet */
function keep(s) {
  if (learns(s)) return { more: (s.more || 0) + 1, old: [...(s.old || []), ...Object.keys(now(s.who, s))], fresh: 1, book: { h: 0 } };
  const o = {}, b = s.book, m = s.plot; if (s.out) o.out = { ...s.out }; if (s.more) { o.more = s.more; o.old = s.old || []; }
  // once there is nothing left to find out, the counting is over, and only the hands stay
  if (b && s.ploys && !hidden(s).length) o.book = { h: b.h || 0 }; else if (b) {
    const z = o.book = { c: b.c || {}, h: b.h || 0 }, l = b.l || { y: 0, n: 0 }, p = b.lp || [0, 0, 0], sum = [p[0] + l.y, p[1] + l.n, p[2] + (l.said ? 1 : 0)]; if (sum[1] || sum[2]) z.lp = sum; if (b.r) z.r = b.r.slice(-24); if (b.w) z.w = { ...b.w, h: 0 }; if (b.a) z.a = { ...b.a, h: 0 }; if (b.t) z.t = { ...b.t, h: -99 }; if (b.s) z.s = { ...b.s, h: -99 }; if (b.n) z.n = b.n; if (b.g) z.g = b.g.slice(0, b.g.length - ((m || {}).n || 0) % (2 * WAVE)).slice(-4 * WAVE); // whole waves, because the next evening begins with a new one
    if ((b.no || []).length) z.no = b.no.slice(-2);
    if (b.m) z.m = Object.fromEntries(Object.entries(b.m).filter(([k, x]) => x[2] > 1 || k.includes(":")).sort((x, y) => y[1][2] - x[1][2]).slice(0, 7)); if (b.d) z.d = Object.fromEntries(Object.entries(b.d).filter(([, x]) => x[0] === x[1]).sort((x, y) => y[1][1] - x[1][1]).slice(0, 3));
  }
  if (m) { const z = o.plot = {}; if (m.did) z.did = m.did; if (m.ad) z.ad = m.ad; if (m.plan) z.plan = m.plan; if (m.foe && m.foe.who) z.foes = [m.foe.who, Math.max(6, m.foe.left)]; if (m.beat) z.beat = m.beat; if (s.who && s.out && Object.keys(now(s.who, s) || {}).every(id => s.out[id])) z.known = (m.known || 0) + 1; }
  return o;
}

/* ---------- what are they up to? ---------- */
// what somebody still hides, and what of it can be seen by now: whoever plays a part shows nothing before they change
const hidden = s => Object.keys(s.ploys || {}).filter(id => BOOK[id] && s.ploys[id] && !(s.out || {})[id]), live = s => hidden(s).filter(id => id !== "role" || (s.plot || {}).turned);
/* Is something about seat i worth a remark? The suspicion that is, or null. This knows the truth: where there really is something, a little proof is enough, as long as it stands at the top of the notes. Everywhere else chance alone has to
   look like a scheme, and that takes a lot. So a remark is right in 3 of 4 cases, and never a proof (tools/test-schemes.js notes measures it) */
function stands(T, i) { const s = T.seats[i], h = live(s); return suspects(T, i).filter(x => !(s.out || {})[x.id]).find((x, n) => h.includes(x.id) ? n < 2 && x.w >= 1.2 && (x.y > 1 || x.id === "stopgo") : !n && x.w >= 5.3 && x.y > 3) || null; }
// is there enough in the notes to ask, and when is the next try? true, or how many hands to wait
const ready = (T, i) => { const s = T.seats[i], b = s.book || {}; if (b.wait > T.hand) return b.wait - T.hand; const L = suspects(T, i, .9); return L.length > 1 || L.some(x => x.w > 1.8) || (b.h || 0) >= 12 || !!stands(T, i) ? true : 0; };
/* Six answers, always the same ones for the same notes: the plan that shows the most, plans that look alike, and "nothing special". right: the ones that are true */
function ask(T, i) {
  const s = T.seats[i], b = s.book || {}, L = suspects(T, i), w = id => (L.find(x => x.id === id) || { w: -9 }).w, true1 = live(s).sort((x, y) => w(y) - w(x)), best = true1[0], r = P.seeded(mix(word(s.name), Math.floor((b.h || 0) / 8), (b.no || []).length));
  const no = b.no || [], can = IDS.filter(id => !true1.includes(id) && !(s.out || {})[id] && !no.includes(id)), out = best ? [best] : [], more = l => { for (const id of l) if (out.length < 5 && !out.includes(id)) out.push(id); };
  more(L.filter(x => x.w > 0 && can.includes(x.id)).map(x => x.id).slice(0, 3)); const part = best ? BOOK[best].part : "after"; more(P.shuffle(can.filter(id => BOOK[id].part === part), r).slice(0, 2)); more(P.shuffle(can.slice(), r));
  return { right: best ? true1 : [""], options: [...P.shuffle(out, r), ""] };
}
// the answer of the student. True when it is right. A wrong one costs a few hands of waiting
function guess(T, i, id) {
  const s = T.seats[i], b = s.book = s.book || {}, a = ask(T, i), ok = a.right.includes(id); if (ok && id) { reveal(T, i, id); b.no = []; } else if (ok) b.none = T.hand; else { b.no = [...(b.no || []), id].slice(-6); b.wait = T.hand + 8; } return ok;
}

const Schemes = { luck, anew, tide, waits, waiting, LINES, NUMBERS, WAVE, AHEAD, BEHIND, give, BOOK, IDS, PARTS, WHO, FITS, fits, cast, said, usually, ORDER, MOVES, HINTS, WORDS, LOOK, NOTES, RATE, SAYS, plans, mate, scan, facts, open, pre, post, sizes, wants, sized, part, raise, trace, key, dealt, show, words, like, share, keep, learns, now, next, come, apart, APART, ALONE, NEXT, YOURS, deeds, moment, signs, used, weight, strong, real, mark, habit, hint, note, watch, suspects, stands, after, reveal, ready, hidden, ask, guess };
if (node) module.exports = Schemes; else root.Schemes = Schemes;
})(typeof self !== "undefined" ? self : this);
