// The gooey popup of the web's Liquid Glass (liquidglass.onemorethink.dev; its GOOEY values and geometry, MIT, by bilalgursen: see liquid/LICENSE-liquid-glass):
// what opened a menu is the menu while it is open: its glass grows and flows into the menu's shape, leaves nothing behind, and goes back the same way. Here the glass is Backdrop's.
package turbonzl.kit

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Color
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

/** How fast it opens and closes: on a phone a menu is opened many times a day. */
private const val OPENS = 15f
private const val CLOSES = 32f
private const val ROWS_AT = 0.5f
private const val ROW_GAP = 0.03f
private const val ROW_FADE = 0.2f

/** `from`: what was pressed, `panel`: where the menu ends up, `corner`: its corners, all px in the window; `d`: px in a dp. `whole`: what was pressed is glass of its own, and that glass is what becomes the menu; else a drop swells there first.
 *  The whole picture follows from one number, how far open it is, so closing is the same way back and can begin at any moment. */
class Goo(private val from: Rect, var panel: Rect, private val corner: Float, private val d: Float, private val whole: Boolean) {
    private val open = Pull()
    /** the last of the button's glass, drawn along behind the menu and into it */
    private val tail = Blob()
    private val menu = Blob()
    private var soft = 0f; private var neckAt = 0f; private var neckWide = 1f

    val path = Path()
    /** goes up with every new picture; what draws the glass reads it */
    var frame by mutableIntStateOf(0); private set
    private var rows by mutableFloatStateOf(0f)
    private var out by mutableFloatStateOf(1f)
    /** how far row `i` has come in */
    fun row(i: Int) = ((rows - i * ROW_GAP) / ROW_FADE).coerceIn(0f, 1f) * out
    /** how much is left of what lay on the button, and how far it has moved along */
    fun face(): Float { frame; return 1f - smooth(0.12f, 0.55f, open.x) }
    fun along(): Offset { frame; return Offset(tail.cx - from.center.x, tail.cy - from.center.y) }
    /** 1 while it is on its way and as clear as the button it came from, 0 when it rests as a menu */
    fun loose(): Float { frame; return 1f - smooth(0.45f, 0.98f, open.x) }
    /** where the menu's corner is on its way to its place: the rows ride along with the glass */
    fun ride(): Offset { frame; return Offset(menu.cx - menu.hx - panel.left, menu.cy - menu.hy - panel.top) }
    /** everything the glass can cover on its way */
    val room: Rect get() { val m = 60 * d; return Rect(min(from.left, panel.left) - m, min(from.top, panel.top) - m, max(from.right, panel.right) + m, max(from.bottom, panel.bottom) + m) }

    private suspend fun frames(each: (Float) -> Boolean) { var last = withFrameNanos { it }; while (true) { val now = withFrameNanos { it }; val dt = min((now - last) / 1e9f, 1 / 15f); last = now; if (!each(dt)) return } }

    /** `still`: the phone is set to show no motion */
    suspend fun open(still: Boolean = false) {
        out = 1f; rows = 0f
        if (still) { rows = 100f; open.x = 1f; settle(); return }
        frames { dt ->
            open.step(1f, OPENS, dt)
            if (open.x > ROWS_AT) rows += dt * 1.2f
            shape()
            rows < 1.2f || open.x < 0.9995f
        }
        settle()
    }
    /** the menu's place changed under it (the keyboard) */
    fun settle() { if (open.x > 0.9f) { open.x = 1f; open.v = 0f; shape() } }

    suspend fun close(still: Boolean = false) {
        if (!still) frames { dt ->
            out = (out - dt / 0.09f).coerceAtLeast(0f)
            open.step(0f, CLOSES, dt)
            shape()
            open.x > 0.004f
        }
        out = 0f; open.x = 0f; open.v = 0f; shape()
    }

