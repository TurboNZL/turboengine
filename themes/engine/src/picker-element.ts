import { getEngine } from './index.ts';
import type { Picker, ThemeOption } from './picker.ts';
import type { Appearance } from './types.ts';
import { enhanceSelects } from './select.ts';
import { effectiveUi, legacyUi, prefersDark } from './device.ts';
import { resolveTheme, themeStyle } from './theme.ts';

/**
 * <turbo-themes-picker>: the appearance settings of every TurboNZL app. One tag, no framework. This is the full design (the one TurboMusic
 * shows), and the only one: a live preview of a small app, then Look, then Colours, with the wallpaper and theme updates folded away.
 *
 *   <turbo-themes-picker></turbo-themes-picker>             the whole panel
 *   <turbo-themes-picker floating></turbo-themes-picker>    a small button in the corner that opens it
 *   sections="ui,theme"                                     which parts to show: ui (Look), theme (Colours), wallpaper, updates
 *
 * Hovering or focusing a choice changes only the preview; a click keeps it. Colours are round swatches with no names (aria-label "Colour n"),
 * with a Dark / Light switch and a "Follow my device's light or dark" button. The choices are drawn at fixed sizes in the system face, so
 * picking a look never moves them. Everything it does is in createPicker() (picker.ts), so an app may draw the same panel itself (TurboMusic
 * does, in React, to add its Layout row), but it should look like this one.
 * Events: `tt-change` (detail: the new Appearance) after the user changes something. Property: `.picker` is the controller.
 */
const SECTIONS = ['ui', 'theme', 'wallpaper', 'updates'] as const;
type Section = (typeof SECTIONS)[number];
type Tone = 'dark' | 'light';
type Swatch = ThemeOption & { colors: NonNullable<ThemeOption['colors']> };

/** The preview is drawn at this size and scaled to fit, so nothing in it wraps or clips whatever the width. */
const W = 760, H = 430;
/** On a narrow container the preview is a tall phone-shaped mock beside the options (it used to be a wide grey box that slid down the page with you). */
const PW = 340, PH = 680;
const COVERS = ['#6d28d9', '#0e7490', '#b45309', '#be185d'];

