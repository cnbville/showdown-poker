// When Vera says what. She knows this evening and remembers the ones before, tells small stories while she shuffles, and asks you something now and then.
// The lines are in lines.js, her mouth and her voice in voice.js. All she goes by is what both of you have seen: chips, moves, and hands that are over.
import { LINES, STORIES, ASKS } from './lines.js';
const HOUR = 36e5, DAY = 24 * HOUR, KEPT = 240;      // so many lines wait until the others have had their turn
const any = L => L[Math.floor(Math.random() * L.length)], some = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), list = x => (Array.isArray(x) ? x : []);
// these are said although all of them have been heard tonight: silence would be strange there
const MUST = new Set(['back', 'again', 'lost', 'won', 'open', 'house', 'rules']);
// a few lines are only true sometimes
const ONLY = { sstreak2: t => t.row === 4, ystreak2: t => t.row === 4, behind5: t => t.n >= 15, yraise6: t => t.little, new1: t => t.now().getDate() === 1 };
export class Talk {
  // keep: what the page remembers. hud: where the 2 answers to a question stand
  constructor({ voice, keep, hud }) {
    Object.assign(this, { voice, keep, hud }); this.now = () => new Date(); const m = keep.get('vera'), o = m && m.v === 1 ? m : {}, n = k => Math.max(0, Math.floor(+o[k]) || 0);
    // visits: evenings you have come in. won, lost: games you have won or lost. later: answers of yours that she comes back to the next time
    this.mem = { v: 1, visits: n('visits'), won: n('won'), lost: n('lost'), last: n('last'), end: o.end === 'won' || o.end === 'lost' ? o.end : '', house: n('house'), told: list(o.told), asked: list(o.asked), quiet: list(o.quiet), later: list(o.later).filter(x => Array.isArray(x)), said: list(o.said), days: list(o.days) };
    voice.choose = kind => this.line(kind); this.out = new Set(); this.latest = {}; this.fresh();
  }
  save() { this.mem.last = +this.now(); this.keep.set('vera', this.mem); }
  // a new game: how the last hands went, and when the next story or question may come
  fresh() { Object.assign(this, { n: 0, folds: [], raises: [], calls: [], small: 0, row: 0, who: '', seen: 0, story: null, tales: 0, asks: 0, tale: some(3, 6), ask: some(9, 15), cool: {}, little: false }); this.drop(); }

  // ---- which line. Nothing comes twice in one evening, and what was said on the last evenings waits
  line(kind) {
    const L = LINES[kind].filter(l => !ONLY[l[0]] || ONLY[l[0]](this)); let free = L.filter(l => !this.out.has(l[0])); if (!free.length) { if (!MUST.has(kind) || !L.length) return null; free = L.length > 1 ? L.filter(l => l[0] !== this.latest[kind]) : L; }
    const S = this.mem.said, never = free.filter(l => !S.includes(l[0])), l = never.length ? any(never) : free.reduce((a, b) => (S.indexOf(b[0]) < S.indexOf(a[0]) ? b : a)); this.latest[kind] = l[0]; return this.note(l);
  }
  note(l) { const S = this.mem.said, i = S.indexOf(l[0]); if (i >= 0) S.splice(i, 1); S.push(l[0]); if (S.length > KEPT) S.shift(); this.out.add(l[0]); return l; }
  // every day of the year only once
  day(name, d) { const k = name + d.getFullYear(), D = this.mem.days; if (D.includes(k)) return false; D.push(k); if (D.length > 12) D.shift(); return true; }

  // ---- you sit down. how: new, back (the game from last time goes on) or again (one more, right after the last one). Gives the one or two lines she says
  greet(how) {
    const m = this.mem, d = this.now(), h = d.getHours(), date = (d.getMonth() + 1) * 100 + d.getDate(), first = !m.visits, ago = m.last ? +d - m.last : 0, games = m.won + m.lost, ahead = m.won - m.lost, out = [], add = kind => { const l = this.line(kind); if (l) out.push(l); return !!l; };
    this.fresh(); if (how === 'again') { const lead = ahead >= 3 ? 'youLead' : ahead <= -3 ? 'sheLead' : !ahead && games >= 4 ? 'level' : ''; if (!lead || Math.random() > .3 || !add(lead)) add('again'); m.end = ''; this.save(); return out; }
    const visit = first || ago > 3 * HOUR || ago < 0, same = !first && ago < 18 * HOUR && ago > HOUR / 3 && new Date(m.last).getDate() === d.getDate(); if (visit) { m.visits++; this.out.clear(); } if (ago > 60 * DAY) m.house = 0;
    if (first) { add(how === 'back' ? 'back' : 'hello'); if (how !== 'back') add('rules'); }
    else {
      const old = how === 'back', L = old ? [['back', 5]] : [['visit', 2], ...(m.end === 'won' ? [['wonLast', 4]] : m.end === 'lost' ? [['lostLast', 4]] : []), ...(same ? [['soon', 4]] : [])]; if (visit && h < 4) L.push(['late', 2]); if (visit && h > 4 && h < 10) L.push(['early', 2]);
      const special = date === 1231 && this.day('eve', d) ? 'eve' : (date === 101 || date === 102) && this.day('new', d) ? 'newyear' : visit && [3, 10, 25, 50].includes(m.visits) ? 'v' + m.visits : visit && ago > 14 * DAY ? 'long' : ''; let x = Math.random() * L.reduce((a, l) => a + l[1], 0), kind = 'visit'; for (const [k, w] of L) { x -= w; if (x < 0) { kind = k; break; } }
      if (!special || !add(special)) if (!add(kind)) add(old ? 'back' : 'visit');
      // what you told her on another evening
      if (visit && m.later.length) { const [id, a] = m.later.shift(), q = ASKS.find(q => q.id === id); if (q) out.push(this.note((a ? q.b : q.a)[2])); }
    }
    if (how !== 'back') m.end = ''; this.save(); return out;
  }
  // has she explained yet that all cards are looked at after a hand?
  rule() { if (this.mem.house) return false; this.mem.house = 1; this.save(); return true; }

