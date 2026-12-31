# Wanda's tapes

60 recorded evenings, each with a letter. For 35 years Wanda Krol watched the screens below a casino that no longer exists. People still write to her: somebody at their table always wins, or always loses, or does something odd. You read the letter, watch the tape, say who is up to what, and then you take a chair at that table.

## What a tape asks
1. **The letter.** It names somebody or nobody, and it may be wrong. Wanda has 3 rules: believe your eyes and not the letter, count, and nobody is guilty of luck.
2. **The tape.** 7 to 9 hands out of a whole evening, and one row for everybody with a sign for every hand of that evening. You mark the hands that tell you something.
3. **The question.** Who, and what? Sometimes 2 people, sometimes 2 halves, sometimes nobody. A wrong answer is crossed out, and Wanda says what the evening says about it: "I counted. 1 of 6 times."
4. **Your chair.** 3 hands in somebody's chair, each from the middle. In some of them it changes the best move that you know the scheme, in others it does not. The first decision counts.
5. **The ending.** What came of it, by whoever wrote.

3 stars: right at the first try, the evidence marked without a hint, 2 of 3 first decisions right. 6 solved tapes open the next box. The last tape is empty: 24 hands against Wanda. It opens after 50 solved ones.

Every one of the 52 schemes (`docs/schemes.md`) is the answer at least once. On 4 tapes nobody is up to anything.

Behind the 60 tapes waits a longer case, with other questions: `docs/week.md`.

## Files
- `content/_tapes.js`: the words, written by hand. The comment at the top explains every field and the rules for the words.
- `content/_tapes.json`: the hands, found by `tools/tapes.js`. They stay as they are when the computer players change.
- `tools/build-tapes.js` puts both together in `site/content/tapes.js` (part of `npm run build`).
- `site/js/tapes.js`: the rules, without a page. `site/js/wanda.js`: the pages `#tapes`, `#tape-7` and `#chair-7`. `site/tapes.css`: the look.

## A new tape
1. Write a line in `content/_tapes.js`: who sits there and how they play, who is up to what, whose chair you get. The letter comes last.
2. `node tools/tapes.js cut 61` plays 500 evenings with these people and keeps the clearest one. It takes the hands that tell something, and some that don't.
3. `node tools/tapes.js chair 61` looks for the 3 hands of the chair. When none of them depends on the scheme, somebody else has the better chair: who gets raised back sits before the person, not after.
4. `node tools/tapes.js print 61` shows it all. Now write the letter. What it says about the evening has to be on the tape, and what it believes may be wrong.
5. `npm run build`, then the tests below.

After a change to the coach, `node tools/tapes.js label` looks at all the hands for the chair again and names those that are not worth it any more.

## Tests
```
node tools/test-tapes.js texts     # every tape is complete, the words are plain, nothing gives the answer away
node tools/test-tapes.js hands     # every hand plays out as recorded, every tape can be solved, every wrong answer gets a reason
node tools/test-tapes.js chairs    # it is your turn, the scheme matters where the tape says so, nobody looks at closed cards
node tools/t/tapes.js site         # the pages, on the desk. With phone at the end on a phone, part=1/2 does half of the tapes
node tools/tape-hours.js           # how long all of it lasts for somebody who sees every tape once: 7.7 hours on 2026-12-31
```
