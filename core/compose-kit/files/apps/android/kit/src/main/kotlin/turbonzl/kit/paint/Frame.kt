// The window: the page, the bar above it, the page's own buttons, what runs, and the dock below. What is in them comes from the core.
package turbonzl.kit.paint

import androidx.activity.compose.BackHandler
import androidx.activity.compose.LocalActivity
import androidx.compose.animation.*
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.focusable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.LazyGridState
import androidx.compose.foundation.lazy.grid.rememberLazyGridState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.kyant.backdrop.backdrops.LayerBackdrop
import com.kyant.backdrop.backdrops.layerBackdrop
import com.kyant.backdrop.backdrops.rememberLayerBackdrop
import org.json.JSONObject
import turbonzl.kit.*
import turbonzl.kit.Words as KitWords

/**
 * What the window needs of its app. `send`: an action for the core, with what was chosen and what is typed. `back`: the phone's own way back. `visit`: a place in the
 * dock. `hush`: the message is over. `wrong`: what is wrong with a typed code, or null. `emblem`: the app's sign at the size it is given.
 */
@Stable
class Host(val kitchen: Kitchen, val send: (act: JSONObject, value: Any?, fields: Map<String, String>) -> Unit, val back: () -> Unit, val visit: (String) -> Unit, val hush: () -> Unit, val wrong: (String) -> String?, val emblem: @Composable (Dp) -> Unit)

/** The whole app: the core's window in the look that is worn. `said`: the message that is up now. `first`: the look the first screen begins with, until one is chosen. */
@Composable
fun Frame(window: JSONObject?, said: JSONObject?, host: Host, first: String = LOOKS.first().id) {
    val w = host.kitchen.wearing(); val say = host.kitchen.words; val join = window?.getJSONObject("screen")?.optJSONObject("join"); val tour = rememberTour(w.style.ifEmpty { null }, first)
    KitTheme(if (join != null) tour.style else w.style.ifEmpty { first }, w.palette, w.follow, w.palettes) {
        val menus = remember { Menus() }; val layers = remember { Layers() }; val words = remember(say) { KitWords(say.back, say.cancel) }
        if (LocalLook.current.glass) LaunchedEffect(Unit) { GlassStage.open() }
        CompositionLocalProvider(LocalMenus provides menus, LocalLayers provides layers, LocalKitchen provides host.kitchen, LocalWords provides words) {
            Box(Modifier.fillMaxSize().background(LocalPalette.current.bg)) { if (window != null) { if (join != null) Joining(window.getJSONObject("screen"), join, said, host, tour, layers) else Shell(window, said, host, menus, layers) } }
        }
    }
}

/** The first screen. The kit draws it; how far it is, and every sentence about this app, comes from the core. */
@Composable
private fun Joining(s: JSONObject, j: JSONObject, said: JSONObject?, host: Host, tour: Tour, layers: Layers) {
    val k = host.kitchen; val w = k.words; val behind = rememberLayerBackdrop(); val desk = remember { Desk(host.send) }; fun use(what: String, v: Any? = null) { j.act(what)?.let { desk.use(it, v) } }
    val how = j.optJSONArray("how").words(); val round = j.optJSONArray("icons").words(); val things = remember(round) { round.mapNotNull { k.icon(it) }.map { Thing(it) } }
    val words = remember(how, w) { ConnectWords(j.text("app"), w.welcome, j.text("line"), w.scan, w.typeCode, w.findCode, how.zip(HowPicture.entries) { t, p -> How(p, t) }, w.code, w.useCode, w.other, w.looking, w.connecting, w.found, w.done, { w.ready(it) }, w.failed, w.details, w.copy) }
    val state = when (Step.valueOf(j.text("step"))) { Step.welcome -> turbonzl.kit.Joining.Welcome; Step.working -> turbonzl.kit.Joining.Working(j.text("found").ifEmpty { null }); Step.done -> turbonzl.kit.Joining.Done(j.text("found")); Step.failed -> turbonzl.kit.Joining.Failed(j.text("why"), j.text("fix"), j.text("detail")) { use("help") } }
    BackHandler { host.back() }
    Box(Modifier.fillMaxSize()) {
        Box(Modifier.fillMaxSize().then(if (layers.all.any { !it.leaving }) Modifier.clearAndSetSemantics { } else Modifier).layerBackdrop(behind)) {
            ConnectPage(words, state, things, scan = { use("scan") }, code = { t -> host.wrong(t).also { if (it == null) j.act("code")?.let { a -> desk.use(a, t) } } }, copy = { use("copy", it) }, back = { use("back") }, opened = { use("opened", tour.style) }, tour = tour, other = { Parts(j.optJSONArray("other").objects(), desk) }, emblem = host.emblem)
        }
        Box(Modifier.align(Alignment.BottomCenter).navigationBarsPadding().padding(12.dp)) { Message(said, behind, host) }
        Over(s, desk) { Desk(host.send) }
        LayerHost(layers, behind)
    }
}
@Composable
private fun Message(said: JSONObject?, behind: LayerBackdrop, host: Host) = Notice(said?.text("text"), behind, host.kitchen.words.undo, said?.act("undo")?.let { u -> { host.hush(); host.send(u, null, emptyMap()) } }) { host.hush() }

