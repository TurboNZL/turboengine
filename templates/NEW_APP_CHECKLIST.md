# New app checklist (the AI does the files; the user does the GitHub settings)

A new program is not set up until all of this is done. The AI must do the first block itself and then **remind the user, in plain words, of the second block** before saying the app is ready.

## First: ask for what the session needs, then check what is already done
- **Ask once, at the start, for the permissions the work needs** and say which you will NOT use. The usual pair: "may I push straight to `main`?" and "I will not create or push a separate working branch." If the harness assigns a branch, ask to push to `main` instead; the owner does not want extra branches left behind.
- **Check before reminding.** Do not tell the user to do a setting they may already have done. Read the real state first (`gh api repos/{owner}/{repo}` for the default branch and visibility, `gh api repos/{owner}/{repo}/actions/permissions` and `.../actions/permissions/workflow` for Actions and workflow write access, `gh api repos/{owner}/{repo}/contents/LICENSE` and the README, the Claude App's repository list when reachable). Then print a short status table: **already done / done by me / still needs you**, and list only the last group as things to do. A call that is refused (no permission to read a setting) means "could not check", which is listed as "please confirm", never as "not done".

## The AI creates
1. **A default `main` branch.** A new repository has no branch until something is pushed: create it with the first commit (`git checkout -b main`, commit, `git push -u origin main`) and make it the default branch. Releases and `check.yml` key off `main`. **New apps push straight to `main` (no pull requests, no `auto-pr.yml`; `prebuilt-release` in its direct-push variant); this is the owner's standing preference.** If a cloud session is restricted to a feature branch, the user must say in the session that pushing to `main` is allowed.
2. **`LICENSE`: PolyForm Noncommercial 1.0.0** (copy `templates/LICENSE`; copyright holder "TurboNZL" unless the owner says otherwise) and `"license": "PolyForm-Noncommercial-1.0.0"` in every `package.json`.
3. **`README.md`** (from `templates/README.md`): what it is, how to run it, how releases work, the license.
4. **If it runs a server: a port.** Take the next free number in `docs/PORTS.md` (never 8080), add its row, make it a setting, and read `docs/SERVER_APPS.md` to choose the hosting way (native service or Docker).
5. `CLAUDE.md`, `PROJECT_BRIEF.md` and `.turboengine.json` from the templates, and the engine modules the app needs (always `release-pipeline` without `auto-pr.yml`, `prebuilt-release` (direct-push variant), `updaters`, `appearance`, `guides-and-docs`, `logos`; plus `self-hosted-server` if it runs its own server).
6. **Cloudflare Access done properly** (apps with their own server): follow `docs/CLOUDFLARE.md`; the pairing code carries the service token id and secret and applying it saves them.
6b. **Tokens can be recovered** (apps with their own server and accounts): a per-device token on every pairing, a `new-token` server command, and a Settings card that lists and removes devices (`modules/device-pairing/MODULE.md`). Do not ship a server where a lost token means a lost account.
6c. **Two palettes of its own**: add `themes/<app>/theme.json` to the engine with a dark and a light palette (the emblem colour as `primary`, `group: "own"`, each naming the other in `pair`); see `themes/docs/AUTHORING.md`.
7. **A logo**: copy the `logos` module, set `branding/logo.json` (`name`, an `emblem`; ask the user what the app's one-word idea is and draw it, see `modules/logos/MODULE.md`), run `node scripts/gen-icons.mjs --png --sheet sheet.png` and check the sheet at 32 and 16 px.

## The user must do (the AI cannot, so it reminds them, but only for what the check above found missing)
1. **Enable GitHub Actions** for the repository: *Settings > Actions > General > Actions permissions* (allow actions; a new or forked repository may have them off).
2. **Workflow permissions:** same page, *Workflow permissions*: choose **Read and write permissions** and tick **Allow GitHub Actions to create and approve pull requests**. Without write permission `release.yml` cannot create releases. (The pull request checkbox is no longer needed: new apps have no `auto-pr.yml`.)
3. **Update the Claude connection** if Claude's GitHub access is set to *select repositories only*: add the new repository to the Claude GitHub App's repository list (GitHub > Settings > Applications > Claude > Configure, or the install page https://github.com/apps/claude/installations/select_target) and reconnect on claude.ai if asked. Until then Claude sessions cannot see, clone or push to the new repository.
4. Optional but usual: protect `main` only after the first release has worked (a protection rule can block the release job's tag/push).

If the app was created from a Claude session, say the ones still missing in the last message, not only in the docs; never repeat one the check showed is already done.
