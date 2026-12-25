// The engine's six UI styles as plain values (shapes, fills, type). They are kept as data (resources/turbonzl/kit/looks.json) so that a kit for another
// toolkit reads the same ones; what the names in it mean is written at its top.
package turbonzl.kit

import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.compositeOver
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.json.JSONObject

enum class Tab { PILL, TEXT, UNDERLINE }
typealias Ink = (Palette) -> Color

/** `font`: a file in assets, a family Android has, or "" for its own Roboto. */
class Look(
    val id: String, val label: String, val font: String, val glass: Boolean, val grouped: Boolean, val lively: Boolean, val tab: Tab,
    val card: Dp, val control: Dp, val bar: Dp, val tick: Dp, val gap: Dp, val menu: Dp, val field: Dp, val titleSize: TextUnit, val titleWeight: FontWeight,
    val cardFill: Ink, val cardLine: (Palette) -> Color?, val tonal: Ink, val tonalLine: (Palette) -> Color?, val strong: Ink, val strongInk: Ink, val strongLine: (Palette) -> Color?,
    val menuFill: Ink, val menuLine: (Palette) -> Color?, val barFill: Ink, val tabInk: Ink, val tickFill: Ink, val tickInk: Ink,
) { val expressive get() = id == "expressive" }

/** "fg@0.14/surface", "#000000|accentInk" ... (see looks.json) */
fun ink(words: String): Ink {
    if ('|' in words) { val (dark, light) = words.split('|').map(::ink); return { if (it.dark) dark(it) else light(it) } }
    if ('/' in words) { val (over, under) = words.split('/').map(::ink); return { over(it).compositeOver(under(it)) } }
    if ('@' in words) { val c = ink(words.substringBefore('@')); val a = words.substringAfter('@').toFloat(); return { c(it).copy(alpha = a) } }
    if (words.startsWith("#")) { val c = hex(words) ?: error("not a colour: $words"); return { c } }
    return when (words) {
        "none" -> { _ -> Color.Transparent }
        "bg" -> { p -> p.bg }; "surface" -> { p -> p.surface }; "raised" -> { p -> p.raised }; "line" -> { p -> p.line }; "fg" -> { p -> p.fg }; "muted" -> { p -> p.muted }; "accent" -> { p -> p.accent }; "accentInk" -> { p -> p.accentInk }
        "ex.pc" -> { p -> p.ex.pc }; "ex.onPc" -> { p -> p.ex.onPc }; "ex.sc" -> { p -> p.ex.sc }; "ex.onSc" -> { p -> p.ex.onSc }; "ex.tc" -> { p -> p.ex.tc }; "ex.onTc" -> { p -> p.ex.onTc }
        "ex.s0" -> { p -> p.ex.s0 }; "ex.s1" -> { p -> p.ex.s1 }; "ex.s2" -> { p -> p.ex.s2 }; "ex.s3" -> { p -> p.ex.s3 }
        else -> error("no colour is called $words")
    }
}

fun readLooks(json: String): List<Look> = JSONObject(json).getJSONArray("looks").let { a -> List(a.length()) { i ->
    val o = a.getJSONObject(i)
    fun d(k: String) = o.getDouble(k).dp
    fun c(k: String, or: String) = ink(o.optString(k, or))
    fun line(k: String): (Palette) -> Color? = if (o.has(k)) ink(o.getString(k)) else { _ -> null }
    Look(
        o.getString("id"), o.getString("label"), o.getString("font"), o.optBoolean("glass"), o.optBoolean("grouped"), o.optString("motion") == "expressive", Tab.valueOf(o.getString("tab").uppercase()),
        d("card"), d("control"), d("bar"), d("tick"), d("gap"), d("menu"), if (o.has("field")) d("field") else minOf(d("card"), 16.dp), o.getDouble("titleSize").sp, FontWeight(o.getInt("titleWeight")),
        c("cardFill", "surface"), line("cardLine"), c("tonal", "raised"), line("tonalLine"), c("strong", "accent"), c("strongInk", "accentInk"), line("strongLine"),
        c("menuFill", "surface"), line("menuLine"), c("barFill", "surface"), c("tabInk", "fg"), c("tickFill", "accent"), c("tickInk", "accentInk"),
    )
} }

val LOOKS: List<Look> by lazy { readLooks(Look::class.java.getResourceAsStream("/turbonzl/kit/looks.json")!!.bufferedReader().use { it.readText() }) }
fun lookOf(id: String) = LOOKS.firstOrNull { it.id == id } ?: LOOKS.first()

val LocalLook = staticCompositionLocalOf { LOOKS.first() }
