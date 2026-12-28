/* The coach at the full table. It works out what the others can hold from what they did, counts how often you win,
   and grades every move the way the lessons teach it. It never uses cards you cannot see. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots;
const { ID, rank, mix } = Tb, { CHART, TOP, KINDS } = B, per = x => Math.round(x * 100) + "%", low = s => s.toLowerCase();
const chips = (n, bb) => bb === 2 ? String(n) : n.toLocaleString("en-US");
// the lesson behind each kind of decision
const TOPICS = {
  open: ["Opening a pot", "pre-opening-raise"], limp: ["When others just call", "pre-limpers"], raise: ["Answering a raise", "pre-facing-a-raise"], blind: ["Playing the big blind", "pre-big-blind"], reraise: ["Answering a re-raise", "pre-facing-a-3-bet"],
  push: ["Short stacks", "tour-push-or-fold"], allin: ["Calling an all-in", "tour-icm"], value: ["Betting good hands", "post-value-bets"], cbet: ["Betting a missed flop", "post-continuation-bet"], quiet: ["Keeping the pot small", "post-planning-streets"],
  draw: ["Playing draws", "post-draws"], face: ["Facing a bet", "post-facing-a-bet"], river: ["River decisions", "pro-bluff-catching"], crowd: ["Pots with three or more", "pro-multiway"]
};

/* ---------- what the others can hold ---------- */
// when a style is hidden, or the player is a person: how well each kind fits what was seen so far
function kinds(s, known) {
  if (known && KINDS.includes(s.style)) return [[s.style, 1]]; const { n, v, r } = s.seen, prior = { station: .36, rock: .24, lag: .12, tag: .28 };
  const w = KINDS.map(k => { const [a, b] = B.TYPICAL[k]; return prior[k] * Math.exp(v * Math.log(a) + (n - v) * Math.log(1 - a) + r * Math.log(b) + (n - r) * Math.log(1 - b)); }), sum = w.reduce((a, b) => a + b, 0); return KINDS.map((k, i) => [k, w[i] / sum]).filter(x => x[1] > .04);
}
const SLOT = { fold: 0, check: 1, call: 1, bet: 2, raise: 2 };
// every pair of cards seat j can have, with a weight: the product of how likely that hand makes each of the moves we saw
function range(T, j, dead, known) {
  const ks = kinds(T.seats[j], known), odd = ks.length > 1 ? .008 : .002, loose = p => p * (1 - 2 * odd) + odd, codes = {}, moves = []; // people do odd things now and then
  T.log.forEach((e, k) => { if (e.i === j && e.pot && e.a in SLOT) moves.push([e, k]); });
  const pre = moves.filter(([e]) => !e.s).map(([e, k]) => [B.askPre(T, j, k), SLOT[e.a]]);
  B.CODES.forEach(c => { codes[c] = ks.map(([k, w]) => pre.reduce((x, [q, a]) => x * loose(B.preOdds(k, q, c)[a]), w)); });
  const boards = [null, 3, 4, 5].map(n => n && T.board.length >= n ? B.boardInfo(T.board.slice(0, n).map(c => ID[c])) : null), late = moves.filter(([e]) => e.s).map(([e, k]) => { const q = B.askPost(T, j, k), f = e.a === "bet" ? e.n / e.pot : 0; return [q, SLOT[e.a], e.s, e.a === "bet" ? (f <= .42 ? 0 : f <= .8 ? 1 : 2) : -1]; });
  const A = [], Z = [], W = []; let sum = 0;
  for (let a = 0; a < 52; a++) if (!dead[a]) for (let b = a + 1; b < 52; b++) if (!dead[b]) {
    const x = Math.max(a % 13, b % 13), y = Math.min(a % 13, b % 13), suited = Math.floor(a / 13) === Math.floor(b / 13), code = x === y ? P.RANKS[x] + P.RANKS[x] : P.RANKS[x] + P.RANKS[y] + (suited ? "s" : "o"), w0 = codes[code]; let g = -1, gs = 0, w = 0;
    ks.forEach(([k], n) => { let v = w0[n]; if (v < 1e-7) return; for (const [q, act, st, z] of late) { if (gs !== st) { g = B.group(a, b, boards[st]); gs = st; } v *= loose(B.post(k, q, g)[act]); if (z >= 0) v *= .04 + .9 * B.SIZE[k][g & 7][z]; } w += v; });
    if (w > 1e-8) { sum += w; A.push(a); Z.push(b); W.push(sum); }
  }
  return { a: A, b: Z, w: W, sum, ks };
}
const draw = (R, u) => { let x = u * R.sum, lo = 0, hi = R.w.length - 1; while (lo < hi) { const m = lo + hi >> 1; if (R.w[m] < x) lo = m + 1; else hi = m; } return lo; };

/* ---------- playing the rest out many times ---------- */
let cache = { key: "" };
function scene(T, me, known, only) {
  const s = T.seats[me], key = [T.hand, T.btn, me, s.cards.join(""), T.board.join(""), !!known, only || "", T.seats.map(x => x.style + x.seen.n + "." + x.seen.v).join(), JSON.stringify(T.seats[me].mem || 0), T.log.map(e => e.i + e.a[0] + e.to).join()].join("|"); if (cache.key === key) return cache.v;
  const mine = s.cards.map(c => ID[c]), board = T.board.map(c => ID[c]), dead = new Uint8Array(52); [...mine, ...board].forEach(x => { dead[x] = 1; });
  const acted = new Set(T.log.filter(e => e.pot && (e.a === "call" || e.a === "raise")).map(e => e.i)), foes = T.seats.map((x, i) => i).filter(i => i !== me && !T.seats[i].fold && (!only || acted.has(i) || !T.seats[i].stack || only === "in" && T.seats[i].in > 0)), R = foes.map(j => range(T, j, dead, known)), rng = P.seeded(mix(...mine, ...board, T.log.length, foes.length)), n = foes.length > 2 ? 500 : 700, info = board.length ? B.boardInfo(board) : null;
  const used = dead.slice(), buf = new Array(7), need = 5 - board.length, runs = []; let share = 0;
  for (let k = 0; k < n; k++) {
    used.set(dead); const hold = []; let fine = true; for (const r of R) { let t = 0, x; do { x = draw(r, rng()); } while ((used[r.a[x]] || used[r.b[x]]) && ++t < 25); if (used[r.a[x]] || used[r.b[x]]) { fine = false; break; } used[r.a[x]] = used[r.b[x]] = 1; hold.push([r.a[x], r.b[x]]); } if (!fine) continue;
    for (let i = 0; i < board.length; i++) buf[i] = board[i]; for (let i = 0; i < need; i++) { let c; do { c = Math.floor(rng() * 52); } while (used[c]); used[c] = 1; buf[board.length + i] = c; }
    buf[5] = mine[0]; buf[6] = mine[1]; const v = rank(buf, 7), o = hold.map(([a, b]) => { buf[5] = a; buf[6] = b; return { g: info ? B.group(a, b, info) : 0, v: rank2(buf), u: rng() }; });
    const top = Math.max(...o.map(x => x.v)), same = o.filter(x => x.v === v).length, sh = v > top ? 1 : v === top ? 1 / (same + 1) : 0; share += sh; runs.push({ v, o, sh });
  }
  const v = { foes, R, runs, E: share / Math.max(1, runs.length), info, mine, g: info ? B.group(mine[0], mine[1], info) : 0 }; cache = { key, v }; return v;
}
const rank2 = b => rank(b, 7);
// average result of putting in b more chips now (to = how much the others must add at most), when each player answers by habit
function pushed(T, me, S, b, size, up) {
  const pot = Tb.pot(T), river = T.street === 3, c = S.g & 7, bet = up ? T.bet - T.seats[me].in : 0; b = Math.max(1, Math.min(b, Math.max(0, ...S.foes.map(j => T.seats[j].in + T.seats[j].stack)) - T.seats[me].in)); let sum = 0, called = 0, wins = 0, folds = 0;
  const img = (B.image(T, me) || {}).doubt || 0, qs = S.foes.map(j => { const x = T.seats[j], owe = Math.max(0, T.seats[me].in + b - x.in); return { q: { img, street: T.street, opp: 1, agg: up ? 2 : 1, lead: false, call: Math.min(owe, x.stack), pot: pot + b, f: size, big: size <= .42 ? 0 : size <= .8 ? 1 : 2, last: true, bets: 0, stack: x.stack }, pay: Math.min(owe, x.stack), ks: S.R[S.foes.indexOf(j)].ks, broke: !x.stack }; });
  for (const r of S.runs) {
    let win = pot, best = 0, tie = 1, raised = false, stay = 0; r.o.forEach((x, k) => { const Q = qs[k]; let p = 0, u = 0; if (Q.broke) p = 1; else for (const [kind, w] of Q.ks) { const h = B.post(kind, Q.q, x.g); p += w * (1 - h[0]); u += w * h[2]; } if (x.u >= p) return; stay++; if (x.u < u) raised = true; win += Q.pay; if (x.v > best) { best = x.v; tie = 1; } else if (x.v === best) tie++; });
    if (!stay) { folds++; sum += pot; continue; } called++; const sh = r.v > best ? 1 : r.v === best ? 1 / (tie + 1) : 0; wins += sh;
    if (raised && c < 4 && !river) { sum -= b; continue; } if (raised && c < 3) { sum -= b; continue; } const keep = river ? 1 : [.6, .92, .85, 1, 1.08][c]; sum += sh * keep * (win + b) - b;
  }
  const n = Math.max(1, S.runs.length); return { ev: sum / n, won: called ? wins / called : 1, called: called / n, folds: folds / n, bet };
}

/* What the others have seen of you lately, in words, when it changes how they answer your bets. Nothing when everybody in the hand is somebody who calls with anything
   and hardly looks up. bet: about a bet or a raise of yours after the flop, pre: about a re-raise before the flop */
