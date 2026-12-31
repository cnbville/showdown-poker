# The envelope

24 evenings at Wanda's kitchen table (`#envelopes`). This time you are the one with a plan. It is in your envelope, you have to win with it a few times in one evening, and the others take notes about you and guess what it is.

Who has not played it yet should stop here and not open `site/tales/envelopes.js`: the end of the story stands there.

## What is new to do
On Wanda's tapes you find out what somebody else is up to. Here it is the other way round:

- You carry out a plan on purpose, at the moment that fits, against people for whom it works.
- You hide it. Whoever does the same thing at every chance is seen through before it has worked.
- You look out for others who have an envelope, too, while you hide your own.

Every envelope holds another plan, from the blind thief to a bluff over 3 cards. Later there are 2 or 3 plans in one evening, people with habits that everybody knows, and evenings with few chips where every hand begins anew.

There are 3 seals on every envelope: the plan has worked, nobody knew it by then, and you go home with more chips than you brought. Where somebody else has an envelope, the third one is for finding out what is in it.

Between the evenings there is a riddle: the tin with the envelopes was gone for 18 years, and one of the 8 guests had it. 8 evenings say something about it. Before the last row opens, Wanda asks who it was.

It opens after 3 of Wanda's 60 tapes. 3 evenings lie next to each other, and the next 3 open when 2 of them have worked.

## How the table finds out
The guests use the same counting that the notebook does for you (`Schemes.watch` and `suspects`), turned around: how often could you have done something, how often did you do it, and how often does a good player do it at a table of that size (`USUAL` in `thursday.js`, set by hand after counting; `node tools/thursday-rates.js usual` counts it again). Whoever is quick speaks early and is often wrong, whoever is careful waits until it is clear (`EYES`). Each of them has one guess, and one of them speaks at a time. After a right guess everybody plays against the plan, but it still counts when it works.

Nobody looks at closed cards. The notes only hold what everybody has seen. Wanda knows your cards, because she answers whether this is the moment, but not those of the others. `node tools/test-thursday.js closed` puts other cards in the place of the closed ones and looks whether the same comes out.

The coach is on your side: what belongs to the plan is not called a mistake that evening, and it does not count in the statistics or in the file about you.

## How hard it is
Measured with `node tools/thursday-rates.js 80`, by somebody who takes 8 of 10 chances: the plan works in 40 to 100 of 100 evenings, in the middle in 67. 2 seals are there in 24 to 70 of 100, all 3 in 21 to 75. Whoever takes every chance is seen through more often, that is the point of it.

## Hours
4.8 hours, every evening played once: 5 to 21 minutes, 28 hands on average. Counted with `node tools/tape-hours.js envelopes`, which also says what it assumes. Playing an evening again for the missing seals is not in it.

## Files
- `site/js/thursday.js`: the rules, without a page: the guests, the 24 evenings (`NIGHTS`), what the others write down, who guesses when, the seals, what opens when.
- `site/tales/envelopes.js`: the words. The comment at the top explains every field.
- `site/js/kitchen.js`: the pages `#envelopes`, `#envelope-5`, `#envelope-5-table`, `#envelope-end`, `#envelope-tin`. The table is the one of the school (`tables.js`, kind `envelope`).
- `site/thursday.css`: the look.
- `Schemes.moment` says which moves would count for a plan right now, `Schemes.deeds` what has counted in a hand.

Progress lies next to that of the tapes: 111 to 134 for the envelopes, 135 for the riddle.

## To add an evening
Try it first, before it has words: `node tools/thursday-rates.js 80 try=steal:3:40:Isidor+Kuno+Milan habit=Milan:once` is an evening where stealing has to work 3 times in 40 hands. A good one works in more than 40 of 100 evenings, gives everybody a reason to guess, and needs the people who are at the table. Then add it to `NIGHTS`, write its words, and run the tests.

## Tests
```
node tools/test-thursday.js        # the words, the way through the tin, whole evenings, closed cards (each part alone: texts, way, evenings 6 1/3, closed)
node tools/t/thursday.js site      # the same on the page: the tin, all 24 evenings played with the buttons of the table, the riddle, damaged saves (also with: phone, story, part=1/3)
node tools/thursday-rates.js 80    # how hard every evening is, and how often the others see through it
```
