#!/usr/bin/env bash
# The page to try by hand, as one file: demo.sh <out.html>. ESBUILD and EXAMPLES as in build.sh.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); root=$here/../..; kit=$root/core/web-kit/files/web/paint; tmp=$(mktemp -d); "$here/build.sh" "$tmp"
"${ESBUILD:-esbuild}" "$here/demo.ts" --bundle --format=iife --minify --target=es2022 --outfile="$tmp/demo.js" --log-level=warning
{
  printf '<!doctype html>\n<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Web painter: try it</title><meta name="claude:search" content="A page to try the parts of a web interface by hand: switches, sliders, menus, sheets and a glass dock, in six looks.">\n'
  printf '<style>body{margin:0}\n'; cat "$kit/paint.css"; for f in Kit_Geist:Geist Kit_Albert_Sans:AlbertSans Kit_Roboto:Roboto; do printf "@font-face{font-family:'%s';font-weight:100 900;src:url(data:font/ttf;base64," "$(echo "${f%:*}" | tr _ ' ')"; base64 -w0 "$kit/fonts/${f#*:}.ttf"; printf ")}\n"; done; printf '</style>\n'
  printf '<body><script>var EXAMPLES='; sed 's#</#<\\/#g' "$tmp/examples.json"; printf ';</script><script>\n'; sed 's#</script#<\\/script#g' "$tmp/demo.js"; printf '</script></body></html>\n'
} > "$1"; rm -rf "$tmp"
