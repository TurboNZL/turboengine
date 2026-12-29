// The switch and the slider of Liquid Glass: the twin of the kit's LiquidToggle and LiquidSlider (after Backdrop's catalog, Apache 2.0). A white drop on a track;
// held, it swells to one and a half times, turns into clear glass and squashes with its speed.
import { h, still, type V } from './dom.ts';
import { bends, Lens } from './goo.ts';

/** A value on two springs: where it is, and how far it is held. */
class Drop {
  at: number; to: number; private v = 0; private press = 0; private pv = 0; hold = false; private run = 0; private last = 0;
  constructor(at: number, private lay: (at: number, press: number, velocity: number) => void) { this.at = this.to = at; }
  go(): void { if (still()) { this.at = this.to; this.press = 0; this.lay(this.at, 0, 0); return; } if (!this.run) { this.last = 0; this.run = requestAnimationFrame((t) => this.step(t)); } }
  private step(now: number): void {
    let dt = this.last ? Math.min((now - this.last) / 1000, 1 / 20) : 1 / 120; this.last = now; const swell = this.hold ? 1 : 0;
    for (; dt > 0; dt -= 0.004) { const d = Math.min(dt, 0.004); this.v += ((this.to - this.at) * 1000 - 2 * Math.sqrt(1000) * this.v) * d; this.at += this.v * d; this.pv += ((swell - this.press) * 300 - 2 * 0.6 * Math.sqrt(300) * this.pv) * d; this.press += this.pv * d; }
    const rest = !this.hold && Math.abs(this.to - this.at) < 0.001 && Math.abs(this.v) < 0.01 && Math.abs(this.press) < 0.002 && Math.abs(this.pv) < 0.02; if (rest) { this.at = this.to; this.v = this.press = this.pv = 0; }
    this.run = rest ? 0 : requestAnimationFrame((t) => this.step(t)); this.lay(this.at, this.press, this.v);
  }
}
const DROPS = new WeakMap<Element, Drop>();
// held, the drop is a lens: its edge bends what is under it (LiquidToggle 5 and 10, LiquidSlider 10 and 14). One picture of each serves every drop.
const EDGES: Record<string, string> = {};
function edge(rim: number, amount: number): string {
  const name = `${rim} ${amount}`; if (name in EDGES || !bends()) return EDGES[name] ?? '';
  EDGES[name] = ''; const pill = (x: number, y: number) => Math.hypot(Math.max(Math.abs(x - 20) - 8, 0), y - 12) - 12;
  new Lens(rim, amount, (f) => (EDGES[name] = f)).cut(pill, { x: 0, y: 0, w: 40, h: 24 }, 1); return '';
}
/** 40 x 24, held one and a half times that, longer and lower the faster it goes. */
function shape(e: HTMLElement, x: number, press: number, velocity: number, k: number): void {
  const pull = (by: number) => Math.min(0.2, Math.max(-0.2, (velocity / k) * by)), s = 1 + 0.5 * press;
  e.style.transform = `translate(${x}px, -50%) scale(${(s / (1 - Math.abs(pull(0.75)))).toFixed(3)}, ${(s * (1 - Math.abs(pull(0.25)))).toFixed(3)})`; const p = Math.min(1, Math.max(0, press)), bent = edge(...(k === 50 ? [5, 10] : [10, 14]) as [number, number]);
  e.style.setProperty('--press', String(p)); e.style.backdropFilter = p > 0.5 && bent ? bent : `blur(${8 * (1 - p)}px)`;
}

