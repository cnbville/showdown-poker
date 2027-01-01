# First Pick • Career gap test

**Decision — prove the first two weeks, a loss of all territory and one late takeover before commissioning 398 hours.** A poker game against strangers can decide who owns tomorrow’s street. The arithmetic works. But in the newer prototype Cain can reach command on driving income alone, and in 126 of 128 paired runs, covering later shortfalls at the deadline left the entire territory sequence unchanged. Main plus every Underworld mission has 216 scheduled hours. The other 182 need a reason to matter to that player.

This review covers the seven [Cain Buu planning files](../cain-buu/00-summary.md) at **cf9b850**. It leaves them unchanged. It separates the plan from a standalone map simulation still in development and from the original 4.9 game. Findings about the prototype apply to the snapshot identified below. No Cain campaign has been built or timed. Read the [level-by-level audit with spoilers](first-pick-gap-test-SPOILERS.md) for all 28 levels, the campaign clocks, branch collisions, elections and alternate endings.

## What to fix first

| Priority | Finding | Decision to make before expanding |
|---|---|---|
| Blocker | In 126 of 128 paired runs, covering due shortfalls produced exactly the same street winners as paying only the opening $15. | Show what the next dollar can change. Let money secure specific help, a fallback or a future foothold when the current fight cannot be won. |
| Blocker | The new host route works but a broke crew can wait for weeks with no viable bid. | Quote the cost of a credible return and offer a host or coalition when cash alone will not help. |
| Blocker | A $10 intervention can neutralize a $12,000 move anywhere. Rivals also consolidate too quickly when ignored. | Give negotiations a real sponsor and local price. Limit simultaneous expansion by staff, cash, promises and neighbors. |
| Blocker | The map counts two pledges as command. The story requires supporters and a leadership contest. | Keep money, loyalty, authority and ownership separate. Use one succession rule. |
| Blocker | The owner ledger balances by chapter. The schedule does not establish that money is in hand before every purchase or contest. | Write the 56 closes and record the payer, time and failure branch of each income stream. |
| Blocker | 398 is an allocation. Repetition and optional content carry most of the risk. | Time new scenes on one compatible save before quoting a duration. |
| Before the city | The story’s garage contact Nico and the map’s Velvet lieutenant Nico Wells could be read as the same person. A street and a gaming room also share names. | Use stable identities and separate street, lease, event host and creditor records. |
| Before the city | A side story can disappear from the player's experience for 120 hours before its return. | Show a consequence tonight and a short reminder before the distant payoff. |

## What actually ran

I replayed the standalone map’s decision logic in memory using Node 24.5.0. No UI, saved user state, game files or map files were changed. Frozen inputs were the then-current `src/simulation.js` (250 lines, 15,158 bytes, SHA-256 `8505ffa0ae1e9c4b779ab51d0d57ff21955c152fec5bab0cd352ad7fb32c8b8e`) and its five JSON inputs. The first 12 characters of the data digests are crews `30f7cec985a1`, events `68a3864ba2de`, world `d38e8e01f8f0`, venues `3363428fc526`, footprints `aabdf2e5b0cb`. I repeated the sweep and checkpoint calculations against `e38254d5b26d`. Results matched. That version returns a still-held envelope to Sam at the second close. A third revision changed displaced crews, recruitment and truces. That snapshot was `5323282b015e`. A fourth broadened who can hire a departing group. **Unless explicitly labeled, all measured map results in both reports use this fourth snapshot** (`c4b2d7d6483ab86fc3bd125bc02f5b3073d08a140f06cecad961372fc9bb0e23`, same five data files). Recheck any newer version. References below to actions or functions mean this module unless another file is named.

