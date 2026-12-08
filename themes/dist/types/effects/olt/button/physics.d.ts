export type Spring = {
    x: number;
    v: number;
};
export { stepSpring } from '../slider/core.ts';
export declare const SPRINGS: {
    readonly press: {
        readonly omega: 16;
        readonly zeta: 0.6;
    };
    readonly hoverX: {
        readonly omega: 17;
        readonly zeta: 0.42;
    };
    readonly hoverY: {
        readonly omega: 12;
        readonly zeta: 0.34;
    };
};
export declare const PRESS_SCALE = 1.08, HOVER_SCALE = 1.04, MAX_GROW_PX = 6;
export declare const PULL: {
    smallUntil: number;
    smallReach: number;
    smallReachPerPx: number;
    reach: number;
    reachPerPx: number;
    reachMax: number;
    resistance: number;
    follow: number;
    followPerPx: number;
    release: number;
    releaseBounce: number;
    stretch: number;
    stretchPerSpeed: number;
    stretchPerDrift: number;
    smallStretchMax: number;
    stretchMax: number;
    driftIn: number;
    driftOut: number;
};
export declare const clamp: (v: number, a?: number, b?: number) => number;
export declare function rubberBand(offset: number, limit: number, resistance?: number): number;
