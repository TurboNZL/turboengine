// The look and the colours, as the Compose kit works them out: the twin of its Theme.kt, Look.kt and Ex.kt. Nothing comes from the web's old themes.
import { LOOKS, PALETTES } from './looks.ts';

export interface Palette { id: string; label: string; dark: boolean; bg: string; surface: string; raised: string; line: string; fg: string; muted: string; accent: string; 'accent-fg': string; top: string; good: string; bad: string; warn: string; pair?: string }
export interface Look { id: string; label: string; font: string; glass?: boolean; grouped?: boolean; motion?: string; tab: string; card: number; control: number; bar: number; tick: number; gap: number; menu: number; field?: number; titleSize: number; titleWeight: number; cardFill?: string; cardLine?: string; tonal?: string; tonalLine?: string; strong?: string; strongInk?: string; strongLine?: string; menuFill?: string; menuLine?: string; barFill?: string; tabInk?: string; tickFill?: string; tickInk?: string }
export { LOOKS, PALETTES };

export type Rgb = [number, number, number, number];
export const hex = (s: string): Rgb => { const h = s.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1]; };
export const css = ([r, g, b, a]: Rgb): string => (a >= 1 ? `rgb(${r | 0} ${g | 0} ${b | 0})` : `rgb(${r | 0} ${g | 0} ${b | 0} / ${+a.toFixed(3)})`);
export const alpha = (c: Rgb, a: number): Rgb => [c[0], c[1], c[2], a];
/** `a` on the way to `b`. */
export const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
const over = (top: Rgb, under: Rgb): Rgb => { const a = top[3] + under[3] * (1 - top[3]); const c = (i: 0 | 1 | 2) => (a ? (top[i] * top[3] + under[i] * under[3] * (1 - top[3])) / a : 0); return [c(0), c(1), c(2), a]; };

const lin = (v: number) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
const gam = (x: number) => 255 * Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
function hueOf(c: Rgb): number { const r = lin(c[0]), g = lin(c[1]), b = lin(c[2]); const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); return Math.atan2(0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s); }
function oklab(L: number, a: number, b: number): Rgb { const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3; return [gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s), 1]; }

/** Expressive's second and third colour and its surfaces: pc primary container, sc secondary, tc tertiary, s0..s3 surfaces. */
export function ex(accent: Rgb, dark: boolean): Record<string, Rgb> {
  const h = hueOf(accent), c = (l: number, chroma: number, turn = 0) => { const a = h + (turn * Math.PI) / 180; return oklab(l, chroma * Math.cos(a), chroma * Math.sin(a)); };
  const at = (d: [number, number, number?], l: [number, number, number?]) => c(...(dark ? d : l));
  return { pc: at([0.4, 0.1], [0.9, 0.06]), onPc: at([0.93, 0.05], [0.26, 0.1]), sc: at([0.38, 0.035, -25], [0.91, 0.025, -25]), onSc: at([0.93, 0.05, -25], [0.28, 0.08, -25]), tc: at([0.39, 0.04, 30], [0.92, 0.03, 30]), onTc: at([0.94, 0.05, 30], [0.28, 0.08, 30]), s0: at([0.18, 0.008], [0.975, 0.004]), s1: at([0.225, 0.011], [0.95, 0.007]), s2: at([0.27, 0.014], [0.925, 0.011]), s3: at([0.32, 0.018], [0.9, 0.015]) };
}

export interface Worn { look: Look; dark: boolean; colours: Record<string, Rgb>; ex: Record<string, Rgb> }
export const lookOf = (id: string): Look => LOOKS.find((l) => l.id === id) ?? LOOKS[0]!;
/** The palette on screen: the chosen one or, following the device, whichever of it and its twin matches. */
export function wornPalette(palettes: Palette[], id: string, follow: boolean, dark: boolean): Palette {
  const own = palettes.find((p) => p.id === id) ?? palettes.find((p) => p.id === (dark ? 'purple' : 'purple-light')) ?? palettes[0]!;
  return follow && own.dark !== dark ? palettes.find((p) => p.id === own.pair && p.dark === dark) ?? own : own;
}

