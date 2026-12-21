package io.github.immodest0178.privacypocket;

import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;

import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;

import java.io.ByteArrayOutputStream;
import android.util.Base64;

import android.content.Intent;
import android.net.Uri;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.io.InputStream;
import java.nio.charset.Charset;
import java.io.OutputStream;

import androidx.activity.result.ActivityResult;

import com.getcapacitor.annotation.ActivityCallback;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.ArrayList;
import java.util.List;

import android.app.AppOpsManager;
import android.app.usage.UsageStats;
import android.app.usage.UsageStatsManager;
import android.content.Context;

import java.util.Calendar;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import android.app.usage.UsageEvents;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.util.UUID;

import java.util.HashMap;
import java.util.Map;

import android.content.SharedPreferences;

import android.provider.Settings;
import android.content.ComponentName;

import java.net.HttpURLConnection;
import java.net.URL;
import java.io.IOException;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.concurrent.atomic.AtomicBoolean;

@CapacitorPlugin
public class AppPermissionPlugin extends Plugin {
    private final AtomicBoolean trackerScanCancelled = new AtomicBoolean(false);
    private final AtomicBoolean trackerScanRunning = new AtomicBoolean(false);

    @PluginMethod
    public void getInstalledApps(PluginCall call) {
        PackageManager pm = getContext().getPackageManager();
        JSArray results = new JSArray();

        try {
            List<PackageInfo> packages;

            if (Build.VERSION.SDK_INT >= 33) {
                packages = pm.getInstalledPackages(
                    PackageManager.PackageInfoFlags.of(0)
                );
            } else {
                packages = pm.getInstalledPackages(0);
            }

            for (PackageInfo packageInfo : packages) {
                ApplicationInfo appInfo = packageInfo.applicationInfo;

                if (appInfo == null) {
                    continue;
                }

                boolean isSystemApp =
                    (appInfo.flags & ApplicationInfo.FLAG_SYSTEM) != 0 ||
                    (appInfo.flags & ApplicationInfo.FLAG_UPDATED_SYSTEM_APP) != 0;

                JSObject app = new JSObject();

                app.put("isSystemApp", isSystemApp);

                app.put("appName", pm.getApplicationLabel(appInfo).toString());
                app.put("packageName", packageInfo.packageName);
                app.put("versionName", packageInfo.versionName != null
                    ? packageInfo.versionName : "Unknown");

                long versionCode = Build.VERSION.SDK_INT >= 28
                    ? packageInfo.getLongVersionCode()
                    : packageInfo.versionCode;

                app.put("versionCode", versionCode);

                // Identify installation source
                String installer = null;

                if (Build.VERSION.SDK_INT >= 30) {
                    installer = pm.getInstallSourceInfo(packageInfo.packageName)
                        .getInstallingPackageName();
                } else {
                    installer = pm.getInstallerPackageName(packageInfo.packageName);
                }

                String source = "Unknown";

                if ("com.android.vending".equals(installer)) {
                    source = "Google Play";
                } else if ("org.fdroid.fdroid".equals(installer)) {
                    source = "F-Droid";
                } else if ("com.aurora.store".equals(installer)) {
                    source = "Aurora Store";
                } else if (installer != null) {
                    source = installer;
                }

                app.put("installerPackage", installer);
                app.put("installSource", source);

                // Convert application icon to Base64 PNG
                try {
                    Drawable icon = pm.getApplicationIcon(appInfo);

                    Bitmap bitmap = Bitmap.createBitmap(
                        96, 96, Bitmap.Config.ARGB_8888
                    );

                    Canvas canvas = new Canvas(bitmap);
                    icon.setBounds(0, 0, 96, 96);
                    icon.draw(canvas);

                    ByteArrayOutputStream output = new ByteArrayOutputStream();
                    bitmap.compress(Bitmap.CompressFormat.PNG, 100, output);

                    String encodedIcon = Base64.encodeToString(
                        output.toByteArray(), Base64.NO_WRAP
                    );

                    app.put("icon", encodedIcon);
                    bitmap.recycle();

                } catch (Exception iconError) {
                    app.put("icon", "");
                }

                results.put(app);
            }

            JSObject response = new JSObject();
            response.put("apps", results);

            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to retrieve installed applications", e);
        }
    }

