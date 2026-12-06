# Day 20 - Build and Run Steps

## 1. Project Location
Day-19/Code/ionic-day19-starter

## 2. Install Dependencies
Run: npm install

## 3. Run the Application
Run: ionic serve --port 8101
Open: http://localhost:8101

## 4. Android Synchronization
Run: npx cap sync android

## 5. Generate Debug APK
Run: .\android\gradlew.bat -p .\android assembleDebug --console=plain

## 6. APK Location
android/app/build/outputs/apk/debug/app-debug.apk
Previously generated APK size: approximately 9.34 MB.

## 7. Testing Note
Browser testing and Android debug APK generation were completed.
Physical Android device or emulator installation and testing remain pending.
