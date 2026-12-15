# Master Open-Decision Register

**Document ID:** DOC-18-SUP-03  
**Parent Document:** [DOC-18 Governance Audit & Implementation Readiness](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Rule:** Recommendations are **not** approvals. All `Pending` / `Open` items remain unresolved until explicitly signed off.

---

## 1. Consolidated Decision Register

| Decision ID | Question | Options | Recommendation & Reason | Consequences & Dependencies | Priority | Approval Owner | Status |
|---|---|---|---|---|---|---|---|
| **PD-001** | Approve R1 scope, positioning & KPI targets (`DOC-01`)? | Approve R1 MVP; Amend scope | Approve R1 MVP (wearable-free, offline, ad-free, no account) | Locks Stage 1–6 engineering scope | **Critical** | Product Owner | **Pending** |
| **PD-002** | Keep PPG gated behind `OI-007` & use dual-track English Play launch? | Gate PPG (`0`); Ship without PPG | Keep PPG strictly isolated & disabled (`0`) until validated | Protects R1 timeline & health safety (`RSK-001`) | **Critical** | Product Owner | **Pending** |
| **PD-006** | Final commercial name, `android.package`, & R3 languages? | Trademark-cleared name + reverse-domain ID | Finalize before Closed Testing / Play Console creation | Unblocks `app.json` (`AUD-006`) & store listing | **High** | Product Owner | **Pending** |
| **OI-003** | Minimum supported Android API level? | API 26 (`8.0`), API 28 (`9.0`), API 29 (`10.0`) | API 28 or 29 (balances budget PK phones & `ACTIVITY_RECOGNITION` / `expo-sqlite`) | Sets `minSdkVersion` & device matrix (`OI-008`) | **Critical** | Tech Lead / PO | **Open** |
| **OI-005** (`DB-OI-001`, `SEC-OI-001`) | SQLite encryption-at-rest & Android backup policy? | Unencrypted + FBE; SQLCipher + `SecureStore` + exclude backups | SQLCipher + `SecureStore` key + exclude `dataExtractionRules` backups | Requires Custom Dev Build (`RSK-003`); key loss = DB loss | **Critical** | Architect / Sec / PO | **Open** |
| **OI-006** (`DB-OI-002`, `SEC-OI-002`) | R1 local data export format? | `JSON`; `CSV`; Both | `JSON` default (preserves nested prefs, check-ins, metadata cleanly) | Unblocks `DataExportService` (`FR-PRV-002`) | **High** | PO / Eng | **Open** |
| **ARCH-OI-002** | Android Custom Dev Build path? | EAS Build (cloud); Local Android Studio + SDK | EAS Build for cloud reproducibility or local Android Studio | Unblocks `modules/step-sensors` & `expo-sqlite` device testing | **Critical** | Tech Lead | **Open** |
| **OI-007** (`SEN-OI-003`) | PPG reference-device protocol & MAE/LoA thresholds? | Calibrated pulse oximeter / ECG protocol | Define & execute separately in conditional PPG track | Cannot enable `MOD-PPG` without pass | **High** | Health / QA / PO | **Pending** |
| **OI-008** | Physical Android OEM test matrix? | `5–6` representative devices (Infinix/Tecno/Redmi, Samsung, Pixel) | Lock `5–6` devices across budget/mid/stock tiers | Required for Go/No-Go (`DOC16-11`) | **High** | QA Lead | **Open** |
| **OI-010** (`DB-OI-003`) | Include optional symptoms/tags in R1 check-ins? | Energy + Sleep + Notes only; Add symptoms | Energy + Sleep + Notes only (keeps check-in `< 30s`) | Simplifies `SCR-WEL-001` | **Medium** | Product Owner | **Open** |
| **DES-OI-002** (`A11Y-OI-001`) | Remediate failing WCAG AA contrast pairs in `DOC-10`? | Darken sage/coral tokens (`DOC-11`) | Adopt `DOC-11` contrast fixes before building UI components | Required for `NFR-ACC-001` | **High** | Design / PO | **Open** |
| **DB-OI-004** | Long-term data retention & stale notification pruning? | Indefinite history + 30d stale notif prune | Approve indefinite user history + 30d stale `scheduled_notifications` prune | Minimal DB growth (~350 KB/yr) | **Low** | Product Owner | **Open** |
| **SEC-OI-003** | Age eligibility & COPPA/minors policy? | General audience (13+ / parental guidance); All ages | 13+ / general adult-youth wellness with counsel review | Affects Play Content Rating & Privacy Policy | **High** | PO / Legal | **Open** |
| **SEC-OI-004** | Legal entity, support email & Privacy Policy URL? | Establish support domain & static policy page | Required before Play Closed/Production submission | Blocks Play Console Store Listing | **High** | PO / Legal | **Open** |
| **SEC-OI-005** | Legal counsel review of SaMD / medical-device boundary? | Review R1 copy & gated PPG claims | Required before public release (especially if PPG enabled) | Prevents regulatory/Play rejection | **High** | Legal / PO | **Open** |
| **ARCH-OI-008** | Approve RNTL install & `npm audit` triage? | Add `@testing-library/react-native` + triage audit | Approve in Stage 1 engineering setup | Enables `A11Y-TC-014` component tests | **Medium** | Tech Lead | **Open** |
