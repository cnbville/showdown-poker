/* The door to the back room: one table in 3D, with one person across from you. The room is a page of its own (backroom/ in the repository). It lives in the Mac app, because only
   the app can keep its pictures, its voice and its music on this Mac, so that it works without internet. In a browser there is no such app, and nothing of this shows.
   Here are the card on the Play page, the page #backroom, and the window the room opens in. Everything you know stays where it was: the room has its own chips and its own keys in
   the storage (they start with "backroom-"), and touches neither the career nor the missions. */
(function () {
"use strict";
const { $, $$, esc, plural, icon } = window.UI, App = window.Update, pages = window.PAGES = window.PAGES || [], pg = () => window.Page, HERE = "#backroom";
const mb = n => Math.round(n / 1e6), kept = () => { try { const g = JSON.parse(localStorage.getItem("backroom-game")), s = g && g.T && g.T.seats; return g.v === 1 && s && s.length === 2 && g.T.hand && !g.T.end ? { you: s[0].stack, she: s[1].stack, hands: g.T.hand } : null; } catch (e) { return null; } };

/* ---------- how far the room is ---------- */
// null: this is not the app. Otherwise what the card says, and what its button does: "go", or a word for the app
function door() {
  const s = App && App.now; if (!s) return null;
  if (!s.big) return s.app === "next" ? { t: "Open the app again to go in", p: "The room needs the newest app, and that is in its place already. Quit the school with Command and Q, and open it again. Then the room comes by itself." }
    : s.app === "hand" ? { t: "The room needs the newest app", p: "This one cannot replace itself from where it is. Download it, then drag it into Applications. Your progress stays.", b: "Download the app", go: "download" }
    : { t: "A newer app is on its way", p: `It has a room in 3D: Vera at a table under one lamp. The app comes by itself. ${s.failed || ""}` };
  const { need, have, busy, waits, failed } = s.big, some = `${mb(have)} of ${mb(need)} MB`;
  if (have >= need) { const g = kept(); return g ? { t: "Your chair is still warm", p: `You have ${plural(g.you, "chip")}, Vera has ${g.she}, after ${plural(g.hands, "hand")}.`, b: "Go on playing", go: "go" } : { t: "Vera is waiting", p: "Just the two of you under one lamp, with her voice and her music. You both start with 200 chips. Whoever has all of them at the end has won.", b: "Go in", go: "go" }; }
  if (busy) return { t: "The room is on its way", p: `${some} are here. Once all of it is, the room works without internet.`, k: have / need };
  if (waits) return { t: "The room waits for better internet", p: `This Mac is on a phone or has to save data. With all its voices and the music the school needs ${mb(need - have)} MB more. You can fetch them now all the same.`, b: "Fetch it now", go: "files" };
  return { t: "The room is not all here yet", p: `${some} are here. ${failed || "The rest comes by itself as soon as there is internet."}`, b: failed ? "Try again" : "Fetch it now", go: "files", k: have / need };
}
function card() {
  const d = door(); if (!d) return "";
  const inside = `<img src="backroom/card.webp" alt="" width="1500" height="500"><span class="br-text"><small>One table in 3D</small><b>${esc(d.t)}</b><span>${esc(d.p)}</span>${d.k == null ? "" : `<span class="br-bar" aria-hidden="true"><i style="width:${Math.round(d.k * 100)}%"></i></span>`}</span>`;
  return d.go === "go" ? `<a class="br-card" href="${HERE}">${inside}<span class="st-btn primary">${esc(d.b)}</span></a>` : `<div class="br-card">${inside}${d.b ? `<button type="button" class="st-btn primary" data-br="${d.go}">${esc(d.b)}</button>` : ""}</div>`;
}
const section = () => { const c = card(); return c ? `<section class="stack"><h2 class="sub">The back room</h2>${c}</section>` : ""; };
// the app has news: only the cards on the page change
if (App) App.watch(() => { for (const c of $$(".br-card")) { const now = card(); if (c.dataset.was === now) continue; const t = document.createElement("template"); t.innerHTML = now; const n = t.content.firstChild; n.dataset.was = now; c.replaceWith(n); } });
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".br-card [data-br], a.br-card"); if (!b) return;
  if (b.dataset.br) App.tell(b.dataset.br); else if (location.hash === HERE) { e.preventDefault(); enter(); }   // on the page of the room the address is already right
});

