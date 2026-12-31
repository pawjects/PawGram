/*
 * PawGram X — crash viewer activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.widget.LinearLayout;

import org.json.JSONArray;
import org.json.JSONObject;

import app.pawjects.pawgram.extension.PawGramCrashManager;
import app.pawjects.pawgram.extension.PawGramEnv;
import app.pawjects.pawgram.extension.PawGramInit;
import app.pawjects.pawgram.extension.PawGramUi;
import app.pawjects.pawgram.extension.PawIcons;

/**
 * Shows one saved crash report.
 */
public class PawGramCrashViewerActivity extends Activity {

    private PawGramUi ui;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            ui = new PawGramUi(this);

            int index = getIntent() != null ? getIntent().getIntExtra("index", -1) : -1;

            LinearLayout root = new LinearLayout(this);
            root.setOrientation(LinearLayout.VERTICAL);
            root.setBackgroundColor(ui.background());

            root.addView(ui.pageTitle("Crash report"));

            LinearLayout content = new LinearLayout(this);
            content.setOrientation(LinearLayout.VERTICAL);
            int side = ui.dp(16);
            content.setPadding(side, 0, side, side);

            JSONArray logs = PawGramCrashManager.getLogs(this);
            if (logs != null && index >= 0 && index < logs.length()) {
                try {
                    JSONObject log = logs.getJSONObject(index);
                    renderReport(content, log, index);
                } catch (Exception e) {
                    content.addView(ui.tile(
                            PawIcons.Icon.INFO,
                            "Failed to read report",
                            e.getClass().getSimpleName(),
                            false,
                            null));
                }
            } else {
                content.addView(ui.tile(
                        PawIcons.Icon.INFO,
                        "Report not found",
                        "It may have been deleted already",
                        false,
                        null));
            }

