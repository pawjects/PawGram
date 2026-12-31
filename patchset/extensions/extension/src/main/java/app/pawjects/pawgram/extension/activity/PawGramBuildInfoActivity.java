/*
 * PawGram X — build information and diagnostic export activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.widget.LinearLayout;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

import app.pawjects.pawgram.extension.PawGramDiagnostics;
import app.pawjects.pawgram.extension.PawGramEnv;
import app.pawjects.pawgram.extension.PawGramInit;
import app.pawjects.pawgram.extension.PawGramUi;
import app.pawjects.pawgram.extension.PawIcons;

/**
 * Build information and diagnostic bundle export for this patched build.
 */
public class PawGramBuildInfoActivity extends Activity {

    private static final int REQUEST_EXPORT_DIAGNOSTICS = 51;

    private PawGramUi ui;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        ui = new PawGramUi(this);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(ui.background());

        root.addView(ui.pageTitle("Build Information"));

        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        int side = ui.dp(16);
        content.setPadding(side, 0, side, side);

        content.addView(ui.sectionTitle("Build"));
        content.addView(ui.tile(PawIcons.Icon.TAG, "Build Tag", PawGramEnv.BUILD_TAG, false, null));
        content.addView(ui.tile(PawIcons.Icon.UPDATE, "Patch Version", PawGramEnv.PATCH_VERSION, false, null));
        content.addView(ui.tile(
                PawGramEnv.isClone(this) ? PawIcons.Icon.CLONE : PawIcons.Icon.CONFIG_FOLDER,
                "Installation Type",
                PawGramEnv.getInstallType(this),
                false,
                null));
        content.addView(ui.tile(PawIcons.Icon.DEVICE, "Package Name", getPackageName(), false, null));
        content.addView(ui.tile(PawIcons.Icon.GIT_BRANCH, "Instagram", PawGramEnv.getIgVersion(this)
                + " (" + PawGramEnv.getIgVersionCode(this) + ")", false, null));

        content.addView(ui.sectionTitle("Diagnostics"));
        content.addView(ui.tile(
                PawIcons.Icon.EXPORT,
                "Export diagnostic bundle",
                "Save JSON snapshot (build, device, MobileConfig counts, crash summary)",
                true,
                v -> startDiagnosticExport()));
        content.addView(ui.tile(
                PawIcons.Icon.SHARE,
                "Share diagnostic summary",
                "Send concise build and status summary",
                true,
                v -> shareDiagnosticSummary()));

        root.addView(ui.pageContent(content));
        PawGramUi.applySystemBarInsets(root);
        setContentView(root);
    }

    private void startDiagnosticExport() {
        PawGramInit.safeRun(this, () -> {
            Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("application/json");
            intent.putExtra(Intent.EXTRA_TITLE, PawGramDiagnostics.defaultFileName(this));
            startActivityForResult(intent, REQUEST_EXPORT_DIAGNOSTICS);
        });
    }

    private void shareDiagnosticSummary() {
        PawGramInit.safeRun(this, () -> {
            Intent intent = new Intent(Intent.ACTION_SEND);
            intent.setType("text/plain");
            intent.putExtra(Intent.EXTRA_SUBJECT, PawGramEnv.APP_NAME + " Diagnostic Summary");
            intent.putExtra(Intent.EXTRA_TEXT, PawGramDiagnostics.buildSummaryText(this));
            startActivity(Intent.createChooser(intent, "Share diagnostic summary"));
        });
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != REQUEST_EXPORT_DIAGNOSTICS || resultCode != RESULT_OK
                || data == null || data.getData() == null) {
            return;
        }
        Uri uri = data.getData();
        PawGramInit.safeRun(this, () -> {
            String json = PawGramDiagnostics.buildJson(this);
            try (OutputStream out = getContentResolver().openOutputStream(uri)) {
                if (out == null) {
                    PawGramInit.showToast(this, "Could not open destination file");
                    return;
                }
                out.write(json.getBytes(StandardCharsets.UTF_8));
                out.flush();
                PawGramInit.showToast(this, "Diagnostic bundle exported");
            } catch (Exception e) {
                PawGramInit.showToast(this, "Export failed: " + e.getClass().getSimpleName());
            }
        });
    }
}
