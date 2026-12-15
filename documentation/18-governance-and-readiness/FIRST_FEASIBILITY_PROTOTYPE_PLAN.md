# First Feasibility Prototype Plan

**Document ID:** DOC-18-SUP-06  
**Parent Document:** [DOC-18 Governance Audit & Implementation Readiness](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Candidate Evaluated:** (1) Custom Expo SDK 54 Android Dev Build, (2) Native Step Counter, (3) SQLite Migrations, (4) Notifications, (5) PPG (gated).

---

## 1. Recommended First Prototype: **Custom Expo SDK 54 Android Dev Build + `TYPE_STEP_COUNTER` Probe**

**Why this first:** Unlike JS/SQLite/notification logic (which can be unit-tested in Jest), the entire Android native-module workflow (`RSK-003`, `ARCH-OI-002`, and `TYPE_STEP_COUNTER` availability/reboot behavior on real hardware) is the **highest unverified technical unknown**. Proving an Expo SDK `54` Custom Dev Build boots on a physical Android phone and reads `Sensor.TYPE_STEP_COUNTER` de-risks Stage 3 and validates our build toolchain before feature work scales.

- **Problem Investigated:** Can we produce a reproducible Expo SDK `54` Custom Android Dev Build and read `Sensor.TYPE_STEP_COUNTER` with `ACTIVITY_RECOGNITION` permission on physical Android hardware?
- **Hypothesis:** An Expo SDK `54` Dev Client APK with a minimal Kotlin `ExpoModule` (`modules/step-sensors`) can request `ACTIVITY_RECOGNITION`, detect sensor availability, and return `cumulativeSteps` without upgrading to SDK 58.
- **Minimal Scope:** 1 minimal Kotlin read method (`getCurrentCumulativeSteps()`) + 1 temporary dev test screen displaying raw capability/count/permission state.
- **Required Tools & Permissions:** Expo SDK `54` (`ARCH-OI-002`: EAS Build or local Android Studio + `adb`), physical Android device(s) (`OI-008`), `android.permission.ACTIVITY_RECOGNITION`.
- **Test Procedure:** Build Dev Client APK -> install on physical Android -> test Grant, Deny, Revoke, Walk 100 steps, and Device Reboot.
- **Pass Criteria:** APK installs cleanly; Grant returns non-negative cumulative steps increasing after walk; Deny/Unavailable returns clean fallback without crash; Reboot resets counter cleanly.
- **Fail Criteria:** SDK 54 build fails, native module crashes on missing sensor/denial, or requires unapproved SDK upgrade.
- **Evidence to Collect:** Build command log, `adb` install log, screenshots of Grant/Deny/Walk/Reboot readings.
- **Explicitly Excluded:** No production UI, no SQLite `v2` schema, no reminders, no PPG camera integration.
