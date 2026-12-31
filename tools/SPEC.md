# Showdown School content format

You write one course as a JSON file: `content/<course-id>.json`. The school's engine renders it. You write no HTML, CSS or JavaScript.
Run the validator after every save and fix everything it reports as ERROR:

    node tools/validate.js content/<file>.json

The validator also prints FACTS: who wins each showdown, how many outs a draw has, exact equities and pot odds. Read them. If your text says something different from a FACT, your text is wrong.

## Audience and game
A group of friends. One of them may never have played; others play home games. The game is **no-limit Texas Hold'em**, mostly 6-handed cash games, with a course on tournaments.
Seats are UTG, HJ, CO, BTN, SB, BB. After the flop the SB acts first and the BTN acts last. Before the flop UTG acts first and the BB last.
From the second course on, bet sizes are written in big blinds as `bb`: "raise to 2.5bb".

## Course object
```json
{
  "id": "kebab-id",                "title": "Sentence case title",
  "level": "Beginner|Intermediate|Advanced|Expert|Game night",
  "tagline": "One line, under 60 characters",
  "about": "One or two sentences: what the student can do after this course.",
  "lessons": [ Lesson, ... ],
  "spots": [ Spot, ... ]
}
```

## Lesson
```json
{
  "id": "kebab-id (unique in the whole school, start it with a short course prefix)",
  "title": "2 to 5 words",         "summary": "One line, under 70 characters",
  "minutes": 4,
  "goals": ["2 or 3 short lines: what the student can do after the lesson"],
  "blocks": [ Block, ... ],         // 6 to 13 blocks, up to 16 in a course of the level Expert
  "check": [ Quiz, Quiz, Quiz ]     // 3 to 5 questions, scored; 70% to pass
}
```
A lesson teaches ONE idea. Order: a short lead that says why it matters, the idea, a worked example with real cards or real numbers, something to try (a widget, quiz or spot), then a tip or common mistake. Every lesson needs at least 1 interactive block (widget, quiz or spot) in `blocks`, and at least 1 block with real cards or worked numbers.

## Text
Plain strings. Only `**bold**` is supported. No HTML, no markdown, no links, no emoji, no suit symbols (write "hearts", or use a cards block).

## Blocks (field `t` is the type)
- `{"t":"lead","text":"..."}` larger opening paragraph. First block of every lesson. Under 280 characters.
- `{"t":"p","text":"..."}` paragraph, under 520 characters.
- `{"t":"h","text":"..."}` small heading inside a lesson, 2 to 6 words.
- `{"t":"list","items":["...","..."]}` 2 to 6 bullets.
- `{"t":"steps","items":[{"title":"...","text":"..."}]}` 2 to 6 numbered steps. Only when the order is real.
- `{"t":"callout","tone":"tip|warn|rule|example","title":"...","text":"..."}` tip = advice, warn = common mistake, rule = a rule to remember, example = a worked example in words.
- `{"t":"cards","label":"optional","cards":["Ah","Kd"],"name":"optional","caption":"optional"}` shows 1 to 13 cards. `name` must be one of the hand categories and is checked against the cards (needs 5+ cards).
- `{"t":"hand","hero":["Ah","Qh"],"board":["Qs","7d","2h"],"caption":"..."}` your two cards and the board on the felt. The engine names the hand and highlights the five cards that play. With `"game":"omaha"` (four cards of your own) or `"game":"short"` it uses the rules of that game; the same goes for `showdown`.
- `{"t":"showdown","board":[5 cards],"players":[{"name":"You","cards":["..",".."]},{"name":"...","cards":[...]}],"winner":"You","caption":"..."}` 2 or 3 players. `winner` is a player's name or "split". The engine works out each hand; the validator fails if `winner` is wrong.
- `{"t":"formula","name":"Pot odds","expr":"call / (pot + call)","lines":["Pot is 12bb after the bet, you must call 4bb","4 / (12 + 4) = 25%"]}` a formula with a worked example.
- `{"t":"table","head":["..",".."],"rows":[["..",".."]],"caption":"optional"}` 2 to 4 columns, up to 10 rows, short cells.
- `{"t":"terms","items":[{"term":"Kicker","def":"..."}]}` 1 to 6 key terms with a one-sentence definition. These also fill the school's glossary, so define every new term the first time the course uses it.
- `{"t":"quiz","q":"...","cards":["optional"],"board":["optional"],"options":["A","B","C"],"answer":0,"why":"..."}` 2 to 4 options, `answer` is the index of the right one. `cards` shows the student's cards, `board` the shared ones. `why` explains the right answer in one or two sentences.
- `{"t":"spot", ...Spot fields }` a graded decision, see below.
- `{"t":"widget","id":"...", ...props}` an interactive tool, see the list.

A Quiz (in `check`) has the same fields as the quiz block, without `t`.

## Spot (a decision with graded answers)
```json
{
  "id": "kebab-id unique in the school", "title": "Top pair on a wet board",
  "format": "cash|tournament", "difficulty": 1,          // 1 easy, 2 medium, 3 hard
  "street": "preflop|flop|turn|river",
  "pos": "BTN", "vs": "BB",                              // vs is optional: the main opponent's seat
  "stack": 100,                                          // effective stack in bb at the start of the hand
  "pot": 6.5,                                            // in bb, everything in the middle now, including the bet you face
  "toCall": 0,                                           // in bb, 0 when nobody has bet
  "hero": ["Ah","Kd"], "board": ["Kh","8s","5s"],        // board: preflop [], flop 3, turn 4, river 5
  "story": "What happened so far, in one or two plain sentences.",
  "options": [ {"label":"Bet 4bb","grade":"best","why":"..."}, {"label":"Check","grade":"ok","why":"..."}, {"label":"...","grade":"mistake","why":"..."} ],
  "lesson": "id of the lesson it practices"
}
```
2 to 4 options and exactly one `best`. Every `why` teaches: it names the reason (position, pot odds, what worse hands call, what better hands fold), in one or two sentences. Make the arithmetic right: pot, call and bet sizes must match the story.

