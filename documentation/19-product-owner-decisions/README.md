# DOC-19 — Product Owner Decision Resolution & Technical Baseline Freeze

| Field | Value |
|---|---|
| **Document ID** | `DOC-19` |
| **Version** | `0.1.0` |
| **Status** | `Approved` (Group 1 Decisions Approved `2026-12-16`) |
| **Date** | `2026-12-16` |
| **Phase** | Phase 7.1 — Product Governance & Decision Resolution |
| **Technology Baseline** | React Native `0.81.5`, Expo SDK `54` (`~54.0.0`), TypeScript `~5.9.2`, `expo-sqlite ~16.0.0` |

---

## 1. Purpose

This package summarizes the **6 Group 1 blockers** from `DOC-18` so the Product Owner and Technical Lead can approve a clear technical and product baseline before Stage 1 implementation begins. **No decision below is approved yet.**

---

## 2. Master Decision Comparison

| Decision | Recommended Option | Reason | Implementation Dependency | Approval Required | Status |
|---|---|---|---|---|---|
| **`PD-001`** | **Option B: Balanced R1 Core** | Delivers wearable-free steps, hydration, reminders, check-ins, history, export/wipe without R2 bloat | Locks R1 scope (`MOD-ONB`–`SET`) | Yes (PO) | **Approved (`2026-12-16`)** |
| **`PD-002`** | **Option B: Disabled Flag (`0`) + Separate Validation Track** | Protects R1 safety & Play compliance; enables dual-track English launch | Gates `app/heart-rate/index` & `modules/ppg-camera` | Yes (PO) | **Approved (`2026-12-16`)** |
| **`OI-003`** | **API 29 (Android 10.0)** *(or API 28 if PK budget reach requires)* | Unified `ACTIVITY_RECOGNITION` permission, FBE, `expo-sqlite` consistency | Sets `minSdkVersion` & `OI-008` matrix | Yes (Tech/PO) | **Approved (`2026-12-16`)** |
| **`OI-005`** | **SQLCipher + `SecureStore` + Backup Exclusion** | Protects local health DB at rest; avoids `v1 -> encrypted` migration later | Shapes Stage 1 `src/database/` & `app.json` | Yes (Arch/Sec/PO) | **Approved (`2026-12-16`)** |
| **`ARCH-OI-002`** | **Hybrid (Local Android Studio + EAS for QA/Release)** | Supports Expo SDK 54 Kotlin modules & SQLCipher without Expo Go | Unblocks Stage 3 Feasibility Prototype | Yes (Tech Lead) | **Approved (`2026-12-16`)** |
| **`DES-OI-002`** | **`#526059`, `#276B50`, `#4A6E5B` + Decorative Coral/Sage** | Achieves WCAG AA (`>= 4.5:1`) across all text/UI while preserving brand palette | Unblocks Stage 1 UI component primitives | Yes (Design/PO) | **Approved (`2026-12-16`)** |

---

## 3. Implementation Dependency Summary

- **Whole-Project Blockers (Must decide before Stage 1):** `PD-001` (scope), `OI-005` (SQLite encryption/backup), `DES-OI-002` (UI contrast tokens).
- **Feature-Specific Blockers:** `ARCH-OI-002` & `OI-003` block **Stage 3 (Native Step Prototype)**, *not* Stage 1–2 UI/domain work; `PD-002` isolates **PPG** indefinitely from R1.
- **Release Blockers (Decide before Closed/Production):** `OI-006` (export format), `OI-008` (device matrix), `PD-006` (commercial name/`package`), `SEC-OI-003`–`006` (age, Privacy Policy URL, support email, counsel review).
- **Safe to Defer:** `DB-OI-004` (30d stale notification pruning), R2/R3 roadmap, R3 Urdu/i18n.

---

## 4. Deliverable Index (`6` Files — All `Draft`)

1. [`README.md`](./README.md)
2. [`PD-001_PRODUCT_SCOPE_DECISION_BRIEF.md`](./PD-001_PRODUCT_SCOPE_DECISION_BRIEF.md)
3. [`PD-002_PPG_RELEASE_GATE_DECISION_BRIEF.md`](./PD-002_PPG_RELEASE_GATE_DECISION_BRIEF.md)
4. [`ANDROID_PLATFORM_AND_SECURITY_DECISIONS.md`](./ANDROID_PLATFORM_AND_SECURITY_DECISIONS.md)
5. [`CUSTOM_DEVELOPMENT_BUILD_DECISION_BRIEF.md`](./CUSTOM_DEVELOPMENT_BUILD_DECISION_BRIEF.md)
6. [`DESIGN_CONTRAST_REMEDIATION_DECISION_BRIEF.md`](./DESIGN_CONTRAST_REMEDIATION_DECISION_BRIEF.md)
