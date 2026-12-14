# Screen-by-Screen Workflows

**Document ID:** DOC-09-SUP-2  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Detailed screen-level workflow specification for all **15** R1 screens, **4** Conditional R1-Gated PPG screens, and **9** Deferred R2/R3 screen notes using exact `DOC-08` `SCR-*` IDs.  
**References:** `DOC-05`, `DOC-06`, `DOC-07`, `DOC-08` (`SCREEN_INVENTORY.md`, `CONTENT_HIERARCHY.md`).

---

## 1. Release 1 Active Screen Workflows (15 Screens)

### `SCR-ONB-001` — Welcome & Disclaimer
- **Purpose:** Introduce Wellness Companion's offline privacy and obtain non-diagnostic disclaimer acknowledgment (`US-ONB-001`).
- **Entry:** App launch when `onboarding_completed = false` (100% offline).
- **Information Displayed:** Heading, everyday wellness overview, local-only privacy summary, non-diagnostic disclaimer. *(No login/account fields or marketing hype.)*
- **Actions:**
  - `ACT-ONB1-01` **Continue / Acknowledge:** Precondition: Disclaimer visible -> Saves step state -> Navigates to `SCR-ONB-002` -> Fail: Retry if DB init error (`FR-ONB-001.01`).
- **Exit & Accessibility:** Next -> `SCR-ONB-002`; Back -> Exits app. `48dp+` button, `200%` text scaling, TalkBack heading-first reading order.

### `SCR-ONB-002` — Units & Daily Goals
- **Purpose:** Configure preferred units (`ml`/`oz`, `km`/`mi`) and conservative daily step/water goals (`US-ONB-002`).
- **Entry:** From `SCR-ONB-001` (offline).
- **Information Displayed:** Unit selectors, step goal input, water goal input + *"Targets are adjustable estimates, not medical advice."*
- **Actions:**
  - `ACT-ONB2-01` **Save & Continue:** Validates `VR-002` -> persists prefs -> `SCR-ONB-003` -> Fail: Inline range error (`VAL-ERR-002`).
  - `ACT-ONB2-02` **Skip with Defaults:** Applies conservative metric defaults -> `SCR-ONB-003` (`FR-ONB-002.02`).
- **Exit & Accessibility:** Back -> `SCR-ONB-001`. Labeled radio/segment controls, numeric keyboard, non-color selection cues.

### `SCR-ONB-003` — Permission Rationale
- **Purpose:** Explain optional Activity and Notification permissions before any OS prompt (`FR-ONB-003.01`).
- **Entry:** From `SCR-ONB-002` (offline).
- **Information Displayed:** Plain-language cards for Steps and Reminders. *(Camera permission is NOT shown or requested here.)*
- **Actions:**
  - `ACT-ONB3-01` **Allow Activity / Notifications (Optional):** Triggers OS prompt on user tap; denial is non-blocking (`FR-ONB-003.02`).
  - `ACT-ONB3-02` **Finish Setup:** Sets `onboarding_completed = true` -> `SCR-HOME-001` -> Fail: DB retry (`FR-ONB-001.02`).
- **Exit & Accessibility:** Finish -> `SCR-HOME-001`; Back -> `SCR-ONB-002`. Clear action labels, `48dp+` buttons.

### `SCR-HOME-001` — Home Dashboard (Tab 1)
- **Purpose:** Calm daily overview of Water, Steps, and Check-in status (`US-DASH-001`–`003`).
- **Entry:** Onboarding completion, returning launch, or Tab 1 tap (offline).
- **Information Displayed:** Greeting + local date + Settings gear; Hydration card; Steps card; Check-in card; Non-diagnostic footer. *(Pulse card hidden while PPG gated `IA-OI-002`; never displays stale/fake numbers.)* Empty: `"—"` / `"No check-in today"`.
- **Actions:**
  - `ACT-HOME-01` **Quick-Add Water:** Logs preset (`+250 ml` / `oz`) -> updates Hydration card immediately (`FR-DASH-001.02`).
  - `ACT-HOME-02` **Open Steps Detail:** Navigates to `SCR-ACT-001`.
  - `ACT-HOME-03` **Open Daily Check-in:** Navigates to `SCR-WEL-001`.
  - `ACT-HOME-04` **Open Settings:** Navigates to `SCR-SET-001`.
