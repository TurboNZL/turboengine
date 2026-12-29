@file:Suppress("unused", "UNUSED_PARAMETER")
package com.google.zxing

// No square code in the trial: a pattern stands in.
enum class BarcodeFormat { QR_CODE }
enum class EncodeHintType { MARGIN }
class BitMatrix(val width: Int, val height: Int) { operator fun get(x: Int, y: Int) = (x * 7 + y * 13 + x * y) % 3 == 0 }
