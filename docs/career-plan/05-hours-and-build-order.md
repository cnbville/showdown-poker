# Hours and build order

## What exists today

Version 4.9 at a532c58 (VERSION). A comparison with ec42b4c on main found no changes to site/tales/, the requested career modules or either hours tool. I ran **node tools/hours.js 3 .6** from the repository root. The printed total is **212.8 hours**. That is a model of first encounters, not time observed on a player's clock. It does not imply a continuous 212.8-hour plot.

| Scope in tools/hours.js | Distinct work | Hours from the detailed run |
|---|---:|---:|
| Kitchen, bar, club, casino and big game | 95 written nights | 11.477 |
| Host contests and last table | 6 | 0.988 |
| Short train stops | 28 | 2.057 |
| Conductor | 26 conversations | 0.164 |
| Sol | 74 memories, 43 questions, notes and one game | 0.718 |
| **Home and train subtotal** | | **15.404** |
| Card destinations | 46 | 82.188 |
| Return visits | 44 | 45.835 |
| Extra stops | 35 | 52.295 |
| Favors | 16 | 8.628 |
| Dining-car meetings | 13 | 7.516 |
| Last Saturday | 1 | 0.900 |
| **Journey subtotal** | **155 entries, 1,272 evenings including matches** | **197.362** |
| **Career and journey total** | | **212.766** |

The existing CSV on career-plan records the full run in worker job order before one-decimal display rounding. I retained that breakdown and checked its totals against a fresh run. The 1,401 jobs are 95 + 6 + 28 + 1,272. Three plays each give 4,203 samples, not three times the content. The conductor and Sol are separate calculations from the same file. Assign each place its introduction once, all its parts and its match. Split kitchen nights 5 and 10, each other room 10 and 10, by the index in site/tales/home.js and the five second-season files. Match and short-stop ids follow site/js/people.js and site/js/train.js. Running a filtered place alone can change job indices and seeds. The printed totals agree at 212.8. The earlier audit recorded rounding differences on two return rows, St. Anne's and the northern inn. Use the detailed run throughout the CSV. Extra decimals are for addition only.

### Why about 240 is also familiar

| Separate activity | Hours | Basis |
|---|---:|---|
| Wanda's tapes | 7.7 | tools/tape-hours.js without arguments, 60 tapes (docs/tapes.md) |
| The last week | 2.6 | week (docs/week.md) |
| The envelope | 4.9 | envelopes (docs/thursday.md reports 4.8) |
| Floor! | 1.7 | floor (docs/floor.md) |
| The Handshake | 2.7 | handshake, equal mix of accepting and playing on (docs/handshake.md reports 2.8) |
| The Sketchbook | 5.8 | sketch (docs/sketchbook.md) |
| **Additional catalog** | **25.4** | Separate method in tools/tape-hours.js |

The six case rows plus the story give **238.2 hours** after rounding. All six figures use fresh runs of node tools/tape-hours.js with the listed argument and the tool’s default sample sizes. Two changed by a tenth in opposite directions from the written guides, leaving the sum unchanged. The two alternatives in The Handshake are mutually exclusive. The mixed figure counts one outcome per decision. They are outside tools/hours.js and earn zero credit in the proposed career budgets. The current catalog and the proposed 240-hour first plan are different sets of experiences.

### Reading 04-existing-content.csv

The 400 data rows have unique, prefixed ids. In particular stop:mill is the short game, place:mill is the full visit and place:mill2 is the return. The first 201 rows account for 212.76596 hours including the two dialogue rows. The next six case rows account for 25.4. The other 193 rows cost zero **additional measured career hours**. Some are repeatable, some are included in another row and some, such as Face up, simply have no timing in this method. Do not infer that school or practice takes no time. Each source path names the original data or defining module. See 06 for row granularity. For example, site/js/station.js distinguishes riding for miles from traveling with the career. Neither earns extra time beyond the 28 stop rows. Each of the two mixes in site/js/trainer.js points to already listed exercises. The five plans in site/js/faceup.js use the same practice library. The nine stand-alone calculators listed in site/js/app.js under library are identified by their definitions in site/js/widgets.js.

