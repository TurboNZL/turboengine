@file:OptIn(ExperimentalMaterial3ExpressiveApi::class)

// What gives the two richest styles their character. Expressive: Material's own shapes, turning into one another, joined groups whose corners say what is
// chosen, a second and third colour. Liquid Glass: controls with a sheen, a lit edge and light under the finger. The other four get their plain version here.
package turbonzl.kit

import androidx.annotation.DrawableRes
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.PressInteraction
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.graphics.shapes.Morph
import androidx.graphics.shapes.RoundedPolygon

import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.collectLatest
import kotlin.math.PI
import kotlin.math.sin

/** One of the web client's icons. */
@Composable
fun Glyph(@DrawableRes id: Int, name: String?, modifier: Modifier = Modifier, tint: Color = LocalContentColor.current) = Icon(painterResource(id), name, modifier, tint)

// ---- Expressive: shapes ----

/** Draws a Material shape behind, as far into the next one as `t` says (a spring may go a little past the end), turned by `turn` degrees. */
@Composable
fun Modifier.morph(from: RoundedPolygon, to: RoundedPolygon, fill: Color, turn: () -> Float = { 0f }, t: () -> Float = { 0f }): Modifier {
    val morph = remember(from, to) { Morph(from, to) }
    val path = remember { Path() }
    return drawBehind {
        path.rewind()
        morph.toPath(t().coerceIn(-0.1f, 1.2f), path)
        rotate(turn()) { scale(size.width, size.height, Offset.Zero) { drawPath(path, fill) } }
    }
}

/** A few words or an icon on a Material shape. */
@Composable
fun Badge(shape: RoundedPolygon, fill: Color, size: Dp, turn: () -> Float = { 0f }, content: @Composable BoxScope.() -> Unit) = Box(Modifier.size(size).morph(shape, shape, fill, turn), contentAlignment = Alignment.Center, content = content)

/** Rows come up one after another when a page is opened (Expressive); coming back from a note, the list is simply there. */
class Entrance { var page: Any? = null; var at = 0L; fun open(key: Any) { if (key != page) { page = key; at = System.nanoTime() } }; val fresh get() = System.nanoTime() - at < 400_000_000L }
@Composable
fun Modifier.enter(entrance: Entrance, i: Int): Modifier {
    if (!LocalLook.current.expressive) return this
    val rise = remember { Animatable(if (entrance.fresh && i < 12) 0f else 1f) }
    LaunchedEffect(Unit) { if (rise.value < 1f) { delay(24L * i); rise.animateTo(1f, spring(dampingRatio = 0.7f, stiffness = 420f)) } }
    return graphicsLayer { val g = rise.value; alpha = (g * 1.4f).coerceIn(0f, 1f); translationY = (1f - g) * 34.dp.toPx(); val s = 0.92f + 0.08f * g; scaleX = s; scaleY = s }
}

// ---- Liquid Glass: controls inside a page ----

fun DrawScope.sheen(dark: Boolean) = drawRect(if (dark) Brush.linearGradient(0f to Color.White.copy(alpha = 0.06f), 0.44f to Color.White.copy(alpha = 0.005f), 1f to Color.White.copy(alpha = 0.03f)) else Brush.linearGradient(0f to Color.White.copy(alpha = 0.6f), 0.46f to Color.White.copy(alpha = 0.1f), 1f to Color.White.copy(alpha = 0.32f)))

/**
 * A glass control inside a page: a sheen, a lit edge, and light that starts under the finger and spreads. It does not look through itself: the engine gave that
 * up for buttons too, since a blur for each of them on a page is what makes glass slow. It is tinted with the theme's own surface, never with white in the dark.
 * `tint`: only what matters most is coloured; `wash`: see-through colour, for what is chosen.
 */
