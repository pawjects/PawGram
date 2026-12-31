/*
 * PawGram X — AMOLED theme.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.patches.meta

import app.morphe.patcher.patch.classDefByOrNull
import app.morphe.patcher.patch.listDecodableFiles
import app.morphe.patcher.patch.patch
import app.morphe.patcher.patch.resourceXml
import app.morphe.patcher.resource.ResourceType
import app.morphe.patcher.resource.hasResourceId
import app.morphe.patcher.util.getMutableMethod
import app.pawjects.pawgram.patches.shared.MetaCompatibilities
import com.android.tools.smali.dexlib2.Opcode
import com.android.tools.smali.dexlib2.builder.instruction.BuilderInstruction51l
import com.android.tools.smali.dexlib2.iface.instruction.OneRegisterInstruction
import com.android.tools.smali.dexlib2.iface.instruction.ReferenceInstruction
import com.android.tools.smali.dexlib2.iface.instruction.WideLiteralInstruction
import com.android.tools.smali.dexlib2.iface.reference.FieldReference
import java.util.logging.Logger

private val amoledLogger = Logger.getLogger("PawGramAmoled")

/**
 * Night mode surface colors that are forced to pure black.
 * Instafel points them at `@color/bds_black`, which is Instagram's own black.
 */
private val AMOLED_NIGHT_COLORS = listOf(
    "igds_secondary_background",
    "igds_elevated_background",
    "igds_elevated_highlight_background"
)

/**
 * Dark root style items forced to `@color/bds_black` (or [FALLBACK_BLACK]
 * when `bds_black` is missing from the resource table).
 */
private val AMOLED_DARK_STYLES: Map<String, List<String>> = linkedMapOf(
    "EffectDarkMode" to listOf(
        "backgroundDrawable",
        "igds_color_primary_background"
    ),
    "IgdsPrismSemanticColorsExperimentDark" to listOf(
        "igds_color_primary_background"
    ),
    "IgdsPrismGrayOverridesDark" to listOf(
        "igds_color_primary_background",
        "igds_color_clips_tab_bar_background"
    )
)

/** Fallback color used when `bds_black` cannot be resolved in the resource table. */
private const val FALLBACK_BLACK = "#FF000000"

private const val AMOLED_PRISM_BLACK = "igds_prism_black"

/** Unshifted 32-bit ARGB opaque black (`0x00000000FF000000L`). */
private const val ARGB_PURE_BLACK = 0xFF000000L

/** Shifted 64-bit Compose `ColorULong` opaque black (`0xFF00000000000000L`). */
private val COMPOSE_ULONG_BLACK: Long = 0xFF000000L shl 32

private const val MAX_BACKWARD_SCAN = 20

private val CONST_WIDE_OPCODES = setOf(
    Opcode.CONST_WIDE_16,
    Opcode.CONST_WIDE_32,
    Opcode.CONST_WIDE,
    Opcode.CONST_WIDE_HIGH16
)

private data class PrismColorTarget(
    val classSuffix: String,
    val fieldName: String
)

private val PRISM_COLOR_TARGETS = listOf(
    PrismColorTarget(classSuffix = "/BasePrismColors;", fieldName = "BLACK"),
    PrismColorTarget(classSuffix = "/BasePrismColorsV2;", fieldName = "GRAY_1600")
)

private fun Long.toHexLongLiteral(): String =
    String.format("0x%016xL", this)

/**
 * Unnamed companion bytecode patch for Compose Prism color constants.
 * Only loaded through [amoledThemePatch] so it does not appear as a separate
 * top-level patch in `patches-list.json`.
 */
