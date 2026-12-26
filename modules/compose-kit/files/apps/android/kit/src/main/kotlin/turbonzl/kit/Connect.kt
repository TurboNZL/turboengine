@file:OptIn(ExperimentalMaterial3ExpressiveApi::class, ExperimentalLayoutApi::class)

// The first thing somebody sees: the app's emblem with some of its things floating round it, one sentence and one button. Made for people who have never heard
// of a server. The kit only draws: the app gives its emblem, its things and its words, says how far it is (`Joining`), and does the scanning and the connecting.
// What only some people need (typing the code, an address and a token) is one touch further away.
package turbonzl.kit

import android.animation.ValueAnimator
import android.os.Build
import kotlinx.coroutines.flow.first
import androidx.compose.ui.unit.sp
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.LocalIndication
import androidx.compose.foundation.Indication
import android.view.accessibility.AccessibilityManager
import androidx.activity.compose.BackHandler
import androidx.annotation.DrawableRes
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.animate
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import com.kyant.backdrop.backdrops.LayerBackdrop
import com.kyant.backdrop.backdrops.layerBackdrop
import com.kyant.backdrop.backdrops.rememberLayerBackdrop
import com.kyant.backdrop.drawBackdrop
import com.kyant.backdrop.effects.lens
import com.kyant.backdrop.effects.vibrancy
import kotlinx.coroutines.delay
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.roundToInt
import kotlin.math.sin

/** How far the app is. `found`: what the code led to, in the person's own words ("Your kitchen"). */
sealed interface Joining {
    data object Welcome : Joining
    data class Working(val found: String? = null) : Joining
    data class Done(val found: String) : Joining
    /** `why`: one plain sentence; `fix`: what the one button says, and `help` what it does; `detail`: for whoever is asked to help, folded away. */
    data class Failed(val why: String, val fix: String, val detail: String = "", val help: () -> Unit) : Joining
}

/** One of the app's things that float round its emblem: an icon, or a picture (a cover). */
class Thing(@DrawableRes val icon: Int = 0, val picture: Painter? = null)

enum class HowPicture { APP, MENU, CODE }
class How(val picture: HowPicture, val text: String)

/** Everything the screen says. No word here may need explaining: nothing about servers, tokens or addresses. */
class ConnectWords(
    val app: String,
    val title: String = "Welcome to $app", val line: String = "Open $app on your computer and choose Pair a device.",
    val scan: String = "Scan the code", val type: String = "Type the code instead", val where: String = "Where do I find it?",
    val how: List<How> = listOf(How(HowPicture.APP, "Open $app on your computer."), How(HowPicture.MENU, "Go to Settings and choose Pair a device."), How(HowPicture.CODE, "Point this phone at the code it shows.")),
    val code: String = "The code", val use: String = "Connect", val other: String = "Other ways to connect",
    val looking: String = "Just a moment", val connecting: String = "Connecting…", val found: String = "Found it. Connecting…",
    val done: String = "You're in", val opening: (String) -> String = { "$it is ready." },
    val failed: String = "That didn't work", val details: String = "Details", val copy: String = "Copy",
)

/**
 * Nobody has chosen a look yet when they first connect, so the screen goes through all of them by itself: a show of what the app can be. Give `style` to [KitTheme]
 * and the tour to [ConnectPage]. With a look `chosen` before (signed out and back in) it stays on that one. It waits while a finger is down and while anything
 * else goes on, and stands still for somebody who wants no motion or has the screen read out. The look it ends on is a good one for the app to open in.
 */
@Stable
class Tour internal constructor(chosen: String?, first: String, internal val each: Float) {
    var style by mutableStateOf(chosen ?: first); private set
    internal val runs = chosen == null
    private var left = each
    internal fun pass(dt: Float) { left -= dt; if (left <= 0f) { left = each; style = LOOKS[(LOOKS.indexOfFirst { it.id == style } + 1) % LOOKS.size].id } }
    internal fun wait() { left = each }
}
/** `each`: seconds for a look */
@Composable
fun rememberTour(chosen: String?, first: String = LOOKS.first().id, each: Float = 9f): Tour = remember(chosen, first, each) { Tour(chosen, first, each) }