The proposed role is independent of the amount retained. “Keep” retains a self-contained game and its writing, with a new link into it. “Rework” means retain selected hands or a local predicament and replace the old reason to visit, gates and consequences. “Remove” keeps it available in the original game only. Never count the legacy copy again. The 32 request rows are embedded in other games. Work drawn from cases or practice has to become a distinct authored table to earn credit.

| Original story pool by proposed use | Candidate hours now | First plan uses, estimated | Expanded plan uses, estimated |
|---|---:|---:|---:|
| Keep, personal | 31.08 | 16 | 24 |
| Rework, main | 38.63 | 32 | 32 |
| Rework, business | 83.14 | 60 | 80 |
| Rework, personal | 43.32 | 28 | 42 |
| Rework, wild | 14.06 | 8 | 10 |
| Remove | 2.54 | 0 | 0 |
| **Total before brand-new material** | **212.77** | **144** | **188** |

The CSV prefixes describe candidates, not an instruction to import every minute. Take the useful portions in order of need. First the main encounters in 03, then staffed properties and return games with a visible consequence, then crew requests and selected stand-alone invitations. A remaining hour in an old row is never automatically an hour in the new game.

## What I would budget

**Measured in the new career today — zero.** These tables are estimates of distinct content on one player's route. Kept, reworked and new are mutually exclusive. If an old game gets new dialogue, charge the combined encounter to rework once. Count a new entry only when there is a new playable problem and a different consequence. A branch earns one representative path, never the sum of mutually exclusive answers.

| First complete plan | Kept | Reworked | New | Total |
|---|---:|---:|---:|---:|
| Main | 0 | 32 | 64 | 96 |
| Business | 0 | 60 | 20 | 80 |
| Personal | 16 | 28 | 8 | 52 |
| Wild | 0 | 8 | 4 | 12 |
| **Hours** | **16** | **128** | **96** | **240** |

| Expanded plan, including the first plan | Kept | Reworked | New | Total |
|---|---:|---:|---:|---:|
| Main | 0 | 32 | 64 | 96 |
| Business | 0 | 80 | 96 | 176 |
| Personal | 24 | 42 | 46 | 112 |
| Wild | 0 | 10 | 6 | 16 |
| **Hours** | **24** | **164** | **212** | **400** |

The extra 160 comprises 8 kept, 36 reworked and 116 new. It buys 96 business, 60 personal and 4 wild hours. The full 400 requires roughly another entire current career in brand-new encounters, plus extensive rewrites. **I would not promise 400 now.** I would commission the four-hour trial, then plan toward 240 if the trial works. Even 240 requires 96 new and 128 rebuilt hours. No budget or observed production rate supports a delivery date.

| Chapter | Main jobs | Main h | Business h | Personal h | Wild h | First plan h | Extra optional h | Expanded h |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 4 | 0 | 0 | 0 | 4 | 0 | 4 |
| 2 | 4 | 8 | 4 | 4 | 1 | 17 | 4 | 21 |
| 3 | 5 | 10 | 8 | 6 | 2 | 26 | 14 | 40 |
| 4 | 6 | 12 | 12 | 8 | 1 | 33 | 20 | 53 |
| 5 | 7 | 14 | 12 | 8 | 2 | 36 | 26 | 62 |
| 6 | 8 | 16 | 16 | 8 | 2 | 42 | 32 | 74 |
| 7 | 8 | 16 | 16 | 10 | 2 | 44 | 32 | 76 |
| 8 | 8 | 16 | 12 | 8 | 2 | 38 | 32 | 70 |
| **Total** | **48** | **96** | **80** | **52** | **12** | **240** | **160** | **400** |

Optional hours are filed at their first eligible chapter. Complete them later, including after credits. Job numbers 3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43 and 47 give the wild distribution above. The expanded allocation across chapters 1–8 is 0/2/8/12/16/20/20/18 business hours, 0/2/6/8/9/11/11/13 personal and 0/0/0/0/1/1/1/1 wild.

### Can the old material actually carry the main route?

Group the rows marked Main in 04 by first use. Each home group covers a room's first season and its host game unless listed separately. The last table is its own row. All place identifiers in this table refer to the matching rows in 04 and files in site/tales/. Source hours are rounded here, with six decimals in the CSV. The last two columns are editorial budgets, still unmeasured.

