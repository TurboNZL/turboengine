// The gooey popup of the web's Liquid Glass (liquidglass.onemorethink.dev; its GOOEY values and geometry, MIT, by bilalgursen: see liquid/LICENSE-liquid-glass):
// a menu swells out of what opened it as one body of glass, holds on by a neck that thins and snaps, and goes back the same way. Here the glass is Backdrop's.
package turbonzl.kit

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Path
import com.kyant.backdrop.BackdropEffectScope
import com.kyant.backdrop.effects.runtimeShaderEffect
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.exp
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sqrt

private fun mix(a: Float, b: Float, t: Float) = a + (b - a) * t
private fun smooth(a: Float, b: Float, v: Float): Float { val t = ((v - a) / (b - a)).coerceIn(0f, 1f); return t * t * (3 - 2 * t) }

/** A spring that does not swing past its end. */
private class Pull { var x = 0f; var v = 0f
    fun step(to: Float, speed: Float, dt: Float) { val d = x - to; val b = v + speed * d; val e = exp(-speed * dt); x = to + (d + b * dt) * e; v = (v - speed * b * dt) * e }
}

/** A rounded box by its middle and half its size. */
private class Blob { var cx = 0f; var cy = 0f; var hx = 0f; var hy = 0f; var r = 0f
    fun far(x: Float, y: Float): Float { val qx = abs(x - cx) - hx + r; val qy = abs(y - cy) - hy + r; return hypot(max(qx, 0f), max(qy, 0f)) + min(max(qx, qy), 0f) - r }
}

/** The kit's motions at this pace: on a phone a menu is opened many times a day. */
private const val PACE = 1.55f
private const val ROWS_AT = 0.62f
private const val ROW_GAP = 0.035f
private const val ROW_FADE = 0.2f

/** `from`: what was pressed, `panel`: where the menu ends up, `corner`: its corners, all px in the window; `d`: px in a dp. `stays`: what was pressed is glass of its own and stays; else the drop is only there while the menu is. */
class Goo(private val from: Rect, var panel: Rect, private val corner: Float, private val d: Float, private val stays: Boolean, private val lasts: Boolean) {
    private val open = Pull()
    private val bridge = Pull()
    private var snapped = false
    private val body = Blob()
    private val menu = Blob()
    private var soft = 0f; private var neckAt = 0f; private var neckWide = 1f
    private var joined = false
    /** the opening as it was drawn: closing plays it backwards */
    private val played = ArrayList<FloatArray>()
    private var clock = 0f

    val path = Path()
    /** goes up with every new picture; what draws the glass reads it */
    var frame by mutableIntStateOf(0); private set
    private var rows by mutableFloatStateOf(0f)
    private var out by mutableFloatStateOf(1f)
    /** how far row `i` has come in */
    fun row(i: Int) = ((rows - i * ROW_GAP) / ROW_FADE).coerceIn(0f, 1f) * out
    /** everything the glass can cover on its way */
    val room: Rect get() { val m = 60 * d; return Rect(min(from.left, panel.left) - m, min(from.top, panel.top) - m, max(from.right, panel.right) + m, max(from.bottom, panel.bottom) + m) }

    private suspend fun frames(each: (Float) -> Boolean) { var last = withFrameNanos { it }; while (true) { val now = withFrameNanos { it }; val dt = min((now - last) / 1e9f, 1 / 30f) * PACE; last = now; if (!each(dt)) return } }

    suspend fun open() {
        played.clear(); clock = 0f; out = 1f; rows = 0f; snapped = false
        frames { dt ->
            // in small steps, so that the neck is as strong on a phone that draws few pictures as on one that draws many
            val held = open.x < 0.1f
            val steps = max(1, kotlin.math.ceil(dt / 0.006f).toInt())
            repeat(steps) {
                open.step(1f, 11f, dt / steps)
                val holds = open.x < 0.1f
                bridge.step(if (holds) 1f else 0f, if (holds) 28f else if (snapped) 16f else 5.6f, dt / steps)
            }
            clock += dt
            if (open.x < 0.985f || bridge.x > 0.02f) played += floatArrayOf(clock, open.x, bridge.x)
            if (open.x > ROWS_AT) rows += dt / PACE * 1.2f
            val was = joined
            shape()
            if (was && !joined && !held) snapped = true
            rows < 1.2f || open.x < 0.9995f || bridge.x > 0.002f
        }
        settle()
    }
    /** the menu's place changed under it (the keyboard) */
    fun settle() { if (open.x > 0.9f) { open.x = 1f; open.v = 0f; bridge.x = 0f; shape() } }

