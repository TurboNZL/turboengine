package turbonzl.check

import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsNode
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.getOrNull
import androidx.compose.ui.text.AnnotatedString
import org.json.JSONArray
import org.json.JSONObject

/**
 * A description that notes which of its fields the painter reads. A field that no example made it read is ignored by the painter, which nobody would notice. What this
 * does not find: a field that is read and then not drawn.
 */
class Seen private constructor(from: JSONObject, name: String, private val log: Log) : JSONObject() {
    private val kind = SAME[name] ?: name
    init { for (k in from.keys()) { val v = from.get(k); super.put(k, if (k == "of") v else log.wrap(v, k)); if (!nothing(v)) log.there += "$kind.$k" } }
    override fun opt(name: String?): Any? { if (name != null) log.read += "$kind.$name"; return super.opt(name) }
    override fun get(name: String): Any { log.read += "$kind.$name"; return super.get(name) }

    class Log {
        val there = sortedSetOf<String>(); val read = HashSet<String>()
        fun wrap(v: Any?, key: String): Any? = when (v) { is JSONObject -> Seen(v, v.optString("part").ifEmpty { if (v.has("act") && v.length() <= 3 && v.opt("act") is String) "act" else key }, this); is JSONArray -> JSONArray().also { a -> for (i in 0 until v.length()) a.put(wrap(v.get(i), key)) }; else -> v }
        fun ignored() = (there - read).filter { it !in FINE }
    }
    companion object {
        private fun nothing(v: Any) = v == false || v == "" || v == NULL || (v as? JSONArray)?.length() == 0
        /** The same thing under several names. */
        private val SAME = mapOf("tools" to "key", "by_title" to "key", "keys" to "key", "foot" to "button", "buttons" to "button", "button" to "button", "save" to "button", "beside" to "button", "under" to "menu", "running" to "line", "items" to "tile")
        /** Fields that are not the painter's to read. */
        private val FINE = setOf(
            "window.again", // the app asks the core again
            "sections.area", // a layout for a wide window; the phone has one column
            "say.seconds", // the app takes the message away
        )
    }
}

/** What somebody can do to it, one after another. */
fun deeds(n: SemanticsNode): List<() -> Unit> {
    val c = n.config; if (c.getOrNull(SemanticsProperties.Disabled) != null) return emptyList()
    return listOfNotNull(
        c.getOrNull(SemanticsActions.SetText)?.action?.let { a -> { c.getOrNull(SemanticsActions.RequestFocus)?.action?.invoke(); a(AnnotatedString("typed")); if (n.layoutInfo.isAttached) c.getOrNull(SemanticsActions.OnImeAction)?.action?.invoke() } },
        c.getOrNull(SemanticsActions.SetProgress)?.action?.let { a -> { a(0.7f) } },
        c.getOrNull(SemanticsActions.OnClick)?.action?.let { a -> { a() } },
        c.getOrNull(SemanticsActions.OnLongClick)?.action?.let { a -> { a() } },
    )
}

/** What a screen reader finds, a line each: later the same list from the other painters has to be equal. */
fun heard(all: List<SemanticsNode>): String = all.mapNotNull { n ->
    val c = n.config; val words = c.getOrNull(SemanticsProperties.ContentDescription).orEmpty() + c.getOrNull(SemanticsProperties.Text).orEmpty().map { it.text }
    val what = listOfNotNull(c.getOrNull(SemanticsProperties.Role)?.toString(), c.getOrNull(SemanticsProperties.Heading)?.let { "heading" }, c.getOrNull(SemanticsProperties.EditableText)?.let { "field \"${it.text}\"" }, c.getOrNull(SemanticsProperties.Selected)?.let { if (it) "chosen" else "not chosen" },
        c.getOrNull(SemanticsProperties.ToggleableState)?.toString(), c.getOrNull(SemanticsProperties.StateDescription), c.getOrNull(SemanticsProperties.Disabled)?.let { "disabled" }, c.getOrNull(SemanticsProperties.ProgressBarRangeInfo)?.let { "level" }, c.getOrNull(SemanticsActions.OnClick)?.let { "press" }, c.getOrNull(SemanticsActions.OnLongClick)?.let { "hold" })
    if (words.isEmpty() && what.isEmpty()) null else words.joinToString(" / ") + if (what.isEmpty()) "" else "  [${what.joinToString(", ")}]"
}.joinToString("\n")
