// The places of an app. In Liquid Glass a lens lies over the one that is open: it can be dragged along, swells under the finger and shows the places in the accent
// colour, bent at its edge. The twin of the Compose kit's Dock and LiquidBottomTabs.
import { h, still, type Props, type V } from './dom.ts';
import type { J, Kitchen } from './desk.ts';
import { Lens } from './goo.ts';
import { glyph, kit } from './parts.ts';

const EDGE = 4, HIGH = 56;
class Glide {
  private at = -1; private to = 0; private v = 0; private press = 0; private pv = 0; private hold = false; private run = 0; private last = 0; private box: HTMLElement; private lens: Lens; private bent = ''; private wide = 0; private n = 1; private from: { x: number; at: number; moved: boolean } | null = null; private visit: (i: number) => void = () => undefined; private eat = false;
  constructor(box: HTMLElement) {
    this.box = box; const see = box.querySelector<HTMLElement>('.pt-lens-see')!; this.lens = new Lens(15, 15, (f) => { this.bent = f; this.lay(); });
    const o = new ResizeObserver(() => { if (!box.isConnected) { o.disconnect(); this.lens.gone(); cancelAnimationFrame(this.run); return; } this.wide = box.clientWidth; const w = this.each * (78 / HIGH), t = 78; this.lens.cut((x, y) => { const r = t / 2, qx = Math.abs(x - w / 2) - w / 2 + r, qy = Math.abs(y - t / 2); return Math.hypot(Math.max(qx, 0), qy) - r; }, { x: 0, y: 0, w, h: t }, 1); this.lay(); }); o.observe(box); void see;
    box.addEventListener('pointerdown', (e) => { if (e.button) return; this.from = { x: e.clientX, at: this.to, moved: false }; this.hold = true; this.go(); });
    box.addEventListener('pointermove', (e) => { const f = this.from; if (!f) return; const by = e.clientX - f.x; if (!f.moved && Math.abs(by) < 6) return; if (!f.moved) { f.moved = true; try { box.setPointerCapture(e.pointerId); } catch { /* the pointer is gone already */ } } this.to = Math.min(this.n - 1, Math.max(0, (e.clientX - box.getBoundingClientRect().left - EDGE) / this.each - 0.5)); this.go(); });
    const up = (e: PointerEvent) => { const f = this.from; if (!f) return; this.from = null; this.hold = false; if (f.moved && e.type === 'pointerup') { this.eat = true; setTimeout(() => (this.eat = false), 0); this.to = Math.round(this.to); if (this.to !== f.at) this.visit(this.to); } else if (f.moved) this.to = f.at; this.go(); };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    box.addEventListener('click', (e) => { if (this.eat) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  private get each(): number { return (this.wide - 2 * EDGE) / this.n; }
  show(at: number, n: number, visit: (i: number) => void): void { this.visit = visit; if (n !== this.n) { this.n = n; this.at = -1; this.wide = this.box.clientWidth; } if (this.from?.moved) return; this.to = at; if (this.at < 0 || still()) { this.at = at; this.v = 0; this.lay(); } else this.go(); }
  private go(): void { if (!this.run) { this.last = 0; this.run = requestAnimationFrame((t) => this.step(t)); } }
  private step(now: number): void {
    let dt = this.last ? Math.min((now - this.last) / 1000, 1 / 20) : 1 / 120; this.last = now; const swell = this.hold || Math.abs(this.to - this.at) > 0.08 ? 1 : 0;
    // small steps, so that the spring stays true when pictures are missed
    for (; dt > 0; dt -= 0.004) { const d = Math.min(dt, 0.004); this.v += ((this.to - this.at) * (this.from?.moved ? 1000 : 420) - 2 * (this.from?.moved ? 1 : 0.75) * Math.sqrt(this.from?.moved ? 1000 : 420) * this.v) * d; this.at += this.v * d; this.pv += ((swell - this.press) * 700 - 2 * 0.8 * Math.sqrt(700) * this.pv) * d; this.press += this.pv * d; }
    const rest = !this.hold && !swell && Math.abs(this.to - this.at) < 0.001 && Math.abs(this.v) < 0.01 && Math.abs(this.press) < 0.002 && Math.abs(this.pv) < 0.02; if (rest) { this.at = this.to; this.v = this.press = this.pv = 0; }
    this.run = rest ? 0 : requestAnimationFrame((t) => this.step(t)); this.lay();
  }
  private lay(): void {
    if (this.wide <= 0 || this.at < 0) return; const p = Math.min(1.1, Math.max(0, this.press)), grown = 1 + (78 / HIGH - 1) * p, pull = (k: number) => Math.min(0.2, Math.max(-0.2, (this.v / 10) * k)), w = (this.each * grown) / (1 - Math.abs(pull(0.75))), t = HIGH * grown * (1 - Math.abs(pull(0.25))), cx = EDGE + (this.at + 0.5) * this.each, x = cx - w / 2, y = EDGE + HIGH / 2 - t / 2, r = t / 2;
    const [lens, row, see, copy] = ['.pt-lens', '.pt-dock-row', '.pt-lens-see', '.pt-lens-row'].map((c) => this.box.querySelector<HTMLElement>(c)!) as [HTMLElement, HTMLElement, HTMLElement, HTMLElement];
    lens.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${t}px;--press:${p}`; see.style.filter = p > 0.02 ? this.bent : ''; copy.style.width = `${this.wide}px`; copy.style.left = `${-x}px`; copy.style.top = `${-y}px`; copy.style.transformOrigin = `${cx}px ${EDGE + HIGH / 2}px`; copy.style.transform = `scale(${1 + 0.2 * p})`;
    // under the lens the plain places are cut away, else they would show double
    const o = Math.max(0, w - t); row.style.clipPath = `path(evenodd, "M-40 -40H${this.wide + 40}V${HIGH + 60}H-40zM${x + r} ${y}h${o}a${r} ${r} 0 0 1 0 ${t}h${-o}a${r} ${r} 0 0 1 0 ${-t}z")`;
  }
}
const GLIDES = new WeakMap<Element, Glide>();

export function dock(tabs: J[], tab: string, glass: boolean, k: Kitchen, visit: (id: string) => void): V {
  const at = Math.max(0, tabs.findIndex((t) => t.id === tab)), size = glass ? 23 : 22;
  // the number hangs outside the icon's upper corner, with a gap cut out of the icon around it. It takes no room: nothing moves when it comes or goes.
  const sign = (t: J): V => { const n = parseInt(t.count) || 0, said = n > 99 ? '99+' : String(n); return h('span.pt-tab-ic', { class: n > 0 ? 'pt-counted' : '', style: `--size:${size}px;--wide:${n > 9 ? 8 + said.length * 6 : 14}px` }, k.icon(t.icon) ? glyph(k.icon(t.icon)!, size) : kit('check', size), n > 0 ? h('b', null, said) : null); };
  const one = (t: J, heard: boolean): V => { const on = t.id === tab, body = [sign(t), h('span.pt-tab-name', null, t.label)]; const does: Props = { key: t.id, class: on ? 'pt-on' : '' }; return heard ? h('button.pt-tab', { ...does, type: 'button', 'aria-current': on ? 'page' : null, onclick: () => visit(t.id) }, body) : h('span.pt-tab', does, body); };
  if (!glass) return h('nav.pt-dock', { key: 'dock', style: `--n:${tabs.length};--at:${at}`, 'data-end': at === 0 ? 'first' : at === tabs.length - 1 ? 'last' : '' }, h('i.pt-ind', { 'aria-hidden': 'true' }), tabs.map((t) => one(t, true)));
  return h('nav.pt-dock', { key: 'glass dock', made: (e: Element) => GLIDES.set(e, new Glide(e as HTMLElement)) }, h('div.pt-dock-pane.bt-glasspanel', { 'aria-hidden': 'true' }), h('div.pt-dock-row', null, tabs.map((t) => one(t, true))), h('div.pt-lens', { 'aria-hidden': 'true' }, h('div.pt-lens-see', null, h('div.pt-dock-row.pt-lens-row', null, tabs.map((t) => one(t, false))))));
}
/** After it is drawn: where the lens belongs. */
export function lensTo(box: Element, tabs: J[], tab: string, visit: (id: string) => void): void { const e = box.querySelector('.pt-dock'); if (e) GLIDES.get(e)?.show(Math.max(0, tabs.findIndex((t) => t.id === tab)), tabs.length, (i) => visit(tabs[i]!.id)); }