@Composable
fun Modifier.glassy(shape: Shape, source: InteractionSource? = null, tint: Color? = null, strength: Float = 1f, wash: Color? = null): Modifier {
    val p = LocalPalette.current
    var at by remember { mutableStateOf(Offset.Zero) }
    val lit = remember { Animatable(0f) }
    if (source != null) LaunchedEffect(source) {
        source.interactions.collectLatest { i ->
            when (i) {
                is PressInteraction.Press -> { at = i.pressPosition; lit.animateTo(1f, tween(90)) }
                // a quick tap is seen too
                is PressInteraction.Release, is PressInteraction.Cancel -> { if (lit.value < 0.8f) lit.animateTo(0.8f, tween(50)); lit.animateTo(0f, tween(420)) }
            }
        }
    }
    val light = if (tint != null) Color.White else if (p.dark) p.accent.mix(Color.White, 0.35f) else p.accent
    val rim = if (p.dark) listOf(Color.White.copy(alpha = 0.30f), Color.White.copy(alpha = 0.07f), Color.White.copy(alpha = 0.16f)) else listOf(Color.White, Color.Black.copy(alpha = 0.07f), Color.Black.copy(alpha = 0.10f))
    return clip(shape).drawBehind {
        if (tint != null) drawRect(Brush.linearGradient(listOf(tint.copy(alpha = 0.96f), tint.copy(alpha = 0.72f)))) else drawRect(wash ?: if (p.dark) p.surface.copy(alpha = (0.50f * strength).coerceAtMost(0.8f)) else Color.White.copy(alpha = (0.5f * strength).coerceAtMost(0.9f)))
        sheen(p.dark)
        val g = lit.value
        if (g > 0f) drawRect(Brush.radialGradient(listOf(light.copy(alpha = (if (p.dark) 0.42f else 0.5f) * g), light.copy(alpha = 0.10f * g), light.copy(alpha = 0f)), at, size.maxDimension * (0.35f + 0.65f * g)))
    }.border(1.dp, Brush.verticalGradient(rim), shape)
}

// ---- the same controls in every style ----

/** A round button with an icon. Expressive: a soft square that tightens under the finger; `strong`: it is on. */
@Composable
fun IconKey(@DrawableRes icon: Int, name: String, modifier: Modifier = Modifier, size: Dp = 44.dp, on: Boolean = false, bare: Boolean = false, ink: Color? = null, shape: RoundedCornerShape? = null, onClick: () -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val r by animateDpAsState(if (pressed) 8.dp else if (on) size / 2 else size * 0.34f, spring(dampingRatio = 0.6f, stiffness = 800f), label = "key")
    val face = when {
        l.expressive -> Modifier.clip(if (pressed || shape == null) RoundedCornerShape(r.coerceAtLeast(0.dp)) else shape).background(if (on) p.accent else if (bare) Color.Transparent else p.ex.sc)
        l.glass && !bare -> Modifier.glassy(shape ?: RoundedCornerShape(100.dp), source, if (on) p.accent else null)
        else -> Modifier.clip(shape ?: RoundedCornerShape(minOf(l.control, size / 2))).background(if (on && l.tab == Tab.PILL) p.accent.copy(alpha = 0.24f) else Color.Transparent)
    }
    Box(modifier.squeeze(source, if (l.glass) 0.88f else 0.94f).size(size).then(face).clickable(source, if (l.tab == Tab.PILL) null else androidx.compose.foundation.LocalIndication.current, role = Role.Button, onClick = onClick), contentAlignment = Alignment.Center) {
        val colour = ink ?: when { on && l.tab == Tab.PILL && !(bare && l.glass) -> p.accentInk; on -> p.accent; l.expressive && !bare -> p.ex.onSc; bare -> p.muted; else -> p.fg }
        Glyph(icon, name, Modifier.size(size * 0.46f), colour)
    }
}

/** `wide`: its share of the row. */
class Seg(val label: String, val on: Boolean, val wide: Float = 1f, val run: () -> Unit)

