/* The thinking, away from the picture. Counting what somebody can hold takes up to a tenth of a second, and in that time a picture would stand still. So it happens here, in a worker, and the page only waits for the answer.
   T comes as a copy. Nothing in here changes the table. */
importScripts('poker.js', 'table.js', 'schemes.js', 'bots.js', 'duel.js', 'pairs.js', 'mind.js', 'talk.js', 'coach.js', 'answers.js');
onmessage = e => { const { id, what, T, a } = e.data; let r; try { r = { ok: Answers[what](T, ...a) }; } catch (x) { r = { no: String(x && x.stack || x) }; } postMessage({ id, ...r }); };
postMessage({ id: 0 });
