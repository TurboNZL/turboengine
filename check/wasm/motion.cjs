// node motion.cjs <built page> <out dir>   The gestures of check/android's run, given to the browser build of the kit. It is one canvas, so the places are
// given as they are on the bench page, in pictures 540 wide.
const { chromium } = require('playwright'); const serve = require('../web/serve.cjs'); const fs = require('fs');
const [, , dir, out] = process.argv;
serve(dir).then(async ({ url, close }) => {
  const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] }); const bad = []; fs.mkdirSync(out, { recursive: true });
  for (const look of ['liquid', 'expressive']) {
    const p = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 540 / 412, colorScheme: 'dark' });
    p.on('pageerror', (e) => bad.push(`${look}: ${e.message.slice(0, 300)}`)); p.on('console', (m) => { if (m.type() === 'error') bad.push(`${look}: ${m.text().slice(0, 300)}`); });
    await p.goto(`${url}?look=${look}&example=bench`); await p.waitForTimeout(8000);
    const shot = async (name, after) => { await p.waitForTimeout(after); await p.screenshot({ path: `${out}/${name}.${look}.jpg`, quality: 85 }); };
    const at = (x, y) => ({ x: (x * 412) / 540, y: (y * 412) / 540 });
    const down = async (a) => { await p.mouse.move(a.x, a.y); await p.mouse.down(); }, up = () => p.mouse.up();
    const slide = async (from, to) => { for (let i = 1; i <= 8; i++) { await p.mouse.move(from.x + ((to.x - from.x) * i) / 8, from.y + ((to.y - from.y) * i) / 8); await p.waitForTimeout(30); } };
    await shot('still', 0);
    const home = at(103, 1147), between = at(203, 1147), more = at(435, 1147);
    await down(home); await shot('dock1-held', 450); await slide(home, between); await shot('dock2-between', 60); await slide(between, more); await shot('dock3-far', 200); await up(); await shot('dock4-letgo', 90); await shot('dock5-after', 900);
    const sw = at(470, 134); await down(sw); await shot('switch1-held', 400); await slide(sw, at(457, 134)); await shot('switch2-halfway', 100); await up(); await shot('switch3-letgo', 80); await shot('switch4-after', 900);
    const from = at(195, 255), to = at(330, 255); await down(from); await shot('slider1-held', 400); await slide(from, to); await shot('slider2-moving', 30); await shot('slider3-stopped', 500); await up(); await shot('slider4-after', 900);
    const go = at(270, 378), pulled = at(388, 430); await down(go); await shot('button1-held', 400); await slide(go, pulled); await shot('button2-pulled', 300); await up(); await shot('button3-letgo', 90); await p.waitForTimeout(900);
    const c = at(87, 651), cc = at(179, 612); await down(c); await shot('chip1-held', 300); await slide(c, cc); await shot('chip2-pulled', 200); await up(); await p.waitForTimeout(900);
    for (const [menu, spot] of [['menu', at(469, 575)], ['pick', at(448, 454)]]) {
      await p.mouse.click(spot.x, spot.y);
      await shot(`${menu}1`, 60); await shot(`${menu}2`, 90); await shot(`${menu}3`, 140); await shot(`${menu}4-open`, 900);
      await p.mouse.click(at(30, 800).x, at(30, 800).y); await p.waitForTimeout(1200);
    }
    await p.close();
  }
  console.log([...new Set(bad)].slice(0, 10).join('\n') || 'no errors'); await b.close(); close();
});
