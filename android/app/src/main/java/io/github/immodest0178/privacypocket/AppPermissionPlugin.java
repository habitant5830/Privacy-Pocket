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

@CapacitorPlugin
public class AppPermissionPlugin extends Plugin {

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
    public void saveInventoryFile(PluginCall call) {
        String fileName = call.getString("fileName");
        String mimeType = call.getString("mimeType");

        if (fileName == null || mimeType == null) {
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

        if (result.getResultCode() != android.app.Activity.RESULT_OK) {
            call.reject("File saving cancelled");
            return;
        }

        Uri uri = result.getData().getData();

        try {
            String content = call.getString("content");

            OutputStream output = getContext()
                .getContentResolver()
                .openOutputStream(uri);

            if (output == null) {
                throw new Exception("Unable to open destination file");
            }

            output.write(content.getBytes(java.nio.charset.StandardCharsets.UTF_8));
            output.close();

            JSObject response = new JSObject();
            response.put("saved", true);
            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to save inventory file", e);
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
}
