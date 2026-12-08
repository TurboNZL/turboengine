# Material 3 Expressive: where the Expressive look comes from

The Expressive look (`themes/themes/expressive/`) is being moved from "drawn by eye" to "ported from a real toolkit". This file records what is ported, from where, how to redo it, and what is still our own approximation.

## Sources, and why these

| Source | Licence | Used for |
| --- | --- | --- |
| **`@m3e/web`** 2.14.1 (github.com/matraic/m3e, npm `@m3e/web`) | MIT, copyright (c) 2025-2026 matraic (`docs/M3E-LICENSE.txt`) | The most developed web implementation of Material 3 Expressive: 1,400+ files, Lit custom elements (framework-free, so it fits this engine), with the loading indicator, the shape library, wavy progress indicators, the slider, button groups. We port from it. |
| Jetpack Compose Material3 (`androidx.compose.material3`, Apache-2.0) | Apache-2.0 | The reference `@m3e/web` itself cites for timings and springs (`LoadingIndicator`: a morph every 650 ms on `spring(dampingRatio 0.6, stiffness 200)`). Read as a specification; no Kotlin copied. |
| Material Web (`@material/web`) | Apache-2.0 | Baseline Material 3 only, no Expressive components. Not used. |
| PixelPlayer (the screenshots the owner supplied) | personal-study licence | Looked at only; no code copied. |

`@m3e/web` is not affiliated with Google; "Material Design" is a Google trademark.

## What is ported

### Loading indicator (done, from `@m3e/web/loading-indicator`)
`svg.animate-spin` (every spinner in the app) is the real M3E loading indicator in the Expressive look:
- the **seven Material shapes** in the library's order (soft burst, 9-sided cookie, pentagon, pill, sunny, 4-sided cookie, oval), as the **300-point polygons** the library derives from its SVG paths (`generateClipPaths`), inset 10% to leave room for overshoot;
- a morph every **650 ms** (`ex-l-morph`, 4550 ms loop) on the library's **spring `linear()` easing** (damping 0.6, stiffness 200; overshoots about 9.5%), a quarter turn per step (`ex-l-in`, 2600 ms) and a slow outer turn (`ex-l-out`, 4666 ms); reduced motion keeps the pace without the overshoot.

The polygons and the easing are **baked into `themes/expressive/style.css`** (the block starting "Loading indicator: @m3e/web"). They were produced by running the library's own element in headless Chromium and reading its computed values: `scripts/m3e/extract-loader.mjs` (bundle `scripts/m3e/entry.js` with esbuild, run the script with Playwright; it writes `loader.json`). To refresh after a library update: install `@m3e/web lit tslib` in a scratch folder, bundle, run, paste the new polygons.

### Wavy seek bar geometry (done, from `linearWavyPath` in `@m3e/web/progress-indicator`)
The seek bar's wave tile is the library's wave: wavelength **40 px**, quadratic segments of half a wavelength whose control points sit 3 px off the centre line (so the visible amplitude is 1.5 px), a **4 px round stroke**, sliding one wavelength per second. It is still drawn as a CSS mask on the input's track (our own gap, cookie handle and flatten-on-pause around it). The library's *circular* wavy indicator and its amplitude morph (500 ms, zero near either end) are not used.

## Slider (done)
Tokens read from `@m3e/web/dist/slider.js`: 4 px handle (2 px pressed), 6 px gaps, 2 px inside corners, 4 px stop dot, value label 48 x 44 in the inverse surface colour. `effects/m3eSlider.ts` (effect id `m3e-slider`) overlays each non-seek `.bt-range` with three spans and a label; the CSS is the last block of `themes/expressive/style.css`. The seek bar keeps its wave.

## Not yet ported (still our own approximation)
- **Slider ticks and icons** (the discrete variant of `@m3e/web/slider`).
- **Buttons and button groups** (shape morph on press, connected groups), **shape library** (`@m3e/web/shape`: 35 Material shapes), **FAB menu / split button** (the Triplay pill).
- **Colour**: tonal families are derived from the accent with relative colour; M3E's own dynamic colour (HCT) is not used.

Each of these ports the same way as the loader: run or read the library's real element, take its geometry, springs and timings, and encode them in the look. Prefer baking the numbers over copying Lit code.


### Deliberately not ported yet (2026-12-08)
Circular wavy progress, the 35-shape library and HCT colour have no consumer in any app today (TurboMusic draws determinate progress as bars; palettes are authored per look). Port each from `@m3e/web` (`progress-indicator`, `shape`, and its colour utilities) when a screen needs it, using the extract-and-bake method above, rather than shipping unused code.
