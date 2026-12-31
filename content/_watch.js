/* The hands to watch: the source. node tools/build-watch.js turns this into site/content/watch.js.
   A step: at = moves played so far (99 = the end), h = which hand, say = what the voice says and the caption shows.
   A question: ask, opts, right (index), why. Extras: hl = cards to light up, open = seats that show their cards, late = 1: they light up only after the answer, cut = how many shared cards are shown,
   more = a card that never came, fig = [[number, label]...], list = [[text, 1 on the list | 0 crossed off]...]. */
const N = (...x) => ["You", ...x];
module.exports = [
{
  id: "first-hand", course: "poker-from-zero", lesson: "start-one-hand", title: "Your first hand", line: "From the blinds to the showdown, move by move", art: ["Kh", "Qh"],
  hands: [{ btn: 0, names: N("Ada", "Bruno", "Mona", "Pavel", "Rosa"), styles: ["", "rock", "station", "tag", "tag", "rock"], cards: { 0: "KhQh", 2: "Js8s" }, board: "Qd8c3s5dKc", moves: "3f 4f 5f 0r5 1f 2c / 2k 0b6 2c / 2k 0b12 2c / 2k 0b24 2c", okay: [13] }],
  steps: [
    { at: 0, say: "This is one whole hand of poker, from the first chip to the last card. You sit on the button, the seat with the white disc. Follow along. Now and then I will ask what you would do." },
    { at: 0, say: "Before anybody acts, two players must pay. Ada puts in 1 chip, the small blind. Bruno puts in 2, the big blind. Now there is something to win." },
    { at: 0, hl: ["Kh", "Qh"], say: "Everybody gets two cards that only they can see. You have the king and the queen of hearts. They are high and they share a suit. That is a strong start." },
    { at: 3, say: "Mona, Pavel and Rosa look at their cards and fold. They are out of this hand, and it cost them nothing. Now it is your turn." },
    { at: 3, ask: "What do you do with king-queen?", opts: ["Fold", "Call 2", "Raise to 5"], right: 2, why: "A raise makes the others pay if they want to go on. It can win the blinds at once, and it puts you in charge of the hand." },
    { at: 6, cut: 0, say: "You raise to 5. Ada folds. Bruno pays 3 more to stay in, which is a call. There are 11 chips in the pot." },
    { at: 6, say: "Now three shared cards come at once: the flop. Everybody can use them. The queen of diamonds, the eight of clubs, the three of spades." },
    { at: 7, ask: "Bruno checks, so nobody has bet. What do you have now?", opts: ["Only king high", "A pair of queens", "Two pair"], right: 1, hl: ["Qh", "Qd"], late: 1, why: "Your queen pairs with the queen on the table. That is the highest card there, so your hand is called top pair." },
    { at: 8, say: "You like your hand, so you bet 6, about half the pot. Worse hands can pay you, and a player with nothing has to give up." },
    { at: 9, say: "Bruno calls. The pot grows to 23, and the fourth shared card arrives: the turn. The five of diamonds changes nothing." },
    { at: 11, say: "Bruno checks again. Your queens are still the best pair on this table, so you bet 12." },
    { at: 12, say: "Bruno calls once more, and here is the last card, the river. It is a king! You have two pair now: kings and queens." },
    { at: 14, say: "Bruno checks, and you bet 24. Two pair is strong, and you want to be paid for it. A little more would be fine, too." },
    { at: 99, say: "Bruno calls. Nobody folded, so both of you turn over your cards. That is the showdown." },
    { at: 99, ask: "Each of you has seven cards to choose from, and the best five count. Which five are yours?", opts: ["All seven cards", "Two kings, two queens and the eight", "King, queen, eight, five and three"], right: 1, why: "Two kings, two queens and the highest card left, the eight. Bruno has only a pair of eights, and two pair beats one pair." },
    { at: 99, say: "You win 95 chips. 47 of them were yours, so you are up 48. That was one hand of poker. The next one takes a minute." }
  ],
  keep: ["Blinds, two cards, four rounds of betting, showdown.", "When everybody else folds, the pot is yours without a showdown.", "The best five of your seven cards count."]
},
{
  id: "side-pots", course: "first-home-game", lesson: "home-side-pots", title: "Three all-ins, two pots", line: "Who wins what when the stacks are different", art: ["Ks", "Kh"],
  hands: [{ btn: 4, names: N("Mona", "Finn", "Ines", "Rosa", "Pavel"), styles: ["", "rock", "tag", "station", "station", "lag"], stacks: [90, 200, 200, 200, 30, 160], cards: { 0: "KsKh", 4: "AdTd", 5: "QcQd" }, board: "Th7c4s2cTs", moves: "1f 2f 3f 4r30 5r160 0c" }],
  steps: [
    { at: 0, say: "One question stops every home game sooner or later: three players are all-in with three different stacks. Who can win what?" },
    { at: 3, say: "You are in the big blind and started the hand with 90 chips. Pavel, in the small blind, started with 160. Rosa, on the button, has only 30." },
    { at: 4, say: "Rosa moves all-in for 30. That is every chip Rosa has." },
    { at: 5, hl: ["Ks", "Kh"], say: "Pavel raises all-in for 160. And you look down at two kings." },
    { at: 5, ask: "Pavel bet more than you own. What happens when you call?", opts: ["You must find 70 more chips", "You play for the 90 you have", "You are not allowed to call"], right: 1, why: "You play only with the chips in front of you. A bigger bet cannot push you out of the hand." },
    { at: 6, cut: 0, open: [0, 4, 5], say: "You call with everything. All three of you are all-in, so all cards are turned over: ace-ten of diamonds for Rosa, two queens for Pavel, two kings for you." },
    { at: 6, cut: 0, open: [0, 4, 5], ask: "First the main pot. Rosa has 30 chips, so take 30 from each of the three players. How big is it?", opts: ["30", "60", "90"], right: 2, why: "Three times 30 is 90. All three of you can win this pot." },
    { at: 6, cut: 0, open: [0, 4, 5], fig: [["90", "Main pot"]], ask: "Now the side pot. You have 60 chips left, and Pavel matches them. How big is it?", opts: ["60", "120", "180"], right: 1, why: "60 from you and 60 from Pavel. Rosa paid nothing into this pot, so Rosa cannot win it." },
    { at: 6, cut: 0, open: [0, 4, 5], fig: [["90", "Main pot"], ["120", "Side pot"], ["70", "Back to Pavel"]], say: "Pavel has 70 chips more than you. Nobody can match those, so they go straight back to Pavel." },
    { at: 6, open: [0, 4, 5], fig: [["90", "Main pot"], ["120", "Side pot"]], say: "Now the shared cards. Ten, seven, four, two, and another ten. Rosa has three tens, the best hand of the three." },
    { at: 6, open: [0, 4, 5], fig: [["90", "Main pot"], ["120", "Side pot"]], ask: "Who gets what?", opts: ["Rosa wins everything", "Rosa wins 90 and you win 120", "You win everything"], right: 1, why: "Rosa has the best hand and wins the main pot. In the side pot only you and Pavel count, and your kings beat Pavel's queens." },
    { at: 99, open: [0, 4, 5], say: "You lost to Rosa, and you still leave this hand with 120 chips, 30 more than before. That is why it pays to count the pots one by one." }
  ],
  keep: ["You can always call with the chips you have left.", "Main pot: the shortest stack, taken once from every player.", "Compare the hands for each pot on its own."]
},
{
  id: "limpers", course: "before-the-flop", lesson: "pre-limpers", title: "Two callers and a good hand", line: "Raise, miss the flop and win anyway", art: ["Ks", "Qs"],
  hands: [{ btn: 0, names: N("Tara", "Olga", "Bruno", "Mona", "Finn"), styles: ["", "tag", "rock", "station", "rock", "rock"], cards: { 0: "KsQs", 4: "Jd9d" }, board: "Ad7c2h", moves: "3c 4c 5f 0r9 1f 2f 3f 4c / 4k 0b8 4f" }],
  steps: [
    { at: 0, say: "At a home table this happens all the time: one player just calls, and the next one shrugs and calls too. Let us see what a good hand does with that." },
    { at: 3, say: "Bruno calls 2 chips. So does Mona. Finn folds. Calling before anybody has raised is known as limping." },
    { at: 3, hl: ["Ks", "Qs"], say: "You are on the button with the king and queen of spades, and 7 chips are already in the middle." },
    { at: 3, ask: "What is your play?", opts: ["Call 2", "Raise to 5", "Raise to 9"], right: 2, why: "9 is your normal raise of 5, plus 2 more for each caller. A raise to 5 would be too cheap: Bruno and Mona would have to add only 3 chips." },
    { at: 4, say: "Why not just call? Then five players may see the flop for 2 chips each, and even a good hand rarely wins against four others. You want one opponent." },
    { at: 8, cut: 0, say: "It works. Both blinds fold, Bruno folds, and only Mona pays. The pot is 23, and you act last for the rest of the hand." },
    { at: 8, say: "The flop: ace of diamonds, seven of clubs, two of hearts. You have no pair. That is normal. Two cards of different rank miss the flop about two times out of three." },
    { at: 9, ask: "Mona checks. What now?", opts: ["Check and give up", "Bet 8", "Bet 23"], right: 1, why: "You raised before the flop, so Mona can easily believe that you have an ace. A small bet asks that question at a low price." },
    { at: 10, fig: [["26%", "Folds you need"]], say: "You risk 8 chips to win 23. If Mona folds more often than about 26 times out of 100, this bet earns chips even if you never win a showdown." },
    { at: 99, say: "Mona folds. The pot is yours, without a pair and without a showdown. A lot of pots in poker end exactly like this." },
    { at: 99, say: "One warning. This works against people who can fold. Against a friend who calls with everything, check, and save your bets for the hands that hit." }
  ],
  keep: ["Over callers, raise to 2.5 big blinds plus 1 for each of them.", "One opponent is easier to beat than four.", "Bluff only people who can fold."]
},
{
  id: "two-bets", course: "after-the-flop", lesson: "post-planning-streets", title: "Bet, bet, check", line: "One pair, one plan, three streets", art: ["As", "Js"],
  hands: [{ btn: 0, names: N("Ada", "Kira", "Pavel", "Olga", "Finn"), styles: ["", "tag", "rock", "tag", "rock", "tag"], cards: { 0: "AsJs", 2: "JdTd" }, board: "Jh8d4c2sQh", moves: "3f 4f 5f 0r5 1f 2c / 2k 0b6 2c / 2k 0b12 2c / 2k 0k" }],
  steps: [
    { at: 3, hl: ["As", "Js"], say: "Winning a pot is one skill. Winning the right number of chips with the right hand is another. You are on the button with the ace and jack of spades." },
    { at: 6, cut: 0, say: "You raise to 5, and Kira calls in the big blind. The pot is 11." },
    { at: 6, hl: ["As", "Js", "Jh"], say: "The flop brings a jack. You have top pair with the best possible second card. Before you bet, make a plan: how many bets is this hand worth?" },
    { at: 7, ask: "Kira checks. Top pair with an ace: how many streets do you plan to bet?", opts: ["None, somebody may outdraw you", "Usually two", "Always all three"], right: 1, why: "One pair is a good hand, but it is rarely the best hand in a very big pot. Two bets win chips from worse pairs. A third one is mostly called by better hands." },
    { at: 8, say: "The first bet: 6 into 11, about half the pot. Kira can call with a worse jack, with an eight, or with a pair such as nines." },
    { at: 9, say: "Kira calls, and the turn is the two of spades. Nothing has changed, so neither does the plan." },
    { at: 11, say: "Kira checks, and you make your second bet: 12 into 23. Half the pot again." },
    { at: 12, say: "Kira calls. The pot is 47 now, and the river is the queen of hearts." },
    { at: 13, ask: "Kira checks. What do you do?", opts: ["Bet 24", "Check", "Move all-in"], right: 1, why: "You have had your two bets, and this is a bad card for you. Queen-jack has just passed you, and ten-nine made a straight. If you bet now, mostly better hands call." },
    { at: 99, say: "You check, and both of you show. Kira has the jack and ten of diamonds: the same pair with a smaller second card. You win the pot of 47." },
    { at: 99, say: "Would Kira have paid a third bet? Maybe. But Kira is careful, and when a careful player calls on this river, you win less than half the time. The check cost you next to nothing. Big hand, big pot. Medium hand, small pot." }
  ],
  keep: ["Decide on the flop how many bets your hand is worth.", "Top pair: usually two bets, sometimes three.", "Look at every new card. Who does it help?"]
},
{
  id: "nine-hearts", course: "odds-made-simple", lesson: "odds-pot-odds", title: "Nine hearts", line: "A draw, a price and a fold that hurts", art: ["Jh", "Th"],
  hands: [{ btn: 4, names: N("Mona", "Pavel", "Rosa", "Bruno", "Ada"), styles: ["", "rock", "tag", "rock", "tag", "station"], cards: { 0: "JhTh", 4: "AcQd" }, board: "Ah6h3c8s", moves: "1f 2f 3f 4r5 5f 0c / 0k 4b6 0c / 0k 4b18 0f" }],
  steps: [
    { at: 5, hl: ["Jh", "Th"], say: "This hand is about a draw, a price and a fold that hurts. You are in the big blind with the jack and ten of hearts, and Bruno has raised to 5 on the button." },
    { at: 6, say: "You call 3 more chips. The pot is 11, and the flop is ace, six, three, with two hearts." },
    { at: 6, hl: ["Jh", "Th", "Ah", "6h"], ask: "One more heart gives you a flush. How many hearts have you not seen yet?", opts: ["4", "9", "13"], right: 1, why: "There are thirteen hearts in the deck, and you see four of them. That leaves nine. Each of those nine cards is called an out." },
    { at: 8, say: "You check, and Bruno bets 6. Now compare two numbers: the price of the call, and your chance to hit." },
    { at: 8, fig: [["26%", "Price"]], say: "The price first. You pay 6, and with your 6 the pot will be 23. 6 out of 23 is 26 percent." },
    { at: 8, fig: [["26%", "Price"], ["18%", "Next card"], ["36%", "Turn and river"]], say: "Now your chance. Nine outs times two is about 18 percent for the next card. Times four is about 36 percent, if you get to see both cards." },
    { at: 8, fig: [["26%", "Price"], ["18%", "Next card"], ["36%", "Turn and river"]], ask: "Call or fold?", opts: ["Call 6", "Fold"], right: 0, why: "18 percent alone is not enough. But both of you have plenty of chips behind, and when the heart comes you can win more. On the flop, a flush draw can usually pay half the pot." },
    { at: 9, say: "You call, and the turn is the eight of spades. No heart. The pot is 23, and only one card is still to come." },
    { at: 11, fig: [["31%", "Price"], ["20%", "Your chance"]], say: "You check, and Bruno bets 18. The price is 18 out of 59 now, about 31 percent. With one card to come, your chance is only about 20 percent." },
    { at: 11, fig: [["31%", "Price"], ["20%", "Your chance"]], ask: "And now?", opts: ["Call 18", "Fold"], right: 1, why: "The gap is too big. You would have to win about 33 extra chips every time the flush comes, and Bruno does not have to pay when a third heart lands." },
    { at: 99, more: "2h", say: "You fold. And then, just for fun, somebody turns over the next card. It is the two of hearts. It would have been your flush." },
    { at: 99, more: "2h", ask: "Was the fold a mistake?", opts: ["Yes, the flush came", "No"], right: 1, why: "The fold was right before the card came, and the card cannot change that. Eight times out of ten it is not a heart. Judge the decision, never the card." }
  ],
  keep: ["Outs times 2 for one card, times 4 for two cards.", "Price: your call divided by the pot after your call.", "A good fold stays good, whatever card comes next."]
},
{
  id: "quiet-raise", course: "reading-opponents", lesson: "read-narrowing", title: "The quiet player raises", line: "Read a hand like a detective", art: ["As", "Kc"],
  hands: [{ btn: 0, names: N("Finn", "Rosa", "Ines", "Pavel", "Mona"), styles: ["", "tag", "rock", "tag", "station", "rock"], cards: { 0: "AsKc", 2: "Kh9h" }, board: "Kd7c2s5h9d", moves: "3f 4f 5f 0r5 1f 2c / 2k 0b4 2c / 2k 0b12 2c / 2k 0b24 2r72 0f" }],
  steps: [
    { at: 3, hl: ["As", "Kc"], say: "Now you are a detective. You hold ace-king on the button, and Rosa sits in the big blind. Rosa plays few hands and almost never raises. Remember that." },
    { at: 6, cut: 0, list: [["AA, KK, AK", 0], ["Smaller pairs", 1], ["KQ, KJ, KT, K9", 1], ["Suited cards", 1]], say: "You raise to 5, and Rosa calls. What can Rosa have? Not aces, not kings: those would raise again. Smaller pairs, suited cards, or a king with a medium card." },
    { at: 9, cut: 3, list: [["QJ, T9 and other misses", 0], ["Kings", 1], ["Sevens, pairs like 99", 1], ["77, 22", 1]], say: "The flop is king, seven, two. You bet 4, and Rosa calls. Cross off everything that missed. Kings, sevens and pairs stay on the list, and now and then three of a kind." },
    { at: 12, cut: 4, list: [["Sevens, small pairs", 0], ["Kings", 1], ["77, 22", 1]], say: "The turn is a five. You bet 12, and Rosa calls again. Most small pairs would let go now. What is left is mostly kings, and your ace beats nearly all of them." },
    { at: 14, list: [["Kings", 1], ["77, 22", 1]], say: "The river is a nine. Rosa checks, and you bet 24. A worse king can still pay you, so this is a good bet." },
    { at: 15, say: "And now the quiet player raises. 72 chips." },
    { at: 15, ask: "Which of these hands would Rosa raise here?", opts: ["King-queen", "Two pair or three of a kind", "A draw that missed"], right: 1, why: "King-queen would just call, and there was hardly a draw on this table that could miss. A quiet player raises the river with two pair or better." },
    { at: 15, list: [["KQ, KJ, KT", 0], ["K9, 77, 22", 1]], fig: [["26%", "You need"], ["5%", "You win"]], say: "You must pay 48 more into a pot of 139. That means you have to win about 26 percent of the time. Count the hands you still beat on this list. There is almost nothing left." },
    { at: 15, ask: "So what do you do with top pair and the best second card?", opts: ["Call 48", "Fold", "Move all-in"], right: 1, why: "It hurts, and it is right. Against a wild player you would call. Against Rosa, one pair is not enough." },
    { at: 99, open: [2], hl: ["Kh", "9h", "Kd", "9d"], say: "You fold, and Rosa is kind enough to show: king-nine. The river gave Rosa two pair." },
    { at: 99, open: [2], say: "Your bets were all good, and you were ahead until the last card. The raise was the news. Listen most carefully when a quiet player speaks up." }
  ],
  keep: ["After every move ask: which hands would do this?", "A hand you crossed off stays off the list.", "A late raise from a quiet player beats one pair."]
},
{
  id: "ten-blinds", course: "playing-tournaments", lesson: "tour-push-or-fold", title: "Ten big blinds", line: "One all-in and one fold near the prizes", art: ["Kc", "9c"],
  hands: [
    { kind: "sng", btn: 0, names: N("Ada", "Bruno", "Mona"), styles: ["", "rock", "tag", "station"], stacks: [8000, 9600, 7200, 11200], blinds: [400, 800, 800], unit: 25, cards: { 0: "Kc9c" }, board: "", moves: "3f 0r8000 1f 2f" },
    { kind: "sng", btn: 1, names: N("Mona", "Bruno"), styles: ["", "station", "lag"], stacks: [9000, 3000, 24000], blinds: [600, 1200, 1200], unit: 25, cards: { 0: "AdJc" }, board: "", moves: "1f 2r24000 0f" }
  ],
  steps: [
    { h: 0, at: 0, say: "A tournament, late in the evening. Six players started, four are left, and only the last two win a prize. The blinds are 400 and 800, and the big blind also pays an ante of 800." },
    { h: 0, at: 1, fig: [["10", "Big blinds"]], say: "You have 8,000 chips. That sounds like a lot, until you divide by the big blind. It is ten big blinds, and every round costs you two and a half of them." },
    { h: 0, at: 1, hl: ["Kc", "9c"], ask: "Mona folds, and you hold king-nine of clubs on the button. What is your play?", opts: ["Fold and wait for aces", "Raise to 1,800", "Move all-in"], right: 2, why: "With about ten big blinds, all-in or fold is the plan. A small raise costs almost a quarter of your stack, and anybody can push you off it. Nobody can push you off an all-in." },
    { h: 0, at: 2, fig: [["2,000", "In the middle"], ["+25%", "For your stack"]], say: "You push. 2,000 chips are in the middle already. If both blinds fold, your stack grows by a quarter without a showdown." },
    { h: 0, at: 99, say: "They fold. You have 10,000 chips now, and nobody has seen your cards. That is how a short stack stays alive." },
    { h: 1, at: 0, say: "An hour later. Ada is out. Three players are left for two prizes, and this moment is called the bubble. Look at the stacks: Bruno 24,000, you 9,000, and Mona only 3,000." },
    { h: 1, at: 2, hl: ["Ad", "Jc"], say: "Mona folds. Bruno, the leader, moves all-in from the small blind. You are in the big blind with ace-jack." },
    { h: 1, at: 2, ask: "Do you call?", opts: ["Call, ace-jack is strong", "Fold"], right: 1, why: "In a cash game you would call. Here, if you lose, you go home with nothing, and Mona takes a prize with only 3,000 chips." },
    { h: 1, at: 2, fig: [["59%", "You win"], ["65%", "You need"]], say: "Against the many hands Bruno can push, you win about 59 percent of the time. But going out now costs so much prize money that you need about 65 percent." },
    { h: 1, at: 99, say: "You fold, and you still have 6,600 chips. In the very next hand Mona has to pay the big blind and the ante. That is almost everything Mona has." },
    { h: 1, at: 99, say: "That is tournament poker in two hands. Push before your stack melts away. And close to the prizes, let the others take the risk." }
  ],
  keep: ["Count your stack in big blinds, not in chips.", "With about ten or less: all-in or fold.", "Near the prizes you need a better hand to call than to push."]
},
{
  id: "check-raise", course: "advanced-strategy", lesson: "adv-check-raise", title: "Check, then raise", line: "How three fours win a big pot", art: ["4c", "4h"],
  hands: [{ btn: 4, names: N("Mona", "Ines", "Rosa", "Leo", "Ada"), styles: ["", "rock", "tag", "rock", "tag", "station"], cards: { 0: "4c4h", 4: "QhQd" }, board: "8h6s4d2cJs", moves: "1f 2f 3f 4r5 5f 0c / 0k 4b6 0r20 4c / 0b34 4c / 0b80 4c" }],
  steps: [
    { at: 5, hl: ["4c", "4h"], say: "You are in the big blind with two fours. Leo makes it 5 on the button, the seat where most people raise a lot of hands." },
    { at: 5, ask: "What do you do with a small pair?", opts: ["Fold", "Call 3", "Raise to 20"], right: 1, why: "3 more chips for a pot of 11 is a good price. A pair hits three of a kind on the flop about one time in eight, and then a big pot can follow." },
    { at: 6, hl: ["4c", "4h", "4d"], say: "And there it is. Eight, six, four. You have three fours, a set, and nobody at the table can see it." },
    { at: 6, ask: "You act first. Bet or check?", opts: ["Bet 6", "Check"], right: 1, why: "Leo raised before the flop and will bet most of the time. Let that happen. Then there are more chips in the pot for you to win." },
    { at: 8, ask: "Leo bets 6, as expected. And now?", opts: ["Call 6", "Raise to 20", "Move all-in"], right: 1, why: "About three times the bet. A big pair or a draw can pay you now. An all-in would chase most of those hands away." },
    { at: 10, cut: 3, fig: [["11", "Pot before"], ["51", "Pot now"]], say: "Leo calls. The pot has grown from 11 to 51 in a single round. That is what a check-raise does." },
    { at: 11, say: "The turn is the two of clubs. Keep going: you bet 34, two thirds of the pot. A strong hand is worth three bets." },
    { at: 13, say: "Leo calls, and the river is the jack of spades. You bet 80, two thirds of the pot once more." },
    { at: 99, hl: ["4c", "4h", "4d", "8h", "Js"], say: "Leo calls and shows two queens. That was the best pair at the table, and it is still second best. You win 279 chips." },
    { at: 99, say: "One more thing. If you check-raise only with monsters, your friends will notice and fold. So now and then, do the same with a good draw." }
  ],
  keep: ["Check to a player who will bet for you.", "Raise to about three times the bet.", "Mix in a few good draws, so that people keep paying you."]
},
{
  id: "count-bluffs", course: "the-complete-player", lesson: "pro-bluff-catching", title: "Count the bluffs", line: "A big river bet, and you hold one pair", art: ["Kc", "Jc"],
  hands: [{ btn: 1, names: N("Dario", "Mona", "Olga", "Pavel", "Rosa"), styles: ["", "lag", "tag", "rock", "tag", "rock"], cards: { 0: "KcJc", 1: "AhTh" }, board: "Jh9h4s2d5c", moves: "4f 5f 0r5 1c 2f 3f / 0b8 1c / 0b14 1c / 0k 1b42 0c", okay: [6, 10] }],
  steps: [
    { at: 2, hl: ["Kc", "Jc"], say: "The river is dealt, somebody bets big, and you hold one pair. Most players guess. You are going to count." },
    { at: 6, say: "You raise with king-jack of clubs. Dario calls on the button. Dario is loose and aggressive: many hands, many bets. The flop is jack, nine, four, with two hearts." },
    { at: 8, say: "You have top pair, so you bet 8. A check would be good too, because Dario loves to bet. Dario calls. The turn is a harmless two." },
    { at: 10, say: "You bet 14, and Dario calls again. The river is the five of clubs. The third heart did not come. There are 57 chips in the pot." },
    { at: 12, say: "You could make one more small bet yourself. This time you check, because Dario likes to bluff. And Dario bets 42." },
    { at: 12, fig: [["30%", "Price"]], say: "First the price. You pay 42, and the whole pot will be 141. That is 30 percent. So a call is right if at least three out of ten of these bets are bluffs." },
    { at: 12, fig: [["19", "Hands that beat you"]], list: [["99, 44, 22: 9", 1], ["J9 suited: 2", 1], ["AJ: 8", 1]], say: "Now the hands that beat you. Three nines, three fours, three twos: nine combinations. Jack-nine suited: two. Ace-jack: eight. Nineteen in all." },
    { at: 12, fig: [["19", "Hands that beat you"], ["22", "Hands that missed"]], list: [["Two hearts, no pair: 16", 1], ["QT, T8 suited: 6", 1]], say: "And the hands that called with a draw and missed. Two hearts without a pair: about sixteen. Queen-ten and ten-eight in the other suits: six more. That makes 22." },
    { at: 12, fig: [["19", "Hands that beat you"], ["30%", "Price"]], ask: "Nineteen hands beat you, and the price is 30 percent. How many bluffs make your call break even?", opts: ["About 8", "About 19", "About 40"], right: 0, why: "Eight bluffs next to nineteen strong hands: that is 8 out of 27, or 30 percent." },
    { at: 12, fig: [["8", "Bluffs you need"], ["22", "Hands that missed"]], ask: "Dario has 22 missed hands and loves to bet. What do you do?", opts: ["Call 42", "Fold"], right: 0, why: "Even if Dario bets only half of them, that is eleven bluffs, and eight are enough." },
    { at: 99, say: "Dario shows the ace and ten of hearts. A flush that never came. Your pair of jacks wins 141 chips." },
    { at: 99, say: "With the same cards against a quiet player, you fold. A quiet player checks the missed hearts, and then there are no bluffs to catch. Count the hands first, then think of the person." }
  ],
  keep: ["Price first: how often must the call win?", "Count what beats you and count what missed.", "Then ask whether this person bets the missed hands."]
},
{
  id: "kings-aces", course: "the-complete-player", lesson: "pro-tilt", title: "Kings against aces", line: "The hand you lose, and the one after it", art: ["Ks", "Kd"],
  hands: [
    { btn: 0, names: N("Bruno", "Olga", "Finn", "Kira", "Pavel"), styles: ["", "station", "rock", "tag", "tag", "tag"], cards: { 0: "KsKd", 4: "AhAc" }, board: "9d6c2sTh4d", moves: "3f 4r5 5f 0r15 1f 2f 4r40 0r200 4c" },
    { btn: 1, names: N("Bruno", "Olga", "Finn", "Kira", "Pavel"), styles: ["", "station", "rock", "tag", "tag", "tag"], stacks: [200, 199, 198, 200, 403, 200], cards: { 0: "Kh4s" }, board: "", moves: "4f 5f 0f 1f 2f" }
  ],
  steps: [
    { h: 0, at: 3, say: "You are going to lose this hand. Watch it anyway, because what comes after it is the real lesson." },
    { h: 0, at: 4, hl: ["Ks", "Kd"], say: "Kira raises to 5, and you find two kings on the button, the second best starting hand there is. You raise to 15." },
    { h: 0, at: 7, say: "The blinds fold, and Kira raises once more, to 40." },
    { h: 0, at: 7, ask: "You have two kings, and Kira raised twice. What now?", opts: ["Fold, it must be aces", "Call 25", "Move all-in"], right: 2, why: "Only one hand is better. When you hold kings, one of five opponents has aces about one time in forty. Kira can just as well have queens or ace-king, and both pay you." },
    { h: 0, at: 9, cut: 0, open: [0, 4], say: "Kira calls and turns over the one hand you did not want to see: two aces." },
    { h: 0, at: 99, say: "The table does not help you. Nine, six, two, ten, four. Your 200 chips are gone." },
    { h: 0, at: 99, ask: "Did you make a mistake?", opts: ["Yes, kings were not enough", "No"], right: 1, why: "All-in with kings wins chips in the long run. This time you met the one hand that beats you. A good decision and a bad result can come together." },
    { h: 0, at: 99, fig: [["81%", "Aces"], ["19%", "Kings"]], say: "It goes the other way too. Kings still beat aces 19 times out of 100. One day you will hold the aces and lose to two kings, and nobody will have played badly then either." },
    { h: 1, at: 2, hl: ["Kh", "4s"], say: "The next hand. You bought in again, your ears are hot, and you look down at king-four." },
    { h: 1, at: 2, ask: "Everything in you wants those chips back. What do you do?", opts: ["Raise, you are due", "Call and see", "Fold"], right: 2, why: "King-four is a fold from this seat, and it was a fold before you lost. The cards do not know that you are behind." },
    { h: 1, at: 3, say: "You fold. It looks like nothing, and it is worth more than the last pot. If your head is still in the old hand, stand up, have a glass of water, and come back in ten minutes." },
    { h: 1, at: 99, say: "You decide what you do. You never decide which card comes. Good decisions, again and again: that is how players win." }
  ],
  keep: ["Judge your decision, not the result.", "Nobody is ever due to win.", "After a loss that stings, take a break before the next hand."]
}
];
