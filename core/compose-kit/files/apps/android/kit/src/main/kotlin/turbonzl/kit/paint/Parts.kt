@file:OptIn(ExperimentalLayoutApi::class, ExperimentalFoundationApi::class, ExperimentalMaterial3ExpressiveApi::class)

package turbonzl.kit.paint

import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.LocalPinnableContainer
import androidx.compose.foundation.lazy.grid.LazyGridState
import androidx.compose.foundation.gestures.scrollBy
import androidx.compose.animation.core.snap
import androidx.compose.ui.unit.Density
import androidx.compose.foundation.shape.CornerSize
import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.*
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.selection.selectable
import androidx.compose.animation.core.spring
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.LocalContentColor
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.zIndex
import kotlin.math.roundToInt
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.foundation.Canvas
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.graphics.Path
import kotlin.math.cos
import kotlin.math.sin
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.*
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.sp
import org.json.JSONArray
import org.json.JSONObject
import androidx.compose.material3.ExperimentalMaterial3ExpressiveApi
import androidx.compose.animation.core.AnimationSpec
import androidx.compose.animation.core.animate
import androidx.compose.animation.core.tween
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.material3.MaterialShapes
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.layout.onSizeChanged
import kotlin.math.abs
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import turbonzl.kit.*

/** Which corners of a row are round: the first and the last of a card. */
class Edge(val first: Boolean, val last: Boolean)

// ---------- small things ----------
@Composable
private fun colour(mark: String): Color? { val p = LocalPalette.current; return when (MarkKind.valueOf(mark.ifEmpty { MarkKind.none.name })) { MarkKind.none -> null; MarkKind.good -> p.good; MarkKind.warn -> p.warn; MarkKind.bad -> p.bad; MarkKind.accent -> p.accent } }

@Composable
fun Press(b: JSONObject, desk: Desk, modifier: Modifier = Modifier, before: () -> Unit = {}, value: Any? = null) {
    val tone = Tone.valueOf(b.text("tone")); val k = LocalKitchen.current
    KButton(b.text("label"), if (b.optBoolean("wide")) modifier.fillMaxWidth() else modifier, strong = tone == Tone.strong, bad = tone == Tone.bad, enabled = b.optBoolean("enabled"), icon = k.icon(b.text("icon"))) { before(); b.act()?.let { desk.use(it, value) } }
}
private fun items(menu: JSONArray?, desk: Desk, k: Kitchen): List<MenuItem> = menu.objects().map { i ->
    val a = i.optJSONObject("amount")
    fun side(o: JSONObject, name: String): (() -> Unit)? { val x = o.act(name) ?: return null; return { desk.use(x) } }
    val switch = if (i.has("switch")) i.optBoolean("switch") else null
    MenuItem(i.text("label"), i.optBoolean("bad"), i.optBoolean("on"), i.optBoolean("group"), k.icon(i.text("icon")), switch, a?.let { MenuCount(listOf(it.text("text"), it.text("unit")).filter(String::isNotEmpty).joinToString(" "), k.words.less(it.text("of")), k.words.more(it.text("of")), side(it, "less"), side(it, "more")) }, items(i.optJSONArray("under"), desk, k)) { i.act()?.let { desk.use(it, switch?.not()) } }
}

