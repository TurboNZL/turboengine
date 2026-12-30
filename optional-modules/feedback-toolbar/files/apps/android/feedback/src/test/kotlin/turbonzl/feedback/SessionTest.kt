package turbonzl.feedback

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class SessionTest {
    private val session = Session("TurboMusic", "2026-12-30 15:00", "", listOf(
        Mark("Library / Albums", listOf(10f to 20f), true, "too round"),
        Mark("Library / Albums", listOf(0f to 0f, 1f to 1f), false),
    ))

    @Test fun notesNumberTheMarksByPage() {
        val notes = session.notes(setOf("Library / Albums"))
        assertTrue("(library-albums.png)" in notes)
        assertTrue("1. too round\n2. Drawn mark" in notes)
    }

    @Test fun aDraftComesBack() = assertEquals(session, Session.from(session.toJson()))

    @Test fun onlyARepositoryIsOne() {
        assertEquals("a" to "b", parseRepo("https://github.com/a/b.git"))
        assertNull(parseRepo("a/b/c"))
        assertNull(parseRepo("../b"))
    }
}
