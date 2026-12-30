// The page as a person has it, on a real Mac: does the picture come, how fast is it, does the game run? Leaves pictures and numbers in the log. The Mac of GitHub has a small share of a graphics chip, so its numbers are lower than those of a MacBook.
//   PLAYWRIGHT=folder node mac.cjs webkit|chromium [folder for the pictures]
const pw = require(process.env.PLAYWRIGHT || 'playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [engine = 'webkit', out = 'out/pictures'] = process.argv.slice(2), root = path.join(__dirname, '..', '..', 'out', 'backroom'), W = +(process.env.W || 1440), H = +(process.env.H || 790), wait = ms => new Promise(f => setTimeout(f, ms));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.css': 'text/css', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.woff2': 'font/woff2' };
fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, a) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { a.writeHead(404); a.end(); return; } a.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream', 'content-length': d.length }); a.end(d); }); }).listen(0, async () => {
  const t0 = Date.now(), log = (...x) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}]`, ...x), b = await pw[engine].launch({ args: engine === 'chromium' ? ['--use-angle=metal', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] : [] }); log(engine, b.version());
  const pg = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: +(process.env.DPR || 2), reducedMotion: 'no-preference' }); let n = 0, bad = 0;
  pg.on('console', m => log('page:', m.text().slice(0, 1500))); pg.on('pageerror', e => { bad++; log('ERROR', (e.stack || e.message).slice(0, 1200)); });
  await pg.addInitScript(() => { window.meter = { n: 0, late: 0, worst: 0, sum: 0 }; let last = 0; const f = now => { const d = now - last; last = now; if (d < 2000) { meter.n++; meter.sum += d; if (d > 25) meter.late++; if (d > meter.worst) meter.worst = d; } requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const speed = async name => { const m = await pg.evaluate(() => { const m = { ...meter, W: window.room && room.stage.W, H: window.room && room.stage.H, scale: window.room && +room.stage.scale.toFixed(2) }; Object.assign(meter, { n: 0, late: 0, worst: 0, sum: 0 }); return m; }); log(`SPEED ${name}: ${(1000 * m.n / m.sum).toFixed(1)} pictures a second, ${m.late} of ${m.n} late, worst ${m.worst.toFixed(0)} ms, ${m.W}x${m.H} (${m.scale})`); };
  const shot = async name => { const f = path.join(out, `${process.env.NAME || engine}-${String(++n).padStart(2, '0')}-${name}.jpg`); await pg.screenshot({ path: f, type: 'jpeg', quality: 82 }).catch(e => log('no picture', e.message.slice(0, 200))); };
  await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await pg.waitForFunction(() => !document.getElementById('go').hidden || !document.getElementById('trouble').hidden, null, { timeout: 90000 }).catch(() => log('the room does not open'));
  const said = await pg.evaluate(() => { const t = document.getElementById('trouble'); return t.hidden ? '' : t.textContent; }); if (said) { log('TROUBLE', said); bad++; }
  if (!said) {
    log('the room is open.', await pg.evaluate(() => { const g = room.stage.r.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return JSON.stringify({ card: x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER), cost: room.stage.cost && +room.stage.cost.toFixed(1), samples: g.getParameter(g.MAX_SAMPLES), half: !!g.getExtension('EXT_color_buffer_float') }); }));
    await wait(1500); await speed('title, first moments'); await wait(2500); await speed('title'); await shot('title'); await pg.click('#sit'); await wait(3400); await shot('hello'); await speed('hello');
    // a few hands with the keys. What the coach would do, so that there is something to see
    const until = Date.now() + 1000 * +(process.env.PLAY || 75); let turns = 0, hands = 0;
    while (Date.now() < until) {
      const s = await pg.evaluate(() => ({ my: !document.getElementById('act').hidden, over: !document.getElementById('after').hidden, trouble: !document.getElementById('trouble').hidden, board: window.room.game.T ? room.game.T.board.length : 0 })); if (s.trouble) { log('TROUBLE at the table'); bad++; break; }
      if (s.my) { turns++; await wait(700); if (turns < 9) await shot(`turn-${s.board}`); await speed(`turn ${turns}, ${s.board} open cards`); await pg.keyboard.press(turns % 3 === 2 ? 'r' : 'c'); await wait(500); } else if (s.over) { hands++; await wait(1200); await shot('end'); await speed(`end of hand ${hands}`); await pg.keyboard.press('Space'); await wait(700); } else await wait(150);
    }
    log(`${hands} hands, ${turns} turns, worker ${await pg.evaluate(() => !!room.game.brain.w)}, chips wrong ${await pg.evaluate(() => room.game.wrong || 0)}`);
    // what one picture costs in every shot, with all dots and with fewer. Reading one dot back waits until the graphics chip is done
    log('COST', JSON.stringify(await pg.evaluate(async () => { const S = room.stage, g = S.r.getContext(), px = new Uint8Array(4), o = {}; for (const k of [1, .8, .6]) { S.scale = k; S.resize(S.w, S.h); for (const name of ['title', 'seat', 'close', 'show']) { room.cam.cut(name); room.step(.016); const one = () => { S.draw(.016); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); }; one(); one(); const a = performance.now(); for (let i = 0; i < 8; i++) one(); o[name + ' ' + k] = +((performance.now() - a) / 8).toFixed(1); await new Promise(f => setTimeout(f, 30)); } } return o; })));
    await pg.evaluate(() => { room.stage.scale = 1; room.stage.resize(room.stage.w, room.stage.h); room.cam.cut('close'); room.step(.016); room.stage.held = true; room.stage.slow = -1e9; }); await wait(600); await shot('close');
  }
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
});
