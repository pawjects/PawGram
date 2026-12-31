/*
 * PawGram X — Add PawGram menu.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 *
 * Ships the PawGram UI as a merged extension (`extensions/extension.mpe`) and
 * wires it up at patch time:
 *
 *   - Application.onCreate of the app shell initializes the extension,
 *   - the home long press listener opens the PawGram quick menu sheet,
 *   - the quick menu "Developer options" entry uses the app's own
 *     FragmentNavigator code recovered from UserDetailFragment,
 *   - the manifest receives all PawGram menu activities (including Mapping File),
 *   - the "Applied package patches" screen receives the patch list.
 *
 * This file is part of PawGram X, licensed under the GNU General Public
 * License version 3. https://www.gnu.org/licenses/gpl-3.0.html
 */

package app.pawjects.pawgram.patches.meta

import app.morphe.patcher.extensions.InstructionExtensions.addInstruction
import app.morphe.patcher.extensions.InstructionExtensions.addInstructions
import app.morphe.patcher.extensions.InstructionExtensions.getInstruction
import app.morphe.patcher.extensions.InstructionExtensions.instructions
import app.morphe.patcher.extensions.InstructionExtensions.removeInstructions
import app.morphe.patcher.extensions.InstructionExtensions.replaceInstruction
import app.morphe.patcher.patch.PatchException
import app.morphe.patcher.patch.classDefByOrNull
import app.morphe.patcher.patch.patch
import app.morphe.patcher.patch.resourceXml
import app.morphe.patcher.util.addFreeRegisters
import app.morphe.patcher.util.proxy.mutableTypes.encodedValue.MutableStringEncodedValue
import app.pawjects.pawgram.patches.shared.MetaCompatibilities
import com.android.tools.smali.dexlib2.Opcode
import com.android.tools.smali.dexlib2.iface.instruction.FiveRegisterInstruction
import com.android.tools.smali.dexlib2.iface.instruction.Instruction
import com.android.tools.smali.dexlib2.iface.instruction.OneRegisterInstruction
import com.android.tools.smali.dexlib2.iface.instruction.ReferenceInstruction
import com.android.tools.smali.dexlib2.iface.instruction.RegisterRangeInstruction
import com.android.tools.smali.dexlib2.iface.reference.FieldReference
import com.android.tools.smali.dexlib2.iface.reference.MethodReference
import com.android.tools.smali.dexlib2.iface.reference.StringReference
import com.android.tools.smali.dexlib2.iface.value.StringEncodedValue

private const val EXTENSION_PREFIX = "Lapp/pawjects/pawgram/extension/"
private const val PAWGRAM_INIT_CLASS = "Lapp/pawjects/pawgram/extension/PawGramInit;"
private const val PAWGRAM_DEV_HOLDER_CLASS = "Lapp/pawjects/pawgram/extension/PawGramDevHolder;"
private const val PAWGRAM_HOME_SHEET_CLASS = "Lapp/pawjects/pawgram/extension/PawGramHomeSheet;"
private const val PAWGRAM_HOME_SHEET_HANDLER_CLASS = "Lapp/pawjects/pawgram/extension/PawGramHomeSheetHandler;"
private const val IG_MAIN_ACTIVITY_TYPE = "Lcom/instagram/mainactivity/InstagramMainActivity;"
private const val USER_SESSION_TYPE = "Lcom/instagram/common/session/UserSession;"
private const val QUICK_EXPERIMENT_FRAGMENT_TYPE =
    "Lcom/instagram/debug/quickexperiment/QuickExperimentCategoriesFragment;"
private const val FRAGMENT_ACTIVITY_TYPE = "Landroidx/fragment/app/FragmentActivity;"

private const val PAWGRAM_ACTIVITY_THEME = "@android:style/Theme.Material.NoActionBar"

private val PAWGRAM_ACTIVITIES = listOf(
    "app.pawjects.pawgram.extension.activity.PawGramMenuActivity",
    "app.pawjects.pawgram.extension.activity.PawGramAboutActivity",
    "app.pawjects.pawgram.extension.activity.PawGramPatchesInfoActivity",
    "app.pawjects.pawgram.extension.activity.PawGramBuildInfoActivity",
    "app.pawjects.pawgram.extension.activity.PawGramMiscActivity",
    "app.pawjects.pawgram.extension.activity.PawGramImportBackupActivity",
    "app.pawjects.pawgram.extension.activity.PawGramMappingActivity",
    "app.pawjects.pawgram.extension.activity.PawGramCrashReportsActivity",
    "app.pawjects.pawgram.extension.activity.PawGramCrashViewerActivity"
)