/** A key with only its icon, or with a word beside it. With a menu it opens that. */
@Composable
fun KeyOf(o: JSONObject, desk: Desk, size: Dp = 40.dp, bare: Boolean = false) {
    val k = LocalKitchen.current; val menus = LocalMenus.current; val spot = remember { Spot() }; val name = o.text("label"); val lit = o.optBoolean("on"); val draw = (if (lit) k.icon(o.text("icon") + "Filled") else null) ?: k.icon(o.text("icon")) ?: return; val id = "key:$name"; val on = o.optBoolean("enabled")
    val menu = o.optJSONArray("menu"); val tint = if (lit) LocalPalette.current.accent else null; val now by rememberUpdatedState(menu); val word = o.text("word"); val ink = if (o.optBoolean("bad") && !lit) LocalPalette.current.bad else null // red on the accent cannot be read
    if (word.isNotEmpty() && bare) {
        val source = remember { MutableInteractionSource() }; val c = if (lit) LocalPalette.current.accent else ink ?: LocalPalette.current.muted
        Row(Modifier.spot(spot).graphicsLayer { alpha = if (on) 1f else 0.45f }.squeeze(source, 0.93f).clip(CircleShape).clickable(source, LocalIndication.current, on, role = Role.Button) { if (menu != null) menus.open = MenuSpec(spot.rect, items(menu, desk, k), name) { items(now, desk, k) } else o.act()?.let { desk.use(it) } }.semantics { contentDescription = "$name $word" }.heightIn(min = size).padding(horizontal = 9.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) { Glyph(draw, null, Modifier.size(17.dp), c); Text(word, Modifier.clearAndSetSemantics { }, color = c, style = MaterialTheme.typography.labelMedium, maxLines = 1) }
        return
    }
    if (word.isNotEmpty()) {
        Box(Modifier.spot(spot).graphicsLayer { alpha = if (on) 1f else 0.45f }.semantics { contentDescription = "$name $word"; if (!on) disabled() }) { Chip(word, lit, leading = { if (ink != null) Glyph(draw, null, Modifier.size(17.dp), ink) else Glyph(draw, null, Modifier.size(17.dp)) }) { if (on) { if (menu != null) menus.open = MenuSpec(spot.rect, items(menu, desk, k), name, tint = tint, live = { items(now, desk, k) }) else o.act()?.let { desk.use(it) } } } }
        return
    }
    IconKey(draw, name, Modifier.spot(spot).then(if (menu != null) Modifier.lent(id) else Modifier), size, lit, bare, ink = ink, enabled = on) {
        if (menu != null) menus.open = MenuSpec(spot.rect, items(menu, desk, k), key = id, glassy = !bare, face = { Glyph(draw, null, Modifier.size(size * 0.46f)) }, tint = tint.takeIf { !bare }, live = { items(now, desk, k) }) else o.act()?.let { desk.use(it) }
    }
}
@Composable
private fun Said(text: String, tone: Tone, modifier: Modifier = Modifier) { val p = LocalPalette.current; val t = MaterialTheme.typography; when (tone) {
    Tone.plain -> Text(text, modifier, style = t.bodyLarge)
    Tone.strong -> Text(text, modifier, style = t.bodyLarge, fontWeight = FontWeight.SemiBold)
    Tone.quiet -> Text(text, modifier, style = t.bodyMedium, color = p.muted)
    Tone.title -> Text(text, modifier.padding(top = 4.dp).semantics { heading() }, style = t.titleSmall)
    Tone.big -> Text(text, modifier.semantics { heading() }, style = t.headlineMedium)
    Tone.figure -> Text(text, modifier, style = t.headlineSmall, color = p.accent)
    Tone.warn -> Text(text, modifier, style = t.bodyMedium, color = p.warn)
    Tone.bad -> Text(text, modifier, style = t.bodyMedium, color = p.bad)
} }
@Composable
private fun AmountOf(a: JSONObject, desk: Desk, size: Dp = 38.dp) {
    val say = LocalKitchen.current.words; val of = a.text("of"); val less = a.act("less"); val more = a.act("more"); val set = a.act("set")
    Stepper(a.text("text"), of, say.less(of), say.more(of), less?.let { { desk.use(it) } }, more?.let { { desk.use(it) } }, set?.let { { t -> desk.use(it, t) } }, unit = a.text("unit"), size = size)
}
/** A picture, or what stands in for one that is not there: an icon, or the first letter of its name. */
@Composable
private fun PictureOf(o: JSONObject, modifier: Modifier, shape: RoundedCornerShape) {
    val p = LocalPalette.current; val k = LocalKitchen.current; val url = o.text("url"); val name = o.text("name")
    BoxWithConstraints(modifier.clip(if (o.optBoolean("round")) CircleShape else shape).background(p.fg.copy(alpha = 0.06f)), contentAlignment = Alignment.Center) {
        val high = minOf(maxWidth, if (constraints.hasBoundedHeight) maxHeight else maxWidth); val icon = k.icon(o.text("icon"))
        if (name.isNotEmpty()) Text(name.take(1).uppercase(), Modifier.clearAndSetSemantics { }, color = p.muted, style = if (high > 80.dp) MaterialTheme.typography.headlineLarge else MaterialTheme.typography.titleMedium)
        else if (icon != null) Glyph(icon, null, Modifier.size((high * 0.42f).coerceIn(14.dp, 34.dp)), p.muted.copy(alpha = 0.6f))
        if (url.isNotEmpty()) k.photo(url, Modifier.matchParentSize())
    }
}
/** How wide a picture is for its height; `usual` where the place has its own. */
internal fun ratio(o: JSONObject, usual: Float): Float = when (PictureShape.valueOf(o.text("shape").ifEmpty { PictureShape.usual.name })) { PictureShape.usual -> usual; PictureShape.square -> 1f; PictureShape.wide -> 16 / 9f; PictureShape.tall -> 9 / 16f }
/** A row's picture: round, or cut as it says, at the sizes the desktop painter has. */
private fun thumb(o: JSONObject, edged: Boolean): Modifier {
    val small = if (edged) 48.dp else 38.dp
    if (o.optBoolean("round")) return Modifier.size(small)
    return when (PictureShape.valueOf(o.text("shape").ifEmpty { PictureShape.usual.name })) {
        PictureShape.square -> Modifier.size(small)
        PictureShape.tall -> Modifier.width(small * 0.75f).aspectRatio(9 / 16f)
        PictureShape.wide -> Modifier.width(if (edged) 144.dp else 112.dp).aspectRatio(16 / 9f)
        PictureShape.usual -> Modifier.width(if (edged) 116.dp else 76.dp).aspectRatio(16 / 9f)
    }
}
/** Three bars for what is playing, two for what is paused. */
@Composable
private fun PlayingSign(on: Boolean, ink: Color) {
    val w = LocalKitchen.current.words; val name = if (on) w.playing else w.paused
    Canvas(Modifier.size(18.dp).semantics { contentDescription = name }) {
        val bars = if (on) listOf(-5f to 9f, 0f to 15f, 5f to 11f) else listOf(-3.5f to 13f, 3.5f to 13f)
        for ((x, high) in bars) drawRoundRect(ink, Offset(center.x + (x - 1.5f).dp.toPx(), center.y - (high / 2).dp.toPx()), Size(3.dp.toPx(), high.dp.toPx()), CornerRadius(1.5.dp.toPx()))
    }
}
/** A star in the colour of its band, then the number, the count and the word. A screen reader hears the label. */
@Composable
private fun RatingOf(o: JSONObject, modifier: Modifier = Modifier) {
    val p = LocalPalette.current; val t = MaterialTheme.typography; val label = o.text("label")
    val ink = when (Band.valueOf(o.text("band"))) { Band.top -> p.top; Band.good -> p.good; Band.warn -> p.warn; Band.bad -> p.bad; Band.muted -> p.muted }
    Row(modifier.clip(CircleShape).background(p.fg.copy(alpha = 0.07f)).padding(horizontal = 8.dp, vertical = 4.dp).clearAndSetSemantics { contentDescription = label }, verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
        Canvas(Modifier.size(12.dp)) {
            val star = Path()
            for (i in 0 until 10) { val a = Math.PI * 2 * (i / 10.0 - 0.25); val far = size.minDimension / 2 * if (i % 2 == 0) 1f else 0.45f; val x = center.x + far * cos(a).toFloat(); val y = center.y + far * sin(a).toFloat(); if (i == 0) star.moveTo(x, y) else star.lineTo(x, y) }
            star.close(); drawPath(star, ink)
        }
        Text(o.text("number"), style = t.labelMedium, fontWeight = FontWeight.Bold, maxLines = 1)
        for (more in listOf(o.text("count"), o.text("word"))) if (more.isNotEmpty()) Text(more, style = t.labelSmall, color = p.muted, maxLines = 1)
    }
}
/** A line as wide as its share. */
@Composable
private fun Filled(share: Double, high: Dp, faint: Boolean = true) { val p = LocalPalette.current; val shape = RoundedCornerShape(high / 2); val to by animateFloatAsState(share.toFloat().coerceIn(0f, 1f), label = "share"); Box(Modifier.fillMaxWidth().height(high).clip(shape).background(if (faint) p.fg.copy(alpha = 0.1f) else Color.Transparent)) { Box(Modifier.fillMaxWidth(to).fillMaxHeight().clip(shape).background(p.accent)) } }

/** What a held finger opens its menu from. */
@Composable
private fun held(menu: JSONArray?, ask: JSONObject?, title: String, desk: Desk): Pair<Modifier, (() -> Unit)?> {
    val menus = LocalMenus.current; val k = LocalKitchen.current; val haptic = LocalHapticFeedback.current; val finger = remember { Finger() }; val corner = remember { arrayOf(Offset.Zero) }; val drop = with(LocalDensity.current) { 21.dp.toPx() }
    val now by rememberUpdatedState(menu); val asked = asked(menu); if (menu == null && ask == null) return Modifier to null
    fun show(at: Offset) { menus.open = MenuSpec(Rect(at, drop), items(now, desk, k), title) { items(now, desk, k) } }
    return Modifier.onGloballyPositioned { corner[0] = it.positionInRoot() }.follow(finger) to { haptic.performHapticFeedback(HapticFeedbackType.LongPress); val at = corner[0] + finger.at; if (now != null) show(at) else if (ask != null) { asked.value = { show(at) }; desk.use(ask) } }
}

@Composable
private fun Dots(menu: JSONArray?, ask: JSONObject?, title: String, desk: Desk) {
    val k = LocalKitchen.current; val menus = LocalMenus.current; val spot = remember { Spot() }; val now by rememberUpdatedState(menu); val id = "dots:$title"; val icon = turbonzl.kit.R.drawable.kit_ellipsis_vertical
    val asked = asked(menu); fun show() { menus.open = MenuSpec(spot.rect, items(now, desk, k), key = id, face = { Glyph(icon, null, Modifier.size(18.dp)) }) { items(now, desk, k) } }
    IconKey(icon, k.words.change(title), Modifier.spot(spot).lent(id), 40.dp, bare = true) { if (now != null) show() else if (ask != null) { asked.value = { show() }; desk.use(ask) } }
}

/** A menu that was asked of the core opens once a description has it. */
@Composable
private fun asked(menu: JSONArray?): MutableState<(() -> Unit)?> {
    val waiting = remember { mutableStateOf<(() -> Unit)?>(null) }
    LaunchedEffect(menu) { if (menu != null) waiting.value?.let { it(); waiting.value = null } }
    return waiting
}

// ---------- the one row ----------
/** `edge`: it stands on the page by itself or in a list of rows, and has a ground of its own; without one it lies in a card. */
@Composable
fun LineRow(l: JSONObject, desk: Desk, edge: Edge?, grip: (@Composable () -> Unit)? = null) {
    val p = LocalPalette.current; val look = LocalLook.current; val t = MaterialTheme.typography; val k = LocalKitchen.current; val haptic = LocalHapticFeedback.current; val source = remember { MutableInteractionSource() }
    val act = l.act(); val menu = l.optJSONArray("menu"); val mark = colour(l.text("mark")); val ticked = if (l.has("ticked")) l.optBoolean("ticked") else null; val long = l.optBoolean("long"); val title = l.text("title"); val note = l.text("note"); val lead = l.text("lead"); val value = l.text("value"); val pic = l.optJSONObject("picture")
    val ask = l.act("menu_act"); val (where, hold) = held(menu, ask, title, desk); val playing = if (l.has("playing")) l.optBoolean("playing") else null
    val inner = if (look.grouped) 6.dp else minOf(look.card, 5.dp); val shape = if (edge == null) RoundedCornerShape(minOf(look.card, 12.dp)) else { val a = if (edge.first) look.card else inner; val b = if (edge.last) look.card else inner; RoundedCornerShape(a, a, b, b) }
    val faded by animateFloatAsState(if (l.optBoolean("dim")) 0.5f else 1f, label = "dim")
    val state = ticked?.let { if (it) k.words.ticked else k.words.notTicked }
    val keys = l.optJSONArray("keys").objects(); val buttons = l.optJSONArray("buttons").objects(); val below = buttons.size + keys.size + (if (l.has("amount")) 3 else 0) + (if (value.isNotEmpty()) 1 else 0) > 4 // it would leave the words no room
    @Composable fun End() { l.optJSONObject("amount")?.let { AmountOf(it, desk) }; for (b in buttons) { Spacer(Modifier.width(8.dp)); Press(JSONObject(b.toString()).put("wide", false), desk) }; for (x in keys) KeyOf(x, desk, bare = true) }
    val right = l.optJSONObject("swipe_right")?.let { way(it) }; val left = l.optJSONObject("swipe_left")?.let { way(it) }
    // a swipe is also offered by name to what reads the screen out
    val ways = listOfNotNull(right, left).map { w -> CustomAccessibilityAction(w.word) { w.act?.let { desk.use(it) }; true } }
    Swiping(right, left, shape, desk) {
    Column(Modifier.fillMaxWidth().then(where).then(if (edge != null) Modifier.squeeze(source, 0.985f).card(shape) else Modifier).clip(shape)
        .then(if (act != null || hold != null) Modifier.combinedClickable(source, LocalIndication.current, onLongClickLabel = if (hold != null) k.words.menu else null, onLongClick = hold, onClick = { if (act != null) { if (ticked == false) haptic.performHapticFeedback(HapticFeedbackType.Confirm); desk.use(act) } }) else Modifier)
        .then(if (state != null) Modifier.semantics { stateDescription = state } else Modifier)
        .then(if (ways.isNotEmpty()) Modifier.semantics { customActions = ways } else Modifier)
        .heightIn(min = if (edge != null) 52.dp else 46.dp).padding(start = if (edge == null) 2.dp else if (pic != null) 8.dp else 14.dp, end = 4.dp, top = 3.dp, bottom = 3.dp), verticalArrangement = Arrangement.Center) {
      Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        if (ticked != null) { Mark(ticked); Spacer(Modifier.width(12.dp)) }
        // the sign of what is playing stands where the number did, or on the picture where there is none
        val rank = l.text("rank"); val inColumn = rank.isNotEmpty() || playing != null && pic == null
        if (inColumn) Box(Modifier.widthIn(min = 26.dp)) { if (playing != null) PlayingSign(playing, p.accent) else Text(rank, color = p.muted, style = t.labelLarge) }
        // a full dot is known, a ring is a guess
        if (mark != null && l.text("mark") != MarkKind.accent.name) { Box(Modifier.size(10.dp).then(if (l.optBoolean("guess")) Modifier.border(2.dp, mark, CircleShape) else Modifier.clip(CircleShape).background(mark))); Spacer(Modifier.width(12.dp)) }
        if (pic != null) {
            // the corner goes with the size: what suits a wide picture is a blob on a small cover
            val most = (look.card - 6.dp).coerceIn(4.dp, 12.dp)
            val cut = RoundedCornerShape(object : CornerSize { override fun toPx(shapeSize: Size, density: Density) = minOf(shapeSize.minDimension * 0.12f, with(density) { most.toPx() }) })
            Box(Modifier.padding(vertical = 4.dp).then(thumb(pic, edge != null)), contentAlignment = Alignment.Center) {
                PictureOf(pic, Modifier.fillMaxSize(), cut)
                if (playing != null && !inColumn) { Box(Modifier.matchParentSize().clip(cut).background(Color.Black.copy(alpha = 0.5f))); PlayingSign(playing, p.accent) }
            }
            Spacer(Modifier.width(12.dp))
        }
        k.icon(l.text("icon"))?.let { Glyph(it, null, Modifier.size(18.dp), p.accent); Spacer(Modifier.width(10.dp)) }
        Column(Modifier.weight(1f).graphicsLayer { alpha = faded }.padding(vertical = if (long) 8.dp else 2.dp)) {
            val beside = long && note.isNotEmpty() && ticked != null
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(buildAnnotatedString { if (lead.isNotEmpty()) { withStyle(SpanStyle(fontWeight = FontWeight.Bold)) { append(lead) }; append(" ") }; if (playing != null) withStyle(SpanStyle(color = p.accent)) { append(title) } else append(title); if (beside) withStyle(SpanStyle(color = p.muted)) { append(", $note") } }, Modifier.weight(1f, fill = false), style = t.bodyLarge, fontWeight = if (long) null else FontWeight.Medium, textDecoration = if (ticked == true) TextDecoration.LineThrough else null, maxLines = if (long) 6 else if (l.has("amount") || pic != null) 2 else 1, overflow = TextOverflow.Ellipsis)
                if (l.text("badge").isNotEmpty()) Text(l.text("badge"), Modifier.clip(RoundedCornerShape(minOf(look.control, 10.dp))).background(p.accent).padding(horizontal = 8.dp, vertical = 2.dp), color = p.accentInk, style = t.labelSmall, maxLines = 1)
            }
            if (note.isNotEmpty() && !beside) Text(note, style = t.bodySmall, color = p.muted, maxLines = if (long) 3 else if (pic != null) 2 else 1, overflow = TextOverflow.Ellipsis)
            if (l.has("share")) { Spacer(Modifier.height(4.dp)); Filled(l.optDouble("share"), 4.dp, false) }
        }
        if (value.isNotEmpty()) Text(value, Modifier.padding(horizontal = 10.dp), style = t.labelLarge, color = if (l.text("mark") == MarkKind.accent.name) p.accent else p.muted, maxLines = 1)
        l.optJSONObject("rating")?.let { RatingOf(it, Modifier.padding(start = 8.dp)) }
        if (!below) End()
        // the dots show that there is a menu, where nothing else stands at the end
        if ((menu != null || ask != null) && value.isEmpty() && !l.has("amount") && !l.has("buttons") && !l.has("keys")) Dots(menu, ask, title, desk)
        grip?.invoke()
      }
      if (below) FlowRow(Modifier.align(Alignment.End), itemVerticalAlignment = Alignment.CenterVertically) { End() }
    }
    }
}

