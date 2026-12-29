// A trial: the Compose kit and the shared painter, the very files the Android apps are built from, compiled for the browser (WebAssembly; the page is one canvas).
plugins {
    kotlin("multiplatform") version "2.4.21"
    kotlin("plugin.compose") version "2.4.21"
    id("org.jetbrains.compose") version "1.13.0"
}

val port by tasks.registering(Exec::class) { commandLine("node", "port.mjs", "build/port") }

kotlin {
    @OptIn(org.jetbrains.kotlin.gradle.ExperimentalWasmDsl::class)
    wasmJs { outputModuleName.set("kit"); browser { commonWebpackConfig { outputFileName = "kit.js" } }; binaries.executable() }
    sourceSets {
        wasmJsMain {
            kotlin.srcDir("stand-ins"); kotlin.srcDir(port.map { "build/port" })
            dependencies {
                implementation("org.jetbrains.compose.foundation:foundation:1.13.0")
                implementation("org.jetbrains.compose.ui:ui:1.13.0")
                implementation("org.jetbrains.compose.animation:animation:1.13.0")
                implementation("org.jetbrains.compose.material3:material3:1.13.0")
                implementation("org.jetbrains.compose.material:material-icons-core:1.7.3")
                implementation("androidx.graphics:graphics-shapes:1.1.0")
                implementation("io.github.kyant0:backdrop:2.0.2")
                implementation("io.github.kyant0:shapes:1.2.1")
                implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.10.2")
                implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.9.0")
                implementation("org.jetbrains.kotlinx:kotlinx-browser:0.5.0")
            }
        }
    }
}
