// node mac/icon.js: draws icon.html as mac/icon.png, and a small copy for the school itself, site/icon.png. The build makes the sizes that macOS wants from the large one
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 }); await p.goto("file://" + path.join(__dirname, "icon.html"));
  await p.evaluate(() => document.fonts.ready); const big = await p.screenshot({ path: path.join(__dirname, "icon.png"), omitBackground: true });
  const small = await p.evaluate(async d => { const im = new Image(); im.src = "data:image/png;base64," + d; await im.decode(); let from = im; for (const n of [512, 256]) { const c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(from, 0, 0, n, n); from = c; } return from.toDataURL("image/png").split(",")[1]; }, big.toString("base64"));
  fs.writeFileSync(path.join(__dirname, "..", "site", "icon.png"), Buffer.from(small, "base64")); await b.close(); })();
