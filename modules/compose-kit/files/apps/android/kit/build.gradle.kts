// The TurboSuite's design kit for Compose, a module of TurboNZL/turboengine (modules/compose-kit): change it there, apps get it by engine sync.
plugins {
    id("com.android.library")
    kotlin("plugin.compose")
}

android {
    namespace = "turbonzl.kit"
    compileSdk { version = release(37) { minorApiLevel = 2 } }
    defaultConfig { minSdk = 29 }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}

dependencies {
    api("org.jetbrains.compose.foundation:foundation:1.13.0")
    api("org.jetbrains.compose.ui:ui:1.13.0")
    api("org.jetbrains.compose.animation:animation:1.13.0")
    api("org.jetbrains.compose.material3:material3:1.13.0")
    api("androidx.compose.material:material-icons-core:1.7.8")
    api("androidx.graphics:graphics-shapes:1.1.0") // material3 brings it; named here for the shapes that turn into each other
    // Liquid Glass: refraction, highlights and shadows as Apple draws them (Apache 2.0)
    api("io.github.kyant0:backdrop:2.0.2")
    implementation("io.github.kyant0:shapes:1.2.1")
    implementation("com.google.zxing:core:3.5.3") // the square code (Apache 2.0)
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.activity:activity-compose:1.11.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20240303")
}
