import { getStyle } from './host.ts';
import { syncLiquidGlass } from './liquidGlass.ts';
import { startRipple } from './ripple.ts';
import { syncGlassSlider } from './glassSlider.ts';
import { syncGlassControls } from './glassControls.ts';
import { syncGlassButtons } from './glassButtons.ts';
import { syncMenuUnfold } from './menuUnfold.ts';
import { syncGlassNeck } from './glassNeck.ts';
import { syncM3eSlider } from './m3eSlider.ts';
import { syncM3eSeek } from './m3eSeek.ts';
import { startRangeSettle } from './rangeSettle.ts';

/** Turns on the scripted extras the active style asks for (its `effects` list in theme.json) and off the ones it does not. */
export function syncAll(styleId: string) {
  const effects = getStyle(styleId)?.effects ?? [];
  syncLiquidGlass(effects.includes('liquid-glass'));
  const real = effects.includes('liquid-glass') && document.documentElement.getAttribute('data-glass') === 'real';
  syncGlassSlider(real);
  syncGlassControls(real);
  syncMenuUnfold(real);
  syncGlassButtons(real);
  syncGlassNeck(effects.includes('liquid-glass') && document.documentElement.getAttribute('data-neck') === 'on');
  startRipple();
  startRangeSettle();
  syncM3eSlider(effects.includes('m3e-slider'));
  syncM3eSeek(effects.includes('m3e-slider'));
}
