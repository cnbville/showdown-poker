/* What happens in the career (career.js) and on the night train (train.js) when they are played? The balance of the money, the length of everything and the numbers that the pages say come from here.
     node tools/career-rates.js nights 200 1 .8     evenings in room 1 by somebody who decides like the coach 8 times out of 10: money, points, missions, reads, what the people there win
     node tools/career-rates.js try 200 1 .8        the same by somebody who goes for the missions on purpose
     node tools/career-rates.js duel 100 0 .8       matches against the host of room 0 (room 5: the last table)
     node tools/career-rates.js seasons 40 1 .8     whole seasons in room 1: the place at the end
     node tools/career-rates.js careers 10 .8       whole careers from the first night to the last table. With "trace" every evening is printed
     node tools/career-rates.js stops 100 .8        every stop of the train: how often its goal is reached
     node tools/career-rates.js trains 50 .8        whole trips on the train
   The rest of the decisions are made the way a beginner does it: mostly calling, sometimes betting too much, sometimes hiding. seed=5 starts somewhere else, "json" gives one line for adding up runs that were made side by side. */
const fs = require("fs"), path = require("path"), js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), Co = js("coach.js"), Hd = js("hard.js"), Pe = js("people.js"), Ms = js("missions.js"), Pk = js("perks.js"), C = js("career.js"), Sch = js("schemes.js"), { basics } = require("./basics.js"), Tr = fs.existsSync(path.join(__dirname, "../site/js/train.js")) ? js("train.js") : null;
// the tournaments live in a file with a page, so they are read out of it
const STOPS = (() => { const w = { UI: { $: 0, $$: 0 }, Store: {}, Poker: P, Table: Tb, PAGES: [] }; new Function("window", "document", fs.readFileSync(path.join(__dirname, "../site/js/circuit.js"), "utf8"))(w, { addEventListener() {} }); return Object.fromEntries(w.Circuit.STOPS.map(s => [s.id, s])); })();
const me = 0, count = T => T.log.filter(e => e.i >= 0 && !["sb", "bb", "ante", "bomb"].includes(e.a)).length, up = e => e.a === "bet" || e.a === "raise";
// a move by somebody who follows the coach in a share q of the decisions and otherwise plays like a beginner
// q below 0: somebody who knows the first courses and nothing else (basics.js)
function move(T, q, r, known) {
  if (q < 0) { const m = basics(T); return { a: m.a, to: m.a === "raise" ? Tb.fit(T, Math.round(m.to)) : 0 }; }
  if (r() < q) { const b = Co.advise(T, me, known).best; return { a: b.a, to: b.to }; } const s = T.seats[me], was = s.style, x = r(); s.style = x < .6 ? "station" : x < .85 ? "lag" : "rock"; const m = B.decide(T, me, r); s.style = was; return { a: m.a, to: m.to || 0 };
}
/* Somebody who has read the missions and goes for them where it makes some sense. Gives back a move, or nothing when the hand has nothing to do with them. ids: the missions that are open */
function attempt(T, ids, r) {
  const L = Tb.legal(T), g = T.street ? Ms.look(T, me, T.street) : 0, c = g & 7, cat = g >> 8, pot = Tb.pot(T), bet = f => ({ a: L.raise ? "raise" : L.check ? "check" : "call", to: L.raise ? Tb.fit(T, L.bet ? pot * f : T.bet * 3) : 0 }), has = id => ids.includes(id), seat = id => T.seats.findIndex(s => s.who === id), inn = id => { const i = seat(id); return i > 0 && !T.seats[i].fold; }, t = B.TOP[P.codeOf(T.seats[me].cards)], foes = T.seats.filter((s, i) => i && !s.fold).length, mine = T.log.filter(e => e.i === me && e.s && e.pot), led = st => mine.some(e => e.s === st && up(e)), last = T.log.filter(e => e.s === T.street && up(e)).pop();
  if (!T.street) {
    const st = Tb.story(T); if (has("rita1") && st.raises === 1 && T.seats[st.last].who === "rita" && t < .3) return bet(1); if (has("lasse1") && st.raises === 1 && t < .16 && r() < .6) return bet(1);
    if (has("frank1") && !st.raises && !st.limp.length && ["CO", "BTN", "SB"].includes(T.seats[me].pos) && t < .5) return { a: "raise", to: Tb.fit(T, 3 * T.bb) }; return null;
  }
  if (!L.call) {
    if (has("sam1") && c > 1 && T.street < 3) return bet(.5); if ((has("nico2") && inn("nico") || has("theo2")) && c > 2) return bet(1); if (has("otis2") && c > 1 && foes < 4) return { a: "check" };
    if (has("ivy1") && c > 1) return T.street > 1 && mine.some(e => e.a === "check") ? bet(.6) : { a: "check" }; if (has("marta2") && T.street > 1 && c > 1) return bet(.5); if (has("ivy2") && c === 1) return bet(.6); if (has("frank2") && foes < 3 && c < 2) return bet(.6);
    if (has("zoe2") && c < 2 && foes === 1 && T.street > 1) return bet(.7); if ((has("omar2") || has("zoe1") || has("theo1")) && c < 2 && foes === 1 && r() < .7) return bet(.7); return null;
  }
  if (has("nico1") && c > 1 && last && T.seats[last.i].who === "nico") return { a: "call" }; if (has("nico2") && c > 2 && inn("nico")) return bet(1); if (has("otis2") && c > 2) return { a: "call" };
  if (has("lou2") && c > 1 && last && T.seats[last.i].style === "lag" && L.call <= pot * .5) return { a: "call" }; if (has("ivy2") && c === 1 && r() < .4) return bet(1); return null;
}
// what somebody would say the last opponent holds: the likeliest group, or a guess
function guess(T, q, r, known) { if (T.game) { const i = T.seats.findIndex((s, i) => i !== me && !s.fold && s.pos); return i < 0 ? null : { i, s: T.street, v: r() < .5 ? Ms.truth(T, i, T.street)[0] : Math.floor(r() * 4) }; } const L = Hd.holds(T, known); if (!L.length) return null; const x = L[0], p = [x.p[0], x.p[1], x.p[2] + x.p[3], x.p[4]], v = r() < q ? p.indexOf(Math.max(...p)) : Math.floor(r() * 4); return { i: x.i, s: T.street, v }; }
/* One table from the first hand to the last. X: the table, o: { q, r, go: the missions to go for, ended(X): what happens after a hand } */
function play(X, o) {
  const { q, r } = o, Z = { n: 0, p: 0, net: 0, sq: 0, by: {}, hands: 0 }; X.n = 0; X.moves = 0; X.guessed = {}; const known = !X.mask;
  for (let guard = 0; guard < 500 && !X.done; guard++) {
    o.before(X); let T = X.T; X.g = []; Tb.deal(T, X.deal || undefined); C.dealt(X);
    while (!T.over) {
      Pk.face(X); Sch.said(T); if (T.todo) { Tb.step(T); continue; } const w = o.given && o.given(); if (w) { Tb.act(T, w.a, w.to); continue; } if (T.turn !== me) { const i = T.turn, m = B.decide(T, i, C.dice(X, T) || undefined); (o.watch || C.watch)(X, i, m.a, m.to); Tb.act(T, m.a, m.to); continue; }
      if (Pk.canSwap(X) && B.TOP[P.codeOf(T.seats[me].cards)] > .6 && X.hand > 3) Pk.swap(X, r);
      if (T.street && !X.read && X.reading && T.seats.filter((s, i) => i !== me && !s.fold).length === 1) X.read = guess(T, .85, r, known);
      const m = o.toward && o.toward(T) || o.go && r() < .85 && attempt(T, o.go(X), r) || move(T, q, r, known), d = !!o.blind && o.blind(), g = Co.judge(T, me, m.a, m.to || 0, known); X.g.push({ k: count(T), h: 0, ...g, ...(d ? { o: 1 } : {}) }); const v = d ? 0 : g.g === "best" ? 1 : g.g === "ok" ? .5 : 0; if (!d) X.moves++; X.n += v; Z.n++; Z.p += v; Tb.act(T, m.a, m.to || 0);
    }
    if (T.seats[me].pos) { const x = T.result.net[me] / T.bb; Z.net += x; Z.sq += x * x; Z.hands++; } T.seats.forEach((s, i) => { if (s.who && s.pos) { const y = Z.by[s.who] = Z.by[s.who] || [0, 0]; y[0] += T.result.net[i] / T.bb; y[1]++; } });
    o.ended(X); if (!T.plain) B.moods(T, r);
  }
  return Z;
}
// an evening of the career
function evening(R, o, q, r, go) {
  const X = C.sit(R, o, r); X.reading = C.seated(X); let x = 0; const Z = play(X, { q, r, go: go && (() => X.T.seats.filter(s => s.who && s.stack).map(s => (Ms.of(s.who, C.of(R, s.who).s) || {}).id).filter(Boolean)), before: X => C.before(X, R, r), ended(X) {
    C.ended(X, R); const T = X.T; if (X.mask) T.seats.forEach((s, i) => { if (i !== me && !s.known && !s.who && s.seen.n >= 8 && !X.guessed[i]) { X.guessed[i] = 1; s.known = true; C.guessed(X, R, r() < .6); } });
    if (C.offer(X, R, r)) C.answer(X, R, r() < .75 ? X.offer.good : !X.offer.good);
  } }); return { S: C.leave(X, R, r), X, Z };
}
// a season from the first night to the last, with the tournament in the middle for half of the players
function season(R, q, r, go, see) {
  while (R.ph === "season") {
    if (R.now) answer(R, r, see); if (C.broke(R)) { const h = C.help(R); if (see) see(`    broke: ${h}`); if (h === "quit") break; }
    if (R.shot && R.m > 2.5 * Pe.ROOMS[R.shot].buy) { const { S } = evening(R, { k: "guest", room: R.shot, chair: 0 }, q, r); if (see) see(`    guest ${C.sign(S.net)}`); continue; }
    const cp = C.cup(R); if (cp && R.m > 4 * C.fee(R.sn.r) && r() < .6) { const { S, X } = evening(R, { k: "cup", room: R.sn.r, stop: STOPS[cp] }, q, r); if (see) see(`    ${X.name}: place ${S.place}, ${C.sign(S.net)}`); continue; }
    if (C.asks(R)) C.decide(R, Math.floor(r() * C.spec(R).c.o.length));
    const N = C.tonight(R), { S, X, Z } = evening(R, { k: "night", chair: C.chairs(N.foes).indexOf("best") }, q, r, go); if (see) see(`${String(R.d - 1).padStart(4)} ${Pe.ROOMS[N.room].name} ${S.k + 1}/${R.sn.len} ${(S.special || X.special || "").padEnd(7)} against ${N.foe.padEnd(6)} ${["lost", "draw", "won "][S.w + 1]} ${String(S.res.you.c).padStart(5)} ${String(S.res[N.foe].c).padStart(5)} score ${S.score} points ${S.pts} place ${S.place} ${C.sign(S.net)}${S.won ? ` missions ${C.usd(S.won)} ${S.did.join(" ")}` : ""} now ${C.usd(C.total(R))} ${S.news.join(" ")}`);
  }
}
function answer(R, r, see) { const s = C.scene(R.now), o = s.ask(R).options, best = o.findIndex(x => x.grade === "best"), x = C.choose(R, r() < .6 && best >= 0 ? best : Math.floor(r() * o.length), r); if (see) see(`      ${s.id}: ${x.label} -> ${x.out}`); }
module.exports = { evening, play, move, guess, season };
if (require.main !== module) return;

