// The words and buttons over the picture.
import * as T from './lib/three.module.js';
const $ = id => document.getElementById(id), text = (el, t) => { if (el.textContent !== t) el.textContent = t; }, make = (tag, cls, t) => { const e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; };
const V = (x, y, z) => new T.Vector3(x, y, z);
// where the numbers stand: a place in the room, and which point of the label lies on it
const SPOTS = { me: [V(-.305, .76, .345), .5, 0], she: [V(.378, .772, -.352), 0, .5], myBet: [V(-.160, .76, .196), .5, 0], herBet: [V(.262, .765, -.212), 0, .5], pot: [V(-.358, .765, -.142), 1, .5], did: [V(.378, .772, -.352), 0, -.72], myOdds: [V(.122, .76, .215), 0, .5], herOdds: [V(.122, .76, -.104), 0, .5], myLie: [V(-.122, .76, .215), 1, .5], herLie: [V(.112, .76, -.104), 0, .5] };
export const WORDS = [['Pot', 'The chips in the middle. Whoever wins the hand gets them.'], ['Blinds', 'The 2 and 4 chips that the two of you put in before the cards come, so that there is something to win. You take turns. The 4 is the big blind.'], ['Check', 'Stay in without paying. Possible as long as nobody has bet.'], ['Bet, raise', 'Put chips in, or more than the other one did. Then the other one has to match it or give up.'], ['Call', 'Put in as much as Vera has put in.'], ['Fold', 'Give up the hand. What you have put in stays in the pot.'], ['All in', 'Everything you have goes in. After that you cannot be asked for more.'], ['Stack', 'The chips in front of somebody.'], ['Bluff', 'A bet with a weak hand, so that the other one gives up.'], ['Button', 'The white disc. Whoever has it puts in 2, the other one 4. It changes sides after every hand.'], ['Draw', 'Four cards of a flush or a straight: one more, and you have it.'], ['The cards', 'You get 2 closed cards. Up to 5 open ones come to the middle: 3 (the flop), then 1, then 1. Your best 5 out of these 7 count.'], ['Top pair', 'A pair with the highest open card. Second pair and low pair are the same with a lower one. An overpair is a pair in your hand that is higher than all of them.']];
export const RANKS = [['Straight flush', 'five in a row, all in one suit'], ['Four of a kind', 'four kings'], ['Full house', 'three of one and two of another'], ['Flush', 'five cards of one suit'], ['Straight', 'five in a row'], ['Three of a kind', 'three nines'], ['Two pair', 'two aces and two fours'], ['Pair', 'two jacks'], ['High card', 'nothing of all that: the highest card counts']];
export class Hud {
  constructor(cam) {
    this.cam = cam; this.tags = {}; for (const k in SPOTS) { const e = make('div', 'tag' + (k === 'pot' ? ' pot' : /Odds/.test(k) ? ' odds' : /Lie/.test(k) ? ' lie' : '')); $('tags').append(e); this.tags[k] = { e, on: false, w: 0, h: 0, at: {} }; }
    this.sayAt = {}; this.head = V(0, 1.2, -.85); this.panelOpen = false; for (const [a, b] of WORDS) { const d = make('div'); d.append(make('dt', '', a), make('dd', '', b)); $('words').append(d); } for (const [a, b] of RANKS) { const l = make('li'); l.append(make('b', '', a), ': ' + b); $('ranks').append(l); }
    $('panel').addEventListener('click', e => { if (e.target === $('panel') || e.target.closest('.x')) this.panel(null); }); $('b-words').addEventListener('click', () => this.panel('words')); $('b-set').addEventListener('click', () => this.panel('set'));
    const below = new ResizeObserver(() => document.body.style.setProperty('--below', $('act').offsetHeight + 'px')); below.observe($('act'));
    addEventListener('keydown', e => this.key(e)); addEventListener('keyup', e => { if (e.code === 'Space') this.hurry && this.hurry(false); });
  }
  // ---- numbers at the table
  tag(k, t, small = '') { const g = this.tags[k]; if (t == null) { if (g.on) { g.on = false; g.e.classList.remove('on'); } return; } const key = small + '|' + t; if (g.key !== key) { g.key = key; g.e.replaceChildren(); if (small) g.e.append(make('small', '', small)); g.e.append(String(t)); g.w = 0; } if (!g.on) { g.on = true; g.e.classList.add('on'); } }
  clear(...l) { (l.length ? l : Object.keys(this.tags)).forEach(k => this.tag(k, null)); }
  place(head, dt = 0) {
    if (this.saying && !this.asking) { const was = this.saying; this.saying = Math.max(0, was - dt); if (was > .3 && this.saying <= .3) $('say').classList.remove('on'); }
    const W = this.cam.stage.w, H = this.cam.stage.h; for (const k in this.tags) { const g = this.tags[k]; if (!g.on) continue; if (!g.w) { g.w = g.e.offsetWidth; g.h = g.e.offsetHeight; } const [v, ax, ay] = SPOTS[k]; this.cam.at(v, g.at); const x = Math.min(W - g.w - 6, Math.max(6, g.at.x - g.w * ax)), y = g.at.y - g.h * ay; g.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; }
    if (this.saying) { const s = this.sayAt, e = $('say'); if (!s.w) { s.w = e.offsetWidth; s.h = e.offsetHeight; } this.head.copy(head); this.head.x += .155; this.head.y += .045; this.cam.at(this.head, s); const x = Math.max(16, Math.min(W - s.w - 16, s.x + 6)), y = Math.max(70, Math.min(H * .5, s.y - s.h * .72)); s.sx = s.sx == null ? x : s.sx + (x - s.sx) * .12; s.sy = s.sy == null ? y : s.sy + (y - s.sy) * .12; e.style.transform = `translate3d(${s.sx.toFixed(1)}px,${s.sy.toFixed(1)}px,0)`; }
  }
  say(t, d) { const e = $('say'); e.textContent = t; this.saying = Math.max(1.6, d + 1.2); Object.assign(this.sayAt, { w: 0, sx: null, sy: null }); e.classList.add('on'); }
  // a question of hers with 2 answers. It stays beside her until one is pressed or until it is taken away. A click that was meant for the button before does not count
  ask(list, done) {
    const e = $('reply'); clearTimeout(this.soon); if (!list) { if (this.asking) { this.asking = null; e.hidden = true; this.saying = .31; } return; }
    this.asking = done; [...e.children].forEach((b, i) => { b.firstElementChild.textContent = list[i]; b.onclick = () => this.reply(i); }); e.inert = true; e.hidden = false; this.soon = setTimeout(() => { e.inert = false; }, 650);
  }
  reply(i) { const f = this.asking; if (f && !$('reply').inert) { this.click && this.click(); f(i); } }
  // ---- your side
  where(t) { text($('where'), t); }
  have(t) { $('mine').hidden = !t && $('note').hidden; $('have').hidden = !t; if (t) text($('have').lastElementChild, t); }
  note(title, t) { const n = $('note'); if (!t) { n.hidden = true; if ($('have').hidden) $('mine').hidden = true; return; } n.hidden = true; n.children[0].textContent = title; n.children[1].textContent = t; void n.offsetWidth; n.hidden = false; $('mine').hidden = false; }
  // waits for your move: { a, to }
  choose(T, L, sizes, tools) {
    return new Promise(ok => {
      const one = T.seats[T.turn], box = $('act'), row = box.querySelector('.row'), done = (a, to = 0) => { if (!this.pick) return; this.pick = null; box.hidden = true; ok({ a, to }); }, lab = (id, a, b) => { $(id).children[0].textContent = a; $(id).children[1].textContent = b; };
      $('fold').hidden = L.check; row.classList.toggle('two', L.check || !L.raise); if (L.check) lab('call', 'Check', 'stay in, pay nothing'); else if (L.call >= one.stack) lab('call', `All in, ${L.call}`, 'match it with all you have'); else lab('call', `Call ${L.call}`, 'match her chips');
      $('raise').hidden = $('more').hidden = !L.raise; const range = $('to'), lo = L.min, hi = L.max; range.min = 0; range.max = 1000; range.step = 1; let to = lo; const way = x => (hi > lo ? Math.pow((x - lo) / (hi - lo), 1 / 2.1) : 1), amount = k => Math.round(lo + (hi - lo) * Math.pow(k, 2.1));
      const set = (x, from) => { to = tools.fit(Math.max(lo, Math.min(hi, x))); const w = way(to); if (from !== 'range') range.value = Math.round(w * 1000); range.style.setProperty('--at', w.toFixed(4)); range.setAttribute('aria-valuetext', `${to} chips`); lab('raise', to >= hi ? `All in, ${to}` : L.bet ? `Bet ${to}` : `Raise to ${to}`, to >= hi ? 'everything you have' : L.bet ? 'Vera has to match it' : 'ask Vera for more'); for (const b of $('sizes').children) b.setAttribute('aria-pressed', String(+b.dataset.to === to)); };
      $('sizes').replaceChildren(...(L.raise ? sizes : []).map(([n, x, long]) => { const b = make('button', '', n); b.dataset.to = x; b.title = long || n; b.addEventListener('click', () => { tools.click(); set(x); }); return b; })); if (L.raise) set(sizes.length ? sizes[Math.min(1, sizes.length - 1)][1] >= hi && sizes.length > 1 ? sizes[0][1] : sizes[Math.min(1, sizes.length - 1)][1] : lo);
      range.oninput = () => set(amount(range.value / 1000), 'range'); $('less').onclick = () => { tools.click(); set(to - 1); }; $('plus').onclick = () => { tools.click(); set(to + 1); };
      $('fold').onclick = () => { tools.click(); done('fold'); }; $('call').onclick = () => { tools.click(); done(L.check ? 'check' : 'call'); }; $('raise').onclick = () => { tools.click(); done('raise', to); }; $('hint').onclick = () => { tools.click(); tools.hint(); };
      this.pick = { F: () => !L.check && $('fold').onclick(), C: () => $('call').onclick(), R: () => L.raise && $('raise').onclick(), H: () => $('hint').onclick(), ArrowRight: s => L.raise && set(to + (s ? 10 : 1)), ArrowLeft: s => L.raise && set(to - (s ? 10 : 1)), ArrowUp: () => L.raise && set(to + 5), ArrowDown: () => L.raise && set(to - 5), done }; box.hidden = false;
    });
  }
  result(o) { const r = $('res'); if (!o) { r.hidden = true; return; } this.note(); this.have(); r.children[0].textContent = o.title; r.children[1].textContent = o.why || ''; r.children[2].textContent = o.coach || ''; r.hidden = false; }
  next(label = 'Next hand', small = 'space bar') { return new Promise(ok => { const b = $('next'); b.children[0].textContent = label; b.children[1].textContent = small; $('after').hidden = false; this.go = () => { this.go = null; $('after').hidden = true; ok(); }; b.onclick = () => this.go && this.go(); }); }
  // ---- keys and panels
  key(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return; if (this.panelOpen) { if (e.key === 'Escape') this.panel(null); return; } const k = e.key.length === 1 ? e.key.toUpperCase() : e.key, typing = e.target.matches && e.target.matches('input'), onButton = e.target.matches && e.target.matches('button');
    if (k === 'M') return this.onMute && this.onMute(); if (k === 'N' && !e.repeat) return this.onSkip && this.onSkip(); if (this.asking && (k === '1' || k === '2')) return this.reply(+k - 1); if (e.code === 'Space' || e.key === 'Enter') { if (onButton && !e.repeat) return; if (this.go && !e.repeat) { e.preventDefault(); return this.go(); } if (e.code === 'Space') { e.preventDefault(); if (!this.pick) this.hurry && this.hurry(true); } return; }
    if (this.pick && this.pick[k] && !e.repeat | /^Arrow/.test(k)) { if (typing && /^Arrow/.test(k)) return; e.preventDefault(); this.pick[k](e.shiftKey); }
  }
  panel(name) { this.panelOpen = !!name; $('panel').hidden = !name; if (!name) { this.back && this.back.focus && this.back.focus({ preventScroll: true }); return; } this.back = document.activeElement; $('p-set').hidden = name !== 'set'; $('p-words').hidden = name !== 'words'; $('panel').querySelector('.x').focus({ preventScroll: true }); this.onPanel && this.onPanel(name); }
}
export { $ };
