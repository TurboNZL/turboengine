# egui painter
Draws a screen described with the `screens` module, on the desktop and in a browser. The counterpart of `turbonzl.kit.paint` on the phone: no word, colour or rule of its own. Needs `egui-kit` and `screens` as its neighbours (`native/egui-kit`, `native/screens`; here, links stand for them).

An app keeps one `Painter`, hands it each description of its window from inside its `turbo_egui::Page`, gives the glass back to the kit and sends the rest to its core.

Try it: `cargo run --release --example try` in `files/native/egui-paint`; `-- --shot out.png --tab settings` without a window; `-- --shot out.png --example "part slider"` for one of the screens module's examples (`--list`).

| Painted (Liquid Glass, dark) | Not yet: stands as a box with its kind's name |
|---|---|
| title bar, back, tools, find, places, sections (card, bare, lines), foot, running, dock, menus (switches, counters, groups), sheets, questions, messages | the first (connect) screen, side rail |
| text, switch, choices, pick, swatches, slider, number, buttons, field, line, links, numbers, meter, busy, blank | tile, picture, shelf, step, prose, remark, map, bars, heat, code, appearance, lookSample, textSample, own |

**Also not yet:** pictures from addresses (rows show a letter or an icon); a grid's tiles beside each other; a pick with headings (it is one long menu); a menu taller than the window; a sheet that slides; a page that slides to the next; long lists built row by row (all of a page is laid out in every picture).
