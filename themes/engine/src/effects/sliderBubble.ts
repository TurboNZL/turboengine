import { getStyle } from '../catalog.ts';

/**
 * Material 3 value label: while a slider is held, a bubble above the handle shows its value. CSS cannot print an input's value, so this is script.
 * It runs for the styles that list the "slider-bubble" effect, judged per element like the ripple. The bubble is `.bt-bubble` (styled by the look).
 */
const FLAG = '__turbothemesBubble';

function label(el: HTMLInputElement): string {
  const v = Number(el.value), min = Number(el.min || 0), max = Number(el.max || 100);
  if (el.getAttribute('aria-label') === 'Seek') {
    const s = Math.max(0, Math.round(v));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
  if (max <= 1 && min >= 0) return `${Math.round((v / (max || 1)) * 100)}%`;
  const step = Number(el.step || 1);
  return step < 1 ? v.toFixed(1) : String(Math.round(v));
}

export function startSliderBubble() {
  if (typeof document === 'undefined') return;
  const doc = document as unknown as Record<string, boolean>;
  if (doc[FLAG]) return;
  doc[FLAG] = true;
  let bubble: HTMLDivElement | null = null;
  let host: HTMLInputElement | null = null;
  const place = () => {
    if (!bubble || !host) return;
    const r = host.getBoundingClientRect();
    const min = Number(host.min || 0), max = Number(host.max || 100);
    const f = max > min ? (Number(host.value) - min) / (max - min) : 0;
    bubble.textContent = label(host);
    bubble.style.left = `${r.left + 8 + f * Math.max(0, r.width - 16)}px`;
    bubble.style.top = `${r.top}px`;
  };
  const stop = () => { bubble?.remove(); bubble = null; host = null; };
  document.addEventListener('pointerdown', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement) || t.type !== 'range' || !t.classList.contains('bt-range') || t.classList.contains('bt-range-v')) return;
    const ui = t.closest('[data-ui]')?.getAttribute('data-ui');
    if (!ui || !getStyle(ui)?.effects?.includes('slider-bubble')) return;
    stop();
    host = t;
    bubble = document.createElement('div');
    bubble.className = 'bt-bubble';
    bubble.setAttribute('aria-hidden', 'true');
    (t.closest("[data-ui]") ?? document.body).appendChild(bubble);
    place();
  }, true);
  document.addEventListener('input', place, true);
  for (const ev of ['pointerup', 'pointercancel']) window.addEventListener(ev, stop, true);
  window.addEventListener('blur', stop);
}
