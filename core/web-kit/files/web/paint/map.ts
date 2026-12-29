// Boxes on a floor, seen from a corner or from the front: the twin of Map.kt.
import { h, type V } from './dom.ts';
import type { Desk, J } from './desk.ts';

type P = [number, number]; interface Box { x: number; y: number; w: number; h: number }
const TRIES: P[] = [[0, 0], [0, -8], [0, 8], [0, -16], [0, 16], [-24, 0], [24, 0], [0, -26], [0, 26], [-36, -14], [36, -14], [-36, 14], [36, 14]];
let pen: CanvasRenderingContext2D | null = null;
function wide(t: string, bold: boolean): number { pen ??= document.createElement('canvas').getContext('2d'); if (!pen) return t.length * 6; pen.font = `${bold ? '600 12' : '400 11'}px ${getComputedStyle(document.body).fontFamily}`; return pen.measureText(t).width; }
const crosses = (a: Box, b: Box): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

export function mapOf(p: J, d: Desk, name: string): V {
  // drawn for the width it has; when that changes it is drawn again
  const id = `map ${name}`, across = d.recall(id, 0), front = !!p.front, all = p.boxes as J[], walk = (p.path ?? []) as P[];
  const flat = (x: number, y: number, z: number): P => (front ? [x, y * 0.58 - z * 0.5] : [(x - y) * 0.866, (x + y) * 0.5 - z * 0.62]);
  const made = (e: Element) => { const o = new ResizeObserver(() => { if (!e.isConnected) o.disconnect(); else d.note(id, e.clientWidth); }); o.observe(e); };
  const seen = [...all.flatMap((b) => [b.x, b.x + b.w].flatMap((x) => [b.y, b.y + b.d].flatMap((y) => [flat(x, y, b.z), flat(x, y, b.z + b.h)]))), ...walk.map(([x, y]) => flat(x, y, 0))];
  if (!across || !seen.length) return h('div.pt-map', { key: name, made });
  const xs = seen.map((s) => s[0]), ys = seen.map((s) => s[1]), left = Math.min(...xs), top = Math.min(...ys), w = Math.max(...xs) - left, t = Math.max(...ys) - top, rim = 14, k = Math.min((across - 2 * rim) / Math.max(w, 0.1), (430 - 2 * rim) / Math.max(t, 0.1)), high = t * k + 2 * rim, dx = (across - w * k) / 2 - left * k, dy = rim - top * k;
  const at = (x: number, y: number, z: number): P => { const [a, b] = flat(x, y, z); return [a * k + dx, b * k + dy]; }, way = (all_: P[]) => all_.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  const drawn = all.map((b) => { const { x, y, z } = b, x2 = x + b.w, y2 = y + b.d, z2 = z + b.h, lid = [at(x, y, z2), at(x2, y, z2), at(x2, y2, z2), at(x, y2, z2)], c: P = [(Math.min(...lid.map((o) => o[0])) + Math.max(...lid.map((o) => o[0]))) / 2, (Math.min(...lid.map((o) => o[1])) + Math.max(...lid.map((o) => o[1]))) / 2];
    return { b, c, faces: [[[at(x, y2, z2), at(x2, y2, z2), at(x2, y2, z), at(x, y2, z)], 25], ...(front ? [] : [[[at(x2, y, z2), at(x2, y2, z2), at(x2, y2, z), at(x2, y, z)], 42]]), [lid, -12]] as [P[], number][] }; });
  // the names: the chosen one first, then those with something to tell. One that finds no room is left out; its box can still be pressed.
  const names: { b: J; r: Box }[] = [], rank = (b: J) => (b.on ? 2 : 0) + (b.note ? 1 : 0);
  for (const { b, c } of drawn.filter((x) => x.b.label).sort((x, y) => rank(y.b) - rank(x.b))) { const full = [b.tag, b.label].filter(Boolean).join(' '), nw = Math.max(wide(full, true), b.note ? wide(b.note, false) : 0) + 12, nh = 14 + (b.note ? 14 : 0) + 6;
    const r = TRIES.map(([x, y]) => ({ x: Math.max(0, Math.min(c[0] - nw / 2 + x, across - nw)), y: Math.max(0, Math.min(c[1] - nh / 2 + y, high - nh)), w: nw, h: nh })).find((q) => !names.some((n) => crosses(n.r, q))); if (r) names.push({ b, r }); }
  const press = (b: J) => (b.act ? { role: 'button', tabindex: 0, 'aria-label': `${b.label ?? ''} ${b.note ?? ''}`.trim(), 'aria-pressed': String(!!b.on), onclick: () => d.use(b.act), onkeydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); d.use(b.act); } } } : { 'aria-hidden': 'true' });
  return h('div.pt-map', { key: name, made, role: 'group', 'aria-label': p.label }, h('svg', { viewBox: `0 0 ${across} ${high.toFixed(1)}`, width: across, height: high.toFixed(1) },
    walk.length > 1 ? [h('path.pt-walk', { d: way(walk.map(([x, y]) => at(x, y, 0))) }), h('circle.pt-start', { cx: at(walk[0]![0], walk[0]![1], 0)[0], cy: at(walk[0]![0], walk[0]![1], 0)[1], r: 5 })] : null,
    drawn.map(({ b, faces }) => h('g', { class: `${b.faint ? 'pt-thin' : ''}${b.on ? ' pt-on' : ''}${b.act ? ' pt-can' : ''}`, style: `--c:${b.colour}`, ...(b.act && b.label ? press(b) : b.act ? { onclick: () => d.use(b.act) } : {}) }, faces.map(([f, shade]) => h('path', { d: `${way(f)}Z`, style: `fill:color-mix(in srgb, ${b.colour}, ${shade < 0 ? '#fff' : '#000'} ${Math.abs(shade)}%)` })))),
    names.map(({ b, r }) => h('g.pt-name-tag', { class: b.on ? 'pt-on' : '', 'aria-hidden': 'true', onclick: b.act ? () => d.use(b.act) : null }, h('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: 8 }), h('text', { x: r.x + r.w / 2, y: r.y + 14 }, [b.tag, b.label].filter(Boolean).join(' ')), b.note ? h('text.pt-tell', { x: r.x + r.w / 2, y: r.y + 28 }, b.note) : null))));
}
