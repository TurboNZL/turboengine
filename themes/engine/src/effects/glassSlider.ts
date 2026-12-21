import { getGlassRuntime, type GlassViewHandle, type GlassViewSpec } from './olt/slider/runtime.ts';
import { PRESS, pressedLens, sliderOptics, stepSpring, saturate, type Spring } from './olt/slider/physics.ts';
import { drawTrack } from './olt/slider/draw.ts';

/**
 * The glass slider of the liquid-glass kit (github.com/bilalgursen/liquid-glass, MIT; see olt/slider/LICENSE), run on every `.bt-range` in Liquid Glass "Real".
 * The renderer, the physics and the drawing are the kit's own files, unchanged except for how they find the theme. This file is the only part written here:
 * it replaces the React component (RangeSlider.tsx) with the same behaviour on a plain input. The input stays the real control (keyboard, forms, the
 * value the app reads); a canvas laid over it draws the track and the glass, the pointer drag is the kit's relative drag, and the native handle is hidden.
 */
const TRACK = 32;
// the kit's thumb (245x120 held, 132x68 at rest) is drawn at 0.6 here: in an app bar next to text it read far too big
const K = 0.6;
// the bar is drawn at this share of the kit's height so the handle clearly stands taller than it (the unit, and so the handle, keep their size)
const BAR = 0.5;
const LENS = { w: 245 * K, h: 120 * K };
const REST = { w: 132 * K, h: 68 * K };
const PRESS_LEAD = 22;
// the kit's optics are in px for its full-size handle; scaled with the handle, so the bevel (the band that bends the track's colour sideways) keeps its proportion
// of the lens instead of covering all of it (which made the colour reach the top and bottom edges)
const OPT = { ...sliderOptics, refraction: sliderOptics.refraction * K, restRefraction: sliderOptics.restRefraction * K, bevelWidth: sliderOptics.bevelWidth * K, cornerRadius: sliderOptics.cornerRadius * K, blurEdge: sliderOptics.blurEdge * K, frostBlur: sliderOptics.frostBlur * K, shadowSoftness: sliderOptics.shadowSoftness * K, shadowOffset: sliderOptics.shadowOffset * K };
/** the handle's centre never leaves the track by more than its resting half width, and keeps a straight relation to the value: the same travel a native slider has */
const REST_HALF = REST.w / 2;
const MARGIN = { x: 80, top: 80, bottom: 220 };
const MOTION = { stretch: 3, smoothing: 30 };
const SELECTOR = 'input.bt-range:not(.bt-range-v)';

type Inst = { dispose: () => void };
const insts = new Map<HTMLInputElement, Inst>();
let watcher: MutationObserver | null = null;
let on = false;

const nativeSetter = () => Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;

/** A colour token (read off the input, where `.bt-range` defines it) as a string the canvas understands. */
function colour(host: Element, token: string, fallback: string): string {
  const raw = getComputedStyle(host).getPropertyValue(token).trim();
  if (!raw) return fallback;
  const probe = document.createElement('span');
  probe.style.cssText = `display:none;color:${fallback}`;
  probe.style.color = raw;
  (host.parentElement ?? document.body).appendChild(probe);
  const c = getComputedStyle(probe).color;
  probe.remove();
  return c || fallback;
}

function hexOf(css: string, fallback: string): string {
  const m = css.match(/\d+(\.\d+)?/g);
  if (!m || m.length < 3) return fallback;
  return '#' + m.slice(0, 3).map((n) => Math.round(Number(n)).toString(16).padStart(2, '0')).join('');
}