| Chapter | Candidate source groups | Source hours | Reworked target | New target |
|---|---|---:|---:|---:|
| 1 | Kitchen with Joy, exchange | 2.009 | 1 | 3 |
| 2 | Bar with Walt, claypit, foxglove, halfway | 6.725 | 6 | 2 |
| 3 | Club with Magnus, foundry, ironworks, pinestreet, openhouse | 8.025 | 7 | 3 |
| 4 | juniper, topbank, mill, mill2 | 6.363 | 5 | 7 |
| 5 | Casino with Cleo, studio, marble, vineyard | 6.776 | 6 | 8 |
| 6 | morning | 2.038 | 1.5 | 14.5 |
| 7 | Big game without the host match, mosswood, echo | 4.365 | 3.5 | 12.5 |
| 8 | Last table, Vera's match, silverpass | 2.328 | 2 | 14 |
| **Total using unrounded sources** | **30 timed rows** | **38.630** | **32** | **64** |

Chapters 6 through 8 need 41 of the 64 new main hours. Before commissioning more optional material, prototype one later game with a venue guarantee and a guest who remembers a shown hand. Use the same price and players twice in the design review, with the earlier promise reversed. If the best play and the outcome feel identical, change the contract before spending another chapter on it. The comparison earns no time.

### What would justify another 160 hours?

For each new arc write down the actual opponent decision, the resource at risk, the visible result and the next game that uses it. Compare it to every earlier arc in the same family. Reject a duplicate before scheduling. In the first plan, keep a separate count of unique jobs reached by a fresh player who never takes an optional offer. That route must reach the complete ending. In the longer route, keep all optional offers available after credits, with a substitute host if a crew member left. One playable version per offer counts. Neither extra arguments nor a second ending buy another hour.

## How to measure future releases

Keep the assumptions in tools/hours.js visible. Read at 200 words a minute, allow 4 seconds per decision before the first three shared cards and 9 later, then 4 seconds to review a folded hand or 11 for one played. Include the runner's deal and board animation allowances, measured opponent thinking at normal speed (site/js/talk.js), 10 seconds for a chair where applicable, a 45-second report, and its specific question and travel allowances. A stop uses 35 seconds, 12 for a perk and half a report. Sol's final game is approximated at 25 hands. The program measures decisions and behavior and estimates reading and reaction times. It samples a player following the coach about 60% of the time, with mission-specific choices as in tools/career-rates.js and tools/places.js. It is not a stopwatch.

Use a distinct id for each authored encounter and keep a list of first appearances. The planned runner should follow the actual order, carrying money, seats and past actions. Reuse the clock rules, but record only the route reached. The current runner constructs fresh eligible states to visit individual entries. It can pick the longer closing text and does not model this new connected economy. For comparison publish both the inventory count and reachable-route results, at 30%, 60% and 85%, and the separate tutorial-skip times. Exclude menus, idling, repeated deals for a goal, replay seasons, random substitutions, alternate endings, collection, routine payroll and recycled dialogue. A new customer name alone adds nothing.

**A scale check.** The 1,272 journey encounters average about 9.31 minutes including their share of introductions. At that density four hours needs about 26 distinct encounters, 96 new hours roughly 619 and 212 new hours roughly 1,366. These are workload equivalents, never quotas for extra hands. For the kitchen the figure of 26 is a workload comparison. The actual outline in 03 has two paid contests, guided practice, a rehearsal and a guest preview. Count a decision inside one of those contests only once, even if it teaches three things. For example, 300 unique words give 90 seconds, 16 early decisions give 64, eight later ones give 72, ten folds and six played hands give 106, a chair and report give 55. That is 387 seconds before opponent thinking and dealing. If the measured rest is 120 seconds this is 8.45 minutes total. Twenty-six such encounters would be only 3.66 hours. Publish what happens. Do not book the difference as travel.

## From a four-hour trial to a complete career

These are future work packages. Nothing here authorizes a release. On this repository main triggers the release workflow (.github/workflows/release.yml). Keep prototypes on a non-release branch until explicitly approved.

Each number below is one playable drop of **about four first-time hours**, usually two bookings. Ranges give separate drops in order, never one chapter-sized release. End each with a paid result, an exercised right or a resolved crew problem, a saved checkpoint and a short “More to come” page. Never end on a locked bill. Keep earlier progress usable. New planned files under site/js/ are friday.js for the rules and book.js for the pages, with new text in a separate site/friday/ directory. All other bare JavaScript filenames below refer to site/js/. No replacement of published tales or ids. Include site/index.html and the offline asset list or packaging checks whenever new assets are introduced.

