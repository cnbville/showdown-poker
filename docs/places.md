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
- **The story goes on either way.** `w` is told when the evening went well, `l` when it did not. Whatever has to be known later must be in `a`, in `ev`, or in both. In a season `w` means that you beat the opponent of the evening, in a season for 3 that you had the most chips at your table, elsewhere it means that you did what the evening asks for (`must`).
- No poker word that the lessons do not explain. Say what a hand is, not its nickname.
- What people say at the table never tells the player what to do in this hand.
- `{mark?This|That}` depends on an answer from before (`mk` in an answer) or on a card (`{9c?...|...}`). Start a mark with the id of your place.

## The people

- 5 in `people`, the keeper last, in `who` in the order in which you meet them. Somebody who comes for one evening goes into `guests`, written in the same way.
- Ids are first names in small letters, and nobody has the name of somebody else. Taken so far: the home town joy sam nico edda gus walt rita otis lou magnus frank priya ivy cleo omar yuki marta vera theo zoe lasse hart nell, the clubs hedwig ole milan nadja teo rolf enno caspar philippa mathilde henny tilda jost pim agnes bram wendel dorothea lotte fergus ottilie anton liv baldwin cora juno selma hanno yara bertil abel gunvor gunda sixten lova mo ria, the diamonds hector sunniva dario cornelius dana ambros thekla placido birte ivo gerold valentin odile balthasar rufus leonie carlotta lenz nuria benno amara ruben ansgar leander wilma estrella edmund cassian adelheid clemens isolde egon irmgard anselm arno ulla quirin xenia marit bogdan cosima tilo jette quentin ewald dorit philine ludolf leopold hermine yusuf valeska noemi ortrun florentin annika bastian gislind pirmin ludovica ottokar severin fritzi gottlieb philomena ignatius theodora hortense crispin tassilo oswin eustach jolanda anatol hjalmar gesine dagny eskil tove leif ingolf vigdis levin odette wanda konrad mila hilmar, the dining car rupert delphine, the canteen siegmund wiltrud nadira eamon oona cosmin, the wax museum dunja fritjof yasmin edwige zbigniew leontes, the railway stop gesche tomke eberhard samira rainald, the paddle steamer silas lorna eugenie alban otilia, the stops without a card ulrich roswitha wendelin gisbert konstanze roland melitta timon veronica emmeline wilbert, the strangers ada bruno carla dev elif finn greta hugo ines jonas kira luca mona nils olga pavel rosa sami tara viktor, only mentioned albert karl agata renate friedrich bella tannen, and the names of all keepers in `docs/world.md`. The test finds doubles.
- `he`: she, he or they. `style`: station (calls too much), rock (waits), lag (bets too much), tag (plays well). `mind: 1` makes somebody think about what you could have, only for tag and lag. At most 3 of 5 with the same style.
- `own`: how much more or less than usual, 1 is normal: `bold` bets and bluffs (.5 to 1.5), `glue` calls (.7 to 1.6), `sly` waits with good hands (.5 to 1.8), `big` size of the bets (.8 to 1.3), `blind` defends the blinds. `temper` 0 to .8: how fast somebody gets upset.
- `ploys` and `next`: what they are up to, see the next chapter. Everybody has a scheme.
- `sign`: something that everybody sees or hears before a bluff (`on: "air"`) or a good hand (`on: "good"`), see Bram in `mill.js`. One person in every 2nd place at most.
- `habit` and `beat` have to be true: what the numbers above make this person do, and what wins chips against it.
- `first` is what somebody says when you meet them, `up` when you have won a lot from them, `down` when you have lost a lot, `seen` when they have seen you bluff, `ok` when they like you.
- 4 lines in `site/js/words.js`, under the id: what they say when they have won a hand from you (`+`), when they have lost one (`-`), and twice something for the time between two hands (`~`). In words of their own, not longer than 111 characters, and nothing that they say anywhere else. A star in front makes a movement of it, a `!` behind the id makes somebody say nothing but that. `node tools/test-words.js` names everybody who has none.
- `face`: skin, hair [color, cut], top [color, kind], back (one color for the whole place). Cuts: short messy part slick crop bald crown back beanie cap buzz tied bob long tail straight curls fringe big knot. Kinds: tee shirt hood jacket roll open knit cardigan high bow vee blazer check braces. Extras: beard full thin tash goatee, glasses round square half dark, hat (color), phones, earring (color), brow up down, mouth flat smile grin, age 1 2, jaw round long wide, lips (color), cheeks, stubble, streak, tired, chain. Beanie and cap need a hat. Somebody who never takes a mask off has only `face: { mask: "The fox" }` (fox, owl, bear, cat, hare). Mix skin colors, ages and faces, and give nobody a look that fits a cliché.

## What they are up to

The habit is what everybody says about somebody. The scheme is what nobody has noticed yet, and the player finds it out at the table. Everybody gets one, `ploys: { block: .85 }`, and a list of 3 for later, `next: ["isolate", "delay", "hunter"]`: when the player knows everything about somebody and it no longer works, that person gives it up and comes back with the next one. Without `next` the game takes 3 that fit. What each of the 52 schemes does: the table "One scheme for every card" below, and `BOOK` in `site/js/schemes.js`.

1. Write the habit first. Then ask what this person would be secretly proud of, or does without noticing it. The scheme must not contradict `habit` and `beat`, because both are true at the same time.
2. It has to be unusual for the style, or nobody can notice it. The number says how hard it is to find, 1 easy, 5 hard. Clubs 1 to 3, diamonds and hearts 2 to 4, spades up to 5.

| Style | What fits |
| --- | --- |
| all | rush 2, click 2, actor 2, dark 2, truth 3, liar 3, clock 3, reach 3, score 3, tell 4, gears 4 |
| station | lead 1, checkraise 1, sheriff 1, stab 2, revenge 2, once 2, delay 3, block 3, scale 3, price 3, scare 3, semi 3, mirror 4, thin 4 |
| rock | steal 1, isolate 1, checkraise 1, lead 1, sheriff 1, resteal 2, squeeze 2, over 2, stab 2, bully 2, limptrap 3, float 3, delay 3, block 3, scale 3, visit 1, guard 2, early 2, once 2, suits 2, price 3, lucky 3, scare 3, semi 3, mirror 4, shows 4, thin 4 |
| lag | sheriff 1, resteal 2, squeeze 2, barrel 2, over 2, revenge 2, trap 3, scale 3, needle 3, small 4, advert 4, hunter 4, sleeper 5, visit 1, guard 2, once 2, suits 2, price 3, lucky 3, mirror 4 |
| tag | everything that rock has except lead, and barrel 2, revenge 2, trap 3, needle 3, small 4, advert 4, hunter 4, sleeper 5 |
| tag or lag with `mind` | checkraise 1, lead 1, squeeze 2, barrel 2, over 2, stab 2, bully 2, limptrap 3, trap 3, float 3, delay 3, block 3, needle 3, small 4, hunter 4, sleeper 5, study 5, guard 2, early 2, once 2, scare 3, semi 3, lucky 3, shows 4, thin 4 |

3. 5 people, 5 different schemes. One each is enough. A second one only for a keeper, or for somebody who is at the table every evening.

