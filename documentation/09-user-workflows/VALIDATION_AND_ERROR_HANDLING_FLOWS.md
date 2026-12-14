# Validation and Error Handling Flows

**Document ID:** DOC-09-SUP-4  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Map `DOC-05` validation and error scenarios (`VAL-ERR-001`–`014`) to screen-level user-visible flows and recovery paths.  
**References:** `DOC-05` (`VALIDATION_AND_ERROR_CATALOGUE.md`), `DOC-07` (`AC-*`, `AT-*`), `DOC-08`.  
**Assumptions & Limitations:** Never display raw exceptions, stack traces, or SQLite errors to users; message intents below are non-final examples.

| Error ID (`DOC-05`) | Trigger | Screen | User-Visible Explanation *(Intent)* | Input Retained? | Recovery Action & Continuation | Related AC / AT |
|---|---|---|---|---|---|---|
| `VAL-ERR-001` | Water intake `<= 0`, non-numeric, or `> 5000 ml` | `SCR-HYD-002` | *"Enter an amount between 1 and 5,000 ml."* | Yes | Edit value and tap Save; can Cancel anytime | `AC-HYD-001.2` / `AT-HYD-001` |
| `VAL-ERR-002` | Water goal `< 500` or `> 6000 ml` | `SCR-ONB-002`, `SCR-HYD-002`, `SCR-SET-001` | *"Daily goal must be between 500 and 6,000 ml."* | Yes | Adjust within range or Cancel (prior goal intact) | `AC-HYD-003.1` / `AT-HYD-003` |
| `VAL-ERR-003` | Reminder `start == end` when enabled | `SCR-REM-002` | *"Start and end times must be different."* | Yes | Pick distinct active window times | `FR-REM-001.01` / `AT-REM-001` |
| `VAL-ERR-005` | Sleep duration `< 0` or `> 24h` | `SCR-WEL-001` | *"Sleep duration must be between 0 and 24 hours."* | Yes | Correct hours/minutes or clear field | `AC-SLP-001.1` / `AT-SLP-001` |
| `VAL-ERR-006` | Empty check-in submission | `SCR-WEL-001` | *"Add your energy level, sleep, or a short note to save."* | N/A | Select energy, sleep, or note, or Cancel | `AC-WEL-001.1` / `AT-WEL-001` |
| `VAL-ERR-007` | Check-in note `> 500` chars | `SCR-WEL-001` | *"Notes can be up to 500 characters."* | Yes | Shorten note text | `AC-WEL-001.1` / `AT-WEL-001` |
| `VAL-ERR-010` | Missing hardware step sensor | `SCR-HOME-001`, `SCR-ACT-001` | *"Step sensor unavailable on this device."* | N/A | Continue using Hydration, Check-ins, History | `AC-ACT-003.1` / `AT-ACT-003` |
| `VAL-ERR-011` | Poor PPG signal (`insufficient`/`rejected`) | `SCR-PPG-002` -> `SCR-PPG-004` | *"Signal quality insufficient — hold finger gently and try again."* | N/A | Retry scan or Exit to Home (`0` BPM saved) | `AC-PPG-002.1` / `AT-PPG-002` |
| `VAL-ERR-012` | Local SQLite read/write/init failure | Any R1 `SCR-*` | *"Could not save or load local data. Please retry."* | Yes (form) | Tap Retry; existing DB preserved (`NFR-REL-002`) | `AC-REL-001.1` / `AT-REL-001` |
| `VAL-ERR-013` | Empty dataset or failed local export | `SCR-PRV-001` | *"No records to export yet"* or *"Export could not be completed."* | N/A | Retry or log data first (temp files cleaned) | `AC-PRV-002.1` / `AT-PRV-002` |
| `VAL-ERR-014` | Full data deletion interrupted/failed | `SCR-PRV-002` | *"Could not complete deletion. Please try again."* | N/A | Tap Retry (`FR-PRV-003.01`) | `AC-PRV-003.1` / `AT-PRV-003` |
| *Proposed* (`WF-ERR-001`) | Local reminder OS scheduling failure | `SCR-REM-001`, `002` | *"Could not schedule reminder. Check notification settings."* | Yes | Retry or open OS Settings *(Requires `DOC-05` review)* | `AT-REM-004` |
| *Proposed* (`WF-ERR-002`) | PPG camera/torch unavailable or denied | `SCR-PPG-001` -> `SCR-PPG-004` | *"Camera and flash are required for pulse estimation."* | N/A | Exit to Home or grant in OS Settings *(Gated)* | `AC-PPG-001.1` / `AT-PPG-001` |
