# Algorithm Decision Records and Open Issues

**Document ID:** DOC-14-SUP-14 (`DOC14-15`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Proposed sensor/algorithm ADRs (`ADR-SEN-*`, `ADR-PPG-*`) and unresolved issues (`SEN-OI-*`). Existing root ADRs are preserved untouched.

---

## 1. Proposed Algorithm & Sensor ADRs

| ID | Context & Problem | Options Considered | Recommended Option & Reasoning | Trade-Offs & Dependencies | Validation Evidence | Status |
|---|---|---|---|---|---|---|
| **ADR-SEN-001** | Need low-power R1 step tracking without smartwatch | `TYPE_STEP_COUNTER`; `TYPE_STEP_DETECTOR`; Accelerometer | **Prefer `TYPE_STEP_COUNTER`** (`DOC14-04`): sensor-hub batching, survives app close between reboots | Unavailable on some ultra-budget phones (`OI-008`, `ARCH-OI-004`) | Platform docs only (`Not Tested`) | **Proposed** |
| **ADR-SEN-002** | Fallback when `TYPE_STEP_COUNTER` is absent | Software accelerometer; Honest `'unavailable'` / manual | **Do NOT silently substitute accelerometer** in R1; show honest unavailable/manual state | Lower feature coverage on sensorless phones, avoids battery drain & false steps | Engineering analysis | **Proposed** |
| **ADR-SEN-003** | Daily step aggregation & reboot handling | Raw event table; Consolidated `daily_activity` + `app_runtime_state` | **Consolidated daily row + reboot-safe delta** (`DOC-13`, `DOC14-04`) | Multi-day gap attributes delta to reconciliation day | Literature/arch review | **Proposed** |
| **ADR-SEN-004** | Sedentary reminder trigger logic | Continuous accelerometer; Time-window + quiet-hours schedule | **Time-window schedule (`expo-notifications`)** with non-prescriptive copy (`DOC14-07`) | Cannot detect sitting when phone is on desk | Architectural review | **Proposed** |
| **ADR-SEN-005** | Native integration & battery strategy | JS-only Expo Go; Custom Kotlin Expo Modules + Dev Builds | **Custom Kotlin Expo Modules** (`modules/step-sensors`, `modules/ppg-camera`), foreground-only camera | Requires Expo Dev Build (`RSK-003`, `ADR-004`) | `DOC-12` baseline | **Proposed** |
| **ADR-PPG-001** | PPG optical extraction & timing | Raw bitmap to JS; Native Kotlin `YUV_420_888` ROI mean + timestamps | **Native ROI mean + monotonic `t_ns`** in RAM only (`DOC14-08`) | Requires native camera/torch code | Platform docs (`Not Tested`) | **Proposed (Gated)** |
| **ADR-PPG-002** | PPG filtering & periodicity estimation | Peak-only; FFT-only; Detrend + Band-pass + Normalized Autocorrelation | **Detrend + Band-pass + Normalized Autocorrelation** (`DOC14-09`) | Needs resampling for irregular FPS; thresholds unvalidated | Literature review (`Not Tested`) | **Proposed (Gated)** |
| **ADR-PPG-003** | PPG quality gating & release policy | Show best guess; Strict quality gate + `PD-002` validation | **Strict quality gate (`0` BPM on poor signal)** + `PD-002` reference validation (`DOC14-10`, `DOC14-11`) | Higher rejection rate on shaky hands; prevents misleading numbers | `RSK-001`, `VAL-ERR-011` | **Pending Approval (`PD-002`)** |

---

## 2. Open Issues (`SEN-OI-001` – `006`)

| Issue ID | Description | Dependency | Status |
|---|---|---|---|
| **SEN-OI-001** (`OI-003`, `OI-008`) | Minimum Android API level & physical OEM device test matrix | `DOC-17` / QA | **Open** |
| **SEN-OI-002** | Experimental validation of step-anomaly upper-bound guard (`DOC14-05`) | Physical device testing | **Open** |
| **SEN-OI-003** (`PD-002`, `OI-007`) | PPG reference-device protocol, target MAE/LoA thresholds, and IRB/consent plan | Health Lead & PO | **Pending** |
| **SEN-OI-004** | Exact PPG sampling/resampling parameters, filter order, and autocorrelation score threshold | Engineering prototype (`Not Tested`) | **Blocked (`SEN-OI-003`)** |
| **SEN-OI-005** | Camera2 vs. CameraX selection for `modules/ppg-camera` across Android OEMs | `ARCH-OI-005` | **Open** |
| **SEN-OI-006** | Battery consumption baseline (% per hour/scan) on budget Android hardware | Physical device profiling | **Open** |
