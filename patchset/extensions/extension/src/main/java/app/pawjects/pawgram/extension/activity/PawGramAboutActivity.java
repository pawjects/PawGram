/*
 * PawGram X — About PawGram activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.widget.LinearLayout;
import android.widget.TextView;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

import app.pawjects.pawgram.extension.PawGramEnv;
import app.pawjects.pawgram.extension.PawGramInit;
import app.pawjects.pawgram.extension.PawGramUi;
import app.pawjects.pawgram.extension.PawIcons;

/**
 * About PawGram: links, bot, debug info copy, update check, Instafel credit,
 * and build footer.
 */
public class PawGramAboutActivity extends Activity {

    private PawGramUi ui;
    private boolean checkingUpdates;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        ui = new PawGramUi(this);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(ui.background());

        root.addView(ui.pageTitle("About " + PawGramEnv.PROJECT_NAME));

        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        int side = ui.dp(16);
        content.setPadding(side, 0, side, side);

        // ── Community & Links ───────────────────────────────────────────────
        content.addView(ui.sectionTitle("About Developer"));
        content.addView(ui.tile(
                PawIcons.Icon.TELEGRAM, "@" + PawGramEnv.REPO_OWNER,
                "Telegram Channel", true,
                v -> PawGramMenuActivity.openUrl(this, PawGramEnv.DEVELOPER_URL)));
        content.addView(ui.tile(
                PawIcons.Icon.DOWNLOAD_BOT, "PawDownloader Bot",
                "@PawDownloaderRobot", true,
                v -> PawGramMenuActivity.openUrl(this, PawGramEnv.PAWDOWNLOADER_URL)));
        content.addView(ui.tile(
                PawIcons.Icon.WEBSITE, "PawGram Website",
                PawGramEnv.CREDITS_URL, true,
                v -> PawGramMenuActivity.openUrl(this, PawGramEnv.CREDITS_URL)));

        // ── Repository & Tools ──────────────────────────────────────────────
        content.addView(ui.sectionTitle("Repository"));
        content.addView(ui.tile(
                PawIcons.Icon.GIT_BRANCH, PawGramEnv.REPO_OWNER + "/" + PawGramEnv.REPO_NAME,
                PawGramEnv.REPO_URL, true,
                v -> PawGramMenuActivity.openUrl(this, PawGramEnv.REPO_URL)));
        content.addView(ui.tile(
                PawIcons.Icon.UPDATE, "Check for updates",
                "Build " + PawGramEnv.BUILD_TAG, true,
                v -> checkForUpdates()));
        content.addView(ui.tile(
                PawIcons.Icon.COPY_DEBUG, "Copy Debug Info",
                "Copy build, Instagram, and device details", true,
                v -> copyDebugInfo()));

        // ── Credits (Instafel only) ─────────────────────────────────────────
        content.addView(ui.sectionTitle(PawGramEnv.CREDITS_TITLE));
        content.addView(ui.tile(
                PawIcons.Icon.INFO, "Based on Instafel by mamiiblt (MIT License)",
                PawGramEnv.INSTAFEL_URL, true,
                v -> PawGramMenuActivity.openUrl(this, PawGramEnv.INSTAFEL_URL)));
        content.addView(ui.paragraph(PawGramEnv.CREDITS_TEXT));

        // ── Footer ──────────────────────────────────────────────────────────
        TextView footer = new TextView(this);
        footer.setText("Build " + PawGramEnv.BUILD_TAG + " \u2022 Base " + PawGramEnv.getIgVersion(this));
        footer.setTextColor(ui.subTextColor());
        footer.setTextSize(12);
        footer.setGravity(Gravity.CENTER);
        footer.setPadding(ui.dp(12), ui.dp(20), ui.dp(12), ui.dp(8));
        content.addView(footer);

