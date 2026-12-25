// The tonal families the engine works out for its Expressive style (themes/expressive/style.css: oklch from the accent), so every palette gets them.
package turbonzl.kit

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.colorspace.ColorSpaces
import kotlin.math.PI
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.sin

/** pc: primary container, sc: secondary container, tc: tertiary container, s0..s3: surfaces, low to high */
class Ex(accent: Color, dark: Boolean) {
    private val h = accent.convert(ColorSpaces.Oklab).let { atan2(it.blue, it.green) }
    private fun c(l: Float, chroma: Float, turn: Float = 0f): Color { val a = h + turn * PI.toFloat() / 180f; return Color(l, chroma * cos(a), chroma * sin(a), 1f, ColorSpaces.Oklab).convert(ColorSpaces.Srgb) }
    val pc = if (dark) c(0.40f, 0.10f) else c(0.90f, 0.06f)
    val onPc = if (dark) c(0.93f, 0.05f) else c(0.26f, 0.10f)
    val sc = if (dark) c(0.38f, 0.035f, -25f) else c(0.91f, 0.025f, -25f)
    val onSc = if (dark) c(0.93f, 0.05f, -25f) else c(0.28f, 0.08f, -25f)
    val tc = if (dark) c(0.39f, 0.04f, 30f) else c(0.92f, 0.03f, 30f)
    val onTc = if (dark) c(0.94f, 0.05f, 30f) else c(0.28f, 0.08f, 30f)
    val s0 = if (dark) c(0.18f, 0.008f) else c(0.975f, 0.004f)
    val s1 = if (dark) c(0.225f, 0.011f) else c(0.95f, 0.007f)
    val s2 = if (dark) c(0.27f, 0.014f) else c(0.925f, 0.011f)
    val s3 = if (dark) c(0.32f, 0.018f) else c(0.90f, 0.015f)
}
