// From the catalog app of Backdrop (github.com/Kyant0/AndroidLiquidGlass, Apache License 2.0, see LICENSE here); changed to take the kit's colours.
package turbonzl.kit.liquid

import turbonzl.kit.LocalOneColour
import turbonzl.kit.LocalPalette
import turbonzl.kit.glassFill
import android.os.Build
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.EaseOut
import androidx.compose.animation.core.spring
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.util.fastCoerceIn
import androidx.compose.ui.util.fastRoundToInt
import androidx.compose.ui.util.lerp
import com.kyant.backdrop.Backdrop
import com.kyant.backdrop.BackdropEffectScope
import com.kyant.backdrop.backdrops.layerBackdrop
import com.kyant.backdrop.backdrops.rememberCombinedBackdrop
import com.kyant.backdrop.backdrops.rememberLayerBackdrop
import com.kyant.backdrop.drawBackdrop
import com.kyant.backdrop.effects.blur
import com.kyant.backdrop.effects.lens
import com.kyant.backdrop.effects.runtimeShaderEffect
import com.kyant.backdrop.effects.vibrancy
import com.kyant.backdrop.highlight.Highlight
import com.kyant.backdrop.shadow.InnerShadow
import com.kyant.backdrop.shadow.Shadow
import com.kyant.shapes.Capsule
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.drop
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.sign

