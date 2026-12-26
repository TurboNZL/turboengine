@file:OptIn(ExperimentalLayoutApi::class, ExperimentalMaterial3Api::class)

// The engine's appearance panel (its AppearanceCard): a live preview, then Look and Colours.
package turbonzl.kit

import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/** What the little picture of the app says: its own kind of rows. */
class PreviewWords(val search: String, val add: String, val title: String, val rows: List<Pair<String, String>>, val menu: List<String>)
class PanelWords(
    val look: String = "Look", val lookNote: String = "The shape, type and motion of everything.", val colours: String = "Colours", val coloursNote: String = "Any colour works with any look.",
    val dark: String = "Dark", val light: String = "Light", val follow: String = "Follow my phone's light or dark", val preview: String = "Preview of the look",
)

/** Goes inside a Section. The choices keep one shape whatever look is worn. `palette`, `follow`: as they are kept, not as worn. */
@Composable
fun ColumnScope.AppearancePanel(style: String, palette: String, follow: Boolean, palettes: List<Palette>, preview: PreviewWords, chooseStyle: (String) -> Unit, choosePalette: (String) -> Unit, chooseFollow: (Boolean) -> Unit, words: PanelWords = PanelWords()) {
    val p = LocalPalette.current
    val phone = isSystemInDarkTheme()
    val worn = wornPalette(palettes, palette, follow, phone)
    var picked by remember { mutableStateOf(worn.dark) }
    val dark = if (follow) phone else picked
    Preview(preview, words.preview)
    Column { Text(words.look, style = MaterialTheme.typography.titleSmall); Small(words.lookNote) }
    for (pair in LOOKS.chunked(2)) Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
        for (l in pair) {
            val on = style == l.id
            Row(Modifier.weight(1f).height(44.dp).clip(RoundedCornerShape(8.dp)).background(p.raised.copy(alpha = 0.4f)).border(if (on) 2.dp else 1.dp, if (on) p.accent else p.line, RoundedCornerShape(8.dp)).selectable(on, role = Role.RadioButton) { chooseStyle(l.id) }.padding(horizontal = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                Text(l.label, Modifier.weight(1f), style = MaterialTheme.typography.labelLarge, maxLines = 1)
                if (on) Icon(Icons.Filled.Check, null, Modifier.size(16.dp), tint = p.accent)
            }
        }
    }
    Column { Text(words.colours, style = MaterialTheme.typography.titleSmall); Small(words.coloursNote) }
    FlowRow(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Row(Modifier.height(36.dp).clip(RoundedCornerShape(18.dp)).border(1.dp, p.line, RoundedCornerShape(18.dp)).padding(2.dp)) {
            for ((name, d) in listOf(words.dark to true, words.light to false)) {
                val fill by animateColorAsState(if (dark == d) p.accent else p.accent.copy(alpha = 0f), label = "tone")
                // the twin of the colour you wear comes along; choosing for yourself stops following the phone
                Box(Modifier.fillMaxHeight().clip(RoundedCornerShape(16.dp)).background(fill).clickable { picked = d; choosePalette(wornPalette(palettes, worn.id, true, d).id); chooseFollow(false) }.padding(horizontal = 14.dp), contentAlignment = Alignment.Center) { Text(name, color = if (dark == d) p.accentInk else p.muted, style = MaterialTheme.typography.labelMedium) }
            }
        }
        val follows = follow
        Box(Modifier.height(36.dp).clip(RoundedCornerShape(8.dp)).background(if (follows) p.accent else p.raised.copy(alpha = 0.4f)).border(1.dp, if (follows) p.accent else p.line, RoundedCornerShape(8.dp)).clickable { if (follows) { picked = dark; choosePalette(worn.id) }; chooseFollow(!follows) }.padding(horizontal = 12.dp), contentAlignment = Alignment.Center) { Text(words.follow, color = if (follows) p.accentInk else p.fg, style = MaterialTheme.typography.labelMedium) }
    }
    FlowRow(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        for (q in palettes.filter { it.dark == dark }) {
            val on = worn.id == q.id
            // half its background, half its accent
            Canvas(Modifier.size(42.dp).clip(RoundedCornerShape(21.dp)).selectable(on, role = Role.RadioButton) { choosePalette(q.id) }.semantics { contentDescription = q.label }) {
                val r = size.minDimension / 2
                if (on) drawCircle(p.accent, r)
                if (on) drawCircle(p.bg, r - 2.dp.toPx())
                val inner = r - 4.dp.toPx()
                drawCircle(if (on) p.fg else p.line, inner + 1.5.dp.toPx())
                drawCircle(q.bg, inner)
                drawArc(q.accent, -90f, 180f, true, Offset(center.x - inner, center.y - inner), Size(inner * 2, inner * 2))
            }
        }
    }
}

/** A small picture of the app in the look being worn: the engine's preview. */
@Composable
fun Preview(words: PreviewWords, name: String) {
    val p = LocalPalette.current
    val l = LocalLook.current
    fun r(d: Dp) = RoundedCornerShape(d * 0.6f)
    val tiny = MaterialTheme.typography.labelSmall
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).border(1.dp, p.line, RoundedCornerShape(12.dp)).wash(whole = false).padding(10.dp).clearAndSetSemantics { contentDescription = name }, verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Row(Modifier.fillMaxWidth().clip(r(l.bar)).background(l.barFill(p)).padding(6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            Box(Modifier.weight(1f).clip(r(minOf(l.control, 22.dp))).background(p.fg.copy(alpha = 0.08f)).padding(horizontal = 8.dp, vertical = 5.dp)) { Text(words.search, style = tiny, color = p.muted) }
            Box(Modifier.clip(r(minOf(l.control, 22.dp))).background(l.strong(p)).padding(horizontal = 9.dp, vertical = 5.dp)) { Text(words.add, style = tiny, color = l.strongInk(p)) }
        }
        Text(words.title, style = MaterialTheme.typography.headlineSmall)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(l.gap * 0.6f)) {
                for ((t, m) in words.rows) Row(Modifier.fillMaxWidth().card(r(l.card)).padding(8.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(7.dp)) {
                    Box(Modifier.size(12.dp).border(1.5.dp, p.muted, r(l.tick))); Text(t, Modifier.weight(1f), style = MaterialTheme.typography.labelMedium); Text(m, style = tiny, color = p.accent)
                }
            }
            Column(Modifier.width(96.dp).clip(r(l.menu)).background(l.menuFill(p)).border(1.dp, l.menuLine(p) ?: p.line, r(l.menu)).padding(4.dp)) { for ((i, t) in words.menu.withIndex()) Box(Modifier.fillMaxWidth().clip(r(l.menu)).background(if (i == 0) p.accent.copy(alpha = 0.22f) else Color.Transparent).padding(horizontal = 8.dp, vertical = 5.dp)) { Text(t, style = tiny) } }
        }
    }
}
