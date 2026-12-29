// The page: fetches what the Android check app has in its assets, then shows one example of the screens module with the shared painter. ?look=…&example=…
@file:OptIn(androidx.compose.ui.ExperimentalComposeUiApi::class, kotlin.js.ExperimentalWasmJsInterop::class)

package turbonzl.kit.web

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.platform.Font
import androidx.compose.ui.window.ComposeViewport
import kotlinx.browser.document
import kotlinx.browser.window
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.await
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONObject
import org.json.JSONArray
import org.khronos.webgl.ArrayBuffer
import org.khronos.webgl.Int8Array
import org.khronos.webgl.get
import org.w3c.fetch.Response
import turbonzl.kit.*
import turbonzl.kit.paint.*
import turbonzl.kit.paint.Words

var looksJson = ""
/** An effect of the glass, unless the page's address says `off=…`. */
fun on(what: String): Boolean = what !in asked("off", "").split('.')
private val fonts = HashMap<String, ByteArray>()
private val start = kotlin.time.TimeSource.Monotonic.markNow()
fun nanos(): Long = start.elapsedNow().inWholeNanoseconds
// the fonts are variable: the weight has to be set on them, as Android does of itself
fun font(name: String, weight: FontWeight): Font = Font("$name ${weight.weight}", fonts.getValue(name), weight, FontStyle.Normal, FontVariation.Settings(FontVariation.weight(weight.weight)))
val roboto: FontFamily by lazy { FontFamily(listOf(FontWeight.Light, FontWeight.Normal, FontWeight.Medium, FontWeight.SemiBold, FontWeight.Bold, FontWeight.ExtraBold).map { font("Roboto.ttf", it) }) }

private fun wanted(): String = js("window.kitWanted || ''")
private suspend fun fetch(name: String): Response = window.fetch(name).await<Response>().also { check(it.ok) { "$name is not there" } }
private suspend fun text(name: String): String = fetch(name).text().await<JsString>().toString()
private suspend fun bytes(name: String): ByteArray { val a = Int8Array(fetch(name).arrayBuffer().await<ArrayBuffer>()); return ByteArray(a.length) { a[it] } }

private fun asked(name: String, or: String): String = window.location.search.removePrefix("?").split('&').firstOrNull { it.startsWith("$name=") }?.substringAfter('=')?.replace("%20", " ") ?: or

fun main() {
    MainScope().launch {
        looksJson = text("looks.json")
        for (f in listOf("Geist.ttf", "AlbertSans.ttf", "Roboto.ttf")) fonts[f] = bytes(f)
        val all = JSONObject(text("examples.json")); val palettes = readPalettes(text("palettes.json"))
        val list = all.getJSONArray("examples"); val examples = (0 until list.length()).map { list.getJSONObject(it) }
        fun window(name: String) = JSONObject(examples.first { it.getString("name") == name }.getJSONObject("window").toString())
        val name = asked("example", "try"); val palette = asked("palette", "purple")
        var look by mutableStateOf(asked("look", "liquid")); var tab by mutableStateOf("try"); var joining by mutableStateOf(false); var turn by mutableStateOf(0); var bars by mutableStateOf(true)
        val kitchen = Kitchen(Words(all.getJSONObject("words")), { when (it) { "plus" -> R.drawable.kit_plus; "trash2" -> R.drawable.kit_trash_2; "check" -> R.drawable.kit_check; else -> null } }, { Wearing(if (joining) "" else look, palette, false, palettes) },
            { _, m -> Box(m.background(Brush.linearGradient(listOf(Color(0xFF3B6E8F), Color(0xFFD98E5F))))) })
        val host = Host(kitchen, { act, value, _ ->
            when {
                joining -> joining = false
                act.optString("act") == "look" -> look = value.toString()
                act.optString("act") == "connect" -> joining = true
                act.optString("act") == "bars" -> { bars = !bars; GlassStage.panes = if (bars) 4 else 0 }
            }
            turn++
        }, {}, { tab = it; turn++ }, {}, { null }) { side -> Box(Modifier.size(side).background(Color(0xFF8F7BFF), CircleShape)) }
        ComposeViewport(document.body!!) {
            // the meter (index.html) asks for a look, and for the glass bars on or off
            LaunchedEffect(Unit) { var had = ""; while (true) { delay(200); val now = wanted(); if (now != had) { had = now; if (now.isNotEmpty()) { look = now.substringBefore(' '); bars = !now.endsWith(" off"); GlassStage.panes = if (bars) 4 else 0; tab = "try"; joining = false; turn++ } } } }
            SideEffect { document.getElementById("wait")?.remove() }
            val page = remember(turn, look, tab, joining) {
                if (name != "try") window(name).put("key", name)
                else if (joining) window("join Welcome").put("key", "join")
                else tried(window("bench"), examples.map { it.getString("name") to it.getJSONObject("window") }, tab, look, bars).put("key", tab)
            }
            Frame(page, null, host)
        }
    }
}

/** The page to try by hand: the bench's parts with a choice of looks, and every example of the screens module under the other two places. */
private fun tried(base: JSONObject, all: List<Pair<String, JSONObject>>, tab: String, look: String, bars: Boolean): JSONObject {
    val screen = base.getJSONObject("screen")
    fun first(window: JSONObject) = window.getJSONObject("screen").getJSONArray("sections").getJSONObject(0)
    val sections = JSONArray()
    if (tab == "try") {
        val looks = listOf("liquid" to "Liquid Glass", "expressive" to "Expressive", "groove" to "Groove", "jam" to "Jam", "play" to "Play", "wired" to "Wired").joinToString { """{"id":"${it.first}","label":"${it.second}"}""" }
        sections.put(JSONObject("""{"id":"looks","area":"side","set":"card","title":"Look","wide":true,"parts":[{"part":"choices","id":"look","set":"chips","options":[$looks],"on":["$look"],"act":{"act":"look","of":""}},{"part":"buttons","buttons":[{"label":"Show the connect screen","act":{"act":"connect","of":""},"enabled":true,"tone":"plain","wide":false},{"label":"Glass bars: ${if (bars) "on" else "off"}","act":{"act":"bars","of":""},"enabled":true,"tone":"plain","wide":false}]}]}"""))
        val bench = screen.getJSONArray("sections"); for (i in 0 until bench.length()) sections.put(bench.getJSONObject(i))
    } else {
        val prefix = if (tab == "parts") "part " else "more "
        for ((name, window) in all) if (name.startsWith(prefix) && name != "part appearance") sections.put(JSONObject(first(window).toString()).put("id", name).put("title", name.removePrefix(prefix).replaceFirstChar { it.uppercase() }))
    }
    screen.put("title", "Kit in the browser").put("sections", sections)
    return base.put("tab", tab).put("tabs", JSONArray("""[{"id":"try","label":"Try","icon":"check","count":""},{"id":"parts","label":"Parts","icon":"plus","count":""},{"id":"more","label":"More","icon":"plus","count":""}]"""))
}
