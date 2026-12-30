@file:OptIn(ExperimentalMaterial3ExpressiveApi::class)

// The controls every screen uses, wearing whichever of the six styles is chosen. They know nothing of the app: words, values and what a tap does come in.
package turbonzl.kit

import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.foundation.focusable
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.foundation.text.BasicTextField
import androidx.annotation.DrawableRes
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Check
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

import turbonzl.kit.liquid.LiquidSlider
import turbonzl.kit.liquid.LiquidToggle
import com.kyant.backdrop.backdrops.rememberCanvasBackdrop
import kotlinx.coroutines.delay
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.roundToInt
import kotlin.math.sin
import androidx.compose.foundation.selection.toggleable
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp

/** What is drawn in here lies in a card already: one more card gets a tone of its own where a style tells cards apart by their fill alone. */
@Composable
fun Inside(content: @Composable () -> Unit) = CompositionLocalProvider(LocalInside provides true, content = content)
private val LocalInside = staticCompositionLocalOf { false }

/** A card in the style's shape, fill and outline. */
@Composable
fun Modifier.card(shape: RoundedCornerShape = RoundedCornerShape(LocalLook.current.card)): Modifier {
    val p = LocalPalette.current
    val l = LocalLook.current
    val line = l.cardLine(p)
    if (l.expressive && LocalInside.current) return clip(shape).background(p.ex.s2)
    if (l.glass) return clip(shape).background(l.cardFill(p)).drawBehind { sheen(p.dark) }.rim(p.dark, shape)
    return clip(shape).background(l.cardFill(p)).then(if (line != null) Modifier.border(1.dp, line, shape) else Modifier)
}

/** `big`: the one button of a screen. */
@Composable
fun KButton(label: String, modifier: Modifier = Modifier, strong: Boolean = false, enabled: Boolean = true, bad: Boolean = false, @DrawableRes icon: Int? = null, big: Boolean = false, onClick: () -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val lead: @Composable () -> Unit = { if (icon != null) { Glyph(icon, null, Modifier.size(if (big) 22.dp else 18.dp)); Spacer(Modifier.width(if (big) 10.dp else 8.dp)) } }
    val colors = ButtonDefaults.buttonColors(containerColor = if (strong) l.strong(p) else l.tonal(p), contentColor = if (bad) p.bad else if (strong) l.strongInk(p) else if (l.expressive) p.ex.onSc else p.fg)
    val line = (if (strong) l.strongLine(p) else l.tonalLine(p))?.let { BorderStroke(if (l.id == "groove") 2.dp else 1.dp, if (enabled) it else it.copy(alpha = 0.3f)) }
    if (l.id == "expressive") Button(onClick = onClick, shapes = ButtonDefaults.shapes(), modifier = modifier, enabled = enabled, colors = colors, contentPadding = PaddingValues(horizontal = 20.dp, vertical = 12.dp)) { lead(); Text(label, style = if (big) MaterialTheme.typography.titleMedium else LocalTextStyle.current, fontWeight = if (strong) FontWeight.ExtraBold else FontWeight.SemiBold, maxLines = 1) }
    else if (l.glass) {
        val source = remember { MutableInteractionSource() }
        Box(modifier.graphicsLayer { alpha = if (enabled) 1f else 0.4f }.heightIn(min = 46.dp).glassy(RoundedCornerShape(100.dp), if (enabled) source else null, if (strong) p.accent else null).clickable(source, null, enabled, role = Role.Button, onClick = onClick).padding(horizontal = 20.dp, vertical = 12.dp), contentAlignment = Alignment.Center) {
            val ink = if (bad) p.bad else if (strong) p.accentInk else p.fg
            Row(verticalAlignment = Alignment.CenterVertically) { CompositionLocalProvider(LocalContentColor provides ink) { lead() }; Text(label, color = ink, style = if (big) MaterialTheme.typography.titleMedium else MaterialTheme.typography.labelLarge, fontWeight = FontWeight.SemiBold, maxLines = 1) }
        }
    } else {
        val source = remember { MutableInteractionSource() }
        Button(onClick = onClick, modifier = modifier.squeeze(source, 0.97f), enabled = enabled, shape = RoundedCornerShape(l.control), colors = colors, border = line, interactionSource = source) { lead(); Text(label, style = if (big) MaterialTheme.typography.titleMedium else LocalTextStyle.current, maxLines = 1) }
    }
}

