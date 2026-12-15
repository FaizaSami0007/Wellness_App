# Release Risk Register and Quality Metrics

**Document ID:** DOC-16-SUP-16 (`DOC16-17`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** Root `RISK_REGISTER.md` (`RSK-001`–`007`).

---

## 1. Release Quality Risk Register

| Risk ID | Description | Prob / Impact | Mitigation & Verification Evidence | Owner | Status |
|---|---|---|---|---|---|
| **REL-RSK-01** | Android OEM step-sensor & Doze variability (`RSK-002`) | High / Medium | `TYPE_STEP_COUNTER` + honest `'unavailable'` fallback; `DOC16-11` physical matrix | Mobile Eng / QA | **Open** |
| **REL-RSK-02** | SQLite migration failure on upgrade | Low / Critical | `withTransactionAsync` rollback + `DB-TC-01`–`05` | DB / Eng | **Open** |
| **REL-RSK-03** | Unresolved SQLite encryption & backup policy (`OI-005`) | Medium / High | `DOC15-07` & `DOC15-13` options + `SEC-TC-01`–`03` | Architect / PO | **Open (`OI-005`)** |
| **REL-RSK-04** | PPG inaccuracy or unvalidated release (`RSK-001`, `PD-002`) | High / Critical | Keep `ppg_feature_enabled = 0` until `OI-007` passes | Health / PO | **Gated (`PD-002`)** |
| **REL-RSK-05** | Accessibility regressions at `200%` text or TalkBack | Medium / High | `A11Y-TC-001`–`015` + RNTL checks | Design / QA | **Open** |
| **REL-RSK-06** | Google Play Health Apps / Data Safety rejection | Medium / High | Accurate declarations + counsel review (`DOC15-15`) | PO / Legal | **Open (`SEC-OI-006`)** |

## 2. Proposed Quality Dashboard Metrics *(Values `Not Measured` Until Implementation)*

Automated test pass rate; `Critical`/`High` open defect count; Regression pass rate; Android Vitals crash-free session rate; AAB build success; `A11Y-TC` completion; `DOC16-11` device coverage; Battery benchmark status; `DB-TC` migration pass status; `SEC-TC` completion.
