/*
 * PawGram X — extension environment constants.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension;

import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;

/**
 * Build information and repository metadata of the patch bundle.
 */
public class PawGramEnv {

    // ── Branding ────────────────────────────────────────────────────────────
    /** Display name of the menu. */
    public static final String APP_NAME = "PawGram";
    /** Project name used in about screens. */
    public static final String PROJECT_NAME = "PawGram";
    /** Stock Instagram package name used to distinguish cloned installs. */
    public static final String STOCK_INSTAGRAM_PACKAGE = "com.instagram.android";

    // ── Build information ───────────────────────────────────────────────────
    /**
     * Patch bundle version. Generated at extension build time from the Gradle
     * project version (see extensions/extension/build.gradle.kts).
     */
    public static final String PATCH_VERSION = BuildConfig.PATCH_VERSION;
    /** PawGram X build/release tag injected via -PpawgramBuildTag (defaults to "dev"). */
    public static final String BUILD_TAG = BuildConfig.PAWGRAM_BUILD_TAG;
    /** Default label when no Context is available. */
    public static final String INSTALL_TYPE = "Normal package";

    // ── Repository & Community links ────────────────────────────────────────
    public static final String REPO_OWNER = "pawjects";
    public static final String REPO_NAME = "PawGram";
    public static final String REPO_URL = "https://github.com/pawjects/PawGram";
    public static final String UPDATES_API_URL =
            "https://api.github.com/repos/skykoderhere/PawGramCI/releases/latest";
    public static final String DEVELOPER_URL = "https://t.me/pawjects";
    public static final String PAWDOWNLOADER_URL = "https://t.me/PawDownloaderRobot";
    public static final String INSTAFEL_URL = "https://github.com/mamiiblt/instafel";

    // ── About PawGram ───────────────────────────────────────────────────────
    public static final String CREDITS_TITLE = "Credits";
    public static final String CREDITS_URL = "https://pawgram-meow.vercel.app";
    public static final String CREDITS_TEXT =
            "PawGram is an independent project and is not affiliated with Meta or Instagram.";

    // ── Runtime state ───────────────────────────────────────────────────────
    private static String igVersion = null;
    private static String igVersionCode = null;

    /** Returns true when running inside a cloned package rather than stock Instagram. */
    public static boolean isClone(Context ctx) {
        if (ctx == null) {
            return false;
        }
        String pkg = ctx.getPackageName();
        return pkg != null && !STOCK_INSTAGRAM_PACKAGE.equals(pkg);
    }

    /** Returns a human-readable installation type label for Build Info and crash reports. */
    public static String getInstallType(Context ctx) {
        if (ctx == null) {
            return INSTALL_TYPE;
        }
        if (isClone(ctx)) {
            return "Clone package (" + ctx.getPackageName() + ")";
        }
        return INSTALL_TYPE;
    }

    /**
     * Instagram version of the APK the extension runs in, resolved at runtime
     * so the extension does not need to be rebuilt for app updates.
     */
    public static String getIgVersion(Context ctx) {
        if (igVersion == null) {
            igVersion = readPackageInfo(ctx, false);
        }
        return igVersion == null ? "unknown" : igVersion;
    }

    /**
     * Instagram version code of the APK the extension runs in.
     */
    public static String getIgVersionCode(Context ctx) {
        if (igVersionCode == null) {
            igVersionCode = readPackageInfo(ctx, true);
        }
        return igVersionCode == null ? "unknown" : igVersionCode;
    }

    /**
     * Reads the version name or version code of the host package.
     */
    private static String readPackageInfo(Context ctx, boolean versionCode) {
        try {
            PackageManager pm = ctx.getPackageManager();
            PackageInfo info = pm.getPackageInfo(ctx.getPackageName(), 0);
            if (versionCode) {
                long code = Build.VERSION.SDK_INT >= 28
                        ? info.getLongVersionCode()
                        : info.versionCode;
                return Long.toString(code);
            }
            return info.versionName;
        } catch (Exception e) {
            return null;
        }
    }

    private PawGramEnv() {
    }
}
