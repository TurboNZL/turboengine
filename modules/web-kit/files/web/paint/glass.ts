// What Liquid Glass and a finger do in every look: the bars bend what lies behind them at their edge (the kit's lens(24, 32), after Glass.kt), and a press is light
// in the accent that starts under the finger (after Touch.kt).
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

/** What can be pressed lights up where it was pressed. */
export function touches(root: HTMLElement): void {
  root.addEventListener('pointerdown', (e) => {
    const at = (e.target as Element).closest<HTMLElement>('.pt-press-light, button, .pt-row.pt-press, .pt-tile.pt-press'); if (!at || (at as HTMLButtonElement).disabled || at.closest('.pt-dock')) return;
    const r = at.getBoundingClientRect(), light = document.createElement('i'); light.className = 'pt-light'; light.style.cssText = `--x:${e.clientX - r.left}px;--y:${e.clientY - r.top}px;--far:${Math.max(r.width, r.height)}px`;
    if (getComputedStyle(at).position === 'static') at.style.position = 'relative';
    at.append(light); const born = performance.now();
    const let_ = () => { removeEventListener('pointerup', let_); removeEventListener('pointercancel', let_); setTimeout(() => { light.classList.add('pt-out'); setTimeout(() => light.remove(), 400); }, Math.max(0, 120 - (performance.now() - born))); };
    addEventListener('pointerup', let_); addEventListener('pointercancel', let_);
  });
}
