# Floor!

One night as the person in the black jacket (`#floor`). At a tournament people argue about chips and rules, and when they do, they shout "Floor!". Then somebody comes, looks, asks, and decides. Here that is you: 36 calls between 7 in the evening and midnight, on New Year's Eve in the old baths of Bad Glück.

Who has not played it yet should stop here and not open `site/tales/floor.js`: the end of the story stands there.

## What is new to do
Everywhere else in the school you play or watch somebody play. Here you never hold a card:

- You look at a table, listen to 2 or 3 people who all want something else, and may ask 2 of the questions that are there. Not every answer helps.
- You find the rule in the book in your pocket (45 entries in 7 chapters), and decide. One time.
- You decide in different ways: choose, tap a seat, lay down an amount in chips, draw a card, find the chip that does not look like the others.
- The rules begin with one chip that is too big and end with 2 of them at once: small all-ins that add up, an all-in that came too early on the last card of the year.

The right thing always counts. Whoever decides wrong hears Aldona's bell and reads why, and the night goes on in the same way for everybody. So nobody gets stuck, and nobody plays on with a wrong rule in their head.

Between the calls there is a second story. Some of the mistakes of this night always fall to the same side, and at the count there is one chip too many. The last page asks who and when.

## The rules
They are those of the Tournament Directors Association, version of 2026, in our own words. The number beside an entry is the number of the rule there. Where a rule leaves the decision to the person in the jacket (how long somebody may think, how hard a punishment is), the text says so. Read for it:

- The rules themselves: https://www.pokertda.com/view-poker-tda-rules/
- What changed in 2026: https://www.poker.org/latest-news/everything-the-tda-summit-changed-and-the-one-new-rule-i-hate-aLtSh7f8twxm/, https://alinenkarl.net/en/blog/2026/01-tda-summit-xii-2026, https://note.com/taiga_pkr/n/nae149680f694?hl=en
- Tricks at the edge of the rules, for the second story: https://www.pokernews.com/news/2019/09/top-five-angle-shots-of-all-time-35310.htm

Nobody in the story has a real person behind them. The rules change every 2 years: when a new version comes out, look at every entry of the book again, and at the calls whose `law` names it.

## Hours
1.7 hours, every call decided once: 2 to 4 minutes for a call, 6 for the end. Counted with `node tools/tape-hours.js floor`, which also says what it assumes.

## Files
- `site/js/floor.js`: the rules of the game, without a page: what opens when, the 2 questions, right and wrong, the end.
- `site/tales/floor.js`: the words, the tables and the answers. The comment at the top explains every field.
- `site/js/jacket.js`: the pages `#floor`, `#floor-12`, `#floor-end`, the drawn table, the chips, the bell and the gong.
- `site/floor.css`: the look.

Progress lies next to that of the tapes: 141 to 176 for the calls, 139 for the end.

## To add or change a call
Write it into `calls`, in the order of the night. Then `node tools/test-floor.js`: it looks whether everybody sits where they should at that time, whether whoever has acted was before the one whose turn it is (put the big blind and the seat whose turn it is into `BB` and `TURN`), whether no card is there twice, and it counts every amount and every winner again. A new amount needs a line of its own in `sums`, so that nobody has to believe a number.

## Tests
```
node tools/test-floor.js       # the words, the tables, every amount and winner once more, the way through the night (each part alone: texts, tables, sums, way)
node tools/t/floor.js site     # the same on the page: all 36 calls with right and wrong answers, the book, the end, damaged saves (also with: phone, story, part=1/2)
```