private data class Place(val key: String, val depth: Int, val tab: Int)

@Composable
private fun Shell(w: JSONObject, said: JSONObject?, host: Host, menus: Menus, layers: Layers) {
    val behind = rememberLayerBackdrop(); val look = LocalLook.current; val density = LocalDensity.current; val keyboard = LocalSoftwareKeyboardController.current; val nowhere = remember { FocusRequester() }
    val key = w.text("key"); val s = w.getJSONObject("screen"); val tabs = w.optJSONArray("tabs").objects(); val at = tabs.indexOfFirst { it.text("id") == w.text("tab") }; val full = s.optBoolean("full"); val place = Place(key, w.optInt("depth"), at)
    // a page on its way out is drawn as it was
    val drawn = remember { HashMap<String, JSONObject>() }; drawn[key] = s
    val pages = rememberSaveableStateHolder(); val typing = WindowInsets.isImeVisible; val attached = !look.glass && !look.grouped
    var top by remember { mutableIntStateOf(0) }; var bottom by remember { mutableIntStateOf(0) }
    val desk = remember(key) { Desk(host.send) }
    // where the page that is shown has got to, for the soft edge at the top
    var shown by remember { mutableStateOf<LazyGridState?>(null) }
    fun rest() { keyboard?.hide(); nowhere.requestFocus() }
    val screen = LocalActivity.current?.window; DisposableEffect(full) { val on = android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON; if (full) screen?.addFlags(on); onDispose { if (full) screen?.clearFlags(on) } }
    BackHandler { host.back() }
    Box(Modifier.fillMaxSize()) {
        // clearing the focus would only give it to the first field on the screen: it goes here instead
        Box(Modifier.size(0.dp).focusRequester(nowhere).focusable())
        val under = if (layers.all.any { !it.leaving }) Modifier.clearAndSetSemantics { } else Modifier // under a sheet the page cannot be reached, by a screen reader either
        Box(Modifier.fillMaxSize().then(under).layerBackdrop(behind).wash()) {
            val room = with(density) { PaddingValues(start = 12.dp, end = 12.dp, top = top.toDp() + 6.dp, bottom = bottom.toDp() + 14.dp) }
            AnimatedContent(place, Modifier.fillMaxSize().underClock(), label = "page", contentKey = { it.key }, transitionSpec = {
                val right = if (targetState.depth != initialState.depth) targetState.depth > initialState.depth else targetState.tab >= initialState.tab
                (slideInHorizontally(spring(dampingRatio = 0.9f, stiffness = 500f)) { if (right) it / 5 else -it / 5 } + fadeIn()) togetherWith fadeOut(spring(stiffness = 1500f))
            }) { p -> (if (p.key == key) s else drawn[p.key])?.let { x -> pages.SaveableStateProvider(p.key) { val list = rememberLazyGridState(); if (p.key == key) SideEffect { shown = list }; Page(x, if (p.key == key) desk else remember { Desk { _, _, _ -> } }, room, list, tools = x.optJSONObject("find") == null && x.act("back") == null) } } }
        }
        val bg = LocalPalette.current.bg
        if (look.grouped) Box(Modifier.align(Alignment.BottomCenter).fillMaxWidth().height(with(density) { bottom.toDp() } + 18.dp).background(Brush.verticalGradient(0f to bg.copy(alpha = 0f), 0.22f to bg, 1f to bg)))
        if (look.glass && !full) shown?.let { list ->
            // a page with no bar of its own: once the big title has gone up, a small one stands in the middle
            val bare = s.optJSONObject("find") == null && s.act("back") == null; val title = s.text("title")
            val status = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
            val gone by remember(list) { derivedStateOf { if (list.firstVisibleItemIndex > 0) Float.MAX_VALUE else list.firstVisibleItemScrollOffset.toFloat() } }
            val there by remember(list) { derivedStateOf { gone > 0f } }
            fun part(from: Dp, over: Dp) = with(density) { ((gone - from.toPx()) / over.toPx()).coerceIn(0f, 1f) }
            if (there) PageEdge(behind, if (bare) status + 60.dp else with(density) { top.toDp() } + 16.dp, { part(0.dp, if (bare) 32.dp else 16.dp) }, Modifier.align(Alignment.TopCenter))
            if (there && bare && title.isNotEmpty()) Text(title, Modifier.align(Alignment.TopCenter).statusBarsPadding().padding(top = 12.dp, start = 60.dp, end = 60.dp).graphicsLayer { alpha = part(24.dp, 32.dp) }.clearAndSetSemantics { }, style = MaterialTheme.typography.titleMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Column(Modifier.align(Alignment.TopCenter).then(under).onSizeChanged { top = it.height }.statusBarsPadding().padding(horizontal = 10.dp, vertical = 6.dp)) { key(key) { TopBar(s, desk, behind, host, ::rest) } }
        val sides = if (attached) 0.dp else if (look.grouped) 8.dp else 12.dp
        Column(Modifier.align(Alignment.BottomCenter).then(under).imePadding(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            // a message does not push the page about: only what stays counts as room taken
            Box(Modifier.padding(horizontal = sides.coerceAtLeast(8.dp))) { Message(said, behind, host) }
            Column(Modifier.onSizeChanged { bottom = it.height }.then(if (attached && !full && tabs.isNotEmpty()) Modifier else Modifier.navigationBarsPadding()).then(if (typing || !attached) Modifier.padding(bottom = 8.dp) else Modifier), verticalArrangement = Arrangement.spacedBy(if (look.grouped) 2.dp else 8.dp)) {
                val inset = Modifier.padding(horizontal = sides.coerceAtLeast(8.dp))
                w.optJSONArray("running").objects().let { all -> if (all.isNotEmpty() && !typing) Column(inset.fillMaxWidth().bar(behind, RoundedCornerShape(minOf(look.card, 26.dp)), pane = 2).padding(start = 14.dp, end = 4.dp)) { for (l in all) key(l.text("id")) { LineRow(l, desk, null) } } }
                val foot = s.optJSONArray("foot").objects()
                if (foot.isNotEmpty() && !typing) Row(inset.fillMaxWidth().bar(behind, RoundedCornerShape(if (look.glass) 32.dp else minOf(look.card, 26.dp)), pane = 2).padding(8.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) { FootOf(foot, desk) { rest() } }
                // with the keyboard up, what is being typed gets the room
                if (tabs.isNotEmpty() && !typing && !full) Box(Modifier.padding(horizontal = sides)) { Dock(tabs.map { DockItem(host.kitchen.icon(it.text("icon")) ?: turbonzl.kit.R.drawable.kit_check, it.text("label"), it.text("count").toIntOrNull() ?: 0) }, at.coerceAtLeast(0), behind) { i -> host.visit(tabs[i].text("id")) } }
            }
        }
        Over(s, desk) { Desk(host.send) }
        LayerHost(layers, behind); MenuHost(menus, behind) // over everything else
    }
}

@Composable
private fun TopBar(s: JSONObject, desk: Desk, behind: LayerBackdrop, host: Host, rest: () -> Unit) {
    val p = LocalPalette.current; val l = LocalLook.current; val apart = l.glass || l.expressive; val find = s.optJSONObject("find"); val back = s.act("back"); val tools = s.optJSONArray("tools").objects(); val high = if (apart) 50.dp else 44.dp
    val keys = @Composable { for (k in tools) KeyOf(k, desk, high) }
    if (find != null) {
        val turn = find.optInt("turn"); var text by remember(turn) { val t = find.text("text"); mutableStateOf(TextFieldValue(t, TextRange(t.length))) }; val live = find.getJSONObject("live")
        SearchBar(text, { val was = text.text; text = it; if (it.text != was) desk.use(live, it.text) }, find.text("hint"), find.text("clear"), behind, onFocus = {}, onSearch = { rest(); desk.use(find.getJSONObject("enter")) }, onClear = {}, emblem = { host.emblem(33.dp) }) { Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) { keys() } }
    } else if (back != null) Row(Modifier.fillMaxWidth().then(if (apart) Modifier.padding(vertical = 3.dp) else Modifier.bar(behind).padding(6.dp)), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        IconKey(turbonzl.kit.R.drawable.kit_arrow_left, LocalWords.current.back, size = high) { rest(); desk.use(back) }
        val box = when { l.glass -> Modifier.height(high).glass(behind, 100.dp); l.expressive -> Modifier.height(high).clip(RoundedCornerShape(100.dp)).background(p.ex.s2); else -> Modifier.height(high) }
        if (s.text("title").isEmpty()) Spacer(Modifier.weight(1f)) else Row(Modifier.weight(1f).then(box).padding(horizontal = 18.dp), verticalAlignment = Alignment.CenterVertically) { Text(s.text("title"), style = MaterialTheme.typography.titleMedium, maxLines = 1, overflow = TextOverflow.Ellipsis) }
        keys()
    }
}
