/**
 * Updatable diagnostics reports (from TurboViewer, 2026-12-12). WHAT an opt-in report measures is data in the app's public repository
 * (`diagnostics/recipe.json`), so a coding session can ask a new question of a device without shipping a new build: edit the recipe, push,
 * the owner taps "Update what the report measures", uses the app for a minute and sends a report.
 *
 * A recipe is never code. A probe can only count elements, list tag and attribute names, read the host of a picture address, read a few
 * layout numbers and styles, or describe the SHAPE (key names) of a data object the app hands it. Nothing a probe returns can carry page
 * text: strings survive only as known enum words (`enumOk`), tag names, host names, numbers, colours and lengths.
 */
export const MEASURES = ['count', 'tags', 'attrNames', 'srcHost', 'rect', 'style', 'shape'] as const;
export type Measure = (typeof MEASURES)[number];
export interface RecipeProbe { id: string; pages?: string[]; selector?: string; measure: Measure; props?: string[]; data?: string; depth?: number }
export interface Recipe { version: number; note?: string; probes: RecipeProbe[] }
export interface RecipeOptions {
  /** The app's kinds of page (route names); a probe's `pages` and `data` must be one of them. */
  pages: string[];
  /** Upper-case words the app's data uses as enums and that may appear in a shape (everything else in capitals is dropped). */
  enumOk?: RegExp;
}

const ID = /^[a-z][a-zA-Z0-9-]{0,40}$/;
const NO_ENUMS = /^(TRUE|FALSE|UNKNOWN|NONE|DEFAULT)$/;

/** A recipe that is well formed and within limits, or null. Unknown fields and measures are dropped, not trusted. */
export function validateRecipe(raw: unknown, o: RecipeOptions): Recipe | null {
  const r = raw as Partial<Recipe> | null;
  if (!r || typeof r !== 'object' || !Number.isInteger(r.version) || !Array.isArray(r.probes)) return null;
  const probes: RecipeProbe[] = [];
  for (const p of r.probes.slice(0, 40) as Partial<RecipeProbe>[]) {
    if (!p || typeof p.id !== 'string' || !ID.test(p.id) || !MEASURES.includes(p.measure as Measure)) continue;
    const needsSel = p.measure !== 'shape';
    if (needsSel && (typeof p.selector !== 'string' || !p.selector || p.selector.length > 400)) continue;
    probes.push({
      id: p.id, measure: p.measure as Measure,
      ...(Array.isArray(p.pages) ? { pages: p.pages.filter((x): x is string => o.pages.includes(x as string)) } : {}),
      ...(needsSel ? { selector: p.selector } : {}),
      ...(Array.isArray(p.props) ? { props: p.props.filter((x): x is string => typeof x === 'string' && /^[a-z-]{3,30}$/.test(x)).slice(0, 12) } : {}),
      ...(typeof p.data === 'string' && o.pages.includes(p.data) ? { data: p.data } : {}),
      ...(Number.isInteger(p.depth) ? { depth: Math.max(1, Math.min(10, p.depth as number)) } : {}),
    });
  }
  return { version: r.version as number, ...(typeof r.note === 'string' ? { note: r.note.slice(0, 200) } : {}), probes };
}

/** A key that can only be an API field name (camel-case words), never an id, a title or a name. */
export function wordKey(k: string): boolean {
  if (!/^[a-z][a-zA-Z]{2,39}\d{0,2}$/.test(k)) return false;
  return !((k.length === 11 || k.length === 24) && (k.match(/[A-Z]/g) ?? []).length >= 3);
}

/** The shape of a data object: key names, types, array lengths. A string becomes 'str' unless it is a known enum word. */
export function shapeOf(v: unknown, depth: number, enumOk: RegExp = NO_ENUMS, budget = { n: 1600 }): unknown {
  if (budget.n-- <= 0) return '…';
  if (v === null) return 'null';
  if (typeof v === 'string') return enumOk.test(v) ? v : 'str';
  if (typeof v === 'number') return 'num';
  if (typeof v === 'boolean') return 'bool';
  if (typeof v !== 'object') return typeof v;
  if (depth <= 0) return Array.isArray(v) ? '[…]' : '{…}';
  if (Array.isArray(v)) {
    const merged: Record<string, unknown> = {}, kinds = new Set<string>(); let any = false;
    for (const it of v.slice(0, 4)) {
      if (it && typeof it === 'object' && !Array.isArray(it)) { for (const k of Object.keys(it)) if (wordKey(k) && !(k in merged)) merged[k] = (it as Record<string, unknown>)[k]; any = true; } else kinds.add(typeof it);
    }
    return { '[]': v.length, of: any ? shapeOf(merged, depth - 1, enumOk, budget) : [...kinds].join('|') || 'empty' };
  }
  const out: Record<string, unknown> = {}; let n = 0;
  for (const k of Object.keys(v)) {
    if (!wordKey(k)) continue;
    if (n++ >= 28) { out['…'] = 'more'; break; }
    out[k] = shapeOf((v as Record<string, unknown>)[k], depth - 1, enumOk, budget);
  }
  return out;
}

/** Runs the probes for one kind of page in a document. `data(kind)` hands the app's latest data object for `shape` probes. */
export function runRecipe(recipe: Recipe, kind: string, doc: Document, data: (kind: string) => unknown = () => undefined, enumOk: RegExp = NO_ENUMS): Record<string, unknown> {
  const res: Record<string, unknown> = {};
  for (const pr of recipe.probes.slice(0, 40)) {
    if (!ID.test(pr.id) || (pr.pages && !pr.pages.includes(kind))) continue;
    try { res[pr.id] = measure(pr, kind, doc, data, enumOk); } catch { res[pr.id] = 'failed'; }
  }
  return res;
}