| Somebody who | could have |
| --- | --- |
| waits, says little, is never in a hurry | limptrap, click, trap, over, thin |
| cannot wait, is always first | lead, squeeze, clock, barrel, early, once |
| cannot lie | truth, scale, actor, tell, reach |
| looks more harmless than they are | actor, trap, click, sleeper, liar, mirror |
| counts every coin, does not like a risk | block, small, delay, price, score |
| takes what lies around | steal, stab, float |
| is used to giving orders | bully, isolate, squeeze, resteal |
| cannot lose, or never forgets | revenge, needle, score, guard |
| is happy, and shows it | rush, advert, dark |
| wants to know, is afraid to miss something | sheriff, lead, checkraise, visit |
| dreams, believes in signs, has a weakness | lucky, suits, semi, dark |
| is proud of what people think of them | shows, advert, guard |
| watches people, by trade or by nature | hunter, float, scare, study (only with `mind`) |

4. Never in one person: trap with checkraise, over, scale or barrel. small with barrel, over, scale or bully. delay with barrel. scale with block or over. lead with checkraise. sheriff with small or block. revenge with hunter. Only one of actor, truth, liar, clock, tell, reach and dark. sleeper and gears only with something quiet. pair and role always alone. Somebody with a `sign` gets none of the seven. mirror with scale, block or over. once with barrel or delay. visit with steal, early or small. price with sheriff.
5. jam 1, ladder 2 (station, lag) and stopgo 3 need few chips: only in knockout games.
6. `role` 5 is for somebody who is not who they seem to be: `style: "station"`, `ploys: { role: .9 }, turn: { style: "tag", mind: 1, at: 10 }`. After 10 hands somebody else sits there. `habit` and `beat` describe the part, the last evening tells the truth. Once in every suit at most.
7. 2 people who secretly play together are a rule of the evening, not a scheme: `rule: { pairs: [["ada", "ben"]], hush: 1 }`.
8. The texts never name the scheme before the player can have noticed it. Somebody at the table may wonder about it late in the place.

## One scheme for every card

There are 52 schemes, and every card of the torn deck has its own: it is what the keeper has learned there, or what somebody in this place is known for in the end. At least one of the 5 people has it, best the one the story is about, and it goes with what the place asks for. The others get any other scheme that fits them. The 17 marked "new" came with version 4.2. Somebody with `lucky` can bring a number along: `luck: "7"`, from 2 to 9. Without it the number hangs on the name. Where the same scheme several times is the point of the place, the place says so: `same: "scale"` (Mirror Lake). With `score`, `price` and `lucky` a rock, a tag or a lag needs more than one evening until it can be noticed, so give it to somebody who is at the table often.

| Card | Place | Scheme | What it is |
| --- | --- | --- | --- |
| 2♣ | The kitchen | sheriff | **The sheriff.** Wants to keep everybody honest. They call to the end with any pair, and sometimes with just an ace. |
| 3♣ | Old Mill | jam | **All-in or nothing.** With few chips they put in everything before the flop, or they fold. No small raises, no calls, no decisions afterwards. |
| 4♣ | The back room | bully | **The big stack.** Has the most chips and lets everybody feel it. They raise and bet at everybody who could go broke. |
| 5♣ | Post Office | steal | **The blind thief.** Raises from the last seats with nearly any 2 cards, because only the blinds are left to say no. |
| 6♣ | Foxglove | float | **Calls now, takes later.** Calls your bet on the flop with nothing at all. When you check on the turn, they bet and take the pot. |
| 7♣ | The card club | stab | **Takes what nobody wants.** As soon as everybody has checked once, they bet. What they hold does not matter. |
| 8♣ | Clay Pit | scale | **The size tells.** Bets big with a good hand and small with a weak one. Every time. |
| 9♣ | Red Barn | checkraise | **Check, then raise.** Checks, lets you bet, and then raises. Sometimes with a great hand, sometimes with nothing. |
| T♣ | The casino | squeeze | **The squeeze.** Waits until one player raises and another one only calls. Then they raise big, and both are caught in between. |
| J♣ | Pine Street | tell | **One small movement.** Does the same small thing again and again, and it always means the same. |
| Q♣ | Halfway | pair | **Two against the table.** 2 people secretly play together. They never hurt each other, they show each other what they have with small signs, and they push out whoever gets between them. |
| K♣ | The big game | barrel | **Three shots.** Bets the flop, the turn and the river, with a great hand or with nothing. Each bet is bigger than the one before. |
| A♣ | The last table | lead | **Bets into you.** You raised before the flop, so everybody expects a bet from you. They bet first, and small, with a middling hand. |
| 2♦ | The Foundry | score, new | **Watches the score.** Ahead of where they began they guard their chips and fold nearly everything. Behind it they want everything back at once and play nearly everything |
| 3♦ | Ironworks | stopgo | **Stop and go.** Has few chips left and faces a raise. They do not go all-in at once. They call, and then go all-in on the flop, whatever it brings. |
| 4♦ | Nightingale | role | **Plays a part.** Plays like a beginner for a long time. They call too much and say silly things. When the pots get big, somebody else is sitting there. |
| 5♦ | St. Anne's | price, new | **Only at the right price.** Calls every small bet and folds to every big one. The cards hardly matter. So bluff big, and sell your good hands for little |
| 6♦ | Juniper | thin, new | **Takes the small change.** Bets the last card with a middling hand, because somebody with a worse one will pay. Cannot stand a raise |
| 7♦ | Paper Street | suits, new | **In love with a suit.** 2 cards of the same suit are too beautiful to fold, and when 2 more lie on the table, no price is too high |
| 8♦ | Marble Hall | liar, new | **Says the opposite.** "I have nothing" means a very good hand, "I have it" means nothing. Says the same sentences as somebody who tells the truth |
| 9♦ | Stonegate | small | **Many small pots.** Raises little and often, bets little and often, and never plays a big pot without a big hand. |
| T♦ | The Morning Line | shows, new | **Shows only the good ones.** Turns over the good hands after everybody has folded, so that everybody believes the next bets. Those are the bluffs |
| J♦ | Gate 52 | once, new | **One shot.** Bets the flop every time, and gives up when somebody calls |
| Q♦ | The Opera House | study | **Learns you by heart.** Watches what you do and picks the plan that hurts you most. If you fold a lot, they bluff. If you call a lot, they wait for good hands. |
| K♦ | The Clock Tower | clock | **The clock tells.** Thinks for a long time when the hand is strong, and acts at once when it is weak. They do not notice it themselves. |
| A♦ | The top of the bank | block | **The small stopper.** Bets a little on the river with a middling hand, so that you do not bet a lot. |
| 2♥ | Saltmarsh | visit, new | **Wants to see everything.** Only calls the big blind, with nearly anything, to see every flop. Folds or pays too much when somebody raises |
| 3♥ | Lantern Bay | reach, new | **Reaches too early.** It is your turn, and they already reach for their chips. They want you not to bet, because they are weak. The first sign that you see before you decide |
| 4♥ | Ferry Landing | isolate | **Wants you alone.** Somebody only calls the big blind. They raise to get rid of everybody else and play the pot against that one person. |
| 5♥ | Windmere | dark, new | **Has not looked.** Says "I have not looked" and raises, and it is true: any 2 cards |
| 6♥ | The vineyard | click | **The smallest raise.** Raises by the smallest amount that is allowed. It looks friendly. It is the best hand they know. |
| 7♥ | The fair | lucky, new | **The lucky number.** Plays every hand with one certain number in it, for example a 7, for any price. Everybody has another number |
| 8♥ | The Juliet | resteal | **Raises you back.** Sits in the blinds, sees a raise from one of the last seats, and raises again with all kinds of hands. |
| 9♥ | Three Bridges | guard, new | **Nobody takes my blind.** Never gives up the big blind to a raise, whatever the cards are |
| T♥ | The boat shed | gears, new | **Ebb and flood.** Folds nearly everything for 6 hands, then plays nearly everything for 6 hands, and so on |
| J♥ | The island wedding | rush | **On a roll.** Has just won a pot and believes in the lucky streak. So they play the next hand, whatever the cards are. |
| Q♥ | The Long Pier | ladder | **Waits for the prizes.** Would rather survive than win. When only a few players are left, they fold nearly everything until somebody else goes broke. |
| K♥ | The Lighthouse | limptrap | **The quiet monster.** Holds one of the best hands there are, only calls the big blind, and waits for somebody to raise. Then comes the second raise. |
| A♥ | Land's End | delay | **The late bet.** Raised before the flop, but checks the flop. The bet comes on the turn, when everybody thinks the pot is free. |
| 2♠ | The last gas station | early, new | **The false first seat.** Raises from the first seats with weak hands, because everybody believes a raise from there |
| 3♠ | Mosswood | revenge | **Wants it back.** Has lost a big pot to somebody. From now on they play against that one person, whatever the cards are. |
| 4♠ | The hunting lodge | hunter | **Picks a target.** Has chosen one person at the table and plays nearly only with them. Mostly it is the one who calls too much or folds too much. |
| 5♠ | The pass | scare, new | **The card you fear.** Quiet until an ace falls or a third card of one suit. Then they bet big, as if it had been the card they were waiting for |
| 6♠ | The inn in the north | truth | **Tells the truth.** Says out loud what they have. It is true, and nobody believes it. |
| 7♠ | Quarry Hill | needle | **Gets under your skin.** Teases you after every pot you lose, until you want to teach them a lesson. Then they only bet good hands against you. |
| 8♠ | The monastery | sleeper | **The sleeper.** Folds for a long time, until everybody believes in their good hands. Then comes one big bluff. |
| 9♠ | Mirror Lake | mirror, new | **The size lies.** Bets big with nothing and small with a very good hand. The opposite of scale. At Mirror Lake 4 people have scale, and the one who is different has mirror: that is the evidence |
| T♠ | The station on the ice | advert | **The advertisement.** Plays a silly hand on purpose and makes sure that everybody sees it. After that, they only bet good hands. |
| J♠ | The border | actor | **The bad actor.** Sighs when the cards are great, and puffs up when they are bad. |
| Q♠ | Silver Pass | semi, new | **Half a hand.** Bets and raises hard when one more card would make a flush or a straight, and stays calm with a finished hand |
| K♠ | The hut at the end of the line | over | **More than the pot.** Bets more than there is in the middle, mostly on the river, and mostly with a hand that cannot lose. |
| A♠ | The last carriage | trap | **The slow trap.** Has a very strong hand and acts as if it were nothing special. They check, they call, and they wait for the last card. |

