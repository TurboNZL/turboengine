#!/usr/bin/env bash
# build.sh [out dir]: the browser build, with the examples beside it. Needs Java 21 and Gradle (GRADLE=…).
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
"${GRADLE:-gradle}" -p "$here" --no-daemon -q wasmJsBrowserDistribution
if [ -n "${1:-}" ]; then mkdir -p "$1"; cp -r "$here"/build/dist/wasmJs/productionExecutable/. "$here"/build/processed/. "$1"; fi
