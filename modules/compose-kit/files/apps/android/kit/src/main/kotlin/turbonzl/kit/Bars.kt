@file:OptIn(ExperimentalMaterial3ExpressiveApi::class)

// What frames an app: the wash of light behind it, the bar along the top, the pages along the bottom, and short messages.
package turbonzl.kit

import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.unit.sp
import androidx.annotation.DrawableRes
import androidx.compose.animation.*
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Clear
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.*
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.lerp
import com.kyant.backdrop.backdrops.LayerBackdrop
import turbonzl.kit.liquid.LiquidBottomTab
import turbonzl.kit.liquid.LiquidBottomTabs

/** The page itself. Liquid Glass: the engine's four soft lights, so that glass has something to bend; the other styles are one colour. */
@Composable
fun Modifier.wash(whole: Boolean = true): Modifier {
    val p = LocalPalette.current
    if (!LocalLook.current.glass) return background(p.bg)
    val d = p.dark
    val lights: DrawScope.() -> Unit = {
        drawRect(p.bg)
        fun light(x: Float, y: Float, wide: Float, high: Float, c: Color, a: Float) {
            val r = wide.dp.toPx()
            withTransform({ translate(size.width * x, size.height * y); scale(1f, high / wide, Offset.Zero) }) { drawCircle(Brush.radialGradient(listOf(c.copy(alpha = a), c.copy(alpha = 0f)), Offset.Zero, r), r, Offset.Zero) }
        }
        light(0.06f, -0.08f, 595f, 397f, p.accent, if (d) 0.40f else 0.46f)
        light(0.98f, 0.06f, 499f, 365f, p.top, if (d) 0.30f else 0.38f)
        light(0.62f, 1.12f, 555f, 397f, p.bad, if (d) 0.18f else 0.22f)
        light(0.30f, 0.60f, 384f, 288f, p.good, if (d) 0.10f else 0.16f)
    }
    return if (whole) ground(p, draw = lights) else drawBehind(lights)
}

/** One page in the dock; `count`: how many things wait there, 0 shows nothing. */
data class DockItem(@DrawableRes val icon: Int, val label: String, val count: Int = 0)

/** The copy of the pages that shows in the glass dock's lens is painted in one colour, the accent: there a number on its badge has to be a hole. */
internal val LocalOneColour = staticCompositionLocalOf { false }

/** The number hangs outside the icon's upper corner, with a gap cut out of the icon around it, so that the icon stays whole. It takes no room: nothing moves when a number comes or goes. */
@Composable
private fun DockIcon(item: DockItem, size: Dp, ink: Color, modifier: Modifier = Modifier) = Box(modifier) {
    if (item.count <= 0) { Glyph(item.icon, null, Modifier.size(size), ink); return@Box }
    val p = LocalPalette.current
    val hole = LocalOneColour.current
    val high = 14.dp; val x = size - 4.dp; val y = (-6).dp; val gap = 2.dp
    val round = minOf(LocalLook.current.control, high / 2)
    var wide by remember { mutableIntStateOf(0) }
    Glyph(item.icon, null, Modifier.size(size).graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }.drawWithContent {
        drawContent()
        val w = maxOf(wide.toFloat(), high.toPx()) + 2 * gap.toPx(); val left = (x - gap).toPx()
        drawRoundRect(Color.Black, Offset(if (layoutDirection == LayoutDirection.Ltr) left else this.size.width - left - w, (y - gap).toPx()), Size(w, (high + gap * 2).toPx()), CornerRadius((round + gap).toPx()), blendMode = BlendMode.Clear)
    }, ink)
    Box(Modifier.align(Alignment.TopStart).offset(x = x, y = y).wrapContentSize(Alignment.TopStart, unbounded = true).onSizeChanged { wide = it.width }.height(high).widthIn(min = high)
        .graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }.clip(RoundedCornerShape(round)).background(p.accent).padding(horizontal = if (item.count > 9) 4.dp else 0.dp), contentAlignment = Alignment.Center) {
        val small = with(LocalDensity.current) { 9.5.dp.toSp() } // the badge does not grow with the phone's text size, so neither does what is in it
        Text(if (item.count > 99) "99+" else "${item.count}", if (hole) Modifier.drawWithContent {
            val canvas = drawContext.canvas
            canvas.saveLayer(Rect(Offset.Zero, this.size), Paint().apply { blendMode = BlendMode.DstOut }); drawContent(); canvas.restore()
        } else Modifier, color = p.accentInk, fontSize = small, lineHeight = small, letterSpacing = 0.sp, fontWeight = FontWeight.Bold, maxLines = 1, softWrap = false)
    }
}