/** A theme as it was, so that the look before stays while the next one spreads over it. */
private class Worn(val palette: Palette, val look: Look, val scheme: ColorScheme, val type: Typography, val shapes: Shapes, val motion: MotionScheme, val touch: Indication) { val key = "${look.id} ${palette.id}" }

@Composable
private fun worn() = Worn(LocalPalette.current, LocalLook.current, MaterialTheme.colorScheme, MaterialTheme.typography, MaterialTheme.shapes, MaterialTheme.motionScheme, LocalIndication.current)

@Composable
private fun Worn.Wear(content: @Composable () -> Unit) = CompositionLocalProvider(LocalPalette provides palette, LocalLook provides look) {
    MaterialExpressiveTheme(colorScheme = scheme, typography = type, shapes = shapes, motionScheme = motion) { CompositionLocalProvider(LocalContentColor provides palette.fg, LocalIndication provides touch, content = content) }
}

/**
 * The whole screen. `emblem` is drawn at the size it is given. `scan` opens the camera; `code` takes what was typed and gives back what is wrong with it, or null.
 * `other`: the app's own fields for the few who need them. `opened` is called once the moment of success is over; `back` puts a failure away.
 */
@Composable
fun ConnectPage(words: ConnectWords, state: Joining, things: List<Thing>, scan: () -> Unit, code: (String) -> String?, copy: (String) -> Unit, back: () -> Unit, opened: () -> Unit, tour: Tour? = null, other: @Composable ColumnScope.() -> Unit, emblem: @Composable (Dp) -> Unit) {
    var typing by remember { mutableStateOf(false) }
    var asking by remember { mutableStateOf(false) }
    val still = remember { !ValueAnimator.areAnimatorsEnabled() }
    val stage = remember { Stage() }
    val done by rememberUpdatedState(opened)
    val context = LocalContext.current
    val read = remember { context.getSystemService(AccessibilityManager::class.java)?.isTouchExplorationEnabled == true }
    var down by remember { mutableStateOf(false) }
    val busy by rememberUpdatedState(typing || asking || down || state != Joining.Welcome)
    LaunchedEffect(state) { if (state !is Joining.Welcome) { typing = false; asking = false }; if (state is Joining.Done) { delay(if (still) 900 else 1500); done() } }
    LaunchedEffect(still, tour) { if (!still) { var last = 0L; while (true) withFrameNanos { now -> val dt = if (last == 0L) 0f else ((now - last) / 1e9f).coerceAtMost(1 / 15f); last = now; stage.time += dt; stage.turn += dt * stage.pace; stage.spread = (stage.spread + dt / 1.2f).coerceAtMost(1f); if (tour != null && tour.runs && !read) { if (busy) tour.wait() else tour.pass(dt) } } } }
    // while it works the things gather and go round faster; once it is in, they fly out; when it failed they hardly move
    LaunchedEffect(state) {
        val (near, pace) = when (state) { is Joining.Working -> 0.80f to 0.9f; is Joining.Done -> 2.6f to 0.5f; is Joining.Failed -> 1f to 0.03f; else -> 1f to 0.10f }
        stage.pace = pace
        if (still) stage.near = if (state is Joining.Done) 1f else near else animate(stage.near, near, animationSpec = spring(dampingRatio = if (state is Joining.Done) 1f else 0.6f, stiffness = if (state is Joining.Done) 30f else 90f)) { v, _ -> stage.near = v }
    }
    if (state is Joining.Failed) BackHandler { back() }

    // the next look spreads out from the emblem over the one before, which stays under it until it is covered
    val now = worn()
    val looks = remember { mutableStateListOf(now) }
    LaunchedEffect(now.key) {
        if (looks.last().key == now.key) return@LaunchedEffect
        if (!still && state == Joining.Welcome) { stage.spread = 0f; looks.removeAll { it.key == now.key }; looks.add(now); snapshotFlow { stage.spread }.first { it >= 1f } } else looks.add(now)
        looks.removeRange(0, looks.size - 1)
    }
    val scroll = rememberScrollState()
    Box(Modifier.fillMaxSize().pointerInput(Unit) { awaitPointerEventScope { while (true) down = awaitPointerEvent(PointerEventPass.Initial).changes.any { it.pressed } } }) {
        looks.forEachIndexed { i, look -> key(look.key) {
            val top = i == looks.lastIndex
            Box(Modifier.fillMaxSize().then(if (top) Modifier else Modifier.clearAndSetSemantics { }).graphicsLayer { compositingStrategy = if (top && looks.size > 1) CompositingStrategy.Offscreen else CompositingStrategy.Auto }.drawWithContent {
                drawContent()
                if (top && looks.size > 1) {
                    val t = stage.spread; val soft = 120.dp.toPx()
                    val r = (t * t * (3 - 2 * t) * (size.width + size.height + soft)).coerceAtLeast(1f)
                    drawRect(Brush.radialGradient(0f to Color.Black, ((r - soft) / r).coerceAtLeast(0f) to Color.Black, 1f to Color.Transparent, center = stage.middle, radius = r), blendMode = BlendMode.DstIn)
                }
            }) { look.Wear { Scene(words, state, things, stage, still, scroll, scan, { typing = true }, { asking = true }, copy, emblem) } }
        } }
    }
    if (typing) TypeCode(words, code, { typing = false }, other)
    if (asking) WhereIsIt(words, emblem) { asking = false }
}

