import type { Appearance } from './types.ts';
import { config, counterpartOf, getPalette, isUiStyle } from './catalog.ts';
import { effectiveUi, prefersDark } from './device.ts';
import { applyTheme } from './theme.ts';
import { applyWallpaper } from './wallpaper.ts';
import { syncEffects } from './effects/index.ts';
import { ensureFonts } from './fonts.ts';

/** Applies the whole look (colour palette, UI style, glass, wallpaper) to the page. Cheap enough to call on every change. */
/** With "follow my device" on, the chosen colour's light or dark twin that matches the device (the colour itself stays). */
export function followedTheme(a: Appearance): string {
  if (!a.follow || a.theme === 'system' || a.theme === 'auto') return a.theme;
  const own = getPalette(a.theme), twin = counterpartOf(a.theme);
  const want = prefersDark();
  if (own && own.dark === want) return a.theme;
  const t = twin ? getPalette(twin) : undefined;
  return t && t.dark === want ? twin! : a.theme;
}

export function applyAppearance(a: Appearance) {
  applyTheme(followedTheme(a));
  const root = document.documentElement;
  const d = config().defaults;
  const ui = effectiveUi(a.ui);
  const next = isUiStyle(ui) ? ui : d.ui;
  // Switching looks swaps every rule at once; without this, a property that has a transition in the new look (a radius, a size) animates from the old look's
  // value and a button flashes square for a moment. Transitions are off until the new look has painted.
  if (root.dataset.ui && root.dataset.ui !== next && typeof requestAnimationFrame === 'function') {
    root.setAttribute('data-switching', '');
    requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute('data-switching')));
  }
  root.dataset.ui = next;
  // The Clear/Real choice is Liquid Glass's (the picker shows it only there; Real is the default). Expressive keeps its reference version; other looks have no glass.
  root.dataset.glass = next === 'liquid' ? (a.glass === 'clear' ? 'clear' : 'real') : next === 'expressive' ? 'real' : 'clear';
  root.dataset.neck = next === 'liquid' || a.neck ? 'on' : 'off'; // Liquid Glass: a menu swells out of its button (menuUnfold.ts) and stays joined to it by a gooey neck (glassNeck.ts); other looks opt in
  ensureFonts(root.dataset.ui);
  syncEffects(root.dataset.ui);
  applyWallpaper(a.theme, { enabled: !!a.wallpaper, darkness: a.wallpaperDarkness ?? 0.3, custom: !!a.wallpaperCustom });
}

let watching = false;

/** "System" and "Match this device" follow the OS, so re-apply when its light/dark preference changes. */
export function watchSystemTheme(get: () => Appearance) {
  if (watching || typeof window === 'undefined' || !window.matchMedia) return;
  watching = true;
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const a = get();
    if (a.theme === 'system' || a.theme === 'auto' || a.follow) applyAppearance(a);
  });
}
