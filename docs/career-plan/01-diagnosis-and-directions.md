# Why the next game feels unrelated

I checked version 4.9 on the planning branch at a532c58 and compared it with main at ec42b4c (VERSION, README.md). The story files, the fourteen requested game modules and the timing tools match across these two revisions. File names below starting with js/ or tales/ live under site/. The diagnosis is a reading of the rules, menus and written material. I have no player analytics.

## Play the opening forward

1. **The first night has several ways to win.** The introduction promises $100 and five doors (js/street.js, intro). In “Plastic chips” I am asked to win a hand by showing my cards (tales/home.js). I can win chips by making everybody give up, beat Sam in the standings, earn a point for good decisions and still miss that written task. The standing, task and individual requests are scored separately (js/career.js, count, leave and missions, js/missions.js, js/story.js). Each result is reasonable. Which one buys me a future?
2. **The doors and the cards part company.** First place in the highest open room promotes me. Second or three people speaking for me can get me a host match. Winning the host match awards a card. Sixth can send me down. Promotion alone doesn't give me the host's card (js/career.js, finish, match, leave and found). If I just follow the upward path I can pass a room I still need for the other ending.
3. **The schedule is partly authored and partly drawn.** The first season is five nights, later ones ten. The registered books have 15 kitchen nights and 20 in each of four other rooms (tales/home.js, kitchen2.js, bar2.js, club2.js, casino2.js and big2.js). The scheduler fits written nights to the right opponent, brings back missed tasks and can draw replacements (js/nights.js, js/career.js, season). The fridge in kitchen2.js explicitly works before or after a journey. A good local problem has little power to cause my next promotion.
4. **Chance can decide which financial event I see.** Between nights “A bad night” and the offer to share get priority. Otherwise eligible season scenes get a draw on day three or a 36% check and then a random pick. A chance to try the next room and a boat invitation live in that pool (js/career.js, SCENES and next). A loan, backing and a seat are real choices here, but the result doesn't give me a lasting right over the room.
5. **The train means two things.** In js/train.js a trip draws two eligible choices at a time for a six-stop run from a pool of 28. A missed goal can end it. A return ticket forgives a miss and a perk can come home (js/perks.js, js/station.js). Separately Old Mill's full visit opens at one card and has its own knockout games. Its return needs a win there and 11 cards. The short Old Mill stop asks me to survive from six down to four (js/train.js, mill, tales/mill.js and mill2.js, js/places.js, open). The same station has three different promises.
6. **Access says little about cause.** At six cards 11 first destinations meet their count threshold alone (js/places.js, open, and tales/annes.js, claypit.js, foundry.js, foxglove.js, halfway.js, ironworks.js, mill.js, nightingale.js, pinestreet.js, post.js and redbarn.js). Extras can also open through course knowledge, favors through people's requests and dining-car tables through four cards of one rank (js/journey.js, DOOR.ok, js/places.js, docs/places.md). “Where the train stops for you” is useful for browsing. It cannot say which invoice I need to cover.
7. **Money changes meaning.** Home seats cost $20, $50, $100, $200 and $500, then $1,000 for the last table (js/people.js). Joy can lend $20, elsewhere one emergency backer can take half the upside, and positive earnings help pay Joy (js/career.js, help and leave). At a destination I start with three wooden coins. A failed requirement can consume one, a further loss with none can restore a checkpoint, and a first win can send home a prize tied to my highest room and coins left (js/places.js, fresh, lose, back, prize and leave). The local purse and the home balance have different jobs. A good cash night at home doesn't buy a piece of Old Mill.
8. **There are two finishes and several beginnings.** The last table sets champion status (js/career.js, leave). The waiting-room finale has its own 52-card and carriage conditions (tales/saturday.js, carriage.js, js/places.js, docs/world.md). The 52 card sources are six home rooms and 46 away. The other 109 journey entries include 44 returns, 35 extras, 16 favors, 13 dining-car nights and the finale. These come from the registered tales, not a count of map icons. Meanwhile Play puts Street, Journey and Station under “Your story”, with The climb farther down. That separate year draws the rest of each month after five hands (js/lobby.js, js/climb.js, js/store.js). Following any one headline can leave the others apparently unfinished.

**The imbalance is measurable.** Of the 212.8 modeled hours, 197.4 are in the journey, about 93% (tools/hours.js, full run in 05). Even a player who loves the six-room climb spends most of a completion run in local stories with local rules. The strongest repair is to make access to a new table follow from what I did with the last one.

## Where the handoff breaks

Trace a possible save, starting with the first evening. These are allowed combinations of outcomes, not a recorded playthrough.

| What I just did | What survives when I leave | What the next invitation uses |
|---|---|---|
| I beat Sam by winning pots without showing. I never win with my cards on the table. | The score can rise while the task stays open. The first task and the points are separate (tales/home.js, js/career.js count and leave, js/nights.js mark). | The list of opponents and the next eligible written night choose the next table. Missing the task alone does not make Sam my next opponent (js/career.js pairs, js/nights.js plan). |
| I finish first and put off playing Joy. | The bar opens. The kitchen card can still be missing. My chance to play the host is recorded separately (js/career.js finish, match, found). | I can follow the next room, settle up with the host or take the train between seasons (js/street.js phase, js/train.js waits). All three are sensible. They answer different questions. |
| I pick Old Mill on a short trip. | A trip result and any reward belong to that trip. The independent trip records miles, while a career trip can return money (js/train.js arrive and back, js/station.js trip, worth and save). | The long visit checks the card count and its own place record. A short-stop victory cannot repair the wheel or open the return (js/places.js open, tales/mill.js and mill2.js). |