/** One picture of the screen in the look that is worn. The words and the button are measured alike in every look, so that nothing one reaches for moves. */
@Composable
private fun Scene(words: ConnectWords, state: Joining, things: List<Thing>, stage: Stage, still: Boolean, scroll: ScrollState, scan: () -> Unit, type: () -> Unit, where: () -> Unit, copy: (String) -> Unit, emblem: @Composable (Dp) -> Unit) {
    val behind = rememberLayerBackdrop()
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val wide = maxWidth > maxHeight && maxHeight < 520.dp
        Box(Modifier.fillMaxSize().layerBackdrop(behind).wash().clearAndSetSemantics { }) { Things(things, stage) }
        val high = maxHeight
        val welcome = state == Joining.Welcome
        val room = Triple(maxWidth, maxHeight, LocalDensity.current)
        Column(Modifier.fillMaxSize().verticalScroll(scroll)) {
            Layout(
                {
                    BoxWithConstraints(Modifier.fillMaxSize().statusBarsPadding().onGloballyPositioned { stage.middle = it.positionInRoot() + Offset(it.size.width / 2f, it.size.height / 2f) }, contentAlignment = Alignment.Center) {
                        val r = (minOf(maxWidth, maxHeight) * 0.30f).coerceIn(56.dp, 126.dp)
                        with(LocalDensity.current) { SideEffect { stage.radius = r.toPx(); stage.wide = maxWidth.toPx(); stage.high = maxHeight.toPx() } }
                        Heart(r * 2, behind, stage, still, state is Joining.Done) { emblem(it) }
                    }
                    Box(Modifier.safeDrawingPadding().padding(horizontal = 24.dp).padding(bottom = 12.dp), contentAlignment = Alignment.Center) { Says(words, state, scan, type, where, copy) }
                },
                Modifier.fillMaxWidth(),
            ) { m, c ->
                val full = high.roundToPx()
                if (wide) {
                    val half = c.maxWidth / 2
                    val text = m[1].measure(Constraints(half, half)); val tall = maxOf(full, text.height)
                    val scene = m[0].measure(Constraints.fixed(half, full))
                    layout(c.maxWidth, tall) { scene.place(0, 0); text.place(half, (tall - text.height) / 2) }
                } else {
                    val text = m[1].measure(Constraints(c.maxWidth, c.maxWidth))
                    // a font that needs a line more must not move the emblem: every look leaves room for the tallest so far
                    if (stage.room != room) { stage.room = room; stage.tallest = 0 }
                    val low = if (welcome) maxOf(text.height, stage.tallest).also { stage.tallest = it } else text.height
                    val scene = m[0].measure(Constraints.fixed(c.maxWidth, maxOf(full - low, 230.dp.roundToPx())))
                    layout(c.maxWidth, scene.height + low) { scene.place(0, 0); text.place(0, scene.height + low - text.height) }
                }
            }
        }
    }
}

/** What moves. Only read while drawing or placing, so that a picture costs no new composition. */
private class Stage {
    var time by mutableFloatStateOf(0f)
    /** how far round the things have gone */
    var turn by mutableFloatStateOf(0f)
    var pace = 0.1f
    /** 1: at their own distance from the emblem */
    var near by mutableFloatStateOf(1f)
    var middle by mutableStateOf(Offset.Zero)
    var radius by mutableFloatStateOf(0f)
    var wide = 0f; var high = 0f
    /** how far the next look has spread over the one before */
    var spread by mutableFloatStateOf(1f)
    var room: Any? = null; var tallest = 0
    /** how far a finger has pulled the emblem from its place */
    var pull by mutableStateOf(Offset.Zero)
}

