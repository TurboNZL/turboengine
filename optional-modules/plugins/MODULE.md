# plugins

Downloadable plugins for an app, the same way as theme packs: Settings has one **Plugins** tab with a downloader (`Author/Repo/Folder`, `@ref`, or a github.com `/tree/` link), a **Featured** list read from the app's own repository, and every plugin with an On/Off switch and an **Open** button to the plugin's own page (`/settings?tab=plugins&plugin=<id>`). A plugin is one ES module plus `plugin.json`; it gets the app's React, a few themed components, the app's name and look, and the app's debug breadcrumbs. Nothing is pre-installed unless the app lists it as built in.

**Requires:** `settings-shell` (`Section`, the Settings tab strip), zustand, react-router-dom (`useSearchParams`), a `cn` helper (`src/lib/cn.ts`).

## Use
1. Copy `files/` into the app (paths are from the repository root, a React web client in `apps/web`).
2. Write the app's own **`apps/web/src/plugins/host.ts`** (not part of this module, so the engine never names an app's plugins or stores):
   ```ts
   import { Section } from '../components/Section.tsx';
   import { Select } from '../components/Select.tsx';           // the app's themed select
   import type { HostApp, PluginHost, TurboPlugin } from './api.ts';
   export const BUILT_IN: TurboPlugin[] = [];                       // plugins shipped inside the app (usually none)
   export const STORE = { owner: 'TurboNZL', repo: '<app repo>', path: 'plugins/store.json' };  // the featured list
   export const SOURCE_EXAMPLE = 'Author/Repo/Folder, for example TurboNZL/some-repo/Plugins/some-plugin';
   export const APP: HostApp = {
     name: '<App name>', slug: '<app folder name>',
     appearance: () => ({ look: '…', colours: '…' }),             // the current look as readable pairs
     preview: (path, look) => ({ url: new URL(path, location.origin).toString(), notes: [] }), // see "Embed mode"
     embedded: false,
   };
   export const UI: PluginHost['ui'] = { Section, Select };
   ```
3. Add the tab: `{ id: 'plugins', label: 'Plugins' }` in Settings and `{tab === 'plugins' && <PluginsTab />}`.
4. Call `startPlugins()` once in `main.tsx` (it returns at once when `APP.embedded`).
5. Put `plugins/store.json` (`{ "plugins": [{ "id", "name", "description", "source": "Author/Repo/Folder", "author"? }] }`) in the app's repository.
6. Call `dbg(kind, data)` from `src/plugins/debug.ts` where a recorder plugin would want breadcrumbs, and mark elements worth watching with `data-debug-watch="<name>"`.

## Contract (`api.ts`, `PLUGIN_API` 2)
- `TurboPlugin { id, name, description, version, api, author?, builtIn?, defaultOn?, activate?(ctx) => cleanup, Page? }`. A plugin whose `api` differs from `PLUGIN_API` is listed with the reason and cannot be switched on, so a page written for older shared UI never shows under a look it does not fit. Bump `PLUGIN_API` whenever the contract or `host.ui` changes in a way an older plugin would break on.
- `PluginContext { id, storage.get/set (localStorage turbo.plugin.<id>.<key>), toast, navigate }`.
- The module's default export receives `PluginHost { api, React, ReactDOM, app: HostApp, debug.listen, ui: { Section, Select } }` and returns the plugin. A plugin must not bundle its own React; it uses `host.React` (point `react` imports at a shim filled from it at load time).
- **Pages that may not import a Blob URL** (a browser extension's page, any strict script CSP): `host.ts` can export `CODE_STORE` (`PluginCodeStore` in registry.ts: `active`, `keep`, `url`, `drop`). While `active()` is true, downloads are kept and loaded through it instead of localStorage. TurboViewer's extension uses it with its updater helper, which writes the plugin into the extension's own folder (`plugins/dl/<id>/`) so it loads like a packaged file (2026-12-14).
- Downloads live in localStorage (`turbo.plugins.installed`, `turbo.plugins.code.<id>`, switches in `turbo.plugins.on`, an optional read token in `turbo.plugins.token`), start switched off, and load with a Blob URL `import()`. Anything outside `TurboNZL` asks first, because a plugin runs with the app's full access on that device.

## Embed mode (app-owned, optional)
`HostApp.preview(path, look)` should return an address that draws `path` with another look **without saving it**, so a plugin can show a page in an iframe the way it looked at some point. TurboMusic does it with `?turbo-embed=1&turbo-look=&turbo-theme=&turbo-glass=&turbo-layout=&turbo-scale=`, merged into the settings in `applyAppearance` and with the start-up jobs a second copy of the app must not run (device registration, media sessions, plugins) skipped in `main.tsx` (TurboMusic's `src/plugins/embed.ts`).

## Gotchas
- A downloaded plugin cannot use the app's Tailwind utility classes (only the ones the app itself uses are generated). It should draw with the look's shared classes (`btn`, `input`, `card`) and its own small CSS reading the look's colour variables (`hsl(var(--muted))`).
- Plugin pages are never stacked into one expanding list and a plugin never gets its own Settings tab.
- Not run on real devices when written: loading a plugin inside the Android WebView and Electron (the Blob URL `import()` path), private plugin repositories with a token. Tested in jsdom with a mocked GitHub through `installPlugin` (TurboMusic, 2026-12-14).