    /** where the glass is now, and its outline */
    private fun shape() {
        val t = open.x.coerceIn(0f, 1f)
        val up = panel.center.y < from.center.y
        val way = if (up) -1f else 1f
        val there = if (whole) 1f else smooth(0f, 0.08f, t)
        val fx = from.width / 2 * there; val fy = from.height / 2 * there
        // the button's own glass: its far side runs ahead, its near side lets go of the button's place a moment later
        val far = mix(from.center.y + way * fy, if (up) panel.top else panel.bottom, t)
        val near = mix(from.center.y - way * fy, if (up) panel.bottom else panel.top, smooth(0.04f, 0.62f, t))
        menu.cx = mix(from.center.x, panel.center.x, t); menu.cy = (near + far) / 2
        menu.hx = mix(fx, panel.width / 2, t); menu.hy = abs(far - near) / 2
        // plump on the way
        val swell = smooth(0f, 0.3f, t) * (1f - smooth(0.6f, 1f, t))
        menu.r = min(mix(min(fx, fy), corner, smooth(0f, 0.5f, t)) + corner * 0.8f * swell, min(menu.hx, menu.hy))
        // what trails behind narrows to a drop and is drawn in
        val gone = smooth(0.1f, 0.78f, t); val drawn = smooth(0.16f, 0.86f, t)
        val left = mix(1f, 0.6f, gone) * (1f - smooth(0.8f, 0.97f, t))
        tail.hy = fy * left; tail.hx = min(fx, mix(fx, fy * 1.5f, smooth(0.04f, 0.5f, t))) * left; tail.r = min(tail.hx, tail.hy)
        val inside = (if (up) panel.bottom else panel.top) + way * (fy + 4 * d)
        tail.cx = mix(from.center.x, from.center.x.coerceIn(panel.left + corner, max(panel.left + corner, panel.right - corner)), drawn); tail.cy = mix(from.center.y, inside, drawn)
        soft = 56 * d * smooth(0.02f, 0.25f, t) * (1f - smooth(0.62f, 0.9f, t))
        neckAt = tail.cx
        neckWide = max(tail.hx * 3f, 40 * d)
        outline()
        frame++
    }

    private fun softAt(x: Float): Float { val n = (x - neckAt) / neckWide; return max(soft * exp(0.2f - sqrt(n * n + 0.04f)), 0.001f) }
    private fun far(x: Float, y: Float): Float { val a = tail.far(x, y); val b = menu.far(x, y); val k = softAt(x); val h = max(k - abs(a - b), 0f) / k; return min(a, b) - h * h * k / 4 }

    private val ys = FloatArray(400); private var many = 0
    private val left = FloatArray(400); private val right = FloatArray(400)
    private fun ends(b: Blob) { if (b.hy <= 0.5f) return; for (i in 0..12) { val s = b.r * (1 - cos(i * PI.toFloat() / 24)) + 0.02f; ys[many++] = b.cy - b.hy + s; ys[many++] = b.cy + b.hy - s } }
    /** Walks down the shape line by line: on each it is one stretch, whose two ends are looked for. */
    private fun outline() {
        path.rewind()
        if (soft < 0.5f) {
            // at both ends of the way the tail lies within the rest
            val b = menu; if (b.hx > 0.5f && b.hy > 0.5f) path.addRoundRect(androidx.compose.ui.geometry.RoundRect(b.cx - b.hx, b.cy - b.hy, b.cx + b.hx, b.cy + b.hy, b.r, b.r))
            return
        }
        many = 0
        ends(tail); ends(menu)
        val from = min(tail.cy - tail.hy, menu.cy - menu.hy) - soft / 2
        val to = max(tail.cy + tail.hy, menu.cy + menu.hy) + soft / 2
        val step = max((to - from) / 300, 1.5f * d)
        var y = from
        while (y < to && many < 398) { ys[many++] = y; y += step }
        java.util.Arrays.sort(ys, 0, many)
        val lo = min(tail.cx - tail.hx, menu.cx - menu.hx) - soft; val hi = max(tail.cx + tail.hx, menu.cx + menu.hx) + soft
        var start = 0
        fun close(end: Int) {
            if (end - start < 2) return
            path.moveTo(left[start], ys[start])
            for (i in start until end) path.lineTo(right[i], ys[i])
            for (i in end - 1 downTo start) path.lineTo(left[i], ys[i])
            path.close()
        }
        val inner = tail.cx.coerceIn(menu.cx - max(menu.hx - menu.r, 0f), menu.cx + max(menu.hx - menu.r, 0f))
        for (i in 0 until many) {
            var l = Float.NaN; var r = Float.NaN
            for (seed in floatArrayOf(tail.cx, inner, menu.cx)) if (far(seed, ys[i]) < 0f) { l = if (l.isNaN()) seed else min(l, seed); r = if (r.isNaN()) seed else max(r, seed) }
            if (l.isNaN()) { close(i); start = i + 1; continue }
            left[i] = side(lo, l, ys[i]); right[i] = side(hi, r, ys[i])
        }
        close(many)
    }
    private fun side(outside: Float, inside: Float, y: Float): Float { var o = outside; var i = inside; repeat(11) { val m = (o + i) / 2; if (far(m, y) < 0f) i = m else o = m }; return i }

