import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { create } from 'zustand';
import { Section } from './Section.tsx';
import { Check, ImageIcon, ImageOff, Moon, Search, Sun, Upload } from 'lucide-react';
import { useStore } from '../lib/store.ts';
import { cn } from '../lib/cn.ts';
import { counterpart } from '../lib/themePairs.ts';
import { clearCustomWallpaper, effectiveUi, getCustomImage, isUiStyle, listStyles, listThemes, resolveTheme, saveCustomWallpaper, themeStyle, themeWallpaper } from 'turbothemes';
import { useCatalog } from '../lib/useCatalog.ts';
import { LAYOUTS, isLayout } from '../lib/layout.ts';
import { isMobileClient } from '../lib/mobileClient.ts';
import { ExtraLooks, ThemeUpdates } from './ThemeUpdates.tsx';

type ThemeId = string;
type UiStyleId = string;
type ThemeChoice = ReturnType<typeof listThemes>[number];
type Tone = 'dark' | 'light';
type Nav = 'side' | 'rail' | 'top' | 'dock';

const COVERS = ['#6d28d9', '#0e7490', '#b45309', '#be185d'];
const W = 760, H = 430; // the preview is drawn at this size and scaled to fit, so nothing wraps or clips whatever the column width

const navOf = (layout: string): Nav => (layout === 'rail' ? 'rail' : layout === 'topbar' ? 'top' : layout === 'dock' ? 'dock' : 'side');

/**
 * The mock lives in its own document (an iframe), so the page's own look cannot mix into it: rules such as
 * `[data-ui="selected"] .btn` on the page's <html> would otherwise also style the preview, and a look's variables
 * that the previewed look does not set would be inherited from the page's.
 */
