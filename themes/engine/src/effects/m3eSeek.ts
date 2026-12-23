/**
 * The Expressive seek bar, drawn as one small SVG (owner, 21-22 Dec: the CSS-mask version showed two stray circles at the bar's ends, cut too wide a gap, lagged on hover and
 * shrank when a track had only just started). The input stays the real control (pointer, keyboard, value); an overlay draws, in one place, from one state:
 *   - the played part (a wave while playing, flat when paused) and the flat rest, both with round ends (stroke-linecap), the rest in the darker inactive colour of every M3E slider
 *   - a gap cut round the handle that FOLLOWS the handle's own outline (a circle, or the nine-lobed cookie), a few px wide
 *   - the handle: a disc that GROWS when the pointer is on it and blooms into the cookie only while it is pressed or dragged (never shrinking first); the cookie rolls
 *     only as fast as the handle is moved, so held still it does not turn
 * Values ease towards their targets with short time constants, so hover and press answer at once. The loop only runs while something moves (playing, or easing).
 */
import { getStyle } from './host.ts';

const SELECTOR = 'input.bt-range[aria-label="Seek"]';
const NS = 'http://www.w3.org/2000/svg';
const H = 32;
const GAP = 3.2; // px of empty space between the handle's outline and the bar
const R_DISC = 5, R_HOVER = 7, R_COOKIE = 8.2, LOBES = 9, LOBE_DEPTH = 0.11;
const WAVE_LEN = 40, WAVE_AMP = 1.5, WAVE_SPEED = 40; // px, px, px per second
type Inst = { dispose: () => void };
const insts = new Map<HTMLInputElement, Inst>();
let watcher: MutationObserver | null = null;
let on = false;
let uid = 0;

const el = (tag: string, attrs: Record<string, string> = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };

function attach(input: HTMLInputElement) {
  const parent = input.parentElement;
  if (insts.has(input) || !parent) return;
  const id = `m3seek${uid++}`;
  const svg = el('svg', { class: 'bt-m3seek', 'aria-hidden': 'true', height: String(H) }) as SVGSVGElement;
  const defs = el('defs');
  const mask = el('mask', { id, maskUnits: 'userSpaceOnUse' });
  const maskRect = el('rect', { fill: '#fff', x: '-20', y: '-20', height: String(H + 40) });
  const cut = el('path', { fill: '#000', stroke: '#000', 'stroke-linejoin': 'round' });
  mask.append(maskRect, cut); defs.append(mask);
  const bars = el('g', { mask: `url(#${id})` });
  const rest = el('path', { class: 'rest', fill: 'none', 'stroke-linecap': 'round' });
  const played = el('path', { class: 'played', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  bars.append(rest, played);
  const handle = el('path', { class: 'handle' });
  svg.append(defs, bars, handle);
  if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
  input.after(svg);

  // `--seek-scale` on the input (default 1) draws the whole bar larger: thickness, handle, gap and the room it needs (TurboViewer's player uses 1.5)
  let k = 1;
  const s = { bar: 4, grow: 0, bloom: 0, amp: 0, rot: 0, phase: 0 };
  let lastX = NaN;
  // `held`: the pointer is down on the control (anywhere on it): the handle blooms into the cookie and the bar keeps the thickness it had
  let hover = false, held: 'thumb' | null = null, near = false, raf = 0, last = 0, W = 0, locked = 4;
  const playing = () => input.hasAttribute('data-playing');
  const frac = () => { const min = Number(input.min || 0), max = Number(input.max || 100); return max > min ? Math.min(1, Math.max(0, (Number(input.value) - min) / (max - min))) : 0; };

  const layout = () => {
    const sc = parseFloat(getComputedStyle(input).getPropertyValue('--seek-scale')); k = Number.isFinite(sc) ? Math.min(3, Math.max(0.5, sc)) : 1;
    svg.setAttribute('height', String(H * k));
    W = input.offsetWidth;
    svg.style.left = `${input.offsetLeft}px`;
    svg.style.top = `${input.offsetTop + input.offsetHeight / 2 - (H * k) / 2}px`;
    svg.setAttribute('width', String(W)); svg.setAttribute('viewBox', `0 0 ${W} ${H * k}`);
    maskRect.setAttribute('width', String(W + 40));
    mask.setAttribute('x', '-20'); mask.setAttribute('y', '-20'); mask.setAttribute('width', String(W + 40)); mask.setAttribute('height', String(H * k + 40));
  };

  const cookie = (cx: number, cy: number, R: number, depth: number, rot: number) => {
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const r = R * (1 + depth * Math.cos(LOBES * (a + rot)));
      d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
    }
    return `${d}Z`;
  };

  const draw = () => {
    if (!W) return;
    const cy = (H * k) / 2, R = k * (R_DISC + (R_HOVER - R_DISC) * s.grow + (R_COOKIE - R_HOVER) * s.bloom);
    const reach = R * (1 + LOBE_DEPTH * s.bloom);
    const x = Math.min(W - reach, Math.max(reach, frac() * W));
    // rolling: the cookie turns by the distance the handle travels, so held in place it stays still
    if (s.bloom > 0.2 && Number.isFinite(lastX)) s.rot += (x - lastX) / R;
    lastX = x;
    const half = s.bar / 2;
    const shape = cookie(x, cy, R, LOBE_DEPTH * s.bloom, s.rot);
    handle.setAttribute('d', shape);
    cut.setAttribute('d', shape);
    cut.setAttribute('stroke-width', String(GAP * k * 2));
    rest.setAttribute('d', `M${half} ${cy}L${W - half} ${cy}`);
    rest.setAttribute('stroke-width', String(s.bar));
    // the wave: a sine along the played part, sliding right by WAVE_SPEED px/s while playing, flattening as it pauses
    let d = `M${half} ${cy + s.amp * Math.sin((2 * Math.PI * (half - s.phase)) / WAVE_LEN)}`;
    for (let px = half + 3; px < x; px += 3) d += `L${px.toFixed(1)} ${(cy + s.amp * Math.sin((2 * Math.PI * (px - s.phase)) / WAVE_LEN)).toFixed(2)}`;
    d += `L${Math.max(x, half)} ${(cy + s.amp * Math.sin((2 * Math.PI * (x - s.phase)) / WAVE_LEN)).toFixed(2)}`;
    played.setAttribute('d', d);
    played.setAttribute('stroke-width', String(s.bar));
  };

  const ease = (cur: number, to: number, dt: number, tau: number) => cur + (to - cur) * (1 - Math.exp(-dt / tau));
  const tick = (t: number) => {
    raf = 0;
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016); last = t;
    const targets = { bar: k * (held ? locked : hover && !near ? 8 : 4), grow: near || held ? 1 : 0, bloom: held ? 1 : 0, amp: playing() ? WAVE_AMP : 0 };
    s.bar = ease(s.bar, targets.bar, dt, 0.05);
    s.grow = ease(s.grow, targets.grow, dt, 0.06);
    s.bloom = ease(s.bloom, targets.bloom, dt, 0.07);
    s.amp = ease(s.amp, targets.amp, dt, 0.2);
    if (playing()) s.phase += dt * WAVE_SPEED;
    draw();
    const settled = Math.abs(s.bar - targets.bar) < 0.02 && Math.abs(s.grow - targets.grow) < 0.01 && Math.abs(s.bloom - targets.bloom) < 0.01 && Math.abs(s.amp - targets.amp) < 0.01;
    if (!settled || playing() || held) raf = requestAnimationFrame(tick); else last = 0;
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

  const enter = () => { hover = true; wake(); };
  const leave = () => { hover = false; near = false; wake(); };
  const move = (e: PointerEvent) => {
    const r = input.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (r.left + frac() * r.width), e.clientY - (r.top + r.height / 2));
    const n = d <= k * R_COOKIE + 6; if (n !== near) { near = n; wake(); }
  };
  // a press anywhere on the bar moves the handle there and carries it: the cookie blooms at once, wherever the press landed (owner, 24 Dec)
  const down = () => { held = 'thumb'; locked = hover && !near ? 8 : 4; wake(); };
  const up = () => { if (held) { held = null; wake(); } };
  input.addEventListener('pointerenter', enter); input.addEventListener('pointerleave', leave); input.addEventListener('pointermove', move);
  input.addEventListener('pointerdown', down); input.addEventListener('input', wake); input.addEventListener('change', wake);
  window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true);
  const ro = new ResizeObserver(() => { layout(); draw(); }); ro.observe(input); ro.observe(parent);
  const mo = new MutationObserver(() => { layout(); wake(); });
  mo.observe(input, { attributes: true, attributeFilter: ['value', 'min', 'max', 'style', 'data-playing'] });
  input.setAttribute('data-m3seek', '');
  layout(); s.amp = playing() ? WAVE_AMP : 0; draw(); wake();
  insts.set(input, { dispose: () => {
    cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect();
    input.removeEventListener('pointerenter', enter); input.removeEventListener('pointerleave', leave); input.removeEventListener('pointermove', move);
    input.removeEventListener('pointerdown', down); input.removeEventListener('input', wake); input.removeEventListener('change', wake);
    window.removeEventListener('pointerup', up, true); window.removeEventListener('pointercancel', up, true);
    input.removeAttribute('data-m3seek'); svg.remove(); insts.delete(input);
  } });
}

