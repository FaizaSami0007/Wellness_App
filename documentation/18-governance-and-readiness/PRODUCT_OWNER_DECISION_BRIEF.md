# Product Owner Decision Brief

**Document ID:** DOC-18-SUP-07  
**Parent Document:** [DOC-18 Governance Audit & Implementation Readiness](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Purpose:** Executive summary of only the decisions that materially gate implementation, testing, or launch.

---

## Group 1 — Must Decide Before Implementation Starts
1. **`PD-001` (R1 Scope & Positioning):** Confirm R1 MVP scope (no account, no ads, offline-first). *Delay risk:* Engineers could build out-of-scope R2 features.
2. **`PD-002` (PPG Gate):** Confirm PPG (`MOD-PPG`) stays disabled (`0`) and excluded from R1 launch unless validated. *Delay risk:* Blocks `app/_layout.tsx` routing (`AUD-003`).
3. **`OI-003` (Min Android API):** Select API `28` or `29` floor. *Delay risk:* Blocks native module & Play compatibility target.
4. **`OI-005` (SQLite Encryption & Backup):** Choose Standard SQLite + FBE vs. SQLCipher + `SecureStore` + exclude backups. *Delay risk:* Directly changes Stage 1 DB setup & Dev Build native deps.
5. **`ARCH-OI-002` (Dev Build Path):** Approve EAS Build vs. local Android Studio. *Delay risk:* Blocks Stage 3 native prototype.
6. **`DES-OI-002` (Contrast Token Fixes):** Approve `DOC-11` contrast adjustments. *Delay risk:* Rework on every UI component.

## Group 2 — Must Decide Before Public / Closed Testing
- **`OI-006` (Export Format):** Pick `JSON` (recommended) vs. `CSV` (`FR-PRV-002`).
- **`OI-008` (Device Matrix):** Approve `5–6` physical Android OEMs for QA.
- **`OI-010` (R1 Symptoms Field):** Confirm Energy + Sleep + Notes only (`< 30s` check-in).
- **`SEC-OI-003` (Age Eligibility):** Confirm 13+ / general audience policy.

## Group 3 — Must Decide Before Production Release
- **`PD-006` (Commercial Name & Package ID):** Finalize brand name & `android.package` (replacing `com.example.wellnesscompanion`).
- **`SEC-OI-004` & `SEC-OI-005` (Privacy Policy URL, Support Email, Counsel SaMD Review):** Mandatory for Play Console submission.
- **`OI-007` (PPG Reference Validation):** Required *only* if attempting to enable PPG.

## Group 4 — Can Safely Remain Open During Initial Implementation
- **`DB-OI-004`** (30-day stale notification pruning), **`PD-006` R3 Languages** (Urdu/international localization), and R2/R3 roadmap priorities (`DOC17-15`).
