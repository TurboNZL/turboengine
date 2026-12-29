// The window: the page, the bar above it, the page's own buttons, what runs, and the dock below, with what lies over them. What is in them comes from the core. The twin
// of the Compose painter's Frame.kt and Page.kt.
import { draw, h, spring, still, type Kid, type V } from './dom.ts';

/** The kit's springs that the style sheet plays by itself: damping, stiffness. */
const SPRINGS: [string, number, number][] = [['pill', 0.75, 420], ['drop', 0.72, 420], ['pop', 0.68, 420], ['rise', 0.78, 420], ['row-pop', 0.8, 380], ['corner', 0.6, 800], ['give', 0.55, 600]];
import { Desk, type J, type Kitchen } from './desk.ts';
import { dock, lensTo } from './dock.ts';
import { joining } from './join.ts';
import { lenses, touches } from './glass.ts';
import { settle } from './liquid.ts';
import { give } from './shapes.ts';
import { PALETTES, wear, wornPalette } from './theme.ts';
import { Menus } from './menu.ts';
import { button, chip, choosing, field, glyph, key, kit, line, parts, section } from './parts.ts';

/**
 * What the window needs of its app. `send`: an action for the core, with what was chosen and what is typed. `visit`: a place in the dock. `hush`: the message is over.
 * `wrong`: what is wrong with a typed code, or null. `emblem`: the app's sign, as a drawing that fills its room.
 */
export interface Host { kitchen: Omit<Kitchen, 'menu'>; send: (act: J, value: unknown, fields: Record<string, string>) => void; visit: (id: string) => void; hush: () => void; wrong: (code: string) => string | null; emblem: string }

interface Place { key: string; depth: number; tab: number }
const GAPS = { page: 14, top: 6 };

