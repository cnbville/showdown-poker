/* Finds the hands for the tapes (site/js/tapes.js). The plan of a tape is in content/_tapes.js: who sits there, how they play and who is up to what. This tool plays whole evenings with those people until one of them shows the scheme clearly,
   cuts 7 to 9 hands out of it, and looks for 3 hands for your chair in which it changes the best move that you know the scheme. What it finds goes to content/_tapes.json and stays there: a change to bots.js does not change a tape.
     node tools/tapes.js cut <number or all> [evenings=500]
     node tools/tapes.js chair <number or all> [hands=6000]
     node tools/tapes.js label                   looks at the hands for your chair again, after a change to the coach
     node tools/tapes.js print <number>          the tape and the 3 hands, to read before the letter is written
   JOBS=2 in front of it leaves the other processors alone */
const js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), S = js("schemes.js"), Co = js("coach.js"), Tp = js("tapes.js"), fs = require("fs"), path = require("path"), os = require("os"), { fork } = require("child_process");
const FILE = path.join(__dirname, "../content/_tapes.json"), read = () => { try { return JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) { return {}; } };
const TEXT = require("../content/_tapes.js"), boxes = TEXT.boxes, PLAN = TEXT.tapes.map((c, k) => { const t = c.t.split(", ").map(s => s.split(" ")), at = w => t.findIndex(x => x[0] === w); return { bb: 100, H: 30, ...c, n: k + 1, ids: c.id.split(" ").filter(Boolean), t, who: c.who.split(" ").filter(Boolean).map(at), me: at(c.me), alt: c.alt.split(" ") }; });
const MOVE = { fold: "f", check: "k", call: "c", bet: "b", raise: "r" }, IDS = S.IDS, W = S.WAVE, own = id => Object.keys(S.LOOK).filter(k => k.replace(/\d$/, "") === id), up = e => e.a === "bet" || e.a === "raise", count = T => T.log.filter(e => MOVE[e.a]).length, copy = x => JSON.parse(JSON.stringify(x));
const top = c => B.TOP[P.codeOf(Tb.pairs(c))], idOf = (c, k) => c.half ? c.ids[0] : c.ids[k] || c.ids[0] || "";

