
# Day 19 – Field Operations App

## Overview

A mobile application prototype developed using Ionic, Angular, and Capacitor. The application demonstrates field operations features such as task management, location capture, camera access, visit reports, local data persistence, and network connectivity monitoring.

## Technologies Used

- Ionic
- Angular
- TypeScript
- Capacitor
- Capacitor Preferences
- Capacitor Geolocation
- Capacitor Camera
- Capacitor Network
- PWA Elements

## Features Implemented

1. **Task Management**
   - View the task dashboard.
   - Add new tasks.
   - View task details.
   - Update task completion status.

2. **Local Data Persistence**
   - Store task and report information using Capacitor Preferences.
   - Retain saved information after refreshing the application.

3. **Location Capture**
   - Capture the current location using the Geolocation plugin.
   - Display location information and accuracy.

4. **Camera Integration**
   - Access the camera through Capacitor Camera.
   - Preview captured photos.
   - Attach photos to field reports.

5. **Field Reports**
   - Add visit notes.
   - Save reports with captured location and photo information.
   - View saved report information.

6. **Network Monitoring**
   - Detect offline network status.
   - Display an offline indicator.
   - Restore the online state when connectivity returns.

## Testing Performed

The following functionality was tested in the browser:

- Task dashboard and task details.
- Adding tasks and updating completion status.
- Data persistence after page refresh.
- Location capture.
- Camera permission and photo preview.
- Saving visit notes and report information.
- Retaining report information after refresh.
- Offline indicator and online recovery.

## Android Build

The Android project was synchronized successfully using:

```bash
npx cap sync android
```

A debug APK was generated successfully using:

```bash
.\android\gradlew.bat -p .\android assembleDebug --console=plain
```

**Build result:** BUILD SUCCESSFUL

**APK location:**

`android/app/build/outputs/apk/debug/app-debug.apk`

**APK size:** Approximately 9.34 MB

Note: The APK was generated successfully but was not installed or tested on a physical Android device because no device was connected.

## Known Limitations

- Login currently uses frontend-side demo validation. No backend authentication API is connected.
- Network monitoring detects connectivity changes; it does not verify backend server availability.
- Photos are stored as Data URLs in local Preferences. This is suitable for a demonstration but not recommended for large-scale production storage.
- A backend API and server-side file storage would be needed for a production-ready application.
- The build reports a SCSS component-style budget warning, but the build completes successfully.

## Learning Outcomes

- Integrated Capacitor plugins into an Ionic application.
- Implemented location and camera functionality.
- Used Preferences for local data persistence.
- Monitored network connectivity.
- Handled asynchronous operations in Angular.
- Tested offline and online application behavior.
- Synchronized and generated an Android debug APK.

## Project Status

Core demonstration features and browser testing completed. Android debug build generated successfully. Physical-device testing and backend integration remain future work.
