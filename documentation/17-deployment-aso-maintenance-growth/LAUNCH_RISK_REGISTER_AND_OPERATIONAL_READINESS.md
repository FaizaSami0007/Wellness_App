# Launch Risk Register and Operational Readiness

**Document ID:** DOC-17-SUP-16 (`DOC17-17`)  
**Parent Document:** [DOC-17 Deployment, ASO, Maintenance & Growth](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** Root `RISK_REGISTER.md`, `DOC-16` (`REL-RSK-01`–`06`).

---

## 1. Launch Risk Register

| Risk ID | Description & Cause | Likelihood / Impact | Mitigation & Contingency | Owner | Status / Linked ID |
|---|---|---|---|---|---|
| **LCH-RSK-01** | Play Store rejection due to incomplete Health Apps / Data Safety / Privacy Policy (`SEC-OI-004`, `006`) | Medium / High | Complete `DOC17-04` checklist + counsel review before submission; fix & resubmit | PO / Legal | **Open (`SEC-OI-004`, `006`)** |
| **LCH-RSK-02** | Personal Play account 14-day / `12`-tester closed test delay (`SRC-GP-004`) | High / Medium | Recruit `15+` testers early to buffer dropouts | QA / PO | **Open** |
| **LCH-RSK-03** | Signing key loss or leaked `.keystore` (`THR-008`) | Low / Critical | Play App Signing + offline/CI-secret keystore; Play key reset procedure | Release Eng | **Open** |
| **LCH-RSK-04** | Expo SDK `54` / native Dev Build failure (`ARCH-OI-002`, `RSK-003`) | Medium / High | Set up EAS/local Android Studio Dev Build early; do not upgrade SDK mid-flight | Mobile Eng | **Open (`ARCH-OI-002`)** |
| **LCH-RSK-05** | Android OEM step-sensor & Doze variability (`RSK-002`) | High / Medium | Honest `'unavailable'` state + battery-saver guidance; `DOC16-11` matrix | Mobile Eng / QA | **Open (`OI-008`)** |
| **LCH-RSK-06** | Unvalidated PPG or misleading medical claims (`RSK-001`, `PD-002`) | Medium / Critical | Keep `ppg_feature_enabled = 0` and exclude PPG from R1 listing | PO / Health Lead | **Gated (`PD-002`)** |
| **LCH-RSK-07** | Unresolved SQLite encryption/backup (`OI-005`) or commercial name (`PD-006`) | High / High | Escalate `OI-005` and `PD-006` before RC build | PO / Architect | **Pending (`OI-005`, `PD-006`)** |