    @PluginMethod
    public void getAppVersion(PluginCall call) {
        try {
            String version = getContext()
                .getPackageManager()
                .getPackageInfo(getContext().getPackageName(), 0)
                .versionName;

            JSObject response = new JSObject();
            response.put("version", version);

            call.resolve(response);
        } catch (Exception e) {
            call.reject("Unable to retrieve app version", e);
        }
    }

@PluginMethod
public void prepareInventoryFile(PluginCall call) {
    String content = call.getString("content");

    if (content == null) {
        call.reject("No export content provided");
        return;
    }

    File tempFile = null;

    try {
        String fileName = "inventory-" + UUID.randomUUID() + ".tmp";
        tempFile = new File(getContext().getCacheDir(), fileName);

        try (FileOutputStream output = new FileOutputStream(tempFile)) {
            output.write(
                content.getBytes(java.nio.charset.StandardCharsets.UTF_8)
            );
        }

        JSObject response = new JSObject();
        response.put("tempFileName", fileName);
        call.resolve(response);

    } catch (Exception e) {
        if (tempFile != null) {
            tempFile.delete();
        }

        call.reject("Unable to prepare inventory file", e);
    }
}

@PluginMethod
public void saveInventoryFile(PluginCall call) {
    String fileName = call.getString("fileName");
    String mimeType = call.getString("mimeType");
    String tempFileName = call.getString("tempFileName");

    if (fileName == null || mimeType == null || tempFileName == null) {
        call.reject("Missing file information");
        return;
    }

    Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
    intent.addCategory(Intent.CATEGORY_OPENABLE);
    intent.setType(mimeType);
    intent.putExtra(Intent.EXTRA_TITLE, fileName);

    startActivityForResult(call, intent, "saveInventoryFileResult");
}

@ActivityCallback
private void saveInventoryFileResult(
    PluginCall call,
    ActivityResult result
) {
    if (call == null) return;

    String tempFileName = call.getString("tempFileName");
    File tempFile = tempFileName == null
        ? null
        : new File(getContext().getCacheDir(), tempFileName);

    try {
        if (result == null ||
            result.getResultCode() != android.app.Activity.RESULT_OK) {
            call.reject("File saving cancelled");
            return;
        }

        Intent data = result.getData();

        if (data == null || data.getData() == null) {
            call.reject("No destination file selected");
            return;
        }

        if (tempFile == null || !tempFile.isFile()) {
            call.reject("Temporary export file not found");
            return;
        }

        Uri uri = data.getData();

        try (
            FileInputStream input = new FileInputStream(tempFile);
            OutputStream output = getContext()
                .getContentResolver()
                .openOutputStream(uri)
        ) {
            if (output == null) {
                throw new Exception("Unable to open destination file");
            }

            byte[] buffer = new byte[8192];
            int bytesRead;

            while ((bytesRead = input.read(buffer)) != -1) {
                output.write(buffer, 0, bytesRead);
            }
        }

        JSObject response = new JSObject();
        response.put("saved", true);
        call.resolve(response);

    } catch (Exception e) {
        call.reject("Unable to save inventory file", e);

    } finally {
        if (tempFile != null && tempFile.exists()) {
            tempFile.delete();
        }
    }
}

    @PluginMethod
    public void getUsageAccessStatus(PluginCall call) {
        try {
            AppOpsManager appOps = (AppOpsManager)
                getContext().getSystemService(Context.APP_OPS_SERVICE);

            int mode = appOps.checkOpNoThrow(
                AppOpsManager.OPSTR_GET_USAGE_STATS,
                android.os.Process.myUid(),
                getContext().getPackageName()
            );

            JSObject response = new JSObject();
            response.put(
                "granted",
                mode == AppOpsManager.MODE_ALLOWED
            );

            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to check Usage Access", e);
        }
    }

    @PluginMethod
    public void openUsageAccessSettings(PluginCall call) {
        try {
            Intent intent = new Intent(
                android.provider.Settings.ACTION_USAGE_ACCESS_SETTINGS
            );

            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);

            call.resolve();

        } catch (Exception e) {
            call.reject("Unable to open Usage Access settings", e);
        }
    }

