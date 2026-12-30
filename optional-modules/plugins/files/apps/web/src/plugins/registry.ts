/**
 * The plugin registry: built-in plugins, downloaded plugins (kept on this device), which are switched on, and running them.
 * `startPlugins()` is called once from main.tsx; after that, switching a plugin on or off starts or stops it at once.
 */
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { create } from 'zustand';
import { PLUGIN_API, type PluginContext, type PluginHost, type PluginLink, type PluginManifest, type SongRef, type TurboPlugin } from './api.ts';
import { getText } from './github.ts';
import { incompatibility, isOn, linksFrom, manifestProblems, parseSource, sourceLabel, type PluginSource } from './pluginsPure.ts';
import { listenDebug } from './debug.ts';
// the app's own facts (built-in plugins, its name and look, the shared UI): plugins/host.ts is not part of the engine module
import { APP, BUILT_IN, SOURCE_EXAMPLE, UI } from './host.ts';
import * as hostModule from './host.ts';

/**
 * Optional, from host.ts (`export const CODE_STORE`): where a downloaded plugin's code is kept when the page may not import a
 * Blob URL (a browser extension's page, any page with a strict script CSP). `active()` says whether it can be used right now;
 * when the host has none, or it is not active, the code is kept in localStorage and imported from a Blob URL as before.
 */
export interface PluginCodeStore {
  active(): boolean;
  /** Keeps the plugin where `url()` can import it; throws with a message for the person when it cannot. */
  keep(manifest: PluginManifest, code: string): Promise<void>;
  /** An address `import()` may load; `version` changes with every download (the module cache is per address). */
  url(id: string, version: string): string;
  drop(id: string): Promise<void>;
}
const codeStore = (): PluginCodeStore | null => { const s = (hostModule as { CODE_STORE?: PluginCodeStore | null }).CODE_STORE; return s && s.active() ? s : null; };

/** A downloaded plugin as kept on this device. Its code is stored separately (it can be large). */
export interface InstalledPlugin { manifest: PluginManifest; source: PluginSource; installedAt: string }

const ON_KEY = 'turbo.plugins.on';
const INSTALLED_KEY = 'turbo.plugins.installed';
const codeKey = (id: string) => `turbo.plugins.code.${id}`;

const readJson = <T,>(key: string, fallback: T): T => { try { const v = JSON.parse(localStorage.getItem(key) ?? 'null'); return v ?? fallback; } catch { return fallback; } };
const writeJson = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage full */ } };

export interface PluginRow {
  id: string; name: string; description: string; version: string; author?: string;
  builtIn: boolean; on: boolean; hasPage: boolean;
  /** Why it cannot be switched on, if it cannot. */
  blocked: string | null;
  /** Where a downloaded plugin came from. */
  source?: string;
  /** A downloaded plugin whose code has not been loaded yet (it loads when switched on or opened). */
  loaded: boolean;
  error?: string;
}

interface State {
  saved: Record<string, boolean>;
  installed: InstalledPlugin[];
  /** Downloaded plugins whose module has been loaded. */
  loaded: Record<string, TurboPlugin>;
  errors: Record<string, string>;
  rev: number;
}

export const usePlugins = create<State>(() => ({ saved: readJson(ON_KEY, {}), installed: readJson(INSTALLED_KEY, []), loaded: {}, errors: {}, rev: 0 }));
const bump = (patch: Partial<State>) => usePlugins.setState((s) => ({ ...patch, rev: s.rev + 1 }));

const running = new Map<string, () => void>();

export function pluginById(id: string): TurboPlugin | undefined {
  return BUILT_IN.find((p) => p.id === id) ?? usePlugins.getState().loaded[id];
}

/** The rows of Settings > Plugins (built-in first, then downloaded in install order). */
export function pluginRows(st: State = usePlugins.getState()): PluginRow[] {
  const rows: PluginRow[] = BUILT_IN.map((p) => ({
    id: p.id, name: p.name, description: p.description, version: p.version, author: p.author, builtIn: true,
    on: isOn(st.saved, p.id, p.defaultOn), hasPage: !!p.Page, blocked: incompatibility(p.api), loaded: true,
  }));
  for (const i of st.installed) {
    const p = st.loaded[i.manifest.id];
    rows.push({
      id: i.manifest.id, name: p?.name ?? i.manifest.name, description: p?.description ?? i.manifest.description, version: p?.version ?? i.manifest.version,
      author: i.manifest.author, builtIn: false, on: isOn(st.saved, i.manifest.id, false), hasPage: p ? !!p.Page : true,
      blocked: incompatibility(p?.api ?? i.manifest.api), source: sourceLabel(i.source), loaded: !!p, error: st.errors[i.manifest.id],
    });
  }
  return rows;
}