## The shapes

`season` duel standings, 10 evenings, the last one counts double. `cups` standings by place. `run` you keep your chips, every evening has a `must` of the kind stack, net or top. `long` everybody keeps their chips, an evening is an hour. `ladder` one opponent after the other, every evening has a `must`. `evenings` the same with any people you like: every evening stands for itself (good for second visits). `exam` hands that are written beforehand (`rule.deals`, `rule.even`), the `must` is of the kind clean. `job` a sum by a certain day (`need`, `step`, `purse`, `mul` at the answers). `mystery` a clue every evening (`clue: [the good one, the other one]`), `liar`, `ask`, `gate`, `wrong`. `pairs` you have a partner (`rule.mate`), the `must` is of the kind team. `grades` like `evenings`, but an evening is a grade, from the 1st to the 8th (`schoolhouse.js`). `pages` the same, and an evening is a page in a book (`hush.js`). `echo` like `evenings`, for a stop in which somebody plays the way you have played before (`echo.js`, see "The echo"). `festival` like a run, an evening is a day. `hunt` the same, but the hands that you win count, not the chips (`{ k: "most", n: 2 }`: be one of the first 2 in hands won). `three` a season for 3, see below. `hut` like `boats`, but the number of seats and the crank can change from evening to evening (`smallblind.js`).

In a season and in knockouts everybody of the 5 sits there every evening, because it counts for the standings. In a season for 3 it is 2 of them, and the other 3 play at a second table beside yours. You see how their chips go up and down. The most chips at a table bring 3 points, the second most 1, and good play brings 1 more. It takes 10 evenings of the kind `night`, so that everybody plays with everybody. The order, as places in `who`: 1 and 2, 3 and 4, 5 and 1, 2 and 3, 4 and 5, 1 and 3, 2 and 4, 3 and 5, 4 and 1, 2 and 5. An evening can change that with `who: ["a", "b"]`, but every pair should come once. Whoever is not at your table cannot be in a task or in a written hand of this evening. They can call something over from the next table (`ev`). Elsewhere `who` can be anybody: ids, or strangers by kind: "+callers", "+rocks", "+wild", "+solid", "+mix", "+good", "+minds".

## What an evening can have

Everything here is used in `pinestreet.js` (exam) and `halfway.js` (pairs). Look there first.

