// The shared painter for the web: draws what an app's core describes (the engine's `screens` module), each kind of part once. It is the Compose painter's twin
// (compose-kit, turbonzl/kit/paint and the kit's controls), ported one by one: the same parts, shapes, sizes, colours and movements. Nothing is taken from the web's old
// themes; paint.css draws every one of them.
import { h, type Kid, type Props, type V } from './dom.ts';
import { say, steady, type Desk, type J } from './desk.ts';
import type { Edges, Lettering, MarkKind, PartKind, SetKind, Spread, Tone, Typing } from './names.ts';
import { mapOf } from './map.ts';
import { lookOf } from './theme.ts';
import { slider, toggle } from './liquid.ts';

const MARK: Record<MarkKind, string> = { none: '', good: 'pt-good', warn: 'pt-warn', bad: 'pt-bad', accent: 'pt-accent' };
export const mark = (o: J): string => MARK[(o.mark ?? 'none') as MarkKind];

// ---------- small things ----------
/** What the kit draws by itself, whatever icons the app has (Lucide, ISC licence). */
const KIT = { scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>', check: '<path d="M20 6 9 17l-5-5"/>', dots: '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>', down: '<path d="m6 9 6 6 6-6"/>', back: '<path d="m12 19-7-7 7-7M19 12H5"/>', less: '<path d="M5 12h14"/>', more: '<path d="M5 12h14M12 5v14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', find: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.300-4.300"/>' };
export const glyph = (inside: string, size: number, cls = ''): V => h('svg.pt-ic', { class: cls, viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': 'true', html: inside });
export const kit = (name: keyof typeof KIT, size: number, cls = ''): V => glyph(KIT[name], size, cls);
const icon = (d: Desk, name: string | undefined, size: number, cls = ''): V | null => { const i = name ? d.k.icon(name) : null; return i ? glyph(i, size, cls) : null; };

/** What opens a menu: a right click, a held finger, or the menu key of a keyboard. */
function held(menu: J[] | undefined, title: string, d: Desk): Props {
  if (!menu) return {}; keepLive(menu, `held ${title}`, d);
  const open = (x: number, y: number) => { const r = 21; d.k.menu({ from: new DOMRect(x - r, y - r, r * 2, r * 2), items: () => LIVE.get(d)?.get(`held ${title}`) ?? menu, title }); };
  let wait = 0; const stop = () => clearTimeout(wait);
  return {
    oncontextmenu: (e: MouseEvent) => { e.preventDefault(); e.stopPropagation(); stop(); const b = (e.currentTarget as Element ?? e.target as Element).getBoundingClientRect(); open(e.clientX || b.left + b.width / 2, e.clientY || b.top + b.height / 2); },
    // Safari on a phone has no context menu of its own to stand in for
    onpointerdown: (e: PointerEvent) => { if (e.pointerType === 'touch') { stop(); wait = window.setTimeout(() => open(e.clientX, e.clientY), 480); } }, onpointerup: stop, onpointercancel: stop, onpointermove: (e: PointerEvent) => { if (Math.abs(e.movementX) + Math.abs(e.movementY) > 6) stop(); },
  };
}
/** Opens the menu a button has. The next description changes the lines where they are. */
function opens(menu: J[], name: string, d: Desk, glassy: boolean): Props { keepLive(menu, name, d); return { 'aria-haspopup': 'menu', onclick: (e: MouseEvent) => d.k.menu({ from: (e.target as Element).closest('button')!, items: () => LIVE.get(d)?.get(name) ?? menu, glassy }) }; }
const LIVE = new WeakMap<Desk, Map<string, J[]>>();
function keepLive(menu: J[], name: string, d: Desk): void { let all = LIVE.get(d); if (!all) LIVE.set(d, (all = new Map())); all.set(name, menu); }

export function button(b: J, d: Desk, more: Props = {}, value?: unknown): V {
  const tone = b.tone as Tone;
  return h('button.pt-btn', { key: more.key ?? b.label, type: 'button', disabled: !b.enabled, onclick: () => d.use(b.act, value), ...more, class: [tone === 'strong' ? 'pt-primary' : '', tone === 'bad' ? 'pt-bad' : '', b.wide ? 'pt-wide' : '', more.class].filter(Boolean).join(' ') }, icon(d, b.icon, 18), h('span', null, b.label));
}
export const chip = (label: string, on: boolean, more: Props, lead?: Kid): V => h('button.pt-chip', { type: 'button', ...more, class: [on ? 'pt-on' : '', more.class].filter(Boolean).join(' ') }, lead, h('span', null, label));

/** A key with only its icon, or with a word beside it. With a menu it opens that. */
export function key(o: J, d: Desk, size = 40, bare = false): V | null {
  const name = String(o.label), lit = !!o.on, draw = (lit ? d.k.icon(`${o.icon}Filled`) : null) ?? d.k.icon(o.icon); if (!draw) return null;
  const does: Props = { key: name, type: 'button', disabled: !o.enabled, ...(o.menu ? opens(o.menu, name, d, !bare && !o.word) : { onclick: () => d.use(o.act) }) };
  const bad = o.bad && !lit ? 'pt-bad' : ''; // red on the accent cannot be read
  if (o.word && bare) return h('button.pt-quiet', { ...does, class: `${bad}${lit ? ' pt-accent' : ''}`, 'aria-label': `${name} ${o.word}`, style: `min-height:${size}px` }, glyph(draw, 17), h('span', null, o.word));
  if (o.word) return chip(o.word, lit, { ...does, 'aria-label': `${name} ${o.word}`, class: bad }, glyph(draw, 17));
  return h('button.pt-key', { ...does, 'aria-label': name, title: name, style: `--size:${size}px`, class: [lit ? 'pt-on' : '', bare ? 'pt-bare' : 'pt-full', bad].filter(Boolean).join(' ') }, glyph(draw, Math.round(size * 0.46)));
}
const SAID: Record<Tone, [string, string]> = { plain: ['p', 'pt-body'], strong: ['p', 'pt-body pt-strong'], quiet: ['p', 'pt-medium pt-muted'], title: ['h3', 'pt-small-title pt-over'], big: ['h2', 'pt-headline'], figure: ['p', 'pt-figure pt-accent'], warn: ['p', 'pt-medium pt-warn'], bad: ['p', 'pt-medium pt-bad'] };
const small = (t: string, cls = ''): V | null => (t ? h('small.pt-note', { class: cls }, t) : null);

/** Less, a number that can also be typed, more. */
export function amount(a: J, d: Desk, size = 38): V {
  const w = d.k.words, side = (act: J | undefined, name: string, sign: 'less' | 'more') => h('button.pt-key.pt-bare', { key: sign, type: 'button', disabled: !act, 'aria-label': say(name, a.of), style: `--size:${size}px`, onclick: () => d.use(act) }, kit(sign, Math.round(size * 0.46)));
  const enter = (e: Event) => { const i = e.target as HTMLInputElement, t = i.value.trim(); if (t && t !== a.text) d.use(a.set, t); else i.value = a.text; };
  return h('span.pt-amount', { key: 'amount' }, side(a.less, w.less, 'less'),
    h('span.pt-number', null, a.set ? h('input', { value: a.text, inputmode: 'decimal', 'aria-label': `${a.of}: ${a.text} ${a.unit ?? ''}`.trim(), autocomplete: 'off', onfocus: (e: Event) => (e.target as HTMLInputElement).select(), onblur: enter, onkeydown: (e: KeyboardEvent) => { if (e.key === 'Enter') (e.target as HTMLElement).blur(); } }) : h('b', null, a.text), small(a.unit)),
    side(a.more, w.more, 'more'));
}
/** A picture, or what stands in for one that is not there: an icon, or the first letter of its name. */
function picture(o: J, d: Desk, cls: string): V {
  return h('span.pt-pic', { key: 'picture', class: `${cls}${o.round ? ' pt-round' : ''}` }, o.name ? h('i', { 'aria-hidden': 'true' }, String(o.name).slice(0, 1).toUpperCase()) : icon(d, o.icon, 24, 'pt-faint'), o.url ? h('img', { src: o.url, alt: '', loading: 'lazy', draggable: 'false', onerror: (e: Event) => (e.target as HTMLElement).style.setProperty('display', 'none'), onload: (e: Event) => (e.target as HTMLElement).style.removeProperty('display') }) : null);
}
/** A line as wide as its share. */
const filled = (share: number, high: number, faint = true): V => h('span.pt-fill', { class: faint ? 'pt-back' : '', style: `--share:${Math.min(1, Math.max(0, share)) * 100}%;height:${high}px` }, h('i', null));
const dots = (menu: J[], title: string, d: Desk): V => h('button.pt-key.pt-bare.pt-dots', { key: 'dots', type: 'button', 'aria-label': say(d.k.words.change, title), style: '--size:40px', ...opens(menu, `dots ${title}`, d, false) }, kit('dots', 18));

// ---------- the one row ----------
/** `alone`: it stands on the page by itself or in a list of rows, and has a ground of its own (`first`, `last`: which corners are round); without that it lies in a card. */
export function line(l: J, d: Desk, name: string, alone?: { first: boolean; last: boolean }): V {
  const w = d.k.words, m = mark(l), can = l.ticked != null, buttons = (l.buttons ?? []) as J[], keys = (l.keys ?? []) as J[], pic = l.picture as J | undefined;
  const below = buttons.length + keys.length + (l.amount ? 3 : 0) + (l.value ? 1 : 0) > 4; // it would leave the words no room
  const beside = l.long && l.note && can;
  const inner: Kid[] = [
    can ? h('span.pt-tick', { key: 'tick', class: l.ticked ? 'pt-on' : '', role: 'img', 'aria-label': l.ticked ? w.ticked : w.not_ticked }, h('i', null, kit('check', 17))) : null,
    l.rank ? h('span.pt-rank', null, l.rank) : null,
    // a full dot is known, a ring is a guess
    m && l.mark !== 'accent' ? h('i.pt-dot', { class: `${m}${l.guess ? ' pt-guess' : ''}` }) : null,
    pic ? picture(pic, d, 'pt-lead') : null, icon(d, l.icon, 18, 'pt-accent pt-lead-ic'),
    h('span.pt-words', null,
      h('span.pt-first', null, h('span.pt-name', { class: l.long ? 'pt-long' : l.amount || pic ? 'pt-two' : 'pt-one' }, l.lead ? h('b', null, `${l.lead} `) : null, l.title, beside ? h('span.pt-muted', null, `, ${l.note}`) : null), l.badge ? h('span.pt-badge', null, l.badge) : null),
      l.note && !beside ? small(l.note, l.long ? 'pt-three' : pic ? 'pt-two' : 'pt-one') : null, l.share != null ? filled(l.share, 4, false) : null),
    l.value ? h('span.pt-value', { class: l.mark === 'accent' ? 'pt-accent' : '' }, l.value) : null];
  const ends = [l.amount ? amount(l.amount, d) : null, ...buttons.map((b) => button(Object.create(b, { wide: { value: false } }), d)), ...keys.map((k) => key(k, d, 40, true))];
  // the dots show that there is a menu, where nothing else stands at the end
  const more = l.menu && !l.value && !l.amount && !buttons.length && !keys.length ? dots(l.menu, l.title, d) : null;
  return h('div.pt-row', { key: name, class: [alone ? 'pt-surface pt-alone' : '', alone?.first ? 'pt-top' : '', alone?.last ? 'pt-end' : '', l.act ? 'pt-press' : '', pic && alone ? 'pt-pictured' : '', l.dim ? 'pt-dim' : '', l.ticked ? 'pt-done' : '', below ? 'pt-tall' : ''].filter(Boolean).join(' '), ...held(l.menu, l.title, d) },
    l.act ? h('button.pt-media', { type: 'button', onclick: () => d.use(l.act) }, inner) : h('div.pt-media', null, inner), h('span.pt-ends', null, ends, more));
}
function tile(o: J, d: Desk, name: string, cls = ''): V {
  const p = o.picture as J | undefined;
  return h('div.pt-surface.pt-tile', { key: name, class: `${cls}${o.act ? ' pt-press' : ''}`, ...held(o.menu, o.title, d) },
    p ? h('span.pt-cover', { class: p.round ? 'pt-face' : '' }, picture(p, d, 'pt-whole'), o.badge ? h('span.pt-on-pic', { class: mark(o) }, o.badge) : null, o.share != null ? filled(o.share, 4) : null) : null,
    h('span.pt-under', null, o.by ? whose(o.by, d, 34) : null, h('span.pt-words', null, h(o.act ? 'button.pt-tile-name' : 'span.pt-tile-name', { type: o.act ? 'button' : null, onclick: o.act ? () => d.use(o.act) : null }, o.title), h('small.pt-note.pt-two', null, o.note ?? '')), o.menu ? dots(o.menu, o.title, d) : null));
}
/** Whose it is: a picture that can be pressed by itself. */
const whose = (o: J, d: Desk, size: number): V => h('button.pt-whose', { type: 'button', 'aria-label': o.label, style: `--size:${size}px`, onclick: () => d.use(o.act) }, picture(Object.create(o.picture, { round: { value: true } }), d, 'pt-whole'));
function sign(o: J, d: Desk): V | null { const i = icon(d, o.icon, 13); return i ? h('span.pt-sign', { class: mark(o) || 'pt-muted', role: o.shown ? null : 'img', 'aria-label': o.shown ? null : o.label }, i, o.shown ? small(o.label) : null) : null; }
const spans = (all: J[] | undefined, d: Desk): Kid[] => (all ?? []).map((x) => (x.act ? h('button.pt-link', { type: 'button', class: x.bold ? 'pt-bold' : '', onclick: () => d.use(x.act) }, x.text) : x.bold ? h('b', null, x.text) : x.text));

function remark(o: J, d: Desk, name: string): V {
  const f = o.fold as J | undefined;
  return h('div.pt-remark', { key: name, class: o.inset ? 'pt-inset' : '', ...held(o.menu, o.name, d) }, o.by ? whose(o.by, d, 36) : null, h('div.pt-words', null,
    o.above ? sign(o.above, d) : null, h('span.pt-first', null, h('b.pt-who', { class: o.strong ? 'pt-accent' : '' }, o.name), small(o.note)), h('p.pt-medium', null, spans(o.spans, d)),
    o.keys || o.signs ? h('div.pt-keys', null, (o.keys ?? []).map((k: J) => key(k, d, 36, true)), (o.signs ?? []).map((x: J) => sign(x, d))) : null,
    f ? h('button.pt-more', { type: 'button', 'aria-expanded': f.open == null ? null : String(!!f.open), onclick: () => d.use(f.act) }, f.open != null ? kit('down', 14, f.open ? 'pt-turned' : '') : null, f.label) : null));
}
/** Whether there is more than fits is only known once it is laid out. */
function prose(o: J, d: Desk, name: string): V {
  const id = `prose ${name}`, open = d.recall(`${id} open`, false), cut = d.recall(`${id} cut`, false);
  const look = (e: Element) => requestAnimationFrame(() => { if (o.lines && !d.recall(`${id} open`, false)) d.note(`${id} cut`, e.scrollHeight > e.clientHeight + 1); });
  return h('div.pt-prose', { key: name }, h('p.pt-medium', { class: o.lines && !open ? 'pt-cut' : '', style: `--lines:${o.lines}`, made: look }, spans(o.spans, d)), cut || open ? h('button.pt-more', { type: 'button', onclick: () => d.note(`${id} open`, !open) }, open ? d.k.words.show_less : d.k.words.show_more) : null);
}

// ---------- the parts ----------
/** Parts under each other. Rows that follow each other stand together, without the room between other parts. */
export function parts(all: J[] | undefined, d: Desk): V[] {
  const names = steady(all ?? []), out: V[] = []; let i = 0;
  while (all && i < all.length) {
    if (all[i]!.part !== 'line') { const v = part(all[i]!, d, names[i]!); if (v) out.push(v); i++; continue; }
    const from = i, rows: V[] = []; while (i < all.length && all[i]!.part === 'line') { rows.push(line(all[i]!, d, names[i]!)); i++; } out.push(h('div.pt-rows', { key: `rows ${names[from]}`, 'data-glide': '' }, rows));
  }
  return out;
}

const KEYS: Record<Typing, Props> = { words: { autocapitalize: 'sentences' }, title: { autocapitalize: 'words' }, number: { inputmode: 'decimal' }, address: { inputmode: 'url', autocapitalize: 'none', spellcheck: 'false' }, secret: { type: 'password', autocapitalize: 'none', spellcheck: 'false' }, code: { autocapitalize: 'none', spellcheck: 'false' } };
/** `live` is sent with every change, `left` when it is left or Enter is pressed and the text differs. */
export function field(f: J, d: Desk, live?: J, left?: J): V {
  const id = f.id as string, many = f.lines > 1, now = d.fields[id] ?? f.text, name = `field-${id}`.replace(/\s/g, '-');
  const on: Props = { ...KEYS[f.kind as Typing], id: name, value: now, placeholder: ' ', autocomplete: 'off', oninput: (e: Event) => { d.fields[id] = (e.target as HTMLInputElement).value; if (live) d.use(live, d.fields[id]); else d.again(); }, onblur: () => { const t = d.fields[id]?.trim(); if (left && t != null && t !== f.text) d.use(left, t); }, onkeydown: (e: KeyboardEvent) => { if (left && !many && e.key === 'Enter') (e.target as HTMLElement).blur(); } };
  return h('span.pt-field', { key: name, class: many ? 'pt-many' : '' }, many ? h('textarea.pt-input', { ...on, rows: f.lines }) : h('input.pt-input', { type: 'text', ...on }), h('label', { for: name }, f.label));
}

const SPREAD: Record<Spread, string> = { chips: 'pt-chips', line: 'pt-chips pt-side', tiles: 'pt-pairs', pill: 'pt-pill' };
function choices(p: J, d: Desk, name: string): V {
  const on = p.on as string[], look = lookOf(d.k.wearing().style), set = (p.set === 'pill' && !look.glass && look.id !== 'expressive' ? 'chips' : p.set) as Spread, all = p.options as J[], beside = p.beside ? button(p.beside, d) : null;
  // whether one or several can be on is only heard
  const heard = (yes: boolean): Props => ({ role: p.many ? 'checkbox' : 'radio', 'aria-checked': String(yes) });
  const one = (o: J): V => { const yes = on.includes(o.id), does = { key: o.id, ...heard(yes), onclick: () => d.use(p.act, o.id) };
    return set === 'tiles' ? h('button.pt-pair', { type: 'button', ...does, class: yes ? 'pt-on' : '' }, h('span', null, o.label), yes ? kit('check', 16, 'pt-accent') : null) : set === 'pill' ? h('button.pt-seg', { type: 'button', ...does, class: yes ? 'pt-on' : '', style: `--wide:${o.label.length > 10 ? 1.7 : 1}` }, h('span', null, o.label)) : chip(o.label, yes, does); };
  const lit = all.findIndex((o) => on.includes(o.id)), wide = all.map((o) => (o.label.length > 10 ? 1.7 : 1)), whole = wide.reduce((a, b) => a + b, 0);
  const group = h('div', { key: 'all', class: SPREAD[set], role: p.many ? 'group' : 'radiogroup', style: set === 'pill' && lit >= 0 ? `--at-n:${wide.slice(0, lit).reduce((a, b) => a + b, 0) / whole};--part-n:${wide[lit]! / whole}` : null }, set === 'pill' && lit >= 0 ? h('i.pt-drop', { 'aria-hidden': 'true' }) : null, all.map(one), set === 'chips' || set === 'line' ? beside : null);
  return h('div.pt-stack', { key: name, style: '--gap:8px' }, group, set === 'tiles' || set === 'pill' ? beside : null);
}
/** Few choices open a menu; a list with headings opens a sheet that scrolls, as the kit's Picker does. */
function pick(p: J, d: Desk, name: string): V {
  const all = p.options as J[], now = all.find((o) => o.id === p.on)?.label ?? p.on;
  const items = (): J[] => all.map((o) => ({ label: o.label, on: o.id === p.on, act: p.act, value: o.id }));
  return h('div.pt-line', { key: name }, h('span.pt-medium.pt-grow', null, p.label), all.some((o) => o.group)
    ? h('button.pt-btn', { type: 'button', 'aria-label': `${p.label}: ${now}`, 'aria-haspopup': 'dialog', onclick: () => { d.picking = p; d.again(); } }, h('span', null, now))
    : h('button.pt-chip.pt-pick', { type: 'button', 'aria-label': `${p.label}: ${now}`, ...opens(items(), `pick ${p.label}`, d, true) }, h('span', null, now), kit('down', 16)));
}
/** What that sheet holds: the choices under their headings, the chosen one ticked. */
export function choosing(p: J, d: Desk, done: () => void): V {
  let group = '';
  return h('div.pt-choosing', null, (p.options as J[]).map((o) => { const head = o.group !== group ? (group = o.group) : ''; return [head ? h('h3.pt-group', { key: `group ${head}` }, head) : null, h('button.pt-choice', { key: o.id, type: 'button', role: 'radio', 'aria-checked': String(o.id === p.on), onclick: () => { done(); d.use(p.act, o.id); } }, h('span.pt-body.pt-grow', null, o.label), o.id === p.on ? h('span.pt-accent', { role: 'img', 'aria-label': d.k.words.chosen }, kit('check', 18)) : null)]; }));
}
const swatch = (o: { id: string; label: string; colour: string; inner?: string }, on: boolean, run: () => void): V => h('button.pt-swatch', { key: o.id, type: 'button', role: 'radio', 'aria-checked': String(on), 'aria-label': o.label, class: on ? 'pt-on' : '', onclick: run }, h('i', { style: `background:${o.inner ? `linear-gradient(90deg, ${o.colour} 50%, ${o.inner} 50%)` : o.colour}` }));
const number = (n: J): V => h('div', null, h('b.pt-large-title', null, n.big), small(n.small));

/** The look being worn, in small: a search field with a key, a title, a few lines with a word beside them, and a menu. */
const sample = (p: J, key: string, d: Desk): V => h('div.pt-sample', { role: 'img', 'aria-label': d.k.words.preview }, h('div.pt-sample-bar', { 'aria-hidden': 'true' }, h('span', null, p.search), h('b', null, key)), h('strong', { 'aria-hidden': 'true' }, p.title),
  h('div.pt-sample-two', { 'aria-hidden': 'true' }, h('div.pt-stack', { style: '--gap:calc(var(--gap-look) * .6)' }, (p.lines as [string, string][]).map(([a, b]) => h('span.pt-surface', null, h('i', null), h('span', null, a), h('em', null, b)))), h('div.pt-sample-menu', null, (p.menu as string[]).map((m) => h('span', null, m)))));

/** The panel that changes the look. The twin of the colour you wear comes along when light turns to dark; choosing for yourself stops following the device. */
function appearance(p: J, d: Desk, name: string): V {
  const w = d.k.words, x = d.k.wearing(), device = matchMedia('(prefers-color-scheme: dark)').matches, own = x.palettes.find((c) => c.id === x.palette) ?? x.palettes[0]!;
  const twin = (dark: boolean) => (own.dark === dark ? own : x.palettes.find((c) => c.id === own.pair && c.dark === dark) ?? own), worn = x.follow ? twin(device) : own, dark = worn.dark, set = (of: string, v: unknown) => d.use({ act: p.act, of }, v);
  return h('div.pt-stack', { key: name, style: '--gap:12px' }, sample(p, p.add, d), h('div', null, h('h3.pt-small-title', null, w.look), small(w.look_note)),
    h('div.pt-pairs', { role: 'radiogroup', 'aria-label': w.look }, x.looks.map((l) => h('button.pt-pair', { key: l.id, type: 'button', role: 'radio', 'aria-checked': String(l.id === x.style), class: l.id === x.style ? 'pt-on' : '', onclick: () => set('style', l.id) }, h('span', null, l.label), l.id === x.style ? kit('check', 16, 'pt-accent') : null))),
    h('div', null, h('h3.pt-small-title', null, w.colours), small(w.colours_note)),
    h('div.pt-chips', { style: '--gap:10px' }, h('span.pt-tones', { role: 'radiogroup', 'aria-label': w.colours }, ([[w.dark, true], [w.light, false]] as [string, boolean][]).map(([t, v]) => h('button', { type: 'button', role: 'radio', 'aria-checked': String(v === dark), class: v === dark ? 'pt-on' : '', onclick: () => { set('palette', twin(v).id); if (x.follow) set('follow', false); } }, t))),
      h('button.pt-follow', { type: 'button', role: 'checkbox', 'aria-checked': String(x.follow), class: x.follow ? 'pt-on' : '', onclick: () => { if (x.follow) set('palette', worn.id); set('follow', !x.follow); } }, w.follow)),
    h('div.pt-swatches', { role: 'radiogroup', 'aria-label': w.colours }, x.palettes.filter((c) => c.dark === dark).map((c) => swatch({ id: c.id, label: c.label, colour: c.accent, inner: c.bg }, c.id === worn.id, () => set('palette', c.id)))));
}

/** Bars over time, and with `scales` a line over them with a scale of its own. A touch says what one holds. */
function bars(p: J, d: Desk, name: string): V | null {
  const all = p.bars as J[]; if (!all.length) return null;
  const w = d.k.words, scales = (p.scales ?? []) as J[], id = `bars ${name}`, at = d.recall(id, -1), top = Math.max(1, ...all.map((b) => b.value)), high = Math.max(1, ...all.map((b) => b.line ?? 0)), n = all.length, two = scales.length === 2;
  const spot = (i: number): [number, number] => [((i + 0.5) / n) * 100, 98.7 - (96.6 * (all[i]!.line ?? 0)) / high]; let way = '', pen = false; const lone: number[] = [];
  if (two) all.forEach((b, i) => { if (b.line == null) { pen = false; return; } const [x, y] = spot(i); way += `${pen ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`; if (!pen && all[i + 1]?.line == null) lone.push(i); pen = true; });
  const dot = (i: number, cls: string) => { const [x, y] = spot(i); return h('i.pt-knot', { class: cls, style: `left:${x}%;top:${y}%` }); }, step = Math.max(1, Math.floor(n / 6));
  const to = (e: PointerEvent) => { const r = (e.currentTarget as Element ?? e.target as Element).getBoundingClientRect(); d.note(id, Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - r.left) / r.width) * n)))); };
  return h('div.pt-stack', { key: name, style: '--gap:6px' }, small(at < 0 ? say(w.most, all[p.most]?.said ?? '') : all[at]!.said),
    two ? h('div.pt-legend', null, scales.map((s, i) => h('span', null, h('i', { class: i ? 'pt-l' : 'pt-b' }), `${s.name}, ${say(w.up_to, s.most)}`))) : null,
    h('div.pt-plot', { role: 'img', 'aria-label': all.map((b) => b.said).join(', ').slice(0, 600), class: `${two ? 'pt-crossed' : ''}${at >= 0 ? ' pt-one-at' : ''}`, onpointerdown: to, onpointermove: (e: PointerEvent) => { if (e.pointerType === 'mouse') to(e); }, onpointerleave: (e: PointerEvent) => { if (e.pointerType === 'mouse') d.note(id, -1); } },
      all.map((b, i) => h('i.pt-col', { class: i === at ? 'pt-at' : '', style: `height:${b.value > 0 ? `max(2px, ${(b.value / top) * 100}%)` : 0}` })), two ? h('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, h('path.pt-rim', { d: way }), h('path', { d: way })) : null, lone.map((i) => dot(i, '')), two && at >= 0 && all[at]!.line != null ? dot(at, 'pt-ringed') : null),
    h('div.pt-axis', { 'aria-hidden': 'true' }, all.filter((_, i) => i % step === 0).map((b, i, some) => h('small', { style: `flex:${i === some.length - 1 ? n - step * i : step}` }, b.label))));
}
/** A table of strengths: the stronger the colour, the more. */
function heat(p: J, d: Desk, name: string): V | null {
  const cells = p.cells as number[][], said = p.said as string[][], [r, c] = p.most as [number, number], id = `heat ${name}`, at = d.recall<string>(id, ''), [y, x] = at ? at.split(' ').map(Number) as [number, number] : [r, c]; if (!cells[0]) return null;
  const to = (e: Event) => { const t = (e.target as HTMLElement).dataset?.at; if (t) d.note(id, t); };
  return h('div.pt-stack', { key: name, style: '--gap:6px' }, small(at ? said[y]![x]! : say(d.k.words.most, said[r]![c]!)),
    h('div.pt-heat', { role: 'img', 'aria-label': said[r]![c], onpointerover: to, onpointerdown: to, style: `--n:${cells[0].length}` }, cells.map((l, i) => [h('small', null, (p.rows as string[])[i]), l.map((v, j) => h('i', { 'data-at': `${i} ${j}`, class: v ? '' : 'pt-zero', style: `--v:${v}` }))])),
    h('div.pt-axis.pt-shifted', { 'aria-hidden': 'true' }, (p.columns as string[]).map((t) => h('small', { style: 'flex:1' }, t))));
}
const FONT: Record<Lettering, string> = { default: '', smallcaps: 'font-variant-caps:small-caps', mono: 'font-family:ui-monospace,monospace' }, EDGE: Record<Edges, string> = { none: '', shadow: 'text-shadow:0 1px 3px #000', outline: '-webkit-text-stroke:2.4px #000;paint-order:stroke fill' };

function step(s: J, d: Desk, name: string): V {
  const nth = String(s.number), body: Kid[] = [h('span.pt-nth', { class: s.done ? 'pt-on' : '', role: s.done ? 'img' : null, 'aria-label': s.done ? say(d.k.words.step_finished, nth) : null }, s.done ? kit('check', 18) : nth), h('span.pt-words', null, spans(s.spans, d))];
  const cls = `${s.done ? 'pt-done' : ''}${s.now ? ' pt-now' : ''}`;
  // times to press lie in it, so it is not a button itself; its number is
  return s.act ? h('div.pt-surface.pt-step.pt-big.pt-press', { key: name, class: cls, role: 'button', tabindex: 0, 'aria-current': s.now ? 'step' : null, onclick: (e: MouseEvent) => { if (!(e.target as Element).closest('.pt-link')) d.use(s.act); }, onkeydown: (e: KeyboardEvent) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); d.use(s.act); } } }, body) : h('div.pt-step', { key: name, class: cls }, body);
}

