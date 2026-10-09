package com.oktacon.brandsync;

import android.graphics.Bitmap;
import android.os.Bundle;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;

import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Bridge bridge = getBridge();

        if (bridge != null && bridge.getWebView() != null) {
            bridge.getWebView().setWebViewClient(
                new OfflineBridgeWebViewClient(bridge)
            );
        }
    }

    private static class OfflineBridgeWebViewClient
            extends BridgeWebViewClient {

        private static final String OFFLINE_URL =
            "file:///android_asset/public/offline.html";

        private boolean fallbackShown = false;

        OfflineBridgeWebViewClient(Bridge bridge) {
            super(bridge);
        }

        @Override
        public void onPageStarted(
                WebView view,
                String url,
                Bitmap favicon) {

            super.onPageStarted(view, url, favicon);

            // Allow the fallback to work again when retrying online.
            if (url != null && !url.startsWith(OFFLINE_URL)) {
                fallbackShown = false;
            }
        }

        @Override
        public void onReceivedError(
                WebView view,
                WebResourceRequest request,
                WebResourceError error) {

            super.onReceivedError(view, request, error);

            if (request == null || !request.isForMainFrame()) {
                return;
            }

            String failedUrl = request.getUrl().toString();

            // Do not redirect errors from the offline page itself.
            if (!failedUrl.startsWith("file://")
                    && !fallbackShown) {

                fallbackShown = true;

                view.post(() -> view.loadUrl(OFFLINE_URL));
            }
        }
    }
}