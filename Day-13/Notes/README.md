\# Day 13 – Location and Geolocation



\## Overview

Day 13 focuses on implementing location access in an Ionic Angular application using Capacitor Geolocation and the browser Geolocation API.



The application requests the user's location only when they click the \*\*Check My Location\*\* button. It displays permission status, coordinates, location accuracy, and helpful error messages.



\## Learning Outcomes

\- Understand location permission states.

\- Request location only when required.

\- Retrieve latitude and longitude.

\- Handle denied permissions and location errors.

\- Provide a manual location fallback.

\- Display clear, privacy-conscious location messaging.



\## Technologies Used

\- Ionic Angular

\- Angular

\- TypeScript

\- Capacitor

\- Capacitor Geolocation

\- HTML and CSS

\- Browser Geolocation API



\## Features Implemented



\### 1. Location Permission

The application requests location access only after the user clicks the location button.



\### 2. Current Location

When permission is granted, the application displays:

\- Latitude

\- Longitude

\- Accuracy in metres



\### 3. Loading State

A loading indicator appears while the location request is being processed.



\### 4. Error Handling

The application handles:

\- Permission denied

\- Location unavailable

\- Request timeout

\- Other location errors



\### 5. Manual Location Fallback

If the location cannot be retrieved, the user can enter a city or area manually and save it.



\### 6. Privacy-Conscious UX

The application informs users that location is accessed only when they request it.



\## Testing Performed



| Test scenario | Result |

|---|---|

| Browser location permission allowed | Passed |

| Latitude and longitude retrieval | Passed |

| Location accuracy display | Passed |

| Browser location permission denied | Passed |

| Manual location entry and saving | Passed |

| Timeout scenario | Not yet tested |

| Native Android device testing | Not yet tested |



\## Important Implementation Details

\- Browser location is accessed through `navigator.geolocation`.

\- Native platform location is accessed through Capacitor Geolocation.

\- Angular ChangeDetectorRef is used to refresh the UI after the location request completes.

\- A 15-second timeout is configured for location requests.

\- Manual location entry is provided as a fallback.



\## Conclusion

The Day 13 application successfully demonstrates user-triggered location access, permission handling, coordinate display, error messaging, and manual location fallback.



The browser-based permission-granted, permission-denied, and manual fallback scenarios were tested successfully.

