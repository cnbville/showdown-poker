/* The schemes that computer players follow (site/js/schemes.js) and the notebook that finds them (site/js/casebook.js).
     node tools/test-schemes.js texts            every scheme is complete, short and plain, and everybody who has one exists
     node tools/test-schemes.js closed 60        nobody with a scheme looks at closed cards, and the same table plays the same way twice
     node tools/test-schemes.js signs 900        every scheme comes up and shows about as often as the notes think (RATE). "print" shows the numbers
     node tools/test-schemes.js notes 24         whole evenings at the quick tables: how often is a remark about somebody right, and how many schemes come out?
     node tools/test-schemes.js coach 100        what the coach says once a scheme has come out. "print" shows the sentences
     node tools/test-schemes.js pays 4000        (not part of npm test) does it pay to know them? The same hands with and without
   part=1/3 does every third scheme, for runs side by side, ids=trap,float only these */
const fs = require("fs"), path = require("path"), js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), S = js("schemes.js"), Co = js("coach.js"), Pe = js("people.js");
const what = process.argv[2] || "texts", N = +process.argv[3] || 0, print = process.argv.includes("print"), [pk, pn] = ((process.argv.find(a => a.startsWith("part=")) || "part=1/1").slice(5)).split("/").map(Number), some = (process.argv.find(a => a.startsWith("ids=")) || "ids=").slice(4), mine = some ? some.split(",") : S.IDS.filter((id, k) => k % pn === pk - 1);
let bad = 0, n = 0; const ok = (c, t, x) => { n++; if (!c && bad++ < 30) console.log("BAD ", t, x === undefined ? "" : typeof x === "string" ? x : JSON.stringify(x).slice(0, 500)); };
const STYLES = ["station", "rock", "lag", "tag"], KIND = { home: [1, 1, 2], mixed: [2, 1, 3], tough: [3, 2, 5], wild: [3, 1, 5, true] };
// the notebook has a page around it. Here only its lists are needed
const Case = (() => { const w = { UI: {}, Schemes: S, Store: { s: { schemes: {}, table: { hands: 99 } } }, PAGES: [], Page: { knows: () => true }, Coach: Co }; new Function("window", "document", fs.readFileSync(path.join(__dirname, "../site/js/casebook.js"), "utf8"))(w, {}); return w.Case; })();
// one hand by the computer players alone. me: how the first seat decides, or nothing
function hand(T, r, me) { Tb.deal(T); let k = 0; while (!T.over && k++ < 400) { if (T.todo) { Tb.step(T); continue; } const m = me && T.turn === 0 ? me(T) : B.decide(T, T.turn, r); Tb.act(T, m.a, m.to || 0); } ok(T.over, "a hand comes to its end"); }
const fresh = (T, s, c) => Object.assign(s, { base: c.base || c.style, temper: c.temper || 0, gear: c.gear || "", shift: c.shift, own: c.own, mood: null, ...(c.mind ? { mind: 1 } : {}), ...(c.adapt ? { adapt: true } : {}) });
// somebody who follows this scheme in seat 1, and four without. The chips are put back before every hand, so that it can come up
function room(id, x, seed, style) {
  const fit = style || (S.FITS[id] || "tag").split(" ").find(k => STYLES.includes(k)) || "tag", seats = [{ name: "You", you: true }, { name: "Ada", style: fit }, { name: "Ben", style: "lag" }, { name: "Cleo", style: "station" }, { name: "Dov", style: "rock" }, { name: "Eva", style: "tag" }], T = Tb.create({ kind: "cash", stack: 200, sb: 1, bb: 2, seed, seats });
  T.seats.forEach((s, i) => { if (i) fresh(T, s, { style: s.style }); }); if (id) { const s = T.seats[1]; s.ploys = { [id]: x }; if (id === "study") s.mind = 1; if (id === "role") { s.turn = { style: "lag", at: 14 }; s.style = s.base = "station"; } if (id === "pair") { T.seats[2].ploys = { pair: x }; s.duo = T.seats[2].duo = "a"; } } return T;
}
const SHORT = /^(jam|stopgo|bully|ladder)$/;
function chips(T, id, r) { T.seats.forEach(s => { s.stack = SHORT.test(id) ? 2 * Math.floor(6 + r() * r() * 170) : 200; s.place = 0; }); if (id === "bully" && T.hand % 2) T.seats[1].stack = 600; if (id === "jam" || id === "stopgo") T.seats[1].stack = 2 * Math.floor(6 + r() * (id === "jam" ? 18 : 7)); T.end = false; }