/** A section whose rows are in the person's own order, while one of them is dragged by its grip. `ids`: as the core has them; once it has others, this is over. */
internal class Sorting(val ids: List<String>) {
    var from by mutableIntStateOf(-1); private set
    var to by mutableIntStateOf(-1); private set
    var held by mutableStateOf(false); private set
    private var pulled by mutableFloatStateOf(0f)
    val high = mutableStateMapOf<Int, Int>()
    /** Where the finger is on the screen, from its last move. */
    var at = 0f
    private fun tall(i: Int) = (high[i] ?: high.values.firstOrNull() ?: 0).toFloat()
    private fun top(i: Int): Float { var y = 0f; for (x in 0 until i) y += tall(x); return y }
    fun start(i: Int) { from = i; to = i; pulled = 0f; held = true }
    fun reset() { from = -1; to = -1; pulled = 0f; held = false }
    /** Goes among the rows next to it that can be moved themselves. Answers whether it has come to another place. */
    fun pull(by: Float): Boolean {
        if (from < 0) return false
        val first = first(); val last = last()
        pulled = (pulled + by).coerceIn(top(first) - top(from), top(last) + tall(last) - tall(from) - top(from))
        val was = to; val t = top(from) + pulled
        while (to < last && t + tall(from) > top(to + 1) + tall(to + 1) / 2) to++
        while (to > first && t < top(to - 1) + tall(to - 1) / 2) to--
        return to != was
    }
    private fun first(): Int { var i = from; while (i > 0 && ids[i - 1].isNotEmpty()) i--; return i }
    private fun last(): Int { var i = from; while (i < ids.lastIndex && ids[i + 1].isNotEmpty()) i++; return i }
    /** Whether there is further to go that way. */
    fun further(by: Float): Boolean = from >= 0 && if (by < 0) pulled > top(first()) - top(from) + 0.5f else pulled < top(last()) + tall(last()) - tall(from) - top(from) - 0.5f
    /** Let go: the rows stay as they are until the core has answered. Answers the moved row and the farthest it went past. */
    fun drop(): Pair<String, String>? { held = false; return if (from >= 0 && to != from) ids[from] to ids[to] else { reset(); null } }
    /** How far the `i`th row stands from its place. */
    fun aim(i: Int): Float = when {
        from < 0 -> 0f
        i == from -> if (to > from) top(to) + tall(to) - tall(from) - top(from) else top(to) - top(from)
        i > from && i <= to -> -tall(from)
        i >= to && i < from -> tall(from)
        else -> 0f
    }
    fun finger(): Float = pulled
    fun slot(i: Int): Int = when { from < 0 -> i; i == from -> to; i > from && i <= to -> i - 1; i >= to && i < from -> i + 1; else -> i }
}