function attach(input: HTMLInputElement) {
  if (insts.has(input) || !input.parentElement || input.disabled) return;
  const parent = input.parentElement;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'bt-glass-canvas';
  canvas.style.cssText = 'position:absolute;pointer-events:none;z-index:2';
  if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
  input.after(canvas);

  const g = { areaW: 0, unit: 1 };
  const trackH = () => parseFloat(getComputedStyle(input).getPropertyValue('--rng-h')) || 12;
  const layout = () => {
    g.unit = trackH() / TRACK;
    g.areaW = input.offsetWidth;
    const u = g.unit;
    canvas.style.left = `${input.offsetLeft - MARGIN.x * u}px`;
    canvas.style.top = `${input.offsetTop + input.offsetHeight / 2 - MARGIN.top * u}px`;
    canvas.style.width = `${g.areaW + MARGIN.x * 2 * u}px`;
    canvas.style.height = `${(MARGIN.top + MARGIN.bottom) * u}px`;
  };
  layout();

  const bounds = () => ({ min: Number(input.min || 0), max: Number(input.max || 100), step: Number(input.step || 1) });
  const fractionOf = () => { const { min, max } = bounds(); return max > min ? saturate((Number(input.value) - min) / (max - min)) : 0; };
  const sim = { value: { x: fractionOf(), v: 0 } as Spring, press: { x: 0, v: 0 } as Spring, stretch: 0, pressed: false };
  let drag: { id: number; startX: number; startFraction: number; before: string; moved: boolean } | null = null;
  let handle: GlassViewHandle | null = null;
  let dead = false;
  const length = () => Math.max(g.areaW / g.unit, 1);

  const glassCenter = () => {
    const lens = pressedLens(sim.press.x, REST, LENS, 1, OPT);
    const pc = saturate(sim.press.x);
    const len = length();
    return { lens, x: REST_HALF + sim.value.x * (len - 2 * REST_HALF) - PRESS_LEAD * pc * 0 };
  };

  const send = (v: string, fire: 'input' | 'change') => {
    if (v !== input.value) { const set = nativeSetter(); set ? set.call(input, v) : (input.value = v); input.dispatchEvent(new Event('input', { bubbles: true })); }
    if (fire === 'change') input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const setFraction = (f: number) => {
    const { min, max, step } = bounds();
    const raw = min + saturate(f) * (max - min);
    const snapped = Math.min(max, Math.max(min, Math.round((raw - min) / step) * step + min));
    send(String(Number(snapped.toFixed(6))), 'input');
  };
  const localX = (e: PointerEvent) => e.clientX - input.getBoundingClientRect().left;

  const down = (e: PointerEvent) => {
    if (e.button !== 0 || drag) return;
    input.setPointerCapture(e.pointerId);
    input.focus({ preventScroll: true });
    sim.pressed = true;
    const x = localX(e);
    const { lens, x: gx } = glassCenter();
    let start = fractionOf();
    if (Math.abs(x / g.unit - gx) > lens.hx + 8) { start = saturate((x / g.unit - REST_HALF) / Math.max(1, length() - 2 * REST_HALF)); setFraction(start); }
    drag = { id: e.pointerId, startX: x, startFraction: start, before: input.value, moved: false };
    handle?.invalidate();
    e.preventDefault();
  };
  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = localX(e) - drag.startX;
    if (Math.abs(dx) > 3) drag.moved = true;
    setFraction(drag.startFraction + dx / Math.max(1, g.areaW - 2 * REST_HALF * g.unit));
  };
  const up = (e: PointerEvent) => {
    if (drag && e.pointerId !== drag.id) return;
    if (drag && e.type === 'pointercancel' && !drag.moved) send(drag.before, 'input');
    const had = drag; drag = null; sim.pressed = false;
    if (had) send(input.value, 'change');
    handle?.invalidate();
  };
  const changed = () => handle?.invalidate();
  input.addEventListener('pointerdown', down);
  input.addEventListener('pointermove', move);
  input.addEventListener('pointerup', up);
  input.addEventListener('pointercancel', up);
  input.addEventListener('input', changed);
  // after a gesture that scrolled the page, a tab switch or a restored page, draw again (a swipe that started on a slider and left it must not leave a blank track)
  const redraw = () => { layout(); handle?.invalidate(); };
  document.addEventListener('visibilitychange', redraw);
  window.addEventListener('pageshow', redraw);
  window.addEventListener('pointerup', redraw, true);
  window.addEventListener('pointercancel', redraw, true);
  input.style.touchAction = 'pan-y'; // a vertical swipe scrolls the page; a sideways one is the slider's
  const ro = new ResizeObserver(() => { layout(); handle?.invalidate(); });
  ro.observe(input); ro.observe(parent);
  // the value can change from OUTSIDE the slider (an app setting it from another control: the top bar's volume button dragged sideways): no input event fires then, so watch the attributes too
  const mo = new MutationObserver(() => handle?.invalidate());
  mo.observe(input, { attributes: true, attributeFilter: ['value', 'min', 'max', 'style'] });

  const dispose = () => {
    dead = true; handle?.dispose(); handle = null; ro.disconnect(); mo.disconnect();
    document.removeEventListener('visibilitychange', redraw); window.removeEventListener('pageshow', redraw); window.removeEventListener('pointerup', redraw, true); window.removeEventListener('pointercancel', redraw, true); input.style.touchAction = '';
    input.removeEventListener('pointerdown', down); input.removeEventListener('pointermove', move);
    input.removeEventListener('pointerup', up); input.removeEventListener('pointercancel', up); input.removeEventListener('input', changed);
    input.removeAttribute('data-gs'); canvas.remove(); insts.delete(input);
  };
  insts.set(input, { dispose });

  void Promise.resolve(getGlassRuntime()).then((rt) => rt.createView(canvas, (): GlassViewSpec => {
    const u = g.unit;
    return {
      width: g.areaW + MARGIN.x * 2 * u,
      height: (MARGIN.top + MARGIN.bottom) * u,
      unit: u,
      cursorLight: true,
      step(dt, reduced) {
        const target = fractionOf();
        const pressTarget = sim.pressed ? 1 : 0;
        if (reduced) { sim.value = { x: target, v: 0 }; sim.press = { x: pressTarget, v: 0 }; sim.stretch = 0; return false; }
        const moving = stepSpring(sim.value, target, MOTION.smoothing, 1, dt);
        const speed = sim.value.v * length();
        const stretch = Math.max(-0.04, Math.min(0.04, speed * 3e-5 * MOTION.stretch));
        sim.stretch += (stretch - sim.stretch) * Math.min(1, dt * 18);
        const pressing = stepSpring(sim.press, pressTarget, PRESS.omega, PRESS.zeta, dt);
        return moving || pressing || Math.abs(sim.stretch) > 1e-4;
      },
      draw(bg, _fg, tokens) {
        const track = colour(input, '--rng-track', tokens.track);
        const accent = colour(input, '--rng-fill', tokens.accent);
        canvas.style.setProperty('--glass-surface', hexOf(colour(input, '--bg', tokens.surface), tokens.surface));
        drawTrack(bg, { x: MARGIN.x * u, y: MARGIN.top * u, length: g.areaW, height: TRACK * BAR * u, fillEnd: (MARGIN.x + glassCenter().x) * u, track, accent });
        const { lens, x } = glassCenter();
        return { ...lens, x: MARGIN.x + x, y: MARGIN.top, stretchX: 1 + Math.abs(sim.stretch), stretchY: 1 - Math.abs(sim.stretch) * 0.45, shiftX: sim.stretch * -60, frostCenter: '#ffffff', frostEdge: '#e9ebef' };
      },
    };
  })).then((v) => {
    if (dead) { v.dispose(); return; }
    handle = v; input.setAttribute('data-gs', '');
  }).catch(() => dispose());
}

const scan = () => {
  for (const [input] of insts) if (!input.isConnected) insts.get(input)?.dispose();
  if (on) document.querySelectorAll<HTMLInputElement>(SELECTOR).forEach((i) => { if (i.closest('[data-ui="liquid"]')) attach(i); });
};

/** On while Liquid Glass "Real" is the look; off (and every canvas removed) otherwise. */
export function syncGlassSlider(enabled: boolean) {
  if (typeof document === 'undefined') return;
  const want = enabled && !!document.createElement('canvas').getContext('webgl2');
  if (want === on) { if (on) scan(); return; }
  on = want;
  if (on) {
    watcher = new MutationObserver(() => scan());
    watcher.observe(document.body, { childList: true, subtree: true });
    scan();
  } else {
    watcher?.disconnect(); watcher = null;
    [...insts.values()].forEach((i) => i.dispose());
  }
}
