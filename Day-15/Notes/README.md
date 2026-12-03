# Day 15 – Background Tasks and Push Notifications

## Objective
Understand mobile application lifecycle limitations and the flow of push notifications in an Ionic Capacitor application.

## Topics Covered
- Foreground, background, and terminated application states
- Android Activity lifecycle callbacks
- Push notification permission handling
- Device push token registration
- Backend responsibility in notification delivery
- Handling notification receipt and user interaction

## 1. Mobile Application Lifecycle

### Foreground
The application is open and the user is actively interacting with it.

### Background
The application is not currently visible because the user has switched to another application or returned to the home screen.

### Terminated
The application process is no longer running. The operating system may terminate it to manage system resources.

### Android Lifecycle Callbacks

| Callback | Description |
|---|---|
| onCreate() | Activity is created |
| onStart() | Activity becomes visible |
| onResume() | Activity enters the foreground |
| onPause() | Activity loses focus |
| onStop() | Activity is no longer visible |
| onDestroy() | Activity is being destroyed |

Note: onDestroy() is not guaranteed to run when Android terminates an application process.

## 2. Push Notification Flow

A push notification is a message sent from a backend through a push notification service to a registered device.

### Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant App as Ionic Capacitor App
    participant OS as Android OS
    participant FCM as Firebase Cloud Messaging
    participant Backend as Application Backend

    User->>App: Open application
    App->>OS: Check notification permission
    alt Permission not granted
        App->>OS: Request notification permission
        OS->>User: Display permission prompt
        User->>OS: Grant permission
    else Permission already granted
        OS-->>App: Permission granted
    end

    App->>FCM: Register device
    FCM-->>App: Return device push token
    App->>Backend: Send token securely
    Backend->>Backend: Associate token with user

    Note over Backend,FCM: A notification event occurs later
    Backend->>FCM: Send notification request
    FCM->>OS: Deliver notification
    OS->>User: Display notification

    User->>OS: Tap notification
    OS->>App: Open application
    App->>App: Handle notification action
    App->>Backend: Fetch relevant information
    Backend-->>App: Return requested information
```

## 3. Main Components and Responsibilities

### Ionic Capacitor Application
- Requests notification permission.
- Registers the device for push notifications.
- Receives the device push token.
- Sends the token to the backend.
- Handles received notifications and notification taps.

### Android Operating System
- Controls application lifecycle.
- Manages notification permissions.
- Displays notifications according to system rules.

### Firebase Cloud Messaging (FCM)
- Provides push notification delivery for Android.
- Delivers messages sent by the backend to registered devices.

### Application Backend
- Stores device tokens securely.
- Associates tokens with application users.
- Decides when notifications should be sent.
- Sends notification requests to FCM.

## 4. Important Security and Privacy Considerations

- Request notification permission at an appropriate time.
- Respect the user's permission decision.
- Never hardcode backend credentials or service account keys in the mobile application.
- Protect device tokens and transmit them over HTTPS.
- Remove or update outdated device tokens on the backend.
- Avoid including sensitive personal information in notification messages.

## 5. Important Implementation Notes

- Capacitor Push Notifications provides APIs for permission checks, registration, notification receipt, and notification actions.
- On Android, the Capacitor Push Notifications plugin uses Firebase Cloud Messaging.
- Registering for push notifications does not itself request notification permission.
- Foreground, background, and terminated notification handling can differ.
- Data-only notifications have additional Android background-handling limitations.

## 6. Testing Plan

The following checks are planned for a future approved implementation:

1. Check notification permission.
2. Test permission granted and denied cases.
3. Verify device token registration.
4. Verify secure token submission to the backend.
5. Test notification delivery.
6. Test notification tap and navigation.
7. Check behavior in foreground and background states.

## 7. Implementation Status

Documentation and sequence diagram completed.

A working push notification implementation was not attempted because an approved project backend and Firebase configuration are required.

## 8. Learning Outcome

Understood Android application lifecycle states, notification permission handling, device token registration, and the communication flow between an Ionic application, backend server, Firebase Cloud Messaging, and Android device.

## References

- Capacitor Push Notifications: https://capacitorjs.com/docs/apis/push-notifications
- Android Activity Lifecycle: https://developer.android.com/guide/components/activities/activity-lifecycle
- Ionic Capacitor Push Notifications tutorials: https://www.youtube.com/results?search_query=Ionic+Capacitor+push+notifications+tutorial