const A = process.argv.slice(2), opt = A.filter(x => !/^[\d.]+$/.test(x)), [N = 100, a = 0, b] = A.filter(x => /^[\d.]+$/.test(x)).map(Number), mode = opt[0], json = opt.includes("json"), trace = opt.includes("trace"), seed = +((opt.find(x => x.startsWith("seed=")) || "=1").split("=")[1]), pc = (x, y) => y ? (x / y * 100).toFixed(0) + "%" : "-", mid = L => { const a = L.slice().sort((x, y) => x - y); return a.length ? `${a[0]} / ${a[a.length >> 2]} / ${a[a.length >> 1]} / ${a[Math.floor(a.length * .75)]} / ${a[a.length - 1]}` : "-"; };
const start = (R, room) => { R.open = room; R.sc = 1; R.m = 1e8; C.season(R, room); };
if (mode === "nights" || mode === "try") {
  const room = a, q = b == null ? .8 : b, r = P.seeded(seed * 7919 + room * 101 + Math.round(q * 1000)), o = { hands: 0, net: 0, sq: 0, n: 0, p: 0, by: {}, tries: {}, cost: 0, late: 0, reads: [0, 0], bets: [0, 0], nights: 0, me: [0, 0, 0, 0, 0, 0, 0, 0], w: [0, 0, 0], clean: {}, foe: {}, out: 0 }, was = [{}, {}];
  for (let k = 0; k < N; k++) {
    // what has been counted for a mission stays from evening to evening. When one is done it starts again, so that a number per evening comes out. The first missions in one half of the evenings, the second ones in the other
    const R = C.fresh(Math.floor(r() * 1e9)); start(R, room); R.sn.k = Math.floor(r() * 9); Pe.ROOMS[room].regs.forEach(id => { const x = was[k % 2][id] || {}; R.p[id] = { ...C.person(R, id), h: 9, s: k % 2, q: x.q || 0, on: x.on || 0 }; });
    const T0 = C.tonight(R), met = T0.foes.map(f => f.who).filter(Boolean), ch = C.chairs(T0.foes); let chair = ch.indexOf("best"); if (mode === "try" && room === 1 && k % 2) { const x = T0.foes.findIndex(f => f.who === "rita"); if (x >= 0) chair = (x + 1) % 5; }
    const { S, X, Z } = evening(R, { k: "night", chair }, q, r, mode === "try"); o.nights++; o.hands += Z.hands; o.net += Z.net; o.sq += Z.sq; o.n += Z.n; o.p += Z.p; o.cost += X.cost; o.late += X.late; o.reads[0] += S.reads[0]; o.reads[1] += S.reads[1]; o.bets[0] += R.bets[0]; o.bets[1] += R.bets[1]; R.me.forEach((x, i) => { o.me[i] += x; }); o.w[S.w + 1]++; if (X.broke) o.out++;
    for (const id in S.res) { const y = o.clean[id] = o.clean[id] || [0, 0]; y[1]++; if (S.res[id].clean) y[0]++; } { const y = o.foe[S.foe] = o.foe[S.foe] || [0, 0]; y[1]++; if (S.w > 0) y[0]++; } for (const id in Z.by) { const y = o.by[id] = o.by[id] || [0, 0]; y[0] += Z.by[id][0]; y[1] += Z.by[id][1]; }
    Pe.ROOMS[room].regs.filter(id => met.includes(id)).forEach(id => { const m = Ms.of(id, k % 2), t = o.tries[m.id] = o.tries[m.id] || [0, 0]; t[1]++; if (R.p[id].s > k % 2) { t[0]++; was[k % 2][id] = {}; } else was[k % 2][id] = { ...R.p[id] }; });
  }
  if (json) console.log(JSON.stringify(o)); else {
    console.log(`${Pe.ROOMS[room].name}, follows ${q}${mode === "try" ? " and goes for missions" : ""}: score ${(o.p / o.n * 100).toFixed(1)}, ${(o.net / o.hands * 100).toFixed(1)}bb per 100 (+-${(Math.sqrt(o.sq) / o.hands * 100).toFixed(1)}), swing ${Math.sqrt(o.sq / o.hands).toFixed(1)}bb, ${(o.n / o.nights).toFixed(1)} decisions, ${(o.late / o.nights).toFixed(1)} after the flop, gives away ${(o.cost / o.nights).toFixed(1)} chips a night, out of chips ${pc(o.out, o.nights)}`);
    console.log(`  match won ${pc(o.w[2], o.nights)}, lost ${pc(o.w[0], o.nights)}. Won against: ${Object.entries(o.foe).map(([id, [x, n]]) => `${id} ${pc(x, n)}`).join(", ")}. Clean play: ${Object.entries(o.clean).map(([id, [x, n]]) => `${id} ${pc(x, n)}`).join(", ")}`);
    console.log("  people, bb per 100:", Object.entries(o.by).map(([id, [x, n]]) => `${id} ${(x / n * 100).toFixed(0)}`).join(", ")); console.log("  nights for a mission:", Object.entries(o.tries).sort().map(([id, [x, n]]) => `${id} ${x ? (n / x).toFixed(1) : ">" + n}`).join(", "));
    const [n, v, u, bt, c, f, g] = o.me; console.log(`  reads right ${pc(...o.reads)} of ${(o.reads[1] / o.nights).toFixed(1)} a night. Plays ${pc(v, n)}, raises ${pc(u, n)}, folds to bets ${pc(g, f)}, bets not calls ${pc(bt, bt + c)}`);
  }
}
if (mode === "duel") {
  const room = a, q = b == null ? .8 : b, r = P.seeded(seed * 104729 + room * 31 + Math.round(q * 1000)); let w = 0, n = 0, p = 0; const L = [];
  for (let k = 0; k < N; k++) { const R = C.fresh(Math.floor(r() * 1e9)); start(R, Math.min(4, room)); R.ph = "final"; R.fin = { host: 1, last: 1 }; const { S, X, Z } = evening(R, { k: room === 5 ? "last" : "duel", room }, q, r); if (S.win) w++; L.push(X.hand); n += Z.n; p += Z.p; }
  if (json) console.log(JSON.stringify({ w, N, L, n, p })); else console.log(`${Pe.ROOMS[room].name}, follows ${q}: wins ${pc(w, N)} of ${N} matches, hands ${mid(L)}, ${(n / N).toFixed(1)} decisions, score ${(p / n * 100).toFixed(0)}`);
}
if (mode === "seasons") {
  const room = a, q = b == null ? .8 : b, r = P.seeded(seed * 1299709 + room * 31 + Math.round(q * 1000)), at = [0, 0, 0, 0, 0, 0, 0], pts = {}; let host = 0, m = 0, vouch = 0;
  for (let k = 0; k < N; k++) { const R = C.fresh(Math.floor(r() * 1e9)); start(R, room); if (opt.includes("first")) { R.sc = 0; C.season(R, 0); } const m0 = R.m; season(R, q, r, opt.includes("go"), trace && console.log); at[R.fin.place]++; if (R.fin.host) host++; vouch += C.vouched(R, room).length; m += (R.m - m0) / Pe.ROOMS[room].buy; C.standings(R.sn).forEach(x => { const y = pts[x.id] = pts[x.id] || [0, 0, 0]; y[0] += x.p; y[1] += x.w; y[2] += x.c; }); }
  console.log(`${Pe.ROOMS[room].name}, follows ${q}: place 1 to 6: ${at.slice(1).map(x => pc(x, N)).join(" ")}, plays the host ${pc(host, N)}, people who vouch ${(vouch / N).toFixed(1)}, money ${(m / N).toFixed(1)} seats`); console.log("  points, nights won, clean:", Object.entries(pts).map(([id, y]) => `${id} ${y.map(x => (x / N).toFixed(1)).join("/")}`).join(", "));
}
if (mode === "careers") {
  const q = a || .8, r = P.seeded(seed * 15485863 + Math.round(q * 1000)), out = [], go = opt.includes("go"), see = trace ? t => console.log(t) : null;
  for (let k = 0; k < N; k++) {
    const R = C.fresh(Math.floor(r() * 1e9)), S = { seasons: 0, hands: 0, down: 0, duels: 0, won: 0, trains: 0, gold: 0, loans: 0, sos: 0, quit: 0, doors: [] };
    for (let g = 0; g < 60 && !R.champ; g++) {
      let i = Math.min(4, R.open); while (i > 0 && R.m < 3 * Pe.ROOMS[i].buy) i--; C.season(R, i); S.seasons++; if (see) see(`--- season ${R.sc} in ${Pe.ROOMS[i].name}, ${C.usd(R.m)}`); season(R, q, r, go, see); if (R.fin.quit) S.quit++; if (R.fin.down) S.down++; if (R.fin.up) S.doors.push(R.sc);
      if (see) see(`    place ${R.fin.place}, prize ${C.usd(R.fin.prize)}: ${C.standings(R.sn).map(x => `${x.id} ${x.p} (${x.w}-${x.l})`).join(", ")}`); if (R.now) answer(R, r, see);
      const fight = () => { const j = R.sn.r === R.open || R.ph === "final" ? R.sn.r : R.open; if (C.match(R, j) && R.m >= C.stake(R, j)) { S.duels++; const { S: D } = evening(R, { k: "duel", room: j }, q, r); if (D.win) S.won++; if (D.door) S.doors.push(R.sc); if (see) see(`    match against ${Pe.ROOMS[j].boss}: ${D.win ? "won" : "lost"}, now ${C.usd(C.total(R))}`); } }; fight();
      if (R.fin.last && R.m >= Pe.ROOMS[5].buy) { const { S: D } = evening(R, { k: "last", room: 5 }, q, r); if (see) see(`    last table: place ${D.place}`); if (R.champ) break; } C.rest(R);
      if (Tr) { const t = Tr.trip(R, r, (X, o) => play(X, { q, r, ...o })); S.trains++; if (t.gold) S.gold++; if (see) see(`    train: ${t.k} stops, ${C.usd(t.home)}, brings ${R.perk || "nothing"}${t.gold ? " and the golden ticket" : ""}`); if (R.gold && !C.beaten(R, R.open) && R.open < 5) { const j = R.open; if (R.m >= C.stake(R, j)) { S.duels++; const { S: D } = evening(R, { k: "duel", room: j }, q, r); if (D.win) S.won++; if (D.door) S.doors.push(R.sc); if (see) see(`    golden ticket against ${Pe.ROOMS[j].boss}: ${D.win ? "won" : "lost"}`); } } }
    }
    S.hands = R.st.reduce((a, s) => a + s[0], 0); S.end = C.total(R); S.champ = !!R.champ; S.size = JSON.stringify(R).length; S.debt = R.debt; out.push(S); if (see) see(JSON.stringify(S));
  }
  if (json) console.log(JSON.stringify(out)); else { console.log(`follows ${q}${go ? " and goes for missions" : ""}: ${out.filter(x => x.champ).length} of ${N} win the last table within 60 seasons. Smallest / quarter / middle / three quarters / largest:`); for (const f of ["seasons", "hands", "down", "quit", "duels", "won", "gold", "size", "debt"]) console.log(`  ${f}: ${mid(out.map(x => x[f]))}`); [0, 1, 2, 3, 4].forEach(i => console.log(`  door ${i + 1} opens after season ${mid(out.map(x => x.doors[i]).filter(Boolean))}`)); }
}
if (mode === "stops" && Tr) Tr.STOPS.forEach((s, k) => { if (opt.find(x => x.startsWith("part=")) && k % 4 !== +opt.find(x => x.startsWith("part=")).slice(5)) return; const q = a || .8, r = P.seeded(seed * 31337 + k * 7 + Math.round(q * 1000)); let w = 0, h = 0; for (let j = 0; j < N; j++) { const X = Tr.sit({ perks: opt.filter(x => Pk.byId[x]), seed: Math.floor(r() * 1e9), k: 0 }, s, r); X.reading = true; play(X, { q, r, before: X => Tr.before(X, r), ended: X => Tr.ended(X) }); if (X.win) w++; h += X.hand; } console.log(`${s.id.padEnd(10)} ${pc(w, N).padStart(4)}  ${(h / N).toFixed(1).padStart(5)} hands  ${s.tier}  ${s.goal} ${s.need || ""} ${s.hands || ""}`); });
if (mode === "trains" && Tr) { const q = a || .8, r = P.seeded(seed * 27644437 + Math.round(q * 1000)), far = [0, 0, 0, 0, 0, 0, 0], h = []; let m = 0; for (let j = 0; j < N; j++) { const R = C.fresh(Math.floor(r() * 1e9)); R.m = 0; R.sc = 1; const t = Tr.trip(R, r, (X, o) => play(X, { q, r, ...o }), trace && console.log); far[t.k]++; h.push(t.hands); m += t.home / Pe.ROOMS[0].buy; } console.log(`follows ${q}: stops reached 0 to 6: ${far.map(x => pc(x, N)).join(" ")}, hands ${mid(h)}, brings home ${(m / N).toFixed(2)} seats`); }
