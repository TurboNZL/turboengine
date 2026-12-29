@file:Suppress("unused", "UNUSED_PARAMETER")
package androidx.core.view

class Controller { var isAppearanceLightStatusBars = false; var isAppearanceLightNavigationBars = false }
object WindowCompat { fun getInsetsController(w: android.view.Window, v: Any) = Controller() }
