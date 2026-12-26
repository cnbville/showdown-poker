/* Showdown School poker engine: cards, hand evaluation, ranges, equity, outs.
   Plain script. In a browser it defines window.Poker; in Node it exports the same object. */
(function (root) {
"use strict";

const RANKS = "23456789TJQKA";
const SUITS = "shdc";
const SYM = { s: "\u2660\uFE0E", h: "\u2665\uFE0E", d: "\u2666\uFE0E", c: "\u2663\uFE0E" };
const SUITNAME = { s: "spades", h: "hearts", d: "diamonds", c: "clubs" };
const RNAME = { 1: "Ace", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten", 11: "Jack", 12: "Queen", 13: "King", 14: "Ace" };
const PLUR = { 1: "Aces", 2: "Twos", 3: "Threes", 4: "Fours", 5: "Fives", 6: "Sixes", 7: "Sevens", 8: "Eights", 9: "Nines", 10: "Tens", 11: "Jacks", 12: "Queens", 13: "Kings", 14: "Aces" };
const CATS = ["High card", "One pair", "Two pair", "Three of a kind", "Straight", "Flush", "Full house", "Four of a kind", "Straight flush"];
const POSITIONS = ["UTG", "HJ", "CO", "BTN", "SB", "BB"];
const POSNAME = { UTG: "Under the gun", HJ: "Hijack", CO: "Cutoff", BTN: "Button", SB: "Small blind", BB: "Big blind" };
// the same seats inside a sentence: "you are ...", "from ..."
const AT = { UTG: "under the gun", HJ: "in the hijack", CO: "in the cutoff", BTN: "on the button", SB: "in the small blind", BB: "in the big blind" };
const FROM = { UTG: "under the gun", HJ: "the hijack", CO: "the cutoff", BTN: "the button", SB: "the small blind", BB: "the big blind" };
const seatList = (list, word) => { const n = list.map(p => FROM[p]); return n.length < 2 ? n.join("") : `${n.slice(0, -1).join(", ")} ${word || "or"} ${n[n.length - 1]}`; };

const rv = c => RANKS.indexOf(c[0]) + 2;
const isCard = c => typeof c === "string" && c.length === 2 && RANKS.includes(c[0]) && SUITS.includes(c[1]);
const label = c => (c[0] === "T" ? "10" : c[0]) + SYM[c[1]];
const cardName = c => `${RNAME[rv(c)]} of ${SUITNAME[c[1]]}`;

function fullDeck() { const d = []; for (const r of RANKS) for (const s of SUITS) d.push(r + s); return d; }
function shuffle(a, rng) { rng = rng || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function newDeck(rng) { return shuffle(fullDeck(), rng); }
function deckWithout(dead) { const s = new Set(dead); return fullDeck().filter(c => !s.has(c)); }
// small seeded generator, so a "daily" set is the same for everyone on a given day
function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------- evaluation ---------- */
function straightHigh(m) {
  if (m & (1 << 14)) m |= 2; // the ace also plays low
  for (let h = 14; h >= 5; h--) { const need = 31 << (h - 4); if ((m & need) === need) return h; }
  return 0;
}
// Score of the best five-card hand inside 5 to 7 cards: [category, tiebreakers...]
function evaluate(cards) {
  const cnt = new Array(15).fill(0), sm = { s: 0, h: 0, d: 0, c: 0 }, sc = { s: 0, h: 0, d: 0, c: 0 };
  let mask = 0;
  for (const c of cards) { const v = rv(c); cnt[v]++; mask |= 1 << v; sm[c[1]] |= 1 << v; sc[c[1]]++; }
  let fs = null; for (const s of SUITS) if (sc[s] >= 5) fs = s;
  if (fs) { const sf = straightHigh(sm[fs]); if (sf) return [8, sf]; }
  const q = [], t = [], p = [], one = [];
  for (let v = 14; v >= 2; v--) { if (cnt[v] === 4) q.push(v); else if (cnt[v] === 3) t.push(v); else if (cnt[v] === 2) p.push(v); else if (cnt[v] === 1) one.push(v); }
  const others = (ex, n) => { const out = []; for (let v = 14; v >= 2 && out.length < n; v--) if (cnt[v] && !ex.includes(v)) out.push(v); return out; };
  if (q.length) return [7, q[0], ...others([q[0]], 1)];
  if (t.length && (t.length > 1 || p.length)) return [6, t[0], Math.max(t[1] || 0, p[0] || 0)];
  if (fs) { const out = []; for (let v = 14; v >= 2 && out.length < 5; v--) if (sm[fs] & (1 << v)) out.push(v); return [5, ...out]; }
  const st = straightHigh(mask); if (st) return [4, st];
  if (t.length) return [3, t[0], ...others([t[0]], 2)];
  if (p.length > 1) return [2, p[0], p[1], ...others([p[0], p[1]], 1)];
  if (p.length) return [1, p[0], ...others([p[0]], 3)];
  return [0, ...others([], 5)];
}
function cmp(a, b) { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; }
function combos(a, k) {
  const out = [];
  const rec = (s, cur) => { if (cur.length === k) { out.push(cur.slice()); return; } for (let i = s; i < a.length; i++) { cur.push(a[i]); rec(i + 1, cur); cur.pop(); } };
  rec(0, []); return out;
}
// Best hand with the five cards that make it (for showing which cards play)
function best(list) {
  if (list.length < 5) { const s = evaluate(list); return { score: s, cards: list.slice(), name: handName(s), cat: CATS[s[0]] }; }
  let bs = null, bc = null;
  for (const c of combos(list, 5)) { const s = evaluate(c); if (!bs || cmp(s, bs) > 0) { bs = s; bc = c; } }
  return { score: bs, cards: bc, name: handName(bs), cat: CATS[bs[0]] };
}
function handName(s) {
  switch (s[0]) {
    case 0: return `${RNAME[s[1]]} high`;
    case 1: return `Pair of ${PLUR[s[1]]}`;
    case 2: return `Two pair, ${PLUR[s[1]]} and ${PLUR[s[2]]}`;
    case 3: return `Three ${PLUR[s[1]]}`;
    case 4: return `Straight, ${RNAME[s[1]]} high`;
    case 5: return `Flush, ${RNAME[s[1]]} high`;
    case 6: return `Full house, ${PLUR[s[1]]} full of ${PLUR[s[2]]}`;
    case 7: return `Four ${PLUR[s[1]]}`;
    case 8: return s[1] === 14 ? "Royal flush" : `Straight flush, ${RNAME[s[1]]} high`;
  }
  return "";
}
function article(cat) { const c = cat.toLowerCase(); return /^(one|two|three|four)/.test(c) ? c : (/^[aeiou]/.test(c) ? "an " : "a ") + c; }
// a hand's name inside of a sentence: "a pair of kings", but "two pair, kings and nines" and "ace high". before: something follows it
const said = (name, before) => name.toLowerCase().replace(/^(pair|straight|flush|full|royal)/, "a $1") + (before && name.includes(",") ? "," : "");
const first = s => s[0].toUpperCase() + s.slice(1);
// Why hand w beats hand l, in plain words
function explain(w, l) {
  if (w.score[0] !== l.score[0]) return first(`${article(w.cat)} beats ${article(l.cat)}.`);
  if (w.name !== l.name && !w.score[0]) return `Neither has a pair, so the highest card decides: ${said(w.name)} beats ${said(l.name)}.`;
  if (w.name !== l.name) return `Both made ${article(w.cat)}, so the higher one wins: ${said(w.name, true)} beats ${said(l.name)}.`;
  let i = 1; while (w.score[i] === l.score[i]) i++;
  return `Both have ${said(w.name)}. ${w.score[0] === 5 ? "The next highest card of the flush" : "The next best card, called the kicker,"} decides it: ${RNAME[w.score[i]].toLowerCase()} beats ${RNAME[l.score[i]].toLowerCase()}.`;
}
// Showdown between players [{cards}] on a 5-card board
function showdown(board, players) {
  const res = players.map(p => best([...p.cards, ...board]));
  let top = res[0].score; res.forEach(r => { if (cmp(r.score, top) > 0) top = r.score; });
  const winners = res.map((r, i) => cmp(r.score, top) === 0 ? i : -1).filter(i => i >= 0);
  return { res, winners };
}

/* ---------- reading a hand after the flop ---------- */
function boardCat(board) {
  if (board.length >= 5) return best(board).score[0];
  const cnt = {}; board.forEach(c => cnt[rv(c)] = (cnt[rv(c)] || 0) + 1);
  const n = Object.values(cnt).sort((a, b) => b - a);
  if (n[0] === 4) return 7; if (n[0] === 3) return 3; if (n[0] === 2 && n[1] === 2) return 2; if (n[0] === 2) return 1; return 0;
}
function drawOf(hole, board) {
  if (board.length >= 5) return null;
  const all = [...hole, ...board];
  for (const s of SUITS) if (all.filter(c => c[1] === s).length === 4 && hole.some(c => c[1] === s)) return "flush draw";
  const vals = new Set(all.map(rv)), bv = new Set(board.map(rv)), fills = new Set();
  if (vals.has(14)) vals.add(1); if (bv.has(14)) bv.add(1);
  // every rank that would complete a straight with at least one of your own cards in it
  for (let lo = 1; lo <= 10; lo++) {
    const run = [0, 1, 2, 3, 4].map(k => lo + k), miss = run.filter(v => !vals.has(v));
    if (miss.length === 1 && run.some(v => vals.has(v) && !bv.has(v))) fills.add(miss[0] === 1 ? 14 : miss[0]);
  }
  return fills.size > 1 ? "straight draw" : fills.size ? "gutshot" : null; // 8 outs or 4
}
// Four to a flush or a straight on the table, so one card is enough for anybody. suit: which one, row: the highest straight one card makes
function fourUp(board) {
  const n = {}; let m = 0, row = 0; board.forEach(c => { n[c[1]] = (n[c[1]] || 0) + 1; m |= 1 << rv(c); });
  for (let r = 2; r < 15; r++) row = Math.max(row, straightHigh(m | 1 << r));
  return { suit: SUITS.split("").find(s => n[s] > 3) || "", row };
}
// how many cards of the suit are still out that are higher than yours
function higher(hole, board, suit) {
  const mine = Math.max(1, ...hole.filter(c => c[1] === suit).map(rv)); let n = 0; for (let r = 14; r > mine; r--) if (!board.includes(RANKS[r - 2] + suit)) n++; return n;
}
// In one sentence: what makes a strong hand for anybody because of the shared cards. "" when nothing like that is on the table
function danger(hole, board) {
  const s = evaluate([...hole, ...board]), { suit, row } = fourUp(board), a = r => (/^[AE]/.test(RNAME[r]) ? "an " : "a ") + RNAME[r].toLowerCase(), v = board.map(rv), bc = boardCat(board), twice = [...new Set(v.filter((r, i) => v.indexOf(r) !== i))].sort((x, y) => y - x);
  if (s[0] === 6 && bc === 3 && s[1] === twice[0] && s[2] < Math.max(...v.filter(r => r !== twice[0]))) return "Anybody with a higher pair beats you.";
  if (s[0] > 5) return ""; if (bc === 3) return "Anybody with a pair has a full house."; if (bc === 2) return `Anybody with ${twice.map(a).join(" or ")} has a full house.`;
  if (suit) {
    const one = SUITNAME[suit].slice(0, -1), on = board.filter(c => c[1] === suit).map(rv); if (s[0] < 5) return `Anybody with a ${one} has a flush.`;
    return !hole.some(c => c[1] === suit && rv(c) > Math.min(...on)) && on.length > 4 ? `Anybody with a ${one} higher than the ${RNAME[Math.min(...on)].toLowerCase()} beats you.` : higher(hole, board, suit) ? `Anybody with a ${one} higher than your ${RNAME[Math.max(...hole.filter(c => c[1] === suit).map(rv))].toLowerCase()} beats you.` : "";
  }
  if (!row || s[0] > 4) return ""; let m = 0; v.forEach(r => m |= 1 << r); const L = []; for (let r = 14; r > 1; r--) if (straightHigh(m | 1 << r) > (s[0] === 4 ? s[1] : 0)) L.push(a(r));
  return L.length ? `Anybody with ${L.join(" or ")} has a ${s[0] === 4 ? "higher " : ""}straight.` : "";
}
// strong, good, medium, draw, weak: how good your hand is, seen together with what the shared cards make by themselves
function classify(hole, board) {
  const b = best([...hole, ...board]), cat = b.score[0], bc = boardCat(board), draw = drawOf(hole, board), v = board.map(rv), times = r => v.filter(x => x === r).length;
  const one = Math.max(0, ...v.filter(r => times(r) === 1)), high = Math.max(...hole.map(rv)), top = [14, 13, 12].find(r => times(r) < 2); let cls = "weak"; // one: the highest card on the table without a partner there, top: the best side card that somebody can have
  if (cat === 1 && !bc) cls = b.score[1] >= one ? "good" : "medium";
  else if (cat === 2 && bc) { const own = b.score.slice(1, 3).find(r => times(r) < 2); cls = own ? own >= one ? "good" : "medium" : high === top && one < top ? "medium" : "weak"; } // the other pair is everybody's
  else if (cat === bc && (cat === 3 || cat === 7)) cls = high <= one || high < (cat === 3 ? top : 8) ? "weak" : cat === 7 && high === top ? "good" : "medium"; // only the side card counts
  else if (cat > 1 && cat > bc || cat > 3 && cmp(b.score, best(board).score) > 0) cls = "strong";
  if (draw && (cls === "medium" || cls === "weak" && draw !== "gutshot")) cls = "draw";
  // two pair or three of a kind on the table: full houses are near, so a straight or a flush is worth less, and so is a low full house
  if (cat === 4 || cat === 5) cls = bc === 3 ? "medium" : bc === 2 ? "good" : cls; else if (cat === 6 && times(b.score[1]) === 3 && b.score[2] < one) cls = "good";
  // the same with four to a flush or a straight on the table (measured: two pair beat 57% of all hands there)
  const { suit, row } = fourUp(board), out = suit ? higher(hole, board, suit) : 0;
  if (cat < 6 && (suit || row) && ["strong", "good", "medium"].includes(cls)) {
    if (cat === 5) cls = out < 2 ? cls : out < 5 ? "good" : "medium";
    else if (cat === 4) cls = suit ? "medium" : b.score[1] < row ? "good" : cls;
    else if (suit) cls = cls === "medium" ? "weak" : "medium";
    else cls = cat === 3 ? "good" : "medium";
  }
  return { cls, b, draw };
}

/* ---------- starting hands and ranges ---------- */
const R13 = "AKQJT98765432";
function codeOf(hole) {
  const [a, b] = hole.slice().sort((x, y) => rv(y) - rv(x));
  if (a[0] === b[0]) return a[0] + b[0];
  return a[0] + b[0] + (a[1] === b[1] ? "s" : "o");
}
function codeWords(code) {
  const r = c => RNAME[RANKS.indexOf(c) + 2];
  if (code.length === 2) return `a pair of ${PLUR[RANKS.indexOf(code[0]) + 2].toLowerCase()}`;
  return `${r(code[0])}-${r(code[1])} ${code[2] === "s" ? "suited" : "offsuit"}`;
}
function allCodes() {
  const out = [];
  for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) out.push(i === j ? R13[i] + R13[j] : i < j ? R13[i] + R13[j] + "s" : R13[j] + R13[i] + "o");
  return out;
}
const comboCount = code => code.length === 2 ? 6 : code[2] === "s" ? 4 : 12;
// "22+, A2s+, KTs+, A5s-A2s, AJo+, T9s, 77-55"
function parseRange(str) {
  const set = new Set(), ri = ch => R13.indexOf(ch);
  for (let tok of str.split(",").map(s => s.trim()).filter(Boolean)) {
    if (tok.includes("-")) {
      const [a, b] = tok.split("-");
      if (a.length === 2) { const lo = Math.max(ri(a[0]), ri(b[0])), hi = Math.min(ri(a[0]), ri(b[0])); for (let i = hi; i <= lo; i++) set.add(R13[i] + R13[i]); }
      else { const hiK = Math.min(ri(a[1]), ri(b[1])), loK = Math.max(ri(a[1]), ri(b[1])); for (let k = hiK; k <= loK; k++) set.add(a[0] + R13[k] + a[2]); }
      continue;
    }
    const plus = tok.endsWith("+"); if (plus) tok = tok.slice(0, -1);
    if (tok.length === 2) { if (plus) { for (let i = ri(tok[0]); i >= 0; i--) set.add(R13[i] + R13[i]); } else set.add(tok); continue; }
    if (plus) { for (let k = ri(tok[1]); k > ri(tok[0]); k--) set.add(tok[0] + R13[k] + tok[2]); } else set.add(tok);
  }
  return set;
}
// Simplified raise-first-in charts: 6-handed cash game, 100 big blinds, everyone folds to you.
const RFI_TEXT = {
  UTG: "55+, A9s+, A5s-A4s, KTs+, QTs+, JTs, T9s, AJo+, KQo",
  HJ: "33+, A7s+, A5s-A2s, K9s+, Q9s+, J9s+, T9s, 98s, ATo+, KJo+",
  CO: "22+, A2s+, K7s+, Q8s+, J8s+, T8s+, 97s+, 87s, 76s, 65s, A9o+, KTo+, QTo+, JTo",
  BTN: "22+, A2s+, K2s+, Q5s+, J7s+, T7s+, 96s+, 86s+, 75s+, 65s, 54s, A2o+, K8o+, Q9o+, J9o+, T9o, 98o",
  SB: "22+, A2s+, K5s+, Q7s+, J8s+, T8s+, 97s+, 87s, 76s, 65s, 54s, A5o+, K9o+, QTo+, JTo"
};
const RFI = {}; for (const k in RFI_TEXT) RFI[k] = parseRange(RFI_TEXT[k]);
const PREMIUM = parseRange("QQ+, AKs, AKo");
const STRONG = parseRange("TT+, AQs+, AJs, KQs, AQo+");
function rangePercent(set) { let n = 0; set.forEach(c => n += comboCount(c)); return Math.round(n / 1326 * 1000) / 10; }
// Which seats open this hand
function seatsFor(code) { return ["UTG", "HJ", "CO", "BTN", "SB"].filter(p => RFI[p].has(code)); }

/* ---------- equity ---------- */
// Exact when 3+ board cards are known, sampled otherwise. Returns {win, tie, lose, equity} as fractions.
function equity(hero, villain, board, opts) {
  board = board || []; opts = opts || {};
  const dead = [...hero, ...villain, ...board], deck = deckWithout(dead), need = 5 - board.length;
  let w = 0, t = 0, l = 0, n = 0;
  const run = extra => { const b = board.concat(extra); const a = cmp(evaluate(hero.concat(b)), evaluate(villain.concat(b))); if (a > 0) w++; else if (a < 0) l++; else t++; n++; };
  if (need === 0) run([]);
  else if (need <= 2) { for (const c of combos(deck, need)) run(c); }
  else {
    const iters = opts.iterations || 20000, rng = opts.rng || Math.random;
    for (let k = 0; k < iters; k++) {
      const pick = []; const used = new Set();
      while (pick.length < need) { const i = Math.floor(rng() * deck.length); if (!used.has(i)) { used.add(i); pick.push(deck[i]); } }
      run(pick);
    }
  }
  return { win: w / n, tie: t / n, lose: l / n, equity: (w + t / 2) / n, samples: n, exact: need <= 2 };
}
// Cards still in the deck that lift the hero to at least the target category
function outs(hero, board, targetCat) {
  const deck = deckWithout([...hero, ...board]);
  return deck.filter(c => evaluate([...hero, ...board, c])[0] >= targetCat);
}
const catIndex = name => CATS.findIndex(c => c.toLowerCase() === String(name).toLowerCase());
// Rule of 2 and 4 estimate vs the exact chance of hitting
function hitChance(nOuts, cardsToCome, unseen) {
  unseen = unseen || (cardsToCome === 2 ? 47 : 46);
  if (cardsToCome === 1) return nOuts / unseen;
  return 1 - ((unseen - nOuts) / unseen) * ((unseen - 1 - nOuts) / (unseen - 1));
}

/* ---------- board texture ---------- */
function texture(board) {
  const f = board.slice(0, 3), suits = {}, vals = f.map(rv).sort((a, b) => b - a);
  f.forEach(c => suits[c[1]] = (suits[c[1]] || 0) + 1);
  const maxSuit = Math.max(...Object.values(suits));
  const paired = new Set(vals).size < 3;
  const spread = vals[0] - vals[2], wheel = vals[0] === 14 && vals[1] <= 5 ? vals[1] - vals[2] : 99;
  const connected = !paired && (spread <= 4 || wheel <= 3);
  const tags = [];
  if (maxSuit === 3) tags.push("monotone"); else if (maxSuit === 2) tags.push("two-tone"); else tags.push("rainbow");
  if (paired) tags.push("paired");
  if (connected) tags.push("connected");
  const wet = maxSuit >= 2 && connected || maxSuit === 3 || (connected && spread <= 3);
  const kind = paired && maxSuit < 3 ? "paired" : wet ? "wet" : "dry";
  return { kind, tags, high: vals[0] };
}

const Poker = { RANKS, SUITS, SYM, SUITNAME, RNAME, PLUR, CATS, POSITIONS, POSNAME, AT, FROM, seatList, R13,
  rv, isCard, label, cardName, fullDeck, shuffle, newDeck, deckWithout, seeded,
  evaluate, cmp, combos, best, handName, article, said, explain, showdown,
  boardCat, drawOf, fourUp, higher, danger, classify, codeOf, codeWords, allCodes, comboCount, parseRange,
  RFI_TEXT, RFI, PREMIUM, STRONG, rangePercent, seatsFor,
  equity, outs, catIndex, hitChance, texture };
if (typeof module !== "undefined" && module.exports) module.exports = Poker; else root.Poker = Poker;
})(typeof self !== "undefined" ? self : this);
