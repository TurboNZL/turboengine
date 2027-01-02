# Compose kit

The TurboSuite's design for native Android apps: the six built-in UI styles, the engine's colours, real Liquid Glass and Material 3 Expressive, as one Gradle library (`apps/android/kit`, package `turbonzl.kit`). It came out of TurboKeep, where every part of it runs. It has nothing of an app in it: **data and words in, actions out**. If a part needs an `if` about an app's rules, that belongs in the app's core (see "Native apps: build it once" in `CLAUDE.md`).

**Change it here, never in an app.** Apps take it by engine sync; a fork in one app is a conflict in all of them. Need something? Add a parameter or a part here.

## Taking it
1. Copy `files/` into the app; add `"compose-kit"` to `.turboengine.json`.
2. `settings.gradle.kts`: `include(":app", ":kit")`. Root `build.gradle.kts`: `id("com.android.library") version "9.5.3" apply false` and `kotlin("plugin.compose") version "2.4.21" apply false`.
3. App: `implementation(project(":kit"))` (Compose and Backdrop come with it) and `import turbonzl.kit.*`. Needs Android 10 (minSdk 29); blur needs 12, the lens 13, and without them the glass is a nearly solid tint.
4. Add `:kit:testDebugUnitTest` to the CI's Gradle call.

## Using it
```kotlin
val palettes = readPalettes(assets.open("palettes.json").bufferedReader().use { it.readText() })
KitTheme(style = "liquid", palette = "purple", follow = true, palettes) {
    val behind = rememberLayerBackdrop(); val menus = remember { Menus() }; val layers = remember { Layers() }
    LaunchedEffect(Unit) { GlassStage.open() }                    // glass panes are made one by one: all at once made starting slow
    CompositionLocalProvider(LocalMenus provides menus, LocalLayers provides layers) {
        Box(Modifier.fillMaxSize()) {
            Box(Modifier.fillMaxSize().layerBackdrop(behind).wash()) { /* the page */ }
            Dock(items, at, behind, visit = { ... })              // whatever floats is OUTSIDE the recorded page
            LayerHost(layers, behind); MenuHost(menus, behind)    // last: they lie over everything
        }
    }
}
```

