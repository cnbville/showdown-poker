# What could go wrong for Cain

## Fixed by the brief

Cain Buu is the only player character. He was a star NCAA edge rusher for LSU and the projected No. 1 overall pick. An excruciating injury ended his playing career permanently. He now drives for Boober in New York City. Keep that spelling. He has fallen back into gang life by the first moment. He can use poker against strangers to fund crime and take territory. Other gangs remain active on their own. All the named people and business arrangements in the story are fictional. No actual player, team official or real injury is being portrayed.

## Choices made for this draft

**What changed.** Length is open. The 56 weeks are the first written career. I treated a complete ending, continuing as Cain and voluntary retirement as compatible choices. I chose 13-week quarters, a 52-week competitive cycle, a four-week operator review, eight conditional later stories and a separate branch of play for serious custody. These are design proposals. The earlier gang and business numbers remain starting points for balance checks. No real person’s involvement or real legal outcome is asserted.

I added Yvonne’s household, Dre’s professional success and two independent adult relationship possibilities. An exclusive commitment must be chosen by both people. A single life has the same access to poker, ownership and the ending. The retirement record keeps a separate last active save. Expect to revise the number of active rivals, review frequency and pace of time after observing players.

- I put the injury before the draft. Cain never receives a professional contract. I left his age, exact injury, year, jersey number, financial history and medical details open. He is an adult. The $40 is spendable game cash at the opening. It says nothing about his lifetime earnings.
- Sam provides a spare room in Jackson Heights. The car is rented. Early rides are short, authored opportunities. Boober has no online account, live location, real fare rates or customer data. I used the 56 neighborhoods and 99 routes of the completed Boroughs prototype. Its streets support fictional conflicts. No claim about real New York business rules or prices is intended.
- The six fictional crews use the [names and naming references in 01](01-diagnosis-and-directions.md#what-people-call-them). Real examples informed the names. No claims about real control of these streets are intended. No clearance or exhaustive name-collision check has been done. The map prototype retains its own original labels and data keys. Keep those stable when translating its records. The public plan contains no prototype assets or executable changes.
- Ren runs Eight-Nine when the career starts. The opening $5 fare, duty to Sam, hospital, threat and $15 response are career choices. A lawful player starts with a past and can walk away before committing a crime. The public player, independent owner and criminal boss can all reach the finale. These choices need actual players.

## Test the structure before commissioning it

The [Bellwater review](../reviews/bellwater-gap-test.md) and [earlier gap test](../reviews/first-pick-gap-test.md) are historical. The latter used the smaller map. Here is what I checked against **First Pick • Boroughs** and what still needs an integrated game.

### What the completed map actually did

I ran the map’s existing `tests/simulation.cjs`. Its deterministic season, accounting, succession, route, duplicate-result, 252 scheduled stop, 56 local choice and 15 borough ending checks passed. Its full-route example pays $20 back at Joy’s and twice the entry everywhere else. It tests that the stops work when funded. The map does not deal real hands.

I also followed its unmodified `src/simulation.js` from the default opening, seed 83021, closing once per week. In the first three rows try all four regular offers in order and the even-week event. Skip a blocked seat. Spend no driver shifts on fares. Choose the featured public story if eligible, except on the first row which alternates public and commercial. In the last three rows travel to the selected local door, drive six shifts before entry and use the seventh for the public decision if available. Ignore all optional investments. Dollar figures are simulated wallet balances. These runs use the demo rules, before the career changes.

| Inputs over 56 closes | Seats entered | Local cases reached | Named events entered | Cash left |
|---|---:|---:|---:|---:|
| Full-route example above | 252 | 56 | 28 | $130,369 |
| Return exactly the entry every time | 78 | 52 | 1 | $40 |
| Lose every entry | 4 | 4 | 0 | $0 |
| First local public offer only, six fares, break even | 56 | 56 | 0 | $2,080 |
| First local public offer only, six fares, lose every game | 55 | 55 | 0 | $880 |
| Cheapest local public offer only, six fares, lose every game | 56 | 56 | 0 | $330 |

**The failure in week 49.** The player who always lost at the first public door arrived at the $1,800 ballroom with $860. Selecting the cheapest door every week left $1,010 before Apron Lights at $700. The last row proves access to 56 local choices in this narrow exercise. It proves nothing about the cost of 28 championship events. Make the [fallback for every week](05-hours-and-build-order.md#the-56-week-calendar) and the separate public sponsor visible. Requiring six rides every week would be a grind. No career route should require that exercise.

**Two ways to leave the map alone.** With no inputs beyond closing, Eight-Nine lost Cab Rank and its one crew to Kells Block at close two. It ended with $45, no one on staff and no block. The map recorded 55 contests and 44 changes of holder. Contributing just $15 at the start and then closing produced 55 contests, 43 transfers and five Eight-Nine sites with two groups and $358 at the end. On both runs the Wolcott Boys took Supper Block in week 3 and kept it through week 56. This is a counterexample to a fixed takeover script. It is one seed, not a balance forecast.

**Weak points the demo exposed.** Nessa finished the unattended run with $301,934. In the all-winning route the raw attention counter hit 112. Each personal visit cannot automatically become an investigation or cripple the last half of the game. Keep operating costs, treasury limits, named evidence and the ability to contest missing pay. Require a finite result for every hearing. Run ordinary cash games after a cleared case with no new evidence and check that a repeated visit cannot reopen the same complaint. Test uncapped and capped finances side by side.

### Which rules are proposals

| Issue | What carries across | What the career adds or changes |
|---|---|---|
| Calendar | One map, 56 closes, four regular opportunities plus a separate event on even weeks | Eight chapters, hand-by-hand poker, then an optional continuing calendar beyond the demo. Checkpoints 1, 23 and 49 cannot replace the ongoing ledger. |
| Sale of the list | $15 from Kells, immediate exit and one attention | Return the sealed envelope immediately. The demo would keep it sealed until returned or the end of week two. |
| Leadership | A funded bid, actual settlement and two different successes | Require meaningful poker funding, a host and two named supporters. Validate fare-only, $1 token, inherited debt, coup and paid return after losing the last crew. |
| Street and business | Changes to doors, actual payroll, local effects, lease prices, linked decisions | Charge retainers, keep customers finite and remove double income on the hotel upgrade. Show the real impact of the $600 shortfall twice on consecutive statements. |
| Crime | Entry and location pressure are separate | Evidence and hearings, a separate permanent homicide record and an ending that can cost Cain his freedom. No treatment of allegations as established facts. |
| Poker | A single valid outstanding ticket returns a stack once | The demonstration awards a title on a positive final stack. Only an actual championship winner earns it here. A positive runner-up payout never suffices. |
| Control | The map provides six gang keys and a civilian key | The two leadership struggles, company votes, story aliases and human consequences live in the career. Preserve incoming keys and translate any display strings. |
| Production | The finished prototype can illustrate the brief | No changes to the game, map, save format, art or table experiment. No production path depends on a separate viewer. |

### What the two clocks can hide

The eight regular outings of a level leave little slack for side trips. Check the first five-hour job against the actual number of unique decisions and tables. Reject the hour estimate if the player is redoing a previous situation. At each level test a late optional result after the local close, an early local choice made out of order, a pulled private date, an eliminated player and an unchanged block. In any run with no street transfer, advancing the guest, worker or creditor is still necessary.

Before accepting the full season, check the following transitions on a continuous save.

1. Complete a featured case early in a traveling slot. Play a second room before settlement. Require zero tip. Play a different local room afterward and confirm a single $5 bonus on the next local fare that week.
2. Spend seven shifts before a public decision. Keep it open for later, warn on the last week and award no invented fourth vote. Reverse the order of the four linked cases in every borough. Preserve the actual outcome and every veto.
3. Enter week 23 with the street independent, already taken, already held, inaccessible and under truce. Add one active fight elsewhere. Require at most one actual contest and a real booking decision in every case. Revisit the payer in level 19.
4. Arrive in week 49 as manager, small lessee or outsider, on allied and hostile turf. Lose the next private date. Still reach the public event. Check no overlapping dividends or double wages.
5. Win no tournament and decline every crime. Then try the two leadership bids on a second run with no P or B jobs. Four $300 host substitutes require four distinct wins and terms, alongside the two $3,000 rooms, two leads and majority. No one can buy the title or an extra company vote.
6. Close week 56 with a late local letter, an unresolved case and a player eliminated in the final. Resolve all three once. Restore that save. There must be no second board count, unrequested close, ghost champion or repeated dividend.


### What can be checked on paper

- **28 Main problems, 84 approaches.** Every level has a player, crew and private entrance, one continuing outcome after a loss and three or four independent jobs. Only one entrance is counted per level. Nobody needs to win a side job to see the next chapter.
- **96 jobs, 96 immediate uses, 96 returns.** Each entry names a practical result from completing it even after a loss, a stronger possible outcome and the appointment that can use it again. The first 93 return in a later level. The last three return at the board or the final breakfast. No level requires an unseen later result.
- **Choice coverage.** Sixteen levels have three optional jobs, twelve have four. That gives 16 × 8 + 12 × 16 = 320 local subsets. Pair them with three entrances and a win or loss for 1,920 local combinations. The schedule allows each set before the main contest. This does not prove that every staff member, cash state or branch of dialogue works. The riskiest cases are zero free cash, an unavailable ally, a seized property and a pending hearing at the same time.
- **Alternative order.** Playing all jobs in every possible order gives 16 × 6 + 12 × 24 = 384 local orders. Test whether the same benefits find their appointment. If order changes a result, it must come from an announced conflict, a paid fee or a visible choice. Completing a job last must never overwrite an earlier signed agreement.
- **Historical estimate.** 112 Main + 73 People + 93 Business + 104 Underworld + 16 After Hours = 398. The old ledger allocated 176.75 hours of adaptation and 221.25 new. Preserve these figures to audit assumptions. They are neither required nor measured. No later story or ordinary continuing week is included. Time the actual routes separately.

**Checks for the continuing design.** I matched the campaign’s 124 job codes to 124 continuing facts, 114 of them also attached to an existing source assignment. All 28 levels have a personal beat. The eight later stories have separate conditions. I checked every scheduled door, listed price, legality flag, weekly fallback and linked borough against the handoff data. I calculated 90 distribution cases across six possible ownership counts, five possible counts of paid dates and three program prices. The first quarter’s heat weeks are 58, 61, 64 and 67. Annual dates 108, 160 and 212 do not collide with those quarterly heats or their later equivalents. These are document and arithmetic checks. They say nothing about whether a particular customer would sign, a hand would be won or a person would enjoy returning.

**Earlier checks.** I enumerated the local subsets and orders against the written level IDs, previous estimates and return destinations. I checked the first 201 source rows against each mission’s rework allowance and the larger 400-row list against the parent inventory. This checks references and sums. There is no runtime simulation of a live guest list, a bankroll, a police case or an actual win rate for this story.

### Try the first four answers

| At the car | After the first fare | What survives a loss at Joy’s |
|---|---|---|
| Pay for Ellis’s murder | $45 cash, $2,000 owed to Sam. Val succeeds Ellis. | Inez still gets the news, Kells Block still moves, Sam can refuse a job and his proxy. |
| Sell Ren’s list with Sam’s hours | $60, envelope returned. Cain is out. Covering the next shift gives up the next $5 fare. | $55 after losing the entry. A shift correction cannot erase the sale. |
| Give a statement | $45. The private pickup goes to Nico. | Public game, Sam’s driver coalition and the chance to leave Eight-Nine remain. |
| Walk away | $45. Ellis remains in charge. | The call comes through Inez. No payment or statement has been invented. |

Check these separately from the 1,920 scheduling combinations. In every case skip the first three jobs, then try all eight subsets. A staffed ride, the released watch and the cab debt cannot stand in for one another. A witness who heard the price before the ambulance left cannot know that Cain paid unless they learned it separately.

### Try to break the territory rules

- **Take every name off the table.** Cash out of a strangers’ game. Ask what the money could buy, which gang has the street and what happens if I decline. If the answer requires meeting a particular opponent, move the story beat to the phone or the destination.
- **Count the cash.** In the waterfront trial test a $400 entry returning $0, $400, $1,139, $1,140 and $1,160. Preserving $500 of starting wealth needs $740 profit, so the exact gross threshold is $1,140. At $1,139 I can still pay $740 if I dip into principal. Never silently force that transfer. Send $740 twice from the same receipt and require the second request to fail.
- **Do nothing.** Run two closes with the same seed. At Cab Rank a funded one-crew tie belongs to Eight-Nine. Refusal permits Kells Block to take it unless the residents have support. In a separate Bronx trial remove every player intervention. East 141st must still be able to take Boiler Court. Publish both sides’ initial cash, committed crews, spent amounts and resulting access.
- **A city that eats itself.** Run 56 closes with a passive player. Check how soon one faction can own every door. A broken connection blocks expansion. A displaced group needs a real host or an ally. If one faction always sweeps, adjust income or commitments and rerun. No automatic resets, infinite payroll or handouts.
- **A boss without a street.** Keep a business lease after losing the block. Defeat a gang without erasing its contracts. Pay Sam back, then ask for his proxy. Elect separate Eight-Nine and Marchesi leaders. Test no private route and zero paid extra games through the same 28 public levels. No lawful route requires joining a crime at the first screen.
- **An irreversible decision in the first minute.** Ask what the confirmation buys and whose money leaves. If either is unclear rewrite it before proceeding. Show the real loss early. No compulsory act, lucky reprieve, police fine that clears a murder or cash reward just for killing a rival.

### Stress the economy

1. **Almost broke.** Four $5 shifts and $1 net poker leave $61. Paying $60 leaves $1. The earned guest must still appear. At $0, $1 and $4.99 show a paid role or a sponsor for a new contest. At $5 the original entry remains. Reserved payroll never counts.
2. **The generous patron.** From $66, buying outright leaves $18 after two normal $6 payments. Nessa’s help leaves $42 after two $3 cuts. The $24 advantage is deliberate and available once. Make the displaced guest and later private demand visible. A late buyer owes two later positive payments. Use a checkpoint outside the trial to test early closure and buyout.
3. **A weaker player.** Reduce only the example’s net poker profit to 90%, keeping all contracts. Chapter four opens with $370 for a usual $400 game. At break-even, chapter two ends with $284 before the $300 shuttle. These are affordability misses. Give the player a paid or sponsored alternative and show which customer now belongs to Nico. No repeated shift to fill a bar.
4. **Deliberately lose fast.** Take every side story before level 6 closes. Ten hours add no extra business settlement. Compare a player who rapidly busts in the eight Main outings with someone protecting the named bookings. If early elimination gives better money per minute and equal opportunities, the customer losses are too weak. Protect the loser’s next way in while letting a serious win keep the better contract.
5. **Wealth.** At the six-holding stage, losing two $52,000 orders puts the second purchase $25,236 out of reach on the worked route. A free detour can no longer erase that gap. Distinct play, a real sale, a separate commission or a different role can. Check trust, time and staffing still matter to a player with $1 million.

### Try to own the underworld

**One financially possible entrance.** Keep the regular owner route until the $8,000 hall decision. Refuse that purchase. Free cash at that point is $10,244, enough to fund two $3,000 rooms with $4,244 left before later costs. The player still needs separate wins, two willing leads, four host commitments and a crew majority. The new cash flow loses $640 a week from the hall and only gains a room’s net after actually opening it. This covers the purchase price. Both wins and the agreements remain uncertain. Reserve $1,200 more for four fallback shifts on the fast route, leaving $3,044 of that initial cushion. This example prices commitments only. Test the actual order of wins, leadership dates and payroll. If the second lead refuses, the money stays with the player and the chair remains out of reach.

**Power without a friendly staff.** Fire a lead after winning a district. Fear alone cannot appoint their replacement. A promised hearing can supply a path back to a game. Nobody supplies a guaranteed vote. Win the succession contest with one supporter and lose the chair. Win with two and spend a week experiencing the financial cost of ending a collection. If there is no change on screen outside a number, stop and rewrite that choice.

**A collector and a protector.** Before subsequent challenges, the three-week comparison in 02 is $2,040 against $1,600. With two closed weeks at $60 each and $1,400 compensation, the collector is at $520 after five weeks. The protector is at $2,800 if the room remains staffed and the fourth-week defense succeeds. A quiet owner who wins every defense can still out-earn the licensed bar. Compare ten actual weeks across all three positions. Pressure must come from people and specific accounts, never a random unavoidable punishment.

**Hearing before a personal contest.** Suspend a room, fill a wage reserve, call a loan and put the hearing on the eve of a qualifier. Freeze only the implicated interest. A deputy cannot win Cain’s title. Settle the absence once. Put the unstarted personal contest back on the phone. A previously recorded bust is final.

### How the story could still feel generic

| Danger | Specific test | Change if it fails |
|---|---|---|
| Every job is another errand for a cash bonus | Hide all cash totals and ask what the last side game changed. | Show the worker, seat, opening offer or witness first. Cut a job that adds only another line of dialogue. |
| Every level feels like the same three buttons | Compare the cold hall, the missing prize and the hotel with the names hidden. | Make the first a struggle for a seat, the second a fight over liability and the third a field built from actual customers. Keep the route labels in the design file. Present people and concrete actions to the player. |
| The player feels forced to clear the whole map | Send an impatient player through all Main appointments with no side completions. | Restore any missing essential fact or affordable role through Main. Let the player lose the advantage. |
| Violence and bookkeeping drown out poker | Measure time after onboarding, including businesses and criminal decisions. | Aim for 70% at a table or immediate review. Put long accounting on an optional receipt. Cut repeated questioning before lengthening a hand. |
| The lawful version feels like watching someone else’s career | Complete every U story while refusing crime. Name a person protected at a real cost, a rival still in business and a property that changed hands. | Give the public player a real entry and control over the commitment. |
| The criminal version feels like a morality quiz | Play for money and control. Track a lost customer, a profitable threat, a friend refusing work and a crew member who challenges the boss. | Bring the victim back with independent power. Let a profitable choice stay profitable when Cain can carry the risk. |
| Cain’s football career is decoration | Decline every appearance. Compare a former teammate’s visit, someone else trading on his name and the empty second ballroom. | Rewrite any scene that still assumes consent or grants a magical read. Never force a replay of the injury. |
| The city forgets | Visit the diner as driver, partner, employer and former owner, with sound off. | Change the person in the booth, the car at the curb and the next offer. A signed refusal survives a sale. |

## Can the continuing game break?

### Reconciliations possible on paper

These examples use selected inputs to expose design errors. None is a measured win rate, a forecast of ordinary income or a substitute for a playable save.

| Example | Check | Result and design consequence |
|---|---|---|
| A player loses every public heat | A sponsor pays the $20 entry. An eighth-place result returns zero. | Sponsor loses $20. The player gets no prize or points but can play a different public field. No forced Boober loop. |
| A backed winner | $80 first prize less $20 principal leaves $60 shared equally. | Cain gets $30 and the backer gets $50. The 5 points belong to the entrant. |
| Eight funded entrants | 8 × $20 = $160. $80 + $50 + $30 = $160. | No extra contribution from the host or a salary from a prize pot. Two firsts cap a quarter at 10 points. |
| Familiar name wins every quarter | Four pairs of invitations, with a different eligible player replacing each duplicate, plus the open place. | Nine distinct people or a disclosed shortfall. No qualification based on wealth. No tenth seat by ownership. |
| A paid defense after a loss | At $60 free, a $20 bust leaves $40. Honoring the $40 wage leaves zero. | At 3–3 the incumbent stays. The treasury closes on $14. Cain still has a sponsored way back. |
| Conditional peace | Withdraw both $60 bids for $10 of personal settlement money. Keep the $40 promise separate. | Treasury ends on $74, not $134. The same truce cannot be bought twice. |
| One hall, one partner | A $2,000 purchase gives the lead 25% of a $640 surplus. | $160 + $480 = $640. A complete $5,600 sale splits $1,400 + $4,200. A minority stake survives a sale of the other fraction. |
| Missing revenue | A three-block owner has three exclusive dates and one empty date. | 3 × $55,000 × 3/5 = $99,000. Four standard dates would give $120,000. The separate operator wage is payable exactly once. |
| Perpetual rich player | Assume every standard date sells for 52 weeks and Cain owns three blocks. | $1,560,000 before other holdings. That sensitivity is intentionally visible. Test whether meaningful opposition survives that income. Do not silently tax a successful player back to zero. |
| A long absence | Count 156 closes from 57 through 212 inclusive. | Release at 213, after 12 quarters and 39 possible four-week terms. No wages for Cain as operator. No events charged while the app was closed. |

### Stress routes for a future build

| Start and deliberate pressure | Pass only if |
|---|---|
| $0, no member status, all private doors hostile, all seven shifts used | A different sponsored field is visible without requiring a new ride or a criminal favor. A self-imposed no-play limit still stands until the next close. |
| Keep the original $5 game as a favorite for two years | It remains affordable. Newcomers, local work and witnessed habits change specific encounters. No artificial boost to opposing cards. |
| Buy all available legal assets and accept every outside sponsorship | No person, seat, customer or pledged dollar serves two mutually exclusive contracts. An employee can still leave. |
| Take command of both organizations and demand the same room | One party delegates. One award, one actual payee. Nobody votes on both sides or earns a pledge for a contrived loss. |
| Retire without a trophy, property or surviving supporters | The player can finish with an honest record. Restoring the active point cannot sell the same asset twice or change the sealed historical ending. |
| Give the weekly accounts to a manager, then pass time | Compare explicit closes with advancing to identical decision points. Same money, wages, unresolved cases, staff, bids and elapsed weeks. A manager cannot buy a personal vote. |
| Serve time with no household contact or eligible lieutenant | A public custodian honors existing instructions only. No new criminal act. No random witness. No indefinite wait for a letter or a place to live on release. |
| Keep a partner completely outside the business | No forced disclosure, investment, affair or poker advantage. Test honest refusals, a signed boundary, a witnessed breach and an allegation with no evidence separately. |
| End a relationship while the other adult owns a business interest | Return only actual property and deposits. A share stays with its owner. No duplicate key or invented heir. |
| Revisit all 56 local hosts across several years | Resolve choices once. Rewards never stack. A fourth borough decision made late affects the future only. No replay of a dead host. |
| Shut the room during an outstanding ticket, quit and relaunch | Complete the exact hand and ticket first. Apply the closure afterward. A receipt can pay, move a date or advance a week only once. |
| Skip all eight later stories, then return after a long break | A player can find the last result, next credible offer, unfulfilled promise and personal relationship in two actions from Home. |
| Keep playing after the eight are finished | No renamed copies of old stories. A live booking, genuine rival objective, ordinary table or quiet week is enough. An autonomous change can be traced to an actual cause. |

### The most important risks still open

**Success can hollow out the economy.** Sample identical saves as a passive three-block owner, a staffed owner and a cash player. Count funded dates, empty weeks, disputes the player cared about and any poker sessions they chose for reasons beyond paying costs. If guaranteed orders make this automatic, shorten the offer term or make the customer actually contestable. If a healthy paid company can never enjoy peace, reduce intervention frequency.

**Twenty people can feel like a telephone directory.** On a return visit, ask the player to name the last two people they disappointed. Put the most relevant message first. Keep other consequences visible in the venue instead of forcing five calls in a row. A player should sometimes get to play a full table without a single plot interruption.

**Time can erase agency.** Let people try time advance during a labor dispute and a period of incarceration. If they cannot explain why a room changed hands, add the missing warning and stop. If quarter advance stops for every trivial renewal, improve the mandate. A forced absence cannot become 156 administrative screens.

**Fiction can overpromise freedom.** Eight follow-ups are finite and some will never appear on a given save. The game still needs actual opponent behavior, a survivable economy and voluntary replay value when the writing ends. Give players a complete stopping point. An empty to-do list is acceptable.

**Storage can grow forever.** Compare an ordinary save, 520 closes and 2,600 closes. Preserve identities, funded transactions, witnesses, active contracts, the original ending and recent hands. Summarize old weekly statements only after checking balances and all open references. Test recovery from an interrupted save during an advance and version mismatch without touching older game keys.

## Checks still needed

The published 4.9 code has room-based memory in site/js/career.js and accumulated image in site/js/bots.js. Cain needs personal witnesses. The display checks hand completion in site/js/tables.js and site/js/sight.js. Inspect the opponent decision inputs, coach, accessibility text and replay separately. A risk of sharing too much state is no evidence that opponents cheat.

The old title preference in site/js/title.js and fallback storage key in site/js/tables.js need explicit treatment. Verify Home, immediate quick play through site/js/lobby.js, and separate saves including site/js/store.js. The first release needs a packaged offline Mac check with the old preference, old career, train trip and a suspended hand. A failed save must leave a usable prior copy.

The earlier 4.9 measurements and standalone Boroughs probes are evidence about those two sources. The integrated game has no build. I have not played a continuous Cain save, measured a new hand or observed a player returning after the credits. A ten-minute source conflict may require a completely new table when moved to New York.

**First decision.** Test the first hand, Cab Rank’s two closes, three optional jobs and a takeover involving anonymous players. Test a separate completed save with money, authority and an appointment Cain cannot buy back. If a rich player has no interesting decision, fix that before expanding the city.