/** A few choices side by side. Expressive: a joined group, where the chosen one is round and the pressed one takes room from the others. Liquid Glass: a track of glass with a drop that glides. */
@Composable
fun Segments(items: List<Seg>, modifier: Modifier = Modifier) {
    val p = LocalPalette.current
    val l = LocalLook.current
    when {
        l.expressive -> Row(modifier.fillMaxWidth().height(48.dp), horizontalArrangement = Arrangement.spacedBy(3.dp)) {
            items.forEachIndexed { i, s ->
                val source = remember { MutableInteractionSource() }
                val pressed by source.collectIsPressedAsState()
                val fast = spring<Dp>(dampingRatio = 0.6f, stiffness = 800f)
                val inner = if (pressed) 6.dp else if (s.on) 24.dp else 10.dp
                val start by animateDpAsState(if (i == 0 && !pressed) 24.dp else inner, fast, label = "start")
                val end by animateDpAsState(if (i == items.lastIndex && !pressed) 24.dp else inner, fast, label = "end")
                val w by animateFloatAsState(s.wide * (if (pressed) 1.22f else if (s.on) 1.08f else 1f), spring(dampingRatio = 0.6f, stiffness = 500f), label = "wide")
                val fill by animateColorAsState(if (s.on) p.accent else p.ex.s2, label = "fill")
                val a = start.coerceAtLeast(0.dp); val b = end.coerceAtLeast(0.dp)
                Box(Modifier.weight(w.coerceAtLeast(0.2f)).fillMaxHeight().clip(RoundedCornerShape(a, b, b, a)).background(fill).selectable(s.on, source, null, role = Role.Tab, onClick = s.run).padding(horizontal = 6.dp), contentAlignment = Alignment.Center) {
                    Text(s.label, color = if (s.on) p.accentInk else p.ex.onSc, style = MaterialTheme.typography.labelLarge, fontWeight = if (s.on) FontWeight.ExtraBold else FontWeight.SemiBold, maxLines = 1, softWrap = false, overflow = TextOverflow.Ellipsis)
                }
            }
        }
        l.glass -> BoxWithConstraints(modifier.fillMaxWidth().height(44.dp).glassy(RoundedCornerShape(100.dp), strength = 0.5f).padding(3.dp)) {
            val all = items.sumOf { it.wide.toDouble() }.toFloat()
            val on = items.indexOfFirst { it.on }
            val at by animateDpAsState(maxWidth * (items.take(on.coerceAtLeast(0)).sumOf { it.wide.toDouble() }.toFloat() / all), spring(dampingRatio = 0.72f, stiffness = 420f), label = "at")
            val wide by animateDpAsState(maxWidth * ((items.getOrNull(on)?.wide ?: 1f) / all), spring(dampingRatio = 0.6f, stiffness = 420f), label = "wide")
            if (on >= 0) Box(Modifier.offset(x = at).width(wide.coerceAtLeast(0.dp)).fillMaxHeight().glassy(RoundedCornerShape(100.dp), wash = p.accent.copy(alpha = if (p.dark) 0.34f else 0.22f)))
            Row(Modifier.fillMaxSize()) {
                for (s in items) {
                    val source = remember { MutableInteractionSource() }
                    Box(Modifier.weight(s.wide).fillMaxHeight().squeeze(source, 0.92f).selectable(s.on, source, null, role = Role.Tab, onClick = s.run).padding(horizontal = 6.dp), contentAlignment = Alignment.Center) {
                        Text(s.label, color = if (s.on) p.fg else p.fg.copy(alpha = 0.72f), style = MaterialTheme.typography.labelLarge, fontWeight = if (s.on) FontWeight.Bold else FontWeight.Medium, maxLines = 1, softWrap = false, overflow = TextOverflow.Ellipsis)
                    }
                }
            }
        }
        else -> Row(modifier, horizontalArrangement = Arrangement.spacedBy(6.dp)) { for (s in items) Chip(s.label, s.on, Modifier.weight(s.wide), onClick = s.run) }
    }
}

