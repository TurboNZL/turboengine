/**
 * Theme packs: extra looks from any GitHub repository, added to the built-in ones.
 *
 * A pack is a built bundle, the same three files the themes updater reads (manifest.json, themes.json, themes.css), in a folder of
 * a repository (`pnpm build` in a themes folder makes them; see docs/PACKS.md). The user types "owner/repo" (and optionally a folder);
 * the engine downloads the files, checks the checksum and structure and, unless the owner is trusted, checks the CSS against the
 * restricted subset in packCss.ts. A pack only ever ADDS looks: an id that already exists is refused, so a pack cannot replace a
 * built-in look, and the built-in default stays the default.
 *
 * Trusted owners (TRUSTED_OWNERS: ours) are not held to the CSS restrictions, so our own packs can use everything the built-in themes do.
 */
import type { Catalog, Manifest } from './types.ts';
import { API_VERSION } from './types.ts';
import { validateCatalog } from './catalog.ts';
import { checkPackCss } from './packCss.ts';
import { hashText } from './hash.ts';
import { safeGet, safeSet, storageKey } from './options.ts';

/** GitHub owners whose packs are trusted. Compared without case: GitHub names are case-insensitive. */
export const TRUSTED_OWNERS: readonly string[] = ['TurboNZL'];


export interface PackRef { repo: string; ref?: string; dir?: string; /** a GitHub token with read access: only needed when the pack's repository is private (used for the download, never stored with the pack) */ token?: string }
interface StoredPack { repo: string; ref: string; dir: string; trusted: boolean; manifest: Manifest; catalog: Catalog; css: string; added: number }
export interface PackInfo { repo: string; ref: string; dir: string; trusted: boolean; styles: string[]; palettes: string[]; label: string; added: number }
export interface PackResult { ok: boolean; message: string; problems?: string[] }

export const isTrusted = (repo: string) => { const owner = repo.split('/')[0]?.toLowerCase(); return TRUSTED_OWNERS.some((o) => o.toLowerCase() === owner); };
const REPO = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/[A-Za-z0-9._-]{1,100}$/;
const REF = /^[A-Za-z0-9._\/-]{1,100}$/;
const DIR = /^[A-Za-z0-9._\/-]{0,100}$/;

