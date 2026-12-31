/*
 * PawGram X — Clone app patch for side-by-side installation.
 *
 * Rewrites the manifest package name, ALL declared custom permissions/groups/trees
 * (and their in-APK references), ALL literal content provider authorities,
 * taskAffinity, and stock-prefixed global process names so the patched APK
 * installs alongside stock Instagram without conflicting permissions or providers.
 *
 * This file is part of PawGram X, licensed under the GNU General Public
 * License version 3. https://www.gnu.org/licenses/gpl-3.0.html
 */

package app.pawjects.pawgram.patches.meta

import app.morphe.patcher.patch.PatchException
import app.morphe.patcher.patch.patch
import app.morphe.patcher.patch.resourceFile
import app.morphe.patcher.patch.resourceXml
import app.morphe.patcher.patch.stringOption
import app.pawjects.pawgram.patches.shared.MetaCompatibilities
import java.util.logging.Logger

private val CLONE_PACKAGE_REGEX = Regex("^[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*)+$")
private val DECLARED_PERMISSION_TAGS = listOf("permission", "permission-group", "permission-tree")
private val USES_PERMISSION_TAGS = listOf("uses-permission", "uses-permission-sdk-23")
private val PERMISSION_ATTRIBUTES = listOf(
    "android:permission",
    "android:readPermission",
    "android:writePermission"
)
private val ALL_COMPONENT_TAGS = listOf("activity", "activity-alias", "service", "receiver", "provider")
private val TASK_AFFINITY_TAGS = listOf("activity", "activity-alias")
private val LAUNCHER_TAGS = listOf("activity", "activity-alias")
private const val CLONE_ICON_RESOURCE_BASE = "/clone-icon"
private const val CLONE_ICON_REF = "@mipmap/pawgram_clone_icon"
private val CLONE_ICON_DENSITIES = listOf(
    "mipmap-mdpi",
    "mipmap-hdpi",
    "mipmap-xhdpi",
    "mipmap-xxhdpi",
    "mipmap-xxxhdpi"
)
private val CLONE_ICON_LAYER_FILES = listOf(
    "pawgram_clone_icon.png",
    "pawgram_clone_icon_foreground.png",
    "pawgram_clone_icon_background.png",
    "pawgram_clone_icon_monochrome.png"
)
private const val CLONE_ADAPTIVE_ICON_REL_PATH = "mipmap-anydpi-v26/pawgram_clone_icon.xml"
private val cloneLogger = Logger.getLogger("PawGramClone")

private object CloneIconResources

private fun isSystemPermission(name: String): Boolean =
    name.startsWith("android.") || name.startsWith("com.google.android.")

private fun rewriteToClone(old: String, oldPkg: String, targetPkg: String): String {
    if (old.isEmpty()) return old
    if (old == targetPkg || old.startsWith("$targetPkg.")) return old
    if (old.startsWith(oldPkg)) return targetPkg + old.substring(oldPkg.length)
    if (old.startsWith(".")) return "$targetPkg$old"
    return "$targetPkg.$old"
}

private fun rewriteStockPrefixOrDot(value: String, oldPkg: String, targetPkg: String): String {
    if (value == targetPkg || value.startsWith("$targetPkg.")) return value
    if (value == oldPkg || value.startsWith("$oldPkg.")) return targetPkg + value.substring(oldPkg.length)
    if (value.startsWith(".")) return "$targetPkg$value"
    return value
}

private fun rewriteGlobalProcess(value: String, oldPkg: String, targetPkg: String): String {
    if (value.startsWith(":")) return value
    if (value == oldPkg || value.startsWith("$oldPkg.")) return targetPkg + value.substring(oldPkg.length)
    return value
}

private fun isResourceRef(value: String): Boolean =
    value.startsWith("@")

