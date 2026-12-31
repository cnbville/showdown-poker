/* The class: what you and your friends share. Hands with a vote and comments, the weekly challenge, open tables and the friends board.
   Everybody writes only their own documents (posts/<id>, votes/<id>, weekly/<id>), and whatever other people wrote is checked first and shown as text. */
(function () {
"use strict";
const { $, $$, esc, noun, plural, icon, toast, gradePill, capital, setFace, twice, kept } = window.UI, Tb = window.Table, Co = window.Coach, O = window.Oval, St = window.Store, T = window.Tables;
const pages = window.PAGES = window.PAGES || [], pg = () => window.Page, SEEN = "showdown-class-seen", KEEP = { posts: 30, votes: 300, weeks: 8, talk: 20 };
const isObj = x => x && typeof x === "object" && !Array.isArray(x), num = x => Number.isFinite(x) ? x : 0, txt = (x, k) => typeof x === "string" ? x.trim().slice(0, k) : "", isId = x => /^[a-z0-9]{6,24}$/.test(x);
const ROWS = { posts: new Map(), votes: new Map(), weekly: new Map() }, got = { posts: false, votes: false, weekly: false }, lanes = {}; let on = false, people = {}, cache = null, shown = null, seen = 0; try { seen = +localStorage.getItem(SEEN) || 0; } catch (e) {}
const uid = () => (St.link() || {}).uid || "", canWrite = () => !!(St.link() || {}).write;

/* ---------- reading ---------- */
function start() {
  const l = St.link(); if (on || !l) return; on = true;
  Object.keys(ROWS).forEach(c => l.db.collection(c).onSnapshot(snap => {
    const m = snap.metadata; ROWS[c] = new Map(snap.docs.map(d => [d.id, d.data() || {}])); if (!m.hasPendingWrites && !(m.fromCache && got[c])) stored[c] = ROWS[c].get(l.uid);
    if (due[c].length) ROWS[c].set(l.uid, withDue(c, stored[c])); if (!m.fromCache) got[c] = true; changed(c);
  }, () => {}));
}
function changed(c) { cache = null; if (c === "weekly") sendWeeks(); badge(); if (shown && shown.isConnected) shown.redraw(c); else shown = null; }
// every shared hand that can be played back, newest first
function posts() {
  if (cache) return cache; const list = []; ROWS.posts.forEach((x, by) => { if (isObj(x.p)) Object.entries(x.p).slice(0, 60).forEach(([id, y]) => { if (!isId(id) || !isObj(y)) return; const r = Tb.checkRecord(y.r); if (!r || !Number.isInteger(y.k) || !r.a[y.k] || r.a[y.k][0] !== r.y) return; list.push({ id, by, r, k: y.k, text: txt(y.text, 280), kind: T.GAMES[y.kind] ? y.kind : y.kind === "live" ? "live" : "home", at: num(y.at) }); }); }); return cache = list.sort((a, b) => b.at - a.at);
}
const votesOf = id => { const o = { f: [], c: [], r: [] }; ROWS.votes.forEach((x, by) => { const v = isObj(x.v) && x.v[id]; if (o[v]) o[v].push(by); }); return o; }, myVote = id => { const x = ROWS.votes.get(uid()); return x && isObj(x.v) ? x.v[id] : ""; };
const talkOf = id => { const o = []; ROWS.votes.forEach((x, by) => { const c = isObj(x.c) && x.c[id]; if (Array.isArray(c)) c.slice(0, KEEP.talk).forEach(m => { if (isObj(m) && txt(m.t, 280)) o.push({ by, t: txt(m.t, 280), at: num(m.at) }); }); }); return o.sort((a, b) => a.at - b.at); };
const typed = id => { for (const c of ["posts", "votes", "weekly"]) { const x = ROWS[c].get(id); if (x && txt(x.name, 40)) return txt(x.name, 40); } const b = St.cloud.rows.find(r => r.id === id); return b && b.name || ""; };
const nameOf = id => (people[id] && people[id].name || typed(id) || "A friend") + (id === uid() ? " (you)" : "");
// a name for a seat and for sentences: of a long one only the first part
const short = id => { const n = nameOf(id); return n.length > 14 ? n.split(" ")[0].slice(0, 14) : n; };
// names and pictures come from the friends' accounts, after the page is drawn
async function faces(el) { const put = () => { $$("[data-nm]", el).forEach(x => { x.textContent = nameOf(x.dataset.nm); }); $$("[data-av]", el).forEach(x => setFace(x, x.dataset.ini || nameOf(x.dataset.av), (people[x.dataset.av] || {}).avatarUrl)); }; put(); const ids = [...new Set([...$$("[data-nm]", el).map(x => x.dataset.nm), ...$$("[data-av]", el).map(x => x.dataset.av)])].filter(i => i && !people[i]); if (!ids.length) return; const r = await St.names(ids); ids.forEach(i => { people[i] = r[i] || {}; }); if (el.isConnected) put(); }
const face = (id, n) => `<span class="st-row-thumb av" aria-hidden="true" data-av="${esc(id)}"${n ? ` data-ini="${esc(n)}"` : ""}></span>`, name = id => `<b data-nm="${esc(id)}"></b>`;
function ago(t) { const m = Math.round((Date.now() - t) / 6e4); return m < 2 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : m < 2880 ? "yesterday" : m < 14400 ? `${Math.round(m / 1440)} days ago` : new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
// a dot on the menu while there are shared hands you have not seen
function badge() { const n = posts().some(p => p.by !== uid() && p.at > seen); $$('[data-tab="class"]').forEach(a => { a.classList.toggle("has-news", n); a.setAttribute("aria-label", n ? "Class, new shared hands" : "Class"); }); }
const saw = () => { seen = Date.now(); try { localStorage.setItem(SEEN, String(seen)); } catch (e) {} badge(); };

/* ---------- writing: my own document, as a whole, one write at a time ---------- */
// An edit is a function that changes the document. What arrives while it waits for its turn or is on its way does not know about it, so it is done again on everything that
// arrives, until it is saved and for 20 seconds more. That is why an edit gives the same result every time, also when it is there already: times and new ids are made before it.
// The document is read again right before it is written: this page may have slept while the same person wrote on another device
const due = { posts: [], votes: [], weekly: [] }, stored = {};
function withDue(c, v) { v = JSON.parse(JSON.stringify(v || {})); due[c] = due[c].filter(x => !x.saved || Date.now() - x.saved < 2e4); due[c].forEach(x => { x.f(v); v.name = St.s.name; }); return v; }
function edit(c, f, quiet) {
  const l = St.link(); if (!l || !l.write) return Promise.resolve(false); const x = { f, saved: 0 }, doc = l.db.doc(`${c}/${l.uid}`), show = () => { ROWS[c].set(l.uid, withDue(c, stored[c])); cache = null; if (!quiet) changed(c); }; due[c].push(x); show();
  return lanes[c] = (lanes[c] || Promise.resolve()).then(async () => {
    if (x.saved) return true; // it went along with the one before it
    try { const s = await doc.get(), old = s.metadata.fromCache; if (old && !got[c]) throw new Error("not read yet"); const all = due[c].slice(), v = withDue(c, old ? stored[c] : s.data()); await doc.set(v); stored[c] = v; all.forEach(y => { y.saved = y.saved || Date.now(); }); return true; }
    catch (e) { due[c] = due[c].filter(y => y !== x); show(); if (!quiet) toast("That did not save. Check your connection and try again."); return false; }
  });
}
const newest = (o, k, at) => Object.fromEntries(Object.entries(o).sort((a, b) => at(b[1]) - at(a[1])).slice(0, k)), newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function addPost(p) { const id = newId(), at = Date.now(); return edit("posts", v => { v.p = newest({ ...(isObj(v.p) ? v.p : {}), [id]: { ...p, at } }, KEEP.posts, x => num(x.at)); }).then(ok => ok && id); }
const dropPost = id => edit("posts", v => { if (isObj(v.p)) delete v.p[id]; });
function vote(id, a) { const first = !myVote(id); return edit("votes", v => { v.v = { ...(isObj(v.v) ? v.v : {}), [id]: a }; const k = Object.keys(v.v); if (k.length > KEEP.votes) k.sort().slice(0, k.length - KEEP.votes).forEach(x => { delete v.v[x]; }); }).then(ok => { if (ok && first) St.addXp(3); return ok; }); }
// what was said about the oldest hands goes first when the document gets long: it may have 256 KB
const comment = (id, t) => { const at = Date.now(); return edit("votes", v => { v.c = isObj(v.c) ? v.c : {}; const a = Array.isArray(v.c[id]) ? v.c[id] : []; if (a.some(m => isObj(m) && m.at === at)) return; v.c[id] = [...a, { t, at }].slice(-KEEP.talk); for (const k of Object.keys(v.c).sort()) { if (JSON.stringify(v).length < 8e4) break; if (k !== id) delete v.c[k]; } }); };
// weeks that are not in the shared list yet, such as one played before signing in. When that does not work, it is tried again after a minute
let later = 0;
function sendWeeks() {
  if (later || !canWrite() || !got.weekly) return; const own = ROWS.weekly.get(uid()), w = own && isObj(own.w) ? own.w : {}, last = [...new Set([...Object.keys(w), ...Object.keys(St.s.week)])].sort().slice(-KEEP.weeks), miss = last.filter(k => St.s.week[k] && !w[k]); if (!miss.length) return;
  const add = Object.fromEntries(miss.map(k => { const x = St.s.week[k]; return [k, { score: x.score, net: x.net, at: x.at, h: (x.h || []).map(y => ({ n: y[0], p: y[1] })) }]; }));
  edit("weekly", v => { v.w = { ...add, ...(isObj(v.w) ? v.w : {}) }; Object.keys(v.w).sort().slice(0, -KEEP.weeks).forEach(k => { delete v.w[k]; }); }, true).then(ok => { if (!ok) later = setTimeout(() => { later = 0; sendWeeks(); }, 6e4); });
}
const weekRows = key => { const o = []; ROWS.weekly.forEach((x, by) => { const w = isObj(x.w) && x.w[key]; if (isObj(w)) o.push({ by, score: Math.max(0, Math.min(100, Math.round(num(w.score)))), net: num(w.net), at: num(w.at), h: Array.isArray(w.h) ? w.h.slice(0, 10).filter(isObj).map(y => [num(y.n), num(y.p)]) : [] }); }); const m = St.s.week[key]; if (m && !o.some(r => r.by === uid())) o.push({ by: uid() || "me", ...m, h: m.h || [] }); return o.sort((a, b) => b.score - a.score || b.net - a.net); };

/* ---------- the page of the class ---------- */
function gate() {
  const c = St.cloud.state; if (c === "synced") return ""; if (c === "view") return '<p class="note cl-gate">You can look around. To vote, share hands and join the tables, ask the owner of the school to invite you as an editor.</p>';
  return window.claude ? '<p class="note cl-gate">Sign in to Claude to see your class. If it stays empty, ask the owner of the school to invite you as an editor.</p>' : '<p class="note cl-gate">Your class meets online. Open the school on claude.ai and sign in to see your friends, share hands and play at one table. The weekly challenge works here too: the cards are the same everywhere, and a progress code brings your result online.</p>';
}
function classPage() {
  const { view, plain, light } = pg(); light("#1f4fbf", "#a71930"); let week = T.weekOf().key;
  view.innerHTML = plain(`<header class="page-head"><h1>Class</h1><p>You and your friends: the same cards, shared hands, one table.</p></header>${gate()}<section id="cl-invite" class="stack" hidden></section><section id="cl-week" class="stack"></section><section id="cl-live" class="stack"></section><section id="cl-posts" class="stack"></section><section id="board"></section>`);
  shown = $("#cl-week"); shown.invite = drawInvite; shown.redraw = c => { drawInvite(); if (!c || c === "weekly") kept($("#cl-week"), drawWeek); if (c !== "weekly") kept($("#cl-posts"), drawPosts); if (!c) drawLive(); }; shown.pick = k => { week = k; kept($("#cl-week"), drawWeek); };
  // only the owner can invite, so only the owner reads how, until the first friend is here
  function drawInvite() {
    const el = $("#cl-invite"), here = new Set([...St.cloud.rows.map(r => r.id), ...ROWS.posts.keys(), ...ROWS.votes.keys(), ...ROWS.weekly.keys()]); if (!el) return; here.delete(uid()); el.hidden = !St.cloud.owner || here.size > 0;
    el.innerHTML = el.hidden ? "" : '<h2 class="sub">Bring your friends in</h2><ol class="goals big"><li>Press <b>Share</b> at the top of this page and add your friends.</li><li>Give each of them the role <b>Editor</b>. With less than that they can look around, but not play with you or save.</li><li>They open the link and sign in to Claude. You see them here as soon as they vote, play or join the board.</li></ol>';
  }
  function drawWeek() {
    const el = $("#cl-week"); if (!el) return; const now = T.weekOf(), mine = St.s.week[now.key], rows = weekRows(week), here = week === now.key, all = new Set([now.key]); ROWS.weekly.forEach(x => { if (isObj(x.w)) Object.keys(x.w).forEach(k => /^\d{4}-\d\d$/.test(k) && k < now.key && all.add(k)); }); Object.keys(St.s.week).forEach(k => k < now.key && all.add(k)); const list = [...all].sort().reverse().slice(0, 5), others = weekRows(now.key).filter(r => r.by !== uid() && r.by !== "me").length;
    const chips = list.length > 1 ? `<div class="st-chips wrap" role="group" aria-label="Week">${list.map(k => `<button type="button" data-wk="${k}" aria-pressed="${k === week}">${k === now.key ? "This week" : "Week " + +k.slice(5)}</button>`).join("")}</div>` : "";
    const invite = `<a class="daily wk-top" href="#table-week"><span class="cr-text"><b>This week's challenge</b><small>Ten hands, the same for everyone. Your decisions count, not your luck. Only your first try counts.${window.Lesson.isNew() ? " New to poker? Finish course 1 first." : ""}${others ? ` ${plural(others, "friend")} ${others > 1 ? "have" : "has"} finished.` : ""} ${mine || !St.link() ? "" : `You see ${others ? "their" : "your friends'"} results when you are done.`}</small></span>${window.UI.fan(["Td", "9d"])}<span class="st-btn primary">Play the ten hands</span></a>`;
    const best = Math.max(0, ...rows.map(r => r.h.length)), grid = rows.length > 1 && best ? `<div class="wk-scroll" tabindex="0" role="region" aria-label="Hand by hand"><table class="wk-grid"><caption>Hand by hand: chips won in big blinds, colored by the decisions</caption><thead><tr><th scope="col">Player</th>${Array.from({ length: 10 }, (_, i) => `<th scope="col">${i + 1}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row"><span data-nm="${esc(r.by)}"></span></th>${Array.from({ length: 10 }, (_, i) => { const h = r.h[i]; return h ? `<td class="${h[1] < 0 ? "" : h[1] >= 99 ? "g" : h[1] >= 50 ? "o" : "b"}" title="${h[1] < 0 ? "No decision" : plural(h[1], "point")}">${T.signed(Math.round(h[0] * 10) / 10)}</td>` : "<td></td>"; }).join("")}</tr>`).join("")}</tbody></table></div>` : "";
    el.innerHTML = `${mine ? "" : invite}${mine || !here || list.length > 1 ? `<div class="st-shelf-head"><h2>${here ? mine ? "This week's challenge" : "Results" : `Challenge of week ${+week.slice(5)}`}</h2>${chips}</div>${here && !mine ? '<p class="note">The results of this week open when you have played the ten hands.</p>' : rows.length ? `<div class="st-rows">${rows.map((r, i) => `<div class="st-row"><span class="st-row-num">${i + 1}</span>${face(r.by)}<span>${name(r.by)}<small>${T.signed(r.net)} ${noun(r.net, "big blind")}</small></span><span class="st-row-col"><b>${r.score}</b> ${noun(r.score, "point")}</span></div>`).join("")}</div>${grid}${here ? '<p class="note">New hands every Monday.</p>' : ""}` : '<p class="note">Nobody has played yet.</p>'}` : ""}`;
    $$("[data-wk]", el).forEach(b => b.onclick = () => shown.pick(b.dataset.wk)); faces(el);
  }
  function drawLive() { const el = $("#cl-live"); if (el && window.Live) window.Live.card(el); }
  function drawPosts() {
    const el = $("#cl-posts"); if (!el) return; const list = posts(), l = St.link(); if (!l) { el.innerHTML = ""; return; }
    el.innerHTML = `<div class="st-shelf-head"><h2>Shared hands</h2><span>What would you do?</span></div>${list.length ? `<div class="st-rows">${list.slice(0, 40).map(p => { const v = votesOf(p.id), n = v.f.length + v.c.length + v.r.length, c = talkOf(p.id).length, todo = p.by !== uid() && !myVote(p.id); return `<a class="st-row post-row" href="#post-${p.id}">${face(p.by)}<span class="pr-text"><span class="pr-who">${name(p.by)}<small>${ago(p.at)}</small></span>${p.text ? `<span class="pr-q">${esc(p.text)}</span>` : ""}<small>${plural(n, "vote")}${c ? `, ${plural(c, "comment")}` : ""}</small></span><span class="pr-cards">${mini(Tb.pairs(p.r.c[p.r.y]))}${mini(Tb.replay(p.r, p.k).board)}</span>${todo ? '<span class="st-pill good">Vote</span>' : icon("right")}</a>`; }).join("")}</div>` : `<p class="note">Nothing shared yet. Open a hand you played, press <b>Share with the class</b>, and your friends vote on what they would have done.</p>`}`; faces(el);
  }
  shown.redraw(); window.Page.drawBoard(); saw();
}
const mini = list => list.length ? `<span class="hand tight mini">${window.UI.cards(list, { size: "sm" })}</span>` : "";

/* ---------- one shared hand: vote, then compare ---------- */
const MOVE = { f: "f", k: "c", c: "c", b: "r", r: "r" };
function postPage(id) {
  const { view, room, light, go } = pg(), p = posts().find(x => x.id === id), g = p && T.GAMES[p.kind] || T.GAMES.mixed; light(g.color, g.color2);
  if (!p) { if (St.cloud.state !== "local" && got.posts || !window.claude) return go("class"); view.innerHTML = room('<div class="crumbs"><a class="st-btn glass small back" href="#class">' + icon("left") + 'Class</a></div><h1 class="sr">Shared hand</h1><p class="note" id="post-wait">Fetching the hand.</p>', "page-room"); shown = $("#post-wait"); shown.redraw = c => { if (c === "posts" || !c) pg().refresh(); }; setTimeout(() => { const w = $("#post-wait"); if (w) w.textContent = "This hand is not here any more, or you are not signed in."; }, 10000); return; }
  document.body.classList.add("at-table"); const r = p.r, G = Tb.replay(r, p.k), L = Tb.legal(G), me = r.y, mine = p.by === uid(), did = MOVE[r.a[p.k][1]], o = Co.advise(G, me, true), opts = [...(L.check ? [] : [["f", "Fold", o.fold]]), ["c", L.check ? "Check" : `Call ${Co.chips(L.call, G.bb)}`, o.call], ...(L.raise ? [["r", L.bet ? "Bet" : "Raise", o.raise]] : [])];
  if (!mine) G.seats[me].name = short(p.by);
  view.innerHTML = room(`<header class="crumbs table-head"><a class="st-btn glass small back" href="#class">${icon("left")}<span class="hide-s">Class</span></a><h1>What would you do?</h1><span class="count">${esc(O.STREET[G.street])}, pot ${Co.chips(Tb.pot(G), G.bb)}</span>${window.Ranks.button}</header>
    <div class="play-grid full"><div class="stack"><div id="post-table">${O.html(G, { me, you: mine, under: O.holds(G, me, mine ? {} : { lead: "Holding", who: "The hand in question" }) })}</div><div id="post-dock"></div></div>
    <aside class="stack"><section class="st-glass st-panel post-by"><div class="pb-head">${face(p.by)}<span>${name(p.by)}<small>${ago(p.at)}</small></span></div>${p.text ? `<p class="pb-q">${esc(p.text)}</p>` : ""}</section><section class="st-glass st-panel"><h2>Moves so far</h2>${O.logHTML(G, me, mine)}</section><section class="st-glass st-panel"><h2>Comments</h2><div id="post-talk" class="talk"></div>${canWrite() ? '<form id="post-form"><label class="sr" for="post-say">Your comment</label><textarea id="post-say" rows="1" maxlength="280" placeholder="Say something"></textarea><button type="submit" class="st-btn glass small">Post</button></form>' : ""}</section></aside></div>`, "page-room table-room");
  const lg = $(".log", view); lg.scrollTop = lg.scrollHeight;
  // a vote or a comment can take a while. Whoever has gone on to another hand in the meantime sees that one, so each hand draws only into its own page
  const dk = $("#post-dock"), tk = $("#post-talk"), dock = () => { if (dk.isConnected) kept(dk, () => drawDock(dk), ".votes"); };
  function drawDock(el) {
    const v = votesOf(id), my = myVote(id), n = v.f.length + v.c.length + v.r.length;
    if (!mine && !my) { el.innerHTML = `${window.Tour.offer()}<div class="action-bar vote-bar">${opts.map(([k, t]) => `<button type="button" class="st-btn glass" data-vote="${k}">${t}</button>`).join("")}</div><p class="waiting">${canWrite() ? "Vote first. Then you see the others, the coach and what really happened." : "Voting needs an invitation as an editor."}</p>`; $$("[data-vote]", el).forEach(b => { b.disabled = !canWrite(); b.onclick = async () => { $$("[data-vote]", el).forEach(x => { x.disabled = true; }); if (await vote(id, b.dataset.vote)) toast("Vote counted. +3 XP"); dock(); }; });
      const t = $("[data-tour]", el); if (t) t.onclick = () => window.Tour.start(window.Tour.table(G, me, short(p.by)), () => { dock(); const b = $("[data-vote]", dk); if (b) b.focus({ preventScroll: true }); }); return; }
    const w = p.r.w[me], best = o.best; el.innerHTML = `<div class="votes" role="group" aria-label="Votes" tabindex="-1">${opts.map(([k, t, x]) => `<div class="vote ${k === my ? "mine" : ""}"><b>${t}</b><span class="vbar" role="img" aria-label="${plural(v[k].length, "vote")}"><i style="width:${n ? v[k].length / n * 100 : 0}%"></i></span><span class="vn">${v[k].length}</span>${gradePill(x.grade)}<small>${v[k].map(i => `<span data-nm="${esc(i)}"></span>`).join(", ")}</small></div>`).join("")}</div>
      <div class="verdict big"><span class="st-pill gold">Coach</span><p>${esc(best.why)}</p></div><div class="dock-end"><span class="st-outline net" aria-hidden="true">${T.signed(w)}</span><div class="de-text"><b>${mine ? "You" : `<span data-nm="${esc(p.by)}"></span>`} ${{ f: "folded", c: L.check ? "checked" : "called", r: L.bet ? "bet" : "raised" }[did]}${did === "r" ? ` ${L.bet ? "" : "to "}${Co.chips(r.a[p.k][2], G.bb)}` : ""}.</b><small>The hand ended ${w > 0 ? `${Co.chips(w, G.bb)} ahead` : w < 0 ? `${Co.chips(-w, G.bb)} behind` : "even"}.</small></div><div class="st-actions"><a class="st-btn primary" href="#hand-c${id}">See the whole hand</a>${mine ? '<button type="button" class="st-btn glass" id="post-drop">Take it down</button>' : ""}</div></div>`; faces(el);
    const d = $("#post-drop", el); if (d) twice(d, "post " + id, "Tap again to remove", async () => { if (await dropPost(id)) toast("The hand is no longer shared"); });
  }
  function talk() { const el = tk; if (!el.isConnected) return; const c = talkOf(id), open = mine || myVote(id) || !canWrite(); el.innerHTML = !c.length ? '<p class="note">No comments yet.</p>' : open ? c.map(m => `<div class="said"><span class="sd-who">${name(m.by)}<small>${ago(m.at)}</small></span><p>${esc(m.t)}</p></div>`).join("") : `<p class="note">${plural(c.length, "comment")}. You can read ${c.length > 1 ? "them" : "it"} after your vote.</p>`; faces(el); }
  const f = $("#post-form"); if (f) { const t = $("#post-say"), size = t.oninput = () => { t.style.height = "auto"; t.style.height = Math.min(120, t.scrollHeight) + "px"; }; t.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); f.requestSubmit(); } }; f.onsubmit = async e => { e.preventDefault(); const x = t.value.trim(); if (!x) return; t.value = ""; size(); if (!await comment(id, x) && t.isConnected) { t.value = [x, t.value].filter(Boolean).join(" "); size(); } }; }
  shown = dk; shown.redraw = () => { if (!posts().some(x => x.id === id)) return go("class"); dock(); talk(); }; dock(); talk(); faces(view); if (p.at > seen) saw();
}