internal val amoledPrismColorsPatch = patch {
    compatibleWith(MetaCompatibilities.INSTAGRAM)

    execute {
        for (target in PRISM_COLOR_TARGETS) {
            val classDef = classDefByOrNull { it.type.endsWith(target.classSuffix) }
            if (classDef == null) {
                amoledLogger.warning(
                    "Prism color class ending with '${target.classSuffix}' not found; " +
                        "skipping ${target.fieldName}:J."
                )
                continue
            }

            var foundFieldStore = false
            var replacedCount = 0

            for (method in classDef.methods) {
                val impl = method.implementation ?: continue
                val instructions = impl.instructions.toList()
                val replacements = mutableListOf<Pair<Int, BuilderInstruction51l>>()

                for (sputIndex in instructions.indices) {
                    val instruction = instructions[sputIndex]
                    if (instruction.opcode != Opcode.SPUT_WIDE) continue

                    val fieldRef = (instruction as? ReferenceInstruction)?.reference
                        as? FieldReference
                        ?: continue
                    if (fieldRef.definingClass != classDef.type ||
                        fieldRef.name != target.fieldName ||
                        fieldRef.type != "J"
                    ) {
                        continue
                    }

                    foundFieldStore = true
                    val valueReg = (instruction as? OneRegisterInstruction)?.registerA ?: continue
                    val minIndex = maxOf(0, sputIndex - MAX_BACKWARD_SCAN)
                    var matchedConstWide = false

                    for (i in sputIndex - 1 downTo minIndex) {
                        val prev = instructions[i]
                        if (prev.opcode == Opcode.SPUT_WIDE) {
                            break
                        }
                        if (prev.opcode !in CONST_WIDE_OPCODES) {
                            continue
                        }
                        val constReg = (prev as? OneRegisterInstruction)?.registerA ?: continue
                        if (constReg != valueReg) {
                            continue
                        }

                        matchedConstWide = true
                        val literal = (prev as? WideLiteralInstruction)?.wideLiteral
                        if (literal == null) {
                            amoledLogger.warning(
                                "Skipping ${classDef.type}.${target.fieldName} in ${method.name}: " +
                                    "${prev.opcode} does not expose a WideLiteralInstruction."
                            )
                            break
                        }

                        val isAlreadyPureBlack =
                            literal == ARGB_PURE_BLACK || literal == COMPOSE_ULONG_BLACK
                        val isShiftedComposeULong =
                            (literal and 0xFFFFFFFFL) == 0L && (literal ushr 32) != 0L
                        val isStandardArgb =
                            (literal ushr 32) == 0L && (literal and 0xFF000000L) == 0xFF000000L

                        when {
                            isAlreadyPureBlack -> {
                                amoledLogger.info(
                                    "${classDef.type}.${target.fieldName} is already pure black " +
                                        "(${literal.toHexLongLiteral()}); skipping."
                                )
                            }

                            isShiftedComposeULong -> {
                                amoledLogger.info(
                                    "${classDef.type}.${target.fieldName} already uses shifted " +
                                        "64-bit Compose ULong literal ${literal.toHexLongLiteral()}; " +
                                        "leaving untouched."
                                )
                            }

                            isStandardArgb -> {
                                amoledLogger.info(
                                    "Patching ${classDef.type}.${target.fieldName} in ${method.name}: " +
                                        "${literal.toHexLongLiteral()} -> ${ARGB_PURE_BLACK.toHexLongLiteral()} " +
                                        "(CONST_WIDE v$valueReg)."
                                )
                                replacements.add(
                                    i to BuilderInstruction51l(
                                        Opcode.CONST_WIDE,
                                        valueReg,
                                        ARGB_PURE_BLACK
                                    )
                                )
                            }

                            else -> {
                                amoledLogger.warning(
                                    "Leaving ${classDef.type}.${target.fieldName} untouched in " +
                                        "${method.name}: unexpected ${prev.opcode} literal " +
                                        "${literal.toHexLongLiteral()}."
                                )
                            }
                        }
                        break
                    }

                    if (!matchedConstWide) {
                        amoledLogger.warning(
                            "No const-wide* found within $MAX_BACKWARD_SCAN instructions before " +
                                "SPUT_WIDE ${classDef.type}.${target.fieldName} in ${method.name}."
                        )
                    }
                }

                if (replacements.isNotEmpty()) {
                    val mutableImpl = method.getMutableMethod().implementation
                    if (mutableImpl == null) {
                        amoledLogger.warning(
                            "Skipping ${classDef.type}.${target.fieldName} in ${method.name}: " +
                                "mutable implementation unavailable."
                        )
                        continue
                    }
                    for ((index, replacement) in replacements) {
                        mutableImpl.replaceInstruction(index, replacement)
                        replacedCount++
                    }
                }
            }

            if (!foundFieldStore) {
                amoledLogger.warning(
                    "No SPUT_WIDE store to ${classDef.type}.${target.fieldName}:J found; skipping."
                )
            } else {
                amoledLogger.info(
                    "Finished ${classDef.type}.${target.fieldName}:J (replaced=$replacedCount)."
                )
            }
        }
    }
}