export class Frame {
  private root: HTMLElement; private host: Host; private k: Kitchen; private menus: Menus; private window: J | null = null; private said: J | null = null; private desk: Desk; private place: Place = { key: '', depth: 0, tab: 0 }; private over = new Map<string, Desk>(); private tops = new Map<string, number>(); private seen = ''; private asked = ''; private focus: Element | null = null; private queued = false; private turn = ''; private deskOf = ''; private look: string | undefined;
  constructor(box: HTMLElement, host: Host) {
    this.root = document.createElement('div'); this.root.className = 'pt'; box.append(this.root); this.host = host; this.k = { ...host.kitchen, menu: () => undefined }; this.menus = new Menus(this.root, () => this.k, () => undefined); this.desk = this.fresh();
    give(this.root); for (const [n, d, k] of SPRINGS) { const c = spring(d, k); this.root.style.setProperty(`--pt-${n}`, `${c.duration}ms ${c.easing}`); } touches(this.root); this.root.addEventListener('pointerdown', () => (this.down = true)); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => (this.down = false)); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => this.later());
    visualViewport?.addEventListener('resize', () => this.later()); this.root.addEventListener('focusin', () => this.later()); this.root.addEventListener('focusout', () => this.later());
    // the light follows a mouse, and a menu knows which page's desk it belongs to
    for (const t of ['play', 'pause', 'ended']) this.root.addEventListener(t, () => this.clear(), true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !this.menus.open) this.leave(); });
  }
  private fresh(): Desk { const d: Desk = new Desk({ ...this.k, menu: (m) => this.menus.show(m, d) }, this.host.send, () => this.later()); return d; }
  /**
   * The glass behind the bars: 'full', 'light' (nothing blurred behind them), or 'auto', which starts full and turns light only when scrolling is really slow. An
   * app that offers the choice sets this.
   */
  glass: 'auto' | 'full' | 'light' = 'auto';
  private slow = false; private watching = false;
  /** Frames are timed while a page scrolls; under 25 a second, twice over, is slow. */
  private watch(): void {
    if (this.watching || this.slow || this.glass !== 'auto' || this.root.dataset.look !== 'liquid') return;
    this.watching = true; const t: number[] = []; let last = 0;
    const f = (now: number) => { if (last) t.push(now - last); last = now; if (t.length < 24) return void requestAnimationFrame(f); t.sort((a, b) => a - b); if (t[12]! > 40) { if (++this.strikes >= 2) { this.slow = true; this.later(); } } else this.strikes = 0; setTimeout(() => (this.watching = false), 500); };
    requestAnimationFrame(f);
  }
  private strikes = 0;
  /** Glass never blurs a playing video: a bar or a lens with one behind it is drawn without blur for as long as that is so. */
  private clear(): void {
    const videos = [...this.root.querySelectorAll('video')].filter((v) => !v.paused && !v.ended).map((v) => v.getBoundingClientRect());
    for (const e of this.root.querySelectorAll<HTMLElement>('.pt-glass, .pt-dock')) { const r = e.getBoundingClientRect(); e.toggleAttribute('data-on-video', videos.some((v) => v.left < r.right && r.left < v.right && v.top < r.bottom && r.top < v.bottom)); }
  }
  private looks: { id: string }[] = []; private turnOf = 0; private touring = 0; private down = false; private left = 9;
  /** Nine seconds a look. It waits while a finger is down and while anything else goes on, and stands still for somebody who wants no motion. */
  private tour(on: boolean): void {
    this.looks = this.k.wearing().looks;
    if (!on) { clearInterval(this.touring); this.touring = 0; return; }
    if (this.touring || still()) return;
    this.left = 9;
    this.touring = window.setInterval(() => {
      if (!this.root.isConnected) return clearInterval(this.touring);
      if (this.down || document.hidden || this.desk.recall('join open', '')) { this.left = 9; return; }
      if ((this.left -= 0.25) > 0) return;
      this.left = 9; this.turnOf++; this.spread();
    }, 250);
  }
  /** The next look spreads over the one before, from the emblem out. */
  private spread(): void {
    const change = document.startViewTransition?.bind(document); if (!change) return this.draw();
    const heart = this.root.querySelector('.pt-heart')?.getBoundingClientRect(), x = heart ? heart.x + heart.width / 2 : innerWidth / 2, y = heart ? heart.y + heart.height / 2 : innerHeight / 3, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    void change(() => this.draw()).ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 1200, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }));
  }

  /** The core's window, and the message that is up now. */
  show(window: J | null, said: J | null = null): void { this.window = window; this.said = said; this.draw(); }
  /** The same again, once, when something small changed: a field, a turned heading, the look. */
  private later(): void { if (this.queued) return; this.queued = true; requestAnimationFrame(() => { this.queued = false; this.draw(); }); }
  /** What Escape does: the topmost thing goes. */
  private leave(): void { this.root.querySelector<HTMLElement>('.pt-layers > .pt-layer:not([data-leaving]):last-child [data-shut]')?.click(); }

  private draw(): void {
    const w = this.window; if (!w) return; const s = w.screen as J, worn = this.k.wearing();
    // nobody has chosen a look when they first connect: the first screen goes through all of them by itself (Connect.kt's Tour)
    const touring = !!s.join && !worn.style; this.tour(touring && s.join.step === 'welcome'); const look = worn.style || (s.join ? this.looks[this.turnOf % this.looks.length]!.id : 'liquid');
    wear(this.root, look, wornPalette(PALETTES, worn.palette, worn.follow || worn.palette === 'system', matchMedia('(prefers-color-scheme: dark)').matches));
    const ui = this.root.dataset.look!, glass = ui === 'liquid', apart = glass || ui === 'expressive';
    if (w.key !== this.deskOf) { this.deskOf = w.key; this.desk = this.fresh(); this.over.clear(); }
    this.root.toggleAttribute('data-light', this.glass === 'light' || (this.glass === 'auto' && this.slow));
    const tabs = (w.tabs ?? []) as J[], place: Place = { key: w.key, depth: w.depth ?? 0, tab: tabs.findIndex((t) => t.id === w.tab) }, was = this.place, right = place.depth !== was.depth ? place.depth > was.depth : place.tab >= was.tab, first = !was.key; this.place = place;
    const hand = document.activeElement, typing = matchMedia('(pointer: coarse)').matches && hand instanceof HTMLElement && this.root.contains(hand) && hand.matches('input:not([type=checkbox], [type=range]), textarea') && !!visualViewport && visualViewport.height < innerHeight * 0.8;
    const layers = this.layers(s), enter = (e: Element) => { if (!first && !still()) { e.animate([{ transform: `translateX(${right ? 20 : -20}%)` }, { transform: 'none' }], spring(0.9, 500)); e.animate([{ opacity: 0 }, { opacity: 1 }], 160); } this.scrolls(e as HTMLElement, w.key); };
    const join = s.join ? joining(s.join, this.desk, this.host.emblem, this.host.wrong, look) : null; if (join?.sheet) layers.push(this.sheet({ key: 'join', title: join.sheet.on['data-title'] }, null, join.sheet, join.close));
    const running = (w.running ?? []) as J[], foot = (s.foot ?? []) as J[], bar = (cls: string, ...kids: Kid[]) => h(`div.pt-bar.${cls}`, { key: cls, class: glass ? 'pt-glass' : '' }, kids);
    draw(this.root, [
      h('div.pt-stage', { key: 'stage', inert: layers.length > 0 },
        join ? h('main.pt-page.pt-first-page', { key: 'join' }, join.page) : h('main.pt-page', { key: w.key, leave: 110, made: enter }, h('div.pt-grid', { 'data-glide': '' }, this.page(s, place))),
        join ? null : h('header.pt-over-page', { key: `bar ${w.key}`, class: s.find || s.back ? '' : 'pt-empty' }, this.top(s, glass, apart)),
        h('div.pt-low', { key: 'low' }, h('div.pt-message', { role: 'status' }, this.said ? this.message(this.said, glass) : null),
          h('div.pt-kept', null, join ? null : [running.length && !typing ? bar('pt-running', running.map((l) => line(l, this.desk, String(l.id)))) : null, foot.length && !typing ? bar('pt-foot', this.foot(foot, this.desk)) : null, tabs.length && !typing && !s.full ? dock(tabs, w.tab, glass, this.k, this.host.visit) : null]))),
      h('div.pt-layers', { key: 'layers' }, layers)]);
    lensTo(this.root, tabs, w.tab, this.host.visit); this.menus.again(); settle(this.root); lenses(this.root, glass && !this.root.hasAttribute('data-light')); this.after(s, place, layers.length);
  }

  private page(s: J, at: Place): V[] {
    const d = this.desk, out: V[] = [], w = s.places as J | undefined, title = s.back ? '' : s.title, keys = [...((s.by_title ?? []) as J[]), ...(!s.find && !s.back ? ((s.tools ?? []) as J[]) : [])]; void at;
    if (title || keys.length) out.push(h('div.pt-heading', { key: 'title' }, h('h1.pt-headline.pt-grow', null, title), keys.map((k) => key(k, d, 44))));
    if (w) out.push(h('div.pt-chips.pt-side.pt-places', { key: 'places', role: 'group' }, (w.all as J[]).map((c) => chip(c.label, c.id === w.at, { key: c.id, 'aria-pressed': String(c.id === w.at), onclick: () => d.use(w.go, c.id) }))));
    if (s.top?.length) out.push(h('div.pt-stack.pt-cell', { key: 'top', style: '--gap:10px' }, parts(s.top, d)));
    (s.sections as J[]).forEach((x, i) => out.push(...section(x, i, w?.at ?? '', d))); return out;
  }
  private top(s: J, glass: boolean, apart: boolean): Kid {
    const d = this.desk, size = apart ? 50 : 44, tools = ((s.tools ?? []) as J[]).map((t) => key(t, d, size)), pane = glass ? 'pt-glass' : '';
    if (s.find) { const f = s.find as J, id = 'pt-find', turn = `${this.place.key} ${f.turn}`, now = d.fields[id] ?? f.text; if (turn !== this.turn) { this.turn = turn; delete d.fields[id]; } const text = turn === this.turn ? d.fields[id] ?? f.text : now;
      const set = (t: string) => { d.fields[id] = t; d.use(f.live, t); d.again(); };
      return h('div.pt-top', { key: `find` }, apart ? null : h('span.pt-emblem-small', { html: this.host.emblem }), h('div.pt-find', { class: pane, role: 'search' }, apart ? h('span.pt-emblem-small', { html: this.host.emblem }) : null, kit('find', 18, 'pt-muted'),
        h('input', { type: 'text', inputmode: 'search', enterkeyhint: 'search', 'aria-label': f.hint, placeholder: f.hint, autocomplete: 'off', spellcheck: 'false', value: text, oninput: (e: Event) => set((e.target as HTMLInputElement).value), onkeydown: (e: KeyboardEvent) => { if (e.key === 'Enter') { (e.target as HTMLElement).blur(); d.use(f.enter); } } }), text ? h('button.pt-clear', { key: 'clear', type: 'button', 'aria-label': f.clear, onclick: (e: Event) => { set(''); (e.target as Element).closest('.pt-find')?.querySelector('input')?.focus(); } }, kit('x', 18)) : null), tools); }
    if (!s.back) return null;
    return h('div.pt-top', { key: 'back' }, h('button.pt-key.pt-full', { type: 'button', 'aria-label': this.k.words.back, title: this.k.words.back, style: `--size:${size}px`, onclick: () => d.use(s.back) }, kit('back', Math.round(size * 0.46))), s.title ? h('h1.pt-name-bar.pt-title-medium', { class: pane }, h('span', null, s.title)) : h('span.pt-grow', null), tools);
  }
  private foot(all: J[], d: Desk): Kid[] { return all.map((p) => (p.part === 'buttons' ? (p.buttons as J[]).map((b) => button(b, d, { class: 'pt-grow' })) : h('span.pt-grow.pt-label.pt-muted.pt-centre', null, p.text))); }
  private message(m: J, glass: boolean): V { return h('div.pt-notice', { key: m.text, leave: 160, class: glass ? 'pt-glass pt-thick' : '', onclick: () => this.host.hush() }, h('span.pt-grow', null, m.text), m.undo ? h('button.pt-btn.pt-primary', { type: 'button', onclick: (e: Event) => { e.stopPropagation(); this.host.hush(); this.host.send(m.undo, null, {}); } }, this.k.words.undo) : null); }

  // ---------- what lies over the page ----------
  /** The page's sheet, the question an action asks first, and the one the core has open. A sheet keeps its fields apart from the page's. */
  private layers(s: J): V[] {
    const out: V[] = [], x = s.sheet as J | undefined; for (const k of this.over.keys()) if (k !== `sheet ${x?.key}`) this.over.delete(k);
    if (x) { const name = `sheet ${x.key}`; let d = this.over.get(name); if (!d) this.over.set(name, (d = this.fresh())); out.push(this.sheet(x, d, null, () => d.use(x.close))); if (d.waiting) out.push(this.waiting(d)); }
    if (this.desk.waiting) out.push(this.waiting(this.desk));
    for (const d of [this.desk, ...this.over.values()]) { const k = d.picking; if (k) { const done = () => { d.picking = null; d.again(); }; out.push(this.sheet({ key: 'picking', title: k.label }, null, choosing(k, d, done), done)); } }
    const o = s.asking as J | undefined; if (o) out.push(this.question(o.ask, this.desk, 'asking', () => this.desk.answer(o.no, null, o.ask), () => this.desk.answer(o.yes, null, o.ask)));
    return out;
  }
  private sheet(x: J, d: Desk | null, body: V | null, shut: () => void): V {
    let from: number | null = null, by = 0, last = 0, speed = 0; const pane = (e: Event) => (e.currentTarget as Element ?? e.target as Element).closest<HTMLElement>('.pt-sheet')!;
    const end = (e: PointerEvent) => { if (from == null) return; from = null; const p = pane(e); if (by > p.offsetHeight * 0.3 || speed > 0.7) shut(); else { p.animate([{ translate: `0 ${by}px` }, { translate: '0 0' }], spring(1, 500)); p.style.translate = ''; } };
    const drag = { onpointerdown: (e: PointerEvent) => { if ((e.target as Element).closest('button')) return; from = e.clientY; by = speed = 0; last = e.timeStamp; try { (e.target as Element).setPointerCapture(e.pointerId); } catch { /* the pointer is gone already */ } }, onpointermove: (e: PointerEvent) => { if (from == null) return; const n = Math.max(0, e.clientY - from); speed = (n - by) / Math.max(1, e.timeStamp - last); last = e.timeStamp; by = n; pane(e).style.translate = `0 ${n}px`; }, onpointerup: end, onpointercancel: end };
    return h('div.pt-layer', { key: `sheet ${x.key}`, leave: 210 }, h('div.pt-shade', { 'data-shut': '', onclick: shut }), h('div.pt-sheet', { class: this.root.dataset.look === 'liquid' ? 'pt-glass pt-thick' : '', role: 'dialog', 'aria-modal': 'true', 'aria-label': x.title, tabindex: -1 }, h('div.pt-grip', drag, h('i', null), h('div.pt-sheet-top', null, h('h2.pt-large-title.pt-grow', null, x.title), x.button && d ? button(x.button, d) : null)), h('div.pt-sheet-body', null, body ?? parts(x.parts, d!)), x.foot?.length && d ? h('div.pt-sheet-foot', null, this.foot(x.foot, d)) : null));
  }
  private waiting(d: Desk): V { const { act, value } = d.waiting!; return this.question(act.ask, d, `ask ${act.ask.title ?? act.ask.text}`, () => { d.waiting = null; d.again(); }, () => d.answer(act, value, act.ask)); }
  private question(q: J, d: Desk, name: string, no: () => void, yes: () => void): V {
    const f = q.field as J | undefined, i = q.icon ? this.k.icon(q.icon) : null, empty = f != null && !(d.fields[f.id] ?? f.text).trim();
    const signed = !!i && (this.root.dataset.look === 'liquid' || this.root.dataset.look === 'expressive');
    return h('div.pt-layer.pt-middle', { key: name, leave: 150 }, h('div.pt-shade', { 'data-shut': '', onclick: no }), h('div.pt-ask', { role: 'alertdialog', 'aria-modal': 'true', 'aria-label': q.title || q.text, tabindex: -1, class: [i ? 'pt-signed' : '', this.root.dataset.look === 'liquid' ? 'pt-glass pt-thick' : ''].join(' ') }, signed ? h('span.pt-ask-sign', { class: q.bad ? 'pt-bad' : '' }, glyph(i!, this.root.dataset.look === 'liquid' ? 26 : 30)) : null, q.title ? h('h2.pt-ask-title', null, q.title) : null, h('div.pt-stack.pt-ask-body', { style: '--gap:12px' }, q.text ? h('p.pt-body', null, q.text) : null, f ? field(f, d) : null),
      h('div.pt-ask-keys', null, button({ label: q.no || this.k.words.cancel, tone: 'plain', enabled: true }, d, { key: 'no', onclick: no }), button({ label: q.yes, tone: q.bad ? 'bad' : 'strong', enabled: !empty }, d, { key: 'yes', onclick: yes }))));
  }

  // ---------- once it is drawn ----------
  private after(s: J, at: Place, layers: number): void {
    const stage = this.root.querySelector<HTMLElement>('.pt-stage')!, page = stage.querySelector<HTMLElement>('.pt-page:not([data-leaving])')!, head = stage.querySelector<HTMLElement>('.pt-over-page:not([data-leaving])'), low = stage.querySelector<HTMLElement>('.pt-kept')!;
    page.style.setProperty('--over', `${(head && !head.classList.contains('pt-empty') ? head.offsetHeight : 0) + GAPS.top}px`); page.style.setProperty('--under', `${low.offsetHeight + GAPS.page}px`);
    // the chosen place within the page is brought into sight, and its page starts at the top
    const places = page.querySelector<HTMLElement>('.pt-places'), on = places?.querySelector<HTMLElement>('.pt-on'); if (places && on && this.seen !== `${at.key} ${s.places.at}`) { const same = this.seen.startsWith(`${at.key} `); this.seen = `${at.key} ${s.places.at}`; places.scrollTo({ left: on.offsetLeft - (places.clientWidth - on.offsetWidth) / 2, behavior: same && !still() ? 'smooth' : 'instant' }); if (same) page.scrollTo({ top: 0, behavior: 'instant' }); }
    if (s.look && this.look !== `${at.key} ${s.look}`) { const to = page.querySelector<HTMLElement>(`[data-section="${CSS.escape(s.look)}"]`); if (to) page.scrollTo({ top: to.offsetTop - 90, behavior: still() ? 'instant' : 'smooth' }); } this.look = `${at.key} ${s.look ?? ''}`;
    this.more(page); this.clear();
    // what opens takes the focus, and gives it back when it goes
    const top = this.root.querySelector<HTMLElement>('.pt-layers > .pt-layer:not([data-leaving]):last-child'), name = layers && top ? top.querySelector('[aria-modal]')?.getAttribute('aria-label') ?? '' : '';
    for (const l of this.root.querySelectorAll<HTMLElement>('.pt-layers > .pt-layer:not([data-leaving])')) l.inert = l !== top;
    if (name !== this.asked) { if (name && !this.asked) this.focus = this.focus?.isConnected ? this.focus : document.activeElement; this.asked = name; if (name) (top!.querySelector<HTMLElement>('.pt-ask input, .pt-ask textarea') ?? top!.querySelector<HTMLElement>('[aria-modal]'))?.focus({ preventScroll: true }); else { if (this.focus instanceof HTMLElement && this.focus.isConnected) this.focus.focus({ preventScroll: true }); this.focus = null; } }
  }
  private scrolls(e: HTMLElement, name: string): void { requestAnimationFrame(() => { e.scrollTop = this.tops.get(name) ?? 0; }); e.addEventListener('scroll', () => { if (e.dataset.leaving == null) { this.tops.set(name, e.scrollTop); this.watch(); this.clear(); this.more(e); } }, { passive: true }); }
  private grown = '';
  /** Near the end the core is asked for more, once for each length the list has had. */
  private more(e: HTMLElement): void { const s = this.window?.screen as J; if (!s?.more || e.scrollTop + e.clientHeight * 2 < e.scrollHeight) return; const n = (s.sections as J[]).reduce((a, x) => a + (x.parts?.length ?? 0), 0), name = `${this.place.key} ${s.places?.at ?? ''} ${n}`; if (n && name !== this.grown) { this.grown = name; this.desk.use(s.more); } }
}
