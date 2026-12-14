/**
 * Settings > Plugins. The top is the downloader (paste Author/Repo/Folder, like a theme pack) and the featured plugins from the
 * app's repository (plugins/host.ts); below is every plugin with its switch and a button that opens its own page. A plugin's page replaces
 * this list (`?tab=plugins&plugin=<id>`): plugin settings are never stacked into one long expanding list.
 */
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Download, Trash2 } from 'lucide-react';
import { Section } from './Section.tsx';
import { cn } from '../lib/cn.ts';
import { contextFor, ensureLoaded, installPlugin, pluginById, pluginRows, removePlugin, setPluginOn, usePlugins } from '../plugins/registry.ts';
import { parseSource, parseStore, trustedSource, type StoreEntry } from '../plugins/pluginsPure.ts';
import { getText } from '../plugins/github.ts';
import { APP, SOURCE_EXAMPLE, STORE } from '../plugins/host.ts';

const TOKEN_KEY = 'turbo.plugins.token';

export function PluginsTab() {
  const [params, setParams] = useSearchParams();
  const open = params.get('plugin');
  const go = (id: string | null) => setParams(id ? { tab: 'plugins', plugin: id } : { tab: 'plugins' });
  return open ? <PluginPage id={open} back={() => go(null)} /> : <PluginList openPage={go} />;
}

function Switch({ on, disabled, onChange, label }: { on: boolean; disabled?: boolean; onChange: (v: boolean) => void; label: string }) {
  return <label className={cn('flex shrink-0 items-center gap-2 text-sm', disabled && 'opacity-60')}>
    <input type="checkbox" checked={on} disabled={disabled} onChange={(e) => onChange(e.target.checked)} aria-label={label} /><span>{on ? 'On' : 'Off'}</span>
  </label>;
}