    suspend fun close() {
        var i = played.lastIndex
        if (i < 0) return
        clock = played[i][0]
        frames { dt ->
            out = (out - dt / 0.09f).coerceAtLeast(0f)
            clock -= dt * 26f / 11f
            while (i > 0 && played[i][0] > clock) i--
            open.x = played[i][1]; bridge.x = played[i][2]
            shape()
            i > 0
        }
    }

    /** where the two bodies are now, and the outline round both */
    private fun shape() {
        val t = open.x.coerceIn(0f, 1f); val b = bridge.x.coerceIn(0f, 1.1f)
        val way = if (panel.center.y < from.center.y) -1f else 1f
        val hold = b * smooth(0f, 0.6f, t)
        // a drop that was not there before swells under the finger; without a button it is drawn into the menu again
        val there = (if (stays) 1f else smooth(0f, 0.08f, t)) * if (lasts) 1f else 1f - smooth(0.55f, 0.97f, t)
        body.cx = from.center.x; body.cy = from.center.y + way * 6 * d * hold
        body.hx = max((from.width / 2 - 1.5f * d * hold) * there, 0f); body.hy = max((from.height / 2 + d * hold) * there, 0f); body.r = min(body.hx, body.hy)
        val edge = if (way < 0) from.top else from.bottom
        val near0 = if (way < 0) panel.bottom else panel.top
        val far0 = if (way < 0) panel.top else panel.bottom
        // the near edge crosses the gap first and leans back while the neck holds
        val near = mix(edge - way * 6 * d, near0 - way * 11 * d * b, smooth(0f, 0.3f, t))
        val far = mix(edge - way * d, far0, t)
        menu.cx = mix(body.cx, panel.center.x, t); menu.cy = (near + far) / 2
        menu.hx = mix(from.width * 0.3f, panel.width / 2, t); menu.hy = max(abs(far - near) / 2, 0.5f)
        menu.r = min(mix(corner, corner * 1.8f, b), min(menu.hx, menu.hy))
        val small = 1f - smooth(2f, 2.4f, from.width / from.height)
        soft = mix(50f, 26f, small) * d * b * smooth(0f, 90 * d, way * (far - edge))
        neckAt = body.cx
        neckWide = max(from.width * mix(0.2f, 0.6f, min(b, 1f)), small * from.height * mix(0.6f, 1.2f, min(b, 1f)))
        joined = soft > 2 * max(way * (near - (body.cy + way * body.hy)), 0f)
        outline()
        frame++
    }

    private fun softAt(x: Float): Float { val n = (x - neckAt) / neckWide; return max(soft * exp(0.2f - sqrt(n * n + 0.04f)), 0.001f) }
    private fun far(x: Float, y: Float): Float { val a = body.far(x, y); val b = menu.far(x, y); val k = softAt(x); val h = max(k - abs(a - b), 0f) / k; return min(a, b) - h * h * k / 4 }