@PluginMethod
public void getAppUsageStats(PluginCall call) {
    try {
        String period = call.getString("period", "day");
        String selectedDate = call.getString("date");

        if (!period.equals("day") &&
            !period.equals("week") &&
            !period.equals("month") &&
            !period.equals("sixMonths")) {
            call.reject("Invalid usage period");
            return;
        }

        Calendar selected = Calendar.getInstance();

        if (selectedDate != null && !selectedDate.isEmpty()) {
            SimpleDateFormat dateFormat =
                new SimpleDateFormat("yyyy-MM-dd", Locale.US);
            dateFormat.setLenient(false);

            Date parsedDate = dateFormat.parse(selectedDate);

            if (parsedDate == null) {
                call.reject("Invalid date");
                return;
            }

            selected.setTime(parsedDate);
        }

        selected.set(Calendar.HOUR_OF_DAY, 0);
        selected.set(Calendar.MINUTE, 0);
        selected.set(Calendar.SECOND, 0);
        selected.set(Calendar.MILLISECOND, 0);

        Calendar now = Calendar.getInstance();

        Calendar rangeStart = (Calendar) selected.clone();
        Calendar rangeEnd = (Calendar) selected.clone();

        int bucketCount;

        if (period.equals("day")) {
            bucketCount = 1;
            rangeEnd.add(Calendar.DAY_OF_YEAR, 1);

        } else if (period.equals("week")) {
            rangeStart.add(
                Calendar.DAY_OF_YEAR,
                -(rangeStart.get(Calendar.DAY_OF_WEEK) - Calendar.SUNDAY)
            );

            rangeEnd = (Calendar) rangeStart.clone();
            rangeEnd.add(Calendar.DAY_OF_YEAR, 7);

            bucketCount = 7;

        } else if (period.equals("month")) {
            rangeStart.set(Calendar.DAY_OF_MONTH, 1);

            rangeEnd = (Calendar) rangeStart.clone();
            rangeEnd.add(Calendar.MONTH, 1);

            Calendar cursor = (Calendar) rangeStart.clone();
            bucketCount = 0;

            while (cursor.before(rangeEnd)) {
                Calendar next = (Calendar) cursor.clone();

                int daysUntilSaturday =
                    Calendar.SATURDAY - cursor.get(Calendar.DAY_OF_WEEK);

                next.add(Calendar.DAY_OF_YEAR, daysUntilSaturday + 1);

                if (next.after(rangeEnd)) {
                    next = (Calendar) rangeEnd.clone();
                }

                cursor = next;
                bucketCount++;
            }

        } else {
            rangeStart.set(Calendar.DAY_OF_MONTH, 1);
            rangeStart.add(Calendar.MONTH, -5);

            rangeEnd = (Calendar) selected.clone();
            rangeEnd.set(Calendar.DAY_OF_MONTH, 1);
            rangeEnd.add(Calendar.MONTH, 1);

            bucketCount = 6;
        }

        UsageStatsManager manager =
            (UsageStatsManager) getContext().getSystemService(
                Context.USAGE_STATS_SERVICE
            );

        PackageManager pm = getContext().getPackageManager();

        Map<String, Long> overallUsage = new HashMap<>();
        JSArray buckets = new JSArray();

        boolean hasData = false;

        Calendar bucketStart = (Calendar) rangeStart.clone();

        for (int i = 0; i < bucketCount; i++) {
            if (bucketStart.getTimeInMillis() > now.getTimeInMillis()) {
                break;
            }

            Calendar bucketEnd = (Calendar) bucketStart.clone();

            if (period.equals("day") || period.equals("week")) {
                bucketEnd.add(Calendar.DAY_OF_YEAR, 1);

            } else if (period.equals("month")) {
                int daysUntilSaturday =
                    Calendar.SATURDAY -
                    bucketStart.get(Calendar.DAY_OF_WEEK);

                bucketEnd.add(
                    Calendar.DAY_OF_YEAR,
                    daysUntilSaturday + 1
                );

                if (bucketEnd.after(rangeEnd)) {
                    bucketEnd = (Calendar) rangeEnd.clone();
                }

            } else {
                bucketEnd.add(Calendar.MONTH, 1);
            }

            long startTime = bucketStart.getTimeInMillis();
            long bucketEndTime = bucketEnd.getTimeInMillis();

            long endTime = Math.min(
                bucketEndTime,
                now.getTimeInMillis()
            );

            Map<String, Long> bucketUsage = new HashMap<>();
            int recordCount = 0;

            if (startTime < endTime) {
                Calendar queryDay = (Calendar) bucketStart.clone();

                while (queryDay.getTimeInMillis() < endTime) {
                    Calendar queryEnd = (Calendar) queryDay.clone();
                    queryEnd.add(Calendar.DAY_OF_YEAR, 1);

                    long queryStartTime = queryDay.getTimeInMillis();
                    long queryEndTime = Math.min(
                        queryEnd.getTimeInMillis(),
                        endTime
                    );

                    List<UsageStats> statsList =
                        manager.queryUsageStats(
                            UsageStatsManager.INTERVAL_DAILY,
                            queryStartTime,
                            queryEndTime
                        );

                    if (statsList != null) {
                        recordCount += statsList.size();

                        for (UsageStats stats : statsList) {
                            long usageTime =
                                stats.getTotalTimeInForeground();

                            if (usageTime > 0) {
                                bucketUsage.merge(
                                    stats.getPackageName(),
                                    usageTime,
                                    Long::sum
                                );
                            }
                        }
                    }

                    queryDay.add(Calendar.DAY_OF_YEAR, 1);
                }
            }

            boolean bucketHasData = !bucketUsage.isEmpty();
            hasData = hasData || bucketHasData;

            JSObject bucket = new JSObject();

            bucket.put("startTime", startTime);
            bucket.put("endTime", bucketEndTime);

            String label;

            if (period.equals("sixMonths")) {
                label = new SimpleDateFormat(
                    "MMM yyyy",
                    Locale.getDefault()
                ).format(bucketStart.getTime());

            } else if (period.equals("month")) {
                Calendar labelEnd = (Calendar) bucketEnd.clone();
                labelEnd.add(Calendar.DAY_OF_YEAR, -1);

                SimpleDateFormat labelFormat =
                    new SimpleDateFormat("d", Locale.getDefault());

                label = labelFormat.format(bucketStart.getTime())
                    + "–"
                    + labelFormat.format(labelEnd.getTime());

            } else {
                label = new SimpleDateFormat(
                    "MMM d",
                    Locale.getDefault()
                ).format(bucketStart.getTime());
            }

            bucket.put("label", label);

            long bucketTotal = 0;

            for (Map.Entry<String, Long> entry : bucketUsage.entrySet()) {
                bucketTotal += entry.getValue();

                overallUsage.merge(
                    entry.getKey(),
                    entry.getValue(),
                    Long::sum
                );
            }

            bucket.put("totalUsageMs", bucketTotal);
            bucket.put("hasData", bucketHasData);

            android.util.Log.d(
                "PPUsage",
                period
                    + " | " + label
                    + " | records=" + recordCount
                    + " | totalMs=" + bucketTotal
            );

            buckets.put(bucket);

            bucketStart = (Calendar) bucketEnd.clone();
        }

        JSArray apps = new JSArray();
        long totalUsage = 0;

        for (Map.Entry<String, Long> entry : overallUsage.entrySet()) {
            try {
                ApplicationInfo appInfo =
                    pm.getApplicationInfo(entry.getKey(), 0);

                JSObject app = new JSObject();

                app.put(
                    "appName",
                    pm.getApplicationLabel(appInfo).toString()
                );

                app.put("packageName", entry.getKey());
                app.put("usageTimeMs", entry.getValue());

                apps.put(app);
                totalUsage += entry.getValue();

            } catch (PackageManager.NameNotFoundException ignored) {
                // Skip apps that are no longer installed.
            }
        }

        JSObject response = new JSObject();

        response.put("period", period);
        response.put("totalUsageMs", totalUsage);
        response.put("apps", apps);
        response.put("buckets", buckets);

        response.put(
            "hourlyBuckets",
            period.equals("day")
                ? buildHourlyUsageBuckets(manager, selected)
                : new JSArray()
        );

        response.put("hasData", hasData);

        android.util.Log.d(
            "PPUsage",
            period + " | FINAL TOTAL MS=" + totalUsage
        );

        call.resolve(response);

    } catch (Exception e) {
        call.reject("Unable to retrieve app usage statistics", e);
    }
}


