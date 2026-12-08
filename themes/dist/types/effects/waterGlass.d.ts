/** The surfaces that become glass. */
export declare const WATER_TARGETS = ".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window";
/** Turns the water glass on or off with the glass setting. Safe to call on every change. */
export declare function syncWaterGlass(next: boolean): void;
