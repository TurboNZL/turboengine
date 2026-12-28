package turbonzl.check

import android.graphics.Bitmap
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.view.PixelCopy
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
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.delay
import org.json.JSONObject
import turbonzl.kit.*
import turbonzl.kit.paint.*
import turbonzl.kit.paint.Words
import java.io.File

/** Draws each example in each style, takes a picture of each, and says "done" in the log. `palette`: "purple" unless the start says otherwise. `only`: examples whose name has this in it. */
class Main : ComponentActivity() {
    override fun onCreate(saved: Bundle?) {
        super.onCreate(saved); enableEdgeToEdge()
        val all = JSONObject(assets.open("examples.json").bufferedReader().use { it.readText() }); val list = all.getJSONArray("examples"); val palettes = readPalettes(assets.open("palettes.json").bufferedReader().use { it.readText() })
        val palette = intent.getStringExtra("palette") ?: "purple"; val only = intent.getStringExtra("only").orEmpty(); val out = File(getExternalFilesDir(null), "shots").apply { deleteRecursively(); mkdirs() }
        var style by mutableStateOf(LOOKS.first().id); var window by mutableStateOf<JSONObject?>(null); var said by mutableStateOf<JSONObject?>(null)
        val kitchen = Kitchen(Words(all.getJSONObject("words")), { when (it) { "plus" -> turbonzl.kit.R.drawable.kit_plus; "trash2" -> turbonzl.kit.R.drawable.kit_trash_2; "check" -> turbonzl.kit.R.drawable.kit_check; else -> null } }, { Wearing(style, palette, false, palettes) },
            { _, m -> Box(m.background(Brush.linearGradient(listOf(Color(0xFF3B6E8F), Color(0xFFD98E5F))))) })
        val host = Host(kitchen, { _, _, _ -> }, {}, {}, { said = null }, { null }) { Box(Modifier.size(it).background(Color(0xFF8F7BFF), CircleShape)) }
        setContent {
            key(style) { Frame(window, said, host) }
            LaunchedEffect(Unit) {
                for (look in LOOKS) {
                    style = look.id
                    for (i in 0 until list.length()) {
                        val o = list.getJSONObject(i); val name = o.getString("name"); if (only !in name) continue
                        Log.i("kitcheck", "${look.id}: $name"); window = o.getJSONObject("window").put("key", name); said = if (name == "empty") all.getJSONObject("said") else null
                        repeat(12) { withFrameNanos { } }; delay(700); repeat(2) { withFrameNanos { } }; shoot(File(out, "${name.replace(' ', '-')}.${look.id}.jpg"))
                    }
                }
                Log.i("kitcheck", "done")
            }
        }
    }
    private suspend fun shoot(to: File) {
        val v = window.decorView; val b = Bitmap.createBitmap(v.width, v.height, Bitmap.Config.ARGB_8888); val done = CompletableDeferred<Int>()
        PixelCopy.request(window, b, { done.complete(it) }, Handler(Looper.getMainLooper())); check(done.await() == PixelCopy.SUCCESS) { "no picture" }
        val small = Bitmap.createScaledBitmap(b, b.width / 2, b.height / 2, true); to.outputStream().use { small.compress(Bitmap.CompressFormat.JPEG, 88, it) }
    }
}