private JSArray buildHourlyUsageBuckets(
    UsageStatsManager manager,
    Calendar selected
) {
    JSArray buckets = new JSArray();
    long[] hourlyUsage = new long[24];

    Calendar dayStart = (Calendar) selected.clone();
    dayStart.set(Calendar.HOUR_OF_DAY, 0);
    dayStart.set(Calendar.MINUTE, 0);
    dayStart.set(Calendar.SECOND, 0);
    dayStart.set(Calendar.MILLISECOND, 0);

    Calendar now = Calendar.getInstance();

    boolean isToday =
        dayStart.get(Calendar.YEAR) == now.get(Calendar.YEAR) &&
        dayStart.get(Calendar.DAY_OF_YEAR) == now.get(Calendar.DAY_OF_YEAR);

    int bucketCount = isToday
        ? now.get(Calendar.HOUR_OF_DAY) + 1
        : 24;

    Calendar dayEnd = (Calendar) dayStart.clone();
    dayEnd.add(Calendar.DAY_OF_YEAR, 1);

    long startTime = dayStart.getTimeInMillis();
    long endTime = Math.min(
        dayEnd.getTimeInMillis(),
        now.getTimeInMillis()
    );

    Map<String, Integer> activeCounts = new HashMap<>();
    Map<String, Long> activeSince = new HashMap<>();

    UsageEvents events = manager.queryEvents(startTime, endTime);

    if (events != null) {
        UsageEvents.Event event = new UsageEvents.Event();

        while (events.hasNextEvent()) {
            events.getNextEvent(event);

            String packageName = event.getPackageName();
            long eventTime = event.getTimeStamp();
            int eventType = event.getEventType();

            if (packageName == null) {
                continue;
            }

            if (eventType == UsageEvents.Event.MOVE_TO_FOREGROUND) {
                int count = activeCounts.getOrDefault(packageName, 0);

                if (count == 0) {
                    activeSince.put(packageName, eventTime);
                }

                activeCounts.put(packageName, count + 1);

            } else if (
                eventType == UsageEvents.Event.MOVE_TO_BACKGROUND
            ) {
                int count = activeCounts.getOrDefault(packageName, 0);

                if (count <= 0) {
                    continue;
                }

                count--;

                if (count == 0) {
                    Long sessionStart = activeSince.remove(packageName);

                    if (sessionStart != null) {
                        addUsageInterval(
                            hourlyUsage,
                            sessionStart,
                            eventTime
                        );
                    }

                    activeCounts.remove(packageName);
                } else {
                    activeCounts.put(packageName, count);
                }
            }
        }
    }

    for (Map.Entry<String, Long> entry : activeSince.entrySet()) {
        addUsageInterval(
            hourlyUsage,
            entry.getValue(),
            endTime
        );
    }

    SimpleDateFormat hourFormat =
        new SimpleDateFormat("h a", Locale.getDefault());

    for (int hour = 0; hour < bucketCount; hour++) {
        Calendar hourStart = (Calendar) dayStart.clone();
        hourStart.add(Calendar.HOUR_OF_DAY, hour);

        Calendar hourEnd = (Calendar) hourStart.clone();
        hourEnd.add(Calendar.HOUR_OF_DAY, 1);

        JSObject bucket = new JSObject();

        bucket.put("startTime", hourStart.getTimeInMillis());
        bucket.put(
            "endTime",
            Math.min(hourEnd.getTimeInMillis(), endTime)
        );

        String label = hourFormat.format(hourStart.getTime())
            .toLowerCase(Locale.getDefault())
            .replace(" ", "");

        bucket.put("label", label);
        bucket.put("totalUsageMs", hourlyUsage[hour]);
        bucket.put("hasData", hourlyUsage[hour] > 0);

        buckets.put(bucket);
    }

    return buckets;
}


