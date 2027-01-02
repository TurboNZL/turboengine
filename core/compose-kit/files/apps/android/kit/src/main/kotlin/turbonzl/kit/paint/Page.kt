@file:OptIn(ExperimentalFoundationApi::class)

package turbonzl.kit.paint

import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.zIndex
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.flow.distinctUntilChanged
import org.json.JSONObject
import turbonzl.kit.*

/** How wide a page is before things stand beside each other. */
private val WIDE = 700.dp
private val RAIL = 240.dp

/**
 * One page of the core's. The bar, the dock and the foot stand outside it, because they float over it: see [FootOf]. `room`: what they take. `tools`: the page has no
 * bar over it, so its keys stand beside the title.
 */
@Composable
fun Page(s: JSONObject, desk: Desk, room: PaddingValues, state: LazyGridState = rememberLazyGridState(), tools: Boolean = false) {
    val sorts = remember { HashMap<String, Sorting>() }
    // what of the page is not under the bar, the dock or the foot, on the screen
    val stands = remember { floatArrayOf(0f, 0f) }; val density = LocalDensity.current
    val seen = { with(density) { (stands[0] + room.calculateTopPadding().toPx())..(stands[1] - room.calculateBottomPadding().toPx()) } }
    val gap = LocalLook.current.gap; val spots = remember { HashMap<String, Int>() }; val look = s.text("look"); val back = with(LocalDensity.current) { 90.dp.roundToPx() }
    LaunchedEffect(look) { spots[look]?.let { state.animateScrollToItem(it, -back) } }
    val within = s.optJSONObject("places"); val at = within?.text("at").orEmpty(); val was = remember { arrayOf(at) }; LaunchedEffect(at) { if (was[0] != at) { was[0] = at; state.scrollToItem(0) } }
    val every = s.optJSONArray("sections").objects(); val (rail, sections) = every.partition { it.text("area") == "rail" }; val more by rememberUpdatedState(s.act("more")); val size = sections.sumOf { it.optJSONArray("parts")?.length() ?: 0 }
    if (more != null) LaunchedEffect(state, size) { snapshotFlow { (state.layoutInfo.visibleItemsInfo.lastOrNull()?.index ?: 0) >= state.layoutInfo.totalItemsCount - 5 }.distinctUntilChanged().collect { end -> if (end && size > 0) more?.let { desk.use(it) } } }
    val cardOf = @Composable { x: JSONObject -> val name = x.text("title"); val parts = x.optJSONArray("parts").objects()
        if (name.isEmpty()) Column(Modifier.fillMaxWidth().card().padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) { val here = this; Inside { here.Parts(parts, desk) } } else Section(name) { val here = this; Inside { here.Parts(parts, desk) } } }
    val way = LocalLayoutDirection.current
    BoxWithConstraints { val aside = maxWidth > WIDE && rail.isNotEmpty(); val wide = (if (aside) maxWidth - RAIL else maxWidth) > WIDE; val half = if (wide) 2 else Int.MAX_VALUE
        // beside a rail the page starts at the rail's edge
        val around = if (aside) PaddingValues(10.dp, room.calculateTopPadding(), room.calculateEndPadding(way), room.calculateBottomPadding()) else room
        Row { if (aside) Rail(rail, desk, room, cardOf)
        LazyVerticalGrid(GridCells.Fixed(if (wide) 4 else 2), Modifier.weight(1f).fillMaxHeight().imePadding().onGloballyPositioned { stands[0] = it.positionInRoot().y; stands[1] = stands[0] + it.size.height }, state, around, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            var n = 0; spots.clear()
            // a row that is dragged, or has been, is not slid a second time by the list
            fun cell(key: String, top: Dp, span: Int = Int.MAX_VALUE, sort: Sorting? = null, i: Int = 0, draw: @Composable () -> Unit) { n++; item(key, { GridItemSpan(minOf(span, maxLineSpan)) }) { Box((if (sort == null) Modifier.animateItem() else Modifier.zIndex(if (sort.from == i) 1f else 0f).onSizeChanged { sort.high[i] = it.height }).padding(top = top)) { draw() } } }
            val title = s.text("title").takeIf { s.act("back") == null }.orEmpty(); val keys = s.optJSONArray("by_title").objects() + if (tools) s.optJSONArray("tools").objects() else emptyList()
            if (title.isNotEmpty() || keys.isNotEmpty()) cell("title", 0.dp) { Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { Text(title, Modifier.weight(1f).padding(start = 4.dp, bottom = 2.dp).semantics { heading() }, style = MaterialTheme.typography.headlineMedium); for (k in keys) KeyOf(k, desk, 44.dp) } }
            if (within != null) cell("places", 4.dp) { PlacesOf(within, desk) }
            val top = s.optJSONArray("top").objects(); if (top.isNotEmpty()) cell("top", 10.dp) { Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(10.dp)) { Parts(top, desk) } }
            val halved = { x: JSONObject -> wide && !x.optBoolean("wide") && x.text("set") == SetKind.card.name }
            var taken = 0
            for ((i, x) in sections.withIndex()) {
                if (i < taken) continue
                // cards that stand in two columns are one piece of the page
                val run = sections.drop(i).takeWhile(halved)
                if (run.size > 1) {
                    for (c in run) spots[c.text("id")] = n
                    val top = gap.coerceAtLeast(10.dp)
                    cell("$at cards $i", top) { TwoColumns(top) { for ((k, c) in run.withIndex()) key(c.text("id").ifEmpty { "${i + k}" }) { Box { cardOf(c) } } } }
                    taken = i + run.size; continue
                }
                val id = "$at ${x.text("id").ifEmpty { "$i" }}"; val name = x.text("title"); val parts = x.optJSONArray("parts").objects(); val whole = if (x.optBoolean("wide")) Int.MAX_VALUE else half; spots[x.text("id")] = n
                fun head() { if (name.isNotEmpty()) cell("$id title", 14.dp) { Text(name, Modifier.padding(start = 6.dp, bottom = 5.dp).semantics { heading() }, style = MaterialTheme.typography.titleSmall, color = LocalPalette.current.muted) } }
                when (SetKind.valueOf(x.text("set"))) {
                    SetKind.card -> cell(id, gap.coerceAtLeast(10.dp), whole) { cardOf(x) }
                    // each part is a line of the page by itself, so that a long list is only drawn where it is seen
                    SetKind.bare -> { head(); steady(parts).forEachIndexed { k, key -> val p = parts[k]; val row = p.text("part") == PartKind.line.name
                        cell("$id $key", if (k == 0 && name.isNotEmpty()) 0.dp else 10.dp, if (row && p.has("picture")) half else Int.MAX_VALUE) { if (row) LineRow(p, desk, Edge(true, true)) else Column(Modifier.fillMaxWidth()) { PartOf(p, desk) } } } }
                    SetKind.lines -> { head()
                        val shift = x.act("shift"); val sort = shift?.let { val ids = parts.map { p -> if (p.text("part") == PartKind.line.name) p.text("id") else "" }; sorts[id]?.takeIf { s -> s.ids == ids } ?: Sorting(ids).also { s -> sorts[id] = s } }
                        steady(parts).forEachIndexed { k, key -> val p = parts[k]; cell("$id $key", if (k > 0) 2.dp else if (name.isEmpty()) 10.dp else 0.dp, sort = sort, i = k) { if (p.text("part") != PartKind.line.name) Column(Modifier.fillMaxWidth()) { PartOf(p, desk) } else if (sort != null) Sorted(sort, k, p, desk, shift!!, state, seen) else LineRow(p, desk, Edge(k == 0, k == parts.lastIndex)) } } }
                    // a wide picture takes a phone's whole width
                    SetKind.grid -> { head(); steady(parts).forEachIndexed { k, key -> val whole = !wide && parts[k].optJSONObject("picture")?.text("shape") == PictureShape.wide.name; cell("$id $key", 10.dp, if (whole) Int.MAX_VALUE else 1) { Column { PartOf(parts[k], desk) } } } }
                }
            }
        }
        }
    }
}

