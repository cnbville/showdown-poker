/* Luck or skill: what an all-in should have brought, and what it did. When the chips are in and cards are still to come, the odds are known.
   The difference between your fair share of the pot and what you got is luck, and it says nothing about how you played. */
(function () {
"use strict";
const P = window.Poker, Tb = window.Table, St = window.Store, { md, num, plural } = window.UI;
const one = x => Math.round(x * 10) / 10, signed = n => (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n).toLocaleString("en-US");
/* The chips seat me gets back on average when nobody can bet any more: every way the last one or two cards can fall, or 4,000 drawn boards before the flop.
   Cards that were folded count as unknown, the way anybody at the table would work it out. */
function fair(T, me, rng) {
  const pots = Tb.pots(T).filter(p => p.who.includes(me)), sure = pots.filter(p => p.who.length === 1).reduce((a, p) => a + p.size, 0), open = pots.filter(p => p.who.length > 1), need = 5 - T.board.length; if (!open.length) return sure;
  const in_ = T.seats.map((s, i) => s.fold || s.cards.length !== 2 ? -1 : i).filter(i => i >= 0), hole = {}, board = T.board.map(c => Tb.ID[c]), dead = new Set(board); in_.forEach(i => { hole[i] = T.seats[i].cards.map(c => Tb.ID[c]); hole[i].forEach(c => dead.add(c)); });
  const deck = Array.from({ length: 52 }, (_, i) => i).filter(i => !dead.has(i)), score = {}; let sum = 0, n = 0; rng = rng || Math.random;
  const run = extra => { const b = [...board, ...extra]; in_.forEach(i => { score[i] = Tb.rank([...hole[i], ...b]); }); for (const p of open) { const top = Math.max(...p.who.map(i => score[i])); if (score[me] === top) sum += p.size / p.who.filter(i => score[i] === top).length; } n++; };
  if (!need) run([]); else if (need === 1) deck.forEach(c => run([c])); else if (need === 2) for (let a = 0; a < deck.length; a++) for (let b = a + 1; b < deck.length; b++) run([deck[a], deck[b]]);
  else for (let k = 0; k < 4000; k++) { const d = deck.slice(), x = []; for (let j = 0; j < need; j++) { const i = j + Math.floor(rng() * (d.length - j)); [d[j], d[i]] = [d[i], d[j]]; x.push(d[j]); } run(x); }
  return sure + sum / n;
}
// is this the moment? The betting is over, cards are still to come, and you are in with at least one other
const now = (T, me) => T.face && T.todo === "street" && !T.seats[me].fold && T.seats.filter(s => !s.fold).length > 1;

/* ---------- pictures and words. x: { n hands, net, luck in big blinds, ai all-ins } ---------- */
const row = (label, v, top, on) => `<div class="vbar two ${on ? "on" : ""}"><span>${label}</span><span class="t"><i class="${v < 0 ? "neg" : ""}" style="${v < 0 ? "right" : "left"}:50%;width:${Math.min(50, Math.abs(v) / top * 50).toFixed(1)}%"></i></span><b>${one(v) ? signed(one(v)) : "0"}</b></div>`;
function bars(x) { const rest = x.net - x.luck, top = Math.max(5, Math.abs(x.net), Math.abs(x.luck), Math.abs(rest)); return `<div class="vbars sk-bars">${row("Luck in all-ins", x.luck, top)}${row("Everything else", rest, top)}${row("Your result", x.net, top, true)}</div>`; }
const bbs = v => `${num(Math.abs(one(v)))}bb`;
// SWING: how far one hand lands from its average, in big blinds (tools/climb-rates.js, the coach's own play at the school's tables)
const SWING = 12;
function words(x) {
  const was = x.ai === 1 ? "You were all-in once with cards still to come" : `You were all-in ${x.ai} times with cards still to come`, a = Math.abs(x.luck);
  const luck = !x.ai ? "You were never all-in with cards still to come, so no luck could be measured." : a < 1 ? `${was}, and you got about what you could expect.` : `${was}. Your fair share was **${bbs(x.luck)} ${x.luck > 0 ? "less" : "more"}** than what you got. ${x.luck > 0 ? "Enjoy it, and do not take it for skill." : "That is bad luck, not bad play."}`;
  const sd = SWING * Math.sqrt(x.n), wide = Math.round(sd / 5) * 5; return `${luck} The cards you were dealt are luck too, and nobody can measure that. Over ${plural(x.n, "hand")}, a result ${wide}bb above or below your average is normal.`;
}
// after a session at a table
const session = x => x && x.n >= 5 ? `<section class="st-glass st-panel sk-panel"><h2>Luck or skill? <small>in big blinds, ${plural(x.n, "hand")}</small></h2>${bars(x)}<p class="note">${md(words(x))} What you control is the score for your decisions.</p></section>` : "";
// everything measured so far, on the Play page
const total = () => { const t = St.s.table; return { n: t.k, net: t.res, luck: t.luck, ai: t.ai }; };
function board() { const x = total(); return x.n < 20 ? "" : `<section class="stack"><h2 class="sub">Luck or skill?</h2><div class="pair"><div class="stack tight">${bars(x)}</div><p class="note">Your hands outside of tournaments so far, in big blinds. ${md(words(x))}</p></div></section>`; }
window.Skill = { fair, now, session, board, bars, words, total, SWING };
})();
