# turboengine: instructions for the AI

This repo is the main framework for TurboNZL apps, delivered as a reference and template, not a library. Keep it that way. Its concepts began in TurboMusic; the engine is now the common source and no app is privileged over another.

## TurboSuite rules (owner, 2026-12-14; every app follows these)
- **Dates:** "1 Mar 2026" wherever people read them, "2026/03/01" in the backend.
- **App versions:** `2026.M.Patch`, year and month of the build with no leading zero (`2026.3.4`, not `2026.03.4`; owner confirmed 2026-12-14), then a patch number. It is time-based on purpose: a session cannot judge what counts as a major update, and natural time can. A Kubuntu `.deb` install shows `turbomusic-2026` and drops what follows the dots, which suits it. The release pipeline writes it as `vYYYY.M.N`.
- **Plugin versions** are semantic (`1.2.0`).
- **Android app ids:** `turbonzl.{appname}.android`, signed with the TurboSuite key kept in this repository (`signing/README.md`: encrypted file, one passphrase secret per app; the owner makes it once with `scripts/make-android-key.sh`). An app that changes its id makes users reinstall and lose local data, so ask the owner before moving an existing app.
- **Commits:** sessions working on an app edit and commit locally, and push at handoff time.
- **Visual parity** is one of the engine's main goals: an app that starts with or moves to the engine uses its styling hooks (`.btn .card .bt-*`, the theme tokens), not its own look.
- **Promote to a module:** when an app builds a feature that could be app-agnostic, ask the owner whether it should become an engine module. Each module lists the apps that depend on it, and that list can be pulled from each app's `.turboengine.json`.
- **Docs flow in:** documentation of app-specific work (such as taking a module into TurboMusic) is pulled INTO the engine by workflows, so the engine never falls behind.
- **Pairing:** P2P device pairing follows TurboViewer's model; server-linked pairing follows TurboMusic's model and its popup, once each app has finished the changes the owner listed for it.
- **Fixing engine features:** when an app needs to fix a feature that belongs to the engine, the fix is made app-agnostic here, while the feature still feels part of the app.

