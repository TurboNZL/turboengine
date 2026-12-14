# The TurboSuite Android signing key

TurboSuite rule (owner, 2026-12-14): every Android app is `turbonzl.{appname}.android` and is signed with **one engine key**, kept here.

- `turbosuite-android.jks.enc` is the keystore, **encrypted** (AES-256, PBKDF2 600,000 rounds). This repository is public, so only the encrypted file is ever committed. The plain keystore and its passphrase never are.
- The passphrase is the only secret. Each app repository that signs with this key has it as the Actions secret `TURBOSUITE_SIGNING_PASS`. The key alias is `turbosuite`, and the keystore and key share the passphrase.
- An app's release workflow downloads the file from `raw.githubusercontent.com/TurboNZL/turboengine/main/signing/`, decrypts it with the secret, and signs. Without the secret it falls back to the app's own `ANDROID_*` secrets, then to its debug key (TurboViewer's `.github/workflows/build.yml` is the reference).

## Making it (once, by the owner, on their own computer)
`scripts/make-android-key.sh` asks for a passphrase, makes the key and writes the encrypted file. Commit that file, keep the passphrase in a password manager, and set `TURBOSUITE_SIGNING_PASS` in each app. A session never makes this key: it would hold the passphrase.

## Rules
- **Never replace or re-make the key.** Android only installs an update signed with the same key as the installed app; a new key means every app on every phone must be uninstalled and installed again.
- Moving an app that is already installed onto this key (or to a new app id) is a one-time reinstall for its users: ask the owner first and say how its data moves (backup, sync).
- Apps on it: TurboViewer (from its 2026-12-14 rename to `turbonzl.turboviewer.android`).