function measure(pr: RecipeProbe, kind: string, doc: Document, data: (kind: string) => unknown, enumOk: RegExp): unknown {
  if (pr.measure === 'shape') { const src = data(pr.data ?? kind); return src === undefined ? 'none' : JSON.stringify(shapeOf(src, pr.depth ?? 7, enumOk)).slice(0, 14000); }
  const sel = pr.selector ?? '';
  if (!sel || sel.length > 400) return null;
  const list = [...doc.querySelectorAll(sel)], first = list[0] as HTMLElement | undefined, out: Record<string, number | string> = {};
  const bump = (k: string) => { out[k] = ((out[k] as number) || 0) + 1; };
  switch (pr.measure) {
    case 'count': return list.length;
    case 'tags': list.slice(0, 400).forEach((e) => bump(e.tagName.toLowerCase())); return out;
    case 'attrNames': list.slice(0, 60).forEach((e) => { for (const a of e.attributes) if (/^[a-z][a-z0-9-]{0,40}$/.test(a.name)) bump(a.name); }); return out;
    case 'srcHost': list.slice(0, 80).forEach((e) => { const s = (e as HTMLImageElement).currentSrc || (e as HTMLImageElement).src || ''; const h = /^https:\/\/([a-z0-9.-]{3,60})\//.exec(s); bump(h ? h[1] : s ? 'other' : 'none'); }); return out;
    case 'rect': { if (!first) return null; const r = first.getBoundingClientRect(), w = doc.defaultView; return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), vw: w?.innerWidth ?? 0, vh: w?.innerHeight ?? 0 }; }
    case 'style': {
      if (!first) return null; const cs = doc.defaultView!.getComputedStyle(first);
      for (const p of (pr.props ?? []).slice(0, 12)) { if (!/^[a-z-]{3,30}$/.test(p)) continue; const v = cs.getPropertyValue(p); out[p] = /^(rgba?\([\d., ]+\)|-?[\d.]+(px|%|em)?|[a-z-]{1,24})$/.test(v) ? v : 'other'; }
      return out;
    }
  }
  return null;
}

/** A result value as report text: numbers, yes/no, tag-, host- and enum-like words, nested objects of those; anything else is "?". */
export function safeValue(v: unknown, depth = 0, enumOk: RegExp = NO_ENUMS): string {
  if (v === null || v === undefined) return 'none';
  if (typeof v === 'number') return Number.isFinite(v) ? String(Math.round(v * 10) / 10) : '?';
  if (typeof v === 'boolean') return v ? 'yes' : 'no';
  if (typeof v === 'string') {
    if (v.startsWith('{') || v.startsWith('[')) { try { return shapeText(JSON.parse(v), enumOk); } catch { return '?'; } }
    return /^(rgba?\([\d., ]+\)|-?[\d.]+(px|%|em)?|[a-z][a-z0-9_-]{0,40}|[a-z0-9.-]{3,60})$/.test(v) || enumOk.test(v) ? v : '?';
  }
  if (depth > 9) return '…';
  if (Array.isArray(v)) return `[${v.slice(0, 12).map((x) => safeValue(x, depth + 1, enumOk)).join(', ')}]`;
  if (typeof v === 'object') return `{${Object.entries(v as Record<string, unknown>).filter(([k]) => wordKey(k) || /^[a-z][a-z0-9-]{0,40}$/.test(k) || /^[a-z0-9.-]{3,60}$/.test(k)).slice(0, 40).map(([k, x]) => `${k}: ${safeValue(x, depth + 1, enumOk)}`).join(', ')}}`;
  return '?';
}

const SHAPE_WORDS = new Set(['str', 'num', 'bool', 'null', 'empty', '…', '[…]', '{…}', 'more', 'undefined', 'object', 'string', 'number', 'boolean']);
/** A parsed shape as text: only the shape's own words, enum words, numbers and API key names survive. */
export function shapeText(v: unknown, enumOk: RegExp = NO_ENUMS, depth = 0): string {
  if (typeof v === 'string') return SHAPE_WORDS.has(v) || enumOk.test(v) || (v.includes('|') && v.split('|').every((x) => SHAPE_WORDS.has(x))) ? v : '?';
  if (depth > 9) return '…';
  if (typeof v === 'number') return Number.isFinite(v) ? String(v) : '?';
  if (Array.isArray(v)) return `[${v.slice(0, 12).map((x) => shapeText(x, enumOk, depth + 1)).join(', ')}]`;
  if (v && typeof v === 'object') return `{${Object.entries(v as Record<string, unknown>).filter(([k]) => wordKey(k) || k === '[]' || k === 'of' || k === '…').slice(0, 40).map(([k, x]) => `${k}: ${shapeText(x, enumOk, depth + 1)}`).join(', ')}}`;
  return '?';
}

/** Report lines (markdown) for one kind of page. */
export function recipeLines(kind: string, version: number, results: Record<string, unknown>, enumOk: RegExp = NO_ENUMS): string[] {
  const L = [`### ${kind.replace(/[^a-z0-9-]/gi, '')} (recipe v${Number(version) || 0})`];
  for (const [id, v] of Object.entries(results)) if (ID.test(id)) L.push(`- ${id}: ${safeValue(v, 0, enumOk)}`);
  return L;
}