@Composable
private fun Things(things: List<Thing>, stage: Stage) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val inner = (things.size + 1) / 2
    val shapes = remember { listOf(MaterialShapes.Cookie9Sided, MaterialShapes.Clover4Leaf, MaterialShapes.Sunny, MaterialShapes.Pill, MaterialShapes.Cookie6Sided, MaterialShapes.Flower, MaterialShapes.Gem, MaterialShapes.SoftBurst) }
    things.forEachIndexed { i, t ->
        val near = i % 2 == 0
        val size = if (near) 64.dp else 52.dp
        val place = Modifier.size(size).graphicsLayer {
            val at = i / 2; val many = if (near) inner else things.size - inner
            // the near ones pass right at the edge of the emblem, where the glass bends them; the far ones go round between them, so that they never meet
            val a = 2 * PI.toFloat() * at / many + (if (near) 0f else PI.toFloat() / inner) + stage.turn - 0.5f
            val far = stage.radius * (if (!near) 1.66f else if (l.glass) 0.86f else 1.24f) * stage.near
            val bob = sin(stage.time * 0.9f + i * 1.7f) * 5.dp.toPx()
            val s = (stage.radius / 118.dp.toPx()).coerceIn(0.6f, 1f)
            // whole on the narrowest phone too, until they fly out
            val most = (stage.wide / 2 - this.size.width * s * 0.56f - 4.dp.toPx()) * stage.near.coerceAtLeast(1f)
            val x = cos(a) * minOf(far * (if (near) 1f else 0.94f), most); val y = sin(a) * far * (if (near) 1f else 0.9f) + bob
            translationX = stage.middle.x + x - stage.pull.x * 0.12f - this.size.width / 2
            translationY = stage.middle.y + y - stage.pull.y * 0.12f - this.size.height / 2
            // nothing floats behind the words
            val low = (stage.high / 2 - y - this.size.height * 0.4f) / (this.size.height * 0.5f)
            alpha = low.coerceIn(0f, 1f) * (2.4f - stage.near).coerceIn(0f, 1f)
            scaleX = s; scaleY = s
            rotationZ = sin(stage.time * 0.5f + i) * 8f
        }
        if (t.picture != null) Image(t.picture, null, place.clip(RoundedCornerShape(minOf(l.card, 16.dp))), contentScale = ContentScale.Crop)
        else if (l.expressive) {
            val (fill, ink) = when (i % 4) { 0 -> p.accent to p.accentInk; 1 -> if (p.dark) p.ex.onTc.mix(p.ex.tc, 0.15f) to p.ex.tc else p.ex.tc to p.ex.onTc; 2 -> if (p.dark) p.ex.onSc.mix(p.ex.sc, 0.15f) to p.ex.sc else p.ex.sc to p.ex.onSc; else -> p.ex.tc.mix(p.accent, 0.3f) to p.ex.onTc }
            Box(place, contentAlignment = Alignment.Center) { Box(Modifier.matchParentSize().morph(shapes[i % shapes.size], shapes[i % shapes.size], fill, { stage.time * (if (near) 9f else -7f) })); Glyph(t.icon, null, Modifier.size(size * 0.42f), ink) }
        } else if (l.glass) {
            val c = listOf(p.good, p.accent, p.warn, p.top, p.bad, p.good, p.accent, p.warn)[i % 8]
            Box(place.clip(CircleShape).background(Brush.linearGradient(listOf(c.mix(Color.White, 0.18f), c.mix(p.bg, if (p.dark) 0.38f else 0.10f)))), contentAlignment = Alignment.Center) { Glyph(t.icon, null, Modifier.size(size * 0.46f), Color.White) }
        } else {
            val shape = RoundedCornerShape(minOf(l.card, size / 2))
            Box(place.clip(shape).background(l.cardFill(p)).then((l.cardLine(p) ?: l.tonalLine(p))?.let { Modifier.border(1.dp, it, shape) } ?: Modifier), contentAlignment = Alignment.Center) { Glyph(t.icon, null, Modifier.size(size * 0.44f), if (i % 3 == 0) p.accent else p.fg) }
        }
    }
}

