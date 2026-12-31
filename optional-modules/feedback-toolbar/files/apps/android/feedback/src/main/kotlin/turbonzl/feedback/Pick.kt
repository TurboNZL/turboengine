package turbonzl.feedback

import android.view.View
import android.view.ViewGroup
import androidx.compose.ui.node.RootForTest
import androidx.compose.ui.semantics.SemanticsNode
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.getOrNull
import kotlin.math.roundToInt

/** A part of the screen: its edges in pixels and what it says. */
internal data class Part(val left: Float, val top: Float, val right: Float, val bottom: Float, val says: String)

/**
 * What is at [x], [y], the smallest first, read from what Compose tells screen readers: text, buttons, rows and described pictures, without the app naming
 * anything. What is being typed into a field is never read.
 */
internal fun partsAt(window: View, x: Float, y: Float, density: Float): List<Part> {
    fun roots(v: View): List<RootForTest> = (v as? RootForTest)?.let { listOf(it) } ?: (v as? ViewGroup)?.let { g -> (0 until g.childCount).flatMap { roots(g.getChildAt(it)) } }.orEmpty()
    fun all(n: SemanticsNode): List<SemanticsNode> = listOf(n) + n.children.flatMap { all(it) }
    val screen = window.width.toFloat() * window.height
    return roots(window).flatMap { all(it.semanticsOwner.unmergedRootSemanticsNode) }.filter { n ->
        val r = n.boundsInRoot
        // an empty line of text is there for the layout only, nothing anyone can see
        val blank = n.children.isEmpty() && n.config.getOrNull(SemanticsProperties.Text)?.all { it.text.isBlank() } == true
        !blank && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && r.width * r.height > 0 && r.width * r.height < screen * 0.9f
    }.sortedBy { it.boundsInRoot.width * it.boundsInRoot.height }.distinctBy { it.boundsInRoot }.map { n ->
        val r = n.boundsInRoot
        val words = all(n).flatMap { c -> c.config.getOrNull(SemanticsProperties.Text).orEmpty().map { it.text } + c.config.getOrNull(SemanticsProperties.ContentDescription).orEmpty() }
            .map { it.trim() }.filter { it.isNotEmpty() }.distinct().joinToString(" · ").take(60)
        Part(r.left, r.top, r.right, r.bottom, "${if (words.isEmpty()) "no words" else "“$words”"}, ${(r.width / density).roundToInt()}x${(r.height / density).roundToInt()}")
    }
}
