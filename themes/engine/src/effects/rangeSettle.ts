/**
 * Range inputs marked `data-settle="<grid>"` glide while they are held (the app gives them a fine `step`) and, when let go, ease onto the nearest
 * multiple of the grid; the arrow keys move by one grid step, eased the same way. Every look gets this, so an app only says WHAT the stops are
 * (the equaliser's whole decibels) and never writes the motion itself (owner, 21 Dec: theme behaviour belongs to the toolkit, not to an app).
 */
const FLAG = '__turbothemesRangeSettle';
const nativeSetter = () => Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
const MS = 150;

const grid = (i: HTMLInputElement) => { const g = Number(i.dataset.settle); return g > 0 ? g : 0; };
const bounds = (i: HTMLInputElement) => ({ min: i.min === '' ? 0 : Number(i.min), max: i.max === '' ? 100 : Number(i.max) });
const running = new WeakMap<HTMLInputElement, number>();

function set(i: HTMLInputElement, v: number) {
  const text = String(Number(v.toFixed(4)));
  if (text === i.value) return;
  const s = nativeSetter(); if (s) s.call(i, text); else i.value = text;
  i.dispatchEvent(new Event('input', { bubbles: true }));
}

/** Eases the value to `to` over a short time, then reports a finished change. */
function glide(i: HTMLInputElement, to: number) {
  const { min, max } = bounds(i);
  const target = Math.max(min, Math.min(max, to));
  const from = Number(i.value);
  const prev = running.get(i); if (prev) cancelAnimationFrame(prev);
  if (Math.abs(target - from) < 1e-6 || matchMedia('(prefers-reduced-motion: reduce)').matches) { set(i, target); i.dispatchEvent(new Event('change', { bubbles: true })); return; }
  const t0 = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / MS), e = 1 - Math.pow(1 - k, 3);
    set(i, from + (target - from) * e);
    if (k < 1) running.set(i, requestAnimationFrame(step)); else { running.delete(i); set(i, target); i.dispatchEvent(new Event('change', { bubbles: true })); }
  };
  running.set(i, requestAnimationFrame(step));
}

export function startRangeSettle() {
  if (typeof document === 'undefined') return;
  const w = window as unknown as Record<string, unknown>;
  if (w[FLAG]) return; w[FLAG] = true;
  let held: HTMLInputElement | null = null;
  document.addEventListener('pointerdown', (e) => { const t = e.target; held = t instanceof HTMLInputElement && t.type === 'range' && grid(t) ? t : null; if (held) { const r = running.get(held); if (r) cancelAnimationFrame(r); } }, true);
  const up = () => { const i = held; held = null; if (i && i.isConnected) glide(i, Math.round(Number(i.value) / grid(i)) * grid(i)); };
  document.addEventListener('pointerup', up, true);
  document.addEventListener('pointercancel', up, true);
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement) || t.type !== 'range' || !grid(t) || e.altKey || e.ctrlKey || e.metaKey) return;
    const d = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const g = grid(t), now = Number(t.value);
    glide(t, (Math.round(now / g) + d) * g);
  }, true);
}
