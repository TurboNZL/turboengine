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
/** GitHub owners whose packs are trusted. Compared without case: GitHub names are case-insensitive. */
export declare const TRUSTED_OWNERS: readonly string[];
/** Packs this project publishes, for a "browse" list in a settings screen. Trusted by their owner. */
export declare const OFFICIAL_PACKS: readonly {
    repo: string;
    dir: string;
    label: string;
    description: string;
}[];
export interface PackRef {
    repo: string;
    ref?: string;
    dir?: string;
}
interface StoredPack {
    repo: string;
    ref: string;
    dir: string;
    trusted: boolean;
    manifest: Manifest;
    catalog: Catalog;
    css: string;
    added: number;
}
export interface PackInfo {
    repo: string;
    ref: string;
    dir: string;
    trusted: boolean;
    styles: string[];
    palettes: string[];
    label: string;
    added: number;
}
export interface PackResult {
    ok: boolean;
    message: string;
    problems?: string[];
}
export declare const isTrusted: (repo: string) => boolean;
/** "owner/repo", "owner/repo@branch", "owner/repo/folder" or a github.com address -> a PackRef (undefined when it is not one). */
export declare function parsePackRef(input: string): PackRef | undefined;
/** Downloads, checks and returns a pack (nothing is installed). */
export declare function fetchPack(p: PackRef, existing: {
    palettes: Set<string>;
    styles: Set<string>;
}): Promise<{
    stored: StoredPack;
} | {
    error: PackResult;
}>;
export declare const listPacks: () => PackInfo[];
/** Adds (or refreshes) a pack. `existing` = the ids of everything that is already installed except this pack. */
export declare function installPack(p: PackRef, base: Catalog): Promise<PackResult>;
export declare function removePack(repo: string): boolean;
/** The built-in catalog plus every installed pack's looks (the built-in config stays: a pack never changes defaults). Packs that clash with it are skipped. */
export declare function withPacks(base: Catalog): Catalog;
/** The CSS of the installed packs (those whose ids do not clash with `base`). */
export declare function packsCss(base: Catalog): string;
export {};