- **Hands written beforehand.** `rule: { seats: 1, even: 1, hints: 0, mute: 1, deals: { 3: { pos: "BTN", me: "9h9c", run: "7d4s2hJcKd", with: { BB: "AsJs" }, so: "f f f", t: "...", x: "...", who: "abel" } } }`. `pos` is your place at the table (order before the flop: UTG HJ CO BTN SB BB), `me` your cards, `run` the 5 shared cards, `with` what others hold, by their place at the table or by id. `so` are moves that are played before you take over: `f` fold, `x` check, `c` call, `r6` raise to 6, `b12` bet 12. They may be yours, too: "f r6 c f c x b12" begins on the flop. `t` is said before the hand, `x` after it, by `who`, or by whoever the evening is about. What is said before must not tell what to do.
- `seats: 1`: everybody has a chair of their own, in the order of `who`, the first one right after you. Then a written hand can name people ("Lova raises"). `even: 1`: the same chips for everybody before every hand, so luck counts for little. `mute: 1`: no grades until the evening is over. `clock: 20`: seconds for each move.
- **A question about a hand that is over.** `quiz: [{ h: 3, who: "abel", t: "...", o: [["answer", 1, "what comes back"], ["answer", 0, "..."]] }]`, 2 to 4 answers, one of them right (1). The task: `{ k: "quiz", n: 3 }`.
- **All cards are black** (`ink: 1`): the red ink has run out, and hearts and diamonds can only be told apart by their shape. Used in `paperstreet.js`, for one evening in the whole journey.
- **Something at the table cannot be right**, and you have to say so in that hand: `{ k: "stop", at: [4, 10], n: 1, who, t, r: "you were right", x: "you were wrong" }`. `at` are the hands in which it is so, for example with the same card twice in `deals`. When a card is there twice only for the story, write `odd: 1` into that hand.
- **A rule that changes during the evening.** `turns: [[8, { ante: 3 }], [15, { bomb: [1, 4] }]]`: from hand 8 on there is an ante, from hand 15 on everybody pays before every hand, and the ante is gone again. It works for blinds, ante, bomb, btn, bonus, clock, hints, rake and ink. The page only says that the rule changes and when. What changes, somebody has to say in `ev` after the hand before.
- **Chips for the others.** `rest: 260`: all the others sit down with 260 chips, and you keep what you carry along. For a run or a festival, where `stack` would be wrong for you.
- **A boat with too few seats.** `rule: { boat: 3 }` in a knockout game: it is over as soon as only 3 people have chips, and all 3 are on the boat, however few chips they have. Ask for it with `must: { k: "spot", n: 3 }`. The shape `boats` is made for it: no standings, and the number of seats can change from evening to evening. When it is something else than a boat, `on: "basket"` says so in the rules (`on: "elevator"` works too), and the shape `balloon` explains it with a basket (`topbank2.js`).
- **Everybody brings something else.** `bring: { me: 260, elvira: 90, gunter: 320 }`: everybody begins with a different number of chips. Whoever is not in it gets the usual ones. It is made for all-ins with side pots (`topbank2.js`).
- **They have heard of you.** `fame: "wild"`: from the first hand on the table believes that you bluff all the time, so they call. `fame: "tame"`: they believe that you never do, so they fold. What you do yourself changes it slowly.
- **One hand with everybody.** `guests: { nell: { me, him, run, t, x }, ... }`: they sit down one after the other, only the 2 of you, one hand each. Used in `saturday.js`. In a written hand `chips: { nell: 60 }` says what somebody has in front of them.
- **The torn deck on the table** (`torn: 1`): the page says from which places your 2 cards come. Only for the ending.
- **The same hour once more.** `twice: 1`, for one long night: everybody sits down again with the chips they had before the last hour, not with the ones they have now.
- **The light goes out.** `lamp: 4` in a written hand: when 4 cards lie on the table and another one would come, the hand is over and everybody takes back what they have put in. Used in `carriage.js`, for one hand in the whole journey.
- **Before the flop.** `{ k: "often", n: 10, raise: 1 }`: come in by yourself in so many hands, here with a raise. `{ k: "few", n: 6 }`: in no more than so many. Both take `from` and `to` when only some hands count.
- **Money and conditions.** An answer to a question before the evening can cost something and can ask for something: `purse: -40` (in a job), `coin: -1` (a wooden coin), `if: "mark"` or `if: "!mark"` (the answer is only there when the mark was set, or was not). It can also give something: `coin: 1`, `hints: 3`, `know: "ada"` (you know the habit of this person). A job can say what a chair costs: `mine: 300` in the rule, `mul` in the answer.
- **A card that is not what it seems.** `shows: "8d"` is what is printed on it, `copy: 1` means that the real one is with Hart.
- **A partner.** `rule: { mate: "gunda", pairs: [["mo", "sixten"], ["ria", "lova"]], hush: 1 }`, `hush` when nobody tells you who belongs together. The page draws what you 2 have together, and the button for the sign.
- **Somebody plays by a list that you know.** `rule: { label: { zenobia: { t: "a pair, or 2 cards from the 10 up. ...", keep: "22+, ATs+, ATo+, ...", raised: "TT+, AKs, AKo" } } }`: before the flop this person plays exactly by the list, so the player knows what they can hold when they stay in, and the coach does not. `keep` counts as long as nobody has raised, `raised` after a raise. Both are written like the starting hands in the lessons (`parseRange` in `poker.js`). Where it costs nothing they always stay, and as the first one in they raise, unless their style is `station`. `t` stands next to the table the whole evening. In `nightbell.js` the answer to the question before the evening decides which label it is. The tools follow the coach, so a task that needs the label looks harder there than it is.
- More than one keeper: `boss: "Mo and Ria"`. The last one in `who` still has to be one of them. `s` in the match says what it is about when it is not a duel.

- **Thick and thin ice.** `rule: { ice: 1 }`: the first 3 cards of every hand never go well together. `ice: 2`: they always do. It is the dry and the wet flop from the lessons (`texture` in `poker.js`), and an evening with only one of them teaches the difference in an hour. It can change in the middle of an evening (`turns: [[8, { ice: 2 }]]`). `stamp: "aksel"`: this person says after every hand which of the two it was. A task can ask for it, too: `{ k: "win", ice: 1 }`, `{ k: "brake", ice: 2 }`. Used in `mirrorlake2.js`.
- **4 cards for everybody** (`rule: { four: 1 }`): the game of the Omaha table. Exactly 2 of the 4 count, and no raise is bigger than the pot. Everything else works as always: written hands (then `me` and `with` have 4 cards each), `ice`, `bomb`, the match, the tasks. `four: 0` says that it is 2 cards tonight, for an evening that goes back and forth: `rule: { four: 0, turns: [[7, { four: 1 }], [13, { four: 0 }]] }`. 2 tasks are made for it: `{ k: "win", nuts: 1 }`, win with the best hand that anybody could have, and `{ k: "lay", cat: 2 }`, fold 2 pair or better (3: three of a kind, 4: a straight) when it is beaten. Nobody at such a table has a scheme (`ploys`), because all of them are about 2 cards. The coach thinks for a quarter of a second after the flop there, so measuring takes longer. Used in `swan.js`.
- **Somebody gives you a name.** `rule: { nick: { who: "lore", at: [6, 12, 18], as: { lag: ["Matti", ["“Matti,” says Lore to you. “One at a time.”", ...]], tag: ["Vroni", [...]], station: ["Pelle", [...]], rock: ["Onno", [...]] } } }`: after these hands somebody calls you by one of 4 names, and which one depends on how you came in since the last time: many hands or few (40 out of 100 are many, as in the lesson), and mostly with bets and raises or mostly with calls. These are the 4 kinds of player, for once seen from the other side. At least 5 hands lie between 2 names, and every name has a few sentences, so that they do not come again so soon. 2 tasks are made for it: `{ k: "nick", all: 1, n: 3 }`, be called by 3 different names in one evening (or `of: "lag", n: 2`, 2 times by this one), and `as: ["tag", "rock"]` in a `win`: win such a hand as long as you are called that. The last name of an evening stays as a mark: `{nicklag?...}`, `{nicktag?...}`, `{nickstation?...}`, `{nickrock?...}`. Somebody who follows the coach is Vroni in 6 of 10 cases, a beginner is each of them about equally often. Used in `schoolhouse.js`.
- **Somebody asks what happened before.** `rule: { recall: { ask: "rainald", of: ["win", "first", "own"], t: ["Rainald opens one eye. “{q}” he asks."], ok: ["“{said},” writes Rainald."], no: ["“{said},” writes Rainald. “{right},” whispers Tomke."] } }`: after every 2nd or 3rd hand somebody asks about the hand before that one (`back: 2`: 2 hands before), and the next hand waits for the answer. Nothing on the page tells it any more, so you have to have kept it in mind, also when you had folded. That is what makes it different from `saw`. The questions and the answers come out of the hands themselves (`PAST` in `places.js`): `win` who got the pot, `first` who raised first before the flop, `flop` how many saw the first 3 cards, `card` which card came last, `pot` how many chips lay in the middle, `cat` what it was won with, `own` what you had yourself. `{said}` is the sentence that is written down, `{right}` how it really was. At least 6 `t`, 4 `ok` and 4 `no` are needed, so that they do not come again so soon, and with `own` also `mine`, wrong answers that nobody else can correct.
  - The task: `{ k: "recall", n: 4, miss: 2 }`, 4 right answers and no more than 2 wrong ones. In 18 hands there are 6 to 8 questions.
  - `pay: ["eberhard", 4, "Under the table 4 chips come over to you."]`: whenever you name this person, right or wrong, they push so many chips over to you. For an evening in which the truth costs something. `of` may only have `win` and `first` then.
  - **A book that stays.** `book: "The last 8 pages"` in the stop and `page: "A train has stopped."` in every evening: after the evening and on the page of the stop you see what is written there, on top the line of the story, below it everything that you have told, right or wrong. Used in `hush.js`.
