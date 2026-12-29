// Whether a keyboard is up: only Android says.
@file:Suppress("unused")
package androidx.compose.foundation.layout

import androidx.compose.runtime.Composable

val WindowInsets.Companion.isImeVisible: Boolean @Composable get() = false
