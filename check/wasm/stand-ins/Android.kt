// Stand-ins for the little of Android the kit calls, so that its files compile for the browser unchanged.
@file:Suppress("unused", "UNUSED_PARAMETER")
package android.os

object Build { object VERSION { const val SDK_INT = 35 } }
