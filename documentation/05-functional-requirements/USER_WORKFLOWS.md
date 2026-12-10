# End-to-End User Workflows

**Document ID:** DOC-05-SUP-2  
**Parent Document:** [DOC-05 Detailed Functional Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

---

## Core Flow Overview

```mermaid
flowchart LR
    Launch["App Launch"] --> CheckOnb{"Onboarding Done?"}
    CheckOnb -- No --> Onb["Onboarding + Disclaimer + Units/Goals"]
    Onb --> Home["Home Dashboard"]
    CheckOnb -- Yes --> Home
    Home --> Water["Water Logging"]
    Home --> Steps["Steps & Activity"]
    Home --> Routines["Hydration & Sedentary Reminders"]
    Home --> Checkin["Daily Check-in (Sleep & Energy)"]
    Home --> History["Daily History"]
    Home --> Settings["Settings, Privacy, Export & Wipe"]
    Home -. "Conditional / Gated" .-> PPG["Camera PPG Pulse Check"]
```

---

### WF-01: First Launch to Completed Onboarding
- **Actor:** First-time End User
- **Preconditions:** Fresh install or cleared app data (`onboarding_completed = false`).
- **Trigger:** User opens Wellness Companion.
- **Main Steps:**
  1. App initializes SQLite locally (`FR-PRV-001.01`).
  2. App routes to `/onboarding` and shows welcome & offline privacy overview (`FR-ONB-001.01`).
  3. User reviews and acknowledges the non-diagnostic wellness disclaimer.
  4. User selects units (`ml`/`oz`, `km`/`mi`) and reviews conservative step/water goals (`FR-ONB-002.01`).
  5. User sees permission rationales (Activity, Notifications) and optionally grants them (`FR-ONB-003.01`).
  6. App saves preferences + `onboarding_completed = true` and navigates to `/(tabs)` Home.
- **Alternative Flow:** User skips goal/unit customization (`FR-ONB-002.02`) or declines permissions (`FR-ONB-003.02`); onboarding still completes with conservative defaults.
- **Failure Flow:** If SQLite write fails, show retry prompt without crashing (`FR-ONB-001.02`).
- **Expected Outcome:** User lands on Home dashboard with zero account registration.
- **Related IDs:** `FR-ONB-001`–`003`, `FR-PRV-001`.

### WF-02: Returning User Opening the Dashboard
- **Actor:** Returning End User
- **Preconditions:** `onboarding_completed = true`.
- **Trigger:** User opens app from launcher.
- **Main Steps:** App initializes SQLite -> checks local date (`YYYY-MM-DD`) -> reconciles step counter delta & reminder queue -> renders Home cards (`FR-DASH-001.01`).
- **Alternative Flow:** Local midnight rollover occurred -> Home displays fresh daily counters while keeping yesterday in History (`FR-DASH-003.02`).
- **Failure Flow:** SQLite read failure -> displays recoverable error card with retry (`NFR-REL-002`).
- **Expected Outcome:** Current day's wellness overview loads offline.
- **Related IDs:** `FR-DASH-001`–`003`, `FR-ACT-003`, `FR-REM-004`.

### WF-03: Logging Water and Seeing Updated Progress
- **Actor:** End User
- **Preconditions:** On Home or Hydration tab.
- **Trigger:** User taps preset quick-add (`250 ml`) or enters custom amount.
- **Main Steps:** Validate amount (`VR-001`) -> insert `water_logs` row -> recalculate today's sum & goal % -> update UI + offer brief Undo (`FR-HYD-001.01`–`003`, `FR-HYD-003.01`).
- **Alternative Flow:** User taps Undo or deletes entry from log list -> row removed and total recalculated (`FR-HYD-003.02`).
- **Failure Flow:** Invalid custom input (`<= 0` or `> 5000 ml`) -> inline validation error, no DB write (`FR-HYD-001.02`).
- **Expected Outcome:** Updated hydration total persists across restarts.
- **Related IDs:** `FR-HYD-001`, `FR-HYD-003`, `FR-DASH-003.01`.

### WF-04: Reviewing Daily Steps
- **Actor:** End User
- **Preconditions:** Device has hardware step sensor and Activity permission granted.
- **Trigger:** User views Home Steps card or Activity details.
- **Main Steps:** Read cumulative hardware counter -> compute reboot-safe delta (`FR-ACT-003.02`) -> persist to `daily_activity` -> display steps and goal progress (`FR-ACT-002`).
- **Alternative Flow:** Sensor absent or permission denied -> see `WF-12` / `WF-14`.
- **Failure Flow:** Sensor read error -> retain last persisted valid count and show non-alarming status.
- **Expected Outcome:** Accurate local step count without GPS drain.
- **Related IDs:** `FR-ACT-001`–`005`.

### WF-05: Changing Daily Hydration Goals
- **Actor:** End User
- **Preconditions:** Onboarding complete.
- **Trigger:** User opens goal editor in Hydration or Settings.
- **Main Steps:** Display current goal + conservative estimate notice -> user enters new goal (`500..6000 ml`) -> validate (`VR-002`) -> persist and update progress bar (`FR-HYD-002`).
- **Alternative Flow:** User cancels edit -> prior goal preserved.
- **Failure Flow:** Out-of-bounds value -> inline error, prior goal preserved (`FR-ONB-004.02`).
- **Expected Outcome:** New goal applies immediately without altering historical intake logs.
- **Related IDs:** `FR-HYD-002`, `FR-SET-001.02`.

### WF-06: Enabling Hydration Reminders
- **Actor:** End User
- **Preconditions:** App open on Routines tab.
- **Trigger:** User toggles Hydration Reminders ON.
- **Main Steps:** Check `POST_NOTIFICATIONS` permission (show rationale if needed) -> user sets interval & active window -> save `reminder_rules` -> schedule local notifications excluding quiet hours (`FR-REM-001`, `FR-REM-003`).
- **Alternative Flow:** User toggles OFF -> cancel all pending hydration notifications immediately (`FR-REM-001.02`).
- **Failure Flow:** Notification permission denied -> save disabled/pending + show Settings link (`FR-REM-004.02`).
- **Expected Outcome:** Local reminders scheduled within waking hours.
- **Related IDs:** `FR-REM-001`, `FR-REM-003`–`005`.

### WF-07: Enabling Sedentary Reminders
- **Actor:** End User
- **Preconditions:** App open on Routines tab.
- **Trigger:** User toggles Sedentary Movement Reminders ON.
- **Main Steps:** Verify notification permission -> configure interval & active hours -> save `reminder_rules` -> schedule local movement-break alerts respecting quiet hours & hydration stagger cooldown (`FR-REM-002`, `FR-REM-003.02`).
- **Alternative Flow:** If step sensor is unavailable, operate as scheduled movement-break timer without posture claims (`FR-REM-002.02`).
- **Failure Flow:** Permission denied -> pending state + OS Settings link.
- **Expected Outcome:** Respectful movement prompts without spam.
- **Related IDs:** `FR-REM-002`–`005`.

### WF-08: Completing a Wellness Check-In
- **Actor:** End User
- **Preconditions:** User opens Daily Check-in.
- **Trigger:** User logs energy (`1–5`), sleep duration (`0–24h`), and/or optional note (`<= 500` chars).
- **Main Steps:** Validate inputs (`VR-003`–`005`) -> insert/update `wellness_checkins` -> return to Home/History with updated status (`FR-WEL-001`, `FR-SLP-001`–`002`).
- **Alternative Flow:** User taps Back with unsaved edits -> prompt to discard or keep editing (`FR-WEL-001.01`).
- **Failure Flow:** All fields blank -> prevent save with gentle prompt (`FR-WEL-001.02`).
- **Expected Outcome:** Subjective check-in saved offline in `< 30s`.
- **Related IDs:** `FR-WEL-001`–`003`, `FR-SLP-001`–`002`.

### WF-09: Reviewing Historical Records
- **Actor:** End User
- **Preconditions:** User navigates to History / Insights tab.
- **Trigger:** Tab focus or date selection.
- **Main Steps:** Query `daily_activity`, `water_logs`, `wellness_checkins` by local date descending -> format using current display units (`FR-HIS-001`, `FR-HIS-002.02`).
- **Alternative Flow:** Selected date has no entries -> display `"No data"` empty state (`FR-HIS-002.01`).
- **Failure Flow:** DB read error -> show retry message.
- **Expected Outcome:** Accurate historical log review offline.
- **Related IDs:** `FR-HIS-001`–`003`.

### WF-10: Exporting Local Data
- **Actor:** End User
- **Preconditions:** User opens Settings -> Data Management.
- **Trigger:** User taps "Export My Data".
- **Main Steps:** Display sensitive-data export warning -> user confirms -> serialize local tables to approved export file (`OI-006`) -> open OS share/save sheet -> clean temp file (`FR-PRV-002`).
- **Alternative Flow:** No records exist -> inform user cleanly (`FR-PRV-002.02`).
- **Failure Flow:** Share/write canceled or fails -> clean temp file and return without data loss.
- **Expected Outcome:** User saves local copy offline.
- **Related IDs:** `FR-PRV-002`.

### WF-11: Deleting All Local Data
- **Actor:** End User
- **Preconditions:** User opens Settings -> Data Management.
- **Trigger:** User taps "Delete All My Data".
- **Main Steps:** Display irreversible-deletion confirmation -> user confirms -> delete all rows across all SQLite tables -> cancel all scheduled notifications -> reset preferences/onboarding (`FR-PRV-003`).
- **Alternative Flow:** User cancels dialog -> zero data modified.
- **Failure Flow:** Partial DB wipe error -> surface error and retry without leaving phantom scheduled alerts.
- **Expected Outcome:** 0 user rows and 0 pending notifications remain.
- **Related IDs:** `FR-PRV-003`, `BR-012`.

### WF-12: Attempting a Feature Without Permission
- **Actor:** End User
- **Preconditions:** Required OS permission (`ACTIVITY_RECOGNITION` or `POST_NOTIFICATIONS` or `CAMERA`) is denied/revoked.
- **Trigger:** User accesses dependent feature.
- **Main Steps:** Detect missing permission -> show plain-language explanation + "Grant / Open OS Settings" button (`FR-ACT-004.02`, `FR-REM-004.02`, `FR-SET-002`).
- **Alternative Flow:** User continues using all other features unaffected.
- **Failure Flow:** User leaves permission denied -> feature stays cleanly degraded with zero crashes.
- **Expected Outcome:** Graceful degradation and clear recovery path.
- **Related IDs:** `FR-ONB-003.02`, `FR-SET-002`.

### WF-13: Using the Application Without Internet
- **Actor:** End User
- **Preconditions:** Device in airplane mode / no Wi-Fi or mobile data.
- **Trigger:** User performs any R1 action (onboarding, steps, water, reminders, check-ins, history, export, delete).
- **Main Steps:** All reads/writes execute against local SQLite and local OS schedulers (`FR-PRV-001.01`, `NFR-OFF-001`).
- **Alternative Flow:** None needed.
- **Failure Flow:** Zero network errors or waiting spinners.
- **Expected Outcome:** 100% R1 feature parity offline.
- **Related IDs:** `FR-PRV-001`, `FR-HYD-005`, `NFR-OFF-001`.

### WF-14: Encountering Unavailable Motion Sensors
- **Actor:** End User
- **Preconditions:** Budget/emulator device lacks `TYPE_STEP_COUNTER`.
- **Trigger:** Step service initializes (`FR-ACT-001.01`).
- **Main Steps:** Capability check returns `false` -> Home Steps card shows *"Step sensor unavailable on this device"* instead of `"0 steps"` (`FR-ACT-004.01`) -> sedentary reminders fall back to time-only mode (`FR-REM-002.02`).
- **Alternative Flow:** Hydration, check-ins, and history operate normally.
- **Failure Flow:** Zero sensor crashes.
- **Expected Outcome:** Honest fallback without fabricated steps.
- **Related IDs:** `FR-ACT-001.01`, `FR-ACT-004.01`, `FR-REM-002.02`.

### WF-15: Attempting a Gated Pulse Measurement (Conditional)
- **Actor:** End User
- **Preconditions:** User opens `/heart-rate`.
- **Trigger:** User taps Pulse Check.
- **Main Steps (if PPG flag `false`):** Show honest notice that camera PPG is not enabled until validation completes (`FR-PPG-001.01`).
- **Main Steps (if PPG flag `true` & validated):**
  1. Check camera + torch + Camera permission (`FR-PPG-001.02`).
  2. Show placement instructions & start bounded capture (`FR-PPG-002`).
  3. Evaluate signal quality continuously (`FR-PPG-003.01`).
  4. If quality passes -> show BPM + "Wellness Estimate" disclaimer + context tag -> Save or Discard (`FR-PPG-004`).
- **Alternative / Failure Flow:** Poor finger placement, motion, or no torch -> reject scan with retry guidance (`FR-PPG-003.02`), release torch/camera immediately (`FR-PPG-002.02`), and write 0 BPM rows.
- **Expected Outcome:** Either a quality-gated estimate or an honest rejection—never a fabricated BPM.
- **Related IDs:** `FR-PPG-001`–`005`, `PD-002`.
