// Not an app for anybody: it draws every example of the screens module with the shared painter, in every style, and keeps the pictures.
plugins {
    id("com.android.application")
    kotlin("plugin.compose")
}
android {
    namespace = "turbonzl.check"
    compileSdk { version = release(37) { minorApiLevel = 2 } }
    defaultConfig { applicationId = "turbonzl.check"; minSdk = 29; targetSdk = 36; versionCode = 1; versionName = "1" }
    // optional modules' Android parts, compiled and pictured here
    sourceSets {
        getByName("main").kotlin.directories.add("../../../optional-modules/feedback-toolbar/files/apps/android/feedback/src/main/kotlin")
        getByName("test").kotlin.directories.add("../../../optional-modules/feedback-toolbar/files/apps/android/feedback/src/test/kotlin")
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}
dependencies {
    implementation(project(":kit"))
    implementation("androidx.activity:activity-compose:1.11.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20240303")
}