/* ---------- one evening ---------- */
function room(c, seed) {
  const T = Tb.create({ kind: c.sng ? "sng" : "cash", stack: c.sng ? 1500 : c.bb * 2, per: c.sng ? 10 : 0, sb: 1, bb: 2, seed, ko: !!c.sng, seats: c.t.map(([name, style], i) => ({ name, style, you: !!c.you && i === c.me, stack: c.big && c.who.includes(i) ? Math.round(c.bb * 2 * c.big) : undefined })) });
  if (c.sng) T.prizes = [50, 30, 20]; T.seats.forEach(s => Object.assign(s, { base: s.style, temper: 0, gear: "", mood: null }));
  c.who.forEach((i, k) => { const id = idOf(c, k), s = T.seats[i]; if (!id) return; s.ploys = { [id]: .95 }; if (id === "role") s.turn = { style: "lag", at: Math.floor(c.H * .5) }; }); if (!T.seats.some(s => s.ploys)) T.seats.forEach(s => { s.ploys = {}; }); return T; // so that the notes are kept
}
/* The whole evening with everything that the notes say about it: for every hand how much it tells about every scheme (d) and which moves were counted (hit) */
function evening(c, g) {
  const seed = g * 17 + c.n, T = room(c, seed), r = P.seeded(seed * 31 + 7), idle = P.seeded(seed * 7 + 3), hands = [], rebuy = [], chips = 2 * c.bb, notes = () => T.seats.map((_, i) => Object.fromEntries(S.suspects(T, i).map(x => [x.id, x.w]))); let was = notes(), cnt = T.seats.map(() => ({}));
  for (let h = 0; h < c.H && !T.end; h++) {
    if (c.half && h === Math.floor(c.H / 2)) { const s = T.seats[c.who[0]]; s.ploys = { [c.ids[1]]: .95 }; s.style = s.base = "lag"; }
    if (!c.sng) T.seats.forEach((s, i) => { if (s.stack < .4 * chips) { s.bought += chips - s.stack; s.stack = chips; rebuy.push([h + 1, i]); } });
    const st = T.seats.map(s => s.stack), x = [], hear = () => { const y = S.said(T); if (y) x.push([count(T), y.i, y.t]); }; Tb.deal(T); hear();
    for (let k = 0; !T.over && k < 300; k++) {
      if (T.todo) { Tb.step(T); hear(); continue; } const i = T.turn, m = B.decide(T, i, r);
      if (c.idle && i === c.who[0] && m.a !== "fold" && idle() < .55 && !S.signs(T).some(z => z.i === i && z.k === T.log.length)) T.signs.l.push({ i, k: T.log.length, id: "", v: "", t: "*touches the watch" }); Tb.act(T, m.a, m.to || 0); hear();
    }
    if (!T.over) return null; S.watch(T, true); const now = notes(), R = T.result, ev = R.plots || [];
    const d = now.map((o, i) => { const z = {}; for (const id of new Set([...Object.keys(o), ...Object.keys(was[i])])) { const v = (o[id] || 0) - (was[i][id] || 0); if (Math.abs(v) > .01) z[id] = +v.toFixed(2); } return z; });
    const hit = T.seats.map((s, i) => { const o = {}, b = (s.book || {}).c || {}; for (const id in b) { const p = cnt[i][id] || [0, 0]; if (b[id][1] > p[1]) o[id] = [b[id][0] - p[0], b[id][1] - p[1]]; } cnt[i] = Object.fromEntries(Object.entries(b).map(([id, v]) => [id, v.slice(0, 2)])); return o; });
    const how = i => { const s = T.seats[i], L = T.log.filter(e => e.i === i && MOVE[e.a]); if (!s.pos) return " "; const z = L.some(e => e.s && up(e)) ? "b" : L.some(e => !e.s && up(e)) ? "r" : L.some(e => e.a === "call") ? "c" : L.some(e => e.a === "fold") ? "." : "k"; return R.net[i] > 0 ? z === "." ? "k".toUpperCase() : z.toUpperCase() : z; };
    hands.push({ h: T.hand, st, btn: T.btn, cards: T.seats.map(s => s.pos ? s.cards.join("") : ""), board: T.board.join(""), log: T.log.filter(e => MOVE[e.a]).map(e => [e.i, MOVE[e.a], e.to, e.s, e.n, e.pot, e.all ? 1 : 0]), pos: T.seats.map(s => s.pos), show: !!R.show, fold: T.seats.map(s => s.fold), net: R.net.slice(), pot: R.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0) / T.bb, l: [T.sb, T.bb, T.ante], x, ev, d, hit, how: T.seats.map((_, i) => how(i)), plots: T.seats.map(s => s.plot ? copy(s.plot) : null), moves: count(T) });
    was = now;
  }
  return { T, hands, g, rebuy, L: T.seats.map((_, i) => S.suspects(T, i)) };
}

