/* Practice table: a match against one opponent, and a coach who grades every move. Game logic only touches P; draw() renders it. */
(function () {
"use strict";
const P = window.Poker, { $, $$, esc, num, noun, plural, capital, felt, icon, say, toast } = window.UI;
const START = 100, OPEN = 5; // blinds are 1 and 2, so 5 is an open to 2.5 big blinds
// a match: both begin with 100 chips and keep what they win. It ends after 20 hands, or as soon as one of them has nothing left
const HANDS = 20, KEY = "showdown-duel", fresh = () => ({ n: 1, you: START, opp: START, b: [0, 0], o: 0 }); // b: bets of the opponent and the bluffs among them. o: did you decide something with their cards open?
const STREET = ["Before the flop", "Flop", "Turn", "River", "Showdown"];
let G = null, M = null; // the hand, and the match with the chips that both had before it
// How often the opponent calls and bets, by the group of the hand on the flop, the turn and the river: many calls and few bluffs, like most people at a first home game.
// The coach's words are true against this opponent. tools/test-duel.js plays every option out and compares, so run it after a change here
const CALLS = { strong: [1, 1, 1], good: [.96, .96, .96], medium: [.9, .87, .92], draw: [.9, .85, 0], weak: [.55, .46, .24] }, BETS = { strong: [.7, .75, .8], good: [.55, .5, .5], medium: [.15, .12, .12], draw: [.25, .2, 0], weak: [.08, .08, .12] };
const USUAL = "about 1 in 4"; // the share of its bets that are bluffs, over 120,000 hands
const r05 = x => Math.max(1, Math.round(x));

function log(text, who, cards, air) { G.log.push({ text, street: Math.min(G.street, 4), who: who || "", cards, air }); }
function put(who, n) { G.pot += n; if (who === "you") G.you.in += n; if (who === "opp") G.opp.in += n; }
const left = w => G.have[w] - G[w].in;
const youFirst = () => G.pos === "SB";
const allIn = () => left("you") <= 0 || left("opp") <= 0;

// have: the chips that both sit down with
function deal(rng, have) {
  have = have || { you: START, opp: START }; const d = P.newDeck(rng), pos = ["UTG", "HJ", "CO", "BTN", "SB"][Math.floor((rng || Math.random)() * (have.you > 2 && have.opp > 1 ? 5 : 4))], bb = Math.min(2, have.you, have.opp);
  G = { rng: rng || Math.random, have: { you: have.you, opp: have.opp }, d, pos, street: 0, pot: 0, board: [], facing: 0, oppChecked: false, log: [], grades: [], over: false, coach: null, hint: false, fresh: null, you: { cards: [d.pop(), d.pop()], in: 0 }, opp: { cards: [d.pop(), d.pop()], in: 0 } };
  put("opp", bb); if (pos === "SB") put("you", 1); else put("dead", 1);
  G.facing = bb - G.you.in; G.fresh = new Set([...G.you.cards, "back"]);
  log("Blinds are 1 and 2. Your opponent is the big blind, calls a lot and seldom bluffs."); log(`Everybody before you folds. You are ${P.AT[pos]}.`);
  if (pos === "UTG") G.log[1].text = "You are under the gun, so you act first.";
  return G;
}
const cap = n => Math.min(n, left("you"), left("opp"));
const betSize = () => cap(Math.max(2, r05(G.pot / 2)));
// what a raise before the flop makes it. With as little as the big blind left on one side there is nothing to raise
const openTo = () => Math.min(OPEN, G.have.you, G.have.opp);
// total to put in for a raise over the bet you face
const raiseTo = () => Math.min(G.facing * 3, left("you"), left("opp") + G.facing);
function options() {
  if (G.over) return [];
  if (G.street === 0) return [["fold", "Fold"], ["call", `Call ${G.facing}`], ...(openTo() > G.opp.in ? [["raise", `Raise to ${openTo()}`]] : [])];
  if (G.facing) { const o = [["fold", "Fold"], ["call", `Call ${G.facing}`]]; if (raiseTo() > G.facing) o.push(["raise", `Raise to ${raiseTo()}`]); return o; }
  return [["check", "Check"], ["bet", `Bet ${betSize()}`]];
}
const DEAL = { strong: "a strong hand", good: "a solid hand", medium: "a modest hand" };

function coach(a) {
  if (G.street === 0) {
    const code = P.codeOf(G.you.cards), open = P.RFI[G.pos].has(code), seats = P.seatsFor(code), prem = P.PREMIUM.has(code), from = P.FROM[G.pos];
    const sb = G.pos === "SB", near = { UTG: "HJ", HJ: "CO", CO: "BTN", SB: "BTN" }[G.pos], close = !!near && P.RFI[near].has(code), W = window.Coach.weak(G.pos, seats, { UTG: 5, HJ: 4, CO: 3, BTN: 2, SB: 1 }[G.pos], close);
    const limp = sb ? "ok" : "mistake", LIMP = "A plain call lets everyone behind you in cheaply and cannot win the blinds right away. When nobody is in before you, raise or fold.";
    const intro = `You hold ${P.codeWords(code).toLowerCase()}. `;
    // the last chips of one side are in with the blind: only the price counts, and it is a good one
    if (openTo() <= G.opp.in) { const good = open || /[AKQ]|s$/.test(code), all = left("opp") <= 0 ? "Your opponent is all-in with the blind" : "The blind is all you have left"; return a === "fold" ? { grade: good ? "ok" : "best", why: `${intro}${all}. ${good ? "At this price a hand like this can call." : "A fold costs you next to nothing."}` } : { grade: good ? "best" : "ok", why: `${intro}${all}. ${good ? "The price is good, so call and see all five cards." : "The price is good, but this is one of the weakest hands there are."}` }; }
    const T = prem ? { raise: ["best", "This is one of the best starting hands, and a raise builds the pot right away."], call: [limp, sb ? "You stay in, but a hand this good wants more chips in the pot." : LIMP], fold: ["mistake", "Folding one of the best hands in poker gives away a lot."] }
      : open ? { raise: ["best", `It is good enough to raise from ${from}. A raise can win the blinds now, or gives you the lead on the flop.`], call: [limp, sb ? "Calling keeps you in, but a raise can win the blinds right away." : LIMP], fold: [seats.length >= 4 ? "mistake" : "ok", seats.length >= 4 ? "This hand is good enough to raise from most seats." : "Folding is safe, but the hand is a small winner from this seat."] }
      : { fold: ["best", W.fold], call: ["mistake", W.call], raise: [close ? "ok" : "mistake", W.raise] };
    return { grade: T[a][0], why: intro + T[a][1] };
  }
  const c = P.classify(G.you.cards, G.board), river = G.street === 3, need = G.facing / (G.pot + G.facing);
  let cls = c.cls; const outs = c.draw && !river ? P.outs(G.you.cards, G.board, c.draw === "flush draw" ? 5 : 4).length : 0, hit = outs ? P.hitChance(outs, 1) : 0;
  if (cls === "strong" && P.boardCat(G.board) >= 2) cls = c.b.score[0] >= 4 ? "strong" : "good";
  const price = `You need ${Math.round(need * 100)}% to call.`, last = G.facing ? need < .16 : betSize() < G.pot / 5; // a bet with the last few chips of one side
  const T = G.facing ? {
    strong: { raise: ["best", "A raise grows the pot while you are ahead."], call: ["ok", "Calling is fine, but a raise wins more."], fold: ["mistake", "This hand is far too good to fold."] },
    good: { call: ["best", `${price} This hand wins often enough against one bet.`], raise: ["ok", "It can work, but mostly better hands will call you."], fold: ["mistake", "Too strong to give up to a single bet."] },
    medium: river ? { fold: ["best", "On the river, a bet usually means more than a hand like this."], call: ["ok", `${price} It is close: some of these bets are bluffs, but most of them mean more than a hand like this.`], raise: ["mistake", "Only better hands call a raise here."] } : { call: ["best", `${price} A hand like this can take one bet and see another card.`], fold: ["ok", "A careful fold, but at this price a hand like this can see another card."], raise: ["mistake", "You put more chips in when you are often behind."] },
    draw: { call: ["best", `${price} You hit on the next card about ${Math.round(hit * 100)}% of the time, and you can win more when you do.`], raise: ["ok", "An aggressive play: they may fold, and you can still hit. A call costs less when they do not."], fold: ["ok", "Safe, but you give up a good chance to improve."] },
    weak: { fold: ["best", "You have very little. Save the chips."], call: ["mistake", `${price} You will rarely win that often.`], raise: ["mistake", "That is a pure bluff into someone who has already shown strength."] }
  } : {
    strong: { bet: ["best", "Worse hands will pay you."], check: ["ok", "Checking can trap, but it usually wins a smaller pot."] },
    good: { bet: ["best", "You are usually ahead, and worse hands will pay you."], check: ["ok", `A check is safe, but it lets ${river ? "worse hands off without paying" : "draws see a free card"}.`] },
    medium: { check: ["best", river ? "A check gets you to the showdown for free." : "Keep the pot small and see what happens."], bet: ["ok", "Worse hands fold and better hands call, so a bet gains little."] },
    draw: { bet: ["best", "A bet wins in two ways: they fold now, or you hit on the next card."], check: ["ok", "A free card is fine too, but a bet can win right away."] },
    weak: { check: ["best", "Checking costs nothing."], bet: river ? ["mistake", "They call often enough that this bluff loses chips."] : ["ok", "A small bluff works sometimes, but checking is safer while you learn."] }
  };
  let t = T[cls][a];
  // then so much lies in the middle that a call is cheap for every hand, and a bluff risks next to nothing
  if (last && cls !== "strong" && cls !== "good") { if (a === "call") t = ["best", `${price} That is so little that nearly every hand should call.`]; if (a === "fold") t = [cls === "weak" ? "ok" : "mistake", `You need only ${Math.round(need * 100)}% to call. At a price this low nearly every hand should stay in.`]; if (a === "bet" && t[0] === "mistake") t = ["ok", "A bluff this small costs next to nothing, but it seldom makes anyone fold."]; }
  // with everything already in, the best raise is a call
  if (a === "call" && t[0] !== "best" && T[cls].raise && T[cls].raise[0] === "best" && raiseTo() <= G.facing) t = ["best", "There is nothing left to raise with, so call."];
  // in the same words as at the big tables: two pair that lie on the table belong to everybody, and one card may beat you
  const has = window.Oval.inWords(G.you.cards, G.board), hold = c.draw && !river && c.b.score[0] < 4 ? window.Coach.plus(has, c.draw) : has;
  const risk = P.danger(G.you.cards, G.board);
  return { grade: t[0], why: `You have ${hold}${DEAL[cls] && !hold.includes(":") ? `: ${DEAL[cls]}` : ""}. ${risk ? risk + " " : ""}${t[1]}` };
}
const topMove = () => { const o = options().map(([a]) => [a, coach(a)]); return o.find(x => x[1].grade === "best") || o[0]; };

// a move in the words of its button: "Raise to 5", "raised to 5"
const PAST = { fold: "folded", call: "called", raise: "raised", check: "checked", bet: "bet" };
function act(a) {
  if (G.over) return;
  const c = coach(a), b = topMove()[0], said = x => options().find(o => o[0] === x)[1].toLowerCase(); G.coach = { ...c, s: G.street, did: said(a).replace(/^\w+/, PAST[a]), better: c.grade === "best" || b === a ? "" : ` The coach would ${said(b)}.` }; G.grades.push(c.grade); G.hint = false; G.fresh = null;
  if (a === "fold") { log("You fold.", "you"); return end("fold"); }
  if (G.street === 0) {
    if (a === "call") { put("you", G.facing); log(`You call.`, "you"); log("Your opponent checks.", "opp"); return next(); }
    const to = openTo(); put("you", to - G.you.in); log(`You raise to ${to}${left("you") === 0 ? ", all in" : ""}.`, "you");
    const code = P.codeOf(G.opp.cards), defend = P.RFI.BTN.has(code) || G.rng() < .25;
    if (!defend) { log("Your opponent folds.", "opp"); return end("oppfold"); }
    put("opp", to - G.opp.in); log("Your opponent calls.", "opp"); return next();
  }
  if (a === "check") { log("You check.", "you"); if (youFirst() && !G.oppChecked) return oppTurn(); return next(); }
  if (a === "call") { put("you", G.facing); log(`You call ${G.facing}.`, "you"); return next(); }
  if (a === "bet") { const n = betSize(); put("you", n); log(`You bet ${n}${left("you") === 0 ? ", all in" : ""}.`, "you"); return oppAnswer(n); }
  const n = raiseTo(), more = n - G.facing; put("you", n); log(`You raise to ${n}${left("you") === 0 ? ", all in" : ""}.`, "you"); oppAnswer(more);
}
function oppAnswer(n) {
  const c = P.classify(G.opp.cards, G.board).cls, big = n > (G.pot - n) * .6; let p = CALLS[c][G.street - 1];
  if (c === "weak" && Math.max(...G.opp.cards.map(P.rv)) < 10) p *= .6; if (big && c !== "strong") p *= .75;
  if (G.rng() < p) { put("opp", n); log(`Your opponent calls ${n}.`, "opp"); return next(); }
  log("Your opponent folds.", "opp"); end("oppfold");
}
function oppTurn() {
  const c = P.classify(G.opp.cards, G.board);
  if (G.rng() < BETS[c.cls][G.street - 1]) { const n = betSize(), none = c.b.score[0] <= P.boardCat(G.board); put("opp", n); G.facing = n; log(`Your opponent bets ${n}${left("opp") === 0 ? ", all in" : ""}.`, "opp", null, !none ? "" : c.cls === "weak" ? "a bluff" : c.cls === "draw" ? "a bluff with a draw" : ""); return; }
  G.oppChecked = true; log("Your opponent checks.", "opp"); if (youFirst()) next();
}
function next() {
  G.street++; G.facing = 0; G.oppChecked = false; if (G.street === 4) return showdown();
  const add = []; for (let k = 0; k < (G.street === 1 ? 3 : 1); k++) add.push(G.d.pop());
  G.board.push(...add); G.fresh = new Set([...(G.fresh || []), ...add]); log(`${STREET[G.street]}: ${add.map(P.label).join(" ")}`, "", add);
  if (allIn()) return next(); if (!youFirst()) oppTurn();
}
function showdown() { G.street = 4; const r = P.showdown(G.board, [G.you, G.opp].map(x => ({ cards: x.cards }))); G.sd = r; log(`Showdown. You: ${P.said(r.res[0].name)}. Opponent: ${P.said(r.res[1].name)}.`); end(r.winners.length > 1 ? "split" : r.winners[0] === 0 ? "win" : "lose"); }
function end(kind) {
  G.over = true; const best = G.grades.filter(g => g === "best").length, n = G.grades.length, pts = G.grades.reduce((s, g) => s + (g === "best" ? 2 : g === "ok" ? 1 : 0), 0) / (n * 2);
  // an odd chip goes to the first one after the button. That is you only in the small blind, and then there is none
  const net = kind === "win" || kind === "oppfold" ? G.pot - G.you.in : kind === "split" ? Math.floor(G.pot / 2) - G.you.in : -G.you.in, you = G.have.you + net; let line, kick = { win: "You win the pot", lose: "Opponent wins", split: "Split pot", fold: "You folded", oppfold: "They folded" }[kind];
  if (kind === "fold") { const b = G.board.slice(), d = G.d.slice(); while (b.length < 5) b.push(d.pop()); const s = P.showdown(b, [G.you, G.opp].map(x => ({ cards: x.cards }))), w = s.winners.length > 1 ? "split the pot" : s.winners[0] === 0 ? "won" : "lost"; G.ghost = G.board.length; G.board = b; G.sd = s; line = `${G.ghost < 5 ? "The rest of the board is shown faded. " : ""}Had both of you stayed to the end, you would have ${w}: ${P.said(s.res[0].name, true)} against ${P.said(s.res[1].name)}. One result does not make a fold right or wrong.`; }
  else if (kind === "oppfold") line = "Your opponent gave up, so you win without showing your cards.";
  else if (kind === "split") line = "Both hands are worth the same, so you share the pot.";
  else line = kind === "win" ? P.explain(G.sd.res[0], G.sd.res[1]) : P.explain(G.sd.res[1], G.sd.res[0]);
  G.result = { kind, net, you, opp: G.have.you + G.have.opp + G.pot - G.you.in - G.opp.in - you, kick, line, agreed: best, n, grade: pts >= .95 ? "A" : pts >= .8 ? "B" : pts >= .6 ? "C" : "D" };
}

/* ---------- the match ---------- */
const Si = () => window.Sight, sees = () => Si().open(false, G.over); // are the opponent's cards open (sight.js)?
const whole = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi, keep = m => { try { m ? localStorage.setItem(KEY, JSON.stringify(m)) : localStorage.removeItem(KEY); } catch (e) {} };
function begun() { let x = null; try { x = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} return x && whole(x.n, 1, HANDS) && whole(x.you, 1, 1e5) && whole(x.opp, 1, 1e5) ? { n: x.n, you: x.you, opp: x.opp, b: Array.isArray(x.b) && x.b.length === 2 && x.b.every(k => whole(k, 0, 1e4)) ? x.b : [0, 0], o: x.o ? 1 : 0 } : fresh(); }
// after a hand: does the match go on? If not, G.match says who has won it: 1 you, -1 your opponent, 0 nobody
const follows = () => ({ ...M, n: M.n + 1, you: G.result.you, opp: G.result.opp });
function settle() {
  const r = G.result, last = M.n >= HANDS || !r.you || !r.opp, bets = G.log.filter(e => e.air != null); M.b = [M.b[0] + bets.length, M.b[1] + bets.filter(e => e.air).length]; if (G.peek) M.o = 1;
  G.match = last ? Math.sign(r.you - r.opp) : null; keep(last ? null : follows()); window.Store.play(r, M.o ? null : G.match, G.peek);
}
const chipsOf = n => plural(n, "chip"), WON = { 1: "You win the match", 0: "Nobody wins the match", "-1": "Your opponent wins the match" };
const verdict = () => { const r = G.result, hands = plural(M.n, "hand"); return `${!r.opp ? `Your opponent has no chips left after ${hands}` : !r.you ? `You have no chips left after ${hands}` : `After ${hands} you have ${chipsOf(r.you)} and your opponent ${r.you === r.opp ? "just as many" : r.opp}`}.${M.o ? " You decided with their cards open, so this match does not count." : ""}`; };

/* ---------- drawing ---------- */
const words_ = c => window.Oval.inWords(c, G.board), theirs = () => window.Oval.theirs(G.opp.cards, G.board);
const signed = n => (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n);
const PILL = { best: ["good", "Great move"], ok: ["gold", "Fine, there is better"], mistake: ["miss", "Think again"] };
// the next button to press gets the focus and stays on screen
const show = b => { if (b) { b.focus({ preventScroll: true }); (b.closest(".action-bar, .hand-end") || b).scrollIntoView({ block: "nearest" }); } };
// for screen readers: the verdict on a move and what happened after it
const spoken = from => [`${PILL[G.coach.grade][1]}.${G.coach.better} ${G.coach.why}`, ...G.log.slice(from).map(e => e.text), G.over ? `${G.result.kick}, ${signed(G.result.net)} ${noun(G.result.net, "chip")}. ${G.result.line}${G.match == null ? "" : ` ${WON[G.match]}. ${verdict()}`}` : "Your move."].join(" ");
function draw(root) {
  if (!M) M = begun(); if (!G) deal(null, M); const S_ = Si(), on = sees(), both = { seats: [G.you, G.opp].map(x => ({ cards: x.cards, fold: false })), board: G.board }, pc = on && !G.over ? S_.odds(both) : null, share = i => pc ? ` · ${S_.chance(pc[i])}` : ""; if (on && !G.over) G.peek = true;
  const r = G.result, end = G.over && G.match != null, sd = G.sd, showOpp = on || G.over && r.kind !== "oppfold", winCards = G.over && sd ? (r.kind === "lose" ? sd.res[1].cards : r.kind === "fold" ? null : sd.res[0].cards) : null, h = G.hint && !G.over ? topMove() : null, S = window.Store.s.play;
  const made = G.board.length >= 3 && !(G.over && r.kind === "fold") ? P.best([...G.you.cards, ...G.board]).name : G.board.length ? "" : capital(P.codeWords(P.codeOf(G.you.cards)));
  const c = G.coach, words = h ? `<span class="st-pill gold">Coach: ${h[0]}</span><p>${esc(h[1].why)}</p>` : c ? `<span class="ago"><span class="st-pill ${PILL[c.grade][0]}">${PILL[c.grade][1]}</span><small>Your last move</small></span><p><b>You ${c.did}.${c.better}</b> ${esc(c.why)}</p>` : "<p>Make a move and you will hear how it rates. Not sure? Ask for a hint first.</p>";
  // your turn again. Without this the words about your last move look like advice for the next one
  const again = h || !c || G.over ? "" : `<div><p><b>Your turn again.</b> ${c.s < G.street ? `The ${STREET[G.street].toLowerCase()} is out. ` : ""}${G.facing ? `Your opponent bets ${G.facing}. A call costs you ${G.facing}.` : "Nobody has bet, so checking is free."} Not sure? Ask for a hint first.</p></div>`;
  root.innerHTML = `<div class="play-grid duel"><div class="stack">
    <div class="st-glass st-now"><div class="st-now-who"><span class="st-mark">${G.pos}</span><div><h2>${G.over ? r.kick : "Your move"}</h2><p>${STREET[G.street]} · ${window.UI.capital(P.AT[G.pos])}</p></div></div><div class="st-timer"><span class="st-label">Pot</span><b>${G.pot}</b></div></div>
    <div class="tb-felt">${felt({ villain: showOpp ? G.opp.cards : ["back", "back"], villainName: `Opponent · ${plural(left("opp"), "chip")}${share(1)}`, villainHl: r && r.kind === "lose" ? winCards : null, board: G.board, slots: 5, hero: G.you.cards, heroName: `You · ${plural(left("you"), "chip")}${share(0)}`, hl: winCards, fresh: G.fresh, pot: `Pot ${G.pot}${G.facing && !G.over ? ` · ${G.facing} to call` : ""}`, made: made ? window.Ranks.held(`<b>${esc(made)}</b>`, [...G.you.cards, ...G.board]) : "" })}${S_.button("pt-eye", on)}</div>
    <div class="pt-dock">${G.over ? `<div class="st-moment inline hand-end"><div class="st-reveal">${end ? `<p class="he-match"><b>${WON[G.match]}</b>${verdict()}</p>` : ""}<div class="he-score"><span class="st-kicker">${r.kick}</span><span class="st-outline net">${signed(r.net)}</span><span class="st-reveal-sub">${noun(r.net, "chip")} this hand</span></div><div class="st-verdict"><b>${r.grade}</b><span>${r.n === 1 ? `The coach would have played it ${r.agreed ? "the same" : "another"} way.` : `${r.agreed} of ${r.n} moves matched the coach.`} ${esc(r.line)}${on && r.kind === "oppfold" ? ` They had ${esc(theirs())}.` : ""}</span></div><div class="st-actions"><button type="button" class="st-btn primary" data-go="new">${end ? "Start a new match" : "Deal the next hand"}</button></div></div></div>`
      : `${h ? "" : window.Tour.offer()}<div class="action-bar">${options().map(([a, l]) => `<button type="button" class="st-btn ${h && h[0] === a ? "primary" : "glass"}" data-act="${a}">${l}</button>`).join("")}<button type="button" class="st-btn glass small ask" data-go="hint" aria-pressed="${!!h}">Hint</button></div>`}<div class="verdict">${words}</div></div>
  </div><aside class="stack">
    <div class="st-glass st-panel side-coach"><h2>Coach</h2><div class="feedback plain verdicts"><div>${words}</div>${again}</div></div>
    ${on && !G.over ? `<div class="st-glass st-panel sg-panel"><h2>Their cards <small>chance to win</small></h2>${S_.rows([{ me: true, b: "You", s: capital(words_(G.you.cards)), v: S_.chance(pc[0]), p: pc[0] }, { b: "Opponent", s: capital(theirs()), v: S_.chance(pc[1]), p: pc[1] }])}<p class="explain">${S_.risk(pc[0], G.facing ? G.facing / (G.pot + G.facing) : 0)}</p><p class="note">What you decide with their cards open does not count for your score. The coach speaks as if you could not see them.</p></div>` : ""}
    <div class="st-glass st-panel"><h2>This hand</h2>${window.Oval.feed(G.log.map(e => ({ s: e.street, t: e.text.replace(/^Showdown\. /, "").replace(/\.$/, on && e.air ? `, ${e.air}.` : "."), me: e.who === "you", cards: e.cards })))}</div>
    <div class="st-glass st-panel"><h2>The match <small>hand ${M.n} of ${HANDS}</small></h2><p class="note explain">Both of you begin with ${START} chips and keep what you win. Whoever has no chips left is out. After ${HANDS} hands the one with more chips wins.</p><div class="st-tiles three"><div><b>${S.won}/${S.matches}</b><small>Matches won</small></div><div><b>${S.hands}</b><small>Hands</small></div><div><b>${S.total ? Math.round(S.best / S.total * 100) + "%" : "0%"}</b><small>Coach agrees</small></div></div>${S_.at() === "no" ? "" : `<p class="note explain">${M.b[0] ? `Bluffs of your opponent in this match: ${S_.share(M.b)} bets. Usual: ${USUAL}.` : `Your opponent has not bet in this match yet. Usually ${USUAL} of these bets is a bluff.`} A bluff here is a bet with nothing made yet.</p>`}</div>
  </aside></div>`;
  const hd = $("#pt-head"), up = (G.over ? r.you : M.you) - START; if (hd) hd.innerHTML = `Hand ${M.n} of ${HANDS}${M.n > 1 || G.over ? ` · <b class="${up < 0 ? "minus" : "plus"}">${signed(up)}<span class="hide-s"> ${noun(up, "chip")}</span></b>` : ""}`;
  // at the end of a hand the cards of both players count more than the last words of the coach
  const hear = () => { const t = $(".felt", root), d = $(".pt-dock", root), e = $(".hand-end", root); window.UI.toCoach(root, e ? [[t, d], [t, e], [e]] : [[d]]); };
  if (G.ghost != null) $$(".felt .hand:nth-of-type(2) .pc", root).slice(G.ghost).forEach(x => x.classList.add("dim"));
  $$("[data-act]", root).forEach(b => b.onclick = () => { const from = G.log.length; act(b.dataset.act); if (G.over) settle(); draw(root); show($('[data-go="new"], [data-act]', root)); hear(); say(spoken(from)); });
  const hb = $('[data-go="hint"]', root); if (hb) hb.onclick = () => { G.hint = !G.hint; draw(root); $('[data-go="hint"]', root).focus({ preventScroll: true }); if (G.hint) { hear(); const t = topMove(); say(`The coach would ${t[0]}. ${t[1].why}`); } };
  $("#pt-eye", root).onclick = () => { S_.flip(false, G.over); draw(root); $("#pt-eye", root).focus({ preventScroll: true }); toast(S_.at() === "yes" ? "Your opponent's cards are open. As long as they are, your decisions do not count, and neither does the match." : "Your opponent's cards are hidden again."); };
  const tb = $("[data-tour]", root); if (tb) tb.onclick = () => window.Tour.start(window.Tour.practice(G, root), () => { tb.closest(".tour-offer").remove(); show($("[data-act]", root)); });
  const nb = $('[data-go="new"]', root); if (nb) nb.onclick = () => { M = G.match == null ? follows() : fresh(); deal(null, M); draw(root); window.scrollTo(0, 0); show($("[data-act]", root)); say(`Hand ${M.n} of ${HANDS}. You hold ${P.codeWords(P.codeOf(G.you.cards))}. ${G.log[1].text}`); };
  const lg = $(".log", root); if (lg) lg.scrollTop = lg.scrollHeight;
}
window.Play = { draw, deal, act, options, coach, HANDS, get G() { return G; }, get M() { return M; } };
})();
