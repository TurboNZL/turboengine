// Written by the screens module (WRITE=1 cargo test, in core/screens/files/native/screens). Do not edit.
@file:Suppress("EnumEntryName")

package turbonzl.kit.paint

enum class PartKind { text, switch, choices, pick, swatches, slider, number, buttons, field, line, header, tile, picture, shelf, links, step, prose, markdown, remark, calendar, map, numbers, bars, heat, meter, code, busy, blank, arrange, appearance, lookSample, textSample, own }
enum class BlockKind { heading, paragraph, item, quote, code, rule }
enum class Tone { plain, quiet, title, big, figure, strong, warn, bad }
enum class MarkKind { none, good, warn, bad, accent }
enum class SetKind { card, bare, lines, grid }
enum class Spread { chips, line, tiles, pill }
enum class Typing { words, title, number, address, secret, code }
enum class Step { welcome, working, done, failed }
enum class Lettering { default, smallcaps, mono }
enum class Edges { none, shadow, outline }
enum class Area { main, side, rail, bar, title }
enum class PictureShape { usual, square, wide, tall }
enum class Band { top, good, warn, bad, muted }

class Words(private val j: org.json.JSONObject) {
    val back: String = j.getString("back")
    val cancel: String = j.getString("cancel")
    val close: String = j.getString("close")
    val undo: String = j.getString("undo")
    val clear: String = j.getString("clear")
    val menu: String = j.getString("menu")
    val loading: String = j.getString("loading")
    fun less(of: String): String = j.getString("less").replace("{}", of)
    fun more(of: String): String = j.getString("more").replace("{}", of)
    val ticked: String = j.getString("ticked")
    val notTicked: String = j.getString("not_ticked")
    val chosen: String = j.getString("chosen")
    val settings: String = j.getString("settings")
    val playing: String = j.getString("playing")
    val paused: String = j.getString("paused")
    val on: String = j.getString("on")
    val off: String = j.getString("off")
    fun stepFinished(of: String): String = j.getString("step_finished").replace("{}", of)
    fun change(of: String): String = j.getString("change").replace("{}", of)
    fun moveIt(of: String): String = j.getString("move_it").replace("{}", of)
    val moveUp: String = j.getString("move_up")
    val moveDown: String = j.getString("move_down")
    fun upTo(of: String): String = j.getString("up_to").replace("{}", of)
    fun most(of: String): String = j.getString("most").replace("{}", of)
    val showMore: String = j.getString("show_more")
    val showLess: String = j.getString("show_less")
    val preview: String = j.getString("preview")
    val look: String = j.getString("look")
    val lookNote: String = j.getString("look_note")
    val colours: String = j.getString("colours")
    val coloursNote: String = j.getString("colours_note")
    val dark: String = j.getString("dark")
    val light: String = j.getString("light")
    val follow: String = j.getString("follow")
    val welcome: String = j.getString("welcome")
    val line: String = j.getString("line")
    val scan: String = j.getString("scan")
    val typeCode: String = j.getString("type_code")
    val findCode: String = j.getString("find_code")
    val code: String = j.getString("code")
    val useCode: String = j.getString("use_code")
    val other: String = j.getString("other")
    val looking: String = j.getString("looking")
    val connecting: String = j.getString("connecting")
    val found: String = j.getString("found")
    val done: String = j.getString("done")
    fun ready(of: String): String = j.getString("ready").replace("{}", of)
    val failed: String = j.getString("failed")
    val details: String = j.getString("details")
    val copy: String = j.getString("copy")
    val how: List<String> = j.getJSONArray("how").let { a -> List(a.length()) { a.getString(it) } }
}
