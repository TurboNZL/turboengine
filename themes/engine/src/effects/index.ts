import { getStyle } from '../catalog.ts';
import { options } from '../options.ts';
import { setHost, type EffectsHost } from './host.ts';
import { syncAll } from './all.ts';

/** Version of the contract between the engine and a downloaded effects module (the `EffectsHost` it is given and the `create` it exports). */
export const EFFECTS_API = 1;

const host: EffectsHost = { getStyle: (id) => getStyle(id), options: () => options() };
setHost(host);

type Remote = { sync(styleId: string): void };
let remote: Remote | null = null;
let remoteHash = '';

/** Turns on the scripted extras the active style asks for and off the ones it does not: with the downloaded effects when they are loaded, else the ones built in. */
export function syncEffects(styleId: string) {
  (remote ? remote.sync : syncAll)(styleId);
}

export const loadedEffectsHash = () => remoteHash;

/**
 * Runs a downloaded effects module (already checked against its hash and the contract version by the caller) in place of the built-in effects. The built-in ones
 * are switched off first (no style has the empty id, so every effect turns off). Returns false when the module cannot be started: the built-in effects stay.
 */
export async function useRemoteEffects(code: string, hash: string): Promise<boolean> {
  if (remote && remoteHash === hash) return true;
  let url = '';
  try {
    url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    const mod = (await import(/* @vite-ignore */ url)) as { create?: (h: EffectsHost) => Remote };
    if (typeof mod.create !== 'function') return false;
    const next = mod.create(host);
    if (!next || typeof next.sync !== 'function') return false;
    (remote ? remote.sync : syncAll)(''); // the previous effects (built in or an older download) let go of the page
    remote = next; remoteHash = hash;
    if (typeof document !== 'undefined') next.sync(document.documentElement.dataset.ui ?? ''); // the look on screen now runs on the new effects
    return true;
  } catch { return false; } finally { if (url) setTimeout(() => URL.revokeObjectURL(url), 10_000); }
}

/** Back to the built-in effects (a download that went wrong). */
export function dropRemoteEffects() { if (remote) { remote.sync(''); remote = null; remoteHash = ''; } }
