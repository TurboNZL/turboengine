#!/usr/bin/env node
// An app's entry in the software centre (KDE Discover, GNOME Software), as /usr/share/metainfo/<id>.metainfo.xml in its .deb.
//   appstream.mjs write --package turbomusic --name TurboMusic --summary "Your music, from your own server" --homepage https://... --licence SPDX --version 1.2.3 --categories "AudioVideo;Audio" [--desktop x.desktop] [--icon name] > file
//     What is not given comes from --entry x.desktop (its name, comment, icon and categories), then from --from package.json (name, description, homepage, license, version).
//   appstream.mjs name --package turbomusic    where the file belongs in the package
//   appstream.mjs check some.deb               the file is in there, names a .desktop file and an icon that are too, has the package's version, and appstreamcli finds nothing wrong
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** One id for each package name: two builds of an app that share the package share the entry too. */
export const idOf = (pkg) => `io.github.turbonzl.${pkg.replace(/[^a-z0-9]+/gi, '_')}`;
export const pathOf = (pkg) => `/usr/share/metainfo/${idOf(pkg)}.metainfo.xml`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function metainfo({ package: pkg, name, summary, description, homepage, licence, version, categories, date, desktop = `${pkg}.desktop`, icon = pkg }) {
  for (const [k, v] of Object.entries({ package: pkg, name, summary, homepage, licence, version, categories })) if (!v) throw new Error(`--${k} is missing`);
  const short = summary.replace(/\.$/, '');
  return `<?xml version="1.0" encoding="UTF-8"?>
<component type="desktop-application">
  <id>${idOf(pkg)}</id>
  <metadata_license>CC0-1.0</metadata_license>
  <project_license>${esc(licence)}</project_license>
  <name>${esc(name)}</name>
  <summary>${esc(short)}</summary>
  <description>
    <p>${esc(description ?? `${short}.`)}</p>
    <p>Updates come from inside the app: open its settings to look for a new version.</p>
  </description>
  <developer id="io.github.turbonzl"><name>TurboNZL</name></developer>
  <launchable type="desktop-id">${esc(desktop)}</launchable>
  <icon type="stock">${esc(icon)}</icon>
  <categories>${categories.split(';').filter(Boolean).map((c) => `<category>${esc(c)}</category>`).join('')}</categories>
  <url type="homepage">${esc(homepage)}</url>
  <pkgname>${esc(pkg)}</pkgname>
  <content_rating type="oars-1.1"/>
  <releases><release version="${esc(version)}" date="${date ?? new Date().toISOString().slice(0, 10)}"/></releases>
</component>
`;
}

export function check(deb) {
  const d = mkdtempSync(join(tmpdir(), 'appstream-')); const wrong = [];
  try {
    execFileSync('dpkg-deb', ['-x', deb, d]); const field = (f) => execFileSync('dpkg-deb', ['-f', deb, f], { encoding: 'utf8' }).trim();
    const pkg = field('Package'); const file = join(d, pathOf(pkg));
    if (!existsSync(file)) return [`${pathOf(pkg)} is not in the package`];
    const xml = readFileSync(file, 'utf8'); const has = (re) => xml.match(re)?.[1];
    const desktop = has(/<launchable type="desktop-id">([^<]+)/); const entry = join(d, 'usr/share/applications', desktop ?? '?');
    if (!existsSync(entry)) wrong.push(`it starts ${desktop}, which is not in the package`);
    else {
      const icon = readFileSync(entry, 'utf8').match(/^Icon=(.+)$/m)?.[1]; if (icon !== has(/<icon type="stock">([^<]+)/)) wrong.push(`its icon is not the one ${desktop} has (${icon})`);
      const icons = join(d, 'usr/share/icons'); if (!existsSync(icons) || !readdirSync(icons, { recursive: true }).some((f) => f.replace(/^.*\//, '').replace(/\.(svg|png)$/, '') === icon)) wrong.push(`there is no icon ${icon} in usr/share/icons`);
    }
    if (has(/<release version="([^"]+)/) !== field('Version')) wrong.push(`it says version ${has(/<release version="([^"]+)/)}, the package ${field('Version')}`);
    if (/[\w.]+@[\w.]+\.\w/.test(xml)) wrong.push('there is an email address in it');
    const v = spawnSync('appstreamcli', ['validate', '--no-net', file], { encoding: 'utf8' });
    if (v.error) wrong.push('appstreamcli is not here (apt: appstream)'); else if (v.status) wrong.push(v.stdout.trim());
  } finally { rmSync(d, { recursive: true, force: true }); }
  return wrong;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [what, ...rest] = process.argv.slice(2); const o = {}; for (let i = 0; i < rest.length; i++) if (rest[i].startsWith('--')) o[rest[i].slice(2)] = rest[++i];
  if (what === 'check') { const wrong = rest.flatMap((f) => check(f).map((w) => `${f}: ${w}`)); if (wrong.length || !rest.length) { console.error(wrong.join('\n') || 'which .deb?'); process.exit(1); } console.log('AppStream: fine'); }
  else if (what === 'name') console.log(pathOf(o.package));
  else if (what === 'write') { const e = o.entry ? readFileSync(o.entry, 'utf8') : ''; const of = (k) => { const v = e.match(new RegExp(`^${k}=(.+)$`, 'm'))?.[1]; return v && { [{ Name: 'name', Comment: 'summary', Icon: 'icon', Categories: 'categories' }[k]]: v }; };
    const p = o.from ? JSON.parse(readFileSync(o.from, 'utf8')) : {}; process.stdout.write(metainfo({ name: p.build?.productName, summary: p.description, homepage: p.homepage, licence: p.license, version: p.version, package: p.build?.deb?.packageName ?? p.name, ...(o.entry && { desktop: basename(o.entry) }), ...of('Name'), ...of('Comment'), ...of('Icon'), ...of('Categories'), ...o })); }
  else { console.error('write, name or check'); process.exit(1); }
}