- **The echo: somebody plays the way you have played before.** `rule: { echo: { aziza: 1, neven: 2, hannah: 3 } }`: this person plays the way you have played the last time (1), the time before that (2) or 3 times ago (3). The stop needs `echo: "What the valley has heard"`, the heading of the card that tells it after every evening and on the page of the stop. So every evening has 2 sides: what you win tonight, and whom you meet tomorrow.
  - What is copied (`s.ears`, `way` in `places.js`): one of the 4 kinds of player (how many hands you came in with, more bets and raises or more calls), how easily you let go after the flop, how often you bet, and how big. The habits stay within narrow limits, so nobody can build an opponent who gives everything away, and whoever scores 88 or more meets somebody who thinks (`mind`).
  - An evening should always ask for chips or a place as well. Then an easy opponent for tomorrow has to be paid for tonight.
  - The task: `{ k: "sound", is: ["lag"] }`, play tonight like one of these kinds, or `{ k: "sound", not: 1, net: 0 }`, in another way than the last time, and without a loss. While you play it says how it looks so far.
  - The texts know it, too: `{echolag?...}`, `{echotag?...}`, `{echostation?...}`, `{echorock?...}`.
  - `wake: { who: "aziza", from: 7, style: "lag", mind: 1 }`: from this hand on somebody plays in a way of their own. An event in the hand before has to say so. Used in `echo.js`.
- **The rack: before every hand you choose your 2 cards.** `rule: { rack: { ask: "lucien", of: ["AcKc", "QhQd", ...], first, t, fit, rest, none, much, poor, rag } }`: all the pairs of the evening hang on a rack, every pair only once, and the page tells you on which chair you sit in the next hand. So a pair of kings costs something: it is missing later, on a chair where nothing else would have been enough. The click on a pair starts the next hand at once, and what `ask` says about it stands above that hand.
  - What counts (`suits` in `places.js`, by the charts of the lessons): right is a pair that comes in from this chair for the first time (`fit`). A better one would have been good enough further in front, too. Also right: `rest`, everything thinner would be too thin there, `none`, too thin for this chair, but nothing warmer is left, `rag`, good for nothing, on a chair where letting go costs nothing (so not in the blinds and not on the button), and `saved`, the best one, right before somebody else takes it. Wrong are `much`, too good for this chair, and `poor`, too thin. With 2 players it is one of the best 3, and one of the best 4 against what the other one is wearing. The words can use `{own}`, `{cards}` (what would have been enough) and `{n}` (how often you win against it). A list may also have 3 parts, for the seats in front, the late seats and the blinds. `first` is said to the first pair, which the house has chosen.
  - The task: `{ k: "nod", n: 9 }`, choose right so many times. `say`: these words for every choice, because somebody keeps it to themselves, and it is counted at the end.
  - What can be different: `low: 6`, the last 6 of the list hang on a lower rail (task: `{ k: "win", low: 1, n: 2 }`, win with 2 of them). `take: ["bertrand", 1]` with `gone` and `saved`: after every hand this person takes the best one that is left. `wear: "dorian", top: 6` with `worn`: this person chooses before you, one of the best 6, you see which one, and the pairs are good for beating it. `for: "pauline"`: you choose for somebody else, and your own cards come out of the deck. `tags`: instead of the cards only a few words hang there, in the order of the alphabet. `again: 1` with `load`: as soon as hardly anything is left, everything hangs there once more. `paid: 1`: a closed bag hangs at the end, and nobody gets it, or `paid: ["AcAs", "lucien", [6, 14]]` with `look`: this person wears it in these hands.
  - 18 to 22 pairs for 18 hands, from very good to very bad, no card twice. With too many good ones the pots get so big that the evening is over early. In a duel the blinds go up every 9 hands. The coach does not grade a move against cards that you have seen. Used in `tailor.js`.
- **You say when the blinds go up.** `rule: { boat: 3, crank: { who: "me", late: ["The first boot is floating. Tilman turns the crank."] } }` in a knockout game: the blinds do not go up by themselves. Whoever has the crank says after a hand that they do, and at the latest it happens after so many hands (the third number of `f`), with one of the lines in `late`. The page then shows for everybody how many big blinds they have now and how many after a turn, so the player sees whom it hurts. `who` can be somebody else: they turn it as soon as they have clearly more than most, and say one of the lines in `t`. `who: "most"` and `who: "least"` give it to whoever has the most or the fewest chips after this hand, so it wanders, and the player may have it, too.
  - `dawn: 30`: after hand 30 it is light. When more people have chips then than there are seats, nobody gets one. So somebody has to turn quickly enough.
  - Tasks for it: `{ k: "crank", n: 2, lead: 1 }`, turn it 2 times while nobody has more chips than you. `{ k: "crank", n: 2, thin: 10 }`, turn it 2 times so that somebody else has fewer than 10 big blinds then, and you do not. `{ k: "when", from: 20, to: 32 }`, the seats are decided between these 2 hands, and one of them is yours.
  - It needs more chips than usual: with 1,500 each a game is over after 15 to 20 hands, with 2,500 after about 25, with 4,000 after about 28. Used in `smallblind.js`.
