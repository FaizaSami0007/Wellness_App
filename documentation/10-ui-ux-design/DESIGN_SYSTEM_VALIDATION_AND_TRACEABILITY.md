# Design System Validation and Traceability

**Document ID:** DOC-10-SUP-11  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Trace `DOC-01`–`DOC-09` requirements, stories, screens, and journeys to `DOC-10` design principles, tokens, and components.

| Requirement / Story (`DOC-04`–`07`) | Design Principle (`DOC-10`) | Tokens / Components (`DOC-10`) | Screen (`DOC-08`) | Journey (`DOC-09`) | Release | Validation Method | Status |
|---|---|---|---|---|---|---|---|
| `US-ONB-001`–`003`, `FR-ONB-001`–`003` | `DP-01`, `DP-02`, `DP-06` | `ScreenContainer`, `AppButton`, `PermissionRationaleCard`, `type.body` | `SCR-ONB-001`–`003` | `UJ-ONB-001`, `002` | R1 | Usability & TalkBack QA | Draft |
| `US-DASH-001`–`003`, `FR-DASH-001`–`003` | `DP-01`, `DP-04`, `DP-05` | `MetricCard` (Hero/Standard/Compact), `BottomTabBar`, `StateNoticeCard` | `SCR-HOME-001` | `UJ-DASH-001` | R1 | Hierarchy & state QA | Draft |
| `US-ACT-001`–`003`, `FR-ACT-001`–`005` | `DP-02`, `DP-03` | `MetricCard`, `ProgressBar`, `StateNoticeCard`, `PermissionRationaleCard` | `SCR-ACT-001` | `UJ-ACT-001`, `002` | R1 | Physical device & fallback QA | Draft |
| `US-HYD-001`–`004`, `FR-HYD-001`–`005` | `DP-01`, `DP-05`, `DP-06` | `ProgressBar`, `AppButton`, `NumericField`, `UnitSelector`, `LogEntryRow`, `InlineBanner` | `SCR-HYD-001`, `002` | `UJ-HYD-001`, `002` | R1 | `<=2`-tap usability & `VR` QA | Draft |
| `US-REM-001`–`004`, `FR-REM-001`–`005` | `DP-04`, `DP-05` | `ReminderToggleRow`, `SectionHeader`, `PermissionRationaleCard` | `SCR-REM-001`, `002` | `UJ-REM-001`–`004` | R1 | Switch & quiet-hours QA | Draft |
| `US-WEL-001`–`002`, `US-SLP-001`–`002` | `DP-03`, `DP-05`, `DP-06` | `EnergyScaleSelector`, `SleepDurationInput`, `ConfirmDialog` | `SCR-WEL-001` | `UJ-WEL-001`, `UJ-SLP-001` | R1 | `<30s` check-in & non-color QA | Draft |
| `US-HIS-001`–`002`, `FR-HIS-001`–`003` | `DP-01`, `DP-02` | `HistoryListItem`, `LogEntryRow`, `StateNoticeCard` | `SCR-HIS-001`, `002` | `UJ-HIS-001` | R1 | Empty-period & unit QA | Draft |
| `US-PRV-001`–`003`, `US-SET-001`–`002` | `DP-02`, `DP-03`, `DP-04` | `AppButton` (Destructive), `ConfirmDialog`, `UnitSelector`, `ScreenHeader` | `SCR-SET-001`, `SCR-PRV-001`, `002` | `UJ-PRV-001`, `002`, `UJ-SET-001` | R1 | Wipe confirm & TalkBack QA | Draft |
| `US-ACC-001`–`002`, `NFR-ACC-001`–`004` | `DP-03` | `touchTargetMin: 48`, `200%` `type.*`, WCAG AA `color.*`, `AppText` | All R1 `SCR-*` | All R1 `UJ-*` | R1 | Contrast calc + `200%` + TalkBack | Draft |
| `US-OFF-001`, `US-REL-001`, `NFR-OFF-001` | `DP-02`, `DP-04` | `StateNoticeCard`, `InlineBanner`, `ConfirmDialog` | All R1 `SCR-*` | `UJ-OFF-001` | R1 | Airplane-mode & fault QA | Draft |
| `US-PPG-001`–`003`, `FR-PPG-001`–`005` | `DP-02`, `DP-05` | `PpgScannerView` *(Isolated & Gated)*, `ConfirmDialog` | `SCR-PPG-001`–`004` | `UJ-PPG-001`, `002` | **R1-Gated** | `OI-007` protocol + gate QA | Gated |

- **Palette Preservation:** All 5 established colors (`#173D32`, `#729783`, `#DDE9DF`, `#F6F4EC`, `#D99B78`) are preserved; contrast-failing text uses proposed AA-compliant companions (`#526059`, `#4A6E5B`, `#276B50`) pending `DES-OI-002`.
- **Coverage:** `15/15` R1 screens, `32/32` R1 stories, `4/4` R1-Gated PPG screens, and R2/R3 deferrals cleanly verified.
