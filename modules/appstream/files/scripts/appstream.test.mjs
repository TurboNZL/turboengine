import assert from 'node:assert/strict';
import { test } from 'node:test';
import { idOf, metainfo, pathOf } from './appstream.mjs';

const app = { package: 'turbomusic', name: 'TurboMusic', summary: 'Your music & more.', homepage: 'https://example.org', licence: 'PolyForm-Noncommercial-1.0.0', version: '2026.12.168', categories: 'AudioVideo;Audio;', date: '2026-12-28' };
test('what the software centre needs is in it', () => {
  const x = metainfo(app);
  for (const s of ['<id>io.github.turbonzl.turbomusic</id>', '<name>TurboNZL</name>', '<launchable type="desktop-id">turbomusic.desktop</launchable>', '<release version="2026.12.168" date="2026-12-28"/>', '<summary>Your music &amp; more</summary>', '<categories><category>AudioVideo</category><category>Audio</category></categories>']) assert.ok(x.includes(s), s);
});
test('one id for each package name', () => { assert.equal(idOf('turbomc-server'), 'io.github.turbonzl.turbomc_server'); assert.equal(pathOf('turbomusic'), '/usr/share/metainfo/io.github.turbonzl.turbomusic.metainfo.xml'); });
test('nothing is left out silently', () => assert.throws(() => metainfo({ ...app, homepage: '' }), /--homepage is missing/));
