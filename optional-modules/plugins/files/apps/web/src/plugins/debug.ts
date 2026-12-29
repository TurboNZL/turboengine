/**
 * Debug breadcrumbs. App code calls `dbg('swipe:end', {...})` freely; it costs nothing until a plugin (the feedback toolbar's
 * recorder) listens through `host.debug.listen`. Elements worth watching while recording carry `data-debug-watch`.
 */
type Listener = (kind: string, data?: unknown) => void;
const listeners = new Set<Listener>();

export function dbg(kind: string, data?: unknown) {
  if (!listeners.size) return;
  for (const l of listeners) { try { l(kind, data); } catch { /* a listener's own problem */ } }
}

export function listenDebug(fn: Listener): () => void {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}