export function PreviewApp({ theme, ui, layout }: { theme: ThemeId; ui: UiStyleId; layout: string }) {
  const def = resolveTheme(theme);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0.6);
  const [doc, setDoc] = useState<Document | null>(null);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const fit = () => setScale(Math.min(1, Math.max(0.3, el.clientWidth / W)));
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  // the iframe gets a copy of every stylesheet of the page (and follows later changes: a theme update replaces them)
  useEffect(() => {
    const f = frame.current; if (!f) return;
    const d = f.contentDocument; if (!d) return;
    d.open(); d.write('<!doctype html><html><head></head><body style="margin:0"></body></html>'); d.close();
    const copy = () => {
      d.head.querySelectorAll('[data-copy]').forEach((n) => n.remove());
      document.head.querySelectorAll('style, link[rel="stylesheet"]').forEach((n) => { const c = n.cloneNode(true) as HTMLElement; c.setAttribute('data-copy', ''); d.head.appendChild(c); });
    };
    copy(); setDoc(d);
    const mo = new MutationObserver(copy);
    mo.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => mo.disconnect();
  }, []);
  useLayoutEffect(() => {
    if (!doc) return;
    const h = doc.documentElement;
    h.setAttribute('data-theme', def.id); h.setAttribute('data-ui', ui); h.setAttribute('data-mode', def.dark ? 'dark' : 'light');
    const g = document.documentElement.getAttribute('data-glass'); if (g) h.setAttribute('data-glass', g);
    for (const [k, v] of Object.entries(themeStyle(theme) as Record<string, string>)) h.style.setProperty(k, String(v));
  }, [doc, def, ui, theme]);
  const nav = navOf(layout);
  const pages = ['Home', 'Albums', 'Tracks', 'Rank', 'Stats'];
  return (
    <div ref={box} className="mx-auto w-full max-w-[760px] overflow-hidden rounded-theme" style={{ height: H * scale }} role="img" aria-label="Preview of the selected look">
      <iframe ref={frame} title="Preview" tabIndex={-1} aria-hidden style={{ width: W, height: H, border: 0, transform: `scale(${scale})`, transformOrigin: '0 0', pointerEvents: 'none', display: 'block' }} />
      {doc && createPortal(
      <div style={{ width: W, height: H }}
        className="pointer-events-none relative flex select-none flex-col overflow-hidden border border-line bg-bg text-fg">
        <div className="bt-top flex shrink-0 items-center gap-3 px-4 py-2.5">
          <span className="text-base font-bold">TurboMusic</span>
          {nav === 'top' && <div className="flex gap-1 text-sm">{pages.map((p, i) => <span key={p} className="bt-nav px-3 py-1 font-medium" aria-current={i === 1 ? 'page' : undefined}>{p}</span>)}</div>}
          <div className="relative flex-1"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><div className="input !py-1.5 pl-9 text-sm text-muted">Search</div></div>
          <span className="btn btn-accent text-sm">Add</span>
        </div>
        <div className="flex min-h-0 flex-1">
          {(nav === 'side' || nav === 'rail') && (
            <div className={cn('bt-side bt-shell flex shrink-0 flex-col gap-1 p-2 text-sm', nav === 'rail' ? 'w-14 items-center' : 'w-36')}>
              {pages.map((p, i) => <span key={p} className="bt-nav px-3 py-1.5 font-medium" aria-current={i === 1 ? 'page' : undefined}>{nav === 'rail' ? p[0] : p}</span>)}
            </div>)}
          <div className="min-w-0 flex-1 space-y-3 overflow-hidden p-4">
            <div className="flex items-center justify-between"><h2 className="text-xl font-bold">Albums</h2><div className="flex gap-1.5"><span className="btn btn-accent text-sm">Play</span><span className="btn text-sm">Shuffle</span></div></div>
            <div className="grid grid-cols-4 gap-3">
              {COVERS.map((c, i) => (
                <div key={c} className="min-w-0">
                  <div className="aspect-[5/3]" style={{ background: `linear-gradient(135deg, ${c}, ${COVERS[(i + 1) % 4]}99)`, borderRadius: 'var(--radius)' }} />
                  <div className="mt-1.5 truncate text-sm font-medium">{['Night Drive', 'Blue Hour', 'Slow Burn', 'Afterglow'][i]}</div>
                </div>))}
            </div>
            <div className="card overflow-hidden">
              {[['Midnight City', 'M83', '9.4'], ['Nightcall', 'Kavinsky', '8.7']].map(([t, a, r], i) => (
                <div key={t} className={cn('bt-row flex items-center gap-3 px-3 py-2', i === 0 && 'bt-row-current')}>
                  <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{t}</div><div className="truncate text-xs text-muted">{a}</div></div>
                  <span className="chip">Synth</span><span className="text-sm font-bold tabular-nums text-top">{r}</span>
                </div>))}
            </div>
          </div>
          <div className="bt-menu absolute right-6 top-40 w-36 py-1 text-sm">
            {['Play next', 'Add to queue', 'Edit'].map((m, i) => <div key={m} className={cn('px-3 py-1.5', i === 0 && 'bg-accent/20')}>{m}</div>)}
          </div>
        </div>
        <div className={cn('flex shrink-0 items-center gap-3 px-4 py-2.5', nav === 'dock' ? '' : 'bt-top', ui === 'liquid' && 'mx-3 mb-3 !rounded-[30px]')}>
          <div className="h-9 w-9 shrink-0" style={{ background: `linear-gradient(135deg, ${COVERS[0]}, ${COVERS[1]})`, borderRadius: 'var(--radius)' }} />
          <div className="w-36 min-w-0"><div className="truncate text-sm font-medium">Midnight City</div><div className="truncate text-xs text-muted">M83</div></div>
          <input type="range" className="bt-range h-1 min-w-0 flex-1" style={{ '--p': '42%' } as React.CSSProperties} readOnly value={42} min={0} max={100} tabIndex={-1} aria-hidden />
          <span className="btn btn-accent text-sm">Pause</span>
        </div>
        {nav === 'dock' && <div className="bt-top mx-auto mb-2 flex shrink-0 gap-1 rounded-full px-2 py-1 text-sm">{pages.map((p, i) => <span key={p} className="bt-nav px-3 py-1 font-medium" aria-current={i === 1 ? 'page' : undefined}>{p}</span>)}</div>}
      </div>, doc.body)}
    </div>
  );
}

/** What the preview shows: the option under the pointer, else the current choice. */
const usePreview = create<{ theme: ThemeId | null; ui: UiStyleId | null; layout: string | null; set(p: Partial<{ theme: ThemeId | null; ui: UiStyleId | null; layout: string | null }>): void }>((set) => ({
  theme: null, ui: null, layout: null, set: (p) => set(p),
}));

