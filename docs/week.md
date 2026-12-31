# The last week

One long case behind Wanda's tapes (`#week`). A casino changed hands at its own poker table, in 7 nights and in front of 16 cameras, and the report has 2 words: "No irregularities." 18 years later the daughter of the owner sends the cassettes. 28 tapes, one paper for every night, a question at the wall after every night, a report to write, and at the end a table with the man who won the house.

Who has not played it yet should stop here and not open `content/_week.js`: the answers stand there.

## What is new to do
On Wanda's tapes the question is always who is up to what. Here every tape asks something else:

- Who sits on which chair, when the names have been taken off the picture.
- What somebody holds, from the way they have bet before.
- In which hands somebody does something that cannot be explained by their own cards.
- Which piece of tape belongs where, from the chips in front of everybody.
- Since when, against whom, and when not.
- What somebody hears just before they decide.
- How much was won, and whether that is enough for something else.
- What you would do yourself, with the cards of everybody in front of you.

A tape can stop in the middle of a hand and wait for an answer. After every night one question goes to the wall, and its answer stays there as a note. The next night opens with it. Nothing is ever a dead end: a wrong answer gets a reason, and after 3 wrong tries at an answer with several parts Wanda says it herself.

The case opens after 6 of Wanda's 60 tapes.

## The table by the lake
48 hands against the 4 people of the case, each with the habit that you know from the tapes. You begin with 200 chips and he with 400. After 20 hands he notices that you read him, and from then on it is the other way round. He says so in his own way. Nobody at this table can see closed cards: what happened on the tapes happens only on the tapes.

Measured with `node tools/week-rates.js` (200 evenings each, give or take 3 to 4 of 100): with more chips than he has get up a beginner in 34 of 100 evenings, somebody who plays like the coach but does not hear that he has changed in 44, and somebody who listens in 50. Whoever loses can sit down again.

## Hours
2.6 hours, everything met once: about 20 minutes for a night and 15 for the table. Counted with `node tools/tape-hours.js week`, which also says what it assumes.

## Files
- `content/_week.js`: the words, written by hand, and what every tape has to look like. The comment at the top explains every field.
- `content/_week.json`: the hands. `tools/week.js` found them among evenings that the computer players played with these people. In the hands where one of them knows more than he should, the search looks for hands in which it matters, and writes down what he does.
- `tools/build-week.js`: puts both together in `site/content/week.js` (part of `npm run build`). It counts the hands in chips of 25, so that everybody can check the sums.
- `site/js/week.js`: the rules, without a page. `site/js/esplanade.js`: the pages `#week`, `#night-3`, `#week-70`, `#lake`. The recorder is the one of Wanda's tapes (`wanda.js`). `site/week.css`: the look.

Progress lies next to that of the tapes: 61 to 88 for the tapes, 89 for the lake, 101 to 107 for the questions at the wall.

## To change something
Whoever cuts a tape anew (`node tools/week.js cut 70`) has to read its words again, because they talk about hands by their number. `node tools/week.js print 70` shows the hands. Then `npm run build` and the tests.

## Tests
```
node tools/test-week.js            # the words, every hand, every number in an answer, the voice, the way through the week (each part alone: texts, hands, answers, voice, way)
node tools/t/week.js site          # the same on the page: the box, every tape with wrong and right answers, the wall, the report, the lake (also with: phone, story, part=1/3)
node tools/week-rates.js 200       # how hard the table by the lake is, for 4 kinds of players
```