- **4 people exchange their plans.** `rule: { fresh: 1, secret: [the 4], play: { magnus: { style: "tag", mind: 1, ploys: { needle: .95 } }, ... } }`: everybody keeps their style and gets the scheme of somebody else. `fresh: 1`: what the notebook knows about them belongs to another evening, so it begins on an empty page, and afterwards the old notes are back. The task: `{ k: "whose", of: [the 4], plan: [the scheme that each of them is known for], is: [whose plan each of them has tonight], slip: [the same in a few words], t }`. Beside the table stand the slips and 4 rows of names, and every plan can be given out only once. Nobody may have their own: whoever sees 2 loud plans (`needle`, `shows`) can work out the other 2. 24 hands, because it takes a while until everybody has shown something. Somebody who keeps notes is right in 75 to 85 of 100 nights. The test checks that the plans, the slips and the people belong together. Used in `four7.js`.
- **Everybody plays a part.** The same task without 4 known plans: `{ k: "whose", of: [who plays], is: [the scheme of each of them], parts: [[scheme, name, in a few words], ...], t }`. The parts lie on the table with a name of their own ("The buffet guest: takes what nobody is guarding"), and behind every person stand the names of all parts. What makes the evenings different: one part more than there are people (then something is left over), `twice: 1` for 2 people with the same part, `"none"` for somebody who has no part (their `ploys` is `{}`, write `["none", "No part", ""]`), a part that is about the player (an id that is no scheme, for example `"you"`). `head` and `verb` change the words above the parts and between the person and the buttons. Works as a `must`, too. It needs `rule: { fresh: 2, secret: 1, play }`: `fresh: 2` says that nobody plays the same as last time. The parts can also be about the story and not about a plan, with ids that are no schemes (`moor.js`: who has hummed in the fog, whose hand was it). Then it needs no `rule` at all, and the answer is in what was told and seen on the evenings before.
  - How hard it is depends on the schemes, not on the number of people. `node tools/test-schemes.js` knows who can be noticed with what (`FITS`). Words (`needle`, `truth`, `liar`, `actor`) and time (`clock`, `reach`) are seen after a few hands, seats and answers before the flop take about 20 hands, `over`, `lead`, `resteal` and `rush` more. All of them have to be right (no `need`), otherwise good players are right in 95 of 100 evenings.
  - `told: 1` next to `ploys` in `play`: they have told you what they are going to play. It stands in the notes from the first hand on, and the coach counts on it. For an evening in which you use it and do not look for it.
  - **Somebody puts the part down in the middle.** `play: { veronica: { style: "station", ploys: { role: .95 }, turn: { style: "lag", mind: 1, at: 9 } } }` and `{ k: "stop", see: "veronica", at: [10 to the last hand], n: 1, b: "Thank you, that is enough", ... }`. `b` is what stands on the button, `see` tells the machine that measures whom it has to watch. There is one try, and before hand 10 it is too early. All of it is in `somebody.js`.
- **Tasks that came later.** `brake`: no single hand costs more than n chips. `cool`: after a hand that has cost you a lot, the next one without a mistake. `stay`: how many of 100 bets after the flop you answer. `all`: at the end everybody at the table still has chips. `most`: win more hands than the others, however small. `lay` with `own: 1`: you had bet yourself before you folded the pair. All of them are explained in `site/js/nights.js`.
- **Pairs of hands** (`deepend.js`): the same place at the table and the same cards twice, and the second time one thing is different: who raises, what it costs, the 4th card, or one card in your hand. Mostly the best answer changes with it, and in 1 pair of 4 it stays the same, so turning the first answer around does not help. The task for it: `{ k: "key", n: 6 }`, in 6 of the written hands your first move has to be the right one: the best, or the same kind of move without a mistake. `node tools/spread.js deepend 24 -1,1 all plain` shows what somebody gets who knows only the first courses (-1) and what somebody gets who decides like the coach (1): it should be 0 and 100. `fullcircle.js` does it with both sides: the same cards on the table and the same moves, first from one chair and then from the one across from it, with other cards in all the hands. `big: 1` in the task: where the coach bets, a bet only counts when it has at least 85 of 100 of that size. The hands follow each other, and what the others have seen of you changes what is right, above all for a bluff at the end. So look at them in the order in which they really come, and put a bluff raise at the beginning.
- **Fewer places than people, hand by hand.** `rule: { seats: 1, even: 1, raft: 3, deals }` with 3 others at the table: every hand is the end of a tournament with other chips (`chips: { me: 14, kiri: 60, britta: 60, farid: 6 }`), 3 of 4 get a place, and the coach counts places and not chips. With 2 aces a fold can be right there.
- **Somebody asks why you have bet.** `rule: { why: { ask: "ilian", count: "irmela", t: ["“Why?” asks Ilian. He means your {n} chips {s}."] } }` together with the task `{ k: "why", n: 2 }`: after a hand `ask` asks for the reason of your last clear bet after the flop, and there are only 3: somebody with less should pay, somebody with more should let go, or both at once (they let go, or your card still comes). The coach has counted before the bet which one it was, `count` says the numbers. `{n}` is your bet, `{s}` "on the flop", "on the turn" or "on the river". `miss: 2`: with more wrong answers than that it is over. `all: 1, n: 2`: every time another one of the 3. Nobody asks when the reason is not clear, and nobody asks any more when the task is done. In an evening there are about 3 such questions, so ask for 2. Example: `roomseven.js`.
- **How often does a call have to work?** `rule: { odds: { ask: "meinhard", count: "leonhard", t: ["“{n} chips,” says Meinhard, “and {p} lay in the middle.”", ...] } }` with the task `{ k: "odds", n: 2, miss: 2 }`: after a hand in which somebody has bet after the flop and you called or let go, `ask` wants to know how often you have to win there, so that it pays. `{n}` is what the call cost, `{p}` what lay in the middle, `{s}` "on the turn". 3 answers, and `count` works it out in the end, with how often you really win there. It only asks when the price comes close to a number that one can say, like 1 time out of 4. About 3 or 4 questions in an evening, so ask for 2. Example: `tollbooth.js`.
- **You watch the tables before you sit down.** `c: { look: 30, t: "...", o: [{ l: "With the dead, next to the radiator", pays: 65, who: ["wiltrud", "+callers", ...], r: "..." }, ...] }`: every table that you can choose plays 30 hands without you, for real, and the page shows what one sees from the door: how many people see a flop, how many of 10 hands are raised before it, and how large a usual pot is. Nothing says who plays well, so the texts may give a table a proud name and mislead. `pays` is what somebody who decides like the coach takes home there on average (`node tools/tables.js <id> 320` counts it, round it to 5), and after the evening the page shows it for all tables, times `mul`. The task for it: `{ k: "seat", t: "Sit down at the table where there is the most to win for you." }`, only where the best table is at least 10 chips ahead. What the kinds are worth in 18 hands: 5 who call too much 70 to 90, 4 wild ones and a caller 45, a mixed table 45, rocks 25, good players 5 to 25. Example: `studio.js`.
- **What have you seen?** `rule: { saw: { ask: "zbigniew", t: ["“You were a visitor in that hand,” he says.", ...] } }` with the task `{ k: "saw", n: 3, miss: 2 }`: you have folded before the flop, the others play on, and afterwards this person asks one thing with 3 answers. Who raised first, how many saw the flop, who bet first after it, what somebody did on one street, how large the first raise was. The question comes out of the hand itself (`seen` in `places.js`), never the same kind 2 times in a row, and the log of the hand stays closed until you have answered. The lines in `t` end before the question, which is added. It takes 4 people or more at the table: with 2 nobody can fold and go on watching. Used in `untouched.js`.
- **When do you go home?** `rule: { bus: { n: "car", at: [8, 16], fee: 8, hours: [["bennet", "sibo", "ortrud"], ["ortrud", "hajo"], ["bennet", "sibo"]], pays: [20, 0, 30], stops: [{ who, t, go: ["what you say", "what comes back"], stay: [..] }, ...] } }` with the task `{ k: "home" }`: after these hands a car (or a bus, whatever `n` says) leaves, and the player decides if they go home with it. In every hour other people sit at the table (`hours`, one more than `at`; an hour can be `{ who: [..], hot: [..] }` for somebody who is angry from then on). Whoever stays pays the `fee` for the next hour. `pays` says what an hour is worth to somebody who decides like the coach, without the fee: `node tools/tables.js <id> 240` counts it, and one way home has to be clearly the best (8 chips). In the end the page shows what every hour was worth. The texts at a stop say who gets up and who sits down, and they never say who plays well. See `onemore.js`.
- **Which of 3 hands was it?** `rule: { lineup: { ask: "gundula", t: ["Gundula puts 3 pairs of cards on the table. One of them is what {who} had.", ...] } }` with the task `{ k: "lineup", n: 3, miss: 3 }`: after a hand in which somebody had to show nothing, you see what they did, street by street, and 3 hands. One is the real one, and it is only asked when it fits. Until you have answered, their cards stay closed at the table and in the review. The other 2 were crossed out by one of their moves, and the answer says by which one. It counts with `told.js`, the way the tools of the Expert lessons do. 5 or 6 questions in an evening, also about hands that you did not play. Example: `wrongstation.js`.
- **In the dark.** `rule: { dark: 8 }`: you do not see your own 2 cards until the hand is over, and 8 times in the evening you may feel them (a button next to the moves, "Feel your cards, 8 beans left"). They stay open to the end of that hand. `dark: 0`: no beans at all. As long as they are closed, no word on the page and no voice says what you have, there is no hint, nobody grades the move ("In the dark"), and it counts neither for the score nor for the player's file. The others play as always and know nothing about it. Tasks: `{ k: "win", n: 2, blind: 1 }` counts only hands in which you have not felt your cards, together with everything else that `win` can ask for (`pos: "late"`, `flop: 1`, `bets: 1`, `pot: 12`), and `{ k: "spare", n: 2, net: 0 }`: 2 beans are left at the end and you are not down. With `turns: [[9, { dark: null }], [15, { dark: 1 }]]` somebody turns on the light for 6 hands and turns it off again; the beans are kept. The machine that measures plays the seat and the price there: it raises from the last seats when nobody has come in, bets half of the pot once, and spends a bean when the pot gets big (`dark` in `tools/nights.js`). At .6 it wins 2 blind hands in 20 about 6 times out of 10, and one after the flop just as often. Example: `mole.js`.
- **You are the host.** `calls: [...]` in an evening: something has to be decided in the middle of it, after a hand, and the next hand waits for the answer. `{ h: 5, who: "otmar", t, o: [...] }` comes after hand 5, `{ out: 1, n: 3, t, o: [...] }` as soon as somebody has lost everything, no more than 3 times. In an `out` call `{who}`, `{he}`, `{him}` and `{his}` stand for that person, and when 2 are out after the same hand, both are asked about. An answer is `{ l: "what you say", r: "what comes back" }` and what it changes: `give: 40` (of your own chips, for whoever is out, and only offered when you have 20 more than that), `box: 100` (new chips), `turn: { blinds: [2, 4] }` (other rules from the next hand on), `last: -4` (so many hands fewer, or more), `calm: "otmar"`. At least one answer costs nothing. `good: 1` is only for the machine that measures. There is no right or wrong, and nobody grades it. `each: 150` at a place: everybody begins with so many chips, also somebody who comes later in a long night. Example: `openhouse.js`.
- **Tasks about the others.** `won`: everybody else at the table wins so many hands (`n`), or only the people in `of`. `stand`: nobody loses everything before hand `to` is over. `gain`: `who` has won at least `n` chips at the end, no matter from whom. `about`: you have won no more than `n` chips and lost no more than `n`. `all` and `keep` belong to them, too. Somebody who folds everything gets far with these, so put a task next to them that needs chips.
- **The size of the pot, the size of the bet.** `{ k: "win", under: 14 }`: win a hand whose pot had no more than 14 chips, for a place where small pots count. `{ k: "win", big: 1 }`: after the flop you put in more at once than there was in the pot, `big: 2` more than twice as much.
- **Somebody asks a second time.** `{ k: "win", second: 1 }`: the same person has bet or raised on 2 streets after the flop, you did not let go, and you won. `{ k: "lay", second: 1 }` is the other side of it: you folded a pair or better to such a second bet, and it was right. Used in `clocktower2.js` and `mosswood2.js`.
- **Guests.** Somebody who comes only for an evening stands in `guests`, with a face and a habit like everybody else, and in `who` of that evening. They may sit there in `cups` and `season`, too: then they take the chair of one of the 5, and whoever is not there gets no points that evening.
- **More than one may play the match.** `top: 2` lets the first 2 of the standings play for the card. The explanation of the shape says so by itself.
- **An answer that changes the evening.** An answer (`o`) can have its own `rule`, `aim`, `must`, `who`, `f`, `mul`, `purse`, `coin`, `hints`, `know` and `mk`. Then the same evening asks for something else, depending on what you said.
- **Somebody from another place.** `known: 1`: one of the 5 lives somewhere else and is already in the game. They stand in `who`, but not in `people`. The number says how many there are.
- **The ending** has marks of its own: `final: 1`, `needs` (the place that has to be over before), `turns` (the place whose card is not what it seems) and `seven` (what is told about the real card). Only `saturday.js` uses them.

