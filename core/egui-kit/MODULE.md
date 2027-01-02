# egui kit
The phone kit's look for egui, on the desktop and in a browser (WebGL 2). Moved here from TurboMusic's `native/desktop` (`16ef729`), where it was made. Step 4 of the shared screens: this is the kit, the painter of the described pages comes on top of it.

| Part | What |
|---|---|
| `look` | the six UI styles, read from `looks.json` as the Compose kit reads it |
| `kit` | palettes, text (also selectable), cards, buttons, keys, the liquid slider, a text field |
| `glass`, `glass.wgsl` | the glass itself, drawn between egui's layers |
| `dock`, `goo` | the dock with its lens; menus that flow out of what opened them |
| `icons` | Lucide's, as lines |
| `window`, `shot` | a window on the desktop or a canvas in a browser around a `Page`; the same page without a window, for pictures |
| `calm` | Linux: less movement and more contrast, as the desktop says |

Try it: `cargo run --release --example try` in `files/native/egui-kit`; `-- --shot out.png` without a window. In a browser: build the example for `wasm32-unknown-unknown` and run `wasm-bindgen --target web` on it.

**Looks:** `Kit::of(look, palette)`; `Kit::new` is Liquid Glass. `fonts_of` brings a look's letters. A look without glass draws no glass: flat page, its own lines, shapes and dock. Not yet as on the phone: Expressive's joined groups, its spring menu and loading shape, Groove's light weight.

**Not yet:** No pasting from another program into a text box in a browser, no right-click Copy, no selecting with a finger. Screen readers work on the desktop, not in a browser.

**One app's, still in here:** `glass` also draws TurboMusic's full-screen song words (`Glass.full`). It is part of one shader, so it stays until that is split.

`assets/` is a copy of the phone kit's `looks.json`, palettes and two fonts; `check/borders.mjs` fails when they differ. Roboto (the phone's own font, which a desktop does not have) is here only. All three fonts are under the SIL Open Font License; the texts for Albert Sans and Roboto lie beside them.

## Coming from TurboMusic's own files
`crate::{kit, glass, dock, goo, icons, calm}` becomes `turbo_egui::{…}`. `dock::Tab` has a `count` now (empty for none). The app keeps what is its own: the rating badge (`kit::badge` and its star, `BADGE`), and the table from the core's icon names to drawings (`icons::of`). The clipboard, media keys and window of the app stay as they are; `window::run` is not needed.

## Letters the fonts do not have (2027-01-01)
The desktop reads one of the computer's own fonts per script (Chinese/Japanese/Korean, Thai, newer emoji) and puts it behind the kit's fonts. A browser has none to read: there the app fetches a font from its own server and calls `kit::fallback(ctx, name, bytes)`, or those letters stay boxes. egui draws emoji in one colour; colour-picture emoji fonts do not work in it. Which paths are looked at on Windows and macOS is from memory and has not been tried there.

## A press keeps the size (2027-01-02)
In Liquid Glass nothing that is pressed changes size: it lights up and leans after the finger. Asked for by the user. The dock is as it was: its bar and lens still swell while held.

## Changes
- 2027-01-02: `kit::code(size)` is the computer's monospace, for code (a browser has none and uses the look's letters).