@Composable
fun LiquidBottomTabs(
    selectedTabIndex: () -> Int,
    onTabSelected: (index: Int) -> Unit,
    backdrop: Backdrop,
    tabsCount: Int,
    modifier: Modifier = Modifier,
    onTabAgain: (index: Int) -> Unit = {}, // changed here: a press on the page that is open
    content: @Composable RowScope.() -> Unit
) {
    val isLightTheme = !LocalPalette.current.dark
    val accentColor = LocalPalette.current.accent
    val containerColor = glassFill(LocalPalette.current)

    val tabsBackdrop = rememberLayerBackdrop()

    BoxWithConstraints(
        modifier,
        contentAlignment = Alignment.CenterStart
    ) {
        val density = LocalDensity.current
        val tabWidth = with(density) {
            (constraints.maxWidth.toFloat() - 8f.dp.toPx()) / tabsCount
        }

        val offsetAnimation = remember { Animatable(0f) }
        val panelOffset by remember(density) {
            derivedStateOf {
                val fraction = (offsetAnimation.value / constraints.maxWidth).fastCoerceIn(-1f, 1f)
                with(density) {
                    4f.dp.toPx() * fraction.sign * EaseOut.transform(abs(fraction))
                }
            }
        }

        val isLtr = LocalLayoutDirection.current == LayoutDirection.Ltr
        val animationScope = rememberCoroutineScope()
        var currentIndex by remember(selectedTabIndex) {
            mutableIntStateOf(selectedTabIndex())
        }
        // changed here: the whole bar takes the finger, not only the lens. Down on another tab, the lens springs to the finger and follows it; down on the lens, it is
        // held where it was taken. `finger`: where along the tabs, `held`: how far the middle of the lens is from it, `wanted`: where the lens is going.
        val haptic = LocalHapticFeedback.current
        val track = remember { object { var finger = 0f; var held = 0f; var wanted = selectedTabIndex().toFloat(); var gone = 0f } }
        val touch = LocalViewConfiguration.current
        fun aim(): Float {
            val to = (track.finger + track.held).fastCoerceIn(0f, (tabsCount - 1).toFloat())
            if (to.fastRoundToInt() != track.wanted.fastRoundToInt()) haptic.performHapticFeedback(HapticFeedbackType.SegmentTick)
            track.wanted = to
            return to
        }
        val dampedDragAnimation = remember(animationScope, tabWidth) {
            DampedDragAnimation(
                animationScope = animationScope,
                initialValue = currentIndex.toFloat(),
                valueRange = 0f..(tabsCount - 1).toFloat(),
                visibilityThreshold = 0.001f,
                initialScale = 1f,
                pressedScale = 78f / 56f,
                onDragStarted = { at ->
                    val x = (at.x - with(density) { 4f.dp.toPx() }) / tabWidth
                    track.finger = (if (isLtr) x else tabsCount - x) - 0.5f
                    track.held = (value - track.finger).let { if (abs(it) <= 0.5f) it else 0f }
                    track.wanted = value
                    track.gone = 0f
                    updateValue(aim())
                },
                // a short press on the page that is open already: the index stays as it is, so nothing below would tell of it
                onLetGo = { heldFor ->
                    val at = track.wanted.fastRoundToInt()
                    if (at == selectedTabIndex() && at == currentIndex && track.gone < touch.touchSlop && heldFor < touch.longPressTimeoutMillis) onTabAgain(at)
                },
                onDragStopped = {
                    val targetIndex = track.wanted.fastRoundToInt().fastCoerceIn(0, tabsCount - 1)
                    currentIndex = targetIndex
                    animateToValue(targetIndex.toFloat())
                    animationScope.launch {
                        offsetAnimation.animateTo(
                            0f,
                            spring(1f, 300f, 0.5f)
                        )
                    }
                },
                onDrag = { _, dragAmount ->
                    track.gone += dragAmount.getDistance()
                    if (dragAmount.x != 0f) {
                        track.finger += dragAmount.x / tabWidth * if (isLtr) 1f else -1f
                        updateValue(aim())
                    }
                    animationScope.launch {
                        offsetAnimation.snapTo(offsetAnimation.value + dragAmount.x)
                    }
                }
            )
        }
        LaunchedEffect(selectedTabIndex) {
            snapshotFlow { selectedTabIndex() }
                .collectLatest { index ->
                    currentIndex = index
                }
        }
        LaunchedEffect(dampedDragAnimation) {
            snapshotFlow { currentIndex }
                .drop(1)
                .collectLatest { index ->
                    dampedDragAnimation.animateToValue(index.toFloat())
                    onTabSelected(index)
                }
        }

        val interactiveHighlight = remember(dampedDragAnimation) {
            InteractiveHighlight(
                animationScope = animationScope,
                position = { size, offset ->
                    Offset(
                        if (isLtr) (dampedDragAnimation.value + 0.5f) * tabWidth + panelOffset
                        else size.width - (dampedDragAnimation.value + 0.5f) * tabWidth + panelOffset,
                        size.height / 2f
                    )
                }
            )
        }

        Row(
            Modifier
                .graphicsLayer {
                    translationX = panelOffset
                }
                .drawBackdrop(
                    backdrop = backdrop,
                    shape = { Capsule() },
                    effects = {
                        vibrancy()
                        blur(8f.dp.toPx())
                        lens(24f.dp.toPx(), 24f.dp.toPx())
                    },
                    layerBlock = {
                        val progress = dampedDragAnimation.pressProgress
                        val scale = lerp(1f, 1f + 16f.dp.toPx() / size.width, progress)
                        scaleX = scale
                        scaleY = scale
                    },
                    onDrawSurface = { drawRect(containerColor) }
                )
                .then(interactiveHighlight.modifier)
                .height(64f.dp)
                .fillMaxWidth()
                .padding(4f.dp),
            verticalAlignment = Alignment.CenterVertically,
            content = content
        )

        CompositionLocalProvider(
            LocalLiquidBottomTabScale provides {
                lerp(1f, 1.2f, dampedDragAnimation.pressProgress)
            }
        ) {
            Row(
                Modifier
                    .clearAndSetSemantics {}
                    .alpha(0f)
                    .layerBackdrop(tabsBackdrop)
                    .graphicsLayer {
                        translationX = panelOffset
                    }
                    .drawBackdrop(
                        backdrop = backdrop,
                        shape = { Capsule() },
                        effects = {
                            val progress = dampedDragAnimation.pressProgress
                            vibrancy()
                            blur(8f.dp.toPx())
                            lens(
                                24f.dp.toPx() * progress,
                                24f.dp.toPx() * progress
                            )
                        },
                        highlight = {
                            val progress = dampedDragAnimation.pressProgress
                            Highlight.Default.copy(alpha = progress)
                        },
                        onDrawSurface = { drawRect(containerColor) }
                    )
                    .then(interactiveHighlight.modifier)
                    .height(56f.dp)
                    .fillMaxWidth()
                    .padding(horizontal = 4f.dp)
                    .graphicsLayer(colorFilter = ColorFilter.tint(accentColor)),
                verticalAlignment = Alignment.CenterVertically,
                content = { val tabs = this; CompositionLocalProvider(LocalOneColour provides true) { tabs.content() } } // changed here: a badge's number has to be a hole in it
            )
        }

        Box(
            Modifier
                .padding(horizontal = 4f.dp)
                .graphicsLayer {
                    translationX =
                        if (isLtr) dampedDragAnimation.value * tabWidth + panelOffset
                        else size.width - (dampedDragAnimation.value + 1f) * tabWidth + panelOffset
                }
                .drawBackdrop(
                    backdrop = rememberCombinedBackdrop(backdrop, tabsBackdrop),
                    shape = { Capsule() },
                    effects = {
                        val progress = dampedDragAnimation.pressProgress
                        lens(
                            10f.dp.toPx() * progress,
                            14f.dp.toPx() * progress
                        )
                        fringe(10f.dp.toPx() * progress, 14f.dp.toPx() * progress) // changed here: the library's own colours part three times as far
                    },
                    highlight = {
                        val progress = dampedDragAnimation.pressProgress
                        Highlight.Default.copy(alpha = progress)
                    },
                    shadow = {
                        val progress = dampedDragAnimation.pressProgress
                        Shadow(alpha = progress)
                    },
                    innerShadow = {
                        val progress = dampedDragAnimation.pressProgress
                        InnerShadow(
                            radius = 8f.dp * progress,
                            alpha = progress
                        )
                    },
                    layerBlock = {
                        scaleX = dampedDragAnimation.scaleX
                        scaleY = dampedDragAnimation.scaleY
                        val velocity = dampedDragAnimation.velocity / 10f
                        scaleX /= 1f - (velocity * 0.75f).fastCoerceIn(-0.2f, 0.2f)
                        scaleY *= 1f - (velocity * 0.25f).fastCoerceIn(-0.2f, 0.2f)
                    },
                    onDrawSurface = {
                        val progress = dampedDragAnimation.pressProgress
                        drawRect(
                            if (isLightTheme) Color.Black.copy(0.1f)
                            else Color.White.copy(0.1f),
                            alpha = 1f - progress
                        )
                        drawRect(Color.Black.copy(alpha = 0.03f * progress))
                    }
                )
                .height(56f.dp)
                .fillMaxWidth(1f / tabsCount)
        )

        // over everything: takes every touch on the bar (the tabs underneath still answer to TalkBack)
        key(dampedDragAnimation) { Box(Modifier.matchParentSize().then(interactiveHighlight.gestureModifier).then(dampedDragAnimation.modifier)) }
    }
}

