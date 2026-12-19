package io.github.immodest0178.privacypocket;

import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;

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
