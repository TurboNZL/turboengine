package turbonzl.feedback

import android.app.Activity
import android.content.Context
import android.content.ContextWrapper
import android.graphics.Bitmap
import android.os.Handler
import android.os.Looper
import android.util.Base64
import android.view.PixelCopy
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONObject
import turbonzl.kit.Chip
import turbonzl.kit.KButton
import turbonzl.kit.KField
import turbonzl.kit.LocalPalette
import turbonzl.kit.Small
import java.io.ByteArrayOutputStream
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.roundToInt

enum class Tool { Use, Select, Draw, Pin }

private fun now(pattern: String) = SimpleDateFormat(pattern, Locale.US).format(Date())

/** The toolbar's state. The app keeps one while its setting is on; the unsent session outlives the app being closed. */
class Feedback(context: Context, private val app: String) {
    private val dir = File(context.filesDir, "feedback")
    private val draft = File(dir, "session.json")
    var session by mutableStateOf(runCatching { Session.from(JSONObject(draft.readText())) }.getOrElse { Session(app, now("yyyy-MM-dd HH:mm"), "", emptyList()) })
        private set
    var tool by mutableStateOf(Tool.Use)
    var reviewing by mutableStateOf(false)
    var noting by mutableStateOf<Int?>(null)
    /** What else there was under the element being noted, the smallest first, and which of them it is. */
    internal var chain by mutableStateOf(listOf<Mark>() to 0)
    var status by mutableStateOf("")
        private set
    /** Goes up with every change that is worth a new picture. */
    var marked by mutableIntStateOf(0)
        private set
    internal var hidden by mutableStateOf(false)
    internal var sending = false
    private val log = StringBuilder()

    /** What the app has to say for itself, sent as log.txt. Never give it tokens, addresses or anything personal. */
    fun log(line: String) = synchronized(log) { log.appendLine(line); if (log.length > 65_536) log.delete(0, log.length - 65_536) }

    fun change(s: Session) { session = s; dir.mkdirs(); draft.writeText(s.toJson().toString()) }
    fun add(m: Mark) = change(session.copy(marks = session.marks + m))
    fun done() { noting = null; chain = emptyList<Mark>() to 0; status = ""; marked++ }
    internal val canGrow get() = chain.second + 1 < chain.first.size
    /** The selection was too small: takes the next part out. */
    internal fun grow() {
        val at = noting ?: return
        if (!canGrow) return
        chain = chain.first to chain.second + 1
        val next = chain.first[chain.second]
        change(session.copy(marks = session.marks.mapIndexed { i, m -> if (i == at) next.copy(note = m.note) else m }))
    }
    fun undo(page: String) {
        val i = session.marks.indexOfLast { it.page == page }
        if (i >= 0) { noting = null; change(session.copy(marks = session.marks.filterIndexed { n, _ -> n != i })); marked++ }
    }
    fun clear() { dir.deleteRecursively(); session = Session(app, now("yyyy-MM-dd HH:mm"), "", emptyList()); noting = null; reviewing = false }

    fun picture(page: String) = File(dir, "${slug(page)}.png")
    fun keepPicture(page: String, b: Bitmap) { dir.mkdirs(); picture(page).outputStream().use { b.compress(Bitmap.CompressFormat.PNG, 100, it) } }

    /** Everything that is sent: names and bytes. */
    fun files(): List<Pair<String, ByteArray>> {
        val pictures = session.pages.filter { picture(it).exists() }
        val out = mutableListOf("notes.md" to session.notes(pictures.toSet()).toByteArray(), "annotations.json" to session.toJson().toString(2).toByteArray())
        for (page in pictures) out += "${slug(page)}.png" to picture(page).readBytes()
        synchronized(log) { if (log.isNotEmpty()) out += "log.txt" to log.toString().toByteArray() }
        return out
    }

