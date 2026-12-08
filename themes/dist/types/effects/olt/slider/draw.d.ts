export declare function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void;
/** The page's font stack, so canvas labels match the DOM. */
export declare function fontFamily(): string;
/** Slider-style track: flat inactive pill plus a flat accent fill ending at `fillEnd`. */
export declare function drawTrack(ctx: CanvasRenderingContext2D, o: {
    x: number;
    y: number;
    length: number;
    height: number;
    fillEnd: number;
    track: string;
    accent: string;
    fillOpacity?: number;
}): void;
export declare function drawLabel(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, color: string, weight?: number): void;
/** Strokes one of the Icon set's 24 × 24 glyphs centered at (cx, cy). */
export declare function drawIcon(ctx: CanvasRenderingContext2D, shape: {
    paths: string[];
    circles?: [number, number, number][];
}, cx: number, cy: number, size: number, color: string, strokeWidth?: number): void;
/** Scales the slider's spatial optics (designed for a 120-unit lens) to another lens height. */
export declare function scaleOptics<T extends {
    refraction: number;
    restRefraction: number;
    bevelWidth: number;
    shadowSoftness: number;
    shadowOffset: number;
}>(o: T, k: number): T;