- **512 seasons, 28,672 closes per revision.** Start each of four policies from the opening, return Sam’s envelope, set only the initial simulation seed to each integer 0 through 127, then use normal actions through week 56. This varies rival order and recruitment. The UI’s default seed 83021 was checked separately. No simulated hand receipts were used in the 512-season sweep. This is a sensitivity sweep, not an estimate of player probabilities.
- **172,032 gang accounts reconciled per sweep.** Six per close. Zero failures of opening balance plus gross less wages and spend equals ending balance, with no negative endings. Transfers before the close are already in its opening balance. This check alone cannot catch duplicated transfers or prove a buyer could afford a move earlier.
- **Additional checks.** Compared the actual weekly target and winner sequence between policies, replayed named checkpoints, supplied explicit cash-out values to the demo handoff and varied the opening. Checked the [inventory](../cain-buu/04-existing-content.csv), [hours](../cain-buu/05-hours-and-build-order.md), [economic examples](../cain-buu/02-progression-and-economy.md), mission links and all eight chapter sums independently. These are logic and document checks. No win-rate claims, human times, true poker AI tests, UI performance or packaged saves follow from them.

### What the gangs actually did

| Policy, 128 runs each | Cain reached command | Junction ended with no turf | One gang took all 18 | No contest in weeks 49–56 | Median last contest week |
|---|---:|---:|---:|---:|---:|
| Walk away | 0 | 128 | 27 | 15 | 55 |
| Pay $15 once | 0 | 128 | 13 | 2 | 56 |
| Pay due gaps | 1 | 128 | 13 | 2 | 56 |
| Fund ahead | 128 | 74 | 2 | 0 | 56 |

**What changed between versions.** In the first revision the pay-once pattern gave one gang the whole city in 94 runs. That fell to 8 in the third and rose to 13 in the fourth. In the first three versions, paying only the opening gap and covering due shortfalls matched in all 128 pairs. In the fourth, two pairs diverged. The earlier default run ran out of battles at week 38 with 134 planned hours left. The later one still has a fight in week 56. The city stays active longer. Do not treat the early collapse as the current default. Very few players following the displayed shortage would see their later funding change the result in these scenarios.

**Reproduction.** Walk away uses leave. Pay once contributes $15 in week one. Pay due gaps contributes the displayed shortage at each due Junction fight, or $1 if it is already covered. Work only enough available $5 fares to afford that payment, up to seven that week. In the last policy take seven fares every week, send $35 in each of weeks 1–10, then cover affordable due gaps or send $1 on a funded fight. In both active funding policies try command as soon as the two support records exist. No orders after promotion. No truce or civic intervention in this table.

**Paying at the deadline often buys nothing.** In 126 of 128 paired comparisons, pay once and pay due gaps produced identical weekly targets, previous owners, winners and Junction territory counts. The second policy spent $16–$65. These are different cash histories buying the same political result. The opening $15 itself matters. On the default seed it keeps the rank at week 2. At week 7 Southline brings two groups. Junction can afford one defense but `forecast` limits a defending gang to one group regardless of how many it employs. Paying the missing $30 buys a 1–2 loss. This is a map-level result. A completed career would still require mandatory Main games.

**A comeback now works, with a price the player cannot easily infer.** The revised `access` function lets a displaced faction with staff seek a home invitation. The new recruit action costs $60. In the default pay-once run Junction loses its last worker and site at week 7 with $30 left. On a separate replay, work all seven available fares in weeks 1–10. In week 11 send $149 and hire two groups. That leaves $59, one dollar short of the commitment. No return. Send $150 and hire the same two instead. With $60 left, Junction retakes the rank in week 17. Hire only one on the $149 run and the funded week-17 challenge still loses. Even the winning $150 version ends landless without further intervention. A desperate player needs to see the cost of a credible bid, what is missing and a smaller job while waiting.

**A successful boss can skip poker.** On seed 0 with advance funding Junction has a second crew in week 4, takes a second site in week 8 and gives Cain command in week 9. It ends with four sites. Replacing the seven $5 fares each week with an injected $40 gross return on a $5 seat each week gives the same street and cash trace. The injected number is a handoff check only. Of 128 promotions, 84 occurred before week 19 and 74 ended with no territory. Week 19 is the start of the first written leadership window. The map counts successful pledges on two distinct sites, even if a qualifying pledge was only $1. It never requires the written two supporters to vote. Losing all territory also needs a visible decision about who still follows Cain.