/** What is ticked or chosen. Expressive: the square bursts into a cookie as it is ticked. */
@Composable
fun Mark(on: Boolean) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val grow by animateFloatAsState(if (on) 1f else 0f, spring(dampingRatio = if (l.expressive) 0.5f else 0.45f, stiffness = if (l.expressive) 320f else 500f), label = "tick")
    val shape = RoundedCornerShape(l.tick)
    Box(Modifier.size(28.dp), contentAlignment = Alignment.Center) {
        when {
            l.expressive -> {
                if (grow < 0.5f) Box(Modifier.size(22.dp).border(2.dp, p.fg.copy(alpha = 0.6f), shape))
                Box(Modifier.size(28.dp).graphicsLayer { val s = 0.5f + 0.5f * grow; scaleX = s; scaleY = s; alpha = (grow * 3f).coerceIn(0f, 1f) }.morph(MaterialShapes.Square, MaterialShapes.Cookie9Sided, p.accent, { 120f * grow }) { grow }, contentAlignment = Alignment.Center) { Icon(Icons.Filled.Check, null, Modifier.size(18.dp), tint = p.accentInk) }
            }
            l.glass -> {
                Box(Modifier.size(23.dp).glassy(shape, strength = 1.4f).border(1.dp, if (p.dark) Color.White.copy(alpha = 0.30f) else Color.Black.copy(alpha = 0.28f), shape))
                Box(Modifier.size(23.dp).graphicsLayer { scaleX = grow; scaleY = grow; alpha = grow.coerceIn(0f, 1f) }.glassy(shape, tint = p.accent), contentAlignment = Alignment.Center) { Icon(Icons.Filled.Check, null, Modifier.size(17.dp), tint = p.accentInk) }
            }
            else -> {
                Box(Modifier.size(22.dp).border(2.dp, if (on) l.tickInk(p).takeIf { l.id == "wired" } ?: l.tickFill(p) else p.muted, shape))
                Box(Modifier.size(22.dp).graphicsLayer { scaleX = grow; scaleY = grow; alpha = grow.coerceIn(0f, 1f) }.clip(shape).background(l.tickFill(p)), contentAlignment = Alignment.Center) { Icon(Icons.Filled.Check, null, tint = l.tickInk(p), modifier = Modifier.size(17.dp)) }
            }
        }
    }
}

