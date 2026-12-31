package turbonzl.feedback

import org.json.JSONArray
import org.json.JSONObject

/** A session of feedback and the files it becomes: the same shape as the web toolbar's (src/feedbackPure.ts). Places are in dp. */
enum class Kind { Pen, Pin, Element }

/** [points]: the stroke, the pin's one place, or an element's top left and bottom right. [element]: what was under a pin or a selection. */
data class Mark(val page: String, val points: List<Pair<Float, Float>>, val kind: Kind, val note: String = "", val element: String = "")

data class Session(val app: String, val started: String, val general: String, val marks: List<Mark>) {
    val pages get() = marks.map { it.page }.distinct()

    /** [pictured]: the pages there is a picture of. */
    fun notes(pictured: Set<String>): String = buildString {
        append("# Feedback for $app\n\nStarted $started\n\n")
        if (general.isNotBlank()) append("${general.trim()}\n\n")
        for (page in pages) {
            append("## $page\n\n")
            if (page in pictured) append("![$page](${slug(page)}.png)\n\n")
            marks.filter { it.page == page }.forEachIndexed { i, m ->
                val line = if (m.kind == Kind.Pen) "Drawn mark" else m.note.trim().ifEmpty { if (m.kind == Kind.Pin) "(pin, no text)" else "(element, no text)" }
                append("${i + 1}. $line${if (m.element.isEmpty()) "" else " (on ${m.element})"}\n")
            }
            append("\n")
        }
    }

    fun toJson(): JSONObject = JSONObject().put("app", app).put("startedAt", started).put("general", general).put("marks", JSONArray(marks.map { m ->
        val o = JSONObject().put("kind", m.kind.name.lowercase()).put("page", m.page)
        fun put(k: String, v: Float) = o.put(k, v.toDouble())
        if (m.kind == Kind.Pen) o.put("points", JSONArray(m.points.map { JSONArray().put(it.first.toDouble()).put(it.second.toDouble()) }))
        else {
            val (x, y) = m.points[0]
            o.put("note", m.note).put("element", m.element)
            if (m.kind == Kind.Pin) { put("x", x); put("y", y) } else {
                put("x", maxOf(x, 11f)); put("y", maxOf(y, 11f))
                o.put("rect", JSONArray(listOf(x, y, m.points[1].first - x, m.points[1].second - y).map { it.toDouble() }))
            }
        }
        o
    }))

    companion object {
        fun from(o: JSONObject): Session {
            val a = o.getJSONArray("marks")
            return Session(o.optString("app"), o.optString("startedAt"), o.optString("general"), List(a.length()) { i ->
                val m = a.getJSONObject(i)
                val kind = Kind.entries.first { it.name.lowercase() == m.getString("kind") }
                fun at(a: JSONArray, i: Int) = a.getDouble(i).toFloat()
                val points = when (kind) {
                    Kind.Pin -> listOf(m.getDouble("x").toFloat() to m.getDouble("y").toFloat())
                    Kind.Element -> m.getJSONArray("rect").let { r -> listOf(at(r, 0) to at(r, 1), at(r, 0) + at(r, 2) to at(r, 1) + at(r, 3)) }
                    Kind.Pen -> m.getJSONArray("points").let { p -> List(p.length()) { p.getJSONArray(it).let { xy -> at(xy, 0) to at(xy, 1) } } }
                }
                Mark(m.getString("page"), points, kind, m.optString("note"), m.optString("element"))
            })
        }
    }
}

/** A name that is safe in a repo path. */
fun slug(s: String): String = s.split(Regex("[^A-Za-z0-9]+")).filter { it.isNotEmpty() }.joinToString("-").lowercase().take(60).ifEmpty { "home" }

/** `owner/name`, or the repository's address. */
fun parseRepo(v: String): Pair<String, String>? {
    val parts = v.trim().removePrefix("https://github.com/").removeSuffix(".git").split('/')
    val fine = Regex("[A-Za-z0-9_.-]+")
    return if (parts.size == 2 && parts.all { fine.matches(it) && it != "." && it != ".." }) parts[0] to parts[1] else null
}
