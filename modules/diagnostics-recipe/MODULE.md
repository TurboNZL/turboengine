# diagnostics-recipe

Updatable, opt-in diagnostics reports. What the report measures lives as data in the app's public repo (`diagnostics/recipe.json`), so the next coding session can ask a real device a new question without shipping a build. From TurboViewer (2026-12-12), where it found the cause of a Picture-in-Picture bug and where YouTube keeps channel pictures.

## Use
1. Copy `src/recipe.ts` (+ the test) into the app and put `recipe.example.json` in the repo as `diagnostics/recipe.json`.
2. Settings, in the same card as the feedback-toolbar (same repo and fine-grained token): a switch "Let me send a diagnostics report", a button **Update what the report measures** that fetches the raw recipe from the app's repo, runs `validateRecipe(json, { pages })` and stores it, and **Show exactly what would be sent** before **Send now**.
3. Where the pages render: every few seconds and after a route change, `runRecipe(recipe, kind, document, (k) => latestData[k], ENUM_OK)` and keep the latest result per kind of page.
4. The report (`<app>/<YYYY-MM-DD-HHMM>/diagnostics.md` in the feedback repo, same upload as feedback-toolbar) adds `recipeLines(kind, recipe.version, results, ENUM_OK)` for each kind of page.
5. The loop: read the newest report, change the recipe, push, ask the owner to tap Update, use the app for a minute and send a report.

## Rules
- A recipe is never code: only the measures in `MEASURES`. Unknown fields, measures and page names are dropped.
- Nothing in a report may carry page text. A string in a data shape passes only when it matches the app's `ENUM_OK` (a title in capitals looks like an enum; that is why the list is explicit). Test that the report of a page full of names contains none of them.
- Off by default; nothing is sent by itself; the token stays on the device and should reach that one repo only.

## Not verified
- Runs in TurboViewer's page scripts and settings page; this TypeScript port of the page-side runner is tested in happy-dom only.