private void addUsageInterval(
    long[] hourlyUsage,
    long startTime,
    long endTime
) {
    if (endTime <= startTime) {
        return;
    }

    Calendar cursor = Calendar.getInstance();
    cursor.setTimeInMillis(startTime);

    while (cursor.getTimeInMillis() < endTime) {
        int hour = cursor.get(Calendar.HOUR_OF_DAY);

        Calendar nextHour = (Calendar) cursor.clone();
        nextHour.set(Calendar.MINUTE, 0);
        nextHour.set(Calendar.SECOND, 0);
        nextHour.set(Calendar.MILLISECOND, 0);
        nextHour.add(Calendar.HOUR_OF_DAY, 1);

        long segmentEnd = Math.min(
            nextHour.getTimeInMillis(),
            endTime
        );

        hourlyUsage[hour] += segmentEnd - cursor.getTimeInMillis();

        cursor.setTimeInMillis(segmentEnd);
    }
}

    public void getPermissionOverview(PluginCall call) {
        PackageManager pm = getContext().getPackageManager();

        String[] permissions = {
            android.Manifest.permission.CAMERA,
            android.Manifest.permission.RECORD_AUDIO,
            android.Manifest.permission.ACCESS_FINE_LOCATION,
            android.Manifest.permission.ACCESS_COARSE_LOCATION,
            android.Manifest.permission.READ_CONTACTS,
            android.Manifest.permission.READ_EXTERNAL_STORAGE,
            android.Manifest.permission.READ_MEDIA_IMAGES,
            android.Manifest.permission.READ_MEDIA_VIDEO,
            android.Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED,
            android.Manifest.permission.READ_CALENDAR,
            android.Manifest.permission.READ_CALL_LOG,
            android.Manifest.permission.READ_SMS,
            android.Manifest.permission.READ_PHONE_STATE,
            android.Manifest.permission.BLUETOOTH_CONNECT
        };

        JSArray results = new JSArray();

        List<PackageInfo> packages;

        try {
            if (Build.VERSION.SDK_INT >= 33) {
                packages = pm.getInstalledPackages(
                    PackageManager.PackageInfoFlags.of(
                        PackageManager.GET_PERMISSIONS
                    )
                );
            } else {
                packages = pm.getInstalledPackages(
                    PackageManager.GET_PERMISSIONS
                );
            }

            for (PackageInfo packageInfo : packages) {
                if (packageInfo.requestedPermissions == null) {
                    continue;
                }

                ApplicationInfo appInfo = packageInfo.applicationInfo;

                if (appInfo == null) {
                    continue;
                }

                JSObject app = new JSObject();
                app.put("packageName", packageInfo.packageName);
                app.put("appName", pm.getApplicationLabel(appInfo).toString());

                JSArray appPermissions = new JSArray();

                for (String permission : permissions) {
                    boolean requested = false;

                    for (String requestedPermission : packageInfo.requestedPermissions) {
                        if (permission.equals(requestedPermission)) {
                            requested = true;
                            break;
                        }
                    }

                    if (!requested) {
                        continue;
                    }

                    boolean granted = pm.checkPermission(
                        permission,
                        packageInfo.packageName
                    ) == PackageManager.PERMISSION_GRANTED;

                    JSObject permissionInfo = new JSObject();
                    permissionInfo.put("permission", permission);
                    permissionInfo.put("granted", granted);

                    appPermissions.put(permissionInfo);
                }

                if (appPermissions.length() > 0) {
                    app.put("permissions", appPermissions);
                    results.put(app);
                }
            }

            JSObject response = new JSObject();
            response.put("apps", results);

            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to retrieve app permissions", e);
        }
    }