function heard(T, me, S, known, kind) {
  const m = B.image(T, me); if (!m || known && S && S.foes.every(j => T.seats[j].style === "station")) return "";
  if (kind === "pre") return m.pre <= -.4 ? "You have hardly raised lately, so they believe your raises and fold more often." : m.pre >= .6 ? "You have raised a lot lately, so they call or raise back more often." : "";
  return m.doubt <= -.3 ? "They have seen you show strong hands after your bets lately, so they fold to your bets more often now." : m.doubt >= .3 ? m.c.B + m.c.D >= .45 ? "They caught you bluffing not long ago, so they call your bets more often now." : "You took many pots without showing your cards, so they call your bets more often now." : "";
}
// what the table thinks of you, for the list of players: one or two short sentences
function reputation(T, me) {
  const m = B.image(T, me); if (!m) return ""; if (m.n < 5 && !(T.seats[me].mem || []).length) return "They have not seen enough of you yet.";
  const L = [m.doubt <= -.3 ? "Your bets look real: lately you showed strong hands when you bet, so they fold more often." : m.doubt >= .3 ? m.c.B + m.c.D >= .45 ? "They caught you bluffing. For a while they call your bets more often, so bet your good hands." : "You took many pots without showing your cards. They call your bets more often now." : "",
    m.soft >= .15 ? "You often fold when somebody bets. They try to bluff you more." : m.soft <= -.2 ? "You rarely fold to a bet, so they bluff you less." : "",
    m.pre >= .6 ? "You raised a lot before the flop lately, so they call and raise back more often." : m.pre <= -.4 ? "You hardly raised before the flop lately. When you do, they believe you." : ""].filter(Boolean).slice(0, 2);
  return L.length ? L.join(" ") : "Nothing special yet. Show a few strong hands when you bet, and your bluffs start to work better.";
}
// how often a call wins when those who have not answered the bet yet act by habit
function calledDown(T, me, S, q) {
  const wait = S.foes.map((j, k) => { const x = T.seats[j]; if (!x.stack || x.in >= T.bet) return null; const owe = Math.min(T.bet - x.in, x.stack), pot = Tb.reach(T, j, owe) + Math.min(Tb.legal(T).call, x.all + owe), f = owe / Math.max(1, pot - owe); return { q: { street: T.street, opp: S.foes.length, agg: Math.max(1, q.agg), lead: false, call: owe, pot, f, big: f <= .42 ? 0 : f <= .8 ? 1 : 2, last: false, bets: 0, stack: x.stack }, ks: S.R[k].ks }; });
  if (!wait.some(Boolean)) return S.E; let sum = 0;
  for (const r of S.runs) { let best = 0, tie = 1; r.o.forEach((x, k) => { const w = wait[k]; if (w) { let p = 0; for (const [kind, z] of w.ks) p += z * (1 - B.post(kind, w.q, x.g)[0]); if (x.u >= p) return; } if (x.v > best) { best = x.v; tie = 1; } else if (x.v === best) tie++; }); sum += r.v > best ? 1 : r.v === best ? 1 / (tie + 1) : 0; }
  return sum / Math.max(1, S.runs.length);
}

/* ---------- prize money ---------- */
function icm(stacks, prizes) {
  const n = stacks.length, out = new Array(n).fill(0), go = (left, sum, k, p) => { if (k >= prizes.length || !left.length || p < 1e-9) return; left.forEach(i => { const q = p * stacks[i] / sum; if (!q) return; out[i] += q * prizes[k]; go(left.filter(x => x !== i), sum - stacks[i], k + 1, q); }); };
  const live = stacks.map((s, i) => i).filter(i => stacks[i] > 0); go(live, live.reduce((a, i) => a + stacks[i], 0), 0, 1); return out;
}
// how often a call for this much must win: in chips, and in prize money when that is more
function needed(T, me, call) {
  const pot = Tb.pot(T), chip = call / (Tb.reach(T, me, call) + call); if (T.kind !== "sng") return { chip, need: chip }; const live = T.seats.map((s, i) => i).filter(i => !T.seats[i].place), inHand = T.seats.map((s, i) => i).filter(i => i !== me && !T.seats[i].fold); if (live.length < 3 || inHand.length !== 1) return { chip, need: chip };
  const foe = inHand[0], prizes = T.prizes || [40, 20], base = T.seats.map(s => s.stack), val = d => icm(live.map(i => base[i] + (d[i] || 0)), prizes)[live.indexOf(me)], over = Math.max(0, T.seats[foe].in - T.seats[me].in - call);
  const fold = val({ [foe]: pot }), win = val({ [me]: pot - over, [foe]: over }), lose = val({ [me]: -call, [foe]: pot + call }); const need = (fold - lose) / Math.max(1e-6, win - lose); return { chip, need: Math.max(chip, Math.min(.98, need)), prize: need > chip + .02 };
}

// how much more often than for the chips alone an all-in against this player has to win, because places are paid
function risk(T, me, foe) {
  if (T.kind !== "sng") return 0; const s = T.seats[me], f = T.seats[foe], live = T.seats.map((x, i) => i).filter(i => !T.seats[i].place), pot = Tb.pot(T), a = Math.min(s.stack, f.stack + f.in - s.in), b = Math.max(0, a + s.in - f.in); if (live.length < 3 || a <= 0) return 0;
  const val = d => icm(live.map(i => T.seats[i].stack + (d[i] || 0)), T.prizes || [40, 20])[live.indexOf(me)], fold = val({ [foe]: pot }), win = val({ [me]: pot + b, [foe]: -b }), lose = val({ [me]: -a, [foe]: pot + a }); return Math.max(0, (fold - lose) / Math.max(1e-6, win - lose) - a / (pot + a + b));
}

/* ---------- before the flop ---------- */
/* Few chips and one raise in front of you. SHOVE: the hands in the order in which they are good for an all-in: they win the pot when everybody folds, and their share when somebody calls.
   So small pairs and aces stand higher here than elsewhere. JAM: the share of all hands that is worth an all-in, with up to 8, 12 and 15 big blinds, against a raise from one of the
   first two seats (early) or from a later one. Counted out by playing every seat thousands of times against all four kinds of player (test-coach.js few) */
