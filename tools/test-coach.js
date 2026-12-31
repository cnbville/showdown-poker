// Does the table coach say what the lessons say, do its words fit its numbers, and does its advice win? node tools/test-coach.js [lessons|words|play|moves|few|some|push|bluffs|anything|all] [hands]
const fs = require("fs"), path = require("path"), P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), C = require("../site/js/coach.js"), Told = require("../site/js/told.js");
const what = process.argv[2] || "all", N = +process.argv[3] || 6000, show = process.argv.includes("-v"); let bad = 0; const ok = (n, x, m) => { if (!x) { bad++; console.log("FAIL " + n, m == null ? "" : typeof m === "string" ? m : JSON.stringify(m)); } };
const LV = { best: 2, ok: 1, mistake: 0 };
// what the others can have seen of you in the 20 hands before this one (bots.js, remember)
const calm = k => Array.from({ length: 20 }, (_, j) => [21 + j, k(j), 6]), PAST = { "a new player": () => [], "showed good hands": () => [[38, "V"], [39, "V"], [40, "V"]], "was caught bluffing": () => [[38, "B"], [40, "B"]], "hardly raised": () => calm(() => "N"), "raised a lot": () => calm(j => j % 2 ? "R" : "N") };

/* ---------- a lesson's decision, set up at the table ---------- */
function setup(s, x) {
  if (x.w) return { t: Told.yours({ hero: s.hero, seat: s.pos, board: s.board, moves: x.m, who: x.w, stack: s.stack }).T, bb: 2 }; // the Expert courses
  const n = x.seats || 6, sng = s.format !== "cash" && !x.noante || !!x.prizes, unit = sng ? 25 : 1, bb = sng ? 50 : 2, pos = T.POS[n], seats = pos.map(p => ({ name: p === s.pos ? "You" : p, style: p === s.vs || !s.vs ? x.t || "" : "", you: p === s.pos, stack: (x.st && x.st[p] || (x.st && s.vs && p !== s.vs && p !== s.pos ? 100 : s.stack)) * bb }));
  const t = T.create({ kind: sng ? "sng" : "cash", stack: s.stack * bb, seed: 1, btn: 0, seats }); if (sng) { t.ante = bb; t.prizes = x.prizes || [100]; }
  const used = new Set([...s.hero, ...s.board]), rest = P.shuffle(P.fullDeck().filter(c => !used.has(c)), P.seeded(4)), cards = pos.map(p => p === s.pos ? s.hero : [rest.pop(), rest.pop()]), run = [...s.board]; while (run.length < 5) run.push(rest.pop()); T.deal(t, { btn: 0, cards, run });
  const go = () => { while (t.todo === "street") T.step(t); };
  for (const m of x.m.split(",").map(y => y.trim()).filter(Boolean)) {
    const [p, a] = m.split(" "); go(); let guard = 0; while (t.turn >= 0 && t.seats[t.turn].pos !== p && guard++ < 6) { T.act(t, t.street ? "check" : "fold"); go(); } if (t.turn < 0) throw new Error(s.id + ": nobody to act at " + m);
    if (a === "f") T.act(t, "fold"); else if (a === "c") T.act(t, "call"); else if (a === "k") T.act(t, "check"); else if (a === "all") T.act(t, "raise", 1e9); else T.act(t, "raise", +a.slice(1) * bb);
  }
  go(); let guard = 0; while (t.turn >= 0 && !t.seats[t.turn].you && guard++ < 6) { T.act(t, t.street && T.legal(t).check ? "check" : "fold"); go(); } if (t.turn < 0) throw new Error(s.id + ": your turn never came"); return { t, bb };
}
function lessons() {
  const X = require("./coach-spots.js"), dir = path.join(__dirname, "../content"), all = []; for (const f of fs.readdirSync(dir)) if (f.endsWith(".json") && f[0] !== "_") { const c = JSON.parse(fs.readFileSync(path.join(dir, f))); c.lessons.forEach(l => l.blocks.forEach(b => { if (b.t === "spot") all.push(b); })); all.push(...(c.spots || [])); }
  let same = 0, near = 0, opposite = 0, options = 0, agree = 0, spots = 0, left = 0; for (const s of all) {
    const x = X[s.id]; if (!x) { ok("situation written for " + s.id, false); continue; } if (x.skip) { left++; continue; } let q; try { q = setup(s, x); } catch (e) { ok(s.id, false, e.message); continue; }
    const { t, bb } = q, me = t.turn, L = T.legal(t); spots++; if (Math.abs(T.pot(t) / bb - s.pot) > .6 || Math.abs(L.call / bb - Math.min(s.toCall, L.call / bb + (s.toCall - L.call / bb))) > .6) console.log("  note", s.id, "pot", T.pot(t) / bb, "lesson", s.pot, "call", L.call / bb, "lesson", s.toCall);
    const see = !!(x.t || x.w), o = C.advise(t, me, see), rows = s.options.map(op => { const l = op.label.toLowerCase(), m = l.match(/([\d.]+)bb/); let a = /^fold/.test(l) ? "fold" : /^check/.test(l) ? "check" : /^call/.test(l) ? "call" : "raise", to = a === "raise" ? (/all-in/.test(l) || !m ? 1e9 : +m[1] * bb) : 0; if (a === "raise" && !L.raise) a = "call"; const g = C.grade(t, me, a, a === "raise" ? T.fit(t, to) : 0, see); return { l: op.label, want: op.grade, got: g.grade, why: g.why }; });
    let worst = 0; rows.forEach(r => { options++; const d = Math.abs(LV[r.want] - LV[r.got]); if (!d) same++; else if (d === 1) near++; else opposite++; worst = Math.max(worst, d); }); const right = rows.find(r => r.want === "best").got === "best"; if (right) agree++;
    if (worst === 2 || show && worst) console.log(`\n${worst === 2 ? "OPPOSITE" : "near"} ${s.id} ${s.pos} ${s.hero.join("")} | ${s.board.join(" ")} | ${s.story}\n   coach: ${o.best.a} ${o.best.to / bb || ""} win ${o.E == null ? "-" : (o.E * 100).toFixed(0) + "%"} ${o.cls || ""}\n` + rows.map(r => `   ${r.want === r.got ? " " : "*"} ${r.l}: lesson ${r.want}, coach ${r.got}${r.want === r.got ? "" : "  <" + r.why + ">"}`).join("\n"));
  }
  console.log(`\n${spots} decisions from the lessons (${left} left out): the coach's grade is the same for ${same} of ${options} options, one step apart for ${near}, opposite for ${opposite}; the lesson's best move is also the coach's in ${agree} of ${spots}`);
  ok("no opposite grades", opposite <= 2, opposite); ok("the best move agrees", agree / spots > .85, agree / spots);
}

