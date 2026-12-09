import { getGlassRuntime, type GlassViewHandle, type GlassViewSpec } from './olt/slider/runtime.ts';
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './olt/slider/physics.ts';
import { drawTrack, roundRect, scaleOptics } from './olt/slider/draw.ts';

/**
 * The Switch and Checkbox of the liquid-glass kit (github.com/bilalgursen/liquid-glass, MIT; olt/slider/LICENSE) on plain checkbox inputs, in Liquid Glass "Real".
 * Geometry, springs, optics and drawing are copied from the kit's Switch.tsx and Checkbox.tsx (design units, flick rule, cap over a recessed box, drawn-in tick);
 * only the React and UI SDK behaviour is replaced by the input itself: it stays the real control (form value, keyboard, label clicks, `change` events) and a
 * canvas laid over it draws the glass. `role="switch"` gives the Switch, any other checkbox the Checkbox.
 */
const SELECTOR = 'input[type="checkbox"]';
type Inst = { dispose: () => void };
const insts = new Map<HTMLInputElement, Inst>();
let watcher: MutationObserver | null = null;
let on = false;

// Switch (design units: a 60-tall track and a 51-tall knob)
const TRACK = { w: 137, h: 60 }, KNOB = { w: 81, h: 51 }, PAD = (TRACK.h - KNOB.h) / 2;
const SMARGIN = { x: 60, top: 50, bottom: 130 };
const FLICK = { speed: 0.11, window: 80 };
const LENS_SCALE = 1.55, REFRACTION = 26, BOUNCE = 0.3;
// Checkbox (a 100-unit cap over a recessed box)
const BOX = 100, CMARGIN = { x: 40, top: 40, bottom: 120 }, CAP = 1.2, REST_BEND = 0.55, SWELL = 1.18;

/** A CSS colour expression (it may use the page's variables) read as a string the canvas understands. */
function colour(host: Element, expr: string, fallback: string): string {
  const probe = document.createElement('span');
  probe.style.cssText = `display:none;color:${fallback}`;
  probe.style.color = expr;
  (host.parentElement ?? document.body).appendChild(probe);
  const c = getComputedStyle(probe).color;
  probe.remove();
  return c || fallback;
}
const hexOf = (css: string, fb: string) => { const m = css.match(/\d+(\.\d+)?/g); return !m || m.length < 3 ? fb : '#' + m.slice(0, 3).map((n) => Math.round(Number(n)).toString(16).padStart(2, '0')).join(''); };