- **Exit & Accessibility:** Tab switches, stack pushes; Back -> Exit app. Single-column focus order, `>= 48dp` cards/buttons, `200%` scalable text.

### `SCR-ACT-001` — Steps & Activity Detail
- **Purpose:** Show step progress, sensor status, and carry/background honesty notes (`US-ACT-001`–`003`).
- **Entry:** Tap Steps card on `SCR-HOME-001` (offline).
- **Information Displayed:** Today's steps, goal %, carry-location & OEM background notice (`FR-ACT-005`). Empty/Error: `"Step sensor unavailable on this device"` (never fake `0`).
- **Actions:**
  - `ACT-ACT1-01` **Grant / Open OS Settings (when denied):** Opens permission prompt or OS App Info (`FR-ACT-004.02`).
- **Exit & Accessibility:** Back -> `SCR-HOME-001`. Non-color progress bar + text percentage.

### `SCR-HYD-001` — Water Overview (Tab 2)
- **Purpose:** Fast `<= 2`-tap water logging, undo/delete, and today's log list (`US-HYD-001`–`004`).
- **Entry:** Tab 2 tap, Home Water card, or hydration notification tap (offline).
- **Information Displayed:** Today's total / goal, progress bar, preset buttons, today's timestamped log list. Empty: `"0 ml"` + quick-add prompt.
- **Actions:**
  - `ACT-HYD1-01` **Tap Preset (`250 ml` / `500 ml`):** Inserts `water_logs` -> updates total + shows brief Undo (`FR-HYD-001.01`).
  - `ACT-HYD1-02` **Tap Undo / Delete Entry:** Removes entry & recalculates total (`FR-HYD-003.01`–`.02`).
  - `ACT-HYD1-03` **Open Custom / Goal Sheet:** Opens `SCR-HYD-002`.
- **Exit & Accessibility:** Back -> `SCR-HOME-001`. `48dp+` presets, TalkBack announces updated total & Undo action.

### `SCR-HYD-002` — Custom Intake & Goal Sheet
- **Purpose:** Enter custom water amount or adjust daily hydration goal (`US-HYD-001`, `US-HYD-003`).
- **Entry:** From `SCR-HYD-001` (offline).
- **Information Displayed:** Numeric input, active unit (`ml`/`oz`), conservative goal disclaimer.
- **Actions:**
  - `ACT-HYD2-01` **Save Custom / Goal:** Validates `VR-001` / `VR-002` -> saves -> closes to `SCR-HYD-001` -> Fail: Inline error (`VAL-ERR-001`, `.002`).
  - `ACT-HYD2-02` **Cancel:** Discards input -> closes to `SCR-HYD-001`.
- **Exit & Accessibility:** Dismiss/Back -> `SCR-HYD-001`. Numeric keyboard, focus on input, announced validation errors.

### `SCR-REM-001` — Routines & Reminders (Tab 3)
- **Purpose:** Manage Hydration and Sedentary reminders and view permission/battery status (`US-REM-001`–`004`).
- **Entry:** Tab 3 tap (offline).
- **Information Displayed:** Hydration toggle + summary, Sedentary (*"Movement Break"*) toggle + summary, quiet-hours summary, permission/Doze banner if needed. Empty: All OFF by default.
- **Actions:**
  - `ACT-REM1-01` **Toggle Reminder ON/OFF:** ON checks permission & schedules; OFF cancels OS queue immediately (`FR-REM-001.02`).
  - `ACT-REM1-02` **Open Schedule Editor:** Navigates to `SCR-REM-002`.
  - `ACT-REM1-03` **Open OS Settings / Battery Help:** Recovery for denied permissions (`FR-REM-004.02`, `.005`).
