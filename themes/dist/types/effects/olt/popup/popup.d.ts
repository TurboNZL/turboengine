import { type GlassTempo } from './engine.ts';
import { type GlassOptics } from './layer.ts';
/**
 * The same glass as a GlassCard's props, for a card that belongs to a surface and lies beside it
 * (a menu's submenu): `<GlassCard {...SURFACE_CARD} />`.
 */
export declare const SURFACE_CARD: {
    tint: number;
    blur: number;
    optics: GlassOptics;
};
export declare const CSS: string;
/** The shared physics and shape of one popup: the anchor's canvas and the surface's both draw it. */
export declare function createMorph(matchWidth: boolean, opening: GlassPopupOpening, from: GlassPopupFrom): {
    setTrigger: (canvas: HTMLCanvasElement | null) => () => void;
    setPanel: (canvas: HTMLCanvasElement | null, hold: HTMLElement | null, cardShadow: HTMLElement | null, live?: HTMLElement | null) => () => void;
    setTempo: (next: GlassTempo | undefined) => void;
};
export type GlassPopup = ReturnType<typeof createMorph>;
export type GlassPopupOpening = 'stretch' | 'morph' | 'grow';
export type GlassPopupFrom = 'top' | 'bottom';
