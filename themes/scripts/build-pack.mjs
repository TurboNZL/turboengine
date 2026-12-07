// Builds a theme pack: node scripts/build-pack.mjs <folder>   (the folder holds themes/<id>/theme.json ...; output goes to <folder>/dist)
// The result (manifest.json, themes.json, themes.css) is what `engine.packs.add("owner/repo")` downloads. See docs/PACKS.md.
import fs from 'node:fs';
import path from 'node:path';
import { buildThemes } from './lib/themes.mjs';

const dir = path.resolve(process.argv[2] ?? '.');
let b;
try { b = await buildThemes({ dir, pack: true }); } catch (e) { console.error(e.message); process.exit(1); }
const out = path.join(dir, 'dist');
try { const old = JSON.parse(fs.readFileSync(path.join(out, 'manifest.json'), 'utf8')); if (old.hash === b.manifest.hash) b.manifest.built = old.built; } catch { /* first build */ }
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'themes.json'), b.catalogText);
fs.writeFileSync(path.join(out, 'themes.css'), b.css);
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(b.manifest, null, 2) + '\n');
console.log(`pack built: ${b.catalog.palettes.length} palettes, ${b.catalog.styles.length} styles -> ${path.relative(process.cwd(), out)}`);
