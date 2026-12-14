# Screen Design Guidelines

**Document ID:** DOC-10-SUP-9  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Screen-specific visual hierarchy, component combinations, states, and accessibility guidance for all **15** R1 screens, **4** Conditional PPG screens, and **9** Deferred R2/R3 notes.  
**References:** `DOC-08` (`SCREEN_INVENTORY.md`, `CONTENT_HIERARCHY.md`), `DOC-09` (`SCREEN_BY_SCREEN_WORKFLOWS.md`).

---

## 1. Home Dashboard (`SCR-HOME-001`) — Special Hierarchy Guidance
Avoid equal-sized card grids. Order vertically by daily interaction frequency:
1. **Header:** Greeting + local date (`type.displayTitle` / `type.bodySupporting`) + Settings gear (`CMP-NAV-02`, `48dp+` *"Settings"*).
2. **Hero Hydration Card (`CMP-DAT-01` Hero Variant):** Most prominent card with `metricValue`, `ProgressBar`, and 1-tap `AppButton` (`+250 ml` / `oz`).
3. **Steps Card (`CMP-DAT-01` Standard):** Passive step count + goal progress (or `StateNoticeCard` if sensor missing/denied).
4. **Daily Check-in Card (`CMP-DAT-01` Compact):** Status summary + `AppButton` (*"Log check-in"* / *"Edit"*).
5. **Conditional Pulse Card *(Hidden while PPG flag is `false`, `IA-OI-002`)*:** Only shown if validated; displays `"Wellness Estimate"` badge.
6. **Footer:** Calm non-diagnostic disclaimer (`type.caption`).

---

## 2. All Release 1 Screen Guidelines (15 Screens)

