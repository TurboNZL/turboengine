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
| `Glass.kt` | `Modifier.glass`, `bar`, `rim`, `squeeze`; `GlassStage` |
| `Goo.kt`, `Menu.kt` | menus: `menus.open = MenuSpec(spot.rect, items, ...)`. In Liquid Glass the button's own glass becomes the menu: it grows and flows into the menu's shape, what lay on it fades, nothing stays where it was, and closing is the same way back. `glassy = true` when the button is glass of its own; without it (a row's dots, a held finger) a drop swells there first. A tap where the button was closes the menu, and a phone set to show no motion gets none. `Modifier.spot(...)` remembers where a button is, `Modifier.lent(key)` hides it while the menu's glass wears its `face` |
| `Layers.kt` | `Sheet` (with a `Grown` it pulls up into a screen of its own), `Ask`; the few words the kit says itself (`Words`, `LocalWords`) |
| `Touch.kt` | what a press looks like: accent light from under the finger |
| `Bars.kt` | `wash` (the light behind the page), `Dock`, `SearchBar`, `Notice` |
| `Parts.kt` | `card`, `KButton`, `Chip`, `KField`, `Section`, `Small`, `Loading`, `Level`, `Toggle`, `Confirm`, `AddButton` |
| `Character.kt` | `Glyph`, `morph`, `Badge`, `enter`, `glassy` (glass look for controls inside a page, without blur), `IconKey`, `Segments`, `Mark`, `Choices`, `OrderPill`, `Pick`, `Along`, `Blank` |
| `Appearance.kt` | `AppearancePanel`: the engine's appearance card with its live preview |

`node scripts/gen-kit-palettes.mjs <turboengine>` writes `palettes.json` again when the engine's palettes change.

## Gotchas
- **Only what floats is real glass** (bars, menus, sheets). Glass inside the recorded page would have to look through itself: controls in a page use `glassy`.
- **Android's own dialogs, sheets and pop-up menus are windows of their own**, and glass in them cannot see the app. That is why `Sheet`, `Ask` and the menus are drawn in the window.
- **A spring overshoots.** Coerce an animated radius or size to 0 or more, or Compose throws.
- **The menu's whole shape follows from one number**, how far open it is (`Goo.shape`). Keep it so: that is what lets it turn back at any moment, and what makes it the same at 30 and at 120 pictures a second.
- **Move what a finger drags in the drag callback itself**, not through `scope.launch { snapTo(...) }`: a quick swipe ends before its last moves have arrived.
- `looks.json` is a Java resource, not an asset, so that it can be read without a `Context` and in plain JVM tests.
- Everything a screen reader says comes in as a parameter, so an app's own core keeps the wording.

## Licences
`liquid/` is adapted from Backdrop's catalog app (Apache 2.0, `liquid/LICENSE`); the gooey menu's values and geometry are from liquid-glass (MIT, `liquid/LICENSE-liquid-glass`); Geist and Albert Sans are under the OFL, Lucide's icons under ISC (texts in `assets/`, so they ship in the APK).
