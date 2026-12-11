import { useState } from 'react';
import { Plus, RefreshCw, Trash2, Undo2 } from 'lucide-react';
import { Section } from './Section.tsx';
import { useStore } from '../lib/store.ts';
import { themeEngine } from '../lib/appearance.ts';
import { useCatalog } from '../lib/useCatalog.ts';

/** Where the look comes from, and the button that fetches newer themes. The themes live in their own repository, so they can change without an app update. */
export function ThemeUpdates() {
  useCatalog();
  const { settings, updateSettings } = useStore();
  const engine = themeEngine(settings);
  const v = engine.version();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function check() {
    setBusy(true); setMsg(null);
    try { setMsg((await engine.update()).message); } finally { setBusy(false); }
  }

  return (
    <Section title="Themes">
      <p className="text-sm text-muted">
        The colours, UI styles and layouts come from the turbothemes repository, not from this app, so they can improve without an app update.
        {' '}Now using: <span className="font-medium text-fg">{v.origin === 'downloaded' ? 'downloaded themes' : 'the themes built into this app'}</span> <span className="tabular-nums">({v.hash})</span>
        {v.checkedAt ? <>, last checked {new Date(v.checkedAt).toLocaleString()}</> : null}.
      </p>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={settings.themeUpdates} onChange={(e) => updateSettings({ themeUpdates: e.target.checked })} />Look for newer themes automatically</label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={settings.kitPopups} onChange={(e) => updateSettings({ kitPopups: e.target.checked })} />Try the TypeScript port of the kit's popups on menus opened from a button (Liquid Glass only, a test)</label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={settings.kitMenus} onChange={(e) => updateSettings({ kitMenus: e.target.checked })} />Try the liquid-glass kit's own menu on the Add button (Liquid Glass only, a test)</label>
      <label className="block text-sm"><span className="mb-1 block font-medium">GitHub access token <span className="font-normal text-muted">(only if the themes repository is private)</span></span>
        <input type="password" autoComplete="off" className="input" value={settings.themesToken} onChange={(e) => updateSettings({ themesToken: e.target.value.trim() })} placeholder="github_pat_…" />
        <span className="text-xs text-muted">Needs read access to the repository's contents. Kept on this device only. From {v.source}.</span></label>
      <div className="flex flex-wrap items-center gap-2">
        <button className="btn" disabled={busy} onClick={() => void check()}><RefreshCw size={15} className={busy ? 'animate-spin' : ''} />Check for newer themes</button>
        {v.origin === 'downloaded' && <button className="btn" onClick={() => { engine.resetToBuiltin(); setMsg('Back to the themes built into this app.'); }}><Undo2 size={15} />Use the built-in themes</button>}
        {msg && <span className="text-sm text-muted" aria-live="polite">{msg}</span>}
      </div>
    </Section>
  );
}

/**
 * Extra looks are not part of the app: paste Author/Repo/Folder (the folder holds a built theme pack) and the looks arrive in the pickers above.
 * Nothing is installed by default, so a licensed or optional design never ships inside the program.
 */
export function ExtraLooks() {
  useCatalog();
  const { settings } = useStore();
  const engine = themeEngine(settings);
  const [repo, setRepo] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const packs = engine.packs.list();
  async function add() {
    if (!repo.trim()) return;
    setBusy(true); setMsg(null);
    try { const r = await engine.packs.add(repo.trim()); setMsg(r.message + (r.problems?.length ? ` (${r.problems.slice(0, 3).join('; ')})` : '')); if (r.ok) setRepo(''); } finally { setBusy(false); }
  }
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold">Extra looks</h3>
        <p className="text-xs text-muted">Paste a theme pack as <span className="font-mono">Author/Repo/Folder</span> (for example <span className="font-mono">TurboNZL/turboengine-extras/themes-more/dist</span>). Its looks and colours then show up in the lists above. Packs only add looks; they cannot change your defaults.</p>
      </div>
      <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); void add(); }}>
        <input className="input min-w-0 flex-1 font-mono text-sm" value={repo} onChange={(e) => setRepo(e.target.value)} placeholder="Author/Repo/Folder" aria-label="Theme pack, as Author/Repo/Folder" spellCheck={false} autoCapitalize="off" />
        <button type="submit" className="btn btn-accent" disabled={busy || !repo.trim()}><Plus size={15} />{busy ? 'Installing…' : 'Install'}</button>
      </form>
      {msg && <p className="text-sm text-muted" aria-live="polite">{msg}</p>}
      {packs.length > 0 && <ul className="divide-y divide-line/60 rounded-theme border border-line">
        {packs.map((p) => (
          <li key={p.repo + p.dir} className="flex items-center gap-3 px-3 py-2 text-sm">
            <div className="min-w-0 flex-1"><div className="truncate font-mono text-xs">{p.repo}{p.dir ? `/${p.dir}` : ''}</div>
              <div className="text-xs text-muted">{p.styles.length} looks · {p.palettes.length} colours{p.trusted ? '' : ' · from outside TurboNZL, limited to a safe subset of CSS'}</div></div>
            <button type="button" className="btn btn-ghost !p-1.5" aria-label={`Remove ${p.repo}`} onClick={() => { engine.packs.remove(p.repo); setMsg(`Removed ${p.repo}.`); }}><Trash2 size={15} /></button>
          </li>))}
      </ul>}
    </div>
  );
}