const currentUi = (s: string): UiStyleId => (isUiStyle(s) ? s : 'liquid');

/** A round colour swatch with no text and no name: the theme's background and accent. */
function ThemeSwatch({ t, n }: { t: ThemeChoice; n: number }) {
  const { settings, updateSettings } = useStore();
  const set = usePreview((s) => s.set);
  const selected = settings.theme === t.id;
  const d = resolveTheme(t.id);
  return (
    <button type="button" role="radio" aria-checked={selected} aria-label={`Colour ${n}`}
      onClick={() => updateSettings({ theme: t.id })}
      onMouseEnter={() => set({ theme: t.id })} onFocus={() => set({ theme: t.id })} onBlur={() => set({ theme: null })}
      data-theme={d.id} style={themeStyle(t.id)}
      className={cn('relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 transition-shadow hover:border-accent', selected ? 'border-fg ring-2 ring-accent ring-offset-2 ring-offset-bg' : 'border-line')}>
      <span className="absolute inset-0 bg-bg" /><span className="absolute inset-y-0 right-0 w-1/2 bg-accent" />
    </button>
  );
}

/** A tiny drawing of where a layout puts the page list. */
function LayoutIcon({ id }: { id: string }) {
  const nav = navOf(id);
  return (
    <svg width="44" height="30" viewBox="0 0 44 30" className="shrink-0" aria-hidden>
      <rect x="1" y="1" width="42" height="28" rx="3" fill="none" stroke="currentColor" opacity=".45" />
      {nav === 'side' && <rect x="3" y="3" width="11" height="24" rx="2" fill="currentColor" opacity={id === 'toolbar' ? 0.35 : 0.8} />}
      {id === 'toolbar' && <rect x="3" y="3" width="38" height="4" rx="1.5" fill="currentColor" opacity=".8" />}
      {nav === 'rail' && <rect x="3" y="3" width="5" height="24" rx="2" fill="currentColor" opacity=".8" />}
      {nav === 'top' && <rect x="3" y="3" width="38" height="5" rx="2" fill="currentColor" opacity=".8" />}
      {nav === 'dock' && <rect x="10" y="22" width="24" height="5" rx="2.5" fill="currentColor" opacity=".8" />}
    </svg>
  );
}