export function worn(style: string, palette: Palette): Worn {
  const look = lookOf(style), names = ['bg', 'surface', 'raised', 'line', 'fg', 'muted', 'accent', 'top', 'good', 'bad', 'warn'] as const;
  const colours: Record<string, Rgb> = Object.fromEntries(names.map((n) => [n, hex(palette[n])])); colours.accentInk = hex(palette['accent-fg']);
  const x = ex(colours.accent!, palette.dark);
  // Expressive colours every surface from the accent, the page too
  if (look.id === 'expressive') Object.assign(colours, { bg: x.s0, surface: x.s1, raised: x.s3 });
  return { look, dark: palette.dark, colours, ex: x };
}
/** "fg@0.14/surface", "#000000|accentInk" … (see looks.json). */
export function ink(words: string, w: Worn): Rgb {
  if (words.includes('|')) return ink(words.split('|')[w.dark ? 0 : 1]!, w);
  if (words.includes('/')) { const [a, b] = words.split('/'); return over(ink(a!, w), ink(b!, w)); }
  if (words.includes('@')) { const [c, a] = words.split('@'); return alpha(ink(c!, w), +a!); }
  if (words.startsWith('#')) return hex(words);
  if (words === 'none') return [0, 0, 0, 0];
  const c = words.startsWith('ex.') ? w.ex[words.slice(3)] : w.colours[words];
  if (!c) throw new Error(`no colour is called ${words}`);
  return c;
}

/** Everything paint.css reads, as CSS variables. */
export function vars(w: Worn): Record<string, string> {
  const { look: l, colours: c, ex: x, dark } = w, expressive = l.id === 'expressive', glass = !!l.glass;
  const of = (words: string | undefined, or: string) => ink(words ?? or, w), line = (words: string | undefined) => (words ? css(ink(words, w)) : 'transparent');
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(c)) out[`--${k === 'accentInk' ? 'accent-ink' : k}`] = css(v);
  for (const [k, v] of Object.entries(x)) out[`--ex-${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`] = css(v);
  const colours: Record<string, Rgb> = {
    'card-fill': of(l.cardFill, 'surface'), tonal: of(l.tonal, 'raised'), strong: of(l.strong, 'accent'), 'strong-ink': of(l.strongInk, 'accentInk'), menu: of(l.menuFill, 'surface'), 'bar-fill': of(l.barFill, 'surface'), 'tab-ink': of(l.tabInk, 'fg'), 'tick-fill': of(l.tickFill, 'accent'), 'tick-ink': of(l.tickInk, 'accentInk'),
    // a filled field, a chip that is off, a switch's track
    field: expressive ? x.s2! : alpha(c.raised!, glass ? 0.5 : 0.7), chip: expressive ? x.s2! : of(l.tonal, 'raised'), track: expressive ? x.s3! : c.raised!, outline: alpha(c.muted!, 0.6),
    // a press is light in the accent, never grey
    touch: alpha(dark ? mix(c.accent!, [255, 255, 255, 1], 0.25) : c.accent!, glass ? 0.34 : 0.28),
    // the tint in the glass, and how much surface there is in glass that is read
    glass: alpha(c.surface!, 0.4), thick: alpha(c.surface!, dark ? 0.4 : 0.6),
  };
  for (const [k, v] of Object.entries(colours)) out[`--${k}`] = css(v);
  out['--card-line'] = line(l.cardLine); out['--tonal-line'] = line(l.tonalLine); out['--strong-line'] = line(l.strongLine); out['--menu-line'] = line(l.menuLine);
  const px: Record<string, number> = { card: l.card, control: l.control, 'bar-r': l.bar, tick: l.tick, 'gap-look': l.gap, 'menu-r': l.menu, 'field-r': l.field ?? Math.min(l.card, 16), 'title-size': l.titleSize };
  for (const [k, v] of Object.entries(px)) out[`--${k}`] = `${v}px`;
  out['--title-weight'] = String(l.titleWeight); out['--head-weight'] = String(l.titleWeight === 300 || l.titleWeight === 800 ? l.titleWeight : 600);
  out['--font'] = l.font === 'Geist.ttf' ? "'Kit Geist', system-ui" : l.font === 'AlbertSans.ttf' ? "'Kit Albert Sans', system-ui" : "Roboto, 'Kit Roboto', system-ui";
  return out;
}
/** Dresses `root`: the variables, and what the style sheet switches on. Says whether anything changed. */
export function wear(root: HTMLElement, style: string, palette: Palette): boolean {
  const name = `${style} ${palette.id}`; if (root.dataset.worn === name) return false;
  const w = worn(style, palette); root.dataset.worn = name; root.dataset.look = w.look.id; root.dataset.mode = w.dark ? 'dark' : 'light'; root.toggleAttribute('data-glass', !!w.look.glass); root.toggleAttribute('data-grouped', !!w.look.grouped); root.dataset.tab = w.look.tab;
  for (const [k, v] of Object.entries(vars(w))) root.style.setProperty(k, v);
  return true;
}
