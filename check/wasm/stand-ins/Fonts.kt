package androidx.compose.ui.text.font

class DeviceFontFamilyName(val name: String)
fun Font(name: DeviceFontFamilyName, weight: FontWeight): Font = turbonzl.kit.web.font("Roboto.ttf", weight)
fun Font(path: String, assets: android.content.Assets, weight: FontWeight): Font = turbonzl.kit.web.font(path, weight)
