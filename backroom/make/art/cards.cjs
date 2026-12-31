// the game's own cards, taken from its page: one sheet with all 52 faces, 13 across, and the back in the last column
const { chromium } = require('playwright');
(async () => {
  const S = 2.88, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1420, height: 700 }, deviceScaleFactor: S });
  await p.goto('http://127.0.0.1:8098/#/play', { waitUntil: 'load' }); await p.waitForTimeout(800); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => { let h = ''; for (const s of 'shdc') { for (const r of '23456789TJQKA') h += window.UI.card(r + s); h += '<span class="pc back"></span>'; }
    document.body.innerHTML = `<div id="shot" class="st" style="display:grid;grid-template-columns:repeat(14,100px);width:1400px;gap:0;background:#fff">${h}</div>`; const s = document.createElement('style'); s.textContent = 'body{margin:0!important;padding:0!important}.pc{--w:100px!important;box-shadow:none!important;border-radius:0!important;margin:0!important;transform:none!important;animation:none!important}.pc.back{box-shadow:inset 0 0 0 5px var(--face)!important}'; document.head.append(s); });
  await p.waitForTimeout(400); const e = await p.$('#shot'); console.log(await e.boundingBox()); await e.screenshot({ path: '/tmp/s2/cards/sheet.png' }); await b.close();
})();