| Drop and contents, in order | Files likely touched in addition to the three new areas | Depends on | Main risk and acceptance evidence |
|---|---|---|---|
| 01 • Both kitchen jobs, teaching, one paid share, guest preview, one loss route | app.js, lobby.js, store.js, tables.js, oval.js, bots.js, people.js, sight.js, coach.js, site/street.css, tools/hours.js | A private save slot and the current 2D hand loop | A purchase might be cosmetic. Play the guest at the next table, see the receipt balance and recover from $0. Apply the full trial gate below. |
| 02 • Two shifts at the bar. 03 • Rival bid and signed lease | nights.js, street.js, people.js, schemes.js | 01 guest and witnessed moves | Guest may disappear. Both choices must survive relaunch and change which opponent is present. Both shift outcomes open the lease. |
| 04 • Short-stack and timed games. 05 • Dealer trial and ruling | missions.js, places.js, tables.js, words.js | 03 time slot | A ruling may revive a broke guest. Verify the chair stays empty and the next game's invitation changes. |
| 06 • Club purchase then first cold-hall visit | career.js, places.js, people.js | 05 ruling | Chapter boundary in one drop. Stop and resume on each side of the sale, with the dealer absent from the player list when working. |
| 07 • Financing and first qualifier. 08 • Warm shift and first return. 09 • Heat dispute and deed | places.js, journey.js, schemes.js, looks.js, store.js | 06 crew and receipts | Lost claim, repeated payment. Verify the $310 example and only two priority settlements. The acquired mill must offer two prices immediately. |
| 10 • Choose guests. 11 • Joint bid. 12 • Crew conflict and independent deal comparison | people.js, mind.js, tables.js, coach.js | 09 first building | A replay may expose live cards. Compare only settled hands. An absent employee cannot be in both halls. |
| 13 • Second deed then first public qualifier. 14 • Empty seat and public response. 15 • Split prize and remaining contenders. 16 • Travel terms and rights | field.js, rungs.js, table.js, handshake.js, purse.js | 12 transfers | Prize liabilities counted twice. Reconcile all pots, seats and wage guarantees on early elimination or a deal. |
| 17 • Reputation. 18 • Opponent echoes. 19 • Prime date. 20 • Crew form and controlling stake | bots.js, schemes.js, mind.js, dossier.js | 16 calendar plus a history of shown play | False knowledge. Swap only hidden cards at a fixed public state and fixed opponent randomness. Legal opponent choices, hints and tells must agree. |
| 21 • Analyst match. 22 • Competing hosts. 23 • Wage and prize offers. 24 • Last two games, signing, credits and postscript | story.js, store.js, app.js, tables.js | 20, including a funded and an unfunded save | A loss could block credits. Finish with both clauses, with and without a partner, and with no optional flags. Verify the resulting calendar. |

### A playable stop after any drop

For each number in a grouped row, use the same file list and acceptance checks as that row. It needs the previous numbered main drop plus the named dependency. Give the player a receipt and at least one hand using their new right before showing the stopping point. In a split chapter, the same checkpoint belongs to the later drop as its opening state and adds no minutes there. Optional drops never sit between the player and that resume button.

### Optional drops

These can ship between the main drops once their dependency is met. Publishing a pack does not grant early access. In the complete game each job becomes available in its designated chapter. The number refers to the work package, independent of publication order. A unit below is a unique written arc, not a reskin or a four-hour minimum. Shorter units can ship together. Each uses site/friday/, book.js, friday.js and the hours runner in addition to the named files. Every release needs a clean off-ramp to the unchanged main invitation.

