/*
 * PawGram X — MobileConfig mapping file extractor and importer activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Bundle;
import android.provider.OpenableColumns;
import android.widget.LinearLayout;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

import app.pawjects.pawgram.extension.MCMappingFiles;
import app.pawjects.pawgram.extension.MCMappingFiles.MappingSource;
import app.pawjects.pawgram.extension.PawGramInit;
import app.pawjects.pawgram.extension.PawGramUi;
import app.pawjects.pawgram.extension.PawIcons;

/**
 * Inspect, extract, import, or clear {@code id_name_mapping.json} inside
 * {@code <filesDir>/mobileconfig/} alongside {@code mc_overrides.json}.
 */
public class PawGramMappingActivity extends Activity {

    private static final int REQUEST_IMPORT = 41;
    private static final int REQUEST_EXTRACT = 42;

    private PawGramUi ui;
    private MappingSource primarySource;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        ui = new PawGramUi(this);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(ui.background());

        root.addView(ui.pageTitle("Mapping File"));

        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        int side = ui.dp(16);
        content.setPadding(side, 0, side, side);

        primarySource = MCMappingFiles.inspectPrimaryMapping(this);
        boolean hasUserImport = MCMappingFiles.hasUserImport(this);

        content.addView(ui.sectionTitle("Detected sources"));
        if (primarySource == null) {
            content.addView(ui.tile(
                    PawIcons.Icon.INFO,
                    "Not found",
                    MCMappingFiles.MAPPING_FILE_NAME
                            + " should live inside " + MCMappingFiles.DIRECTORY
                            + "/ alongside mc_overrides.json",
                    false,
                    null));
        } else {
            content.addView(ui.tile(
                    primarySource.kind == MCMappingFiles.SourceKind.USER_IMPORT
                            ? PawIcons.Icon.CHECK_CIRCLE
                            : PawIcons.Icon.MAP,
                    primarySource.displayName,
                    primarySource.summaryLine(),
                    false,
                    v -> onExtractClicked()));
        }

        content.addView(ui.sectionTitle("Tools"));
        content.addView(ui.tile(
                PawIcons.Icon.EXPORT,
                "Extract mapping file",
                primarySource == null
                        ? "id_name_mapping.json not found in mobileconfig folder"
                        : "Save " + MCMappingFiles.MAPPING_FILE_NAME + " as JSON via document picker",
                primarySource != null,
                v -> onExtractClicked()));
        content.addView(ui.tile(
                PawIcons.Icon.IMPORT,
                "Import mapping file",
                "Save a JSON file as " + MCMappingFiles.DIRECTORY + "/"
                        + MCMappingFiles.MAPPING_FILE_NAME,
                true,
                v -> openImportPicker()));
        if (hasUserImport) {
            content.addView(ui.tile(
                    PawIcons.Icon.DELETE,
                    "Clear imported mapping",
                    "Remove custom " + MCMappingFiles.MAPPING_FILE_NAME
                            + " and revert to defaults",
                    false,
                    v -> confirmClearImport()));
        }

        content.addView(ui.sectionTitle("Actions"));
        content.addView(ui.tile(
                PawIcons.Icon.SHARE,
                "Share mapping summary",
                "Send status, size, and entry count for " + MCMappingFiles.MAPPING_FILE_NAME,
                true,
                v -> shareSummary()));
        content.addView(ui.tile(
                PawIcons.Icon.RESTART,
                "Restart app",
                "Reload Instagram after changing mapping files",
                false,
                v -> PawGramInit.restartApp(this)));

