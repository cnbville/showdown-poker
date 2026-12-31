# How to write a place

> **This talks about the story.** Whoever wants to play it should stop here.

A place is one card of the torn deck: about 11 evenings that are written one by one, 5 new people, and a match against the keeper. The plan of all 52 is in `docs/world.md`. The rules are in `site/js/places.js` (places) and `site/js/nights.js` (evenings and tasks), the comments there are the reference. The easiest start is to copy the place that is most like yours: `mill.js` (knockouts), `post.js` (run), `foxglove.js` and `redbarn.js` (season), `claypit.js` (long night).

## What a place has to be

1. **Met for the first time.** Every evening has its own idea: a story that goes on, and a rule, a guest, a question or a task that no other evening of the place has. If 2 evenings could change places, one of them is too weak.
2. **About one skill.** The keeper learned it from Alma, the people at the table reward it, the tasks ask for it, and in the best case the story is about the same thing. Clay Pit: "bet good hands for more than feels right", and Teo who does not dare to ask for help. Red Barn: "wait until they run into you", and everybody waits, for a foal and for a boy.
3. **Worth telling.** Something is at stake for the people here, not for the player. It turns around once in the middle, it is over at the end, and the last page makes somebody smile. Warm, dry humor. No villains, except in gray. No crime, no blood, nothing about sex, drugs or politics. Nobody dies during the story.
4. **A piece of the big story.** One thing about Alma or Hart comes out, and it has to be true or a lie that can be found out. Read "What has been said already" in `docs/world.md` first, and write down there what your place has said. Never say that Alma is the conductor, that Joy cheated, or that Hart is Joy's son. The player may guess it.

## The numbers

- 10 to 12 evenings and a match. 3,000 words or more. At least 2 evenings with a question before you sit down (`c`), at least 1 guest or strangers, at least 5 different kinds of tasks, and at least 5 evenings with a rule.
- An evening has 18 to 26 hands, a knockout game takes as long as it takes. An exam has 12 to 16 hands.
- 2 or 3 things happen during the evening (`ev`), one after the other, before the last hand.
- `after`: how many cards somebody needs before the train stops there. The home town gives 7. Clubs 1 to 6, diamonds 3 to 14, hearts 8 to 24, spades 18 to 40. Easy places early.

## The texts

- Short plain sentences. American English. Present tense. "You" for the player, never a gender for the player.
- Digits for every number from 2 up ("2 pair", "3 hands", "the 7th letter"), "one" for 1. The test refuses the words two to thousand.
- Round quotation marks “ ” and a straight apostrophe. No dashes between thoughts. No big words (epic, legendary, amazing). No statistics that are not measured.
- Paragraphs are separated by a line break inside the text. `a` has 60 to 110 words, `w` and `l` 30 to 60, an event 15 to 45, a title at most 35 letters.
- **The story goes on either way.** `w` is told when the evening went well, `l` when it did not. Whatever has to be known later must be in `a`, in `ev`, or in both. In a season `w` means that you beat the opponent of the evening, elsewhere it means that you did what the evening asks for (`must`).
- No poker word that the lessons do not explain. Say what a hand is, not its nickname.
- What people say at the table never tells the player what to do in this hand.
- `{mark?This|That}` depends on an answer from before (`mk` in an answer) or on a card (`{9c?...|...}`). Start a mark with the id of your place.

## The people

- 5 in `people`, the keeper last, in `who` in the order in which you meet them. Somebody who comes for one evening goes into `guests`, written in the same way.
- Ids are first names in small letters, and nobody has the name of somebody else. Taken so far: the home town joy sam nico edda gus walt rita otis lou magnus frank priya ivy cleo omar yuki marta vera theo zoe lasse hart nell, the clubs hedwig ole milan nadja teo rolf enno caspar philippa mathilde henny tilda jost pim agnes bram wendel dorothea lotte fergus ottilie anton liv baldwin cora juno abel mo ria, the strangers ada bruno carla dev elif finn greta hugo ines jonas kira luca mona nils olga pavel rosa sami tara viktor, only mentioned albert karl agata renate friedrich bella tannen, and the names of all keepers in `docs/world.md`. The test finds doubles.
- `he`: she, he or they. `style`: station (calls too much), rock (waits), lag (bets too much), tag (plays well). `mind: 1` makes somebody think about what you could have, only for tag and lag. At most 3 of 5 with the same style.
- `own`: how much more or less than usual, 1 is normal: `bold` bets and bluffs (.5 to 1.5), `glue` calls (.7 to 1.6), `sly` waits with good hands (.5 to 1.8), `big` size of the bets (.8 to 1.3), `blind` defends the blinds. `temper` 0 to .8: how fast somebody gets upset.
- `ploys`: a scheme from `site/js/schemes.js`, for example `{ scale: .95 }`. At most 2.
- `sign`: something that everybody sees or hears before a bluff (`on: "air"`) or a good hand (`on: "good"`), see Bram in `mill.js`. One person in every 2nd place at most.
- `habit` and `beat` have to be true: what the numbers above make this person do, and what wins chips against it.
- `first` is what somebody says when you meet them, `up` when you have won a lot from them, `down` when you have lost a lot, `seen` when they have seen you bluff, `ok` when they like you.
- `face`: skin, hair [color, cut], top [color, kind], back (one color for the whole place). Cuts: short messy part slick crop bald crown back beanie cap buzz tied bob long tail straight curls fringe big knot. Kinds: tee shirt hood jacket roll open knit cardigan high bow vee blazer check braces. Extras: beard full thin tash goatee, glasses round square half dark, hat (color), phones, earring (color), brow up down, mouth flat smile grin, age 1 2, jaw round long wide, lips (color), cheeks, stubble, streak, tired, chain. Beanie and cap need a hat. Mix skin colors, ages and faces, and give nobody a look that fits a cliché.

## The shapes

`season` duel standings, 10 evenings, the last one counts double. `cups` standings by place. `run` you keep your chips, every evening has a `must` of the kind stack, net or top. `long` everybody keeps their chips, an evening is an hour. `ladder` one opponent after the other, every evening has a `must`. `exam` hands that are written beforehand (`rule.deals`, `rule.even`), the `must` is of the kind clean. `job` a sum by a certain day (`need`, `step`, `purse`, `mul` at the answers). `mystery` a clue every evening (`clue: [the good one, the other one]`), `liar`, `ask`, `gate`, `wrong`. `pairs` you have a partner (`rule.mate`), the `must` is of the kind team. `festival` like a run, an evening is a day.

In a season and in knockouts everybody of the 5 sits there every evening, because it counts for the standings. Elsewhere `who` can be anybody: ids, or strangers by kind: "+callers", "+rocks", "+wild", "+solid", "+mix", "+good", "+minds".

## What a place has to pass

1. `node tools/test-places.js texts` and `node tools/test-places.js whole 2 <id>`: all good.
2. `node tools/places.js <id> 24 .3`, then `.6` and `.85`. Without going back to the middle: 35 to 55% for .3, 58 to 78% for .6, 80 to 97% for .85. Matches won at .6: 45 to 70%. At .6 no `must` under 35% or over 90%, no task under 12% or over 85%, and the tasks differ in difficulty.
3. `node tools/hours.js`: 2 hours and more of new content.
4. `node tools/t/journey.js site <id>`: opens all its pages in both looks, on a computer and on a phone, and looks for texts that do not fit.
5. Read the whole place aloud once more. Whatever sounds like a machine goes.

Hand over with one line per place: the card, words, evenings, the 3 percentages, hours, and what it adds to the big story.
