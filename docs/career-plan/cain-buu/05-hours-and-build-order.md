# How much to write and what to prove first

**There is no required playtime.** The current design has a written campaign, eight conditional follow-ups and an ongoing city. The old 398-hour calculation remains below so changes can be costed against it. It is not a forecast or a release condition. No Cain playtime has been measured. A shorter campaign can be the better game.

[Production trials](#prove-the-continuing-game) · [Written campaign](#mission-ledger-without-plot-details) · [Borough calendar](#the-56-week-calendar) · [Offline saves](#original-saves-and-offline-play)

| What the player chooses | What to measure | What to exclude |
|---|---|---|
| Finish the written career | Actual first visits through one ending, including the personal scenes chosen | Alternate branches, forced waiting, rerolls and every unplayed invitation |
| Follow people after breakfast | Each of eight conditional stories actually encountered once | Untriggered stories and inherited facts already heard |
| Keep playing poker and running the city | Sessions enjoyed, different decisions and voluntary returns after four weeks, a quarter and a year | All such play from the first-time campaign total |
| Retire | Whether the last account and people match the save | Later hypothetical income, unrelated completion percentages and time away |

## Existing game, measured separately

On the 4.9 baseline (VERSION, a532c58) I reran `node tools/hours.js 3 .6`. The current source and tools match that baseline in this planning checkout. Its output gives 15.4 hours at home and on the train plus 197.4 over 155 journey entries, **212.8 hours in all**. The earlier [per-job audit](../05-hours-and-build-order.md) supplies the unrounded breakdown, the six separate case measurements and the reasons some rows have zero additional hours. The old catalog does not stack on top of Cain’s.

| Original inventory | Rows | Source hours | Treatment here |
|---|---:|---:|---|
| Rooms, hosts, stops, travel, coach and journey | 201 | 212.765964 | Modeled by tools/hours.js |
| Extra cases | 6 | 25.4 | Separate tools/tape-hours.js audit, no career credit |
| Modes, embedded items and reference material | 193 | 0 additional | Preserve in original game or adapt as described |
| **Original total** | **400** | **238.2 rounded** | Two methods combined for context only |

The [source inventory](04-existing-content.csv) preserves all 400 original IDs, titles, files and times. The 400 rows have no connection to the target length. In the first 201 rows, 192 have one destination each in the mission list below. Nine stay in the original career, including the deck finale and five formats that would feel like novelty diversions. They total 11.179 source hours when rounded. Keep neither the conductor’s collectible-card lines nor any automatic assumption that Cain has completed the old trip. The first mapped row for each of 114 job codes now identifies the fact to carry forward. The ten other jobs have no directly assigned source row. All 124 have explicit records in [03, with spoilers](03-story-SPOILERS.md#what-the-city-can-remember). Source rows describe a reuse opportunity. A job that has no source still gets an original scene.

## Historical allocation for comparison

The figures from here through the job ledger preserve the previous outline. Read every number as an earlier allowance. Trim scenes without replacing the time. The new family beats are woven into these existing appointments. Later stories have a separate scope and no time estimate.

- **Direct.** Choose one entrance at each of 28 levels, decline all optional invitations and resolve the main contest once. Previously budgeted at 112 hours.
- **A crime-focused run.** Play Main and each U dispute once, whether collecting or resisting. Previously budgeted at 216 hours. Choosing every criminal act is unnecessary.
- **Working and playing.** Main plus People and Business was provisionally assigned 278 hours. The criminal consequences in Main are still there.
- **Everything offered.** In each level, take P, B, U and W where available before accepting the main lock. Choose one Main route. Leave Eight-Nine at the opening and use the public or defending version of each U case to stay lawful. No visit to an illegal game is compulsory. This count works without owning the subject property. A visitor acts for the tenant, player, worker or public host. A boss can work from inside when qualified. At M23 take only one of delegate, public defense or personal challenge. At M28 take either the founders’ game or the eliminated captains’ dispute. The previous sum was 398 hours. The measured duration can differ by route.

All 96 jobs become available from their own Main opening. No side job requires another side result, a win, an owned business, an unpaid favor or criminal rank. Where someone is absent, use the displaced worker or surviving customer with the original paperwork. If no claim was created, hear a different victim of the same practice. Keep the table, choice and customer at risk. Never invent testimony. The final Main table waits for the optional window to close. Earlier commitments, including the first minute and the pre-robbery choice, remain settled on every branch. Passing a side story saves its whole time. No postscript cleanup is counted.

**A route to check without giving away the ending.** At every opening choose People, then Business, then oppose the Underworld demand, then After Hours if lit. Use the Crew entrance each time. Take the public sponsor whenever short. Retain the unpaid-worker role on failed bids. Count one resolved level and carry its opportunities forward. On a second paper run reverse the optional order, take private entrances and try the boss conditions. On a third, skip all jobs and lose every major table. The order and hours below represent eligible work. The results and actual clock need separate trials.

## Hours by chapter

| Chapter | Levels | Main | People | Business | Underworld | After Hours | Full | Adapted | New |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 01 | 4 | 1 | 1 | 2 | 0 | 8 | 2.25 | 5.75 |
| 2 | 02–03 | 8 | 4 | 6 | 5 | 1 | 24 | 14 | 10 |
| 3 | 04–06 | 12 | 7 | 9 | 10 | 1 | 39 | 21.75 | 17.25 |
| 4 | 07–10 | 16 | 11 | 14 | 15 | 2 | 58 | 27.75 | 30.25 |
| 5 | 11–14 | 16 | 10 | 14 | 16 | 3 | 59 | 29 | 30 |
| 6 | 15–19 | 20 | 16 | 18 | 19 | 3 | 76 | 30 | 46 |
| 7 | 20–24 | 20 | 14 | 18 | 22 | 3 | 77 | 31 | 46 |
| 8 | 25–28 | 16 | 10 | 13 | 15 | 3 | 57 | 21 | 36 |
| **Total** | **28** | 112 | 73 | 93 | 104 | 16 | **398** | **176.75** | **221.25** |

## What would have to be written

There is no unchanged story time in this estimate. A usable poker situation still needs new people, stakes and consequences, even when its old rules survive. Only the original 201 timed rows can supply adapted time. A source may appear against one job only. Zero-hour mode links are references to implementation or existing requests.

The earlier estimate summed each job’s assigned source time, rounded down to a quarter hour and capped reuse at three quarters of its old allowance. This estimates possible reuse, not a result of tools/hours.js. If the old game only inspires dialogue or the rule is incompatible, discard its credit. Re-estimate what a satisfying scene actually takes.

For instance M01 draws on the first kitchen book and Joy’s host match. Their source pool is about 0.73 hours. It can supply up to half an adapted hour in this budget. The old allocation left 3.5 hours to author from scratch. A short source can still inspire a job while rounding down to zero reusable hours.

| Thread | Jobs | Assigned 4.9 source h | Unchanged h | Reworked h | New h | Old total h |
|---|---:|---:|---:|---:|---:|---:|
| Main | 28 | 43.596 | 0 | 41 | 71 | 112 |
| People | 28 | 48.390 | 0 | 38.25 | 34.75 | 73 |
| Business | 28 | 61.021 | 0 | 54 | 39 | 93 |
| Underworld | 28 | 40.997 | 0 | 37.75 | 66.25 | 104 |
| After Hours | 12 | 7.583 | 0 | 5.75 | 10.25 | 16 |
| **Total** | 124 | 201.587 | 0 | 176.75 | 221.25 | 398 |

## Mission ledger without plot details

The first figure in each cell is the job’s old time estimate. The second is the adapted allowance already included. Subtract the second from the first for new time. Read row 10 under U as U10 in 03 or search U10 in 04. A dash means no invitation. The last column gives the second use for each side story. The first is always its own M row.

| Level | M | P | B | U | W | All hours | Next use |
|---|---:|---:|---:|---:|---:|---:|---|
| 01 | 4 / 0.5 | 1 / 0.5 | 1 / 0 | 2 / 1.25 | — | 8 | M03 |
| 02 | 4 / 1.75 | 2 / 1.25 | 3 / 2.25 | 3 / 1.75 | 1 / 0.75 | 13 | M05 |
| 03 | 4 / 2.75 | 2 / 0.5 | 3 / 1.75 | 2 / 1.25 | — | 11 | M06 |
| 04 | 4 / 1.75 | 3 / 2.25 | 2 / 1.5 | 3 / 1.75 | 1 / 0 | 13 | M08 |
| 05 | 4 / 1.75 | 2 / 1.5 | 3 / 2.25 | 3 / 0.5 | — | 12 | M12 |
| 06 | 4 / 1.25 | 2 / 1.5 | 4 / 3 | 4 / 2.75 | — | 14 | M15 |
| 07 | 4 / 1.75 | 3 / 1.75 | 4 / 1.5 | 3 / 1.75 | 1 / 0 | 15 | M10 |
| 08 | 4 / 3 | 2 / 1.5 | 3 / 1.5 | 4 / 0.5 | — | 13 | M11 |
| 09 | 4 / 0.75 | 3 / 1.75 | 3 / 2.25 | 4 / 3 | 1 / 0 | 15 | M14 |
| 10 | 4 / 2 | 3 / 2.25 | 4 / 1.75 | 4 / 0.75 | — | 15 | M19 |
| 11 | 4 / 1.5 | 3 / 2.25 | 4 / 2.75 | 4 / 1.5 | 2 / 1.5 | 17 | M16 |
| 12 | 4 / 1.75 | 2 / 0.5 | 3 / 2 | 3 / 1 | — | 12 | M17 |
| 13 | 4 / 0 | 3 / 2.25 | 4 / 3 | 5 / 2.75 | — | 16 | M18 |
| 14 | 4 / 1.25 | 2 / 0.5 | 3 / 2 | 4 / 1.75 | 1 / 0.75 | 14 | M19 |
| 15 | 4 / 0 | 4 / 2.5 | 4 / 3 | 4 / 2 | — | 16 | M20 |
| 16 | 4 / 1.75 | 3 / 1 | 3 / 1 | 4 / 1.5 | 2 / 0 | 16 | M21 |
| 17 | 4 / 1.75 | 3 / 1.25 | 4 / 3 | 4 / 0.5 | — | 15 | M23 |
| 18 | 4 / 3 | 3 / 1 | 3 / 0 | 3 / 0.5 | 1 / 0 | 14 | M22 |
| 19 | 4 / 1.25 | 3 / 1 | 4 / 3 | 4 / 1 | — | 15 | M24 |
| 20 | 4 / 2 | 2 / 1.5 | 4 / 3 | 5 / 2 | — | 15 | M26 |
| 21 | 4 / 1.25 | 3 / 1.75 | 3 / 2.25 | 4 / 1.5 | 2 / 1.25 | 16 | M27 |
| 22 | 4 / 1.5 | 3 / 1 | 3 / 1 | 4 / 1.75 | — | 14 | M26 |
| 23 | 4 / 1.5 | 3 / 0.5 | 4 / 1.5 | 4 / 1 | 1 / 0 | 16 | M26 |
| 24 | 4 / 0 | 3 / 2.25 | 4 / 1.5 | 5 / 1 | — | 16 | M27 |
| 25 | 4 / 0 | 3 / 2 | 3 / 2.25 | 4 / 0.75 | 2 / 1.5 | 16 | M28 |
| 26 | 4 / 2 | 2 / 0.5 | 3 / 1 | 4 / 1 | — | 13 | M28 |
| 27 | 4 / 3 | 2 / 0.5 | 4 / 2 | 3 / 0 | 1 / 0 | 14 | M28 |
| 28 | 4 / 0.25 | 3 / 1.25 | 3 / 2 | 4 / 1 | — | 14 | M28 coda |

## The 56 week calendar

The finished map has **seven eight-week acts**. Cain has **eight chapters**. The first describes where games are offered, the second what Cain is trying to accomplish. A week always belongs to exactly one level. The two calendars share the same 56 closes. The [story](03-story-SPOILERS.md) gives the consequence of each local decision. The table below gives an address for every suggested session, drawn from the completed Boroughs `data/world.json`, `data/venues.json` and `data/footprints.json`. All dollar amounts are fictional.

| Borough | Districts | Territories | Games | Businesses |
|---|---:|---:|---:|---:|
| Queens | 14 | 42 | 84 | 42 |
| Brooklyn | 15 | 45 | 90 | 45 |
| Bronx | 9 | 27 | 54 | 27 |
| Manhattan | 10 | 30 | 60 | 30 |
| Staten Island | 8 | 24 | 48 | 24 |
| **City** | **56** | **168** | **336** | **168** |

**Read a row.** The bid is the cost to each funded side for one contested site. Net is the gang’s ordinary weekly income for that site after local wages. Door IDs match the map. A dagger † marks an illegal game. The first and fourth games are local, the other two visit different boroughs. Every first offer is public. Every fourth is underground. A player can reorder, decline or replace ordinary suggestions. The fifth ticket is a separate one-time named event. A repeat requires an ordinary slot. All other 84 rooms remain available subject to the live state.

**When a door closes.** The last column is the cheapest local public game. A sponsor can pay that entry, or pay for a fresh public staff field after a bust. Use sponsorship for any shortfall, including a player with no remaining paid shifts. Offer another public room or a different sponsored role if that game was already played. A different field is never a re-entry to an eliminated seat. If the event matters to Main, honor its own qualification and terms. A missed or lost event gets the alternate duty in 03. An invitation from a criminal can be refused and opposed publicly. Never force a player to pay for a gangster’s entry to secure a public date.

**Where the side work fits.** On the full route, use the first local game to raise the question. Use the first week’s traveling and open opportunities for the personal and underworld calls. Let Business test the next week’s booking. Put After Hours at the affected shift. These are suggested settings, including the references in 04. Jobs may be taken in any order before the Main lock. The contact can travel or call. A job that calls for a kitchen game keeps the kitchen. The listed host does not replace a named witness. A job’s separate authored stages pay only their own posted contract. Count no extra open session, automatic win, repeated introduction or free paid week.

### Meter running • weeks 1–8

| Week · level | District · bid / net | Four offers in map order | Event | Public fallback |
|---|---|---|---|---|
| 1 · M01 | Jackson Heights · $60 / $10 | `joy` $5 · `mn08021a` $20 · `bx12031b` $55 † · `back` $20 † | — | Joy’s Diner `joy` $5 |
| 2 · M01 | Woodside · $90 / $4 | `qn02030a` $20 · `si03031a` $20 · `bk05031b` $90 † · `qn02030b` $20 † | Fares Open `qn02032a` $35 | Tin Whistle `qn02030a` $20 |
| 3 · M02 | Bedford-Stuyvesant · $240 / $10 | `bk03010a` $5 · `mn12021a` $30 · `counter` $15 · `bk03010b` $48 † | — | Two Flights `bk03010a` $5 |
| 4 · M02 | Belmont · $240 / $10 | `bx06030a` $10 · `qn01011a` $20 · `bk03011b` $120 † · `bx06030b` $48 † | Flour Cup `bx06032a` $60 | White Apron `bx06030a` $10 |
| 5 · M03 | Corona · $180 / $8 | `qn04020a` $5 · `wrench` $35 · `bk14011b` $125 † · `qn04020b` $36 † | — | First Horn `qn04020a` $5 |
| 6 · M03 | Flatbush · $250 / $11 | `bk14010a` $5 · `bx09021a` $20 · `qn02031b` $50 † · `bk14010b` $50 † | Night Chorus `bk14012a` $62 | The Low Note `bk14010a` $5 |
| 7 · M04 | Mott Haven · $300 / $45 | `pool` $80 · `bk14011a` $20 · `qn04021b` $90 † · `night` $80 † | — | Kiln House `furnace` $30 |
| 8 · M04 | Stapleton · $300 / $13 | `si01020a` $20 · `qn06021a` $20 · `steam` $100 † · `si01020b` $60 † | Pier Classic `si01022a` $75 | Skiff House `si01020a` $20 |

### Night work • weeks 9–16

| Week · level | District · bid / net | Four offers in map order | Event | Public fallback |
|---|---|---|---|---|
| 9 · M05 | Sunnyside · $120 / $5 | `qn02020a` $15 · `bk03011a` $20 · `mn12031b` $90 † · `qn02020b` $24 † | — | Tea Cart `qn02020a` $15 |
| 10 · M05 | Bushwick · $360 / $16 | `bk04020a` $10 · `bx10021a` $30 · `qn02022a` $35 · `bk04020b` $72 † | The Paint Pot `bk04022a` $90 | Brick Dust `bk04020a` $10 |
| 11 · M06 | Concourse · $450 / $20 | `bx04010a` $5 · `meter` $25 · `si01061b` $120 † · `bx04010b` $90 † | — | Pennant Hall `bx04010a` $5 |
| 12 · M06 | Inwood · $180 / $8 | `mn12030a` $15 · `bk04021a` $30 · `bx07011b` $90 † · `mn12030b` $36 † | High Ground `mn12032a` $45 | North Bench `mn12030a` $15 |
| 13 · M07 | East New York · $180 / $8 | `bk05030a` $15 · `mn12031a` $45 · `bx06031b` $120 † · `bk05030b` $36 † | — | Old Depot `bk05030a` $15 |
| 14 · M07 | Jamaica · $450 / $20 | `qn12010a` $10 · `si03051a` $30 · `bk04021b` $180 † · `qn12010b` $90 † | Long Ride `qn12012a` $112 | The Porters `qn12010a` $10 |
| 15 · M08 | Port Richmond · $240 / $10 | `si01060a` $5 · `qn12011a` $30 · `bx09021b` $120 † · `si01060b` $48 † | — | Stone Café `si01060a` $5 |
| 16 · M08 | Hunts Point · $360 / $16 | `bx02010a` $20 · `qn02011a` $30 · `si01021b` $150 † · `bx02010b` $72 † | Cold Storage `bx02012a` $90 | Cold Cut `bx02010a` $20 |

### Across the river • weeks 17–24

| Week · level | District · bid / net | Four offers in map order | Event | Public fallback |
|---|---|---|---|---|
| 17 · M09 | Astoria · $300 / $13 | `qn01010a` $5 · `bx12031a` $45 · `bk18031b` $180 † · `qn01010b` $60 † | — | Cutting Room `qn01010a` $5 |
| 18 · M09 | Greenpoint · $500 / $22 | `bk01010a` $10 · `mn01011a` $65 · `qn01011b` $150 † · `bk01010b` $100 † | First Printing `bk01012a` $125 | Green Lamp `bk01010a` $10 |
| 19 · M10 | Fordham · $180 / $8 | `bx07010a` $15 · `bk15031a` $30 · `qn05021b` $150 † · `bx07010b` $36 † | — | The Union Desk `bx07010a` $15 |
| 20 · M10 | Washington Heights · $360 / $16 | `mn12020a` $10 · `qn02021a` $45 · `si03031b` $200 † · `mn12020b` $72 † | Radio Silence `mn12022a` $90 | Relay House `mn12020a` $10 |
| 21 · M11 | Ridgewood · $300 / $13 | `qn05020a` $20 · `bx02011a` $65 · `bk13021b` $225 † · `qn05020b` $60 † | — | Small Press `qn05020a` $20 |
| 22 · M11 | Sunset Park · $1100 / $50 | `bk07020a` $5 · `si01021a` $65 · `bx02011b` $180 † · `bk07020b` $220 † | The Cut `bk07022a` $275 | Hook & Eye `bk07020a` $5 |
| 23 · M12 | Harlem · $900 / $135 | `choir` $60 · `bk18031a` $45 · `qn12051b` $150 † · `social` $400 † | — | Choir Loft `choir` $60 |
| 24 · M12 | Red Hook · $2000 / $300 | `dock` $300 · `si01061a` $75 · `mn12021b` $180 † · `harbor` $2000 † | Harbor Cup `hook2` $250 | Booth Seven `booth` $200 |

### The cost of a name • weeks 25–32

| Week · level | District · bid / net | Four offers in map order | Event | Public fallback |
|---|---|---|---|---|
| 25 · M13 | Crown Heights · $600 / $27 | `bk08020a` $10 · `mn03011a` $75 · `si02021b` $150 † · `bk08020b` $120 † | — | Parade House `bk08020a` $10 |
| 26 · M13 | Flushing · $600 / $27 | `qn07070a` $10 · `bk06021a` $65 · `bx04011b` $225 † · `qn07070b` $120 † | Lantern Week `qn07072a` $150 | Glass Kettle `qn07070a` $10 |
| 27 · M14 | Chinatown · $500 / $22 | `mn03010a` $5 · `qn12051a` $45 · `bk01011b` $250 † · `mn03010b` $100 † | — | Paper Fan `mn03010a` $5 |
| 28 · M14 | Soundview · $240 / $10 | `bx09020a` $5 · `bk05031a` $45 · `qn12011b` $225 † · `bx09020b` $48 † | Sound Check `bx09022a` $60 | The Landing Net `bx09020a` $5 |
| 29 · M15 | Mariners Harbor · $600 / $27 | `si01070a` $10 · `qn02031a` $65 · `mn03011b` $250 † · `si01070b` $120 † | — | Welding Hall `si01070a` $10 |
| 30 · M15 | Canarsie · $360 / $16 | `bk18030a` $15 · `qn10011a` $65 · `si01071b` $300 † · `bk18030b` $72 † | Waterline `bk18032a` $90 | The Cast `bk18030a` $15 |
| 31 · M16 | St. Albans · $300 / $13 | `qn12050a` $15 · `bk07021a` $75 · `bx10021b` $400 † · `qn12050b` $60 † | — | The Blue Bench `qn12050a` $15 |
| 32 · M16 | East Village · $900 / $40 | `mn03030a` $10 · `qn14011a` $75 · `bk08021b` $300 † · `mn03030b` $180 † | The Amplifier `mn03032a` $225 | Soundcheck `mn03030a` $10 |

### High water • weeks 33–40

| Week · level | District · bid / net | Four offers in map order | Event | Public fallback |
|---|---|---|---|---|
| 33 · M17 | Far Rockaway · $500 / $22 | `qn14010a` $5 · `bx04011a` $75 · `bk15031b` $375 † · `qn14010b` $100 † | — | Sand Ledger `qn14010a` $5 |
| 34 · M17 | Coney Island · $450 / $20 | `bk13020a` $20 · `si01071a` $90 · `qn14011b` $250 † · `bk13020b` $90 † | Winter Classic `bk13022a` $112 | The Penny Toss `bk13020a` $20 |
| 35 · M18 | New Dorp · $300 / $13 | `si02020a` $15 · `qn04021a` $75 · `mn03031b` $450 † · `si02020b` $60 † | — | Sandpiper `si02020a` $15 |
| 36 · M18 | Sheepshead Bay · $750 / $34 | `bk15030a` $10 · `qn07071a` $90 · `bravo` $500 † · `bk15030b` $150 † | Bay Stakes `bk15032a` $187 | The Herring `bk15030a` $10 |
| 37 · M19 | South Ozone Park · $800 / $36 | `qn10010a` $20 · `bk01011a` $90 · `mn04011b` $1600 † · `qn10010b` $160 † | — | Jockey House `qn10010a` $20 |
| 38 · M19 | Throgs Neck · $800 / $36 | `bx10020a` $10 · `mn03031a` $90 · `bk06021b` $425 † · `bx10020b` $160 † | Last Crossing `bx10022a` $200 | Loose Coin `bx10020a` $10 |
| 39 · M20 | Arden Heights · $400 / $18 | `si03030a` $5 · `bk08021a` $90 · `qn07071b` $300 † · `si03030b` $80 † | — | Folding Chair `si03030a` $5 |
| 40 · M20 | Bay Ridge · $1800 / $81 | `bk10010a` $15 · `bx06031a` $90 · `qn02011b` $450 † · `bk10010b` $360 † | The Narrows `bk10012a` $450 | The Outlook `bk10010a` $15 |

### House money • weeks 41–48

| Week · level | District · bid / net | Four offers in map order | Event | Public fallback |
|---|---|---|---|---|
| 41 · M21 | Long Island City · $900 / $40 | `qn02010a` $10 · `si02021a` $120 · `bk07021b` $550 † · `qn02010b` $180 † | — | Sky Lobby `qn02010a` $10 |
| 42 · M21 | Chelsea · $3200 / $145 | `mn04010a` $15 · `bk10011a` $120 · `qn10011b` $400 † · `mn04010b` $640 † | Collector’s Cup `mn04012a` $800 | The Easel `mn04010a` $15 |
| 43 · M22 | Williamsburg · $1600 / $72 | `bk01020a` $15 · `mn04011a` $120 · `si03021b` $600 † · `bk01020b` $320 † | — | Yellow Tickets `bk01020a` $15 |
| 44 · M22 | Bayside · $1200 / $54 | `qn11020a` $15 · `bk01021a` $120 · `mn07021b` $2400 † · `qn11020b` $240 † | Sound Series `qn11022a` $300 | Bowline `qn11020a` $15 |
| 45 · M23 | Wakefield · $180 / $8 | `bx12030a` $15 · `bk13021a` $150 · `mn08021b` $3750 † · `bx12030b` $36 † | — | County Hall `bx12030a` $15 |
| 46 · M23 | Park Slope · $850 / $38 | `bk06020a` $20 · `qn11021a` $120 · `si03051b` $1000 † · `bk06020b` $170 † | Slope Classic `bk06022a` $212 | Bench Press `bk06020a` $20 |
| 47 · M24 | Great Kills · $1200 / $54 | `si03020a` $20 · `bx07011a` $120 · `bk01021b` $800 † · `si03020b` $240 † | — | Tiller House `si03020a` $20 |
| 48 · M24 | Downtown Brooklyn · $1400 / $63 | `bk02020a` $20 · `mn07021a` $150 · `qn11021b` $600 † · `bk02020b` $280 † | Civic Open `bk02022a` $350 | Verdict Hall `bk02020a` $20 |

### What you keep • weeks 49–56

| Week · level | District · bid / net | Four offers in map order | Event | Public fallback |
|---|---|---|---|---|
| 49 · M25 | Midtown · $8000 / $1200 | `lobby` $1800 · `si03021a` $150 · `bk02021b` $700 † · `hotelgame` $15000 † | — | Apron Lights `apron` $700 |
| 50 · M25 | Upper West Side · $4800 / $218 | `mn07020a` $20 · `qn05021a` $150 · `bk10011b` $900 † · `mn07020b` $960 † | Orchestra Cup `mn07022a` $1200 | Woodwinds `mn07020a` $20 |
| 51 · M26 | Riverdale · $2400 / $109 | `bx08030a` $20 · `horn` $225 † · `qn06021b` $1000 † · `bx08030b` $480 † | — | The Cliff Room `bx08030a` $20 |
| 52 · M26 | Forest Hills · $2000 / $90 | `qn06020a` $5 · `folio` $8000 † · `bx08031b` $1200 † · `qn06020b` $400 † | Garden Classic `qn06022a` $500 | The Trellis `qn06020a` $5 |
| 53 · M27 | Upper East Side · $7500 / $340 | `mn08020a` $5 · `box` $1100 · `sink` $1200 † · `mn08020b` $1500 † | — | The Coat Check `mn08020a` $5 |
| 54 · M27 | Tottenville · $2000 / $90 | `si03050a` $10 · `bk02021a` $150 · `mn01011b` $5000 † · `si03050b` $400 † | Southern Crown `si03052a` $500 | Last Station `si03050a` $10 |
| 55 · M28 | Financial District · $10000 / $454 | `mn01010a` $20 · `bx08031a` $150 · `boxtwo` $4500 · `mn01010b` $2000 † | — | Bond House `mn01010a` $20 |
| 56 · M28 | St. George · $12000 / $1800 | `sea` $140 · `crane` $650 † · `pent` $12000 † · `wake` $2400 † | Meridian Championship `final` $30000 | Sea Legs `sea` $140 |

### Separate the calendar from playing time

The map’s DESIGN.md multiplied 224 ordinary sessions and 28 events by assumed durations and got either 399 or 210 hours. The old career outline came to 398 by a different method. All three cover overlapping play. The 84 other rooms are alternatives. None of these numbers sets a length requirement.

The remaining unit of work is the decision. Remove any visit whose only purpose is using a slot. If a scheduled offer has already moved to another room, keep the same booking identity. A closed private event and the resulting public replacement cannot both earn the same minutes. A change of operator or cash balance can make another visit worthwhile without becoming an additional written story.

## Count real play before accepting an hour

**Scale check.** The 4.9 journey has 1,272 evenings across 197.362 modeled hours ([earlier breakdown](../05-hours-and-build-order.md)). At its average density of 9.31 minutes, a nominal four-hour job would need about 26 comparable encounters. If a job is good after three, finish it there.

Record the actual opening, stakes, decisions, reading, hands, opponent delay and consequence in a future encounter ledger. Repeated hands to meet a clock earn nothing. An opponent’s new coat, a different random deal and a larger buy-in add nothing. Sample the quietest level, the busiest and a losing late run. Report how much time went into poker, immediate review, story, travel and management. Look for accounting that crowds out the table.

**Cash games with strangers.** One choice of room in each of 56 Main weeks plus one in each of 28 U jobs gives 84 possible windows. Check that the player understands what is at stake with all opponent names hidden. A player can spend the whole evening in a favorite cash room for the pleasure of playing. Extra ordinary sessions do not increase the first-time estimate.

**The existing method.** Use tools/hours.js lines 1–39, site/js/talk.js and the same normal table speed. Sample each distinct eligible job three times with the coach policy at 60%. Count its average once. Read 200 words a minute, four seconds per early decision and nine after the flop, four seconds reviewing a fold and eleven after playing. Use the runner’s chair, question, report, board, deal and thinking allowances. Its helper constructs eligible states for jobs. Those isolated results cannot prove a continuous save.

**The added check.** Follow the player’s actual saved branch. Give every contest one identity, source rows, actor, first visit, decision and next use. If a later scene replays a finished hand, charge only a genuinely new decision and its new text. A required scene taking a different payer or witness never adds a second copy. Folded rail time can be skipped. Omit repeated cash sessions, collection, routine receipts, waiting, menu time, other endings and any postscript. Compare direct, all-lawful, inside, broke and 30% and 85% coach policies separately. Publish the distinct hours of each route. Report the observed spread and the share that came from optional work.

## Prove the continuing game

The first production decision comes after two small experiences on the same proposed rules. The first is the beginning at Joy’s. The second uses a prepared late save to play one week with enough money to go anywhere and two incompatible promises. Take the second through four closes before commissioning 56 neighborhoods of bespoke performances. Neither a checkpoint nor an alternate result creates extra story hours.

| Trial in order | Playable question | Depends on and likely touches if authorized | Pass condition |
|---|---|---|---|
| A · Two closes in Queens | Does a stranger’s poker game have stakes after a painful family choice? | M01 scope below, two local decisions and one change of controller | A beginner who busts can explain the $15 gap and return to a legal table. An expert can decline the lesson. |
| B · Four weeks beyond breakfast | Does the player want another night once the championship is decided? | Prepared end positions, proposed firstpick.js and city.js, store.js, tables.js and a tiny set of named hosts | A broke driver, a wealthy shareholder and a jailed owner each have a different real action. Play to 60. Do not write to the original career or map demo. |
| C · The street without Cain | Can a gap, a defection and a guest booking change one another? | M05 and M12 examples, employment, promises, route map and one contest at a time | Try the same cash-out against three different holders. One host can refuse. A crew with no staff still needs to pay for a return. |
| D · A quarter of poker | Does a regular adapt for a reason I can see? | Room variants, public result history, bots.js, schemes.js, sight.js, coach.js and tournament settlement | Play the four heats and a cash-only route. Hidden cards never affect an opponent’s response. A qualifier can decline. An unknown player can remain unknown. |
| E · The person behind the job | Does missing dinner matter without a monetary penalty? | M03, M10, M14, M19 and the corresponding household facts, people.js and story.js | Compare friend, lover, former partner and deliberate solitude. A refusal remains a refusal. A supplier can win the contract on every branch. |
| F · An absent owner | Can the world replace a leader without stealing the player’s history? | Creditor records, custody and mandate limits, purse.js and store.js | A 156-week absence executed in parts and as an advance to the same decisions yields the same books, vacancies and commitments. |
| G · First contiguous release | Can a new player stay on one save, decline all optional jobs and reach each required choice? | Expand A in level order using the table below. Fold B–F into the earliest applicable level. | Reach breakfast, restore the save, enter 57, finish a quarter and retire. Compare with a second route that took optional work. |

Trials B–F are production checks, never side missions the player must complete. Do not spend the opening release building a separate management interface for every borough. Cover one relevant decision from the existing phone, with a searchable record for people who want the details.

### Authoring order for each visit

1. Name the person waiting, what they need and what they will do without Cain. Write the refusal first.
2. Name the poker decision. Pick field size, amount at risk, source of entry, opponent tendency and a legal fallback. A routine cash game can be anonymous. Only a genuinely new decision contributes new content.
3. Give the losing player a different next action. Give the winner something useful to choose between. Write what the owner does after Cain passes. A change to a relationship alone can be enough.
4. Name one consequence at this level and the existing later use. Record the fact that survives in the [story table](03-story-SPOILERS.md#what-the-city-can-remember). Use the actual actor, amount, term and consent. Then stop. Do not require a separate scene every time a fact is consulted.
5. Play the shortest route first. If two jobs would have the same payer, decision, opposition and consequence with the names removed, merge the scenes or change the problem. Keep the two useful consequences if they still matter. Publish the revised count.

### How to know when to release

- A player can complete the entire campaign with a legal funding route, a criminal financing route or a mixture, preserving genuine losses. Winning the trophy and taking power can each fail.
- Home opens offline. A ten-minute stop, a suspended tournament, a late hearing and a skipped quarter all resume on the actual decision. Quick games never borrow Cain’s bankroll or calendar.
- A player can choose to end at breakfast, continue as the same Cain across an annual field and retire later. No mandatory daily chores, online clock or repeat of the opening.
- Ask returning players why they want the next game. Record their answer before showing a task list. If the reasons are all completion marks or daily payments, change what their choices do. If somebody says the first ending felt complete, honor it.
- Publish observed first-story times by route with a separate count of continuing sessions, unique later stories actually seen and repeat play. Never claim unlimited authored content.

## Build in playable order

Everything here is design work. Keep proposed development off main. Each M number is a separate main package. The corresponding side jobs in the ledger have their own acceptance checks. A package ends on a played result, a visible consequence and a valid offline save. Once the opening works, ship internally by level, with its jobs present before asking players to commit to its finish. Never require reloading an old choice to discover a newly inserted side story.

Use proposed site/js/firstpick.js for state, site/js/city.js for the 2D views and site/firstpick/ for future story material. Check site/index.html, local asset packaging and tools/hours.js in every release. Other paths below are under site/js/ unless specified. Keep original IDs and load order intact. Package the map’s canonical district, route, door and host data locally only when implementation is approved. Use an offline 2D list and map with identical controls. The map demo’s wallet, checkpoint saves, demo result picker and optional portrait experiments do not enter the career.

| Order | Playable scope and dependency | Other likely files | Acceptance decision |
|---|---|---|---|
| M01 alone | Roughly four direct hours in the original proposal. Start in the car, play at Joy’s or the arcade and settle Cab Rank. Needs isolated saves and two closes. | app.js, title.js, lobby.js, store.js, tables.js, oval.js, bots.js, sight.js, coach.js, people.js, site/street.css | Verify Jackson Heights and Woodside, six seats, succession, first event and both closes after a bust |
| P01, B01, U01 | Three independent jobs from the same first fare. Needs M01 before the guest choice. | missions.js, people.js, story.js, tables.js | All eight subsets of the three invitations work whether Ellis is alive or dead. |
| M02–03 and jobs | Arrivals, the early booking, first employer, transport connection. Needs the actual first guest. | missions.js, nights.js, schemes.js, talk.js | Deliver all three first-level returns. Let a rival hire a driver who refuses Cain. |
| M04–06 and jobs | Deposit, dealer trial, guarantee and lease. Needs a buyer and an alternative host. | places.js, floor.js, tables.js, store.js | Test the $56 gap and the $71 variant. Check the ten-hour detour gives no extra close. |
| M07–10 and jobs | Finance, qualifiers, displacement, sale and first Eight-Nine challenge. | field.js, places.js, journey.js, looks.js | Force two missed installments. Test Ren, a breakaway and an outsider. |
| M11–14 and jobs | Visitor, paid doors, contested waterfront, prize and control. Needs witnesses and staffed rooms. | schemes.js, mind.js, floor.js, words.js | Exercise a week 23 invitation, a lost date at week 24 and each robbery choice. The proceeds reach one recipient at most. |
| M15–19 and jobs | Appearance, hotel, travel, split, Supper Block and field. Needs the real crew list. | field.js, handshake.js, purse.js, table.js | Read the actual waterfront result again after a later transfer. Check separate owners, payments and side pots. |
| M20–24 and jobs | Reputation, pressure, bids and room leadership. Needs recorded sale funds and public play. | bots.js, schemes.js, places.js, dossier.js | Swap only hidden cards. Elect different leaders for Eight-Nine and the Marchesi crew. |
| M25–28 and jobs | Public date, delegates, qualifier, final and consequences. Needs two real auction outcomes. | story.js, app.js, store.js, tables.js | Five borough outcomes, five separate company votes, actual winner and no votes manufactured by a side job. Check a broke observer and a boss with no shares. |

For every P release require its speaker or substitute in the follow-up. For B require a single signed payer and reconciled money. For U show the refusal, offense, evidence, suspect and consequence separately. For W require a grounded interruption and a change to the same level. Each needs its parent M, the named table and a later use from 03. During a partial build check a future use against a prepared checkpoint. Do not count that preview as new time in the released story.

### Trial before a city

Make the car, the first two poker rooms, Sam’s home and Cab Rank’s four possible states. Give the crews real accounts. Keep the optional full map prototype isolated from game saves. In the first internal trial show two competing sites and the rank with one changed street view. Prepare a second checkpoint for the Supper Block takeover before authorizing a city. Test a skipped patron payment and an early buyout. That checkpoint earns zero hours.

1. Recruit five beginners and five experienced players. Check that the first decision concerns Sam and Ellis before any lesson. At 30 minutes ask what happened to Cain at LSU, whose money is in each account, what Ren needs and what the diner share buys. Require four of five in each group to describe both opportunities without a map tutorial.
2. Run a direct purchase, patron deal, deliberate refusal, total loss and expert skip. Four hours is an estimate. Compare a three-to-five-hour prototype estimate with actual human time. Keep a shorter complete version if it plays better. Make the guest choice observable on the trial table and let all five paths continue.
3. Check identical visible histories with hidden cards exchanged, a folded spectator, an all-in before the last community card, advice disabled, sound off and keyboard navigation. Require zero hidden information leaks. Any busted player leaves after settlement.
4. Force a quit before and after the car choice, a hand, a transfer, a rival takeover and a buyout. Restore the exact wallet, cards, acting seat, people alive, treasury, asset owner and controller. Replaying a receipt must do nothing.
5. Before a full production decision, extend the trial through level 6. Play its personal job, business job and criminal dispute. Return to the same decision with three earned changes and no automatic extra week. If coming back feels like starting a different game, fix the city before expanding.

### Original saves and offline play

site/js/store.js uses showdown-school, a career run and trip, and a separate climb. site/js/tables.js uses showdown-table and kind-specific keys. The existing ordering dependencies are described in README.md, site/js/nights.js and site/js/circuit.js. Preserve those values and the original career entry. A new player can start Cain's story independently. A returning player can choose either save on Home. No other proposal needs to be built.

Give the ending, the active career and voluntary retirement different records. Restore the exact close number, next quarter, remaining term, decisions already shown, authority limits, open contracts and public field history. Compact settled weeks into balances and named facts that still matter. Retain the source of every live debt, personal agreement, hearing and outstanding ticket. A lost contact’s remembered facts cannot become public on reload. Never flatten the historical ending into the active city.

Use a separate versioned local slot with the live hand, turn, deal state, event history, assets, reservations, employment, evidence, votes, obligations and receipt ids together. Write a new snapshot, check readback, then point to it. Keep the previous valid copy. A matching receipt can settle only once. Never reset old progress, leak to shared play or overwrite a future-version slot. On failure stop advancing and offer retry or a local export. Preserve an optional backup before the first write. Verify a fresh install, an old in-progress game, a finished story, a suspended train stop, storage exhaustion, corruption, interruption and rollback in the packaged offline Mac app. Launch Home and quick play on every path. Keep the separate map demo save untouched. No Rive, 3D, online authorization or outside content service is required.
