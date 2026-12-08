import { getStyle } from '../catalog.ts';
import { syncLiquidGlass } from './liquidGlass.ts';
import { startRipple } from './ripple.ts';
import { syncGlassSlider } from './glassSlider.ts';
import { syncGlassControls } from './glassControls.ts';
import { syncMenuUnfold } from './menuUnfold.ts';
import { syncM3eSlider } from './m3eSlider.ts';

/** Turns on the scripted extras the active style asks for (its `effects` list in theme.json) and off the ones it does not. */
export function syncEffects(styleId: string) {
  const effects = getStyle(styleId)?.effects ?? [];
  syncLiquidGlass(effects.includes('liquid-glass'));
  const real = effects.includes('liquid-glass') && document.documentElement.getAttribute('data-glass') === 'real';
  syncGlassSlider(real);
  syncGlassControls(real);
  syncMenuUnfold(real);
  startRipple();
  syncM3eSlider(effects.includes('m3e-slider'));
}