/** `visit` is also called for the page that is open already (back to its start, or up to its top: the app's to say). The pages: Apple's glass bar in Liquid Glass (drag the lens along it), the engine's bottom slab in Expressive, a bar along the edge in the others. */
@Composable
fun Dock(items: List<DockItem>, at: Int, behind: LayerBackdrop, visit: (Int) -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val now by rememberUpdatedState(at)
    val go by rememberUpdatedState(visit)
    if (l.glass && GlassStage.panes < 3) {
        // the same bar without its lens, for the first moments
        Row(Modifier.fillMaxWidth().glass(behind, 100.dp, pane = 3).height(64.dp).padding(4.dp)) {
            for ((i, item) in items.withIndex()) Column(Modifier.weight(1f).fillMaxHeight().clip(RoundedCornerShape(100.dp)).background(if (i == at) p.fg.copy(alpha = 0.1f) else Color.Transparent), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(2.dp, Alignment.CenterVertically)) {
                val ink = if (i == at) p.accent else p.fg
                DockIcon(item, 23.dp, ink); Text(item.label, style = MaterialTheme.typography.labelSmall, color = ink)
            }
        }
        return
    }
    if (l.glass) {
        key(items.size) {
            LiquidBottomTabs(remember { { now } }, { if (it != now) go(it) }, behind, items.size, Modifier.fillMaxWidth(), onTabAgain = { go(it) }) {
                for ((i, item) in items.withIndex()) LiquidBottomTab({ go(i) }, Modifier.semantics { selected = i == at }) {
                    DockIcon(item, 23.dp, p.fg)
                    Text(item.label, style = MaterialTheme.typography.labelSmall, color = p.fg)
                }
            }
        }
        return
    }
    val slab = if (l.grouped) Modifier.clip(RoundedCornerShape(8.dp, 8.dp, 28.dp, 28.dp)).background(l.barFill(p)) else Modifier.background(l.barFill(p)).navigationBarsPadding()
    BoxWithConstraints(Modifier.fillMaxWidth().then(slab).height(if (l.grouped) 68.dp else 60.dp)) {
        val each = maxWidth / items.size
        val x by animateDpAsState(each * at, spring(dampingRatio = 0.75f, stiffness = 420f), label = "tab")
        if (l.tab == Tab.PILL) {
            // a pill between the others; at an end of the slab it takes the slab's own corners, and it turns from one into the other on the way
            val where = x / each; val last = items.lastIndex
            val first = (1f - where).coerceIn(0f, 1f); val end = (where - (last - 1)).coerceIn(0f, 1f)
            val round = 28.dp; val top = 6.dp; val low = 22.dp
            Box(Modifier.offset(x = x).width(each).fillMaxHeight().padding(6.dp).clip(RoundedCornerShape(lerp(round, top, first), lerp(round, top, end), lerp(round, low, end), lerp(round, low, first))).background(p.ex.sc))
        }
        if (l.tab == Tab.UNDERLINE) Box(Modifier.align(Alignment.BottomStart).offset(x = x).width(each).height(3.dp).background(p.accent))
        Row(Modifier.fillMaxSize()) {
            for ((i, item) in items.withIndex()) {
                val on = i == at
                val source = remember { MutableInteractionSource() }
                Column(Modifier.weight(1f).fillMaxHeight().squeeze(source, 0.92f).clickable(source, null, role = Role.Tab) { visit(i) }.semantics { selected = on }, horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
                    val ink = if (on) l.tabInk(p) else p.muted
                    val pop by animateFloatAsState(if (on && l.expressive) 1.14f else 1f, spring(dampingRatio = 0.4f, stiffness = 500f), label = "pop")
                    DockIcon(item, 22.dp, ink, Modifier.graphicsLayer { scaleX = pop; scaleY = pop })
                    Text(item.label, style = MaterialTheme.typography.labelSmall, fontWeight = if (on && l.expressive) FontWeight.ExtraBold else null, color = ink)
                }
            }
        }
    }
}

