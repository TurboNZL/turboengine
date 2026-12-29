package turbonzl.kit

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.compositeOver
import java.io.File
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class LookTest {
    private val palettes = readPalettes(File("src/main/assets/palettes.json").readText())

    @Test fun everyLookHasEveryColourInEveryPalette() {
        assertEquals(listOf("liquid", "expressive", "groove", "jam", "play", "wired"), LOOKS.map { it.id })
        for (l in LOOKS) for (p in palettes) for (c in listOf(l.cardFill, l.cardLine, l.tonal, l.tonalLine, l.strong, l.strongInk, l.strongLine, l.menuFill, l.menuLine, l.barFill, l.tabInk, l.tickFill, l.tickInk)) c(p)
    }

    @Test fun colourWords() {
        val dark = palettes.first { it.dark }; val light = palettes.first { !it.dark }
        assertEquals(dark.fg.copy(alpha = 0.14f).compositeOver(dark.surface), ink("fg@0.14/surface")(dark))
        assertEquals(Color.Black, ink("#000000|accentInk")(dark))
        assertEquals(light.accentInk, ink("#000000|accentInk")(light))
        assertEquals(0.62f, ink("surface@0.46|surface@0.62")(light).alpha, 0.01f)
    }

    @Test fun followingTheDeviceKeepsTheColour() {
        for (p in palettes.filter { it.pair.isNotEmpty() }) { val worn = wornPalette(palettes, p.id, true, !p.dark); assertEquals(p.pair, worn.id); assertTrue(worn.dark != p.dark) }
    }
}
