/*
 * PawGram X — MobileConfig mapping file scanner, extractor, and importer.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension;

import android.content.Context;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Locale;

/**
 * Inspects, reads, validates, extracts, and imports Instagram's
 * {@code id_name_mapping.json} inside {@code <filesDir>/mobileconfig/} —
 * the exact same folder {@link MCOverrides} uses for {@code mc_overrides.json}.
 *
 * Never throws: failures return clear error messages or log warnings.
 */
public final class MCMappingFiles {

    private static final String TAG = "PawGramMapping";

    public static final String DIRECTORY = "mobileconfig";
    public static final String MAPPING_FILE_NAME = "id_name_mapping.json";
    public static final String DEFAULT_IMPORT_JSON_NAME = MAPPING_FILE_NAME;
    private static final String TEMP_SUFFIX = ".tmp";
    private static final String USER_MARKER_SUFFIX = ".pawgram_user_map";

    /** Upper bound for in-memory mapping file reads (16 MiB). */
    public static final int MAX_MAPPING_BYTES = 16 * 1024 * 1024;

    public enum SourceKind {
        USER_IMPORT("User import"),
        RUNTIME("Runtime");

        public final String label;

        SourceKind(String label) {
            this.label = label;
        }
    }

    public static final class MappingSource {
        public final SourceKind kind;
        public final String path;
        public final String displayName;
        public final long sizeBytes;
        public final int entryCount;
        public final long lastModifiedMs;
        public final boolean isJson;

        public MappingSource(SourceKind kind, String path, String displayName,
                             long sizeBytes, int entryCount, long lastModifiedMs,
                             boolean isJson) {
            this.kind = kind;
            this.path = path;
            this.displayName = displayName;
            this.sizeBytes = sizeBytes;
            this.entryCount = entryCount;
            this.lastModifiedMs = lastModifiedMs;
            this.isJson = isJson;
        }

        public String summaryLine() {
            StringBuilder sb = new StringBuilder();
            sb.append(kind.label).append(" \u2022 ").append(formatBytes(sizeBytes));
            if (entryCount > 0) {
                sb.append(" \u2022 ").append(entryCount).append(" entries");
            }
            if (lastModifiedMs > 0L) {
                sb.append(" \u2022 ").append(formatTimestamp(lastModifiedMs));
            }
            return sb.toString();
        }
    }

    /** Returns {@code <filesDir>/mobileconfig/id_name_mapping.json}, or null if unavailable. */
    public static File getMappingFile(Context context) {
        File dir = mobileConfigDir(context);
        return dir == null ? null : new File(dir, MAPPING_FILE_NAME);
    }

    /**
     * Inspects {@code <filesDir>/mobileconfig/id_name_mapping.json}.
     * Returns metadata when present, or null when missing.
     */
    public static MappingSource inspectPrimaryMapping(Context context) {
        if (context == null) {
            return null;
        }
        File dir = mobileConfigDir(context);
        if (dir == null) {
            return null;
        }
        File file = new File(dir, MAPPING_FILE_NAME);
        if (!file.isFile()) {
            return null;
        }
        boolean userImported = isUserMarkerPresent(dir, MAPPING_FILE_NAME);
        int count = countJsonEntriesFromFile(file);
        return new MappingSource(
                userImported ? SourceKind.USER_IMPORT : SourceKind.RUNTIME,
                file.getAbsolutePath(),
                MAPPING_FILE_NAME,
                file.length(),
                count,
                file.lastModified(),
                true);
    }

    /**
     * Returns a single-item list containing {@code id_name_mapping.json} when present
     * in {@code <filesDir>/mobileconfig/}, or an empty list when not found.
     * Bundled APK text maps ({@code params_map*.txt}, {@code params_names*.txt})
     * are intentionally excluded from detected sources.
     */
    public static List<MappingSource> discover(Context context) {
        MappingSource primary = inspectPrimaryMapping(context);
        if (primary == null) {
            return Collections.emptyList();
        }
        List<MappingSource> found = new ArrayList<>(1);
        found.add(primary);
        return found;
    }

    /** Returns true if {@code id_name_mapping.json} has a user-import marker. */
    public static boolean hasUserImport(Context context) {
        File dir = mobileConfigDir(context);
        if (dir == null || !dir.isDirectory()) {
            return false;
        }
        return isUserMarkerPresent(dir, MAPPING_FILE_NAME);
    }

