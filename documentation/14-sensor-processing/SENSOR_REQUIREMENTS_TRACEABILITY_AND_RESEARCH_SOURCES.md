# Sensor Requirements Traceability and Research Sources

**Document ID:** DOC-14-SUP-15 (`DOC14-16`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Traceability from `DOC-04`–`DOC-13` to `DOC-14` components/tests, plus verified platform and scientific research sources.

---

## 1. Requirements Traceability Matrix

| Requirement / Story IDs | Algorithm / Sensor Component | Design Doc | Validation Method | Test Case | Release | Coverage |
|---|---|---|---|---|---|---|
| `FR-ACT-001`–`005`, `US-ACT-001`–`003`, `BR-006` | `TYPE_STEP_COUNTER` + reboot-safe delta + `daily_activity` | `DOC14-03`, `DOC14-04`, `DOC14-05` | Unit delta + Physical walk/reboot | `TC-SEN-01`–`14` | R1 | **Partial** (`OI-003`, `OI-008`) |
| `FR-DASH-001`, `FR-HIS-001` | Daily step & hydration goal progress (`daily_goal_snapshots`) | `DOC14-06`, `DOC14-12` | Unit math + Seeded SQLite | `TC-SEN-13`–`14` | R1 | Covered |
| `FR-REM-001`–`005`, `BR-005` | Time-window & quiet-hours reminder scheduling | `DOC14-07` | Quiet-hour unit + Device QA | `DOC-12` / `DOC-13` | R1 | Covered |
| `FR-HYD-001`–`005`, `FR-WEL-001`–`003`, `FR-SLP-001`–`002` | Non-diagnostic hydration, energy, sleep calculations | `DOC14-12` | `VR-001`–`005` unit tests | `DOC-05` / `DOC-07` | R1 | Covered |
| `FR-PPG-001`–`005`, `US-PPG-001`–`003`, `VAL-ERR-011` | Isolated Camera2 PPG pipeline + quality gate | `DOC14-08`–`DOC14-11` | Reference pulse oximeter/ECG study | `TC-PPG-01`–`13` | **R1-Gated** | **Gated** (`PD-002`, `OI-007`) |
| `NFR-BAT-001`, `NFR-PRV-002`, `NFR-SEC-002` | Sensor lifecycle, zero frame persistence, logging hygiene | `DOC14-13` | Profiler + Memory/Storage audit | `TC-GEN-04`–`05` | R1 | **Partial** (`SEN-OI-006`) |

---

## 2. Research Source Register

*Note: Official platform documentation and peer-reviewed literature below are distinct from unexecuted internal device tests.*

| Source ID | Title | Organization / Context | URL | Access Date | Claim / Decision Supported | Limitations |
|---|---|---|---|---|---|---|
| **SRC-AND-001** | *Motion Sensors (`TYPE_STEP_COUNTER`, `TYPE_STEP_DETECTOR`)* | Android Developers (Google) | https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion | 2026-12-15 | Cumulative reboot behavior, ~10s vs. <2s latency, `SensorManager` usage (`DOC14-03`, `DOC14-04`) | OEM HAL & batching vary across devices |
| **SRC-AND-002** | *Physical Activity Recognition Permission (`ACTIVITY_RECOGNITION`)* | Android Developers (Google) | https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview | 2026-12-15 | Runtime permission required from Android 10 (API 29+) for step sensors (`DOC14-03`, `DOC14-13`) | API 29+ scope; pre-29 behavior differs |
| **SRC-AND-003** | *Camera2 `YUV_420_888` & `ImageAnalysis` / `FLASH_MODE_TORCH`* | Android Developers (Google) | https://developer.android.com/training/camerax/analyze | 2026-12-15 | `YUV_420_888` multi-plane `rowStride`/`pixelStride`, `STRATEGY_KEEP_ONLY_LATEST`, torch session control (`DOC14-03`, `DOC14-08`) | Hardware lens/LED geometry & AE lock vary by OEM |
| **SRC-LIT-001** | *Smartphone Photoplethysmography Heart Rate Validation (Bland–Altman Studies)* | PubMed / PMC Indexed Literature | https://pmc.ncbi.nlm.nih.gov/ | 2026-12-15 | Resting smartphone PPG can correlate with ECG/oximeter, but motion/perfusion & higher HR bias widen LoA (`DOC14-11`) | Literature results do not validate our unbuilt algorithm (`PD-002`) |
