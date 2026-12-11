/** Version of the contract between the engine and a downloaded effects module (the `EffectsHost` it is given and the `create` it exports). */
export declare const EFFECTS_API = 1;
/** Turns on the scripted extras the active style asks for and off the ones it does not: with the downloaded effects when they are loaded, else the ones built in. */
export declare function syncEffects(styleId: string): void;
export declare const loadedEffectsHash: () => string;
/**
 * Runs a downloaded effects module (already checked against its hash and the contract version by the caller) in place of the built-in effects. The built-in ones
 * are switched off first (no style has the empty id, so every effect turns off). Returns false when the module cannot be started: the built-in effects stay.
 */
export declare function useRemoteEffects(code: string, hash: string): Promise<boolean>;
/** Back to the built-in effects (a download that went wrong). */
export declare function dropRemoteEffects(): void;
