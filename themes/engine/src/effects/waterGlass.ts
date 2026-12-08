/**
 * Water glass: the WebGL2 glass of github.com/bilalgursen/liquid-glass (MIT), bound to this engine's hook classes with no framework.
 *
 * `olt/engine.ts` (the shared WebGL2 context, the GLSL lens, springs, light) and `olt/dom-snapshot.ts` (paints the page behind the glass into a
 * texture) are that project's files, copied verbatim. This file is the part its React `GlassLayer` does: it gives every glass panel a canvas
 * as its first child, tells the engine the panel's shape and optics each frame, and paints the page behind it. Panels only (side bar, top bar,
 * player, tab bar, menus, windows): they do not swell under the pointer, as the project's own cards do not.
 *
 * It runs only for `data-glass="water"`. Without WebGL2 (or a failed context) the host keeps its CSS look.
 */
import { DESIGN_HEIGHT, clamp, getGlassEngine, lerp, rgbCss, surfaceColorOf, type GlassView, type Rgb } from './olt/engine.ts';
import { drawAround, drawDom } from './olt/dom-snapshot.ts';

/** The surfaces that become glass. */
export const WATER_TARGETS = '.bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window';

/** The look of a panel: the project's card glass (a radial bend close to the edge, a frost over the bent picture, a tint cover, no colour split). */
const OPTICS = {
  bendMode: 'radial' as const,
  borderColor: '#000000', borderAlpha: 0, borderWidth: 0.95,
  outlineColor: '#000000', outlineAlpha: 0, outlineWidth: 0.1,
  frostMix: 1, frostEdge: 1, saturation: 1.5, refraction: 1, bendDepth: 0.7, bendCurve: 12, dispersion: 0, magnify: 0, light: 0, cursorLight: false,
};
const DARK = { tintColor: '#282828', tint: 0.62, borderColor: '#ffffff', borderAlpha: 0.45, outlineColor: '#000000', outlineAlpha: 0.17 };
const TINT = 0.7;
const BLUR = 3;

const attached = new Map<HTMLElement, () => void>();
let observer: MutationObserver | null = null;
let queued = false;
let on = false;

const isDark = () => document.documentElement.dataset.mode === 'dark';

