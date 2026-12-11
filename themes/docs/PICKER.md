# Pickers

A settings screen for the look needs the same logic in every app: list the colours and looks, preview them (in a mock page, never on the real one: see [section 2a](#2a-previewing-a-look-use-a-mock-page-not-the-real-page)), keep the choice, handle the wallpaper, look for newer themes. turbothemes ships that logic once, **headless**, and one ready-made control on top of it.

**The ready-made control is the full design, and the minimum (2026-12-11).** There is no bare drop-down picker any more: every app's appearance settings look like TurboMusic's Appearance panel, so they are the same everywhere. An app may draw the panel itself on the controller (TurboMusic does, in React, to add its Layout row), but it should match this design, not offer less.

## 1. The one-tag picker

```ts
start({ persist: true, picker: true });   // persist: remember the choice; picker: register the element
```

```html
<turbo-themes-picker></turbo-themes-picker>                        <!-- the whole panel -->
<turbo-themes-picker floating label="Look"></turbo-themes-picker>  <!-- a corner button that opens it -->
<turbo-themes-picker sections="ui,theme"></turbo-themes-picker>    <!-- only some parts: ui (Look), theme (Colours), wallpaper, updates -->
```

Without a bundler: load `engine.global.js`, call `TurboThemes.start({ persist: true, picker: true })`, put the tag in the page.

What it draws, top to bottom (side by side once the element is 44rem wide, the preview on the right and sticky):

1. **A live preview**: a small generic app (top bar, page list, tiles, a card of rows, a menu, a bar with a slider) drawn at 760 x 430 px in an iframe and scaled to fit. The iframe gets a copy of every stylesheet of the page (and follows later changes), and its `<html>` gets `data-theme`, `data-ui`, `data-mode` and `themeStyle(id)`, so the page's own look cannot mix into it. Under it, the name and description of the look it shows.
2. **Look**: one tile per look, two or three per row, a tick on the kept one; Liquid Glass and Expressive add a Clear / Real glass switch.
3. **Colours**: a Dark / Light switch (it shows only colours of that mode, and flipping it also flips the kept colour to its twin, `pair`), a "Follow my device's light or dark" button (`theme: 'system'`), and round swatches with **no names**: half background, half accent, no text and no tooltip, `aria-label` "Colour 1", "Colour 2"...
4. **Theme updates and test options**, folded in a `<details>`: the wallpaper (a themed checkbox and `.bt-range` slider) and "Check for newer themes".

Hovering or focusing a tile or swatch changes **only the preview**; a click keeps it. The choices are drawn in the system face at fixed sizes, so picking a look never moves them under the pointer. There are no drop-downs, native or themed.

It is an ordinary custom element (works in React, Vue, Svelte, plain HTML). Event `tt-change` (detail: the new appearance) fires after a change; property `.picker` is the controller below. Its classes: `.tt-panel .tt-main .tt-view .tt-about .tt-choices .tt-sec .tt-tiles .tt-tile .tt-pill .tt-follow .tt-swatches .tt-swatch .tt-more .tt-float .tt-pop`; the mock inside the iframe uses `.tt-mock` and the hook classes.

It does not include a layout choice: how an app lists its pages is the app's own business (see CONTRACT.md).

## 2. The headless controller

```ts
const picker = themes.picker();        // or createPicker(themes)
```

| | |
|---|---|
| `getState()` | `{ appearance, shown, previewing, revision }`: the kept look, what the page shows now (differs while previewing), and a number that changes when an update changed the lists. A new object after every change. |
| `subscribe(fn)` | `fn` runs after any change; returns an unsubscribe. With React: `useSyncExternalStore(picker.subscribe, picker.getState)`. |
| `themes(filter?)` | every colour in **one flat list** (colours have no categories and none belongs to an app): `[{ id, label, note, dark, pair, colors: { bg, surface, accent, text } }]`, `system` first with `dark: null` and no `colors`; `filter` is `'dark'` or `'light'`. `colors` are ready for a swatch; `pair` is the twin in the other mode. Show colours as swatches, not by name (`label` is for logs and tests). |
| `styles()` | `{ id, label, description, font, effects, isAuto }[]`, "Match this device" first. |
| `set(patch)` | changes part of the look and keeps it (`{ theme }`, `{ ui }`, `{ glass }`, `{ wallpaper, wallpaperDarkness, wallpaperCustom }`). |
| `preview(patch \| null)` | re-themes the **real page** with a look without keeping it; `null` ends it. **Do not call it on hover or focus** (section 2a). Fine for a deliberate, short "try this" with an explicit way back. |
| `matchingTheme(styleId?)` / `useMatchingTheme()` | the palette made for a style, in the variant that fits the current light or dark; apply it. |
| `device()` | what "match this device" means here (`{ name, ui, light, dark }`). |
| `wallpaper` | `hasCustom()`, `setCustom(file)`, `clearCustom()`, `getCustom()` for the user's own picture. |
| `checkForUpdates()` / `version()` / `resetThemes()` | the updater, for a "Themes" row. |
| `resetLook()` | palette and style back to "auto", wallpaper off. |

A minimal hand-made picker (hover only moves a mock page, the real page changes on click):

```ts
const picker = themes.picker();
const mock = document.querySelector<HTMLElement>('#mock');   // a wrapper that holds a small mock page, see 2a
const showInMock = (theme: string) => {
  const p = resolveTheme(theme);
  mock.dataset.theme = p.id;
  mock.dataset.mode = p.dark ? 'dark' : 'light';
  mock.dataset.ui = effectiveUi(picker.getState().appearance.ui);       // hovering a colour keeps the current style
  for (const [k, v] of Object.entries(themeStyle(theme))) k.startsWith('--') ? mock.style.setProperty(k, v) : (mock.style[k as 'colorScheme'] = v);
};
picker.themes('dark').forEach((t, i) => {
  if (!t.colors) return;
  const b = document.createElement('button');
  b.setAttribute('aria-label', `Colour ${i + 1}`);                     // no names: a swatch
  b.style.background = `linear-gradient(90deg, ${t.colors.bg} 50%, ${t.colors.accent} 50%)`;
  b.onmouseenter = () => showInMock(t.id);
  b.onmouseleave = () => showInMock(picker.getState().appearance.theme);
  b.onclick = () => picker.set({ theme: t.id });
  menu.append(b);
});
```

## 2a. Previewing a look: use a mock page, not the real page

**Making the whole page change colours or style while the pointer moves over an option is a bad idea.** Verified in Chromium with the old stock `variant="tiles"` picker (removed): hovering a tile changed `<html data-theme>` (`adwaita` to `midnight`) and restyles the entire page, including the picker itself, which then redraws under the pointer. Why it is bad:

- the page the person is trying to read and click flashes through every look as the mouse crosses the list (a styles list has 33 entries, a colour list 67);
- the picker, the pointer target and the surrounding layout change size and colour under the pointer, so tiles move away from it;
- touch has no hover, so it needs a second mechanism anyway;
- some styles load fonts, run an effect (Liquid Glass, ripple) or animate on change, so each hover costs real work and can flicker.

Use the **mock page** instead: a small, framed miniature of the app drawn with the real hook classes, coloured and shaped by the option under the pointer. It relies only on the wrapper rule in [CONTRACT.md](CONTRACT.md) (`data-theme`, `data-ui`, `data-mode` and the inline variables from `themeStyle(id)` on a wrapper element; every theme rule is scoped to its own `[data-ui]`, so the wrapper shows its own look inside a page that is set to another). The reference implementations are the stock element (`engine/src/picker-element.ts`, vanilla) and `PreviewApp` in TurboMusic's `apps/web/src/components/AppearanceCard.tsx` (React); both draw the mock in an iframe that copies the page's stylesheets.

Rules for the picker around it:

1. **Hover and focus only change what the mock shows.** The real page changes on click (`picker.set`), and nothing else.
2. **The mock stays in view** beside the choices (sticky; on a phone pinned above them), and the line under it names the look it shows and describes it. Colours are not named.
3. The mock is `pointer-events-none select-none` and `role="img"` with an `aria-label`: it is a picture, not a control.
4. Keep colour and style independent in the mock too: hovering a colour shows it with the *current* style, hovering a style shows it with the *current* colours.
5. With `fonts: 'cdn'` call `ensureFonts(styleId)` for the style the mock is about to show; with bundled fonts nothing is needed.
6. Colours stand alone: a look is not tied to a colour, so there is no "matching colours" choice to offer (`matchingTheme()` is null for the built-in looks).

### Laying out the colours: round swatches with no names

Colours are generic and unnamed. Draw each as a round swatch (2.25rem, half `bg` and half `accent` from `colors`), in a wrapping row, with no text and no tooltip: `role="radio"`, `aria-label="Colour n"`, `aria-checked`. Show only the colours of the mode the Dark / Light switch is on. **No categories, no headings, no app's own colours**: the engine has neither (2026-12-11).

## 3. Keeping the choice

- `persist: true` makes the engine keep the look in `localStorage` (`<prefix>.appearance`) and apply it before the first paint at the next start. Nothing else to do.
- An app that has its own settings (sync, an account) leaves `persist` off, stores the look itself and calls `themes.apply(settings)` at start and on every change; pickers built on `picker.set()` still work, because `themes.onAppearance(fn)` tells the app about every change so it can save it:

```ts
themes.onAppearance((a) => saveSettings({ theme: a.theme, ui: a.ui, glass: a.glass, wallpaper: a.wallpaper }));
```

## 5. No drop-downs at all (2026-12-11)
`<turbo-themes-picker>` once built plain `<select>` elements, then themed ones (`enhanceSelects()`, `engine/src/select.ts`). The full design has none: looks are tiles, colours are swatches, light or dark is a switch. If you draw your own picker on the headless controller and need a drop-down for something else, use `enhanceSelects()`, never a native list.
