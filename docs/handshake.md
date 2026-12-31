# The Handshake

One winter with Loni (`#handshake`). For 40 years people have called her when the last ones at a tournament could not agree about the prize money. Now her voice has to rest until the first of March, so you do the talking: 24 final tables between November and February, in 22 small halls, with 15 people who all bargain in their own way.

Who has not played it yet should stop here and not open `site/tales/handshake.js`: the end of the story stands there.

## What is new to do
Everywhere else in the school you try to win chips. Here you already have them, and the question is what they are worth in money.

1. **What is it worth?** Before anybody talks you say it with a slider, one time. Loni's slip then shows the right number and how one counts it.
2. **What are they doing?** One is in a hurry, one says nothing, one shows you a strip of paper with 7 lines. You find the answer to it. The right one brings them closer to your number, a wrong one costs you one of your 3 numbers.
3. **Your number.** You name it. When they like it, you have to stand by it. When it is too much, they come a little closer, or they do not answer at all.
4. **Or you play.** From the point where the clock was stopped, with the same people, chips and blinds, for the real prizes. As long as nobody sits there who only wants to play, the clock can be stopped once more.

Every table has 3 marks: you knew what your chips were worth, you saw what they were doing, you gave nothing away. Playing on counts for the third one, too, where it is at least as good as any deal. That it was a good decision does not depend on how the cards fell.

Not every table is about money: a pig that cannot be cut in half (one cuts, the other one chooses), a piano for which somebody names a price, 10 of 100 that 2 people swap before it begins, a cup, a rest that is left in the middle for the winner.

## How the money is counted
- **What chips are worth** (`worth`): everybody has as good a chance to be 1st as they have a part of the chips. When somebody is 1st, the same goes for the rest. That is the way that players call ICM. `tools/test-handshake.js money` counts it a second time by going through every order in which people can finish, and a third time by drawing lots.
- **The quick way** (`quick`): first what is certain for everybody, then the rest by the chips. Between 2 people it is exactly right. With more of them it gives a big pile too much and a small one too little, and the slips say so.
- **What they would pay** (`facts().most`): each of the others has a number in `d`, how much more or less than their chips are worth they insist on. What is over then is the most that you can get.
- **Playing on** (`on`): the average prize of somebody who follows the coach in 8 of 10 cases. Every table was played 1,000 times for it, with the same people, chips and blinds (`node tools/handshake.js 1000`). After a change to the people, the chips, the blinds or `bots.js` run it again and put the new numbers in. The page says how often it was measured (`times`).

## Where it comes from
All people, halls and words are made up. How people really bargain at a final table, in our own words:

- What the 2 usual ways of counting get wrong, and why position, skill and blinds are worth something, too: https://www.pokernews.com/strategy/getting-most-from-final-table-deals-shortcomings-icm-33576.htm
- When to talk and when to play: https://www.pokernews.com/strategy/the-4-big-questions-of-final-table-deal-making-33425.htm
- Who speaks first, who says nothing, who pretends not to care: https://cardplayer.com/poker-news/5674-the-art-of-the-chop-poker-negotiations
- One number for everybody and one more small thing at the end: https://www.pokernews.com/strategy/patrick-serda-explains-kassouf-chop-gives-tips-on-deals-27661.htm
- By the chips, by what they are worth, and something left for the winner: https://www.pokernews.com/strategy/to-chop-or-not-to-chop-explaining-standard-deal-making-metho-33148.htm
- Hard tricks and calm answers to them: https://www.pon.harvard.edu/daily/batna/10-hard-bargaining-tactics and https://www.amanet.org/articles/the-5-most-common-negotiation-tactics-and-how-to-counter-them/

## Hours
2.8 hours, every table once: about 3 minutes for a talk and 2 to 15 for playing on. Where somebody can choose, both count half. Whoever always shakes hands needs 1.8 hours, whoever always plays on 3.9. Counted with `node tools/tape-hours.js handshake`, which also says what it assumes.

## Files
- `site/js/handshake.js`: the rules, without a page: what chips are worth, how somebody answers a number, the 3 marks, the table for playing on.
- `site/tales/handshake.js`: the words, the chips and the prizes. The comment at the top explains every field.
- `site/js/purse.js`: the pages `#handshake`, `#handshake-12`, `#handshake-12-table` and `#handshake-end`, the slip, the slider, the envelopes, the pencil. The table itself is the one of `tables.js`.
- `site/purse.css`: the look.
- The 22 halls have a sound in `air.js`, a table and a light in `looks.js` and walls in `hall.js`.

Progress lies next to that of the tapes: 181 to 204 for the tables, 205 for the end.

## To add or change a table
Write it into `tables`, in the order of the winter. The first answer to a question is always the right one, the page mixes them. Then:

```
node tools/handshake.js 1000 12      # what playing on brings at table 12: put the number into `on`
node tools/test-handshake.js         # the words, every number counted by another way, every path through every talk, every table played to its end (each part alone: texts, money, way, play)
node tools/t/handshake.js site       # the same on the page: every table with right and wrong answers, a deal and a game, the end (also with: phone, story, part=1/3, and ONLY=12 in front for one table)
```
