// Constants and maths of the liquid-glass kit's button (bilalgursen/liquid-glass, MIT; PULL from Glass-HQ/liquid-glass, MIT).
// Copied from the kit's engine.ts / glass-layer.tsx unchanged; read on every frame, do not tune casually.
export type Spring = { x: number; v: number };
export { stepSpring } from '../slider/core.ts';
export const SPRINGS = { press: { omega: 16, zeta: 0.6 }, hoverX: { omega: 17, zeta: 0.42 }, hoverY: { omega: 12, zeta: 0.34 } } as const;
export const PRESS_SCALE = 1.08, HOVER_SCALE = 1.04, MAX_GROW_PX = 6;
export const PULL = {
  smallUntil: 72, smallReach: 4, smallReachPerPx: 0.15, reach: 3, reachPerPx: 0.04, reachMax: 10, resistance: 0.55,
  follow: 0.18, followPerPx: 5e-4, release: 0.5, releaseBounce: 0.42,
  stretch: 0.5, stretchPerSpeed: 7e-5, stretchPerDrift: 5e-5, smallStretchMax: 0.2, stretchMax: 0.12, driftIn: 12, driftOut: 10,
};
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export function rubberBand(offset: number, limit: number, resistance = 0.55) {
  if (!(limit > 0)) return 0;
  return Math.sign(offset) * limit * (1 - 1 / ((Math.abs(offset) * resistance) / limit + 1));
}
