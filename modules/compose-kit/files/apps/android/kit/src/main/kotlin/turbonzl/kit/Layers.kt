@file:OptIn(ExperimentalMaterial3Api::class, ExperimentalMaterial3ExpressiveApi::class)

// What lies over a page: a sheet from the bottom, a question in the middle. They are drawn in the window itself, over everything else (Android's own sheets and
// dialogs are windows of their own, which glass cannot look through). A screen asks for one with Sheet or Ask wherever it is; LayerHost draws them.
package turbonzl.kit

import androidx.activity.compose.BackHandler
import androidx.annotation.DrawableRes
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.animate
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.layout.layout
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.lerp
import androidx.compose.ui.util.lerp

import com.kyant.backdrop.backdrops.LayerBackdrop
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch
import kotlin.math.roundToInt

/** The few words the kit says by itself; an app in another language gives its own. */
class Words(val back: String = "Back", val cancel: String = "Cancel")
val LocalWords = staticCompositionLocalOf { Words() }

class Layer(val draw: @Composable (leaving: Boolean, done: () -> Unit) -> Unit) { var leaving by mutableStateOf(false) }
class Layers { val all = mutableStateListOf<Layer>() }
val LocalLayers = staticCompositionLocalOf<Layers?> { null }
/** the page as glass sees it */
private val LocalBehind = staticCompositionLocalOf<LayerBackdrop?> { null }

@Composable
fun LayerHost(layers: Layers, behind: LayerBackdrop) {
    CompositionLocalProvider(LocalBehind provides behind, LocalVeil provides 0.45f) { for (l in layers.all) key(l) { l.draw(l.leaving) { layers.all.remove(l) } } }
}

/** Shows something over the page for as long as this is composed, and lets it leave in its own time. */
@Composable
private fun Over(layers: Layers, draw: @Composable (leaving: Boolean, done: () -> Unit) -> Unit) {
    val now by rememberUpdatedState(draw)
    DisposableEffect(layers) { val l = Layer { leaving, done -> now(leaving, done) }; layers.all += l; onDispose { l.leaving = true } }
}

@Composable
private fun Shade(shown: () -> Float, onDismiss: (() -> Unit)?) = Box(Modifier.fillMaxSize().graphicsLayer { alpha = shown().coerceIn(0f, 1f) }.background(Color.Black.copy(alpha = 0.46f)).then(if (onDismiss != null) Modifier.clickable(remember { MutableInteractionSource() }, null, onClick = onDismiss) else Modifier))

/** Whether a sheet has become a screen of its own. */
class Grown { var on by mutableStateOf(false) }

/**
 * A sheet from the bottom. With `whole` given it can be pulled up (anywhere on it) into a screen of its own, which `whole.on` also asks for; pulling it down puts it away.
 * `beside`: what stands at the end of the title's line.
 */
@Composable
fun Sheet(onDismiss: () -> Unit, title: String, whole: Grown? = null, beside: @Composable () -> Unit = {}, content: @Composable ColumnScope.() -> Unit) {
    val layers = LocalLayers.current
    if (layers == null) { ModalBottomSheet(onDismissRequest = onDismiss, containerColor = LocalLook.current.menuFill(LocalPalette.current), contentColor = LocalPalette.current.fg, content = content); return }
    Over(layers) { leaving, done -> SheetPane(leaving, done, onDismiss, title, whole, beside, content) }
}