        root.addView(ui.pageContent(content));
        PawGramUi.applySystemBarInsets(root);
        setContentView(root);
    }

    private void copyDebugInfo() {
        PawGramInit.safeRun(this, () -> {
            String abi = (Build.SUPPORTED_ABIS != null && Build.SUPPORTED_ABIS.length > 0)
                    ? Build.SUPPORTED_ABIS[0] : "unknown";
            String densityBucket = densityBucket();

            StringBuilder sb = new StringBuilder();
            sb.append("PawGram X: ").append(PawGramEnv.BUILD_TAG).append('\n');
            sb.append("Instagram: ").append(PawGramEnv.getIgVersion(this))
                    .append(" (").append(PawGramEnv.getIgVersionCode(this)).append(")\n");
            sb.append("Package: ").append(getPackageName()).append('\n');
            sb.append("Install Type: ").append(PawGramEnv.getInstallType(this)).append('\n');
            sb.append("Android: ").append(Build.VERSION.RELEASE)
                    .append(" (SDK ").append(Build.VERSION.SDK_INT).append(")\n");
            sb.append("ABI: ").append(abi).append(" \u2022 ").append(densityBucket);

            String patches = formatAppliedPatches();
            if (!patches.isEmpty()) {
                sb.append("\nPatches: ").append(patches);
            }

            ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            if (cm != null) {
                cm.setPrimaryClip(ClipData.newPlainText("PawGram Debug Info", sb.toString()));
                PawGramInit.showToast(this, "Debug info copied");
            } else {
                PawGramInit.showToast(this, "Clipboard unavailable");
            }
        });
    }

    private String densityBucket() {
        DisplayMetrics dm = getResources().getDisplayMetrics();
        int dpi = dm.densityDpi;
        if (dpi <= DisplayMetrics.DENSITY_LOW) return "ldpi";
        if (dpi <= DisplayMetrics.DENSITY_MEDIUM) return "mdpi";
        if (dpi <= DisplayMetrics.DENSITY_HIGH) return "hdpi";
        if (dpi <= DisplayMetrics.DENSITY_XHIGH) return "xhdpi";
        if (dpi <= DisplayMetrics.DENSITY_XXHIGH) return "xxhdpi";
        if (dpi <= DisplayMetrics.DENSITY_XXXHIGH) return "xxxhdpi";
        return dpi + "dpi";
    }

    private static String formatAppliedPatches() {
        try {
            String raw = PawGramPatchesInfoActivity.appliedPatchesJson;
            if (raw == null || raw.trim().isEmpty()) {
                return "";
            }
            JSONArray arr = new JSONArray(raw);
            if (arr.length() == 0) {
                return "";
            }
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < arr.length(); i++) {
                JSONObject obj = arr.optJSONObject(i);
                if (obj == null) continue;
                String name = obj.optString("name", "").trim();
                if (name.isEmpty()) continue;
                if (out.length() > 0) out.append(", ");
                out.append(name);
            }
            return out.toString();
        } catch (Throwable t) {
            return "";
        }
    }

    private void checkForUpdates() {
        if (checkingUpdates) {
            return;
        }
        checkingUpdates = true;
        Handler main = new Handler(Looper.getMainLooper());
        new Thread(() -> {
            HttpURLConnection conn = null;
            try {
                URL url = new URL(PawGramEnv.UPDATES_API_URL);
                conn = (HttpURLConnection) url.openConnection();
                conn.setRequestMethod("GET");
                conn.setConnectTimeout(8000);
                conn.setReadTimeout(8000);
                conn.setRequestProperty("Accept", "application/vnd.github+json");
                conn.setRequestProperty("User-Agent", "PawGramX");

                int code = conn.getResponseCode();
                if (code < 200 || code >= 300) {
                    main.post(() -> finishUpdateError("Couldn't check for updates"));
                    return;
                }

                StringBuilder body = new StringBuilder();
                try (BufferedReader reader = new BufferedReader(
                        new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {
                    String line;
                    while ((line = reader.readLine()) != null) {
                        body.append(line);
                    }
                }

                JSONObject release = new JSONObject(body.toString());
                String latestTag = release.optString("tag_name", "").trim();
                String releaseUrl = release.optString(
                        "html_url", "https://github.com/skykoderhere/PawGramCI/releases");

                boolean newer = isNewerVersion(latestTag, PawGramEnv.BUILD_TAG);
                main.post(() -> {
                    checkingUpdates = false;
                    if (isFinishing() || isDestroyed()) {
                        return;
                    }
                    if (latestTag.isEmpty()) {
                        PawGramInit.showToast(this, "Couldn't check for updates");
                        return;
                    }
                    if (!newer) {
                        new AlertDialog.Builder(this)
                                .setTitle("Up to date")
                                .setMessage("You're running PawGram X " + PawGramEnv.BUILD_TAG
                                        + " (latest: " + latestTag + ").")
                                .setPositiveButton("OK", null)
                                .show();
                        return;
                    }
                    new AlertDialog.Builder(this)
                            .setTitle("Update available")
                            .setMessage("Latest: " + latestTag + "\nInstalled: " + PawGramEnv.BUILD_TAG)
                            .setPositiveButton("Open release", (d, w) ->
                                    PawGramInit.safeRun(this, () ->
                                            PawGramMenuActivity.openUrl(this, releaseUrl)))
                            .setNegativeButton("Later", null)
                            .show();
                });
            } catch (Throwable t) {
                main.post(() -> finishUpdateError("Couldn't check for updates"));
            } finally {
                if (conn != null) {
                    conn.disconnect();
                }
            }
        }).start();
    }

    private void finishUpdateError(String message) {
        checkingUpdates = false;
        if (!isFinishing() && !isDestroyed()) {
            PawGramInit.showToast(this, message);
        }
    }

    private static boolean isNewerVersion(String latestRaw, String currentRaw) {
        if (latestRaw == null || latestRaw.trim().isEmpty()) {
            return false;
        }
        if (currentRaw == null || currentRaw.trim().isEmpty()
                || "dev".equalsIgnoreCase(currentRaw.trim())) {
            return true;
        }
        if (latestRaw.trim().equalsIgnoreCase(currentRaw.trim())) {
            return false;
        }
        String latest = normalizeVersion(latestRaw);
        String current = normalizeVersion(currentRaw);
        if (latest.isEmpty() || current.isEmpty()) {
            return !latestRaw.trim().equalsIgnoreCase(currentRaw.trim());
        }
        String[] lp = latest.split("\\.");
        String[] cp = current.split("\\.");
        int max = Math.max(lp.length, cp.length);
        for (int i = 0; i < max; i++) {
            int lv = i < lp.length ? parseIntSafe(lp[i]) : 0;
            int cv = i < cp.length ? parseIntSafe(cp[i]) : 0;
            if (lv != cv) {
                return lv > cv;
            }
        }
        return false;
    }

    private static String normalizeVersion(String raw) {
        String s = raw.trim().toLowerCase();
        s = s.replaceFirst("^(pawgramx?[-_]?|v)+", "");
        int dash = s.indexOf('-');
        if (dash >= 0) {
            s = s.substring(0, dash);
        }
        return s.trim();
    }

    private static int parseIntSafe(String part) {
        try {
            return Integer.parseInt(part.replaceAll("[^0-9]", ""));
        } catch (NumberFormatException e) {
            return 0;
        }
    }
}
