// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';

async function launch(opts: Record<string, unknown> = {}) {
  vi.resetModules();
  const t = await import('../engine/src/index.ts');
  const engine = t.start({ autoUpdate: false, fonts: 'none', source: false, ...opts });
  return { t, engine, picker: engine.picker() };
}

beforeEach(() => { localStorage.clear(); document.head.innerHTML = ''; document.body.innerHTML = ''; });

describe('persistence', () => {
  it('remembers the look when asked to, and applies it at the next start', async () => {
    let { engine } = await launch({ persist: true, appearance: { theme: 'violet', ui: 'ytmusic' } });
    expect(engine.appearance()).toMatchObject({ theme: 'violet', ui: 'ytmusic' });
    engine.apply({ theme: 'cyan', ui: 'spotify' });
    expect(JSON.parse(localStorage.getItem('turbothemes.appearance')!)).toMatchObject({ theme: 'cyan' });
    ({ engine } = await launch({ persist: true, appearance: { theme: 'violet', ui: 'ytmusic' } }));
    expect(engine.appearance()).toMatchObject({ theme: 'cyan', ui: 'spotify' }); // saved beats the default
    expect(document.documentElement.dataset.ui).toBe('spotify');
  });
  it('starts on the dark default when nothing is given', async () => {
    const { engine } = await launch({ persist: true });
    expect(engine.appearance()).toMatchObject({ theme: 'purple', ui: 'liquid' });
  });
  it('keeps nothing unless asked (the app may keep the choice itself)', async () => {
    const { engine } = await launch({ appearance: { theme: 'violet', ui: 'liquid' } });
    engine.apply({ theme: 'cyan', ui: 'liquid' });
    expect(localStorage.getItem('turbothemes.appearance')).toBeNull();
  });
});

