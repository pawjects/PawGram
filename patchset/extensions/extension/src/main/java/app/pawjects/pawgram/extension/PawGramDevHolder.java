/*
 * PawGram X — developer options holder.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension;

import android.app.Activity;
import android.util.Log;

/**
 * Holds the Instagram main activity and user session for the current menu use.
 */
public class PawGramDevHolder {

    private static final String TAG = "PawGramMenu";

    private static Activity mainActivity;
    private static Object userSession;

    /** Called by the patch from the replaced home long click handler. */
    public static void set(Activity mainActivity, Object userSession) {
        PawGramDevHolder.mainActivity = mainActivity;
        PawGramDevHolder.userSession = userSession;
        Log.d(TAG, "PawGramDevHolder.set activity="
                + (mainActivity != null ? mainActivity.getClass().getSimpleName() : "null")
                + " session=" + (userSession != null ? userSession.getClass().getSimpleName() : "null"));
    }

    public static Activity getActivity() {
        return mainActivity;
    }

    public static Object getSession() {
        return userSession;
    }

    private PawGramDevHolder() {
    }
}
