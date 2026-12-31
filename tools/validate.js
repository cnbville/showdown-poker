#!/usr/bin/env node
// Checks a course file against SPEC.md and prints computed facts. Exit code 1 when there are errors.
const fs = require("fs"), path = require("path");
const P = require(path.join(__dirname, "..", "engine", "poker.js")), O = require(path.join(__dirname, "..", "engine", "others.js"));
const files = process.argv.slice(2);
if (!files.length) { console.error("usage: node validate.js <course.json> [more.json]"); process.exit(2); }
const J = f => require(path.join(__dirname, "..", "site", "js", f)), Tb = J("table.js"), Om = J("omaha.js"), Oc = J("omaha-coach.js");
const Td = require(path.join(__dirname, "..", "site", "js", "told.js")), TOLD = ["hero", "seat", "board", "moves", "who", "stack", "stacks", "players"], KINDS = ["mind", "tag", "lag", "station", "rock"], LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert", "Game night"], SEATS = ["UTG", "HJ", "CO", "BTN", "SB", "BB"]; // a told hand: site/js/told.js
const WIDGETS = {
  "ten-hands": [], "name-five": [], "stronger": [], "best-five": ["hero", "board", "hint"], "rank-check": [], "hand-flow": [], "moves": [], "seats": [],
  "range-chart": ["pos"], "outs": ["hero", "board", "target"], "rule-24": ["outs"], "pot-odds": ["pot", "bet"],
  "equity": ["hero", "villain", "board"], "combos": ["hand", "dead"], "ev": ["win", "pot", "cost"], "bluff-math": ["bet"],
  "spr": ["stack", "pot"], "texture": [], "icm": ["stacks", "prizes"], "bankroll": [],
  "omaha-five": ["hero", "board"], "pot-limit": ["pot", "bet"], "draw-five": ["cards"], "low-five": ["cards"], "dead-cards": ["at", "seen", "suit"], "swings": ["win", "evenings"],
  "holding": [...TOLD, "of", "notes", "both", "ask"], "next-card": TOLD, "bet-sizes": [...TOLD, "hands", "kinds", "view"],
  "answers": ["way", "seat", "from", "who", "stack", "hand", "free"], "chip-plan": ["pot", "stack", "bet", "streets"],
  "omaha-four": ["hero"], "omaha-nuts": ["board"], "omaha-outs": ["hero", "board"], "omaha-crowd": ["hero", "board", "others"], "omaha-first": ["hands", "seat"], "omaha-play": [...TOLD, "of", "kinds", "why", "best"]
};
const BLOCKS = {
  lead: ["text"], p: ["text"], h: ["text"], list: ["items"], steps: ["items"], callout: ["tone", "title", "text"],
  cards: ["label", "cards", "name", "caption"], hand: ["game", "hero", "board", "caption"],
  showdown: ["game", "board", "players", "winner", "caption"], formula: ["name", "expr", "lines"], table: ["head", "rows", "caption"],
  terms: ["items"], quiz: ["q", "cards", "board", "options", "answer", "why"], spot: null, widget: null
};
const SPOT = ["id", "title", "format", "difficulty", "street", "pos", "vs", "stack", "pot", "toCall", "hero", "board", "story", "options", "lesson"];
const own = { omaha: 4, short: 2 }; // cards in your hand
const pct = x => (x * 100).toFixed(1) + "%";
const show = a => a.map(P.label).join(" ");
let failed = false;