    init { shape() } // there from its first picture: the button hides its own glass at once

    /** Bends what is behind at the edge of the whole shape, the neck too (Android 13 and later). `at`: where the picture starts in the window. */
    fun BackdropEffectScope.bend(at: Offset, high: Float, amount: Float, fill: Color, dark: Boolean) {
        val loose = loose()
        // small glass bends less, as the button does; and not in its very first picture, where the button's own label is still behind it
        val rim = minOf(high, menu.hx, menu.hy).coerceAtLeast(1f)
        val by = amount * rim / high * smooth(0f, 0.04f, open.x)
        val pad = padding
        runtimeShaderEffect("Goo", BEND, "content") {
            setFloatUniform("origin", at.x - pad, at.y - pad)
            setFloatUniform("body", tail.cx, tail.cy, tail.hx, tail.hy)
            setFloatUniform("menu", menu.cx, menu.cy, menu.hx, menu.hy)
            setFloatUniform("radii", tail.r, menu.r)
            setFloatUniform("neck", soft, neckAt, neckWide)
            setFloatUniform("rim", rim, by)
            setFloatUniform("dark", if (dark) 1f else 0f)
            setFloatUniform("loose", loose)
            setFloatUniform("dp", d)
            setFloatUniform("fill", fill.red, fill.green, fill.blue, fill.alpha * (1f - loose))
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
uniform float dark;
uniform float loose;
uniform float dp;
uniform float4 fill;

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
$CALM
half4 main(float2 coord) {
    float2 p = coord + origin;
    float s = shape(p);
    float2 g = float2(shape(p + float2(1.0, 0.0)) - shape(p - float2(1.0, 0.0)), shape(p + float2(0.0, 1.0)) - shape(p - float2(0.0, 1.0)));
    g = g / max(length(g), 0.0001);
    // the depth of Backdrop's lens: the bend leans away from the middle; on its way it bends as the clear button does
    float2 n = g + (1.0 - loose) * normalize(p - menu.xy + float2(0.001));
    n = n / max(length(n), 0.0001);
    float t = clamp(1.0 + s / rim.x, 0.0, 1.0);
    float d = (1.0 - sqrt(max(1.0 - t * t, 0.0))) * rim.y;
    // on its way the edge splits the light a little, as the dock's lens does under a finger
    float split = 0.22 * loose;
    half4 m = content.eval(coord - d * n);
    float3 c = float3(m.rgb);
    if (split > 0.01 && d > 0.5) { c.r = float(content.eval(coord - d * (1.0 + split) * n).r); c.b = float(content.eval(coord - d * (1.0 - split) * n).b); }
    c = calm(c, dark, mix(0.30, 0.45, loose));
    c = mix(c, fill.rgb, fill.a);
    // the lit edge: even when it rests, and running along the shape by the way it faces while that changes
    float lit = abs(dot(g, float2(0.7071)));
    float line = smoothstep(-1.4 * dp, -0.5 * dp, s);
    float even = mix(0.10, 0.34, dark);
    c += line * mix(even, 0.14 + 0.62 * lit, loose) + t * t * t * (0.04 + 0.14 * lit) * loose;
    return half4(half3(clamp(c, 0.0, 1.0)), m.a);
}"""
