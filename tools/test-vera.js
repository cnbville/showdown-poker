/* What Vera says in the back room, and when (backroom/page/lines.js, talk.js): node tools/test-vera.js
   Every line is plain and has its sound. Whole evenings are played without the room: nothing comes twice in one evening, a story is told in its order, a question is asked once, an answer comes back the next
   time, and she never looks at closed cards. */
const fs = require("fs"), path = require("path"), PAGE = path.join(__dirname, "../backroom/page/"), read = f => fs.readFileSync(PAGE + f, "utf8"), P = require("../site/js/poker.js");
let bad = 0, n = 0; const ok = (c, t, x) => { n++; if (!c) { bad++; if (bad < 40) console.log("BAD ", t, x === undefined ? "" : JSON.stringify(x).slice(0, 300)); } };
const { Talk, LINES, STORIES, ASKS, ALL } = new Function(`${read("lines.js").replace(/^export /gm, "")}\n${read("talk.js").replace(/^import .*$/m, "").replace(/^export /gm, "")}\nreturn { Talk, LINES, STORIES, ASKS, ALL };`)();
const MOODS = [...read("act.js").matchAll(/^\s*(\w+): \{ [a-z]+/gm)].map(m => m[1]), r = P.seeded(+process.env.SEED || 7); Math.random = r;

// ---- the lines
const ids = ALL.map(l => l[0]), texts = ALL.map(l => l[1]); ok(new Set(ids).size === ids.length, "every line has a name of its own", ids.filter((x, i) => ids.indexOf(x) !== i)); ok(new Set(texts).size === texts.length, "nothing stands there twice", texts.filter((x, i) => texts.indexOf(x) !== i)); ok(ALL.length > 450, "there are enough of them", ALL.length);
for (const [id, t, mood] of ALL) {
  ok(/^[ -~]+$/.test(t) && !/--|\.\.\.|"/.test(t), id + ": plain letters", t); ok(t.length < 92, id + ": short enough to read beside her", t.length); ok(/[.?!]$/.test(t), id + ": a whole sentence", t); ok(new RegExp(`\\b${mood}\\b`).test(read("act.js")), id + ": a face for it", mood);
  ok(!/\b(two|three|four|five|six|seven|eight|nine|ten|twenty|fifty) (hands|years|evenings|times|minutes|hours|miles)\b/i.test(t), id + ": numbers are digits", t); ok(!/\b(cheat|marked|missing card|railway|station|train|hart|vanilla|saturday)\b/i.test(t), id + ": no hint about the story of the school", t);
}
ok(STORIES.every(s => s.length > 3 && s.length < 6), "a story has 3 or 4 pieces"); ok(ASKS.every(q => /\?/.test(q.q[1]) || q.id === "olives") && ASKS.every(q => [q.a, q.b].every(x => x[0].length < 24 && x.length === 3)), "a question has 2 short answers");
// the sounds: the list and the file belong together, and nobody says a line faster or slower than a person can
const V = JSON.parse(read("data/voice.json")), size = fs.statSync(PAGE + "data/voice.mp3").size, pace = ALL.map(l => { const v = V.lines[l[0]]; return v ? l[1].split(/\s+/).length / v.d : 0; }); ok(ids.every(id => V.lines[id]), "every line can be heard", ids.filter(id => !V.lines[id]));
ok(size % V.frame === 0 && Object.values(V.lines).every(l => (l.a + l.n) * V.frame <= size && l.n * V.step >= l.d), "the file and its list fit together", size); ok(pace.every(x => x > .5 && x < 6), "at the speed of a person", ALL.filter((l, i) => !(pace[i] > .5 && pace[i] < 6)).map(l => l[0]));
ok(Object.values(V.lines).every(l => l.v.length > 1 && l.v.every(([t, s], i) => t <= l.d + .01 && /^[AEIOUMFSTR_]$/.test(s) && (!i || t >= l.v[i - 1][0]))), "her mouth has something to do at every moment");

// ---- evenings without the room. Cards are not there at all: whoever wants to look at them falls over
function visit(keep, { at = new Date(2027, 2, 3, 20, 0), how = "new", hands = 40, play = null, answer = null, talk = null } = {}) {
  let time = +at; const said = [], asked = [], hud = { ask(L, f) { this.open = L ? f : null; if (L) asked.push(L); } }, voice = { speak: (...l) => said.push({ id: l[0], t: l[1], hand: T.hand }), say(kind) { const l = this.choose(kind); if (l) this.speak(...l); return l; } };
  const T = { hand: 0, bb: 4, sb: 2, log: [], seats: [{ stack: 200 }, { stack: 200 }] }; for (const s of T.seats) Object.defineProperty(s, "cards", { get() { throw new Error("she looks at closed cards"); } });
  const k = talk || new Talk({ voice, keep: { get: x => (keep[x] == null ? null : JSON.parse(keep[x])), set: (x, v) => { keep[x] = JSON.stringify(v); } }, hud }); if (talk) { Object.assign(k, { voice, hud }); voice.choose = x => k.line(x); } k.now = () => new Date(time);
  k.greet(how).forEach(l => voice.speak(...l)); const hello = said.slice();
  for (let i = 0; i < hands; i++) {
    if (i) k.between(T); T.hand++; time += 45e3; if (k.open && answer) { const y = answer(asked.length); if (y != null) hud.open(y); } k.passed(); const [L, sum, who, a, b] = (play || (() => { const x = r(), m = r() < .5; return [[{ i: 0, a: x < .3 ? "fold" : x < .6 ? "call" : "raise" }], 8 + Math.floor(r() * 60), m ? "me" : "she", 60 + Math.floor(r() * 280)]; }))(i); T.log = L; T.seats[0].stack = a; T.seats[1].stack = b == null ? 400 - a : b;
    for (const x of ["youRaise", "sheRaise", "youFold", "sheFold", "sheWins", "youWin", "sheCall", "slow"]) if (r() < .14) voice.say(x); k.over(T, sum, who);
  }
  return { k, said, hello, asked, T, end(won) { k.end(won); voice.say(won ? "lost" : "won"); }, get time() { return time; } };
}
const kindOf = id => Object.keys(LINES).find(x => LINES[x].some(l => l[0] === id)) || (STORIES.some(s => s.slice(1).some(l => l[0] === id)) ? "story" : "ask"), HOUR = 36e5, DAY = 24 * HOUR;
{
  // the first evening
  const K = {}, a = visit(K, { hands: 1 }); ok(a.hello.length === 2 && kindOf(a.hello[0].id) === "hello" && a.hello[1].id === "rules1", "the first time she says hello and explains", a.hello.map(x => x.id)); ok(a.k.rule() && !a.k.rule() && !visit(K, { at: new Date(a.time + DAY), hands: 0 }).k.rule(), "the house rule is told once");
  // a hundred hands in one evening
  for (let i = 0; i < 30; i++) {
    const K = {}; if (i % 3) K.vera = JSON.stringify({ v: 1, visits: i, won: i % 5, lost: i % 4, last: +new Date(2027, 2, 1, 21), end: i % 2 ? "won" : "lost" }); const e = visit(K, { hands: 110, answer: j => (i % 2 ? j % 2 : null) }), L = e.said.map(x => x.id); ok(new Set(L).size === L.length, "nothing twice in one evening", L.filter((x, j) => L.indexOf(x) !== j)); ok(L.includes("h100") && L.includes("h50"), "she counts the hands", L.length);
    const told = STORIES.map(s => s.slice(1).map(l => e.said.find(x => x.id === l[0]))).filter(s => s.some(Boolean)); ok(told.length > 0 && told.length < 3, "one or two stories", told.length); ok(told.every(s => s.every((x, j) => !j || !x || s[j - 1] && x.hand - s[j - 1].hand >= 2 && x.hand - s[j - 1].hand <= 4)), "in their order, a few hands between the pieces", told.map(s => s.map(x => x && x.hand)));
    ok(e.asked.length > 0 && e.asked.length < 3, "one or two questions", e.asked.length); ok(e.said.length > 60 && e.said.length < 260, "neither silent nor a chatterbox", e.said.length);
  }
}
{
  // many evenings: the stories and questions go on, the lines of the last evenings wait, answers come back once
  const K = {}; let at = +new Date(2027, 2, 3, 20), before = null, late = 0, told = [], asks = [], back = 0, far = []; for (let i = 0; i < 24; i++) {
    const e = visit(K, { at: new Date(at), hands: 36, answer: () => (r() < .8 ? r() < .5 ? 0 : 1 : null) }), L = e.said.map(x => x.id); if (before) { const twice = L.filter(x => before.includes(x)); far.push(twice.length / L.length); } before = L; told.push(...STORIES.filter(s => L.includes(s[1][0])).map(s => s[0])); asks.push(...ASKS.filter(q => L.includes(q.q[0])).map(q => q.id));
    back += ASKS.filter(q => L.includes(q.a[2][0]) || L.includes(q.b[2][0])).length; e.end(r() < .5); at = e.time + 23 * HOUR; }
  ok(new Set(told.slice(0, STORIES.length)).size === Math.min(told.length, STORIES.length) && told.length > 18, "every story before one comes again", told); ok(asks.length >= ASKS.length && ASKS.every(q => asks.filter(x => x === q.id).length <= 2 && asks.includes(q.id)), "every question once, or twice when nobody has answered", asks); ok(back > 5 && back <= ASKS.length, "she comes back to an answer, once", back);
  ok(far.reduce((a, b) => a + b, 0) / far.length < .12, "hardly anything from the evening before", far.map(x => +x.toFixed(2))); const m = JSON.parse(K.vera); ok(m.visits === 24 && m.won + m.lost === 24, "she counts the evenings", [m.visits, m.won, m.lost]);
}
{
  // how she greets you: by how it ended, by the hour, by how long it is ago, and on a few days of the year
  const base = o => ({ vera: JSON.stringify({ v: 1, visits: 5, won: 2, lost: 2, last: +new Date(2027, 2, 2, 21), end: "", ...o }) }), kinds = (o, v, how) => { const S = {}; for (let i = 0; i < 90; i++) { const k = kindOf(visit(base(o), { hands: 0, how, ...v }).hello[0].id); S[k] = (S[k] || 0) + 1; } return S; }, only = (S, ...L) => Object.keys(S).every(k => L.includes(k)) && L.every(k => S[k]);
  let S = kinds({ end: "won" }); ok(only(S, "visit", "wonLast"), "you have won", S); S = kinds({ end: "lost" }); ok(only(S, "visit", "lostLast"), "you have lost", S); S = kinds({}); ok(only(S, "visit"), "nothing special", S); S = kinds({}, { at: new Date(2027, 2, 3, 1, 30) }); ok(only(S, "visit", "late"), "in the middle of the night", S); S = kinds({}, { at: new Date(2027, 2, 3, 7) }); ok(only(S, "visit", "early"), "in the morning", S);
  S = kinds({ last: +new Date(2027, 2, 3, 12) }, { at: new Date(2027, 2, 3, 20) }); ok(only(S, "visit", "soon"), "twice in one day", S); S = kinds({ last: +new Date(2027, 1, 1) }); ok(only(S, "long"), "after a month", S); S = kinds({}, { at: new Date(2027, 11, 31, 22) }); ok(only(S, "eve"), "on the last evening of the year", S); S = kinds({ last: +new Date(2027, 11, 31, 20) }, { at: new Date(2028, 0, 1, 15) }); ok(only(S, "newyear"), "on the first day of the year", S);
  for (const v of [3, 10, 25, 50]) { S = kinds({ visits: v - 1 }); ok(only(S, "v" + v), `evening ${v}`, S); } S = kinds({}, {}, "back"); ok(only(S, "back"), "the game from last time goes on", S); S = kinds({ won: 6, lost: 1 }, {}, "again"); ok(only(S, "again", "youLead"), "one more, and you are ahead", S); S = kinds({ won: 1, lost: 6 }, {}, "again"); ok(only(S, "again", "sheLead"), "one more, and she is ahead", S); S = kinds({}, {}, "again"); ok(only(S, "again", "level"), "one more, and nobody is", S);
  // reloaded within a few minutes: no new evening
  const K = base({}), a = visit(K, { hands: 3 }), v = JSON.parse(K.vera).visits; visit(K, { at: new Date(a.time + 6e4), how: "back", hands: 1 }); ok(v === 6 && JSON.parse(K.vera).visits === 6, "loading the page again is no new evening", v);
  // whatever stands in the memory: she is there
  for (const x of ["null", "7", '"x"', "[]", '{"v":1}', '{"v":1,"said":5,"told":"x","later":[["nobody",1],7,["coffee",0]],"visits":-3,"won":"a","last":"b","days":null}', '{"v":1,"visits":4,"later":[["nobody",1]],"last":99999999999999}', '{"v":9,"visits":4}']) { let e = null; try { const K = { vera: x }; e = visit(K, { hands: 12, answer: () => 1 }); } catch (y) { ok(false, "she copes with " + x, y.message); } if (e) ok(e.hello.length > 0 && e.hello.every(l => l.t), "she still says hello with " + x, e.hello); }
}
{
  // what she says about how you play is true
  const run = (f, hands = 40) => { const S = {}; for (let i = 0; i < 12; i++) visit({}, { hands, play: f }).said.forEach(x => { const k = kindOf(x.id); S[k] = (S[k] || 0) + 1; }); return S; }, F = a => [{ i: 0, a }];
  let S = run(i => [F("fold"), 30, i % 2 ? "she" : "me", 200]); ok(S.folds > 5 && !S.raises && !S.calls && !S.quiet && !S.ahead && !S.behind && !S.sheStreak && S.even, "somebody who always folds", S); S = run(i => [F("raise"), 30, i % 2 ? "she" : "me", 200]); ok(S.raises > 5 && !S.folds && !S.calls, "somebody who always raises", S); S = run(i => [F("call"), 30, i % 2 ? "she" : "me", 200]); ok(S.calls > 5 && !S.folds && !S.raises, "somebody who always calls", S);
  S = run(i => [F("check"), 8, i % 2 ? "she" : "me", 200]); ok(S.quiet > 3 && !S.folds, "small pots", S); S = run(() => [F("check"), 30, "she", 60]); ok(S.sheStreak && !S.youStreak && S.ahead > 10 && !S.behind && !S.even, "she wins and wins", S); S = run(() => [F("check"), 30, "me", 340]); ok(S.youStreak && !S.sheStreak && S.behind > 10 && !S.ahead, "you win and win", S);
  for (let i = 0; i < 200; i++) { const e = visit({}, { hands: 12, play: j => [F("check"), 30, j < 2 ? "she" : "me", 200] }); for (const x of e.said) if (x.id === "ystreak2") ok(x.hand === 6, "4 in a row are 4 in a row", x.hand); }
}
console.log(bad ? `${bad} of ${n} checks failed` : `what Vera says: ${ALL.length} lines, ${STORIES.length} stories and ${ASKS.length} questions, all ${n} checks good`); process.exit(bad ? 1 : 0);