/** A choice that can be on: the scopes, the settings tabs, styles. */
@Composable
fun Chip(label: String, on: Boolean, modifier: Modifier = Modifier, leading: (@Composable () -> Unit)? = null, onClick: () -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    // Expressive tightens under the finger and is round when it is on
    val r by animateFloatAsState(if (l.expressive) (if (pressed) 6f else if (on) 20f else 12f) else minOf(l.control, 20.dp).value, spring(dampingRatio = 0.6f, stiffness = 800f), label = "chip")
    val shape = RoundedCornerShape(r.coerceAtLeast(0f).dp) // the spring overshoots, and there is nothing squarer than square
    val fill = if (on) l.strong(p) else if (l.expressive) p.ex.s2 else l.tonal(p)
    val line = if (on) l.strongLine(p) else l.tonalLine(p)
    Row(
        modifier.then(if (l.glass) Modifier else Modifier.squeeze(source)).heightIn(min = 38.dp).then(if (l.glass) Modifier.glassy(shape, source, if (on) p.accent else null) else Modifier.clip(shape).background(fill).then(if (line != null) Modifier.border(1.dp, line, shape) else Modifier)).clickable(source, null, onClick = onClick).padding(horizontal = 13.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp, Alignment.CenterHorizontally),
    ) {
        // the icon takes the word's ink, or it is lost where the accent is pale (Play)
        val ink = if (on) l.strongInk(p) else p.fg
        if (leading != null) CompositionLocalProvider(LocalContentColor provides ink) { leading() }
        Text(label, color = ink, style = MaterialTheme.typography.labelLarge, maxLines = 1)
    }
}

@Composable
fun KField(value: String, onChange: (String) -> Unit, label: String, modifier: Modifier = Modifier, single: Boolean = true, hide: VisualTransformation = VisualTransformation.None, keys: KeyboardOptions = KeyboardOptions.Default, actions: KeyboardActions = KeyboardActions.Default, style: TextStyle = LocalTextStyle.current, enabled: Boolean = true) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val source = remember { MutableInteractionSource() }
    val focused by source.collectIsFocusedAsState()
    val shape = RoundedCornerShape(l.field)
    val fill = if (l.expressive) p.ex.s2 else p.raised.copy(alpha = if (l.glass) 0.5f else 0.7f)
    val ring by animateColorAsState(if (focused) p.accent else if (l.glass) (if (p.dark) Color.White.copy(alpha = 0.16f) else Color.Black.copy(alpha = 0.10f)) else Color.Transparent, label = "ring")
    val lined = if (l.glass || l.expressive) Modifier.border(if (focused) 2.dp else 1.dp, ring, shape) else Modifier
    TextField(value, onChange, modifier.fillMaxWidth().then(lined), label = { Text(label) }, singleLine = single, visualTransformation = hide, keyboardOptions = keys, keyboardActions = actions, textStyle = style, enabled = enabled,
        shape = shape, interactionSource = source,
        colors = TextFieldDefaults.colors(focusedContainerColor = fill, unfocusedContainerColor = fill, disabledContainerColor = fill.copy(alpha = fill.alpha * 0.6f),
            focusedIndicatorColor = if (l.tab == Tab.UNDERLINE) p.accent else Color.Transparent, unfocusedIndicatorColor = if (l.tab == Tab.UNDERLINE) p.muted else Color.Transparent, disabledIndicatorColor = Color.Transparent))
}

/** a text box with nothing round it */
@Composable
fun bareField() = TextFieldDefaults.colors(focusedContainerColor = Color.Transparent, unfocusedContainerColor = Color.Transparent, disabledContainerColor = Color.Transparent, focusedIndicatorColor = Color.Transparent, unfocusedIndicatorColor = Color.Transparent, disabledIndicatorColor = Color.Transparent)

