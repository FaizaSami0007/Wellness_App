# User Journey Catalogue

**Document ID:** DOC-09-SUP-1  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define 20 end-to-end user journeys (`UJ-*`) grounded in `DOC-03` personas (`P-01`–`P-07`, research hypotheses), `DOC-07` stories, and `DOC-08` screens.  
**Scope:** 18 Release 1 journeys and 2 Conditional R1-Gated PPG journeys.  
**References:** `DOC-03`, `DOC-04`, `DOC-05`, `DOC-06`, `DOC-07`, `DOC-08`.  
**Assumptions & Limitations:** Personas are unvalidated hypotheses (`DOC-03`); journeys represent expected user-visible behavior, not implemented runtime tests.

---

## Key Mermaid Journey Diagrams

```mermaid
flowchart LR
    subgraph Onboarding ["UJ-ONB-001 / 002: First Launch & Onboarding"]
        O1["SCR-ONB-001 Welcome & Disclaimer"] --> O2["SCR-ONB-002 Units & Goals (or Skip)"]
        O2 --> O3["SCR-ONB-003 Permission Rationale"]
        O3 --> H["SCR-HOME-001 Home"]
    end
```

```mermaid
flowchart LR
    subgraph DailyLoop ["UJ-HYD-001 & UJ-WEL-001: Daily Logging"]
        H1["SCR-HOME-001"] -->|"1-tap Water"| W1["SCR-HYD-001 Total + Undo"]
        H1 -->|"Check-in"| C1["SCR-WEL-001 Energy + Sleep + Note"]
    end
```

```mermaid
flowchart LR
    subgraph Wipe ["UJ-PRV-002: Full Data Deletion"]
        S1["SCR-SET-001"] --> P1["SCR-PRV-001 Privacy & Data"]
        P1 -->|"Delete All"| D1["SCR-PRV-002 Confirm Dialog"]
        D1 -->|"Cancel (Default)"| P1
        D1 -->|"Confirm Wipe"| O1["SCR-ONB-001 Reset"]
    end
```

---

## 1. Release 1 User Journeys (18 Journeys)

