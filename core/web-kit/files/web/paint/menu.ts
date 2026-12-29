// The menus. In Liquid Glass the button's own glass turns into the menu and back (goo.ts); in Expressive it grows out of where you pressed; elsewhere it is simply there.
import { draw, h, spring, still, type Kid, type V } from './dom.ts';
import type { Desk, J, MenuSpec, Kitchen } from './desk.ts';
import { say } from './desk.ts';
import { glyph, kit } from './parts.ts';
import { bends, Goo, Lens, type Box } from './goo.ts';

const WIDE = 236;
interface Open { spec: MenuSpec; desk: Desk; root: HTMLElement; list: HTMLElement; under: string | null; goo: Goo | null; lens: Lens | null; glass: HTMLElement | null; back: Element | null; lent: HTMLElement | null; box: Box; leaving: boolean }

export class Menus {
  private now: Open | null = null; private home: HTMLElement; private k: () => Kitchen; private shut: () => void;
  /** `shut`: something was closed, or opened. */
  constructor(home: HTMLElement, k: () => Kitchen, shut: () => void) { this.home = home; this.k = k; this.shut = shut; }
  get open(): boolean { return !!this.now; }
  private look(): { glass: boolean; expressive: boolean } { const ui = this.home.dataset.look; return { glass: ui === 'liquid', expressive: ui === 'expressive' }; }

  show(spec: MenuSpec, desk: Desk): void {
    if (this.now) this.close(false);
    const root = document.createElement('div'); root.className = 'pt-menus'; const veil = document.createElement('div'); veil.className = 'pt-menu-veil'; const list = document.createElement('div'); list.className = 'pt-menu'; list.setAttribute('role', 'menu'); list.tabIndex = -1;
    root.append(veil, list); this.home.append(root); const seen = spec.from instanceof Element, me: Open = { spec, desk, root, list, under: null, goo: null, lens: null, glass: null, back: document.activeElement, lent: null, box: { x: 0, y: 0, w: 0, h: 0 }, leaving: false }; this.now = me;
    if (spec.title) list.setAttribute('aria-label', spec.title); else if (seen) list.setAttribute('aria-label', (spec.from as Element).getAttribute('aria-label') ?? '');
    // a press outside closes it and does nothing else
    veil.addEventListener('pointerdown', (e) => { e.preventDefault(); this.close(); }); veil.addEventListener('contextmenu', (e) => { e.preventDefault(); this.close(); });
    list.addEventListener('keydown', (e) => this.keys(e)); this.rows(); this.place(); this.enter(me); this.shut();
    (list.querySelector<HTMLElement>('[aria-checked="true"]:not([role="switch"])') ?? list.querySelector<HTMLElement>('.pt-mi'))?.focus({ preventScroll: true });
    if (list.scrollHeight > list.clientHeight) list.querySelector('.pt-on')?.scrollIntoView({ block: 'center' });
  }
  /** The page has changed: so have the lines, and perhaps the room they need. */
  again(): void { const m = this.now; if (!m || m.leaving) return; if (m.spec.from instanceof Element && !m.spec.from.isConnected) return this.close(); this.rows(); this.place(); if (m.goo) { m.goo.panel = m.box; m.goo.settle(); } }