**Cheap peace can still freeze the city.** On seed 83021, pay once produces 49 changes in 50 contests. The Breakers end with 14 sites, Southline with four. Instead, use the $10 truce on every due conflict and work only enough fares to pay. Fifty-one truces cost $510 in total, covered by $40 plus 94 fares. Zero hands, zero transfers of control. With the resident action at every opportunity and seven fares each week, independents end with 14 sites. Both are useful debug shortcuts. Neither should govern the campaign.

**What I would put on the phone for week 7.** “Southline has two crews. We have one. $30 gets us into the fight, and we still lose.” Let Cain keep the cash, rescue the driver who would otherwise leave, or fund the defense if a host he earned will stand with them. A host point turns 1–2 into 2–2. The funded incumbent keeps the rank under the existing tie rule. The same poker profit now buys different outcomes depending on which side story he played. A player with no host sees the cheaper fallback before risking a stake.

**Proposed correction.** Keep the preview deterministic. Show the cost, staff, named ally, deadline, opponent and the winner if I do nothing. Give both sides the same ceiling of two available groups and one voluntary host. A second group must have a reason to exist and a cost to leave its present job. A rich gang cannot be on every corner. At two sites in a district it can host the next date. Holding a third forces a choice of upkeep, a local lieutenant or a vulnerable shift elsewhere. A truce requires a local sponsor and an explicit concession of cash, a date or earnings meaningful to that rival. An unaffiliated player can organize one public shift, never every shift in New York for one flat price.

**Give the winner new problems.** When a gang dominates, have its underpaid crews, displaced families and competing heirs pursue the money. Announce an actual refusal, lost host or split and show who funds it. A stable peace should be a valid earned ending. A silent map before the final two chapters needs a different playable conflict, even if the same flag remains on every block.

### How much each victory is worth

At the opening, six gangs have very different earning power. The figures below sum unchallenged sites using the six district prices in 02 and the actual opening controllers in `data/world.json`. The rank is already contested. Independent blocks produce no gang cash.

| Faction | Sites | Treasury | Uncontested weekly net at the start | First strategic problem |
|---|---:|---:|---:|---|
| Junction | 1 | $45 | $0 | $15 short before it can even hold the rank |
| Southline | 3 | $260 | $190 | Can fund the $60 attack and still collect from three locations |
| Breakers | 3 | $3,200 | $2,400 | Can cover another $2,000 move out of one unopposed week |
| Foundry | 2 | $780 | $90 | Can afford two $300 bids, then needs income or a different target |
| Velvet | 3 | $8,400 | $2,535 | One $8,000 play can tie up most of the opening treasury |
| Office | 2 | $12,000 | $3,000 | Can fund the highest-priced attack immediately |
| Residents | 4 | — | $0 | Resist with a willing host and an organized shift |

The rank would earn only $10 if reopened. A crew across the harbor earns 240 times that on the starting map. The disparity alone does not predict the winner. Of 13 pay-once sweeps, 11 went to the Breakers and two to the Office. In 33 of the 128 runs, one faction finished with at least 15 sites. Check the interaction between attack priority, which connections are open, recruitment, defensive staffing and the ability to keep collecting at home while attacking elsewhere. Raising the price of one block alone cannot repair all five.

## Can poker really finance the career?

The owner example in 02 reconciles. It starts with $40, earns **$338,940 net at poker**, **$399,860 from work and contracts** and **$246,644 in operating payments**, spends $80,740 and buys $764,860 of assets. That leaves **$139,884**. Poker supplies **34.4%** of receipts, work 40.6% and businesses 25.0%. Some contracts depend on playing well. The ledger does not separate guaranteed fees from poker-dependent fees, so the percentage of wealth actually caused by poker is unknown. This successful player makes zero gang contributions and pays no crime costs.