/** The column at the start of a wide window: each section under the last, scrolling by itself. */
@Composable
private fun Rail(sections: List<JSONObject>, desk: Desk, room: PaddingValues, cardOf: @Composable (JSONObject) -> Unit) {
    val way = LocalLayoutDirection.current; val start = room.calculateStartPadding(way)
    Column(Modifier.width(RAIL + start).fillMaxHeight().verticalScroll(rememberScrollState()).padding(start = start, top = room.calculateTopPadding(), bottom = room.calculateBottomPadding()), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        for (x in sections) {
            if (x.text("set") == SetKind.card.name) { cardOf(x); continue }
            val name = x.text("title"); val parts = x.optJSONArray("parts").objects(); val joined = x.text("set") == SetKind.lines.name
            Column(verticalArrangement = Arrangement.spacedBy(if (joined) 2.dp else 10.dp)) {
                if (name.isNotEmpty()) Text(name, Modifier.padding(start = 6.dp, bottom = 3.dp).semantics { heading() }, style = MaterialTheme.typography.titleSmall, color = LocalPalette.current.muted)
                parts.forEachIndexed { k, p -> if (p.text("part") == PartKind.line.name) LineRow(p, desk, if (joined) Edge(k == 0, k == parts.lastIndex) else Edge(true, true)) else Column(Modifier.fillMaxWidth()) { PartOf(p, desk) } }
            }
        }
    }
}

