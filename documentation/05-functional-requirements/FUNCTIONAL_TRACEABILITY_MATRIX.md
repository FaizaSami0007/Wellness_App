# Functional Requirements Traceability Matrix

**Document ID:** DOC-05-SUP-4  
**Parent Document:** [DOC-05 Detailed Functional Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

> **Coverage Check:** All **42** parent `FR-*` requirements from `DOC-04` are accounted for below and decomposed into **87** child requirements (`FR-*-XXX.YY`). Zero orphaned requirements exist.

| Parent FR (`DOC-04`) | Child FR IDs (`DOC-05`) | Personas (`DOC-03`) | JTBD (`DOC-03`) | Rules (`BR`/`VR`/`VAL-ERR`) | Acceptance Test Focus | Release |
|---|---|---|---|---|---|---|
| `FR-ONB-001` | `.01`, `.02`, `.03` | `P-01`–`P-06` | `JTBD-06` | `BR-007` | Zero-login onboarding, disclaimer, restart recovery | R1 |
| `FR-ONB-002` | `.01`, `.02` | `P-01`, `P-02`, `P-04`, `P-06` | `JTBD-02` | `VR-002`, `BR-003` | Units/goals persist; skip applies defaults | R1 |
| `FR-ONB-003` | `.01`, `.02` | `P-03`, `P-04` | `JTBD-06` | `BR-007` | Rationale before OS prompt; non-blocking denial | R1 |
| `FR-ONB-004` | `.01`, `.02` | `P-01`–`P-06` | `JTBD-03` | `VAL-ERR-002` | Settings edit updates Home; invalid preserves prior | R1 |
| `FR-DASH-001` | `.01`, `.02`, `.03` | `P-01`–`P-07` | `JTBD-02`, `JTBD-03` | `BR-002` | Cards render; <=2-tap water; PPG hidden if gated | R1 |
| `FR-DASH-002` | `.01`, `.02` | `P-03`, `P-04`, `P-05` | `JTBD-07` | `VAL-ERR-010` | Distinct empty/denied/offline states; 0 fake numbers | R1 |
| `FR-DASH-003` | `.01`, `.02` | `P-01`, `P-02`, `P-06` | `JTBD-03` | `BR-001` | Focus refresh; local midnight date rollover | R1 |
| `FR-ACT-001` | `.01`, `.02` | `P-05`, `P-01` | `JTBD-01` | `VAL-ERR-010` | Capability check; API-dependent permission rationale | R1 |
| `FR-ACT-002` | `.01`, `.02` | `P-01`, `P-02`, `P-04`, `P-05`, `P-06` | `JTBD-01` | `BR-001` | Offline step delta persistence; goal progress | R1 |
| `FR-ACT-003` | `.01`, `.02` | `P-01`, `P-05` | `JTBD-01` | `BR-001`, `BR-006` | Midnight split; reboot & duplicate-read protection | R1 |
| `FR-ACT-004` | `.01`, `.02` | `P-05`, `P-04` | `JTBD-01` | `VAL-ERR-010` | Missing-sensor fallback (no fake "0 steps"); recovery | R1 |
| `FR-ACT-005` | `.01`, `.02` | `P-01`, `P-05` | `JTBD-01` | — | Carry-location & OEM background notices | R1 |
| `FR-HYD-001` | `.01`, `.02`, `.03` | `P-01`, `P-02`, `P-04`, `P-06` | `JTBD-02` | `VR-001`, `VAL-ERR-001` | <=2-tap quick-add; custom validation; persistence | R1 |
| `FR-HYD-002` | `.01`, `.02` | `P-01`, `P-06` | `JTBD-02` | `BR-003`, `VR-002`, `VAL-ERR-002` | <=3-tap goal edit; conservative disclaimer | R1 |
| `FR-HYD-003` | `.01`, `.02` | `P-04`, `P-06` | `JTBD-02` | `VAL-ERR-012` | Undo recent; delete/edit entry recalculates total | R1 |
| `FR-HYD-004` | `.01`, `.02` | `P-01`–`P-06` | `JTBD-02` | `BR-011`, `VAL-ERR-008` | Canonical `ml` storage; lossless `ml`/`oz` display | R1 |
| `FR-HYD-005` | `.01`, `.02` | `P-03`, `P-05` | `JTBD-07` | `BR-001`, `BR-008` | Airplane-mode CRUD; daily history by local date | R1 |
| `FR-REM-001` | `.01`, `.02` | `P-01`, `P-02`, `P-06` | `JTBD-02` | `VAL-ERR-003` | Hydration interval/window; immediate cancel on off | R1 |
| `FR-REM-002` | `.01`, `.02` | `P-01` | `JTBD-04` | `BR-004` | Step suppression; missing-sensor time-only fallback | R1 |
| `FR-REM-003` | `.01`, `.02` | `P-01`, `P-02`, `P-06` | `JTBD-02`, `JTBD-04` | `BR-005`, `VAL-ERR-004`, `VAL-ERR-009` | Overnight quiet hours; conflict cooldown | R1 |
| `FR-REM-004` | `.01`, `.02` | `P-01`, `P-05` | `JTBD-02` | — | Launch/timezone/reboot reconciliation; denial state | R1 |
| `FR-REM-005` | `.01`, `.02` | `P-01`, `P-05` | `JTBD-02` | — | Non-exact Doze notice & battery-saver guidance | R1 |
| `FR-WEL-001` | `.01`, `.02` | `P-02`, `P-06` | `JTBD-03`, `JTBD-05` | `VR-005`, `VAL-ERR-006`, `VAL-ERR-007` | <30s check-in; unsaved-exit guard; empty block | R1 |
| `FR-WEL-002` | `.01`, `.02` | `P-06`, `P-04` | `JTBD-05` | — | Edit & confirmed deletion of check-in | R1 |
| `FR-WEL-003` | `.01`, `.02` | `P-04`, `P-06` | `JTBD-05` | — | Neutral non-diagnostic display; empty-date prompt | R1 |
| `FR-SLP-001` | `.01`, `.02` | `P-02`, `P-06` | `JTBD-05` | `VR-003`, `VAL-ERR-005` | `0..1440` min validation; self-reported label | R1 |
| `FR-SLP-002` | `.01`, `.02` | `P-04`, `P-02`, `P-06` | `JTBD-05` | `VR-004` | Accessible 1–5 labeled scale; optionality | R1 |
| `FR-PPG-001` | `.01`, `.02` | `P-07` | `JTBD-08` | — | Flag gate (`PD-002`); camera/torch/permission check | Conditional |
| `FR-PPG-002` | `.01`, `.02` | `P-07` | `JTBD-08` | — | Placement guide; bounded capture & torch release | Conditional |
| `FR-PPG-003` | `.01`, `.02` | `P-07` | `JTBD-08` | `BR-009`, `VAL-ERR-011` | Continuous quality check; strict poor-signal reject | Conditional |
| `FR-PPG-004` | `.01`, `.02` | `P-07` | `JTBD-08` | `BR-010` | "Wellness Estimate" + context tag + `algorithm_version` | Conditional |
| `FR-PPG-005` | `.01`, `.02` | `P-03`, `P-07` | `JTBD-08` | — | In-memory frame privacy; reference validation gate | Conditional |
| `FR-HIS-001` | `.01`, `.02` | `P-04`, `P-06` | `JTBD-05` | `BR-001` | Reverse-chronological daily history & drill-down | R1 |
| `FR-HIS-002` | `.01`, `.02` | `P-04`, `P-06` | `JTBD-05` | `BR-011` | Explicit "No data" empty days; unit consistency | R1 |
| `FR-HIS-003` | `.01`, `.02` | `P-04`, `P-06`, `P-07` | `JTBD-05` | — | R1 honest Insights boundary; R2 charts/PDF deferral | R1 / R2 |
| `FR-PRV-001` | `.01`, `.02` | `P-03`, `P-05` | `JTBD-06`, `JTBD-07` | `BR-007`, `BR-008` | Local SQLite zero-login; encryption policy (`OI-005`) | R1 |
| `FR-PRV-002` | `.01`, `.02` | `P-03`, `P-04` | `JTBD-06` | `VAL-ERR-013` | Local export with warning; empty/cancel handling | R1 |
| `FR-PRV-003` | `.01`, `.02` | `P-03` | `JTBD-06` | `BR-012`, `VAL-ERR-014` | Confirmed wipe -> 0 rows & 0 notifications | R1 |
| `FR-PRV-004` | `.01`, `.02` | `P-03`, `P-04` | `JTBD-06` | — | Offline Privacy Summary & permission explanations | R1 |
| `FR-SET-001` | `.01`, `.02` | `P-01`–`P-06` | `JTBD-03` | `BR-011` | Settings persistence & non-destructive propagation | R1 |
| `FR-SET-002` | `.01`, `.02` | `P-01`, `P-05` | `JTBD-02` | — | Live permission status, OS Settings link, battery help | R1 |
| `FR-SET-003` | `.01`, `.02` | `P-04`, `P-07` | `JTBD-08` | — | Offline version/support info & <=2-tap disclaimer | R1 |
