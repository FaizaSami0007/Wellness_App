# Test Traceability and Release Decision Register

**Document ID:** DOC-16-SUP-17 (`DOC16-18`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Requirements-to-test traceability (`DOC-04`–`DOC-15`), coverage gap analysis, release decision register, and QA governance.

---

## 1. Requirements Traceability Matrix (`All Tests Currently Not Tested`)

| Req IDs | Feature / Area | Test IDs | Test Level | Release | Coverage Status |
|---|---|---|---|---|---|
| `FR-ONB-001`–`004` | Onboarding & disclaimers | `FT-ONB-01`–`02`, `UT-01` | Unit + E2E + Usability | R1 | **Covered (Planned)** |
| `FR-DASH-001`–`003` | Dashboard & quick-add | `FT-DASH-01`, `UT-02` | Component + E2E | R1 | **Covered (Planned)** |
| `FR-ACT-001`–`005` | Steps, reboot delta, fallback | `FT-ACT-01`–`02`, `TC-SEN-01`–`14` | Unit + Device Matrix | R1 | **Partial** (`OI-003`, `OI-008`) |
| `FR-HYD-001`–`005` | Hydration, `ml`/`oz`, `VR-001`–`002` | `FT-HYD-01`, `DB-TC-04` | Unit + Integration | R1 | **Covered (Planned)** |
| `FR-REM-001`–`005` | Reminders & quiet hours | `FT-REM-01`, `DB-TC-04` | Unit + Device | R1 | **Covered (Planned)** |
| `FR-WEL-001`–`003`, `FR-SLP-001`–`002` | Check-ins, sleep, energy | `FT-WEL-01`, `DB-TC-04` | Unit + E2E | R1 | **Partial** (`OI-010`) |
| `FR-HIS-001`–`002` | Local history & snapshots | `FT-HIS-01`, `DB-TC-05` | Integration | R1 | **Covered (Planned)** |
| `FR-PRV-001`–`003` | Local privacy, export, full wipe | `FT-PRV-01`, `SEC-TC-02`, `07` | Integration + Security | R1 | **Partial** (`OI-005`, `OI-006`) |
| `FR-PPG-001`–`005` | Conditional PPG | `FT-PPG-01`, `TC-PPG-01`–`13` | Unit + Reference Study | **R1-Gated** | **Gated (`PD-002`, `OI-007`)** |
| `NFR-ACC-*`, `A11Y-*` | TalkBack, `200%` text, AA contrast | `A11Y-TC-001`–`015` | Component + Device | R1 | **Partial** (`DES-OI-002`, `ARCH-OI-008`) |
| `NFR-PERF-*`, `NFR-BAT-*`, `NFR-SEC-*` | Performance, battery, security | `DOC16-09`, `SEC-TC-01`–`09` | Profiler + Security QA | R1 | **Partial** (`SEN-OI-006`, `OI-005`) |

## 2. Coverage Gap Register
- **GAP-01 (`ARCH-OI-008`):** `@testing-library/react-native` not installed yet; component/a11y automated tests (`A11Y-TC-014`) deferred to implementation setup.
- **GAP-02 (`OI-003`, `OI-008`):** Physical Android device sample & min API level not locked.
- **GAP-03 (`OI-005`, `OI-006`):** Encryption/backup and export format tests await product/security sign-off.
- **GAP-04 (`ARCH-OI-002`):** Custom Dev Build pipeline (`eas.json` / Android Studio) needed before native sensor/DB runtime tests execute.

## 3. Release Decision & Open Issues Register
- **Preserved Pending Decisions:** `PD-001`, `PD-002`, `PD-006`, `OI-003`–`010`, `ARCH-OI-001`–`008`, `DB-OI-001`–`006`, `SEN-OI-001`–`006`, `SEC-OI-001`–`007`.
- **QA Governance:** Test strategy & RC sign-off by QA Lead + Engineering Lead; security exceptions by Security/Architect; Production release & `PD-002` PPG gate by Product Owner.
