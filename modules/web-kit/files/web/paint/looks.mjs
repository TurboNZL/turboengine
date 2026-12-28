// Writes looks.css: the sizes and springs of the six styles, from the Compose kit's looks.json and springs, so that the two painters cannot differ in them. Colours and
// shapes of the controls stay the theme's own (its classes and variables). Run: node looks.mjs <looks.json> [out]
import { readFileSync, writeFileSync } from 'node:fs';

export function looksCss(json) {
  const spring = (damping, stiffness) => {
    const w = Math.sqrt(stiffness), d = w * Math.sqrt(1 - damping * damping), at = (t) => 1 - Math.exp(-damping * w * t) * (Math.cos(d * t) + (damping * w / d) * Math.sin(d * t));
    let end = 0.05; while (Math.exp(-damping * w * end) >= 0.002 && end < 3) end += 0.01;
    return `${Math.round(end * 1000)}ms linear(${Array.from({ length: 33 }, (_, i) => (i === 32 ? 1 : +at((end * i) / 32).toFixed(4))).join(', ')})`;
  };
  const sizes = JSON.parse(json).looks.map((l) => `.pt[data-look="${l.id}"] { --pt-card: ${l.card}px; --pt-control: ${l.control}px; --pt-bar-r: ${l.bar}px; --pt-tick: ${l.tick}px; --pt-gap: ${l.gap}px; --pt-menu-r: ${l.menu}px; --pt-field: ${l.field ?? Math.min(l.card, 16)}px; --pt-title-size: ${l.titleSize}px; --pt-title-weight: ${l.titleWeight}; }`);
  return ['/* Written by looks.mjs. Do not edit. */', `.pt { --pt-pill: ${spring(0.75, 420)}; --pt-drop: ${spring(0.72, 420)}; --pt-pop: ${spring(0.68, 420)}; --pt-rise: ${spring(0.78, 420)}; --pt-row-pop: ${spring(0.8, 380)}; --pt-corner: ${spring(0.6, 800)}; --pt-give: ${spring(0.55, 600)}; }`, ...sizes, ''].join('\n');
}
if (process.argv[2]) writeFileSync(process.argv[3] ?? new URL('looks.css', import.meta.url), looksCss(readFileSync(process.argv[2], 'utf8')));
