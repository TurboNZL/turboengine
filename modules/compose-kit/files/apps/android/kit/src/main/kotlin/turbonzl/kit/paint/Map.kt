// Draws a map: boxes on a floor, as large as fits, with their names on top. What stands where, and in which order it is drawn, is the core's.
package turbonzl.kit.paint

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.onClick
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.json.JSONObject
import turbonzl.kit.*

private class Solid(o: JSONObject) {
    val x = o.optDouble("x").toFloat(); val y = o.optDouble("y").toFloat(); val z = o.optDouble("z").toFloat()
    val x2 = x + o.optDouble("w").toFloat(); val y2 = y + o.optDouble("d").toFloat(); val z2 = z + o.optDouble("h").toFloat()
    val colour = runCatching { Color(android.graphics.Color.parseColor(o.text("colour"))) }.getOrDefault(Color.Gray)
    val label = o.text("label"); val note = o.text("note"); val name = listOf(o.text("tag"), label).filter { it.isNotEmpty() }.joinToString(" "); val on = o.optBoolean("on"); val faint = o.optBoolean("faint"); val act = o.act()
}
private class Name(val of: Solid, val at: Rect, val title: TextLayoutResult, val note: TextLayoutResult?)
/** The faces of a box on the screen, and what they cover together. */
private class Drawn(val of: Solid, val faces: List<Pair<Path, Float>>, val top: Rect) { val hull = Path().apply { for ((f, _) in faces) op(this, f, PathOperation.Union) }; fun has(p: Offset): Boolean = Path().apply { addRect(Rect(p, 1f)) }.let { Path.combine(PathOperation.Intersect, it, hull) }.isEmpty.not() }
private class Drawing(val height: Float, val boxes: List<Drawn>, val names: List<Name>, val path: List<Offset>)

@Composable
internal fun MapOf(p: JSONObject, desk: Desk) {
    val look = LocalPalette.current; val measure = rememberTextMeasurer(); val density = LocalDensity.current; val base = MaterialTheme.typography.labelMedium; val said = p.toString()
    BoxWithConstraints(Modifier.fillMaxWidth()) {
        val wide = constraints.maxWidth.toFloat()
        val d = remember(said, wide, density, base) { with(density) { draw(p, wide, 430.dp.toPx(), 1.dp.toPx()) { t, bold -> measure.measure(t, base.copy(fontSize = if (bold) 12.sp else 11.sp, lineHeight = 14.sp, fontWeight = if (bold) FontWeight.SemiBold else FontWeight.Normal), maxLines = 1) } } }
        val now by rememberUpdatedState(d)
        Canvas(Modifier.fillMaxWidth().height(with(density) { d.height.toDp() }).semantics { contentDescription = p.text("label") }.pointerInput(Unit) { detectTapGestures { at -> (now.names.firstOrNull { it.at.contains(at) }?.of ?: now.boxes.lastOrNull { it.of.act != null && it.has(at) }?.of)?.act?.let { desk.use(it) } } }) {
            val u = 1.dp.toPx()
            if (d.path.size > 1) { drawPath(Path().apply { d.path.forEachIndexed { i, o -> if (i == 0) moveTo(o.x, o.y) else lineTo(o.x, o.y) } }, look.accent, style = Stroke(2.5f * u, cap = StrokeCap.Round, join = StrokeJoin.Round, pathEffect = PathEffect.dashPathEffect(floatArrayOf(5 * u, 6 * u)))); drawCircle(look.accent, 5 * u, d.path[0]) }
            for (b in d.boxes) { val a = if (b.of.faint) 0.18f else 1f; val edge = if (b.of.on) look.accent else lerp(b.of.colour, Color.Black, 0.5f)
                for ((f, shade) in b.faces) { drawPath(f, if (shade < 0) lerp(b.of.colour, Color.White, -shade) else lerp(b.of.colour, Color.Black, shade), a); drawPath(f, edge, a, Stroke(if (b.of.on) 2 * u else u, join = StrokeJoin.Round)) } }
            for (n in d.names) { val ink = if (n.of.on) look.accentInk else Color.White; drawRoundRect(if (n.of.on) look.accent else Color(0xD112101A), n.at.topLeft, n.at.size, CornerRadius(8 * u)); var y = n.at.top + 3 * u
                for (t in listOfNotNull(n.title, n.note)) { drawText(t, ink, Offset(n.at.center.x - t.size.width / 2f, y)); y += t.size.height } }
        }
        // a canvas says nothing to a screen reader: every box that does something is there for it by its name
        for (b in d.boxes) { val act = b.of.act ?: continue; if (b.of.label.isEmpty()) continue; val r = d.names.firstOrNull { it.of === b.of }?.at ?: b.top
            with(density) { Box(Modifier.offset(r.left.toDp(), r.top.toDp()).size(r.width.toDp(), r.height.toDp()).semantics { contentDescription = "${b.of.label} ${b.of.note}".trim(); role = Role.Button; selected = b.of.on; onClick { desk.use(act); true } }) } }
    }
}

