package app.turbokeep.android

import org.json.JSONArray
import org.json.JSONObject

/** TurboKeep's voice commands for TurboDroid Auto: add a task, and read the task list aloud. */
class KeepHooks : DroidAutoHookService() {
    override fun describe(): JSONObject {
        val list = "(my|the)? (to do|todo|task|tasks|to do list|todo list|task list|list)"
        return JSONObject()
            .put("v", 1).put("app", "turbokeep").put("name", "TurboKeep")
            .put("commands", JSONArray()
                .put(JSONObject().put("id", "add_item").put("sentences", JSONArray()
                    .put("add .item. to $list").put("put .item. on $list").put("remind me to .item.")))
                .put(JSONObject().put("id", "read_list").put("sentences", JSONArray()
                    .put("what is on $list").put("what's on $list").put("read $list"))))
    }

    override fun invoke(command: String, captures: Map<String, String>, lang: String): Pair<Boolean, String> = when (command) {
        "add_item" -> addItem(captures["item"].orEmpty().trim())
        "read_list" -> readList()
        else -> Pair(false, "TurboKeep does not know that command")
    }

    private fun addItem(item: String): Pair<Boolean, String> {
        if (item.isEmpty()) return Pair(false, "What should I add?")
        val text = item.replaceFirstChar { it.uppercase() }
        val body = JSONObject().put("title", text.take(200)).put("text", "").put("onList", true)
        val res = runCatching { KeepApi.call(applicationContext, "POST", "/api/notes", body.toString()) }.getOrNull()
            ?: return Pair(false, "I could not reach your TurboKeep server")
        return when {
            res.ok -> Pair(true, "Added $item to your tasks")
            res.code == 401 -> Pair(false, "Open TurboKeep and sign in again first")
            else -> Pair(false, "TurboKeep said error ${res.code}")
        }
    }

    private fun readList(): Pair<Boolean, String> {
        val res = runCatching { KeepApi.call(applicationContext, "GET", "/api/notes?view=notes&list=1&excerpt=1") }.getOrNull()
            ?: return Pair(false, "I could not reach your TurboKeep server")
        if (res.code == 401) return Pair(false, "Open TurboKeep and sign in again first")
        if (!res.ok) return Pair(false, "TurboKeep said error ${res.code}")
        val notes = runCatching { JSONArray(res.body) }.getOrNull() ?: return Pair(false, "I could not read your tasks")
        val titles = (0 until notes.length()).map { notes.getJSONObject(it) }.mapNotNull {
            it.optString("title").ifBlank { it.optString("text").lineSequence().firstOrNull().orEmpty() }.trim().ifEmpty { null }
        }
        return when {
            titles.isEmpty() -> Pair(true, "Your task list is empty")
            titles.size <= 5 -> Pair(true, "You have ${titles.size}: " + titles.joinToString(", "))
            else -> Pair(true, "You have ${titles.size}. The first five: " + titles.take(5).joinToString(", "))
        }
    }
}
