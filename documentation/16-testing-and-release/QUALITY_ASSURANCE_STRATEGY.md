# Quality Assurance Strategy

**Document ID:** DOC-16-SUP-01 (`DOC16-02`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** End-to-end QA strategy, verification vs. validation, risk-based testing, and `DOC-06` NFR verification mapping.

---

## 1. QA Philosophy & Principles

- **Verification vs. Validation:** *Verification* confirms the app builds and passes automated/manual specs (`tsc`, `eslint`, Jest, SQLite tests); *Validation* confirms it works reliably for real users on physical Android hardware (`DOC-11` usability, `DOC-14` step/PPG reference testing).
- **Shift-Left & Risk-Based Testing:** Catch domain, validation (`VR-001`–`005`), and SQLite constraint defects in fast unit/integration tests before slow physical-device QA. Prioritize data integrity, wipe/notification safety, offline parity, accessibility, and PPG isolation.
- **Honest Evidence:** A planned test is `Not Tested`. CI green (`typecheck`/`lint`/`jest`) does **not** prove Android hardware or TalkBack compatibility.

---

## 2. Quality Attribute Verification Matrix (`DOC-06` NFRs)

| Quality Attribute | `DOC-06` Reference | Primary Verification & Validation Methods |
|---|---|---|
| **Functional Correctness** | `FR-*`, `VR-001`–`005` | Jest domain unit tests, SQLite repository integration tests, physical R1 E2E journeys |
| **Reliability & Data Integrity** | `NFR-REL-001`–`003` | Migration tests, transaction rollback tests, `FR-PRV-003` wipe recovery, sensor-unavailable fallback |
| **Performance** | `NFR-PERF-001`–`003` | Cold/warm start profiling, seeded 3-year SQLite query benchmarks on budget Android hardware |
| **Security & Privacy** | `NFR-SEC-001`–`003`, `NFR-PRV-001`–`002` | `SEC-TC-01`–`09`: `mitmproxy` zero-network audit, logcat/storage audit, temp export cleanup, `npm audit` |
| **Accessibility & Usability** | `NFR-ACC-001`–`003`, `NFR-USE-001` | `A11Y-TC-001`–`015` (TalkBack, `200%` text, `48dp+` targets, contrast) & `UT-01`–`13` |
| **Compatibility** | `NFR-COMP-001` | Physical Android device matrix across OEMs and supported APIs (`DOC16-11`) |
| **Offline Behavior** | `NFR-OFF-001` | Full R1 test suite executed in Airplane Mode |
| **Battery Efficiency** | `NFR-BAT-001` | Controlled Android Battery Historian / `dumpsys batterystats` profiling on physical devices |
| **Maintainability** | `NFR-MNT-001`–`002` | `tsc --noEmit`, `eslint .`, `DOC-12` layer boundary reviews, forward-only migration tests |
