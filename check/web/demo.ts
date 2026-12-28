// Everything the painter draws on one page that can be used, for a person to try in a real browser. The words and values are made up; nothing is stored or sent.
import { Frame, type Host } from '../../modules/web-kit/files/web/paint/frame.ts';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type J = Record<string, any>;
declare const TurboThemes: { start: (o: unknown) => { apply: (a: unknown) => void } };
declare const EXAMPLES: J;
const all = EXAMPLES;
const LOOKS = [['liquid', 'Liquid Glass'], ['expressive', 'Expressive'], ['groove', 'Groove'], ['jam', 'Jam'], ['play', 'Play'], ['wired', 'Wired']] as const;
const state = { look: 'liquid', palette: 'purple', glass: 'auto' as 'auto' | 'full' | 'light', tab: 'try', fps: '', said: null as J | null, sheet: false, asking: false };
const themes = TurboThemes.start({ appearance: { theme: state.palette, ui: state.look }, source: false, autoUpdate: false });
const wear = () => themes.apply({ theme: state.palette, ui: state.look });

const icons: Record<string, string> = { plus: '<path d="M5 12h14M12 5v14"/>', trash2: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>', check: '<path d="M20 6 9 17l-5-5"/>' };
const palettes = [['purple', 'Purple', true, '#120d17', '#a855f7', 'purple-light'], ['purple-light', 'Purple light', false, '#f7f5fa', '#9333ea', 'purple'], ['blue', 'Blue', true, '#0d1117', '#3b82f6', 'blue-light'], ['blue-light', 'Blue light', false, '#f5f8fc', '#2563eb', 'blue']].map(([id, label, dark, bg, accent, pair]) => ({ id, label, dark, bg, accent, pair })) as never;

/** Each act gets a number of its own, and the number remembers what it belongs to, so that a press can change it. */
const owners: J[] = [];
function own<T>(v: T, parent?: J): T {
  if (Array.isArray(v)) return v.map((x) => own(x, parent)) as T;
  if (!v || typeof v !== 'object') return v;
  const o = v as J;
  if (typeof o.act === 'string' && 'of' in o) { owners.push(parent ?? o); return { act: o.act, of: { n: owners.length - 1 } } as T; }
  const made: J = {}; for (const [k, x] of Object.entries(o)) made[k] = own(x, made); return made as T;
}
const example = (name: string): J => all.examples.find((e: J) => e.name === name).window;
const sectionsOf = (names: string[]): J[] => names.map((n) => ({ ...own(example(n).screen.sections[0]), id: n, title: n.replace(/^(part|more) /, '').replace(/^./, (c) => c.toUpperCase()) }));
const names = all.examples.map((e: J) => e.name as string);
const tabs: Record<string, J[]> = { parts: sectionsOf(names.filter((n: string) => n.startsWith('part ') && !n.includes('appearance'))), more: sectionsOf(names.filter((n: string) => n.startsWith('more '))) };
const button = (label: string, act: string, tone = 'plain'): J => ({ label, act: { act, of: '' }, enabled: true, tone });
const choices = (id: string, list: (readonly [string, string])[], on: string): J => ({ part: 'choices', id, set: 'chips', options: list.map(([i, label]) => ({ id: i, label })), on: [on], act: { act: id, of: '' } });
const card = (id: string, title: string, parts: J[]): J => ({ id, title, set: 'card', parts });

function trying(): J[] {
  return [
    card('look', 'Look', [choices('look', [...LOOKS], state.look)]),
    card('glass', 'Glass behind the bars', [choices('glass', [['auto', 'By itself'], ['full', 'Full'], ['light', 'Lighter']], state.glass), { part: 'buttons', buttons: [button('Measure scrolling', 'measure', 'strong')] }, { part: 'text', tone: 'quiet', text: state.fps || 'Scrolls this page for a few seconds with full and with lighter glass, and says how smooth each was here.' }]),
    card('try', 'Menus and questions', [{ part: 'line', title: 'Hold or right click me', note: 'Or use the dots', menu: own(example('more rows')).screen && menuOf() }, { part: 'buttons', buttons: [button('Open a sheet', 'sheet'), button('Ask me something', 'ask')] }]),
  ];
}
let menu: J[] | null = null;
function menuOf(): J[] {
  if (menu) return menu;
  const find = (v: unknown): J[] | null => { if (v && typeof v === 'object') { const o = v as J; if (Array.isArray(o.menu) && o.menu.some((i: J) => i.under)) return o.menu; for (const x of Object.values(o)) { const f = find(x); if (f) return f; } } return null; };
  return (menu = own(find(all.examples.map((e: J) => e.window))!));
}

const draw = (): void => {
  const film = card('video', 'A playing video', [{ part: 'own', name: 'video' }, { part: 'text', tone: 'quiet', text: 'Scroll it under the dock: there the glass stops blurring.' }]);
  const sections = state.tab === 'try' ? [...trying(), ...tabs.parts!.slice(0, 3), film, ...tabs.parts!.slice(3)] : tabs[state.tab]!;
  const sheet = state.sheet ? { key: 'demo', title: 'A sheet', close: { act: 'close', of: '' }, parts: [{ part: 'field', field: { id: 'name', kind: 'words', label: 'Name', lines: 1, text: '' } }], foot: [{ part: 'buttons', buttons: [button('Save', 'close', 'strong')] }] } : undefined;
  const asking = state.asking ? { ask: { title: 'Delete it?', text: 'It cannot be brought back.', icon: 'trash2', yes: 'Delete', no: 'Keep it', bad: true }, yes: { act: 'answered', of: '' }, no: { act: 'answered', of: '' } } : undefined;
  frame.show({ key: state.tab, depth: 0, tab: state.tab, running: [], tabs: [{ id: 'try', label: 'Try', icon: 'check' }, { id: 'parts', label: 'Parts', icon: 'plus' }, { id: 'more', label: 'More', icon: 'plus' }], screen: { title: 'Web painter', sections, sheet, asking } } as never, state.said as never);
};
let quiet = 0;
const say = (text: string): void => { state.said = { text }; clearTimeout(quiet); quiet = window.setTimeout(() => { state.said = null; draw(); }, 2500); };

const page = (): HTMLElement => document.querySelector<HTMLElement>('.pt-page:not([data-leaving])')!;
const scroll = (): Promise<number> => new Promise((done) => { const e = page(), t: number[] = []; let last = 0, y = 0; const f = (now: number) => { if (last) t.push(now - last); last = now; e.scrollTop = (y += 12) % Math.max(1, e.scrollHeight - e.clientHeight); if (t.length < 150) requestAnimationFrame(f); else { t.sort((a, b) => a - b); done(Math.round(1000 / t[75]!)); } }; requestAnimationFrame(f); });
async function measure(): Promise<void> {
  const was = state.glass, at = page().scrollTop, set = (g: 'full' | 'light') => { state.glass = frame.glass = g; draw(); };
  set('full'); const full = await scroll(); set('light'); const light = await scroll();
  state.glass = frame.glass = was; state.fps = `Here: ${full} pictures a second with full glass, ${light} with lighter glass, at ${innerWidth} × ${innerHeight}.`; page().scrollTop = at; draw();
}

/** A video that needs no file: a canvas that moves, played. */
function video(box: HTMLElement): () => void {
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const g = c.getContext('2d')!; let run = 0;
  const f = (t: number) => { const sky = g.createLinearGradient(0, 0, 320, 180); sky.addColorStop(0, `hsl(${(t / 60) % 360} 70% 45%)`); sky.addColorStop(1, `hsl(${(t / 60 + 90) % 360} 70% 30%)`); g.fillStyle = sky; g.fillRect(0, 0, 320, 180); g.fillStyle = '#fff'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(160 + 130 * Math.sin(t / 900 + i), 90 + 60 * Math.cos(t / 700 + i * 2), 10 + i * 2, 0, 7); g.fill(); } run = requestAnimationFrame(f); };
  run = requestAnimationFrame(f);
  const v = document.createElement('video'); v.muted = true; v.autoplay = true; v.playsInline = true; v.controls = true; v.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;border-radius:12px;background:#000'; v.srcObject = c.captureStream(30); box.append(v); void v.play().catch(() => undefined);
  return () => { cancelAnimationFrame(run); v.remove(); };
}

