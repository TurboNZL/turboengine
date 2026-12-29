// node motion.cjs <built page> <out dir>   The finger gestures of check/android's run, given to the web painter on the same page ("bench", check/bench.mjs), a
// picture at each step under the same name. The page is as wide as the emulator's, and the pictures as wide as its.
const { chromium } = require('playwright'); const serve = require('./serve.cjs'); const fs = require('fs');
const [, , dir, out] = process.argv;
serve(dir).then(async ({ url, close }) => {
  const b = await chromium.launch(); const bad = []; fs.mkdirSync(out, { recursive: true });
  for (const look of ['liquid', 'expressive']) {
    const p = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 540 / 412, colorScheme: 'dark' });
    p.on('pageerror', (e) => bad.push(`${look}: ${e.message}`)); p.on('console', (m) => { if (m.type() === 'error') bad.push(`${look}: ${m.text()}`); });
    await p.goto(`${url}?look=${look}&example=bench`); await p.waitForFunction(() => window.show); await p.waitForTimeout(1500);
    const shot = async (name, after) => { await p.waitForTimeout(after); await p.screenshot({ path: `${out}/${name}.${look}.jpg`, quality: 85 }); };
    const box = async (sel, text) => { const e = text ? p.locator(sel, { hasText: text }).first() : p.locator(sel).first(); const r = await e.boundingBox(); if (!r) throw new Error(`${look}: not found: ${sel} ${text ?? ''}`); return r; };
    const mid = (r) => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 }), at = (a, x, y = 0) => ({ x: a.x + x, y: a.y + y });
    const down = async (a) => { await p.mouse.move(a.x, a.y); await p.mouse.down(); }, up = () => p.mouse.up();
    const slide = async (from, to) => { for (let i = 1; i <= 8; i++) { await p.mouse.move(from.x + ((to.x - from.x) * i) / 8, from.y + ((to.y - from.y) * i) / 8); await p.waitForTimeout(30); } };
    await shot('still', 0);
    const home = mid(await box('.pt-tab', 'Home')), more = mid(await box('.pt-tab', 'More')), between = at(home, (more.x - home.x) * 0.3);
    await down(home); await shot('dock1-held', 450); await slide(home, between); await shot('dock2-between', 60); await slide(between, more); await shot('dock3-far', 200); await up(); await shot('dock4-letgo', 90); await shot('dock5-after', 900);
    const sw = at(mid(await box('[role=switch]')), look === 'liquid' ? 10 : 0);
    await down(sw); await shot('switch1-held', 400); await slide(sw, at(sw, -10)); await shot('switch2-halfway', 100); await up(); await shot('switch3-letgo', 80); await shot('switch4-after', 900);
    const sl = await box('[role=slider], input[type=range]'), from = { x: sl.x + sl.width * 0.335, y: sl.y + sl.height / 2 }, to = at(from, sl.width * 0.3);
    await down(from); await shot('slider1-held', 400); await slide(from, to); await shot('slider2-moving', 30); await shot('slider3-stopped', 500); await up(); await shot('slider4-after', 900);
    const go = mid(await box('button', 'Go on')), pulled = at(go, 90, 40);
    await down(go); await shot('button1-held', 400); await slide(go, pulled); await shot('button2-pulled', 300); await up(); await shot('button3-letgo', 90); await p.waitForTimeout(900);
    const c = mid(await box('button', 'Plain'));
    await down(c); await shot('chip1-held', 300); await slide(c, at(c, 70, -30)); await shot('chip2-pulled', 200); await up(); await p.waitForTimeout(900);
    for (const [menu, find] of [['menu', () => box('.pt-row .pt-dots')], ['pick', () => box('[aria-haspopup=dialog]')]]) {
      const m = mid(await find()); await p.mouse.click(m.x, m.y);
      await shot(`${menu}1`, 60); await shot(`${menu}2`, 90); await shot(`${menu}3`, 140); await shot(`${menu}4-open`, 800);
      await p.keyboard.press('Escape'); await p.waitForTimeout(900);
    }
    await p.close();
  }
  console.log([...new Set(bad)].slice(0, 20).join('\n') || 'no errors'); await b.close(); close();
});