| Journey ID | Name & Persona | Goal & Trigger | Preconditions & Main Flow | Alt / Failure & Completion State | Screens / Stories / AC / FR & NFR / Release |
|---|---|---|---|---|---|
| **UJ-ONB-001** | **First-time user starts app** (`P-03`) | Understand app & privacy without login. *Trigger:* Tap app icon. | *Pre:* `onboarding_completed=false`. *Main:* Open -> SQLite init -> `SCR-ONB-001` welcome, offline privacy, non-diagnostic notice. | *Fail:* DB init error shows retry. *Complete:* Disclaimer acknowledged; ready for prefs. | `SCR-ONB-001` / `US-ONB-001` / `AC-ONB-001.1` / `FR-ONB-001`, `NFR-PRV-001` / **R1** |
| **UJ-ONB-002** | **User completes onboarding** (`P-02`, `P-06`) | Set units/goals & optional permissions. *Trigger:* Tap Next on `SCR-ONB-001`. | *Pre:* Disclaimer seen. *Main:* `SCR-ONB-002` pick `ml`/`oz`, goals -> `SCR-ONB-003` rationales -> Finish -> `SCR-HOME-001`. | *Alt:* Skip prefs; decline permissions non-blocking. *Fail:* Invalid goal (`VR-002`). *Complete:* `onboarding_completed=true`. | `SCR-ONB-002`–`003`, `SCR-HOME-001` / `US-ONB-002` / `AC-ONB-002.1`–`.2` / `FR-ONB-002`–`003` / **R1** |
| **UJ-DASH-001** | **Returning user opens dashboard** (`P-01`) | Glance at today's wellness offline. *Trigger:* Launch app. | *Pre:* `onboarding_completed=true`. *Main:* Init DB -> reconcile date/steps/reminders -> render `SCR-HOME-001`. | *Alt:* Midnight rollover resets daily view. *Fail:* DB error retry. *Complete:* Current day summary visible. | `SCR-HOME-001` / `US-ONB-003`, `US-DASH-001` / `AC-ONB-003.1`, `AC-DASH-001.1`–`.2` / `FR-DASH-001`, `003` / **R1** |
| **UJ-ACT-001** | **User checks daily step progress** (`P-02`, `P-05`) | Review steps vs. goal. *Trigger:* Tap Steps card on Home. | *Pre:* Sensor & permission active. *Main:* `SCR-HOME-001` -> `SCR-ACT-001` shows step count, goal %, carry note. | *Alt:* Reboot preserves pre-reboot steps (`BR-006`). *Fail:* Missing sensor -> `UJ-ACT-002`. *Complete:* Progress reviewed. | `SCR-HOME-001`, `SCR-ACT-001` / `US-ACT-001`–`002` / `AC-ACT-001.1`, `002.1` / `FR-ACT-001`–`003` / **R1** |
| **UJ-HYD-001** | **User records water** (`P-01`, `P-04`) | Log water in `<= 2` taps. *Trigger:* Tap quick-add or Water tab. | *Pre:* Onboarding done. *Main:* Tap `250 ml` (or custom on `SCR-HYD-002`) -> save `water_logs` -> update total + Undo. | *Alt:* Undo/delete entry. *Fail:* Invalid custom (`VR-001`) blocked. *Complete:* Persisted offline. | `SCR-HOME-001`, `SCR-HYD-001`–`002` / `US-DASH-002`, `US-HYD-001`–`002` / `AC-HYD-001.1`–`.2`, `002.1` / `FR-HYD-001`, `003` / **R1** |
| **UJ-HYD-002** | **User changes hydration goal** (`P-06`) | Adjust daily target. *Trigger:* Tap Edit Goal on Water or Settings. | *Pre:* App open. *Main:* Open `SCR-HYD-002` / `SCR-SET-001` -> see conservative estimate note -> enter `500..6000 ml` -> Save. | *Alt:* Cancel keeps old goal. *Fail:* Out-of-bounds (`VR-002`) rejected. *Complete:* Ratio updates immediately. | `SCR-HYD-002`, `SCR-SET-001` / `US-HYD-003` / `AC-HYD-003.1` / `FR-HYD-002` / **R1** |
| **UJ-REM-001** | **User creates a reminder** (`P-01`, `P-02`) | Schedule hydration or movement break. *Trigger:* Open `SCR-REM-001` & toggle ON. | *Pre:* Notification permission granted (or requested). *Main:* `SCR-REM-001` -> `SCR-REM-002` set interval, active window, quiet hours -> Save. | *Alt:* Missing step sensor -> time-only sedentary. *Fail:* `start==end` blocked (`VAL-ERR-003`). *Complete:* Local alerts queued. | `SCR-REM-001`–`002` / `US-REM-001`–`003` / `AC-REM-001.1`, `002.1`, `003.1` / `FR-REM-001`–`003` / **R1** |
| **UJ-REM-002** | **User edits or disables reminder** (`P-01`, `P-06`) | Change quiet hours or turn off alerts. *Trigger:* Tap Edit or toggle OFF. | *Pre:* Rule exists. *Main:* Edit schedule in `SCR-REM-002` and Save, or toggle OFF in `SCR-REM-001`. | *Alt:* Cancel edit. *Complete:* Toggle OFF cancels OS queue immediately. | `SCR-REM-001`–`002` / `US-REM-001`–`002` / `AC-REM-001.1` / `FR-REM-001.02` / **R1** |
| **UJ-REM-003** | **User responds to reminder** (`P-01`) | Act on water/break alert. *Trigger:* OS local notification arrives. | *Pre:* Reminder enabled outside quiet hours. *Main:* Tap notification -> opens `SCR-HYD-001` (water) or `SCR-HOME-001` (movement) (`IA-OI-003`). | *Alt:* Dismiss/ignore without penalty. *Complete:* User logs water or takes break. | `SCR-HYD-001`, `SCR-HOME-001` / `US-REM-001`, `US-HYD-001` / `AC-HYD-001.1` / `FR-REM-001` / **R1** |
| **UJ-REM-004** | **User handles denied notification permission** (`P-05`) | Enable alerts after prior denial. *Trigger:* Toggle reminder ON while denied. | *Pre:* `POST_NOTIFICATIONS` denied/revoked. *Main:* `SCR-REM-001` saves rule pending -> shows OS Settings link -> user grants & returns -> reconciles. | *Alt:* Leave denied; rest of app works. *Complete:* Alerts active on grant. | `SCR-REM-001`, `SCR-SET-001` / `US-REM-004` / `AC-REM-004.1` / `FR-REM-004.02`, `005` / **R1** |
| **UJ-WEL-001** | **User records energy check-in** (`P-04`, `P-06`) | Log daily energy & note `< 30s`. *Trigger:* Tap Check-in card on Home. | *Pre:* App open. *Main:* `SCR-WEL-001` -> tap labeled `1–5` energy option + optional note (`<= 500` chars) -> Save. | *Alt:* Edit/delete saved entry; unsaved-exit prompt. *Fail:* Blank save blocked (`VAL-ERR-006`). *Complete:* Saved locally. | `SCR-WEL-001` / `US-WEL-001`–`002`, `US-SLP-002` / `AC-WEL-001.1`, `AC-SLP-002.1` / `FR-WEL-001`–`003`, `FR-SLP-002` / **R1** |
| **UJ-SLP-001** | **User records sleep duration** (`P-02`) | Log self-reported sleep hours/min. *Trigger:* Open `SCR-WEL-001`. | *Pre:* App open. *Main:* Enter `h`/`m` (`0..1440` min) with self-reported label -> Save. | *Alt:* Omit sleep and save energy only. *Fail:* `> 24h` rejected (`VAL-ERR-005`). *Complete:* Stored in `wellness_checkins`. | `SCR-WEL-001` / `US-SLP-001` / `AC-SLP-001.1` / `FR-SLP-001` / **R1** |
| **UJ-HIS-001** | **User reviews previous daily records** (`P-04`, `P-06`) | Inspect past days' logs. *Trigger:* Tap Tab 4 `History`. | *Pre:* Onboarding done. *Main:* `SCR-HIS-001` reverse-chronological list -> tap date -> `SCR-HIS-002` shows steps, water logs, check-in. | *Alt:* Untracked day shows `"No data"`. *Fail:* DB error retry. *Complete:* History reviewed offline. | `SCR-HIS-001`–`002` / `US-HIS-001`–`002` / `AC-HIS-001.1`, `002.1` / `FR-HIS-001`–`003` / **R1** |
| **UJ-PRV-001** | **User exports personal data** (`P-03`, `P-04`) | Save local copy of records. *Trigger:* Tap Export on `SCR-PRV-001`. | *Pre:* Local records exist (`OI-006` format). *Main:* Warning -> confirm -> OS share/save sheet -> temp file cleaned. | *Alt:* Cancel share sheet. *Fail:* Empty DB notice (`VAL-ERR-013`). *Complete:* Local copy saved offline. | `SCR-PRV-001` / `US-PRV-002` / `AC-PRV-002.1` / `FR-PRV-002` / **R1** |
| **UJ-PRV-002** | **User deletes all personal data** (`P-03`) | Wipe all local records & alerts. *Trigger:* Tap Delete All on `SCR-PRV-001`. | *Pre:* On `SCR-PRV-001`. *Main:* `SCR-PRV-002` dialog -> confirm irreversible wipe -> all tables & notifications cleared -> `SCR-ONB-001`. | *Alt:* Cancel (default button) preserves all data. *Fail:* Retry on error (`VAL-ERR-014`). *Complete:* 0 rows, 0 alerts. | `SCR-PRV-001`–`002`, `SCR-ONB-001` / `US-PRV-003` / `AC-PRV-003.1` / `FR-PRV-003` / **R1** |
| **UJ-SET-001** | **User changes settings** (`P-01`–`P-06`) | Update units, goals, or view disclaimers. *Trigger:* Tap gear on `SCR-HOME-001`. | *Pre:* On Home. *Main:* `SCR-SET-001` -> change `ml`/`oz`, `km`/`mi`, or goals -> Back to `SCR-HOME-001`. | *Alt:* Open Privacy/Permissions/Disclaimer. *Fail:* Invalid goal rejected. *Complete:* Propagated non-destructively. | `SCR-SET-001`, `SCR-HOME-001` / `US-SET-001`–`002` / `AC-SET-001.1`, `002.1` / `FR-SET-001`–`003` / **R1** |
| **UJ-OFF-001** | **User uses app in airplane mode** (`P-03`, `P-05`) | Use all R1 features offline. *Trigger:* Airplane mode ON. | *Pre:* App installed. *Main:* Run onboarding, steps, water, reminders, check-in, history, export/wipe locally. | *Complete:* 100% parity with zero network banners. | All R1 `SCR-*` / `US-OFF-001` / `AC-OFF-001.1` / `NFR-OFF-001` / **R1** |
| **UJ-ACT-002** | **User handles unavailable activity data** (`P-05`) | Continue using app when step sensor missing/denied. *Trigger:* Open Steps / Home. | *Pre:* No `TYPE_STEP_COUNTER` or permission denied. *Main:* `SCR-HOME-001` / `SCR-ACT-001` shows clear unavailable status (no fake `0`) + OS Settings link if denied. | *Complete:* Hydration, check-ins, history unaffected. | `SCR-HOME-001`, `SCR-ACT-001` / `US-ACT-003`, `US-DASH-003` / `AC-ACT-003.1` / `FR-ACT-004` / **R1** |

