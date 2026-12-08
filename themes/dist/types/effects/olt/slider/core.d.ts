export type Spring = {
    x: number;
    v: number;
};
export declare function stepSpring(s: Spring, target: number, { omega, zeta }: {
    omega: number;
    zeta: number;
}, dt: number): boolean;
export declare const LIGHT: {
    on: boolean;
    /** How white the glass is under the pointer at full light (0–1): on a light page, and on a dark one. */
    strength: number;
    strengthDark: number;
    /** How much of the full light a press brings. */
    press: number;
    /** The light's radius: `size ×` the glass's longer side, between `sizeMin` and `sizeMax` px. */
    size: number;
    sizeMin: number;
    sizeMax: number;
    /** A press comes up in about `rise` seconds, overshooting a little (`riseBounce`: 0 = none), and sinks back in `fade` seconds, without bounce. */
    rise: number;
    riseBounce: number;
    fade: number;
};
export declare const HANDED_ON: WeakSet<Event>;
