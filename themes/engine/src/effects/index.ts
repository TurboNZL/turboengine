import { getStyle } from '../catalog.ts';
import { syncLiquidGlass } from './liquidGlass.ts';
import { syncWaterGlass } from './waterGlass.ts';
import { startRipple } from './ripple.ts';

/** Turns on the scripted extras the active style asks for (its `effects` list in theme.json) and off the ones it does not. */
export function syncEffects(styleId: string) {
  const effects = getStyle(styleId)?.effects ?? [];
  const water = effects.includes('liquid-glass') && typeof document !== 'undefined' && document.documentElement.dataset.glass === 'water';
  syncLiquidGlass(effects.includes('liquid-glass') && !water);
  syncWaterGlass(water);
  startRipple();
}