That is the break in continuity. People can remember a bet, but the next customer rarely depends on it. In this example the first repair should be visible before the player leaves Home. A single sentence should explain what happened with Sam, who now wants a game and what accepting it might buy. Let the independent modes keep their own scores.

## What already makes tomorrow different

- At Old Mill the broken wheel becomes a working wheel with a suspicious weekly outage. Tilda plays more hands on the return (tales/mill.js, mill2.js, js/places.js, wear). Let a decision about paying for heat cause the invitation back.
- Some people change plans after they have been found out (docs/schemes.md, js/schemes.js, learns). The home career carries recent impressions within and across rooms (js/career.js, memory and recall, js/bots.js, image). Keep a few regulars in sight long enough for that to pay off.
- In The Open House I rule on trouble during play (tales/openhouse.js, js/places.js, ring and host). At the bank I play with other people's capital (tales/topbank.js). The Handshake already separates bargaining from playing on (docs/handshake.md, js/purse.js). Use one such decision to change the next table. Leave school exercises immediately accessible.

**One limit worth preserving.** In js/bots.js, remember records a bet that wins unseen differently from a weak hand shown at the end. In docs/schemes.md a slow pattern may hardly appear in 40 hands. Changing tables every few deals wastes both. Keep a witness across the first two paid contests. If nobody saw the cards, the witness can mention the size of the bet but cannot call it a proven bluff. The aggregate response to raises on the newer personal report (README.md, js/habits.js and js/dossier.js at ec42b4c) belongs to the player. A guest has no access to that report.

## Three different careers

### 1. The Friday Book

I clear tables for hire. When a hall sells the night I work, I decide to buy the right to put my own name on a Friday. At first that means finding the money to sit in Joy's kitchen and bringing six people back. I can buy a small share of the takings before I can afford a room. A regular can front the difference and take a cut. I come back next week to see who got my chair and whose name is on the pay envelope.

The same folding table and booking book follow me from a kitchen to a rented bar, then into buildings I can own. Each time I can do something new with a game of poker. Choose who plays, guarantee someone's seat, hire someone to run a second game, or decide who gets a valuable date. A hotel owner wants every Friday on one contract. We keep meeting at tables because the people who bring the games will only sign with a host they've played with. Winning gives me the strongest offer. Losing gives somebody else a claim on it.

The attraction is seeing yesterday's opponent working beside me and the price of keeping that promise when the room fills up. Existing home and away tables can carry most of the play. The hard work is making the booking terms visible in the lineup every time. If the names change but the six chairs play alike, this fails.

### 2. A Stable of Five

I am a talented player who can't afford a second entry. A backer buys half my winnings. I try to buy myself free, then take the other side of the deal. My base is a booth in a cheap café. The empty side fills up with five players whose games I have studied. I risk my winnings on their next entry, negotiate expenses and play the anchor seat in a team series.

My steps are sponsored player, independent player, scout, backer, captain and owner of the city's strongest team. The rival signs people I passed over. Someone can leave after a bad split and come back across the table with a good read on me. The final question is whether I can build a team people will stay in once they can afford to leave. Existing tournaments, recordings and hand reviews fit. A late trip is a scouting visit with a named vacancy.

No building becomes mine. The business lives in contracts. I would have to trust results I didn't play myself, and the most profitable move might be staying in the booth. Keeping every decisive hand in my own seat needs a new team format and some careful accounting of whose chips are whose. Strong relationships, weaker property climb.

### 3. The Auction Line

I start with a small travel allowance and an empty tool case. A string of railway dining rooms is being sold off, one section at a time. At each auction I play the outgoing regulars, value the room from who turns up, then bid against a rival who can close the line behind me. I can pass on a bad building. The consequences show up as a longer journey and a stronger competitor at the next sale.

The climb goes from traveling guest to one lease, a depot, a district and control of the line. I staff adjoining rooms to earn better terms and bring a game home. The ending settles who runs the route. The train map, auction house and second visits offer many ready locations. A missed auction can make me a tenant at the rival's table until the next district opens.

It gives the clearest reason to visit dozens of towns. It also risks repeating the current problem. People appear when their building comes up, then disappear. To make passed properties matter I would need several credible routes, prices and alternate introductions per district. Too easy for the player to spend the evening comparing properties instead of sitting down.

## Choice

Five is strongest on each measure. For workload five means least work. Equal weights, design judgments, no time study.

| Direction | Clear steps | Capital and power | Poker | Reuse | Workload | Total /25 |
|---|---:|---:|---:|---:|---:|---:|
| The Friday Book | 5 | 5 | 5 | 4 | 3 | 22 |
| A Stable of Five | 4 | 4 | 4 | 3 | 2 | 17 |
| The Auction Line | 4 | 5 | 3 | 5 | 1 | 18 |

Choose **The Friday Book**. I can check the entire promise in one room. After buying part of Friday, do I get to seat someone I could only ask for a favor yesterday? Does another player make me regret that choice? If either answer is no, stop before adding towns.

## What the references support

[Rockstar's camp notes](https://support.rockstargames.com/articles/67mwNoz4ssQpGHVpr3odhX/sadie-jack-john-and-abigail-missing-from-camp-in-red-dead-redemption-2) distinguish optional camp conversations from chapter progression in Red Dead Redemption 2. Use that distinction for the crew table. [The publisher’s GTA VI trailer description](https://www.take2games.com/ir/news/adding-multimedia-rockstar-games-releases-trailer-2-grand-theft) establishes a setback that binds its leads and drives later trouble. Use the principle that one decision creates the next problem. Claims about a particular property ladder, chapter count, business income or mission cadence aren't established by that description. No rumor supplies a design rule here. One protagonist, the Friday rights and all pacing below are proposals for this game.
