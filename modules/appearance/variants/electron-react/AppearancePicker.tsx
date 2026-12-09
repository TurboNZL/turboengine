import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { effectiveUi, getEngine, resolveTheme, themeStyle, ensureFonts } from 'turbothemes'
import type { ThemeOption } from 'turbothemes'
import { Icon } from './Icon'

/**
 * The look picker (engine module `appearance`, adapted from TurboMusic's AppearanceCard): hovering or focusing an option moves a framed MOCK
 * page, never the real one; the real page changes on click. Colours and style stay independent, with a Light / Dark switch for the colours.
 */
const BARS = ['#6d28d9', '#0e7490', '#b45309']

/** A small mock of this app drawn with the real hook classes, wearing the given colours and style instead of the page's. */
function PreviewApp({ theme, ui }: { theme: string; ui: string }) {
  const def = resolveTheme(theme)
  return (
    <div data-theme={def.id} data-ui={ui} data-mode={def.dark ? 'dark' : 'light'} style={themeStyle(theme)}
      className="pointer-events-none select-none overflow-hidden rounded-theme border border-line bg-bg text-fg" role="img" aria-label="Preview of the chosen colours and window style">
      <div className="flex">
        <div className="bt-side bt-shell hidden w-24 shrink-0 flex-col gap-0.5 p-1.5 text-[11px] sm:flex">
          <span className="px-2 py-1 text-[11px] font-bold">TurboConfig Loader</span>
          {['Installations', 'Presets', 'Settings'].map((n, i) => <span key={n} className="bt-nav px-2 py-1 font-medium" aria-current={i === 1 ? 'page' : undefined}>{n}</span>)}
        </div>
        <div className="min-w-0 flex-1 space-y-2.5 p-3">
          <div className="text-sm font-bold">Presets</div>
          <div className="grid grid-cols-2 gap-2">
            {['Stream', 'Recording'].map((n, i) => (
              <div key={n} className="card space-y-1.5 p-2">
                <div className="flex items-center gap-1.5"><span className="h-5 w-5 shrink-0" style={{ background: `linear-gradient(135deg, ${BARS[i]}, ${BARS[(i + 1) % 3]}88)`, borderRadius: 'var(--radius)' }} /><span className="truncate text-xs font-semibold">{n}</span></div>
                <div className="truncate text-[10px] text-muted">3 scene collections</div>
                <div className="flex gap-1"><span className="btn btn-accent !px-2 !py-0.5 text-[10px]">Sync</span><span className="btn !px-2 !py-0.5 text-[10px]">Apply</span></div>
              </div>
            ))}
          </div>
          <div className="flex gap-1.5"><div className="input flex-1 !py-1 text-xs">Preset name</div><span className="btn !px-2.5 !py-1 text-xs">Cancel</span><span className="btn btn-accent !px-2.5 !py-1 text-xs">Save</span></div>
          <input type="range" className="bt-range h-1 w-full" style={{ '--p': '62%' } as React.CSSProperties} readOnly value={62} min={0} max={100} tabIndex={-1} aria-hidden />
          <div className="bt-window pointer-events-none mt-3">
            <div className="bt-titlebar flex items-center justify-between px-3 py-1.5"><h2 className="text-xs font-semibold">Apply preset</h2><span className="bt-close text-xs leading-none">×</span></div>
            <div className="bt-body flex items-center justify-between gap-2 p-2.5 text-[11px] text-muted"><span>Dialogs and menus follow the style too.</span>
              <span className="bt-menu w-20 py-0.5 text-[11px]"><span className="block px-2 py-0.5">Sync</span><span role="menuitem" className="block px-2 py-0.5" style={{ background: 'var(--menu-hi-bg)', color: 'var(--menu-hi-fg)' }}>Apply…</span></span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

const TILE_GRID = 'grid grid-cols-[repeat(auto-fill,minmax(8.25rem,1fr))] gap-1.5'
const tile = (selected: boolean) => 'flex min-w-0 items-center gap-2 rounded-theme border px-1.5 py-1 text-left transition-colors hover:border-accent ' + (selected ? 'border-accent ring-1 ring-accent' : 'border-line')

export function AppearancePicker() {
  const engine = getEngine()
  const picker = engine.picker()
  const st = useSyncExternalStore(picker.subscribe, picker.getState)
  const [hoverTheme, setHoverTheme] = useState<string | null>(null)
  const [hoverUi, setHoverUi] = useState<string | null>(null)
  const [dark, setDark] = useState(() => resolveTheme(st.appearance.theme).dark)
  const [packMsg, setPackMsg] = useState('')
  const kept = st.appearance
  const theme = hoverTheme ?? kept.theme
  const ui = hoverUi ?? kept.ui
  const shownUi = effectiveUi(ui)
  useEffect(() => { void ensureFonts?.(shownUi) }, [shownUi])
  const groups = picker.themes(dark ? 'dark' : 'light').filter((g) => g.id !== 'device' || g.items.length)
  const styles = picker.styles().map((x) => x.id === 'auto' ? { ...x, label: x.label || 'Match this computer' } : x)
  const hasAuto = styles.some((x) => x.id === 'auto')
  if (!hasAuto) styles.unshift({ id: 'auto', label: 'Match this computer', description: 'Uses the look that suits this computer.', font: '', isAuto: true })
  const themeLabel = (id: string) => id === 'auto' ? 'Match this computer' : picker.themes().flatMap((g) => g.items).find((t) => t.id === id)?.label ?? id
  const matching = picker.matchingTheme(kept.ui)
  const keptStyle = styles.find((s) => s.id === kept.ui)
  const shownStyle = styles.find((s) => s.id === (hoverUi ?? kept.ui))
  const choose = (t: ThemeOption) => { picker.set({ theme: t.id }); const d = resolveTheme(t.id).dark; if (d !== null && d !== undefined) setDark(d) }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="min-w-0 space-y-5">
        <section className="card space-y-3 p-4" aria-label="Colours">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="bt-panel-title mr-auto font-semibold">Colours</h2>
            <div role="group" aria-label="Light or dark" className="flex gap-1 text-xs">
              {([true, false] as const).map((d) => <button key={String(d)} aria-pressed={dark === d} onClick={() => { setDark(d); const twin = picker.themes(d ? 'dark' : 'light').flatMap((g) => g.items).find((t) => t.id === kept.theme) ; if (!twin) { const cur = picker.themes().flatMap((g) => g.items).find((t) => t.id === kept.theme); const pair = cur && (resolveTheme(kept.theme) as { pair?: string }).pair; if (pair) picker.set({ theme: pair }) } }}
                className={'rounded-full border px-2.5 py-0.5 ' + (dark === d ? 'border-accent text-accent' : 'border-line text-muted hover:text-fg')}>{d ? 'Dark' : 'Light'}</button>)}
            </div>
          </div>
          <p className="text-sm text-muted">Colours only: any colours work with any window style.</p>
          {groups.map((g) => (
            <div key={g.id} className="space-y-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">{g.label}</h3>
              <div role="radiogroup" aria-label={g.label} className={TILE_GRID} onMouseLeave={() => setHoverTheme(null)}>
                {g.items.map((t) => (
                  <button key={t.id} type="button" role="radio" aria-checked={kept.theme === t.id} title={t.note ? `${t.label}: ${t.note}` : t.label} className={tile(kept.theme === t.id)}
                    onClick={() => choose(t)} onMouseEnter={() => setHoverTheme(t.id)} onFocus={() => setHoverTheme(t.id)} onBlur={() => setHoverTheme(null)}>
                    {t.colors && <span className="flex h-5 w-9 shrink-0 overflow-hidden rounded border border-line/60" aria-hidden>{[t.colors.bg, t.colors.surface, t.colors.accent, t.colors.text].map((c, i) => <span key={i} className="h-full flex-1" style={{ background: c }} />)}</span>}
                    <span className="min-w-0 flex-1 truncate text-xs font-medium">{t.label}</span>
                    {kept.theme === t.id && <Icon name="check" size={12} className="shrink-0 text-accent" />}
                  </button>))}
              </div>
            </div>))}
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <button className="btn px-3 py-1" onClick={async () => { setPackMsg('Getting more looks…'); try { const r = await engine.packs.add('TurboNZL/turboengine-extras/themes-more/dist'); setPackMsg((r as { ok?: boolean; error?: string }).ok === false ? 'Could not get them: ' + ((r as { error?: string }).error ?? 'unknown') : 'More looks added.') } catch (e) { setPackMsg('Could not get them: ' + (e as Error).message) } }}>Get more looks</button>
            {packMsg && <span aria-live="polite">{packMsg}</span>}
          </div>
        </section>

        <section className="card space-y-3 p-4" aria-label="Window style">
          <h2 className="bt-panel-title font-semibold">Window style</h2>
          <p className="text-sm text-muted">Shape, type, depth and motion: how buttons, menus, dialogs and bars look and move. Colours stay as chosen above.</p>
          {matching && matching !== kept.theme && (
            <button type="button" className="btn text-xs" onClick={() => picker.useMatchingTheme()} onMouseEnter={() => setHoverTheme(matching)} onMouseLeave={() => setHoverTheme(null)}>Use matching colours ({themeLabel(matching)})</button>)}
          <div role="radiogroup" aria-label="Window style" className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-1.5" onMouseLeave={() => setHoverUi(null)}>
            {styles.map((s) => (
              <button key={s.id} type="button" role="radio" aria-checked={kept.ui === s.id} title={s.description} className={tile(kept.ui === s.id) + ' px-2.5 py-1.5'}
                onClick={() => picker.set({ ui: s.id })} onMouseEnter={() => setHoverUi(s.id)} onFocus={() => setHoverUi(s.id)} onBlur={() => setHoverUi(null)}>
                <span className="min-w-0 flex-1 truncate text-xs font-medium">{s.label}</span>{kept.ui === s.id && <Icon name="check" size={12} className="shrink-0 text-accent" />}
              </button>))}
          </div>
          <p className="min-h-[2.5rem] rounded-theme bg-raised/50 px-3 py-2 text-xs leading-snug text-muted" aria-live="polite"><span className="font-medium text-fg">{shownStyle?.label}: </span>{shownStyle?.description}{(hoverUi ?? kept.ui) === 'auto' ? ` On this computer that is ${picker.device().name}.` : ''}</p>
          {shownUi === 'liquid' && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="font-medium">Glass</span>
              <div role="radiogroup" aria-label="Glass" className="flex gap-1 text-xs">
                {(['real', 'clear'] as const).map((g) => <button key={g} role="radio" aria-checked={(kept.glass ?? 'real') === g} onClick={() => picker.set({ glass: g })} className={'rounded-full border px-2.5 py-0.5 capitalize ' + ((kept.glass ?? 'real') === g ? 'border-accent text-accent' : 'border-line text-muted hover:text-fg')}>{g}</button>)}
              </div>
              <span className="text-xs text-muted">{(kept.glass ?? 'real') === 'clear' ? 'Clear: more see-through, simpler.' : 'Real: refracts what is behind it. Looks best on a fast computer.'}</span>
            </div>)}
        </section>
        <More />
      </div>
      <div className="lg:sticky lg:top-4">
        <div className="rounded-theme border-2 border-dashed border-accent bg-accent/10 p-2">
          <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 font-bold uppercase tracking-wider text-accent-fg">Preview</span>
            <span className="truncate font-medium">{themeLabel(theme)} + {styles.find((s) => s.id === ui)?.label}</span>
          </div>
          <PreviewApp theme={theme} ui={shownUi} />
          <p className="mt-1.5 text-center text-[11px] text-muted">Not the real window. Point at an option to try it, click to use it.</p>
        </div>
        <p className="mt-2 text-xs text-muted">Now: <span className="font-medium text-fg">{themeLabel(kept.theme)}</span> + <span className="font-medium text-fg">{keptStyle?.label}</span></p>
      </div>
    </div>
  )
}

/** Wallpaper and the theme updates row: the engine's own element, made by hand because React 19 breaks its `sections` attribute. */
function More() {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = document.createElement('turbo-themes-picker')
    el.setAttribute('sections', 'wallpaper,updates')
    host.current?.replaceChildren(el)
  }, [])
  return <section className="card space-y-3 p-4" aria-label="Wallpaper and updates"><h2 className="bt-panel-title font-semibold">Wallpaper and look updates</h2><div ref={host} /></section>
}