  private rows(): void {
    const m = this.now!, w = this.k().words, all = m.spec.items(), group = all.find((i) => i.under?.length && i.label === m.under), items: J[] = group?.under ?? all, out: V[] = []; let n = 0;
    if (!group) m.under = null;
    if (m.spec.title && !group) out.push(h('div.pt-menu-title', { key: 'title', style: `--i:${n++}`, 'aria-hidden': 'true' }, m.spec.title));
    const icon = (name?: string) => { const i = name ? this.k().icon(name) : null; return i ? glyph(i, 18) : null; };
    const row = (i: J, key: string, lead: Kid, press: () => void, name?: string): V => {
      const picks = i.on != null, a = i.amount as J | undefined, cls = `${i.bad ? 'pt-bad' : ''}${i.on ? ' pt-on' : ''}`, body: Kid[] = [lead, h('span.pt-grow', null, i.label), i.on ? kit('check', 18, 'pt-tick-mark') : null, i.under?.length ? kit('down', 18, 'pt-muted pt-aside') : null, i.switch != null ? h('i.pt-tiny-switch', { class: i.switch ? 'pt-on' : '' }) : null];
      const at = { key, style: `--i:${n++}`, class: cls };
      if (a) return h('div.pt-mi', { ...at, tabindex: -1, role: 'group', 'aria-label': `${i.label}: ${a.text} ${a.unit ?? ''}`.trim() }, body, h('span.pt-count', null, h('button.pt-key.pt-bare', { type: 'button', disabled: !a.less, 'aria-label': say(w.less, a.of), style: '--size:32px', onclick: () => m.desk.use(a.less) }, kit('less', 15)), h('b.pt-small-title', null, [a.text, a.unit].filter(Boolean).join(' ')), h('button.pt-key.pt-bare', { type: 'button', disabled: !a.more, 'aria-label': say(w.more, a.of), style: '--size:32px', onclick: () => m.desk.use(a.more) }, kit('more', 15))));
      return h('button.pt-mi', { ...at, type: 'button', tabindex: -1, role: i.switch != null ? 'menuitemcheckbox' : picks ? 'menuitemradio' : 'menuitem', 'aria-checked': i.switch != null ? String(!!i.switch) : picks ? String(!!i.on) : null, 'aria-haspopup': i.under?.length ? 'menu' : null, 'aria-label': name, onclick: press }, body);
    };
    if (group) out.push(row({ label: group.label }, 'back', kit('back', 18), () => this.go(null), `${w.back}, ${group.label}`));
    items.forEach((i, x) => {
      if (i.group) out.push(h('hr', { key: `line ${x}` })); if (i.head) out.push(h('div.pt-menu-head', { key: `head ${i.head}`, role: 'presentation' }, i.head));
      out.push(row(i, `${group ? 'in ' : ''}${i.value ?? i.label}`, icon(i.icon), () => { if (i.under?.length) return this.go(i.label); if (i.switch == null) this.close(); m.desk.use(i.act, i.switch != null ? !i.switch : i.value); }));
    });
    draw(m.list, out);
  }
  private go(to: string | null): void { const m = this.now!, was = m.under; m.under = to; this.again(); const at = to ? m.list.querySelector<HTMLElement>('.pt-mi') : [...m.list.querySelectorAll<HTMLElement>('.pt-mi')].find((e) => e.textContent === was); at?.focus({ preventScroll: true }); }

  private place(): void {
    const m = this.now!, home = this.home.getBoundingClientRect(), { glass } = this.look(), r = m.spec.from instanceof Element ? m.spec.from.getBoundingClientRect() : m.spec.from, f = { x: r.left - home.left, y: r.top - home.top, w: r.width, h: r.height };
    const edge = 10, gap = glass ? 10 : 6, seen = visualViewport ? Math.min(home.height, visualViewport.height) : home.height, end = seen - edge, below = end - f.y - f.h - gap, above = f.y - gap - 6, most = Math.max(below, above, 120), s = m.list.style;
    s.maxHeight = `${most}px`; const high = m.list.offsetHeight, down = high <= below || below >= above, wide = Math.min(WIDE, home.width - 2 * edge);
    // towards the middle of the screen from what was pressed
    const x = Math.min(Math.max(edge, f.x + f.w / 2 > home.width / 2 ? f.x + f.w - wide : f.x), Math.max(edge, home.width - wide - edge)), y = Math.min(Math.max(6, down ? f.y + f.h + gap : f.y - gap - high), Math.max(6, end - high));
    m.box = { x, y, w: wide, h: high }; s.left = `${x}px`; s.top = `${y}px`; s.width = `${wide}px`; s.transformOrigin = `${Math.min(1, Math.max(0, (f.x + f.w / 2 - x) / wide)) * 100}% ${Math.min(1, Math.max(0, (f.y + f.h / 2 - y) / high)) * 100}%`;
  }