const host: Host = {
  kitchen: { words: all.words, icon: (n) => icons[n] ?? null, wearing: () => ({ style: state.look, palette: state.palette, follow: false, palettes, looks: LOOKS.map(([id, label]) => ({ id, label })) }),
    code: (t) => Array.from({ length: 25 }, (_, y) => Array.from({ length: 25 }, (_, x) => (x * 7 + y * 13 + x * y + t.length) % 3 === 0)), own: (name, box) => (name === 'video' ? video(box) : void (box.style.cssText = 'height:160px;border-radius:12px;background:linear-gradient(135deg,#3b6e8f,#d98e5f)')) },
  send: (act: J, value) => {
    const v = value as never;
    if (act.act === 'look') { state.look = v; wear(); }
    else if (act.act === 'glass') { state.glass = frame.glass = v; }
    else if (act.act === 'measure') void measure();
    else if (act.act === 'sheet') state.sheet = true;
    else if (act.act === 'ask') state.asking = true;
    else if (act.act === 'close') state.sheet = false;
    else if (act.act === 'answered') state.asking = false;
    else if (act.of === 'style') { state.look = v; wear(); }
    else if (act.of === 'palette') { state.palette = v; wear(); }
    else if (act.of !== 'follow') {
      const o = owners[act.of?.n];
      if (o?.part === 'switch' || (o && 'switch' in o)) { if (o.part) o.on = v; else o.switch = v; }
      else if (o?.part === 'choices') o.on = o.many ? (o.on.includes(v) ? o.on.filter((x: string) => x !== v) : [...o.on, v]) : [v];
      else if (o?.part === 'pick' || o?.part === 'swatches') o.on = v;
      else if (o?.part === 'slider') o.value = v;
      else if (o && 'ticked' in o) o.ticked = !o.ticked;
      else if (o && 'open' in o) o.open = !o.open;
      else say(value == null || value === '' ? 'Pressed' : `Pressed: ${String(value)}`);
    }
    draw();
  },
  visit: (id) => { state.tab = id; draw(); }, hush: () => { state.said = null; draw(); }, wrong: () => null, emblem: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#8f7bff"/></svg>',
};
const frame = new Frame(document.body, host);
draw();
