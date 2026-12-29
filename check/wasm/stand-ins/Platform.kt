package androidx.compose.ui.platform

import androidx.compose.runtime.staticCompositionLocalOf

val LocalContext = staticCompositionLocalOf { android.content.Context() }
val LocalView = staticCompositionLocalOf { Any() }
