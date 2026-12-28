#!/usr/bin/env bash
# try.sh some.deb: puts the AppStream file into a real package, installs it, and looks for it in KDE Discover. Needs root and a machine that may be thrown away.
set -euo pipefail
s=$(dirname "$0")/../../modules/appstream/files/scripts/appstream.mjs; d=$(mktemp -d); mkdir -p shots
f() { dpkg-deb -f "$1" "$2"; }
pkg=$(f "$1" Package); dpkg-deb -R "$1" "$d"; e=$(ls "$d"/usr/share/applications/*.desktop | head -1)
to=$d$(node "$s" name --package "$pkg"); mkdir -p "$(dirname "$to")"
node "$s" write --package "$pkg" --name "$(sed -n 's/^Name=//p' "$e" | head -1)" --summary "$(sed -n 's/^Comment=//p' "$e" | head -1)" --homepage "$(f "$1" Homepage)" --licence PolyForm-Noncommercial-1.0.0 --version "$(f "$1" Version)" --desktop "$(basename "$e")" --icon "$(sed -n 's/^Icon=//p' "$e")" > "$to"
cat "$to"; dpkg-deb -Zxz --root-owner-group --build "$d" with.deb >/dev/null
node "$s" check with.deb
look() { # look NAME ARGS: a picture of Discover
  xvfb-run -a -s '-screen 0 1280x900x24' bash -c 'dbus-run-session -- bash -c "plasma-discover '"$2"' >/dev/null 2>/tmp/'"$1"'.log & sleep 45; import -window root shots/'"$1"'.png; kill %1" || true'
}
apt-get install -y "$1" >/dev/null; appstreamcli refresh-cache --force >/dev/null 2>&1 || true; look without "--mode installed"
apt-get install -y --reinstall --allow-downgrades ./with.deb >/dev/null; appstreamcli refresh-cache --force >/dev/null 2>&1 || true
appstreamcli get "$(basename "$to" .metainfo.xml)"; appstreamcli search TurboNZL || true
look installed "--mode installed"; look page "--application $(basename "$to" .metainfo.xml)"
# what Uninstall asks of the system: PackageKit removes the package
pkcon -y remove "$pkg" || true; dpkg -s "$pkg" 2>/dev/null | grep Status || echo "$pkg is gone"
ls /opt /usr/share/metainfo | grep -i "$pkg" || echo "nothing left in /opt or metainfo"
