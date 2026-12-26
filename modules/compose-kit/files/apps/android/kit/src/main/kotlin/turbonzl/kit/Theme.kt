@file:OptIn(ExperimentalMaterial3ExpressiveApi::class, ExperimentalMaterial3Api::class)

package turbonzl.kit

import android.app.Activity
import androidx.compose.foundation.LocalIndication
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.DeviceFontFamilyName
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat
import org.json.JSONArray

data class Palette(val id: String, val label: String, val dark: Boolean, val bg: Color, val surface: Color, val raised: Color, val line: Color, val fg: Color, val muted: Color, val accent: Color, val accentInk: Color, val top: Color, val good: Color, val bad: Color, val warn: Color, val pair: String = "") {
    val ex by lazy { Ex(accent, dark) }
}

/** "#rrggbb", or the bare "rrggbb" the server keeps for a tag's colour */
fun hex(s: String): Color? = s.removePrefix("#").takeIf { it.length == 6 }?.toLongOrNull(16)?.let { Color(0xFF000000 or it) }
fun Color.mix(other: Color, t: Float) = lerp(this, other, t)
fun Color.hex() = "#%06x".format(toArgb() and 0xFFFFFF)

/** The engine's palettes (assets/palettes.json, made by scripts/gen-kit-palettes.mjs). */
fun readPalettes(json: String): List<Palette> = JSONArray(json).let { a ->
    List(a.length()) {
        val o = a.getJSONObject(it)
        fun c(k: String) = hex(o.getString(k)) ?: Color.Gray
        Palette(o.getString("id"), o.getString("label"), o.getBoolean("dark"), c("bg"), c("surface"), c("raised"), c("line"), c("fg"), c("muted"), c("accent"), c("accent-fg"), c("top"), c("good"), c("bad"), c("warn"), o.optString("pair"))
    }
}

val LocalPalette = staticCompositionLocalOf<Palette> { error("no palette") }

/** the palette on screen: the chosen one or, following the phone, whichever of it and its twin matches */
fun wornPalette(palettes: List<Palette>, id: String, follow: Boolean, dark: Boolean): Palette {
    val own = palettes.firstOrNull { it.id == id } ?: palettes.first { it.id == if (dark) "purple" else "purple-light" }
    return if (follow && own.dark != dark) palettes.firstOrNull { it.id == own.pair && it.dark == dark } ?: own else own
}

@Composable
fun KitTheme(style: String, palette: String, follow: Boolean, palettes: List<Palette>, wear: ((Palette, Look) -> Unit)? = null, content: @Composable () -> Unit) {
    val context = LocalContext.current
    val dark = isSystemInDarkTheme()
    val worn = wornPalette(palettes, palette, follow || palette == "system", dark)
    val look = lookOf(style)
    // Expressive colours every surface from the accent, the page too
    val p = remember(worn, look) { if (look.id == "expressive") worn.copy(bg = worn.ex.s0, surface = worn.ex.s1, raised = worn.ex.s3) else worn }
    val view = LocalView.current
    SideEffect { (context as? Activity)?.window?.let { WindowCompat.getInsetsController(it, view).apply { isAppearanceLightStatusBars = !p.dark; isAppearanceLightNavigationBars = !p.dark } } }
    LaunchedEffect(worn, look) { wear?.invoke(worn, look) }

    val tint = look.tonal(p)
    val m3e = look.id == "expressive"
    val scheme = (if (p.dark) darkColorScheme() else lightColorScheme()).copy(
        primary = p.accent, onPrimary = p.accentInk, primaryContainer = if (m3e) p.ex.pc else p.accent.copy(alpha = 0.32f), onPrimaryContainer = if (m3e) p.ex.onPc else p.fg,
        secondaryContainer = if (tint == Color.Transparent) p.raised else tint, onSecondaryContainer = p.fg, tertiaryContainer = if (m3e) p.ex.tc else p.raised, onTertiaryContainer = if (m3e) p.ex.onTc else p.fg,
        background = p.bg, onBackground = p.fg, surface = p.bg, onSurface = p.fg, onSurfaceVariant = p.muted,
        surfaceContainerLowest = p.bg, surfaceContainerLow = p.surface, surfaceContainer = look.menuFill(p), surfaceContainerHigh = if (m3e) p.ex.s2 else p.surface, surfaceContainerHighest = if (m3e) p.ex.s3 else p.raised,
        outline = p.muted.copy(alpha = 0.6f), outlineVariant = p.line, error = p.bad,
    )
    val family = remember(look) {
        when {
            look.font.isEmpty() -> FontFamily.Default
            look.font.endsWith(".ttf") -> FontFamily(listOf(FontWeight.Normal, FontWeight.Medium, FontWeight.SemiBold, FontWeight.Bold, FontWeight.ExtraBold).map { Font(look.font, context.assets, it) })
            else -> FontFamily(Font(DeviceFontFamilyName(look.font), FontWeight.Light), Font(DeviceFontFamilyName("sans-serif"), FontWeight.Normal), Font(DeviceFontFamilyName("sans-serif-medium"), FontWeight.SemiBold))
        }
    }
    val t = Typography()
    fun TextStyle.f(w: FontWeight? = null) = copy(fontFamily = family, fontWeight = w ?: fontWeight)
    val type = t.copy(
        displaySmall = t.displaySmall.f(), headlineLarge = t.headlineLarge.f(), headlineMedium = t.headlineMedium.f(look.titleWeight).copy(fontSize = look.titleSize, lineHeight = look.titleSize * 1.2f, letterSpacing = if (m3e) (-0.8).sp else 0.sp), headlineSmall = t.headlineSmall.f(when (look.titleWeight) { FontWeight.Light -> FontWeight.Light; FontWeight.ExtraBold -> FontWeight.ExtraBold; else -> FontWeight.SemiBold }),
        titleLarge = t.titleLarge.f(if (m3e) FontWeight.ExtraBold else FontWeight.SemiBold), titleMedium = t.titleMedium.f(if (m3e) FontWeight.Bold else FontWeight.SemiBold), titleSmall = t.titleSmall.f(FontWeight.SemiBold),
        bodyLarge = t.bodyLarge.f(), bodyMedium = t.bodyMedium.f(), bodySmall = t.bodySmall.f(), labelLarge = t.labelLarge.f(if (m3e) FontWeight.SemiBold else null), labelMedium = t.labelMedium.f(), labelSmall = t.labelSmall.f(),
    )
    fun r(max: Int) = RoundedCornerShape(minOf(look.card, max.dp))
    CompositionLocalProvider(LocalPalette provides p, LocalLook provides look, LocalGround provides remember { Ground() }) {
        MaterialExpressiveTheme(colorScheme = scheme, typography = type, shapes = Shapes(extraSmall = r(4), small = r(10), medium = r(14), large = r(18), extraLarge = r(28)),
            motionScheme = if (look.lively) MotionScheme.expressive() else MotionScheme.standard()) {
            // a press is light in the accent, never grey; Material's own controls get the accent too
            val touch = Touch((if (p.dark) p.accent.mix(Color.White, 0.25f) else p.accent).copy(alpha = if (look.glass) 0.34f else 0.28f), flat = look.id == "groove" || look.id == "wired")
            CompositionLocalProvider(LocalContentColor provides p.fg, LocalIndication provides touch, LocalRippleConfiguration provides RippleConfiguration(p.accent), content = content)
        }
    }
}
