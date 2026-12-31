/* What a table looks like: planks in the hut, tiles at the hospital, velvet at the opera. Every place of the journey and every room has its own cloth, its own wood around it and its own lamp above it.
   One line for each: "what it is made of, its color, the rail, the line on the rail, the light of the lamp", and for many of them what the light does: a fire flickers, water throws its light at the table,
   another train passes by. The materials and the lights are drawn in looks.css. A second visit sits at the same table as the first one, and a
   new place without a line fails the test tools/t/looks.js. Whoever likes the green felt better can have it everywhere (the page Settings, or beside a table) */
(function (root) {
"use strict";
const LOOK = {
  // the six rooms of the career, and the quick tables by way of them (air.js knows which table is in which room)
  kitchen: "oil #0e5d42 #6b4628 #8a6440 #fde0b0", bar: "felt #6a2a1c #2a1712 #8a6438 #fdc890 neon", club: "felt #1c3f66 #3b1f18 #8c7442 #fbe6c4", casino: "felt #641c4c #16131a #a88a44 #f4ecf6 slots", big: "velvet #38207a #120f18 #b48e40 #e4d8fb", last: "velvet #54400f #1b1206 #caa450 #fde2a4 candles",
  // the line
  annes: "tile #1d5660 #59666b #94a8ad #dcf2ea neon", boatshed: "wood #24525a #85704e #a8946c #fdd9a0 water", border: "leather #58451c #2b2114 #a0864a #fbe4b4 lamp", bridges: "stone #28564f #2f3a3c #7c8c88 #e6f0e4 water", carriage: "velvet #3b2c66 #4a2416 #b4904c #fdcf92 rails", claypit: "brick #6a3022 #38201a #8c5a40 #fdb48a kiln", clocktower: "stone #35475f #86682e #c4a454 #f4e8c8 lamp", deepend: "mosaic #125060 #46606a #9cc4ca #daf0f2 water",
  fair: "stripe #86381f #2c3768 #d8b45e #fde0a0 slots", ferry: "wood #274c66 #6a5230 #a08a5c #e8eef4 water", foundry: "steel #45372c #23201d #9c5c2e #fdb880 kiln", foxglove: "quilt #663454 #4a3a26 #a08c60 #fbdcc8 fire", gasstation: "leather #76331c #848e94 #ccd4d8 #dff0f8 neon", gate: "canvas #2c4a60 #3a4248 #9cb0be #eaf4fb", halfway: "halves #643c18 #2b3a3c #a48a54 #fdd49c candles",
  hut: "wood #573722 #38241a #7c5a38 #fdc088 fire", icestation: "ice #1f4254 #5d7078 #acc6d0 #d8ecf8 aurora", inn: "tartan #33486c #5c3f24 #94744a #fdce98 fire", ironworks: "steel #4c2a20 #1f262c #a0502c #fda47c kiln", juliet: "felt #1c4c62 #74492a #c4a454 #fbe8c4 lamp", juniper: "felt #2a4a35 #4a2d18 #ac8a46 #fbe6bc", landsend: "wood #3a4c5a #74382a #a0705a #dfe8f0 cloud",
  lanternbay: "velvet #75372a #2b2440 #c89c50 #fdc080 lamp", lighthouse: "stone #21385c #7a3826 #d4cebe #fbf0c4 beam", lodge: "leather #52361e #3a2817 #9c7c4c #fdc890 fire", longpier: "wood #2a4e62 #85704e #b09a70 #fbe0b0 water", marble: "marble #38344f #6c5630 #ceb26e #fbecd0 glint", mill: "canvas #4e432c #3c2c1a #8a744c #fdd6a0 fire", mirrorlake: "ice #1c424e #682628 #c4d2d6 #e4f0f4 water",
  monastery: "stone #3c4728 #3b2a17 #8a7646 #fdd292 candles", morning: "paper #35455a #2a2522 #a44438 #f8f0dc", mosswood: "felt #33562e #4a3420 #8c7c4c #e0ead6 fire", nightingale: "velvet #671b32 #1d1724 #c49c50 #fdd8a8 stage", opera: "velvet #541e35 #6c5222 #d8b660 #fde2b4 stage", paperstreet: "lozenge #762637 #22304a #c4b89c #f8ecd8", pass: "wood #2e475e #583722 #94a4b0 #e2eef8 fire",
  pinestreet: "felt #26564a #80643a #b49a66 #f8f0d8", post: "leather #614a18 #24443b #b0904c #fbe2ac", quarryhill: "mosaic #4a4f57 #60402c #9a9ea4 #f4ecdc cloud", redbarn: "wood #66272a #443618 #94743c #fdcc8c lamp", saltmarsh: "canvas #335752 #54476a #a4a88c #ecf0e0 cloud", saturday: "velvet #1f2e4c #664116 #d2a850 #fdd498 lamp", silverpass: "stars #232b50 #687288 #b8c2d8 #d4dcf4 aurora",
  stonegate: "stone #4a525a #393e44 #ac8a44 #f8e8c4 cloud", swan: "parquet #5e3142 #23406b #d4a0b8 #fbdcd4 ball", roomseven: "halves #1f4739 #6e5a3c #a8905c #f4f0dc", tugboat: "wood #5a2f22 #2c3a44 #b08a50 #fdd8a0 lamp", wrongstation: "leather #24405f #5a4a34 #a09468 #f0f0e4 neon", fleamarket: "quilt #6a3b2e #3c4a5a #b89a62 #fbe8c0 cloud", wire: "tartan #2f4a3a #4a3626 #9c8a5c #f0f0d8 lamp", tollbooth: "stripe #7a3426 #2f4d5e #d8c8a0 #fdf0d0 lamp", fairweather: "parquet #4a3a63 #6a4a2c #c8a860 #fbe8d0 glint", lowwater: "canvas #355058 #7a6a4c #b4a47c #eef0e4 water", mole: "velvet #22202c #110f17 #4a4656 #8c84a4", somebody: "lozenge #2f5a45 #3e2b4a #b8a070 #fbe8c4 cloud", topbank: "felt #254335 #15181a #bc9c50 #f8f0d8", vineyard: "wood #582a3b #67482a #a4844c #fdd29c candles", wedding: "linen #743040 #2a5548 #d8c8a4 #fde6c8 candles", windmere: "velvet #3b3964 #64422a #bcbcd4 #dce0f4 water", taxistand: "leather #5a4a1c #26303f #c89c3a #fde0a0 lamp", bookbus: "oil #5e4512 #2f4a70 #d3a02a #fde4b0 lamp", laundry: "tile #7a3850 #4f6a72 #e3aebc #e6f4fa neon",
  // the night train and its dining car, the chairs at Wanda's tapes, the table by the lake, and the one game against the coach
  train: "velvet #23305c #54301e #b4904c #fdcc90 rails", diner: "linen #6b2a34 #4e2c1c #c8b48c #fddcb0 rails", tapes: "felt #1f4650 #22252b #7c8c94 #dcecf4 screen", lake: "wood #2a4858 #54402a #9cacb4 #e0ecf4 water", sol: "felt #0e6245 #54422e #a88e52 #fbe2b0"
};
const LINE = /^([a-z]+)((?: #[0-9a-f]{6}){4})(?: ([a-z]+))?$/, parse = t => { const m = String(t || "").match(LINE); return m && { of: m[1], c: m[2].trim().split(" "), light: m[3] || "" }; };
if (typeof module !== "undefined" && module.exports) { module.exports = { LOOK, parse }; return; }

const KEY = "showdown-cloth", MODES = [["own", "Each its own"], ["green", "Always green"]], VARS = ["--felt", "--rail", "--inlay", "--lamp"]; let mode = "own"; try { if (localStorage.getItem(KEY) === "green") mode = "green"; } catch (e) {}
// el: whatever holds the table for as long as somebody sits at it. The table itself is drawn anew after every move
let now = null;
function put(el) { const w = root.Air && root.Air.at(), x = mode === "own" && w && parse(LOOK[w[0]]); if (!x) { off(el); now = el; return; } now = el; el.dataset.cloth = x.of; x.c.forEach((c, i) => el.style.setProperty(VARS[i], c)); if (x.light) el.dataset.light = x.light; else delete el.dataset.light; el.classList.toggle("lt-still", !!(root.Feel && !root.Feel.moves)); wake(); }
function off(el) { delete el.dataset.cloth; delete el.dataset.light; el.classList.remove("lt-still"); VARS.forEach(v => el.style.removeProperty(v)); if (now === el) now = null; }
/* The light lies over the table and lets every click through. Three parts for what goes on, and one for what happens now and then: a car, a train, a flash of lightning, at the moment when it can be heard (air.js) */
const box = '<div class="lt" aria-hidden="true"><i></i><i></i><i></i><b></b></div>', HAPPENS = { thunder: "flash", car: "car", train: "train" };
function event(name) { const b = now && now.isConnected && mode === "own" && HAPPENS[name] && !now.classList.contains("lt-still") && now.querySelector(".lt b"); if (!b) return false; b.className = ""; void b.offsetWidth; b.className = "lt-" + HAPPENS[name]; b.onanimationend = () => { b.className = ""; }; return true; }
// what moves by itself costs a little power: the light over a table and the colors behind a page. After 2 minutes without a hand on the Mac or on a controller all of it
// stands still until somebody comes back, and with Movement off it never begins
const REST = 2 * 60e3, H = document.documentElement; let last = 0, timer = 0;
function tick() { if (Date.now() - last > REST) { H.classList.add("at-rest"); clearInterval(timer); timer = 0; } }
function wake() { last = Date.now(); H.classList.remove("at-rest"); if (!timer) timer = setInterval(tick, 15e3); }
const calm = () => { H.classList.toggle("moves-off", !!(root.Feel && !root.Feel.moves)); };
for (const t of ["pointermove", "pointerdown", "keydown", "wheel", "pad-press"]) document.addEventListener(t, () => { if (Date.now() - last > 1000) wake(); }, { passive: true, capture: true });
document.addEventListener("DOMContentLoaded", calm); wake();
root.Looks = { LOOK, MODES, parse, put, off, box, event, tick, again: () => { calm(); if (now) put(now); }, get mode() { return mode; }, set mode(m) { mode = m === "green" ? "green" : "own"; try { localStorage.setItem(KEY, mode); } catch (e) {} } };
})(typeof self !== "undefined" ? self : this);
