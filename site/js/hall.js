/* How a place answers. The same chip on the same table sounds different in a kitchen and in a hall of marble, because of what comes back from the walls. This file builds the walls out of numbers: a soft noise
   that dies away, another one for every kind of room. The chips, the cards and everybody who says something go through it on their way to the speakers (feel.js). The sounds of the place itself (air.js) do not,
   because they were recorded in a room of their own, and neither does the music. Where the table stands outside, nothing comes back. There is no file to fetch, so it works in a browser, too */
(function (root) {
"use strict";
// how many seconds until it is quiet again, how loud it comes back (dB, against the sound itself), how bright it is (Hz), and how far away the nearest wall is (meters)
const WALLS = {
  tent: [.14, -22, 2200, 2.5], carpet: [.32, -20, 2600, 3], car: [.2, -15, 4600, 1.1], cabin: [.27, -15.5, 3800, 1.6], room: [.42, -17, 4200, 2.4], tiles: [.55, -14.5, 7000, 1.8], lounge: [.75, -19, 2600, 6],
  barn: [.85, -16, 3000, 4], cellar: [.95, -13.5, 3000, 2.2], hall: [1.3, -14.5, 4200, 6], stage: [1.5, -14.5, 3400, 9], stone: [1.5, -13.5, 5200, 4], shed: [1.7, -14.5, 3600, 8], marble: [2.1, -13, 6500, 7], vault: [2.6, -12.5, 3200, 6],
  quarry: [1.1, -19, 2400, 48]
};
// which walls a place has. "": the table stands outside
const HALL = {
  kitchen: "tiles", bar: "room", club: "carpet", casino: "lounge", big: "lounge", last: "hall", diner: "car", train: "car", tapes: "carpet", lake: "", sol: "tiles",
  annes: "tiles", boatshed: "barn", border: "room", bridges: "cellar", carriage: "car", claypit: "shed", clocktower: "stone", deepend: "marble", fair: "tent", ferry: "cabin", foundry: "shed", foxglove: "cabin", fullcircle: "room", gasstation: "tiles", gate: "hall", halfway: "room",
  hut: "cabin", icestation: "cabin", inn: "room", ironworks: "shed", juliet: "room", juniper: "hall", landsend: "", lanternbay: "tent", lighthouse: "stone", lodge: "room", longpier: "", marble: "marble", mill: "barn", mirrorlake: "",
  monastery: "vault", morning: "room", mosswood: "room", nightingale: "stage", opera: "stage", paperstreet: "shed", pass: "cabin", pinestreet: "room", post: "hall", quarryhill: "quarry", redbarn: "barn", saltmarsh: "", saturday: "hall",
  silverpass: "stone", stonegate: "stone", swan: "hall", roomseven: "tiles", tugboat: "cabin", wrongstation: "tiles", fleamarket: "", wire: "room", tollbooth: "", fairweather: "hall", lowwater: "", mole: "carpet", somebody: "room", topbank: "carpet", vineyard: "cellar", wedding: "", windmere: "hall", taxistand: "cabin", duchess: "cabin", doors: "hall", onemore: "cabin", thejam: "cabin", nightbell: "tiles", untouched: "hall", studio: "room", exchange: "room", bookbus: "car", laundry: "tiles", tailor: "carpet", booth: "", schoolhouse: "room", moor: "cabin", rex: "carpet", miramar: "lounge", echo: "cabin", hush: "room", wintercamp: "tent", openhouse: "room", smallblind: "cabin",
  arch: "cellar", arches: "cellar",
  // the hall of the big tournament, and those of The Handshake
  arena: "hall",
  firehall: "shed", schoolroom: "room", drypool: "marble", ninemiles: "room", danceschool: "hall", truckstop: "room", flowermarket: "shed", shoeshop: "room", bakery: "tiles", townhall: "hall", oldman: "cabin", cloakroom: "carpet",
  threebrooks: "room", skittles: "barn", grandhotel: "marble", gym: "hall", saltstage: "stage", windwheels: "shed", library: "carpet", boathouse: "barn", steamboat: "cabin", wintermill: "barn"
};
/* What comes back from one clap, for the left and the right ear. First a few single echoes from the nearest walls, then the noise, which gets softer and darker. It always has the same strength in all, so the dB in the list are true.
   The chance in it is always the same, so a place always sounds like itself */
function answer(name, rate) {
  const [sec, , bright, far] = WALLS[name], n = Math.ceil((sec * 1.05 + far * 2 / 343) * rate), first = far * 2 / 343; let seed = 7; for (const c of name) seed = seed * 31 + c.charCodeAt(0) & 0xffffff; const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647 * 2 - 1;
  return [0, 1].map(ear => {
    const d = new Float32Array(n), from = Math.round(first * rate); let low = 0, sum = 0;
    for (let i = from; i < n; i++) { const t = (i - from) / rate, k = 1 - Math.exp(-2 * Math.PI * bright * (1 - .6 * Math.min(1, t / sec)) / rate); low += k * (dice() - low); d[i] = low * Math.exp(-6.91 * t / sec) * Math.min(1, t / .004 + .2); }
    let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); [1, 1.37, 1.83, 2.41, 3.13].forEach((k, j) => { const i = Math.round(first * k * rate) + (ear ? 7 : 0) * (j + 1); if (i < n) d[i] += top * 2.6 * .72 ** j * (j % 2 === ear ? 1 : .55) * (j % 3 ? 1 : -1); });
    for (const v of d) sum += v * v; const g = 1 / Math.sqrt(sum); for (let i = 0; i < n; i++) d[i] *= g; return d; });
}
if (typeof module !== "undefined" && module.exports) { module.exports = { WALLS, HALL, answer }; return; }

let now = null; // the walls that stand at the moment: { ctx, name, door, back }
// where a sound has to go so that the walls hear it, or null where there are none. ctx, out: the way to the speakers (feel.js)
function into(ctx, out) {
  const w = root.Air && root.Air.at(), name = w && HALL[w[0]] || ""; if (now && now.ctx === ctx && now.name === name) return now.door;
  // what is still in the old room may die away there
  const old = now; if (old && old.door) setTimeout(() => { try { old.door.disconnect(); old.back.disconnect(); } catch (e) {} }, 5000); now = { ctx, name, door: null, back: null }; if (!name || !ctx.createConvolver) return null;
  try { const A = answer(name, ctx.sampleRate), b = ctx.createBuffer(2, A[0].length, ctx.sampleRate), c = now.back = ctx.createConvolver(), d = ctx.createGain(); A.forEach((x, i) => b.copyToChannel(x, i)); c.normalize = false; c.buffer = b; d.gain.value = 10 ** (WALLS[name][1] / 20); d.connect(c); c.connect(out); now.door = d; } catch (e) { console.warn("hall", e.message); }
  return now.door;
}
root.Hall = { WALLS, HALL, answer, into, get name() { return now ? now.name : null; } };
})(typeof self !== "undefined" ? self : this);