| Packages | Distinct work per drop | Additional areas | Ready after | Reject the drop if |
|---|---|---|---|---|
| 25–29 | One early service contract each, dispatch, rent, linen, relief staff, a closing time | places.js, missions.js | 03 | The service does not change a real table or roster |
| 30–36 | One operating dispute each, keys, travel, maintenance, crowding, supplier, staffing, reopening | places.js, journey.js, floor.js | 09 | A ruling leaves the next table unchanged |
| 37–44 | One event each, qualifier, guarantee, overflow, draw, split, cancellation, renewal, disputed bid | circuit.js, field.js, handshake.js | 16 | An optional fee bypasses a rank or pays twice |
| 45–57 | Thirteen personal arcs. One per supporting lead plus a crew reunion. Each has a private request, a different poker problem and a return scene | people.js, schemes.js, mentor.js | Once its lead has appeared in Main, reunion after 20 | A player needs any private fact to continue Main |
| 58–60 | Four separate wild invitations per pack, in the order in 02. Each is about one hour | nights.js, places.js, oval.js | Respective booking triggers in 02, with the last pack available by 24 | An invitation steals Continue, carries cash across or appears early |
| 61–84 | Twenty-four new contract arcs, four per family across venue access, travel, workforce, suppliers, event guarantees and competition | places.js, field.js, floor.js, handshake.js | 24 plus a passing pilot in the same family | Two arcs have the same opponent problem, right at stake and consequence |
| 85–99 | Fifteen return arcs, twelve leads and three pairs who disagree over a prior decision | people.js, schemes.js, journey.js | Related first arc and 24 | A returning player behaves like the original encounter |
| 100 | Four extra hours across the same wild bills, with a different puzzle or role in each added act | nights.js, places.js | 58–60 | Only the rules, deck order or costume change |

For example, the linen contract in 27 combines three separate pressures. The laundry will sponsor a knockout table if every shift has a seat. A late delivery leaves one shift short. Decide whether to use the room's reserve, face the excluded shift captain under the posted entry limit, then play the remaining guests for the renewal. Reuse the survival problem from site/tales/laundry.js. Discard its old introduction. The client comes back with a smaller fee and picks the last guest if the captain wins. Count only the version played.

The expansion needs the same level of distinction. These are brief ideas for the 24 contracts, one per cell. Each still needs a priced choice, an opponent response revealed through play and a persistent result before it can earn hours.

| Family | First contract | Second | Third | Fourth |
|---|---|---|---|---|
| Venue access | Play for an elevator key before the short game ends | Split the quiet room between two incompatible shifts | Decide who gets the last three qualifying chairs at the pier | Give a displaced host the best seat or face their full crew |
| Travel | Risk a connection to finish a two-player ferry game | Pick a temporary table after three hands at the airport | Pay for a bus by running a capped late game | Honor a delayed winner's place at a cost to the waiting list |
| Workforce | Price a teacher's relief shift after watching their student | Give up the dealer's chair when a friend challenges the ruling | Keep one driver on call while the other plays for a shift | Back a trainee against the crew that taught them |
| Suppliers | Halt a tournament over a suspect pack between deals | Decide how to compensate guests after a misprinted entry | Refuse a bidder whose habit is finishing second | Negotiate a table rental while playing with half a stack |
| Guarantees | Offer two smaller prizes against one risky top prize | Settle an uneven split after a short player wins the main pot | Choose whether losing a qualifier should forfeit a travel subsidy | Set the last paid place before playing a table of three |
| Competition | Detect a disguised rival by public actions | Keep a cautious customer when a rival pays for a louder game | Use a known bluffing image against a rival's guest list | Bid for a night after seeing which opponent never bets first |

For 85–96 use the twelve leads in the order of the cast table in 03. Their private choices change which request they bring back. For 97–99 pair the dispatcher with the dealer over a shift, the bookkeeper with the landlord over rent, and the strongest reader with the hotel buyer over a price. Resolve each at the table with a new counterstrategy. For 100 add one distinct act to each of four late bills. For example, after the circus seat changes, take responsibility for pricing the empty chair using the observed tendencies. If that is only a longer replay, cut it.

Packages 01–24 give 96 hours. The next 20, 13 and 3 packages give 80, 52 and 12. The last 24, 15 and 1 add 96, 60 and 4. At 100 four-hour packages this is a serious writing commitment. Combine or cut releases when measurements disagree. Never stretch a table to hit the package number.

### Check the first slice in pieces

| First encounter | Target minutes | Count it only when |
|---|---:|---|
| Missing shift and a finished hand | 5 | I choose five cards myself |
| Rules through play | 42 | I make different decisions and see them settle |
| First paid contest and its consequence | 58 | My seat is live or there is a new task after elimination |
| Count the first envelope | 15 | I compare the cash result with what the customer pays |
| Guest rehearsal and offer | 60 | Someone responds to the price or a witnessed play |
| Second featured table | 25 | I face Joy, ending early on elimination |
| Purchase and first use of the guest seat | 35 | The new guest actually plays |
| **Guided route target** | **240** | **No minimum time per scene** |

