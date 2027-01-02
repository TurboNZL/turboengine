# screens
Pages described once, in Rust, for every platform to paint. Merged from TurboPantry's (`13d97f6`) and TurboViewer's (`e2e9df5`) crates of the same name. How it works and how to use it: `files/native/screens/README.md`.

**Taking it:** copy the files, add `native/screens.json` and the workspace member `screens`, then `cargo test --workspace` and `node scripts/screens-gate.mjs` in every build. The gate reads the engine's files at the pinned commit from GitHub; `--engine <checkout>` uses a checkout that is there.

## State
| Check | |
|---|---|
| 1. a kind is missing | yes: enums without an else |
| 2. a field is ignored | yes, in Compose and egui, by what each painter reads (`check/android`, `check/painters.mjs`). Whether what it reads is drawn: by eye, `without` is there for a comparison of pictures |
| 3. a painter has words of its own | yes: an app's painters by `screens-gate.mjs`, the engine's two by `check/painters.mjs` |
| 4. an app draws by itself | not yet |
| 5. a copy was edited | yes, `screens-gate.mjs` |
| 6. to 9. the painters say the same, every style, movement, speed | not yet, with the shared painters |
| 10. a feature is forgotten | yes: `Layout::faults`, `unnamed`, `unseen`, `feature_faults`, in the app's tests |

The two shared painters: Compose for the Android phone (`compose-kit`, `turbonzl.kit.paint`), egui for desktop and browser (`egui-paint`).

The module tests itself on every push that touches it (`.github/workflows/screens.yml`). **In an app, `cargo test --workspace` and the gate go into the build that makes the releases, before anything is published,** so that a fault stops the release. An app that takes engine updates by itself (`engine-sync`) also needs `cargo test --locked --workspace` in its `syncCheck` (`.turboengine.json`), or a new version of this crate reaches its main branch without its core ever being built.

## Coming from the older crates
| Was | Is |
|---|---|
| `Row`, `Media` | `Line`, with `buttons`, `picture`, `rank`, `share` |
| `Stepper` | `Number` without a label, `Amount` inside |
| `tabs`, `tab`, `go` / `parts_of`, `at`, `go` | `places { all, at, go }` |
| `Choices.on`: one id | a list, and `many` |
| `bare: true` | `set: Set::Bare`; `section(id, title, set, parts)`, `card(id, title, parts)` |
| `Input.secret` | `kind: Typing::Secret`; `input(id, label, text, kind)` |
| `tools` of `MenuItem` | of `Key` |
| `foot` of `Button`, one without an action | of parts: `foot([…])`, `button.part()`, a `text` between |
| `item(icon, label, act)`, `choice(label, on, act)` | `item(label, act).icon(icon)`, `.lit(on)` |
| `.after(title, text, yes)` | `.sure(title, text, yes)`; `.after(Ask { … })` for the rest |
| `Tile`'s and `Picture`'s address | `Picture { url, name, icon, round }`: `icon` or the first letter of `name` stands in |
| `Map` with or without a path | `front` says from where it is seen |
| `Own { name: "looks" }` | `OwnPart::Looks`, with its reason in `native/screens.json` |

## Learned
- A painter that replaces a card when something in it changes cannot let a switch slide or a marker move (TurboViewer's desktop page, measured). Change what is there, found by id.
- An app with vitest needs `--exclude 'scripts/**'`, or vitest takes the gate's own node test for an empty suite.
- The first run of check 3 found 18 things in the two apps' painters that no core knew of, most of them only heard by somebody with a screen reader.

## Changes
- 2027-01-02: `Area::Rail`: a narrow column at the start of a wide window for tags or folders. A narrow window does not show it, so keep a key that opens the same rows in a sheet.
- 2027-01-02: a date picker. `calendar(month, chosen, today, &turn, &pick)` makes a `Part::Calendar`: one month, weeks from Monday. An arrow sends `turn` with `of` = the month to show ("2027-02"), a day sends `pick` with `of` = its date ("2027-02-14"); the app's core holds both. `date_words(date)` gives "Sunday 14 February 2027" for the row that opens it (usually in a `Sheet`).
- 2027-01-02: rows in the person's own order. `Section.shift`: in a `Set::Lines` section each row with an `id` has a grip; let go, it sends `{ "id", "passed" }` (the moved row, and the farthest one it went past). Alt+Up and Alt+Down on the grip, and "Move up" and "Move down" to a screen reader. Held near the top or bottom, the page scrolls along.
- 2027-01-02: `Line { swipe_right, swipe_left }`: a `Swipe { icon, word, act, bad, leaves }` for pulling a row to a side. The icon and the word lie under it and light up once far enough (84 dp), and letting go (or a fast flick) sends the act; `leaves` slides the row off. Mouse and touch in egui; on Android each is also a screen reader action. A swipe is only a shortcut: offer what it does in the row's menu too.
- 2027-01-02: `Part::Markdown { blocks, act }` is a written page to read: headings, paragraphs, list items and checklist lines (a ticked one is struck through; its `act` ticks it), quotes, code and rules. With `act` on the part, a press beside its links and boxes goes back to writing; writing is a multiline `Field`, and the core says which of the two is there. `Span` gained `italic` and `code`, so a `Span` written out in full by hand needs `..Span::default()`. Compose: a field nobody is in now takes what the core wrote over it.
- 2027-01-01: `Part::Arrange { rows, flip, shift }` is the dock editor: which places are in and in what order. A row is pressed to put it in or take it out, dragged by its grip to move it. The app's core keeps the rules and any note under it (as a `Part::Text`). Both painters draw it; not yet tried on a phone.
- 2027-01-01: `Settings { look, own, connection, storage, this_app }.sections()` is the settings page in the one order every app has it. One of several is a `Pick` there, a yes or no a `Switch`. Apps move to it one at a time.
- 2026-12-30: a picture has a shape (`Picture::shape`: usual, square, wide, tall), and a grid of the narrow ones fits more across; a row can be the one playing or paused (`Line::playing`) and carry a rating (`Line::rating`). Both painters draw them. A full `Picture {..}` written out by hand needs `shape`; `..Picture::default()` does not.
- 2026-12-30: `Part::Header` tops a page about one thing. `Line::menu_act` and `Tile::menu_act` ask for a menu instead of carrying it: keep the menu on that row in the descriptions that follow, until another is asked for.
- 2026-12-30: `Tile::rating`, as a row's, under the tile's words.
- 2026-12-30: **breaking:** `Window::tabs` is `Tabs`, built only by `Tabs::new(places, settings_icon, &words)` (or `Tabs::none()`): Settings is in every app's dock (owner). An app's core answers the `tab` action with the value `settings`.