| Chapter | Typical entry | Target poker profit | Net win in entry units | Cash after purchases | At 90% of planned poker profit | After diverting 25% of positive chapter poker profit |
|---|---:|---:|---:|---:|---:|---:|
| 1 | $5 | $20 | 4 | $40 | $38 | $35 |
| 2 | $20 | $120 | 6 | $124 | $110 | $89 |
| 3 | $80 | $600 | 7.5 | $444 | $370 | $259 |
| 4 | $400 | $3,200 | 8 | $2,244 | $1,850 | $1,259 |
| 5 | $1,500 | $15,000 | 10 | $6,964 | $5,070 | $2,229 |
| 6 | $5,000 | $50,000 | 10 | $26,864 | $19,970 | $9,629 |
| 7 | $15,000 | $150,000 | 10 | $78,764 | $56,870 | $24,029 |
| 8 | $30,000 | $120,000 | 4 | $139,884 | $105,990 | $55,149 |

Both comparison columns hold every other payment, purchase and result constant and carry the difference forward. The 25% diversion is a hypothetical voluntary transfer, separate from the plan’s standing order on property income. These are affordability checks, not guaranteed saves. The first problem at 90% is $370 before a typical $400 seat. The first at 25% diverted is $259 there. Even fulfilling every target, a $15 defense plus a $30 later contribution leaves $399 before that $400 seat. A fee paid before entry or a cheaper game could solve it. Record when it pays.

**The owner example demands sustained wins.** Across four Main outings per week the first chapter demands a net half of a normal entry per outing, the next 37.5%, then 31.25%, 25%, 31.25%, 25%, 25% and 12.5%. These are ratios to a nominal entry, not estimated poker returns. Different stakes, payouts, stakes supplied by a backer and optional play materially change them. Establish table count, field strength, fees, payout caps, available opponents’ stacks and actual results before accepting this curve. A sponsored seat can pay only part of the profit.

### Where cash stops mattering

- **Too little reason to play at first.** After a normal $5 fare Cain has $45. Bust the $5 entry and he can still pay $15 from his remaining $40. Even with no net poker profit, eight $5 fares plus his opening $40 fund both the $60 breakfast share and the $15 defense, leaving $5. Let the easy alternative stay. Give a genuinely good session a better consequence, such as a second driver, a reserve to hold the next challenge or independence from the backer.
- **The ownership ladder does need poker.** At break-even with the scheduled work Cain owns breakfast and has $284 before the $300 shuttle. He must change course. A missed purchase removes its future distributions. Never project the six-asset income line through a failed purchase.
- **But the late career may pay for itself.** As an upper bound, keep every listed job even when poker breaks even. Buy breakfast, skip the five subsequent properties and retain its $6 per week. Cain can still have $269,376 before the second share sale and $119,424 at the end after buying a single $200,000 block. This conditional route fails if the jobs require those venues, a win, payroll or a specific client. Specify those conditions instead of assuming either outcome.
- **A rich backer can trivialize an old neighborhood.** The normal $11,390 weekly income before the final vote can pay 189 Queens commitments or five waterfront prices on paper. Real opportunities and crews must be scarce. A single block held for a week pays $10–$1,800. Paying a full attack price every time takes six to nearly seven uninterrupted earning weeks to recover. The last eight weeks cannot support a long investment horizon. Give late captures an immediate event, ally or access benefit.
- **Owning a street does not buy the building.** On one waterfront holding, cap the boss draw at $75 out of $300 net. Recovering a personal $740 contribution this way takes ten uninterrupted weeks. The $2,000 paid by Junction is a different cost. If the street falls or payroll has priority, earnings stop. Show both horizons to the player.

### Run the takeover from the chair

Start with $500, put $400 on the table and leave $100 outside. The crew has $1,260 of the $2,000 required. No prior obligations. One contribution of $740 is needed.

