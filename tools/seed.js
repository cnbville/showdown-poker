// The dice of the tests, loaded before each of them by tools/test.js. At home they fall anew every time, so that the tests keep finding things.
// On GitHub they always fall the same way, so that no version is held up by a hand in ten thousand. SEED=123 plays a run again
let a = +process.env.SEED || (process.env.CI ? 1 : Date.now() % 1e9); const seed = a;
Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
process.on("exit", code => { if (code) console.log(`To play the same hands again: SEED=${seed}`); });