/* ---------- the cut ---------- */
// what one hand says about a scheme of seat i: { v: how much, k: which sentence belongs to it (TELL in tapes.js) }
function tells(x, c, i, id, n) {
  const h = x.hands[n], hit = h.hit[i] || {}, d = h.d[i][id] || 0, mine = h.cards[i], o = { v: 0, k: "" }, ids = own(id).filter(k => hit[k] && hit[k][0] > 0), ev = h.ev.filter(e => e.i === i && e.id === id), how = h.how[i], t = mine ? top(mine) : 1, m = h.plots[i] || {}, big = h.log.some(e => e[0] === i && e[3] && /[br]/.test(e[1])), f = (v, k) => { if (v > o.v) { o.v = v; o.k = k; } };
  if (ids.length) { o.k = ids[0]; o.v = Math.max(d, .5); }
  if (id === "gears") { const w = Math.floor(n / W), busy = x.hands.slice(w * W, w * W + W).filter(z => /[crbCRB]/.test(z.how[i])).length >= 3; if (busy && /[crbCRB]/.test(how) && t > .3) f(1.5 + t, "gears:in"); if (!busy && how === "." && t < .22 && h.pos[i] !== "BB") f(2.2 - t * 3, "gears:out"); }
  if (id === "sleeper") { if (d > 1) f(4, "sleeper:up"); if (how === "." && t < .2 && n > 2) f(.9, "sleeper:out"); }
  if (id === "role") { const T0 = Math.floor(c.H * .5); if (n < T0 && h.x.some(y => y[1] === i && !/^\*/.test(y[2]))) f(1.6, "role:talk"); if (n < T0 && /[cC]/.test(how)) f(.9, "role:calls"); if (n >= T0 && /[bB]/.test(how)) f(1.4, "role:bets"); }
  if (id === "advert") { if (ev.some(e => e.k === "show")) f(5, "advert:show"); else if (x.hands.slice(0, n).some(z => z.ev.some(e => e.i === i && e.k === "show")) && big && d > .2) f(1.6, "advert:good"); }
  if (id === "shows") { if (ev.some(e => e.k === "show")) f(5, "shows:show"); else if (d > .3 && big) f(2.2, "shows:bluff"); }
  if (id === "needle") { if (ev.some(e => e.k === "start")) f(3, "needle:tease"); else if (d > .3 && big) f(2.2, "needle:good"); }
  if (id === "revenge") { if (ev.some(e => e.k === "start")) f(4, "revenge:start"); else if (ev.some(e => e.k === "end")) f(2.5, "revenge:end"); else if (d > .05 && m.foe) f(1.6, "revenge:after"); }
  if (id === "hunter") { if (h.x.some(y => y[1] === i && /looks at .* first/.test(y[2]))) f(2, "hunter:eye"); else if (d > .05 && /[rbRB]/.test(how)) f(1, "hunter:in"); }
  if (id === "rush" && ids.length) f(2, "rush"); if (/^(actor|truth|liar|clock|tell|dark|reach)$/.test(id) && d > .2) f(d, id); if (id === "lucky" && d > .2) f(1.2 + t, "lucky"); if (id === "pair" && d > .05) f(1 + d, "pair");
  if (/^(scale|mirror)$/.test(o.k)) { const e = h.log.filter(e => e[0] === i && e[3] && e[1] === "b" && !e[6]).map(e => e[4] / Math.max(1, e[5])).filter(y => y <= .37 || y > .85).pop(); o.k += e == null ? "" : e > .5 ? ":big" : ":small"; }
  if (o.v) { o.v += .25 * Math.min(3, h.pot / 15) + (h.show && !h.fold[i] ? .4 : 0) - .05 * Math.max(0, h.moves - 12); if (/^(steal|visit|isolate|early|guard)$/.test(id)) o.v += t * .9; } return o;
}
const LONG = /^(sleeper|gears|role|advert|shows|needle|revenge|hunter|rush|pair|score|ladder)$/; // these show in the evening as a whole
function pick(x, c) {
  const H = x.hands, L = [], K = [], tell = {}, want = c.ids.length > 1 ? 3 : 4, add = a => { (tell[a.n] = tell[a.n] || []).push(a); };
  c.who.forEach((i, k) => (c.half ? c.ids : [idOf(c, k)]).forEach((id, z) => {
    if (!id) return; let A = H.map((h, n) => ({ n, i, id, ...tells(x, c, i, id, n) })).filter(a => a.v > .4); if (c.half) A = A.filter(a => z ? a.n >= H.length / 2 : a.n < H.length / 2); A.sort((a, b) => b.v - a.v); const got = [], kinds = {};
    for (const a of A) { if (got.length >= want) break; if (L.some(l => l.n === a.n)) { got.push(a); add(a); continue; } if ((kinds[a.k] || 0) >= (A.some(b => b.k !== a.k) ? 3 : want)) continue; kinds[a.k] = (kinds[a.k] || 0) + 1; got.push(a); L.push(a); add(a); }
    if (id === "rush") got.slice(0, 3).forEach(a => { if (a.n && !L.some(l => l.n === a.n - 1)) { const w = { n: a.n - 1, i, id, v: .1, k: "rush:won" }; L.push(w); add(w); } }); K.push(got.length); // the hand before: a win that starts the streak
  }));
  // the other hands on the tape: nothing of it shows, best those that speak against the wrong answers
  const size = Math.min(9, Math.max(7, L.length + 2)), i0 = c.who.length ? c.who[0] : 0, rest = H.map((h, n) => { const alt = c.alt.reduce((a, id) => a + Math.max(0, ...c.who.map(i => h.d[i][id] || 0)), 0), act = h.log.filter(e => e[0] === i0 && e[1] !== "f").length; let v = -alt * 1.2 + (act ? 1 : 0) + .25 * Math.min(3, h.pot / 15) + (h.show ? .5 : 0) - .06 * Math.max(0, h.moves - 10); if (!act) v -= .6; if (c.luck) v += Math.max(0, Math.min(4, h.net[i0] / 40)); return { n, v }; }) // luck: the big wins belong on the tape
    .filter(a => !L.some(l => l.n === a.n) && !c.who.some((i, k) => c.ids.length && tells(x, c, i, idOf(c, k), a.n).v > .4 && !LONG.test(c.ids[0]))).sort((a, b) => b.v - a.v);
  for (const a of rest) { if (L.length >= size) break; if (L.filter(l => Math.abs(l.n - a.n) < 2).length > 1 && rest.length > 10) continue; L.push({ n: a.n, k: "", v: a.v }); } L.sort((a, b) => a.n - b.n); return { L, tell, K };
}
// how good is this tape? The true scheme has to stand out in the hands that are shown, the wrong answers must not, and nobody else may look guilty where the person has to be found
function judge(x, c, p) {
  const M = c.who.map((i, k) => { const ids = c.half ? c.ids : [idOf(c, k)], sum = id => p.L.reduce((a, l) => a + (x.hands[l.n].d[i][id] || 0), 0), whole = id => (x.L[i].find(z => z.id === id) || { w: 0 }).w; if (!ids[0]) { const worst = Math.max(0, ...x.L[i].map(z => z.w), ...IDS.map(sum)); return { m: 3 - worst * 1.5, worst }; } const mine = Math.min(...ids.map(id => LONG.test(id) ? Math.max(whole(id), sum(id)) : sum(id))), other = IDS.filter(id => !ids.includes(id)).map(id => [id, Math.max(sum(id), whole(id) * (c.alt.includes(id) ? 1 : .7))]).sort((a, b) => b[1] - a[1])[0]; return { m: Math.min(mine, 9) - Math.max(0, other[1]), mine, other }; });
  let inn = 0; if (c.ask !== "what") x.T.seats.forEach((s, i) => { if (c.who.includes(i)) return; const w = Math.max(0, ...x.L[i].map(z => z.w)); if (w > 3.4) inn += (w - 3.4) * .6; });
  const moves = p.L.reduce((a, l) => a + x.hands[l.n].moves, 0), shown = p.L.filter(l => x.hands[l.n].show).length, enough = Math.min(...(p.K.length ? p.K : [4])); let q = Math.min(3, ...M.map(z => z.m)) + .1 * Math.min(6, ...M.map(z => z.m)) - inn + .35 * Math.min(4, shown) - .03 * Math.max(0, moves - 85) + (enough >= (c.ids.length > 1 ? 2 : 3) ? 0 : -6) + (enough >= 4 ? .6 : 0); const i = c.who[0];
  if (c.luck) q += Math.min(4, x.hands.reduce((a, h) => a + h.net[i], 0) / 120); if (c.idle) { const n = p.L.reduce((a, l) => a + x.hands[l.n].x.filter(y => y[1] === i && /touches the watch/.test(y[2])).length, 0), m = (x.T.seats[i].book.m || {})["touches the watch"] || [0, 0, 0]; q += n >= 4 && m[0] > 2 && m[1] > 2 ? 2 : -5; }
  if (!c.sng && x.rebuy.some(r => c.who.includes(r[1]))) q -= 1.5; if (c.sng && x.hands.length < 24) q -= 3; return { q, M, inn, moves, shown };
}
function best(c, N) { let b = null; for (let g = 1; g <= N; g++) { const x = evening(c, g); if (!x || x.hands.length < 16) continue; const p = pick(x, c), j = judge(x, c, p); if (!b || j.q > b.j.q) b = { x, p, j }; } return b; }
/* What goes into the file: R, H and A of a tape (tapes.js). The wrong answers are taken from the plan as long as the evening speaks against them. Where it does not, another one of the same kind takes the place */
function pack(c, x, p) {
  const i = c.who.length ? c.who[0] : -1, book = i < 0 ? {} : (x.T.seats[i].book || {}).c || {}, w = id => i < 0 ? 0 : (x.L[i].find(z => z.id === id) || { w: 0 }).w, say = id => { const L = own(id).map(k => [...(book[k] || [0, 0]).slice(0, 2), k]).sort((a, b) => (b[1] > 1) - (a[1] > 1) || a[0] / Math.max(1, a[1]) - b[0] / Math.max(1, b[1]) || b[1] - a[1]); return L[0] || null; };
  const fine = id => { const a = say(id); return !c.ids.includes(id) && w(id) < 1.2 && (!a || a[1] < 2 && !a[0] || a[1] > 1 && a[0] / a[1] <= .5); }, part = c.ids.length ? S.BOOK[c.ids[0]].part : "after", r = P.seeded(c.n * 5 + 1), alt = c.alt.filter(fine), more = [...P.shuffle(IDS.filter(id => S.BOOK[id].part === part), r), ...P.shuffle(IDS.slice(), r)].filter(id => own(id).length && !c.alt.includes(id) && fine(id) && (say(id) || [0, 0])[1] > 1); while (alt.length < 4 && more.length) alt.push(more.shift());
  const H = p.L.map(l => { const h = x.hands[l.n], z = h.ev.filter(e => e.t).map(e => [e.i, e.t.replace(/\uFE0E/g, "")]), g = (p.tell[l.n] || []).map(a => [a.i, a.k]); return { h: h.h, b: h.btn, s: h.st, c: h.cards, m: h.board, a: h.log.map(e => e[0] + e[1] + (/[br]/.test(e[1]) ? e[2] : "")).join(" "), ...(h.x.length ? { x: h.x.map(y => [y[0], y[1], y[2].replace(/\uFE0E/g, "")]) } : {}), ...(z.length ? { z } : {}), ...(g.length ? { g } : {}), ...(h.l.join() === "1,2,0" ? {} : { l: h.l }) }; });
  return { g: x.g, alt: alt.slice(0, 4), R: c.t.map((_, i) => x.hands.map(h => h.how[i]).join("")), H, A: Object.fromEntries(alt.slice(0, 4).map(id => [id, say(id)]).filter(a => a[1])) };
}