/** Two columns of the same width. Each piece stands under the column that ends higher, so a short one leaves no hole beside a tall one. */
@Composable
private fun TwoColumns(between: Dp, draw: @Composable () -> Unit) {
    Layout(draw, Modifier.fillMaxWidth()) { all, room ->
        val across = 10.dp.roundToPx(); val down = between.roundToPx(); val each = (room.maxWidth - across) / 2; val ends = intArrayOf(0, 0)
        val put = all.map { m -> val p = m.measure(Constraints.fixedWidth(each)); val side = if (ends[1] < ends[0]) 1 else 0; val y = if (ends[side] > 0) ends[side] + down else 0; ends[side] = y + p.height; Triple(p, side * (each + across), y) }
        layout(room.maxWidth, maxOf(ends[0], ends[1])) { for ((p, x, y) in put) p.placeRelative(x, y) }
    }
}

/** The places within a page; the chosen one is brought into sight. */
@Composable
private fun PlacesOf(o: JSONObject, desk: Desk) {
    val all = o.optJSONArray("all").objects(); val at = o.text("at"); val along = rememberScrollState(); val nth = all.indexOfFirst { it.text("id") == at }
    LaunchedEffect(nth, along.maxValue) { if (along.maxValue in 1..<Int.MAX_VALUE && all.size > 1) along.animateScrollTo(along.maxValue * nth.coerceAtLeast(0) / (all.size - 1)) }
    Row(Modifier.horizontalScroll(along), horizontalArrangement = Arrangement.spacedBy(6.dp)) { for (c in all) key(c.text("id")) { Chip(c.text("label"), c.text("id") == at) { o.act("go")?.let { desk.use(it, c.text("id")) } } } }
}

/** What to do with a page: buttons beside each other, each as wide as the others, and words between them. `before`: what a press does first, such as putting the keyboard away. */
@Composable
fun RowScope.FootOf(parts: List<JSONObject>, desk: Desk, before: () -> Unit = {}) {
    for (p in parts) if (p.text("part") == PartKind.buttons.name) { for (b in p.optJSONArray("buttons").objects()) Press(b, desk, Modifier.weight(1f), before) }
        else Text(p.text("text"), Modifier.weight(1f), textAlign = TextAlign.Center, style = MaterialTheme.typography.labelLarge, color = LocalPalette.current.muted)
}

/** What lies over a page: its sheet, the question an action asks first, and the one the core has open. `sheet` keeps its fields apart from the page's. */
@Composable
fun Over(s: JSONObject, desk: Desk, sheet: () -> Desk) {
    s.optJSONObject("sheet")?.let { x -> key(x.text("key")) { SheetOf(x, remember { sheet() }) } }
    Waiting(desk)
    s.optJSONObject("asking")?.let { o -> val q = o.getJSONObject("ask"); Question(q, desk, { desk.answer(o.getJSONObject("no"), null, q) }) { desk.answer(o.getJSONObject("yes"), null, q) } }
}
@Composable
private fun Waiting(desk: Desk) = desk.waiting?.let { (a, v) -> val q = a.getJSONObject("ask"); Question(q, desk, { desk.waiting = null }) { desk.waiting = null; desk.answer(a, v, q) } }

@Composable
fun SheetOf(s: JSONObject, desk: Desk) {
    Sheet({ s.act("close")?.let { desk.use(it) } }, s.text("title"), beside = { s.optJSONObject("button")?.let { Press(it, desk) } }) {
        Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState()).padding(horizontal = 4.dp).padding(bottom = 12.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) { Parts(s.optJSONArray("parts").objects(), desk) }
        val foot = s.optJSONArray("foot").objects(); if (foot.isNotEmpty()) Row(Modifier.fillMaxWidth().padding(bottom = 14.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) { FootOf(foot, desk) }
    }
    Waiting(desk)
}

@Composable
private fun Question(q: JSONObject, desk: Desk, no: () -> Unit, yes: () -> Unit) {
    val field = q.optJSONObject("field"); val bad = q.optBoolean("bad"); val k = LocalKitchen.current
    Ask(no, q.text("title").ifEmpty { null }, k.icon(q.text("icon")), bad, confirm = { KButton(q.text("yes"), strong = !bad, bad = bad, enabled = field == null || (desk.fields[field.text("id")] ?: field.text("text")).isNotBlank(), onClick = yes) }, dismiss = q.text("no").ifEmpty { k.words.cancel }) {
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) { if (q.text("text").isNotEmpty()) Text(q.text("text"), style = MaterialTheme.typography.bodyLarge); if (field != null) Typed(field, desk) }
    }
}
