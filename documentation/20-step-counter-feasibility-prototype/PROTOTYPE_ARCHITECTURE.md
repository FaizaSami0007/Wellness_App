# Prototype Architecture

**Document ID:** DOC-20-SUP-01  
**Status:** Implemented (JS/TS + Kotlin Source) / Not Build-Verified  
**Date:** 2026-12-19

---

## 1. Isolated Layering

- **Native Kotlin (`modules/step-sensors/`):** `StepSensorsModule.kt` (`ExpoModulesCore`) registers `Sensor.TYPE_STEP_COUNTER` (`SensorManager.SENSOR_DELAY_UI`), checks `ACTIVITY_RECOGNITION` (API 29+), emits `onStepCountChanged`, and unregisters on `stopListening` / `OnDestroy`.
- **JS Native Bridge (`modules/step-sensors/index.ts`):** Uses `requireOptionalNativeModule('StepSensors')` so Expo Go and Jest do not crash when native code is absent.
- **Typed Adapter (`src/platform/stepSensorsAdapter.ts`):** Normalizes permission status, unavailable module/sensor states, and idempotent listener cleanup.
- **Pure Domain (`src/domain/stepProbe.ts`):** `computeSessionDelta` computes in-memory `currentCumulative - sessionBaseline`, clamps/rejects negative hardware values, and flags counter resets/reboots without negative deltas.
- **Prototype UI (`app/step-probe.tsx`):** Calm minimal screen using approved `DES-OI-002` contrast colors (`#526059`, `#276B50`, `#4A6E5B`), `AppState` resume permission check, and zero SQLite/PPG coupling.
