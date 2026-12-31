/*
 * PawGram X — Remove snooze warning.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.patches.meta

import app.morphe.patcher.extensions.InstructionExtensions.replaceInstruction
import app.morphe.patcher.patch.PatchException
import app.morphe.patcher.patch.patch
import app.pawjects.pawgram.patches.shared.MetaCompatibilities
import com.android.tools.smali.dexlib2.iface.instruction.TwoRegisterInstruction

@Suppress("unused")
val removeSnoozeWarningPatch = patch(
    name = "Remove snooze warning",
    description = "Removes the \"build expired\" snooze warning dialog that alpha builds show.",
    default = true
) {
    compatibleWith(MetaCompatibilities.INSTAGRAM)

    execute {
        // The lockout duration is calculated as "days since the build release",
        // converted to int right before the dogfooding eligibility controller is
        // constructed. Overriding the converted value with 0 makes the app treat
        // the build as freshly released, so the snooze dialog never appears.
        val match = DogfoodingLockoutFingerprint.matchOrNull()
            ?: throw PatchException("Dogfooding lockout method did not match")
        val longToIntMatch = match.instructionMatches.lastOrNull()
            ?: throw PatchException("Dogfooding long-to-int instruction not found")
        val register = (longToIntMatch.instruction as? TwoRegisterInstruction)?.registerA
            ?: throw PatchException("Unexpected dogfooding instruction format: ${longToIntMatch.instruction.opcode}")

        // const/4 can only address registers v0-v15; use const for any wider
        // register so the patch stays valid on future builds.
        val replacement = if (register < 16) {
            "const/4 v$register, 0x0"
        } else {
            "const v$register, 0x0"
        }

        match.method.replaceInstruction(longToIntMatch.index, replacement)
    }
}
