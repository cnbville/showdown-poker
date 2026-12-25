/* How big are swings: twelve equally good players, each with their own luck, over one evening or two years. */
(function () {
"use strict";
const { def, slider, bindSliders, big } = window.Widgets, { $, $$, md } = window.UI, P = window.Poker; let uid = 0;
// One evening is 100 hands. Its result spreads by about 100 big blinds around the average (one standard deviation).
// Computed: a solid player at the school's own three kinds of tables, 120,000 dealt hands, 86 to 126 big blinds per 100 hands.
const SPREAD = 100, RUNS = 12, LONG = 104;
// the chance that a normal result stays below z
const below = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2) * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - d : d; };
// how often a player with this average is ahead after n evenings
const ahead = (win, n) => below(win * Math.sqrt(n) / SPREAD);
const luck = rng => Array.from({ length: RUNS }, () => Array.from({ length: LONG }, () => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng()) * SPREAD));
const signed = v => { const n = Math.round(v / 10) * 10; return (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n).toLocaleString("en-US"); }, evenings = n => n === 1 ? "1 evening" : `${n} evenings`;
def("swings", "How big are swings?", "Slide your skill and the time", (el, p) => {
  const a = "sw-" + ++uid, b = "sn-" + uid, fw = v => signed(+v) + "bb", fn = v => +v === 52 ? "52, one a week for a year" : +v === 104 ? "104, two years" : v; let Z = luck(P.seeded(p.seed || 4));
  el.innerHTML = slider(a, "What you win on average per evening", -10, 40, 5, p.win == null ? 10 : p.win, fw) + slider(b, "Evenings of 100 hands", 1, LONG, 1, p.evenings || 52, fn) + '<div class="sw-chart" role="img"></div><p class="sw-key"><span><i></i>One line for each player</span><span><i class="avg"></i>What such a player wins on average</span></p><div class="st-tiles"></div><p class="note" aria-live="polite"></p><div class="st-actions"><button type="button" class="st-btn glass">Same skill, new luck</button></div><p class="sw-from">The size of the swings was computed at the school\'s own tables, from 120,000 dealt hands of a solid player.</p>';
  const draw = () => {
    const win = +$("#" + a, el).value, n = +$("#" + b, el).value, L = Z.map(z => { let s = 0; return [0, ...z.slice(0, n).map(v => s += v + win)]; }), ends = L.map(l => l[n]), hi = Math.max(...L.flat(), win * n, 50), lo = Math.min(...L.flat(), win * n, -50), y = v => (4 + (hi - v) / (hi - lo) * 92).toFixed(2), path = l => l.map((v, i) => `${i ? "L" : "M"}${(i / n * 100).toFixed(2)} ${y(v)}`).join(""), best = ends.indexOf(Math.max(...ends)), worst = ends.indexOf(Math.min(...ends)), down = ends.filter(v => v < 0).length, share = Math.round(ahead(win, n) * 100), far = 1.96 * SPREAD * Math.sqrt(n);
    const box = $(".sw-chart", el), order = L.map((l, i) => i).sort((i, j) => (i === best || i === worst) - (j === best || j === worst));
    box.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="zero" d="M0 ${y(0)}L100 ${y(0)}"/>${order.map(i => `<path class="${i === best || i === worst ? "end" : ""}" d="${path(L[i])}"/>`).join("")}<path class="avg" d="M0 ${y(0)}L100 ${y(win * n)}"/></svg><span style="top:${y(ends[best])}%">${signed(ends[best])}</span><span style="top:${y(ends[worst])}%">${signed(ends[worst])}</span>${Math.min(Math.abs(y(0) - y(ends[best])), Math.abs(y(0) - y(ends[worst]))) > 9 ? `<span class="nil" style="top:${y(0)}%">0</span>` : ""}`;
    box.setAttribute("aria-label", `Twelve players after ${evenings(n)}. The best one: ${signed(ends[best])} big blinds, the worst one: ${signed(ends[worst])} big blinds. ${down} of the 12 are behind.`);
    $(".st-tiles", el).innerHTML = big(`${share} in 100`, "such players are ahead by then") + big(signed(win * n), "big blinds on average") + big(`${signed(win * n - far)} to ${signed(win * n + far)}`, "19 of 20 end in this range");
    const need = win > 0 ? Math.ceil((1.645 * SPREAD / win) ** 2) : 0;
    $(".note", el).innerHTML = md(win > 0 ? `**${down === 0 ? "None" : down} of these 12** ${down === 1 ? "is" : "are"} behind${down ? ", and " + (down === 1 ? "this player did" : "they did") + " nothing worse than the others" : " this time"}. To be ahead in 19 of 20 cases, it takes about ${evenings(need)} at this level.` : win === 0 ? `**${12 - down} of these 12** are ahead, and all of them are average players. A good month on its own proves nothing.` : `**${12 - down} of these 12** ${12 - down === 1 ? "is" : "are"} ahead with a losing game. Luck can hide mistakes for a long time.`);
  };
  bindSliders(el, [{ id: a, fmt: fw }, { id: b, fmt: fn }], draw); $(".st-actions button", el).onclick = () => { Z = luck(Math.random); draw(); }; draw();
});
window.Swings = { ahead, SPREAD };
})();