type Draw = (p: J, d: Desk, name: string) => V | null;
const DRAW: Record<PartKind, Draw> = {
  text: (p, _, name) => { const [tag, cls] = SAID[p.tone as Tone]; return h(tag, { key: name, class: cls }, p.text); },
  // the box shows the new side at once; the core's answer follows
  switch: (p, d, name) => h('div.pt-stack', { key: name, style: '--gap:0px' }, h('div.pt-switch', null, h('span.pt-medium.pt-grow', null, p.label), lookOf(d.k.wearing().style).glass ? toggle(!!p.on, p.label, (on) => d.use(p.act, on)) : h('span.pt-m3', null, h('input', { type: 'checkbox', role: 'switch', checked: !!p.on, 'aria-label': p.label, onchange: (e: Event) => d.use(p.act, (e.target as HTMLInputElement).checked) }), h('i', { 'aria-hidden': 'true' }, kit('check', 16)))), small(p.note)),
  choices, pick,
  swatches: (p, d, name) => h('div.pt-swatches', { key: name, role: 'radiogroup' }, (p.options as J[]).map((o) => swatch(o as never, o.id === p.on, () => d.use(p.act, o.id)))),
  slider: (p, d, name) => { const share = (v: number) => ((v - p.min) / (p.max - p.min || 1)) * 100, move = (e: Event) => { const i = e.target as HTMLInputElement; i.style.setProperty('--p', `${share(+i.value)}%`); };
    return h('div.pt-stack', { key: name, style: '--gap:2px' }, h('div.pt-line', null, h('span.pt-medium.pt-grow', { 'aria-hidden': 'true' }, p.label), p.said ? h('span.pt-value', null, p.said) : null), h('span.pt-slide', null, lookOf(d.k.wearing().style).glass ? slider(p.value, p.min, p.max, p.steps ?? 0, p.label, p.said || null, (v) => d.use(p.act, v)) : h('input.pt-range', { type: 'range', min: p.min, max: p.max, step: p.steps ? (p.max - p.min) / p.steps : 'any', value: p.value, 'aria-label': p.label, 'aria-valuetext': p.said || null, style: `--p:${share(p.value)}%`, oninput: move, onchange: (e: Event) => d.use(p.act, +(e.target as HTMLInputElement).value) }))); },
  number: (p, d, name) => h('div.pt-line', { key: name }, p.label ? h('span.pt-words', null, h('span.pt-body', null, p.label), small(p.note)) : null, amount(p.amount, d, 42)),
  buttons: (p, d, name) => h('div.pt-chips', { key: name, style: '--gap:8px' }, (p.buttons as J[]).map((b) => { const i = icon(d, b.icon, 16); return i && b.tone === 'plain' && b.enabled && !b.wide ? chip(b.label, false, { key: b.label, onclick: () => d.use(b.act) }, i) : button(b, d); })),
  field: (p, d, name) => { const now = d.fields[p.field.id]?.trim(); return h('div.pt-stack', { key: name, style: '--gap:8px' }, field(p.field, d, p.live, p.left), p.save && now != null && now !== p.field.text ? button(p.save, d, {}, now) : null); },
  line: (p, d, name) => line(p, d, name), tile: (p, d, name) => tile(p, d, name),
  picture: (p, d, name) => h('div.pt-lone', { key: name, class: p.round ? 'pt-face' : '' }, picture(p, d, 'pt-whole')),
  shelf: (p, d, name) => h('div.pt-shelf', { key: name }, (p.items as J[]).map((o, i) => tile(o, d, `${o.id ?? ''} ${i}`))),
  links: (p, d, name) => h('div.pt-links', { key: name }, (p.links as J[]).map((o) => h('button.pt-surface.pt-goto.pt-press', { key: o.title, type: 'button', onclick: () => d.use(o.act) }, icon(d, o.icon, 22, 'pt-accent'), h('b.pt-small-title', null, o.title), small(o.note)))),
  step, prose, remark, map: mapOf,
  numbers: (p, _, name) => h('div', { key: name, class: p.tiles ? 'pt-figures pt-tiled' : 'pt-figures' }, (p.numbers as J[]).map((n) => (p.tiles ? h('div.pt-surface', null, number(n)) : number(n)))),
  bars, heat,
  meter: (p, _, name) => h('div.pt-stack', { key: name, style: '--gap:5px' }, h('div.pt-line', null, h('span.pt-label.pt-grow', null, p.label), small(p.note)), h('span', { role: 'progressbar', 'aria-label': p.label, 'aria-valuenow': Math.round(p.share * 100), 'aria-valuetext': p.note }, filled(p.share, 8))),
  code: (p, d, name) => { const m = d.k.code(p.text), n = m.length + 6; let way = ''; m.forEach((l, y) => l.forEach((on, x) => { if (on) way += `M${x + 3} ${y + 3}h1v1h-1z`; })); return h('div.pt-code', { key: name, role: 'img', 'aria-label': p.label }, h('svg', { viewBox: `0 0 ${n} ${n}`, 'shape-rendering': 'crispEdges' }, h('path', { d: way }))); },
  busy: (p, _, name) => h('div.pt-busy', { key: name, role: 'status' }, wheel(), h('span.pt-medium.pt-muted', null, p.text)),
  blank: (p, d, name) => h('div.pt-blank', { key: name }, h('span.pt-emblem', null, icon(d, p.icon, 44)), h('p.pt-body.pt-muted', null, p.text)),
  appearance, lookSample: (p, d, name) => h('div', { key: name }, sample(p, p.button, d)),
  textSample: (p, _, name) => h('div.pt-caption', { key: name }, h('span', { style: `font-size:${(4.5 * p.size) / 100}cqw;color:${p.colour};background:${p.back}${Math.round(p.strength * 2.55).toString(16).padStart(2, '0')};${FONT[p.font as Lettering]};${EDGE[p.edge as Edges]}` }, p.text)),
  own: (p, d, name) => h('div', { key: name, class: 'pt-own', made: (e: Element) => { const off = d.k.own(p.name, e as HTMLElement); if (off) { const watch = new MutationObserver(() => { if (!e.isConnected) { watch.disconnect(); off(); } }); watch.observe(document.body, { childList: true, subtree: true }); } } }),
};
export const part: Draw = (p, d, name) => DRAW[p.part as PartKind](p, d, name);
/** The loading sign: Expressive's changing shape, else a turning arc (paint.css). */
export const wheel = (): V => h('span.pt-wheel', { 'aria-hidden': 'true' }, h('i', null), h('svg', { viewBox: '0 0 28 28' }, h('circle', { cx: 14, cy: 14, r: 10.5, pathLength: 100 })));

