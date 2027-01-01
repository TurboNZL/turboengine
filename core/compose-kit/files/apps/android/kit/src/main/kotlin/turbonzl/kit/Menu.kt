// The menus: one for holding an item, the dots, the order of a list and the editor. Drawn in the window itself (not as a popup of its own), so that in
// Liquid Glass they are real glass over the page. Each style opens them its own way, after the engine's .bt-menu rules.
package turbonzl.kit

import android.graphics.BlurMaskFilter
import android.os.Build
import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.LocalIndication
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.MotionDurationScale
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.ClipOp
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.RectangleShape
import androidx.compose.ui.graphics.nativePaint
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.DpSize
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.unit.toSize
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.selection.toggleable
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import com.kyant.backdrop.backdrops.LayerBackdrop
import com.kyant.backdrop.drawBackdrop
import com.kyant.backdrop.effects.blur
import com.kyant.backdrop.effects.vibrancy
import com.kyant.backdrop.isRenderEffectSupported
import kotlinx.coroutines.delay
import kotlin.math.roundToInt

/**
 * `group`: a line above it. `run` happens as the menu closes. With `switch` or `count` the menu stays open, and new lines come from [MenuSpec.live]. With `under` those
 * take the menu's place, and a line leads back.
 */
class MenuItem(val label: String, val bad: Boolean = false, val on: Boolean = false, val group: Boolean = false, val icon: Int? = null, val switch: Boolean? = null, val count: MenuCount? = null, val under: List<MenuItem> = emptyList(), val run: () -> Unit)
/** A number with less and more; one that is null is at its end. */
class MenuCount(val text: String, val lessName: String, val moreName: String, val less: (() -> Unit)?, val more: (() -> Unit)?)

/** `from`: what was pressed, in the window (a point for a held finger). `face`: what lies on the button, drawn again on the glass while it fades into the menu; `glassy`: the button is glass of its own. `live`: the lines as they are now, for a menu that stays open while something in it changes. `tint`: the colour of the button's glass, where it has one: the menu keeps it. */
class MenuSpec(val from: Rect, val items: List<MenuItem>, val title: String = "", val key: String = "", val glassy: Boolean = false, val face: (@Composable () -> Unit)? = null, val tint: Color? = null, val live: (() -> List<MenuItem>)? = null)

/** `worn`: the key of the menu whose glass now lies over its button; the button hides its own meanwhile. */
class Menus { var open by mutableStateOf<MenuSpec?>(null); var worn by mutableStateOf("") }
val LocalMenus = staticCompositionLocalOf { Menus() }

/** Remembers where something is in the window, for a menu that opens from it. */
class Spot { var rect = Rect.Zero }
fun Modifier.spot(spot: Spot) = onGloballyPositioned { spot.rect = Rect(it.positionInRoot(), it.size.toSize()) }
/** a button hides while the menu's glass wears its face */
@Composable
fun Modifier.lent(key: String): Modifier { val menus = LocalMenus.current; return graphicsLayer { alpha = if (menus.worn == key) 0f else 1f } }

/** Remembers where the finger last went down, for a menu that opens at the finger. */
class Finger { var at = Offset.Zero }
fun Modifier.follow(finger: Finger, down: () -> Unit = {}) = pointerInput(finger) { awaitEachGesture { finger.at = awaitFirstDown(requireUnconsumed = false, pass = PointerEventPass.Initial).position; down() } }

