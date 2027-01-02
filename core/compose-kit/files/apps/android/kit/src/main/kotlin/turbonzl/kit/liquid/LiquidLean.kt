// From LiquidButton in the catalog app of Backdrop (github.com/Kyant0/AndroidLiquidGlass, Apache License 2.0, see LICENSE here): its layerBlock, unchanged but for
// being a function of its own, so that every glass control of the kit moves the same way.
package turbonzl.kit.liquid

import androidx.compose.ui.graphics.GraphicsLayerScope
import androidx.compose.ui.unit.dp
import androidx.compose.ui.util.fastCoerceAtMost
import androidx.compose.ui.util.lerp
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.sin
import kotlin.math.tanh

fun InteractiveHighlight.lean(layer: GraphicsLayerScope) = with(layer) {
    val width = size.width
    val height = size.height
    if (width <= 0f || height <= 0f) return@with

    val scale = lerp(1f, 1f + 4f.dp.toPx() / size.height, pressProgress)

    val maxOffset = size.minDimension
    val initialDerivative = 0.05f
    val offset = offset
    translationX = maxOffset * tanh(initialDerivative * offset.x / maxOffset)
    translationY = maxOffset * tanh(initialDerivative * offset.y / maxOffset)

    val maxDragScale = 4f.dp.toPx() / size.height
    val offsetAngle = atan2(offset.y, offset.x)
    scaleX = scale + maxDragScale * abs(cos(offsetAngle) * offset.x / size.maxDimension) * (width / height).fastCoerceAtMost(1f)
    scaleY = scale + maxDragScale * abs(sin(offsetAngle) * offset.y / size.maxDimension) * (height / width).fastCoerceAtMost(1f)
}