/** One of a list, each on its own line. Expressive: joined tiles, the chosen one round and coloured. */
@Composable
fun <T> Choices(all: List<T>, chosen: T, label: (T) -> String, choose: (T) -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    Column(verticalArrangement = Arrangement.spacedBy(if (l.expressive) 3.dp else 0.dp)) {
        all.forEachIndexed { i, t ->
            val on = t == chosen
            val top by animateDpAsState(if (on) 26.dp else if (i == 0) 20.dp else 6.dp, spring(dampingRatio = 0.6f, stiffness = 800f), label = "top")
            val end by animateDpAsState(if (on) 26.dp else if (i == all.lastIndex) 20.dp else 6.dp, spring(dampingRatio = 0.6f, stiffness = 800f), label = "end")
            val a = top.coerceAtLeast(0.dp); val b = end.coerceAtLeast(0.dp)
            val fill by animateColorAsState(if (on) p.ex.pc else p.ex.s2, label = "fill")
            Row(Modifier.fillMaxWidth().then(if (l.expressive) Modifier.clip(RoundedCornerShape(a, a, b, b)).background(fill) else Modifier.clip(RoundedCornerShape(minOf(l.card, 12.dp)))).selectable(on, role = Role.RadioButton) { choose(t) }.heightIn(min = 50.dp).padding(horizontal = if (l.expressive) 14.dp else 4.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                Mark(on); Text(label(t), style = MaterialTheme.typography.bodyMedium, color = if (on && l.expressive) p.ex.onPc else p.fg)
            }
        }
    }
}

/**
 * The order of a list as one small control: what it is sorted by (`label`; pressing it opens the menu of `items`), joined to the button that turns it round (`up`: small to large).
 * `change` and `turnRound` are what a screen reader calls the two.
 */
@Composable
fun OrderPill(label: String, up: Boolean, items: List<MenuItem>, change: String, turnRound: String, turn: () -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val menus = LocalMenus.current
    val spot = remember { Spot() }
    val left = remember { MutableInteractionSource() }
    val right = remember { MutableInteractionSource() }
    val open = menus.open?.key == "order"
    val tight by left.collectIsPressedAsState()
    val tight2 by right.collectIsPressedAsState()
    val mid by animateDpAsState(if (open || tight || tight2) 4.dp else 8.dp, spring(dampingRatio = 0.6f, stiffness = 800f), label = "mid")
    val m = mid.coerceAtLeast(0.dp)
    val way by animateFloatAsState(if (up) 0f else 180f, spring(dampingRatio = 0.6f, stiffness = 420f), label = "way")
    val flip by animateFloatAsState(if (open) 180f else 0f, spring(dampingRatio = 0.7f, stiffness = 500f), label = "open")
    fun side(first: Boolean): Modifier {
        val shape = if (first) RoundedCornerShape(20.dp, m, m, 20.dp) else RoundedCornerShape(m, 20.dp, 20.dp, m)
        return if (l.expressive) Modifier.clip(shape).background(if (first) p.ex.sc else p.ex.s2) else Modifier
    }
    val line = l.tonalLine(p)
    val r = RoundedCornerShape(minOf(l.control, 20.dp))
    val whole = when { l.expressive -> Modifier; l.glass -> Modifier.lent("order").glassy(r, left); else -> Modifier.clip(r).background(l.tonal(p)).then(if (line != null) Modifier.border(1.dp, line, r) else Modifier) }
    val ink = if (l.expressive) p.ex.onSc else p.fg
    val name: @Composable (Modifier) -> Unit = { m2 ->
        Row(m2.padding(start = 14.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(label, style = MaterialTheme.typography.labelLarge, color = ink, maxLines = 1)
            Glyph(R.drawable.kit_chevron_down, null, Modifier.size(16.dp).graphicsLayer { rotationZ = flip }, if (l.expressive) ink else p.muted)
        }
    }
    val arrow: @Composable () -> Unit = {
        if (!l.expressive) Box(Modifier.width(1.dp).height(20.dp).background(p.fg.copy(alpha = 0.18f)))
        Box(Modifier.width(42.dp).fillMaxHeight(), contentAlignment = Alignment.Center) { Glyph(R.drawable.kit_arrow_up, null, Modifier.size(17.dp).graphicsLayer { rotationZ = way }, ink) }
    }
    Row(Modifier.spot(spot).height(38.dp).then(whole), horizontalArrangement = Arrangement.spacedBy(if (l.expressive) 2.dp else 0.dp), verticalAlignment = Alignment.CenterVertically) {
        name(Modifier.fillMaxHeight().then(side(true)).clickable(left, null, role = Role.DropdownList) {
            menus.open = MenuSpec(spot.rect, items, key = "order", glassy = true, face = { Row(Modifier.fillMaxSize(), verticalAlignment = Alignment.CenterVertically) { name(Modifier); arrow() } })
        }.semantics { contentDescription = change })
        Row(Modifier.fillMaxHeight().then(side(false)).clickable(right, null, role = Role.Button, onClick = turn).semantics { contentDescription = turnRound }, verticalAlignment = Alignment.CenterVertically) { arrow() }
    }
}

/** One choice of a few on a line of its own: what it is about, and a button that opens the menu of the style. */
@Composable
fun <T> Pick(label: String, all: List<T>, chosen: T, name: (T) -> String, icon: (T) -> Int?, choose: (T) -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val menus = LocalMenus.current
    val spot = remember { Spot() }
    val source = remember { MutableInteractionSource() }
    val key = "pick:$label"
    val line = l.tonalLine(p)
    val r = RoundedCornerShape(minOf(l.control, 20.dp))
    val ink = if (l.expressive) p.ex.onSc else p.fg
    val face: @Composable () -> Unit = {
        Row(Modifier.fillMaxHeight().padding(start = 14.dp, end = 10.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(7.dp)) {
            icon(chosen)?.let { Glyph(it, null, Modifier.size(16.dp), ink) }
            Text(name(chosen), style = MaterialTheme.typography.labelLarge, color = ink, maxLines = 1)
            Glyph(R.drawable.kit_chevron_down, null, Modifier.size(16.dp), if (l.expressive) ink else p.muted)
        }
    }
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(label, Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium)
        Box(Modifier.spot(spot).squeeze(source, 0.95f).height(40.dp).then(if (l.glass) Modifier.lent(key).glassy(r, source) else Modifier.clip(r).background(if (l.expressive) p.ex.sc else l.tonal(p)).then(if (line != null) Modifier.border(1.dp, line, r) else Modifier))
            .clickable(source, null, role = Role.DropdownList) { menus.open = MenuSpec(spot.rect, all.map { t -> MenuItem(name(t), on = t == chosen, icon = icon(t)) { choose(t) } }, key = key, glassy = true, face = face) }.semantics { contentDescription = "$label: ${name(chosen)}" }) { face() }
    }
}

/** How far along something is: a wave in Expressive, a line in the others. */
@Composable
fun Along(value: Float, modifier: Modifier = Modifier) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val path = remember { Path() }
    Canvas(modifier.fillMaxWidth().height(10.dp)) {
        val mid = size.height / 2; val thick = 4.dp.toPx(); val end = size.width * value.coerceIn(0f, 1f)
        val rest = p.fg.copy(alpha = 0.16f)
        if (!l.expressive) {
            val cap = if (l.card.value > 0f) StrokeCap.Round else StrokeCap.Butt
            drawLine(rest, Offset(thick / 2, mid), Offset(size.width - thick / 2, mid), thick, cap)
            if (end > thick) drawLine(p.accent, Offset(thick / 2, mid), Offset(end - thick / 2, mid), thick, cap)
            return@Canvas
        }
        // the engine's wave: 4 thick, a gap before the rest, a dot at the very end; the length suits a line this short
        val gap = 8.dp.toPx(); val wave = 20.dp.toPx(); val high = 2.2.dp.toPx()
        path.rewind(); path.moveTo(thick / 2, mid)
        var x = thick / 2; while (x < end - thick / 2) { x = minOf(x + 2f, end - thick / 2); path.lineTo(x, mid + high * sin((x - thick / 2) / wave * 2 * PI.toFloat())) }
        drawPath(path, p.accent, style = Stroke(thick, cap = StrokeCap.Round))
        if (end + gap < size.width - thick / 2) drawLine(p.ex.sc, Offset(end + gap, mid), Offset(size.width - thick / 2, mid), thick, StrokeCap.Round)
        drawCircle(p.accent, thick / 2, Offset(size.width - thick / 2, mid))
    }
}

/** Nothing here: an icon on something of the style's own, and why. */
@Composable
fun Blank(@DrawableRes icon: Int, text: String) {
    val p = LocalPalette.current
    val l = LocalLook.current
    Column(Modifier.fillMaxWidth().padding(vertical = 44.dp, horizontal = 24.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(18.dp)) {
        when {
            l.expressive -> {
                val turn by rememberInfiniteTransition(label = "blank").animateFloat(0f, 360f, infiniteRepeatable(tween(24000, easing = LinearEasing)), label = "turn")
                Badge(MaterialShapes.Cookie12Sided, p.ex.tc, 124.dp, { turn }) { Glyph(icon, null, Modifier.size(46.dp), p.ex.onTc) }
            }
            l.glass -> Box(Modifier.size(104.dp).glassy(RoundedCornerShape(100.dp)), contentAlignment = Alignment.Center) { Glyph(icon, null, Modifier.size(42.dp), p.fg) }
            else -> Glyph(icon, null, Modifier.size(44.dp), p.muted)
        }
        Text(text, color = p.muted, style = MaterialTheme.typography.bodyLarge, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
    }
}
