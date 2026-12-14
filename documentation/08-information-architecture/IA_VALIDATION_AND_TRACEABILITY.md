# IA Validation and Traceability

**Document ID:** DOC-08-SUP-7  
**Parent Document:** [DOC-08 Information Architecture](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Trace every requirement, user story, and planned acceptance test to IA screens and navigation flows, and verify zero orphan destinations.  
**References:** `DOC-01`–`DOC-07`.

---

## 1. End-to-End IA Traceability Matrix (40 Stories -> 28 Screens -> 16 Flows)

| Objective (`DOC-01`) | Persona & JTBD (`DOC-03`) | FR / NFR (`DOC-04`–`06`) | Story ID (`DOC-07`) | AC & Test ID (`DOC-07`) | Screen ID(s) (`DOC-08`) | Nav Destination | Flow (`DOC-08`) | Release | Coverage |
|---|---|---|---|---|---|---|---|---|---|
| `OBJ-01`, `OBJ-06` | `P-03`, `JTBD-06` | `FR-ONB-001`, `NFR-PRV-001.01` | `US-ONB-001` | `AC-ONB-001.1`–`.2`, `AT-ONB-001` | `SCR-ONB-001` | Onboarding | Flow 01 | R1 | Covered |
| `OBJ-01` | `P-02`, `JTBD-02`, `06` | `FR-ONB-002`, `003`, `NFR-PRV-001.02` | `US-ONB-002` | `AC-ONB-002.1`–`.2`, `AT-ONB-002` | `SCR-ONB-002`, `SCR-ONB-003` | Onboarding | Flow 01 | R1 | Covered |
| `OBJ-01`, `OBJ-08` | `P-01`, `JTBD-03` | `FR-ONB-001.02`, `NFR-PERF-001.01` | `US-ONB-003` | `AC-ONB-003.1`, `AT-ONB-003` | `SCR-HOME-001` | Tab 1 (Home) | Flow 02 | R1 | Covered |
| `OBJ-02` | `P-06`, `JTBD-03` | `FR-DASH-001`, `003`, `NFR-PERF-002.01` | `US-DASH-001` | `AC-DASH-001.1`–`.2`, `AT-DASH-001` | `SCR-HOME-001` | Tab 1 (Home) | Flow 02 | R1 | Covered |
| `OBJ-02` | `P-01`, `JTBD-02` | `FR-DASH-001.02`, `NFR-USE-001.01` | `US-DASH-002` | `AC-DASH-002.1`, `AT-DASH-002` | `SCR-HOME-001` | Tab 1 (Home) | Flow 04 | R1 | Covered |
| `OBJ-06`, `OBJ-08` | `P-04`, `P-05`, `JTBD-07` | `FR-DASH-002`, `NFR-USE-002.02` | `US-DASH-003` | `AC-DASH-003.1`, `AT-DASH-003` | `SCR-HOME-001`, `SCR-ACT-001` | Tab 1 / Home Stack | Flow 02, 03 | R1 | Covered |
| `OBJ-03` | `P-02`, `P-05`, `JTBD-01` | `FR-ACT-001`, `002`, `NFR-BAT-001.01` | `US-ACT-001` | `AC-ACT-001.1`, `AT-ACT-001` | `SCR-HOME-001`, `SCR-ACT-001` | Home Stack | Flow 03 | R1 | Covered |
| `OBJ-03`, `OBJ-08` | `P-01`, `JTBD-01` | `FR-ACT-003`, `NFR-REL-001.01` | `US-ACT-002` | `AC-ACT-002.1`, `AT-ACT-002` | `SCR-ACT-001` | Home Stack | Flow 03 | R1 | Covered |
| `OBJ-03` | `P-05`, `P-04`, `JTBD-01` | `FR-ACT-004`, `005`, `NFR-COMP-001.02` | `US-ACT-003` | `AC-ACT-003.1`, `AT-ACT-003` | `SCR-ACT-001`, `SCR-SET-001` | Home / Settings | Flow 03 | R1 | Covered |
| `OBJ-02`, `OBJ-07` | `P-01`, `P-02`, `JTBD-02` | `FR-HYD-001`, `005`, `NFR-PERF-002.02` | `US-HYD-001` | `AC-HYD-001.1`–`.2`, `AT-HYD-001` | `SCR-HYD-001`, `SCR-HYD-002` | Tab 2 (Water) | Flow 04 | R1 | Covered |
| `OBJ-02`, `OBJ-07` | `P-04`, `P-06`, `JTBD-02` | `FR-HYD-003`, `NFR-USE-001.02` | `US-HYD-002` | `AC-HYD-002.1`, `AT-HYD-002` | `SCR-HYD-001` | Tab 2 (Water) | Flow 04 | R1 | Covered |
| `OBJ-07` | `P-06`, `JTBD-02` | `FR-HYD-002`, `NFR-USE-002.02` | `US-HYD-003` | `AC-HYD-003.1`, `AT-HYD-003` | `SCR-HYD-002`, `SCR-SET-001` | Water Modal / Settings | Flow 05 | R1 | Covered |
| `OBJ-02` | `P-01`–`06`, `JTBD-02` | `FR-HYD-004`, `005`, `NFR-REL-001.01` | `US-HYD-004` | `AC-HYD-004.1`, `AT-HYD-004` | `SCR-HYD-001`, `SCR-SET-001` | Water / Settings | Flow 04, 13 | R1 | Covered |
| `OBJ-04` | `P-01`, `JTBD-02` | `FR-REM-001`, `NFR-BAT-001.03` | `US-REM-001` | `AC-REM-001.1`, `AT-REM-001` | `SCR-REM-001`, `SCR-REM-002` | Tab 3 (Routines) | Flow 06 | R1 | Covered |
| `OBJ-04`, `OBJ-07` | `P-02`, `JTBD-02`, `04` | `FR-REM-003`, `NFR-USE-001.02` | `US-REM-002` | `AC-REM-002.1`, `AT-REM-002` | `SCR-REM-002` | Routines Stack | Flow 06 | R1 | Covered |
| `OBJ-04` | `P-01`, `JTBD-04` | `FR-REM-002`, `NFR-REL-003.01` | `US-REM-003` | `AC-REM-003.1`, `AT-REM-003` | `SCR-REM-001`, `SCR-REM-002` | Tab 3 (Routines) | Flow 06 | R1 | Covered |
| `OBJ-04`, `OBJ-08` | `P-05`, `JTBD-02` | `FR-REM-004`, `005`, `NFR-REL-003.02` | `US-REM-004` | `AC-REM-004.1`, `AT-REM-004` | `SCR-REM-001`, `SCR-SET-001` | Routines / Settings | Flow 07 | R1 | Covered |
| `OBJ-02` | `P-02`, `P-06`, `JTBD-03`, `05` | `FR-WEL-001`, `003`, `NFR-USE-001.01` | `US-WEL-001` | `AC-WEL-001.1`, `AT-WEL-001` | `SCR-WEL-001` | Home / History Stack | Flow 08 | R1 | Covered |
| `OBJ-07` | `P-04`, `P-06`, `JTBD-05` | `FR-WEL-002`, `NFR-USE-001.02` | `US-WEL-002` | `AC-WEL-002.1`, `AT-WEL-002` | `SCR-WEL-001` | Home / History Stack | Flow 08 | R1 | Covered |
| `OBJ-02` | `P-02`, `JTBD-05` | `FR-SLP-001`, `NFR-USE-002.02` | `US-SLP-001` | `AC-SLP-001.1`, `AT-SLP-001` | `SCR-WEL-001` | Home / History Stack | Flow 09 | R1 | Covered |
| `OBJ-05` | `P-04`, `JTBD-05` | `FR-SLP-002`, `NFR-ACC-001.01` | `US-SLP-002` | `AC-SLP-002.1`, `AT-SLP-002` | `SCR-WEL-001` | Home / History Stack | Flow 09 | R1 | Covered |
| `OBJ-02`, `OBJ-08` | `P-04`, `P-06`, `JTBD-05` | `FR-HIS-001`, `NFR-PERF-002.03` | `US-HIS-001` | `AC-HIS-001.1`, `AT-HIS-001` | `SCR-HIS-001`, `SCR-HIS-002` | Tab 4 (History) | Flow 10 | R1 | Covered |
| `OBJ-07` | `P-06`, `JTBD-05` | `FR-HIS-002`, `003`, `NFR-USE-002.01` | `US-HIS-002` | `AC-HIS-002.1`, `AT-HIS-002` | `SCR-HIS-001`, `SCR-HIS-002` | Tab 4 (History) | Flow 10 | R1 | Covered |
| `OBJ-06` | `P-03`, `JTBD-06` | `FR-PRV-001`, `004`, `NFR-PRV-001.01` | `US-PRV-001` | `AC-PRV-001.1`, `AT-PRV-001` | `SCR-PRV-001` | Settings Stack | Flow 13, 16 | R1 | Covered |
| `OBJ-06` | `P-03`, `P-04`, `JTBD-06` | `FR-PRV-002`, `NFR-SEC-001.02` | `US-PRV-002` | `AC-PRV-002.1`, `AT-PRV-002` | `SCR-PRV-001` | Settings Stack | Flow 11 | R1 | Covered |
| `OBJ-06` | `P-03`, `JTBD-06` | `FR-PRV-003`, `NFR-PRV-001.03` | `US-PRV-003` | `AC-PRV-003.1`, `AT-PRV-003` | `SCR-PRV-001`, `SCR-PRV-002` | Privacy Dialog | Flow 12 | R1 | Covered |
| `OBJ-08` | `P-01`–`06`, `JTBD-03` | `FR-SET-001`, `NFR-USE-001.02` | `US-SET-001` | `AC-SET-001.1`, `AT-SET-001` | `SCR-SET-001` | Settings Stack | Flow 13 | R1 | Covered |
| `OBJ-04`, `OBJ-08` | `P-01`, `P-05`, `JTBD-02`, `08` | `FR-SET-002`, `003`, `NFR-COMP-001.03` | `US-SET-002` | `AC-SET-002.1`, `AT-SET-002` | `SCR-SET-001` | Settings Stack | Flow 07, 13 | R1 | Covered |
| `OBJ-05` | `P-04`, `JTBD-02` | `NFR-ACC-001.01`, `002.01` | `US-ACC-001` | `AC-ACC-001.1`, `AT-ACC-001` | All R1 `SCR-*` | Cross-cutting | All Flows | R1 | Covered |
| `OBJ-05` | `P-04`, `JTBD-05` | `NFR-ACC-003.01`, `004.01`–`.02` | `US-ACC-002` | `AC-ACC-002.1`, `AT-ACC-002` | All R1 `SCR-*` | Cross-cutting | All Flows | R1 | Covered |
| `OBJ-06`, `OBJ-08` | `P-03`, `P-05`, `JTBD-07` | `NFR-OFF-001.01`–`.02` | `US-OFF-001` | `AC-OFF-001.1`, `AT-OFF-001` | All R1 `SCR-*` | Cross-cutting | Flow 16 | R1 | Covered |
| `OBJ-08` | `P-03`, `P-05`, `JTBD-07` | `NFR-REL-001.01`, `002.01`–`.02` | `US-REL-001` | `AC-REL-001.1`, `AT-REL-001` | All R1 `SCR-*` | Cross-cutting | Flows 01–13 | R1 | Covered |
| `PD-002` | `P-07`, `JTBD-08` | `FR-PPG-001`, `005`, `NFR-PRV-002.01` | `US-PPG-001` | `AC-PPG-001.1`, `AT-PPG-001` | `SCR-PPG-001`, `SCR-PPG-004` | Gated PPG Stack | Flow 14, 15 | **Cond.** | Gated |
| `PD-002` | `P-07`, `JTBD-08` | `FR-PPG-002`, `003`, `NFR-BAT-001.02` | `US-PPG-002` | `AC-PPG-002.1`, `AT-PPG-002` | `SCR-PPG-002`, `SCR-PPG-004` | Gated PPG Stack | Flow 14 | **Cond.** | Gated |
| `PD-002` | `P-07`, `JTBD-08` | `FR-PPG-004`, `NFR-USE-002.02` | `US-PPG-003` | `AC-PPG-003.1`, `AT-PPG-003` | `SCR-PPG-003` | Gated PPG Stack | Flow 14 | **Cond.** | Gated |
| `DOC-01` R2 | `P-01`, `P-04` | `FR-HIS-003.02` | `US-REM-005` | — | `SCR-REM-003`, `SCR-REM-004` | Routines (R2) | — | **R2** | Deferred |
| `DOC-01` R2 | `P-04`, `P-06`, `P-07` | `FR-HIS-003.02` | `US-HIS-003` | — | `SCR-WEL-002`, `SCR-HIS-003`, `004` | Routines/History (R2) | — | **R2** | Deferred |
| `DOC-01` R2 | `P-03`, `P-05` | `FR-HIS-003.02` | `US-PRV-004` | — | `SCR-PRV-003` | Privacy (R2) | — | **R2** | Deferred |
| `DOC-01` R3 | `P-01`–`06` | `FR-HIS-003.02` | `US-ACT-004` | — | `SCR-SET-002` | Settings (R3) | — | **R3** | Deferred |
| `DOC-01` R3 | `P-05` | `NFR-COMP-002.02` | `US-SET-003` | — | `SCR-SET-003`, `SCR-SET-004` | Settings (R3) | — | **R3** | Deferred |

## 2. Verification Summary
- **R1 Must Story Coverage:** `29/29` (`100%`) mapped to explicit screens and flows.
- **Orphaned Screens / Destinations:** `0` (every screen in `SCREEN_INVENTORY.md` traces to a requirement/story).
- **Destructive Actions:** `SCR-PRV-002` enforces explicit confirmation + safe Cancel default.