| Gross returned | Poker profit | Cash before funding | Cash after sending $740 | Outcome in the isolated checkpoint |
|---:|---:|---:|---:|---|
| $0 | −$400 | $100 | Cannot fund alone | Breakers take it |
| $400 | $0 | $500 | Cannot fund alone | Breakers take it |
| $1,139 | $739 | $1,239 | $499 | Junction wins, Cain consumes $1 of principal |
| $1,140 | $740 | $1,240 | $500 | Junction wins entirely on profit |
| $1,160 | $760 | $1,260 | $520 | Junction wins, $20 of profit remains |

All five cases reproduced. A returning stack of **$640** makes the transfer technically possible if Cain empties his wallet. **$645** preserves a $5 seat. **$1,140** preserves the original $500. These are three different objectives. Let the player pin one. A funded Junction wins 3–2–1 because it has a host and two crews. At $1,160 the transfer makes its treasury $2,000, it spends the entire amount, then earns nothing from that site until an uninterrupted week. If Cain keeps the $760 profit, the rival can win despite his excellent poker.

**Backing changes the answer.** On a separate sponsored $400 seat with a 50% share of positive profit, $1,160 gross brings Cain $380. He can still contribute $740 from his $880, leaving $140. A profit-only contribution now requires **$1,880** gross. If the total chips in play, prize cap or payout after deductions cannot cover that, say so before entry. On a $400 cash table with six equally funded opponents, $2,800 is the theoretical maximum in that sitting without new entries. An unfamiliar lineup can be a worthwhile risk without a scripted winner.

**The game needs at least four ways to resolve a shortage.** Use poker profit, risk principal, pledge an asset’s next net payment or give up a date to a willing backer. A fifth decision is to keep everything and play the loss of the street. The money alone never supplies a crew, an honest witness or a poker title. Require visible consequences for each, including a new room or different terms the next time Cain looks for a game.

### Which kind of money can the player actually put in?

| Source | What must be established before the transfer | How it can break |
|---|---|---|
| Cash game | Settled stack minus the player’s actual contribution. Keep fractional chips until the final rounding. | The prototype uses whole dollars. A $5 table with 200 chips needs 2½-cent units. Cashing out early must never generate a rounding profit. |
| Tournament | Net paid finish after stake, fees and any signed split. | A surviving stack is not cash until the event settles. Missing the money costs the entry. |
| Back another player | A separate event, fully reserved entry and a known profit split. | Cain cannot back a rival at his own table, direct their play or spend the reserve before the game ends. |
| Work | A completed, paid obligation. Distinguish a flat fee from a poker-earned booking. | If every contract pays after a loss, chips lose their purpose. If none do, the weakest players may have no recovery. |
| Property | Net after wages, upkeep, patron and secured claims, with future distributions pledged only once. | A 25% standing order on all normal operating payments sends $61,661 over the owner example. Holding every other assumption constant leaves $78,223 personal cash at the end. |
| Liquidation or debt | Sale proceeds after liens, or one eligible secured advance with a repayment schedule. | The same property cannot be pledged twice, sold while frozen or keep paying the seller. |
| Rival or street earnings | Recorded concession to a sponsor, or an authorized draw on actual positive net. | A territorial win must not also deposit the building price or create a free vote. |

A stronger chapter would show three consequences of the same anonymous hand. A small cash-out buys immediate safety but delays a lease. A backed win leaves less to spend and puts someone else’s guest in the room. A large personal win buys independence, so Cain can refuse the guest. The cash goal, alternate job, win ceiling and price of backing should be visible before the first card.

### Ownership under pressure

The plan permits a loan for half the price plus a flat 10% fee across eight payments. Under the published gross and cost figures, opening-week coverage before any named-lead surcharge is as follows.

| Asset | Normal net | Thin net | Weekly loan payment | Normal margin | Thin margin |
|---|---:|---:|---:|---:|---:|
| Poolroom | $120 | $43 | $103.13 | $16.87 | −$60.13 |
| Assembly hall | $640 | $150 | $550 | $90 | −$400 |
| Club | $2,600 | $640 | $2,406.25 | $193.75 | −$1,766.25 |
| Hotel | $8,000 | $1,000 | $8,250 | −$250 | −$7,250 |