- **Exit & Accessibility:** Back -> `SCR-HOME-001`. Switch roles & clear state labels.

### `SCR-REM-002` — Reminder & Quiet Hours Editor
- **Purpose:** Configure interval, active window, and overnight quiet hours (`US-REM-001`–`003`).
- **Entry:** From `SCR-REM-001` (offline).
- **Information Displayed:** Interval selector, active start/end time, global quiet-hours start/end, non-exact delivery note.
- **Actions:**
  - `ACT-REM2-01` **Save Schedule:** Validates `start != end` (`VAL-ERR-003`) -> computes overnight wrap (`BR-005`) & stagger (`FR-REM-003.02`) -> `SCR-REM-001`.
  - `ACT-REM2-02` **Cancel:** Discards edits -> `SCR-REM-001`.
- **Exit & Accessibility:** Back -> `SCR-REM-001`. Accessible time pickers with clear labels.

### `SCR-WEL-001` — Daily Wellness Check-In
- **Purpose:** Record self-reported sleep duration, `1–5` energy level, and optional notes (`US-WEL-001`–`002`, `US-SLP-001`–`002`).
- **Entry:** Home Check-in card or `SCR-HIS-002` (offline).
- **Information Displayed:** Labeled `1–5` energy scale, sleep `h`/`m` inputs (*"Self-reported"*), optional note (`<= 500` chars). Empty: Unselected fields.
- **Actions:**
  - `ACT-WEL1-01` **Save Check-in:** Validates non-empty (`VAL-ERR-006`), `VR-003`–`005` -> saves `wellness_checkins` -> returns to caller.
  - `ACT-WEL1-02` **Delete Check-in (when editing):** Prompts confirmation -> deletes row -> returns to caller (`FR-WEL-002.02`).
  - `ACT-WEL1-03` **Back / Cancel with Unsaved Edits:** Prompts Discard / Keep Editing (`FR-WEL-001.01`).
- **Exit & Accessibility:** Save/Delete/Discard -> Caller. `48dp+` energy options with text + non-color selection.

### `SCR-HIS-001` — Daily History List (Tab 4)
- **Purpose:** Browse past local dates in reverse chronological order (`US-HIS-001`–`002`).
- **Entry:** Tab 4 tap (offline).
- **Information Displayed:** Date rows with step, water, and check-in summary. *(No R2 charts/PDFs.)* Empty: `"No history yet"` / `"No data"`.
- **Actions:**
  - `ACT-HIS1-01` **Select Date Row:** Navigates to `SCR-HIS-002`.
- **Exit & Accessibility:** Back -> `SCR-HOME-001`. TalkBack announces date + summary per row.

### `SCR-HIS-002` — History Day Detail
- **Purpose:** Inspect individual water logs and check-in details for a selected date (`US-HIS-001`–`002`).
- **Entry:** From `SCR-HIS-001` (offline).
- **Information Displayed:** Date heading, steps, individual water entries (in current units), sleep/energy/note. Empty: `"No data"`.
- **Actions:**
  - `ACT-HIS2-01` **Log / Edit Check-in for Date:** Opens `SCR-WEL-001`.
- **Exit & Accessibility:** Back -> `SCR-HIS-001`. Clear section headings.

### `SCR-SET-001` — Settings Overview
- **Purpose:** Manage units, daily goals, live permissions, battery guidance, and disclaimers (`US-SET-001`–`002`).
- **Entry:** Settings gear on `SCR-HOME-001` (offline).
- **Information Displayed:** Units (`ml`/`oz`, `km`/`mi`), step/water goals, live permission statuses, Wellness Disclaimer, version.
- **Actions:**
  - `ACT-SET1-01` **Edit Units / Goals:** Updates prefs non-destructively (`FR-SET-001.02`) -> Fail: `VAL-ERR-002`.
  - `ACT-SET1-02` **Open Privacy & Data:** Navigates to `SCR-PRV-001`.
  - `ACT-SET1-03` **Open OS App Settings / Disclaimer:** Opens OS App Info or offline disclaimer (`<= 2` taps).
