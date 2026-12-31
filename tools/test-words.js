/* What people say at the table (site/js/talk.js, words.js): how often somebody says something in an evening, that nobody repeats a line in it, and that everybody has words of their own.
     node tools/test-words.js [evenings] */
const fs = require("fs"), SITE = __dirname + "/../site/", js = f => require(SITE + "js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), K = js("talk.js"), W = js("words.js"), Pe = js("people.js"), { mark } = js("speak.js"); js("places.js");
for (const f of fs.readdirSync(SITE + "tales").sort()) if (/\bPl\.add\(/.test(fs.readFileSync(SITE + "tales/" + f, "utf8"))) require(SITE + "tales/" + f);
let bad = 0; const ok = (n, x, m) => { if (!x) { bad++; console.log("FAIL " + n, m == null ? "" : JSON.stringify(m).slice(0, 300)); } }, N = +process.argv[2] || 60, C = Pe.CAST, ids = Object.keys(C);
// everybody of the story and all the strangers, each with something for a good hand, a bad one and for between two hands
const Hs = js("handshake.js"); require(SITE + "tales/handshake.js"); const HALLS = Object.keys(Hs.words().people); // the people of The Handshake are known by their name alone
 const none = ids.concat(B.NAMES || [], HALLS).filter(i => !W.WORDS[i]); ok("somebody has no words of their own", !none.length, none); const odd = Object.keys(W.WORDS).filter(i => !C[i] && !Pe.HERS.includes(i) && !(B.NAMES || []).includes(i) && !HALLS.includes(i)); if (B.NAMES) ok("words of nobody", !odd.length, odd);
const seen = {}, own = {}; for (const i in W.WORDS) { const w = W.WORDS[i], L = [...w.won, ...w.lost, ...w.talk].map(x => x.t); ok(`${i} lacks a kind`, w.won.length && w.lost.length && w.talk.length); for (const t of L) { const m = mark(t); if (seen[m] && t[0] !== "*") ok("2 people say the same", false, [seen[m], i, t]); seen[m] = i; ok("too long", t.length < 112, t); ok("a sign that nobody can say", !/[—–“”"`]/.test(t), t); } const p = C[i]; own[i] = p ? [p.first, p.up, p.down, p.seen, p.ok].filter(Boolean).map(mark) : []; for (const t of L) ok(`${i} says that already in the story`, !own[i].includes(mark(t)), t); }
for (const t of Object.values(K.LINES).flat()) ok("everybody says that already", !seen[mark(t)], t);
// evenings of 30 hands with 5 people from one place, and quick tables of 60 with strangers. The person who plays makes the moves of a steady player
const by = {}; for (const id of ids) (by[C[id].place || "room" + C[id].room] = by[C[id].place || "room" + C[id].room] || []).push(id); const groups = Object.values(by).filter(L => L.length > 3), r = P.seeded(11), sum = { n: 0, hands: 0, own: 0, talk: 0, most: 0, twice: 0, quiet: 0 }, again = [];
for (let e = 0; e < N; e++) {
  const quick = e % 4 === 3, L = groups[Math.floor(r() * groups.length)].slice(0, 5), seats = [{ name: "You", style: "", you: true }, ...(quick ? B.lineup("mixed", 5, r) : L.map(id => ({ name: C[id].name, who: id, style: C[id].style })))], T = Tb.create({ stack: 200, seed: Math.floor(r() * 1e9), seats }), used = [], said = []; seats.forEach((s, i) => { if (s.who) T.seats[i].who = s.who; });
  for (let h = 0; h < (quick ? 60 : 30); h++) {
    T.seats.forEach(s => { if (s.stack < 40) s.stack = 200; }); Tb.deal(T); while (!T.over) { if (T.todo) { Tb.step(T); continue; } const i = T.turn; if (!i) T.seats[0].style = e % 2 ? "lag" : "tag"; const m = B.decide(T, i, r); if (!i) T.seats[0].style = ""; Tb.act(T, m.a, m.to); const x = i && K.move(T, 0, used, r); if (x) said.push(x); }
    const x = K.end(T, 0, used, { moods: B.moods(T, r), open: true }, r); if (x) said.push(x); sum.hands++;
  }
  const all = said.map(x => x.t); for (const x of said) { const s = T.seats[x.i], w = W.of(s), k = w && ["won", "lost", "talk"].find(k => w[k].some(y => y.t === x.t)); if (k) sum.own++; if (k === "talk") sum.talk++; if (w && w.only) { sum.quiet++; ok("somebody who hardly speaks says what everybody says", k, [w.id, x.t]); } }
  const twice = all.filter((t, i) => all.indexOf(t) < i); if (!quick) { sum.twice += twice.length; ok("a line twice in one evening", !twice.length, twice); } sum.n += all.length; sum.most = Math.max(sum.most, all.length); for (const t of all) again.push(t);
}
const own2 = again.filter((t, i) => seen[mark(t)] && again.slice(Math.max(0, i - 60), i).includes(t) && t[0] !== "*"); ok("words of one's own come back too soon", !own2.length, own2);
console.log(`${Object.keys(W.WORDS).length} people with words of their own. ${N} evenings, ${sum.hands} hands: ${(sum.n / sum.hands * 30).toFixed(1)} remarks in 30 hands, ${(sum.own / sum.hands * 30).toFixed(1)} of them in words of their own and ${(sum.talk / sum.hands * 30).toFixed(1)} small talk, at most ${sum.most} in one evening`);
console.log(bad ? `what people say: ${bad} FAILED` : "what people say: all good"); process.exit(bad ? 1 : 0);
