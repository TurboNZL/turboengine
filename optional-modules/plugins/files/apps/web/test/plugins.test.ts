import { describe, expect, it } from 'vitest';
import { PLUGIN_API } from '../src/plugins/api.ts';
import { incompatibility, isOn, linksFrom, manifestProblems, parseSource, parseStore, sourceLabel, trustedSource } from '../src/plugins/pluginsPure.ts';
import { dbg, listenDebug } from '../src/plugins/debug.ts';

describe('plugin sources', () => {
  it('reads Author/Repo/Folder, @ref and GitHub tree links', () => {
    expect(parseSource('TurboNZL/some-repo/Plugins/discord')).toEqual({ owner: 'TurboNZL', repo: 'some-repo', dir: 'Plugins/discord', ref: 'main' });
    expect(parseSource('a/b@v2')).toEqual({ owner: 'a', repo: 'b', dir: '', ref: 'v2' });
    expect(parseSource('https://github.com/a/b/tree/dev/x/y')).toEqual({ owner: 'a', repo: 'b', dir: 'x/y', ref: 'dev' });
    expect(parseSource('just-one')).toBeNull();
    expect(parseSource('a/b/../c')).toBeNull();
    expect(sourceLabel(parseSource('a/b/c@v1')!)).toBe('a/b/c@v1');
  });
  it('trusts only TurboNZL', () => {
    expect(trustedSource(parseSource('turbonzl/x')!)).toBe(true);
    expect(trustedSource(parseSource('someone/x')!)).toBe(false);
  });
  it('checks manifests and the API version', () => {
    expect(manifestProblems({ id: 'discord', name: 'Discord', description: 'd', version: '1.0.0', api: PLUGIN_API })).toEqual([]);
    expect(manifestProblems({ id: 'Bad Id', name: 'x', description: 'd', version: '1', api: 1 })).toHaveLength(1);
    expect(manifestProblems({ id: 'x', name: 'x', description: 'd', version: '1', api: 1, entry: '../evil.js' })).toHaveLength(1);
    expect(manifestProblems(null)).toHaveLength(1);
    expect(incompatibility(PLUGIN_API)).toBeNull();
    expect(incompatibility(PLUGIN_API - 1)).toMatch(/older/);
    expect(incompatibility(PLUGIN_API + 1)).toMatch(/newer/);
  });
  it('keeps only usable store entries', () => {
    expect(parseStore({ plugins: [{ id: 'a', name: 'A', description: 'd', source: 'TurboNZL/x/y' }, { id: 'b' }, { id: 'c', name: 'C', description: 'd', source: 'nope' }] }).map((e) => e.id)).toEqual(['a']);
    expect(parseStore('junk')).toEqual([]);
  });
  it('switch state: saved choice wins over the default', () => {
    expect(isOn({}, 'feedback', true)).toBe(true);
    expect(isOn({ feedback: false }, 'feedback', true)).toBe(false);
    expect(isOn({}, 'x', undefined)).toBe(false);
  });
});

describe('debug breadcrumbs', () => {
  it('reach listeners only while someone listens', () => {
    const got: string[] = [];
    dbg('before');
    const off = listenDebug((k) => got.push(k));
    dbg('during', { x: 1 });
    off();
    dbg('after');
    expect(got).toEqual(['during']);
  });
  it('a failing listener does not stop the others', () => {
    const got: string[] = [];
    const a = listenDebug(() => { throw new Error('no'); });
    const b = listenDebug((k) => got.push(k));
    dbg('x'); a(); b();
    expect(got).toEqual(['x']);
  });
});

describe('song links', () => {
  const plugin = (songLinks: () => { label: string; url: string }[]) => ({ id: 'x', name: 'X', description: '', version: '1', api: PLUGIN_API, songLinks });
  it('keeps only https links and survives a plugin that fails', () => {
    const out = linksFrom([plugin(() => [{ label: 'a', url: 'https://a.test/' }, { label: 'b', url: 'javascript:alert(1)' }]), plugin(() => { throw new Error('no'); })], { title: 't', artists: [] });
    expect(out).toEqual([{ label: 'a', url: 'https://a.test/' }]);
  });
});
