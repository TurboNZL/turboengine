/**
 * Liquid Glass "Real": buttons behave like the liquid-glass kit's glass buttons. They swell under the pointer (two springs out of phase, so the glass
 * wobbles like a drop), grow when pressed, and can be dragged: the button follows the pointer through a rubber band, stretches along the pull and thins
 * across it, then swings back like gel. Physics and numbers are the kit's (`olt/button/physics.ts`). Only the motion is ported (CSS `scale` and
 * `translate` on the real button, which stays the control); the kit's WebGL lens over buttons is not, because it needs a snapshot of the page behind
 * every button and is what made the earlier port lag. One rAF loop runs only while something moves.
 */
import { SPRINGS, PRESS_SCALE, HOVER_SCALE, MAX_GROW_PX, PULL, clamp, rubberBand, stepSpring, type Spring } from './olt/button/physics.ts';

type S = {
  el: HTMLElement; press: Spring; gx: Spring; gy: Spring; scale: Spring; px: Spring; py: Spring;
  hover: boolean; lean: { x: number; y: number }; down: boolean; by: { id: number; x: number; y: number; nx: number; ny: number; cx: number; cy: number; lx: number; ly: number; size: number } | null;
  dx: number; dy: number; own: string[] | null; moved: string; scaled: string; turned: string;
};
const SEL = '.btn';
const states = new Map<HTMLElement, S>();
let on = false, raf = 0, last = 0;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const get = (el: HTMLElement) => {
  let s = states.get(el);
  if (!s) states.set(el, s = { el, press: { x: 0, v: 0 }, gx: { x: 0, v: 0 }, gy: { x: 0, v: 0 }, scale: { x: 1, v: 0 }, px: { x: 0, v: 0 }, py: { x: 0, v: 0 }, hover: false, lean: { x: 0, y: 0 }, down: false, by: null, dx: 0, dy: 0, own: null, moved: '', scaled: '', turned: '' });
  return s;
};
const btn = (t: EventTarget | null) => (t instanceof Element ? (t.closest(SEL) as HTMLElement | null) : null);
const off = (el: HTMLElement) => el.matches(':disabled, [data-disabled], [aria-disabled="true"]');
const rest = (s: S) => { const r = s.el.getBoundingClientRect(); return { x: r.left + r.width / 2 - s.px.x, y: r.top + r.height / 2 - s.py.x }; };

function step(s: S, dt: number): boolean {
  const el = s.el, w = Math.max(el.offsetWidth, 1), h = Math.max(el.offsetHeight, 1), size = Math.max(w, h);
  const max = 1 + (2 * MAX_GROW_PX) / w;
  const down = s.down || !!s.by;
  const target = down ? Math.min(PRESS_SCALE, max) : s.hover ? Math.min(1 + (HOVER_SCALE - 1) * 0.5, max) : 1;
  let moving = stepSpring(s.press, down ? 1 : 0, SPRINGS.press, dt);
  moving = stepSpring(s.gx, s.hover ? 1 : 0, SPRINGS.hoverX, dt) || moving;
  moving = stepSpring(s.gy, s.hover ? 1 : 0, SPRINGS.hoverY, dt) || moving;
  moving = stepSpring(s.scale, target, SPRINGS.press, dt) || moving;
  const small = size <= PULL.smallUntil; let tx = s.hover && !s.down ? s.lean.x * 0.25 : 0, ty = s.hover && !s.down ? s.lean.y * 0.25 : 0; // while hovered the glass leans a little toward the pointer
  if (s.by) {
    const by = s.by, at = rest(s);
    const ddx = small ? by.nx - by.x - (at.x - by.cx) : by.nx - clamp(by.nx, at.x - w / 2, at.x + w / 2);
    const ddy = small ? by.ny - by.y - (at.y - by.cy) : by.ny - clamp(by.ny, at.y - h / 2, at.y + h / 2);
    const limit = small ? PULL.smallReach + PULL.smallReachPerPx * size : Math.min(PULL.reachMax, PULL.reach + PULL.reachPerPx * size);
    tx = rubberBand(ddx, limit, PULL.resistance); ty = rubberBand(ddy, limit, PULL.resistance);
    if (dt > 0) {
      s.dx += ((at.x - by.lx) / dt - s.dx) * Math.min(1, dt * PULL.driftIn);
      s.dy += ((at.y - by.ly) / dt - s.dy) * Math.min(1, dt * PULL.driftIn);
    }
    by.lx = at.x; by.ly = at.y; moving = true;
  } else {
    s.dx = Math.abs(s.dx) < 1 ? 0 : s.dx * Math.exp(-dt * PULL.driftOut);
    s.dy = Math.abs(s.dy) < 1 ? 0 : s.dy * Math.exp(-dt * PULL.driftOut);
  }
  const sp = s.by ? { omega: (2 * Math.PI) / (PULL.follow + PULL.followPerPx * s.by.size), zeta: 1 } : { omega: (2 * Math.PI) / PULL.release, zeta: 1 - PULL.releaseBounce };
  moving = stepSpring(s.px, tx, sp, dt) || moving;
  moving = stepSpring(s.py, ty, sp, dt) || moving;
  const most = small ? PULL.smallStretchMax : PULL.stretchMax;
  // the stretch follows the real direction of the pull (any angle, not only along x or y): along it the button lengthens, across it it thins
  const pm = Math.hypot(s.px.x, s.py.x), vm = Math.hypot(s.px.v, s.py.v), dm = Math.hypot(s.dx, s.dy);
  const k = Math.min(most, (PULL.stretch * pm) / size + PULL.stretchPerSpeed * vm + PULL.stretchPerDrift * dm);
  const ang = pm > 0.2 ? Math.atan2(s.py.x, s.px.x) : vm > 1 ? Math.atan2(s.py.v, s.px.v) : dm > 1 ? Math.atan2(s.dy, s.dx) : 0;
  const along = 1 + k, across = 1 / Math.sqrt(1 + k);
  const pulled = Math.abs(s.px.x) > 0.01 || Math.abs(s.py.x) > 0.01;
  const mv = !pulled ? '' : s.own ? `calc(${s.own[0]} + ${s.px.x.toFixed(3)}px) calc(${s.own[1] ?? '0px'} + ${s.py.x.toFixed(3)}px)` : `${s.px.x.toFixed(3)}px ${s.py.x.toFixed(3)}px`;
  const g = s.scale.x;
  const sc = Math.abs(g - 1) < 1e-4 ? '' : g.toFixed(4);
  const tf = k < 1e-4 ? '' : `rotate(${ang.toFixed(4)}rad) scale(${along.toFixed(5)}, ${across.toFixed(5)}) rotate(${(-ang).toFixed(4)}rad)`;
  if (tf !== s.turned) el.style.transform = s.turned = tf;
  if (mv !== s.moved) el.style.translate = s.moved = mv;
  if (sc !== s.scaled) el.style.scale = s.scaled = sc;
  return moving || !!s.by || s.dx !== 0 || s.dy !== 0;
}

