# P2P sync on the local network

Two devices on the same Wi-Fi swap their data directly, with no server and no account. **This is the standard way engine apps sync device to device** (TurboSuite rule: P2P pairing follows TurboViewer's model). It is opt in: an app takes it only when it has data to sync. Apps with a server of their own use [`device-pairing`](../device-pairing/MODULE.md) instead (TurboMusic's model).

Source: `TurboNZL/turboviewer` (`src/core/sync.ts`, `src/core/backup.ts` seal/unseal, the Pair devices card in `src/extension/stats.ts`, `android/.../LanSync.java`, `LanClient.java`). **Used by:** turboviewer.

## How it works
1. **The serving device** (usually the phone) opens a tiny HTTP server on port 8765 under `APP.path` for 10 minutes and answers UDP `APP.probe` on 8766 so others can find it. It makes a fresh code (`makeCode`: 12 characters from 31, about 59 bits).
2. **The other device** finds it (UDP broadcast, then a sweep of the /24 asking `GET <path>/hello` when broadcasts get no answer, e.g. 2.4 and 5 GHz on separate networks) or the person types its address (`normalizeAddress`: private IPv4 only).
3. **Ask and accept:** the asker POSTs `<path>/ask` with its device name; the serving device shows Accept/Decline; only after Accept does `GET <path>/ask` answer with the code, and only to the same IP. No typing.
4. **Exchange:** `GET <path>` returns the server's data sealed with the code (`seal`: AES-GCM, key from PBKDF2 250k over the code); the asker unseals, merges, and `POST <path>` sends its own sealed data back.
5. **QR the other way:** a computer that cannot scan shows `pairingLink(host, port, code)` (`<scheme>://sync?h=&p=&c=`); the phone's camera opens the app, which fetches and posts the same way.
6. **Paired devices:** after each sync `rememberPeer` keeps `{name, address, last}` (12 at most, one per device). The Pair devices card lists them with **Sync now** (when the address is known) and **Forget**.

## Files
| File | What |
|---|---|
| `lib/p2pSync.ts` | `APP` (set scheme, path, ports, probe per app), codes, addresses, QR link, `seal`/`unseal`, `rememberPeer`/`forgetPeer`. Pure, no DOM. |
| `test/p2pSync.test.ts` | Codes, addresses, link round trip, seal with the right and wrong code, the peer list. |
| `LanSync.java`, `LanClient.java`, `Policy.java` (examples, placeholder package) | The Android server (hello, ask/accept, sealed GET/POST, UDP answer) and a raw-socket client that talks only to private addresses, so the app's cleartext policy stays strict. Change `/example-sync` and `EXSYNC?` to the app's own. |

## Wiring
- Web: replace `APP` with the app's values; the payload is whatever the app backs up (TurboViewer sends its whole backup and merges by id).
- Desktop browsers cannot listen or send UDP: TurboViewer's updater helper (native messaging) does discovery and the QR listener there. Without a helper the desktop types the phone's address.
- Give each app its own scheme, path and probe so two apps on one network never answer each other.

## Privacy and safety
- The payload is always sealed; the code crosses the LAN in clear only after Accept (trust is the accept prompt, on a private network).
- Never log codes or payloads; keep the server up only while the pairing screen is open.

## Untested (as of TurboViewer 2026.12)
Real networks: UDP broadcast on guest or mesh Wi-Fi, a phone camera opening a custom-scheme link, the /24 sweep on busy networks.