/* ---------- the window it opens in ---------- */
let win = null, came = false, direct = location.hash === HERE;   // direct: the page was loaded at this address, after an update or a crash. Then the door stays closed until somebody opens it
function enter() {
  if (win) return; App.touch();
  win = document.createElement("div"); win.id = "backroom-win"; win.innerHTML = '<iframe title="The back room" src="backroom/index.html?school"></iframe>'; const f = win.firstChild;
  f.onload = () => {
    const w = f.contentWindow, b = w.document.getElementById("b-back"); if (b) { b.hidden = false; b.onclick = leave; } f.focus(); w.focus();
    // two lines for the log of the app: that the room is there, and a while after somebody has sat down, how it runs. Until the room is there, "room" is only its canvas
    const at = Date.now(), since = t => (Date.now() - t) / 1000; let seen = 0, sat = 0, beat = 0; const look = setInterval(() => {
      const r = w.room; if (!win || win.firstChild !== f) return clearInterval(look); if (!r || !r.stage) return; if (!seen) { seen = 1; note(`ready after ${since(at).toFixed(1)} seconds`); }
      if (w.document.body.classList.contains("at-title")) return; if (!sat) sat = Date.now(); if (!beat && r.sound.radio && r.sound.radio.now) beat = since(sat) || .1; if (since(sat) < (beat ? 14 : 30)) return; clearInterval(look);
      // how bright the last picture is, from 0 to 255. Asked of the drawing itself, because some Macs of GitHub show no drawings on their screen
      let light = -1; try { const g = r.stage.r.getContext(), W = g.drawingBufferWidth, H = g.drawingBufferHeight, px = new w.Uint8Array(W * 4); let sum = 0; r.stage.draw(0); for (let k = 1; k < 7; k++) { g.readPixels(0, Math.floor(H * k / 7), W, 1, g.RGBA, g.UNSIGNED_BYTE, px); for (let i = 0; i < px.length; i++) if (i % 4 < 3) sum += px[i]; } light = Math.round(sum / W / 18); } catch (e) {}
      note(`${r.rate} pictures a second, ${r.stage.W} x ${r.stage.H} dots, light ${light} of 255, sound ${r.sound.c ? r.sound.c.state : "missing"}, ${beat ? `music after ${beat.toFixed(1)} seconds` : "no music"}, ${Object.keys(r.voice.book ? r.voice.book.lines : {}).length} lines of her voice, ${r.game.brain.w ? "a worker thinks" : "the page thinks"}`);
    }, 250);
    w.addEventListener("error", e => note(`${e.message} (${(e.filename || "").split("/").pop()}:${e.lineno})`)); w.addEventListener("unhandledrejection", e => note(e.reason && e.reason.message || e.reason));
  };
  document.body.append(win); document.documentElement.classList.add("in-backroom");
}
function close() { if (!win) return; win.remove(); win = null; document.documentElement.classList.remove("in-backroom"); }
function leave() { if (came) history.back(); else location.hash = "play"; setTimeout(() => { if (win) location.hash = "play"; }, 500); }
const note = t => App.tell(`note back room: ${t}`);
window.addEventListener("hashchange", () => { came = location.hash === HERE; direct = false; if (!came) close(); });

pages.push({ re: /^backroom$/, tab: "play", run() {
  if (!door()) { if (App && !App.now) return void wait(); return void pg().go("play"); }
  pg().light("#5b1420", "#0e3b2a");
  pg().view.innerHTML = pg().plain(`<header class="crumbs">${pg().back("play", "Play")}</header><header class="page-head"><h1>The back room</h1><p>A game of its own. It has its own chips, and nothing in it touches your career or your missions.</p></header>${card()}`);
  if (!direct && door().go === "go") enter();
} });
// the app speaks a moment after the page is there
function wait() { pg().view.innerHTML = pg().plain(`<header class="page-head"><h1>The back room</h1></header>`); let once = false; App.watch(() => { if (once || location.hash !== HERE) return; once = true; pg().refresh(); }); }
window.Backroom = { section, card, leave, note, full: () => App.tell("full"), get open() { return !!win; } };
})();
