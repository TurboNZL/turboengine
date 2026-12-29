@file:Suppress("unused", "UNUSED_PARAMETER")
package androidx.activity.compose

import androidx.compose.runtime.Composable
import androidx.compose.runtime.staticCompositionLocalOf

val LocalActivity = staticCompositionLocalOf<android.app.Activity?> { null }
@Composable fun BackHandler(enabled: Boolean = true, onBack: () -> Unit) {}