function attach(host: HTMLElement): () => void {
  const engine = getGlassEngine();
  if (!engine) return () => {};
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0';
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const cs = getComputedStyle(host);
  if (cs.position === 'static') host.style.position = 'relative';
  host.style.isolation = 'isolate';
  host.dataset.glassHost = '';
  host.prepend(canvas);

  let w = 0, h = 0, corner: number | null = null, corners: [number, number, number, number] | null = null;
  let surface: Rgb = [1, 1, 1], color: Rgb = [1, 1, 1], dark = false, ready = false;

  const view: GlassView = {
    canvas, ctx, dirty: true, visible: false, button: false, pull: false, grow: 1,
    step: () => false,
    lens: (refresh) => {
      if (refresh) {
        w = host.offsetWidth; h = host.offsetHeight;
        const style = getComputedStyle(host);
        const pxOf = (r: string) => (r.endsWith('%') ? (Math.min(w, h) * parseFloat(r)) / 100 : parseFloat(r) || 0);
        const px = pxOf(style.borderTopLeftRadius);
        corner = px >= Math.min(w, h) / 2 - 0.5 ? null : px;
        const four: [number, number, number, number] = [px, pxOf(style.borderTopRightRadius), pxOf(style.borderBottomRightRadius), pxOf(style.borderBottomLeftRadius)];
        corners = corner !== null && four.some((r) => Math.abs(r - px) > 0.01) ? four : null;
        const s = engine.resolveColor(surfaceColorOf(host.parentElement));
        surface = [s[0], s[1], s[2]];
        dark = isDark();
        const t = engine.resolveColor(dark ? DARK.tintColor : '#ffffff');
        color = [t[0], t[1], t[2]];
        host.dataset.glassTone = dark ? 'dark' : 'light';
      }
      if (w < 2 || h < 2) return null;
      const sh = h;
      const unit = sh / DESIGN_HEIGHT;
      const bevel = DESIGN_HEIGHT * 0.42;
      const radius = corner === null ? 999 : corner;
      const padX = 24, padTop = 12, padBottom = Math.round(sh * 0.4) + 12;
      const rect = host.getBoundingClientRect();
      const o = OPTICS;
      const line = dark ? { ...o, ...DARK } : o;
      const bc = line.borderAlpha > 0 ? engine.resolveColor(line.borderColor) : null;
      const oc = line.outlineAlpha > 0 ? engine.resolveColor(line.outlineColor) : null;
      const back = (el: Element) => el === host || el.hasAttribute('data-glass-skip');
      return {
        left: -padX - host.clientLeft, top: -padTop - host.clientTop,
        width: w + 2 * padX, height: h + padTop + padBottom,
        unit, cx: padX + w / 2, cy: padTop + h / 2, hx: w / 2, hy: h / 2,
        radius, corners: corners ?? undefined, bodyX: 0,
        bevel: corner === null ? bevel : Math.min(bevel, (radius / unit) * 1.2),
        band: corner === null ? undefined : bevel * 0.35 * o.bendDepth,
        shadow: 0.1, shadowSoftness: 34 * 0.6, shadowOffset: 22 * 0.5, strength: 1,
        tune: { bendCurve: o.bendCurve, bendDepth: o.bendDepth, saturation: o.saturation, frostEdge: o.frostEdge },
        color,
        border: bc ? [bc[0], bc[1], bc[2]] as Rgb : undefined,
        borderAlpha: bc ? clamp(line.borderAlpha * bc[3]) : 1,
        borderWidth: o.borderWidth,
        outline: oc ? { color: [oc[0], oc[1], oc[2]] as Rgb, alpha: clamp(line.outlineAlpha * oc[3]), width: o.outlineWidth } : undefined,
        surface, edgeClear: 0.2, cursorLight: false, pointerLight: true,
        reflection: {
          height: sh, live: false,
          paint: (around, reach) => {
            const r = host.getBoundingClientRect();
            const box = { left: r.left + (r.width - w) / 2 - padX, top: r.top + (r.height - h) / 2 - padTop, width: w + 2 * padX, height: h + padTop + padBottom };
            drawAround(around, document.body, box, reach, { skip: back, onStale: () => { view.dirty = true; engine.wake(); } });
          },
        },
        refraction: {
          paint: (b) => {
            b.translate(padX, padTop);
            b.fillStyle = rgbCss(surface);
            b.fillRect(-padX, -padTop, w + 2 * padX, h + padTop + padBottom);
            const r = host.getBoundingClientRect();
            const lx = r.left + (r.width - w) / 2, ly = r.top + (r.height - h) / 2;
            drawDom(b, document.body, {
              origin: { left: lx, top: ly },
              region: { left: lx - padX, top: ly - padTop, right: lx + w + padX, bottom: ly + h + padBottom },
              pinnedIn: { left: lx - padX, top: ly - padTop, right: lx + w + padX, bottom: ly + h + padBottom },
              skip: back,
              onStale: () => { view.dirty = true; engine.wake(); },
              found: { pinned: [], touched: false, loose: false },
            });
            return true;
          },
          refract: 44 * o.refraction, magnify: 0, dispersion: 0, blurCenter: 0.35, blurEdge: 2.2,
          frost: clamp(dark ? DARK.tint : TINT), blur: BLUR, blurMix: o.frostMix, radial: 0.065 * o.refraction,
        },
        screenX: rect.left + rect.width / 2, screenY: rect.top + rect.height / 2, scale: 1,
      } as ReturnType<GlassView['lens']>;
    },
    drawn: () => { if (!ready) { ready = true; host.dataset.glassReady = ''; } },
    lost: () => { delete host.dataset.glassReady; },
  };

  const dirty = () => { view.dirty = true; engine.wake(); };
  const io = new IntersectionObserver(([e]) => { view.visible = e.isIntersecting; dirty(); });
  io.observe(host);
  const ro = new ResizeObserver(dirty);
  ro.observe(host);
  let scrollQueued = false;
  const onScroll = () => { if (scrollQueued) return; scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; view.repaint = true; engine.wake(); }); };
  addEventListener('scroll', onScroll, { passive: true, capture: true });
  engine.add(view);

  return () => {
    engine.remove(view);
    io.disconnect(); ro.disconnect();
    removeEventListener('scroll', onScroll, { capture: true } as EventListenerOptions);
    canvas.remove();
    delete host.dataset.glassReady; delete host.dataset.glassHost; delete host.dataset.glassTone;
    host.style.isolation = '';
  };
}

function scan() {
  queued = false;
  if (!on) return;
  const found = new Set(document.querySelectorAll<HTMLElement>(WATER_TARGETS));
  for (const el of found) if (!attached.has(el)) attached.set(el, attach(el));
  for (const [el, off] of [...attached]) if (!el.isConnected || !found.has(el)) { off(); attached.delete(el); }
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(scan); } };

/** Turns the water glass on or off with the glass setting. Safe to call on every change. */
export function syncWaterGlass(next: boolean) {
  if (typeof document === 'undefined') return;
  if (next === on) { if (on) queue(); return; }
  on = next;
  if (on) {
    observer = new MutationObserver(queue);
    observer.observe(document.body, { childList: true, subtree: true });
    queue();
  } else {
    observer?.disconnect(); observer = null;
    for (const off of attached.values()) off();
    attached.clear();
  }
}
