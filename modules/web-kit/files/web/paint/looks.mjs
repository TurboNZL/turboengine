// Writes looks.ts: the Compose kit's own looks.json and palettes.json, unchanged, so that the two painters cannot differ in them. Run: node looks.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const kit = new URL('../../../../compose-kit/files/apps/android/kit/src/main/', import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, kit), 'utf8'));
export const looksTs = () => `// Written by looks.mjs from the Compose kit. Do not edit.\nimport type { Look, Palette } from './theme.ts';\nexport const LOOKS: Look[] = ${JSON.stringify(read('resources/turbonzl/kit/looks.json').looks)};\nexport const PALETTES: Palette[] = ${JSON.stringify(read('assets/palettes.json'))};\n`;
if (process.argv[1]?.endsWith('looks.mjs')) writeFileSync(new URL('looks.ts', import.meta.url), looksTs());
