/* The air of a place: what can be heard there while nobody moves. Wind around the hut, a wood fire, the sea under the pier, a full pub. The recordings are real ones (air/ in the repository). The Mac app keeps
   them on this Mac, like the voices, so they work without internet. In a browser nobody has these files: there it is quiet, and nothing of this shows.
   It knows nothing about the cards, nothing waits for it, and it steps back whenever somebody speaks or everybody is all in. */
(function (root) {
"use strict";
/* What belongs to a place. One entry after the other, with a comma between them:
     fire .8          goes on all the time, so loud
     owl 40-120 .5    now and then: every 40 to 120 seconds, so loud
     ~ in front       comes from outside or from another room, so it is duller
     ? in front       only on some evenings
   The names are those of air/air.json. A second visit to a place sounds like the first one */
const AIR = {
  // the home town and the quick tables
  kitchen: "fridge .55, clock .4, ?~rain .5, ~car 40-120 .45, dishes 50-150 .4, ~dog 120-300 .3, cat 150-400 .3",
  bar: "pub .8, glass 14-45 .5, laugh 40-120 .35, door 70-200 .3, ~thunder 200-500 .3",
  club: "few .55, vent .5, glass 40-120 .35, ~car 60-160 .25, cough 90-240 .25",
  casino: "hall .75, slot 25-80 .28, glass 40-120 .3, laugh 70-200 .22, coin 40-120 .3",
  big: "vent .55, ~city .6, glass 35-110 .4, lift 120-300 .25, ~siren 300-700 .12",
  last: "hall .5, cough 40-120 .3, clap 200-420 .25, vent .4",
  // the big tournament: one hall with up to 20 tables. With every table that breaks up it gets quieter (where)
  arena: "hall .7, ~few .5, vent .3, ~coin 8-28 .3, steps 25-80 .3, cough 40-130 .25, glass 70-190 .2, clap 160-400 .2, gong 400-800 .12",
  // on the way
  diner: "rails .7, glass 35-110 .35, creak 30-90 .3, dishes 70-200 .25, whistle 150-380 .22, ~train 240-500 .25",
  train: "rails .85, creak 25-80 .35, whistle 120-300 .28, ~train 200-420 .3",
  map: "vent .35, ~train 60-160 .4, steps 40-120 .3, gong 90-240 .25, tower .2",
  tapes: "vent .5, crackle .14, ~rain .35, whirr 60-160 .2",
  lake: "lap .7, crickets .45, owl 50-150 .3, splash 30-100 .3",
  sol: "fridge .5, clock .45, ~car 60-180 .3, ~rain .3",
  // the halls of The Handshake, one after the other through the winter
  firehall: "~rain .5, ~idle .3, crackle .1, few .3, door 70-200 .3, steps 50-150 .3",
  schoolroom: "clock .5, vent .3, ~rain .3, paper 40-120 .22, creak 40-130 .35, steps 60-180 .25",
  drypool: "drips .5, vent .35, ~few .3, steps 40-130 .35, chain 180-420 .15",
  ninemiles: "clock .55, fire .45, ~howl .3, creak 60-180 .25, ~whistle 300-600 .12, ~snowsteps 200-460 .15",
  danceschool: "~few .3, vent .3, piano 60-180 .26, steps 25-80 .35, clap 180-420 .16",
  truckstop: "~idle .45, fridge .35, neon .2, ~car 30-90 .4, door 50-150 .3, dishes 60-180 .25",
  flowermarket: "vent .4, drips .35, steps 50-150 .3, ~car 80-240 .25, door 120-320 .25",
  shoeshop: "clock .5, ~rain .25, ~car 50-150 .3, bell 140-360 .15, creak 40-120 .35, steps 60-200 .25",
  bakery: "kiln .4, fire .3, clock .3, ~howl .2, dishes 40-120 .3, door 120-320 .25",
  townhall: "clock .5, vent .25, typing 30-110 .28, paper 25-90 .3, ~bell 140-340 .25, steps 60-180 .28, creak 80-220 .25",
  oldman: "fire .7, ~howl .6, creak 30-90 .4, ~snowsteps 120-360 .25, dishes 140-340 .2",
  cloakroom: "vent .35, ~few .3, ~tuning 100-260 .28, ~clap 90-260 .28, steps 40-120 .3, door 90-240 .25, cough 120-300 .2",
  threebrooks: "~breeze .4, ~stream .35, horse 60-180 .3, hen 70-200 .22, creak 45-140 .35, ~cow 90-260 .28",
  skittles: "few .4, ~rain .25, glass 40-130 .3, creak 50-150 .3, steps 40-130 .28, clap 160-400 .18",
  grandhotel: "~howl .35, clock .4, piano 70-200 .3, creak 40-120 .35, steps 140-340 .18",
  gym: "few .4, vent .4, ~rain .25, steps 25-80 .38, dishes 40-120 .28, clap 220-480 .14",
  saltstage: "few .4, vent .3, cough 40-130 .28, clap 80-220 .28, creak 40-130 .35, ~tuning 220-480 .18",
  windwheels: "~howl .5, works .22, vent .4, door 90-260 .28, dishes 60-200 .25, whirr 60-180 .22",
  library: "clock .4, vent .3, ~rain .25, paper 18-70 .3, cough 90-260 .18, steps 80-240 .18, creak 90-240 .2",
  boathouse: "~lap .5, ~howl .35, drips .4, creak 20-70 .45, ~gull 90-240 .2",
  steamboat: "~howl .35, ~few .35, creak 16-60 .5, glass 40-120 .3, piano 120-320 .2, bell 240-560 .15",
  wintermill: "fire .45, ~stream .35, ~howl .4, clock .3, creak 30-100 .45",
  // the café of The Sketchbook, and the same café on the evening when every train counts
  arch: "few .35, dishes 25-90 .4, steam 60-180 .3, clock .3, bell 200-500 .15, ~train 100-280 .4", arches: "few .35, dishes 25-90 .4, steam 60-180 .3, clock .3",
  // the places of the journey
  annes: "neon .35, vent .4, steps 40-120 .35, lift 90-240 .3, ~rain .4, phone 200-500 .15, cough 120-300 .22",
  boatshed: "~lap .8, clock .5, creak 18-60 .5, strike 150-400 .3, ~horn 150-400 .25, drips .25",
  border: "~idle .5, ~breeze .5, ~dog 40-140 .4, ~car 50-160 .4, door 90-240 .3, steps 60-180 .3",
  bridges: "stream .65, breeze .35, steps 50-160 .3, bell 180-420 .25, chain 90-260 .3, ~horn 200-500 .25",
  carriage: "~rails .8, creak 14-50 .5, clock .3, whistle 160-400 .2",
  claypit: "kiln .7, fire .45, chain 40-130 .25, few .25, ~siren 300-700 .15",
  clocktower: "tower .8, ~howl .35, creak 40-120 .35, bell 200-460 .4, steps 80-220 .25",
  deepend: "lap .45, drips .5, vent .35, splash 40-130 .25, chain 120-320 .22, ~train 200-460 .3",
  fair: "hall .5, organ 50-140 .32, laugh 25-80 .35, clap 120-300 .25, ~sea .3, coin 60-160 .3",
  ferry: "lap .7, ~idle .35, gull 20-80 .35, chain 90-240 .3, bell 200-460 .2, cow 120-300 .25",
  foundry: "kiln .45, works .4, hammer 16-60 .4, steam 50-150 .28, horse 200-460 .2",
  foxglove: "~breeze .5, clock .4, fire .4, ~cow 60-180 .3, ~owl 80-220 .3, ~whistle 240-500 .2",
  fullcircle: "few .35, ~breeze .45, dishes 40-130 .35, glass 60-180 .3, creak 35-110 .35, lift 180-420 .25, phone 260-600 .15",
  gasstation: "neon .5, crickets .5, ~car 40-140 .5, fridge .3, ding 120-300 .3, ~dog 160-400 .2",
  gate: "hall .7, gong 50-140 .35, steps 30-90 .3, ~jet 150-400 .3, vent .4, cough 60-180 .2",
  halfway: "pub .7, ~rain .45, glass 18-60 .45, laugh 50-150 .3, door 60-180 .35, drips .2",
  hut: "~howl .85, fire .75, creak 22-70 .45, ~snowsteps 160-420 .3, chop 200-500 .2",
  icestation: "~howl .7, neon .2, vent .5, creak 50-150 .3, whirr 90-260 .22",
  inn: "fire .65, ~howl .5, few .35, dishes 35-110 .35, door 90-240 .3, creak 60-160 .3",
  ironworks: "works .65, hammer 25-90 .3, steam 35-110 .35, siren 240-560 .22, chain 90-240 .3",
  juliet: "ship .75, ~sea .4, creak 25-80 .4, piano 120-320 .22, glass 50-150 .3, ~horn 240-560 .3",
  juniper: "few .45, clock .4, steps 40-130 .3, paper 25-90 .35, phone 180-420 .18, ~rain .3, cough 80-220 .25",
  landsend: "~sea .75, ~breeze .5, ~gull 25-100 .3, owl 150-380 .2, creak 60-160 .3, fire .3",
  lanternbay: "lap .6, windchime 22-80 .4, ~gull 35-120 .28, ~horn 120-320 .3, ~sea .3",
  lighthouse: "~sea .75, ~howl .45, tower .3, ~horn 60-160 .35, ~gull 50-160 .25, steps 120-300 .2",
  lodge: "fire .7, ~breeze .4, ~owl 40-130 .35, ~dog 90-240 .25, clock .3, creak 60-170 .3",
  longpier: "sea .6, lap .45, creak 16-60 .45, gull 40-130 .28, ~piano 200-460 .2, chain 150-360 .2",
  marble: "vent .4, clock .4, lift 60-180 .3, steps 35-120 .3, ~piano 90-260 .25, ~bell 240-520 .2, cat 260-600 .2",
  mill: "fire .5, ~stream .6, ~howl .35, creak 30-100 .45, drips .3",
  mirrorlake: "lap .6, ~frogs .3, ~owl 60-180 .3, splash 25-90 .35, fire .3, breeze .3",
  monastery: "~breeze .35, bell 150-380 .4, clock .35, steps 70-200 .22, creak 80-220 .25, ~howl .2",
  morning: "press .65, phone 60-180 .22, typing 20-70 .35, paper 20-70 .35, ~rain .3, ~car 90-240 .2",
  mosswood: "~breeze .55, ~owl 45-150 .35, ~dog 60-180 .3, clock .4, fire .35, ~goose 240-560 .15",
  nightingale: "few .3, vent .35, nightingale 40-140 .35, creak 40-130 .4, clap 200-460 .22, cough 90-240 .22",
  opera: "hall .4, tuning 90-260 .3, ~piano 120-320 .28, clap 160-420 .3, cough 50-160 .25, steps 90-240 .2",
  paperstreet: "press .6, paper 14-50 .4, clock .3, steps 70-200 .22, ~whistle 240-560 .18",
  pass: "~howl .8, fire .6, chop 60-180 .3, ~snowsteps 90-260 .3, creak 40-130 .35, ~idle .2",
  pinestreet: "clock .5, vent .3, paper 25-90 .3, ~rain .4, phone 240-560 .15, cough 90-240 .22, creak 80-220 .25",
  post: "clock .5, ~rain .45, paper 18-70 .4, ~dog 50-160 .35, door 120-320 .25, steps 80-220 .25",
  quarryhill: "breeze .35, stone 8-32 .35, ~works .3, ~thunder 200-480 .3, ~whistle 240-560 .2",
  redbarn: "~breeze .45, horse 30-110 .4, hen 60-190 .28, crickets .35, creak 45-140 .35, ~cow 90-260 .28",
  saltmarsh: "breeze .5, goose 22-90 .32, frogs .28, ~sea .35, ~cow 120-320 .22, ~whistle 240-560 .22",
  saturday: "~train 90-240 .4, clock .5, ~steps 50-160 .3, creak 60-170 .3, ~gong 160-400 .18, ~few .25",
  silverpass: "~howl .4, whirr 45-140 .3, clock .4, vent .35, cat 120-340 .28, creak 80-220 .25",
  moor: "fire .4, drips .3, ~horn 60-180 .25, ~breeze .3, clock .15, ~owl 90-240 .2, creak 40-120 .25",
  echo: "~breeze .45, clock .2, fire .3, ~bell 60-180 .22, ~cow 180-460 .1, creak 45-140 .28, dishes 90-240 .16, door 160-380 .16, whistle 260-520 .07",
  tailor: "clock .34, whirr 38-110 .26, ?~rain .3, creak 45-140 .26, door 150-380 .18, ~car 90-260 .18, ~train 240-500 .22, paper 90-260 .12",
  hush: "clock .36, ~breeze .3, dishes 60-180 .24, creak 45-140 .28, paper 70-200 .2, door 160-380 .18, ~dog 200-460 .14",
  smallblind: "frogs .32, lap .3, ~breeze .35, ~horn 150-420 .2, splash 60-180 .22, creak 45-140 .28, paper 90-260 .12",
  schoolhouse: "clock .32, ~breeze .28, steps 60-180 .25, creak 45-140 .3, dishes 90-240 .2, cough 120-320 .15, door 160-380 .2, ~train 240-500 .2",
  booth: "neon .45, crickets .45, breeze .35, ~owl 60-180 .3, ~train 240-500 .2, ~dog 160-400 .15, paper 60-160 .2",
  bookbus: "rain .5, creak 25-80 .35, paper 20-70 .35, ~cow 45-150 .35, drips .25, ?~thunder 200-500 .2",
  lowwater: "sea .55, lap .45, breeze .4, gull 50-160 .25, steps 60-170 .2",
  roomseven: "clock .5, ~neon .3, hen 90-260 .2, steps 40-130 .3, creak 50-150 .25, door 160-420 .2",
  openhouse: "few .5, clock .3, dishes 35-120 .35, glass 40-130 .3, laugh 60-180 .3, steps 50-150 .28, creak 60-180 .25, door 120-300 .25",
  mole: "few .4, vent .3, glass 35-120 .35, steps 45-140 .3, dishes 60-190 .25, creak 50-160 .3, laugh 90-240 .22, door 180-440 .2",
  somebody: "clock .45, ~rain .3, paper 30-110 .28, creak 50-150 .3, ~car 70-190 .3, laugh 90-240 .2, door 160-420 .25, clap 240-560 .14",
  wrongstation: "clock .5, ~neon .35, typing 25-90 .3, steps 40-120 .3, phone 200-520 .2, door 150-380 .22",
  fleamarket: "breeze .3, few .5, bell 90-240 .15, dog 120-300 .15, coin 40-120 .2, hen 120-300 .12, paper 30-100 .3",
  wire: "breeze .35, stream .35, ~drips .25, phone 90-260 .16, dog 200-500 .1, creak 60-180 .2",
  tollbooth: "breeze .55, ~howl .3, coin 40-130 .22, car 120-340 .2, creak 50-150 .3, ding 90-240 .15",
  fairweather: "vent .35, ~city .45, lift 40-130 .4, steps 50-150 .3, clock .3, gong 120-300 .25, creak 90-240 .2",
  tugboat: "lap .5, sea .35, creak 18-60 .4, bell 160-420 .2, ~horn 120-320 .3, gull 60-180 .2",
  stonegate: "fountain .4, bell 120-320 .4, steps 30-110 .35, ~few .25, ~dog 150-380 .22, door 160-400 .22",
  rex: "neon .22, vent .3, ~city .35, whirr 30-90 .3, paper 60-180 .22, steps 50-150 .3, door 120-320 .25, ~train 200-420 .25",
  miramar: "~sea .45, clock .35, paper 50-150 .2, lift 120-300 .25, glass 60-170 .22, ~gull 90-260 .2, steps 80-220 .22, ~piano 100-240 .09", wintercamp: "fire .4, ~breeze .3, ~horse 80-220 .2, creak 50-150 .22, cough 120-300 .15, dishes 90-240 .18, chop 140-320 .15, ~accordion 200-420 .12, whistle 220-460 .08", duchess: "stream .32, creak 30-90 .3, glass 60-160 .2, dishes 90-240 .15, chain 140-320 .15, coin 120-300 .12, ~goose 160-340 .09, ~horn 220-460 .1", doors: "clock .3, vent .2, creak 60-170 .22, steps 90-240 .22, paper 50-150 .25, door 120-320 .2, cough 160-360 .12, train 200-420 .18, ~piano 240-480 .07", thejam: "few .26, fire .15, ding 70-190 .2, dishes 25-80 .2, creak 50-150 .25, laugh 60-180 .14, ~crickets .14, ~cow 200-420 .08, ~car 240-480 .08", nightbell: "clock .35, vent .18, bell 100-260 .16, creak 45-130 .2, glass 60-170 .2, paper 50-150 .2, ~car 90-240 .2, cough 160-360 .12, ~cat 200-460 .1, phone 300-620 .08, ?~rain .3",
  laundry: "works .22, vent .3, neon .25, fountain .15, steam 50-150 .25, coin 25-80 .3, door 80-220 .3, ~car 40-140 .25",
  taxistand: "~rain .4, ~idle .4, crackle .12, clock .3, ~car 25-80 .35, door 70-200 .3, ~whistle 240-560 .15", onemore: "~howl .25, fire .5, clock .3, creak 40-130 .3, glass 40-140 .3, ~car 120-300 .25, door 160-420 .2", untouched: "clock .45, creak 40-130 .35, vent .25, steps 45-150 .3, ~rain .2, ~car 40-140 .2, door 160-420 .2", studio: "few .55, dishes 25-90 .4, glass 40-140 .25, vent .3, steps 30-100 .3, laugh 60-180 .3, ~hammer 90-240 .25, door 120-320 .25", exchange: "clock .4, neon .12, ~rain .16, coin 18-60 .35, paper 40-120 .3, ~train 90-260 .35, typing 70-200 .2",
  swan: "~rain .4, neon .25, few .4, steps 18-60 .35, accordion 80-220 .3, clap 160-420 .22, glass 60-170 .3",
  topbank: "vent .55, ~city .5, lift 50-160 .35, clock .25, ~howl .2, ~jet 240-560 .2",
  vineyard: "crickets .5, breeze .3, drips .3, glass 60-180 .35, fire .3, ~dog 160-420 .22",
  wedding: "~sea .45, few .5, accordion 60-180 .3, laugh 30-110 .32, glass 20-80 .4, clap 160-400 .25, crickets .3",
  windmere: "lap .55, ~owl 25-90 .4, fire .4, cat 90-260 .3, ~piano 160-420 .22, crickets .3"
};
const NAME = /^(\?)?(~)?([a-z]+) (?:(\d+)-(\d+) )?(\.\d+|1)$/, SOFT = 700; // SOFT: above so many hertz a wall takes most of it away
/* The layers of a place: { name, v: how loud, far, from, to }. day: which evening it is, because some things are only there on some of them */
function layers(key, day = "") {
  const out = []; for (const t of String(AIR[key] || "").split(/,\s*/).filter(Boolean)) { const m = t.match(NAME); if (!m) throw new Error(`air of ${key}: ${t}`); if (m[1] && number(key + m[3] + day) % 3) continue; out.push({ name: m[3], v: +m[6], far: !!m[2], ...(m[4] ? { from: +m[4], to: +m[5] } : {}) }); } return out;
}
const number = t => { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x9E3779B1) >>> 0; return (h ^ h >>> 13) >>> 0; };
// whose sounds a chapter has: its own, the ones it names itself (air), those of the first visit, of the room of whoever asks for a favor, or of the dining car. room(id): the room of somebody from home
const home = (p, room) => [p.id, p.air, p.of, p.favor && room(p.favor), p.four && "diner"].find(k => k && AIR[k]) || "";
/* Which air belongs to a page, and how near it is: 1 at a table, less on a page that only tells about the place. hash: the address of the page, X: the table, o: { place(id): the place whose recipe it has, person(id): where somebody sits, room(): the room of the career, full(): how full the hall of the big tournament is, 1 with 20 tables and 0 at the last one, next(): the table at which the story goes on } */
const QUICK = { home: "kitchen", mixed: "bar", tough: "club", wild: "casino", night: "bar", sng: "casino", week: "club", omaha: "club" };
function where(hash, X, o) {
  let m; const h = String(hash || ""); if ((m = h.match(/^table-([a-z]+)$/))) return QUICK[m[1]] ? [QUICK[m[1]], 1] : null;
  if (h === "title") return [o.next(), .5]; // the table that waits for you
  if (h === "settings") return ["kitchen", .85]; // to compare how loud it is
  if (h === "night") return [o.room(), 1]; if (h === "career" || h === "people") return [o.room(), .5]; if ((m = h.match(/^room-([a-z]+)$/))) return AIR[m[1]] ? [m[1], .6] : null;
  if (h === "evening") { const p = X && X.kind === "place" && o.place(X.place); return p ? [p, 1] : null; } if ((m = h.match(/^place-([a-z0-9]+)$/))) { const p = o.place(m[1]); return p ? [p, .6] : null; } if ((m = h.match(/^person-([a-z0-9]+)$/))) { const p = o.person(m[1]); return p ? [p, .5] : null; }
  if (h === "stop") return ["train", 1]; if (h === "night-train") return ["train", .6]; if (h === "map") return ["map", .6]; if (h === "sol-game") return ["sol", 1]; if (h === "lake-table") return ["lake", 1]; if (h === "lake" || h === "lake-end") return ["lake", .6];
  if ((m = h.match(/^handshake-(\d+)(-table)?$/))) { const k = o.hall && o.hall(+m[1]); return k ? [k, m[2] ? 1 : .6] : null; }
  if ((m = h.match(/^sketchbook(?:-(\d+|end)(-table)?)?$/))) return [o.quiet && o.quiet(+m[1]) ? "arches" : "arch", m[2] ? 1 : .6];
  if (h === "big-table") return ["arena", Math.round((.5 + .5 * o.full()) * 50) / 50]; if (h === "big") return ["arena", .4];
  if (/^chair-\d+$/.test(h)) return ["tapes", 1]; if (/^(tapes|tape-\d+|week|week-\d+|night-\d)$/.test(h)) return ["tapes", .5]; return null;
}
if (typeof module !== "undefined" && module.exports) { module.exports = { AIR, layers, where, home, QUICK }; return; }

const DIR = "air/", F = () => root.Feel, IDLE = 5 * 60e3; // after so long without a hand on the Mac it gets quiet, because sound costs power
// the files are in the app, and all of them have arrived
const app = () => { const s = root.Update && root.Update.now; return !!(s && s.big && s.big.have >= s.big.need); };
let list = null, asked = null; const get = () => asked || (asked = fetch(DIR + "air.json").then(r => r.ok ? r.json() : null).catch(() => null).then(x => { list = x && x.loops ? x : null; if (!list) asked = null; return list; }));
// a recording as numbers. Whatever goes on all the time has its beginning once more at its end, so it can go round without a seam. The last few are kept
const kept = new Map();
function sound(name) {
  let t = kept.get(name); if (t) kept.delete(name); else t = fetch(`${DIR}${name}.mp3`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(b => { const C = root.OfflineAudioContext || root.webkitOfflineAudioContext; return new Promise((ok, no) => { const p = new C(2, 1, 32000).decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); }); });
  kept.set(name, t); if (kept.size > 10) kept.delete(kept.keys().next().value); t.catch(() => kept.delete(name)); return t;
}
const rnd = (a, b) => a + (b - a) * Math.random();

/* now: { key, near, bus, ends: what has to be stopped, clocks: what is going to happen }. low: 1 as usual, less while somebody speaks or everybody is all in */
let now = null, turn = 0, idle = 0, asleep = false, low = 1, soon = 0; const heard = [];
function level(s) { const C = F().sound && F().room(); if (!now || !now.bus || !C) return; now.bus.gain.cancelScheduledValues(C.ctx.currentTime); now.bus.gain.setTargetAtTime(now.near * low * F().vol("air"), C.ctx.currentTime, s); }
function stop(s = .5) {
  turn++; const n = now; now = null; if (F()) F().stay(false, "air"); if (!n) return; n.clocks.forEach(clearTimeout); const C = n.bus && F().room(); if (!C) return; const t = C.ctx.currentTime; n.bus.gain.cancelScheduledValues(t); n.bus.gain.setTargetAtTime(0, t, s);
  n.ends.forEach(e => { try { e.stop(t + s * 6); } catch (x) {} }); setTimeout(() => n.bus.disconnect(), s * 7000);
}
// one layer on its way to the ear: how loud, from where, and through a wall or not
function way(C, bus, l, x) {
  const g = C.ctx.createGain(); let e = g; g.gain.value = l.v; if (l.far) { const f = C.ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = SOFT; f.Q.value = .4; g.connect(f); e = f; }
  if (x && C.ctx.createStereoPanner) { const p = C.ctx.createStereoPanner(); p.pan.value = x; e.connect(p); e = p; } e.connect(bus); return g;
}
async function start(key, near) {
  stop(1); if (!key || !app() || !F() || !F().sound || !F().air || document.hidden || asleep) return; const me = turn, n = now = { key, near, bus: null, ends: [], clocks: [] }; if (!await get() || me !== turn) return; const C = F().room(); if (!C) { now = null; return; } // before the first click nothing may be heard
  const L = layers(key, new Date().toDateString()), bus = n.bus = C.ctx.createGain(); bus.gain.value = 0; bus.connect(C.out); F().stay(true, "air"); level(1.4);
  for (const l of L) {
    if (l.from) { const next = first => { n.clocks.push(setTimeout(() => { shot(C, n, l, me); next(false); }, rnd(first ? l.from * .3 : l.from, l.to) * 1000)); }; next(true); continue; }
    const at = list.loops[l.name]; if (!at) { console.warn("air", l.name); continue; }
    sound(l.name).then(buf => {
      if (me !== turn) return; const s = C.ctx.createBufferSource(), g = way(C, bus, l, 0); s.buffer = buf; s.loop = true; s.loopStart = at[0]; s.loopEnd = at[0] + at[1]; s.connect(g); s.start(C.ctx.currentTime, at[0] + Math.random() * at[1]); n.ends.push(s); heard.push(l.name);
      // it is never quite the same: every now and then a little louder or softer
      const drift = () => { g.gain.setTargetAtTime(l.v * rnd(.72, 1.15), C.ctx.currentTime, rnd(2, 5)); n.clocks.push(setTimeout(drift, rnd(7, 20) * 1000)); }; drift();
    }).catch(e => console.warn("air", l.name, e));
  }
}
const last = {};
function shot(C, n, l, me) {
  const V = list.shots[l.name]; if (!V || me !== turn || C.ctx.state !== "running") return; let i = Math.floor(Math.random() * V.length); if (V.length > 1 && i === last[l.name]) i = (i + 1) % V.length; last[l.name] = i;
  sound(l.name).then(buf => { if (me !== turn) return; const s = C.ctx.createBufferSource(), g = way(C, n.bus, { ...l, v: l.v * rnd(.7, 1.05) }, rnd(-.75, .75)); s.buffer = buf; s.playbackRate.value = rnd(.95, 1.05); s.connect(g); s.onended = () => g.disconnect(); s.start(C.ctx.currentTime + (root.Looks && root.Looks.event(l.name) && l.name === "thunder" ? 1.3 : 0), V[i][0], V[i][1]); heard.push(l.name); if (heard.length > 200) heard.shift(); }).catch(e => console.warn("air", l.name, e));
}

/* What the page knows about places. A second visit has the air of the first one */
const B = () => root.Places && root.Places.BOOK, place = id => { const p = B() && B()[id], Pe = root.People; return p ? home(p, x => (Pe.ROOMS[Pe.CAST[x].room] || {}).id) : ""; };
const facts = { place, next: () => root.Door ? root.Door.table() : "kitchen", full() { const X = root.Tables && root.Tables.own("big"), n = X && X.F && X.F.tables.length || 1; return Math.sqrt(Math.min(1, (n - 1) / 19)); }, quiet: n => !!((root.Sketch && root.Sketch.byN(n)) || {}).train, hall: n => ((root.Handshake && root.Handshake.byN(n)) || {}).air || "", person(id) { const c = root.People && root.People.CAST[id]; if (!c) return ""; if (c.place) return place(c.place); const r = root.People.ROOMS.find(r => r.boss === id || r.regs.includes(id)); return r ? r.id : ""; },
  room() { const R = root.Street && root.Street.run(), i = R && R.sn && R.ph !== "break" ? R.sn.r : R ? Math.min(R.open || 0, 5) : 0; return (root.People.ROOMS[i] || root.People.ROOMS[0]).id; } };
// an evening at a place has a table of its own. Tables.X is the one that somebody left at a quick table
const at = () => { const h = root.Page && root.Page.shown || location.hash.slice(1), T = root.Tables; return where(h, T && (h === "evening" ? T.own("place") : T.X), facts); };
function look() { if (!F() || !app()) return; const w = at(), key = w && w[0] || ""; if (root.Radio) root.Radio.look(!!key && !asleep && !document.hidden); if (!key) { if (now) stop(.7); return; } if (now && now.key === key) { if (now.near !== w[1]) { now.near = w[1]; level(.8); } return; } start(key, w[1]); }
const later = (ms = 60) => { clearTimeout(soon); soon = setTimeout(look, ms); };

// everybody is all in: the room holds its breath. And whoever speaks is heard
let still = false, talking = 0; const lower = s => { const v = still ? .3 : talking ? .6 : 1; if (v !== low) { low = v; level(s); if (root.Radio) root.Radio.duck(still, !!talking, s); } };
const hush = on => { if (on !== still) { still = on; lower(on ? .18 : 1.6); } }, under = sec => { clearTimeout(talking); talking = setTimeout(() => { talking = 0; lower(.9); }, sec * 1000); lower(.15); };
const hand = () => { idle = Date.now(); if (asleep) { asleep = false; later(); } else if (!now) later(200); };
for (const t of ["pointerdown", "keydown", "pad-press"]) document.addEventListener(t, hand, { capture: true, passive: true }); hand();
setInterval(() => { if (!asleep && Date.now() - idle > IDLE) { asleep = true; stop(3); if (root.Radio) root.Radio.look(false); } else if (now && now.key === "arena") look(); }, 20e3);
root.addEventListener("hashchange", () => later()); document.addEventListener("visibilitychange", () => { if (document.hidden) { stop(.15); if (root.Radio) root.Radio.look(false); } else later(300); });
if (root.Update && root.Update.watch) root.Update.watch(() => later());
root.Air = { AIR, layers, at, here: app, look: later, level, stop, hush, under, heard, get list() { return list; }, get now() { return now && { key: now.key, near: now.near, low, on: !!now.bus, layers: now.ends.length }; } };
})(typeof self !== "undefined" ? self : this);
