# Native Step Sensor Module — Planned

Android-first integration.

Potential sources:
- Android `SensorManager` step counter/detector where available.
- Health Connect for supported health-data interoperability, subject to permissions and background-read constraints.
- iOS Core Motion `CMPedometer` in the iOS implementation.

Required engineering work:
1. Device capability detection.
2. Permission and consent flow.
3. Background behavior and battery tests.
4. Source reconciliation and duplicate prevention.
5. Local-day/timezone handling.
6. Unsupported-device fallback.
7. Physical-device validation matrix.

Do not claim continuous tracking on every device until validated.
