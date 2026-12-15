# Custom Development Build Strategy Decision Brief (`ARCH-OI-002`)

**Document ID:** DOC-19-SUP-04  
**Parent Document:** [DOC-19 Product Owner Decision Resolution](./README.md)  
**Version:** 0.1.0  
**Status:** Draft (`Pending Approval`)  
**Date:** 2026-12-16  
**Decision ID:** `ARCH-OI-002` (linked: `RSK-003`, `ADR-004`)

---

## 1. Why Expo Go Is Insufficient

1. Custom Kotlin native modules (`modules/step-sensors` for `TYPE_STEP_COUNTER`, gated `modules/ppg-camera`) cannot be compiled into Play Store Expo Go.
2. SQLCipher encryption for `expo-sqlite` (`OI-005` Option B) is not supported in Expo Go (`SRC-EXP-001`).
3. Play Store Expo Go currently targets SDK 58 while this project preserves **Expo SDK `54`** (`ADR-004`).

---

## 2. Build Strategy Options (Windows Development Environment)

| Option | Pros | Cons |
|---|---|---|
| **Local Android Studio Builds (`npx expo run:android`)** | Zero cloud build quotas/costs; fast local Kotlin/Gradle iteration & `adb` debugging | Requires installing Android Studio, Android SDK, NDK, and JDK 17 locally (~10–15 GB) |
| **EAS Cloud Development Builds (`eas build --profile development`)** | Zero local Android SDK setup; reproducible Linux build environment | Requires Expo account, cloud build wait times/free-tier limits, internet dependency |
| **Hybrid Approach *(Recommended)*** | **Local Android Studio** for fast native Kotlin & SQLite debugging on Windows + **EAS (or CI Gradle)** for reproducible QA/Release `.aab` builds | Requires initial local Android Studio setup |

- **Recommendation:** **Hybrid Approach** (or **EAS Dev Build** first if local Android Studio disk/setup is constrained during the Stage 3 feasibility prototype), preserving Expo SDK `54` (`Status: Pending Approval`).
