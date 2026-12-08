# turbothemes: project handoff

One look for all of the owner's apps (TurboNZL, GitHub). Two halves, on purpose: a small **engine** that almost never changes, and **themes** (folders of JSON + CSS) that are iterated on and reach apps through an online updater, so a theme fix never needs an app release. Read `README.md`, then `docs/CONTRACT.md` (what an app must do) and `docs/AUTHORING.md` (how themes are written). Update this file when a decision or the state changes.

## User preferences (how to work with them)
- Don't waste their usage. Fact-check and double-check yourself; use web search liberally. Reply in normal capitalised prose, not lowercase or slang.
- Verify against real runs, not only unit tests. This repo was extracted from the TurboMusic app (TurboNZL/turbomusic, `apps/web`); the proof was a pixel diff of 96 screenshots (every UI style, palettes, layouts, wallpaper, Liquid Glass) before and after: 92 identical, 4 with 1-5 px of antialiasing noise (the same noise two runs of the OLD code have).
- Commit trailers: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and the `Claude-Session` line the harness gives. Do not create a pull request unless asked.

## Decisions (don't re-ask)
| Topic | Decision |
|---|---|
| Shape | The folder `themes/` of the turboengine repo is the npm package `turbothemes` (install with a `#path:/themes` git dependency). `engine/` = source of the rarely-changing part; `themes/` = what changes; `dist/` = built output, committed by CI (apps download it from raw.githubusercontent.com, so it has to be in git). |
| Install | `pnpm add "github:TurboNZL/turboengine#path:/themes"` (needs the committed `dist/`), or a script tag from jsDelivr (public repos only), `npx turbothemes init` writes the glue file. Tailwind is optional: `turbothemes/tailwind` is a preset, the CSS is plain. |
| Themes | One folder per look: `theme.json` (a style and/or palettes), `style.css`, `palette.css`, assets. Colour palettes and UI styles stay independent choices (any palette with any style). **Layouts (where an app lists its pages) are NOT themes: they are app-specific and live in the app** (TurboMusic: `apps/web/src/layouts.css`, `lib/layout.ts`). The engine never touches `data-layout`. Palettes are JSON specs; the engine derives every colour from `bg` + `primary` (+ overrides). |
| Updates | `manifest.json` (hash) -> `themes.json` + `themes.css`, verified by checksum and structure; stored in localStorage under `<prefix>.themes` with the built-in hash it was fetched against (a newer engine drops it). `apiVersion` gates incompatible bundles. Public repo = raw URLs; private = `githubSource({ token })` through the GitHub API. |
| Isolation | The build lints that every rule in a style is scoped to its own `[data-ui]` (palette: `[data-theme]`), no Tailwind syntax, no missing assets. That is what keeps one folder from breaking another and previews of other looks working. |
| Fonts | Styles list `@fontsource` packages; the engine loads them from jsDelivr (`fonts: 'cdn'`) unless the app bundles its own (`fonts: 'none'`, TurboMusic does, for offline). The Minecraft font is embedded in themes/blocky. |
| Picker | `docs/PICKER.md`. A headless controller (`engine.picker()`: lists, preview, set, matching colours, wallpaper, updates) plus ONE optional skin, the `<turbo-themes-picker>` custom element (`variant` select/tiles, `floating`, `sections`). `start({ persist: true, picker: true })` + the tag is the whole install. Never dictate how a picker must look: apps may draw their own on the controller. |
| Light / dark | A palette may name its opposite-mode twin in `pair`; styles' `matching` pairs count too (`buildPairs` in `catalog.ts`, `counterpartOf`, `pair` in `listThemes()`). Pickers show a Light / Dark **switch** (Dark first, replaces the old All/Light/Dark filter): it filters by mode and flips the selected theme to its twin. Looks in one mode only have no twin. Each app can add two palettes of its own (one light, one dark, paired), see `docs/AUTHORING.md`. Optional field, so `API_VERSION` stays 2 (older engines ignore `pair`). |
| API version | `API_VERSION` is 2 since layouts left the catalog; engines at 1 refuse the newer bundles with `engine-too-old` (apps must update the package once). |
| Drop-downs | **Never a native `<select>`** (the OS draws its list; no look can restyle it). `engine/src/select.ts` (`enhanceSelect`, `enhanceSelects`, exported) hides every `select.input` behind a button and a `.bt-menu` list; CSS in `base.css` (`.themed-select`, `.ts-*`). The picker element uses it. `verify-looks.mjs` fails on a visible native select. Source: TurboKeep `Select.tsx` / TurboCut `themedSelect.ts`, moved here 2026-10-20 after the picker itself shipped native selects. |
| Engine vs theme | A new scripted effect, a new hook class in `base.css`, or a new theme.json field needs an engine release (and maybe an `API_VERSION` bump). Everything else is a theme change. |