            root.addView(ui.pageContent(content));
            PawGramUi.applySystemBarInsets(root);
            setContentView(root);
        } catch (Throwable t) {
            PawGramInit.reportError(this, t);
            PawGramInit.showToast(this, "Viewer error: " + t.getClass().getSimpleName());
            finish();
        }
    }

    private void renderReport(LinearLayout content, JSONObject log, int index) {
        String date = safeOpt(log, "date", "unknown");

        content.addView(ui.sectionTitle("Environment"));

        JSONObject appData = log.optJSONObject("appData");
        if (appData != null) {
            String buildTag = safeOpt(appData, "build_tag", "");
            String patchVer = safeOpt(appData, "patch_ver", "unknown");
            String igVer = safeOpt(appData, "ig_ver", "unknown") + " ("
                    + safeOpt(appData, "ig_ver_code", "unknown") + ")";
            String installType = safeOpt(appData, "itype", "unknown");

            if (!buildTag.isEmpty()) {
                content.addView(ui.tile(PawIcons.Icon.TAG, "Build Tag", buildTag, false, null));
            }
            content.addView(ui.tile(PawIcons.Icon.UPDATE, "Patch version", patchVer, false, null));
            content.addView(ui.tile(PawIcons.Icon.GIT_BRANCH, "Instagram", igVer, false, null));
            content.addView(ui.tile(PawIcons.Icon.CONFIG_FOLDER, "Installation type", installType, false, null));
        }

        JSONObject deviceData = log.optJSONObject("deviceData");
        if (deviceData != null) {
            String deviceInfo = safeOpt(deviceData, "brand", "unknown") + " "
                    + safeOpt(deviceData, "model", "unknown")
                    + " (Android " + safeOpt(deviceData, "aver", "?")
                    + ", SDK " + safeOpt(deviceData, "sdk", "?") + ")";
            content.addView(ui.tile(PawIcons.Icon.DEVICE, "Device", deviceInfo, false, null));
        }

        content.addView(ui.tile(PawIcons.Icon.INFO, "Recorded at", date, false, null));

        JSONObject crashData = log.optJSONObject("crashData");
        String trace = "";
        if (crashData != null) {
            String excClass = safeOpt(crashData, "class", "Unknown");
            String excMsg = safeOpt(crashData, "msg", "");
            trace = safeOpt(crashData, "trace", "");

            content.addView(ui.sectionTitle("Exception"));
            content.addView(ui.tile(PawIcons.Icon.CRASH_LOGS, excClass,
                    excMsg.isEmpty() ? "No exception message" : excMsg, false, null));

            content.addView(ui.sectionTitle("Stack trace"));
            content.addView(ui.monospaceBlock(trace));
        }

        String fullReport = formatReport(log);
        String finalTrace = trace;

        content.addView(ui.sectionTitle("Actions"));
        content.addView(ui.tile(
                PawIcons.Icon.COPY_DEBUG,
                "Copy full report",
                "Copy environment info and stack trace",
                false,
                v -> copyToClipboard("PawGram Crash Report", fullReport, "Crash report copied")));

        if (!finalTrace.isEmpty()) {
            content.addView(ui.tile(
                    PawIcons.Icon.DEVELOPER,
                    "Copy stack trace",
                    "Copy raw stack trace only",
                    false,
                    v -> copyToClipboard("PawGram Stack Trace", finalTrace, "Stack trace copied")));
        }

        content.addView(ui.tile(
                PawIcons.Icon.SHARE,
                "Share report",
                "Send this crash report as text",
                true,
                v -> shareReport(fullReport)));

        content.addView(ui.destructiveTile(
                PawIcons.Icon.DELETE,
                "Delete this report",
                "Remove this saved crash entry",
                v -> confirmDeleteOne(index)));
    }

    private void confirmDeleteOne(int index) {
        PawGramInit.safeRun(this, () -> new AlertDialog.Builder(this)
                .setTitle("Delete this crash report?")
                .setMessage("This report will be permanently removed.")
                .setPositiveButton("Delete", (dialog, which) -> {
                    if (PawGramCrashManager.removeReportAt(this, index)) {
                        PawGramInit.showToast(this, "Report deleted");
                        finish();
                    } else {
                        PawGramInit.showToast(this, "Could not delete report");
                    }
                })
                .setNegativeButton("Cancel", null)
                .show());
    }

    private void copyToClipboard(String label, String text, String toastMessage) {
        PawGramInit.safeRun(this, () -> {
            ClipboardManager cb = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            if (cb == null) {
                PawGramInit.showToast(this, "Clipboard unavailable");
                return;
            }
            cb.setPrimaryClip(ClipData.newPlainText(label, text));
            PawGramInit.showToast(this, toastMessage);
        });
    }

    private void shareReport(String reportText) {
        PawGramInit.safeRun(this, () -> {
            Intent intent = new Intent(Intent.ACTION_SEND);
            intent.setType("text/plain");
            intent.putExtra(Intent.EXTRA_SUBJECT, PawGramEnv.APP_NAME + " Crash Report");
            intent.putExtra(Intent.EXTRA_TEXT, reportText);
            startActivity(Intent.createChooser(intent, "Share crash report"));
        });
    }

    /** Formats a crash log JSON entry as plain text for copy and share actions. */
    public static String formatReport(JSONObject log) {
        StringBuilder sb = new StringBuilder(PawGramEnv.APP_NAME + " Crash Report\n");
        if (log == null) {
            return sb.toString();
        }
        JSONObject appData = log.optJSONObject("appData");
        if (appData != null) {
            String buildTag = safeOpt(appData, "build_tag", "");
            if (!buildTag.isEmpty()) {
                sb.append("Build tag: ").append(buildTag).append('\n');
            }
            sb.append("Patch version: ").append(safeOpt(appData, "patch_ver", "unknown")).append('\n')
                    .append("Instagram: ").append(safeOpt(appData, "ig_ver", "unknown"))
                    .append(" (").append(safeOpt(appData, "ig_ver_code", "unknown")).append(")\n")
                    .append("Installation type: ").append(safeOpt(appData, "itype", "unknown")).append('\n');
        }
        JSONObject deviceData = log.optJSONObject("deviceData");
        if (deviceData != null) {
            sb.append("Device: ").append(safeOpt(deviceData, "brand", "unknown"))
                    .append(' ').append(safeOpt(deviceData, "model", "unknown"))
                    .append(" (Android ").append(safeOpt(deviceData, "aver", "?"))
                    .append(", SDK ").append(safeOpt(deviceData, "sdk", "?")).append(")\n");
        }
        sb.append("Date: ").append(safeOpt(log, "date", "unknown")).append('\n');

        JSONObject crashData = log.optJSONObject("crashData");
        if (crashData != null) {
            String excClass = safeOpt(crashData, "class", "Unknown");
            String excMsg = safeOpt(crashData, "msg", "");
            String trace = safeOpt(crashData, "trace", "");
            sb.append('\n').append(excClass);
            if (!excMsg.isEmpty()) {
                sb.append(": ").append(excMsg);
            }
            if (!trace.isEmpty()) {
                sb.append('\n').append(trace);
            }
        }
        return sb.toString();
    }

    private static String safeOpt(JSONObject obj, String key, String fallback) {
        if (obj == null || !obj.has(key) || obj.isNull(key)) {
            return fallback;
        }
        String value = obj.optString(key, fallback);
        return value == null ? fallback : value;
    }
}
