// What a press looks like: light in the theme's own colour that starts under the finger and spreads, in place of Android's grey.
package turbonzl.kit

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.IndicationNodeFactory
import androidx.compose.foundation.interaction.FocusInteraction
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.PressInteraction
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.ContentDrawScope
import androidx.compose.ui.node.DelegatableNode
import androidx.compose.ui.node.DrawModifierNode
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

/** `flat`: the whole of it takes the colour at once (Groove and Wired have no soft light). */
data class Touch(val light: Color, val flat: Boolean) : IndicationNodeFactory {
    override fun create(interactionSource: InteractionSource): DelegatableNode = TouchNode(interactionSource, this)
}

private class TouchNode(val source: InteractionSource, val touch: Touch) : Modifier.Node(), DrawModifierNode {
    private val lit = Animatable(0f)
    private var at = Offset.Unspecified
    override fun onAttach() {
        coroutineScope.launch {
            source.interactions.collectLatest { i ->
                when (i) {
                    is PressInteraction.Press -> { at = i.pressPosition; lit.animateTo(1f, tween(160)) }
                    // a quick tap is seen too
                    is PressInteraction.Release -> { if (lit.value < 0.7f) lit.animateTo(0.7f, tween(60)); lit.animateTo(0f, tween(380)) }
                    is PressInteraction.Cancel -> lit.animateTo(0f, tween(200))
                    is FocusInteraction.Focus -> { at = Offset.Unspecified; lit.animateTo(0.4f, tween(120)) }
                    is FocusInteraction.Unfocus -> lit.animateTo(0f, tween(200))
                }
            }
        }
    }
    override fun ContentDrawScope.draw() {
        drawContent()
        val g = lit.value
        if (g <= 0f || size.minDimension <= 0f) return
        if (touch.flat) drawRect(touch.light.copy(alpha = touch.light.alpha * 0.6f * g))
        else drawRect(Brush.radialGradient(0f to touch.light.copy(alpha = touch.light.alpha * g), 0.55f to touch.light.copy(alpha = touch.light.alpha * 0.32f * g), 1f to touch.light.copy(alpha = 0f), center = if (at == Offset.Unspecified) center else at, radius = size.maxDimension * (0.25f + 0.55f * g)))
    }
}