/** One row of a sortable section: where it stands while another, or it, is dragged. */
@Composable
internal fun Sorted(sort: Sorting, i: Int, l: JSONObject, desk: Desk, shift: JSONObject, page: LazyGridState, seen: () -> ClosedFloatingPointRange<Float>) {
    val k = LocalKitchen.current; val p = LocalPalette.current; val haptic = LocalHapticFeedback.current; val id = sort.ids[i]
    val dragged = sort.held && sort.from == i
    // let go, it settles from where the finger left it
    val rest by animateFloatAsState(if (dragged) sort.finger() else sort.aim(i), if (dragged || sort.from < 0) snap() else spring(dampingRatio = 0.8f, stiffness = 500f), label = "row")
    fun send(passed: String) { desk.use(shift, JSONObject().put("id", id).put("passed", passed)) }
    val moves = listOfNotNull(
        sort.ids.getOrNull(i - 1)?.takeIf { it.isNotEmpty() }?.let { CustomAccessibilityAction(k.words.moveUp) { send(it); true } },
        sort.ids.getOrNull(i + 1)?.takeIf { it.isNotEmpty() }?.let { CustomAccessibilityAction(k.words.moveDown) { send(it); true } })
    val dragging = sort.held && sort.from == i
    // the row stays in being while it is held, however far the page goes
    val pin = LocalPinnableContainer.current
    DisposableEffect(dragging) { val held = if (dragging) pin?.pin() else null; onDispose { held?.release() } }
    // held near an edge, the page comes along as far as the rows it can go among do
    val zone = with(LocalDensity.current) { 64.dp.toPx() }; val speed = with(LocalDensity.current) { 700.dp.toPx() }
    if (dragging) LaunchedEffect(Unit) {
        var was = withFrameNanos { it }
        while (true) {
            val now = withFrameNanos { it }; val passed = ((now - was) / 1e9f).coerceAtMost(0.05f); was = now
            val room = seen(); val near = ((sort.at - room.endInclusive + zone) / zone).coerceIn(0f, 1f) - ((room.start + zone - sort.at) / zone).coerceIn(0f, 1f)
            if (near != 0f && sort.further(near) && sort.pull(page.scrollBy(near * speed * passed))) haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
        }
    }
    var spot by remember { mutableStateOf<LayoutCoordinates?>(null) }
    val grip: (@Composable () -> Unit)? = if (id.isEmpty()) null else ({
        Box(Modifier.size(44.dp).onGloballyPositioned { spot = it }.pointerInput(sort, i) {
            detectDragGestures(
                onDragStart = { at -> sort.start(i); spot?.let { sort.at = it.localToRoot(at).y }; haptic.performHapticFeedback(HapticFeedbackType.LongPress) },
                onDragEnd = { sort.drop()?.let { (_, passed) -> send(passed) } },
                onDragCancel = { sort.reset() },
            ) { change, by -> change.consume(); spot?.let { sort.at = it.localToRoot(change.position).y }; if (sort.pull(by.y)) haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove) }
        }.semantics { contentDescription = k.words.moveIt(l.text("title")); customActions = moves }, contentAlignment = Alignment.Center) { Glyph(turbonzl.kit.R.drawable.kit_grip_vertical, null, Modifier.size(20.dp), p.muted) }
    })
    // the corners go with where it stands now; the dragged one is solid, as a card's own fill would let the row under it show through
    val lifted = sort.from == i; val at = sort.slot(i)
    Box(Modifier.graphicsLayer { translationY = if (sort.from < 0) 0f else if (dragged) sort.finger() else rest }.then(if (lifted) Modifier.background(p.raised, RoundedCornerShape(LocalLook.current.card)) else Modifier)) { LineRow(l, desk, Edge(lifted || at == 0, lifted || at == sort.ids.lastIndex), grip) }
}

/** One side's `Swipe`, read whole when the row is built. */
private class Way(val icon: String, val word: String, val act: JSONObject?, val bad: Boolean, val leaves: Boolean)
private fun way(w: JSONObject) = Way(w.text("icon"), w.text("word"), w.act(), w.optBoolean("bad"), w.optBoolean("leaves"))

/** A row that can be pulled to either side; what that will do lies under it, in the strip it has left, and lights up once it is pulled far enough. */
@Composable
private fun Swiping(right: Way?, left: Way?, shape: Shape, desk: Desk, content: @Composable () -> Unit) {
    if (right == null && left == null) { content(); return }
    val p = LocalPalette.current; val look = LocalLook.current; val k = LocalKitchen.current; val haptic = LocalHapticFeedback.current; val scope = rememberCoroutineScope()
    // moved by the finger itself, not by a coroutine: a quick swipe would end before its last moves had arrived, and be taken for a short one
    var x by remember { mutableFloatStateOf(0f) }
    var settling by remember { mutableStateOf<Job?>(null) }
    suspend fun slide(to: Float, spec: AnimationSpec<Float>) = animate(x, to, animationSpec = spec) { v, _ -> x = v }
    var wide by remember { mutableIntStateOf(1) }
    val far = with(LocalDensity.current) { 84.dp.toPx() }
    val side by remember { derivedStateOf { if (x > 0.5f) 1 else if (x < -0.5f) -1 else 0 } }
    val armed by remember { derivedStateOf { abs(x) > far } }
    val toRight by rememberUpdatedState(right); val toLeft by rememberUpdatedState(left)
    LaunchedEffect(armed) { if (side != 0) haptic.performHapticFeedback(HapticFeedbackType.SegmentTick) }
    Box(Modifier.fillMaxWidth().onSizeChanged { wide = it.width }) {
        val w = if (side > 0) right else if (side < 0) left else null
        if (w != null) {
            val bad = w.bad; val ink = if (bad) p.bad else p.accent
            val on by animateFloatAsState(if (armed) 1f else 0f, spring(dampingRatio = 0.5f, stiffness = 500f), label = "armed")
            Box(Modifier.matchParentSize().drawWithContent { clipRect(left = if (x > 0) 0f else size.width + x, right = if (x > 0) x else size.width) { this@drawWithContent.drawContent() } }.clip(shape).background(ink.copy(alpha = 0.10f + 0.14f * on.coerceIn(0f, 1f))), contentAlignment = if (side > 0) Alignment.CenterStart else Alignment.CenterEnd) {
                Column(Modifier.width(84.dp).clearAndSetSemantics {}, horizontalAlignment = Alignment.CenterHorizontally) {
                    val face = when { look.expressive -> Modifier.morph(MaterialShapes.Circle, MaterialShapes.Cookie9Sided, ink, { 80f * on }) { on }; look.glass -> Modifier.glassy(RoundedCornerShape(100.dp), wash = ink.copy(alpha = 0.25f + 0.6f * on.coerceIn(0f, 1f))); else -> Modifier.clip(RoundedCornerShape(minOf(look.control, 16.dp))).background(ink.copy(alpha = on.coerceIn(0f, 1f))) }
                    Box(Modifier.size(32.dp).graphicsLayer { val g = (abs(x) / far).coerceIn(0f, 1f) * (0.86f + 0.14f * on); scaleX = g; scaleY = g }.then(face), contentAlignment = Alignment.Center) {
                        k.icon(w.icon)?.let { Glyph(it, null, Modifier.size(19.dp), if (on > 0.5f || look.expressive) (if (bad) Color.White else p.accentInk) else ink) }
                    }
                    Text(w.word, color = ink, style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.SemiBold, maxLines = 1)
                }
            }
        }
        Box(Modifier.graphicsLayer { translationX = x }.draggable(
            rememberDraggableState { d -> val to = x + d; x = if ((to > 0 && toRight == null) || (to < 0 && toLeft == null)) x + d * 0.25f else to },
            Orientation.Horizontal,
            onDragStarted = { settling?.cancel() },
            onDragStopped = { v -> settling = scope.launch {
                val go = if (x > 0) toRight else toLeft
                val flung = abs(v) > far * 14 && v * x > 0 && abs(x) > far * 0.4f
                if (go == null || !(abs(x) > far || flung)) slide(0f, spring(dampingRatio = 0.7f, stiffness = 500f))
                else if (go.leaves) { slide(wide * if (x > 0) 1f else -1f, tween(170)); go.act?.let { desk.use(it) }; delay(500); slide(0f, spring(stiffness = 500f)) }
                else { go.act?.let { desk.use(it) }; slide(0f, spring(dampingRatio = 0.62f, stiffness = 420f)) }
            } })) { content() }
    }
}
@Composable
private fun TileOf(o: JSONObject, desk: Desk, wide: Float = 4 / 3f) {
    val shape = RoundedCornerShape(LocalLook.current.card); val source = remember { MutableInteractionSource() }; val act = o.act(); val menu = o.optJSONArray("menu"); val ask = o.act("menu_act"); val (where, hold) = held(menu, ask, o.text("title"), desk); val more = LocalKitchen.current.words.menu
    Column(Modifier.fillMaxWidth().then(where).squeeze(source, 0.97f).card(shape).clip(shape).then(if (act != null || hold != null) Modifier.combinedClickable(source, LocalIndication.current, onLongClickLabel = if (hold != null) more else null, onLongClick = hold) { act?.let { desk.use(it) } } else Modifier)) {
        o.optJSONObject("picture")?.let { Box(if (it.optBoolean("round")) Modifier.padding(12.dp).widthIn(max = 200.dp).fillMaxWidth().aspectRatio(1f).align(Alignment.CenterHorizontally) else Modifier.fillMaxWidth().aspectRatio(ratio(it, wide))) {
            PictureOf(it, Modifier.fillMaxSize(), RoundedCornerShape(0.dp)); val badge = o.text("badge")
            if (badge.isNotEmpty()) Text(badge, Modifier.align(Alignment.BottomEnd).padding(6.dp).clip(RoundedCornerShape(minOf(LocalLook.current.control, 6.dp))).background(if (o.text("mark") == MarkKind.none.name) Color.Black.copy(alpha = 0.78f) else colour(o.text("mark"))!!).padding(horizontal = 6.dp, vertical = 2.dp), color = if (o.text("mark") == MarkKind.none.name) Color.White else Color.Black, style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.SemiBold)
            if (o.has("share")) Box(Modifier.align(Alignment.BottomCenter)) { Filled(o.optDouble("share"), 4.dp) }
        } }
        Row(Modifier.padding(start = 12.dp, end = if (menu != null || ask != null) 2.dp else 12.dp, top = 10.dp, bottom = 10.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            o.optJSONObject("by")?.let { ByOf(it, desk, 34.dp) }
            Column(Modifier.weight(1f)) { Text(o.text("title"), style = MaterialTheme.typography.titleSmall, maxLines = 2, minLines = 2, overflow = TextOverflow.Ellipsis); Text(o.text("note"), style = MaterialTheme.typography.bodySmall, color = LocalPalette.current.muted, maxLines = 2, overflow = TextOverflow.Ellipsis); o.optJSONObject("rating")?.let { RatingOf(it, Modifier.padding(top = 6.dp)) } }
            if (menu != null || ask != null) Dots(menu, ask, o.text("title"), desk)
        }
    }
}

/** A large picture with what is said of the thing under it, or beside it where the page is wide. */
@Composable
private fun HeaderOf(o: JSONObject, desk: Desk) {
    val p = LocalPalette.current; val t = MaterialTheme.typography; val k = LocalKitchen.current; val pic = o.getJSONObject("picture"); val shape = RoundedCornerShape(minOf(LocalLook.current.card, 16.dp))
    @Composable fun Said() = Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Text(o.text("title"), Modifier.semantics { heading() }, style = t.headlineMedium, fontWeight = FontWeight.Bold)
        val open = o.act("open")
        if (o.text("by").isNotEmpty()) Text(o.text("by"), if (open != null) Modifier.clickable(role = Role.Button) { desk.use(open) } else Modifier, color = if (open != null) p.accent else p.fg, style = t.titleMedium)
        if (o.text("facts").isNotEmpty()) Text(o.text("facts"), color = p.muted, style = t.bodySmall)
        o.optJSONObject("rating")?.let { RatingOf(it) }
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), itemVerticalAlignment = Alignment.CenterVertically) { for (b in o.optJSONArray("buttons").objects()) Press(b, desk); for (x in o.optJSONArray("keys").objects()) KeyOf(x, desk) }
    }
    BoxWithConstraints(Modifier.fillMaxWidth()) {
        val beside = maxWidth >= 560.dp; val side = if (beside) 200.dp else minOf(maxWidth * 0.6f, 220.dp)
        @Composable fun Large(modifier: Modifier) = PictureOf(pic, modifier.width(side).aspectRatio(ratio(pic, 1f).coerceAtLeast(1f)), shape)
        if (beside) Row(horizontalArrangement = Arrangement.spacedBy(20.dp)) { Large(Modifier); Box(Modifier.weight(1f)) { Said() } }
        else Column(verticalArrangement = Arrangement.spacedBy(14.dp)) { Large(Modifier.align(Alignment.CenterHorizontally)); Said() }
    }
}

