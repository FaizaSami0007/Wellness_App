# Sensor Processing Architecture

**Document ID:** DOC-14-SUP-01 (`DOC14-02`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** End-to-end sensor-processing pipeline within the `DOC-12` 5-layer architecture, native vs. TypeScript boundaries, and data transformation stages.

---

## 1. Five-Layer Alignment (`DOC-12`)

| Layer | Sensor Processing Responsibility | Allowed Language / Runtime | Forbidden |
|---|---|---|---|
| **Platform Integration (`modules/`, `src/platform/`)** | Direct OS sensor/camera/notification APIs (`SensorManager`, Camera2, `expo-notifications`); raw buffer capture and native-memory frame extraction | Kotlin / Java (Android native Expo Modules) + typed TS adapters | Direct SQLite writes, UI rendering, network calls |
| **Domain (`src/domain/`)** | Pure TypeScript normalization, reboot-delta math, goal progress math, PPG quality/periodicity rules (`VR-*`, `BR-*`) | Pure TypeScript | Native imports, `expo-sqlite`, React hooks |
| **Application (`src/features/*/hooks/`, services)** | Lifecycle orchestration, permission checks, launch/resume reconciliation, calling Data repositories | TypeScript + React hooks | Direct `SensorManager` or raw SQL |
| **Data (`src/database/`)** | Persisting `daily_activity`, `app_runtime_state`, `daily_goal_snapshots`, `reminder_rules`, gated `pulse_readings` (`DOC-13`) | TypeScript + `expo-sqlite` | Persisting raw camera frames or high-frequency accelerometer streams |
| **Presentation (`app/`, `src/components/`)** | Displaying aggregated steps, progress %, quality/unavailable states, and gated PPG UI | React Native TSX | Subscribing to raw sensor streams or computing raw DSP |

---

## 2. Native vs. TypeScript Processing Boundary

- **Must Execute in Native Code (Kotlin):**
  - `SensorManager` registration for `TYPE_STEP_COUNTER` / `TYPE_STEP_DETECTOR` (`modules/step-sensors`).
  - Camera2 `ImageReader` / CameraX `ImageAnalysis` `YUV_420_888` frame capture, `FLASH_MODE_TORCH` control, ROI red/luminance channel mean extraction, and frame timestamping (`modules/ppg-camera`). Passing raw 30fps bitmaps across the React Native JS bridge would cause severe memory/GC pressure and latency.
- **Reasonably Executes in TypeScript (Domain / Application):**
  - Cumulative-to-daily step delta & reboot detection (`StepNormalization`).
  - Daily goal percentage & hydration/wellness calculations.
  - Optional post-extraction 1D scalar signal preprocessing/BPM estimation on the 1D optical series (or kept in native Kotlin for deterministic timing, evaluated in `DOC14-09`).

---

## 3. Data Boundary Separation

1. **Raw Sensor Events:** Hardware step counter ticks; `YUV_420_888` camera planes in native RAM. *Never exposed to UI or persisted.*
2. **Normalized Sensor Events:** Typed JS objects `{ cumulativeSteps, timestampMs, sensorAvailable }` or `{ meanRed, timestampNs, droppedFrames }`.
3. **Aggregated Measurements:** Daily step total (`daily_activity.steps`), candidate pulse estimate (`bpm`, `signal_quality`).
4. **Derived Wellness Metrics:** Goal completion %, trend deltas (computed in hooks/domain, not stored).
5. **Persisted Records:** Only `DOC-13` SQLite tables (`daily_activity`, `app_runtime_state`, and gated `pulse_readings`).

---

## 4. Architecture Diagram

```mermaid
flowchart LR
    subgraph Native["Platform Integration (Native Kotlin)"]
        SC["SensorManager (TYPE_STEP_COUNTER)"]
        CAM["Camera2 + Torch (YUV_420_888 RAM only)"]
    end

    subgraph Adapter["Typed TS Adapters"]
        SA["StepSensorAdapter"]
        PA["PpgScannerAdapter (PD-002 Gated)"]
    end

    subgraph Domain["Domain & Quality Layer (Pure TS)"]
        SN["StepNormalization & Quality"]
        PQ["PPG Signal Quality & Estimator"]
    end

    subgraph Data["Data Layer (SQLite - DOC-13)"]
        DA[("daily_activity & app_runtime_state")]
        PR[("pulse_readings (Gated)")]
    end

    subgraph UI["Presentation Layer"]
        DASH["Dashboard & Activity UI"]
        PPGUI["Gated PPG UI"]
    end

    SC --> SA --> SN --> DA --> DASH
    CAM --> PA --> PQ --> PR --> PPGUI
```
