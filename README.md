# Showdown School

A poker game and a poker school for a group of friends. The game is a story: a career in six rooms with people who remember you, 95 written nights, a night train, a deck of cards that somebody tore apart, and a journey along the line, with five new people and evenings of their own at every stop. The train stops at the places where the cards have gone: 46 places, and 44 of them write to you later and ask you to come once more. 35 more stops have no card, only a story and a game of their own. Whoever trusts you at home asks you for a favor, and when all 4 cards of a rank are yours, their people meet in the dining car for one night. That makes 1,272 written evenings and 482 more people. Whoever has all 52 cards gets to the last evening. The school has 15 courses with short lessons, exams, drills and calculators. Every table has a coach who grades every move. Everything runs without internet, and there is no real money anywhere.

## Get the Mac app

**[Download Showdown School](https://github.com/cnbville/showdown-poker/releases/latest/download/Showdown-School.dmg)** (macOS 13 or newer, Apple silicon and Intel)

1. Open the file and drag Showdown School into Applications.
2. Open it. Apple has not checked this app, so macOS stops it the first time. Go to System Settings > Privacy & Security, scroll down and press **Open Anyway**. This is needed only once.

You only do this one time. From then on the app updates itself.

## Updates

Every push to `main` becomes a new version. GitHub tests it, builds it, tries it on a Mac and releases it, which takes about 20 minutes, longer when GitHub has no computer free. The installed apps look for a new version when they start, when you come back to their window, and every 15 minutes while they are open. When nobody is in the middle of something, the new version is simply there. Otherwise an **Update** button shows up at the top, and the switch comes with the next page. Progress stays.

- **A fix is out, but not on your Mac yet?** Showdown School > Check for Updates…
- **A push went wrong?** Revert it with another push. Apps only move forward, so the reverted state goes out as a new version.
- **Did it go out?** The [Actions](https://github.com/cnbville/showdown-poker/actions) page shows every step, and [Releases](https://github.com/cnbville/showdown-poker/releases) every version. If a test fails, nothing is released.
- **Who can change the app?** Everybody who can push here, because the apps run what is released here. So keep two-factor login on for every account with access.

`VERSION` holds the first two numbers of the version, and the third one counts by itself. How the app works inside, and how to use all this for another school, is in [mac/README.md](mac/README.md).

The online version of the school on claude.ai is a separate copy. It does not follow this repository by itself.

## What is where

It is a plain static site without a framework. Open `site/index.html` in a browser and it runs.

| Folder | What is in it |
| --- | --- |
| `site/` | The finished site |
| `site/tales/` | The story: every written night, what the conductor says, the cards of the torn deck. Plain data, no code. `docs/world.md` says how it all hangs together. It gives the ending away |
| `content/` | The lessons as JSON, one file per course, plus the glossary (`_glossary.json`), the order of the courses (`_syllabus.json`), the told hands (`_watch.js`), Wanda's tapes (`_tapes.js` the words, `_tapes.json` the hands) and the last week (`_week.js`, `_week.json`) |
| `engine/` | Hand values, odds and opening charts, copied into `site/js/` by the build |
| `tools/` | The format of the lessons (`SPEC.md`), the checker, the build step and the tests |
| `cards/` | The Mercury deck that the school plays with, and how the pages draw it ([cards/README.md](cards/README.md)) |
| `mac/` | The Mac app |
| `backroom/` | The back room: one table in 3D with one person across from you. Only in the Mac app |

### In `site/js/`

| File | What it does |
| --- | --- |
| `poker.js`, `others.js` | Hand values, odds and opening charts; hand values for Omaha, hi-lo, short deck and lowball. Change them in `engine/` |
| `ui.js`, `store.js` | Cards (`site/cards.css` has their look), icons, messages; progress, plan and notebook |
| `ranks.js` | The ten hands: the list that opens beside every page, the exercises of the first lesson and their drill |
| `lesson.js`, `drills.js`, `widgets.js`, `play.js` | Lessons, drills and exams, calculators, the practice table against one player |
| `table.js`, `bots.js`, `coach.js` | The rules for two to six players, the computer players, the grade and the reason for each move, and the move that would have been better |
| `mind.js`, `pairs.js` | Players who think: what everybody can hold after all the moves, and what follows from it; how often each starting hand beats each other one (made by `tools/pairs.js`) |
| `omaha.js`, `omaha-bots.js`, `omaha-coach.js` | The table with 4 cards: what a hand is worth on a board and in words; the players there; the coach, who plays every move out before saying anything |
| `hard.js`, `trainer.js` | Difficult hands: the 11 situations and the 7 of the Omaha table, the search for a hand and the price of every move; the page around them |
| `habits.js`, `dossier.js` | The file about the player: 24 habits, the facts of a decision and the sums over days; the hands on the device, the pages, the word at the table and "Your hands again" |
| `told.js`, `widgets-read.js` | A hand that a lesson tells: its table, every move so far and what everybody can hold after it. The tools of the Expert courses that show it: what they hold, every next card, every size of a bet, your answer to a raise, a plan for the chips |
| `holds.js` | The same beside a hand of your own that is played back: what each of the others could hold, move by move, and what you could hold for the ones who think |
| `talk.js` | What the computer players say now and then, and how long they think. Both never depend on cards that are still closed |
| `words.js` | What each of them says in words of their own: when they win a hand from you, when they lose one, and between two hands. Nobody repeats a line in one evening (`tools/test-words.js`). A new person gets 4 lines here |
| `oval.js`, `tables.js`, `tour.js`, `lobby.js` | The drawn table (with `faces: true` everybody has a portrait on the plate, seen from 1200 px width and 700 px height on, never in the dark; it smiles, sweats and looks at whoever has to act, and only knows what everybody has seen), the games with report and replay, the walk around the table for somebody new, the Play page |
| `feel.js`, `sounds.js` | What moves and what can be heard at the tables: thrown cards, chips on their way, a sound for every move. It compares each drawing of the table with the one before and never holds anything up. The sounds in one small file (made by `tools/sounds.py` from those of the back room) |
| `air.js` | What can be heard at a place while nobody moves, only in the Mac app: one line for every place, such as `"~howl .85, fire .75, creak 22-70 .45"` for the hut. It is quiet, steps back for every voice, holds its breath when everybody is all in, and has a loudness of its own beside the sound. How to add a place or a sound: `air/README.md` |
| `looks.js` | What the table of a place looks like: one line for every place and room, such as `"wood #573722 #38241a #7c5a38 #fdc088"` for the hut: the material, its color, the wood around it, the thin line on it, the light of the lamp. A word at the end says what the light does there (`fire`, `water`, `rails` ...). `site/looks.css` draws the materials and the lights. A car, a train or thunder can be seen at the moment when `air.js` lets it be heard. The place comes from `air.js` (`Air.at()`), so whatever has the sounds of a place has its table, too. Lessons, tapes and reviews keep the green felt, and so does everybody who wants it (`#settings`). A new place needs a line here and one in `air.js` |
| `hall.js` | How a place answers: chips, cards and voices sound short in the hut, long in the hall of marble, and with an echo in the quarry. A kind of room is 4 numbers (how long, how loud, how bright, how far the nearest wall is), and the walls are calculated from them, so there is no file. One word for every place. The sounds of the place itself and the music do not go through it. A new place needs a word here, too |
| `stings.js` | The music of the big moments, 5 short pieces: an evening won, an evening not won, a card of the torn deck, a lesson passed, a goal. `tools/stings.py` plays every tone of them, `feel.js` says when (`sting`, `moment`). A result counts only when a table stood on the same page right before it. Whoever wants to speak waits until the piece has had its say |
| `radio.js` | Music at the tables, only in the Mac app and only for whoever switches it on: the beats of the back room, every one once before the first comes back. It goes on at the next table where it stopped, steps back for a voice, and plays behind a door when everybody is all in |
| `people.js`, `missions.js`, `perks.js` | The 21 people of the career and those who come and go: habits, faces, words; what they ask of you; the 14 things from the night train |
| `nights.js` | What a written night is made of: rules of its own, tasks, things that happen in the middle of it, questions that are remembered. The texts are in `site/tales/` |
| `career.js`, `street.js`, `story.js` | The career: seasons, standings, money, matches against the hosts. Its pages. The pages of the written nights and of the torn deck |
| `train.js`, `station.js` | The night train: 28 stops, each with a goal. Its pages and the conversations with the conductor |
| `places.js`, `journey.js` | The journey: a place for every card of the torn deck, in 16 shapes, from a season to an exam. Its pages: the line on the map, a place, its people, an evening. Each place is one file in `site/tales/`. How to write one: `docs/places.md` |
| `schemes.js`, `casebook.js` | The 52 schemes that people at the tables follow, from the blind thief to two who play together; the notebook at the table that finds them, and the book of schemes. Where they come from and how to add one: `docs/schemes.md` |
| `tapes.js`, `wanda.js` | Wanda's tapes: 60 recorded evenings, the questions about them and the 3 hands in a chair of your own; their pages. How a tape is made: `docs/tapes.md` |
| `week.js`, `esplanade.js` | The last week: one case in 7 nights with 28 tapes, a wall and a table by the lake; its pages. `docs/week.md` |
| `thursday.js`, `kitchen.js` | The envelope: 24 evenings with a secret plan of your own, while the table takes notes and guesses; its pages. The words are in `site/tales/envelopes.js`. `docs/thursday.md` |
| `floor.js`, `jacket.js` | Floor!: one night as the person who settles every argument at a tournament, 36 calls and a book of rules; its pages. The words are in `site/tales/floor.js`. `docs/floor.md` |
| `handshake.js`, `purse.js` | The Handshake: 24 final tables where the prize money is divided by talking; its pages. The words are in `site/tales/handshake.js`. `docs/handshake.md` |
| `sketch.js`, `pencil.js` | The Sketchbook: 36 evenings with people whose hands do something of their own, and you find out when; its pages. The words are in `site/tales/sketchbook.js`, the hands that count and the drawings in `site/content/sketch-hands.js` and `sketch-art.js`. `docs/sketchbook.md` |
| `circuit.js` | The twelve tournaments; Today's special and the theme of Tonight's table, both picked by the date |
| `field.js`, `rungs.js`, `big.js` | The big tournament: 18, 60 or 120 people at many tables. Everybody in it and where they sit, the tasks of its 6 parts, and its page, its table and its end |
| `sight.js` | The opponents' cards after the hand: every bluff marked and counted, and your chance at each of your decisions against their real cards |
| `class.js`, `live.js` | Shared hands, votes and the weekly challenge; the table with friends (online version only) |
| `ask.js`, `voice.js`, `watch.js`, `listen.js`, `vocab.js` | Questions to the coach, the voice, told hands, lessons read out loud, the word drill |
| `plan.js`, `news.js`, `search.js`, `deck.js`, `skill.js` | Weekly plan, game nights and tournament clock; the row "New in the school"; search; 52 goals; luck or skill |
| `check.js`, `climb.js`, `mycharts.js`, `sprint.js`, `choice.js`, `widgets-*.js` | Check a hand, The climb, the opening charts that fill in, the 60-second sprint, rule cards for eleven games, the tools of single lessons |
| `replies.js` | The charts after a raise, after an all-in and with few chips (`#replies`): 35 situations, each with 6 kinds of people and 4 or 5 numbers of chips, 960 charts in all. None of them is written down. The coach answers for all 169 hands, so a chart says what the coach says at a table. Rounds of 10 decisions; 6 right ones in a row make a chart solid |
| `solve.js`, `faceup.js` | Plans for the last card (`#faceup`): a small solver that finds the plan nobody can take anything from and the best answer to any other one, and 42 situations in 5 chapters where you make such plans yourself |
| `settings.js` | Everything that can be switched, on one page (`#settings`, in the app also ⌘ and a comma). The switches of a table come from `tables.js` (`CHOICE`), those for sound and movement from `feel.js`: a new one is added there and then shown in both places. While the page is open the kitchen can be heard, to compare |
| `title.js` | The title screen: one table under a lamp, and somebody who waits for you there. What you point at is what it shows. Whoever wants to begin with it chooses so under Settings, `#title` always leads there |
| `pad.js` | A game controller for the whole school: the stick walks from button to button (`Pad.next` finds the nearest one that way), and at a table and in the back room the round buttons are the moves. It only clicks and presses keys that are there already, so a new page needs nothing. A new button of a move at a table needs its sign in `pad.css`. Nothing of it runs without a controller |
| `update.js`, `desk.js` | What the page shows about updates in the Mac app; installing the online school from the Claude app |
| `backroom.js` | The door to the back room: the card on the Play page and the window it opens in |
| `app.js` | Pages, navigation, Home, Courses, Library, You |

### How a page lies on a big screen

On a computer nobody wants a phone in the middle of the screen. From 1200 pixels on every page lies on its side: a column on the left with the way back, the title and the menu, and a stage over the rest of the window. Everything about it is in `site/wide.css`, the last style sheet. Below 1200 pixels nothing in there counts, and a page is one column.

A page gets this by itself when it is drawn through `Page.room` or `Page.plain` (`app.js`). They put what stands at the top (the way back, the title, the chips that lead to other pages) into the box `.side` and the rest into `.stage`. On a small window both boxes do nothing. A table has no such column, there everything is for the table.

- What a page shows belongs into columns, not one below the other: a new page gets its rule in `wide.css`, for 1200 pixels, and for 1700 when there is room for one more.
- In a lesson a passage and what it talks about are the two pages of a book. `spreads` in `lesson.js` sorts them.
- A question with a picture (`.qa.pic`) has the picture on the left, the words and the answers on the right.
- What stands beside a table is in two halves (`.wing`). They lie next to each other on a big monitor and one below the other on a MacBook.
- The table is measured by its own width (`cqw`), so cards, chips and names grow with it.
- The list of all hands (`ranks.js`) lies beside every page and takes 436 pixels of it. Up to 1900 pixels the column on the left makes room for it until the list is closed. A size in `vw` does not know that the list is open, so look at a new page with it, too (`tools/t/beside.js`).

`node tools/t/wide.js site` walks through every page and says which one still stands in a narrow column. It runs with every `npm test`.

### How the games end

| Table | Rule |
| --- | --- |
| Home game, Mixed table, Tough table, Mystery table, Tonight's table, The climb | 200 chips each. Whoever has none left leaves, the student too, and each time the blinds double. The last one with chips wins. An evening in The climb also has a last hand |
| A night of the career | 15 hands with 200 chips each, and no new chips for anybody. The one of you two who has won more chips beats the other, whatever the rest of the table does. A written night can have rules of its own (`nights.js`) |
| A match against a host | The rules are different with each of the five (`DUELS` in `career.js`) |
| A stop of the night train | As soon as the goal is reached or can no longer be reached |
| Tournament | Twelve of them in `circuit.js`, all open, each with its own players, chips, speed of the blinds and paid places, some with a twist: an ante from the first hand, 10 points for every knockout, secret styles, or Vera. Today's special is put together from the date |
| The big tournament | 3, 10 or 20 tables of 6. Nobody gets new chips, tables break up when chairs are free, and one person has all the chips at the end. The first 3, 9 or 15 share 10 points for every person who came |
| Difficult hands | Every hand is a table of its own with 200 chips each, and the student sits down in the middle of it. Only decisions count, not chips. "Same again" does not count |
| Practice table | A match of 20 hands with 100 chips each |
| Weekly challenge | Ten hands. Everybody starts each of them with 200 chips, because friends compare their decisions |
| Table with friends | A computer player without chips leaves for good. A friend can take 200 new chips, and what they lost still counts |

### The career

`career.js` holds the rules and knows no page, so `tools/career-rates.js` can play whole careers without one. A season is ten nights (the first one five) with the same five people, and everybody meets everybody twice. All three matches of a night are played at the same table, so nothing in the standings is made up. A won match is worth 2 points, the last night counts double, and whoever plays well gets 1 more: from `CLEAN` percent like the coach on. First place opens the next door. Second place, or `VOUCH` people who speak up for you, gets you a match against the host for it. Last place goes down a room.

The first season in every room is written: `site/tales/` has ten nights for it (the kitchen five), each with a story, a rule and a task. What was missed comes back in a later season. The nights after that are drawn. **Only what is written counts as content**: `node tools/hours.js` adds up how long it takes to meet everything once, and says what it assumes.

The numbers were measured like this, by somebody who decides like the coach in 30, 60 and 85 of 100 cases:

```
node tools/nights.js bar:6 60 .8                # one written night, 60 times: how often is the task done? 30 to 85 of 100 is the aim
node tools/career-rates.js seasons 10 1 .6      # ten seasons in room 1: the places, the money, who plays the host
node tools/career-rates.js duel 100 3 .6        # matches against the host of room 3
node tools/career-rates.js stops 100 .8         # every stop of the night train: the page says "about 6 out of 10 make it"
node tools/career-rates.js careers 10 .6        # from the first night to the last table
```

To write a night, copy one in `site/tales/home.js`. What a night can be made of is explained at the top of `nights.js`. Then `node tools/test-career.js texts`, and `node tools/nights.js` for how hard it is. Never change the id of a room, a person, a mission, a stop, a card or a conversation, and never put a night in front of others that are out already: the progress of everybody hangs on them.

### The journey

A place is about 11 written evenings, 5 people and a match for the card. You arrive with 3 wooden coins. An evening that goes wrong costs one, a task brings one, and without coins you go back to the middle of the place. `places.js` holds the rules, the file of the place holds everything else, also when its evenings are hands that were written beforehand. How hard a place is and how far people get:

```
node tools/places.js mill 24 .6                 # the whole place, 24 times: how often is each evening reached, how often does somebody have to go back, how often is the match won
node tools/spread.js mill                       # every evening by itself, by 3 kinds of players: how far do they get? For finding the right number
node tools/hours.js 3 .6                        # how long it takes to meet everything once
```

### Who sits down

The weekly challenge, The climb and the table with friends have fixed players (`Bots.lineup`). Everywhere else they are drawn anew for every game from the odds of that table (`Bots.field`), so one game can have three careful players and the next none. Some players get upset for a few hands after a big loss, some switch to a second style now and then and back (`Bots.moods`, between two hands). `seat.style` is always the style they play right now, so the coach and the cards switch read the real player; `seat.base` is the one they sat down with. Everybody also remembers what they saw of a person in the last 30 hands (`Bots.remember`, called when a hand ends): bluffs and good hands that were shown, pots taken without a showdown, folds against a bet, raises before the flop. `Bots.image` turns that into a few numbers, and the habits of the players and the coach's count both use them, so the coach knows when a bluff has a better chance. How much a kind of player cares is in `EAR`. The weekly challenge has no memory (`T.plain`), so that it stays the same for all friends. At the table with friends the memory stays on the dealer's device. The practice table against one player has none either.

The first levels have to push back. A table that only calls and waits feels dead: everybody folds, and a good hand earns nothing. Three things take care of that. `fire` in a field is the least number of players who bet a lot. `fed` in `Bots.image` says how much people have had enough of somebody who takes pot after pot without showing a card, or raises all the time: they call more and raise back (`HEAT`). And `eyes` (`T.eyes`, set by the level) is how closely a table looks at the good hands a person showed. At the first levels they hardly look, so they do not all fold when the student bets. A caller's raise still means a strong hand, as the lessons say.

Every drawn player also has small habits on top of the style (`OWN`: bluffs more or less, hates to fold or folds soon, waits with strong hands, bets big or small). Over many players they even out, so the coach's numbers for a kind stay right. After some hands (`own.at`) the list of players names the habit that stands out, and only from then on does the coach count with it (`Bots.read`). Raises come in different sizes (`OPEN`), drawn without a look at the cards, because nobody at a real table raises to the same number every time.

### Players who think

The habits in `bots.js` look at their own cards, the seat and the price. Players with `seat.mind` (`mind.js`) also ask what everybody can hold. For each player they keep a weight for each of the 1,326 pairs of cards, and every move makes some pairs more likely and others less: by the seat, the size of the bet, the shared cards, and what somebody showed in the last 30 hands. From that they count how often each hand of their own wins, how often a bet makes everybody fold, and how many bluffs they can mix in without being easy to call. They never look at a closed card, and `tools/test-mind.js` proves it: it swaps all closed cards and asks for the same move again.

So a bluff needs a story. With one pair on the river, such a player folds to a bet of the whole pot in 94 of 100 cases when the student has bet the flop and the turn too, and in 1 of 100 when the student has checked twice before. Whoever was caught bluffing three times gets called every time.

How many of them sit at a table is `minds` in the field of a level or a table. The first four levels, the Home game and the Mixed table have none.

A person who knows only the basics is the measure for them: `tools/basics.js` plays good starting hands by seat, bets good hands, folds the rest and never bluffs.

### What people are up to

Some people follow a scheme (`seat.ploys`): the same move again and again, a long plan, or a habit that gives them away. `schemes.js` bends the chances that their style gives them. After every hand it counts what everybody could see, and compares it with what is usual for somebody like them. The notebook (`casebook.js`) shows that next to the table, says when somebody stands out, and asks what it is. From the right answer on (`seat.out`) the coach counts with the scheme and names it. 21 of the schemes then become a task for your own play (`YOURS`, `deeds`): win with the same move yourself, without a hint and without a mistake. The people of the career keep their schemes and what you have found out about them, until they notice that you see through them and try another one. Strangers get another one every game. Measured in 96 evenings: 74 of 100 remarks point at the right scheme, and 57 of 100 schemes come out within the evening. The sources, the rules of the notes and how to add a scheme are in `docs/schemes.md`.

### Wanda's tapes

60 evenings that somebody recorded, each with a letter (`#tapes`). You watch 7 to 9 hands, mark the ones that tell you something, say who is up to what, and then you sit down at that table for 3 hands. Each of the 52 schemes is the answer at least once, 4 times it is nobody. The hands come from evenings that the computer players really played: `tools/tapes.js` picks the clearest one out of 500 and writes it down, so a tape stays as it is when the players change. Measured with `tools/tape-hours.js`: 6 to 9.5 minutes for a tape, 7.7 hours for all of them, everything met once.

### The last week

The long case behind the tapes (`#week`), open after 6 of them. A casino was lost at its own poker table, and you go through its last 7 nights: who sits where, since when, against whom, what somebody hears, how much it was. Every tape asks something else, one question after every night goes to the wall, and at the end you sit down with the man who won the house. 2.6 hours, everything met once. How it is made and tested: `docs/week.md`.

### The envelope

24 evenings at Wanda's kitchen table (`#envelopes`), open after 3 tapes. Now you are the one with a scheme: it stands in your envelope, and you have to win with it a few times in one evening. The others count what you do as the notebook counts what they do, and each of them has one guess (`Thursday.after`). A look over to Wanda says whether this is the moment, and a move that belongs to the plan is no mistake that evening (`trust` of the table). Some evenings somebody else has an envelope, too. 4.8 hours, every evening played once. How it works, how hard it is and how to add an evening: `docs/thursday.md`.

### Floor!

One night in the black jacket (`#floor`), open from the start. 54 people play a tournament, and whenever they argue about chips or rules, they shout for you: 36 calls, each with a drawn table, people who all want something else, time for 2 questions, a book with 45 rules, and one decision. The rules are those of real tournaments, version of 2026. Something about the evening is not right, and the last page asks what. 1.7 hours, every call decided once. How it is made, the sources and how to add a call: `docs/floor.md`.

### The Handshake

One winter beside Loni, who may not speak (`#handshake`), open from the start. At 24 final tables people stop the clock and bargain about the prize money, and you do the talking: what are my chips worth, what are they doing with me, which number do I say, or do we play on? Whoever plays on sits at a real table with the same people, chips and blinds. What chips are worth is counted, what playing on brings was measured in 1,000 games per table. 2.8 hours, every table once. How it is made, how the money is counted, the sources and how to add a table: `docs/handshake.md`.

### The Sketchbook

36 Thursdays in a café under the railway (`#sketchbook`), open from the start. An old man draws hands, and every evening somebody else sits at the table whose hands do something of their own: a crumb, a ring, a tune on the edge of the table. When do they do it, with nothing, with a good hand, in a big pot, or whenever they like? The dots on the sheet beside the table tell it. Then come 4 hands in which the best move depends on what the hands have just said, and the coach counts with it, too. In the last chapter somebody looks at your hands. A gesture comes from the cards of the one who makes it, after the move is made, and no move at the table depends on it. 5.8 hours, every evening once. How it is made, what was measured, the sources and how to add a sheet: `docs/sketchbook.md`.

### How the coach judges a bluff

The coach has no rule such as "fold this hand after a raise". It counts how often everybody would fold, from the habits of the players at this table, the hands they can still have, the student's own cards and what the others saw of the student lately. Before the flop that is `giveUp` in `coach.js`, after it `pushed`. A raise is worth what lies in the middle as often as everybody folds, less what it loses on average when somebody stays: `COST`, measured on thousands of played hands per group of starting hands, seat and kind of raiser. So the same bluff can be the best move against one player and a mistake against another. After a change to the habits in `bots.js`, run `node tools/test-coach.js bluffs 60`: it plays every bluff that the coach praises 60 times, and compares the folds with what the coach said.

After the flop the coach counts every size of a bet, a check, a call and a fold in chips: `first` for a bet, `later` for what can still follow on the next streets, `lifted` for a raise, `trap` for a check that lets somebody else bet. It reads players who think with their own numbers from `mind.js`, but only with what the whole table can see. `Coach.cost` is the price of a move: how many big blinds it gives away against the best one. The grade follows the price, so a move that costs more than about a third of the pot is a mistake, whatever the rule of thumb says, and one that costs next to nothing is none. What lies between is called fine only up to one big blind.

These counts were set beside about 45,000 hands that were played out to the end with every move. On average they agree within a twentieth of the pot. After a change to them, run all parts of `tools/test-coach.js` again.

`FACE` in `bots.js` is how well the players defend a bet of their own against a raise. It is set so that somebody who raises every bet with nothing does not win by it.

Vera (`adapt`) looks at what you do every 5 hands from the 10th and picks the style that works against it (`Bots.counter`).

When a hand is over, the cards of the computer players open, also of those who folded (setting "Their cards": "After the hand" or "Hidden", and the button under the table). During a hand they stay closed at every table, so every decision and every win counts.

### How the coach answers a raise

Before the flop every answer to a raise is measured, because no chart says what a call against this player in this seat earns. `worth` in `coach.js` takes one raise in front of you: `CALL` and `COST` hold what a call wins and what one more raise costs when somebody stays, for 14 kinds of starting hands, by your seat and by who raised. `THINK` holds the same against a player who thinks, and an early raise has numbers of its own. `again` is for the raise that comes back at you after your own (`AGAIN`), and it asks first how often this player does that and with what (`often`). All of these numbers come from hands that were dealt again and again with the same cards for every move and played out to the end. After a change to `mind.js` or `bots.js` they have to be counted again.

What a call earns hangs on who plays on. `CALL` is for somebody who plays the rest by habit. With the same cards somebody who plays well after the flop earns about 1.9 big blinds more when they act last, and 1.2 more in the blinds (290,000 hands, `WHO` and `FOE` in `tools/count-moves.js`). So with the last word a call that loses a little by habit counts as fine, and the coach says that it pays only with good play after the flop. Before the flop against one opponent the chance itself is not tried out but looked up (`exact`, from `pairs.js`), so two hands that are nearly the same get nearly the same answer.

The same numbers give a move before the flop its price: `Coach.cost` is the difference to the coach's move in big blinds. It is null where nothing was counted, and then no page shows a price: for the best 4 hands against a raise, after 2 raises, and after a raise when 15 big blinds or fewer are left. With 12 or fewer and nobody in yet, `allIn` counts the all-in out: how often everybody folds, who calls with what, and how often you win then. `node tools/test-coach.js push 60000` plays these all-ins out and compares. The first raise of a hand has a price too (`OPEN`): 210,000 hands were played out from there, at a table with all kinds of players and at one where everybody thinks. It showed that the list of hands in the lessons is careful at most of the school's tables. So a raise with a hand that is a little weaker than the list counts as fine when it earns half a big blind or more, and the coach says that this comes from the players here.

### Plans for the last card

On the last card good players think about all the hands that they could have there: how many of them bet, and how many of those are bluffs? On `#faceup` you make such a plan and lay it on the table. The other one reads it and answers as well as possible with every hand. What they take is the price of your plan. In the first 2 chapters it is their plan that lies there, and you take what you can.

`solve.js` knows one card, the money, and every two cards that each side can hold. It counts who wins against what, leaves out hands that cannot meet because they need the same card, and lets both sides play against each other a few hundred times: after every round each hand makes the move more often that would have won more. In the end the best answer (`best`) can still take less than 0.2% of the pot. All of this takes about a tenth of a second, so no result is written down.

A situation in `LIST` is a board, 2 seats, the moves before and the size of the bet. What both sides can have comes from the moves (`Mind.holds`), like everywhere in the school. The hands are sorted into kinds (`kinds`), and a kind with fewer than 3 of 100 hands joins its neighbor. A plan is one number for every kind. So the best plan is the best one that such numbers allow, and it costs nothing.

The sentence at the end of a situation (`then`) says what is special about it. `CLAIMS` in `tools/test-faceup.js` checks each of them against the numbers. A change to `mind.js` changes what people can have, and then a sentence can become wrong: the test says which one.

### After a hand

The page of a hand that is over (`replay` in `tables.js`) shows every decision with its price and, move by move, what the others could hold (`holds.js`). It counts what somebody who watched well could know, and never looks at closed cards: `tools/t/holds.js` swaps them and expects the same page. Only with their cards open the real hand gets a gold ring and a line that says whether anybody could have expected it. The report of a session adds up what the decisions gave away, by street.

### Difficult hands

`hard.js` deals hands at random and plays them, with the student played by the coach, until one of the 11 situations comes up. So the student always got there with cards that fit the moves, and nobody is set up to win or to lose. A hand counts as difficult when the second best move costs less than about a third of the pot, and the third is not just as good. "Same again" keeps the student's cards, the shared cards and the moves, and gives the others another hand that fits the same moves.

Beside the student's own number stands `basics`: what somebody gives away per decision there who plays only the basics. It is measured with `node tools/test-hard.js basics`. Measure it again after a change to the coach or to the players. The names in `id` are what the progress hangs on, so they never change.

The Omaha table has 7 situations of its own (`OMAHA` in the same file) and a mix of its own. There the coach plays every move out and needs a moment. So a steady player brings the student into the situation, and the coach only looks at the decision itself, in small pieces, so that the page stays awake (`prepare` in `omaha-coach.js`). `go` stands where the question is whether to go on at all: then the fold has to be close. `skip` leaves out a part of the hands in which one move is nearly always the best, or the student would learn the move and not the question. The `basics` here are the three lessons about Omaha in the course before (`four` in `tools/basics.js`).

### The file about the player

"Your file" keeps what the decisions of the student give away, and says what to work on next. Every hand from the tables goes in, also from the career, the journey and a table with friends. Difficult hands are practice and stay out, and so do moves with a hint.

- **Where it lies.** On the device and nowhere else: the sums of each day in `showdown-file` in localStorage, the hands in a database of the browser with the same name. It is not part of the progress code. Where a browser has no database, the last 60 hands with an expensive decision are kept instead.
- **Habits.** `habits.js` turns each decision into a few short facts. Every expensive decision belongs to exactly one of the 24 habits, and every habit also knows how often its choice came up and went right. The `id` of a habit never changes, because the files of the students hang on it.
- **The price** is the one of the coach, in big blinds. One decision counts at most 30, so that a single evening does not hide everything else. The habits are ranked over about the last 500 hands. A habit with few slips is weighed with what such a slip costs others (`usual`, measured with `node tools/test-habits.js usual`). Where the coach has no price before the flop, such as with few chips or after a second raise, the file takes an average (`PRICE`): `node tools/slip-prices.js` plays such moves out beside the move of the coach, with the same cards. The page says "about" there.
- **Less than last month?** The file says so only when chance alone rarely makes such a difference. Between two equal months of 300 hands it says "clearly" about 1 time in 25, and "looks like" about 1 time in 6.
- **Your raises and theirs.** Somebody is the first to raise before the flop: does everybody fold, does one stay, do more? The page counts it over the last 1,500 hands, for the student and for the others (`answers` and `folds` in `habits.js`). It says that the others treat the student differently only when chance would do that about 1 time in 100, and never with fewer than 30 raises. In whole evenings played out by the school the same raise gets the same answer, whoever makes it. What it says about the size is measured, too: in the Bar league, with more than 20 big blinds, everybody folds 17 times in 100 when the raise goes to 2.5 or 3 big blinds, 30 times at 5 and 40 times at 7.
- **When the coach learns something,** raise `V` in `coach.js`. The file then judges the kept hands again, so that the two never say different things.

### The big tournament

- **Who does what.** `field.js` knows everybody in it, where they sit and what happens after a hand. `rungs.js` holds the tasks. Both run in Node, too. `big.js` is the page `#big`, the table (it belongs to `tables.js` like a night of the career) and the end. What stays afterwards is in `store.js` under `big`.
- **Everybody plays.** With every hand of the student one hand is played at each of the other tables, by the same computer players. That happens while the student thinks, one table after the other, so nobody waits. What comes out depends only on the seed and the hand, not on when it is played.
- **The same 180 people** come to all of these tournaments. What you have seen of somebody (hands, entered, raised) is still there when you meet them again. They come out of a fixed number: after a change to the habits in `bots.js` they would be other people, and `node tools/field-rates.js check` says so.
- **What chips are worth.** Near the prizes a chip that you lose costs more than one that you win brings. The coach has always counted that at one table (`icm` in `coach.js`). With many tables it counts everybody (`share`), and the first line of the tournament beside the table says it in points. Shortly before the prizes the others count it, too: careful people let go of more hands, and somebody with the most chips who likes to bet makes use of it (`scare` in `field.js`, `afraid` and `shy` in `bots.js`). `node tools/field-rates.js fear middle` shows how much.
- **6 parts, 43 tasks.** The start, the middle, close to the prizes, in the prizes, the last table, two are left. Each asks for another way to play, and when it begins you get a task for it. No task comes twice before you have had all of that part. With 3 tables the prizes begin at the last table, so there are 5 parts and 35 tasks.
- **How long.** With 18, 60 and 120 people a student plays about 50, 70 and 85 hands before they are out: 18, 23 and 26 minutes on average, about half an hour with 18 people and close to an hour with more for whoever gets to the last 2. With 3 tables it takes about 20 tournaments and 6 hours until every task was there once (`node tools/field-rates.js all small 16 .6`).
- **How hard.** Everybody gets 10 points on average. With 18 people somebody who bets good hands and lets the others go gets 15, somebody who decides like the coach in 60 of 100 cases 23, and the coach 24. With 60 people the coach gets 36, and only 28 when it does not count the prizes (320 tournaments each, 3 more or less).

### Sol, the coach as a person

While a hand is running, the coach only speaks about the student's move. Between two hands, now and then, it is a person who speaks: Sol, who dealt cards for 30 years in places that are not there any more. Sol says hello after a few hands at a table. From then on the coach has this name everywhere, also in "Ask the coach".

- **Who does what.** `sol.js` decides what Sol says and when, without a page, so it also runs in Node. `tales/sol.js` holds the texts. `mentor.js` keeps what Sol knows, draws it beside the table and shows the page `#sol`. `sol-game.js` is one game against Sol.
- **When.** Only when a hand is over, one thing at a time, and about once in 8 hands. First comes what the two have agreed on for today, then an earlier hand of the student in the same spot, a memory, a question, and last a few words about the hand. Rare hands bring their memory at once. Every memory comes once, and so does every question. Nobody has to answer, and "Next hand" is always there. The student can set Sol to "now and then" or to nothing at all.
- **When not.** Sol is silent where an evening has no coach (`hints: 0`, `mute: 1`, `clock`, a match, the challenge of the week), in the places `ALONE` of `mentor.js`, and wherever somebody of the story speaks after the same hand or before the next one (`others`). The story goes first. Sol knows nothing about the home town, the railway or anybody from there.
- **What Sol sees.** Only what everybody at the table can see by then. `node tools/test-sol.js` swaps the closed cards and expects the same words.
- **An earlier hand.** Sol compares the prices of the two decisions, never what was won with them. The hands come from the file about the player.
- **Voices.** In the Mac app Sol can be heard, and so can the people at the tables: `speak.js` plays what always has the same words. Sol speaks after a hand, after an answer, in the game and on Sol's page. Everybody at a table says their remarks from where they sit, with one of 14 voices, and whoever speaks to you in the story does it aloud the first time. Nothing waits for a voice, it ends as soon as the student goes on, and beside the sound stands how loud each of them is: off, soft, normal or loud. How the voices are made, and what to do after a change to the texts: `voices/README.md`.
- **A longer story** runs through the questions `chip1` to `chip8`, one part after every 100 to 250 hands together. At its end stands the game: 2 chairs, 5,000 chips each, and an old chip as the prize. Sol plays like a player who thinks and already knows how the student plays. Somebody who decides like the coach wins about 55 games out of 100, somebody who knows only the basics about 32 (`node tools/test-sol.js game`).
- **Where it lies.** `showdown-sol` in localStorage. It is part of the progress code, and two copies become one: nothing that was told is lost. The `id` of a memory or a question never changes, because what somebody has heard hangs on it.

To add a memory, write it into `stories` in `tales/sol.js`: `at` is the place, `r` says how rare the hand is, and `w` when it fits. What `w` can ask for is listed at `facts` in `sol.js`. `node tools/test-sol.js` checks the texts and says whether the memory ever comes up.

### The Expert level

Four courses with 26 lessons go on where Advanced ends: raises before the flop, acting first, the fourth card and the last card. A lesson there tells a hand with a short line of moves (`told.js`, for example `BTN r2.5, BB c, BB k, BTN b3.5`), and its tools count what everybody can hold after each of them. So a lesson never says what a range looks like, it shows what the players of this school really do.

Every decision in these courses is also a test: `tools/coach-spots.js` tells the hand to the coach and compares the grade of every option (`node tools/test-coach.js lessons`). And every number in the texts that comes from a tool or from the coach is counted again by `node tools/told-facts.js`. When it says OUT OF DATE, the players or the coach have changed, and the text has to follow.

### Omaha

A second game with its own table on the Play page: 4 cards for everybody, exactly 2 of them count, and nobody can bet or raise more than the pot. `table.js` knows both games. `T.game` is `"omaha"` there, and everything that is only made for 2 cards (the schemes, the file about the player, the opening charts, "What could they hold?" as a square of hands) looks at it and stays out.

The players have the same four styles, with numbers of their own (`PRE`, `POST` in `omaha-bots.js`). What a bet says depends on who makes it, on the street and on how many people are in the pot (`READ`, `MANY`). Both are counted on real bets: `node tools/omaha-check.js reads` compares what they believe with what comes.

After the flop the coach has no charts. It gives everybody hands that fit what they did, lets the other cards fall, and plays each of your moves on to the end about 2,000 times with the same cards. It starts while you still think (`think`), so nothing waits for it. Before the flop there are tables (`BEFORE` in `omaha-coach.js`): what a call and a raise earn, by situation, by the place of your hand among all hands and by the chips behind it. They come from `tools/omaha-rates.js` and `tools/omaha-fit.js`.

The course "Omaha, card by card" (`content/omaha.json`, 10 lessons) teaches how to play it. Its 6 tools are in `widgets-omaha.js`. Every decision in it is one of the coach's: `node tools/validate.js content/omaha.json` says when they no longer agree, and `node tools/omaha-facts.js` counts the other numbers in the texts again.

Written evenings can be played with 4 cards, too (rule `four` in `nights.js`). The Swan (`site/tales/swan.js`) is a stop of the night train where every evening is like that. It has no card and opens after the course or with 20 cards: `docs/places.md`, "A stop without a card".

After any change to one of the three files: `node tools/test-omaha.js` (parts: rules, words, play), then `node tools/omaha-check.js` (does the coach promise what comes?) and `PRE=1 node tools/omaha-check.js`. After a change to the players the tables have to be counted again, about an hour. `node tools/omaha-games.js` plays whole games.

## Change a lesson

1. Edit `content/<course>.json`. The format is described in `tools/SPEC.md`.
2. `node tools/validate.js content/<course>.json` checks it, and works out every hand, pot and price that the text depends on.
3. `npm run build` writes the lessons into `site/`. The release does this step again, so a change made on github.com arrives as well.

A poker word opens its meaning when it is tapped, in lessons and in everything else that explains something. The words are in `content/_glossary.json`: `lesson` names the lesson that teaches a word (without it, the first lesson that defines the word counts), `also` holds other forms of it, `cards` an example. So write lessons for somebody who knows the lessons before it and nothing else.

After an update with something new for the students, change `ID` and the list in `site/js/news.js`. The row "New in the school" then shows up again for everybody.

## Tests

`npm test` runs the quick ones, and nothing is released without them and without `contrast.js`, which looks whether every text can be read. They need Playwright: `npm ci`, then `npx playwright install chromium`. All of them take about half an hour, so 3 computers share them at GitHub: `PART=1/3 npm test` runs the first third, `ONLY=words npm test` those with these words in their name. A test that takes longer than 10 minutes is stopped and counts as failed. The cards in them fall anew every time, on GitHub always the same way. A test that fails prints a number, and `SEED=number npm test` deals the same cards again.

The longer ones, for bigger changes:

```
node tools/test-table.js 30000        # six-seat rules: pots, all-ins, records
node tools/test-bots.js 12000         # how the computer players behave, that your cards change nothing for them, and that what they say is true
node tools/test-schemes.js all        # the schemes: texts, closed cards, how often they show, the hints of the notebook, the coach (each part alone: texts, closed, signs, notes, coach, yours; pays 9000 ids=trap: is it worth knowing?)
node tools/t/schemes.js site          # the notebook and the book on the page: a remark, a wrong and a right answer, two who belong together, the career (also with: phone)
node tools/test-tapes.js              # Wanda's tapes: the words, every hand, every answer, the chairs (each part alone: texts, hands, chairs)
node tools/t/tapes.js site            # the same on the page: every letter, every hand and every answer of all 60 tapes, the duel, damaged saves (also with: phone, part=1/4)
node tools/test-week.js               # the last week: the words, every hand, every number in an answer, the voice, the way through it (each part alone: texts, hands, answers, voice, way)
node tools/t/week.js site             # the same on the page: every tape with wrong and right answers, the wall, the report and the table by the lake (also with: phone, story, part=1/3)
node tools/test-thursday.js           # the envelopes: the words, the way through them, whole evenings, closed cards (each part alone: texts, way, evenings 6 1/3, closed)
node tools/t/thursday.js site         # the same on the page: all 24 evenings played with the buttons of the table, the tin, the riddle (also with: phone, story, part=1/3)
node tools/test-floor.js              # Floor!: the words, who sits where, every amount and every winner counted again, the way through the night (each part alone: texts, tables, sums, way)
node tools/t/floor.js site            # the same on the page: all 36 calls with right and wrong answers, the book, the end (also with: phone, story, part=1/2)
node tools/test-handshake.js          # The Handshake: the words, every number counted by another way, every path through every talk, every table played to its end (each part alone: texts, money, way, play)
node tools/t/handshake.js site        # the same on the page: every table with right and wrong answers, a deal and a game, the end (also with: phone, story, part=1/3)
node tools/handshake.js 1000          # what playing on brings at each of these tables (behind it: only these tables)
node tools/test-sketch.js             # The Sketchbook: the words, each of the 132 hands that count, whole evenings, the evenings in which the others look at you, saves (each part alone: texts, hands, look 40, mirror 40, kept)
node tools/t/sketch.js site           # the same on the page: all 36 evenings with the buttons, right and wrong answers, the end (also with: phone, story, part=1/3, and ONLY=12 in front for one evening)
node tools/sketch.js read 200         # how often somebody who looks closely has the right answer after the hands of a sheet (behind it: only these sheets). hands: looks for the hands that count. mirror 200: the last chapter
node tools/hands.js                   # draws the 48 hands anew (look ring coin: only these, into the file that OUT names)
node tools/test-omaha.js rules 2000   # Omaha: ranks against the slow way, the limit, records. Also: words 600 (the coach: words, prices, closed cards), play 24000 (how often everybody gets in, raises and bluffs)
node tools/omaha-check.js 4000        # Omaha: what the coach promises beside what comes, by street and by move. PRE=1 before the flop, SEATS=2, DEEP=18. With reads in front: what a bet really says
node tools/omaha-facts.js             # the numbers in the course about Omaha, counted again (with all: shows every number, with wins: what the winners had, 2 minutes)
node tools/t/omaha-lessons.js site    # every tool of that course, used the right and the wrong way, on a phone and a computer
node tools/omaha-games.js 200 coach   # Omaha: whole games. How often somebody who follows the coach wins (also: new, tag, lag, rock, station)
node tools/t/omaha.js site 30         # the Omaha table on 4 screens: every card can be read, the hint, the walk, the review, the notebook, a reload, the report
node tools/field-rates.js run small 400 1  # the big tournament: how far does somebody get who plays like the coach (also: middle, large, .6 for the last number, chips for a coach who does not count the prizes; tasks small 160 .6: how often each task is done; all small 16 .6: how long until every task was there; fear middle)
node tools/t/big.js site large        # the big tournament on the page: whole tournaments with the buttons of the table, every chair and every chip compared with the field, the end, saves (also with: phone, small, middle)
node tools/test-mind.js 3000         # players who think: closed cards change nothing, they are quick enough, and a story makes them fold or call
node tools/test-habits.js 50          # the habits: every expensive decision belongs to one of them, a planted habit is found, two equal months are not called different, and the answers to a raise are those at the table
node tools/slip-prices.js 100 1       # what a wrong move before the flop costs where the coach has no price. The averages stand in habits.js. Count them again after a change to the computer players
node tools/t/file.js site             # the file about the player: its pages, 45 hands at a real table, hands from before it, a new coach, no database, damaged data (also with: phone, or one part: pages table old)
node tools/test-sol.js 40              # Sol: the texts, every memory comes up, Sol speaks seldom enough and never about closed cards (also: long 1500, how thousands of hands with Sol go on, and game 60, the game at the end of the story)
node tools/t/sol.js site              # Sol on the page: hello, answers, an agreement, an earlier hand, silence where it belongs, the game, the voice (also with: phone, or one part: page table game voice)
node tools/t/voices.js site           # the voices of the people at the tables: each their own, from their seat, the switches, nothing in a browser (also with: phone)
node voices/people.js check           # has everybody a voice, and is there one for everything they say? voices/lines.js check: the same for Sol
node tools/told-facts.js              # the numbers in the Expert lessons, counted again (also with the name of a course or a lesson, and all: shows every number)
node tools/count-moves.js answer      # is the price right that the coach gives a call and a raise before the flop? Played out on every seat. By hand, with first instead of answer: the first raise of a hand
node tools/many-hands.js bets         # the tables in the Expert lessons that need 72,000 hands. By hand after a change to the players, 5 minutes. With last instead of bets: what acting last is worth
node tools/test-hard.js 200           # hands for the 11 difficult situations, with 7 omaha behind it for the 7 with 4 cards. With basics in front: what the basics give away there
node tools/t/hard.js site             # the trainer on the page (also with: phone, omaha)
node tools/t/reading.js site          # the tools of the Expert lessons: every button in every lesson, on a phone and on a computer
node tools/t/holds.js site 30         # what the others could hold, beside a hand that is played back: every move for every player
node tools/test-replies.js            # the 960 charts after a raise, after an all-in and with few chips: do they stand, and do they make sense next to each other? With show: how many hands each one plays
node tools/t/replies.js site          # the same on the page: every choice, whole rounds, what is kept
node tools/test-faceup.js              # plans for the last card: the solver against sums that can be done with a pencil, and every sentence about the 42 situations against its numbers. With show: the numbers
node tools/t/faceup.js site            # the same on the page, from the first line to the next situation (also with: phone)
node tools/test-coach.js play 8000    # the coach during whole hands (also: moves 20000, few 12000: with few chips or two players, does the best move win more than the others, some 14000: the same with 16 to 60 big blinds, push 60000: what an all-in earns with few chips, bluffs 20: does every bluff it praises win more than a check or a fold, and as many folds as it says, and words 1500: do its words fit its numbers, and does every move have a reason and the name of a better one)
node tools/test-duel.js 60000 -v      # the table against one opponent: is the coach's best move the best one?
node tools/t/gen.js 1500              # every drill, 1,500 questions each
node tools/t/ranks.js site            # the ten hands: the list beside every page, the exercises
node tools/t/newcomer.js site         # the first day: words, seats, the walk around the table, today's five, the hand of a friend
node tools/t/full.js site             # whole sessions, a tournament and the weekly challenge
node tools/t/whole.js site 2          # whole games: whoever has no chips left leaves, the chips add up, somebody wins (also one part of it: home mixed tough omaha old climb week duel)
node tools/t/sight.js site            # the opponents' cards after the hand: closed during it, everybody's after it, the bluffs and your chances right, everything counts (also with: phone hands=100)
node tools/t/air.js site              # every place has its sounds, all of them exist and go round without a seam, they change with the place, step back for a voice, and there is nothing of it in a browser
node tools/t/radio.js site            # music at the tables: off at first, then every beat once, one after the other, softer than a voice, and nothing of it in a browser
node tools/t/stings.js site           # the music of the big moments: the right piece, once, only when it has just happened, and nobody speaks over it
node tools/t/looks.js site            # every place has a table of its own, white text is easy to read on all of them (SHOW=1 lists the lightest), also under the light at its strongest, it comes and goes with the table, the light rests when nobody is there, the switch back to green, and everybody has a portrait at the table, except in the dark, that shows nothing about closed cards
node tools/t/hall.js site             # every place has its walls or stands outside, each kind of room lasts as long as it says, and chips and voices go through them, the music does not
node tools/t/settings.js site         # the page Settings: what is chosen there counts at the table and the other way round, and in the app everything can be compared at once
node tools/t/pad.js site              # the controller, with a made-up one: every button of 13 pages can be reached, a game is played with it. With the word "room" it plays in the back room
node tools/t/deck.js site             # the deck in two and in four colors: every suit on every kind of card and in a line of text, easy to read, kept, and an evening without red stays silver
node tools/t/cards.js site            # every card on a page next to the same card of the deck in cards/: nearly the same picture, and on small cards number and suit are whole
node tools/t/feel.js site             # every move has its sound, nothing waits for a card in the air, both switches, the same hands with and without it take the same time
node tools/t/friends.js site all      # three people, one of them on a phone: shared hands, votes, a slow or broken connection, live table, somebody without chips, a dealer who drops out
node tools/t/saves.js http://localhost:8098/index.html    # the class: hundreds of changes on slow and broken connections, nothing gets lost
node tools/t/ask.js site              # the coach, with a stand-in for Claude
node tools/t/tell.js site             # a hand told to Claude in words
node tools/t/watch.js site            # the told hands, with and without a voice
node tools/t/listen.js site           # lessons read out loud (also with: phone)
node tools/t/plan.js site             # weekly plan, game nights, clock
node tools/t/desk.js site             # installing the online school as an app
node tools/t/oval.js site             # nothing covers anything at the table, on 33 screen sizes, with their cards closed, open and at an all-in, also at a table with friends, a shared hand and "Check a hand" (others: --sizes=390x664,1024x768)
node tools/t/table.js site            # the practice table on seven screen sizes
node tools/t/sync.js site             # progress on several devices and the class table
node tools/t/new31.js site            # charts, sprint, luck, deck, search, news, progress code
node tools/t/climb.js site 8          # whole years of The climb (also with: phone)
node tools/t/career.js site           # the story: the first night, questions, masks, a clock, a match for a card, the night train, all of it without internet (also with: phone)
node tools/test-career.js careers 200 # whole careers: does the money add up, do the standings, can everything be saved (also: texts, nights 5, train 40)
node tools/t/journey.js site          # every page of every place on a computer and on a phone, before, during and after each evening (one place: journey.js site mill)
node tools/test-places.js whole 3     # whole places from the first evening to the card, with everything saved and loaded in between (also: texts, or whole 3 mill)
node tools/t/check.js site            # "Check a hand" (also with: phone)
node tools/t/backroom.js site         # the back room: its card with a stand-in for the Mac app, the way in and the way out
node tools/test-vera.js               # what Vera says there: 470 lines with their sounds, nothing twice in one evening, what she remembers, never a word that depends on closed cards
node tools/t/vera.js                  # the same on the page: her questions with 2 buttons, her voice, and silence when the sound of the school is off
node tools/t/back.js site             # going back to the place you left, headings (also with: phone)
node tools/t/games.js site            # the other poker games (also with: phone)
node tools/t/press.js site            # type into a field, then press a button straight away
node tools/t/answers.js site          # question after question: is the next one on the screen with all its answers?
node tools/t/next.js site             # the button to press next is on the screen, at the tables and in the told hands, also on a phone held sideways
node tools/t/heard.js site            # the words of the coach are on the screen after every move and every hint, also when somebody has rolled down to the list of moves, and after a hand when the coach speaks only then. On your next turn they are marked as words about your last move. It also watches for "1 chips" and the like
node tools/t/buttons.js http://localhost:8098 dark    # the words on every button of every page can be read in every state, and no button enlarges them (also: light)
node tools/t/contrast.js site dark    # how well every text on every page stands out from what is painted behind it (also: light). With --clicks=200: after random clicks
node tools/t/clicks.js 50 1 boxes     # random clicks and typing all over the school, and after each one a look whether every text fits (also with: phone small)
node tools/t/rules.js site webkit     # does this engine know every rule of the look? What it does not know it leaves out without a word (also: chromium). PLAYWRIGHT=<folder of 1.48.2> asks the Safari of October 2024
node tools/t/wide.js site             # does every page use the width of a big screen and of a MacBook, and does nothing stick out of the column on the left?
node tools/t/beside.js site           # does everything still fit when the list of all hands is open beside the page? Four sizes of window, some pages of every kind (--all: every page)
node tools/t/boxes.js http://localhost:8098 phone    # text that does not fit its box, on every page (also: desk air window tablet half narrow small, or --size=390x664)
xvfb-run -a python3 tools/safari.py 393x660    # the same in the engine of Safari and of the Mac app, on Linux. With a page and a file name behind it: a picture of that page
xvfb-run -a python3 tools/walk.py out/walk    # the walk of Painted (see below) in that engine: a page that stands still, an error in a script, a text that is not on the screen
tools/older.sh 2.40 xvfb-run -a python3 tools/walk.py out/walk    # the same in that engine as it was in August 2023 (2.44: spring 2024, 2.46: December 2024), for a Mac that is not up to date
```

Two more run on GitHub's Macs and look at the screen itself, because a browser can leave out what the page says is there. **Painted** walks through every page in the Mac app after each release and opens what opens on a click (the list is in `tools/pages.js`), once with the newest engine of Safari and once with one from October 2024, because many Macs still have such an old one. **iPhone** does the same in Safari on an imitated iPhone; start it under Actions after bigger changes. Both leave small pictures of all pages in their logs, and `tools/pictures.py` takes them out. `tools/beside.py` lays the pictures of the two engines side by side, the biggest differences in front: that is how three flaws of the older Safari were found that no other test had seen.

Some pages exist only online and only with other people in the class. `tools/online.js` builds such a class, with a stand-in for claude.ai (`tools/fake-claude.js`): results of the week, shared hands with votes and comments, and a table with friends up to the last hand. `contrast.js`, `buttons.js` and `boxes.js` look at these 30 pages too, `--only=online` at them alone.

`tools/all.sh 3 <folder> "name|command" ...` runs several side by side. `watch.js` and `oval.js` depend on time, so give them a quiet computer. `clicks.js`, `boxes.js`, `buttons.js` and `saves.js` need a server beside them: `node tools/serve.js site 8098`.
