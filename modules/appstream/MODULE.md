# In the software centre's list

KDE Discover (and GNOME Software) list an installed app only when its package brings an AppStream file. This makes that file from what the app already says about itself. Updates stay the app's own: there is no package repository, and Discover offers none.

## Taking it
Copy `files/`, add `"appstream"` to `.turboengine.json`, and write the file while the .deb is made:
- **A package built by a script** (`dpkg-deb`), once the `.desktop` file lies in the folder `$d`:
  ```bash
  to=$d$(node scripts/appstream.mjs name --package "$n"); mkdir -p "$(dirname "$to")"
  node scripts/appstream.mjs write --package "$n" --entry "$d/usr/share/applications/$n.desktop" --homepage https://github.com/TurboNZL/... --licence PolyForm-Noncommercial-1.0.0 --version "$v" > "$to"
  ```
- **electron-builder**: write it before the build (`--from package.json --package turbomusic --name TurboMusic --summary "..." --categories "AudioVideo;Audio" --version "$v" > build/metainfo.xml`) and let the package take it: `"deb": { "fpm": ["build/metainfo.xml=/usr/share/metainfo/io.github.turbonzl.<package>.metainfo.xml"] }`. Never repack a finished .deb: `latest-linux.yml` holds its checksum.
- **After the build:** `node scripts/appstream.mjs check out/*.deb` (needs `apt-get install appstream`). It fails when the file is missing, names a `.desktop` file or icon the package has not, has another version, has an email address in it, or when `appstreamcli validate` finds an error.

The id is `io.github.turbonzl.<package>`: two builds of an app that share the package name share the entry. The developer is TurboNZL everywhere.

## Checked
`check/discover/try.sh` puts the file into a real package and opens a real Discover (Ubuntu 24.04, workflow "AppStream"). With TurboMusic's native .deb v2026.12.168: without the file "Installed - 0 items", with it TurboMusic with its icon and a Remove button. Removing it through PackageKit, which Discover uses too, took the package away with nothing left in /opt. Not tried: pressing Remove in Discover itself, the electron-builder way, and a package without a window (a server alone), which has no `.desktop` entry of an app to list.
