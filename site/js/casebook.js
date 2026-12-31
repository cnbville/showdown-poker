/* The notebook at the table: what stands out about the others, what you think they are up to, and what comes of it. The rules are in schemes.js. This file gives strangers a scheme, draws the notes, asks, and keeps what you have found.
   Also the book of schemes (#schemes), a page that you fill yourself. */
(function () {
"use strict";
const { $, $$, esc, noun, plural, icon, fan, say, toast, closeTip } = window.UI, Sc = window.Schemes, BOOK = Sc.BOOK, IDS = Sc.IDS, St = window.Store, pages = window.PAGES = window.PAGES || [], pg = () => window.Page, me = 0;
// two cards that go with each scheme. Where there is a true story, they are often the ones that were really held
const ART = { steal: "9s4d", resteal: "Qh8h", squeeze: "6c2d", isolate: "KsTc", limptrap: "AsAc", jam: "8h7h", stopgo: "Jd9d", rush: "7d2c", trap: "Jc9c", checkraise: "9h9d", float: "QdJd", delay: "AdQs", barrel: "Jc5c", lead: "8s8d", block: "Th9s", over: "AdKd", click: "QsQc", stab: "6s5d", sheriff: "Th9c", small: "5s4s", scale: "JsJh",
  bully: "Kc7s", ladder: "KhKd", advert: "7h3c", sleeper: "As2s", role: "Qc3d", revenge: "Jh8d", hunter: "AhJc", study: "KdQh", actor: "Ac5h", truth: "Qs9c", needle: "Tc9d", clock: "KsKh", tell: "AhKh", pair: "QdQh",
  visit: "9d3c", guard: "5h4c", early: "9c7c", suits: "Jd3d", lucky: "Ts2h", once: "KcJd", scare: "Ah2c", semi: "8c7c", thin: "Ks9h", price: "6d6c", mirror: "KdTd", score: "7s4h", shows: "AhAd", gears: "QhTs", liar: "9h2s", dark: "Qd3h", reach: "7d6d" };
const art = id => [ART[id].slice(0, 2), ART[id].slice(2)], HARD = ["", "Easy to notice", "Not hard to notice", "Takes patience", "Hard to notice", "Very hard to notice"];
// what somebody says when you have found it out. A weak spot is news to them
const SAID = ["Ah. You noticed.", "That took you long enough.", "Was it that easy to see?", "Hm. Then I need something new.", "Keep it to yourself, will you?", "You have been watching me.", "And I thought I was careful."],
  LEAK = ["Do I really do that?", "What? I never noticed.", "Oh. Is that bad?", "Don't tell anybody, please.", "You see too much."], OWN = { study: ["Of course I watch you.", "Then we watch each other."], role: Sc.WORDS.role.out, pair: ["We have never met before.", "I don't know what you mean."], needle: ["Now you have spoiled it.", "So you can hear it and stay calm."], truth: ["I told you so. Every time."], sleeper: ["Can't somebody have a quiet evening?"],
    liar: ["You don't believe a word I say, do you?", "I never said that it was true."], dark: ["And now I have to look at them. What a pity."], lucky: ["It's my birthday, if you must know.", "Laugh if you like. It works."], suits: ["But look at them. They match."], score: ["You try going home with less than you brought.", "I only count now and then. Every hand."],
    shows: ["Everything that I showed you was true.", "And the ones I did not show you?"], gears: ["High tide, low tide. You can count, I see."], mirror: ["So big is small and small is big. Don't tell anybody."] };

/* ---------- who gets a scheme ---------- */
/* At a table of strangers, by table and by tournament level: how many people get one, how difficult to notice from and to, and whether somebody may play a part or two may belong together. The people of the career have their own (schemes.js, WHO) */
const CAST = { home: [1, 1, 2], mixed: [2, 1, 3], tough: [3, 2, 5], wild: [3, 1, 5, true], night: [2, 1, 4], special: [2, 1, 4] },
  LEVELS = [[1, 1, 1], [1, 1, 2], [2, 1, 2], [2, 1, 3], [2, 1, 3], [2, 2, 4], [2, 1, 4], [3, 1, 4], [3, 1, 5, true], [3, 1, 5], [0, 1, 5], [3, 2, 5, true]];
// somebody who is new first learns what a seat and a big blind is
const grown = () => pg().knows("start-seats") && pg().knows("home-bets-in-big-blinds") || St.s.table.hands >= 60;
function cast(X) { const c = X.kind === "sng" ? X.special ? CAST.special : LEVELS[X.stop] : CAST[X.kind]; if (c && !X.T.plain && grown()) Sc.cast(X.T, { n: c[0], hard: [c[1], c[2]], more: c[3], found: found() }); }
// where a scheme can come up, for the book: the first table that is ready for it
const where = id => id === "role" || id === "pair" ? "At the Mystery table and the highest levels" : id === "jam" || id === "stopgo" || id === "ladder" ? "In tournaments" : BOOK[id].hard < 3 ? "At every table" : BOOK[id].hard < 4 ? "From the Mixed table on" : "At the Tough table and the higher levels";

/* ---------- what you know ---------- */
const found = () => Object.fromEntries(Object.entries(St.s.schemes).filter(([, x]) => x[0]).map(([id]) => [id, 1])), on = T => !T.plain && T.seats.some(s => s.ploys), sits = s => !!s.pos && (s.stack > 0 || s.all > 0), known = s => Object.keys(s.out || {}).filter(id => BOOK[id]);
// what stands out about somebody and is not explained yet, the strongest first. w: how much it has to tell, y: how often you have to have seen it
const open = (T, i, w, y) => { const s = T.seats[i]; return Sc.suspects(T, i, w).filter(x => !(s.out || {})[x.id] && x.y >= (y || 0)); };
const words = t => t[0] === "*" ? t.slice(1) : `“${t}”`, spoken = (name, t) => t[0] === "*" ? `${name} ${t.slice(1)}.` : `${name}: “${t}”`;
const chips = (T, n) => `${window.Coach.chips(Math.abs(n), T.bb)} ${noun(Math.abs(n), "chip")}`;

/* A hand is over, and everybody's notes grow. Then there is what somebody says or does now, a scheme that you knew and that did not work against you, and whoever stands out for the first time.
   X.cs: that, for this hand. X.told: what has been said before. seen: can the student see everybody's cards now? */
const SOFT = [.9, 2]; // from here on something stands in the notes next to the table
// your turn: how often you have used a scheme yourself, out of how often, and the one that you found last and do not use yet
const mine = id => (St.s.schemes[id] || [])[4] || 0, full = id => !!Sc.YOURS[id] && mine(id) >= Sc.YOURS[id][0], turn = () => Object.keys(Sc.YOURS).filter(id => (St.s.schemes[id] || [])[0] && !full(id)).sort((a, b) => St.s.schemes[b][2] - St.s.schemes[a][2])[0] || "";
// did you do in this hand what somebody else has shown you? It counts when you won with it, without a hint, and the coach did not call it a mistake
function deeds(X, C) {
  const T = X.T, calm = X.calm || 0; if (T.plain || X.kind === "hard" || X.kind === "week") return; if (T.seats[me].pos) X.calm = T.log.some(e => e.i === me && (e.a === "bet" || e.a === "raise")) ? 0 : calm + 1;
  for (const { id, n } of Sc.deeds(T, me, calm)) { const x = St.s.schemes[id], m = (X.g || []).find(m => m.k === n); if (!x || !x[0] || full(id) || !m || m.h || m.o || m.g === "mistake") continue; const all = Sc.YOURS[id][0], k = mine(id) + 1 >= all; St.tried(id, k ? 25 : 5); C.lines.push(k ? `“${BOOK[id].name}” is yours now. You have won with it yourself${all > 1 ? `, ${plural(all, "time")}` : ""}. +25 XP` : `Your turn: “${BOOK[id].name}”, ${mine(id)} of ${all}. +5 XP`); }
}
function after(X, seen) {
  const T = X.T, C = X.cs = { lines: [], eye: 0 }; deeds(X, C); if (!on(T)) return; Sc.watch(T, seen); const R = T.result, L = R.plots || [], told = X.told2 = X.told2 || { eye: {}, foil: {}, h: 0 }, won = T.seats[me].pos && T.seats[me].all > 0 && R.net[me] > 0, w = L.find(x => x.t && x.i !== me);
  if (w) C.quote = { i: w.i, t: w.t };
  for (const x of L) {
    const s = T.seats[x.i], b = BOOK[x.id]; if (!(s.out || {})[x.id]) continue; const key = x.i + x.id;
    if (x.k === "lost" && won) { const n = told.foil[key] = (told.foil[key] || 0) + 1; St.foiled(x.id, n < 4 ? 5 : 0); C.lines.push(`${s.name} tried it again: “${b.name}”. You knew it, and it cost ${s.name} ${chips(T, R.net[x.i])}.${n < 4 ? " +5 XP" : ""}`); }
    if (x.k === "rest") C.lines.push(`It has failed twice now, so ${s.name} leaves it for a while.`); if (x.k === "change") C.lines.push(`${s.name} has a new plan against you.`);
  }
  let best = null; T.seats.forEach((s, i) => { if (i === me || !s.pos || !s.stack) return; const x = Sc.stands(T, i); if (x && told.eye[i] !== x.id && Sc.ready(T, i) === true && (!best || x.w > best.w)) best = { i, w: x.w, id: x.id }; });
  if (best && T.hand - told.h > 3 && T.seats[me].stack) { told.eye[best.i] = best.id; told.h = T.hand; C.eye = best.i; C.id = best.id; }
}
const quote = X => X.cs && X.cs.quote || null;
// who stands out for the first time after this hand, until you have said what you think
const fresh = X => { const C = X.cs, s = C && C.eye && X.T.over ? X.T.seats[C.eye] : null; return s && !(s.out || {})[C.id] && !((s.book || {}).wait > X.T.hand) ? s : null; };
// under the result of the hand
const line = X => { const C = X.cs, s = fresh(X); return !C || !X.T.over ? "" : [...C.lines, s ? `Something about ${s.name} stands out.` : ""].filter(Boolean).join(" "); };
function news(X) { const t = line(X), s = t && fresh(X); return t ? `<p class="de-out cs-news">${esc(t)}${s ? ` <button type="button" class="cs-go" data-case="${X.cs.eye}">What is ${esc(s.name)} up to?</button>` : ""}</p>` : ""; }
// a mark on the seats of people who stand out
const marks = X => on(X.T) && !X.rep ? Object.fromEntries(X.T.seats.map((s, i) => [i, i !== me && sits(s) && Sc.stands(X.T, i) ? 1 : 0]).filter(x => x[1])) : {};

/* ---------- next to the table ---------- */
function panel(X) {
  const T = X.T; if (!on(T)) return ""; const L = T.seats.map((s, i) => ({ s, i, k: known(s), ...(i === me || !sits(s) ? { w: [], up: null } : { w: open(T, i, ...SOFT), up: Sc.stands(T, i) }) })).filter(x => x.i !== me && sits(x.s) && (x.k.length || x.w.length || x.up)).sort((a, b) => !!b.up - !!a.up || !!b.k.length - !!a.k.length || (b.w[0] || { w: 0 }).w - (a.w[0] || { w: 0 }).w), n = L.filter(x => x.up || x.k.length).length, some = L.slice(0, Math.max(n, 3));
  const row = ({ s, i, k, w, up }) => `<li>${k.map(id => `<div class="cs-known"><b>${esc(s.name)}: ${esc(BOOK[id].name)}</b><small>${esc(id === "pair" && (s.plot || {}).floor ? "You told the floor. Now they play their own cards." : BOOK[id].beat)}</small></div>`).join("")}${up || w.length && !k.length ? `<button type="button" class="cs-row${up ? " up" : ""}" data-case="${i}"><b>${k.length ? `${esc(s.name)}: there is more` : esc(s.name)}</b><small>${esc((up || w[0]).t)}</small>${icon("right")}</button>` : ""}</li>`;
  const t = turn(); return `<section class="st-glass st-panel cs-panel"><h2>What are they up to?</h2>${some.length ? `<ul class="cs-list">${some.map(row).join("")}</ul>` : "<p>Nobody stands out yet. Every hand that you see tells you more.</p>"}<p class="note explain">Some people follow a scheme: the same move again and again, because it wins them chips. Notice it, give it its name, and you can turn it around. Tap a player at any time to say what you think.</p>${t ? `<div class="cs-turn"><b>Your turn: ${esc(BOOK[t].name)}</b><small>${esc(Sc.YOURS[t][1])}</small><small>${mine(t)} of ${Sc.YOURS[t][0]}</small></div>` : ""}</section>`;
}
// for the small window next to a seat
function about(X, i) { const T = X.T, s = T.seats[i], k = known(s), w = on(T) && i !== me ? Sc.stands(T, i) || open(T, i, ...SOFT)[0] : null; return [...k.map(id => `You found out what ${s.name} is up to: **${BOOK[id].name}**. ${BOOK[id].beat}`), w ? `What stands out: ${w.t}` : ""].filter(Boolean).join(" "); }
const go = (X, i, redraw) => on(X.T) && i !== me && X.T.seats[i].pos ? [`What is ${X.T.seats[i].name} up to?`, () => ask(X, i, redraw)] : null;
function bind(X, el, redraw) { $$("[data-case]", el).forEach(b => b.onclick = () => ask(X, +b.dataset.case, redraw)); }

/* ---------- the question ---------- */
const face = s => `<span class="cx-face lg">${window.People.face(s.who || s.name)}</span>`, percent = x => `${Math.round(x * 100)}%`;
// everything about one scheme. s: whose it is
function whole(id, more) {
  const b = BOOK[id]; return `<div class="cs-head">${fan(art(id))}<div><span class="st-label">${more.label}</span><h3>${esc(b.name)}</h3><small>Poker players call it: ${esc(b.aka)}</small></div></div><p>${esc(b.is)}</p>
    <div class="cx-tip"><b>How to beat it</b><p>${esc(b.beat)}</p></div><div class="cs-why"><h4>How you notice it</h4><ul>${b.signs.map(t => `<li>${esc(t)}</li>`).join("")}</ul><h4>${b.leak ? "Why it happens" : "Why people do it"}</h4><p>${esc(b.why)}</p>${more.mine && Sc.YOURS[id] ? `<h4>${full(id) ? "It is yours" : "Your turn"}</h4><p>${esc(Sc.YOURS[id][1])}</p><small>${full(id) ? `You have done that ${plural(Sc.YOURS[id][0], "time")}.` : `${mine(id)} of ${Sc.YOURS[id][0]}. It counts when the coach does not call the move a mistake, and without a hint.`}</small>` : ""}${b.story ? `<h4>It really happened</h4><p>${esc(b.story[0])}</p><small>Told by ${esc(b.story[1])}</small>` : ""}</div>`;
}
// a small window over the page. put(title, html) fills it, everything with data-x closes it
function sheet(done) {
  const was = document.activeElement, sel = was && was.dataset ? was.dataset.case ? `[data-case="${was.dataset.case}"]` : was.dataset.sch ? `[data-sch="${was.dataset.sch}"]` : was.dataset.seat ? `[data-seat="${was.dataset.seat}"]` : "" : "", d = document.createElement("dialog"); d.className = "ask sheet cs-sheet"; d.setAttribute("aria-labelledby", "cs-t");
  d.addEventListener("close", () => { d.remove(); if (done) done(); const b = was && document.body.contains(was) ? was : sel && $(sel); if (b) b.focus({ preventScroll: true }); }); d.addEventListener("click", e => { if (e.target === d) d.close(); });
  return { d, put(title, html, submit) { d.innerHTML = `<form class="sheet-in" method="dialog"><header><h2 id="cs-t" tabindex="-1">${esc(title)}</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close">${icon("x")}</button></header>${html}</form>`; $$("[data-x]", d).forEach(b => b.onclick = () => d.close()); $("form", d).onsubmit = e => { e.preventDefault(); if (submit) submit(); }; if (!d.open) { document.body.append(d); d.showModal(); } d.scrollTop = 0; $("#cs-t", d).focus({ preventScroll: true }); } };
}
const back = '<div class="st-actions"><button type="button" class="st-btn primary" data-x>Back to the table</button></div>';
// answers to choose from: [value, name, text]
const choices = (legend, L) => `<fieldset class="pick cs-pick"><legend>${legend}</legend>${L.map(([v, b, t]) => `<label><input type="radio" name="s" value="${esc(String(v))}"><span><b>${esc(b)}</b>${t ? `<small>${esc(t)}</small>` : ""}</span></label>`).join("")}</fieldset>`;
function ask(X, i, redraw) {
  closeTip(); const T = X.T, s = T.seats[i], n = s.name, W = sheet(redraw), hide = window.Tables.hidden(s), keep = () => { if (!X.rep) window.Tables.save(); }, pick = () => { const v = $("[name=s]:checked", W.d); return v ? v.value : null; }, arm = () => { const b = $('[type="submit"]', W.d); $$("[name=s]", W.d).forEach(x => x.onchange = () => { b.disabled = false; }); };
  const wait = Sc.ready(T, i), L = open(T, i).slice(0, 3).flatMap(x => x.all).slice(0, 5), usual = x => x.k ? ` <small>Usual for ${hide ? "anybody" : `somebody like ${esc(n)}`}: ${percent(hide ? Sc.usually(x.k, {}) : x.u)}</small>` : "", k = known(s), q = wait === true ? Sc.ask(T, i) : null;
  const seen = `<div class="cs-who">${face(s)}<p>${hide ? "" : `${esc(n)} ${esc(window.Tables.how(s.style, s))}. `}${esc(n)} was dealt in ${plural((s.book || {}).h || 0, "hand")} that you saw.</p></div>${k.map(id => `<div class="cx-tip"><b>You know: ${esc(BOOK[id].name)}</b><p>${esc(BOOK[id].beat)}</p></div>`).join("")}<div class="cs-seen"><h3>What you have seen</h3>${L.length ? `<ul>${L.map(x => `<li>${esc(x.t)}${usual(x)}</li>`).join("")}</ul>` : `<p>Nothing that stands out${k.length ? " apart from that" : ""} yet.</p>`}</div>`;
  if (!q) return W.put(`What is ${n} up to?`, `${seen}<p class="note">${wait ? `Your last guess was wrong. Watch ${esc(n)} for ${plural(wait, "more hand")}, then you can try again.` : `That is not enough to say what it is. Watch ${esc(n)} for a few more hands.`}</p>${back}`);
  W.put(`What is ${n} up to?`, `${seen}${choices("What do you think it is?", q.options.map(id => id ? [id, BOOK[id].name, BOOK[id].is] : ["", k.length ? "Nothing else" : "Nothing special", `${n} just plays like this.`]))}<div class="st-actions"><button type="submit" class="st-btn primary" disabled>That is it</button></div>`, () => { const v = pick(); if (v == null) return; if (v === "pair" && q.right.includes("pair")) partner(); else answer(v); }); arm();

  function answer(id) { const ok = Sc.guess(T, i, id); keep(); if (!ok) missed(id); else if (id) got(id); else fine(); }
  function fine() { const told = X.told2 = X.told2 || { eye: {}, foil: {}, h: 0 }, xp = told[`n${i}`] ? 0 : 5; told[`n${i}`] = 1; if (xp) St.addXp(xp); keep(); W.put("Nothing special", `<div class="cs-who">${face(s)}<p>Right. As far as anybody can tell, ${esc(n)} ${k.length ? "is up to nothing else" : "just plays like this"}. That can still change.</p></div>${xp ? '<p><span class="st-pill good">+5 XP</span></p>' : ""}${back}`); say("Right. Nothing special."); }
  function missed(id) { const w = Sc.ready(T, i); W.put("Not quite", `<div class="cs-who">${face(s)}<p>${id ? `It is not “${esc(BOOK[id].name)}”. With that you would see something like this:` : `There is something. Look again at what ${esc(n)} does more often than others.`}</p></div>${id ? `<p class="cx-tip">${esc(BOOK[id].signs[0])}</p>` : ""}<p>Keep watching ${esc(n)}. After ${plural(typeof w === "number" && w ? w : 8, "more hand")} you can say it again.</p>${back}`); say(`Not quite. ${id ? `It is not ${BOOK[id].name}.` : "There is something."}`); }
  function got(id, extra) {
    const b = BOOK[id], first = St.scheme(id, n, 15 + 5 * b.hard), xp = 15 + 5 * b.hard + (first ? 20 : 0), L = OWN[id] || (b.leak ? LEAK : SAID), more = Sc.hidden(s).length, c = St.s.schemes[id][0]; keep();
    W.put("You found it out", `${whole(id, { label: first ? `Number ${Object.keys(found()).length} of ${IDS.length} in your book` : `You have found this ${plural(c, "time")}`, mine: 1 })}${extra || ""}<div class="cs-who">${face(s)}<p><b>${esc(n)}:</b> “${esc(L[(T.hand + i) % L.length])}”</p></div><p><span class="st-pill good">+${xp} XP</span>${more ? ` There is more to find out about ${esc(n)}.` : ""}</p><p class="note">From now on the coach counts with it when ${esc(n)} plays against you.</p>${back}`); say(`You found it out: ${b.name}. ${b.is} ${b.beat}`);
  }
  // two who belong together: who is the other one? Then the floor has a word with both
  function partner() {
    const L = T.seats.map((x, j) => [x, j]).filter(([x, j]) => j !== i && j !== me && x.pos); W.put(`Who is with ${n}?`, `<div class="cs-who">${face(s)}<p>It always takes two. Who has the same secret as ${esc(n)}?</p></div>${choices("The other one is", L.map(([x, j]) => [j, x.name, ""]))}<div class="st-actions"><button type="submit" class="st-btn primary" disabled>Those two</button></div>`, () => {
      const j = +pick(); if (Sc.mate(T, i) !== j) { (s.book = s.book || {}).wait = T.hand + 4; keep(); W.put("Not those two", `<p>You are right about ${esc(n)}, but ${esc(T.seats[j].name)} has nothing to do with it. Watch who never bets against ${esc(n)}. After 4 more hands you can say it again.</p>${back}`); return say("Not those two."); }
      const o = T.seats[j]; Sc.guess(T, i, "pair"); if (X.rule && X.rule.mate) { (o.out = o.out || {}).pair = 1; return got("pair", `<p class="cx-tip">Tonight that is allowed. But now you know what it means when one of them gives the sign.</p>`); } for (const x of [s, o]) { delete x.ploys.pair; (x.plot = x.plot || {}).floor = 1; } got("pair", `<div class="cx-tip"><b>You tell the floor, quietly</b><p>Somebody from the house stands behind ${esc(n)} and ${esc(o.name)} for the rest of the evening. From now on both of them play their own cards.</p></div>`);
    }); arm();
  }
}

/* ---------- when the evening is over ---------- */
// what everybody was up to, and what it cost you. Strangers do not come back, so there is a hint for the next time. The people of the career do
function report(X) {
  const T = X.T, L = [], shy = []; if (!T.seats.some(s => s.ploys)) return "";
  T.seats.forEach((s, i) => { if (i === me) return; const did = (s.plot || {}).did || {}, n = esc(s.name), k = known(s), sum = z => z[2] > 0 ? `and cost you ${chips(T, z[2])} in all` : z[2] < 0 ? `and brought you ${chips(T, z[2])} in all` : "and cost you nothing"; const gone = Sc.learns(s); k.forEach((id, j) => { const z = did[id]; L.push(`<li class="ok"><span class="cx-tick">${icon("check")}</span><span><b>${n}: ${esc(BOOK[id].name)}</b><small>${z ? `It came up ${plural(z[0], "time")} ${sum(z)}.` : "You found it out."}${gone && j === k.length - 1 ? ` ${n} has noticed that you know. Next time ${n} tries something new.` : ""}</small></span></li>`); });
    const left = Object.keys(s.ploys || {}).filter(id => BOOK[id] && !k.includes(id)), A = left.filter(id => did[id] && did[id][0] > 1), tip = s.who && left.length && ((s.book || {}).h || 0) >= 45 ? A[0] || left[0] : ""; if (!A.length && !tip) { if (left.length) shy.push(n); return; }
    const pal = T.seats.filter((x, j) => j !== me && j !== i && x.who), says = tip && pal.length ? ` ${esc(pal[(i + T.hand) % pal.length].name)} has a hint for you: ${esc(BOOK[tip].signs[0])}` : ""; // after 3 evenings without an idea somebody helps
    L.push(`<li><span class="cx-tick"></span><span><b>${n}: ${A.length > 1 ? `${A.length} things you have not found` : "you have not found it"}</b><small>${A.map((id, j) => `${A.length < 2 ? "It" : j ? "Another one" : "One of them"} came up ${plural(did[id][0], "time")} ${sum(did[id])}.${s.who ? "" : ` Next time watch for this: ${esc(BOOK[id].signs[0])}`}`).join(" ") || "It hardly came up this time."}${says}</small></span></li>`); });
  const last = shy.length ? `<p class="note">${shy.length > 1 ? `${shy.slice(0, -1).join(", ")} and ${shy[shy.length - 1]} are` : `${shy[0]} is`} up to something${L.length ? ", too" : ""}. It hardly came up this time.</p>` : "";
  return L.length || last ? `<section class="st-glass st-panel cs-report"><h2>What they were up to</h2>${L.length ? `<ul class="cs-end">${L.join("")}</ul>` : ""}${last}</section>` : "";
}
// for the page of somebody in the career: what you know, and how much there is still to find
function person(id, name, N) {
  const n = esc(name), all = Object.keys(Sc.now(id, N) || {}), k = Object.keys(N && N.out || {}).filter(x => BOOK[x]), old = (N && N.old || []).filter(x => BOOK[x]), left = all.filter(x => !k.includes(x)).length; if (!all.length && !k.length) return "";
  return `<section class="st-glass st-panel"><h2>What ${n} is up to</h2>${k.map(x => `<h3 class="cx-skill">${esc(BOOK[x].name)}</h3><p>${esc(BOOK[x].is)}</p><div class="cx-tip"><b>How to beat it</b><p>${esc(BOOK[x].beat)}</p></div>`).join("")}${left ? `<p class="note">${k.length ? "There is more that you have not found out yet." : old.length ? `${n} noticed that you know, and gave it up. Now there is something new.` : `${n} follows a scheme that you have not found out yet.`} Watch closely at the table, and tap ${n} to say what you think it is.</p>` : ""}${old.length ? `<p class="note">Given up since you found it out: ${old.map(x => esc(BOOK[x].name)).join(", ")}.</p>` : ""}</section>`;
}

/* ---------- the book ---------- */
const day = t => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
function book() {
  const { view, plain, light, chosen, tableChips } = pg(), F = St.s.schemes, n = Object.keys(found()).length, beat = IDS.filter(id => F[id] && F[id][1]).length, own = IDS.filter(full).length; light("#5b21b6", "#8a6a12");
  const one = id => { const b = BOOK[id], x = F[id]; return x && x[0] ? `<button type="button" class="cs-card" data-sch="${id}">${fan(art(id))}<b>${esc(b.name)}</b><small>${esc(b.is)}</small>${x[1] || x[4] ? `<span class="cs-pills">${x[1] ? `<span class="st-pill gold">Beaten ${plural(x[1], "time")}</span>` : ""}${full(id) ? '<span class="st-pill good">Yours</span>' : x[4] ? `<span class="st-pill">Your turn: ${x[4]} of ${Sc.YOURS[id][0]}</span>` : ""}</span>` : ""}</button>` : `<div class="cs-card dark">${fan(["back", "back"])}<b>Not found yet</b><small>${HARD[b.hard]}. ${where(id)}.</small></div>`; };
  view.innerHTML = plain(`${tableChips("schemes")}<header class="you-head cs-top"><div><span class="st-label">The book of schemes</span><h1>${n === IDS.length ? "All of them" : `${n} of ${IDS.length} found`}</h1><p>${n ? "What people at the table are up to. Tap a card to read how to beat it, and how to use it yourself." : "What people at the table are up to. The book is empty, and you fill it yourself: notice a scheme at the table, give it its name, and beat it."}${beat ? ` ${beat} of them ${beat > 1 ? "have" : "has"} already failed against you.` : ""}${own ? ` You have made ${own} of them your own.` : ""}</p><span class="pbar"><i style="width:${n / IDS.length * 100}%"></i></span></div><span class="st-outline" aria-hidden="true">${n}</span></header>
    ${Object.entries(Sc.PARTS).map(([p, name]) => { const L = IDS.filter(id => BOOK[id].part === p), got = L.filter(id => F[id] && F[id][0]).length; return `<section class="stack tight"><div class="st-shelf-head"><h2>${esc(name)}</h2><span>${got} of ${L.length}</span></div><div class="cs-book">${L.map(one).join("")}</div></section>`; }).join("")}
    <p class="note">The schemes come from books, columns and interviews of players, told in our own words. Where something really happened, the card says who tells it.</p>`);
  chosen(); $$("[data-sch]", view).forEach(b => b.onclick = () => { const id = b.dataset.sch, x = St.s.schemes[id], W = sheet(); W.put(BOOK[id].name, `${whole(id, { label: HARD[BOOK[id].hard], mine: 1 })}<p class="note">First found: ${x[3] ? `${esc(x[3])}, ` : ""}${day(x[2])}. Found ${plural(x[0], "time")}, beaten ${plural(x[1], "time")}.</p>`); });
}
// a link to the book, for the Play page
const card = () => { const F = St.s.schemes, L = Object.keys(found()).sort((a, b) => F[b][2] - F[a][2]), n = L.length; return `<a class="courserow wide hd-card" href="#schemes"><span class="cr-text"><b>The book of schemes</b><small>${n ? `${n} of ${IDS.length} found. The last one: ${esc(BOOK[L[0]].name)}.` : `${IDS.length} plans that people at the table follow. Find out who is up to what.`}</small></span>${n ? fan(art(L[0])) : fan(["back", "back"])}<span class="st-btn glass">Open the book</span></a>`; };
pages.push({ re: /^schemes$/, tab: "play", run: book });
window.Case = { CAST, LEVELS, ART, cast, after, quote, line, news, marks, panel, about, go, bind, ask, report, person, card, spoken, words, on };
})();
