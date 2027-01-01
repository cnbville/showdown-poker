// node cards/make.js: makes the pictures of the Mercury deck for the school, all from Mercury.js, the deck as it came.
//   site/cards/emblems-<s|m|l>.webp   the eight emblems in a row: spade, heart, diamond, club, then silver heart, silver diamond, blue diamond, green club
//   site/cards/back-<s|m>.webp        the back
//   backroom/page/data/cards.webp     all 52 faces, 13 in a row, and the back in the last column, for the 3D room. Whole cards here: nothing else draws them there
// The stock, the rim, the numbers and the small suits are not in the pictures: the style sheet and the font draw them (cards/README.md).
// Only run it again when the deck itself changes.
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const SRC = fs.readFileSync(path.join(__dirname, "Mercury.js"), "utf8"), OUT = path.join(__dirname, "..", "site", "cards");

/* ---------- the deck, and the same deck with other metals ---------- */
const load = s => { const m = { exports: {} }; new Function("module", "globalThis", s)(m, {}); return m.exports; };
const SILVER = /const silver=(\[[^\]]*\])/, RUBY = /const ruby=\[[^\]]*\]/, WHITE = "'0:ffffff 35:f7f8ff 85:dedfe9 100:c8cada'", RED = "'0:ff9091 16:ff4c54 65:ff2536 100:ff4350'";
if (![SILVER, RUBY].every(r => r.test(SRC)) || !SRC.includes(WHITE) || !SRC.includes(RED)) throw Error("Mercury.js is not the deck that this script knows");
const SAPPHIRE = "['00030a','000c1e','001a42','003078','0a4cc0','1f6ff0','4a93ff','a3c8ff','f2f7ff']", EMERALD = "['000502','00140b','00301b','00502e','008049','0aa862','2ad082','96f0c2','f2fff8']";
const DECK = {
  plain: load(SRC),
  black: load(SRC.replace(RUBY, "const ruby=" + SRC.match(SILVER)[1]).replace(RED, WHITE)),          // hearts and diamonds in silver
  blue: load(SRC.replace(RUBY, "const ruby=" + SAPPHIRE).replace(RED, "'0:b4d0ff 16:78a9ff 65:5593ff 100:74a7ff'")),
  green: load(SRC.replace(SILVER, "const silver=" + EMERALD).replace(WHITE, "'0:b2f5d0 16:60dd9b 65:37c982 100:58d796'"))
};
const EMBLEMS = [["plain", "As"], ["plain", "Ah"], ["plain", "Ad"], ["plain", "Ac"], ["black", "Ah"], ["black", "Ad"], ["blue", "Ad"], ["green", "Ac"]];
/* a cell of the row is this part of a card of 1000 x 1400 */
const CELL = [150, 328, 700, 740];

const EMB = '<g transform="translate(154 333) scale(1.73)">', INDEX = '<g transform="translate(172 64)';
const size = (svg, box, w, h) => svg.replace(/width="\d+" height="\d+" viewBox="[^"]*"/, `width="${w}" height="${h}" viewBox="${box.join(" ")}"`);
function emblem(deck, id) { const s = DECK[deck].svg(id), defs = s.indexOf("</defs>") + 7, from = s.indexOf(EMB), to = s.indexOf(INDEX); if (from < defs || to < from) throw Error("another deck?"); return s.slice(0, defs) + s.slice(from, to) + "</svg>"; }

module.exports = { DECK, EMBLEMS, CELL, emblem, size };
if (require.main === module) (async () => {
  const b = await chromium.launch(), p = await b.newPage(); fs.mkdirSync(OUT, { recursive: true });
  /* draw four times as large, then halve twice: fine lines stay even */
  const draw = (list, w, h, q, ground) => p.evaluate(async ([list, w, h, q, ground]) => {
    const K = 4, big = document.createElement("canvas"); big.width = w * list.length * K; big.height = h * K; const x = big.getContext("2d"); if (ground) { x.fillStyle = ground; x.fillRect(0, 0, big.width, big.height); }
    for (const [i, s] of list.entries()) { const im = new Image(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s); await im.decode(); x.drawImage(im, i * w * K, 0, w * K, h * K); }
    let from = big; for (let k = K / 2; k >= 1; k /= 2) { const c = document.createElement("canvas"); c.width = w * list.length * k; c.height = h * k; const y = c.getContext("2d"); y.imageSmoothingQuality = "high"; y.drawImage(from, 0, 0, c.width, c.height); from = c; }
    return from.toDataURL("image/webp", q).split(",")[1];
  }, [list, w, h, q, ground]);
  const save = (name, data) => { const f = path.join(OUT, name), d = Buffer.from(data, "base64"); fs.writeFileSync(f, d); console.log(name, d.length, "bytes"); };
  for (const [n, k, q] of [["s", .1, .92], ["m", .3, .88], ["l", .6, .88]]) { const w = Math.round(CELL[2] * k), h = Math.round(CELL[3] * k); save(`emblems-${n}.webp`, await draw(EMBLEMS.map(([d, id]) => size(emblem(d, id), CELL, w * 4, h * 4)), w, h, q)); }
  for (const [n, w, q] of [["s", 100, .9], ["m", 300, .88]]) save(`back-${n}.webp`, await draw([size(DECK.plain.svg("back"), [0, 0, 1000, 1400], w * 4, w * 5.6)], w, w * 1.4, q, "#050508"));
  /* the 3D room cuts the corners itself. So every card fills its field, and its rim is twice as wide as on the deck: across the table it would be thinner than a dot of the screen */
  const W = 288, H = 403, all = [...'shdc'].flatMap(s => [...'23456789TJQKA'].map(r => r + s).concat('back'));
  const sheet = await p.evaluate(async ([list, W, H]) => {
    const c = document.createElement("canvas"); c.width = W * 14; c.height = H * 4; const x = c.getContext("2d"); x.imageSmoothingQuality = "high";
    for (const [i, [s, back]] of list.entries()) { const im = new Image(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s); await im.decode(); const X = i % 14 * W, Y = Math.floor(i / 14) * H; x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip();
      x.fillStyle = "#08080c"; x.fillRect(X, Y, W, H); x.drawImage(im, X, Y, W, H);
      const g = x.createLinearGradient(X + W * .1, Y, X + W * .9, Y + H); for (const [k, v] of back ? [[0, "#f4f5fa"], [.14, "#a9aab7"], [.3, "#8b8c99"], [.5, "#c9cad5"], [.7, "#8b8c99"], [.86, "#a9aab7"], [1, "#e6e7f0"]] : [[0, "#d6d9e0"], [.12, "#8c8c98"], [.26, "#6e6e79"], [.48, "#b4b5c1"], [.64, "#7c7c86"], [.78, "#6e6e79"], [1, "#c9c9d8"]]) g.addColorStop(k, v);
      x.fillStyle = g; x.beginPath(); x.rect(X, Y, W, H); x.roundRect(X + 2.6, Y + 2.6, W - 5.2, H - 5.2, W * .049 - 2.6); x.fill("evenodd"); x.restore(); }
    return c.toDataURL("image/webp", .86).split(",")[1];
  }, [all.map(c => [size(DECK.plain.svg(c), [0, 0, 1000, 1400], W, H), c === "back"]), W, H]);
  save("../../backroom/page/data/cards.webp", sheet);
  await b.close();
})();