Use the last installment to reconcile poolroom rounding. The hotel needs **$2,000 extra over eight normal weeks** even before an additional manager. A $1,200 named lead raises its normal gap to $1,450 per week. Make the refinance offer display the shortfall and a funding source. Two missed payments, a closure, an investigation and a sale can coincide. Publish a single close order that protects paid chips, committed wages, secured claims and pending bids, then computes free cash and donations. A discretionary standing transfer must never manufacture a default by taking money already due.

**The patron deal can become the obvious choice.** Nessa provides $30 toward the breakfast share. At two ordinary $6 payments, the player gives up only $6 in total plus a guest. That makes access worth at least $24 to her. The guest should visibly affect her agenda, a real booking or somebody else’s access. If the share is sold before the second payment, clear the stated remaining claim from proceeds once. No profitable cycle of borrowing, reselling and asking again.

The ordinary bar returns $180 per open week against $600 for an underground room. Three weeks of the written intimidation example pay $2,040 versus $1,600 for protection. The extra $440 can be real. Two subsequent closed weeks at $60 and a $1,400 settlement leave only $520. Keep the profitable outcome if no supported case develops. The pressure must follow a named grievance and evidence. A routine venue sanction cannot dispose of a killing.

**Who pays for an empty room?** The map currently sets both gross and wages to zero for a contested site. The plan’s street net is already after local wages, while the property can still owe staff. Decide which employees belong to which account and whether they stayed. Otherwise contesting one’s own failing business can make payroll vanish. If the same booking funds a venue, a contract and a street payment, give it one gross amount and separate named shares.

## The handoff between career and map

| Check | Observed in the prototype snapshot | Required at integration |
|---|---|---|
| Opening | Return and murder leave $40 before a fare. Betray pays $15, leaves the envelope held and forces exit from Junction. | One irreversible answer, one $5 fare, the correct person betrayed, and a separate membership choice. After the scene the unrestricted balance is $45 or $60. |
| Eligibility | Four entries per week in `blocked`, with seven new $5 fares every week in `act`. | Distinguish the four actual Main outings, U windows and optional games. Only the eight authored opening fares pay their named fees. The demo would otherwise pay up to $1,960 over 56 weeks. |
| Bankruptcy | After losing $20, $10, $5 and $5, working one fare restores $5 but the next $5 seat is still blocked until the next week. | Offer a fresh sponsored or staff role without resetting the lost hand or requiring another paid seat. Closing a week cannot depend on an entry already denied. |
| Property | The prototype hotel costs $12,000 and pays $600. The career interest costs $120,000 and normally pays $8,000. | Label the prototype scale. Map a distinct lease to a distinct asset or import canonical terms. Never pay both. |
| Separate powers | In the late checkpoint Cain keeps the hotel, Velvet keeps the street and Foundry takes Boiler Court. Pay $600 for staff and earn $600, or skip it and lose the next date. Both end that close at $32,600. | Preserve this separation. Show the lost future week, or a player looking only at current cash sees no difference. |
| Results and titles | A duplicate completed table, closing mid-hand and closing the same week twice were rejected. Calling the demo result function directly accepted $1,000,000 back on $5. A $30,001 return on the $30,000 final set the title in week 49. These are logic probes, not the four preset UI buttons. | Only a settled game can supply a result. Check total chips, currency precision, field, qualification and actual finish. A profitable tournament exit is not necessarily first place. Keep demo controls isolated. |
| Transfers | Two identical $20 contributions both debited because there is no intent identifier. | Distinguish a second deliberate gift from retrying a save after a crash. Persist one receipt with both balances, the pending bid and the effect. |
| Attention | Repeated visits in separate weeks reached 8. Career attention stops at 5. Opening a venue and merely entering can also be confused. | One definition of entry, funding, public suspicion and corroborated evidence. Resolve thresholds once, retain witnesses and retain unsolved deaths independently. |
| Region and time | The prototype’s midgame starts week 23 with an invitation already granted. The full scenario belongs to a later level. | Mark scenario fixtures. Prove a continuous save can secure the invitation, host, two crews and cash before the rival deadline. |
| Truces and ties | `forecast` privileges residents over a tied challenger when the incumbent does not win. The plan uses announcement order for that tie. | Pick one displayable rule. Resolve all adjacent and remote bids from the same commitments shown to the player. |

