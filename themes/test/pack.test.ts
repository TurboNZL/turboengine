// @vitest-environment happy-dom
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { checkPackCss } from '../engine/src/packCss.ts';
import { isTrusted, parsePackRef } from '../engine/src/pack.ts';

const ok = (css: string, trusted = false) => checkPackCss(css, ['mine'], ['mine-dark'], trusted);

describe('the restricted CSS of an imported pack', () => {
  it('accepts rules scoped to the pack\'s own looks, media queries and prefixed keyframes', () => {
    expect(ok('[data-ui="mine"] .btn { color: red; border-radius: 9px; }\n:is(html, div)[data-ui="mine"] .card { background: url("data:image/png;base64,AAAA"); }\n@media (min-width: 600px) { [data-ui="mine"] .btn { padding: 0; } }\n@keyframes mine-fade { from { opacity: 0 } to { opacity: 1 } }\n[data-theme="mine-dark"] { --bg: 0 0% 0%; }')).toEqual([]);
  });
  it('refuses selectors outside its own looks, other people\'s looks and bare elements', () => {
    expect(ok('.btn { color: red; }')[0]).toMatch(/not scoped/);
    expect(ok('[data-ui="liquid"] .btn { color: red; }')[0]).toMatch(/not scoped/);
    expect(ok('[data-ui="mine"] .btn, body { color: red; }')[0]).toMatch(/"body"/);
  });
  it('refuses what can mislead or break the page', () => {
    for (const bad of [
      '[data-ui="mine"] body::before { content: "Sign in"; }',
      '[data-ui="mine"] .x { position: fixed; inset: 0; }',
      '[data-ui="mine"] .x { z-index: 99999; }',
      '[data-ui="mine"] .x { pointer-events: none; }',
      '[data-ui="mine"] .x { background: url(https://evil.example/a.png); }',
      '@import url("https://evil.example/x.css");',
      '@font-face { font-family: x; src: url(https://evil.example/f.woff2); }',
      '[data-ui="mine"] .x { color: \\72 ed; }',
      '[data-ui="mine"] .x { width: expression(alert(1)); }',
      '[data-ui="mine"] .x { color: red; } </style><script>',
      '[data-ui="mine"] .x { .y { color: red; } }',
      '@keyframes spin { from { opacity: 0 } }',
    ]) expect(ok(bad).length, bad).toBeGreaterThan(0);
  });
  it('lets a trusted owner use everything, as long as the CSS is well formed', () => {
    expect(ok('@font-face { font-family: x; src: url(https://cdn.example/f.woff2); }\n.btn { position: fixed; content: "x"; }', true)).toEqual([]);
    expect(ok('.btn { color: red;', true)[0]).toMatch(/balanced/);
    expect(ok('</style><script>', true)[0]).toMatch(/HTML/);
  });
});

describe('who is trusted, and what an address means', () => {
  it('trusts TurboNZL by owner, without case', () => {
    expect(isTrusted('TurboNZL/turboengine')).toBe(true);
    expect(isTrusted('turbonzl/anything')).toBe(true);
    expect(isTrusted('TurboNZL-fake/turboengine')).toBe(false);
    expect(isTrusted('someone/turboengine')).toBe(false);
  });
  it('reads the usual ways to name a repository', () => {
    expect(parsePackRef('owner/repo')).toEqual({ repo: 'owner/repo' });
    expect(parsePackRef('https://github.com/owner/repo')).toEqual({ repo: 'owner/repo' });
    expect(parsePackRef('owner/repo@dev')).toEqual({ repo: 'owner/repo', ref: 'dev' });
    expect(parsePackRef('owner/repo/themes-more/dist')).toEqual({ repo: 'owner/repo', dir: 'themes-more/dist' });
    expect(parsePackRef('https://github.com/owner/repo/tree/dev/packs/x')).toEqual({ repo: 'owner/repo', ref: 'dev', dir: 'packs/x' });
    expect(parsePackRef('nonsense')).toBeUndefined();
  });
});

