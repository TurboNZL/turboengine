/**
 * Liquid Glass: the "neck". When a menu opens from a button, a strand of glass joins the two and thins out as the menu settles, like the kit's dropdown
 * (github.com/bilalgursen/liquid-glass). The kit does it as a metaball in its WebGL engine, which needs a snapshot of the page behind every shape; that cost
 * is what made the earlier Water glass port lag. This is the cheap version: one SVG path, drawn for about 0.4 s per opening, no page snapshot. It is an option
 * (`neck` in the appearance) because it is only an approximation of the real thing.
 */
import { DESIGN_HEIGHT, clamp, getGlassEngine, rgbCss, surfaceColorOf, type GlassView, type Rgb } from './olt/glass/engine.ts';
import { drawAround, drawDom } from './olt/glass/dom-snapshot.ts';

let watcher: MutationObserver | null = null;
const DURATION = 1150;
/** The kit's WebGL neck (glNeck) works, but the bridge it draws between two separate real elements 8 px apart is only a thin lit rim, so it does not read as connected: the filled version is used. */
const USE_KIT_NECK = false;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function trigger(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');
}

type NeckSetup = { trig: HTMLElement; bodyEl: HTMLElement; T: DOMRect; TB: DOMRect; M: DOMRect; dir: number };
const setups = new WeakMap<HTMLElement, NeckSetup>();
let lastSetup: NeckSetup | null = null;
let current: { cv: HTMLCanvasElement; stop: () => void; menu: HTMLElement; mode: 'open' | 'close' } | null = null;

/** The menu's visible box right now: the opening and closing animations clip it with an inset(), which getBoundingClientRect does not see. */
function visibleRect(menu: HTMLElement, M: DOMRect): { l: number; t: number; r: number; b: number } {
  const cp = getComputedStyle(menu).clipPath;
  const m = /inset\(([^)]*)\)/.exec(cp);
  const out = { l: M.left, t: M.top, r: M.right, b: M.bottom };
  if (!m) return out;
  const parts = m[1].split('round')[0].trim().split(/\s+/);
  const num = (v: string | undefined, whole: number) => !v ? 0 : v.endsWith('%') ? parseFloat(v) / 100 * whole : parseFloat(v) || 0;
  const [a, b, c, d] = [parts[0], parts[1] ?? parts[0], parts[2] ?? parts[0], parts[3] ?? parts[1] ?? parts[0]];
  out.t += num(a, M.height); out.r -= num(b, M.width); out.b -= num(c, M.height); out.l += num(d, M.width);
  return out;
}