@Suppress("unused")
val cloneAppPatch = patch(
    name = "Clone app",
    description = "Changes package name, declared custom permissions, provider authorities, and taskAffinity so PawGram installs alongside stock Instagram.",
    default = false
) {
    compatibleWith(MetaCompatibilities.INSTAGRAM)

    val packageName by stringOption(
        key = "packageName",
        default = "paw.instagram.android",
        title = "Package name",
        description = "Target package name for the cloned app (default paw.instagram.android).",
        required = false
    )

    val appLabel by stringOption(
        key = "appLabel",
        default = "PawGram",
        title = "App label",
        description = "Launcher display name for the cloned app. Leave empty to keep Instagram's label.",
        required = false
    )

    execute {
        val targetPkg = (packageName ?: "paw.instagram.android").trim()
        if (!CLONE_PACKAGE_REGEX.matches(targetPkg)) {
            throw PatchException(
                "Invalid packageName '$targetPkg'. Expected lowercase dot-separated package segments (e.g. paw.instagram.android)."
            )
        }

        val labelOverride = appLabel?.trim().orEmpty()
        val declaredRewriteMap = linkedMapOf<String, String>()
        val rewrittenPermissions = mutableListOf<String>()
        val rewrittenPermGroups = mutableListOf<String>()
        val rewrittenPermTrees = mutableListOf<String>()
        val rewrittenPermissionRefs = mutableListOf<String>()
        val rewrittenAuthorities = mutableListOf<String>()
        val resourceAuthorityWarnings = mutableListOf<String>()
        val rewrittenTaskAffinities = mutableListOf<String>()
        val rewrittenProcesses = mutableListOf<String>()
        val installedCloneIconFiles = mutableListOf<String>()
        val rewrittenIcons = mutableListOf<String>()
        var sharedUserIdRewritten: String? = null
        var shouldInstallCloneIcon = false

        resourceXml("AndroidManifest.xml").use { manifest ->
            val root = manifest.root
            val oldPkg = root.attribute("package")?.trim().orEmpty()
            if (oldPkg.isEmpty()) {
                throw PatchException("AndroidManifest.xml is missing a root package attribute")
            }

            if (targetPkg == oldPkg) {
                cloneLogger.info("Package already matches target '$targetPkg'; no clone rewrite needed.")
                return@use
            }

            shouldInstallCloneIcon = true
            root.setAttribute("package", targetPkg)

            // 1) Guard android:sharedUserId if present.
            // XmlElement API verified in this project exposes attribute/setAttribute;
            // rewriting to targetPkg isolates the sharedUserId from stock Instagram safely.
            val sharedUserId = root.attribute("android:sharedUserId")?.trim().orEmpty()
            if (sharedUserId.isNotEmpty() && sharedUserId != targetPkg) {
                root.setAttribute("android:sharedUserId", targetPkg)
                sharedUserIdRewritten = "$sharedUserId -> $targetPkg"
                cloneLogger.warning(
                    "Found <manifest android:sharedUserId=\"$sharedUserId\">; rewrote to \"$targetPkg\" to prevent shared-user conflict."
                )
            }

            // 2) Rewrite ALL declared <permission>, <permission-group>, and <permission-tree> entries
            // regardless of prefix (skipping only android.* and com.google.android.*).
            for (tag in DECLARED_PERMISSION_TAGS) {
                for (el in root.children(tag)) {
                    val current = el.attribute("android:name")?.trim().orEmpty()
                    if (current.isEmpty() || isSystemPermission(current)) continue

                    val rewritten = rewriteToClone(current, oldPkg, targetPkg)
                    if (rewritten != current) {
                        el.setAttribute("android:name", rewritten)
                        declaredRewriteMap[current] = rewritten
                        if (current.startsWith(".")) {
                            declaredRewriteMap["$oldPkg$current"] = rewritten
                        } else if (current.startsWith("$oldPkg.")) {
                            declaredRewriteMap[current.substring(oldPkg.length)] = rewritten
                        }
                        when (tag) {
                            "permission" -> rewrittenPermissions.add("$current -> $rewritten")
                            "permission-group" -> rewrittenPermGroups.add("$current -> $rewritten")
                            "permission-tree" -> rewrittenPermTrees.add("$current -> $rewritten")
                        }
                    }
                }
            }

            fun resolveDeclaredPermission(raw: String): String? {
                val trimmed = raw.trim()
                if (trimmed.isEmpty() || isSystemPermission(trimmed)) return null
                return declaredRewriteMap[trimmed]
            }

            // 3) Update <uses-permission> / <uses-permission-sdk-23> references ONLY when declared in this APK.
            for (tag in USES_PERMISSION_TAGS) {
                for (el in root.children(tag)) {
                    val current = el.attribute("android:name")?.trim() ?: continue
                    val mapped = resolveDeclaredPermission(current) ?: continue
                    if (mapped != current) {
                        el.setAttribute("android:name", mapped)
                        rewrittenPermissionRefs.add("$tag:$current -> $mapped")
                    }
                }
            }

            // 4) Update <application> label, permission, taskAffinity, and global process.
            val application = manifest.elements("application").firstOrNull()
                ?: throw PatchException("Could not find <application> in AndroidManifest.xml")

            if (labelOverride.isNotEmpty()) {
                application.setAttribute("android:label", labelOverride)
            }

            application.setAttribute("android:icon", CLONE_ICON_REF)
            application.setAttribute("android:roundIcon", CLONE_ICON_REF)
            rewrittenIcons.add("application:icon=$CLONE_ICON_REF,roundIcon=$CLONE_ICON_REF")

            val appPermission = application.attribute("android:permission")?.trim()
            if (appPermission != null) {
                val mapped = resolveDeclaredPermission(appPermission)
                if (mapped != null && mapped != appPermission) {
                    application.setAttribute("android:permission", mapped)
                    rewrittenPermissionRefs.add("application:$appPermission -> $mapped")
                }
            }

            val appAffinity = application.attribute("android:taskAffinity")?.trim()
            if (appAffinity != null && appAffinity.isNotEmpty()) {
                val updated = rewriteStockPrefixOrDot(appAffinity, oldPkg, targetPkg)
                if (updated != appAffinity) {
                    application.setAttribute("android:taskAffinity", updated)
                    rewrittenTaskAffinities.add("application:$appAffinity -> $updated")
                }
            }

            val appProcess = application.attribute("android:process")?.trim()
            if (appProcess != null && appProcess.isNotEmpty()) {
                val updated = rewriteGlobalProcess(appProcess, oldPkg, targetPkg)
                if (updated != appProcess) {
                    application.setAttribute("android:process", updated)
                    rewrittenProcesses.add("application:$appProcess -> $updated")
                }
            }

            // 5) Rewrite ALL <provider android:authorities="..."> literal tokens and nested path/grant elements.
            for (provider in application.children("provider")) {
                val providerName = provider.attribute("android:name")?.trim().orEmpty().ifEmpty { "<unnamed>" }
                val rawAuthorities = provider.attribute("android:authorities")?.trim()
                if (rawAuthorities != null && rawAuthorities.isNotEmpty()) {
                    if (isResourceRef(rawAuthorities)) {
                        val msg = "$providerName: resource-backed authorities=$rawAuthorities"
                        resourceAuthorityWarnings.add(msg)
                        cloneLogger.warning("Provider authority uses resource reference (cannot rewrite literally): $msg")
                    } else {
                        val updatedTokens = mutableListOf<String>()
                        var changedAny = false
                        for (rawToken in rawAuthorities.split(";")) {
                            val token = rawToken.trim()
                            if (token.isEmpty()) continue
                            if (isResourceRef(token)) {
                                val msg = "$providerName: resource-backed authority token=$token"
                                resourceAuthorityWarnings.add(msg)
                                cloneLogger.warning("Provider authority token uses resource reference: $msg")
                                updatedTokens.add(token)
                                continue
                            }
                            val rewritten = rewriteToClone(token, oldPkg, targetPkg)
                            updatedTokens.add(rewritten)
                            if (rewritten != token) {
                                rewrittenAuthorities.add("$token -> $rewritten")
                                changedAny = true
                            }
                        }
                        if (changedAny) {
                            provider.setAttribute("android:authorities", updatedTokens.joinToString(";"))
                        }
                    }
                }

                for (childTag in listOf("path-permission", "grant-uri-permission")) {
                    for (child in provider.children(childTag)) {
                        for (attr in PERMISSION_ATTRIBUTES) {
                            val current = child.attribute(attr)?.trim() ?: continue
                            val mapped = resolveDeclaredPermission(current) ?: continue
                            if (mapped != current) {
                                child.setAttribute(attr, mapped)
                                rewrittenPermissionRefs.add("$childTag.$attr:$current -> $mapped")
                            }
                        }
                    }
                }
            }

            // 6) Rewrite declared permission references, taskAffinity, and global process on all components.
            for (tag in ALL_COMPONENT_TAGS) {
                for (el in application.children(tag)) {
                    for (attr in PERMISSION_ATTRIBUTES) {
                        val current = el.attribute(attr)?.trim() ?: continue
                        val mapped = resolveDeclaredPermission(current) ?: continue
                        if (mapped != current) {
                            el.setAttribute(attr, mapped)
                            rewrittenPermissionRefs.add("$tag.$attr:$current -> $mapped")
                        }
                    }

                    if (tag in TASK_AFFINITY_TAGS) {
                        val currentAffinity = el.attribute("android:taskAffinity")?.trim()
                        if (currentAffinity != null && currentAffinity.isNotEmpty()) {
                            val updated = rewriteStockPrefixOrDot(currentAffinity, oldPkg, targetPkg)
                            if (updated != currentAffinity) {
                                el.setAttribute("android:taskAffinity", updated)
                                rewrittenTaskAffinities.add("$tag:$currentAffinity -> $updated")
                            }
                        }
                    }

                    val currentProcess = el.attribute("android:process")?.trim()
                    if (currentProcess != null && currentProcess.isNotEmpty()) {
                        val updated = rewriteGlobalProcess(currentProcess, oldPkg, targetPkg)
                        if (updated != currentProcess) {
                            el.setAttribute("android:process", updated)
                            rewrittenProcesses.add("$tag:$currentProcess -> $updated")
                        }
                    }

                    if (tag in LAUNCHER_TAGS) {
                        val enabledAttr = el.attribute("android:enabled")?.trim()?.lowercase()
                        val isEnabledByDefault = enabledAttr.isNullOrEmpty() ||
                            enabledAttr == "true" ||
                            enabledAttr == "1" ||
                            enabledAttr == "-1"
                        val isMainLauncher = isEnabledByDefault && el.children("intent-filter").any { filter ->
                            val hasMain = filter.children("action").any {
                                it.attribute("android:name")?.trim() == "android.intent.action.MAIN"
                            }
                            val hasLauncher = filter.children("category").any {
                                it.attribute("android:name")?.trim() == "android.intent.category.LAUNCHER"
                            }
                            hasMain && hasLauncher
                        }
                        if (isMainLauncher) {
                            val componentName = el.attribute("android:name")?.trim().orEmpty().ifEmpty { "<unnamed>" }
                            val explicitIcon = el.attribute("android:icon")?.trim()
                            if (!explicitIcon.isNullOrEmpty() && explicitIcon != CLONE_ICON_REF) {
                                el.setAttribute("android:icon", CLONE_ICON_REF)
                                rewrittenIcons.add("$tag($componentName):icon $explicitIcon -> $CLONE_ICON_REF")
                            }
                            val explicitRoundIcon = el.attribute("android:roundIcon")?.trim()
                            if (!explicitRoundIcon.isNullOrEmpty() && explicitRoundIcon != CLONE_ICON_REF) {
                                el.setAttribute("android:roundIcon", CLONE_ICON_REF)
                                rewrittenIcons.add("$tag($componentName):roundIcon $explicitRoundIcon -> $CLONE_ICON_REF")
                            }
                        }
                    }
                }
            }

            if (shouldInstallCloneIcon) {
                val cloneIconPaths = buildList {
                    for (density in CLONE_ICON_DENSITIES) {
                        for (fileName in CLONE_ICON_LAYER_FILES) {
                            add("$density/$fileName")
                        }
                    }
                    add(CLONE_ADAPTIVE_ICON_REL_PATH)
                }
                for (relativePath in cloneIconPaths) {
                    val resourcePath = "$CLONE_ICON_RESOURCE_BASE/$relativePath"
                    val input = CloneIconResources::class.java.getResourceAsStream(resourcePath)
                        ?: throw PatchException("Missing bundled Clone icon resource: $resourcePath")
                    val destination = resourceFile("res/$relativePath")
                    destination.parentFile?.let { parent ->
                        if (!parent.exists() && !parent.mkdirs()) {
                            throw PatchException("Failed to create Clone icon resource directory: ${parent.path}")
                        }
                    }
                    input.use { stream ->
                        destination.outputStream().use { out ->
                            stream.copyTo(out)
                        }
                    }
                    installedCloneIconFiles.add("res/$relativePath")
                }
            }

            cloneLogger.info(
                buildString {
                    appendLine("Cloned $oldPkg -> $targetPkg (label=${labelOverride.ifEmpty { "<unchanged>" }})")
                    if (sharedUserIdRewritten != null) {
                        appendLine("  sharedUserId: $sharedUserIdRewritten")
                    }
                    appendLine("  cloneIconFiles (${installedCloneIconFiles.size}): $installedCloneIconFiles")
                    appendLine("  iconRewrites (${rewrittenIcons.size}): $rewrittenIcons")
                    appendLine("  permissions (${rewrittenPermissions.size}): $rewrittenPermissions")
                    appendLine("  permGroups (${rewrittenPermGroups.size}): $rewrittenPermGroups")
                    appendLine("  permTrees (${rewrittenPermTrees.size}): $rewrittenPermTrees")
                    appendLine("  permissionRefs (${rewrittenPermissionRefs.size}): $rewrittenPermissionRefs")
                    appendLine("  authorities (${rewrittenAuthorities.size}): $rewrittenAuthorities")
                    appendLine("  taskAffinities (${rewrittenTaskAffinities.size}): $rewrittenTaskAffinities")
                    appendLine("  processes (${rewrittenProcesses.size}): $rewrittenProcesses")
                    if (resourceAuthorityWarnings.isNotEmpty()) {
                        append("  resourceAuthorityWarnings (${resourceAuthorityWarnings.size}): $resourceAuthorityWarnings")
                    }
                }.trimEnd()
            )
        }
    }
}
