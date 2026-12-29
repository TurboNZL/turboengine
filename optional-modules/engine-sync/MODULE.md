# Engine sync

Each app pins the engine (`.turboengine.json`, `engine.ref`) and copies module files from it. Until now an app only caught up when someone opened a session on it and asked for a repin. This module does that automatically on every push to `main`.

## What runs
`scripts/engine-sync.mjs` (in the engine, not copied) compares, per module file, **base** (the file at the pinned ref), **theirs** (the engine's newest) and **ours** (the app):
- engine unchanged, or the app already equals the engine: nothing;
- the app never touched it: take the engine's version;
- both changed: a three-way text merge (`git merge-file`); a clean merge is applied, a conflict is **not**;
- new in the engine: added only with `--add-new` and only when its folder already exists in the app (an app that renamed or moved files would otherwise get duplicates); anything else is listed;
- `syncIgnore` (`module/file`, `*` allowed) lists what the app differs on purpose; skipped silently.

The pin moves to the engine commit only when nothing is left over. Otherwise `ENGINE_PENDING.md` lists the rest, the pin stays, and every later run retries (idempotent). Dry run without `--write`. `SYNC_RESULT {json}` is the last line for tools.

## The workflow (`files/.github/workflows/engine-sync.yml`)
Runs on every push to `main`: clone engine, sync, run the app's `syncCheck` (shell command in `.turboengine.json`, e.g. install + typecheck + tests), cancel the build this push started (it would build the old tree), commit with `[engine-sync]` (the workflow ignores such commits), push, dispatch `buildWorkflow` (default `build.yml`, needs `workflow_dispatch`). A failing check changes nothing and leaves a note.

## Gotchas
- A push made with the workflow token starts no other workflow, which is why the build is dispatched by hand and why `syncCheck` replaces the app's own check run for that commit. `workflow_dispatch` is the one event the token may start.
- The engine must be readable without a token (public). A private engine needs a token secret.
- The theme package (`turbothemes`) is a lockfile dependency: the script only reports when its source changed (`pnpm update turbothemes`); themes themselves update at runtime.
- Files an app adapted (renamed packages, moved paths) will show as conflicts or "new, not added" forever until listed in `syncIgnore` or added to `moved`. That is the signal to decide whether the app should follow the engine there.
- Verified against throwaway git repos (merge, update, add, pin bump). The workflow was not run on GitHub when written.
