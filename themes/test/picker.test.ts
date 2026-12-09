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
    let { engine } = await launch({ persist: true, appearance: { theme: 'mocha', ui: 'ytmusic' } });
    expect(engine.appearance()).toMatchObject({ theme: 'mocha', ui: 'ytmusic' });
    engine.apply({ theme: 'amoled', ui: 'spotify' });
    expect(JSON.parse(localStorage.getItem('turbothemes.appearance')!)).toMatchObject({ theme: 'amoled' });
    ({ engine } = await launch({ persist: true, appearance: { theme: 'mocha', ui: 'ytmusic' } }));
    expect(engine.appearance()).toMatchObject({ theme: 'amoled', ui: 'spotify' }); // saved beats the default
    expect(document.documentElement.dataset.ui).toBe('spotify');
  });
  it('starts on the dark default when nothing is given', async () => {
    const { engine } = await launch({ persist: true });
    expect(engine.appearance()).toMatchObject({ theme: 'turbomusic', ui: 'liquid' });
  });
  it('keeps nothing unless asked (the app may keep the choice itself)', async () => {
    const { engine } = await launch({ appearance: { theme: 'mocha', ui: 'liquid' } });
    engine.apply({ theme: 'amoled', ui: 'liquid' });
    expect(localStorage.getItem('turbothemes.appearance')).toBeNull();
  });
});

