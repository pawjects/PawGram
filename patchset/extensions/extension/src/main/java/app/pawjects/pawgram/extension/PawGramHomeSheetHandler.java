/*
 * PawGram X — home sheet handler.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension;

import android.app.Activity;
import android.content.Context;
import android.util.Log;
import android.view.View;

/**
 * Replaces the Instagram home button long click listener.
 */
public class PawGramHomeSheetHandler implements View.OnLongClickListener {

    private static final String TAG = "PawGramMenu";

    private final Activity mainAppActivity;

    public PawGramHomeSheetHandler(Context context) {
        this.mainAppActivity = context instanceof Activity ? (Activity) context : null;
        if (this.mainAppActivity != null) {
            Log.d(TAG, "PawGramHomeSheetHandler attached to "
                    + this.mainAppActivity.getClass().getName());
        } else {
            Log.e(TAG, "PawGramHomeSheetHandler attached with non-Activity context: "
                    + (context != null ? context.getClass().getName() : "null"));
        }
    }

    @Override
    public boolean onLongClick(View view) {
        if (mainAppActivity == null) {
            Log.e(TAG, "onLongClick aborted: mainAppActivity is null");
            return false;
        }

        try {
            Log.d(TAG, "Home long press triggered, opening PawGram menu sheet");
            new PawGramHomeSheet(mainAppActivity).buildAndShowDialog();
        } catch (Throwable t) {
            Log.e(TAG, "Failed to open PawGram menu sheet", t);
            PawGramInit.reportError(mainAppActivity, t);
            PawGramInit.showToast(mainAppActivity,
                    "Menu error: " + t.getClass().getSimpleName());
        }
        return true;
    }
}