/** The colours of a capsule's rim parted a little, most at its corners; a lens of the same `high` and `amount` has already bent the picture. */
private fun BackdropEffectScope.fringe(high: Float, amount: Float) {
    if (Build.VERSION.SDK_INT < 33 || high <= 0f || amount <= 0f) return
    val pad = padding
    runtimeShaderEffect("Fringe", FRINGE, "content") {
        setFloatUniform("pad", pad)
        setFloatUniform("size", size.width, size.height)
        setFloatUniform("lens", high, 0.35f * amount)
    }
}

private const val FRINGE = """
uniform shader content;
uniform float pad;
uniform float2 size;
uniform float2 lens;
half4 main(float2 at) {
    float2 half_ = size * 0.5;
    float2 p = at - pad - half_;
    float r = min(half_.x, half_.y);
    float2 q = abs(p) - half_ + float2(r);
    float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    half4 c = content.eval(at);
    float x = 1.0 + min(sd, 0.0) / lens.x;
    if (x <= 0.0) return c;
    float2 out_ = q.x > 0.0 || q.y > 0.0 ? max(q, 0.0) : (q.x > q.y ? float2(1.0, 0.0) : float2(0.0, 1.0));
    float2 slope = sign(p) * out_ / max(length(out_), 0.0001);
    float2 part = (1.0 - sqrt(max(1.0 - x * x, 0.0))) * lens.y * (p.x * p.y) / (half_.x * half_.y) * slope;
    c.r = content.eval(at + part).r;
    c.b = content.eval(at - part).b;
    return c;
}"""
