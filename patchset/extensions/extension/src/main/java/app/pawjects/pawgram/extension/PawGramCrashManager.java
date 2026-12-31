/*
 * PawGram X — crash logging.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension;

import android.content.Context;
import android.os.Build;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * Saves and reads crash reports as a JSON log file under {@code pawgram_files/},
 * transparently migrating any existing reports from the legacy {@code mp_update_files/} path.
 */
public class PawGramCrashManager {

    private static final String LOG_FOLDER = "pawgram_files";
    private static final String LOG_FILE = "pawgram_crashlogs.json";

    private static final String LEGACY_LOG_FOLDER = "mp_update_files";
    private static final String LEGACY_LOG_FILE = "mp_crashlogs.json";

    /** Installed as the default uncaught exception handler by the init patch. */
    public static class PawGramCrashHandler implements Thread.UncaughtExceptionHandler {
        private final Context ctx;
        private final Thread.UncaughtExceptionHandler previous;

        public PawGramCrashHandler(Context ctx) {
            this.ctx = ctx;
            this.previous = Thread.getDefaultUncaughtExceptionHandler();
        }

        @Override
        public void uncaughtException(Thread thread, Throwable throwable) {
            try {
                new PawGramCrashManager(ctx).saveLog(throwable);
            } catch (Exception ignored) {
            }
            if (previous != null) {
                previous.uncaughtException(thread, throwable);
            }
        }
    }

    private final Context ctx;

    public PawGramCrashManager(Context ctx) {
        this.ctx = ctx;
    }

    private File logFile() {
        File root = ctx.getExternalFilesDir(null);
        File folder = new File(root, LOG_FOLDER);
        if (!folder.exists()) {
            folder.mkdirs();
        }
        return new File(folder, LOG_FILE);
    }

    private File legacyLogFile() {
        File root = ctx.getExternalFilesDir(null);
        return new File(new File(root, LEGACY_LOG_FOLDER), LEGACY_LOG_FILE);
    }

    /** Migrates legacy crash logs once when the new file does not yet exist. */
    private void migrateLegacyIfPresent() {
        try {
            File target = logFile();
            if (target.isFile() && target.length() > 0) {
                return;
            }
            File legacy = legacyLogFile();
            if (!legacy.isFile() || legacy.length() == 0) {
                return;
            }
            JSONArray legacyLogs = readArray(legacy);
            if (legacyLogs == null || legacyLogs.length() == 0) {
                return;
            }
            writeArray(target, legacyLogs);
            legacy.delete();
            File legacyDir = legacy.getParentFile();
            if (legacyDir != null && legacyDir.isDirectory()) {
                String[] remaining = legacyDir.list();
                if (remaining == null || remaining.length == 0) {
                    legacyDir.delete();
                }
            }
        } catch (Exception ignored) {
        }
    }

    public void saveLog(Throwable throwable) {
        try {
            JSONObject logObject = new JSONObject();

            JSONObject appData = new JSONObject();
            appData.put("patch_ver", PawGramEnv.PATCH_VERSION);
            appData.put("build_tag", PawGramEnv.BUILD_TAG);
            appData.put("ig_ver", PawGramEnv.getIgVersion(ctx));
            appData.put("ig_ver_code", PawGramEnv.getIgVersionCode(ctx));
            appData.put("itype", PawGramEnv.getInstallType(ctx));
            logObject.put("appData", appData);

            JSONObject deviceData = new JSONObject();
            deviceData.put("aver", Build.VERSION.RELEASE);
            deviceData.put("sdk", Build.VERSION.SDK_INT);
            deviceData.put("model", Build.MODEL);
            deviceData.put("brand", Build.BRAND);
            deviceData.put("product", Build.PRODUCT);
            logObject.put("deviceData", deviceData);

            JSONObject crashData = new JSONObject();
            crashData.put("msg", throwable.getMessage() == null ? JSONObject.NULL : throwable.getMessage());
            crashData.put("trace", Log.getStackTraceString(throwable));
            crashData.put("class", throwable.getClass().getName());
            logObject.put("crashData", crashData);

            SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy HH:mm:ss", Locale.getDefault());
            logObject.put("date", sdf.format(new Date()));

            addLogIntoCrashFile(logObject);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static JSONArray getLogs(Context ctx) {
        try {
            PawGramCrashManager manager = new PawGramCrashManager(ctx);
            manager.migrateLegacyIfPresent();
            File file = manager.logFile();
            if (!file.exists()) {
                file.createNewFile();
                return new JSONArray("[]");
            }
            return readArray(file);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    public static void removeReports(Context ctx) {
        try {
            PawGramCrashManager manager = new PawGramCrashManager(ctx);
            File file = manager.logFile();
            if (file.exists()) {
                file.delete();
                file.createNewFile();
            }
            File legacy = manager.legacyLogFile();
            if (legacy.exists()) {
                legacy.delete();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    /** Removes one crash report by index; returns true if the file was updated. */
    public static boolean removeReportAt(Context ctx, int index) {
        try {
            JSONArray logs = getLogs(ctx);
            if (logs == null || index < 0 || index >= logs.length()) {
                return false;
            }
            JSONArray updated = new JSONArray();
            for (int i = 0; i < logs.length(); i++) {
                if (i != index) {
                    updated.put(logs.get(i));
                }
            }
            PawGramCrashManager manager = new PawGramCrashManager(ctx);
            writeArray(manager.logFile(), updated);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    private void addLogIntoCrashFile(JSONObject logObject) throws Exception {
        migrateLegacyIfPresent();
        JSONArray logs = getLogs(ctx);
        if (logs == null) {
            logs = new JSONArray();
        }
        logs.put(logObject);
        writeArray(logFile(), logs);
    }

    private static JSONArray readArray(File file) throws Exception {
        StringBuilder builder = new StringBuilder();
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(
                new FileInputStream(file), StandardCharsets.UTF_8))) {
            String line;
            while ((line = reader.readLine()) != null) {
                builder.append(line);
            }
        }
        String content = builder.toString();
        return content.isEmpty() ? new JSONArray("[]") : new JSONArray(content);
    }

    private static void writeArray(File file, JSONArray logs) throws Exception {
        if (!file.exists()) {
            file.createNewFile();
        }
        try (BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(
                new FileOutputStream(file, false), StandardCharsets.UTF_8))) {
            writer.write(logs.toString());
        }
    }
}
