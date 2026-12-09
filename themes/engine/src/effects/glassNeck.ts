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
    // The kit's neck is a signed-distance blend ("smooth union") of the button and the panel, rendered in its WebGL shader. Here the same blend is evaluated on a
    // small canvas covering just the two shapes, only where the blend is outside both (the button and the panel are the real elements): the neck, with the
    // concave fillets where it meets each of them.
    const dir = below ? 1 : -1;
    const pad = 36;
    const L = Math.floor(Math.min(T.left, M.left) - pad), Tp = Math.floor(Math.min(T.top, M.top) - pad);
    const R = Math.ceil(Math.max(T.right, M.right) + pad), B = Math.ceil(Math.max(T.bottom, M.bottom) + pad);
    const W = R - L, H = B - Tp;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = `position:fixed;left:${L}px;top:${Tp}px;width:${W}px;height:${H}px;pointer-events:none;z-index:9998`;
    const cx2 = cv.getContext('2d'); if (!cx2) return;
    const cs = getComputedStyle(menu);
    const css = cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? 'rgb(120 120 130 / 0.5)' : cs.backgroundColor;
    const probe = document.createElement('canvas').getContext('2d')!; probe.fillStyle = css; probe.fillRect(0, 0, 1, 1);
    const [cr, cg, cb, ca] = probe.getImageData(0, 0, 1, 1).data;
    const radius = (el: Element, fallback: number) => Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || fallback, 9999);
    const rT = Math.min(radius(trig, 12), T.height / 2, T.width / 2), rM = Math.min(radius(menu, 24), M.height / 2, M.width / 2);
    const tcx = T.left + T.width / 2 - L, tcy = T.top + T.height / 2 - Tp, thx = T.width / 2, thy = T.height / 2;
    const mcx = M.left + M.width / 2 - L;
    const sdBox = (px: number, py: number, cx: number, cy: number, hx: number, hy: number, r: number) => {
      const qx = Math.abs(px - cx) - hx + r, qy = Math.abs(py - cy) - hy + r;
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
    };
    const smin = (a: number, b: number, k: number) => { if (k <= 0.05) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
    const img = cx2.createImageData(W, H); const px = img.data;
    document.body.appendChild(cv);
    const t0 = performance.now();
    const smooth = (a: number, b: number, v: number) => { const x = Math.min(1, Math.max(0, (v - a) / (b - a))); return x * x * (3 - 2 * x); };
    const frame = (now: number) => {
      const t = Math.min(1, (now - t0) / DURATION);
      if (t >= 1 || !menu.isConnected || menu.hasAttribute('data-leaving')) { cv.remove(); return; }
      const y = smooth(0, 0.7, t);                     // how far the panel has come out of the button
      const b = 1 - smooth(0.2, 0.95, t);              // how strongly the two are still one body
      const nearY = (dir > 0 ? M.top : M.bottom) - Tp;
      const edgeY = (dir > 0 ? T.bottom : T.top) - Tp;
      const near = edgeY - dir * 6 + (nearY - (edgeY - dir * 6)) * smooth(0, 0.3, t);
      const far = (edgeY - dir) + (((dir > 0 ? M.bottom : M.top) - Tp) - (edgeY - dir)) * y;
      const hy = Math.max(Math.abs(far - near) / 2, 0.5), cy = (near + far) / 2;
      const hx = Math.max((thx * 0.6 + (M.width / 2 - thx * 0.6) * y) , 1);
      const bx = tcx + (mcx - tcx) * smooth(0, 1, t);
      const rr = Math.min(rM * (1 + 0.8 * b), hx, hy);
      const k = Math.max(26 * b * smooth(0, 90, dir * (far - edgeY)), 0.05);
      const rim = 0.8;
      for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
        const d1 = sdBox(xx + 0.5, yy + 0.5, tcx, tcy, thx, thy, rT);
        const d2 = sdBox(xx + 0.5, yy + 0.5, bx, cy, hx, hy, rr);
        const o = (yy * W + xx) * 4;
        // outside both real bodies, inside the blend: the neck. (the first test keeps the work to where something can be)
        if (d1 <= 0 || d2 <= 0 || d1 > k + 2 || d2 > k + 2) { px[o + 3] = 0; continue; }
        const u = smin(d1, d2, k);
        if (u > rim) { px[o + 3] = 0; continue; }
        const inside = Math.min(1, Math.max(0, 0.5 - u));
        const edge = Math.max(0, 1 - Math.abs(u + 0.4) / 1.2);    // a thin lit rim along the surface, as the kit's glass has
        const a = Math.max(inside, 0) * (ca / 255);
        px[o] = cr + (255 - cr) * edge * 0.5; px[o + 1] = cg + (255 - cg) * edge * 0.5; px[o + 2] = cb + (255 - cb) * edge * 0.5;
        px[o + 3] = Math.round(255 * Math.min(1, a + edge * 0.35 * (inside > 0 ? 1 : 0.6)));
      }
      cx2.putImageData(img, 0, 0);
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
