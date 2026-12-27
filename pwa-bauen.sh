#!/bin/sh
# Kopiert app/ nach pwa/ und ergänzt Manifest, Offline-Betrieb und die Sperre für fremde Server
cp app/* fonts/LICENSE-*.txt pwa/
sed -i "s#<meta charset=\"utf-8\">#&\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; form-action 'none'; base-uri 'none'\">#" pwa/index.html
sed -i 's#</head>#<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" type="image/png" sizes="96x96" href="icon-tab.png">\n<link rel="apple-touch-icon" href="icon-192.png">\n<script>navigator.serviceWorker?.register("sw.js")</script>\n</head>#' pwa/index.html