/** A section, as the cells of the page's grid. Each part of a bare one, of a list and of a grid is a cell by itself. */
export function section(x: J, i: number, at: string, d: Desk): V[] {
  const id = `${at} ${x.id || i}`, all = x.parts as J[], names = steady(all), head = (cls: string): V[] => (x.title ? [h('h2.pt-head', { key: `${id} title`, class: cls }, x.title)] : []), half = x.wide ? '' : ' pt-half', set = x.set as SetKind, spot = { 'data-section': x.id };
  const cells: Record<SetKind, () => V[]> = {
    card: () => [h('section.pt-surface.pt-card', { key: id, class: half, ...spot }, x.title ? h('h2.pt-title', null, x.title) : null, parts(all, d))],
    bare: () => [...head(''), ...all.map((p, k) => h('div.pt-cell', { key: `${id} ${names[k]}`, class: `${k === 0 && x.title ? 'pt-near' : ''}${p.part === 'line' && p.picture ? half : ''}`, ...spot }, p.part === 'line' ? line(p, d, names[k]!, { first: true, last: true }) : part(p, d, names[k]!)))],
    lines: () => [...head(''), ...all.map((p, k) => h('div.pt-cell', { key: `${id} ${names[k]}`, class: k ? 'pt-next' : x.title ? 'pt-near' : '', ...spot }, p.part === 'line' ? line(p, d, names[k]!, { first: k === 0, last: k === all.length - 1 }) : part(p, d, names[k]!)))],
    grid: () => [...head(''), ...all.map((p, k) => h('div.pt-cell.pt-one-cell', { key: `${id} ${names[k]}`, ...spot }, part(p, d, names[k]!)))],
  };
  return cells[set]();
}
