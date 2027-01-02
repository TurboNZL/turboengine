// Liquid Glass, drawn by Backdrop (github.com/Kyant0/AndroidLiquidGlass): what is behind a bar is blurred, made vivid and bent at the bar's edge like a lens,
// with a lit rim and a soft shadow. As Apple describes it, only what floats over the content is glass (bars, menus, sheets); the content itself stays quiet.
package turbonzl.kit

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.RectangleShape
import com.kyant.backdrop.effects.runtimeShaderEffect
import com.kyant.backdrop.highlight.Highlight
import android.os.Build
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.GraphicsLayerScope
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.kyant.backdrop.backdrops.LayerBackdrop
import com.kyant.backdrop.drawBackdrop
import com.kyant.backdrop.effects.blur
import com.kyant.backdrop.effects.lens
import com.kyant.backdrop.effects.vibrancy
import com.kyant.backdrop.isRenderEffectSupported

/**
 * How many panes may be glass yet. The effects are made the first time they are drawn, and all of them in the first picture made starting the app slow: the
 * list comes first, then one pane after another over the next frames. Once made they stay, so this happens once each time the app starts.
 */
object GlassStage {
    var panes by mutableIntStateOf(0)
    suspend fun open() { while (panes < 4) { repeat(2) { withFrameNanos { } }; panes++ } }
}

/** The tint in the glass; nearly solid where the phone cannot blur (before Android 12), so that text stays readable. */
fun glassFill(p: Palette): Color = p.surface.copy(alpha = if (isRenderEffectSupported()) 0.40f else 0.92f)

/** A pane of glass over what [behind] recorded. `scale` moves the pane itself (a menu growing); the picture behind it stays where it is. */
@Composable
fun Modifier.glass(behind: LayerBackdrop, radius: Dp = 28.dp, thick: Boolean = false, pane: Int = 1, scale: (GraphicsLayerScope.() -> Unit)? = null): Modifier {
    val p = LocalPalette.current
    // what is read on it (a sheet, a question) is made as the dialog in Backdrop's catalog; without a lens to calm what is behind, thicker
    val lens = Build.VERSION.SDK_INT >= 33
    val fill = glassFill(p).let { if (thick && it.alpha < 0.6f) it.copy(alpha = if (lens) thin(p) else 0.60f) else it }
    val shape = RoundedCornerShape(radius)
    if (GlassStage.panes < pane) return clip(shape).background(LocalPalette.current.surface.copy(alpha = 0.92f))
    return drawBackdrop(
        behind, shape = { shape }, layerBlock = scale, onDrawSurface = { drawRect(fill) }, highlight = { if (thick) Highlight.Plain else Highlight.Default },
        effects = {
            vibrancy(); blur((if (!thick || p.dark) 8.dp else 16.dp).toPx())
            if (thick && lens) runtimeShaderEffect("Calm", QUIET, "content") { setFloatUniform("dark", if (p.dark) 1f else 0f) }
            if (thick) lens(minOf(24.dp.toPx(), size.minDimension / 2), 48.dp.toPx(), depthEffect = true) else lens(minOf(24.dp.toPx(), size.minDimension / 2), minOf(32.dp.toPx(), size.minDimension / 2))
        },
    ).clip(shape)
}

private const val QUIET = """
uniform shader content;
uniform float dark;
$CALM
half4 main(float2 p) { half4 c = content.eval(p); return half4(half3(calm(float3(c.rgb), dark, 0.30)), c.a); }"""

/** How much surface there is in glass that is read. */
internal fun thin(p: Palette) = if (p.dark) 0.40f else 0.60f

/**
 * The soft edge at the top of a scrolled page: what goes under it is blurred and sinks into the ground behind. [amount]: how much of it is there, read while drawing.
 */
@Composable
fun PageEdge(behind: LayerBackdrop, high: Dp, amount: () -> Float, modifier: Modifier = Modifier) {
    val p = LocalPalette.current
    Box(modifier.fillMaxWidth().height(high)
        .graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen; alpha = amount() }
        .drawWithContent { drawContent(); drawRect(Brush.verticalGradient(0.5f to Color.Black, 1f to Color.Transparent), blendMode = BlendMode.DstIn) }
        .drawBackdrop(behind, shape = { RectangleShape }, highlight = { null }, shadow = { null }, onDrawSurface = { drawRect(p.bg.copy(alpha = 0.6f)) }, effects = { blur(16.dp.toPx()) }))
}

/** The thin lit edge of a card. */
fun Modifier.rim(dark: Boolean, shape: Shape): Modifier = border(1.dp, Brush.verticalGradient(listOf(Color.White.copy(alpha = if (dark) 0.22f else 0.9f), Color.White.copy(alpha = if (dark) 0.04f else 0.3f))), shape)

/** A floating bar: glass in Liquid Glass, else the style's own fill. */
@Composable
fun Modifier.bar(behind: LayerBackdrop, shape: RoundedCornerShape? = null, pane: Int = 1): Modifier {
    val p = LocalPalette.current
    val l = LocalLook.current
    if (l.glass) return glass(behind, l.bar, pane = pane)
    val s = shape ?: RoundedCornerShape(l.bar)
    return clip(s).background(l.barFill(p)).then(if (l.id == "wired") Modifier.border(1.dp, p.line, s) else Modifier)
}

/** Gives a little under the finger and springs back. In Liquid Glass nothing changes size under a press. */
@Composable
fun Modifier.squeeze(source: MutableInteractionSource, to: Float = 0.96f): Modifier {
    if (LocalLook.current.glass) return this
    val pressed by source.collectIsPressedAsState()
    val s by animateFloatAsState(if (pressed) to else 1f, spring(dampingRatio = 0.55f, stiffness = 600f), label = "squeeze")
    return graphicsLayer { scaleX = s; scaleY = s }
}