## Widgets (interactive tools the engine already has)
| id | props | what the student does |
| --- | --- | --- |
| ten-hands | none | sees all ten hands with pictures, and other examples of each |
| name-five | none | names six hands of five cards |
| stronger | none | taps the stronger of two hands, six times |
| best-five | hero, board (5), hint | finds the five cards that play, then reveals them |
| rank-check | none | five quick "which hand is stronger" questions |
| hand-flow | none | steps through one whole hand from blinds to showdown |
| moves | none | sees which moves are legal when nobody has bet and when someone has |
| seats | none | taps the seats of a 6-seat table to see who acts when |
| range-chart | pos (UTG, HJ, CO, BTN or SB) | taps any of the 169 starting hands on the opening chart for that seat |
| outs | hero, board (3 or 4), target (a hand category such as "Flush") | taps every card in the deck that helps, then sees the right answer |
| rule-24 | outs | slides the number of outs and sees the quick estimate against the exact chance |
| pot-odds | pot, bet | slides the pot and the bet and sees the equity needed to call |
| equity | hero, villain, board (0 to 5) | sees how often each hand wins; can change the cards |
| combos | hand ("AK", "AKs", "QQ") , dead (cards) | counts the combinations of a hand once known cards are removed |
| ev | win (percent), pot, cost | slides the numbers and sees the average profit of a call or bet |
| bluff-math | bet (percent of pot) | sees how often a bluff must work, and how often the defender must call |
| spr | stack, pot | sees the stack-to-pot ratio and what it means for one-pair hands |
| texture | none | sorts flops into dry, wet and paired |
| icm | stacks (list), prizes (list) | sees what each tournament stack is worth in prize money |
| bankroll | none | picks a game and a comfort level, sees how many buy-ins to keep |
| swings | win (big blinds per evening), evenings (1 to 104) | slides skill and time and sees how far 12 equally good players drift apart |
| omaha-five | hero (4), board (5) | finds the best five with exactly two own cards, then gets new hands |
| omaha-four | hero (4) | taps the card that works least with the others, sees what each of the 6 pairs can do and how many hands are better, then gets new hands |
| omaha-nuts | board (3 to 5) | taps the 2 cards that make the best hand there can be, then gets new boards |
| omaha-outs | hero (4), board (3 or 4) | taps every card that gives a straight or better; a star marks those that give the best hand |
| omaha-crowd | hero (4), board (3 to 5), others (1 to 8) | slides the number of opponents and sees how often one of them is ahead, in Omaha and in Hold'em |
| omaha-first | hands (3 to 8, with 4 cards each), seat | raises or folds every hand as the first one in, from 5 seats, and sees what a raise earns |
| omaha-play | a told hand with 4 cards, of, kinds, why, best | one decision: what every move earns, how often they fold, how often you win. `kinds`: the same hand against several styles of the player `of`. `best`: the move the lesson counts on, checked with the coach by the validator |
| low-five | cards (7) | finds the lowest five cards, then gets new hands |
| pot-limit | pot, bet | slides both and sees the biggest raise |
| draw-five | cards (5) | throws cards away, draws, and hears how good that choice was |
| dead-cards | at ("3", "5" or "6" cards), seen, suit | sees how the up cards of others change the chance of a flush |
| holding | a told hand, of, notes, both, ask | goes through the hand move by move and sees which hands the other player can still have (`notes`: one line for each step; `both`: also what they think of you; `ask`: guess first how much of it is nothing) |
| next-card | a told hand with 3 or 4 shared cards | sees for every next card who it helps, and what the coach does with it |
| bet-sizes | a told hand, hands, kinds, view (earn or fold) | slides the size of a bet and sees who folds and what it earns, for up to 3 hands and against other kinds of players |
| answers | way (one, call or again), seat, from, who, stack, hand, free | the answer of the coach to a raise with all 169 starting hands; `free`: what the student can change |
| chip-plan | pot, stack, bet (percent of the pot), streets | sees how a bet of the same size on every street uses up the chips |

A told hand says what everybody did, and the school works out the rest (`site/js/told.js`): `"hero": ["Ah","Kd"], "seat": "BTN", "board": ["Kh","8s","5s"], "moves": "BTN r2.5, BB c, BB k, BTN b2"`. Moves: `f` fold, `k` check, `c` call, `b2` a bet of 2bb, `r6.5` a raise to 6.5bb, `p` a bet or a raise of the whole pot (only with 4 cards), `all`. Seats that are not named fold.
`"who": {"BB": "lag"}` says how somebody plays: `mind` (thinks, also without `who`), `tag` (steady), `lag` (wild), `station` (calls a lot), `rock` (careful). Numbers in a text about such a hand come from the same count: `node tools/told-facts.js` compares them.

Use a widget where it teaches the idea of that lesson. Do not repeat the same widget with the same props twice in one course.

## Writing rules
- Write to the student as "you". Plain, friendly, short sentences, like a good player explaining to a friend. No hype, no jokes about losing money.
- No em dashes. No "not X, but Y" constructions, no "it's worth noting", no rhetorical questions as filler.
- Beginner courses explain every poker word the first time. Later courses may use words taught earlier.
- Say when advice is a simplification or depends on opponents. Never present one style as the only right way. Do not invent statistics: use numbers you can derive or that the validator prints.
- Never encourage playing above what someone can afford.
- Use digits for numbers and `bb` for big blinds.
