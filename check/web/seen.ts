// A description that notes which of its fields the painter reads: the twin of check/android's Seen.kt. A field that no example made it read is ignored by the painter,
// which nobody would notice. What this does not find: a field that is read and then not drawn.
const there = new Set<string>(), read = new Set<string>();
/** The same thing under several names. */
const SAME: Record<string, string> = { tools: 'key', by_title: 'key', keys: 'key', foot: 'button', buttons: 'button', button: 'button', save: 'button', beside: 'button', under: 'menu', running: 'line', items: 'tile' };
/** Fields that are not the painter's to read. */
const FINE = new Set([
  'window.again', // the app asks the core again
  'sections.area', // a layout for a wide window
  'say.seconds', // the app takes the message away
]);
const nothing = (v: unknown): boolean => v === false || v === '' || v === null || (Array.isArray(v) && !v.length);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function wrap(v: any, key: string): any {
  if (Array.isArray(v)) return v.map((x) => wrap(x, key));
  if (!v || typeof v !== 'object') return v;
  const name: string = v.part || (typeof v.act === 'string' && Object.keys(v).length <= 3 ? 'act' : key), kind = SAME[name] ?? name;
  const o: Record<string, unknown> = {};
  for (const [k, x] of Object.entries(v)) { o[k] = k === 'of' ? x : wrap(x, k); if (!nothing(x)) there.add(`${kind}.${k}`); }
  return new Proxy(o, { get: (t, p, r) => { if (typeof p === 'string') read.add(`${kind}.${p}`); return Reflect.get(t, p, r); } });
}
export const seen = { wrap, ignored: (): string[] => [...there].filter((x) => !read.has(x) && !FINE.has(x)).sort() };