/* ---------- what can be done with a hand you look at again ---------- */
const moveWords = (m, bb) => `${O.STREET[m.s]}: ${m.a}${m.to ? ` ${m.a === "bet" ? "" : "to "}${Co.chips(m.to, bb)}` : ""}`, worstOf = G => G.find(m => m.g === "mistake") || G.find(m => m.g === "ok") || G[0], gradeOf = G => !G.length ? "" : G.some(m => m.g === "mistake") ? "mistake" : G.some(m => m.g === "ok") ? "ok" : "best";
// item: { r, g?, kind, title, week?, id? (in the notebook), by? (the name of the friend who played it, if it was not you) }
function handPage(item, back) {
  const { view, room, light } = pg(), g = T.GAMES[item.kind] || T.GAMES.mixed; light(g.color, g.color2); view.innerHTML = room('<div id="table"></div>', "page-room table-room"); let saved = item.id || "";
  T.replay($("#table"), item, { back, title: item.title, who: item.by, actions: `<section class="st-glass st-panel hand-do"><h2>This hand</h2><div class="st-actions">${window.Ask.state === "off" ? "" : `<button type="button" class="st-btn primary" data-ask="Go through ${item.by ? "my friend's" : "my"} decisions in this hand with me. What was good, what would you change, and what is the one thing to remember?">${icon("chat")}Talk it through with the coach</button>`}<button type="button" class="st-btn glass" id="h-save"></button><button type="button" class="st-btn glass" id="h-share">${icon("people")}Share with the class</button></div><div id="h-note"></div></section>`, onMount(el, x) {
    const G = x.item.g, save = $("#h-save", el), share = $("#h-share", el), note = $("#h-note", el);
    const paint = () => { const h = saved && St.book.hand(saved); if (!h) saved = ""; save.innerHTML = saved ? "Remove from notebook" : `${icon("book")}Save to notebook`; if (!saved) { note.innerHTML = ""; return; } if (!$("textarea", note)) { note.innerHTML = '<label class="field" for="h-text"><span>Your note</span><textarea id="h-text" rows="3" maxlength="500" placeholder="What do you want to remember?"></textarea></label>'; const t = $("textarea", note); t.value = h.note; t.onchange = () => { St.book.save("hands", { note: t.value.trim() }, saved); toast("Note saved"); }; } };
    save.onclick = () => { if (saved) { St.book.drop("hands", saved); saved = ""; toast("Removed from your notebook"); } else { if (St.book.full()) return toast("Your notebook holds 40 hands. Remove one first."); saved = St.book.save("hands", { r: item.r, kind: item.kind, title: item.title, note: "", net: item.r.w[item.r.y] || 0, g: gradeOf(G), by: item.by || "" }); toast("Saved to your notebook"); } paint(); };
    share.hidden = !G.length || !St.link() || !!item.by; share.onclick = () => { if (!canWrite()) return toast("Ask the owner of the school to invite you as an editor"); if (item.kind === "week" && item.week === T.weekOf().key) return toast("This hand is part of the running challenge. You can share it from Monday."); shareSheet(item, G); }; paint();
  } });
}
function shareSheet(item, G) {
  const d = document.createElement("dialog"), w = worstOf(G); d.className = "ask sheet"; d.setAttribute("aria-labelledby", "sh-t"); d.innerHTML = `<form class="sheet-in" method="dialog"><header><h2 id="sh-t">Share this hand</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close">${icon("x")}</button></header><p class="note">Your friends see the hand up to one decision and vote on what they would do. Then they see what happened.</p><fieldset class="pick"><legend>Which decision?</legend>${G.map(m => `<label><input type="radio" name="k" value="${m.k}" ${m === w ? "checked" : ""}><span>${esc(moveWords(m, item.r.bl[1]))}</span></label>`).join("")}</fieldset><label class="field" for="sh-q"><span>Your question, if you like</span><textarea id="sh-q" rows="2" maxlength="280" placeholder="Would you have called here?"></textarea></label><div class="st-actions"><button type="submit" class="st-btn primary">Share with the class</button></div></form>`;
  document.body.append(d); d.addEventListener("close", () => d.remove()); d.addEventListener("click", e => { if (e.target === d) d.close(); }); $("[data-x]", d).onclick = () => d.close();
  $("form", d).onsubmit = async e => { e.preventDefault(); const b = $('[type="submit"]', d); b.disabled = true; const id = await addPost({ r: item.r, k: +$("[name=k]:checked", d).value, text: $("#sh-q", d).value.trim(), kind: item.kind }); if (id) { d.close(); toast("Shared with the class"); location.hash = "post-" + id; } else b.disabled = false; }; d.showModal();
}

