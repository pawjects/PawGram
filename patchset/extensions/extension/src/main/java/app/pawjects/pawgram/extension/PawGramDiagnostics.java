/*
 * PawGram X — diagnostic bundle snapshot builder.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension;

import android.content.Context;
import android.os.Build;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

/**
 * Builds a privacy-safe JSON diagnostic snapshot containing build info, device
 * metadata, MobileConfig override counts, {@code id_name_mapping.json} status,
 * and a compact summary of recent crash reports.
 *
 * Deliberately excludes raw override values, cookies, accounts, media URLs,
 * and file contents outside crash class/message summaries.
 */
public final class PawGramDiagnostics {

    private static final String TAG = "PawGramDiagnostics";
    private static final int MAX_RECENT_CRASHES = 5;
    private static final int MAX_TRACE_PREVIEW_CHARS = 1500;

    /** Suggested filename for SAF export. */
    public static String defaultFileName(Context ctx) {
        String ver = PawGramEnv.getIgVersion(ctx).replaceAll("[^A-Za-z0-9._-]", "_");
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd_HHmm", Locale.US);
        sdf.setTimeZone(TimeZone.getTimeZone("UTC"));
        return "pawgram_diagnostics_" + ver + "_" + sdf.format(new Date()) + ".json";
    }

    /** Builds a pretty-printed JSON diagnostic bundle. Never throws. */
    public static String buildJson(Context ctx) {
        if (ctx == null) {
            return "{}";
        }
        try {
            JSONObject root = new JSONObject();
            root.put("schema", "pawgram.diagnostics/v1");
            SimpleDateFormat iso = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'", Locale.US);
            iso.setTimeZone(TimeZone.getTimeZone("UTC"));
            root.put("generatedAt", iso.format(new Date()));

            JSONObject app = new JSONObject();
            app.put("name", PawGramEnv.APP_NAME);
            app.put("buildTag", PawGramEnv.BUILD_TAG);
            app.put("patchVersion", PawGramEnv.PATCH_VERSION);
            app.put("packageName", ctx.getPackageName());
            app.put("installType", PawGramEnv.getInstallType(ctx));
            app.put("isClone", PawGramEnv.isClone(ctx));
            app.put("igVersion", PawGramEnv.getIgVersion(ctx));
            app.put("igVersionCode", PawGramEnv.getIgVersionCode(ctx));
            root.put("app", app);

            JSONObject device = new JSONObject();
            device.put("androidRelease", Build.VERSION.RELEASE);
            device.put("sdkInt", Build.VERSION.SDK_INT);
            device.put("manufacturer", Build.MANUFACTURER);
            device.put("brand", Build.BRAND);
            device.put("model", Build.MODEL);
            device.put("product", Build.PRODUCT);
            JSONArray abis = new JSONArray();
            if (Build.SUPPORTED_ABIS != null) {
                for (String abi : Build.SUPPORTED_ABIS) {
                    abis.put(abi);
                }
            }
            device.put("supportedAbis", abis);
            root.put("device", device);

            JSONObject mc = new JSONObject();
            mc.put("directory", MCMappingFiles.DIRECTORY);
            mc.put("userImportActive", MCOverrides.isUserImportActive(ctx));
            mc.put("activeOverrideCount", MCOverrides.getActiveOverrideCount(ctx));
            mc.put("activeOverrideSizeBytes", MCOverrides.getActiveOverrideSizeBytes(ctx));
            mc.put("bundledOverrideCount", MCOverrides.getBundledOverrideCount());
            root.put("mobileConfig", mc);

            MCMappingFiles.MappingSource mapping = MCMappingFiles.inspectPrimaryMapping(ctx);
            JSONObject mapObj = new JSONObject();
            mapObj.put("targetPath", MCMappingFiles.DIRECTORY + "/" + MCMappingFiles.MAPPING_FILE_NAME);
            mapObj.put("present", mapping != null);
            if (mapping != null) {
                mapObj.put("sourceKind", mapping.kind.label);
                mapObj.put("sizeBytes", mapping.sizeBytes);
                mapObj.put("entryCount", mapping.entryCount);
                mapObj.put("lastModifiedMs", mapping.lastModifiedMs);
            }
            root.put("mappingFile", mapObj);

            JSONArray allLogs = PawGramCrashManager.getLogs(ctx);
            int total = allLogs == null ? 0 : allLogs.length();
            JSONObject crashes = new JSONObject();
            crashes.put("totalCount", total);
            JSONArray recent = new JSONArray();
            if (allLogs != null && total > 0) {
                int start = Math.max(0, total - MAX_RECENT_CRASHES);
                for (int i = total - 1; i >= start; i--) {
                    JSONObject entry = allLogs.optJSONObject(i);
                    if (entry == null) {
                        continue;
                    }
                    JSONObject compact = new JSONObject();
                    compact.put("date", entry.optString("date", ""));
                    JSONObject crashData = entry.optJSONObject("crashData");
                    if (crashData != null) {
                        compact.put("class", crashData.optString("class", ""));
                        compact.put("message", crashData.isNull("msg") ? "" : crashData.optString("msg", ""));
                        String trace = crashData.optString("trace", "");
                        if (trace.length() > MAX_TRACE_PREVIEW_CHARS) {
                            trace = trace.substring(0, MAX_TRACE_PREVIEW_CHARS) + "\n...(truncated)";
                        }
                        compact.put("tracePreview", trace);
                    }
                    recent.put(compact);
                }
            }
            crashes.put("recent", recent);
            root.put("crashReports", crashes);

            return root.toString(2);
        } catch (Throwable t) {
            Log.e(TAG, "Failed to build diagnostic bundle", t);
            return "{\"error\":\"" + t.getClass().getSimpleName() + "\"}";
        }
    }

