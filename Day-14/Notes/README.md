# Day 14 – Local Storage and Secure Data Handling

## Objective
Understand how to persist non-sensitive user preferences and clear temporary session data during logout.

## Topics Covered
- Capacitor Preferences API
- Local preference storage
- Session data cleanup
- Logout handling
- Data privacy and secure storage practices

## Implementation
1. Installed and configured `@capacitor/preferences`.
2. Created a reusable `StorageService`.
3. Implemented persistent light and dark theme preferences.
4. Implemented a demo session using Preferences.
5. Added logout functionality to remove session-related data.
6. Ensured theme preferences remain saved after logout.

## Storage Keys
- `app-theme` – Stores the selected theme.
- `demo-session-active` – Stores the demo session status.
- `cached-user-data` – Stores temporary demo data.

## Security Considerations
- Passwords and authentication tokens must not be stored in ordinary Preferences storage.
- Sensitive authentication data should use an appropriate secure storage solution.
- Session-related cached data should be cleared during logout.
- Temporary data should have a defined retention and cleanup policy.

## Testing
- Verified light and dark theme switching.
- Verified theme persistence after browser refresh.
- Verified demo session creation.
- Verified logout and session data cleanup.
- Verified that the selected theme remains saved after logout.

## Learning Outcome
Learned how to persist non-sensitive application preferences and implement basic session cleanup using Capacitor Preferences.

## References
- https://capacitorjs.com/docs/apis/preferences
- https://mas.owasp.org/MASVS/