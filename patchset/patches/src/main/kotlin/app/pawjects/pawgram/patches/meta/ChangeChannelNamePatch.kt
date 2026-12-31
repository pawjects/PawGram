/*
 * PawGram X — Change channel name.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.patches.meta

import app.morphe.patcher.extensions.InstructionExtensions.getInstruction
import app.morphe.patcher.extensions.InstructionExtensions.replaceInstruction
import app.morphe.patcher.patch.PatchException
import app.morphe.patcher.patch.patch
import app.morphe.patcher.patch.stringOption
import app.pawjects.pawgram.patches.shared.MetaCompatibilities
import com.android.tools.smali.dexlib2.iface.instruction.OneRegisterInstruction

private const val DEFAULT_CHANNEL_NAME = "PawGram"

@Suppress("unused")
val changeChannelNamePatch = patch(
    name = "Change channel name",
    description = "Replaces the release channel name (NONE, ALPHA, BETA, PROD) shown in the developer options UI.",
    default = false
) {
    compatibleWith(MetaCompatibilities.INSTAGRAM)

    val channelName by stringOption(
        key = "channelName",
        default = DEFAULT_CHANNEL_NAME,
        title = "Channel name",
        description = "The name shown in place of the release channel."
    )

    execute {
        // The four channel names are built in the <clinit> of the release channel
        // enum. Every occurrence is replaced, so each channel is displayed with
        // the patched name.
        val rawName = channelName?.takeIf { it.isNotBlank() } ?: DEFAULT_CHANNEL_NAME
        val escapedName = rawName
            .replace("\\", "\\\\")
            .replace("\"", "\\\"")
            .replace("\n", "\\n")
            .replace("\r", "\\r")

        val match = ChannelNameFingerprint.matchOrNull()
            ?: throw PatchException("Release channel enum did not match")
        val stringMatches = match.stringMatches
        if (stringMatches.isEmpty()) {
            throw PatchException("No release channel strings found to replace")
        }

        for (stringMatch in stringMatches) {
            val instruction = match.method.getInstruction<OneRegisterInstruction>(stringMatch.index)
            match.method.replaceInstruction(
                stringMatch.index,
                "const-string v${instruction.registerA}, \"$escapedName\""
            )
        }
    }
}
