// The shared painter for Compose: draws what an app's core describes (the engine's `screens` module), each kind of part once, with the kit. Words, choices and rules
// are the core's. The `when`s over the names in Names.kt have no else on purpose: a part the core has and this cannot draw does not compile.
package turbonzl.kit.paint

import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import org.json.JSONArray
import org.json.JSONObject
import turbonzl.kit.Palette

/** The look as it is kept, not as it is worn: for the panel that changes it. */
class Wearing(val style: String, val palette: String, val follow: Boolean, val palettes: List<Palette>)

/**
 * What the painter cannot know by itself. `icon`: the app's picture for a name of its list, or null. `photo`: loads a picture from an address into the room it is given.
 * `own`: what the app draws itself, by the name on its list.
 */
@Stable
class Kitchen(val words: Words, val icon: (String) -> Int?, val wearing: () -> Wearing, val photo: @Composable (url: String, modifier: Modifier) -> Unit, val own: @Composable (name: String) -> Unit = {})
val LocalKitchen = staticCompositionLocalOf<Kitchen> { error("the painter needs a Kitchen") }

/** What one page or sheet remembers while it shows: the text of its fields, and an action waiting for its yes. */
@Stable
class Desk(private val send: (act: JSONObject, value: Any?, fields: Map<String, String>) -> Unit) {
    val fields = mutableStateMapOf<String, String>()
    /** What the core last had in each field. */
    internal val said = HashMap<String, String>()
    var waiting by mutableStateOf<Pair<JSONObject, Any?>?>(null)
    fun use(act: JSONObject, value: Any? = null) { if (act.has("ask")) waiting = act to value else send(act, value, fields.toMap()) }
    /** After the question; what was typed in it is gone afterwards. */
    fun answer(act: JSONObject, value: Any?, ask: JSONObject) { send(act, value, fields.toMap()); ask.optJSONObject("field")?.let { fields.remove(it.text("id")) } }
}

internal fun JSONObject.text(key: String): String = if (isNull(key)) "" else optString(key)
internal fun JSONObject.act(key: String = "act"): JSONObject? = optJSONObject(key)
internal fun JSONArray?.objects(): List<JSONObject> = this?.let { a -> List(a.length()) { a.getJSONObject(it) } }.orEmpty()
internal fun JSONArray?.words(): List<String> = this?.let { a -> List(a.length()) { a.getString(it) } }.orEmpty()

/**
 * A steady name for each of these parts, the same in the next description: its own id, its field's id, or its kind with what it does. By it a part is found again and
 * changed; one that is drawn anew instead can neither slide nor move. Two that would have the same one are counted.
 */
fun steady(all: List<JSONObject>): List<String> {
    val seen = HashMap<String, Int>()
    return all.map { p ->
        val kind = p.text("part"); val a = p.act()
        val own = p.text("id").ifEmpty { p.optJSONObject("field")?.text("id").orEmpty() }
        val name = if (own.isNotEmpty()) "$kind $own" else if (a != null) "$kind ${a.text("act")} ${a.opt("of") ?: ""}" else "$kind ${p.text("label")}"
        val n = seen.merge(name, 1, Int::plus)!!; if (n == 1) name else "$name #$n"
    }
}
