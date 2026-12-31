# feedback-toolbar

Draw on the running app, drop numbered pins with a note, and send the session to a private repo that the next coding session reads.

## Use
1. Copy `src/feedback.ts` and `src/feedbackPure.ts` (+ the test) into the app. Add a Settings card with a switch ("Feedback toolbar"), the repository (default `TurboNZL/turbofeedback`) and a **fine-grained GitHub token** with Contents: read and write on that one repository.
2. `const fb = createFeedback({ app: 'TurboMusic', settings: () => ({ enabled, repo, token }), capture: (el) => toPng(el) })` (`html-to-image`'s `toPng`; without `capture` the upload has notes and marks only). Call `fb.refresh()` when the setting changes and `fb.pageChanged()` after a route change (pins belong to a page).
3. Layout in the repo: `<app>/<YYYY-MM-DD-HHMM>/notes.md`, `annotations.json`, one `<page>.png` per annotated page (marks drawn in). The coding session reads the newest folder, acts, then moves it to `<app>/done/` (see the `turbofeedback` README).

## Gotchas / not verified
- Pen strokes and pins use viewport coordinates, so they line up with the page as it was when drawn; scrolling after drawing moves the page under them. Draw, then send.
- The token lives on the device. Never use a token that can touch other repositories.
- GitHub's contents API takes one file per request; a long session is many requests. Not run against real GitHub from the sandbox; the pure part (folder names, notes, upload plan) is tested.
- Drafts survive reloads (localStorage). A failed send keeps the draft.

## Gotchas (2026-12-08)
- Pen strokes used to live only on the input canvas, so Undo/Discard changed the saved marks but the drawing stayed visible, and strokes vanished when drawing stopped. A persistent `fb-view` canvas now paints saved strokes and element outlines; the input canvas is wiped after each stroke. Use `redraw()` after any change to marks.
- **Select** mode: hover outlines the element under the pointer, a click saves an `element` mark (rect, a short selector like `h1#t`, and a note) and swallows the click so the app does not react. Esc leaves the mode.

## TurboMusic (2026-12-14)
TurboMusic no longer builds this toolbar in: it downloads it as a plugin through the `plugins` module (see TurboMusic's `docs/development/PLUGINS.md`). That plugin version adds an owner mark beside the session's own mark in `notes.md` (`3. ✅ [owner: not done] text`); a coding session that finds an owner mark that differs from its own reassesses its own mark and leaves the owner's alone.

## Native apps (egui): `native/turbo-feedback`

Needs `egui-kit` beside it (`native/egui-kit`; here a link stands for it). Off unless the app makes one: keep it behind a setting of the app's, with a repository (`TurboNZL/turbofeedback`) and a fine-grained token (Contents read and write on that repository only). Not a part of any app's official features.

```rust
let mut fb = Feedback::new("TurboMusic", Some(config_dir.join("feedback.json"))); // while the setting is on
// in Page::draw, after the app has drawn:
fb.draw(ui.ctx(), &kit, "Library / Albums");                 // the page's name; call it before anything of the app's own in Order::Foreground
if let Some(out) = fb.take_outbox() { /* on a thread: out.send(&repo, &token), answer to fb.sent(..) */ }
// and in the same Page:
fn wants_shot(&mut self) -> bool { self.fb.wants_shot() }
fn shot(&mut self, rgba: Vec<u8>, size: [u32; 2]) { self.fb.shot(rgba, size) }
```

`fb.log(line)` adds to the log.txt sent with the session: give it what went wrong, never tokens, addresses or anything personal. The files are those of the web toolbar (`notes.md`, `annotations.json`, a picture per page), in `<app>/<date-time>/`. "Select" picks from what the app has painted, so no part has to be named. "Discard" pressed twice throws the session away and closes the toolbar: ask `fb.closed()` after `draw` and switch your setting off. 

**In a browser (wasm32)** it is the same toolbar, with three differences: `out.send(..)` is `async` (await it in `wasm_bindgen_futures::spawn_local`, answer to `fb.sent`, then ask for a repaint); the draft path is only a name in local storage; and the picture is read from the page's canvas, so it shows nothing that is HTML over it. `examples/try.rs` shows both.

Gotchas: the text boxes set their own background, because egui's own follows the system's light or dark and the app's look may not (white box, white text). In a phone's browser expect no on-screen keyboard: the kit opens its window with winit, which raises none (not tried on a phone).

An app that takes a change to this crate's dependencies has to update its own `Cargo.lock` too, or its `--locked` build fails (TurboMusic, 2026-12-31: the browser dependencies).

## Native apps (Android, Compose): `apps/android/feedback`

"Select" picks from what Compose tells screen readers (text, buttons, rows, described pictures), so a bare box or an undescribed picture picks the row around it. "Discard" pressed twice calls `onClose`.

Add `feedback/src/main/kotlin` to the app's sources (needs the compose kit and INTERNET). The same rules as above: only while a setting of the app's is on.

```kotlin
val fb = remember { Feedback(context, "TurboKeep") }
Box { App(); if (on) FeedbackToolbar(fb, page = "Notes", repo, token) }   // inside the kit's theme
```