    /** Puts the session into [repo] through GitHub's contents API. The token goes to api.github.com and nowhere else. */
    suspend fun send(repo: String, token: String) {
        if (sending) return
        val to = parseRepo(repo) ?: run { status = "The repository is owner/name"; return }
        sending = true
        status = "Sending"
        val folder = "${slug(app)}/${now("yyyy-MM-dd-HHmmss")}"
        val files = files()
        val failed = withContext(Dispatchers.IO) {
            runCatching {
                for ((name, bytes) in files) {
                    val c = URL("https://api.github.com/repos/${to.first}/${to.second}/contents/$folder/$name").openConnection() as HttpURLConnection
                    try {
                        c.requestMethod = "PUT"; c.doOutput = true; c.instanceFollowRedirects = false; c.connectTimeout = 20_000; c.readTimeout = 60_000
                        c.setRequestProperty("Authorization", "Bearer $token"); c.setRequestProperty("Accept", "application/vnd.github+json"); c.setRequestProperty("Content-Type", "application/json")
                        c.outputStream.use { it.write(JSONObject().put("message", "feedback: $folder").put("content", Base64.encodeToString(bytes, Base64.NO_WRAP)).toString().toByteArray()) }
                        check(c.responseCode in 200..299) { "$name: ${c.responseCode}" }
                    } finally { c.disconnect() }
                }
            }.exceptionOrNull()
        }
        sending = false
        if (failed == null) { clear(); status = "Sent" } else status = failed.message ?: "Could not send"
    }
}

private fun Context.activity(): Activity? = this as? Activity ?: (this as? ContextWrapper)?.baseContext?.activity()

private val INK = Color(0xFFFF3B30)

/**
 * "Discard" pressed twice throws the session away and calls [onClose]: switch your setting off there.
 *
 * The toolbar and the marks of [page], over the app: put it last in the box that fills the window, inside the kit's theme. A dialog or a sheet in a window of its own
 * stays above it and is not in the picture.
 */
