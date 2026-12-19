# Feasibility Findings and Limitations

**Document ID:** DOC-20-SUP-05  
**Status:** Draft (`PARTIAL PASS`)  
**Date:** 2026-12-19

---

## 1. Key Findings
- **Expo SDK 54 Readiness:** `expo-modules-core@3.0.30` is present, and `StepSensorsModule.kt`, `stepSensorsAdapter.ts`, `stepProbe.ts`, and `app/step-probe.tsx` integrate cleanly with zero `tsc`, `eslint`, Jest, or `expo config` errors.
- **Privacy & Isolation:** Zero network calls, zero persistent raw sensor storage, zero PPG coupling, and approved `DES-OI-002` contrast colors verified in `app/step-probe.tsx`.

## 2. Current Limitations & Blockers
1. **Local Android Build Blocked:** Android Studio, Android SDK, and `adb` are not installed on this Windows host, so Kotlin/Gradle compilation (`npx expo run:android`) has **not** run yet.
2. **Physical Hardware Verification Pending:** `STEP-P01`–`P14` are `Not Tested` until a Custom Dev Build is installed on a physical Android phone (API 29+).
3. **In-Memory Only:** `sessionDelta` is intentionally in-memory for this prototype; daily SQLite persistence (`daily_activity`, `app_runtime_state`) belongs to Stage 3.