function attach(input: HTMLInputElement) {
  if (insts.has(input) || !input.parentElement || input.disabled) return;
  const parent = input.parentElement;
  const isSwitch = input.getAttribute('role') === 'switch';
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'bt-glass-canvas';
  canvas.style.cssText = 'position:absolute;pointer-events:none;z-index:2';
  if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
  input.after(canvas);

  const g = { unit: 1, w: 0, h: 0 };
  const margin = isSwitch ? SMARGIN : CMARGIN;
  const layout = () => {
    const h = input.offsetHeight || (isSwitch ? 28 : 22);
    g.h = h; g.unit = isSwitch ? h / TRACK.h : h / BOX; g.w = isSwitch ? TRACK.w * g.unit : h;
    const u = g.unit;
    const inner = isSwitch ? { w: TRACK.w, h: TRACK.h } : { w: BOX, h: BOX };
    canvas.style.left = `${input.offsetLeft - margin.x * u}px`;
    canvas.style.top = `${input.offsetTop - margin.top * u}px`;
    canvas.style.width = `${(inner.w + margin.x * 2) * u}px`;
    canvas.style.height = `${(inner.h + margin.top + margin.bottom) * u}px`;
  };
  layout();

  const sim = { pos: { x: input.checked ? 1 : 0, v: 0 } as Spring, fill: { x: input.checked ? 1 : 0, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring, pressed: false, hover: false, dragPos: null as number | null };
  let drag: { id: number; startX: number; startPos: number; moved: boolean; trail: { x: number; t: number }[] } | null = null;
  let handle: GlassViewHandle | null = null;
  let dead = false;
  const travel = TRACK.w - KNOB.w - PAD * 2;
  const localX = (e: PointerEvent) => e.clientX - input.getBoundingClientRect().left;
  const flip = (next: boolean) => { if (input.checked !== next) input.click(); };

  const down = (e: PointerEvent) => {
    if (e.button !== 0 || input.disabled) return;
    sim.pressed = true; handle?.invalidate();
    if (!isSwitch || drag) return;
    input.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, startX: localX(e), startPos: input.checked ? 1 : 0, moved: false, trail: [{ x: localX(e), t: e.timeStamp }] };
    e.preventDefault();
  };
  const move = (e: PointerEvent) => {
    const d = drag; if (!d || e.pointerId !== d.id) return;
    d.trail.push({ x: localX(e), t: e.timeStamp });
    while (d.trail.length > 2 && e.timeStamp - d.trail[0].t > FLICK.window) d.trail.shift();
    const dx = localX(e) - d.startX;
    if (!d.moved && Math.abs(dx) < 3) return;
    d.moved = true; sim.dragPos = saturate(d.startPos + dx / (travel * g.unit)); handle?.invalidate();
  };
  const up = (e: PointerEvent) => {
    sim.pressed = false;
    const d = drag;
    if (d && e.pointerId !== d.id) return;
    drag = null;
    if (d) {
      if (e.type === 'pointercancel') sim.dragPos = null;
      else {
        const first = d.trail[0], span = e.timeStamp - first.t;
        const speed = span > 0 && span <= FLICK.window * 2 ? (localX(e) - first.x) / span : 0;
        const next = !d.moved ? !input.checked : Math.abs(speed) >= FLICK.speed ? speed > 0 : (sim.dragPos ?? 0) > 0.5;
        sim.dragPos = null; flip(next);
      }
      e.preventDefault();
    }
    handle?.invalidate();
  };
  // A switch is flipped by the pointer logic above, so the click the browser makes after a press must not flip it twice.
  const click = (e: MouseEvent) => { if (isSwitch && e.isTrusted && e.detail > 0) e.preventDefault(); };
  const changed = () => handle?.invalidate();
  const enter = () => { sim.hover = true; handle?.invalidate(); };
  const leave = () => { sim.hover = false; handle?.invalidate(); };
  input.addEventListener('pointerenter', enter);
  input.addEventListener('pointerleave', leave);
  input.addEventListener('pointerdown', down);
  input.addEventListener('pointermove', move);
  input.addEventListener('pointerup', up);
  input.addEventListener('pointercancel', up);
  input.addEventListener('pointerleave', up);
  input.addEventListener('change', changed);
  input.addEventListener('click', click);
  const ro = new ResizeObserver(() => { layout(); handle?.invalidate(); });
  ro.observe(input); ro.observe(parent);

  const dispose = () => {
    dead = true; handle?.dispose(); handle = null; ro.disconnect();
    for (const [t, f] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['pointerleave', up], ['change', changed], ['click', click]] as const) input.removeEventListener(t, f as EventListener);
    input.removeEventListener('pointerenter', enter); input.removeEventListener('pointerleave', leave); input.removeAttribute('data-gc'); canvas.remove(); insts.delete(input);
  };
  insts.set(input, { dispose });

  void Promise.resolve(getGlassRuntime()).then((rt) => rt.createView(canvas, (): GlassViewSpec => {
    const u = g.unit;
    const inner = isSwitch ? { w: TRACK.w, h: TRACK.h } : { w: BOX, h: BOX };
    return {
      width: (inner.w + margin.x * 2) * u,
      height: (inner.h + margin.top + margin.bottom) * u,
      unit: u,
      cursorLight: true,
      step(dt, reduced) {
        if (isSwitch) {
          const target = sim.dragPos ?? (input.checked ? 1 : 0);
          if (reduced) { sim.pos = { x: target, v: 0 }; sim.press = { x: sim.pressed ? 1 : 0, v: 0 }; return false; }
          const travelling = sim.dragPos === null && Math.abs(sim.pos.x - target) > 0.08;
          const a = sim.dragPos !== null ? stepSpring(sim.pos, target, 40, 1, dt) : stepSpring(sim.pos, target, 15, 1 - BOUNCE, dt);
          const b = stepSpring(sim.press, sim.pressed || travelling ? 1 : sim.hover ? 0.32 : 0, PRESS.omega, PRESS.zeta, dt);
          return a || b;
        }
        const target = input.checked ? 1 : 0;
        if (reduced) { sim.fill = { x: target, v: 0 }; sim.press = { x: sim.pressed ? 1 : 0, v: 0 }; return false; }
        const a = stepSpring(sim.fill, target, 18, 1, dt);
        const b = stepSpring(sim.press, sim.pressed ? 1 : sim.hover ? 0.32 : 0, PRESS.omega, PRESS.zeta, dt);
        return a || b;
      },
      draw(bg, _fg, tokens) {
        const accent = colour(input, 'hsl(var(--accent))', tokens.accent);
        canvas.style.setProperty('--glass-surface', hexOf(colour(input, 'hsl(var(--bg))', tokens.surface), tokens.surface));
        if (isSwitch) {
          drawTrack(bg, { x: margin.x * u, y: (margin.top + TRACK.h / 2) * u, length: TRACK.w * u, height: TRACK.h * u, fillEnd: (margin.x + TRACK.w) * u, track: tokens.track, accent, fillOpacity: saturate(sim.pos.x) });
          const k = (KNOB.h * LENS_SCALE) / 120;
          const o = { ...scaleOptics(sliderOptics, k), refraction: REFRACTION, cornerRadius: 999 };
          const lens = pressedLens(sim.press.x, KNOB, { w: KNOB.w * LENS_SCALE, h: KNOB.h * LENS_SCALE }, 1, o);
          return { ...lens, x: margin.x + PAD + KNOB.w / 2 + sim.pos.x * travel, y: margin.top + TRACK.h / 2, stretchX: 1, stretchY: 1, shiftX: 0, frostCenter: '#ffffff', frostEdge: '#e9ebef' };
        }
        const box = BOX * u, x = margin.x * u, y = margin.top * u, radius = input.closest('[data-shape="circle"]') ? BOX / 2 : 30, r = (radius / BOX) * box;
        roundRect(bg, x, y, box, box, r); bg.fillStyle = tokens.well; bg.fill();
        const p = saturate(sim.fill.x);
        if (p > 0) {
          bg.save(); bg.globalAlpha = p; roundRect(bg, x, y, box, box, r); bg.fillStyle = accent; bg.fill();
          if (p > 0.02) {
            const cx = x + box / 2, cy = y + box / 2;
            const pts = [[-0.27, 0.02], [-0.08, 0.2], [0.29, -0.2]].map(([px, py]) => [cx + px * box, cy + py * box]);
            const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]), l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
            bg.strokeStyle = '#ffffff'; bg.lineWidth = box * 0.13; bg.lineCap = 'round'; bg.lineJoin = 'round';
            bg.setLineDash([l1 + l2, l1 + l2]); bg.lineDashOffset = (l1 + l2) * (1 - p);
            bg.beginPath(); bg.moveTo(pts[0][0], pts[0][1]); bg.lineTo(pts[1][0], pts[1][1]); bg.lineTo(pts[2][0], pts[2][1]); bg.stroke();
          }
          bg.restore();
        }
        const scaled = scaleOptics(sliderOptics, (BOX * CAP * SWELL) / 120);
        const o = { ...scaled, restRefraction: scaled.refraction * REST_BEND, cornerRadius: radius * CAP * SWELL };
        const lens = pressedLens(sim.press.x, { w: BOX * CAP, h: BOX * CAP }, { w: BOX * CAP * SWELL, h: BOX * CAP * SWELL }, 0, o);
        lens.radius = radius * (lens.hy / (BOX / 2));
        return { ...lens, x: margin.x + BOX / 2, y: margin.top + BOX / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
      },
    };
  })).then((v) => {
    if (dead) { v.dispose(); return; }
    handle = v; input.setAttribute('data-gc', isSwitch ? 'switch' : 'check');
  }).catch(() => dispose());
}

const scan = () => {
  for (const [input] of insts) if (!input.isConnected) insts.get(input)?.dispose();
  if (on) document.querySelectorAll<HTMLInputElement>(SELECTOR).forEach((i) => { if (i.closest('[data-ui="liquid"]')) attach(i); });
};

/** On while Liquid Glass "Real" is the look; off (and every canvas removed) otherwise. */
export function syncGlassControls(enabled: boolean) {
  if (typeof document === 'undefined') return;
  const want = enabled && !!document.createElement('canvas').getContext('webgl2');
  if (want === on) { if (on) scan(); return; }
  on = want;
  if (on) { watcher = new MutationObserver(() => scan()); watcher.observe(document.body, { childList: true, subtree: true }); scan(); }
  else { watcher?.disconnect(); watcher = null; [...insts.values()].forEach((i) => i.dispose()); }
}