const read = (): StoredPack[] => { try { const v = JSON.parse(safeGet(storageKey('packs')) ?? '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
const write = (l: StoredPack[]) => safeSet(storageKey('packs'), JSON.stringify(l));

const fetchText = async (url: string) => { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${url.split('/').slice(-1)[0]}: HTTP ${r.status}`); return r.text(); };
/** A file of a PRIVATE repository, through GitHub's contents API with the token (raw.githubusercontent.com cannot send one). */
const fetchPrivate = async (repo: string, ref: string, path: string, token: string) => {
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${path.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(ref)}`, { cache: 'no-cache', headers: { Accept: 'application/vnd.github.raw+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' } });
  if (!r.ok) throw new Error(`${path.split('/').slice(-1)[0]}: HTTP ${r.status}${r.status === 404 || r.status === 401 ? ' (is the token allowed to read the repository?)' : ''}`);
  return r.text();
};

/** "owner/repo", "owner/repo@branch", "owner/repo/folder" or a github.com address -> a PackRef (undefined when it is not one). */
export function parsePackRef(input: string): PackRef | undefined {
  let t = input.trim().replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\.git$/i, '').replace(/\/+$/, '');
  const m = /^([^/@\s]+)\/([^/@\s]+)(?:@([^/\s]+))?(?:\/(.+))?$/.exec(t.replace(/\/tree\/([^/]+)\/?/, '@$1/'));
  if (!m) return undefined;
  const ref: PackRef = { repo: `${m[1]}/${m[2]}` };
  if (m[3]) ref.ref = m[3];
  if (m[4]) ref.dir = m[4];
  return REPO.test(ref.repo) ? ref : undefined;
}

/** Downloads, checks and returns a pack (nothing is installed). */
export async function fetchPack(p: PackRef, existing: { palettes: Set<string>; styles: Set<string> }): Promise<{ stored: StoredPack } | { error: PackResult }> {
  const ref = p.ref ?? 'main', dir = (p.dir ?? 'dist').replace(/^\/+|\/+$/g, '');
  if (!REPO.test(p.repo) || !REF.test(ref) || !DIR.test(dir) || dir.includes('..')) return { error: { ok: false, message: 'That does not look like a GitHub repository (use owner/repo).' } };
  const base = `https://raw.githubusercontent.com/${p.repo}/${ref}/${dir}`;
  let manifest: Manifest, catalogText: string, css: string;
  try {
    const get = (file: string) => (p.token ? fetchPrivate(p.repo, ref, dir ? `${dir}/${file}` : file, p.token) : fetchText(`${base}/${file}`));
    manifest = JSON.parse(await get('manifest.json')) as Manifest;
    [catalogText, css] = await Promise.all([get(manifest.files?.catalog ?? 'themes.json'), get(manifest.files?.css ?? 'themes.css')]);
  } catch (e) { return { error: { ok: false, message: `Could not read a theme pack there (${e instanceof Error ? e.message : String(e)}). The repository must be public (or give an access token) and hold manifest.json, themes.json and themes.css in "${dir}".` } }; }
  if (manifest.apiVersion > API_VERSION) return { error: { ok: false, message: 'This pack needs a newer turbothemes engine.' } };
  if (hashText(catalogText + '\n' + css) !== manifest.hash) return { error: { ok: false, message: 'The pack does not match its checksum. Rebuild it and try again.' } };
  let catalog: Catalog;
  try { catalog = JSON.parse(catalogText) as Catalog; } catch { return { error: { ok: false, message: 'The pack is not valid JSON.' } }; }
  const problems = validateCatalog(catalog);
  if (problems.length) return { error: { ok: false, message: `The pack is not valid (${problems[0]}).`, problems } };
  const clash = [...catalog.palettes.map((x) => x.id).filter((id) => existing.palettes.has(id)), ...catalog.styles.map((x) => x.id).filter((id) => existing.styles.has(id))];
  if (clash.length) return { error: { ok: false, message: `This pack reuses ids that already exist (${clash.slice(0, 3).join(', ')}). A pack can only add looks.`, problems: clash } };
  const trusted = isTrusted(p.repo);
  const css2 = checkPackCss(css, catalog.styles.map((s) => s.id), catalog.palettes.map((x) => x.id), trusted);
  if (css2.length) return { error: { ok: false, message: `This pack uses CSS that imported packs may not use: ${css2[0]}`, problems: css2 } };
  return { stored: { repo: p.repo, ref, dir, trusted, manifest, catalog, css, added: Date.now() } };
}

export const listPacks = (): PackInfo[] => read().map((p) => ({ repo: p.repo, ref: p.ref, dir: p.dir, trusted: p.trusted, styles: p.catalog.styles.map((s) => s.id), palettes: p.catalog.palettes.map((x) => x.id), label: p.repo, added: p.added }));

/** Adds (or refreshes) a pack. `existing` = the ids of everything that is already installed except this pack. */
export async function installPack(p: PackRef, base: Catalog): Promise<PackResult> {
  const others = read().filter((x) => x.repo.toLowerCase() !== p.repo.toLowerCase());
  const existing = { palettes: new Set(base.palettes.map((x) => x.id)), styles: new Set(base.styles.map((x) => x.id)) };
  for (const o of others) { o.catalog.palettes.forEach((x) => existing.palettes.add(x.id)); o.catalog.styles.forEach((x) => existing.styles.add(x.id)); }
  const got = await fetchPack(p, existing);
  if ('error' in got) return got.error;
  write([...others, got.stored]);
  const s = got.stored.catalog;
  return { ok: true, message: `Added ${s.styles.length} look${s.styles.length === 1 ? '' : 's'} and ${s.palettes.length} colour${s.palettes.length === 1 ? '' : 's'} from ${p.repo}${got.stored.trusted ? ' (trusted)' : ''}.` };
}

export function removePack(repo: string): boolean {
  const l = read(); const n = l.filter((x) => x.repo.toLowerCase() !== repo.toLowerCase());
  if (n.length === l.length) return false;
  write(n); return true;
}

/** The built-in catalog plus every installed pack's looks (the built-in config stays: a pack never changes defaults). Packs that clash with it are skipped. */
export function withPacks(base: Catalog): Catalog {
  const packs = read();
  if (!packs.length) return base;
  const pal = new Map(base.palettes.map((x) => [x.id, x])), sty = new Map(base.styles.map((x) => [x.id, x]));
  for (const p of packs) {
    if (p.catalog.palettes.some((x) => pal.has(x.id)) || p.catalog.styles.some((x) => sty.has(x.id))) continue;
    // a pack's looks come after the built-in ones in the pickers
    p.catalog.palettes.forEach((x) => pal.set(x.id, { ...x, order: 1000 + (x.order ?? 0), pair: x.pair }));
    p.catalog.styles.forEach((x) => sty.set(x.id, { ...x, order: 1000 + (x.order ?? 0) }));
  }
  return { ...base, palettes: [...pal.values()], styles: [...sty.values()] };
}

/** The CSS of the installed packs (those whose ids do not clash with `base`). */
export function packsCss(base: Catalog): string {
  const pal = new Set(base.palettes.map((x) => x.id)), sty = new Set(base.styles.map((x) => x.id));
  return read().filter((p) => !p.catalog.palettes.some((x) => pal.has(x.id)) && !p.catalog.styles.some((x) => sty.has(x.id))).map((p) => `/* pack: ${p.repo} */\n${p.css}`).join('\n');
}