  private enter(m: Open): void {
    const { glass, expressive } = this.look();
    if (!glass) { if (!still()) { if (expressive) m.list.animate([{ transform: 'scale(.86, .5)' }, { transform: 'none' }], spring(0.75, 380)); m.list.animate([{ opacity: 0 }, { opacity: 1 }], expressive ? { duration: 130 } : { duration: 110 }); } return; }
    const from = m.spec.from instanceof Element ? m.spec.from : null, home = this.home.getBoundingClientRect(), r = from?.getBoundingClientRect() ?? (m.spec.from as DOMRect), pane = document.createElement('div'); pane.className = 'pt-goo';
    pane.innerHTML = '<div class="pt-goo-shade"><svg><path/></svg></div><div class="pt-goo-glass"></div><svg class="pt-goo-rim"><path/></svg>'; m.root.insertBefore(pane, m.list); m.glass = pane;
    const [shade, rim] = pane.querySelectorAll('path') as unknown as SVGPathElement[], face = pane.querySelector<HTMLElement>('.pt-goo-glass')!, dark = this.home.dataset.mode !== 'light';
    // what lies on the button is drawn again on the glass while it fades into the menu; the button hides its own meanwhile
    let copy: HTMLElement | null = null; if (from instanceof HTMLElement) { copy = document.createElement('div'); copy.className = 'pt-goo-face'; copy.setAttribute('aria-hidden', 'true'); copy.style.cssText = `left:${r.left - home.left}px;top:${r.top - home.top}px;width:${r.width}px;height:${r.height}px;gap:${getComputedStyle(from).gap}`; for (const c of from.childNodes) copy.append(c.cloneNode(true)); pane.append(copy); m.lent = from; from.classList.add('pt-lent'); }
    let bending = 'none', loose = 1; const wear = () => { const b = (dark ? 8 : 16) * (1 - loose) + 2 * loose; face.style.backdropFilter = `${bending === 'none' ? '' : `${bending} `}blur(${b.toFixed(1)}px) saturate(1.5)`; };
    if (bends()) m.lens = new Lens(24, 40, (f) => { bending = f; wear(); }, dark ? 'dark' : 'light');
    const goo = new Goo({ x: r.left - home.left, y: r.top - home.top, w: r.width, h: r.height }, m.box, parseFloat(getComputedStyle(m.list).borderTopLeftRadius) || 24, !!m.spec.glassy, (g) => {
      const room = g.room(), path = g.path; loose = g.loose(); face.style.left = `${room.x}px`; face.style.top = `${room.y}px`; face.style.width = `${room.w}px`; face.style.height = `${room.h}px`;
      // the glass is cut in its own room, the edge and the shadow are drawn in the window's
      face.style.clipPath = path ? `path("${moved(path, -room.x, -room.y)}")` : 'inset(50%)'; shade!.setAttribute('d', path); rim!.setAttribute('d', path); wear();
      const hole = pane.firstElementChild as HTMLElement; hole.style.clipPath = path ? `path(evenodd, "M-200 -200H${home.width + 200}V${home.height + 200}H-200z${path}")` : '';
      m.lens?.cut((x, y) => g.far(x, y), room, g.resting ? 2 : 5);
      if (copy) { const [x, y] = g.along(); copy.style.opacity = String(g.face()); copy.style.transform = `translate(${x}px, ${y}px)`; }
      const [x, y] = g.ride(); m.list.style.translate = g.resting ? '' : `${x}px ${y}px`; const b = m.box; m.list.style.clipPath = g.resting || !path ? '' : `path("${moved(path, -b.x - x, -b.y - y)}")`;
      for (const e of m.list.children as Iterable<HTMLElement>) { const i = parseFloat(e.style.getPropertyValue('--i')) || Math.max(0, [...m.list.children].indexOf(e)), a = g.row(i); e.style.opacity = a >= 1 ? '' : String(a); e.style.translate = a >= 1 ? '' : `0 ${(1 - a) * 6}px`; }
    });
    m.goo = goo; m.list.classList.add('pt-on-glass'); void goo.grow();
  }

  close(back = true): void {
    const m = this.now; if (!m || m.leaving) return; m.leaving = true; this.now = null; m.root.classList.add('pt-leaving'); m.root.inert = true;
    const gone = () => { m.lent?.classList.remove('pt-lent'); m.lens?.gone(); m.root.remove(); };
    if (back && m.back instanceof HTMLElement && m.back.isConnected) m.back.focus({ preventScroll: true });
    if (m.goo) void m.goo.shrink().then(gone); else if (still()) gone(); else { const ex = this.look().expressive; m.list.animate([{ opacity: 1 }, { opacity: 0, transform: ex ? 'scale(.86, .5)' : 'none' }], { duration: ex ? 170 : 90, fill: 'forwards' }).finished.then(gone, gone); }
    this.shut();
  }
  private keys(e: KeyboardEvent): void {
    const m = this.now; if (!m) return; const all = [...m.list.querySelectorAll<HTMLElement>('.pt-mi')], at = all.findIndex((x) => x.contains(document.activeElement)), to = (i: number) => { all[(i + all.length) % all.length]?.focus(); };
    const inside = (d: number) => { const b = [...(all[at]?.querySelectorAll<HTMLElement>('button') ?? [])]; if (b.length) b[d < 0 ? 0 : b.length - 1]!.click(); };
    const does: Record<string, () => void> = { ArrowDown: () => to(at + 1), ArrowUp: () => to(at < 0 ? -1 : at - 1), Home: () => to(0), End: () => to(-1), Escape: () => (m.under ? this.go(null) : this.close()), Tab: () => this.close(), ArrowRight: () => (all[at]?.getAttribute('aria-haspopup') ? all[at]!.click() : inside(1)), ArrowLeft: () => (m.under ? this.go(null) : inside(-1)) };
    const run = does[e.key]; if (run) { e.preventDefault(); e.stopPropagation(); run(); return; }
    if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey) { const c = e.key.toLowerCase(), i = [...all.slice(at + 1), ...all.slice(0, at + 1)].find((x) => x.textContent!.trim().toLowerCase().startsWith(c)); i?.focus(); }
  }
}
/** An outline of goo.ts's in other coordinates: only its big letters name places. */
function moved(path: string, x: number, y: number): string { return path.replace(/([ML])(-?[\d.]+) (-?[\d.]+)/g, (_, c: string, a: string, b: string) => `${c}${(+a + x).toFixed(2)} ${(+b + y).toFixed(2)}`); }
