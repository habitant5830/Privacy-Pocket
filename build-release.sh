#!/bin/bash

set -e

echo "Syncing Capacitor..."
npx cap sync android

echo "Building signed release APK..."
cd android
./gradlew assembleRelease

echo "Build completed successfully!"
echo "APK: android/app/build/outputs/apk/release/app-release.apk"