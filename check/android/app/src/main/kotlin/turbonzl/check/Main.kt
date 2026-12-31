package turbonzl.check

import android.graphics.Bitmap
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.util.Log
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.node.RootForTest
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsNode
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.getOrNull
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.delay
import org.json.JSONObject
import turbonzl.feedback.*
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
    private var toolbar by mutableStateOf<Feedback?>(null)
    override fun onCreate(saved: Bundle?) {
        super.onCreate(saved); enableEdgeToEdge()
        val all = JSONObject(assets.open("examples.json").bufferedReader().use { it.readText() }); val palettes = readPalettes(assets.open("palettes.json").bufferedReader().use { it.readText() })
        val palette = intent.getStringExtra("palette") ?: "purple"; val only = intent.getStringExtra("only").orEmpty(); val pictures = intent.getStringExtra("pictures") != "no"; val out = File(getExternalFilesDir(null), "shots").apply { deleteRecursively(); mkdirs() }
        val list = all.getJSONArray("examples").let { a -> List(a.length()) { a.getJSONObject(it) } }.filter { only in it.getString("name") }
        val kitchen = Kitchen(Words(all.getJSONObject("words")), { when (it) { "plus" -> turbonzl.kit.R.drawable.kit_plus; "trash2" -> turbonzl.kit.R.drawable.kit_trash_2; "check" -> turbonzl.kit.R.drawable.kit_check; else -> null } }, { Wearing(style, palette, false, palettes) },
            { _, m -> Box(m.background(Brush.linearGradient(listOf(Color(0xFF3B6E8F), Color(0xFFD98E5F))))) })
        val host = Host(kitchen, { act, _, _ -> act.opt("act"); act.opt("of") }, {}, {}, { said = null }, { null }) { Box(Modifier.size(it).background(Color(0xFF8F7BFF), CircleShape)) }
        setContent {
            key(style, turn) { Box { Frame(shown, said, host); toolbar?.let { fb -> KitTheme(style, palette, false, palettes) { FeedbackToolbar(fb, "Home", "", "") } } } }
            LaunchedEffect(Unit) {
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
                // the feedback toolbar over a screen: its marks, its boxes, and the picture it takes of the app without itself
                if (pictures) for (look in listOf("liquid", "expressive")) {
                    style = look; shown = list.first().getJSONObject("window").put("key", "feedback"); said = null
                    val fb = Feedback(this@Main, "Kit check").apply { clear() }; toolbar = fb; frames(12); delay(700)
                    fb.tool = Tool.Pin; fb.add(Mark("Home", listOf(40f to 220f, 150f to 232f, 190f to 290f), Kind.Pen)); fb.add(Mark("Home", listOf(120f to 360f), Kind.Pin)); fb.noting = 1; frames(8); delay(700)
                    shoot(File(out, "feedback-note.$look.jpg"))
                    fb.done(); delay(1500); shoot(File(out, "feedback-bar.$look.jpg"))
                    fb.picture("Home").copyTo(File(out, "feedback-sent.$look.png"), overwrite = true)
                    fb.reviewing = true; frames(8); delay(700); shoot(File(out, "feedback-review.$look.jpg"))
                    // a real tap with Select, on the first thing that says something
                    fb.clear(); fb.tool = Tool.Select; frames(8); delay(500)
                    val words = nodes().first { it.config.getOrNull(SemanticsProperties.Text)?.any { t -> t.text.isNotBlank() } == true && it.boundsInRoot.top > 200f }.boundsInRoot.center
                    val down = android.os.SystemClock.uptimeMillis()
                    for (act in listOf(android.view.MotionEvent.ACTION_DOWN, android.view.MotionEvent.ACTION_UP)) { window.decorView.dispatchTouchEvent(android.view.MotionEvent.obtain(down, android.os.SystemClock.uptimeMillis(), act, words.x, words.y, 0)); frames(3) }
                    frames(8); delay(700); shoot(File(out, "feedback-select.$look.jpg"))
                    File(out, "feedback-select.$look.txt").writeText(fb.session.marks.joinToString("\n") { it.element })
                    check(fb.session.marks.firstOrNull()?.element?.startsWith("“") == true) { "Select did not pick the words that were tapped: ${fb.session.marks.map { it.element }}" }
                    fb.clear(); toolbar = null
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
    private val SCROLLED = setOf("more fields", "more tiles")
    private fun nodes(): List<SemanticsNode> {
        fun roots(v: View): List<RootForTest> = (v as? RootForTest)?.let { listOf(it) } ?: (v as? ViewGroup)?.let { g -> (0 until g.childCount).flatMap { roots(g.getChildAt(it)) } }.orEmpty()
        fun all(n: SemanticsNode): List<SemanticsNode> = listOf(n) + n.children.flatMap { all(it) }
        return roots(window.decorView).flatMap { all(it.semanticsOwner.rootSemanticsNode) }
    }
    private suspend fun shoot(to: File) {
        val v = window.decorView; val b = Bitmap.createBitmap(v.width, v.height, Bitmap.Config.ARGB_8888); val done = CompletableDeferred<Int>()
        PixelCopy.request(window, b, { done.complete(it) }, Handler(Looper.getMainLooper())); check(done.await() == PixelCopy.SUCCESS) { "no picture" }
        val small = Bitmap.createScaledBitmap(b, b.width / 2, b.height / 2, true); to.outputStream().use { small.compress(Bitmap.CompressFormat.JPEG, 88, it) }
    }
}
