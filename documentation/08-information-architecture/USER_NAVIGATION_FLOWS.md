# User Navigation Flows

**Document ID:** DOC-08-SUP-5  
**Parent Document:** [DOC-08 Information Architecture](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Document all **16** core navigation journeys with Mermaid flowcharts, decision points, and failure/cancellation paths.  
**References:** `DOC-05` (`WF-01`–`WF-15`), `DOC-07` (`US-*`, `AT-*`).

---

## Flow Overview Diagram (Core R1 & Gated PPG)

```mermaid
flowchart TD
    Start["App Launch"] --> OnbCheck{"onboarding_completed?"}
    OnbCheck -- No --> ONB["SCR-ONB-001 -> 002 -> 003"]
    ONB --> Home["SCR-HOME-001 Home"]
    OnbCheck -- Yes --> Home

    Home --> Act["SCR-ACT-001 Steps"]
    Home --> Water["SCR-HYD-001 Water"]
    Water --> HydModal["SCR-HYD-002 Custom/Goal"]
    Home --> Routines["SCR-REM-001 Routines"]
    Routines --> RemEdit["SCR-REM-002 Schedule/Quiet Hours"]
    Home --> Checkin["SCR-WEL-001 Check-in"]
    Home --> History["SCR-HIS-001 History"]
    History --> Day["SCR-HIS-002 Day Detail"]
    Home --> Settings["SCR-SET-001 Settings"]
    Settings --> Privacy["SCR-PRV-001 Privacy & Data"]
    Privacy --> Wipe["SCR-PRV-002 Delete All Confirm"]
    Wipe -- Confirm --> ONB
    Home -. "PPG Flag = true" .-> PPG["SCR-PPG-001 -> 002 -> 003/004"]
```

---

## 16 Navigation Journeys

1. **Flow 01 — First Launch & Onboarding:** *Start:* App launch (`onboarding_completed=false`) -> *Intent:* Set up without login -> *Steps:* `SCR-ONB-001` (welcome/disclaimer) -> `SCR-ONB-002` (units/goals or Skip) -> `SCR-ONB-003` (optional permission rationale) -> `SCR-HOME-001`. *Cancel/Fail:* Mid-flow exit resumes onboarding on next launch; DB error retries. (`US-ONB-001`–`002`, `FR-ONB-001`–`003`)
2. **Flow 02 — Returning User Opening Dashboard:** *Start:* App launch (`onboarding_completed=true`) -> *Steps:* `SCR-HOME-001` loads local date totals offline -> midnight rollover resets daily view. *Fail:* DB read error shows retry card. (`US-ONB-003`, `US-DASH-001`, `FR-DASH-003`)
3. **Flow 03 — Recording & Viewing Daily Steps:** *Start:* `SCR-HOME-001` -> *Steps:* Tap Steps card -> `SCR-ACT-001` shows progress & carry note -> Back to `SCR-HOME-001`. *Fail/Alt:* Missing sensor shows unavailable message; denied permission shows OS Settings link. (`US-ACT-001`–`003`, `FR-ACT-001`–`005`)
4. **Flow 04 — Logging Water:** *Start:* `SCR-HOME-001` or `SCR-HYD-001` -> *Steps:* Tap quick-add preset (or open `SCR-HYD-002` for custom) -> total updates + Undo option. *Fail:* Invalid custom (`VR-001`) shows inline error, 0 rows saved. (`US-DASH-002`, `US-HYD-001`–`002`, `FR-HYD-001`)
5. **Flow 05 — Setting/Adjusting Hydration Goal:** *Start:* `SCR-HYD-001` or `SCR-SET-001` -> *Steps:* Open `SCR-HYD-002` / goal editor -> enter `500..6000 ml` -> Save -> progress recalculates. *Cancel/Fail:* Cancel or out-of-bounds (`VR-002`) preserves prior goal. (`US-HYD-003`, `FR-HYD-002`)
6. **Flow 06 — Creating/Editing a Reminder:** *Start:* `SCR-REM-001` -> *Steps:* Toggle Hydration or Sedentary ON -> open `SCR-REM-002` -> set interval, active window, overnight quiet hours -> Save -> local OS queue updated. *Cancel/Fail:* `start==end` blocked (`VAL-ERR-003`); toggle OFF cancels queue. (`US-REM-001`–`003`, `FR-REM-001`–`003`)
7. **Flow 07 — Handling Denied Notification Permission:** *Start:* `SCR-REM-001` toggle ON (permission denied) -> *Steps:* App saves rule pending/disabled -> shows banner with *"Open OS Settings"* (`SCR-SET-001` / OS App Info) -> user grants and returns -> `SCR-REM-001` reconciles. *Alt:* User leaves denied; rest of app unaffected. (`US-REM-004`, `FR-REM-004.02`)
8. **Flow 08 — Completing a Wellness Check-in:** *Start:* `SCR-HOME-001` Check-in card -> *Steps:* `SCR-WEL-001` -> enter energy/sleep/note -> Save -> returns to caller updated. *Cancel/Fail:* Back with unsaved edits prompts Discard/Keep; blank save blocked (`VAL-ERR-006`). (`US-WEL-001`–`002`, `FR-WEL-001`)
9. **Flow 09 — Recording Sleep Duration & Energy:** *Start:* `SCR-WEL-001` -> *Steps:* Enter sleep (`0–24h`) and tap labeled `1–5` energy option -> Save. *Fail:* `> 24h` rejected (`VAL-ERR-005`). (`US-SLP-001`–`002`, `FR-SLP-001`–`002`)
10. **Flow 10 — Viewing Previous Daily Records:** *Start:* Tab 4 `SCR-HIS-001` -> *Steps:* Scroll reverse-chronological dates -> tap date -> `SCR-HIS-002` shows steps, water logs, check-in. *Empty:* Shows `"No data"`. (`US-HIS-001`–`002`, `FR-HIS-001`–`002`)
11. **Flow 11 — Exporting Personal Data:** *Start:* `SCR-SET-001` -> `SCR-PRV-001` -> *Steps:* Tap Export -> sensitive-data warning -> OS share/save sheet -> temp file cleaned. *Empty/Cancel:* Empty DB informs user; cancel cleans temp files. (`US-PRV-002`, `FR-PRV-002`)
12. **Flow 12 — Deleting All Personal Data:** *Start:* `SCR-PRV-001` -> *Steps:* Tap Delete All -> `SCR-PRV-002` irreversible dialog -> Confirm -> all SQLite tables & scheduled alerts wiped -> `SCR-ONB-001`. *Cancel:* Returns to `SCR-PRV-001` with all data intact. (`US-PRV-003`, `FR-PRV-003`)
13. **Flow 13 — Opening Settings & Returning to Dashboard:** *Start:* `SCR-HOME-001` gear icon -> *Steps:* `SCR-SET-001` -> edit units/goals or view permissions/disclaimer -> Android Back or header Back -> `SCR-HOME-001` reflects updates immediately. (`US-SET-001`–`002`, `FR-SET-001`–`003`)
14. **Flow 14 — Entering Conditional PPG Scanner *(Only When Eligible)*:** *Start:* `SCR-HOME-001` (PPG flag `true` & validated `OI-007`) -> *Steps:* `SCR-PPG-001` (intro/permission) -> `SCR-PPG-002` (finger placement & quality bar) -> `SCR-PPG-003` (BPM estimate + disclaimer + context tag -> Save/Discard) -> `SCR-HOME-001`. *Cancel/Fail:* Cancel or poor signal routes to `SCR-PPG-004` / releases torch immediately. (`US-PPG-001`–`003`)
15. **Flow 15 — PPG Permission Denied or Unavailable Device:** *Start:* `SCR-PPG-001` -> *Steps:* PPG flag `false` shows gate notice; or denied Camera / missing torch routes to `SCR-PPG-004` with safe exit to `SCR-HOME-001`. (`US-PPG-001`, `FR-PPG-001`)
16. **Flow 16 — Offline Use of Core Functionality:** *Start:* Any R1 screen in airplane mode -> *Steps:* Execute Flows 01–13 locally against SQLite & OS notification scheduler with zero network errors. (`US-OFF-001`, `NFR-OFF-001`)
