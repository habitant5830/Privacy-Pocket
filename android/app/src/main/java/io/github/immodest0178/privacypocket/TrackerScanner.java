
package io.github.immodest0178.privacypocket;

import android.content.Context;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;

import org.json.JSONArray;
import org.json.JSONObject;

import com.android.tools.smali.dexlib2.Opcodes;
import com.android.tools.smali.dexlib2.dexbacked.DexBackedDexFile;
import com.android.tools.smali.dexlib2.iface.ClassDef;

import java.io.InputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.util.ArrayList;
import java.util.Enumeration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;
import java.util.regex.Pattern;
import java.util.regex.PatternSyntaxException;
import java.io.BufferedInputStream;
import java.util.HashSet;
import java.util.Set;

public class TrackerScanner {

    private static class TrackerDefinition {
        int id;
        String name;
        String website;
        JSONArray categories;
        List<Pattern> signatures = new ArrayList<>();
    }

    private static class TrackerMatch {
        TrackerDefinition tracker;
        int matchedClasses = 0;

        TrackerMatch(TrackerDefinition tracker) {
            this.tracker = tracker;
        }
    }

    public static JSONArray getInstalledApps(Context context) throws Exception {
        PackageManager pm = context.getPackageManager();
        List<PackageInfo> packages = pm.getInstalledPackages(0);

        JSONArray apps = new JSONArray();

        for (PackageInfo packageInfo : packages) {
            ApplicationInfo appInfo = packageInfo.applicationInfo;

            if (appInfo == null) {
                continue;
            }

            boolean isSystemApp =
                (appInfo.flags & ApplicationInfo.FLAG_SYSTEM) != 0 ||
                (appInfo.flags & ApplicationInfo.FLAG_UPDATED_SYSTEM_APP) != 0;

            JSONObject app = new JSONObject();
            app.put("packageName", packageInfo.packageName);
            app.put("appName", pm.getApplicationLabel(appInfo).toString());
            app.put("isSystemApp", isSystemApp);

            apps.put(app);
        }

        return apps;
    }

    public interface ScanListener {
        boolean isCancelled();

        void onProgress(int completed, int total, String appName);
    }

    public static JSONObject scan(Context context) throws Exception {
        return scan(context, null, null);
    }

    public static JSONObject scan(
        Context context,
        JSONArray selectedPackages
    ) throws Exception {
        return scan(context, selectedPackages, null);
    }

    public static JSONObject scan(
        Context context,
        JSONArray selectedPackages,
        ScanListener listener
    ) throws Exception {

        Set<String> selectedPackageNames = null;

        if (selectedPackages != null) {
            selectedPackageNames = new HashSet<>();

            for (int i = 0; i < selectedPackages.length(); i++) {
                String packageName = selectedPackages.optString(i, "");

                if (!packageName.isEmpty()) {
                    selectedPackageNames.add(packageName);
                }
            }
        }

        JSONObject database = loadDatabase(context);

        List<TrackerDefinition> trackers = parseTrackers(
            database.getJSONArray("trackers")
        );

        PackageManager pm = context.getPackageManager();
        List<PackageInfo> packages = pm.getInstalledPackages(0);

        List<PackageInfo> appsToScan = new ArrayList<>();

        for (PackageInfo packageInfo : packages) {
            if (packageInfo.applicationInfo == null) {
                continue;
            }

            if (selectedPackageNames != null &&
                !selectedPackageNames.contains(packageInfo.packageName)) {
                continue;
            }

            appsToScan.add(packageInfo);
        }

        JSONArray appResults = new JSONArray();

        int totalApps = 0;
        int analyzedApps = 0;
        int incompleteApps = 0;
        int detectedApps = 0;
        int completedApps = 0;

        int totalSelectedApps = appsToScan.size();

        boolean cancelled = false;

        for (PackageInfo packageInfo : appsToScan) {

            if (listener != null && listener.isCancelled()) {
                cancelled = true;
                break;
            }

            ApplicationInfo appInfo = packageInfo.applicationInfo;

            String appName =
                pm.getApplicationLabel(appInfo).toString();

            boolean isSystemApp =
                (appInfo.flags & ApplicationInfo.FLAG_SYSTEM) != 0 ||
                (appInfo.flags & ApplicationInfo.FLAG_UPDATED_SYSTEM_APP) != 0;

            JSONObject appResult = scanApp(
                appInfo,
                packageInfo.packageName,
                appName,
                isSystemApp,
                trackers
            );

            String status = appResult.getString("status");

            if ("incomplete".equals(status)) {
                incompleteApps++;
            } else {
                analyzedApps++;
            }

            if (appResult.getJSONArray("trackers").length() > 0) {
                detectedApps++;
            }

            appResults.put(appResult);

            totalApps++;
            completedApps++;

            if (listener != null) {
                listener.onProgress(
                    completedApps,
                    totalSelectedApps,
                    appName
                );

                if (listener.isCancelled()) {
                    cancelled = true;
                    break;
                }
            }
        }

        JSONObject result = new JSONObject();

        result.put("databaseSource", database.optString("source"));
        result.put("databaseLicense", database.optString("license"));
        result.put("databaseAttribution", database.optString("attribution"));
        result.put("databaseRetrieved", database.optString("retrieved"));

        result.put("scannedAt", System.currentTimeMillis());
        result.put("totalApps", totalApps);
        result.put("totalSelectedApps", totalSelectedApps);
        result.put("analyzedApps", analyzedApps);
        result.put("incompleteApps", incompleteApps);
        result.put("detectedApps", detectedApps);
        result.put("cancelled", cancelled);
        result.put("apps", appResults);

        return result;
    }

