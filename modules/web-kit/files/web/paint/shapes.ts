// Material's shapes, which give Expressive its character: stars with rounded points and hollows, each as an outline in a square of 1 (after MaterialShapes in
// androidx.compose.material3, Apache 2.0: the same numbers of points and depths).
type Spec = { points: number; inner: number; soft: number; turn?: number };
const SHAPES: Record<string, Spec> = {
  cookie4: { points: 4, inner: 0.7, soft: 0.9, turn: 45 }, cookie6: { points: 6, inner: 0.78, soft: 0.8, turn: -90 }, cookie7: { points: 7, inner: 0.8, soft: 0.8, turn: -90 }, cookie9: { points: 9, inner: 0.86, soft: 0.75, turn: -90 }, cookie12: { points: 12, inner: 0.9, soft: 0.7, turn: -90 },
  clover4: { points: 4, inner: 0.5, soft: 0.95, turn: 45 }, sunny: { points: 8, inner: 0.82, soft: 0.25, turn: -90 }, softburst: { points: 10, inner: 0.72, soft: 0.45, turn: -90 }, flower: { points: 8, inner: 0.62, soft: 0.85, turn: -90 }, gem: { points: 6, inner: 0.95, soft: 0.2, turn: -90 }, pill: { points: 2, inner: 0.72, soft: 1, turn: -45 }, square: { points: 4, inner: 0.76, soft: 0.45, turn: 45 }, circle: { points: 12, inner: 0.99, soft: 1 },
};
const N = 96;
/** The shape as `N` points round its middle: two of these can be turned into one another point by point. */
export function outline(name: string): [number, number][] {
  const s = SHAPES[name]!, turn = ((s.turn ?? 0) * Math.PI) / 180;
  const raw: [number, number][] = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * 2 * Math.PI, wave = Math.cos(s.points * a);
    // a soft shape swings like a wave between its two radii, a sharp one goes straight from one to the other
    const straight = (2 / Math.PI) * Math.asin(wave), t = (straight + (wave - straight) * s.soft + 1) / 2, r = s.inner + (1 - s.inner) * t;
    return [r * Math.cos(a + turn), r * Math.sin(a + turn)];
  });
  const wide = Math.max(...raw.map((p) => Math.abs(p[0]))), high = Math.max(...raw.map((p) => Math.abs(p[1]))), k = 0.5 / Math.max(wide, high);
  return raw.map(([x, y]) => [0.5 + x * k, 0.5 + y * k]);
}
/** As CSS: `clip-path: polygon(…)`, which the browser can turn from one into another by itself. */
export const clip = (name: string): string => `polygon(${outline(name).map(([x, y]) => `${(x * 100).toFixed(2)}% ${(y * 100).toFixed(2)}%`).join(', ')})`;
/** Gives the style sheet the shapes as variables. */
export function give(root: HTMLElement): void { for (const n of Object.keys(SHAPES)) root.style.setProperty(`--shape-${n}`, clip(n)); }