    /**
     * Reads {@code <filesDir>/mobileconfig/id_name_mapping.json} as UTF-8
     * (pretty-printed when valid JSON), or returns null if missing or unreadable.
     */
    public static String readPrimaryMapping(Context context) {
        if (context == null) {
            return null;
        }
        File file = getMappingFile(context);
        if (file == null || !file.isFile() || file.length() > MAX_MAPPING_BYTES) {
            return null;
        }
        return readJsonFile(file);
    }

    /** Reads the raw UTF-8 text of a discovered mapping source (pretty-prints JSON when valid). */
    public static String readSourceContent(Context context, MappingSource source) {
        if (context == null || source == null) {
            return null;
        }
        File file = new File(source.path);
        if (!file.isFile() || file.length() > MAX_MAPPING_BYTES) {
            return null;
        }
        return readJsonFile(file);
    }

    /**
     * Validates and atomically imports a JSON mapping file into
     * {@code <filesDir>/mobileconfig/id_name_mapping.json}.
     *
     * Accepts plain JSON objects/arrays or Instafel-style wrappers under
     * {@code "mapping"} or {@code "id_name_mapping"}.
     *
     * @param suggestedName original filename from the SAF document picker (ignored for target path)
     * @return null on success, otherwise a user-readable error message
     */
    public static String importMapping(Context context, String rawContent, String suggestedName) {
        if (context == null) {
            return "No context";
        }
        if (rawContent == null || rawContent.trim().isEmpty()) {
            return "The selected file is empty";
        }
        byte[] bytes = rawContent.getBytes(StandardCharsets.UTF_8);
        if (bytes.length > MAX_MAPPING_BYTES) {
            return "The mapping file exceeds the 16 MB limit";
        }

        try {
            File dir = mobileConfigDir(context);
            if (dir == null) {
                return "Storage is not available";
            }
            ensureDirectory(dir);

            String trimmed = rawContent.trim();
            String toWrite;
            if (trimmed.startsWith("{")) {
                JSONObject obj = new JSONObject(trimmed);
                if (obj.has("mapping") && obj.optJSONObject("mapping") != null) {
                    toWrite = obj.getJSONObject("mapping").toString();
                } else if (obj.has("id_name_mapping") && obj.optJSONObject("id_name_mapping") != null) {
                    toWrite = obj.getJSONObject("id_name_mapping").toString();
                } else {
                    toWrite = obj.toString();
                }
            } else if (trimmed.startsWith("[")) {
                toWrite = new JSONArray(trimmed).toString();
            } else {
                return "Expected a valid JSON id_name_mapping file";
            }

            File target = new File(dir, MAPPING_FILE_NAME);
            writeAtomically(dir, target, toWrite);
            writeMarker(dir, MAPPING_FILE_NAME);
            Log.i(TAG, "Imported " + MAPPING_FILE_NAME + " from "
                    + (suggestedName != null ? suggestedName : "picker")
                    + " (" + toWrite.length() + " chars) -> " + target.getAbsolutePath());
            return null;
        } catch (Exception e) {
            Log.w(TAG, "Failed to import " + MAPPING_FILE_NAME, e);
            return e.getMessage() == null || e.getMessage().isEmpty()
                    ? e.getClass().getSimpleName() : e.getMessage();
        }
    }

    /**
     * Removes any user-imported mapping file and its marker so Instagram
     * reverts to its own state after restart.
     *
     * @return number of imported mapping files removed
     */
    public static int clearUserImports(Context context) {
        if (context == null) {
            return 0;
        }
        File dir = mobileConfigDir(context);
        if (dir == null || !dir.isDirectory()) {
            return 0;
        }
        int removed = 0;
        File[] files = dir.listFiles();
        if (files == null) {
            return 0;
        }
        for (File f : files) {
            String name = f.getName();
            if (f.isFile() && name.endsWith(USER_MARKER_SUFFIX)) {
                String targetName = name.substring(0, name.length() - USER_MARKER_SUFFIX.length());
                File target = new File(dir, targetName);
                if (target.exists() && target.delete()) {
                    removed++;
                }
                f.delete();
            }
        }
        Log.i(TAG, "Cleared " + removed + " user-imported mapping file(s)");
        return removed;
    }

