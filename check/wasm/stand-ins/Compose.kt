// The parts of Compose that exist only on Android, as far as the kit uses them.
@file:Suppress("unused", "UNUSED_PARAMETER")
package androidx.compose.ui.graphics

fun android.graphics.Bitmap.asImageBitmap(): ImageBitmap = image
