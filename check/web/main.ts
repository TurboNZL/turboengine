// Draws the examples with the web painter, for the pictures and for the gate. The page's address says what: ?look=liquid&example=part%20line
import { Frame, type Host } from '../../modules/web-kit/files/web/paint/frame.ts';
import { seen } from './seen.ts';

declare const TurboThemes: { start: (o: unknown) => { apply: (a: unknown) => void } };
const q = new URLSearchParams(location.search), look = q.get('look') ?? 'liquid';
TurboThemes.start({ appearance: { theme: q.get('palette') ?? 'purple', ui: look }, source: false, autoUpdate: false });

const all = await (await fetch('examples.json')).json();
const icons: Record<string, string> = { plus: '<path d="M5 12h14M12 5v14"/>', trash2: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>', check: '<path d="M20 6 9 17l-5-5"/>' };
const palettes = [['purple', 'Purple', true, '#120d17', '#a855f7', 'purple-light'], ['purple-light', 'Purple light', false, '#f7f5fa', '#9333ea', 'purple'], ['blue', 'Blue', true, '#0d1117', '#3b82f6', 'blue-light']].map(([id, label, dark, bg, accent, pair]) => ({ id, label, dark, bg, accent, pair })) as never;
const host: Host = {
  kitchen: { words: all.words, icon: (n) => icons[n] ?? null, wearing: () => ({ style: look, palette: 'purple', follow: false, palettes, looks: ['liquid', 'expressive', 'groove', 'jam', 'play', 'wired'].map((id) => ({ id, label: id[0]!.toUpperCase() + id.slice(1) })) }),
    code: (t) => Array.from({ length: 25 }, (_, y) => Array.from({ length: 25 }, (_, x) => (x * 7 + y * 13 + x * y + t.length) % 3 === 0)), own: (_, box) => { box.style.cssText = 'height:160px;border-radius:12px;background:linear-gradient(135deg,#3b6e8f,#d98e5f)'; } },
  send: (act) => void [act.act, act.of], visit: () => undefined, hush: () => frame.show(window_, null), wrong: () => null, emblem: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#8f7bff"/></svg>',
};
const frame = new Frame(document.body, host);
let window_: unknown = null;
/** `turn`: with one, the page begins afresh and its fields are watched (the gate). */
const show = (name: string, turn?: number): void => { const e = all.examples.find((x: { name: string }) => x.name === name); const made = { ...e.window, key: turn ? `${name} ${turn}` : name }, said = name === 'empty' ? all.said : null; window_ = turn ? seen.wrap(made, 'window') : made; frame.show(window_ as never, turn && said ? seen.wrap(said, 'say') : said); };
Object.assign(window, { show, names: all.examples.map((x: { name: string }) => x.name), seen });
show(q.get('example') ?? 'part line');
