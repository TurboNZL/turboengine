// node shots.cjs <built page> <out dir> [looks] [examples…]   Pictures of each example in each look, at a phone's width, dark.
const { chromium } = require('playwright'); const serve = require('./serve.cjs'); const fs = require('fs');
const [, , dir, out, looks = 'liquid,expressive,groove,jam,play,wired', ...only] = process.argv;
serve(dir).then(async ({ url, close }) => {
  const b = await chromium.launch(); const bad = []; fs.mkdirSync(out, { recursive: true });
  for (const look of looks.split(',')) {
    const p = await b.newPage({ viewport: { width: 412, height: 915 }, colorScheme: 'dark', hasTouch: false });
    p.on('pageerror', (e) => bad.push(`${look}: ${e.message}`)); p.on('console', (m) => { if (m.type() === 'error') bad.push(`${look}: ${m.text()}`); });
    await p.goto(`${url}?look=${look}`); await p.waitForFunction(() => window.show);
    const names = only.length ? only : await p.evaluate(() => window.names);
    for (const name of names) { try { await p.evaluate((n) => window.show(n), name); await p.waitForTimeout(700); await p.screenshot({ path: `${out}/${name.replace(/ /g, '-')}.${look}.jpg`, quality: 85 }); } catch (e) { bad.push(`${look} ${name}: ${e.message}`); } }
    await p.close();
  }
  console.log([...new Set(bad)].slice(0, 30).join('\n') || 'no errors'); await b.close(); close();
});
