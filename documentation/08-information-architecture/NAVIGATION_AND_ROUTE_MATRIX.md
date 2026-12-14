# Navigation and Route Matrix

**Document ID:** DOC-08-SUP-6  
**Parent Document:** [DOC-08 Information Architecture](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Product-level routing, presentation types, back behavior, and edge-case navigation rules (implementation deferred to `DOC-12`).  
**References:** `DOC-05`, `DOC-06`, `DOC-07`, `SCREEN_INVENTORY.md`.

---

## 1. Screen & Route Matrix (All 28 Screens)

| Screen ID | Screen Name | Parent Destination | Entry Action | Exit / Back Behavior | Presentation | Release | Access / Permission Dependencies | Related IDs |
|---|---|---|---|---|---|---|---|---|
| `SCR-ONB-001` | Welcome & Disclaimer | Root | First launch / post-wipe | Exit app on Back | Stack | R1 | `onboarding_completed = false` | `US-ONB-001`, `FR-ONB-001` |
| `SCR-ONB-002` | Units & Daily Goals | Onboarding | Next from `SCR-ONB-001` | Back -> `SCR-ONB-001` | Stack | R1 | None | `US-ONB-002`, `FR-ONB-002` |
| `SCR-ONB-003` | Permission Rationale | Onboarding | Next/Skip from `SCR-ONB-002` | Back -> `SCR-ONB-002`; Finish -> `SCR-HOME-001` | Stack | R1 | Optional Activity & Notif | `US-ONB-002`, `FR-ONB-003` |
| `SCR-HOME-001` | Home Dashboard | Tab Bar (Tab 1) | App launch / Tab 1 tap | Back -> Exit app | Tab | R1 | `onboarding_completed = true` | `US-DASH-001`–`003` |
| `SCR-ACT-001` | Steps & Activity Detail | Home Stack | Tap Steps card | Back -> `SCR-HOME-001` | Stack | R1 | Optional `ACTIVITY_RECOGNITION` | `US-ACT-001`–`003` |
| `SCR-HYD-001` | Water Overview | Tab Bar (Tab 2) | Tab 2 tap / Home Water card | Back -> `SCR-HOME-001` | Tab | R1 | None | `US-HYD-001`–`004` |
| `SCR-HYD-002` | Custom Intake & Goal Sheet | Water | Tap Custom or Edit Goal | Dismiss/Back -> `SCR-HYD-001` | Sheet/Modal | R1 | None | `US-HYD-001`, `US-HYD-003` |
| `SCR-REM-001` | Routines & Reminders | Tab Bar (Tab 3) | Tab 3 tap | Back -> `SCR-HOME-001` | Tab | R1 | Optional `POST_NOTIFICATIONS` | `US-REM-001`–`004` |
| `SCR-REM-002` | Reminder & Quiet Hours Editor | Routines Stack | Tap Edit Reminder / Quiet Hours | Back -> `SCR-REM-001` | Stack | R1 | Optional `POST_NOTIFICATIONS` | `US-REM-001`–`003` |
| `SCR-WEL-001` | Daily Wellness Check-in | Home / History | Tap Check-in card / Edit | Back -> Discard guard -> Caller | Stack/Modal | R1 | None | `US-WEL-001`–`002`, `US-SLP-001`–`002` |
| `SCR-HIS-001` | Daily History List | Tab Bar (Tab 4) | Tab 4 tap | Back -> `SCR-HOME-001` | Tab | R1 | None | `US-HIS-001`–`002` |
| `SCR-HIS-002` | History Day Detail | History Stack | Tap date row | Back -> `SCR-HIS-001` | Stack | R1 | None | `US-HIS-001`–`002` |
| `SCR-SET-001` | Settings Overview | Home Stack | Tap Settings gear | Back -> `SCR-HOME-001` | Stack | R1 | Reads OS permission states | `US-SET-001`–`002` |
| `SCR-PRV-001` | Privacy & Data Controls | Settings Stack | Tap Privacy & Data | Back -> `SCR-SET-001` | Stack | R1 | None | `US-PRV-001`–`003` |
| `SCR-PRV-002` | Delete All Confirmation | Privacy | Tap Delete All My Data | Cancel/Back -> `SCR-PRV-001` | Dialog | R1 | Explicit user confirmation | `US-PRV-003`, `FR-PRV-003` |
| `SCR-PPG-001` | PPG Gate / Intro & Permission | Home Stack | Tap Pulse card (if shown) | Back -> `SCR-HOME-001` | Stack | **R1-Gated** | `PD-002`, `OI-007`, `CAMERA` | `US-PPG-001`, `FR-PPG-001` |
| `SCR-PPG-002` | PPG Camera Scanner | PPG Stack | Start Scan | Cancel/Back -> Release torch -> `SCR-PPG-001` | Stack | **R1-Gated** | `CAMERA` + torch + flag `true` | `US-PPG-002`, `FR-PPG-002`–`003` |
| `SCR-PPG-003` | PPG Estimate Result | PPG Stack | Scan passes `OI-007` gate | Save/Discard/Back -> `SCR-HOME-001` | Stack | **R1-Gated** | Valid `good` signal | `US-PPG-003`, `FR-PPG-004` |
| `SCR-PPG-004` | PPG Poor-Signal / Error | PPG Stack | Poor signal / denied / no torch | Retry -> `SCR-PPG-001`; Exit -> `SCR-HOME-001` | Stack/Dialog | **R1-Gated** | None | `US-PPG-002`, `VAL-ERR-011` |
| `SCR-REM-003` | Medication & Vitamin Reminders | Routines | R2 entry | Back -> `SCR-REM-001` | Stack | **R2** | `POST_NOTIFICATIONS` | `US-REM-005` |
| `SCR-REM-004` | Eye-Strain 20-20-20 Routines | Routines | R2 entry | Back -> `SCR-REM-001` | Stack | **R2** | `POST_NOTIFICATIONS` | `US-REM-005` |
| `SCR-WEL-002` | Guided Breathing | Routines | R2 entry | Back -> `SCR-REM-001` | Stack | **R2** | None | `US-HIS-003` |
| `SCR-HIS-003` | Trends & Correlations | History | R2 entry | Back -> `SCR-HIS-001` | Stack | **R2** | None | `US-HIS-003` |
| `SCR-HIS-004` | Doctor-Ready PDF Export | History | R2 entry | Back -> `SCR-HIS-001` | Stack/Sheet | **R2** | None | `US-HIS-003` |
| `SCR-PRV-003` | Encrypted Local Backup/Restore | Privacy | R2 entry | Back -> `SCR-PRV-001` | Stack | **R2** | Storage / passphrase | `US-PRV-004` |
| `SCR-SET-002` | Health Connect / Apple Health | Settings | R3 entry | Back -> `SCR-SET-001` | Stack | **R3** | OS Health permissions | `US-ACT-004` |
| `SCR-SET-003` | Optional E2E Cloud Sync | Settings | R3 entry | Back -> `SCR-SET-001` | Stack | **R3** | Explicit opt-in + network | `US-SET-003` |
| `SCR-SET-004` | Language & Urdu RTL Settings | Settings | R3 entry | Back -> `SCR-SET-001` | Stack | **R3** | `PD-006` | `US-SET-003` |

---

## 2. Navigation Edge-Case Rules
- **Repeated Tab / Button Taps:** Debounce stack pushes so rapid double-taps never open duplicate screens (`SCR-SET-001` pushed twice).
- **Returning from OS Settings:** Trigger permission/sensor re-check on foreground focus (`FR-SET-002.01`).
- **Unsupported Feature / Invalid Route:** Redirect safely to `SCR-HOME-001` (or `SCR-PPG-001` gate notice if `/heart-rate` is invoked while flag is `false`).