/** One settings topic. */
@Composable
fun Section(title: String, content: @Composable ColumnScope.() -> Unit) {
    Column(Modifier.fillMaxWidth().card().padding(if (LocalLook.current.expressive) 20.dp else 18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(title, style = if (LocalLook.current.expressive) MaterialTheme.typography.titleLarge else MaterialTheme.typography.titleMedium, color = if (LocalLook.current.id in setOf("wired", "groove")) LocalPalette.current.accent else LocalPalette.current.fg)
        content()
    }
}
@Composable
fun Small(text: String, color: Color = LocalPalette.current.muted) = Text(text, style = MaterialTheme.typography.bodySmall, color = color)

/** The loading sign of the style: Expressive's shape-shifting one, else the engine's turning arc. */
@Composable
fun Loading(modifier: Modifier = Modifier) {
    val p = LocalPalette.current
    if (LocalLook.current.id == "expressive") { LoadingIndicator(modifier, color = p.accent); return }
    val turn by rememberInfiniteTransition(label = "loading").animateFloat(0f, 360f, infiniteRepeatable(tween(1000, easing = LinearEasing)), label = "turn")
    Canvas(modifier.defaultMinSize(28.dp, 28.dp).padding(3.dp)) {
        val w = size.minDimension / 12
        rotate(turn) { drawArc(p.accent, 0f, 288f, false, Offset(w, w), Size(size.width - 2 * w, size.height - 2 * w), style = Stroke(w * 1.15f, cap = StrokeCap.Round)) }
    }
}

/** what the glass of a control inside a page bends: the plain surface under it */
@Composable
private fun plainBackdrop(): com.kyant.backdrop.Backdrop { val c = LocalPalette.current.surface; return rememberCanvasBackdrop(remember(c) { { drawRect(c) } }) }

/** 0 to 1 in `steps`. `done` when it is let go. */
@Composable
fun Level(value: Float, set: (Float) -> Unit, done: (Float) -> Unit, modifier: Modifier = Modifier, steps: Int = 20) {
    fun step(v: Float) = (v * steps).roundToInt() / steps.toFloat()
    if (!LocalLook.current.glass) { Slider(value, { set(step(it)) }, modifier, onValueChangeFinished = { done(value) }); return }
    // the glass slider only reports values: it counts as let go once they rest
    var free by remember { mutableFloatStateOf(value) }
    var moved by remember { mutableStateOf(false) }
    LaunchedEffect(value) { if (step(free) != value) free = value }
    LaunchedEffect(free) { if (moved) { delay(350); moved = false; done(step(free)) } }
    LiquidSlider({ free }, { if (it != free) { free = it; moved = true; set(step(it)) } }, 0f..1f, 0.001f, plainBackdrop(), modifier.padding(horizontal = 4.dp, vertical = 12.dp))
}

@Composable
fun Toggle(label: String, on: Boolean, set: (Boolean) -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val now by rememberUpdatedState(on)
    val change by rememberUpdatedState(set)
    if (LocalLook.current.glass) {
        Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Text(label, Modifier.weight(1f).clickable(remember { MutableInteractionSource() }, null) { set(!on) }, style = MaterialTheme.typography.bodyMedium)
            LiquidToggle(remember { { now } }, { if (it != now) change(it) }, plainBackdrop(), Modifier.semantics { contentDescription = label })
        }
        return
    }
    Row(Modifier.fillMaxWidth().clickable { set(!on) }.padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(label, Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium)
        if (l.id in OWN_SWITCHES) LookSwitch(label, on, set)
        else Switch(on, set, thumbContent = if (l.expressive && on) ({ Icon(Icons.Filled.Check, null, Modifier.size(SwitchDefaults.IconSize), tint = p.accent) }) else null)
    }
}

private val OWN_SWITCHES = setOf("wired", "groove", "jam", "play")