Keep a suspended hand, table chips, reservations, crew commitments, ownership, active state of each witness and the last close in the same versioned career save. Restoring it cannot recalculate the rival order. No contact should learn another player’s cards from a transaction. The old save, Home, Quick Games, keyboard navigation and offline packaging require separate game tests. The standalone map does not prove any of those.

## Can one player actually get 400 hours?

| Path | Planned hours | Interpretation |
|---|---:|---|
| Main only | 112 | One entrance per level, no retries |
| Main plus every underworld story | 216 | The natural route for someone following the gang war |
| Main plus people and business | 278 | Crime is still present in Main |
| Main, people, business and underworld | 382 | No After Hours |
| Every eligible story once | 398 | Requires all 96 optional stories before their cutoffs |

**The issue is the 182 hours outside the gang-focused route.** If the player cares about territory, nearly half the promised career relies on making the personal, business and After Hours work relevant. A small job can matter without being another meeting with a criminal. One gives a driver the means to refuse a gang, another keeps a table open when a street falls, another lets a former enemy book a public event. Each should change a later action, cost, host, staffing choice or location. Do not make them compulsory to inflate the direct path.

**Verified allocation.** 28 Main problems, 84 approaches, 96 optional stories, 124 unique job titles. The 28 People jobs total 73 hours, 28 Business jobs 93, 28 Underworld jobs 104 and 12 After Hours jobs 16. The first three guided hours have continuous minute ranges. Each side story has a smaller result, stronger result and later destination. All 320 local subsets, 384 full job orderings and 1,920 combinations of subset, approach and win/loss reconcile structurally. This is a count of links and allowances. It cannot prove a return is usable on a broke, hostile or displaced route.

**Old content.** I reran `node tools/hours.js 3 .6` on 4.9. The original model returns **212.8 hours**, including 197.4 over 155 journey entries. The separate 25.4 hours from the catalog bring the older comparison to 238.2. The inventory preserves 400 unique source IDs and paths. Of the original 201 timed rows, 192 have one destination, totaling 201.587452 raw hours. Nine are excluded. The rounding and per-job reuse caps in 05 yield **176.75 provisionally reworked and 221.25 entirely new**. Fourteen jobs totaling 31 hours have zero reuse allowance. Even the reworked hours need a rewrite and fresh measurement. No hours from the old game should be added to the 398.

| Independent sensitivity check | Hours remaining | Short of 400 |
|---|---:|---:|
| Every allowance holds | 398 | 2 |
| Twenty minutes of interchangeable play in each of 84 open table windows | 370 | 30 |
| All Main, 75% of side time survives | 326.5 | 73.5 |
| All Main, half of side time survives | 255 | 145 |
| Only 75% of the provisional adaptation works and nobody replaces the cut material | 353.81 | 46.19 |

These are separate stress cases. Adding them would double-charge overlapping cuts. At 75% adaptation yield the new-work requirement to retain 398 rises to **265.44 hours**. None of these sensitivity figures is a measured estimate of a completed career.

**The city clock.** Two closes per level mean a close every two hours on Main and every 7.11 hours on average with all jobs. The busiest level has 17 hours, including 13 optional hours. If all optional work is taken before the next close, a rival can appear to wait half a day. Keep actual money and reservations on the 56 closes. Between side stories, show a rival recruiting, a host withdrawing or a driver changing sides under the existing deadline. Do not shorten a warned deadline, pay another dividend or count a recycled message as new content.

