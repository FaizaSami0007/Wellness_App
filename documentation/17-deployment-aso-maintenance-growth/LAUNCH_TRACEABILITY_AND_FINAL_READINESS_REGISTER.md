# Launch Traceability and Final Readiness Register

**Document ID:** DOC-17-SUP-17 (`DOC17-18`)  
**Parent Document:** [DOC-17 Deployment, ASO, Maintenance & Growth](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Status Scale:** `Documented` -> `Implemented` -> `Tested` -> `Verified on Physical Device` -> `Validated with Users` -> `Approved` -> `Production-Ready`. *(Currently, all launch items are at `Documented` only.)*

---

## 1. Consolidated Launch Traceability & Readiness Register

| Area / Req IDs | Launch Activity | Evidence Required | Current Evidence | Owner | Status | Blocking Issue |
|---|---|---|---|---|---|---|
| **Product Scope (`PD-001`)** | Approve R1 scope & KPIs | Signed `PD-001` in `DECISIONS.md` | `DOC-01` Draft | Product Owner | **Documented** | `PD-001` |
| **Brand & IDs (`PD-006`)** | Finalize app name & `android.package` | Trademark check + `app.json` update | Placeholder `com.example.*` | Product Owner | **Documented** | `PD-006` |
| **Functional R1 (`FR-*`, `US-*`)** | Implement & pass `FT-*` | Passing `FT-ONB/DASH/ACT/HYD/REM/WEL/HIS/PRV` | `DOC-05`, `DOC-16` Draft | Eng / QA | **Documented** | Phase 5+ Impl |
| **Database & Privacy (`FR-PRV-*`, `OI-005`, `006`)** | Resolve encryption/backup/export + `DB-TC-*`, `SEC-TC-*` | `OI-005`/`006` sign-off + passing tests | Isolated `sqlite3` DDL check | Architect / Sec | **Documented** | `OI-005`, `OI-006` |
| **Sensors & Compatibility (`OI-003`, `008`)** | Lock min API + run `DOC16-11` physical matrix | Passing `TC-SEN-*` on `5–6` OEMs | `modules/` READMEs | Mobile Eng / QA | **Documented** | `OI-003`, `OI-008`, `ARCH-OI-002` |
| **Accessibility (`NFR-ACC-*`, `A11Y-*`)** | Fix `DES-OI-002` contrast + run `A11Y-TC-001`–`015` | TalkBack + `200%` text sign-off | `DOC-11` Draft | Design / QA | **Documented** | `DES-OI-002`, `A11Y-OI-001` |
| **Store & Legal (`DOC17-04`, `DOC15-15`)** | Publish Privacy Policy, Data Safety, Health Apps, Closed Test | Live URL, IARC, `12+` testers / `14` days, counsel review | Research & outlines | PO / Legal | **Documented** | `SEC-OI-003`–`006` |
| **Conditional PPG (`PD-002`, `OI-007`)** | Reference-device study & `PD-002` gate | Bland–Altman protocol pass + PO sign-off | Disabled (`0`) | Health / PO | **Gated** | `PD-002`, `OI-007` |

## 2. Authoritative Research Sources (`DOC-17`)
- **SRC-GP-002:** Google Play Target API Level, Android App Bundle & Play App Signing (`support.google.com/googleplay/android-developer`, accessed `2026-12-16`) — API 36 target for new apps/updates, mandatory `.aab` & Play App Signing.
- **SRC-GP-003:** Google Play Store Listing Asset Guidelines (`developer.android.com` / Play Console Help, accessed `2026-12-16`) — `512x512` icon, `1024x500` feature graphic, `1080x1920` screenshots.
- **SRC-GP-004:** Google Play Closed Testing Requirement for Personal Accounts (`support.google.com/googleplay/android-developer`, accessed `2026-12-16`) — `12` testers opted-in continuously for `14` days.
