/*
 * PawGram X — extension initialization.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.widget.Toast;

import app.pawjects.pawgram.extension.activity.PawGramMenuActivity;

/**
 * Entry points that PawGram X patches call from Instagram bytecode.
 */
public class PawGramInit {

    private static final String TAG = "PawGramMenu";

    private static Context ctx;

    /**
     * Called by the "Add PawGram menu" patch from Application.onCreate of the
     * app shell.
     */
    public static void init(Context context) {
        ctx = context;
        Log.d(TAG, "PawGramInit.init called with "
                + (context != null ? context.getClass().getName() : "null"));

        Thread.UncaughtExceptionHandler previous =
                Thread.getDefaultUncaughtExceptionHandler();
        if (previous instanceof PawGramCrashManager.PawGramCrashHandler) {
            Log.d(TAG, "PawGramCrashHandler already installed");
            return;
        }
        Thread.setDefaultUncaughtExceptionHandler(
                new PawGramCrashManager.PawGramCrashHandler(context));
        Log.d(TAG, "PawGramCrashHandler installed");
    }

    /** Returns the cached application context, or null before init runs. */
    public static Context getContext() {
        return ctx;
    }

    /** Opens the main PawGram menu activity. */
    public static void startPawGramMenu() {
        startPawGramMenu(null);
    }

    /**
     * Opens the main PawGram menu activity, preferring the given context and
     * falling back to the one stored by {@link #init(Context)}.
     */
    public static void startPawGramMenu(Context context) {
        Context base = context != null ? context : ctx;
        if (base == null) {
            Log.e(TAG, "startPawGramMenu aborted: no context available");
            return;
        }
        Log.d(TAG, "Launching PawGramMenuActivity via " + base.getClass().getName());
        Intent intent = new Intent(base, PawGramMenuActivity.class);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        base.startActivity(intent);
    }

    /** Restarts the whole app process. */
    public static void restartApp(Activity activity) {
        if (activity == null) {
            Log.e(TAG, "restartApp aborted: activity is null");
            return;
        }
        Intent intent = activity.getPackageManager()
                .getLaunchIntentForPackage(activity.getPackageName());
        if (intent == null) {
            Log.e(TAG, "restartApp aborted: launch intent is null for "
                    + activity.getPackageName());
            return;
        }
        Log.d(TAG, "Restarting app package " + activity.getPackageName());
        intent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP
                | Intent.FLAG_ACTIVITY_NEW_TASK
                | Intent.FLAG_ACTIVITY_CLEAR_TASK);

        activity.startActivity(intent);
        Runtime.getRuntime().exit(0);
    }

    /**
     * Reports a non-fatal error from patch-injected code into the in-app
     * crash reports without crashing the host app.
     */
    public static void reportError(Context context, Throwable throwable) {
        if (throwable != null) {
            Log.e(TAG, "reportError: " + throwable.getClass().getSimpleName()
                    + (throwable.getMessage() != null ? " - " + throwable.getMessage() : ""),
                    throwable);
        }
        try {
            new PawGramCrashManager(context).saveLog(throwable);
        } catch (Exception saveFailure) {
            Log.e(TAG, "Failed to persist crash log", saveFailure);
        }
    }

    /**
     * Runs a menu action, reporting any failure into the in-app crash reports
     * and as a toast naming the cause instead of crashing the app.
     */
    public static void safeRun(Context context, Runnable action) {
        try {
            action.run();
        } catch (Throwable t) {
            Log.e(TAG, "Menu action failed", t);
            reportError(context, t);
            showToast(context, "Menu error: " + t.getClass().getSimpleName());
        }
    }

    /** Shows a short toast on the UI thread. */
    public static void showToast(Context context, String message) {
        if (context == null || message == null) {
            return;
        }
        if (Looper.myLooper() == Looper.getMainLooper()) {
            Toast.makeText(context, message, Toast.LENGTH_SHORT).show();
        } else {
            new Handler(Looper.getMainLooper()).post(
                    () -> Toast.makeText(context, message, Toast.LENGTH_SHORT).show());
        }
    }

    private PawGramInit() {
    }
}
