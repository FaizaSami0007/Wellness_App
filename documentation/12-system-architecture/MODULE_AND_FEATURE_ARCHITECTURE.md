# Module and Feature Architecture

**Document ID:** DOC-12-SUP-4  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define module boundaries, responsibilities, dependencies, and test boundaries for all 11 functional modules.

> **Dashboard Pattern (`ADR-ARCH-002`):** The Dashboard (`MOD-DASH`) consumes **read-only repository-backed summary queries** (and triggers `MOD-HYD` quick-add service) rather than circularly importing internal state from every feature module.

| Module ID | Name | Purpose | Screens (`DOC-08`) | Stories (`DOC-07`) | Application Services & Domain Models | Local Data & Platform Deps | Dependencies & Release | Test Boundary |
|---|---|---|---|---|---|---|---|---|
| **MOD-ONB** | Onboarding | First-launch disclaimer, defaults, optional permission rationales | `SCR-ONB-001`–`003` | `US-ONB-001`–`003` | `OnboardingService`, `UserPreferences` | `preferences` table; Permission adapters | `MOD-SET`, `MOD-PRV` / **R1** | Unit + UI flow + permission mocks |
| **MOD-DASH** | Dashboard | Daily overview & quick water-add | `SCR-HOME-001` | `US-DASH-001`–`003` | `DashboardSummaryService`, `DailyOverview` | Reads `daily_activity`, `water_logs`, `wellness_checkins` | Repos + `MOD-HYD` quick-add / **R1** | Integration + state-render tests |
| **MOD-ACT** | Activity & Steps | Capability check, offline step delta, reboot/midnight handling | `SCR-ACT-001` | `US-ACT-001`–`003` | `StepTrackingService`, `DailyActivity` | `daily_activity`; `modules/step-sensors` + `ACTIVITY_RECOGNITION` | `MOD-SET` (units) / **R1** | Pure delta unit tests + native mock + walk QA |
| **MOD-HYD** | Hydration | Preset/custom logging, undo/delete, goals, `ml`/`oz` | `SCR-HYD-001`–`002` | `US-HYD-001`–`004` | `HydrationService`, `WaterLog`, `VR-001`–`002` | `water_logs`; none (100% local) | `MOD-SET` (units) / **R1** | `VR-001`/`002` unit + SQLite repo tests |
| **MOD-REM** | Reminders | Hydration & sedentary schedules, quiet hours, OS reconciliation | `SCR-REM-001`–`002` | `US-REM-001`–`004` | `ReminderSchedulerService`, `ReminderRule`, `BR-005` | `reminder_rules`; `expo-notifications` | Optional `MOD-ACT` steps / **R1** | Quiet-hour/stagger unit + notif mock |
| **MOD-WEL** | Wellness Check-ins | Daily check-in CRUD, notes, unsaved-exit guard | `SCR-WEL-001` | `US-WEL-001`–`002` | `CheckinService`, `WellnessCheckin`, `VR-005` | `wellness_checkins`; none | `MOD-SLP` / **R1** | Form validation + repo tests |
| **MOD-SLP** | Sleep & Energy | Self-reported sleep (`0–1440m`) & labeled `1–5` energy scale | `SCR-WEL-001` | `US-SLP-001`–`002` | Shared with `MOD-WEL`, `VR-003`–`004` | `wellness_checkins` columns; none | `MOD-WEL` / **R1** | Bounds unit tests + A11y tests |
| **MOD-HIS** | History | Reverse-chronological daily history & day detail | `SCR-HIS-001`–`002` | `US-HIS-001`–`002` | `HistoryQueryService`, `DaySummary` | Reads all R1 log tables; none | Repos + `MOD-SET` / **R1** *(R2 extends)* | Seeded SQLite query tests |
| **MOD-PRV** | Privacy & Data | Privacy summary, local export, confirmed full wipe | `SCR-PRV-001`–`002` | `US-PRV-001`–`003` | `DataExportService`, `DataWipeService` | All tables + OS share sheet + `expo-notifications` cancel | Repos + `MOD-REM` / **R1** | Full wipe & export unit/integration tests |
| **MOD-SET** | Settings | Units, goals, live permission status, disclaimers | `SCR-SET-001` | `US-SET-001`–`002` | `SettingsService`, `PermissionStatusService` | `preferences`; OS permission & Settings APIs | `MOD-PRV` / **R1** *(R3 extends)* | Pref persistence + OS mock tests |
| **MOD-PPG** | Conditional PPG | Validation-gated fingertip pulse estimate (isolated) | `SCR-PPG-001`–`004` | `US-PPG-001`–`003` | `PpgSessionService`, `PulseReading`, `BR-009`–`010` | `pulse_readings`; `modules/ppg-camera` + `CAMERA`/torch | **None** (isolated; `PD-002`, `OI-007`) / **R1-Gated** | Signal-quality unit + reference study |
