pluginManagement { repositories { google(); mavenCentral(); gradlePluginPortal() } }
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories { google(); mavenCentral() }
}
rootProject.name = "kit-check"
include(":app", ":kit")
project(":kit").projectDir = file("../../modules/compose-kit/files/apps/android/kit")
