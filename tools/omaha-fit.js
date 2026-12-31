// Makes the tables of omaha-coach.js for the moves before the flop out of the hands that tools/omaha-rates.js has kept: node tools/omaha-fit.js file...
// One hand swings by 25 big blinds and more, so a single number from a few hundred hands says little. What is alike is counted together: every situation of a family (first in, somebody only called, one raise ...) has the
// curve of its family, a height of its own, and its own numbers count as much as they are sure. A better hand never gets a lower number than a worse one.
const fs = require("fs"), LIMITS = [0, .02, .06, .12, .2, .3, .42, .6, 1], CHIPS = [0, 12, 26, 60, 1e9], GROUP = [[0], [1, 2], [3, 4], [5, 6, 7]], show = process.env.SHOW;
const rows = process.argv.slice(2).flatMap(f => fs.readFileSync(f, "utf8").trim().split("\n").map(l => JSON.parse(l))).filter(r => !r.jam);
const cells = {}, deep = CHIPS.slice(1).map(() => [0, 0]); // family, move, chips, situation, part of the hands: [how many, sum, sum of squares]
for (const r of rows) {
  const d = r.d == null ? 100 : r.d, z = CHIPS.findIndex((x, i) => d < CHIPS[i + 1]), b = Math.max(0, LIMITS.findIndex((x, i) => r.x < LIMITS[i + 1])), key = (r.n === 2 && !r.k.startsWith("two") ? "two " : "") + r.k, fam = key.split(" ")[0] + (key.startsWith("two") ? " " + key.split(" ")[1] : ""); deep[z][0]++; deep[z][1] += Math.log(d);
  for (const m of ["c", "r"]) if (r[m] != null) { const F = cells[`${fam}/${m}/${z}`] = cells[`${fam}/${m}/${z}`] || {}, L = F[key] = F[key] || LIMITS.slice(1).map(() => [0, 0, 0]); L[b][0]++; L[b][1] += r[m]; L[b][2] += r[m] ** 2; }
}
// falls from the best hands to the worst: neighbours that do not are put together
function falling(v, w) { const S = []; v.forEach((x, i) => { S.push([x * w[i], w[i], 1]); while (S.length > 1 && S[S.length - 2][0] / S[S.length - 2][1] < S[S.length - 1][0] / S[S.length - 1][1]) { const b = S.pop(), a = S.pop(); S.push([a[0] + b[0], a[1] + b[1], a[2] + b[2]]); } }); return S.flatMap(s => Array(s[2]).fill(s[0] / s[1])); }
const out = {}; for (const id of Object.keys(cells).sort()) {
  const [fam, m, z] = id.split("/"), F = cells[id], keys = Object.keys(F), n = LIMITS.length - 1, all = keys.flatMap(k => F[k]), wide = (() => { let N = 0, s = 0; for (const c of all) if (c[0] > 1) { s += c[2] - c[1] ** 2 / c[0]; N += c[0] - 1; } return s / Math.max(1, N); })();
  // the spread of one hand: of its own cell where there are enough of them, mixed with that of the family
  const V = k => F[k].map(c => { const own = c[0] > 1 ? (c[2] - c[1] ** 2 / c[0]) / (c[0] - 1) : wide; return (own * c[0] + wide * 60) / (c[0] + 60) / Math.max(c[0], 1e-6); }), M = k => F[k].map(c => c[0] ? c[1] / c[0] : 0), base = Array(n).fill(0), up = {}; keys.forEach(k => { up[k] = 0; });
  for (let t = 0; t < 40; t++) { for (let b = 0; b < n; b++) { let a = 0, w = 0; keys.forEach(k => { const v = V(k)[b]; if (!F[k][b][0]) return; a += (M(k)[b] - up[k]) / v; w += 1 / v; }); if (w) base[b] = a / w; } keys.forEach(k => { let a = 0, w = 0; F[k].forEach((c, b) => { if (!c[0]) return; const v = V(k)[b]; a += (M(k)[b] - base[b]) / v; w += 1 / v; }); up[k] = w ? a / (w + .5) : 0; }); }
  // how much the situations of a family really differ, for the best, the good and the other hands: with aces a lot hangs on the seat, with bad cards next to nothing
  const own = GROUP.map(L => { let a = 0, w = 0; keys.forEach(k => L.forEach(b => { const c = F[k][b]; if (!c || c[0] < 20) return; const v = V(k)[b]; a += ((M(k)[b] - base[b] - up[k]) ** 2 - v) / v ** 2; w += 1 / v ** 2; })); return Math.max(.05, w ? a / w : 0); }), O = b => own[GROUP.findIndex(L => L.includes(b))];
  keys.forEach(k => { const v = V(k), x = M(k), p = F[k].map((c, b) => { const q = base[b] + up[k]; return c[0] ? (x[b] / v[b] + q / O(b)) / (1 / v[b] + 1 / O(b)) : q; }), sure = F[k].map((c, b) => 1 / (c[0] ? 1 / (1 / v[b] + 1 / O(b)) : O(b))); const f = falling(p, sure); ((out[k] = out[k] || {})[z] = out[k][z] || {})[m] = f.map(x => +x.toFixed(1)); if (show) console.log(`${k} ${m} ${z}`.padEnd(24), f.map(x => x.toFixed(1).padStart(6)).join(""), "  sure to", sure.map(s => (1.96 / Math.sqrt(s)).toFixed(1)).join(" "), " n", F[k].reduce((s, c) => s + c[0], 0)); });
}
const at = deep.map(([n, s]) => n ? Math.round(Math.exp(s / n)) : 0); console.log(`// the chips behind the four columns: ${at.join(", ")} big blinds`);
for (const k of Object.keys(out).sort()) console.log(`  "${k}": { ${["c", "r"].map(m => `${m}: [${CHIPS.slice(1).map((_, z) => out[k][z] && out[k][z][m] ? `[${out[k][z][m].join(", ")}]` : "null").join(", ")}]`).join(", ")} },`);
