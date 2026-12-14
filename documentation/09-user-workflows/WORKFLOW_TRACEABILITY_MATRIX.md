# Workflow Traceability Matrix

**Document ID:** DOC-09-SUP-8  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Map `DOC-01`–`DOC-08` IDs to `DOC-09` journeys (`UJ-*`) and screen actions (`ACT-*`).

| Requirement (`DOC-04`/`05`/`06`) | User Story (`DOC-07`) | AC & AT (`DOC-07`) | Screen (`DOC-08`) | Journey (`DOC-09`) | Actions (`DOC-09`) | Release | Coverage |
|---|---|---|---|---|---|---|---|
| `FR-ONB-001`–`003`, `NFR-PRV-001` | `US-ONB-001`, `002` | `AC-ONB-001.1`–`002.2`, `AT-ONB-001`–`002` | `SCR-ONB-001`–`003` | `UJ-ONB-001`, `UJ-ONB-002` | `ACT-ONB1-01`, `ONB2-01`–`02`, `ONB3-01`–`02` | R1 | Covered |
| `FR-ONB-001.02`, `FR-DASH-001`–`003` | `US-ONB-003`, `US-DASH-001`, `003` | `AC-ONB-003.1`, `AC-DASH-001.1`–`003.1`, `AT-ONB-003`, `AT-DASH-001`, `003` | `SCR-HOME-001` | `UJ-DASH-001` | `ACT-HOME-01`–`04` | R1 | Covered |
| `FR-DASH-001.02`, `FR-HYD-001` | `US-DASH-002`, `US-HYD-001`, `002` | `AC-DASH-002.1`, `AC-HYD-001.1`–`002.1`, `AT-DASH-002`, `AT-HYD-001`–`002` | `SCR-HOME-001`, `SCR-HYD-001`–`002` | `UJ-HYD-001` | `ACT-HOME-01`, `ACT-HYD1-01`–`03`, `HYD2-01`–`02` | R1 | Covered |
| `FR-HYD-002`, `FR-HYD-004` | `US-HYD-003`, `004` | `AC-HYD-003.1`, `004.1`, `AT-HYD-003`–`004` | `SCR-HYD-002`, `SCR-SET-001` | `UJ-HYD-002` | `ACT-HYD2-01`, `ACT-SET1-01` | R1 | Covered |
| `FR-ACT-001`–`003`, `NFR-BAT-001.01` | `US-ACT-001`, `002` | `AC-ACT-001.1`, `002.1`, `AT-ACT-001`–`002` | `SCR-HOME-001`, `SCR-ACT-001` | `UJ-ACT-001` | `ACT-HOME-02` | R1 | Covered |
| `FR-ACT-004`–`005`, `NFR-COMP-001.02` | `US-ACT-003` | `AC-ACT-003.1`, `AT-ACT-003` | `SCR-HOME-001`, `SCR-ACT-001` | `UJ-ACT-002` | `ACT-ACT1-01` | R1 | Covered |
| `FR-REM-001`–`003`, `NFR-BAT-001.03` | `US-REM-001`, `002`, `003` | `AC-REM-001.1`–`003.1`, `AT-REM-001`–`003` | `SCR-REM-001`–`002`, `SCR-HYD-001` | `UJ-REM-001`, `002`, `003` | `ACT-REM1-01`–`02`, `ACT-REM2-01`–`02` | R1 | Covered |
| `FR-REM-004`–`005`, `NFR-REL-003.02` | `US-REM-004` | `AC-REM-004.1`, `AT-REM-004` | `SCR-REM-001`, `SCR-SET-001` | `UJ-REM-004` | `ACT-REM1-03`, `ACT-SET1-03` | R1 | Covered |
| `FR-WEL-001`–`003`, `FR-SLP-001`–`002` | `US-WEL-001`, `002`, `US-SLP-001`, `002` | `AC-WEL-001.1`–`002.1`, `AC-SLP-001.1`–`002.1`, `AT-WEL-001`–`002`, `AT-SLP-001`–`002` | `SCR-WEL-001` | `UJ-WEL-001`, `UJ-SLP-001` | `ACT-HOME-03`, `ACT-WEL1-01`–`03` | R1 | Covered |
| `FR-HIS-001`–`003`, `NFR-PERF-002.03` | `US-HIS-001`, `002` | `AC-HIS-001.1`–`002.1`, `AT-HIS-001`–`002` | `SCR-HIS-001`–`002` | `UJ-HIS-001` | `ACT-HIS1-01`, `ACT-HIS2-01` | R1 | Covered |
| `FR-PRV-001`–`004`, `NFR-PRV-001.03` | `US-PRV-001`, `002`, `003` | `AC-PRV-001.1`–`003.1`, `AT-PRV-001`–`003` | `SCR-PRV-001`–`002` | `UJ-PRV-001`, `UJ-PRV-002` | `ACT-PRV1-01`–`02`, `ACT-PRV2-01`–`02` | R1 | Covered |
| `FR-SET-001`–`003`, `FR-ONB-004` | `US-SET-001`, `002` | `AC-SET-001.1`–`002.1`, `AT-SET-001`–`002` | `SCR-SET-001` | `UJ-SET-001` | `ACT-HOME-04`, `ACT-SET1-01`–`03` | R1 | Covered |
| `NFR-ACC-*`, `NFR-OFF-001`, `NFR-REL-*` | `US-ACC-001`–`002`, `US-OFF-001`, `US-REL-001` | `AC-ACC-001.1`–`AC-REL-001.1`, `AT-ACC-001`–`AT-REL-001` | All R1 `SCR-*` | `UJ-OFF-001` + Cross-cutting | All R1 `ACT-*` | R1 | Covered |
| `FR-PPG-001`–`005`, `PD-002`, `OI-007` | `US-PPG-001`–`003` | `AC-PPG-001.1`–`003.1`, `AT-PPG-001`–`003` | `SCR-PPG-001`–`004` | `UJ-PPG-001`, `UJ-PPG-002` | `ACT-PPG1-01`–`02`, `PPG2-01`, `PPG3-01`–`02`, `PPG4-01` | **R1-Gated** | Gated |
| `FR-HIS-003.02` (`DOC-01` R2/R3) | `US-REM-005`, `US-HIS-003`, `US-PRV-004`, `US-ACT-004`, `US-SET-003` | — | `SCR-REM-003`–`004`, `SCR-WEL-002`, `SCR-HIS-003`–`004`, `SCR-PRV-003`, `SCR-SET-002`–`004` | Deferred | Deferred | **R2/R3** | Deferred |
