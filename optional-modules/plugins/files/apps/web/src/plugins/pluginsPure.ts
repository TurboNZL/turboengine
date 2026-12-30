/** Pure parts of the plugin system: where a plugin comes from, whether its manifest is usable, which store entries to show. No DOM. */
import { type PluginLink, type SongRef, type TurboPlugin, PLUGIN_API, type PluginManifest } from './api.ts';

export interface PluginSource { owner: string; repo: string; dir: string; ref: string }

/** `Author/Repo/Folder` (folder optional, `@ref` optional; a github.com/…/tree/<ref>/… link works too). */
export function parseSource(input: string): PluginSource | null {
  let v = input.trim().replace(/\.git$/, '');
  const tree = /^https?:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/tree\/([\w.\-/]+?)(?:\/(.*))?$/.exec(v);
  if (tree) {
    const [, owner, repo, ref, dir = ''] = tree;
    return { owner, repo, ref, dir: dir.replace(/\/+$/, '') };
  }
  v = v.replace(/^https?:\/\/github\.com\//, '');
  let ref = 'main';
  const at = v.lastIndexOf('@');
  if (at > 0) { ref = v.slice(at + 1); v = v.slice(0, at); }
  const parts = v.split('/').filter(Boolean);
  if (parts.length < 2 || !ref) return null;
  if (!parts.every((p) => /^[\w.-]+$/.test(p) && p !== '..' && p !== '.')) return null;
  return { owner: parts[0], repo: parts[1], dir: parts.slice(2).join('/'), ref };
}

export const sourceLabel = (s: PluginSource) => `${s.owner}/${s.repo}${s.dir ? `/${s.dir}` : ''}${s.ref !== 'main' ? `@${s.ref}` : ''}`;

/** Plugins from the owner's own account are trusted; anything else asks first, because a plugin runs code with the app's rights. */
export const trustedSource = (s: PluginSource) => s.owner.toLowerCase() === 'turbonzl';

/** Checks a downloaded `plugin.json`. Returns the problems; an empty list means usable. */
export function manifestProblems(m: unknown): string[] {
  const p: string[] = [];
  if (!m || typeof m !== 'object') return ['plugin.json is not an object'];
  const o = m as Record<string, unknown>;
  for (const k of ['id', 'name', 'description', 'version'] as const) if (typeof o[k] !== 'string' || !(o[k] as string).trim()) p.push(`missing "${k}"`);
  if (typeof o.id === 'string' && !/^[a-z0-9][a-z0-9-]{0,40}$/.test(o.id)) p.push('"id" must be lower-case letters, digits and dashes');
  if (typeof o.api !== 'number') p.push('missing "api" (the plugin API version it was written for)');
  if (o.entry !== undefined && (typeof o.entry !== 'string' || !/^[\w.-]+\.m?js$/.test(o.entry))) p.push('"entry" must be a .js file in the same folder');
  return p;
}

/** Why a plugin cannot be switched on in this app, or null when it can. */
export function incompatibility(api: number): string | null {
  if (api === PLUGIN_API) return null;
  return api < PLUGIN_API
    ? `Written for an older version of this app (plugin API ${api}, this app has ${PLUGIN_API}). Its page may not match the current looks, so it stays off until it is updated.`
    : `Needs a newer version of this app (plugin API ${api}, this app has ${PLUGIN_API}). Update the app to use it.`;
}

export const asManifest = (m: unknown): PluginManifest => m as PluginManifest;

/** One entry of the featured plugins list (`STORE` in the app's plugins/host.ts). */
export interface StoreEntry { id: string; name: string; description: string; source: string; author?: string }

export function parseStore(json: unknown): StoreEntry[] {
  const list = (json && typeof json === 'object' && Array.isArray((json as { plugins?: unknown }).plugins)) ? (json as { plugins: unknown[] }).plugins : [];
  return list.filter((e): e is StoreEntry => !!e && typeof e === 'object'
    && ['id', 'name', 'description', 'source'].every((k) => typeof (e as Record<string, unknown>)[k] === 'string')
    && !!parseSource((e as StoreEntry).source));
}

/** Which plugins are switched on: saved choices win, otherwise the plugin's own default (downloaded ones start off). */
export function isOn(saved: Record<string, boolean>, id: string, defaultOn: boolean | undefined): boolean {
  return id in saved ? saved[id] : !!defaultOn;
}

/** The song-menu links of these plugins (the ones that are on). A plugin that fails, or gives an address that is not `https:`, adds nothing. */
export function linksFrom(plugins: TurboPlugin[], song: SongRef): PluginLink[] {
  return plugins.flatMap((p) => {
    try { return (p.songLinks?.(song) ?? []).filter((l) => typeof l.label === 'string' && /^https:\/\//.test(l.url)); } catch { return []; }
  });
}