export function toggle(on: boolean, name: string, set: (on: boolean) => void): V {
  const lay = (track: HTMLElement) => (at: number, press: number, velocity: number) => { track.style.setProperty('--on', String(Math.min(1, Math.max(0, at)))); shape(track.querySelector<HTMLElement>('.pt-thumb')!, 2 + 20 * at, press, velocity, 50); };
  const made = (e: Element) => {
    const t = e as HTMLElement; let drop = DROPS.get(t); if (!drop) DROPS.set(t, (drop = new Drop(t.getAttribute('aria-checked') === 'true' ? 1 : 0, lay(t))));
    let from: { x: number; at: number; moved: boolean } | null = null;
    t.addEventListener('pointerdown', (p) => { if (p.button) return; from = { x: p.clientX, at: drop.to, moved: false }; drop.hold = true; drop.go(); try { t.setPointerCapture(p.pointerId); } catch { /* gone already */ } });
    t.addEventListener('pointermove', (p) => { if (!from) return; const by = p.clientX - from.x; if (Math.abs(by) > 1) from.moved = true; drop.to = Math.min(1, Math.max(0, from.at + by / 20)); drop.go(); });
    const up = (p: PointerEvent) => { if (!from) return; const f = from; from = null; drop.hold = false; drop.to = p.type !== 'pointerup' ? f.at : f.moved ? Math.round(drop.to) : 1 - f.at; drop.go(); if (drop.to !== f.at) set(drop.to === 1); };
    t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up);
    // a keyboard or a screen reader presses without a finger
    t.addEventListener('click', (c) => { if (c.detail) return; drop.to = 1 - drop.to; drop.go(); set(drop.to === 1); });
    lay(t)(drop.to, 0, 0);
  };
  return h('button.pt-toggle', { type: 'button', role: 'switch', 'aria-checked': String(on), 'aria-label': name, made }, h('i.pt-track', null), h('i.pt-thumb', null));
}

export function slider(value: number, min: number, max: number, steps: number, name: string, said: string | null, done: (v: number) => void): V {
  const share = (v: number) => (max === min ? 0 : Math.min(1, Math.max(0, (v - min) / (max - min))));
  const step = (s: number) => min + (max - min) * (steps ? Math.round(s * steps) / steps : s);
  const made = (e: Element) => {
    const t = e as HTMLElement; let now = +t.getAttribute('aria-valuenow')!; const lay = (at: number, press: number, velocity: number) => { const w = t.clientWidth; t.style.setProperty('--at', String(at)); shape(t.querySelector<HTMLElement>('.pt-thumb')!, Math.min(w - 30, Math.max(-10, -20 + w * at)), press, velocity, 10); };
    const drop = new Drop(share(now), lay); DROPS.set(t, drop);
    let held = false; const to = (x: number) => { const r = t.getBoundingClientRect(); drop.to = share(step(Math.min(1, Math.max(0, (x - r.left) / r.width)))); drop.go(); };
    t.addEventListener('pointerdown', (p) => { if (p.button) return; held = drop.hold = true; try { t.setPointerCapture(p.pointerId); } catch { /* gone already */ } to(p.clientX); });
    t.addEventListener('pointermove', (p) => { if (held) to(p.clientX); });
    const up = () => { if (!held) return; held = drop.hold = false; drop.go(); const v = step(drop.to); if (v !== now) { now = v; t.setAttribute('aria-valuenow', String(v)); done(v); } };
    t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up);
    t.addEventListener('keydown', (k) => { const by = ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } as Record<string, number>)[k.key]; if (!by) return; k.preventDefault(); drop.to = Math.min(1, Math.max(0, drop.to + by / (steps || 20))); drop.go(); now = step(drop.to); t.setAttribute('aria-valuenow', String(now)); done(now); });
    new ResizeObserver(() => lay(drop.at, 0, 0)).observe(t);
  };
  return h('div.pt-glide', { role: 'slider', tabindex: 0, 'aria-label': name, 'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': value, 'aria-valuetext': said, made }, h('i.pt-track', null, h('i', null)), h('i.pt-thumb', null));
}
/** The core's new value, for one that is already there. */
export function settle(root: ParentNode): void {
  for (const t of root.querySelectorAll('.pt-toggle')) { const d = DROPS.get(t), v = t.getAttribute('aria-checked') === 'true' ? 1 : 0; if (d && !d.hold && d.to !== v) { d.to = v; d.go(); } }
  for (const t of root.querySelectorAll('.pt-glide')) { const d = DROPS.get(t), min = +t.getAttribute('aria-valuemin')!, max = +t.getAttribute('aria-valuemax')!, v = max === min ? 0 : (+t.getAttribute('aria-valuenow')! - min) / (max - min); if (d && !d.hold && Math.abs(d.to - v) > 0.0005) { d.to = v; d.go(); } }
}