function neck(menu: HTMLElement) {
  if (menu.hasAttribute('data-glass-popup')) return; // the kit's popup draws its own neck
  // a closing copy of a menu that was just open (the app keeps a leaving menu mounted): melt back
  if (menu.hasAttribute('data-leaving')) { if (lastSetup && !matchMedia('(prefers-reduced-motion: reduce)').matches) run(menu, lastSetup, 'close'); return; }
  const trig = trigger();
  if (!trig || trig.contains(menu) || menu.contains(trig)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // a button inside the dock or tab bar is invisible: the neck comes out of the bar itself, but never wider than the button
  const bodyEl: HTMLElement = (trig.closest('.bt-tabbar, .bt-dock') as HTMLElement | null) ?? trig;
  const T = bodyEl.getBoundingClientRect(), TB = trig.getBoundingClientRect();
  requestAnimationFrame(() => {
    if (!menu.isConnected) return;
    // where the menu will END UP: the opening animation slides it over its button, so its live box says nothing about which side it opens on
    const op = menu.offsetParent as HTMLElement | null; const OR = op ? op.getBoundingClientRect() : null;
    const M = new DOMRect((OR ? OR.left + op!.clientLeft - op!.scrollLeft : 0) + menu.offsetLeft, (OR ? OR.top + op!.clientTop - op!.scrollTop : 0) + menu.offsetTop, menu.offsetWidth, menu.offsetHeight);
    // only a menu that opens below or above its button gets a neck (a flyout beside a row does not)
    const below = M.top >= T.bottom - 1, above = M.bottom <= T.top + 1;
    if (!below && !above) return;
    const gap = below ? M.top - T.bottom : T.top - M.bottom;
    if (gap > 80) return;
    const setup: NeckSetup = { trig, bodyEl, T, TB, M, dir: below ? 1 : -1 };
    setups.set(menu, setup); lastSetup = setup;
    run(menu, setup, 'open');
  });
}

/** The neck is one smooth union (a metaball) of the button and the panel: the union's surface is evaluated on a small canvas and painted only where it lies
 *  outside both real elements, so the glass flows out of the button into the panel's own rounded corner instead of crossing the gap as a separate bar. Its colour
 *  runs from the button's glass to the menu's by how near each is. Opening runs it forward; closing runs it back over the panel's live outline, so it melts into
 *  the button again. A run is never restarted by the same menu and mode twice, and a new menu replaces the old run (a quick re-click replays it). */
function run(menu: HTMLElement, S: NeckSetup, mode: 'open' | 'close') {
  if (current && current.menu === menu && current.mode === mode) return;
  current?.stop();
  const { bodyEl, trig, T, TB, M, dir } = S;
  // a button in the dock or tab bar melts as itself (the bar around it is not part of the neck)
  const A = bodyEl === trig ? T : TB;
  const pad = 48;
  const L = Math.floor(Math.min(A.left, M.left) - pad), Tp = Math.floor(Math.min(A.top, M.top) - pad);
  const R = Math.ceil(Math.max(A.right, M.right) + pad), B = Math.ceil(Math.max(A.bottom, M.bottom) + pad);
  const W = R - L, H = B - Tp;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = `position:fixed;left:${L}px;top:${Tp}px;width:${W}px;height:${H}px;pointer-events:none;z-index:9`;
  const cx2 = cv.getContext('2d'); if (!cx2) return;
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  const rgba = (el: Element, fallback: string) => {
    const c = getComputedStyle(el).backgroundColor;
    probe.clearRect(0, 0, 1, 1); probe.fillStyle = c === 'rgba(0, 0, 0, 0)' ? fallback : c; probe.fillRect(0, 0, 1, 1);
    return [...probe.getImageData(0, 0, 1, 1).data];
  };
  const mc = rgba(menu, 'rgb(120 120 130 / 0.5)');
  let tc = rgba(trig, 'rgba(0,0,0,0)'); if (tc[3] < 40) tc = rgba(bodyEl, 'rgb(120 120 130 / 0.5)'); if (tc[3] < 40) tc = mc;
  const radius = (el: Element, fallback: number) => Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || fallback, 9999);
  const rA = Math.min(radius(trig, 12), A.height / 2, A.width / 2), rM = Math.min(radius(menu, 24), M.height / 2, M.width / 2);
  const acx = A.left + A.width / 2 - L, acy = A.top + A.height / 2 - Tp, ahx = A.width / 2, ahy = A.height / 2;
  const sdBox = (px: number, py: number, cx: number, cy: number, hx: number, hy: number, r: number) => {
    const qx = Math.abs(px - cx) - hx + r, qy = Math.abs(py - cy) - hy + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  };
  const smin = (a: number, b: number, k: number) => { if (k <= 0.05) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
  const img = cx2.createImageData(W, H); const px = img.data;
  document.body.appendChild(cv);
  // the button is not a static shape either: it pulls toward the panel and settles, so the two bodies read as one stretching piece of glass
  if (bodyEl === trig && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const dx = (M.left + M.width / 2) - (T.left + T.width / 2), dy = (M.top + M.height / 2) - (T.top + T.height / 2);
    const n = Math.hypot(dx, dy) || 1, ux = Math.abs(dx) / n, uy = Math.abs(dy) / n;
    const origin = `${dx > 0 ? '0%' : dx < 0 ? '100%' : '50%'} ${dy > 0 ? '0%' : dy < 0 ? '100%' : '50%'}`;
    const sx = 1 + 0.1 * ux, sy = 1 + 0.1 * uy;
    trig.animate([{ transform: 'none' }, { transform: `scale(${sx}, ${sy})`, offset: 0.35 }, { transform: `scale(${1 - 0.03 * ux}, ${1 - 0.03 * uy})`, offset: 0.7 }, { transform: 'none' }], { duration: mode === 'open' ? 720 : 360, easing: 'ease-out' });
    trig.style.transformOrigin = origin;
  }
  const t0 = performance.now();
  const dur = mode === 'open' ? 950 : 460;
  const smooth = (a: number, b: number, v: number) => { const x = Math.min(1, Math.max(0, (v - a) / (b - a))); return x * x * (3 - 2 * x); };
  const K = 64;
  let stopped = false;
  const stop = () => { stopped = true; cv.remove(); if (current && current.cv === cv) current = null; };
  current = { cv, stop, menu, mode };
  const frame = (now: number) => {
    if (stopped) return;
    const e = Math.min(1, (now - t0) / dur);
    if (e >= 1 || !menu.isConnected || (mode === 'open' && menu.hasAttribute('data-leaving'))) { stop(); return; }
    const t = mode === 'open' ? e : 1 - e;
    // how strongly the two are one body: full while the panel comes out, letting go over the rest of the opening (and the reverse when closing)
    const k = K * (1 - smooth(0.2, 1, t)) + 0.05;
    if (mode === 'close') cv.style.opacity = String(1 - smooth(0.82, 1, e));
    const V = visibleRect(menu, menu.getBoundingClientRect());
    const vl = V.l - L, vr = V.r - L, vt = V.t - Tp, vb = V.b - Tp;
    const vcx = (vl + vr) / 2, vcy = (vt + vb) / 2, vhx = Math.max((vr - vl) / 2, 0.5), vhy = Math.max((vb - vt) / 2, 0.5);
    const vR = Math.min(rM, vhx, vhy);
    const rim = 0.8;
    const hl = t < 0.5 ? 0.0 + t * 2 : 1;   // where the light is along the neck, 0 = button, 1 = panel
    for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
      const o = (yy * W + xx) * 4;
      const d1 = sdBox(xx + 0.5, yy + 0.5, acx, acy, ahx, ahy, rA);
      if (d1 <= 0 || d1 > k + 2 || xx + 0.5 < acx - ahx || xx + 0.5 > acx + ahx) { px[o + 3] = 0; continue; }   // never wider than the button
      const d3 = sdBox(xx + 0.5, yy + 0.5, vcx, vcy, vhx, vhy, vR);
      if (d3 <= 0 || d3 > k + 2) { px[o + 3] = 0; continue; }
      const u = smin(d1, d3, k);
      if (u > rim) { px[o + 3] = 0; continue; }
      const inside = Math.min(1, Math.max(0, 0.5 - u));
      const w = d1 / (d1 + d3);                               // 0 at the button, 1 at the panel: the colour and the light flow from one to the other
      const lit = 0.16 + 0.9 * Math.exp(-Math.pow((w - hl) / 0.22, 2));   // a highlight travels along the rim from the button into the panel as it opens (and back when it closes)
      const edge = Math.max(0, 1 - Math.abs(u + 0.4) / 1.2) * lit;
      const wc = smooth(0.4, 1, w);                           // the button's own colour holds for most of the way, then gives over to the panel's glass
      const cr = tc[0] + (mc[0] - tc[0]) * wc, cg = tc[1] + (mc[1] - tc[1]) * wc, cb = tc[2] + (mc[2] - tc[2]) * wc, ca = tc[3] + (mc[3] - tc[3]) * wc;
      const a = inside * Math.max(ca / 255, 0.62);              // the button is solid, the panel is see-through: the neck thins out between them but never vanishes
      px[o] = cr + (255 - cr) * edge * 0.6; px[o + 1] = cg + (255 - cg) * edge * 0.6; px[o + 2] = cb + (255 - cb) * edge * 0.6;
      px[o + 3] = Math.round(255 * Math.min(1, a + edge * 0.35 * (inside > 0 ? 1 : 0.6)));
    }
    cx2.putImageData(img, 0, 0);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

const smoothstep = (a: number, b: number, v: number) => { const x = Math.min(1, Math.max(0, (v - a) / (b - a))); return x * x * (3 - 2 * x); };
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The kit's own neck: its WebGL engine draws the button as the glass body and the panel as a "blob" melted into it (a smooth union with a softness that
 * falls off as the two let go), refracting a snapshot of the page behind. The timeline below is the kit's (glass-popup.tsx: the panel's near edge crosses the gap
 * first, the bridge spans the control and gathers into a neck, the softness follows how far the panel has come out). Returns false when WebGL2 is unavailable.
 */