const SHOVE = {}; { let n = 0; "AA KK QQ JJ AKs AKo TT AQs AQo AJs 99 88 AJo ATs 77 KQs ATo 66 A9s 55 KQo A8s KJs 44 33 A7s A5s A6s 22 A9o A4s A3s A2s QJs A8o KJo JTs KTs QTs A7o A5o A4o A6o A2o K9s T9s 87s A3o QJo J9s Q9s 98s 76s T8s J8s K6s K8s K7s KTo Q8s QTo K5s 65s 86s 97s JTo T7s K4s K3s Q7s J7s Q5s 54s Q6s 75s K2s 64s J6s 85s Q4s 96s T6s K9o J5s Q2s 53s K8o J4s Q3s 74s T9o T8o Q9o 87o J8o 98o J9o 76o K6o 95s T5s 43s K7o J3s 52s 63s 84s T4s J2s Q8o 65o K5o T7o".split(" ").forEach(c => { n += P.comboCount(c) / 1326; SHOVE[c] = n; }); }
const JAM = { BB: { early: [.2, .16, .16], late: [.45, .32, .28] }, SB: { early: [.2, .16, .14], late: [.4, .3, .2] }, rest: { early: [.14, .1, .06], late: [.25, .2, .14] } };
// g: the grade, why: the reason, how: what to do with how many chips. A hint says both. After your own raise the reason is enough, and grade() has words for a wrong size
const good = (g, why, how) => ({ grade: g, why, how: how || "" });
// how often you win, in words: nobody wins 0% or 100% of the time
const odds = (x, how) => (how === "still" ? "still " : "") + (x < .01 ? "almost never win" : x > .99 ? "win almost every time" : `win ${how === "only" ? "only " : ""}about ${per(x)}`), price = x => x < .01 ? "less than 1%" : per(x);
const names = (T, S) => { const n = S.foes.map(j => T.seats[j].name); return n.length === 1 ? n[0] : n.length === 2 ? n.join(" and ") : `${["three", "four", "five"][n.length - 3]} players`; };
const SEAT = { UTG: "under the gun", HJ: "the hijack", CO: "the cutoff", BTN: "the button", SB: "the small blind", BB: "the big blind" }, NEXT = { UTG: "HJ", HJ: "CO", CO: "BTN", SB: "BTN" };
// nobody is in yet, and the hand is too weak for the seat: the reason for every move. behind: how many players still act after that. close: one seat later it would do
const MANY = ["Nobody", "One player", "Two players", "Three players", "Four players", "Five players"];
function weak(pos, seats, behind, close) {
  const from = SEAT[pos], sb = pos === "SB", rare = "It rarely makes anything strong enough to win.", why = seats.length ? `It is good enough to raise from ${P.seatList(seats)}, but too weak from ${from}. ${sb ? "You act first on every later street." : `${MANY[behind]} still act${behind === 1 ? "s" : ""} after you, and somebody often holds better cards.`}` : rare;
  return { fold: `${why} Folding costs you nothing more.`, call: `${why} ${sb ? "The call costs only half a blind more, but it mostly leads into pots you lose." : "A plain call cannot win the blinds, so when nobody is in before you, raise or fold."}`,
    raise: close ? `It is a little too weak from ${from}, but a raise can still win the blinds right away.` : seats.length && !sb ? why : `${rare} Somebody calls a raise often, and then you are mostly behind.` };
}
function trait(T, j, known) { const s = T.seats[j]; if (!known || !B.STYLES[s.style]) return ""; return { station: `${s.name} raises only with a very strong hand.`, rock: `${s.name} seldom raises, so believe it.`, lag: "", tag: "" }[s.style]; }
function before(T, me, known) {
  const s = T.seats[me], code = P.codeOf(s.cards), t = TOP[code], q = B.askPre(T, me), L = Tb.legal(T), bb = T.bb, st = Tb.story(T), say = n => chips(Math.round(n), bb), words = low(P.codeWords(code)), hold = `You hold ${words}. `, prem = CHART.best.has(code), hu = q.n === 2;
  const size = x => Tb.fit(T, Math.max(L.min, B.nice(x * bb, T))), out = { fold: null, call: null, raise: null, topic: "open", target: 0, cls: "", q }, F = (g, w) => { out.fold = good(g, hold + w); }, C = (g, w) => { out.call = good(g, hold + w); }, U = (g, w, how) => { out.raise = good(g, hold + w, how); };
  const free = L.check, max = L.max, target = x => { out.target = size(x); if (out.target > max * .45) out.target = max; }, much = () => out.target >= max ? "Go all-in." : `Raise to about ${say(out.target)}.`;
  // a call for all or most of the chips: count it out. The same for a small call that ends the betting: your last chips go in, or all the others are all-in
  const end = !q.jam && !L.raise && !free;
  if (q.jam || end) {
    const S = scene(T, me, known, st.raises ? "jam" : "in"), N = needed(T, me, L.call), foe = st.last, open = T.seats.filter((x, i) => i !== me && !x.fold && x.stack > 0 && !S.foes.includes(i)).length, E = S.E, m = E - N.need - .01 * open, who = end ? names(T, S) : T.seats[foe].name, over = s.stack - L.call > 6 * bb && S.foes.some(j => T.seats[j].stack > 0); out.topic = "allin"; out.E = E; out.need = N.need; target(1e6); out.target = max;
    const w = `${end ? `${L.call >= s.stack ? "Your last chips go in with this call" : "After this call nobody can bet any more"}, so only the price counts. You ${odds(E)} against ${who}.` : `Against the hands ${who} can have here you ${odds(E)}.`} ${N.prize ? `In chips you need ${price(N.chip)}, but losing now costs you more prize money than winning adds, so you need about ${per(N.need)}.` : `You need ${price(N.need)} to call.`} `, tr = end ? "" : trait(T, foe, known); const tail = tr ? " " + tr : "";
    if (m > .015) { F(m > .07 ? "mistake" : "ok", w + (m > .07 ? "Folding gives up too much." : "It is close, so a fold costs little.") + tail); C("best", w + "You win often enough, so a call is right."); if (L.raise) U(over ? "ok" : "best", w + (over ? "Going all-in is fine too, but a call keeps weaker hands in." : "You win often enough to put everything in.")); }
    else { F("best", w + "Let this one go." + tail); C(m > -.045 ? "ok" : "mistake", w + (m > -.045 ? "It is close, but folding is a little better." : "That is too rarely for this price.") + tail); if (L.raise) U(m > -.045 ? "ok" : "mistake", w + "Putting in even more does not make the hand better."); } return out;
  }
  if (!st.raises) {
    const chart = B.openChart(q.pos, q.n), alive = T.seats.filter(x => !x.place), boss = T.kind === "sng" && alive.length === (T.prizes || [40, 20]).filter(x => x > 0).length + 1 && alive.every(x => x === s || x.from < s.from), loose = NEXT[q.pos] && P.RFI[NEXT[q.pos]].has(code), inn = chart.has(code) || boss && !hu && loose, seats = P.seatsFor(code), from = SEAT[q.pos], sb = q.pos === "SB" && !hu, callers = known ? T.seats.filter((x, i) => i !== me && !x.fold && x.style === "station").length : 0;
    if (st.limp.length) { // others only called
      const nl = st.limp.length, one = nl === 1, who = one ? T.seats[st.limp[0]].name : `${nl} players`, blind = q.pos === "SB" || q.pos === "BB", tx = 2.5 + nl + (blind ? 1 : 0), late = q.late || q.pos === "BB"; out.topic = "limp"; target(q.eff <= 12.5 ? 1e6 : tx); out.push = q.eff <= 12.5;
      if (CHART.iso.has(code)) { U("best", "You are likely ahead, and one opponent is easier to beat than several.", `${much().slice(0, -1)} and make ${one ? who : "the callers"} pay.`); C("mistake", `${free ? "Checking" : "Calling"} lets everyone see the flop cheaply against one of your best hands. Raise while you are ahead.`); F("mistake", "This is one of the better hands you can get. Do not throw it away."); }
      else if (CHART.iso2.has(code)) { U(late ? "best" : "ok", late ? `${blind ? "Somebody who only calls rarely has a strong hand, so this is good enough to raise." : "From a late seat this is strong enough to raise."} That leaves you with fewer opponents.` : "A raise is fine too, but several players still act after you, so a cheap call is a little safer.", much()); C(late ? "ok" : "best", late ? `A ${free ? "free" : "cheap"} look at the flop is fine, but a raise leaves you with fewer opponents, and you win more often.` : "A cheap look at the flop is fine with this hand."); F("ok", "Folding costs nothing, but this hand is good enough to earn something here."); }
      else if (free) { C("best", "You see the flop for free, so check."); U(t < .28 ? "ok" : "mistake", t < .28 ? "A raise can win the pot now, but you will act first after the flop, and a check is free." : "The callers rarely fold now, and you would play a bigger pot with a weak hand."); F("mistake", "Checking costs nothing. Never fold for free."); }
      else if (CHART.behind.has(code)) { const ok = late || nl > 1 && code.length === 2; C(ok ? "best" : "ok", ok ? "The call is cheap, and this hand can grow into something big. Several players may pay you when it does." : "The price is low enough for this hand, though several players still act after you."); F("ok", "A careful fold loses nothing. But the call is cheap, and this hand can grow into something big."); U(late && t < .3 ? "ok" : "mistake", "People who just called rarely fold to one raise. Keep the pot small and try to hit."); }
      else { F("best", "This hand rarely makes anything strong. Let the others have it."); C(sb && t < .62 ? "ok" : "mistake", sb && t < .62 ? "You pay only half a blind more, so this is no big mistake. But the hand rarely makes anything strong, and you act first after the flop." : "It rarely makes anything strong, whoever else is in. The call looks cheap, but most flops will miss you, and small losses like this add up."); U("mistake", "People who just called tend to call again, and you will rarely have the best hand."); }
      return out;
    }
    if (q.eff <= 12.5) { // all-in or fold
      out.topic = "push"; out.push = true; target(1e6); out.target = max; const more = q.pos === "SB" ? t < .55 : loose, x = Math.round(q.eff * 10) / 10;
      const d = `With about ${x} big blinds, all-in or fold is the plan. `;
      if (inn) { U("best", d + `This hand is good enough to go all-in from ${from}: often everybody folds, and you still win a fair share when somebody calls.`); C(sb ? "ok" : "mistake", d + "A plain call makes nobody fold, and a short stack needs the blinds it wins when everybody folds."); F(seats.length > 3 || hu && t < .4 ? "mistake" : "ok", d + (seats.length > 3 || hu && t < .4 ? "The blinds eat your stack while you wait, and hands like this do not come often." : "This hand is a small winner, so a fold costs little.")); }
      else { F("best", d + `This hand is too weak to go all-in from ${from}. Wait for a better one.`); U(more ? "ok" : "mistake", d + (more ? `This hand is a little too weak to go all-in from ${from}. But often everybody folds, so it costs little.` : "This hand is too weak to go all-in: somebody after you often holds a better one.")); C("mistake", d + "Calling with a weak hand only shortens your stack."); } return out;
    }
    target(q.eff > 25 ? 2.5 + .5 * Math.min(2, callers) : 2.5);
    const LIMP = "A plain call lets everyone behind you in cheaply and cannot win the blinds right away. When nobody is in before you, raise or fold.";
    if (hu) { if (inn) { U("best", "Against only one opponent most hands are worth a raise on the button.", much()); C("ok", "You may call and act last after the flop, but then you give up the chance to win the blinds at once."); F(t < .7 ? "mistake" : "ok", "With one opponent you pay a blind every hand. Fold only your very worst cards."); } else { F("best", "Too weak, even against only one opponent."); C("ok", "It is cheap, and you act last. But it loses a little in the long run."); U("ok", "Your opponent may fold, but you have little when called."); } return out; }
    if (inn) { U("best", prem ? "It is one of the best starting hands, and a raise builds the pot right away." : chart.has(code) ? `It is good enough to raise from ${from}. A raise can win the blinds now, or gives you the lead on the flop.` : "You have the most chips, and nobody wants to go out right before the prizes. So you can raise with more hands than usual.", much()); C(sb ? "ok" : "mistake", sb ? "Calling keeps you in, but a raise can win the blinds right away." : LIMP); const big = seats.length >= 4 || prem; F(big ? "mistake" : "ok", big ? "This hand is good enough to raise from most seats." : "Folding is safe, but the hand is a small winner from this seat."); }
    else { const w = weak(q.pos, seats, T.seats.filter((x, i) => i !== me && x.pos && !x.fold).length, loose); F("best", w.fold); C("mistake", w.call); U(loose ? "ok" : "mistake", w.raise); } return out;
  }
  const foe = T.seats[st.last], who = foe.name, tr = trait(T, st.last, known), tail = tr ? " " + tr : "", early = ["UTG", "HJ"].includes(q.opener) && !hu, x = q.call;
  if (st.raises === 1 && !q.mine) {
    const mult = q.last ? 3 : 4, short = q.eff <= 15; target(short ? 1e6 : (q.to * mult + q.callers * q.to)); if (short) out.target = max; out.push = short; const deep = Math.min(s.from, foe.from) / bb >= 15 * x, big = q.to > 3.6; out.topic = q.pos === "BB" ? "blind" : "raise";
    const place = foe.pos === "UTG" ? "under the gun, the earliest seat" : `from ${SEAT[foe.pos]}`, open = `${who} raised ${place}. `;
    if (prem) { U("best", `${open}You are ahead of most hands that raise, and worse ones can still pay.`, much()); C("ok", `${open}Calling hides your hand, but it lets others in and wins a smaller pot.`); F("mistake", "Only a handful of hands are better. Never fold this to one raise."); return out; }
    const u = SHOVE[code] || 1, button = hu && q.pos !== "BB", style = known ? foe.style : "", about = `With about ${Math.round(q.eff)} big blinds`, chart = tr ? .03 : (button ? .1 : (JAM[q.pos] || JAM.rest)[early ? "early" : "late"][q.eff <= 8.5 ? 0 : q.eff <= 12.5 ? 1 : 2]) * ({ lag: 1.5, tag: hu ? 1 : .5 }[style] || 1) * (big ? .7 : 1), jam = chart * (short ? Math.max(.25, 1 - 4 * risk(T, me, st.last)) : 1), almost = !tr && u < Math.min(.55, Math.max(q.pos === "BB" ? 0 : .14, chart * 1.6)), wild = style === "lag" && u >= chart / 1.5; // close to the prizes fewer hands are worth it
    const one = T.seats.filter(y => y !== s && y.pos && !y.fold).length === 1, folds = one ? "often they fold" : "often everybody folds", calls = one ? "when they call" : "when somebody calls";
    if (short) {
      if (u < jam) { U("best", `${open}${about}, ${wild ? `and against somebody who raises with all kinds of hands, ` : ""}this hand is good enough to put everything in: ${folds}, and you still win a fair share ${calls}.`, much()); C("ok", `${open}A call uses up a good part of your chips. All-in is better: ${folds}, and the pot is yours.`); F(u < jam / 2 ? "mistake" : "ok", `${open}${u < jam / 2 ? `${about} you will not get many better hands than this one. Put your chips in.` : `A careful fold, but ${low(about)} this hand is good enough to go all-in.`}`); return out; }
      if (u < chart) { F("best", `${open}For the chips alone this hand is good enough to go all-in. But so close to the prizes, losing costs you more than winning adds.` + tail); C("ok", `${open}A call uses up a good part of your chips, and so close to the prizes they are worth more than usual.`); U("ok", `${open}Good enough for the chips alone. But so close to the prizes, losing costs you more than winning adds.`); return out; }
      if (q.pos !== "BB" && !button) {
        const see = !tr && q.eff > 12.5 && u < (early ? .1 : .2);
        if (see) { C("best", `${open}${about} you can still pay to see the flop with a hand this good. You risk the rest only when it fits.` + tail); U("ok", `${open}All-in is fine too, but a call risks less.`); F("ok", `${open}A careful fold. But this hand is good enough to see the flop.` + tail); }
        else { F("best", `${open}${about} you need a ${almost ? "slightly better" : "strong"} hand to go on. Wait for ${almost ? "one" : "a better one"}.` + tail); C(almost && q.eff > 8.5 ? "ok" : "mistake", `${open}A call costs a good part of your chips, and most flops will miss you.`); U(almost ? "ok" : "mistake", `${open}${almost ? `${folds[0].toUpperCase() + folds.slice(1)}, so it costs little. But ${calls}, you are mostly behind.` : "You would be all-in with the worse hand too often."}`); } return out;
      }
    }
    if (q.pos === "BB") {
      const shift = { SB: "BTN", BTN: "CO", CO: "HJ", HJ: "UTG" }, o = big || short ? shift[q.opener] || "UTG" : q.opener, D = short && tr ? CHART.iso : hu ? CHART.hubb : CHART.bb[o] || CHART.bb.UTG, wide = hu ? D : CHART.bb[{ UTG: "HJ", HJ: "CO", CO: "BTN", BTN: "SB" }[o] || "SB"], tight = hu ? CHART.bb.CO : CHART.bb[shift[o]] || CHART.iso, strong = CHART.strong.has(code), pretty = code.length === 2 || /^A.s$/.test(code), odd = code[2] === "s" || q.opener === "SB" || hu && t < .25, lead = hu && strong && !tr && !short, sum = `${say(x * bb)} for a pot of ${say((q.pot + x) * bb)}. `, pay = "You pay " + sum, cost = "A call costs " + sum;
      if (q.to > 6) { if (strong) { C("best", pay + "Strong enough to go on, even against a big raise." + tail); U("ok", open + "A re-raise is possible, but mostly better hands will go on."); F("ok", cost + "The raise is big, so a fold is no disaster. But this hand is strong enough to go on." + tail); } else { F("best", cost + "Your blind has paid a part of it, but against a raise this big that hardly counts." + tail); C(CHART.pairs.has(code) && deep ? "ok" : "mistake", pay + "Too much for a hand that needs help from the flop."); U("mistake", open + "They showed strength, and you act first for the rest of the hand."); } return out; }
      if (D.has(code)) { C(lead ? "ok" : "best", pay + (lead ? "A call is fine too. But against only one opponent this hand is ahead so often that the pot should grow now." : "That is a good price for a hand that can become something, and nobody can raise behind you.")); const firm = strong || !short && (tight.has(code) || pretty); F(firm ? "mistake" : "ok", cost + (firm ? "Folding hands like this lets everyone take your blind." : "That is close: the price is just good enough for this hand." + tail)); if (short) U(almost ? "ok" : "mistake", open + (almost ? `All-in is possible too, because ${folds}. But ${calls}, you are mostly behind.` : "All-in risks every chip with a hand that wants a cheap flop.")); else if (lead) U("best", open + "Against only one opponent this is one of the best hands. Make the pot bigger while you are mostly ahead.", much()); else U(!early && (strong || odd) || /^A[2-5]s$/.test(code) ? "ok" : "mistake", open + (strong && !early ? "A re-raise can work against a late seat, but a call does just as well for less." : !early && odd || /^A[2-5]s$/.test(code) ? "A re-raise now and then is fine as a surprise. A call is simpler." : "A re-raise risks a lot with a hand that wants a cheap flop.")); }
      else { F("best", cost + `Your blind has paid a part of it, but this hand is too weak against a raise from ${SEAT[foe.pos]}.` + tail); C(wide.has(code) ? "ok" : "mistake", pay + (wide.has(code) ? "Close, but you act first after the flop and will often be behind." : "Your blind belongs to the pot now, and these cards are not worth the rest of the price.")); U(short && almost ? "ok" : "mistake", open + (short && almost ? `${folds[0].toUpperCase() + folds.slice(1)}, so an all-in costs little. But ${calls}, you are mostly behind.` : short ? "That is a pure bluff with all your chips." : "That is a pure bluff, and you act first for the rest of the hand.")); } return out;
    }
    if (button) { // only two players: you called on the button, and the other one raised. A fair price, one opponent and the last word: many hands can go on
      const solid = style === "tag", go = CHART.bb[solid || q.eff <= 25 ? "HJ" : "CO"], next = CHART.bb[solid ? "CO" : "BTN"], strong = CHART.strong.has(code), sum = `${say(x * bb)} for a pot of ${say((q.pot + x) * bb)}`, what = short ? "All-in" : "A re-raise"; out.topic = "raise";
      if (go.has(code)) { C("best", `${open}You pay ${sum}. With one opponent and the last word after the flop, that is a good price for this hand.` + tail); F(strong || t < .1 ? "mistake" : "ok", `${open}A call costs ${sum}. ${strong || t < .1 ? "This hand is too good to fold for that, with one opponent and the last word after the flop." : "That is close: the price is just good enough for this hand." + tail}`); U(strong && !tr && !solid ? "best" : t < .2 ? "ok" : "mistake", `${open}${strong && !tr && !solid ? `Against only one opponent ${low(what)} is just as good as a call.` : t < .2 ? `${what} can win the pot right away. A call is simpler and risks less.` : `${what} makes the pot big, and this hand rarely wins a big one.`}`, strong ? much() : ""); }
      else { const close = next.has(code); F("best", `${open}A call costs ${sum}. ${close ? "Close, but this hand is a little too weak for that price, even with the last word after the flop." : "Too much for these cards. They rarely become the best hand, even against only one opponent."}` + tail); C(close ? "ok" : "mistake", `${open}You pay ${sum}. ${close ? "You act last after the flop, but this hand is a little too weak for that price." : "These cards rarely become the best hand, even against only one opponent."}`); U("mistake", `${open}${what} makes the pot big, and this hand rarely wins a big one.`); } return out;
    }
    if (CHART.strong.has(code)) {
      const top = ["JJ", "TT", "AQs"].includes(code);
      if (q.pos === "SB") { if (!early) { U("best", `${open}${foe.pos === "BB" ? "You act first after the flop, so take the lead with a re-raise" : "In the small blind, re-raise or fold: a re-raise keeps the big blind out and takes the lead"}.`, much()); C("ok", `${open}You can call, but ${foe.pos === "BB" ? "" : "the big blind may join in and "}you act first after the flop.`); F("mistake", `${open}Too good to fold to a late raise.`); } else { C(top ? "best" : "ok", `${open}${top ? "Too good to fold to an early raise, not good enough to re-raise it." : "Close. You will act first for the rest of the hand."}`); F(top ? "mistake" : "best", `${open}${top ? "You are ahead of enough hands to go on." : "An early raise shows strength, and you would act first after the flop."}` + tail); U("ok", `${open}A re-raise here is mostly called by better hands.`); } return out; }
      C("best", `${open}Strong enough to go on, and calling keeps their weaker hands in.`); U(early ? "ok" : "best", `${open}${early ? "A re-raise folds out what you beat and keeps what beats you." : "Against a late raise a re-raise is just as good as a call."}`, much()); F(code === "AQo" && early || !q.last && code !== "JJ" ? "ok" : "mistake", `${open}${code === "AQo" && early ? "Close against an early raise, so folding is fine." : "This hand is ahead of plenty of what they raise."}` + tail); return out;
    }
    if (CHART.pairs.has(code)) { const cheap = x <= 3.2 && deep && q.pos !== "SB"; if (cheap) { C("best", `${open}The price is small. You hit three of a kind on the flop about 1 time in 8, and then a big pot can follow.`); F(q.eff >= 150 ? "mistake" : "ok", `${open}${q.eff >= 150 ? "With stacks this deep the reward for hitting is far bigger than the price." : "You lose nothing. With stacks this deep a cheap call can earn a bit more."}`); } else { F("best", `${open}${deep ? q.pos === "SB" ? `You would act first after the flop${foe.pos === "BB" ? "" : ", and the big blind can still raise"}.` : "This raise is too big for a hand that must hit the flop." : "The stacks are too short: when you hit, there is too little left to win."}`); C(deep ? "ok" : "mistake", `${open}You hit three of a kind only about 1 time in 8, so the price has to be small and the stacks deep.`); } U(q.eff <= 22 || q.eff >= 150 && q.last ? "ok" : "mistake", `${open}${q.eff <= 22 ? "An all-in can work, but you need them to fold about half the time." : q.eff >= 150 && q.last ? `With so many chips and the last word a re-raise can work now and then, but a ${cheap ? "call is simpler" : "fold is safer"}.` : "Better pairs go on and worse hands fold. A small pair wants a cheap flop."}`); if (q.eff <= 22) out.target = max; return out; }
    const btn = q.pos === "BTN" && !early, close = CHART.close.has(code), near = CHART.near.has(code), play = CHART.play.has(code);
    /* A re-raise as a bluff: an ace with a small card of the same suit, on the button or in the small blind against a late raise. The ace makes aces and ace-king less likely
       for them, and when called the hand can still make a flush or a straight. On the button other cards that fit together can go on as well. Played out thousands of times
       (test-coach.js bluffs), a fold is worth less than both other moves there. Against a player who raises only with very strong hands (tr) all of them are a fold */
    const im = B.image(T, me) || { pre: 0 }, wheel = /^A[2-5]s$/.test(code), quiet = im.pre <= -.4, loud = im.pre >= .6, sb = q.pos === "SB" && !early, pre = heard(T, me, null, known, "pre"), said = pre ? " " + pre : "", fits = code[2] === "s" ? "these cards can still make a flush or a straight" : "two high cards can still make a good pair";
    const ACE = `your ace makes it less likely that ${who} holds aces or ace-king, and when somebody calls, you can still make a flush or a straight.`;
    if (!tr && wheel && (btn || sb)) {
      if (btn && loud) { C("best", `${open}Usually a re-raise as a bluff is good with this hand.${said} So just call this time. You act last on every street, and the hand can grow into a flush or a straight.`); U("ok", `${open}A re-raise as a bluff is good with this hand: ${ACE}${said} So a call is a little better now.`); }
      else { U("best", `${open}This is one of the best hands for a re-raise as a bluff: ${ACE}${said}`, much()); C(btn ? "ok" : "mistake", `${open}${btn ? "A call is fine, because you act last on every street. But a re-raise can win the pot right away." : "In the small blind, re-raise or fold: after a call the big blind may join in, and you act first after the flop."}`); }
      F("ok", `${open}A fold is safe, but it gives up a good chance. This is one of the best hands for a re-raise as a bluff: ${ACE}`); return out;
    }
    if (!tr && btn && (close || play)) {
      const bold = quiet && play; C("best", `${open}On the button you act last on every street, and ${fits}. That is good enough for a call.`); F("ok", `${open}A fold is safe, but on the button this hand is good enough to go on: you act last on every street.`);
      U(bold ? "best" : "ok", `${open}${bold ? `A re-raise as a bluff is just as good as a call now.${said} And when somebody calls, ${fits}.` : `A re-raise as a bluff can win the pot right away.${said} A call is simpler and risks less.`}`, bold ? much() : ""); return out;
    }
    if (!tr && wheel && q.pos === "BTN") {
      U(quiet ? "best" : "ok", `${open}${quiet ? `An early raise shows strength, but this is a good moment for a bluff.${said} And ${ACE}` : `A re-raise as a bluff is possible now and then: ${ACE} But an early raise shows strength, so do it rarely.${loud ? said : ""}`}`, quiet ? much() : "");
      F(quiet ? "ok" : "best", `${open}${quiet ? `A fold is safe, but this is a good moment for a bluff.${said}` : "An early raise shows strength, so a fold is the safe choice. With an ace and a small card of the same suit a bluff now and then is fine too."}`); C("ok", `${open}You act last on every street, so a call is playable. But against an early raise a pair of aces is often behind a better ace.`); return out;
    }
    F("best", `${open}${close || near ? `It looks good, but the hands that raise ${early ? "from an early seat " : ""}often share your high card with a better second card.` : "After a raise you need a better hand than for raising first yourself."}` + tail); C(btn && (close || play) ? "ok" : !early && q.last && close ? "ok" : "mistake", `${open}${btn && (close || play) ? "On the button a call is playable, because you act last on every street. But you will often be behind." : "You will often pay to find out that you are behind."}`); U(btn && (play || close) || early && close ? "ok" : "mistake", `${open}${btn && play ? "Strong players do this now and then as a bluff. It is a tool for later." : "They showed strength first, and mostly better hands will stay."}`); return out;
  }
  // a re-raise, or more
  out.topic = "reraise"; target(q.to * 2.4 > q.eff * .4 ? 1e6 : q.to * 2.4); const amount = out.target >= max ? "all-in" : `to about ${say(out.target)}`, first = st.raises === 2 && q.mine, open = first ? `${who} re-raised you. ` : `There ${st.raises === 2 ? "is a raise and a re-raise" : "are three raises"} already. `;
  if (first) {
    if (prem) { U("best", `${open}Only a few hands are better, and many worse ones will pay.`, `Raise again, ${amount}.`); C("ok", `${open}Calling keeps weaker hands in, but a hand this strong can put in more.`); F("mistake", `${open}Far too strong to give up.`); }
    else if (CHART.re3.has(code)) { C("best", `${open}Good enough to see a flop${q.last ? ", and you act last" : ""}.` + tail); F(q.last && !tr ? "mistake" : "ok", `${open}${q.last && !tr ? "You act last and hold a strong hand. Go on." : "A careful fold is fine here."}` + tail); U("ok", `${open}Another raise mostly gets called by better hands.`); }
    else if (CHART.re3b.has(code)) { const shy = !!tr; if (q.last && !shy) { C("best", `${open}Close, but you act last, so a call is fine.` + tail); F("ok", `${open}Close. Folding costs you only what you already put in.` + tail); } else { F("best", `${open}${shy ? "A good hand, but not against this." : "Close, but you would act first in a big pot. Let it go."}` + tail); C(shy ? "mistake" : "ok", `${open}${shy ? "Hands like this lose to almost everything they do this with." : "Playable, though acting first makes it hard."}`); } U("mistake", `${open}Better hands go on and worse ones fold.`); }
    else { const cheap = code.length === 2 && x < 5 && q.eff > 20 * x, duel = !cheap && hu && q.last && q.eff > 25 && !tr && !(known && foe.style === "tag") && CHART.bb.CO.has(code); F("best", `${open}That is a new and much higher price. Most hands that are good enough to raise first are too weak to pay it.` + tail); C(cheap || duel ? "ok" : "mistake", `${open}${cheap ? "With deep stacks you can try to hit three of a kind." : duel ? "You have only one opponent and act last, so a call is possible. But it makes a big pot with a hand that is rarely the best one." : "The chips you already put in belong to the pot. These cards are not worth the new price."}`); U(/^A[45]s$/.test(code) ? "ok" : "mistake", `${open}${/^A[45]s$/.test(code) ? "An ace in your hand makes their best hands less likely. An advanced bluff." : "Bluffing into a re-raise gets expensive."}`); } return out;
  }
  if (["AA", "KK"].includes(code)) { U("best", `${open}You could hardly wish for a better hand.`, `Raise again, ${amount}.`); C("ok", `${open}You stay in, but this hand wants all the chips it can get.`); F("mistake", `${open}Never fold this before the flop.`); }
  else if (prem || code === "JJ") { const hot = prem; C(hot ? "best" : "ok", `${open}${hot ? "Strong, but they are showing a lot of strength too. A call keeps the pot under control." : "The others are showing a lot of strength."}` + tail); U(hot ? "ok" : "mistake", `${open}${hot ? "Going on with a raise is fine against players who do this often." : "Only better hands will go on."}`); F(hot ? "ok" : "best", `${open}Folding is reasonable. Two players say they have something special.`); }
  else { F("best", `${open}You need one of the very best hands to join now.` + tail); C("mistake", `${open}At least one of them usually has a big pair or ace-king.`); U("mistake", `${open}Nobody who raised already is likely to fold.`); } return out;
}