## The second visit

When enough other cards are yours, somebody from a place writes a letter, and you go there once more. `site/tales/mill2.js` is the first one, read it before you write yours.

```
Pl.add({ id: "mill2", of: "mill", after: 11, shape: "mystery", mid: 3, hints: 5, lesson: "tour-bubble",
  line, skill, how, letter: ["bram", "..."], now: { bram: { habit, beat, sign, own, first, up, down } },
  a, b, parts: [6 evenings], match: { ... }, chair: ["title", "what the keeper says"] });
```

- Name, place, colors and people come from the first visit. It is a file of its own, `site/tales/<id>2.js`, with a line in `site/index.html` after all the first visits.
- **The trouble grows out of the first story.** What you did there has changed something, and not everybody is happy with it. At the mill it is warm everywhere now, so nobody comes any more.
- **It asks for more than the first visit**: another shape, another skill, and a lesson from the second half of the school (`adv-`, `pro-`, `tour-bubble`, `tour-icm`, `read-ranges` and so on). No evening has a task that the first visit had in the same form.
- **People have changed.** Everybody comes back with a new scheme by themselves (`next`). `now` says who has a new habit. It is unknown again and has to be found out again, and whoever relies on the old one is in trouble. 1 or 2 of the 5 are enough, the keeper is a good choice.
- 6 evenings and a match, `after` about 10 cards more than the first visit. Every clean first visit takes 1.7 hours, a second one about 1.
- There is no card. In the end the keeper promises to come on the last Saturday of the year, to the waiting room above platform 1 (`docs/world.md`), and says why, in their own way. `chair` tells that. Nobody knows there who the woman in uniform is, but some of them guess it, and the conductor may say half a sentence in `b`.
- New people are allowed (`people`, and then `who`), when somebody has left. The keeper stays.
- **One hand for the last Saturday.** `last: { me: "QdQc", him: "KhJh", run: "Jd8c3s5hKs", t: "...", x: "..." }`. On that evening everybody who has come plays exactly one hand with you, only the 2 of you. Choose cards that fit the story of the place and that ask the student for the skill of the place once more. The student has to be able to win it, or to lose less than others would. `t` is said before it, `x` after it, however it ends. The woman in uniform is there that evening, so the keeper may see her.

## The second season at home

The rooms of the home town have written nights too (`site/tales/home.js`), and for each room there is a second season in a file of its own: `kitchen2.js`, `bar2.js`, `club2.js`, `casino2.js`, `big2.js`.

```
Nt.more("kitchen", [ 10 nights ]);
```

