/*
 * PawGram X — Remove ads.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.patches.meta

import app.morphe.patcher.patch.PatchException
import app.morphe.patcher.patch.patch
import app.morphe.patcher.util.returnEarly
import app.pawjects.pawgram.patches.shared.MetaCompatibilities

@Suppress("unused")
val removeAdsPatch = patch(
    name = "Remove ads",
    description = "Removes ads in Instagram by stopping the ad pod flow.",
    default = true
) {
    compatibleWith(MetaCompatibilities.INSTAGRAM)

    execute {
        // The ad pod tracker contains the "Is ad pod" string. Its helper decides
        // whether the ad pod is registered, so returning true skips the ad pod flow.
        val match = AdPodFingerprint.matchOrNull()
            ?: throw PatchException("Ad pod method did not match")
        if (match.method.returnType != "Z") {
            throw PatchException(
                "Unexpected ad pod method return type: ${match.method.returnType} (expected Z)"
            )
        }
        match.method.returnEarly(true)
    }
}
