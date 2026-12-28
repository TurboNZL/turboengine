// node gate.cjs <built page>   Uses everything on every example and names the fields the painter never read. Exits 1 when there is one, or an error.
const { chromium } = require('playwright'); const serve = require('./serve.cjs');
(async () => {
  const { url, close } = await serve(process.argv[2]); const b = await chromium.launch(); const bad = [];
  const p = await b.newPage({ viewport: { width: 412, height: 915 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  p.on('pageerror', (e) => bad.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') bad.push(m.text()); });
  await p.goto(`${url}?look=jam`); await p.waitForFunction(() => window.show);
  await p.evaluate(async () => {
    const frames = (n = 2) => new Promise((r) => { const f = () => (n-- ? requestAnimationFrame(f) : r()); f(); });
    const WHAT = 'button, input, textarea, summary, [tabindex], [data-onclick], [data-onpointerdown], [data-oncontextmenu], [data-onpointerover]';
    const all = () => [...document.querySelectorAll(WHAT)].filter((e) => !e.disabled && !e.closest('[data-leaving]'));
    const at = (e, type, more) => { const r = e.getBoundingClientRect(); e.dispatchEvent(new (type.startsWith('pointer') ? PointerEvent : MouseEvent)(type, { bubbles: true, cancelable: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, pointerType: 'mouse', ...more })); };
    const use = async (e) => {
      if (e.matches('input:not([type=checkbox], [type=range]), textarea')) { e.focus(); e.value = 'typed'; e.dispatchEvent(new Event('input', { bubbles: true })); await frames(); e.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); e.blur(); }
      else if (e.matches('input[type=range]')) { e.value = e.max; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
      else { for (const t of ['pointerover', 'pointerdown', 'pointerup']) at(e, t); e.click?.() ?? at(e, 'click'); }
      await frames();
      if (e.isConnected && e.matches('[data-oncontextmenu]')) { at(e, 'contextmenu'); await frames(); }
    };
    for (const name of window.names) {
      let turn = 0; const fresh = async () => { window.show(name, ++turn); await frames(3); };
      for (let i = 0; ; i++) {
        await fresh(); const todo = all(); if (i >= todo.length) break;
        let old = new Set(todo); await use(todo[i]);
        // a menu, a question or a sheet that came up: everything on it as well
        for (let round = 0; round < 4; round++) {
          await frames(); const now = all().filter((e) => !old.has(e)); if (!now.length) break; now.forEach((e) => old.add(e));
          for (const e of now) if (e.isConnected && e.matches('input, textarea')) await use(e);
          for (const e of now.reverse()) if (e.isConnected && !e.disabled) await use(e);
        }
      }
      if (name.startsWith('join')) { window.show(name, ++turn); await new Promise((r) => setTimeout(r, 1200)); }
    }
  });
  const ignored = await p.evaluate(() => window.seen.ignored());
  console.log([...new Set(bad)].slice(0, 30).join('\n') || 'no errors'); console.log(ignored.length ? `The painter ignores:\n${ignored.join('\n')}` : 'nothing is ignored');
  await b.close(); close(); process.exit(bad.length || ignored.length ? 1 : 0);
})();