function frame(t: number) {
  raf = 0;
  const dt = Math.min(0.05, last ? (t - last) / 1000 : 1 / 60); last = t;
  let any = false;
  for (const [el, s] of states) {
    if (!el.isConnected) { states.delete(el); continue; }
    if (step(s, dt)) any = true; else if (!s.hover && !s.down) states.delete(el);
  }
  if (any && on) raf = requestAnimationFrame(frame); else last = 0;
}
const wake = () => { if (!raf && on) raf = requestAnimationFrame(frame); };

const over = (e: PointerEvent) => { if (e.pointerType === 'touch') return; const b = btn(e.target); if (b && !off(b)) { const s = get(b); if (!s.hover) { s.hover = true; wake(); } } };
const out = (e: PointerEvent) => { const b = btn(e.target); if (b && states.has(b) && !b.contains(e.relatedTarget as Node)) { { const o = states.get(b)!; o.hover = false; o.lean.x = o.lean.y = 0; } wake(); } };
const down = (e: PointerEvent) => {
  if (e.button !== 0 || reduced()) return;
  const b = btn(e.target); if (!b || off(b)) return;
  const s = get(b); s.down = true;
  if (!s.moved) { const own = getComputedStyle(b).translate; s.own = !own || own === 'none' ? null : own.split(' '); }
  const at = rest(s);
  s.by = { id: e.pointerId, x: e.clientX, y: e.clientY, nx: e.clientX, ny: e.clientY, cx: at.x, cy: at.y, lx: at.x, ly: at.y, size: Math.max(b.offsetWidth, b.offsetHeight) };
  s.dx = s.dy = 0; wake();
};
const move = (e: PointerEvent) => {
  for (const s of states.values()) {
    if (s.by?.id === e.pointerId) { s.by.nx = e.clientX; s.by.ny = e.clientY; wake(); }
    else if (s.hover && !s.down && e.pointerType !== 'touch') {
      const at = rest(s), w = s.el.offsetWidth || 1, h = s.el.offsetHeight || 1, reach = Math.min(7, Math.max(w, h) * 0.1 + 2);
      s.lean.x = clamp(((e.clientX - at.x) / (w / 2)) * reach, -reach, reach);
      s.lean.y = clamp(((e.clientY - at.y) / (h / 2)) * reach, -reach, reach);
      wake();
    }
  }
};
const up = (e: PointerEvent) => { for (const s of states.values()) if (s.by?.id === e.pointerId || (s.down && !s.by)) { s.by = null; s.down = false; wake(); } };

/** A link button would start the browser's own link drag, which ends the pointer: stop that so it can be pulled like the others. */
const noNativeDrag = (e: Event) => { if (btn(e.target)) e.preventDefault(); };

export function syncGlassButtons(enabled: boolean) {
  if (typeof window === 'undefined' || enabled === on) return;
  on = enabled;
  const m = enabled ? 'addEventListener' : 'removeEventListener';
  document[m]('dragstart', noNativeDrag, true);
  document[m]('pointerover', over as EventListener, true);
  document[m]('pointerout', out as EventListener, true);
  window[m]('pointerdown', down as EventListener, { capture: true, passive: true } as AddEventListenerOptions);
  window[m]('pointermove', move as EventListener, { capture: true, passive: true } as AddEventListenerOptions);
  window[m]('pointerup', up as EventListener, true);
  window[m]('pointercancel', up as EventListener, true);
  if (!enabled) { cancelAnimationFrame(raf); raf = 0; for (const s of states.values()) { s.el.style.translate = ''; s.el.style.scale = ''; s.el.style.transform = ''; } states.clear(); }
}
