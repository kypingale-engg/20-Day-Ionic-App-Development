# Day 17 – Test Matrix

| ID | Feature / Scenario | Testing Method | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-01 | Storage service creation | Unit test | Service should be created | Service created successfully | PASS |
| TC-02 | Save and retrieve theme | Unit test | Selected theme should be saved and retrieved | Theme operations passed | PASS |
| TC-03 | Default theme | Unit test | Light theme should be returned when no preference exists | Light theme returned | PASS |
| TC-04 | Start demo session | Unit test | Session and temporary user data should be saved | Data saved successfully | PASS |
| TC-05 | Check session status | Unit test | Active session should return true | Session status verified | PASS |
| TC-06 | Clear session data | Unit test | Session and cached data should be removed | Both entries removed | PASS |
| TC-07 | Storage error handling | Unit test | Errors should be handled or propagated correctly | Error scenarios passed | PASS |
| TC-08 | Home page rendering | Component test | Home page should load correctly | Component tests passed | PASS |
| TC-09 | Theme selection | Component and E2E tests | Selected theme should be applied | Theme selection passed | PASS |
| TC-10 | Start and logout session | Component tests | Session state should update correctly | Tests passed | PASS |
| TC-11 | Home page display | Playwright E2E | Main UI elements should be visible | UI verified in Mobile Chrome emulation | PASS |
| TC-12 | Default logged-out state | Playwright E2E | Start Demo Session button should be visible | State verified in Mobile Chrome emulation | PASS |
| TC-13 | Change theme through UI | Playwright E2E | Dark theme should be saved | Theme change verified in Mobile Chrome emulation | PASS |
| TC-14 | API failure handling | Manual / API test | API error should be handled | Not applicable: no API integration in this app | N/A |
| TC-15 | Permission denial | Manual device test | Permission denial should be handled | Not applicable: no runtime permission request in this app | N/A |
| TC-16 | Offline behavior | Manual test | Local preferences should remain accessible without network | Not manually verified | NOT TESTED |