/** Whose it is: a picture that can be pressed by itself. */
@Composable
private fun ByOf(o: JSONObject, desk: Desk, size: Dp) { val name = o.text("label"); PictureOf(o.getJSONObject("picture"), Modifier.size(size).clip(CircleShape).clickable(role = Role.Button) { o.act()?.let { desk.use(it) } }.semantics { contentDescription = name }, RoundedCornerShape(size)) }
@Composable
private fun SignOf(o: JSONObject) { val k = LocalKitchen.current; val icon = k.icon(o.text("icon")) ?: return; val ink = colour(o.text("mark")) ?: LocalPalette.current.muted; val shown = o.optBoolean("shown")
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(5.dp)) { Glyph(icon, if (shown) null else o.text("label"), Modifier.size(13.dp), ink); if (shown) Small(o.text("label")) } }

@Composable
private fun RemarkOf(o: JSONObject, desk: Desk) {
    val p = LocalPalette.current; val t = MaterialTheme.typography; val by = o.optJSONObject("by"); val (where, hold) = held(o.optJSONArray("menu"), null, o.text("name"), desk); val more = LocalKitchen.current.words.menu
    Row(Modifier.fillMaxWidth().padding(start = if (o.optBoolean("inset")) 46.dp else 0.dp).then(where).then(if (hold != null) Modifier.combinedClickable(null, null, onLongClickLabel = more, onLongClick = hold) { } else Modifier), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        if (by != null) ByOf(by, desk, 36.dp)
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
            o.optJSONObject("above")?.let { SignOf(it) }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) { Text(o.text("name"), Modifier.weight(1f, fill = false), style = t.labelLarge, fontWeight = FontWeight.SemiBold, color = if (o.optBoolean("strong")) p.accent else p.fg, maxLines = 1, overflow = TextOverflow.Ellipsis); Small(o.text("note")) }
            Text(spans(o.optJSONArray("spans"), desk), style = t.bodyMedium)
            val keys = o.optJSONArray("keys").objects(); val signs = o.optJSONArray("signs").objects()
            if (keys.isNotEmpty() || signs.isNotEmpty()) Row(Modifier.offset(x = (-9).dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) { for (x in keys) KeyOf(x, desk, 36.dp, bare = true); for (x in signs) SignOf(x) }
            o.optJSONObject("fold")?.let { f -> val open = if (f.has("open")) f.optBoolean("open") else null; val turn by animateFloatAsState(if (open == true) 180f else 0f, label = "turn")
                Row(Modifier.offset(x = (-8).dp).clip(CircleShape).clickable(role = Role.Button) { f.act()?.let { desk.use(it) } }.padding(horizontal = 8.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    if (open != null) Glyph(turbonzl.kit.R.drawable.kit_chevron_down, null, Modifier.size(14.dp).graphicsLayer { rotationZ = turn }, p.accent); Text(f.text("label"), color = p.accent, style = t.labelMedium, fontWeight = FontWeight.SemiBold)
                } }
        }
    }
}

/** Whether there is more than fits is only known once it is laid out. */
@Composable
private fun ProseOf(o: JSONObject, desk: Desk) {
    val lines = o.optInt("lines"); val k = LocalKitchen.current.words; var open by remember { mutableStateOf(false) }; var cut by remember { mutableStateOf(false) }
    Column(Modifier.fillMaxWidth().animateContentSize()) {
        Text(spans(o.optJSONArray("spans"), desk), style = MaterialTheme.typography.bodyMedium, maxLines = if (lines > 0 && !open) lines else Int.MAX_VALUE, overflow = TextOverflow.Ellipsis, onTextLayout = { if (!open) cut = it.hasVisualOverflow })
        if (cut || open) Text(if (open) k.showLess else k.showMore, Modifier.offset(x = (-8).dp).clip(CircleShape).clickable(role = Role.Button) { open = !open }.padding(horizontal = 8.dp, vertical = 6.dp), color = LocalPalette.current.accent, style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.SemiBold)
    }
}
@Composable
private fun spans(all: JSONArray?, desk: Desk): AnnotatedString { val p = LocalPalette.current; return buildAnnotatedString { for (x in all.objects()) { val go = x.act(); val strong = if (x.optBoolean("bold")) FontWeight.Bold else FontWeight.SemiBold
    val slant = if (x.optBoolean("italic")) FontStyle.Italic else null; val code = x.optBoolean("code"); val family = if (code) FontFamily.Monospace else null; val ground = if (code) p.fg.copy(alpha = 0.10f) else Color.Unspecified
    if (go != null) withLink(LinkAnnotation.Clickable(x.text("text"), TextLinkStyles(SpanStyle(color = p.accent, fontWeight = strong, fontStyle = slant, fontFamily = family, background = ground, textDecoration = TextDecoration.Underline))) { desk.use(go) }) { append(x.text("text")) }
    else withStyle(SpanStyle(fontWeight = if (x.optBoolean("bold")) FontWeight.Bold else null, fontStyle = slant, fontFamily = family, background = ground)) { append(x.text("text")) } } } }