| Screen ID | Visual Hierarchy & Primary Content | Primary & Secondary Actions | Components Used | Empty / Loading / Error & Accessibility Notes | Journey & Refs |
|---|---|---|---|---|---|
| `SCR-ONB-001` | Calm botanical accent -> `displayTitle` -> privacy & non-diagnostic disclaimer (`body`) | *Primary:* Continue (`AppButton`); *Sec:* Back | `CMP-FND-01`, `03`, `CMP-INP-01` | DB retry (`StateNoticeCard`); `48dp+`, `200%` scale | `UJ-ONB-001` / `US-ONB-001` |
| `SCR-ONB-002` | `screenTitle` -> Unit selectors -> Goal fields + estimate note | *Primary:* Save & Continue; *Sec:* Skip with defaults | `CMP-INP-02`, `03`, `CMP-INP-01` | `VAL-ERR-002` inline error; numeric keypad | `UJ-ONB-002` / `US-ONB-002` |
| `SCR-ONB-003` | `screenTitle` -> Activity rationale card -> Notification rationale card (no Camera) | *Primary:* Finish Setup; *Sec:* Allow per card | `CMP-FBK-03`, `CMP-INP-01` | Non-blocking denial; TalkBack card grouping | `UJ-ONB-002` / `FR-ONB-003` |
| `SCR-HOME-001` | Greeting + Gear -> Hero Water Card -> Steps Card -> Check-in Card -> Disclaimer | *Primary:* Quick-Add Water; *Sec:* Open Steps/Check-in/Settings | `CMP-NAV-01`, `02`, `CMP-DAT-01`, `02`, `CMP-FBK-01` | `"—"` / `"No check-in"`; 0 network banners; unequal card sizing | `UJ-DASH-001`, `UJ-HYD-001` / `US-DASH-001`–`003` |
| `SCR-ACT-001` | `screenTitle` -> Step `metricValue` & `ProgressBar` -> Carry/Doze notice | *Primary:* Grant/OS Settings (if denied); *Sec:* Back | `CMP-NAV-02`, `CMP-DAT-01`, `02`, `CMP-FBK-01`, `03` | `"Step sensor unavailable"` (no fake `0`); non-color progress | `UJ-ACT-001`, `002` / `US-ACT-001`–`003` |
| `SCR-HYD-001` | `screenTitle` -> Water `metricValue` & `ProgressBar` -> Preset row -> Today's log list | *Primary:* Preset quick-add; *Sec:* Custom/Goal sheet, Undo, Delete | `CMP-DAT-02`, `04`, `CMP-INP-01`, `CMP-FBK-02` | `"0 ml"` empty; wrapping `48dp+` presets; live Undo | `UJ-HYD-001` / `US-HYD-001`–`004` |
| `SCR-HYD-002` | Sheet title -> `NumericField` + unit -> conservative goal note | *Primary:* Save; *Sec:* Cancel | `CMP-INP-02`, `CMP-INP-01` | `VAL-ERR-001`/`002` inline; retains invalid input | `UJ-HYD-001`, `002` / `US-HYD-001`, `003` |
| `SCR-REM-001` | `screenTitle` -> Permission/Doze banner (if needed) -> Hydration & Movement Break rows | *Primary:* Toggle ON/OFF; *Sec:* Edit schedule, Battery help | `CMP-INP-04`, `CMP-FBK-03`, `01` | All OFF default; `accessibilityRole="switch"` | `UJ-REM-001`–`004` / `US-REM-001`–`004` |
| `SCR-REM-002` | `screenTitle` -> Interval selector -> Active window -> Overnight quiet hours | *Primary:* Save; *Sec:* Cancel | `CMP-FND-02`, `CMP-INP-01`, `CMP-FBK-01` | `VAL-ERR-003` (`start==end`); clear AM/PM or 24h labels | `UJ-REM-001`, `002` / `US-REM-001`–`003` |
| `SCR-WEL-001` | `screenTitle` -> Labeled `1–5` Energy scale -> Self-reported Sleep `h`/`m` -> Note (`<=500c`) | *Primary:* Save; *Sec:* Delete (confirm), Cancel (discard guard) | `CMP-WEL-01`, `02`, `CMP-INP-01`, `CMP-FBK-04` | `VAL-ERR-005`–`007`; non-color energy options | `UJ-WEL-001`, `UJ-SLP-001` / `US-WEL-001`–`002` |
| `SCR-HIS-001` | `screenTitle` -> Reverse-chronological `HistoryListItem` list | *Primary:* Tap date row | `CMP-NAV-01`, `CMP-DAT-03`, `CMP-FBK-01` | `"No history yet"` / `"No data"`; 0 R2 chart stubs | `UJ-HIS-001` / `US-HIS-001`–`002` |
| `SCR-HIS-002` | Date title -> Steps summary -> Water `LogEntryRow` list -> Check-in card | *Primary:* Log/Edit Check-in; *Sec:* Back | `CMP-NAV-02`, `CMP-DAT-04`, `CMP-FBK-01` | `"No data"` per empty section; unit-consistent | `UJ-HIS-001` / `US-HIS-001`–`002` |
| `SCR-SET-001` | `screenTitle` -> Units & Goals -> Permissions & Battery -> Privacy & About/Disclaimer | *Primary:* Edit pref / Open Privacy; *Sec:* OS Settings, Disclaimer | `CMP-FND-02`, `CMP-INP-03`, `02`, `CMP-INP-01` | `VAL-ERR-002`; `<= 2`-tap Disclaimer | `UJ-SET-001` / `US-SET-001`–`002` |
| `SCR-PRV-001` | `screenTitle` -> Offline Privacy Summary -> Export button -> Separated Delete All | *Primary:* Export; *Destructive:* Delete All My Data | `CMP-FND-02`, `CMP-INP-01`, `CMP-FBK-01` | `VAL-ERR-013` empty/cancel; spatial gap before Delete | `UJ-PRV-001`, `002` / `US-PRV-001`–`003` |
| `SCR-PRV-002` | Warning icon + title -> Exact wiped categories list -> Cancel (default) / Delete | *Safe Default:* Cancel; *Destructive:* Confirm Delete | `CMP-FBK-04`, `CMP-INP-01` | `VAL-ERR-014` retry; default focus on Cancel | `UJ-PRV-002` / `US-PRV-003` |

---

## 3. Conditional PPG Screens (`SCR-PPG-001`–`004` — *R1-Gated*)
- Visually isolated (`CMP-PPG-01`); never uses clinical ECG/hospital styling. `SCR-PPG-001` displays validation-pending notice when flag is `false`. `SCR-PPG-002` displays clear placement steps, non-color quality bar, and prominent Cancel. `SCR-PPG-003` displays BPM with **"Wellness Estimate — Not a Medical Diagnosis"** badge and context tag. `SCR-PPG-004` displays non-alarming retry guidance with `0` BPM shown.

## 4. Future Release Designs (Deferred — R2 & R3)
- **R2 (`SCR-REM-003`–`004`, `SCR-WEL-002`, `SCR-HIS-003`–`004`, `SCR-PRV-003`):** Extend `Routines`, `History`, and `Privacy` using existing `ScreenContainer`, `SectionHeader`, and `AppButton` tokens; all future charts must include text/table alternatives (`NFR-ACC-004.02`).
- **R3 (`SCR-SET-002`–`004`):** Extend `Settings` stack; RTL layout readiness via `flexDirection` / logical `start`/`end` properties (`NFR-COMP-002.02`).
