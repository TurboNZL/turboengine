/**
 * Material 3 Expressive slider (geometry and tokens from @m3e/web 2.14.1, MIT; docs/M3E.md): an active track and an inactive track that meet a 4 px handle with a 6 px gap
 * either side and 2 px inside corners (full outside corners), a handle that narrows to 2 px while held, and a value label above it (48 x 44, full shape, inverse surface).
 * The input stays the real control (keyboard, forms, the app's value); an overlay drawn from three spans replaces its track and handle. The look draws the parts in
 * CSS (`.bt-m3s`); this file only places the overlay and feeds it the value (`--f`, `--W`), the label text and the held state.
 */
import { getStyle } from '../catalog.ts';

const SELECTOR = 'input.bt-range:not(.bt-range-v):not([aria-label="Seek"])';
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
  const parent = input.parentElement;
  const root = document.createElement('div');
  root.className = 'bt-m3s';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<i class="a"></i><i class="i"></i><i class="h"></i><b class="v"></b>';
  const v = root.querySelector<HTMLElement>('.v')!;
  if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
  input.after(root);
  const sync = () => {
    const min = Number(input.min || 0), max = Number(input.max || 100);
    const f = max > min ? Math.min(1, Math.max(0, (Number(input.value) - min) / (max - min))) : 0;
    root.style.setProperty('--f', String(f));
    root.style.setProperty('--W', `${input.offsetWidth}px`);
    v.textContent = label(input);
  };
  const layout = () => {
    root.style.left = `${input.offsetLeft}px`;
    root.style.top = `${input.offsetTop + input.offsetHeight / 2}px`;
    root.style.width = `${input.offsetWidth}px`;
    sync();
  };
  layout();
  const press = () => root.setAttribute('data-pressed', '');
  const release = () => root.removeAttribute('data-pressed');
  input.addEventListener('pointerdown', press);
  input.addEventListener('input', sync);
  input.addEventListener('change', sync);
  input.addEventListener('keydown', press);
  input.addEventListener('keyup', release);
  window.addEventListener('pointerup', release, true);
  window.addEventListener('pointercancel', release, true);
  const ro = new ResizeObserver(layout);
  ro.observe(input); ro.observe(parent);
  input.setAttribute('data-m3s', '');
  insts.set(input, { dispose: () => {
    ro.disconnect();
    input.removeEventListener('pointerdown', press); input.removeEventListener('input', sync); input.removeEventListener('change', sync);
    input.removeEventListener('keydown', press); input.removeEventListener('keyup', release);
    window.removeEventListener('pointerup', release, true); window.removeEventListener('pointercancel', release, true);
    input.removeAttribute('data-m3s'); root.remove(); insts.delete(input);
  } });
}

const scan = () => {
  for (const [input] of insts) if (!input.isConnected) insts.get(input)?.dispose();
  if (on) document.querySelectorAll<HTMLInputElement>(SELECTOR).forEach((i) => {
    const ui = i.closest('[data-ui]')?.getAttribute('data-ui');
    if (ui && getStyle(ui)?.effects?.includes('m3e-slider')) attach(i);
  });
};

/** On while the active look lists the "m3e-slider" effect; off (and every overlay removed) otherwise. */
export function syncM3eSlider(enabled: boolean) {
  if (typeof document === 'undefined' || enabled === on) { if (on) scan(); return; }
  on = enabled;
  if (on) { watcher = new MutationObserver(scan); watcher.observe(document.body, { childList: true, subtree: true }); scan(); }
  else { watcher?.disconnect(); watcher = null; [...insts.values()].forEach((i) => i.dispose()); }
}