/* ---------- the notebook ---------- */
function notebook() {
  const { view, plain, light } = pg(); light("#a71930", "#0e6b45"); const list = St.book.hands();
  view.innerHTML = plain(`${window.Plan.chips("notebook")}<header class="page-head"><h1>Notebook</h1><p>Hands worth remembering, with your own notes.</p></header>${list.length ? `<div class="st-rows">${list.map(h => T.handRow({ ...h, no: 0 }, `#hand-n${h.id}`) + (h.note ? `<p class="nb-note">${esc(h.note)}</p>` : "")).join("")}</div>` : `<p class="note">Empty so far. Open a hand you played and press <b>Save to notebook</b>. A hand from a real evening works too.</p><div class="st-actions"><a class="st-btn primary" href="#play">Play a few hands</a><a class="st-btn glass" href="#check">Put in your own hand</a></div>`}`);
  shown = view.firstElementChild; shown.redraw = () => {};
}

pages.push({ re: /^class$/, tab: "class", run: classPage }, { re: /^post-([a-z0-9]+)$/, tab: "class", run: m => postPage(m[1]) }, { re: /^notebook$/, tab: "you", run: notebook },
  { re: /^hand-([schrtpwloebkn])(\d+)$/, tab: "play", run(m) { const h = T.sessionHand(+m[2], m[1]), hard = m[1] === "h", own = { r: ["night", "The table"], t: ["stop", "The table"], p: ["evening", "The table"], w: ["tapes", "The tapes"], o: ["sol-game", "The game"], l: ["lake-table", "The table"], e: ["envelopes", "The tin"], b: ["big-table", "The table"], k: ["handshake", "The winter"], n: ["sketchbook", "The book"] }[m[1]]; if (!h || !h.r) return pg().go(hard ? "hard" : own ? own[0] : "play"); handPage({ ...h, title: `${hard ? T.spotName(h.id) : h.kind === "sol" ? T.gameName(h.kind) : (T.GAMES[h.kind] || T.GAMES.home).title}, hand ${h.no}` }, own || (hard ? ["hard-" + (T.hard || {}).sit, "Back"] : [m[1] === "c" ? "climb" : "table-" + h.kind, "Table"])); } },
  { re: /^hand-n([a-z0-9]+)$/, tab: "you", run(m) { const h = St.book.hand(m[1]), r = h && Tb.checkRecord(h.r); if (!r) return pg().go("notebook"); handPage({ r, kind: h.kind, title: h.title || "Saved hand", id: h.id, by: h.by }, ["notebook", "Notebook"]); } },
  { re: /^hand-c([a-z0-9]+)$/, tab: "class", run(m) { const p = posts().find(x => x.id === m[1]); if (!p) return pg().go("post-" + m[1]); if (p.by !== uid() && !myVote(p.id) && canWrite()) return pg().go("post-" + p.id); handPage({ r: p.r, kind: p.kind, title: "Shared hand", by: p.by === uid() ? "" : short(p.by) }, ["post-" + p.id, "Vote"]); } });
St.on(what => { if (what === "board" && shown && shown.isConnected && shown.invite) shown.invite(); if (what === "link" || what === "status") { start(); sendWeeks(); if (/^(class|post-)/.test(location.hash.slice(1)) && window.Page && !$("dialog[open]")) window.Page.refresh(); } });
start();
window.Klass = { handPage, weekly: () => sendWeeks(), posts, nameOf, faces, face, name, canWrite, uid, ago, mini, isObj, num, txt, edit };
})();