    private static JSONObject loadDatabase(Context context)
        throws Exception {

        File updatedDatabase = new File(
            context.getFilesDir(),
            "tracker-data/exodus-trackers.json"
        );

        if (updatedDatabase.isFile()) {
            try (InputStream input =
                    new FileInputStream(updatedDatabase)) {

                JSONObject database = readDatabase(input);

                if (database.getJSONArray("trackers").length() > 0) {
                    return database;
                }

            } catch (Exception ignored) {
                // Use the bundled database if the update is invalid.
            }
        }

        try (InputStream input = context.getAssets().open(
            "tracker-data/exodus-trackers.json"
        )) {
            return readDatabase(input);
        }
    }

    private static JSONObject readDatabase(InputStream input)
        throws Exception {

        ByteArrayOutputStream output = new ByteArrayOutputStream();

        byte[] buffer = new byte[8192];
        int length;

        while ((length = input.read(buffer)) != -1) {
            output.write(buffer, 0, length);
        }

        return new JSONObject(output.toString("UTF-8"));
    }

    private static List<TrackerDefinition> parseTrackers(
        JSONArray records
    ) {

        List<TrackerDefinition> trackers = new ArrayList<>();

        for (int i = 0; i < records.length(); i++) {

            JSONObject record = records.optJSONObject(i);

            if (record == null) {
                continue;
            }

            TrackerDefinition tracker = new TrackerDefinition();

            tracker.id = record.optInt("id");
            tracker.name = record.optString(
                "name",
                "Unknown tracker"
            );
            tracker.website = record.optString("website", "");
            tracker.categories = record.optJSONArray("categories");

            JSONArray signatures =
                record.optJSONArray("code_signatures");

            if (signatures == null) {
                continue;
            }

            for (int j = 0; j < signatures.length(); j++) {

                String signature = signatures.optString(j, "");

                if (signature.isEmpty()) {
                    continue;
                }

                try {
                    tracker.signatures.add(
                        Pattern.compile(signature)
                    );
                } catch (PatternSyntaxException ignored) {
                    // Ignore invalid signatures.
                }
            }

            if (!tracker.signatures.isEmpty()) {
                trackers.add(tracker);
            }
        }

        return trackers;
    }