The target is particularly vulnerable at the two receipts. A 45-second report earns 45 seconds. Neither reading an unchanged quote for 15 minutes nor clicking through a lesson twice earns the balance. Price a second offer, choose a guest and play the consequence, or cut the slot. The kitchen's first season and Joy’s match contribute only about 44 minutes together in 04. A four-hour pilot still needs real writing.

### Gate for the first four hours

- Use two kitchen jobs, the book, a $5 entry, a $30 quarter share, three contrasting early opponents plus the familiar kitchen cast, a sponsor and a real follow-on guest. No property screen beyond the signed share. First check whether that loop works.
- Watch five new players and five practiced ones independently, offline. At minutes 30 and 180 ask what they are trying to buy, what can be lost and what to do next. Require at least four of five in each group to answer all three without opening Help. At least four beginners must be able to explain calling versus raising after playing. Ask each player to point to a later bet or lineup changed by an earlier action.
- At the second receipt check $46 before purchase on the stated win, $29 on the alternative loss. In each path select the same guest. At the bar the player’s chair choice must survive the other investor’s claim. Then try the $0 sponsored path and the two eight-chapter budgets in 02. Reconcile all entries, deposits, claims and debts to the cent. No favorable deal or required winner can be used to pass these checks.
- Verify identical public histories with changed unseen cards, after-fold privacy, conflicting priorities, elimination, split pots, sponsored losses and no extra entry on resume. Compare cautious, ordinary and assertive play at the 30%, 60% and 85% coach settings. Treat these as simulated policies, never skill diagnoses. Do not rubber-band the cards to fit a time target.
- Launch offline straight to Home, start a quick game, interrupt the new career mid-hand and return. Resume an old career and an old train stop unchanged. A failed write must be visible and recoverable. Force a quit immediately before and after the signed receipt and check the same balance each time.
- Proceed only if the measured guided trial lands near three to five hours, losing players reach a changed next game without replaying and the new right is used before the trial ends. If short, publish the shorter time or add a new decision with a visible consequence. If long, cut explanations and redundant games first. Repeat these checks on every new drop.

### Save and rollback contract

site/js/store.js uses showdown-school, a career run and trip with timestamps, and a separate climb. site/js/station.js distinguishes an active trip inside the career run from the separate miles trip. Preserve both even when the career trip has priority on screen. Keep the existing personal hand archive separate as well (README.md, Your file, and site/js/dossier.js). site/js/tables.js uses showdown-table and kind-specific keys. The old progress depends on stable room, person, mission, stop and night identifiers and order (README.md, site/js/circuit.js, site/js/nights.js). Never insert new work into those sequences.

1. Before the first new write, read and validate old data locally, including live hands, trip, notebook, goals, settings and school records. Preserve the originals byte for byte. Offer a local backup. If space is short, leave existing play accessible and report the problem before creating a new slot.
2. Home offers **Continue original career** with its existing position and **Start The Friday Book** separately. A returning player chooses what to resume. Never translate old cards into cash, reset an epoch, duplicate winnings or silently mark a chapter done. New and old runs can coexist. Only read an existing lesson result to suggest shorter explanations, with a full tutorial still available.
3. Give the new slot its own version, content ids, chapter, job, outstanding choices, people, loans, assigned chairs, chips, deal state, turn, action history, randomness state and last settled receipt id. Commit the table and money as one local snapshot. Write an alternate copy, validate it on readback, then mark the active version. Keep the last valid snapshot. A paid entry and a receipt each have a unique job and game id. Reopening cannot pay twice.
4. Save on each completed action, business choice and settlement. On failure pause before advancing, show the last persisted action and allow retry or a local export. Never overwrite an unreadable or newer save. A rollback leaves the new slot alone and the original game usable. A later update resumes from the latest valid compatible snapshot. A reset targets only the explicitly selected slot.
5. Check empty, active, finished, interrupted, full-storage, corrupt, duplicate-settlement, older-app and future-version cases offline on the packaged Mac build. Keep local-only career state out of shared hands and cloud merging. These are proposed checks, not tests run for this plan.