/* ---------- after the flop ---------- */
const an = w => (/^[aeiou]/.test(w) ? "an " : "a ") + w;
// plain: without the names top pair, overpair and set, for somebody who has not had the lesson about them
function describe(hole, board, plain) {
  const b = P.best([...hole, ...board]), [c, x, y] = b.score, bc = P.boardCat(board), v = board.map(P.rv), top = Math.max(...v), [h1, h2] = hole.map(P.rv), many = r => low(P.PLUR[r]), one = r => low(P.RNAME[r]);
  if (c === bc && c > 0) { // the shared cards make it; your cards add at most a better part of the same
    const same = board.length === 5 && P.cmp(b.score, P.best(board).score) === 0; if (same) return `only what is on the table, ${P.said(b.name)}`; const mine = one(Math.max(h1, h2));
    if (c === 1) return `nothing of your own: the pair of ${many(x)} is on the table`; if (c === 2) return h1 === h2 && h1 >= y ? `your ${many(h1)} and a pair from the table` : y !== undefined && [h1, h2].some(r => r === x || r === y) ? `two pair, ${many(x)} and ${many(y)}` : `the two pair on the table, with your ${mine}`;
    if (c === 3 || c === 7) return `the ${c === 3 ? "three" : "four"} ${many(x)} on the table, with your ${mine}`; return c === 6 ? "a better full house than the one on the table" : `${P.said(b.name, true)} that beats the one on the table`; }
  if (c === 0) return plain ? "only a high card, no pair" : `only ${one(Math.max(h1, h2))} high in your hand`;
  if (c === 1) { if (h1 === h2) return h1 > top && !plain ? `an overpair, ${many(h1)}` : `a pair of ${many(h1)} in your hand`; if (plain) return `a pair of ${many(x)}`; const k = h1 === x ? h2 : h1, over = new Set(v.filter(r => r > x)).size; return over ? `${over === 1 ? "second pair" : "a low pair"}, ${many(x)}` : `top pair, ${many(x)} with ${an(one(k))} kicker`; }
  if (c === 2 && bc === 1) { const p = v.find((r, i) => v.indexOf(r) !== i), m = x === p ? y : x; return `a pair of ${many(m)} next to the pair on the table`; }
  if (c === 3) return h1 === h2 && !plain ? `three ${many(x)}, a set` : `three ${many(x)}`;
  return P.said(b.name);
}
// what you have, and what can still come. After "nothing of your own: the pair of aces is on the table" it must not sound as if the draw were on the table too
const plus = (say, draw) => /^nothing/.test(say) ? `${say}. But you have a ${draw}` : `${say}, ${/^only /.test(say) ? "but" : / (with|next to) /.test(say) ? "and" : "with"} a ${draw}`;
// one pair where the best shared card pairs, and the other card is lower than lim
function weakKicker(T, me, lim) {
  const hole = T.seats[me].cards, b = P.best([...hole, ...T.board]); if (b.score[0] !== 1 || P.boardCat(T.board) > 0) return false; const [x, y] = hole.map(P.rv); if (x === y) return false; return (x === b.score[1] ? y : x) < lim;
}
function later(T, me, known) {
  const S = scene(T, me, known), s = T.seats[me], L = Tb.legal(T), q = B.askPost(T, me), bb = T.bb, pot = Tb.pot(T), river = T.street === 3, flop = T.street === 1, dr = river ? 0 : S.g >> 3 & 3, who = names(T, S), many = S.foes.length > 1, say = n => chips(Math.round(n), bb); S.me = me;
  let c = S.g & 7, E = L.call ? calledDown(T, me, S, q) : S.E; const fair = 1 / (S.foes.length + 1);
  // one pair and more opponents: move the hand down one group, as in the lesson about crowded pots
  if (many && c === 3 && weakKicker(T, me, 11)) c = 2; else if (many && c === 2) c = E > fair * 1.25 ? 2 : 0;
  // the count has the last word when a hand is much weaker than its name
  if (c === 4 && E < .5) c = E < .34 ? 2 : 3; else if (c === 3 && E < .36) c = 2; if (c === 2 && E < .16) c = dr === 2 ? 1 : 0; if (c === 2 && !many && E > .74 && river) c = 3;
  const risk = P.danger(s.cards, T.board), has = describe(s.cards, T.board), hold = `You have ${dr && P.best([...s.cards, ...T.board]).score[0] < 4 ? plus(has, dr === 2 ? P.drawOf(s.cards, T.board) || "draw" : "gutshot") : has}. ${/^only what/.test(has) ? "At best you share the pot. " : ""}${risk ? risk + " " : ""}`, pair = P.best([...s.cards, ...T.board]).score[0] > P.boardCat(T.board), out = { c, cls: B.CLS[c], q, E, topic: "value", target: 0, pot };
  const wet = T.board.length === 3 ? P.texture(T.board).kind === "wet" : S.info.flush3 || S.info.four, spr = Math.min(s.stack, Math.max(0, ...S.foes.map(j => T.seats[j].stack))) / Math.max(1, pot);
  const fitBet = f => Tb.fit(T, Math.max(L.min, B.nice(pot * f, T)));
  if (river && S.runs.length && S.runs.every(r => r.sh > 0 && r.sh < 1)) { // nobody can beat what is on the table
    const all = "You have only what is on the table, and nobody can beat it. So everybody who stays gets the same share of the pot. "; out.even = true; out.target = fitBet(.33); out.call = good("best", all + (L.call ? "You get this call back." : "A check is all you need.")); out.fold = good("mistake", all + "A fold gives your share away."); out.raise = good("ok", all + "You win more only if somebody folds by mistake."); return out;
  }
  if (!L.call) { // nobody has bet: check, or bet how much?
    const sizes = [.33, .5, .75, 1].map(f => { const to = fitBet(f); return { to, f: to / pot }; }).filter((x, k, a) => !k || x.to > a[k - 1].to); if (L.raise && spr < 1.6 && !sizes.some(x => x.to >= L.max)) sizes.push({ to: L.max, f: L.max / pot });
    sizes.forEach(x => Object.assign(x, pushed(T, me, S, x.to - s.in, x.f, false))); const top = sizes.reduce((a, x) => x.ev > a.ev ? x : a, sizes[0]); // the best size by count
    const checkEv = E * pot * (river ? 1 : q.last ? [.72, .95, .97, .96, .93][c] : [.55, .82, .85, .93, .95][c]), gain = (top.ev - checkEv) / pot, want = c >= 3 ? (wet || c === 4 && !river ? .7 : .5) : c === 1 ? .5 : .33; // the size the lessons suggest
    const near = sizes.filter(x => x.ev > top.ev - .06 * pot).reduce((a, x) => Math.abs(x.f - want) < Math.abs(a.f - want) ? x : a, top); out.target = near.to; out.sizes = sizes; out.checkEv = checkEv;
    // who raised before the flop and has yet to speak on this street; does anybody here pay with everything?
    const last = Tb.story(T).last, boss = last >= 0 && last !== me && !T.seats[last].fold && T.seats[last].stack > 0 && !T.log.some(e => e.s === T.street && e.i === last) ? T.seats[last] : null, style = j => known ? T.seats[j].style : "", payer = S.foes.some(j => style(j) === "station"), quietBoss = boss && ["station", "rock"].includes(style(last));
    const often = `You ${odds(E)} against ${who}. `, share = f => f < .4 ? "about a third of the pot" : f < .63 ? "about half the pot" : f < .87 ? "about three quarters of the pot" : f <= 1.2 ? "about the size of the pot" : "more than the pot", enough = near.to >= L.max ? "Go all-in." : `A bet of ${say(near.to)}, ${share(near.f)}, is enough.`, paid = `When a bet is called you ${odds(near.won, "still")}.`; let ch, be;
    const flushCard = T.board.length > 3 && T.board.filter(x => x[1] === T.board[T.board.length - 1][1]).length >= 3, over = T.board.length > 3 && P.rv(T.board[T.board.length - 1]) > Math.max(...T.board.slice(0, -1).map(P.rv)), thin = c === 3 && (weakKicker(T, me, 12) || flushCard || over || S.info.four);
    if (c >= 3 && flop && !q.lead && boss && !quietBoss && spr > 2) {
      ch = ["best", `${often}${boss.name} raised before the flop and usually bets now. Check, and then ${c === 4 ? "raise" : "call or raise"}.`]; be = ["ok", `${often}Betting first is fine, but ${boss.name} would often have bet for you.`];
    } else if (c === 4) {
      const must = many && wet && flop || river && q.last && E > .85; ch = gain > -.1 ? [must ? "mistake" : "ok", `${often}${must ? river ? "You act last on the river, so after a check there is nothing more to win." : "Checking gives everybody a free card and costs you a lot of chips." : "Checking can trap, but it usually wins a smaller pot."}`] : ["best", `${often}Few worse hands would pay you here, so a check is fine.`]; be = gain > -.1 ? ["best", `${often}Worse hands will pay you.`, enough] : ["ok", `${often}A bet is fine too, but few worse hands would pay you here.`];
    } else if (c === 3) {
      const val = near.won > (river ? .52 : .46) && gain > -.05;
      if (val && T.street === 2 && q.bets && q.last && thin && !payer) { out.topic = "quiet"; ch = ["best", `${often}${flushCard ? "The new card can complete a flush. " : over ? "The new card is higher than your pair. " : ""}One good pair is worth about two bets. You made one, so check now and bet the river if nothing changes.`]; be = ["ok", `${often}${paid} A second bet is fine, but it often folds the hands you beat.`]; }
      else if (val) { const must = payer && wet && many; be = ["best", `${often}${paid} Worse hands will pay you.`, enough]; ch = [must ? "mistake" : "ok", `${often}${must ? river ? "These players call with any pair, so a check gives away chips." : "These players call with any pair or draw, so a check gives away chips and a free card." : `A check is safe, but it lets ${river ? "worse hands off without paying" : "draws see a free card"}.`}`]; }
      else { // the words have to fit the number beside them
        ch = ["best", `${often}${near.won > .55 ? `Many worse hands would fold to a bet (when called you ${odds(near.won, "still")}), so a check earns a little more.` : `${near.won > .44 ? "Better hands would call a bet about as often as worse ones" : "Mostly better hands would call a bet now"} (when called you ${odds(near.won)}), so check.`}`];
        be = [gain > -.14 ? "ok" : "mistake", `${often}${paid} ${near.won > .5 ? "But many worse hands fold" : "Worse hands fold"}, so a bet gains little.`]; }
    } else if (c === 2) {
      const val = near.won > .56 && gain > .05 && E > fair * 1.25; out.topic = many ? "crowd" : "quiet";
      if (val) { be = ["best", `${often}${paid} ${many ? "They" : who} call${many ? "" : "s"} with enough worse hands, so a modest bet earns chips.`, enough]; ch = ["ok", `${often}Keeping the pot small is fine with a medium hand, but enough worse hands would pay a modest bet.`]; }
      else { ch = ["best", `${often}A medium hand likes a small pot. Check and see what happens.`]; be = [gain > -.12 ? "ok" : "mistake", `${often}Worse hands fold and better hands call, so a bet gains little.`]; }
    } else if (c === 1) {
      out.topic = "draw"; const val = gain > .02 && !(many && S.foes.length > 2) && !(boss && !q.lead);
      be = [val ? "best" : gain > -.16 ? "ok" : "mistake", `${often}${val ? "A bet wins in two ways: they fold now, or you hit later." : `They will not fold often enough, so a bet ${E > .48 ? "gains no more than the free card you get by checking" : "mostly builds a pot you are behind in"}.`}`, val ? enough : ""]; ch = [val ? "ok" : "best", `${often}${val ? "A free card is fine, but you give up the chance that they fold right away." : "A free card is a gift when you are drawing."}`];
    } else {
      const f1 = sizes[0], g1 = (f1.ev - checkEv) / pot, cb = flop && q.lead && !many && !wet, val = cb && g1 > .03, scare = T.street === 2 && q.bets && q.last && over && P.rv(T.board[3]) > 12 && !many && !payer && sizes[1] && sizes[1].ev > checkEv; out.topic = many ? "crowd" : flop && q.lead ? "cbet" : "quiet";
      const least = f1.to >= L.max, first = least ? "even your last chips, a small bet into this pot, win" : "a small bet wins"; if (val) { out.target = f1.to; be = ["best", `${often}You raised before the flop, and ${who} missed most of the time. So ${first} right away in about ${per(f1.folds)} of cases.`, least ? "Go all-in." : `About ${say(f1.to)} is enough.`]; ch = ["ok", `${often}Checking is safe, but you pass up a flop where ${first} right away in about ${per(f1.folds)} of cases.`]; }
      else if (scare) { out.target = sizes[1].to; out.lim = [.85, 1.1]; be = ["best", `${often}You bet the flop, and the new ${low(P.RNAME[P.rv(T.board[3])])} is a card you can easily hold. A second bet wins right away in about ${per(sizes[1].folds)} of cases.`, out.target >= L.max ? "Go all-in." : `About ${say(out.target)} is enough.`]; ch = ["ok", `${often}Checking is safe, but you pass up a card that scares ${who}.`]; }
      else if (!many && !payer && (top.ev - checkEv) / pot > .06 && E < .45 && (river || (B.image(T, me) || {}).doubt <= -.3)) { out.target = top.to; out.topic = river ? "river" : out.topic; const how = top.to >= L.max ? "Go all-in." : `About ${say(top.to)} is enough.`; // a bluff that pays: on the river, or earlier when they believe your bets
        be = ["best", `${often}A bluff works here: ${who} would fold about ${per(top.folds)} of the time, and that is often enough to win chips with it.`, how]; ch = ["ok", `${often}Checking is safe, but a bet would win the pot right away about ${per(top.folds)} of the time.`]; }
      else { const thin = many ? "With several players in the hand somebody often has better, and mostly better hands will call." : "Worse hands fold and better hands call, so a bet gains little."; ch = ["best", `${often}Checking costs nothing${pair ? ". Worse hands would fold to a bet, and better ones would call" : E > .5 ? ", and you may well have the best hand already" : many ? ". A bluff would have to get past everybody" : ""}.`]; const try2 = flop && q.lead && S.foes.length === 2 && S.g & 64, may = !payer && (!many && g1 > -.07 || try2); be = [may ? "ok" : "mistake", `${often}${try2 ? "With two high cards a small bet is worth a try, but both of them have to fold." : pair || E > .5 ? thin : many ? `${S.foes.length === 2 ? "Both of them" : "All " + S.foes.length} have to fold, and that happens too rarely.` : may ? `A small bluff can work: they would fold about ${per(f1.folds)} of the time. But when they call, you ${odds(f1.won, "only")}, and a check is safer.` : payer ? `${who} calls with almost any pair, so a bluff is a bad plan.` : `They would fold only about ${per(f1.folds)} of the time.`}`]; }
    }
    const tl = heard(T, me, S, known, "bet"); if (tl && (c < 2 || B.image(T, me).doubt > 0)) be[1] += " " + tl; // what they have seen of you changes how often they fold
    out.call = good(ch[0], hold + ch[1]); out.raise = good(be[0], hold + be[1], be[2]); out.fold = good("mistake", hold + "Nobody has bet, so checking is free. Never fold for free."); out.wet = wet; return out;
  }
  /* somebody bet */
  const N = needed(T, me, L.call), all = L.call >= s.stack || !S.foes.some(j => T.seats[j].stack > 0), behind = Math.max(0, Math.min(s.stack - L.call, Math.max(0, ...S.foes.map(j => T.seats[j].stack)))), deep = Math.min(3, behind / (pot + L.call)), foe = T.log.reduce((a, e) => e.s === T.street && (e.a === "bet" || e.a === "raise") ? e : a, null), bettor = T.seats[foe.i].name, raised = q.agg > 1;
  const again = [1, 2, 3].filter(x => x < T.street && T.log.some((e, k) => e.s === x && e.i === foe.i && (e.a === "bet" || e.a === "raise") && T.log.slice(k).some(y => y.s === x && y.i === me && y.a === "call"))).length, shy = S.R.find((r, k) => S.foes[k] === foe.i).ks.length > 1, cold = raised && many && !T.seats[me].in; if (again && shy && c === 2) E *= .58;
  const bonus = river || all ? 0 : c === 1 ? .035 * deep + .01 : dr === 1 ? .02 * deep : c === 4 ? .05 : 0, keep = river || all ? 1 : c === 4 ? 1 : q.last ? [.8, .96, .93, .98][c] : [.68, .9, .84, .94][c], real = E * keep + bonus, m = real - N.need - (cold && c < 4 ? .05 : 0); out.need = N.need; out.E = E; out.topic = c === 1 || dr === 2 ? "draw" : river ? "river" : many ? "crowd" : "face";
  const count = `${bettor} ${raised ? "raised" : "bet"}, so you need ${price(N.chip)} to call${N.prize ? `, or rather ${per(N.need)} this close to the prizes` : ""}. ${again && shy && c === 2 ? "A second bet from somebody you do not know mostly means a real hand. " : ""}You ${odds(E)} against ${who === bettor ? "what " + bettor + " can have" : who}. `, style = known && B.STYLES[T.seats[foe.i].style] ? { station: raised || q.big === 2 ? `${bettor} rarely does this without a very strong hand. ` : "", rock: `${bettor} bets like this mostly with a very strong hand. `, lag: `${bettor} bets with all kinds of hands. `, tag: "" }[T.seats[foe.i].style] : "";
  let up = null; if (L.raise) { const to = Tb.fit(T, Math.max(L.min, B.nice(T.bet + (pot + L.call) * .75, T))), b0 = to > s.in + s.stack * .6 ? L.max : to; up = { to: b0, ...pushed(T, me, S, b0 - s.in, (b0 - T.bet) / (pot + T.bet - s.in), true) }; out.target = b0; }
  const callEv = real * (pot + L.call) - L.call, rg = up ? (up.ev - Math.max(0, callEv)) / pot : -9; let fo, ca, ra;
  // the words name the reason when the numbers alone say something else: more bets can follow, or a draw wins more when it hits
  const more = !river && !all, late = more && c === 1 ? " You can also win more when you hit." : "", under = more && c === 1 && E < N.need - .01, fine = more && E > N.need + .08, far = E < N.need * .6, soon = `more bets can follow, and ${c === 0 && !pair ? "without a pair of your own you could rarely pay them" : "then this hand gets too expensive"}`;
  if (m >= .035) {
    const bad = m > .09 || c >= 3 && m > .05; ca = ["best", under ? "That is a little under the price. But when you hit, they may pay you more on the later streets, so a call is good." : `${c === 1 ? "The price is right for your draw." : "You win often enough, so a call is right."}${late}`];
    fo = [bad ? "mistake" : "ok", bad ? "Folding gives up a hand that wins often enough at this price." : under ? "The price is a little too high for the draw alone, so a careful fold costs little." : fine ? "More bets can follow, so a careful fold costs little." : "It is fairly close, so a fold costs little."];
  } else if (m >= 0) {
    ca = ["best", under ? "That is a little under the price. But when you hit, they may pay you more, so a call is just good enough." : fine ? "Good enough for a call now. Be ready to fold to the next bet." : `Close, but the price is just good enough.${late}`]; fo = ["ok", under ? "The price is a little too high for the draw alone, so folding is fine too." : fine ? "More bets can follow, so folding is fine too." : "Very close, so folding is fine too."];
  } else if (m >= -.03 && !far) {
    fo = ["best", under ? "The price is a little too high, even for a draw that wins more when it hits. Let it go." : fine ? `The price looks good, but ${soon}. Let it go.` : `Close, but let it go. ${more ? "You will often face another bet." : "You win a little too rarely for this price."}`]; ca = ["ok", under ? "When you hit, they may pay you more, so a call is not far off. A fold is a little safer." : fine ? "The price is fine, but you will often have to fold to the next bet." : more && E > N.need ? "It is just enough for this bet. But more bets can follow, so a fold is a little safer." : "Very close. A call is not wrong, a fold is a little safer."];
  } else {
    const near = !far && m > (c === 0 || cold ? -.03 : -.075), paper = more && E > N.need - .015 ? `That would be enough if nobody bet again. But ${soon}.` : "";
    fo = ["best", paper ? paper + (c ? "" : " Save the chips.") : c === 0 ? `${pair ? "That is not enough here." : "You have very little."} Save the chips.` : c === 1 ? "The price is too high for the cards you still need." : c >= 3 ? "One good hand is not enough against this much strength. A strong fold." : "That is too expensive for a medium hand."];
    ca = [near ? "ok" : "mistake", paper || (near ? "A call loses a little here." : c === 1 ? "Not every draw is worth every price." : "You do not win often enough to pay this.")];
  }
  if (up) {
    const paid = `When a raise is called you ${odds(up.won)}.`, much = up.to >= L.max ? "Go all-in." : `Raise to about ${say(up.to)}.`;
    // a raise as a bluff pays only when they believe your bets: after they saw you show strong hands
    const sure = (B.image(T, me) || {}).doubt <= -.3 && !many && rg > .04;
    if (c === 4) { const yes = up.won > .5 && rg > -.12; ra = [yes ? "best" : "ok", yes ? `${paid} A raise grows the pot while you are ahead.` : `${paid} ${up.won > .5 ? "But a call keeps more of the worse hands in." : "Mostly better hands would pay a raise, so a call is enough."}`, yes ? much : ""]; if (yes && ca[0] === "best") ca = ["ok", "Calling is fine, but worse hands would pay a raise."]; }
    else if (c === 3) { const lone = P.best([...s.cards, ...T.board]).score[0] === 1, yes = up.won > .56 && rg > .04 && !raised && (behind < 1.8 * (pot + L.call) || known && T.seats[foe.i].style === "station" && q.big < 2); ra = [yes ? "best" : (flop ? E > .5 : !lone && up.won > .4) && m > -.03 ? "ok" : "mistake", yes ? `${paid} Enough worse hands will pay you.` : `${paid} ${up.won > .5 ? "But many worse hands would fold, and you want them to pay." : "Better hands stay and worse ones fold."}`, yes ? much : ""]; if (yes && ca[0] === "best") ca = ["ok", "Calling is fine, but a raise earns a bit more here."]; }
    else if (c === 1) ra = [sure ? "best" : rg > -.12 && !many ? "ok" : "mistake", sure ? `An aggressive play that pays here: ${bettor} would fold about ${per(up.folds)} of the time, and you can still hit when called.` : rg > -.12 && !many ? "An aggressive play: they may fold, and you can still hit. A call costs less when they do not." : `They will rarely fold, and ${up.won < .495 ? `when a raise is called you ${odds(up.won, "only")}` : "a call keeps the pot small until you hit"}.`, sure ? much : ""];
    else if (sure && E < .45) ra = ["best", `A raise as a bluff works here: ${bettor} would fold about ${per(up.folds)} of the time, and that is often enough to win chips with it.`, much]; // the count says the bluff pays
    else ra = ["mistake", c === 2 || pair ? "Worse hands fold and better hands stay. A raise turns your hand into a bluff." : "That is a pure bluff into someone who has already shown strength."];
    if (ra[0] === "best" && c < 3) { const but = ` But a raise wins more here: ${bettor} would fold about ${per(up.folds)} of the time.`; if (ca[0] === "best") ca = ["ok", ca[1] + but]; if (fo[0] === "best") fo = ["ok", fo[1] + but]; const tl = heard(T, me, S, known, "bet"); if (tl) ra[1] += " " + tl; }
  }
  // with nothing left to raise, a call is the strongest move there is
  if (!L.raise && c === 4 && ca[0] === "ok") ca[0] = "best";
  out.fold = good(fo[0], hold + count + style + fo[1]); out.call = good(ca[0], hold + count + style + ca[1]); if (up) out.raise = good(ra[0], hold + count + style + ra[1], ra[2]); return out;
}