/** The emblem on something of the style's own: a real lens over the things, a slowly turning cookie, a plain tile. A finger can pull it; it springs back. */
@Composable
private fun Heart(size: Dp, behind: LayerBackdrop, stage: Stage, still: Boolean, done: Boolean, emblem: @Composable (Dp) -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val home = remember { Animatable(0f) }
    var let by remember { mutableIntStateOf(0) }
    val pop = remember { Animatable(1f) }
    LaunchedEffect(done) { if (done && !still) { pop.animateTo(0.9f, spring(stiffness = 900f)); pop.animateTo(1f, spring(dampingRatio = 0.35f, stiffness = 320f)) } }
    LaunchedEffect(let) { if (let > 0) { val from = stage.pull; home.snapTo(1f); home.animateTo(0f, spring(dampingRatio = 0.45f, stiffness = 260f)) { stage.pull = from * value } } }
    fun shift() = stage.pull + Offset(0f, if (still) 0f else sin(stage.time * 0.8f) * 6f)
    Box(
        Modifier.offset { shift().let { IntOffset(it.x.roundToInt(), it.y.roundToInt()) } }.size(size).clearAndSetSemantics { }
            .pointerInput(Unit) { detectDragGestures(onDragEnd = { let++ }, onDragCancel = { let++ }) { change, by -> change.consume(); stage.pull += by * 0.6f } },
        contentAlignment = Alignment.Center,
    ) {
        val swell: androidx.compose.ui.graphics.GraphicsLayerScope.() -> Unit = { scaleX = pop.value; scaleY = pop.value }
        when {
            l.glass && GlassStage.panes > 0 -> Box(Modifier.matchParentSize().drawBackdrop(behind, { CircleShape }, layerBlock = swell, onDrawSurface = { drawRect(p.surface.copy(alpha = if (Build.VERSION.SDK_INT >= 33) 0.10f else 0.45f)) }, effects = {
                vibrancy(); lens(this.size.minDimension * 0.13f, this.size.minDimension * 0.14f, depthEffect = true, chromaticAberration = true)
            }))
            l.glass -> Box(Modifier.matchParentSize().clip(CircleShape).background(p.surface.copy(alpha = 0.6f)))
            l.expressive -> Box(Modifier.matchParentSize().graphicsLayer(swell).morph(MaterialShapes.Cookie12Sided, MaterialShapes.Cookie12Sided, p.ex.pc, { stage.time * 6f }))
            else -> { val shape = RoundedCornerShape(minOf(l.card * 1.6f, size / 2)); Box(Modifier.matchParentSize().graphicsLayer(swell).padding(size * 0.08f).clip(shape).background(l.menuFill(p)).then((l.menuLine(p) ?: l.cardLine(p))?.let { Modifier.border(1.dp, it, shape) } ?: Modifier)) }
        }
        Box(Modifier.graphicsLayer(swell)) { emblem(size * (if (l.glass) 0.50f else 0.58f)) }
        val tick by animateFloatAsState(if (done) 1f else 0f, spring(dampingRatio = 0.5f, stiffness = 380f), label = "tick")
        Box(Modifier.align(Alignment.BottomEnd).offset(x = -size * 0.04f, y = -size * 0.04f).size(size * 0.27f).graphicsLayer { scaleX = tick; scaleY = tick; alpha = tick.coerceIn(0f, 1f) }.clip(if (l.glass || l.expressive) CircleShape else RoundedCornerShape(minOf(l.control, size * 0.135f))).background(p.accent), contentAlignment = Alignment.Center) { Glyph(R.drawable.kit_check, null, Modifier.size(size * 0.15f), p.accentInk) }
    }
}

