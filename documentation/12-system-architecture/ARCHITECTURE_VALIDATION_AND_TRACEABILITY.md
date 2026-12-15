# Architecture Validation and Traceability

**Document ID:** DOC-12-SUP-13  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Map `DOC-01`–`DOC-11` requirements and stories to `DOC-12` modules, layers, data flows, and verification methods.

| Source IDs | Requirement / Need | Architecture Component / Layer | Module | Data Flow / Path | Release | Verification | Coverage |
|---|---|---|---|---|---|---|---|
| `US-ONB-001`–`003`, `FR-ONB-001`–`004` | Account-free onboarding & rationales | Presentation (`app/onboarding/`) + `OnboardingService` + `PreferencesRepo` | `MOD-ONB` | UI -> Service -> SQLite prefs | R1 | Unit + UI + Perm QA | Covered |
| `US-DASH-001`–`003`, `FR-DASH-001`–`003` | Daily overview & quick water | Presentation (`app/(tabs)/index.tsx`) + `DashboardSummaryService` | `MOD-DASH` | SQLite Summary Queries -> UI | R1 | Integration + Rollover QA | Covered |
| `US-ACT-001`–`003`, `FR-ACT-001`–`005` | Offline steps, reboot delta, fallback | `StepSensorAdapter` + `StepNormalization` + `ActivityRepo` | `MOD-ACT` | `modules/step-sensors` -> SQLite | R1 | Delta unit + Physical walk | **Partial** (`OI-003`, `ARCH-OI-004`) |
| `US-HYD-001`–`004`, `FR-HYD-001`–`005` | `<=2`-tap water, undo, `ml`/`oz` | `HydrationService` + `VR-001`/`002` + `WaterRepo` | `MOD-HYD` | UI -> Domain -> SQLite -> Hook | R1 | `VR` unit + Repo tests | Covered |
| `US-REM-001`–`004`, `FR-REM-001`–`005` | Quiet hours, reconciliation, Doze help | `ReminderSchedulerService` + `NotificationAdapter` + `ReminderRepo` | `MOD-REM` | SQLite rules <-> `expo-notifications` | R1 | Quiet-hour unit + Device QA | Covered |
| `US-WEL-001`–`002`, `US-SLP-001`–`002` | Check-in, sleep, accessible energy | `CheckinService` + `VR-003`–`005` + `CheckinRepo` | `MOD-WEL`, `MOD-SLP` | UI -> Domain -> SQLite | R1 | Form + A11y QA | Covered |
| `US-HIS-001`–`002`, `FR-HIS-001`–`003` | Reverse-chronological daily history | `HistoryQueryService` + SQLite indexes | `MOD-HIS` | Indexed SQLite read -> UI | R1 | Seeded DB query tests | Covered |
| `US-PRV-001`–`003`, `US-SET-001`–`002` | Privacy, export, full wipe, settings | `DataExportService`, `DataWipeService`, `SettingsService` | `MOD-PRV`, `MOD-SET` | SQLite Tx + OS Notif Cancel + Share | R1 | Wipe QA + Proxy audit | **Partial** (`OI-005`, `OI-006`) |
| `US-ACC-001`–`002`, `A11Y-*` | `48dp+`, `200%` text, TalkBack, AA | Shared `src/components/` + `src/theme/` tokens | All R1 | Theme tokens -> Accessible primitives | R1 | `A11Y-TC-001`–`015` | **Partial** (`DES-OI-002`) |
| `US-OFF-001`, `US-REL-001`, `NFR-OFF-001` | Offline parity & fault isolation | Local SQLite + typed error boundaries | All R1 | 100% on-device CRUD | R1 | Airplane-mode & fault QA | Covered |
| `US-PPG-001`–`003`, `FR-PPG-001`–`005` | Gated PPG pulse estimation | `PpgScannerAdapter` + `PpgSessionService` (Isolated) | `MOD-PPG` | In-memory frames -> Quality gate -> SQLite | **R1-Gated** | `OI-007` reference study | **Gated** (`PD-002`, `OI-007`) |
| `US-REM-005`, `HIS-003`, `PRV-004`, `ACT-004`, `SET-003` | R2/R3 deferred capabilities | Clean repo/adapter extension points | Deferred | Excluded from R1 bundle | **R2/R3** | Scope audit | Deferred |
