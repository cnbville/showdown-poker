// The music: trap soul, whole beats of two minutes, one after the other. Every one plays once before the first comes back, in a new order each time.
import { pick } from './move.js';
const GAP = .35;      // seconds between two beats
export class Radio {
  // out: where the music goes. show: is told the name of the beat that plays, and how long one of its beats is
  constructor(c, out, get, show = () => {}) { this.c = c; this.get = get; this.show = show; this.out = c.createGain(); this.out.connect(out); this.order = []; this.now = this.next = null; this.last = ''; }
  async sound(name) { const b = await this.get('data/' + name + '.mp3', true), ok = c => new Promise((y, n) => { const p = c.decodeAudioData(b.slice(0), y, n); p && p.then && p.then(y, n); }); const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; try { return await ok(new O(2, 1, 44100)); } catch { return ok(this.c); } }
  async start() { if (this.on) return; this.on = true; this.info = JSON.parse(new TextDecoder().decode(await this.get('data/songs.json', true))); this.first = pick(this.info.songs.map((s, i) => i).slice(0, 4)); await this.fetch(); this.play(this.c.currentTime + .15, true); }
  choose() {
    if (!this.order.length) {
      const l = this.info.songs.map((_, i) => i); while (l.length) this.order.push(l.splice(Math.floor(Math.random() * l.length), 1)[0]);
      if (this.first != null) { this.order = [this.first, ...this.order.filter(i => i !== this.first)]; this.first = null; } if (this.info.songs[this.order[0]].name === this.last && this.order.length > 1) this.order.push(this.order.shift());
    }
    return this.info.songs[this.order.shift()];
  }
  // the next beat is made ready while this one plays. When it cannot be fetched, another one is tried a little later
  async fetch() { const b = this.choose(); this.next = null; this.next = { b, buf: await this.sound(b.file) }; }
  // soon: not from the first note, but a few seconds before the drums come in (the songs take their time)
  play(at, soon = false) {
    const { b, buf } = this.next, c = this.c, s = c.createBufferSource(), g = c.createGain(), from = soon ? Math.max(0, (b.drop || 0) - 2.4) : 0, me = this.now = { b, s, g, at, from, end: at + buf.duration - from }; this.next = null; this.last = b.name; s.buffer = buf; s.connect(g); g.connect(this.out); if (from) { g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + 1.2); } s.start(at, from);
    s.onended = () => { g.disconnect(); if (this.now === me) this.now = null; }; this.show(b.name, b.beat); this.ready(me);
  }
  ready(me, wait = 0) { setTimeout(() => this.fetch().then(() => { if (this.now === me || !this.now) this.follow(me); }).catch(e => { console.log('no next beat', e.message); this.ready(me, 8000); }), wait); }
  follow(me) { const left = () => me.end + GAP - this.c.currentTime; this.timer = setTimeout(() => { if (this.c.state !== 'running' || left() > 2.5) return this.follow(me); if (this.last === me.b.name) this.play(Math.max(this.c.currentTime + .05, me.end + GAP)); }, Math.max(200, (left() - 1.5) * 1000)); }
  skip() { const me = this.now; if (!me || !this.next) return false; const t = this.c.currentTime; clearTimeout(this.timer); me.g.gain.cancelScheduledValues(t); me.g.gain.setTargetAtTime(0, t, .09); try { me.s.stop(t + .6); } catch { /* it is over already */ } this.play(t + .5, true); return true; }
  // where the beat is: how many beats since a clap (they come on every second one), and whether the drums play
  pulse() { const n = this.now, c = this.c; if (!n || !n.b.beat || c.state !== 'running') return null; const t = c.currentTime - n.at + n.from - (c.outputLatency || .02); return t < 0 ? null : { x: (t - n.b.clap) / n.b.beat, on: t > n.b.drop && t < n.b.sec - 6 }; }
}
