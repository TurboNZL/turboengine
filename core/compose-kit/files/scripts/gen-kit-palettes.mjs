#!/usr/bin/env node
// Writes apps/android/kit/src/main/assets/palettes.json: the engine's colour palettes, worked out with its own buildPalette/tokens, for the Compose kit.
// Usage: node scripts/gen-kit-palettes.mjs /path/to/turboengine
import { writeFileSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const themes = join(resolve(process.argv[2] ?? '../turboengine'), 'themes');
const engine = await import(pathToFileURL(join(themes, 'dist/engine.js')).href);
const bundle = JSON.parse(readFileSync(join(themes, 'dist/themes.json'), 'utf8'));
const hex = (t) => { const [h, s, l] = t.split(/[\s%]+/).filter(Boolean).map(Number); const a = (s / 100) * Math.min(l / 100, 1 - l / 100); const f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return `#${f(0)}${f(8)}${f(4)}`; };
const keys = ['bg', 'surface', 'raised', 'line', 'fg', 'muted', 'accent', 'accent-fg', 'top', 'good', 'bad', 'warn'];
const out = [...bundle.palettes].sort((a, b) => (a.order ?? 99) - (b.order ?? 99)).map((spec) => {
  const p = engine.buildPalette(spec), t = engine.tokens(p);
  return { id: spec.id, label: spec.label, dark: p.dark, pair: spec.pair ?? "", ...Object.fromEntries(keys.map((k) => [k, hex(t[k])])) };
});
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), '../apps/android/kit/src/main/assets/palettes.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`${out.length} palettes`);
