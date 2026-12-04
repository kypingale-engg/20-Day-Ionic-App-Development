# Day 18 – Android Build and Release Basics

## Objective
Understand the Android build process in an Ionic Capacitor application and generate a debug APK for internal testing.

## Project Details
- Application Name: Ionic Day 18
- Application ID: com.pugarch.ionicday18
- Android Version Code: 1
- Android Version Name: 1.0
- npm Package: ionic-day18-starter
- Package Version: 1.0.0

## Technologies
- Angular: 22.3.0
- Ionic: 9.0.0
- Capacitor: 9.0.0
- Java: Eclipse Temurin JDK 21
- Gradle: 9.8.2
- Android SDK Platform: 37
- Android Build Tools: 36.0.0

## Build Steps

1. Install dependencies:
   npm install

2. Build the web application:
   npm run build

3. Add the Android platform:
   npx cap add android

4. Synchronize Capacitor:
   npx cap sync android

5. Generate the debug APK:
   .\android\gradlew.bat -p .\android assembleDebug --console=plain

## Build Output
- Status: BUILD SUCCESSFUL
- Tasks: 231 executed
- Duration: 5 minutes 39 seconds
- APK: app-debug.apk
- APK Path: android/app/build/outputs/apk/debug/app-debug.apk
- APK Size: 5.16 MB

## Important Notes
- The generated APK is a debug build for development and internal testing.
- A release signing key and production release APK have not been generated.
- The local Android SDK configuration must not be committed.
- Browserslist and Gradle deprecation warnings appeared, but the build succeeded.
- Physical-device installation has not been verified.

## Learning Outcomes
- Understood the Ionic Capacitor Android build workflow.
- Configured application ID and version details.
- Configured Java and Android SDK.
- Synchronized web assets and Capacitor plugins.
- Generated and verified a debug APK.
- Learned the importance of protecting local SDK configuration and release signing keys.

## References
- Capacitor Android Deployment: https://capacitorjs.com/docs/android/deployment
- Android App Signing: https://developer.android.com/studio/publish/app-signing
