import { beforeAll, describe, expect, it } from 'vitest';
import builtin from 'virtual:builtin';
import { setCatalog } from '../engine/src/catalog.ts';
import { detectLook } from '../engine/src/device.ts';

const ua = {
  win: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36',
  mac: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15',
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
  samsung: 'Mozilla/5.0 (Linux; Android 15; SM-S938B) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36',
  pixel: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36',
  linux: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36',
  cros: 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 Chrome/130 Safari/537.36',
};

beforeAll(() => setCatalog(builtin.catalog));

describe('the look that matches a device', () => {
  it('gives every device the Liquid Glass default (the catalog has no per-device rules any more)', () => {
    for (const [u, platform] of [[ua.win, 'Win32'], [ua.mac, 'MacIntel'], [ua.iphone, 'iPhone'], [ua.samsung, 'Linux armv81'], [ua.linux, 'Linux x86_64'], [ua.cros, 'Linux x86_64'], [ua.pixel, 'Linux armv81']]) {
      expect(detectLook({ ua: u, platform })).toMatchObject({ ui: 'liquid', light: 'turbomusic-light', dark: 'turbomusic' });
    }
    expect(detectLook({ ua: '' })).toMatchObject({ ui: 'liquid' });
  });
  it('follows the rules in the catalog, in order (the engine still supports them)', () => {
    const rules = [
      { name: 'first', when: { ua: 'Foo' }, ui: 'a', light: 'b', dark: 'c' },
      { name: 'second', when: { all: [{ ua: 'Foo' }, { env: 'bar' }] }, ui: 'x', light: 'y', dark: 'z' },
    ];
    expect(detectLook({ ua: 'FooBrowser', desktopEnv: 'bar' }, rules).name).toBe('first');
    expect(detectLook({ ua: 'Baz' }, rules).name).toBe('Liquid Glass');
  });
});
