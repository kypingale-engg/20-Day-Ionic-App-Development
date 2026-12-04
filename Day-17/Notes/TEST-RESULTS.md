# Day 17 – Test Results

## 1. Objective

Test the Ionic application through unit tests, component tests, end-to-end tests, and a production build. Identify errors and verify the main application flows.

## 2. Unit and Component Test Results

Command:

    npm run test:unit

Result:

- Test files passed: 3
- Total tests passed: 18
- Failed tests: 0

Test coverage includes:
- Storage service creation
- Saving and retrieving theme preferences
- Default theme behavior
- Starting and checking a demo session
- Clearing session and cached data
- Storage error handling
- Home page component behavior
- Theme selection and session actions

## 3. End-to-End Test Results

Command:

    npm run test:e2e -- --reporter=list

Result:

- E2E tests passed: 3
- Failed tests: 0
- Exit code: 0

Scenarios verified:
- Secure Storage Demo home page display
- Default logged-out session state
- Changing the theme through the application UI

Environment: Playwright Mobile Chrome emulation using the Pixel 7 device profile. These results are not from a physical Android device.

## 4. Production Build Results

Command:

    npm run build

Result: Successful

- Build time: 8.908 seconds
- Initial bundle raw size: 507.06 kB
- Initial estimated transfer size: 123.45 kB
- Styles raw size: 26.93 kB
- Lazy-loaded home page chunk: 13.96 kB
- Build output directory: www

A Browserslist warning reported some configured browser versions outside Angular's supported range. It did not prevent the production build from completing.

## 5. Test Summary

| Test Type | Passed | Failed |
|---|---:|---:|
| Unit and component tests | 18 | 0 |
| End-to-end tests | 3 | 0 |
| Total automated tests | 21 | 0 |
| Production build | Successful | — |

## 6. Limitations and Known Issues

- Physical Android device testing has not been performed.
- API failure testing is not applicable because this application does not currently integrate with a backend API.
- Permission denial testing is not applicable because the application does not request runtime device permissions.
- Offline behavior has not been manually verified.
- The Browserslist configuration produces a non-blocking compatibility warning.

## 7. Conclusion

The application passed all 21 automated tests, including unit, component, and end-to-end tests. The production build also completed successfully. The main theme and demo session flows were verified. Physical-device testing and the listed manual scenarios remain outside the completed test results.
