# Bellwater gap test

**Decision — revise the opening, then try four hours. Hold the full city and the 400-hour commitment.** The diner is the strongest part of the design. Buying a fifth changes the person across the table on the very next visit. That is a useful standard for every promotion, including becoming a crime boss.

I checked the seven [Bellwater documents](../bellwater/00-summary.md) at `2f5f3ec` against the brief and the 4.9 source at `a532c58`. I recalculated the ledgers, traced poor, independent, owner and criminal routes, checked the inventory and enumerated the final voting rules. This is a paper test. No Bellwater gameplay exists to time or play. All figures below are play dollars. Suggested fixes are proposals.

The numbers in parentheses refer to [01 City](../bellwater/01-progression-and-city.md), [02 Money](../bellwater/02-money-and-underworld.md), 03 Story, [04 Inventory](../bellwater/04-existing-content.csv), [05 Hours](../bellwater/05-hours-and-build-order.md) and [06 Weak spots](../bellwater/06-weak-spots.md), followed by line ranges. The [separate spoiler report](bellwater-gap-test-SPOILERS.md) covers later story choices, crime leadership and the endings.

## What holds up

- **One life.** Eight chapters have a common question, a contest, consequences and a way to carry the next fact forward. The same driver can own the depot, lose it and meet a former employee at breakfast. The player can refuse crime. The remaining risk is whether the next action is actually available on a bad run. (01, 88–98 and 134–136. 03, 45–125 and 164–168.)
- **Three different lives after 12 hours.** On identical results, $460 stays liquid without investments. Buying the diner and cab leaves $460 − $60 − $300 + $24 = $124. Taking the patron deal and a flat at the end leaves $460 − $30 − $120 = $310. The guest, driver and privacy rights differ. All three can enter chapter three. (01, 53–61.)
- **The books balance.** All eight opening balances, purchases and normal property receipts reconcile. Across 56 weeks the successful owner ends with $40 + $246,644 operations + $338,940 net poker + $399,860 work − $80,740 costs − $764,860 purchases = **$139,884 cash**. Several contracts depend on play. The poker column alone understates poker's influence. (02, 61–80.)
- **The plans add up.** The chapter totals, twelve Wild invitations and the 112 / 224 / 400 hour budgets reconcile. The inventory preserves all 380 original IDs, names, source paths and times. Every listed source exists and all tale files have a row. The original career contributes 212.766 modeled hours before adaptation. Six separate cases add 25.4 outside the career method. (04. 05, 5–81.)

## Four things to settle before the trial

### 1. Show the destination before testing whether players know it

At minute 30 a beginner has practiced raising and earned $5. The first paid game opens at minutes 43–50. The first explicit purchase offer is at 115–120. The trial asks who the player will invite at minute 30. A player can pay perfect attention and still have no answer. The promise of early resistance also needs a starting point for its ten minutes. (02, 173. 03, 17–36. 05, 135–138. 06, 9.)

**Change the first visit.** At the diner show “$45 in hand · $60 buys a fifth of the diner and a guest seat · $15 short” after the first wage. Show the empty chair and a person who wants it. Keep the sale at week end. At 30 minutes ask what happened to the driver, what buying in would change and how to earn the remaining $15. Ask who actually sits down after the choice. Time pushback from the first live hand and allow a genuine raise back without arranging cards.

**Continuity check.** The missing driver is a friend in 01 line 7 and Kit's brother in 00 and 03 line 7. Joy keeps four votes after selling a fifth in 01 line 25, yet becomes a minority partner in 03 line 152. Use brother and keep Joy in control until a further sale. Distinguish the right to invite a guest from the right to hire or dismiss staff. One included wage reserve could otherwise unlock Employer with the very first minority share. (01, 43–44. 02, 30–35.)

### 2. A dollar left can be as disabling as zero

