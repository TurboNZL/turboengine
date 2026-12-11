/**
 * What the effects need from the engine that runs them: the style catalogue and the engine's options. The built-in effects and the downloaded effects module
 * (dist/effects.js) are two separate bundles with a copy of this file each; the engine hands the module the real functions when it loads it (see standalone.ts).
 */
import type { StyleDef as Style } from '../types.ts';
export interface EffectsHost {
    getStyle(id: string): Style | undefined;
    options(): {
        lens: boolean | (() => boolean);
    };
}
export declare const setHost: (h: EffectsHost) => void;
export declare const getStyle: (id: string) => Style | undefined;
export declare const options: () => {
    lens: boolean | (() => boolean);
};