describe('the headless picker', () => {
  it('lists palettes in groups, the special entries first', async () => {
    const { picker } = await launch({ appearance: { theme: 'mocha', ui: 'liquid' } });
    const groups = picker.themes();
    expect(groups.map((g) => g.id)).toEqual(['device', 'own', 'colour', 'inspired', 'platform']);
    expect(groups[0].items.map((i) => i.id)).toEqual(['system']);
    expect(groups[1].items.map((i) => i.id)).toEqual(['turbomusic', 'turbopantry', 'turboconfig', 'turbomusic-light', 'turboconfig-light', 'turbopantry-light']);
    const nord = groups.flatMap((g) => g.items).find((i) => i.id === 'mocha')!;
    expect(nord.colors?.bg).toMatch(/^hsl\(/);
    expect(picker.themes('light').flatMap((g) => g.items).every((i) => i.dark !== true)).toBe(true);
    expect(picker.styles().some((s) => s.id === 'auto')).toBe(false);
  });

  it('changes and keeps parts of the look, and tells subscribers', async () => {
    const { engine, picker } = await launch({ appearance: { theme: 'mocha', ui: 'liquid' } });
    const seen = vi.fn();
    picker.subscribe(seen);
    picker.set({ ui: 'spotify' });
    expect(engine.appearance()).toMatchObject({ theme: 'mocha', ui: 'spotify' });
    expect(document.documentElement.dataset.ui).toBe('spotify');
    expect(picker.getState().appearance.ui).toBe('spotify');
    expect(seen).toHaveBeenCalled();
  });

  it('previews without keeping, and goes back', async () => {
    const { picker } = await launch({ persist: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    picker.preview({ ui: 'zune' });
    expect(document.documentElement.dataset.ui).toBe('zune');
    expect(picker.getState()).toMatchObject({ previewing: true, shown: { ui: 'zune' }, appearance: { ui: 'liquid' } });
    expect(JSON.parse(localStorage.getItem('turbothemes.appearance')!)?.ui).not.toBe('zune');
    picker.preview(null);
    expect(document.documentElement.dataset.ui).toBe('liquid');
    expect(picker.getState().previewing).toBe(false);
  });

  it('knows the palette made for a style, in the right light or dark', async () => {
    const { picker } = await launch({ appearance: { theme: 'mocha', ui: 'ytmusic' } });
    expect(picker.matchingTheme()).toBe('ytmusic');
    picker.set({ theme: 'turbomusic-light' });
    expect(picker.matchingTheme()).toBe('ytmusic');
    expect(picker.matchingTheme('liquid')).toBe('turbomusic-light');
    picker.useMatchingTheme();
    expect(picker.getState().appearance.theme).toBe('ytmusic');
    picker.set({ ui: 'liquid' });
    expect(picker.matchingTheme()).toBe('turbomusic'); // the current colours are dark
  });

  it('picks up themes that arrive in an update', async () => {
    const { t, picker } = await launch({ appearance: { theme: 'mocha', ui: 'liquid' } });
    const seen = vi.fn(); picker.subscribe(seen);
    const before = picker.getState().revision;
    const cat = structuredClone(t.getCatalog());
    cat.palettes.push({ id: 'zzz', label: 'Zzz', mode: 'dark', bg: '#000', primary: '#fff', motif: 'dots', group: 'colour', order: 99999 });
    const { setCatalog } = await import('../engine/src/catalog.ts');
    setCatalog(cat);
    expect(picker.getState().revision).toBeGreaterThan(before);
    expect(picker.themes().flatMap((g) => g.items).some((i) => i.id === 'zzz')).toBe(true);
    expect(seen).toHaveBeenCalled();
  });

  it('resets the look to the default', async () => {
    const { picker } = await launch({ appearance: { theme: 'mocha', ui: 'ytmusic', wallpaper: true } });
    picker.resetLook();
    expect(picker.getState().appearance).toMatchObject({ theme: 'turbomusic', ui: 'liquid', wallpaper: false });
  });
});

describe('<turbo-themes-picker>', () => {
  const tag = (attrs = '') => { document.body.innerHTML = `<turbo-themes-picker ${attrs}></turbo-themes-picker>`; return document.querySelector('turbo-themes-picker') as HTMLElement & { picker: import('../engine/src/picker.ts').Picker }; };

  it('variant="swatches" draws the colours as round dots with no text, named only by tooltip and label', async () => {
    await launch({ picker: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    const p = tag('sections="theme" variant="swatches"');
    const dots = [...p.querySelectorAll('.tt-swatch')] as HTMLElement[];
    expect(dots.length).toBeGreaterThanOrEqual(10);
    expect(dots.every((d) => d.textContent === '' && d.title && d.getAttribute('aria-label'))).toBe(true);
    dots.find((d) => d.title === 'AMOLED black')!.click();
    expect(document.documentElement.dataset.theme).toBe('amoled');
  });

  it('is registered by start({ picker: true }) and shows every section as drop-downs', async () => {
    await launch({ picker: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    const p = tag();
    expect(p.querySelectorAll('select').length).toBe(2); // colours, style
    expect(p.textContent).toMatch(/Wallpaper/);
    expect(p.textContent).toMatch(/Check for newer themes/);
    expect(p.querySelector('optgroup')?.getAttribute('label')).toBe('Device');
  });

  it('fills tags that were already in the page when start() ran (the usual order)', async () => {
    document.body.innerHTML = '<turbo-themes-picker sections="ui"></turbo-themes-picker>';
    await launch({ picker: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    expect(document.querySelector('turbo-themes-picker select')).not.toBeNull();
  });

  it('changes the look when a drop-down changes, and says so', async () => {
    await launch({ picker: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    const p = tag('sections="ui"');
    const changed = vi.fn(); p.addEventListener('tt-change', changed);
    const sel = p.querySelector('select')!;
    sel.value = 'spotify'; sel.dispatchEvent(new Event('change'));
    expect(document.documentElement.dataset.ui).toBe('spotify');
    expect(changed).toHaveBeenCalledTimes(1);
    expect((changed.mock.calls[0][0] as CustomEvent).detail).toMatchObject({ ui: 'spotify' });
  });

  it('shows only the sections asked for', async () => {
    await launch({ picker: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    const p = tag('sections="theme, wallpaper"');
    expect([...p.querySelectorAll('h3')].map((h) => h.textContent)).toEqual(['Colours', 'Wallpaper']);
  });

  it('as tiles previews on hover and keeps on click', async () => {
    const { engine } = await launch({ picker: true, persist: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    const p = tag('variant="tiles" sections="theme,ui"');
    const tile = [...p.querySelectorAll<HTMLButtonElement>('.tt-tile')].find((b) => b.textContent === 'AMOLED black')!;
    expect(tile.querySelectorAll('.tt-sw i').length).toBe(4);
    tile.dispatchEvent(new Event('mouseenter'));
    expect(document.documentElement.dataset.theme).toBe('amoled');
    expect(engine.appearance().theme).toBe('mocha'); // not kept
    tile.dispatchEvent(new Event('blur'));
    expect(document.documentElement.dataset.theme).toBe('mocha');
    tile.click();
    expect(engine.appearance().theme).toBe('amoled');
    expect(p.querySelector('.tt-tile[aria-checked="true"]')?.textContent).toBe('AMOLED black');
  });

  it('does not redraw itself for a hover preview (that would replace the tile under the pointer, over and over)', async () => {
    await launch({ picker: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    const p = tag('variant="tiles" sections="theme"');
    const first = p.querySelector('.tt-tile')!;
    const tile = [...p.querySelectorAll<HTMLButtonElement>('.tt-tile')].find((b) => b.textContent === 'AMOLED black')!;
    tile.dispatchEvent(new Event('mouseenter'));
    expect(p.querySelector('.tt-tile')).toBe(first); // same DOM node: nothing was rebuilt
    tile.click();
    expect(p.querySelector('.tt-tile')).not.toBe(first); // a real change redraws
  });

  it('offers the matching colours of a style', async () => {
    await launch({ picker: true, appearance: { theme: 'mocha', ui: 'ytmusic' } });
    const p = tag('sections="theme"');
    const b = [...p.querySelectorAll('button')].find((x) => /matching colours/i.test(x.textContent ?? ''))!;
    expect(b.textContent).toContain('YouTube Music');
    b.click();
    expect(document.documentElement.dataset.theme).toBe('ytmusic');
    expect([...p.querySelectorAll('button')].some((x) => /matching colours/i.test(x.textContent ?? ''))).toBe(false);
  });

  it('floating: a button that opens the panel', async () => {
    await launch({ picker: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    const p = tag('floating');
    const pop = p.querySelector<HTMLElement>('.tt-pop')!;
    expect(pop.hidden).toBe(true);
    p.querySelector<HTMLButtonElement>('.tt-float > .btn')!.click();
    expect(p.querySelector<HTMLElement>('.tt-pop')!.hidden).toBe(false);
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(p.querySelector<HTMLElement>('.tt-pop')!.hidden).toBe(true);
  });

  it('shows the wallpaper controls only when it is on', async () => {
    const { engine } = await launch({ picker: true, appearance: { theme: 'mocha', ui: 'liquid' } });
    const p = tag('sections="wallpaper"');
    expect(p.querySelector('input[type="range"]')).toBeNull();
    engine.apply({ ...engine.appearance(), wallpaper: true });
    expect(p.querySelector('input[type="range"]')).not.toBeNull();
    expect(document.getElementById('bt-wallpaper')).not.toBeNull();
  });
});