function toast(text: string) {
  const d = document.createElement('div');
  d.className = 'card bt-panel fixed bottom-24 left-1/2 z-[2147483002] -translate-x-1/2 px-4 py-2 text-sm shadow-lg';
  // the same place in inline style too, so apps without these utility classes (TurboViewer's plain CSS) still show it at the bottom
  d.style.cssText = 'position:fixed;bottom:6rem;left:50%;transform:translateX(-50%);z-index:2147483002;padding:.5rem 1rem;font-size:.875rem';
  d.setAttribute('role', 'status'); d.textContent = text;
  document.body.append(d); setTimeout(() => d.remove(), 3500);
}

export function contextFor(id: string): PluginContext {
  const prefix = `turbo.plugin.${id}.`;
  return {
    id,
    storage: { get: (k, fb) => readJson(prefix + k, fb), set: (k, v) => writeJson(prefix + k, v) },
    toast,
    navigate: (to) => { history.pushState(null, '', to); dispatchEvent(new PopStateEvent('popstate')); },
  };
}

const host: PluginHost = { api: PLUGIN_API, React, ReactDOM, app: APP, debug: { listen: listenDebug }, ui: UI };

/** Imports a downloaded plugin's stored code. The module's default export is `(host) => TurboPlugin`. */
async function loadInstalled(i: InstalledPlugin): Promise<TurboPlugin | null> {
  const id = i.manifest.id;
  const have = usePlugins.getState().loaded[id]; if (have) return have;
  const store = codeStore();
  let url: string;
  if (store) url = store.url(id, i.installedAt);
  else {
    const code = localStorage.getItem(codeKey(id));
    if (!code) { bump({ errors: { ...usePlugins.getState().errors, [id]: 'Its code is missing on this device. Remove it and download it again.' } }); return null; }
    url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
  }
  try {
    const mod = await import(/* @vite-ignore */ url) as { default?: (h: PluginHost) => TurboPlugin };
    if (typeof mod.default !== 'function') throw new Error('its module has no default export');
    const p = mod.default(host);
    if (!p || p.id !== id) throw new Error(`it says its id is "${p?.id}", but plugin.json says "${id}"`);
    const { errors } = usePlugins.getState(); const rest = { ...errors }; delete rest[id];
    bump({ loaded: { ...usePlugins.getState().loaded, [id]: p }, errors: rest });
    return p;
  } catch (e) {
    bump({ errors: { ...usePlugins.getState().errors, [id]: `Could not load: ${(e as Error).message}` } });
    return null;
  } finally { if (url.startsWith('blob:')) URL.revokeObjectURL(url); }
}

/** Makes sure a downloaded plugin's module is loaded (for its page), without switching it on. */
export async function ensureLoaded(id: string): Promise<TurboPlugin | null> {
  const b = BUILT_IN.find((p) => p.id === id); if (b) return b;
  const i = usePlugins.getState().installed.find((x) => x.manifest.id === id);
  return i ? loadInstalled(i) : null;
}

function start(p: TurboPlugin) {
  if (running.has(p.id) || incompatibility(p.api) || !p.activate) return;
  try {
    const stop = p.activate(contextFor(p.id));
    running.set(p.id, typeof stop === 'function' ? stop : () => undefined);
  } catch (e) {
    bump({ errors: { ...usePlugins.getState().errors, [p.id]: `Failed to start: ${(e as Error).message}` } });
  }
}
function stop(id: string) {
  const s = running.get(id); running.delete(id);
  try { s?.(); } catch { /* a plugin's own clean-up failed; it is off either way */ }
}

export async function setPluginOn(id: string, on: boolean) {
  const saved = { ...usePlugins.getState().saved, [id]: on }; writeJson(ON_KEY, saved); bump({ saved });
  if (!on) { stop(id); return; }
  const p = await ensureLoaded(id);
  if (p) start(p);
}

