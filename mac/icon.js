// node mac/icon.js: draws icon.html as mac/icon.png. The build makes the sizes that macOS wants from it
const { chromium } = require("playwright"), path = require("path");
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 }); await p.goto("file://" + path.join(__dirname, "icon.html"));
  await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, "icon.png"), omitBackground: true }); await b.close(); })();