function glNeck(trigEl: HTMLElement, menu: HTMLElement, T: DOMRect, M: DOMRect, dir: number, B: DOMRect): boolean {
  const engine = getGlassEngine();
  if (!engine) return false;
  const pad = 40;
  const L = Math.floor(Math.min(T.left, M.left) - pad), Tp = Math.floor(Math.min(T.top, M.top) - pad);
  const W = Math.ceil(Math.max(T.right, M.right) + pad) - L, H = Math.ceil(Math.max(T.bottom, M.bottom) + pad) - Tp;
  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true'); host.setAttribute('data-glass-skip', '');
  host.style.cssText = `position:fixed;left:${L}px;top:${Tp}px;width:${W}px;height:${H}px;pointer-events:none;z-index:9`;
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;max-width:none;pointer-events:none';
  const ctx = canvas.getContext('2d'); if (!ctx) return false;
  // only the bridge is shown: the button and the panel are the real elements, so the glass is clipped to the strip between them (plus a little overlap for the fillets)
  const over = trigEl === (document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]') as HTMLElement | null) ? 22 : 8, topEdge = dir > 0 ? T.bottom - Tp - over : M.bottom - Tp - 22, botEdge = dir > 0 ? M.top - Tp + 22 : T.top - Tp + over;
  // the bridge shows only over the button's own width (the dock or bar behind an invisible button is much wider), with soft edges instead of a hard clip
  const bl = Math.max(0, Math.min(B.left, T.right) - L - 12), br = Math.min(W, Math.max(B.right, T.left) - L + 12);
  const edge = (from: number, to: number, size: number, dirn: string) => `linear-gradient(to ${dirn}, transparent ${from}px, #000 ${Math.min(from + size, (from + to) / 2)}px, #000 ${Math.max(to - size, (from + to) / 2)}px, transparent ${to}px)`;
  const mk = `${edge(Math.max(0, topEdge), Math.min(H, botEdge), 5, 'bottom')}, ${edge(bl, br, 14, 'right')}`;
  host.style.cssText += `;-webkit-mask-image:${mk};mask-image:${mk};-webkit-mask-composite:source-in;mask-composite:intersect`;
  host.appendChild(canvas); document.body.appendChild(host);

  const dark = document.documentElement.dataset.mode !== 'light';
  const cs = getComputedStyle(menu);
  const radiusOf = (el: Element, fb: number, w: number, h: number) => Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || fb, w / 2, h / 2);
  const rT = radiusOf(trigEl, 12, T.width, T.height), rM = radiusOf(menu, 24, M.width, M.height);
  const surface: Rgb = (() => { const s = engine.resolveColor(surfaceColorOf(document.body)); return [s[0], s[1], s[2]] as Rgb; })();
  const glass: Rgb = (() => { const c = engine.resolveColor(cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? (dark ? '#282828' : '#ffffff') : cs.backgroundColor); return [c[0], c[1], c[2]] as Rgb; })();
  const glassAlpha = clamp(engine.resolveColor(cs.backgroundColor)[3] || 0.7);
  const tcx = T.left + T.width / 2 - L, tcy = T.top + T.height / 2 - Tp, thx = T.width / 2, thy = T.height / 2;
  const mcx = M.left + M.width / 2 - L;
  const edgeY = (dir > 0 ? T.bottom : T.top) - Tp;
  const nearTarget = (dir > 0 ? M.top : M.bottom) - Tp, farTarget = (dir > 0 ? M.bottom : M.top) - Tp;
  const small = 1 - smoothstep(2, 2.4, B.width / B.height);
  let t = 0;
  let line: { left: number; top: number } | null = null; void line;

  const view: GlassView = {
    canvas, ctx, dirty: true, visible: true, button: false, pull: false, grow: 1,
    step: (dt) => {
      t = Math.min(1, t + (dt * 1000) / DURATION);
      view.dirty = true;
      if (t >= 1 || !menu.isConnected || menu.hasAttribute('data-leaving')) { done(); return false; }
      return true;
    },
    lens: () => {
      const unit = T.height / DESIGN_HEIGHT;
      const y = smoothstep(0, 0.4, t), b = 1 - smoothstep(0.3, 1, t);
      const near = lerpN(edgeY - dir * 6, nearTarget - dir * (4 + 12 * b), smoothstep(0, 0.2, t));
      const far = lerpN(edgeY - dir, farTarget, y);
      const bhx = lerpN(Math.min(B.width, T.width) * 0.3, M.width / 2, y), bhy = Math.max(Math.abs(far - near) / 2, 0.5);
      const k = Math.max(lerpN(38, 20, small) * b * smoothstep(0, 90, dir * (far - edgeY)), 0.05);
      const mx = lerpN(tcx, mcx, smoothstep(0, 1, t));
      const bevel = DESIGN_HEIGHT * 0.42;
      return {
        left: 0, top: 0, width: W, height: H, unit, cx: tcx, cy: tcy, hx: thx, hy: thy, radius: rT, bodyX: 0,
        bevel: Math.min(bevel, (rT / unit) * 1.2), band: bevel * 0.35 * 0.7,
        shadow: 0.1, shadowSoftness: 20, shadowOffset: 11, strength: 1,
        tune: { bendCurve: 12, bendDepth: 0.7, saturation: 1.5, frostEdge: 1 },
        color: glass, surface, edgeClear: 0.2, cursorLight: false, pointerLight: false,
        blob: {
          x: mx - tcx, y: (near + far) / 2 - tcy, hx: bhx, hy: bhy, r: Math.min(lerpN(rM, rM * 1.8, b), bhx, bhy), k,
          neck: { x: B.left + B.width / 2 - L - tcx, w: Math.max(Math.min(B.width, T.width) * lerpN(0.2, 0.6, clamp(b)), small * T.height * lerpN(0.6, 1.1, clamp(b))) },
          fade: { amount: 0.5 * small, reach: 0.6 },
          material: { frost: glassAlpha, blur: 1, bendCurve: 12, bendDepth: 0.7, borderAlpha: 0.45, borderWidth: 0.95, color: glass, saturation: 1.5 },
        },
        border: [1, 1, 1] as Rgb, borderAlpha: 0.45, borderWidth: 0.95,
        reflection: {
          height: T.height, live: false,
          paint: (around: Parameters<typeof drawAround>[0], reach: number) => {
            drawAround(around, document.body, { left: L, top: Tp, width: W, height: H }, reach, { skip: (el: Element) => el === host || el.hasAttribute('data-glass-skip'), onStale: () => { view.dirty = true; engine.wake(); } });
          },
        },
        refraction: {
          paint: (bctx: CanvasRenderingContext2D) => {
            bctx.fillStyle = rgbCss(surface); bctx.fillRect(0, 0, W, H);
            drawDom(bctx, document.body, {
              origin: { left: L, top: Tp }, region: { left: L, top: Tp, right: L + W, bottom: Tp + H }, pinnedIn: { left: L, top: Tp, right: L + W, bottom: Tp + H },
              skip: (el: Element) => el === host || el.hasAttribute('data-glass-skip'), onStale: () => { view.dirty = true; engine.wake(); },
              found: { pinned: [], touched: false, loose: false },
            });
            return true;
          },
          refract: 44, magnify: 0, dispersion: 0, blurCenter: 0.35, blurEdge: 2.2, frost: dark ? 0.62 : 0.7, blur: 3, blurMix: 1, radial: 0.065,
        },
        screenX: T.left + T.width / 2, screenY: T.top + T.height / 2, scale: 1,
      } as unknown as ReturnType<GlassView['lens']>;
    },
    lost: () => done(),
  };
  let ended = false;
  function done() { if (ended) return; ended = true; engine!.remove(view); host.remove(); }
  engine.add(view); engine.wake();
  return true;
}

export function syncGlassNeck(enabled: boolean) {
  if (typeof document === 'undefined') return;
  if (enabled && !watcher) {
    watcher = new MutationObserver((list) => {
      for (const r of list) {
        if (r.type === 'attributes') {
          const m = r.target as HTMLElement;
          if (!m.classList.contains('bt-menu')) continue;
          const S = setups.get(m);
          if (m.hasAttribute('data-leaving')) { if (S) run(m, S, 'close'); }
          else if (r.oldValue !== null) { if (S) run(m, S, 'open'); else neck(m); }
          continue;
        }
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          (n.matches('.bt-menu') ? [n] : [...n.querySelectorAll<HTMLElement>('.bt-menu')]).forEach(neck);
        });
      }
    });
    watcher.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-leaving'], attributeOldValue: true });
  } else if (!enabled && watcher) { watcher.disconnect(); watcher = null; }
}