**The content clock.** The 4.9 model times first meetings in prepared states. At its observed journey density, 398 hours is roughly 2,565 comparable encounters. The 124 jobs are outlines. A detailed five-hour case may contain ten appointments and still measure much shorter. Audit each first visit with the actual seat, decision, hand count, result, consequence and later use. A different skin, reminder, random opponent, lost attempt, alternate ending, loading time or extra cash game earns zero additional story time. Measure normal speed with the original 60% policy, then 30% and 85%, and compare with humans. Keep the shortest complete route, the gang route and the completionist route separate.

## A more convincing use of the same 398 hours

These are proposed emphases inside the existing ledger, with no extra credit for gang simulation. Each chapter needs a different reason to play poker even after the player understands the rules.

| Chapter | End hour Main / full | What the next good poker session can buy | What must change if it goes badly |
|---|---|---|---|
| 1 | 4 / 8 | Keep personal cash while funding the rank or a lawful alternative | A new driver or hostile curb appears before the next shift |
| 2 | 12 / 32 | Hire someone so Cain can be in a game while work continues | The rival gets a real client and Cain needs another ride |
| 3 | 24 / 71 | Secure a venue without selling his name or defaulting on a personal promise | A smaller date, a lender or a visibly different owner |
| 4 | 40 / 129 | Finance a district bid, reopen public access or secure a displaced crew | One relationship survives the loss and can open a different door |
| 5 | 56 / 188 | Choose between cash reserves, host loyalty and a private operation | A rival recruits a worker or gains the next booking |
| 6 | 76 / 264 | Cover a remote conflict while protecting a major client at home | A profit kept personally can still mean losing the street |
| 7 | 96 / 341 | Finance control without pledging the same earnings twice | Lose authority without erasing a valid personal stake |
| 8 | 112 / 398 | Choose what to keep, underwrite or give up | A poor player, a champion and a wealthy boss can leave different legacies |

**A reason to play an ordinary session.** When a new district opens, give the player one credible cash goal with a deadline, two reachable tables with different risks, one non-poker choice with a cost and a visible result after the game. Hide the names of all six opponents. If the player can still say why they went, what they risked and who gained power afterwards, the city is doing its job. A player already holding enough cash should be allowed to spend it, risk it on a better deal or decline the request.

**A reason to keep learning.** Teach a price and a fold in Queens. Test whether a player can leave with enough to cover a commitment in the Bronx. Make a short field, a calling-heavy lineup and a tournament bubble feel different in the middle chapters. At the top, ask the player to choose an event by payout structure, backing terms and their own edge. Preserve an optional review of the completed hand separate from the street result. A sound decision can lose the pot. Never tell a beginner the play was wrong solely because a gang lost turf.

## Recommended next proof

1. **First two weeks.** Compare all four car answers, the independent rank, the gang defense and an exit, including a first-hand bust. Ask each player who controls the rank and what the next dollar can change. Try one player who never takes an illegal seat.
2. **The second attack.** Carry actual survivors, cash and promises forward. Pay only the posted gap, then finance a second crew early. Require a visible difference, or an honest preview that funding cannot save that fight. Lose every site and regain a foothold through a different host.
3. **Two-room checkpoint.** Reproduce the $400 game, with a personal entry, a backed entry, a bust, a truce and a decision to keep the profit. The correct street owner must appear without retroactively altering the business lease.
4. **Full simulation gate.** Rerun the same seeds. Require a demonstrated route to command, a route back after losing all territory, an earned peace, and a playable late conflict under a monopoly. Flag every case where a contribution has no effect, paid authority survives without supporters or a rival spends a reserved dollar twice.
5. **Hours gate.** Time the direct four hours, the three early jobs and their first returns, then a later level with 13 optional hours. Check the first payoff and the next one on a single save. If anonymous games are doing the work of missing story scenes, publish the smaller measured number and commission specific missing choices.

The map can remain a useful prototype while these questions are resolved. It should not yet decide the permanent outcomes of a 398-hour save.
