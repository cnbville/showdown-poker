/* Settings: everything that can be switched, on one page. The switches at a table are the same ones: those of the table come from tables.js, what can be heard and seen from feel.js, so nothing is kept here.
   While the page is open the kitchen of the first evening can be heard (air.js), so whoever makes something louder or softer hears it at once. In the Mac app the menu Go leads here, too (mac/school.json) */
(function () {
"use strict";
const { $, $$, card } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page, mac = () => !!window.Update;
// the big files with the voices, the places and the music: all there, or still on their way
const here = () => !!window.Speak && window.Speak.here(), coming = () => { const s = window.Update && window.Update.now; return !!(s && s.big && s.big.have < s.big.need); };
const box = (name, inner, cls = "") => `<section class="st-glass st-panel se-panel ${cls}"><h2>${name}</h2>${inner}</section>`;
function sounds() {
  const { row, talks } = window.Feel; return row("sound", "Everything", "All sounds together. The back room goes by it, too") + (here() ? row("people", "Their voices", "What the people say at a table and in the story") + (talks() ? row("voice", "Sol's voice", "What the coach tells you between two hands") : "") + row("air", "The place", "Wind, a fire, a full room: every place has its own sounds") + row("music", "Music", "9 beats, one after the other, at every table") + window.Radio.line() + '<p class="note">On this page you hear the kitchen where the story begins, so you can compare. Everything that is said is also written: nobody misses a word with the sound off.</p>'
    : `<p class="note">${coming() ? "The voices, the sounds of the places and the music are still on their way to this Mac. Their switches show up here as soon as everything has arrived." : mac() ? "Here you hear the cards, the chips and every move." : 'In a browser you hear the cards, the chips and every move. The Mac app also has voices, a sound for every place and music: you find it under <a href="#you">You</a>.'}</p>`);
}
// [keys, what they do]. A word of the game stands here behind its meaning, because this page may be somebody's first one
const KEYS = () => [["At a table", [["F", "Give up the hand (fold)"], ["C", "Stay in for the lowest price (check or call)"], ["R", "Put in more (raise)"], ["\u2191 \u2193", "Put in a little more or less"], ["H", "Ask the coach for a hint"], ["N", "Next hand"], ["O", "Open or close their cards after a hand"], ["M", "Sound on or off"]]],
  ["Questions and told hands", [["1 9", "The answer with this number"], ["Space", "Play or stop a told hand"], ["\u2190 \u2192", "One step back, or one step on"]]], ["In the back room", [["1 2", "Answer Vera"], ["N", "The next beat"]]],
  ["Everywhere", [["/", "Search the school"], ...(mac() ? [["\u2318 ,", "These settings"], ["\u2318 1", "Home. The menu Go shows the keys of the other pages"], ["\u2318 +", "Everything larger. With \u2212 it gets smaller, with 0 it is as it was"]] : [])]]];
// only the app can fill the screen by itself, and only since it knows the word (level 3, the one with the big files)
const screen = () => { const s = window.Update && window.Update.now; return s && s.big ? box("The screen", '<div class="choice"><span>Full screen<small>Only the table, without the window around it. Once more brings the window back</small></span><div class="st-chips"><button type="button" id="se-full">Switch</button></div></div>') : ""; };
// how the school begins (title.js)
const start = () => box("The start", window.Tables.choice("door", "The home page with everything on it, or the title screen: one table, one lamp, and somebody who waits for you") + '<p class="note"><a href="#title">Look at the title screen</a></p>');
const keys = () => `<div class="se-keys">${KEYS().map(([name, L]) => `<h3>${name}</h3><dl>${L.map(([k, t]) => `<div><dt>${k.split(" ").map(x => `<kbd>${x}</kbd>`).join(k === "1 9" ? "<i>to</i>" : "")}</dt><dd>${t}</dd></div>`).join("")}</dl>`).join("")}</div>`;
let was = false;
function page() {
  const { view, room } = pg(), T = window.Tables, F = window.Feel; was = here(); pg().light("#1f4fbf", "#0e6b45");
  view.innerHTML = room(`${window.Plan.chips("settings")}<header class="page-head"><h1>Settings</h1><p>What you choose here counts at once and at every table. The switches beside a table are the same ones.</p></header>
    <div class="cols${screen() ? " se-app" : ""}"><div class="stack"><div class="se-lot">${box("Sound", sounds())}${screen()}</div>${box("Keys", keys(), "se-board")}</div>
    <div class="stack">${box("Cards and tables", `<div class="se-deck" aria-hidden="true">${["As", "Kh", "Qd", "Jc"].map(c => card(c)).join("")}</div>${T.choice("deck", "With four colors diamonds are blue and clubs are green")}${T.choice("open", "When a hand is over everybody's cards open, or they stay closed as in a real room")}${T.choice("cloth", "Planks in the hut, velvet at the opera: every place has a table of its own. Or the green felt everywhere")}`)}
    <div class="se-lot">${box("At the table", `${T.choice("fast", "How long the others think")}${F.still() ? '<p class="note">Your device asks for less motion, so cards and chips do not fly here.</p>' : F.row("moves", "Movement", "Cards and chips fly across the table")}${T.choice("hide", "What kind of player somebody is. Or you find out by watching")}`)}
    ${box("The coach", `${T.choice("coach", "When you hear how good your move was")}<div id="se-sol"${T.chosen("coach") === "off" ? " hidden" : ""}>${T.choice("sol", "Between two hands, never while you are thinking")}</div><p class="note">Some evenings of the story have no coach. There the switch does nothing.</p>`)}</div>
    ${box("A controller", window.Pad.card(), "se-board")}
    <div class="stack se-more">${start()}<p class="note">Your name, the code that takes your progress to another device, and starting over: all of it is under <a href="#you">You</a>.</p></div></div></div>`, "page-room settings-room"); pg().chosen();
  const full = $("#se-full", view); if (full) full.onclick = () => window.Update.tell("full");
  $$("[data-set]", view).forEach(b => b.onclick = () => { const [k, v] = b.dataset.set.split(":"); T.choose(k, v); $$("[data-set]", b.parentElement).forEach(x => x.setAttribute("aria-pressed", String(x === b))); if (k === "coach") $("#se-sol", view).hidden = v === "off"; });
}
pages.push({ re: /^settings$/, tab: "you", run: page });
if (window.Update && window.Update.watch) window.Update.watch(() => { if (pg() && pg().shown === "settings" && (here() !== was || !$("#se-full"))) page(); });
})();
