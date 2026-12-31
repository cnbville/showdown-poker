/* The rules of the career, the written nights and the night train, without a page.
     node tools/test-career.js texts          everything in site/tales: are the people there who are named, do the marks exist, is it written like the rest of the school
     node tools/test-career.js nights 1       every written night with every answer, played to its end, saved and loaded after every hand
     node tools/test-career.js careers 40     careers by a good and by a bad player, so many nights each: does the money add up, does the table of the season
     node tools/test-career.js train 12       trips on the night train, and the conversations with the conductor */
const js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), Pe = js("people.js"), Ms = js("missions.js"), Nt = js("nights.js"), C = js("career.js"), Tr = js("train.js"), Rt = require("./career-rates.js"), Ng = require("./nights.js"), assert = require("assert"), me = 0;
const what = process.argv[2] || "texts", N = +process.argv[3] || 0; let bad = 0, n = 0; const ok = (c, t, x) => { n++; if (!c && bad++ < 30) console.log("BAD ", t, x === undefined ? "" : typeof x === "string" ? x.slice(0, 300) : JSON.stringify(x).slice(0, 500)); };
const same = (a, b) => { try { assert.deepStrictEqual(a, b); return true; } catch (e) { return false; } }, copy = x => JSON.parse(JSON.stringify(x));

