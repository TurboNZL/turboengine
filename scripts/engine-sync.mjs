#!/usr/bin/env node
// Bring an app up to date with the engine modules it pins.
//   node scripts/engine-sync.mjs <path-to-app> [--engine <engine checkout>] [--to <ref>] [--write]
//
// Reads <app>/.turboengine.json ({ engine: { ref }, modules, moved }). For every file of every pinned module it compares three
// versions: BASE (the file at the pinned engine ref), THEIRS (the file at the engine's newest commit, or --to) and OURS (the
// app's copy), and decides:
//   same / engine unchanged   nothing to do (the app's own edits stay)
//   ours == base              the app never touched it: take THEIRS
//   new in the engine         listed; added only with --add-new, and only when the folder it belongs in already exists in the app
//                             (an app that renamed or moved a module's files would otherwise get duplicates)
//   all three differ          a three-way text merge (git merge-file); a clean merge is applied, a conflict is NOT: it is listed
// `syncIgnore` in .turboengine.json lists `module/file` patterns (`*` = anything) the app differs on purpose: they are skipped silently.
// Nothing is written without --write. With --write the pin moves to the new commit only when there is no conflict left (a rerun
// is harmless: files that already match THEIRS are skipped); with conflicts ENGINE_PENDING.md lists them, without any it is removed.
// The last line printed is `SYNC_RESULT {json}` for scripts. Exit code 0 = fine (whether or not anything changed), 2 = cannot run.
//
// The engine checkout needs history back to the pinned ref (a full clone, not --depth 1).
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, chmodSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && ['--engine', '--to'].includes(args[i - 1])));
const app = resolve(positional[0] ?? '.');
const engine = resolve(opt('--engine') ?? join(dirname(fileURLToPath(import.meta.url)), '..'));
const write = flag('--write');
const addNew = flag('--add-new');

const fail = (msg) => { console.error(msg); process.exit(2); };
const git = (...a) => spawnSync('git', ['-C', engine, ...a], { encoding: 'buffer', maxBuffer: 1 << 28 });
const gitText = (...a) => { const r = git(...a); return r.status === 0 ? r.stdout.toString('utf8').trim() : null; };
const blob = (ref, path) => { const r = git('show', `${ref}:${path}`); return r.status === 0 ? r.stdout : null; };

const pinFile = join(app, '.turboengine.json');
if (!existsSync(pinFile)) fail(`No .turboengine.json in ${app}`);
const pin = JSON.parse(readFileSync(pinFile, 'utf8'));
/** Where the app keeps a file: `moved` names files or whole folders. */
const place = (f) => { if (pin.moved?.[f]) return pin.moved[f]; const d = Object.keys(pin.moved ?? {}).filter((k) => f.startsWith(k + '/')).sort((a, b) => b.length - a.length)[0]; return d ? pin.moved[d] + f.slice(d.length) : f; };
const baseRef = pin.engine?.ref;
if (!baseRef) fail('.turboengine.json has no engine.ref');
const baseSha = gitText('rev-parse', '--verify', `${baseRef}^{commit}`);
if (!baseSha) fail(`The pinned engine ref ${baseRef} is not in the engine checkout (is it a shallow clone?)`);
const toSha = gitText('rev-parse', '--verify', `${opt('--to') ?? 'HEAD'}^{commit}`);
if (!toSha) fail('Cannot resolve the engine commit to sync to');
const short = (s) => s.slice(0, 7);

const result = { from: short(baseSha), to: short(toSha), updated: [], added: [], available: [], merged: [], conflicts: [], notes: [] };
// A module stands in one of these folders, and may move between them from one commit to the next: the app's pin names only the module.
const FOLDERS = ['core', 'optional-modules', 'leaving', 'modules'];
const home = (ref, name) => FOLDERS.map((f) => `${f}/${name}`).find((d) => blob(ref, `${d}/module.json`));
const tmp = mkdtempSync(join(tmpdir(), 'engine-sync-'));
const modeOf = (path) => { const t = gitText('ls-tree', toSha, '--', path) ?? ''; return t.startsWith('100755') ? 0o755 : 0o644; };