Start with $40. Earn four $5 wages and win $1 net. Buy the $60 share. Breakfast begins with **$1**, the next wage arrives after the proposed game, and the usual entry is $5. The plan promises a route onward but specifies recovery at $0. A forced stop is possible if the table requires that $5. The current season already checks cash below the seat price in [career.js lines 139–141](../../../site/js/career.js#L139). (02, 67, 86. 03, 35–38.)

**Pass when** free cash of $0, $1 and $4.99 all show a sponsored seat or paid non-playing job on the same screen. At $5 the original seat is available. Money promised to staff stays unavailable. Test the guest consequence even when Kit cannot play. A player or opponent who busts leaves that table. Any sponsor funds a different contest.

### 3. Decide what moves time and what a four-hour trial can prove

Practice and declining a game advance nothing, yet the first outing contains a lesson and a dispatch job. Make delivery of the completed job count exactly once. Decline all optional cash games and check that eight separate jobs still pay $40 across two weeks. Keep practice, a repeated job, Quick Game and Wild exhibitions outside the trading clock. Otherwise a Wild invitation could pay hotel income or trigger a loan deadline. (02, 7–11. 03, 17–43. 05, 81.)

A share bought after week one pays once by the end of week two. The patron needs **two positive payments**. A late buyer has received none. The trial cannot demonstrate natural expiry or a missed payment with those two weeks alone. Add a separate later checkpoint for payment two, closure, buyout and interrupted settlement. Keep it outside the four-hour count. Identify whose payroll is being tested before the cab hire. (02, 109–115. 05, 135–141.)

### 4. Prove the existing table and saves can carry these promises

| 4.9 source finding | Required result in the first playable build |
|---|---|
| [career.js](../../../site/js/career.js#L147) carries room history, including some from the prior room. [bots.js](../../../site/js/bots.js#L258) reads a player's accumulated image. | A witness remembers a shown bluff. A newcomer never inherits it. A bet that won without showing stays an unanswered bet. Check both poker behavior and dialogue. |
| [tables.js](../../../site/js/tables.js#L81) passes the table to the opponent decision, including the advance decision on line 90. [sight.js](../../../site/js/sight.js#L11) and [tables.js](../../../site/js/tables.js#L42) gate the normal reveal on hand completion. | This is an access risk, no evidence of cheating. For each observer, hold their own cards, public history and randomness fixed. Swap only cards hidden from them. Require identical actions, timing, advice, captions and tells through a fold or all-in until settlement. |
| [tables.js](../../../site/js/tables.js#L6) silently catches failed saves. Lines 37–40 route unregistered modes to the shared table key. [store.js](../../../site/js/store.js#L69) handles the existing career separately. | Use the proposed isolated snapshot. Quit during stake deduction, payout and guest choice. Fill storage. Verify exactly one outcome after recovery, the same acting seat and unchanged original career, train and quick game. |
| [title.js](../../../site/js/title.js#L6) can honor a saved title-screen preference on a blank launch. [lobby.js](../../../site/js/lobby.js#L8) supplies quick choices. | Launch the offline Mac build with that preference and with a suspended hand. Home must open and Quick Game must work immediately. Preserve the old saves. Verify the 2D game with keyboard and sound off. |

These are open runtime checks. The proposal keeps play money, offline use, no ads or purchases and existing 2D tables. I did not launch the app, change a save or run the game's automated tests.

## Four things to prove before expanding the city

### 5. The successful owner has very little room for a bad night

I reduced every chapter's **net poker profit** by the same fraction. These percentages describe profits only. I made no assumptions about win rates or opponent skill. I kept all other receipts and purchases fixed, compared cash at chapter start with the usual entry, and stopped at the first unaffordable purchase. This generous exercise assumes later fees still arrive even if the player needs help to sit. A missed purchase changes the actual route. (02, 63–80.)

| Fraction earned | First usual entry above opening cash | First missed cash purchase or final cash |
|---|---|---|
| 100% | None | $139,884 |
| 90% | Chapter 4, $370 for $400 | $105,990 |
| 75% | Chapter 4, $259 for $400 | $55,149 |
| 50% | Chapter 3, $54 for $80 | Chapter 5, $2,506 short |
| Break even | None before missed purchase | Chapter 2, $284 for a $300 cab |

A cheaper seat, borrowing, selling or earning before play can rescue these runs. The budget lacks the order of those offers. For each chapter, show the first payable job, when cash arrives, what one lost entry costs and the next available guest. Trace a property-free player with no friendly host through all eight. Require a visible choice that advances the same story without replaying a shift.

### 6. The patron can be an unusually generous investor

With $66, buying outright leaves $6. Taking $30 from the Office leaves $36. After two normal dividends the balances are **$18 and $42**, respectively, ignoring other flows. The patron paid $30 for $6 and one guest. The missing guest needs to matter. Under the same terms a $4,000 river concession could receive $1,500 in return for $280 and access. The advantage rises to **$1,220** if eligible. (02, 34–39, 84–86, 109–115.)

The bank and Office each allow one outstanding deal. If both fund the same $1,500 poolroom, $750 from each leaves zero player investment. Each of the first two $120 receipts then owes $60 to the patron and $103.125 to the lender before rounding. **A room acquired for nothing immediately runs short by about $43 per week.** Eligibility and payment priority are unspecified.

Limit the diner terms to the first introduction. Publish one funding choice per purchase, the actual guest displaced, the rounding adjustment on the last installment and who is paid first on sale or default. Check whether a player who knows the consequences ever chooses their own money.

### 7. A detour can pay for an entire casino share

The six normal businesses after the hotel earn $11,390 per trading week. Losing two large orders creates the plan's $25,236 shortage. **Six hours away from Main** can bring in $34,170 from the same portfolio. Twenty weeks bring $227,800. If all six go thin, applying 65% to gross and keeping costs gives $1,838.50 per week, or $36,770 in twenty weeks. (02, 30–55 and 80. 05, 67–71.)

These are boundary cases with no extra jobs, bets or expenses in the calculation. Chapter seven budgets 47 optional hours in the expansion, 44 outside Wild. Actual access before a bid and which outings bring customers to each venue are unresolved. No idle earnings are assumed.

**Keep the reward for building good businesses.** Give each major game a named customer contract at stake. Show which event fills which property and whether the rival's offer expires. Compare twenty distinct events played seriously with the same events lost as quickly as possible. If rapid elimination pays best per minute, change the commercial result. Measure the 70% table and immediate review target from 06 line 13 on the same detour.

### 8. The underworld needs risk even for a quiet owner

I extended the dealer example through ten closes. Figures are net operations after opening, before purchase price, independent poker and resale. No new incident occurs after week three. For the last two rows assume a supported complaint, two closed weeks at $60 each, then a willing replacement and five ordinary weeks at $600. Any extra hiring cost would reduce those results. (02, 117–143. 06, 12.)

| Choice | Three weeks | Ten weeks |
|---|---:|---:|
| Licensed bar, normal | $540 | $1,800 |
| Illegal room, no demands, no interruption | $1,800 | $6,000 |
| Protect the dealer for $200 | $1,600 | $5,800 |
| Demand payment three times, suspension, no available compensation cash | $2,040 | $4,920 |
| Same demands, suspension, pay full $1,400 | $2,040 | $3,520 |

**The human cost works.** The extra $440 can become a $2,280 disadvantage and a lost employee. **The quiet route needs work.** A $3,000 room pays 20% weekly against 7.5% for a $2,400 bar. Opening two rooms gives two attention. The written triggers alone never force a raid at four if the owner avoids further crimes. Put a recurring, named conflict over a dealer, customers or a license in front of this owner. Let skilled play protect the margin.

Decide when cash available for compensation is measured. Moving $1,400 into another asset immediately before the hearing can change the fine if only current free cash counts. Also resolve an unsupported raid at attention four. Subtracting two leaves two, while the general reset leaves one. Publish one outcome for this case. Show what happens to payroll, rival offers and the next appointment during a skipped week.

## Three checks before promising hours

### 9. There is too little work available for the proposed detour test

By the end of chapter two the first catalog allocates four business, two underworld, two personal and one Wild hour. Even with everything saved up, that gives nine hours, only eight outside Wild. The proposed ten-hour break after the cab needs five trading weeks. The first optional packages are numbered 29 onward, though the plan permits interleaving. (01, 61. 05, 61–62, 114–131, 141.)

Bring forward twenty distinct half-hour outings available after the cab, or move this test later and label it accordingly. Use a buyer and a player who passed. Both must return through the same Main button, recognize who changed jobs and know whom they will play next.

### 10. The old collection story can slip back into the new life

I screened the 32 entries marked Keep in the timed career and checked the dialogue against the inventory. **Thirteen contain the conductor talking about a missing or collectible card.** Examples include [Book Bus](../../../site/tales/bookbus.js#L36), [Doors](../../../site/tales/doors.js#L39) and [Tugboat](../../../site/tales/tugboat.js#L37). The other source locations in `site/tales/` are booth.js line 34, deepend.js 36, fullcircle.js 37, hush.js 47, miramar.js 41, moor.js 34, rex.js 35, roomseven.js 37, schoolhouse.js 51 and wire.js 41. The train itself fits the new city. Asking players to look for the old deck risks bringing back the very confusion the redesign addresses.

Those thirteen rows represent **19.263 hours** of the 31.080 candidate hours. If their framing needs rework, only 11.817 hours remain eligible unchanged. Reclassify or replace at least **4.183 hours** of the first 16 and **12.183 hours** of the expanded 24, rounded. These figures measure whole encounters. A few lines of dialogue could be enough to repair each one. Preserve the good tables. Give each trip a caller, a city problem and a visible result when Kit comes home. Re-time the changed text. (04. 05, 24–35 and 39–55.)

### 11. A balanced budget still needs a playable route

The first target requires 106 wholly new hours and the expansion another 116. At the old journey density of 1,272 encounters in 197.362 hours, the new 222 hours alone correspond to about **1,431 encounters**. The first four hours would need about 26 at that density. These indicate scale only. [tools/hours.js](../../../tools/hours.js#L25) constructs separate eligible jobs. It cannot certify a continuous Bellwater save. (05, 98–104.)

Link every counted encounter to one source or new scene, one chapter, one prerequisite and one lasting result. Count a dispute once across lawful and criminal responses. Run the existing three-sample, 60% coach method on future content, then verify reachable totals on individual continuous saves. Report Main, a lawful completionist, a boss and a broke player separately. Omit reruns, idle income, opposite choices and duplicate settlement time. **Zero Bellwater hours are measured today.**

## The first decision after revision

Give five beginners and five experienced players the opening. Keep the four-of-five threshold in each group. Ask them to point to their immediate goal, the purchase they can afford and the person their choice changed. Compare buying, taking help, passing, losing everything and skipping instruction. Require a three-to-five-hour guided route, no stranded player, no leaked cards and no lost or duplicate payment. If the only remembered difference between runs is the balance, revise breakfast before building another district.
