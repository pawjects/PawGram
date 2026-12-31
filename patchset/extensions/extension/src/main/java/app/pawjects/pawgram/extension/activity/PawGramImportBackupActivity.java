/*
 * PawGram X — overrides backup import and export activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.widget.LinearLayout;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

import app.pawjects.pawgram.extension.MCOverrides;
import app.pawjects.pawgram.extension.PawGramInit;
import app.pawjects.pawgram.extension.PawGramUi;
import app.pawjects.pawgram.extension.PawIcons;

/**
 * Imports or exports a MobileConfig overrides backup: full replace, merge,
 * or save the active overrides to JSON.
 */
public class PawGramImportBackupActivity extends Activity {

    private static final int REQUEST_FULL_REPLACE = 15;
    private static final int REQUEST_MERGE = 22;
    private static final int REQUEST_EXPORT = 31;

    private static final int MAX_BACKUP_CHARS = 2 * 1024 * 1024;

    private PawGramUi ui;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        ui = new PawGramUi(this);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(ui.background());

        root.addView(ui.pageTitle("Config File Backup"));

        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        int side = ui.dp(16);
        content.setPadding(side, 0, side, side);

        content.addView(ui.paragraph(
                "Export your active MobileConfig overrides to JSON, or import a "
                        + "backup file into Instagram. Imported values become active "
                        + "after the app restarts.\n\n"
                        + "Instafel backups (with a \"backup\" wrapper) and plain "
                        + "overrides files are both accepted."));

        content.addView(ui.sectionTitle("Export"));
        content.addView(ui.tile(
                PawIcons.Icon.EXPORT, "Export backup",
                "Save active overrides to a JSON file", true,
                v -> openExportPicker()));

        content.addView(ui.sectionTitle("Import"));
        content.addView(ui.tile(
                PawIcons.Icon.IMPORT, "Full replace",
                "Replace all overrides with the backup file", true,
                v -> openPicker(REQUEST_FULL_REPLACE)));
        content.addView(ui.tile(
                PawIcons.Icon.MERGE, "Merge",
                "Add backup entries, keep the current ones", true,
                v -> openPicker(REQUEST_MERGE)));

        content.addView(ui.sectionTitle("Restore"));
        content.addView(ui.tile(
                PawIcons.Icon.RESTART, "Restore bundled overrides",
                "Undo imports; reinstall the patch bundle payload", false,
                v -> confirmRestore()));

        root.addView(ui.pageContent(content));
        PawGramUi.applySystemBarInsets(root);
        setContentView(root);
    }

    private void openPicker(int requestCode) {
        PawGramInit.safeRun(this, () -> {
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("*/*");
            startActivityForResult(
                    Intent.createChooser(intent, "Select backup JSON"), requestCode);
        });
    }

    private void openExportPicker() {
        PawGramInit.safeRun(this, () -> {
            Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("application/json");
            intent.putExtra(Intent.EXTRA_TITLE, "pawgram-mc-overrides.json");
            startActivityForResult(intent, REQUEST_EXPORT);
        });
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (resultCode != RESULT_OK || data == null || data.getData() == null) {
            return;
        }
        if (requestCode == REQUEST_EXPORT) {
            PawGramInit.safeRun(this, () -> handleExportFile(data.getData()));
        } else {
            PawGramInit.safeRun(this, () -> handlePickedFile(
                    requestCode, data.getData()));
        }
    }

    private void handleExportFile(Uri uri) {
        String json = MCOverrides.exportOverrides(this);
        if (json == null || json.isEmpty()) {
            showResult("Export failed", "No overrides were found to export.", null);
            return;
        }
        try (OutputStream out = getContentResolver().openOutputStream(uri)) {
            if (out == null) {
                showResult("Export failed", "Could not open the selected file.", null);
                return;
            }
            out.write(json.getBytes(StandardCharsets.UTF_8));
            out.flush();
            showResult("Backup exported",
                    "Your active MobileConfig overrides were saved to the selected file.",
                    null);
        } catch (Exception e) {
            showResult("Export failed",
                    e.getMessage() == null || e.getMessage().isEmpty()
                            ? e.getClass().getSimpleName() : e.getMessage(),
                    null);
        }
    }

    private void handlePickedFile(int requestCode, Uri uri) {
        String json = readText(uri);
        if (json == null) {
            showResult("Import failed", "The file could not be read.", null);
            return;
        }
        if (json.length() > MAX_BACKUP_CHARS) {
            showResult("Import failed", "The file is too large for a backup.", null);
            return;
        }

        boolean merge = requestCode == REQUEST_MERGE;
        String error = MCOverrides.importOverrides(this, json, merge);
        if (error != null) {
            showResult("Import failed", error, null);
            return;
        }

        showResult("Backup imported",
                (merge ? "Backup entries were merged into the current overrides "
                        + "(current values were kept)."
                        : "The overrides file was replaced with the backup.")
                        + "\n\nRestart the app to apply them.",
                this::restartApp);
    }

    private String readText(Uri uri) {
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(
                getContentResolver().openInputStream(uri)))) {
            StringBuilder content = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                content.append(line);
            }
            return content.toString();
        } catch (Exception e) {
            return null;
        }
    }

    private void confirmRestore() {
        PawGramInit.safeRun(this, () -> new AlertDialog.Builder(this)
                .setTitle("Restore bundled overrides")
                .setMessage("The imported overrides are removed and the payload "
                        + "bundled with this build is installed again.")
                .setPositiveButton("Restore", (dialog, which) -> {
                    boolean restored = MCOverrides.restoreBundled(this);
                    showResult(restored ? "Restored" : "Restore failed",
                            restored
                                    ? "The bundled overrides were installed. Restart "
                                    + "the app to apply them."
                                    : "The bundled overrides could not be restored.",
                            restored ? this::restartApp : null);
                })
                .setNegativeButton("Cancel", null)
                .show());
    }

    private void restartApp() {
        PawGramInit.restartApp(this);
    }

    private void showResult(String title, String message, Runnable positive) {
        PawGramInit.safeRun(this, () -> {
            AlertDialog.Builder builder = new AlertDialog.Builder(this)
                    .setTitle(title)
                    .setMessage(message)
                    .setPositiveButton(positive != null ? "Restart app" : "OK",
                            positive != null
                                    ? (dialog, which) -> positive.run()
                                    : null);
            if (positive != null) {
                builder.setNegativeButton("Later", null);
            }
            builder.show();
        });
    }
}
