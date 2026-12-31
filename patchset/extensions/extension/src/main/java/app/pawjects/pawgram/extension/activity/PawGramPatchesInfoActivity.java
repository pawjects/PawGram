/*
 * PawGram X — applied patches activity.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension.activity;

import android.app.Activity;
import android.os.Bundle;
import android.widget.LinearLayout;

import org.json.JSONArray;
import org.json.JSONObject;

import app.pawjects.pawgram.extension.PawGramUi;
import app.pawjects.pawgram.extension.PawIcons;

/**
 * Shows the patches that were compiled into this build. The patch bundle
 * stores the list in a static field of this class at patch time.
 */
public class PawGramPatchesInfoActivity extends Activity {

    /**
     * A JSON array of {"name": ..., "description": ...} objects. The
     * "Add PawGram menu" patch fills it when the APK is built, so the list always
     * reflects the applied package patches.
     */
    public static String appliedPatchesJson = "[]";

    private PawGramUi ui;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        ui = new PawGramUi(this);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(ui.background());

        root.addView(ui.pageTitle("Applied package patches"));

        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        int side = ui.dp(16);
        content.setPadding(side, 0, side, side);

        try {
            JSONArray patches = new JSONArray(appliedPatchesJson);
            if (patches.length() == 0) {
                content.addView(ui.paragraph("No patch information available."));
            }
            for (int i = 0; i < patches.length(); i++) {
                JSONObject patch = patches.getJSONObject(i);
                String name = patch.optString("name", "Unknown patch");
                String description = patch.optString("description", "");
                content.addView(ui.tile(PawIcons.Icon.CHECK_CIRCLE, name, description, false, null));
            }
        } catch (Exception e) {
            content.addView(ui.paragraph("Failed to read the applied patches."));
        }

        root.addView(ui.pageContent(content));
        PawGramUi.applySystemBarInsets(root);
        setContentView(root);
    }
}
