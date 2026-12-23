# droid-auto-hook: voice commands for TurboDroid Auto

Optional. TurboDroid Auto (`TurboNZL/turbodroid-auto`, a TurboSuite fork of Dicio under GPL-3.0-or-later) listens, matches sentences locally and fast, and hands the result to the app that owns the command. An app only provides **data** (its sentences) and a **small service** that runs a command, so no GPL code is copied into a PolyForm app and no PolyForm code into the fork. The contract is `docs/turbosuite-hooks.md` in the fork (draft v0): action `turbonzl.droidauto.HOOK`, a bound Messenger, `what = 1` DESCRIBE, `what = 2` INVOKE, JSON in the Bundle's `json` string.

Source: `TurboNZL/turbokeep` (branch `claude/droid-auto-hook`), the first app to take it. Both files are copies that run there.

## Taking it
1. Copy both files, change the package line to the app's, and replace `KeepHooks.kt` with the app's own subclass of `DroidAutoHookService` (`describe()` lists the commands, `invoke()` runs one; it runs on a background thread, so blocking calls are fine).
2. Manifest: `<service android:name=".YourHooks" android:exported="true"><intent-filter><action android:name="turbonzl.droidauto.HOOK" /></intent-filter></service>`.
3. Add the app's package name to `TRUSTED_PACKAGES` in TurboDroid Auto's `HookRegistry` (until the app is signed with the TurboSuite key, then it matches by signature alone).

## Gotchas
- **No signature permission.** Android only grants one between apps with the same key, and the TurboSuite apps are not all on the TurboSuite key yet (TurboKeep and TurboMusic have their own). So the service checks the caller itself on every message: the package `turbonzl.turbodroidauto.android` and the SHA-256 of its signing certificate (`Message.sendingUid`). Never skip this: the service is exported.
- Sentences use Dicio's syntax: `.name.` free-text capture, `(a|b)` alternatives, `?` after a word or group makes it optional. TurboDroid Auto turns them into regular expressions at runtime (`SentencePattern`), so only that subset works.
- TurboDroid Auto waits 5 seconds for an answer. Reply fast and keep `speech` to one or two short sentences.
- Reading the TurboSuite certificate from a released APK: `apksigner verify --print-certs`; the value is also printed by the TurboDroid Auto build log.
