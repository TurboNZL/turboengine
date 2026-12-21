/**
 * Material 3 Expressive slider (geometry and tokens from @m3e/web 2.14.1, MIT; docs/M3E.md): an active track and an inactive track that meet a 4 px handle with a 6 px gap
 * either side and 2 px inside corners (full outside corners), a handle that narrows to 2 px while held, and a value label above it (48 x 44, full shape, inverse surface).
 * The input stays the real control (keyboard, forms, the app's value); an overlay drawn from three spans replaces its track and handle. The look draws the parts in
 * CSS (`.bt-m3s`); this file only places the overlay and feeds it the value (`--f`, `--W`), the label text and the held state.
 * Two variants of the same component: a CENTRED slider (it rests at a middle value, such as an equalizer level: its element carries `--p0`) whose active track runs from
 * that middle to the handle, and a VERTICAL one (`.bt-range-v`: the same parts stood up, the handle a bar across the track, the label beside it).
 */
import { getStyle } from './host.ts';

const SELECTOR = 'input.bt-range:not([aria-label="Seek"])';
type Inst = { dispose: () => void };
const insts = new Map<HTMLInputElement, Inst>();
let watcher: MutationObserver | null = null;
let on = false;

function label(el: HTMLInputElement): string {
  const v = Number(el.value), min = Number(el.min || 0), max = Number(el.max || 100);
  if (max <= 1 && min >= 0) return `${Math.round((v / (max || 1)) * 100)}%`;
  const step = Number(el.step || 1);
  return step < 1 ? v.toFixed(1) : String(Math.round(v));
}

function attach(input: HTMLInputElement) {
  if (insts.has(input) || !input.parentElement || input.disabled) return;
  const vertical = input.classList.contains('bt-range-v');
  const zero = () => { const p0 = input.style.getPropertyValue('--p0').trim(); return p0.endsWith('%') ? Math.min(1, Math.max(0, parseFloat(p0) / 100)) : 0; };
  const centred = !!input.style.getPropertyValue('--p0');
  const parent = input.parentElement;
  const root = document.createElement('div');
  root.className = vertical ? 'bt-m3s v' : 'bt-m3s';
  if (centred) root.setAttribute('data-c', '');
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<i class="i0"></i><i class="a"></i><i class="i"></i><i class="h"></i>';
  // the value label is fixed to the page, so no scrolling or clipping parent (a popover, a card) can cut it off
  const v = document.createElement('b');
  v.className = 'bt-m3s-v';
  if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
  input.after(root);
  const sync = () => {
    const min = Number(input.min || 0), max = Number(input.max || 100);
    const f = max > min ? Math.min(1, Math.max(0, (Number(input.value) - min) / (max - min))) : 0;
    const len = vertical ? input.offsetHeight : input.offsetWidth;
    root.style.setProperty('--f', String(f));
    root.style.setProperty(vertical ? '--H' : '--W', `${len}px`);
    root.style.setProperty('--zp', `${zero() * len}px`);
    v.textContent = label(input);
    const r = input.getBoundingClientRect();
    if (vertical) { v.style.left = `${r.left + r.width / 2 - 18}px`; v.style.top = `${r.bottom - f * r.height}px`; }
    else { v.style.left = `${r.left + f * r.width}px`; v.style.top = `${r.top + r.height / 2 - 14 - 8 - 44}px`; }
  };
  const layout = () => {
    if (vertical) {
      root.style.left = `${input.offsetLeft + input.offsetWidth / 2}px`;
      root.style.top = `${input.offsetTop}px`;
      root.style.height = `${input.offsetHeight}px`;
    } else {
      root.style.left = `${input.offsetLeft}px`;
      root.style.top = `${input.offsetTop + input.offsetHeight / 2}px`;
      root.style.width = `${input.offsetWidth}px`;
    }
    sync();
  };
  layout();
  const press = () => { root.setAttribute('data-pressed', ''); v.className = vertical ? 'bt-m3s-v vv on' : 'bt-m3s-v on'; if (!v.isConnected) (input.closest('[data-ui]') ?? document.body).appendChild(v); sync(); };
  const release = () => { root.removeAttribute('data-pressed'); v.className = vertical ? 'bt-m3s-v vv' : 'bt-m3s-v'; };
  input.addEventListener('pointerdown', press);
  input.addEventListener('input', sync);
  input.addEventListener('change', sync);
  input.addEventListener('keydown', press);
  input.addEventListener('keyup', release);
  window.addEventListener('pointerup', release, true);
  window.addEventListener('pointercancel', release, true);
  const ro = new ResizeObserver(layout);
  ro.observe(input); ro.observe(parent);
  // the value can change from OUTSIDE the slider (another control sets it): no input event then, so watch the attributes too
  const mo = new MutationObserver(sync);
  mo.observe(input, { attributes: true, attributeFilter: ['value', 'min', 'max', 'style'] });
  input.setAttribute('data-m3s', '');
  insts.set(input, { dispose: () => {
    ro.disconnect(); mo.disconnect();
    input.removeEventListener('pointerdown', press); input.removeEventListener('input', sync); input.removeEventListener('change', sync);
    input.removeEventListener('keydown', press); input.removeEventListener('keyup', release);
    window.removeEventListener('pointerup', release, true); window.removeEventListener('pointercancel', release, true);
    input.removeAttribute('data-m3s'); root.remove(); v.remove(); insts.delete(input);
  } });
}

const scan = () => {
  for (const [input] of insts) if (!input.isConnected) insts.get(input)?.dispose();
  if (on) document.querySelectorAll<HTMLInputElement>(SELECTOR).forEach((i) => {
    const ui = i.closest('[data-ui]')?.getAttribute('data-ui');
    if (ui && getStyle(ui)?.effects?.includes('m3e-slider')) attach(i);
  });
};

/** The seek handle grows into its cookie only when the pointer is on the handle itself (a circle), not anywhere over the bar's box. */
const near = (e: PointerEvent) => {
  document.querySelectorAll<HTMLInputElement>('input.bt-range[aria-label="Seek"][data-near]').forEach((i) => { if (i !== e.target) i.removeAttribute('data-near'); });
  const t = e.target;
  if (!(t instanceof HTMLInputElement) || t.getAttribute('aria-label') !== 'Seek') return;
  const r = t.getBoundingClientRect();
  const min = Number(t.min || 0), max = Number(t.max || 100);
  const f = max > min ? (Number(t.value) - min) / (max - min) : 0;
  const d = Math.hypot(e.clientX - (r.left + f * r.width), e.clientY - (r.top + r.height / 2));
  if (d <= 14) t.setAttribute('data-near', ''); else t.removeAttribute('data-near');
};

/** On while the active look lists the "m3e-slider" effect; off (and every overlay removed) otherwise. */
export function syncM3eSlider(enabled: boolean) {
  if (typeof document === 'undefined' || enabled === on) { if (on) scan(); return; }
  on = enabled;
  if (on) { watcher = new MutationObserver(scan); watcher.observe(document.body, { childList: true, subtree: true }); window.addEventListener('pointermove', near, true); scan(); }
  else { watcher?.disconnect(); watcher = null; window.removeEventListener('pointermove', near, true); [...insts.values()].forEach((i) => i.dispose()); }
}
