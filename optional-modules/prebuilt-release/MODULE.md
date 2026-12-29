# Build on the pull request, publish the same files on merge

A pull request builds every app (APK, installers, web bundle) as soon as it is opened or updated. When it is merged, the push to `main` publishes **those same files** if nothing that matters has changed, so nobody waits for a second build of something that already exists. Every release is a normal release; branches never make pre-releases.

**Optional** (since 2026-12-23). Only for an app that keeps pull requests, or that wants the direct-push form that reuses an earlier build of the same commit. Apps that push straight to `main` use the plain "Main only" form, which now lives in `release-pipeline` (`variants/main-only`) and needs nothing from this module; only the Electron update-feed workflow (`variants/main-only-feeds`) stays here. Works with `release-pipeline` naming (`v<year>.<month>.<n>`, lowercase assets). Reference files are in `files/`; source: `TurboNZL/turbocut` (`.github/workflows/build.yml`), where it was written. The decision logic is a small tested script, the workflow only calls it.

## How it decides (`scripts/ci/reuse-build.mjs`)
A build is reused only when all four hold; any doubt, or any failed lookup, means "build again":
1. the commit on `main` belongs to a merged pull request (`GET /repos/{repo}/commits/{sha}/pulls`);
2. the PR's last commit has a successful run of `build.yml` for the `pull_request` event;
3. the git **tree hash** of the PR head equals the tree of the commit on `main` (a squash or merge commit with an up-to-date base has the same tree; a base that moved does not);
4. the version stamped into the PR build (`build-meta` artifact, `meta.json`) is still the next free version. The version is inside the binaries and in `latest*.yml`, so a build made for `2026.10.7` cannot be published as `2026.10.8`.

## Workflow shape
- `version` job: picks the next version, and on a push to `main` runs the script; output `reuse` is the run id or empty. On a PR it also uploads `build-meta`.
- Build jobs (`android`, `desktop`, `web`): `if: needs.version.outputs.reuse == ''`; check out `github.event.pull_request.head.sha` (not the merge ref, otherwise the tree never matches); upload artifacts for 30 days on PRs, 1 day otherwise.
- `release` job: never on a PR; runs when builds succeeded **or were skipped**; downloads either its own artifacts or `gh run download <reuse>`; `gh release create`.
- Concurrency: PR builds cancel older builds of the same branch; releases queue and are never cancelled mid-way.
- Permissions needed: `actions: read` (download another run's artifacts), `contents: write` on `release` only.

## Pull requests opened by a workflow (TurboMusic, 2026-10-27)
GitHub does not start workflows for events caused by the workflow token. An app whose pull requests are opened by `auto-pr.yml` (release-pipeline) therefore never gets a `pull_request` run for the first push of a branch: only later pushes (`synchronize`) build, so most merges found "no successful pull request build". TurboMusic builds on **`push` to every branch** instead (no `pull_request` trigger, so nothing builds twice), records `build-meta` on every branch push, and calls the script with `--event push`. The shape is otherwise the same; only the trigger and that argument differ. The release job is limited to `github.ref == 'refs/heads/main'`.

## Direct push (no pull requests; turbochat, 2026-11-30)
An app that pushes straight to `main` has no PR to reuse a build from. Variant: `build.yml` runs on every push to every branch and records the stamped version as artifact `release-meta` (not `build-*`, or it would be published as a release file); a push to `main` calls `reuse-build.mjs --sha $GITHUB_SHA --version <next> --current-run $GITHUB_RUN_ID`, which reuses a successful run of the **same commit** from an earlier push (for example the branch the AI worked on, pushed to `main` as `git push origin branch:main`) when its stamped version is still the next one. Same numbering, same release job, same "any doubt means build again". Reference files: `variants/direct-push/` (source: `TurboNZL/turbochat`, written for a Rust server, so the build job is `cargo`; the version and release jobs are generic). Unit tests included; not run against real GitHub when written.

## Main only (TurboMusic, 2026-12-02; now documented in `release-pipeline` > "Main only")
The cheapest direct-push form: `on: push: branches: [main]` (+ `workflow_dispatch`, `paths-ignore` for docs), `concurrency: { group: build-release, cancel-in-progress: false }`, no `release-meta`, no reuse script, `auto-pr.yml` deleted. A push builds once however many commits it carries; pushes that arrive while a build runs are collapsed to the newest waiting one (GitHub keeps one pending run per concurrency group), so a burst never builds each commit. Branches are not built at all, so a compile error shows up on `main`; take the reuse variant above when a branch must be proven before it is pushed to `main`. Reference: `TurboNZL/turbomusic` `.github/workflows/build.yml`.

## Gotchas
## Main only + update feeds (Electron apps, TurboConfig Loader, 2026-12-09)
`variants/main-only-feeds/.github/workflows/build.yml` is the main-only form (above) for a desktop-only app: `version`, a `test` gate, a `desktop` matrix (Linux, Windows, macOS), and a `release` job that publishes the installers and puts the update feeds and blockmaps on the rolling `updates` release (see `optional-modules/updaters/MODULE.md` > "Update feeds"). TurboMusic's `build.yml` is the same with more jobs (Android, server). Both ship the feeds this way; **it is the required way for every app with an Electron build**.

- Artifact retention is the limit: a PR merged after the artifacts expired (30 days) simply rebuilds.
- Docs-only PRs are skipped by `paths-ignore`, so they have no build and (correctly) publish nothing.
- The build matrix needs secrets-free builds (a fork PR gets none); keep signing keys that are public (debug keystore) or build signed releases only on `main`.
- Not run against real GitHub when written: the script is unit tested with a fake `gh`/`git` (`test/reuseBuild.test.ts`); the first merged PR is the real test. Read the "Can a pull request build be published as it is?" step log: it prints why it did or did not reuse.
