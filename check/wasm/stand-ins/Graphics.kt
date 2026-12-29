// android.graphics over Skia, which draws both there and here; AGSL, Android's shader language, is Skia's own.
package android.graphics

import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asSkiaBitmap
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import org.jetbrains.skia.FilterTileMode
import org.jetbrains.skia.Image
import org.jetbrains.skia.RuntimeEffect
import org.jetbrains.skia.RuntimeShaderBuilder
import org.jetbrains.skia.SamplingMode

class Bitmap(val image: ImageBitmap) {
    enum class Config { ARGB_8888 }
    val width get() = image.width
    val height get() = image.height
    companion object {
        fun createBitmap(w: Int, h: Int, config: Config) = Bitmap(ImageBitmap(w, h))
        fun createScaledBitmap(from: Bitmap, w: Int, h: Int, filter: Boolean): Bitmap {
            val to = ImageBitmap(w, h)
            androidx.compose.ui.graphics.drawscope.CanvasDrawScope().draw(androidx.compose.ui.unit.Density(1f), androidx.compose.ui.unit.LayoutDirection.Ltr, androidx.compose.ui.graphics.Canvas(to), Size(w.toFloat(), h.toFloat())) {
                drawImage(from.image, dstSize = androidx.compose.ui.unit.IntSize(w, h), filterQuality = androidx.compose.ui.graphics.FilterQuality.Low)
            }
            return Bitmap(to)
        }
    }
}
class Shader { enum class TileMode { CLAMP } }
class BitmapShader(bitmap: Bitmap, x: Shader.TileMode, y: Shader.TileMode) {
    var filterMode = 0
    val skia = Image.makeFromBitmap(bitmap.image.asSkiaBitmap()).makeShader(FilterTileMode.CLAMP, FilterTileMode.CLAMP, SamplingMode.LINEAR, null)
    companion object { const val FILTER_MODE_LINEAR = 2 }
}
class RuntimeShader(source: String) {
    private val builder = RuntimeShaderBuilder(RuntimeEffect.makeForShader(source))
    fun setInputShader(name: String, shader: BitmapShader) = builder.child(name, shader.skia)
    fun setFloatUniform(name: String, a: Float) = builder.uniform(name, a)
    fun setFloatUniform(name: String, a: Float, b: Float) = builder.uniform(name, a, b)
    fun setFloatUniform(name: String, a: FloatArray) = builder.uniform(name, a)
    fun setColorUniform(name: String, argb: Int) = builder.uniform(name, (argb ushr 16 and 255) / 255f, (argb ushr 8 and 255) / 255f, (argb and 255) / 255f, (argb ushr 24) / 255f)
    fun make() = builder.makeShader()
}
object Color {
    fun parseColor(s: String): Int { val h = s.removePrefix("#"); val v = h.toLong(16); return (if (h.length == 6) v or 0xFF000000 else v).toInt() }
}
