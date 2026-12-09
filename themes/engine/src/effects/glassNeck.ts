/**
 * Liquid Glass: the "neck". When a menu opens from a button, a strand of glass joins the two and thins out as the menu settles, like the kit's dropdown
 * (github.com/bilalgursen/liquid-glass). The kit does it as a metaball in its WebGL engine, which needs a snapshot of the page behind every shape; that cost
 * is what made the earlier Water glass port lag. This is the cheap version: one SVG path, drawn for about 0.4 s per opening, no page snapshot. It is an option
 * (`neck` in the appearance) because it is only an approximation of the real thing.
 */
let watcher: MutationObserver | null = null;
const DURATION = 620;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function trigger(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-open], [aria-expanded="true"]');
}

function neck(menu: HTMLElement) {
  if (menu.classList.contains('bt-popover') || menu.hasAttribute('data-leaving')) return;
  const trig = trigger();
  if (!trig || trig.contains(menu) || menu.contains(trig)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const T = trig.getBoundingClientRect();
  requestAnimationFrame(() => {
    if (!menu.isConnected) return;
    const M = menu.getBoundingClientRect();
    // only a menu that opens below or above its button gets a neck (a flyout beside a row does not)
    const below = M.top >= T.bottom - 1, above = M.bottom <= T.top + 1;
    if (!below && !above) return;
    const gap = below ? M.top - T.bottom : T.top - M.bottom;
    if (gap > 80) return;
    const cx = Math.min(Math.max(T.left + T.width / 2, M.left + 14), M.right - 14);
    const y0 = below ? T.bottom : T.top, y1 = below ? M.top : M.bottom;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9998;overflow:visible';
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const cs = getComputedStyle(menu);
    p.setAttribute('fill', cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? 'rgb(120 120 130 / 0.5)' : cs.backgroundColor);
    p.setAttribute('stroke', 'rgb(255 255 255 / 0.28)'); p.setAttribute('stroke-width', '0.5');
    svg.appendChild(p); document.body.appendChild(svg);
    const t0 = performance.now();
    const frame = (now: number) => {
      const t = Math.min(1, (now - t0) / DURATION);
      if (t >= 1 || !menu.isConnected || menu.hasAttribute('data-leaving')) { svg.remove(); return; }
      // wide at first (the two are still one drop), pinching in the middle, gone as it lets go
      const hw = Math.max(0, (Math.min(T.width, 160) * 0.5) * (1 - Math.pow(t, 2.4)) * (1 - 0.35 * Math.sin(Math.PI * t)));
      const waist = hw * (0.45 + 0.35 * t);
      const ym = (y0 + y1) / 2;
      const d = `M ${cx - hw} ${y0} C ${cx - waist} ${ym - (y1 - y0) * 0.12}, ${cx - waist} ${ym + (y1 - y0) * 0.12}, ${cx - hw} ${y1} L ${cx + hw} ${y1} C ${cx + waist} ${ym + (y1 - y0) * 0.12}, ${cx + waist} ${ym - (y1 - y0) * 0.12}, ${cx + hw} ${y0} Z`;
      p.setAttribute('d', d);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}

export function syncGlassNeck(enabled: boolean) {
  if (typeof document === 'undefined') return;
  if (enabled && !watcher) {
    watcher = new MutationObserver((list) => {
      for (const r of list) r.addedNodes.forEach((n) => {
        if (!(n instanceof HTMLElement)) return;
        (n.matches('.bt-menu') ? [n] : [...n.querySelectorAll<HTMLElement>('.bt-menu')]).forEach(neck);
      });
    });
    watcher.observe(document.body, { childList: true, subtree: true });
  } else if (!enabled && watcher) { watcher.disconnect(); watcher = null; }
}