/** Open shadow roots under the document (a host app may draw a screen inside one, as TurboViewer does): `document.querySelectorAll` cannot see into them. */
function shadowRoots(from: ParentNode, out: ShadowRoot[] = []): ShadowRoot[] {
  from.querySelectorAll('*').forEach((e) => { if (e.shadowRoot) { out.push(e.shadowRoot); shadowRoots(e.shadowRoot, out); } });
  return out;
}
/** The look in force for an element: its own `[data-ui]` ancestor, else the one around the shadow host. */
function uiOf(e: Element): string | null {
  for (let n: Element | null = e; n;) {
    const u = n.closest('[data-ui]'); if (u) return u.getAttribute('data-ui');
    const r = n.getRootNode(); n = r instanceof ShadowRoot ? r.host : null;
  }
  return null;
}
const watched = new Set<ShadowRoot>();

const scan = () => {
  for (const [input] of insts) if (!input.isConnected) insts.get(input)?.dispose();
  if (!on) return;
  const roots: ParentNode[] = [document, ...shadowRoots(document)];
  for (const r of roots) if (r instanceof ShadowRoot && !watched.has(r)) { watched.add(r); watcher?.observe(r, { childList: true, subtree: true }); }
  for (const r of roots) r.querySelectorAll<HTMLInputElement>(SELECTOR).forEach((i) => {
    const ui = uiOf(i);
    if (ui && getStyle(ui)?.effects?.includes('m3e-slider')) attach(i);
  });
};

/** On while the active look lists the "m3e-slider" effect (the seek bar belongs to the same family); off, and every overlay removed, otherwise. */
export function syncM3eSeek(enabled: boolean) {
  if (typeof document === 'undefined' || enabled === on) { if (on) scan(); return; }
  on = enabled;
  if (on) { watcher = new MutationObserver(scan); watcher.observe(document.body, { childList: true, subtree: true }); scan(); }
  else { watcher?.disconnect(); watcher = null; watched.clear(); [...insts.values()].forEach((i) => i.dispose()); }
}