/* ---------- a player who follows the coach ---------- */
function play() {
  for (const [kind, seed] of [["home", 11], ["mixed", 12], ["tough", 13]]) {
    const rng = P.seeded(seed), t0 = Date.now(); let net = 0, sq = 0, n = 0, moves = 0, ms = 0, t = null, slow = 0; const base = { net: 0 };
    for (let h = 0; h < N; h++) {
      if (h % 60 === 0) t = T.create({ stack: 200, seed: Math.floor(rng() * 1e9), seats: B.lineup(kind, 5, rng).concat({ name: "Coach", style: "", you: true }) }); t.seats.forEach(s => { s.stack = 200; }); T.deal(t); let any = false;
      while (!t.over) { if (t.todo) { T.step(t); continue; } if (t.turn !== 5) { const m = B.decide(t, t.turn); T.act(t, m.a, m.to); continue; } const a = performance.now(), o = C.advise(t, 5, kind !== "tough"), d = performance.now() - a; ms += d; slow = Math.max(slow, d); moves++; T.act(t, o.best.a, o.best.to); }
      const x = t.result.net[5] / 2; net += x; sq += x * x; n++;
    }
    const mean = net / n, se = Math.sqrt((sq / n - mean * mean) / n); console.log(`${kind.padEnd(6)} following the coach: ${(mean * 100).toFixed(0)}bb per 100 hands (give or take ${(se * 200).toFixed(0)}), ${n} hands, ${(ms / moves).toFixed(1)} ms per advice, slowest ${slow.toFixed(0)} ms, ${((Date.now() - t0) / 1000).toFixed(0)} s`); ok("the coach wins at the " + kind + " table", mean - se > (kind === "tough" ? -.03 : 0), mean);
  }
}

