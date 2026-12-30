package turbonzl.feedback

import org.json.JSONArray
import org.json.JSONObject

/** A session of feedback and the files it becomes: the same shape as the web toolbar's (src/feedbackPure.ts). Places are in dp. */
data class Mark(val page: String, val points: List<Pair<Float, Float>>, val pin: Boolean, val note: String = "")

data class Session(val app: String, val started: String, val general: String, val marks: List<Mark>) {
    val pages get() = marks.map { it.page }.distinct()

    /** [pictured]: the pages there is a picture of. */
    fun notes(pictured: Set<String>): String = buildString {
        append("# Feedback for $app\n\nStarted $started\n\n")
        if (general.isNotBlank()) append("${general.trim()}\n\n")
        for (page in pages) {
            append("## $page\n\n")
            if (page in pictured) append("![$page](${slug(page)}.png)\n\n")
            marks.filter { it.page == page }.forEachIndexed { i, m -> append("${i + 1}. ${if (!m.pin) "Drawn mark" else m.note.trim().ifEmpty { "(pin, no text)" }}\n") }
            append("\n")
        }
    }

    fun toJson(): JSONObject = JSONObject().put("app", app).put("startedAt", started).put("general", general).put("marks", JSONArray(marks.map { m ->
        val o = JSONObject().put("kind", if (m.pin) "pin" else "pen").put("page", m.page)
        if (m.pin) o.put("x", m.points[0].first.toDouble()).put("y", m.points[0].second.toDouble()).put("note", m.note)
        else o.put("points", JSONArray(m.points.map { JSONArray().put(it.first.toDouble()).put(it.second.toDouble()) }))
    }))

    companion object {
        fun from(o: JSONObject): Session {
            val a = o.getJSONArray("marks")
            return Session(o.optString("app"), o.optString("startedAt"), o.optString("general"), List(a.length()) { i ->
                val m = a.getJSONObject(i)
                val pin = m.getString("kind") == "pin"
                val points = if (pin) listOf(m.getDouble("x").toFloat() to m.getDouble("y").toFloat())
                else m.getJSONArray("points").let { p -> List(p.length()) { p.getJSONArray(it).let { xy -> xy.getDouble(0).toFloat() to xy.getDouble(1).toFloat() } } }
                Mark(m.getString("page"), points, pin, m.optString("note"))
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
