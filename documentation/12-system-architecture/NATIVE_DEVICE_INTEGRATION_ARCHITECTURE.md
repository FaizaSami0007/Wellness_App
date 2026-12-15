# Native Device Integration Architecture

**Document ID:** DOC-12-SUP-7  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Specify Android-first native integration boundaries for Step Sensors and Conditional Camera PPG, plus iOS-ready adapter isolation.  
**References:** `modules/step-sensors/README.md`, `modules/ppg-camera/README.md`, `DOC-04`, `DOC-06`, `RISK_REGISTER.md` (`RSK-001`–`003`).

---

## 1. Activity & Step Tracking (`modules/step-sensors`)
- **Capability Detection:** Query Android `SensorManager` for `TYPE_STEP_COUNTER` availability before requesting `ACTIVITY_RECOGNITION` (API-dependent, `OI-003`). Never assume all budget Android phones have hardware step counters.
- **Expo vs. Custom Native:** Expo Go does not provide reliable reboot-safe `TYPE_STEP_COUNTER` persistence; a custom Expo Module (`modules/step-sensors/android/`) built in an Expo Dev Build is proposed.
- **Normalization & Fallbacks:** Convert cumulative counter values into daily deltas (`BR-001`, `BR-006` reboot check). Missing sensor or denied permission returns structured status (`unavailable` / `denied`) so UI shows `StateNoticeCard` without fake `0`s.
- **Battery & Background:** Hardware step counter batches events at low power without GPS; continuous background tracking is **not** guaranteed across aggressive OEM Doze modes (`RSK-002`).

## 2. Conditional Camera PPG (`modules/ppg-camera` — *Isolated & R1-Gated*)
- **Strict Isolation:** Gated behind `PD-002` & `OI-007`. No other R1 module imports `ppg-camera`.
- **Pipeline Boundary:** Check `CAMERA` + rear torch availability -> acquire stream only during active scan -> process red-channel frames **strictly in-memory** -> run signal-quality classifier (`FR-PPG-003`) -> reject poor signals (`0` BPM returned) -> release camera/torch immediately (`< 500ms`) on cancel, completion, timeout, or app backgrounding.
- **Zero Persistence of Raw Frames:** Images/videos are never written to disk or transmitted (`NFR-PRV-002.01`).

## 3. JS-to-Native Adapter Boundary
- Define clean TypeScript interfaces (`StepSensorAdapter`, `PpgScannerAdapter`) in `src/services/` so:
  1. Jest unit/integration tests can mock native adapters cleanly.
  2. Future iOS implementations (`CMPedometer`, iOS AVFoundation) plug into the same TypeScript interfaces (`NFR-COMP-002.01`).
  3. Unsupported platforms return `{ supported: false }` without crashing.
