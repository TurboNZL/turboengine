/**
 * The restricted CSS an imported theme pack may use. Packs from a trusted owner skip this (they only have to be well formed);
 * everyone else's CSS may only restyle its own looks and may not do the things that can mislead or break the page:
 * no @import / @font-face, no outside URLs, no `content`, no fixed or sticky positioning, no tall z-index, no pointer-events,
 * no backslash escapes (they hide the words this check looks for), no HTML. Hand-written (no PostCSS) so it is small enough to ship.
 */
export declare const MAX_PACK_CSS = 600000;
/**
 * Checks a pack's CSS. `uiIds` and `themeIds` are the ids the pack itself defines: every selector must start with one of their scopes.
 * Returns the problems (empty = fine).
 */
export declare function checkPackCss(css: string, uiIds: string[], themeIds: string[], trusted: boolean): string[];