/* ---------- is a "best" move really better than a "mistake"? Every graded move is played out many times ---------- */
function moves() {
  const rng = P.seeded(21), pick = {}, sum = {}; let t0 = Date.now(), count = 0;
  while (count < N / 20) {
    const kind = ["home", "mixed", "tough"][count % 3], t = T.create({ stack: 200, seed: Math.floor(rng() * 1e9), seats: B.lineup(kind, 5, rng).concat({ name: "Coach", style: "tag", you: true }) }); T.deal(t); let k = 0;
    while (!t.over) {
      if (t.todo) { T.step(t); continue; } if (t.turn === 5 && rng() < (t.street ? .5 : .08)) {
        const o = C.advise(t, 5, true), L = T.legal(t), ev = {}; for (const [a, x] of [["fold", o.fold], ["call", o.call], ["raise", o.raise]]) { if (!x || a === "fold" && L.check) continue; ev[a] = roll(t, a, a === "raise" ? o.target : 0, rng); }
        const b = Object.entries(ev); for (const [a, v] of b) for (const [a2, v2] of b) { const g = o[a].grade, g2 = o[a2].grade; if (a !== a2 && LV[g] > LV[g2]) { const key = (t.street ? "after the flop, " : "before the flop, ") + g + " against " + g2; const s = sum[key] = sum[key] || { n: 0, d: 0, q: 0 }; const d = (v - v2) / 2; s.n++; s.d += d; s.q += d * d; } } count++; if (++k > 1) break;
      }
      const m = B.decide(t, t.turn); T.act(t, m.a, m.to);
    }
  }
  for (const [k, s] of Object.entries(sum)) { const m = s.d / s.n, se = Math.sqrt((s.q / s.n - m * m) / s.n); console.log(`${k}: ${m.toFixed(2)}bb better on average (give or take ${(2 * se).toFixed(2)}), ${s.n} pairs`); ok(k, m > -se, m); } console.log(`${count} decisions played out, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
// the average result of one move: the others get hands that fit what they did, everyone then plays by habit
function roll(T0, a, to, rng) {
  const S = C.scene(T0, 5, true), n = 60; let sum = 0; for (let k = 0; k < n; k++) {
    const t = JSON.parse(JSON.stringify(T0)), used = new Set([...t.seats[5].cards, ...t.board].map(c => T.ID[c])); S.foes.forEach((j, q) => { const R = S.R[q]; let x, tries = 0; do { const u = rng() * R.sum; let lo = 0, hi = R.w.length - 1; while (lo < hi) { const m = lo + hi >> 1; if (R.w[m] < u) lo = m + 1; else hi = m; } x = lo; } while ((used.has(R.a[x]) || used.has(R.b[x])) && ++tries < 40); used.add(R.a[x]); used.add(R.b[x]); t.seats[j].cards = [T.CARD[R.a[x]], T.CARD[R.b[x]]]; });
    const rest = P.shuffle(T.CARD.filter((_, i) => !used.has(i)), rng); t.run = [...t.board, ...rest.slice(0, 5 - t.board.length)]; t.r = Math.floor(rng() * 4294967296); T.act(t, a, to); while (!t.over) { if (t.todo) { T.step(t); continue; } const m = B.decide(t, t.turn); T.act(t, m.a, m.to); } sum += t.result.net[5];
  } return sum / n;
}
/* ---------- random stacks, some far below a blind, and random moves: the coach always has a move to recommend ---------- */
/* ---------- few chips, or only two players, and one raise in front of you: is the best move worth more than the others? The same cards for every move ---------- */
// some: 3 to 6 players with 16 to 60 big blinds, where the pot is big before anybody is all-in. A fold is not held against a call that is only playable there: such a call pays for those who play well after the flop, and here the coach plays on
function few(some) {
  const r = P.seeded(33), S = {}, names = ["station", "rock", "lag", "tag"]; let n = 0, t0 = Date.now(); const add = (k, x) => { const q = S[k] = S[k] || [0, 0, 0]; q[0]++; q[1] += x; q[2] += x * x; };
  for (let k = 0; n < N; k++) {
    const two = !some && k % 3 === 0, size = two ? 2 : 3 + k % 4, t = T.create({ stack: 30, seed: Math.floor(r() * 1e9), btn: k % size, seats: Array.from({ length: size }, (_, i) => i ? { name: "P" + i, style: names[Math.floor(r() * 4)] } : { name: "You", style: "", you: true }) }); t.seats.forEach(x => { x.stack = Math.round((two ? 13 + r() * 60 : some ? 16 + r() * 44 : 6 + r() * 9) * 2); }); T.deal(t); let g = 0;
    while (!t.over && !t.street && g++ < 40) {
      if (t.todo) { T.step(t); continue; } if (t.turn) { const m = B.decide(t, t.turn); T.act(t, m.a, m.to); continue; } const q = B.askPre(t, 0), L = T.legal(t); if (!q.raises) { if (L.check || size > 2 || r() < .5) T.act(t, L.check ? "check" : size > 2 ? "fold" : "call"); else T.act(t, "raise", T.fit(t, 5)); continue; } if (q.jam || !L.raise) break;
      const known = n % 2 === 0, o = C.advise(t, 0, known), ev = {}; for (const [a, x] of [["fold", o.fold], ["call", o.call], ["raise", o.raise]]) if (x) { const c = JSON.parse(JSON.stringify(t)); T.act(c, a, a === "raise" ? o.target : 0); let i = 0; while (!c.over && i++ < 200) { if (c.todo) { T.step(c); continue; } const m = c.turn ? B.decide(c, c.turn) : C.advise(c, 0, known).best; T.act(c, m.a, m.to); } ev[a] = c.result.net[0] / 2; }
      n++; const kind = two ? "two players" : some ? (q.eff < 30 ? "16 to 30 big blinds" : "30 to 60 big blinds") : "few chips"; for (const a in ev) for (const b in ev) { const g1 = o[a].grade, g2 = o[b].grade; if (a !== b && LV[g1] > LV[g2] && !(some && a === "fold" && b === "call" && g2 === "ok")) add(`${kind}, ${g1} against ${g2}`, ev[a] - ev[b]); } add(`${kind}, the best move against a fold`, ev[o.best.a] - ev.fold); break;
    }
  }
  for (const [k, [m, a, b]] of Object.entries(S).sort()) { const x = a / m, e = 2 * Math.sqrt((b / m - x * x) / m); console.log(`${k}: ${x.toFixed(2)}bb better on average (give or take ${e.toFixed(2)}), ${m} pairs`); ok(k, x > -e / 2, x); } console.log(`${n} raises played out, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
/* ---------- few chips and nobody is in yet: does an all-in earn what the coach says? Any stacks, any seats, any kinds of players, and everybody answers by habit ---------- */
function push() {
  const r = P.seeded(35), names = ["station", "rock", "lag", "tag"], S = {}, t0 = Date.now(), add = (k, y, x) => { const q = S[k] = S[k] || [0, 0, 0, 0]; q[0]++; q[1] += y; q[2] += x; q[3] += (y - x) ** 2; }; let n = 0;
  while (n < N) {
    const size = 2 + Math.floor(r() * 5), known = r() < .5, mind = r() < .15, unit = 25, bb = 50, t = T.create({ kind: "sng", stack: 1000, bb, sb: 25, seed: Math.floor(r() * 1e9), seats: Array.from({ length: size }, (_, i) => i ? { name: "P" + i, style: names[Math.floor(r() * 4)] } : { name: "You", style: "", you: true }) }); t.prizes = [100]; if (r() < .4) t.ante = bb;
    if (mind) t.seats.forEach((x, i) => { if (i) x.mind = 1; }); t.seats.forEach((x, i) => { x.stack = unit * Math.round((i && r() < .4 ? 2 + r() * 40 : 1.6 + r() * 11) * bb / unit); }); T.deal(t); let g = 0; while (!t.over && !t.street && !t.todo && t.turn && g++ < 9) T.act(t, "fold");
    if (t.over || t.todo || t.turn || !T.legal(t).raise) continue; const q = B.askPre(t, 0); if (q.raises || q.limp || q.eff > 12.5) continue; const o = C.advise(t, 0, known), had = t.seats[0].stack, x = o.price.raise; T.act(t, "raise", o.target); let k = 0; while (!t.over && k++ < 99) { if (t.todo) { T.step(t); continue; } const m = B.decide(t, t.turn); T.act(t, m.a, m.to); }
    const y = (t.seats[0].stack - had) / bb; n++; add("all", y, x); add(`${size} players`, y, x); add(q.pos, y, x); add(`up to ${q.eff <= 4 ? 4 : q.eff <= 8 ? 8 : 12.5} big blinds`, y, x); add(known ? "kinds known" : "kinds hidden", y, x); if (mind) add("everybody thinks", y, x); if (t.ante) add("with an ante", y, x); add("all-in is " + o.raise.grade, y, x); add("fold is " + o.fold.grade, y, x);
  }
  for (const [k, [m, a, b, d]] of Object.entries(S)) { const y = a / m, x = b / m, e = 2 * Math.sqrt((d / m - (y - x) ** 2) / m); console.log(`${k}: an all-in earned ${y.toFixed(2)}bb, the coach says ${x.toFixed(2)} (give or take ${e.toFixed(2)}), ${m} hands`); ok(`${k}: what an all-in earns`, Math.abs(y - x) < 1.25 * e + .04, [y, x]); } console.log(`${n} all-ins played out, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
function anything() {
  const rng = P.seeded(21), ST = ["", "station", "rock", "lag", "tag"]; let n = 0, last = 0; for (let h = 0; h < Math.min(N, 1500); h++) {
    const sng = rng() < .5, unit = sng ? 25 : 1, bb = sng ? 50 : 2, t = T.create({ kind: sng ? "sng" : "cash", stack: 100 * bb, seed: Math.floor(rng() * 1e9), seats: Array.from({ length: 2 + Math.floor(rng() * 5) }, (_, i) => ({ name: "P" + i, style: ST[Math.floor(rng() * 5)] })) });
    t.seats.forEach(s => { s.stack = unit * Math.max(1, Math.round(rng() * (rng() < .5 ? 3 : 90) * bb / unit)); }); T.deal(t);
    while (!t.over) {
      if (t.todo) { T.step(t); continue; } const i = t.turn, L = T.legal(t), o = C.advise(t, i, rng() < .5), of = { raise: o.raise, call: o.call, check: o.call, fold: o.fold }[o.best.a]; n++; if (!L.raise && !L.check) last++;
      ok("a move to recommend", of && of.grade !== "mistake" && (o.best.a !== "raise" || L.raise), [t.street, L, o.best, t.seats.map(s => [s.stack, s.in, s.fold])]);
      const r = rng(); if (r < .22 && !L.check) T.act(t, "fold"); else if (r < .7 || !L.raise) T.act(t, L.check ? "check" : "call"); else T.act(t, "raise", rng() < .25 ? L.max : Math.min(L.max, L.min + Math.floor(rng() * rng() * (L.max - L.min) / unit) * unit));
    }
  }
  console.log(`${n} decisions with random stacks, ${last} of them without a raise: always a move to recommend`);
}
/* ---------- do the words fit the numbers beside them? ---------- */
// "You need 35%, you win about 40%, you have very little, fold" helps nobody. When the advice says something else than the number, the sentence has to name the reason
// whatever somebody does: the move has a name and a reason, and if there is a better one, that is named too, and it is possible
function told(t, L, a, known) {
  const say = (n, x) => { if ((told[n] = (told[n] || 0) + 1) < 4) ok("words: " + n, false, `${t.seats[0].cards.join("")} ${t.board.join(" ")} | ${x}`); }, tries = [[L.check ? "check" : "call", 0], ...(L.check ? [] : [["fold", 0]]), ...(L.raise ? [...new Set([L.min, T.fit(t, a.target || L.min), T.fit(t, t.bet + T.pot(t)), L.max])].map(x => ["raise", x]) : [])];
  for (const [act, to] of tries) {
    const m = C.judge(t, 0, act, to, known), b = C.better(m, t.bb), all = `You ${C.did(m, t.bb)}.${b} ${m.why}`, x = b && /^ The coach would (fold|check|call|bet|raise to|go all-in)(?: ([\d,.]+))?\.$/.exec(b), n = x && x[2] ? +x[2].replace(/,/g, "") : 0; told.n = (told.n || 0) + 1;
    if (/undefined|NaN|null|\s\s|\.\.| \./.test(all)) say("a hole in the text", all); if (m.g === "best" && b) say("the best move, but another one is named", all); if (m.g !== "best" && !b && !/bout [\d,]+ |ll-in (?:works better|earns more)|makes nobody fold/.test(m.why)) say("no better move is named", all);
    // no sentence speaks against the better move or against the numbers beside it
    const size = [...m.why.matchAll(/(.{0,14})\babout ([\d,]+)(?![\d,]*%| time| hand in)/gi)].map(y => [y[1], +y[2].replace(/,/g, "")]), mine = act === "raise" ? to : 0, big = /([\d,]+) (?:is too much|is more than|is much more|risks too much)/.exec(m.why), small = /only ([\d,]+) (?:gives|makes)|([\d,]+) lets every|(small) raise/.exec(m.why);
    if (x && !/^(bet|raise to|go all-in)$/.test(x[1]) && size.some(y => !/If you (bet|raise), $/.test(y[0]))) say("a size for a move that the coach would not make", all); if (size.length > 1) say("two sizes for one move", all); if (size.length && act !== "raise") say("a size for somebody who did not raise", all);
    if (big && size.some(y => y[1] >= mine) || small && size.some(y => y[1] <= mine) || (big || small) && act !== "raise") say("a size that is wrong the other way round", all); if (/\b(0|100)%/.test(m.why)) say("0% or 100%", all); if (+(/only (?:about )?(\d+)%/.exec(m.why) || [])[1] > 49) say("only, but it is more than half", all);
    if (/You pay/.test(m.why) && act !== "call") say("the price of a call after another move", all); if (act === "call" && m.g !== "mistake" && /almost never win/.test(m.why)) say("a call without a chance is fine", all); if (/a pair of your own/.test(m.why) && /You have (second pair|top pair|a low pair|a pair of)/.test(m.why)) say("no pair, but there is one", all);
    if (/\dbb\b|chart|\bpush|[Hh]eads-up|\bopen(ing)?\b/.test(all)) say("a word nobody has explained", all);
    if (b && !x) say("a move with a strange name", all); else if (x && !({ fold: !L.check, check: L.check, call: !L.check, bet: L.raise && L.bet && n >= L.min && n < L.max, "raise to": L.raise && !L.bet && n >= L.min && n < L.max, "go all-in": L.raise })[x[1]]) say("a better move that is not possible", all);
  }
}
function words() {
  const num = (t, re) => { const m = t.match(re); return m ? +m[1] : null; }, win = t => /You win almost every time/.test(t) ? 100 : /You almost never win/.test(t) ? 0 : num(t, /You win about (\d+)%/), need = t => /so you need less than 1%/.test(t) ? 1 : num(t, /so you need (\d+)%/), called = t => num(t, /(?:hen called you (?:still )?win|When a bet is called you still win|[Ww]hen a raise is called you win)(?: only)? about (\d+)%/), seen = {};
  const RULES = [
    ["mostly better hands call, but it wins half the time then", t => /Mostly better hands|Better hands stay and worse ones fold/.test(t) && called(t) > 52],
    ["very little, but it wins more than the price asks for", t => /You have very little|not enough here|too high for the cards|do not win often enough|too expensive for a medium hand/.test(t) && win(t) > need(t) - 1 && !/the prizes/.test(t)],
    ["behind, but it wins half the time", t => /pot you are behind in/.test(t) && win(t) > 50], ["enough by the number, but no reason why it is not", t => /Very close\. A call/.test(t) && win(t) > need(t) + 1], ["enough, but less than the price asks for", t => /You win often enough|The price is right/.test(t) && win(t) < need(t) - 2],
    ["close, but it is not", t => /[Cc]lose[,. ]/.test(t) && need(t) != null && (win(t) > need(t) + 10 || win(t) < need(t) - 9) && !/the prizes/.test(t)], ["ahead, but it is not", t => /while you are ahead|Worse hands will pay/i.test(t) && (called(t) || win(t)) < 45],
    ["later bets or cards, but there are none", (t, last) => last && /next bet|another bet|ore bets|later street|free card|when you hit|hit later|nobody bet again/.test(t)], ["nothing in it", t => /undefined|NaN|null|\s\s|\.\./.test(t)]];
  const r = P.seeded(77), n = Math.max(200, Math.min(N, 3000)); let asked = 0; for (let k = 0; k < n; k++) { const t = T.create({ stack: [200, 80, 40][k % 3], seed: Math.floor(r() * 1e9), seats: [{ name: "You", you: true }].concat(B.lineup(["home", "mixed", "tough"][k % 3], 1 + k % 5, r)) }), st = t.seats[0].stack;
    t.hand = 40; t.seats[0].mem = PAST[Object.keys(PAST)[k % 5]](); // what the others have seen of you belongs into the words as well
    for (let h = 0; h < 4; h++) { T.deal(t); while (!t.over) { if (t.todo) { T.step(t); continue; } if (t.turn) { const m = B.decide(t, t.turn); T.act(t, m.a, m.to); continue; }
      const a = C.advise(t, 0, k % 2 === 0), L = T.legal(t), last = t.street === 3 || L.call >= t.seats[0].stack && L.call > 0; asked++; if (t.street) for (const m of ["fold", "call", "raise"]) if (a[m]) for (const [name, f] of RULES) if (f(`${a[m].why} ${a[m].how}`, last) && (seen[name] = (seen[name] || 0) + 1) < 4) ok("words: " + name, false, `${t.seats[0].cards.join("")} ${t.board.join(" ")}: ${a[m].why}`);
      told(t, L, a, k % 2 === 0); const m = r() < .8 ? a.best : { a: "call" }; T.act(t, m.a, m.to); } t.seats.forEach(s => { s.stack = st; }); } }
  console.log(`${told.n} moves have a reason and the name of a better move`);
  console.log(`the words of ${asked} pieces of advice fit their numbers${Object.keys(seen).length ? ", except: " + JSON.stringify(seen) : ""}`);
}

/* ---------- does a bluff that the coach calls the best move pay? The same cards for the bluff and for giving up, with every kind of past at the table ---------- */
function bluffs() {
  const rng = P.seeded(5), sum = {}, t0 = Date.now(), secs = Math.min(N, 60), K = 60, pick = R => { const u = rng() * R.sum; let lo = 0, hi = R.w.length - 1; while (lo < hi) { const m = lo + hi >> 1; if (R.w[m] < u) lo = m + 1; else hi = m; } return lo; }; let h = 0;
  while (Date.now() - t0 < secs * 1000) {
    const past = Object.keys(PAST)[h % 5], n = [6, 6, 3, 6, 2][Math.floor(h / 5) % 5], me = n - 1, t = T.create({ stack: [200, 200, 80][h % 3], seed: Math.floor(rng() * 1e9), seats: B.lineup(h % 2 ? "tough" : "mixed", me, rng).concat({ name: "Coach", style: "", you: true }) }); h++; t.hand = 40; t.seats[me].mem = PAST[past](); T.deal(t);
    while (!t.over) {
      if (t.todo) { T.step(t); continue; } if (t.turn !== me) { const m = B.decide(t, t.turn); T.act(t, m.a, m.to); continue; } const o = C.advise(t, me, true), free = T.legal(t).check;
      if (o.raise && o.raise.grade === "best" && /bluff works|as a bluff|pays here/.test(o.raise.why)) {
        const keys = [`${t.street ? "after the flop, " + (free ? "nobody has bet" : "against a bet") : "before the flop, " + (T.story(t).raises ? "against a raise" : "first to raise")}`, `${t.street ? "after" : "before"} the flop, ${past}`], S = C.scene(t, me, true, t.street ? "" : "in"), was = JSON.stringify(t); let d = 0, f = 0;
        for (let k = 0; k < K; k++) {
          const used = new Set([...t.seats[me].cards, ...t.board].map(c => T.ID[c])), hold = {}; S.foes.forEach((j, q) => { const R = S.R[q]; let x, tries = 0; do x = pick(R); while ((used.has(R.a[x]) || used.has(R.b[x])) && ++tries < 40); used.add(R.a[x]); used.add(R.b[x]); hold[j] = [T.CARD[R.a[x]], T.CARD[R.b[x]]]; });
          const rest = P.shuffle(T.CARD.filter((_, i) => !used.has(i)), rng), r = Math.floor(rng() * 4294967296), run = rest.splice(0, 5 - t.board.length); t.seats.forEach((x, j) => { if (j !== me && !x.fold && !hold[j]) hold[j] = rest.splice(0, 2); });
          const go = (a, to) => { const u = JSON.parse(was); Object.entries(hold).forEach(([j, c]) => { u.seats[j].cards = c; }); u.run = [...u.board, ...run]; u.r = r; T.act(u, a, to); while (!u.over) { if (u.todo) { T.step(u); continue; } const m = B.decide(u, u.turn); T.act(u, m.a, m.to); } return u; };
          const x = go("raise", o.target), y = go(free ? "check" : "fold", 0); d += (x.result.net[me] - y.result.net[me]) / 2; if (x.board.length === t.board.length && !x.result.show && !x.seats[me].fold) f++;
        }
        d /= K; for (const key of keys) { const s = sum[key] = sum[key] || { n: 0, d: 0, q: 0, f: 0, said: 0 }; s.n++; s.d += d; s.q += d * d; s.f += f / K; s.said += +(/folds?(?: only)? about (\d+)%/.exec(o.raise.why) || [0, 0])[1] / 100; }
      }
      T.act(t, o.best.a, o.best.to);
    }
  }
  for (const [k, s] of Object.entries(sum).sort()) { const m = s.d / s.n, se = Math.sqrt((s.q / s.n - m * m) / s.n), f = s.f / s.n, said = s.said / s.n; console.log(`${k}: a praised bluff wins ${m.toFixed(2)}bb more than giving up (give or take ${(2 * se).toFixed(2)}), ${s.n} spots, everybody folds ${(100 * f).toFixed(0)}% of the time${said ? `, the coach says ${(100 * said).toFixed(0)}%` : ""}`); if (s.n > 15) { ok(k + ": the bluff pays", m > -se, m); if (said) ok(k + ": as many folds as the coach says", Math.abs(f - said) < .08, [f, said]); } } console.log(`${h} hands, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

if (what === "lessons" || what === "all") lessons(); if (what === "bluffs" || what === "all") bluffs(); if (what === "words" || what === "all") words(); if (what === "anything" || what === "all") anything(); if (what === "play" || what === "all") play(); if (what === "moves" || what === "all") moves(); if (what === "few" || what === "all") few(); if (what === "some" || what === "all") few(true); if (what === "push" || what === "all") push();
console.log(bad ? bad + " problems" : "all good"); process.exit(bad ? 1 : 0);