private val APPLIED_PATCHES = listOf(
    "Remove ads" to "Removes ads in Instagram by stopping the ad pod flow.",
    "Remove snooze warning" to "Removes the \"build expired\" snooze warning dialog that alpha builds show.",
    "Unlock developer options" to "Unlocks the employee options (developer options) menu.",
    "AMOLED theme" to "Forces Instagram dark theme surfaces to pure black (AMOLED).",
    "Change channel name" to "Replaces the release channel name (NONE, ALPHA, BETA, PROD) shown in the developer options UI.",
    "Add PawGram menu" to "Adds the PawGram menu: long press the home feed to open quick actions, Config File Settings, Mapping File tools, and PawGram Settings.",
    "Clone app" to "Changes package name, permissions, and provider authorities so PawGram installs alongside stock Instagram."
)

private fun MethodReference.smaliText(): String =
    "$definingClass->${name}(${parameterTypes.joinToString("")})$returnType"

private fun String.smaliLiteral(): String =
    "\"" + replace("\\", "\\\\").replace("\"", "\\\"") + "\""

private fun jsonEscape(value: String): String =
    value.replace("\\", "\\\\")
        .replace("\"", "\\\"")
        .replace("\n", "\\n")
        .replace("\r", "\\r")
        .replace("\t", "\\t")

private fun isExtensionReferenced(method: com.android.tools.smali.dexlib2.iface.Method): Boolean =
    method.instructions.any { instruction ->
        when (val reference = (instruction as? ReferenceInstruction)?.reference) {
            is MethodReference -> reference.definingClass.startsWith(EXTENSION_PREFIX)
            is StringReference -> reference.string.contains(EXTENSION_PREFIX)
            else -> false
        }
    }