@Composable
private fun Says(words: ConnectWords, state: Joining, scan: () -> Unit, type: () -> Unit, where: () -> Unit, copy: (String) -> Unit) {
    val p = LocalPalette.current
    AnimatedContent(state, Modifier.widthIn(max = 420.dp).fillMaxWidth(), contentKey = { it::class }, transitionSpec = { (fadeIn() + slideInVertically { it / 8 }) togetherWith fadeOut() }, contentAlignment = Alignment.TopCenter, label = "says") { now ->
        Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
            val (title, line) = when (now) {
                Joining.Welcome -> words.title to words.line
                is Joining.Working -> if (now.found != null) now.found to words.found else words.looking to words.connecting
                is Joining.Done -> words.done to words.opening(now.found)
                is Joining.Failed -> words.failed to now.why
            }
            Column(Modifier.semantics(mergeDescendants = true) { heading(); if (now != Joining.Welcome) liveRegion = LiveRegionMode.Polite }, horizontalAlignment = Alignment.CenterHorizontally) {
                Text(title, style = MaterialTheme.typography.headlineMedium.copy(fontSize = 28.sp, lineHeight = 34.sp), fontWeight = if (LocalLook.current.expressive) FontWeight.ExtraBold else null, textAlign = TextAlign.Center)
                Spacer(Modifier.height(8.dp))
                Text(line, style = MaterialTheme.typography.bodyLarge.copy(letterSpacing = 0.sp), color = p.muted, textAlign = TextAlign.Center)
            }
            when (now) {
                Joining.Welcome -> {
                    Spacer(Modifier.height(28.dp))
                    KButton(words.scan, Modifier.fillMaxWidth().heightIn(min = 58.dp), strong = true, big = true, icon = R.drawable.kit_scan_line, onClick = scan)
                    Spacer(Modifier.height(8.dp))
                    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally)) { Quiet(words.type, type); Quiet(words.where, where) }
                }
                is Joining.Failed -> {
                    var open by remember { mutableStateOf(false) }
                    Spacer(Modifier.height(24.dp))
                    KButton(now.fix, Modifier.fillMaxWidth().heightIn(min = 58.dp), strong = true, big = true, onClick = now.help)
                    if (now.detail.isNotEmpty()) {
                        Spacer(Modifier.height(8.dp))
                        Quiet(words.details) { open = !open }
                        AnimatedVisibility(open) { Row(Modifier.fillMaxWidth().card().padding(start = 14.dp, top = 6.dp, bottom = 6.dp, end = 6.dp), verticalAlignment = Alignment.CenterVertically) { Text(now.detail, Modifier.weight(1f), style = MaterialTheme.typography.bodySmall.copy(fontFamily = FontFamily.Monospace), color = p.muted); IconKey(R.drawable.kit_copy, words.copy, bare = true, ink = p.fg) { copy(now.detail) } } }
                    }
                }
                else -> Spacer(Modifier.height(56.dp))
            }
        }
    }
}

/** A way round for the few: words that can be pressed, no button to look at. */
@Composable
private fun Quiet(label: String, onClick: () -> Unit) {
    val source = remember { MutableInteractionSource() }
    Box(Modifier.squeeze(source).heightIn(min = 48.dp).clickable(source, null, role = Role.Button, onClick = onClick).padding(horizontal = 8.dp), contentAlignment = Alignment.Center) { Text(label, style = MaterialTheme.typography.labelLarge, color = LocalPalette.current.accent.mix(LocalPalette.current.fg, 0.35f)) }
}

@Composable
private fun TypeCode(words: ConnectWords, code: (String) -> String?, close: () -> Unit, other: @Composable ColumnScope.() -> Unit) = Sheet(close, words.type) {
    var typed by remember { mutableStateOf("") }
    var wrong by remember { mutableStateOf<String?>(null) }
    var more by remember { mutableStateOf(false) }
    Column(Modifier.verticalScroll(rememberScrollState()).padding(start = 6.dp, end = 6.dp, bottom = 16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        KField(typed, { typed = it; wrong = null }, words.code, Modifier.fillMaxWidth(), keys = KeyboardOptions(autoCorrectEnabled = false, keyboardType = KeyboardType.Ascii))
        wrong?.let { Text(it, Modifier.semantics { liveRegion = LiveRegionMode.Polite }, color = LocalPalette.current.bad, style = MaterialTheme.typography.bodyMedium) }
        KButton(words.use, Modifier.fillMaxWidth().heightIn(min = 52.dp), strong = true, enabled = typed.isNotBlank()) { wrong = code(typed.trim()) }
        Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) { Quiet(words.other) { more = !more } }
        AnimatedVisibility(more) { Column(verticalArrangement = Arrangement.spacedBy(12.dp), content = other) }
    }
}

