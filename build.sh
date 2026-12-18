#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "==> Syncing Capacitor Android..."
npx cap sync android

echo "==> Building Android debug APK..."
cd android
./gradlew assembleDebug

echo "==> Build successful!"
echo "APK: android/app/build/outputs/apk/debug/app-debug.apk"