/** A written page. With an `act` a press beside its links and boxes goes back to writing it. */
@Composable
private fun MarkdownOf(o: JSONObject, desk: Desk) {
    val p = LocalPalette.current; val act = o.act(); val size = 15.sp; val body = MaterialTheme.typography.bodyMedium.copy(fontSize = size, lineHeight = size * 1.4f)
    SelectionContainer {
        Column(Modifier.fillMaxWidth().then(if (act != null) Modifier.heightIn(min = 120.dp).clickable(remember { MutableInteractionSource() }, null) { desk.use(act) } else Modifier), verticalArrangement = Arrangement.spacedBy(7.dp)) {
            for (b in o.optJSONArray("blocks").objects()) when (BlockKind.valueOf(b.text("block"))) {
                BlockKind.heading -> { val at = size * when (b.optInt("level")) { 1 -> 1.5f; 2 -> 1.3f; 3 -> 1.15f; else -> 1.05f }; Text(spans(b.optJSONArray("spans"), desk), style = body.copy(fontSize = at, lineHeight = at * 1.3f, fontWeight = FontWeight.Bold)) }
                BlockKind.paragraph -> Text(spans(b.optJSONArray("spans"), desk), style = body)
                BlockKind.item -> Row(Modifier.padding(start = (b.optInt("depth") * 16).dp)) {
                    val ticked = if (b.has("ticked")) b.optBoolean("ticked") else null; val tick = b.act()
                    if (ticked == null) Text(b.text("mark"), Modifier.width(22.dp), style = body, color = p.accent, fontWeight = FontWeight.SemiBold)
                    else {
                        val said = b.optJSONArray("spans").objects().joinToString("") { it.text("text") }
                        Box(Modifier.width(32.dp).then(if (tick != null) Modifier.toggleable(value = ticked, role = Role.Checkbox) { desk.use(tick) } else Modifier).semantics { contentDescription = said }, contentAlignment = Alignment.CenterStart) { Mark(ticked) }
                    }
                    Text(spans(b.optJSONArray("spans"), desk), Modifier.weight(1f).alpha(if (ticked == true) 0.6f else 1f), style = body, textDecoration = if (ticked == true) TextDecoration.LineThrough else null)
                }
                BlockKind.quote -> Row(Modifier.height(IntrinsicSize.Min)) { Box(Modifier.width(3.dp).fillMaxHeight().background(p.accent)); Spacer(Modifier.width(10.dp)); Text(spans(b.optJSONArray("spans"), desk), style = body, color = p.muted) }
                BlockKind.code -> Text(b.text("text"), Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp)).background(p.fg.copy(alpha = 0.07f)).padding(10.dp), style = body.copy(fontSize = size * 0.85f, fontFamily = FontFamily.Monospace))
                BlockKind.rule -> Box(Modifier.fillMaxWidth().padding(vertical = 4.dp).height(1.dp).background(p.line))
            }
        }
    }
}

// ---------- the parts ----------
/** Parts under each other. Rows that follow each other stand together, without the room between other parts. */
@Composable
fun ColumnScope.Parts(all: List<JSONObject>, desk: Desk) {
    val names = steady(all); var i = 0
    while (i < all.size) {
        val from = i; if (all[i].text("part") != PartKind.line.name) { key(names[i]) { PartOf(all[i], desk) }; i++; continue }
        while (i < all.size && all[i].text("part") == PartKind.line.name) i++
        key("rows ${names[from]}") { Column { for (x in from until i) key(names[x]) { LineRow(all[x], desk, null) } } }
    }
}

@Composable
fun ColumnScope.PartOf(p: JSONObject, desk: Desk) {
    val k = LocalKitchen.current; val act = p.act(); fun use(v: Any?) { if (act != null) desk.use(act, v) }
    when (PartKind.valueOf(p.text("part"))) {
        PartKind.text -> Said(p.text("text"), Tone.valueOf(p.text("tone")))
        // shows the new side at once; the core's answer follows
        PartKind.switch -> Column { val now = p.optBoolean("on"); var on by remember { mutableStateOf(now) }; LaunchedEffect(p) { on = now }; Toggle(p.text("label"), on) { on = it; use(it) }; if (p.text("note").isNotEmpty()) Small(p.text("note")) }
        PartKind.choices -> ChoicesOf(p, desk) { use(it) }
        PartKind.pick -> Picker(p) { use(it) }
        PartKind.swatches -> FlowRow(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) { for (o in p.optJSONArray("options").objects()) key(o.text("id")) { SwatchOf(o, o.text("id") == p.text("on")) { use(o.text("id")) } } }
        PartKind.slider -> { val lo = p.optDouble("min"); val span = (p.optDouble("max") - lo).takeIf { it != 0.0 } ?: 1.0; val now = ((p.optDouble("value") - lo) / span).toFloat().coerceIn(0f, 1f); var v by remember { mutableFloatStateOf(now) }; LaunchedEffect(p) { v = now }
            Column(Modifier.fillMaxWidth()) {
                Row { Text(p.text("label"), Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium); Text(p.text("said"), style = MaterialTheme.typography.labelLarge, color = LocalPalette.current.muted) }
                Level(v, { v = it }, { use(lo + it * span) }, Modifier.semantics { contentDescription = p.text("label") }, steps = p.optInt("steps", 100))
            } }
        PartKind.number -> Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) { if (p.text("label").isNotEmpty()) Column(Modifier.weight(1f)) { Text(p.text("label"), style = MaterialTheme.typography.bodyLarge); if (p.text("note").isNotEmpty()) Small(p.text("note")) }; AmountOf(p.getJSONObject("amount"), desk, 42.dp) }
        PartKind.buttons -> FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) { for (b in p.optJSONArray("buttons").objects()) { val i = k.icon(b.text("icon")); if (i != null && b.text("tone") == Tone.plain.name && b.optBoolean("enabled") && !b.optBoolean("wide")) Chip(b.text("label"), false, leading = { Glyph(i, null, Modifier.size(16.dp)) }) { b.act()?.let { desk.use(it) } } else Press(b, desk) } }
        PartKind.field -> { val f = p.getJSONObject("field"); val now = desk.fields[f.text("id")]?.trim(); Column(verticalArrangement = Arrangement.spacedBy(8.dp)) { Typed(f, desk, p.act("live"), p.act("left")); p.optJSONObject("save")?.let { b -> if (now != null && now != f.text("text")) Press(b, desk, value = now) } } }
        PartKind.line -> LineRow(p, desk, null)
        PartKind.tile -> TileOf(p, desk)
        PartKind.header -> HeaderOf(p, desk)
        PartKind.picture -> PictureOf(p, if (p.optBoolean("round")) Modifier.align(Alignment.CenterHorizontally).size(160.dp) else Modifier.align(Alignment.CenterHorizontally).widthIn(max = when (p.text("shape")) { PictureShape.square.name -> 320.dp; PictureShape.tall.name -> 260.dp; else -> Dp.Infinity }).fillMaxWidth().aspectRatio(ratio(p, 16 / 10f)), RoundedCornerShape(LocalLook.current.card))
        PartKind.shelf -> { val all = p.optJSONArray("items").objects(); LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) { itemsIndexed(all, key = { i, o -> "${o.text("id")} $i" }) { _, o -> val wide = when (o.optJSONObject("picture")?.text("shape")) { PictureShape.square.name -> 150.dp; PictureShape.tall.name -> 130.dp; else -> 190.dp }; Box(Modifier.width(wide)) { TileOf(o, desk, 16 / 9f) } } } }
        PartKind.links -> BoxWithConstraints { val across = if (maxWidth > 700.dp) 3 else 2; val shape = RoundedCornerShape(LocalLook.current.card)
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) { for (row in p.optJSONArray("links").objects().chunked(across)) Row(Modifier.height(IntrinsicSize.Min), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                for (o in row) Column(Modifier.weight(1f).fillMaxHeight().card(shape).clip(shape).clickable { o.act()?.let { desk.use(it) } }.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) { k.icon(o.text("icon"))?.let { Glyph(it, null, Modifier.size(22.dp), LocalPalette.current.accent) }; Text(o.text("title"), style = MaterialTheme.typography.titleSmall); Small(o.text("note")) }
                repeat(across - row.size) { Spacer(Modifier.weight(1f)) }
            } } }
        PartKind.step -> StepOf(p, desk)
        PartKind.prose -> ProseOf(p, desk)
        PartKind.markdown -> MarkdownOf(p, desk)
        PartKind.remark -> RemarkOf(p, desk)
        PartKind.map -> MapOf(p, desk)
        PartKind.numbers -> { val all = p.optJSONArray("numbers").objects()
            if (!p.optBoolean("tiles")) Row(horizontalArrangement = Arrangement.spacedBy(24.dp)) { for (n in all) NumberOf(n) }
            else BoxWithConstraints { val across = if (maxWidth > 700.dp) 4 else 2; Column(verticalArrangement = Arrangement.spacedBy(8.dp)) { for (row in all.chunked(across)) Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { for (n in row) Box(Modifier.weight(1f).card().padding(14.dp)) { NumberOf(n) }; repeat(across - row.size) { Spacer(Modifier.weight(1f)) } } } } }
        PartKind.bars -> BarsOf(p)
        PartKind.heat -> HeatOf(p)
        PartKind.meter -> Column(verticalArrangement = Arrangement.spacedBy(5.dp)) { Row { Text(p.text("label"), Modifier.weight(1f), style = MaterialTheme.typography.labelLarge); Small(p.text("note")) }; Filled(p.optDouble("share"), 8.dp) }
        PartKind.code -> CodeOf(p.text("text"), p.text("label"), Modifier.align(Alignment.CenterHorizontally))
        PartKind.busy -> Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) { Loading(Modifier.size(28.dp)); Said(p.text("text"), Tone.quiet) }
        PartKind.blank -> k.icon(p.text("icon")).let { if (it != null) Blank(it, p.text("text")) else Said(p.text("text"), Tone.quiet) }
        PartKind.arrange -> ArrangeOf(p, desk)
        PartKind.calendar -> CalendarOf(p, desk)
        PartKind.appearance -> { val w = k.wearing(); val name = p.text("act"); fun set(what: String, v: Any) = desk.use(JSONObject().put("act", name).put("of", what), v)
            AppearancePanel(w.style, w.palette, w.follow, w.palettes, sample(p, p.text("add")), { set("style", it) }, { set("palette", it) }, { set("follow", it) }, k.words.run { PanelWords(look, lookNote, colours, coloursNote, dark, light, follow, preview) }) }
        PartKind.lookSample -> Preview(sample(p, p.text("button")), k.words.preview)
        PartKind.textSample -> CaptionOf(p)
        PartKind.own -> k.own(p.text("name"))
    }
}
private fun sample(p: JSONObject, button: String) = PreviewWords(p.text("search"), button, p.text("title"), p.optJSONArray("lines").let { a -> List(a?.length() ?: 0) { i -> a!!.getJSONArray(i).let { it.getString(0) to it.getString(1) } } }, p.optJSONArray("menu").words())
@Composable
private fun NumberOf(n: JSONObject) = Column { Text(n.text("big"), style = MaterialTheme.typography.titleLarge); Small(n.text("small")) }

