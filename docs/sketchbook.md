# The Sketchbook

36 Thursdays in a café under the railway (`#sketchbook`). A man who drew people in court for 38 years has one book of paper left, and he wants nothing on it but hands. You play cards, he draws, and you tell him when they do it.

Who has not played it yet should stop here and not open `site/tales/sketchbook.js`: the end of the story stands there.

## What is new to do
The schemes (`docs/schemes.md`) are about what somebody does with their chips. Here it is about what their hands do in the meantime, and everybody does something of their own.

1. **You look.** Somebody rolls a crumb, turns a ring, stops a tune. When a hand is over, everybody turns their cards over, that is the rule in this café. So the sheet beside the table fills with dots: what somebody had, and whether they did it. You play these hands for chips while you look.
2. **You say when.** With nothing? With a good hand? In a big pot, after a lost hand, when the train goes by? Or whenever they like, and it means nothing? A wrong answer is told what speaks against it ("Hand 6: Kunibert did it with 2 kings"), and 5 more hands follow. After the third one the answer is shown.
3. **You use it.** 4 hands that count: somebody bets, their hands say something or lie still, and the move that is best is mostly another one because of it. The coach counts with it from now on.

Below every sheet there are 3 lines: right with the first answer, at least 3 of the 4 hands, played like the coach in 80 of 100 cases while you were looking.

It gets harder from chapter to chapter. First one gesture with one meaning. Then gestures that are only there to be seen, and some that have nothing to do with the cards. Then somebody whose gesture turns around in the middle of the evening, 2 people who have the same one and mean different things, 3 at a time of whom you can look at only one. On one evening nobody keeps the sheet for you. And in the last chapter somebody looks at your hands: you choose with every bet how you put your chips down, softly, with a clack or one by one, and at the end nobody may be able to say what it means.

There are 19 different right answers. `WHEN` in `site/js/sketch.js` has all of them.

## The rules behind it
- **A gesture comes from the cards of the one who makes it, after the move is made.** No move at the table depends on it, and nobody else at the table knows more about it than you. `tools/test-sketch.js look` checks both: every move is the same with and without the gestures.
- **How often** (`p`): [then, with something in between, otherwise]. Nobody is a machine, so mostly 92 to 95 of 100, then 15 to 20, and otherwise about 5. A gesture that means nothing comes in about half of all cases. The finished sheet says these numbers.
- **What counts as good:** before the flop one of the best 10 of 100 starting hands, after it the highest pair or better. Something: one of the best 42 of 100, or a smaller pair.
- **The coach** (`told` in `coach.js`): what somebody's hands have said changes how likely every group of cards is for that person, by exactly the numbers in `p`. The coach does so only when the student has filled the sheet, and only with what the student has seen, too. That somebody has not done it also counts.
- **The 4 hands that count** are not written by hand. `tools/sketch.js hands` plays thousands of evenings and keeps the decisions in which the best move changes by at least one big blind because of the gesture, or in which a gesture says nothing and whoever believes in it loses chips. Of the 132 hands 69 are of the first kind and 63 of the second. Fold is best in 49 of them, call in 39, raise in 36, check in 8, so there is no pattern to guess.
- **Never at the table:** no closed card is shown while a hand is going on, and the coach says what a gesture means only after the sheet is full.

## Measured
`node tools/sketch.js read 200` plays every sheet 200 times. Whoever takes the answer that fits the dots best is right after the planned hands in 90 of 100 evenings, on an easy sheet in nearly all of them. 4 sheets are hard on purpose (22, 24, 27 and 34: 59 to 79 of 100). There are about 19 dots on a sheet by then.

`node tools/sketch.js mirror 200` does the same for the 3 evenings in which the others look at you. Whoever puts the chips down by the cards never gets through. Whoever looks at their own sheet before every bet gets through in about 9 of 10 cases in the end.

## Where it comes from
All people and all words are made up. What is known about hands at a poker table, in our own words:

- 78 students saw clips of 2 seconds from a big tournament and had to say how good the hand was. Those who saw only faces did worse than by chance, those who saw the whole upper body about as well as by chance, and those who saw only the arms did best. Smooth movements went with good hands: https://www.psychologicalscience.org/publications/observer/obsonline/to-call-a-players-poker-hand-look-to-the-arms-not-the-face.html
- A sign has to come again and again before it is worth anything, once is nothing: https://www.pokerlistings.com/strategy/the-real-science-of-live-poker-tells
- First you have to know how somebody normally is. Much of what one sees is only noise, and it decides only where the cards leave it open. And one should always put one's own chips down in the same way: https://www.deucescracked.com/blog/live-poker-tells-physical-reads-guide

The lesson "Tells you can trust" says the same: the betting first, the time second, the body last. So the coach never forgets the bets because of a gesture, both count.

## The drawings
The 48 hands are drawn by a program. `tools/hands.js` has a small model of a hand with bones and joints, looks at it from one side, finds its edges and shadows and turns them into charcoal. `tools/hands-pics.js` has the 48 poses. `node tools/hands.js` writes them into `site/content/sketch-art.js`, and `OUT=/tmp/a.svg node tools/hands.js look ring coin` shows some of them. The pressed flowers come from `flower` in `site/js/pencil.js`, by the numbers in `fl`.

## Hours
5.8 hours, every evening once: 6 to 13 minutes for an evening of about 18 hands. Counted with `node tools/tape-hours.js sketch`, which also says what it assumes.

## Files
- `site/js/sketch.js`: the rules, without a page: when somebody does it, the notes, the answer, what speaks against it, the mirror, what is kept.
- `site/tales/sketchbook.js`: the words, the people and the sheets. The comment at the top explains every field.
- `site/content/sketch-hands.js`: the hands that count. `site/content/sketch-art.js`: the drawings. Both are written by programs.
- `site/js/pencil.js`: the pages `#sketchbook`, `#sketchbook-12`, `#sketchbook-12-table` and `#sketchbook-end`, the sheet beside the table, the faces, the flowers. The table itself is the one of `tables.js`.
- `site/pencil.css`: the look.
- The café has a sound in `air.js`, 2 tables in `looks.js` and walls in `hall.js` (`arch`, and `arches` for the evening with the trains). What the 36 people say when they win or lose is in `words.js`.

Progress lies next to that of the tapes: 211 to 246 for the sheets, 247 for the question before the last one.

## To add or change a sheet
Write it into `sheets`, in the order of the book. Then:

```
node tools/sketch.js read 200 12          # is the answer to be found in the planned hands? Change `hands` until it is
SECS=60 node tools/sketch.js hands 12 > /tmp/a.txt && node tools/sketch.js join /tmp/a.txt   # looks for the 4 hands that count
node tools/test-sketch.js                 # the words, every hand that counts, whole evenings, the mirror, saves (each part alone: texts, hands, look, mirror, kept)
ONLY=12 node tools/t/sketch.js site       # the same on the page, with the buttons (without ONLY all of them; also with: phone, story, part=1/3)
```
