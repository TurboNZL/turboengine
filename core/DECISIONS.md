# What the core takes

A wish gets in when all of these hold; otherwise it is an optional module or the app's own `Own` part.
1. It is needed to describe or draw a page. Release scripts, servers and pairing are not, however useful.
2. At least two apps use it, or will by a named step of a plan.
3. Every painter draws it, in every style. Until the egui painter exists and the web painter is accepted: in Compose, and written here as owed by the others.
4. An example uses every field, and the tests cover it.
5. It has no word, colour or rule of its own: words come from the app's core, looks from the kit's looks.

The session that keeps the core decides by this list and writes a line below; the owner approved that on 2026-12-29 (new parts included). Other sessions propose, they do not commit to `core/`.

## Not yet as planned
- The styles (`looks.json`, palettes, fonts) still live inside `compose-kit`; a folder of data alone is still to come.
- The egui painter draws Liquid Glass only (`egui-paint/MODULE.md`). The web painter is on a branch, waiting to be accepted.
- `check/borders.mjs` does not yet look for colours, sizes or timings written into a painter.

## Decided
| Date | What | Asked by | Rule |
|---|---|---|---|
| 2026-12-29 | `egui-kit` joins the core: the egui half of the design, moved from TurboMusic | owner chose egui for desktop and browser | 2 (TurboMusic has it; the shared screens' painter is the named step) |
| 2026-12-29 | `egui-paint` joins the core: the egui painter of the shared screens | step 4 of the approved screens plan | 1, 3 (not yet every part) |
| 2027-01-01 | `Part::Arrange`: the dock editor, which places are in and in what order | feedback from a friend of the owner, for TurboViewer | 2 (TurboMusic has it; TurboViewer is the named step) |