for (const f of files) {
  const errs = [], warns = [], facts = [];
  let c;
  try { c = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { console.log(`${f}\n  ERROR not valid JSON: ${e.message}`); failed = true; continue; }
  const E = (w, m) => errs.push(`${w}: ${m}`), W = (w, m) => warns.push(`${w}: ${m}`), F = (w, m) => facts.push(`${w}: ${m}`);
  const text = (w, v, max, req = true) => {
    if (v == null) { if (req) E(w, "missing text"); return; }
    if (typeof v !== "string" || !v.trim()) return E(w, "must be a non-empty string");
    if (v.length > max) E(w, `too long (${v.length} > ${max} characters)`);
    if (/<\/?[a-z]/i.test(v)) E(w, "contains HTML");
    if (/\u2014/.test(v)) E(w, "contains an em dash");
    if (/[\u2660-\u2667]/.test(v)) E(w, "contains a suit symbol");
    if (/\p{Extended_Pictographic}/u.test(v)) E(w, "contains an emoji");
    if (/(^|[^*])\*([^*]|$)|__|`|\]\(/.test(v)) E(w, "only **bold** markup is supported");
    if ((v.match(/\*\*/g) || []).length % 2) E(w, "unbalanced ** markers");
  };
  const keys = (w, o, allowed) => { for (const k of Object.keys(o)) if (!allowed.includes(k)) E(w, `unknown field "${k}"`); };
  const cards = (w, list, sizes) => {
    if (!Array.isArray(list)) { E(w, "must be a list of cards"); return false; }
    let ok = true;
    for (const x of list) if (!P.isCard(x)) { E(w, `"${x}" is not a card. Use rank 2-9 T J Q K A plus suit s h d c, like "Th"`); ok = false; }
    if (sizes && !sizes.includes(list.length)) { E(w, `has ${list.length} cards, needs ${sizes.join(" or ")}`); ok = false; }
    return ok;
  };
  const distinct = (w, ...lists) => { const all = [].concat(...lists.filter(Array.isArray)); const d = all.filter((x, i) => all.indexOf(x) !== i); if (d.length) E(w, `the same card appears twice: ${[...new Set(d)].join(", ")}`); return !d.length; };
  const quiz = (w, q) => {
    keys(w, q, ["t", "q", "cards", "board", "options", "answer", "why"]);
    text(w + ".q", q.q, 320); text(w + ".why", q.why, 420);
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 4) return E(w, "needs 2 to 4 options");
    q.options.forEach((o, i) => text(`${w}.options[${i}]`, o, 90));
    if (new Set(q.options.map(o => String(o).trim().toLowerCase())).size !== q.options.length) E(w, "two options are the same");
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) E(w, "answer must be the index of an option");
    const a = q.cards ? cards(w + ".cards", q.cards, [1, 2, 3, 4, 5, 6, 7]) : true, b = q.board ? cards(w + ".board", q.board, [3, 4, 5]) : true;
    if (a && b && (q.cards || q.board)) {
      if (distinct(w, q.cards || [], q.board || [])) {
        const all = [...(q.cards || []), ...(q.board || [])];
        if (a && (q.cards || []).length === 4 && (q.board || []).length === 5) F(w, `omaha: ${show(q.cards)} on ${show(q.board)}: ${O.omaha(q.cards, q.board).name}, low: ${(O.low8(q.cards, q.board) || { name: "none" }).name}. Marked answer: "${q.options[q.answer]}"`);
        else if (all.length >= 5) F(w, `${show(all)} makes ${P.best(all).name}. Marked answer: "${q.options[q.answer]}"`);
      }
    }
  };
  const spot = (w, s) => {
    keys(w, s, SPOT.concat("t"));
    if (!s.id) E(w, "missing id"); else ids.push([s.id, w]);
    text(w + ".title", s.title, 60); text(w + ".story", s.story, 420);
    if (!["cash", "tournament"].includes(s.format)) E(w, "format must be cash or tournament");
    if (![1, 2, 3].includes(s.difficulty)) E(w, "difficulty must be 1, 2 or 3");
    if (!P.POSITIONS.includes(s.pos)) E(w, "pos must be a seat");
    if (s.vs != null && !P.POSITIONS.includes(s.vs)) E(w, "vs must be a seat");
    if (s.vs && s.vs === s.pos) E(w, "vs is the same seat as pos");
    for (const k of ["stack", "pot"]) if (!(typeof s[k] === "number" && s[k] > 0)) E(w, `${k} must be a number above 0`);
    if (!(typeof s.toCall === "number" && s.toCall >= 0)) E(w, "toCall must be 0 or more");
    if (s.toCall > s.pot) W(w, `toCall ${s.toCall} is bigger than the pot ${s.pot}. The pot should already include the bet you face`);
    const need = { preflop: [0], flop: [3], turn: [4], river: [5] }[s.street];
    if (!need) E(w, "street must be preflop, flop, turn or river");
    const a = cards(w + ".hero", s.hero, [2]), b = cards(w + ".board", s.board || [], need || [0, 3, 4, 5]);
    if (a && b && distinct(w, s.hero, s.board || [])) {
      const bd = s.board || [];
      if (bd.length >= 3) { const k = P.classify(s.hero, bd); F(w, `${show(s.hero)} on ${show(bd)}: ${k.b.name}${k.draw ? ", " + k.draw : ""}`); }
      else { const code = P.codeOf(s.hero); F(w, `${code}: opened from ${P.seatsFor(code).join(", ") || "no seat"} on the school's charts`); }
    }
    if (s.toCall > 0 && s.pot > 0) F(w, `pot odds: call ${s.toCall} into ${s.pot} needs ${pct(s.toCall / (s.pot + s.toCall))} equity`);
    if (!Array.isArray(s.options) || s.options.length < 2 || s.options.length > 4) return E(w, "needs 2 to 4 options");
    s.options.forEach((o, i) => { keys(`${w}.options[${i}]`, o, ["label", "grade", "why"]); text(`${w}.options[${i}].label`, o.label, 40); text(`${w}.options[${i}].why`, o.why, 420); if (!["best", "ok", "mistake"].includes(o.grade)) E(`${w}.options[${i}]`, "grade must be best, ok or mistake"); });
    if (s.options.filter(o => o.grade === "best").length !== 1) E(w, "needs exactly one best option");
    if (s.toCall === 0 && s.options.some(o => /^fold/i.test(o.label || "")) && s.street !== "preflop") W(w, "offers Fold when nobody has bet");
    if (s.toCall > 0 && s.options.some(o => /^check\b/i.test(o.label || ""))) E(w, "offers Check while facing a bet");
  };
  const widget = (w, b) => {
    const spec = WIDGETS[b.id];
    if (!spec) return E(w, `unknown widget "${b.id}"`);
    keys(w, b, spec.concat("t", "id"));
    const num = (k, lo, hi) => { if (!(typeof b[k] === "number" && b[k] >= lo && b[k] <= hi)) E(w, `${k} must be a number from ${lo} to ${hi}`); };
    if (b.id === "best-five") { if (cards(w, b.hero, [2]) && cards(w, b.board, [5]) && distinct(w, b.hero, b.board)) F(w, `best five: ${P.best([...b.hero, ...b.board]).name}`); text(w + ".hint", b.hint, 200, false); }
    if (b.id === "range-chart" && !["UTG", "HJ", "CO", "BTN", "SB"].includes(b.pos)) E(w, "pos must be UTG, HJ, CO, BTN or SB");
    if (b.id === "outs") {
      const t = P.catIndex(b.target);
      if (t < 1) E(w, "target must be a hand category such as Flush, Straight or Three of a kind");
      else if (cards(w, b.hero, [2]) && cards(w, b.board, [3, 4]) && distinct(w, b.hero, b.board)) {
        const now = P.evaluate([...b.hero, ...b.board])[0], o = P.outs(b.hero, b.board, t), n = 5 - b.board.length;
        if (now >= t) E(w, `the hand already has ${P.CATS[now]}`);
        F(w, `${show(b.hero)} on ${show(b.board)}: ${o.length} outs to ${b.target} or better, ${pct(P.hitChance(o.length, n))} to hit by the river`);
      }
    }
    if (b.id === "omaha-five" && cards(w, b.hero, [4]) && cards(w, b.board, [5]) && distinct(w, b.hero, b.board)) F(w, `omaha: ${O.omaha(b.hero, b.board).name}, any nine cards: ${P.best([...b.hero, ...b.board]).name}`);
    // the tools of Omaha: what they show, counted with the coach of the Omaha table
    if (b.id === "omaha-four" && b.hero && cards(w, b.hero, [4]) && distinct(w, b.hero)) F(w, `about ${Math.round(Om.start(b.hero.map(c => Tb.ID[c])) * 100)} of 100 hands are better`);
    if (b.id === "omaha-nuts" && b.board) cards(w, b.board, [3, 4, 5]);
    if (["omaha-outs", "omaha-crowd"].includes(b.id) && b.hero && cards(w, b.hero, [4]) && cards(w, b.board, b.id === "omaha-outs" ? [3, 4] : [5]) && distinct(w, b.hero, b.board)) { const o = Om.outs(b.hero, b.board); F(w, `you have ${Om.tell(b.hero, b.board)}${o.left ? `, ${o.any} of ${o.left} cards help and ${o.best} give the best hand` : ""}`); if (b.others != null) num("others", 1, 8); }
    if (b.id === "omaha-first") { if (!Array.isArray(b.hands) || b.hands.length < 3 || b.hands.length > 8) E(w, "hands needs 3 to 8 hands"); else b.hands.forEach((h, i) => cards(`${w}.hands[${i}]`, h, [4]) && distinct(`${w}.hands[${i}]`, h)); }
    if (b.id === "omaha-play") {
      if (!cards(w, b.hero, [4]) || !cards(w, b.board || [], [0, 3, 4, 5]) || !distinct(w, b.hero, b.board || [])) return; text(w + ".why", b.why, 420, false); const kinds = [...Object.values(b.who || {}), ...(b.kinds || [])]; if (kinds.some(k => k && (k === "mind" || !KINDS.includes(k)))) E(w, "nobody thinks at the Omaha table yet: who and kinds must be tag, lag, station or rock");
      try { const of = b.of || Object.keys(b.who || {})[0]; (b.kinds || [null]).forEach((k, i) => { const { T, me } = Td.yours({ ...b, who: k ? { ...b.who, [of]: k } : b.who || {}, game: "omaha" }), good = Oc.worth(T, me, 0, true).filter(m => !m.c).map(m => m.a), want = [].concat(b.best || [])[i]; F(w, `${k ? k + ": " : ""}best: ${[...new Set(good)].join(" or ")}`); if (want && !good.includes(want)) E(w, `the lesson counts on ${want}${k ? " against " + k : ""}, the coach says ${good.join(" or ")}`); }); } catch (e) { E(w, `the hand cannot be told: ${e.message}`); }
    }
    if (b.id === "swings") { num("win", -10, 40); num("evenings", 1, 104); }
    if (b.id === "low-five" && cards(w, b.cards, [7]) && distinct(w, b.cards)) F(w, `best low: ${O.low(b.cards).name}`);
    if (b.id === "draw-five" && cards(w, b.cards, [5]) && distinct(w, b.cards)) F(w, `dealt: ${P.best(b.cards).name}`);
    if (b.id === "pot-limit") { num("pot", 1, 100); num("bet", 0, 100); F(w, `pot ${b.pot}, bet ${b.bet}: you may put in ${b.bet ? 3 * b.bet + b.pot : b.pot}`); }
    if (b.id === "rule-24" && b.outs != null) num("outs", 1, 20);
    if (b.id === "pot-odds") { num("pot", 1, 500); num("bet", 1, 500); if (b.pot && b.bet) F(w, `facing ${b.bet} into ${b.pot}: needs ${pct(b.bet / (b.pot + 2 * b.bet))} equity`); }
    if (b.id === "equity") {
      if (cards(w, b.hero, [2]) && cards(w, b.villain, [2]) && cards(w, b.board || [], [0, 3, 4, 5]) && distinct(w, b.hero, b.villain, b.board || [])) {
        const e = P.equity(b.hero, b.villain, b.board || [], { iterations: 60000, rng: P.seeded(7) });
        F(w, `${show(b.hero)} vs ${show(b.villain)}${b.board && b.board.length ? " on " + show(b.board) : ""}: ${pct(e.equity)} vs ${pct(1 - e.equity)}${e.exact ? "" : " (sampled, within 0.5%)"}`);
      }
    }
    if (b.id === "combos") {
      if (!/^[2-9TJQKA]{2}[so]?$/.test(b.hand || "")) E(w, 'hand must look like "AK", "AKs", "AKo" or "QQ"');
      if (b.dead) cards(w, b.dead);
    }
    if (b.id === "ev") { num("win", 0, 100); num("pot", 0, 1000); num("cost", 0, 1000); F(w, `EV = ${(b.win / 100 * b.pot - (1 - b.win / 100) * b.cost).toFixed(2)} (win ${b.pot} with ${b.win}%, lose ${b.cost} otherwise)`); }
    if (b.id === "bluff-math") { num("bet", 10, 300); F(w, `a bluff of ${b.bet}% pot must work ${pct(b.bet / (100 + b.bet))}; defender should continue about ${pct(100 / (100 + b.bet))}`); }
    if (b.id === "spr") { num("stack", 1, 1000); num("pot", 1, 1000); F(w, `SPR = ${(b.stack / b.pot).toFixed(1)}`); }
    if (["holding", "next-card", "bet-sizes"].includes(b.id)) {
      const size = b.id === "bet-sizes" ? [3, 4, 5] : b.id === "next-card" ? [3, 4] : [0, 3, 4, 5]; if (!cards(w, b.hero, [2]) || !cards(w, b.board || [], size) || !distinct(w, b.hero, b.board || [])) return;
      for (const k of Object.values(b.who || {})) if (!KINDS.includes(k) && k !== "") E(w, `who: "${k}" is not one of ${KINDS.join(", ")}`);
      if (b.notes) b.notes.forEach((x, i) => text(`${w}.notes[${i}]`, x, 240));
      (b.hands || []).forEach((x, i) => cards(`${w}.hands[${i}]`, x, [2]) && distinct(`${w}.hands[${i}]`, x, b.board));
      if (b.kinds && !b.kinds.every(k => KINDS.includes(k))) E(w, `kinds must be of ${KINDS.join(", ")}`); if (b.view && !["earn", "fold"].includes(b.view)) E(w, "view must be earn or fold");
      try {
        if (b.id === "next-card") { const t = Td.table(b, 99, true); if (!t.T) E(w, "the moves do not fit"); F(w, `next card after: ${b.moves}`); return; }
        const { T, me } = Td.yours(b), of = b.of ? T.seats.findIndex(s => s.pos === b.of) : T.seats.findIndex((s, i) => i !== me && !s.fold && new RegExp(`\\b${s.pos}\\b`).test(b.moves)), n = Td.steps(b, T.seats[of].pos).length;
        if (b.id === "holding" && b.notes && b.notes.length !== n) E(w, `has ${b.notes.length} notes for ${n} steps`);
        for (const h of b.id === "bet-sizes" ? b.hands || [b.hero] : [b.hero]) { const t = Td.yours({ ...b, hero: h }), r = Td.read(t.T, t.me, of); F(w, `${show(h)}: ${T.seats[of].pos} has nothing ${pct(r.p[0])}, a draw ${pct(r.p[1])}, a weaker pair ${pct(r.p[2])}, one good pair ${pct(r.p[3])}, two pair or better ${pct(r.p[4])}; you win ${pct(r.E)}`); }
      } catch (e) { E(w, `the hand cannot be told: ${e.message}`); }
    }
    if (b.id === "answers") { if (!["one", "call", "again"].includes(b.way)) E(w, "way must be one, call or again"); if (!SEATS.includes(b.seat) || !SEATS.includes(b.from)) E(w, "seat and from must be seats"); if (b.who && !KINDS.includes(b.who)) E(w, `who must be one of ${KINDS.join(", ")}`); if (b.hand && !/^([2-9TJQKA])(\1|[2-9TJQKA][so])$/.test(b.hand)) E(w, 'hand must look like "AKs", "AKo" or "QQ"'); (b.free || []).forEach(x => { if (!["way", "seat", "from", "who", "stack"].includes(x)) E(w, `free: there is nothing called "${x}"`); }); }
    if (b.id === "chip-plan") { num("pot", 1, 500); num("stack", 1, 1000); num("bet", 10, 300); num("streets", 1, 3); }
    if (b.id === "icm") {
      if (!Array.isArray(b.stacks) || b.stacks.length < 2 || b.stacks.length > 6) E(w, "stacks needs 2 to 6 numbers");
      if (!Array.isArray(b.prizes) || b.prizes.length < 1 || b.prizes.length > (b.stacks || []).length) E(w, "prizes needs 1 or more numbers, no more than there are stacks");
    }
  };
  const block = (w, b) => {
    if (!b || typeof b !== "object") return E(w, "block must be an object");
    const spec = BLOCKS[b.t];
    if (spec === undefined) return E(w, `unknown block type "${b.t}"`);
    if (spec) keys(w, b, spec.concat("t"));
    switch (b.t) {
      case "lead": text(w, b.text, 280); break;
      case "p": text(w, b.text, 520); break;
      case "h": text(w, b.text, 60); break;
      case "list": if (!Array.isArray(b.items) || b.items.length < 2 || b.items.length > 6) E(w, "needs 2 to 6 items"); else b.items.forEach((x, i) => text(`${w}.items[${i}]`, x, 260)); break;
      case "steps": if (!Array.isArray(b.items) || b.items.length < 2 || b.items.length > 6) E(w, "needs 2 to 6 steps"); else b.items.forEach((x, i) => { keys(`${w}.items[${i}]`, x, ["title", "text"]); text(`${w}.items[${i}].title`, x.title, 60); text(`${w}.items[${i}].text`, x.text, 320); }); break;
      case "callout": if (!["tip", "warn", "rule", "example"].includes(b.tone)) E(w, "tone must be tip, warn, rule or example"); text(w + ".title", b.title, 70); text(w + ".text", b.text, 480); break;
      case "cards":
        if (cards(w, b.cards, Array.from({ length: 13 }, (_, i) => i + 1)) && distinct(w, b.cards) && b.name != null) {
          const i = P.catIndex(b.name === "Royal flush" ? "Straight flush" : b.name);
          if (i < 0) E(w, `name "${b.name}" is not a hand category`);
          else if (b.cards.length < 5) E(w, "name needs at least 5 cards");
          else { const x = P.best(b.cards); if (x.score[0] !== i) E(w, `the cards make ${x.name}, not ${b.name}`); }
        }
        text(w + ".caption", b.caption, 260, false); text(w + ".label", b.label, 60, false); break;
      case "hand":
        if (b.game) { if (!own[b.game]) E(w, "game must be omaha or short"); else if (cards(w, b.hero, [own[b.game]]) && cards(w, b.board, [3, 4, 5]) && distinct(w, b.hero, b.board)) F(w, `${b.game}: ${show(b.hero)} on ${show(b.board)}: ${O[b.game](b.hero, b.board).name}${b.game === "omaha" ? `, low: ${(O.low8(b.hero, b.board) || { name: "none" }).name}` : ""}`); }
        else if (cards(w, b.hero, [2]) && cards(w, b.board, [3, 4, 5]) && distinct(w, b.hero, b.board)) { const k = P.classify(b.hero, b.board); F(w, `${show(b.hero)} on ${show(b.board)}: ${k.b.name}${k.draw ? ", " + k.draw : ""}`); }
        text(w + ".caption", b.caption, 320, false); break;
      case "showdown": {
        text(w + ".caption", b.caption, 360, false);
        if (!Array.isArray(b.players) || b.players.length < 2 || b.players.length > 3) { E(w, "needs 2 or 3 players"); break; }
        let ok = cards(w, b.board, [5]); b.players.forEach((p, i) => { text(`${w}.players[${i}].name`, p.name, 24); ok = cards(`${w}.players[${i}]`, p.cards, [b.game ? own[b.game] : 2]) && ok; });
        if (ok && distinct(w, b.board, ...b.players.map(p => p.cards))) {
          const res = b.players.map(p => b.game ? O[b.game](p.cards, b.board) : P.best([...p.cards, ...b.board])), top = res.reduce((a, x) => P.cmp(x.score, a) > 0 ? x.score : a, res[0].score), r = { res, winners: res.map((x, i) => P.cmp(x.score, top) ? -1 : i).filter(i => i >= 0) }; if (b.game === "omaha") F(w, "low: " + b.players.map(p => `${p.name} ${(O.low8(p.cards, b.board) || { name: "none" }).name}`).join(" | "));
          const names = r.winners.map(i => b.players[i].name), win = names.length > 1 ? "split" : names[0];
          F(w, r.res.map((x, i) => `${b.players[i].name} ${x.name}`).join(" | ") + ` -> ${win === "split" ? "split between " + names.join(" and ") : win + " wins"}`);
          if (b.winner !== win) E(w, `winner says "${b.winner}" but the cards say "${win}"`);
        }
        break;
      }
      case "formula": text(w + ".name", b.name, 60); text(w + ".expr", b.expr, 140); if (!Array.isArray(b.lines) || !b.lines.length || b.lines.length > 6) E(w, "needs 1 to 6 lines"); else b.lines.forEach((x, i) => text(`${w}.lines[${i}]`, x, 180)); break;
      case "table":
        if (!Array.isArray(b.head) || b.head.length < 2 || b.head.length > 4) { E(w, "head needs 2 to 4 columns"); break; }
        if (!Array.isArray(b.rows) || !b.rows.length || b.rows.length > 10) { E(w, "needs 1 to 10 rows"); break; }
        b.head.forEach((x, i) => text(`${w}.head[${i}]`, x, 40));
        b.rows.forEach((r, i) => { if (!Array.isArray(r) || r.length !== b.head.length) E(`${w}.rows[${i}]`, "wrong number of cells"); else r.forEach((x, j) => text(`${w}.rows[${i}][${j}]`, x, 120)); });
        text(w + ".caption", b.caption, 260, false); break;
      case "terms": if (!Array.isArray(b.items) || !b.items.length || b.items.length > 6) E(w, "needs 1 to 6 terms"); else b.items.forEach((x, i) => { keys(`${w}.items[${i}]`, x, ["term", "def"]); text(`${w}.items[${i}].term`, x.term, 40); text(`${w}.items[${i}].def`, x.def, 280); }); break;
      case "quiz": quiz(w, b); break;
      case "spot": spot(w, b); break;
      case "widget": widget(w, b); break;
    }
  };

  const ids = [];
  if (c.kind === "glossary") {
    if (!Array.isArray(c.terms)) E("terms", "missing");
    else {
      const seen = new Set(), dir = path.dirname(f), lessons = new Set(fs.readdirSync(dir).filter(n => /^[a-z].*\.json$/.test(n)).flatMap(n => JSON.parse(fs.readFileSync(path.join(dir, n), "utf8")).lessons.map(l => l.id)));
      c.terms.forEach((x, i) => {
        const w = `terms[${i}] (${x.term})`, k = String(x.term).toLowerCase(); keys(w, x, ["term", "def", "tag", "cards", "lesson", "also"]); text(w + ".term", x.term, 40); text(w + ".def", x.def, 280);
        if (seen.has(k)) E(w, "is listed twice"); seen.add(k);
        (x.also || []).forEach(a => { const b = String(a).toLowerCase(); if (a !== b || seen.has(b) || c.terms.some(y => y.term.toLowerCase() === b)) E(w, `"${a}" must be in small letters and new`); seen.add(b); });
        if (x.lesson && !lessons.has(x.lesson)) E(w, `there is no lesson "${x.lesson}"`);
        if (x.cards && cards(w, x.cards, [5]) && distinct(w, x.cards)) { const r = P.best(x.cards), made = (r.name === "Royal flush" ? r.name : r.cat).toLowerCase(); if (![k, (k.match(/\((.+?)\)/) || [])[1]].includes(made)) E(w, `the cards make: ${made}`); }
      });
      F("glossary", `${c.terms.length} terms, ${c.terms.filter(x => x.lesson).length} with a lesson of their own`);
    }
  } else {
    keys("course", c, ["id", "title", "level", "tagline", "about", "lessons", "spots"]);
    if (!/^[a-z0-9-]+$/.test(c.id || "")) E("course", "id must be kebab-case");
    text("course.title", c.title, 40); text("course.tagline", c.tagline, 60); text("course.about", c.about, 260);
    if (!LEVELS.includes(c.level)) E("course", `level must be one of ${LEVELS.join(", ")}`);
    const usedWidgets = {};
    (c.lessons || []).forEach((l, i) => {
      const w = `lesson ${i + 1} (${l.id})`;
      keys(w, l, ["id", "title", "summary", "minutes", "goals", "blocks", "check"]);
      if (!/^[a-z0-9-]+$/.test(l.id || "")) E(w, "id must be kebab-case"); else ids.push([l.id, w]);
      text(w + " title", l.title, 44); text(w + " summary", l.summary, 70);
      if (!(l.minutes >= 1 && l.minutes <= 15)) E(w, "minutes must be 1 to 15");
      if (!Array.isArray(l.goals) || l.goals.length < 2 || l.goals.length > 3) E(w, "needs 2 or 3 goals"); else l.goals.forEach((g, k) => text(`${w} goals[${k}]`, g, 110));
      const bl = l.blocks || [];
      const most = c.level === "Expert" ? 16 : 13; if (bl.length < 6 || bl.length > most) E(w, `has ${bl.length} blocks, needs 6 to ${most}`); // the hands of the last level take longer to tell
      if (bl[0] && bl[0].t !== "lead") E(w, "the first block must be a lead");
      if (!bl.some(b => ["widget", "quiz", "spot"].includes(b.t))) E(w, "needs an interactive block");
      if (!bl.some(b => ["cards", "hand", "showdown", "formula", "spot"].includes(b.t) || (b.t === "widget" && (b.hero || b.outs || b.pot || b.stacks || b.hand || b.bet || b.way)) || b.t === "table" || (b.t === "quiz" && b.cards) || (b.t === "callout" && b.tone === "example"))) W(w, "has no cards or worked numbers");
      bl.forEach((b, k) => { block(`${w} blocks[${k}] ${b && b.t}`, b); if (b && b.t === "widget") { const key = JSON.stringify(b); usedWidgets[key] = (usedWidgets[key] || 0) + 1; if (usedWidgets[key] > 1) W(w, `widget ${b.id} is used twice with the same props`); } });
      if (!Array.isArray(l.check) || l.check.length < 3 || l.check.length > 5) E(w, "check needs 3 to 5 questions"); else l.check.forEach((q, k) => quiz(`${w} check[${k}]`, q));
    });
    if (!Array.isArray(c.lessons) || !c.lessons.length) E("course", "has no lessons");
    (c.spots || []).forEach((s, i) => spot(`spots[${i}] (${s.id})`, s));
    const lessonIds = new Set((c.lessons || []).map(l => l.id));
    (c.spots || []).forEach((s, i) => { if (s.lesson && !lessonIds.has(s.lesson)) E(`spots[${i}] (${s.id})`, `lesson "${s.lesson}" is not in this course`); });
    const seen = {}; ids.forEach(([id, w]) => { if (seen[id]) E(w, `id "${id}" is already used by ${seen[id]}`); seen[id] = w; });
    // answer positions should not always be the same letter
    const ans = (c.lessons || []).flatMap(l => (l.check || []).map(q => q.answer)); const same = ans.filter(a => a === ans[0]).length;
    if (ans.length > 6 && same / ans.length > .6) W("course", `most check answers are option ${ans[0] + 1}. Mix the positions`);
  }
  console.log(`${path.basename(f)}: ${errs.length} errors, ${warns.length} warnings`);
  errs.forEach(x => console.log("  ERROR " + x)); warns.forEach(x => console.log("  WARN  " + x)); facts.forEach(x => console.log("  FACT  " + x));
  if (errs.length) failed = true;
}
process.exit(failed ? 1 : 0);