/* ---------- advice and grades ---------- */
// every move with its grade, and the one the coach would make: { best: { a, to }, ... }
function advise(T, me, known) {
  const L = Tb.legal(T), o = T.street ? later(T, me, known) : before(T, me, known); if (!L.raise) o.raise = null;
  const list = [["raise", o.raise], ["call", o.call], ["fold", o.fold]].filter(x => x[1]), b = list.find(x => x[1].grade === "best") || list.find(x => x[1].grade === "ok") || list[list.length - 1]; if (b[1].grade === "ok") b[1].grade = "best"; o.best = { a: b[0] === "call" && L.check ? "check" : b[0], to: b[0] === "raise" ? o.target : 0, why: b[1].why + (b[1].how ? " " + b[1].how : "") }; o.free = L.check; return o;
}
// the verdict on one move. A good idea in the wrong size drops one step. The words about the size never speak against the better move: when that is a check, they begin with "If you bet"
function grade(T, me, a, to, known) {
  const o = advise(T, me, known), x = o[a === "check" ? "call" : a === "bet" ? "raise" : a] || o.call, r = { grade: x.grade, why: x.why, topic: o.topic, best: o.best, cls: o.cls, E: o.E, need: o.need }, bb = T.bb, L = Tb.legal(T); if (a !== "raise" && a !== "bet" || r.grade === "mistake" || o.even) return r; // when the move itself is wrong, no size makes it right
  const t = o.target, all = to >= L.max, tall = t >= L.max, down = (why, two) => { if (r.grade === "best") r.grade = two ? "mistake" : "ok"; else if (r.grade === "ok") r.grade = two == null ? "ok" : "mistake"; r.why = `${r.why} ${why}`; }, say = n => chips(Math.round(n), bb), same = o.best.a === "raise", sum = tall ? "all-in" : `about ${say(t)}`, about = w => ` ${same ? sum[0].toUpperCase() + sum.slice(1) : `If you ${L.bet ? "bet" : "raise"}, ${sum}`} ${w}.`;
  if (!T.street) {
    const base = Tb.story(T).raises, deep = o.q.eff > (base ? 30 : 13), huge = base < 2 && o.q.eff > (base ? 45 : 17); if (all && !tall && deep) { down(`${same ? "But" : "And"} all-in with ${Math.round(o.q.eff)} big blinds is ${huge ? "far too much" : "more than you need"}: worse hands fold and mostly better ones call.${about("does the job")}`, huge); r.size = true; }
    else if (!all && !tall && to > t * (base ? 1.6 : 1.7)) { down(`${same ? "But" : "And"} ${say(to)} is more than you need.${about("does the same for less")}`, to > t * 2.2); r.size = true; }
    else if (!tall && to < t * .7 && base + (o.q.limp ? 1 : 0) > 0) { down(`${same ? "But" : "And"} a raise to only ${say(to)} gives everybody a good price.${about("works better")}`, to < t * .4); r.size = true; }
    else if (tall && !all && o.push) { down(same ? "All-in works better: after a small raise you have too few chips left to fold, and too few to make anybody else fold." : "And a small raise makes nobody fold."); r.size = true; } return r;
  }
  const c = o.c, short = (L.max - T.bet) / Math.max(1, o.pot + L.call) <= 1.3 && c !== 0 && c !== 2;
  if (!L.call && o.sizes) { // the sizes of the lessons, by group: up to the first number is fine, above the second it is a mistake
    const f = to / o.pot, S = scene(T, me, known), x = pushed(T, me, S, to - T.seats[me].in, f, false), top = Math.max(...o.sizes.map(y => y.ev)), [a1, a2] = [[.52, .85], [.85, 1.15], [.55, .85], [.87, 1.1], [1.15, 1.6]].map((y, k) => k === c && o.lim || y)[c].map(y => c > 2 && x.ev >= top - .02 * o.pot ? y * 1.2 : y);
    if (all && (short || tall)) return r; r.size = true;
    if (f > a1 && to > t) down(c > 2 ? `${same ? "But" : "And"} ${say(to)} is too much: mostly better hands call that.${about("is enough")}` : `${same ? "But" : "And"} ${say(to)} risks too much${c === 1 && o.E < .5 ? " with a draw" : ""}.${about("is enough")}`, f > a2);
    else if (c > 2 && f < (o.wet ? S.foes.length > 1 ? .36 : .28 : .2) && to < t) down(`${T.street === 3 ? `Worse hands would pay more than ${say(to)}.` : `${same ? "But" : "And"} ${say(to)} lets every draw stay cheaply.`}${about("works better")}`, f < .2 && o.wet); else if (c < 2 && f < .2) down(`${same ? "But" : "And"} a bet of only ${say(to)} makes nobody fold.`, false); else r.size = false; return r;
  }
  const by = (to - T.bet) / Math.max(1, o.pot + L.call); if (all && (short || tall)) return r;
  if (by > 1.15 && to > t) { r.size = true; down(`${same ? "But" : "And"} ${say(to)} is much more than it needs to be.${about("does the job")}`, by > 1.7); }
  else if (r.grade === "best" && !all && to < T.bet * 2.5 && by < .4) { r.size = true; down(`But a raise to only ${say(to)} gives everybody a good price.${about("works better")}`); } return r;
}
/* ---------- a move and what the coach thinks of it, as the tables keep it ---------- */
// a, to: the move, n: the chips of a call, g: its grade, why: the reason, t: the subject, b, bt: the move that the coach likes best and its size, bx: that is all-in, s: the street
function judge(T, me, a, to, known) {
  const L = Tb.legal(T) || {}, g = grade(T, me, a, to, known), b = g.best, act = x => x === "raise" && L.bet ? "bet" : x;
  return { a: act(a), to: a === "raise" ? to : 0, n: a === "call" ? L.call : 0, g: g.grade, why: g.why, t: g.topic, b: act(b.a), bt: b.to, bx: b.to && b.to >= L.max ? 1 : 0, s: T.street };
}
// what somebody did
const did = (m, bb) => ({ fold: "folded", check: "checked", call: `called${m.n ? " " + chips(m.n, bb) : ""}` })[m.a] || `${m.a === "bet" ? "bet" : "raised to"} ${chips(m.to, bb)}`;
// what the coach would have done, when that is another move. Another size of the same move is in the reason already
const better = (m, bb) => m.g === "best" || !m.b || m.b === m.a ? "" : ` The coach would ${!m.bt ? m.b : m.bx ? "go all-in" : `${m.b === "bet" ? "bet" : "raise to"} ${chips(m.bt, bb)}`}.`;
const Coach = { heard, reputation, TOPICS, judge, did, better, weak, advise, grade, scene, range, kinds, icm, needed, describe, plus, chips };
if (node) module.exports = Coach; else root.Coach = Coach;
})(typeof self !== "undefined" ? self : this);