## Native apps: build it once (owner, 2026-12-25; every app follows these)
The owner agreed to native apps so that a feature is NOT built once per platform. Nobody should have to remind a session about parity.
- **The core decides, each platform only draws.** One Rust core per app holds the data rules, the state, what is on each screen (lists, tabs, menus, settings, the order they come in), every label and formatted number, and what each action does. Compose (Android), egui (desktop) and the browser are painters: they draw what the core describes and send actions back. If a painter has a list of settings, a label or an `if` about the app's rules in it, that belongs in the core.
- **Screens are described with a small shared set of parts** (row, menu, switch, slider, card, tabs, chart ...). A feature made of existing parts is written once. A new kind of part is drawn once per platform in the shared kit, and then every screen and app can use it. Truly platform things (windows, picture in picture, the YouTube web view, media sessions, widgets) stay in the platform's code.
- **Parity is checked by the build, not by memory:** a painter that cannot draw a part the core uses fails the build. The `screens` module holds the parts, the words, the layouts and the gate (`core/screens/MODULE.md` says which checks exist; the shared painters are not built yet). **Phone, desktop and browser may lay a page out differently, but on top of one shared base:** a layout places every named thing or leaves it out with a reason, else the build fails (owner, 2026-12-27).
- **Small swappable pieces.** The core is split into small pieces with plain data in and out, and no piece reaches into another. Each has language-neutral tests: a file of inputs and expected answers that any language can run (TurboViewer's `native/core/tests/vectors.json` is the first). That way a piece can be rewritten in another language, such as Blood once it is stable, without touching the rest. Shipped cores are Rust only until the owner decides otherwise.
- **Shared native code lives in this repository** (the design kits, the plugin engine, the parts), not in an app that others copy from.
- **Existing apps move over in steps.** Working screens are not thrown away in one go; new features go into the core from now on, and an app's screens follow one at a time.
- The first try-out of this is `native/round3` on the `claude/turbo-native` branch of `TurboNZL/turboui`: one small page, one Rust core, egui and Compose painters. It has not been proven on a full app yet.

## Folders
`core/` (pages and painters; closed, see `core/DECISIONS.md`), `optional-modules/` (say "optional modules", not extras or toolbox: extras are the theme packs), `leaving/` (web-only, repairs only). A module's name never changes with its folder.

## Principles
1. **Code that works beats code that is general.** Modules are copies of files that already run in a real app (TurboMusic first). Do not rewrite them into abstractions; do not add configuration nobody has needed. Provenance goes in `module.json` (`source.repo`, `source.ref`).
2. **Apps pin, they do not track.** An app records `.turboengine.json` (`engine.ref`, the modules it uses, `moved` paths). Upgrading is a deliberate act: run `node scripts/engine-diff.mjs <app> --show`, port what is wanted, update `ref`.
3. **New capability = optional.** If an app's requirement could help others, add it as a new module or an option inside a module. Never change a default in a way that makes an already-pinned app wrong.
4. **Each module documents its gotchas.** `MODULE.md` is where lessons live (what broke, why). When an app fixes a bug in a module's file, copy the fix back here and add a line.
5. **Consistency is the point:** versions `vYYYY.M.N`, lowercase asset names, `docs/guides` (user) vs `docs/development` (internal), `CLAUDE.md` + `PROJECT_BRIEF.md` at the root, themes on by default (the `themes/` package), Settings tabs that wrap, one hook-class vocabulary (`.btn .card .bt-*`), **one logo family** (the engine mark plus the app's own emblem, `optional-modules/logos`; never hand-edit icon files, regenerate them; **favicons and anything 48 px or smaller use only the coloured centre symbol**, not the full emblem), **one motion language** (`leaving/motion`: what is new arrives, a replaced list swaps, a panel slides in, a window pops), **drop-downs drawn by the look, never a native `<select>`** (`enhanceSelects()` from `turbothemes`, or TurboKeep's `Select.tsx`; the OS draws a native list and no style can restyle it; `themes/examples/verify-looks.mjs` fails on one).

## Naming
The first app was called Music Curator and is now **TurboMusic** (`TurboNZL/turbomusic`). Since 2026-10-14 the old name is out of its code: packages `@turbomusic/*`, env vars `TURBOMUSIC_*`, bridges `TurboMusicAndroid` / `turbomusicDesktop`, package `app.turbomusic.android`, `.deb` names `turbomusic*`, and the module files here match (`source.ref` `62934e8`). What is left of the old name in TurboMusic is only shims that carry old data over (settings keys, the local database, the server's database file, the Electron settings folders) and the Android signing key's alias; the copies in the modules' `files/` already use the new names. **An app that renames itself after release** must do the same: change every identifier, and add small tested shims that adopt the old data (never rename a database file or a storage key without one), then delete them once every device has run the new version.

## Splitting modules
On 2026-10-13 `window-frame`, `android-shell` and `settings-shell` were split. An app pinned to the old module keeps working (its files are still in the engine, in the new module); add the new module name to `.turboengine.json` or `engine-diff` will no longer list those files: `gpu-modes`, `discord-presence` and `cloudflare-access` (from `window-frame`), `termux-server` and `cloudflare-access` (from `android-shell`), `device-pairing` (from `settings-shell`).

## Starting an app
Copy `templates/*`, pick modules (`release-pipeline`, `updaters`, `appearance`, `guides-and-docs`, `logos` are for everyone; the rest are optional), copy their `files/`, follow each `MODULE.md`, fill in `.turboengine.json` with the engine commit you used, and write the "Engine" section of the app's `CLAUDE.md` (the template has it).

**Always follow `templates/NEW_APP_CHECKLIST.md`.** A new program must get a default `main` branch, a PolyForm Noncommercial `LICENSE` and a `README.md`, and the AI must remind the user to enable GitHub Actions, turn on workflow write permission with "Allow GitHub Actions to create and approve pull requests", and (if Claude's GitHub access is limited to selected repositories) add the new repository to the Claude connection.

## Taking an app's improvement back
1. Diff: `node scripts/engine-diff.mjs <app> --show`.
2. Copy the improved files into `<core | optional-modules | leaving>/<m>/files/<same path>`; keep app-specific names out of anything that is meant to be generic, or leave them and say so in `MODULE.md`.
3. Update `module.json` `source.ref`, add the gotcha to `MODULE.md`, bump nothing else.
4. Commit with a message that names the app and the module.

## Pull requests
**Policy for new apps (since 2026-11-30): no pull requests. A new app does not take `auto-pr.yml`; its AI sessions commit and push straight to `main`. It takes `release-pipeline` in its **"Main only" form** (`optional-modules/release-pipeline` > "Main only": one `build.yml`, the `vYYYY.M.N` numbering, a push builds once and releases; no reuse script, so `prebuilt-release` is not needed).** This is the owner's standing preference (the PR step was friction, not protection). Apps created before this date (TurboMusic, TurboPantry, TurboKeep, TurboCut) keep their current flow until the owner moves them; do not remove their `auto-pr.yml`. This engine repo itself now pushes straight to `main` too (since 2026-12-07; its `auto-pr.yml` is gone): sessions working on an app push engine fixes directly to the engine's `main`, and `engine-sync` hands them to the apps. Turbochat is the first app on the direct-push flow.

`release-pipeline` still ships an `auto-pr.yml` for apps that keep the pull-request flow (TurboKeep, TurboPantry, TurboCut until the owner moves them). The engine itself has none.

## Keeping apps in step
The `engine-sync` module (`scripts/engine-sync.mjs` + a workflow) merges engine changes into an app on every push to its `main`: a three-way merge per module file, never touching files the app edited and the engine also changed (those go to `ENGINE_PENDING.md`). Apps that have not adopted it still depend on the session-start routine below.

Without it, nothing pushes engine changes to apps. Each app's `CLAUDE.md` (from `templates/CLAUDE.md`) tells its session to run `engine-diff` at session start and report; `engine-diff` also lists mandatory modules the app does not pin. Apps created before that line existed need telling once, or a copy of the line added to their `CLAUDE.md`. When you make a module mandatory, say so here and in `templates/`, since that is the only place new rules reach new apps.

## Cloud-session note
A session only sees repositories attached to it. When working on an app that is pinned to this repo, attach it read-only (`add_repo`) to copy from it.

## Themes (`themes/`)
The theme engine and all themes live here (package `turbothemes`; the old repository is retired). Read `themes/CLAUDE.md` before touching them. Rules that differ from the rest of the repo: this is a real **package** (apps install it, they do not copy it), `themes/dist` is committed by CI (`.github/workflows/themes-build.yml`) and downloaded by running apps, and the engine half almost never changes while themes do. Themes are the default for every app; opting out is a documented option (`leaving/appearance`), never the template's default.

**Colour palettes are generic and unnamed** (2026-12-11, owner's decision): no app has its own palette, palettes have no categories, and pickers show them as swatches with no names (`themes/docs/AUTHORING.md`, "Colours are generic and unnamed"). **The appearance picker is the full TurboMusic design** (live preview, Look tiles, Dark / Light switch, unnamed swatches, the rest folded away), and that is also the minimum: `<turbo-themes-picker>` draws exactly that, with no drop-down variant (`themes/docs/PICKER.md`). Pickers show a Light / Dark switch rather than listing every theme twice; a theme with only one mode is fine.

## Desktop updates
Every app with an Electron desktop build updates a Linux `.deb` the same way (download with electron-updater, install through pkexec, then a sudo terminal, then `systemd-run --user` under `no_new_privs`, success only when `dpkg-query` shows the new version). The rules and both implementations (TypeScript class, vanilla CommonJS in `optional-modules/updaters/variants/vanilla-electron/`) are in `optional-modules/updaters/MODULE.md`. **The update feeds (`latest*.yml`) and the `.blockmap` files never sit on the numbered releases** (since 2026-12-09, mandatory for every Electron app): they go on a rolling prerelease called `updates`, the updater uses the `generic` provider pointed at it, and blockmap requests are redirected there (`optional-modules/updaters` > "Update feeds", `optional-modules/prebuilt-release/variants/main-only-feeds/`). TurboMusic and TurboConfig Loader do it; the older apps (TurboKeep, TurboPantry, TurboCut, TurboBox...) move over when the owner moves them.

## Mandatory sets
An app that runs its own server takes `self-hosted-server`: `cloudflare-access` + `server-install-update` + `updaters` + `release-pipeline`. Every app with a desktop or Android build takes `updaters` and `release-pipeline`. A **web-only** app served by its own server takes `docker-self-host` + `release-pipeline` instead (see `self-hosted-server`).

## Prebuilt release
New apps without pull requests use the "Main only" form (see "Pull requests"). An app that keeps pull requests also takes `prebuilt-release` (optional since 2026-12-23): the pull request builds, the merge publishes those same files (the user merges within minutes, so a second build is wasted). It replaces the build-on-merge `release.yml` with `build.yml` (see its `MODULE.md`). It is no longer mandatory (new apps without pull requests use release-pipeline's "Main only" form); an already-pinned app keeps working as it is until it adopts it deliberately (principle 2). It always falls back to building, so a doubt never blocks a release.

## Renamed apps
**TurboConfig Loader** (`TurboNZL/turboconfig-loader`) was OBS Config Loader until 2026-12-09. The rename followed the rule in "Naming": every identifier changed (packages `@turboconfig-loader/*`, `.deb` `turboconfig-loader`, folders, env vars `TURBOCONFIG_*`) and each place that held old data got a tested shim that adopts it (`apps/desktop/electron/migrate.ts` for the settings folder and the presets folder, `adoptOldRefs` for git bookmarks, `adoptOldPageSettings` for the page's saved settings, old-folder fallbacks for files kept inside OBS's own folders). What it deliberately did not rename: a published protocol name (`@@obscl`) and the S3 object prefix. Its presets are still `OBS-Config-<name>` on GitHub: a data name, not the app's.

## Cloudflare
`docs/CLOUDFLARE.md` is the full Cloudflare Tunnel + Access setup (service token, the **Service Auth** policy, CORS, what each client must send, a symptom table, curl checks). Read it before touching any app that talks to a server behind Access. Two rules apps keep breaking: the policy action must be Service Auth (Allow means the portal login), and **every pairing code and every code path that applies one must carry the service token id and secret**.

## Server apps and ports
`docs/SERVER_APPS.md` is the standard for building and hosting a server app (native service the TurboMusic way, or Docker the TurboKeep way). `docs/PORTS.md` is the **port registry**: port numbers must be unique on a machine, never default to 8080 or another common port, take the next free number from 47800-47999 when creating a server app and add its row in the same commit, and make the port a setting (`<APP>_PORT`).

## Themes: six looks, ten swatches (renamed 2026-12-13)
`themes/` is the default set: six looks named as people see them, with the same ids: Liquid Glass (`liquid`, the default), Play (`play`), Jam (`jam`), Groove (`groove`), Wired (`wired`), Expressive (`expressive`), and ten colour swatches shown without text. The old ids `ytmusic`, `spotify`, `zune`, `holo` are only a shim (`legacyUi` in `themes/engine/src/device.ts`) so saved settings keep working; never write them in new code. The rule from "Naming" applies: when a look is renamed, the folder, the id, the selectors, the tests and the docs change with it.

**No app and no session may hardcode an extras pack.** Nothing in this repository, in the modules or in an app that uses turbothemes may name, bundle, auto-add, seed or "recommend" the `turboengine-extras` / `themes-more` pack: no constant, no default, no button that installs it, no example that names it, no first-run step. Extra looks are something the user installs by typing a repository into the "Extra looks" field (`engine.packs.add(userInput)`), and nothing else. If an app needs a look, it goes in `themes/themes/` here. A session that finds such a reference removes it and says so. (The extra looks, `themes-more/`, live only in `TurboNZL/turboengine-extras` since 2026-12-14 and are built there with this repo's `themes/scripts/build-pack.mjs`; this repo has no copy.)

## Not here
App domain code (a music library, a budget) belongs in the app.

## Feedback toolbar (2026-12-08)
`optional-modules/feedback-toolbar` is a small draw-and-note overlay (switch in Settings) that uploads a session to a private repo (`TurboNZL/turbofeedback`, folder per app and per session). Optional; see its `MODULE.md`.

`optional-modules/diagnostics-recipe` (from TurboViewer, 2026-12-12) pairs with it: an opt-in report whose measurements are a JSON recipe in the app's public repo, so a session can ask a device a new question without a build. Data only, never code; no page text in a report. See its `MODULE.md`.

Plugins (2026-12-14): `optional-modules/plugins` is the plugin system (Settings > Plugins: downloader, featured list, a page per plugin, `PLUGIN_API` 2). Everything app-specific (built-in plugins, where the featured list lives, the app's name and look, an embed/preview address) is in the app's own `plugins/host.ts`, which the module does not copy. Module code names no plugin and no extras repository; featured plugins are listed only in each app's `plugins/store.json`. TurboMusic dropped its built-in feedback toolbar for a downloadable plugin and no longer uses `optional-modules/feedback-toolbar` directly.

Picker (2026-12-12): the Clear/Real glass switch shows on Liquid Glass only and is honoured there (Real by default); Expressive keeps its reference version.


## Sync between devices (owner, 2026-12-15)
`p2p-sync` (from TurboViewer) is opt in, and it is the standard for P2P sync in engine apps: an app that syncs device to device takes it rather than inventing its own. `device-pairing` stays the server-linked one (TurboMusic's code).