@Suppress("unused")
val addPawGramMenuPatch = patch(
    name = "Add PawGram menu",
    description = "Adds the PawGram menu: long press the home feed to open quick actions and PawGram Settings.",
    default = true
) {
    compatibleWith(MetaCompatibilities.INSTAGRAM)

    extendWith("extensions/extension.mpe")

    execute {
        // ---------------------------------------------------------------
        // Manifest: declare all PawGram menu activities with a self-contained theme.
        // ---------------------------------------------------------------
        resourceXml("AndroidManifest.xml").use { manifest ->
            val application = manifest.elements("application").firstOrNull()
                ?: throw PatchException("Could not find the <application> element in the manifest")

            for (activity in PAWGRAM_ACTIVITIES) {
                val declared = application.children("activity")
                    .firstOrNull { it.attribute("android:name") == activity }
                if (declared == null) {
                    application.appendChild("activity") {
                        setAttribute("android:name", activity)
                        setAttribute("android:exported", "false")
                        setAttribute("android:theme", PAWGRAM_ACTIVITY_THEME)
                    }
                } else {
                    declared.setAttribute("android:exported", "false")
                    declared.setAttribute("android:theme", PAWGRAM_ACTIVITY_THEME)
                }
            }
        }

        // ---------------------------------------------------------------
        // Init: inject PawGramInit.init right after Application.onCreate super call.
        // ---------------------------------------------------------------
        InstagramAppShellOnCreateFingerprint.matchOrNull()?.let { appShellMatch ->
            val method = appShellMatch.method
            val alreadyInjected = method.instructions.any { instruction ->
                val reference = (instruction as? ReferenceInstruction)?.reference
                reference is MethodReference && reference.definingClass == PAWGRAM_INIT_CLASS
            }
            if (!alreadyInjected) {
                val superCallIndex = appShellMatch.instructionMatches.first().index
                val superCall = method.getInstruction<Instruction>(superCallIndex)
                val contextRegister = when (superCall) {
                    is FiveRegisterInstruction -> superCall.registerC
                    is RegisterRangeInstruction -> superCall.startRegister
                    else -> throw PatchException(
                        "Unexpected invoke format of Application.onCreate: ${superCall.opcode}"
                    )
                }

                val invocation = if (contextRegister < 16) {
                    "invoke-static {v$contextRegister}, $PAWGRAM_INIT_CLASS->init(Landroid/content/Context;)V"
                } else {
                    "invoke-static/range {v$contextRegister .. v$contextRegister}, $PAWGRAM_INIT_CLASS->init(Landroid/content/Context;)V"
                }
                method.addInstruction(superCallIndex + 1, invocation)
            }
        } ?: throw PatchException("InstagramAppShell.onCreate did not match")

        // ---------------------------------------------------------------
        // Home long press: replace the listener body.
        // ---------------------------------------------------------------
        val longClickMatch = HomeLongClickFingerprint.matchOrNull()
        if (longClickMatch == null) {
            val listenerClass = classDefByOrNull { classDef ->
                classDef.interfaces.contains("Landroid/view/View${'$'}OnLongClickListener;") &&
                        classDef.fields.any { it.type == IG_MAIN_ACTIVITY_TYPE } &&
                        classDef.fields.any { it.type == USER_SESSION_TYPE }
            }
            val listenerMethod = listenerClass?.methods?.firstOrNull { it.name == "onLongClick" }
            if (listenerClass == null || listenerMethod == null ||
                !isExtensionReferenced(listenerMethod)
            ) {
                throw PatchException("Home long click listener did not match")
            }
        } else {
            val classDef = longClickMatch.classDef
            val activityField = classDef.fields.first { it.type == IG_MAIN_ACTIVITY_TYPE }.name
            val sessionField = classDef.fields.first { it.type == USER_SESSION_TYPE }.name
            val classType = classDef.type

            val method = longClickMatch.method
            val registerCount = method.implementation?.registerCount
                ?: throw PatchException("Home long click method has no implementation")
            val (targetMethod, addedInstructions) = if (registerCount < 6) {
                method.addFreeRegisters(6 - registerCount)
            } else {
                method to 0
            }
            val p1Reg = targetMethod.implementation!!.registerCount - 1
            if (p1Reg > 15) {
                throw PatchException(
                    "Home long click parameters exceed the 4-bit invoke limit: p1=v$p1Reg"
                )
            }
            targetMethod.removeInstructions(
                addedInstructions,
                targetMethod.instructions.count() - addedInstructions
            )
            targetMethod.addInstructions(
                addedInstructions,
                """
                iget-object v0, p0, $classType->$activityField:$IG_MAIN_ACTIVITY_TYPE
                iget-object v1, p0, $classType->$sessionField:$USER_SESSION_TYPE
                invoke-static {v0, v1}, $PAWGRAM_DEV_HOLDER_CLASS->set(Landroid/app/Activity;Ljava/lang/Object;)V
                new-instance v2, $PAWGRAM_HOME_SHEET_HANDLER_CLASS
                invoke-direct {v2, v0}, $PAWGRAM_HOME_SHEET_HANDLER_CLASS-><init>(Landroid/content/Context;)V
                invoke-interface {v2, p1}, Landroid/view/View${'$'}OnLongClickListener;->onLongClick(Landroid/view/View;)Z
                move-result v0
                return v0
                """.trimIndent()
            )
        }

        // ---------------------------------------------------------------
        // Developer options: fill openDeveloperOptions using FragmentNavigator.
        // ---------------------------------------------------------------
        val navigatorMatch = UserDetailNavigatorFingerprint.matchOrNull()
            ?: throw PatchException("UserDetailFragment navigator call did not match")

        val navigatorCall = navigatorMatch.instructionMatches.first()
        val addMethodReference = navigatorCall.methodReference
        val navigatorType = addMethodReference.definingClass

        val containerInstructions = navigatorMatch.method.instructions.toList()
        val addCallIndex = navigatorCall.index

        val transitionReference = containerInstructions
            .drop(addCallIndex + 1)
            .firstNotNullOfOrNull { instruction ->
                ((instruction as? ReferenceInstruction)?.reference as? MethodReference)
                    ?.takeIf { it.definingClass == navigatorType && it.name != "<init>" }
            }
            ?: throw PatchException("Navigator transition method not found")

        val constructorParameterTypes =
            containerInstructions.take(addCallIndex).lastOrNull { instruction ->
                val reference = (instruction as? ReferenceInstruction)?.reference as? MethodReference
                reference != null &&
                        reference.definingClass == navigatorType &&
                        reference.name == "<init>"
            }
                ?.let { (it as ReferenceInstruction).reference as MethodReference }
                ?.parameterTypes
                ?: classDefByOrNull(navigatorType)?.methods
                    ?.firstOrNull { method ->
                        method.name == "<init>" &&
                                method.parameterTypes.size == 2 &&
                                method.parameterTypes[0] == FRAGMENT_ACTIVITY_TYPE
                    }
                    ?.parameterTypes
                ?: throw PatchException("Navigator constructor not found")

        if (constructorParameterTypes.size != 2 ||
            constructorParameterTypes[0] != FRAGMENT_ACTIVITY_TYPE
        ) {
            throw PatchException(
                "Unsupported navigator constructor: ${constructorParameterTypes.joinToString("")}"
            )
        }
        val sessionType = constructorParameterTypes[1]

        val sheetMatch = PawGramHomeSheetOpenDeveloperOptionsFingerprint.matchOrNull()
            ?: throw PatchException("openDeveloperOptions placeholder did not match")

        val placeholder = sheetMatch.method
        val placeholderRegisterCount = placeholder.implementation?.registerCount
            ?: throw PatchException("openDeveloperOptions has no implementation")
        val (method, addedInstructions) = if (placeholderRegisterCount < 7) {
            placeholder.addFreeRegisters(7 - placeholderRegisterCount)
        } else {
            placeholder to 0
        }
        val p0Reg = method.implementation!!.registerCount - 1
        if (p0Reg > 15) {
            throw PatchException(
                "openDeveloperOptions p0 exceeds the 4-bit invoke limit: p0=v$p0Reg"
            )
        }
        method.removeInstructions(
            addedInstructions,
            method.instructions.count() - addedInstructions
        )
        method.addInstructions(
            addedInstructions,
            """
            invoke-static {}, $PAWGRAM_DEV_HOLDER_CLASS->getActivity()Landroid/app/Activity;
            move-result-object v0
            invoke-static {}, $PAWGRAM_DEV_HOLDER_CLASS->getSession()Ljava/lang/Object;
            move-result-object v1
            check-cast v0, $FRAGMENT_ACTIVITY_TYPE
            check-cast v1, $sessionType
            new-instance v2, $QUICK_EXPERIMENT_FRAGMENT_TYPE
            invoke-direct {v2}, $QUICK_EXPERIMENT_FRAGMENT_TYPE-><init>()V
            new-instance v3, $navigatorType
            invoke-direct {v3, v0, v1}, ${navigatorType}-><init>(${constructorParameterTypes.joinToString("")})V
            invoke-virtual {v3, v2}, ${addMethodReference.smaliText()}
            invoke-virtual {v3}, ${transitionReference.smaliText()}
            invoke-virtual {p0}, $PAWGRAM_HOME_SHEET_CLASS->dismissSheetDialog()V
            return-void
            """.trimIndent()
        )

        // ---------------------------------------------------------------
        // Applied patches JSON injection into PawGramPatchesInfoActivity.
        // ---------------------------------------------------------------
        val infoMatch = PawGramPatchesInfoClassFingerprint.matchOrNull()
            ?: throw PatchException("PawGramPatchesInfoActivity did not match")

        val infoClass = infoMatch.classDef
        val jsonField = infoClass.fields.firstOrNull { it.name == "appliedPatchesJson" }
            ?: throw PatchException("appliedPatchesJson field not found")

        val patchesJson = "[" + APPLIED_PATCHES.joinToString(",") { (name, description) ->
            """{"name":"${jsonEscape(name)}","description":"${jsonEscape(description)}"}"""
        } + "]"

        when (val initialValue = jsonField.initialValue) {
            is MutableStringEncodedValue -> initialValue.setValue(patchesJson)
            is StringEncodedValue -> jsonField.setInitialValue(
                MutableStringEncodedValue(initialValue).apply { setValue(patchesJson) }
            )
            else -> replaceClinitPlaceholder(infoClass, patchesJson)
        }
    }
}