@Composable
fun FeedbackToolbar(fb: Feedback, page: String, repo: String, token: String, onClose: () -> Unit = {}) {
    val p = LocalPalette.current
    val density = LocalDensity.current.density
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val words = rememberTextMeasurer()
    var drawing by remember(page) { mutableStateOf(listOf<Pair<Float, Float>>()) }
    var barAt by remember { mutableStateOf(Offset.Zero) }
    // Discard was pressed once; then twice
    var armed by remember { mutableStateOf(false) }
    var shut by remember(fb) { mutableStateOf(false) }
    if (shut) return
    LaunchedEffect(page) { fb.noting = null }

    // the picture is of the app and the marks, without the toolbar
    LaunchedEffect(fb.marked) {
        val window = context.activity()?.window
        if (fb.marked == 0 || window == null) return@LaunchedEffect
        val of = page
        fb.hidden = true
        try {
            repeat(3) { withFrameNanos { } }
            val v = window.decorView
            val b = Bitmap.createBitmap(v.width, v.height, Bitmap.Config.ARGB_8888)
            val done = CompletableDeferred<Int>()
            PixelCopy.request(window, b, { done.complete(it) }, Handler(Looper.getMainLooper()))
            if (done.await() == PixelCopy.SUCCESS) fb.keepPicture(of, b)
        } finally { fb.hidden = false }
    }

    BoxWithConstraints(Modifier.fillMaxSize()) {
        val tall = maxHeight.value
        val catching = fb.tool != Tool.Use && !fb.reviewing
        Canvas(
            Modifier.fillMaxSize().then(
                if (!catching) Modifier else Modifier.pointerInput(fb.tool, page) {
                    if (fb.tool == Tool.Draw) detectDragGestures(
                        onDragStart = { armed = false; drawing = listOf(it.x / density to it.y / density) },
                        onDrag = { change, _ -> change.consume(); drawing = drawing + (change.position.x / density to change.position.y / density) },
                        onDragEnd = { if (drawing.size > 1) { fb.add(Mark(page, drawing, Kind.Pen)); fb.done() }; drawing = emptyList() },
                        onDragCancel = { drawing = emptyList() },
                    ) else detectTapGestures { tap ->
                        if (fb.noting != null) return@detectTapGestures
                        armed = false
                        val parts = context.activity()?.window?.decorView?.let { partsAt(it, tap.x, tap.y, density) }.orEmpty()
                        val found = parts.map { Mark(page, listOf(it.left / density to it.top / density, it.right / density to it.bottom / density), Kind.Element, element = it.says) }
                        val mark = if (fb.tool == Tool.Select) found.firstOrNull() ?: return@detectTapGestures
                        else Mark(page, listOf(tap.x / density to tap.y / density), Kind.Pin, element = found.firstOrNull()?.element.orEmpty())
                        fb.add(mark); fb.noting = fb.session.marks.lastIndex
                        fb.chain = (if (fb.tool == Tool.Select) found else emptyList()) to 0
                    }
                },
            ),
        ) {
            fun line(points: List<Pair<Float, Float>>) {
                for ((a, b) in points.zipWithNext()) drawLine(INK, Offset(a.first * density, a.second * density), Offset(b.first * density, b.second * density), 3.dp.toPx(), StrokeCap.Round)
            }
            fun dot(at: Offset, n: Int) {
                drawCircle(INK, 11.dp.toPx(), at)
                val t = words.measure("$n", TextStyle(color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.Bold))
                drawText(t, topLeft = at - Offset(t.size.width / 2f, t.size.height / 2f))
            }
            fb.session.marks.filter { it.page == page }.forEachIndexed { i, m ->
                val at = Offset(m.points[0].first * density, m.points[0].second * density)
                when (m.kind) {
                    Kind.Pen -> line(m.points)
                    Kind.Pin -> dot(at, i + 1)
                    Kind.Element -> {
                        val size = Size(m.points[1].first * density - at.x, m.points[1].second * density - at.y)
                        drawRect(INK, at, size, style = Stroke(2.dp.toPx(), pathEffect = PathEffect.dashPathEffect(floatArrayOf(6.dp.toPx(), 4.dp.toPx()))))
                        dot(Offset(maxOf(at.x, 11.dp.toPx()), maxOf(at.y, 11.dp.toPx())), i + 1)
                    }
                }
            }
            line(drawing)
        }
        if (fb.hidden) return@BoxWithConstraints

        val shape = RoundedCornerShape(16.dp)
        val panel = Modifier.background(p.surface, shape).border(1.dp, p.line, shape).padding(8.dp)

        // drag it by its edge to get it out of the way
        Column(
            Modifier.align(Alignment.TopEnd).safeDrawingPadding().padding(top = 56.dp, end = 10.dp).offset { IntOffset(barAt.x.roundToInt(), barAt.y.roundToInt()) }
                .pointerInput(Unit) { detectDragGestures { change, by -> change.consume(); barAt += by } }.then(panel).width(IntrinsicSize.Max),
            verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            for (t in Tool.entries) Chip(t.name, fb.tool == t, Modifier.fillMaxWidth()) { fb.tool = t; fb.reviewing = false; armed = false }
            Chip("Undo", false, Modifier.fillMaxWidth()) { fb.undo(page); armed = false }
            Chip("Send", fb.reviewing, Modifier.fillMaxWidth()) { fb.reviewing = !fb.reviewing; fb.tool = Tool.Use; armed = false }
            Chip(if (armed) "Close?" else "Discard", armed, Modifier.fillMaxWidth()) {
                if (armed) { fb.clear(); fb.tool = Tool.Use; shut = true; onClose() } else { armed = true; fb.tool = Tool.Use; fb.reviewing = false; fb.noting = null }
            }
            if (fb.status.isNotEmpty()) Small(fb.status)
        }

        val noting = fb.noting?.takeIf { it < fb.session.marks.size }
        if (noting != null) {
            val mark = fb.session.marks[noting]
            // at the end of the screen the pin is not in
            val low = mark.points[0].second > tall / 2
            Column(Modifier.align(if (low) Alignment.TopCenter else Alignment.BottomCenter).safeDrawingPadding().padding(16.dp).widthIn(max = 420.dp).then(panel), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                KField(mark.note, { text -> fb.change(fb.session.copy(marks = fb.session.marks.mapIndexed { i, m -> if (i == noting) m.copy(note = text) else m })) }, "What about this spot?", Modifier.fillMaxWidth(), single = false)
                if (mark.element.isNotEmpty()) Small(mark.element)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    KButton("Done", strong = true) { fb.done() }
                    if (fb.canGrow) KButton("Bigger") { fb.grow() }
                }
            }
        }
        if (fb.reviewing) {
            val count = fb.session.marks.size
            Column(Modifier.align(Alignment.Center).safeDrawingPadding().padding(24.dp).widthIn(max = 420.dp).then(panel), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("$count mark${if (count == 1) "" else "s"} to send", color = p.fg)
                KField(fb.session.general, { fb.change(fb.session.copy(general = it)) }, "Anything else?", Modifier.fillMaxWidth(), single = false)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    KButton("Send now", strong = true, enabled = count > 0 || fb.session.general.isNotBlank()) { fb.reviewing = false; scope.launch { fb.send(repo, token) } }
                    KButton("Throw away") { fb.clear() }
                }
            }
        }
    }
}
