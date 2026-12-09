import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildThemes, root } from '../scripts/lib/themes.mjs';
import { buildPalette, tokens, TOKEN_NAMES } from '../engine/src/palette.ts';
import { hex, readableOn, toHsl, toTriplet } from '../engine/src/color.ts';
import { validateCatalog } from '../engine/src/catalog.ts';
import type { Catalog } from '../engine/src/types.ts';

const HSL = /^-?\d+(\.\d+)? \d+(\.\d+)?% \d+(\.\d+)?%$/;
const built = await buildThemes({ minify: false });
const catalog = built.catalog as Catalog;

describe('the built themes', () => {
  it('is a valid catalog with unique ids', () => {
    expect(validateCatalog(catalog)).toEqual([]);
    for (const list of [catalog.palettes, catalog.styles]) expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
  });

  it('gives every palette except the own ones a full, valid set of colour tokens', () => {
    for (const spec of catalog.palettes) {
      const t = tokens(buildPalette(spec));
      if (spec.own) { expect(t, spec.id).toEqual({}); continue; }
      for (const n of TOKEN_NAMES) expect(t[n], `${spec.id}.${n}`).toMatch(HSL);
    }
  });

  it('keeps every style matching palettes that exist', () => {
    const ids = new Set(catalog.palettes.map((p) => p.id));
    for (const s of catalog.styles) for (const id of Object.values(s.matching ?? {})) expect(ids.has(id), `${s.id} -> ${id}`).toBe(true);
    expect(catalog.styles.map((x) => x.id).sort()).toEqual(['expressive', 'holo', 'liquid', 'spotify', 'ytmusic', 'zune']);
  });

  it('only scopes each style and palette CSS to itself', () => {
    // buildThemes would have thrown; the point of the test is that the build is clean
    expect(built.css.length).toBeGreaterThan(20_000);
    expect(built.manifest.hash).toMatch(/^[0-9a-z]+$/);
  });

});

describe('colours', () => {
  it('converts hex to HSL and back to a triplet', () => {
    expect(hex('#ffffff')).toEqual([0, 0, 100]);
    expect(hex('#ff0000')).toEqual([0, 100, 50]);
    expect(hex('#f00')).toEqual([0, 100, 50]);
    expect(toTriplet('#ff0000')).toBe('0 100% 50%');
    expect(toTriplet([10, 20, 30])).toBe('10 20% 30%');
    expect(toTriplet('222 47% 11%')).toBe('222 47% 11%');
    expect(toHsl('222 47% 11%')).toEqual([222, 47, 11]);
  });
  it('picks a readable text colour for an accent', () => {
    expect(readableOn('#f59e0b')).toBe('240 10% 8%');
    expect(readableOn('#1e3a8a')).toBe('0 0% 100%');
  });
});

