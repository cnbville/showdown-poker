/* A game controller for the whole school: on every page, at every table and in the back room.
   Nothing happens here until somebody has connected one and pressed a button. Only then this file looks at it, once for every picture, and it stops as soon as the controller is gone or nobody sees the page.
   On a page the left stick and the cross walk from button to button. At a table the round buttons are the moves, the cross changes how much, and the stick walks through everything around the table.
   It has no power of its own: whatever it does is a click or a key that somebody could have pressed. What the buttons do stands on the page Settings (card), and in the corner of a button while the controller is in use (pad.css) */
(function () {
"use strict";
const { $, $$, toastLater } = window.UI, H = document.documentElement, still = matchMedia("(prefers-reduced-motion: reduce)");
// what is printed on the 4 round buttons (below, right, left, above), on the 2 at the shoulders, on the small ones in the middle. The place of a button counts, not its letter
const MARKS = { xbox: ["A", "B", "X", "Y", "LB", "RB", "View", "Menu"], ps: ["\u2715", "\u25CB", "\u25A1", "\u25B3", "L1", "R1", "Create", "Options"], nin: ["B", "A", "Y", "X", "L", "R", "\u2212", "+"] };
const kindOf = id => /xbox|045e/i.test(id) ? "xbox" : /054c|dualsense|dualshock|playstation|sony|^wireless controller/i.test(id) ? "ps" : /057e|nintendo|joy-?con|pro controller/i.test(id) ? "nin" : "xbox";
const find = () => { try { return [...navigator.getGamepads()].find(g => g && g.connected && g.buttons.length > 9 && g.axes.length > 1) || null; } catch (e) { return null; } };

/* ---------- where somebody is ---------- */
// the back room lies over the page and is a page of its own
const room = () => { const f = window.Backroom && window.Backroom.open && $("#backroom-win iframe"); try { return f && f.contentWindow.room ? f.contentDocument : null; } catch (e) { return null; } };
const seen = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 3 && r.height > 3 && !e.closest("[hidden],[inert]") && getComputedStyle(e).visibility !== "hidden"; };
// the buttons of a move that waits for somebody, or the one for the next hand
function moves(d) {
  const other = d !== document, one = (s, e = d) => [...e.querySelectorAll(s)].find(seen) || null;
  if (other) { if (one("#panel")) return null; if (!one("#act")) return one("#after") ? { next: one("#next") } : null; return { call: one("#call"), fold: one("#fold"), raise: one("#raise"), hint: one("#hint"), sizes: [...d.querySelectorAll("#sizes button")], size: parseFloat(d.getElementById("to").getAttribute("aria-valuetext")) || 0 }; }
  if (d.querySelector("dialog[open]")) return null; const call = one("#tb-dock [data-act=call], #hc-dock [data-act=call]"); if (!call) { const next = one("#tb-dock [data-go=next]"); return next ? { next } : null; }
  const box = call.closest("#tb-dock, #hc-dock"); return { call, fold: one("[data-act=fold]", box), raise: one("[data-act=raise]", box), hint: one("[data-go=hint], [data-bean]", box), sizes: [...box.querySelectorAll("[data-to]")], size: window.Tables.size };
}
// the part of the page that can be seen between the bar at the top and the one at the bottom
const free = d => { const a = d === document && $(".bar"), b = d === document && $(".phonebar"), at = a ? a.getBoundingClientRect() : null, h = d.defaultView.innerHeight; return [at && at.bottom > 0 && at.top < 20 ? at.bottom : 0, b && seen(b) ? b.getBoundingClientRect().top : h]; };
// in a wide window the head of a page and its menu stand beside it (wide.css). Where something is: 0 in the bar, 1 beside the page, 2 on the page
const beside = () => { const s = $("#view .side"); return s && getComputedStyle(s).display !== "contents" ? s : null; }, part = (e, s) => e.closest(".bar,.phonebar") ? 0 : s && s.contains(e) ? 1 : 2;
const inside = (e, [hi, lo]) => { const r = e.getBoundingClientRect(); return e.closest(".bar,.phonebar") ? true : r.bottom > hi + 8 && r.top < lo - 8; };

/* ---------- from button to button ---------- */
const WAY = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
let mine = null;   // what the stick has walked to. As long as something is chosen that way the lower button presses it, also at a table
const chosen = d => mine && mine.isConnected && d.activeElement === mine && seen(mine) ? mine : null;
function list(d) {
  const top = [...d.querySelectorAll('dialog[open], [aria-modal="true"]')].filter(seen).pop() || d.body, y = d.defaultView.scrollY;
  // a row of cards that moves sideways can be chosen with the keyboard as a whole. The stick goes to the cards in it
  return [...top.querySelectorAll("a[href],button,input,select,textarea,summary,[tabindex]")].filter(e => !e.disabled && e.tabIndex >= 0 && e.type !== "hidden" && !e.matches(".skip") && (e.matches("a,button,input,select,textarea,summary") || !e.querySelector("a[href],button")) && !e.closest('[aria-hidden="true"]') && seen(e) && e.getBoundingClientRect().bottom + y > 0);
}
const gap = (a, b, c, d) => Math.max(0, c - b, a - d), spot = e => { const L = e.getClientRects(); return L.length > 1 ? L[0] : e.getBoundingClientRect(); };   // a link that goes over 2 lines is where it begins
// the nearest one that way. Beside something means in the same row, and only if nothing is there a little above or below it. Above and below means whatever is closest
function next(from, way, all) {
  const a = spot(from), [dx, dy] = WAY[way]; let best = null, least = Infinity;
  for (const e of all) {
    if (e === from || e.contains(from) || from.contains(e)) continue; const b = spot(e), mid = dx ? dx * (b.left + b.right - a.left - a.right) / 2 : dy * (b.top + b.bottom - a.top - a.bottom) / 2; if (mid <= 3) continue;
    const over = dx ? Math.min(a.right, b.right) - Math.max(a.left, b.left) : Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (over > .5 * (dx ? Math.min(a.width, b.width) : Math.min(a.height, b.height))) continue;
    const side = dx ? gap(a.top, a.bottom, b.top, b.bottom) : gap(a.left, a.right, b.left, b.right), off = dx ? Math.abs(a.top + a.bottom - b.top - b.bottom) / 2 : Math.abs(a.left + a.right - b.left - b.right) / 2; if (dx && side > 60) continue;
    const s = Math.max(0, -over) + side * (dx ? 4 : 1.6) + off * .15 + (dx && side ? 5e3 : 0); if (s < least) { least = s; best = e; }
  }
  return best;
}
const glide = (d, y, again) => { const w = d.defaultView, box = [...d.querySelectorAll("dialog[open]")].pop(), at = box ? [box, ...box.querySelectorAll("*")].find(e => e.scrollHeight > e.clientHeight + 8 && /auto|scroll/.test(getComputedStyle(e).overflowY)) : null; (at || w).scrollBy({ top: y, behavior: again || still.matches ? "auto" : "smooth" }); };
function take(e, d, again) {
  mine = e; e.focus({ preventScroll: true }); const p = part(e, beside()); if (p) e.scrollIntoView({ block: "nearest", inline: "nearest" }); if (p === 2) { const [hi, lo] = free(d), r = e.getBoundingClientRect(), y = r.top < hi + 14 || r.height > lo - hi - 90 ? r.top - hi - 70 : r.bottom > lo - 14 ? r.bottom - lo + 70 : 0; if (Math.abs(y) > 1) glide(d, y, again); }
}
function walk(d, way, again) {
  const v = free(d), all = list(d), S = beside(), a = all.includes(d.activeElement) ? d.activeElement : null, flat = way === "left" || way === "right", [hi, lo] = v;
  if (a && a.type === "range" && flat) { a.value = +a.value + (+a.max - +a.min) / 40 * (way === "right" ? 1 : -1); for (const t of ["input", "change"]) a.dispatchEvent(new d.defaultView.Event(t, { bubbles: true })); return; }
  // nothing is chosen yet, or the page has been moved away from it: begin with what can be seen
  if (!a || !inside(a, v)) { const L = all.filter(e => inside(e, v) && part(e, S)), b = way === "up" ? L[L.length - 1] : !a && L.find(e => e.matches(".primary")) || L.find(e => part(e, S) === 2) || L[0]; return b ? take(b, d, again) : glide(d, (way === "up" ? -.5 : .5) * (lo - hi), again); }
  // the bar and what stands beside the page stay where they are while the page moves. So up and down keep to one of them, and from the page the bar is reached only at its top
  const at = part(a, S), far = d.defaultView.scrollY > 12, mid = e => { const r = e.getBoundingClientRect(); return r.top + r.bottom; };
  let b = next(a, way, all.filter(e => { const p = part(e, S); return flat ? !p === !at : !at ? inside(e, v) : p === at || !p && (at === 1 || !far); }));
  // going left leads to what stands beside the page from everywhere, going right leads back: to what can be seen, or to the nearest one if there is nothing to press in sight
  if (!b && flat && at === (way === "left" ? 2 : 1)) { const L = all.filter(e => part(e, S) === 3 - at).sort((x, y) => Math.abs(mid(x) - mid(a)) - Math.abs(mid(y) - mid(a))); b = L.find(e => inside(e, v)) || L[0] || null; }
  if (b && !flat) { const r = b.getBoundingClientRect(), out = way === "down" ? r.top - lo : hi - r.bottom; if (out > (lo - hi) * .45) return glide(d, (way === "up" ? -.5 : .5) * (lo - hi), again); }
  if (b) take(b, d, again); else if (!flat) glide(d, (way === "up" ? -.5 : .5) * (lo - hi), again);
}
// a click can draw a part of the page anew. The new button at the same place is the chosen one then
function click(e, d) {
  if (/^(range|text|number|search)$/.test(e.type)) return; const s = e.id ? "#" + CSS.escape(e.id) : e.tagName.toLowerCase() + [...e.attributes].filter(a => /^(data-|href$|aria-label$)/.test(a.name)).map(a => `[${a.name}="${a.value.replace(/["\\]/g, "\\$&")}"]`).join("");
  e.click(); setTimeout(() => { if (mine !== e || e.isConnected && d.activeElement === e) return; const a = d.activeElement, m = moves(d); if (a && a !== d.body && a.isConnected && !(m && (a === m.call || a === m.next))) mine = a; else { let n = null; try { n = d.querySelector(s); } catch (x) {} if (n && seen(n) && !m) take(n, d, true); else if (n && seen(n)) { mine = n; n.focus({ preventScroll: true }); } else mine = null; } }, 30);
}

/* ---------- what the buttons do ---------- */
const key = (d, k, code = k) => { const w = d.defaultView; (d === document ? d.activeElement || d.body : w).dispatchEvent(new w.KeyboardEvent("keydown", { key: k, code, bubbles: true, cancelable: true })); };
const count = () => [document.getElementsByTagName("*").length, $$("[hidden]").length, $$("dialog[open]").length].join();
function back(d) {
  if (d !== document) { if (!d.getElementById("panel").hidden) return key(d, "Escape"); if (d.body.classList.contains("at-title")) window.Backroom.leave(); return; }
  const box = [...d.querySelectorAll("dialog[open]")].pop(); if (box) { const x = $('[data-x],[aria-label^="Close"],[data-close],[data-t="end"]', box); if (x) x.click(); else box.close(); return; }
  const was = count(); key(d, "Escape"); if (count() !== was) return; if ($("#tb-dock")) return;   // a table is only left by its own button, or by the small one in the middle
  home();
}
function home() { const a = $("#view a.back"); if (a) a.click(); else if (!/^#?(home)?$/.test(location.hash)) location.hash = "home"; else if (window.Door && window.Door.at === "title") location.hash = "title"; }
// one more or one less, or the next one of the sizes beside the slider
function size(d, m, way) {
  if (!m.raise) return; if (way === "up" || way === "down") { if (d === document && d.activeElement !== d.body) d.activeElement.blur(); return key(d, way === "up" ? "ArrowUp" : "ArrowDown"); }
  const L = m.sizes.filter(seen).sort((a, b) => a.dataset.to - b.dataset.to), e = way === "right" ? L.find(x => x.dataset.to > m.size + .01) : L.reverse().find(x => x.dataset.to < m.size - .01); if (e) e.click();
}
function press(k, way, again) {
  const d = room() || document, m = moves(d), c = chosen(d); use(d); if (!again) document.dispatchEvent(new Event("pad-press"));   // whoever plays with a controller is there, too: light and sounds stay awake (looks.js, air.js)
  if (way) return k < 16 && m && m.call && !c ? size(d, m, way) : walk(d, way, again); if (again) return;
  // a button that is out of sight is not pressed. The first time only brings it back
  const go = e => { if (!e) return; if (d === document && !inside(e, free(d))) return void e.scrollIntoView({ block: "center" }); mine = null; e.click(); };
  if (k === 0) { if (c) return click(c, d); if (m) return go(m.call || m.next); const L = list(d).filter(e => inside(e, free(d)) && !e.closest(".bar,.phonebar")), e = L.find(x => x.matches(".primary,#next,#sit")) || L[0]; return e && take(e, d); }
  if (k === 1) { if (c && (d === document ? $("#tb-dock") && !d.querySelector("dialog[open]") : d.getElementById("panel").hidden)) { c.blur(); mine = null; return; } if (m && m.call) return go(m.fold); return back(d); }
  if (k === 2) return m && go(m.hint); if (k === 3) return m && go(m.raise);
  if (k === 4 || k === 5) { if (d !== document) return k === 5 && key(d, "n", "KeyN"); if (m || $("#tb-dock") || d.querySelector("dialog[open]")) return; const L = $$(".st-tabs a[data-tab], .phonebar a[data-tab]").filter(seen), i = L.findIndex(a => a.hasAttribute("aria-current")), e = L[(Math.max(0, i) + (k === 5 ? 1 : -1) + L.length) % L.length]; if (e) { mine = null; e.click(); } return; }
  if (k === 8) { if (d !== document) return window.Backroom.leave(); if (d.querySelector("dialog[open]")) return back(d); mine = null; return home(); }
  if (k === 9) { if (d !== document) { const b = d.getElementById("b-set"); return b && (d.getElementById("panel").hidden ? b.click() : key(d, "Escape")); } if (d.querySelector("dialog[open]")) return; mine = null; if (location.hash === "#settings") history.back(); else location.hash = "settings"; }
}

/* ---------- looking at it ---------- */
let on = 0, was = {}, turn = false, tick = 0, kind = "xbox";
// while the controller is in use everybody sees what is chosen and which button does what. A mouse or a key ends that
function use(d) {
  if (H.dataset.pad !== kind) { H.dataset.pad = kind; MARKS[kind].slice(0, 4).forEach((x, i) => H.style.setProperty("--pad-" + i, `"${x}"`)); } H.classList.add("pad"); if (d === document) return;
  const h = d.documentElement; if (!d.getElementById("pad-look")) { const s = d.createElement("style"); s.id = "pad-look"; s.textContent = `.pad *{cursor:none!important}.pad :focus:not([tabindex="-1"]){outline:3px solid #fff;outline-offset:3px}${["call", "fold", "hint", "raise"].map((x, i) => `.pad #${x}{position:relative}.pad #${x}::after{content:"${MARKS[kind][i]}"}`).join("")}.pad #next{position:relative}.pad #next::after{content:"${MARKS[kind][0]}"}.pad :is(#call,#fold,#hint,#raise,#next)::after{position:absolute;top:-9px;right:-7px;display:grid;place-items:center;min-width:24px;height:24px;border-radius:12px;background:#fff;color:#111;font:700 13px/1 system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.4)}`; d.head.append(s); for (const t of ["pointermove", "pointerdown", "keydown"]) d.addEventListener(t, away, { capture: true, passive: true }); } h.classList.add("pad");
}
function away(e) { if (!H.classList.contains("pad") || !e.isTrusted || e.type === "pointermove" && !e.movementX && !e.movementY) return; H.classList.remove("pad"); mine = null; const d = room(); if (d) d.documentElement.classList.remove("pad"); }
for (const t of ["pointermove", "pointerdown", "keydown"]) document.addEventListener(t, away, { capture: true, passive: true });
// what is held down right now: the buttons by their number, the left stick as 16 to 19
const SIDES = ["up", "down", "left", "right"], down = g => { const o = {}; g.buttons.forEach((b, i) => { if (i < 16 && (b.pressed || b.value > .5)) o[i] = 1; }); const [x, y] = g.axes; if (Math.max(Math.abs(x), Math.abs(y)) > .55) o[Math.abs(x) > Math.abs(y) ? x < 0 ? 18 : 19 : y < 0 ? 16 : 17] = 1; return o; };
function frame(t) {
  on = 0; const g = find(); if (!g || document.hidden) return; const now = down(g), here = document.hasFocus();
  for (const k in now) { const n = +k, way = n > 15 ? SIDES[n - 16] : n > 11 ? SIDES[n - 12] : ""; if (!was[k]) { now[k] = t + 380; if (here) press(n, way, false); } else { now[k] = was[k]; if (way && t > was[k]) { now[k] = t + 95; if (here) press(n, way, true); } } }
  was = now; const y = g.axes[3] || 0; if (here && Math.abs(y) > .22) { const d = room() || document; use(d); glide(d, Math.sign(y) * (Math.abs(y) - .15) ** 1.6 * 34, true); }
  // a small shake when it is your turn, where the controller can do that
  if (++tick % 12 === 0 && H.classList.contains("pad")) { const m = moves(room() || document), my = !!(m && m.call); if (my && !turn && window.Feel && window.Feel.moves) shake(g, 90, .3); turn = my; }
  on = requestAnimationFrame(frame);
}
const shake = (g, ms, k) => { const v = g.vibrationActuator; if (v && v.playEffect) try { const p = v.playEffect("dual-rumble", { duration: ms, weakMagnitude: k, strongMagnitude: k / 2 }); if (p && p.catch) p.catch(() => {}); } catch (e) {} };
const run = () => { const g = find(); if (!g || on || document.hidden) return; kind = kindOf(g.id); was = down(g); on = requestAnimationFrame(frame); };
addEventListener("gamepadconnected", e => { run(); if (!find()) return; use(document); toastLater(`Controller connected. ${MARKS[kind][0]} chooses, ${MARKS[kind][1]} goes back, ${MARKS[kind][7]} opens the settings`); if (window.Page && window.Page.shown === "settings") window.Page.refresh(); });
addEventListener("gamepaddisconnected", () => { if (!find()) { H.classList.remove("pad"); mine = null; if (window.Page && window.Page.shown === "settings") window.Page.refresh(); } });
document.addEventListener("visibilitychange", run); addEventListener("hashchange", () => { mine = null; }); run();

/* ---------- the page Settings ---------- */
function rows() {
  const g = find(), [a, b, x, y, l, r, , menu] = MARKS[g ? kindOf(g.id) : "xbox"]; return [["Everywhere", [["Stick", "Walk from button to button. The other stick moves the page"], [a, "Press what is chosen"], [b, "Close what is open, or go back"], [`${l} ${r}`, "The tab before or after this one"], [menu, "These settings, and back again"]]],
    ["At a table and in the back room", [[a, "Stay in for the lowest price (check or call). After the hand: the next one"], [b, "Give up the hand (fold)"], [y, "Put in more (raise)"], [x, "Ask the coach for a hint"], ["\u2191 \u2193", "Put in a little more or less"], ["\u2190 \u2192", "The sizes beside the slider"], ["Stick", `Walk around the table. ${b} brings you back to your cards`]]]];
}
const card = () => { const g = find(); return `<p class="note">${g ? "Your controller is connected." : "Connect one to your Mac, with a cable or over Bluetooth, and press any of its buttons. Then you need no mouse and no keyboard."}</p><div class="se-keys">${rows().map(([name, L]) => `<h3>${name}</h3><dl>${L.map(([k, t]) => `<div><dt>${k.split(" ").map(x => `<kbd>${x}</kbd>`).join("")}</dt><dd>${t}</dd></div>`).join("")}</dl>`).join("")}</div>`; };
window.Pad = { card, get here() { return !!find(); }, get running() { return !!on; }, list, next, MARKS, kindOf };
})();