@PluginMethod
public void openAccessibilitySettings(PluginCall call) {
    try {
        Intent intent = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);

        getContext().startActivity(intent);

        call.resolve();

    } catch (Exception e) {
        call.reject("Unable to open Accessibility settings.", e);
    }
}

@PluginMethod
public void syncUsageLimits(PluginCall call) {
    try {
        JSObject limits = call.getObject("limits");

        if (limits == null) {
            call.reject("Usage limits are missing.");
            return;
        }

        SharedPreferences preferences =
            getContext().getSharedPreferences(
                "privacy_pocket_usage",
                Context.MODE_PRIVATE
            );

        boolean saved = preferences.edit()
            .putString("usage_limits", limits.toString())
            .commit();

        if (!saved) {
            call.reject("Unable to save usage limits.");
            return;
        }

        call.resolve();

    } catch (Exception e) {
        call.reject("Unable to synchronize usage limits.", e);
    }
}

@PluginMethod
public void getAccessibilityServiceStatus(PluginCall call) {
    try {
        String enabledServices = Settings.Secure.getString(
            getContext().getContentResolver(),
            Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
        );

        String serviceName = new ComponentName(
            getContext(),
            AppUsageAccessibilityService.class
        ).flattenToString();

        boolean enabled = false;

        if (enabledServices != null) {
            for (String service : enabledServices.split(":")) {
                if (service.equalsIgnoreCase(serviceName)) {
                    enabled = true;
                    break;
                }
            }
        }

        JSObject response = new JSObject();
        response.put("enabled", enabled);

        call.resolve(response);

    } catch (Exception e) {
        call.reject("Unable to check Accessibility service status.", e);
    }
}

@PluginMethod
public void getTrackerApps(PluginCall call) {
    new Thread(() -> {
        try {
            JSONArray apps = TrackerScanner.getInstalledApps(getContext());

            JSObject response = new JSObject();
            response.put("apps", new JSArray(apps.toString()));

            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to retrieve installed apps.", e);
        }
    }, "tracker-app-list").start();
}

@PluginMethod
public void scanAppTrackers(PluginCall call) {
    if (!trackerScanRunning.compareAndSet(false, true)) {
        call.reject("A tracker scan is already running.");
        return;
    }

    trackerScanCancelled.set(false);

    new Thread(() -> {
        try {
            JSArray selectedPackages = call.getArray("packages");
            JSONArray packages = selectedPackages != null
                ? new JSONArray(selectedPackages.toString())
                : null;

            JSONObject result = TrackerScanner.scan(
                getContext(),
                packages,
                new TrackerScanner.ScanListener() {
                    @Override
                    public boolean isCancelled() {
                        return trackerScanCancelled.get();
                    }

                    @Override
                    public void onProgress(
                        int completed,
                        int total,
                        String appName
                    ) {
                        JSObject progress = new JSObject();
                        progress.put("completed", completed);
                        progress.put("total", total);
                        progress.put("appName", appName);

                        notifyListeners("trackerScanProgress", progress);
                    }
                }
            );

            call.resolve(new JSObject(result.toString()));

        } catch (Exception e) {
            call.reject("Unable to scan selected apps for trackers.", e);
        } finally {
            trackerScanRunning.set(false);
            trackerScanCancelled.set(false);
        }
    }, "tracker-scan").start();
}

@PluginMethod
public void cancelAppTrackerScan(PluginCall call) {
    boolean cancellationRequested = trackerScanRunning.get();

    if (cancellationRequested) {
        trackerScanCancelled.set(true);
    }

    JSObject response = new JSObject();
    response.put("cancellationRequested", cancellationRequested);
    call.resolve(response);
}

