# macOS Liquid Glass (UI style)

UI style **macOS Liquid Glass** (id `liquid`, `themes/liquid/`). Pairs with the macOS / macOS Dark colour themes ("Use matching colours"). Glass variants: **Regular** (default) and **Clear**.

## What Apple describes, and where it is here

From Apple's WWDC25 session [Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/):

| Apple | Here |
|---|---|
| **Lensing**: light is bent and concentrated, not scattered like a blur | `engine/src/effects/liquidGlass.ts` builds an SVG displacement map per shape (below) and applies it from `backdrop-filter`. Rays are slightly dispersed (red/green/blue shift by 100 / 95.5 / 91 %) so edges fringe like real glass. |
| **Materialization**: elements modulate their light bending instead of fading | Menus and dialogs ease the lens in from zero (`materialize()`), together with a spring scale-in. |
| **Fluidity / morphing**: gel-like response, menus pop open from their button | Press scales to 93 % and springs back (`cubic-bezier(.34,1.56,.64,1)`); menus and dialogs grow from the point you pressed (the app (TurboMusic keeps the press position in `lib/pointer.ts` and sets each pop-up's `transform-origin`) supplies it as `transform-origin`). |
| **Touch response**: the material lights up from within, starting under the finger | A glow centred on the pointer (`--mx/--my`) whose radius and strength animate (`@property --lg-glow`) on hover and press. |
| **Adaptivity**: tint, shadow and dynamic range follow the content; large pieces are thicker | Separate dark and light recipes; the lens rim grows with the shape up to a limit; shadows are softer in light mode. Glass **recedes when the window loses focus** (`html.lg-inactive`). |
| **Specular highlights** from a light source at the top left | A 1 px rim whose brightness follows how far each edge faces a light at the top left (and, weaker, the opposite side), drawn into a per-shape image. |
| **Tinting**: use it only to emphasise primary actions | Only `.btn-accent` is tinted; everything else is neutral glass. |
| **Regular vs Clear**: Clear is permanently more transparent and needs a dimming layer | `Clear` lowers blur and fill and adds a dimming layer under the content. Never mixed with Regular. |
| **Navigation layer only**: keep glass out of the content layer, avoid glass on glass | Glass: floating sidebar, top controls, player bar, tab bar, menus, dialogs, and the buttons in those bars. Cards, tables and fields stay quiet fills. |
| Scroll edge effect, floating bars with concentric corners | Content fades under a soft blur at the top; the sidebar (30 px), player and tab bars float 12 px in from the edges; nested corners are radius minus inset. |
| Reduced Transparency / Motion | `prefers-reduced-transparency` makes the surfaces opaque; the app-wide reduced-motion rule removes the animation. |

## How the lens is made

For a rounded rectangle of width w, height h and corner radius r:

1. The outer `bezel` px (about 22 % of the short side, 8–28 px) is treated as a convex **squircle** surface, height `h(t) = (1 − (1 − t)^4)^(1/4)` with `t` = distance from the rim ÷ bezel.
2. A vertical ray meets the surface at angle θ₁ (from the slope). Snell's law with glass index **n = 1.5** gives θ₂ = asin(sin θ₁ / n). Through the glass thickness T (a base slab plus the local height), it lands `T · tan(θ₁ − θ₂)` px to the side, towards the inside of the shape.
3. That displacement per pixel is stored in a PNG (red = x, green = y, 128 = none) used as `feDisplacementMap`'s `in2`; `scale` is twice the largest displacement because 0.5 is neutral. Rays always land inside the element, which matters because `backdrop-filter` can only see what is under the element's own box.
4. The same signed-distance function gives the specular rim image.

Filters are shared by every element whose size is within 4 px of each other, and a lens is switched on only after its image has decoded (a filter whose `feImage` is not ready renders as nothing).

## Gotchas
- **A sliding indicator must not spring its position.** `cubic-bezier(.34,1.56,.64,1)` overshoots by about 10% of the travel, so on a wide dock the pill went ~100 px past the last tab. Use an ease-out for `transform` and keep the spring for `width`/`height` only.
- **An indicator that overshoots inside an `overflow-x: auto` bar makes the bar scrollable for a moment**; where scrollbars take space the bar grows and the whole dock "bounces up". Scrolling bars that hold an indicator should hide their scrollbar (`scrollbar-width: none`) and clip vertically.

## Browser support

An SVG filter inside `backdrop-filter` works only in Chromium (Chrome, Edge, **Electron**). Safari and Firefox get the same design without the refraction: frosted glass with the rim highlight, the glow and all the motion. This is detected (`supportsLens()`), nothing needs configuring.

## Sources

- Apple, [Meet Liquid Glass (WWDC25 session 219)](https://developer.apple.com/videos/play/wwdc2025/219/): the properties above and the Regular/Clear guidance.
- kube.io, "Liquid Glass in the Browser: Refraction with CSS and SVG" (Snell's-law bezel, displacement map, specular ring): the web technique this follows. I could not open the article from the build environment, so the parameters here (n = 1.5, convex squircle, ring at roughly 60°) come from secondary write-ups that follow it, such as [this PR](https://github.com/DayuanJiang/PecoFence/pull/9), and from checking the result in Chromium.

## Notes from liquidglass.onemorethink.dev (2026-12-08)
**"The kit"** in the owner's notes means this library: the liquid-glass kit by Bilal Abdullah Gürşen (github.com/bilalgursen/liquid-glass, MIT). Its React code is ported to plain TypeScript in `engine/src/effects/olt/`; TurboMusic keeps the verbatim React copies in `apps/web/src/kit/` (see its `docs/development/KIT.md`). The kit supplies the fluid popups and some controls; the dock's glass is this engine's own CSS lens.
A WebGL2 React kit (MIT), not CSS, so nothing is copied; its layout rules agree with ours and are worth keeping:
- Glass is for the controls (buttons, toolbars, tabs, sliders, menus). Panels (sidebar, inspector, timeline) are plain fills with a border. A glass card is a small content card, never a layout box.
- Clear glass over one flat colour reads as a grey pill: give it a tint (`material="tinted"` there) instead.
- Separate glass buttons are at least 8 px apart (closer than ~6 px they melt into one body); related actions go in one group.
- One height per row of controls (32, 40 or 48 px); never scale a control.
- Transport and edit actions are icons with an aria-label; choices are words.
- Its backdrop only sees colours, gradients, images, text and inline SVG, not shadows or pseudo-elements. Ours (SVG displacement over `backdrop-filter`) has the same blind spots at the edges.
- Reduced motion or no WebGL2 falls back to plain CSS, never a blank box.
Dialog bodies that hold long lists should be a denser fill than the bar chrome (see the TurboMusic Re-read credits and Spotify links dialogs).

## M3 Expressive and music apps (checked 2026-12-08)
m3.material.io has no music-player or now-playing page. Official pieces that apply: wavy progress indicator (active bar is a dot at low progress, stop indicator at the end), sliders XS-XL with a handle that changes shape while pressed and an inset icon only on tracks 40 dp or thicker (swap volume for mute at zero), connected button groups (2 dp gap, 8 dp inner corners), and the web spring-to-curve table (fast spatial `0.42,1.67,0.21,0.90` 350 ms; default spatial `0.38,1.21,0.22,1.00` 500 ms; slow spatial `0.39,1.29,0.35,0.98` 650 ms; fast effects `0.31,0.94,0.34,1.00` 150 ms; default effects `0.34,0.80,0.34,1.00` 200 ms; slow effects `0.34,0.88,0.34,1.00` 300 ms). Wear OS guidance says media players get glanceable templates. Android Auto and Pixel Now Playing already use the wavy bar and a floating toolbar (reports, not specs).

## Kit controls ported (Real glass)
Slider (`effects/glassSlider.ts`), Switch and Checkbox (`effects/glassControls.ts`): the kit's springs, optics, design units and drawing are used as written (`effects/olt/slider/`, MIT), the React/UI SDK part is replaced by a canvas over the real input. A `role="switch"` checkbox is the Switch, any other checkbox the Checkbox. Not yet: buttons, tabs, select, menus (the kit draws them with its `engine.ts` DOM-snapshot path, which was found laggy for big panels).

## Glass buttons (Real)
`effects/glassButtons.ts` ports the motion of the kit's glass button: hover swell (1.04, two springs out of phase), press grow (1.08), and the Glass-HQ drag pull (rubber band, stretch along the pull, gel swing-back). Numbers are the kit's (`effects/olt/button/physics.ts`). It moves the real `.btn` with CSS `scale`/`translate`; the kit's WebGL lens over buttons is NOT ported (it needs a page snapshot per button, the cause of the old lag). One rAF loop, only while something moves. Checked in Chromium: hover 1.04, press 1.084, pull stretches 1.08x1.12 and returns to '' at rest.

## Menu fold-back (Real)
A closing menu folds back into its trigger: the app keeps the closed menu mounted for 300 ms marked `data-leaving` (`useMenu` in TurboMusic's `Menu.tsx`, only when `data-glass="real"` and `data-ui="liquid"`), and `lg-fold` runs the opening clip-path in reverse. Apps that unmount menus at once simply get no fold-back. Checked in Chromium (clip-path shrinks over ~280 ms, then the menu is gone). The kit's gooey neck is still not ported.


### Gooey neck (not ported)
The kit's neck between a trigger and its popup is a metaball term inside its 161 KB WebGL engine, which needs the page snapshot that made the removed Water glass lag. Menus here unfold and fold back (clip-path) without a neck.