describe('the headless picker', () => {
  it('lists every colour in one flat list, with no categories and no app-own palettes', async () => {
    const { picker } = await launch({ appearance: { theme: 'violet', ui: 'liquid' } });
    const all = picker.themes();
    expect(all[0].id).toBe('system');
    expect(all.every((t) => !('items' in t) && !('group' in t))).toBe(true);
    const violet = all.find((i) => i.id === 'violet')!;
    expect(violet.colors?.bg).toMatch(/^hsl\(/);
    expect(violet.pair).toBe('violet-light');
    expect(all.some((t) => /turbo/i.test(`${t.id} ${t.label} ${t.note ?? ''}`) || /own look/i.test(t.note ?? ''))).toBe(false);
    expect(picker.themes('light').every((i) => i.dark !== true)).toBe(true);
    expect(picker.styles().some((s) => s.id === 'auto')).toBe(false);
  });

  it('changes and keeps parts of the look, and tells subscribers', async () => {
    const { engine, picker } = await launch({ appearance: { theme: 'violet', ui: 'liquid' } });
    const seen = vi.fn();
    picker.subscribe(seen);
    picker.set({ ui: 'spotify' });
    expect(engine.appearance()).toMatchObject({ theme: 'violet', ui: 'spotify' });
    expect(document.documentElement.dataset.ui).toBe('spotify');
    expect(picker.getState().appearance.ui).toBe('spotify');
    expect(seen).toHaveBeenCalled();
  });

  it('previews without keeping, and goes back', async () => {
    const { picker } = await launch({ persist: true, appearance: { theme: 'violet', ui: 'liquid' } });
    picker.preview({ ui: 'zune' });
    expect(document.documentElement.dataset.ui).toBe('zune');
    expect(picker.getState()).toMatchObject({ previewing: true, shown: { ui: 'zune' }, appearance: { ui: 'liquid' } });
    expect(JSON.parse(localStorage.getItem('turbothemes.appearance')!)?.ui).not.toBe('zune');
    picker.preview(null);
    expect(document.documentElement.dataset.ui).toBe('liquid');
    expect(picker.getState().previewing).toBe(false);
  });

  it('a look is not tied to a colour: no matching colours are offered', async () => {
    const { picker } = await launch({ appearance: { theme: 'violet', ui: 'ytmusic' } });
    expect(picker.matchingTheme()).toBeNull();
    picker.set({ ui: 'liquid' });
    expect(picker.matchingTheme()).toBeNull();
  });

  it('picks up themes that arrive in an update', async () => {
    const { t, picker } = await launch({ appearance: { theme: 'violet', ui: 'liquid' } });
    const seen = vi.fn(); picker.subscribe(seen);
    const before = picker.getState().revision;
    const cat = structuredClone(t.getCatalog());
    cat.palettes.push({ id: 'zzz', label: 'Zzz', mode: 'dark', bg: '#000', primary: '#fff', motif: 'dots', order: 99999 });
    const { setCatalog } = await import('../engine/src/catalog.ts');
    setCatalog(cat);
    expect(picker.getState().revision).toBeGreaterThan(before);
    expect(picker.themes().some((i) => i.id === 'zzz')).toBe(true);
    expect(seen).toHaveBeenCalled();
  });

  it('resets the look to the default', async () => {
    const { picker } = await launch({ appearance: { theme: 'violet', ui: 'ytmusic', wallpaper: true } });
    picker.resetLook();
    expect(picker.getState().appearance).toMatchObject({ theme: 'purple', ui: 'liquid', wallpaper: false });
  });
});

describe('<turbo-themes-picker>', () => {
  const tag = (attrs = '') => { document.body.innerHTML = `<turbo-themes-picker ${attrs}></turbo-themes-picker>`; return document.querySelector('turbo-themes-picker') as HTMLElement & { picker: import('../engine/src/picker.ts').Picker }; };
  const previewHtml = (p: Element) => p.querySelector('iframe')!.contentDocument!.documentElement;
  const swatches = (p: Element) => [...p.querySelectorAll<HTMLButtonElement>('.tt-swatch')];
  const tiles = (p: Element) => [...p.querySelectorAll<HTMLButtonElement>('.tt-tile')];

  it('is registered by start({ picker: true }) and draws the full design: preview, Look, Colours, and the rest folded away', async () => {
    await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag();
    expect(p.querySelector('.tt-view iframe')).not.toBeNull();
    expect(previewHtml(p).querySelector('.tt-mock')).not.toBeNull();
    expect([...p.querySelectorAll('.tt-choices > .tt-sec > h3')].map((h) => h.textContent)).toEqual(['Look', 'Colours']);
    expect(p.querySelector('details.tt-more > summary')?.textContent).toBe('Theme updates and test options');
    expect(p.querySelector('details.tt-more')!.textContent).toMatch(/Wallpaper[\s\S]*Check for newer themes/);
    expect(p.querySelector('select')).toBeNull(); // no drop-down at all, native or themed
  });

  it('fills tags that were already in the page when start() ran (the usual order)', async () => {
    document.body.innerHTML = '<turbo-themes-picker sections="ui"></turbo-themes-picker>';
    await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    expect(document.querySelectorAll('turbo-themes-picker .tt-tile').length).toBeGreaterThan(2);
  });

  it('draws the colours as round swatches with no names: no text, no tooltip, only "Colour n"', async () => {
    await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag('sections="theme"');
    const dots = swatches(p);
    expect(dots.length).toBeGreaterThanOrEqual(5);
    expect(dots.every((d, i) => d.textContent === '' && !d.title && d.getAttribute('aria-label') === `Colour ${i + 1}`)).toBe(true);
    expect(p.textContent).not.toMatch(/Violet|Cyan|Purple/);
    expect(dots.every((d) => p.picker.themes().find((t) => t.id === d.dataset.theme)?.dark === true)).toBe(true); // dark colours shown for a dark choice
    dots.find((d) => d.dataset.theme === 'cyan')!.click();
    expect(document.documentElement.dataset.theme).toBe('cyan');
    expect(swatches(p).find((d) => d.dataset.theme === 'cyan')!.getAttribute('aria-checked')).toBe('true');
  });

  it('the Dark / Light switch shows the other mode and flips the kept colour to its twin', async () => {
    const { engine } = await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag('sections="theme"');
    const sw = p.querySelector<HTMLButtonElement>('.tt-pill[role="switch"]')!;
    expect(sw.getAttribute('aria-checked')).toBe('false');
    sw.click();
    expect(engine.appearance().theme).toBe('violet-light');
    expect(p.querySelector('.tt-pill')!.getAttribute('aria-checked')).toBe('true');
    expect(swatches(p).every((d) => p.picker.themes().find((t) => t.id === d.dataset.theme)?.dark === false)).toBe(true);
  });

  it('"Follow my device\'s light or dark" keeps the system choice', async () => {
    const { engine } = await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag('sections="theme"');
    const b = [...p.querySelectorAll<HTMLButtonElement>('.tt-follow')].find((x) => /Follow my device/.test(x.textContent ?? ''))!;
    b.click();
    expect(engine.appearance().theme).toBe('violet'); // the colour stays; only light/dark follows the device
    expect(engine.appearance().follow).toBe(true);
    expect(p.querySelector('.tt-follow')!.getAttribute('aria-pressed')).toBe('true');
  });

  it('hover changes only the preview, never the page; a click keeps it and says so', async () => {
    const { engine } = await launch({ picker: true, persist: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag();
    const changed = vi.fn(); p.addEventListener('tt-change', changed);
    const spotify = tiles(p).find((b) => b.textContent === p.picker.styles().find((s) => s.id === 'spotify')!.label)!;
    spotify.dispatchEvent(new Event('mouseenter'));
    expect(previewHtml(p).dataset.ui).toBe('spotify');
    expect(document.documentElement.dataset.ui).toBe('liquid'); // the page did not change
    expect(p.querySelector('.tt-about')!.textContent).toMatch(new RegExp(p.picker.styles().find((s) => s.id === 'spotify')!.label));
    spotify.dispatchEvent(new Event('mouseleave'));
    expect(previewHtml(p).dataset.ui).toBe('liquid');
    const cyan = swatches(p).find((d) => d.dataset.theme === 'cyan')!;
    cyan.dispatchEvent(new Event('mouseenter'));
    expect(previewHtml(p).dataset.theme).toBe('cyan');
    expect(previewHtml(p).style.getPropertyValue('--bg')).not.toBe('');
    expect(document.documentElement.dataset.theme).toBe('violet');
    spotify.click();
    expect(engine.appearance().ui).toBe('spotify');
    expect(document.documentElement.dataset.ui).toBe('spotify');
    expect(changed).toHaveBeenCalledTimes(1);
    expect((changed.mock.calls[0][0] as CustomEvent).detail).toMatchObject({ ui: 'spotify' });
    expect(p.querySelector('.tt-tile[aria-checked="true"]')!.textContent).toBe(spotify.textContent);
  });

  it('does not redraw itself for a hover (that would replace the tile under the pointer, over and over)', async () => {
    await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag();
    const first = p.querySelector('.tt-tile')!;
    tiles(p)[2].dispatchEvent(new Event('mouseenter'));
    swatches(p)[1].dispatchEvent(new Event('mouseenter'));
    expect(p.querySelector('.tt-tile')).toBe(first); // same DOM node: nothing was rebuilt
    tiles(p)[2].click();
    expect(p.querySelector('.tt-tile')).not.toBe(first); // a real change redraws
  });

  it('the preview carries a copy of the page stylesheets, but not the picker\'s own', async () => {
    await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag();
    const head = p.querySelector('iframe')!.contentDocument!.head;
    expect(head.querySelectorAll('[data-copy]').length).toBeGreaterThan(0);
    expect(head.querySelector('#turbothemes-picker-css')).toBeNull();
  });

  it('does not offer matching colours for a look: colours stand alone', async () => {
    await launch({ picker: true, appearance: { theme: 'violet', ui: 'ytmusic' } });
    const p = tag();
    expect([...p.querySelectorAll('button')].some((x) => /matching colours|made for this look/i.test(x.textContent ?? ''))).toBe(false);
  });

  it('shows only the sections asked for', async () => {
    await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag('sections="theme, wallpaper"');
    expect([...p.querySelectorAll('h3')].map((h) => h.textContent)).toEqual(['Colours', 'Wallpaper']);
    expect(p.textContent).not.toMatch(/Check for newer themes/);
  });

  it('floating: a button that opens the panel, and a click elsewhere closes it', async () => {
    await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag('floating');
    expect(p.querySelector<HTMLElement>('.tt-pop')!.hidden).toBe(true);
    p.querySelector<HTMLButtonElement>('.tt-float > .btn')!.click();
    expect(p.querySelector<HTMLElement>('.tt-pop')!.hidden).toBe(false);
    swatches(p)[0].dispatchEvent(new Event('pointerdown', { bubbles: true })); // inside: stays open
    expect(p.querySelector<HTMLElement>('.tt-pop')!.hidden).toBe(false);
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(p.querySelector<HTMLElement>('.tt-pop')!.hidden).toBe(true);
  });

  it('shows the wallpaper controls only when it is on, and the slider is the themed one', async () => {
    const { engine } = await launch({ picker: true, appearance: { theme: 'violet', ui: 'liquid' } });
    const p = tag('sections="wallpaper"');
    expect(p.querySelector('input[type="range"]')).toBeNull();
    engine.apply({ ...engine.appearance(), wallpaper: true });
    expect(p.querySelector('input[type="range"]')?.classList.contains('bt-range')).toBe(true);
    expect(document.getElementById('bt-wallpaper')).not.toBeNull();
  });
});
