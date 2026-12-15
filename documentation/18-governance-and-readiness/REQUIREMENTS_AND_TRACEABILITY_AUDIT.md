# Requirements and Traceability Audit

**Document ID:** DOC-18-SUP-02  
**Parent Document:** [DOC-18 Governance Audit & Implementation Readiness](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** End-to-end chain verification from `DOC-01` Objectives -> `DOC-04`/`05` FR/NFRs -> `DOC-07` Stories -> `DOC-08`/`09` Screens -> `DOC-12` Modules -> `DOC-13` Tables -> `DOC-16` Tests -> `DOC-17` Launch Gates.

---

## 1. End-to-End Traceability Matrix

| Module / Area | Objective & FR/NFRs | Story (`DOC-07`) | Screen / Flow (`DOC-08`/`09`) | `DOC-12` / `DOC-13` | `DOC-16` Test / `DOC-17` Gate | Classification |
|---|---|---|---|---|---|---|
| **Onboarding** | `OBJ-01`, `FR-ONB-001`–`004` | `US-ONB-001`–`003` | `SCR-ONB-001`–`004`, `UJ-ONB-*` | `MOD-ONB`, `user_preferences`, `daily_goal_snapshots` | `FT-ONB-01`–`02`, `UT-01`, `DOC17-18` | **Fully Traceable** *(unimplemented)* |
| **Dashboard** | `OBJ-02`, `FR-DASH-001`–`003` | `US-DASH-001`–`003` | `SCR-HOME-001`, `UJ-DASH-*` | `MOD-DASH`, Summary Query | `FT-DASH-01`, `UT-02`, `DOC17-18` | **Fully Traceable** *(unimplemented)* |
| **Activity & Steps** | `OBJ-03`, `FR-ACT-001`–`005`, `NFR-COMP-001` | `US-ACT-001`–`003` | `SCR-ACT-001`, `UJ-ACT-*` | `MOD-ACT`, `modules/step-sensors`, `daily_activity`, `app_runtime_state` | `FT-ACT-01`–`02`, `TC-SEN-01`–`14`, `DOC16-11` | **Blocked by Open Decision** (`OI-003`, `OI-008`, `ARCH-OI-002`) |
| **Hydration** | `OBJ-04`, `FR-HYD-001`–`005`, `VR-001`–`002` | `US-HYD-001`–`004` | `SCR-HYD-001`–`002`, `UJ-HYD-*` | `MOD-HYD`, `water_logs`, `daily_goal_snapshots` | `FT-HYD-01`, `DB-TC-04` | **Fully Traceable** *(unimplemented)* |
| **Reminders** | `OBJ-04`, `FR-REM-001`–`005`, `BR-005` | `US-REM-001`–`004` | `SCR-REM-001`–`002`, `UJ-REM-*` | `MOD-REM`, `reminder_rules`, `scheduled_notifications` | `FT-REM-01`, `DB-TC-04` | **Fully Traceable** *(unimplemented)* |
| **Wellness & Sleep** | `OBJ-02`, `FR-WEL-001`–`003`, `FR-SLP-001`–`002` | `US-WEL-001`–`002`, `US-SLP-001`–`002` | `SCR-WEL-001`, `UJ-WEL-*` | `MOD-WEL`, `MOD-SLP`, `wellness_checkins` | `FT-WEL-01`, `DB-TC-04` | **Partially Traceable** (`OI-010` symptoms scope) |
| **History** | `FR-HIS-001`–`002` | `US-HIS-001`–`002` | `SCR-HIS-001`–`002`, `UJ-HIS-*` | `MOD-HIS`, Indexed History Queries | `FT-HIS-01`, `DB-TC-05` | **Fully Traceable** *(Tab 4 rename `AUD-002`)* |
| **Privacy & Settings** | `OBJ-06`, `FR-PRV-001`–`003`, `FR-SET-001`–`002`, `NFR-SEC-*` | `US-PRV-001`–`003`, `US-SET-001`–`002` | `SCR-PRV-001`, `SCR-SET-001`, `UJ-PRV-*` | `MOD-PRV`, `MOD-SET`, `app_runtime_state` | `FT-PRV-01`, `SEC-TC-01`–`09` | **Blocked by Open Decision** (`OI-005`, `OI-006`) |
| **Accessibility** | `OBJ-05`, `NFR-ACC-001`–`003`, `A11Y-*` | `US-ACC-001`–`002` | All 15 R1 Screens | `src/components/`, `src/theme/` | `A11Y-TC-001`–`015`, `UT-01`–`13` | **Partially Traceable** (`DES-OI-002`, `ARCH-OI-008`) |
| **Camera PPG** | `FR-PPG-001`–`005` | `US-PPG-001`–`003` | `SCR-PPG-001`–`004` (Gated) | `MOD-PPG`, `modules/ppg-camera`, `pulse_readings` | `FT-PPG-01`, `TC-PPG-01`–`13`, `DOC14-11` | **Conditional** (`PD-002`, `OI-007`) |
| **R2 / R3 Features** | `FR-HIS-003`, `FR-PRV-004`, `FR-REM-005`, `FR-ACT-004` | Deferred Stories | Deferred | Extension Seams Only | Deferred | **Deferred** |

---

## 2. Traceability Gap Summary

- `GAP-01` (`ARCH-OI-008`): `@testing-library/react-native` not yet installed for `A11Y-TC-014` component automation.
- `GAP-02` (`OI-003`, `OI-008`): Minimum Android API and 5–6 device OEM matrix not locked.
- `GAP-03` (`OI-005`, `OI-006`): SQLite encryption/backup policy and export format (`JSON` vs. `CSV`) remain open.
- `GAP-04` (`ARCH-OI-002`): Custom Android Dev Build pipeline (`eas.json` / local Android Studio) not yet configured.
- `GAP-05` (`OI-010`): Optional symptoms/tags inclusion inside R1 `wellness_checkins` remains open.