const STYLE_ID = 'turbothemes-picker-css';
const CSS = `
turbo-themes-picker { display: block; color: hsl(var(--fg)); container-type: inline-size; }
turbo-themes-picker .tt-panel { display: grid; gap: 1rem; padding: 1rem; box-sizing: border-box; max-width: 100%; }
turbo-themes-picker .tt-main { display: grid; gap: 1rem; min-width: 0; }
turbo-themes-picker .tt-view { position: sticky; top: 0; z-index: 1; align-self: start; justify-self: center; width: 100%; max-width: 19rem; padding: 0.25rem 0 0.5rem;
  background: hsl(var(--bg) / 0.9); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
@container (min-width: 44rem) {
  turbo-themes-picker .tt-main.tt-has-preview { grid-template-columns: minmax(0, 1fr) minmax(0, 25rem); gap: 1.5rem; }
  turbo-themes-picker .tt-main.tt-has-preview > .tt-view { order: 2; top: 0.75rem; max-width: none; padding: 0; background: transparent; backdrop-filter: none; -webkit-backdrop-filter: none; }
}
@container (max-width: 43.99rem) {
  turbo-themes-picker .tt-main.tt-has-preview { grid-template-columns: minmax(0, 1fr) 8.75rem; gap: 0.75rem; align-items: start; }
  turbo-themes-picker .tt-main.tt-has-preview > .tt-view { order: 2; top: 0.5rem; max-width: none; padding: 0; background: transparent; backdrop-filter: none; -webkit-backdrop-filter: none; }
  turbo-themes-picker .tt-main.tt-has-preview .tt-about { font-size: 0.6875rem; min-height: 0; }
  turbo-themes-picker .tt-main.tt-has-preview { --tt-pad: 0.35rem; }
  turbo-themes-picker .tt-main.tt-has-preview .tt-tile { padding-left: 0.3rem; padding-right: 0.3rem; font-size: 0.8125rem; min-width: 0; }
}
turbo-themes-picker .tt-frame-box { width: 100%; overflow: hidden; border-radius: var(--radius, 8px); }
turbo-themes-picker .tt-frame-box > iframe { display: block; border: 0; pointer-events: none; transform-origin: 0 0; }
turbo-themes-picker .tt-about { margin: 0.4rem 0 0; min-height: 3.2em; font: 0.75rem/1.35 system-ui, sans-serif; color: hsl(var(--muted)); }
turbo-themes-picker .tt-about b { color: hsl(var(--fg)); font-weight: 600; }
turbo-themes-picker .tt-choices { display: grid; gap: 1.25rem; min-width: 0; align-content: start; font: 0.875rem/1.35 system-ui, sans-serif; overflow-anchor: none; }
turbo-themes-picker .tt-sec { display: grid; gap: 0.5rem; min-width: 0; }
turbo-themes-picker .tt-sec > h3 { margin: 0; font-size: 0.875rem; font-weight: 600; }
turbo-themes-picker .tt-sec > .tt-sub { margin: -0.4rem 0 0; font-size: 0.75rem; color: hsl(var(--muted)); }
turbo-themes-picker .tt-row { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; }
turbo-themes-picker .tt-tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.375rem; }
@container (min-width: 30rem) { turbo-themes-picker .tt-tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
turbo-themes-picker .tt-tile { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; height: 2.75rem; min-width: 0; padding: 0 0.75rem; text-align: left; cursor: pointer;
  font: 500 0.875rem/1 system-ui, sans-serif; color: inherit; background: hsl(var(--raised) / 0.4); border: 1px solid hsl(var(--line)); border-radius: 0.5rem; transition: border-color 0.15s; }
turbo-themes-picker .tt-tile > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
turbo-themes-picker .tt-tile:hover, turbo-themes-picker .tt-tile:focus-visible { border-color: hsl(var(--accent)); outline: none; }
turbo-themes-picker .tt-tile[aria-checked="true"] { border-color: hsl(var(--accent)); box-shadow: 0 0 0 1px hsl(var(--accent)); }
turbo-themes-picker .tt-check { flex: none; color: hsl(var(--accent)); }
turbo-themes-picker .tt-pill { display: inline-flex; align-items: center; gap: 0.25rem; height: 2rem; box-sizing: border-box; padding: 0.125rem; border: 1px solid hsl(var(--line)); border-radius: 9999px;
  background: transparent; color: inherit; cursor: pointer; font: 0.75rem/1 system-ui, sans-serif; }
turbo-themes-picker .tt-pill > span { display: inline-flex; align-items: center; gap: 0.25rem; height: 100%; padding: 0 0.625rem; border-radius: 9999px; color: hsl(var(--muted)); transition: background-color 0.15s, color 0.15s; }
turbo-themes-picker .tt-pill > span.tt-on { background: hsl(var(--accent)); color: hsl(var(--accent-fg, var(--bg))); }
turbo-themes-picker .tt-pill:focus-visible, turbo-themes-picker .tt-follow:focus-visible { outline: 2px solid hsl(var(--accent)); outline-offset: 2px; }
turbo-themes-picker .tt-follow { height: 2rem; padding: 0 0.75rem; cursor: pointer; font: 500 0.75rem/1 system-ui, sans-serif; color: inherit; background: hsl(var(--raised) / 0.4); border: 1px solid hsl(var(--line)); border-radius: 0.5rem; }
turbo-themes-picker .tt-follow[aria-pressed="true"] { background: hsl(var(--accent)); border-color: hsl(var(--accent)); color: hsl(var(--accent-fg, var(--bg))); }
turbo-themes-picker .tt-swatches { display: flex; flex-wrap: wrap; align-content: flex-start; gap: 0.75rem; min-height: 3.5rem; padding: 0.25rem; }
turbo-themes-picker .tt-swatch { position: relative; flex: none; width: 2.25rem; height: 2.25rem; padding: 0; overflow: hidden; cursor: pointer; border-radius: 9999px; border: 2px solid hsl(var(--line));
  background: linear-gradient(90deg, var(--sw-a) 50%, var(--sw-b) 50%); transition: box-shadow 0.15s, border-color 0.15s; }
turbo-themes-picker .tt-swatch:hover, turbo-themes-picker .tt-swatch:focus-visible { border-color: hsl(var(--accent)); outline: none; }
turbo-themes-picker .tt-swatch[aria-checked="true"] { border-color: hsl(var(--fg)); box-shadow: 0 0 0 2px hsl(var(--bg)), 0 0 0 4px hsl(var(--accent)); }
turbo-themes-picker .tt-more { border: 1px solid hsl(var(--line)); border-radius: var(--radius, 8px); padding: 0.75rem 1rem; font: 0.875rem/1.35 system-ui, sans-serif; }
turbo-themes-picker .tt-more > summary { font-weight: 600; }
turbo-themes-picker .tt-more-body { display: grid; gap: 1.25rem; margin-top: 0.75rem; }
turbo-themes-picker .tt-hint { margin: 0; color: hsl(var(--muted)); font-size: 0.75rem; }
turbo-themes-picker label.tt-inline { display: flex; align-items: center; gap: 0.5rem; }
turbo-themes-picker label.tt-field { display: grid; gap: 0.25rem; }
turbo-themes-picker label.tt-field > span { display: flex; justify-content: space-between; }
turbo-themes-picker input[type="range"] { width: 100%; }
turbo-themes-picker .tt-float { position: fixed; right: 1rem; bottom: 1rem; z-index: 2147483000; display: grid; justify-items: end; gap: 0.5rem; }
turbo-themes-picker .tt-float .tt-pop { width: min(30rem, calc(100vw - 2rem)); max-height: min(40rem, calc(100vh - 6rem)); overflow: auto; }
turbo-themes-picker .tt-float .tt-pop[hidden] { display: none; }
`;