/** Starts every plugin that is switched on. Call once at startup. */
export function startPlugins() {
  if (APP.embedded) return; // a preview window never runs plugins (the page around it already does)
  const st = usePlugins.getState();
  for (const p of BUILT_IN) if (isOn(st.saved, p.id, p.defaultOn)) start(p);
  for (const i of st.installed) if (isOn(st.saved, i.manifest.id, false)) void loadInstalled(i).then((p) => { if (p) start(p); });
}

export type InstallResult = { ok: true; message: string; id: string } | { ok: false; message: string; needsTrust?: boolean };

/**
 * Downloads a plugin folder (Author/Repo/Folder) and keeps it on this device, switched off.
 * `trusted` must be true for a plugin from outside TurboNZL: the caller asks the user first, because a plugin runs code.
 */
export async function installPlugin(input: string, opts: { token?: string; trusted: boolean }): Promise<InstallResult> {
  const src = parseSource(input);
  if (!src) return { ok: false, message: `Write it as ${SOURCE_EXAMPLE}.` };
  if (!opts.trusted) return { ok: false, needsTrust: true, message: `${sourceLabel(src)} is not from TurboNZL.` };
  const at = (f: string) => (src.dir ? `${src.dir}/${f}` : f);
  let manifest: PluginManifest;
  try {
    const raw = JSON.parse((await getText(src.owner, src.repo, at('plugin.json'), opts.token || undefined, src.ref)).text) as unknown;
    const problems = manifestProblems(raw);
    if (problems.length) return { ok: false, message: `Its plugin.json is not usable: ${problems.join('; ')}.` };
    manifest = raw as PluginManifest;
  } catch (e) { return { ok: false, message: (e as Error).message.includes('was not found') ? `No plugin.json in ${sourceLabel(src)}. ${(e as Error).message}` : (e as Error).message }; }
  if (BUILT_IN.some((b) => b.id === manifest.id)) return { ok: false, message: `"${manifest.id}" is built into ${APP.name} already.` };
  let code: string;
  try { code = (await getText(src.owner, src.repo, at(manifest.entry ?? 'index.js'), opts.token || undefined, src.ref)).text; }
  catch (e) { return { ok: false, message: (e as Error).message }; }
  const store = codeStore();
  if (store) { try { await store.keep(manifest, code); } catch (e) { return { ok: false, message: (e as Error).message }; } }
  else { try { localStorage.setItem(codeKey(manifest.id), code); } catch { return { ok: false, message: 'There is no room left on this device to keep it.' }; } }
  stop(manifest.id);
  const st = usePlugins.getState();
  const loaded = { ...st.loaded }; delete loaded[manifest.id];
  const installed = [...st.installed.filter((i) => i.manifest.id !== manifest.id), { manifest, source: src, installedAt: new Date().toISOString() }];
  writeJson(INSTALLED_KEY, installed); bump({ installed, loaded });
  const why = incompatibility(manifest.api);
  // a plugin that was switched on runs the version just downloaded at once (the old one was stopped above)
  if (!why && isOn(st.saved, manifest.id, false)) {
    const p = await loadInstalled(installed[installed.length - 1]);
    if (p) start(p);
    return { ok: true, id: manifest.id, message: `Downloaded ${manifest.name} ${manifest.version} and restarted it.` };
  }
  return { ok: true, id: manifest.id, message: why ? `Downloaded ${manifest.name}, but it cannot be switched on: ${why}` : `Downloaded ${manifest.name} ${manifest.version}. Switch it on below.` };
}

export function removePlugin(id: string) {
  stop(id);
  const st = usePlugins.getState();
  const installed = st.installed.filter((i) => i.manifest.id !== id);
  const loaded = { ...st.loaded }; delete loaded[id];
  const saved = { ...st.saved }; delete saved[id];
  const store = codeStore();
  if (store) void store.drop(id).catch(() => undefined);
  else { try { localStorage.removeItem(codeKey(id)); } catch { /* gone anyway */ } }
  writeJson(INSTALLED_KEY, installed); writeJson(ON_KEY, saved); bump({ installed, loaded, saved });
}

export const isRunning = (id: string) => running.has(id);

/** What the plugins that are on add to a song's menu. */
export function songLinks(song: SongRef): PluginLink[] {
  const st = usePlugins.getState();
  const all = [...BUILT_IN, ...Object.values(st.loaded)];
  return linksFrom(all.filter((p) => !incompatibility(p.api) && isOn(st.saved, p.id, p.builtIn && p.defaultOn)), song);
}