/** The switch of a look that draws its own: the same four as in the egui kit (kit.rs, `toggle`). */
@Composable
private fun LookSwitch(label: String, on: Boolean, set: (Boolean) -> Unit) {
    val p = LocalPalette.current
    val id = LocalLook.current.id
    val at by animateFloatAsState(if (on) 1f else 0f, spring(0.85f, 800f), label = "switch")
    val words = rememberTextMeasurer()
    val (wide, high) = when (id) { "wired" -> 72 to 24; "groove" -> 44 to 20; "jam" -> 42 to 24; else -> 36 to 14 }
    Canvas(Modifier.toggleable(on, role = Role.Switch) { set(it) }.semantics { contentDescription = label }.padding(vertical = 6.dp, horizontal = 2.dp).size(wide.dp, high.dp)) {
        val round = CornerRadius(if (id == "wired") 2.dp.toPx() else size.height / 2)
        val t = at.coerceIn(0f, 1f)
        fun spot(edge: Float) = Offset(lerp(edge, size.width - edge, t), size.height / 2)
        when (id) {
            // a long square track with a slanted block in it that says what it is: its inner edge leans
            "wired" -> {
                drawRoundRect(p.fg.copy(alpha = 0.10f), cornerRadius = round)
                val long = 42.dp.toPx(); val lean = 8.dp.toPx(); val x = (size.width - long) * t
                drawPath(Path().apply {
                    moveTo(x + lean * t, 0f); lineTo(x + long, 0f); lineTo(x + long - lean * (1 - t), size.height); lineTo(x, size.height); close()
                }, lerp(lerp(p.surface, p.fg, 0.35f), p.accent, t))
                val word = words.measure(if (t > 0.5f) "ON" else "OFF", TextStyle(if (t > 0.5f) p.accentInk else p.fg, 11.sp, FontWeight.Bold))
                drawText(word, topLeft = Offset(x + (long - word.size.width) / 2, (size.height - word.size.height) / 2))
            }
            // an outline with a small dot in it, filled once it is on
            "groove" -> {
                drawRoundRect(p.accent.copy(alpha = t), cornerRadius = round)
                if (t < 0.5f) drawRoundRect(p.fg.copy(alpha = 0.8f), Offset(1.dp.toPx(), 1.dp.toPx()), Size(size.width - 2.dp.toPx(), size.height - 2.dp.toPx()), round, Stroke(2.dp.toPx()))
                drawCircle(lerp(p.fg, Color.White, t), 5.dp.toPx(), spot(10.dp.toPx()))
            }
            // a solid pill and a white thumb
            "jam" -> {
                drawRoundRect(lerp(p.fg.copy(alpha = 0.30f), p.accent, t), cornerRadius = round)
                drawCircle(Color.White, 10.dp.toPx(), spot(12.dp.toPx()))
            }
            // a thin track with a thumb wider than it is
            else -> {
                drawRoundRect(lerp(p.fg.copy(alpha = 0.30f), p.accent.copy(alpha = 0.5f), t), cornerRadius = round)
                val knob = spot(8.dp.toPx())
                drawCircle(Color.Black.copy(alpha = 0.24f), 10.5.dp.toPx(), knob + Offset(0f, 1.dp.toPx()))
                drawCircle(lerp(if (p.fg.luminance() > 0.5f) Color(0xFFBDBDBD) else Color(0xFFFAFAFA), p.accent, t), 10.dp.toPx(), knob)
            }
        }
    }
}

/** A question before something that cannot be undone. */
@Composable
fun Confirm(text: String, yes: String, onDismiss: () -> Unit, @DrawableRes icon: Int = R.drawable.kit_trash_2, onYes: () -> Unit) {
    Ask(onDismiss, icon = icon, bad = true, confirm = { KButton(yes, bad = true) { onDismiss(); onYes() } }) { Text(text, style = MaterialTheme.typography.bodyLarge) }
}

private val OPEN = CubicBezierEasing(0.34f, 1.56f, 0.64f, 1f)
private val SHUT = CubicBezierEasing(0.3f, 0f, 0.2f, 1f)

/**
 * The Add button. While you are adding (`open`) the plus turns into a cross. `name`: what a screen reader calls it as it is now. In Expressive it does what TurboMusic's does (themes/expressive/style.css, .bt-add):
 * the circle blossoms into a nine-lobed cookie, turns a little and keeps turning slowly; closing runs the same motion backwards.
 */
