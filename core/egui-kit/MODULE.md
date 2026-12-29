# egui kit
The phone kit's look for egui, on the desktop and in a browser (WebGL 2). Moved here from TurboMusic's `native/desktop` (`16ef729`), where it was made. Step 4 of the shared screens: this is the kit, the painter of the described pages comes on top of it.

| Part | What |
|---|---|
| `kit` | palettes and Liquid Glass from `looks.json`, text (also selectable), cards, buttons, keys, the liquid slider, a text field |
| `glass`, `glass.wgsl` | the glass itself, drawn between egui's layers |
| `dock`, `goo` | the dock with its lens; menus that flow out of what opened them |
| `icons` | Lucide's, as lines |
| `window`, `shot` | a window on the desktop or a canvas in a browser around a `Page`; the same page without a window, for pictures |
| `calm` | Linux: less movement and more contrast, as the desktop says |

Try it: `cargo run --release --example try` in `files/native/egui-kit`; `-- --shot out.png` without a window. In a browser: build the example for `wasm32-unknown-unknown` and run `wasm-bindgen --target web` on it.

**Not yet:** only the Liquid Glass look and dark palettes. No pasting from another program into a text box in a browser, no right-click Copy, no selecting with a finger. Screen readers work on the desktop, not in a browser.

**One app's, still in here:** `glass` also draws TurboMusic's full-screen song words (`Glass.full`). It is part of one shader, so it stays until that is split.

`assets/` is a copy of the phone kit's `looks.json`, palettes and font; `check/borders.mjs` fails when they differ.

## Coming from TurboMusic's own files
`crate::{kit, glass, dock, goo, icons, calm}` becomes `turbo_egui::{…}`. `dock::Tab` has a `count` now (empty for none). The app keeps what is its own: the rating badge (`kit::badge` and its star, `BADGE`), and the table from the core's icon names to drawings (`icons::of`). The clipboard, media keys and window of the app stay as they are; `window::run` is not needed.
