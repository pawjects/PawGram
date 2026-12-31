/*
 * PawGram X — Config File & Mapping File Settings activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.os.Bundle;
import android.widget.LinearLayout;

import java.util.List;
import java.util.Locale;

import app.pawjects.pawgram.extension.MCMappingFiles;
import app.pawjects.pawgram.extension.MCOverrides;
import app.pawjects.pawgram.extension.PawGramInit;
import app.pawjects.pawgram.extension.PawGramUi;
import app.pawjects.pawgram.extension.PawIcons;

/**
 * Config file status, backup import/export, mapping file extractor/importer,
 * restore defaults, and quick restart.
 */
public class PawGramMiscActivity extends Activity {

    private PawGramUi ui;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        ui = new PawGramUi(this);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(ui.background());

        root.addView(ui.pageTitle("Config File Settings"));

        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        int side = ui.dp(16);
        content.setPadding(side, 0, side, side);

        boolean userImport = MCOverrides.isUserImportActive(this);
        int activeCount = MCOverrides.getActiveOverrideCount(this);
        long activeBytes = MCOverrides.getActiveOverrideSizeBytes(this);
        int bundledCount = MCOverrides.getBundledOverrideCount();

        List<MCMappingFiles.MappingSource> mappingSources = MCMappingFiles.discover(this);
        boolean hasCustomMapping = MCMappingFiles.hasUserImport(this);
        String mappingSubtitle = mappingSources.isEmpty()
                ? "No mapping files detected"
                : mappingSources.size() + " source(s)"
                        + (hasCustomMapping ? " \u2022 Custom import active" : "");

        content.addView(ui.sectionTitle("Status"));
        content.addView(ui.tile(
                PawIcons.Icon.CONFIG_FOLDER,
                userImport ? "Custom backup active" : "Bundled defaults active",
                activeCount + " overrides \u2022 " + formatBytes(activeBytes),
                false,
                null));
        content.addView(ui.tile(
                PawIcons.Icon.CHECK_CIRCLE,
                "Bundled payload",
                bundledCount + " curated overrides ready to restore",
                false,
                null));

        content.addView(ui.sectionTitle("Backup"));
        content.addView(ui.tile(
                PawIcons.Icon.IMPORT_EXPORT,
                "Import / export backup",
                "Restore overrides from a backup file or save the current ones",
                true,
                v -> openActivity(PawGramImportBackupActivity.class)));
        content.addView(ui.tile(
                PawIcons.Icon.SETTINGS,
                "Restore bundled overrides",
                "Reset to the default payload shipped with this build",
                false,
                v -> confirmRestore()));

        content.addView(ui.sectionTitle("Mapping File"));
        content.addView(ui.tile(
                PawIcons.Icon.MAP,
                "Mapping file tools",
                mappingSubtitle,
                true,
                v -> openActivity(PawGramMappingActivity.class)));

        content.addView(ui.sectionTitle("Actions"));
        content.addView(ui.tile(
                PawIcons.Icon.RESTART,
                "Restart app",
                "Reload Instagram to apply MobileConfig changes",
                false,
                v -> PawGramInit.restartApp(this)));

        root.addView(ui.pageContent(content));
        PawGramUi.applySystemBarInsets(root);
        setContentView(root);
    }

    private void confirmRestore() {
        PawGramInit.safeRun(this, () -> new AlertDialog.Builder(this)
                .setTitle("Restore bundled overrides")
                .setMessage("Remove any imported overrides and reinstall the default "
                        + "payload bundled with this build?")
                .setPositiveButton("Restore", (dialog, which) -> {
                    boolean restored = MCOverrides.restoreBundled(this);
                    if (restored) {
                        new AlertDialog.Builder(this)
                                .setTitle("Restored")
                                .setMessage("Bundled overrides were restored. Restart the app to apply them.")
                                .setPositiveButton("Restart app", (d, w) -> PawGramInit.restartApp(this))
                                .setNegativeButton("Later", (d, w) -> recreate())
                                .show();
                    } else {
                        PawGramInit.showToast(this, "Could not restore bundled overrides");
                    }
                })
                .setNegativeButton("Cancel", null)
                .show());
    }

    private static String formatBytes(long bytes) {
        if (bytes < 1024L) {
            return bytes + " B";
        }
        return String.format(Locale.US, "%.1f KB", bytes / 1024.0);
    }

    private void openActivity(Class<? extends Activity> activityClass) {
        PawGramInit.safeRun(this, () -> startActivity(new Intent(this, activityClass)));
    }
}