function PluginList({ openPage }: { openPage: (id: string) => void }) {
  const st = usePlugins();
  const rows = pluginRows(st);
  const [input, setInput] = useState('');
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) ?? '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [askTrust, setAskTrust] = useState<string | null>(null);
  const [store, setStore] = useState<StoreEntry[] | 'loading' | string>('loading');

  useEffect(() => {
    let live = true;
    getText(STORE.owner, STORE.repo, STORE.path, token || undefined)
      .then((f) => { if (live) setStore(parseStore(JSON.parse(f.text))); })
      .catch((e) => { if (live) setStore(`Could not read the featured list: ${(e as Error).message}`); });
    return () => { live = false; };
  }, [token]);

  const saveToken = (v: string) => { setToken(v); try { if (v) localStorage.setItem(TOKEN_KEY, v); else localStorage.removeItem(TOKEN_KEY); } catch { /* not kept */ } };

  async function install(src: string, trusted?: boolean) {
    const s = parseSource(src);
    if (!s) { setMsg(`Write it as ${SOURCE_EXAMPLE}.`); return; }
    if (!trusted && !trustedSource(s)) { setAskTrust(src); setMsg(null); return; }
    setAskTrust(null); setBusy(true); setMsg(null);
    try {
      const r = await installPlugin(src, { token, trusted: true });
      setMsg(r.message); if (r.ok) setInput('');
    } finally { setBusy(false); }
  }

  const installedIds = new Set(rows.map((r) => r.id));
  return <>
    <Section title="Get plugins">
      <p className="text-sm text-muted">Paste a plugin as <span className="font-mono">Author/Repo/Folder</span>, the same way as a theme pack. Downloaded plugins start switched off.</p>
      <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); void install(input.trim()); }}>
        <input className="input min-w-0 flex-1 font-mono text-sm" value={input} onChange={(e) => { setInput(e.target.value); setAskTrust(null); }} placeholder="Author/Repo/Folder" aria-label="Plugin, as Author/Repo/Folder" spellCheck={false} autoCapitalize="off" />
        <button type="submit" className="btn btn-accent" disabled={busy || !input.trim()}><Download size={15} />{busy ? 'Downloading…' : 'Download'}</button>
      </form>
      {askTrust && <div className="space-y-2 rounded-theme border border-line p-3 text-sm" role="alert">
        <p><span className="font-mono">{askTrust}</span> is not from TurboNZL. A plugin runs code inside {APP.name} with the same access as the app (your library, your settings and tokens on this device). Only download it if you trust whoever wrote it.</p>
        <div className="flex flex-wrap gap-2"><button className="btn" onClick={() => void install(askTrust, true)}>Download anyway</button><button className="btn btn-ghost" onClick={() => setAskTrust(null)}>Cancel</button></div>
      </div>}
      {msg && <p className="text-sm text-muted" aria-live="polite">{msg}</p>}
      <details className="text-sm">
        <summary className="cursor-pointer text-muted">GitHub token for private plugin repositories{token ? ' (set)' : ''}</summary>
        <label className="mt-2 block space-y-1"><input className="input w-full font-mono" type="password" autoComplete="off" value={token} onChange={(e) => saveToken(e.target.value.trim())} placeholder="fine-grained token, Contents: read" aria-label="GitHub token for plugins" />
          <span className="block text-xs text-muted">Only used to download plugins and the featured list. It stays on this device.</span></label>
      </details>
      <div className="space-y-2">
        <h3 className="text-sm font-semibold">Featured</h3>
        {store === 'loading' ? <p className="text-sm text-muted">Reading the list…</p>
          : typeof store === 'string' ? <p className="text-sm text-muted">{store}</p>
          : !store.length ? <p className="text-sm text-muted">No featured plugins yet.</p>
          : <ul className="divide-y divide-line/60 rounded-theme border border-line">
            {store.map((e) => (
              <li key={e.id} className="flex items-center gap-3 px-3 py-2 text-sm">
                <div className="min-w-0 flex-1"><div className="font-medium">{e.name}</div><div className="text-xs text-muted">{e.description}</div></div>
                {installedIds.has(e.id) ? <span className="text-xs text-muted">Installed</span>
                  : <button className="btn !px-2 !py-1 text-xs" disabled={busy} onClick={() => void install(e.source)}><Download size={14} />Download</button>}
              </li>))}
          </ul>}
      </div>
    </Section>

    <Section title="Plugins">
      <ul className="divide-y divide-line/60 rounded-theme border border-line">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-3 px-3 py-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2"><span className="font-medium">{r.name}</span><span className="text-xs text-muted">{r.version}{r.builtIn ? ' · built in' : r.source ? ` · ${r.source}` : ''}</span></div>
              <p className="text-sm text-muted">{r.description}</p>
              {(r.blocked || r.error) && <p className="text-xs text-bad">{r.error ?? r.blocked}</p>}
            </div>
            <Switch on={r.on && !r.blocked} disabled={!!r.blocked} onChange={(v) => void setPluginOn(r.id, v)} label={`${r.name} on or off`} />
            {!r.builtIn && <button className="btn btn-ghost !p-1.5" aria-label={`Remove ${r.name}`} title="Remove" onClick={() => removePlugin(r.id)}><Trash2 size={15} /></button>}
            {r.hasPage && <button className="btn" onClick={() => openPage(r.id)} aria-label={`Open the ${r.name} page`}>Open<ChevronRight size={15} /></button>}
          </li>))}
      </ul>
    </Section>
  </>;
}

function PluginPage({ id, back }: { id: string; back: () => void }) {
  const st = usePlugins();
  const row = pluginRows(st).find((r) => r.id === id);
  const [loading, setLoading] = useState(false);
  useEffect(() => { if (row && !row.loaded) { setLoading(true); void ensureLoaded(id).finally(() => setLoading(false)); } }, [id, row?.loaded]); // eslint-disable-line react-hooks/exhaustive-deps
  const plugin = pluginById(id);
  const ctx = useMemo(() => contextFor(id), [id]);
  const Page = plugin?.Page;
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center gap-3">
      <button className="btn btn-ghost" onClick={back}><ArrowLeft size={15} />Plugins</button>
      <h2 className="min-w-0 flex-1 truncate text-lg font-semibold">{row?.name ?? id}</h2>
      {row && <Switch on={row.on && !row.blocked} disabled={!!row.blocked} onChange={(v) => void setPluginOn(id, v)} label={`${row.name} on or off`} />}
    </div>
    {!row ? <p className="text-sm text-muted">This plugin is not installed on this device.</p>
      : row.blocked ? <p className="text-sm text-bad">{row.blocked}</p>
      : loading ? <p className="text-sm text-muted">Loading…</p>
      : row.error ? <p className="text-sm text-bad">{row.error}</p>
      : Page ? <Page ctx={ctx} />
      : <p className="text-sm text-muted">This plugin has no settings.</p>}
  </div>;
}
