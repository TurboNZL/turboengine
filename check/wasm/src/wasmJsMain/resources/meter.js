// A speed test to run on the machine in question: the same scroll and the same drag along the dock, with Liquid Glass, with its glass bars off, and in a look
// without glass. It only counts frames and sends the page the events a mouse would.
(() => {
  // the kit takes the body for itself (a shadow root), so the meter stands beside it
  document.documentElement.append(document.getElementById('meter-open'), document.getElementById('meter'));
  const $ = (id) => document.getElementById(id);
  const canvas = () => document.body.shadowRoot?.querySelector('canvas') ?? [...document.querySelectorAll('*')].map((e) => e.shadowRoot?.querySelector('canvas')).find(Boolean) ?? document.querySelector('canvas');
  const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
  function about() {
    const gl = document.createElement('canvas').getContext('webgl2'), info = gl?.getExtension('WEBGL_debug_renderer_info');
    const card = gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : 'no WebGL 2';
    return `Graphics: ${card}\nWindow: ${innerWidth} × ${innerHeight}, scale ${devicePixelRatio}`;
  }
  async function frames(act) {
    const gaps = []; let last = performance.now(), on = true;
    const tick = (t) => { gaps.push(t - last); last = t; if (on) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); const began = performance.now(); await act(); on = false;
    const all = gaps.slice(1).sort((a, b) => a - b), secs = (performance.now() - began) / 1000;
    return `${Math.round(all.length / secs)} a second, typical ${all[all.length >> 1]?.toFixed(1)} ms, slow ${all[Math.floor(all.length * 0.95)]?.toFixed(0)} ms, worst ${all[all.length - 1]?.toFixed(0)} ms`;
  }
  const send = (type, x, y, more = {}) => {
    const c = canvas(), Kind = type === 'wheel' ? WheelEvent : PointerEvent;
    c.dispatchEvent(new Kind(type, { bubbles: true, composed: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: type === 'pointermove' ? -1 : 0, buttons: type === 'pointerup' ? 0 : 1, ...more }));
  };
  const scroll = async () => { for (let i = 0; i < 40; i++) { send('wheel', innerWidth / 2, innerHeight / 2, { deltaY: i < 20 ? 60 : -60, buttons: 0 }); await sleep(60); } };
  const drag = async () => {
    const y = innerHeight - 40, x = (k) => innerWidth * (0.15 + 0.7 * k);
    send('pointerdown', x(0), y); const began = performance.now();
    await new Promise((done) => { const step = (t) => { const k = (t - began) / 3000; if (k >= 1) return done(); send('pointermove', x(Math.abs(Math.sin(k * Math.PI * 2))), y); requestAnimationFrame(step); }; requestAnimationFrame(step); });
    send('pointerup', x(0), y);
  };
  let said = '';
  // for hands: how the last second went, on the button itself
  let count = 0, worst = 0, was = performance.now(), from = was;
  const live = (t) => { count++; worst = Math.max(worst, t - was); was = t; if (t - from >= 1000) { $('meter-open').textContent = `Speed test · ${Math.round((count * 1000) / (t - from))}/s, worst ${Math.round(worst)} ms`; count = 0; worst = 0; from = t; } requestAnimationFrame(live); };
  requestAnimationFrame(live);
  $('meter-open').onclick = () => { $('meter').hidden = false; $('meter-about').textContent = about(); $('meter-about').style.whiteSpace = 'pre-wrap'; };
  $('meter-close').onclick = () => { $('meter').hidden = true; };
  $('meter-copy').onclick = () => navigator.clipboard?.writeText(said).then(() => ($('meter-copy').textContent = 'Copied'), () => ($('meter-copy').textContent = 'Select the text instead'));
  $('meter-run').onclick = async () => {
    const out = $('meter-out'); said = about(); $('meter-run').disabled = true; $('meter-copy').hidden = true;
    out.textContent = 'Running…'; $('meter').style.opacity = '.25'; $('meter').style.pointerEvents = 'none';
    said += `\nStill: ${await frames(() => sleep(1500))}`;
    for (const [name, want] of [['Liquid Glass', 'liquid on'], ['Liquid Glass, glass bars off', 'liquid off'], ['Expressive (no glass)', 'expressive on']]) {
      window.kitWanted = want; await sleep(1500);
      said += `\n\n${name}\n  scrolling: ${await frames(scroll)}`; await sleep(500);
      // only the glass dock has a lens to drag; the other two docks do not move, so there is nothing to time
      if (want === 'liquid on') { said += `\n  dragging the dock: ${await frames(drag)}`; await sleep(800); said += `\n  dragging it again: ${await frames(drag)}`; await sleep(800); }
    }
    window.kitWanted = 'liquid on';
    out.textContent = said.slice(said.indexOf('\n\n') > 0 ? said.indexOf('Still') : 0); $('meter').style.opacity = '1'; $('meter').style.pointerEvents = ''; $('meter-run').disabled = false; $('meter-copy').hidden = false;
  };
})();
