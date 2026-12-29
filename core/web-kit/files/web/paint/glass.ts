// What Liquid Glass and a finger do in every look: the bars bend what lies behind them at their edge (the kit's lens(24, 32), after Glass.kt), and a press is light
// in the accent that starts under the finger (after Touch.kt).
import { still } from './dom.ts';
import { bends, Lens } from './goo.ts';

const BARS = new WeakMap<HTMLElement, { lens: Lens; seen: ResizeObserver }>();
const sdf = (w: number, h: number, r: number) => (x: number, y: number): number => { const qx = Math.abs(x - w / 2) - w / 2 + r, qy = Math.abs(y - h / 2) - h / 2 + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r; };
/** Every `.pt-glass` in `root` gets its lens, cut to its size. Only Chromium can bend; elsewhere the glass is blurred and lit. */
export function lenses(root: HTMLElement, on: boolean): void {
  if (!on || !bends()) { for (const e of root.querySelectorAll<HTMLElement>('.pt-glass')) if (e.style.getPropertyValue('--lens')) { gone(e); } return; }
  for (const e of root.querySelectorAll<HTMLElement>('.pt-glass')) {
    if (BARS.has(e)) continue;
    const lens = new Lens(24, 32, (f) => e.style.setProperty('--lens', f), e.classList.contains('pt-thick') ? (root.dataset.mode === 'light' ? 'light' : 'dark') : null);
    const seen = new ResizeObserver(() => { if (!e.isConnected) return gone(e); const w = e.offsetWidth, h = e.offsetHeight; if (w < 4 || h < 4) return; const r = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, w / 2, h / 2); lens.cut(sdf(w, h, r), { x: 0, y: 0, w, h }, 2); });
    BARS.set(e, { lens, seen }); seen.observe(e);
  }
}
function gone(e: HTMLElement): void { const b = BARS.get(e); if (!b) return; b.seen.disconnect(); b.lens.gone(); BARS.delete(e); e.style.removeProperty('--lens'); }

// A glass button moves and lights as Backdrop's LiquidButton does (liquid/LiquidLean.kt, InteractiveHighlight.kt): under the finger it grows by 4px in height,
// leans after it, stretches towards it, and carries a light that goes along; let go, the same spring takes it back.
const LEANS = '.pt-btn:not(.pt-text), .pt-chip, .pt-key.pt-full';
type Lean = { p: number; vp: number; x: number; y: number; vx: number; vy: number; tx: number; ty: number; held: boolean; run: number; last: number; light: HTMLElement; x0: number; y0: number; at: [number, number] };
const LEANING = new WeakMap<HTMLElement, Lean>();
function lean(e: HTMLElement, l: Lean): void {
  const w = e.offsetWidth, h = e.offsetHeight; if (!w || !h) return;
  const p = l.p, far = Math.min(w, h), long = Math.max(w, h), grow = 1 + (4 / h) * p, by = 4 / h, a = Math.atan2(l.y, l.x);
  e.style.translate = `${far * Math.tanh((0.05 * l.x) / far)}px ${far * Math.tanh((0.05 * l.y) / far)}px`;
  e.style.scale = `${grow + by * Math.abs((Math.cos(a) * l.x) / long) * Math.min(1, w / h)} ${grow + by * Math.abs((Math.sin(a) * l.y) / long) * Math.min(1, h / w)}`;
  l.light.style.setProperty('--press', String(Math.min(1, Math.max(0, p))));
  l.light.style.setProperty('--x', `${Math.min(w, Math.max(0, l.at[0] + l.x))}px`); l.light.style.setProperty('--y', `${Math.min(h, Math.max(0, l.at[1] + l.y))}px`); l.light.style.setProperty('--far', `${far * 1.5}px`);
}
function swing(e: HTMLElement, l: Lean, now: number): void {
  let dt = l.last ? Math.min((now - l.last) / 1000, 1 / 20) : 1 / 120; l.last = now;
  const k = 300, c = 2 * 0.5 * Math.sqrt(k);
  for (; dt > 0; dt -= 0.004) {
    const d = Math.min(dt, 0.004); l.vp += (((l.held ? 1 : 0) - l.p) * k - c * l.vp) * d; l.p += l.vp * d;
    // under the finger the place is the finger's own; let go, it springs back to where the press began
    if (!l.held) { l.vx += (-l.x * k - c * l.vx) * d; l.x += l.vx * d; l.vy += (-l.y * k - c * l.vy) * d; l.y += l.vy * d; }
  }
  if (l.held) { l.x = l.tx; l.y = l.ty; }
  const rest = !l.held && Math.abs(l.p) < 0.002 && Math.abs(l.vp) < 0.02 && Math.hypot(l.x, l.y) < 0.3 && Math.hypot(l.vx, l.vy) < 3;
  if (rest) { l.run = 0; l.light.remove(); LEANING.delete(e); e.style.translate = e.style.scale = ''; return; }
  lean(e, l); l.run = requestAnimationFrame((t) => swing(e, l, t));
}
function press(e: HTMLElement, at: PointerEvent): void {
  if (still()) return; let l = LEANING.get(e); const r = e.getBoundingClientRect();
  if (!l) {
    const light = document.createElement('i'); light.className = `pt-finger${e.matches('.pt-primary, .pt-on') ? ' pt-white' : ''}`; e.append(light);
    LEANING.set(e, (l = { p: 0, vp: 0, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, held: true, run: 0, last: 0, light, x0: 0, y0: 0, at: [0, 0] }));
  }
  Object.assign(l, { held: true, x0: at.clientX, y0: at.clientY, at: [at.clientX - r.left, at.clientY - r.top], x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 });
  const mine = l, move = (m: PointerEvent) => { if (m.pointerId !== at.pointerId) return; mine.tx = m.clientX - mine.x0; mine.ty = m.clientY - mine.y0; };
  const up = (m: PointerEvent) => { if (m.pointerId !== at.pointerId) return; removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); mine.held = false; };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  if (!l.run) { l.last = 0; l.run = requestAnimationFrame((t) => swing(e, mine, t)); }
}

/** What can be pressed lights up where it was pressed. */
export function touches(root: HTMLElement): void {
  root.addEventListener('pointerdown', (e) => {
    const at = (e.target as Element).closest<HTMLElement>('.pt-press-light, button, .pt-row.pt-press, .pt-tile.pt-press'); if (!at || (at as HTMLButtonElement).disabled || at.closest('.pt-dock, .pt-toggle')) return;
    if (root.hasAttribute('data-glass') && at.matches(LEANS)) return press(at, e);
    const r = at.getBoundingClientRect(), light = document.createElement('i'); light.className = 'pt-light'; light.style.cssText = `--x:${e.clientX - r.left}px;--y:${e.clientY - r.top}px;--far:${Math.max(r.width, r.height)}px`;
    if (getComputedStyle(at).position === 'static') at.style.position = 'relative';
    at.append(light); const born = performance.now();
    const let_ = () => { removeEventListener('pointerup', let_); removeEventListener('pointercancel', let_); setTimeout(() => { light.classList.add('pt-out'); setTimeout(() => light.remove(), 400); }, Math.max(0, 120 - (performance.now() - born))); };
    addEventListener('pointerup', let_); addEventListener('pointercancel', let_);
  });
}