/** The bar along the top: the app's emblem, a search box and one button (`button` gets the height it should have). */
@Composable
fun SearchBar(text: TextFieldValue, onChange: (TextFieldValue) -> Unit, hint: String, clear: String, behind: LayerBackdrop, onFocus: (Boolean) -> Unit, onSearch: () -> Unit, onClear: () -> Unit, emblem: @Composable () -> Unit, button: @Composable (Dp) -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    val apart = l.glass || l.expressive
    val high = if (apart) 50.dp else 44.dp
    Row(Modifier.fillMaxWidth().then(if (apart) Modifier else Modifier.bar(behind)).then(if (l.tab == Tab.UNDERLINE) Modifier.drawBehind { drawRect(p.accent, Offset(0f, size.height - 2.dp.toPx()), Size(size.width, 2.dp.toPx())) } else Modifier).then(if (apart) Modifier.padding(vertical = 3.dp) else Modifier.padding(6.dp)), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        val mark = @Composable { Box(Modifier.padding(start = 4.dp).size(34.dp), contentAlignment = Alignment.Center) { emblem() } }
        if (!apart) mark()
        val box = when { l.glass -> Modifier.height(high).glass(behind, 100.dp).padding(start = 4.dp, end = 10.dp); l.expressive -> Modifier.height(high).clip(RoundedCornerShape(100.dp)).background(p.ex.s2).padding(start = 4.dp, end = 12.dp); else -> Modifier.clip(RoundedCornerShape(minOf(l.control, 22.dp))).background(p.fg.copy(alpha = 0.08f)).padding(horizontal = 10.dp) }
        Row(Modifier.weight(1f).then(box), verticalAlignment = Alignment.CenterVertically) {
            if (apart) { mark(); Spacer(Modifier.width(6.dp)) }
            Icon(Icons.Filled.Search, null, tint = p.muted, modifier = Modifier.size(18.dp))
            BasicTextField(
                text, onChange, Modifier.weight(1f).padding(horizontal = 8.dp, vertical = 11.dp).onFocusChanged { onFocus(it.isFocused) }.semantics { contentDescription = hint },
                singleLine = true, textStyle = MaterialTheme.typography.bodyMedium.copy(color = p.fg), cursorBrush = SolidColor(p.accent),
                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search, autoCorrectEnabled = false), keyboardActions = KeyboardActions(onSearch = { onSearch() }),
                decorationBox = { field -> Box { if (text.text.isEmpty()) Text(hint, color = p.muted, style = MaterialTheme.typography.bodyMedium, maxLines = 1); field() } },
            )
            if (text.text.isNotEmpty()) Icon(Icons.Filled.Clear, clear, tint = p.muted, modifier = Modifier.clip(RoundedCornerShape(20.dp)).clickable { onChange(TextFieldValue("")); onClear() }.padding(4.dp).size(18.dp))
        }
        button(high)
    }
}

/** A short message over the bar, with something to do about it (`act`, when `onAct` is given). Null: nothing. A tap puts it away. */
@Composable
fun Notice(message: String?, behind: LayerBackdrop, act: String, onAct: (() -> Unit)?, dismiss: () -> Unit) {
    val p = LocalPalette.current
    val l = LocalLook.current
    AnimatedContent(message?.let { it to onAct }, contentKey = { it?.first }, transitionSpec = { (slideInVertically { it / 2 } + fadeIn()) togetherWith fadeOut() }, label = "notice") { n ->
        if (n == null) Spacer(Modifier.fillMaxWidth())
        else if (l.glass || l.expressive) Row(Modifier.fillMaxWidth().then(if (l.glass) Modifier.glass(behind, 26.dp, thick = true) else Modifier.clip(RoundedCornerShape(26.dp)).background(p.ex.pc)).clickable(onClick = dismiss).heightIn(min = 52.dp).padding(start = 20.dp, end = 8.dp, top = 6.dp, bottom = 6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Text(n.first, Modifier.weight(1f), color = if (l.glass) p.fg else p.ex.onPc, style = MaterialTheme.typography.bodyMedium)
            n.second?.let { KButton(act, strong = true, onClick = it) }
        }
        else Snackbar(Modifier.clickable(onClick = dismiss), shape = RoundedCornerShape(minOf(l.card, 16.dp)), containerColor = p.fg, contentColor = p.bg,
            action = n.second?.let { { TextButton(onClick = it) { Text(act, color = p.bg) } } }) { Text(n.first) }
    }
}

/**
 * For what scrolls, not for what lies behind it: it is gone before it reaches the phone's clock. Nothing is painted there, so the page's ground runs on behind the
 * clock without a band, and no line of text is cut in half. Goes on the page's content, inside the box that has `wash`.
 */
@Composable
fun Modifier.underClock(): Modifier {
    val top = WindowInsets.statusBars.getTop(LocalDensity.current).toFloat()
    if (clockTry == 0 || top <= 0f) return this
    if (clockTry == 1) return drawWithContent { clipRect(top = top) { this@drawWithContent.drawContent() } }
    return graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }.drawWithContent {
        drawContent(); val end = top + 14.dp.toPx()
        drawRect(Brush.verticalGradient(0f to Color.Transparent, 1f to Color.Black, startY = top - 4.dp.toPx(), endY = end), size = Size(size.width, end), blendMode = BlendMode.DstIn)
    }
}
/** Only while the three ways are compared. */
var clockTry by mutableIntStateOf(2)
