/* What the room asks the rules: her move, the coach's word on yours, the coach's advice, the chances. Used by the worker (brain.js), and by the page itself where there is no worker. Answers are plain data. */
(function (root) {
"use strict";
const { Table: Tb, Bots: B, Coach: Co } = root, ME = 0, SHE = 1;
root.Answers = {
  her: T => B.decide(T, SHE, Math.random),
  judge: (T, a, to) => { const j = Co.judge(T, ME, a, to, false); return { g: j.g, a, to, why: j.why, better: j.g === "mistake" ? Co.better(j, T.bb) : "" }; },
  advise: T => { const o = Co.advise(T, ME, false).best; return { a: o.a, to: o.to || 0, why: o.why }; },
  odds: T => Tb.odds(T),
};
})(typeof self !== "undefined" ? self : this);
