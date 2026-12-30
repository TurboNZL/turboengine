#!/usr/bin/env node
// Parity of the engine's two painters, Compose (phone) and egui (desktop and browser). A missing kind of part fails their compilers. Here:
// Words: neither says anything of its own, by the screens module's gate.
// Fields: no field of a described screen is ignored by the egui painter. In a throwaway copy every field a window or a message is made of is marked deprecated, the
// painter is compiled, and the compiler's warnings are then the list of what it reads. (The Compose painter is held to the same on an emulator, check/android Seen.kt.)
// What this does not find: a field that is read and then not drawn.
//   node check/painters.mjs
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, lstatSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { words } from '../core/screens/files/scripts/screens-gate.mjs';

/** Fields that are not the egui painter's to read, with why. */
const FINE = {
  'Key.name': 'never sent to a painter: a layout knows the key by it',
  'Section.name': 'never sent to a painter: a layout knows the section by it',
  'Join.app': 'the core sends the sentences whole (Words, line, how)',
  'Tabs.all': 'read through the list it dereferences to',
  'Window.depth': 'the direction a page slides in from; egui does not slide pages yet (egui-paint/MODULE.md)',
};
const PAINTERS = ['core/egui-kit/files/native/egui-kit/src', 'core/egui-paint/files/native/egui-paint/src', 'core/compose-kit/files/apps/android/kit/src/main/kotlin/turbonzl/kit/paint'];
/** What a painter may say by itself, with why. */
const SAYS = {
  'Read': 'the name of a desktop settings call, shown to nobody',
  'Filled': 'the end of an icon name',
  'Liquid Glass': 'the name of a look, looked up and never shown',
  'no graphics: neither a Vulkan nor an OpenGL driver was found': 'for the log, when no window can be drawn at all',
  'There is no desktop to open a window on:': 'for the log, when there is no window',
  'this browser gives no WebGL 2': 'for the log, when nothing can be drawn',
  'the painter needs a Kitchen': 'for a developer who left it out',
};
const ROOTS = ['Window', 'Say'];

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), work = mkdtempSync(join(tmpdir(), 'fields-'));
try {
  for (const [from, name] of [['screens', 'screens'], ['egui-kit', 'egui-kit'], ['egui-paint', 'egui-paint']])
    cpSync(join(root, 'core', from, 'files/native', name), join(work, name), { recursive: true, filter: (p) => !p.endsWith('/target') && !lstatSync(p).isSymbolicLink() });
  const lib = join(work, 'screens/src/lib.rs'), src = readFileSync(lib, 'utf8');

  // every struct and enum, with where its body is
  const types = {};
  for (const m of src.matchAll(/^pub (struct|enum) (\w+)[^{;\n]*\{/gm)) {
    let i = m.index + m[0].length - 1, deep = 0;
    for (; i < src.length; i++) { if (src.startsWith('//', i)) { i = src.indexOf('\n', i); continue; } if (src[i] === '{') deep++; else if (src[i] === '}' && !--deep) break; }
    types[m[2]] = { kind: m[1], from: m.index + m[0].length - 1, to: i + 1 };
  }
  const bare = (t) => src.slice(t.from, t.to).replace(/\/\/[^\n]*/g, '');
  const reached = new Set(), todo = [...ROOTS];
  while (todo.length) { const n = todo.pop(); if (reached.has(n) || !types[n]) continue; reached.add(n); for (const w of bare(types[n]).match(/\b[A-Z]\w*/g) ?? []) todo.push(w); }

  const all = [];
  let out = src;
  for (const [name, t] of Object.entries(types).filter(([n]) => reached.has(n)).sort((a, b) => b[1].from - a[1].from)) {
    // comments keep their place and lose their text, so that nothing in them passes for a field
    const body = src.slice(t.from, t.to), blank = body.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
    const found = [...blank.matchAll(/(?<=[{,]\s*(?:#\[[^\]]*\]\s*)*)(?:pub )?([a-z_]\w*)\s*:(?!:)/g)];
    let marked = body;
    for (const f of found.reverse()) {
      // a field of a variant of Part is told by the variant
      const variant = t.kind === 'enum' ? blank.slice(0, f.index).match(/\b([A-Z]\w*)\s*\{[^{}]*$/)?.[1] : null;
      const field = `${variant ? `${name}::${variant}` : name}.${f[1]}`;
      all.push(field);
      marked = marked.slice(0, f.index) + `#[deprecated = "field ${field}"] ` + marked.slice(f.index);
    }
    out = out.slice(0, t.from) + marked + out.slice(t.to);
  }
  writeFileSync(lib, out);

  const cargo = spawnSync(process.env.CARGO ?? 'cargo', ['check', '--locked', '--lib', '--message-format=json'], { cwd: join(work, 'egui-paint'), env: { ...process.env, CARGO_TARGET_DIR: join(work, 'target') }, encoding: 'utf8', maxBuffer: 1 << 28 });
  if (cargo.status !== 0) { console.error(cargo.stderr || cargo.error); console.error('The copy did not compile.'); process.exit(2); }
  const read = new Set();
  for (const line of cargo.stdout.split('\n')) {
    if (!line.startsWith('{')) continue;
    const m = JSON.parse(line);
    if (m.reason !== 'compiler-message' || !m.target.src_path.includes('/egui-paint/')) continue;
    const field = m.message.message.match(/field ([\w:]+\.\w+)$/)?.[1];
    if (field) read.add(field);
  }
  const ignored = all.filter((f) => !read.has(f) && !(f in FINE)).sort(), stale = Object.keys(FINE).filter((f) => read.has(f) || !all.includes(f));
  for (const f of ignored) console.log(`- the egui painter never reads ${f}`);
  for (const f of stale) console.log(`- ${f} is excused in check/painters.mjs, but is read or is no longer there`);
  const own = words(root, { painters: PAINTERS, says: SAYS });
  for (const w of own) console.log(`- ${w}`);
  const wrong = ignored.length + stale.length + own.length;
  console.log(wrong ? `${wrong} wrong` : `No painter has words of its own, and the egui painter reads all ${all.length - Object.keys(FINE).length} fields that are its to read.`);
  process.exitCode = wrong ? 1 : 0;
} finally {
  rmSync(work, { recursive: true, force: true });
}
