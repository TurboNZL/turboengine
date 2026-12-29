package turbonzl.check

import android.graphics.Bitmap
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.util.Log
import android.view.MotionEvent
import android.view.PixelCopy
import android.view.View
import android.view.ViewGroup
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.node.RootForTest
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsNode
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.getOrNull
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.coroutines.delay
import org.json.JSONObject
import turbonzl.kit.*
import turbonzl.kit.paint.*
import turbonzl.kit.paint.Words
import java.io.File

/**
 * Draws each example in each style and takes a picture of each; then uses everything on each example, to see that no field is ignored (see Seen.kt). Says "done" in the
 * log. `palette`: "purple" unless the start says otherwise. `only`: examples whose name has this in it. `pictures`: "no" leaves them out.
 */
class Main : ComponentActivity() {
    private var style by mutableStateOf(LOOKS.first().id); private var shown by mutableStateOf<JSONObject?>(null); private var said by mutableStateOf<JSONObject?>(null); private var turn by mutableIntStateOf(0)
    override fun onCreate(saved: Bundle?) {
        super.onCreate(saved); enableEdgeToEdge()
        val all = JSONObject(assets.open("examples.json").bufferedReader().use { it.readText() }); val palettes = readPalettes(assets.open("palettes.json").bufferedReader().use { it.readText() })
        val palette = intent.getStringExtra("palette") ?: "purple"; val only = intent.getStringExtra("only").orEmpty(); val pictures = intent.getStringExtra("pictures") != "no"; val out = File(getExternalFilesDir(null), "shots").apply { deleteRecursively(); mkdirs() }
        val list = all.getJSONArray("examples").let { a -> List(a.length()) { a.getJSONObject(it) } }.filter { only in it.getString("name") }
        val kitchen = Kitchen(Words(all.getJSONObject("words")), { when (it) { "plus" -> turbonzl.kit.R.drawable.kit_plus; "trash2" -> turbonzl.kit.R.drawable.kit_trash_2; "check" -> turbonzl.kit.R.drawable.kit_check; else -> null } }, { Wearing(style, palette, false, palettes) },
            { _, m -> Box(m.background(Brush.linearGradient(listOf(Color(0xFF3B6E8F), Color(0xFFD98E5F))))) })
        val host = Host(kitchen, { act, _, _ -> act.opt("act"); act.opt("of") }, {}, {}, { said = null }, { null }) { Box(Modifier.size(it).background(Color(0xFF8F7BFF), CircleShape)) }
        val bench = intent.getStringExtra("motion")
        setContent {
            key(style, turn) { Frame(shown, said, host) }
            LaunchedEffect(Unit) {
                if (bench != null) {
                    val page = list.first { it.getString("name") == bench }.getJSONObject("window").put("key", bench)
                    for (look in listOf("liquid", "expressive")) { style = look; shown = page; turn++; delay(3000); motion(out, look) }
                    Log.i("kitcheck", "done"); return@LaunchedEffect
                }
                suspend fun frames(n: Int) = repeat(n) { withFrameNanos { } }
                if (pictures) for (look in LOOKS) {
                    style = look.id
                    for (o in list) {
                        val name = o.getString("name"); Log.i("kitcheck", "${look.id}: $name"); shown = o.getJSONObject("window").put("key", name); said = if (name == "empty") all.getJSONObject("said") else null
                        frames(12); delay(700); frames(2); shoot(File(out, "${name.replace(' ', '-')}.${look.id}.jpg"))
                        if (name in SCROLLED) { for (n in nodes()) if ((n.config.getOrNull(SemanticsProperties.VerticalScrollAxisRange)?.maxValue?.invoke() ?: 0f) > 0f) n.config.getOrNull(SemanticsActions.ScrollBy)?.action?.invoke(0f, 520f); frames(4); delay(900); shoot(File(out, "${name.replace(' ', '-')}-scrolled.${look.id}.jpg")) }
                        if (look.id == "jam") File(out, "${name.replace(' ', '-')}.txt").writeText(heard(nodes()))
                    }
                }
                style = "jam"; val seen = Seen.Log()
                for (o in list) {
                    val name = o.getString("name"); Log.i("kitcheck", "using $name"); said = if (name == "empty") seen.wrap(all.getJSONObject("said"), "say") as JSONObject else null
                    var i = 0
                    if (name.startsWith("join")) { shown = seen.wrap(o.getJSONObject("window").put("key", name), "window") as JSONObject; turn++; delay(5000); onBackPressedDispatcher.onBackPressed(); frames(4) } // success goes on by itself; a failure is put away
                    while (true) {
                        shown = seen.wrap(o.getJSONObject("window").put("key", name), "window") as JSONObject; turn++; frames(4)
                        val now = nodes(); val todo = now.flatMap { deeds(it) }; if (i >= todo.size) break
                        todo[i++](); frames(3); var old = now.map { it.id }.toSet()
                        // a menu, a question or a sheet that came up: everything on it as well, each as it is by then (a button may only work once something is typed)
                        val slow = name.startsWith("join") // its sheet stays open and changes; a menu is gone after the first press, so there everything is pressed at once, the last line first
                        repeat(4) {
                            frames(6); val new = nodes().map { it.id }.filter { it !in old }.toSet(); old = old + new; fun mine() = nodes().filter { it.id in new }
                            for (n in mine()) if (n.config.getOrNull(SemanticsActions.SetText) != null) deeds(n).firstOrNull()?.invoke()
                            frames(4); for (n in mine().reversed()) for (d in deeds(n)) if (n.layoutInfo.isAttached && !(slow && n.config.getOrNull(SemanticsProperties.Text) == null && n.config.getOrNull(SemanticsProperties.ContentDescription) == null)) { d(); if (slow) frames(8) }
                        }
                    }
                }
                File(out, "ignored.txt").writeText(seen.ignored().joinToString("\n")); for (x in seen.ignored()) Log.i("kitcheck", "ignored: $x")
                Log.i("kitcheck", "done")
            }
        }
    }
    // ---- the same finger gestures the web painter is given (check/web/motion.cjs), a picture at each step ----
    private var down = 0L
    private fun touch(action: Int, at: Offset) { val now = SystemClock.uptimeMillis(); if (action == MotionEvent.ACTION_DOWN) down = now; val e = MotionEvent.obtain(down, now, action, at.x, at.y, 0); window.decorView.dispatchTouchEvent(e); e.recycle() }
    private suspend fun slide(from: Offset, to: Offset) { for (i in 1..8) { touch(MotionEvent.ACTION_MOVE, from + (to - from) * (i / 8f)); delay(30) } }
    // a control's own name first: the words beside it are often the same
    private fun find(say: String): Rect { val all = nodes(); return (all.firstOrNull { n -> n.config.getOrNull(SemanticsProperties.ContentDescription)?.any { say in it } == true } ?: all.firstOrNull { n -> n.config.getOrNull(SemanticsProperties.Text)?.any { it.text == say } == true })?.boundsInWindow ?: run { Log.i("kitcheck", "not found: $say in ${heard(all).take(1500)}"); Rect.Zero } }
    private suspend fun motion(out: File, look: String) {
        suspend fun shot(name: String, after: Long) { delay(after); shoot(File(out, "$name.$look.jpg")) }
        val d = resources.displayMetrics.density
        shot("still", 500)
        val home = find("Home").center; val more = find("More").center; val mid = home + (more - home) * 0.3f
        touch(MotionEvent.ACTION_DOWN, home); shot("dock1-held", 450); slide(home, mid); shot("dock2-between", 60); slide(mid, more); shot("dock3-far", 200); touch(MotionEvent.ACTION_UP, more); shot("dock4-letgo", 90); shot("dock5-after", 900)
        // the glass switch is dragged by its drop, which stands to the right when it is on
        val sw = find("Tell me").center.let { if (look == "liquid") it + Offset(10 * d, 0f) else Offset(392 * d - 26 * d, it.y) }
        touch(MotionEvent.ACTION_DOWN, sw); shot("switch1-held", 400); slide(sw, sw - Offset(10 * d, 0f)); shot("switch2-halfway", 100); touch(MotionEvent.ACTION_UP, sw - Offset(10 * d, 0f)); shot("switch3-letgo", 80); shot("switch4-after", 900)
        val sl = find("Strength"); val from = Offset(sl.left + sl.width * 0.335f, sl.center.y); val to = from + Offset(sl.width * 0.3f, 0f)
        touch(MotionEvent.ACTION_DOWN, from); shot("slider1-held", 400); slide(from, to); shot("slider2-moving", 30); shot("slider3-stopped", 500); touch(MotionEvent.ACTION_UP, to); shot("slider4-after", 900)
        val b = find("Go on").center; val pulled = b + Offset(90 * d, 40 * d)
        touch(MotionEvent.ACTION_DOWN, b); shot("button1-held", 400); slide(b, pulled); shot("button2-pulled", 300); touch(MotionEvent.ACTION_UP, pulled); shot("button3-letgo", 90); delay(900)
        val c = find("Plain").center; touch(MotionEvent.ACTION_DOWN, c); shot("chip1-held", 300); slide(c, c + Offset(70 * d, -30 * d)); shot("chip2-pulled", 200); touch(MotionEvent.ACTION_UP, c + Offset(70 * d, -30 * d)); delay(900)
        for ((menu, at) in listOf("menu" to find("Held row"), "pick" to find("Green"))) {
            val c = at.center; touch(MotionEvent.ACTION_DOWN, c); delay(40); touch(MotionEvent.ACTION_UP, c)
            shot("${menu}1", 60); shot("${menu}2", 90); shot("${menu}3", 140); shot("${menu}4-open", 800)
            onBackPressedDispatcher.onBackPressed(); delay(900)
        }
    }
    private val SCROLLED = setOf("more fields", "more tiles")
    private fun nodes(): List<SemanticsNode> {
        fun roots(v: View): List<RootForTest> = (v as? RootForTest)?.let { listOf(it) } ?: (v as? ViewGroup)?.let { g -> (0 until g.childCount).flatMap { roots(g.getChildAt(it)) } }.orEmpty()
        fun all(n: SemanticsNode): List<SemanticsNode> = listOf(n) + n.children.flatMap { all(it) }
        return roots(window.decorView).flatMap { all(it.semanticsOwner.rootSemanticsNode) }
    }
    private suspend fun shoot(to: File) {
        val v = window.decorView; val b = Bitmap.createBitmap(v.width, v.height, Bitmap.Config.ARGB_8888); val done = CompletableDeferred<Int>()
        PixelCopy.request(window, b, { done.complete(it) }, Handler(Looper.getMainLooper())); check(done.await() == PixelCopy.SUCCESS) { "no picture" }
        withContext(Dispatchers.Default) { val small = Bitmap.createScaledBitmap(b, b.width / 2, b.height / 2, true); to.outputStream().use { small.compress(Bitmap.CompressFormat.JPEG, 88, it) } }
    }
}
