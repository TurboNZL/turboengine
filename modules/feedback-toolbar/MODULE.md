# feedback-toolbar

Draw on the running app, drop numbered pins with a note, and send the session to a private repo that the next coding session reads.

## Use
1. Copy `src/feedback.ts` and `src/feedbackPure.ts` (+ the test) into the app. Add a Settings card with a switch ("Feedback toolbar"), the repository (default `TurboNZL/turbofeedback`) and a **fine-grained GitHub token** with Contents: read and write on that one repository.
2. `const fb = createFeedback({ app: 'TurboMusic', settings: () => ({ enabled, repo, token }), capture: (el) => toPng(el) })` (`html-to-image`'s `toPng`; without `capture` the upload has notes and marks only). Call `fb.refresh()` when the setting changes and `fb.pageChanged()` after a route change (pins belong to a page).
3. Layout in the repo: `<app>/<YYYY-MM-DD-HHMM>/notes.md`, `annotations.json`, one `<page>.png` per annotated page (marks drawn in). The coding session reads the newest folder, acts, then moves it to `<app>/done/` (see the `turbofeedback` README).

## Gotchas / not verified
- Pen strokes and pins use viewport coordinates, so they line up with the page as it was when drawn; scrolling after drawing moves the page under them. Draw, then send.
- The token lives on the device. Never use a token that can touch other repositories.
- GitHub's contents API takes one file per request; a long session is many requests. Not run against real GitHub from the sandbox; the pure part (folder names, notes, upload plan) is tested.
- Drafts survive reloads (localStorage). A failed send keeps the draft.
