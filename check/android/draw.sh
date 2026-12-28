#!/usr/bin/env bash
# Installs the check app on the emulator that is running, waits until it has drawn everything, and fetches the pictures.
set -euo pipefail
adb install -r "$1"; adb logcat -c; adb logcat -G 8M
adb shell am start -n turbonzl.check/.Main ${ONLY:+--es only "$ONLY"} ${PICTURES:+--es pictures "$PICTURES"} ${PALETTE:+--es palette "$PALETTE"}
ok=1
for _ in $(seq 700); do
  log=$(adb logcat -d -s kitcheck:I AndroidRuntime:E)
  if grep -q 'kitcheck.*: done' <<<"$log"; then ok=0; break; fi
  if grep -q 'FATAL EXCEPTION' <<<"$log"; then break; fi
  sleep 3
done
mkdir -p shots; adb pull /sdcard/Android/data/turbonzl.check/files/shots/. shots >/dev/null || true
echo "$(ls shots | wc -l) pictures"
# with the phone's own clock on it
for look in liquid expressive groove jam play wired; do for c in 0 1 2; do
  adb shell am force-stop turbonzl.check; adb logcat -c; adb shell "am start -n turbonzl.check/.Main --es hold 'more fields:$look:$c'" >/dev/null
  timeout 40 bash -c 'until adb logcat -d -s kitcheck:I | grep -q held; do sleep 1; done' || true; adb exec-out screencap -p > "shots/clock-$c.$look.png"
done; done
if [ $ok = 1 ]; then grep kitcheck <<<"$log" | tail -2; grep AndroidRuntime <<<"$log" | grep -vE 'Suppressed|androidx.compose.runtime' | head -40; fi
if [ -s shots/ignored.txt ]; then echo 'The painter ignores:'; cat shots/ignored.txt; ok=1; fi
exit $ok
