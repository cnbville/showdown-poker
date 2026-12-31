/* Somebody who knows Sol, the coach, for the tests and the pictures (site/js/sol.js).
   knows(n, talks, more): n hands together, and these questions have been answered. far(more): everything up to the game at the end of the longer story, most of the memories, an agreement for today and 3 games */
const Sol = require("../site/tales/sol.js"), K = Sol.K, day = i => "2026-11-" + String(1 + i % 28).padStart(2, "0");
// what Sol may ask at any time, and what would come up before anything else in a test
const NOW = K.talks.filter(t => t.now).map(t => t.id), STORY = n => K.talks.filter(t => t.arc && t.arc < n).map(t => t.id);
const knows = (n, talks, more) => ({ ...Sol.tidy(null), n, f: Math.round(n * .66), met: Date.now() - 864e5 * 20, seen: Date.now() - 36e5, kept: 3, said: Object.fromEntries(talks.map(id => [id, [0, "2026-12-01"]])), ...(more || {}) });
const far = more => knows(1250, ["hello", ...NOW, ...STORY(8)], { told: Object.fromEntries(K.stories.filter((_, i) => i % 5).map((s, i) => [s.id, day(i)])), pact: { id: "pay", day: Sol.dayOf(new Date()), n: 3, x: 1 }, game: { n: 3, w: 2 }, chip: "2026-12-05", ...(more || {}) });
module.exports = { Sol, K, NOW, STORY, knows, far, day };