---

## 2. Conditional Camera PPG Journeys (2 Journeys — *R1-Gated*)

| Journey ID | Name & Persona | Goal & Trigger | Main Flow | Failure / Gate & Completion | Refs & Release |
|---|---|---|---|---|---|
| **UJ-PPG-001** | **User enters conditional PPG workflow** (`P-07`) | Spot-check pulse if validated. *Trigger:* Tap Pulse entry (if enabled). | *If flag `false`:* `SCR-PPG-001` shows validation-pending notice. *If flag `true`:* Rationale -> Camera permission -> `SCR-PPG-002` placement & scan -> `SCR-PPG-003` BPM + "Wellness Estimate" + context tag -> Save/Discard. | *Complete:* Saved with `algorithm_version`, `0` frames persisted. | `SCR-PPG-001`–`003` / `US-PPG-001`–`003` / `AC-PPG-001.1`–`003.1` / `FR-PPG-001`–`005`, `PD-002`, `OI-007` / **R1-Gated** |
| **UJ-PPG-002** | **User handles PPG denial or poor signal** (`P-07`) | Safe exit on error or noisy scan. *Trigger:* Camera denied, no torch, or finger movement. | *Main:* `SCR-PPG-002` detects poor quality -> rejects scan -> `SCR-PPG-004` shows retry guidance (0 BPM saved), torch off `< 500ms`. | *Alt:* Cancel anytime -> torch off -> `SCR-HOME-001`. | `SCR-PPG-001`, `002`, `004` / `US-PPG-001`–`002` / `AC-PPG-001.1`, `002.1` / `FR-PPG-003`, `VAL-ERR-011` / **R1-Gated** |
