/*
 * PawGram X — crash reports list activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.app.AlertDialog;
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
 * Lists the saved crash reports.
 */
public class PawGramCrashReportsActivity extends Activity {

    private PawGramUi ui;
    private LinearLayout content;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            ui = new PawGramUi(this);

            LinearLayout root = new LinearLayout(this);
            root.setOrientation(LinearLayout.VERTICAL);
            root.setBackgroundColor(ui.background());

            root.addView(ui.pageTitle("Crash logs"));

            content = new LinearLayout(this);
            content.setOrientation(LinearLayout.VERTICAL);
            int side = ui.dp(16);
            content.setPadding(side, 0, side, side);

            root.addView(ui.pageContent(content));
            PawGramUi.applySystemBarInsets(root);
            setContentView(root);
            renderReports();
        } catch (Throwable t) {
            PawGramInit.reportError(this, t);
            PawGramInit.showToast(this, "Crash logs error: " + t.getClass().getSimpleName());
            finish();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (content != null && ui != null) {
            renderReports();
        }
    }

    private void renderReports() {
        content.removeAllViews();

        JSONArray logs = PawGramCrashManager.getLogs(this);
        int count = logs == null ? 0 : logs.length();
        if (count <= 0) {
            content.addView(ui.tile(
                    PawIcons.Icon.CHECK_CIRCLE,
                    "No crash reports saved",
                    "Uncaught crashes will be recorded here automatically",
                    false,
                    null));
            return;
        }

        content.addView(ui.sectionTitle(
                count == 1 ? "Saved reports (1)" : "Saved reports (" + count + ")"));

        for (int i = count - 1; i >= 0; i--) {
            try {
                JSONObject log = logs.optJSONObject(i);
                if (log == null) {
                    continue;
                }
                JSONObject crashData = log.optJSONObject("crashData");
                String rawClass = crashData != null
                        ? crashData.optString("class", "Unknown") : "Unknown";
                String shortClass = shortenClassName(rawClass);
                String msg = crashData != null && !crashData.isNull("msg")
                        ? crashData.optString("msg", "").trim() : "";
                String date = log.optString("date", "");
                String subtitle = buildSubtitle(date, msg);
                int index = i;
                content.addView(ui.tile(
                        PawIcons.Icon.CRASH_LOGS,
                        shortClass,
                        subtitle,
                        true,
                        v -> openViewer(index)));
            } catch (Exception e) {
                e.printStackTrace();
            }
        }

        content.addView(ui.sectionTitle("Actions"));

        JSONObject latest = logs.optJSONObject(count - 1);
        if (latest != null) {
            String latestText = PawGramCrashViewerActivity.formatReport(latest);
            content.addView(ui.tile(
                    PawIcons.Icon.SHARE,
                    "Share latest report",
                    "Send the most recent crash report as text",
                    true,
                    v -> shareLatest(latestText)));
        }

        content.addView(ui.destructiveTile(
                PawIcons.Icon.DELETE,
                "Delete all reports",
                "Clear all " + count + (count == 1 ? " saved log" : " saved logs"),
                v -> confirmDeleteAll(count)));
    }

    private void confirmDeleteAll(int count) {
        PawGramInit.safeRun(this, () -> new AlertDialog.Builder(this)
                .setTitle("Delete all crash reports?")
                .setMessage("This will permanently remove " + count
                        + (count == 1 ? " saved report." : " saved reports."))
                .setPositiveButton("Delete", (dialog, which) -> {
                    PawGramCrashManager.removeReports(this);
                    PawGramInit.showToast(this, "Reports deleted");
                    renderReports();
                })
                .setNegativeButton("Cancel", null)
                .show());
    }

    private void shareLatest(String reportText) {
        PawGramInit.safeRun(this, () -> {
            Intent intent = new Intent(Intent.ACTION_SEND);
            intent.setType("text/plain");
            intent.putExtra(Intent.EXTRA_SUBJECT, PawGramEnv.APP_NAME + " Crash Report");
            intent.putExtra(Intent.EXTRA_TEXT, reportText);
            startActivity(Intent.createChooser(intent, "Share crash report"));
        });
    }

    private void openViewer(int index) {
        PawGramInit.safeRun(this, () -> {
            Intent intent = new Intent(this, PawGramCrashViewerActivity.class);
            intent.putExtra("index", index);
            startActivity(intent);
        });
    }

    private static String shortenClassName(String rawClass) {
        if (rawClass == null || rawClass.isEmpty()) {
            return "Unknown";
        }
        int dot = rawClass.lastIndexOf('.');
        return dot >= 0 && dot + 1 < rawClass.length()
                ? rawClass.substring(dot + 1) : rawClass;
    }

    private static String buildSubtitle(String date, String msg) {
        String snippet = msg == null ? "" : msg.replace('\n', ' ').trim();
        if (snippet.length() > 72) {
            snippet = snippet.substring(0, 69) + "...";
        }
        if (date != null && !date.isEmpty() && !snippet.isEmpty()) {
            return date + " \u2022 " + snippet;
        }
        if (date != null && !date.isEmpty()) {
            return date;
        }
        return snippet.isEmpty() ? "Tap to inspect stack trace" : snippet;
    }
}