@PluginMethod
public void updateTrackerDatabase(PluginCall call) {
    new Thread(() -> {
        HttpURLConnection connection = null;
        File temporaryFile = null;
        File backupFile = null;

        try {
            URL url = new URL(
                "https://raw.githubusercontent.com/jarsight/jarsight/main/data/exodus-trackers.json"
            );

            connection = (HttpURLConnection) url.openConnection();
            connection.setRequestMethod("GET");
            connection.setConnectTimeout(15000);
            connection.setReadTimeout(30000);
            connection.setInstanceFollowRedirects(true);
            connection.setRequestProperty(
                "Accept",
                "application/json"
            );

            int responseCode = connection.getResponseCode();

            if (responseCode != HttpURLConnection.HTTP_OK) {
                throw new IOException(
                    "Database download failed: HTTP " + responseCode
                );
            }

            ByteArrayOutputStream output =
                new ByteArrayOutputStream();

            try (java.io.InputStream input =
                    connection.getInputStream()) {

                byte[] buffer = new byte[8192];
                int length;
                int totalBytes = 0;
                int maxBytes = 5 * 1024 * 1024;

                while ((length = input.read(buffer)) != -1) {
                    totalBytes += length;

                    if (totalBytes > maxBytes) {
                        throw new IOException(
                            "Tracker database exceeds the size limit."
                        );
                    }

                    output.write(buffer, 0, length);
                }
            }

            String jsonText = output.toString("UTF-8");
            JSONObject database = new JSONObject(jsonText);

            JSONArray trackers = database.optJSONArray("trackers");

            if (trackers == null || trackers.length() == 0) {
                throw new IOException(
                    "Downloaded tracker database is invalid."
                );
            }

            String license = database.optString("license", "");
            String attribution = database.optString(
                "attribution",
                ""
            );

            if (!license.contains("ODbL-1.0") ||
                !license.contains("DbCL-1.0") ||
                !attribution.contains("Exodus Privacy")) {
                throw new IOException(
                    "Tracker database attribution or license is invalid."
                );
            }

            int validTrackers = 0;

            for (int i = 0; i < trackers.length(); i++) {
                JSONObject tracker = trackers.optJSONObject(i);

                if (tracker == null) {
                    continue;
                }

                JSONArray signatures =
                    tracker.optJSONArray("code_signatures");

                if (signatures != null && signatures.length() > 0) {
                    validTrackers++;
                }
            }

            if (validTrackers == 0) {
                throw new IOException(
                    "No valid tracker signatures were found."
                );
            }

            File databaseDirectory = new File(
                getContext().getFilesDir(),
                "tracker-data"
            );

            if (!databaseDirectory.exists() &&
                !databaseDirectory.mkdirs()) {
                throw new IOException(
                    "Unable to create tracker database directory."
                );
            }

            File databaseFile = new File(
                databaseDirectory,
                "exodus-trackers.json"
            );

            temporaryFile = new File(
                databaseDirectory,
                "exodus-trackers.tmp"
            );

            backupFile = new File(
                databaseDirectory,
                "exodus-trackers.backup"
            );

            try (FileOutputStream fileOutput =
                    new FileOutputStream(temporaryFile)) {
                fileOutput.write(output.toByteArray());
                fileOutput.flush();
                fileOutput.getFD().sync();
            }

            if (backupFile.exists() && !backupFile.delete()) {
                throw new IOException(
                    "Unable to prepare database backup."
                );
            }

            boolean hadPreviousDatabase = databaseFile.exists();

            if (hadPreviousDatabase &&
                !databaseFile.renameTo(backupFile)) {
                throw new IOException(
                    "Unable to preserve the existing database."
                );
            }

            if (!temporaryFile.renameTo(databaseFile)) {
                if (hadPreviousDatabase) {
                    backupFile.renameTo(databaseFile);
                }

                throw new IOException(
                    "Unable to install the updated database."
                );
            }

            if (backupFile.exists()) {
                backupFile.delete();
            }

            JSObject result = new JSObject();
            result.put("success", true);
            result.put("trackerCount", validTrackers);
            result.put("retrieved", database.optString("retrieved"));
            result.put("source", database.optString("source"));
            result.put("license", license);

            call.resolve(result);

        } catch (Exception e) {
            call.reject(
                "Unable to update the tracker database.",
                e
            );
        } finally {
            if (connection != null) {
                connection.disconnect();
            }

            if (temporaryFile != null && temporaryFile.exists()) {
                temporaryFile.delete();
            }

            if (backupFile != null && backupFile.exists()) {
                backupFile.delete();
            }
        }
    }, "tracker-database-update").start();
}

