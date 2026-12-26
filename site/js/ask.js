/* Ask the coach: questions to Claude, who works with the school's own calculator, charts, lessons and table coach.
   Where Claude is not available (the Mac app, or signed out) the question is looked up in the lessons and the word list. */
(function () {
"use strict";
const { $, $$, esc, icon, say, capital } = window.UI, P = window.Poker, Tb = window.Table, B = window.Bots, Co = window.Coach, O = window.Oval, St = window.Store;
let sample = null, state = "wait", box = null, talk = [], about = null, ctrl = null, follow = true;
const ready = (async () => { try { sample = window.claude && window.claude.use ? await window.claude.use("sample") : null; } catch (e) { sample = null; } state = sample ? "on" : "off"; if (box) frame(); return sample; })();

/* ---------- the school as an index ---------- */
const STOP = new Set("the and for you your are what when how why who does did with that this from can could should would have has had not but its it's was were will than then them they there about into out over use mean means poker hand hands play player players explain tell give more".split(" "));
let shelf = null;
const plainText = x => typeof x === "string" ? x : Array.isArray(x) ? x.map(plainText).join(" ") : x && typeof x === "object" ? Object.entries(x).filter(([k]) => !["t", "id", "w", "g", "grade", "tag", "cards", "hero", "board"].includes(k)).map(([, v]) => plainText(v)).join(" ") : "";
const words = t => (t.toLowerCase().match(/[a-z0-9][a-z0-9'-]*/g) || []).filter(w => w.length > 1 && !STOP.has(w)), stem = w => w.replace(/(ing|ed|es|s)$/, "") || w;
function index() { return shelf || (shelf = window.School.courses.flatMap(c => c.lessons.map(l => ({ id: l.id, title: l.title, course: c.title, sum: l.summary || "", parts: [plainText(l.goals), ...l.blocks.map(plainText)].map(t => t.replace(/\*\*/g, "")).filter(t => t.length > 30) })))); }
function search(q, n) {
  const w = [...new Set(words(q).map(stem))]; if (!w.length) return { lessons: [], terms: [] }; const has = (t, x) => new RegExp("(^|[^a-z0-9])" + x.replace(/[^a-z0-9]/g, "\\$&"), "i").test(t);
  const lessons = index().map(l => { let s = 0, top = 0, best = ""; w.forEach(x => { if (has(l.title, x)) s += 7; if (has(l.sum, x)) s += 3; }); l.parts.forEach(t => { const k = w.filter(x => has(t, x)).length; if (k > top || k === top && k && t.length < best.length && t.length > 120) { top = k; best = t; } if (k) s += Math.min(1, .35 * k); }); return { id: l.id, title: l.title, course: l.course, summary: l.sum, text: best, s: s + top * 2.5 }; }).filter(l => l.s > 3).sort((a, b) => b.s - a.s).slice(0, n || 4);
  const low = q.toLowerCase(), terms = window.School.glossary.map(g => { const t = g.term.toLowerCase(), k = words(t).map(stem); return { ...g, s: low.includes(t) ? 10 + t.length : k.length && k.every(x => w.includes(x)) ? 6 : 0 }; }).filter(g => g.s).sort((a, b) => b.s - a.s).slice(0, 3);
  return { lessons, terms };
}

/* ---------- the tools Claude can call ---------- */
const SUITS = { "♠": "s", "♥": "h", "♦": "d", "♣": "c" };
function cardsOf(text, min, max) {
  const t = String(text || "").replace(/[♠♥♦♣]/g, x => SUITS[x]).replace(/10/g, "T"), list = (t.match(/[2-9tjqka][shdc]/gi) || []).map(c => c[0].toUpperCase() + c[1].toLowerCase());
  if (list.length < min || list.length > max) throw new Error(`${min === max ? min : `${min} to ${max}`} cards are needed, written like "Ah Kd"`); if (new Set(list).size < list.length) throw new Error("the same card appears twice"); return list;
}
const combos = codes => { const out = [], all = P.fullDeck(); for (let i = 0; i < 52; i++) for (let j = i + 1; j < 52; j++) if (codes.has(P.codeOf([all[i], all[j]]))) out.push([all[i], all[j]]); return out; };
const isType = t => /^\s*([2-9TJQKA])\1\s*$|^\s*[2-9TJQKA]{2}[so]?\s*$/i.test(String(t || ""));
// a type such as AK stands for suited and offsuit together
const typesOf = t => { const s = String(t).trim().replace(/10/g, "T").toUpperCase().replace(/([SO])$/, x => x.toLowerCase()), hit = P.allCodes().filter(c => c === s || c.slice(0, 2) === s || c.slice(0, 2) === s[1] + s[0] && s.length === 2 || c === s[1] + s[0] + (s[2] || "")); if (!hit.length) throw new Error(`"${t}" is not a hand type such as AKs, QTo or 77`); return new Set(hit); };
function chance(i) {
  const board = cardsOf(i.board, 0, 5), mine = isType(i.hand) ? combos(typesOf(i.hand)) : [cardsOf(i.hand, 2, 2)], n = Math.max(1, Math.min(5, i.opponents || 1)), wide = !i.against || /any|random/i.test(i.against), codes = wide ? null : P.parseRange(String(i.against).replace(/10/g, "T")); if (codes && !codes.size) throw new Error('write the range like "TT+, AQs+, KQo"'); const theirs = codes ? combos(codes) : null;
  const deck = P.fullDeck().map(c => Tb.ID[c]), bd = board.map(c => Tb.ID[c]), A = mine.map(h => h.map(c => Tb.ID[c])), V = theirs && theirs.map(h => h.map(c => Tb.ID[c])), rng = P.seeded(7); let win = 0, done = 0;
  for (let k = 0; k < 60000 && done < 24000; k++) {
    const h = A[Math.floor(rng() * A.length)], used = new Set(bd); if (h.some(c => used.has(c))) continue; h.forEach(c => used.add(c)); const foes = []; let ok = true;
    for (let j = 0; j < n && ok; j++) { let v = null; if (V) { for (let q = 0; q < 12 && !v; q++) { const x = V[Math.floor(rng() * V.length)]; if (!used.has(x[0]) && !used.has(x[1])) v = x; } if (!v) ok = false; } else { v = []; while (v.length < 2) { const c = deck[Math.floor(rng() * 52)]; if (!used.has(c) && !v.includes(c)) v.push(c); } } if (v) { v.forEach(c => used.add(c)); foes.push(v); } } if (!ok) continue;
    const run = bd.slice(); while (run.length < 5) { const c = deck[Math.floor(rng() * 52)]; if (!used.has(c)) { used.add(c); run.push(c); } } const me = Tb.rank([...h, ...run]); let top = 0, ties = 1; for (const f of foes) { const r = Tb.rank([...f, ...run]); if (r > top) top = r; if (r === me) ties++; } if (me > top) win++; else if (me === top) win += 1 / ties; done++;
  }
  if (done < 500) throw new Error("these cards do not fit together"); return { win_chance: Math.round(win / done * 1000) / 10 + "%", against: wide ? `${n} opponent${n > 1 ? "s" : ""} with any two cards` : `${n} opponent${n > 1 ? "s" : ""} with ${i.against} (${P.rangePercent(codes)}% of all hands)` };
}
// Omaha, Omaha hi-lo, short deck and razz: the hand somebody has, and how much of the pot it wins against another one
function others(i) {
  const X = window.Others, g = String(i.game || "").toLowerCase(), razz = /razz/.test(g), short = /short/.test(g), hilo = /hi/.test(g), n = short ? 2 : 4; if (!razz && !short && !/omaha/.test(g)) throw new Error("game must be omaha, omaha hi-lo, short deck or razz");
  if (razz) { const c = cardsOf(i.hand, 5, 7), a = X.low(c), t = i.against ? X.low(cardsOf(i.against, 5, 7)) : null; return { best_low: a.name, cards: a.cards.map(P.label).join(" "), ...(t ? { opponent: t.name, winner: P.cmp(a.score, t.score) < 0 ? "you" : P.cmp(a.score, t.score) ? "opponent" : "split" } : {}) }; }
  const h = cardsOf(i.hand, n, n), b = cardsOf(i.board, 0, 5), v = i.against ? cardsOf(i.against, n, n) : null; cardsOf([...h, ...b, ...(v || [])].join(" "), 2, 13); if (b.length === 1 || b.length === 2) throw new Error("the board has 0, 3, 4 or 5 cards"); if (short && [...h, ...b, ...(v || [])].some(c => "2345".includes(c[0]))) throw new Error("short deck has no cards below six");
  const high = short ? X.short : X.omaha, out = {}; if (b.length > 2) { const x = high(h, b); out.best_hand = x.name; out.cards = x.cards.map(P.label).join(" "); if (hilo) out.best_low = (X.low8(h, b) || { name: "none" }).name; }
  if (v) { const deck = (short ? X.SHORT : P.fullDeck()).filter(c => ![...h, ...b, ...v].includes(c)), rng = P.seeded(5), need = 5 - b.length, N = need ? short ? 5000 : 1500 : 1; let sum = 0; for (let k = 0; k < N; k++) { const run = b.slice(); while (run.length < 5) { const c = deck[Math.floor(rng() * deck.length)]; if (!run.includes(c)) run.push(c); } const s = P.cmp(high(h, run).score, high(v, run).score), top = s > 0 ? 1 : s ? 0 : .5; if (!hilo) { sum += top; continue; } const l = X.low8(h, run), m = X.low8(v, run); sum += !l && !m ? top : top / 2 + (!m ? .5 : !l ? 0 : P.cmp(l.score, m.score) < 0 ? .5 : P.cmp(l.score, m.score) ? 0 : .25); } out.share_of_the_pot = Math.round(sum / N * 100) + "%"; }
  return out;
}
const STYLE = { "loose passive": "station", "tight passive": "rock", "loose aggressive": "lag", "tight aggressive": "tag" };
// a situation told in words becomes a table. Seats that are not named fold before the flop and check after it
function situation(i) {
  const n = Math.max(2, Math.min(6, Math.round(i.players || 6))), pos = Tb.POS[n], me = String(i.seat || "").toUpperCase(), bb = 2, hero = cardsOf(i.hand, 2, 2), board = cardsOf(i.board, 0, 5); if (!pos.includes(me)) throw new Error(`seat must be one of ${pos.join(", ")} with ${n} players`); if (board.length === 1 || board.length === 2) throw new Error("the board has 0, 3, 4 or 5 cards"); cardsOf([...hero, ...board].join(" "), 2, 7);
  const deep = Math.max(3, Math.min(400, i.stack_bb || 100)), T = Tb.create({ kind: "cash", stack: deep * bb, sb: 1, bb, seed: 1, btn: 0, seats: pos.map(p => ({ name: p === me ? "You" : p, style: p === me ? "" : STYLE[String(i.opponents_style || "").toLowerCase()] || "", you: p === me, stack: Math.round(deep * bb) })) });
  const rest = P.shuffle(P.fullDeck().filter(c => !hero.includes(c) && !board.includes(c)), P.seeded(4)), run = board.slice(), cards = pos.map(p => p === me ? hero : [rest.pop(), rest.pop()]); while (run.length < 5) run.push(rest.pop()); Tb.deal(T, { btn: 0, cards, run });
  const on = () => { while (T.todo === "street" && T.board.length < Math.max(board.length, 0)) Tb.step(T); }, idle = () => Tb.act(T, T.street ? "check" : "fold");
  for (const m of (Array.isArray(i.moves) ? i.moves : []).slice(0, 40)) {
    const seat = String(m.seat || "").toUpperCase(), a = String(m.move || "").toLowerCase(); on(); if (!pos.includes(seat)) throw new Error(`${m.seat} is not a seat here`); let k = 0; while (T.turn >= 0 && T.seats[T.turn].pos !== seat && k++ < 6) { idle(); on(); } if (T.turn < 0) throw new Error(`${seat} cannot act there: the betting round is over${T.board.length < 5 ? " and the next card is not on the board you gave" : ""}`);
    if (/^all/.test(a)) Tb.act(T, "raise", 1e9); else if (/^(bet|raise)/.test(a)) { if (!(m.to_bb > 0)) throw new Error("a bet or raise needs to_bb"); Tb.act(T, "raise", Tb.fit(T, Math.round(m.to_bb * bb))); } else if (a === "fold" || a === "check" || a === "call") Tb.act(T, a); else throw new Error("a move is fold, check, call, bet, raise or all-in");
  }
  on(); let k = 0; while (T.turn >= 0 && !T.seats[T.turn].you && k++ < 6) { idle(); on(); } if (T.turn < 0 || !T.seats[T.turn].you) throw new Error("after these moves it is not your turn"); return T;
}
function decide(i) {
  const T = situation(i), me = T.turn, L = Tb.legal(T), o = Co.advise(T, me, !!i.opponents_style), bb = x => Math.round(x / T.bb * 10) / 10 + "bb", g = o.best;
  return { best_move: L.check && g.a === "call" ? "check" : g.a === "raise" && !T.bet ? "bet" : g.a, size: g.to ? bb(g.to) : undefined, reason: g.why, you_hold: T.board.length ? Co.describe(T.seats[me].cards, T.board) : P.codeOf(T.seats[me].cards), pot: bb(L.check ? Tb.pot(T) : Tb.reach(T, me, L.call)), to_call: bb(L.call), win_chance: o.E == null ? undefined : Math.round(o.E * 100) + "%", grades: { ...(L.check ? {} : { fold: o.fold && o.fold.grade }), [L.check ? "check" : "call"]: o.call && o.call.grade, [T.bet ? "raise" : "bet"]: o.raise && o.raise.grade } };
}
const text = d => ({ type: "string", description: d }), num = d => ({ type: "number", description: d }), form = (props, need) => ({ type: "object", properties: props, required: need });
const TOOLS = [
  { name: "win_chance", description: "The chance that a hand wins at the showdown, counted by dealing the rest thousands of times.", inputSchema: form({ hand: text('Two cards such as "Ah Kd", or a hand type such as "AKs", "QTo", "77"'), board: text('The shared cards so far, such as "Kh 7d 2c". Empty before the flop'), against: text('What the opponent may hold: a range such as "QQ+, AKs", or two hand types. Empty for any two cards'), opponents: num("How many opponents, 1 to 5") }, ["hand"]), execute: chance },
  { name: "decision", description: "What the school's table coach would do in a concrete situation, with a grade for every option. Use it whenever somebody asks what to do with a certain hand.", inputSchema: form({ hand: text('Your two cards, such as "Ah Qd"'), seat: text("Your seat: UTG, HJ, CO, BTN, SB or BB"), board: text("The shared cards on the table now. Empty before the flop"), moves: { type: "array", description: "Every move so far in order, yours included, all streets. Seats left out fold before the flop and check after it", items: form({ seat: text("Seat of the player who moves"), move: { type: "string", enum: ["fold", "check", "call", "bet", "raise", "all-in"] }, to_bb: num("For a bet or raise: the total for this street in big blinds") }, ["seat", "move"]) }, players: num("Players at the table, 2 to 6. Usually 6"), stack_bb: num("Stacks in big blinds. Usually 100"), opponents_style: { type: "string", enum: Object.keys(STYLE), description: "Only if known" } }, ["hand", "seat"]), execute: decide },
  { name: "search_school", description: "Finds lessons and word explanations of the school on a subject. Returns lesson ids for links.", inputSchema: form({ query: text("A few key words, such as 'big blind defense'") }, ["query"]), execute: i => { const r = search(String(i.query), 4); return { lessons: r.lessons.map(l => ({ id: l.id, title: l.title, course: l.course, text: l.text.slice(0, 420) })), words: r.terms.map(g => ({ term: g.term, meaning: g.def })) }; } },
  { name: "check_hand", description: "Puts a hand that the student really played into the school's page \"Check a hand\" and returns the table coach's grade for every move the student made. Use it when somebody tells a hand from their own game. All amounts in the chips they named.", inputSchema: form({ players: num("Players dealt in, 2 to 6. With more, leave out the ones who folded first"), seat: text("The student's seat: UTG, HJ, CO, BTN, SB or BB"), hand: text('The student\'s two cards, such as "Ah Qd"'), small_blind: num("Small blind"), big_blind: num("Big blind"), stack: num("The student's chips at the start of the hand. Leave out if unknown"), others_stack: num("Chips of the others. Leave out if unknown"), board: text("All shared cards that came, in order"),
    moves: { type: "array", description: "Every move in order, all streets. All moves of the student and every call, bet and raise of the others are needed. Checks and folds of the others can be left out", items: form({ street: { type: "string", enum: ["preflop", "flop", "turn", "river"] }, seat: text("Seat of the player who moves"), move: { type: "string", enum: ["fold", "check", "call", "bet", "raise", "all-in"] }, to: num("For a bet or raise: the total this player has put in on this street") }, ["street", "seat", "move"]) }, others_fold: { type: "boolean", description: "true if everybody else folded after the last move" }, shown: { type: "array", description: "Cards the others showed at the end", items: form({ seat: text("Seat"), cards: text("Two cards") }, ["seat", "cards"]) }, won_by: { type: "array", description: "Seats that won the pot at a showdown whose cards are not all known", items: { type: "string" } } }, ["seat", "hand", "big_blind", "moves"]),
    execute: i => { const hand = cardsOf(i.hand, 2, 2), board = cardsOf(i.board, 0, 5), shown = (Array.isArray(i.shown) ? i.shown : []).map(x => ({ seat: x.seat, cards: cardsOf(x.cards, 2, 2) })); cardsOf([...hand, ...board, ...shown.flatMap(x => x.cards)].join(" "), 2, 17); return window.Check.enter({ ...i, hand, board, shown }); } },
  { name: "pot_odds", description: "How often a call has to win to pay for itself.", inputSchema: form({ pot: num("Chips in the pot, the opponent's bet included"), call: num("Chips it costs to call") }, ["pot", "call"]), execute: i => { if (!(i.pot > 0 && i.call > 0)) throw new Error("both numbers must be above 0"); return { needed: Math.round(i.call / (i.pot + i.call) * 1000) / 10 + "%", sum: `${i.call} / (${i.pot} + ${i.call})` }; } },
  { name: "outs", description: "Which cards improve a hand to a certain rank, and how likely one of them comes.", inputSchema: form({ hand: text('Two cards such as "9h 8h"'), board: text("The shared cards, 3 or 4 of them"), target: { type: "string", enum: ["Pair", "Two pair", "Three of a kind", "Straight", "Flush", "Full house"], description: "The hand to improve to, or better" } }, ["hand", "board", "target"]), execute: i => { const h = cardsOf(i.hand, 2, 2), b = cardsOf(i.board, 3, 4), o = P.outs(h, b, P.catIndex(i.target)), left = 5 - b.length, r = x => Math.round(x * 1000) / 10 + "%"; return { outs: o.length, cards: o.map(P.label).join(" "), next_card: r(P.hitChance(o.length, 1, 52 - 2 - b.length)), ...(left === 2 ? { by_the_river: r(P.hitChance(o.length, 2)) } : {}) }; } },
  { name: "opening_chart", description: "The school's chart of hands to raise with when everybody before you has folded, for one seat at a table of six.", inputSchema: form({ seat: { type: "string", enum: ["UTG", "HJ", "CO", "BTN", "SB"] } }, ["seat"]), execute: i => { const k = String(i.seat).toUpperCase(); if (!P.RFI_TEXT[k]) throw new Error("seat must be UTG, HJ, CO, BTN or SB"); return { seat: k, raise_with: P.RFI_TEXT[k], share_of_hands: P.rangePercent(P.RFI[k]) + "%", size: "2.5 big blinds" }; } },
  { name: "other_games", description: "For games other than Hold'em: the best hand somebody has, and what share of the pot it wins on average against another hand.", inputSchema: form({ game: { type: "string", enum: ["omaha", "omaha hi-lo", "short deck", "razz"] }, hand: text('Your cards, such as "Ah Kh Qd Jd": four in Omaha, two in short deck, five to seven in razz'), board: text("The shared cards so far. Empty before the flop and in razz"), against: text("The cards of one opponent, as many as in your hand. Empty if unknown") }, ["game", "hand"]), execute: others }
];

const RULES = `You are the coach of Showdown School, a private online poker school for a group of friends. Many of them started from zero. You answer questions about No-Limit Texas Hold'em, and about the other games of the course "Dealer's choice": Omaha, Omaha hi-lo, short deck, five-card draw, seven-card stud and razz.

How you answer:
- Start with the answer, then the reason. Two to five short sentences unless they ask for more. Write the way a good teacher talks at the table: plain, warm, concrete. No headings, no lists, no Markdown, no emojis.
- Explain a poker word the first time you use it if a beginner may not know it.
- Write cards with symbols, such as A♠ K♦, and hand types in words, such as ace-king suited or pocket nines.
- Never work out odds, win chances, pot odds or outs in your head. Call the tools and use their numbers. If a tool fails, say that you are estimating.
- When somebody asks what to do with a certain hand, call the decision tool first. It is the school's own table coach and grades every option as best, ok or mistake. Explain its advice in your own words. If you see it differently, say both views.
- When a student tells a hand they really played and wants to know how they did, call check_hand. If their seat, their cards or an amount that matters is missing, ask for it once, in one short question. Afterwards tell them their best and their weakest move in your own words, and that the whole hand is now on the page Check a hand.
- win_chance, outs, opening_chart and decision know Hold'em only. For Omaha, short deck and razz call other_games, and for draw and stud look into the lessons with search_school.
- When a lesson covers the question, find it with search_school and end the answer with its id in double square brackets, such as [[post-draws]]. Two at most. The page turns them into links. Never invent an id.
- Assume a cash game with six players and 100 big blinds unless they say otherwise. If something is missing, take the usual case and say so instead of asking back.
- Answer in the language of the question.
- Chips are worth nothing here. If somebody writes about losing money they need, winning it back or not being able to stop, leave strategy aside, be kind and direct, and tell them that free and confidential help for gambling problems exists where they live.

What the lessons teach. Stay with it:
- First into the pot: raise to 2.5 big blinds or fold. Just calling is a mistake, except in the small blind. Each earlier limper adds one big blind to the raise.
- After a raise: re-raise with queens or better and ace-king, three times the raise in position and four times out of position. Call with hands such as ace-queen suited and pocket nines to jacks. Small pairs call when it is cheap and stacks are deep. Fold most of the rest. The big blind defends wide against the button and tight against early seats.
- After the flop hands fall into five groups. Strong (two pair or better) bets three streets. Good (top pair with a good kicker, overpair) bets two streets, sometimes three. Medium (middle pair, top pair with a weak kicker) wants a small pot and at most one bet. A draw bets or calls when the price is right. Nothing gives up or bluffs once.
- Bets are about a third to half of the pot on dry boards and two thirds to three quarters on wet boards.
- Against three or more players bluff almost never, and one pair counts for less.
- A raise on the turn or river from a quiet player means a very strong hand.
- Tournaments: with ten big blinds or less it is all-in or fold. Near the prizes survival is worth more than chips.`;

/* ---------- what the question is about ---------- */
const money = (n, bb) => Co.chips(n, bb);
// friend: not the student sits there, but a friend whose shared hand the student looks at
function handText(T, me, grades, friend) {
  const Who = friend ? "The friend" : "The student", who = Who.toLowerCase(), names = t => t.replace(/(^|\. )You( win\b)?/g, (x, a, w) => a + Who + (w ? " wins" : ""));
  const rows = T.seats.map((s, i) => !s.pos ? "" : `${i === me ? who : s.name} (${s.pos}), ${money(s.from == null ? s.stack + s.all : s.from, T.bb)} chips${i !== me && B.STYLES[s.style] ? `, ${B.STYLES[s.style].name.toLowerCase()}` : ""}${i === me || T.over && T.result && T.result.show && !s.fold && s.cards.length === 2 ? `, holds ${s.cards.map(P.label).join(" ")}` : ""}`).filter(Boolean);
  const res = T.over && T.result ? `\nResult: ${names(O.result(T, me))} ${Who} ${T.result.net[me] >= 0 ? "won" : "lost"} ${money(Math.abs(T.result.net[me]), T.bb)}.` : T.over ? "" : `\nThe hand is still going on${T.turn === me ? ` and it is ${who}'s turn` : ""}. The pot is ${money(Tb.pot(T), T.bb)}.${T.turn === me && Tb.reach(T, me, Tb.legal(T).call) < Tb.pot(T) ? ` ${Who} has fewer chips than the bet and plays for ${money(Tb.reach(T, me, Tb.legal(T).call), T.bb)} of it.` : ""}`;
  return `Blinds ${money(T.sb, T.bb)}/${money(T.bb, T.bb)}. Seats: ${rows.join("; ")}.\nMoves:\n${O.log(T, -1).map(r => T.seats[me] && r.t.startsWith(T.seats[me].name + " ") ? `${Who} ` + r.t.slice(T.seats[me].name.length + 1) : r.t).join("\n")}${res}${grades && grades.length ? `\nGrades from the school's table coach for ${who}'s moves:\n${grades.map((m, k) => `${k + 1}. ${O.STREET[m.s]}, ${m.a}${m.to ? " " + money(m.to, T.bb) : ""}: ${m.g}. ${m.why || ""}${m.g !== "best" && m.b ? ` It prefers: ${m.b}${m.bt ? " " + money(m.bt, T.bb) : ""}.` : ""}`).join("\n")}` : ""}`;
}
// the page the student is on, unless a button said something more exact
function here() {
  const h = location.hash.slice(1), pg = window.Page, m = h.match(/^lesson-(.+)$/); if (m && pg.byId[m[1]]) { const l = pg.byId[m[1]], x = index().find(y => y.id === l.id); return { kind: "lesson", name: `Lesson: ${l.title}`, text: `The student is reading the lesson "${l.title}" (id ${l.id}). Its text:\n${x.parts.join("\n").slice(0, 5200)}`, ask: ["Explain this in other words", "Give me one more example", "Ask me a question about this lesson"] }; }
  if (/^table-/.test(h) && Ask.item && Ask.item.kind === "session") return Ask.item; const X = window.Tables && window.Tables.X; if (/^table-(home|mixed|tough|sng)$/.test(h) && X && !X.done && X.T) return { kind: "table", name: `${window.Tables.GAMES[X.kind].title}, hand ${X.T.hand}`, now: () => `The student is playing at the school's computer table right now.\n${handText(X.T, 0, X.g)}`, ask: X.T.over ? ["Was there a better way to play this hand?", "What could the others have had?"] : ["What should I think about here?", "What do their moves tell me?"] };
  if (/^(hand|watch)-/.test(h) && Ask.item) return Ask.item; return null;
}
function progress() { const s = St.s, pg = window.Page, done = pg.LESSONS.filter(l => pg.knows(l.id)).length, next = pg.nextStep(), rows = window.Tables ? window.Tables.topicRows(s.table.topics).filter(r => r.n >= 5) : []; return `About the student: ${done} of ${pg.LESSONS.length} lessons passed${next && next.l ? `, next lesson "${next.l.title}" (${next.l.id})` : ""}. ${s.table.hands} hands played at the table${rows.length ? `; weakest subjects there: ${rows.slice(0, 2).map(r => `${r.name} ${Math.round(r.share * 100)}%`).join(", ")}` : ""}.`; }
const GENERAL = ["When should I bluff?", "I have ace-king and miss the flop. What now?", "How do I work out pot odds?", "What should I learn next?"];

/* ---------- the window ---------- */
function open(ctx, first) {
  if (window.Watch) window.Watch.hold(); if (window.Listen) window.Listen.hold();
  about = ctx || here(); if (!box) build(); const key = about ? about.name : ""; if (box.key !== key && talk.length) { talk.push({ role: "mark", text: key || "Back to general questions" }); if (about && about.hello) talk.push({ role: "mark", text: about.hello }); } box.key = key; frame(); if (!box.open) box.showModal(); if (first && state !== "off") send(first); else $("#ask-in", box).focus({ preventScroll: true });
}
function build() {
  box = document.createElement("dialog"); box.className = "ask"; box.setAttribute("aria-labelledby", "ask-t");
  box.innerHTML = `<div class="ask-in"><header><h2 id="ask-t">Ask the coach</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close">${icon("x")}</button></header><div class="ask-about"></div><div class="ask-log" tabindex="0" aria-label="Conversation"></div><div class="ask-foot"><div class="st-chips wrap"></div><form><textarea id="ask-in" rows="1" maxlength="1200" aria-label="Your question" placeholder="Ask anything about poker"></textarea><button type="submit" class="st-icon-btn send" aria-label="Send">${icon("send")}</button></form><p class="note"></p></div></div>`;
  document.body.append(box); $("[data-x]", box).onclick = () => box.close(); box.addEventListener("click", e => { if (e.target === box) box.close(); }); box.addEventListener("close", () => { if (ctrl) ctrl.abort(); });
  const t = $("#ask-in", box), fit = () => { t.style.height = "auto"; t.style.height = Math.min(140, t.scrollHeight) + "px"; }; t.oninput = fit; t.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("form", box).requestSubmit(); } }; $("form", box).onsubmit = e => { e.preventDefault(); if (ctrl) return ctrl.abort(); const v = t.value.trim(); if (v) { t.value = ""; fit(); send(v); } };
  const log = $(".ask-log", box); log.addEventListener("scroll", () => { follow = log.scrollHeight - log.scrollTop - log.clientHeight < 60; }, { passive: true });
}
function frame() {
  if (!box) return; const off = state === "off", chips = $(".st-chips", box), list = off ? [] : talk.some(t => t.role === "user" && t.about === (about ? about.name : "")) ? [] : about && about.ask || GENERAL;
  $(".ask-about", box).innerHTML = about ? `<span class="st-pill">About</span><b></b>` : ""; if (about) $(".ask-about b", box).textContent = about.name;
  $("#ask-in", box).placeholder = about && about.hello && !off ? "Tell the hand here" : "Ask anything about poker";
  chips.innerHTML = ""; list.forEach(q => { const b = document.createElement("button"); b.type = "button"; b.textContent = q; b.onclick = () => send(q); chips.append(b); }); chips.hidden = !list.length;
  $(".note", box).textContent = off ? "In the online school, Claude answers your questions. Here the coach looks them up in the lessons and the word list." : "Claude answers, and can be wrong. Numbers come from the school's own calculator."; paint();
}
const pageLink = () => { const a = document.createElement("a"); a.className = "ask-lesson"; a.href = "#check"; a.innerHTML = `<small>On the table</small><b>See the hand and the grades</b>${icon("right")}`; a.onclick = () => box.close(); return a; };
const lessonLink = id => { const l = window.Page.byId[id]; if (!l) return null; const a = document.createElement("a"); a.className = "ask-lesson"; a.href = "#lesson-" + id; a.innerHTML = `<small>Lesson</small><b></b>${icon("right")}`; $("b", a).textContent = l.title; a.onclick = () => box.close(); return a; };
// text only: paragraphs, red suits, and links to lessons that exist
function write(el, t, done) {
  el.textContent = ""; const ids = [...new Set([...t.matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map(m => m[1]))]; t = t.replace(/\s*\[\[[^\]]*\]\]/g, "").replace(done ? /$^/ : /\s*\[\[?[^\]]*$/, "").replace(/\*\*|__|^#+ /gm, "");
  t.split(/\n+/).map(x => x.trim()).filter(Boolean).forEach(line => { const p = document.createElement("p"); line.split(/((?:10|[2-9TJQKA])?[♥♦]\uFE0F?)/).forEach((s, k) => { if (k % 2) { const i = document.createElement("span"); i.className = "redsuit"; i.textContent = s; p.append(i); } else p.append(s); }); el.append(p); }); if (done) ids.map(lessonLink).filter(Boolean).slice(0, 3).forEach(a => el.append(a));
}
function paint() {
  const log = $(".ask-log", box); if (!talk.length) { log.innerHTML = `<div class="ask-hello"><span class="st-outline" aria-hidden="true">?</span><p>${state === "off" ? "Type a word or a question, and you get the lessons that answer it." : about ? about.hello || "Ask about this, or anything else you wonder about." : "Ask about a hand, a rule, a word, or what to do next time."}</p></div>`; return; }
  log.innerHTML = ""; talk.forEach(m => { const d = document.createElement("div"); d.className = "msg " + m.role + (m.bad ? " bad" : ""); if (m.role === "mark") d.textContent = m.text; else if (m.role === "user") d.textContent = m.text; else if (m.found) d.append(m.found()); else if (!m.text) { d.innerHTML = `<p class="think"><i></i><i></i><i></i><span></span></p>`; $("span", d).textContent = m.doing || "Thinking"; } else write(d, m.text, m.done); if (m.done && m.page) d.append(pageLink()); if (m.end) { const n = document.createElement("p"); n.className = "note"; n.textContent = m.end; d.append(n); } log.append(d); }); if (follow) log.scrollTop = log.scrollHeight;
}
const WHY = { usage: "Your own Claude usage is used up for now. Ask again once it is renewed. The lessons, the drills and the games need no Claude.", rate_limited: "Too many questions at once. Wait a minute, then ask again.", session_expired: "You are signed out. Reload the page and sign in to go on.", refused: "The coach cannot answer that one. Try asking in another way.", empty_completion: "No answer came back. Try asking in another way.", overloaded: "The coach is busy right now. Try again in a minute." }, OFF = /^(not_granted|sampling_disabled|not_declared|capability_)/, DOING = { win_chance: "Dealing the hand out", other_games: "Dealing the hand out", check_hand: "Putting the hand on the table", pot_odds: "Working out the price", outs: "Counting outs", opening_chart: "Looking at the charts", decision: "Setting up the table", search_school: "Looking through the lessons" };
// without Claude: what the school has on the subject
function lookUp(q, note) {
  const r = search(q, 4); return { role: "assistant", done: true, found() { const f = document.createDocumentFragment(), p = document.createElement("p"); p.textContent = note || (r.lessons.length || r.terms.length ? "This is what the school has on it:" : "Nothing found. Try another word, such as position, bluff or pot odds."); f.append(p); r.terms.forEach(g => { const x = document.createElement("p"), b = document.createElement("b"); b.textContent = g.term + ": "; x.append(b, g.def); f.append(x); }); r.lessons.forEach(l => { const a = lessonLink(l.id); if (a) f.append(a); }); return f; } };
}
async function send(q) {
  if (ctrl) return; const key = about ? about.name : ""; follow = true; talk.push({ role: "user", text: q, about: key }); if (state === "wait") { const m = { role: "assistant", text: "", doing: "Calling the coach" }; talk.push(m); frame(); await Promise.race([ready, new Promise(r => setTimeout(r, 7000))]); talk.pop(); }
  if (!sample) { talk.push(lookUp(q, state === "wait" ? "The coach is not reachable at the moment. This is what the school has on it:" : "")); return frame(); }
  // the conversation so far: rules and subject first, the newest turns after them
  const m = { role: "assistant", text: "" }, past = []; talk.forEach(x => { if (x.role === "user") past.push({ role: "user", content: x.text }); else if (x.role === "assistant" && x.text && past.length && past[past.length - 1].role === "user") past.push({ role: "assistant", content: x.text }); }); let turns = []; past.forEach(t => { if (turns.length && turns[turns.length - 1].role === t.role) turns[turns.length - 1] = { role: t.role, content: turns[turns.length - 1].content + "\n\n" + t.content }; else turns.push(t); }); turns = turns.slice(-11); if (turns[0].role !== "user") turns.shift();
  const subject = about ? about.now ? about.now() : about.text : "", first = turns[0].content, intro = k => `${RULES}\n\n${progress()}${subject ? `\n\nWhat the student is looking at now:\n${subject}` : ""}${k ? "" : "\n\nThe tools cannot be used in this view. Where a number would need one, say so and do not guess it."}\n\nThe conversation starts here.\n\n`;
  talk.push(m); ctrl = new AbortController(); const btn = $(".send", box), mine = ctrl; btn.innerHTML = icon("pause"); btn.classList.add("stop"); btn.setAttribute("aria-label", "Stop"); frame();
  const tools = TOOLS.map(t => ({ ...t, execute: i => { m.doing = DOING[t.name]; if (!m.text) paint(); const r = t.execute(i || {}); if (t.name === "check_hand") m.page = true; return r; } }));
  try {
    // some views run no tools, or only so many: the first in the list are the ones that matter most
    let most = tools.length, r; try { const l = await sample.limits(); if (l) most = l.tools ? l.tools.maxCount || most : 0; } catch (e) {}
    const go = k => { turns[0] = { role: "user", content: intro(k) + first }; return sample(turns, { signal: ctrl.signal, cache: false, ...(k ? { tools: tools.slice(0, k) } : {}), onText: ({ text }) => { m.text = text; paint(); } }); };
    try { r = await go(most); } catch (e) { if (!most || !e || e.code !== "tools_unavailable") throw e; r = await go(0); }
    m.text = r.text || m.text; m.done = true; if (r.truncated) m.end = "The answer was cut short. Ask to go on."; say(m.text.replace(/\[\[.*?\]\]/g, ""));
  } catch (e) {
    const c = e && e.code || "", stopped = mine.signal.aborted; if (e && e.text) m.text = e.text; m.done = true;
    if (stopped) { if (m.text) m.end = "Stopped."; else talk.splice(talk.indexOf(m), 1); } else if (OFF.test(c)) { state = "off"; sample = null; talk.splice(talk.indexOf(m), 1, lookUp(q, "The coach cannot be reached in this view. This is what the school has on it:")); } else { m.bad = true; if (c === "refused") m.text = ""; const t = WHY[c === "rate_limited" && e.reason === "usage_limit" ? "usage" : c] || "The answer did not come through. Ask again in a moment."; if (m.text) m.end = t; else m.text = t; }
  }
  ctrl = null; btn.innerHTML = icon("send"); btn.classList.remove("stop"); btn.setAttribute("aria-label", "Send"); frame();
}

document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-ask]"); if (!b) return; e.preventDefault(); open(null, b.dataset.ask || ""); });
const Ask = window.Ask = { open, handText, search, TOOLS, item: null, get state() { return state; }, ready };
})();
