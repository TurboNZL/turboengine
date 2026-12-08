# themes-more: the "More looks" theme pack

Everything that left the default set when TurboNZL's apps went down to five looks (Liquid Glass, Play, Jam, Groove, Wired) plus Material 3 Expressive and ten colour swatches: Windows 98 to 11, macOS and Aqua, GNOME, Yaru, KDE Breeze, Material 3, One UI, LG Marshmallow, the Fortnite chapters, Minecraft, Game Boy, Pip-Boy, Persona, Winamp, Genius, the video-editor looks, and the other colour palettes.

It is an ordinary **theme pack**: the same folder-per-look layout as `themes/themes/`, built by `pnpm build:pack` (in `themes/`) into `dist/` (`manifest.json`, `themes.json`, `themes.css`). Any app that uses turbothemes can add it:

```ts
await themes.packs.add('TurboNZL/turboengine-extras/themes-more/dist'); // or pick it from OFFICIAL_PACKS
```

It is a **trusted** pack (the owner is TurboNZL), so its CSS may use everything the built-in themes do. Other people's packs are held to the restricted CSS in `themes/docs/PACKS.md`. A pack can only add looks: ids that exist in the app already (the built-in five looks and ten swatches) are not repeated here, which is why `holo`, `material`, `genius` and `pipboy` hold only the half the app does not already have.

CI (`themes-build.yml`) rebuilds `dist/` on every push to `main`.