    private static JSONObject scanApp(
        ApplicationInfo appInfo,
        String packageName,
        String appName,
        boolean isSystemApp,
        List<TrackerDefinition> trackers
    ) throws Exception {

        Map<Integer, TrackerMatch> matches = new HashMap<>();

        int scannedDexFiles = 0;
        int dexFilesFound = 0;
        int scannedClasses = 0;
        int apkFilesAttempted = 0;

        JSONArray scanErrors = new JSONArray();

        List<String> apkPaths = new ArrayList<>();

        if (appInfo.sourceDir != null) {
            apkPaths.add(appInfo.sourceDir);
        }

        if (appInfo.splitSourceDirs != null) {
            for (String path : appInfo.splitSourceDirs) {
                if (path != null) {
                    apkPaths.add(path);
                }
            }
        }

        for (String apkPath : apkPaths) {

            apkFilesAttempted++;

            String apkName = new File(apkPath).getName();

            try (ZipFile apk = new ZipFile(new File(apkPath))) {

                Enumeration<? extends ZipEntry> entries = apk.entries();

                while (entries.hasMoreElements()) {

                    ZipEntry entry = entries.nextElement();
                    String entryName = entry.getName();

                    if (!entryName.matches("classes([0-9]+)?\\.dex")) {
                        continue;
                    }

                    dexFilesFound++;

                    try (InputStream rawInput = apk.getInputStream(entry);
                        BufferedInputStream input = new BufferedInputStream(rawInput)) {

                        DexBackedDexFile dex =
                            DexBackedDexFile.fromInputStream(
                                Opcodes.getDefault(),
                                input
                            );

                        scannedDexFiles++;

                        for (ClassDef classDef : dex.getClasses()) {

                            scannedClasses++;

                            String descriptor = classDef.getType();

                            if (descriptor.length() < 3 ||
                                descriptor.charAt(0) != 'L' ||
                                descriptor.charAt(descriptor.length() - 1) != ';') {
                                continue;
                            }

                            String className = descriptor
                                .substring(1, descriptor.length() - 1)
                                .replace('/', '.');

                            for (TrackerDefinition tracker : trackers) {

                                for (Pattern signature : tracker.signatures) {

                                    if (signature.matcher(className).find()) {

                                        TrackerMatch match =
                                            matches.get(tracker.id);

                                        if (match == null) {
                                            match = new TrackerMatch(tracker);
                                            matches.put(tracker.id, match);
                                        }

                                        match.matchedClasses++;
                                        break;
                                    }
                                }
                            }
                        }
                    } catch (Exception e) {
                        JSONObject error = new JSONObject();
                        error.put("apk", apkName);
                        error.put("dex", entryName);
                        error.put("error", e.getClass().getSimpleName());
                        error.put("message", String.valueOf(e.getMessage()));
                        scanErrors.put(error);
                    }
                }

            } catch (Exception e) {
                JSONObject error = new JSONObject();
                error.put("apk", apkName);
                error.put("error", e.getClass().getSimpleName());
                error.put("message", String.valueOf(e.getMessage()));
                scanErrors.put(error);
            }
        }

        JSONArray detectedTrackers = new JSONArray();

        for (TrackerMatch match : matches.values()) {

            JSONObject trackerResult = new JSONObject();

            trackerResult.put("id", match.tracker.id);
            trackerResult.put("name", match.tracker.name);
            trackerResult.put("website", match.tracker.website);

            trackerResult.put(
                "categories",
                match.tracker.categories != null
                    ? match.tracker.categories
                    : new JSONArray()
            );

            trackerResult.put("matchedClasses", match.matchedClasses);

            detectedTrackers.put(trackerResult);
        }

        boolean incomplete = scanErrors.length() > 0;

        String status;

        if (incomplete) {
            status = "incomplete";
        } else if (dexFilesFound == 0) {
            status = "no_dex_files";
        } else if (detectedTrackers.length() > 0) {
            status = "detected";
        } else {
            status = "no_known_signatures";
        }

        JSONObject result = new JSONObject();

        result.put("appName", appName);
        result.put("packageName", packageName);
        result.put("isSystemApp", isSystemApp);
        result.put("status", status);
        result.put("apkFilesAttempted", apkFilesAttempted);
        result.put("dexFilesFound", dexFilesFound);
        result.put("scannedDexFiles", scannedDexFiles);
        result.put("scannedClasses", scannedClasses);
        result.put("scanErrors", scanErrors);
        result.put("trackers", detectedTrackers);

        return result;
    }

}
