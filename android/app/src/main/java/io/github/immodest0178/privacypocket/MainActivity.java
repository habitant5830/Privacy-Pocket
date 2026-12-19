
package io.github.immodest0178.privacypocket;

import android.os.Bundle;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;

import androidx.activity.EdgeToEdge;
import androidx.activity.SystemBarStyle;
import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private static final int APP_BACKGROUND = Color.rgb(247, 247, 250);

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(AppPermissionPlugin.class);
        super.onCreate(savedInstanceState);

        EdgeToEdge.enable(
                this,
                SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT),
                SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT)
        );

        getWindow().setBackgroundDrawable(new ColorDrawable(APP_BACKGROUND));
        getBridge().getWebView().setBackgroundColor(APP_BACKGROUND);

        WindowInsetsControllerCompat controller =
                new WindowInsetsControllerCompat(getWindow(), getWindow().getDecorView());

        controller.setAppearanceLightStatusBars(true);
        controller.setAppearanceLightNavigationBars(true);

        if (android.os.Build.VERSION.SDK_INT >= 29) {
            getWindow().setStatusBarContrastEnforced(false);
            getWindow().setNavigationBarContrastEnforced(false);
        }

        // Handle Android system Back button
        OnBackPressedCallback backCallback = new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {

                getBridge().getWebView().evaluateJavascript(
                        "(function() {" +
                        "if (document.body.classList.contains('tool-open')) {" +
                        "goHome();" +
                        "return true;" +
                        "}" +
                        "return false;" +
                        "})()",
                        result -> {
                            if (!"true".equals(result)) {
                                setEnabled(false);
                                getOnBackPressedDispatcher().onBackPressed();
                                setEnabled(true);
                            }
                        }
                );
            }
        };

        getOnBackPressedDispatcher().addCallback(this, backCallback);
    }
}
