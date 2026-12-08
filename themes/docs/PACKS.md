# Theme packs

A theme pack adds looks to an app from any public GitHub repository, without an app release. The user types `owner/repo` (or a github.com address, `owner/repo@branch`, `owner/repo/folder`); the engine downloads the pack, checks it and adds its looks to the pickers. A pack can only **add**: an id that already exists is refused, so a pack can never replace a built-in look or change the defaults.

```ts
const themes = start({ ... });
await themes.packs.add('someone/their-looks');        // reads <repo>@main /dist
await themes.packs.add('TurboNZL/turboengine-extras/themes-more/dist'); // our own pack (OFFICIAL_PACKS lists it)
themes.packs.list(); themes.packs.remove('someone/their-looks'); await themes.packs.refresh();
```

## Making a pack
A pack is a folder with `themes/<id>/theme.json` (+ `style.css`, `palette.css`) exactly like `themes/themes/` in this repository (see AUTHORING.md). Build it:

```
node scripts/build-pack.mjs path/to/pack     # writes path/to/pack/dist/{manifest.json,themes.json,themes.css}
```

Commit `dist/`. The repository must be public (the engine reads raw.githubusercontent.com).

## Trust
| | Trusted (owner in `TRUSTED_OWNERS`: TurboNZL) | Everyone else |
|---|---|---|
| Checksum, structure, no clashing ids | yes | yes |
| CSS limits below | no (well-formed only) | yes |

## The CSS subset (everyone else)
- Every rule must start with one of the pack's own scopes: `[data-ui="its-style"]`, `[data-theme="its-palette"]` (also after `:is(html, div)`, `html` or `:root`).
- Allowed at-rules: `@media`, `@supports`, `@keyframes` (the name must start with one of the pack's ids and a dash, e.g. `mine-fade`).
- Not allowed: `@import`, `@font-face`, `@namespace`, nested rules, backslash escapes, HTML, `content`, `behavior`, `pointer-events`, `position: fixed|sticky`, `z-index` outside -1..100.
- `url()` may only hold an embedded image (`data:image/png|jpeg|webp|gif|svg+xml`), so a pack cannot load anything from another site. Fonts: use the `fonts` entry of the style (`@fontsource` packages loaded by the engine), not `@font-face`.
- At most 600 KB of CSS.
The build (`build-pack.mjs`) embeds `url(./file)` images for you, which is why they pass.

The check lives in `engine/src/packCss.ts` (`checkPackCss`), and its tests are in `test/pack.test.ts`. It is a guard against a careless or hostile stylesheet, not a sandbox: a pack still restyles the whole app while it is the chosen look, so only add packs from people you trust.
