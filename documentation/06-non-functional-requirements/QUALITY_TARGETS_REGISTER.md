# Quality Targets Register

**Document ID:** DOC-06-SUP-2  
**Parent Document:** [DOC-06 Non-Functional Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

> **Target Governance Rule:** No proposed numerical target is an approved commitment until validated on the reference-device matrix (`OI-008`) and signed off by Product & Engineering.

| Target ID | Related NFR | Category | Proposed Threshold / Measurement | Rationale | Measurement Conditions | Verification Method | Evidence Status | Approval Status |
|---|---|---|---|---|---|---|---|---|
| **QT-001** | `NFR-PERF-001.01` | Performance | Cold start `< 2.0s` | Offline utility responsiveness (`OBJ-08`) | Airplane mode, mid-range Android (`OI-008`) | Android cold-start profiler | Not yet measured | **Proposed Target** |
| **QT-002** | `NFR-PERF-001.02` | Performance | Warm resume `< 500ms` | Quick logging (`P-01`) | Background -> foreground | Foreground trace | Not yet measured | **Proposed Target** |
| **QT-003** | `NFR-PERF-002.01` | Performance | Dashboard DB read `< 150ms` | Instant daily summary | 90-day seeded SQLite | Instrumented query test | Not yet measured | **Proposed Target** |
| **QT-004** | `NFR-PERF-002.02` | Performance | Water/check-in write `< 100ms` | 1-tap feedback | Local SQLite insert | Instrumented write test | Not yet measured | **Proposed Target** |
| **QT-005** | `NFR-REL-001.02` | Reliability | Crash-free sessions `>= 99.5%` | Production stability (`OBJ-08`) | Beta / Play Vitals | Play Vitals / E2E | Not yet measured | **Proposed Target** |
| **QT-006** | `NFR-REL-001.01` | Reliability | `0%` committed-data loss | User trust (`P-03`, `P-05`) | 10 force-close/reboot cycles | Restart & reboot QA | Not yet run | **Mandatory Requirement** |
| **QT-007** | `NFR-PRV-001.01` | Privacy | `0` unconsented external health calls | Local-first privacy (`OBJ-06`) | Full R1 walkthrough + proxy | Network proxy inspection | Not yet run | **Mandatory Requirement** |
| **QT-008** | `NFR-PRV-001.03` | Privacy | `0` user rows & `0` alerts after wipe | Complete user control (`FR-PRV-003`) | Post-Delete-All DB & queue check | Automated/manual QA | Not yet run | **Mandatory Requirement** |
| **QT-009** | `NFR-ACC-001.01` | Accessibility | `100%` controls `>= 48dp x 48dp` | Motor ergonomics (`SRC-019`) | Android layout bounds | Layout inspector + manual audit | Not yet run | **Mandatory Requirement** |
| **QT-010** | `NFR-ACC-002.01` | Accessibility | `0` clipped/overlapping items at `200%` scale | Low-vision readability (`SRC-019`) | Android font scale `200%` | Visual QA across screens | Not yet run | **Mandatory Requirement** |
| **QT-011** | `NFR-ACC-004.01` | Accessibility | WCAG AA contrast (`>= 4.5:1` / `>= 3:1`) | Visual clarity (`DOC-11`) | Light/dark theme surfaces | Contrast analyzer | Not yet run | **Mandatory Requirement** |
| **QT-012** | `NFR-USE-001.01` | Usability | `<= 2` taps (water), `< 30s` (check-in) | Reduce entry burnout (`SRC-021`) | Prototype/MVP usability test | Moderated usability tasks | Not yet run | **Proposed Target** |
| **QT-013** | `NFR-BAT-001.01` | Battery | `< 2%` daily background battery | Prevent battery-drain churn (`SRC-015`) | 24h reference Android run | Android Battery Historian | Not yet measured | **Proposed Target** |
| **QT-014** | `NFR-MNT-001.02` | Maintainability | `0` TS/ESLint errors; `100%` unit tests pass | Engineering quality baseline | `npm run typecheck`, `lint`, `test` | CI pipeline | **Verified on Phase 0 scaffold** | **Approved Active Gate** |
| **QT-015** | `FR-PPG-005.02` | Health Safety | PPG error & rejection thresholds | Prevent misleading BPM (`RSK-001`) | Physical reference-device study | Written protocol (`DOC-14`) | Unspecified (`OI-007`) | **Unspecified — Requires Validation** |
| **QT-016** | `NFR-COMP-001.01` | Compatibility | Min Android API & OEM device matrix | Budget/mid-range coverage (`SRC-018`) | Physical Android devices | Matrix QA | Unspecified (`OI-003`, `OI-008`) | **Unspecified — Open Decision** |
| **QT-017** | `NFR-SEC-001.01` | Security | SQLite encryption-at-rest & backup policy | Protect local health logs (`RSK-004`) | Storage & Android backup audit | Security review (`DOC-15`) | Unspecified (`OI-005`) | **Unspecified — Open Decision** |
