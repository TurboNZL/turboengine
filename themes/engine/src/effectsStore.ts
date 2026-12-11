import { EFFECTS_API, dropRemoteEffects, loadedEffectsHash, useRemoteEffects } from './effects/index.ts';
import { hashText } from './hash.ts';
import { safeGet, safeRemove, safeSet, storageKey } from './options.ts';
import type { Manifest } from './types.ts';
import type { Source } from './source.ts';

/**
 * Scripted effects (Liquid Glass lens, menu unfold, the neck, sliders...) are code, so they are held to stricter rules than themes: they are only taken from a source
 * flagged `trusted` (TurboNZL's repositories), only for the contract version this engine speaks (EFFECTS_API), and only when the file matches the hash in the manifest.
 * Anything that fails leaves the effects built into the app running.
 */
interface StoredEffects { api: number; hash: string; code: string }
const KEY = () => storageKey('effects');

const readStored = (): StoredEffects | null => {
  const raw = safeGet(KEY());
  if (!raw) return null;
  try {
    const s = JSON.parse(raw) as StoredEffects;
    if (s.api !== EFFECTS_API || typeof s.code !== 'string' || hashText(s.code) !== s.hash) { safeRemove(KEY()); return null; }
    return s;
  } catch { return null; }
};

/** At start: runs the effects downloaded earlier (if any, and still valid). */
export async function startStoredEffects(): Promise<void> {
  const s = readStored();
  if (s) await useRemoteEffects(s.code, s.hash);
}

/** Downloads newer effects when the manifest names some. Never throws. */
export async function updateEffects(source: Source, head: Manifest): Promise<void> {
  try {
    const e = head.effects;
    if (!source.trusted || !e || e.api !== EFFECTS_API || e.hash === loadedEffectsHash()) return;
    const code = await source.fetchText(e.file);
    if (hashText(code) !== e.hash) return;
    if (await useRemoteEffects(code, e.hash)) safeSet(KEY(), JSON.stringify({ api: EFFECTS_API, hash: e.hash, code } satisfies StoredEffects));
    else { dropRemoteEffects(); safeRemove(KEY()); }
  } catch { /* offline or refused: the effects already running stay */ }
}

export const forgetEffects = () => { dropRemoteEffects(); safeRemove(KEY()); };
