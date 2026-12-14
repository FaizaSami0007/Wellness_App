# Screen Inventory

**Document ID:** DOC-08-SUP-3  
**Parent Document:** [DOC-08 Information Architecture](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Complete screen inventory with unique `SCR-[AREA]-[NUMBER]` IDs across R1 (`15`), Conditional R1-Gated (`4`), R2 (`6`), and R3 (`3`).  
**References:** `DOC-04`, `DOC-05`, `DOC-06`, `DOC-07`.

---

## 1. Release 1 Active Screens (15 Screens)

| Screen ID | Screen Name | Parent Area | Release | Purpose & Primary Task | Secondary Actions | Key Information | Entry / Exit | Permissions & Offline | Empty / Error States | Accessibility & Refs |
|---|---|---|---|---|---|---|---|---|---|---|
| **SCR-ONB-001** | Welcome & Disclaimer | Onboarding | R1 | Introduce app & obtain disclaimer acknowledgment | Back/exit | Purpose, offline privacy, non-diagnostic notice | App Entry -> `SCR-ONB-002` | None; 100% offline | N/A; DB init retry | 48dp+ Next, 200% text / `US-ONB-001`, `FR-ONB-001` |
| **SCR-ONB-002** | Units & Daily Goals | Onboarding | R1 | Select `ml`/`oz`, `km`/`mi`, conservative goals | Skip with defaults | Unit toggles, step/water targets + estimate note | `SCR-ONB-001` -> `SCR-ONB-003` | None; 100% offline | Defaults prefilled; inline range error | Labeled controls / `US-ONB-002`, `FR-ONB-002` |
| **SCR-ONB-003** | Permission Rationale | Onboarding | R1 | Explain Activity & Notifications before OS prompt | Skip / Finish without granting | Plain-language rationales (no Camera asked) | `SCR-ONB-002` -> `SCR-HOME-001` | Optional Activity/Notif; offline | Denial non-blocking | TalkBack order / `US-ONB-002`, `FR-ONB-003` |
| **SCR-HOME-001** | Home Dashboard | Home (Tab 1) | R1 | Daily wellness overview & 1-tap water log | Open Steps, Check-in, Settings, (gated PPG) | Today's steps, water, check-in status, disclaimer | Tabs/Entry -> `SCR-ACT-001`, `SCR-HYD-001`, `SCR-WEL-001`, `SCR-SET-001` | None directly; 100% offline | `"—"` / `"No check-in"`; DB retry | Single-column, >=48dp / `US-DASH-001`–`003`, `FR-DASH-001`–`003` |
| **SCR-ACT-001** | Steps & Activity Detail | Home Stack | R1 | View step progress & carry/sensor status | Open OS Settings if denied; read help | Steps, goal %, sensor status, carry/Doze note | `SCR-HOME-001` -> `SCR-HOME-001` | `ACTIVITY_RECOGNITION`; offline | `"Sensor unavailable"` (no fake 0); fallback | Non-color progress / `US-ACT-001`–`003`, `FR-ACT-001`–`005` |
| **SCR-HYD-001** | Water Overview | Water (Tab 2) | R1 | 1-tap preset water logging & today's log | Open custom/goal sheet, Undo, Delete entry | Today's total, goal %, preset buttons, log list | Tabs -> `SCR-HYD-002` | None; 100% offline | `"0 ml"` + CTA; DB retry | 48dp+ presets, Undo focus / `US-HYD-001`–`004`, `FR-HYD-001`–`005` |
| **SCR-HYD-002** | Custom Intake & Goal Sheet | Water Modal | R1 | Enter custom water amount or adjust daily goal | Cancel | Numeric input, unit label, conservative goal note | `SCR-HYD-001` -> `SCR-HYD-001` | None; offline | Inline `VR-001`/`VR-002` errors | Numeric keypad, clear error / `US-HYD-001`, `US-HYD-003` |
| **SCR-REM-001** | Routines & Reminders | Routines (Tab 3) | R1 | Toggle hydration & sedentary reminders | Edit schedule/quiet hours, view battery help | Enabled toggles, next window, permission banner | Tabs -> `SCR-REM-002`, OS Settings | `POST_NOTIFICATIONS`; offline | All OFF default; denial banner | Clear switch labels / `US-REM-001`–`004`, `FR-REM-001`–`005` |
| **SCR-REM-002** | Reminder & Quiet Hours Editor | Routines Stack | R1 | Set interval, active window, and quiet hours | Cancel | Interval picker, start/end, overnight quiet hours | `SCR-REM-001` -> `SCR-REM-001` | `POST_NOTIFICATIONS`; offline | Invalid `start==end` error | Non-color time labels / `US-REM-001`–`003`, `BR-005` |
| **SCR-WEL-001** | Daily Wellness Check-in | Home/History Stack | R1 | Log sleep duration, energy (`1–5`), & optional notes | Edit, confirmed delete, discard guard | Energy scale, sleep h/m, 500-char note | `SCR-HOME-001`, `SCR-HIS-002` -> Caller | None; 100% offline | Blank check-in prompt; `VR-003`–`005` errors | Labeled scale + non-color / `US-WEL-001`–`002`, `US-SLP-001`–`002` |
| **SCR-HIS-001** | Daily History List | History (Tab 4) | R1 | Browse past dates in reverse chronological order | Tap date to open detail | Date rows with steps, water, check-in summary | Tabs -> `SCR-HIS-002` | None; 100% offline | `"No history yet"` / `"No data"`; DB retry | Screen-reader date summary / `US-HIS-001`–`002`, `FR-HIS-001`–`003` |
| **SCR-HIS-002** | History Day Detail | History Stack | R1 | View individual water logs & check-in for a date | Edit/log check-in for date | Date's steps, water entries, sleep/energy/note | `SCR-HIS-001` -> `SCR-HIS-001`, `SCR-WEL-001` | None; 100% offline | `"No data"` per empty card | Unit-consistent display / `US-HIS-001`–`002` |
| **SCR-SET-001** | Settings Overview | Settings Stack | R1 | Change units/goals, view permissions & disclaimer | Open Privacy/Data, OS Settings, Battery help | Units, goals, live permission statuses, version | `SCR-HOME-001` -> `SCR-PRV-001`, `SCR-HOME-001` | Reads OS permissions; offline | Inline goal error | <=2-tap disclaimer / `US-SET-001`–`002`, `FR-SET-001`–`003` |
| **SCR-PRV-001** | Privacy & Data Controls | Settings Stack | R1 | Read Privacy Summary, export data, initiate wipe | Trigger OS export sheet | Data inventory, camera note, Export & Delete btns | `SCR-SET-001` -> `SCR-PRV-002`, OS Share | None; 100% offline | `"No records to export"`; export error | Prominent destructive separation / `US-PRV-001`–`003` |
| **SCR-PRV-002** | Delete All Confirmation | Privacy Dialog | R1 | Confirm irreversible deletion of all local data | Cancel safely | Irreversibility warning (rows + alerts wiped) | `SCR-PRV-001` -> `SCR-ONB-001` (on wipe) or `SCR-PRV-001` | None; offline | Wipe failure retry | Safe default focus on Cancel / `US-PRV-003`, `FR-PRV-003` |

---

## 2. Conditional R1-Gated Screens (4 Screens — *Camera PPG*)

| Screen ID | Screen Name | Parent Area | Release | Purpose | Access Condition & Refs |
|---|---|---|---|---|---|
| **SCR-PPG-001** | PPG Gate / Intro & Permission | PPG Stack | **R1-Gated** | Show validation-pending notice if flag `false`; else show placement intro & Camera rationale | `PD-002`, `OI-007` / `US-PPG-001`, `FR-PPG-001`, `FR-PPG-005` |
| **SCR-PPG-002** | PPG Camera Scanner | PPG Stack | **R1-Gated** | Live fingertip guidance, signal-quality bar, bounded capture & Cancel | `CAMERA` + torch + flag `true` / `US-PPG-002`, `FR-PPG-002`–`003` |
| **SCR-PPG-003** | PPG Estimate Result | PPG Stack | **R1-Gated** | Show BPM as "Wellness Estimate — Not a Medical Diagnosis" + context tag + Save/Discard | Passed `OI-007` quality check / `US-PPG-003`, `FR-PPG-004` |
| **SCR-PPG-004** | PPG Poor-Signal / Error | PPG Stack | **R1-Gated** | Reject noisy scan without BPM; handle missing torch/denied camera safely | Triggered on failure/denial / `US-PPG-002`, `VAL-ERR-011` |

---

## 3. Future Release Screens (9 Deferred Screens — *Excluded from R1*)

- **Release 2 (6 Screens):** `SCR-REM-003` (Medication & Vitamin Reminders, `US-REM-005`), `SCR-REM-004` (Eye-Strain 20-20-20 Routines, `US-REM-005`), `SCR-WEL-002` (Guided Breathing, `US-HIS-003`), `SCR-HIS-003` (Weekly/Monthly Trends & Correlations, `US-HIS-003`), `SCR-HIS-004` (Doctor-Ready PDF Export, `US-HIS-003`), `SCR-PRV-003` (Encrypted Local Backup & Restore, `US-PRV-004`).
- **Release 3 (3 Screens):** `SCR-SET-002` (Optional Health Connect / Apple Health, `US-ACT-004`), `SCR-SET-003` (Optional E2E Cloud Sync, `US-SET-003`), `SCR-SET-004` (Language & Urdu RTL Settings, `US-SET-003`, `PD-006`).