private fun draw(p: JSONObject, wide: Float, most: Float, u: Float, write: (String, Boolean) -> TextLayoutResult): Drawing {
    val all = p.optJSONArray("boxes").objects().map { Solid(it) }; val walk = p.optJSONArray("path").let { a -> List(a?.length() ?: 0) { i -> a!!.getJSONArray(i).let { Offset(it.getDouble(0).toFloat(), it.getDouble(1).toFloat()) } } }
    val front = p.optBoolean("front"); fun flat(x: Float, y: Float, z: Float) = if (front) Offset(x, y * 0.58f - z * 0.5f) else Offset((x - y) * 0.866f, (x + y) * 0.5f - z * 0.62f)
    val seen = all.flatMap { b -> listOf(b.x, b.x2).flatMap { x -> listOf(b.y, b.y2).flatMap { y -> listOf(flat(x, y, b.z), flat(x, y, b.z2)) } } } + walk.map { flat(it.x, it.y, 0f) }; if (seen.isEmpty()) return Drawing(0f, emptyList(), emptyList(), emptyList())
    val left = seen.minOf { it.x }; val right = seen.maxOf { it.x }; val top = seen.minOf { it.y }; val bottom = seen.maxOf { it.y }; val rim = 14 * u
    val scale = minOf((wide - 2 * rim) / (right - left).coerceAtLeast(0.1f), (most - 2 * rim) / (bottom - top).coerceAtLeast(0.1f)); val height = (bottom - top) * scale + 2 * rim; val from = Offset((wide - (right - left) * scale) / 2 - left * scale, rim - top * scale)
    fun at(x: Float, y: Float, z: Float) = flat(x, y, z) * scale + from
    fun face(a: Offset, b: Offset, c: Offset, d: Offset) = Path().apply { moveTo(a.x, a.y); for (o in listOf(b, c, d)) lineTo(o.x, o.y); close() }
    val drawn = all.map { b -> with(b) {
        val lid = face(at(x, y, z2), at(x2, y, z2), at(x2, y2, z2), at(x, y2, z2)); val near = face(at(x, y2, z2), at(x2, y2, z2), at(x2, y2, z), at(x, y2, z)); val side = if (front) null else face(at(x2, y, z2), at(x2, y2, z2), at(x2, y2, z), at(x2, y, z))
        Drawn(b, listOfNotNull(near to 0.25f, side?.let { it to 0.42f }, lid to -0.12f), lid.getBounds()) } }
    // the names: the chosen one first, then those with something to tell. One that finds no room is left out; its box can still be tapped.
    val names = mutableListOf<Name>(); val tries = listOf(0 to 0, 0 to -8, 0 to 8, 0 to -16, 0 to 16, -24 to 0, 24 to 0, 0 to -26, 0 to 26, -36 to -14, 36 to -14, -36 to 14, 36 to 14)
    for (b in drawn.filter { it.of.label.isNotEmpty() }.sortedByDescending { (if (it.of.on) 2 else 0) + (if (it.of.note.isNotEmpty()) 1 else 0) }) {
        val title = write(b.of.name, true); val note = b.of.note.takeIf { it.isNotEmpty() }?.let { write(it, false) }; val size = Size(maxOf(title.size.width, note?.size?.width ?: 0) + 12 * u, title.size.height + (note?.size?.height ?: 0) + 6 * u); val c = b.top.center
        val spot = tries.map { (dx, dy) -> Rect(Offset((c.x - size.width / 2 + dx * u).coerceIn(0f, (wide - size.width).coerceAtLeast(0f)), (c.y - size.height / 2 + dy * u).coerceIn(0f, (height - size.height).coerceAtLeast(0f))), size) }.firstOrNull { r -> names.none { it.at.overlaps(r) } } ?: continue
        names += Name(b.of, spot, title, note)
    }
    return Drawing(height, drawn, names, walk.map { at(it.x, it.y, 0f) })
}
