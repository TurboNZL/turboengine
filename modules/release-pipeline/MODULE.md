# Release pipeline and naming

Every merge to main becomes a release: auto-PR for pushed branches, checks, next version vYYYY.M.N, installers and APK attached, lowercase asset names.

Recommended for every app. Reference files are in `files/` (the paths are the paths in the app); source: `TurboNZL/turbomusic` at `62934e8` (workflows refreshed; they run there).

## What it does
**New apps (since 2026-11-30) omit `auto-pr.yml` and push to `main` directly**; see `CLAUDE.md` > Pull requests. Everything else here still applies.

- `auto-pr.yml`: a push of any non-main branch opens a PR (needs the repo setting *Actions > General > Allow GitHub Actions to create and approve pull requests*).
- `check.yml`: typecheck, tests, web build and the Android compile, **on pushes to main only**.
- `release.yml`: a push to main (docs-only changes ignored; "Run workflow" releases on demand) works out the next tag `vYYYY.M.N` (year, month, a counter that restarts each month), creates the release (`gh release create --target $GITHUB_SHA`, which also creates the tag), then builds and attaches the assets in parallel jobs.
- A merged PR cannot take new work: the next change goes on a fresh branch from main (the AI should restart its branch from main).

- **Optional companion for the pull-request flow: `prebuilt-release`.** PRs build everything, the merge publishes those files when the tree and version still match (otherwise it builds again), and branches never make pre-releases. Its `build.yml` replaces this `release.yml`'s build-on-merge jobs; the next-version and naming rules stay the same. Apps without pull requests do not need it: see "Main only" below.

## Main only (no pull requests; the standard for new apps)
Sessions push straight to `main`, and ONE workflow does everything (`variants/main-only/.github/workflows/build.yml`, a reference copied from TurboKeep, 2026-12-23; TurboMusic and TurboChat run the same shape). It replaces `auto-pr.yml`, `check.yml` and `release.yml`.
- `on: push: branches: [main]` (with `paths-ignore: ['**.md', 'docs/**']`) plus `workflow_dispatch`; other branches build nothing (so a compile error shows on `main`, not on a branch).
- `concurrency: { group: build-release, cancel-in-progress: false }`: a push builds once however many commits it carries; pushes arriving during a run are collapsed to the newest waiting one, so a burst never builds every commit, and two runs never pick the same version.
- Jobs: `version` (next `YYYY.M.N` from the tags; the app is stamped with it), `check` (typecheck, tests, builds) as a gate, the platform builds (`needs: [version, check]`, artifacts kept 1 day as the hand-over), `release` (`gh release create vYYYY.M.N --generate-notes` with the files attached, lowercase asset names).
- Android signing: the job decrypts the TurboSuite key from `signing/` with the repository secret `TURBOSUITE_SIGNING_PASS` and passes it to Gradle through `ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (`turbosuite`) and `ANDROID_KEY_PASSWORD`; without them it signs with the debug key and warns (see `signing/README.md`).
- No reuse script, no `release-meta`, no pull-request builds: nothing from `prebuilt-release` is needed. Do not pin `prebuilt-release` for such an app.
- If the app has an engine-sync workflow, set `buildWorkflow` to `build.yml` in `.turboengine.json` and list `release-pipeline/.github/workflows/*` in `syncIgnore` (the module's own files describe the pull-request flow).

## Holding releases back (TurboMusic, 2026-12-28)
Work often lands on `main` before the owner has agreed to a release, and a release can start without anyone pushing: the engine sync dispatches the build, and "Run workflow" is one press. A marker in a commit message covers only its own push. So the hold is a **file**: while `release-hold` is in the repository's root, nothing is published, however the run was started. Its first line says why; the run's page shows it.
- **Without the file nothing changes.** The `version` job reads it and passes on `release: yes|no`; the release job (and builds that only serve a release) run on `yes`, the tests run either way. Built into `variants/main-only`, and into `variants/direct-push` and `variants/main-only-feeds` of `prebuilt-release`.
- Just before publishing, the release job asks GitHub again whether the file is on the branch now, so a hold set during a build still counts. Only a plain "no such file" (404) goes on: an answer that cannot be read publishes nothing.
- **Taking the file away is the release**, so that push needs the owner's yes. Put it back when unapproved work follows.
- `release-hold` must **not** be in `paths-ignore`: taking it away would then start nothing.
- A run started before the hold reached the repository does not know it. Do not re-run such old runs.
- Seen on GitHub in TurboMusic: a push and a build started by the engine sync, both held, with the tests passing and nothing published. **Not seen**: a hold set during a build, taking the hold away, and the three variants here (checked as valid workflow files only).

## Before the first release (see `templates/NEW_APP_CHECKLIST.md`)
The repository needs a default `main` branch, GitHub Actions enabled, workflow permission **Read and write** with **Allow GitHub Actions to create and approve pull requests**, and (if Claude is limited to selected repositories) the repo added to the Claude connection. Remind the user of each; the pipeline fails silently or with a 403 without them.

## Jobs in `release.yml` (drop the ones the app does not ship)
| Job | Builds | Needs module |
|---|---|---|
| `release` | next tag + the GitHub release (always) | none |
| `desktop` | Electron installers: full, app (and Linux server) editions | `editions`, `window-frame` |
| `windows-server` | the tray server installer | `server-install-update` |
| `android` | signed APK | `android-shell` |
| `termux-bundle` | the server bundle the Android app installs into Termux | `termux-server` |
| `docker` / `node-bundle` | multi-arch image on ghcr.io and a Node tarball (web-only apps; replace `desktop`/`android`) | `docker-self-host` |

## Asset naming (all lowercase)
`<app>[-<edition>]-<version>-<os>-<arch>.<ext>`: `turbomusic-2026.10.31-linux-amd64.deb`, `...-windows-x64-setup.exe`, `...-android.apk`. The updaters never look at file names (electron-updater reads `latest*.yml`, Android takes the first `.apk`), so names can change without a transition period. Set names with `artifactName` in the electron-builder config.

## Gotchas
- Releases the pipeline makes are visible to updaters as soon as `gh release create` runs, while assets arrive minutes later: the updater must treat "release exists, manifest not there yet" as "still being built" (see the `updaters` module).
- electron-builder names its update manifests after the channel (`latest.yml`, `app.yml`, `server.yml`): give every edition its own `publish.channel` or they overwrite each other.
- Pre-releases count: `/releases/latest` ignores them and 404s when every release is one. Updaters list `/releases` instead.
- `pnpm install --ignore-scripts` in CI, with `--filter` for just what each job needs.
- **`pnpm/action-setup@v4` fails in under a second if the workflow passes `version:` and `package.json` also has `packageManager`** ("multiple versions of pnpm specified"). Use one: with `packageManager` set, write just `- uses: pnpm/action-setup@v4`. TurboKeep hit this on its first run.

## Files
- `.github/workflows/release.yml`
- `.github/workflows/auto-pr.yml`
- `.github/workflows/check.yml`