/** The small app drawn in the preview. It lives in its own document (an iframe), so the page's own look cannot mix into it. */
const MOCK_CSS = `
html, body { margin: 0; background: transparent; }
.tt-mock { position: relative; width: ${W}px; height: ${H}px; display: flex; flex-direction: column; overflow: hidden; user-select: none; pointer-events: none;
  background: hsl(var(--bg)); color: hsl(var(--fg)); border: 1px solid hsl(var(--line)); box-sizing: border-box; font-size: 14px; line-height: 1.35; }
.tt-mock * { box-sizing: border-box; }
.tt-mock .m-top { display: flex; flex: none; align-items: center; gap: 12px; padding: 10px 16px; }
.tt-mock .m-name { font-size: 16px; font-weight: 700; }
.tt-mock .m-search { flex: 1; padding-top: 6px; padding-bottom: 6px; color: hsl(var(--muted)); }
.tt-mock .m-mid { display: flex; flex: 1; min-height: 0; }
.tt-mock .m-side { display: flex; flex: none; flex-direction: column; gap: 4px; width: 144px; padding: 8px; }
.tt-mock .bt-nav { padding: 6px 12px; font-weight: 500; }
.tt-mock .m-body { flex: 1; min-width: 0; padding: 16px; overflow: hidden; display: grid; gap: 12px; align-content: start; }
.tt-mock .m-head { display: flex; align-items: center; justify-content: space-between; }
.tt-mock h2 { margin: 0; font-size: 20px; font-weight: 700; }
.tt-mock .m-btns { display: flex; gap: 6px; }
.tt-mock.tt-tall { width: ${PW}px; height: ${PH}px; }
.tt-mock .m-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.tt-mock .m-tabs { flex: none; display: flex; justify-content: space-around; padding: 8px 6px 14px; position: static; }
.tt-mock .m-tabs .bt-tab { font-size: 13px; padding: 6px 8px; }
.tt-mock .m-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.tt-mock .m-cover { aspect-ratio: 5 / 3; border-radius: var(--radius); }
.tt-mock .m-cap { margin-top: 6px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tt-mock .card { overflow: hidden; }
.tt-mock .bt-row { display: flex; align-items: center; gap: 12px; padding: 8px 12px; }
.tt-mock .m-grow { flex: 1; min-width: 0; }
.tt-mock .m-small { font-size: 12px; color: hsl(var(--muted)); }
.tt-mock .m-num { font-weight: 700; color: hsl(var(--top, var(--accent))); font-variant-numeric: tabular-nums; }
.tt-mock .bt-menu { position: absolute; right: 24px; top: 160px; width: 144px; padding: 4px 0; }
.tt-mock .bt-menu > div { padding: 6px 12px; }
.tt-mock .bt-menu > div:first-child { background: hsl(var(--accent) / 0.2); }
.tt-mock .m-bar { display: flex; flex: none; align-items: center; gap: 12px; padding: 10px 16px; }
.tt-mock .m-bar.m-float { margin: 0 12px 12px; border-radius: 30px; }
.tt-mock .m-art { width: 36px; height: 36px; flex: none; border-radius: var(--radius); }
.tt-mock .m-now { width: 144px; min-width: 0; }
.tt-mock .m-bar .bt-range { flex: 1; min-width: 0; height: 4px; }
`;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> & { class?: string } = {}, ...kids: (Node | string | null | false)[]): HTMLElementTagNameMap[K] => {
  const { class: cls, ...rest } = props as { class?: string };
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  Object.assign(n, rest);
  for (const k of kids) if (k) n.append(k);
  return n;
};

const SVG = 'http://www.w3.org/2000/svg';
const ICONS = {
  check: ['M20 6 9 17l-5-5'],
  moon: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'],
  sun: ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z', 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'],
};
/** A small line icon, drawn with paths so it needs no icon font. */
function icon(name: keyof typeof ICONS, size = 12, cls = '') {
  const s = document.createElementNS(SVG, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: String(size), height: String(size), fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) s.setAttribute(k, v);
  if (cls) s.setAttribute('class', cls);
  for (const d of ICONS[name]) { const p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); s.append(p); }
  return s;
}

