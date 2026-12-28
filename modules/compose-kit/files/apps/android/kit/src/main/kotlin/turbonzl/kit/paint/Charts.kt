// Figures over time and by the hour, the code for a camera, and what captions look like. From TurboViewer.
package turbonzl.kit.paint

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.google.zxing.BarcodeFormat
import com.google.zxing.EncodeHintType
import com.google.zxing.qrcode.QRCodeWriter
import org.json.JSONObject
import turbonzl.kit.*

/** Bars over time, and with `scales` a line over them with a scale of its own. A touch says what one holds. */
@Composable
internal fun BarsOf(part: JSONObject) {
    val says = LocalKitchen.current.words
    class One(val label: String, val said: String, val value: Double, val line: Double?)
    val p = LocalPalette.current; val all = remember(part.toString()) { part.optJSONArray("bars").objects().map { One(it.text("label"), it.text("said"), it.optDouble("value", 0.0), if (it.has("line")) it.optDouble("line") else null) } }
    if (all.isEmpty()) return
    val scales = part.optJSONArray("scales").objects(); val top = all.maxOf { it.value }.coerceAtLeast(1.0); val high = all.maxOf { it.line ?: 0.0 }.coerceAtLeast(1.0); var at by remember(all) { mutableIntStateOf(-1) }
    // the bars step back a little for the line that crosses them
    val bar = if (scales.isEmpty()) p.accent else p.accent.copy(alpha = 0.62f)
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Small(if (at < 0) says.most(all[part.optInt("most")].said) else all[at].said)
        if (scales.size == 2) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            for ((i, s) in scales.withIndex()) Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                if (i == 0) Box(Modifier.size(10.dp, 12.dp).clip(RoundedCornerShape(topStart = 3.dp, topEnd = 3.dp)).background(bar)) else Box(Modifier.size(16.dp, 3.dp).clip(RoundedCornerShape(2.dp)).background(p.fg))
                Text("${s.text("name")}, ${says.upTo(s.text("most"))}", style = MaterialTheme.typography.labelSmall, color = p.fg)
            }
        }
        Canvas(Modifier.fillMaxWidth().height(150.dp).semantics { contentDescription = all.joinToString { it.said }.take(600) }.pointerInput(all) { detectTapGestures { o -> at = (o.x / size.width * all.size).toInt().coerceIn(0, all.lastIndex) } }) {
            val each = size.width / all.size; val gap = if (each > 7.dp.toPx()) 2.dp.toPx() else if (each > 3) 1f else 0f; val r = minOf(4.dp.toPx(), (each - gap) / 2)
            drawLine(p.fg.copy(alpha = 0.18f), Offset(0f, size.height), Offset(size.width, size.height), 1.dp.toPx())
            all.forEachIndexed { i, b -> if (b.value > 0) { val tall = (size.height * b.value / top).toFloat().coerceAtLeast(2f); drawPath(Path().apply { addRoundRect(RoundRect(Rect(Offset(i * each + gap / 2, size.height - tall), Size(each - gap, tall)), topLeft = CornerRadius(r), topRight = CornerRadius(r))) }, if (at < 0) bar else if (at == i) p.accent else p.accent.copy(alpha = 0.3f)) } }
            if (scales.size == 2) {
                fun spot(i: Int) = Offset((i + 0.5f) * each, size.height - 2.dp.toPx() - ((size.height - 5.dp.toPx()) * (all[i].line ?: 0.0) / high).toFloat())
                val way = Path(); var on = false
                all.forEachIndexed { i, b ->
                    if (b.line == null) { on = false; return@forEachIndexed }
                    val o = spot(i); if (on) way.lineTo(o.x, o.y) else way.moveTo(o.x, o.y)
                    // alone between two that were not measured there is no line to draw
                    if (!on && all.getOrNull(i + 1)?.line == null) drawCircle(p.fg, 2.5.dp.toPx(), o); on = true
                }
                drawPath(way, p.bg.copy(alpha = 0.7f), style = Stroke(5.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)) // a rim, so that it stands off the bars
                drawPath(way, p.fg, style = Stroke(2.2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
                if (at >= 0 && all[at].line != null) { drawCircle(p.bg, 5.5.dp.toPx(), spot(at)); drawCircle(p.fg, 4.dp.toPx(), spot(at)) }
            }
        }
        Row(Modifier.fillMaxWidth()) { all.chunked((all.size / 6).coerceAtLeast(1)).forEach { some -> Text(some.first().label, Modifier.weight(some.size.toFloat()), style = MaterialTheme.typography.labelSmall, color = p.muted, maxLines = 1) } }
    }
}
/** A table of strengths: the stronger the colour, the more. */
@Composable
internal fun HeatOf(part: JSONObject) {
    val says = LocalKitchen.current.words
    val p = LocalPalette.current; val names = part.optJSONArray("rows").words(); val said = remember(part.toString()) { part.getJSONArray("said").let { a -> List(a.length()) { a.optJSONArray(it).words() } } }
    val cells = remember(said) { part.getJSONArray("cells").let { a -> List(a.length()) { r -> a.getJSONArray(r).let { l -> FloatArray(l.length()) { l.optDouble(it, 0.0).toFloat() } } } } }
    val across = cells.firstOrNull()?.size ?: return; var at by remember(said) { mutableStateOf<Pair<Int, Int>?>(null) }
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        val most = part.getJSONArray("most"); val (r, c) = at ?: (most.getInt(0) to most.getInt(1)); Small(if (at == null) says.most(said[r][c]) else said[r][c])
        Row {
            Column(Modifier.width(34.dp)) { for (n in names) Box(Modifier.height(20.dp), contentAlignment = Alignment.CenterStart) { Text(n, style = MaterialTheme.typography.labelSmall, color = p.muted) } }
            Canvas(Modifier.weight(1f).height((20 * cells.size).dp).semantics { contentDescription = said[most.getInt(0)][most.getInt(1)] }.pointerInput(said) { detectTapGestures { o -> at = (o.y / size.height * cells.size).toInt().coerceIn(cells.indices) to (o.x / size.width * across).toInt().coerceIn(0, across - 1) } }) {
                val w = size.width / across; val h = size.height / cells.size
                cells.forEachIndexed { y, l -> l.forEachIndexed { x, v -> drawRoundRect(if (v == 0f) p.fg.copy(alpha = 0.06f) else p.accent.copy(alpha = 0.18f + 0.82f * v), Offset(x * w + 1, y * h + 1), Size(w - 2, h - 2), CornerRadius(3.dp.toPx())) } }
            }
        }
        Row(Modifier.padding(start = 34.dp)) { for (n in part.optJSONArray("columns").words()) Text(n, Modifier.weight(1f), style = MaterialTheme.typography.labelSmall, color = p.muted) }
    }
}