@Composable
fun MenuHost(menus: Menus, behind: LayerBackdrop) {
    val spec = menus.open
    var shown by remember { mutableStateOf<MenuSpec?>(null) }
    val look = LocalLook.current
    val density = LocalDensity.current
    // what the keyboard leaves of the screen
    val keyboard = WindowInsets.ime.getBottom(density)
    LaunchedEffect(spec) { if (spec != null) shown = spec }
    val now = shown ?: return
    var inside by remember(now) { mutableStateOf<String?>(null) }; val all = now.live?.invoke() ?: now.items; val group = all.firstOrNull { it.under.isNotEmpty() && it.label == inside }; val items = group?.under ?: all
    BackHandler(spec != null) { if (group != null) inside = null else menus.open = null }
    BoxWithConstraints(Modifier.fillMaxSize()) {
        if (spec != null) Box(Modifier.fillMaxSize().clickable(remember { MutableInteractionSource() }, null) { menus.open = null })
        val d = density.density
        val edge = 10 * d; val gap = (if (look.glass) 10 else 6) * d
        val w = constraints.maxWidth.toFloat(); val top = with(density) { WindowInsets.statusBars.getTop(this) } + 6 * d
        val end = constraints.maxHeight - maxOf(keyboard.toFloat(), WindowInsets.navigationBars.getBottom(density).toFloat()) - edge
        // in glass the menu grows over its button, corner on corner, as if the button had become it; a flat look hangs it beside the button
        val out = (if (look.glass) 4 else 0) * d
        val under = if (look.glass) now.from.top - out else now.from.bottom + gap; val over = if (look.glass) now.from.bottom + out else now.from.top - gap
        val below = end - under; val above = over - top
        var size by remember(now) { mutableStateOf(IntSize.Zero) }
        // as tall as the roomier side allows, then it scrolls
        val most = maxOf(below, above, 120 * d)
        val down = size.height <= below || below >= above
        val wide = 236 * d
        // towards the middle of the screen from what was pressed
        val x = (if (now.from.center.x > w / 2) now.from.right + out - wide else now.from.left - out).coerceIn(edge, maxOf(edge, w - wide - edge))
        val y = (if (down) under else over - size.height).coerceIn(top, maxOf(top, end - size.height))
        val panel = Rect(x, y, x + wide, y + size.height)
        val ends: () -> Unit = { shown = null }
        val held = remember(now, group == null) { Held() }; val first = if (group != null) 1 else 0
        val rows: @Composable (Modifier, (Int) -> Float) -> Unit = { m, arrived ->
            Column(Modifier.offset { IntOffset(x.roundToInt(), y.roundToInt()) }.width(236.dp).heightIn(max = with(density) { most.toDp() }).onSizeChanged { size = it }.then(m).pointerInput(Unit) { awaitEachGesture { awaitFirstDown() } }.verticalScroll(rememberScrollState()).padding(if (look.glass) 7.dp else if (look.expressive) 8.dp else 4.dp), verticalArrangement = Arrangement.spacedBy(if (look.expressive) 2.dp else 0.dp)) {
                if (now.title.isNotEmpty()) Text(now.title, Modifier.graphicsLayer { alpha = arrived(0) }.padding(horizontal = 12.dp, vertical = 8.dp), style = MaterialTheme.typography.labelMedium, color = LocalPalette.current.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                key(inside) {
                    val back = LocalWords.current.back
                    if (group != null) MenuRow(MenuItem(group.label, icon = R.drawable.kit_arrow_left) {}, now, Joined(held, 0, items.size + 1), "$back, ${group.label}", { inside = null }) { arrived(0) }
                    items.forEachIndexed { i, item -> MenuRow(item, now, Joined(held, i + first, items.size + first) { items.getOrNull(it - first)?.on == true }, null, { if (item.under.isNotEmpty()) inside = item.label else { if (item.switch == null) menus.open = null; item.run() } }) { arrived(i + first) } }
                }
            }
        }
        if (look.glass) GlassMenu(menus, now, spec != null, panel.takeIf { size != IntSize.Zero }, Rect(0f, 0f, w, constraints.maxHeight.toFloat()), behind, ends, rows) else PlainMenu(now, spec != null, panel, ends, rows)
    }
}

/** Liquid Glass: the button's own glass turns into the menu, and back into the button (Goo.kt). */
@Composable
private fun GlassMenu(menus: Menus, now: MenuSpec, open: Boolean, panel: Rect?, screen: Rect, behind: LayerBackdrop, ends: () -> Unit, rows: @Composable (Modifier, (Int) -> Float) -> Unit) {
    val p = LocalPalette.current
    val look = LocalLook.current
    val density = LocalDensity.current
    val goo = remember(now, panel != null) { panel?.let { Goo(now.from, it, with(density) { look.menu.toPx() }, density.density, now.glassy) } }
    LaunchedEffect(goo, open) {
        if (goo == null) return@LaunchedEffect
        val still = coroutineContext[MotionDurationScale]?.scaleFactor == 0f
        if (open) { menus.worn = now.key; goo.open(still) } else { goo.close(still); menus.worn = ""; ends() }
    }
    DisposableEffect(now) { onDispose { if (menus.worn == now.key) menus.worn = "" } }
    LaunchedEffect(panel) { if (goo != null && panel != null && goo.panel != panel) { goo.panel = panel; goo.settle() } }
    if (goo != null) {
        val room = remember(goo, panel, screen) { goo.room.intersect(screen) }
        // the fill, blur, bend and edge of the dialog in Backdrop's catalog; that the text stays readable is the lens's work, which calms what is too bright behind it
        val lens = Build.VERSION.SDK_INT >= 33
        // on a dark page it is a shade lighter than what is behind
        val clear = if (lens) thin(p) else if (isRenderEffectSupported()) 0.62f else 0.96f
        val plain = if (p.dark) lerp(p.surface, Color.White, 0.08f) else p.surface
        // a coloured button's menu is the same coloured glass, thicker than clear glass so that the words keep their contrast
        val fill = now.tint?.let { lerp(p.surface, it, 0.34f).copy(alpha = maxOf(clear, if (p.dark) 0.55f else 0.68f)) } ?: plain.copy(alpha = clear)
        // the edge catches the light from above
        val rim = Brush.verticalGradient(if (p.dark) listOf(Color.White.copy(alpha = if (lens) 0.45f else 0.50f), Color.White.copy(alpha = if (lens) 0.12f else 0.30f), Color.White.copy(alpha = if (lens) 0.20f else 0.34f)) else listOf(Color.White, Color.Black.copy(alpha = 0.08f), Color.Black.copy(alpha = 0.12f)), 0f, room.height)
        val shade = remember { Paint() }
        val size = with(density) { DpSize(room.width.toDp(), room.height.toDp()) }
        Box(Modifier.offset { IntOffset(room.left.roundToInt(), room.top.roundToInt()) }.requiredSize(size)
            .drawWithContent {
                goo.frame // drawn again with every step
                translate(-room.left, -room.top) {
                    // the soft shadow lies round the glass, never under it
                    clipPath(goo.path, ClipOp.Difference) {
                        shade.color = Color.Black.copy(alpha = if (p.dark) 0.34f else 0.16f)
                        shade.nativePaint.maskFilter = BlurMaskFilter(22.dp.toPx(), BlurMaskFilter.Blur.NORMAL)
                        translate(0f, 8.dp.toPx()) { drawContext.canvas.drawPath(goo.path, shade) }
                    }
                }
                val outline = Path().apply { addPath(goo.path, Offset(-room.left, -room.top)) }
                clipPath(outline) { this@drawWithContent.drawContent() }
                drawPath(outline, rim, style = Stroke(1.dp.toPx()))
            }
            .drawBackdrop(behind, shape = { RectangleShape }, highlight = null, shadow = null, onDrawSurface = { if (!lens) drawRect(fill) },
                effects = { goo.frame; vibrancy(); val loose = if (lens) goo.loose() else 0f; blur(((if (p.dark) 8f else 16f) * (1f - loose) + 2f * loose).dp.toPx()); with(goo) { bend(room.topLeft, 24.dp.toPx(), (48f - 8f * loose).dp.toPx(), fill, p.dark) } }))
        now.face?.let { face -> Box(Modifier.offset { IntOffset(now.from.left.roundToInt(), now.from.top.roundToInt()) }.requiredSize(with(density) { DpSize(now.from.width.toDp(), now.from.height.toDp()) }).graphicsLayer { alpha = goo.face(); val by = goo.along(); translationX = by.x; translationY = by.y }, contentAlignment = Alignment.Center) { face() } }
    }
    rows(Modifier.drawWithContent {
        val at = panel ?: return@drawWithContent
        goo?.frame
        if (goo != null) clipPath(Path().apply { addPath(goo.path, Offset(-at.left, -at.top)) }) { val by = goo.ride(); translate(by.x, by.y) { this@drawWithContent.drawContent() } }
    }) { goo?.row(it) ?: 0f }
}

/** The other styles: it grows out of where you pressed (Expressive), or is simply there. */
@Composable
private fun PlainMenu(now: MenuSpec, open: Boolean, panel: Rect, ends: () -> Unit, rows: @Composable (Modifier, (Int) -> Float) -> Unit) {
    val p = LocalPalette.current
    val look = LocalLook.current
    val grow = remember(now) { Animatable(0f) }
    LaunchedEffect(now, open) {
        if (open) { if (look.expressive) grow.animateTo(1f, spring(dampingRatio = 0.75f, stiffness = 380f)) else grow.animateTo(1f, tween(110)) }
        else { grow.animateTo(0f, tween(if (look.expressive) 170 else 90)); ends() }
    }
    val shape = RoundedCornerShape(look.menu)
    rows(Modifier.graphicsLayer {
        val g = grow.value
        if (panel.height > 0f) transformOrigin = TransformOrigin(((now.from.center.x - panel.left) / panel.width).coerceIn(0f, 1f), ((now.from.center.y - panel.top) / panel.height).coerceIn(0f, 1f))
        alpha = if (panel.height > 0f) (g * if (look.expressive) 2f else 1f).coerceIn(0f, 1f) else 0f
        if (look.expressive) { scaleX = 0.86f + 0.14f * g; scaleY = 0.5f + 0.5f * g }
    }.shadow(12.dp, shape).background(look.menuFill(p), shape).then(look.menuLine(p)?.let { Modifier.border(1.dp, it, shape) } ?: Modifier).clip(shape)) { 1f }
}

@Composable
private fun MenuRow(item: MenuItem, spec: MenuSpec, place: Joined, name: String?, press: () -> Unit, arrived: () -> Float) {
    val p = LocalPalette.current
    val look = LocalLook.current
    val expressive = look.expressive
    val source = remember { MutableInteractionSource() }
    if (item.group) HorizontalDivider(Modifier.graphicsLayer { alpha = arrived() }.padding(horizontal = 12.dp, vertical = 4.dp), thickness = if (expressive) 2.dp else 1.dp, color = p.fg.copy(alpha = 0.14f))
    // Expressive: the rows pop in one after another, and are round only where the menu is
    val pop = remember(spec) { Animatable(if (expressive) 0f else 1f) }
    LaunchedEffect(spec) { if (expressive) { delay(20L * (place.i + 1)); pop.animateTo(1f, spring(dampingRatio = 0.8f, stiffness = 380f)) } }
    val top by animateDpAsState(place.corner(place.i - 1, 22.dp, 16.dp), spring(dampingRatio = 0.6f, stiffness = 800f), label = "top")
    val end by animateDpAsState(place.corner(place.i + 1, 22.dp, 16.dp), spring(dampingRatio = 0.6f, stiffness = 800f), label = "end")
    val shape = when { expressive -> RoundedCornerShape(top.coerceAtLeast(0.dp), top.coerceAtLeast(0.dp), end.coerceAtLeast(0.dp), end.coerceAtLeast(0.dp)); else -> RoundedCornerShape((look.menu - 7.dp).coerceAtLeast(0.dp)) }
    val fill = when { item.on && expressive -> p.ex.pc; item.on -> p.accent.copy(alpha = 0.22f); expressive -> p.ex.s2; else -> Color.Transparent }
    Row(Modifier.fillMaxWidth().graphicsLayer { val g = pop.value; val a = arrived(); alpha = g.coerceIn(0f, 1f) * a; translationY = (1f - a) * 6.dp.toPx(); scaleX = 0.72f + 0.28f * g; scaleY = 0.72f + 0.28f * g }.held(place.held, place.i).squeeze(source, 0.97f).clip(shape).background(fill).then(if (item.count != null) Modifier else if (item.switch != null) Modifier.toggleable(item.switch, source, LocalIndication.current, role = Role.Switch) { press() } else Modifier.clickable(source, LocalIndication.current, role = Role.Button, onClick = press)).then(if (name != null) Modifier.semantics { contentDescription = name } else Modifier).heightIn(min = 44.dp).padding(horizontal = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        if (item.icon != null) { Glyph(item.icon, null, Modifier.size(18.dp), if (item.bad) p.bad else p.fg); Spacer(Modifier.width(12.dp)) }
        Text(item.label, Modifier.weight(1f), color = if (item.bad) p.bad else if (item.on && expressive) p.ex.onPc else p.fg, fontSize = 15.sp, style = MaterialTheme.typography.bodyLarge)
        if (item.on) Icon(Icons.Filled.Check, null, Modifier.size(18.dp), tint = if (expressive) p.ex.onPc else p.accent)
        if (item.under.isNotEmpty()) Glyph(R.drawable.kit_chevron_down, null, Modifier.size(18.dp).graphicsLayer { rotationZ = -90f }, p.muted)
        item.switch?.let { MenuSwitch(it) }
        item.count?.let { c -> Stepper(c.text, item.label, c.lessName, c.moreName, c.less, c.more, null, size = 32.dp, wide = 28.dp) }
    }
}

/** Only shows how it stands; the whole line is what is pressed. */
@Composable
private fun MenuSwitch(on: Boolean) {
    val p = LocalPalette.current; val round = LocalLook.current.id == "wired" || LocalLook.current.id == "groove"; val at by animateFloatAsState(if (on) 1f else 0f, spring(dampingRatio = 0.7f, stiffness = 700f), label = "switch")
    Canvas(Modifier.size(38.dp, 22.dp)) {
        val r = size.height / 2; val corner = CornerRadius(if (round) 3.dp.toPx() else r); drawRoundRect(p.fg.copy(alpha = 0.18f), cornerRadius = corner); drawRoundRect(p.accent, cornerRadius = corner, alpha = at.coerceIn(0f, 1f))
        val x = r + (size.width - 2 * r) * at; val k = r - 3.dp.toPx(); if (round) drawRect(Color.White, Offset(x - k, r - k), Size(k * 2, k * 2)) else drawCircle(Color.White, k, Offset(x, r))
    }
}