const PARTS = {
  texts() {
    const all = Object.values(S.BOOK), names = new Set(), plain = (t, w) => { ok(typeof t === "string" && t.length > 1 && t.length < 330, `${w}: a text of a good length`, t); ok(!/[\u2013\u2014]|--|\.\.\.|!\s*!/.test(t), `${w}: no dashes and no dots`, t); ok(!/\b(three|four|five|six|seven|eight|nine|ten) (chips|hands|cards|times|players|percent)\b/i.test(t), `${w}: numbers are digits`, t); ok(!/\b(utilize|leverage|crucial|delve|seamless)\b/i.test(t), `${w}: plain words`, t); };
    ok(S.IDS.length === 35 && all.length === 35, "35 schemes", S.IDS.length); ok(S.ORDER.length >= 35 && S.IDS.every(id => S.ORDER.includes(id)), "every scheme has its place in the order"); ok(all.filter(b => b.story).length >= 18, "at least 18 true stories");
    for (const id of S.IDS) {
      const b = S.BOOK[id]; ok(b.id === id && !names.has(b.name), id + ": a name of its own", b.name); names.add(b.name); ok(S.PARTS[b.part], id + ": a part of the book"); ok(b.hard >= 1 && b.hard <= 5, id + ": how difficult"); ok(b.signs.length > 0 && b.signs.length < 5, id + ": one to four signs"); [b.is, b.beat, b.why, b.aka, ...b.signs].forEach(t => plain(t, id));
      if (b.story) { ok(b.story.length === 2 && b.story[1], id + ": the story says who tells it"); plain(b.story[0], id + " story"); } const A = Case.ART[id]; ok(A && /^([2-9TJQKA][shdc]){2}$/.test(A) && A.slice(0, 2) !== A.slice(2), id + ": two cards for the book", A);
      (S.FITS[id] || "").split(" ").filter(Boolean).forEach(k => ok(STYLES.includes(k) || k === "mind", id + ": fits a kind of player that exists", k)); ok(S.FITS[id] != null, id + ": says whom it fits");
    }
    ok(new Set(Object.values(Case.ART)).size === 35, "no two schemes have the same two cards"); for (const k in S.RATE) { ok(S.LOOK[k] && S.NOTES[k], k + ": counted and with a sentence"); ok(S.RATE[k].length === 6 && S.RATE[k].every(x => x > 0 && x < 1) && S.RATE[k][0] > Math.min(...S.RATE[k].slice(1)), k + ": the rates make sense", S.RATE[k]); plain(S.NOTES[k], k + " note"); }
    for (const k in S.LOOK) ok(S.RATE[k], k + ": has a rate");
    for (const who in S.WHO) { ok(who === "vera" || Pe.IDS.includes(who), "somebody of the career: " + who); for (const id in S.WHO[who]) ok(S.BOOK[id] && S.WHO[who][id] > .3 && S.WHO[who][id] <= 1, who + ": a scheme that exists", id); }
    for (const [k, c] of [...Object.entries(Case.CAST), ...Case.LEVELS.map((c, i) => ["level " + (i + 1), c])]) ok(c[0] >= 0 && c[0] < 5 && c[1] <= c[2] && c[2] <= 5, k + ": how many get a scheme", c);
    for (const id in S.WORDS) JSON.stringify(S.WORDS[id], (k, v) => { if (typeof v === "string") ok(v.length < 120 && !/[\u2013\u2014]/.test(v), id + ": what they say is short", v); return v; });
    // who gets one at a new table: as many as asked for, one each, and only where it can be noticed
    for (const kind in KIND) for (let g = 0; g < 60; g++) { const r = P.seeded(g * 7 + kind.length), F = B.field(kind, 5, r), T = Tb.create({ stack: 200, seed: g, seats: [{ name: "You", you: true }, ...F] }); F.forEach((f, i) => fresh(T, T.seats[i + 1], f)); const was = T.seats.map(s => ({ ...s })), c = KIND[kind], L = S.cast(T, { n: c[0], hard: [c[1], c[2]], more: c[3] }, r), k = new Set(L.map(x => x[1]));
      ok(k.size === c[0], kind + ": as many schemes as asked for", L); ok(L.every(([i, id]) => i > 0 && S.fits(was[i], id) && S.BOOK[id].hard >= c[1] && S.BOOK[id].hard <= c[2]), kind + ": they fit", L); ok(!L.some(([, id]) => (id === "role" || id === "pair") && !c[3]), kind + ": no parts and no pairs where nobody expects them"); ok(!L.some(([, id]) => id === "jam" || id === "stopgo" || id === "ladder"), kind + ": nothing for few chips at a table with many", L); }
  },
  closed() { // every closed card is swapped for another one: the others' and those that still come. What everybody could see stays as it is
    let same = 0; for (const id of mine) {
      const r = P.seeded(31 + id.length * 7), T = room(id, .9, 500 + id.length), log = []; for (let h = 0; h < (N || 60); h++) {
        chips(T, id, r); Tb.deal(T); while (!T.over) {
          if (T.todo) { Tb.step(T); continue; } const i = T.turn, s = T.seats[i], seed = T.hand * 131 + T.log.length * 7 + i, m = B.decide(T, i, P.seeded(seed));
          if (s.ploys) { const u = JSON.parse(JSON.stringify(T)), open = new Set([...s.cards, ...T.board]), rest = P.shuffle(P.DECK ? P.DECK.filter(c => !open.has(c)) : "23456789TJQKA".split("").flatMap(x => ["s", "h", "d", "c"].map(y => x + y)).filter(c => !open.has(c)), P.seeded(seed + 1)); u.seats.forEach((x, j) => { if (j !== i && x.cards.length) x.cards = [rest.pop(), rest.pop()]; }); if (u.deck) u.deck = rest; const o = B.decide(u, i, P.seeded(seed)); ok(o.a === m.a && (o.to || 0) === (m.to || 0), id + ": other closed cards change nothing", [m, o, s.cards, T.board]); same++; }
          log.push(m.a + (m.to || "")); Tb.act(T, m.a, m.to || 0);
        } S.watch(T, true);
      }
      // again from the start: the same table, the same evening, also after everything was saved and loaded in between
      const r2 = P.seeded(31 + id.length * 7); let U = room(id, .9, 500 + id.length), k = 0; for (let h = 0; h < Math.min(20, N || 60); h++) { chips(U, id, r2); Tb.deal(U); while (!U.over) { if (U.todo) { Tb.step(U); continue; } if (k % 9 === 0) U = JSON.parse(JSON.stringify(U)); const m = B.decide(U, U.turn, P.seeded(U.hand * 131 + U.log.length * 7 + U.turn)); ok(m.a + (m.to || "") === log[k], id + ": the same table plays the same way twice", [k, m, log[k]]); k++; Tb.act(U, m.a, m.to || 0); } S.watch(U, true); }
      const kept = JSON.stringify(S.keep(T.seats[1])); ok(kept.length < 3500, id + ": what stays of somebody is small", kept.length);
    }
    console.log(`closed: ${same} moves made a second time with other closed cards`);
  },
  signs() {
    const H = N || 900, line = []; for (const id of mine) {
      const r = P.seeded(91 + id.length), T = room(id, .92, 900 + id.length * 3), U = T.seats[1]; let used = 0, said = 0; for (let h = 0; h < H; h++) { chips(T, id, r); if (id === "role" && T.hand > 40) break; hand(T, r); used += T.result.plots.some(x => x.i === 1 && x.id === id && /won|lost|even/.test(x.k)) ? 1 : 0; said += ((T.signs || {}).l || []).filter(x => x.i === 1).length; S.watch(T, true); ok((T.signs || { l: [] }).l.every(x => x.i > 0), "only the others give signs"); }
      const c = U.book.c || {}, ids = [id, id + "2"].filter(k => S.RATE[k] && c[k]); ids.forEach(k => { const [y, m] = c[k], q = y / m, h = S.RATE[k][0]; line.push(`${k} ${q.toFixed(2)}/${m} (${h})`); if (m >= 40) ok(Math.abs(q - h) < .17, k + ": shows about as often as the notes think", [q.toFixed(2), h, m]); });
      ok(ids.length || used || said || ["role", "revenge", "sleeper", "hunter", "advert", "needle", "study"].includes(id), id + ": comes up"); if (["tell", "actor", "truth", "clock", "pair", "needle", "revenge", "study"].includes(id)) ok(said > 8, id + ": can be seen or heard", said);
      const top = S.suspects(T, 1); ok(id === "role" || top.slice(0, 2).some(x => x.id === id), id + `: after ${H} hands it is at the top of the notes`, top.slice(0, 4).map(x => [x.id, x.w]));
    } if (print) console.log(line.join("\n"));
    // the same for people without a scheme. One seat has a harmless one, because only then somebody counts
    if (pk === 1) { const base = {}; for (let g = 0; g < 4; g++) { const T = room("tell", .001, 40 + g), r = P.seeded(g + 3); for (let h = 0; h < H; h++) { chips(T, g % 2 ? "bully" : "", r); hand(T, r); S.watch(T, true); } T.seats.forEach((s, i) => { if (i > 1) for (const k in s.book.c) { const x = (base[k + " " + s.style] = base[k + " " + s.style] || [0, 0]); x[0] += s.book.c[k][0]; x[1] += s.book.c[k][1]; } }); }
      for (const k in base) { const [id, st] = k.split(" "), [y, m] = base[k], u = S.RATE[id][1 + STYLES.indexOf(st)]; if (m >= 150) ok(Math.abs(y / m - u) < .12, `${k} without the scheme: as often as the notes think`, [(y / m).toFixed(2), u, m]); } }
  },
  notes() { // whole evenings at the four quick tables, with a coach's student at the first seat, exactly as the notebook counts them
    const G = N || 24, sum = { rem: 0, right: 0, near: 0, tot: 0, found: 0, clean: 0, hit: 0 }; for (const kind in KIND) for (let g = 0; g < G; g++) {
      const r = P.seeded(4000 + g * 13 + kind.length), F = B.field(kind, 5, r), T = Tb.create({ kind: "cash", stack: 200, sb: 1, bb: 2, ko: true, up: 1, seed: g * 91 + kind.length, seats: [{ name: "You", you: true }, ...F] }), c = KIND[kind]; F.forEach((f, i) => fresh(T, T.seats[i + 1], f)); const L = S.cast(T, { n: c[0], hard: [c[1], c[2]], more: c[3] }, r), told = {}; let last = 0; sum.tot += L.length; const wrong = new Set();
      for (let h = 1; h <= 40 && !T.end && T.seats[0].stack; h++) {
        hand(T, r, t => { const b = Co.advise(t, 0, true).best; return { a: b.a, to: b.to }; }); S.watch(T, true); let best = null; T.seats.forEach((s, i) => { if (!i || !s.pos || !s.stack) return; const x = S.stands(T, i); if (x && told[i] !== x.id && S.ready(T, i) === true && (!best || x.w > best.w)) best = { i, id: x.id, w: x.w }; });
        if (best && T.hand - last > 3) { told[best.i] = best.id; last = T.hand; sum.rem++; const s = T.seats[best.i], all = Object.keys(s.ploys || {}); if (all.includes(best.id)) { sum.right++; const a = S.ask(T, best.i); ok(a.options.length === 6 && new Set(a.options).size === 6 && a.options[5] === "", "six different answers, the last one is nothing special", a); ok(a.right.includes(best.id) && a.options.includes(best.id), "the right answer is among them", [best.id, a]); if (S.guess(T, best.i, best.id)) sum.found++; ok((s.out || {})[best.id] && !S.stands(T, best.i) || S.stands(T, best.i).id !== best.id, "after the right answer it is not asked again"); } else { if (all.length) sum.near++; else wrong.add(best.i); const x = S.IDS.find(id => !all.includes(id)); ok(!S.guess(T, best.i, x) && S.ready(T, best.i) > 0, "a wrong answer means waiting"); } } B.moods(T, r);
      } sum.clean += T.seats.filter((s, i) => i && !Object.keys(s.ploys || {}).length).length; sum.hit += wrong.size;
    }
    const p = (a, b) => Math.round(a / b * 100); console.log(`notes: ${4 * G} evenings, ${sum.rem} remarks: ${p(sum.right, sum.rem)}% point at the right scheme, ${p(sum.near, sum.rem)}% at the right person with another one, the rest at somebody who just plays like that (${p(sum.hit, sum.clean)}% of these people). ${p(sum.found, sum.tot)}% of all schemes come out that way`);
    ok(sum.right / sum.rem > .6, "at least 6 of 10 remarks point at the right scheme"); ok((sum.right + sum.near) / sum.rem > .78, "and 8 of 10 at somebody who is up to something"); ok(sum.found / sum.tot > .33, "a third of all schemes and more come out within an evening"); ok(sum.hit / sum.clean < .15, "few people are suspected without a reason");
  },
  coach() {
    for (const id of mine) { const bag = {}, r = P.seeded(77 + id.length * 13), T = room(id, .92, 77 + id.length); let calls = 0, early = 0; for (let h = 0; h < (N || 100); h++) { if (h === 20) { S.reveal(T, 1, id); if (id === "study") T.seats[1].plot.plan = "barrel"; } if (h === 80 && id === "pair") { delete T.seats[1].ploys.pair; delete T.seats[2].ploys.pair; } /* the floor has heard of it (casebook.js) */ chips(T, id, r); hand(T, r, t => { const w = S.words(t, 0), o = Co.advise(t, 0, true); if (w) { if (h < 20) early++; calls++; bag[w.t] = (bag[w.t] || 0) + 1; ok([o.fold, o.call, o.raise].some(x => x && x.why.includes(w.t)), id + ": the coach says it", w.t); ok(w.t.length < 260 && !/[\u2013\u2014]/.test(w.t) && !/undefined|NaN|null/.test(w.t), id + ": a sentence", w.t); } const m = B.decide({ ...t, seats: t.seats.map((s, i) => i ? s : { ...s, style: "lag" }) }, 0, r); return m; }); S.watch(T, true); }
      ok(!early, id + ": nothing before it has come out"); if (id !== "role") ok(calls > 0, id + ": the coach knows what to say", calls); if (print) { console.log(`\n${id} (${calls})`); Object.entries(bag).sort((a, b) => b[1] - a[1]).slice(0, 6).forEach(([t, k]) => console.log(`  ${k}  ${t}`)); } }
  },
  pays() { // the same hands twice: once the coach does not know, once it does. Only hands in which the advice differs can make a difference
    const H = N || 4000; let all = 0, sq = 0, k = 0; const by = {}; for (const id of mine) { if (id === "role") continue; const net = [0, 1].map(out => { const T = room(id, .92, 300 + id.length), r = P.seeded(9), L = []; if (out) S.reveal(T, 1, id); for (let h = 0; h < Math.ceil(H / mine.length); h++) { const c = P.seeded(h * 7 + 5); chips(T, id, c); T.r = 1 + h * 97; T.seats.forEach(s => { s.seen && (s.seen = { ...s.seen }); }); hand(T, P.seeded(h * 11 + 3), t => { const b = Co.advise(t, 0, true).best; return { a: b.a, to: b.to }; }); L.push(T.result.net[0] / T.bb); S.watch(T, true); } return L; }); const D = net[1].map((x, i) => x - net[0][i]); D.forEach(x => { all += x; sq += x * x; k++; }); by[id] = D.reduce((a, b) => a + b, 0) / D.length * 100; }
    const m = all / k, se = Math.sqrt((sq / k - m * m) / k); console.log(`pays: ${k} hands twice, knowing the scheme brings ${(m * 100).toFixed(1)} big blinds per 100 hands (give or take ${(se * 100).toFixed(1)})\n` + Object.entries(by).sort((a, b) => b[1] - a[1]).map(([id, x]) => `${id} ${x.toFixed(0)}`).join("  ")); ok(m > -2 * se, "knowing a scheme does not cost anything", m);
  }
};
for (const w of what === "all" ? ["texts", "closed", "signs", "notes", "coach"] : [what]) { if (!PARTS[w]) { console.log("no such part: " + w); process.exit(1); } PARTS[w](); }
console.log(`${what}: ${n} checks\n` + (bad ? `${bad} problems` : "all good")); process.exit(bad ? 1 : 0);