| File | What is in it |
|---|---|
| `Look.kt`, `resources/turbonzl/kit/looks.json` | the styles as data (`LOOKS`, `lookOf`, `LocalLook`); colours are words such as `fg@0.14/surface`, explained at the top of the JSON, so another toolkit's kit (egui) reads the same file |
| `Theme.kt`, `assets/palettes.json` | `KitTheme`, `Palette`, `LocalPalette`, `readPalettes`, `wornPalette` (following the device keeps the colour: a palette names its light or dark twin) |
| `Ex.kt` | the tonal families Expressive works out from the accent |
| `Ground.kt` | what lies behind the pages, kept once and small, and the piece of it that each `glassy` control bends; `Modifier.ground(keys) { draw }` for an app's own cover or picture |
| `Glass.kt` | `Modifier.glass`, `bar`, `rim`, `squeeze`; `GlassStage` |
| `Goo.kt`, `Menu.kt` | menus: `menus.open = MenuSpec(spot.rect, items, ...)`. In Liquid Glass the button's own glass becomes the menu: it grows and flows into the menu's shape, what lay on it fades, nothing stays where it was, and closing is the same way back. `glassy = true` when the button is glass of its own; without it (a row's dots, a held finger) a drop swells there first. A tap where the button was closes the menu, and a phone set to show no motion gets none. `Modifier.spot(...)` remembers where a button is, `Modifier.lent(key)` hides it while the menu's glass wears its `face` |
| `Layers.kt` | `Sheet` (with a `Grown` it pulls up into a screen of its own), `Ask`; the few words the kit says itself (`Words`, `LocalWords`) |
| `Touch.kt` | what a press looks like: accent light from under the finger; `Held` and `Modifier.held` for joined buttons |
| `Bars.kt` | `wash` (the light behind the page), `underClock` (what scrolls is gone before it reaches the phone's clock; the ground runs on behind it, nothing is painted there), `Dock` (`DockItem(icon, label, count)`: the count is a small badge outside the icon, with a gap around it), `SearchBar`, `Notice` |
| `Parts.kt` | `card`, `KButton` (with an `icon` if wanted; `big` for the one button of a screen), `Stepper` (less, a value, more), `Chip`, `KField`, `Section`, `Small`, `Loading`, `Level`, `Toggle`, `Confirm`, `AddButton` |
| `Character.kt` | `Glyph`, `morph`, `Badge`, `enter`, `glassy` (glass for controls inside a page), `IconKey` (`on` with `filled`, `joined`, `enabled`), `Segments`, `Mark`, `Choices`, `OrderPill`, `Pick`, `Along`, `Blank` |
| `Connect.kt` | the first screen: `ConnectPage` and the `Tour` of looks (see below) |
| `paint/` | the painter of what an app's Rust core describes with the `screens` module: `Frame` and every part (see below) |
| `Appearance.kt` | `AppearancePanel`: the engine's appearance card with its live preview |

`node scripts/gen-kit-palettes.mjs <turboengine>` writes `palettes.json` again when the engine's palettes change.

## The glass, in numbers
After Backdrop's catalog (Kyant), so another toolkit can copy it:

| | blur | lens (height, amount) | in the glass |
|---|---|---|---|
| a control in a page (`glassy`, from LiquidButton) | 2 dp | 12, 24 dp | saturation 1.5; a main button takes the accent's hue, then 75% of the accent |
| a menu or sheet at rest (from DialogContent) | 8 dp dark, 16 light | 24, 48 dp, with depth | the surface at 0.40 dark, 0.60 light; an even rim |
| a menu on its way | 2 dp | up to 24, 40 dp, never more than the glass is high | nothing: as clear as its button; the edge is lit by the way it faces and splits the light a little; the rows ride along |
| a control under a finger | 2 dp | 20, 36 dp | light in the accent under the finger, a brighter edge; it leans and stretches after the finger |

Text on glass has to be read, so what is too bright for it (too dark in light mode) is calmed (`CALM`) and keeps its colour. LiquidButton's outer shadow is left out on purpose. **The motion is what people like best about it: glass that moves must stay clear, bent and lit, never a flat film.**

## Rules every style keeps
- **Joined buttons move together** (Expressive): pressing or choosing one changes its neighbours' corners in the same instant. Give the row one `Held` and each button `Joined(held, i, many, on)`.
- **An icon that shows a state is filled while it is on** (liked, saved, done): `IconKey(icon, ..., on = true, filled = R.drawable....)`.

## The first screen
Everybody's first look at an app, also of people who have never heard of a server. One screen for all apps:
```kotlin
val tour = rememberTour(chosen = settings.look)               // null until somebody has chosen a look in the settings
KitTheme(tour.style, palette, follow = true, palettes) {
    ConnectPage(ConnectWords("TurboPantry"), state, things = listOf(Thing(R.drawable.chef_hat), ...), scan = ::openCamera,
        code = { typed -> /* what is wrong with it, or null */ }, copy = ::copy, back = ::startAgain, opened = ::enter,
        tour = tour, other = { /* address, token ...: the app's own fields */ }) { size -> Emblem(size) }
}
```
- **The app says how far it is** (`Joining`: `Welcome`, `Working(found)`, `Done(found)`, `Failed(why, fix, detail, help)`) and does the scanning and connecting; the kit draws. `opened` is called after the moment of success.
- **Nobody has chosen a look yet**, so it goes through all six, about 9 seconds each. The emblem, the words and the button keep their place. It waits while a finger is down and while anything else goes on, and stands still with motion switched off or a screen reader on. With a `chosen` look it stays on that one. Save `tour.style` when they are in, so that the app opens in the look they came in with.
- **`found` in the person's own words** ("Your kitchen"). **`why` is one plain sentence**, `fix` the one button that helps. Never a word like token, server, client ID or Cloudflare before "Other ways to connect" or "Details".
- `things`: about eight icons (or covers, as `picture`) of what the app is about. `ConnectWords.how` has to say where the code really is in that app.
- It needs `LayerHost` like any page, for its two sheets. Leave the dock out.

## The painter
An app whose pages are described by the `screens` module has no drawing code of its own: `turbonzl.kit.paint` draws the whole window.
```kotlin
val kitchen = Kitchen(Words(core.words()), icon = ::icon, wearing = { Wearing(style, palette, follow, palettes) }, photo = { url, m -> Photo(url, m) }, own = { name -> /* the parts on the app's `own` list */ })
val host = Host(kitchen, send = { act, value, fields -> core.use(act, value, fields) }, back = ::back, visit = { tab -> ... }, hush = { said = null }, wrong = { typed -> core.wrong(typed) }) { size -> Emblem(size) }
setContent { Frame(window, said, host) }          // window: the core's Window as JSON; said: the message that is up, or null
```
- **`Frame`** is the page with its bar, its own buttons, what runs, the dock, the message, sheets, questions, menus and the first screen. `Page`, `Parts` and `LineRow` can be used alone, for an app that has a player over everything. Without `Frame`, provide `LocalKitchen` and `LocalWords` above `LayerHost`, not only around the page: sheets and questions are composed there, and without them the first question crashes.
- **What the app gives:** pictures for the names on its icon list, loading a photo from an address (an address may be the app's own kind, such as `app:package.name`), the look that is kept, and its `own` parts.
- **Menus** can hold a switch and a counter, which leave the menu open and change in place (`MenuSpec.live`), and a group that opens in the menu's place.
- **A steady id** keeps a part the same one from one description to the next, so that a switch slides and a row moves. `steady` makes it from the part's id, its field's id, or its kind with what it does. Give rows an `id`.
- **A long press opens a row's menu;** the dots stand there too when nothing else stands at the row's end.
- **`Names.kt` is written by the screens module's tests.** A part, tone or set the crate has and `Parts.kt` does not draw fails to compile.
- **The check** (`check/` in the engine, workflow "Compose kit") draws every example in every style on an emulator and keeps the pictures, then uses everything on each example and fails when the painter never read a field. What it cannot see: a field that is read and drawn wrongly. Look at the pictures.

## Gotchas
- **Only what floats looks through the page** (bars, menus, sheets). Glass inside the recorded page would have to look through itself: controls in a page use `glassy`, which sees what lies behind the page (`ground`) but not the page's own rows.
- **`Dock` calls `visit` for the open page too** (scroll to the top, back to the start): once for each short press, in every look. An app that does not want that has to look for it.
- **An app that paints its own cover behind the page must paint it with `Modifier.ground`**, or the buttons go on showing the lights. It fills the window, and a picture in it has to be a software bitmap.
- **A colour given to a shader's `layout(color)` uniform is not multiplied by its alpha.** Return `rgb * a`, or the light under a finger turns grey.
- **Android's own dialogs, sheets and pop-up menus are windows of their own**, and glass in them cannot see the app. That is why `Sheet`, `Ask` and the menus are drawn in the window.
- **A spring overshoots.** Coerce an animated radius or size to 0 or more, or Compose throws.
- **The menu's whole shape follows from one number**, how far open it is (`Goo.shape`). Keep it so: that is what lets it turn back at any moment, and what makes it the same at 30 and at 120 pictures a second.
- **Move what a finger drags in the drag callback itself**, not through `scope.launch { snapTo(...) }`: a quick swipe ends before its last moves have arrived.
- `looks.json` is a Java resource, not an asset, so that it can be read without a `Context` and in plain JVM tests.
- Everything a screen reader says comes in as a parameter, so an app's own core keeps the wording.

## Licences
`liquid/` is adapted from Backdrop's catalog app (Apache 2.0, `liquid/LICENSE`); the gooey menu's values and geometry are from liquid-glass (MIT, `liquid/LICENSE-liquid-glass`); Geist and Albert Sans are under the OFL, Lucide's icons under ISC (texts in `assets/`, so they ship in the APK).
- `PartKind.arrange` (the dock editor) keeps the dragged order only until the core describes other rows; the core owns the real order.
- The glass dock's lens takes its squash and stretch from a speed (`DampedDragAnimation`). Every path that moves it has to bring that speed back to nothing without first asking what it reads: a speed asked for on the last frame may not have begun, and then the lens stays wide and flat at rest.

## A press keeps the size (2027-01-02)
In Liquid Glass nothing that is pressed changes size: it lights up and leans after the finger. Asked for by the user. The dock is as it was: its bar and lens still swell while held.
