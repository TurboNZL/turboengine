export type GlassThemeName = 'light' | 'dark';
export type GlassTokens = {
    /** Page color the glass refracts where nothing is drawn beneath it. */
    surface: string;
    track: string;
    accent: string;
    accentDeep: string;
    frostCenter: string;
    frostEdge: string;
    text: string;
    textMuted: string;
    well: string;
};
export declare const glassTokens: Record<GlassThemeName, GlassTokens>;
export declare function hexToRgb(hex: string): [number, number, number];