describe('a theme author\'s mistakes are caught by the build', () => {
  // a throwaway copy of the repository's themes, with one thing broken
  const broken = async (mutate: (dir: string) => void) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'turbothemes-'));
    fs.cpSync(path.join(root, 'themes'), path.join(dir, 'themes'), { recursive: true });
    mutate(dir);
    try { await buildThemes({ minify: false, dir }); return null; } catch (e) { return (e as Error).message; } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  };

  it('refuses CSS that is not scoped to its own style', async () => {
    const msg = await broken((d) => fs.appendFileSync(path.join(d, 'themes/ytmusic/style.css'), '\n.btn { color: red; }\n'));
    expect(msg).toMatch(/ytmusic\/style\.css.*not scoped/s);
  });
  it('refuses CSS that is scoped to somebody else\'s style', async () => {
    const msg = await broken((d) => fs.appendFileSync(path.join(d, 'themes/ytmusic/style.css'), '\n[data-ui="spotify"] .btn { color: red; }\n'));
    expect(msg).toMatch(/not scoped/);
  });
  it('refuses Tailwind syntax', async () => {
    const msg = await broken((d) => fs.appendFileSync(path.join(d, 'themes/liquid/style.css'), '\n[data-ui="liquid"] p { @apply font-bold; }\n'));
    expect(msg).toMatch(/@apply is Tailwind syntax/);
  });
  it('refuses a folder whose id does not match its name', async () => {
    const msg = await broken((d) => { const f = path.join(d, 'themes/violet/theme.json'); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('"id": "violet"', '"id": "violetx"')); });
    expect(msg).toMatch(/folder is "violet"/);
  });
  it('refuses a style that names a palette that does not exist', async () => {
    const msg = await broken((d) => { const f = path.join(d, 'themes/ytmusic/theme.json'); const j = JSON.parse(fs.readFileSync(f, 'utf8')); j.style.matching = { light: 'ytmusic-night', dark: 'ytmusic-night' }; fs.writeFileSync(f, JSON.stringify(j)); });
    expect(msg).toMatch(/palette "ytmusic-night", which does not exist/);
  });
  it('refuses a duplicate palette id', async () => {
    const msg = await broken((d) => { const f = path.join(d, 'themes/cyan/theme.json'); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('"id": "cyan",\n      "label"', '"id": "violet",\n      "label"')); });
    expect(msg).toMatch(/used twice/);
  });
  it('refuses an unknown effect', async () => {
    const msg = await broken((d) => { const f = path.join(d, 'themes/liquid/theme.json'); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('"liquid-glass"', '"lasers"')); });
    expect(msg).toMatch(/unknown effect "lasers"/);
  });
  it('refuses a url(./file) that is not in the folder', async () => {
    const msg = await broken((d) => fs.appendFileSync(path.join(d, 'themes/liquid/style.css'), '\n[data-ui="liquid"] { background: url(./missing.png); }\n'));
    expect(msg).toMatch(/missing\.png/);
  });
});

describe('light / dark pairs', async () => {
  const { buildPairs } = await import('../engine/src/catalog.ts');
  const pairs = buildPairs(catalog.palettes, catalog.styles);
  const mode = new Map(catalog.palettes.map((p) => [p.id, p.mode]));

  it('are symmetric and always one light with one dark', () => {
    for (const [a, b] of pairs) { expect(pairs.get(b), `${a} <-> ${b}`).toBe(a); expect(mode.get(a)).not.toBe(mode.get(b)); }
  });
  it('take an explicit pair first, then the palettes a style lists as matching', () => {
    expect(pairs.get('purple')).toBe('purple-light');
    expect(pairs.get('coral')).toBe('coral-light');
    expect(pairs.get('lavender')).toBe('lavender-light');
  });
  it('gives every colour a light and a dark twin', () => {
    for (const id of ['violet', 'orange', 'red', 'green', 'cyan', 'neon-green', 'yellow', 'purple', 'coral', 'blue', 'lavender']) expect(pairs.has(id)).toBe(true);
    expect(pairs.get('red')).toBe('red-light');
  });
  it('is refused by the build when a pair is missing or in the same mode', async () => {
    const edit = (to: string) => (d: string) => {
      const f = path.join(d, 'themes/purple/theme.json');
      const j = JSON.parse(fs.readFileSync(f, 'utf8'));
      j.palettes[0].pair = to;
      fs.writeFileSync(f, JSON.stringify(j));
    };
    const missing = await (async () => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'turbothemes-')); fs.cpSync(path.join(root, 'themes'), path.join(dir, 'themes'), { recursive: true }); edit('nope')(dir); try { await buildThemes({ minify: false, dir }); return null; } catch (e) { return (e as Error).message; } finally { fs.rmSync(dir, { recursive: true, force: true }); } })();
    expect(missing).toMatch(/does not exist/);
    const same = await (async () => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'turbothemes-')); fs.cpSync(path.join(root, 'themes'), path.join(dir, 'themes'), { recursive: true }); edit('violet')(dir); try { await buildThemes({ minify: false, dir }); return null; } catch (e) { return (e as Error).message; } finally { fs.rmSync(dir, { recursive: true, force: true }); } })();
    expect(same).toMatch(/both dark|pairs with/);
  });
});

describe('base.css', () => {
  it('gives pressable hook classes a pointer cursor, and a disabled button a not-allowed one', async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync(new URL('../engine/base.css', import.meta.url), 'utf8');
    expect(css).toMatch(/\.btn:not\(:disabled\)[^{]*\{ cursor: pointer; \}/);
    expect(css).toMatch(/\.btn:disabled[^{]*\{ cursor: not-allowed; \}/);
  });
});