describe('installing a pack', () => {
  const dist = path.resolve(import.meta.dirname, '../../themes-more/dist');
  const files: Record<string, string> = {};
  beforeEach(() => {
    localStorage.clear(); document.head.innerHTML = '';
    for (const f of ['manifest.json', 'themes.json', 'themes.css']) files[f] = fs.readFileSync(path.join(dist, f), 'utf8');
    vi.stubGlobal('fetch', async (url: string) => {
      const m = /raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/[^/]+\/(.+)\/([^/]+)$/.exec(url);
      const name = m?.[3] ?? '';
      return name in files ? { ok: true, status: 200, text: async () => files[name] } : { ok: false, status: 404, text: async () => '' };
    });
  });
  afterEach(() => vi.unstubAllGlobals());
  const launch = async () => { vi.resetModules(); const t = await import('../engine/src/index.ts'); return t.start({ appearance: { theme: 'turbomusic', ui: 'liquid' }, autoUpdate: false, fonts: 'none', source: false }); };

  it('adds our pack, trusted, without touching the defaults or the built-in looks', async () => {
    const engine = await launch();
    const t = await import('../engine/src/index.ts');
    const before = t.listStyles().length;
    const r = await engine.packs.add('TurboNZL/turboengine/themes-more/dist');
    expect(r.ok, r.message).toBe(true);
    expect(r.message).toMatch(/trusted/);
    expect(t.listStyles().length).toBeGreaterThan(before + 20);
    expect(t.listStyles().some((s) => s.id === 'win11')).toBe(true);
    expect(engine.packs.list()[0]).toMatchObject({ repo: 'TurboNZL/turboengine', trusted: true });
    expect(document.getElementById('turbothemes-packs-css')?.textContent).toMatch(/data-ui="?win11/);
    engine.apply({ theme: 'nord', ui: 'win11' });
    expect(document.documentElement.dataset.ui).toBe('win11');
    expect(t.getCatalog().config.defaults).toEqual({ theme: 'turbomusic', ui: 'liquid' });
    // it survives a restart
    const again = await launch();
    expect(again.packs.list().length).toBe(1);
    expect((await import('../engine/src/index.ts')).listStyles().some((s) => s.id === 'win11')).toBe(true);
    expect(again.packs.remove('turbonzl/TurboEngine')).toBe(true);
    expect((await import('../engine/src/index.ts')).listStyles().some((s) => s.id === 'win11')).toBe(false);
    expect(document.getElementById('turbothemes-packs-css')).toBeNull();
  });

  it('holds the same files from anyone else to the restricted CSS', async () => {
    const engine = await launch();
    const r = await engine.packs.add('someone/else/themes-more/dist');
    expect(r.ok).toBe(false);
    expect(r.message).toMatch(/CSS that imported packs may not use/);
    expect(engine.packs.list()).toEqual([]);
  });

  it('refuses a pack whose files were changed after it was built, and one that clashes with built-in ids', async () => {
    const engine = await launch();
    files['themes.css'] += '/* tampered */';
    expect((await engine.packs.add('TurboNZL/turboengine/themes-more/dist')).message).toMatch(/checksum/);
    files['themes.css'] = fs.readFileSync(path.join(dist, 'themes.css'), 'utf8');
    const builtin = (await import('virtual:builtin')).default;
    const cat = JSON.parse(files['themes.json']); cat.palettes[0].id = builtin.catalog.palettes[0].id;
    const { hashText } = await import('../engine/src/hash.ts');
    files['themes.json'] = JSON.stringify(cat);
    const man = JSON.parse(files['manifest.json']); man.hash = hashText(files['themes.json'] + '\n' + files['themes.css']); files['manifest.json'] = JSON.stringify(man);
    const r = await engine.packs.add('TurboNZL/turboengine/themes-more/dist');
    expect(r.ok).toBe(false);
    expect(r.message).toMatch(/already exist/);
  });
});
