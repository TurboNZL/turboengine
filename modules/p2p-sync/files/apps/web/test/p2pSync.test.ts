import { describe, expect, it } from 'vitest';
import { forgetPeer, makeCode, normalizeAddress, normalizeCode, pairingLink, parsePairingLink, rememberPeer, seal, unseal } from '../src/lib/p2pSync';

describe('p2p sync', () => {
  it('makes and reads codes', () => {
    const c = makeCode();
    expect(c).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    expect(normalizeCode(c.toLowerCase().replace(/-/g, ' '))).toBe(c);
    expect(normalizeCode('0000-0000-0000')).toBeNull();
  });
  it('accepts private addresses only', () => {
    expect(normalizeAddress('192.168.1.20')).toBe('http://192.168.1.20:8765');
    expect(normalizeAddress('8.8.8.8')).toBeNull();
  });
  it('round-trips a pairing link', () => {
    const l = pairingLink('10.0.0.5', 40000, 'ABCD-EFGH-JKMN')!;
    expect(parsePairingLink(l)).toEqual({ host: '10.0.0.5', port: 40000, code: 'ABCD-EFGH-JKMN' });
    expect(parsePairingLink('other://sync?h=10.0.0.5&p=40000&c=ABCD-EFGH-JKMN')).toBeNull();
  });
  it('seals with the code', async () => {
    const s = await seal({ a: 1 }, 'ABCD-EFGH-JKMN');
    expect(await unseal(s, 'ABCD-EFGH-JKMN')).toEqual({ a: 1 });
    await expect(unseal(s, 'ABCD-EFGH-JKMP')).rejects.toThrow();
  });
  it('keeps one entry per device, newest first', () => {
    let l = rememberPeer([], 'alice laptop', '192.168.1.2', 1);
    l = rememberPeer(l, 'bob phone', '', 2);
    l = rememberPeer(l, 'alice laptop', '192.168.1.2', 3);
    expect(l.map((p) => [p.name, p.last])).toEqual([['alice laptop', 3], ['bob phone', 2]]);
    expect(forgetPeer(l, 0).map((p) => p.name)).toEqual(['bob phone']);
  });
});
