# DOC-14 — Sensor Processing & Health Algorithms

| Field | Value |
|---|---|
| **Document ID** | `DOC-14` (`DOC14-01`) |
| **Version** | `0.1.0` |
| **Status** | `Draft` |
| **Date** | `2026-12-15` |
| **Product** | Wellness Companion *(working name; final branding pending `PD-006`)* |
| **Phase** | Phase 4.3 — Sensor Processing & Health Algorithms |
| **Core Stack Baseline** | React Native `0.81.5`, Expo SDK `54`, TypeScript `~5.9.2`, `expo-sqlite ~16.0.0` |

---

## 1. Purpose, Scope & Scientific Stance

This specification defines the **Sensor Processing & Health Algorithms (`DOC-14`)** for **Wellness Companion**. It evaluates technical feasibility, specifies step-tracking and non-diagnostic wellness algorithms, and establishes a strict quality-gated, validation-gated architecture for conditional camera-based fingertip PPG.

- **Non-Diagnostic Rule:** Wellness Companion is an everyday wellness tool, **not** a medical device. It must not diagnose, treat, prevent, or clinically monitor disease, nor present unvalidated estimates as clinical measurements.
- **Documentation-Only Scope:** Existing placeholders (`modules/step-sensors/README.md`, `modules/ppg-camera/README.md`) and `src/` remain untouched. Zero sensor code was implemented or executed on physical devices.

---

## 2. Scope Summary by Release

- **Release 1 Core:** Phone-based step tracking (`TYPE_STEP_COUNTER` primary, reboot-safe delta, honest unavailable fallback), non-diagnostic hydration/sleep/energy/goal progress calculations, and time-window sedentary/hydration reminders.
- **Conditional R1-Gated (`PD-002`):** Camera-based fingertip PPG (`modules/ppg-camera`, `pulse_readings`). Strictly isolated; disabled by default (`ppg_feature_enabled = 0`); requires reference-device validation (`DOC14-11`, `OI-007`) before release.

---

## 3. Document Index (`16` Deliverables — All `Draft`)

| # | Code | File | Focus |
|---|---|---|---|
| 1 | `DOC14-01` | [`README.md`](./README.md) | Master overview, scope, governance, index |
| 2 | `DOC14-02` | [`SENSOR_PROCESSING_ARCHITECTURE.md`](./SENSOR_PROCESSING_ARCHITECTURE.md) | 5-layer pipeline, native vs. TS boundary, Mermaid diagram |
| 3 | `DOC14-03` | [`ANDROID_SENSOR_CAPABILITY_AND_COMPATIBILITY.md`](./ANDROID_SENSOR_CAPABILITY_AND_COMPATIBILITY.md) | Android sensors, Camera2/torch, permissions, SDK 54 Dev Builds |
| 4 | `DOC14-04` | [`STEP_TRACKING_ALGORITHM_SPECIFICATION.md`](./STEP_TRACKING_ALGORITHM_SPECIFICATION.md) | `TYPE_STEP_COUNTER` delta math, reboot resets, pseudocode |
| 5 | `DOC14-05` | [`STEP_DATA_QUALITY_AND_RECONCILIATION.md`](./STEP_DATA_QUALITY_AND_RECONCILIATION.md) | Quality tags, monotonicity, duplicate & anomaly guards |
| 6 | `DOC14-06` | [`ACTIVITY_AGGREGATION_AND_DAILY_METRICS.md`](./ACTIVITY_AGGREGATION_AND_DAILY_METRICS.md) | Goal progress math, `daily_goal_snapshots`, derived metric exclusions |
| 7 | `DOC14-07` | [`SEDENTARY_AND_REMINDER_ALGORITHM.md`](./SEDENTARY_AND_REMINDER_ALGORITHM.md) | Quiet hours (`BR-005`), non-inference rule, OS notification sync |
| 8 | `DOC14-08` | [`PPG_SYSTEM_ARCHITECTURE.md`](./PPG_SYSTEM_ARCHITECTURE.md) | Isolated conditional PPG architecture, 6-stage memory boundary |
| 9 | `DOC14-09` | [`PPG_SIGNAL_PROCESSING_AND_HEART_RATE_ALGORITHM.md`](./PPG_SIGNAL_PROCESSING_AND_HEART_RATE_ALGORITHM.md) | 15-stage DSP pipeline, autocorrelation recommendation, caveats |
| 10 | `DOC14-10` | [`PPG_SIGNAL_QUALITY_AND_FAILURE_HANDLING.md`](./PPG_SIGNAL_QUALITY_AND_FAILURE_HANDLING.md) | Quality gating, failure modes, zero-fabrication rule |
| 11 | `DOC14-11` | [`PPG_VALIDATION_AND_REFERENCE_TEST_PROTOCOL.md`](./PPG_VALIDATION_AND_REFERENCE_TEST_PROTOCOL.md) | Reference study design, Bland–Altman stats, 5-tier release gate |
| 12 | `DOC14-12` | [`WELLNESS_AND_SLEEP_ALGORITHM_SPECIFICATION.md`](./WELLNESS_AND_SLEEP_ALGORITHM_SPECIFICATION.md) | Non-diagnostic hydration, energy, sleep, history calculations |
| 13 | `DOC14-13` | [`SENSOR_PERMISSIONS_PRIVACY_AND_BATTERY.md`](./SENSOR_PERMISSIONS_PRIVACY_AND_BATTERY.md) | Permission lifecycles, battery conservation, buffer/log hygiene |
| 14 | `DOC14-14` | [`SENSOR_TESTING_AND_DEVICE_VALIDATION_MATRIX.md`](./SENSOR_TESTING_AND_DEVICE_VALIDATION_MATRIX.md) | Step/PPG/General test cases & device matrix (`Not Tested`) |
| 15 | `DOC14-15` | [`ALGORITHM_DECISION_RECORDS_AND_OPEN_ISSUES.md`](./ALGORITHM_DECISION_RECORDS_AND_OPEN_ISSUES.md) | `ADR-SEN-001`–`005`, `ADR-PPG-001`–`003`, `SEN-OI-001`–`006` |
| 16 | `DOC14-16` | [`SENSOR_REQUIREMENTS_TRACEABILITY_AND_RESEARCH_SOURCES.md`](./SENSOR_REQUIREMENTS_TRACEABILITY_AND_RESEARCH_SOURCES.md) | Traceability matrix & authoritative Android/PPG source register |

---

## 4. Governance, Limitations & Next Phase

- **Preserved Pending Decisions:** `PD-001`, `PD-002`, `PD-006`, plus `OI-003`–`010`, `ARCH-OI-001`–`008`, `DB-OI-001`–`006`, and `SEN-OI-001`–`006` remain unresolved.
- **Key Limitations:** Expo Go does not support custom Kotlin sensor/camera modules (`RSK-003`); physical Android device testing (`OI-008`) has not yet occurred; PPG thresholds remain unvalidated hypotheses.
- **Next Recommended Phase:** **Phase 5.1 — `DOC-15`: Privacy, Security & Compliance** *(do not begin until authorized)*.
