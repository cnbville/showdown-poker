// Vera speaks: the words on the screen, her mouth, her brows, and her voice when there is a sound for the line.
import { LINES } from './lines.js';
import { rnd, clamp } from './move.js';
const two = (n, v) => ({ [n + 'Left']: v, [n + 'Right']: v });
// what a mouth does for a sound
const SHAPE = {
  A: { jawOpen: .30, ...two('mouthLowerDown', .24), ...two('mouthUpperUp', .08) }, E: { jawOpen: .17, ...two('mouthStretch', .26), ...two('mouthLowerDown', .22), ...two('mouthUpperUp', .10) },
  I: { jawOpen: .08, ...two('mouthStretch', .32), ...two('mouthLowerDown', .17), ...two('mouthUpperUp', .10) }, O: { jawOpen: .23, mouthFunnel: .46, mouthPucker: .14 }, U: { jawOpen: .07, mouthPucker: .50, mouthFunnel: .22 },
  M: { ...two('mouthPress', .36), mouthRollLower: .24, mouthRollUpper: .20 }, F: { jawOpen: .05, mouthRollLower: .46, ...two('mouthUpperUp', .18) }, S: { jawOpen: .04, ...two('mouthStretch', .18), ...two('mouthLowerDown', .22) },
  T: { jawOpen: .11, ...two('mouthLowerDown', .17), ...two('mouthUpperUp', .06) }, R: { jawOpen: .10, mouthFunnel: .25, mouthPucker: .18 }, _: {},
};
const PAIR = { th: 'T', sh: 'R', ch: 'R', oo: 'U', ee: 'I', ea: 'I', ou: 'O', ow: 'O', oh: 'O', ll: 'T', tt: 'T', ss: 'S', wh: 'U', ay: 'E', ai: 'E' }, ONE = { a: 'A', e: 'E', i: 'I', o: 'O', u: 'A', y: 'I', w: 'U', m: 'M', b: 'M', p: 'M', f: 'F', v: 'F', s: 'S', z: 'S', c: 'S', x: 'S', r: 'R', j: 'R', q: 'U' };
// without a sound: how long it would take to say this, and what the mouth does meanwhile, from its letters
export function guess(text) {
  const o = []; let t = .06; const s = text.toLowerCase(); for (let i = 0; i < s.length; i++) { const c = s[i], p = PAIR[s.slice(i, i + 2)]; if (/[.!?]/.test(c)) { o.push([t, '_']); t += i === s.length - 1 ? .1 : .34; continue; } if (c === ',') { o.push([t, '_']); t += .18; continue; } if (c === ' ') { t += .028; continue; } if (!/[a-z]/.test(c)) continue; const v = p || ONE[c] || 'T'; if (p) i++; if (c === 'e' && !p && !/[a-z]/.test(s[i + 1] || ' ')) continue; o.push([t, v]); t += /[AEIOU]/.test(v) ? .092 : .058; } return { d: t, v: o };
}
export class Voice {
  constructor({ clock, act, sound, show }) { Object.assign(this, { clock, act, sound, show }); this.used = {}; this.cur = null; this.files = {}; this.end = -9; this.level = 0; this.said = []; }
  // the list of the lines that have a sound: { id: { d: seconds, v: [[time, shape], ...] } }
  async load(get) { let l = null; try { l = JSON.parse(new TextDecoder().decode(await get('data/voice.json', true))); } catch { return; } if (!l || !this.sound.c) return; await Promise.all(Object.keys(l).map(async id => { try { const b = await get('data/voice/' + id + '.mp3', true); this.files[id] = { ...l[id], buf: await new Promise((ok, no) => { const p = this.sound.c.decodeAudioData(b, ok, no); p && p.then && p.then(ok, no); }) }; } catch { /* then this line stays silent */ } })); }
  get busy() { return !!this.cur; }
  since() { return this.clock.now - this.end; }
  // one line of a kind, never the same again before all of them were used. p: how often she says anything at all
  say(kind, p = 1, o = {}) {
    if (this.cur && !o.now || p < 1 && (Math.random() > p || this.since() < (o.gap == null ? 7 : o.gap))) return null; const all = LINES[kind], u = this.used[kind] || (this.used[kind] = []); let l = all.filter(x => !u.includes(x[0])); if (!l.length) { u.length = 0; l = all; } const [id, text, mood] = l[Math.floor(Math.random() * l.length)]; u.push(id); return this.speak(id, text, mood, o);
  }
  speak(id, text, mood, o = {}) {
    this.stop(); const f = this.files[id], g = f || guess(text), at = f ? this.sound.speak(f.buf) : null; const c = this.cur = { id, text, mood, d: g.d, v: g.v, at, t0: this.clock.now, i: -1, loud: 1 }; this.said.push(id); this.show(text, g.d); this.sound.duck(true); this.act.feel(mood, 1, g.d + (o.hold == null ? 1.6 : o.hold)); if (!o.away) this.act.look('you'); this.act.nod(rnd(.03, .07)); this.act.b.roll.to = rnd(-.06, .06); return new Promise(ok => { c.ok = ok; });
  }
  stop() { const c = this.cur; if (!c) return; this.cur = null; this.end = this.clock.now; this.sound.hush(); this.sound.duck(false); this.act.speech = {}; this.act.browTalk = 0; c.ok && c.ok(); }
  update(dt) {
    const c = this.cur, A = this.act; this.level += ((c ? 1 : 0) - this.level) * (1 - Math.exp(-dt * 8)); A.talkK = this.level; if (!c) { return; }
    const t = c.at != null ? this.sound.c.currentTime - c.at : this.clock.now - c.t0; if (t > c.d + .08) { this.stop(); return; }
    while (c.i + 1 < c.v.length && c.v[c.i + 1][0] <= t + .035) { c.i++; const v = c.v[c.i][1]; if (v === '_') c.loud = rnd(.88, 1.12); else if (Math.random() < .07) A.nod(rnd(.02, .05)); if (c.i && c.v[c.i - 1][1] === '_') this.up = rnd(.10, .32); }
    const s = SHAPE[c.i < 0 ? '_' : c.v[c.i][1]] || {}, out = {}; for (const k in s) out[k] = s[k] * c.loud; A.speech = out; this.up = (this.up || 0) * Math.exp(-dt * 3.2); A.browTalk = clamp(this.up, 0, .4);
  }
}
