@file:OptIn(ExperimentalMaterial3ExpressiveApi::class)

// What gives the two richest styles their character. Expressive: Material's own shapes, turning into one another, joined groups whose corners say what is
// chosen, a second and third colour. Liquid Glass: controls with a sheen, a lit edge and light under the finger. The other four get their plain version here.
package turbonzl.kit

import turbonzl.kit.liquid.lean
import turbonzl.kit.liquid.InteractiveHighlight
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.graphics.drawOutline
import androidx.compose.ui.draw.drawWithCache
import android.os.Build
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

/** How much surface the glass of controls needs where they lie on a sheet and not on the page. */
internal val LocalVeil = staticCompositionLocalOf { 0f }

/**
 * A glass control inside a page, after LiquidButton in Backdrop's catalog (Apache 2.0, liquid/LICENSE): clear glass that shows what lies behind the page, vivid
 * and bent at its edge (Ground.kt). With a `source` it is a button: under the finger it grows a little, lights up, leans after the finger and stretches.
 * Before Android 13, and in a shape the lens has no sum for, a sheen is painted instead.
 * `tint`: only what matters most is coloured; `wash`: see-through colour, for what is chosen; `strength`: how much of the theme's surface is in the glass, for a
 * track or a label, which are not buttons.
 */
@Composable
fun Modifier.glassy(shape: Shape, source: InteractionSource? = null, tint: Color? = null, strength: Float = 0f, wash: Color? = null): Modifier {
    val p = LocalPalette.current
    val scope = rememberCoroutineScope()
    val finger = if (source != null) (if (tint != null) Color.White else if (p.dark) p.accent.mix(Color.White, 0.35f) else p.accent).let { light -> remember(scope, light) { InteractiveHighlight(scope, light) } } else null
    val ground = LocalGround.current
    val veil = LocalVeil.current
    var where by remember { mutableStateOf(Offset.Zero) }
    val surface = if (p.dark) p.surface else Color.White
    val fill = wash ?: surface.copy(alpha = maxOf((0.40f * strength).coerceAtMost(0.8f), veil))
    val painted = wash ?: surface.copy(alpha = 0.50f * maxOf(strength, 0.6f).coerceAtMost(1.6f))
    val rim = if (p.dark) listOf(Color.White.copy(alpha = 0.30f), Color.White.copy(alpha = 0.07f), Color.White.copy(alpha = 0.16f)) else listOf(Color.White, Color.Black.copy(alpha = 0.07f), Color.Black.copy(alpha = 0.10f))
    val glass = Modifier.clip(shape).onGloballyPositioned { where = it.positionInRoot() }.drawWithCache {
        val outline = shape.createOutline(size, layoutDirection, this)
        val radii = corners(outline)
        val line = Brush.verticalGradient(rim)
        onDrawBehind {
            val picture = ground?.picture
            if (Build.VERSION.SDK_INT >= 33 && ground != null && picture != null && radii != null) {
                pane(ground, picture, where, radii, fill, tint ?: Color.Transparent, if (tint != null) 0f else 0.35f, p.dark, finger?.pressProgress?.coerceIn(0f, 1f) ?: 0f)
                if (!p.dark) drawOutline(outline, Color.Black.copy(alpha = 0.14f), style = Stroke(1.dp.toPx()))
            } else {
                if (tint != null) drawRect(Brush.linearGradient(listOf(tint.copy(alpha = 0.96f), tint.copy(alpha = 0.72f)))) else drawRect(painted)
                sheen(p.dark); drawOutline(outline, line, style = Stroke(2.dp.toPx()))
            }
        }
    }
    return if (finger == null) then(glass) else graphicsLayer { finger.lean(this) }.then(glass).then(finger.modifier).then(finger.gestureModifier)
}

// ---- the same controls in every style ----

/** Where a button stands in a joined row (`many` of them); `on`: which are on. */
class Joined(val held: Held, val i: Int, val many: Int, val on: (Int) -> Boolean = { false })