    private val ys = FloatArray(400); private var many = 0
    private val left = FloatArray(400); private val right = FloatArray(400)
    private fun ends(b: Blob) { if (b.hy <= 0.5f) return; for (i in 0..12) { val s = b.r * (1 - cos(i * PI.toFloat() / 24)) + 0.02f; ys[many++] = b.cy - b.hy + s; ys[many++] = b.cy + b.hy - s } }
    /** Walks down the shape line by line: on each it is one stretch, whose two ends are looked for. Two loops once the neck has gone. */
    private fun outline() {
        path.rewind()
        if (soft < 0.5f) {
            for (b in arrayOf(body, menu)) if ((b === body || open.x > 0.02f) && b.hx > 0.5f && b.hy > 0.5f) path.addRoundRect(androidx.compose.ui.geometry.RoundRect(b.cx - b.hx, b.cy - b.hy, b.cx + b.hx, b.cy + b.hy, b.r, b.r))
            return
        }
        many = 0
        ends(body); ends(menu)
        val from = min(body.cy - body.hy, menu.cy - menu.hy) - soft / 2
        val to = max(body.cy + body.hy, menu.cy + menu.hy) + soft / 2
        val step = max((to - from) / 300, 1.5f * d)
        var y = from
        while (y < to && many < 398) { ys[many++] = y; y += step }
        java.util.Arrays.sort(ys, 0, many)
        val lo = min(body.cx - body.hx, menu.cx - menu.hx) - soft; val hi = max(body.cx + body.hx, menu.cx + menu.hx) + soft
        var start = 0
        fun close(end: Int) {
            if (end - start < 2) return
            path.moveTo(left[start], ys[start])
            for (i in start until end) path.lineTo(right[i], ys[i])
            for (i in end - 1 downTo start) path.lineTo(left[i], ys[i])
            path.close()
        }
        val inner = body.cx.coerceIn(menu.cx - max(menu.hx - menu.r, 0f), menu.cx + max(menu.hx - menu.r, 0f))
        for (i in 0 until many) {
            var l = Float.NaN; var r = Float.NaN
            for (seed in floatArrayOf(body.cx, inner, menu.cx)) if (far(seed, ys[i]) < 0f) { l = if (l.isNaN()) seed else min(l, seed); r = if (r.isNaN()) seed else max(r, seed) }
            if (l.isNaN()) { close(i); start = i + 1; continue }
            left[i] = side(lo, l, ys[i]); right[i] = side(hi, r, ys[i])
        }
        close(many)
    }
    private fun side(outside: Float, inside: Float, y: Float): Float { var o = outside; var i = inside; repeat(11) { val m = (o + i) / 2; if (far(m, y) < 0f) i = m else o = m }; return i }

    init { shape() } // there from its first picture: the button hides its own glass at once

    /** Bends what is behind at the edge of the whole shape, the neck too (Android 13 and later). `at`: where the picture starts in the window. */
    fun BackdropEffectScope.bend(at: Offset, high: Float, amount: Float) {
        val pad = padding
        runtimeShaderEffect("Goo", BEND, "content") {
            setFloatUniform("origin", at.x - pad, at.y - pad)
            setFloatUniform("body", body.cx, body.cy, body.hx, body.hy)
            setFloatUniform("menu", menu.cx, menu.cy, menu.hx, menu.hy)
            setFloatUniform("radii", body.r, menu.r)
            setFloatUniform("neck", soft, neckAt, neckWide)
            setFloatUniform("rim", high, amount)
        }
    }
}

private const val BEND = """
uniform shader content;
uniform float2 origin;
uniform float4 body;
uniform float4 menu;
uniform float2 radii;
uniform float3 neck;
uniform float2 rim;

float box(float2 p, float2 h, float r) {
    float2 q = abs(p) - h + float2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float shape(float2 p) {
    float a = box(p - body.xy, body.zw, radii.x);
    float b = box(p - menu.xy, menu.zw, radii.y);
    float n = (p.x - neck.y) / neck.z;
    float k = max(neck.x * exp(0.2 - sqrt(n * n + 0.04)), 0.001);
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
}
half4 main(float2 coord) {
    float2 p = coord + origin;
    float s = shape(p);
    if (s >= 0.0 || -s >= rim.x) return content.eval(coord);
    float2 g = float2(shape(p + float2(1.0, 0.0)) - shape(p - float2(1.0, 0.0)), shape(p + float2(0.0, 1.0)) - shape(p - float2(0.0, 1.0)));
    float l = length(g);
    if (l < 0.0001) return content.eval(coord);
    float t = 1.0 + s / rim.x;
    float d = (1.0 - sqrt(max(1.0 - t * t, 0.0))) * rim.y;
    return content.eval(coord - d * g / l);
}"""
