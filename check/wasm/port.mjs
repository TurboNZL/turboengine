// Copies the kit's sources for the browser build, with the few lines changed that only exist on Android. A change that no longer finds its line stops the build.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, process.argv[2]);
const kit = join(here, '../../core/compose-kit/files/apps/android/kit/src/main');
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
cpSync(join(kit, 'kotlin'), out, { recursive: true });

const change = (file, from, to) => {
  const path = join(out, 'turbonzl/kit', file), text = readFileSync(path, 'utf8');
  if (!text.includes(from)) throw new Error(`port: ${file} no longer has: ${from}`);
  writeFileSync(path, text.replaceAll(from, to));
};
change('Look.kt', 'readLooks(Look::class.java.getResourceAsStream("/turbonzl/kit/looks.json")!!.bufferedReader().use { it.readText() })', 'readLooks(turbonzl.kit.web.looksJson)');
change('Theme.kt', '"#%06x".format(toArgb() and 0xFFFFFF)', '"#" + (toArgb() and 0xFFFFFF).toString(16).padStart(6, \'0\')');
change('Theme.kt', 'look.font.isEmpty() -> FontFamily.Default', 'look.font.isEmpty() -> turbonzl.kit.web.roboto');
change('Character.kt', 'System.nanoTime()', 'turbonzl.kit.web.nanos()');
change('liquid/DampedDragAnimation.kt', 'System.currentTimeMillis()', 'turbonzl.kit.web.nanos() / 1_000_000');
change('Goo.kt', 'java.util.Arrays.sort(ys, 0, many)', 'ys.sort(0, many)');
change('Ground.kt', 'PAINT.shader = PANE\n    drawContext.canvas.nativeCanvas.drawRect(0f, 0f, size.width, size.height, PAINT)', 'drawContext.canvas.nativeCanvas.drawRect(org.jetbrains.skia.Rect.makeWH(size.width, size.height), org.jetbrains.skia.Paint().also { it.shader = PANE.make() })');
change('Ground.kt', 'private val PAINT = android.graphics.Paint()', '');
change('Menu.kt', 'shade.nativePaint.maskFilter = BlurMaskFilter(22.dp.toPx(), BlurMaskFilter.Blur.NORMAL)', 'shade.asSkiaPaint().maskFilter = org.jetbrains.skia.MaskFilter.makeBlur(org.jetbrains.skia.FilterBlurMode.NORMAL, 22.dp.toPx() * 0.57735f + 0.5f)');
change('Menu.kt', 'package turbonzl.kit\n', 'package turbonzl.kit\nimport androidx.compose.ui.graphics.asSkiaPaint\n');

change('Connect.kt', 'context.getSystemService(AccessibilityManager::class.java)?.isTouchExplorationEnabled == true', 'false');
change('paint/Desk.kt', 'val n = seen.merge(name, 1, Int::plus)!!', 'val n = (seen[name] ?: 0) + 1; seen[name] = n');
change('Menu.kt', 'import android.graphics.BlurMaskFilter\n', '');
change('Menu.kt', 'import androidx.compose.ui.graphics.nativePaint\n', '');
change('Menu.kt', 'import androidx.compose.ui.graphics.asSkiaPaint\n', '');
change('Menu.kt', 'shade.asSkiaPaint().maskFilter', '@Suppress("DEPRECATION_ERROR") shade.asFrameworkPaint().maskFilter');
// these marks mean nothing here
for (const f of ['Ground.kt', 'Character.kt', 'Glass.kt', 'Menu.kt', 'Goo.kt']) {
  const path = join(out, 'turbonzl/kit', f);
  writeFileSync(path, readFileSync(path, 'utf8').replace(/^import androidx\.annotation\.RequiresApi\n/gm, '').replace(/@(get:)?RequiresApi\(\d+\) ?/g, ''));
}

// for measuring: each effect of the glass can be switched off from the page's address (?off=blur,lens,...)
for (const f of ['Glass.kt', 'liquid/LiquidBottomTabs.kt', 'liquid/LiquidSlider.kt', 'liquid/LiquidToggle.kt']) {
  const path = join(out, 'turbonzl/kit', f); let t = readFileSync(path, 'utf8');
  t = t.replace(/^(\s*)vibrancy\(\)/gm, '$1if (turbonzl.kit.web.on("colour")) vibrancy()').replace(/(^\s*|; )blur\(/gm, '$1if (turbonzl.kit.web.on("blur")) blur(').replace(/vibrancy\(\); blur\(/g, 'if (turbonzl.kit.web.on("colour")) vibrancy(); if (turbonzl.kit.web.on("blur")) blur(').replace(/(^\s*|else )lens\(/gm, '$1if (turbonzl.kit.web.on("lens")) lens(');
  t = t.replace(/chromaticAberration = true/g, 'chromaticAberration = turbonzl.kit.web.on("fringe")').replace(/(highlight|shadow|innerShadow) = \{/g, '$1 = { if (!turbonzl.kit.web.on("light")) return@drawBackdrop null;');
  writeFileSync(path, t);
}
change('Glass.kt', 'while (panes < 4)', 'while (turbonzl.kit.web.on("bars") && panes < 4)');

// on a wide window a phone's dock stretched from edge to edge and its lens with it: no wider than TurboMusic's desktop dock, in the middle
change('paint/Frame.kt', 'Box(Modifier.padding(horizontal = sides)) { Dock(', 'Box(Modifier.padding(horizontal = sides).fillMaxWidth().wrapContentWidth().widthIn(max = (130 * tabs.size).dp)) { Dock(');

// the kit's drawables as code: there are no Android resources here
const names = [], cases = [];
readdirSync(join(kit, 'res/drawable')).filter((f) => f.endsWith('.xml')).sort().forEach((f, i) => {
  const name = f.slice(0, -4), xml = readFileSync(join(kit, 'res/drawable', f), 'utf8');
  const paths = [...xml.matchAll(/<path\b[^>]*>/g)].map(([p]) => {
    const a = (k) => p.match(new RegExp(`android:${k}="([^"]*)"`))?.[1];
    return `Line("${a('pathData')}", ${a('strokeWidth') ?? 0}f, ${a('fillColor') ? 'true' : 'false'})`;
  });
  names.push(`const val ${name} = ${i + 1}`); cases.push(`${i + 1} -> listOf(${paths.join(', ')})`);
});
writeFileSync(join(out, 'R.kt'), `package turbonzl.kit\n\nobject R { object drawable { ${names.join('; ')} } }\ninternal class Line(val path: String, val width: Float, val filled: Boolean)\ninternal fun drawing(id: Int): List<Line> = when (id) { ${cases.join('; ')}; else -> emptyList() }\n`);

// what the page reads at its start
const res = join(out, '../processed');
mkdirSync(res, { recursive: true });
for (const f of ['Geist.ttf', 'AlbertSans.ttf', 'palettes.json']) cpSync(join(kit, 'assets', f), join(res, f));
cpSync(join(kit, 'resources/turbonzl/kit/looks.json'), join(res, 'looks.json'));
cpSync(join(here, '../../core/web-kit/files/web/paint/fonts/Roboto.ttf'), join(res, 'Roboto.ttf'));
