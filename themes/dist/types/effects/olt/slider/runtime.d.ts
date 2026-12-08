import type { LensState } from './physics';
import { type GlassThemeName, type GlassTokens } from './tokens';
export type GlassViewSpec = {
    /** Canvas size in CSS px. */
    width: number;
    height: number;
    /** CSS px per design unit. */
    unit: number;
    /** Advance animation; return true while anything still moves. */
    step?: (dt: number, reducedMotion: boolean) => boolean;
    /** Paint both layers (contexts are cleared and scaled to CSS px) and return the lens. */
    draw: (bg: CanvasRenderingContext2D, fg: CanvasRenderingContext2D, tokens: GlassTokens, theme: GlassThemeName) => LensState;
    /** 1 = foreground hides inside the clear lens so the refracted backdrop shows (segmented labels). */
    fgUnderLens?: number;
    /** Rim highlight leans toward the cursor. Off = fixed studio lighting. */
    cursorLight?: boolean;
    /** Redraw every frame even while nothing moves (the naive loop the site's demo compares against). */
    alwaysRender?: boolean;
};
/** Running totals for one view: GPU passes and main-thread time spent in them. */
export type GlassViewStats = {
    renders: number;
    ms: number;
};
export type GlassViewHandle = {
    invalidate: () => void;
    dispose: () => void;
    stats: () => GlassViewStats;
};
/** Lazily creates the shared renderer (client only). */
export declare function getGlassRuntime(): Promise<{
    createView(canvas: HTMLCanvasElement, spec: () => GlassViewSpec): Promise<GlassViewHandle>;
}>;