        root.addView(ui.pageContent(content));
        PawGramUi.applySystemBarInsets(root);
        setContentView(root);
    }

    private void onExtractClicked() {
        PawGramInit.safeRun(this, () -> {
            MappingSource current = MCMappingFiles.inspectPrimaryMapping(this);
            if (current == null) {
                PawGramInit.showToast(this,
                        MCMappingFiles.MAPPING_FILE_NAME + " not found in mobileconfig folder");
                return;
            }
            primarySource = current;
            Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("application/json");
            intent.putExtra(Intent.EXTRA_TITLE, MCMappingFiles.MAPPING_FILE_NAME);
            startActivityForResult(intent, REQUEST_EXTRACT);
        });
    }

    private void openImportPicker() {
        PawGramInit.safeRun(this, () -> {
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("application/json");
            intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"application/json", "*/*"});
            startActivityForResult(
                    Intent.createChooser(intent, "Select " + MCMappingFiles.MAPPING_FILE_NAME),
                    REQUEST_IMPORT);
        });
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (resultCode != RESULT_OK || data == null || data.getData() == null) {
            return;
        }
        Uri uri = data.getData();
        if (requestCode == REQUEST_EXTRACT) {
            PawGramInit.safeRun(this, () -> handleExtractUri(uri));
        } else if (requestCode == REQUEST_IMPORT) {
            PawGramInit.safeRun(this, () -> handleImportUri(uri));
        }
    }

    private void handleExtractUri(Uri uri) {
        String content = MCMappingFiles.readPrimaryMapping(this);
        if (content == null || content.isEmpty()) {
            PawGramInit.showToast(this,
                    MCMappingFiles.MAPPING_FILE_NAME + " not found in mobileconfig folder");
            return;
        }
        try (OutputStream out = getContentResolver().openOutputStream(uri)) {
            if (out == null) {
                showResult("Extract failed", "Could not open destination file.", false);
                return;
            }
            out.write(content.getBytes(StandardCharsets.UTF_8));
            out.flush();
            showResult("Mapping extracted",
                    MCMappingFiles.MAPPING_FILE_NAME + " was saved to the selected file.", false);
        } catch (Exception e) {
            showResult("Extract failed",
                    e.getMessage() == null || e.getMessage().isEmpty()
                            ? e.getClass().getSimpleName() : e.getMessage(),
                    false);
        }
    }

    private void handleImportUri(Uri uri) {
        String content = readUriText(uri);
        if (content == null) {
            showResult("Import failed",
                    "The selected file could not be read or exceeds 16 MB.", false);
            return;
        }
        String displayName = queryDisplayName(uri);
        String error = MCMappingFiles.importMapping(this, content, displayName);
        if (error != null) {
            showResult("Import failed", error, false);
            return;
        }
        showResult("Mapping imported",
                MCMappingFiles.MAPPING_FILE_NAME + " was saved to "
                        + MCMappingFiles.DIRECTORY + "/ alongside mc_overrides.json. "
                        + "Restart the app to apply it.",
                true);
    }

    private void confirmClearImport() {
        PawGramInit.safeRun(this, () -> new AlertDialog.Builder(this)
                .setTitle("Clear imported mapping")
                .setMessage("Remove the custom imported " + MCMappingFiles.MAPPING_FILE_NAME
                        + " file from " + MCMappingFiles.DIRECTORY + "/?")
                .setPositiveButton("Clear", (dialog, which) -> {
                    int removed = MCMappingFiles.clearUserImports(this);
                    showResult("Mapping cleared",
                            removed > 0
                                    ? "Removed " + removed + " imported mapping file(s). Restart to apply."
                                    : "No imported mapping files were found.",
                            removed > 0);
                })
                .setNegativeButton("Cancel", null)
                .show());
    }

    private void shareSummary() {
        PawGramInit.safeRun(this, () -> {
            String summary = MCMappingFiles.buildSummaryText(this);
            Intent intent = new Intent(Intent.ACTION_SEND);
            intent.setType("text/plain");
            intent.putExtra(Intent.EXTRA_SUBJECT, "PawGram Mapping Summary");
            intent.putExtra(Intent.EXTRA_TEXT, summary);
            startActivity(Intent.createChooser(intent, "Share mapping summary"));
        });
    }

    private String readUriText(Uri uri) {
        try (InputStream in = getContentResolver().openInputStream(uri)) {
            if (in == null) {
                return null;
            }
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int total = 0;
            int n;
            while ((n = in.read(buf)) >= 0) {
                total += n;
                if (total > MCMappingFiles.MAX_MAPPING_BYTES) {
                    return null;
                }
                out.write(buf, 0, n);
            }
            return new String(out.toByteArray(), StandardCharsets.UTF_8);
        } catch (Exception e) {
            return null;
        }
    }

    private String queryDisplayName(Uri uri) {
        try (Cursor cursor = getContentResolver().query(uri, null, null, null, null)) {
            if (cursor != null && cursor.moveToFirst()) {
                int idx = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (idx >= 0) {
                    return cursor.getString(idx);
                }
            }
        } catch (Exception ignored) {
        }
        return null;
    }

    private void showResult(String title, String message, boolean offerRestart) {
        PawGramInit.safeRun(this, () -> {
            AlertDialog.Builder builder = new AlertDialog.Builder(this)
                    .setTitle(title)
                    .setMessage(message)
                    .setPositiveButton(offerRestart ? "Restart app" : "OK",
                            offerRestart
                                    ? (d, w) -> PawGramInit.restartApp(this)
                                    : (d, w) -> recreate());
            if (offerRestart) {
                builder.setNegativeButton("Later", (d, w) -> recreate());
            }
            builder.show();
        });
    }
}