  // ---- a hand is over. who: me, she, or nobody when it is shared
  over(T, sum, who) {
    const L = T.log.filter(e => e.i === 0), did = (...a) => L.some(e => a.includes(e.a)), put = (list, x) => { list.push(x ? 1 : 0); if (list.length > 6) list.shift(); }, up = did('bet', 'raise'); put(this.folds, did('fold')); put(this.raises, up); put(this.calls, !up && did('call'));
    this.small = sum <= 4 * T.bb ? this.small + 1 : 0; this.row = who && who === this.who ? this.row + 1 : who ? 1 : 0; if (this.row <= 1) this.seen = 0; this.who = who; this.save();
  }
  // a game is over
  end(won) { const m = this.mem; m[won ? 'won' : 'lost']++; m.end = won ? 'won' : 'lost'; this.drop(); this.save(); }

  // ---- while she collects the cards and shuffles: one thing, or nothing. Gives true when she says something
  between(T) {
    const n = this.n = T.hand, she = T.seats[1].stack, all = she + T.seats[0].stack, k = she / all, m = this.mem, lots = L => L.length >= 5 && L.reduce((a, b) => a + b, 0) >= 4;
    const say = (kind, p = 1, rest = 9) => { if (n < (this.cool[kind] || 0) || Math.random() > p) return false; const l = this.line(kind); if (!l) return false; this.cool[kind] = n + rest; this.voice.speak(...l); return true; }, part = () => { const S = this.story, l = this.note(S.shift()); if (!S.length) { this.story = null; this.tales++; this.tale = n + some(8, 13); } else this.tale = n + some(2, 3); this.voice.speak(...l); return true; };
    if ((n === 25 || n === 50 || n === 100) && say('h' + n)) return true;
    if (this.row >= 4 && !this.seen && say(this.who === 'me' ? 'youStreak' : 'sheStreak', .75, 0)) { this.seen = 1; return true; }
    if (this.story && n >= this.tale) return part();
    if (!this.story && n >= this.ask && this.asks < 2 && this.question()) { this.ask = n + some(14, 22); return true; }
    if (!this.story && n >= this.tale && this.tales < 2 && Math.random() < .6) { this.story = this.next(); return part(); }
    if (lots(this.folds) && say('folds', .5, 12) || lots(this.raises) && say('raises', .5, 12) || lots(this.calls) && say('calls', .4, 12) || this.small >= 5 && say('quiet', .5, 15)) return true;
    if (n >= 6 && m.won + m.lost >= 3) { const a = m.won - m.lost; if ((a >= 3 && say('youLead', .07, 999)) || (a <= -3 && say('sheLead', .07, 999)) || (!a && say('level', .05, 999))) return true; }
    if (k > .75 && say('ahead', .4, 4) || k < .25 && say('behind', .4, 4) || n >= 10 && Math.abs(k - .5) < .04 && say('even', .25, 20)) return true;
    return say('deal', .33, 0);
  }
  // the next story that you have not heard. After the last one they begin again, in another order
  next() { const m = this.mem; let L = STORIES.filter(s => !m.told.includes(s[0])); if (!L.length) { m.told = m.told.slice(-6); L = STORIES.filter(s => !m.told.includes(s[0])); } const s = any(L); m.told.push(s[0]); return s.slice(1); }

  // ---- a question, with 2 buttons. Nobody has to answer: whoever plays on has not answered, and that is all
  question() {
    const m = this.mem, L = ASKS.filter(q => !m.asked.includes(q.id) && !this.out.has(q.q[0])); if (!L.length) return false; const q = this.open = any(L); this.asks++; m.asked.push(q.id); this.voice.speak(...this.note(q.q)); this.voice.hold = true; this.hud.ask([q.a[0], q.b[0]], k => this.answer(k)); return true;
  }
  answer(k) { const q = this.open; if (!q) return; this.drop(); this.mem.later.push([q.id, k]); this.voice.speak(...this.note((k ? q.b : q.a)[1])); this.save(); }
  // your move is made, and the question still stands there. She asks once more on another evening, then never again
  passed() { const q = this.open, m = this.mem; if (!q) return; this.drop(); if (m.quiet.includes(q.id)) m.quiet = m.quiet.filter(x => x !== q.id); else { m.quiet.push(q.id); m.asked = m.asked.filter(x => x !== q.id); } this.voice.say('mute', .8, { gap: 0 }); }
  drop() { this.open = null; if (this.voice) this.voice.hold = false; if (this.hud && this.hud.ask) this.hud.ask(null); }
}
