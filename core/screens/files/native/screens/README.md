# turbo-screens
What an app shows, as data. The core (Rust) says which parts a page has, in which order and in which words; a painter (Compose, egui, the browser) draws each kind of part once and sends back `{act, of, value, fields}`. Nothing here knows an app or a platform.

**This folder is a copy of the engine's `screens` module. Change it there, not here:** `scripts/screens-gate.mjs` compares the two.

## What the app has beside it: `native/screens.json`
```json
{
  "icons": ["ShoppingCart", "Trash2"],
  "own": { "Player": "YouTube's own signed player" },
  "copies": ["screens", "compose-kit"],
  "painters": ["native/android/app/src/main/kotlin/app/example/ui"],
  "says": { "OK": "the system's own word, on the button Android draws" }
}
```
- `icons`: Lucide's names. They become the enum `Icon`, so an icon that is not on the list does not compile. `Plus`, `Trash2` and `Check` are always there.
- `own`: what a platform draws by itself, each with the reason. They become the enum `OwnPart`; without a reason it does not build.
- `copies`, `painters`, `says`: for the gate, below.

## A page
- `Section.id` stays the same for the same section. A painter finds what it has drawn by it and **changes** it; it never replaces a card, or a switch cannot slide and a marker cannot move.
- **Glass never blurs a playing video:** it would be drawn anew with every picture of it. Glass there looks through the app's own still background; keys on the picture itself get a plain shade.
- `value` in what comes back: a switch gives true or false, a choice the id that was pressed (also where many can be on: the core decides what that means), a slider its number, a field or an amount its text.
- A short message (`Say`) is a deed the core answers with, not part of a page: it is said once.
- `Words` holds what belongs to no page: Back, Cancel, "Less: …", all of the first screen. The core sends it once. `kotlin_words()` and `typescript_words()` write the reader for a painter.

## Two layers
**The base** names everything a page can have, also what shows only sometimes:
```rust
pages! { Shop { List, Often, Map, Settings } }
named(Shop::Often, "Often on a list", Set::Card, parts) // or section(id, …).named(…), for one that a page has several of
```
**A layout** is data for one platform. It places those names, groups and orders them. It cannot add anything:
```rust
const PHONE: Layout = Layout { page: "Shop", put: &[(Area::Main, &["List", "Often"]), (Area::Title, &["Settings"])], not: &[("Map", "opened from the list, too small beside it")] };
```
`PHONE.arrange(&mut screen)` is called by the core before it hands the page out. In the app's tests:
- `PHONE.faults::<Shop>()` is empty: every name is placed once, or left out with a reason.
- `unnamed::<Shop>(&screen)` is empty for every page the tests reach: nothing is described that has no name.
- `unseen::<Shop>(&seen)` is empty, with `seen` the `names_on` of every page the tests reach: without it the check before this one says nothing about a state nobody tried.
- `feature_faults(LIST, &[(Shop::PAGE, Shop::NAMES)])` is empty: each of the app's features is on a page or missing with a reason, and nothing on a page belongs to no feature.

A platform without a layout for a page gets the order the core gives. What a layout forgets stands at the end of the page, in sight, and the test fails.

## The names for a painter
`kotlin("Tone", Tone::VARIANTS)` and `typescript(…)` write them in the painter's language; a `when` without an else (a `Record` in TypeScript) then has to know every one. **Until an app uses the shared painters**, its test gives `kotlin` only the parts the app describes with, and checks that it describes with no other.

## Examples
`examples::examples(own)` are pages that use every part, every field and every value. A new field does not compile until `examples.rs` shows it, and `tests/module.rs` fails for one that is shown empty. `examples::without(json)` gives each page again with one field taken out, for finding a field that a painter ignores.

## The gate
`node scripts/screens-gate.mjs` fails the build when a copy was edited, or when a painter has words of its own. It finds what a script can find: strings that are shown or read out, and strings that look like a sentence or begin like one. It does not find a word put together from pieces.
