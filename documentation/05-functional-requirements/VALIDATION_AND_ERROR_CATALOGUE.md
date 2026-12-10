# Validation and Error Handling Catalogue

**Document ID:** DOC-05-SUP-3  
**Parent Document:** [DOC-05 Detailed Functional Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

> **Copy Note:** User-facing message intents below are **illustrative examples** only; final UI copy will be refined in `DOC-10`.

| ID | Trigger / Condition | Expected System Behavior | User-Facing Message Intent *(Example)* | Recovery Action | Related Requirement |
|---|---|---|---|---|---|
| **VAL-ERR-001** | Invalid hydration intake (`<= 0`, non-numeric, or `> 5000 ml` equivalent) | Reject input (`VR-001`); perform zero SQLite writes | *"Enter an amount between 1 and 5,000 ml."* | Correct numeric value and re-submit | `FR-HYD-001.02`, `VR-001` |
| **VAL-ERR-002** | Invalid hydration goal (`< 500 ml` or `> 6000 ml` equivalent) | Reject update (`VR-002`); preserve previous valid goal | *"Daily goal must be between 500 and 6,000 ml."* | Adjust goal within range or cancel | `FR-HYD-002.01`, `FR-ONB-004.02` |
| **VAL-ERR-003** | Invalid reminder active window (`start == end` when enabled) | Block save; prevent ambiguous 0-minute window | *"Start and end times must be different."* | Pick distinct start/end times | `FR-REM-001.01` |
| **VAL-ERR-004** | Overnight quiet hours (`start > end`, e.g., `22:00–07:00`) | **Valid:** Handle midnight wrap-around (`BR-005`) and suppress alerts in range | *"Quiet hours active from 10:00 PM to 7:00 AM."* | None (expected behavior) | `FR-REM-003.01`, `BR-005` |
| **VAL-ERR-005** | Invalid sleep duration (`< 0` or `> 24h` / `1440` min) | Reject input (`VR-003`); block check-in save | *"Sleep duration must be between 0 and 24 hours."* | Enter valid hours/minutes | `FR-SLP-001.01`, `VR-003` |
| **VAL-ERR-006** | Empty check-in submission (no energy, sleep, or notes) | Block save (`FR-WEL-001.02`); zero DB writes | *"Add your energy level, sleep, or a short note to save."* | Fill at least one field or cancel | `FR-WEL-001.02` |
| **VAL-ERR-007** | Check-in notes exceed `500` characters (`VR-005`) | Enforce max length or block save with counter | *"Notes can be up to 500 characters."* | Shorten note text | `FR-WEL-001.01`, `VR-005` |
| **VAL-ERR-008** | Invalid/corrupt unit preference value | Fall back safely to canonical metric (`ml`, `km`) | None (silent safe fallback + log hygiene) | Re-select unit in Settings | `FR-HYD-004.01`, `BR-011` |
| **VAL-ERR-009** | Duplicate/overlapping reminder schedules | Stagger or suppress duplicate trigger within cooldown | None (prevent notification spam) | Adjust reminder interval if desired | `FR-REM-003.02` |
| **VAL-ERR-010** | Missing hardware step sensor (`TYPE_STEP_COUNTER` absent) | Disable step listener cleanly; show unavailable state | *"Step sensor unavailable on this device."* | Use hydration/check-ins; time-based reminders | `FR-ACT-004.01`, `NFR-REL-003` |
| **VAL-ERR-011** | Poor PPG signal (`insufficient` / `rejected`) | Abort BPM calculation; release torch/camera; 0 rows saved | *"Signal quality insufficient — hold finger gently over camera and try again."* | Reposition finger and retry or cancel | `FR-PPG-003.02`, `BR-009` |
| **VAL-ERR-012** | SQLite init or write failure | Catch exception (`NFR-REL-002`); preserve existing DB; zero crash | *"Could not save your entry locally. Please try again."* | Tap Retry; check device storage space | `NFR-REL-002`, `FR-PRV-001` |
| **VAL-ERR-013** | Data export failure or empty dataset | Abort export cleanly; delete any temp file | *"No records to export yet"* or *"Export could not be completed."* | Retry or log data first | `FR-PRV-002.02` |
| **VAL-ERR-014** | Full data deletion failure | Report failure honestly; do not claim wipe succeeded | *"Could not complete data deletion. Please try again."* | Retry Delete All Data | `FR-PRV-003.01` |
