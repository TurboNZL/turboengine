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
import androidx.compose.ui.semantics.SemanticsNode
import kotlinx.coroutines.CompletableDeferred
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
        setContent {
            key(style, turn) { Frame(shown, said, host) }
            LaunchedEffect(Unit) {
                suspend fun frames(n: Int) = repeat(n) { withFrameNanos { } }
                if (pictures) for (look in LOOKS) {
                    style = look.id
                    for (o in list) {
                        val name = o.getString("name"); Log.i("kitcheck", "${look.id}: $name"); shown = o.getJSONObject("window").put("key", name); said = if (name == "empty") all.getJSONObject("said") else null
                        frames(12); delay(700); frames(2); shoot(File(out, "${name.replace(' ', '-')}.${look.id}.jpg"))
                        if (look.id == "jam") File(out, "${name.replace(' ', '-')}.txt").writeText(heard(nodes()))
                    }
                }
                style = "jam"; val seen = Seen.Log()
                for (o in list) {
                    val name = o.getString("name"); Log.i("kitcheck", "using $name"); said = if (name == "empty") seen.wrap(all.getJSONObject("said"), "say") as JSONObject else null
                    var i = 0
                    while (true) {
                        shown = seen.wrap(o.getJSONObject("window").put("key", name), "window") as JSONObject; turn++; frames(4)
                        val now = nodes(); val todo = now.flatMap { deeds(it) }; if (i >= todo.size) break
                        todo[i++](); frames(3); var old = now.map { it.id }.toSet()
                        // a menu, a question or a sheet that came up: everything on it as well
                        repeat(3) { val new = nodes().filter { it.id !in old }; old = old + new.map { it.id }; for (n in new) for (d in deeds(n)) if (n.layoutInfo.isAttached) { d(); frames(1) } }
                    }
                }
                File(out, "ignored.txt").writeText(seen.ignored().joinToString("\n")); for (x in seen.ignored()) Log.i("kitcheck", "ignored: $x")
                Log.i("kitcheck", "done")
            }
        }
    }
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