const Row = ({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) => (
  <div className="space-y-2">
    <div><h3 className="text-sm font-semibold">{title}</h3><p className="text-xs text-muted">{hint}</p></div>
    {children}
  </div>
);

const Tile = ({ selected, onClick, onEnter, onLeave, children, title }: { selected: boolean; onClick: () => void; onEnter: () => void; onLeave: () => void; children: React.ReactNode; title?: string }) => (
  <button type="button" role="radio" aria-checked={selected} title={title} onClick={onClick} onMouseEnter={onEnter} onFocus={onEnter} onMouseLeave={onLeave} onBlur={onLeave}
    className={cn('flex h-11 items-center justify-between gap-2 rounded-lg border bg-raised/40 px-3 text-left text-sm font-medium transition-colors hover:border-accent', selected ? 'border-accent ring-1 ring-accent' : 'border-line')}>
    <span className="flex min-w-0 items-center gap-2">{children}</span>{selected && <Check size={14} className="shrink-0 text-accent" />}
  </button>
);

/** One simple panel: a live preview on top, then Look, Colours and Layout, one row each. Hover to try, click to keep. */
export function AppearancePanel() {
  useCatalog();
  const { settings, updateSettings } = useStore();
  const hover = usePreview();
  const styles = listStyles();
  const themes = listThemes();
  const ui = currentUi(settings.ui);
  const layout = isLayout(settings.layout) ? settings.layout : 'side';
  const [tone, setTone] = useState<Tone>(() => (resolveTheme(settings.theme).dark === false ? 'light' : 'dark'));
  const flip = (next: Tone) => {
    setTone(next);
    const twin = counterpart(settings.theme);
    if (twin && resolveTheme(twin).dark === (next === 'dark')) updateSettings({ theme: twin });
  };
  const swatches = themes.filter((t) => t.id !== 'system' && (t.dark === null || (tone === 'dark') === t.dark));
  const shownUi = hover.ui ?? ui;
  // A look changes the page's own title, tabs and padding. Keep the choices where they were on screen: after any change, scroll by what they moved.
  const picker = useRef<HTMLDivElement>(null);
  const lastTop = useRef<number | null>(null);
  const mark = () => { lastTop.current = picker.current?.getBoundingClientRect().top ?? null; };
  useLayoutEffect(() => {
    const el = picker.current; const base = lastTop.current; if (!el || base === null) return;
    // The new stylesheet lands a moment after React renders, so check a few times.
    const fix = () => { const d = el.getBoundingClientRect().top - base; if (Math.abs(d) >= 0.5) { const sc = el.closest('main'); if (sc) sc.scrollTop += d; } };
    const ids = [0, 60, 200, 450].map((ms) => window.setTimeout(fix, ms));
    const end = window.setTimeout(() => { if (lastTop.current === base) lastTop.current = null; }, 500);
    fix();
    return () => { ids.forEach(clearTimeout); clearTimeout(end); };
  }, [settings.ui, settings.layout, settings.theme, settings.glass]);
  const lookDef = styles.find((s) => s.id === shownUi);
  const layoutDef = LAYOUTS.find((l) => l.id === (hover.layout ?? layout));
  return (
    <Section title="Appearance">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-6">
        {/* The preview stays in view beside the choices (on a phone: pinned above them), so a change can be seen before it is made. */}
        <div className="sticky top-0 z-[1] -mx-1 self-start bg-bg/90 px-1 pb-2 pt-1 backdrop-blur-sm max-lg:mx-auto max-lg:w-full max-lg:max-w-[19rem] lg:top-3 lg:order-last lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <PreviewApp theme={hover.theme ?? settings.theme} ui={effectiveUi(shownUi) as UiStyleId} layout={hover.layout ?? layout} />
          <p className="mt-1.5 hidden h-[4.25rem] overflow-hidden text-xs leading-snug text-muted lg:block" aria-live="polite"><span className="font-medium text-fg">{lookDef?.label}.</span> {lookDef?.description} {layoutDef ? <span>Layout: {layoutDef.label}.</span> : null}</p>
        </div>
        {/* The choices are drawn in a fixed face and fixed sizes, whatever look is active, so picking one never moves them or the page. */}
        <div ref={picker} onClickCapture={mark} onKeyDownCapture={mark} className="bt-picker min-w-0 space-y-5" style={{ overflowAnchor: 'none' }}>
          <Row title="Look" hint="The shape, type and motion of everything. Hover to preview, click to keep.">
            <div role="radiogroup" aria-label="Look" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3" onMouseLeave={() => hover.set({ ui: null })}>
              {styles.map((s) => <Tile key={s.id} selected={ui === s.id} onClick={() => updateSettings({ ui: s.id })} onEnter={() => hover.set({ ui: s.id })} onLeave={() => hover.set({ ui: null })}>{s.label}</Tile>)}
            </div>
          </Row>
          <Row title="Colours" hint="Any colour works with any look.">
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" role="switch" aria-checked={tone === 'light'} aria-label="Dark or light colours" onClick={() => flip(tone === 'dark' ? 'light' : 'dark')} className="flex h-8 items-center gap-1 rounded-full border border-line p-0.5 text-xs">
                {(['dark', 'light'] as Tone[]).map((t) => <span key={t} className={cn('flex h-full items-center gap-1 rounded-full px-2.5 capitalize transition-colors', tone === t ? 'bg-accent text-accent-fg' : 'text-muted')}>{t === 'dark' ? <Moon size={12} /> : <Sun size={12} />}{t}</span>)}
              </button>
              <button type="button" className={cn('h-8 rounded-lg border px-3 text-xs font-medium', settings.theme === 'system' ? 'border-accent bg-accent text-accent-fg' : 'border-line bg-raised/40')} onClick={() => updateSettings({ theme: 'system' })}>Follow my device's light or dark</button>
            </div>
            <div role="radiogroup" aria-label="Colours" className="flex min-h-[3.5rem] flex-wrap content-start gap-3 p-1" onMouseLeave={() => hover.set({ theme: null })}>
              {swatches.map((t, i) => <ThemeSwatch key={t.id} t={t} n={i + 1} />)}
            </div>
          </Row>
          {!isMobileClient() && <Row title="Layout" hint="Where the pages are listed.">
            <div role="radiogroup" aria-label="Layout" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3" onMouseLeave={() => hover.set({ layout: null })}>
              {LAYOUTS.map((l) => <Tile key={l.id} selected={layout === l.id} onClick={() => updateSettings({ layout: l.id })} onEnter={() => hover.set({ layout: l.id })} onLeave={() => hover.set({ layout: null })}><LayoutIcon id={l.id} />{l.label}</Tile>)}
            </div>
          </Row>}
        </div>
      </div>
    </Section>
  );
}

/** The panel, then the update and extra-looks settings tucked under it. */
export function AppearanceLayout() {
  return (
    <div className="space-y-5">
      <AppearancePanel />
      <details className="rounded-theme border border-line px-4 py-3"><summary className="cursor-pointer text-sm font-semibold">Theme updates and test options</summary><div className="mt-3 space-y-6"><ExtraLooks /><ThemeUpdates /></div></details>
    </div>
  );
}

export function WallpaperCard() {
  const { settings, updateSettings } = useStore();
  const [hasCustom, setHasCustom] = useState(() => getCustomImage() !== null);
  const [error, setError] = useState<string | null>(null);
  const custom = settings.wallpaperCustom && hasCustom ? getCustomImage() : null;

  async function upload(f: File | undefined, input: HTMLInputElement) {
    if (!f) return;
    try { await saveCustomWallpaper(f); setHasCustom(true); setError(null); updateSettings({ wallpaperCustom: true, wallpaper: true }); }
    catch (e) { setError(e instanceof Error ? e.message : 'Could not load that image'); }
    finally { input.value = ''; }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">Off by default. Each colour theme has its own wallpaper, or load your own picture. Panels turn slightly see-through so it shows around them. Saved on this device only.</p>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={settings.wallpaper} onChange={(e) => updateSettings({ wallpaper: e.target.checked })} />Show wallpaper</label>
      <div className={cn('space-y-4', !settings.wallpaper && 'pointer-events-none opacity-50')} aria-disabled={!settings.wallpaper}>
        <div className="relative h-32 overflow-hidden rounded-theme border border-line" style={{ background: custom ? `center / cover no-repeat url("${custom}")` : themeWallpaper(settings.theme) }}>
          <div className="absolute inset-0 bg-black" style={{ opacity: settings.wallpaperDarkness }} />
          <span className="absolute bottom-2 left-2 rounded bg-black/40 px-1.5 py-0.5 text-xs text-white/90">{custom ? 'Your picture' : 'Theme wallpaper'}</span>
        </div>
        <label className="block text-sm"><span className="mb-1 flex justify-between"><span className="font-medium">Darkness</span><span className="tabular-nums text-muted">{Math.round(settings.wallpaperDarkness * 100)}%</span></span>
          <input type="range" min={0} max={90} step={1} className="bt-range bt-hit w-full" style={{ '--p': `${(settings.wallpaperDarkness / 0.9) * 100}%` } as React.CSSProperties} value={Math.round(settings.wallpaperDarkness * 100)} onChange={(e) => updateSettings({ wallpaperDarkness: Number(e.target.value) / 100 })} aria-label="Wallpaper darkness" />
          <span className="text-xs text-muted">Raises the opacity of a black layer over the wallpaper.</span></label>
        <div className="flex flex-wrap gap-2">
          <label className="btn cursor-pointer"><Upload size={15} />{hasCustom ? 'Choose another picture' : 'Load a picture'}<input type="file" accept="image/*" hidden onChange={(e) => void upload(e.target.files?.[0], e.target)} /></label>
          {hasCustom && <>
            <button className="btn" disabled={settings.wallpaperCustom} onClick={() => updateSettings({ wallpaperCustom: true })}><ImageIcon size={15} />Use my picture</button>
            <button className="btn" disabled={!settings.wallpaperCustom} onClick={() => updateSettings({ wallpaperCustom: false })}><ImageIcon size={15} />Use the theme wallpaper</button>
            <button className="btn" onClick={() => { clearCustomWallpaper(); setHasCustom(false); updateSettings({ wallpaperCustom: false }); }}><ImageOff size={15} />Remove my picture</button></>}
        </div>
        {error && <div className="text-sm text-bad">{error}</div>}
      </div>
    </div>
  );
}
