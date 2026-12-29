# turboengine

<img src="branding/turboengine-128.png" alt="TurboEngine logo" align="right">

The shared framework for TurboNZL apps. It is a template, not a package: apps copy what they need and pin to a commit, so they all look, update and release the same way.

- `core/`: what makes the apps equal: the page descriptions and the painters that draw them. Closed: [`core/DECISIONS.md`](core/DECISIONS.md) says what gets in, `core/VERSION` which version it is, `check/borders.mjs` keeps it from leaning on anything outside.
- `optional-modules/`: pieces an app takes as it needs them.
- `leaving/`: web-only modules the web painter replaces. Repairs only, nothing new.
- Each module is a folder with `MODULE.md` (how to use it), `module.json` and `files/` (the real files). An app's `.turboengine.json` names modules, never folders.
- `themes/`: the theme engine and the default looks (the `turbothemes` package). Extra looks live in [TurboNZL/turboengine-extras](https://github.com/TurboNZL/turboengine-extras).
- `templates/`: what a new app starts from (`CLAUDE.md`, `PROJECT_BRIEF.md`, `.turboengine.json`).
- `branding/`: the TurboEngine logo.
- `scripts/engine-diff.mjs`: shows how far an app has drifted from the modules it pins.
- `CLAUDE.md`: the rules for AI sessions, including the TurboSuite rules every app follows. Read it first.

Server apps follow [`docs/SERVER_APPS.md`](docs/SERVER_APPS.md), and each one takes its own port from [`docs/PORTS.md`](docs/PORTS.md).

## Modules
| Module | Optional | What | Requires |
|---|---|---|---|
| [`android-shell`](optional-modules/android-shell/MODULE.md) | yes | A native Kotlin app hosting the web client from http://localhost, with a JS bridge, a Media3 player (notification, Android Auto), and an optional Termux-hosted server. |  |
| [`appearance`](leaving/appearance/MODULE.md) | no | How an app starts the turbothemes engine, owns its layouts, shows the picker (colour theme, UI style, layout, wallpaper) and the theme-update card. |  |
| [`appstream`](optional-modules/appstream/MODULE.md) | yes | An AppStream file in every Linux .deb, from the app's own data, so that KDE Discover lists the app as installed; with a check for the finished package. |  |
| [`backup-bundle`](optional-modules/backup-bundle/MODULE.md) | yes | One JSON file in a zip with a format name and version, refused when newer, idempotent by id, with a dry run, tag looks that only fill gaps and the pictures the data refers to. |  |
| [`cloudflare-access`](optional-modules/cloudflare-access/MODULE.md) | yes | A server behind Cloudflare Access wants two headers on every request; this makes web, desktop and Android send them, including for <audio>, <img> and event streams that cannot. |  |
| [`custom-emoji`](optional-modules/custom-emoji/MODULE.md) | yes | Import any picture (even 4k): the browser shrinks it to a 96 px PNG, the server keeps it and serves it with a year-long cache header; an emoji picker that focuses its search and manages them. |  |
| [`compose-kit`](core/compose-kit/MODULE.md) | yes | The design of the native Android apps for Jetpack Compose (package `turbonzl.kit`): the six built-in styles as data, the engine's colours, real Liquid Glass with menus that melt out of their button, sheets, dock, search bar, appearance panel. Nothing of an app in it. **Edit it here only.** |
| [`web-kit`](core/web-kit/MODULE.md) | yes | The shared painter for browser pages: draws what an app's core describes (`screens`), the twin of the Compose painter, plain TypeScript. **Edit it here only.** |
| [`date-picker`](leaving/date-picker/MODULE.md) | yes | A date field that opens a calendar drawn by the UI style (a native `<input type="date">` opens the OS's own picker, which no theme can touch). Keyboard-driven, week starts where the device says. |  |
| [`device-pairing`](optional-modules/device-pairing/MODULE.md) | yes | A code that carries server address, access token and access-service credentials to a new device (`CUR1-<base64url>`). | settings-shell |
| [`p2p-sync`](optional-modules/p2p-sync/MODULE.md) | yes | The standard device-to-device sync on the local network: ask/accept pairing, discovery, QR, sealed payload, paired-devices list (TurboViewer). | none |
| [`discord-presence`](optional-modules/discord-presence/MODULE.md) | yes | Shows the playing track in Discord through the local IPC socket; needs the app's own Discord application id. | window-frame |
| [`docker-self-host`](optional-modules/docker-self-host/MODULE.md) | yes | A web app served by its own Node server as one multi-arch Docker image plus a Node tarball, with an optional cloudflared service and the sign-in code (setup code, hashed sessions and tokens, same-site check, lockout) that is safe behind a tunnel. | release-pipeline |
| [`droid-auto-hook`](optional-modules/droid-auto-hook/MODULE.md) | yes | Lets an Android app offer voice commands to TurboDroid Auto: its sentences as data plus a small bound service that runs them, with the caller checked by package and signing certificate. | android-shell |
| [`editions`](optional-modules/editions/MODULE.md) | yes | One Electron codebase shipped as three editions (window + library server, window only, headless server) with a server module that can be installed or removed inside the app. |  |
| [`gpu-modes`](optional-modules/gpu-modes/MODULE.md) | yes | Chromium falls back to software rendering silently; this reads back what it got and tries start-up modes in turn ("Automatic"). | window-frame |
| [`guides-and-docs`](optional-modules/guides-and-docs/MODULE.md) | no | `docs/guides` = user guides bundled into Settings > Guides; `docs/development` = developer notes; `PROJECT_BRIEF.md` and `CLAUDE.md` at the root. |  |
| [`layouts`](leaving/layouts/MODULE.md) | yes | A template for switchable layouts over the theme hook classes: a floating rounded side bar (instead of the flat full-height one), icon rail, floating rail, top tabs and bottom dock. | appearance |
| [`local-cache`](optional-modules/local-cache/MODULE.md) | yes | Four caching levels (off, low, medium, high) in memory and localStorage, a prefetch with the sign-in check, "remember everything", and the Settings card. |  |
| [`logos`](optional-modules/logos/MODULE.md) | no | The TurboEngine logo (ring, record, six-bladed wheel) is shared by every app; an app lays its own emblem on a plate in the centre (TurboMusic: a red note). One `branding/logo.json` generates the SVG, one-colour icon, PNGs and Android vectors. |  |
| [`motion`](leaving/motion/MODULE.md) | yes | One animation language: arrive, swap, slide-in, pop, expand and the finish animation as CSS classes, `useArrivals`, a draggable divider, a self-sizing text box. |  |
| [`system-fonts`](optional-modules/system-fonts/MODULE.md) | yes | The fonts installed on this computer: Chromium's Local Font Access API (works in Electron with no prompt) with a well-known-names fallback. One file, never throws. | TurboCut |
| [`plugins`](optional-modules/plugins/MODULE.md) | yes | A Plugins tab in Settings: download plugins as Author/Repo/Folder (like theme packs), a featured list from the app's repository, a switch and a page per plugin; plugins get the app's React, themed components, look and debug breadcrumbs. | settings-shell |
| [`prebuilt-release`](optional-modules/prebuilt-release/MODULE.md) | yes | For apps that keep pull requests (or want build reuse): a pull request builds every app; merging publishes those same files instead of building again when the source tree and next version still match. Apps that push straight to `main` use the "Main only" form in `release-pipeline` instead; the Electron update-feed workflow lives here. | TurboCut |
| [`release-pipeline`](optional-modules/release-pipeline/MODULE.md) | no | Every merge to main becomes a release: auto-PR for pushed branches, checks, next version vYYYY.M.N, installers and APK attached, lowercase asset names. |  |
| [`search-language`](optional-modules/search-language/MODULE.md) | yes | `tag:`, `-tag:`, `excludes:`, `before:`, `after:`, `is:`, `has:` and phrases parsed on the server, and a chip search box with a Tab-walkable suggestion list. |  |
| [`screens`](core/screens/MODULE.md) | yes | Pages described once in Rust and painted by every platform: the parts, the words painters need, layouts per platform that must place or leave out every named thing, examples of every field, and a gate for the build. **Edit it here only.** |  |
| [`self-hosted-server`](optional-modules/self-hosted-server/MODULE.md) | no | An app that runs its own server must ship these together, so every TurboNZL server is reached, installed and updated the same way. Has no files; it lists what is required. | cloudflare-access, server-install-update, updaters, release-pipeline |
| [`server-install-update`](optional-modules/server-install-update/MODULE.md) | yes | How a library server gets onto a machine (one-command Linux/Pi installer, Windows tray app with a setup wizard) and how it updates itself from a button in Settings. | cloudflare-access, updaters |
| [`settings-shell`](leaving/settings-shell/MODULE.md) | yes | Wrapping tab strip, card order conventions, and a pairing code (`CUR1-<base64url>`) that carries address, token and access credentials to a new device. |  |
| [`tag-tree`](optional-modules/tag-tree/MODULE.md) | yes | Parent.Child tags: parents shown even with no notes of their own, empty tags removed, inherited colours (the bar says the parent, the glow the child). |  |
| [`termux-server`](optional-modules/termux-server/MODULE.md) | yes | An Android app that can install, start and stop its own library server inside Termux (beta; never run on a real device when written). | android-shell |
| [`updaters`](optional-modules/updaters/MODULE.md) | no | electron-updater from GitHub releases (with a .deb installer that works without a polkit agent: password prompt, then a sudo terminal, verified by dpkg; TypeScript and vanilla CommonJS versions) and a native Android updater, both through one Settings card. |  |
| [`window-frame`](optional-modules/window-frame/MODULE.md) | yes | A theme-drawn title bar (traffic lights by UI style), the preload bridge `window.<app>Desktop`, the single-instance main process, GPU modes and graphics readback. |  |

## Using it
**New app:** follow [`templates/NEW_APP_CHECKLIST.md`](templates/NEW_APP_CHECKLIST.md), copy `templates/`, then copy each module's `files/` and follow its `MODULE.md`.

**Existing app:** add `.turboengine.json`, then run `node scripts/engine-diff.mjs ../my-app --show`.

**Improving the engine:** anything another app could use comes back here as an optional module or option, never as a default that breaks an app already pinned.
