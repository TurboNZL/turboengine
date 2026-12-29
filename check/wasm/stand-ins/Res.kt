package androidx.compose.ui.res

import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.addPathNodes
import androidx.compose.ui.graphics.vector.rememberVectorPainter
import androidx.compose.ui.unit.dp

@Composable
fun painterResource(id: Int): Painter = rememberVectorPainter(remember(id) {
    ImageVector.Builder("$id", 24.dp, 24.dp, 24f, 24f).apply {
        for (l in turbonzl.kit.drawing(id)) addPath(addPathNodes(l.path), fill = if (l.filled) SolidColor(Color.Black) else null, stroke = if (l.width > 0f) SolidColor(Color.Black) else null, strokeLineWidth = l.width, strokeLineCap = StrokeCap.Round, strokeLineJoin = StrokeJoin.Round)
    }.build()
})
