import type { Manifest } from './types.ts';
import type { Source } from './source.ts';
/** At start: runs the effects downloaded earlier (if any, and still valid). */
export declare function startStoredEffects(): Promise<void>;
/** Downloads newer effects when the manifest names some. Never throws. */
export declare function updateEffects(source: Source, head: Manifest): Promise<void>;
export declare const forgetEffects: () => void;