@Composable
private fun ChoicesOf(p: JSONObject, desk: Desk, use: (String) -> Unit) {
    val on = p.optJSONArray("on").words(); val all = p.optJSONArray("options").objects(); val many = p.optBoolean("many"); val beside = p.optJSONObject("beside")
    // whether one or several can be on is only heard
    @Composable fun Chips() { for (o in all) key(o.text("id")) { val yes = o.text("id") in on; Chip(o.text("label"), yes, Modifier.semantics { if (many) toggleableState = androidx.compose.ui.state.ToggleableState(yes) else { selected = yes; role = Role.RadioButton } }) { use(o.text("id")) } }; if (beside != null) Press(beside, desk) }
    when (Spread.valueOf(p.text("set"))) {
        Spread.chips -> FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp), itemVerticalAlignment = Alignment.CenterVertically) { Chips() }
        Spread.line -> Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) { Chips() }
        Spread.tiles -> Column(verticalArrangement = Arrangement.spacedBy(6.dp)) { val c = LocalPalette.current; val shape = RoundedCornerShape(minOf(LocalLook.current.card, 12.dp))
            for (two in all.chunked(2)) Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                for (o in two) { val yes = o.text("id") in on
                    Row(Modifier.weight(1f).heightIn(min = 44.dp).clip(shape).background(c.raised.copy(alpha = 0.4f)).border(if (yes) 2.dp else 1.dp, if (yes) c.accent else c.muted.copy(alpha = 0.35f), shape).then(if (many) Modifier.toggled(yes) { use(o.text("id")) } else Modifier.selectable(yes, role = Role.RadioButton) { use(o.text("id")) }).padding(horizontal = 12.dp), verticalAlignment = Alignment.CenterVertically) { Text(o.text("label"), Modifier.weight(1f), style = MaterialTheme.typography.labelLarge, maxLines = 1, overflow = TextOverflow.Ellipsis); if (yes) Glyph(turbonzl.kit.R.drawable.kit_check, null, Modifier.size(16.dp), c.accent) } }
                repeat(2 - two.size) { Spacer(Modifier.weight(1f)) }
            }
            if (beside != null) Press(beside, desk) }
        Spread.pill -> Column(verticalArrangement = Arrangement.spacedBy(8.dp)) { Segments(all.map { o -> Seg(o.text("label"), o.text("id") in on, if (o.text("label").length > 10) 1.7f else 1f) { use(o.text("id")) } }); if (beside != null) Press(beside, desk) }
    }
}
private fun Modifier.toggled(on: Boolean, press: () -> Unit) = clickable(role = Role.Checkbox, onClick = press).semantics { toggleableState = androidx.compose.ui.state.ToggleableState(on) }

/** Few choices open a menu; many, with headings, open a sheet, because a menu of fifty is no menu. */
@Composable
private fun Picker(p: JSONObject, choose: (String) -> Unit) {
    val all = p.optJSONArray("options").objects(); val on = p.text("on"); val say = LocalKitchen.current.words; fun name(id: String) = all.firstOrNull { it.text("id") == id }?.text("label") ?: id
    if (all.none { it.has("group") }) { Pick(p.text("label"), all.map { it.text("id") }, on, ::name, { null }) { choose(it) }; return }
    var open by remember { mutableStateOf(false) }
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) { Text(p.text("label"), Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium); KButton(name(on)) { open = true } }
    if (open) Sheet({ open = false }, p.text("label")) { Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState()).padding(bottom = 16.dp)) {
        var group = ""; for (o in all) { val g = o.text("group"); if (g != group) { group = g; Text(g, Modifier.padding(start = 6.dp, top = 14.dp, bottom = 4.dp).semantics { heading() }, style = MaterialTheme.typography.titleSmall, color = LocalPalette.current.muted) }
            Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(minOf(LocalLook.current.card, 12.dp))).clickable { open = false; choose(o.text("id")) }.padding(horizontal = 8.dp, vertical = 9.dp), verticalAlignment = Alignment.CenterVertically) { Text(o.text("label"), Modifier.weight(1f), style = MaterialTheme.typography.bodyLarge); if (o.text("id") == on) Glyph(turbonzl.kit.R.drawable.kit_check, say.chosen, Modifier.size(18.dp), LocalPalette.current.accent) } }
    } }
}

/** A round sample of a colour, or half one and half another. */
@Composable
private fun SwatchOf(o: JSONObject, on: Boolean, choose: () -> Unit) {
    val p = LocalPalette.current; val one = hex(o.text("colour")) ?: Color.Gray; val two = hex(o.text("inner")); val name = o.text("label")
    Canvas(Modifier.size(42.dp).clip(CircleShape).selectable(on, role = Role.RadioButton, onClick = choose).semantics { contentDescription = name }) {
        val r = size.minDimension / 2; if (on) { drawCircle(p.accent, r); drawCircle(p.bg, r - 2.dp.toPx()) }
        val inner = r - 4.dp.toPx(); drawCircle(if (on) p.fg else p.line, inner + 1.5.dp.toPx()); drawCircle(one, inner)
        if (two != null) drawArc(two, -90f, 180f, true, Offset(center.x - inner, center.y - inner), Size(inner * 2, inner * 2))
    }
}

@Composable
internal fun Typed(f: JSONObject, desk: Desk, live: JSONObject? = null, left: JSONObject? = null) {
    val id = f.text("id"); val lines = f.optInt("lines", 1); val kind = Typing.valueOf(f.text("kind")); var here by remember { mutableStateOf(false) }; val focus = LocalFocusManager.current
    fun leave() { val now = desk.fields[id]?.trim(); if (left != null && now != null && now != f.text("text")) desk.use(left, now) }
    // what the app's core writes over a field nobody is in (a box ticked on the written page) takes the place of what was typed in it
    LaunchedEffect(f.text("text")) { val text = f.text("text"); val was = desk.said.put(id, text); if (was != null && was != text && !here) desk.fields.remove(id) }
    KField(desk.fields[id] ?: f.text("text"), { desk.fields[id] = it; if (live != null) desk.use(live, it) }, f.text("label"), Modifier.fillMaxWidth().onFocusChanged { if (here && !it.isFocused) leave(); here = it.isFocused }.then(if (lines <= 1) Modifier else Modifier.heightIn(min = (30 + lines * 24).dp)), lines <= 1, if (kind == Typing.secret && !here) PasswordVisualTransformation() else VisualTransformation.None,
        when (kind) {
            Typing.words, Typing.title -> KeyboardOptions(capitalization = if (kind == Typing.title) KeyboardCapitalization.Words else KeyboardCapitalization.Sentences)
            Typing.number -> KeyboardOptions(keyboardType = KeyboardType.Decimal); Typing.address -> KeyboardOptions(keyboardType = KeyboardType.Uri, autoCorrectEnabled = false)
            Typing.secret -> KeyboardOptions(keyboardType = KeyboardType.Password, autoCorrectEnabled = false); Typing.code -> KeyboardOptions(autoCorrectEnabled = false, keyboardType = KeyboardType.Ascii)
        }.let { if (left != null && lines <= 1) it.copy(imeAction = ImeAction.Done) else it }, if (left != null) KeyboardActions(onDone = { focus.clearFocus() }) else KeyboardActions.Default)
}