@Composable
private fun WhereIsIt(words: ConnectWords, emblem: @Composable (Dp) -> Unit, close: () -> Unit) = Sheet(close, words.where) {
    Column(Modifier.verticalScroll(rememberScrollState()).padding(start = 6.dp, end = 6.dp, bottom = 20.dp), verticalArrangement = Arrangement.spacedBy(16.dp)) {
        words.how.forEach { h -> Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(16.dp)) { Shown(h.picture, emblem); Text(h.text, Modifier.weight(1f), style = MaterialTheme.typography.bodyLarge) } }
    }
}

/** A small drawing of what to look for on the computer. */
@Composable
private fun Shown(what: HowPicture, emblem: @Composable (Dp) -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val round = minOf(l.control, 12.dp)
    val page = p.bg.mix(p.fg, 0.05f); val soft = p.fg.copy(alpha = 0.16f)
    Box(Modifier.size(132.dp, 88.dp).clearAndSetSemantics { }, contentAlignment = Alignment.Center) {
        Canvas(Modifier.matchParentSize()) {
            val u = 1.dp.toPx(); val r = CornerRadius(round.toPx())
            fun bar(x: Float, y: Float, w: Float, h: Float, c: Color = soft, by: Float = h / 2) = drawRoundRect(c, Offset(x * u, y * u), Size(w * u, h * u), CornerRadius(minOf(by * u, r.x)))
            drawRoundRect(page, Offset.Zero, size, r); drawRoundRect(p.fg.copy(alpha = 0.22f), Offset(u / 2, u / 2), Size(size.width - u, size.height - u), r, style = Stroke(u))
            for (i in 0..2) bar(9f + i * 8f, 8f, 4f, 4f, p.fg.copy(alpha = 0.3f))
            when (what) {
                HowPicture.APP -> { bar(12f, 70f, 108f, 6f); bar(28f, 60f, 76f, 5f) }
                HowPicture.MENU -> { for (i in 0..3) bar(10f, 22f + i * 15f, 26f, 6f, if (i == 3) p.accent else soft); for (i in 0..3) { val on = i == 1; bar(46f, 20f + i * 15f, 76f, 11f, if (on) p.accent else soft, 4f); if (on) bar(52f, 23.5f + i * 15f, 34f, 4f, p.accentInk) } }
                HowPicture.CODE -> { code(Offset(16f * u, 24f * u), 52f * u); phone(p, page, u) }
            }
        }
        if (what == HowPicture.APP) Box(Modifier.offset(y = (-6).dp)) { emblem(36.dp) }
    }
}

private fun DrawScope.code(at: Offset, side: Float) {
    val n = 13; val s = side / n
    drawRoundRect(Color.White, at - Offset(s, s), Size(side + 2 * s, side + 2 * s), CornerRadius(s))
    fun dot(x: Int, y: Int, w: Int = 1, c: Color = Color(0xFF15131C)) = drawRect(c, at + Offset(x * s, y * s), Size(w * s + 0.5f, w * s + 0.5f))
    for ((x, y) in listOf(0 to 0, n - 5 to 0, 0 to n - 5)) { dot(x, y, 5); dot(x + 1, y + 1, 3, Color.White); dot(x + 2, y + 2) }
    for (y in 0 until n) for (x in 0 until n) if (!(x < 6 && y < 6) && !(x > n - 7 && y < 6) && !(x < 6 && y > n - 7) && (x * 7 + y * 11 + x * y * 3) % 5 < 2) dot(x, y)
}

private fun DrawScope.phone(p: Palette, page: Color, u: Float) {
    val at = Offset(84f * u, 18f * u); val box = Size(38f * u, 62f * u); val r = CornerRadius(8f * u)
    drawRoundRect(page, at, box, r); drawRoundRect(p.accent.copy(alpha = 0.18f), at, box, r); drawRoundRect(p.accent, at, box, r, style = Stroke(2f * u))
    // the corners the camera looks through
    val a = at + Offset(9f * u, 21f * u); val w = 20f * u; val k = 6f * u
    for ((x, y) in listOf(0f to 0f, 1f to 0f, 0f to 1f, 1f to 1f)) { val c = a + Offset(x * w, y * w); drawLine(p.fg, c, c + Offset(if (x == 0f) k else -k, 0f), 2f * u); drawLine(p.fg, c, c + Offset(0f, if (y == 0f) k else -k), 2f * u) }
}
