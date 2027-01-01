# egui painter
Draws a screen described with the `screens` module, on the desktop and in a browser. The counterpart of `turbonzl.kit.paint` on the phone: no word, colour or rule of its own. Needs `egui-kit` and `screens` as its neighbours (`native/egui-kit`, `native/screens`; here, links stand for them).

An app keeps one `Painter`, hands it each description of its window from inside its `turbo_egui::Page`, gives the glass back to the kit and sends the rest to its core.

Try it: `cargo run --release --example try` in `files/native/egui-paint`; `-- --shot out.png --tab settings` without a window; `-- --shot out.png --example "part slider"` for one of the screens module's examples (`--list`).

**Painted:** every kind of part, and the frame (title, back, tools, find, places, sections and grids, foot, running), dock, menus, sheets, questions, messages and the first screen. **Liquid Glass only, in dark and light colours.** `Painter::wear(ctx, palette)` changes them.

## Held to the description
`node check/painters.mjs` in the engine (part of its egui checks): a field of a screen that this painter never reads fails it, and so do words of its own.

## Building a page on it
1. Take the `screens`, `egui-kit` and `egui-paint` modules as neighbours (`native/screens`, `native/egui-kit`, `native/egui-paint`), with the app's `native/screens.json` for its icons; name all three under `copies` there, so that the gate keeps them as the engine has them.
2. In the app's `turbo_egui::Page`: `let (glass, sent) = painter.draw(ui, &window); ` return the glass, hand each `Sent { act, of, value, fields }` to the core, then ask for another picture.
3. `Kitchen`: the app's `words`; `icon` for names the kit has no drawing for; `photo` (load and keep pictures by address); `own` for the parts only this app draws; `camera` if a code can be scanned.
An app with a window of its own (its own dock or player bar) uses `Painter::inside` and `draw_in(ui, rect, reserved, &mut glass, &window)` instead: the page stands in `rect` and leaves `reserved` at its bottom clear; no dock. The app leaves the glass marks after its own drawing and this, and leaves its own bars out while `covers(&window)` is true. The glass takes eight panes at most, the app's included.
4. `turbo_egui::window::run` opens a window, or a canvas in a browser. `examples/try.rs` is a whole small app done this way.

**Pages** come in when `Window::key` changes: from the right for a later tab or a page with a way back, from the left going back; still when the desktop asks for less movement. **Tabs at the top:** `painter.tabs_on_top = true` puts the dock at the top of a wide window (a website's nav); a narrow one keeps it at the bottom.

**Gotcha:** a row of a joined list has two corner radii (the list's at its ends, 5 where rows meet): light and focus ring take both (`kit::glow_ends`, `ring_ends`), or they do not fit the row.

## Not yet
- The other five looks. The panel that changes the look offers colours and dark or light, not "follow the system".
- In a browser: pasting from another program into a box, a right-click Copy, selecting by finger, find in page, screen readers.
- A side rail on a wide window; sheets that slide; pictures fading in.
- Rows of a list out of sight are skipped; tiles, comments and cards are all laid out in every picture, so very long grids or threads are not yet cheap.
- A phone's keyboard in a browser is untried.
