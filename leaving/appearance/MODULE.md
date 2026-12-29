# Appearance: themes, layouts and the picker

How an app starts the turbothemes engine, owns its layouts, shows the picker (colour theme, UI style, layout, wallpaper) and the theme-update card.

Recommended for every app. Reference files are in `files/` (the paths are the paths in the app); source: `TurboNZL/turbomusic` at `62934e8`, where they run; `AppearanceCard.tsx`, `ThemeUpdates.tsx`, `lib/themePairs.ts` and `lib/mobileClient.ts` are from `6fcfc1d` (2026-12-11), the full Appearance design that every app's picker now matches. The mock's name ("TurboMusic") and its pages are the app's: change them.

## Themes live in this repo
The theme package is `themes/` of this repository (name `turbothemes`; the old separate repository is retired). It has its own `CLAUDE.md`, docs (`themes/docs/`: CONTRACT, AUTHORING, INTEGRATION, PICKER ...), tests and a committed `dist/` that CI rebuilds. Apps get it two ways: **build time** as a pnpm git dependency on a subfolder, and **run time** as theme updates the app downloads from `themes/dist` on `main` (so a theme fix never needs an app release).

## Integration
1. `"turbothemes": "github:TurboNZL/turboengine#path:/themes"` in the web app (pnpm; npm cannot install a repository subfolder). Under CI keep it resolvable by the lockfile (`git+https://github.com/TurboNZL/turboengine.git#path:/themes` is the form CI can clone); `presets: [turbothemes]` in `tailwind.config.ts`; `@import 'turbothemes/base.css'` **first** in `index.css` so Tailwind utilities still beat the generic component rules.
2. `appearance.ts` starts the engine once (`storagePrefix`, bundled `fonts`, `lens` off where refraction is unsafe, `host.desktopEnv`, `autoUpdate`, GitHub token source) and applies the device settings; it injects `layouts.css` after the themes' stylesheet.
3. The app marks its markup with the hook classes the themes style: `.btn .input .card .chip .bt-window .bt-menu .bt-side .bt-top .bt-player .bt-nav .bt-tab .bt-tabbar .bt-row .bt-tile .bt-cap ...` (see `Layout.tsx`). Layouts are the **app's** (where pages are listed), not the themes'.
4. Device settings: `theme`, `ui`, `layout`, `glass`, `wallpaper*`, `themeUpdates`, `themesToken`. `'auto'` for theme/ui = match this device.

## Gotchas
- **Light / Dark switch, not an All/Light/Dark filter** (TurboMusic's `ColourThemeSection`): Dark first; it shows only the chosen mode and flips the selected theme to its twin (`counterpartOf`, or `pair` in `listThemes()`). Themes in one mode only have no twin. Palettes are generic and unnamed (no app's own pair, no categories): `themes/docs/AUTHORING.md`.
- Utilities beat the themes' component rules (same layer): markup a style must control carries only the hook class.
- **The picker is the full TurboMusic design, and that is the minimum** (2026-12-11). The stock `<turbo-themes-picker>` draws it (preview, Look tiles, Dark / Light switch, unnamed swatches, the rest folded away); an app that draws its own (to add a Layout row, as here) matches it. Hover moves only the mock page, the page changes on click. Colours are round swatches with no names (`aria-label` "Colour n"), never named chips. `themes/docs/PICKER.md`.
- Multi-line text boxes get a pill radius from some styles (turbothemes#1): keep the local `textarea.input` rule at the end of `index.css` until the engine fixes it.
- Liquid Glass positions the player/dock with fixed offsets: every layout needs its own offset rule (see `layouts.css`).
- Service worker caches: bump the cache name when an unfingerprinted asset such as `icon.svg` changes.

## Electron / plain React without a store (variant)
`variants/electron-react/AppearancePicker.tsx` (TurboConfig Loader, 2026-12-09) is the same picker built on the **headless controller** (`engine.picker()` with `useSyncExternalStore`), so it needs no zustand, lucide or settings store: Light / Dark switch, unnamed colour swatches from `picker.themes()` (a flat list), window-style tiles with the description that follows the pointer, "Use matching colours", the Liquid Glass Real / Clear switch, "Get more looks" (adds the official pack with `engine.packs.add`), and the framed mock-page preview (`PreviewApp`: change its contents to the app's own screens). Wallpaper and theme updates still use the stock element, created by hand because React 19 breaks its `sections` attribute. Verified in real Electron under Xvfb with all six looks.

## Files
- `apps/web/src/lib/appearance.ts`
- `apps/web/src/lib/useCatalog.ts`
- `apps/web/src/lib/layout.ts`
- `apps/web/src/lib/themePairs.ts`
- `apps/web/src/lib/mobileClient.ts`
- `apps/web/src/layouts.css`
- `apps/web/src/components/AppearanceCard.tsx`
- `apps/web/src/components/ThemeUpdates.tsx`
- `apps/web/src/components/Layout.tsx`
- `apps/web/tailwind.config.ts`
- `apps/web/src/index.css`
- `apps/web/src/fonts.css`
- `docs/development/APPEARANCE.md`
