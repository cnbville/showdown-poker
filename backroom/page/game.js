// One evening at this table. The rules, the thinking of the other player and the coach come from the game itself (rules/), unchanged. This file turns them into things that happen in the room.
import { rnd, pick, clamp } from './move.js';
const { Poker: Pk, Table: Tb, Bots: Bo, Talk: Tk, Coach: Co } = window;
const ME = 0, SHE = 1, WHO = ['me', 'she'], cap = s => s[0].toUpperCase() + s.slice(1), low = r => Pk.RNAME[r].toLowerCase(), SUIT = { s: 'spades', h: 'hearts', d: 'diamonds', c: 'clubs' };
export const START = 200;
export const fresh = () => { const T = Tb.create({ kind: 'cash', ko: true, sb: 2, bb: 4, stack: START, seats: [{ name: 'You', you: true }, { name: 'Vera', style: 'lag' }] }); Object.assign(T.seats[SHE], { base: 'lag', temper: 0, gear: '', adapt: true, mind: 1 }); return T; };
// what you have, in plain words
export function mine(hole, board) {
  const [a, b] = hole.map(c => Pk.rv(c)), hi = Math.max(a, b), lo = Math.min(a, b); if (!board.length) return a === b ? `a pair of ${Pk.PLUR[a].toLowerCase()}` : hole[0][1] === hole[1][1] ? `${low(hi)} and ${low(lo)}, both ${SUIT[hole[0][1]]}` : `${low(hi)} and ${low(lo)}`;
  const has = Co.describe(hole, board, true), dr = board.length < 5 && Pk.best([...hole, ...board]).score[0] < 4 && Pk.drawOf(hole, board); return dr ? Co.plus(has, dr === 'flush draw' ? 'chance of a flush' : dr === 'straight draw' ? 'chance of a straight' : 'slim chance of a straight') : has;
}
// the same about Vera
export const hers = (hole, board) => mine(hole, board).replace(/^nothing of your own: /, 'nothing of her own: ').replace(/^only what is on the table/, 'only what was on the table').replace(/ in your hand$/, ' in her hand').replace(/^your /, 'her ').replace(/with your /, 'with her ').replace(/But you have/, 'But she had');
// amounts to choose from: the same ones as in the game
function sizes(T) {
  const L = Tb.legal(T), out = [], pot = Tb.pot(T), st = Tb.story(T), add = (n, to, long) => { to = Tb.fit(T, Math.max(L.min, Bo.nice(to, T))); if (to < L.max && !out.some(x => x[1] === to)) out.push([n || String(to), to, long]); };
  if (!T.street) { if (!st.raises) [2.5, 3, 4].forEach(x => add('', (x + st.limp.length) * T.bb)); else (st.raises > 1 ? [2.3, 3] : [3, 4]).forEach(x => add('', T.bet * x)); } else if (!L.call) [['⅓ pot', 1 / 3, 'A third of the pot'], ['½ pot', .5, 'Half the pot'], ['¾ pot', .75, 'Three quarters of the pot'], ['Pot', 1, 'As much as the pot']].forEach(([n, f, a]) => add(n, pot * f, a)); else [2.5, 3.5].forEach(x => add('', T.bet * x));
  out.push(['All in', L.max]); return out;
}
// the coach talks like the lessons of the school. Here its words are the ones that this table has explained
const WORDS = [
  [/ offsuit/g, ' of two suits'], [/([a-z])( |-)suited/g, '$1 of one suit'], [/flush draw/g, 'chance of a flush'], [/straight draw/g, 'chance of a straight'], [/gutshot/g, 'slim chance of a straight'], [/kicker/g, 'side card'],
  // the coach of the school speaks of a whole table, here it is only Vera
  [/They caught you (.*?), so they call /g, 'Vera caught you $1, so she calls '], [/so they call and raise back/g, 'so Vera calls and raises back'], [/so they believe you/g, 'so Vera believes you'], [/They have seen you (.*?), so they fold/g, 'Vera has seen you $1, so she folds'], [/(often|because) they fold/g, '$1 she folds'], [/when they call\b/g, 'when she calls'], [/they fold now/g, 'she folds now'], [/they may pay you more on the later streets/g, 'she may pay you more later'], [/somebody after you often holds/g, 'Vera often holds'], [/makes nobody fold/g, 'does not make her fold'], [/when everybody folds/g, 'when she folds'], [/They (will|would) (rarely )?fold/g, 'Vera $1 $2fold'],
  [/hen somebody calls/g, 'hen Vera calls'], [/gives everybody/g, 'gives her'], [/makes the others fold, and against Vera this hand does well/g, 'makes her fold, and when she stays, this hand does well'], [/often everybody folds/g, 'often she folds'], [/ now and then: it often leaves you with one opponent/g, ' now and then'], [/someone who has/g, 'somebody who has'],
];
const plain = t => WORDS.reduce((s, [a, b]) => s.replace(a, b), t);
export class Game {
  constructor(o) { Object.assign(this, o); this.done = 0; this.T = null; this.hands = Promise.resolve(); this.tense = false; this.stats = { n: 0, best: 0, moves: 0 }; }
  wait(d) { return this.clock.wait(d); }
  shot(name, speed) { if (this.still && /vera|close|far/.test(name)) name = 'seat'; this.cam.to(name, speed); }
  tags(pot = true) { const T = this.T, P = this.play, h = this.hud; h.tag('me', P.stacks.me.sum, 'You'); h.tag('she', P.stacks.she.sum, 'Vera'); h.tag('myBet', P.bets.me.sum || null); h.tag('herBet', P.bets.she.sum || null); h.tag('pot', pot && P.heap.sum ? P.heap.sum : null, 'Pot'); }
  did(t) { this.hud.tag('did', t || null); }
  // ---- the whole evening
  async evening(T, stats) {
    this.T = T; const P = this.play; if (stats) this.stats = { ...this.stats, ...stats }; P.stacks.me.fill(T.seats[ME].stack); P.stacks.she.fill(T.seats[SHE].stack); P.button(WHO[T.btn], true); this.tags(); const first = !T.hand;
    this.shot('seat'); await this.wait(1.4); this.voice.say(first ? this.again ? 'again' : 'hello' : 'back', 1, { now: true }); await this.wait(this.voice.cur ? this.voice.cur.d + .5 : 1); if (first && !this.again) this.voice.say('rules', 1, { now: true });
    await P.shuffle(); if (this.voice.cur) await this.wait(.4);
    for (;;) { await this.hand(); this.stats.n = T.hand; if (!T.end) Bo.moods(T, Math.random); this.save(); if (T.end) break; await this.hud.next(); await this.between(); } await this.finish();
  }
  async between() {
    const P = this.play, T = this.T; this.voice.stop(); this.clock.speed = 1; this.hud.result(null); this.hud.clear('myOdds', 'herOdds', 'myLie', 'herLie', 'did', 'pot'); this.shot('far'); const a = T.seats[SHE].stack; if (!this.voice.say(a > START * 1.5 ? 'ahead' : a < START * .5 ? 'behind' : 'deal', .34, { gap: 5 }) && a !== START) this.voice.say('deal', .25, { gap: 5 });
    await P.collect(); await P.shuffle();
  }
  async hand() {
    const { T, play: P, hud, act: A } = this; Tb.deal(T); this.open = false; this.over = null; this.moves = []; this.judged = []; this.lead = null; this.odds = null; hud.where(`Hand ${T.hand}  ·  Blinds ${T.sb} and ${T.bb}`); hud.result(null); hud.note(); hud.have(); this.did(); A.feel('calm'); P.hole = T.seats[ME].cards.slice(); if (T.hand > 1) P.button(WHO[T.btn]); this.shot('seat');
    // the blinds: one after the other, yours by themselves
    await Promise.all(T.log.filter(e => e.a === 'sb' || e.a === 'bb').map(e => (e.i === ME ? P.payMe(e.n) : P.payShe(e.n)))); this.tags(); await P.deal(T.btn === ME ? 'she' : 'me'); hud.have(mine(P.hole, [])); this.shot('cards');
    this.hands = P.peek(rnd(.7, 1.3)); while (!T.over) { if (T.turn === ME) await this.my(); else if (T.turn === SHE) await this.hers(); else await this.next(); } await this.end();
  }
  // ---- your move
  async my() {
    const { T, play: P, hud, act: A, voice } = this, L = Tb.legal(T), id = this.turn = {}; this.clock.speed = 1; this.tags(); this.shot(T.street ? 'seat' : 'cards'); this.wait(rnd(20, 32)).then(() => { if (this.turn === id) voice.say('slow', .75); }); let asked = false;
    const r = await hud.choose(T, L, sizes(T), { fit: x => Tb.fit(T, x), click: () => this.sound.play('ui', .8), hint: async () => { asked = true; const b = await this.brain.ask('advise', T); if (this.turn !== id) return; const say = b.a === 'raise' ? b.to >= L.max ? 'Go all in' : `${L.bet ? 'Bet' : 'Raise to'} ${b.to}` : cap(b.a); hud.note('The coach', plain(`${say}. ${b.why.replace(/ (Raise to about [\d.,]+|Go all-in)\./g, '')}`)); } }); this.turn = null;
    hud.note(); this.did(); const pot = Tb.pot(T), had = L.call, hand = T.hand; this.judged.push(this.brain.ask('judge', T, r.a, r.to).then(j => { j.asked = asked; this.moves.push(j); this.stats.moves++; if (j.g !== 'mistake') this.stats.best++; else if (this.coach && !this.turn && T.hand === hand && !this.over) hud.note(`The coach on your ${r.a === 'raise' && L.bet ? 'bet' : r.a}`, plain(j.why + j.better)); }).catch(e => console.log('coach', e.message))); const e = Tb.act(T, r.a, r.to);
    if (e.a === 'fold') { hud.have(); this.last = e; voice.say('youFold', .30); await P.foldMe(); return; }
    if (e.a === 'check') { this.sound.play('knock', .55, { x: 0, z: .3 }); A.look('you'); voice.say('youCheck', T.street || e.s ? .08 : 0); await this.wait(.35); return; }
    if (e.a === 'call') { voice.say('youCall', had >= 4 * T.bb ? .14 : 0); A.look('yourchips'); await P.payMe(e.n); this.tags(); A.look('you'); return; }
    this.last = e; A.look('yourchips'); await P.payMe(e.n); this.tags(); if (e.all) { A.feel('surprise', .8, 1.2); voice.say('youAll', .9, { gap: 0 }); this.shot('vera'); await this.wait(.6); } else if (e.n >= 10 * T.bb && e.n >= pot * .9) { A.feel('brow', 1, 1.4); voice.say('youBig', .6, { gap: 3 }); } else { if (Math.random() < .4) A.feel(pick(['brow', 'doubt', 'smirk']), .8, 1.3); voice.say('youRaise', .20); } A.look('you');
  }
  // ---- her move. How long she thinks, and what she looks at, never depends on her cards
  async hers() {
    const { T, play: P, act: A, voice } = this; this.tags(); await this.hands; this.shot('seat'); const L = Tb.legal(T), plan = this.brain.ask('her', T); await this.ponder(L); const d = await plan, e = Tb.act(T, d.a, d.to), much = e.all;
    if (e.a === 'fold') { this.did('gives up'); voice.say('sheFold', .4, { gap: 4 }); this.last = null; A.feel('flat', 1, 2); await P.foldShe(); return; }
    if (e.a === 'check') { this.did('checks'); voice.say('sheCheck', .16); await P.knock(); return; }
    if (e.a === 'call') { this.did(much ? `calls, all in` : `calls ${e.n}`); voice.say('sheCall', L.call >= 3 * T.bb ? .42 : .06, { gap: 4 }); await P.payShe(e.n); this.tags(); return; }
    this.last = e; this.did(much ? `all in, ${e.to}` : e.a === 'bet' ? `bets ${e.to}` : `raises to ${e.to}`); if (much) { voice.say('sheAll', .95, { gap: 0 }); A.feel(pick(['calm', 'smirk', 'flat']), 1, 4); this.shot('vera'); } else voice.say('sheRaise', .28, { gap: 5 }); await P.payShe(e.n); this.tags(); if (much) await this.wait(.7);
  }
  async ponder(L) {
    const { T, act: A } = this, e = T.log[T.log.length - 1], all = L.call && e && e.all; let t = clamp(Tk.think(T) / 1000 * 1.15, .75, 3.2); if (all) t = rnd(3.6, 5.2); const long = t > 2.3; A.auto = false; let chin = null; if (all) { this.shot('close'); this.sound.tense(true); }
    if (long) { A.feel(pick(['think', 'doubt', 'flat', 'think'])); if (Math.random() < .6) { chin = pick(['l', 'l', 'r']); A.chin(chin, .7); } } let left = t - .3; const seen = ['board', 'pot', 'yourchips', 'you', 'hers', 'cards'].filter(x => T.board.length || x !== 'board');
    while (left > 0) { const d = Math.min(left, rnd(.45, 1.05)); A.look(pick(seen)); if (long && !chin && Math.random() < .22 && !A.busy.l) A.drum('l'); await this.wait(d); left -= d; } A.look('you'); await this.wait(.3); A.feel('calm'); if (chin) await A.rest(chin, .45); A.auto = true; if (all) { this.sound.tense(false); this.shot('seat'); }
  }
  // ---- the next shared card, or the end
  async next() {
    const { T, play: P, hud } = this; await this.hands; await P.back(); if (P.bets.me.sum + P.bets.she.sum) { const g = P.gather(); hud.tag('myBet', null); hud.tag('herBet', null); await g; } this.tags(); const end = T.todo === 'end';
    // nobody can bet any more: both hands are opened before the last cards come
    if (T.face && !this.open && T.seats.every(s => !s.fold)) { this.open = true; this.beat(true); this.shot('show'); hud.note(); hud.have(); this.voice.say('open', .9, { gap: 0 }); await Promise.all([P.layMine(), P.showShe(T.seats[SHE].cards)]); await this.chance(); await this.wait(.5); }
    if (end) { Tb.step(T); return; } const n = T.board.length; Tb.step(T); const cards = T.board.slice(n); this.did(); this.shot(this.open ? 'show' : 'board'); if (this.open) { this.act.look('board'); await this.wait(n === 0 ? .7 : n === 3 ? 1.1 : 2.0); }
    await P.street(cards); if (this.open) await this.chance(); else if (!T.seats[ME].fold) hud.have(mine(P.hole, T.board)); if (this.open) { this.act.look(pick(['board', 'you'])); await this.wait(.4); }
  }
  async chance() { const o = await this.brain.ask('odds', this.T), f = x => (x > .995 ? '100%' : x < .005 ? '0%' : Math.round(x * 100) + '%'); this.odds = this.odds || []; this.odds.push(o); this.hud.tag('myOdds', f(o[ME])); this.hud.tag('herOdds', f(o[SHE])); }
  async beat(on) { this.sound.tense(on); if (this.tense === on) return; this.tense = on; while (this.tense) { this.sound.play('heart', .9); await this.wait(1.05); } }
  // ---- the hand is over: every card is opened, the pot goes to somebody
  async end() {
    const { T, play: P, hud, act: A, voice } = this, R = T.result, S = T.seats, main = R.pots.filter(p => !p.back), won = i => main.some(p => p.win.includes(i)), i = won(ME), s = won(SHE), both = i && s; this.beat(false); await this.hands; await P.back(); if (P.bets.me.sum + P.bets.she.sum) await P.gather(); this.tags();
    const lie = w => T.log.filter(e => e.i === w && Bo.bluffed(T, e) === 1).pop(), mineLie = lie(ME), herLie = lie(SHE), lastBet = T.log.filter(e => e.a === 'bet' || e.a === 'raise').pop(); let line = null, why = ''; this.shot('show'); hud.have(); await Promise.all(this.judged); hud.note();
    if (R.show) {
      if (!this.open) { if (lastBet && lastBet.i === ME) { await P.layMine(); await P.showShe(S[SHE].cards); } else { await P.showShe(S[SHE].cards); await P.layMine(); } } const w = i ? ME : SHE, a = R.res[w], b = R.res[1 - w]; P.mark(a.cards); hud.clear('myOdds', 'herOdds'); why = both ? `Both of you have ${Pk.said(a.name)}.` : a.name === b.name ? Pk.explain(a, b).replace(/^Both have/, 'Both of you have') : `${i ? 'You have' : 'Vera has'} ${Pk.said(a.name)}, ${i ? 'Vera has' : 'you have'} ${Pk.said(b.name)}.`;
      const luck = this.odds && this.odds.length > 1 && Math.min(...this.odds.slice(0, -1).map(o => o[w])) < .3 && !both; line = both ? ['split', 1] : luck ? [w === ME ? 'kidding' : 'sorry', 1] : s && mineLie ? ['caught', .9] : i && herLie ? ['tab', .8] : s ? ['sheWins', .55] : ['youWin', .55]; A.feel(both ? 'doubt' : s ? pick(['smirk', 'smile']) : pick(['sour', 'flat', 'doubt']), 1, 3.4);
    } else {
      // the house rule: also what was thrown away is looked at
      const first = T.hand === 1 || !this.told; if (first) { this.told = true; voice.say('house', 1, { now: true }); await this.wait(1.2); } if (S[ME].fold) { await P.openMine(); await P.showShe(S[SHE].cards); } else { await P.showShe(S[SHE].cards, true); await P.layMine(); }
      const own = mine(S[ME].cards, T.board), her = hers(S[SHE].cards, T.board); why = i ? `Vera gave up. She had ${her}.` : `You gave up. Vera had ${her}, you had ${own}.`; line = i ? mineLie && lastBet === mineLie ? ['fooled', .95] : ['sheFold', 0] : herLie && lastBet === herLie ? ['gotYou', .95] : ['sheWins', .12]; if (first) line = null; A.feel(s ? 'smirk' : mineLie && i ? 'surprise' : 'flat', 1, 2.6);
    }
    if (mineLie) hud.tag('myLie', 'Bluff'); if (herLie) hud.tag('herLie', 'Bluff'); const sum = main.reduce((a, p) => a + p.size, 0), good = this.moves.filter(m => m.g !== 'mistake').length, bad = this.moves.find(m => m.g === 'mistake'), n = this.moves.length;
    hud.result({ title: both ? 'You share the pot' : i ? `You win ${sum}` : `Vera wins ${sum}`, why, coach: !this.coach || !n ? '' : !bad ? n === 1 ? 'The coach agrees with your move.' : 'The coach agrees with every move of yours.' : plain(`The coach: ${bad.why}${bad.better}`) }); if (line && line[1]) voice.say(line[0], line[1], { gap: 0, hold: 2 });
    this.over = this.pay(both, i); await (this.quick ? Promise.resolve() : this.over); this.lastSum = sum;
  }
  async pay(both, i) {
    const { T, play: P, hud } = this, due = w => T.seats[w].stack - P.stacks[WHO[w]].sum; await this.wait(.45); hud.tag('pot', null); if (both) { await P.award('she', due(SHE)); await P.award('me'); } else await P.award(i ? 'me' : 'she'); this.tags(false);
    for (const w of [ME, SHE]) if (due(w)) { this.wrong = (this.wrong || 0) + 1; console.log('CHIPS', WHO[w], due(w)); P.stacks[WHO[w]].fill(T.seats[w].stack); }
  }
  async finish() {
    const { T, hud, voice, act: A, stats } = this, win = T.seats[ME].stack > 0, n = stats.moves, k = stats.best; await this.wait(1.4); hud.clear('myOdds', 'herOdds', 'myLie', 'herLie', 'did', 'myBet', 'herBet', 'pot'); hud.result(null); this.play.collect(); this.shot('vera'); voice.say(win ? 'lost' : 'won', 1, { now: true, hold: 4 }); this.save(true);
    hud.result({ title: win ? 'The room is yours' : 'Vera has all the chips', why: `${win ? 'You won all 400 chips' : 'You lost your last chip'} after ${T.hand} hand${T.hand === 1 ? '' : 's'}.`, coach: !n ? '' : n === 1 ? k ? 'The coach liked your only move.' : 'The coach would have made another move.' : k === n ? `The coach liked every one of your ${n} moves.` : k ? `The coach liked ${k} of your ${n} moves.` : `The coach liked none of your ${n} moves.` }); await hud.next('Play again', 'both of you start with 200'); this.voice.stop(); hud.result(null); hud.clear(); this.again = true; await this.wait(.2); this.stats = { n: 0, best: 0, moves: 0 };
  }
}
