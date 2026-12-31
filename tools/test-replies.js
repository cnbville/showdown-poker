/* The charts after a raise, after an all-in and with few chips (site/js/replies.js): node tools/test-replies.js [show]
   Every one of the 960 charts stands, says what the coach says at that table, and makes sense next to the others: with more chips and against a tighter seat you go on with fewer hands, and hardly a chart
   has a hole, which is a hand that is folded while the same hand with a lower second card is played. Ace-six and ace-five do not count: ace-five can make a straight, so it often is the better one. show prints the shares and the holes. */
const path = require("path"), S = path.join(__dirname, "../site/js/"), R = require(S + "replies.js"), P = require(S + "poker.js"), B = require(S + "bots.js"), show = process.argv[2] === "show", t0 = Date.now(), K = P.R13;
let bad = 0, n = 0; const ok = (name, x, more) => { if (!x) { bad++; if (bad < 30) console.log("BAD", name, more === undefined ? "" : JSON.stringify(more).slice(0, 300)); } }, go = c => c.share.r + c.share.c, of = s => R.chart(s), KEYS = /^((HJ|CO|BTN|SB|BB)[<!](UTG|HJ|CO|BTN|SB)|(UTG|HJ|CO|BTN|SB)!)$/, seen = new Set(), holes = {};
ok("35 situations", R.FAMILIES.length === 35 && new Set(R.FAMILIES.map(R.family)).size === 35);
for (const F of R.FAMILIES) {
  ok("the name of " + R.family(F), KEYS.test(R.family(F)));
  for (const kind of Object.keys(R.KINDS)) for (const [k, st] of R.MODES[F.m].st.entries()) {
    const s = { ...F, kind, st }, c = of(s), key = R.keyOf(s), H = c.H; n++; ok("twice " + key, !seen.has(key)); seen.add(key);
    ok("all hands " + key, B.CODES.every(x => H[x] && /^r?c?f?$/.test(H[x].a) && H[x].a && H[x].a.includes(H[x].first))); ok("sum " + key, Math.abs(c.share.r + c.share.c + c.share.f - 1) < 1e-9, c.share); ok("aces " + key, !H.AA.a.includes("f")); ok("worst hands " + key, F.me === "BB" || ["SB", "BTN"].includes(F.me) && F.m === "in" || st < 8 || H["72o"].a === "f", H["72o"]);
    ok("words " + key, !/undefined|NaN|\bnull\b/.test(R.story(s)) && R.story(s).length < 330, R.story(s));
    // after an all-in more chips mean fewer hands, because the call risks more
    if (F.m === "jam" && k) { const more = of({ ...s, st: R.MODES[F.m].st[k - 1] }); ok("fewer chips, more hands " + key, go(c) >= go(more) - .012, [go(more), go(c)]); }
    for (let i = 0; i < 13; i++) for (let j = i; j < 12; j++) for (const x of i === j ? [""] : ["s", "o"]) { const a = K[i] + K[j] + x, b = i === j ? K[i + 1] + K[j + 1] : K[i] + K[j + 1] + x; if (H[a].a === "f" && !H[b].a.includes("f") && !/^A6/.test(a)) (holes[F.m] = holes[F.m] || []).push(`${key} ${a} ${b}`); }
  }
  // a later seat raises with more hands, so more of yours are good enough. The small blind is left out: it has one opponent and raises other hands
  const S6 = R.SEATS, i = S6.indexOf(F.by); if (i > 0 && F.by !== "SB") for (const st of R.MODES[F.m].st) { const a = of({ ...F, kind: "new", st }), b = of({ ...F, by: S6[i - 1], kind: "new", st }); ok(`a later raise, more hands ${R.family(F)}.${st}`, go(a) >= go(b) - .012, [go(b), go(a)]); }
  if (F.m === "in" && F.me !== "UTG") for (const st of R.MODES.in.st) { const a = of({ ...F, kind: "new", st }), b = of({ ...F, me: S6[S6.indexOf(F.me) - 1], kind: "new", st }); ok(`a later seat, more hands ${R.family(F)}.${st}`, go(a) >= go(b) - .012, [go(b), go(a)]); }
}
ok("960 charts", n === 960, n); for (const m of ["raise", "jam", "in"]) { const L = holes[m] || []; ok(`holes in ${m}`, L.length <= { raise: 6, jam: 12, in: 20 }[m], [L.length, ...L.slice(0, 6)]); if (show) console.log(m, L.length, "holes", L.slice(0, 40).join(", ")); }
if (show) for (const F of R.FAMILIES) console.log(R.family(F).padEnd(8), Object.keys(R.KINDS).map(kind => `${kind} ${R.MODES[F.m].st.map(st => { const c = of({ ...F, kind, st }).share; return F.m === "raise" ? `${Math.round(100 * c.r)}+${Math.round(100 * c.c)}` : Math.round(100 * (c.r + c.c)); }).join(" ")}`).join(" | "));
// the edge: a hand next to one that is played in another way
for (const s of [{ m: "raise", me: "BB", by: "BTN", kind: "new", st: 100 }, { m: "jam", me: "BTN", by: "UTG", kind: "rock", st: 10 }, { m: "in", me: "SB", by: "", kind: "lag", st: 8 }]) { const E = R.edge(s), { H } = of(s), r = c => K.indexOf(c[0]); ok("edge " + R.keyOf(s), E.length > 3 && E.length < 110 && E.every(c => B.CODES.some(d => d !== c && d[2] === c[2] && H[d].a !== H[c].a && Math.abs(r(d) - r(c)) + Math.abs(K.indexOf(d[1]) - K.indexOf(c[1])) <= 2)), E); }
console.log(`${n} charts, ${((Date.now() - t0) / 1000).toFixed(0)} s, ${bad ? bad + " problems" : "all good"}`); process.exit(bad ? 1 : 0);
