// From LiquidButton in the catalog app of Backdrop (github.com/Kyant0/AndroidLiquidGlass, Apache License 2.0, see LICENSE here): the following of the finger in its
// layerBlock, as a function of its own so that every glass control of the kit moves the same way. Changed: its growth and stretch are left out, nothing changes size.
package turbonzl.kit.liquid

import androidx.compose.ui.graphics.GraphicsLayerScope
import androidx.compose.ui.unit.dp
import kotlin.math.tanh

fun InteractiveHighlight.lean(layer: GraphicsLayerScope) = with(layer) {
    val width = size.width
    val height = size.height
    if (width <= 0f || height <= 0f) return@with

    val maxOffset = size.minDimension
    val initialDerivative = 0.05f
    val offset = offset
    translationX = maxOffset * tanh(initialDerivative * offset.x / maxOffset)
    translationY = maxOffset * tanh(initialDerivative * offset.y / maxOffset)
}