/* ---------- the texts ---------- */
const NUMBER = /\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|fifty|hundred)\b/i, BRITISH = /\b(grey|colour|favourite|practise|practised|theatre|centre|neighbour|travelling|jewellery|realise|defence|petrol|lift button)\b/i;
function prose(t, at) {
  ok(typeof t === "string" && t.trim() === t && t.length > 3, at + ": there is a text", t); if (typeof t !== "string") return; const plain = t.replace(/\{!?[\w]+\?([^|{}]*)(?:\|([^{}]*))?\}/g, "$1 $2").replace(/\{@\w+\}/g, "Somebody");
  ok(!/[\u2013\u2014]/.test(t), at + ": no dashes between thoughts", t); ok(!/["]/.test(t), at + ": round quotation marks only", t); ok(!/ {2}/.test(t) && !/ [.,!?]/.test(t), at + ": no loose spaces", t); ok(!/[{}]/.test(plain), at + ": the marks are written right", t); ok(!NUMBER.test(plain), at + ": numbers from 2 on are digits", (plain.match(NUMBER) || [""])[0] + " in " + t); ok(!BRITISH.test(plain), at + ": American spelling", (plain.match(BRITISH) || [""])[0]);
  plain.split("\n").forEach(p => ok((p.match(/\u201c/g) || []).length === (p.match(/\u201d/g) || []).length, at + ": every quotation mark is closed", p)); ok(!/\b(amazing|epic|ultimate|legendary|incredible|unleash)\b/i.test(t), at + ": no big words", t);
}
function texts() {
  const books = Object.values(Nt.BOOK), marks = new Set(), used = new Set(), cards = {}, nos = {}, RULES = ["deep", "stack", "mine", "foe", "late", "ante", "btn", "gap", "gone", "come", "hot", "play", "masks", "secret", "hints", "mute", "clock", "bomb", "bonus", "jar", "price", "fix"]; let words = 0;
  const uses = t => { for (const m of String(t).matchAll(/\{!?(\w+)\?/g)) used.add(m[1]); }, count = t => { words += String(t).split(/\s+/).length; };
  for (const b of books) {
    ok(b.who.length === 5 && b.who.every(id => Pe.CAST[id] || id === "new"), b.id + ": 5 people", b.who); const at = id => b.who.includes(id);
    if (b.card) { const c = b.card; ok(/^[2-9TJQKA][shdc]$/.test(c.id) && !cards[c.id], b.id + ": a card of its own", c.id); ok(c.no >= 1 && c.no <= 52 && !nos[c.no], b.id + ": a number of its own", c.no); cards[c.id] = nos[c.no] = 1; prose(c.t, b.id + " card title"); prose(c.a, b.id + " card"); uses(c.a); count(c.a); }
    b.nights.forEach((x, k) => {
      const w = `${b.id} ${k + 1}`, r = x.rule || {}, rules = [r, ...(x.c ? x.c.o.map(o => o.rule || {}) : [])]; prose(x.t, w + " title"); ok(x.t.length < 36, w + ": the title is short", x.t); for (const f of ["a", "w", "l"]) { prose(x[f], `${w} ${f}`); uses(x[f]); count(x[f]); } prose(x.aim.t, w + " task"); count(x.aim.t); ok(/\.$/.test(x.aim.t), w + ": the task is a sentence", x.aim.t);
      ok(Nt.KINDS[x.aim.k], w + ": a task that exists", x.aim); for (const id of [x.aim.who, x.aim.over, x.aim.lost && x.aim.lost[0], ...(Array.isArray(x.aim.of) ? x.aim.of : x.aim.of ? [x.aim.of] : []), ...(x.aim.among || [])].filter(Boolean)) ok(at(id), w + ": the task is about somebody at the table", id);
      let h = 0; (x.ev || []).forEach(e => { ok(e.h > h && e.h < Nt.HANDS, w + ": things happen one after the other, before the last hand", e.h); h = e.h; ok(!e.who || Pe.CAST[e.who], w + ": somebody who exists", e.who); prose(e.t, w + " event"); uses(e.t); count(e.t); for (const m of e.t.matchAll(/\{@(\w+)\}/g)) ok(at(m[1]), w + ": a mask of somebody at the table", m[1]); });
      if (x.c) { prose(x.c.t, w + " question"); count(x.c.t); if (x.c.if) used.add(x.c.if); ok(x.c.o.length > 1, w + ": more than one answer"); x.c.o.forEach(o => { prose(o.l, w + " answer"); if (o.r) { prose(o.r, w + " what comes back"); count(o.r); } if (o.mk) marks.add(o.mk); if (o.lose) used.add(o.lose); }); }
      for (const y of rules) { for (const k in y) ok(RULES.includes(k), w + ": a rule that exists", k); for (const id of [y.foe && y.foe[0], y.gone && y.gone[0], y.come && y.come[0], y.btn && y.btn !== "me" && y.btn, y.gap && y.gap.split(":")[1], y.price && y.price[0], ...(y.hot || []), ...(Array.isArray(y.secret) ? y.secret : []), ...Object.keys(y.play || {}), ...Object.keys(y.fix && y.fix.with || {})].filter(Boolean)) ok(at(id), w + ": the rule is about somebody at the table", id);
        for (const f of Nt.facts(y)) ok(!/undefined|NaN|null/.test(f), w + ": the rule in words", f); if (y.fix) { const all = [y.fix.me, y.fix.run, ...Object.values(y.fix.with || {})].flatMap(s => s.match(/../g)); ok(new Set(all).size === all.length && all.every(c => /^[2-9TJQKA][shdc]$/.test(c)), w + ": the fixed cards are all different", all); } }
      if (x.back) used.add(x.back);
    });
  }
  Tr.TALKS.forEach(t => { const w = "conductor " + t.id; prose(t.t, w); count(t.t); ok(/^[a-z]{2,12}$/.test(t.id) && Tr.TALKS.filter(y => y.id === t.id).length === 1, w + ": an id of its own"); ok(t.o.length === 2, w + ": 2 answers"); t.o.forEach(([l, r]) => { prose(l, w); prose(r, w); count(l); count(r); }); if (t.if) { const [a, k] = t.if.split(":"); if (k) ok(Nt.BOOK[a] && k <= Nt.BOOK[a].nights.length, w + ": waits for a night that exists", t.if); else used.add(t.if); } });
  for (const u of used) ok(marks.has(u) || cards[u], "a mark that somebody sets, or a card that somebody has", u); console.log(`texts: ${books.reduce((a, b) => a + b.nights.length, 0)} nights, ${Tr.TALKS.length} conversations, ${words} words`);
}

/* ---------- playing ---------- */
const clean = X => { const x = copy(X); ok(same(x, copy(x)), "a table can be saved"); return x; };
// a table played to its end. After every hand it goes through the same door as a saved one
function played(X, R, o) {
  const before = X.T.seats.reduce((a, s) => a + Nt.had(s), 0); let extra = 0; const loose = X.rule && X.rule.price;
  Rt.play(X, { q: o.q, r: o.r, toward: o.toward, before() { C.before(X, R, o.r); }, ended() { C.ended(X, R); Ng.think(X, o.r); const sum = X.T.seats.reduce((a, s) => a + Nt.had(s), 0) + (X.jar || 0); extra = sum - before; if (!X.perks.length && X.mode === "night") ok(loose ? extra === 0 || extra === X.rule.price[1] : extra === 0, "chips neither appear nor vanish", { night: X.tale, hand: X.hand, extra }); ok(X.T.seats.every(s => s.stack >= 0), "nobody has less than nothing"); clean(X); const y = C.fix(copy(R)); ok(y && same(copy(y), copy(R)), "the career is the same after it was saved", y && Object.keys(R).filter(k => !same(copy(R[k]), copy(y[k])))); } });
  return X;
}
function nights() {
  for (const b of Object.values(Nt.BOOK)) b.nights.forEach((x, k) => { for (let c = x.c ? 0 : -1; c < (x.c ? x.c.o.length : 0); c++) for (let j = 0; j < (N || 1); j++) {
    const r = P.seeded(1000 * k + 17 * j + b.id.length * 7 + c), room = Pe.ROOMS.findIndex(y => y.id === b.id), R = C.fresh(Math.floor(r() * 1e9)); R.open = room; R.sc = room || k > 4 ? 1 : 0; R.m = 1e7; if (x.c && x.c.if) R.cards[x.c.if] = 1; R.wn[b.id] = [k, 0]; C.season(R, room); const i = k % R.sn.len; R.sn.k = i; ok(R.sn.w[i] === k || (R.sn.w[i] = k) >= 0, "the plan of the season"); const w = `${b.id} ${k + 1}${c < 0 ? "" : "abc"[c]}`;
    if (c >= 0) { ok(C.asks(R), w + ": there is a question"); const m = R.m; C.decide(R, c); ok(!C.asks(R), w + ": it is asked once"); ok(R.m - m === Math.round((x.c.o[c].m || 0) * Pe.ROOMS[room].buy), w + ": the money of the answer", R.m - m); }
    const T = C.tonight(R); ok(T.book && T.book.t === x.t && T.foe === b.who[k % 5], w + ": the right night and the right person", [T.foe, b.who[k % 5]]); const best = Nt.chair(T.foes, T.rule), X = C.sit(R, { k: "night", chair: 0 }, r); X.reading = true; if (best >= 0) { const [how, id] = T.rule.gap.split(":"), i = X.ids.indexOf(id); ok(how === "after" ? i === 5 : i === 1, w + ": your chair", X.ids); }
    ok(X.T.seats.length === 6 && X.ids.length === 6 && X.ids.slice(1).every(id => b.who.includes(id)), w + ": 6 at the table", X.ids); played(X, R, { q: .7, r, toward: T => r() < .9 && Ng.toward(T, X, r) }); ok(X.done && X.hand <= Nt.HANDS, w + ": it comes to an end", X.hand); ok(X.aim.ok !== 0 || !!Nt.KINDS[X.aim.k].end, w + ": the task is decided", X.aim);
    const S = C.leave(X, R, r); ok(S.tale && S.tale.k === k && [0, 1].includes(S.tale.ok), w + ": the report knows the story", S.tale); ok(R.wn[b.id][0] === k + 1 && !!(R.wn[b.id][1] >> k & 1) === !!S.tale.ok, w + ": it counts", R.wn[b.id]); const y = Nt.done(R, b.id); ok(y.told === k + 1 && y.did === S.tale.ok, w + ": the count of the place", y); ok(R.at === null && R.out === 0, w + ": nothing is left on the table", [R.at, R.out]);
    if (x.back && S.tale.ok) ok(R.cards[x.back] === undefined || R.cards[x.back] > 0, w + ": the card comes back", R.cards); for (const f of ["w", "l", "a"]) { const t = Nt.tell(x[f], R); ok(!/[{}|]/.test(t), w + ": the marks are gone when it is told", t); }
  } });
  // somebody goes home in the middle of the evening, but not when only one player would be left at the table
  const few = { rule: { gone: ["gus", 8] }, hand: 9, ids: ["you", "gus", "joy"], T: { seats: [{ stack: 9 }, { stack: 9 }, { stack: 0 }] } }, gus = few.T.seats[1]; Nt.stage(few); ok(gus.stack === 9, "the last one to play with stays", gus); few.T.seats[2].stack = 9; Nt.stage(few); ok(gus.stack === 0 && gus.kept === 9, "with 3 at the table somebody can go home", gus); console.log(`nights: ${n} checks`);
}
/* Careers: every night adds up */
function careers() {
  let all = 0, seasons = 0; for (const [q, seed] of [[.85, 5], [.2, 9]]) {
    const r = P.seeded(seed), R = C.fresh(seed * 77); let guard = 0, days = 0, wasOpen = 0;
    while (days < (N || 20) && !R.champ && guard++ < 4000) {
      if (R.now) { const s = C.scene(R.now); if (s) { const a = s.ask(R); ok(a && a.title && a.options.length > 1, "a scene has a question", R.now); C.choose(R, Math.floor(r() * a.options.length), r); } R.now = ""; continue; }
      if (R.ph === "break") { const i = Math.min(4, R.open); C.season(R, r() < .8 || !i ? i : i - 1); seasons++; ok(R.sn.who.length === 5 && new Set(R.sn.who).size === 5, "5 different people", R.sn.who); ok(R.sn.w.length === R.sn.len, "a plan for every night", R.sn.w); continue; }
      if (R.ph === "final") { const i = R.sn.r; ok(R.open >= wasOpen - 1 && R.open <= wasOpen + 1, "one door at a time", [wasOpen, R.open]); wasOpen = R.open; if (C.match(R, i) && R.m >= C.stake(R, i)) { const X = C.sit(R, { k: "duel", room: i }, r); X.reading = true; const m = R.m; played(X, R, { q, r }); const S = C.leave(X, R, r); all++; days++; ok(typeof S.w === "number" || S.won != null || X.win != null, "a match has a winner", S); if (X.win) ok(R.cards[Nt.BOOK[Pe.ROOMS[i].id].card.id] > 0, "the host gives you the card", R.cards); } C.rest(R); R.fin = R.fin && { ...R.fin, host: 0 }; wasOpen = R.open; continue; }
      if (C.broke(R)) { const m = C.help(R); ok(["loan", "sam", "quit"].includes(m), "somebody helps", m); continue; }
      if (C.asks(R)) { C.decide(R, Math.floor(r() * 2)); continue; } const sn = R.sn, k = sn.k, t = copy(sn.t), dbl = C.double(sn), money = R.m + R.out, w = sn.w[k], before = w >= 0 ? (R.wn[Pe.ROOMS[sn.r].id] || [0, 0])[0] : 0;
      const X = C.sit(R, { k: "night", chair: Math.floor(r() * 5) }, r); X.reading = true; ok(R.m >= 0, "you never owe the table anything", R.m); played(X, R, { q, r }); const S = C.leave(X, R, r); all++; days++;
      const won = Object.values(sn.t).reduce((a, x) => a + x[1], 0) - Object.values(t).reduce((a, x) => a + x[1], 0), lost = Object.values(sn.t).reduce((a, x) => a + x[2], 0) - Object.values(t).reduce((a, x) => a + x[2], 0), pts = Object.values(sn.t).reduce((a, x) => a + x[0], 0) - Object.values(t).reduce((a, x) => a + x[0], 0), cl = Object.values(sn.t).reduce((a, x) => a + x[3], 0) - Object.values(t).reduce((a, x) => a + x[3], 0);
      ok(won === lost && won <= 3, "whoever wins a match, somebody loses it", [won, lost]); ok(pts === 6 * dbl + cl, "3 matches, 2 points each, and the points for clean play", [pts, dbl, cl]); ok(sn.k === k + 1 && sn.res.length === k + 1, "the season goes on", [sn.k, k]); if (w >= 0) ok(R.wn[Pe.ROOMS[sn.r].id][0] >= before, "the story never goes back"); ok(R.m >= 0 && Number.isFinite(R.m) && Math.round(R.m) === R.m, "whole cents", R.m); void money; void S;
      ok(R.ph === (sn.k >= sn.len ? "final" : "season") || R.ph === "break", "the season ends after its last night", [R.ph, sn.k, sn.len]);
    } ok(guard < 4000, "a career never stands still", { ph: R.ph, now: R.now }); console.log(`career ${q}: ${days} evenings, room ${R.open}, ${C.usd(R.m)}, ${Object.values(R.cards).length} cards`);
  } console.log(`careers: ${all} evenings, ${seasons} seasons, ${n} checks`);
  // whatever lies in the storage: it is refused or repaired, and never stops anything
  const r = P.seeded(3), base = C.fresh(4), junk = [null, undefined, 0, -1, 1e99, NaN, "", "x", [], {}, [[]], { a: 1 }, true, "2c"]; C.season(base, 0); for (let i = 0; i < 4000; i++) { const x = copy(base), keys = Object.keys(x), k = keys[Math.floor(r() * keys.length)]; if (k === "v") continue; x[k] = junk[Math.floor(r() * junk.length)]; let y = null; try { y = C.fix(x); } catch (e) { ok(false, "a broken save stops the game", [k, x[k], e.message]); continue; } ok(y && C.fix(copy(y)) && same(copy(C.fix(copy(y))), copy(y)), "what was repaired stays repaired", k); if (y.ph === "season") { try { C.tonight(y); C.standings(y.sn); } catch (e) { ok(false, "a repaired career can be played", [k, e.message]); } } }
}
/* The train */
function train() {
  const r = P.seeded(21), said = [], R = C.fresh(8); let trips = 0; for (; trips < (N || 8); trips++) {
    const tr = Tr.fresh({ seed: 100 + trips, unit: 1000 }); let guard = 0; while (tr.now !== "home" && guard++ < 40) {
      const y = Tr.fix(copy(tr)); ok(y && same(y, copy(tr)), "a trip is the same after it was saved", [y, tr]); if (tr.now === "perk") { Tr.take(tr, tr.offer[Math.floor(r() * tr.offer.length)]); continue; }
      const t = Tr.talk(tr, said, R); if (t) { ok(!said.some(x => x.startsWith(t.id + ":")), "nothing is told twice", t.id); tr.talk = [tr.log.length, t.id, 1]; said.push(t.id + ":1"); ok(Tr.talk(tr, said, R) === t, "it stays until the next stop"); }
      const s = Tr.byId[tr.pick[Math.floor(r() * tr.pick.length)]]; Tr.board(tr, s.id); const X = Tr.sit(tr, s, r); X.reading = true; if (s.id === "half") ok(X.T.seats[1].name === "The conductor" && X.T.seats[1].mind, "the conductor thinks", X.T.seats[1]); Rt.play(X, { q: .9, r, before: X => Tr.before(X), ended: X => { Tr.ended(X); ok(!/undefined|NaN/.test(Tr.sofar(X)), "how far you are", Tr.sofar(X)); clean(X); } }); ok(X.done && typeof X.win === "boolean", s.id + ": it comes to an end", X.hand); Tr.arrive(tr, X);
    } ok(tr.now === "home", "a trip ends at home", tr);
  }
  const order = said.map(x => Tr.TALKS.findIndex(t => t.id === x.split(":")[0])); ok(order.every((x, i) => !i || x > order[i - 1]), "in the order in which they are written", order); R.cards["2c"] = 1; R.wn.bar = [7, 0]; const more = []; for (;;) { const t = Tr.talk({ log: [] }, [...said, ...more], R); if (!t) break; more.push(t.id + ":0"); } ok(Tr.TALKS.filter(t => t.if && !["2c", "bar:7"].includes(t.if)).every(t => !more.includes(t.id + ":0")) && more.includes("pencil:0") && more.includes("march:0"), "some of them wait until something has happened", more);
  console.log(`train: ${trips} trips, ${said.length} conversations, ${n} checks`);
}
({ texts, nights, careers, train })[what](); console.log(bad ? `${bad} problems` : "all good"); process.exit(bad ? 1 : 0);
