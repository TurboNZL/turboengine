/**
 * P2P sync on the local network (engine module p2p-sync, TurboViewer's model). One device serves its data sealed with a fresh pairing code; the other
 * fetches it, merges, and sends its own back the same way. Nothing goes through a server. Set APP (the link scheme and path) per app.
 * The code is the key, so it is long (12 characters from 31, about 59 bits) and made fresh each time.
 */
export const APP = { scheme: 'example', path: '/example-sync', port: 8765, discoveryPort: 8766, probe: 'EXSYNC?' };
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L

export function makeCode(random: (n: number) => Uint8Array = (n) => crypto.getRandomValues(new Uint8Array(n))): string {
  const out: string[] = [];
  while (out.length < 12) for (const b of random(16)) if (b < 248 && out.length < 12) out.push(ALPHABET[b % 31]!); // 248 = 8 × 31: no bias
  return `${out.slice(0, 4).join('')}-${out.slice(4, 8).join('')}-${out.slice(8).join('')}`;
}

/** What the person typed, as the code the other device showed (case, spaces and dashes do not matter); null when it cannot be one. */
export function normalizeCode(v: string): string | null {
  const s = v.toUpperCase().replace(/[\s-]/g, '');
  if (s.length !== 12 || [...s].some((c) => !ALPHABET.includes(c))) return null;
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
}

/** "192.168.1.20", "192.168.1.20:8765" or "http://192.168.1.20:8765" → the sync address on a private network; null for anything else. */
export function normalizeAddress(v: string): string | null {
  const m = /^\s*(?:http:\/\/)?(\d{1,3}(?:\.\d{1,3}){3})(?::(\d{1,5}))?\/?\s*$/.exec(v);
  if (!m) return null;
  const parts = m[1]!.split('.').map(Number);
  if (parts.some((n) => n > 255)) return null;
  const [a, b] = parts as [number, number];
  if (!(a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168))) return null;
  return `http://${m[1]}:${m[2] ? Number(m[2]) : APP.port}`;
}

/** The link a computer shows as a QR code (`<scheme>://sync?h=&p=&c=`): the phone's camera opens the app with it. Private addresses only. */
export function pairingLink(host: string, port: number, code: string): string | null {
  const addr = normalizeAddress(host), c = normalizeCode(code);
  if (!addr || !c || !Number.isInteger(port) || port < 1024 || port > 65535) return null;
  return `${APP.scheme}://sync?h=${new URL(addr).hostname}&p=${port}&c=${c}`;
}

export function parsePairingLink(link: string): { host: string; port: number; code: string } | null {
  const pre = `${APP.scheme}://sync?`, t = link.trim();
  if (!t.startsWith(pre)) return null;
  const q = new URLSearchParams(t.slice(pre.length)), port = Number(q.get('p')), code = normalizeCode(q.get('c') ?? ''), addr = normalizeAddress(q.get('h') ?? '');
  if (!addr || !code || !Number.isInteger(port) || port < 1024 || port > 65535) return null;
  return { host: new URL(addr).hostname, port, code };
}

// --- the payload: AES-GCM with a key derived from the code (PBKDF2). Browsers and Node 20+. ---
const b64 = (u: Uint8Array) => { let s = ''; for (const c of u) s += String.fromCharCode(c); return btoa(s); };
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const ITER = 250_000;
async function keyFor(pass: string, salt: Uint8Array): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt as BufferSource, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export interface Sealed { format: string; version: 1; iter: number; salt: string; iv: string; data: string }
export async function seal(value: unknown, code: string, format = `${APP.scheme}-sealed`): Promise<Sealed> {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await keyFor(code, salt), new TextEncoder().encode(JSON.stringify(value)));
  return { format, version: 1, iter: ITER, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)) };
}
export async function unseal(s: Sealed, code: string, format = `${APP.scheme}-sealed`): Promise<unknown> {
  if (s?.format !== format) throw new Error('This was not sealed by this app.');
  try {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(s.iv) as BufferSource }, await keyFor(code, unb64(s.salt)), unb64(s.data) as BufferSource);
    return JSON.parse(new TextDecoder().decode(plain));
  } catch { throw new Error('The code does not match, or the data is damaged.'); }
}

// --- devices synced with: shown in the Pair devices card with Sync now and Forget ---
export interface Peer { name: string; address: string; last: number }
/** The list after a sync with `name` (at `address`, '' when the other side connected to us): newest first, one entry per device, 12 at most. */
export function rememberPeer(list: Peer[], name: string, address: string, now = Date.now()): Peer[] {
  const nm = (name || 'A device').slice(0, 40), addr = normalizeAddress(address) ?? '';
  return [{ name: nm, address: addr, last: now }, ...list.filter((p) => !(addr && p.address === addr) && p.name !== nm)].slice(0, 12);
}
export const forgetPeer = (list: Peer[], i: number): Peer[] => list.filter((_, j) => j !== i);
