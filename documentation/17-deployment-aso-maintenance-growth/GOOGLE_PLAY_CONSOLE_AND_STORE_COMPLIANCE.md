# Google Play Console and Store Compliance

**Document ID:** DOC-17-SUP-03 (`DOC17-04`)  
**Parent Document:** [DOC-17 Deployment, ASO, Maintenance & Growth](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** `DOC-15` (`LEGAL_REGULATORY_AND_PLATFORM_COMPLIANCE.md`).

---

## 1. Google Play Publishing Lifecycle & Requirements

```mermaid
flowchart LR
    ACC["Developer Account + Identity"] --> PREP["App Creation + Store Listing + Assets"]
    PREP --> DEC["App Content: Privacy Policy, Data Safety, Health Apps, Content Rating"]
    DEC --> CLS["Closed Test (12+ Testers, 14 Consecutive Days)"]
    CLS --> APP["Apply for Production Access + Policy Review"]
    APP --> PUB["Staged Production Rollout + Policy Monitoring"]
```

| Requirement | Official Policy Summary | Applies? | Evidence Required | Owner | Status / Blocker |
|---|---|---|---|---|---|
| **Target API (`SRC-GP-002`)** | New apps/updates must target **Android 16 (API 36)** or higher | **Yes** | `targetSdkVersion >= 36` in AAB | Mobile Eng | **Pending** (`OI-003`) |
| **AAB & Play App Signing (`SRC-GP-002`)** | `.aab` format + mandatory Play App Signing | **Yes** | Signed `.aab` + Upload Key | Release Eng | **Pending** (`PD-006`) |
| **Closed Testing (`SRC-GP-004`)** | Personal accounts (post-Nov 2023): `>= 12` opted-in testers continuously for `14` days | **Yes** *(if personal account)* | Play Console closed test completion + questionnaire | QA / PO | **Pending** |
| **Privacy Policy & Data Safety (`SRC-GP-001`)** | Public Privacy Policy URL + accurate Data Safety form | **Yes** | Hosted URL + local-only disclosure (`DOC15-02`) | Legal / PO | **Blocked (`SEC-OI-004`)** |
| **Health Apps Declaration (`SRC-GP-001`)** | Mandatory declaration of health/activity features & justifications | **Yes** | Accurate R1 activity/hydration/wellness declaration | PO / Legal | **Pending (`SEC-OI-006`)** |
| **Account Deletion (`SRC-GP-001`)** | In-app + web deletion if accounts exist | **No in R1** | No account creation in R1; provide local wipe (`FR-PRV-003`) | PO | **Conditional (R3)** |
| **Content Rating & App Access** | IARC questionnaire + login-free access declaration | **Yes** | Completed IARC rating; no test credentials needed | QA / PO | **Pending** |
