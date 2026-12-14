# Permission and Onboarding Flows

**Document ID:** DOC-09-SUP-5  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Specify user-respecting onboarding and Android runtime permission flows (`Just-in-Time`, non-blocking denial, revocation recovery).  
**References:** `DOC-04` Section 11, `DOC-05` (`FR-ONB-001`–`003`, `FR-ACT-001`, `FR-REM-004`, `FR-PPG-001`), `DOC-08`.  
**Assumptions & Limitations:** Exact Android permission behavior varies by OS API level (`OI-003` open).

```mermaid
flowchart LR
    Action["User Needs Feature"] --> Check{"Permission Status?"}
    Check -- "Granted" --> Run["Run Feature"]
    Check -- "Not Requested" --> Rationale["Plain-Language Rationale"]
    Rationale -->|"User Continues"| OSPrompt["OS Permission Prompt"]
    Rationale -->|"Not Now"| Degrade["Non-Blocking Fallback"]
    OSPrompt -- "Granted" --> Run
    OSPrompt -- "Denied" --> Degrade
    Check -- "Permanently Denied / Revoked" --> Recover["Show Status + Open OS Settings"]
```

## 1. Onboarding Flow (`SCR-ONB-001` -> `SCR-ONB-002` -> `SCR-ONB-003`)
1. **First Launch (`SCR-ONB-001`):** Introduces everyday wellness purpose, offline SQLite privacy (zero login), and non-diagnostic disclaimer.
2. **Preferences (`SCR-ONB-002`):** Units (`ml`/`oz`, `km`/`mi`) and conservative goals—or **Skip** with defaults.
3. **Optional Permission Education (`SCR-ONB-003`):** Explains Activity and Notifications; user may grant or skip either without blocking onboarding completion. **Camera permission is never requested in onboarding.**

## 2. Permission Lifecycle Matrix (6 States)

| Permission | Feature | 1. Rationale | 2. OS Request Timing | 3. Granted | 4. Denied | 5. Permanently Denied | 6. Revoked in OS Settings |
|---|---|---|---|---|---|---|---|
| **`ACTIVITY_RECOGNITION`** *(API-dependent)* | Steps (`SCR-ACT-001`) | *"Count daily steps offline on your phone"* | `SCR-ONB-003` (opt.) or `SCR-ACT-001` | Passive steps active | Steps show `"Permission needed"`; rest of app works | Shows *"Open OS Settings"* on `SCR-ACT-001` / `SCR-SET-001` | Detected on foreground resume; degrades cleanly |
| **`POST_NOTIFICATIONS`** *(Android 13+)* | Reminders (`SCR-REM-001`) | *"Deliver your chosen water & break reminders"* | `SCR-ONB-003` (opt.) or toggling reminder ON | Schedules local alerts | Rule saved pending; manual logging unaffected | Banner + *"Open OS Settings"* on `SCR-REM-001` | Detected on launch/resume; updates live status |
| **`CAMERA` (+ Torch)** | PPG (`SCR-PPG-001`, **Gated**) | *"Used only in-memory while scanning pulse"* | **Only** on `SCR-PPG-001` when flag `true` | Opens `SCR-PPG-002` | Routes to `SCR-PPG-004` safe exit; core R1 unaffected | Shows *"Open OS Settings"* or Exit to Home | Releases camera & exits safely |
