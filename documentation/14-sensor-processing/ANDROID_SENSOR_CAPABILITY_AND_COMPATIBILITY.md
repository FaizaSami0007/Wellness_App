# Android Sensor Capability and Compatibility

**Document ID:** DOC-14-SUP-02 (`DOC14-03`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Technical evaluation of Android sensors, camera/torch APIs, permissions, OEM variability, and Expo SDK 54 build environments.

---

## 1. Expo SDK 54 & Build Environment Reality (`ADR-004`, `RSK-003`)

- **Preserved Baseline:** Expo SDK `54` (`expo@~54.0.0`, `react-native@0.81.5`). Upgrading to SDK 58 is **not** authorized.
- **Environment Differences:**
  - **Expo Go:** Standard prebuilt runtime; does **not** include custom Kotlin Expo Modules (`modules/step-sensors`, `modules/ppg-camera`). Useful only for early JS/UI previews on matching SDK versions.
  - **Custom Development Build:** Compiles native Kotlin modules (`SensorManager`, Camera2) into an installable dev APK for physical Android testing.
  - **Production Android Build (AAB/APK):** Release bundle with ProGuard/R8, manifest permissions, and Play Store signing.

---

## 2. Android Sensor & Camera Capability Matrix

| Capability | What It Measures | Hardware Dependent? | Permission Required | Battery & Background Behavior | OEM Variability & Failure Modes | Fallback |
|---|---|---|---|---|---|---|
| **`Sensor.TYPE_STEP_COUNTER`** | Cumulative steps since last device reboot (`values[0]` float) | **Yes** (hardware step counter / sensor hub) | `ACTIVITY_RECOGNITION` (API 29+ / Android 10+) | Very low power (sensor hub batches counts, up to ~10s latency); survives app closure until reboot | Absent on some ultra-budget devices; OEM Doze/battery savers may delay batch delivery | `TYPE_STEP_DETECTOR` or manual/unavailable state (`VAL-ERR-010`) |
| **`Sensor.TYPE_STEP_DETECTOR`** | Fires event (`1.0`) per detected step (<2s latency) | **Yes** (virtual/composite sensor) | `ACTIVITY_RECOGNITION` (API 29+) | Higher battery if kept active continuously in foreground/service; does **not** accumulate while app is killed without a foreground service | Does not count steps while app process is dead | `TYPE_STEP_COUNTER` preferred; unavailable fallback |
| **Accelerometer (`TYPE_ACCELEROMETER`)** | 3-axis linear + gravity acceleration ($m/s^2$) | Yes (standard on smartphones) | None (normal) | **High battery drain** if sampled continuously at 25–50 Hz in background | High false-positive/carry-position variance; **not** silently substituted for hardware step counter | Deferred / experimental only (`ADR-SEN-002`) |
| **Gyroscope (`TYPE_GYROSCOPE`)** | Angular velocity ($rad/s$) | Hardware dependent (often absent on budget phones) | None | High battery drain; **not justified** for R1 step counting | Frequently omitted on budget Android phones | Not used in R1 |
| **Camera + Torch (`Camera2` / `CameraX`)** | `YUV_420_888` image planes + `FLASH_MODE_TORCH` illumination | **Yes** (rear camera + LED flash) | `CAMERA` runtime permission | **High battery & thermal load** during active torch + frame analysis; foreground-only | Varying lens-to-flash spacing, `rowStride`/`pixelStride` padding, auto-exposure lock differences, OEM thermal throttling | Disable/reject PPG cleanly if camera or flash unavailable (`VAL-ERR-011`) |

> **Platform Sources:** Official Android Developers Sensor & Camera2 documentation (recorded in `DOC14-16`: `SRC-AND-001`, `SRC-AND-002`, `SRC-AND-003`). Minimum Android API level remains open (`OI-003` / `ARCH-OI-003`).