@Suppress("unused")
val amoledThemePatch = patch(
    name = "AMOLED theme",
    description = "Forces Instagram dark theme surfaces to pure black (AMOLED).",
    default = true
) {
    compatibleWith(MetaCompatibilities.INSTAGRAM)

    dependsOn(amoledPrismColorsPatch)

    execute {
        // The bds_black reference Instafel writes only resolves if the resource
        // exists in the resource table, otherwise fall back to a literal black.
        val black = if (hasResourceId(ResourceType.COLOR, "bds_black")) {
            "@color/bds_black"
        } else {
            FALLBACK_BLACK
        }

        // 1) Patch every night mode colors values file, typically only
        //    res/values-night/colors.xml.
        val nightColorsFiles = listDecodableFiles("res/values-night*/colors.xml")
        for (path in nightColorsFiles) {
            resourceXml(path).use { colors ->
                for (name in AMOLED_NIGHT_COLORS) {
                    colors.root.children("color")
                        .firstOrNull { it.attribute("name") == name }
                        ?.let { colorElement ->
                            colorElement.text = black
                        }
                }
            }
        }

        // Keep existing override for prism black in default values if present.
        val defaultColorsFiles = listDecodableFiles("res/values/colors.xml")
        for (path in defaultColorsFiles) {
            resourceXml(path).use { colors ->
                colors.root.children("color")
                    .firstOrNull { it.attribute("name") == AMOLED_PRISM_BLACK }
                    ?.let { colorElement ->
                        colorElement.text = FALLBACK_BLACK
                    }
            }
        }

        // 2) Patch dark root background items in res/values/styles.xml and
        //    qualifier variants (res/values*/styles.xml). Skip cleanly with logs
        //    if a file, style, or item is missing.
        val stylesFiles = (
            listDecodableFiles("res/values/styles.xml") +
                listDecodableFiles("res/values*/styles.xml")
            ).distinct().sorted()

        if (stylesFiles.isEmpty()) {
            amoledLogger.warning("No decodable styles.xml files found under res/values*; skipping dark root styles.")
            return@execute
        }

        val updatedItems = mutableSetOf<Pair<String, String>>()
        val seenStyles = mutableSetOf<String>()

        for (path in stylesFiles) {
            resourceXml(path).use { stylesDoc ->
                for (styleElement in stylesDoc.root.children("style")) {
                    val styleName = styleElement.attribute("name") ?: continue
                    val targetItems = AMOLED_DARK_STYLES[styleName] ?: continue
                    seenStyles.add(styleName)

                    for (itemName in targetItems) {
                        val itemElement = styleElement.children("item")
                            .firstOrNull { it.attribute("name") == itemName }
                            ?: continue
                        itemElement.text = black
                        updatedItems.add(styleName to itemName)
                        amoledLogger.info("Updated $path: <style name=\"$styleName\"> -> $itemName = $black")
                    }
                }
            }
        }

        for ((styleName, itemNames) in AMOLED_DARK_STYLES) {
            if (styleName !in seenStyles) {
                amoledLogger.warning("Dark style '$styleName' not found in ${stylesFiles.size} styles.xml file(s); skipping.")
                continue
            }
            for (itemName in itemNames) {
                if ((styleName to itemName) !in updatedItems) {
                    amoledLogger.warning("Item '$itemName' not found in style '$styleName'; skipping.")
                }
            }
        }
    }
}