private fun replaceClinitPlaceholder(
    infoClass: app.morphe.patcher.util.proxy.mutableTypes.MutableClass,
    patchesJson: String
) {
    val clinitMethod = infoClass.methods.firstOrNull { it.name == "<clinit>" }
        ?: throw PatchException("appliedPatchesJson placeholder not found")

    val infoClassType = "Lapp/pawjects/pawgram/extension/activity/PawGramPatchesInfoActivity;"
    val sputIndex = clinitMethod.instructions.indexOfFirst { instruction ->
        instruction.opcode == Opcode.SPUT_OBJECT && run {
            val reference = (instruction as? ReferenceInstruction)?.reference as? FieldReference
            reference?.definingClass == infoClassType &&
                    reference.name == "appliedPatchesJson" &&
                    reference.type == "Ljava/lang/String;"
        }
    }
    if (sputIndex < 1) {
        throw PatchException("appliedPatchesJson placeholder not found")
    }

    val constInstruction = clinitMethod.getInstruction<OneRegisterInstruction>(sputIndex - 1)
    if (constInstruction.opcode != Opcode.CONST_STRING &&
        constInstruction.opcode != Opcode.CONST_STRING_JUMBO
    ) {
        throw PatchException("appliedPatchesJson placeholder not found")
    }

    clinitMethod.replaceInstruction(
        sputIndex - 1,
        "const-string v${constInstruction.registerA}, ${patchesJson.smaliLiteral()}"
    )
}