function put(path, data, mode) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
  if (mode === 0o755) chmodSync(path, 0o755);
}
const isText = (b) => !b.includes(0);
const ignores = (pin.syncIgnore ?? []).map((g) => new RegExp('^' + g.split('*').map((x) => x.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$'));
const ignored = (label) => ignores.some((r) => r.test(label));

if (baseSha !== toSha) for (const name of pin.modules ?? []) {
  const now = home(toSha, name), before = home(baseSha, name);
  if (!now) { result.notes.push(`${name}: not an engine module any more`); continue; }
  const mj = blob(toSha, `${now}/module.json`);
  const files = JSON.parse(mj.toString('utf8')).files ?? [];
  for (const f of files) {
    const enginePath = `${now}/files/${f}`;
    const theirs = blob(toSha, enginePath);
    if (!theirs) { result.notes.push(`${name}: ${f} is listed but missing in the engine`); continue; }
    const base = before ? blob(baseSha, `${before}/files/${f}`) : null;
    const ourPath = join(app, place(f));
    const ours = existsSync(ourPath) ? readFileSync(ourPath) : null;
    const label = `${name}/${f}`;
    if (ignored(label)) continue;
    if (base && theirs.equals(base)) continue;                       // the engine did not change this file
    if (ours && ours.equals(theirs)) continue;                       // already the same
    if (!ours) {
      if (!base) {
        if (addNew && existsSync(dirname(ourPath))) { result.added.push(label); if (write) put(ourPath, theirs, modeOf(enginePath)); }
        else result.available.push(label);
      }
      else result.notes.push(`${label}: changed in the engine, but this app does not have the file`);
      continue;
    }
    if (base && ours.equals(base)) { result.updated.push(label); if (write) put(ourPath, theirs, modeOf(enginePath)); continue; }
    // the app edited it AND the engine changed it: try a three-way text merge
    if (!base || !isText(ours) || !isText(theirs) || !isText(base)) { result.conflicts.push(label); continue; }
    const a = join(tmp, 'ours'), b = join(tmp, 'base'), c = join(tmp, 'theirs');
    writeFileSync(a, ours); writeFileSync(b, base); writeFileSync(c, theirs);
    const m = spawnSync('git', ['merge-file', '-p', a, b, c], { maxBuffer: 1 << 28 });
    if (m.status === 0) { result.merged.push(label); if (write) put(ourPath, m.stdout, ours.length ? undefined : 0o644); }
    else result.conflicts.push(label);
  }
}

if (baseSha !== toSha) {
  // modules the app does not pin that the engine says every app takes
  const pinned = new Set(pin.modules ?? []);
  const listing = FOLDERS.map((f) => gitText('ls-tree', '--name-only', toSha, `${f}/`) ?? '').join('\n');
  for (const p of listing.split('\n').filter(Boolean)) {
    const n = p.slice(p.indexOf('/') + 1);
    const mj = blob(toSha, `${p}/module.json`);
    if (mj && JSON.parse(mj.toString('utf8')).optional === false && !pinned.has(n)) result.notes.push(`mandatory module not pinned: ${n}`);
  }
  if (pin.themes === 'on') {
    const changed = gitText('diff', '--name-only', baseSha, toSha, '--', 'themes', ':!themes/dist', ':!themes-open');
    if (changed) result.notes.push('the themes package source changed in the engine: run `pnpm update turbothemes` (themes themselves update at runtime)');
  }
}
rmSync(tmp, { recursive: true, force: true });

const touched = result.updated.length + result.added.length + result.merged.length;
console.log(`engine-sync ${app}: ${result.from} -> ${result.to}${write ? '' : '  (dry run, nothing written)'}`);
for (const k of ['updated', 'added', 'available', 'merged', 'conflicts']) for (const f of result[k]) console.log(`  ${k.padEnd(9)} ${f}`);
for (const n of result.notes) console.log(`  note      ${n}`);
if (!touched && !result.conflicts.length) console.log('  nothing to change');

if (write) {
  const pending = join(app, 'ENGINE_PENDING.md');
  if (result.conflicts.length || result.available.length) {
    writeFileSync(pending, [
      '# Engine changes that need a decision', '',
      `The engine moved ${result.from} -> ${result.to}. The pin was not moved because of the files below.`, '',
      ...(result.conflicts.length ? ['## Edited here and changed in the engine (could not be merged by machine; the app\'s copy was left alone)', ...result.conflicts.map((f) => `- \`${f}\``), ''] : []),
      ...(result.available.length ? ['## New in the engine, not added (their folder does not exist here, or --add-new was not used)', ...result.available.map((f) => `- \`${f}\``), '', 'If this app does these differently on purpose, list them under `syncIgnore` in `.turboengine.json` (`module/file`, `*` allowed) and they stop appearing.', ''] : []),
      'See what changed: `node scripts/engine-diff.mjs . --show` from an engine checkout (or `git diff ' + result.from + ' ' + result.to + ' -- core/ optional-modules/ leaving/` in the engine). Merge by hand, then run `engine-sync.mjs --write` again.', '',
    ].join('\n'));
  } else {
    if (existsSync(pending)) rmSync(pending);
    pin.engine.ref = short(toSha);
    writeFileSync(pinFile, JSON.stringify(pin, null, 2) + '\n');
  }
}
console.log(`SYNC_RESULT ${JSON.stringify(result)}`);