@Composable
private fun SheetPane(leaving: Boolean, done: () -> Unit, onDismiss: () -> Unit, title: String, whole: Grown?, beside: @Composable () -> Unit, content: @Composable ColumnScope.() -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val density = LocalDensity.current
    val scope = rememberCoroutineScope()
    val up = remember { Animatable(0f) }
    var fill by remember { mutableFloatStateOf(0f) } // 0 a sheet, 1 a screen
    var pulled by remember { mutableFloatStateOf(0f) } // down, px
    var natural by remember { mutableIntStateOf(0) }
    var tall by remember { mutableIntStateOf(1) }
    var moving by remember { mutableStateOf<Job?>(null) }
    val dismiss by rememberUpdatedState(onDismiss)
    LaunchedEffect(leaving) { if (leaving) { up.animateTo(0f, tween(210)); done() } else up.animateTo(1f, spring(dampingRatio = if (l.glass || l.expressive) 0.78f else 1f, stiffness = 420f)) }
    fun fillTo(to: Float) { moving?.cancel(); moving = scope.launch { animate(fill, to, animationSpec = spring(dampingRatio = 0.9f, stiffness = 420f)) { v, _ -> fill = v.coerceIn(0f, 1f) } } }
    LaunchedEffect(whole?.on) { if (whole != null) fillTo(if (whole.on) 1f else 0f) }
    if (!leaving) BackHandler { onDismiss() }

    val fast = with(density) { 700.dp.toPx() }
    val hand = remember(whole) {
        object : NestedScrollConnection {
            fun by(dy: Float) {
                moving?.cancel()
                if (dy < 0) { if (pulled > 0f) pulled = (pulled + dy).coerceAtLeast(0f) else if (whole != null) fill = (fill - dy / (tall - natural).coerceAtLeast(1)).coerceAtMost(1f) }
                else if (fill > 0f) fill = (fill - dy / (tall - natural).coerceAtLeast(1)).coerceAtLeast(0f) else pulled += dy
            }
            fun let(v: Float) {
                if (pulled > 0f) { if (v > fast || pulled > natural * 0.3f) dismiss() else moving = scope.launch { animate(pulled, 0f, animationSpec = spring(stiffness = 500f)) { x, _ -> pulled = x } } }
                else if (whole != null && fill > 0f) { val on = v < -fast || (fill > 0.25f && v < fast); if (whole.on == on) fillTo(if (on) 1f else 0f) else whole.on = on }
            }
            override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset =
                if (source == NestedScrollSource.UserInput && available.y < 0 && (pulled > 0f || (whole != null && fill < 1f))) { by(available.y); Offset(0f, available.y) } else Offset.Zero
            override fun onPostScroll(consumed: Offset, available: Offset, source: NestedScrollSource): Offset =
                if (source == NestedScrollSource.UserInput && available.y > 0 && fill < 1f) { by(available.y); Offset(0f, available.y) } else Offset.Zero
            override suspend fun onPreFling(available: Velocity): Velocity = if (pulled > 0f || (fill > 0f && fill < 1f)) { let(available.y); available } else Velocity.Zero
        }
    }

    Box(Modifier.fillMaxSize()) {
        Shade({ up.value }, onDismiss.takeIf { !leaving })
        val round = if (l.glass) 34.dp else if (l.expressive) 32.dp else l.bar
        val top = lerp(round, 0.dp, fill)
        val inset = if (l.glass) lerp(8.dp, 0.dp, fill) else 0.dp
        val shape = if (l.glass) RoundedCornerShape(top) else RoundedCornerShape(topStart = top, topEnd = top)
        val face = if (l.glass) Modifier.glass(LocalBehind.current!!, top, thick = true) else Modifier.shadow(16.dp, shape).background(l.menuFill(p), shape).then(l.menuLine(p)?.let { Modifier.border(1.dp, it, shape) } ?: Modifier).clip(shape)
        val status = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
        Box(
            Modifier.align(Alignment.BottomCenter).imePadding().padding(horizontal = inset).padding(bottom = inset).widthIn(max = if (fill > 0f) Dp.Infinity else 640.dp).fillMaxWidth()
                .layout { m, c ->
                    tall = c.maxHeight
                    // the keyboard and a long list both leave room above; as it is pulled up it grows from the height its content needs to the whole screen
                    val most = c.maxHeight - (48.dp + status).roundToPx()
                    val f = fill
                    val box = if (f <= 0f) m.measure(c.copy(minHeight = 0, maxHeight = most.coerceAtLeast(0))).also { natural = it.height } else { val h = lerp(natural.coerceAtMost(c.maxHeight), c.maxHeight, f); m.measure(c.copy(minHeight = h, maxHeight = h)) }
                    layout(box.width, box.height) { box.place(0, 0) }
                }
                .offset { IntOffset(0, ((1f - up.value) * (natural + 60.dp.toPx()) + pulled).roundToInt()) }
                .then(face).clickable(remember { MutableInteractionSource() }, null) { }.nestedScroll(hand),
        ) {
            if (fill > 0f) Box(Modifier.matchParentSize().graphicsLayer { alpha = fill }.wash(whole = false))
            Column(Modifier.padding(top = status * fill, start = 14.dp, end = 14.dp).then(if (WindowInsets.isImeVisible) Modifier else Modifier.navigationBarsPadding())) {
                Column(Modifier.draggable(rememberDraggableState { hand.by(it) }, Orientation.Vertical, onDragStopped = { hand.let(it) })) {
                    Box(Modifier.fillMaxWidth().height(lerp(24.dp, 6.dp, fill)), contentAlignment = Alignment.Center) { Box(Modifier.size(38.dp, 4.dp).graphicsLayer { alpha = 1f - fill }.clip(RoundedCornerShape(minOf(l.control, 2.dp))).background(p.fg.copy(alpha = 0.3f))) }
                    Row(Modifier.fillMaxWidth().heightIn(min = 48.dp).padding(bottom = 6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        if (fill > 0.5f) IconKey(R.drawable.kit_arrow_left, LocalWords.current.back, size = 44.dp, onClick = onDismiss)
                        Text(title, Modifier.weight(1f).padding(start = 6.dp).semantics { heading() }, style = if (fill > 0.5f) MaterialTheme.typography.headlineMedium else MaterialTheme.typography.titleLarge)
                        beside()
                    }
                }
                content()
            }
        }
    }
}

/** A question or a small form in the middle, in the style's own shape and glass. */
@Composable
fun Ask(onDismiss: () -> Unit, title: String? = null, @DrawableRes icon: Int? = null, bad: Boolean = false, confirm: @Composable () -> Unit, dismiss: String = LocalWords.current.cancel, content: @Composable () -> Unit) {
    val layers = LocalLayers.current
    val p = LocalPalette.current
    val l = LocalLook.current
    val shape = RoundedCornerShape(if (l.glass) 34.dp else if (l.expressive) 32.dp else l.card)
    val line = if (l.glass) Modifier.rim(p.dark, shape) else l.menuLine(p)?.let { Modifier.border(1.dp, it, shape) } ?: Modifier
    if (layers == null) {
        AlertDialog(onDismissRequest = onDismiss, shape = shape, containerColor = l.menuFill(p), tonalElevation = 0.dp, modifier = line, title = title?.let { { Text(it) } }, text = content, confirmButton = confirm, dismissButton = { KButton(dismiss, onClick = onDismiss) })
        return
    }
    Over(layers) { leaving, done ->
        val grow = remember { Animatable(0f) }
        LaunchedEffect(leaving) { if (leaving) { grow.animateTo(0f, tween(150)); done() } else grow.animateTo(1f, if (l.glass || l.expressive) spring(dampingRatio = 0.68f, stiffness = 420f) else tween(120)) }
        if (!leaving) BackHandler { onDismiss() }
        Box(Modifier.fillMaxSize()) {
            Shade({ grow.value }, onDismiss.takeIf { !leaving })
            Box(Modifier.fillMaxSize().imePadding().systemBarsPadding().padding(20.dp), contentAlignment = Alignment.Center) {
                val swell: androidx.compose.ui.graphics.GraphicsLayerScope.() -> Unit = { val g = grow.value; val s = 0.8f + 0.2f * g; scaleX = s; scaleY = s; alpha = (g * 1.6f).coerceIn(0f, 1f) }
                val face = if (l.glass) Modifier.glass(LocalBehind.current!!, 34.dp, thick = true, scale = swell) else Modifier.graphicsLayer(swell).shadow(16.dp, shape).background(if (l.expressive) p.ex.s2 else l.menuFill(p), shape).then(line).clip(shape)
                Column(Modifier.widthIn(max = 420.dp).fillMaxWidth().then(face).clickable(remember { MutableInteractionSource() }, null) { }.padding(22.dp), horizontalAlignment = if (icon != null) Alignment.CenterHorizontally else Alignment.Start, verticalArrangement = Arrangement.spacedBy(16.dp)) {
                    if (icon != null) when {
                        l.expressive -> Badge(if (bad) MaterialShapes.SoftBurst else MaterialShapes.Cookie9Sided, if (bad) p.bad.copy(alpha = 0.26f) else p.ex.pc, 72.dp) { Glyph(icon, null, Modifier.size(30.dp), if (bad) p.bad else p.ex.onPc) }
                        l.glass -> Box(Modifier.size(60.dp).glassy(RoundedCornerShape(100.dp)), contentAlignment = Alignment.Center) { Glyph(icon, null, Modifier.size(26.dp), if (bad) p.bad else p.accent) }
                    }
                    if (title != null) Text(title, style = MaterialTheme.typography.headlineSmall)
                    Box(Modifier.weight(1f, fill = false)) { content() }
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.End)) { KButton(dismiss, onClick = onDismiss); confirm() }
                }
            }
        }
    }
}