/* ---------- the hands for your chair ---------- */
// what the coach would say to somebody who does not know the scheme
const blind = T => ({ ...T, seats: T.seats.map(s => { if (!s.out) return s; const z = { ...s }; delete z.out; if (s.face) z.style = z.base = s.face; return z; }) });
const act = (T, o) => o.best.a === "call" && Tb.legal(T).check ? "check" : o.best.a;
/* How much it is worth at this table to know it: the price of the move that somebody would make who does not. Before the flop there is only the grade. trap: the scheme says nothing here, and whoever thinks it does pays for it */
function gain(T, c) {
  const L = Tb.legal(T), o = Co.advise(T, 0, true), q = Co.advise(blind(T), 0, true), a = act(T, o), b = act(T, q), w = S.words(T, 0), near = (c.who.length ? c.who.map(j => Tp.at(c, j)) : T.seats.map((_, i) => i)).filter(i => i && !T.seats[i].fold && T.seats[i].pos), e = T.log.filter(e => up(e)).pop(), price = (x, to) => { if (T.street) return Co.cost(T, 0, x, to, true, o); const g = Co.grade(T, 0, x, to, true).grade; return g === "mistake" ? 1.4 : g === "ok" ? .3 : 0; };
  if (!near.length || !L.max || o.even) return null; const v = c.ids.length && a !== b ? price(b, q.best.to) : 0, r = { a, to: o.best.to, b, w: !!w, s: T.street, foes: T.seats.filter((s, i) => i && s.pos && !s.fold).length, facing: e && near.includes(e.i) ? 1 : 0, pot: Tb.pot(T), call: L.call, ...(c.ids.includes("score") ? { k: (x => x >= 12 ? 1 : x <= -10 ? -1 : 0)((T.seats[near[0]].from - T.seats[near[0]].bought) / T.bb) } : {}) }; if (v >= .7) return { ...r, v };
  if (a === b && (!w || !c.ids.length) && r.facing | !c.ids.length && (T.street || L.call)) { const x = ["fold", "call", "raise"].filter(z => z !== o.best.a && !(z === "fold" && L.check)).map(z => price(z === "call" && L.check ? "check" : z, z === "raise" ? o.target || L.min : 0)).sort((x, y) => x - y)[0]; if (x >= 1 && x < 9) return { ...r, v: x, trap: 1 }; } return null;
}
// plays hands at your table with the coach in your chair, and keeps every first decision that is worth something
function chairs(c, N, seed) {
  const T = Tp.table(c), r = P.seeded(seed * 13 + 1), out = [], full = i => Math.round(2 * c.bb * (c.big && c.who.includes(Tp.ring(c)[i]) ? c.big : 1)); T.r = seed * 7919 >>> 0;
  for (let n = 0; n < N; n++) {
    T.seats.forEach(s => { if (s.ploys && s.ploys.hunter) s.plot.prey = Tp.prey(c); });
    if (c.sng) { const w = c.who.map(j => Tp.at(c, j)), gone = c.pen ? Tp.at(c, c.t.findIndex(x => x[0] === c.pen)) : -1, free = T.seats.map((_, i) => i).filter(i => i && i !== gone && !w.includes(i)), p = free[Math.floor(r() * free.length)]; T.seats.forEach((s, i) => { s.stack = i === gone ? 0 : 2 * (i === p ? 3 + Math.floor(r() * 4) : 20 + Math.floor(r() * 30)); }); } // the last hour of a tournament: somebody is almost out, and the one who wrote the letter is out already
    else T.seats.forEach((s, i) => { if (c.bb < 20) s.stack = 2 * Math.round(c.bb * (.7 + .7 * r())); else if (s.stack < full(i) / 2 || s.stack > full(i) * 2) s.stack = full(i); }); const st = T.seats.map(s => s.stack), pl = T.seats.map(s => s.plot && Object.keys(s.plot).length ? copy(s.plot) : 0); Tb.deal(T); const h = { h: T.hand, b: T.btn, s: st, c: T.seats.map(s => s.cards.join("")), r: T.run.join(""), seed: T.r, ...(pl.some(Boolean) ? { pl } : {}), ...(c.ids.includes("score") ? { bt: T.seats.map(s => s.bought) } : {}) }, so = []; S.said(T); let took = false;
    for (let k = 0; !T.over && k < 300; k++) {
      if (T.todo) { Tb.step(T); S.said(T); continue; } const i = T.turn, L = Tb.legal(T); let m; if (i) { m = B.decide(T, i, r); if (m.a === "call" && L.check) m.a = "check"; } else { if (!took) { const g = gain(T, c); if (g) { took = true; out.push({ ...g, hand: { ...h, so: so.join(" "), q: copy(S.signs(T)).map(({ i, k, id, v, t, s }) => ({ i, k, id, v, t, ...(s == null ? {} : { s }) })) } }); } } const o = Co.advise(T, 0, true); m = { a: act(T, o), to: o.best.to }; }
      so.push({ fold: "f", check: "x", call: "c", raise: T.bet ? "r" : "b" }[m.a] + (m.a === "raise" ? m.to : "")); Tb.act(T, m.a, m.to || 0); S.said(T);
    }
    if (T.seats.some(s => s.ploys)) S.watch(T, true);
  } return out;
}
/* 3 of them: 2 in which knowing it changes the move, as different as possible, and 1 in which the scheme says nothing. Every one is put on the table again as the page does it, and has to be worth the same there */
function three(c, L) {
  // a hand in which nothing changes has to be a real question all the same: cards that look playable, or a price that is not clear at first sight
  const tempt = x => { if (x.s) return x.v < 4 ? 1.6 : x.v < 7 ? .6 : -.8; const t = top(x.hand.c[0]); return t > .3 ? -3 : t > .04 ? 2 : 0; };
  const again = x => { const y = { ...c, P: [x.hand] }, T = Tp.spot(y, 0); if (T.over || T.turn !== 0) return null; const g = gain(T, c); return g && !g.trap === !x.trap && g.a === x.a ? { ...x, ...g } : null; }, fair = x => (x.w ? 2.5 : 0) + (x.foes === 1 ? 1.2 : x.foes === 2 ? .3 : -.8) + (x.facing ? .8 : 0) + Math.min(2, x.pot / 25) - (x.hand.so.split(" ").length > 14 ? .6 : 0) + (x.s ? .5 : 0) + (x.trap ? tempt(x) : Math.min(4, x.v) * .5 - (x.v > 14 ? 2 : 0));
  const good = L.map(x => ({ ...x, f: fair(x) })).sort((a, b) => b.f - a.f), mine = good.filter(x => !x.trap), trap = good.filter(x => x.trap).sort((a, b) => (b.facing - a.facing) || b.f - a.f), out = [], take = (A, n, other) => { for (const x of A) { if (out.length >= n) return; if (out.some(y => y.hand === x.hand || other && (y.s === x.s && y.a === x.a && y.b === x.b || x.k != null && x.k === y.k))) continue; const z = again(x); if (z) out.push({ ...z, hand: x.hand }); } };
  if (c.ids.length) { take(mine.slice(0, 60), 2, true); take(mine.slice(0, 120), 2); take(trap.slice(0, 80), 3, true); take(mine.slice(0, 160), 3); } else take(trap.slice(0, 120), 3, true); take(good, 3); const r = P.seeded(c.n * 3 + 2); return P.shuffle(out, r);
}

