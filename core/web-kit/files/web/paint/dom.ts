// A page as data, laid over the page that is there: what is still the same stays the same element, so what is being typed, scrolled or moved is never replaced.
// Children are known by `key`; without one, by their kind and place among those of that kind.

export type Props = Record<string, unknown>;
export interface V { tag: string; on: Props; kids: (V | string)[]; key: string }
export type Kid = V | string | number | null | undefined | false | Kid[];

/**
 * `what`: "button.btn.pt-key". `on`: attributes; `onclick` and the like are listeners; `html` fills the element with a drawing; `made` is called with a new element.
 * `value` and `checked` are set only when the description changes them, so that they never fight with a person's hand. `leave`: how many ms it needs to go: it gets
 * `data-leaving` and is taken away after them. `glide`: its children slide to their new places.
 */
export function h(what: string, on: Props | null, ...kids: Kid[]): V {
  const [tag, ...cls] = what.split('.'); const { key, ...rest } = on ?? {};
  if (cls.length) rest.class = [...cls, rest.class].filter(Boolean).join(' ');
  return { tag: tag!, on: rest, kids: flat(kids), key: key == null ? '' : String(key) };
}
function flat(all: Kid[], out: (V | string)[] = []): (V | string)[] { for (const k of all) if (Array.isArray(k)) flat(k, out); else if (k != null && k !== false && k !== '') out.push(typeof k === 'number' ? String(k) : k); return out; }

const SVG = 'http://www.w3.org/2000/svg';
interface Kept { v: V | string; name: string; at: ChildNode }
const CHILDREN = new WeakMap<Node, Kept[]>(); const HEARD = new WeakMap<Element, Record<string, (e: Event) => void>>();
const QUIET = new Set(['html', 'made', 'leave', 'glide']);

function set(e: Element, now: Props, was: Props): void {
  for (const k in was) if (!(k in now) || now[k] == null || now[k] === false) { if (k.startsWith('on') && k !== 'on') delete HEARD.get(e)?.[k]; else if (!QUIET.has(k)) { if (k === 'checked') (e as HTMLInputElement).checked = false; else e.removeAttribute(k); } }
  for (const k in now) {
    const v = now[k];
    if (k.startsWith('on') && typeof v === 'function') { // one listener for good, which looks up what is to be done now
      let all = HEARD.get(e); if (!all) HEARD.set(e, (all = {}));
      const name = k; if (!e.hasAttribute(`data-${name}`)) { e.setAttribute(`data-${name}`, ''); e.addEventListener(name.slice(2), (x) => HEARD.get(e)?.[name]?.(x)); }
      all[name] = v as (e: Event) => void; continue;
    }
    if (v == null || v === false || was[k] === v) continue;
    if (k === 'html') e.innerHTML = v as string;
    else if (k === 'value' || k === 'checked' || k === 'disabled') (e as unknown as Props)[k] = v;
    else if (!QUIET.has(k)) e.setAttribute(k, v === true ? '' : String(v));
  }
}
function make(v: V, svg: boolean): Element {
  const e = svg || v.tag === 'svg' ? document.createElementNS(SVG, v.tag) : document.createElement(v.tag);
  set(e, v.on, {}); if (!('html' in v.on)) draw(e, v.kids); if (typeof v.on.value !== 'undefined') (e as HTMLInputElement).value = String(v.on.value);
  (v.on.made as ((e: Element) => void) | undefined)?.(e); return e;
}

/** Makes `box` hold `kids`. Whatever somebody else put in there (a canvas of the theme's, a ripple) is left alone. */
export function draw(box: Element, kids: (V | string)[]): void {
  const old = CHILDREN.get(box) ?? []; const by = new Map(old.map((k) => [k.name, k])); const seen = new Map<string, number>(); const glide = box instanceof HTMLElement && box.dataset.glide != null && old.length > 0 && !still();
  const from = glide ? new Map(old.filter((k) => k.at instanceof HTMLElement).map((k) => [k.name, (k.at as HTMLElement).getBoundingClientRect()])) : null;
  const now: Kept[] = kids.map((v) => {
    const kind = typeof v === 'string' ? '#' : v.key ? `${v.tag} ${v.key}` : v.tag; const n = seen.get(kind) ?? 0; seen.set(kind, n + 1); const name = typeof v !== 'string' && v.key && n === 0 ? kind : `${kind}#${n}`;
    const was = by.get(name); by.delete(name);
    if (typeof v === 'string') { if (!was) return { v, name, at: document.createTextNode(v) }; if (was.v !== v) was.at.nodeValue = v; return { v, name, at: was.at }; }
    if (!was) return { v, name, at: make(v, box.namespaceURI === SVG) };
    const e = was.at as Element; if (was.v !== v) { set(e, v.on, (was.v as V).on); if (!('html' in v.on)) draw(e, v.kids); } return { v, name, at: e };
  });
  for (const k of by.values()) { const ms = typeof k.v === 'string' ? 0 : Number(k.v.on.leave ?? 0); if (ms && k.at instanceof HTMLElement && !still()) { k.at.dataset.leaving = ''; k.at.inert = true; const gone = k.at; setTimeout(() => gone.remove(), ms); } else k.at.remove(); }
  let next: ChildNode | null = null;
  // from the end, and only what stands in the wrong place is moved: moving an element takes the focus from it
  for (let i = now.length - 1; i >= 0; i--) { const e = now[i]!.at; if (e.parentNode !== box || after(e, now) !== next) box.insertBefore(e, next); next = e; }
  CHILDREN.set(box, now);
  if (from) for (const k of now) { const a = from.get(k.name); if (a && k.at instanceof HTMLElement) slide(k.at, a); else if (k.at instanceof HTMLElement) k.at.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 }); }
}
/** The next one that is ours. */
function after(e: ChildNode, ours: Kept[]): ChildNode | null { let n = e.nextSibling; while (n && !ours.some((k) => k.at === n)) n = n.nextSibling; return n; }
function slide(e: HTMLElement, from: DOMRect): void {
  const to = e.getBoundingClientRect(); const x = from.left - to.left, y = from.top - to.top; if (Math.abs(x) + Math.abs(y) < 1 || (to.top > innerHeight && from.top > innerHeight)) return;
  e.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], spring(0.9, 400));
}

/** Whether this person wants no movement. */
export const still = (): boolean => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const CURVES = new Map<string, { easing: string; duration: number }>();
/** Compose's spring as the browser can play it: the same damping and stiffness give the same movement. */
export function spring(damping: number, stiffness: number): { easing: string; duration: number } {
  const name = `${damping} ${stiffness}`; const known = CURVES.get(name); if (known) return known;
  const w = Math.sqrt(stiffness); const at = (t: number): number => {
    if (damping >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
    const d = w * Math.sqrt(1 - damping * damping); return 1 - Math.exp(-damping * w * t) * (Math.cos(d * t) + (damping * w / d) * Math.sin(d * t));
  };
  let end = 0.05; const rest = (t: number): boolean => Math.exp(-Math.min(damping, 1) * w * t) * (damping >= 1 ? 1 + w * t : 1) < 0.002; while (!rest(end) && end < 3) end += 0.01;
  const n = 32, made = { easing: `linear(${Array.from({ length: n + 1 }, (_, i) => (i === n ? 1 : at((end * i) / n)).toFixed(4)).join(', ')})`, duration: Math.round(end * 1000) };
  CURVES.set(name, made); return made;
}