    /** Builds a short plain-text summary suitable for sharing. */
    public static String buildSummaryText(Context ctx) {
        if (ctx == null) {
            return "PawGram Diagnostics unavailable";
        }
        MCMappingFiles.MappingSource mapping = MCMappingFiles.inspectPrimaryMapping(ctx);
        JSONArray logs = PawGramCrashManager.getLogs(ctx);
        int crashCount = logs == null ? 0 : logs.length();

        StringBuilder sb = new StringBuilder();
        sb.append(PawGramEnv.APP_NAME).append(" Diagnostic Summary\n");
        sb.append("Build tag: ").append(PawGramEnv.BUILD_TAG).append('\n');
        sb.append("Patch version: ").append(PawGramEnv.PATCH_VERSION).append('\n');
        sb.append("Package: ").append(ctx.getPackageName())
                .append(" (").append(PawGramEnv.getInstallType(ctx)).append(")\n");
        sb.append("Instagram: ").append(PawGramEnv.getIgVersion(ctx))
                .append(" (").append(PawGramEnv.getIgVersionCode(ctx)).append(")\n");
        sb.append("Device: ").append(Build.MANUFACTURER).append(' ').append(Build.MODEL)
                .append(" / Android ").append(Build.VERSION.RELEASE)
                .append(" (SDK ").append(Build.VERSION.SDK_INT).append(")\n");
        sb.append("MobileConfig overrides: ").append(MCOverrides.getActiveOverrideCount(ctx))
                .append(MCOverrides.isUserImportActive(ctx) ? " (custom backup)" : " (bundled defaults)")
                .append('\n');
        sb.append("Mapping file (").append(MCMappingFiles.MAPPING_FILE_NAME).append("): ")
                .append(mapping == null ? "not found"
                        : mapping.kind.label + ", " + MCMappingFiles.formatBytes(mapping.sizeBytes))
                .append('\n');
        sb.append("Saved crash reports: ").append(crashCount);
        return sb.toString();
    }

    private PawGramDiagnostics() {
    }
}