/** A square code: black on white in every look, because a camera has to read it. */
@Composable
internal fun CodeOf(text: String, name: String, modifier: Modifier) {
    val m = remember(text) { QRCodeWriter().encode(text.ifEmpty { " " }, BarcodeFormat.QR_CODE, 0, 0, mapOf(EncodeHintType.MARGIN to 3)) }
    Canvas(modifier.size(240.dp).clip(RoundedCornerShape(12.dp)).background(Color.White).semantics { contentDescription = name; role = Role.Image }) {
        val u = size.width / m.width; for (y in 0 until m.height) for (x in 0 until m.width) if (m[x, y]) drawRect(Color.Black, Offset(x * u, y * u), Size(u + 0.5f, u + 0.5f))
    }
}

/** Captions over a picture that has both light and dark in it, as large as on a video of this width. */
@Composable
internal fun CaptionOf(o: JSONObject) {
    val edge = Edges.valueOf(o.text("edge")); val ink = hex(o.text("colour")) ?: Color.White; val back = (hex(o.text("back")) ?: Color.Black).copy(alpha = (o.optDouble("strength", 0.0) / 100).toFloat().coerceIn(0f, 1f)); val close = with(LocalDensity.current) { 1.dp.toPx() }
    BoxWithConstraints(Modifier.fillMaxWidth().aspectRatio(16 / 7f).clip(RoundedCornerShape(12.dp)).background(Brush.linearGradient(listOf(Color(0xFF17324D), Color(0xFF4C7A8C), Color(0xFFE8C48A)))), contentAlignment = Alignment.BottomCenter) {
        val size = (maxWidth.value * 0.045f * (o.optDouble("size", 100.0) / 100).toFloat()).sp
        val style = TextStyle(color = ink, fontSize = size, lineHeight = size * 1.35f, textAlign = TextAlign.Center, fontFamily = if (Lettering.valueOf(o.text("font")) == Lettering.mono) FontFamily.Monospace else FontFamily.SansSerif,
            shadow = if (edge == Edges.shadow) Shadow(Color.Black, Offset(0f, close), close * 3) else null)
        val said = o.text("text"); val words = if (Lettering.valueOf(o.text("font")) != Lettering.smallcaps) AnnotatedString(said) else buildAnnotatedString { for (c in said) if (c.isLowerCase()) withStyle(SpanStyle(fontSize = 0.8.em)) { append(c.uppercase()) } else append(c) } // as a browser makes them
        Box(Modifier.padding(horizontal = 16.dp, vertical = 14.dp).background(back).padding(horizontal = 6.dp, vertical = 2.dp)) {
            if (edge == Edges.outline) Text(words, Modifier.clearAndSetSemantics { }, style = style.copy(color = Color.Black, drawStyle = Stroke(close * 2.4f)))
            Text(words, style = style)
        }
    }
}