/** Which places are in, and in what order. A row is pressed to put it in or take it out; one that is in is dragged by its grip, and the others make way. */
@Composable
private fun ArrangeOf(o: JSONObject, desk: Desk) {
    val k = LocalKitchen.current; val p = LocalPalette.current; val haptic = LocalHapticFeedback.current
    val rows = o.optJSONArray("rows").objects(); val flip = o.act("flip"); val shift = o.act("shift")
    val base = rows.map { it.text("id") }; val chosen = rows.count { it.optBoolean("on") }
    // the order shown: the core's, until a row is dragged
    var order by remember(base) { mutableStateOf(base) }
    var held by remember { mutableStateOf<String?>(null) }; var top by remember { mutableFloatStateOf(0f) }
    val high = 54.dp; val step = with(LocalDensity.current) { high.toPx() }
    fun move(id: String, to: Int) { order = order.toMutableList().apply { remove(id); add(to, id) } }
    fun send(id: String, to: Int) { shift?.let { desk.use(it, JSONObject().put("id", id).put("to", to)) } }
    Box(Modifier.fillMaxWidth().height(high * rows.size)) {
        for (row in rows) key(row.text("id")) {
            val id = row.text("id"); val label = row.text("label"); val on = row.optBoolean("on"); val fixed = row.optBoolean("fixed"); val full = row.optBoolean("full")
            val at = order.indexOf(id); val lifted = held == id
            val rest by animateFloatAsState(at * step, spring(dampingRatio = 0.75f, stiffness = 500f), label = "row")
            val shape = RoundedCornerShape(LocalLook.current.card)
            Row(Modifier.fillMaxWidth().height(high).zIndex(if (lifted) 1f else 0f).graphicsLayer { translationY = if (lifted) top else rest }.clip(shape).then(if (lifted) Modifier.background(p.raised) else Modifier)
                .toggleable(value = on, enabled = !fixed && !full, role = Role.Checkbox) { flip?.let { desk.use(it, id) } }
                .semantics { if (on) customActions = listOfNotNull(
                    if (at > 0) CustomAccessibilityAction(k.words.moveUp) { send(id, at - 1); true } else null,
                    if (at < chosen - 1) CustomAccessibilityAction(k.words.moveDown) { send(id, at + 1); true } else null) }
                .graphicsLayer { alpha = if (full) 0.45f else 1f }.padding(start = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(22.dp)) { k.icon(row.text("icon"))?.let { Glyph(it, null, Modifier.size(22.dp), if (on) LocalContentColor.current else p.muted) } }
                Text(label, Modifier.weight(1f).padding(horizontal = 14.dp), color = if (on) Color.Unspecified else p.muted, style = MaterialTheme.typography.bodyLarge, maxLines = 1, overflow = TextOverflow.Ellipsis)
                if (on) Glyph(turbonzl.kit.R.drawable.kit_check, null, Modifier.size(20.dp), if (fixed) p.muted else p.accent)
                Box(Modifier.size(44.dp).then(if (!on) Modifier else Modifier.pointerInput(id, base) {
                    detectDragGestures(
                        onDragStart = { held = id; top = order.indexOf(id) * step },
                        onDragEnd = { held = null; val to = order.indexOf(id); if (to != base.indexOf(id)) send(id, to) },
                        onDragCancel = { held = null; order = base },
                    ) { change, by ->
                        change.consume(); top = (top + by.y).coerceIn(0f, (chosen - 1) * step)
                        val to = (top / step).roundToInt()
                        if (to != order.indexOf(id)) { move(id, to); haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove) }
                    }
                }.semantics { contentDescription = k.words.moveIt(label) }), contentAlignment = Alignment.Center) {
                    if (on) Glyph(turbonzl.kit.R.drawable.kit_grip_vertical, null, Modifier.size(20.dp), p.muted)
                }
            }
        }
    }
}

/** A month: its name between two arrows, the days of the week over seven columns, and a round button for each day. */
@Composable
private fun CalendarOf(o: JSONObject, desk: Desk) {
    val p = LocalPalette.current; val t = MaterialTheme.typography
    val heads = o.optJSONArray("heads").words(); val days = o.optJSONArray("days").objects()
    val turns = listOf(o.act("earlier") to o.text("before"), o.act("later") to o.text("after"))
    @Composable fun Turn(i: Int) { val (act, name) = turns[i]
        Box(Modifier.size(44.dp).clip(CircleShape).clickable(onClickLabel = name, role = Role.Button) { act?.let { desk.use(it) } }.semantics { contentDescription = name }, contentAlignment = Alignment.Center) { Glyph(turbonzl.kit.R.drawable.kit_arrow_left, null, Modifier.size(20.dp).graphicsLayer { scaleX = if (i == 0) 1f else -1f }, p.muted) } }
    Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
        Column(Modifier.widthIn(max = 420.dp).fillMaxWidth()) {
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) { Turn(0); Text(o.text("title"), Modifier.weight(1f).semantics { heading() }, style = t.titleMedium, textAlign = TextAlign.Center); Turn(1) }
            Row(Modifier.fillMaxWidth()) { for (h in heads) Text(h, Modifier.weight(1f).padding(vertical = 4.dp), color = p.muted, style = t.labelMedium, textAlign = TextAlign.Center) }
            for (week in days.chunked(7)) Row(Modifier.fillMaxWidth().height(44.dp), verticalAlignment = Alignment.CenterVertically) {
                for (d in week) Box(Modifier.weight(1f), contentAlignment = Alignment.Center) {
                    val label = d.text("label"); val said = d.text("said"); val on = d.optBoolean("on"); val now = d.optBoolean("today"); val act = d.act()
                    if (label.isNotEmpty()) Box(Modifier.size(40.dp).clip(CircleShape).then(if (on) Modifier.background(p.accent) else if (now) Modifier.border(1.5.dp, p.accent, CircleShape) else Modifier)
                        .then(if (act != null) Modifier.selectable(selected = on, role = Role.Button) { desk.use(act) } else Modifier).semantics { contentDescription = said }, contentAlignment = Alignment.Center) {
                        Text(label, color = if (on) p.accentInk else Color.Unspecified, style = t.bodyMedium, fontWeight = if (on || now) FontWeight.Bold else null)
                    }
                }
                repeat(7 - week.size) { Spacer(Modifier.weight(1f)) }
            }
        }
    }
}

/** A step of a method. With an `act` somebody is working by it, so it is large and can be ticked. */
@Composable
private fun StepOf(s: JSONObject, desk: Desk) {
    val p = LocalPalette.current; val say = LocalKitchen.current.words; val act = s.act(); val done = s.optBoolean("done"); val now = s.optBoolean("now"); val shape = RoundedCornerShape(LocalLook.current.card); val nth = "${s.optInt("number")}"
    val style = if (act != null) MaterialTheme.typography.headlineSmall.copy(fontWeight = FontWeight.Normal) else MaterialTheme.typography.bodyLarge
    val body = spans(s.optJSONArray("spans"), desk)
    val box = if (act == null) Modifier else Modifier.card(shape).clip(shape).then(if (now) Modifier.border(2.dp, p.accent, shape) else Modifier).clickable { desk.use(act) }.padding(16.dp)
    Row(Modifier.fillMaxWidth().then(box), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        Box(Modifier.padding(top = 1.dp).size(if (act != null) 34.dp else 26.dp).clip(CircleShape).background(if (done) p.good else p.accent), contentAlignment = Alignment.Center) { if (done) Glyph(turbonzl.kit.R.drawable.kit_check, say.stepFinished(nth), Modifier.size(18.dp), p.bg) else Text(nth, color = p.accentInk, style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold) }
        Text(body, Modifier.weight(1f).graphicsLayer { alpha = if (done) 0.5f else 1f }, style = style, textAlign = TextAlign.Start)
    }
}
