/*
 * PawGram X — main settings menu activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.widget.LinearLayout;

import app.pawjects.pawgram.extension.PawGramCrashManager;
import app.pawjects.pawgram.extension.PawGramDevHolder;
import app.pawjects.pawgram.extension.PawGramEnv;
import app.pawjects.pawgram.extension.PawGramHomeSheet;
import app.pawjects.pawgram.extension.PawGramInit;
import app.pawjects.pawgram.extension.PawGramUi;
import app.pawjects.pawgram.extension.PawIcons;

/**
 * The main PawGram settings menu.
 */
public class PawGramMenuActivity extends Activity {

    private PawGramUi ui;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            ui = new PawGramUi(this);

            LinearLayout root = new LinearLayout(this);
            root.setOrientation(LinearLayout.VERTICAL);
            root.setBackgroundColor(ui.background());

            root.addView(ui.pageTitle(PawGramEnv.APP_NAME));

            LinearLayout content = new LinearLayout(this);
            content.setOrientation(LinearLayout.VERTICAL);
            int side = ui.dp(16);
            content.setPadding(side, 0, side, side);

            String crashSubtitle = crashSummarySubtitle();

            content.addView(ui.tile(
                    PawIcons.Icon.DEVELOPER,
                    "Developer options",
                    "Open internal Instagram employee menu",
                    true,
                    v -> openDeveloperOptions()));

            content.addView(ui.tile(
                    PawIcons.Icon.CRASH_LOGS,
                    "Crash logs",
                    crashSubtitle,
                    true,
                    v -> openActivity(PawGramCrashReportsActivity.class)));

            content.addView(ui.tile(
                    PawIcons.Icon.CONFIG_FOLDER,
                    "Config File Settings",
                    "Backups and MobileConfig mapping tools",
                    true,
                    v -> openActivity(PawGramMiscActivity.class)));

            // ── General ─────────────────────────────────────────────────────
            content.addView(ui.sectionTitle("General"));

            content.addView(ui.tile(
                    PawIcons.Icon.TAG,
                    "Build info",
                    PawGramEnv.BUILD_TAG + " \u2022 " + PawGramEnv.getIgVersion(this)
                            + " \u2022 Diagnostics export",
                    true,
                    v -> openActivity(PawGramBuildInfoActivity.class)));

            content.addView(ui.tile(
                    PawIcons.Icon.INFO,
                    "About " + PawGramEnv.PROJECT_NAME,
                    "Project info, credits, and links",
                    true,
                    v -> openActivity(PawGramAboutActivity.class)));

            root.addView(ui.pageContent(content));
            PawGramUi.applySystemBarInsets(root);
            setContentView(root);

            root.setOnClickListener(v -> finish());
            content.setOnClickListener(v -> finish());
        } catch (Throwable t) {
            PawGramInit.reportError(this, t);
            PawGramInit.showToast(this, "Menu error: " + t.getClass().getSimpleName());
            finish();
        }
    }

    private void openDeveloperOptions() {
        PawGramInit.safeRun(this, () -> {
            Activity feed = PawGramDevHolder.getActivity();
            if (feed == null || feed.isFinishing() || feed.isDestroyed()) {
                PawGramInit.showToast(this,
                        "Open the home feed, then try Developer options again");
                return;
            }

            finish();

            Handler handler = new Handler(Looper.getMainLooper());
            int[] attempts = {0};
            Runnable[] retry = new Runnable[1];
            retry[0] = () -> {
                if (feed.isFinishing() || feed.isDestroyed()) {
                    return;
                }
                if (feed.hasWindowFocus()) {
                    PawGramInit.safeRun(feed,
                            () -> new PawGramHomeSheet(feed).openDeveloperOptions());
                } else if (++attempts[0] < 6) {
                    handler.postDelayed(retry[0], 200);
                } else {
                    PawGramInit.showToast(feed, "Could not open developer options");
                }
            };
            handler.postDelayed(retry[0], 250);
        });
    }

    private String crashSummarySubtitle() {
        try {
            org.json.JSONArray logs = PawGramCrashManager.getLogs(this);
            int count = logs == null ? 0 : logs.length();
            if (count <= 0) {
                return "No crashes recorded";
            }
            return count == 1 ? "1 saved report" : count + " saved reports";
        } catch (Throwable ignored) {
            return "View saved crash reports";
        }
    }

    private void openActivity(Class<? extends Activity> activityClass) {
        PawGramInit.safeRun(this, () -> startActivity(new Intent(this, activityClass)));
    }

    /** Opens a web page in the browser, used by the about screens. */
    public static void openUrl(Activity activity, String url) {
        activity.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
    }
}
