# Native Step Counter Implementation

**Document ID:** DOC-20-SUP-03  
**Status:** Implemented (Kotlin + Gradle) / Not Compiled on Android  
**Date:** 2026-12-19

---

## 1. Files Implemented in `modules/step-sensors/`

- `expo-module.config.json`: Registers `expo.modules.stepsensors.StepSensorsModule` for `android`.
- `android/build.gradle`: Sets `minSdkVersion` `29` (`OI-003`), `compileSdkVersion` / `targetSdkVersion` `36` (`DOC-17`), Java 17, and `implementation project(':expo-modules-core')`.
- `android/src/main/AndroidManifest.xml`: Declares `android.permission.ACTIVITY_RECOGNITION`.
- `android/src/main/java/expo/modules/stepsensors/StepSensorsModule.kt`:
  - `isStepCounterAvailable()`: Checks `SensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER)`.
  - `getPermissionStatus()` / `requestPermission()`: Runtime `ACTIVITY_RECOGNITION` check & request on Android 10+ (API 29+).
  - `startListening()` / `stopListening()` / `OnDestroy`: Guards against duplicate `SensorEventListener` registration and releases listener on stop/destroy.
  - **No Accelerometer Fallback:** Intentionally omits accelerometer step estimation (`ADR-SEN-002`).
