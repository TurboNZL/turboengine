#!/usr/bin/env bash
# Puts the check page into $1. Needs esbuild (ESBUILD=…) and the examples as JSON (check/examples prints them; EXAMPLES=… gives the file).
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); root=$here/../..; out=$1; mkdir -p "$out"
"${ESBUILD:-esbuild}" "$here/main.ts" --bundle --format=esm --target=es2022 --outfile="$out/main.js" --log-level=warning
cp "$here/index.html" "$root/modules/web-kit/files/web/paint/"{looks.css,paint.css} "$out/"
cp "$root/themes/dist/base.css" "$root/themes/dist/themes.css" "$out/"; cp "$root/themes/dist/engine.global.js" "$out/engine.js"
if [ -n "${EXAMPLES:-}" ]; then cp "$EXAMPLES" "$out/examples.json"; else cargo run -q --manifest-path "$root/check/examples/Cargo.toml" > "$out/examples.json"; fi