// no DOM on a server or in a plain Node test: importing the engine there must still work
const Base = (typeof HTMLElement !== 'undefined' ? HTMLElement : class {}) as typeof HTMLElement;

export class TurboThemesPicker extends Base {
  picker!: Picker;
  private off: (() => void)[] = [];
  private busy = false;
  private open = false;
  private moreOpen = false;
  private message = '';
  /** which colours the swatches show; follows the kept colour until the user flips the switch */
  private tone: Tone | null = null;
  /** what the preview shows instead of the kept look, while the pointer or focus is on a choice */
  private hover: { theme: string | null; ui: string | null } = { theme: null, ui: null };
  private seen: { app: unknown; rev: number } | null = null;
  private frame: HTMLIFrameElement | null = null;
  private about: HTMLElement | null = null;

  connectedCallback() {
    if (!document.getElementById(STYLE_ID)) { const s = el('style'); s.id = STYLE_ID; s.textContent = CSS; document.head.appendChild(s); }
    this.picker = getEngine().picker();
    this.off.push(this.picker.subscribe(() => {
      const st = this.picker.getState();
      if (this.busy || (this.seen && this.seen.app === st.appearance && this.seen.rev === st.revision)) return;
      this.render();
    }));
    // a themed drop-down's list lives on <body> (select.ts), outside this element, but it belongs to the picker: choosing a row must not count as clicking away
    const close = (e: Event) => { if (this.open && this.hasAttribute('floating') && !this.contains(e.target as Node) && !(e.target as Element).closest?.('.themed-select-menu.ts-in-picker')) { this.open = false; this.render(); } };
    document.addEventListener('pointerdown', close, true);
    this.off.push(() => document.removeEventListener('pointerdown', close, true));
    // a theme update replaces the page's stylesheets: the preview keeps its copy of them current
    if (typeof MutationObserver !== 'undefined') {
      const mo = new MutationObserver(() => this.copyStyles());
      mo.observe(document.head, { childList: true, subtree: true, characterData: true });
      this.off.push(() => mo.disconnect());
    }
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => this.fit());
      ro.observe(this);
      this.off.push(() => ro.disconnect());
    }
    this.render();
  }
  disconnectedCallback() { this.off.forEach((f) => f()); this.off = []; }
  static get observedAttributes() { return ['sections', 'floating']; }
  attributeChangedCallback() { if (this.isConnected && this.picker) this.render(); }

  private wanted(): Section[] {
    const a = this.getAttribute('sections');
    if (!a) return [...SECTIONS];
    return a.split(',').map((x) => x.trim()).filter((x): x is Section => (SECTIONS as readonly string[]).includes(x));
  }

  private changed(patch: Partial<Appearance>) {
    this.hover = { theme: null, ui: null };
    this.picker.set(patch);
    this.dispatchEvent(new CustomEvent('tt-change', { detail: this.picker.getState().appearance, bubbles: true }));
  }

  private render() {
    const st = this.picker.getState();
    this.seen = { app: st.appearance, rev: st.revision };
    const body = this.panel();
    this.replaceChildren();
    if (!this.hasAttribute('floating')) this.append(body);
    else {
      const pop = el('div', { class: 'card tt-pop' }, body);
      pop.hidden = !this.open;
      const btn = el('button', { class: 'btn', type: 'button', textContent: this.getAttribute('label') ?? 'Appearance' });
      btn.setAttribute('aria-expanded', String(this.open));
      btn.addEventListener('click', () => { this.open = !this.open; this.render(); });
      this.append(el('div', { class: 'tt-float' }, pop, btn));
    }
    this.startFrame();
    enhanceSelects(this); // any drop-down is drawn by the look, never by the operating system (select.ts)
  }

  private panel(): HTMLElement {
    const secs = this.wanted();
    const root = el('div', { class: 'tt-panel' });
    const withPreview = secs.includes('ui') || secs.includes('theme');
    this.frame = null; this.about = null;
    if (withPreview) {
      const choices = el('div', { class: 'tt-choices' });
      if (secs.includes('ui')) choices.append(this.lookSection());
      if (secs.includes('theme')) choices.append(this.colourSection());
      root.append(el('div', { class: 'tt-main tt-has-preview' }, this.previewBox(), choices));
    }
    const extra: HTMLElement[] = [];
    if (secs.includes('wallpaper')) extra.push(this.wallpaperSection());
    if (secs.includes('updates')) extra.push(this.updatesSection());
    if (extra.length && withPreview) {
      const d = el('details', { class: 'tt-more' }, el('summary', { textContent: 'Theme updates and test options' }), el('div', { class: 'tt-more-body' }, ...extra));
      d.open = this.moreOpen;
      d.addEventListener('toggle', () => { this.moreOpen = d.open; });
      root.append(d);
    } else if (extra.length) root.append(el('div', { class: 'tt-choices' }, ...extra));
    return root;
  }

  // ---- the preview -------------------------------------------------------------------------------------------------------------------

  private previewBox() {
    const frame = el('iframe', { title: 'Preview', tabIndex: -1 });
    frame.setAttribute('aria-hidden', 'true');
    frame.style.width = `${W}px`; frame.style.height = `${H}px`;
    this.frame = frame;
    const box = el('div', { class: 'tt-frame-box' }, frame);
    box.setAttribute('role', 'img'); box.setAttribute('aria-label', 'Preview of the selected look');
    this.about = el('p', { class: 'tt-about' });
    this.about.setAttribute('aria-live', 'polite');
    this.describe();
    return el('div', { class: 'tt-view' }, box, this.about);
  }

  /** Writes the mock into the iframe once the iframe is in the page. */
  private startFrame() {
    const d = this.frame?.contentDocument; if (!d) return;
    d.open(); d.write('<!doctype html><html><head></head><body></body></html>'); d.close();
    const own = d.createElement('style'); own.textContent = MOCK_CSS; own.setAttribute('data-own', ''); d.head.appendChild(own);
    this.copyStyles();
    d.body.appendChild(this.mock(d));
    this.drawPreview();
    this.fit();
  }

  /** The iframe gets a copy of every stylesheet of the page (but the picker's own), so the mock wears the real look. */
  private copyStyles() {
    const d = this.frame?.contentDocument; if (!d?.head) return;
    d.head.querySelectorAll('[data-copy]').forEach((n) => n.remove());
    const own = d.head.querySelector('[data-own]');
    document.head.querySelectorAll('style, link[rel="stylesheet"]').forEach((n) => {
      if ((n as HTMLElement).id === STYLE_ID) return;
      const c = n.cloneNode(true) as HTMLElement; c.setAttribute('data-copy', ''); d.head.insertBefore(c, own);
    });
  }

  private shape: 'wide' | 'tall' = 'wide';
  private wantShape(): 'wide' | 'tall' { return this.clientWidth > 0 && this.clientWidth < 704 ? 'tall' : 'wide'; }

  private fit() {
    const f = this.frame; const box = f?.parentElement; if (!f || !box) return;
    const want = this.wantShape();
    if (want !== this.shape) { // the container crossed the breakpoint: draw the other mock
      this.shape = want;
      const d = f.contentDocument;
      if (d?.body) { d.body.replaceChildren(this.mock(d)); this.drawPreview(); }
    }
    const tall = this.shape === 'tall', w = tall ? PW : W, h = tall ? PH : H;
    f.style.width = `${w}px`; f.style.height = `${h}px`;
    const scale = Math.min(1, Math.max(0.2, (box.clientWidth || w * 0.4) / w));
    f.style.transform = `scale(${scale})`;
    box.style.height = `${Math.round(h * scale)}px`;
  }

  /** What the preview shows: the choice under the pointer, else the kept one. Hover changes only the preview, never the page. */
  private drawPreview() {
    const d = this.frame?.contentDocument; if (!d?.documentElement) return;
    const a = this.picker.getState().appearance;
    const theme = this.hover.theme ?? a.theme;
    const ui = effectiveUi(this.hover.ui ?? a.ui);
    const def = resolveTheme(theme);
    const h = d.documentElement;
    h.setAttribute('data-theme', def.id); h.setAttribute('data-ui', ui); h.setAttribute('data-mode', def.dark ? 'dark' : 'light');
    const g = document.documentElement.getAttribute('data-glass'); if (g) h.setAttribute('data-glass', g); else h.removeAttribute('data-glass');
    h.removeAttribute('style');
    for (const [k, v] of Object.entries(themeStyle(theme) as Record<string, string>)) h.style.setProperty(k, String(v));
    d.querySelector('.m-bar')?.classList.toggle('m-float', ui === 'liquid');
    this.describe();
  }

  private describe() {
    if (!this.about) return;
    const id = this.hover.ui ?? this.picker.getState().appearance.ui;
    const s = this.picker.styles().find((x) => x.id === id);
    this.about.replaceChildren();
    if (s) this.about.append(el('b', { textContent: `${s.label}.` }), ` ${s.description}${s.isAuto ? ` On this device that is ${this.picker.device().name}.` : ''}`);
  }

  private setHover(p: Partial<{ theme: string | null; ui: string | null }>) { this.hover = { ...this.hover, ...p }; this.drawPreview(); }

  /** A small generic app: a top bar, a list of pages, tiles, a card of rows, a menu and a bar with a slider. It names no app. */
  private mock(d: Document) {
    if (this.shape === 'tall') return this.mockTall(d);
    const m = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text?: string) => { const n = d.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
    const top = m('div', 'bt-top m-top');
    top.append(m('span', 'm-name', 'App'), m('div', 'input m-search', 'Search'), m('span', 'btn btn-accent', 'Add'));
    const side = m('div', 'bt-side bt-shell m-side');
    ['Home', 'Library', 'Explore', 'Stats'].forEach((p, i) => { const n = m('span', 'bt-nav', p); if (i === 1) n.setAttribute('aria-current', 'page'); side.append(n); });
    const btns = m('div', 'm-btns'); btns.append(m('span', 'btn btn-accent', 'Open'), m('span', 'btn', 'Share'));
    const head = m('div', 'm-head'); head.append(m('h2', '', 'Library'), btns);
    const grid = m('div', 'm-grid');
    ['First', 'Second', 'Third', 'Fourth'].forEach((t, i) => {
      const cover = m('div', 'm-cover'); cover.style.background = `linear-gradient(135deg, ${COVERS[i]}, ${COVERS[(i + 1) % 4]}99)`;
      const c = m('div'); c.append(cover, m('div', 'm-cap', t)); grid.append(c);
    });
    const card = m('div', 'card');
    [['First item', 'A short note', '9.4'], ['Second item', 'Another note', '8.7']].forEach(([t, s, n], i) => {
      const text = m('div', 'm-grow'); text.append(m('div', '', t), m('div', 'm-small', s));
      const row = m('div', i === 0 ? 'bt-row bt-row-current' : 'bt-row'); row.append(text, m('span', 'chip', 'Tag'), m('span', 'm-num', n)); card.append(row);
    });
    const body = m('div', 'm-body'); body.append(head, grid, card);
    const menu = m('div', 'bt-menu'); ['Open', 'Add to list', 'Edit'].forEach((t) => menu.append(m('div', '', t)));
    const mid = m('div', 'm-mid'); mid.append(side, body, menu);
    const art = m('div', 'm-art'); art.style.background = `linear-gradient(135deg, ${COVERS[0]}, ${COVERS[1]})`;
    const now = m('div', 'm-now'); now.append(m('div', '', 'First item'), m('div', 'm-small', 'A short note'));
    const range = m('input', 'bt-range'); range.type = 'range'; range.value = '42'; range.tabIndex = -1; range.style.setProperty('--p', '42%');
    const bar = m('div', 'bt-top m-bar'); bar.append(art, now, range, m('span', 'btn btn-accent', 'Pause'));
    const root = m('div', 'tt-mock'); root.append(top, mid, bar);
    return root;
  }

  /** The same generic app as a phone: a top bar, a heading, tiles and a card of rows, and a bottom tab bar. */
  private mockTall(d: Document) {
    const m = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text?: string) => { const n = d.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
    const top = m('div', 'bt-top m-top'); top.append(m('span', 'm-name', 'App'), m('div', 'input m-search', 'Search'));
    const head = m('div', 'm-head'); head.append(m('h2', '', 'Library'), m('span', 'btn btn-accent', 'Open'));
    const grid = m('div', 'm-grid m-grid-2');
    ['First', 'Second', 'Third', 'Fourth'].forEach((t, i) => {
      const cover = m('div', 'm-cover'); cover.style.background = `linear-gradient(135deg, ${COVERS[i]}, ${COVERS[(i + 1) % 4]}99)`;
      const c = m('div'); c.append(cover, m('div', 'm-cap', t)); grid.append(c);
    });
    const card = m('div', 'card');
    [['First item', 'A short note', '9.4'], ['Second item', 'Another note', '8.7'], ['Third item', 'One more', '8.1']].forEach(([t, s, n], i) => {
      const text = m('div', 'm-grow'); text.append(m('div', '', t), m('div', 'm-small', s));
      const row = m('div', i === 0 ? 'bt-row bt-row-current' : 'bt-row'); row.append(text, m('span', 'm-num', n)); card.append(row);
    });
    const body = m('div', 'm-body'); body.append(head, grid, card);
    const bar = m('div', 'bt-tabbar bt-shell m-tabs');
    ['Home', 'Library', 'Explore', 'Stats'].forEach((p, i) => { const n = m('span', 'bt-tab', p); if (i === 1) n.setAttribute('aria-current', 'page'); bar.append(n); });
    const root = m('div', 'tt-mock tt-tall'); root.append(top, body, bar);
    return root;
  }

  // ---- the choices -------------------------------------------------------------------------------------------------------------------

  private section(title: string, sub: string | null, ...kids: (Node | null)[]) {
    const s = el('div', { class: 'tt-sec' }, el('h3', { textContent: title }), sub ? el('p', { class: 'tt-sub', textContent: sub }) : null);
    for (const k of kids) if (k) s.append(k);
    return s;
  }

  private tile(label: string, selected: boolean, onClick: () => void, onEnter: () => void, onLeave: () => void) {
    const b = el('button', { class: 'tt-tile', type: 'button' }, el('span', { textContent: label }));
    if (selected) b.append(icon('check', 14, 'tt-check'));
    b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(selected));
    b.addEventListener('click', onClick);
    b.addEventListener('mouseenter', onEnter); b.addEventListener('focus', onEnter);
    b.addEventListener('mouseleave', onLeave); b.addEventListener('blur', onLeave);
    return b;
  }

  private lookSection() {
    const p = this.picker, cur = p.getState().appearance;
    const grid = el('div', { class: 'tt-tiles', role: 'radiogroup' });
    grid.setAttribute('aria-label', 'Look');
    grid.addEventListener('mouseleave', () => this.setHover({ ui: null }));
    for (const s of p.styles()) grid.append(this.tile(s.label, s.id === legacyUi(cur.ui), () => this.changed({ ui: s.id }), () => this.setHover({ ui: s.id }), () => this.setHover({ ui: null })));
    const ui = effectiveUi(cur.ui);
    // the Clear/Real glass choice belongs to Liquid Glass only (TurboViewer owner, 2026-12-12: it showed on other looks too)
    const glass = ui === 'liquid' ? this.glassRow(cur.glass ?? 'real') : null;
    return this.section('Look', 'The shape, type and motion of everything. Hover to preview, click to keep.', grid, glass, this.matchingButton());
  }

  private glassRow(v: 'clear' | 'real') {
    const sw = el('button', { class: 'tt-pill', type: 'button' });
    sw.setAttribute('role', 'switch'); sw.setAttribute('aria-checked', String(v === 'real')); sw.setAttribute('aria-label', 'Real glass');
    for (const g of ['clear', 'real'] as const) sw.append(el('span', { class: v === g ? 'tt-on' : '', textContent: g === 'clear' ? 'Clear glass' : 'Real glass' }));
    sw.addEventListener('click', () => this.changed({ glass: v === 'real' ? 'clear' : 'real' }));
    return el('div', { class: 'tt-row' }, sw);
  }

  /** Some looks come with colours made for them. The button names no colour: colours have no names. */
  private matchingButton() {
    const m = this.picker.matchingTheme();
    if (!m || m === this.picker.getState().appearance.theme) return null;
    const b = el('button', { class: 'tt-follow', type: 'button', textContent: 'Use the colours made for this look' });
    b.addEventListener('click', () => { this.hover = { theme: null, ui: null }; this.picker.useMatchingTheme(); this.dispatchEvent(new CustomEvent('tt-change', { detail: this.picker.getState().appearance, bubbles: true })); });
    b.addEventListener('mouseenter', () => this.setHover({ theme: m })); b.addEventListener('focus', () => this.setHover({ theme: m }));
    b.addEventListener('mouseleave', () => this.setHover({ theme: null })); b.addEventListener('blur', () => this.setHover({ theme: null }));
    return el('div', { class: 'tt-row' }, b);
  }

  private colourSection() {
    const p = this.picker, cur = p.getState().appearance;
    const all = p.themes();
    const tone: Tone = this.tone ?? (resolveTheme(cur.theme).dark === false ? 'light' : 'dark');
    const flip = () => {
      const next: Tone = tone === 'dark' ? 'light' : 'dark';
      this.tone = next;
      const twin = all.find((t) => t.id === cur.theme)?.pair;
      if (twin && all.find((t) => t.id === twin)?.dark === (next === 'dark')) this.changed({ theme: twin });
      else this.render();
    };
    const sw = el('button', { class: 'tt-pill', type: 'button' });
    sw.setAttribute('role', 'switch'); sw.setAttribute('aria-checked', String(tone === 'light')); sw.setAttribute('aria-label', 'Light colours');
    for (const t of ['dark', 'light'] as const) sw.append(el('span', { class: tone === t ? 'tt-on' : '' }, icon(t === 'dark' ? 'moon' : 'sun'), t === 'dark' ? 'Dark' : 'Light'));
    sw.addEventListener('click', flip);
    const follow = el('button', { class: 'tt-follow', type: 'button', textContent: "Follow my device's light or dark" });
    follow.setAttribute('aria-pressed', String(!!cur.follow || cur.theme === 'system'));
    // keeps the chosen colour and only follows light/dark (it used to switch to the default colours, which people read as a bug)
    follow.addEventListener('click', () => this.changed({ follow: !(cur.follow || cur.theme === 'system'), ...(cur.theme === 'system' ? { theme: all.find((t) => t.dark === prefersDark() && t.colors)?.id ?? cur.theme } : {}) }));
    const wrap = el('div', { class: 'tt-swatches', role: 'radiogroup' });
    wrap.setAttribute('aria-label', 'Colours');
    wrap.addEventListener('mouseleave', () => this.setHover({ theme: null }));
    all.filter((t): t is Swatch => !!t.colors && t.dark === (tone === 'dark')).forEach((t, i) => wrap.append(this.swatch(t, i + 1, t.id === cur.theme)));
    return this.section('Colours', 'Any colour works with any look.', el('div', { class: 'tt-row' }, sw, follow), wrap);
  }

  /** A round swatch with no text and no name: the colour's background and accent. */
  private swatch(t: Swatch, n: number, selected: boolean) {
    const b = el('button', { class: 'tt-swatch', type: 'button' });
    b.setAttribute('role', 'radio'); b.setAttribute('aria-label', `Colour ${n}`); b.setAttribute('aria-checked', String(selected));
    b.dataset.theme = t.id;
    b.style.setProperty('--sw-a', t.colors.bg); b.style.setProperty('--sw-b', t.colors.accent);
    b.addEventListener('click', () => this.changed({ theme: t.id }));
    b.addEventListener('mouseenter', () => this.setHover({ theme: t.id })); b.addEventListener('focus', () => this.setHover({ theme: t.id }));
    b.addEventListener('blur', () => this.setHover({ theme: null }));
    return b;
  }

  private wallpaperSection() {
    const p = this.picker, a = p.getState().appearance;
    const on = el('input', { type: 'checkbox', checked: !!a.wallpaper });
    on.addEventListener('change', () => this.changed({ wallpaper: on.checked }));
    const check = el('label', { class: 'tt-inline' }, on, 'Show a wallpaper');
    const pct = Math.round((a.wallpaperDarkness ?? 0.3) * 100);
    const value = el('span', { class: 'tt-hint', textContent: `${pct}%` });
    const dark = el('input', { type: 'range', min: '0', max: '90', value: String(pct), class: 'bt-range bt-hit' });
    dark.style.setProperty('--p', `${(pct / 90) * 100}%`);
    dark.setAttribute('aria-label', 'Wallpaper darkness');
    dark.addEventListener('input', () => {
      const v = Number(dark.value); value.textContent = `${v}%`; dark.style.setProperty('--p', `${(v / 90) * 100}%`);
      this.busy = true; this.changed({ wallpaperDarkness: v / 100 }); this.busy = false;
    });
    const file = el('input', { type: 'file', accept: 'image/*', hidden: true });
    file.addEventListener('change', async () => {
      const f = file.files?.[0]; if (!f) return;
      try { await p.wallpaper.setCustom(f); this.message = ''; } catch (e) { this.message = e instanceof Error ? e.message : 'Could not load that image'; this.render(); }
    });
    const load = el('label', { class: 'btn' }, p.wallpaper.hasCustom() ? 'Choose another picture' : 'Use my own picture', file);
    const row = el('div', { class: 'tt-row' }, load);
    if (p.wallpaper.hasCustom()) {
      const own = el('button', { class: 'btn', type: 'button', textContent: a.wallpaperCustom ? 'Use the theme wallpaper' : 'Use my picture' });
      own.addEventListener('click', () => this.changed({ wallpaperCustom: !a.wallpaperCustom }));
      const rm = el('button', { class: 'btn', type: 'button', textContent: 'Remove my picture' });
      rm.addEventListener('click', () => p.wallpaper.clearCustom());
      row.append(own, rm);
    }
    return this.section('Wallpaper', null, check,
      a.wallpaper ? el('label', { class: 'tt-field' }, el('span', {}, 'Darkness', value), dark) : null,
      a.wallpaper ? row : null,
      this.message ? el('p', { class: 'tt-hint', textContent: this.message }) : null);
  }

  private updatesSection() {
    const p = this.picker, v = p.version();
    const status = el('span', { class: 'tt-hint', textContent: `${v.origin === 'downloaded' ? 'Downloaded' : 'Built-in'} themes ${v.hash}` });
    const btn = el('button', { class: 'btn', type: 'button', textContent: 'Check for newer themes' });
    btn.addEventListener('click', async () => { btn.disabled = true; status.textContent = 'Checking…'; const r = await p.checkForUpdates(); status.textContent = r.message; btn.disabled = false; });
    return this.section('Theme updates', null, el('div', { class: 'tt-row' }, btn, status));
  }
}

/** Registers <turbo-themes-picker>. Safe to call more than once. start({ picker: true }) does it. */
export function definePicker() {
  if (typeof customElements === 'undefined' || customElements.get('turbo-themes-picker')) return;
  customElements.define('turbo-themes-picker', TurboThemesPicker);
}
