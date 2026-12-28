#!/usr/bin/env bash
# The page to try by hand, as one file: demo.sh <out.html>. ESBUILD and EXAMPLES as in build.sh.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); root=$here/../..; kit=$root/modules/web-kit/files/web/paint; tmp=$(mktemp -d); "$here/build.sh" "$tmp"
"${ESBUILD:-esbuild}" "$here/demo.ts" --bundle --format=iife --minify --target=es2022 --outfile="$tmp/demo.js" --log-level=warning
{
  printf '<!doctype html>\n<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Web painter: try it</title>\n'
  for f in "$tmp/base.css" "$tmp/themes.css" "$kit/looks.css" "$kit/paint.css"; do printf '<style>\n'; cat "$f"; printf '</style>\n'; done
  printf '<body><script>\n'; sed 's#</script#<\\/script#g' "$tmp/engine.js"; printf '\n</script><script>var EXAMPLES='; sed 's#</#<\\/#g' "$tmp/examples.json"; printf ';</script><script>\n'; sed 's#</script#<\\/script#g' "$tmp/demo.js"; printf '</script></body></html>\n'
} > "$1"; rm -rf "$tmp"
