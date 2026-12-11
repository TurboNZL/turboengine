export type GlassOptics = {
    /** Tint colour, any CSS colour. Default: white on a light page, black on a dark one. */
    tintColor?: string;
    /** A line just inside the rim: its colour, opacity (0–1, default 0: none) and width in px (default 1). */
    borderColor?: string;
    borderAlpha?: number;
    borderWidth?: number;
    /** An outline on the very edge of clear glass, outside that line: its colour (default black), opacity (0–1, default 0: none) and width in px (default 1). */
    outlineColor?: string;
    outlineAlpha?: number;
    outlineWidth?: number;
    /** With `blur`: how much of the frost shows over the sharp bend (0–1, default 1). */
    frostMix?: number;
    /** With `blur`: × the frost at the rim, where the glass bends (default 1). */
    frostEdge?: number;
    /** Saturation of what shows through the glass (default 1; 1.5 = more vivid, 0 = grey). */
    saturation?: number;
    /** Without frost: blur of the clear glass in its middle and at its rim, in mip levels (default 0.35 and 2.2). */
    clearBlur?: number;
    clearBlurEdge?: number;
    /** The bend at the rim, × the kit's own (default 1). */
    refraction?: number;
    /**
     * How the rim bends. `edge` (default): along the rim, as deep as the bevel. `radial`: towards
     * the centre, by 6.5% of the viewport × `refraction`, fading over half the glass (`bendCurve`
     * sets how fast, `bendDepth` how far), and the frost blurs the bent picture: the SVG card's rim.
     * `bezel`: straight in from the rim, as light bends through a rounded bezel (Glisse's glass,
     * github.com/0kzh/glisse, MIT). `bendDepth` is then the bevel's width as a share of half the
     * glass's shorter side (0–1; 1 is a dome: a lens; left out: 0.3 of the shorter side, 36px at
     * most), `refraction` how far the rim bends as a share of that width (default 2; half of it is
     * the pull at the very edge; below 0 it bends the other way), `dispersion` how far the colours
     * split (default 0.6) and `zoom` how much the middle magnifies. `bendCurve` and `magnify` are unused.
     */
    bendMode?: 'edge' | 'radial' | 'bezel';
    /** × how far in from the rim the bend reaches (default 1). */
    bendDepth?: number;
    /** How sharply the bend falls off from the rim inwards, an exponent (default 1.6; higher = tighter to the rim). */
    bendCurve?: number;
    /** Colour split at the rim (default 0.12). */
    dispersion?: number;
    /** Magnification of the middle (default 0). */
    magnify?: number;
    /** With `bendMode: 'bezel'`: how many times larger the glass shows what is behind it, about its centre (default 1). */
    zoom?: number;
    /** With `bendMode: 'bezel'`: the light on the rim, 0–1 (default 0): a white line 1.2px wide, lit from the upper left and, as its echo, the lower right. */
    rimShine?: number;
    /** Light on the glass, all of it (default 1). */
    light?: number;
    /** × the rim light (default 1) and × its line's thickness (default 1). */
    rim?: number;
    rimWidth?: number;
    /** × the width of the bevel that shades the rim (default 1). */
    bevel?: number;
    /** × the fresnel glow, inner shading, top reflection and warm caustic (each default 1). */
    fresnel?: number;
    inner?: number;
    reflection?: number;
    caustic?: number;
    /** Clear glass: × what the rim mirrors of the page around it, where a colourful neighbour lights the rim that faces it (default 1, 0 = nothing). Tinted glass mirrors nothing. */
    mirror?: number;
    /** The rim light leans towards the cursor (default true). */
    cursorLight?: boolean;
    /** The drop shadow: × its strength, softness and offset (each default 1). */
    shadow?: number;
    shadowSoftness?: number;
    shadowOffset?: number;
    /** `true`: the drop shadow begins right at the glass's edge, as a card's does. By default it comes up a little way off the edge. */
    shadowFlush?: boolean;
    /** Dark glass (on a dark page): its own tint cover (in place of `tint`), tint colour (in place of black; `tintColor` still wins) and rim line. Unset values follow the rest. */
    dark?: {
        tint?: number;
        tintColor?: string;
        borderColor?: string;
        borderAlpha?: number;
        outlineColor?: string;
        outlineAlpha?: number;
    };
};
/**
 * Asks for a picture of the page once things have come to rest (SETTLE): `take` runs when no
 * glass with room in its picture still moves and no other glass has just taken its own. `hold`
 * is given the timer each time one is set, and 0 once `take` has run: clear it to call the
 * picture off. (GlassPopup's surfaces ask through it too: one queue for the page.)
 */
export declare function whenSettled(hold: (timer: number) => void, take: () => void): void;
export declare const GLASS_CSS = "\n[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}\n/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */\n@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}\n/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */\n/* No grey flash on a tap: the glass answers the press itself. */\n[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}\n[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\n@keyframes glass-marquee{to{transform:translateX(-50%)}}\n[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}\n/* Swapped labels and icons rise from a soft blur; a check draws itself in. */\n@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}\n[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}\n/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */\n@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}\n[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}\n@keyframes glass-draw{from{stroke-dashoffset:25}}\n[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}\n@keyframes glass-spin{to{transform:rotate(1turn)}}\n[data-glass-spin]{animation:glass-spin .8s linear infinite}\n[data-glass-ready] [data-glass-fallback]{visibility:hidden}\n/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */\n[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}\n/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */\n@keyframes glass-fade{from{opacity:0}}\n@keyframes glass-breathe{50%{opacity:.35}}\n@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}\n";
/** Puts GLASS_CSS in the page once (the React kit hoists a <style> for it). */
export declare function injectGlassStyles(): void;