// what every hand is about, for the words after it: tr: the scheme says nothing here, was: what somebody would do who does not know it
function label(c, P) { const y = { ...c, P }; return P.map((h, k) => { const g = gain(Tp.spot(y, k), c), o = { ...h }; delete o.tr; delete o.was; return !g ? { ...o, bad: 1 } : g.trap ? { ...o, tr: 1 } : { ...o, was: g.b }; }); }

/* ---------- to read ---------- */
const face = c => Tb.pairs(c).map(P.label).join(" ").replace(/\uFE0E/g, "");
function print(c, d) {
  const nm = i => c.t[i][0]; console.log(`\n### ${c.n} ${c.ids.join("+") || "nothing"} (${c.who.map(nm).join(", ") || "nobody"}), your chair: ${nm(c.me)}. Wrong answers: ${d.alt.map(id => `${id}${d.A[id] ? ` ${d.A[id][0]}/${d.A[id][1]}` : ""}`).join(", ")}`); d.R.forEach((s, i) => console.log("   " + nm(i).padEnd(11) + s));
  const y = { ...c, ...d }; d.H.forEach((h, k) => { const T = Tp.frame(y, k, Tp.last(y, k), 1); let st = 0; console.log(`   #${h.h} ${c.who.map(i => `${nm(i)} ${T.seats[i].pos} ${face(h.c[i])}`).join(", ")} | ${T.log.filter(e => MOVE[e.a]).map(e => { let s = ""; if (e.s !== st) { st = e.s; s = "/ "; } return s + (c.who.includes(e.i) ? "*" : "") + nm(e.i).slice(0, 5) + " " + MOVE[e.a] + (up(e) ? e.to : ""); }).join(" ")} | ${face(h.m)} | ${T.result.net.map((v, i) => v > 0 ? nm(i) + " +" + v : "").filter(Boolean).join(" ")}${T.result.show ? " shown: " + h.c.map((z, i) => T.seats[i].fold || !z ? "" : nm(i) + " " + face(z)).filter(Boolean).join(", ") : ""}${h.x ? " | " + h.x.map(v => nm(v[1]) + ": " + v[2]).join(" / ") : ""}${h.z ? " | after: " + h.z.map(v => nm(v[0]) + ": " + v[1]).join(" / ") : ""}${h.g ? "\n        => " + Tp.why(y, k).join(" ").replace(/\uFE0E/g, "") : ""}`); });
  (d.P || []).forEach((h, k) => { const T = Tp.spot(y, k), o = Co.advise(T, 0, true), g = gain(T, c) || {}; console.log(`   chair ${k + 1}: ${face(h.c[0])} | ${T.log.filter(e => MOVE[e.a]).map(e => T.seats[e.i].name.slice(0, 5) + " " + MOVE[e.a] + (up(e) ? e.to : "")).join(" ")} | ${face(T.board.join(""))} | pot ${Tb.pot(T)}, to call ${Tb.legal(T).call} | ${g.trap ? "it says nothing here" : `without it ${g.b}`} -> ${act(T, o)} ${o.best.to || ""}, worth ${(g.v || 0).toFixed(1)} | ${o.best.why.replace(/\uFE0E/g, "")}`); });
}
module.exports = { PLAN, boxes, label, read, evening, pick, judge, best, pack, chairs, three, gain, blind, act, print, FILE };