- The nights come after the ones that are there, against the same 5 people in the same order. The order never changes, because progress is kept by their number. They are told in the next season that somebody plays there, also with an old save.
- 10 nights tell one small story from beginning to end, about everyday things. It can be played before the journey or after it, so it gives nothing away and does not depend on anything.
- An answer before a night can only change the `rule`, not the task. `test-career.js` has the list of the rules that work at home.
- Difficulty: `node tools/nights.js kitchen:11 60 .8` plays night 11. The task should be done in 30 to 85 of 100 evenings. Then `node tools/test-career.js texts` and `node tools/test-career.js nights 1`.

## A favor

Whoever trusts you at home asks you for something bigger one day: a small chapter in the home town, 3 evenings and a match, about 30 to 40 minutes. `site/tales/favorsam.js` is the first one, read it before you write yours.

```
Pl.add({ id: "favorsam", favor: "sam", name, line, skill, shape: "evenings", lesson, how, hints: 4, f: ["night", 16],
  who: ["edda", "nico", "gus", "sam", "ronnie"], people: { ronnie: { ... } }, a, b, parts: [3 evenings], match, gift: ["title", "what they give you for it"] });
```

- The 16 people with 2 missions (`site/js/missions.js`) can ask for one, one favor each. It opens as soon as both missions are done, whatever else has happened, so it gives nothing away about the journey and does not depend on it. Whoever asks may only talk about things that everybody at home knows.
- The file is called `favor<id>.js`, and its place in `site/index.html` is among the first visits.
- **It is about the one who asks**: something small and human that has bothered them for a long time, and that has to do with who they are at the table. It needs a reason why it takes a game of poker, and a turn that nobody expects.
- `who`: most of them are people from home, the opponent of the match comes last. At most 1 new person per favor, in `people`, with everything that a person of a place has. An evening can have its own table (`who` in the evening).
- The people from home keep their habits and the schemes they have (`site/js/schemes.js`). When somebody plays another one for an evening, `rule: { play: { gus: { style, own, ploys } } }` does it.
- There is no card, no letter and no middle: whoever has no coins left begins again. In the end there is the gift: a thing that stands for what has happened, and no advantage.
- The lesson fits the room: the kitchen takes the ones for beginners, the big game the ones for experts.

## Four of a kind

When all 4 cards of a rank are yours, their 4 keepers get on the night train on the same night, and the long table in the dining car is set. There are 13 of these nights, one for each rank. `site/tales/four2.js` is the first one, read it before you write yours.

```
Pl.add({ id: "four7", four: "7", name, line, skill, shape: "long", lesson, how, hints: 4, f: ["night", 18],
  who: ["magnus", "mila", "zeno", "gregor", "the kicker"], people: { ... }, a, b, parts: [3 hours], match, gift: ["title", "what you take along"] });
```

- **A poker hand has 5 cards, so there is a 5th person: the kicker.** They do not belong to the others, and they change everything. They come last in `who`, and the match is against them. A new person, or somebody from another place with a reason to be on this train.
- **What do these 4 have in common without knowing it?** That is the story. The first hour shows it to the reader, the 5th person puts it in danger, and it is different from what everybody has thought. It is one night with one trouble, and it ends when they get off in the morning.
- It opens between 25 and 46 cards. The first visits of all 4 are over then, so what is told there is known. The second visits and the last Saturday may be over or not: do not depend on them, and do not give anything away about them.
- Shape: `long` fits best, 3 hours of 18 hands, and everybody keeps their chips. The dining car is the place, the train is moving, and what goes by outside belongs to it.
- **The player knows these people.** They have their schemes, and what was found out about them is in the notebook. So the tasks ask to use that, and the lesson is one for experts (`pro-`, `adv-`, `rt-`, `tc-`, `lc-`). `aim: { k: "each", of: [the 4], need: 3, n: 5 }` is done when so many of them have lost at least n chips in a hand that you have won.
- No card, no letter, no middle, and the gift is a thing and not an advantage. The aces have only 3 keepers, because you have won the ace of clubs yourself.

- What is there: `four2.js` (Rupert, an inspector who wants to close the stops), `four7.js` (Delphine, an interpreter who says out loud what everybody means. In the 2nd hour the 4 exchange their plans).

## A stop without a card

A place beside the line: `site/tales/swan.js`. It has people, evenings and a match like every place, but no card, no second visit and no seat on the last Saturday, so nothing changes about the 52 cards. Somebody can finish the whole journey without it.

```
Pl.add({ id: "swan", extra: 1, course: "omaha", after: 20, why: "Everybody gets 4 cards there, and the course explains how that works.",
  done: "Both swans are lit", chair: ["title", "what you take along"], ... });
```

- It opens with so many cards (`after`), or as soon as the course (`course`) is finished, also for somebody who has no card yet. `why` says on the closed page what the course has to do with it.
- A stop without a course leaves `course` out, and then `why` says what the player will do there. It only opens with the cards.
- `chair` is told after the match, in the place of the card. `done` is what the line says about the place from then on. The keeper promises nothing.
- It needs a reason why there is no card, in the first text. At the Swan the conductor has never been inside. Somebody Else once sent her somebody who said that he was the 5 of spades.
- What is there: `swan.js` (4 cards for everybody), `somebody.js` (an office that lends out people: every evening you say who plays which part, and in the end somebody plays you), `mole.js` (a restaurant in complete darkness: you do not see your own cards), `openhouse.js` (one long night as the host).

## Finding the right number

Do not guess how many chips or hands a task should ask for. Write a first number, then measure:

```
node tools/spread.js pinestreet                 how far 3 kinds of players get in every evening (about 40 seconds)
node tools/spread.js pinestreet 60 .6 3,4       only the evenings 3 and 4, only the player in the middle
node tools/spread.js pinestreet 40 1 9 plain    somebody who always decides like the coach and does not go for the task
node tools/places.js pinestreet 24 .6           the whole place with coins, going back and the match
```

- What the evening asks for (`must`): the player in the middle (.6) reaches it 55 to 85 times out of 100. The task (`aim`): 20 to 80 times.
- Somebody who decides like the coach 6 times out of 10 has 80 to 88 percent in an exam, so `clean` needs 78 to 82 there.
- The last line of the 4 shows if a task asks for something that the coach calls a mistake. In an exam that must not be so. Elsewhere it may, if the story is about it.
- Chips after 20 hands are mostly luck. "Do not lose more than 40 chips" is reached by 60 to 70 out of 100, "win 40" by 35. So let a task ask for something that somebody does, more often than for a sum.

## What a place has to pass

1. `node tools/test-places.js texts`, `node tools/test-schemes.js texts` and `node tools/test-places.js whole 2 <id>`: all good.
2. `node tools/places.js <id> 24 .3`, then `.6` and `.85`. Without going back to the middle: 35 to 55% for .3, 58 to 78% for .6, 80 to 97% for .85. Matches won at .6: 45 to 70%. At .6 no `must` under 35% or over 90%, no task under 12% or over 85%, and the tasks differ in difficulty.
3. `node tools/hours.js`: 2 hours and more of new content.
4. `node tools/t/journey.js site <id>`: opens all its pages in both looks, on a computer and on a phone, and looks for texts that do not fit.
5. Read the whole place aloud once more. Whatever sounds like a machine goes.

Hand over with one line per place: the card, words, evenings, the 3 percentages, hours, and what it adds to the big story.
