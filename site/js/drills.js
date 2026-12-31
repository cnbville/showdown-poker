/* Training drills. A drill makes questions; run() plays a round of them and shows the score. */
(function () {
"use strict";
const P = window.Poker, { $, $$, esc, md, pct, num, plural, capital, cards, slots, hand, felt, icon, say, nameAnswers, toQuestion, toReasons } = window.UI;
const pickFrom = (a, r) => a[Math.floor(r() * a.length)];
const shuffled = (a, r) => P.shuffle(a.slice(), r);

// four numbers with the right one in a random place: wrong ones come from below and above it
function around(right, below, above, r) {
  const lo = shuffled([...new Set(below)].filter(x => x > 0 && x < right), r), hi = shuffled([...new Set(above)].filter(x => x > right), r);
  const n = Math.min(lo.length, Math.max(3 - hi.length, Math.floor(r() * 4))), L = [...lo.slice(0, n), right, ...hi.slice(0, 3 - n)].sort((a, b) => a - b);
  return { list: L, at: L.indexOf(right) };
}

// why a hand is raised or folded when everybody before you has folded
function openWhy(code, pos) {
  const seats = P.seatsFor(code), yes = P.RFI[pos].has(code);
  return `**${code}** ${seats.length === 5 ? "is opened from every seat." : seats.length ? `is opened from ${P.seatList(seats, "and")}.` : "is not opened from any seat."} ${yes ? "" : !seats.length ? "It wins too rarely to pay its way." : pos === "SB" ? "From the small blind you act first on every later street, so weaker hands lose more." : "From here too many players are still to act."}`.trim();
}
// two cards for a starting hand such as "A9o", in any suits that fit
function handFor(code, r) { const s = shuffled("shdc".split(""), r); return [code[0] + s[0], code[1] + (code[2] === "s" ? s[0] : s[1])]; }
const strip = pos => `<div class="seatstrip">${["UTG", "HJ", "CO", "BTN", "SB", "BB"].map(s => `<span class="${s === pos ? "me" : ""}">${s}</span>`).join("")}</div>`;
// raise or fold as a question. key: the hand counts for your charts
function openQ(pos, h, key) {
  const code = P.codeOf(h), yes = P.RFI[pos].has(code);
  return { q: `You are ${P.AT[pos]}${pos === "UTG" ? ", first to act" : " and everybody before you has folded"}. Raise or fold?`, art: `${strip(pos)}${felt({ hero: h, fresh: true, made: `<b>${esc(capital(P.codeWords(code)))}</b>` })}`, options: ["Raise", "Fold"], answer: yes ? 0 : 1, why: openWhy(code, pos), cell: key || "", after: key ? () => `<p class="note">${["", "This hand comes back soon.", "Right once more in a row, and it is solid in your charts.", "This hand is solid in your charts now."][window.MyCharts.level(key)]}</p>` : "" };
}

/* ---------- question makers: each returns {q, art, options, answer, why, artAfter} ---------- */
const make = {
  ranks: r => window.Ranks.question(r),
  winner(r) {
    for (;;) {
      const d = P.newDeck(r), board = d.slice(0, 5), pl = [{ name: "Player A", cards: d.slice(5, 7) }, { name: "Player B", cards: d.slice(7, 9) }], s = P.showdown(board, pl), [A, B] = s.res;
      if (A.score[0] === 0 && B.score[0] === 0 && r() < .85) continue; if (s.winners.length > 1 && r() < .5) continue;
      const answer = s.winners.length > 1 ? 1 : s.winners[0] ? 2 : 0, art = on => `<div class="rowlab"><span class="st-label">Shared cards</span>${hand(board, { fresh: !on })}</div><div class="players">${pl.map((p, i) => `<div class="player ${on && s.winners.includes(i) ? "win" : ""}"><span class="st-label">${p.name}</span>${hand(p.cards, { fresh: !on, hl: on ? s.res[i].cards : null })}${on ? `<span class="made"><b>${s.res[i].name}</b></span>` : ""}</div>`).join("")}</div>`;
      return { q: "Who wins the pot?", art: art(false), artAfter: art(true), options: ["Player A", "Split pot", "Player B"], answer, cols: 3, why: answer === 1 ? `Both best hands are worth the same (${P.said(A.name)}), so the pot is split.` : `${pl[answer ? 1 : 0].name} wins. ${answer ? P.explain(B, A) : P.explain(A, B)}` };
    }
  },
  name(r) {
    const want = pickFrom([0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7], r); let d, b;
    for (let t = 0; t < 30000; t++) { d = P.newDeck(r); if (P.evaluate(d.slice(0, 7))[0] === want) break; }
    b = P.best(d.slice(0, 7)); const c = b.score[0], near = shuffled([c - 2, c - 1, c + 1, c + 2, c + 3, c - 3].filter(x => x >= 0 && x <= 8), r).slice(0, 3), opts = [c, ...near].sort((x, y) => x - y);
    const art = hl => felt({ board: d.slice(2, 7), slots: 5, hero: d.slice(0, 2), hl, fresh: !hl });
    return { q: "What is your best hand?", art: art(null), artAfter: art(b.cards), options: opts.map(x => P.CATS[x]), answer: opts.indexOf(c), why: `Your best five make **${P.said(b.name)}**. The bright cards are the ones that play.` };
  },
  outs(r) {
    for (;;) {
      const d = P.newDeck(r), n = r() < .6 ? 3 : 4, h = d.slice(0, 2), bd = d.slice(2, 2 + n), now = P.evaluate([...h, ...bd])[0]; let target = 0;
      const dr = P.drawOf(h, bd);
      if (dr && now <= 1) target = dr === "flush draw" ? 5 : 4; else if (now === 3 && P.boardCat(bd) === 0) target = 6; else if (now === 2 && P.boardCat(bd) === 0) target = 6; else continue;
      if (dr === "flush draw" && P.boardCat(bd) > 0) continue;
      const o = P.outs(h, bd, target); if (!o.length || o.length > 21) continue;
      const k = o.length, { list: L, at } = around(k, [k - 6, k - 4, k - 2, k - 1, k - 3], [k + 1, k + 2, k + 3, k + 4, k + 6], r), left = 5 - n, cat = P.CATS[target];
      return { q: `How many cards give you ${P.article(cat)} or better on the next card?`, art: felt({ board: bd, slots: 5, hero: h, fresh: true, made: `Now: <b>${esc(P.best([...h, ...bd]).name.toLowerCase())}</b>` }), options: L.map(x => plural(x, "out")), answer: at, after: `<div class="hand tight outs">${cards(o, { size: "sm" })}</div>`, why: `There are **${k}**. That is ${pct(P.hitChance(k, 1, 52 - 2 - n), 1)} on the next card${left === 2 ? ` and ${pct(P.hitChance(k, 2), 1)} by the river` : ""}. Quick rule: ${k} × 2 = ${k * 2}% per card.` };
    }
  },
  odds(r) {
    const pot = pickFrom([6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30], r), f = pickFrom([1 / 3, .5, .5, 2 / 3, .75, 1, 1.5], r), bet = Math.max(1, Math.round(pot * f)), need = bet / (pot + 2 * bet);
    if (r() < .5) { const n = Math.round(need * 100), { list: L, at } = around(n, [n - 5, n - 10, n - 15].filter(x => x > 3), [Math.round(bet / (pot + bet) * 100), n + 6, n + 21].filter(x => x - n > 4), r);
      return { q: `The pot is ${pot}bb. Your opponent bets ${bet}bb. How often must you win to break even on a call?`, art: chips(pot, bet), options: L.map(x => x + "%"), answer: at, why: `You pay ${bet}bb and the pot becomes ${pot} + ${bet} + ${bet} = ${pot + 2 * bet}bb. ${bet} / ${pot + 2 * bet} = **${pct(need, 1)}**.` }; }
    const D = [["an open-ended straight draw", 8], ["a flush draw", 9], ["a gutshot", 4], ["a flush draw and a gutshot", 12], ["a flush draw and an open-ended straight draw", 15]], want = r() < .5, ok = D.filter(x => Math.abs(x[1] / 46 - need) > .035 && x[1] / 46 > need === want); if (!ok.length) return make.odds(r); const [nm, k] = pickFrom(ok, r), hit = k / 46, call = hit > need;
    return { q: `On the turn the pot is ${pot}bb and your opponent bets ${bet}bb, all in. You have ${nm} (${k} outs). Call or fold?`, art: chips(pot, bet), options: ["Call", "Fold"], answer: call ? 0 : 1, why: `You hit ${k} of 46 unseen cards, **${pct(hit, 1)}**. The call needs ${bet} / ${pot + 2 * bet} = **${pct(need, 1)}**. ${call ? "You win often enough, so call." : "You miss too often for this price, so fold."} With your opponent all in, there is nothing more to win later.` };
  },
  preflop(r) {
    const pos = pickFrom(["UTG", "HJ", "CO", "BTN", "SB"], r), wantIn = r() < .5; let h, code;
    for (;;) { const d = P.newDeck(r); h = d.slice(0, 2); code = P.codeOf(h); const inn = P.RFI[pos].has(code); if (inn !== wantIn) continue; if (!inn && !P.RFI.BTN.has(code) && r() < .7) continue; break; }
    return openQ(pos, h);
  },
  omaha(r) {
    const [h, bd] = window.GameTools.omahaDeal(r), x = window.Others.omaha(h, bd), any = P.best([...h, ...bd]).score[0], c = x.score[0], other = shuffled([c - 2, c - 1, c + 1, c + 2, c + 3, c - 3].filter(k => k >= 0 && k < 8 && k !== any), r), opts = [c, ...(any === c ? [] : [any]), ...other].slice(0, 4).sort((a, b) => a - b), art = hl => felt({ board: bd, slots: 5, hero: h, hl, fresh: !hl });
    return { q: "This is Omaha. What is your best hand?", art: art(null), artAfter: art(x.cards), options: opts.map(k => P.CATS[k]), answer: opts.indexOf(c), why: `Two of yours and three shared cards make **${P.said(x.name)}**. ${window.GameTools.trap(h, bd)}`.trim() };
  },
  texture(r) { const f = window.Widgets.Texture.deal(r), k = P.texture(f).kind; return { q: "What kind of flop is this?", art: `<div class="felt"><div class="hand big">${cards(f, { size: "lg", fresh: true })}</div></div>`, options: ["Dry", "Wet", "Paired"], answer: ["dry", "wet", "paired"].indexOf(k), cols: 3, why: window.Widgets.Texture.why(f) }; },
  nuts(r) {
    for (;;) {
      const d = P.newDeck(r), bd = d.slice(0, 5), rest = d.slice(5); let top = null, who = null; const seen = new Map();
      for (const c of P.combos(rest, 2)) { const s = P.evaluate([...c, ...bd]), nm = P.handName(s); if (!seen.has(nm)) seen.set(nm, s); if (!top || P.cmp(s, top) > 0) { top = s; who = c; } }
      if (P.cmp(P.evaluate(bd), top) === 0) continue; const nm = P.handName(top), byCat = {}; [...seen].sort((a, b) => P.cmp(b[1], a[1])).forEach(([n, s]) => { if (n !== nm && !byCat[s[0]]) byCat[s[0]] = n; });
      const alt = Object.keys(byCat).map(Number).sort((a, b) => b - a).slice(0, 3).map(k => byCat[k]); if (alt.length < 3) continue; const L = shuffled([nm, ...alt], r);
      return { q: "What is the best hand anyone could have here?", art: `<div class="felt"><div class="hand">${cards(bd, { fresh: true })}</div></div>`, options: L, answer: L.indexOf(nm), after: `<div class="hand tight">${cards(who, { size: "sm" })}</div>`, why: `With these two cards a player would have **${P.said(nm)}**. The best possible hand is called **the nuts**.` };
    }
  }
};
const chips = (pot, bet) => `<div class="felt"><div class="potrow"><span><small>Pot</small><b>${pot}bb</b></span><span><small>Bet</small><b>${bet}bb</b></span></div></div>`;

// "from" is the lesson that teaches what a drill asks
const LIST = [
  { id: "spots", title: "Decisions", sub: "Real situations from the courses. Every choice is graded.", art: ["Ad", "Kd"], color: "#a71930", n: 8, from: "start-first-hands" },
  { id: "table", title: "Practice table", sub: "A match of 20 hands against one opponent, with a coach beside you.", art: ["As", "Qs"], color: "#0e6b45", from: "start-first-hands" },
  { id: "ranks", title: "The ten hands", sub: "Name five cards, and find the stronger of two hands.", art: ["Kd", "Qd", "Jd"], color: "#1f4fbf", n: 10, from: "start-ten-hands" },
  { id: "review", title: "Review mistakes", sub: "Questions you missed come back until they stick.", art: ["Kc", "Ks"], color: "#5b2a86", n: 10 },
  { id: "preflop", title: "Raise or fold", sub: "Your seat, your two cards, one decision.", art: ["Kh", "Jh"], color: "#b45309", n: 10, from: "pre-late-seats" },
  { id: "replies", title: "After a raise", sub: "Raise, call or fold, by seat, by person and by chips.", art: ["Ac", "Jd"], color: "#1f4fbf", n: 10, from: "pre-facing-a-raise" },
  { id: "outs", title: "Count your outs", sub: "How many cards save you?", art: ["9c", "8c"], color: "#0f766e", n: 10, from: "odds-outs" },
  { id: "odds", title: "Pot odds", sub: "Is the price right to call?", art: ["Th", "9h"], color: "#5b2a86", n: 10, from: "odds-pot-odds" },
  { id: "winner", title: "Who wins?", sub: "Two hands, one board.", art: ["Qh", "Qs"], color: "#7a1f5c", n: 10, from: "start-kickers" },
  { id: "name", title: "Name your hand", sub: "Seven cards. What have you got?", art: ["7d", "7c"], color: "#8a6a12", n: 10, from: "start-how-you-win" },
  { id: "nuts", title: "Spot the nuts", sub: "The best hand possible on this board.", art: ["Ac", "5c"], color: "#3f4b63", n: 10, from: "post-board-texture" },
  { id: "texture", title: "Read the flop", sub: "Dry, wet or paired?", art: ["Jd", "Td"], color: "#155e75", n: 10, from: "post-board-texture" },
  { id: "omaha", title: "Omaha hands", sub: "Four cards, and you must use two of them.", art: ["Ah", "Kh", "Qd"], color: "#0e6b45", n: 10, from: "og-omaha" }
];
const spots = () => window.School.courses.flatMap(c => (c.spots || []).map(s => ({ ...s, course: c.id })));

// the keyboard goes on at the first answer
const first = root => { const f = $("[data-i]", root); if (f) f.focus({ preventScroll: true }); };
// ask one generated question
function ask(el, id, q, o) {
  el.classList.add("st-glass", "st-panel", "drill");
  el.innerHTML = `${o.head}<div class="art">${q.art || ""}</div><p class="q">${md(q.q)}</p><div class="opts ${q.cols === 3 ? "three" : q.options.length === 2 ? "two" : ""}">${q.options.map((x, i) => `<button type="button" class="st-btn glass" data-i="${i}">${esc(x)}</button>`).join("")}</div><div class="after" aria-live="polite"></div>`; nameAnswers(el);
  $$("[data-i]", el).forEach(b => b.onclick = () => {
    const i = +b.dataset.i, ok = i === q.answer; $$("[data-i]", el).forEach(x => { x.disabled = true; x.classList.add(+x.dataset.i === q.answer ? "right" : x === b ? "wrong" : "rest"); });
    if (q.artAfter) $(".art", el).innerHTML = q.artAfter; if (!o.replay) { if (q.cell) window.Store.square(q.cell, ok); window.Store.answer(id, ok); } o.done(ok);
    $(".after", el).innerHTML = `<div class="feedback"><p><b>${ok ? "Right." : "Not this time."}</b> ${md(q.why)}</p>${typeof q.after === "function" ? q.after(ok) : q.after || ""}</div><div class="st-actions"><button type="button" class="st-btn primary" data-next>${o.nextLabel}</button></div>`;
    const n = $("[data-next]", el); n.onclick = o.next; n.focus({ preventScroll: true }); toReasons(el);
  });
}
// items: functions (el, opts) that show one question and report done(points 0..1). so far: { marks, mark } to pick up a round that was left
function round(root, title, items, finish, soFar) {
  const marks = soFar ? soFar.marks : [], inside = root.contains(document.activeElement); let i = marks.length; if (i >= items.length) return finish(marks);
  root.innerHTML = `<div class="stack round"><div class="roundbar"><span class="marks" role="img"></span><span class="count"></span></div><div class="slot"></div></div>`;
  const bar = () => { const m = $(".marks", root); m.innerHTML = items.map((_, k) => `<i class="${k < marks.length ? (marks[k] === 1 ? "y" : marks[k] ? "h" : "n") : k === i ? "on" : ""}"></i>`).join(""); m.setAttribute("aria-label", `Question ${i + 1} of ${items.length}`); $(".count", root).textContent = `${Math.min(i + 1, items.length)} / ${items.length}`; };
  const step = () => { bar(); const s = $(".slot", root); s.className = "slot"; s.innerHTML = ""; const box = document.createElement("section"); s.append(box); items[i](box, { head: "", nextLabel: i + 1 < items.length ? "Next" : "See your score", done: p => { marks.push(p === true ? 1 : p === false ? 0 : p); if (soFar) soFar.mark(marks[marks.length - 1]); bar(); }, next: () => { i++; if (i < items.length) { step(); first(root); toQuestion(root); } else finish(marks); } }); };
  step(); if (inside) first(root);
}
const result = (root, o) => {
  root.innerHTML = `<div class="st-moment inline"><div class="st-reveal"><span class="st-kicker">${esc(o.kicker)}</span><span class="st-outline net">${o.score}</span><span class="st-reveal-sub">${esc(o.sub)}</span>${o.line ? `<div class="st-verdict"><span>${md(o.line)}</span></div>` : ""}${o.list && o.list.length ? `<ul class="again">${o.list.map(x => `<li>${md(x)}</li>`).join("")}</ul>` : ""}<div class="st-actions">${o.actions.map((a, i) => `<button type="button" class="st-btn ${i ? "glass" : "primary"}" data-a="${i}">${esc(a[0])}</button>`).join("")}</div>${window.Plan.line()}</div></div>`;
  $$("[data-a]", root).forEach(b => b.onclick = e => { o.actions[+b.dataset.a][1](e); if (root.isConnected) toQuestion(root); }); $("[data-a]", root).focus({ preventScroll: true }); root.scrollIntoView({ block: "start" });
  say([o.kicker, String(o.score).replace("/", " out of "), o.sub, o.line, ...(o.list || [])].filter(Boolean).map(t => /[.?!]$/.test(t) ? t : t + ".").join(" "));
};
const genItem = (id, r) => (el, o) => ask(el, id, make[id](r), o);
const spotItem = s => (el, o) => window.Lesson.spot(el, s, { ...o, head: " ", done: g => { if (!o.replay) window.Store.answer("spots", g === "best", g === "best" ? 5 : g === "ok" ? 2 : 0); o.done(g === "best" ? 1 : g === "ok" ? .5 : 0); } });
const quizItem = (q, after) => (el, o) => window.Lesson.quiz(el, q, { head: " ", nextLabel: o.nextLabel, next: o.next, done: ok => { after(ok); o.done(ok); } });
const keyed = l => l.check.map((q, i) => ({ q, key: l.id + ":" + i }));
// every graded decision in the school by id, including the ones inside lessons
let spotIx = null;
const spotById = id => { if (!spotIx) { spotIx = new Map(spots().map(s => [s.id, s])); window.School.courses.forEach(c => c.lessons.forEach(l => l.blocks.forEach(b => { if (b.t === "spot" && !spotIx.has(b.id)) spotIx.set(b.id, b); }))); } return spotIx.get(id); };
// a remembered mistake is "lesson:question" or "spot:id"
function missedItem(key) {
  const i = key.lastIndexOf(":"), a = key.slice(0, i), b = key.slice(i + 1), done = ok => { window.Store.reviewed(key, ok); window.Store.answer("review", ok, ok ? 4 : 0); };
  if (a === "spot") { const s = spotById(b); return s && ((el, o) => window.Lesson.spot(el, s, { ...o, head: " ", done: g => { done(g !== "mistake"); o.done(g === "best" ? 1 : g === "ok" ? .5 : 0); } })); }
  const l = window.School.courses.flatMap(c => c.lessons).find(x => x.id === a), q = l && l.check[+b]; return q && quizItem(q, done);
}
// a question that is no longer in the school does not wait for a review
window.Store.known = key => !!missedItem(key);
const total = m => m.reduce((a, b) => a + b, 0), praise = f => f >= .9 ? "Excellent. This one is becoming automatic." : f >= .7 ? "Good round. A few more and it will feel easy." : f >= .5 ? "You are getting there. Read the reasons and go again." : "This one needs practice. The matching lesson will help.";

function run(root, id, opts) {
  opts = opts || {}; const L = LIST.find(x => x.id === id);
  if (id === "table") return window.Play.draw(root);
  if (id === "replies") return window.Replies.play(root, "mixed");
  if (id === "review") {
    const items = window.Store.due().map(missedItem).filter(Boolean).slice(0, L.n), wait = window.Store.waiting();
    if (!items.length) { root.innerHTML = `<section class="st-glass st-panel round"><h2>Nothing to review today</h2><p class="note">${wait ? `${plural(wait, "question")} will come back in a few days.` : "When you miss a question in a lesson check, an exam or a decision, it waits for you here."} Get one right three times, a few days apart, and it is gone.</p><div class="st-actions"><a class="st-btn primary" href="#drill-spots">Play decisions</a></div></section>`; return; }
    return round(root, L.title, items, m => { const left = window.Store.due().map(missedItem).filter(Boolean).length; result(root, { kicker: "Review over", score: num(total(m)), sub: `out of ${m.length}`, line: left ? `${plural(left, "question")} still waiting today.` : "That is everything for today. The ones you missed come back tomorrow.", actions: [...(left ? [["Keep going", () => run(root, id, opts)]] : []), ...(opts.exam ? [["Back to the exam", () => { location.hash = "exam-" + opts.exam; }]] : []), ["All drills", () => { location.hash = "train"; }]] }); });
  }
  if (id === "spots") {
    const S = window.Store.s.spots; let all = spots().filter(s => !opts.course || s.course === opts.course); const w = s => !S[s.id] ? 0 : S[s.id].g === "mistake" ? 1 : S[s.id].g === "ok" ? 2 : 3;
    // from the courses you have reached: new ones first, then the ones you got wrong. After that, new ones from the next courses in order
    const ix = new Map(window.School.courses.map((c, i) => [c.id, i])), rank = s => ix.get(s.course) < (opts.reach || 99) ? w(s) : 2.5 + ix.get(s.course) / 100 + w(s) / 1000;
    all = shuffled(all, Math.random).sort((a, b) => rank(a) - rank(b) || a.difficulty - b.difficulty).slice(0, L.n);
    if (!all.length) { root.innerHTML = '<p class="note">No decisions here yet.</p>'; return; }
    return round(root, L.title, all.map(spotItem), m => result(root, { kicker: "Round over", score: num(total(m)), sub: `out of ${m.length}`, line: praise(total(m) / m.length), actions: [["Another round", () => run(root, id, opts)], ["All drills", () => { location.hash = "train"; }]] }));
  }
  // raise or fold: seven hands from the edge of your charts, the ones you miss first, and three others so that the answer is not always close
  if (id === "preflop") {
    const M = window.MyCharts, was = M.count().solid, items = shuffled([...M.pick(7).map(k => (el, o) => { const [pos, code] = k.split("-"); ask(el, id, openQ(pos, handFor(code, Math.random), k), o); }), ...Array.from({ length: 3 }, () => genItem(id, Math.random))], Math.random);
    return round(root, L.title, items, m => { const c = M.count(), up = c.solid - was; result(root, { kicker: "Round over", score: num(total(m)), sub: `out of ${m.length}`, line: `${up > 0 ? `**${up} more ${up === 1 ? "hand is" : "hands are"} solid now.** ` : ""}${c.solid} of the ${c.all} hands at the edge of your charts are solid.`, actions: [["Another round", () => run(root, id, opts)], ["Your charts", () => { location.hash = "my-charts"; }]] }); });
  }
  round(root, L.title, Array.from({ length: L.n }, () => genItem(id, Math.random)), m => result(root, { kicker: "Round over", score: num(total(m)), sub: `out of ${m.length}`, line: praise(total(m) / m.length), actions: [["Another round", () => run(root, id, opts)], ["All drills", () => { location.hash = "train"; }]] }));
}
// a course exam: eight questions spread over the lessons and four decisions, different each time. Without decisions it is twelve questions
function exam(root, c, finish) {
  const pool = shuffled(c.lessons, Math.random).map(l => shuffled(keyed(l), Math.random)), qs = [], sp = shuffled(c.spots || [], Math.random).slice(0, 4), items = [], many = 12 - sp.length;
  for (let k = 0; k < 6 && qs.length < many; k++) for (const p of pool) if (p[k] && qs.length < many) qs.push(p[k]);
  qs.forEach((x, i) => { items.push(quizItem(x.q, ok => { if (!ok) window.Store.missed(x.key); })); if (i % 2 && sp.length) items.push(spotItem(sp.pop())); }); sp.forEach(s => items.push(spotItem(s)));
  round(root, "Final exam", items, m => finish(total(m), m.length));
}
// find a starting course: up to three questions per course, stop at the first course with two misses
function placement(root, courses, finish) {
  let k = 0, asked = 0;
  const course = () => {
    const c = courses[k], qs = shuffled(c.lessons, Math.random).slice(0, 3).map(l => pickFrom(l.check, Math.random)); let i = 0, right = 0;
    const step = () => {
      const inside = root.contains(document.activeElement);
      root.innerHTML = `<div class="stack round"><div class="roundbar"><span class="marks" role="img" aria-label="Course ${k + 1} of ${courses.length}">${courses.map((_, x) => `<i class="${x < k ? "y" : x === k ? "on" : ""}"></i>`).join("")}</span><span class="count">Question ${asked + 1}</span></div><section></section></div>`;
      window.Lesson.quiz($("section", root), qs[i], { head: " ", nextLabel: "Next", done: ok => { asked++; if (ok) right++; }, next: () => { i++; if (i - right >= 2) return finish(k, asked); if (right >= 2) { k++; return k < courses.length ? course() : finish(courses.length, asked); } step(); toQuestion(root); } });
      if (inside) first(root);
    };
    step();
  };
  course(); toQuestion(root);
}
// Today's five asks only about what somebody has learned: behind() is the number of courses in a row that they know.
// On a given date everybody at the same point gets the same questions. The first course has no decisions yet, only hands
const MIX = [["ranks", "name", "winner", "ranks", "name"], ["winner", "name", "ranks"], ["winner", "name", "ranks"], ["preflop", "winner", "name"], ["preflop", "winner", "nuts", "texture"], ["preflop", "outs", "odds", "winner", "nuts"]];
const behind = () => { const { C, knows } = window.Page, k = C.findIndex(c => !c.lessons.every(l => knows(l.id))); return k < 0 ? C.length : k; };
const mix = n => !n && !window.Page.knows("start-kickers") ? Array(5).fill("ranks") : MIX[Math.min(n, 5)];
function daily(root) {
  const key = window.Store.dayKey(), r = P.seeded(Number(key.replace(/-/g, "")) * 7 + 3), n = behind(), early = window.School.courses.slice(0, Math.min(n, 6)).map(c => c.id), two = n ? shuffled(spots().filter(s => s.difficulty < 3 && early.includes(s.course)), r).slice(0, 2) : [], kinds = n ? shuffled(mix(n), r).slice(0, 3) : mix(0), replay = window.Store.s.daily[key] != null;
  // build every question up front so the order of answers cannot change them
  const gen = kinds.map(k => [k, make[k](r)]), q = k => (el, o) => ask(el, gen[k][0], gen[k][1], { ...o, replay }), d = k => two[k] ? [(el, o) => spotItem(two[k])(el, { ...o, replay })] : [], items = n ? [q(0), ...d(0), q(1), ...d(1), q(2)] : gen.map((g, k) => q(k));
  round(root, "Today's five", items, m => { const t = total(m), counts = window.Store.daily(key, t); result(root, { kicker: "Today's five", score: num(t), sub: `out of ${m.length}`, line: counts ? `${praise(t / m.length)} Your first score of the day counts. New questions tomorrow.` : `Your score for today stays at **${num(window.Store.s.daily[key])}**. New questions tomorrow.`, actions: [["More drills", () => { location.hash = "train"; }], ["Home", () => { location.hash = "home"; }]] }); }, replay ? null : { marks: window.Store.begun(key), mark: p => window.Store.mark(key, p) });
}
window.Drills = { LIST, make, run, round, daily, exam, placement, result, spots, spotById, openWhy, handFor, strip };
})();