    /** Builds a short human-readable summary suitable for sharing or copying. */
    public static String buildSummaryText(Context context) {
        MappingSource primary = inspectPrimaryMapping(context);
        StringBuilder sb = new StringBuilder("PawGram X MobileConfig Mapping Summary\n");
        sb.append("Instagram: ").append(PawGramEnv.getIgVersion(context))
                .append(" (").append(PawGramEnv.getIgVersionCode(context)).append(")\n");
        sb.append("Package: ").append(context.getPackageName()).append('\n');
        sb.append("Target path: ").append(DIRECTORY).append('/').append(MAPPING_FILE_NAME).append('\n');
        if (primary == null) {
            sb.append("Status: Not found (expected alongside mc_overrides.json)");
        } else {
            sb.append("Status: Found [").append(primary.kind.label).append("]\n");
            sb.append("Size: ").append(formatBytes(primary.sizeBytes)).append('\n');
            if (primary.entryCount > 0) {
                sb.append("Entries: ").append(primary.entryCount).append('\n');
            }
            if (primary.lastModifiedMs > 0L) {
                sb.append("Last modified: ").append(formatTimestamp(primary.lastModifiedMs));
            }
        }
        return sb.toString().trim();
    }

    public static String formatBytes(long bytes) {
        if (bytes < 0L) {
            return "unknown size";
        }
        if (bytes < 1024L) {
            return bytes + " B";
        }
        if (bytes < 1024L * 1024L) {
            return String.format(Locale.US, "%.1f KB", bytes / 1024.0);
        }
        return String.format(Locale.US, "%.2f MB", bytes / (1024.0 * 1024.0));
    }

    public static String formatTimestamp(long millis) {
        if (millis <= 0L) {
            return "unknown date";
        }
        return new SimpleDateFormat("MMM d, yyyy HH:mm", Locale.US).format(new Date(millis));
    }

    private static String readJsonFile(File file) {
        try (InputStream in = new FileInputStream(file)) {
            String raw = readUtf8Bounded(in, MAX_MAPPING_BYTES);
            if (raw == null) {
                return null;
            }
            String trimmed = raw.trim();
            if (trimmed.startsWith("{")) {
                return new JSONObject(trimmed).toString(2);
            }
            if (trimmed.startsWith("[")) {
                return new JSONArray(trimmed).toString(2);
            }
            return raw;
        } catch (Throwable t) {
            Log.w(TAG, "Failed to read " + file.getAbsolutePath(), t);
            return null;
        }
    }

    private static File mobileConfigDir(Context context) {
        File filesDir = context.getFilesDir();
        return filesDir == null ? null : new File(filesDir, DIRECTORY);
    }

    private static boolean isUserMarkerPresent(File dir, String name) {
        return new File(dir, name + USER_MARKER_SUFFIX).isFile();
    }

    private static void writeMarker(File dir, String name) throws Exception {
        File marker = new File(dir, name + USER_MARKER_SUFFIX);
        try (FileOutputStream out = new FileOutputStream(marker)) {
            out.write('1');
            out.flush();
            out.getFD().sync();
        }
    }

    private static void ensureDirectory(File dir) throws Exception {
        if (!dir.exists() && !dir.mkdirs()) {
            throw new IllegalStateException("Could not create " + dir);
        }
    }

    private static void writeAtomically(File dir, File target, String content) throws Exception {
        File temp = new File(dir, target.getName() + TEMP_SUFFIX);
        byte[] data = content.getBytes(StandardCharsets.UTF_8);
        try (FileOutputStream out = new FileOutputStream(temp)) {
            out.write(data);
            out.flush();
            out.getFD().sync();
        }
        if (temp.renameTo(target)) {
            return;
        }
        try (FileOutputStream out = new FileOutputStream(target)) {
            out.write(data);
            out.flush();
            out.getFD().sync();
        }
        temp.delete();
    }

    private static int countJsonEntriesFromFile(File file) {
        if (file == null || !file.isFile() || file.length() > MAX_MAPPING_BYTES) {
            return 0;
        }
        try (InputStream in = new FileInputStream(file)) {
            String raw = readUtf8Bounded(in, MAX_MAPPING_BYTES);
            if (raw == null) {
                return 0;
            }
            String trimmed = raw.trim();
            if (trimmed.startsWith("{")) {
                return new JSONObject(trimmed).length();
            }
            if (trimmed.startsWith("[")) {
                return new JSONArray(trimmed).length();
            }
            return 0;
        } catch (Throwable t) {
            Log.w(TAG, "Failed to count entries in " + file.getName(), t);
            return 0;
        }
    }

    private static String readUtf8Bounded(InputStream in, int maxBytes) throws Exception {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int total = 0;
        int n;
        while ((n = in.read(buf)) >= 0) {
            total += n;
            if (total > maxBytes) {
                return null;
            }
            out.write(buf, 0, n);
        }
        return new String(out.toByteArray(), StandardCharsets.UTF_8);
    }

    private MCMappingFiles() {
    }
}