if (require.main === module) {
  const [, , what, which, N] = process.argv;
  if (what === "part") { const [, , , kind, n, m, k, out] = process.argv, c = PLAN[+n - 1]; if (kind === "cut") { const b = best(c, +m); process.send({ n: c.n, q: b.j.q, d: pack(c, b.x, b.p) }); } else process.send({ n: c.n, L: chairs(c, +m, c.n * 101 + +k * 7) }); }
  else if (what === "label") { const D = read(); PLAN.forEach(c => { if (D[c.n] && D[c.n].P) { D[c.n].P = label(c, D[c.n].P); const bad = D[c.n].P.filter(h => h.bad).length; if (bad) console.log(`${c.n}: ${bad} of ${D[c.n].P.length} hands are not worth it any more`); } }); fs.writeFileSync(FILE, JSON.stringify(D)); }
  else if (what === "print") { const D = read(); (which === "all" ? PLAN : [PLAN[+which - 1]]).forEach(c => D[c.n] && print(c, D[c.n])); }
  else {
    const cores = +process.env.JOBS || os.cpus().length, list = (which === "all" ? PLAN : which.split(",").map(n => PLAN[+n - 1])).filter(c => c.ask !== "duel"), cpus = cores, jobs = what === "cut" ? list.map(c => [c, +N || 500, 0]) : list.flatMap(c => Array.from({ length: list.length < 4 ? cpus : 1 }, (_, k) => [c, Math.round((+N || 6000) / (list.length < 4 ? cpus : 1)), k])), got = {}; let left = jobs.length;
    const run = () => { const j = jobs.shift(); if (!j) return; const [c, m, k] = j; fork(__filename, ["part", what, c.n, m, k].map(String)).on("message", r => { const D = read(); if (what === "cut") { D[c.n] = { ...(D[c.n] || {}), ...r.d }; fs.writeFileSync(FILE, JSON.stringify(D)); console.log(`${c.n} ${c.ids.join("+") || "nothing"}: quality ${r.q.toFixed(1)}, evening ${r.d.g}, wrong answers ${r.d.alt.join(" ")}`); } else { (got[c.n] = got[c.n] || []).push(...r.L); } }).on("exit", () => { left--; if (what === "chair" && !jobs.some(z => z[0] === c) && (got[c.n] || []).length) { const X = three(c, got[c.n]), D = read(); D[c.n] = { ...(D[c.n] || {}), P: label(c, X.map(x => x.hand)) }; fs.writeFileSync(FILE, JSON.stringify(D)); console.log(`${c.n} ${c.ids.join("+") || "nothing"}: ${got[c.n].length} found, ${X.map(x => `${x.trap ? "nothing changes" : x.b + " > " + x.a} ${"PFTR"[x.s]} ${x.v.toFixed(1)}`).join(" | ")}`); } run(); }); };
    for (let k = 0; k < cores; k++) run();
  }
}
