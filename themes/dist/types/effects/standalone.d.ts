import { type EffectsHost } from './host.ts';
import { syncAll } from './all.ts';
/** Entry of the downloadable effects module (dist/effects.js): the engine calls `create` with its own catalogue and options and gets the `sync` to use. */
export declare function create(host: EffectsHost): {
    sync: typeof syncAll;
};