## The open pack (DELETED 2026-12-08)
`../themes-open/` was a generated, stripped-down copy of this package for apps that are sold (no brand names or trade dress; see its README). It is built by this package's scripts with `TURBOTHEMES_SRC=../themes-open`. A new theme here is not in the open pack unless `themes-open/make.py` lists it.

## Layout
```
engine/src/        types, color, palette (spec -> variables), catalog (registry + validation), theme (apply palette), device (match this device from config rules),
                   wallpaper, fonts, effects/{liquidGlass,ripple}, bundle (built-in vs downloaded), source (github/url), updater, apply, picker (headless controller),
                   picker-element (<turbo-themes-picker>), index (start())
engine/base.css    the contract: default variables + generic .btn/.input/.card/... rules (imported by apps BEFORE their utility classes)
themes/<id>/       theme.json style.css palette.css assets      themes/config.json  defaults, devices
scripts/           build.mjs (dist), lib/themes.mjs (read + lint + assemble), dev.mjs (playground server), fmt.mjs, gen-docs.mjs
examples/          playground.html (vanilla page, no Tailwind: proves the engine works anywhere)
test/              themes (build lint), device, engine (start/update/fonts/wallpaper/ripple, happy-dom), liquid (optics)
```
Commands: `pnpm install`, `pnpm test`, `pnpm typecheck`, `pnpm build`, `pnpm dev` (http://localhost:5280, restyles on save through the real updater).

## What was verified, and what was not
- Verified: the data (all 67 palettes' derived variables, 33 styles, "auto" rules identical to the old TurboMusic code), the CSS split (pixel diff above), the updater in a real Chromium (edit a palette on disk, the open page changed colour within a second), the engine in a non-Tailwind page (playground), 46 tests.
- Not verified: the engine from a published location (nothing was pushed from the session that created this: the GitHub app had no push access to this repo), jsDelivr font loading and raw.githubusercontent CORS against real GitHub (the sandbox cannot reach them), a private repo with a token, other frameworks than TurboMusic's React app, Safari/Firefox.

- Picker verified in real Chromium (examples/picker.html): tiles and drop-downs, click keeps, hover previews and restores, the choice survives a reload. Bugs only a real browser showed: the element was defined before the engine was registered (tags already in the page threw), and a hover preview re-rendered the tile under the pointer in a loop (the element now redraws only when the kept look or the theme list changed). Importing the engine in plain Node must keep working (no top-level HTMLElement).

## Adopter guidance (added 2026-10-13)
- `docs/INTEGRATION.md` is the how-to for apps (TurboMusic is the reference; section 2 lists the DOM structure styles assume, which the contract table alone did not say). `docs/AUDIT_TURBOCUT.md` is the evidence: TurboCut's only really bad UI was the tab strips (`.bt-tab` misused for in-page tabs) and the dialog title bar (needs an `h2` in a flex `.bt-titlebar`); a tested fix is `docs/patches/turbocut-tabs-and-dialog.patch` (applies to TurboCut `main` at the time; not applied there). `docs/LOGO.md` + `examples/logo/make-logo.mjs` is the TurboMusic-style logo recipe.
- `examples/verify-looks.mjs` screenshots an app under many looks and fails on native-looking buttons, wrapped title bars, loose panel titles and sideways overflow. It was run against TurboCut before and after the fix (negative control).
- **Known gap, not built (engine change):** there is no hook for in-page tabs. Apps use a token-only recipe (INTEGRATION 2.3). A `.bt-tabs`/`.bt-pagetab` hook with a `--tabs-*` variable family in `base.css`, plus per-style looks (Windows 98 folder tabs, macOS segmented control), is the proper fix and needs an engine release.
- SVG ids in a logo are one namespace per page: prefix them per app (the template has `ID`).

## Gotchas learned
- **A custom property inherits: `--lg-spec` is set on the tracked shapes only (`.bt-side .bt-player .bt-tabbar .bt-menu .bt-window`), so any other rule that paints `var(--lg-spec)` gets the nearest ancestor's image, stretched to its own box** (2026-11-22: a full-width `.btn` inside the side panel showed the panel's straight left rim edge cut across its round end, and `.bt-top .input` had the same flaw). Only a tracked shape may use `var(--lg-spec)`; a new element that needs a rim must be added to `TARGETS` in `engine/src/effects/liquidGlass.ts`.
- **Editor looks** (`kdenlive`, `premiere`, `davinci`, `finalcut`, added 2026-11-21 from TurboCut): dense 13 px, flat, 2-4 px corners, one dark palette each (`matching` names that palette for both modes, so there is no Light twin). Colours were picked by eye, not copied from the products. They are token-only (no app class names), and full pack only (the open pack's keep list is an allowlist). A focused field gets the accent border plus the shared outline; do not add `--in-focus-shadow` too (it drew a double ring). An app preview must block the engine's online bundle (raw.githubusercontent.com) or the published bundle, which lacks a new look, overrides the built-in one.
- **Window title weight is one token, `--tb-weight`**, for dialog title bars and the drawn window frame (`.bt-wf-title`). The frame used to hard-code 600, so 29 of 33 styles had a window border in a different weight from their own dialogs (2026-10-14). A broad `h1, h2` rule in a style can override the token for the dialog (Breeze did): `examples/verify-title-weights.mjs` (real Chromium, all styles) catches it; run it after editing any style's titles.
- **The picker's drop-down list is on `<body>`**, outside `<turbo-themes-picker>`: anything that treats "outside the element" as "clicked away" must ignore `.themed-select-menu` (the floating picker closed itself when a row was chosen; `test/select.test.ts` guards it). The list is also raised above the floating panel's `z-index` (`.ts-in-picker`).
- **Native `<button>`s show an arrow, not a hand.** Tailwind's reset gave the React apps `cursor: pointer`, so the missing rule went unnoticed until the plain-HTML TurboSuite site had tab and picker buttons nothing said were clickable (2026-10-20). `base.css` now gives `.btn`, `.bt-nav`, `.bt-tab`, menu rows and `summary` a pointer (and a disabled `.btn` `not-allowed`); `examples/verify-looks.mjs` fails on a visible enabled button whose cursor is not a pointer. A theme that wants an authentic arrow (a Windows look) can still override it in its own `[data-ui]` rule.
- A skin or site must not put `.btn` on an element that has to stay out of the flow: some styles (Liquid Glass) set `position: relative` on every `.btn`, which beat a site's `position: absolute` skip link and left a 36px gap above the header.
- Selectors in a theme CSS must carry their own `[data-ui="id"]`; a shared rule for several styles is duplicated per style on purpose (see how fortnite2/4 and the macOS family look).
- Palette order in the pickers is the `order` number; the original app showed palettes in its source order, so `order` is index*10.
- `@layer components` in the old TurboMusic CSS was Tailwind's; plain CSS in `base.css` must come before the utilities (apps `@import` it first). `.btn` etc. rely on being weaker than an element's own utility classes.
- Node: scripts run with `--experimental-strip-types` (no enums, no parameter properties); imports use explicit `.ts` extensions.
- `pnpm install --ignore-scripts` is fine here (no native builds).
- happy-dom prints "CSS file loading is disabled" for the font `<link>`s in tests: expected.

## Next
- A GitHub Pages / release mirror of `dist/` if jsDelivr/raw caching ever gets in the way.
- `turbothemes init` could also patch the entry and the Tailwind config; today it prints the two lines.

## The default set and the pack (2026-12-08, owner's decision)
- **Six looks**: Liquid Glass (`liquid`, the default), Play (`ytmusic`), Jam (`spotify`), Groove (`zune`), Wired (`holo`) and **Expressive** (`expressive`, Material 3 Expressive: oversized shapes that square off on press, spring motion, chunky controls; palettes Material You / Material You Dark are in the `material` folder and are its matching pair).
- **Ten colour swatches**, shown with NO text (the picker element's `variant="swatches"`; the name is only the tooltip and aria-label): TurboMusic (default, paired with TurboMusic Light), Play red, Jam green, Groove orange, AMOLED black (Wired's blue), Genius Night (`genius-dark`), TurboPantry (paired), Pip-Boy green, Material You (paired), Mocha. Plus the light twins (13 palettes in all).
- `defaults` are `liquid` + `turbomusic`; `devices` is empty ("Match this device" gives Liquid Glass everywhere); `system` = TurboMusic / TurboMusic Light. This changes the default for EVERY app that follows the downloaded themes (ids that no longer exist fall back to the default).
- **Everything else moved to the pack `../themes-more/`** (54 folders: Windows, macOS, GNOME, KDE, One UI, Fortnite, Minecraft, editors, the other colour palettes...). It is a normal theme pack built by `pnpm build:pack` into `themes-more/dist` (CI commits it). `holo`, `material`, `genius`, `pipboy` in the pack hold only the half the app does not already have (a pack cannot repeat ids). The old open pack (`../themes-open`) is stale and unused (no open/full split any more).
- **Theme packs** (`engine/src/pack.ts`, `packCss.ts`, `docs/PACKS.md`): `engine.packs.add('owner/repo[/folder]')` downloads a built bundle from a public repo, checks checksum + structure + clashing ids, and for untrusted owners the restricted CSS subset. **`TRUSTED_OWNERS = ['TurboNZL']`**: our packs skip the CSS limits. Packs only add; they never change defaults. Stored under `<prefix>.packs`; re-applied after every theme update. Tested with a faked fetch against the real built pack; never run against real GitHub.
- Looks are named after the design, not the product or colour.

- **Dark is the default and "Match this device" is gone (2026-12-08, owner)**: no `auto` choice in the pickers. A saved or passed `auto` (old installs) resolves to `config.defaults` (Liquid Glass + TurboMusic dark) in `effectiveTheme/effectiveUi`; `start()` without a look and `picker.resetLook()` use `defaultLook()`. Nothing follows the OS unless the user picks "System". `themes-open/` is deleted.
