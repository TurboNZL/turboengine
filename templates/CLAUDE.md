# <App name>: project handoff

Read this first, then `PROJECT_BRIEF.md`. This file is the running state and decision log: update it whenever a decision or the state changes.

## Engine
This app is pinned to TurboNZL/turboengine (see `.turboengine.json`; `docs/development/ENGINE.md` says which modules and where they live). The engine is a **reference, not a dependency**: its modules are working code copied into apps. Before building something that every app would want (updates, release naming, the theme picker, window chrome, settings layout, guides), look in the engine's `core/` and `optional-modules/` first and copy from it rather than inventing a new one. If you improve a module here, say so in the session log so it can be ported back to the engine.

**Check for engine changes** at the start of a session, and before changing a release workflow: attach the engine read-only (`add_repo` `TurboNZL/turboengine`), run `node scripts/engine-diff.mjs <this app> --show`, and tell the user what is new or missing (including mandatory modules the app does not pin). If the app has the `engine-sync` module the workflow already did the safe part: read `ENGINE_PENDING.md` (files that need a decision) and resolve them; otherwise apply every update where the app's copy still equals the pinned engine version (`node scripts/engine-sync.mjs <this app> --write`, which also merges clean and bumps `engine.ref`) and report only what needs a decision. Never overwrite a file the app changed on purpose.

**Native code: build it once.** The app's Rust core decides what is on each screen; Android, desktop and browser only draw it. Read "Native apps: build it once" in the engine's `CLAUDE.md` before adding a feature or a screen.

## User preferences (how to work with them)
- Don't waste their usage. Fact-check and double-check yourself; use web search liberally.
- They write casually; reply in normal capitalised prose.
- Put effort into verifying against real runs, not only unit tests.
- Ask for permission up front for what you need (push to `main`, and not to push a separate branch); do not leave extra branches behind. Before telling the user to change a GitHub setting, check whether it is already set (see `templates/NEW_APP_CHECKLIST.md`).
- No pull requests: commit and push straight to `main` (the owner's standing preference for new apps). Commit trailers as the harness gives them.

## Decisions made (don't re-ask)
| Topic | Decision |
|---|---|

## Repo layout

## What exists and is tested

## Hard-won gotchas

## Session log
