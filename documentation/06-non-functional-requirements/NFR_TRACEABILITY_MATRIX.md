# NFR Traceability Matrix

**Document ID:** DOC-06-SUP-4  
**Parent Document:** [DOC-06 Non-Functional Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

> **Coverage Check:** All **22** parent NFRs from `DOC-04` and all **50** child NFRs in `DETAILED_NFR_CATALOGUE.md` are mapped below. Zero orphaned NFRs exist.

| Parent NFR (`DOC-04`) | Child NFR IDs (`DOC-06`) | Objectives (`DOC-01`) | Personas (`DOC-03`) | Functional Refs (`DOC-04`/`05`) | Risks (`RISK_REGISTER`) | Verification Method | Release / Priority |
|---|---|---|---|---|---|---|---|
| `NFR-PERF-001` | `.01`, `.02`, `.03` | `OBJ-08` | `P-01`, `P-02`, `P-05` | `FR-DASH-001`–`003` | — | Profiler / cold-start & frame trace | R1 / Must |
| `NFR-PERF-002` | `.01`, `.02`, `.03` | `OBJ-02`, `OBJ-08` | `P-01`, `P-04`, `P-05` | `FR-HYD-001`, `FR-HIS-001` | — | Instrumented SQLite benchmark | R1 / Must–Should |
| `NFR-REL-001` | `.01`, `.02` | `OBJ-08` | `P-01`–`P-06` | `FR-HYD-005`, `FR-WEL-001` | — | Restart/reboot QA & Play Vitals | R1 / Must |
| `NFR-REL-002` | `.01`, `.02` | `OBJ-08` | `P-03`, `P-05` | `FR-PRV-001`, `FR-PRV-003` | — | Fault-injection & transaction tests | R1 / Must |
| `NFR-REL-003` | `.01`, `.02`, `.03` | `OBJ-03`, `OBJ-04` | `P-01`, `P-05` | `FR-ACT-004`, `FR-REM-004`–`005` | `RSK-002` | Fault-injection & timezone/reboot QA | R1 / Must–Should |
| `NFR-SEC-001` | `.01`, `.02` | `OBJ-06` | `P-03`, `P-04` | `FR-PRV-001.02`, `FR-PRV-002` | `RSK-004` | Security & backup manifest audit | Pre-Release / Must |
| `NFR-SEC-002` | `.01`, `.02` | `OBJ-06` | `P-03`, `P-07` | `FR-WEL-001`, `FR-HYD-001.02` | — | Static code audit & runtime logcat scan | R1 / Must |
| `NFR-SEC-003` | `.01`, `.02`, `.03` | `OBJ-06` | `P-03`, `P-07` | `FR-PPG-002.02` | `RSK-001` | Secret scan, `npm audit`, lifecycle test | R1 (`.03` Cond.) / Must |
| `NFR-PRV-001` | `.01`, `.02`, `.03` | `OBJ-06`, `OBJ-01` | `P-03`, `P-05` | `FR-PRV-001`–`004`, `FR-ONB-003` | — | Network proxy audit & DB wipe QA | R1 / Must |
| `NFR-PRV-002` | `.01`, `.02` | `OBJ-06` | `P-03`, `P-07` | `FR-PPG-005.01` | `RSK-001` | Native code audit & dependency audit | R1 (`.01` Cond.) / Must |
| `NFR-USE-001` | `.01`, `.02` | `OBJ-01`, `OBJ-02`, `OBJ-07` | `P-01`, `P-02`, `P-04`, `P-06` | `FR-HYD-001`, `FR-HYD-003`, `FR-WEL-001` | — | Usability testing (`DOC-03`) | R1 / Must |
| `NFR-USE-002` | `.01`, `.02` | `OBJ-01`, `OBJ-05` | `P-04`, `P-07` | `FR-ONB-001`, `FR-PPG-004` | — | Safety copy & heuristic review | R1 / Must |
| `NFR-ACC-001` | `.01`, `.02` | `OBJ-05` | `P-04` | `FR-HYD-001`, `FR-SLP-002` | — | Layout bounds & gesture review | R1 / Must |
| `NFR-ACC-002` | `.01` | `OBJ-05` | `P-04` | `FR-DASH-001`, `FR-HIS-001` | — | Visual QA at `100%`/`150%`/`200%` scale | R1 / Must |
| `NFR-ACC-003` | `.01` | `OBJ-05` | `P-04` | `FR-ONB-001`–`FR-SET-003` | — | Manual TalkBack & VoiceOver audit | R1 / Must |
| `NFR-ACC-004` | `.01`, `.02` | `OBJ-05` | `P-04`, `P-06` | `FR-SLP-002`, `FR-PPG-003` | — | Contrast checker & non-color UI review | R1 / Must |
| `NFR-COMP-001` | `.01`, `.02`, `.03` | `OBJ-03`, `OBJ-04` | `P-05`, `P-01` | `FR-ACT-001`, `FR-REM-004`–`005` | `RSK-002` | Physical Android matrix QA | R1 / Must |
| `NFR-COMP-002` | `.01`, `.02` | `OBJ-08` | `P-05` | `FR-ACT-001`, `FR-PPG-001` | `RSK-003` | Architecture review & `expo install --check` | R1 / Should–Must |
| `NFR-MNT-001` | `.01`, `.02` | `OBJ-08` | — | All modules | — | CI (`typecheck`, `eslint`, `jest`) | R1 / Must |
| `NFR-MNT-002` | `.01`, `.02` | `OBJ-08` | — | `FR-PRV-001`, `FR-HIS-003` | — | Automated migration & architecture review | R1 / Must–Should |
| `NFR-OFF-001` | `.01`, `.02`, `.03` | `OBJ-06`, `OBJ-08` | `P-03`, `P-05` | `FR-PRV-001`, `FR-HYD-005`, `FR-DASH-002.02` | — | Airplane-mode E2E QA | R1 (`.03` R3) / Must |
| `NFR-BAT-001` | `.01`, `.02`, `.03` | `OBJ-03`, `OBJ-08` | `P-01`, `P-05`, `P-07` | `FR-ACT-002`, `FR-REM-004`, `FR-PPG-002` | `RSK-002` | Battery Historian & thermal QA | R1 (`.02` Cond.) / Must |