- **Exit & Accessibility:** Back -> `SCR-HOME-001`. Grouped list with `48dp+` rows.

### `SCR-PRV-001` — Privacy & Data Controls
- **Purpose:** Display offline Privacy Summary, export local records, and initiate full deletion (`US-PRV-001`–`003`).
- **Entry:** From `SCR-SET-001` (offline).
- **Information Displayed:** Data inventory, local-only & camera privacy notes, Export button, separated Delete All Data button.
- **Actions:**
  - `ACT-PRV1-01` **Export Personal Data:** Shows sensitive-data warning -> invokes OS share/save sheet -> cleans temp file (`FR-PRV-002`).
  - `ACT-PRV1-02` **Delete All My Data:** Opens `SCR-PRV-002` confirmation dialog.
- **Exit & Accessibility:** Back -> `SCR-SET-001`. Destructive button visually & spatially separated.

### `SCR-PRV-002` — Delete All Confirmation Dialog
- **Purpose:** Prevent accidental irreversible deletion (`US-PRV-003`).
- **Entry:** From `SCR-PRV-001` (offline).
- **Information Displayed:** Clear list of what will be permanently deleted (all logs + scheduled reminders) and irreversibility warning.
- **Actions:**
  - `ACT-PRV2-01` **Cancel (Default Focus):** Closes dialog -> `SCR-PRV-001` (0 data touched).
  - `ACT-PRV2-02` **Confirm Delete:** Atomic SQLite wipe + cancels all OS alerts -> `SCR-ONB-001` -> Fail: Retry (`VAL-ERR-014`).
- **Exit & Accessibility:** Cancel/Back -> `SCR-PRV-001`; Confirm -> `SCR-ONB-001`. Default focus on Cancel.

---

## 2. Conditional R1-Gated PPG Screens (`SCR-PPG-001`–`004` — *Separate & Gated*)

- **`SCR-PPG-001` (Gate / Intro & Permission):** If PPG flag `false`, displays *"Camera pulse estimation is not enabled until validation completes"* (`ACT-PPG1-01` Back to Home). If `true`, shows limitations, in-memory privacy note, and `ACT-PPG1-02` Camera permission rationale -> `SCR-PPG-002` (or `SCR-PPG-004` on denial).
- **`SCR-PPG-002` (Scanner):** Shows placement guide, live signal-quality bar, and `ACT-PPG2-01` Cancel (immediately turns torch off). Poor signal routes to `SCR-PPG-004`; valid signal (`OI-007`) routes to `SCR-PPG-003`.
- **`SCR-PPG-003` (Result):** Displays BPM + **"Wellness Estimate — Not a Medical Diagnosis"** + context tag (`resting`, `post_walk`, etc.) + `ACT-PPG3-01` Save / `ACT-PPG3-02` Discard.
- **`SCR-PPG-004` (Error / Poor Signal):** Displays non-alarming retry or unavailable-hardware message with `0` BPM saved and `ACT-PPG4-01` Retry / Exit.

---

## 3. Future Release Workflows (Deferred — Excluded from R1)

- **Release 2 (Deferred):** `SCR-REM-003` (Medication/Vitamins), `SCR-REM-004` (Eye-strain 20-20-20), `SCR-WEL-002` (Guided Breathing), `SCR-HIS-003` (Trends/Correlations), `SCR-HIS-004` (PDF Export), `SCR-PRV-003` (Encrypted Local Backup/Restore).
- **Release 3 (Deferred):** `SCR-SET-002` (Health Connect / Apple Health), `SCR-SET-003` (Optional E2E Cloud Sync), `SCR-SET-004` (Language & Urdu RTL).
