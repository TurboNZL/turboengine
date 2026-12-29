// The places of an app. In Liquid Glass a lens lies over the one that is open: it can be dragged along, swells under the finger and shows the places in the accent
// colour, bent at its edge. The twin of the Compose kit's Dock and LiquidBottomTabs.
import { h, still, type Props, type V } from './dom.ts';
import type { J, Kitchen } from './desk.ts';
import { Lens } from './goo.ts';
import { glyph, kit } from './parts.ts';

const EDGE = 4, HIGH = 56;
/** A value on a spring of its own (damping, stiffness), as DampedDragAnimation keeps each thing it moves. */
class Swing {
  v = 0; at: number; to: number;
  constructor(private damping: number, private stiffness: number, at: number) { this.at = this.to = at; }
  step(d: number): void { this.v += ((this.to - this.at) * this.stiffness - 2 * this.damping * Math.sqrt(this.stiffness) * this.v) * d; this.at += this.v * d; }
  set(v: number): void { this.at = this.to = v; this.v = 0; }
  still(near: number): boolean { return Math.abs(this.to - this.at) < near && Math.abs(this.v) < near * 12; }
}
/** The lens over the open place (LiquidBottomTabs.kt): where it is, how far it is pressed, its two sizes, its speed, and how far the whole bar is pulled along. */
class Glide {
  private place = new Swing(1, 1000, -1); private press = new Swing(1, 1000, 0); private sx = new Swing(0.6, 250, 1); private sy = new Swing(0.7, 250, 1); private speed = new Swing(0.5, 300, 0); private pull = new Swing(1, 300, 0);
  private run = 0; private last = 0; private box: HTMLElement; private lens: Lens; private bent = ''; private cut = ''; private wide = 0; private n = 1; private finger: { x: number; at: number; held: number; moved: boolean } | null = null; private letting = false; private visit: (i: number) => void = () => undefined; private eat = false;
  constructor(box: HTMLElement) {
    this.box = box; this.lens = new Lens(10, 14, (f) => { this.bent = f; this.lay(); });
    const o = new ResizeObserver(() => { if (!box.isConnected) { o.disconnect(); this.lens.gone(); cancelAnimationFrame(this.run); return; } this.wide = box.clientWidth; this.cut = ''; this.lay(); }); o.observe(box);
    // the whole bar takes the finger. Down on another place, the lens springs to the finger and follows it; down on the lens, it is held where it was taken
    box.addEventListener('pointerdown', (e) => {
      if (e.button || this.place.at < 0) return; const at = (e.clientX - box.getBoundingClientRect().left - EDGE) / this.each - 0.5, held = this.place.at - at;
      this.finger = { x: e.clientX, at, held: Math.abs(held) <= 0.5 ? held : 0, moved: false }; this.letting = false; this.press.to = 1; this.sx.to = this.sy.to = 78 / HIGH; this.aim(); this.go();
    });
    box.addEventListener('pointermove', (e) => {
      const f = this.finger; if (!f) return; const by = e.clientX - f.x; if (!by) return; if (!f.moved && Math.abs(by) < 4) return;
      if (!f.moved) { f.moved = true; try { box.setPointerCapture(e.pointerId); } catch { /* the pointer is gone already */ } }
      f.x = e.clientX; f.at += by / this.each; this.pull.set(this.pull.at + by); this.aim(); this.go();
    });
    const up = (e: PointerEvent) => {
      const f = this.finger; if (!f) return; this.finger = null; this.letting = true; this.pull.to = 0;
      const to = Math.round(e.type === 'pointerup' ? this.place.to : this.open); this.place.to = to;
      if (e.type === 'pointerup' && to !== this.open) { this.open = to; this.eat = true; setTimeout(() => (this.eat = false), 0); this.visit(to); } else if (f.moved) { this.eat = true; setTimeout(() => (this.eat = false), 0); }
      this.go();
    };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    box.addEventListener('click', (e) => { if (this.eat && e.detail) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  private open = 0;
  private aim(): void { const f = this.finger!; this.place.to = Math.min(this.n - 1, Math.max(0, f.at + f.held)); }
  private get each(): number { return (this.wide - 2 * EDGE) / this.n; }
  show(at: number, n: number, visit: (i: number) => void): void {
    this.visit = visit; this.open = at; if (n !== this.n) { this.n = n; this.place.set(-1); this.wide = this.box.clientWidth; } if (this.finger) return;
    if (this.place.at < 0 || still()) { this.place.set(at); this.lay(); } else if (this.place.to !== at) { this.place.to = at; this.press.to = 1; this.sx.to = this.sy.to = 78 / HIGH; this.letting = true; this.go(); }
  }
  private go(): void { if (still()) { this.place.set(this.place.to); this.press.set(0); this.sx.set(1); this.sy.set(1); this.pull.set(0); this.lay(); return; } if (!this.run) { this.last = 0; this.run = requestAnimationFrame((t) => this.step(t)); } }
  private step(now: number): void {
    let dt = this.last ? Math.min((now - this.last) / 1000, 1 / 20) : 1 / 120; this.last = now;
    // small steps, so that the springs stay true when pictures are missed
    for (; dt > 0; dt -= 0.004) {
      const d = Math.min(dt, 0.004), was = this.place.at; this.place.step(d);
      this.speed.to = this.n > 1 ? (this.place.at - was) / d / (this.n - 1) : 0; this.speed.step(d);
      this.press.step(d); this.sx.step(d); this.sy.step(d); if (!this.finger) this.pull.step(d);
    }
    // let go, it stays swollen until the lens is nearly there
    if (this.letting && Math.abs(this.place.at - this.place.to) < 0.025 * Math.max(1, this.n - 1)) { this.letting = false; this.press.to = 0; this.sx.to = this.sy.to = 1; }
    const rest = !this.finger && !this.letting && this.place.still(0.001) && this.press.still(0.002) && this.sx.still(0.002) && this.sy.still(0.002) && this.pull.still(0.3) && this.speed.still(0.005);
    if (rest) { this.place.set(this.place.to); this.press.set(0); this.sx.set(1); this.sy.set(1); this.pull.set(0); this.speed.set(0); }
    this.run = rest ? 0 : requestAnimationFrame((t) => this.step(t)); this.lay();
  }
  private lay(): void {
    if (this.wide <= 0 || this.place.at < 0) return;
    const [pane, lens, row, see, copy] = ['.pt-dock-pane', '.pt-lens', '.pt-dock-row', '.pt-lens-see', '.pt-lens-row'].map((c) => this.box.querySelector<HTMLElement>(c)!) as [HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement];
    const p = Math.min(1.1, Math.max(0, this.press.at)), over = Math.min(1, Math.max(-1, this.pull.at / this.wide)), panel = 4 * Math.sign(over) * (1 - (1 - Math.abs(over)) ** 1.7);
    // the whole bar swells by 16px under the finger and leans the way it is pulled
    const bar = 1 + (16 / this.wide) * p; pane.style.transform = row.style.transform = `translateX(${panel}px) scale(${bar})`;
    const drawn = (k: number) => Math.min(0.2, Math.max(-0.2, (this.speed.at / 10) * k)), w = (this.each * this.sx.at) / (1 - drawn(0.75)), t = HIGH * this.sy.at * (1 - drawn(0.25));
    const cx = EDGE + (this.place.at + 0.5) * this.each + panel, x = cx - w / 2, y = EDGE + HIGH / 2 - t / 2, r = t / 2;
    lens.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${t}px;--press:${Math.min(1, p)}`;
    // the edge bends only while it is pressed; its picture is made for the size the lens has now
    const size = `${Math.round(w / 3)} ${Math.round(t / 3)}`; if (p > 0.02 && size !== this.cut) { this.cut = size; this.lens.cut((px, py) => { const q = t / 2, qx = Math.abs(px - w / 2) - w / 2 + q, qy = Math.abs(py - t / 2); return Math.hypot(Math.max(qx, 0), qy) - q; }, { x: 0, y: 0, w: Math.ceil(w) + 3, h: Math.ceil(t) + 3 }, 1); }
    see.style.filter = p > 0.02 ? this.bent : '';
    copy.style.width = `${this.wide}px`; copy.style.left = `${panel - x}px`; copy.style.top = `${-y}px`; copy.style.setProperty('--tabs', String(1 + 0.2 * p));
    // the light under the finger is where the lens is, and shows through both
    this.box.style.setProperty('--press', String(Math.min(1, p))); this.box.style.setProperty('--at-x', `${cx}px`);
    // under the lens the plain places are cut away, else they would show double (in the row's own measure, which is swollen)
    const back = (v: number) => (v - panel - this.wide / 2) / bar + this.wide / 2, x0 = back(x + r), y0 = (y - 32) / bar + 32, o = Math.max(0, w - t) / bar, q = r / bar;
    row.style.clipPath = `path(evenodd, "M-40 -40H${this.wide + 40}V${HIGH + 60}H-40zM${x0} ${y0}h${o}a${q} ${q} 0 0 1 0 ${2 * q}h${-o}a${q} ${q} 0 0 1 0 ${-2 * q}z")`;
  }
}
const GLIDES = new WeakMap<Element, Glide>();

export function dock(tabs: J[], tab: string, glass: boolean, k: Kitchen, visit: (id: string) => void): V {
  const at = Math.max(0, tabs.findIndex((t) => t.id === tab)), size = glass ? 23 : 22;
  // the number hangs outside the icon's upper corner, with a gap cut out of the icon around it. It takes no room: nothing moves when it comes or goes.
  const sign = (t: J): V => { const n = parseInt(t.count) || 0, said = n > 99 ? '99+' : String(n); return h('span.pt-tab-ic', { class: n > 0 ? 'pt-counted' : '', style: `--size:${size}px;--wide:${n > 9 ? 8 + said.length * 6 : 14}px` }, k.icon(t.icon) ? glyph(k.icon(t.icon)!, size) : kit('check', size), n > 0 ? h('b', null, said) : null); };
  const one = (t: J, heard: boolean): V => { const on = t.id === tab, body = [sign(t), h('span.pt-tab-name', null, t.label)]; const does: Props = { key: t.id, class: on ? 'pt-on' : '' }; return heard ? h('button.pt-tab', { ...does, type: 'button', 'aria-current': on ? 'page' : null, onclick: () => visit(t.id) }, body) : h('span.pt-tab', does, body); };
  if (!glass) return h('nav.pt-dock', { key: 'dock', style: `--n:${tabs.length};--at:${at}`, 'data-end': at === 0 ? 'first' : at === tabs.length - 1 ? 'last' : '' }, h('i.pt-ind', { 'aria-hidden': 'true' }), tabs.map((t) => one(t, true)));
  return h('nav.pt-dock', { key: 'glass dock', made: (e: Element) => GLIDES.set(e, new Glide(e as HTMLElement)) }, h('div.pt-dock-pane.pt-glass', { 'aria-hidden': 'true' }), h('div.pt-dock-row', null, tabs.map((t) => one(t, true))), h('div.pt-lens', { 'aria-hidden': 'true' }, h('div.pt-lens-see', null, h('div.pt-dock-row.pt-lens-row', null, tabs.map((t) => one(t, false))))));
}
/** After it is drawn: where the lens belongs. */
export function lensTo(box: Element, tabs: J[], tab: string, visit: (id: string) => void): void { const e = box.querySelector('.pt-dock'); if (e) GLIDES.get(e)?.show(Math.max(0, tabs.findIndex((t) => t.id === tab)), tabs.length, (i) => visit(tabs[i]!.id)); }