@Composable
fun AddButton(open: Boolean, name: String, modifier: Modifier = Modifier, size: Dp = 44.dp, onClick: () -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val cookie = l.id == "expressive"
    val source = remember { MutableInteractionSource() }
    val bloom by animateFloatAsState(if (open) 1f else 0f, if (open) tween(520, easing = OPEN) else tween(460, easing = SHUT), label = "bloom")
    val turn by animateFloatAsState(if (open) 1f else 0f, if (open) tween(620, easing = OPEN) else tween(560, easing = SHUT), label = "turn")
    // paused while closed, never reset: a circle looks the same at any angle, so there is nothing to snap back from
    var spin by remember { mutableFloatStateOf(0f) }
    LaunchedEffect(open && cookie) { if (open && cookie) { var last = withFrameNanos { it }; while (true) withFrameNanos { spin = (spin + (it - last) / 7e9f * 360f) % 360f; last = it } } }
    val path = remember { Path() }
    Box(modifier.then(if (l.glass) Modifier.glassy(RoundedCornerShape(100.dp), source, p.accent) else Modifier.squeeze(source, 0.9f)).size(size).clickable(source, null, role = Role.Button, onClick = onClick).semantics { contentDescription = name }, contentAlignment = Alignment.Center) {
        if (cookie) Canvas(Modifier.fillMaxSize()) {
            val r = this.size.minDimension / 2 * (1f + 0.12f * bloom)
            path.rewind()
            for (i in 0 until 180) {
                val a = i * 2 * PI.toFloat() / 180
                val d = r * (1f - 0.075f * bloom * (1f - cos(9 * a)))
                val x = center.x + d * cos(a); val y = center.y + d * sin(a)
                if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
            }
            path.close()
            rotate(100f * turn + spin) { drawPath(path, p.accent) }
        } else if (!l.glass) {
            val shape = RoundedCornerShape(minOf(l.control, 22.dp))
            Box(Modifier.fillMaxSize().clip(shape).background(l.strong(p)).then(l.strongLine(p)?.let { Modifier.border(1.dp, it, shape) } ?: Modifier))
        }
        Icon(Icons.Filled.Add, null, Modifier.graphicsLayer { rotationZ = 135f * bloom }, tint = l.strongInk(p))
    }
}

/**
 * Less, a number that can also be typed, more. Everything keeps its place whatever the number is (`wide`: the room for it).
 * `less`, `more`, `set`: null when that cannot be done now. `value` is shown as it is given, and `set` gets what was typed as it was typed: what counts as a number is the app's to say.
 * `name`, `lessName`, `moreName`: what a screen reader says.
 */
@Composable
fun Stepper(value: String, name: String, lessName: String, moreName: String, less: (() -> Unit)?, more: (() -> Unit)?, set: ((String) -> Unit)?, modifier: Modifier = Modifier, unit: String = "", size: Dp = 38.dp, wide: Dp = 52.dp) {
    val p = LocalPalette.current
    val keyboard = LocalSoftwareKeyboardController.current
    // where the focus goes when the typing is done: only cleared, it would go to the first field of the page and bring the keyboard back up
    val nowhere = remember { FocusRequester() }
    var typed by remember { mutableStateOf<TextFieldValue?>(null) }
    var fresh by remember { mutableStateOf(false) }
    // the whole number is selected when it is touched, so that typing replaces it; the touch itself sets the cursor a moment later
    LaunchedEffect(fresh) { if (fresh) { delay(60); typed = typed?.let { it.copy(selection = TextRange(0, it.text.length)) } } }
    fun done() { val t = typed?.text?.trim(); typed = null; fresh = false; if (!t.isNullOrEmpty() && t != value) set?.invoke(t) }
    Row(modifier, verticalAlignment = Alignment.CenterVertically) {
        IconKey(R.drawable.kit_minus, lessName, size = size, bare = true, ink = p.fg, enabled = less != null) { less?.invoke() }
        Column(Modifier.width(wide), horizontalAlignment = Alignment.CenterHorizontally) {
            Box(Modifier.size(0.dp).clearAndSetSemantics { }.focusRequester(nowhere).focusable())
            BasicTextField(typed ?: TextFieldValue(value), { if (typed != null) typed = it },
                Modifier.fillMaxWidth().onFocusChanged { if (it.isFocused) { if (typed == null) { typed = TextFieldValue(value, TextRange(0, value.length)); fresh = true } } else if (typed != null) done() }.semantics { contentDescription = "$name: $value $unit".trim() },
                enabled = set != null, singleLine = true, textStyle = MaterialTheme.typography.titleSmall.copy(color = p.fg, textAlign = TextAlign.Center), cursorBrush = SolidColor(p.accent),
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal, imeAction = ImeAction.Done), keyboardActions = KeyboardActions(onDone = { keyboard?.hide(); nowhere.requestFocus() }))
            if (unit.isNotEmpty()) Text(unit, style = MaterialTheme.typography.labelSmall, color = p.muted, maxLines = 1, softWrap = false)
        }
        IconKey(R.drawable.kit_plus, moreName, size = size, bare = true, ink = p.fg, enabled = more != null) { more?.invoke() }
    }
}