private boolean isSafePolicyUrl(URL url) throws Exception {
    if (!"https".equalsIgnoreCase(url.getProtocol())) {
        return false;
    }

    if (url.getUserInfo() != null ||
        url.getHost() == null ||
        url.getHost().isEmpty()) {
        return false;
    }

    if (url.getPort() != -1 && url.getPort() != 443) {
        return false;
    }

    String host = url.getHost().toLowerCase(Locale.ROOT);

    if (host.equals("localhost") ||
        host.endsWith(".localhost") ||
        host.endsWith(".local")) {
        return false;
    }

    InetAddress[] addresses = InetAddress.getAllByName(host);

    if (addresses.length == 0) {
        return false;
    }

    for (InetAddress address : addresses) {
        if (address.isAnyLocalAddress() ||
            address.isLoopbackAddress() ||
            address.isLinkLocalAddress() ||
            address.isSiteLocalAddress() ||
            address.isMulticastAddress()) {
            return false;
        }

        byte[] bytes = address.getAddress();

        if (bytes.length == 16 &&
            (bytes[0] & 0xFE) == 0xFC) {
            return false;
        }

        if (bytes.length == 4) {
            int first = bytes[0] & 0xFF;
            int second = bytes[1] & 0xFF;

            if (first == 0 ||
                first == 10 ||
                first == 127 ||
                (first == 169 && second == 254) ||
                (first == 172 && second >= 16 && second <= 31) ||
                (first == 192 && second == 168) ||
                (first == 100 && second >= 64 && second <= 127)) {
                return false;
            }
        }
    }

    return true;
}

@PluginMethod
public void fetchPrivacyPolicy(PluginCall call) {
    String policyUrl = call.getString("url");

    if (policyUrl == null || policyUrl.trim().isEmpty()) {
        call.reject("A policy URL is required.");
        return;
    }

    new Thread(() -> {
        HttpURLConnection connection = null;

        try {
            URL currentUrl = new URL(policyUrl.trim());

            for (int redirects = 0; redirects <= 5; redirects++) {
                if (!isSafePolicyUrl(currentUrl)) {
                    throw new IOException(
                        "The policy URL or redirect destination is not allowed."
                    );
                }

                connection = (HttpURLConnection)
                    currentUrl.openConnection();

                connection.setRequestMethod("GET");
                connection.setConnectTimeout(15000);
                connection.setReadTimeout(20000);
                connection.setInstanceFollowRedirects(false);
                connection.setRequestProperty(
                    "Accept",
                    "text/html, application/xhtml+xml, text/plain"
                );
                connection.setRequestProperty(
                    "User-Agent",
                    "PrivacyPocket/1.0"
                );

                int responseCode = connection.getResponseCode();

                if (responseCode == 301 ||
                    responseCode == 302 ||
                    responseCode == 303 ||
                    responseCode == 307 ||
                    responseCode == 308) {

                    String location =
                        connection.getHeaderField("Location");

                    connection.disconnect();
                    connection = null;

                    if (location == null || redirects == 5) {
                        throw new IOException(
                            "Too many or invalid redirects."
                        );
                    }

                    currentUrl = new URL(currentUrl, location);
                    continue;
                }

                if (responseCode != HttpURLConnection.HTTP_OK) {
                    throw new IOException(
                        "Policy download failed: HTTP " + responseCode
                    );
                }

                String contentType = connection.getContentType();

                if (contentType == null ||
                    !(contentType.toLowerCase(Locale.ROOT).contains("text/html") ||
                      contentType.toLowerCase(Locale.ROOT).contains("application/xhtml+xml") ||
                      contentType.toLowerCase(Locale.ROOT).contains("text/plain"))) {
                    throw new IOException(
                        "The URL did not return a supported text document."
                    );
                }

                int declaredLength = connection.getContentLength();

                if (declaredLength > 1024 * 1024) {
                    throw new IOException(
                        "The policy document exceeds the 1 MB limit."
                    );
                }

                ByteArrayOutputStream output =
                    new ByteArrayOutputStream();

                try (InputStream input = connection.getInputStream()) {
                    byte[] buffer = new byte[8192];
                    int length;
                    int totalBytes = 0;
                    int maxBytes = 1024 * 1024;

                    while ((length = input.read(buffer)) != -1) {
                        totalBytes += length;

                        if (totalBytes > maxBytes) {
                            throw new IOException(
                                "The policy document exceeds the 1 MB limit."
                            );
                        }

                        output.write(buffer, 0, length);
                    }
                }

                String charsetName = "UTF-8";
                java.util.regex.Matcher charsetMatcher =
                    java.util.regex.Pattern.compile(
                        "charset\\s*=\\s*[\"']?([^;\"'\\s]+)",
                        java.util.regex.Pattern.CASE_INSENSITIVE
                    ).matcher(contentType);

                if (charsetMatcher.find()) {
                    charsetName = charsetMatcher.group(1);
                }

                String content = new String(
                    output.toByteArray(),
                    Charset.forName(charsetName)
                );

                JSObject result = new JSObject();
                result.put("content", content);
                result.put("contentType", contentType);
                result.put("finalUrl", currentUrl.toString());

                call.resolve(result);
                return;
            }

            throw new IOException("Unable to retrieve the policy.");

        } catch (Exception e) {
            call.reject(
                "Unable to retrieve the privacy policy: " + e.getMessage(),
                e
            );
        } finally {
            if (connection != null) {
                connection.disconnect();
            }
        }
    }, "privacy-policy-fetch").start();
}
}