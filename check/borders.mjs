#!/usr/bin/env node
// What keeps the core closed (node check/borders.mjs; every push). Ends with 1 and a list when something is wrong.
import { existsSync, lstatSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const FOLDERS = ['core', 'optional-modules', 'leaving'];
/** A new folder in core/ is a decision: add it here and to core/DECISIONS.md. */
const CORE = ['compose-kit', 'egui-kit', 'egui-paint', 'screens', 'web-kit'];
const wrong = [], seen = new Map();
// links lead to another module, which is walked as itself; what a build left behind is nobody's source
const under = (p) => (lstatSync(p).isSymbolicLink() || p.endsWith('/target') ? [] : statSync(p).isDirectory() ? readdirSync(p).flatMap((f) => under(join(p, f))) : [p]);
const names = (f) => (existsSync(join(root, f)) ? readdirSync(join(root, f)).filter((n) => statSync(join(root, f, n)).isDirectory()) : []);

if (existsSync(join(root, 'modules'))) wrong.push('modules/ is gone: a module stands in core/, optional-modules/ or leaving/');
for (const folder of FOLDERS) for (const name of names(folder)) {
  const at = join(root, folder, name), label = `${folder}/${name}`;
  if (seen.has(name)) wrong.push(`${name} stands in ${seen.get(name)} and in ${folder}`); seen.set(name, folder);
  for (const f of ['module.json', 'MODULE.md']) if (!existsSync(join(at, f))) wrong.push(`${label} has no ${f}`);
  if (!existsSync(join(at, 'module.json'))) continue;
  for (const f of JSON.parse(readFileSync(join(at, 'module.json'), 'utf8')).files ?? []) if (!existsSync(join(at, 'files', f))) wrong.push(`${label} lists ${f}, which is not there`);
}
for (const name of names('core')) if (!CORE.includes(name)) wrong.push(`core/${name}: not on the core's list (check/borders.mjs)`);
// a kit's file that its list leaves out never reaches an app that takes the module
for (const kit of ['egui-kit', 'compose-kit']) {
  const at = join(root, 'core', kit), listed = new Set(JSON.parse(readFileSync(join(at, 'module.json'), 'utf8')).files);
  const walk = (dir) => readdirSync(join(at, 'files', dir), { withFileTypes: true }).flatMap((e) => e.name === 'target' || e.name === 'build' ? [] : e.isDirectory() ? walk(join(dir, e.name)) : e.isFile() ? [join(dir, e.name)] : []);
  for (const f of walk('.')) if (!listed.has(f) && ![...listed].some((l) => f.startsWith(`${l}/`))) wrong.push(`core/${kit}: ${f} is not in module.json's files`);
}
// the egui kit carries the phone kit's data so that it can be copied into an app alone; the two are never to differ
const PHONE = 'core/compose-kit/files/apps/android/kit/src/main';
for (const [file, from] of [['looks.json', 'resources/turbonzl/kit'], ['palettes.json', 'assets'], ['Geist.ttf', 'assets'], ['AlbertSans.ttf', 'assets']]) {
  const [a, b] = [`core/egui-kit/files/native/egui-kit/assets/${file}`, `${PHONE}/${from}/${file}`].map((f) => join(root, f));
  if (!existsSync(a) || !existsSync(b) || !readFileSync(a).equals(readFileSync(b))) wrong.push(`core/egui-kit: assets/${file} is not the one in compose-kit (${from}/${file}): copy it over`);
}
// the core leans on nothing outside itself
const OUTSIDE = [/optional-modules\//, /\bleaving\//, /themes\/(dist|engine|themes)/, /from ['"]turbothemes/];
for (const f of under(join(root, 'core'))) {
  if (!/\.(kt|kts|rs|ts|mjs|js|css|toml)$/.test(f) || /\.test\.mjs$/.test(f)) continue;
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => { for (const r of OUTSIDE) if (r.test(line) && !/^\s*(\/\/|\*|\/\*|#)/.test(line) && !/FOLDERS = /.test(line)) wrong.push(`${relative(root, f)}:${i + 1} reaches out of the core: ${line.trim().slice(0, 100)}`); });
}
for (const w of wrong) console.log(`- ${w}`);
console.log(wrong.length ? `${wrong.length} wrong` : `${seen.size} modules, each in its place; the core leans on nothing outside it.`);
process.exit(wrong.length ? 1 : 0);
