/* Works out how often each of the 169 starting hands wins against each other one, and writes site/js/pairs.js. Needed only once: the numbers never change.
   node tools/pairs.js count 2000 1 out/a.json    plays 2,000 boards with every pair of cards against every other one (about 15 seconds, the third number is the seed)
   node tools/pairs.js write out/a.json ...       puts the counts together */
const fs = require("fs"), path = require("path"), P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), [, , what, ...rest] = process.argv, C = B.CODES, at = {}; C.forEach((c, k) => { at[c] = k; });
const A = [], Z = [], K = []; for (let a = 0; a < 52; a++) for (let b = a + 1; b < 52; b++) { const x = Math.max(a % 13, b % 13), y = Math.min(a % 13, b % 13); A.push(a); Z.push(b); K.push(at[x === y ? P.RANKS[x] + P.RANKS[x] : P.RANKS[x] + P.RANKS[y] + (Math.floor(a / 13) === Math.floor(b / 13) ? "s" : "o")]); }
if (what === "count") {
  const [n, seed, out] = rest, rng = P.seeded(+seed), win = new Float64Array(169 * 169), all = new Float64Array(169 * 169), buf = new Array(7), v = new Int32Array(1326);
  for (let g = 0; g < +n; g++) {
    const d = P.shuffle(Array.from({ length: 52 }, (_, i) => i), rng).slice(0, 5), used = new Set(d), L = []; d.forEach((c, i) => { buf[i + 2] = c; }); for (let k = 0; k < 1326; k++) if (!used.has(A[k]) && !used.has(Z[k])) { buf[0] = A[k]; buf[1] = Z[k]; v[k] = T.rank(buf, 7); L.push(k); }
    for (let i = 0; i < L.length; i++) { const h = L[i], a = A[h], z = Z[h], x = v[h], row = K[h] * 169; for (let j = 0; j < L.length; j++) { const o = L[j]; if (A[o] === a || A[o] === z || Z[o] === a || Z[o] === z) continue; all[row + K[o]]++; win[row + K[o]] += x > v[o] ? 1 : x === v[o] ? .5 : 0; } }
  }
  fs.writeFileSync(out, JSON.stringify({ win: Array.from(win), all: Array.from(all) }));
} else {
  const win = new Float64Array(169 * 169), all = new Float64Array(169 * 169); rest.forEach(f => { const x = JSON.parse(fs.readFileSync(f)); x.win.forEach((y, i) => { win[i] += y; all[i] += x.all[i]; }); });
  // one letter for each pair of hands, in the order of Bots.CODES, only the half above the diagonal: the other half is what is left to 100%
  let s = ""; for (let a = 0; a < 169; a++) for (let b = a + 1; b < 169; b++) { const e = win[a * 169 + b] / all[a * 169 + b]; s += String.fromCharCode(35 + Math.max(0, Math.min(90, Math.round((e - .05) * 100)))).replace("\\", "~"); }
  fs.writeFileSync(path.join(__dirname, "..", "site", "js", "pairs.js"), `/* How often each of the 169 starting hands wins against each other one, a tie counts half. One letter for each two hands, in steps of 1%, in the order of Bots.CODES.\n   Written by tools/pairs.js, from every pair of cards against every other one on thousands of boards */\n(function (root) {\n"use strict";\nconst S = "${s}", M = new Float32Array(169 * 169).fill(.5); let k = 0;\nfor (let a = 0; a < 169; a++) for (let b = a + 1; b < 169; b++) { const c = S.charCodeAt(k++), e = .05 + ((c === 126 ? 92 : c) - 35) / 100; M[a * 169 + b] = e; M[b * 169 + a] = 1 - e; }\nconst Pairs = { M }; if (typeof module !== "undefined" && module.exports) module.exports = Pairs; else root.Pairs = Pairs;\n})(typeof self !== "undefined" ? self : this);\n`); console.log(s.length, "pairs of hands");
}
