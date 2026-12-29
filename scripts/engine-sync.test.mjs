// node --test scripts/engine-sync.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, renameSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

test('a module that moved to another folder is followed, and the pin moves with it', () => {
  const top = mkdtempSync(join(tmpdir(), 'sync-')), engine = join(top, 'engine'), app = join(top, 'app');
  const git = (...a) => execFileSync('git', ['-C', engine, '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', ...a], { encoding: 'utf8' }).trim();
  const put = (f, s) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
  mkdirSync(engine, { recursive: true }); git('init', '-q');
  put(join(engine, 'modules/a/module.json'), '{"files":["x.txt","y.txt"],"optional":true}'); put(join(engine, 'modules/a/files/x.txt'), 'one\n'); put(join(engine, 'modules/a/files/y.txt'), 'same\n');
  git('add', '-A'); git('commit', '-qm', 'before'); const from = git('rev-parse', 'HEAD');
  mkdirSync(join(engine, 'core')); renameSync(join(engine, 'modules/a'), join(engine, 'core/a')); put(join(engine, 'core/a/files/x.txt'), 'two\n');
  put(join(engine, 'optional-modules/must/module.json'), '{"files":[],"optional":false}');
  git('add', '-A'); git('commit', '-qm', 'after');
  put(join(app, '.turboengine.json'), JSON.stringify({ engine: { ref: from }, modules: ['a'] })); put(join(app, 'x.txt'), 'one\n'); put(join(app, 'y.txt'), 'same\n');
  const out = execFileSync('node', [join(dirname(fileURLToPath(import.meta.url)), 'engine-sync.mjs'), app, '--engine', engine, '--write'], { encoding: 'utf8' });
  assert.equal(readFileSync(join(app, 'x.txt'), 'utf8'), 'two\n');
  assert.match(out, /mandatory module not pinned: must/);
  assert.doesNotMatch(out, /not an engine module|does not have the file/);
  assert.notEqual(JSON.parse(readFileSync(join(app, '.turboengine.json'), 'utf8')).engine.ref, from);
  rmSync(top, { recursive: true, force: true });
});