/**
 * The corner a joined button (Expressive) turns to its neighbour: tight under the finger, round when it is on, and round too when the neighbour is held or on, so
 * that the row moves as one. `beside`: the neighbour, outside the row at its ends, where the corner is `end`.
 */
internal fun Joined.corner(beside: Int, round: Dp, end: Dp = round): Dp = when { held.at == i -> 6.dp; on(i) -> round; beside !in 0 until many -> end; held.at == beside -> 20.dp; on(beside) -> 16.dp; else -> 8.dp }.coerceAtMost(round)

/** A round button with an icon. Expressive: a soft square that tightens under the finger, or one of a row (`joined`). `on`: it shows a state that is on, and then `filled` is its icon: what is on is filled, never an outline. Not `enabled`, it keeps its place, faded. */
@Composable
fun IconKey(@DrawableRes icon: Int, name: String, modifier: Modifier = Modifier, size: Dp = 44.dp, on: Boolean = false, bare: Boolean = false, ink: Color? = null, shape: RoundedCornerShape? = null, @DrawableRes filled: Int? = null, joined: Joined? = null, enabled: Boolean = true, onClick: () -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val r by animateDpAsState(if (pressed) 8.dp else if (on) size / 2 else size * 0.34f, spring(dampingRatio = 0.6f, stiffness = 800f), label = "key")
    val quick = spring<Dp>(dampingRatio = 0.6f, stiffness = 800f)
    val a by animateDpAsState(joined?.let { it.corner(it.i - 1, size / 2) } ?: 0.dp, quick, label = "a")
    val b by animateDpAsState(joined?.let { it.corner(it.i + 1, size / 2) } ?: 0.dp, quick, label = "b")
    val face = when {
        l.expressive && joined != null -> (if (enabled) Modifier.held(joined.held, joined.i) else Modifier).clip(RoundedCornerShape(a.coerceAtLeast(0.dp), b.coerceAtLeast(0.dp), b.coerceAtLeast(0.dp), a.coerceAtLeast(0.dp))).background(if (on) p.accent else p.ex.sc)
        l.expressive -> Modifier.clip(if (pressed || shape == null) RoundedCornerShape(r.coerceAtLeast(0.dp)) else shape).background(if (on) p.accent else if (bare) Color.Transparent else p.ex.sc)
        l.glass && !bare -> Modifier.glassy(shape ?: RoundedCornerShape(100.dp), if (enabled) source else null, if (on) p.accent else null)
        else -> Modifier.clip(shape ?: RoundedCornerShape(minOf(l.control, size / 2))).background(if (on && l.tab == Tab.PILL) p.accent.copy(alpha = 0.24f) else Color.Transparent)
    }
    Box(modifier.then(if (l.glass && !bare) Modifier else Modifier.squeeze(source, if (l.glass) 0.88f else 0.94f)).size(size).graphicsLayer { alpha = if (enabled) 1f else 0.3f }.then(face).clickable(source, if (l.tab == Tab.PILL) null else androidx.compose.foundation.LocalIndication.current, enabled, role = Role.Button, onClick = onClick), contentAlignment = Alignment.Center) {
        val colour = ink ?: when { on && l.tab == Tab.PILL && !(bare && l.glass) -> p.accentInk; on -> p.accent; l.expressive && !bare -> p.ex.onSc; bare -> p.muted; else -> p.fg }
        Glyph(if (on && filled != null) filled else icon, name, Modifier.size(size * 0.46f), colour)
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
            val held = remember { Held() }
            items.forEachIndexed { i, s ->
                val source = remember { MutableInteractionSource() }
                val pressed = held.at == i
                val place = Joined(held, i, items.size) { items[it].on }
                val fast = spring<Dp>(dampingRatio = 0.6f, stiffness = 800f)
                val start by animateDpAsState(place.corner(i - 1, 24.dp), fast, label = "start")
                val end by animateDpAsState(place.corner(i + 1, 24.dp), fast, label = "end")
                val w by animateFloatAsState(s.wide * (if (pressed) 1.22f else if (s.on) 1.08f else 1f), spring(dampingRatio = 0.6f, stiffness = 500f), label = "wide")
                val fill by animateColorAsState(if (s.on) p.accent else p.ex.s2, label = "fill")
                val a = start.coerceAtLeast(0.dp); val b = end.coerceAtLeast(0.dp)
                Box(Modifier.weight(w.coerceAtLeast(0.2f)).fillMaxHeight().held(held, i).clip(RoundedCornerShape(a, b, b, a)).background(fill).selectable(s.on, source, null, role = Role.Tab, onClick = s.run).padding(horizontal = 6.dp), contentAlignment = Alignment.Center) {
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
                Box(Modifier.size(23.dp).glassy(shape, strength = 1.2f).border(1.dp, if (p.dark) Color.White.copy(alpha = 0.30f) else Color.Black.copy(alpha = 0.28f), shape))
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
    val held = remember { Held() }
    val now = all.indexOf(chosen)
    Column(verticalArrangement = Arrangement.spacedBy(if (l.expressive) 3.dp else 0.dp)) {
        all.forEachIndexed { i, t ->
            val on = t == chosen
            val place = Joined(held, i, all.size) { it == now }
            val top by animateDpAsState(place.corner(i - 1, 24.dp), spring(dampingRatio = 0.6f, stiffness = 800f), label = "top")
            val end by animateDpAsState(place.corner(i + 1, 24.dp), spring(dampingRatio = 0.6f, stiffness = 800f), label = "end")
            val a = top.coerceAtLeast(0.dp); val b = end.coerceAtLeast(0.dp)
            val fill by animateColorAsState(if (on) p.ex.pc else p.ex.s2, label = "fill")
            Row(Modifier.fillMaxWidth().then(if (l.expressive) Modifier.held(held, i).clip(RoundedCornerShape(a, a, b, b)).background(fill) else Modifier.clip(RoundedCornerShape(minOf(l.card, 12.dp)))).selectable(on, role = Role.RadioButton) { choose(t) }.heightIn(min = 50.dp).padding(horizontal = if (l.expressive) 14.dp else 4.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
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
    val held = remember { Held() }
    val mid by animateDpAsState(if (open || held.at >= 0) 18.dp else 8.dp, spring(dampingRatio = 0.6f, stiffness = 800f), label = "mid")
    // the held half tightens, and the other rounds towards it
    val a by animateDpAsState(if (held.at == 0) 4.dp else mid, spring(dampingRatio = 0.6f, stiffness = 800f), label = "a")
    val b by animateDpAsState(if (held.at == 1) 4.dp else mid, spring(dampingRatio = 0.6f, stiffness = 800f), label = "b")
    val way by animateFloatAsState(if (up) 0f else 180f, spring(dampingRatio = 0.6f, stiffness = 420f), label = "way")
    val flip by animateFloatAsState(if (open) 180f else 0f, spring(dampingRatio = 0.7f, stiffness = 500f), label = "open")
    @Composable
    fun side(first: Boolean): Modifier {
        val shape = if (first) a.coerceAtLeast(0.dp).let { RoundedCornerShape(20.dp, it, it, 20.dp) } else b.coerceAtLeast(0.dp).let { RoundedCornerShape(it, 20.dp, 20.dp, it) }
        return if (l.expressive) Modifier.held(held, if (first) 0 else 1).clip(shape).background(if (first) p.ex.sc else p.ex.s2) else Modifier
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
        Box(Modifier.spot(spot).then(if (l.glass) Modifier else Modifier.squeeze(source, 0.95f)).height(40.dp).then(if (l.glass) Modifier.lent(key).glassy(r, source) else Modifier.clip(r).background(if (l.expressive) p.ex.sc else l.tonal(p)).then(if (line != null) Modifier.border(1.dp, line, r) else Modifier))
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
