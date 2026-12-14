#!/usr/bin/env bash
# Makes the TurboSuite Android signing key ONCE, on the owner's own computer, and writes it ENCRYPTED to
# signing/turbosuite-android.jks.enc (safe to commit: useless without the passphrase). See signing/README.md.
# Needs keytool (any JDK) and openssl. The passphrase never leaves this computer except as the TURBOSUITE_SIGNING_PASS secret you set.
set -euo pipefail
cd "$(dirname "$0")/.."
out=signing/turbosuite-android.jks.enc
if [ -e "$out" ]; then echo "$out already exists. Android refuses updates signed with another key, so never replace it." >&2; exit 1; fi
command -v keytool >/dev/null || { echo "keytool not found: install a JDK (e.g. openjdk)." >&2; exit 1; }
command -v openssl >/dev/null || { echo "openssl not found." >&2; exit 1; }
read -rsp "Choose a long passphrase (it unlocks the key; at least 20 characters): " pass; echo
[ ${#pass} -ge 20 ] || { echo "Too short." >&2; exit 1; }
read -rsp "Type it again: " again; echo
[ "$pass" = "$again" ] || { echo "They differ." >&2; exit 1; }
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
PASS="$pass" keytool -genkeypair -keystore "$tmp/k.jks" -storetype PKCS12 -alias turbosuite -keyalg RSA -keysize 4096 -validity 36500 \
  -storepass:env PASS -keypass:env PASS -dname "CN=TurboNZL, O=TurboSuite" >/dev/null
PASS="$pass" openssl enc -aes-256-cbc -pbkdf2 -iter 600000 -salt -in "$tmp/k.jks" -out "$out" -pass env:PASS
echo "Wrote $out. Now:"
echo "  1. Commit and push it (git add $out)."
echo "  2. Put the passphrase in a password manager. Lose it and every app needs a reinstall."
echo "  3. For each app that should use it: gh secret set TURBOSUITE_SIGNING_PASS --repo TurboNZL/<app>   (paste the passphrase)"
